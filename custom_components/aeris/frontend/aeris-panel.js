const H = globalThis, K = H.ShadowRoot && (H.ShadyCSS === void 0 || H.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, X = /* @__PURE__ */ Symbol(), ie = /* @__PURE__ */ new WeakMap();
let fe = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== X) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (K && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = ie.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && ie.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Se = (r) => new fe(typeof r == "string" ? r : r + "", void 0, X), Q = (r, ...e) => {
  const t = r.length === 1 ? r[0] : e.reduce((s, n, i) => s + ((c) => {
    if (c._$cssResult$ === !0) return c.cssText;
    if (typeof c == "number") return c;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + c + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + r[i + 1], r[0]);
  return new fe(t, r, X);
}, Ae = (r, e) => {
  if (K) r.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), n = H.litNonce;
    n !== void 0 && s.setAttribute("nonce", n), s.textContent = t.cssText, r.appendChild(s);
  }
}, oe = K ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return Se(t);
})(r) : r;
const { is: Ee, defineProperty: Ce, getOwnPropertyDescriptor: Ne, getOwnPropertyNames: Me, getOwnPropertySymbols: Pe, getPrototypeOf: je } = Object, L = globalThis, re = L.trustedTypes, De = re ? re.emptyScript : "", Te = L.reactiveElementPolyfillSupport, D = (r, e) => r, J = { toAttribute(r, e) {
  switch (e) {
    case Boolean:
      r = r ? De : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, e) {
  let t = r;
  switch (e) {
    case Boolean:
      t = r !== null;
      break;
    case Number:
      t = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(r);
      } catch {
        t = null;
      }
  }
  return t;
} }, ve = (r, e) => !Ee(r, e), ae = { attribute: !0, type: String, converter: J, reflect: !1, useDefault: !1, hasChanged: ve };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), L.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let C = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ae) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(e, s, t);
      n !== void 0 && Ce(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: n, set: i } = Ne(this.prototype, e) ?? { get() {
      return this[t];
    }, set(c) {
      this[t] = c;
    } };
    return { get: n, set(c) {
      const u = n?.call(this);
      i?.call(this, c), this.requestUpdate(e, u, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ae;
  }
  static _$Ei() {
    if (this.hasOwnProperty(D("elementProperties"))) return;
    const e = je(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(D("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(D("properties"))) {
      const t = this.properties, s = [...Me(t), ...Pe(t)];
      for (const n of s) this.createProperty(n, t[n]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, n] of t) this.elementProperties.set(s, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const n = this._$Eu(t, s);
      n !== void 0 && this._$Eh.set(n, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const n of s) t.unshift(oe(n));
    } else e !== void 0 && t.push(oe(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ae(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    const s = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, s);
    if (n !== void 0 && s.reflect === !0) {
      const i = (s.converter?.toAttribute !== void 0 ? s.converter : J).toAttribute(t, s.type);
      this._$Em = e, i == null ? this.removeAttribute(n) : this.setAttribute(n, i), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const s = this.constructor, n = s._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const i = s.getPropertyOptions(n), c = typeof i.converter == "function" ? { fromAttribute: i.converter } : i.converter?.fromAttribute !== void 0 ? i.converter : J;
      this._$Em = n;
      const u = c.fromAttribute(t, i.type);
      this[n] = u ?? this._$Ej?.get(n) ?? u, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, n = !1, i) {
    if (e !== void 0) {
      const c = this.constructor;
      if (n === !1 && (i = this[e]), s ??= c.getPropertyOptions(e), !((s.hasChanged ?? ve)(i, t) || s.useDefault && s.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(c._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: n, wrapped: i }, c) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, c ?? t ?? this[e]), i !== !0 || c !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), n === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [n, i] of this._$Ep) this[n] = i;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [n, i] of s) {
        const { wrapped: c } = i, u = this[n];
        c !== !0 || this._$AL.has(n) || u === void 0 || this.C(n, void 0, i, u);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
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
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[D("elementProperties")] = /* @__PURE__ */ new Map(), C[D("finalized")] = /* @__PURE__ */ new Map(), Te?.({ ReactiveElement: C }), (L.reactiveElementVersions ??= []).push("2.1.2");
const ee = globalThis, ce = (r) => r, B = ee.trustedTypes, le = B ? B.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, be = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, we = "?" + w, Oe = `<${we}>`, S = document, T = () => S.createComment(""), O = (r) => r === null || typeof r != "object" && typeof r != "function", te = Array.isArray, Ve = (r) => te(r) || typeof r?.[Symbol.iterator] == "function", G = `[ 	
\f\r]`, j = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, he = />/g, x = RegExp(`>|${G}(?:([^\\s"'>=/]+)(${G}*=${G}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ue = /'/g, pe = /"/g, ye = /^(?:script|style|textarea|title)$/i, xe = (r) => (e, ...t) => ({ _$litType$: r, strings: e, values: t }), o = xe(1), v = xe(2), N = /* @__PURE__ */ Symbol.for("lit-noChange"), l = /* @__PURE__ */ Symbol.for("lit-nothing"), me = /* @__PURE__ */ new WeakMap(), k = S.createTreeWalker(S, 129);
function ke(r, e) {
  if (!te(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return le !== void 0 ? le.createHTML(e) : e;
}
const Re = (r, e) => {
  const t = r.length - 1, s = [];
  let n, i = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", c = j;
  for (let u = 0; u < t; u++) {
    const d = r[u];
    let h, m, p = -1, $ = 0;
    for (; $ < d.length && (c.lastIndex = $, m = c.exec(d), m !== null); ) $ = c.lastIndex, c === j ? m[1] === "!--" ? c = de : m[1] !== void 0 ? c = he : m[2] !== void 0 ? (ye.test(m[2]) && (n = RegExp("</" + m[2], "g")), c = x) : m[3] !== void 0 && (c = x) : c === x ? m[0] === ">" ? (c = n ?? j, p = -1) : m[1] === void 0 ? p = -2 : (p = c.lastIndex - m[2].length, h = m[1], c = m[3] === void 0 ? x : m[3] === '"' ? pe : ue) : c === pe || c === ue ? c = x : c === de || c === he ? c = j : (c = x, n = void 0);
    const _ = c === x && r[u + 1].startsWith("/>") ? " " : "";
    i += c === j ? d + Oe : p >= 0 ? (s.push(h), d.slice(0, p) + be + d.slice(p) + w + _) : d + w + (p === -2 ? u : _);
  }
  return [ke(r, i + (r[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class V {
  constructor({ strings: e, _$litType$: t }, s) {
    let n;
    this.parts = [];
    let i = 0, c = 0;
    const u = e.length - 1, d = this.parts, [h, m] = Re(e, t);
    if (this.el = V.createElement(h, s), k.currentNode = this.el.content, t === 2 || t === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (n = k.nextNode()) !== null && d.length < u; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const p of n.getAttributeNames()) if (p.endsWith(be)) {
          const $ = m[c++], _ = n.getAttribute(p).split(w), y = /([.?@])?(.*)/.exec($);
          d.push({ type: 1, index: i, name: y[2], strings: _, ctor: y[1] === "." ? He : y[1] === "?" ? Ie : y[1] === "@" ? Ze : q }), n.removeAttribute(p);
        } else p.startsWith(w) && (d.push({ type: 6, index: i }), n.removeAttribute(p));
        if (ye.test(n.tagName)) {
          const p = n.textContent.split(w), $ = p.length - 1;
          if ($ > 0) {
            n.textContent = B ? B.emptyScript : "";
            for (let _ = 0; _ < $; _++) n.append(p[_], T()), k.nextNode(), d.push({ type: 2, index: ++i });
            n.append(p[$], T());
          }
        }
      } else if (n.nodeType === 8) if (n.data === we) d.push({ type: 2, index: i });
      else {
        let p = -1;
        for (; (p = n.data.indexOf(w, p + 1)) !== -1; ) d.push({ type: 7, index: i }), p += w.length - 1;
      }
      i++;
    }
  }
  static createElement(e, t) {
    const s = S.createElement("template");
    return s.innerHTML = e, s;
  }
}
function M(r, e, t = r, s) {
  if (e === N) return e;
  let n = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const i = O(e) ? void 0 : e._$litDirective$;
  return n?.constructor !== i && (n?._$AO?.(!1), i === void 0 ? n = void 0 : (n = new i(r), n._$AT(r, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = n : t._$Cl = n), n !== void 0 && (e = M(r, n._$AS(r, e.values), n, s)), e;
}
class Ue {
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
    const { el: { content: t }, parts: s } = this._$AD, n = (e?.creationScope ?? S).importNode(t, !0);
    k.currentNode = n;
    let i = k.nextNode(), c = 0, u = 0, d = s[0];
    for (; d !== void 0; ) {
      if (c === d.index) {
        let h;
        d.type === 2 ? h = new R(i, i.nextSibling, this, e) : d.type === 1 ? h = new d.ctor(i, d.name, d.strings, this, e) : d.type === 6 && (h = new Be(i, this, e)), this._$AV.push(h), d = s[++u];
      }
      c !== d?.index && (i = k.nextNode(), c++);
    }
    return k.currentNode = S, n;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class R {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, n) {
    this.type = 2, this._$AH = l, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = n, this._$Cv = n?.isConnected ?? !0;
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
    e = M(this, e, t), O(e) ? e === l || e == null || e === "" ? (this._$AH !== l && this._$AR(), this._$AH = l) : e !== this._$AH && e !== N && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ve(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== l && O(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, n = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = V.createElement(ke(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === n) this._$AH.p(t);
    else {
      const i = new Ue(n, this), c = i.u(this.options);
      i.p(t), this.T(c), this._$AH = i;
    }
  }
  _$AC(e) {
    let t = me.get(e.strings);
    return t === void 0 && me.set(e.strings, t = new V(e)), t;
  }
  k(e) {
    te(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, n = 0;
    for (const i of e) n === t.length ? t.push(s = new R(this.O(T()), this.O(T()), this, this.options)) : s = t[n], s._$AI(i), n++;
    n < t.length && (this._$AR(s && s._$AB.nextSibling, n), t.length = n);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = ce(e).nextSibling;
      ce(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class q {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, n, i) {
    this.type = 1, this._$AH = l, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = i, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = l;
  }
  _$AI(e, t = this, s, n) {
    const i = this.strings;
    let c = !1;
    if (i === void 0) e = M(this, e, t, 0), c = !O(e) || e !== this._$AH && e !== N, c && (this._$AH = e);
    else {
      const u = e;
      let d, h;
      for (e = i[0], d = 0; d < i.length - 1; d++) h = M(this, u[s + d], t, d), h === N && (h = this._$AH[d]), c ||= !O(h) || h !== this._$AH[d], h === l ? e = l : e !== l && (e += (h ?? "") + i[d + 1]), this._$AH[d] = h;
    }
    c && !n && this.j(e);
  }
  j(e) {
    e === l ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class He extends q {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === l ? void 0 : e;
  }
}
class Ie extends q {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== l);
  }
}
class Ze extends q {
  constructor(e, t, s, n, i) {
    super(e, t, s, n, i), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = M(this, e, t, 0) ?? l) === N) return;
    const s = this._$AH, n = e === l && s !== l || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, i = e !== l && (s === l || n);
    n && this.element.removeEventListener(this.name, this, s), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Be {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    M(this, e);
  }
}
const We = ee.litHtmlPolyfillSupport;
We?.(V, R), (ee.litHtmlVersions ??= []).push("3.3.3");
const Le = (r, e, t) => {
  const s = t?.renderBefore ?? e;
  let n = s._$litPart$;
  if (n === void 0) {
    const i = t?.renderBefore ?? null;
    s._$litPart$ = n = new R(e.insertBefore(T(), i), i, void 0, t ?? {});
  }
  return n._$AI(r), n;
};
const se = globalThis;
class z extends C {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Le(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return N;
  }
}
z._$litElement$ = !0, z.finalized = !0, se.litElementHydrateSupport?.({ LitElement: z });
const qe = se.litElementPolyfillSupport;
qe?.({ LitElement: z });
(se.litElementVersions ??= []).push("4.2.2");
const Ge = Q`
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
`, Fe = "Plan", Ye = "Control", Je = "Savings", Ke = "Settings", Xe = "Diagnostics", Qe = "Shadow Mode · automatic control off", et = "Refresh", tt = "Connecting to Home Assistant…", st = "Connection failed. Retry or check Diagnostics.", nt = "No zones configured. Add sources and zones in Settings.", it = "Measured history", ot = "Prediction", rt = "No qualified prediction yet. Requires weather coverage and enough valid learning samples.", at = "Outside", ct = "Current tariff", lt = "Presence", dt = "Shower", ht = "Vacation", ut = "Unknown", pt = "Yes", mt = "No", gt = "Temperature", $t = "Humidity", _t = "CO₂", ft = "VOC", vt = "Proposed target", bt = "Actual target", wt = "Reason", yt = "Blocked by", xt = "Temporary proposal", kt = "Duration (minutes)", zt = "Apply", St = "Clear override", At = "Save settings", Et = "Search settings", Ct = "Import configuration", Nt = "Restore defaults", Mt = "Zone", Pt = "Add zone", jt = "Remove", Dt = "Name", Tt = "Actuator", Ot = "Open window", Vt = "Select stages (low to high, comma separated)", Rt = "Number device minimum", Ut = "Number device maximum", Ht = "Area", It = "Device", Zt = "Duration", Bt = "Observed intervals only; this is not a complete day total.", Wt = "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.", Lt = "Observed consumption today", qt = "Known cost of observed intervals", Gt = "Reference method", Ft = "Download CSV", Yt = "Anonymous diagnostics", Jt = "Mode", Kt = "Physical authority", Xt = "Source checks", Qt = "Decision and action log", es = "Automatic control off", ts = "No configured-source issues detected.", ss = "No action requests recorded.", ns = "Now", is = "Source", os = "Information", rs = "Unit", as = "Initial value", cs = "Allowed range", ls = "Configuration imported in Shadow Mode.", ds = "Settings saved. Physical authority remains disabled.", hs = "Request failed", us = "Restore defaults? Source selections and zones will be cleared. History remains stored.", ps = "No loaded integration entry. Add the integration under Devices & services.", ms = "Future", gs = "Past", $s = "Estimated sensible heat loss", _s = "Outdoor air is drier", fs = "Thermal learning", vs = "samples", bs = "Ready", ws = "Not ready", ys = "Observations and proposals", xs = "Beta · observe and validate", ks = "Tariff validity", zs = "Available weather forecast", Ss = "Existing manual override has priority.", As = "New zone", Es = "Changing mode never arms physical control in this beta.", Cs = "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.", Ns = { comfort: "Comfort period", night: "Night setback", away: "Confirmed absence", vacation: "Vacation", manual_override: "Manual override", summer: "Summer mode", open_window: "Open window", frost: "Frost protection", missing_temperature: "Temperature unavailable", air_quality: "Air quality priority", shower_or_humidity: "Shower, cooking or humidity demand", drying: "Drying in progress", dry: "Dry conditions confirmed", base_ventilation: "Necessary base ventilation", missing_sensors: "Sensor failure fallback", boost_limit_check_sensors: "Boost timer limit: check sensors", minimum_switch_interval: "Minimum switching interval", shadow: "Shadow mode", monitoring: "Monitoring", paused: "Paused", not_armed: "Physical authority not granted", advice: "Advice", automatic: "Automatic", sensor_unavailable_or_stale: "Missing or stale measurement", competing_controller: "Another controller owns this actuator", entity: "Sensor or manual price", zephyr: "ZEPHYR · all-in quarter prices", source_missing: "Source does not exist", source_unavailable: "Source unknown or unavailable", source_invalid: "Invalid value or unit", source_timestamp_invalid: "Invalid sample time", source_stale: "Last report too old", insufficient_sources: "Insufficient valid sources", analysis_only: "Observation only · excluded from control", simulation: "Simulation recorded", skipped: "Skipped", approval_required: "Awaiting choice", zephyr_current_price_missing: "ZEPHYR has no valid current price", zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance", zephyr_prices_invalid: "ZEPHYR price format unusable", notification_service_unavailable: "Phone notification service unavailable; use panel", notification_delivery_failed: "Phone notification failed; use panel", service_failed: "Service failed; authority revoked", source_jump: "Sudden measurement jump", source_flatline_suspected: "Unchanged for a long time; check source", source_outlier: "Outlier against agreeing peers", source_disagreement: "Sources disagree", shared_physical_source: "Same device; not counted twice", sustained_source_outage: "Sustained source outage", manual_control: "Manual control temporarily has priority", manual_user: "Manual user action", external_or_device: "External system or device control", none: "No external controller declared", unknown: "Unknown; review first", node_red: "Node-RED (declared)", other: "Other external system (declared)", observation_only: "Observation only", weekly_schedule: "Weekly schedule", predictive_start: "Learned preheating", predictive_stop: "Learned early stop", learning: "Learning", insufficient_response_samples: "More heating and cooling samples needed", insufficient_temperature_spread: "More temperature variation needed", model_not_identifiable: "Model parameters not yet identifiable", response_coefficients_unphysical: "Model does not yet satisfy physical constraints", heating: "Heating", loss: "Heat loss", wind_loss: "Wind-dependent loss", cloud_solar_proxy: "Solar proxy from clouds", insufficient_drying_samples: "More qualified drying observations needed", drying_conditions_changed: "Fan stage or observation coverage changed", drying_trend_unreliable: "No reliable drying trend yet", no_drying_episode: "No suitable wet episode yet", observed_drying: "Expected drying at current observed fan stage", shower_sensor: "Existing shower detection", humidity_inferred: "Inferred from humidity; shower not proven", observation_gap: "Observation gap", episode_timeout: "Episode exceeded four hours; check conditions", drying_slower_than_reference: "Drying slower than learned reference", ventilator_power_anomaly: "Abnormal power at the same fan stage", insufficient_complete_days: "Not enough complete comparable days", outliers_reduce_coverage: "Insufficient days after outlier checking", no_fit: "No usable reference model yet", nonpositive_slope: "Reference model not plausible yet", learn_stage_power_first: "Learning fan power by stage", phone: "Phone", panel: "Panel", pending: "Awaiting feedback", confirmed: "Actual target confirmed", unconfirmed: "Target not confirmed; check device", failed: "Service failed", authority_revoked: "Automatic authority will be revoked", existing_controllers_retained: "Existing controllers are retained", recorded_history_retained: "Recorded history is retained", learning_context_changed: "Model context changes; recalibration required", observe: "Observe only", planned_return: "Planned return", calendar: "Calendar" }, Ms = "Floor", Ps = "Ground floor", js = "First floor", Ds = "Attic", Ts = "Unassigned", Os = "Use this zone for control", Vs = "Control using these zones", Rs = "Empty selection: all enabled zones participate.", Us = "Combine sensors", Hs = "Mean", Is = "Median", Zs = "Minimum valid sources", Bs = "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.", Ws = "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.", Ls = "Choices in this panel only", qs = "Installed", Gs = "Latest", Fs = "Update available", Ys = "Up to date", Js = "Marketplace version check unavailable", Ks = "Release notes", Xs = "Authority applies to this session. Restart, mode or configuration changes revoke it. Notifications require Execute before control. Shadow test choices remain simulations.", Qs = "Shadow Mode · simulation only", en = "Physical control without notifications", tn = "Physical control with actionable notifications", sn = "Active choice", nn = "Proposal", on = "Shadow test", rn = "Simulate", an = "Execute", cn = "Skip", ln = "Expires", dn = "Test actionable notification (simulation)", hn = "Included", un = "Excluded", pn = "Sample age / allowed", mn = "Electricity · ZEPHYR", gn = "Physical control is enabled with the selected authority.", $n = "Display floor", _n = "All floors", fn = "Source confidence (lowest)", vn = "Manual control until", bn = "Next planned target", wn = "Preheat lead", yn = "Room response", xn = "Drying model", kn = "completed wet episodes", zn = "Learned drying time", Sn = "Forecast validation", An = "Within uncertainty band", En = "Controller/owner", Cn = "Reviewed", Nn = "Not reviewed", Mn = "Possible controllers", Pn = "Resume program", jn = "Sources by room and floor", Dn = "spread", Tn = "Notification practice test", On = "Use a zone notification test. Simulate and Skip never change devices. Let a test expire too. Phone interaction is verified only after a response arrives from the phone.", Vn = "Submitted to notification service", Rn = "Simulation chosen", Un = "Skip chosen", Hn = "Expired proposal", In = "Not tested", Zn = "A successful notify call does not prove receipt on the phone. Panel and phone choices are recorded separately.", Bn = "Proposed and observed execution", Wn = "Status", Ln = "No automatic device commands have been sent. Manual control is tracked separately.", qn = "Shower and wet episode history", Gn = "Peak", Fn = "Drying time", Yn = "Consumption and reference", Jn = "Only complete days with sufficient meter, weather and context coverage qualify. Reference training uses earlier days with comparable presence and comfort. A difference is not proven savings; without a reference consumption profile the euro difference remains unknown.", Kn = "qualified days", Xn = "Reference difference", Qn = "Reference before", ei = "Reference uncertainty band", ti = "Validation without future training data", si = "days", ni = "Day", ii = "Daily data coverage", oi = "Meter", ri = "Weather", ai = "Presence/comfort", ci = "Complete", li = "Partial", di = "Observed power by ventilation stage", hi = "Weekly schedule, return and ownership", ui = "Calendar for this zone", pi = "Meaning of active calendar event", mi = "Planned return", gi = "Return target", $i = "External controller", _i = "I reviewed this device’s controller ownership", fi = "Observe-only is the default. An event means absence or comfort only when explicitly selected here. Dates use the Home Assistant timezone.", vi = "Existing HA actions are checked by entity, group, device, area, floor and label. Declare Node-RED and other external systems yourself; unreviewed ownership blocks automatic control.", bi = "Zone weekly schedule", wi = "Add schedule interval", yi = "From", xi = "Until", ki = "Mon", zi = "Tue", Si = "Wed", Ai = "Thu", Ei = "Fri", Ci = "Sat", Ni = "Sun", Mi = "Setup wizard", Pi = "All settings", ji = "Sources", Di = "Rooms", Ti = "Controllers", Oi = "Source checks", Vi = "Impact", Ri = "The wizard proposes settings and enables nothing. Save explicitly to persist changes; automatic control remains off after saving.", Ui = "Discovered rooms and sources", Hi = "No suitable room sources found", Ii = "Previous", Zi = "Next", Bi = "items", Wi = "Settings impact", Li = "Preview changes", qi = "No changes", Gi = "Maintenance and attention", Fi = "No maintenance signals from available observations.", Yi = "Thermostat · manual control", Ji = "This card controls the existing thermostat directly when you change a setting. Automatic THERMIS control is separate. Manual changes take priority.", Ki = "Manual target", Xi = "Set existing thermostat", Qi = "Water consumption and shower", eo = "This is the whole-house water meter, not a dedicated shower measurement. The chart shows flow and both shower sources.", to = "Water today", so = "Water flow", no = "Shower text status", io = "Shower detection", oo = { general: "General", advanced: "Advanced", sources: "Sources", tariffs: "Tariffs", comfort: "Comfort and planning", model: "Learning and reference", zones: "Zones", ventilation: "Ventilation", drying: "Drying", air_quality: "Air quality", physics: "House and airflow", airflow: "Airflow", safety: "Safety" }, ro = {
  plan: Fe,
  control: Ye,
  savings: Je,
  settings: Ke,
  diagnostics: Xe,
  shadow: Qe,
  refresh: et,
  loading: tt,
  error: st,
  empty: nt,
  observed: it,
  predicted: ot,
  forecast_missing: rt,
  outside: at,
  price: ct,
  presence: lt,
  shower: dt,
  vacation: ht,
  unknown: ut,
  yes: pt,
  no: mt,
  temperature: gt,
  humidity: $t,
  co2: _t,
  voc: ft,
  desired: vt,
  actual: bt,
  reason: wt,
  blocked: yt,
  override: xt,
  minutes: kt,
  apply: zt,
  clear: St,
  save: At,
  search: Et,
  export: "Export configuration",
  import_config: Ct,
  reset: Nt,
  zone: Mt,
  add: Pt,
  remove: jt,
  name: Dt,
  actuator: Tt,
  window: Ot,
  select_options: Vt,
  number_min: Rt,
  number_max: Ut,
  area: Ht,
  device: It,
  duration: Zt,
  coverage: Bt,
  no_savings: Wt,
  consumption: Lt,
  cost: qt,
  reference: Gt,
  csv: Ft,
  diagnostic_export: Yt,
  mode: Jt,
  armed: Kt,
  issues: Xt,
  events: Qt,
  safe: es,
  no_issues: ts,
  no_events: ss,
  now: ns,
  source: is,
  help: os,
  unit: rs,
  recommended: as,
  allowed: cs,
  imported: ls,
  saved: ds,
  failed: hs,
  confirm_reset: us,
  no_entry: ps,
  future: ms,
  past: gs,
  heat_loss: $s,
  drying: _s,
  model: fs,
  samples: vs,
  ready: bs,
  not_ready: ws,
  table: ys,
  beta: xs,
  tariff_period: ks,
  weather: zs,
  manual: Ss,
  default_name: As,
  mode_notice: Es,
  forecast_disclaimer: Cs,
  reasons: Ns,
  floor: Ms,
  begane_grond: Ps,
  eerste_verdieping: js,
  zolder: Ds,
  unassigned: Ts,
  control_enabled: Os,
  control_zones: Vs,
  all_when_empty: Rs,
  aggregation: Us,
  mean: Hs,
  median: Is,
  minimum_sources: Zs,
  source_age_help: Bs,
  date_example: Ws,
  panel_only: Ls,
  installed: qs,
  latest: Gs,
  update_available: Fs,
  up_to_date: Ys,
  version_unavailable: Js,
  release_notes: Ks,
  authority_help: Xs,
  authority_shadow: Qs,
  authority_without_notifications: en,
  authority_with_notifications: tn,
  active_authority: sn,
  proposal: nn,
  simulation: on,
  simulate: rn,
  execute: an,
  skip: cn,
  expires: ln,
  test_notification: dn,
  included: hn,
  excluded: un,
  sample_age: pn,
  electricity_zephyr: mn,
  active_control_notice: gn,
  display_floor: $n,
  all_floors: _n,
  source_confidence: fn,
  manual_until: vn,
  next_target: bn,
  preheat_lead: wn,
  response_model: yn,
  drying_model: xn,
  completed_episodes: kn,
  learned_tail: zn,
  forecast_validation: Sn,
  band_coverage: An,
  control_owner: En,
  reviewed: Cn,
  not_reviewed: Nn,
  uncertain_targets: Mn,
  resume_program: Pn,
  source_overview: jn,
  spread: Dn,
  practice: Tn,
  practice_help: On,
  practice_sent: Vn,
  practice_accepted: Rn,
  practice_skipped: Un,
  practice_expired: Hn,
  not_tested: In,
  phone_delivery_meaning: Zn,
  action_verification: Bn,
  status: Wn,
  no_physical_actions: Ln,
  shower_history: qn,
  peak: Gn,
  drying_time: Fn,
  reference_comparison: Yn,
  reference_help: Jn,
  qualified_days: Kn,
  reference_difference: Xn,
  reference_before: Qn,
  reference_band: ei,
  walk_forward: ti,
  days: si,
  day: ni,
  data_coverage: ii,
  meter_coverage: oi,
  weather_coverage: ri,
  context_coverage: ai,
  complete: ci,
  partial: li,
  stage_power: di,
  planning_and_ownership: hi,
  zone_calendar: ui,
  calendar_policy: pi,
  planned_return: mi,
  return_target: gi,
  external_controller: $i,
  ownership_reviewed: _i,
  calendar_help: fi,
  ownership_help: vi,
  weekly_schedule: bi,
  add_schedule: wi,
  from: yi,
  until: xi,
  mon: ki,
  tue: zi,
  wed: Si,
  thu: Ai,
  fri: Ei,
  sat: Ci,
  sun: Ni,
  setup_wizard: Mi,
  all_settings: Pi,
  wizard_sources: ji,
  wizard_zones: Di,
  wizard_owners: Ti,
  wizard_check: Oi,
  wizard_review: Vi,
  wizard_unsaved: Ri,
  discovered_rooms: Ui,
  no_candidates: Hi,
  previous: Ii,
  next: Zi,
  items: Bi,
  settings_impact: Wi,
  preview_changes: Li,
  no_changes: qi,
  maintenance: Gi,
  no_maintenance: Fi,
  direct_thermostat: Yi,
  direct_thermostat_help: Ji,
  manual_temperature: Ki,
  set_existing_thermostat: Xi,
  water_consumption: Qi,
  household_water_help: eo,
  water_today: to,
  water_flow: so,
  shower_status: no,
  shower_detection: io,
  groups: oo
}, ao = "Plan", co = "Regeling", lo = "Besparing", ho = "Instellingen", uo = "Diagnose", po = "Shadow Mode · automatische aansturing uit", mo = "Vernieuwen", go = "Verbinden met Home Assistant…", $o = "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.", _o = "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.", fo = "Gemeten historie", vo = "Voorspelling", bo = "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.", wo = "Buiten", yo = "Actueel tarief", xo = "Aanwezigheid", ko = "Douche", zo = "Vakantie", So = "Onbekend", Ao = "Ja", Eo = "Nee", Co = "Temperatuur", No = "Vochtigheid", Mo = "CO₂", Po = "VOC", jo = "Voorgesteld doel", Do = "Werkelijk doel", To = "Reden", Oo = "Geblokkeerd door", Vo = "Tijdelijk voorstel", Ro = "Duur (minuten)", Uo = "Toepassen", Ho = "Override opheffen", Io = "Instellingen opslaan", Zo = "Instellingen zoeken", Bo = "Configuratie importeren", Wo = "Standaardwaarden herstellen", Lo = "Zone", qo = "Zone toevoegen", Go = "Verwijderen", Fo = "Naam", Yo = "Apparaat voor aansturing", Jo = "Open raam", Ko = "Select-standen (laag naar hoog, met komma’s)", Xo = "Minimum number-apparaat", Qo = "Maximum number-apparaat", er = "Ruimte", tr = "Apparaat", sr = "Duur", nr = "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.", ir = "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.", or = "Geobserveerd verbruik vandaag", rr = "Bekende kosten van geobserveerde intervallen", ar = "Referentiemethode", cr = "CSV downloaden", lr = "Anonieme diagnose", dr = "Bedrijfsmodus", hr = "Fysieke aanstuurbevoegdheid", ur = "Broncontroles", pr = "Beslissingen en acties", mr = "Automatische aansturing uit", gr = "Geen problemen bij geconfigureerde bronnen gevonden.", $r = "Nog geen aanstuurverzoeken vastgelegd.", _r = "Nu", fr = "Bron", vr = "Informatie", br = "Eenheid", wr = "Beginwaarde", yr = "Toegestaan bereik", xr = "Configuratie geïmporteerd in Shadow Mode.", kr = "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.", zr = "Verzoek mislukt", Sr = "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.", Ar = "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.", Er = "Toekomst", Cr = "Verleden", Nr = "Geschat voelbaar warmteverlies", Mr = "Buitenlucht is droger", Pr = "Thermisch leren", jr = "monsters", Dr = "Gereed", Tr = "Nog niet gereed", Or = "Metingen en voorstellen", Vr = "Bèta · observeren en valideren", Rr = "Tarief geldig", Ur = "Beschikbare weersverwachting", Hr = "Bestaande handmatige override houdt voorrang.", Ir = "Nieuwe zone", Zr = "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.", Br = "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.", Wr = { comfort: "Comfortperiode", night: "Nachtverlaging", away: "Bevestigd afwezig", vacation: "Vakantie", manual_override: "Handmatige override", summer: "Zomerstand", open_window: "Open raam", frost: "Vorstbescherming", missing_temperature: "Temperatuur ontbreekt", air_quality: "Luchtkwaliteit heeft voorrang", shower_or_humidity: "Douche, koken of vochtvraag", drying: "Badkamer droogt", dry: "Droge toestand bevestigd", base_ventilation: "Noodzakelijke basisventilatie", missing_sensors: "Terugval bij sensorstoring", boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren", minimum_switch_interval: "Minimale schakeltijd", shadow: "Shadow Mode", monitoring: "Monitoring", paused: "Gepauzeerd", not_armed: "Geen fysieke aanstuurbevoegdheid", advice: "Advies", automatic: "Automatisch", sensor_unavailable_or_stale: "Ontbrekende of oude meting", competing_controller: "Andere regeling bezit dit apparaat", entity: "Sensor of handmatige prijs", zephyr: "ZEPHYR · all-in kwartierprijzen", source_missing: "Bron bestaat niet", source_unavailable: "Bron is onbekend of niet beschikbaar", source_invalid: "Ongeldige waarde of eenheid", source_timestamp_invalid: "Ongeldige meettijd", source_stale: "Laatste rapportage is te oud", insufficient_sources: "Onvoldoende geldige bronnen", analysis_only: "Alleen meten · telt niet mee voor sturing", simulation: "Simulatie geregistreerd", skipped: "Overgeslagen", approval_required: "Wacht op keuze", zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief", zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie", zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar", notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel", notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel", service_failed: "Aanroep mislukt; bevoegdheid ingetrokken", source_jump: "Plotselinge meetsprong", source_flatline_suspected: "Langdurig exact gelijk; controleer bron", source_outlier: "Uitschieter tegenover overeenstemmende bronnen", source_disagreement: "Bronnen verschillen sterk", shared_physical_source: "Zelfde apparaat; niet dubbel meegeteld", sustained_source_outage: "Bron langdurig onbruikbaar", manual_control: "Handbediening heeft tijdelijk voorrang", manual_user: "Handmatig door gebruiker", external_or_device: "Ander systeem of apparaatbediening", none: "Geen externe regeling opgegeven", unknown: "Onbekend; eerst controleren", node_red: "Node-RED (opgegeven)", other: "Ander extern systeem (opgegeven)", observation_only: "Alleen meten", weekly_schedule: "Weekprogramma", predictive_start: "Geleerd voorverwarmen", predictive_stop: "Geleerd eerder stoppen", learning: "Nog aan het leren", insufficient_response_samples: "Meer opwarm- en afkoelmetingen nodig", insufficient_temperature_spread: "Meer variatie in temperatuur nodig", model_not_identifiable: "Modelparameters nog niet onderscheidbaar", response_coefficients_unphysical: "Model voldoet nog niet aan natuurkundige grenzen", heating: "Verwarming", loss: "Warmteverlies", wind_loss: "Windafhankelijk verlies", cloud_solar_proxy: "Zonbenadering uit bewolking", insufficient_drying_samples: "Meer betrouwbare droogmetingen nodig", drying_conditions_changed: "Ventilatiestand of meetdekking veranderde", drying_trend_unreliable: "Nog geen betrouwbare droogtrend", no_drying_episode: "Nog geen geschikte vocht-episode", observed_drying: "Verwachte daling bij huidige gemeten ventilatie", shower_sensor: "Bestaande douche-detectie", humidity_inferred: "Afgeleid uit vocht; douche niet bewezen", observation_gap: "Onderbroken meetreeks", episode_timeout: "Episode langer dan vier uur; controle nodig", drying_slower_than_reference: "Drogen duurt langer dan de geleerde referentie", ventilator_power_anomaly: "Afwijkend ventilatorvermogen bij dezelfde stand", insufficient_complete_days: "Nog onvoldoende volledige, vergelijkbare dagen", outliers_reduce_coverage: "Te weinig dagen na uitschietercontrole", no_fit: "Nog geen bruikbaar referentiemodel", nonpositive_slope: "Referentiemodel nog niet plausibel", learn_stage_power_first: "Ventilatorvermogen per stand wordt nog geleerd", phone: "Telefoon", panel: "Paneel", pending: "Wacht op terugmelding", confirmed: "Werkelijke instelling bevestigd", unconfirmed: "Instelling niet bevestigd; controleer apparaat", failed: "Aanroep mislukt", authority_revoked: "Automatische bevoegdheid wordt ingetrokken", existing_controllers_retained: "Bestaande regelingen blijven bestaan", recorded_history_retained: "Gemeten historie blijft bewaard", learning_context_changed: "Modelcontext verandert; nieuwe kalibratie nodig", observe: "Alleen observeren", planned_return: "Geplande thuiskomst", calendar: "Agenda" }, Lr = "Verdieping", qr = "Begane grond", Gr = "Eerste verdieping", Fr = "Zolder", Yr = "Niet ingedeeld", Jr = "Deze zone gebruiken voor aansturing", Kr = "Sturen op deze zones", Xr = "Geen selectie: alle ingeschakelde zones tellen mee.", Qr = "Sensoren combineren", ea = "Gemiddelde", ta = "Mediaan", sa = "Minimaal geldige bronnen", na = "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.", ia = "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.", oa = "Alleen keuzes in dit paneel", ra = "Geïnstalleerd", aa = "Nieuwste", ca = "Update beschikbaar", la = "Bijgewerkt", da = "Versiecontrole via Marketplace niet beschikbaar", ha = "Wijzigingen", ua = "Aanvragen gelden voor deze sessie. Herstart, modus- of configuratiewijziging trekt de bevoegdheid in. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.", pa = "Shadow Mode · alleen simulatie", ma = "Fysieke aanstuurbevoegdheid zonder notificaties", ga = "Fysieke aanstuurbevoegdheid met notificaties (actionable)", $a = "Actieve keuze", _a = "Voorstel", fa = "Shadow-test", va = "Simuleren", ba = "Uitvoeren", wa = "Overslaan", ya = "Geldig tot", xa = "Keuzenotificatie testen (simulatie)", ka = "Telt mee", za = "Telt niet mee", Sa = "Meetleeftijd / toegestaan", Aa = "Stroomprijs · ZEPHYR", Ea = "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.", Ca = "Verdieping weergeven", Na = "Alle verdiepingen", Ma = "Bronvertrouwen (laagste)", Pa = "Handbediening tot", ja = "Volgende geplande instelling", Da = "Voorverwarmen", Ta = "Woningrespons", Oa = "Droogmodel", Va = "voltooide vocht-episoden", Ra = "Geleerde nadroogtijd", Ua = "Voorspelling getoetst", Ha = "Binnen onzekerheidsband", Ia = "Regeling/eigenaar", Za = "Gecontroleerd", Ba = "Nog niet gecontroleerd", Wa = "Mogelijke sturing", La = "Handpauze opheffen", qa = "Bronnen per ruimte en verdieping", Ga = "spreiding", Fa = "Praktijktest meldingen", Ya = "Gebruik een keuzenotificatie-test bij een zone. Simuleren en overslaan veranderen geen apparaten. Laat ook een test verlopen. De telefoontest is pas bevestigd als de keuze vanaf de telefoon is ontvangen.", Ja = "Aan meldingsdienst afgegeven", Ka = "Simulatie gekozen", Xa = "Overslaan gekozen", Qa = "Verlopen voorstel", ec = "Nog niet getest", tc = "Een geslaagde notify-aanroep bewijst nog geen ontvangst op de telefoon. Paneelkeuzes en telefoonkeuzes worden apart gelogd.", sc = "Voorstel en werkelijke uitvoering", nc = "Status", ic = "Nog geen automatische apparaatopdrachten verstuurd. Handbediening blijft apart herkenbaar.", oc = "Douche- en vochtgeschiedenis", rc = "Piek", ac = "Droogtijd", cc = "Verbruik en referentie", lc = "Alleen volledige dagen met voldoende meter-, weer- en contextdekking tellen mee. De referentie gebruikt eerdere dagen met vergelijkbare aanwezigheid en comfort. Een verschil is geen bewezen besparing; zonder referentieprofiel blijft het euroverschil onbekend.", dc = "gekwalificeerde dagen", hc = "Verschil met referentie", uc = "Referentie vóór", pc = "Onzekerheidsband referentie", mc = "Toetsing zonder toekomstige trainingsdata", gc = "dagen", $c = "Dag", _c = "Meetdekking per dag", fc = "Meter", vc = "Weer", bc = "Aanwezigheid/comfort", wc = "Volledig", yc = "Onvolledig", xc = "Gemeten vermogen per ventilatiestand", kc = "Weekprogramma, thuiskomst en eigenaarschap", zc = "Agenda voor deze zone", Sc = "Betekenis actieve agenda-afspraak", Ac = "Geplande thuiskomst", Ec = "Gewenst bij thuiskomst", Cc = "Externe aansturing", Nc = "Ik heb het eigenaarschap van dit apparaat gecontroleerd", Mc = "Alleen observeren is standaard. Een afspraak betekent pas afwezigheid of comfort als je dat hier expliciet kiest. Datums volgen de Home Assistant-tijdzone.", Pc = "Bestaande HA-acties worden op entiteit, groep, apparaat, ruimte, verdieping en label gecontroleerd. Node-RED en andere externe systemen moet je zelf aangeven; onbekend eigenaarschap blokkeert automatische sturing.", jc = "Weekprogramma van deze zone", Dc = "Tijdvak toevoegen", Tc = "Vanaf", Oc = "Tot", Vc = "Ma", Rc = "Di", Uc = "Wo", Hc = "Do", Ic = "Vr", Zc = "Za", Bc = "Zo", Wc = "Installatiewizard", Lc = "Alle instellingen", qc = "Bronnen", Gc = "Ruimtes", Fc = "Regelingen", Yc = "Broncontrole", Jc = "Gevolgen", Kc = "De wizard geeft voorstellen en schakelt niets in. Instellingen worden pas bewaard met Instellingen opslaan; automatische aansturing blijft daarna uit.", Xc = "Gevonden ruimtes en bronnen", Qc = "Geen bruikbare ruimtebronnen gevonden", el = "Vorige", tl = "Volgende", sl = "onderdelen", nl = "Gevolgen van wijzigingen", il = "Wijzigingen bekijken", ol = "Geen wijzigingen", rl = "Onderhoud en aandachtspunten", al = "Geen onderhoudssignalen uit de beschikbare metingen.", cl = "Thermostaat · handbediening", ll = "Deze kaart bedient de bestaande thermostaat rechtstreeks wanneer jij iets instelt. Automatische THERMIS-sturing blijft apart geregeld. Een handmatige wijziging krijgt voorrang.", dl = "Handmatig gewenst", hl = "Bestaande thermostaat instellen", ul = "Waterverbruik en douche", pl = "Dit is de watermeter van de hele woning, geen afzonderlijke douchemeting. De grafiek toont debiet en beide douchebronnen.", ml = "Water vandaag", gl = "Waterstroom", $l = "Tekststatus douche", _l = "Douche-detectie", fl = { general: "Algemeen", advanced: "Geavanceerd", sources: "Bronnen", tariffs: "Tarieven", comfort: "Comfort en planning", model: "Leren en referentie", zones: "Zones", ventilation: "Ventilatie", drying: "Drogen", air_quality: "Luchtkwaliteit", physics: "Woning en luchtstromen", airflow: "Luchtstromen", safety: "Veiligheid" }, vl = {
  plan: ao,
  control: co,
  savings: lo,
  settings: ho,
  diagnostics: uo,
  shadow: po,
  refresh: mo,
  loading: go,
  error: $o,
  empty: _o,
  observed: fo,
  predicted: vo,
  forecast_missing: bo,
  outside: wo,
  price: yo,
  presence: xo,
  shower: ko,
  vacation: zo,
  unknown: So,
  yes: Ao,
  no: Eo,
  temperature: Co,
  humidity: No,
  co2: Mo,
  voc: Po,
  desired: jo,
  actual: Do,
  reason: To,
  blocked: Oo,
  override: Vo,
  minutes: Ro,
  apply: Uo,
  clear: Ho,
  save: Io,
  search: Zo,
  export: "Configuratie exporteren",
  import_config: Bo,
  reset: Wo,
  zone: Lo,
  add: qo,
  remove: Go,
  name: Fo,
  actuator: Yo,
  window: Jo,
  select_options: Ko,
  number_min: Xo,
  number_max: Qo,
  area: er,
  device: tr,
  duration: sr,
  coverage: nr,
  no_savings: ir,
  consumption: or,
  cost: rr,
  reference: ar,
  csv: cr,
  diagnostic_export: lr,
  mode: dr,
  armed: hr,
  issues: ur,
  events: pr,
  safe: mr,
  no_issues: gr,
  no_events: $r,
  now: _r,
  source: fr,
  help: vr,
  unit: br,
  recommended: wr,
  allowed: yr,
  imported: xr,
  saved: kr,
  failed: zr,
  confirm_reset: Sr,
  no_entry: Ar,
  future: Er,
  past: Cr,
  heat_loss: Nr,
  drying: Mr,
  model: Pr,
  samples: jr,
  ready: Dr,
  not_ready: Tr,
  table: Or,
  beta: Vr,
  tariff_period: Rr,
  weather: Ur,
  manual: Hr,
  default_name: Ir,
  mode_notice: Zr,
  forecast_disclaimer: Br,
  reasons: Wr,
  floor: Lr,
  begane_grond: qr,
  eerste_verdieping: Gr,
  zolder: Fr,
  unassigned: Yr,
  control_enabled: Jr,
  control_zones: Kr,
  all_when_empty: Xr,
  aggregation: Qr,
  mean: ea,
  median: ta,
  minimum_sources: sa,
  source_age_help: na,
  date_example: ia,
  panel_only: oa,
  installed: ra,
  latest: aa,
  update_available: ca,
  up_to_date: la,
  version_unavailable: da,
  release_notes: ha,
  authority_help: ua,
  authority_shadow: pa,
  authority_without_notifications: ma,
  authority_with_notifications: ga,
  active_authority: $a,
  proposal: _a,
  simulation: fa,
  simulate: va,
  execute: ba,
  skip: wa,
  expires: ya,
  test_notification: xa,
  included: ka,
  excluded: za,
  sample_age: Sa,
  electricity_zephyr: Aa,
  active_control_notice: Ea,
  display_floor: Ca,
  all_floors: Na,
  source_confidence: Ma,
  manual_until: Pa,
  next_target: ja,
  preheat_lead: Da,
  response_model: Ta,
  drying_model: Oa,
  completed_episodes: Va,
  learned_tail: Ra,
  forecast_validation: Ua,
  band_coverage: Ha,
  control_owner: Ia,
  reviewed: Za,
  not_reviewed: Ba,
  uncertain_targets: Wa,
  resume_program: La,
  source_overview: qa,
  spread: Ga,
  practice: Fa,
  practice_help: Ya,
  practice_sent: Ja,
  practice_accepted: Ka,
  practice_skipped: Xa,
  practice_expired: Qa,
  not_tested: ec,
  phone_delivery_meaning: tc,
  action_verification: sc,
  status: nc,
  no_physical_actions: ic,
  shower_history: oc,
  peak: rc,
  drying_time: ac,
  reference_comparison: cc,
  reference_help: lc,
  qualified_days: dc,
  reference_difference: hc,
  reference_before: uc,
  reference_band: pc,
  walk_forward: mc,
  days: gc,
  day: $c,
  data_coverage: _c,
  meter_coverage: fc,
  weather_coverage: vc,
  context_coverage: bc,
  complete: wc,
  partial: yc,
  stage_power: xc,
  planning_and_ownership: kc,
  zone_calendar: zc,
  calendar_policy: Sc,
  planned_return: Ac,
  return_target: Ec,
  external_controller: Cc,
  ownership_reviewed: Nc,
  calendar_help: Mc,
  ownership_help: Pc,
  weekly_schedule: jc,
  add_schedule: Dc,
  from: Tc,
  until: Oc,
  mon: Vc,
  tue: Rc,
  wed: Uc,
  thu: Hc,
  fri: Ic,
  sat: Zc,
  sun: Bc,
  setup_wizard: Wc,
  all_settings: Lc,
  wizard_sources: qc,
  wizard_zones: Gc,
  wizard_owners: Fc,
  wizard_check: Yc,
  wizard_review: Jc,
  wizard_unsaved: Kc,
  discovered_rooms: Xc,
  no_candidates: Qc,
  previous: el,
  next: tl,
  items: sl,
  settings_impact: nl,
  preview_changes: il,
  no_changes: ol,
  maintenance: rl,
  no_maintenance: al,
  direct_thermostat: cl,
  direct_thermostat_help: ll,
  manual_temperature: dl,
  set_existing_thermostat: hl,
  water_consumption: ul,
  household_water_help: pl,
  water_today: ml,
  water_flow: gl,
  shower_status: $l,
  shower_detection: _l,
  groups: fl
}, ge = { nl: vl, en: ro };
function I(r) {
  return r?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function Z(r, e, t = {}) {
  const s = (i) => {
    let c = i;
    for (const u of e.split(".")) {
      if (c === null || typeof c != "object") return;
      c = c[u];
    }
    return typeof c == "string" ? c : void 0;
  };
  return (s(ge[r]) ?? s(ge.en) ?? e).replace(
    /\{(\w+)\}/g,
    (i, c) => c in t ? String(t[c]) : i
  );
}
function bl(r, e) {
  let t = r.trim().replace(/\s/g, "");
  if (!t || ((new Intl.NumberFormat(e).format(1.5).includes(",") ? "," : ".") === "," ? t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : t = t.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(t))) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}
function $e(r, e) {
  if (!r || !/(Z|[+-]\d{2}:\d{2})$/.test(r)) return r;
  const t = new Date(r);
  if (!Number.isFinite(t.getTime())) return "";
  const s = Object.fromEntries(new Intl.DateTimeFormat("sv-SE", {
    timeZone: e,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(t).map((n) => [n.type, n.value]));
  return `${s.year}-${s.month}-${s.day}T${s.hour}:${s.minute}`;
}
function F(r, e, t, s, n, i = 900) {
  const c = [];
  let u = [], d = null;
  for (const h of r)
    h.at < e || h.at > t || ((h.value === null || !Number.isFinite(h.value) || d !== null && h.at - d > 7200) && (u.length && c.push(u.join(" ")), u = []), h.value !== null && Number.isFinite(h.value) && u.push(`${((h.at - e) / (t - e) * i).toFixed(2)},${(180 - (h.value - s) / (n - s || 1) * 160).toFixed(2)}`), d = h.at);
  return u.length && c.push(u.join(" ")), c;
}
class wl extends z {
  constructor() {
    super(...arguments), this.history = [], this.forecast = [], this.zone = "", this.hours = 24, this.now = Date.now() / 1e3, this.metric = "temperature", this.locale = "en", this.timezone = "UTC", this.hover = "", this.plotWidth = 900;
  }
  static {
    this.properties = { history: { attribute: !1 }, forecast: { attribute: !1 }, zone: {}, hours: { type: Number }, now: { type: Number }, metric: {}, locale: {}, timezone: {}, hover: { state: !0 }, plotWidth: { state: !0 } };
  }
  firstUpdated() {
    this.resize = new ResizeObserver(() => {
      this.plotWidth = Math.max(220, this.clientWidth - 72);
    }), this.resize.observe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resize?.disconnect();
  }
  static {
    this.styles = Q`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--accent,#c35b21);stroke-width:2.5;fill:none}.predicted{stroke:var(--accent,#c35b21);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:#788a89;stroke-dasharray:3 5;fill:none}.band{fill:var(--accent,#c35b21);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:#2082ad;opacity:.10}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
  }
  render() {
    const e = this.plotWidth, t = this.history.filter((a) => a.zone === this.zone), s = this.forecast, n = this.metric === "water_flow" ? this.now : this.now + this.hours * 3600 / 2, i = n - this.hours * 3600, c = t.map((a) => ({ at: a.at, value: this.metric === "temperature" ? a.temperature ?? null : this.metric === "water_flow" ? a.water_flow ?? null : a.humidity ?? null })), u = s.map((a) => ({ at: Date.parse(a.at) / 1e3, value: (this.metric === "temperature" ? a.temperature : a.humidity) ?? null })), d = [...c, ...u, ...s.flatMap((a) => [{ at: Date.parse(a.at) / 1e3, value: a.low }, { at: Date.parse(a.at) / 1e3, value: a.high }])].filter((a) => a.at >= i && a.at <= n).flatMap((a) => a.value === null ? [] : [a.value]), h = d.length ? Math.floor(Math.min(...d) - 2) : 0, m = d.length ? Math.ceil(Math.max(...d) + 2) : 100, p = F(c, i, n, h, m, e), $ = F(u, i, n, h, m, e), _ = F(t.map((a) => ({ at: a.at, value: this.metric === "temperature" ? a.desired : this.metric === "water_flow" ? null : a.humidity_target ?? null })), i, n, h, m, e), y = s.filter((a) => Date.parse(a.at) / 1e3 >= i && Date.parse(a.at) / 1e3 <= n), ne = y.map((a) => ({ at: Date.parse(a.at) / 1e3, value: a.high })).concat([...y].reverse().map((a) => ({ at: Date.parse(a.at) / 1e3, value: a.low }))).map((a) => `${(a.at - i) / (n - i) * e},${180 - (a.value - h) / (m - h || 1) * 160}`).join(" "), U = [];
    for (let a = 0; a < t.length; a++) {
      const f = t[a], A = Math.min(n, f.at + 180, t[a + 1]?.at ?? this.now);
      if (A <= i || f.at > n) continue;
      const b = U.at(-1), E = f.shower_status ?? null;
      b && b.shower === f.shower && b.status === E && f.at - b.end <= 300 ? b.end = A : U.push({ at: Math.max(i, f.at), end: A, shower: f.shower, status: E });
    }
    const P = (a) => new Date(a * 1e3).toLocaleString(this.locale, { timeZone: this.timezone, weekday: "short", hour: "2-digit", minute: "2-digit" });
    return o`<svg viewBox=${`-42 0 ${e + 80} 285`} role="img" aria-label=${this.metric} @pointermove=${(a) => {
      const f = a.currentTarget.getBoundingClientRect(), A = i + (a.clientX - f.left) / f.width * (n - i), b = [...c, ...u].filter((E) => E.value !== null).sort((E, ze) => Math.abs(E.at - A) - Math.abs(ze.at - A))[0];
      this.hover = b ? `${P(b.at)} · ${b.value?.toFixed(1)} ${this.metric === "temperature" ? "°C" : this.metric === "water_flow" ? "L/min" : "%"}` : "";
    }}>
   ${[0, 1, 2, 3, 4].map((a) => v`<line x1="0" x2=${e} y1=${20 + a * 40} y2=${20 + a * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24 + a * 40}>${(m - (m - h) * a / 4).toFixed(0)}</text>`)}
   ${t.filter((a) => a.at >= i && a.at <= n && (a.shower || a.heating || a.presence === !1)).map((a) => v`<rect class="event" x=${(a.at - i) / (n - i) * e} y="20" width=${Math.max(1, 60 / (n - i) * e)} height="160"><title>${a.shower ? "Shower" : a.heating ? "Heating" : "Away"} · ${P(a.at)}</title></rect>`)}
   ${ne ? v`<polygon class="band" points=${ne}/>` : ""}
   ${_.map((a) => v`<polyline class="target" points=${a}/>`)}${p.map((a) => v`<polyline class="measured" points=${a}/>`)}${$.map((a) => v`<polyline class="predicted" points=${a}/>`)}
   <line class="now" x1=${(this.now - i) / (n - i) * e} x2=${(this.now - i) / (n - i) * e} y1="16" y2="185"/>
   ${(e < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((a) => v`<text class="axis" x=${a * e / 4} y="207" text-anchor=${a === 0 ? "start" : a === 4 ? "end" : "middle"}>${P(i + (n - i) * a / 4)}</text>`)}
   <text class="axis" x="-38" y="239">${this.locale.startsWith("nl") ? "Douche" : "Shower"}</text>
   ${U.map((a) => v`<rect x=${(a.at - i) / (n - i) * e} y="226" width=${Math.max(1, (a.end - a.at) / (n - i) * e)} height="16" fill=${a.shower === !0 ? "#2082ad" : a.shower === !1 ? "#88918d" : "#ce9e30"} opacity=".55"><title>${this.locale.startsWith("nl") ? "Douche-detectie" : "Shower detection"}: ${a.shower === null ? "?" : a.shower ? "on" : "off"} · ${P(a.at)}</title></rect>`)}
   <text class="axis" x="-38" y="263">${this.locale.startsWith("nl"), "Status"}</text>
   ${U.map((a) => v`<rect x=${(a.at - i) / (n - i) * e} y="250" width=${Math.max(1, (a.end - a.at) / (n - i) * e)} height="16" fill="#2082ad" opacity=${a.status ? ".15" : ".04"}><title>${a.status ?? (this.locale.startsWith("nl") ? "Onbekend" : "Unknown")} · ${P(a.at)}</title></rect>${(a.end - a.at) / (n - i) * e > 85 ? v`<text class="axis" x=${(a.at - i) / (n - i) * e + 3} y="262">${a.status ?? "?"}</text>` : ""}`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
  }
}
customElements.get("aeris-timeline") || customElements.define("aeris-timeline", wl);
const g = "aeris", _e = g;
function Y(r, e, t) {
  const s = URL.createObjectURL(new Blob([e], { type: t })), n = document.createElement("a");
  n.href = s, n.download = r, n.click(), setTimeout(() => URL.revokeObjectURL(s), 2e3);
}
class yl extends z {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "plan", this.entry = "", this.error = "", this.draft = {}, this.query = "", this.hours = 2, this.notice = "", this.busy = !1, this.selectedControl = "shadow", this.floorFilter = "", this.wizardStep = -1, this.controlEdited = !1, this.fetching = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, narrow: { type: Boolean }, panel: { attribute: !1 }, data: { state: !0 }, view: { state: !0 }, entry: { state: !0 }, error: { state: !0 }, settingsView: { state: !0 }, draft: { state: !0 }, query: { state: !0 }, hours: { state: !0 }, notice: { state: !0 }, busy: { state: !0 }, selectedControl: { state: !0 }, floorFilter: { state: !0 }, wizardStep: { state: !0 }, impact: { state: !0 }, setupView: { state: !0 } };
  }
  get lang() {
    return I(this.hass?.language);
  }
  tr(e) {
    return Z(this.lang, e);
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
    return this.hass.callWS({ type: g + "/" + e, ...this.entry ? { entry_id: this.entry } : {}, ...t });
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
      const s = await this.ws("mutate", { action: e, data: t });
      e === "control" && (this.controlEdited = !1), this.notice = s.blocked ? this.reason(s.blocked) : this.tr("saved"), await this.load(), this.view === "settings" && await this.loadSettings();
    } catch (s) {
      this.error = String(s.message ?? s);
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
  updateZone(e, t, s) {
    this.change("zones", this.zones().map((n, i) => i === e ? { ...n, [t]: s } : n));
  }
  static {
    this.styles = [Ge, Q`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#2475bb;--tint:#eaf3ff}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `];
  }
  render() {
    const e = this.data;
    return o`<main><header><div><div class="eyebrow">INTELLIGENT VENTILATION</div><h1>${g.toUpperCase()}</h1><span class="muted">${this.tr("beta")} · ${e?.version ?? ""}</span>${this.versionCheck()}</div><div class="actions"><span class="badge">${e?.armed ? this.reason(e.mode) : this.tr("shadow")}</span><button aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button></div></header>
  <nav aria-label="Navigation">${["plan", "control", "savings", "settings", "diagnostics"].map((t) => o`<button class=${this.view === t ? "active" : ""} aria-current=${this.view === t ? "page" : l} @click=${() => this.view = t}>${t === "control" ? this.lang === "nl" ? "Ventilatie" : "Ventilation" : this.tr(t)}</button>`)}</nav>
  ${this.error ? o`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : l}${this.notice ? o`<p class="banner" role="status">${this.notice}</p>` : l}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "savings" ? this.savings(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : o`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${g.toUpperCase()} · ${e?.armed ? this.reason(e.mode) : this.tr("safe")} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
  }
  metric(e, t, s = "") {
    return o`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, s)}</div></div>`;
  }
  waterView(e) {
    return o`<section class="card"><h2>${this.tr("water_consumption")}</h2><p class="muted">${this.tr("household_water_help")}</p><div class="grid">${this.metric(this.tr("water_today"), e.water?.today_source === "existing_daily_counter" ? e.water.today_liters : e.water?.observed_liters, "L")}${this.metric(this.tr("water_flow"), e.water?.flow_l_min, "L/min")}</div><p>${this.tr("shower_status")}: ${e.water?.status ?? this.tr("unknown")} · ${this.tr("shower_detection")}: ${this.bool(e.shower)}</p>${e.zones[0] ? o`<aeris-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${[]} .zone=${e.zones[0].id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"water_flow"} .locale=${this.lang}></aeris-timeline>` : l}</section>`;
  }
  zoneInsights(e) {
    const t = Object.values(e.samples ?? {}).filter((n) => n.sources.length), s = t.length ? Math.min(...t.map((n) => n.confidence ?? 0)) : null;
    return o`
 <div class="row"><span class="pill">${this.tr("source_confidence")}: ${this.num(s === null ? null : s * 100, "%")}</span>${e.manual_hold ? o`<span class="pill">${this.tr("manual_until")}: ${this.clock(e.manual_hold.until * 1e3)}</span>` : l}</div>
 ${e.planning?.next ? o`<p class="muted">${this.tr("next_target")}: ${this.clock(e.planning.next.at)} · ${this.num(e.planning.next.target, "%")}${e.planning.lead_minutes !== null && e.planning.lead_minutes !== void 0 ? o` · ${this.tr("preheat_lead")}: ${this.num(e.planning.lead_minutes, "min")}` : l}</p>` : l}
 ${e.environment_model ? o`<p class="muted">${this.tr("response_model")}: ${this.reason(e.environment_model.reason)} · ${e.environment_model.samples ?? 0} ${this.tr("samples")}${e.environment_model.features?.length ? o` · ${e.environment_model.features.map((n) => this.reason(n)).join(", ")}` : l}</p>` : l}
 ${e.drying_model ? o`<p class="muted">${this.tr("drying_model")}: ${this.reason(e.drying_model.model?.reason ?? "learning")} · ${e.drying_model.completed_samples ?? 0} ${this.tr("completed_episodes")}${e.drying_model.learned_minutes !== null && e.drying_model.learned_minutes !== void 0 ? o` · ${this.tr("learned_tail")}: ${this.num(e.drying_model.learned_minutes, "min")}` : l}</p>` : l}
 ${e.forecast_validation ? o`<p class="muted">${this.tr("forecast_validation")}: ${e.forecast_validation.samples} ${this.tr("samples")} · MAE ${this.num(e.forecast_validation.mae, e.forecast_validation.unit)} · ${this.tr("band_coverage")}: ${this.num(e.forecast_validation.band_coverage === null ? null : e.forecast_validation.band_coverage * 100, "%")}</p>` : l}
 ${e.owners ? o`<p class="muted">${this.tr("control_owner")}: ${e.owners.owners.map((n) => this.entityName(n)).join(", ") || this.reason(e.owners.external)} · ${this.tr(e.owners.reviewed ? "reviewed" : "not_reviewed")}${e.owners.uncertain.length ? o` · ${this.tr("uncertain_targets")}: ${e.owners.uncertain.map((n) => this.entityName(n)).join(", ")}` : l}</p>` : l}
 ${e.manual_hold && this.hass?.user?.is_admin ? o`<button ?disabled=${this.busy} @click=${() => this.mutate("resume_zone", { zone: e.id })}>${this.tr("resume_program")}</button>` : l}`;
  }
  clock(e) {
    return new Date(e).toLocaleString(this.lang, { timeZone: this.data?.timezone ?? this.settingsView?.timezone ?? "UTC" });
  }
  overview(e) {
    return o`<section class="card"><h2>${this.tr("source_overview")}</h2><div class="zone-fields">${this.visibleZones(e).map((t) => o`<div><h3>${t.name || t.id}</h3><span>${t.floor ? this.tr(t.floor) : this.tr("unassigned")}</span>${Object.entries(t.samples ?? {}).filter(([, s]) => s.sources.length).map(([s, n]) => o`<p class="muted">${this.tr(s)}: ${n.valid_sources}/${n.sources.length} · ${this.num(n.spread, s === "temperature" ? "°C" : s === "co2" ? "ppm" : s === "voc" ? "µg/m³" : "%")} ${this.tr("spread")}</p>`)}</div>`)}</div></section>`;
  }
  practiceView(e) {
    return o`<section class="card"><h2>${this.tr("practice")}</h2><p>${this.tr("practice_help")}</p><div class="zone-fields">${["sent", "accepted", "skipped", "expired"].map((t) => {
      const s = e.practice?.[t];
      return o`<div class="stat"><span>${this.tr("practice_" + t)}</span><strong>${s?.verified ? this.clock(s.at) + (s.via ? " · " + this.reason(s.via) : "") : this.tr("not_tested")}</strong></div>`;
    })}</div><p class="muted">${this.tr("phone_delivery_meaning")}</p></section>`;
  }
  auditView(e) {
    return o`${this.practiceView(e)}<section class="card"><h2>${this.tr("action_verification")}</h2>${e.action_audit?.length ? o`<div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("desired")}</th><th>${this.tr("actual")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${[...e.action_audit].reverse().map((t) => o`<tr><td>${this.clock(t.sent_at * 1e3)}</td><td>${e.zones.find((s) => s.id === t.zone)?.name ?? t.zone}</td><td>${this.num(t.requested)}</td><td>${this.num(t.actual)}</td><td>${this.reason(t.status)}</td></tr>`)}</tbody></table></div>` : o`<p>${this.tr("no_physical_actions")}</p>`}</section>${e.shower_history?.length ? o`<section class="card"><h2>${this.tr("shower_history")}</h2>${[...e.shower_history].reverse().slice(0, 10).map((t) => o`<p>${e.zones.find((s) => s.id === t.zone)?.name ?? t.zone} · ${this.clock(t.started * 1e3)} · ${this.tr("peak")}: ${this.num(t.peak, "%")} · ${this.tr("drying_time")}: ${this.num(t.dry_minutes, "min")} · ${this.reason(t.origin)} · ${this.reason(t.reason ?? "learning")}</p>`)}</section>` : l}`;
  }
  maintenanceView(e) {
    return o`<section class="card"><h2>${this.tr("maintenance")}</h2>${e.maintenance?.length ? e.maintenance.map((t) => o`<p class="banner">${this.reason(t.code)} · ${t.entity ? this.entityName(t.entity) : e.zones.find((s) => s.id === t.zone)?.name ?? ""}${t.minutes !== void 0 ? o` · ${this.num(t.minutes, "min")}` : l}</p>`) : o`<p class="good">${this.tr("no_maintenance")}</p>`}</section>`;
  }
  referenceView(e) {
    const t = e.reference;
    return o`<section class="card"><h2>${this.tr("reference_comparison")}</h2><p>${this.tr("reference_help")}</p><p>${this.reason(t?.reason ?? "learning")} · ${t?.qualified_days ?? 0}/${t?.required_days ?? 15} ${this.tr("qualified_days")}</p>${t?.comparison ? o`<div class="grid">${this.metric(this.tr("observed"), t.comparison.observed, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference"), t.comparison.reference, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference_difference"), t.comparison.difference, t.comparison.unit ?? "m³")}</div><p class="muted">${t.comparison.day} · ${this.tr("reference_before")}: ${t.comparison.reference_before} · ${this.tr("reference_band")}: ${this.num(t.comparison.low)}–${this.num(t.comparison.high, t.comparison.unit ?? "m³")}</p>` : l}${t?.backtest ? o`<p class="muted">${this.tr("walk_forward")}: ${t.backtest.days} ${this.tr("days")} · MAE ${this.num(t.backtest.mae, "m³")}</p>` : l}
 ${e.daily_coverage?.length ? o`<h3>${this.tr("data_coverage")}</h3><div class="table-scroll"><table><thead><tr><th>${this.tr("day")}</th><th>${this.tr("meter_coverage")}</th><th>${this.tr("weather_coverage")}</th><th>${this.tr("context_coverage")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${e.daily_coverage.map((s) => o`<tr><td>${s.day}</td><td>${this.num(s.meter_coverage * 100, "%")}</td><td>${this.num(s.weather_coverage * 100, "%")}</td><td>${this.num(s.context_coverage * 100, "%")}</td><td>${this.tr(s.complete ? "complete" : "partial")}</td></tr>`)}</tbody></table></div>` : l}
 ${e.stage_models && Object.keys(e.stage_models).length ? o`<h3>${this.tr("stage_power")}</h3>${Object.entries(e.stage_models).map(([s, n]) => o`<p>${s}% · ${this.num(n.watts, "W")} · ${this.num(n.covered_minutes, "min")} · ${this.tr(n.ready ? "ready" : "not_ready")}</p>`)}` : l}</section>`;
  }
  advancedZone(e, t) {
    const s = e.schedule ?? [];
    return o`<details class="advanced-zone"><summary>${this.tr("planning_and_ownership")}</summary><div class="zone-fields">
 <label>${this.tr("zone_calendar")}${this.entityPicker(e.calendar, ["calendar"], (n) => this.updateZone(t, "calendar", n))}</label>
 <label>${this.tr("calendar_policy")}<select @change=${(n) => this.updateZone(t, "calendar_policy", n.target.value)}>${["observe", "away", "comfort"].map((n) => o`<option value=${n} .selected=${(e.calendar_policy ?? "observe") === n}>${this.reason(n)}</option>`)}</select></label>
 <label>${this.tr("planned_return")}<input type="datetime-local" .value=${$e(String(e.planned_return ?? ""), this.settingsView?.timezone ?? "UTC")} @change=${(n) => this.updateZone(t, "planned_return", n.target.value)}></label>
 <label>${this.tr("return_target")}<input type="number" min="5" max=${100} step="0.5" .value=${String(e.return_target ?? 25)} @change=${(n) => this.updateZone(t, "return_target", Number(n.target.value))}></label>
 ${e.actuator ? o`<label>${this.tr("external_controller")}<select @change=${(n) => this.updateZone(t, "external_controller", n.target.value)}>${["unknown", "none", "node_red", "other"].map((n) => o`<option value=${n} .selected=${(e.external_controller ?? "unknown") === n}>${this.reason(n)}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(n) => this.updateZone(t, "ownership_reviewed", n.target.checked)}> ${this.tr("ownership_reviewed")}</label>` : l}
 </div><p class="muted">${this.tr("calendar_help")} ${this.tr("ownership_help")}</p><h3>${this.tr("weekly_schedule")}</h3>
 ${s.map((n, i) => o`<div class="schedule-row"><div class="actions">${["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((c, u) => o`<label><input type="checkbox" .checked=${n.days.includes(u)} @change=${(d) => this.updateZone(t, "schedule", s.map((h, m) => m === i ? { ...h, days: d.target.checked ? [...h.days, u].sort() : h.days.filter((p) => p !== u) } : h))}>${this.tr(c)}</label>`)}</div><div class="zone-fields"><label>${this.tr("from")}<input type="time" .value=${n.start} @change=${(c) => this.updateSchedule(t, i, "start", c.target.value)}></label><label>${this.tr("until")}<input type="time" .value=${n.end} @change=${(c) => this.updateSchedule(t, i, "end", c.target.value)}></label><label>${this.tr("desired")}<input type="number" min="5" max=${100} step="0.5" .value=${String(n.target)} @change=${(c) => this.updateSchedule(t, i, "target", Number(c.target.value))}></label></div><button @click=${() => this.updateZone(t, "schedule", s.filter((c, u) => u !== i))}>${this.tr("remove")}</button></div>`)}
 <button @click=${() => this.updateZone(t, "schedule", [...s, { days: [0, 1, 2, 3, 4], start: "06:30", end: "21:00", target: 25 }])}>${this.tr("add_schedule")}</button></details>`;
  }
  updateSchedule(e, t, s, n) {
    const i = this.zones()[e].schedule ?? [];
    this.updateZone(e, "schedule", i.map((c, u) => u === t ? { ...c, [s]: n } : c));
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
    return o`<section class="card"><div class="row"><h2>${this.tr("setup_wizard")}</h2><button @click=${() => this.wizardStep = -1}>${this.tr("all_settings")}</button></div><div class="actions">${["wizard_sources", "wizard_zones", "wizard_owners", "wizard_check", "wizard_review"].map((e, t) => o`<button class=${this.wizardStep === t ? "primary" : ""} @click=${() => {
      this.wizardStep = t, t === 4 && this.previewSettings();
    }}>${t + 1}. ${this.tr(e)}</button>`)}</div><p>${this.tr("wizard_unsaved")}</p>
 ${this.wizardStep === 1 ? o`<h3>${this.tr("discovered_rooms")}</h3>${this.setupView?.candidates?.map((e) => o`<div class="stat"><span>${e.name} · ${e.temperature_sources.length} ${this.tr("temperature")} · ${e.humidity_sources.length} ${this.tr("humidity")}</span><button ?disabled=${this.zones().some((t) => t.id === e.id)} @click=${() => this.change("zones", [...this.zones(), { id: e.id, name: e.name, area: e.area, temperature_sources: e.temperature_sources, humidity_sources: e.humidity_sources, co2_sources: e.co2_sources, voc_sources: e.voc_sources, actuator: e.actuators.length === 1 ? e.actuators[0] : "", control_enabled: !1, external_controller: "unknown", ownership_reviewed: !1 }])}>${this.tr("add")}</button></div>`) ?? this.tr("no_candidates")}` : l}
 ${this.wizardStep === 3 && this.data ? this.overview(this.data) : l}${this.wizardStep === 4 ? this.impactView() : l}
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
    return e ? o`<section class="card"><h2>${this.tr("settings_impact")}</h2><p>${e.effects.map((t) => this.reason(t)).join(" · ")}</p>${e.changes.map((t) => o`<p><b>${this.settingsView?.fields.find((s) => s.key === t.key)?.label[this.lang] ?? t.key}</b>: ${this.settingValue(t.before)} → ${this.settingValue(t.after)}</p>`)}${e.changes.length ? l : o`<p>${this.tr("no_changes")}</p>`}</section>` : l;
  }
  visibleZones(e) {
    return e.zones.filter((t) => !this.floorFilter || t.floor === this.floorFilter);
  }
  floorChoice() {
    return o`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((e) => o`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
  }
  plan(e) {
    return o`${this.floorChoice()}${this.overview(e)}${this.waterView(e)}<div class="grid">${this.metric(this.tr("outside"), e.outside, "°C")}${this.metric(this.tr("price"), e.price, "€/kWh")}${this.metric(this.tr("presence"), e.presence)}${this.metric(this.tr("shower"), e.shower)}${l}</div>
  <div class="row"><h2>${this.tr("table")}</h2><div class="actions">${[2, 6, 24].map((t) => o`<button class=${t === this.hours ? "primary" : ""} @click=${() => this.hours = t}>${t} h</button>`)}</div></div>
  ${e.zones.length ? this.visibleZones(e).map((t) => o`<article class="card"><div class="row"><div><h2>${t.name || t.id}</h2>${t.floor ? o`<span class="muted">${this.tr(t.floor)}</span>` : l}<div class="muted">${this.num(t.temperature, "°C")} · ${this.num(t.humidity, "%")} · ${this.num(t.co2, "ppm")}</div></div><span class="pill">${this.reason(t.decision.reason)}</span></div>
   <aeris-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${t.forecast} .zone=${t.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"humidity"} .locale=${this.lang}></aeris-timeline>
   <div class="legend"><span><i class="line"></i>${this.tr("observed")}</span><span><i class="line dash"></i>${this.tr("predicted")}</span><span>${this.tr("desired")}: ${this.num(t.decision.desired, "%")}</span></div>
   <p class="muted">${t.forecast.length ? this.tr("forecast_disclaimer") : this.tr("forecast_missing")}</p>${this.zoneInsights(t)}</article>`) : o`<p class="card empty">${this.tr("empty")}</p>`}
   ${e.tariffs.filter((t) => Date.parse(t.start) <= Date.parse(e.at) && Date.parse(t.end) > Date.parse(e.at)).map((t) => o`<p class="muted">${this.tr("tariff_period")}: ${new Date(t.start).toLocaleString(this.lang)} → ${new Date(t.end).toLocaleString(this.lang)}</p>`)}`;
  }
  control(e) {
    return o`${this.authority(e)}${this.floorChoice()}${this.waterView(e)}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.tr("mode_notice")} ${this.tr("manual")}</p>${this.visibleZones(e).map((t) => o`<section class="card"><div class="row"><h2>${t.name || t.id}</h2>${t.floor ? o`<span class="muted">${this.tr(t.floor)}</span>` : l}<span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "%")}${this.metric(this.tr("desired"), t.decision.desired, "%")}</div><p>${this.reason(t.decision.reason)}</p>${this.sourceSummary(t)}${this.zoneInsights(t)}${this.hass?.user?.is_admin ? o`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: t.id })}>${this.tr("test_notification")}</button>` : l}
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? o`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : l}
  ${t.rates ? Object.entries(t.rates).map(([s, n]) => o`<p class="muted">${this.tr("model")} · ${s}: ${this.num(n.value, "°C/h")} · ${n.samples} ${this.tr("samples")} · ${this.tr(n.ready ? "ready" : "not_ready")}</p>`) : l}
  ${this.hass?.user?.is_admin ? o`<form class="control-row" @submit=${(s) => {
      s.preventDefault();
      const n = new FormData(s.target);
      this.mutate("override", { zone: t.id, value: Number(n.get("value")), minutes: Number(n.get("minutes")) });
    }}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${10} max=${100} .value=${String(t.decision.desired ?? 30)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : l}</section>`)}${this.auditView(e)}`;
  }
  savings(e) {
    return o`<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "kWh")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div>${this.referenceView(e)}<section class="card"><p>${this.tr("coverage")}</p><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "csv" });
        Y(_e + "-intervals.csv", t.csv, "text/csv");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("csv")}</button></section>`;
  }
  entityPicker(e, t, s, n = !1, i) {
    return o`<ha-selector .hass=${this.hass} .selector=${{ entity: { domain: t, ...i ? { device_class: i } : {}, multiple: n } }} .value=${e ?? (n ? [] : "")} @value-changed=${(c) => {
      c.stopPropagation(), s(c.detail.value ?? (n ? [] : ""));
    }}></ha-selector>`;
  }
  field(e) {
    const t = this.draft[e.key], s = e.label[this.lang], n = e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (i) => this.change(e.key, i)) : e.key === "notification_service" ? o`<select aria-label=${s} .value=${String(t ?? "")} @change=${(i) => this.change(e.key, i.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((i) => o`<option value=${i} .selected=${t === i}>${i.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? o`<input type="checkbox" aria-label=${s} .checked=${!!t} @change=${(i) => this.change(e.key, i.target.checked)}>` : e.kind === "select" ? o`<select aria-label=${s} .value=${String(t ?? "")} @change=${(i) => this.change(e.key, i.target.value)}>${e.options?.map((i) => o`<option value=${i} .selected=${t === i}>${this.reason(i)}</option>`)}</select>` : o`<div><input aria-label=${s} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : l} min=${e.minimum ?? l} max=${e.maximum ?? l} .value=${e.kind === "datetime" ? $e(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(i) => {
      const c = i.target.value;
      this.change(e.key, e.kind === "number" ? bl(c, this.lang) : c);
    }}>${e.kind === "datetime" ? o`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : l}</div>`;
    return o`<div class="field"><label>${s}<div class="muted">${e.unit ?? ""}</div></label>${n}<details><summary aria-label=${this.tr("help")}>i</summary><p>${e.help[this.lang]}<br>${this.tr("recommended")}: ${String(e.default)} ${e.unit ?? ""}${e.minimum !== void 0 ? o`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}` : l}</p></details></div>`;
  }
  zoneEditor(e, t) {
    return o`<div class="zone-editor"><div class="row"><h3>${String(e.name || e.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((s, n) => n !== t).map((s) => ({ ...s, control_zones: (s.control_zones ?? []).filter((n) => n !== e.id) })))}>${this.tr("remove")}</button></div><div class="zone-fields">
  <label>${this.tr("name")}<input .value=${String(e.name ?? "")} @change=${(s) => this.updateZone(t, "name", s.target.value)}></label>
  <label>${this.tr("floor")}<select .value=${String(e.floor ?? "")} @change=${(s) => this.updateZone(t, "floor", s.target.value)}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((s) => o`<option value=${s} .selected=${(e.floor ?? "") === s}>${this.tr(s || "unassigned")}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${e.control_enabled !== !1} @change=${(s) => this.updateZone(t, "control_enabled", s.target.checked)}> ${this.tr("control_enabled")}</label>
  ${["temperature", "humidity", "co2", "voc"].map((s) => o`<label>${this.tr(s)}${this.entityPicker(e[s + "_sources"] ?? (e[s] ? [e[s]] : []), ["sensor"], (n) => {
      this.updateZone(t, s + "_sources", n), this.updateZone(t, s, "");
    }, !0, s === "voc" ? void 0 : s === "co2" ? "carbon_dioxide" : s)}</label>`)}
  <label>${this.tr("aggregation")}<select .value=${String(e.aggregation ?? "mean")} @change=${(s) => this.updateZone(t, "aggregation", s.target.value)}>${["mean", "median"].map((s) => o`<option value=${s} .selected=${(e.aggregation ?? "mean") === s}>${this.tr(s)}</option>`)}</select></label>
  <label>${this.tr("minimum_sources")}<input type="number" min="1" max="20" .value=${String(e.minimum_sources ?? 1)} @change=${(s) => this.updateZone(t, "minimum_sources", Number(s.target.value))}></label>
  <label>${this.tr("actuator")}${this.entityPicker(e.actuator, ["fan", "select", "number"], (s) => this.updateZone(t, "actuator", s))}</label>
  <label>${this.tr("window")}${this.entityPicker(e.window, ["binary_sensor", "input_boolean"], (s) => this.updateZone(t, "window", s))}</label>
  ${e.actuator ? o`<label>${this.tr("control_zones")}<select multiple .value=${""} @change=${(s) => this.updateZone(t, "control_zones", Array.from(s.target.selectedOptions).map((n) => n.value))}>${this.zones().map((s) => o`<option value=${String(s.id)} .selected=${(e.control_zones ?? []).includes(String(s.id))}>${String(s.name || s.id)}</option>`)}</select><small>${this.tr("all_when_empty")}</small></label>` : l}
  ${["select_options", "number_min", "number_max"].map((s) => o`<label>${this.tr(s)}<input .value=${Array.isArray(e[s]) ? e[s].join(", ") : String(e[s] ?? (s === "number_min" ? 0 : s === "number_max" ? 100 : ""))} @change=${(n) => {
      const i = n.target.value;
      this.updateZone(t, s, s === "select_options" ? i.split(",").map((c) => c.trim()).filter(Boolean) : Number(i));
    }}></label>`)}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set(["temperature", "humidity", "co2", "voc"].flatMap((s) => e[s + "_sources"] ?? (e[s] ? [e[s]] : [])))].map((s) => o`<label>${this.entityName(s)}<small class="muted">${s}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[s] ?? this.draft.stale_seconds ?? 900)} @change=${(n) => this.updateZone(t, "source_max_age", { ...e.source_max_age ?? {}, [s]: Number(n.target.value) })}></label>`)}</div></details>${this.advancedZone(e, t)}</div>`;
  }
  entityName(e) {
    return String(this.hass?.states[e]?.attributes.friendly_name ?? e);
  }
  versionCheck() {
    const e = this.hass?.states["update." + _e], t = e?.attributes;
    return o`<p class="muted">${this.tr("installed")}: ${this.data?.version ?? "—"} · ${t ? o`${this.tr("latest")}: ${String(t.latest_version ?? "—")} · ${this.tr(e?.state === "on" ? "update_available" : "up_to_date")}` : this.tr("version_unavailable")} <a href="/config/marketplace">Marketplace</a>${typeof t?.release_url == "string" && t.release_url.startsWith("https://github.com/remb0/") ? o` · <a href=${t.release_url} target="_blank" rel="noopener">${this.tr("release_notes")}</a>` : l}</p>`;
  }
  authority(e) {
    return o`<section class="card"><h2>${this.tr("armed")}</h2><p class="muted">${this.tr("authority_help")}</p>${this.hass?.user?.is_admin ? o`<div class="control-row"><label>${this.tr("armed")}<select .value=${this.selectedControl} @change=${(t) => {
      this.selectedControl = t.target.value, this.controlEdited = !0;
    }}>${["shadow", "without_notifications", "with_notifications"].map((t) => o`<option value=${t} .selected=${this.selectedControl === t}>${this.tr("authority_" + t)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${() => this.mutate("control", { control: this.selectedControl })}>${this.tr("apply")}</button></div>` : l}<p>${this.tr("active_authority")}: ${this.tr("authority_" + (e.control ?? "shadow"))}</p></section>
  ${(e.proposals ?? []).map((t) => o`<section class="card"><h3>${t.simulation ? this.tr("simulation") : this.tr("proposal")} · ${t.name}</h3><p>${this.num(t.value, "%")} · ${this.tr("expires")}: ${new Date(t.expires * 1e3).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin ? o`<div class="actions"><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "accept" })}>${this.tr(t.simulation ? "simulate" : "execute")}</button><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "skip" })}>${this.tr("skip")}</button></div>` : l}</section>`)}`;
  }
  sourceSummary(e) {
    return o`${Object.entries(e.samples ?? {}).filter(([, t]) => t.sources.length).map(([t, s]) => o`<details class="source-summary"><summary>${this.tr(t)} · ${s.valid_sources}/${s.sources.length} · ${this.tr("minimum_sources")}: ${s.required_sources} · ${this.tr("source_confidence")}: ${this.num((s.confidence ?? 0) * 100, "%")} · ${this.tr("spread")}: ${this.num(s.spread)}</summary>${s.sources.map((n) => o`<p>${n.name}: ${this.num(n.value)} · ${this.tr(n.included ? "included" : "excluded")} · ${this.tr("sample_age")}: ${this.num(n.age_seconds === null ? null : n.age_seconds / 60, "min")} / ${this.num(n.maximum_age_seconds / 60, "min")} · ${n.flags?.map((i) => this.reason(i)).join(", ") ?? ""}</p>`)}</details>`)}`;
  }
  settings() {
    const e = this.settingsView;
    if (!e) return o`<p>${this.tr("loading")}</p>`;
    const t = [...new Set(e.fields.filter((s) => s.kind !== "zones").map((s) => s.group))];
    return o`${this.wizardStep >= 0 ? this.wizard() : o`<button @click=${() => this.startWizard()}>${this.tr("setup_wizard")}</button>`}${this.impactView()}<div class="actions"><button @click=${() => this.previewSettings()}>${this.tr("preview_changes")}</button><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => Y(g + "-config.json", JSON.stringify({ domain: g, version: 1, settings: this.draft }, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (s) => {
      try {
        const n = s.target.files?.[0];
        if (!n) return;
        if (n.size > 5e5) throw Error("Configuration too large");
        await this.mutate("import", JSON.parse(await n.text()));
      } catch (n) {
        this.error = String(n);
      }
    }}></label><button @click=${() => {
      confirm(this.tr("confirm_reset")) && this.mutate("reset");
    }}>${this.tr("reset")}</button></div>
  <input class="search" type="search" aria-label=${this.tr("search")} placeholder=${this.tr("search")} .value=${this.query} @input=${(s) => this.query = s.target.value}>
  ${(this.wizardStep < 0 || this.wizardStep === 0 ? t : []).map((s) => {
      const n = e.fields.filter((i) => i.group === s && i.kind !== "zones" && (!this.query || (i.label[this.lang] + " " + i.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));
      return n.length ? o`<section class="card"><h2>${this.tr("groups." + s)}</h2>${n.map((i) => this.field(i))}</section>` : l;
    })}
  ${this.wizardStep < 0 || [1, 2].includes(this.wizardStep) ? o`<section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((s, n) => this.zoneEditor(s, n))}<button @click=${() => this.change("zones", [...this.zones(), { id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: this.tr("default_name") }])}>+ ${this.tr("add")}</button></section>` : l}`;
  }
  diagnostics(e) {
    return o`${this.maintenanceView(e)}${this.practiceView(e)}<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "diagnostics" });
        Y(g + "-diagnostics.json", JSON.stringify(t, null, 2), "application/json");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((t) => o`<p class="banner">${this.tr(t.role ?? "source")} · ${t.entity ? this.entityName(t.entity) : t.zone ?? ""}<br><span class="muted">${this.reason(t.code)}${t.age_seconds !== void 0 ? o` · ${this.tr("sample_age")}: ${this.num(t.age_seconds / 60, "min")} / ${this.num((t.maximum_age_seconds ?? 0) / 60, "min")}` : l}${t.required_sources !== void 0 ? o` · ${t.valid_sources}/${t.required_sources}` : l}</span></p>`) : o`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((t) => o`<tr><td>${new Date(t.at).toLocaleString(this.lang)}</td><td>${t.zone ?? "—"}</td><td>${t.code} · ${this.reason(t.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? l : o`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
  }
}
function xl() {
  const r = g + "-fonts";
  if (document.getElementById(r)) return;
  const e = document.createElement("style");
  e.id = r, e.textContent = [["Inter", 400, "inter-latin-400-normal.woff2"], ["Inter", 600, "inter-latin-600-normal.woff2"], ["Inter", 700, "inter-latin-700-normal.woff2"], ["Space Grotesk", 700, "space-grotesk-latin-700-normal.woff2"]].map(([t, s, n]) => `@font-face{font-family:'${t}';font-weight:${s};font-display:swap;src:url('/${g}_static/fonts/${n}') format('woff2')}`).join(""), document.head.append(e);
}
xl();
customElements.get(g + "-panel") || customElements.define(g + "-panel", yl);
class kl extends z {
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
        e || (e = (await this.hass.callWS({ type: g + "/read" })).entries[0]?.id), e && (this.data = await this.hass.callWS({ type: g + "/read", entry_id: e }));
      } catch (e) {
        this.error = String(e);
      }
  }
  render() {
    const e = this.data?.zones.filter((t) => !this.config.zone || t.id === this.config.zone) ?? [];
    return o`<ha-card header=${g.toUpperCase()}><div style="padding:16px"><p>${Z(I(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? o`<p>${this.error}</p>` : l}${e.map((t) => o`<p><b>${t.name || t.id}</b> · ${t.temperature ?? "—"} °C · ${t.humidity ?? "—"} %<br>${Z(I(this.hass?.language), "desired")}: ${t.decision.desired ?? "—"} · ${Z(I(this.hass?.language), "reasons." + t.decision.reason)}</p>`)}</div></ha-card>`;
  }
}
customElements.get(g + "-card") || customElements.define(g + "-card", kl);
const W = window;
W.customCards = W.customCards ?? [];
W.customCards.some((r) => r.type === g + "-card") || W.customCards.push({ type: g + "-card", name: g.toUpperCase(), description: "Qualified observations and shadow proposals" });
export {
  yl as Panel
};
