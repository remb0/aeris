const q = globalThis, ie = q.ShadowRoot && (q.ShadyCSS === void 0 || q.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, se = /* @__PURE__ */ Symbol(), ce = /* @__PURE__ */ new WeakMap();
let ze = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== se) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (ie && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = ce.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ce.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Pe = (l) => new ze(typeof l == "string" ? l : l + "", void 0, se), N = (l, ...e) => {
  const t = l.length === 1 ? l[0] : e.reduce((n, i, o) => n + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + l[o + 1], l[0]);
  return new ze(t, l, se);
}, Re = (l, e) => {
  if (ie) l.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), i = q.litNonce;
    i !== void 0 && n.setAttribute("nonce", i), n.textContent = t.cssText, l.appendChild(n);
  }
}, he = ie ? (l) => l : (l) => l instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return Pe(t);
})(l) : l;
const { is: Te, defineProperty: Ve, getOwnPropertyDescriptor: He, getOwnPropertyNames: Ue, getOwnPropertySymbols: Be, getPrototypeOf: Ie } = Object, K = globalThis, pe = K.trustedTypes, We = pe ? pe.emptyScript : "", Le = K.reactiveElementPolyfillSupport, R = (l, e) => l, ne = { toAttribute(l, e) {
  switch (e) {
    case Boolean:
      l = l ? We : null;
      break;
    case Object:
    case Array:
      l = l == null ? l : JSON.stringify(l);
  }
  return l;
}, fromAttribute(l, e) {
  let t = l;
  switch (e) {
    case Boolean:
      t = l !== null;
      break;
    case Number:
      t = l === null ? null : Number(l);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(l);
      } catch {
        t = null;
      }
  }
  return t;
} }, Se = (l, e) => !Te(l, e), ue = { attribute: !0, type: String, converter: ne, reflect: !1, useDefault: !1, hasChanged: Se };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), K.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let C = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ue) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(e, n, t);
      i !== void 0 && Ve(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: i, set: o } = He(this.prototype, e) ?? { get() {
      return this[t];
    }, set(s) {
      this[t] = s;
    } };
    return { get: i, set(s) {
      const d = i?.call(this);
      o?.call(this, s), this.requestUpdate(e, d, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ue;
  }
  static _$Ei() {
    if (this.hasOwnProperty(R("elementProperties"))) return;
    const e = Ie(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const t = this.properties, n = [...Ue(t), ...Be(t)];
      for (const i of n) this.createProperty(i, t[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [n, i] of t) this.elementProperties.set(n, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, n] of this.elementProperties) {
      const i = this._$Eu(t, n);
      i !== void 0 && this._$Eh.set(i, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const i of n) t.unshift(he(i));
    } else e !== void 0 && t.push(he(e));
    return t;
  }
  static _$Eu(e, t) {
    const n = t.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Re(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, n) {
    this._$AK(e, n);
  }
  _$ET(e, t) {
    const n = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, n);
    if (i !== void 0 && n.reflect === !0) {
      const o = (n.converter?.toAttribute !== void 0 ? n.converter : ne).toAttribute(t, n.type);
      this._$Em = e, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, i = n._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const o = n.getPropertyOptions(i), s = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : ne;
      this._$Em = i;
      const d = s.fromAttribute(t, o.type);
      this[i] = d ?? this._$Ej?.get(i) ?? d, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, i = !1, o) {
    if (e !== void 0) {
      const s = this.constructor;
      if (i === !1 && (o = this[e]), n ??= s.getPropertyOptions(e), !((n.hasChanged ?? Se)(o, t) || n.useDefault && n.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(s._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: i, wrapped: o }, s) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, s ?? t ?? this[e]), o !== !0 || s !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), i === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [i, o] of this._$Ep) this[i] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [i, o] of n) {
        const { wrapped: s } = o, d = this[i];
        s !== !0 || this._$AL.has(i) || d === void 0 || this.C(i, void 0, o, d);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (n) {
      throw e = !1, this._$EM(), n;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[R("elementProperties")] = /* @__PURE__ */ new Map(), C[R("finalized")] = /* @__PURE__ */ new Map(), Le?.({ ReactiveElement: C }), (K.reactiveElementVersions ??= []).push("2.1.2");
const ae = globalThis, ge = (l) => l, J = ae.trustedTypes, me = J ? J.createPolicy("lit-html", { createHTML: (l) => l }) : void 0, Ae = "$lit$", k = `lit$${Math.random().toFixed(9).slice(2)}$`, Ee = "?" + k, Ze = `<${Ee}>`, E = document, T = () => E.createComment(""), V = (l) => l === null || typeof l != "object" && typeof l != "function", oe = Array.isArray, qe = (l) => oe(l) || typeof l?.[Symbol.iterator] == "function", ee = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, fe = /-->/g, ve = />/g, S = RegExp(`>|${ee}(?:([^\\s"'>=/]+)(${ee}*=${ee}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), $e = /'/g, _e = /"/g, je = /^(?:script|style|textarea|title)$/i, Ce = (l) => (e, ...t) => ({ _$litType$: l, strings: e, values: t }), a = Ce(1), v = Ce(2), M = /* @__PURE__ */ Symbol.for("lit-noChange"), c = /* @__PURE__ */ Symbol.for("lit-nothing"), be = /* @__PURE__ */ new WeakMap(), A = E.createTreeWalker(E, 129);
function Me(l, e) {
  if (!oe(l) || !l.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return me !== void 0 ? me.createHTML(e) : e;
}
const Ge = (l, e) => {
  const t = l.length - 1, n = [];
  let i, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", s = P;
  for (let d = 0; d < t; d++) {
    const h = l[d];
    let u, p, g = -1, $ = 0;
    for (; $ < h.length && (s.lastIndex = $, p = s.exec(h), p !== null); ) $ = s.lastIndex, s === P ? p[1] === "!--" ? s = fe : p[1] !== void 0 ? s = ve : p[2] !== void 0 ? (je.test(p[2]) && (i = RegExp("</" + p[2], "g")), s = S) : p[3] !== void 0 && (s = S) : s === S ? p[0] === ">" ? (s = i ?? P, g = -1) : p[1] === void 0 ? g = -2 : (g = s.lastIndex - p[2].length, u = p[1], s = p[3] === void 0 ? S : p[3] === '"' ? _e : $e) : s === _e || s === $e ? s = S : s === fe || s === ve ? s = P : (s = S, i = void 0);
    const _ = s === S && l[d + 1].startsWith("/>") ? " " : "";
    o += s === P ? h + Ze : g >= 0 ? (n.push(u), h.slice(0, g) + Ae + h.slice(g) + k + _) : h + k + (g === -2 ? d : _);
  }
  return [Me(l, o + (l[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class H {
  constructor({ strings: e, _$litType$: t }, n) {
    let i;
    this.parts = [];
    let o = 0, s = 0;
    const d = e.length - 1, h = this.parts, [u, p] = Ge(e, t);
    if (this.el = H.createElement(u, n), A.currentNode = this.el.content, t === 2 || t === 3) {
      const g = this.el.content.firstChild;
      g.replaceWith(...g.childNodes);
    }
    for (; (i = A.nextNode()) !== null && h.length < d; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const g of i.getAttributeNames()) if (g.endsWith(Ae)) {
          const $ = p[s++], _ = i.getAttribute(g).split(k), j = /([.?@])?(.*)/.exec($);
          h.push({ type: 1, index: o, name: j[2], strings: _, ctor: j[1] === "." ? Je : j[1] === "?" ? Ye : j[1] === "@" ? Ke : Q }), i.removeAttribute(g);
        } else g.startsWith(k) && (h.push({ type: 6, index: o }), i.removeAttribute(g));
        if (je.test(i.tagName)) {
          const g = i.textContent.split(k), $ = g.length - 1;
          if ($ > 0) {
            i.textContent = J ? J.emptyScript : "";
            for (let _ = 0; _ < $; _++) i.append(g[_], T()), A.nextNode(), h.push({ type: 2, index: ++o });
            i.append(g[$], T());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Ee) h.push({ type: 2, index: o });
      else {
        let g = -1;
        for (; (g = i.data.indexOf(k, g + 1)) !== -1; ) h.push({ type: 7, index: o }), g += k.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const n = E.createElement("template");
    return n.innerHTML = e, n;
  }
}
function O(l, e, t = l, n) {
  if (e === M) return e;
  let i = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const o = V(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== o && (i?._$AO?.(!1), o === void 0 ? i = void 0 : (i = new o(l), i._$AT(l, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = i : t._$Cl = i), i !== void 0 && (e = O(l, i._$AS(l, e.values), i, n)), e;
}
class Fe {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: n } = this._$AD, i = (e?.creationScope ?? E).importNode(t, !0);
    A.currentNode = i;
    let o = A.nextNode(), s = 0, d = 0, h = n[0];
    for (; h !== void 0; ) {
      if (s === h.index) {
        let u;
        h.type === 2 ? u = new U(o, o.nextSibling, this, e) : h.type === 1 ? u = new h.ctor(o, h.name, h.strings, this, e) : h.type === 6 && (u = new Qe(o, this, e)), this._$AV.push(u), h = n[++d];
      }
      s !== h?.index && (o = A.nextNode(), s++);
    }
    return A.currentNode = E, i;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class U {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, i) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = i, this._$Cv = i?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = O(this, e, t), V(e) ? e === c || e == null || e === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : e !== this._$AH && e !== M && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : qe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== c && V(this._$AH) ? this._$AA.nextSibling.data = e : this.T(E.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, i = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = H.createElement(Me(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === i) this._$AH.p(t);
    else {
      const o = new Fe(i, this), s = o.u(this.options);
      o.p(t), this.T(s), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = be.get(e.strings);
    return t === void 0 && be.set(e.strings, t = new H(e)), t;
  }
  k(e) {
    oe(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, i = 0;
    for (const o of e) i === t.length ? t.push(n = new U(this.O(T()), this.O(T()), this, this.options)) : n = t[i], n._$AI(o), i++;
    i < t.length && (this._$AR(n && n._$AB.nextSibling, i), t.length = i);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = ge(e).nextSibling;
      ge(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Q {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, i, o) {
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = e, this.name = t, this._$AM = i, this.options = o, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = c;
  }
  _$AI(e, t = this, n, i) {
    const o = this.strings;
    let s = !1;
    if (o === void 0) e = O(this, e, t, 0), s = !V(e) || e !== this._$AH && e !== M, s && (this._$AH = e);
    else {
      const d = e;
      let h, u;
      for (e = o[0], h = 0; h < o.length - 1; h++) u = O(this, d[n + h], t, h), u === M && (u = this._$AH[h]), s ||= !V(u) || u !== this._$AH[h], u === c ? e = c : e !== c && (e += (u ?? "") + o[h + 1]), this._$AH[h] = u;
    }
    s && !i && this.j(e);
  }
  j(e) {
    e === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Je extends Q {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === c ? void 0 : e;
  }
}
class Ye extends Q {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== c);
  }
}
class Ke extends Q {
  constructor(e, t, n, i, o) {
    super(e, t, n, i, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = O(this, e, t, 0) ?? c) === M) return;
    const n = this._$AH, i = e === c && n !== c || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, o = e !== c && (n === c || i);
    i && this.element.removeEventListener(this.name, this, n), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Qe {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    O(this, e);
  }
}
const Xe = ae.litHtmlPolyfillSupport;
Xe?.(H, U), (ae.litHtmlVersions ??= []).push("3.3.3");
const et = (l, e, t) => {
  const n = t?.renderBefore ?? e;
  let i = n._$litPart$;
  if (i === void 0) {
    const o = t?.renderBefore ?? null;
    n._$litPart$ = i = new U(e.insertBefore(T(), o), o, void 0, t ?? {});
  }
  return i._$AI(l), i;
};
const re = globalThis;
class w extends C {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = et(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return M;
  }
}
w._$litElement$ = !0, w.finalized = !0, re.litElementHydrateSupport?.({ LitElement: w });
const tt = re.litElementPolyfillSupport;
tt?.({ LitElement: w });
(re.litElementVersions ??= []).push("4.2.2");
function nt(l) {
  return l === "thermis" ? v`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="THERMIS logo"><path d="M22 3c3 10-7 12-4 20 1-4 4-6 7-8 0 5 8 8 7 15C30 42 7 39 8 26 8 16 19 14 22 3Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 24c-7 7-4 12 1 12 6 0 7-7 2-10" fill="currentColor" opacity=".55"/></svg>` : v`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="AERIS logo"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 15h23c10 0 10-12 3-12-5 0-7 5-4 7"/><path d="M6 22h26c9 0 9 13 1 13-5 0-7-5-4-7"/><path d="M2 29h15c7 0 7 8 1 8"/></g></svg>`;
}
const it = N`
:host{font-size:15px}main{max-width:1600px;padding:26px 48px 64px}h1,h2,h3{font-family:var(--z-font)}h2{font-size:22px;letter-spacing:-.3px}.app-header{display:flex;flex-wrap:wrap;align-items:center;gap:22px;padding:12px 26px;margin:0;background:var(--z-card);border-bottom:1px solid var(--z-border)}.brand{display:flex;align-items:center;gap:13px;flex-shrink:0}.brand-mark{display:block;width:34px;height:40px;color:var(--accent)}.brand h1{font-size:23px;letter-spacing:3px;line-height:1;margin:0;font-weight:650}.app-tabs{display:flex;gap:2px;align-items:center;flex:1;padding:0;margin:0;border:0;border-radius:0;background:none;min-width:0;overflow:auto}.app-tabs button{flex:0 0 auto;padding:12px 17px;border-radius:30px;font-size:15px;background:none;color:var(--z-text)}.app-tabs button.active{background:var(--z-text);color:var(--z-card);font-weight:600}.header-tools{display:flex;align-items:center;gap:12px;flex-shrink:0}.header-status{font-size:13px;border:1px solid var(--z-border);border-radius:24px;padding:9px 14px;white-space:nowrap}.header-refresh{min-height:36px;width:36px;padding:0;border-radius:50%;background:none}.version-details{position:relative}.version-details>summary{width:auto;height:auto;border:0;line-height:1.4;border-radius:6px;padding:7px 0;color:var(--z-muted);font-size:13px;font-weight:400;white-space:nowrap}.version-details[open]{grid-column:auto}.version-popover{position:absolute;z-index:10;right:0;top:100%;width:300px;max-width:80vw;padding:16px;background:var(--z-card);border:1px solid var(--z-border);border-radius:14px;box-shadow:0 8px 25px #0002;overflow-wrap:anywhere}.version-popover p{background:none;padding:0;margin:8px 0}.settings-layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:24px;align-items:start}.settings-nav{display:flex;flex-direction:column;gap:0;position:sticky;top:18px;max-height:calc(100vh - 40px);overflow-y:auto;border:1px solid var(--z-border);border-radius:20px;padding:10px;background:var(--z-card);margin:0;overflow-x:hidden;overflow-y:auto}.settings-nav button{flex:none;display:block;text-align:left;width:100%;padding:14px 15px;border:0;border-radius:12px;background:none;color:var(--z-text);white-space:normal;line-height:1.4}.settings-nav button strong{display:block;font-weight:500;font-size:15px}.settings-nav button small{display:block;font-size:12px;color:var(--z-muted);margin-top:2px}.settings-nav button.active{background:var(--z-text);color:var(--z-card)}.settings-nav button.active strong{font-weight:650}.settings-nav button.active small{color:inherit;opacity:.72}.settings-content{min-width:0}.settings-content>.card{padding:26px;border-radius:20px}.settings-content>.card>h2{margin-bottom:20px}.settings-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:24px}.settings-top .search{margin:0;max-width:360px}.settings-top h2{margin-bottom:5px}.settings-top p{margin:0}.settings-tools{margin-bottom:18px}.settings-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:14px 0;margin-top:8px;border-top:1px solid var(--z-border)}.field{grid-template-columns:minmax(0,1fr) minmax(150px,240px);gap:24px;padding:22px 0;align-items:start}.field:first-of-type{padding-top:10px}.field:last-child{border-bottom:0}.field-copy{min-width:0}.field-title{display:flex;gap:9px;align-items:center;margin-bottom:7px;font-size:16px;font-weight:600}.field-title label{font-size:inherit;font-weight:inherit}.field-help{margin:0;color:var(--z-muted);font-size:14px;line-height:1.5}.field-default{display:block;color:var(--z-muted);font-size:12px;margin-top:6px}.field .reset-field{min-height:24px;padding:0;font-size:12px;color:var(--z-muted);background:none;border:0}.field-control{display:flex;align-items:start;gap:10px;justify-content:flex-end;min-width:0}.field-control>div{flex:1;min-width:0}.field-control .field-unit{padding-top:12px;color:var(--z-muted);font-size:13px;white-space:nowrap}.field-control input:not([type=checkbox]){text-align:right;min-height:44px}.field-control:has(input[type=checkbox])>div{flex:0 0 auto}.field-control input[type=checkbox]{margin-top:10px;appearance:none;width:42px;height:24px;border-radius:20px;background:var(--z-track);position:relative;cursor:pointer}.field-control input[type=checkbox]::after{content:'';position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:var(--z-muted);transition:transform .15s}.field-control input[type=checkbox]:checked{background:var(--accent);border-color:var(--accent)}.field-control input[type=checkbox]:checked::after{transform:translateX(18px);background:#fff}.field-control ha-selector{display:block;width:100%}.field-info{display:inline-block}.field-info>summary{width:24px;height:24px;line-height:22px;border-color:#668eb8;color:#668eb8;font-family:serif;font-style:italic;font-weight:500}.field-info[open]{grid-column:auto}.field-info p{margin:8px 0;font-weight:400}.settings-content>.banner{margin-bottom:16px}.primary{background:var(--z-text);color:var(--z-card);border-color:var(--z-text)}
.plan-details>summary{width:auto;height:auto;line-height:1.5;text-align:left;border:0;border-radius:0;font:600 16px var(--z-font);padding:4px 0}.plan-details[open]>summary{margin-bottom:20px}.plan-details>section{margin-top:16px}.shower-summary{grid-template-columns:repeat(3,minmax(0,1fr))}.shower-summary .card{margin-bottom:0}.shower-plan .source-summary{margin-top:16px}.weekday-choices{display:flex;flex-wrap:wrap;gap:8px}.weekday-choices label{display:flex;align-items:center;gap:5px}.weekday-choices input[type=checkbox]{appearance:auto;width:18px;height:18px;min-height:18px;margin:0;padding:0}.weekday-choices input[type=checkbox]::after{display:none}@media(max-width:1150px){.app-header{gap:12px 20px}.app-tabs{order:3;flex-basis:100%}.header-tools{margin-left:auto}main{padding:24px}.settings-layout{grid-template-columns:220px minmax(0,1fr);gap:18px}}
@media(max-width:700px){.shower-summary{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:18px}.shower-summary .card{padding:12px}.shower-summary .value{font-size:20px}.shower-summary .muted{font-size:12px}.app-header{padding:14px 16px;flex-direction:row;align-items:center}.brand h1{font-size:20px}.brand-mark{width:29px;height:32px}.header-tools{gap:8px}.header-status{font-size:11px;padding:7px 9px}.header-refresh{display:none}.version-details>summary{font-size:12px}.app-tabs{gap:2px}.app-tabs button{padding:10px 13px;font-size:14px}main{padding:20px 14px 40px}.settings-layout{grid-template-columns:minmax(0,1fr);gap:18px}.settings-nav{position:static;flex-direction:row;overflow-x:auto;border-radius:14px;padding:5px;max-width:100%}.settings-nav button{flex:0 0 auto;width:auto;padding:10px 13px;white-space:nowrap}.settings-nav button small{display:none}.settings-nav button strong{font-size:13px}.settings-content>.card{padding:20px}.field{grid-template-columns:minmax(0,1fr);gap:12px;padding:20px 0}.field>div{grid-column:1}.field-control{max-width:100%;justify-content:flex-start}.field-control>div{max-width:none}.field-control input:not([type=checkbox]){text-align:left}.settings-top{display:block}.settings-top .search{margin-top:16px;max-width:none}.field-title{font-size:15px}.settings-actions .primary{flex:1}.version-popover{right:0}}
@media(max-width:390px){.header-status{max-width:100px;overflow:hidden;text-overflow:ellipsis}.app-header{gap:10px}.brand{gap:8px}.header-tools{gap:7px}.brand h1{font-size:18px;letter-spacing:2px}}

/* Header, tabs and information affordance match the owning ZEPHYR components. */
.app-header{gap:12px 28px;padding:12px 32px}.brand{gap:10px;font-family:var(--z-font-head);font-weight:700;letter-spacing:.12em}.brand h1{font-family:var(--z-font-head);font-size:22px;letter-spacing:.12em;font-weight:700}.brand-mark{width:32px;height:32px}.app-tabs{gap:4px}.app-tabs button{min-height:44px;padding:0 16px;font-size:14px;border-radius:999px}.app-tabs button:hover{background:var(--z-track)}.app-tabs button.active{background:var(--z-text);color:var(--z-on-text)}.primary{background:var(--z-text);color:var(--z-on-text)}.field-info>summary{border-color:var(--z-charge);color:var(--z-charge);font-style:italic}.field-info[open]>summary{background:var(--z-charge);color:white}.field-info[open] p{position:static;background:var(--z-info-bg);border-radius:10px;padding:12px 14px;max-width:640px;line-height:1.6}.field-title:has(.field-info[open]){flex-wrap:wrap}.field-info[open]{flex-basis:100%}.airco-units-field{grid-template-columns:1fr}.airco-units-field .field-control,.airco-units-field .field-control>div{max-width:none;width:100%}.airco-units-field .field-control>div{display:block}

.plan-zone{background:linear-gradient(90deg,color-mix(in srgb,var(--z-charge) 4%,var(--z-card)),var(--z-card) 55%)}.plan-zone[data-state=hold]{background:linear-gradient(90deg,color-mix(in srgb,var(--z-hold) 6%,var(--z-card)),var(--z-card) 55%)}.plan-zone[data-state=ignored]{background:var(--z-card);border-style:dashed}.legend .line{border-color:var(--z-charge)}
`;
class st extends w {
  constructor() {
    super(...arguments), this.entity = "", this.busy = !1, this.error = "";
  }
  static {
    this.properties = { hass: { attribute: !1 }, entity: {}, busy: { state: !0 }, error: { state: !0 } };
  }
  static {
    this.styles = N`:host{display:block;margin:16px 0}section{border:1px solid var(--z-border,#ddd);border-radius:12px;padding:16px}button{font:inherit;min-height:44px;padding:10px 14px;border:1px solid var(--z-border,#bbb);border-radius:8px;color:var(--z-text,#222);background:var(--z-card,#fff);cursor:pointer}button[aria-pressed=true]{border:2px solid var(--accent,#2082ad)}.actions{display:flex;flex-wrap:wrap;gap:8px}p{line-height:1.5}.error{color:#b00020}`;
  }
  async apply(e) {
    const t = this.hass?.states[this.entity], n = t?.attributes.options;
    if (!(this.busy || !this.entity.startsWith("select.") || !t || ["unknown", "unavailable"].includes(t.state) || !Array.isArray(n) || !n.includes(e))) {
      this.busy = !0, this.error = "";
      try {
        await this.hass?.callWS({ type: "call_service", domain: "select", service: "select_option", service_data: { entity_id: this.entity, option: e } });
      } catch (i) {
        this.error = String(i.message ?? i);
      } finally {
        this.busy = !1;
      }
    }
  }
  render() {
    const e = this.hass?.language?.startsWith("nl"), t = this.hass?.states[this.entity], n = t?.attributes.options;
    return a`<section><h3>${e ? "Ventilatie · handbediening" : "Ventilation · manual control"}</h3><p>${e ? "Deze knoppen bedienen de bestaande ventilatie rechtstreeks. Een handmatige wijziging krijgt tijdelijk voorrang op automatische AERIS-voorstellen." : "These buttons directly operate the existing ventilation. Manual changes temporarily take priority over automatic AERIS proposals."}</p><p>${String(t?.attributes.friendly_name ?? this.entity)} · ${t?.state ?? "—"}</p><div class="actions">${Array.isArray(n) ? n.map((i, o) => a`<button ?disabled=${this.busy || ["unknown", "unavailable"].includes(t?.state ?? "unknown")} aria-pressed=${t?.state === i} @click=${() => this.apply(String(i))}>${String(i)}${n.length === 4 ? ` · ${e ? ["Laag", "Gemiddeld", "Hoog", "Max"][o] : ["Low", "Medium", "High", "Max"][o]}` : ""}</button>`) : a`<p>${e ? "Geen beschikbare standkeuze." : "No available stage selection."}</p>`}</div>${this.error ? a`<p class="error" role="alert">${this.error}</p>` : ""}</section>`;
  }
}
customElements.get("aeris-manual-ventilation") || customElements.define("aeris-manual-ventilation", st);
class at extends w {
  constructor() {
    super(...arguments), this.entities = [], this.cvEntities = [], this.cards = [], this.generation = 0, this.signature = "";
  }
  static {
    this.properties = { hass: { attribute: !1 }, entities: { attribute: !1 }, cvEntities: { attribute: !1 }, cards: { state: !0 } };
  }
  static {
    this.styles = N`:host{display:block}section{margin:18px 0;border:1px solid var(--z-border,#ddd);border-radius:14px;padding:18px}table{width:100%;border-collapse:collapse;font-size:13px;overflow-wrap:anywhere}td,th{text-align:left;padding:9px 5px;border-bottom:1px solid var(--z-border,#ddd)}.scroll{overflow:auto}p{line-height:1.5}.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin-top:16px}`;
  }
  updated(e) {
    for (const n of this.cards) n.hass = this.hass;
    const t = JSON.stringify(this.entities.map((n) => [n, this.hass?.states[n]?.attributes.unit_of_measurement, this.cvEntities.includes(n)]));
    (e.has("entities") || e.has("cvEntities") || e.has("hass")) && t !== this.signature && (this.signature = t, this.loadCards());
  }
  async loadCards() {
    const e = ++this.generation, t = window;
    if (t.loadCardHelpers)
      try {
        const n = await t.loadCardHelpers(), i = /* @__PURE__ */ new Map();
        for (const s of this.entities) {
          const d = this.hass?.states[s]?.attributes.unit_of_measurement;
          if (typeof d == "string" && ["°C", "°F", "%"].includes(d)) {
            const h = (this.cvEntities.includes(s) ? "CV · " : "") + d;
            i.set(h, [...i.get(h) ?? [], s]);
          }
        }
        const o = Array.from(i, ([s, d]) => n.createCardElement({ type: "history-graph", title: `${this.hass?.language?.startsWith("nl") ? "Bronvergelijking" : "Source comparison"} · ${s}`, hours_to_show: 24, entities: d }));
        if (e !== this.generation) return;
        for (const s of o) s.hass = this.hass;
        this.cards = o;
      } catch {
        this.cards = [];
      }
  }
  render() {
    const e = this.hass?.language?.startsWith("nl");
    return this.entities.length ? a`<section><h2>${e ? "Bronnen en aanvullende metingen" : "Sources and supporting measurements"}</h2><p>${e ? "Deze bronnen zijn zichtbaar als context en vergelijking. Alleen de geselecteerde zonebronnen bepalen het regelgemiddelde. Onbekende waarden worden niet door nul vervangen." : "These sources provide context and comparison. Only selected zone sources determine the control aggregate. Unknown values are not replaced with zero."}</p><div class="scroll"><table><thead><tr><th>${e ? "Bron" : "Source"}</th><th>${e ? "Waarde" : "Value"}</th></tr></thead><tbody>${this.entities.map((t) => {
      const n = this.hass?.states[t];
      return a`<tr><td>${String(n?.attributes.friendly_name ?? t)}</td><td>${n?.state ?? "unknown"} ${String(n?.attributes.unit_of_measurement ?? "")}</td></tr>`;
    })}</tbody></table></div><div class="charts">${this.cards}</div></section>` : "";
  }
}
customElements.get("aeris-context-sources") || customElements.define("aeris-context-sources", at);
const ot = N`
  :host {
    --z-bg: #f4f5f2;
    --z-card: #ffffff;
    --z-border: #e1e4de;
    --z-text: #1a1e1c;
    --z-muted: #565d59;
    --z-track: #e8ebe6;
    --z-on-text: #ffffff;
    --z-charge: #1f5fc4;
    --z-deliver: #f0a04b;
    --z-hold-a: #aeb8c8;
    --z-hold-b: #eef1f6;
    --z-hold: #a7b0b8;
    --z-empty: #c9ced2;
    --z-solar-over: #b5ac5a;
    --z-export: #16917a;
    --z-import: #c62828;
    --z-solar: #f2c230;
    --z-warn-bg: #fdebd5;
    --z-warn-text: #5c3300;
    --z-info-bg: #eef3fb;
    --z-bar: #8c9792;
    --z-good-bg: #ddf2ec;
    --z-good-text: #0b5a4b;
    --z-bad-bg: #fbdcdc;
    --z-bad-text: #7a1414;
    /* House picture on Stroom: flow lines, boxes and labels (light: the ontwerpchat mock). */
    --h-sun: #f2a900;
    --h-batt: #1fb866;
    --h-grid: #e5484d;
    --h-house: #2f8cff;
    --h-ev: #8b5cf6;
    --h-exp: #e5484d;
    --h-box: #ffffff;
    --h-pill: #ffffff;
    --z-font: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
    --z-font-head: "Space Grotesk", Inter, system-ui, sans-serif;
  }
  :host([dark]) {
    --z-bg: #0f1211;
    --z-card: #191d1b;
    --z-border: #2b312e;
    --z-text: #ecefec;
    --z-muted: #a4aca7;
    --z-track: #2b312e;
    --z-on-text: #0f1211;
    /* Plan colours (kleurstijl, 02-12): muted, solid; the prices stay dominant. */
    --z-charge: #668eb8;
    --z-deliver: #c18d60;
    --z-hold-a: #56607a;
    --z-hold-b: #232833;
    --z-hold: #78838c;
    --z-empty: #41494f;
    --z-export: #65a69a;
    --z-import: #ff7a7a;
    --z-solar: #c5ab59;
    --z-solar-over: #a9a16b;
    --z-warn-bg: #3a2a14;
    --z-warn-text: #f7d4a8;
    --z-info-bg: #1b2433;
    --z-bar: #858b89;
    --z-good-bg: #163b33;
    --z-good-text: #9fe3cf;
    --z-bad-bg: #3d1a1a;
    --z-bad-text: #f5b4b4;
    --h-sun: #ffcf1f;
    --h-batt: #22d3b5;
    --h-grid: #ff4d4d;
    --h-house: #2f8cff;
    --h-ev: #a86bff;
    --h-exp: #ff3b3b;
    --h-box: #202523;
    --h-pill: #191d1b;
  }
`, rt = "Plan", lt = "Control", dt = "Savings", ct = "Settings", ht = "Diagnostics", pt = "Shadow Mode · automatic control off", ut = "Refresh", gt = "Connecting to Home Assistant…", mt = "Connection failed. Retry or check Diagnostics.", ft = "No zones configured. Add sources and zones in Settings.", vt = "Measured history", $t = "Prediction", _t = "No qualified prediction yet. Requires weather coverage and enough valid learning samples.", bt = "Outside", wt = "Current tariff", yt = "Presence", xt = "Shower", kt = "Vacation", zt = "Unknown", St = "Yes", At = "No", Et = "Temperature", jt = "Humidity", Ct = "CO₂", Mt = "VOC", Ot = "Proposed target", Nt = "Actual target", Dt = "Reason", Pt = "Blocked by", Rt = "Temporary proposal", Tt = "Duration (minutes)", Vt = "Apply", Ht = "Clear override", Ut = "Save settings", Bt = "Search settings", It = "Import configuration", Wt = "Restore defaults", Lt = "Zone", Zt = "Add zone", qt = "Remove", Gt = "Name", Ft = "Actuator", Jt = "Open window", Yt = "Select stages (low to high, comma separated)", Kt = "Number device minimum", Qt = "Number device maximum", Xt = "Area", en = "Device", tn = "Duration", nn = "Observed intervals only; this is not a complete day total.", sn = "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.", an = "Observed consumption today", on = "Known cost of observed intervals", rn = "Reference method", ln = "Download CSV", dn = "Anonymous diagnostics", cn = "Mode", hn = "Physical authority", pn = "Source checks", un = "Decision and action log", gn = "Automatic control off", mn = "No configured-source issues detected.", fn = "No action requests recorded.", vn = "Now", $n = "Source", _n = "Information", bn = "Unit", wn = "Initial value", yn = "Allowed range", xn = "Configuration imported in Shadow Mode.", kn = "Settings saved. Physical authority remains disabled.", zn = "Request failed", Sn = "Restore defaults? Source selections and zones will be cleared. History remains stored.", An = "No loaded integration entry. Add the integration under Devices & services.", En = "Future", jn = "Past", Cn = "Estimated sensible heat loss", Mn = "Outdoor air is drier", On = "Thermal learning", Nn = "samples", Dn = "Ready", Pn = "Not ready", Rn = "Observations and proposals", Tn = "Beta · observe and validate", Vn = "Tariff validity", Hn = "Available weather forecast", Un = "Existing manual override has priority.", Bn = "New zone", In = "Changing mode never arms physical control in this beta.", Wn = "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.", Ln = { comfort: "Comfort period", night: "Night setback", away: "Confirmed absence", vacation: "Vacation", manual_override: "Manual override", summer: "Summer mode", open_window: "Open window", frost: "Frost protection", missing_temperature: "Temperature unavailable", air_quality: "Air quality priority", shower_or_humidity: "Shower, cooking or humidity demand", drying: "Drying in progress", dry: "Dry", base_ventilation: "Necessary base ventilation", missing_sensors: "Sensor failure fallback", boost_limit_check_sensors: "Boost timer limit: check sensors", minimum_switch_interval: "Minimum switching interval", shadow: "Shadow mode", monitoring: "Monitoring", paused: "Paused", not_armed: "Physical authority not granted", advice: "Advice", automatic: "Automatic", sensor_unavailable_or_stale: "Missing or stale measurement", competing_controller: "Another controller owns this actuator", entity: "Sensor or manual price", zephyr: "ZEPHYR · all-in quarter prices", source_missing: "Source does not exist", source_unavailable: "Source unknown or unavailable", source_invalid: "Invalid value or unit", source_timestamp_invalid: "Invalid sample time", source_stale: "Last report too old", insufficient_sources: "Insufficient valid sources", analysis_only: "Observation only · excluded from control", simulation: "Simulation recorded", skipped: "Skipped", approval_required: "Awaiting choice", zephyr_current_price_missing: "ZEPHYR has no valid current price", zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance", zephyr_prices_invalid: "ZEPHYR price format unusable", notification_service_unavailable: "Phone notification service unavailable; use panel", notification_delivery_failed: "Phone notification failed; use panel", service_failed: "Service failed; authority revoked", source_jump: "Sudden measurement jump", source_flatline_suspected: "Unchanged for a long time; check source", source_outlier: "Outlier against agreeing peers", source_disagreement: "Sources disagree", shared_physical_source: "Same device; not counted twice", sustained_source_outage: "Sustained source outage", manual_control: "Manual control temporarily has priority", manual_user: "Manual user action", external_or_device: "External system or device control", none: "No external controller declared", unknown: "Unknown; review first", node_red: "Node-RED (declared)", other: "Other external system (declared)", observation_only: "Observation only", weekly_schedule: "Weekly schedule", predictive_start: "Learned preheating", predictive_stop: "Learned early stop", learning: "Learning", insufficient_response_samples: "More heating and cooling samples needed", insufficient_temperature_spread: "More temperature variation needed", model_not_identifiable: "Model parameters not yet identifiable", response_coefficients_unphysical: "Model does not yet satisfy physical constraints", heating: "Heating", loss: "Heat loss", wind_loss: "Wind-dependent loss", cloud_solar_proxy: "Solar proxy from clouds", insufficient_drying_samples: "More qualified drying observations needed", drying_conditions_changed: "Fan stage or observation coverage changed", drying_trend_unreliable: "No reliable drying trend yet", no_drying_episode: "No suitable wet episode yet", observed_drying: "Expected drying at current observed fan stage", shower_sensor: "Existing shower detection", humidity_inferred: "Inferred from humidity; shower not proven", observation_gap: "Observation gap", episode_timeout: "Episode exceeded four hours; check conditions", drying_slower_than_reference: "Drying slower than learned reference", ventilator_power_anomaly: "Abnormal power at the same fan stage", insufficient_complete_days: "Not enough complete comparable days", outliers_reduce_coverage: "Insufficient days after outlier checking", no_fit: "No usable reference model yet", nonpositive_slope: "Reference model not plausible yet", learn_stage_power_first: "Learning fan power by stage", phone: "Phone", panel: "Panel", pending: "Awaiting feedback", confirmed: "Actual target confirmed", unconfirmed: "Target not confirmed; check device", failed: "Service failed", authority_revoked: "Automatic authority will be revoked", existing_controllers_retained: "Existing controllers are retained", recorded_history_retained: "Recorded history is retained", learning_context_changed: "Model context changes; recalibration required", observe: "Observe only", planned_return: "Planned return", calendar: "Calendar", manual_operations: "Manual operations", manual_raised_with_advice: "Raised manually with advice", manual_raised_without_advice: "Raised manually without advice", proposals: "Advice proposals", accepted: "Accepted", expired: "No response / expired", external_journal_writer: "Another journal or export writer is active", export_outcome_uncertain: "Export receipt uncertain; verify worksheet", tariff_unavailable: "Tariff is not available yet", tariff_source_missing: "The selected tariff source is missing", tariff_unit_invalid: "The tariff source has an invalid unit", tariff_source_unavailable: "The tariff source is unavailable; no price is assumed", tariff_validity_unknown: "The tariff validity period is unknown or expired", tariff_value_invalid: "The tariff source has no valid amount", motion_supported: "Motion supported", external: "External source", motion_supported_shower: "Motion and wet evidence", shower_maximum_reached: "Maximum shower duration reached", shower_no_recent_motion: "No recent positive occupancy", shower_wet_evidence_ended: "Water/humidity rise ended", awaiting_motion: "No recent motion", awaiting_wet_evidence: "Insufficient wet evidence", shower_first: "Shower and humidity first", all_factors: "All factors", configured: "Configured presence source", person_with_motion: "Person with supporting motion", auto: "Automatic policy", cool: "Cool", off: "Off" }, Zn = "Floor", qn = "Ground floor", Gn = "First floor", Fn = "Attic", Jn = "Unassigned", Yn = "Use this zone for control", Kn = "Control using these zones", Qn = "Empty selection: all enabled zones participate.", Xn = "Combine sensors", ei = "Mean", ti = "Median", ni = "Minimum valid sources", ii = "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.", si = "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.", ai = "Choices in this panel only", oi = "Installed", ri = "Latest", li = "Update available", di = "Up to date", ci = "Marketplace version check unavailable", hi = "Release notes", pi = "Authority applies to this session. Restart, mode or configuration changes revoke it. Notifications require Execute before control. Shadow test choices remain simulations.", ui = "Shadow Mode · simulation only", gi = "Physical control without notifications", mi = "Physical control with actionable notifications", fi = "Active choice", vi = "Proposal", $i = "Shadow test", _i = "Simulate", bi = "Execute", wi = "Skip", yi = "Expires", xi = "Test actionable notification (simulation)", ki = "Included", zi = "Excluded", Si = "Sample age / allowed", Ai = "Electricity · ZEPHYR", Ei = "Physical control is enabled with the selected authority.", ji = "Display floor", Ci = "All floors", Mi = "Source confidence (lowest)", Oi = "Manual control until", Ni = "Next planned target", Di = "Preheat lead", Pi = "Room response", Ri = "Drying model", Ti = "completed wet episodes", Vi = "Learned drying time", Hi = "Forecast validation", Ui = "Within uncertainty band", Bi = "Controller/owner", Ii = "Reviewed", Wi = "Not reviewed", Li = "Possible controllers", Zi = "Resume program", qi = "Sources by room and floor", Gi = "spread", Fi = "Notification practice test", Ji = "Use a zone notification test. Simulate and Skip never change devices. Let a test expire too. Phone interaction is verified only after a response arrives from the phone.", Yi = "Submitted to notification service", Ki = "Simulation chosen", Qi = "Skip chosen", Xi = "Expired proposal", es = "Not tested", ts = "A successful notify call does not prove receipt on the phone. Panel and phone choices are recorded separately.", ns = "Proposed and observed execution", is = "Status", ss = "No automatic device commands have been sent. Manual control is tracked separately.", as = "Shower and wet episode history", os = "Peak", rs = "Drying time", ls = "Consumption and reference", ds = "Only complete days with sufficient meter, weather and context coverage qualify. Reference training uses earlier days with comparable presence and comfort. A difference is not proven savings; without a reference consumption profile the euro difference remains unknown.", cs = "qualified days", hs = "Reference difference", ps = "Reference before", us = "Reference uncertainty band", gs = "Validation without future training data", ms = "days", fs = "Day", vs = "Daily data coverage", $s = "Meter", _s = "Weather", bs = "Presence/comfort", ws = "Complete", ys = "Partial", xs = "Observed power by ventilation stage", ks = "Weekly schedule, return and ownership", zs = "Calendar for this zone", Ss = "Meaning of active calendar event", As = "Planned return", Es = "Return target", js = "External controller", Cs = "I reviewed this device’s controller ownership", Ms = "Observe-only is the default. An event means absence or comfort only when explicitly selected here. Dates use the Home Assistant timezone.", Os = "Existing HA actions are checked by entity, group, device, area, floor and label. Declare Node-RED and other external systems yourself; unreviewed ownership blocks automatic control.", Ns = "Zone weekly schedule", Ds = "Add schedule interval", Ps = "From", Rs = "Until", Ts = "Mon", Vs = "Tue", Hs = "Wed", Us = "Thu", Bs = "Fri", Is = "Sat", Ws = "Sun", Ls = "Setup wizard", Zs = "All settings", qs = "Sources", Gs = "Rooms", Fs = "Controllers", Js = "Source checks", Ys = "Impact", Ks = "The wizard proposes settings and enables nothing. Save explicitly to persist changes; automatic control remains off after saving.", Qs = "Discovered rooms and sources", Xs = "No suitable room sources found", ea = "Previous", ta = "Next", na = "items", ia = "Settings impact", sa = "Preview changes", aa = "No changes", oa = "Maintenance and attention", ra = "No maintenance signals from available observations.", la = "Thermostat · manual control", da = "This card controls the existing thermostat directly when you change a setting. Automatic THERMIS control is separate. Manual changes take priority.", ca = "Manual target", ha = "Set existing thermostat", pa = "Water consumption and shower", ua = "This is the whole-house water meter, not a dedicated shower measurement. The chart shows flow and both shower sources.", ga = "Water today", ma = "Water flow", fa = "Shower text status", va = "Shower detection", $a = { general: "General", advanced: "Advanced", sources: "Sources", tariffs: "Tariffs", comfort: "Comfort and planning", model: "Learning and reference", zones: "Zones", ventilation: "Ventilation", drying: "Drying", air_quality: "Air quality", physics: "House and airflow", airflow: "Airflow", safety: "Safety", journal: "Gas journal and export", previous_model: "Compare previous models", shower: "Shower inference and motion evidence", presence: "Presence", decision_log: "Decision log and spreadsheet", exclusions: "Control exclusions", airco: "AC" }, _a = "AC", ba = {
  plan: rt,
  control: lt,
  savings: dt,
  settings: ct,
  diagnostics: ht,
  shadow: pt,
  refresh: ut,
  loading: gt,
  error: mt,
  empty: ft,
  observed: vt,
  predicted: $t,
  forecast_missing: _t,
  outside: bt,
  price: wt,
  presence: yt,
  shower: xt,
  vacation: kt,
  unknown: zt,
  yes: St,
  no: At,
  temperature: Et,
  humidity: jt,
  co2: Ct,
  voc: Mt,
  desired: Ot,
  actual: Nt,
  reason: Dt,
  blocked: Pt,
  override: Rt,
  minutes: Tt,
  apply: Vt,
  clear: Ht,
  save: Ut,
  search: Bt,
  export: "Export configuration",
  import_config: It,
  reset: Wt,
  zone: Lt,
  add: Zt,
  remove: qt,
  name: Gt,
  actuator: Ft,
  window: Jt,
  select_options: Yt,
  number_min: Kt,
  number_max: Qt,
  area: Xt,
  device: en,
  duration: tn,
  coverage: nn,
  no_savings: sn,
  consumption: an,
  cost: on,
  reference: rn,
  csv: ln,
  diagnostic_export: dn,
  mode: cn,
  armed: hn,
  issues: pn,
  events: un,
  safe: gn,
  no_issues: mn,
  no_events: fn,
  now: vn,
  source: $n,
  help: _n,
  unit: bn,
  recommended: wn,
  allowed: yn,
  imported: xn,
  saved: kn,
  failed: zn,
  confirm_reset: Sn,
  no_entry: An,
  future: En,
  past: jn,
  heat_loss: Cn,
  drying: Mn,
  model: On,
  samples: Nn,
  ready: Dn,
  not_ready: Pn,
  table: Rn,
  beta: Tn,
  tariff_period: Vn,
  weather: Hn,
  manual: Un,
  default_name: Bn,
  mode_notice: In,
  forecast_disclaimer: Wn,
  reasons: Ln,
  floor: Zn,
  begane_grond: qn,
  eerste_verdieping: Gn,
  zolder: Fn,
  unassigned: Jn,
  control_enabled: Yn,
  control_zones: Kn,
  all_when_empty: Qn,
  aggregation: Xn,
  mean: ei,
  median: ti,
  minimum_sources: ni,
  source_age_help: ii,
  date_example: si,
  panel_only: ai,
  installed: oi,
  latest: ri,
  update_available: li,
  up_to_date: di,
  version_unavailable: ci,
  release_notes: hi,
  authority_help: pi,
  authority_shadow: ui,
  authority_without_notifications: gi,
  authority_with_notifications: mi,
  active_authority: fi,
  proposal: vi,
  simulation: $i,
  simulate: _i,
  execute: bi,
  skip: wi,
  expires: yi,
  test_notification: xi,
  included: ki,
  excluded: zi,
  sample_age: Si,
  electricity_zephyr: Ai,
  active_control_notice: Ei,
  display_floor: ji,
  all_floors: Ci,
  source_confidence: Mi,
  manual_until: Oi,
  next_target: Ni,
  preheat_lead: Di,
  response_model: Pi,
  drying_model: Ri,
  completed_episodes: Ti,
  learned_tail: Vi,
  forecast_validation: Hi,
  band_coverage: Ui,
  control_owner: Bi,
  reviewed: Ii,
  not_reviewed: Wi,
  uncertain_targets: Li,
  resume_program: Zi,
  source_overview: qi,
  spread: Gi,
  practice: Fi,
  practice_help: Ji,
  practice_sent: Yi,
  practice_accepted: Ki,
  practice_skipped: Qi,
  practice_expired: Xi,
  not_tested: es,
  phone_delivery_meaning: ts,
  action_verification: ns,
  status: is,
  no_physical_actions: ss,
  shower_history: as,
  peak: os,
  drying_time: rs,
  reference_comparison: ls,
  reference_help: ds,
  qualified_days: cs,
  reference_difference: hs,
  reference_before: ps,
  reference_band: us,
  walk_forward: gs,
  days: ms,
  day: fs,
  data_coverage: vs,
  meter_coverage: $s,
  weather_coverage: _s,
  context_coverage: bs,
  complete: ws,
  partial: ys,
  stage_power: xs,
  planning_and_ownership: ks,
  zone_calendar: zs,
  calendar_policy: Ss,
  planned_return: As,
  return_target: Es,
  external_controller: js,
  ownership_reviewed: Cs,
  calendar_help: Ms,
  ownership_help: Os,
  weekly_schedule: Ns,
  add_schedule: Ds,
  from: Ps,
  until: Rs,
  mon: Ts,
  tue: Vs,
  wed: Hs,
  thu: Us,
  fri: Bs,
  sat: Is,
  sun: Ws,
  setup_wizard: Ls,
  all_settings: Zs,
  wizard_sources: qs,
  wizard_zones: Gs,
  wizard_owners: Fs,
  wizard_check: Js,
  wizard_review: Ys,
  wizard_unsaved: Ks,
  discovered_rooms: Qs,
  no_candidates: Xs,
  previous: ea,
  next: ta,
  items: na,
  settings_impact: ia,
  preview_changes: sa,
  no_changes: aa,
  maintenance: oa,
  no_maintenance: ra,
  direct_thermostat: la,
  direct_thermostat_help: da,
  manual_temperature: ca,
  set_existing_thermostat: ha,
  water_consumption: pa,
  household_water_help: ua,
  water_today: ga,
  water_flow: ma,
  shower_status: fa,
  shower_detection: va,
  groups: $a,
  airco: _a
}, wa = "Plan", ya = "Regeling", xa = "Besparing", ka = "Instellingen", za = "Diagnose", Sa = "Shadow Mode · automatische aansturing uit", Aa = "Vernieuwen", Ea = "Verbinden met Home Assistant…", ja = "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.", Ca = "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.", Ma = "Gemeten historie", Oa = "Voorspelling", Na = "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.", Da = "Buiten", Pa = "Actueel tarief", Ra = "Aanwezigheid", Ta = "Douche", Va = "Vakantie", Ha = "Onbekend", Ua = "Ja", Ba = "Nee", Ia = "Temperatuur", Wa = "Vochtigheid", La = "CO₂", Za = "VOC", qa = "Voorgesteld doel", Ga = "Werkelijk doel", Fa = "Reden", Ja = "Geblokkeerd door", Ya = "Tijdelijk voorstel", Ka = "Duur (minuten)", Qa = "Toepassen", Xa = "Override opheffen", eo = "Instellingen opslaan", to = "Instellingen zoeken", no = "Configuratie importeren", io = "Standaardwaarden herstellen", so = "Zone", ao = "Zone toevoegen", oo = "Verwijderen", ro = "Naam", lo = "Apparaat voor aansturing", co = "Open raam", ho = "Select-standen (laag naar hoog, met komma’s)", po = "Minimum number-apparaat", uo = "Maximum number-apparaat", go = "Ruimte", mo = "Apparaat", fo = "Duur", vo = "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.", $o = "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.", _o = "Geobserveerd verbruik vandaag", bo = "Bekende kosten van geobserveerde intervallen", wo = "Referentiemethode", yo = "CSV downloaden", xo = "Anonieme diagnose", ko = "Bedrijfsmodus", zo = "Fysieke aanstuurbevoegdheid", So = "Broncontroles", Ao = "Beslissingen en acties", Eo = "Automatische aansturing uit", jo = "Geen problemen bij geconfigureerde bronnen gevonden.", Co = "Nog geen aanstuurverzoeken vastgelegd.", Mo = "Nu", Oo = "Bron", No = "Informatie", Do = "Eenheid", Po = "Beginwaarde", Ro = "Toegestaan bereik", To = "Configuratie geïmporteerd in Shadow Mode.", Vo = "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.", Ho = "Verzoek mislukt", Uo = "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.", Bo = "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.", Io = "Toekomst", Wo = "Verleden", Lo = "Geschat voelbaar warmteverlies", Zo = "Buitenlucht is droger", qo = "Thermisch leren", Go = "monsters", Fo = "Gereed", Jo = "Nog niet gereed", Yo = "Metingen en voorstellen", Ko = "Bèta · observeren en valideren", Qo = "Tarief geldig", Xo = "Beschikbare weersverwachting", er = "Bestaande handmatige override houdt voorrang.", tr = "Nieuwe zone", nr = "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.", ir = "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.", sr = { comfort: "Comfortperiode", night: "Nachtverlaging", away: "Bevestigd afwezig", vacation: "Vakantie", manual_override: "Handmatige override", summer: "Zomerstand", open_window: "Open raam", frost: "Vorstbescherming", missing_temperature: "Temperatuur ontbreekt", air_quality: "Luchtkwaliteit heeft voorrang", shower_or_humidity: "Douche, koken of vochtvraag", drying: "Badkamer droogt", dry: "Ontvochtigen", base_ventilation: "Noodzakelijke basisventilatie", missing_sensors: "Terugval bij sensorstoring", boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren", minimum_switch_interval: "Minimale schakeltijd", shadow: "Shadow Mode", monitoring: "Monitoring", paused: "Gepauzeerd", not_armed: "Geen fysieke aanstuurbevoegdheid", advice: "Advies", automatic: "Automatisch", sensor_unavailable_or_stale: "Ontbrekende of oude meting", competing_controller: "Andere regeling bezit dit apparaat", entity: "Sensor of handmatige prijs", zephyr: "ZEPHYR · all-in kwartierprijzen", source_missing: "Bron bestaat niet", source_unavailable: "Bron is onbekend of niet beschikbaar", source_invalid: "Ongeldige waarde of eenheid", source_timestamp_invalid: "Ongeldige meettijd", source_stale: "Laatste rapportage is te oud", insufficient_sources: "Onvoldoende geldige bronnen", analysis_only: "Alleen meten · telt niet mee voor sturing", simulation: "Simulatie geregistreerd", skipped: "Overgeslagen", approval_required: "Wacht op keuze", zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief", zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie", zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar", notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel", notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel", service_failed: "Aanroep mislukt; bevoegdheid ingetrokken", source_jump: "Plotselinge meetsprong", source_flatline_suspected: "Langdurig exact gelijk; controleer bron", source_outlier: "Uitschieter tegenover overeenstemmende bronnen", source_disagreement: "Bronnen verschillen sterk", shared_physical_source: "Zelfde apparaat; niet dubbel meegeteld", sustained_source_outage: "Bron langdurig onbruikbaar", manual_control: "Handbediening heeft tijdelijk voorrang", manual_user: "Handmatig door gebruiker", external_or_device: "Ander systeem of apparaatbediening", none: "Geen externe regeling opgegeven", unknown: "Onbekend; eerst controleren", node_red: "Node-RED (opgegeven)", other: "Ander extern systeem (opgegeven)", observation_only: "Alleen meten", weekly_schedule: "Weekprogramma", predictive_start: "Geleerd voorverwarmen", predictive_stop: "Geleerd eerder stoppen", learning: "Nog aan het leren", insufficient_response_samples: "Meer opwarm- en afkoelmetingen nodig", insufficient_temperature_spread: "Meer variatie in temperatuur nodig", model_not_identifiable: "Modelparameters nog niet onderscheidbaar", response_coefficients_unphysical: "Model voldoet nog niet aan natuurkundige grenzen", heating: "Verwarming", loss: "Warmteverlies", wind_loss: "Windafhankelijk verlies", cloud_solar_proxy: "Zonbenadering uit bewolking", insufficient_drying_samples: "Meer betrouwbare droogmetingen nodig", drying_conditions_changed: "Ventilatiestand of meetdekking veranderde", drying_trend_unreliable: "Nog geen betrouwbare droogtrend", no_drying_episode: "Nog geen geschikte vocht-episode", observed_drying: "Verwachte daling bij huidige gemeten ventilatie", shower_sensor: "Bestaande douche-detectie", humidity_inferred: "Afgeleid uit vocht; douche niet bewezen", observation_gap: "Onderbroken meetreeks", episode_timeout: "Episode langer dan vier uur; controle nodig", drying_slower_than_reference: "Drogen duurt langer dan de geleerde referentie", ventilator_power_anomaly: "Afwijkend ventilatorvermogen bij dezelfde stand", insufficient_complete_days: "Nog onvoldoende volledige, vergelijkbare dagen", outliers_reduce_coverage: "Te weinig dagen na uitschietercontrole", no_fit: "Nog geen bruikbaar referentiemodel", nonpositive_slope: "Referentiemodel nog niet plausibel", learn_stage_power_first: "Ventilatorvermogen per stand wordt nog geleerd", phone: "Telefoon", panel: "Paneel", pending: "Wacht op terugmelding", confirmed: "Werkelijke instelling bevestigd", unconfirmed: "Instelling niet bevestigd; controleer apparaat", failed: "Aanroep mislukt", authority_revoked: "Automatische bevoegdheid wordt ingetrokken", existing_controllers_retained: "Bestaande regelingen blijven bestaan", recorded_history_retained: "Gemeten historie blijft bewaard", learning_context_changed: "Modelcontext verandert; nieuwe kalibratie nodig", observe: "Alleen observeren", planned_return: "Geplande thuiskomst", calendar: "Agenda", manual_operations: "Handmatige bedieningen", manual_raised_with_advice: "Zelf hoger gezet met advies", manual_raised_without_advice: "Zelf hoger gezet zonder advies", proposals: "Adviesvoorstellen", accepted: "Geaccepteerd", expired: "Geen reactie / verlopen", external_journal_writer: "Andere dagboek- of exportschrijver actief", export_outcome_uncertain: "Exportontvangst onzeker; controleer werkblad", tariff_unavailable: "Tarief nog niet beschikbaar", tariff_source_missing: "De ingestelde tariefbron ontbreekt", tariff_unit_invalid: "De tariefbron heeft een onjuiste eenheid", tariff_source_unavailable: "De tariefbron is nog niet beschikbaar; er wordt geen prijs aangenomen", tariff_validity_unknown: "De geldigheidsperiode van dit tarief is onbekend of verlopen", tariff_value_invalid: "De tariefbron levert geen geldig bedrag", motion_supported: "Met bewegingsbewijs", external: "Externe bron", motion_supported_shower: "Beweging en natte aanwijzingen", shower_maximum_reached: "Maximale doucheduur bereikt", shower_no_recent_motion: "Geen recente positieve beweging", shower_wet_evidence_ended: "Water/vochtstijging gestopt", awaiting_motion: "Geen recente beweging", awaiting_wet_evidence: "Geen voldoende natte aanwijzingen", shower_first: "Eerst douche en vocht", all_factors: "Alle factoren", configured: "Bestaande aanwezigheidsbron", person_with_motion: "Persoon met aanvullende beweging", auto: "Automatisch beleid", cool: "Koelen", off: "Uit" }, ar = "Verdieping", or = "Begane grond", rr = "Eerste verdieping", lr = "Zolder", dr = "Niet ingedeeld", cr = "Deze zone gebruiken voor aansturing", hr = "Sturen op deze zones", pr = "Geen selectie: alle ingeschakelde zones tellen mee.", ur = "Sensoren combineren", gr = "Gemiddelde", mr = "Mediaan", fr = "Minimaal geldige bronnen", vr = "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.", $r = "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.", _r = "Alleen keuzes in dit paneel", br = "Geïnstalleerd", wr = "Nieuwste", yr = "Update beschikbaar", xr = "Bijgewerkt", kr = "Versiecontrole via Marketplace niet beschikbaar", zr = "Wijzigingen", Sr = "Aanvragen gelden voor deze sessie. Herstart, modus- of configuratiewijziging trekt de bevoegdheid in. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.", Ar = "Shadow Mode · alleen simulatie", Er = "Fysieke aanstuurbevoegdheid zonder notificaties", jr = "Fysieke aanstuurbevoegdheid met notificaties (actionable)", Cr = "Actieve keuze", Mr = "Voorstel", Or = "Shadow-test", Nr = "Simuleren", Dr = "Uitvoeren", Pr = "Overslaan", Rr = "Geldig tot", Tr = "Keuzenotificatie testen (simulatie)", Vr = "Telt mee", Hr = "Telt niet mee", Ur = "Meetleeftijd / toegestaan", Br = "Elektriciteit · ZEPHYR", Ir = "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.", Wr = "Verdieping weergeven", Lr = "Alle verdiepingen", Zr = "Bronvertrouwen (laagste)", qr = "Handbediening tot", Gr = "Volgende geplande instelling", Fr = "Voorverwarmen", Jr = "Woningrespons", Yr = "Droogmodel", Kr = "voltooide vocht-episoden", Qr = "Geleerde nadroogtijd", Xr = "Voorspelling getoetst", el = "Binnen onzekerheidsband", tl = "Regeling/eigenaar", nl = "Gecontroleerd", il = "Nog niet gecontroleerd", sl = "Mogelijke sturing", al = "Handpauze opheffen", ol = "Bronnen per ruimte en verdieping", rl = "spreiding", ll = "Praktijktest meldingen", dl = "Gebruik een keuzenotificatie-test bij een zone. Simuleren en overslaan veranderen geen apparaten. Laat ook een test verlopen. De telefoontest is pas bevestigd als de keuze vanaf de telefoon is ontvangen.", cl = "Aan meldingsdienst afgegeven", hl = "Simulatie gekozen", pl = "Overslaan gekozen", ul = "Verlopen voorstel", gl = "Nog niet getest", ml = "Een geslaagde notify-aanroep bewijst nog geen ontvangst op de telefoon. Paneelkeuzes en telefoonkeuzes worden apart gelogd.", fl = "Voorstel en werkelijke uitvoering", vl = "Status", $l = "Nog geen automatische apparaatopdrachten verstuurd. Handbediening blijft apart herkenbaar.", _l = "Douche- en vochtgeschiedenis", bl = "Piek", wl = "Droogtijd", yl = "Verbruik en referentie", xl = "Alleen volledige dagen met voldoende meter-, weer- en contextdekking tellen mee. De referentie gebruikt eerdere dagen met vergelijkbare aanwezigheid en comfort. Een verschil is geen bewezen besparing; zonder referentieprofiel blijft het euroverschil onbekend.", kl = "gekwalificeerde dagen", zl = "Verschil met referentie", Sl = "Referentie vóór", Al = "Onzekerheidsband referentie", El = "Toetsing zonder toekomstige trainingsdata", jl = "dagen", Cl = "Dag", Ml = "Meetdekking per dag", Ol = "Meter", Nl = "Weer", Dl = "Aanwezigheid/comfort", Pl = "Volledig", Rl = "Onvolledig", Tl = "Gemeten vermogen per ventilatiestand", Vl = "Weekprogramma, thuiskomst en eigenaarschap", Hl = "Agenda voor deze zone", Ul = "Betekenis actieve agenda-afspraak", Bl = "Geplande thuiskomst", Il = "Gewenst bij thuiskomst", Wl = "Externe aansturing", Ll = "Ik heb het eigenaarschap van dit apparaat gecontroleerd", Zl = "Alleen observeren is standaard. Een afspraak betekent pas afwezigheid of comfort als je dat hier expliciet kiest. Datums volgen de Home Assistant-tijdzone.", ql = "Bestaande HA-acties worden op entiteit, groep, apparaat, ruimte, verdieping en label gecontroleerd. Node-RED en andere externe systemen moet je zelf aangeven; onbekend eigenaarschap blokkeert automatische sturing.", Gl = "Weekprogramma van deze zone", Fl = "Tijdvak toevoegen", Jl = "Vanaf", Yl = "Tot", Kl = "Ma", Ql = "Di", Xl = "Wo", ed = "Do", td = "Vr", nd = "Za", id = "Zo", sd = "Installatiewizard", ad = "Alle instellingen", od = "Bronnen", rd = "Ruimtes", ld = "Regelingen", dd = "Broncontrole", cd = "Gevolgen", hd = "De wizard geeft voorstellen en schakelt niets in. Instellingen worden pas bewaard met Instellingen opslaan; automatische aansturing blijft daarna uit.", pd = "Gevonden ruimtes en bronnen", ud = "Geen bruikbare ruimtebronnen gevonden", gd = "Vorige", md = "Volgende", fd = "onderdelen", vd = "Gevolgen van wijzigingen", $d = "Wijzigingen bekijken", _d = "Geen wijzigingen", bd = "Onderhoud en aandachtspunten", wd = "Geen onderhoudssignalen uit de beschikbare metingen.", yd = "Thermostaat · handbediening", xd = "Deze kaart bedient de bestaande thermostaat rechtstreeks wanneer jij iets instelt. Automatische THERMIS-sturing blijft apart geregeld. Een handmatige wijziging krijgt voorrang.", kd = "Handmatig gewenst", zd = "Bestaande thermostaat instellen", Sd = "Waterverbruik en douche", Ad = "Dit is de watermeter van de hele woning, geen afzonderlijke douchemeting. De grafiek toont debiet en beide douchebronnen.", Ed = "Water vandaag", jd = "Waterstroom", Cd = "Tekststatus douche", Md = "Douche-detectie", Od = { general: "Algemeen", advanced: "Geavanceerd", sources: "Bronnen", tariffs: "Tarieven", comfort: "Comfort en planning", model: "Leren en referentie", zones: "Zones", ventilation: "Ventilatie", drying: "Drogen", air_quality: "Luchtkwaliteit", physics: "Woning en luchtstromen", airflow: "Luchtstromen", safety: "Veiligheid", journal: "Gasdagboek en export", previous_model: "Vorige modellen vergelijken", shower: "Douche-inschatting en bewegingsbewijs", presence: "Aanwezigheid", decision_log: "Beslislog en spreadsheet", exclusions: "Uitsluiten van sturing", airco: "Airco" }, Nd = "Airco", Dd = {
  plan: wa,
  control: ya,
  savings: xa,
  settings: ka,
  diagnostics: za,
  shadow: Sa,
  refresh: Aa,
  loading: Ea,
  error: ja,
  empty: Ca,
  observed: Ma,
  predicted: Oa,
  forecast_missing: Na,
  outside: Da,
  price: Pa,
  presence: Ra,
  shower: Ta,
  vacation: Va,
  unknown: Ha,
  yes: Ua,
  no: Ba,
  temperature: Ia,
  humidity: Wa,
  co2: La,
  voc: Za,
  desired: qa,
  actual: Ga,
  reason: Fa,
  blocked: Ja,
  override: Ya,
  minutes: Ka,
  apply: Qa,
  clear: Xa,
  save: eo,
  search: to,
  export: "Configuratie exporteren",
  import_config: no,
  reset: io,
  zone: so,
  add: ao,
  remove: oo,
  name: ro,
  actuator: lo,
  window: co,
  select_options: ho,
  number_min: po,
  number_max: uo,
  area: go,
  device: mo,
  duration: fo,
  coverage: vo,
  no_savings: $o,
  consumption: _o,
  cost: bo,
  reference: wo,
  csv: yo,
  diagnostic_export: xo,
  mode: ko,
  armed: zo,
  issues: So,
  events: Ao,
  safe: Eo,
  no_issues: jo,
  no_events: Co,
  now: Mo,
  source: Oo,
  help: No,
  unit: Do,
  recommended: Po,
  allowed: Ro,
  imported: To,
  saved: Vo,
  failed: Ho,
  confirm_reset: Uo,
  no_entry: Bo,
  future: Io,
  past: Wo,
  heat_loss: Lo,
  drying: Zo,
  model: qo,
  samples: Go,
  ready: Fo,
  not_ready: Jo,
  table: Yo,
  beta: Ko,
  tariff_period: Qo,
  weather: Xo,
  manual: er,
  default_name: tr,
  mode_notice: nr,
  forecast_disclaimer: ir,
  reasons: sr,
  floor: ar,
  begane_grond: or,
  eerste_verdieping: rr,
  zolder: lr,
  unassigned: dr,
  control_enabled: cr,
  control_zones: hr,
  all_when_empty: pr,
  aggregation: ur,
  mean: gr,
  median: mr,
  minimum_sources: fr,
  source_age_help: vr,
  date_example: $r,
  panel_only: _r,
  installed: br,
  latest: wr,
  update_available: yr,
  up_to_date: xr,
  version_unavailable: kr,
  release_notes: zr,
  authority_help: Sr,
  authority_shadow: Ar,
  authority_without_notifications: Er,
  authority_with_notifications: jr,
  active_authority: Cr,
  proposal: Mr,
  simulation: Or,
  simulate: Nr,
  execute: Dr,
  skip: Pr,
  expires: Rr,
  test_notification: Tr,
  included: Vr,
  excluded: Hr,
  sample_age: Ur,
  electricity_zephyr: Br,
  active_control_notice: Ir,
  display_floor: Wr,
  all_floors: Lr,
  source_confidence: Zr,
  manual_until: qr,
  next_target: Gr,
  preheat_lead: Fr,
  response_model: Jr,
  drying_model: Yr,
  completed_episodes: Kr,
  learned_tail: Qr,
  forecast_validation: Xr,
  band_coverage: el,
  control_owner: tl,
  reviewed: nl,
  not_reviewed: il,
  uncertain_targets: sl,
  resume_program: al,
  source_overview: ol,
  spread: rl,
  practice: ll,
  practice_help: dl,
  practice_sent: cl,
  practice_accepted: hl,
  practice_skipped: pl,
  practice_expired: ul,
  not_tested: gl,
  phone_delivery_meaning: ml,
  action_verification: fl,
  status: vl,
  no_physical_actions: $l,
  shower_history: _l,
  peak: bl,
  drying_time: wl,
  reference_comparison: yl,
  reference_help: xl,
  qualified_days: kl,
  reference_difference: zl,
  reference_before: Sl,
  reference_band: Al,
  walk_forward: El,
  days: jl,
  day: Cl,
  data_coverage: Ml,
  meter_coverage: Ol,
  weather_coverage: Nl,
  context_coverage: Dl,
  complete: Pl,
  partial: Rl,
  stage_power: Tl,
  planning_and_ownership: Vl,
  zone_calendar: Hl,
  calendar_policy: Ul,
  planned_return: Bl,
  return_target: Il,
  external_controller: Wl,
  ownership_reviewed: Ll,
  calendar_help: Zl,
  ownership_help: ql,
  weekly_schedule: Gl,
  add_schedule: Fl,
  from: Jl,
  until: Yl,
  mon: Kl,
  tue: Ql,
  wed: Xl,
  thu: ed,
  fri: td,
  sat: nd,
  sun: id,
  setup_wizard: sd,
  all_settings: ad,
  wizard_sources: od,
  wizard_zones: rd,
  wizard_owners: ld,
  wizard_check: dd,
  wizard_review: cd,
  wizard_unsaved: hd,
  discovered_rooms: pd,
  no_candidates: ud,
  previous: gd,
  next: md,
  items: fd,
  settings_impact: vd,
  preview_changes: $d,
  no_changes: _d,
  maintenance: bd,
  no_maintenance: wd,
  direct_thermostat: yd,
  direct_thermostat_help: xd,
  manual_temperature: kd,
  set_existing_thermostat: zd,
  water_consumption: Sd,
  household_water_help: Ad,
  water_today: Ed,
  water_flow: jd,
  shower_status: Cd,
  shower_detection: Md,
  groups: Od,
  airco: Nd
}, we = { nl: Dd, en: ba };
function G(l) {
  return l?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function F(l, e, t = {}) {
  const n = (o) => {
    let s = o;
    for (const d of e.split(".")) {
      if (s === null || typeof s != "object") return;
      s = s[d];
    }
    return typeof s == "string" ? s : void 0;
  };
  return (n(we[l]) ?? n(we.en) ?? e).replace(
    /\{(\w+)\}/g,
    (o, s) => s in t ? String(t[s]) : o
  );
}
function Pd(l, e) {
  let t = l.trim().replace(/\s/g, "");
  if (!t || ((new Intl.NumberFormat(e).format(1.5).includes(",") ? "," : ".") === "," ? t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : t = t.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(t))) return null;
  const i = Number(t);
  return Number.isFinite(i) ? i : null;
}
function ye(l, e) {
  if (!l || !/(Z|[+-]\d{2}:\d{2})$/.test(l)) return l;
  const t = new Date(l);
  if (!Number.isFinite(t.getTime())) return "";
  const n = Object.fromEntries(new Intl.DateTimeFormat("sv-SE", {
    timeZone: e,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(t).map((i) => [i.type, i.value]));
  return `${n.year}-${n.month}-${n.day}T${n.hour}:${n.minute}`;
}
function te(l, e, t, n, i, o = 900, s = 300) {
  const d = [];
  let h = [], u = null;
  for (const p of l)
    p.at < e || p.at > t || ((p.value === null || !Number.isFinite(p.value) || u !== null && p.at - u > s) && (h.length && d.push(h.join(" ")), h = []), p.value !== null && Number.isFinite(p.value) && h.push(`${((p.at - e) / (t - e) * o).toFixed(2)},${(180 - (p.value - n) / (i - n || 1) * 160).toFixed(2)}`), u = p.at);
  return h.length && d.push(h.join(" ")), d;
}
function xe(l, e, t, n = 900, i = 300) {
  const o = [];
  let s = [], d = null;
  const h = (p) => ((p - e) / (t - e) * n).toFixed(2), u = (p) => (330 - p / 100 * 62).toFixed(2);
  for (const p of l) {
    if (p.at < e) continue;
    if (p.at > t) {
      d && p.at - d.at <= i && s.push(`${h(t)},${u(d.value)}`);
      break;
    }
    const g = p.value !== null && Number.isFinite(p.value) && p.value >= 0 && p.value <= 100;
    (!g || d && p.at - d.at > i) && (s.length && o.push(s.join(" ")), s = [], d = null), g && (d && s.push(`${h(p.at)},${u(d.value)}`), s.push(`${h(p.at)},${u(p.value)}`), d = { at: p.at, value: p.value });
  }
  return s.length && o.push(s.join(" ")), o;
}
class Rd extends w {
  constructor() {
    super(...arguments), this.history = [], this.forecast = [], this.fanForecast = [], this.stageOptions = [], this.zone = "", this.hours = 2, this.now = Date.now() / 1e3, this.metric = "humidity", this.locale = "en", this.timezone = "UTC", this.hover = "", this.plotWidth = 900;
  }
  static {
    this.properties = { history: { attribute: !1 }, forecast: { attribute: !1 }, fanForecast: { attribute: !1 }, stageOptions: { attribute: !1 }, zone: {}, hours: { type: Number }, now: { type: Number }, metric: {}, locale: {}, timezone: {}, hover: { state: !0 }, plotWidth: { state: !0 } };
  }
  firstUpdated() {
    this.resize = new ResizeObserver(() => {
      this.plotWidth = Math.max(220, this.clientWidth - 88);
    }), this.resize.observe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resize?.disconnect();
  }
  static {
    this.styles = N`:host{display:block}svg{width:100%;height:auto;min-height:240px;overflow:visible}.measured{stroke:var(--z-charge,#1f5fc4);stroke-width:2.5;fill:none}.predicted{stroke:var(--z-charge,#1f5fc4);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:var(--z-deliver,#f0a04b);stroke-dasharray:3 5;fill:none}.fan{stroke:var(--z-export,#16917a);stroke-width:2.5;fill:none}.fan.predicted{stroke:var(--z-export,#16917a)}.band{fill:var(--z-charge,#1f5fc4);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}.event{fill:var(--z-charge,#1f5fc4);opacity:.1}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
  }
  render() {
    const e = this.plotWidth, t = this.locale.startsWith("nl"), n = this.history.filter((r) => r.zone === this.zone).sort((r, f) => r.at - f.at), i = this.forecast, o = this.metric === "water_flow" ? this.now : this.now + this.hours * 3600 / 4, s = o - this.hours * 3600, d = n.map((r) => ({ at: r.at, value: this.metric === "temperature" ? r.temperature ?? null : this.metric === "water_flow" ? r.water_flow ?? null : r.humidity ?? null })), h = i.map((r) => ({ at: Date.parse(r.at) / 1e3, value: (this.metric === "temperature" ? r.temperature : r.humidity) ?? null })), u = [...d, ...h, ...i.flatMap((r) => [{ at: Date.parse(r.at) / 1e3, value: r.low }, { at: Date.parse(r.at) / 1e3, value: r.high }])].filter((r) => r.at >= s && r.at <= o).flatMap((r) => r.value === null ? [] : [r.value]), p = u.length ? Math.floor(Math.min(...u) - 2) : 0, g = u.length ? Math.ceil(Math.max(...u) + 2) : 100, $ = te(d, s, o, p, g, e), _ = te(h, s, o, p, g, e, 1 / 0), j = te(n.map((r) => ({ at: r.at, value: this.metric === "temperature" ? r.desired : this.metric === "water_flow" ? null : r.humidity_target ?? null })), s, o, p, g, e), le = i.filter((r) => Date.parse(r.at) / 1e3 >= s && Date.parse(r.at) / 1e3 <= o), de = le.map((r) => ({ at: Date.parse(r.at) / 1e3, value: r.high })).concat([...le].reverse().map((r) => ({ at: Date.parse(r.at) / 1e3, value: r.low }))).map((r) => `${(r.at - s) / (o - s) * e},${180 - (r.value - p) / (g - p || 1) * 160}`).join(" "), y = (r) => (r - s) / (o - s) * e, B = [];
    for (let r = 0; r < n.length; r++) {
      const f = n[r], D = Math.min(this.now, f.at + 180, n[r + 1]?.at ?? this.now);
      if (D <= s || f.at > o) continue;
      const x = B.at(-1), z = f.shower_evidence === "motion_supported_inference" ? f.shower : null, L = f.shower_status ?? null;
      x && x.shower === z && x.status === L && f.at - x.end <= 1 ? x.end = D : B.push({ at: Math.max(s, f.at), end: D, shower: z, status: L });
    }
    const Oe = (r) => r == null ? t ? "Onbekend" : "Unknown" : this.stageOptions.length ? this.stageOptions[Math.min(this.stageOptions.length - 1, Math.max(0, Math.ceil(r / 100 * this.stageOptions.length) - 1))] : `${r.toFixed(0)} %`, X = n.map((r) => ({ at: r.at, value: r.actual ?? null })), I = X.at(-1);
    I && I.at < this.now && this.now - I.at <= 180 && X.push({ at: this.now, value: I.value });
    const Ne = xe(X, s, o, e), De = xe(this.fanForecast.map((r) => ({ at: Date.parse(r.at) / 1e3, value: r.percentage })), s, o, e, 1 / 0), W = (r) => new Date(r * 1e3).toLocaleString(this.locale, { timeZone: this.timezone, weekday: "short", hour: "2-digit", minute: "2-digit" });
    return a`<svg viewBox=${`-52 0 ${e + 88} 380`} role="img" aria-label=${t ? "Luchtvochtigheid, douche en ventilatiestand" : "Humidity, shower and ventilation stage"} @pointermove=${(r) => {
      const f = r.currentTarget.getBoundingClientRect(), D = Math.max(0, Math.min(1, ((r.clientX - f.left) / f.width * (e + 88) - 52) / e)), x = s + D * (o - s), b = n.filter((z) => z.at >= s && z.at <= this.now).sort((z, L) => Math.abs(z.at - x) - Math.abs(L.at - x))[0];
      this.hover = b ? `${W(b.at)} · ${b.humidity === null ? "?" : b.humidity.toFixed(1) + " %"} · ${b.actual_stage ?? Oe(b.actual)} · ${b.shower_evidence === "motion_supported_inference" && b.shower ? t ? "Douche gedetecteerd" : "Shower detected" : b.shower_evidence !== "motion_supported_inference" ? t ? "Oude detectie onbeoordeeld" : "Old detection unassessed" : t ? "Geen douche" : "No shower"}` : "";
    }}>
   ${[0, 1, 2, 3, 4].map((r) => v`<line x1="0" x2=${e} y1=${20 + r * 40} y2=${20 + r * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-44" y=${24 + r * 40}>${(g - (g - p) * r / 4).toFixed(0)}${r === 0 ? " %" : ""}</text>`)}
   ${B.filter((r) => r.shower === !0).map((r) => v`<rect class="event" x=${y(r.at)} y="20" width=${Math.max(1, y(r.end) - y(r.at))} height="160"/>`)}
   ${de ? v`<polygon class="band" points=${de}/>` : ""}
   ${j.map((r) => v`<polyline class="target" points=${r}/>`)}${$.map((r) => v`<polyline class="measured" points=${r}/>`)}${_.map((r) => v`<polyline class="predicted" points=${r}/>`)}
   <line class="now" x1=${y(this.now)} x2=${y(this.now)} y1="16" y2="335"/>
   <text class="axis" x="0" y="205">${t ? "Douchemomenten" : "Shower events"}</text>
   ${B.map((r) => v`<rect class="shower-span" x=${y(r.at)} y="214" width=${Math.max(1, y(r.end) - y(r.at))} height="16" fill=${r.shower === !0 ? "#2082ad" : r.shower === !1 ? "#88918d" : "#ce9e30"} opacity=${r.shower === !1 ? ".12" : ".65"}><title>${r.shower === null ? t ? "Onbeoordeeld (oude bron)" : "Unassessed (old source)" : r.shower ? t ? "Douche gedetecteerd" : "Shower detected" : t ? "Geen douche" : "No shower"} · ${r.status ?? "?"} · ${W(r.at)} – ${W(r.end)}</title></rect>`)}
   <text class="axis" x="0" y="253">${t ? "Ventilatiestand · gemeten" : "Ventilation stage · observed"}</text>
   ${(this.stageOptions.length ? this.stageOptions.map((r, f) => ({ label: r.replace(/^Stand /, "S"), value: 100 * (f + 1) / this.stageOptions.length })) : [{ label: "100%", value: 100 }, { label: "50%", value: 50 }, { label: "0%", value: 0 }]).map((r) => v`<text class="axis" x="-44" y=${334 - r.value / 100 * 62}>${r.label}</text><line x1="0" x2=${e} y1=${330 - r.value / 100 * 62} y2=${330 - r.value / 100 * 62} stroke="currentColor" opacity=".06"/>`)}
   ${Ne.map((r) => v`<polyline class="fan actual-stage" points=${r}/>`)}${De.map((r) => v`<polyline class="fan predicted conditional-stage" points=${r}><title>${t ? "Alleen bij gelijkblijvende stand en droogtrend" : "Only at unchanged fan operation and drying trend"}</title></polyline>`)}
   ${(e < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((r) => v`<text class="axis" x=${r * e / 4} y="360" text-anchor=${r === 0 ? "start" : r === 4 ? "end" : "middle"}>${W(s + (o - s) * r / 4)}</text>`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
  }
}
customElements.get("aeris-timeline") || customElements.define("aeris-timeline", Rd);
const m = "aeris", ke = m;
function Z(l, e, t) {
  const n = URL.createObjectURL(new Blob([e], { type: t })), i = document.createElement("a");
  i.href = n, i.download = l, i.click(), setTimeout(() => URL.revokeObjectURL(n), 2e3);
}
class Td extends w {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "plan", this.entry = "", this.error = "", this.draft = {}, this.query = "", this.hours = 2, this.notice = "", this.busy = !1, this.selectedControl = "shadow", this.floorFilter = "", this.wizardStep = -1, this.settingsSection = "general", this.controlEdited = !1, this.fetching = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, narrow: { type: Boolean }, panel: { attribute: !1 }, data: { state: !0 }, view: { state: !0 }, entry: { state: !0 }, error: { state: !0 }, settingsView: { state: !0 }, draft: { state: !0 }, query: { state: !0 }, hours: { state: !0 }, notice: { state: !0 }, busy: { state: !0 }, selectedControl: { state: !0 }, floorFilter: { state: !0 }, wizardStep: { state: !0 }, impact: { state: !0 }, setupView: { state: !0 }, settingsSection: { state: !0 } };
  }
  get lang() {
    return G(this.hass?.language);
  }
  tr(e) {
    return F(this.lang, e);
  }
  reason(e) {
    return e ? this.tr("reasons." + e) : "—";
  }
  num(e, t = "") {
    return typeof e == "number" && Number.isFinite(e) ? new Intl.NumberFormat(this.lang, { maximumFractionDigits: 2 }).format(e) + (t ? " " + t : "") : this.tr("unknown");
  }
  bool(e) {
    return e == null ? this.tr("unknown") : this.tr(e ? "yes" : "no");
  }
  connectedCallback() {
    super.connectedCallback(), this.timer = window.setInterval(() => {
      document.hidden || this.load();
    }, 3e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this.timer);
  }
  updated(e) {
    e.has("hass") && (this.toggleAttribute("dark", this.hass?.themes?.darkMode ?? !1), !this.data && !this.fetching && this.load()), e.has("view") && this.view === "settings" && !this.settingsView && this.loadSettings();
  }
  async ws(e, t = {}) {
    if (!this.hass) throw Error("Home Assistant unavailable");
    return this.hass.callWS({ type: m + "/" + e, ...this.entry ? { entry_id: this.entry } : {}, ...t });
  }
  async load() {
    if (!(!this.hass || this.fetching)) {
      this.fetching = !0;
      try {
        if (!this.entry) {
          const e = await this.ws("read");
          this.entry = e.entries[0]?.id ?? "";
        }
        if (!this.entry) {
          this.error = this.tr("no_entry");
          return;
        }
        this.data = await this.ws("read"), this.controlEdited || (this.selectedControl = this.data.control ?? "shadow"), this.error = "";
      } catch (e) {
        this.error = String(e.message ?? e);
      } finally {
        this.fetching = !1;
      }
    }
  }
  async loadSettings() {
    try {
      this.settingsView = await this.ws("read", { view: "settings" }), this.draft = structuredClone(this.settingsView.settings);
    } catch (e) {
      this.error = String(e.message ?? e);
    }
  }
  async mutate(e, t = {}) {
    this.busy = !0, this.notice = "";
    try {
      const n = await this.ws("mutate", { action: e, data: t });
      e === "control" && (this.controlEdited = !1), this.notice = n.blocked ? this.reason(n.blocked) : this.tr("saved"), await this.load(), this.view === "settings" && await this.loadSettings();
    } catch (n) {
      this.error = String(n.message ?? n);
    } finally {
      this.busy = !1;
    }
  }
  change(e, t) {
    this.impact = void 0, this.draft = { ...this.draft, [e]: t };
  }
  zones() {
    return this.draft.zones ?? [];
  }
  updateZone(e, t, n) {
    this.change("zones", this.zones().map((i, o) => o === e ? { ...i, [t]: n } : i));
  }
  static {
    this.styles = [ot, N`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#2475bb;--tint:#eaf3ff}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.source-ok{color:var(--z-good-text);font-weight:600}.source-attention{color:var(--z-bad-text);font-weight:600}.reset-field{min-height:28px;padding:2px 6px;font-size:12px;border:0;text-decoration:underline}.owner-details>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.automatic-advice{border-left:3px solid var(--z-border);padding-left:12px;margin:18px 0}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `, it];
  }
  render() {
    const e = this.data;
    return a`<header class="app-header"><div class="brand">${nt(m)}<h1>${m.toUpperCase()}</h1></div><nav class="app-tabs" aria-label="Navigation">${["plan", "savings", "settings", "diagnostics"].map((t) => a`<button class=${this.view === t ? "active" : ""} aria-current=${this.view === t ? "page" : c} @click=${() => this.view = t}>${t === "control" ? this.lang === "nl" ? "Ventilatie" : "Ventilation" : this.tr(t)}</button>`)}</nav><div class="header-tools"><span class="header-status" title=${e?.armed ? this.reason(e.mode) : this.tr("shadow")}>${e?.armed ? this.reason(e.mode) : "Shadow Mode"}</span><button class="header-refresh" aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button><details class="version-details"><summary aria-label=${this.lang === "nl" ? "Versie en updates" : "Version and updates"}>v${e?.version ?? "—"}</summary><div class="version-popover"><strong>${m.toUpperCase()}</strong><p>${this.tr("beta")}</p>${this.versionCheck()}</div></details></div></header><main>
  ${this.error ? a`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : c}${this.notice ? a`<p class="banner" role="status">${this.notice}</p>` : c}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "savings" ? this.savings(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : a`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${m.toUpperCase()} · ${e?.armed ? this.reason(e.mode) : this.tr("safe")} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
  }
  metric(e, t, n = "") {
    return a`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, n)}</div></div>`;
  }
  contextSources() {
    return a`<aeris-context-sources .cvEntities=${this.data?.cv_comparison_sources ?? []} .hass=${this.hass} .entities=${this.data?.inspection_sources ?? this.settingsView?.settings?.inspection_sources ?? []}></aeris-context-sources>`;
  }
  waterView(e) {
    return a`<section class="card"><h2>${this.tr("water_consumption")}</h2><p class="muted">${this.tr("household_water_help")}</p><div class="grid">${this.metric(this.tr("water_today"), e.water?.today_source === "existing_daily_counter" ? e.water.today_liters : e.water?.observed_liters, "L")}${this.metric(this.tr("water_flow"), e.water?.flow_l_min, "L/min")}</div><p>${this.tr("shower_status")}: ${e.water?.status ?? this.tr("unknown")} · ${this.tr("shower_detection")}: ${this.bool(e.shower)}</p>${e.shower_detection ? a`<p class="muted">${this.reason(e.shower_detection.reason)}${e.shower_detection.maximum_minutes ? a` · max. ${e.shower_detection.maximum_minutes} min` : c}. ${this.lang === "nl" ? "Oude detectie zonder opgeslagen bewegingsbewijs is als onbeoordeeld gemarkeerd." : "Old detection without retained motion evidence is marked unassessed."}</p>` : c}</section>`;
  }
  zoneInsights(e) {
    const t = Object.values(e.samples ?? {}).filter((i) => i.sources.length), n = t.length ? Math.min(...t.map((i) => i.confidence ?? 0)) : null;
    return a`
 <div class="row"><span class="pill">${this.tr("source_confidence")}: ${this.num(n === null ? null : n * 100, "%")}</span>${e.manual_hold ? a`<span class="pill">${this.tr("manual_until")}: ${this.clock(e.manual_hold.until * 1e3)}</span>` : c}</div>
 ${e.planning?.next ? a`<p class="muted">${this.tr("next_target")}: ${this.clock(e.planning.next.at)} · ${this.num(e.planning.next.target, "%")}${e.planning.lead_minutes !== null && e.planning.lead_minutes !== void 0 ? a` · ${this.tr("preheat_lead")}: ${this.num(e.planning.lead_minutes, "min")}` : c}</p>` : c}
 ${e.environment_model ? a`<p class="muted">${this.tr("response_model")}: ${this.reason(e.environment_model.reason)} · ${e.environment_model.samples ?? 0} ${this.tr("samples")}${e.environment_model.features?.length ? a` · ${e.environment_model.features.map((i) => this.reason(i)).join(", ")}` : c}</p>` : c}
 ${e.drying_model ? a`<p class="muted">${this.tr("drying_model")}: ${this.reason(e.drying_model.model?.reason ?? "learning")} · ${e.drying_model.completed_samples ?? 0} ${this.tr("completed_episodes")}${e.drying_model.learned_minutes !== null && e.drying_model.learned_minutes !== void 0 ? a` · ${this.tr("learned_tail")}: ${this.num(e.drying_model.learned_minutes, "min")}` : c}</p>` : c}
 ${e.forecast_validation ? a`<p class="muted">${this.tr("forecast_validation")}: ${e.forecast_validation.samples} ${this.tr("samples")} · MAE ${this.num(e.forecast_validation.mae, e.forecast_validation.unit)} · ${this.tr("band_coverage")}: ${this.num(e.forecast_validation.band_coverage === null ? null : e.forecast_validation.band_coverage * 100, "%")}</p>` : c}
 ${e.owners ? a`<p class="muted">${this.lang === "nl" ? "Regeling" : "Controller"}: ${e.owners.owners.map((i) => this.entityName(i)).join(", ") || (e.actuator ? this.lang === "nl" ? "Eigenaar nog niet bevestigd" : "Owner not confirmed" : this.lang === "nl" ? "Alleen meten" : "Observation only")}${e.actuator ? a`<br>${this.lang === "nl" ? "Automatische overname" : "Automatic handover"}: ${this.tr(e.owners.reviewed && !e.owners.blocked ? "reviewed" : "not_reviewed")}. ${e.owners.uncertain.length ? this.lang === "nl" ? "Details van onzekere verwijzingen staan in Diagnose." : "Uncertain reference details are in Diagnostics." : ""}` : c}</p>` : c}
 ${e.manual_hold && this.hass?.user?.is_admin ? a`<button ?disabled=${this.busy} @click=${() => this.mutate("resume_zone", { zone: e.id })}>${this.tr("resume_program")}</button>` : c}`;
  }
  clock(e) {
    return new Date(e).toLocaleString(this.lang, { timeZone: this.data?.timezone ?? this.settingsView?.timezone ?? "UTC" });
  }
  overview(e) {
    return a`<section class="card"><h2>${this.tr("source_overview")}</h2><div class="zone-fields">${this.visibleZones(e).map((t) => a`<div><h3>${t.name || t.id}</h3><span>${t.floor ? this.tr(t.floor) : this.tr("unassigned")}</span>${Object.entries(t.samples ?? {}).filter(([, n]) => n.sources.length).map(([n, i]) => a`<p class="muted">${this.tr(n)}: <span class=${i.valid_sources === i.sources.length ? "source-ok" : "source-attention"}>${i.valid_sources === i.sources.length ? "✓" : "⚠"} ${i.valid_sources}/${i.sources.length}${i.valid_sources === i.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.num(i.spread, n === "temperature" ? "°C" : n === "co2" ? "ppm" : n === "voc" ? "µg/m³" : "%")} ${this.tr("spread")}</p>`)}</div>`)}</div></section>`;
  }
  practiceView(e) {
    return a`<section class="card"><h2>${this.tr("practice")}</h2><p>${this.tr("practice_help")}</p><div class="zone-fields">${["sent", "accepted", "skipped", "expired"].map((t) => {
      const n = e.practice?.[t];
      return a`<div class="stat"><span>${this.tr("practice_" + t)}</span><strong>${n?.verified ? this.clock(n.at) + (n.via ? " · " + this.reason(n.via) : "") : this.tr("not_tested")}</strong></div>`;
    })}</div><p class="muted">${this.tr("phone_delivery_meaning")}</p></section>`;
  }
  auditView(e) {
    return a`${this.practiceView(e)}<section class="card"><h2>${this.tr("action_verification")}</h2>${e.action_audit?.length ? a`<div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("desired")}</th><th>${this.tr("actual")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${[...e.action_audit].reverse().map((t) => a`<tr><td>${this.clock(t.sent_at * 1e3)}</td><td>${e.zones.find((n) => n.id === t.zone)?.name ?? t.zone}</td><td>${this.num(t.requested)}</td><td>${this.num(t.actual)}</td><td>${this.reason(t.status)}</td></tr>`)}</tbody></table></div>` : a`<p>${this.tr("no_physical_actions")}</p>`}</section>${e.shower_history?.length ? a`<section class="card"><h2>${this.tr("shower_history")}</h2>${[...e.shower_history].reverse().slice(0, 10).map((t) => a`<p>${e.zones.find((n) => n.id === t.zone)?.name ?? t.zone} · ${this.clock(t.started * 1e3)} · ${this.tr("peak")}: ${this.num(t.peak, "%")} · ${this.tr("drying_time")}: ${this.num(t.dry_minutes, "min")} · ${this.reason(t.origin)} · ${this.reason(t.reason ?? "learning")}</p>`)}</section>` : c}`;
  }
  ownershipDetails(e) {
    return a`<section class="card"><h2>${this.lang === "nl" ? "Regelverantwoordelijkheid · details" : "Controller ownership · details"}</h2><p class="muted">${this.lang === "nl" ? "Onzekere verwijzingen zijn geen bewijs dat een automatisering dit apparaat bedient. Ze blijven wel blokkeren totdat sturing expliciet is beoordeeld." : "Uncertain references are not proof that an automation controls this device. They remain blocking until ownership is explicitly reviewed."}</p>${e.zones.filter((t) => t.actuator && t.owners).map((t) => a`<details class="owner-details"><summary>${t.name} · ${t.owners?.owners.length ?? 0} ${this.lang === "nl" ? "gevonden" : "found"} · ${t.owners?.uncertain.length ?? 0} ${this.lang === "nl" ? "onzeker" : "uncertain"}</summary><p>${t.owners?.owners.map((n) => this.entityName(n)).join(", ") || "—"}</p><p>${t.owners?.uncertain.map((n) => this.entityName(n)).join(", ") || "—"}</p></details>`)}</section>`;
  }
  maintenanceView(e) {
    return a`<section class="card"><h2>${this.tr("maintenance")}</h2>${e.maintenance?.length ? e.maintenance.map((t) => a`<p class="banner">${this.reason(t.code)} · ${t.entity ? this.entityName(t.entity) : e.zones.find((n) => n.id === t.zone)?.name ?? ""}${t.minutes !== void 0 ? a` · ${this.num(t.minutes, "min")}` : c}</p>`) : a`<p class="good">${this.tr("no_maintenance")}</p>`}</section>`;
  }
  referenceView(e) {
    const t = e.reference;
    return a`<section class="card"><h2>${this.tr("reference_comparison")}</h2><p>${this.tr("reference_help")}</p><p>${this.reason(t?.reason ?? "learning")} · ${t?.qualified_days ?? 0}/${t?.required_days ?? 15} ${this.tr("qualified_days")}</p>${t?.comparison ? a`<div class="grid">${this.metric(this.tr("observed"), t.comparison.observed, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference"), t.comparison.reference, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference_difference"), t.comparison.difference, t.comparison.unit ?? "m³")}</div><p class="muted">${t.comparison.day} · ${this.tr("reference_before")}: ${t.comparison.reference_before} · ${this.tr("reference_band")}: ${this.num(t.comparison.low)}–${this.num(t.comparison.high, t.comparison.unit ?? "m³")}</p>` : c}${t?.backtest ? a`<p class="muted">${this.tr("walk_forward")}: ${t.backtest.days} ${this.tr("days")} · MAE ${this.num(t.backtest.mae, "m³")}</p>` : c}
 ${e.daily_coverage?.length ? a`<h3>${this.tr("data_coverage")}</h3><div class="table-scroll"><table><thead><tr><th>${this.tr("day")}</th><th>${this.tr("meter_coverage")}</th><th>${this.tr("weather_coverage")}</th><th>${this.tr("context_coverage")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${e.daily_coverage.map((n) => a`<tr><td>${n.day}</td><td>${this.num(n.meter_coverage * 100, "%")}</td><td>${this.num(n.weather_coverage * 100, "%")}</td><td>${this.num(n.context_coverage * 100, "%")}</td><td>${this.tr(n.complete ? "complete" : "partial")}</td></tr>`)}</tbody></table></div>` : c}
 ${e.stage_models && Object.keys(e.stage_models).length ? a`<h3>${this.tr("stage_power")}</h3>${Object.entries(e.stage_models).map(([n, i]) => a`<p>${n}% · ${this.num(i.watts, "W")} · ${this.num(i.covered_minutes, "min")} · ${this.tr(i.ready ? "ready" : "not_ready")}</p>`)}` : c}</section>`;
  }
  advancedZone(e, t) {
    const n = e.schedule ?? [];
    return a`<details class="advanced-zone"><summary>${this.tr("planning_and_ownership")}</summary><div class="zone-fields">
 <label>${this.tr("zone_calendar")}${this.entityPicker(e.calendar, ["calendar"], (i) => this.updateZone(t, "calendar", i))}</label>
 <label>${this.tr("calendar_policy")}<select @change=${(i) => this.updateZone(t, "calendar_policy", i.target.value)}>${["observe", "away", "comfort"].map((i) => a`<option value=${i} .selected=${(e.calendar_policy ?? "observe") === i}>${this.reason(i)}</option>`)}</select></label>
 <label>${this.tr("planned_return")}<input type="datetime-local" .value=${ye(String(e.planned_return ?? ""), this.settingsView?.timezone ?? "UTC")} @change=${(i) => this.updateZone(t, "planned_return", i.target.value)}></label>
 <label>${this.tr("return_target")}<input type="number" min="5" max=${100} step="0.5" .value=${String(e.return_target ?? 25)} @change=${(i) => this.updateZone(t, "return_target", Number(i.target.value))}></label>
 ${e.actuator ? a`<label>${this.tr("external_controller")}<select @change=${(i) => this.updateZone(t, "external_controller", i.target.value)}>${["unknown", "none", "node_red", "other"].map((i) => a`<option value=${i} .selected=${(e.external_controller ?? "unknown") === i}>${this.reason(i)}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(i) => this.updateZone(t, "ownership_reviewed", i.target.checked)}> ${this.tr("ownership_reviewed")}</label>` : c}
 </div><p class="muted">${this.tr("calendar_help")} ${this.tr("ownership_help")}</p><h3>${this.tr("weekly_schedule")}</h3>
 ${n.map((i, o) => a`<div class="schedule-row"><div class="actions">${["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((s, d) => a`<label><input type="checkbox" .checked=${i.days.includes(d)} @change=${(h) => this.updateZone(t, "schedule", n.map((u, p) => p === o ? { ...u, days: h.target.checked ? [...u.days, d].sort() : u.days.filter((g) => g !== d) } : u))}>${this.tr(s)}</label>`)}</div><div class="zone-fields"><label>${this.tr("from")}<input type="time" .value=${i.start} @change=${(s) => this.updateSchedule(t, o, "start", s.target.value)}></label><label>${this.tr("until")}<input type="time" .value=${i.end} @change=${(s) => this.updateSchedule(t, o, "end", s.target.value)}></label><label>${this.tr("desired")}<input type="number" min="5" max=${100} step="0.5" .value=${String(i.target)} @change=${(s) => this.updateSchedule(t, o, "target", Number(s.target.value))}></label></div><button @click=${() => this.updateZone(t, "schedule", n.filter((s, d) => d !== o))}>${this.tr("remove")}</button></div>`)}
 <button @click=${() => this.updateZone(t, "schedule", [...n, { days: [0, 1, 2, 3, 4], start: "06:30", end: "21:00", target: 25 }])}>${this.tr("add_schedule")}</button></details>`;
  }
  updateSchedule(e, t, n, i) {
    const o = this.zones()[e].schedule ?? [];
    this.updateZone(e, "schedule", o.map((s, d) => d === t ? { ...s, [n]: i } : s));
  }
  async previewSettings() {
    try {
      this.impact = await this.ws("preview", { data: this.draft }), this.error = "";
    } catch (e) {
      this.error = String(e.message ?? e), this.impact = void 0;
    }
  }
  async startWizard() {
    this.wizardStep = 0;
    try {
      this.setupView = await this.ws("read", { view: "setup" });
    } catch (e) {
      this.error = String(e);
    }
  }
  wizard() {
    return a`<section class="card"><div class="row"><h2>${this.tr("setup_wizard")}</h2><button @click=${() => this.wizardStep = -1}>${this.tr("all_settings")}</button></div><div class="actions">${["wizard_sources", "wizard_zones", "wizard_owners", "wizard_check", "wizard_review"].map((e, t) => a`<button class=${this.wizardStep === t ? "primary" : ""} @click=${() => {
      this.wizardStep = t, t === 4 && this.previewSettings();
    }}>${t + 1}. ${this.tr(e)}</button>`)}</div><p>${this.tr("wizard_unsaved")}</p>
 ${this.wizardStep === 1 ? a`<h3>${this.tr("discovered_rooms")}</h3>${this.setupView?.candidates?.map((e) => a`<div class="stat"><span>${e.name} · ${e.temperature_sources.length} ${this.tr("temperature")} · ${e.humidity_sources.length} ${this.tr("humidity")}</span><button ?disabled=${this.zones().some((t) => t.id === e.id)} @click=${() => this.change("zones", [...this.zones(), { id: e.id, name: e.name, area: e.area, temperature_sources: e.temperature_sources, humidity_sources: e.humidity_sources, co2_sources: e.co2_sources, voc_sources: e.voc_sources, actuator: e.actuators.length === 1 ? e.actuators[0] : "", control_enabled: !1, external_controller: "unknown", ownership_reviewed: !1 }])}>${this.tr("add")}</button></div>`) ?? this.tr("no_candidates")}` : c}
 ${this.wizardStep === 3 && this.data ? this.overview(this.data) : c}${this.wizardStep === 4 ? this.impactView() : c}
 <div class="actions"><button ?disabled=${this.wizardStep <= 0} @click=${() => this.wizardStep--}>${this.tr("previous")}</button><button ?disabled=${this.wizardStep >= 4} @click=${() => {
      this.wizardStep++, this.wizardStep === 4 && this.previewSettings();
    }}>${this.tr("next")}</button></div></section>`;
  }
  settingValue(e) {
    if (Array.isArray(e)) return `${e.length} ${this.tr("items")}`;
    if (e && typeof e == "object") return JSON.stringify(e);
    const t = String(e ?? "—");
    return this.hass?.states[t] ? this.entityName(t) : t;
  }
  impactView() {
    const e = this.impact;
    return e ? a`<section class="card"><h2>${this.tr("settings_impact")}</h2><p>${e.effects.map((t) => this.reason(t)).join(" · ")}</p>${e.changes.map((t) => a`<p><b>${this.settingsView?.fields.find((n) => n.key === t.key)?.label[this.lang] ?? t.key}</b>: ${this.settingValue(t.before)} → ${this.settingValue(t.after)}</p>`)}${e.changes.length ? c : a`<p>${this.tr("no_changes")}</p>`}</section>` : c;
  }
  visibleZones(e) {
    return e.zones.filter((t) => !this.floorFilter || t.floor === this.floorFilter);
  }
  floorChoice() {
    return a`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((e) => a`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
  }
  fanLabel(e, t) {
    if (t == null) return this.tr("unknown");
    const n = e.select_options ?? [];
    return n.length ? n[Math.min(n.length - 1, Math.max(0, Math.ceil(t / 100 * n.length) - 1))] : this.num(t, "%");
  }
  plan(e) {
    const t = this.lang === "nl", n = e.zones.find((i) => i.id === e.shower_zone) ?? e.zones.find((i) => i.actuator) ?? e.zones[0];
    return a`${this.presenceInfo(e)}<div class="row"><div><h2>${t ? "Douche en ventilatie" : "Shower and ventilation"}</h2><p class="muted">${t ? "Eerst douchevocht betrouwbaar herkennen, passend ventileren en op tijd terugschakelen." : "First detect shower humidity reliably, ventilate appropriately and return to base in time."}</p></div><div class="actions">${[2, 6, 24].map((i) => a`<button class=${i === this.hours ? "primary" : ""} @click=${() => this.hours = i}>${i} h</button>`)}</div></div>
 ${n ? a`<div class="grid shower-summary">${this.metric(t ? "Douche" : "Shower", e.shower)}${this.metric(this.tr("humidity"), n.humidity, "%")}<div class="card metric"><span class="muted">${t ? "Werkelijke ventilatiestand" : "Actual ventilation stage"}</span><div class="value">${this.fanLabel(n, n.decision.actual)}</div><span class="muted">${t ? "Advies" : "Advice"}: ${this.fanLabel(n, n.decision.desired)}</span></div></div><section class="card shower-plan"><div class="row"><h2>${n.name || n.id}</h2><span class="pill">${e.shower_detection?.status ?? e.water?.status ?? this.tr("unknown")}</span></div><aeris-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${n.forecast} .fanForecast=${n.ventilation_forecast ?? []} .stageOptions=${n.select_options ?? []} .zone=${n.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"humidity"} .locale=${this.lang}></aeris-timeline><div class="legend"><span><i class="line"></i>${t ? "Luchtvochtigheid · %" : "Humidity · %"}</span><span><i class="line" style="border-color:#65a69a"></i>${t ? "Werkelijke stand" : "Actual stage"}</span><span><i class="line dash"></i>${t ? "Verwachting · indien voldoende metingen" : "Forecast · when observations qualify"}</span></div><p>${this.reason(n.decision.reason)} · ${t ? "Voorgestelde stand" : "Proposed stage"}: <strong>${this.fanLabel(n, n.decision.desired)}</strong></p><p class="muted">${e.shower_detection ? this.reason(e.shower_detection.reason) : ""}. ${t ? "De standlijn toont gemeten bediening; een advies is geen uitgevoerde opdracht. Oranje douchevakken zijn oude, onbeoordeelde detecties." : "The stage line shows observed operation; advice is not an executed command. Amber shower spans are old, unassessed detections."}</p>${n.ventilation_forecast?.length ? a`<p class="muted">${t ? "De gestreepte standlijn geldt alleen als de huidige stand en droogtrend gelijk blijven. Terugschakelen volgt pas wanneer ook de bovengrens van de vochtverwachting laag genoeg is, met bevestigingstijd." : "The dashed stage line is conditional on unchanged fan operation and drying trend. Return to base requires the upper humidity forecast bound to be low enough, plus confirmation time."}</p>` : a`<p class="muted">${t ? "Nog geen onderbouwde terugschakeltijd. AERIS leert van de gemeten vochtpiek, stand en nadroogtijd." : "No qualified return-to-base time yet. AERIS learns from the measured humidity peak, stage and drying duration."}</p>`}${this.sourceSummary(n)}</section>` : a`<p class="card empty">${this.tr("empty")}</p>`}
 ${this.showerProgress(e)}
 <details class="plan-details card"><summary>${t ? "Bediening en automatische bevoegdheid" : "Controls and automatic authority"}</summary>${this.control(e)}</details>
 <details class="plan-details card"><summary>${t ? "Bronnen en overige ruimtes" : "Sources and other rooms"}</summary>${this.floorChoice()}${this.overview(e)}${this.contextSources()}${this.waterView(e)}</details>`;
  }
  showerProgress(e) {
    const t = this.lang === "nl", n = e.shower_learning;
    return a`<section class="card"><h2>${t ? "Leren van douchebeurten" : "Learning from showers"}</h2><p>${e.ventilation_focus === "shower_first" ? t ? "Huidige fase: douche en vocht. Andere factoren worden gemeten, maar bepalen het advies nog niet." : "Current phase: shower and humidity. Other factors are observed but do not determine advice yet." : t ? "Alle factoren staan aan. Kies Eerst douche en vocht bij Instellingen → Algemeen om het advies daarop te richten." : "All factors are enabled. Choose Shower and humidity first in Settings → General to focus advice."}</p><p>${t ? "Bruikbaar vastgelegde douchebeurten" : "Qualified recorded shower events"}: <strong>${n?.qualified_events ?? 0}</strong></p><p class="muted">${t ? "Eerst toetsen of detectie, vochtpiek en nadrogen kloppen. Daarna douchepatronen en benodigde standen voorspellen; pas vervolgens de andere factoren toevoegen. Een verwacht douchemoment activeert nu geen ventilatie." : "First validate detection, humidity peak and drying. Then predict shower patterns and required stages; add other factors afterward. A predicted shower time does not activate ventilation."}</p>${n?.events.length ? a`<div class="table-scroll"><table><thead><tr><th>${t ? "Douchemoment" : "Shower time"}</th><th>${t ? "Duur" : "Duration"}</th><th>${t ? "Vochtpiek" : "Humidity peak"}</th><th>${t ? "Gemeten ventilatie" : "Observed fan"}</th><th>${t ? "Meetkwaliteit" : "Observation quality"}</th></tr></thead><tbody>${[...n.events].reverse().slice(0, 10).map((i) => {
      const o = e.zones.find((s) => s.id === e.shower_zone);
      return a`<tr><td>${this.clock(new Date(i.started * 1e3).toISOString())}</td><td>${this.num(i.ended === null ? null : (i.ended - i.started) / 60, "min")}</td><td>${this.num(i.peak_humidity, "%")}</td><td>${o ? this.fanLabel(o, i.fan_min) + " – " + this.fanLabel(o, i.fan_max) : "—"}</td><td>${i.qualified ? t ? "Beweging, vocht en stand vastgelegd" : "Motion, humidity and stage recorded" : t ? "Onvolledig · controle nodig" : "Incomplete · review needed"}</td></tr>`;
    })}</tbody></table></div>` : a`<p class="muted">${t ? "Nog geen nieuwe douchebeurten met voldoende vastgelegde onderbouwing. Oudere lange meldingen tellen niet mee als betrouwbare voorbeelden." : "No new showers with sufficient retained evidence yet. Older long detections do not count as qualified examples."}</p>`}</section>`;
  }
  control(e) {
    return a`${this.authority(e)}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.tr("mode_notice")} ${this.tr("manual")}</p>${this.visibleZones(e).map((t) => a`<section class="card"><div class="row"><h2>${t.name || t.id}</h2>${t.floor ? a`<span class="muted">${this.tr(t.floor)}</span>` : c}<span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "%")}${this.metric(this.tr("desired"), t.decision.desired, "%")}</div><p>${this.reason(t.decision.reason)}</p>${this.sourceSummary(t)}${this.zoneInsights(t)}${t.actuator?.startsWith("select.") ? a`<aeris-manual-ventilation .hass=${this.hass} .entity=${t.actuator}></aeris-manual-ventilation>` : c}${this.hass?.user?.is_admin ? a`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: t.id })}>${this.tr("test_notification")}</button>` : c}
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? a`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : c}
  ${t.rates ? Object.entries(t.rates).map(([n, i]) => a`<p class="muted">${this.tr("model")} · ${n}: ${this.num(i.value, "°C/h")} · ${i.samples} ${this.tr("samples")} · ${this.tr(i.ready ? "ready" : "not_ready")}</p>`) : c}
  ${this.hass?.user?.is_admin ? a`<form class="control-row" @submit=${(n) => {
      n.preventDefault();
      const i = new FormData(n.target);
      this.mutate("override", { zone: t.id, value: Number(i.get("value")), minutes: Number(i.get("minutes")) });
    }}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${10} max=${100} .value=${String(t.decision.desired ?? 30)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : c}</section>`)}${this.auditView(e)}`;
  }
  presenceInfo(e) {
    const t = e.presence_status;
    if (!t) return c;
    const n = this.lang === "nl";
    return a`<p class="muted presence-evidence">${n ? "Persoon thuis" : "Person home"}: <strong>${this.bool(t.person_home)}</strong> · ${n ? "Woning bezet" : "House occupied"}: ${this.bool(t.occupied)}${t.motion_recent ? a` · ${n ? "Recente binnenbeweging" : "Recent indoor motion"}` : c}${t.motion_details?.length ? a`<details class="owner-details"><summary>${n ? "Bewegingsbronnen" : "Motion sources"} · ${t.motion_details.filter((i) => i.available).length}/${t.motion_details.length}</summary>${t.motion_details.map((i) => a`<p>${i.name}: ${i.state} ${i.recent ? "✓" : ""}</p>`)}</details>` : c}${t.office_expected_away ? a` · ${n ? "Kantoor verwacht (geen bewijs van afwezigheid)" : "Office expected (not proof of absence)"}` : c}</p>`;
  }
  decisionLogView(e) {
    const t = e.decision_log;
    if (!t) return c;
    const n = this.lang === "nl";
    return a`<section class="card"><h2>${n ? "Beslislog en spreadsheet" : "Decision log and spreadsheet"}</h2><p>${t.enabled ? n ? "Adviezen en onderbouwing worden vastgelegd, ook in Shadow Mode." : "Advice and evidence are recorded, including in Shadow Mode." : n ? "Schakel de beslislog in via Instellingen om adviezen naar je spreadsheet te schrijven." : "Enable decision logging in Settings to write advice to your spreadsheet."}</p><p>${n ? "Bevestigd in spreadsheet" : "Confirmed in spreadsheet"}: ${t.sent} · ${n ? "Wachtrij" : "Queue"}: ${t.pending} · ${n ? "Ontvangst onzeker" : "Receipt uncertain"}: ${t.uncertain}</p>${t.last_success ? a`<p class="muted">${n ? "Laatst bevestigd" : "Last confirmed"}: ${this.clock(t.last_success)}</p>` : c}${t.last_error || t.overflow ? a`<p class="error">${t.last_error ?? ""} ${t.overflow ? `${n ? "Logregels niet opgenomen wegens volle wachtrij" : "Rows not recorded due to full queue"}: ${t.overflow}` : ""}</p>` : c}<p class="muted">${n ? "Het regeladvies, effectieve voorstel, werkelijke stand en blokkades staan apart. Het effect van een niet-uitgevoerde opdracht is niet gemeten. Bij onzekere ontvangst wordt niet blind opnieuw geschreven." : "Policy advice, effective proposal, actual operation and blockers are separate. The effect of an unexecuted command is not measured. Uncertain delivery is not blindly retried."}</p><div class="actions">${t.spreadsheet_url?.startsWith("https://docs.google.com/spreadsheets/d/") ? a`<a href=${t.spreadsheet_url} target="_blank" rel="noopener">${n ? "Open beslislog" : "Open decision log"}</a>` : c}${this.hass?.user?.is_admin ? a`<button @click=${async () => {
      try {
        const i = await this.ws("read", { view: "decision_log" });
        Z(m + "-decision-evidence.json", JSON.stringify(i, null, 2), "application/json");
      } catch (i) {
        this.error = String(i);
      }
    }}>${n ? "Loggegevens downloaden" : "Download evidence"}</button>` : c}</div></section>`;
  }
  savings(e) {
    return a`${this.decisionLogView(e)}<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "kWh")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div>${this.referenceView(e)}<section class="card"><p>${this.tr("coverage")}</p><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "csv" });
        Z(ke + "-intervals.csv", t.csv, "text/csv");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("csv")}</button></section>`;
  }
  entityPicker(e, t, n, i = !1, o) {
    return a`<ha-selector .hass=${this.hass} .selector=${{ entity: { domain: t, ...o ? { device_class: o } : {}, multiple: i } }} .value=${e ?? (i ? [] : "")} @value-changed=${(s) => {
      s.stopPropagation(), n(s.detail.value ?? (i ? [] : ""));
    }}></ha-selector>`;
  }
  field(e) {
    const t = this.draft[e.key], n = e.label[this.lang], i = e.kind === "choices" || e.kind === "zone_choices" ? a`<div class="weekday-choices">${(e.kind === "zone_choices" ? this.zones().map((d) => String(d.id)) : e.options ?? []).map((d) => a`<label><input type="checkbox" .checked=${(t ?? []).includes(d)} @change=${(h) => this.change(e.key, h.target.checked ? [...t ?? [], d] : (t ?? []).filter((u) => u !== d))}>${e.kind === "zone_choices" ? this.zones().find((h) => h.id === d)?.name ?? d : this.tr(d)}</label>`)}</div>` : e.kind === "sheet_entry" ? a`<ha-selector aria-label=${n} .hass=${this.hass} .selector=${{ config_entry: { integration: "google_sheets" } }} .value=${String(t ?? "")} @value-changed=${(d) => this.change(e.key, d.detail.value ?? "")}></ha-selector>` : e.kind === "weekdays" ? a`<div class="weekday-choices">${(e.options ?? []).map((d) => a`<label><input type="checkbox" .checked=${(t ?? []).includes(d)} @change=${(h) => this.change(e.key, h.target.checked ? [...t ?? [], d] : (t ?? []).filter((u) => u !== d))}>${this.tr(d)}</label>`)}</div>` : e.kind === "entities" ? this.entityPicker(t, e.domains ?? [], (d) => this.change(e.key, d), !0) : e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (d) => this.change(e.key, d)) : e.key === "notification_service" ? a`<select aria-label=${n} .value=${String(t ?? "")} @change=${(d) => this.change(e.key, d.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((d) => a`<option value=${d} .selected=${t === d}>${d.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? a`<input type="checkbox" aria-label=${n} .checked=${!!t} @change=${(d) => this.change(e.key, d.target.checked)}>` : e.kind === "select" ? a`<select aria-label=${n} .value=${String(t ?? "")} @change=${(d) => this.change(e.key, d.target.value)}>${e.options?.map((d) => a`<option value=${d} .selected=${t === d}>${this.reason(d)}</option>`)}</select>` : a`<div><input aria-label=${n} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : c} min=${e.minimum ?? c} max=${e.maximum ?? c} .value=${e.kind === "datetime" ? ye(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(d) => {
      const h = d.target.value;
      this.change(e.key, e.kind === "number" ? Pd(h, this.lang) : h);
    }}>${e.kind === "datetime" ? a`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : c}</div>`, o = JSON.stringify(t) !== JSON.stringify(e.default), s = typeof e.default == "boolean" ? this.lang === "nl" ? e.default ? "aan" : "uit" : e.default ? "on" : "off" : Array.isArray(e.default) ? e.default.length ? JSON.stringify(e.default) : "—" : String(e.default ?? "—");
    return a`<div class="field"><div class="field-copy"><div class="field-title"><label>${n}</label><details class="field-info"><summary aria-label=${this.tr("help")}>i</summary><p>${e.help[this.lang]}<br><br>${this.tr("recommended")}: ${s} ${e.unit ?? ""}${e.minimum !== void 0 ? a`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}` : c}</p></details></div><p class="field-help">${e.help[this.lang]}</p><small class="field-default">${o ? this.lang === "nl" ? "Eigen waarde" : "Own value" : this.lang === "nl" ? "Standaardwaarde" : "Default value"}${o ? a` · <button type="button" class="reset-field" @click=${() => this.change(e.key, structuredClone(e.default))}>${this.lang === "nl" ? "terug naar de standaard" : "back to default"} (${s})</button>` : c}</small></div><div class="field-control"><div>${i}</div>${e.unit ? a`<span class="field-unit">${e.unit}</span>` : c}</div></div>`;
  }
  zoneEditor(e, t) {
    return a`<div class="zone-editor"><div class="row"><h3>${String(e.name || e.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((n, i) => i !== t).map((n) => ({ ...n, control_zones: (n.control_zones ?? []).filter((i) => i !== e.id) })))}>${this.tr("remove")}</button></div><div class="zone-fields">
  <label>${this.tr("name")}<input .value=${String(e.name ?? "")} @change=${(n) => this.updateZone(t, "name", n.target.value)}></label>
  <label>${this.tr("floor")}<select .value=${String(e.floor ?? "")} @change=${(n) => this.updateZone(t, "floor", n.target.value)}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((n) => a`<option value=${n} .selected=${(e.floor ?? "") === n}>${this.tr(n || "unassigned")}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${e.control_enabled !== !1} @change=${(n) => this.updateZone(t, "control_enabled", n.target.checked)}> ${this.tr("control_enabled")}</label>
  ${["temperature", "humidity", "co2", "voc"].map((n) => a`<label>${this.tr(n)}${this.entityPicker(e[n + "_sources"] ?? (e[n] ? [e[n]] : []), ["sensor"], (i) => {
      this.updateZone(t, n + "_sources", i), this.updateZone(t, n, "");
    }, !0, n === "voc" ? void 0 : n === "co2" ? "carbon_dioxide" : n)}</label>`)}
  <label>${this.tr("aggregation")}<select .value=${String(e.aggregation ?? "mean")} @change=${(n) => this.updateZone(t, "aggregation", n.target.value)}>${["mean", "median"].map((n) => a`<option value=${n} .selected=${(e.aggregation ?? "mean") === n}>${this.tr(n)}</option>`)}</select></label>
  <label>${this.tr("minimum_sources")}<input type="number" min="1" max="20" .value=${String(e.minimum_sources ?? 1)} @change=${(n) => this.updateZone(t, "minimum_sources", Number(n.target.value))}></label>
  <label>${this.tr("actuator")}${this.entityPicker(e.actuator, ["fan", "select", "number"], (n) => this.updateZone(t, "actuator", n))}</label>
  <label>${this.tr("window")}${this.entityPicker(e.window, ["binary_sensor", "input_boolean"], (n) => this.updateZone(t, "window", n))}</label>
  ${e.actuator ? a`<label>${this.tr("control_zones")}<select multiple .value=${""} @change=${(n) => this.updateZone(t, "control_zones", Array.from(n.target.selectedOptions).map((i) => i.value))}>${this.zones().map((n) => a`<option value=${String(n.id)} .selected=${(e.control_zones ?? []).includes(String(n.id))}>${String(n.name || n.id)}</option>`)}</select><small>${this.tr("all_when_empty")}</small></label>` : c}
  ${["select_options", "number_min", "number_max"].map((n) => a`<label>${this.tr(n)}<input .value=${Array.isArray(e[n]) ? e[n].join(", ") : String(e[n] ?? (n === "number_min" ? 0 : n === "number_max" ? 100 : ""))} @change=${(i) => {
      const o = i.target.value;
      this.updateZone(t, n, n === "select_options" ? o.split(",").map((s) => s.trim()).filter(Boolean) : Number(o));
    }}></label>`)}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set(["temperature", "humidity", "co2", "voc"].flatMap((n) => e[n + "_sources"] ?? (e[n] ? [e[n]] : [])))].map((n) => a`<label>${this.entityName(n)}<small class="muted">${n}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[n] ?? this.draft.stale_seconds ?? 900)} @change=${(i) => this.updateZone(t, "source_max_age", { ...e.source_max_age ?? {}, [n]: Number(i.target.value) })}></label>`)}</div></details>${this.advancedZone(e, t)}</div>`;
  }
  entityName(e) {
    return String(this.hass?.states[e]?.attributes.friendly_name ?? e);
  }
  versionCheck() {
    const e = this.hass?.states["update." + ke], t = e?.attributes;
    return a`<p class="muted">${this.tr("installed")}: ${this.data?.version ?? "—"} · ${t ? a`${this.tr("latest")}: ${String(t.latest_version ?? "—")} · ${this.tr(e?.state === "on" ? "update_available" : "up_to_date")}` : this.tr("version_unavailable")} <a href="/config/marketplace">Marketplace</a>${typeof t?.release_url == "string" && t.release_url.startsWith("https://github.com/remb0/") ? a` · <a href=${t.release_url} target="_blank" rel="noopener">${this.tr("release_notes")}</a>` : c}</p>`;
  }
  authority(e) {
    return a`<section class="card"><h2>${this.tr("armed")}</h2><p class="muted">${this.tr("authority_help")}</p>${this.hass?.user?.is_admin ? a`<div class="control-row"><label>${this.tr("armed")}<select .value=${this.selectedControl} @change=${(t) => {
      this.selectedControl = t.target.value, this.controlEdited = !0;
    }}>${["shadow", "without_notifications", "with_notifications"].map((t) => a`<option value=${t} .selected=${this.selectedControl === t}>${this.tr("authority_" + t)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${() => this.mutate("control", { control: this.selectedControl })}>${this.tr("apply")}</button></div>` : c}<p>${this.tr("active_authority")}: ${this.tr("authority_" + (e.control ?? "shadow"))}</p></section>
  ${(e.proposals ?? []).map((t) => a`<section class="card"><h3>${t.simulation ? this.tr("simulation") : this.tr("proposal")} · ${t.name}</h3><p>${this.num(t.value, "%")} · ${this.tr("expires")}: ${new Date(t.expires * 1e3).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin ? a`<div class="actions"><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "accept" })}>${this.tr(t.simulation ? "simulate" : "execute")}</button><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "skip" })}>${this.tr("skip")}</button></div>` : c}</section>`)}`;
  }
  sourceSummary(e) {
    return a`${Object.entries(e.samples ?? {}).filter(([, t]) => t.sources.length).map(([t, n]) => a`<details class="source-summary"><summary>${this.tr(t)} · <span class=${n.valid_sources === n.sources.length ? "source-ok" : "source-attention"}>${n.valid_sources === n.sources.length ? "✓" : "⚠"} ${n.valid_sources}/${n.sources.length}${n.valid_sources === n.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.tr("minimum_sources")}: ${n.required_sources} · ${this.tr("source_confidence")}: ${this.num((n.confidence ?? 0) * 100, "%")} · ${this.tr("spread")}: ${this.num(n.spread)}</summary>${n.sources.map((i) => a`<p>${i.name}: ${this.num(i.value)} · ${this.tr(i.included ? "included" : "excluded")} · ${this.tr("sample_age")}: ${this.num(i.age_seconds === null ? null : i.age_seconds / 60, "min")} / ${this.num(i.maximum_age_seconds / 60, "min")} · ${i.flags?.map((o) => this.reason(o)).join(", ") ?? ""}</p>`)}</details>`)}`;
  }
  settingGroup(e) {
    return e.key.startsWith("vacation") || e.key === "home_zone" ? "vacation" : e.group;
  }
  groupDescription(e) {
    return { presence: ["persoon, beweging en kantoor", "person, motion and office"], decision_log: ["adviezen, onderbouwing en export", "advice, evidence and export"], general: ["modus, meldingen, pauze", "mode, notifications, pause"], sources: ["sensoren, weer en aanwezigheid", "sensors, weather and presence"], tariffs: ["leverancier, prijzen en kosten", "supplier, prices and costs"], comfort: ["temperaturen en tijdvakken", "temperatures and schedules"], ventilation: ["standen, capaciteit en grenzen", "stages, capacity and limits"], drying: ["vocht, douche en nadrogen", "humidity, shower and drying"], air_quality: ["CO₂ en luchtkwaliteit", "CO₂ and air quality"], shower: ["beweging, water en maximale duur", "motion, water and maximum duration"], vacation: ["niemand thuis, begin en einde", "nobody home, start and end"], zones: ["ruimtes, verdiepingen en apparaten", "rooms, floors and devices"], model: ["leren, kwaliteit en referentie", "learning, quality and reference"], safety: ["bevoegdheid en grenzen", "authority and limits"], journal: ["dagrecords, export en herstel", "day records, export and recovery"], previous_model: ["oude modellen en aannames", "previous models and assumptions"], arrival: ["thuiskomst en opwarmen", "arrival and warming"], physics: ["woning en luchtstromen", "house and airflow"], airflow: ["ventilatie en luchtstromen", "ventilation and airflow"], advanced: ["overige instellingen", "other settings"] }[e]?.[this.lang === "nl" ? 0 : 1] ?? "";
  }
  groupLabel(e) {
    return e === "vacation" ? this.tr("vacation") : e === "zones" ? this.lang === "nl" ? "Ruimtes en apparaten" : "Rooms and devices" : this.tr("groups." + e);
  }
  settings() {
    const e = this.settingsView;
    if (!e) return a`<p>${this.tr("loading")}</p>`;
    const t = ["general", "exclusions", "presence", "sources", "tariffs", "comfort", "ventilation", "shower", "vacation", "zones", "drying", "air_quality", "model", "journal", "decision_log", "previous_model", "arrival", "physics", "airflow", "safety", "advanced"], n = [...new Set(e.fields.filter((s) => s.kind !== "zones").map((s) => this.settingGroup(s))), "zones"].sort((s, d) => (t.includes(s) ? t.indexOf(s) : 99) - (t.includes(d) ? t.indexOf(d) : 99)), i = n.includes(this.settingsSection) ? this.settingsSection : n[0], o = !!this.query.trim();
    return a`<div class="settings-top"><div><h2>${this.tr("settings")}</h2><p class="muted">${this.lang === "nl" ? "Wijzigingen worden bewaard met Instellingen opslaan." : "Changes persist when you Save settings."}</p></div><input class="search" type="search" aria-label=${this.tr("search")} placeholder=${this.tr("search")} .value=${this.query} @input=${(s) => this.query = s.target.value}></div><div class="settings-layout"><nav class="settings-nav" aria-label=${this.lang === "nl" ? "Instellingencategorieën" : "Settings categories"}>${n.map((s) => a`<button class=${!o && i === s ? "active" : ""} aria-current=${!o && i === s ? "page" : c} @click=${() => {
      this.settingsSection = s, this.query = "", this.wizardStep = -1;
    }}><strong>${this.groupLabel(s)}</strong><small>${this.groupDescription(s)}</small></button>`)}</nav><div class="settings-content"><div class="settings-tools">${this.wizardStep >= 0 ? this.wizard() : a`<button @click=${() => this.startWizard()}>${this.tr("setup_wizard")}</button>`}</div>${this.impactView()}
  ${(this.wizardStep < 0 || this.wizardStep === 0 ? n : []).filter((s) => s !== "zones" && (o || s === i)).map((s) => {
      const d = e.fields.filter((h) => h.kind !== "zones" && this.settingGroup(h) === s && (!o || (h.label[this.lang] + " " + h.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));
      return d.length ? a`<section class="card"><h2>${this.groupLabel(s)}</h2>${d.map((h) => this.field(h))}</section>` : c;
    })}
  ${this.wizardStep < 0 && (i === "zones" || o) || [1, 2].includes(this.wizardStep) ? a`<section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((s, d) => this.zoneEditor(s, d))}<button @click=${() => this.change("zones", [...this.zones(), { id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: this.tr("default_name") }])}>+ ${this.tr("add")}</button></section>` : c}
  <div class="settings-actions"><button @click=${() => this.previewSettings()}>${this.tr("preview_changes")}</button><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => Z(m + "-config.json", JSON.stringify({ domain: m, version: 1, settings: this.draft }, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (s) => {
      try {
        const d = s.target.files?.[0];
        if (!d) return;
        if (d.size > 5e5) throw Error("Configuration too large");
        await this.mutate("import", JSON.parse(await d.text()));
      } catch (d) {
        this.error = String(d);
      }
    }}></label><button @click=${() => {
      confirm(this.tr("confirm_reset")) && this.mutate("reset");
    }}>${this.tr("reset")}</button></div></div></div>`;
  }
  diagnostics(e) {
    return a`${this.maintenanceView(e)}${this.ownershipDetails(e)}${this.practiceView(e)}<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "diagnostics" });
        Z(m + "-diagnostics.json", JSON.stringify(t, null, 2), "application/json");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((t) => a`<p class="banner">${this.tr(t.role ?? "source")} · ${t.entity ? this.entityName(t.entity) : t.zone ?? ""}<br><span class="muted">${this.reason(t.code)}${t.age_seconds !== void 0 ? a` · ${this.tr("sample_age")}: ${this.num(t.age_seconds / 60, "min")} / ${this.num((t.maximum_age_seconds ?? 0) / 60, "min")}` : c}${t.required_sources !== void 0 ? a` · ${t.valid_sources}/${t.required_sources}` : c}</span></p>`) : a`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((t) => a`<tr><td>${new Date(t.at).toLocaleString(this.lang)}</td><td>${t.zone ?? "—"}</td><td>${t.code} · ${this.reason(t.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? c : a`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
  }
}
function Vd() {
  const l = m + "-fonts";
  if (document.getElementById(l)) return;
  const e = document.createElement("style");
  e.id = l, e.textContent = [["Inter", 400, "inter-latin-400-normal.woff2"], ["Inter", 600, "inter-latin-600-normal.woff2"], ["Inter", 700, "inter-latin-700-normal.woff2"], ["Space Grotesk", 700, "space-grotesk-latin-700-normal.woff2"]].map(([t, n, i]) => `@font-face{font-family:'${t}';font-weight:${n};font-display:swap;src:url('/${m}_static/fonts/${i}') format('woff2')}`).join(""), document.head.append(e);
}
Vd();
customElements.get(m + "-panel") || customElements.define(m + "-panel", Td);
class Hd extends w {
  constructor() {
    super(...arguments), this.config = {}, this.error = "";
  }
  static {
    this.properties = { hass: { attribute: !1 }, data: { state: !0 }, config: { attribute: !1 }, error: { state: !0 } };
  }
  setConfig(e) {
    this.config = e;
  }
  getCardSize() {
    return 3;
  }
  connectedCallback() {
    super.connectedCallback(), this.timer = window.setInterval(() => {
      this.load();
    }, 3e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this.timer);
  }
  updated(e) {
    e.has("hass") && !this.data && this.load();
  }
  async load() {
    if (this.hass)
      try {
        let e = this.config.entry_id;
        e || (e = (await this.hass.callWS({ type: m + "/read" })).entries[0]?.id), e && (this.data = await this.hass.callWS({ type: m + "/read", entry_id: e }));
      } catch (e) {
        this.error = String(e);
      }
  }
  render() {
    const e = this.data?.zones.filter((t) => !this.config.zone || t.id === this.config.zone) ?? [];
    return a`<ha-card header=${m.toUpperCase()}><div style="padding:16px"><p>${F(G(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? a`<p>${this.error}</p>` : c}${e.map((t) => a`<p><b>${t.name || t.id}</b> · ${t.temperature ?? "—"} °C · ${t.humidity ?? "—"} %<br>${F(G(this.hass?.language), "desired")}: ${t.decision.desired ?? "—"} · ${F(G(this.hass?.language), "reasons." + t.decision.reason)}</p>`)}</div></ha-card>`;
  }
}
customElements.get(m + "-card") || customElements.define(m + "-card", Hd);
const Y = window;
Y.customCards = Y.customCards ?? [];
Y.customCards.some((l) => l.type === m + "-card") || Y.customCards.push({ type: m + "-card", name: m.toUpperCase(), description: "Qualified observations and shadow proposals" });
export {
  Td as Panel
};
