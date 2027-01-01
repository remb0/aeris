"""Temporary authority and single-use expiring proposals; restart always disarms."""

import asyncio
import secrets
from typing import Any

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util


class Control:
    # Host attributes provided by Coordinator (runtime mixin contract).
    settings: Any
    hass: Any
    issues: Any
    entry: Any
    gate: Any
    data: Any
    note: Any
    async_request_refresh: Any
    async_update_listeners: Any
    request: Any
    practice: Any
    action_audit: Any
    save: Any

    def init_control(self):
        self.control = "shadow"
        self.proposals = {}
        self.proposal_recent = {}
        self.practice = {}
        self.control_lock = asyncio.Lock()
        self.control_epoch = 0
        self.unsub_notification = None
        self.granted = "shadow"  # The administrator's last explicit choice; used only with resume_control.
        self.resume_after = 0.0
        self.unhealthy_since = None
        self.unhealthy_reported = False

    def disarm(self):
        self.control_epoch += 1
        self.gate.armed = False
        self.control = "shadow"
        self.proposals.clear()

    async def set_control(self, control):
        if control not in ("shadow", "with_notifications", "without_notifications"):
            raise HomeAssistantError("invalid_control")
        async with self.control_lock:
            self.disarm()
            self.control = control
            self.mode = {"shadow": "shadow", "with_notifications": "advice", "without_notifications": "automatic"}[control]
            self.gate.armed = control != "shadow"
            self.granted = control
            self.unhealthy_since, self.unhealthy_reported = None, False
            self.note("control_changed", control=control)
            await self.save()
        await self.async_request_refresh()

    def revoke(self):
        """Withdraw authority for good; disarm alone is a pause that resume_control may end."""
        self.granted = "shadow"
        self.disarm()

    def controlled_zones(self, zones):
        from .core.exclusions import control_allowed

        focus = self.settings.get("shower_zone") if self.settings.get("ventilation_focus") == "shower_first" else None
        return [z for z in zones if z.get("actuator") and control_allowed(self.settings, z) and (not focus or z["id"] == focus)]

    def resume_control(self, data, now):
        """Re-arm after a restart or failure, only with the sources that control itself needs."""
        if self.gate.armed or self.granted == "shadow" or not self.settings["resume_control"] or now.timestamp() < self.resume_after:
            return
        zones = self.controlled_zones(data["zones"])
        if not zones or any(z["decision"].get("actual") is None or z.get("humidity") is None or z["owners"]["blocked"] for z in zones):
            return
        self.control = self.granted
        self.mode = {"with_notifications": "advice", "without_notifications": "automatic"}[self.granted]
        self.gate.armed = True
        self.note("control_resumed", control=self.granted)
        # Decisions of this refresh were made without authority; the next refresh acts on fresh values.
        data.update(mode=self.mode, armed=True, control=self.control)

    def control_health(self, data):
        """Say whether AERIS really operates the fan, for a fallback automation and the panel."""
        zones = self.controlled_zones(data["zones"])
        reasons = []
        if not self.gate.armed or self.mode != "automatic":
            reasons.append({"code": "not_armed"})
        if not zones:
            reasons.append({"code": "no_controlled_zone"})
        for zone in zones:
            decision = zone["decision"]
            if decision.get("actual") is None:
                reasons.append({"code": "actuator_unavailable", "zone": zone["id"]})
            if zone.get("humidity") is None:
                reasons.append({"code": "humidity_unavailable", "zone": zone["id"]})
            if zone["owners"]["blocked"]:
                reasons.append({"code": "competing_controller", "zone": zone["id"]})
            if decision.get("blocked") in ("sensor_unavailable_or_stale", "device_limit", "service_failed"):
                reasons.append({"code": decision["blocked"], "zone": zone["id"]})
            last = next((a for a in reversed(self.action_audit) if a["zone"] == zone["id"]), None)
            if last and last["status"] in ("failed", "unconfirmed") and decision.get("actual") != last["expected"]:
                reasons.append({"code": "action_unconfirmed", "zone": zone["id"]})
        return {"ok": not reasons, "reasons": reasons, "granted": self.granted}

    def readiness(self, data):
        """Checklist before handing over control; it reports and never changes anything."""
        rows = []
        for zone in self.controlled_zones(data["zones"]):
            owners = zone["owners"]
            hold = zone.get("manual_hold")
            rows.append(
                {
                    "zone": zone["id"],
                    "name": zone.get("name") or zone["id"],
                    "checks": [
                        {"code": "ready_actuator", "ok": zone["decision"].get("actual") is not None},
                        {"code": "ready_humidity", "ok": zone.get("humidity") is not None},
                        {"code": "ready_owner", "ok": not owners["owners"], "entities": owners["owners"]},
                        {
                            "code": "ready_uncertain",
                            "ok": not owners["uncertain"] or bool(zone.get("accepted_controllers")),
                            "entities": owners["uncertain"],
                        },
                        {"code": "ready_reviewed", "ok": owners["reviewed"] and owners["external"] == "none"},
                        {"code": "ready_resume", "ok": self.settings["resume_control"]},
                        {
                            "code": "ready_fallback",
                            "ok": bool(owners.get("fallback")),
                            "entities": owners.get("fallback", []),
                            "optional": True,
                        },
                        {"code": "ready_notification", "ok": bool(self.settings["notification_service"]), "optional": True},
                        {"code": "ready_no_hold", "ok": hold is None, "optional": True},
                    ],
                }
            )
        return rows

    async def report_lost_control(self, health, now):
        """Tell the administrator once when granted control has not worked for ten minutes."""
        if self.granted != "without_notifications" or health["ok"]:
            self.unhealthy_since, self.unhealthy_reported = None, False
            return
        self.unhealthy_since = self.unhealthy_since or now.timestamp()
        if self.unhealthy_reported or now.timestamp() - self.unhealthy_since < 600:
            return
        self.unhealthy_reported = True
        self.note("control_lost", reason=health["reasons"][0]["code"])
        domain, _, name = self.settings["notification_service"].partition(".")
        if domain != "notify" or not name.startswith("mobile_app_") or not self.hass.services.has_service(domain, name):
            return
        from .core.reason_labels import REASONS

        dutch = self.hass.config.language.lower().startswith("nl")
        code = health["reasons"][0]["code"]
        message = (
            f"AERIS stuurt de ventilatie al 10 minuten niet: {REASONS.get(code, code)}."
            if dutch
            else f"AERIS has not controlled the ventilation for 10 minutes: {code.replace('_', ' ')}."
        )
        try:
            await self.hass.services.async_call(
                domain, name, {"title": "AERIS", "message": message, "data": {"tag": "aeris_control_lost"}}, blocking=True
            )
        except HomeAssistantError:
            self.issues.append({"code": "notification_delivery_failed"})

    def proposal_list(self, now):
        expired = [p for p in self.proposals.values() if p["expires"] <= now.timestamp()]
        for proposal in expired:
            self.note("proposal_expired", zone=proposal["zone"], simulation=proposal["simulation"])
            if proposal["simulation"]:
                self.practice["expired"] = {"at": now.isoformat(), "verified": True}
        self.proposals = {k: p for k, p in self.proposals.items() if p["expires"] > now.timestamp()}
        return list(self.proposals.values())

    async def create_proposal(self, zone_id, *, simulation=False):
        data = self.data or {}
        zone = next((z for z in data.get("zones", []) if z["id"] == zone_id), None)
        if zone is None or zone["decision"].get("desired") is None:
            raise HomeAssistantError("no_proposal")
        now = dt_util.utcnow()
        for p in self.proposal_list(now):
            if p["zone"] == zone_id and p["simulation"] == simulation and p["value"] == zone["decision"]["desired"]:
                return p
        # A newer target invalidates previous choices for this zone.
        self.proposals = {k: p for k, p in self.proposals.items() if p["zone"] != zone_id}
        token = secrets.token_hex(16)
        proposal = {
            "id": token,
            "zone": zone_id,
            "name": zone.get("name", zone_id),
            "value": zone["decision"]["desired"],
            "expires": now.timestamp() + self.settings["proposal_seconds"],
            "simulation": simulation,
            "epoch": self.control_epoch,
            "delivery": "panel_only",
        }
        self.proposals[token] = proposal
        self.proposal_recent[zone_id] = (proposal["value"], now.timestamp())
        self.note("proposal_created", zone=zone_id, simulation=simulation)
        service = self.settings["notification_service"]
        if service:
            domain, _, name = service.partition(".")
            if domain != "notify" or not name.startswith("mobile_app_") or not self.hass.services.has_service(domain, name):
                self.issues.append({"code": "notification_service_unavailable"})
            else:
                from .const import DOMAIN

                prefix = f"{DOMAIN}:{self.entry.entry_id}:{token}:"
                try:
                    await self.hass.services.async_call(
                        domain,
                        name,
                        {
                            "title": DOMAIN.upper() + (" · Shadow-test" if simulation else " · Voorstel"),
                            "message": f"{proposal['name']}: {proposal['value']} " + ("°C" if DOMAIN == "thermis" else "%"),
                            "data": {
                                "tag": DOMAIN + "_" + zone_id,
                                "actions": [
                                    {"action": prefix + "accept", "title": "Simuleren" if simulation else "Uitvoeren"},
                                    {"action": prefix + "skip", "title": "Overslaan"},
                                ],
                            },
                        },
                        blocking=True,
                    )
                    proposal["delivery"] = "phone_service_accepted"
                    if simulation:
                        self.practice["sent"] = {"at": now.isoformat(), "verified": True, "meaning": "notify_service_accepted_not_receipt"}
                except HomeAssistantError:
                    proposal["delivery"] = "failed"
                    self.issues.append({"code": "notification_delivery_failed"})
        return proposal

    async def respond(self, token, choice, *, via="panel"):
        if choice not in ("accept", "skip"):
            raise HomeAssistantError("invalid_choice")
        async with self.control_lock:
            proposal = self.proposals.pop(token, None)  # consume before awaiting: replay cannot execute
            now = dt_util.utcnow()
            if proposal is None or proposal["expires"] <= now.timestamp() or proposal["epoch"] != self.control_epoch:
                raise HomeAssistantError("proposal_expired")
            if proposal["simulation"]:
                self.practice["accepted" if choice == "accept" else "skipped"] = {"at": now.isoformat(), "verified": True, "via": via}
            if choice == "skip" or proposal["simulation"]:
                self.note("proposal_skipped" if choice == "skip" else "proposal_simulated", zone=proposal["zone"], via=via)
                self.async_update_listeners()
                return {"sent": False, "blocked": "skipped" if choice == "skip" else "simulation"}
            if self.control != "with_notifications" or not self.gate.armed:
                raise HomeAssistantError("not_armed")
            # Refresh every source and re-evaluate the exact proposal immediately before dispatch.
            self.proposal_recent[proposal["zone"]] = (proposal["value"], now.timestamp())
            await self.async_request_refresh()
            zone = next((z for z in (self.data or {}).get("zones", []) if z["id"] == proposal["zone"]), None)
            if proposal["expires"] <= dt_util.utcnow().timestamp() or proposal["epoch"] != self.control_epoch:
                raise HomeAssistantError("proposal_expired")
            if zone is None or zone["decision"].get("desired") != proposal["value"]:
                raise HomeAssistantError("proposal_changed")
            return await self.request(proposal["zone"], proposal["value"], approved=True)

    async def process_control(self, data):
        if not self.gate.armed:
            return
        for zone in data["zones"]:
            decision = zone["decision"]
            if not zone.get("actuator") or not zone.get("control_enabled", True) or decision.get("desired") is None:
                continue
            if decision.get("blocked") not in (None, "approval_required") or decision["desired"] == decision.get("actual"):
                continue
            if self.control == "without_notifications":
                try:
                    result = await self.request(zone["id"], decision["desired"], snapshot=data)
                    if result["blocked"]:
                        decision["blocked"] = result["blocked"]
                except HomeAssistantError:
                    self.disarm()
                    self.mode = "shadow"
                    self.resume_after = dt_util.utcnow().timestamp() + 300
                    data.update(mode="shadow", armed=False, control="shadow")
                    decision["blocked"] = "service_failed"
                    self.note("action_failed", zone=zone["id"], reason="service_failed")
                    break
            elif self.control == "with_notifications":
                recent = self.proposal_recent.get(zone["id"])
                if recent is None or recent[0] != decision["desired"] or data["timestamp"] - recent[1] >= 1800:
                    old_data = self.data
                    self.data = data
                    try:
                        await self.create_proposal(zone["id"])
                    finally:
                        self.data = old_data

    def listen_notifications(self):
        from .const import DOMAIN

        async def receive(event):
            action = event.data.get("action", "")
            prefix = f"{DOMAIN}:{self.entry.entry_id}:"
            if not isinstance(action, str) or not action.startswith(prefix):
                return
            # Bus events are callable by authenticated clients: require a real administrator context.
            user = await self.hass.auth.async_get_user(event.context.user_id) if event.context.user_id else None
            if user is None or not user.is_admin:
                self.note("notification_unauthorized")
                return
            parts = action[len(prefix) :].split(":")
            if len(parts) != 2:
                return
            try:
                await self.respond(*parts, via="phone")
            except HomeAssistantError as err:
                self.note("proposal_rejected", reason=str(err))

        self.unsub_notification = self.hass.bus.async_listen("mobile_app_notification_action", receive)
