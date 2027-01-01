// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", v = h.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, x = (e, t) => !l(e, t), S = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: x
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var C = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = S) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? S;
	}
	static _$Ei() {
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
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
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? x)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[y("elementProperties")] = /* @__PURE__ */ new Map(), C[y("finalized")] = /* @__PURE__ */ new Map(), v?.({ ReactiveElement: C }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var w = globalThis, T = (e) => e, E = w.trustedTypes, ee = E ? E.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, te = "$lit$", D = `lit$${Math.random().toFixed(9).slice(2)}$`, ne = "?" + D, re = `<${ne}>`, O = document, k = () => O.createComment(""), A = (e) => e === null || typeof e != "object" && typeof e != "function", j = Array.isArray, ie = (e) => j(e) || typeof e?.[Symbol.iterator] == "function", M = "[ 	\n\f\r]", N = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ae = /-->/g, oe = />/g, P = RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), se = /'/g, ce = /"/g, F = /^(?:script|style|textarea|title)$/i, le = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), I = le(1), L = le(2), R = Symbol.for("lit-noChange"), z = Symbol.for("lit-nothing"), ue = /* @__PURE__ */ new WeakMap(), B = O.createTreeWalker(O, 129);
function de(e, t) {
	if (!j(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ee === void 0 ? t : ee.createHTML(t);
}
var et = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = N;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === N ? c[1] === "!--" ? o = ae : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = P) : (F.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = P) : o = oe : o === P ? c[0] === ">" ? (o = i ?? N, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? P : c[3] === "\"" ? ce : se) : o === ce || o === se ? o = P : o === ae || o === oe ? o = N : (o = P, i = void 0);
		let d = o === P && e[t + 1].startsWith("/>") ? " " : "";
		a += o === N ? n + re : l >= 0 ? (r.push(s), n.slice(0, l) + te + n.slice(l) + D + d) : n + D + (l === -2 ? t : d);
	}
	return [de(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, V = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = et(t, n);
		if (this.el = e.createElement(l, r), B.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = B.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(te)) {
					let t = u[o++], n = i.getAttribute(e).split(D), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? nt : r[1] === "?" ? rt : r[1] === "@" ? it : W
					}), i.removeAttribute(e);
				} else e.startsWith(D) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (F.test(i.tagName)) {
					let e = i.textContent.split(D), t = e.length - 1;
					if (t > 0) {
						i.textContent = E ? E.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], k()), B.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], k());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ne) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(D, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += D.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = O.createElement("template");
		return n.innerHTML = e, n;
	}
};
function H(e, t, n = e, r) {
	if (t === R) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = A(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = H(e, i._$AS(e, t.values), i, r)), t;
}
var tt = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? O).importNode(t, !0);
		B.currentNode = r;
		let i = B.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new U(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new at(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = B.nextNode(), a++);
		}
		return B.currentNode = O, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, U = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = z, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = H(this, e, t), A(e) ? e === z || e == null || e === "" ? (this._$AH !== z && this._$AR(), this._$AH = z) : e !== this._$AH && e !== R && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ie(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== z && A(this._$AH) ? this._$AA.nextSibling.data = e : this.T(O.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = V.createElement(de(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new tt(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ue.get(e.strings);
		return t === void 0 && ue.set(e.strings, t = new V(e)), t;
	}
	k(t) {
		j(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(k()), this.O(k()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = T(e).nextSibling;
			T(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, W = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = z, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = z;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = H(this, e, t, 0), (a = !A(e) || e !== this._$AH && e !== R) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = H(this, r[n + o], t, o)) === R && (s = this._$AH[o]), a ||= !A(s) || s !== this._$AH[o], s === z ? e = z : e !== z && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === z ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, nt = class extends W {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === z ? void 0 : e;
	}
}, rt = class extends W {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== z);
	}
}, it = class extends W {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = H(this, e, t, 0) ?? z) === R) return;
		let n = this._$AH, r = e === z && n !== z || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== z && (n === z || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, at = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		H(this, e);
	}
};
(0, w.litHtmlPolyfillSupport)?.(V, U), (w.litHtmlVersions ??= []).push("3.3.3");
var ot = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new U(t.insertBefore(k(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, G = globalThis, K = class extends C {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ot(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return R;
	}
};
K._$litElement$ = !0, K.finalized = !0, G.litElementHydrateSupport?.({ LitElement: K }), (0, G.litElementPolyfillSupport)?.({ LitElement: K }), (G.litElementVersions ??= []).push("4.2.2");
// src/brand.ts
function st(e) {
	return e === "thermis" ? L`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="THERMIS logo"><path d="M22 3c3 10-7 12-4 20 1-4 4-6 7-8 0 5 8 8 7 15C30 42 7 39 8 26 8 16 19 14 22 3Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 24c-7 7-4 12 1 12 6 0 7-7 2-10" fill="currentColor" opacity=".55"/></svg>` : L`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="AERIS logo"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 15h23c10 0 10-12 3-12-5 0-7 5-4 7"/><path d="M6 22h26c9 0 9 13 1 13-5 0-7-5-4-7"/><path d="M2 29h15c7 0 7 8 1 8"/></g></svg>`;
}
// src/shell-style.ts
var ct = o`
:host{font-size:15px}main{max-width:1600px;padding:26px 48px 64px}h1,h2,h3{font-family:var(--z-font)}h2{font-size:22px;letter-spacing:-.3px}.app-header{display:flex;flex-wrap:wrap;align-items:center;gap:22px;padding:12px 26px;margin:0;background:var(--z-card);border-bottom:1px solid var(--z-border)}.brand{display:flex;align-items:center;gap:13px;flex-shrink:0}.brand-mark{display:block;width:34px;height:40px;color:var(--accent)}.brand h1{font-size:23px;letter-spacing:3px;line-height:1;margin:0;font-weight:650}.app-tabs{display:flex;gap:2px;align-items:center;flex:1;padding:0;margin:0;border:0;border-radius:0;background:none;min-width:0;overflow:auto}.app-tabs button{flex:0 0 auto;padding:12px 17px;border-radius:30px;font-size:15px;background:none;color:var(--z-text)}.app-tabs button.active{background:var(--z-text);color:var(--z-card);font-weight:600}.header-tools{display:flex;align-items:center;gap:12px;flex-shrink:0}.header-status{font-size:13px;border:1px solid var(--z-border);border-radius:24px;padding:9px 14px;white-space:nowrap}.header-refresh{min-height:36px;width:36px;padding:0;border-radius:50%;background:none}.version-details{position:relative}.version-details>summary{width:auto;height:auto;border:0;line-height:1.4;border-radius:6px;padding:7px 0;color:var(--z-muted);font-size:13px;font-weight:400;white-space:nowrap}.version-details[open]{grid-column:auto}.version-popover{position:absolute;z-index:10;right:0;top:100%;width:300px;max-width:80vw;padding:16px;background:var(--z-card);border:1px solid var(--z-border);border-radius:14px;box-shadow:0 8px 25px #0002;overflow-wrap:anywhere}.version-popover p{background:none;padding:0;margin:8px 0}.settings-layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:24px;align-items:start}.settings-nav{display:flex;flex-direction:column;gap:0;position:sticky;top:18px;max-height:calc(100vh - 40px);overflow-y:auto;border:1px solid var(--z-border);border-radius:20px;padding:10px;background:var(--z-card);margin:0;overflow-x:hidden;overflow-y:auto}.settings-nav button{flex:none;display:block;text-align:left;width:100%;padding:14px 15px;border:0;border-radius:12px;background:none;color:var(--z-text);white-space:normal;line-height:1.4}.settings-nav button strong{display:block;font-weight:500;font-size:15px}.settings-nav button small{display:block;font-size:12px;color:var(--z-muted);margin-top:2px}.settings-nav button.active{background:var(--z-text);color:var(--z-card)}.settings-nav button.active strong{font-weight:650}.settings-nav button.active small{color:inherit;opacity:.72}.settings-content{min-width:0}.settings-content>.card{padding:26px;border-radius:20px}.settings-content>.card>h2{margin-bottom:20px}.settings-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:24px}.settings-top .search{margin:0;max-width:360px}.settings-top h2{margin-bottom:5px}.settings-top p{margin:0}.settings-tools{margin-bottom:18px}.settings-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:14px 0;margin-top:8px;border-top:1px solid var(--z-border)}.field{grid-template-columns:minmax(0,1fr) minmax(150px,240px);gap:24px;padding:22px 0;align-items:start}.field:first-of-type{padding-top:10px}.field:last-child{border-bottom:0}.field-copy{min-width:0}.field-title{display:flex;gap:9px;align-items:center;margin-bottom:7px;font-size:16px;font-weight:600}.field-title label{font-size:inherit;font-weight:inherit}.field-help{margin:0;color:var(--z-muted);font-size:14px;line-height:1.5}.field-default{display:block;color:var(--z-muted);font-size:12px;margin-top:6px}.field .reset-field{min-height:24px;padding:0;font-size:12px;color:var(--z-muted);background:none;border:0}.field-control{display:flex;align-items:start;gap:10px;justify-content:flex-end;min-width:0}.field-control>div{flex:1;min-width:0}.field-control .field-unit{padding-top:12px;color:var(--z-muted);font-size:13px;white-space:nowrap}.field-control input:not([type=checkbox]){text-align:right;min-height:44px}.field-control:has(input[type=checkbox])>div{flex:0 0 auto}.field-control input[type=checkbox]{margin-top:10px;appearance:none;width:42px;height:24px;border-radius:20px;background:var(--z-track);position:relative;cursor:pointer}.field-control input[type=checkbox]::after{content:'';position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:var(--z-muted);transition:transform .15s}.field-control input[type=checkbox]:checked{background:var(--accent);border-color:var(--accent)}.field-control input[type=checkbox]:checked::after{transform:translateX(18px);background:#fff}.field-control ha-selector{display:block;width:100%}.field-info{display:inline-block}.field-info>summary{width:24px;height:24px;line-height:22px;border-color:#668eb8;color:#668eb8;font-family:serif;font-style:italic;font-weight:500}.field-info[open]{grid-column:auto}.field-info p{margin:8px 0;font-weight:400}.settings-content>.banner{margin-bottom:16px}.primary{background:var(--z-text);color:var(--z-card);border-color:var(--z-text)}
.plan-details>summary{width:auto;height:auto;line-height:1.5;text-align:left;border:0;border-radius:0;font:600 16px var(--z-font);padding:4px 0}.plan-details[open]>summary{margin-bottom:20px}.plan-details>section{margin-top:16px}.shower-summary{grid-template-columns:repeat(3,minmax(0,1fr))}.shower-summary .card{margin-bottom:0}.shower-plan .source-summary{margin-top:16px}.weekday-choices{display:flex;flex-wrap:wrap;gap:8px}.weekday-choices label{display:flex;align-items:center;gap:5px}.weekday-choices input[type=checkbox]{appearance:auto;width:18px;height:18px;min-height:18px;margin:0;padding:0}.weekday-choices input[type=checkbox]::after{display:none}@media(max-width:1150px){.app-header{gap:12px 20px}.app-tabs{order:3;flex-basis:100%}.header-tools{margin-left:auto}main{padding:24px}.settings-layout{grid-template-columns:220px minmax(0,1fr);gap:18px}}
@media(max-width:700px){.shower-summary{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:18px}.shower-summary .card{padding:12px}.shower-summary .value{font-size:20px}.shower-summary .muted{font-size:12px}.app-header{padding:14px 16px;flex-direction:row;align-items:center}.brand h1{font-size:20px}.brand-mark{width:29px;height:32px}.header-tools{gap:8px}.header-status{font-size:11px;padding:7px 9px}.header-refresh{display:none}.version-details>summary{font-size:12px}.app-tabs{gap:2px}.app-tabs button{padding:10px 13px;font-size:14px}main{padding:20px 14px 40px}.settings-layout{grid-template-columns:minmax(0,1fr);gap:18px}.settings-nav{position:static;flex-direction:row;overflow-x:auto;border-radius:14px;padding:5px;max-width:100%}.settings-nav button{flex:0 0 auto;width:auto;padding:10px 13px;white-space:nowrap}.settings-nav button small{display:none}.settings-nav button strong{font-size:13px}.settings-content>.card{padding:20px}.field{grid-template-columns:minmax(0,1fr);gap:12px;padding:20px 0}.field>div{grid-column:1}.field-control{max-width:100%;justify-content:flex-start}.field-control>div{max-width:none}.field-control input:not([type=checkbox]){text-align:left}.settings-top{display:block}.settings-top .search{margin-top:16px;max-width:none}.field-title{font-size:15px}.settings-actions .primary{flex:1}.version-popover{right:0}}
@media(max-width:390px){.header-status{max-width:100px;overflow:hidden;text-overflow:ellipsis}.app-header{gap:10px}.brand{gap:8px}.header-tools{gap:7px}.brand h1{font-size:18px;letter-spacing:2px}}

/* Header, tabs and information affordance match the owning ZEPHYR components. */
.app-header{gap:12px 28px;padding:12px 32px}.brand{gap:10px;font-family:var(--z-font-head);font-weight:700;letter-spacing:.12em}.brand h1{font-family:var(--z-font-head);font-size:22px;letter-spacing:.12em;font-weight:700}.brand-mark{width:32px;height:32px}.app-tabs{gap:4px}.app-tabs button{min-height:44px;padding:0 16px;font-size:14px;border-radius:999px}.app-tabs button:hover{background:var(--z-track)}.app-tabs button.active{background:var(--z-text);color:var(--z-on-text)}.primary{background:var(--z-text);color:var(--z-on-text)}.field-info>summary{border-color:var(--z-charge);color:var(--z-charge);font-style:italic}.field-info[open]>summary{background:var(--z-charge);color:white}.field-info[open] p{position:static;background:var(--z-info-bg);border-radius:10px;padding:12px 14px;max-width:640px;line-height:1.6}.field-title:has(.field-info[open]){flex-wrap:wrap}.field-info[open]{flex-basis:100%}.airco-units-field{grid-template-columns:1fr}.airco-units-field .field-control,.airco-units-field .field-control>div{max-width:none;width:100%}.airco-units-field .field-control>div{display:block}

.plan-zone{background:linear-gradient(90deg,color-mix(in srgb,var(--z-charge) 4%,var(--z-card)),var(--z-card) 55%)}.plan-zone[data-state=hold]{background:linear-gradient(90deg,color-mix(in srgb,var(--z-hold) 6%,var(--z-card)),var(--z-card) 55%)}.plan-zone[data-state=ignored]{background:var(--z-card);border-style:dashed}.legend .line{border-color:var(--z-charge)}
.plan-now .metric .value{margin:4px 0}.plan-now .shower-summary{margin-bottom:8px}.plan-reason{margin:4px 0 20px}.shower-plan .row .search{margin:0;display:flex;align-items:center;gap:8px;white-space:nowrap}.shower-plan .row .search select{width:auto}.plan-help{margin-top:14px}.plan-help>summary{width:auto;height:auto;border:0;text-align:left;line-height:1.5;font-weight:400;font-size:13px;color:var(--z-muted);text-decoration:underline;border-radius:4px}
@media(max-width:700px){.plan-now .shower-summary .metric{min-width:0;overflow-wrap:anywhere}}
.checks{list-style:none;margin:12px 0 0;padding:0}.checks li{display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--z-border);font-weight:400;line-height:1.45}.checks li.source-ok,.checks li.source-attention{font-weight:400}.checks li>span:last-child{color:var(--z-text);overflow-wrap:anywhere;min-width:0}.checks small{color:var(--z-muted)}.review{grid-column:1/-1;min-width:0}.review ul{margin:8px 0 14px;padding-left:20px;font-size:13px;line-height:1.7;overflow-wrap:anywhere}
`, lt = class extends K {
	constructor(...e) {
		super(...e), this.entity = "", this.second = "", this.route = "", this.busy = !1, this.error = "";
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			entity: {},
			second: {},
			route: { state: !0 },
			busy: { state: !0 },
			error: { state: !0 }
		};
	}
	static {
		this.styles = o`:host{display:block}button{font:inherit;min-height:48px;padding:10px 14px;border:1px solid var(--z-border,#bbb);border-radius:10px;color:var(--z-text,#222);background:var(--z-card,#fff);cursor:pointer}button:disabled{opacity:.5;cursor:default}button:focus-visible{outline:2px solid var(--accent,#2082ad);outline-offset:2px}.stages{display:grid;grid-template-columns:repeat(auto-fit,minmax(116px,1fr));gap:8px}.stages button[aria-pressed=true]{background:var(--z-text,#222);color:var(--z-on-text,#fff);border-color:var(--z-text,#222);font-weight:600}.head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}h3{font:600 16px var(--z-font,inherit);margin:0}.routes{display:flex;flex-wrap:wrap;gap:4px;padding:4px;border-radius:12px;background:var(--z-track,#eee)}.routes button{min-height:36px;padding:6px 11px;border:0;background:none;font-size:13px}.routes button[aria-pressed=true]{background:var(--z-card,#fff);font-weight:600}p{line-height:1.5;font-size:13px;color:var(--z-muted,#555);margin:12px 0 0}.error{color:var(--z-bad-text,#b00020)}`;
	}
	get target() {
		return this.second && this.route === this.second ? this.second : this.entity;
	}
	async apply(e) {
		let t = this.target, n = this.hass?.states[t], r = n?.attributes.options;
		if (!this.busy && t.startsWith("select.") && n && !["unknown", "unavailable"].includes(n.state) && Array.isArray(r) && r.includes(e)) {
			this.busy = !0, this.error = "";
			try {
				await this.hass?.callWS({
					type: "call_service",
					domain: "select",
					service: "select_option",
					service_data: {
						entity_id: t,
						option: e
					}
				});
			} catch (e) {
				this.error = String(e.message ?? e);
			} finally {
				this.busy = !1;
			}
		}
	}
	render() {
		let e = this.hass?.language?.startsWith("nl"), t = this.hass?.states[this.target], n = t?.attributes.options, r = Array.isArray(n) ? n.map(String).filter((e) => !["onbekend", "unknown"].includes(e.toLowerCase())) : null, i = ["unknown", "unavailable"].includes(t?.state ?? "unknown"), a = (e) => String(this.hass?.states[e]?.attributes.friendly_name ?? e);
		return I`<div class="head"><h3>${e ? "Ventilatie bedienen" : "Operate ventilation"}</h3>${this.second.startsWith("select.") ? I`<div class="routes" role="group" aria-label=${e ? "Bedienen via" : "Operate via"}>${[this.entity, this.second].map((e) => I`<button aria-pressed=${this.target === e} @click=${() => this.route = e}>${a(e)}</button>`)}</div>` : z}</div>
  <div class="stages">${r ? r.map((n, a) => I`<button ?disabled=${this.busy || i} aria-pressed=${t?.state === n} @click=${() => this.apply(n)}>${n}${r.length === 4 ? ` · ${e ? [
			"Laag",
			"Gemiddeld",
			"Hoog",
			"Max"
		][a] : [
			"Low",
			"Medium",
			"High",
			"Max"
		][a]}` : ""}</button>`) : I`<p>${e ? "Geen beschikbare standkeuze." : "No available stage selection."}</p>`}</div>
  ${i && t ? I`<p>${e ? "Dit apparaat is nu niet bereikbaar." : "This device is currently unavailable."}</p>` : z}<p>${this.target === this.entity ? e ? "Je bedient het apparaat direct. Jouw keuze gaat tijdelijk voor op AERIS." : "You operate the device directly. Your choice temporarily takes priority over AERIS." : e ? "Je bedient de tweede regelaar direct. AERIS ziet dit alleen als handmatige keuze als de eerste regelaar de stand overneemt." : "You operate the second controller directly. AERIS only sees this as a manual choice if the first controller follows."}</p>${this.error ? I`<p class="error" role="alert">${this.error}</p>` : z}`;
	}
};
customElements.get("aeris-manual-ventilation") || customElements.define("aeris-manual-ventilation", lt);
// src/context-sources.ts
var ut = class extends K {
	constructor(...e) {
		super(...e), this.entities = [], this.cvEntities = [], this.cards = [], this.generation = 0, this.signature = "";
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			entities: { attribute: !1 },
			cvEntities: { attribute: !1 },
			cards: { state: !0 }
		};
	}
	static {
		this.styles = o`:host{display:block}section{margin:18px 0;border:1px solid var(--z-border,#ddd);border-radius:14px;padding:18px}table{width:100%;border-collapse:collapse;font-size:13px;overflow-wrap:anywhere}td,th{text-align:left;padding:9px 5px;border-bottom:1px solid var(--z-border,#ddd)}.scroll{overflow:auto}p{line-height:1.5}.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin-top:16px}`;
	}
	updated(e) {
		for (let e of this.cards) e.hass = this.hass;
		let t = JSON.stringify(this.entities.map((e) => [
			e,
			this.hass?.states[e]?.attributes.unit_of_measurement,
			this.cvEntities.includes(e)
		]));
		(e.has("entities") || e.has("cvEntities") || e.has("hass")) && t !== this.signature && (this.signature = t, this.loadCards());
	}
	async loadCards() {
		let e = ++this.generation, t = window;
		if (t.loadCardHelpers) try {
			let n = await t.loadCardHelpers(), r = /* @__PURE__ */ new Map();
			for (let e of this.entities) {
				let t = this.hass?.states[e]?.attributes.unit_of_measurement;
				if (typeof t == "string" && [
					"°C",
					"°F",
					"%"
				].includes(t)) {
					let n = (this.cvEntities.includes(e) ? "CV · " : "") + t;
					r.set(n, [...r.get(n) ?? [], e]);
				}
			}
			let i = Array.from(r, ([e, t]) => n.createCardElement({
				type: "history-graph",
				title: `${this.hass?.language?.startsWith("nl") ? "Bronvergelijking" : "Source comparison"} · ${e}`,
				hours_to_show: 24,
				entities: t
			}));
			if (e !== this.generation) return;
			for (let e of i) e.hass = this.hass;
			this.cards = i;
		} catch {
			this.cards = [];
		}
	}
	render() {
		let e = this.hass?.language?.startsWith("nl");
		return this.entities.length ? I`<section><h2>${e ? "Bronnen en aanvullende metingen" : "Sources and supporting measurements"}</h2><p>${e ? "Deze bronnen zijn zichtbaar als context en vergelijking. Alleen de geselecteerde zonebronnen bepalen het regelgemiddelde. Onbekende waarden worden niet door nul vervangen." : "These sources provide context and comparison. Only selected zone sources determine the control aggregate. Unknown values are not replaced with zero."}</p><div class="scroll"><table><thead><tr><th>${e ? "Bron" : "Source"}</th><th>${e ? "Waarde" : "Value"}</th></tr></thead><tbody>${this.entities.map((e) => {
			let t = this.hass?.states[e];
			return I`<tr><td>${String(t?.attributes.friendly_name ?? e)}</td><td>${t?.state ?? "unknown"} ${String(t?.attributes.unit_of_measurement ?? "")}</td></tr>`;
		})}</tbody></table></div><div class="charts">${this.cards}</div></section>` : "";
	}
};
customElements.get("aeris-context-sources") || customElements.define("aeris-context-sources", ut);
// src/analysis.ts
var dt = [
	"today",
	"two_days",
	"week",
	"month"
], en = {
	nl: {
		today: "Vandaag",
		two_days: "2 dagen",
		week: "Week",
		month: "Maand",
		period: "Periode",
		older: "Eerdere periode",
		newer: "Latere periode",
		this_period: "Deze periode",
		below: "onder de vochtgrens",
		dry: "Droog",
		raised: "Verhoogd",
		wet: "Te vochtig",
		showers: "Douchebeurten",
		average: "gem.",
		boost: "Extra geventileerd",
		times: "keer",
		drying: "Nadroogtijd",
		median: "mediaan van",
		power: "Stroom",
		priced: "prijs bekend voor",
		before: "vorige periode",
		history: "Verloop",
		humidity: "Luchtvochtigheid",
		shower: "Douche",
		zoom: "Sleep over de grafiek om in te zoomen.",
		reset: "Hele periode",
		rhythm: "Dagritme",
		rhythm_help: "Feller betekent meer minuten in dat uur. Gestreept betekent geen metingen. Kies een dag om die te openen.",
		per_stage: "Tijd per stand",
		controllers: "Twee regelaars",
		agree: "Beide melden dezelfde stand",
		disagree: "Nu verschillend",
		unknown_now: "Nu niet te vergelijken",
		same: "gelijk",
		different: "verschillend gemeld, langer dan 2 minuten",
		none_different: "Geen verschillen langer dan 2 minuten.",
		choose_second: "Wordt je ventilator door twee apparaten bediend? Kies de tweede regelaar bij Instellingen → Ruimtes en apparaten, dan vergelijkt AERIS beide.",
		coverage: "Datadekking",
		estimated: "Oudere uren zijn uurgemiddelden uit Home Assistant.",
		empty: "Nog geen metingen in deze periode.",
		loading: "Laden…",
		csv: "Download CSV",
		complete: "Oudere historie aanvullen",
		complete_help: "Haalt standen, vocht en stroom op die Home Assistant nog bewaart. Bestaande AERIS-gegevens blijven ongewijzigd.",
		complete_source: "Andere bron voor de stand (optioneel)",
		complete_go: "Aanvullen",
		added: "Toegevoegd",
		hours: "uur vocht",
		runs: "standperiodes",
		nothing: "Geen oudere gegevens gevonden.",
		min: "min",
		hour: "u",
		day: "Dag",
		per_hour: "per uur",
		per_day: "per dag",
		from_to: "van"
	},
	en: {
		today: "Today",
		two_days: "2 days",
		week: "Week",
		month: "Month",
		period: "Period",
		older: "Earlier period",
		newer: "Later period",
		this_period: "This period",
		below: "below the humidity limit",
		dry: "Dry",
		raised: "Raised",
		wet: "Too humid",
		showers: "Showers",
		average: "avg",
		boost: "Extra ventilation",
		times: "times",
		drying: "Drying time",
		median: "median of",
		power: "Energy",
		priced: "price known for",
		before: "previous period",
		history: "History",
		humidity: "Humidity",
		shower: "Shower",
		zoom: "Drag across the chart to zoom in.",
		reset: "Whole period",
		rhythm: "Daily rhythm",
		rhythm_help: "Brighter means more minutes in that hour. Striped means no measurements. Choose a day to open it.",
		per_stage: "Time per stage",
		controllers: "Two controllers",
		agree: "Both report the same stage",
		disagree: "Currently different",
		unknown_now: "Cannot be compared now",
		same: "equal",
		different: "reported differently for over 2 minutes",
		none_different: "No differences longer than 2 minutes.",
		choose_second: "Is your fan operated by two devices? Choose the second controller in Settings → Rooms and devices and AERIS compares both.",
		coverage: "Data coverage",
		estimated: "Older hours are hourly averages from Home Assistant.",
		empty: "No measurements in this period yet.",
		loading: "Loading…",
		csv: "Download CSV",
		complete: "Complete older history",
		complete_help: "Retrieves stages, humidity and energy still kept by Home Assistant. Existing AERIS data is unchanged.",
		complete_source: "Other source for the stage (optional)",
		complete_go: "Complete",
		added: "Added",
		hours: "hours of humidity",
		runs: "stage periods",
		nothing: "No older data found.",
		min: "min",
		hour: "h",
		day: "Day",
		per_hour: "per hour",
		per_day: "per day",
		from_to: "from"
	}
};
function tn(e, t = []) {
	let n = t.indexOf(e);
	if (n >= 0) return n + 1;
	let r = /^\D*(\d{1,2})(?:\.0)?$/.exec(e.trim());
	return r ? Number(r[1]) : null;
}
function nn(e) {
	let t = [];
	for (let n of e) {
		let e = t.at(-1), r = e?.at(-1);
		e && r && n.at - r.at <= Math.max(n.span, r.span) * 2.1 ? e.push(n) : t.push([n]);
	}
	return t;
}
function rn(e) {
	let t = (e) => (/* @__PURE__ */ new Date(e * 1e3)).toISOString(), n = (e) => /^[=+\-@]/.test(e) ? `"'${e.replaceAll("\"", "\"\"")}"` : `"${e.replaceAll("\"", "\"\"")}"`;
	return [
		"kind,start,end,value",
		...e.humidity.map((e) => `humidity,${t(e.at - e.span / 2)},${t(e.at + e.span / 2)},${e.value.toFixed(1)}`),
		...[
			"stage",
			"second",
			"shower"
		].flatMap((r) => e.runs[r].map((e) => `${r},${t(e.s)},${t(e.e)},${n(e.v)}`)),
		...e.energy.map((n) => `energy_kwh_${e.energy_unit},${t(n.at)},,${n.kwh.toFixed(4)}`)
	].join("\n") + "\n";
}
var an = class extends K {
	constructor(...e) {
		super(...e), this.locale = "en", this.timezone = "UTC", this.period = "week", this.back = 0, this.error = "", this.metric = "boost", this.zoom = null, this.drag = null, this.cursor = null, this.plotWidth = 900, this.source = "", this.result = "", this.busy = !1, this.request = 0;
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			read: { attribute: !1 },
			complete: { attribute: !1 },
			locale: {},
			timezone: {},
			period: { state: !0 },
			back: { state: !0 },
			data: { state: !0 },
			error: { state: !0 },
			metric: { state: !0 },
			zoom: { state: !0 },
			drag: { state: !0 },
			cursor: { state: !0 },
			plotWidth: { state: !0 },
			source: { state: !0 },
			result: { state: !0 },
			busy: { state: !0 }
		};
	}
	get text() {
		return en[this.locale];
	}
	connectedCallback() {
		super.connectedCallback(), this.timer = window.setInterval(() => {
			!document.hidden && this.back === 0 && this.load();
		}, 3e5);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), clearInterval(this.timer), this.resize?.disconnect();
	}
	firstUpdated() {
		typeof ResizeObserver < "u" && (this.resize = new ResizeObserver(() => {
			this.plotWidth = Math.max(200, this.clientWidth - q - 60);
		}), this.resize.observe(this)), this.load();
	}
	updated(e) {
		(e.has("period") && e.get("period") !== void 0 || e.has("back") && e.get("back") !== void 0) && this.load();
	}
	async load() {
		if (!this.read) return;
		let e = ++this.request;
		try {
			let t = await this.read({
				period: this.period,
				back: this.back
			});
			if (e !== this.request) return;
			this.data = t, this.error = "";
		} catch (t) {
			e === this.request && (this.error = String(t.message ?? t));
		}
	}
	select(e, t = 0) {
		this.period = e, this.back = t, this.zoom = null, this.cursor = null;
	}
	openDay(e) {
		let t = (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA", { timeZone: this.timezone });
		this.select("today", Math.round((Date.parse(t) - Date.parse(e)) / 864e5));
	}
	num(e, t = 1) {
		return e == null ? "—" : new Intl.NumberFormat(this.locale, { maximumFractionDigits: t }).format(e);
	}
	date(e, t) {
		return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(this.locale, {
			timeZone: this.timezone,
			...t
		});
	}
	moment(e) {
		return this.date(e, {
			weekday: "short",
			day: "numeric",
			month: "short",
			hour: "2-digit",
			minute: "2-digit"
		});
	}
	duration(e) {
		if (e == null) return "—";
		let t = Math.round(e / 60);
		return t < 60 ? `${t} ${this.text.min}` : `${Math.floor(t / 60)}${this.text.hour}${t % 60 ? String(t % 60).padStart(2, "0") : ""}`;
	}
	stageClass(e) {
		let t = Math.max(2, this.data?.stage_options.length || 4), n = tn(e, this.data?.stage_options);
		return n === null ? "stage-none" : `stage-${Math.min(4, Math.max(1, Math.round(1 + (n - 1) * 3 / (t - 1))))}`;
	}
	primaryName() {
		return this.data?.primary || (this.locale === "nl" ? "Ventilatiestand" : "Ventilation stage");
	}
	toolbar() {
		let e = this.text, t = this.data, n = {
			day: "numeric",
			month: "short"
		};
		return I`<div class="toolbar"><div class="segments" role="group" aria-label=${e.period}>${dt.map((t) => I`<button aria-pressed=${this.period === t} @click=${() => this.select(t)}>${e[t]}</button>`)}</div>
  <div class="pager"><button aria-label=${e.older} ?disabled=${!t?.has_older} @click=${() => this.select(this.period, this.back + 1)}>‹</button><span>${t ? this.date(t.start, n) + (this.period === "today" ? "" : ` – ${this.date(t.end - 1, n)}`) : ""}</span><button aria-label=${e.newer} ?disabled=${this.back === 0} @click=${() => this.select(this.period, this.back - 1)}>›</button></div></div>`;
	}
	ring(e) {
		let t = this.text, n = e.humidity, r = n.dry + n.raised + n.wet, i = [
			["dry", n.dry],
			["raised", n.raised],
			["wet", n.wet]
		].filter(([, e]) => e > 0), a = 2 * Math.PI * 52, o = 0, s = r ? Math.round((n.dry + n.raised) / r * 100) : null;
		return I`<div class="ring"><svg viewBox="0 0 130 130" role="img" aria-label=${`${s ?? "—"}% ${t.below}`}><circle class="track" cx="65" cy="65" r="52"/>${i.map(([e, t]) => {
			let n = t / r * a, s = i.length > 1 ? 2 : 0, c = L`<circle class=${"arc " + e} cx="65" cy="65" r="52" stroke-dasharray=${`${Math.max(.5, n - s)} ${a}`} stroke-dashoffset=${-o} transform="rotate(-90 65 65)"/>`;
			return o += n, c;
		})}</svg><div class="ring-text"><strong>${s === null ? "—" : s + "%"}</strong><span>${t.below}</span></div></div>
  <dl class="ring-legend">${[
			"dry",
			"raised",
			"wet"
		].map((e) => I`<div><dt><i class=${e}></i>${t[e]} <small>${this.data ? e === "dry" ? `≤ ${this.data.limits.low}%` : e === "wet" ? `≥ ${this.data.limits.high}%` : `${this.data.limits.low}–${this.data.limits.high}%` : ""}</small></dt><dd>${r ? Math.round(n[e] / r * 100) + "%" : "—"}</dd></div>`)}</dl>`;
	}
	tile(e, t, n, r) {
		return I`<div class="tile"><span>${e}</span><strong>${t}</strong><small>${n}</small>${r ? I`<small>${this.text.before}: ${r}</small>` : z}</div>`;
	}
	overview(e) {
		let t = this.text, n = e.summary, r = e.previous;
		return I`<section class="card"><h2>${t.this_period}</h2><div class="overview"><div class="ring-block">${this.ring(n)}</div><div class="tiles">
  ${this.tile(t.showers, this.num(n.showers, 0), n.showers ? `${t.average} ${this.duration(n.shower_seconds / n.showers)}` : "", r ? this.num(r.showers, 0) : void 0)}
  ${this.tile(t.boost, this.duration(n.boost_seconds), n.boosts === null ? "" : `${n.boosts} ${t.times}`, r ? this.duration(r.boost_seconds) : void 0)}
  ${this.tile(t.drying, n.drying.median_minutes === null ? "—" : `${this.num(n.drying.median_minutes, 0)} ${t.min}`, n.drying.count ? `${t.median} ${n.drying.count}` : "", r && r.drying.median_minutes !== null ? `${this.num(r.drying.median_minutes, 0)} ${t.min}` : void 0)}
  ${this.tile(t.power, n.energy.kwh === null ? "—" : `${this.num(n.energy.kwh, 2)} kWh`, n.energy.cost === null ? "" : `€ ${this.num(n.energy.cost, 2)}${(n.energy.priced_share ?? 1) < .99 ? ` · ${t.priced} ${Math.round((n.energy.priced_share ?? 0) * 100)}%` : ""}`, r && r.energy.kwh !== null ? `${this.num(r.energy.kwh, 2)} kWh` : void 0)}
  </div></div><p class="muted">${t.coverage}: ${Math.round(n.coverage * 100)}%${n.humidity.estimated ? I` · ${t.estimated}` : z}</p></section>`;
	}
	at(e, t, n) {
		let r = e.currentTarget.getBoundingClientRect(), i = this.plotWidth + q + 12;
		return t + Math.max(0, Math.min(1, ((e.clientX - r.left) / r.width * i - q) / this.plotWidth)) * (n - t);
	}
	chart(e) {
		let t = this.text, n = this.plotWidth, [r, i] = this.zoom ?? [e.start, e.end], a = (e) => q + (e - r) / (i - r) * n, o = e.humidity.filter((e) => e.at + e.span >= r && e.at - e.span <= i), s = o.flatMap((e) => [e.low, e.high]), c = Math.max(0, Math.floor(Math.min(e.limits.low, ...s) / 10) * 10), l = Math.min(100, Math.ceil(Math.max(e.limits.high, ...s) / 10) * 10), u = (e) => 20 + (l - e) / (l - c || 1) * 170, d = [
			[
				t.shower,
				e.runs.shower,
				"shower"
			],
			[
				this.primaryName(),
				e.runs.stage,
				"stage"
			],
			...e.second ? [[
				e.second.name,
				e.runs.second,
				"stage"
			]] : []
		], f = (e) => 232 + e * 46, p = f(d.length) + 2, m = Math.max(...e.energy.map((e) => e.kwh), 0), h = e.energy_unit === "day" ? 86400 : 3600, g = p + (e.energy.length ? 78 : 0) + 22, _ = n < 480 ? 3 : 6, v = i - r, y = (e) => this.date(e, v > 259200 ? {
			weekday: "short",
			day: "numeric"
		} : v > 86400 ? {
			weekday: "short",
			hour: "2-digit",
			minute: "2-digit"
		} : {
			hour: "2-digit",
			minute: "2-digit"
		}), b = Math.max(1, Math.ceil(v / 86400 / (n < 480 ? 4 : 10))) * 86400, x = v > 259200 ? Array.from({ length: Math.ceil((e.end - e.start) / b) }, (t, n) => e.start + n * b).filter((e) => e >= r && e <= i) : Array.from({ length: _ + 1 }, (e, t) => r + v * t / _), S = (e) => e.filter((e) => e.e > r && e.s < i), C = this.cursor !== null && this.cursor >= r && this.cursor <= i ? this.cursor : null, w = C === null ? null : o.reduce((e, t) => Math.abs(t.at - C) <= t.span && (!e || Math.abs(t.at - C) < Math.abs(e.at - C)) ? t : e, null), T = (e) => C === null ? null : e.find((e) => e.s <= C && e.e >= C)?.v ?? null, E = T(e.runs.shower);
		return I`<section class="card"><div class="head"><h2>${t.history}</h2>${this.zoom ? I`<button @click=${() => this.zoom = null}>${t.reset}</button>` : z}</div>
  <div class="chart"><svg viewBox=${`0 0 ${n + q + 12} ${g}`} role="img" aria-label=${`${t.history}: ${t.humidity}, ${d.map((e) => e[0]).join(", ")}`}
   @pointerdown=${(e) => {
			if (e.pointerType === "touch") return;
			let t = this.at(e, r, i);
			this.drag = [t, t], e.currentTarget.setPointerCapture?.(e.pointerId);
		}}
   @pointermove=${(e) => {
			let t = this.at(e, r, i);
			this.cursor = t, this.drag &&= [this.drag[0], t];
		}}
   @pointerup=${() => {
			if (this.drag) {
				let [e, t] = [...this.drag].sort((e, t) => e - t);
				t - e >= Math.max(900, (i - r) * .02) && (this.zoom = [e, t]);
			}
			this.drag = null;
		}}
   @pointerleave=${() => {
			this.cursor = null;
		}} @pointercancel=${() => {
			this.drag = null;
		}}>
   <defs><clipPath id="plot"><rect x=${q} y="0" width=${n} height=${g}/></clipPath></defs>
   <text class="label" x=${q} y="12">${t.humidity} (%)</text>
   ${[
			0,
			1,
			2
		].map((e) => {
			let t = l - (l - c) * e / 2;
			return L`<line class="grid" x1=${q} x2=${q + n} y1=${u(t)} y2=${u(t)}/><text class="axis" x=${q - 8} y=${u(t) + 4} text-anchor="end">${t}</text>`;
		})}
   <line class="limit" x1=${q} x2=${q + n} y1=${u(e.limits.high)} y2=${u(e.limits.high)}/><text class="axis" x=${q + n} y=${u(e.limits.high) - 5} text-anchor="end">${t.wet} ≥ ${e.limits.high}%</text>
   <g clip-path="url(#plot)">${nn(o).map((e) => L`<polygon class="band" points=${[...e.map((e) => `${a(e.at)},${u(e.high)}`), ...[...e].reverse().map((e) => `${a(e.at)},${u(e.low)}`)].join(" ")}/><polyline class="humidity" points=${(e.length > 1 ? e.map((e) => `${a(e.at)},${u(e.value)}`) : [`${a(e[0].at - e[0].span / 2)},${u(e[0].value)}`, `${a(e[0].at + e[0].span / 2)},${u(e[0].value)}`]).join(" ")}/>`)}
   ${d.map(([, e, r], i) => L`<rect class="lane" x=${q} y=${f(i)} width=${n} height="16" rx="3"/>${S(e).filter((e) => r !== "shower" || e.v === "on").map((e) => L`<rect class=${r === "shower" ? "shower" : this.stageClass(e.v)} x=${a(e.s)} y=${f(i)} width=${Math.max(1.5, a(e.e) - a(e.s))} height="16"><title>${r === "shower" ? t.shower : e.v} · ${this.moment(e.s)} – ${this.moment(e.e)}</title></rect>`)}`)}
   ${m ? e.energy.filter((e) => e.at + h > r && e.at < i).map((e) => {
			let t = e.kwh / m * 48;
			return L`<rect class="energy" x=${a(e.at) + 1} y=${p + 66 - t} width=${Math.max(1, h / v * n - 2)} height=${t} rx="2"><title>${this.num(e.kwh, 3)} kWh · ${this.moment(e.at)}</title></rect>`;
		}) : z}</g>
   ${d.map(([e], t) => L`<text class="label" x=${q} y=${f(t) - 7}>${e}</text>`)}
   ${e.energy.length ? L`<text class="label" x=${q} y=${p + 9}>${t.power} · kWh ${e.energy_unit === "day" ? t.per_day : t.per_hour} · max ${this.num(m, 2)}</text><line class="grid" x1=${q} x2=${q + n} y1=${p + 66} y2=${p + 66}/>` : z}
   ${x.map((e, t) => L`<text class="axis" x=${a(e)} y=${g - 4} text-anchor=${t === 0 || a(e) < q + 20 ? "start" : a(e) > q + n - 30 ? "end" : "middle"}>${y(e)}</text>`)}
   ${this.drag ? L`<rect class="selection" x=${a(Math.min(...this.drag))} y="16" width=${Math.abs(a(this.drag[1]) - a(this.drag[0]))} height=${g - 38}/>` : z}
   ${C === null ? z : L`<line class="cursor" x1=${a(C)} x2=${a(C)} y1="16" y2=${g - 20}/>`}
  </svg></div>
  <p class="readout" aria-live="off">${C === null ? I`<span class="mouse">${t.zoom}</span>` : I`<strong>${this.moment(C)}</strong> · ${w ? this.num(w.value) + " %" : "—"} · ${T(e.runs.stage) ?? "—"}${e.second ? I` / ${T(e.runs.second) ?? "—"}` : z}${E === "on" ? I` · ${t.shower}` : z}`}</p></section>`;
	}
	heat(e) {
		let t = this.text, n = {
			boost: "heat-boost",
			shower: "heat-shower",
			wet: "heat-wet"
		}[this.metric];
		return I`<section class="card"><div class="head"><h2>${t.rhythm}</h2><div class="segments small" role="group" aria-label=${t.rhythm}>${[
			"boost",
			"shower",
			"wet"
		].map((e) => I`<button aria-pressed=${this.metric === e} @click=${() => this.metric = e}>${e === "boost" ? t.boost : e === "shower" ? t.shower : t.wet}</button>`)}</div></div>
  <div class="heat"><div class="heat-row axis-row"><span></span><div class="hours">${[
			0,
			6,
			12,
			18
		].map((e) => I`<span style=${`grid-column:${e + 1}/span 6`}>${e}:00</span>`)}</div><span></span></div>
  ${e.rhythm.map((e) => {
			let r = e.hours.filter((e) => e[this.metric] !== null), i = r.reduce((e, t) => e + (t[this.metric] ?? 0), 0), a = (/* @__PURE__ */ new Date(e.day + "T12:00:00Z")).toLocaleDateString(this.locale, {
				weekday: "short",
				day: "numeric",
				timeZone: "UTC"
			});
			return I`<div class="heat-row"><button class="day" @click=${() => this.openDay(e.day)}>${a}</button><div class="hours" role="img" aria-label=${`${a}: ${r.length ? this.duration(i * 60) : t.empty}`}>${e.hours.map((e, r) => {
				let i = e[this.metric];
				return I`<i class=${i === null ? "unknown" : i > 0 ? n : ""} style=${i ? `opacity:${(.25 + .75 * Math.min(1, i / 60)).toFixed(2)}` : ""} title=${`${a} ${r}:00 · ${i === null ? "—" : Math.round(i) + " " + t.min}`}></i>`;
			})}</div><span class="total">${r.length ? this.duration(i * 60) : "—"}</span></div>`;
		})}</div><p class="muted">${t.rhythm_help}</p></section>`;
	}
	stages(e) {
		let t = this.text, n = e.summary, r = [...e.stage_options, ...Object.keys(n.stages).filter((t) => !e.stage_options.includes(t))];
		return I`<section class="card"><h2>${t.per_stage}</h2>${n.stage_seconds ? r.map((e) => {
			let t = n.stages[e] ?? 0, r = t / n.stage_seconds * 100;
			return I`<div class="bar-row"><span>${e}</span><div class="bar"><i class=${this.stageClass(e)} style=${`width:${r}%`}></i></div><span class="total">${this.duration(t)} · ${r > 0 && r < 1 ? "<1" : Math.round(r)}%</span></div>`;
		}) : I`<p class="muted">${t.empty}</p>`}</section>`;
	}
	controllers(e) {
		let t = this.text, n = e.summary.controllers;
		return I`<section class="card"><h2>${t.controllers}</h2>${e.second ? I`<p class=${"agreement " + (e.second.agrees === null ? "" : e.second.agrees ? "yes" : "no")}>${e.second.agrees === null ? t.unknown_now : e.second.agrees ? `✓ ${t.agree}` : `⚠ ${t.disagree}`}</p>
  <p class="muted">${this.primaryName()} / ${e.second.name}${e.second.state ? ` · ${e.second.state}` : ""}</p>
  ${n.compared ? I`<p><strong>${this.num((1 - n.different / n.compared) * 100)}%</strong> ${t.same} · ${this.duration(n.different)} ${t.different}</p>` : z}
  ${n.spans.length ? I`<div class="scroll"><table><tbody>${[...n.spans].reverse().slice(0, 5).map((e) => I`<tr><td>${this.moment(e.s)}</td><td>${this.duration(e.e - e.s)}</td><td>${e.primary} / ${e.second}</td></tr>`)}</tbody></table></div>` : n.compared ? I`<p class="muted">${t.none_different}</p>` : z}` : I`<p class="muted">${t.choose_second}</p>`}</section>`;
	}
	async completeHistory() {
		if (this.complete && !this.busy) {
			this.busy = !0, this.result = "";
			try {
				let e = await this.complete(this.source), t = (e.stage_runs ?? 0) + (e.second_runs ?? 0);
				this.result = e.humidity_hours || t || e.energy_hours ? `${this.text.added}: ${e.humidity_hours ?? 0} ${this.text.hours}, ${t} ${this.text.runs}, ${e.energy_hours ?? 0} ${this.text.hour} ${this.text.power.toLowerCase()}.` : this.text.nothing, await this.load();
			} catch (e) {
				this.result = String(e.message ?? e);
			} finally {
				this.busy = !1;
			}
		}
	}
	tools(e) {
		let t = this.text;
		return I`<section class="card tools"><button @click=${() => {
			let t = URL.createObjectURL(new Blob([rn(e)], { type: "text/csv" })), n = document.createElement("a");
			n.href = t, n.download = `aeris-${e.period}.csv`, n.click(), setTimeout(() => URL.revokeObjectURL(t), 2e3);
		}}>${t.csv}</button>
  ${this.hass?.user?.is_admin && this.complete ? I`<details><summary>${t.complete}</summary><p class="muted">${t.complete_help}</p><label>${t.complete_source}<ha-selector .hass=${this.hass} .selector=${{ entity: { domain: ["sensor", "select"] } }} .value=${this.source} @value-changed=${(e) => {
			e.stopPropagation(), this.source = e.detail.value ?? "";
		}}></ha-selector></label><button ?disabled=${this.busy} @click=${() => this.completeHistory()}>${t.complete_go}</button>${this.result ? I`<p role="status">${this.result}</p>` : z}</details>` : z}</section>`;
	}
	render() {
		let e = this.data;
		return I`${this.toolbar()}${this.error ? I`<p class="error" role="alert">${this.error}</p>` : z}${e ? I`${this.overview(e)}${e.humidity.length || e.runs.stage.length ? this.chart(e) : I`<section class="card"><p class="muted">${this.text.empty}</p></section>`}${this.heat(e)}<div class="pair">${this.stages(e)}${this.controllers(e)}</div><slot></slot>${this.tools(e)}` : this.error ? z : I`<p class="muted">${this.text.loading}</p>`}`;
	}
	static {
		this.styles = o`
 :host{display:block;--s1:#d5dcd8;--s2:#93cdbd;--s3:#37a088;--s4:#0c6250;--dry:#16917a;--raised:#e0a526;--wet:#c62828;--shower:#1f5fc4;--energy:#8c7bc4}
 :host([dark]){--s1:#39423e;--s2:#2f7566;--s3:#55b49e;--s4:#b4efe0;--dry:#65a69a;--raised:#c5ab59;--wet:#ff7a7a;--shower:#6f9fd6;--energy:#a294d6}
 *{box-sizing:border-box}h2{font:600 18px var(--z-font);margin:0 0 14px}p{line-height:1.5}button{font:inherit;min-height:40px;padding:8px 14px;border:1px solid var(--z-border);border-radius:10px;background:var(--z-card);color:var(--z-text);cursor:pointer}button:disabled{opacity:.4;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--accent,#2475bb);outline-offset:2px}
 .card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.muted,small{color:var(--z-muted);font-size:13px}.muted{margin:12px 0 0}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px}
 .toolbar,.head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.toolbar{margin-bottom:18px}.head{margin-bottom:12px}.head h2{margin:0}
 .segments{display:inline-flex;padding:4px;gap:2px;border-radius:12px;background:var(--z-track)}.segments button{border:0;background:none;border-radius:9px;white-space:nowrap}.segments button[aria-pressed=true]{background:var(--z-card);font-weight:600;box-shadow:0 1px 3px #0002}.small button{min-height:36px;padding:6px 11px;font-size:13px}
 .pager{display:flex;align-items:center;gap:8px;font-variant-numeric:tabular-nums}.pager span{min-width:112px;text-align:center;font-size:14px}.pager button{width:40px;padding:0;font-size:20px}
 .overview{display:grid;grid-template-columns:minmax(280px,1fr) 2fr;gap:28px;align-items:center}.ring-block{display:flex;align-items:center;gap:20px}.ring{position:relative;width:138px;flex:none}.ring svg{display:block;width:100%}.ring circle{fill:none;stroke-width:12}.track{stroke:var(--z-track)}.arc.dry{stroke:var(--dry)}.arc.raised{stroke:var(--raised)}.arc.wet{stroke:var(--wet)}.ring-text{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.ring-text strong{font-size:27px;font-weight:600}.ring-text span{font-size:11px;color:var(--z-muted);max-width:76px;line-height:1.25}
 .ring-legend{margin:0;flex:1;min-width:0}.ring-legend div{display:flex;justify-content:space-between;gap:8px;padding:6px 0;font-size:14px}.ring-legend dd{margin:0;font-weight:600}.ring-legend small{white-space:nowrap}.ring-legend i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:7px}i.dry{background:var(--dry)}i.raised{background:var(--raised)}i.wet{background:var(--wet)}
 .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}.tile{border:1px solid var(--z-border);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:3px;min-height:112px}.tile span{font-size:13px;color:var(--z-muted)}.tile strong{font-size:23px;font-weight:600}
 .chart svg{display:block;width:100%;height:auto;touch-action:pan-y;user-select:none;cursor:crosshair}.axis{fill:var(--z-muted);font:12px var(--z-font)}.label{fill:var(--z-text);font:12px var(--z-font)}.grid{stroke:var(--z-border)}.limit{stroke:var(--wet);stroke-dasharray:4 4;opacity:.7}.humidity{fill:none;stroke:var(--z-charge);stroke-width:2;stroke-linejoin:round}.band{fill:var(--z-charge);opacity:.13}.lane{fill:var(--z-track);opacity:.45}.energy{fill:var(--energy)}rect.shower{fill:var(--shower)}.cursor{stroke:var(--z-text);opacity:.5}.selection{fill:var(--z-charge);opacity:.16}
 rect.stage-1{fill:var(--s1)}rect.stage-2{fill:var(--s2)}rect.stage-3{fill:var(--s3)}rect.stage-4{fill:var(--s4)}rect.stage-none{fill:var(--z-muted);opacity:.35}i.stage-1{background:var(--s1)}i.stage-2{background:var(--s2)}i.stage-3{background:var(--s3)}i.stage-4{background:var(--s4)}i.stage-none{background:var(--z-muted)}
 .readout{font-size:13px;color:var(--z-muted);margin:10px 0 0;min-height:1.5em}.readout strong{color:var(--z-text)}
 .heat-row{display:grid;grid-template-columns:62px minmax(0,1fr) 58px;gap:8px;align-items:center;margin-bottom:3px}.hours{display:grid;grid-template-columns:repeat(24,minmax(0,1fr));gap:2px}.hours i{height:24px;border-radius:3px;background:var(--z-track)}.hours i.unknown{background:repeating-linear-gradient(135deg,var(--z-track) 0 2px,transparent 2px 5px)}.hours i.heat-boost{background:var(--dry)}.hours i.heat-shower{background:var(--shower)}.hours i.heat-wet{background:var(--wet)}.axis-row{font-size:12px;color:var(--z-muted)}.day{border:0;background:none;padding:2px 4px;min-height:24px;font-size:13px;text-align:left;border-radius:6px;white-space:nowrap}.day:hover{background:var(--z-track)}.total{text-align:right;font-size:13px;font-variant-numeric:tabular-nums;white-space:nowrap}
 .pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:18px}.pair .card{margin-bottom:18px}.bar-row{display:grid;grid-template-columns:76px minmax(0,1fr) 112px;gap:12px;align-items:center;padding:7px 0;font-size:14px}.bar{height:12px;background:var(--z-track);border-radius:4px;overflow:hidden}.bar i{display:block;height:100%;border-radius:0 4px 4px 0;min-width:0}
 .agreement{margin:0;font-weight:600}.agreement.yes{color:var(--z-good-text)}.agreement.no{color:var(--z-bad-text)}.scroll{overflow:auto}table{width:100%;border-collapse:collapse;font-size:13px}td{padding:8px 6px 8px 0;border-top:1px solid var(--z-border)}
 .tools{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}.tools details{flex:1;min-width:min(100%,260px)}summary{cursor:pointer;padding:9px 0}.tools label{display:block;font-size:13px;margin:14px 0}
 @media(hover:none){.mouse{display:none}}
 @media(max-width:900px){.overview{grid-template-columns:minmax(0,1fr)}}
 @media(max-width:700px){.card{padding:16px}.toolbar .segments{display:flex;width:100%}.segments button{flex:1;padding:8px 6px}.pager{width:100%;justify-content:space-between}.tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.tile strong{font-size:20px}.ring{width:120px}.ring-block{gap:14px}.heat-row{grid-template-columns:48px minmax(0,1fr) 46px;gap:5px}.hours{gap:1px}.hours i{height:20px}.head .segments{width:100%;display:flex}.bar-row{grid-template-columns:62px minmax(0,1fr) 98px;gap:8px}}
 `;
	}
}, q = 34;
customElements.get("aeris-analysis") || customElements.define("aeris-analysis", an);
// src/theme.ts
var on = o`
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
`, sn = {
	nl: {
		hour_range: "Tijdsbereik",
		notification_example: "Voorbeeldmelding",
		notification_send_test: "Verstuur testmelding",
		notification_test_sent: "Testmelding verstuurd naar Home Assistant.",
		decision_history: "Besluitlogboek",
		decision_history_empty: "Er zijn nog geen besluiten vastgelegd.",
		decision_blocked: "Blokkade",
		decision_actual: "Gemeten toestand",
		decision_advice: "Berekend advies",
		decision_proposed: "Voorgesteld doel",
		decision_same: "Advies en voorgesteld doel",
		decision_explanation_title: "Wat betekenen deze waarden?",
		decision_explanation: "Het berekende advies komt uit de regels. Het voorgestelde doel is de uitkomst na toepassing van de actieve voorwaarden. In simulatie blijft het bij een berekening. De gemeten toestand geeft weer wat het apparaat op dat moment rapporteerde.",
		decision_no_target: "Geen doel",
		plan: "Plan",
		control: "Regeling",
		savings: "Besparing",
		analysis: "Analyse",
		second_actuator: "Tweede regelaar van dezelfde ventilator",
		second_actuator_help: "Optioneel. AERIS vergelijkt de gemelde stand, maar stuurt automatisch alleen via het eerste apparaat.",
		settings: "Instellingen",
		diagnostics: "Diagnose",
		shadow: "Shadow Mode · automatische aansturing uit",
		refresh: "Vernieuwen",
		loading: "Verbinden met Home Assistant…",
		error: "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.",
		empty: "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.",
		observed: "Gemeten historie",
		predicted: "Voorspelling",
		forecast_missing: "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.",
		outside: "Buiten",
		price: "Actueel tarief",
		presence: "Aanwezigheid",
		shower: "Douche",
		vacation: "Vakantie",
		unknown: "Onbekend",
		yes: "Ja",
		no: "Nee",
		temperature: "Temperatuur",
		humidity: "Vochtigheid",
		co2: "CO₂",
		voc: "VOC",
		desired: "Voorgesteld doel",
		actual: "Werkelijk doel",
		reason: "Reden",
		blocked: "Geblokkeerd door",
		override: "Tijdelijk voorstel",
		minutes: "Duur (minuten)",
		apply: "Toepassen",
		clear: "Override opheffen",
		save: "Instellingen opslaan",
		search: "Instellingen zoeken",
		export: "Configuratie exporteren",
		import_config: "Configuratie importeren",
		reset: "Standaardwaarden herstellen",
		zone: "Zone",
		add: "Zone toevoegen",
		remove: "Verwijderen",
		name: "Naam",
		actuator: "Apparaat voor aansturing",
		window: "Open raam",
		select_options: "Select-standen (laag naar hoog, met komma’s)",
		number_min: "Minimum number-apparaat",
		number_max: "Maximum number-apparaat",
		area: "Ruimte",
		device: "Apparaat",
		duration: "Duur",
		coverage: "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.",
		no_savings: "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.",
		consumption: "Geobserveerd verbruik vandaag",
		cost: "Bekende kosten van geobserveerde intervallen",
		reference: "Referentiemethode",
		csv: "CSV downloaden",
		diagnostic_export: "Anonieme diagnose",
		mode: "Bedrijfsmodus",
		armed: "Fysieke aanstuurbevoegdheid",
		issues: "Broncontroles",
		events: "Beslissingen en acties",
		safe: "Automatische aansturing uit",
		no_issues: "Geen problemen bij geconfigureerde bronnen gevonden.",
		no_events: "Nog geen aanstuurverzoeken vastgelegd.",
		now: "Nu",
		source: "Bron",
		help: "Informatie",
		unit: "Eenheid",
		recommended: "Beginwaarde",
		allowed: "Toegestaan bereik",
		imported: "Configuratie geïmporteerd in Shadow Mode.",
		saved: "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.",
		failed: "Verzoek mislukt",
		confirm_reset: "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.",
		no_entry: "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.",
		future: "Toekomst",
		past: "Verleden",
		heat_loss: "Geschat voelbaar warmteverlies",
		drying: "Buitenlucht is droger",
		model: "Thermisch leren",
		samples: "monsters",
		ready: "Gereed",
		not_ready: "Nog niet gereed",
		table: "Metingen en voorstellen",
		beta: "Bèta · observeren en valideren",
		tariff_period: "Tarief geldig",
		weather: "Beschikbare weersverwachting",
		manual: "Bestaande handmatige override houdt voorrang.",
		default_name: "Nieuwe zone",
		mode_notice: "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.",
		forecast_disclaimer: "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.",
		readiness_title: "Klaar voor overname?",
		readiness_ready: "Alles wat nodig is, is in orde. Kies hieronder zelf wanneer AERIS gaat sturen.",
		readiness_open: "Nog {n} punt(en) te regelen voordat AERIS veilig kan sturen.",
		readiness_optional: "aanbevolen",
		control_ok: "AERIS stuurt de ventilatie.",
		control_lost: "AERIS heeft bevoegdheid, maar stuurt nu niet",
		ready_actuator: "Ventilator is bereikbaar",
		ready_humidity: "Vochtmeting is beschikbaar",
		ready_owner: "Geen andere automatisering bedient de ventilator",
		ready_uncertain: "Mogelijke andere regelaars zijn beoordeeld",
		ready_reviewed: "Eigenaarschap is door jou gecontroleerd",
		ready_resume: "Sturing hervat na een herstart",
		ready_fallback: "Er is een automatisering als vangnet",
		ready_notification: "Telefoon ontvangt een melding als de sturing wegvalt",
		ready_no_hold: "Geen lopende handbediening",
		fallback_controllers: "Automatisering als vangnet",
		fallback_controllers_help: "Mag dezelfde ventilator bedienen als AERIS uitvalt. Laat die automatisering alleen ingrijpen als binary_sensor.aeris_control_active niet aan is.",
		accept_controllers: "Deze bedienen mijn ventilator niet",
		accepted_controllers: "Beoordeeld als geen regelaar",
		accept_help: "AERIS kan van deze automatiseringen en scripts niet uitlezen wat ze bedienen. Controleer de lijst; een automatisering die de ventilator aantoonbaar bedient, blijft altijd blokkeren.",
		reasons: {
			until_humidity_low: "Tot vocht hersteld",
			until_shower_dry: "Tot badkamer nagedroogd",
			no_controlled_zone: "Geen ruimte met een apparaat om te sturen",
			actuator_unavailable: "Ventilator niet bereikbaar",
			humidity_unavailable: "Vochtmeting ontbreekt",
			action_unconfirmed: "Ventilator volgde de opdracht niet",
			authority_retained: "Automatische bevoegdheid blijft behouden",
			comfort: "Comfortperiode",
			night: "Nachtverlaging",
			away: "Bevestigd afwezig",
			vacation: "Vakantie",
			manual_override: "Handmatige override",
			summer: "Zomerstand",
			open_window: "Open raam",
			frost: "Vorstbescherming",
			missing_temperature: "Temperatuur ontbreekt",
			air_quality: "Luchtkwaliteit heeft voorrang",
			shower_or_humidity: "Douche, koken of vochtvraag",
			drying: "Badkamer droogt",
			dry: "Ontvochtigen",
			base_ventilation: "Noodzakelijke basisventilatie",
			missing_sensors: "Terugval bij sensorstoring",
			boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren",
			minimum_switch_interval: "Minimale schakeltijd",
			shadow: "Shadow Mode",
			monitoring: "Monitoring",
			paused: "Gepauzeerd",
			not_armed: "Geen fysieke aanstuurbevoegdheid",
			advice: "Advies",
			automatic: "Automatisch",
			sensor_unavailable_or_stale: "Ontbrekende of oude meting",
			competing_controller: "Andere regeling bezit dit apparaat",
			entity: "Sensor of handmatige prijs",
			zephyr: "ZEPHYR · all-in kwartierprijzen",
			source_missing: "Bron bestaat niet",
			source_unavailable: "Bron is onbekend of niet beschikbaar",
			source_invalid: "Ongeldige waarde of eenheid",
			source_timestamp_invalid: "Ongeldige meettijd",
			source_stale: "Laatste rapportage is te oud",
			insufficient_sources: "Onvoldoende geldige bronnen",
			analysis_only: "Alleen meten · telt niet mee voor sturing",
			simulation: "Simulatie geregistreerd",
			skipped: "Overgeslagen",
			approval_required: "Wacht op keuze",
			zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief",
			zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie",
			zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar",
			notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel",
			notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel",
			service_failed: "Aanroep mislukt; bevoegdheid ingetrokken",
			source_jump: "Plotselinge meetsprong",
			source_flatline_suspected: "Langdurig exact gelijk; controleer bron",
			source_outlier: "Uitschieter tegenover overeenstemmende bronnen",
			source_disagreement: "Bronnen verschillen sterk",
			shared_physical_source: "Zelfde apparaat; niet dubbel meegeteld",
			sustained_source_outage: "Bron langdurig onbruikbaar",
			manual_control: "Handbediening heeft tijdelijk voorrang",
			manual_user: "Handmatig door gebruiker",
			external_or_device: "Ander systeem of apparaatbediening",
			none: "Geen externe regeling opgegeven",
			unknown: "Onbekend; eerst controleren",
			node_red: "Node-RED (opgegeven)",
			other: "Ander extern systeem (opgegeven)",
			observation_only: "Alleen meten",
			weekly_schedule: "Weekprogramma",
			predictive_start: "Geleerd voorverwarmen",
			predictive_stop: "Geleerd eerder stoppen",
			learning: "Nog aan het leren",
			insufficient_response_samples: "Meer opwarm- en afkoelmetingen nodig",
			insufficient_temperature_spread: "Meer variatie in temperatuur nodig",
			model_not_identifiable: "Modelparameters nog niet onderscheidbaar",
			response_coefficients_unphysical: "Model voldoet nog niet aan natuurkundige grenzen",
			heating: "Verwarming",
			loss: "Warmteverlies",
			wind_loss: "Windafhankelijk verlies",
			cloud_solar_proxy: "Zonbenadering uit bewolking",
			insufficient_drying_samples: "Meer betrouwbare droogmetingen nodig",
			drying_conditions_changed: "Ventilatiestand of meetdekking veranderde",
			drying_trend_unreliable: "Nog geen betrouwbare droogtrend",
			no_drying_episode: "Nog geen geschikte vocht-episode",
			observed_drying: "Verwachte daling bij huidige gemeten ventilatie",
			shower_sensor: "Bestaande douche-detectie",
			humidity_inferred: "Afgeleid uit vocht; douche niet bewezen",
			observation_gap: "Onderbroken meetreeks",
			episode_timeout: "Episode langer dan vier uur; controle nodig",
			drying_slower_than_reference: "Drogen duurt langer dan de geleerde referentie",
			ventilator_power_anomaly: "Afwijkend ventilatorvermogen bij dezelfde stand",
			insufficient_complete_days: "Nog onvoldoende volledige, vergelijkbare dagen",
			outliers_reduce_coverage: "Te weinig dagen na uitschietercontrole",
			no_fit: "Nog geen bruikbaar referentiemodel",
			nonpositive_slope: "Referentiemodel nog niet plausibel",
			learn_stage_power_first: "Ventilatorvermogen per stand wordt nog geleerd",
			phone: "Telefoon",
			panel: "Paneel",
			pending: "Wacht op terugmelding",
			confirmed: "Werkelijke instelling bevestigd",
			unconfirmed: "Instelling niet bevestigd; controleer apparaat",
			failed: "Aanroep mislukt",
			authority_revoked: "Automatische bevoegdheid wordt ingetrokken",
			existing_controllers_retained: "Bestaande regelingen blijven bestaan",
			recorded_history_retained: "Gemeten historie blijft bewaard",
			learning_context_changed: "Modelcontext verandert; nieuwe kalibratie nodig",
			observe: "Alleen observeren",
			planned_return: "Geplande thuiskomst",
			calendar: "Agenda",
			manual_operations: "Handmatige bedieningen",
			manual_raised_with_advice: "Zelf hoger gezet met advies",
			manual_raised_without_advice: "Zelf hoger gezet zonder advies",
			proposals: "Adviesvoorstellen",
			accepted: "Geaccepteerd",
			expired: "Geen reactie / verlopen",
			external_journal_writer: "Andere dagboek- of exportschrijver actief",
			export_outcome_uncertain: "Exportontvangst onzeker; controleer werkblad",
			tariff_unavailable: "Tarief nog niet beschikbaar",
			tariff_source_missing: "De ingestelde tariefbron ontbreekt",
			tariff_unit_invalid: "De tariefbron heeft een onjuiste eenheid",
			tariff_source_unavailable: "De tariefbron is nog niet beschikbaar; er wordt geen prijs aangenomen",
			tariff_validity_unknown: "De geldigheidsperiode van dit tarief is onbekend of verlopen",
			tariff_value_invalid: "De tariefbron levert geen geldig bedrag",
			motion_supported: "Met bewegingsbewijs",
			external: "Externe bron",
			motion_supported_shower: "Beweging en natte aanwijzingen",
			shower_maximum_reached: "Maximale doucheduur bereikt",
			shower_no_recent_motion: "Geen recente positieve beweging",
			shower_wet_evidence_ended: "Water/vochtstijging gestopt",
			awaiting_motion: "Geen recente beweging",
			awaiting_wet_evidence: "Geen voldoende natte aanwijzingen",
			shower_first: "Eerst douche en vocht",
			all_factors: "Alle factoren",
			configured: "Bestaande aanwezigheidsbron",
			person_with_motion: "Persoon met aanvullende beweging",
			auto: "Automatisch beleid",
			cool: "Koelen",
			off: "Uit"
		},
		floor: "Verdieping",
		begane_grond: "Begane grond",
		eerste_verdieping: "Eerste verdieping",
		zolder: "Zolder",
		unassigned: "Niet ingedeeld",
		control_enabled: "Deze zone gebruiken voor aansturing",
		control_zones: "Sturen op deze zones",
		all_when_empty: "Geen selectie: alle ingeschakelde zones tellen mee.",
		aggregation: "Sensoren combineren",
		mean: "Gemiddelde",
		median: "Mediaan",
		minimum_sources: "Minimaal geldige bronnen",
		source_age_help: "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.",
		date_example: "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.",
		panel_only: "Alleen keuzes in dit paneel",
		installed: "Geïnstalleerd",
		latest: "Nieuwste",
		update_available: "Update beschikbaar",
		up_to_date: "Bijgewerkt",
		version_unavailable: "Versiecontrole via Marketplace niet beschikbaar",
		release_notes: "Wijzigingen",
		authority_help: "Herstart, modus- of configuratiewijziging trekt de bevoegdheid in, tenzij Sturing hervatten na herstart aanstaat. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.",
		authority_shadow: "Shadow Mode · alleen simulatie",
		authority_without_notifications: "Fysieke aanstuurbevoegdheid zonder notificaties",
		authority_with_notifications: "Fysieke aanstuurbevoegdheid met notificaties (actionable)",
		active_authority: "Actieve keuze",
		proposal: "Voorstel",
		simulation: "Shadow-test",
		simulate: "Simuleren",
		execute: "Uitvoeren",
		skip: "Overslaan",
		expires: "Geldig tot",
		test_notification: "Keuzenotificatie testen (simulatie)",
		included: "Telt mee",
		excluded: "Telt niet mee",
		sample_age: "Meetleeftijd / toegestaan",
		electricity_zephyr: "Elektriciteit · ZEPHYR",
		active_control_notice: "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.",
		display_floor: "Verdieping weergeven",
		all_floors: "Alle verdiepingen",
		source_confidence: "Bronvertrouwen (laagste)",
		manual_until: "Handbediening tot",
		next_target: "Volgende geplande instelling",
		preheat_lead: "Voorverwarmen",
		response_model: "Woningrespons",
		drying_model: "Droogmodel",
		completed_episodes: "voltooide vocht-episoden",
		learned_tail: "Geleerde nadroogtijd",
		forecast_validation: "Voorspelling getoetst",
		band_coverage: "Binnen onzekerheidsband",
		control_owner: "Regeling/eigenaar",
		reviewed: "Gecontroleerd",
		not_reviewed: "Nog niet gecontroleerd",
		uncertain_targets: "Mogelijke sturing",
		resume_program: "Handpauze opheffen",
		source_overview: "Bronnen per ruimte en verdieping",
		spread: "spreiding",
		practice: "Praktijktest meldingen",
		practice_help: "Gebruik een keuzenotificatie-test bij een zone. Simuleren en overslaan veranderen geen apparaten. Laat ook een test verlopen. De telefoontest is pas bevestigd als de keuze vanaf de telefoon is ontvangen.",
		practice_sent: "Aan meldingsdienst afgegeven",
		practice_accepted: "Simulatie gekozen",
		practice_skipped: "Overslaan gekozen",
		practice_expired: "Verlopen voorstel",
		not_tested: "Nog niet getest",
		phone_delivery_meaning: "Een geslaagde notify-aanroep bewijst nog geen ontvangst op de telefoon. Paneelkeuzes en telefoonkeuzes worden apart gelogd.",
		action_verification: "Voorstel en werkelijke uitvoering",
		status: "Status",
		no_physical_actions: "Nog geen automatische apparaatopdrachten verstuurd. Handbediening blijft apart herkenbaar.",
		shower_history: "Douche- en vochtgeschiedenis",
		peak: "Piek",
		drying_time: "Droogtijd",
		reference_comparison: "Verbruik en referentie",
		reference_help: "Alleen volledige dagen met voldoende meter-, weer- en contextdekking tellen mee. De referentie gebruikt eerdere dagen met vergelijkbare aanwezigheid en comfort. Een verschil is geen bewezen besparing; zonder referentieprofiel blijft het euroverschil onbekend.",
		qualified_days: "gekwalificeerde dagen",
		reference_difference: "Verschil met referentie",
		reference_before: "Referentie vóór",
		reference_band: "Onzekerheidsband referentie",
		walk_forward: "Toetsing zonder toekomstige trainingsdata",
		days: "dagen",
		day: "Dag",
		data_coverage: "Meetdekking per dag",
		meter_coverage: "Meter",
		weather_coverage: "Weer",
		context_coverage: "Aanwezigheid/comfort",
		complete: "Volledig",
		partial: "Onvolledig",
		stage_power: "Gemeten vermogen per ventilatiestand",
		planning_and_ownership: "Weekprogramma, thuiskomst en eigenaarschap",
		zone_calendar: "Agenda voor deze zone",
		calendar_policy: "Betekenis actieve agenda-afspraak",
		planned_return: "Geplande thuiskomst",
		return_target: "Gewenst bij thuiskomst",
		external_controller: "Externe aansturing",
		ownership_reviewed: "Ik heb het eigenaarschap van dit apparaat gecontroleerd",
		calendar_help: "Alleen observeren is standaard. Een afspraak betekent pas afwezigheid of comfort als je dat hier expliciet kiest. Datums volgen de Home Assistant-tijdzone.",
		ownership_help: "Bestaande HA-acties worden op entiteit, groep, apparaat, ruimte, verdieping en label gecontroleerd. Node-RED en andere externe systemen moet je zelf aangeven; onbekend eigenaarschap blokkeert automatische sturing.",
		weekly_schedule: "Weekprogramma van deze zone",
		add_schedule: "Tijdvak toevoegen",
		from: "Vanaf",
		until: "Tot",
		mon: "Ma",
		tue: "Di",
		wed: "Wo",
		thu: "Do",
		fri: "Vr",
		sat: "Za",
		sun: "Zo",
		setup_wizard: "Installatiewizard",
		all_settings: "Alle instellingen",
		wizard_sources: "Bronnen",
		wizard_zones: "Ruimtes",
		wizard_owners: "Regelingen",
		wizard_check: "Broncontrole",
		wizard_review: "Gevolgen",
		wizard_unsaved: "De wizard geeft voorstellen en schakelt niets in. Instellingen worden pas bewaard met Instellingen opslaan; automatische aansturing blijft daarna uit.",
		discovered_rooms: "Gevonden ruimtes en bronnen",
		no_candidates: "Geen bruikbare ruimtebronnen gevonden",
		previous: "Vorige",
		next: "Volgende",
		items: "onderdelen",
		settings_impact: "Gevolgen van wijzigingen",
		preview_changes: "Wijzigingen bekijken",
		no_changes: "Geen wijzigingen",
		maintenance: "Onderhoud en aandachtspunten",
		no_maintenance: "Geen onderhoudssignalen uit de beschikbare metingen.",
		direct_thermostat: "Thermostaat · handbediening",
		direct_thermostat_help: "Deze kaart bedient de bestaande thermostaat rechtstreeks wanneer jij iets instelt. Automatische THERMIS-sturing blijft apart geregeld. Een handmatige wijziging krijgt voorrang.",
		manual_temperature: "Handmatig gewenst",
		set_existing_thermostat: "Bestaande thermostaat instellen",
		water_consumption: "Waterverbruik en douche",
		household_water_help: "Dit is de watermeter van de hele woning, geen afzonderlijke douchemeting. De grafiek toont debiet en beide douchebronnen.",
		water_today: "Water vandaag",
		water_flow: "Waterstroom",
		shower_status: "Tekststatus douche",
		shower_detection: "Douche-detectie",
		groups: {
			notifications: "Meldingen",
			general: "Algemeen",
			advanced: "Geavanceerd",
			sources: "Bronnen",
			tariffs: "Tarieven",
			comfort: "Comfort en planning",
			model: "Leren en referentie",
			zones: "Zones",
			ventilation: "Ventilatie",
			drying: "Drogen",
			air_quality: "Luchtkwaliteit",
			physics: "Woning en luchtstromen",
			airflow: "Luchtstromen",
			safety: "Veiligheid",
			journal: "Gasdagboek en export",
			previous_model: "Vorige modellen vergelijken",
			shower: "Douche-inschatting en bewegingsbewijs",
			presence: "Aanwezigheid",
			decision_log: "Beslislog en spreadsheet",
			exclusions: "Uitsluiten van sturing",
			airco: "Airco"
		},
		airco: "Airco"
	},
	en: {
		hour_range: "Time range",
		notification_example: "Example notification",
		notification_send_test: "Send test notification",
		notification_test_sent: "Test notification sent through Home Assistant.",
		decision_history: "Decision log",
		decision_history_empty: "No decisions have been recorded yet.",
		decision_blocked: "Blocker",
		decision_actual: "Observed state",
		decision_advice: "Calculated advice",
		decision_proposed: "Proposed target",
		decision_same: "Advice and proposed target",
		decision_explanation_title: "What do these values mean?",
		decision_explanation: "Calculated advice comes from the rules. The proposed target is the outcome after applying active constraints. Simulation only computes a target. The observed state is what the device reported at that time.",
		decision_no_target: "No target",
		plan: "Plan",
		control: "Control",
		savings: "Savings",
		analysis: "Analysis",
		second_actuator: "Second controller of the same fan",
		second_actuator_help: "Optional. AERIS compares the reported stage, but only operates the first device automatically.",
		settings: "Settings",
		diagnostics: "Diagnostics",
		shadow: "Shadow Mode · automatic control off",
		refresh: "Refresh",
		loading: "Connecting to Home Assistant…",
		error: "Connection failed. Retry or check Diagnostics.",
		empty: "No zones configured. Add sources and zones in Settings.",
		observed: "Measured history",
		predicted: "Prediction",
		forecast_missing: "No qualified prediction yet. Requires weather coverage and enough valid learning samples.",
		outside: "Outside",
		price: "Current tariff",
		presence: "Presence",
		shower: "Shower",
		vacation: "Vacation",
		unknown: "Unknown",
		yes: "Yes",
		no: "No",
		temperature: "Temperature",
		humidity: "Humidity",
		co2: "CO₂",
		voc: "VOC",
		desired: "Proposed target",
		actual: "Actual target",
		reason: "Reason",
		blocked: "Blocked by",
		override: "Temporary proposal",
		minutes: "Duration (minutes)",
		apply: "Apply",
		clear: "Clear override",
		save: "Save settings",
		search: "Search settings",
		export: "Export configuration",
		import_config: "Import configuration",
		reset: "Restore defaults",
		zone: "Zone",
		add: "Add zone",
		remove: "Remove",
		name: "Name",
		actuator: "Actuator",
		window: "Open window",
		select_options: "Select stages (low to high, comma separated)",
		number_min: "Number device minimum",
		number_max: "Number device maximum",
		area: "Area",
		device: "Device",
		duration: "Duration",
		coverage: "Observed intervals only; this is not a complete day total.",
		no_savings: "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.",
		consumption: "Observed consumption today",
		cost: "Known cost of observed intervals",
		reference: "Reference method",
		csv: "Download CSV",
		diagnostic_export: "Anonymous diagnostics",
		mode: "Mode",
		armed: "Physical authority",
		issues: "Source checks",
		events: "Decision and action log",
		safe: "Automatic control off",
		no_issues: "No configured-source issues detected.",
		no_events: "No action requests recorded.",
		now: "Now",
		source: "Source",
		help: "Information",
		unit: "Unit",
		recommended: "Initial value",
		allowed: "Allowed range",
		imported: "Configuration imported in Shadow Mode.",
		saved: "Settings saved. Physical authority remains disabled.",
		failed: "Request failed",
		confirm_reset: "Restore defaults? Source selections and zones will be cleared. History remains stored.",
		no_entry: "No loaded integration entry. Add the integration under Devices & services.",
		future: "Future",
		past: "Past",
		heat_loss: "Estimated sensible heat loss",
		drying: "Outdoor air is drier",
		model: "Thermal learning",
		samples: "samples",
		ready: "Ready",
		not_ready: "Not ready",
		table: "Observations and proposals",
		beta: "Beta · observe and validate",
		tariff_period: "Tariff validity",
		weather: "Available weather forecast",
		manual: "Existing manual override has priority.",
		default_name: "New zone",
		mode_notice: "Changing mode never arms physical control in this beta.",
		forecast_disclaimer: "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.",
		readiness_title: "Ready to take over?",
		readiness_ready: "Everything required is in order. Choose below when AERIS starts controlling.",
		readiness_open: "{n} item(s) left before AERIS can control safely.",
		readiness_optional: "recommended",
		control_ok: "AERIS controls the ventilation.",
		control_lost: "AERIS has authority but is not controlling now",
		ready_actuator: "Fan is reachable",
		ready_humidity: "Humidity measurement is available",
		ready_owner: "No other automation operates the fan",
		ready_uncertain: "Possible other controllers have been reviewed",
		ready_reviewed: "You have checked ownership",
		ready_resume: "Control resumes after a restart",
		ready_fallback: "An automation acts as safety net",
		ready_notification: "Phone is notified when control is lost",
		ready_no_hold: "No manual control in progress",
		fallback_controllers: "Automation as safety net",
		fallback_controllers_help: "May operate the same fan when AERIS fails. Let it act only while binary_sensor.aeris_control_active is not on.",
		accept_controllers: "These do not operate my fan",
		accepted_controllers: "Reviewed as not controlling",
		accept_help: "AERIS cannot tell what these automations and scripts operate. Check the list; an automation that demonstrably operates the fan always keeps blocking.",
		reasons: {
			until_humidity_low: "Until humidity recovered",
			until_shower_dry: "Until bathroom dried",
			no_controlled_zone: "No room with a device to control",
			actuator_unavailable: "Fan is unreachable",
			humidity_unavailable: "Humidity measurement is missing",
			action_unconfirmed: "Fan did not follow the command",
			authority_retained: "Automatic authority is retained",
			comfort: "Comfort period",
			night: "Night setback",
			away: "Confirmed absence",
			vacation: "Vacation",
			manual_override: "Manual override",
			summer: "Summer mode",
			open_window: "Open window",
			frost: "Frost protection",
			missing_temperature: "Temperature unavailable",
			air_quality: "Air quality priority",
			shower_or_humidity: "Shower, cooking or humidity demand",
			drying: "Drying in progress",
			dry: "Dry",
			base_ventilation: "Necessary base ventilation",
			missing_sensors: "Sensor failure fallback",
			boost_limit_check_sensors: "Boost timer limit: check sensors",
			minimum_switch_interval: "Minimum switching interval",
			shadow: "Shadow mode",
			monitoring: "Monitoring",
			paused: "Paused",
			not_armed: "Physical authority not granted",
			advice: "Advice",
			automatic: "Automatic",
			sensor_unavailable_or_stale: "Missing or stale measurement",
			competing_controller: "Another controller owns this actuator",
			entity: "Sensor or manual price",
			zephyr: "ZEPHYR · all-in quarter prices",
			source_missing: "Source does not exist",
			source_unavailable: "Source unknown or unavailable",
			source_invalid: "Invalid value or unit",
			source_timestamp_invalid: "Invalid sample time",
			source_stale: "Last report too old",
			insufficient_sources: "Insufficient valid sources",
			analysis_only: "Observation only · excluded from control",
			simulation: "Simulation recorded",
			skipped: "Skipped",
			approval_required: "Awaiting choice",
			zephyr_current_price_missing: "ZEPHYR has no valid current price",
			zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance",
			zephyr_prices_invalid: "ZEPHYR price format unusable",
			notification_service_unavailable: "Phone notification service unavailable; use panel",
			notification_delivery_failed: "Phone notification failed; use panel",
			service_failed: "Service failed; authority revoked",
			source_jump: "Sudden measurement jump",
			source_flatline_suspected: "Unchanged for a long time; check source",
			source_outlier: "Outlier against agreeing peers",
			source_disagreement: "Sources disagree",
			shared_physical_source: "Same device; not counted twice",
			sustained_source_outage: "Sustained source outage",
			manual_control: "Manual control temporarily has priority",
			manual_user: "Manual user action",
			external_or_device: "External system or device control",
			none: "No external controller declared",
			unknown: "Unknown; review first",
			node_red: "Node-RED (declared)",
			other: "Other external system (declared)",
			observation_only: "Observation only",
			weekly_schedule: "Weekly schedule",
			predictive_start: "Learned preheating",
			predictive_stop: "Learned early stop",
			learning: "Learning",
			insufficient_response_samples: "More heating and cooling samples needed",
			insufficient_temperature_spread: "More temperature variation needed",
			model_not_identifiable: "Model parameters not yet identifiable",
			response_coefficients_unphysical: "Model does not yet satisfy physical constraints",
			heating: "Heating",
			loss: "Heat loss",
			wind_loss: "Wind-dependent loss",
			cloud_solar_proxy: "Solar proxy from clouds",
			insufficient_drying_samples: "More qualified drying observations needed",
			drying_conditions_changed: "Fan stage or observation coverage changed",
			drying_trend_unreliable: "No reliable drying trend yet",
			no_drying_episode: "No suitable wet episode yet",
			observed_drying: "Expected drying at current observed fan stage",
			shower_sensor: "Existing shower detection",
			humidity_inferred: "Inferred from humidity; shower not proven",
			observation_gap: "Observation gap",
			episode_timeout: "Episode exceeded four hours; check conditions",
			drying_slower_than_reference: "Drying slower than learned reference",
			ventilator_power_anomaly: "Abnormal power at the same fan stage",
			insufficient_complete_days: "Not enough complete comparable days",
			outliers_reduce_coverage: "Insufficient days after outlier checking",
			no_fit: "No usable reference model yet",
			nonpositive_slope: "Reference model not plausible yet",
			learn_stage_power_first: "Learning fan power by stage",
			phone: "Phone",
			panel: "Panel",
			pending: "Awaiting feedback",
			confirmed: "Actual target confirmed",
			unconfirmed: "Target not confirmed; check device",
			failed: "Service failed",
			authority_revoked: "Automatic authority will be revoked",
			existing_controllers_retained: "Existing controllers are retained",
			recorded_history_retained: "Recorded history is retained",
			learning_context_changed: "Model context changes; recalibration required",
			observe: "Observe only",
			planned_return: "Planned return",
			calendar: "Calendar",
			manual_operations: "Manual operations",
			manual_raised_with_advice: "Raised manually with advice",
			manual_raised_without_advice: "Raised manually without advice",
			proposals: "Advice proposals",
			accepted: "Accepted",
			expired: "No response / expired",
			external_journal_writer: "Another journal or export writer is active",
			export_outcome_uncertain: "Export receipt uncertain; verify worksheet",
			tariff_unavailable: "Tariff is not available yet",
			tariff_source_missing: "The selected tariff source is missing",
			tariff_unit_invalid: "The tariff source has an invalid unit",
			tariff_source_unavailable: "The tariff source is unavailable; no price is assumed",
			tariff_validity_unknown: "The tariff validity period is unknown or expired",
			tariff_value_invalid: "The tariff source has no valid amount",
			motion_supported: "Motion supported",
			external: "External source",
			motion_supported_shower: "Motion and wet evidence",
			shower_maximum_reached: "Maximum shower duration reached",
			shower_no_recent_motion: "No recent positive occupancy",
			shower_wet_evidence_ended: "Water/humidity rise ended",
			awaiting_motion: "No recent motion",
			awaiting_wet_evidence: "Insufficient wet evidence",
			shower_first: "Shower and humidity first",
			all_factors: "All factors",
			configured: "Configured presence source",
			person_with_motion: "Person with supporting motion",
			auto: "Automatic policy",
			cool: "Cool",
			off: "Off"
		},
		floor: "Floor",
		begane_grond: "Ground floor",
		eerste_verdieping: "First floor",
		zolder: "Attic",
		unassigned: "Unassigned",
		control_enabled: "Use this zone for control",
		control_zones: "Control using these zones",
		all_when_empty: "Empty selection: all enabled zones participate.",
		aggregation: "Combine sensors",
		mean: "Mean",
		median: "Median",
		minimum_sources: "Minimum valid sources",
		source_age_help: "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.",
		date_example: "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.",
		panel_only: "Choices in this panel only",
		installed: "Installed",
		latest: "Latest",
		update_available: "Update available",
		up_to_date: "Up to date",
		version_unavailable: "Marketplace version check unavailable",
		release_notes: "Release notes",
		authority_help: "Restart, mode or configuration changes revoke authority unless Resume control after restart is on. Notifications require Execute before control. Shadow test choices remain simulations.",
		authority_shadow: "Shadow Mode · simulation only",
		authority_without_notifications: "Physical control without notifications",
		authority_with_notifications: "Physical control with actionable notifications",
		active_authority: "Active choice",
		proposal: "Proposal",
		simulation: "Shadow test",
		simulate: "Simulate",
		execute: "Execute",
		skip: "Skip",
		expires: "Expires",
		test_notification: "Test actionable notification (simulation)",
		included: "Included",
		excluded: "Excluded",
		sample_age: "Sample age / allowed",
		electricity_zephyr: "Electricity · ZEPHYR",
		active_control_notice: "Physical control is enabled with the selected authority.",
		display_floor: "Display floor",
		all_floors: "All floors",
		source_confidence: "Source confidence (lowest)",
		manual_until: "Manual control until",
		next_target: "Next planned target",
		preheat_lead: "Preheat lead",
		response_model: "Room response",
		drying_model: "Drying model",
		completed_episodes: "completed wet episodes",
		learned_tail: "Learned drying time",
		forecast_validation: "Forecast validation",
		band_coverage: "Within uncertainty band",
		control_owner: "Controller/owner",
		reviewed: "Reviewed",
		not_reviewed: "Not reviewed",
		uncertain_targets: "Possible controllers",
		resume_program: "Resume program",
		source_overview: "Sources by room and floor",
		spread: "spread",
		practice: "Notification practice test",
		practice_help: "Use a zone notification test. Simulate and Skip never change devices. Let a test expire too. Phone interaction is verified only after a response arrives from the phone.",
		practice_sent: "Submitted to notification service",
		practice_accepted: "Simulation chosen",
		practice_skipped: "Skip chosen",
		practice_expired: "Expired proposal",
		not_tested: "Not tested",
		phone_delivery_meaning: "A successful notify call does not prove receipt on the phone. Panel and phone choices are recorded separately.",
		action_verification: "Proposed and observed execution",
		status: "Status",
		no_physical_actions: "No automatic device commands have been sent. Manual control is tracked separately.",
		shower_history: "Shower and wet episode history",
		peak: "Peak",
		drying_time: "Drying time",
		reference_comparison: "Consumption and reference",
		reference_help: "Only complete days with sufficient meter, weather and context coverage qualify. Reference training uses earlier days with comparable presence and comfort. A difference is not proven savings; without a reference consumption profile the euro difference remains unknown.",
		qualified_days: "qualified days",
		reference_difference: "Reference difference",
		reference_before: "Reference before",
		reference_band: "Reference uncertainty band",
		walk_forward: "Validation without future training data",
		days: "days",
		day: "Day",
		data_coverage: "Daily data coverage",
		meter_coverage: "Meter",
		weather_coverage: "Weather",
		context_coverage: "Presence/comfort",
		complete: "Complete",
		partial: "Partial",
		stage_power: "Observed power by ventilation stage",
		planning_and_ownership: "Weekly schedule, return and ownership",
		zone_calendar: "Calendar for this zone",
		calendar_policy: "Meaning of active calendar event",
		planned_return: "Planned return",
		return_target: "Return target",
		external_controller: "External controller",
		ownership_reviewed: "I reviewed this device’s controller ownership",
		calendar_help: "Observe-only is the default. An event means absence or comfort only when explicitly selected here. Dates use the Home Assistant timezone.",
		ownership_help: "Existing HA actions are checked by entity, group, device, area, floor and label. Declare Node-RED and other external systems yourself; unreviewed ownership blocks automatic control.",
		weekly_schedule: "Zone weekly schedule",
		add_schedule: "Add schedule interval",
		from: "From",
		until: "Until",
		mon: "Mon",
		tue: "Tue",
		wed: "Wed",
		thu: "Thu",
		fri: "Fri",
		sat: "Sat",
		sun: "Sun",
		setup_wizard: "Setup wizard",
		all_settings: "All settings",
		wizard_sources: "Sources",
		wizard_zones: "Rooms",
		wizard_owners: "Controllers",
		wizard_check: "Source checks",
		wizard_review: "Impact",
		wizard_unsaved: "The wizard proposes settings and enables nothing. Save explicitly to persist changes; automatic control remains off after saving.",
		discovered_rooms: "Discovered rooms and sources",
		no_candidates: "No suitable room sources found",
		previous: "Previous",
		next: "Next",
		items: "items",
		settings_impact: "Settings impact",
		preview_changes: "Preview changes",
		no_changes: "No changes",
		maintenance: "Maintenance and attention",
		no_maintenance: "No maintenance signals from available observations.",
		direct_thermostat: "Thermostat · manual control",
		direct_thermostat_help: "This card controls the existing thermostat directly when you change a setting. Automatic THERMIS control is separate. Manual changes take priority.",
		manual_temperature: "Manual target",
		set_existing_thermostat: "Set existing thermostat",
		water_consumption: "Water consumption and shower",
		household_water_help: "This is the whole-house water meter, not a dedicated shower measurement. The chart shows flow and both shower sources.",
		water_today: "Water today",
		water_flow: "Water flow",
		shower_status: "Shower text status",
		shower_detection: "Shower detection",
		groups: {
			notifications: "Notifications",
			general: "General",
			advanced: "Advanced",
			sources: "Sources",
			tariffs: "Tariffs",
			comfort: "Comfort and planning",
			model: "Learning and reference",
			zones: "Zones",
			ventilation: "Ventilation",
			drying: "Drying",
			air_quality: "Air quality",
			physics: "House and airflow",
			airflow: "Airflow",
			safety: "Safety",
			journal: "Gas journal and export",
			previous_model: "Compare previous models",
			shower: "Shower inference and motion evidence",
			presence: "Presence",
			decision_log: "Decision log and spreadsheet",
			exclusions: "Control exclusions",
			airco: "AC"
		},
		airco: "AC"
	}
};
function J(e) {
	return e?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function Y(e, t, n = {}) {
	let r = (e) => {
		let n = e;
		for (let e of t.split(".")) {
			if (typeof n != "object" || !n) return;
			n = n[e];
		}
		return typeof n == "string" ? n : void 0;
	};
	return (r(sn[e]) ?? r(sn.en) ?? t).replace(/\{(\w+)\}/g, (e, t) => t in n ? String(n[t]) : e);
}
// src/settings-edit.ts
function cn(e, t) {
	let n = e.trim().replace(/\s/g, "");
	if (!n || (n = (new Intl.NumberFormat(t).format(1.5).includes(",") ? "," : ".") == "," ? n.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : n.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(n))) return null;
	let r = Number(n);
	return Number.isFinite(r) ? r : null;
}
function ln(e, t) {
	if (!e || !/(Z|[+-]\d{2}:\d{2})$/.test(e)) return e;
	let n = new Date(e);
	if (!Number.isFinite(n.getTime())) return "";
	let r = Object.fromEntries(new Intl.DateTimeFormat("sv-SE", {
		timeZone: t,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).formatToParts(n).map((e) => [e.type, e.value]));
	return `${r.year}-${r.month}-${r.day}T${r.hour}:${r.minute}`;
}
// src/timeline.ts
function X(e, t, n, r, i, a = 900, o = 300) {
	let s = [], c = [], l = null;
	for (let u of e) u.at < t || u.at > n || ((u.value === null || !Number.isFinite(u.value) || l !== null && u.at - l > o) && (c.length && s.push(c.join(" ")), c = []), u.value !== null && Number.isFinite(u.value) && c.push(`${((u.at - t) / (n - t) * a).toFixed(2)},${(180 - (u.value - r) / (i - r || 1) * 160).toFixed(2)}`), l = u.at);
	return c.length && s.push(c.join(" ")), s;
}
function un(e, t, n, r = 900, i = 300) {
	let a = [], o = [], s = null, c = (e) => ((e - t) / (n - t) * r).toFixed(2), l = (e) => (330 - e / 100 * 62).toFixed(2);
	for (let r of e) {
		if (r.at < t) continue;
		if (r.at > n) {
			s && r.at - s.at <= i && o.push(`${c(n)},${l(s.value)}`);
			break;
		}
		let e = r.value !== null && Number.isFinite(r.value) && r.value >= 0 && r.value <= 100;
		(!e || s && r.at - s.at > i) && (o.length && a.push(o.join(" ")), o = [], s = null), e && (s && o.push(`${c(r.at)},${l(s.value)}`), o.push(`${c(r.at)},${l(r.value)}`), s = {
			at: r.at,
			value: r.value
		});
	}
	return o.length && a.push(o.join(" ")), a;
}
var dn = class extends K {
	constructor(...e) {
		super(...e), this.history = [], this.forecast = [], this.fanForecast = [], this.stageOptions = [], this.zone = "", this.hours = 2, this.now = Date.now() / 1e3, this.metric = "humidity", this.locale = "en", this.timezone = "UTC", this.hover = "", this.plotWidth = 900;
	}
	static {
		this.properties = {
			history: { attribute: !1 },
			forecast: { attribute: !1 },
			fanForecast: { attribute: !1 },
			stageOptions: { attribute: !1 },
			zone: {},
			hours: { type: Number },
			now: { type: Number },
			metric: {},
			locale: {},
			timezone: {},
			hover: { state: !0 },
			plotWidth: { state: !0 }
		};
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
		this.styles = o`:host{display:block}svg{width:100%;height:auto;min-height:240px;overflow:visible}.measured{stroke:var(--z-charge,#1f5fc4);stroke-width:2.5;fill:none}.predicted{stroke:var(--z-charge,#1f5fc4);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:var(--z-deliver,#f0a04b);stroke-dasharray:3 5;fill:none}.fan{stroke:var(--z-export,#16917a);stroke-width:2.5;fill:none}.fan.predicted{stroke:var(--z-export,#16917a)}.band{fill:var(--z-charge,#1f5fc4);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}.event{fill:var(--z-charge,#1f5fc4);opacity:.1}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
	}
	render() {
		let e = this.plotWidth, t = this.locale.startsWith("nl"), n = this.history.filter((e) => e.zone === this.zone).sort((e, t) => e.at - t.at), r = this.forecast, i = this.metric === "water_flow" ? this.now : this.now + this.hours * 3600 / 4, a = i - this.hours * 3600, o = n.map((e) => ({
			at: e.at,
			value: this.metric === "temperature" ? e.temperature ?? null : this.metric === "water_flow" ? e.water_flow ?? null : e.humidity ?? null
		})), s = r.map((e) => ({
			at: Date.parse(e.at) / 1e3,
			value: (this.metric === "temperature" ? e.temperature : e.humidity) ?? null
		})), c = [
			...o,
			...s,
			...r.flatMap((e) => [{
				at: Date.parse(e.at) / 1e3,
				value: e.low
			}, {
				at: Date.parse(e.at) / 1e3,
				value: e.high
			}])
		].filter((e) => e.at >= a && e.at <= i).flatMap((e) => e.value === null ? [] : [e.value]), l = c.length ? Math.floor(Math.min(...c) - 2) : 0, u = c.length ? Math.ceil(Math.max(...c) + 2) : 100, d = X(o, a, i, l, u, e), f = X(s, a, i, l, u, e, 1e400), p = X(n.map((e) => ({
			at: e.at,
			value: this.metric === "temperature" ? e.desired : this.metric === "water_flow" ? null : e.humidity_target ?? null
		})), a, i, l, u, e), m = r.filter((e) => Date.parse(e.at) / 1e3 >= a && Date.parse(e.at) / 1e3 <= i), h = m.map((e) => ({
			at: Date.parse(e.at) / 1e3,
			value: e.high
		})).concat([...m].reverse().map((e) => ({
			at: Date.parse(e.at) / 1e3,
			value: e.low
		}))).map((t) => `${(t.at - a) / (i - a) * e},${180 - (t.value - l) / (u - l || 1) * 160}`).join(" "), g = (t) => (t - a) / (i - a) * e, _ = [];
		for (let e = 0; e < n.length; e++) {
			let t = n[e], r = Math.min(this.now, t.at + 180, n[e + 1]?.at ?? this.now);
			if (r <= a || t.at > i) continue;
			let o = _.at(-1), s = t.shower_evidence === "motion_supported_inference" ? t.shower : null, c = t.shower_status ?? null;
			o && o.shower === s && o.status === c && t.at - o.end <= 1 ? o.end = r : _.push({
				at: Math.max(a, t.at),
				end: r,
				shower: s,
				status: c
			});
		}
		let v = (e) => e == null ? t ? "Onbekend" : "Unknown" : this.stageOptions.length ? this.stageOptions[Math.min(this.stageOptions.length - 1, Math.max(0, Math.ceil(e / 100 * this.stageOptions.length) - 1))] : `${e.toFixed(0)} %`, y = n.map((e) => ({
			at: e.at,
			value: e.actual ?? null
		})), b = y.at(-1);
		b && b.at < this.now && this.now - b.at <= 180 && y.push({
			at: this.now,
			value: b.value
		});
		let x = un(y, a, i, e), S = un(this.fanForecast.map((e) => ({
			at: Date.parse(e.at) / 1e3,
			value: e.percentage
		})), a, i, e, 1e400), C = (e) => (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(this.locale, {
			timeZone: this.timezone,
			weekday: "short",
			hour: "2-digit",
			minute: "2-digit"
		});
		return I`<svg viewBox=${`-52 0 ${e + 88} 380`} role="img" aria-label=${t ? "Luchtvochtigheid, douche en ventilatiestand" : "Humidity, shower and ventilation stage"} @pointermove=${(r) => {
			let o = r.currentTarget.getBoundingClientRect(), s = Math.max(0, Math.min(1, ((r.clientX - o.left) / o.width * (e + 88) - 52) / e)), c = a + s * (i - a), l = n.filter((e) => e.at >= a && e.at <= this.now).sort((e, t) => Math.abs(e.at - c) - Math.abs(t.at - c))[0];
			this.hover = l ? `${C(l.at)} · ${l.humidity === null ? "?" : l.humidity.toFixed(1) + " %"} · ${l.actual_stage ?? v(l.actual)} · ${l.shower_evidence === "motion_supported_inference" && l.shower ? t ? "Douche gedetecteerd" : "Shower detected" : l.shower_evidence === "motion_supported_inference" ? t ? "Geen douche" : "No shower" : t ? "Oude detectie onbeoordeeld" : "Old detection unassessed"}` : "";
		}}>
   ${[
			0,
			1,
			2,
			3,
			4
		].map((t) => L`<line x1="0" x2=${e} y1=${20 + t * 40} y2=${20 + t * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-44" y=${24 + t * 40}>${(u - (u - l) * t / 4).toFixed(0)}${t === 0 ? " %" : ""}</text>`)}
   ${_.filter((e) => e.shower === !0).map((e) => L`<rect class="event" x=${g(e.at)} y="20" width=${Math.max(1, g(e.end) - g(e.at))} height="160"/>`)}
   ${h ? L`<polygon class="band" points=${h}/>` : ""}
   ${p.map((e) => L`<polyline class="target" points=${e}/>`)}${d.map((e) => L`<polyline class="measured" points=${e}/>`)}${f.map((e) => L`<polyline class="predicted" points=${e}/>`)}
   <line class="now" x1=${g(this.now)} x2=${g(this.now)} y1="16" y2="335"/>
   <text class="axis" x="0" y="205">${t ? "Douchemomenten" : "Shower events"}</text>
   ${_.map((e) => L`<rect class="shower-span" x=${g(e.at)} y="214" width=${Math.max(1, g(e.end) - g(e.at))} height="16" fill=${e.shower === !0 ? "#2082ad" : e.shower === !1 ? "#88918d" : "#ce9e30"} opacity=${e.shower === !1 ? ".12" : ".65"}><title>${e.shower === null ? t ? "Onbeoordeeld (oude bron)" : "Unassessed (old source)" : e.shower ? t ? "Douche gedetecteerd" : "Shower detected" : t ? "Geen douche" : "No shower"} · ${e.status ?? "?"} · ${C(e.at)} – ${C(e.end)}</title></rect>`)}
   <text class="axis" x="0" y="253">${t ? "Ventilatiestand · gemeten" : "Ventilation stage · observed"}</text>
   ${(this.stageOptions.length ? this.stageOptions.map((e, t) => ({
			label: e.replace(/^Stand /, "S"),
			value: 100 * (t + 1) / this.stageOptions.length
		})) : [
			{
				label: "100%",
				value: 100
			},
			{
				label: "50%",
				value: 50
			},
			{
				label: "0%",
				value: 0
			}
		]).map((t) => L`<text class="axis" x="-44" y=${334 - t.value / 100 * 62}>${t.label}</text><line x1="0" x2=${e} y1=${330 - t.value / 100 * 62} y2=${330 - t.value / 100 * 62} stroke="currentColor" opacity=".06"/>`)}
   ${x.map((e) => L`<polyline class="fan actual-stage" points=${e}/>`)}${S.map((e) => L`<polyline class="fan predicted conditional-stage" points=${e}><title>${t ? "Alleen bij gelijkblijvende stand en droogtrend" : "Only at unchanged fan operation and drying trend"}</title></polyline>`)}
   ${(e < 500 ? [
			0,
			2,
			4
		] : [
			0,
			1,
			2,
			3,
			4
		]).map((t) => L`<text class="axis" x=${t * e / 4} y="360" text-anchor=${t === 0 ? "start" : t === 4 ? "end" : "middle"}>${C(a + (i - a) * t / 4)}</text>`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
	}
};
customElements.get("aeris-timeline") || customElements.define("aeris-timeline", dn);
// src/panel.ts
var Z = "aeris";
function Q(e, t, n) {
	let r = URL.createObjectURL(new Blob([t], { type: n })), i = document.createElement("a");
	i.href = r, i.download = e, i.click(), setTimeout(() => URL.revokeObjectURL(r), 2e3);
}
var er = class extends K {
	constructor(...e) {
		super(...e), this.narrow = !1, this.view = "plan", this.entry = "", this.error = "", this.draft = {}, this.query = "", this.hours = 2, this.notice = "", this.busy = !1, this.selectedControl = "shadow", this.floorFilter = "", this.wizardStep = -1, this.settingsSection = "general", this.controlEdited = !1, this.fetching = !1, this.readAnalysis = (e) => this.ws("read", {
			view: "analysis",
			...e
		}), this.completeAnalysis = (e) => this.ws("mutate", {
			action: "reconstruct",
			data: {
				days: 92,
				stage_source: e
			}
		});
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			narrow: { type: Boolean },
			panel: { attribute: !1 },
			data: { state: !0 },
			view: { state: !0 },
			entry: { state: !0 },
			error: { state: !0 },
			settingsView: { state: !0 },
			draft: { state: !0 },
			query: { state: !0 },
			hours: { state: !0 },
			notice: { state: !0 },
			busy: { state: !0 },
			selectedControl: { state: !0 },
			floorFilter: { state: !0 },
			wizardStep: { state: !0 },
			impact: { state: !0 },
			setupView: { state: !0 },
			settingsSection: { state: !0 }
		};
	}
	get lang() {
		return J(this.hass?.language);
	}
	tr(e) {
		return Y(this.lang, e);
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
		return this.hass.callWS({
			type: "aeris/" + e,
			...this.entry ? { entry_id: this.entry } : {},
			...t
		});
	}
	async load() {
		if (this.hass && !this.fetching) {
			this.fetching = !0;
			try {
				if (!this.entry) {
					let e = await this.ws("read");
					this.entry = e.entries[0]?.id ?? "";
				}
				if (!this.entry) {
					this.error = this.tr("no_entry");
					return;
				}
				this.data = await this.ws("read", { hours: this.hours }), this.controlEdited || (this.selectedControl = this.data.control ?? "shadow"), this.error = "";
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
			let n = await this.ws("mutate", {
				action: e,
				data: t
			});
			e === "control" && (this.controlEdited = !1), this.notice = n.blocked ? this.reason(n.blocked) : this.tr("saved"), await this.load(), this.view === "settings" && await this.loadSettings();
		} catch (e) {
			this.error = String(e.message ?? e);
		} finally {
			this.busy = !1;
		}
	}
	change(e, t) {
		this.impact = void 0, this.draft = {
			...this.draft,
			[e]: t
		};
	}
	zones() {
		return this.draft.zones ?? [];
	}
	updateZone(e, t, n) {
		this.change("zones", this.zones().map((r, i) => i === e ? {
			...r,
			[t]: n
		} : r));
	}
	static {
		this.styles = [
			on,
			o`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#2475bb;--tint:#eaf3ff}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.source-ok{color:var(--z-good-text);font-weight:600}.source-attention{color:var(--z-bad-text);font-weight:600}.reset-field{min-height:28px;padding:2px 6px;font-size:12px;border:0;text-decoration:underline}.owner-details>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.automatic-advice{border-left:3px solid var(--z-border);padding-left:12px;margin:18px 0}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `,
			ct
		];
	}
	render() {
		let e = this.data;
		return I`<header class="app-header"><div class="brand">${st(Z)}<h1>${Z.toUpperCase()}</h1></div><nav class="app-tabs" aria-label="Navigation">${[
			"plan",
			"analysis",
			"decision_history",
			"settings",
			"diagnostics"
		].map((e) => I`<button class=${this.view === e ? "active" : ""} aria-current=${this.view === e ? "page" : z} @click=${() => this.view = e}>${e === "control" ? this.lang === "nl" ? "Ventilatie" : "Ventilation" : this.tr(e)}</button>`)}</nav><div class="header-tools"><span class="header-status" title=${e?.armed ? this.reason(e.mode) : this.tr("shadow")}>${e?.armed ? this.reason(e.mode) : "Shadow Mode"}</span><button class="header-refresh" aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button><details class="version-details"><summary aria-label=${this.lang === "nl" ? "Versie en updates" : "Version and updates"}>v${e?.version ?? "—"}</summary><div class="version-popover"><strong>${Z.toUpperCase()}</strong><p>${this.tr("beta")}</p>${this.versionCheck()}</div></details></div></header><main>
  ${this.error ? I`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : z}${this.notice ? I`<p class="banner" role="status">${this.notice}</p>` : z}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "analysis" ? this.analysis(e) : this.view === "decision_history" ? this.decisionLogView(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : I`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${Z.toUpperCase()} · ${e?.armed ? this.reason(e.mode) : this.tr("safe")} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
	}
	metric(e, t, n = "") {
		return I`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, n)}</div></div>`;
	}
	contextSources() {
		return I`<aeris-context-sources .cvEntities=${this.data?.cv_comparison_sources ?? []} .hass=${this.hass} .entities=${this.data?.inspection_sources ?? this.settingsView?.settings?.inspection_sources ?? []}></aeris-context-sources>`;
	}
	waterView(e) {
		return I`<section class="card"><h2>${this.tr("water_consumption")}</h2><p class="muted">${this.tr("household_water_help")}</p><div class="grid">${this.metric(this.tr("water_today"), e.water?.today_source === "existing_daily_counter" ? e.water.today_liters : e.water?.observed_liters, "L")}${this.metric(this.tr("water_flow"), e.water?.flow_l_min, "L/min")}</div><p>${this.tr("shower_status")}: ${e.water?.status ?? this.tr("unknown")} · ${this.tr("shower_detection")}: ${this.bool(e.shower)}</p>${e.shower_detection ? I`<p class="muted">${this.reason(e.shower_detection.reason)}${e.shower_detection.maximum_minutes ? I` · max. ${e.shower_detection.maximum_minutes} min` : z}. ${this.lang === "nl" ? "Oude detectie zonder opgeslagen bewegingsbewijs is als onbeoordeeld gemarkeerd." : "Old detection without retained motion evidence is marked unassessed."}</p>` : z}</section>`;
	}
	zoneInsights(e) {
		let t = Object.values(e.samples ?? {}).filter((e) => e.sources.length), n = t.length ? Math.min(...t.map((e) => e.confidence ?? 0)) : null;
		return I`
 <div class="row"><span class="pill">${this.tr("source_confidence")}: ${this.num(n === null ? null : n * 100, "%")}</span>${e.manual_hold ? I`<span class="pill">${this.tr("manual_until")}: ${this.clock(e.manual_hold.until * 1e3)}</span>` : z}</div>
 ${e.planning?.next ? I`<p class="muted">${this.tr("next_target")}: ${this.clock(e.planning.next.at)} · ${this.num(e.planning.next.target, "%")}${e.planning.lead_minutes !== null && e.planning.lead_minutes !== void 0 ? I` · ${this.tr("preheat_lead")}: ${this.num(e.planning.lead_minutes, "min")}` : z}</p>` : z}
 ${e.environment_model ? I`<p class="muted">${this.tr("response_model")}: ${this.reason(e.environment_model.reason)} · ${e.environment_model.samples ?? 0} ${this.tr("samples")}${e.environment_model.features?.length ? I` · ${e.environment_model.features.map((e) => this.reason(e)).join(", ")}` : z}</p>` : z}
 ${e.drying_model ? I`<p class="muted">${this.tr("drying_model")}: ${this.reason(e.drying_model.model?.reason ?? "learning")} · ${e.drying_model.completed_samples ?? 0} ${this.tr("completed_episodes")}${e.drying_model.learned_minutes !== null && e.drying_model.learned_minutes !== void 0 ? I` · ${this.tr("learned_tail")}: ${this.num(e.drying_model.learned_minutes, "min")}` : z}</p>` : z}
 ${e.forecast_validation ? I`<p class="muted">${this.tr("forecast_validation")}: ${e.forecast_validation.samples} ${this.tr("samples")} · MAE ${this.num(e.forecast_validation.mae, e.forecast_validation.unit)} · ${this.tr("band_coverage")}: ${this.num(e.forecast_validation.band_coverage === null ? null : e.forecast_validation.band_coverage * 100, "%")}</p>` : z}
 ${e.owners ? I`<p class="muted">${this.lang === "nl" ? "Regeling" : "Controller"}: ${e.owners.owners.map((e) => this.entityName(e)).join(", ") || (e.actuator ? this.lang === "nl" ? "Eigenaar nog niet bevestigd" : "Owner not confirmed" : this.lang === "nl" ? "Alleen meten" : "Observation only")}${e.actuator ? I`<br>${this.lang === "nl" ? "Automatische overname" : "Automatic handover"}: ${this.tr(e.owners.reviewed && !e.owners.blocked ? "reviewed" : "not_reviewed")}. ${e.owners.uncertain.length ? this.lang === "nl" ? "Details van onzekere verwijzingen staan in Diagnose." : "Uncertain reference details are in Diagnostics." : ""}` : z}</p>` : z}
 ${e.manual_hold && this.hass?.user?.is_admin ? I`<button ?disabled=${this.busy} @click=${() => this.mutate("resume_zone", { zone: e.id })}>${this.tr("resume_program")}</button>` : z}`;
	}
	clock(e) {
		return new Date(e).toLocaleString(this.lang, { timeZone: this.data?.timezone ?? this.settingsView?.timezone ?? "UTC" });
	}
	overview(e) {
		return I`<section class="card"><h2>${this.tr("source_overview")}</h2><div class="zone-fields">${this.visibleZones(e).map((e) => I`<div><h3>${e.name || e.id}</h3><span>${e.floor ? this.tr(e.floor) : this.tr("unassigned")}</span>${Object.entries(e.samples ?? {}).filter(([, e]) => e.sources.length).map(([e, t]) => I`<p class="muted">${this.tr(e)}: <span class=${t.valid_sources === t.sources.length ? "source-ok" : "source-attention"}>${t.valid_sources === t.sources.length ? "✓" : "⚠"} ${t.valid_sources}/${t.sources.length}${t.valid_sources === t.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.num(t.spread, e === "temperature" ? "°C" : e === "co2" ? "ppm" : e === "voc" ? "µg/m³" : "%")} ${this.tr("spread")}</p>`)}</div>`)}</div></section>`;
	}
	practiceView(e) {
		return I`<section class="card"><h2>${this.tr("practice")}</h2><p>${this.tr("practice_help")}</p><div class="zone-fields">${[
			"sent",
			"accepted",
			"skipped",
			"expired"
		].map((t) => {
			let n = e.practice?.[t];
			return I`<div class="stat"><span>${this.tr("practice_" + t)}</span><strong>${n?.verified ? this.clock(n.at) + (n.via ? " · " + this.reason(n.via) : "") : this.tr("not_tested")}</strong></div>`;
		})}</div><p class="muted">${this.tr("phone_delivery_meaning")}</p></section>`;
	}
	auditView(e) {
		return I`${this.practiceView(e)}<section class="card"><h2>${this.tr("action_verification")}</h2>${e.action_audit?.length ? I`<div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("desired")}</th><th>${this.tr("actual")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${[...e.action_audit].reverse().map((t) => I`<tr><td>${this.clock(t.sent_at * 1e3)}</td><td>${e.zones.find((e) => e.id === t.zone)?.name ?? t.zone}</td><td>${this.num(t.requested)}</td><td>${this.num(t.actual)}</td><td>${this.reason(t.status)}</td></tr>`)}</tbody></table></div>` : I`<p>${this.tr("no_physical_actions")}</p>`}</section>${e.shower_history?.length ? I`<section class="card"><h2>${this.tr("shower_history")}</h2>${[...e.shower_history].reverse().slice(0, 10).map((t) => I`<p>${e.zones.find((e) => e.id === t.zone)?.name ?? t.zone} · ${this.clock(t.started * 1e3)} · ${this.tr("peak")}: ${this.num(t.peak, "%")} · ${this.tr("drying_time")}: ${this.num(t.dry_minutes, "min")} · ${this.reason(t.origin)} · ${this.reason(t.reason ?? "learning")}</p>`)}</section>` : z}`;
	}
	ownershipDetails(e) {
		return I`<section class="card"><h2>${this.lang === "nl" ? "Regelverantwoordelijkheid · details" : "Controller ownership · details"}</h2><p class="muted">${this.lang === "nl" ? "Onzekere verwijzingen zijn geen bewijs dat een automatisering dit apparaat bedient. Ze blijven wel blokkeren totdat sturing expliciet is beoordeeld." : "Uncertain references are not proof that an automation controls this device. They remain blocking until ownership is explicitly reviewed."}</p>${e.zones.filter((e) => e.actuator && e.owners).map((e) => I`<details class="owner-details"><summary>${e.name} · ${e.owners?.owners.length ?? 0} ${this.lang === "nl" ? "gevonden" : "found"} · ${e.owners?.uncertain.length ?? 0} ${this.lang === "nl" ? "onzeker" : "uncertain"}</summary><p>${e.owners?.owners.map((e) => this.entityName(e)).join(", ") || "—"}</p><p>${e.owners?.uncertain.map((e) => this.entityName(e)).join(", ") || "—"}</p></details>`)}</section>`;
	}
	maintenanceView(e) {
		return I`<section class="card"><h2>${this.tr("maintenance")}</h2>${e.maintenance?.length ? e.maintenance.map((t) => I`<p class="banner">${this.reason(t.code)} · ${t.entity ? this.entityName(t.entity) : e.zones.find((e) => e.id === t.zone)?.name ?? ""}${t.minutes === void 0 ? z : I` · ${this.num(t.minutes, "min")}`}</p>`) : I`<p class="good">${this.tr("no_maintenance")}</p>`}</section>`;
	}
	referenceView(e) {
		let t = e.reference;
		return I`<section class="card"><h2>${this.tr("reference_comparison")}</h2><p>${this.tr("reference_help")}</p><p>${this.reason(t?.reason ?? "learning")} · ${t?.qualified_days ?? 0}/${t?.required_days ?? 15} ${this.tr("qualified_days")}</p>${t?.comparison ? I`<div class="grid">${this.metric(this.tr("observed"), t.comparison.observed, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference"), t.comparison.reference, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference_difference"), t.comparison.difference, t.comparison.unit ?? "m³")}</div><p class="muted">${t.comparison.day} · ${this.tr("reference_before")}: ${t.comparison.reference_before} · ${this.tr("reference_band")}: ${this.num(t.comparison.low)}–${this.num(t.comparison.high, t.comparison.unit ?? "m³")}</p>` : z}${t?.backtest ? I`<p class="muted">${this.tr("walk_forward")}: ${t.backtest.days} ${this.tr("days")} · MAE ${this.num(t.backtest.mae, "m³")}</p>` : z}
 ${e.daily_coverage?.length ? I`<h3>${this.tr("data_coverage")}</h3><div class="table-scroll"><table><thead><tr><th>${this.tr("day")}</th><th>${this.tr("meter_coverage")}</th><th>${this.tr("weather_coverage")}</th><th>${this.tr("context_coverage")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${e.daily_coverage.map((e) => I`<tr><td>${e.day}</td><td>${this.num(e.meter_coverage * 100, "%")}</td><td>${this.num(e.weather_coverage * 100, "%")}</td><td>${this.num(e.context_coverage * 100, "%")}</td><td>${this.tr(e.complete ? "complete" : "partial")}</td></tr>`)}</tbody></table></div>` : z}
 ${e.stage_models && Object.keys(e.stage_models).length ? I`<h3>${this.tr("stage_power")}</h3>${Object.entries(e.stage_models).map(([e, t]) => I`<p>${e}% · ${this.num(t.watts, "W")} · ${this.num(t.covered_minutes, "min")} · ${this.tr(t.ready ? "ready" : "not_ready")}</p>`)}` : z}</section>`;
	}
	advancedZone(e, t) {
		let n = e.schedule ?? [];
		return I`<details class="advanced-zone"><summary>${this.tr("planning_and_ownership")}</summary><div class="zone-fields">
 <label>${this.tr("zone_calendar")}${this.entityPicker(e.calendar, ["calendar"], (e) => this.updateZone(t, "calendar", e))}</label>
 <label>${this.tr("calendar_policy")}<select @change=${(e) => this.updateZone(t, "calendar_policy", e.target.value)}>${[
			"observe",
			"away",
			"comfort"
		].map((t) => I`<option value=${t} .selected=${(e.calendar_policy ?? "observe") === t}>${this.reason(t)}</option>`)}</select></label>
 <label>${this.tr("planned_return")}<input type="datetime-local" .value=${ln(String(e.planned_return ?? ""), this.settingsView?.timezone ?? "UTC")} @change=${(e) => this.updateZone(t, "planned_return", e.target.value)}></label>
 <label>${this.tr("return_target")}<input type="number" min="5" max=${100} step="0.5" .value=${String(e.return_target ?? 25)} @change=${(e) => this.updateZone(t, "return_target", Number(e.target.value))}></label>
 ${e.actuator ? I`<label>${this.tr("external_controller")}<select @change=${(e) => this.updateZone(t, "external_controller", e.target.value)}>${[
			"unknown",
			"none",
			"node_red",
			"other"
		].map((t) => I`<option value=${t} .selected=${(e.external_controller ?? "unknown") === t}>${this.reason(t)}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(e) => this.updateZone(t, "ownership_reviewed", e.target.checked)}> ${this.tr("ownership_reviewed")}</label>${this.reviewControllers(e, t)}` : z}
 </div><p class="muted">${this.tr("calendar_help")} ${this.tr("ownership_help")}</p><h3>${this.tr("weekly_schedule")}</h3>
 ${n.map((e, r) => I`<div class="schedule-row"><div class="actions">${[
			"mon",
			"tue",
			"wed",
			"thu",
			"fri",
			"sat",
			"sun"
		].map((i, a) => I`<label><input type="checkbox" .checked=${e.days.includes(a)} @change=${(e) => this.updateZone(t, "schedule", n.map((t, n) => n === r ? {
			...t,
			days: e.target.checked ? [...t.days, a].sort() : t.days.filter((e) => e !== a)
		} : t))}>${this.tr(i)}</label>`)}</div><div class="zone-fields"><label>${this.tr("from")}<input type="time" .value=${e.start} @change=${(e) => this.updateSchedule(t, r, "start", e.target.value)}></label><label>${this.tr("until")}<input type="time" .value=${e.end} @change=${(e) => this.updateSchedule(t, r, "end", e.target.value)}></label><label>${this.tr("desired")}<input type="number" min="5" max=${100} step="0.5" .value=${String(e.target)} @change=${(e) => this.updateSchedule(t, r, "target", Number(e.target.value))}></label></div><button @click=${() => this.updateZone(t, "schedule", n.filter((e, t) => t !== r))}>${this.tr("remove")}</button></div>`)}
 <button @click=${() => this.updateZone(t, "schedule", [...n, {
			days: [
				0,
				1,
				2,
				3,
				4
			],
			start: "06:30",
			end: "21:00",
			target: 25
		}])}>${this.tr("add_schedule")}</button></details>`;
	}
	updateSchedule(e, t, n, r) {
		let i = this.zones()[e].schedule ?? [];
		this.updateZone(e, "schedule", i.map((e, i) => i === t ? {
			...e,
			[n]: r
		} : e));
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
		return I`<section class="card"><div class="row"><h2>${this.tr("setup_wizard")}</h2><button @click=${() => this.wizardStep = -1}>${this.tr("all_settings")}</button></div><div class="actions">${[
			"wizard_sources",
			"wizard_zones",
			"wizard_owners",
			"wizard_check",
			"wizard_review"
		].map((e, t) => I`<button class=${this.wizardStep === t ? "primary" : ""} @click=${() => {
			this.wizardStep = t, t === 4 && this.previewSettings();
		}}>${t + 1}. ${this.tr(e)}</button>`)}</div><p>${this.tr("wizard_unsaved")}</p>
 ${this.wizardStep === 1 ? I`<h3>${this.tr("discovered_rooms")}</h3>${this.setupView?.candidates?.map((e) => I`<div class="stat"><span>${e.name} · ${e.temperature_sources.length} ${this.tr("temperature")} · ${e.humidity_sources.length} ${this.tr("humidity")}</span><button ?disabled=${this.zones().some((t) => t.id === e.id)} @click=${() => this.change("zones", [...this.zones(), {
			id: e.id,
			name: e.name,
			area: e.area,
			temperature_sources: e.temperature_sources,
			humidity_sources: e.humidity_sources,
			co2_sources: e.co2_sources,
			voc_sources: e.voc_sources,
			actuator: e.actuators.length === 1 ? e.actuators[0] : "",
			control_enabled: !1,
			external_controller: "unknown",
			ownership_reviewed: !1
		}])}>${this.tr("add")}</button></div>`) ?? this.tr("no_candidates")}` : z}
 ${this.wizardStep === 3 && this.data ? this.overview(this.data) : z}${this.wizardStep === 4 ? this.impactView() : z}
 <div class="actions"><button ?disabled=${this.wizardStep <= 0} @click=${() => this.wizardStep--}>${this.tr("previous")}</button><button ?disabled=${this.wizardStep >= 4} @click=${() => {
			this.wizardStep++, this.wizardStep === 4 && this.previewSettings();
		}}>${this.tr("next")}</button></div></section>`;
	}
	settingValue(e) {
		if (Array.isArray(e)) return `${e.length} ${this.tr("items")}`;
		if (e && typeof e == "object") return JSON.stringify(e);
		let t = String(e ?? "—");
		return this.hass?.states[t] ? this.entityName(t) : t;
	}
	impactView() {
		let e = this.impact;
		return e ? I`<section class="card"><h2>${this.tr("settings_impact")}</h2><p>${e.effects.map((e) => this.reason(e)).join(" · ")}</p>${e.changes.map((e) => I`<p><b>${this.settingsView?.fields.find((t) => t.key === e.key)?.label[this.lang] ?? e.key}</b>: ${this.settingValue(e.before)} → ${this.settingValue(e.after)}</p>`)}${e.changes.length ? z : I`<p>${this.tr("no_changes")}</p>`}</section>` : z;
	}
	visibleZones(e) {
		return e.zones.filter((e) => !this.floorFilter || e.floor === this.floorFilter);
	}
	floorChoice() {
		return I`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${[
			"",
			"begane_grond",
			"eerste_verdieping",
			"zolder"
		].map((e) => I`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
	}
	fanLabel(e, t) {
		if (t == null) return this.tr("unknown");
		let n = e.select_options ?? [];
		return n.length ? n[Math.min(n.length - 1, Math.max(0, Math.ceil(t / 100 * n.length) - 1))] : this.num(t, "%");
	}
	plan(e) {
		let t = this.lang === "nl", n = e.zones.find((t) => t.id === e.shower_zone) ?? e.zones.find((e) => e.actuator) ?? e.zones[0];
		if (!n) return I`<h2>${t ? "Douche en ventilatie" : "Shower and ventilation"}</h2><p class="card empty">${this.tr("empty")}</p>`;
		let r = this.fanLabel(n, n.decision.actual), i = this.fanLabel(n, n.decision.desired), a = n.second;
		return I`<h2>${t ? "Douche en ventilatie" : "Shower and ventilation"}</h2>
  <section class="card plan-now" aria-label=${t ? "Situatie nu" : "Current situation"}>
   <div class="grid shower-summary">
    <div class="metric"><span class="muted">${t ? "Ventilatie" : "Ventilation"}</span><div class="value">${r}</div><span class="muted">${t ? "Advies" : "Advice"}: ${i}</span></div>
    <div class="metric"><span class="muted">${this.tr("humidity")}</span><div class="value">${this.num(n.humidity, "%")}</div><span class="muted">${n.name || n.id}</span></div>
    <div class="metric"><span class="muted">${t ? "Douche" : "Shower"}</span><div class="value">${e.shower_detection?.status ?? e.water?.status ?? this.bool(e.shower)}</div><span class="muted">${e.shower_detection ? this.reason(e.shower_detection.reason) : ""}</span></div>
   </div>
   <p class="plan-reason">${this.reason(n.decision.reason)}</p>
   ${a?.agrees === !1 ? I`<p class="banner" role="status">⚠ ${t ? "De regelaars melden een verschillende stand" : "The controllers report different stages"}: ${r} / ${a.name}: ${a.state}</p>` : z}
   ${n.actuator?.startsWith("select.") ? I`<aeris-manual-ventilation .hass=${this.hass} .entity=${n.actuator} .second=${n.second_actuator ?? ""}></aeris-manual-ventilation>` : z}
  </section>
  <section class="card shower-plan"><div class="row"><h2>${n.name || n.id}</h2>${this.hourRange()}</div>
   <aeris-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${n.forecast} .fanForecast=${n.ventilation_forecast ?? []} .stageOptions=${n.select_options ?? []} .zone=${n.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"humidity"} .locale=${this.lang}></aeris-timeline>
   <div class="legend"><span><i class="line"></i>${t ? "Luchtvochtigheid · %" : "Humidity · %"}</span><span><i class="line" style="border-color:#65a69a"></i>${t ? "Werkelijke stand" : "Actual stage"}</span><span><i class="line dash"></i>${t ? "Verwachting" : "Forecast"}</span></div>
   <details class="plan-help"><summary>${t ? "Hoe lees ik deze grafiek?" : "How do I read this chart?"}</summary><p>${t ? "De standlijn toont gemeten bediening; een advies is geen uitgevoerde opdracht. Oranje douchevakken zijn oude, onbeoordeelde detecties." : "The stage line shows observed operation; advice is not an executed command. Amber shower spans are old, unassessed detections."}</p><p>${n.ventilation_forecast?.length ? t ? "De gestreepte standlijn geldt alleen als de huidige stand en droogtrend gelijk blijven. Terugschakelen volgt pas wanneer ook de bovengrens van de vochtverwachting laag genoeg is, met bevestigingstijd." : "The dashed stage line is conditional on unchanged fan operation and drying trend. Return to base requires the upper humidity forecast bound to be low enough, plus confirmation time." : t ? "Nog geen onderbouwde terugschakeltijd. AERIS leert van de gemeten vochtpiek, stand en nadroogtijd." : "No qualified return-to-base time yet. AERIS learns from the measured humidity peak, stage and drying duration."}</p></details>
  </section>
  <details class="plan-details card"><summary>${t ? "Bediening en automatische bevoegdheid" : "Controls and automatic authority"}</summary>${this.control(e)}</details>
  <details class="plan-details card"><summary>${t ? "Bronnen, aanwezigheid en overige ruimtes" : "Sources, presence and other rooms"}</summary>${this.presenceInfo(e)}${this.sourceSummary(n)}${this.floorChoice()}${this.overview(e)}${this.contextSources()}${this.waterView(e)}</details>`;
	}
	analysis(e) {
		let t = this.lang === "nl";
		return I`<aeris-analysis ?dark=${this.hass?.themes?.darkMode ?? !1} .hass=${this.hass} .locale=${this.lang} .timezone=${e.timezone ?? "UTC"}
   .read=${this.readAnalysis} .complete=${this.completeAnalysis}>${this.showerProgress(e)}<details class="plan-details card"><summary>${t ? "Verbruik en referentie" : "Consumption and reference"}</summary>${this.savings(e)}</details></aeris-analysis>`;
	}
	showerProgress(e) {
		let t = this.lang === "nl", n = e.shower_learning;
		return I`<section class="card"><h2>${t ? "Leren van douchebeurten" : "Learning from showers"}</h2><p>${e.ventilation_focus === "shower_first" ? t ? "Huidige fase: douche en vocht. Andere factoren worden gemeten, maar bepalen het advies nog niet." : "Current phase: shower and humidity. Other factors are observed but do not determine advice yet." : t ? "Alle factoren staan aan. Kies Eerst douche en vocht bij Instellingen → Algemeen om het advies daarop te richten." : "All factors are enabled. Choose Shower and humidity first in Settings → General to focus advice."}</p><p>${t ? "Bruikbaar vastgelegde douchebeurten" : "Qualified recorded shower events"}: <strong>${n?.qualified_events ?? 0}</strong></p><p class="muted">${t ? "Eerst toetsen of detectie, vochtpiek en nadrogen kloppen. Daarna douchepatronen en benodigde standen voorspellen; pas vervolgens de andere factoren toevoegen. Een verwacht douchemoment activeert nu geen ventilatie." : "First validate detection, humidity peak and drying. Then predict shower patterns and required stages; add other factors afterward. A predicted shower time does not activate ventilation."}</p>${n?.events.length ? I`<div class="table-scroll"><table><thead><tr><th>${t ? "Douchemoment" : "Shower time"}</th><th>${t ? "Duur" : "Duration"}</th><th>${t ? "Vochtpiek" : "Humidity peak"}</th><th>${t ? "Gemeten ventilatie" : "Observed fan"}</th><th>${t ? "Meetkwaliteit" : "Observation quality"}</th></tr></thead><tbody>${[...n.events].reverse().slice(0, 10).map((n) => {
			let r = e.zones.find((t) => t.id === e.shower_zone);
			return I`<tr><td>${this.clock((/* @__PURE__ */ new Date(n.started * 1e3)).toISOString())}</td><td>${this.num(n.ended === null ? null : (n.ended - n.started) / 60, "min")}</td><td>${this.num(n.peak_humidity, "%")}</td><td>${r ? this.fanLabel(r, n.fan_min) + " – " + this.fanLabel(r, n.fan_max) : "—"}</td><td>${n.qualified ? t ? "Beweging, vocht en stand vastgelegd" : "Motion, humidity and stage recorded" : t ? "Onvolledig · controle nodig" : "Incomplete · review needed"}</td></tr>`;
		})}</tbody></table></div>` : I`<p class="muted">${t ? "Nog geen nieuwe douchebeurten met voldoende vastgelegde onderbouwing. Oudere lange meldingen tellen niet mee als betrouwbare voorbeelden." : "No new showers with sufficient retained evidence yet. Older long detections do not count as qualified examples."}</p>`}</section>`;
	}
	control(e) {
		return I`${this.authority(e)}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.tr("mode_notice")} ${this.tr("manual")}</p>${this.visibleZones(e).map((e) => I`<section class="card"><div class="row"><h2>${e.name || e.id}</h2>${e.floor ? I`<span class="muted">${this.tr(e.floor)}</span>` : z}<span class="pill">${this.reason(e.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), e.decision.actual, "%")}${this.metric(this.tr("desired"), e.decision.desired, "%")}</div><p>${this.reason(e.decision.reason)}</p>${this.sourceSummary(e)}${this.zoneInsights(e)}${this.hass?.user?.is_admin ? I`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: e.id })}>${this.tr("test_notification")}</button>` : z}
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(e.humidity, "%")} · ${this.num(e.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(e.co2, "ppm")} / ${this.num(e.voc, "µg/m³")}</span></div>
  ${e.heat_loss_w_estimated !== null && e.heat_loss_w_estimated !== void 0 ? I`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(e.heat_loss_w_estimated, "W")}</span></div>` : z}
  ${e.rates ? Object.entries(e.rates).map(([e, t]) => I`<p class="muted">${this.tr("model")} · ${e}: ${this.num(t.value, "°C/h")} · ${t.samples} ${this.tr("samples")} · ${this.tr(t.ready ? "ready" : "not_ready")}</p>`) : z}
  ${this.hass?.user?.is_admin ? I`<form class="control-row" @submit=${(t) => {
			t.preventDefault();
			let n = new FormData(t.target);
			this.mutate("override", {
				zone: e.id,
				value: Number(n.get("value")),
				minutes: Number(n.get("minutes"))
			});
		}}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${10} max=${100} .value=${String(e.decision.desired ?? 30)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: e.id })}>${this.tr("clear")}</button></form>` : z}</section>`)}${this.auditView(e)}`;
	}
	presenceInfo(e) {
		let t = e.presence_status;
		if (!t) return z;
		let n = this.lang === "nl";
		return I`<p class="muted presence-evidence">${n ? "Persoon thuis" : "Person home"}: <strong>${this.bool(t.person_home)}</strong> · ${n ? "Woning bezet" : "House occupied"}: ${this.bool(t.occupied)}${t.motion_recent ? I` · ${n ? "Recente binnenbeweging" : "Recent indoor motion"}` : z}${t.motion_details?.length ? I`<details class="owner-details"><summary>${n ? "Bewegingsbronnen" : "Motion sources"} · ${t.motion_details.filter((e) => e.available).length}/${t.motion_details.length}</summary>${t.motion_details.map((e) => I`<p>${e.name}: ${e.state} ${e.recent ? "✓" : ""}</p>`)}</details>` : z}${t.office_expected_away ? I` · ${n ? "Kantoor verwacht (geen bewijs van afwezigheid)" : "Office expected (not proof of absence)"}` : z}</p>`;
	}
	hourRange() {
		return I`<label class="search">${this.tr("hour_range")} <select
    @change=${(e) => {
			this.hours = Number(e.target.value), this.load();
		}}>
    ${[
			1,
			2,
			4,
			6,
			8,
			12,
			24,
			48,
			72
		].map((e) => I`<option value=${e} .selected=${e === this.hours}>
      ${e} h
    </option>`)}
  </select></label>`;
	}
	isNotificationField(e) {
		return e === "notification_service";
	}
	notificationPreview(e) {
		let t = this.settingsView?.notification_example, n = String(this.draft[e] ?? ""), r = this.settingsView?.notification_services?.includes(n);
		return I`<div class="card">
   <h3>${this.tr("notification_example")}</h3>
   ${t ? I`<p><strong>${t.title}</strong><br>${t.message}</p>` : z}
   <button ?disabled=${this.busy || !r} @click=${() => this.sendTestNotification(n)}>
    ${this.tr("notification_send_test")}
   </button>
  </div>`;
	}
	async sendTestNotification(e) {
		if (!this.busy) {
			this.busy = !0, this.error = "", this.notice = "";
			try {
				await this.ws("mutate", {
					action: "test_notification",
					data: { service: e }
				}), this.notice = this.tr("notification_test_sent");
			} catch (e) {
				let t = e.message ?? String(e);
				this.error = t === "notification_service_unavailable" ? this.reason(t) : t;
			} finally {
				this.busy = !1;
			}
		}
	}
	localDecisionHistory(e) {
		let t = e.decision_history ?? [], n = (e, t = []) => typeof e != "number" || !t.length ? this.num(e, "%") : t[Math.min(t.length - 1, Math.max(0, Math.ceil(e / 100 * t.length) - 1))];
		return I`<section class="card">
   <h2>${this.tr("decision_history")}</h2>
   <details><summary>${this.tr("decision_explanation_title")}</summary><p>${this.tr("decision_explanation")}</p></details>
   ${t.length ? t.map((e) => {
			let t = e.advice == null ? null : n(e.advice, e.stages), r = e.proposed == null ? null : n(e.proposed, e.stages), i = e.actual == null ? this.tr("unknown") : n(e.actual, e.stages);
			return I`<article class="stat decision-entry">
    <div><time datetime=${e.at}>${this.clock(e.at)}</time> · ${this.reason(e.mode)}</div>
    <div><strong>${e.name}</strong> · ${this.reason(e.reason)}
    ${e.policy_reason && e.policy_reason !== e.reason ? I`<p>${this.reason(e.policy_reason)}</p>` : z}
    ${e.blocked && e.blocked !== e.reason ? I`<p>${this.tr("decision_blocked")} · ${this.reason(e.blocked)}</p>` : z}</div>
    <div>
     <div><strong>${this.tr("decision_actual")}</strong> · ${i}</div>
     ${t !== null && t === r ? I`<div><strong>${this.tr("decision_same")}</strong> · ${t}</div>` : I`<div><strong>${this.tr("decision_advice")}</strong> · ${t ?? this.tr("decision_no_target")}</div>
        <div><strong>${this.tr("decision_proposed")}</strong> · ${r ?? this.tr("decision_no_target")}</div>`}
    </div>
   </article>`;
		}) : I`<p>${this.tr("decision_history_empty")}</p>`}
  </section>`;
	}
	decisionLogView(e) {
		let t = e.decision_log;
		if (!t) return this.localDecisionHistory(e);
		let n = this.lang === "nl";
		return I`${this.localDecisionHistory(e)}<section class="card"><h2>${n ? "Beslislog en spreadsheet" : "Decision log and spreadsheet"}</h2><p>${t.enabled ? n ? "Adviezen en onderbouwing worden vastgelegd, ook in Shadow Mode." : "Advice and evidence are recorded, including in Shadow Mode." : n ? "Schakel spreadsheetexport in via Instellingen om adviezen ook naar je spreadsheet te schrijven." : "Enable spreadsheet export in Settings to also write advice to your spreadsheet."}</p><p>${n ? "Bevestigd in spreadsheet" : "Confirmed in spreadsheet"}: ${t.sent} · ${n ? "Wachtrij" : "Queue"}: ${t.pending} · ${n ? "Ontvangst onzeker" : "Receipt uncertain"}: ${t.uncertain}</p>${t.last_success ? I`<p class="muted">${n ? "Laatst bevestigd" : "Last confirmed"}: ${this.clock(t.last_success)}</p>` : z}${t.last_error || t.overflow ? I`<p class="error">${t.last_error ?? ""} ${t.overflow ? `${n ? "Logregels niet opgenomen wegens volle wachtrij" : "Rows not recorded due to full queue"}: ${t.overflow}` : ""}</p>` : z}<p class="muted">${n ? "Controleer de regel in je spreadsheet als de ontvangst onzeker is." : "Check the row in your spreadsheet if delivery is uncertain."}</p><div class="actions">${t.spreadsheet_url?.startsWith("https://docs.google.com/spreadsheets/d/") ? I`<a href=${t.spreadsheet_url} target="_blank" rel="noopener">${n ? "Open beslislog" : "Open decision log"}</a>` : z}${this.hass?.user?.is_admin ? I`<button @click=${async () => {
			try {
				let e = await this.ws("read", { view: "decision_log" });
				Q("aeris-decision-evidence.json", JSON.stringify(e, null, 2), "application/json");
			} catch (e) {
				this.error = String(e);
			}
		}}>${n ? "Loggegevens downloaden" : "Download evidence"}</button>` : z}</div></section>`;
	}
	savings(e) {
		return I`<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "kWh")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div>${this.referenceView(e)}<section class="card"><p>${this.tr("coverage")}</p><button @click=${async () => {
			try {
				Q("aeris-intervals.csv", (await this.ws("read", { view: "csv" })).csv, "text/csv");
			} catch (e) {
				this.error = String(e);
			}
		}}>${this.tr("csv")}</button></section>`;
	}
	entityPicker(e, t, n, r = !1, i) {
		return I`<ha-selector .hass=${this.hass} .selector=${{ entity: {
			domain: t,
			...i ? { device_class: i } : {},
			multiple: r
		} }} .value=${e ?? (r ? [] : "")} @value-changed=${(e) => {
			e.stopPropagation(), n(e.detail.value ?? (r ? [] : ""));
		}}></ha-selector>`;
	}
	field(e) {
		let t = this.draft[e.key], n = e.label[this.lang], r = e.kind === "choices" || e.kind === "zone_choices" ? I`<div class="weekday-choices">${(e.kind === "zone_choices" ? this.zones().map((e) => String(e.id)) : e.options ?? []).map((n) => I`<label><input type="checkbox" .checked=${(t ?? []).includes(n)} @change=${(r) => this.change(e.key, r.target.checked ? [...t ?? [], n] : (t ?? []).filter((e) => e !== n))}>${e.kind === "zone_choices" ? this.zones().find((e) => e.id === n)?.name ?? n : this.tr(n)}</label>`)}</div>` : e.kind === "sheet_entry" ? I`<ha-selector aria-label=${n} .hass=${this.hass} .selector=${{ config_entry: { integration: "google_sheets" } }} .value=${String(t ?? "")} @value-changed=${(t) => this.change(e.key, t.detail.value ?? "")}></ha-selector>` : e.kind === "weekdays" ? I`<div class="weekday-choices">${(e.options ?? []).map((n) => I`<label><input type="checkbox" .checked=${(t ?? []).includes(n)} @change=${(r) => this.change(e.key, r.target.checked ? [...t ?? [], n] : (t ?? []).filter((e) => e !== n))}>${this.tr(n)}</label>`)}</div>` : e.kind === "entities" ? this.entityPicker(t, e.domains ?? [], (t) => this.change(e.key, t), !0) : e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (t) => this.change(e.key, t)) : this.isNotificationField(e.key) ? I`<select aria-label=${n} .value=${String(t ?? "")} @change=${(t) => this.change(e.key, t.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((e) => I`<option value=${e} .selected=${t === e}>${e.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? I`<input type="checkbox" aria-label=${n} .checked=${!!t} @change=${(t) => this.change(e.key, t.target.checked)}>` : e.kind === "select" ? I`<select aria-label=${n} .value=${String(t ?? "")} @change=${(t) => this.change(e.key, t.target.value)}>${e.options?.map((e) => I`<option value=${e} .selected=${t === e}>${this.reason(e)}</option>`)}</select>` : I`<div><input aria-label=${n} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : z} min=${e.minimum ?? z} max=${e.maximum ?? z} .value=${e.kind === "datetime" ? ln(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(t) => {
			let n = t.target.value;
			this.change(e.key, e.kind === "number" ? cn(n, this.lang) : n);
		}}>${e.kind === "datetime" ? I`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : z}</div>`, i = JSON.stringify(t) !== JSON.stringify(e.default), a = typeof e.default == "boolean" ? this.lang === "nl" ? e.default ? "aan" : "uit" : e.default ? "on" : "off" : Array.isArray(e.default) ? e.default.length ? JSON.stringify(e.default) : "—" : String(e.default ?? "—");
		return I`<div class="field"><div class="field-copy"><div class="field-title"><label>${n}</label><details class="field-info"><summary aria-label=${this.tr("help")}>i</summary><p>${e.help[this.lang]}<br><br>${this.tr("recommended")}: ${a} ${e.unit ?? ""}${e.minimum === void 0 ? z : I`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}`}</p></details></div><p class="field-help">${e.help[this.lang]}</p><small class="field-default">${i ? this.lang === "nl" ? "Eigen waarde" : "Own value" : this.lang === "nl" ? "Standaardwaarde" : "Default value"}${i ? I` · <button type="button" class="reset-field" @click=${() => this.change(e.key, structuredClone(e.default))}>${this.lang === "nl" ? "terug naar de standaard" : "back to default"} (${a})</button>` : z}</small></div><div class="field-control"><div>${r}</div>${e.unit ? I`<span class="field-unit">${e.unit}</span>` : z}</div></div>`;
	}
	zoneEditor(e, t) {
		return I`<div class="zone-editor"><div class="row"><h3>${String(e.name || e.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((e, n) => n !== t).map((t) => ({
			...t,
			control_zones: (t.control_zones ?? []).filter((t) => t !== e.id)
		})))}>${this.tr("remove")}</button></div><div class="zone-fields">
  <label>${this.tr("name")}<input .value=${String(e.name ?? "")} @change=${(e) => this.updateZone(t, "name", e.target.value)}></label>
  <label>${this.tr("floor")}<select .value=${String(e.floor ?? "")} @change=${(e) => this.updateZone(t, "floor", e.target.value)}>${[
			"",
			"begane_grond",
			"eerste_verdieping",
			"zolder"
		].map((t) => I`<option value=${t} .selected=${(e.floor ?? "") === t}>${this.tr(t || "unassigned")}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${e.control_enabled !== !1} @change=${(e) => this.updateZone(t, "control_enabled", e.target.checked)}> ${this.tr("control_enabled")}</label>
  ${[
			"temperature",
			"humidity",
			"co2",
			"voc"
		].map((n) => I`<label>${this.tr(n)}${this.entityPicker(e[n + "_sources"] ?? (e[n] ? [e[n]] : []), ["sensor"], (e) => {
			this.updateZone(t, n + "_sources", e), this.updateZone(t, n, "");
		}, !0, n === "voc" ? void 0 : n === "co2" ? "carbon_dioxide" : n)}</label>`)}
  <label>${this.tr("aggregation")}<select .value=${String(e.aggregation ?? "mean")} @change=${(e) => this.updateZone(t, "aggregation", e.target.value)}>${["mean", "median"].map((t) => I`<option value=${t} .selected=${(e.aggregation ?? "mean") === t}>${this.tr(t)}</option>`)}</select></label>
  <label>${this.tr("minimum_sources")}<input type="number" min="1" max="20" .value=${String(e.minimum_sources ?? 1)} @change=${(e) => this.updateZone(t, "minimum_sources", Number(e.target.value))}></label>
  <label>${this.tr("actuator")}${this.entityPicker(e.actuator, [
			"fan",
			"select",
			"number"
		], (e) => this.updateZone(t, "actuator", e))}</label>
  ${e.actuator ? I`<label>${this.tr("second_actuator")}${this.entityPicker(e.second_actuator, [
			"select",
			"fan",
			"sensor"
		], (e) => this.updateZone(t, "second_actuator", e))}<small class="muted">${this.tr("second_actuator_help")}</small></label>` : z}
  <label>${this.tr("window")}${this.entityPicker(e.window, ["binary_sensor", "input_boolean"], (e) => this.updateZone(t, "window", e))}</label>
  ${e.actuator ? I`<label>${this.tr("control_zones")}<select multiple .value=${""} @change=${(e) => this.updateZone(t, "control_zones", Array.from(e.target.selectedOptions).map((e) => e.value))}>${this.zones().map((t) => I`<option value=${String(t.id)} .selected=${(e.control_zones ?? []).includes(String(t.id))}>${String(t.name || t.id)}</option>`)}</select><small>${this.tr("all_when_empty")}</small></label>` : z}
  ${[
			"select_options",
			"number_min",
			"number_max"
		].map((n) => I`<label>${this.tr(n)}<input .value=${Array.isArray(e[n]) ? e[n].join(", ") : String(e[n] ?? (n === "number_min" ? 0 : n === "number_max" ? 100 : ""))} @change=${(e) => {
			let r = e.target.value;
			this.updateZone(t, n, n === "select_options" ? r.split(",").map((e) => e.trim()).filter(Boolean) : Number(r));
		}}></label>`)}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set([
			"temperature",
			"humidity",
			"co2",
			"voc"
		].flatMap((t) => e[t + "_sources"] ?? (e[t] ? [e[t]] : [])))].map((n) => I`<label>${this.entityName(n)}<small class="muted">${n}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[n] ?? this.draft.stale_seconds ?? 900)} @change=${(r) => this.updateZone(t, "source_max_age", {
			...e.source_max_age ?? {},
			[n]: Number(r.target.value)
		})}></label>`)}</div></details>${this.advancedZone(e, t)}</div>`;
	}
	entityName(e) {
		return String(this.hass?.states[e]?.attributes.friendly_name ?? e);
	}
	versionCheck() {
		let e = this.hass?.states["update.aeris"], t = e?.attributes;
		return I`<p class="muted">${this.tr("installed")}: ${this.data?.version ?? "—"} · ${t ? I`${this.tr("latest")}: ${String(t.latest_version ?? "—")} · ${this.tr(e?.state === "on" ? "update_available" : "up_to_date")}` : this.tr("version_unavailable")} <a href="/config/marketplace">Marketplace</a>${typeof t?.release_url == "string" && t.release_url.startsWith("https://github.com/remb0/") ? I` · <a href=${t.release_url} target="_blank" rel="noopener">${this.tr("release_notes")}</a>` : z}</p>`;
	}
	readinessView(e) {
		return e.readiness?.length ? e.readiness.map((t) => {
			let n = t.checks.filter((e) => !e.ok && !e.optional).length, r = e.control_health;
			return I`<section class="card readiness"><h2>${this.tr("readiness_title")} · ${t.name}</h2>
   ${e.control === "without_notifications" && r?.ok ? I`<p class="good">✓ ${this.tr("control_ok")}</p>` : r && r.granted === "without_notifications" && !r.ok ? I`<p class="error" role="status">${this.tr("control_lost")}: ${r.reasons.map((e) => this.reason(e.code)).join(", ")}</p>` : I`<p class=${n ? "" : "good"}>${n ? Y(this.lang, "readiness_open", { n }) : this.tr("readiness_ready")}</p>`}
   <ul class="checks">${t.checks.map((e) => I`<li class=${e.ok ? "source-ok" : e.optional ? "muted" : "source-attention"}><span aria-hidden="true">${e.ok ? "✓" : e.optional ? "○" : "✗"}</span> <span>${this.tr(e.code)}${e.optional && !e.ok ? I` · ${this.tr("readiness_optional")}` : z}${!e.ok && e.entities?.length ? I`<br><small>${e.entities.map((e) => this.entityName(e)).join(", ")}</small>` : z}</span></li>`)}</ul></section>`;
		}) : z;
	}
	reviewControllers(e, t) {
		let n = this.data?.zones.find((t) => t.id === e.id)?.owners, r = e.accepted_controllers ?? [], i = (n?.uncertain ?? []).filter((e) => !r.includes(e));
		return I`<label>${this.tr("fallback_controllers")}${this.entityPicker(e.fallback_controllers, ["automation", "script"], (e) => this.updateZone(t, "fallback_controllers", e), !0)}<small class="muted">${this.tr("fallback_controllers_help")}</small></label>
  <div class="review"><p class="muted">${this.tr("accept_help")}</p>${i.length ? I`<ul>${i.map((e) => I`<li>${this.entityName(e)} <small class="muted">${e}</small></li>`)}</ul><button type="button" @click=${() => this.updateZone(t, "accepted_controllers", [...r, ...i])}>${this.tr("accept_controllers")}</button>` : z}${r.length ? I`<p>${this.tr("accepted_controllers")}: ${r.length} <button type="button" class="reset-field" @click=${() => this.updateZone(t, "accepted_controllers", [])}>${this.tr("clear")}</button></p>` : z}</div>`;
	}
	authority(e) {
		return I`${this.readinessView(e)}<section class="card"><h2>${this.tr("armed")}</h2><p class="muted">${this.tr("authority_help")}</p>${this.hass?.user?.is_admin ? I`<div class="control-row"><label>${this.tr("armed")}<select .value=${this.selectedControl} @change=${(e) => {
			this.selectedControl = e.target.value, this.controlEdited = !0;
		}}>${[
			"shadow",
			"without_notifications",
			"with_notifications"
		].map((e) => I`<option value=${e} .selected=${this.selectedControl === e}>${this.tr("authority_" + e)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${() => this.mutate("control", { control: this.selectedControl })}>${this.tr("apply")}</button></div>` : z}<p>${this.tr("active_authority")}: ${this.tr("authority_" + (e.control ?? "shadow"))}</p></section>
  ${(e.proposals ?? []).map((e) => I`<section class="card"><h3>${e.simulation ? this.tr("simulation") : this.tr("proposal")} · ${e.name}</h3><p>${this.num(e.value, "%")} · ${this.tr("expires")}: ${(/* @__PURE__ */ new Date(e.expires * 1e3)).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin ? I`<div class="actions"><button ?disabled=${this.busy} @click=${() => this.mutate("respond", {
			id: e.id,
			choice: "accept"
		})}>${this.tr(e.simulation ? "simulate" : "execute")}</button><button ?disabled=${this.busy} @click=${() => this.mutate("respond", {
			id: e.id,
			choice: "skip"
		})}>${this.tr("skip")}</button></div>` : z}</section>`)}`;
	}
	sourceSummary(e) {
		return I`${Object.entries(e.samples ?? {}).filter(([, e]) => e.sources.length).map(([e, t]) => I`<details class="source-summary"><summary>${this.tr(e)} · <span class=${t.valid_sources === t.sources.length ? "source-ok" : "source-attention"}>${t.valid_sources === t.sources.length ? "✓" : "⚠"} ${t.valid_sources}/${t.sources.length}${t.valid_sources === t.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.tr("minimum_sources")}: ${t.required_sources} · ${this.tr("source_confidence")}: ${this.num((t.confidence ?? 0) * 100, "%")} · ${this.tr("spread")}: ${this.num(t.spread)}</summary>${t.sources.map((e) => I`<p>${e.name}: ${this.num(e.value)} · ${this.tr(e.included ? "included" : "excluded")} · ${this.tr("sample_age")}: ${this.num(e.age_seconds === null ? null : e.age_seconds / 60, "min")} / ${this.num(e.maximum_age_seconds / 60, "min")} · ${e.flags?.map((e) => this.reason(e)).join(", ") ?? ""}</p>`)}</details>`)}`;
	}
	settingGroup(e) {
		return e.key.startsWith("vacation") || e.key === "home_zone" ? "vacation" : e.group;
	}
	groupDescription(e) {
		return {
			presence: ["persoon, beweging en kantoor", "person, motion and office"],
			decision_log: ["adviezen, onderbouwing en export", "advice, evidence and export"],
			general: ["modus, meldingen, pauze", "mode, notifications, pause"],
			sources: ["sensoren, weer en aanwezigheid", "sensors, weather and presence"],
			tariffs: ["leverancier, prijzen en kosten", "supplier, prices and costs"],
			comfort: ["temperaturen en tijdvakken", "temperatures and schedules"],
			ventilation: ["standen, capaciteit en grenzen", "stages, capacity and limits"],
			drying: ["vocht, douche en nadrogen", "humidity, shower and drying"],
			air_quality: ["CO₂ en luchtkwaliteit", "CO₂ and air quality"],
			shower: ["beweging, water en maximale duur", "motion, water and maximum duration"],
			vacation: ["niemand thuis, begin en einde", "nobody home, start and end"],
			zones: ["ruimtes, verdiepingen en apparaten", "rooms, floors and devices"],
			model: ["leren, kwaliteit en referentie", "learning, quality and reference"],
			safety: ["bevoegdheid en grenzen", "authority and limits"],
			journal: ["dagrecords, export en herstel", "day records, export and recovery"],
			previous_model: ["oude modellen en aannames", "previous models and assumptions"],
			arrival: ["thuiskomst en opwarmen", "arrival and warming"],
			physics: ["woning en luchtstromen", "house and airflow"],
			airflow: ["ventilatie en luchtstromen", "ventilation and airflow"],
			advanced: ["overige instellingen", "other settings"]
		}[e]?.[this.lang === "nl" ? 0 : 1] ?? "";
	}
	groupLabel(e) {
		return e === "vacation" ? this.tr("vacation") : e === "zones" ? this.lang === "nl" ? "Ruimtes en apparaten" : "Rooms and devices" : this.tr("groups." + e);
	}
	settings() {
		let e = this.settingsView;
		if (!e) return I`<p>${this.tr("loading")}</p>`;
		let t = [
			"general",
			"notifications",
			"exclusions",
			"presence",
			"sources",
			"tariffs",
			"comfort",
			"ventilation",
			"shower",
			"vacation",
			"zones",
			"drying",
			"air_quality",
			"model",
			"journal",
			"decision_log",
			"previous_model",
			"arrival",
			"physics",
			"airflow",
			"safety",
			"advanced"
		], n = [...new Set(e.fields.filter((e) => e.kind !== "zones").map((e) => this.settingGroup(e))), "zones"].sort((e, n) => (t.includes(e) ? t.indexOf(e) : 99) - (t.includes(n) ? t.indexOf(n) : 99)), r = n.includes(this.settingsSection) ? this.settingsSection : n[0], i = !!this.query.trim();
		return I`<div class="settings-top"><div><h2>${this.tr("settings")}</h2><p class="muted">${this.lang === "nl" ? "Wijzigingen worden bewaard met Instellingen opslaan." : "Changes persist when you Save settings."}</p></div><input class="search" type="search" aria-label=${this.tr("search")} placeholder=${this.tr("search")} .value=${this.query} @input=${(e) => this.query = e.target.value}></div><div class="settings-layout"><nav class="settings-nav" aria-label=${this.lang === "nl" ? "Instellingencategorieën" : "Settings categories"}>${n.map((e) => I`<button class=${!i && r === e ? "active" : ""} aria-current=${!i && r === e ? "page" : z} @click=${() => {
			this.settingsSection = e, this.query = "", this.wizardStep = -1;
		}}><strong>${this.groupLabel(e)}</strong><small>${this.groupDescription(e)}</small></button>`)}</nav><div class="settings-content"><div class="settings-tools">${this.wizardStep >= 0 ? this.wizard() : I`<button @click=${() => this.startWizard()}>${this.tr("setup_wizard")}</button>`}</div>${this.impactView()}
  ${(this.wizardStep < 0 || this.wizardStep === 0 ? n : []).filter((e) => e !== "zones" && (i || e === r)).map((t) => {
			let n = e.fields.filter((e) => e.kind !== "zones" && this.settingGroup(e) === t && (!i || (e.label[this.lang] + " " + e.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));
			return n.length ? I`<section class="card"><h2>${this.groupLabel(t)}</h2>${n.map((e) => I`${this.field(e)}${this.isNotificationField(e.key) ? this.notificationPreview(e.key) : z}`)}</section>` : z;
		})}
  ${this.wizardStep < 0 && (r === "zones" || i) || [1, 2].includes(this.wizardStep) ? I`<section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((e, t) => this.zoneEditor(e, t))}<button @click=${() => this.change("zones", [...this.zones(), {
			id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12),
			name: this.tr("default_name")
		}])}>+ ${this.tr("add")}</button></section>` : z}
  <div class="settings-actions"><button @click=${() => this.previewSettings()}>${this.tr("preview_changes")}</button><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => Q("aeris-config.json", JSON.stringify({
			domain: Z,
			version: 1,
			settings: this.draft
		}, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (e) => {
			try {
				let t = e.target.files?.[0];
				if (!t) return;
				if (t.size > 5e5) throw Error("Configuration too large");
				await this.mutate("import", JSON.parse(await t.text()));
			} catch (e) {
				this.error = String(e);
			}
		}}></label><button @click=${() => {
			confirm(this.tr("confirm_reset")) && this.mutate("reset");
		}}>${this.tr("reset")}</button></div></div></div>`;
	}
	diagnostics(e) {
		return I`${this.maintenanceView(e)}${this.ownershipDetails(e)}${this.practiceView(e)}<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
			try {
				let e = await this.ws("read", { view: "diagnostics" });
				Q("aeris-diagnostics.json", JSON.stringify(e, null, 2), "application/json");
			} catch (e) {
				this.error = String(e);
			}
		}}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((e) => I`<p class="banner">${this.tr(e.role ?? "source")} · ${e.entity ? this.entityName(e.entity) : e.zone ?? ""}<br><span class="muted">${this.reason(e.code)}${e.age_seconds === void 0 ? z : I` · ${this.tr("sample_age")}: ${this.num(e.age_seconds / 60, "min")} / ${this.num((e.maximum_age_seconds ?? 0) / 60, "min")}`}${e.required_sources === void 0 ? z : I` · ${e.valid_sources}/${e.required_sources}`}</span></p>`) : I`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((e) => I`<tr><td>${new Date(e.at).toLocaleString(this.lang)}</td><td>${e.zone ?? "—"}</td><td>${e.code} · ${this.reason(e.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? z : I`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
	}
};
(function() {
	let e = "aeris-fonts";
	if (document.getElementById(e)) return;
	let t = document.createElement("style");
	t.id = e, t.textContent = [
		[
			"Inter",
			400,
			"inter-latin-400-normal.woff2"
		],
		[
			"Inter",
			600,
			"inter-latin-600-normal.woff2"
		],
		[
			"Inter",
			700,
			"inter-latin-700-normal.woff2"
		],
		[
			"Space Grotesk",
			700,
			"space-grotesk-latin-700-normal.woff2"
		]
	].map(([e, t, n]) => `@font-face{font-family:'${e}';font-weight:${t};font-display:swap;src:url('/${Z}_static/fonts/${n}') format('woff2')}`).join(""), document.head.append(t);
})(), customElements.get("aeris-panel") || customElements.define("aeris-panel", er);
var tr = class extends K {
	constructor(...e) {
		super(...e), this.config = {}, this.error = "";
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			data: { state: !0 },
			config: { attribute: !1 },
			error: { state: !0 }
		};
	}
	setConfig(e) {
		this.config = e;
	}
	getCardSize() {
		return 3;
	}
	connectedCallback() {
		super.connectedCallback(), this.timer = window.setInterval(() => void this.load(), 3e4);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), clearInterval(this.timer);
	}
	updated(e) {
		e.has("hass") && !this.data && this.load();
	}
	async load() {
		if (this.hass) try {
			let e = this.config.entry_id;
			(e ||= (await this.hass.callWS({ type: "aeris/read" })).entries[0]?.id) && (this.data = await this.hass.callWS({
				type: "aeris/read",
				entry_id: e
			}));
		} catch (e) {
			this.error = String(e);
		}
	}
	render() {
		let e = this.data?.zones.filter((e) => !this.config.zone || e.id === this.config.zone) ?? [];
		return I`<ha-card header=${Z.toUpperCase()}><div style="padding:16px"><p>${Y(J(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? I`<p>${this.error}</p>` : z}${e.map((e) => I`<p><b>${e.name || e.id}</b> · ${e.temperature ?? "—"} °C · ${e.humidity ?? "—"} %<br>${Y(J(this.hass?.language), "desired")}: ${e.decision.desired ?? "—"} · ${Y(J(this.hass?.language), "reasons." + e.decision.reason)}</p>`)}</div></ha-card>`;
	}
};
customElements.get("aeris-card") || customElements.define("aeris-card", tr);
var $ = window;
$.customCards = $.customCards ?? [], $.customCards.some((e) => e.type === "aeris-card") || $.customCards.push({
	type: "aeris-card",
	name: Z.toUpperCase(),
	description: "Qualified observations and shadow proposals"
});
export { er as Panel };
