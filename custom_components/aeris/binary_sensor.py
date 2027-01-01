"""Safety and optional shower sharing entities."""

from homeassistant.components.binary_sensor import BinarySensorEntity

from .entity import Entity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities(
        [
            Binary(entry.runtime_data, key, name)
            for key, name in [
                ("shadow", "Shadow mode"),
                ("shower", "Shower activity"),
                ("problem", "Source problem"),
                ("control_active", "Control active"),
            ]
        ]
    )


class Binary(Entity, BinarySensorEntity):
    @property
    def is_on(self):
        d = self.coordinator.data or {}
        if self.key == "control_active":
            return d.get("control_health", {}).get("ok", False)
        return (d.get("mode") == "shadow") if self.key == "shadow" else bool(d.get("issues")) if self.key == "problem" else d.get("shower")

    @property
    def extra_state_attributes(self):
        if self.key != "control_active":
            return None
        health = (self.coordinator.data or {}).get("control_health", {})
        return {"reasons": [r["code"] for r in health.get("reasons", [])], "granted": health.get("granted")}
