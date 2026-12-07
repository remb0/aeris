const B = globalThis, Q = B.ShadowRoot && (B.ShadyCSS === void 0 || B.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ee = /* @__PURE__ */ Symbol(), oe = /* @__PURE__ */ new WeakMap();
let be = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== ee) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Q && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = oe.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && oe.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ae = (r) => new be(typeof r == "string" ? r : r + "", void 0, ee), M = (r, ...e) => {
  const t = r.length === 1 ? r[0] : e.reduce((i, s, n) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + r[n + 1], r[0]);
  return new be(t, r, ee);
}, Ee = (r, e) => {
  if (Q) r.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), s = B.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = t.cssText, r.appendChild(i);
  }
}, re = Q ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return Ae(t);
})(r) : r;
const { is: Ce, defineProperty: je, getOwnPropertyDescriptor: Me, getOwnPropertyNames: Ne, getOwnPropertySymbols: De, getPrototypeOf: Oe } = Object, G = globalThis, le = G.trustedTypes, Pe = le ? le.emptyScript : "", Te = G.reactiveElementPolyfillSupport, O = (r, e) => r, X = { toAttribute(r, e) {
  switch (e) {
    case Boolean:
      r = r ? Pe : null;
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
} }, we = (r, e) => !Ce(r, e), ce = { attribute: !0, type: String, converter: X, reflect: !1, useDefault: !1, hasChanged: we };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), G.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let E = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ce) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, i, t);
      s !== void 0 && je(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: s, set: n } = Me(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: s, set(o) {
      const c = s?.call(this);
      n?.call(this, o), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ce;
  }
  static _$Ei() {
    if (this.hasOwnProperty(O("elementProperties"))) return;
    const e = Oe(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(O("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(O("properties"))) {
      const t = this.properties, i = [...Ne(t), ...De(t)];
      for (const s of i) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, s] of t) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const s = this._$Eu(t, i);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const s of i) t.unshift(re(s));
    } else e !== void 0 && t.push(re(e));
    return t;
  }
  static _$Eu(e, t) {
    const i = t.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const i of t.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ee(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, i) {
    this._$AK(e, i);
  }
  _$ET(e, t) {
    const i = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, i);
    if (s !== void 0 && i.reflect === !0) {
      const n = (i.converter?.toAttribute !== void 0 ? i.converter : X).toAttribute(t, i.type);
      this._$Em = e, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const n = i.getPropertyOptions(s), o = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : X;
      this._$Em = s;
      const c = o.fromAttribute(t, n.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, s = !1, n) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (n = this[e]), i ??= o.getPropertyOptions(e), !((i.hasChanged ?? we)(n, t) || i.useDefault && i.reflect && n === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: s, wrapped: n }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), n !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [s, n] of this._$Ep) this[s] = n;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, n] of i) {
        const { wrapped: o } = n, c = this[s];
        o !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, n, c);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (i) {
      throw e = !1, this._$EM(), i;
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
E.elementStyles = [], E.shadowRootOptions = { mode: "open" }, E[O("elementProperties")] = /* @__PURE__ */ new Map(), E[O("finalized")] = /* @__PURE__ */ new Map(), Te?.({ ReactiveElement: E }), (G.reactiveElementVersions ??= []).push("2.1.2");
const te = globalThis, de = (r) => r, L = te.trustedTypes, he = L ? L.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, ye = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, xe = "?" + y, Re = `<${xe}>`, S = document, P = () => S.createComment(""), T = (r) => r === null || typeof r != "object" && typeof r != "function", ie = Array.isArray, Ve = (r) => ie(r) || typeof r?.[Symbol.iterator] == "function", J = `[ 	
\f\r]`, D = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, pe = /-->/g, ue = />/g, k = RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), me = /'/g, ge = /"/g, ke = /^(?:script|style|textarea|title)$/i, ze = (r) => (e, ...t) => ({ _$litType$: r, strings: e, values: t }), a = ze(1), f = ze(2), C = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), fe = /* @__PURE__ */ new WeakMap(), z = S.createTreeWalker(S, 129);
function Se(r, e) {
  if (!ie(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return he !== void 0 ? he.createHTML(e) : e;
}
const Ue = (r, e) => {
  const t = r.length - 1, i = [];
  let s, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = D;
  for (let c = 0; c < t; c++) {
    const h = r[c];
    let p, m, u = -1, v = 0;
    for (; v < h.length && (o.lastIndex = v, m = o.exec(h), m !== null); ) v = o.lastIndex, o === D ? m[1] === "!--" ? o = pe : m[1] !== void 0 ? o = ue : m[2] !== void 0 ? (ke.test(m[2]) && (s = RegExp("</" + m[2], "g")), o = k) : m[3] !== void 0 && (o = k) : o === k ? m[0] === ">" ? (o = s ?? D, u = -1) : m[1] === void 0 ? u = -2 : (u = o.lastIndex - m[2].length, p = m[1], o = m[3] === void 0 ? k : m[3] === '"' ? ge : me) : o === ge || o === me ? o = k : o === pe || o === ue ? o = D : (o = k, s = void 0);
    const $ = o === k && r[c + 1].startsWith("/>") ? " " : "";
    n += o === D ? h + Re : u >= 0 ? (i.push(p), h.slice(0, u) + ye + h.slice(u) + y + $) : h + y + (u === -2 ? c : $);
  }
  return [Se(r, n + (r[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class R {
  constructor({ strings: e, _$litType$: t }, i) {
    let s;
    this.parts = [];
    let n = 0, o = 0;
    const c = e.length - 1, h = this.parts, [p, m] = Ue(e, t);
    if (this.el = R.createElement(p, i), z.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = z.nextNode()) !== null && h.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(ye)) {
          const v = m[o++], $ = s.getAttribute(u).split(y), x = /([.?@])?(.*)/.exec(v);
          h.push({ type: 1, index: n, name: x[2], strings: $, ctor: x[1] === "." ? We : x[1] === "?" ? Be : x[1] === "@" ? Ie : F }), s.removeAttribute(u);
        } else u.startsWith(y) && (h.push({ type: 6, index: n }), s.removeAttribute(u));
        if (ke.test(s.tagName)) {
          const u = s.textContent.split(y), v = u.length - 1;
          if (v > 0) {
            s.textContent = L ? L.emptyScript : "";
            for (let $ = 0; $ < v; $++) s.append(u[$], P()), z.nextNode(), h.push({ type: 2, index: ++n });
            s.append(u[v], P());
          }
        }
      } else if (s.nodeType === 8) if (s.data === xe) h.push({ type: 2, index: n });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(y, u + 1)) !== -1; ) h.push({ type: 7, index: n }), u += y.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const i = S.createElement("template");
    return i.innerHTML = e, i;
  }
}
function j(r, e, t = r, i) {
  if (e === C) return e;
  let s = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const n = T(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== n && (s?._$AO?.(!1), n === void 0 ? s = void 0 : (s = new n(r), s._$AT(r, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = s : t._$Cl = s), s !== void 0 && (e = j(r, s._$AS(r, e.values), s, i)), e;
}
class He {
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
    const { el: { content: t }, parts: i } = this._$AD, s = (e?.creationScope ?? S).importNode(t, !0);
    z.currentNode = s;
    let n = z.nextNode(), o = 0, c = 0, h = i[0];
    for (; h !== void 0; ) {
      if (o === h.index) {
        let p;
        h.type === 2 ? p = new V(n, n.nextSibling, this, e) : h.type === 1 ? p = new h.ctor(n, h.name, h.strings, this, e) : h.type === 6 && (p = new Ze(n, this, e)), this._$AV.push(p), h = i[++c];
      }
      o !== h?.index && (n = z.nextNode(), o++);
    }
    return z.currentNode = S, s;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class V {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, s) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = j(this, e, t), T(e) ? e === d || e == null || e === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : e !== this._$AH && e !== C && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ve(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== d && T(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = R.createElement(Se(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const n = new He(s, this), o = n.u(this.options);
      n.p(t), this.T(o), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = fe.get(e.strings);
    return t === void 0 && fe.set(e.strings, t = new R(e)), t;
  }
  k(e) {
    ie(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, s = 0;
    for (const n of e) s === t.length ? t.push(i = new V(this.O(P()), this.O(P()), this, this.options)) : i = t[s], i._$AI(n), s++;
    s < t.length && (this._$AR(i && i._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = de(e).nextSibling;
      de(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class F {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, s, n) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = n, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = d;
  }
  _$AI(e, t = this, i, s) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) e = j(this, e, t, 0), o = !T(e) || e !== this._$AH && e !== C, o && (this._$AH = e);
    else {
      const c = e;
      let h, p;
      for (e = n[0], h = 0; h < n.length - 1; h++) p = j(this, c[i + h], t, h), p === C && (p = this._$AH[h]), o ||= !T(p) || p !== this._$AH[h], p === d ? e = d : e !== d && (e += (p ?? "") + n[h + 1]), this._$AH[h] = p;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class We extends F {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === d ? void 0 : e;
  }
}
class Be extends F {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== d);
  }
}
class Ie extends F {
  constructor(e, t, i, s, n) {
    super(e, t, i, s, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = j(this, e, t, 0) ?? d) === C) return;
    const i = this._$AH, s = e === d && i !== d || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, n = e !== d && (i === d || s);
    s && this.element.removeEventListener(this.name, this, i), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ze {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    j(this, e);
  }
}
const Le = te.litHtmlPolyfillSupport;
Le?.(R, V), (te.litHtmlVersions ??= []).push("3.3.3");
const qe = (r, e, t) => {
  const i = t?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const n = t?.renderBefore ?? null;
    i._$litPart$ = s = new V(e.insertBefore(P(), n), n, void 0, t ?? {});
  }
  return s._$AI(r), s;
};
const se = globalThis;
class w extends E {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = qe(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return C;
  }
}
w._$litElement$ = !0, w.finalized = !0, se.litElementHydrateSupport?.({ LitElement: w });
const Ge = se.litElementPolyfillSupport;
Ge?.({ LitElement: w });
(se.litElementVersions ??= []).push("4.2.2");
function Fe(r) {
  return r === "thermis" ? f`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="THERMIS logo"><path d="M22 3c3 10-7 12-4 20 1-4 4-6 7-8 0 5 8 8 7 15C30 42 7 39 8 26 8 16 19 14 22 3Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 24c-7 7-4 12 1 12 6 0 7-7 2-10" fill="currentColor" opacity=".55"/></svg>` : f`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="AERIS logo"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 15h23c10 0 10-12 3-12-5 0-7 5-4 7"/><path d="M6 22h26c9 0 9 13 1 13-5 0-7-5-4-7"/><path d="M2 29h15c7 0 7 8 1 8"/></g></svg>`;
}
const Je = M`
:host{font-size:15px}main{max-width:1600px;padding:26px 48px 64px}h1,h2,h3{font-family:var(--z-font)}h2{font-size:22px;letter-spacing:-.3px}.app-header{display:flex;flex-wrap:wrap;align-items:center;gap:22px;padding:12px 26px;margin:0;background:var(--z-card);border-bottom:1px solid var(--z-border)}.brand{display:flex;align-items:center;gap:13px;flex-shrink:0}.brand-mark{display:block;width:34px;height:40px;color:var(--accent)}.brand h1{font-size:23px;letter-spacing:3px;line-height:1;margin:0;font-weight:650}.app-tabs{display:flex;gap:2px;align-items:center;flex:1;padding:0;margin:0;border:0;border-radius:0;background:none;min-width:0;overflow:auto}.app-tabs button{flex:0 0 auto;padding:12px 17px;border-radius:30px;font-size:15px;background:none;color:var(--z-text)}.app-tabs button.active{background:var(--z-text);color:var(--z-card);font-weight:600}.header-tools{display:flex;align-items:center;gap:12px;flex-shrink:0}.header-status{font-size:13px;border:1px solid var(--z-border);border-radius:24px;padding:9px 14px;white-space:nowrap}.header-refresh{min-height:36px;width:36px;padding:0;border-radius:50%;background:none}.version-details{position:relative}.version-details>summary{width:auto;height:auto;border:0;line-height:1.4;border-radius:6px;padding:7px 0;color:var(--z-muted);font-size:13px;font-weight:400;white-space:nowrap}.version-details[open]{grid-column:auto}.version-popover{position:absolute;z-index:10;right:0;top:100%;width:300px;max-width:80vw;padding:16px;background:var(--z-card);border:1px solid var(--z-border);border-radius:14px;box-shadow:0 8px 25px #0002;overflow-wrap:anywhere}.version-popover p{background:none;padding:0;margin:8px 0}.settings-layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:24px;align-items:start}.settings-nav{display:flex;flex-direction:column;gap:0;position:sticky;top:18px;max-height:calc(100vh - 40px);overflow-y:auto;border:1px solid var(--z-border);border-radius:20px;padding:10px;background:var(--z-card);margin:0;overflow-x:hidden;overflow-y:auto}.settings-nav button{flex:none;display:block;text-align:left;width:100%;padding:14px 15px;border:0;border-radius:12px;background:none;color:var(--z-text);white-space:normal;line-height:1.4}.settings-nav button strong{display:block;font-weight:500;font-size:15px}.settings-nav button small{display:block;font-size:12px;color:var(--z-muted);margin-top:2px}.settings-nav button.active{background:var(--z-text);color:var(--z-card)}.settings-nav button.active strong{font-weight:650}.settings-nav button.active small{color:inherit;opacity:.72}.settings-content{min-width:0}.settings-content>.card{padding:26px;border-radius:20px}.settings-content>.card>h2{margin-bottom:20px}.settings-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:24px}.settings-top .search{margin:0;max-width:360px}.settings-top h2{margin-bottom:5px}.settings-top p{margin:0}.settings-tools{margin-bottom:18px}.settings-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:14px 0;margin-top:8px;border-top:1px solid var(--z-border)}.field{grid-template-columns:minmax(0,1fr) minmax(150px,240px);gap:24px;padding:22px 0;align-items:start}.field:first-of-type{padding-top:10px}.field:last-child{border-bottom:0}.field-copy{min-width:0}.field-title{display:flex;gap:9px;align-items:center;margin-bottom:7px;font-size:16px;font-weight:600}.field-title label{font-size:inherit;font-weight:inherit}.field-help{margin:0;color:var(--z-muted);font-size:14px;line-height:1.5}.field-default{display:block;color:var(--z-muted);font-size:12px;margin-top:6px}.field .reset-field{min-height:24px;padding:0;font-size:12px;color:var(--z-muted);background:none;border:0}.field-control{display:flex;align-items:start;gap:10px;justify-content:flex-end;min-width:0}.field-control>div{flex:1;min-width:0}.field-control .field-unit{padding-top:12px;color:var(--z-muted);font-size:13px;white-space:nowrap}.field-control input:not([type=checkbox]){text-align:right;min-height:44px}.field-control:has(input[type=checkbox])>div{flex:0 0 auto}.field-control input[type=checkbox]{margin-top:10px;appearance:none;width:42px;height:24px;border-radius:20px;background:var(--z-track);position:relative;cursor:pointer}.field-control input[type=checkbox]::after{content:'';position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:var(--z-muted);transition:transform .15s}.field-control input[type=checkbox]:checked{background:var(--accent);border-color:var(--accent)}.field-control input[type=checkbox]:checked::after{transform:translateX(18px);background:#fff}.field-control ha-selector{display:block;width:100%}.field-info{display:inline-block}.field-info>summary{width:24px;height:24px;line-height:22px;border-color:#668eb8;color:#668eb8;font-family:serif;font-style:italic;font-weight:500}.field-info[open]{grid-column:auto}.field-info p{margin:8px 0;font-weight:400}.settings-content>.banner{margin-bottom:16px}.primary{background:var(--z-text);color:var(--z-card);border-color:var(--z-text)}
@media(max-width:1150px){.app-header{gap:12px 20px}.app-tabs{order:3;flex-basis:100%}.header-tools{margin-left:auto}main{padding:24px}.settings-layout{grid-template-columns:220px minmax(0,1fr);gap:18px}}
@media(max-width:700px){.app-header{padding:14px 16px;flex-direction:row;align-items:center}.brand h1{font-size:20px}.brand-mark{width:29px;height:32px}.header-tools{gap:8px}.header-status{font-size:11px;padding:7px 9px}.header-refresh{display:none}.version-details>summary{font-size:12px}.app-tabs{gap:2px}.app-tabs button{padding:10px 13px;font-size:14px}main{padding:20px 14px 40px}.settings-layout{grid-template-columns:minmax(0,1fr);gap:18px}.settings-nav{position:static;flex-direction:row;overflow-x:auto;border-radius:14px;padding:5px;max-width:100%}.settings-nav button{flex:0 0 auto;width:auto;padding:10px 13px;white-space:nowrap}.settings-nav button small{display:none}.settings-nav button strong{font-size:13px}.settings-content>.card{padding:20px}.field{grid-template-columns:minmax(0,1fr);gap:12px;padding:20px 0}.field>div{grid-column:1}.field-control{max-width:100%;justify-content:flex-start}.field-control>div{max-width:none}.field-control input:not([type=checkbox]){text-align:left}.settings-top{display:block}.settings-top .search{margin-top:16px;max-width:none}.field-title{font-size:15px}.settings-actions .primary{flex:1}.version-popover{right:0}}
@media(max-width:390px){.header-status{max-width:100px;overflow:hidden;text-overflow:ellipsis}.app-header{gap:10px}.brand{gap:8px}.header-tools{gap:7px}.brand h1{font-size:18px;letter-spacing:2px}}
`;
class Ye extends w {
  constructor() {
    super(...arguments), this.entity = "", this.busy = !1, this.error = "";
  }
  static {
    this.properties = { hass: { attribute: !1 }, entity: {}, busy: { state: !0 }, error: { state: !0 } };
  }
  static {
    this.styles = M`:host{display:block;margin:16px 0}section{border:1px solid var(--z-border,#ddd);border-radius:12px;padding:16px}button{font:inherit;min-height:44px;padding:10px 14px;border:1px solid var(--z-border,#bbb);border-radius:8px;color:var(--z-text,#222);background:var(--z-card,#fff);cursor:pointer}button[aria-pressed=true]{border:2px solid var(--accent,#2082ad)}.actions{display:flex;flex-wrap:wrap;gap:8px}p{line-height:1.5}.error{color:#b00020}`;
  }
  async apply(e) {
    const t = this.hass?.states[this.entity], i = t?.attributes.options;
    if (!(this.busy || !this.entity.startsWith("select.") || !t || ["unknown", "unavailable"].includes(t.state) || !Array.isArray(i) || !i.includes(e))) {
      this.busy = !0, this.error = "";
      try {
        await this.hass?.callWS({ type: "call_service", domain: "select", service: "select_option", service_data: { entity_id: this.entity, option: e } });
      } catch (s) {
        this.error = String(s.message ?? s);
      } finally {
        this.busy = !1;
      }
    }
  }
  render() {
    const e = this.hass?.language?.startsWith("nl"), t = this.hass?.states[this.entity], i = t?.attributes.options;
    return a`<section><h3>${e ? "Ventilatie · handbediening" : "Ventilation · manual control"}</h3><p>${e ? "Deze knoppen bedienen de bestaande ventilatie rechtstreeks. Een handmatige wijziging krijgt tijdelijk voorrang op automatische AERIS-voorstellen." : "These buttons directly operate the existing ventilation. Manual changes temporarily take priority over automatic AERIS proposals."}</p><p>${String(t?.attributes.friendly_name ?? this.entity)} · ${t?.state ?? "—"}</p><div class="actions">${Array.isArray(i) ? i.map((s, n) => a`<button ?disabled=${this.busy || ["unknown", "unavailable"].includes(t?.state ?? "unknown")} aria-pressed=${t?.state === s} @click=${() => this.apply(String(s))}>${String(s)}${i.length === 4 ? ` · ${e ? ["Laag", "Gemiddeld", "Hoog", "Max"][n] : ["Low", "Medium", "High", "Max"][n]}` : ""}</button>`) : a`<p>${e ? "Geen beschikbare standkeuze." : "No available stage selection."}</p>`}</div>${this.error ? a`<p class="error" role="alert">${this.error}</p>` : ""}</section>`;
  }
}
customElements.get("aeris-manual-ventilation") || customElements.define("aeris-manual-ventilation", Ye);
class Ke extends w {
  constructor() {
    super(...arguments), this.entities = [], this.cvEntities = [], this.cards = [], this.generation = 0, this.signature = "";
  }
  static {
    this.properties = { hass: { attribute: !1 }, entities: { attribute: !1 }, cvEntities: { attribute: !1 }, cards: { state: !0 } };
  }
  static {
    this.styles = M`:host{display:block}section{margin:18px 0;border:1px solid var(--z-border,#ddd);border-radius:14px;padding:18px}table{width:100%;border-collapse:collapse;font-size:13px;overflow-wrap:anywhere}td,th{text-align:left;padding:9px 5px;border-bottom:1px solid var(--z-border,#ddd)}.scroll{overflow:auto}p{line-height:1.5}.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin-top:16px}`;
  }
  updated(e) {
    for (const i of this.cards) i.hass = this.hass;
    const t = JSON.stringify(this.entities.map((i) => [i, this.hass?.states[i]?.attributes.unit_of_measurement, this.cvEntities.includes(i)]));
    (e.has("entities") || e.has("cvEntities") || e.has("hass")) && t !== this.signature && (this.signature = t, this.loadCards());
  }
  async loadCards() {
    const e = ++this.generation, t = window;
    if (t.loadCardHelpers)
      try {
        const i = await t.loadCardHelpers(), s = /* @__PURE__ */ new Map();
        for (const o of this.entities) {
          const c = this.hass?.states[o]?.attributes.unit_of_measurement;
          if (typeof c == "string" && ["°C", "°F", "%"].includes(c)) {
            const h = (this.cvEntities.includes(o) ? "CV · " : "") + c;
            s.set(h, [...s.get(h) ?? [], o]);
          }
        }
        const n = Array.from(s, ([o, c]) => i.createCardElement({ type: "history-graph", title: `${this.hass?.language?.startsWith("nl") ? "Bronvergelijking" : "Source comparison"} · ${o}`, hours_to_show: 24, entities: c }));
        if (e !== this.generation) return;
        for (const o of n) o.hass = this.hass;
        this.cards = n;
      } catch {
        this.cards = [];
      }
  }
  render() {
    const e = this.hass?.language?.startsWith("nl");
    return this.entities.length ? a`<section><h2>${e ? "Bronnen en aanvullende metingen" : "Sources and supporting measurements"}</h2><p>${e ? "Deze bronnen zijn zichtbaar als context en vergelijking. Alleen de geselecteerde zonebronnen bepalen het regelgemiddelde. Onbekende waarden worden niet door nul vervangen." : "These sources provide context and comparison. Only selected zone sources determine the control aggregate. Unknown values are not replaced with zero."}</p><div class="scroll"><table><thead><tr><th>${e ? "Bron" : "Source"}</th><th>${e ? "Waarde" : "Value"}</th></tr></thead><tbody>${this.entities.map((t) => {
      const i = this.hass?.states[t];
      return a`<tr><td>${String(i?.attributes.friendly_name ?? t)}</td><td>${i?.state ?? "unknown"} ${String(i?.attributes.unit_of_measurement ?? "")}</td></tr>`;
    })}</tbody></table></div><div class="charts">${this.cards}</div></section>` : "";
  }
}
customElements.get("aeris-context-sources") || customElements.define("aeris-context-sources", Ke);
const Xe = M`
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
`, Qe = "Plan", et = "Control", tt = "Savings", it = "Settings", st = "Diagnostics", nt = "Shadow Mode · automatic control off", at = "Refresh", ot = "Connecting to Home Assistant…", rt = "Connection failed. Retry or check Diagnostics.", lt = "No zones configured. Add sources and zones in Settings.", ct = "Measured history", dt = "Prediction", ht = "No qualified prediction yet. Requires weather coverage and enough valid learning samples.", pt = "Outside", ut = "Current tariff", mt = "Presence", gt = "Shower", ft = "Vacation", vt = "Unknown", $t = "Yes", _t = "No", bt = "Temperature", wt = "Humidity", yt = "CO₂", xt = "VOC", kt = "Proposed target", zt = "Actual target", St = "Reason", At = "Blocked by", Et = "Temporary proposal", Ct = "Duration (minutes)", jt = "Apply", Mt = "Clear override", Nt = "Save settings", Dt = "Search settings", Ot = "Import configuration", Pt = "Restore defaults", Tt = "Zone", Rt = "Add zone", Vt = "Remove", Ut = "Name", Ht = "Actuator", Wt = "Open window", Bt = "Select stages (low to high, comma separated)", It = "Number device minimum", Zt = "Number device maximum", Lt = "Area", qt = "Device", Gt = "Duration", Ft = "Observed intervals only; this is not a complete day total.", Jt = "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.", Yt = "Observed consumption today", Kt = "Known cost of observed intervals", Xt = "Reference method", Qt = "Download CSV", ei = "Anonymous diagnostics", ti = "Mode", ii = "Physical authority", si = "Source checks", ni = "Decision and action log", ai = "Automatic control off", oi = "No configured-source issues detected.", ri = "No action requests recorded.", li = "Now", ci = "Source", di = "Information", hi = "Unit", pi = "Initial value", ui = "Allowed range", mi = "Configuration imported in Shadow Mode.", gi = "Settings saved. Physical authority remains disabled.", fi = "Request failed", vi = "Restore defaults? Source selections and zones will be cleared. History remains stored.", $i = "No loaded integration entry. Add the integration under Devices & services.", _i = "Future", bi = "Past", wi = "Estimated sensible heat loss", yi = "Outdoor air is drier", xi = "Thermal learning", ki = "samples", zi = "Ready", Si = "Not ready", Ai = "Observations and proposals", Ei = "Beta · observe and validate", Ci = "Tariff validity", ji = "Available weather forecast", Mi = "Existing manual override has priority.", Ni = "New zone", Di = "Changing mode never arms physical control in this beta.", Oi = "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.", Pi = { comfort: "Comfort period", night: "Night setback", away: "Confirmed absence", vacation: "Vacation", manual_override: "Manual override", summer: "Summer mode", open_window: "Open window", frost: "Frost protection", missing_temperature: "Temperature unavailable", air_quality: "Air quality priority", shower_or_humidity: "Shower, cooking or humidity demand", drying: "Drying in progress", dry: "Dry conditions confirmed", base_ventilation: "Necessary base ventilation", missing_sensors: "Sensor failure fallback", boost_limit_check_sensors: "Boost timer limit: check sensors", minimum_switch_interval: "Minimum switching interval", shadow: "Shadow mode", monitoring: "Monitoring", paused: "Paused", not_armed: "Physical authority not granted", advice: "Advice", automatic: "Automatic", sensor_unavailable_or_stale: "Missing or stale measurement", competing_controller: "Another controller owns this actuator", entity: "Sensor or manual price", zephyr: "ZEPHYR · all-in quarter prices", source_missing: "Source does not exist", source_unavailable: "Source unknown or unavailable", source_invalid: "Invalid value or unit", source_timestamp_invalid: "Invalid sample time", source_stale: "Last report too old", insufficient_sources: "Insufficient valid sources", analysis_only: "Observation only · excluded from control", simulation: "Simulation recorded", skipped: "Skipped", approval_required: "Awaiting choice", zephyr_current_price_missing: "ZEPHYR has no valid current price", zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance", zephyr_prices_invalid: "ZEPHYR price format unusable", notification_service_unavailable: "Phone notification service unavailable; use panel", notification_delivery_failed: "Phone notification failed; use panel", service_failed: "Service failed; authority revoked", source_jump: "Sudden measurement jump", source_flatline_suspected: "Unchanged for a long time; check source", source_outlier: "Outlier against agreeing peers", source_disagreement: "Sources disagree", shared_physical_source: "Same device; not counted twice", sustained_source_outage: "Sustained source outage", manual_control: "Manual control temporarily has priority", manual_user: "Manual user action", external_or_device: "External system or device control", none: "No external controller declared", unknown: "Unknown; review first", node_red: "Node-RED (declared)", other: "Other external system (declared)", observation_only: "Observation only", weekly_schedule: "Weekly schedule", predictive_start: "Learned preheating", predictive_stop: "Learned early stop", learning: "Learning", insufficient_response_samples: "More heating and cooling samples needed", insufficient_temperature_spread: "More temperature variation needed", model_not_identifiable: "Model parameters not yet identifiable", response_coefficients_unphysical: "Model does not yet satisfy physical constraints", heating: "Heating", loss: "Heat loss", wind_loss: "Wind-dependent loss", cloud_solar_proxy: "Solar proxy from clouds", insufficient_drying_samples: "More qualified drying observations needed", drying_conditions_changed: "Fan stage or observation coverage changed", drying_trend_unreliable: "No reliable drying trend yet", no_drying_episode: "No suitable wet episode yet", observed_drying: "Expected drying at current observed fan stage", shower_sensor: "Existing shower detection", humidity_inferred: "Inferred from humidity; shower not proven", observation_gap: "Observation gap", episode_timeout: "Episode exceeded four hours; check conditions", drying_slower_than_reference: "Drying slower than learned reference", ventilator_power_anomaly: "Abnormal power at the same fan stage", insufficient_complete_days: "Not enough complete comparable days", outliers_reduce_coverage: "Insufficient days after outlier checking", no_fit: "No usable reference model yet", nonpositive_slope: "Reference model not plausible yet", learn_stage_power_first: "Learning fan power by stage", phone: "Phone", panel: "Panel", pending: "Awaiting feedback", confirmed: "Actual target confirmed", unconfirmed: "Target not confirmed; check device", failed: "Service failed", authority_revoked: "Automatic authority will be revoked", existing_controllers_retained: "Existing controllers are retained", recorded_history_retained: "Recorded history is retained", learning_context_changed: "Model context changes; recalibration required", observe: "Observe only", planned_return: "Planned return", calendar: "Calendar", manual_operations: "Manual operations", manual_raised_with_advice: "Raised manually with advice", manual_raised_without_advice: "Raised manually without advice", proposals: "Advice proposals", accepted: "Accepted", expired: "No response / expired", external_journal_writer: "Another journal or export writer is active", export_outcome_uncertain: "Export receipt uncertain; verify worksheet", tariff_unavailable: "Tariff is not available yet", tariff_source_missing: "The selected tariff source is missing", tariff_unit_invalid: "The tariff source has an invalid unit", tariff_source_unavailable: "The tariff source is unavailable; no price is assumed", tariff_validity_unknown: "The tariff validity period is unknown or expired", tariff_value_invalid: "The tariff source has no valid amount", motion_supported: "Motion supported", external: "External source", motion_supported_shower: "Motion and wet evidence", shower_maximum_reached: "Maximum shower duration reached", shower_no_recent_motion: "No recent positive occupancy", shower_wet_evidence_ended: "Water/humidity rise ended", awaiting_motion: "No recent motion", awaiting_wet_evidence: "Insufficient wet evidence" }, Ti = "Floor", Ri = "Ground floor", Vi = "First floor", Ui = "Attic", Hi = "Unassigned", Wi = "Use this zone for control", Bi = "Control using these zones", Ii = "Empty selection: all enabled zones participate.", Zi = "Combine sensors", Li = "Mean", qi = "Median", Gi = "Minimum valid sources", Fi = "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.", Ji = "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.", Yi = "Choices in this panel only", Ki = "Installed", Xi = "Latest", Qi = "Update available", es = "Up to date", ts = "Marketplace version check unavailable", is = "Release notes", ss = "Authority applies to this session. Restart, mode or configuration changes revoke it. Notifications require Execute before control. Shadow test choices remain simulations.", ns = "Shadow Mode · simulation only", as = "Physical control without notifications", os = "Physical control with actionable notifications", rs = "Active choice", ls = "Proposal", cs = "Shadow test", ds = "Simulate", hs = "Execute", ps = "Skip", us = "Expires", ms = "Test actionable notification (simulation)", gs = "Included", fs = "Excluded", vs = "Sample age / allowed", $s = "Electricity · ZEPHYR", _s = "Physical control is enabled with the selected authority.", bs = "Display floor", ws = "All floors", ys = "Source confidence (lowest)", xs = "Manual control until", ks = "Next planned target", zs = "Preheat lead", Ss = "Room response", As = "Drying model", Es = "completed wet episodes", Cs = "Learned drying time", js = "Forecast validation", Ms = "Within uncertainty band", Ns = "Controller/owner", Ds = "Reviewed", Os = "Not reviewed", Ps = "Possible controllers", Ts = "Resume program", Rs = "Sources by room and floor", Vs = "spread", Us = "Notification practice test", Hs = "Use a zone notification test. Simulate and Skip never change devices. Let a test expire too. Phone interaction is verified only after a response arrives from the phone.", Ws = "Submitted to notification service", Bs = "Simulation chosen", Is = "Skip chosen", Zs = "Expired proposal", Ls = "Not tested", qs = "A successful notify call does not prove receipt on the phone. Panel and phone choices are recorded separately.", Gs = "Proposed and observed execution", Fs = "Status", Js = "No automatic device commands have been sent. Manual control is tracked separately.", Ys = "Shower and wet episode history", Ks = "Peak", Xs = "Drying time", Qs = "Consumption and reference", en = "Only complete days with sufficient meter, weather and context coverage qualify. Reference training uses earlier days with comparable presence and comfort. A difference is not proven savings; without a reference consumption profile the euro difference remains unknown.", tn = "qualified days", sn = "Reference difference", nn = "Reference before", an = "Reference uncertainty band", on = "Validation without future training data", rn = "days", ln = "Day", cn = "Daily data coverage", dn = "Meter", hn = "Weather", pn = "Presence/comfort", un = "Complete", mn = "Partial", gn = "Observed power by ventilation stage", fn = "Weekly schedule, return and ownership", vn = "Calendar for this zone", $n = "Meaning of active calendar event", _n = "Planned return", bn = "Return target", wn = "External controller", yn = "I reviewed this device’s controller ownership", xn = "Observe-only is the default. An event means absence or comfort only when explicitly selected here. Dates use the Home Assistant timezone.", kn = "Existing HA actions are checked by entity, group, device, area, floor and label. Declare Node-RED and other external systems yourself; unreviewed ownership blocks automatic control.", zn = "Zone weekly schedule", Sn = "Add schedule interval", An = "From", En = "Until", Cn = "Mon", jn = "Tue", Mn = "Wed", Nn = "Thu", Dn = "Fri", On = "Sat", Pn = "Sun", Tn = "Setup wizard", Rn = "All settings", Vn = "Sources", Un = "Rooms", Hn = "Controllers", Wn = "Source checks", Bn = "Impact", In = "The wizard proposes settings and enables nothing. Save explicitly to persist changes; automatic control remains off after saving.", Zn = "Discovered rooms and sources", Ln = "No suitable room sources found", qn = "Previous", Gn = "Next", Fn = "items", Jn = "Settings impact", Yn = "Preview changes", Kn = "No changes", Xn = "Maintenance and attention", Qn = "No maintenance signals from available observations.", ea = "Thermostat · manual control", ta = "This card controls the existing thermostat directly when you change a setting. Automatic THERMIS control is separate. Manual changes take priority.", ia = "Manual target", sa = "Set existing thermostat", na = "Water consumption and shower", aa = "This is the whole-house water meter, not a dedicated shower measurement. The chart shows flow and both shower sources.", oa = "Water today", ra = "Water flow", la = "Shower text status", ca = "Shower detection", da = { general: "General", advanced: "Advanced", sources: "Sources", tariffs: "Tariffs", comfort: "Comfort and planning", model: "Learning and reference", zones: "Zones", ventilation: "Ventilation", drying: "Drying", air_quality: "Air quality", physics: "House and airflow", airflow: "Airflow", safety: "Safety", journal: "Gas journal and export", previous_model: "Compare previous models", shower: "Shower inference and motion evidence" }, ha = {
  plan: Qe,
  control: et,
  savings: tt,
  settings: it,
  diagnostics: st,
  shadow: nt,
  refresh: at,
  loading: ot,
  error: rt,
  empty: lt,
  observed: ct,
  predicted: dt,
  forecast_missing: ht,
  outside: pt,
  price: ut,
  presence: mt,
  shower: gt,
  vacation: ft,
  unknown: vt,
  yes: $t,
  no: _t,
  temperature: bt,
  humidity: wt,
  co2: yt,
  voc: xt,
  desired: kt,
  actual: zt,
  reason: St,
  blocked: At,
  override: Et,
  minutes: Ct,
  apply: jt,
  clear: Mt,
  save: Nt,
  search: Dt,
  export: "Export configuration",
  import_config: Ot,
  reset: Pt,
  zone: Tt,
  add: Rt,
  remove: Vt,
  name: Ut,
  actuator: Ht,
  window: Wt,
  select_options: Bt,
  number_min: It,
  number_max: Zt,
  area: Lt,
  device: qt,
  duration: Gt,
  coverage: Ft,
  no_savings: Jt,
  consumption: Yt,
  cost: Kt,
  reference: Xt,
  csv: Qt,
  diagnostic_export: ei,
  mode: ti,
  armed: ii,
  issues: si,
  events: ni,
  safe: ai,
  no_issues: oi,
  no_events: ri,
  now: li,
  source: ci,
  help: di,
  unit: hi,
  recommended: pi,
  allowed: ui,
  imported: mi,
  saved: gi,
  failed: fi,
  confirm_reset: vi,
  no_entry: $i,
  future: _i,
  past: bi,
  heat_loss: wi,
  drying: yi,
  model: xi,
  samples: ki,
  ready: zi,
  not_ready: Si,
  table: Ai,
  beta: Ei,
  tariff_period: Ci,
  weather: ji,
  manual: Mi,
  default_name: Ni,
  mode_notice: Di,
  forecast_disclaimer: Oi,
  reasons: Pi,
  floor: Ti,
  begane_grond: Ri,
  eerste_verdieping: Vi,
  zolder: Ui,
  unassigned: Hi,
  control_enabled: Wi,
  control_zones: Bi,
  all_when_empty: Ii,
  aggregation: Zi,
  mean: Li,
  median: qi,
  minimum_sources: Gi,
  source_age_help: Fi,
  date_example: Ji,
  panel_only: Yi,
  installed: Ki,
  latest: Xi,
  update_available: Qi,
  up_to_date: es,
  version_unavailable: ts,
  release_notes: is,
  authority_help: ss,
  authority_shadow: ns,
  authority_without_notifications: as,
  authority_with_notifications: os,
  active_authority: rs,
  proposal: ls,
  simulation: cs,
  simulate: ds,
  execute: hs,
  skip: ps,
  expires: us,
  test_notification: ms,
  included: gs,
  excluded: fs,
  sample_age: vs,
  electricity_zephyr: $s,
  active_control_notice: _s,
  display_floor: bs,
  all_floors: ws,
  source_confidence: ys,
  manual_until: xs,
  next_target: ks,
  preheat_lead: zs,
  response_model: Ss,
  drying_model: As,
  completed_episodes: Es,
  learned_tail: Cs,
  forecast_validation: js,
  band_coverage: Ms,
  control_owner: Ns,
  reviewed: Ds,
  not_reviewed: Os,
  uncertain_targets: Ps,
  resume_program: Ts,
  source_overview: Rs,
  spread: Vs,
  practice: Us,
  practice_help: Hs,
  practice_sent: Ws,
  practice_accepted: Bs,
  practice_skipped: Is,
  practice_expired: Zs,
  not_tested: Ls,
  phone_delivery_meaning: qs,
  action_verification: Gs,
  status: Fs,
  no_physical_actions: Js,
  shower_history: Ys,
  peak: Ks,
  drying_time: Xs,
  reference_comparison: Qs,
  reference_help: en,
  qualified_days: tn,
  reference_difference: sn,
  reference_before: nn,
  reference_band: an,
  walk_forward: on,
  days: rn,
  day: ln,
  data_coverage: cn,
  meter_coverage: dn,
  weather_coverage: hn,
  context_coverage: pn,
  complete: un,
  partial: mn,
  stage_power: gn,
  planning_and_ownership: fn,
  zone_calendar: vn,
  calendar_policy: $n,
  planned_return: _n,
  return_target: bn,
  external_controller: wn,
  ownership_reviewed: yn,
  calendar_help: xn,
  ownership_help: kn,
  weekly_schedule: zn,
  add_schedule: Sn,
  from: An,
  until: En,
  mon: Cn,
  tue: jn,
  wed: Mn,
  thu: Nn,
  fri: Dn,
  sat: On,
  sun: Pn,
  setup_wizard: Tn,
  all_settings: Rn,
  wizard_sources: Vn,
  wizard_zones: Un,
  wizard_owners: Hn,
  wizard_check: Wn,
  wizard_review: Bn,
  wizard_unsaved: In,
  discovered_rooms: Zn,
  no_candidates: Ln,
  previous: qn,
  next: Gn,
  items: Fn,
  settings_impact: Jn,
  preview_changes: Yn,
  no_changes: Kn,
  maintenance: Xn,
  no_maintenance: Qn,
  direct_thermostat: ea,
  direct_thermostat_help: ta,
  manual_temperature: ia,
  set_existing_thermostat: sa,
  water_consumption: na,
  household_water_help: aa,
  water_today: oa,
  water_flow: ra,
  shower_status: la,
  shower_detection: ca,
  groups: da
}, pa = "Plan", ua = "Regeling", ma = "Besparing", ga = "Instellingen", fa = "Diagnose", va = "Shadow Mode · automatische aansturing uit", $a = "Vernieuwen", _a = "Verbinden met Home Assistant…", ba = "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.", wa = "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.", ya = "Gemeten historie", xa = "Voorspelling", ka = "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.", za = "Buiten", Sa = "Actueel tarief", Aa = "Aanwezigheid", Ea = "Douche", Ca = "Vakantie", ja = "Onbekend", Ma = "Ja", Na = "Nee", Da = "Temperatuur", Oa = "Vochtigheid", Pa = "CO₂", Ta = "VOC", Ra = "Voorgesteld doel", Va = "Werkelijk doel", Ua = "Reden", Ha = "Geblokkeerd door", Wa = "Tijdelijk voorstel", Ba = "Duur (minuten)", Ia = "Toepassen", Za = "Override opheffen", La = "Instellingen opslaan", qa = "Instellingen zoeken", Ga = "Configuratie importeren", Fa = "Standaardwaarden herstellen", Ja = "Zone", Ya = "Zone toevoegen", Ka = "Verwijderen", Xa = "Naam", Qa = "Apparaat voor aansturing", eo = "Open raam", to = "Select-standen (laag naar hoog, met komma’s)", io = "Minimum number-apparaat", so = "Maximum number-apparaat", no = "Ruimte", ao = "Apparaat", oo = "Duur", ro = "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.", lo = "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.", co = "Geobserveerd verbruik vandaag", ho = "Bekende kosten van geobserveerde intervallen", po = "Referentiemethode", uo = "CSV downloaden", mo = "Anonieme diagnose", go = "Bedrijfsmodus", fo = "Fysieke aanstuurbevoegdheid", vo = "Broncontroles", $o = "Beslissingen en acties", _o = "Automatische aansturing uit", bo = "Geen problemen bij geconfigureerde bronnen gevonden.", wo = "Nog geen aanstuurverzoeken vastgelegd.", yo = "Nu", xo = "Bron", ko = "Informatie", zo = "Eenheid", So = "Beginwaarde", Ao = "Toegestaan bereik", Eo = "Configuratie geïmporteerd in Shadow Mode.", Co = "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.", jo = "Verzoek mislukt", Mo = "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.", No = "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.", Do = "Toekomst", Oo = "Verleden", Po = "Geschat voelbaar warmteverlies", To = "Buitenlucht is droger", Ro = "Thermisch leren", Vo = "monsters", Uo = "Gereed", Ho = "Nog niet gereed", Wo = "Metingen en voorstellen", Bo = "Bèta · observeren en valideren", Io = "Tarief geldig", Zo = "Beschikbare weersverwachting", Lo = "Bestaande handmatige override houdt voorrang.", qo = "Nieuwe zone", Go = "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.", Fo = "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.", Jo = { comfort: "Comfortperiode", night: "Nachtverlaging", away: "Bevestigd afwezig", vacation: "Vakantie", manual_override: "Handmatige override", summer: "Zomerstand", open_window: "Open raam", frost: "Vorstbescherming", missing_temperature: "Temperatuur ontbreekt", air_quality: "Luchtkwaliteit heeft voorrang", shower_or_humidity: "Douche, koken of vochtvraag", drying: "Badkamer droogt", dry: "Droge toestand bevestigd", base_ventilation: "Noodzakelijke basisventilatie", missing_sensors: "Terugval bij sensorstoring", boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren", minimum_switch_interval: "Minimale schakeltijd", shadow: "Shadow Mode", monitoring: "Monitoring", paused: "Gepauzeerd", not_armed: "Geen fysieke aanstuurbevoegdheid", advice: "Advies", automatic: "Automatisch", sensor_unavailable_or_stale: "Ontbrekende of oude meting", competing_controller: "Andere regeling bezit dit apparaat", entity: "Sensor of handmatige prijs", zephyr: "ZEPHYR · all-in kwartierprijzen", source_missing: "Bron bestaat niet", source_unavailable: "Bron is onbekend of niet beschikbaar", source_invalid: "Ongeldige waarde of eenheid", source_timestamp_invalid: "Ongeldige meettijd", source_stale: "Laatste rapportage is te oud", insufficient_sources: "Onvoldoende geldige bronnen", analysis_only: "Alleen meten · telt niet mee voor sturing", simulation: "Simulatie geregistreerd", skipped: "Overgeslagen", approval_required: "Wacht op keuze", zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief", zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie", zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar", notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel", notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel", service_failed: "Aanroep mislukt; bevoegdheid ingetrokken", source_jump: "Plotselinge meetsprong", source_flatline_suspected: "Langdurig exact gelijk; controleer bron", source_outlier: "Uitschieter tegenover overeenstemmende bronnen", source_disagreement: "Bronnen verschillen sterk", shared_physical_source: "Zelfde apparaat; niet dubbel meegeteld", sustained_source_outage: "Bron langdurig onbruikbaar", manual_control: "Handbediening heeft tijdelijk voorrang", manual_user: "Handmatig door gebruiker", external_or_device: "Ander systeem of apparaatbediening", none: "Geen externe regeling opgegeven", unknown: "Onbekend; eerst controleren", node_red: "Node-RED (opgegeven)", other: "Ander extern systeem (opgegeven)", observation_only: "Alleen meten", weekly_schedule: "Weekprogramma", predictive_start: "Geleerd voorverwarmen", predictive_stop: "Geleerd eerder stoppen", learning: "Nog aan het leren", insufficient_response_samples: "Meer opwarm- en afkoelmetingen nodig", insufficient_temperature_spread: "Meer variatie in temperatuur nodig", model_not_identifiable: "Modelparameters nog niet onderscheidbaar", response_coefficients_unphysical: "Model voldoet nog niet aan natuurkundige grenzen", heating: "Verwarming", loss: "Warmteverlies", wind_loss: "Windafhankelijk verlies", cloud_solar_proxy: "Zonbenadering uit bewolking", insufficient_drying_samples: "Meer betrouwbare droogmetingen nodig", drying_conditions_changed: "Ventilatiestand of meetdekking veranderde", drying_trend_unreliable: "Nog geen betrouwbare droogtrend", no_drying_episode: "Nog geen geschikte vocht-episode", observed_drying: "Verwachte daling bij huidige gemeten ventilatie", shower_sensor: "Bestaande douche-detectie", humidity_inferred: "Afgeleid uit vocht; douche niet bewezen", observation_gap: "Onderbroken meetreeks", episode_timeout: "Episode langer dan vier uur; controle nodig", drying_slower_than_reference: "Drogen duurt langer dan de geleerde referentie", ventilator_power_anomaly: "Afwijkend ventilatorvermogen bij dezelfde stand", insufficient_complete_days: "Nog onvoldoende volledige, vergelijkbare dagen", outliers_reduce_coverage: "Te weinig dagen na uitschietercontrole", no_fit: "Nog geen bruikbaar referentiemodel", nonpositive_slope: "Referentiemodel nog niet plausibel", learn_stage_power_first: "Ventilatorvermogen per stand wordt nog geleerd", phone: "Telefoon", panel: "Paneel", pending: "Wacht op terugmelding", confirmed: "Werkelijke instelling bevestigd", unconfirmed: "Instelling niet bevestigd; controleer apparaat", failed: "Aanroep mislukt", authority_revoked: "Automatische bevoegdheid wordt ingetrokken", existing_controllers_retained: "Bestaande regelingen blijven bestaan", recorded_history_retained: "Gemeten historie blijft bewaard", learning_context_changed: "Modelcontext verandert; nieuwe kalibratie nodig", observe: "Alleen observeren", planned_return: "Geplande thuiskomst", calendar: "Agenda", manual_operations: "Handmatige bedieningen", manual_raised_with_advice: "Zelf hoger gezet met advies", manual_raised_without_advice: "Zelf hoger gezet zonder advies", proposals: "Adviesvoorstellen", accepted: "Geaccepteerd", expired: "Geen reactie / verlopen", external_journal_writer: "Andere dagboek- of exportschrijver actief", export_outcome_uncertain: "Exportontvangst onzeker; controleer werkblad", tariff_unavailable: "Tarief nog niet beschikbaar", tariff_source_missing: "De ingestelde tariefbron ontbreekt", tariff_unit_invalid: "De tariefbron heeft een onjuiste eenheid", tariff_source_unavailable: "De tariefbron is nog niet beschikbaar; er wordt geen prijs aangenomen", tariff_validity_unknown: "De geldigheidsperiode van dit tarief is onbekend of verlopen", tariff_value_invalid: "De tariefbron levert geen geldig bedrag", motion_supported: "Met bewegingsbewijs", external: "Externe bron", motion_supported_shower: "Beweging en natte aanwijzingen", shower_maximum_reached: "Maximale doucheduur bereikt", shower_no_recent_motion: "Geen recente positieve beweging", shower_wet_evidence_ended: "Water/vochtstijging gestopt", awaiting_motion: "Geen recente beweging", awaiting_wet_evidence: "Geen voldoende natte aanwijzingen" }, Yo = "Verdieping", Ko = "Begane grond", Xo = "Eerste verdieping", Qo = "Zolder", er = "Niet ingedeeld", tr = "Deze zone gebruiken voor aansturing", ir = "Sturen op deze zones", sr = "Geen selectie: alle ingeschakelde zones tellen mee.", nr = "Sensoren combineren", ar = "Gemiddelde", or = "Mediaan", rr = "Minimaal geldige bronnen", lr = "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.", cr = "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.", dr = "Alleen keuzes in dit paneel", hr = "Geïnstalleerd", pr = "Nieuwste", ur = "Update beschikbaar", mr = "Bijgewerkt", gr = "Versiecontrole via Marketplace niet beschikbaar", fr = "Wijzigingen", vr = "Aanvragen gelden voor deze sessie. Herstart, modus- of configuratiewijziging trekt de bevoegdheid in. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.", $r = "Shadow Mode · alleen simulatie", _r = "Fysieke aanstuurbevoegdheid zonder notificaties", br = "Fysieke aanstuurbevoegdheid met notificaties (actionable)", wr = "Actieve keuze", yr = "Voorstel", xr = "Shadow-test", kr = "Simuleren", zr = "Uitvoeren", Sr = "Overslaan", Ar = "Geldig tot", Er = "Keuzenotificatie testen (simulatie)", Cr = "Telt mee", jr = "Telt niet mee", Mr = "Meetleeftijd / toegestaan", Nr = "Elektriciteit · ZEPHYR", Dr = "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.", Or = "Verdieping weergeven", Pr = "Alle verdiepingen", Tr = "Bronvertrouwen (laagste)", Rr = "Handbediening tot", Vr = "Volgende geplande instelling", Ur = "Voorverwarmen", Hr = "Woningrespons", Wr = "Droogmodel", Br = "voltooide vocht-episoden", Ir = "Geleerde nadroogtijd", Zr = "Voorspelling getoetst", Lr = "Binnen onzekerheidsband", qr = "Regeling/eigenaar", Gr = "Gecontroleerd", Fr = "Nog niet gecontroleerd", Jr = "Mogelijke sturing", Yr = "Handpauze opheffen", Kr = "Bronnen per ruimte en verdieping", Xr = "spreiding", Qr = "Praktijktest meldingen", el = "Gebruik een keuzenotificatie-test bij een zone. Simuleren en overslaan veranderen geen apparaten. Laat ook een test verlopen. De telefoontest is pas bevestigd als de keuze vanaf de telefoon is ontvangen.", tl = "Aan meldingsdienst afgegeven", il = "Simulatie gekozen", sl = "Overslaan gekozen", nl = "Verlopen voorstel", al = "Nog niet getest", ol = "Een geslaagde notify-aanroep bewijst nog geen ontvangst op de telefoon. Paneelkeuzes en telefoonkeuzes worden apart gelogd.", rl = "Voorstel en werkelijke uitvoering", ll = "Status", cl = "Nog geen automatische apparaatopdrachten verstuurd. Handbediening blijft apart herkenbaar.", dl = "Douche- en vochtgeschiedenis", hl = "Piek", pl = "Droogtijd", ul = "Verbruik en referentie", ml = "Alleen volledige dagen met voldoende meter-, weer- en contextdekking tellen mee. De referentie gebruikt eerdere dagen met vergelijkbare aanwezigheid en comfort. Een verschil is geen bewezen besparing; zonder referentieprofiel blijft het euroverschil onbekend.", gl = "gekwalificeerde dagen", fl = "Verschil met referentie", vl = "Referentie vóór", $l = "Onzekerheidsband referentie", _l = "Toetsing zonder toekomstige trainingsdata", bl = "dagen", wl = "Dag", yl = "Meetdekking per dag", xl = "Meter", kl = "Weer", zl = "Aanwezigheid/comfort", Sl = "Volledig", Al = "Onvolledig", El = "Gemeten vermogen per ventilatiestand", Cl = "Weekprogramma, thuiskomst en eigenaarschap", jl = "Agenda voor deze zone", Ml = "Betekenis actieve agenda-afspraak", Nl = "Geplande thuiskomst", Dl = "Gewenst bij thuiskomst", Ol = "Externe aansturing", Pl = "Ik heb het eigenaarschap van dit apparaat gecontroleerd", Tl = "Alleen observeren is standaard. Een afspraak betekent pas afwezigheid of comfort als je dat hier expliciet kiest. Datums volgen de Home Assistant-tijdzone.", Rl = "Bestaande HA-acties worden op entiteit, groep, apparaat, ruimte, verdieping en label gecontroleerd. Node-RED en andere externe systemen moet je zelf aangeven; onbekend eigenaarschap blokkeert automatische sturing.", Vl = "Weekprogramma van deze zone", Ul = "Tijdvak toevoegen", Hl = "Vanaf", Wl = "Tot", Bl = "Ma", Il = "Di", Zl = "Wo", Ll = "Do", ql = "Vr", Gl = "Za", Fl = "Zo", Jl = "Installatiewizard", Yl = "Alle instellingen", Kl = "Bronnen", Xl = "Ruimtes", Ql = "Regelingen", ec = "Broncontrole", tc = "Gevolgen", ic = "De wizard geeft voorstellen en schakelt niets in. Instellingen worden pas bewaard met Instellingen opslaan; automatische aansturing blijft daarna uit.", sc = "Gevonden ruimtes en bronnen", nc = "Geen bruikbare ruimtebronnen gevonden", ac = "Vorige", oc = "Volgende", rc = "onderdelen", lc = "Gevolgen van wijzigingen", cc = "Wijzigingen bekijken", dc = "Geen wijzigingen", hc = "Onderhoud en aandachtspunten", pc = "Geen onderhoudssignalen uit de beschikbare metingen.", uc = "Thermostaat · handbediening", mc = "Deze kaart bedient de bestaande thermostaat rechtstreeks wanneer jij iets instelt. Automatische THERMIS-sturing blijft apart geregeld. Een handmatige wijziging krijgt voorrang.", gc = "Handmatig gewenst", fc = "Bestaande thermostaat instellen", vc = "Waterverbruik en douche", $c = "Dit is de watermeter van de hele woning, geen afzonderlijke douchemeting. De grafiek toont debiet en beide douchebronnen.", _c = "Water vandaag", bc = "Waterstroom", wc = "Tekststatus douche", yc = "Douche-detectie", xc = { general: "Algemeen", advanced: "Geavanceerd", sources: "Bronnen", tariffs: "Tarieven", comfort: "Comfort en planning", model: "Leren en referentie", zones: "Zones", ventilation: "Ventilatie", drying: "Drogen", air_quality: "Luchtkwaliteit", physics: "Woning en luchtstromen", airflow: "Luchtstromen", safety: "Veiligheid", journal: "Gasdagboek en export", previous_model: "Vorige modellen vergelijken", shower: "Douche-inschatting en bewegingsbewijs" }, kc = {
  plan: pa,
  control: ua,
  savings: ma,
  settings: ga,
  diagnostics: fa,
  shadow: va,
  refresh: $a,
  loading: _a,
  error: ba,
  empty: wa,
  observed: ya,
  predicted: xa,
  forecast_missing: ka,
  outside: za,
  price: Sa,
  presence: Aa,
  shower: Ea,
  vacation: Ca,
  unknown: ja,
  yes: Ma,
  no: Na,
  temperature: Da,
  humidity: Oa,
  co2: Pa,
  voc: Ta,
  desired: Ra,
  actual: Va,
  reason: Ua,
  blocked: Ha,
  override: Wa,
  minutes: Ba,
  apply: Ia,
  clear: Za,
  save: La,
  search: qa,
  export: "Configuratie exporteren",
  import_config: Ga,
  reset: Fa,
  zone: Ja,
  add: Ya,
  remove: Ka,
  name: Xa,
  actuator: Qa,
  window: eo,
  select_options: to,
  number_min: io,
  number_max: so,
  area: no,
  device: ao,
  duration: oo,
  coverage: ro,
  no_savings: lo,
  consumption: co,
  cost: ho,
  reference: po,
  csv: uo,
  diagnostic_export: mo,
  mode: go,
  armed: fo,
  issues: vo,
  events: $o,
  safe: _o,
  no_issues: bo,
  no_events: wo,
  now: yo,
  source: xo,
  help: ko,
  unit: zo,
  recommended: So,
  allowed: Ao,
  imported: Eo,
  saved: Co,
  failed: jo,
  confirm_reset: Mo,
  no_entry: No,
  future: Do,
  past: Oo,
  heat_loss: Po,
  drying: To,
  model: Ro,
  samples: Vo,
  ready: Uo,
  not_ready: Ho,
  table: Wo,
  beta: Bo,
  tariff_period: Io,
  weather: Zo,
  manual: Lo,
  default_name: qo,
  mode_notice: Go,
  forecast_disclaimer: Fo,
  reasons: Jo,
  floor: Yo,
  begane_grond: Ko,
  eerste_verdieping: Xo,
  zolder: Qo,
  unassigned: er,
  control_enabled: tr,
  control_zones: ir,
  all_when_empty: sr,
  aggregation: nr,
  mean: ar,
  median: or,
  minimum_sources: rr,
  source_age_help: lr,
  date_example: cr,
  panel_only: dr,
  installed: hr,
  latest: pr,
  update_available: ur,
  up_to_date: mr,
  version_unavailable: gr,
  release_notes: fr,
  authority_help: vr,
  authority_shadow: $r,
  authority_without_notifications: _r,
  authority_with_notifications: br,
  active_authority: wr,
  proposal: yr,
  simulation: xr,
  simulate: kr,
  execute: zr,
  skip: Sr,
  expires: Ar,
  test_notification: Er,
  included: Cr,
  excluded: jr,
  sample_age: Mr,
  electricity_zephyr: Nr,
  active_control_notice: Dr,
  display_floor: Or,
  all_floors: Pr,
  source_confidence: Tr,
  manual_until: Rr,
  next_target: Vr,
  preheat_lead: Ur,
  response_model: Hr,
  drying_model: Wr,
  completed_episodes: Br,
  learned_tail: Ir,
  forecast_validation: Zr,
  band_coverage: Lr,
  control_owner: qr,
  reviewed: Gr,
  not_reviewed: Fr,
  uncertain_targets: Jr,
  resume_program: Yr,
  source_overview: Kr,
  spread: Xr,
  practice: Qr,
  practice_help: el,
  practice_sent: tl,
  practice_accepted: il,
  practice_skipped: sl,
  practice_expired: nl,
  not_tested: al,
  phone_delivery_meaning: ol,
  action_verification: rl,
  status: ll,
  no_physical_actions: cl,
  shower_history: dl,
  peak: hl,
  drying_time: pl,
  reference_comparison: ul,
  reference_help: ml,
  qualified_days: gl,
  reference_difference: fl,
  reference_before: vl,
  reference_band: $l,
  walk_forward: _l,
  days: bl,
  day: wl,
  data_coverage: yl,
  meter_coverage: xl,
  weather_coverage: kl,
  context_coverage: zl,
  complete: Sl,
  partial: Al,
  stage_power: El,
  planning_and_ownership: Cl,
  zone_calendar: jl,
  calendar_policy: Ml,
  planned_return: Nl,
  return_target: Dl,
  external_controller: Ol,
  ownership_reviewed: Pl,
  calendar_help: Tl,
  ownership_help: Rl,
  weekly_schedule: Vl,
  add_schedule: Ul,
  from: Hl,
  until: Wl,
  mon: Bl,
  tue: Il,
  wed: Zl,
  thu: Ll,
  fri: ql,
  sat: Gl,
  sun: Fl,
  setup_wizard: Jl,
  all_settings: Yl,
  wizard_sources: Kl,
  wizard_zones: Xl,
  wizard_owners: Ql,
  wizard_check: ec,
  wizard_review: tc,
  wizard_unsaved: ic,
  discovered_rooms: sc,
  no_candidates: nc,
  previous: ac,
  next: oc,
  items: rc,
  settings_impact: lc,
  preview_changes: cc,
  no_changes: dc,
  maintenance: hc,
  no_maintenance: pc,
  direct_thermostat: uc,
  direct_thermostat_help: mc,
  manual_temperature: gc,
  set_existing_thermostat: fc,
  water_consumption: vc,
  household_water_help: $c,
  water_today: _c,
  water_flow: bc,
  shower_status: wc,
  shower_detection: yc,
  groups: xc
}, ve = { nl: kc, en: ha };
function I(r) {
  return r?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function Z(r, e, t = {}) {
  const i = (n) => {
    let o = n;
    for (const c of e.split(".")) {
      if (o === null || typeof o != "object") return;
      o = o[c];
    }
    return typeof o == "string" ? o : void 0;
  };
  return (i(ve[r]) ?? i(ve.en) ?? e).replace(
    /\{(\w+)\}/g,
    (n, o) => o in t ? String(t[o]) : n
  );
}
function zc(r, e) {
  let t = r.trim().replace(/\s/g, "");
  if (!t || ((new Intl.NumberFormat(e).format(1.5).includes(",") ? "," : ".") === "," ? t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : t = t.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(t))) return null;
  const s = Number(t);
  return Number.isFinite(s) ? s : null;
}
function $e(r, e) {
  if (!r || !/(Z|[+-]\d{2}:\d{2})$/.test(r)) return r;
  const t = new Date(r);
  if (!Number.isFinite(t.getTime())) return "";
  const i = Object.fromEntries(new Intl.DateTimeFormat("sv-SE", {
    timeZone: e,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(t).map((s) => [s.type, s.value]));
  return `${i.year}-${i.month}-${i.day}T${i.hour}:${i.minute}`;
}
function Y(r, e, t, i, s, n = 900) {
  const o = [];
  let c = [], h = null;
  for (const p of r)
    p.at < e || p.at > t || ((p.value === null || !Number.isFinite(p.value) || h !== null && p.at - h > 7200) && (c.length && o.push(c.join(" ")), c = []), p.value !== null && Number.isFinite(p.value) && c.push(`${((p.at - e) / (t - e) * n).toFixed(2)},${(180 - (p.value - i) / (s - i || 1) * 160).toFixed(2)}`), h = p.at);
  return c.length && o.push(c.join(" ")), o;
}
class Sc extends w {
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
    this.styles = M`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--accent,#c35b21);stroke-width:2.5;fill:none}.predicted{stroke:var(--accent,#c35b21);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:#788a89;stroke-dasharray:3 5;fill:none}.band{fill:var(--accent,#c35b21);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:#2082ad;opacity:.10}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
  }
  render() {
    const e = this.plotWidth, t = this.history.filter((l) => l.zone === this.zone), i = this.forecast, s = this.metric === "water_flow" ? this.now : this.now + this.hours * 3600 / 2, n = s - this.hours * 3600, o = t.map((l) => ({ at: l.at, value: this.metric === "temperature" ? l.temperature ?? null : this.metric === "water_flow" ? l.water_flow ?? null : l.humidity ?? null })), c = i.map((l) => ({ at: Date.parse(l.at) / 1e3, value: (this.metric === "temperature" ? l.temperature : l.humidity) ?? null })), h = [...o, ...c, ...i.flatMap((l) => [{ at: Date.parse(l.at) / 1e3, value: l.low }, { at: Date.parse(l.at) / 1e3, value: l.high }])].filter((l) => l.at >= n && l.at <= s).flatMap((l) => l.value === null ? [] : [l.value]), p = h.length ? Math.floor(Math.min(...h) - 2) : 0, m = h.length ? Math.ceil(Math.max(...h) + 2) : 100, u = Y(o, n, s, p, m, e), v = Y(c, n, s, p, m, e), $ = Y(t.map((l) => ({ at: l.at, value: this.metric === "temperature" ? l.desired : this.metric === "water_flow" ? null : l.humidity_target ?? null })), n, s, p, m, e), x = i.filter((l) => Date.parse(l.at) / 1e3 >= n && Date.parse(l.at) / 1e3 <= s), ne = x.map((l) => ({ at: Date.parse(l.at) / 1e3, value: l.high })).concat([...x].reverse().map((l) => ({ at: Date.parse(l.at) / 1e3, value: l.low }))).map((l) => `${(l.at - n) / (s - n) * e},${180 - (l.value - p) / (m - p || 1) * 160}`).join(" "), U = [];
    for (let l = 0; l < t.length; l++) {
      const _ = t[l], A = Math.min(s, _.at + 180, t[l + 1]?.at ?? this.now);
      if (A <= n || _.at > s) continue;
      const b = U.at(-1), W = _.shower_evidence === "motion_supported_inference" ? _.shower : null, ae = _.shower_status ?? null;
      b && b.shower === W && b.status === ae && _.at - b.end <= 300 ? b.end = A : U.push({ at: Math.max(n, _.at), end: A, shower: W, status: ae });
    }
    const N = (l) => new Date(l * 1e3).toLocaleString(this.locale, { timeZone: this.timezone, weekday: "short", hour: "2-digit", minute: "2-digit" });
    return a`<svg viewBox=${`-42 0 ${e + 80} 285`} role="img" aria-label=${this.metric} @pointermove=${(l) => {
      const _ = l.currentTarget.getBoundingClientRect(), A = n + (l.clientX - _.left) / _.width * (s - n), b = [...o, ...c].filter((H) => H.value !== null).sort((H, W) => Math.abs(H.at - A) - Math.abs(W.at - A))[0];
      this.hover = b ? `${N(b.at)} · ${b.value?.toFixed(1)} ${this.metric === "temperature" ? "°C" : this.metric === "water_flow" ? "L/min" : "%"}` : "";
    }}>
   ${[0, 1, 2, 3, 4].map((l) => f`<line x1="0" x2=${e} y1=${20 + l * 40} y2=${20 + l * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24 + l * 40}>${(m - (m - p) * l / 4).toFixed(0)}</text>`)}
   ${t.filter((l) => l.at >= n && l.at <= s && (l.shower || l.heating || l.presence === !1)).map((l) => f`<rect class="event" x=${(l.at - n) / (s - n) * e} y="20" width=${Math.max(1, 60 / (s - n) * e)} height="160"><title>${l.shower ? "Shower" : l.heating ? "Heating" : "Away"} · ${N(l.at)}</title></rect>`)}
   ${ne ? f`<polygon class="band" points=${ne}/>` : ""}
   ${$.map((l) => f`<polyline class="target" points=${l}/>`)}${u.map((l) => f`<polyline class="measured" points=${l}/>`)}${v.map((l) => f`<polyline class="predicted" points=${l}/>`)}
   <line class="now" x1=${(this.now - n) / (s - n) * e} x2=${(this.now - n) / (s - n) * e} y1="16" y2="185"/>
   ${(e < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((l) => f`<text class="axis" x=${l * e / 4} y="207" text-anchor=${l === 0 ? "start" : l === 4 ? "end" : "middle"}>${N(n + (s - n) * l / 4)}</text>`)}
   <text class="axis" x="-38" y="239">${this.locale.startsWith("nl") ? "Douche" : "Shower"}</text>
   ${U.map((l) => f`<rect x=${(l.at - n) / (s - n) * e} y="226" width=${Math.max(1, (l.end - l.at) / (s - n) * e)} height="16" fill=${l.shower === !0 ? "#2082ad" : l.shower === !1 ? "#88918d" : "#ce9e30"} opacity=".55"><title>${this.locale.startsWith("nl") ? "Douche-detectie" : "Shower detection"}: ${l.shower === null ? this.locale.startsWith("nl") ? "Onbeoordeeld (oude bron)" : "Unassessed (old source)" : l.shower ? "on" : "off"} · ${N(l.at)}</title></rect>`)}
   <text class="axis" x="-38" y="263">${this.locale.startsWith("nl"), "Status"}</text>
   ${U.map((l) => f`<rect x=${(l.at - n) / (s - n) * e} y="250" width=${Math.max(1, (l.end - l.at) / (s - n) * e)} height="16" fill="#2082ad" opacity=${l.status ? ".15" : ".04"}><title>${l.status ?? (this.locale.startsWith("nl") ? "Onbekend" : "Unknown")} · ${N(l.at)}</title></rect>${(l.end - l.at) / (s - n) * e > 85 ? f`<text class="axis" x=${(l.at - n) / (s - n) * e + 3} y="262">${l.status ?? "?"}</text>` : ""}`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
  }
}
customElements.get("aeris-timeline") || customElements.define("aeris-timeline", Sc);
const g = "aeris", _e = g;
function K(r, e, t) {
  const i = URL.createObjectURL(new Blob([e], { type: t })), s = document.createElement("a");
  s.href = i, s.download = r, s.click(), setTimeout(() => URL.revokeObjectURL(i), 2e3);
}
class Ac extends w {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "plan", this.entry = "", this.error = "", this.draft = {}, this.query = "", this.hours = 2, this.notice = "", this.busy = !1, this.selectedControl = "shadow", this.floorFilter = "", this.wizardStep = -1, this.settingsSection = "general", this.controlEdited = !1, this.fetching = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, narrow: { type: Boolean }, panel: { attribute: !1 }, data: { state: !0 }, view: { state: !0 }, entry: { state: !0 }, error: { state: !0 }, settingsView: { state: !0 }, draft: { state: !0 }, query: { state: !0 }, hours: { state: !0 }, notice: { state: !0 }, busy: { state: !0 }, selectedControl: { state: !0 }, floorFilter: { state: !0 }, wizardStep: { state: !0 }, impact: { state: !0 }, setupView: { state: !0 }, settingsSection: { state: !0 } };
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
      const i = await this.ws("mutate", { action: e, data: t });
      e === "control" && (this.controlEdited = !1), this.notice = i.blocked ? this.reason(i.blocked) : this.tr("saved"), await this.load(), this.view === "settings" && await this.loadSettings();
    } catch (i) {
      this.error = String(i.message ?? i);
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
  updateZone(e, t, i) {
    this.change("zones", this.zones().map((s, n) => n === e ? { ...s, [t]: i } : s));
  }
  static {
    this.styles = [Xe, M`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#2475bb;--tint:#eaf3ff}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.source-ok{color:var(--z-good-text);font-weight:600}.source-attention{color:var(--z-bad-text);font-weight:600}.reset-field{min-height:28px;padding:2px 6px;font-size:12px;border:0;text-decoration:underline}.owner-details>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.automatic-advice{border-left:3px solid var(--z-border);padding-left:12px;margin:18px 0}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `, Je];
  }
  render() {
    const e = this.data;
    return a`<header class="app-header"><div class="brand">${Fe(g)}<h1>${g.toUpperCase()}</h1></div><nav class="app-tabs" aria-label="Navigation">${["plan", "control", "savings", "settings", "diagnostics"].map((t) => a`<button class=${this.view === t ? "active" : ""} aria-current=${this.view === t ? "page" : d} @click=${() => this.view = t}>${t === "control" ? this.lang === "nl" ? "Ventilatie" : "Ventilation" : this.tr(t)}</button>`)}</nav><div class="header-tools"><span class="header-status" title=${e?.armed ? this.reason(e.mode) : this.tr("shadow")}>${e?.armed ? this.reason(e.mode) : "Shadow Mode"}</span><button class="header-refresh" aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button><details class="version-details"><summary aria-label=${this.lang === "nl" ? "Versie en updates" : "Version and updates"}>v${e?.version ?? "—"}</summary><div class="version-popover"><strong>${g.toUpperCase()}</strong><p>${this.tr("beta")}</p>${this.versionCheck()}</div></details></div></header><main>
  ${this.error ? a`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : d}${this.notice ? a`<p class="banner" role="status">${this.notice}</p>` : d}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "savings" ? this.savings(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : a`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${g.toUpperCase()} · ${e?.armed ? this.reason(e.mode) : this.tr("safe")} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
  }
  metric(e, t, i = "") {
    return a`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, i)}</div></div>`;
  }
  contextSources() {
    return a`<aeris-context-sources .cvEntities=${this.data?.cv_comparison_sources ?? []} .hass=${this.hass} .entities=${this.data?.inspection_sources ?? this.settingsView?.settings?.inspection_sources ?? []}></aeris-context-sources>`;
  }
  waterView(e) {
    return a`<section class="card"><h2>${this.tr("water_consumption")}</h2><p class="muted">${this.tr("household_water_help")}</p><div class="grid">${this.metric(this.tr("water_today"), e.water?.today_source === "existing_daily_counter" ? e.water.today_liters : e.water?.observed_liters, "L")}${this.metric(this.tr("water_flow"), e.water?.flow_l_min, "L/min")}</div><p>${this.tr("shower_status")}: ${e.water?.status ?? this.tr("unknown")} · ${this.tr("shower_detection")}: ${this.bool(e.shower)}</p>${e.shower_detection ? a`<p class="muted">${this.reason(e.shower_detection.reason)}${e.shower_detection.maximum_minutes ? a` · max. ${e.shower_detection.maximum_minutes} min` : d}. ${this.lang === "nl" ? "Oude detectie zonder opgeslagen bewegingsbewijs is als onbeoordeeld gemarkeerd." : "Old detection without retained motion evidence is marked unassessed."}</p>` : d}${e.zones[0] ? a`<aeris-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${[]} .zone=${e.zones[0].id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"water_flow"} .locale=${this.lang}></aeris-timeline>` : d}</section>`;
  }
  zoneInsights(e) {
    const t = Object.values(e.samples ?? {}).filter((s) => s.sources.length), i = t.length ? Math.min(...t.map((s) => s.confidence ?? 0)) : null;
    return a`
 <div class="row"><span class="pill">${this.tr("source_confidence")}: ${this.num(i === null ? null : i * 100, "%")}</span>${e.manual_hold ? a`<span class="pill">${this.tr("manual_until")}: ${this.clock(e.manual_hold.until * 1e3)}</span>` : d}</div>
 ${e.planning?.next ? a`<p class="muted">${this.tr("next_target")}: ${this.clock(e.planning.next.at)} · ${this.num(e.planning.next.target, "%")}${e.planning.lead_minutes !== null && e.planning.lead_minutes !== void 0 ? a` · ${this.tr("preheat_lead")}: ${this.num(e.planning.lead_minutes, "min")}` : d}</p>` : d}
 ${e.environment_model ? a`<p class="muted">${this.tr("response_model")}: ${this.reason(e.environment_model.reason)} · ${e.environment_model.samples ?? 0} ${this.tr("samples")}${e.environment_model.features?.length ? a` · ${e.environment_model.features.map((s) => this.reason(s)).join(", ")}` : d}</p>` : d}
 ${e.drying_model ? a`<p class="muted">${this.tr("drying_model")}: ${this.reason(e.drying_model.model?.reason ?? "learning")} · ${e.drying_model.completed_samples ?? 0} ${this.tr("completed_episodes")}${e.drying_model.learned_minutes !== null && e.drying_model.learned_minutes !== void 0 ? a` · ${this.tr("learned_tail")}: ${this.num(e.drying_model.learned_minutes, "min")}` : d}</p>` : d}
 ${e.forecast_validation ? a`<p class="muted">${this.tr("forecast_validation")}: ${e.forecast_validation.samples} ${this.tr("samples")} · MAE ${this.num(e.forecast_validation.mae, e.forecast_validation.unit)} · ${this.tr("band_coverage")}: ${this.num(e.forecast_validation.band_coverage === null ? null : e.forecast_validation.band_coverage * 100, "%")}</p>` : d}
 ${e.owners ? a`<p class="muted">${this.lang === "nl" ? "Regeling" : "Controller"}: ${e.owners.owners.map((s) => this.entityName(s)).join(", ") || (e.actuator ? this.lang === "nl" ? "Eigenaar nog niet bevestigd" : "Owner not confirmed" : this.lang === "nl" ? "Alleen meten" : "Observation only")}${e.actuator ? a`<br>${this.lang === "nl" ? "Automatische overname" : "Automatic handover"}: ${this.tr(e.owners.reviewed && !e.owners.blocked ? "reviewed" : "not_reviewed")}. ${e.owners.uncertain.length ? this.lang === "nl" ? "Details van onzekere verwijzingen staan in Diagnose." : "Uncertain reference details are in Diagnostics." : ""}` : d}</p>` : d}
 ${e.manual_hold && this.hass?.user?.is_admin ? a`<button ?disabled=${this.busy} @click=${() => this.mutate("resume_zone", { zone: e.id })}>${this.tr("resume_program")}</button>` : d}`;
  }
  clock(e) {
    return new Date(e).toLocaleString(this.lang, { timeZone: this.data?.timezone ?? this.settingsView?.timezone ?? "UTC" });
  }
  overview(e) {
    return a`<section class="card"><h2>${this.tr("source_overview")}</h2><div class="zone-fields">${this.visibleZones(e).map((t) => a`<div><h3>${t.name || t.id}</h3><span>${t.floor ? this.tr(t.floor) : this.tr("unassigned")}</span>${Object.entries(t.samples ?? {}).filter(([, i]) => i.sources.length).map(([i, s]) => a`<p class="muted">${this.tr(i)}: <span class=${s.valid_sources === s.sources.length ? "source-ok" : "source-attention"}>${s.valid_sources === s.sources.length ? "✓" : "⚠"} ${s.valid_sources}/${s.sources.length}${s.valid_sources === s.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.num(s.spread, i === "temperature" ? "°C" : i === "co2" ? "ppm" : i === "voc" ? "µg/m³" : "%")} ${this.tr("spread")}</p>`)}</div>`)}</div></section>`;
  }
  practiceView(e) {
    return a`<section class="card"><h2>${this.tr("practice")}</h2><p>${this.tr("practice_help")}</p><div class="zone-fields">${["sent", "accepted", "skipped", "expired"].map((t) => {
      const i = e.practice?.[t];
      return a`<div class="stat"><span>${this.tr("practice_" + t)}</span><strong>${i?.verified ? this.clock(i.at) + (i.via ? " · " + this.reason(i.via) : "") : this.tr("not_tested")}</strong></div>`;
    })}</div><p class="muted">${this.tr("phone_delivery_meaning")}</p></section>`;
  }
  auditView(e) {
    return a`${this.practiceView(e)}<section class="card"><h2>${this.tr("action_verification")}</h2>${e.action_audit?.length ? a`<div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("desired")}</th><th>${this.tr("actual")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${[...e.action_audit].reverse().map((t) => a`<tr><td>${this.clock(t.sent_at * 1e3)}</td><td>${e.zones.find((i) => i.id === t.zone)?.name ?? t.zone}</td><td>${this.num(t.requested)}</td><td>${this.num(t.actual)}</td><td>${this.reason(t.status)}</td></tr>`)}</tbody></table></div>` : a`<p>${this.tr("no_physical_actions")}</p>`}</section>${e.shower_history?.length ? a`<section class="card"><h2>${this.tr("shower_history")}</h2>${[...e.shower_history].reverse().slice(0, 10).map((t) => a`<p>${e.zones.find((i) => i.id === t.zone)?.name ?? t.zone} · ${this.clock(t.started * 1e3)} · ${this.tr("peak")}: ${this.num(t.peak, "%")} · ${this.tr("drying_time")}: ${this.num(t.dry_minutes, "min")} · ${this.reason(t.origin)} · ${this.reason(t.reason ?? "learning")}</p>`)}</section>` : d}`;
  }
  ownershipDetails(e) {
    return a`<section class="card"><h2>${this.lang === "nl" ? "Regelverantwoordelijkheid · details" : "Controller ownership · details"}</h2><p class="muted">${this.lang === "nl" ? "Onzekere verwijzingen zijn geen bewijs dat een automatisering dit apparaat bedient. Ze blijven wel blokkeren totdat sturing expliciet is beoordeeld." : "Uncertain references are not proof that an automation controls this device. They remain blocking until ownership is explicitly reviewed."}</p>${e.zones.filter((t) => t.actuator && t.owners).map((t) => a`<details class="owner-details"><summary>${t.name} · ${t.owners?.owners.length ?? 0} ${this.lang === "nl" ? "gevonden" : "found"} · ${t.owners?.uncertain.length ?? 0} ${this.lang === "nl" ? "onzeker" : "uncertain"}</summary><p>${t.owners?.owners.map((i) => this.entityName(i)).join(", ") || "—"}</p><p>${t.owners?.uncertain.map((i) => this.entityName(i)).join(", ") || "—"}</p></details>`)}</section>`;
  }
  maintenanceView(e) {
    return a`<section class="card"><h2>${this.tr("maintenance")}</h2>${e.maintenance?.length ? e.maintenance.map((t) => a`<p class="banner">${this.reason(t.code)} · ${t.entity ? this.entityName(t.entity) : e.zones.find((i) => i.id === t.zone)?.name ?? ""}${t.minutes !== void 0 ? a` · ${this.num(t.minutes, "min")}` : d}</p>`) : a`<p class="good">${this.tr("no_maintenance")}</p>`}</section>`;
  }
  referenceView(e) {
    const t = e.reference;
    return a`<section class="card"><h2>${this.tr("reference_comparison")}</h2><p>${this.tr("reference_help")}</p><p>${this.reason(t?.reason ?? "learning")} · ${t?.qualified_days ?? 0}/${t?.required_days ?? 15} ${this.tr("qualified_days")}</p>${t?.comparison ? a`<div class="grid">${this.metric(this.tr("observed"), t.comparison.observed, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference"), t.comparison.reference, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference_difference"), t.comparison.difference, t.comparison.unit ?? "m³")}</div><p class="muted">${t.comparison.day} · ${this.tr("reference_before")}: ${t.comparison.reference_before} · ${this.tr("reference_band")}: ${this.num(t.comparison.low)}–${this.num(t.comparison.high, t.comparison.unit ?? "m³")}</p>` : d}${t?.backtest ? a`<p class="muted">${this.tr("walk_forward")}: ${t.backtest.days} ${this.tr("days")} · MAE ${this.num(t.backtest.mae, "m³")}</p>` : d}
 ${e.daily_coverage?.length ? a`<h3>${this.tr("data_coverage")}</h3><div class="table-scroll"><table><thead><tr><th>${this.tr("day")}</th><th>${this.tr("meter_coverage")}</th><th>${this.tr("weather_coverage")}</th><th>${this.tr("context_coverage")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${e.daily_coverage.map((i) => a`<tr><td>${i.day}</td><td>${this.num(i.meter_coverage * 100, "%")}</td><td>${this.num(i.weather_coverage * 100, "%")}</td><td>${this.num(i.context_coverage * 100, "%")}</td><td>${this.tr(i.complete ? "complete" : "partial")}</td></tr>`)}</tbody></table></div>` : d}
 ${e.stage_models && Object.keys(e.stage_models).length ? a`<h3>${this.tr("stage_power")}</h3>${Object.entries(e.stage_models).map(([i, s]) => a`<p>${i}% · ${this.num(s.watts, "W")} · ${this.num(s.covered_minutes, "min")} · ${this.tr(s.ready ? "ready" : "not_ready")}</p>`)}` : d}</section>`;
  }
  advancedZone(e, t) {
    const i = e.schedule ?? [];
    return a`<details class="advanced-zone"><summary>${this.tr("planning_and_ownership")}</summary><div class="zone-fields">
 <label>${this.tr("zone_calendar")}${this.entityPicker(e.calendar, ["calendar"], (s) => this.updateZone(t, "calendar", s))}</label>
 <label>${this.tr("calendar_policy")}<select @change=${(s) => this.updateZone(t, "calendar_policy", s.target.value)}>${["observe", "away", "comfort"].map((s) => a`<option value=${s} .selected=${(e.calendar_policy ?? "observe") === s}>${this.reason(s)}</option>`)}</select></label>
 <label>${this.tr("planned_return")}<input type="datetime-local" .value=${$e(String(e.planned_return ?? ""), this.settingsView?.timezone ?? "UTC")} @change=${(s) => this.updateZone(t, "planned_return", s.target.value)}></label>
 <label>${this.tr("return_target")}<input type="number" min="5" max=${100} step="0.5" .value=${String(e.return_target ?? 25)} @change=${(s) => this.updateZone(t, "return_target", Number(s.target.value))}></label>
 ${e.actuator ? a`<label>${this.tr("external_controller")}<select @change=${(s) => this.updateZone(t, "external_controller", s.target.value)}>${["unknown", "none", "node_red", "other"].map((s) => a`<option value=${s} .selected=${(e.external_controller ?? "unknown") === s}>${this.reason(s)}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(s) => this.updateZone(t, "ownership_reviewed", s.target.checked)}> ${this.tr("ownership_reviewed")}</label>` : d}
 </div><p class="muted">${this.tr("calendar_help")} ${this.tr("ownership_help")}</p><h3>${this.tr("weekly_schedule")}</h3>
 ${i.map((s, n) => a`<div class="schedule-row"><div class="actions">${["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((o, c) => a`<label><input type="checkbox" .checked=${s.days.includes(c)} @change=${(h) => this.updateZone(t, "schedule", i.map((p, m) => m === n ? { ...p, days: h.target.checked ? [...p.days, c].sort() : p.days.filter((u) => u !== c) } : p))}>${this.tr(o)}</label>`)}</div><div class="zone-fields"><label>${this.tr("from")}<input type="time" .value=${s.start} @change=${(o) => this.updateSchedule(t, n, "start", o.target.value)}></label><label>${this.tr("until")}<input type="time" .value=${s.end} @change=${(o) => this.updateSchedule(t, n, "end", o.target.value)}></label><label>${this.tr("desired")}<input type="number" min="5" max=${100} step="0.5" .value=${String(s.target)} @change=${(o) => this.updateSchedule(t, n, "target", Number(o.target.value))}></label></div><button @click=${() => this.updateZone(t, "schedule", i.filter((o, c) => c !== n))}>${this.tr("remove")}</button></div>`)}
 <button @click=${() => this.updateZone(t, "schedule", [...i, { days: [0, 1, 2, 3, 4], start: "06:30", end: "21:00", target: 25 }])}>${this.tr("add_schedule")}</button></details>`;
  }
  updateSchedule(e, t, i, s) {
    const n = this.zones()[e].schedule ?? [];
    this.updateZone(e, "schedule", n.map((o, c) => c === t ? { ...o, [i]: s } : o));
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
 ${this.wizardStep === 1 ? a`<h3>${this.tr("discovered_rooms")}</h3>${this.setupView?.candidates?.map((e) => a`<div class="stat"><span>${e.name} · ${e.temperature_sources.length} ${this.tr("temperature")} · ${e.humidity_sources.length} ${this.tr("humidity")}</span><button ?disabled=${this.zones().some((t) => t.id === e.id)} @click=${() => this.change("zones", [...this.zones(), { id: e.id, name: e.name, area: e.area, temperature_sources: e.temperature_sources, humidity_sources: e.humidity_sources, co2_sources: e.co2_sources, voc_sources: e.voc_sources, actuator: e.actuators.length === 1 ? e.actuators[0] : "", control_enabled: !1, external_controller: "unknown", ownership_reviewed: !1 }])}>${this.tr("add")}</button></div>`) ?? this.tr("no_candidates")}` : d}
 ${this.wizardStep === 3 && this.data ? this.overview(this.data) : d}${this.wizardStep === 4 ? this.impactView() : d}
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
    return e ? a`<section class="card"><h2>${this.tr("settings_impact")}</h2><p>${e.effects.map((t) => this.reason(t)).join(" · ")}</p>${e.changes.map((t) => a`<p><b>${this.settingsView?.fields.find((i) => i.key === t.key)?.label[this.lang] ?? t.key}</b>: ${this.settingValue(t.before)} → ${this.settingValue(t.after)}</p>`)}${e.changes.length ? d : a`<p>${this.tr("no_changes")}</p>`}</section>` : d;
  }
  visibleZones(e) {
    return e.zones.filter((t) => !this.floorFilter || t.floor === this.floorFilter);
  }
  floorChoice() {
    return a`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((e) => a`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
  }
  plan(e) {
    return a`${this.floorChoice()}${this.overview(e)}${this.waterView(e)}${this.contextSources()}<div class="grid">${this.metric(this.tr("outside"), e.outside, "°C")}${this.metric(this.tr("price"), e.price, "€/kWh")}${this.metric(this.tr("presence"), e.presence)}${this.metric(this.tr("shower"), e.shower)}${d}</div>
  <div class="row"><h2>${this.tr("table")}</h2><div class="actions">${[2, 6, 24].map((t) => a`<button class=${t === this.hours ? "primary" : ""} @click=${() => this.hours = t}>${t} h</button>`)}</div></div>
  ${e.zones.length ? this.visibleZones(e).map((t) => a`<article class="card"><div class="row"><div><h2>${t.name || t.id}</h2>${t.floor ? a`<span class="muted">${this.tr(t.floor)}</span>` : d}<div class="muted">${this.num(t.temperature, "°C")} · ${this.num(t.humidity, "%")} · ${this.num(t.co2, "ppm")}</div></div><span class="pill">${this.reason(t.decision.reason)}</span></div>
   <aeris-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${t.forecast} .zone=${t.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"humidity"} .locale=${this.lang}></aeris-timeline>
   <div class="legend"><span><i class="line"></i>${this.tr("observed")}</span><span><i class="line dash"></i>${this.tr("predicted")}</span><span>${this.tr("desired")}: ${this.num(t.decision.desired, "%")}</span></div>
   <p class="muted">${t.forecast.length ? this.tr("forecast_disclaimer") : this.tr("forecast_missing")}</p>${this.zoneInsights(t)}</article>`) : a`<p class="card empty">${this.tr("empty")}</p>`}
   ${e.tariffs.filter((t) => Date.parse(t.start) <= Date.parse(e.at) && Date.parse(t.end) > Date.parse(e.at)).map((t) => a`<p class="muted">${this.tr("tariff_period")}: ${new Date(t.start).toLocaleString(this.lang)} → ${new Date(t.end).toLocaleString(this.lang)}</p>`)}`;
  }
  control(e) {
    return a`${this.authority(e)}${this.floorChoice()}${this.waterView(e)}${this.contextSources()}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.tr("mode_notice")} ${this.tr("manual")}</p>${this.visibleZones(e).map((t) => a`<section class="card"><div class="row"><h2>${t.name || t.id}</h2>${t.floor ? a`<span class="muted">${this.tr(t.floor)}</span>` : d}<span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "%")}${this.metric(this.tr("desired"), t.decision.desired, "%")}</div><p>${this.reason(t.decision.reason)}</p>${this.sourceSummary(t)}${this.zoneInsights(t)}${t.actuator?.startsWith("select.") ? a`<aeris-manual-ventilation .hass=${this.hass} .entity=${t.actuator}></aeris-manual-ventilation>` : d}${this.hass?.user?.is_admin ? a`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: t.id })}>${this.tr("test_notification")}</button>` : d}
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? a`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : d}
  ${t.rates ? Object.entries(t.rates).map(([i, s]) => a`<p class="muted">${this.tr("model")} · ${i}: ${this.num(s.value, "°C/h")} · ${s.samples} ${this.tr("samples")} · ${this.tr(s.ready ? "ready" : "not_ready")}</p>`) : d}
  ${this.hass?.user?.is_admin ? a`<form class="control-row" @submit=${(i) => {
      i.preventDefault();
      const s = new FormData(i.target);
      this.mutate("override", { zone: t.id, value: Number(s.get("value")), minutes: Number(s.get("minutes")) });
    }}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${10} max=${100} .value=${String(t.decision.desired ?? 30)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : d}</section>`)}${this.auditView(e)}`;
  }
  savings(e) {
    return a`<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "kWh")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div>${this.referenceView(e)}<section class="card"><p>${this.tr("coverage")}</p><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "csv" });
        K(_e + "-intervals.csv", t.csv, "text/csv");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("csv")}</button></section>`;
  }
  entityPicker(e, t, i, s = !1, n) {
    return a`<ha-selector .hass=${this.hass} .selector=${{ entity: { domain: t, ...n ? { device_class: n } : {}, multiple: s } }} .value=${e ?? (s ? [] : "")} @value-changed=${(o) => {
      o.stopPropagation(), i(o.detail.value ?? (s ? [] : ""));
    }}></ha-selector>`;
  }
  field(e) {
    const t = this.draft[e.key], i = e.label[this.lang], s = e.kind === "entities" ? this.entityPicker(t, e.domains ?? [], (c) => this.change(e.key, c), !0) : e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (c) => this.change(e.key, c)) : e.key === "notification_service" ? a`<select aria-label=${i} .value=${String(t ?? "")} @change=${(c) => this.change(e.key, c.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((c) => a`<option value=${c} .selected=${t === c}>${c.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? a`<input type="checkbox" aria-label=${i} .checked=${!!t} @change=${(c) => this.change(e.key, c.target.checked)}>` : e.kind === "select" ? a`<select aria-label=${i} .value=${String(t ?? "")} @change=${(c) => this.change(e.key, c.target.value)}>${e.options?.map((c) => a`<option value=${c} .selected=${t === c}>${this.reason(c)}</option>`)}</select>` : a`<div><input aria-label=${i} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : d} min=${e.minimum ?? d} max=${e.maximum ?? d} .value=${e.kind === "datetime" ? $e(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(c) => {
      const h = c.target.value;
      this.change(e.key, e.kind === "number" ? zc(h, this.lang) : h);
    }}>${e.kind === "datetime" ? a`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : d}</div>`, n = JSON.stringify(t) !== JSON.stringify(e.default), o = typeof e.default == "boolean" ? this.lang === "nl" ? e.default ? "aan" : "uit" : e.default ? "on" : "off" : Array.isArray(e.default) ? e.default.length ? JSON.stringify(e.default) : "—" : String(e.default ?? "—");
    return a`<div class="field"><div class="field-copy"><div class="field-title"><label>${i}</label><details class="field-info"><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("recommended")}: ${o} ${e.unit ?? ""}${e.minimum !== void 0 ? a`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}` : d}</p></details></div><p class="field-help">${e.help[this.lang]}</p><small class="field-default">${n ? this.lang === "nl" ? "Eigen waarde" : "Own value" : this.lang === "nl" ? "Standaardwaarde" : "Default value"}${n ? a` · <button type="button" class="reset-field" @click=${() => this.change(e.key, structuredClone(e.default))}>${this.lang === "nl" ? "terug naar de standaard" : "back to default"} (${o})</button>` : d}</small></div><div class="field-control"><div>${s}</div>${e.unit ? a`<span class="field-unit">${e.unit}</span>` : d}</div></div>`;
  }
  zoneEditor(e, t) {
    return a`<div class="zone-editor"><div class="row"><h3>${String(e.name || e.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((i, s) => s !== t).map((i) => ({ ...i, control_zones: (i.control_zones ?? []).filter((s) => s !== e.id) })))}>${this.tr("remove")}</button></div><div class="zone-fields">
  <label>${this.tr("name")}<input .value=${String(e.name ?? "")} @change=${(i) => this.updateZone(t, "name", i.target.value)}></label>
  <label>${this.tr("floor")}<select .value=${String(e.floor ?? "")} @change=${(i) => this.updateZone(t, "floor", i.target.value)}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((i) => a`<option value=${i} .selected=${(e.floor ?? "") === i}>${this.tr(i || "unassigned")}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${e.control_enabled !== !1} @change=${(i) => this.updateZone(t, "control_enabled", i.target.checked)}> ${this.tr("control_enabled")}</label>
  ${["temperature", "humidity", "co2", "voc"].map((i) => a`<label>${this.tr(i)}${this.entityPicker(e[i + "_sources"] ?? (e[i] ? [e[i]] : []), ["sensor"], (s) => {
      this.updateZone(t, i + "_sources", s), this.updateZone(t, i, "");
    }, !0, i === "voc" ? void 0 : i === "co2" ? "carbon_dioxide" : i)}</label>`)}
  <label>${this.tr("aggregation")}<select .value=${String(e.aggregation ?? "mean")} @change=${(i) => this.updateZone(t, "aggregation", i.target.value)}>${["mean", "median"].map((i) => a`<option value=${i} .selected=${(e.aggregation ?? "mean") === i}>${this.tr(i)}</option>`)}</select></label>
  <label>${this.tr("minimum_sources")}<input type="number" min="1" max="20" .value=${String(e.minimum_sources ?? 1)} @change=${(i) => this.updateZone(t, "minimum_sources", Number(i.target.value))}></label>
  <label>${this.tr("actuator")}${this.entityPicker(e.actuator, ["fan", "select", "number"], (i) => this.updateZone(t, "actuator", i))}</label>
  <label>${this.tr("window")}${this.entityPicker(e.window, ["binary_sensor", "input_boolean"], (i) => this.updateZone(t, "window", i))}</label>
  ${e.actuator ? a`<label>${this.tr("control_zones")}<select multiple .value=${""} @change=${(i) => this.updateZone(t, "control_zones", Array.from(i.target.selectedOptions).map((s) => s.value))}>${this.zones().map((i) => a`<option value=${String(i.id)} .selected=${(e.control_zones ?? []).includes(String(i.id))}>${String(i.name || i.id)}</option>`)}</select><small>${this.tr("all_when_empty")}</small></label>` : d}
  ${["select_options", "number_min", "number_max"].map((i) => a`<label>${this.tr(i)}<input .value=${Array.isArray(e[i]) ? e[i].join(", ") : String(e[i] ?? (i === "number_min" ? 0 : i === "number_max" ? 100 : ""))} @change=${(s) => {
      const n = s.target.value;
      this.updateZone(t, i, i === "select_options" ? n.split(",").map((o) => o.trim()).filter(Boolean) : Number(n));
    }}></label>`)}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set(["temperature", "humidity", "co2", "voc"].flatMap((i) => e[i + "_sources"] ?? (e[i] ? [e[i]] : [])))].map((i) => a`<label>${this.entityName(i)}<small class="muted">${i}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[i] ?? this.draft.stale_seconds ?? 900)} @change=${(s) => this.updateZone(t, "source_max_age", { ...e.source_max_age ?? {}, [i]: Number(s.target.value) })}></label>`)}</div></details>${this.advancedZone(e, t)}</div>`;
  }
  entityName(e) {
    return String(this.hass?.states[e]?.attributes.friendly_name ?? e);
  }
  versionCheck() {
    const e = this.hass?.states["update." + _e], t = e?.attributes;
    return a`<p class="muted">${this.tr("installed")}: ${this.data?.version ?? "—"} · ${t ? a`${this.tr("latest")}: ${String(t.latest_version ?? "—")} · ${this.tr(e?.state === "on" ? "update_available" : "up_to_date")}` : this.tr("version_unavailable")} <a href="/config/marketplace">Marketplace</a>${typeof t?.release_url == "string" && t.release_url.startsWith("https://github.com/remb0/") ? a` · <a href=${t.release_url} target="_blank" rel="noopener">${this.tr("release_notes")}</a>` : d}</p>`;
  }
  authority(e) {
    return a`<section class="card"><h2>${this.tr("armed")}</h2><p class="muted">${this.tr("authority_help")}</p>${this.hass?.user?.is_admin ? a`<div class="control-row"><label>${this.tr("armed")}<select .value=${this.selectedControl} @change=${(t) => {
      this.selectedControl = t.target.value, this.controlEdited = !0;
    }}>${["shadow", "without_notifications", "with_notifications"].map((t) => a`<option value=${t} .selected=${this.selectedControl === t}>${this.tr("authority_" + t)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${() => this.mutate("control", { control: this.selectedControl })}>${this.tr("apply")}</button></div>` : d}<p>${this.tr("active_authority")}: ${this.tr("authority_" + (e.control ?? "shadow"))}</p></section>
  ${(e.proposals ?? []).map((t) => a`<section class="card"><h3>${t.simulation ? this.tr("simulation") : this.tr("proposal")} · ${t.name}</h3><p>${this.num(t.value, "%")} · ${this.tr("expires")}: ${new Date(t.expires * 1e3).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin ? a`<div class="actions"><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "accept" })}>${this.tr(t.simulation ? "simulate" : "execute")}</button><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "skip" })}>${this.tr("skip")}</button></div>` : d}</section>`)}`;
  }
  sourceSummary(e) {
    return a`${Object.entries(e.samples ?? {}).filter(([, t]) => t.sources.length).map(([t, i]) => a`<details class="source-summary"><summary>${this.tr(t)} · <span class=${i.valid_sources === i.sources.length ? "source-ok" : "source-attention"}>${i.valid_sources === i.sources.length ? "✓" : "⚠"} ${i.valid_sources}/${i.sources.length}${i.valid_sources === i.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.tr("minimum_sources")}: ${i.required_sources} · ${this.tr("source_confidence")}: ${this.num((i.confidence ?? 0) * 100, "%")} · ${this.tr("spread")}: ${this.num(i.spread)}</summary>${i.sources.map((s) => a`<p>${s.name}: ${this.num(s.value)} · ${this.tr(s.included ? "included" : "excluded")} · ${this.tr("sample_age")}: ${this.num(s.age_seconds === null ? null : s.age_seconds / 60, "min")} / ${this.num(s.maximum_age_seconds / 60, "min")} · ${s.flags?.map((n) => this.reason(n)).join(", ") ?? ""}</p>`)}</details>`)}`;
  }
  settingGroup(e) {
    return e.key.startsWith("vacation") || e.key === "home_zone" ? "vacation" : e.group;
  }
  groupDescription(e) {
    return { general: ["modus, meldingen, pauze", "mode, notifications, pause"], sources: ["sensoren, weer en aanwezigheid", "sensors, weather and presence"], tariffs: ["leverancier, prijzen en kosten", "supplier, prices and costs"], comfort: ["temperaturen en tijdvakken", "temperatures and schedules"], ventilation: ["standen, capaciteit en grenzen", "stages, capacity and limits"], drying: ["vocht, douche en nadrogen", "humidity, shower and drying"], air_quality: ["CO₂ en luchtkwaliteit", "CO₂ and air quality"], shower: ["beweging, water en maximale duur", "motion, water and maximum duration"], vacation: ["niemand thuis, begin en einde", "nobody home, start and end"], zones: ["ruimtes, verdiepingen en apparaten", "rooms, floors and devices"], model: ["leren, kwaliteit en referentie", "learning, quality and reference"], safety: ["bevoegdheid en grenzen", "authority and limits"], journal: ["dagrecords, export en herstel", "day records, export and recovery"], previous_model: ["oude modellen en aannames", "previous models and assumptions"], arrival: ["thuiskomst en opwarmen", "arrival and warming"], physics: ["woning en luchtstromen", "house and airflow"], airflow: ["ventilatie en luchtstromen", "ventilation and airflow"], advanced: ["overige instellingen", "other settings"] }[e]?.[this.lang === "nl" ? 0 : 1] ?? "";
  }
  groupLabel(e) {
    return e === "vacation" ? this.tr("vacation") : e === "zones" ? this.lang === "nl" ? "Ruimtes en apparaten" : "Rooms and devices" : this.tr("groups." + e);
  }
  settings() {
    const e = this.settingsView;
    if (!e) return a`<p>${this.tr("loading")}</p>`;
    const t = ["general", "sources", "tariffs", "comfort", "ventilation", "shower", "vacation", "zones", "drying", "air_quality", "model", "journal", "previous_model", "arrival", "physics", "airflow", "safety", "advanced"], i = [...new Set(e.fields.filter((o) => o.kind !== "zones").map((o) => this.settingGroup(o))), "zones"].sort((o, c) => (t.includes(o) ? t.indexOf(o) : 99) - (t.includes(c) ? t.indexOf(c) : 99)), s = i.includes(this.settingsSection) ? this.settingsSection : i[0], n = !!this.query.trim();
    return a`<div class="settings-top"><div><h2>${this.tr("settings")}</h2><p class="muted">${this.lang === "nl" ? "Wijzigingen worden bewaard met Instellingen opslaan." : "Changes persist when you Save settings."}</p></div><input class="search" type="search" aria-label=${this.tr("search")} placeholder=${this.tr("search")} .value=${this.query} @input=${(o) => this.query = o.target.value}></div><div class="settings-layout"><nav class="settings-nav" aria-label=${this.lang === "nl" ? "Instellingencategorieën" : "Settings categories"}>${i.map((o) => a`<button class=${!n && s === o ? "active" : ""} aria-current=${!n && s === o ? "page" : d} @click=${() => {
      this.settingsSection = o, this.query = "", this.wizardStep = -1;
    }}><strong>${this.groupLabel(o)}</strong><small>${this.groupDescription(o)}</small></button>`)}</nav><div class="settings-content"><div class="settings-tools">${this.wizardStep >= 0 ? this.wizard() : a`<button @click=${() => this.startWizard()}>${this.tr("setup_wizard")}</button>`}</div>${this.impactView()}
  ${(this.wizardStep < 0 || this.wizardStep === 0 ? i : []).filter((o) => o !== "zones" && (n || o === s)).map((o) => {
      const c = e.fields.filter((h) => h.kind !== "zones" && this.settingGroup(h) === o && (!n || (h.label[this.lang] + " " + h.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));
      return c.length ? a`<section class="card"><h2>${this.groupLabel(o)}</h2>${c.map((h) => this.field(h))}</section>` : d;
    })}
  ${this.wizardStep < 0 && (s === "zones" || n) || [1, 2].includes(this.wizardStep) ? a`<section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((o, c) => this.zoneEditor(o, c))}<button @click=${() => this.change("zones", [...this.zones(), { id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: this.tr("default_name") }])}>+ ${this.tr("add")}</button></section>` : d}
  <div class="settings-actions"><button @click=${() => this.previewSettings()}>${this.tr("preview_changes")}</button><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => K(g + "-config.json", JSON.stringify({ domain: g, version: 1, settings: this.draft }, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (o) => {
      try {
        const c = o.target.files?.[0];
        if (!c) return;
        if (c.size > 5e5) throw Error("Configuration too large");
        await this.mutate("import", JSON.parse(await c.text()));
      } catch (c) {
        this.error = String(c);
      }
    }}></label><button @click=${() => {
      confirm(this.tr("confirm_reset")) && this.mutate("reset");
    }}>${this.tr("reset")}</button></div></div></div>`;
  }
  diagnostics(e) {
    return a`${this.maintenanceView(e)}${this.ownershipDetails(e)}${this.practiceView(e)}<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "diagnostics" });
        K(g + "-diagnostics.json", JSON.stringify(t, null, 2), "application/json");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((t) => a`<p class="banner">${this.tr(t.role ?? "source")} · ${t.entity ? this.entityName(t.entity) : t.zone ?? ""}<br><span class="muted">${this.reason(t.code)}${t.age_seconds !== void 0 ? a` · ${this.tr("sample_age")}: ${this.num(t.age_seconds / 60, "min")} / ${this.num((t.maximum_age_seconds ?? 0) / 60, "min")}` : d}${t.required_sources !== void 0 ? a` · ${t.valid_sources}/${t.required_sources}` : d}</span></p>`) : a`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((t) => a`<tr><td>${new Date(t.at).toLocaleString(this.lang)}</td><td>${t.zone ?? "—"}</td><td>${t.code} · ${this.reason(t.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? d : a`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
  }
}
function Ec() {
  const r = g + "-fonts";
  if (document.getElementById(r)) return;
  const e = document.createElement("style");
  e.id = r, e.textContent = [["Inter", 400, "inter-latin-400-normal.woff2"], ["Inter", 600, "inter-latin-600-normal.woff2"], ["Inter", 700, "inter-latin-700-normal.woff2"], ["Space Grotesk", 700, "space-grotesk-latin-700-normal.woff2"]].map(([t, i, s]) => `@font-face{font-family:'${t}';font-weight:${i};font-display:swap;src:url('/${g}_static/fonts/${s}') format('woff2')}`).join(""), document.head.append(e);
}
Ec();
customElements.get(g + "-panel") || customElements.define(g + "-panel", Ac);
class Cc extends w {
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
    return a`<ha-card header=${g.toUpperCase()}><div style="padding:16px"><p>${Z(I(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? a`<p>${this.error}</p>` : d}${e.map((t) => a`<p><b>${t.name || t.id}</b> · ${t.temperature ?? "—"} °C · ${t.humidity ?? "—"} %<br>${Z(I(this.hass?.language), "desired")}: ${t.decision.desired ?? "—"} · ${Z(I(this.hass?.language), "reasons." + t.decision.reason)}</p>`)}</div></ha-card>`;
  }
}
customElements.get(g + "-card") || customElements.define(g + "-card", Cc);
const q = window;
q.customCards = q.customCards ?? [];
q.customCards.some((r) => r.type === g + "-card") || q.customCards.push({ type: g + "-card", name: g.toUpperCase(), description: "Qualified observations and shadow proposals" });
export {
  Ac as Panel
};
