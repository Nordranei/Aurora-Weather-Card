var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/css-tag.js
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t3, e4, o5) {
    if (this._$cssResult$ = true, o5 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t3, this.t = e4;
  }
  get styleSheet() {
    let t3 = this.o;
    const s4 = this.t;
    if (e && void 0 === t3) {
      const e4 = void 0 !== s4 && 1 === s4.length;
      e4 && (t3 = o.get(s4)), void 0 === t3 && ((this.o = t3 = new CSSStyleSheet()).replaceSync(this.cssText), e4 && o.set(s4, t3));
    }
    return t3;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t3) => new n("string" == typeof t3 ? t3 : t3 + "", void 0, s);
var i = (t3, ...e4) => {
  const o5 = 1 === t3.length ? t3[0] : e4.reduce((e5, s4, o6) => e5 + ((t4) => {
    if (true === t4._$cssResult$) return t4.cssText;
    if ("number" == typeof t4) return t4;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t3[o6 + 1], t3[0]);
  return new n(o5, t3, s);
};
var S = (s4, o5) => {
  if (e) s4.adoptedStyleSheets = o5.map((t3) => t3 instanceof CSSStyleSheet ? t3 : t3.styleSheet);
  else for (const e4 of o5) {
    const o6 = document.createElement("style"), n4 = t.litNonce;
    void 0 !== n4 && o6.setAttribute("nonce", n4), o6.textContent = e4.cssText, s4.appendChild(o6);
  }
};
var c = e ? (t3) => t3 : (t3) => t3 instanceof CSSStyleSheet ? ((t4) => {
  let e4 = "";
  for (const s4 of t4.cssRules) e4 += s4.cssText;
  return r(e4);
})(t3) : t3;

// node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/reactive-element.js
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t3, s4) => t3;
var u = { toAttribute(t3, s4) {
  switch (s4) {
    case Boolean:
      t3 = t3 ? l : null;
      break;
    case Object:
    case Array:
      t3 = null == t3 ? t3 : JSON.stringify(t3);
  }
  return t3;
}, fromAttribute(t3, s4) {
  let i5 = t3;
  switch (s4) {
    case Boolean:
      i5 = null !== t3;
      break;
    case Number:
      i5 = null === t3 ? null : Number(t3);
      break;
    case Object:
    case Array:
      try {
        i5 = JSON.parse(t3);
      } catch (t4) {
        i5 = null;
      }
  }
  return i5;
} };
var f = (t3, s4) => !i2(t3, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t3) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t3);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t3, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t3) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t3, s4), !s4.noAccessor) {
      const i5 = Symbol(), h3 = this.getPropertyDescriptor(t3, i5, s4);
      void 0 !== h3 && e2(this.prototype, t3, h3);
    }
  }
  static getPropertyDescriptor(t3, s4, i5) {
    const { get: e4, set: r4 } = h(this.prototype, t3) ?? { get() {
      return this[s4];
    }, set(t4) {
      this[s4] = t4;
    } };
    return { get: e4, set(s5) {
      const h3 = e4?.call(this);
      r4?.call(this, s5), this.requestUpdate(t3, h3, i5);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t3) {
    return this.elementProperties.get(t3) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t3 = n2(this);
    t3.finalize(), void 0 !== t3.l && (this.l = [...t3.l]), this.elementProperties = new Map(t3.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t4 = this.properties, s4 = [...r2(t4), ...o2(t4)];
      for (const i5 of s4) this.createProperty(i5, t4[i5]);
    }
    const t3 = this[Symbol.metadata];
    if (null !== t3) {
      const s4 = litPropertyMetadata.get(t3);
      if (void 0 !== s4) for (const [t4, i5] of s4) this.elementProperties.set(t4, i5);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t4, s4] of this.elementProperties) {
      const i5 = this._$Eu(t4, s4);
      void 0 !== i5 && this._$Eh.set(i5, t4);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i5 = [];
    if (Array.isArray(s4)) {
      const e4 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e4) i5.unshift(c(s5));
    } else void 0 !== s4 && i5.push(c(s4));
    return i5;
  }
  static _$Eu(t3, s4) {
    const i5 = s4.attribute;
    return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t3 ? t3.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t3) => t3(this));
  }
  addController(t3) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
  }
  removeController(t3) {
    this._$EO?.delete(t3);
  }
  _$E_() {
    const t3 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t3.set(i5, this[i5]), delete this[i5]);
    t3.size > 0 && (this._$Ep = t3);
  }
  createRenderRoot() {
    const t3 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t3, this.constructor.elementStyles), t3;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t3) => t3.hostConnected?.());
  }
  enableUpdating(t3) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t3) => t3.hostDisconnected?.());
  }
  attributeChangedCallback(t3, s4, i5) {
    this._$AK(t3, i5);
  }
  _$ET(t3, s4) {
    const i5 = this.constructor.elementProperties.get(t3), e4 = this.constructor._$Eu(t3, i5);
    if (void 0 !== e4 && true === i5.reflect) {
      const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
      this._$Em = t3, null == h3 ? this.removeAttribute(e4) : this.setAttribute(e4, h3), this._$Em = null;
    }
  }
  _$AK(t3, s4) {
    const i5 = this.constructor, e4 = i5._$Eh.get(t3);
    if (void 0 !== e4 && this._$Em !== e4) {
      const t4 = i5.getPropertyOptions(e4), h3 = "function" == typeof t4.converter ? { fromAttribute: t4.converter } : void 0 !== t4.converter?.fromAttribute ? t4.converter : u;
      this._$Em = e4;
      const r4 = h3.fromAttribute(s4, t4.type);
      this[e4] = r4 ?? this._$Ej?.get(e4) ?? r4, this._$Em = null;
    }
  }
  requestUpdate(t3, s4, i5, e4 = false, h3) {
    if (void 0 !== t3) {
      const r4 = this.constructor;
      if (false === e4 && (h3 = this[t3]), i5 ?? (i5 = r4.getPropertyOptions(t3)), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t3) && !this.hasAttribute(r4._$Eu(t3, i5)))) return;
      this.C(t3, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t3, s4, { useDefault: i5, reflect: e4, wrapped: h3 }, r4) {
    i5 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t3) && (this._$Ej.set(t3, r4 ?? s4 ?? this[t3]), true !== h3 || void 0 !== r4) || (this._$AL.has(t3) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t3, s4)), true === e4 && this._$Em !== t3 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t3));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t4) {
      Promise.reject(t4);
    }
    const t3 = this.scheduleUpdate();
    return null != t3 && await t3, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t5, s5] of this._$Ep) this[t5] = s5;
        this._$Ep = void 0;
      }
      const t4 = this.constructor.elementProperties;
      if (t4.size > 0) for (const [s5, i5] of t4) {
        const { wrapped: t5 } = i5, e4 = this[s5];
        true !== t5 || this._$AL.has(s5) || void 0 === e4 || this.C(s5, void 0, i5, e4);
      }
    }
    let t3 = false;
    const s4 = this._$AL;
    try {
      t3 = this.shouldUpdate(s4), t3 ? (this.willUpdate(s4), this._$EO?.forEach((t4) => t4.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t3 = false, this._$EM(), s5;
    }
    t3 && this._$AE(s4);
  }
  willUpdate(t3) {
  }
  _$AE(t3) {
    this._$EO?.forEach((t4) => t4.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t3)), this.updated(t3);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t3) {
    return true;
  }
  update(t3) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t4) => this._$ET(t4, this[t4]))), this._$EM();
  }
  updated(t3) {
  }
  firstUpdated(t3) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/lit-html.js
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var t2 = globalThis;
var i3 = (t3) => t3;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t3) => t3 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
var u2 = Array.isArray;
var d2 = (t3) => u2(t3) || "function" == typeof t3?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t3) => (i5, ...s4) => ({ _$litType$: t3, strings: i5, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = Symbol.for("lit-noChange");
var A = Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t3, i5) {
  if (!u2(t3) || !t3.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
var N = (t3, i5) => {
  const s4 = t3.length - 1, e4 = [];
  let n4, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
  for (let i6 = 0; i6 < s4; i6++) {
    const s5 = t3[i6];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n4 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n4 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n4 = void 0);
    const x2 = c4 === p2 && t3[i6 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e4.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
  }
  return [V(t3, l3 + (t3[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e4];
};
var S2 = class _S {
  constructor({ strings: t3, _$litType$: i5 }, e4) {
    let r4;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t3.length - 1, d3 = this.parts, [f3, v2] = N(t3, i5);
    if (this.el = _S.createElement(f3, e4), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
      const t4 = this.el.content.firstChild;
      t4.replaceWith(...t4.childNodes);
    }
    for (; null !== (r4 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r4.nodeType) {
        if (r4.hasAttributes()) for (const t4 of r4.getAttributeNames()) if (t4.endsWith(h2)) {
          const i6 = v2[a3++], s4 = r4.getAttribute(t4).split(o3), e5 = /([.?@])?(.*)/.exec(i6);
          d3.push({ type: 1, index: l3, name: e5[2], strings: s4, ctor: "." === e5[1] ? I : "?" === e5[1] ? L : "@" === e5[1] ? z : H }), r4.removeAttribute(t4);
        } else t4.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r4.removeAttribute(t4));
        if (y2.test(r4.tagName)) {
          const t4 = r4.textContent.split(o3), i6 = t4.length - 1;
          if (i6 > 0) {
            r4.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i6; s4++) r4.append(t4[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r4.append(t4[i6], c3());
          }
        }
      } else if (8 === r4.nodeType) if (r4.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t4 = -1;
        for (; -1 !== (t4 = r4.data.indexOf(o3, t4 + 1)); ) d3.push({ type: 7, index: l3 }), t4 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t3, i5) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t3, s4;
  }
};
function M(t3, i5, s4 = t3, e4) {
  if (i5 === E) return i5;
  let h3 = void 0 !== e4 ? s4._$Co?.[e4] : s4._$Cl;
  const o5 = a2(i5) ? void 0 : i5._$litDirective$;
  return h3?.constructor !== o5 && (h3?._$AO?.(false), void 0 === o5 ? h3 = void 0 : (h3 = new o5(t3), h3._$AT(t3, s4, e4)), void 0 !== e4 ? (s4._$Co ?? (s4._$Co = []))[e4] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t3, h3._$AS(t3, i5.values), h3, e4)), i5;
}
var R = class {
  constructor(t3, i5) {
    this._$AV = [], this._$AN = void 0, this._$AD = t3, this._$AM = i5;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t3) {
    const { el: { content: i5 }, parts: s4 } = this._$AD, e4 = (t3?.creationScope ?? l2).importNode(i5, true);
    P.currentNode = e4;
    let h3 = P.nextNode(), o5 = 0, n4 = 0, r4 = s4[0];
    for (; void 0 !== r4; ) {
      if (o5 === r4.index) {
        let i6;
        2 === r4.type ? i6 = new k(h3, h3.nextSibling, this, t3) : 1 === r4.type ? i6 = new r4.ctor(h3, r4.name, r4.strings, this, t3) : 6 === r4.type && (i6 = new Z(h3, this, t3)), this._$AV.push(i6), r4 = s4[++n4];
      }
      o5 !== r4?.index && (h3 = P.nextNode(), o5++);
    }
    return P.currentNode = l2, e4;
  }
  p(t3) {
    let i5 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t3, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t3[i5])), i5++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t3, i5, s4, e4) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t3, this._$AB = i5, this._$AM = s4, this.options = e4, this._$Cv = e4?.isConnected ?? true;
  }
  get parentNode() {
    let t3 = this._$AA.parentNode;
    const i5 = this._$AM;
    return void 0 !== i5 && 11 === t3?.nodeType && (t3 = i5.parentNode), t3;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t3, i5 = this) {
    t3 = M(this, t3, i5), a2(t3) ? t3 === A || null == t3 || "" === t3 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t3 !== this._$AH && t3 !== E && this._(t3) : void 0 !== t3._$litType$ ? this.$(t3) : void 0 !== t3.nodeType ? this.T(t3) : d2(t3) ? this.k(t3) : this._(t3);
  }
  O(t3) {
    return this._$AA.parentNode.insertBefore(t3, this._$AB);
  }
  T(t3) {
    this._$AH !== t3 && (this._$AR(), this._$AH = this.O(t3));
  }
  _(t3) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t3 : this.T(l2.createTextNode(t3)), this._$AH = t3;
  }
  $(t3) {
    const { values: i5, _$litType$: s4 } = t3, e4 = "number" == typeof s4 ? this._$AC(t3) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e4) this._$AH.p(i5);
    else {
      const t4 = new R(e4, this), s5 = t4.u(this.options);
      t4.p(i5), this.T(s5), this._$AH = t4;
    }
  }
  _$AC(t3) {
    let i5 = C.get(t3.strings);
    return void 0 === i5 && C.set(t3.strings, i5 = new S2(t3)), i5;
  }
  k(t3) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i5 = this._$AH;
    let s4, e4 = 0;
    for (const h3 of t3) e4 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e4], s4._$AI(h3), e4++;
    e4 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e4), i5.length = e4);
  }
  _$AR(t3 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t3 !== this._$AB; ) {
      const s5 = i3(t3).nextSibling;
      i3(t3).remove(), t3 = s5;
    }
  }
  setConnected(t3) {
    void 0 === this._$AM && (this._$Cv = t3, this._$AP?.(t3));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t3, i5, s4, e4, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t3, this.name = i5, this._$AM = e4, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t3, i5 = this, s4, e4) {
    const h3 = this.strings;
    let o5 = false;
    if (void 0 === h3) t3 = M(this, t3, i5, 0), o5 = !a2(t3) || t3 !== this._$AH && t3 !== E, o5 && (this._$AH = t3);
    else {
      const e5 = t3;
      let n4, r4;
      for (t3 = h3[0], n4 = 0; n4 < h3.length - 1; n4++) r4 = M(this, e5[s4 + n4], i5, n4), r4 === E && (r4 = this._$AH[n4]), o5 || (o5 = !a2(r4) || r4 !== this._$AH[n4]), r4 === A ? t3 = A : t3 !== A && (t3 += (r4 ?? "") + h3[n4 + 1]), this._$AH[n4] = r4;
    }
    o5 && !e4 && this.j(t3);
  }
  j(t3) {
    t3 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t3 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t3) {
    this.element[this.name] = t3 === A ? void 0 : t3;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t3) {
    this.element.toggleAttribute(this.name, !!t3 && t3 !== A);
  }
};
var z = class extends H {
  constructor(t3, i5, s4, e4, h3) {
    super(t3, i5, s4, e4, h3), this.type = 5;
  }
  _$AI(t3, i5 = this) {
    if ((t3 = M(this, t3, i5, 0) ?? A) === E) return;
    const s4 = this._$AH, e4 = t3 === A && s4 !== A || t3.capture !== s4.capture || t3.once !== s4.once || t3.passive !== s4.passive, h3 = t3 !== A && (s4 === A || e4);
    e4 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t3), this._$AH = t3;
  }
  handleEvent(t3) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t3) : this._$AH.handleEvent(t3);
  }
};
var Z = class {
  constructor(t3, i5, s4) {
    this.element = t3, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t3) {
    M(this, t3);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t3, i5, s4) => {
  const e4 = s4?.renderBefore ?? i5;
  let h3 = e4._$litPart$;
  if (void 0 === h3) {
    const t4 = s4?.renderBefore ?? null;
    e4._$litPart$ = h3 = new k(i5.insertBefore(c3(), t4), t4, void 0, s4 ?? {});
  }
  return h3._$AI(t3), h3;
};

// node_modules/.pnpm/lit-element@4.2.2/node_modules/lit-element/lit-element.js
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t3 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t3.firstChild), t3;
  }
  update(t3) {
    const r4 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t3), this._$Do = D(r4, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/is-server.js
/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */

// src/locales/en.json
var en_default = {
  tab_config: "Settings",
  tab_appearance: "Appearance",
  tab_graph: "Graph",
  tab_advanced: "Advanced",
  weather_source: "Weather source",
  select_entity: "Select weather entity",
  source_help: "Use the entity from your weather integration. MET Norway is recommended.",
  location: "Location",
  location_name: "Place name",
  search_location: "Search for a place",
  location_help: "Required. Search for a place to set its name, local time and sun times. Place search does not change the weather source or forecast. Select the correct weather entity under Weather source to change the forecast location.",
  searching: "Searching \u2026",
  choose_location: "Choose the correct place",
  unknown_timezone: "unknown time zone",
  no_results: "No results. Check the place name and search again.",
  automatic_location: "Automatic location",
  dynamic_description: "Animated day/night",
  static_description: "Fixed Aurora appearance",
  theme: "Theme",
  atmosphere: "Atmosphere",
  atmosphere_help: "Aurora Dynamic uses weather conditions, season, local time and local sunrise/sunset times.",
  hours: "Hours",
  hour_count: "Number of hours",
  show_graph: "Show in graph",
  wind_direction: "Wind direction",
  weather_icons: "Weather icons",
  graph_help: "Show or hide graph series, wind direction and weather icons. The legend follows the visible series.",
  location_required: "Enter a place name before searching for a location.",
  local_time_sun: "Local time & sun",
  advanced_help: "Aurora uses the location selected in Settings for local time, sunrise, sunset and day/night. Use the fields below to override the automatic location.",
  active_location: "Active location",
  selected_location: "Selected place",
  no_location: "No location saved",
  go_settings: "Go to Settings and search for a place name.",
  manual_location: "Manual location override",
  latitude: "Latitude",
  longitude: "Longitude",
  timezone: "Time zone",
  manual_help: "Normally you do not need to change these fields. Use them only if the automatic location is incorrect or unavailable.",
  editor_title: "Aurora Weather Card settings",
  invalid_entity: "entity must be a weather.* entity",
  too_few_points: "Not enough temperature points to draw the graph.",
  now: "Now",
  rain_today: "Precipitation today",
  sun: "Sun",
  choose_source: "Select weather source",
  select_entity_help: "Select a weather.* entity in the card editor.",
  loading: "Loading hourly forecast \u2026",
  error: "Error:",
  open_expanded: "Open expanded view",
  expanded_forecast: "Expanded weather forecast",
  close_expanded: "Close expanded view",
  graph_accessible: "Weather icons, temperature, precipitation, wind and gusts",
  hours_available: "Available forecast hours: {count}",
  color_mode: "Color mode",
  mode_auto: "Automatic",
  mode_light: "Light",
  mode_dark: "Dark",
  color_mode_help: "Automatic follows the Home Assistant theme in normal and expanded views.",
  forecast_received: "Forecast received: {time}",
  source_type: "Weather source type",
  source_entity: "Home Assistant entity",
  source_direct: "Direct \u2014 Open-Meteo",
  direct_help: "Fetches forecasts directly for the selected place. Its coordinates are sent to Open-Meteo from this browser. No API key; free service for non-commercial use. Refreshes every 30 minutes.",
  direct_location_help: "Search and select a place. In direct mode, this location determines the forecast.",
  direct_location_required: "Select a place or enter valid latitude and longitude under Advanced.",
  direct_fetch_failed: "Could not refresh Open-Meteo. Retrying in 5 minutes; any displayed forecast is from the last successful update.",
  polar_night: "Polar night",
  midnight_sun: "Midnight sun"
};

// src/locales/nb.json
var nb_default = {
  tab_config: "Innstillinger",
  tab_appearance: "Utseende",
  tab_graph: "Graf",
  tab_advanced: "Avansert",
  weather_source: "V\xC6RKILDE",
  select_entity: "Velg v\xE6r-entitet",
  source_help: "Bruk entiteten fra din v\xE6rintegrasjon. MET Norway anbefales.",
  location: "STED",
  location_name: "Stedsnavn",
  search_location: "S\xF8k etter sted",
  location_help: "P\xE5krevd. S\xF8k etter stedet for navn, lokal tid og soltider. Steds\xF8k endrer ikke v\xE6rkilden eller prognosen. Velg riktig v\xE6r-entitet under V\xE6rkilde for \xE5 endre v\xE6rstedet.",
  searching: "S\xF8ker \u2026",
  choose_location: "VELG RIKTIG STED",
  unknown_timezone: "ukjent tidssone",
  no_results: "Ingen treff. Kontroller Stedsnavn og s\xF8k igjen.",
  automatic_location: "AUTOMATISK LOKASJON",
  dynamic_description: "Levende dag/natt",
  static_description: "Fast Aurora-look",
  theme: "TEMA",
  atmosphere: "ATMOSF\xC6RE",
  atmosphere_help: "Aurora Dynamic bruker v\xE6rforhold, \xE5rstid, lokal tid og lokale soltider.",
  hours: "TIMER",
  hour_count: "Antall timer",
  show_graph: "VIS I GRAFEN",
  wind_direction: "Vindretning",
  weather_icons: "V\xE6rikoner",
  graph_help: "Sl\xE5 grafserier, vindretning og v\xE6rikoner av eller p\xE5. Legendeteksten f\xF8lger grafseriene.",
  location_required: "Stedsnavn m\xE5 fylles ut f\xF8r Aurora kan s\xF8ke etter lokasjonen.",
  local_time_sun: "LOKAL TID & SOL",
  advanced_help: "Aurora bruker stedet valgt under Innstillinger til lokal tid, soloppgang, solnedgang og dag/natt. Feltene under brukes hvis automatisk lokasjon m\xE5 overstyres.",
  active_location: "AKTIV LOKASJON",
  selected_location: "Valgt sted",
  no_location: "INGEN LOKASJON LAGRET",
  go_settings: "G\xE5 til Innstillinger og s\xF8k etter Stedsnavn.",
  manual_location: "MANUELL FALLBACK",
  latitude: "Breddegrad",
  longitude: "Lengdegrad",
  timezone: "Tidssone",
  manual_help: "Normalt trenger du ikke endre disse feltene. Bruk dem bare hvis automatisk lokasjon er feil eller utilgjengelig.",
  editor_title: "Innstillinger for Aurora Weather Card",
  invalid_entity: "entity m\xE5 v\xE6re en weather.*-entitet",
  too_few_points: "For f\xE5 temperaturpunkter til \xE5 tegne graf.",
  now: "N\xE5",
  rain_today: "Nedb\xF8r i dag",
  sun: "Sol",
  choose_source: "Velg v\xE6rkilde",
  select_entity_help: "Velg en weather.*-entitet i korteditoren.",
  loading: "Henter timeprognose \u2026",
  error: "Feil:",
  open_expanded: "Trykk for stor visning",
  expanded_forecast: "Utvidet v\xE6rvarsel",
  close_expanded: "Lukk stor visning",
  graph_accessible: "V\xE6rikoner, temperatur, nedb\xF8r, vind og vindkast",
  hours_available: "{count} timer tilgjengelig",
  color_mode: "Fargemodus",
  mode_auto: "Automatisk",
  mode_light: "Lyst",
  mode_dark: "M\xF8rkt",
  color_mode_help: "Automatisk f\xF8lger temaet i Home Assistant i normalvisning og storvisning.",
  forecast_received: "Prognose mottatt: {time}",
  source_type: "Type v\xE6rkilde",
  source_entity: "Home Assistant-entitet",
  source_direct: "Direkte \u2014 Open-Meteo",
  direct_help: "Henter prognosen direkte for valgt sted. Koordinatene sendes til Open-Meteo fra denne nettleseren. Ingen API-n\xF8kkel; gratis tjeneste for ikke-kommersiell bruk. Oppdateres hvert 30. minutt.",
  direct_location_help: "S\xF8k og velg et sted. I direkte modus bestemmer dette stedet v\xE6rprognosen.",
  direct_location_required: "Velg et sted, eller oppgi gyldig breddegrad og lengdegrad under Avansert.",
  direct_fetch_failed: "Kunne ikke oppdatere fra Open-Meteo. Pr\xF8ver igjen om 5 minutter; eventuell vist prognose er fra siste vellykkede oppdatering.",
  polar_night: "M\xF8rketid",
  midnight_sun: "Midnattssol"
};

// src/locales/de.json
var de_default = {
  tab_config: "Einstellungen",
  tab_appearance: "Darstellung",
  tab_graph: "Diagramm",
  tab_advanced: "Erweitert",
  weather_source: "Wetterquelle",
  select_entity: "Wetterentit\xE4t ausw\xE4hlen",
  source_help: "Verwende die Entit\xE4t deiner Wetterintegration. MET Norway wird empfohlen.",
  location: "Standort",
  location_name: "Ortsname",
  search_location: "Ort suchen",
  location_help: "Erforderlich. Die Ortssuche legt Name, Ortszeit und Sonnenzeiten fest. Sie \xE4ndert weder Wetterquelle noch Prognose. W\xE4hle unter Wetterquelle die passende Wetterentit\xE4t, um den Vorhersageort zu \xE4ndern.",
  searching: "Suche l\xE4uft \u2026",
  choose_location: "Richtigen Ort ausw\xE4hlen",
  unknown_timezone: "unbekannte Zeitzone",
  no_results: "Keine Ergebnisse. Pr\xFCfe den Ortsnamen und suche erneut.",
  automatic_location: "Automatischer Standort",
  dynamic_description: "Animierter Tag-/Nachtwechsel",
  static_description: "Festes Aurora-Design",
  theme: "Design",
  atmosphere: "Atmosph\xE4re",
  atmosphere_help: "Aurora Dynamic ber\xFCcksichtigt Wetter, Jahreszeit, Ortszeit sowie lokale Sonnenaufgangs- und Sonnenuntergangszeiten.",
  hours: "Stunden",
  hour_count: "Anzahl der Stunden",
  show_graph: "Im Diagramm anzeigen",
  wind_direction: "Windrichtung",
  weather_icons: "Wettersymbole",
  graph_help: "Blende Datenreihen, Windrichtung und Wettersymbole ein oder aus. Die Legende folgt den sichtbaren Datenreihen.",
  location_required: "Gib einen Ortsnamen ein, bevor du nach einem Standort suchst.",
  local_time_sun: "Ortszeit und Sonne",
  advanced_help: "Aurora verwendet den unter Einstellungen gew\xE4hlten Standort f\xFCr Ortszeit, Sonnenaufgang, Sonnenuntergang und Tag/Nacht. Mit den folgenden Feldern kannst du den automatischen Standort \xFCberschreiben.",
  active_location: "Aktiver Standort",
  selected_location: "Ausgew\xE4hlter Ort",
  no_location: "Kein Standort gespeichert",
  go_settings: "\xD6ffne Einstellungen und suche nach einem Ortsnamen.",
  manual_location: "Standort manuell festlegen",
  latitude: "Breitengrad",
  longitude: "L\xE4ngengrad",
  timezone: "Zeitzone",
  manual_help: "Normalerweise musst du diese Felder nicht \xE4ndern. Verwende sie nur, wenn der automatische Standort falsch oder nicht verf\xFCgbar ist.",
  editor_title: "Aurora Weather Card \u2013 Einstellungen",
  invalid_entity: "entity muss eine weather.*-Entit\xE4t sein",
  too_few_points: "Zu wenige Temperaturwerte f\xFCr das Diagramm.",
  now: "Jetzt",
  rain_today: "Niederschlag heute",
  sun: "Sonne",
  choose_source: "Wetterquelle ausw\xE4hlen",
  select_entity_help: "W\xE4hle im Karteneditor eine weather.*-Entit\xE4t aus.",
  loading: "St\xFCndliche Vorhersage wird geladen \u2026",
  error: "Fehler:",
  open_expanded: "Gro\xDFe Ansicht \xF6ffnen",
  expanded_forecast: "Erweiterte Wettervorhersage",
  close_expanded: "Gro\xDFe Ansicht schlie\xDFen",
  graph_accessible: "Wettersymbole, Temperatur, Niederschlag, Wind und B\xF6en",
  hours_available: "Verf\xFCgbare Vorhersagestunden: {count}",
  color_mode: "Farbmodus",
  mode_auto: "Automatisch",
  mode_light: "Hell",
  mode_dark: "Dunkel",
  color_mode_help: "Automatisch folgt dem Design von Home Assistant in der normalen und vergr\xF6\xDFerten Ansicht.",
  forecast_received: "Prognose empfangen: {time}",
  source_type: "Art der Wetterquelle",
  source_entity: "Home-Assistant-Entit\xE4t",
  source_direct: "Direkt \u2014 Open-Meteo",
  direct_help: "L\xE4dt die Prognose direkt f\xFCr den gew\xE4hlten Ort. Die Koordinaten werden von diesem Browser an Open-Meteo gesendet. Kein API-Schl\xFCssel; kostenlos f\xFCr nichtkommerzielle Nutzung. Aktualisierung alle 30 Minuten.",
  direct_location_help: "Suche und w\xE4hle einen Ort. Im Direktmodus bestimmt dieser Ort die Wetterprognose.",
  direct_location_required: "W\xE4hle einen Ort oder trage g\xFCltige Koordinaten unter Erweitert ein.",
  direct_fetch_failed: "Open-Meteo konnte nicht aktualisiert werden. Neuer Versuch in 5 Minuten; eine angezeigte Prognose stammt von der letzten erfolgreichen Aktualisierung.",
  polar_night: "Polarnacht",
  midnight_sun: "Mitternachtssonne"
};

// src/locales/fr.json
var fr_default = {
  tab_config: "Param\xE8tres",
  tab_appearance: "Apparence",
  tab_graph: "Graphique",
  tab_advanced: "Avanc\xE9",
  weather_source: "Source m\xE9t\xE9o",
  select_entity: "Choisir une entit\xE9 m\xE9t\xE9o",
  source_help: "Utilisez l\u2019entit\xE9 de votre int\xE9gration m\xE9t\xE9o. Nous recommandons MET Norway.",
  location: "Lieu",
  location_name: "Nom du lieu",
  search_location: "Rechercher un lieu",
  location_help: "Obligatoire. Recherchez un lieu pour d\xE9finir son nom, l\u2019heure locale et les heures de lever et de coucher du soleil. La recherche ne change ni la source m\xE9t\xE9o ni les pr\xE9visions. Pour obtenir les pr\xE9visions d\u2019un autre lieu, choisissez l\u2019entit\xE9 correspondante dans Source m\xE9t\xE9o.",
  searching: "Recherche\u2026",
  choose_location: "Choisissez le bon lieu",
  unknown_timezone: "fuseau horaire inconnu",
  no_results: "Aucun r\xE9sultat. V\xE9rifiez le nom du lieu et r\xE9essayez.",
  automatic_location: "Lieu d\xE9tect\xE9 automatiquement",
  dynamic_description: "Animation jour et nuit",
  static_description: "Apparence Aurora fixe",
  theme: "Th\xE8me",
  atmosphere: "Ambiance",
  atmosphere_help: "Aurora Dynamic tient compte de la m\xE9t\xE9o, de la saison, de l\u2019heure locale et des heures de lever et de coucher du soleil.",
  hours: "Heures",
  hour_count: "Nombre d\u2019heures",
  show_graph: "Afficher dans le graphique",
  wind_direction: "Direction du vent",
  weather_icons: "Ic\xF4nes m\xE9t\xE9o",
  graph_help: "Affichez ou masquez les s\xE9ries, la direction du vent et les ic\xF4nes m\xE9t\xE9o. La l\xE9gende suit les s\xE9ries visibles.",
  location_required: "Saisissez un nom de lieu avant de lancer la recherche.",
  local_time_sun: "Heure locale et soleil",
  advanced_help: "Aurora utilise le lieu choisi dans Param\xE8tres pour l\u2019heure locale, le lever et le coucher du soleil et le cycle jour/nuit. Utilisez les champs ci-dessous pour remplacer le lieu d\xE9tect\xE9.",
  active_location: "Lieu actif",
  selected_location: "Lieu s\xE9lectionn\xE9",
  no_location: "Aucun lieu enregistr\xE9",
  go_settings: "Ouvrez les param\xE8tres et recherchez un lieu.",
  manual_location: "D\xE9finir le lieu manuellement",
  latitude: "Latitude",
  longitude: "Longitude",
  timezone: "Fuseau horaire",
  manual_help: "En g\xE9n\xE9ral, ces champs ne n\xE9cessitent aucune modification. Utilisez-les uniquement si le lieu d\xE9tect\xE9 est incorrect ou indisponible.",
  editor_title: "Param\xE8tres d\u2019Aurora Weather Card",
  invalid_entity: "L\u2019entit\xE9 doit \xEAtre de type weather.*",
  too_few_points: "Pas assez de donn\xE9es de temp\xE9rature pour tracer le graphique.",
  now: "Maintenant",
  rain_today: "Pr\xE9cipitations du jour",
  sun: "Soleil",
  choose_source: "Choisir la source m\xE9t\xE9o",
  select_entity_help: "Choisissez une entit\xE9 weather.* dans l\u2019\xE9diteur de carte.",
  loading: "Chargement des pr\xE9visions horaires\u2026",
  error: "Erreur\xA0:",
  open_expanded: "Agrandir la vue",
  expanded_forecast: "Pr\xE9visions m\xE9t\xE9o d\xE9taill\xE9es",
  close_expanded: "Fermer la vue agrandie",
  graph_accessible: "Ic\xF4nes m\xE9t\xE9o, temp\xE9rature, pr\xE9cipitations, vent et rafales",
  hours_available: "Pr\xE9visions sur {count} h",
  color_mode: "Mode de couleur",
  mode_auto: "Automatique",
  mode_light: "Clair",
  mode_dark: "Sombre",
  color_mode_help: "Le mode automatique suit le th\xE8me de Home Assistant dans les vues normale et agrandie.",
  forecast_received: "Pr\xE9visions re\xE7ues \xE0 {time}",
  source_type: "Type de source m\xE9t\xE9o",
  source_entity: "Entit\xE9 Home Assistant",
  source_direct: "En direct \u2014 Open-Meteo",
  direct_help: "Les pr\xE9visions sont obtenues directement pour le lieu choisi. Ce navigateur envoie ses coordonn\xE9es \xE0 Open-Meteo. Service gratuit pour un usage non commercial, sans cl\xE9 API. Mise \xE0 jour toutes les 30 minutes.",
  direct_location_help: "Recherchez et s\xE9lectionnez un lieu. En mode direct, ce lieu d\xE9termine les pr\xE9visions.",
  direct_location_required: "Choisissez un lieu ou saisissez une latitude et une longitude valides dans l\u2019onglet Avanc\xE9.",
  direct_fetch_failed: "Impossible d\u2019actualiser les donn\xE9es Open-Meteo. Nouvel essai dans 5 minutes. Les pr\xE9visions affich\xE9es datent de la derni\xE8re mise \xE0 jour r\xE9ussie.",
  polar_night: "Nuit polaire",
  midnight_sun: "Soleil de minuit"
};

// src/locales/es.json
var es_default = {
  tab_config: "Ajustes",
  tab_appearance: "Apariencia",
  tab_graph: "Gr\xE1fico",
  tab_advanced: "Avanzado",
  weather_source: "Fuente meteorol\xF3gica",
  select_entity: "Seleccionar entidad meteorol\xF3gica",
  source_help: "Usa la entidad de tu integraci\xF3n meteorol\xF3gica. Recomendamos MET Norway.",
  location: "Ubicaci\xF3n",
  location_name: "Nombre del lugar",
  search_location: "Buscar un lugar",
  location_help: "Obligatorio. Busca un lugar para definir su nombre, la hora local y las horas de salida y puesta del sol. La b\xFAsqueda no cambia la fuente ni la previsi\xF3n. Para cambiar el lugar de la previsi\xF3n, selecciona la entidad correspondiente en Fuente meteorol\xF3gica.",
  searching: "Buscando\u2026",
  choose_location: "Elige el lugar correcto",
  unknown_timezone: "zona horaria desconocida",
  no_results: "Sin resultados. Comprueba el nombre del lugar y vuelve a buscar.",
  automatic_location: "Ubicaci\xF3n autom\xE1tica",
  dynamic_description: "Animaci\xF3n de d\xEDa y noche",
  static_description: "Aspecto fijo de Aurora",
  theme: "Tema",
  atmosphere: "Ambiente",
  atmosphere_help: "Aurora Dynamic tiene en cuenta el tiempo, la estaci\xF3n, la hora local y las horas de salida y puesta del sol.",
  hours: "Horas",
  hour_count: "N\xFAmero de horas",
  show_graph: "Mostrar en el gr\xE1fico",
  wind_direction: "Direcci\xF3n del viento",
  weather_icons: "Iconos del tiempo",
  graph_help: "Muestra u oculta las series, la direcci\xF3n del viento y los iconos del tiempo. La leyenda se adapta a las series visibles.",
  location_required: "Introduce el nombre de un lugar antes de buscar.",
  local_time_sun: "Hora local y sol",
  advanced_help: "Aurora usa la ubicaci\xF3n elegida en Ajustes para la hora local, la salida y puesta del sol y el ciclo de d\xEDa y noche. Usa los campos siguientes para sustituir la ubicaci\xF3n autom\xE1tica.",
  active_location: "Ubicaci\xF3n activa",
  selected_location: "Lugar seleccionado",
  no_location: "No hay ninguna ubicaci\xF3n guardada",
  go_settings: "Ve a Ajustes y busca un lugar.",
  manual_location: "Configurar ubicaci\xF3n manualmente",
  latitude: "Latitud",
  longitude: "Longitud",
  timezone: "Zona horaria",
  manual_help: "Normalmente no es necesario cambiar estos campos. \xDAsalos solo si la ubicaci\xF3n autom\xE1tica es incorrecta o no est\xE1 disponible.",
  editor_title: "Ajustes de Aurora Weather Card",
  invalid_entity: "La entidad debe ser del tipo weather.*",
  too_few_points: "No hay suficientes datos de temperatura para trazar el gr\xE1fico.",
  now: "Ahora",
  rain_today: "Precipitaci\xF3n de hoy",
  sun: "Sol",
  choose_source: "Seleccionar fuente meteorol\xF3gica",
  select_entity_help: "Selecciona una entidad weather.* en el editor de tarjetas.",
  loading: "Cargando la previsi\xF3n por horas\u2026",
  error: "Error:",
  open_expanded: "Ampliar vista",
  expanded_forecast: "Previsi\xF3n meteorol\xF3gica detallada",
  close_expanded: "Cerrar la vista ampliada",
  graph_accessible: "Iconos del tiempo, temperatura, precipitaci\xF3n, viento y rachas",
  hours_available: "Previsi\xF3n de {count} h",
  color_mode: "Modo de color",
  mode_auto: "Autom\xE1tico",
  mode_light: "Claro",
  mode_dark: "Oscuro",
  color_mode_help: "El modo autom\xE1tico sigue el tema de Home Assistant en las vistas normal y ampliada.",
  forecast_received: "Previsi\xF3n recibida a las {time}",
  source_type: "Tipo de fuente meteorol\xF3gica",
  source_entity: "Entidad de Home Assistant",
  source_direct: "Directa \u2014 Open-Meteo",
  direct_help: "Obtiene la previsi\xF3n directamente para el lugar elegido. Este navegador env\xEDa sus coordenadas a Open-Meteo. Servicio gratuito para uso no comercial, sin clave de API. Se actualiza cada 30 minutos.",
  direct_location_help: "Busca y selecciona un lugar. En modo directo, esta ubicaci\xF3n determina la previsi\xF3n.",
  direct_location_required: "Selecciona un lugar o introduce una latitud y una longitud v\xE1lidas en Avanzado.",
  direct_fetch_failed: "No se pudieron actualizar los datos de Open-Meteo. Se volver\xE1 a intentar en 5 minutos. La previsi\xF3n que se muestra corresponde a la \xFAltima actualizaci\xF3n correcta.",
  polar_night: "Noche polar",
  midnight_sun: "Sol de medianoche"
};

// src/locales/nl.json
var nl_default = {
  tab_config: "Instellingen",
  tab_appearance: "Uiterlijk",
  tab_graph: "Grafiek",
  tab_advanced: "Geavanceerd",
  weather_source: "Weerbron",
  select_entity: "Weerentiteit selecteren",
  source_help: "Gebruik de entiteit van je weerintegratie. We raden MET Norway aan.",
  location: "Locatie",
  location_name: "Plaatsnaam",
  search_location: "Een plaats zoeken",
  location_help: "Verplicht. Zoek een plaats om de naam, lokale tijd en tijden van zonsopkomst en zonsondergang in te stellen. De zoekopdracht verandert de weerbron of de voorspelling niet. Kies onder Weerbron de juiste entiteit voor een andere voorspelling.",
  searching: "Zoeken\u2026",
  choose_location: "Kies de juiste plaats",
  unknown_timezone: "onbekende tijdzone",
  no_results: "Geen resultaten. Controleer de plaatsnaam en zoek opnieuw.",
  automatic_location: "Automatische locatie",
  dynamic_description: "Dag- en nachtanimatie",
  static_description: "Vaste Aurora-weergave",
  theme: "Thema",
  atmosphere: "Sfeer",
  atmosphere_help: "Aurora Dynamic gebruikt het weer, het seizoen, de lokale tijd en de tijden van zonsopkomst en zonsondergang.",
  hours: "Uren",
  hour_count: "Aantal uren",
  show_graph: "Tonen in grafiek",
  wind_direction: "Windrichting",
  weather_icons: "Weerpictogrammen",
  graph_help: "Toon of verberg grafiekreeksen, de windrichting en weerpictogrammen. De legenda volgt de zichtbare reeksen.",
  location_required: "Voer een plaatsnaam in voordat je zoekt.",
  local_time_sun: "Lokale tijd en zon",
  advanced_help: "Aurora gebruikt de locatie uit Instellingen voor de lokale tijd, zonsopkomst, zonsondergang en de dag- en nachtcyclus. Met de velden hieronder kun je de automatische locatie vervangen.",
  active_location: "Actieve locatie",
  selected_location: "Geselecteerde plaats",
  no_location: "Geen locatie opgeslagen",
  go_settings: "Ga naar Instellingen en zoek een plaats.",
  manual_location: "Locatie handmatig instellen",
  latitude: "Breedtegraad",
  longitude: "Lengtegraad",
  timezone: "Tijdzone",
  manual_help: "Meestal hoef je deze velden niet te wijzigen. Gebruik ze alleen als de automatische locatie onjuist of niet beschikbaar is.",
  editor_title: "Instellingen van Aurora Weather Card",
  invalid_entity: "De entiteit moet van het type weather.* zijn",
  too_few_points: "Onvoldoende temperatuurgegevens om de grafiek te tekenen.",
  now: "Nu",
  rain_today: "Neerslag vandaag",
  sun: "Zon",
  choose_source: "Weerbron selecteren",
  select_entity_help: "Selecteer een weather.*-entiteit in de kaarteditor.",
  loading: "Uurverwachting laden\u2026",
  error: "Fout:",
  open_expanded: "Weergave vergroten",
  expanded_forecast: "Uitgebreide weersverwachting",
  close_expanded: "Vergrote weergave sluiten",
  graph_accessible: "Weerpictogrammen, temperatuur, neerslag, wind en windstoten",
  hours_available: "Verwachting voor {count} uur",
  color_mode: "Kleurmodus",
  mode_auto: "Automatisch",
  mode_light: "Licht",
  mode_dark: "Donker",
  color_mode_help: "De automatische modus volgt het thema van Home Assistant in de normale en vergrote weergave.",
  forecast_received: "Verwachting ontvangen om {time}",
  source_type: "Type weerbron",
  source_entity: "Home Assistant-entiteit",
  source_direct: "Direct \u2014 Open-Meteo",
  direct_help: "Haalt de verwachting rechtstreeks op voor de gekozen plaats. Deze browser stuurt de co\xF6rdinaten naar Open-Meteo. Gratis voor niet-commercieel gebruik, zonder API-sleutel. Wordt elke 30 minuten bijgewerkt.",
  direct_location_help: "Zoek en selecteer een plaats. In de directe modus bepaalt deze locatie de verwachting.",
  direct_location_required: "Kies een plaats of voer onder Geavanceerd een geldige breedte- en lengtegraad in.",
  direct_fetch_failed: "Bijwerken via Open-Meteo is mislukt. Over 5 minuten volgt een nieuwe poging. De getoonde verwachting komt van de laatste geslaagde update.",
  polar_night: "Poolnacht",
  midnight_sun: "Middernachtzon"
};

// src/localize.js
var translations = { en: en_default, nb: nb_default, de: de_default, fr: fr_default, es: es_default, nl: nl_default };
function translate(hass, key, values = {}) {
  const locale = auroraLocale(hass).toLowerCase();
  const base = locale.split("-")[0];
  const language = base === "no" ? "nb" : base;
  const dictionary = Object.hasOwn(translations, locale) ? translations[locale] : Object.hasOwn(translations, language) ? translations[language] : en_default;
  const value = Object.hasOwn(dictionary, key) ? dictionary[key] : Object.hasOwn(en_default, key) ? en_default[key] : key;
  return value.replace(/\{([a-zA-Z_]+)\}/g, (match, name) => Object.hasOwn(values, name) ? String(values[name]) : match);
}
function textDirection(hass) {
  const language = auroraLocale(hass);
  const metadata = hass?.translationMetadata?.translations;
  const entry = metadata?.[language] || metadata?.[language.split("-")[0]];
  if (typeof entry?.isRTL === "boolean") return entry.isRTL ? "rtl" : "ltr";
  return /^(ar|fa|he|ur|ps|sd|yi)(-|$)/i.test(language) ? "rtl" : "ltr";
}
var WEATHER_LABELS = {
  temperature: ["temperature", "Temperature", "Temperatur"],
  precipitation: ["precipitation", "Precipitation", "Nedb\xF8r"],
  wind: ["wind_speed", "Wind speed", "Vind"],
  gust: ["wind_gust_speed", "Wind gust speed", "Vindkast"],
  humidity: ["humidity", "Humidity", "Luftfuktighet"],
  pressure: ["air_pressure", "Air pressure", "Lufttrykk"]
};
function auroraLocale(hass) {
  const requested = hass?.language || hass?.locale?.language || "en";
  try {
    return Intl.getCanonicalLocales(String(requested).replaceAll("_", "-"))[0] || "en";
  } catch {
    return "en";
  }
}
function haTranslation(hass, key) {
  if (typeof hass?.localize !== "function") return void 0;
  const value = hass.localize(key);
  return typeof value === "string" && value.trim() && value !== key ? value : void 0;
}
var weatherFallbacks = {
  fr: { temperature: "Temp\xE9rature", precipitation: "Pr\xE9cipitations", wind: "Vent", gust: "Rafales", humidity: "Humidit\xE9", pressure: "Pression" },
  es: { temperature: "Temperatura", precipitation: "Precipitaci\xF3n", wind: "Viento", gust: "Rachas", humidity: "Humedad", pressure: "Presi\xF3n" },
  nl: { temperature: "Temperatuur", precipitation: "Neerslag", wind: "Wind", gust: "Windstoten", humidity: "Luchtvochtigheid", pressure: "Luchtdruk" }
};
function weatherLabel(hass, key) {
  const entry = WEATHER_LABELS[key];
  if (!entry) return key;
  const [attribute, english, norwegian] = entry;
  const translated = haTranslation(hass, "ui.card.weather.attributes." + attribute);
  if (translated) return translated;
  const base = auroraLocale(hass).split("-")[0];
  return weatherFallbacks[base]?.[key] ?? (["nb", "no"].includes(base) ? norwegian : english);
}
function cardinalDirection(hass, bearing) {
  if (!Number.isFinite(bearing)) return "\u2013";
  const index = Math.round((bearing % 360 + 360) % 360 / 45) % 8;
  const direction = ["n", "ne", "e", "se", "s", "sw", "w", "nw"][index];
  const translated = haTranslation(hass, "ui.card.weather.cardinal_direction." + direction);
  if (translated) return translated;
  const base = auroraLocale(hass).split("-")[0];
  if (base === "fr" || base === "es") return ["N", "NE", "E", "SE", "S", "SO", "O", "NO"][index];
  if (base === "nl") return ["N", "NO", "O", "ZO", "Z", "ZW", "W", "NW"][index];
  return ["nb", "no"].includes(base) ? ["N", "N\xD8", "\xD8", "S\xD8", "S", "SV", "V", "NV"][index] : direction.toUpperCase();
}

// src/aurora-weather-card.js
function smoothPath(points) {
  if (points.length < 2) return "";
  let d3 = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i5 = 0; i5 < points.length - 1; i5 += 1) {
    const p0 = points[i5 - 1] || points[i5];
    const p1 = points[i5];
    const p22 = points[i5 + 1];
    const p3 = points[i5 + 2] || p22;
    const c1x = p1.x + (p22.x - p0.x) / 6;
    const c1y = p1.y + (p22.y - p0.y) / 6;
    const c2x = p22.x - (p3.x - p1.x) / 6;
    const c2y = p22.y - (p3.y - p1.y) / 6;
    d3 += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p22.x.toFixed(2)} ${p22.y.toFixed(2)}`;
  }
  return d3;
}
function weatherIconSvg(condition) {
  const c4 = String(condition || "cloudy").toLowerCase();
  const cloud = (x2 = 7, y3 = 10, dark = false) => w`
    <g transform="translate(${x2} ${y3})">
      <path
        d="M8 19h28c6 0 10-3.6 10-8.2C46 6.4 42.4 3 37.7 3c-1.6 0-3.2.4-4.5 1.2C30.8.9 27 .1 23.8 1.1c-4.3 1.3-7.1 5-7.2 9.1C11 9.4 6 12.7 6 16.2 6 17.3 6.8 18.4 8 19z"
        fill="${dark ? "#a8bac7" : "#dce8f1"}"
        stroke="#f8fcff"
        stroke-opacity=".65"
        stroke-width=".8">
      </path>
      <path d="M11 15.7h29" stroke="#ffffff" stroke-opacity=".34" stroke-width="1.2" stroke-linecap="round"></path>
      <ellipse cx="25" cy="7" rx="10" ry="3.5" fill="#ffffff" fill-opacity=".16"></ellipse>
    </g>
  `;
  const sun = (x2 = 19, y3 = 7) => w`
    <g transform="translate(${x2} ${y3})">
      <g stroke="#ffd84a" stroke-width="2" stroke-linecap="round">
        <path d="M10 0v4M10 20v4M0 10h4M20 10h4M3 3l3 3M17 17l3 3M17 3l-3 3M3 17l3-3"></path>
      </g>
      <circle cx="10" cy="10" r="6.6" fill="#ffc928" stroke="#fff1a3" stroke-width=".8"></circle>
      <ellipse cx="8" cy="7.2" rx="2.4" ry="1.5" fill="#ffffff" fill-opacity=".55"></ellipse>
    </g>
  `;
  const moon = () => w`
    <g transform="translate(11 5)">
      <path
        d="M18 3c-6 2-9 8-7 14 2 6 8 9 14 7-3 5-10 7-16 4C2 25-1 17 2 10 5 4 12 1 18 3z"
        fill="#c9c8ff"
        stroke="#f7f4ff"
        stroke-width=".9">
      </path>
      <ellipse cx="9" cy="8" rx="3" ry="1.5" fill="#ffffff" fill-opacity=".28"></ellipse>
      <circle cx="24" cy="5" r="1.4" fill="#ffffff"></circle>
      <circle cx="29" cy="10" r=".9" fill="#dce6ff"></circle>
    </g>
  `;
  const rain = (heavy = false) => w`
    <g stroke="#35b8ff" stroke-width="${heavy ? 3 : 2.4}" stroke-linecap="round">
      <path d="M22 36l-3 7M33 36l-3 7M44 36l-3 7"></path>
      ${heavy ? w`<path d="M53 35l-3 8M12 35l-3 8"></path>` : A}
    </g>
  `;
  const snow = () => w`
    <g fill="#f7fcff" stroke="#84d5ff" stroke-width=".8">
      <circle cx="21" cy="40" r="2.3"></circle>
      <circle cx="33" cy="42" r="2.3"></circle>
      <circle cx="45" cy="39" r="2.3"></circle>
    </g>
  `;
  const fog = () => w`
    ${cloud(7, 5)}
    <g stroke="#c7d8e3" stroke-width="2.4" stroke-linecap="round" opacity=".94">
      <path d="M12 34h39"></path>
      <path d="M17 40h34"></path>
      <path d="M10 46h31"></path>
    </g>
  `;
  const lightning = () => w`
    <path
      d="M35 30h9l-6 9h6L31 48l4-11h-6z"
      fill="#ffd400"
      stroke="#fff2a3"
      stroke-width=".9"
      stroke-linejoin="round">
    </path>
  `;
  const hail = () => w`
    <g fill="#dff6ff" stroke="#75cfff" stroke-width=".9">
      <circle cx="20" cy="40" r="2.7"></circle>
      <circle cx="33" cy="43" r="2.7"></circle>
      <circle cx="46" cy="39" r="2.7"></circle>
    </g>
  `;
  const wind = () => w`
    <g fill="none" stroke="#c9e7f4" stroke-width="2.5" stroke-linecap="round">
      <path d="M8 17h31c7 0 7-8 1-8-4 0-5 3-5 4"></path>
      <path d="M5 27h40c8 0 8 9 1 9-4 0-6-3-6-5"></path>
      <path d="M13 37h20"></path>
    </g>
  `;
  switch (c4) {
    case "sunny":
      return sun();
    case "clear-night":
      return moon();
    case "partlycloudy":
      return w`${sun(4, 2)}${cloud(10, 14)}`;
    case "cloudy":
      return cloud();
    case "fog":
      return fog();
    case "rainy":
      return w`${cloud(7, 3, true)}${rain(false)}`;
    case "pouring":
      return w`${cloud(7, 3, true)}${rain(true)}`;
    case "lightning":
      return w`${cloud(7, 3, true)}${lightning()}`;
    case "lightning-rainy":
      return w`${cloud(7, 1, true)}${rain(false)}${lightning()}`;
    case "hail":
      return w`${cloud(7, 2, true)}${hail()}`;
    case "snowy":
      return w`${cloud(7, 1)}${snow()}`;
    case "snowy-rainy":
      return w`${cloud(7, 0, true)}${rain(false)}${snow()}`;
    case "windy":
    case "windy-variant":
      return wind();
    case "exceptional":
      return w`
      ${cloud(7, 7, true)}
      <text x="50" y="16" font-size="15" font-weight="800" fill="#ffd84a">!</text>
    `;
    default:
      console.warn(`[Aurora Weather Card] Unknown weather condition: ${c4}`);
      return cloud();
  }
}
var directForecastCache = /* @__PURE__ */ new Map();
function directCoordinates(config) {
  const valid = (value) => value !== "" && value != null && Number.isFinite(Number(value));
  if (!valid(config?.latitude) || !valid(config?.longitude)) return null;
  const latitude = Number(config.latitude), longitude = Number(config.longitude);
  if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return null;
  return { latitude, longitude };
}
function openMeteoCondition(code, isDay = 1) {
  if (code === 0) return isDay === 0 ? "clear-night" : "sunny";
  if (code === 1 || code === 2) return "partlycloudy";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "snowy";
  if (code >= 95) return "lightning-rainy";
  if ([65, 67, 82].includes(code)) return "pouring";
  if ([51, 53, 55, 56, 57, 61, 63, 66, 80, 81].includes(code)) return "rainy";
  return "cloudy";
}
function parseDirectForecast(payload) {
  const h3 = payload?.hourly;
  if (!Array.isArray(h3?.time)) throw new Error("Invalid hourly forecast");
  const number = (key, i5) => typeof h3[key]?.[i5] === "number" && Number.isFinite(h3[key][i5]) ? h3[key][i5] : null;
  const forecast = h3.time.map((time, i5) => ({
    datetime: typeof time === "number" ? new Date(time * 1e3).toISOString() : null,
    temperature: number("temperature_2m", i5),
    precipitation: number("precipitation", i5),
    wind_speed: number("wind_speed_10m", i5),
    wind_gust_speed: number("wind_gusts_10m", i5),
    wind_bearing: number("wind_direction_10m", i5),
    humidity: number("relative_humidity_2m", i5),
    pressure: number("pressure_msl", i5),
    condition: openMeteoCondition(number("weather_code", i5), number("is_day", i5))
  })).filter((p3) => p3.datetime && p3.temperature !== null);
  if (forecast.length < 2) throw new Error("Empty hourly forecast");
  return forecast;
}
async function fetchDirectForecast(coords) {
  const key = coords.latitude + "," + coords.longitude;
  const cached = directForecastCache.get(key);
  if (cached && cached.expires > Date.now()) return cached.promise;
  const entry = { expires: Date.now() + 30 * 60 * 1e3 };
  entry.promise = (async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15e3);
    try {
      const params = new URLSearchParams({
        latitude: String(coords.latitude),
        longitude: String(coords.longitude),
        hourly: "temperature_2m,precipitation,wind_speed_10m,wind_gusts_10m,wind_direction_10m,weather_code,relative_humidity_2m,pressure_msl,is_day",
        wind_speed_unit: "ms",
        temperature_unit: "celsius",
        precipitation_unit: "mm",
        timeformat: "unixtime",
        timezone: "auto",
        forecast_days: "3"
      });
      const response = await fetch("https://api.open-meteo.com/v1/forecast?" + params, { signal: controller.signal, credentials: "omit", referrerPolicy: "no-referrer" });
      if (!response.ok) throw new Error("Open-Meteo HTTP " + response.status);
      const payload = await response.json();
      return { forecast: parseDirectForecast(payload), receivedAt: /* @__PURE__ */ new Date(), timeZone: payload.timezone };
    } catch (error) {
      entry.expires = Date.now() + 5 * 60 * 1e3;
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  })();
  directForecastCache.set(key, entry);
  if (directForecastCache.size > 32) directForecastCache.delete(directForecastCache.keys().next().value);
  return entry.promise;
}
function windToMs(value, unit) {
  if (value == null || value === "" || typeof value === "boolean") return NaN;
  const v2 = Number(value);
  if (!Number.isFinite(v2)) return NaN;
  const u3 = String(unit || "m/s").trim().toLowerCase();
  if (u3 === "m/s" || u3 === "mps" || u3 === "ms") return v2;
  if (u3 === "km/h" || u3 === "kmh" || u3 === "kph") return v2 / 3.6;
  if (u3 === "mph") return v2 * 0.44704;
  if (u3 === "kn" || u3 === "kt" || u3 === "kts" || u3 === "knot" || u3 === "knots") return v2 * 0.514444;
  if (u3 === "ft/s" || u3 === "fps") return v2 * 0.3048;
  if (u3 === "beaufort" || u3 === "bft") {
    const b3 = Math.max(0, Math.min(12, Math.round(v2)));
    const ranges = [
      [0, 0.2],
      [0.3, 1.5],
      [1.6, 3.3],
      [3.4, 5.4],
      [5.5, 7.9],
      [8, 10.7],
      [10.8, 13.8],
      [13.9, 17.1],
      [17.2, 20.7],
      [20.8, 24.4],
      [24.5, 28.4],
      [28.5, 32.6],
      [32.7, 36.9]
    ];
    return (ranges[b3][0] + ranges[b3][1]) / 2;
  }
  console.warn(`[Aurora Weather Card] Unknown wind speed unit "${unit}"; assuming m/s.`);
  return v2;
}
function aboveHorizon(ms, lat, lon) {
  const rad = Math.PI / 180;
  const days = ms / 864e5 - 10957.5;
  const anomaly = (357.529 + 0.98560028 * days) * rad;
  const longitude = (280.459 + 0.98564736 * days + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * rad;
  const tilt = (23.439 - 36e-8 * days) * rad;
  const ra = Math.atan2(Math.cos(tilt) * Math.sin(longitude), Math.cos(longitude));
  const dec = Math.asin(Math.sin(tilt) * Math.sin(longitude));
  const angle = (280.46061837 + 360.98564736629 * days + lon) * rad - ra;
  return Math.sin(lat * rad) * Math.sin(dec) + Math.cos(lat * rad) * Math.cos(dec) * Math.cos(angle) >= Math.sin(-0.833 * rad);
}
function formatInTimeZone(date, timeZone, locale = "en") {
  if (!(date instanceof Date) || !Number.isFinite(date.getTime())) return "\u2013";
  try {
    return new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: timeZone || void 0 }).format(date);
  } catch (_2) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
}
function hourInTimeZone(date, timeZone) {
  try {
    const v2 = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: timeZone || void 0 }).formatToParts(date).find((p3) => p3.type === "hour")?.value;
    const n4 = Number(v2);
    return Number.isFinite(n4) ? n4 % 24 : date.getHours();
  } catch (_2) {
    return date.getHours();
  }
}
var AuroraWeatherCardEditor = class extends i4 {
  _t(key, values) {
    return translate(this.hass, key, values);
  }
  constructor() {
    super();
    this.config = {};
    this.activeTab = "config";
    this.diagnostic = null;
    this.geocodingDiagnostic = null;
    this._geocodeDebounceTimer = void 0;
  }
  setConfig(config) {
    this.config = { ...config };
  }
  _emitConfig(config) {
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config },
      bubbles: true,
      composed: true
    }));
  }
  _setValue(key, value) {
    this._emitConfig({ ...this.config, [key]: value });
  }
  _renderTabs() {
    const tabs = [
      ["config", this._t("tab_config")],
      ["appearance", this._t("tab_appearance")],
      ["graph", this._t("tab_graph")],
      ["advanced", this._t("tab_advanced")]
    ];
    return b2`
      <div class="editor-tabs">
        ${tabs.map(([id, label]) => b2`
          <button
            type="button"
            class="editor-tab ${this.activeTab === id ? "active" : ""}"
            @click=${() => {
      this.activeTab = id;
    }}
          >${label}</button>
        `)}
      </div>
    `;
  }
  _renderConfigTab() {
    const entities = Object.values(this.hass?.states || {}).filter((state) => state.entity_id?.startsWith("weather.")).sort((a3, b3) => {
      const an = a3.attributes?.friendly_name || a3.entity_id;
      const bn = b3.attributes?.friendly_name || b3.entity_id;
      return an.localeCompare(bn, auroraLocale(this.hass));
    });
    return b2`
      <section class="editor-section">
        <h3>${this._t("weather_source")}</h3>
        <label>${this._t("source_type")}
        <select class="editor-input" .value=${this.config?.weather_source || "entity"} @change=${(event) => this._setValue("weather_source", event.target.value)}>
          <option value="entity" ?selected=${this.config?.weather_source !== "open_meteo"}>${this._t("source_entity")}</option>
          <option value="open_meteo" ?selected=${this.config?.weather_source === "open_meteo"}>${this._t("source_direct")}</option>
        </select></label>
        ${this.config?.weather_source === "open_meteo" ? b2`<div class="helper">${this._t("direct_help")}</div>` : b2`
        <label class="field-label">${this._t("select_entity")}</label>
        <select
          class="editor-input"
          .value=${this.config?.entity || ""}
          @change=${(event) => this._setValue("entity", event.target.value)}
        >
          <option value="">${this._t("select_entity")}</option>
          ${entities.map((state) => b2`
            <option
              value=${state.entity_id}
              ?selected=${state.entity_id === this.config?.entity}
            >${state.attributes?.friendly_name || state.entity_id}</option>
          `)}
        </select>
        <div class="helper">${this._t("source_help")}</div>`}
      </section>

      <section class="editor-section">
        <h3>${this._t("location")}</h3>
        <label class="field-label">${this._t("location_name")} *</label>
        <div class="location-search-row">
          <input
            class="editor-input"
            type="text"
            .value=${this.config?.location_name || ""}
            @input=${this._onLocationNameInput}
          />
          <button
            class="location-search-button"
            type="button"
            title="${this._t("search_location")}"
            aria-label="${this._t("search_location")}"
            @click=${this._runGeocodingDiagnostic}
          >⌕</button>
        </div>
        <div class="helper">${this.config?.weather_source === "open_meteo" ? this._t("direct_location_help") : this._t("location_help")}</div>

        ${this.geocodingDiagnostic?.loading ? b2`
          <div class="location-search-status">${this._t("searching")}</div>
        ` : this.geocodingDiagnostic?.errorKey || this.geocodingDiagnostic?.error ? b2`
          <div class="location-search-status error">${this.geocodingDiagnostic.errorKey ? this._t(this.geocodingDiagnostic.errorKey) : this.geocodingDiagnostic.error}</div>
        ` : this.geocodingDiagnostic?.count > 1 ? b2`
          <div class="location-picker">
            <div class="location-picker-title">${this._t("choose_location")}</div>
            ${(this.geocodingDiagnostic.results || []).map((r4) => b2`
              <button type="button" @click=${() => this._selectGeocodingResult(r4)}>
                <b>${[r4.name, r4.admin1, r4.country].filter(Boolean).join(", ")}</b>
                <small>${r4.latitude}, ${r4.longitude} · ${r4.timezone || this._t("unknown_timezone")}</small>
              </button>
            `)}
          </div>
        ` : this.geocodingDiagnostic && this.geocodingDiagnostic.count === 0 ? b2`
          <div class="location-search-status error">${this._t("no_results")}</div>
        ` : A}
        ${this.config?.geocoded_location ? b2`
          <div class="resolved-location">
            <b>${this._t("automatic_location")}</b>
            <span>${this.config.geocoded_location}</span>
            <small>${this.config.latitude}, ${this.config.longitude} · ${this.config.time_zone || this._t("unknown_timezone")}</small>
          </div>
        ` : A}
      </section>
    `;
  }
  _renderAppearanceTab() {
    const theme = this.config?.theme || "aurora_dynamic";
    const themes = [
      ["aurora_dynamic", "Aurora Dynamic", this._t("dynamic_description")],
      ["aurora_static", "Aurora Static", this._t("static_description")]
    ];
    return b2`
      <section class="editor-section">
        <h3>${this._t("color_mode")}</h3>
        <div class="segmented" role="group" aria-label="${this._t("color_mode")}">
          ${["auto", "light", "dark"].map((mode) => b2`
            <button type="button" class="${(this.config?.color_mode || "auto") === mode ? "active" : ""}"
              aria-pressed="${(this.config?.color_mode || "auto") === mode}"
              @click=${() => this._setValue("color_mode", mode)}>${{ auto: this._t("mode_auto"), light: this._t("mode_light"), dark: this._t("mode_dark") }[mode]}</button>`)}
        </div>
        <div class="editor-info">${this._t("color_mode_help")}</div>
        <h3>${this._t("theme")}</h3>
        <div class="theme-grid">
          ${themes.map(([value, title, subtitle]) => b2`
            <button
              type="button"
              class="theme-card ${theme === value ? "selected" : ""}"
              @click=${() => this._setValue("theme", value)}
            >
              <span class="theme-orb"></span>
              <span class="theme-copy">
                <b>${title}</b>
                <small>${subtitle}</small>
              </span>
            </button>
          `)}
        </div>
      </section>

      <section class="editor-section">
        <h3>${this._t("atmosphere")}</h3>
        <div class="editor-info">
          ${this._t("atmosphere_help")}
        </div>
      </section>
    `;
  }
  _renderGraphTab() {
    const hours = Number(this.config?.hours) || 48;
    return b2`
      <section class="editor-section">
        <h3>${this._t("hours")}</h3>
        <label class="field-label">${this._t("hour_count")}</label>
        <div class="segmented">
          ${[24, 48].map((value) => b2`
            <button
              type="button"
              class="${hours === value ? "active" : ""}"
              @click=${() => this._setValue("hours", value)}
            >${value}</button>
          `)}
        </div>
      </section>

      <section class="editor-section">
        <h3>${this._t("show_graph")}</h3>
        ${[
      ["show_temperature", weatherLabel(this.hass, "temperature")],
      ["show_precipitation", weatherLabel(this.hass, "precipitation")],
      ["show_wind", weatherLabel(this.hass, "wind")],
      ["show_wind_gust", weatherLabel(this.hass, "gust")],
      ["show_wind_direction", this._t("wind_direction")],
      ["show_weather_icons", this._t("weather_icons")]
    ].map(([key, label]) => b2`
          <label class="graph-toggle">
            <span>${label}</span>
            <input type="checkbox" role="switch"
              .checked=${this.config?.[key] !== false}
              @change=${(event) => this._setValue(key, event.target.checked)} />
          </label>
        `)}
        <div class="editor-info">
          ${this._t("graph_help")}
        </div>
      </section>
    `;
  }
  async _runLocationDiagnostic() {
    const entityId = this.config?.entity;
    const state = this.hass?.states?.[entityId];
    const attrs = state?.attributes || {};
    const result = {
      entity: entityId || "\u2013",
      platform: "unknown",
      configEntry: "not exposed",
      latitude: attrs.latitude ?? attrs.lat ?? attrs.location?.latitude ?? attrs.location?.lat ?? "not exposed",
      longitude: attrs.longitude ?? attrs.lon ?? attrs.lng ?? attrs.location?.longitude ?? attrs.location?.lon ?? attrs.location?.lng ?? "not exposed",
      timeZone: attrs.time_zone ?? attrs.timezone ?? attrs.location?.time_zone ?? attrs.location?.timezone ?? "not exposed",
      source: "weather state attributes"
    };
    try {
      if (entityId && this.hass?.callWS) {
        const registry = await this.hass.callWS({ type: "config/entity_registry/get", entity_id: entityId });
        if (registry) {
          result.platform = registry.platform || registry.integration || "unknown";
          result.configEntry = registry.config_entry_id || "not exposed";
          result.deviceId = registry.device_id || "\u2013";
          result.areaId = registry.area_id || "\u2013";
          result.source = "entity registry + weather state attributes";
          if (registry.config_entry_id) {
            try {
              const response = await this.hass.callWS({
                type: "config_entries/get_single",
                entry_id: registry.config_entry_id
              });
              const entry = response?.config_entry || response || {};
              result.entryDomain = entry.domain || "not exposed";
              result.entryTitle = entry.title || "not exposed";
              result.entryState = entry.state || "not exposed";
              result.entrySource = entry.source || "not exposed";
              result.entryHasData = Object.prototype.hasOwnProperty.call(entry, "data") ? "YES" : "NO";
              result.entryHasOptions = Object.prototype.hasOwnProperty.call(entry, "options") ? "YES" : "NO";
              const entryData = entry.data || {};
              const entryOptions = entry.options || {};
              const pick = (...values) => values.find((v2) => v2 !== void 0 && v2 !== null && v2 !== "");
              result.entryLatitude = pick(
                entryData.latitude,
                entryData.lat,
                entryOptions.latitude,
                entryOptions.lat
              ) ?? "not exposed";
              result.entryLongitude = pick(
                entryData.longitude,
                entryData.lon,
                entryData.lng,
                entryOptions.longitude,
                entryOptions.lon,
                entryOptions.lng
              ) ?? "not exposed";
              result.entryTimeZone = pick(
                entryData.time_zone,
                entryData.timezone,
                entryOptions.time_zone,
                entryOptions.timezone
              ) ?? "not exposed";
            } catch (error) {
              result.configEntryError = error?.message || String(error);
            }
          }
        }
      }
    } catch (error) {
      result.registryError = error?.message || String(error);
    }
    this.diagnostic = result;
  }
  _cleanPlaceName(value) {
    let name = String(value || "").trim();
    const lower = name.toLocaleLowerCase("nb-NO");
    if (lower.startsWith("v\xE6rvarsel ")) {
      name = name.slice("V\xE6rvarsel ".length).trim();
    } else if (lower.startsWith("v\xE6rvasel ")) {
      name = name.slice("V\xE6rvasel ".length).trim();
    } else if (lower.startsWith("v\xE6r ")) {
      name = name.slice("V\xE6r ".length).trim();
    }
    const words = name.split(/\s+/).filter(Boolean);
    if (words.length >= 2 && words.length % 2 === 0) {
      const half = words.length / 2;
      const a3 = words.slice(0, half).join(" ");
      const b3 = words.slice(half).join(" ");
      if (a3.localeCompare(b3, void 0, { sensitivity: "accent" }) === 0) name = a3;
    }
    return name;
  }
  _onLocationNameInput(event) {
    const value = event.target.value;
    this._setValue("location_name", value);
    if (this._geocodeDebounceTimer) clearTimeout(this._geocodeDebounceTimer);
    this.geocodingDiagnostic = null;
    const place = String(value || "").trim();
    if (place.length < 3) {
      this.requestUpdate();
      return;
    }
    this._geocodeDebounceTimer = window.setTimeout(() => {
      this._runGeocodingDiagnostic();
    }, 650);
  }
  async _runGeocodingDiagnostic() {
    const place = String(this.config?.location_name || "").trim();
    if (!place) {
      this.geocodingDiagnostic = {
        errorKey: "location_required"
      };
      this.requestUpdate();
      return;
    }
    this.geocodingDiagnostic = { loading: true, query: place };
    this.requestUpdate();
    try {
      const url = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(place) + "&count=10&language=en&format=json";
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const payload = await response.json();
      const results = Array.isArray(payload?.results) ? payload.results : [];
      const mappedResults = results.map((r4) => ({
        name: r4.name,
        admin1: r4.admin1 || "",
        country: r4.country || "",
        countryCode: r4.country_code || "",
        latitude: r4.latitude,
        longitude: r4.longitude,
        elevation: r4.elevation,
        timezone: r4.timezone || "",
        population: r4.population
      }));
      this.geocodingDiagnostic = {
        query: place,
        count: mappedResults.length,
        results: mappedResults
      };
      if (mappedResults.length === 1) {
        this._selectGeocodingResult(mappedResults[0]);
      }
    } catch (error) {
      this.geocodingDiagnostic = {
        query: place,
        error: error?.message || String(error)
      };
    }
    this.requestUpdate();
  }
  _selectGeocodingResult(result) {
    if (!result) return;
    const locationLabel = [result.name, result.admin1, result.country].filter(Boolean).join(", ");
    const config = {
      ...this.config,
      location_name: result.name || this.config?.location_name,
      latitude: Number(result.latitude),
      longitude: Number(result.longitude),
      time_zone: result.timezone || this.config?.time_zone,
      geocoded_location: locationLabel
    };
    this._emitConfig(config);
    this.geocodingDiagnostic = {
      ...this.geocodingDiagnostic || {},
      selected: {
        name: result.name,
        admin1: result.admin1,
        country: result.country,
        latitude: result.latitude,
        longitude: result.longitude,
        timezone: result.timezone
      }
    };
  }
  _renderAdvancedTab() {
    const hasLocation = Number.isFinite(Number(this.config?.latitude)) && Number.isFinite(Number(this.config?.longitude));
    return b2`
      <section class="editor-section">
        <h3>${this._t("local_time_sun")}</h3>

        <div class="editor-info advanced-info">
          ${this._t("advanced_help")}
        </div>

        ${hasLocation ? b2`
          <div class="advanced-status">
            <b>${this._t("active_location")}</b>
            <span>${this.config?.geocoded_location || this.config?.location_name || this._t("selected_location")}</span>
            <small>
              ${this.config?.latitude}, ${this.config?.longitude}
              ${this.config?.time_zone ? ` \xB7 ${this.config.time_zone}` : ""}
            </small>
          </div>
        ` : b2`
          <div class="advanced-status muted">
            <b>${this._t("no_location")}</b>
            <span>${this._t("go_settings")}</span>
          </div>
        `}

        <div class="advanced-divider"></div>

        <h3>${this._t("manual_location")}</h3>

        <label class="field-label">${this._t("latitude")}</label>
        <input
          class="editor-input"
          type="number"
          step="0.0001"
          .value=${this.config?.latitude ?? ""}
          @change=${(event) => this._setValue(
      "latitude",
      event.target.value === "" ? void 0 : Number(event.target.value)
    )}
        />

        <label class="field-label field-gap">${this._t("longitude")}</label>
        <input
          class="editor-input"
          type="number"
          step="0.0001"
          .value=${this.config?.longitude ?? ""}
          @change=${(event) => this._setValue(
      "longitude",
      event.target.value === "" ? void 0 : Number(event.target.value)
    )}
        />

        <label class="field-label field-gap">${this._t("timezone")}</label>
        <input
          class="editor-input"
          type="text"
          placeholder="Europe/Oslo"
          .value=${this.config?.time_zone || ""}
          @change=${(event) => this._setValue("time_zone", event.target.value)}
        />

        <div class="helper">
          ${this._t("manual_help")}
        </div>
      </section>
    `;
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._geocodeDebounceTimer) clearTimeout(this._geocodeDebounceTimer);
    this._geocodeDebounceTimer = void 0;
  }
  render() {
    return b2`
      <div class="editor-shell" lang="${auroraLocale(this.hass)}" dir="${textDirection(this.hass)}">
        <div class="editor-header">
          <span class="editor-logo">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <defs>
                <radialGradient id="ebg" cx="58%" cy="34%" r="72%">
                  <stop offset="0" stop-color="#0c7896"/>
                  <stop offset=".5" stop-color="#063a62"/>
                  <stop offset="1" stop-color="#07102a"/>
                </radialGradient>
                <linearGradient id="era" x1="10%" y1="90%" x2="80%" y2="10%">
                  <stop offset="0" stop-color="#5838ff"/>
                  <stop offset=".3" stop-color="#1aa8ff"/>
                  <stop offset=".58" stop-color="#39f0d0"/>
                  <stop offset="1" stop-color="#87ffd6"/>
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="44" fill="url(#ebg)" stroke="#18bfe9" stroke-width="1.4"/>
              <path d="M18 72C31 58 29 40 42 24C36 45 48 53 52 66C58 51 69 42 79 23C76 46 83 59 70 76C58 90 34 91 18 72Z" fill="url(#era)" opacity=".92"/>
            </svg>
          </span>
          <div>
            <div class="editor-title">${this._t("editor_title")}</div>
            <div class="editor-version">v1.4.3</div>
          </div>
        </div>

        ${this._renderTabs()}

        <div class="editor-body">
          ${this.activeTab === "config" ? this._renderConfigTab() : A}
          ${this.activeTab === "appearance" ? this._renderAppearanceTab() : A}
          ${this.activeTab === "graph" ? this._renderGraphTab() : A}
          ${this.activeTab === "advanced" ? this._renderAdvancedTab() : A}
        </div>
      </div>
    `;
  }
};
__publicField(AuroraWeatherCardEditor, "properties", {
  hass: { attribute: false },
  config: { state: true },
  activeTab: { state: true },
  diagnostic: { state: true },
  geocodingDiagnostic: { state: true }
});
__publicField(AuroraWeatherCardEditor, "styles", i`
    .graph-toggle { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:12px 0; cursor:pointer; }
    .graph-toggle input { width:38px; height:22px; margin:0; accent-color:var(--primary-color, #2aa8ff); cursor:pointer; }

    :host {
      display: block;
      color: #eef7ff;
    }

    .editor-shell {
      overflow: hidden;
      border-radius: 16px;
      border: 1px solid rgba(49, 175, 241, .34);
      background:
        radial-gradient(100% 70% at 100% 0%, rgba(20, 91, 142, .15), transparent 56%),
        linear-gradient(180deg, #091725, #07111d);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.04),
        0 14px 34px rgba(0,0,0,.26);
    }

    .editor-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 16px 11px;
    }

    .editor-logo {
      width: 32px;
      height: 32px;
      flex: 0 0 32px;
      filter: drop-shadow(0 0 8px rgba(45, 216, 255, .42));
    }

    .editor-logo svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .editor-title {
      font-size: 14px;
      font-weight: 780;
      line-height: 1.15;
    }

    .editor-version {
      margin-top: 2px;
      color: #49daf6;
      font-size: 10px;
      font-weight: 700;
    }

    .editor-tabs {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      border-top: 1px solid rgba(255,255,255,.035);
      border-bottom: 1px solid rgba(255,255,255,.08);
    }

    .editor-tab {
      appearance: none;
      border: 0;
      border-bottom: 2px solid transparent;
      padding: 11px 3px 10px;
      background: transparent;
      color: #9babb9;
      font-size: 9.5px;
      font-weight: 800;
      cursor: pointer;
    }

    .editor-tab { overflow-wrap: anywhere; min-width: 0; }

    .editor-tab.active {
      color: #36dbff;
      border-bottom-color: #1acfff;
      background: rgba(27, 196, 255, .035);
    }

    .editor-body {
      min-height: 285px;
      padding: 14px 15px 18px;
    }

    .editor-section + .editor-section {
      margin-top: 19px;
    }

    h3 {
      margin: 0 0 10px;
      color: #2ddcff;
      font-size: 10.5px;
      font-weight: 850;
      letter-spacing: .055em;
    }

    .field-label {
      display: block;
      margin-bottom: 6px;
      color: #dbe7f0;
      font-size: 11px;
      font-weight: 650;
    }

    .field-gap {
      margin-top: 12px;
    }

    .editor-input {
      width: 100%;
      box-sizing: border-box;
      min-height: 39px;
      padding: 9px 10px;
      border: 1px solid rgba(119, 174, 211, .20);
      border-radius: 8px;
      outline: none;
      background: rgba(10, 27, 42, .92);
      color: #eff8ff;
      font: inherit;
    }

    .editor-input:focus {
      border-color: #1dcbf6;
      box-shadow: 0 0 0 2px rgba(29, 203, 246, .09);
    }

    .helper {
      margin-top: 5px;
      color: #8597a8;
      font-size: 9.5px;
      line-height: 1.4;
    }

    .editor-info {
      padding: 10px 11px;
      border: 1px solid rgba(61, 155, 207, .19);
      border-radius: 9px;
      background: rgba(17, 47, 68, .46);
      color: #a9bbc9;
      font-size: 10.5px;
      line-height: 1.45;
    }

    .theme-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 9px;
    }

    .theme-card {
      display: flex;
      align-items: center;
      gap: 9px;
      min-width: 0;
      padding: 10px;
      border: 1px solid rgba(120,170,210,.18);
      border-radius: 10px;
      background: rgba(9,25,39,.88);
      color: #eef7ff;
      text-align: start;
      cursor: pointer;
    }

    .theme-card.selected {
      border-color: #24d6ff;
      box-shadow:
        inset 0 0 0 1px rgba(36,214,255,.18),
        0 0 14px rgba(21,177,255,.12);
    }

    .theme-orb {
      width: 31px;
      height: 31px;
      flex: 0 0 31px;
      border-radius: 50%;
      background:
        radial-gradient(circle at 62% 24%, #68ffe6 0 10%, #12a7d5 35%, #3030c4 70%, #06132a 100%);
      box-shadow: 0 0 12px rgba(30, 211, 255, .38);
    }

    .theme-copy {
      min-width: 0;
      display: flex;
      flex-direction: column;
    }

    .theme-copy b {
      font-size: 11px;
    }

    .theme-copy small {
      margin-top: 2px;
      color: #8293a4;
      font-size: 8.5px;
    }

    .segmented {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      overflow: hidden;
      border: 1px solid rgba(117, 170, 210, .19);
      border-radius: 9px;
      background: rgba(8, 24, 38, .9);
    }

    .segmented button {
      appearance: none;
      border: 0;
      padding: 10px;
      background: transparent;
      color: #aab9c7;
      font-weight: 750;
      cursor: pointer;
    }

    .segmented button.active {
      color: #fff;
      background: linear-gradient(180deg, rgba(12,101,220,.72), rgba(8,64,157,.72));
      box-shadow: inset 0 0 0 1px rgba(41,162,255,.35);
    }

    .diagnostic-box {
      margin-top: 18px;
      padding: 11px;
      border: 1px solid rgba(48, 207, 255, .22);
      border-radius: 10px;
      background: rgba(4, 18, 31, .72);
    }
    .diagnostic-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }
    .diagnostic-head b {
      display: block;
      color: #34dcff;
      font-size: 10px;
      letter-spacing: .05em;
    }
    .diagnostic-head small {
      display: block;
      margin-top: 2px;
      color: #7f92a4;
      font-size: 8.5px;
    }
    .diagnostic-head button {
      border: 1px solid rgba(35, 211, 255, .45);
      border-radius: 7px;
      padding: 7px 9px;
      background: rgba(0, 133, 194, .18);
      color: #5de5ff;
      font-size: 9px;
      font-weight: 800;
      cursor: pointer;
    }
    .diagnostic-grid {
      display: grid;
      grid-template-columns: 105px minmax(0, 1fr);
      gap: 6px 9px;
      margin-top: 11px;
      font-size: 9px;
    }
    .diagnostic-grid span { color: #8194a6; }
    .diagnostic-grid code {
      overflow-wrap: anywhere;
      color: #d9f5ff;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
    }
    .diagnostic-empty {
      margin-top: 10px;
      color: #7f92a4;
      font-size: 9px;
    }

    .geo-box { margin-top: 10px; }
    .geo-results {
      display: grid;
      gap: 7px;
      margin-top: 10px;
    }
    .location-search-row {
      display:flex;
      align-items:stretch;
      gap:6px;
    }
    .location-search-row .editor-input { flex:1; min-width:0; }
    .location-search-button {
      width:42px;
      flex:0 0 42px;
      border:1px solid #1784a8;
      border-radius:8px;
      background:rgba(0,174,230,.10);
      color:#42ddff;
      cursor:pointer;
      font-size:22px;
      line-height:1;
    }
    .location-search-button:hover { background:rgba(0,174,230,.20); }
    .location-search-status {
      margin-top:8px;
      padding:8px 9px;
      border-radius:8px;
      background:rgba(7,43,60,.55);
      color:#a9c9d8;
      font-size:9px;
    }
    .location-search-status.error { color:#ffc1c1; }
    .location-picker {
      display:grid;
      gap:5px;
      margin-top:9px;
    }
    .location-picker-title {
      color:#35dcff;
      font-size:9px;
      font-weight:800;
    }
    .location-picker button {
      width:100%;
      padding:8px 9px;
      text-align:start;
      border:1px solid rgba(44,210,255,.20);
      border-radius:8px;
      background:rgba(7,43,60,.55);
      color:#e7f8ff;
      cursor:pointer;
    }
    .location-picker button:hover { border-color:#35dcff; }
    .location-picker b,.location-picker small { display:block; }
    .location-picker b { font-size:10px; }
    .location-picker small { margin-top:3px; color:#89a6b7; font-size:8.5px; }

    .resolved-location {
      margin-top: 12px;
      padding: 9px 10px;
      border: 1px solid rgba(44, 210, 255, .22);
      border-radius: 9px;
      background: rgba(7, 43, 60, .55);
    }
    .resolved-location b { display:block; color:#35dcff; font-size:9px; }
    .resolved-location span { display:block; margin-top:4px; color:#e7f8ff; font-size:11px; font-weight:700; }
    .resolved-location small { display:block; margin-top:3px; color:#89a6b7; font-size:8.5px; }

    .geo-result {
      width: 100%;
      padding: 8px 9px;
      text-align: start;
      cursor: pointer;
      border: 1px solid rgba(107, 170, 205, .14);
      border-radius: 8px;
      background: rgba(12, 31, 46, .62);
    }
    .geo-result.selected {
      border-color: #28d8ff;
      box-shadow: inset 0 0 0 1px rgba(40,216,255,.16);
      background: rgba(8, 58, 76, .72);
    }
    .geo-title {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      color: #dff8ff;
      font-size: 9.5px;
      font-weight: 750;
    }
    .choose {
      color: #4be4ff;
      font-size: 8px;
      font-weight: 900;
    }
    .geo-values {
      display: flex;
      flex-wrap: wrap;
      gap: 5px 10px;
      margin-top: 4px;
    }
    .geo-values code {
      color: #8edff1;
      font-size: 8.5px;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
    }

    .advanced-info {
      margin-bottom: 12px;
    }
    .advanced-status {
      margin-top: 10px;
      padding: 10px 11px;
      border: 1px solid rgba(44,210,255,.22);
      border-radius: 9px;
      background: rgba(7,43,60,.55);
    }
    .advanced-status b {
      display: block;
      color: #35dcff;
      font-size: 9px;
      letter-spacing: .04em;
    }
    .advanced-status span {
      display: block;
      margin-top: 4px;
      color: #e7f8ff;
      font-size: 11px;
      font-weight: 700;
    }
    .advanced-status small {
      display: block;
      margin-top: 3px;
      color: #89a6b7;
      font-size: 8.5px;
    }
    .advanced-status.muted {
      border-color: rgba(120,170,210,.16);
      background: rgba(12,31,46,.46);
    }
    .advanced-status.muted b { color: #93a7b6; }
    .advanced-status.muted span { color: #aebdca; font-weight: 600; }
    .advanced-divider {
      height: 1px;
      margin: 17px 0;
      background: linear-gradient(90deg, transparent, rgba(68,191,238,.22), transparent);
    }

    @media (max-width: 520px) {
      .editor-tab { font-size: 8.5px; }
      .editor-body { padding-inline: 12px; }
    }
  `);
var AuroraWeatherCard = class extends i4 {
  _t(key, values) {
    return translate(this.hass, key, values);
  }
  _cleanPlaceName(value) {
    let name = String(value || "").trim();
    const lower = name.toLocaleLowerCase("nb-NO");
    if (lower.startsWith("v\xE6rvarsel ")) {
      name = name.slice("V\xE6rvarsel ".length).trim();
    } else if (lower.startsWith("v\xE6rvasel ")) {
      name = name.slice("V\xE6rvasel ".length).trim();
    } else if (lower.startsWith("v\xE6r ")) {
      name = name.slice("V\xE6r ".length).trim();
    }
    const words = name.split(/\s+/).filter(Boolean);
    if (words.length >= 2 && words.length % 2 === 0) {
      const half = words.length / 2;
      const a3 = words.slice(0, half).join(" ");
      const b3 = words.slice(half).join(" ");
      if (a3.localeCompare(b3, void 0, { sensitivity: "accent" }) === 0) name = a3;
    }
    return name;
  }
  static async getConfigElement() {
    return document.createElement("aurora-weather-card-editor-v1-4-3");
  }
  static getStubConfig() {
    return {
      entity: "",
      location_name: "",
      latitude: void 0,
      longitude: void 0,
      time_zone: "",
      hours: 48,
      theme: "aurora_dynamic"
    };
  }
  constructor() {
    super();
    this.status = "idle";
    this.forecast = [];
    this.forecastReceivedAt = null;
    this.errorMessage = "";
    this.containerWidth = 760;
    this._resizeObserver = void 0;
    this.expanded = false;
    this._onKeyDown = (event) => {
      if (event.key === "Escape" && this.expanded) this.closeExpanded();
    };
  }
  setConfig(config) {
    if (config?.weather_source !== "open_meteo" && config?.entity && !config.entity.startsWith("weather.")) throw new Error(this._t("invalid_entity"));
    const entityChanged = ["entity", "weather_source", "latitude", "longitude"].some((key) => this.config?.[key] !== config?.[key]);
    this.config = { hours: 48, theme: "aurora_dynamic", ...config };
    if (Number(this.config.hours) > 48) this.config.hours = 48;
    if (entityChanged) {
      this._stopForecastSubscription();
      this.forecast = [];
      this.forecastReceivedAt = null;
      this.status = "idle";
      this.errorMessage = "";
    }
  }
  getCardSize() {
    return 4;
  }
  getGridOptions() {
    return {
      columns: 12,
      rows: 5,
      min_columns: 4,
      min_rows: 4
    };
  }
  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("keydown", this._onKeyDown);
    this._scheduleNextMinuteRefresh();
    void this.loadForecastIfNeeded();
  }
  _scheduleNextMinuteRefresh() {
    if (this._minuteRefreshTimer) clearTimeout(this._minuteRefreshTimer);
    const now = /* @__PURE__ */ new Date();
    const nextMinute = new Date(now);
    nextMinute.setSeconds(0, 250);
    nextMinute.setMinutes(now.getMinutes() + 1);
    this._minuteRefreshTimer = window.setTimeout(() => {
      this.requestUpdate();
      this._scheduleNextMinuteRefresh();
    }, Math.max(1e3, nextMinute.getTime() - now.getTime()));
  }
  firstUpdated() {
    const measure = () => {
      const width = Math.round(this.getBoundingClientRect().width || 0);
      if (width > 0 && Math.abs(width - this.containerWidth) > 2) this.containerWidth = width;
    };
    measure();
    if ("ResizeObserver" in window) {
      this._resizeObserver = new ResizeObserver(() => measure());
      this._resizeObserver.observe(this);
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._onKeyDown);
    this._stopForecastSubscription();
    if (this._minuteRefreshTimer) clearTimeout(this._minuteRefreshTimer);
    this._minuteRefreshTimer = void 0;
    this._resizeObserver?.disconnect();
    this._resizeObserver = void 0;
  }
  updated() {
    void this.loadForecastIfNeeded();
  }
  _unsubscribeForecast(unsubscribe) {
    try {
      Promise.resolve(unsubscribe()).catch((error) => console.warn("[Aurora] Forecast cleanup:", error));
    } catch (error) {
      console.warn("[Aurora] Forecast cleanup:", error);
    }
  }
  _stopForecastSubscription() {
    this._directRequest = void 0;
    if (this._directTimer) clearTimeout(this._directTimer);
    this._directTimer = void 0;
    const subscription = this._forecastSubscription;
    this._forecastSubscription = void 0;
    if (this._forecastRetryTimer) clearTimeout(this._forecastRetryTimer);
    this._forecastRetryTimer = void 0;
    if (subscription?.unsubscribe) this._unsubscribeForecast(subscription.unsubscribe);
  }
  _weatherState() {
    if (this.config?.weather_source !== "open_meteo") return this.hass?.states?.[this.config?.entity];
    const point = this.graphData()[0];
    return { state: point?.condition, attributes: { humidity: point?.humidity, pressure: point?.pressure, wind_speed_unit: "m/s" } };
  }
  async _loadDirectForecast() {
    if (!this.isConnected || this._directRequest) return;
    const coords = directCoordinates(this.config);
    if (!coords) {
      this.status = "error";
      this.errorMessage = this._t("direct_location_required");
      return;
    }
    const request = {};
    this._directRequest = request;
    if (!this.forecast.length) this.status = "loading";
    const current = () => this.isConnected && this._directRequest === request && this.config?.weather_source === "open_meteo";
    let delay = 30 * 60 * 1e3;
    try {
      const result = await fetchDirectForecast(coords);
      if (!current()) return;
      this.forecast = result.forecast;
      this.forecastReceivedAt = result.receivedAt;
      this._directTimeZone = result.timeZone;
      this.errorMessage = "";
      this.status = "ok";
      delay = Math.max(1e3, 30 * 60 * 1e3 - (Date.now() - result.receivedAt.getTime()));
    } catch (error) {
      if (!current()) return;
      this.errorMessage = this._t("direct_fetch_failed");
      this.status = this.forecast.length ? "ok" : "error";
      delay = 5 * 60 * 1e3;
    }
    if (current()) this._directTimer = window.setTimeout(() => {
      this._directRequest = void 0;
      void this._loadDirectForecast();
    }, delay);
  }
  async loadForecastIfNeeded() {
    if (this.config?.weather_source === "open_meteo") return this._loadDirectForecast();
    const entity = this.config?.entity;
    const connection = this.hass?.connection;
    if (!this.isConnected) return;
    const previous = this._forecastSubscription;
    if (previous?.entity === entity && previous?.connection === connection) return;
    this._stopForecastSubscription();
    if (!entity || !connection) return;
    const subscription = { entity, connection };
    this._forecastSubscription = subscription;
    const isCurrent = () => this.isConnected && this._forecastSubscription === subscription && this.config?.entity === entity && this.hass?.connection === connection;
    this.forecast = [];
    this.forecastReceivedAt = null;
    this.status = "loading";
    this.errorMessage = "";
    try {
      const unsubscribe = await connection.subscribeMessage((event) => {
        if (!isCurrent()) return;
        this.forecast = Array.isArray(event?.forecast) ? event.forecast : [];
        this.forecastReceivedAt = this.forecast.length ? /* @__PURE__ */ new Date() : null;
        this.status = "ok";
        this.errorMessage = "";
      }, { type: "weather/subscribe_forecast", forecast_type: "hourly", entity_id: entity });
      if (!isCurrent()) {
        this._unsubscribeForecast(unsubscribe);
        return;
      }
      subscription.unsubscribe = unsubscribe;
    } catch (error) {
      if (!isCurrent()) return;
      this.status = "error";
      this.errorMessage = error?.message || String(error);
      this._forecastRetryTimer = window.setTimeout(() => {
        this._forecastRetryTimer = void 0;
        if (!isCurrent()) return;
        this._stopForecastSubscription();
        void this.loadForecastIfNeeded();
      }, 3e4);
    }
  }
  graphData() {
    const hours = Math.max(6, Math.min(Number(this.config?.hours) || 48, 48));
    const entityState = this.hass?.states?.[this.config?.entity];
    const windUnit = this.config?.weather_source === "open_meteo" ? "m/s" : entityState?.attributes?.wind_speed_unit || "m/s";
    const now = /* @__PURE__ */ new Date();
    now.setMinutes(0, 0, 0);
    return this.forecast.filter((item) => {
      const forecastTime = new Date(item.datetime);
      return Number.isFinite(forecastTime.getTime()) && forecastTime >= now;
    }).slice(0, hours).map((item) => ({
      time: new Date(item.datetime),
      temperature: Number(item.temperature),
      precipitation: Number(item.precipitation ?? 0),
      windSpeed: windToMs(item.wind_speed, windUnit),
      windGust: windToMs(item.wind_gust_speed, windUnit),
      windBearing: Number(item.wind_bearing),
      condition: item.condition || "cloudy",
      humidity: item.humidity,
      pressure: item.pressure
    })).filter((item) => Number.isFinite(item.time.getTime()) && Number.isFinite(item.temperature));
  }
  atmosphereClass() {
    if (this.config?.theme === "aurora_static") return "atmosphere-static";
    const entityState = this.hass?.states?.[this.config?.entity];
    const condition = String(this._weatherState()?.state || "cloudy");
    const month = (/* @__PURE__ */ new Date()).getMonth() + 1;
    const season = [12, 1, 2].includes(month) ? "winter" : [3, 4, 5].includes(month) ? "spring" : [6, 7, 8].includes(month) ? "summer" : "autumn";
    const location = this._effectiveLocation();
    const lat = location.latitude, lon = location.longitude;
    const hasLocation = Number.isFinite(lat) && Number.isFinite(lon);
    const timeZone = location.timeZone;
    const now = /* @__PURE__ */ new Date();
    let isNight;
    if (hasLocation) {
      isNight = !aboveHorizon(now.getTime(), lat, lon);
    } else {
      const sunState = this.hass?.states?.["sun.sun"]?.state;
      const h3 = hourInTimeZone(now, timeZone);
      isNight = condition === "clear-night" || sunState === "below_horizon" || h3 < 6 || h3 >= 21;
    }
    const weather = condition.includes("lightning") || condition.includes("thunder") ? "storm" : condition.includes("rain") || condition === "pouring" ? "rain" : condition.includes("snow") || condition === "hail" ? "snow" : condition === "fog" ? "fog" : condition.includes("wind") ? "windy" : condition === "sunny" ? "sunny" : condition === "clear-night" ? "clear" : condition === "partlycloudy" ? "partlycloudy" : "cloudy";
    return `atmosphere-dynamic season-${season} weather-${weather} ${isNight ? "night" : "day"}`;
  }
  openExpanded() {
    if (this.status === "ok") this.expanded = true;
  }
  closeExpanded() {
    this.expanded = false;
  }
  _weatherLocation() {
    const state = this.hass?.states?.[this.config?.entity];
    const attrs = state?.attributes || {};
    const firstNumber = (...values) => {
      for (const value of values) {
        if (value == null || value === "") continue;
        const number = Number(value);
        if (Number.isFinite(number)) return number;
      }
      return void 0;
    };
    const latitude = firstNumber(
      attrs.latitude,
      attrs.lat,
      attrs.location?.latitude,
      attrs.location?.lat,
      attrs.coordinates?.latitude,
      attrs.coordinates?.lat
    );
    const longitude = firstNumber(
      attrs.longitude,
      attrs.lon,
      attrs.lng,
      attrs.location?.longitude,
      attrs.location?.lon,
      attrs.location?.lng,
      attrs.coordinates?.longitude,
      attrs.coordinates?.lon,
      attrs.coordinates?.lng
    );
    const timeZone = attrs.time_zone || attrs.timezone || attrs.location?.time_zone || attrs.location?.timezone || void 0;
    return { latitude, longitude, timeZone };
  }
  _effectiveLocation() {
    if (this.config?.weather_source === "open_meteo") {
      const coords = directCoordinates(this.config);
      return { ...coords, timeZone: this.config?.time_zone || this._directTimeZone || "UTC", automatic: false };
    }
    const automatic = this._weatherLocation();
    const selected = directCoordinates(this.config);
    const entity = directCoordinates(automatic);
    return {
      ...selected || entity,
      timeZone: this.config?.time_zone || automatic.timeZone || this.hass?.config?.time_zone || void 0,
      automatic: !selected && !!entity
    };
  }
  // Locate both ends of the actual local day, including daylight saving transitions.
  _solarEvents(now, location) {
    const { latitude, longitude, timeZone } = location;
    const day = this._localDayKey(now);
    const key = [day, latitude, longitude, timeZone].join("|");
    if (this._solarCache?.key === key) return this._solarCache;
    const midnight = (lo, hi, before) => {
      while (hi - lo > 1) {
        const mid = Math.floor((lo + hi) / 2);
        if (before(this._localDayKey(new Date(mid)))) lo = mid;
        else hi = mid;
      }
      return hi;
    };
    const ms = now.getTime();
    const start = midnight(ms - 36 * 36e5, ms, (d3) => d3 < day);
    const end = midnight(ms, ms + 36 * 36e5, (d3) => d3 <= day);
    const events = { key };
    const visible = (t3) => aboveHorizon(t3, latitude, longitude);
    let up = visible(start - 1);
    for (let t3 = start; t3 < end; t3 += 6e4) {
      let lo = t3 - 1, hi = Math.min(t3 + 6e4, end) - 1;
      if (visible(hi) === up) continue;
      while (hi - lo > 1e3) {
        const mid = Math.floor((lo + hi) / 2);
        if (visible(mid) === up) lo = mid;
        else hi = mid;
      }
      events[up ? "sunset" : "sunrise"] = new Date(hi);
      up = !up;
    }
    if (!events.sunrise && !events.sunset) events.status = up ? "midnight_sun" : "polar_night";
    this._solarCache = events;
    return events;
  }
  _cardTimeZone() {
    return this._effectiveLocation().timeZone;
  }
  _localParts(date) {
    const timeZone = this._cardTimeZone();
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone
      }).formatToParts(date);
      const get = (type) => parts.find((p3) => p3.type === type)?.value;
      return {
        year: Number(get("year")),
        month: Number(get("month")),
        day: Number(get("day")),
        hour: Number(get("hour")) % 24,
        minute: Number(get("minute"))
      };
    } catch (_error) {
      return {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate(),
        hour: date.getHours(),
        minute: date.getMinutes()
      };
    }
  }
  _localDayKey(date) {
    const p3 = this._localParts(date);
    return `${p3.year}-${String(p3.month).padStart(2, "0")}-${String(p3.day).padStart(2, "0")}`;
  }
  _localHour(date) {
    return this._localParts(date).hour;
  }
  _formatLocalClock(date = /* @__PURE__ */ new Date()) {
    try {
      return new Intl.DateTimeFormat(auroraLocale(this.hass), {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: this._cardTimeZone()
      }).format(date);
    } catch (_error) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
  }
  _formatLocalDay(date) {
    try {
      return new Intl.DateTimeFormat(auroraLocale(this.hass), {
        weekday: "short",
        day: "numeric",
        month: "short",
        timeZone: this._cardTimeZone()
      }).format(date);
    } catch (_error) {
      return new Intl.DateTimeFormat(auroraLocale(this.hass), {
        weekday: "short",
        day: "numeric",
        month: "short"
      }).format(date);
    }
  }
  _hasGustData() {
    return this.graphData().some((point) => Number.isFinite(point.windGust));
  }
  _renderForecastUpdated() {
    if (!this.forecastReceivedAt) return A;
    const time = new Intl.DateTimeFormat(auroraLocale(this.hass), {
      dateStyle: "short",
      timeStyle: "short"
    }).format(this.forecastReceivedAt);
    return b2`<span class="forecast-updated">${this._t("forecast_received", { time })}</span>`;
  }
  renderGraph(expanded = false) {
    const showTemperature = this.config?.show_temperature !== false;
    const showPrecipitation = this.config?.show_precipitation !== false;
    const showWind = this.config?.show_wind !== false;
    const showGust = this.config?.show_wind_gust !== false && this._hasGustData();
    const showWindDirection = this.config?.show_wind_direction !== false;
    const showWeatherIcons = this.config?.show_weather_icons !== false;
    const data = this.graphData();
    if (data.length < 2) return b2`<div class="message">${this._t("too_few_points")}</div>`;
    const hasWeather = showTemperature || showPrecipitation;
    const hasWind = showWind || showGust;
    const measuredWidth = expanded ? Math.max(640, Math.min(1320, Math.round(window.innerWidth * 0.88))) : Number(this.containerWidth) || 760;
    const profile = measuredWidth < 600 ? "mobile" : measuredWidth < 1e3 ? "tablet" : "desktop";
    const width = Math.max(320, Math.min(1600, measuredWidth - 20));
    const compactWindExtra = expanded ? 0 : profile === "mobile" ? 12 : profile === "tablet" ? 16 : 18;
    const height = !hasWeather && !hasWind ? showWeatherIcons ? 110 : 86 : expanded ? profile === "mobile" ? 330 : profile === "tablet" ? 430 : 500 : (profile === "mobile" ? 174 : profile === "tablet" ? 206 : 238) + compactWindExtra;
    const left = showTemperature || hasWind ? profile === "mobile" ? 38 : profile === "tablet" ? 48 : 58 : 12;
    const right = showPrecipitation ? profile === "mobile" ? 24 : profile === "tablet" ? 30 : 36 : 12;
    const top = (expanded ? profile === "mobile" ? 78 : profile === "tablet" ? 88 : 96 : profile === "mobile" ? 52 : profile === "tablet" ? 58 : 62) - (showWeatherIcons ? 0 : 24);
    const bottom = (expanded ? profile === "mobile" ? 54 : profile === "tablet" ? 60 : 65 : profile === "mobile" ? 40 : profile === "tablet" ? 44 : 47) - (showWindDirection ? 0 : 20);
    const gap = hasWeather && hasWind ? expanded ? profile === "mobile" ? 18 : profile === "tablet" ? 26 : 30 : profile === "mobile" ? 18 : 20 : 0;
    const available = height - top - bottom - gap;
    const compactBaseAvailable = available - compactWindExtra;
    const weatherHeight = !hasWeather ? 0 : !hasWind ? available : expanded ? available * 0.66 : compactBaseAvailable * 0.68;
    const windHeight = !hasWind ? 0 : !hasWeather ? available : expanded ? available * 0.34 : available - weatherHeight;
    const weatherBottom = top + weatherHeight;
    const windTop = weatherBottom + gap;
    const windBottom = windTop + windHeight;
    const plotWidth = width - left - right;
    const rawMin = Math.min(...data.map((d3) => d3.temperature));
    const rawMax = Math.max(...data.map((d3) => d3.temperature));
    let minTemp = Math.floor((rawMin - 1) / 2) * 2;
    let maxTemp = Math.ceil((rawMax + 1) / 2) * 2;
    if (maxTemp - minTemp < 4) {
      const mid = (maxTemp + minTemp) / 2;
      minTemp = Math.floor((mid - 2) / 2) * 2;
      maxTemp = Math.ceil((mid + 2) / 2) * 2;
    }
    const x2 = (index) => left + index / (data.length - 1) * plotWidth;
    const yTemp = (temperature) => top + (maxTemp - temperature) / (maxTemp - minTemp) * weatherHeight;
    const tempPoints = data.map((d3, index) => ({ x: x2(index), y: yTemp(d3.temperature) }));
    const tempPath = smoothPath(tempPoints);
    const maxRainRaw = Math.max(...data.map((d3) => Number.isFinite(d3.precipitation) ? d3.precipitation : 0), 0);
    let maxRain;
    let rainStep;
    if (maxRainRaw <= 1) {
      maxRain = 1;
      rainStep = 0.5;
    } else if (maxRainRaw <= 2) {
      maxRain = 2;
      rainStep = 1;
    } else if (maxRainRaw <= 4) {
      maxRain = 4;
      rainStep = 2;
    } else {
      maxRain = Math.ceil(maxRainRaw / 2) * 2;
      rainStep = 2;
    }
    const rainY = (value) => top + (maxRain - value) / maxRain * weatherHeight;
    const rainTicks = [];
    for (let value = 0; value <= maxRain + 1e-4; value += rainStep) rainTicks.push(value);
    const barStep = plotWidth / Math.max(1, data.length - 1);
    const barWidth = Math.max(2.2, Math.min(11, barStep * 0.6));
    const validWind = data.filter((d3) => Number.isFinite(d3.windSpeed));
    const validGust = data.filter((d3) => Number.isFinite(d3.windGust));
    const maxWindRaw = Math.max(
      ...(showWind ? validWind : []).map((d3) => d3.windSpeed),
      ...(showGust ? validGust : []).map((d3) => d3.windGust),
      0
    );
    const maxWind = Math.max(18, Math.ceil(maxWindRaw / 6) * 6);
    const yWind = (value) => windBottom - Math.max(0, value) / maxWind * windHeight;
    const windTicks = [];
    for (let value = 0; value <= maxWind; value += 6) windTicks.push(value);
    const windPoints = data.map((d3, index) => ({ x: x2(index), y: Number.isFinite(d3.windSpeed) ? yWind(d3.windSpeed) : null })).filter((p3) => p3.y !== null);
    const windPath = windPoints.length > 1 ? smoothPath(windPoints) : "";
    const gustPoints = data.map((d3, index) => ({ x: x2(index), y: Number.isFinite(d3.windGust) ? yWind(d3.windGust) : null })).filter((p3) => p3.y !== null);
    const gustPath = gustPoints.length > 1 ? smoothPath(gustPoints) : "";
    const yTicks = [];
    for (let value = minTemp; value <= maxTemp; value += 2) yTicks.push(value);
    const timelineStep = expanded ? 2 : 4;
    const timeLabels = data.map((d3, index) => ({ d: d3, index })).filter(({ d: d3 }) => this._localHour(d3.time) % timelineStep === 0);
    const dayStarts = data.map((d3, index) => ({ d: d3, index })).filter(({ d: d3, index }) => index === 0 || this._localDayKey(d3.time) !== this._localDayKey(data[index - 1].time));
    const daySegments = dayStarts.map((start, i5) => ({
      ...start,
      endIndex: i5 < dayStarts.length - 1 ? dayStarts[i5 + 1].index - 1 : data.length - 1
    }));
    const iconPoints = data.map((d3, index) => ({ d: d3, index })).filter(({ d: d3 }) => this._localHour(d3.time) % timelineStep === 0);
    return b2`
      <div class="chart-wrap">
        <svg class="chart-svg ${profile} ${expanded ? "expanded-chart" : ""}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${this._t("graph_accessible")}">
          <defs>
            <linearGradient id="tempArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ff3038" stop-opacity="0.20"></stop>
              <stop offset="100%" stop-color="#ff3038" stop-opacity="0"></stop>
            </linearGradient>
            <linearGradient id="rainBar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2aa8ff" stop-opacity="0.95"></stop>
              <stop offset="100%" stop-color="#087fc8" stop-opacity="0.65"></stop>
            </linearGradient>
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="0.85" result="blur"></feGaussianBlur>
              <feMerge><feMergeNode in="blur"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
            </filter>
          </defs>

          ${(showTemperature ? yTicks : []).map((value) => w`
            <line class="grid-line" x1="${left}" y1="${yTemp(value)}" x2="${width - right}" y2="${yTemp(value)}"></line>
            <text class="axis-label" x="${left - 10}" y="${yTemp(value) + 4}" text-anchor="end">${value}°</text>
          `)}

          ${daySegments.map(({ d: d3, index, endIndex }, segmentIndex) => w`
            ${segmentIndex > 0 && (hasWeather || hasWind) ? w`<line class="day-line" x1="${x2(index)}" y1="${top}" x2="${x2(index)}" y2="${windBottom}"></line>` : A}
            <text class="day-label" x="${(x2(index) + x2(endIndex)) / 2}" y="${Math.max(16, top - (expanded ? 46 : 40))}" text-anchor="middle">${this._formatLocalDay(d3.time)}</text>
          `)}

          ${(showWeatherIcons ? iconPoints : []).map(({ d: d3, index }) => w`
            <g class="weather-icon" transform="translate(${x2(index) - (expanded ? 20 : 16)} ${top - (expanded ? 34 : 29)}) scale(${expanded ? 0.74 : 0.5})">${weatherIconSvg(d3.condition)}</g>
          `)}

          ${timeLabels.map(({ index }) => w`
            ${hasWeather ? w`<line class="time-grid weather-time-grid" x1="${x2(index)}" y1="${top}" x2="${x2(index)}" y2="${weatherBottom}"></line>` : A}
            ${hasWind ? w`<line class="time-grid wind-time-grid" x1="${x2(index)}" y1="${windTop}" x2="${x2(index)}" y2="${windBottom}"></line>` : A}
          `)}

          ${showPrecipitation ? w`<text class="rain-unit-label" x="${width - 4}" y="${top - 8}" text-anchor="end">mm</text>` : A}
          ${(showPrecipitation ? rainTicks : []).map((value) => w`
            <text class="rain-axis-label rain-axis-blue" x="${width - 4}" y="${rainY(value) + 4}" text-anchor="end">${Number.isInteger(value) ? value : value.toFixed(1)}</text>
          `)}

          ${(showPrecipitation ? data : []).map((d3, index) => {
      const value = Number.isFinite(d3.precipitation) ? d3.precipitation : 0;
      const yy = rainY(value);
      return w`<rect class="rain-bar" x="${x2(index) - barWidth / 2}" y="${yy}" width="${barWidth}" height="${Math.max(0, weatherBottom - yy)}" rx="1.4"></rect>`;
    })}

          ${showTemperature ? w`<path class="temperature-area" d="${tempPath} L ${tempPoints.at(-1).x} ${weatherBottom} L ${tempPoints[0].x} ${weatherBottom} Z"></path>
          <path class="temperature-line" d="${tempPath}" filter="url(#softGlow)"></path>` : A}

          ${hasWeather && hasWind ? w`<line class="wind-separator" x1="${left}" y1="${windTop - gap / 2}" x2="${width - right}" y2="${windTop - gap / 2}"></line>` : A}
          ${(hasWind ? windTicks : []).map((value) => w`
            <line class="wind-grid" x1="${left}" y1="${yWind(value)}" x2="${width - right}" y2="${yWind(value)}"></line>
            <text class="wind-axis-label" x="${left - 10}" y="${yWind(value) + 4}" text-anchor="end">${value}</text>
          `)}
          ${hasWind ? w`<text class="wind-unit-label" x="${left - 10}" y="${windTop - Math.max(7, gap * 0.28)}" text-anchor="end">m/s</text>` : A}
          ${showWind && windPath ? w`<path class="wind-line" d="${windPath}" filter="url(#softGlow)"></path>` : A}
          ${showGust && gustPath ? w`<path class="gust-line" d="${gustPath}" filter="url(#softGlow)"></path>` : A}

          ${(showWindDirection ? timeLabels : []).map(({ d: d3, index }) => Number.isFinite(d3.windBearing) ? w`
            <g class="wind-direction" transform="translate(${x2(index)} ${height - (expanded ? 31 : 24)}) rotate(${(d3.windBearing + 180) % 360}) scale(${expanded ? 1.12 : 0.94})">
              <path d="M 0 -7 L 4.3 1.5 L 1.4 .6 L 1.4 6 L -1.4 6 L -1.4 .6 L -4.3 1.5 Z"></path>
            </g>
          ` : A)}

          ${timeLabels.map(({ d: d3, index }) => w`
            <text class="time-label" x="${x2(index)}" y="${height - 11}" text-anchor="middle">${String(this._localHour(d3.time)).padStart(2, "0")}</text>
          `)}
        </svg>
      </div>
    `;
  }
  _expandedInfoData() {
    const state = this._weatherState();
    const a3 = state?.attributes || {};
    const data = this.graphData();
    const now = data[0] || {};
    const current = data[0] || null;
    const today = (/* @__PURE__ */ new Date()).toDateString();
    const rainToday = data.filter((d3) => d3.time?.toDateString?.() === today).reduce((s4, d3) => s4 + (Number(d3.precipitation) || 0), 0);
    const num = (...v2) => {
      for (const x2 of v2) {
        if (x2 == null || x2 === "") continue;
        const n4 = Number(x2);
        if (Number.isFinite(n4)) return n4;
      }
      return null;
    };
    const bearing = num(now.windBearing, a3.wind_bearing);
    const dir = cardinalDirection(this.hass, bearing);
    const dirArrow = Number.isFinite(bearing);
    const dirRotation = Number.isFinite(bearing) ? bearing : 0;
    const sun = this.config?.weather_source === "open_meteo" ? {} : this.hass?.states?.["sun.sun"]?.attributes || {};
    const location = this._effectiveLocation();
    const lat = location.latitude, lon = location.longitude;
    const hasLocation = Number.isFinite(lat) && Number.isFinite(lon);
    const timeZone = location.timeZone;
    const events = hasLocation ? this._solarEvents(/* @__PURE__ */ new Date(), location) : { sunrise: sun.next_rising, sunset: sun.next_setting };
    const fmt = (v2) => {
      if (!v2) return "\u2013";
      const d3 = v2 instanceof Date ? v2 : new Date(v2);
      return formatInTimeZone(d3, timeZone, auroraLocale(this.hass));
    };
    return {
      temp: current?.temperature ?? null,
      rainToday,
      wind: num(now.windSpeed, windToMs(a3.wind_speed, a3.wind_speed_unit || "m/s")),
      gust: num(now.windGust, windToMs(a3.wind_gust_speed, a3.wind_speed_unit || "m/s")),
      humidity: num(a3.humidity),
      pressure: num(a3.pressure),
      dir,
      dirArrow,
      dirRotation,
      sunrise: fmt(events.sunrise),
      sunset: fmt(events.sunset),
      solarStatus: events.status ? this._t(events.status) : null
    };
  }
  _renderExpandedInfo() {
    const d3 = this._expandedInfoData();
    const val = (n4, digits = 1) => Number.isFinite(n4) ? n4.toFixed(digits) : "\u2013";
    const thermometer = b2`<svg class="metric-svg temp-svg" viewBox="0 0 48 48" aria-hidden="true">
      <path class="temp-outline" d="M22 8a4 4 0 0 1 8 0v20.7a9.5 9.5 0 1 1-8 0V8Z"/>
      <path class="temp-liquid" d="M26 14v18"/>
      <circle class="temp-liquid-bulb" cx="26" cy="35" r="5.1"/>
      <path class="temp-tick" d="M31 16h4M31 21h3M31 26h4"/>
    </svg>`;
    const rain = b2`<svg class="metric-svg rain-svg" viewBox="0 0 52 48" aria-hidden="true">
      <path d="M13 27h27a8 8 0 0 0 .2-16 12 12 0 0 0-22.7 2.8A7 7 0 0 0 13 27Z"/>
      <path class="metric-accent" d="M17 32l-3 7M27 32l-3 7M37 32l-3 7"/>
    </svg>`;
    const windIcon = (cls) => b2`<svg class="metric-svg ${cls}" viewBox="0 0 54 48" aria-hidden="true">
      <path d="M5 15h29c8 0 8-10 1-10-4 0-6 2-7 5"/>
      <path d="M5 24h38c9 0 9 12 1 12-5 0-7-3-7-6"/>
      <path d="M5 33h20"/>
    </svg>`;
    const droplet = b2`<svg class="metric-svg humidity-svg" viewBox="0 0 48 48" aria-hidden="true">
      <path class="metric-fill" d="M24 4C18 14 10 23 10 32a14 14 0 0 0 28 0C38 23 30 14 24 4Z"/>
    </svg>`;
    const pressure = b2`<svg class="metric-svg pressure-svg" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="17"/><path d="M24 10v14h11"/><circle class="metric-fill" cx="24" cy="24" r="2.5"/>
    </svg>`;
    const sun = b2`<svg class="metric-svg sun-svg" viewBox="0 0 48 48" aria-hidden="true">
      <circle class="metric-fill" cx="24" cy="24" r="9"/>
      <path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5"/>
    </svg>`;
    return b2`<div class="expanded-info" lang="${auroraLocale(this.hass)}" dir="${textDirection(this.hass)}">
      <div class="info-tile">${thermometer}<div><div class="info-label">${this._t("now")}</div><div class="info-value">${val(d3.temp)}°</div></div></div>
      <div class="info-tile">${rain}<div><div class="info-label">${this._t("rain_today")}</div><div class="info-value">${val(d3.rainToday)} <small>mm</small></div></div></div>
      <div class="info-tile">${windIcon("wind-svg")}<div><div class="info-label">${weatherLabel(this.hass, "wind")}</div><div class="info-value">${val(d3.wind)} <small>m/s</small></div><div class="info-sub wind-direction">${d3.dirArrow ? b2`<span class="dir-arrow" style="transform:rotate(${d3.dirRotation}deg)"></span>` : A}<span>${d3.dir}</span></div></div></div>
      ${Number.isFinite(d3.gust) ? b2`<div class="info-tile">${windIcon("gust-svg")}<div><div class="info-label">${weatherLabel(this.hass, "gust")}</div><div class="info-value">${val(d3.gust)} <small>m/s</small></div></div></div>` : A}
      <div class="info-tile">${droplet}<div><div class="info-label">${weatherLabel(this.hass, "humidity")}</div><div class="info-value">${val(d3.humidity, 0)}<small>%</small></div></div></div>
      <div class="info-tile">${pressure}<div><div class="info-label">${weatherLabel(this.hass, "pressure")}</div><div class="info-value">${val(d3.pressure, 0)} <small>hPa</small></div></div></div>
      <div class="info-tile">${sun}<div><div class="info-label">${this._t("sun")}</div><div class="info-value sun-value">${d3.solarStatus || [d3.sunrise, d3.sunset].join(" / ")}</div></div></div>
    </div>`;
  }
  render() {
    if (!this.config) return A;
    const entityState = this.config.weather_source !== "open_meteo" && this.config.entity ? this.hass?.states?.[this.config.entity] : void 0;
    const name = this._cleanPlaceName(this.config.location_name || entityState?.attributes?.friendly_name || this.config.entity || this._t("choose_source"));
    const current = this.graphData()[0];
    const mode = this.config.color_mode || "auto";
    const light = mode === "light" || mode !== "dark" && this.hass?.themes?.darkMode === false;
    const atmosphere = this.atmosphereClass() + (light ? " mode-light" : " mode-dark");
    if (!this.config.entity && this.config.weather_source !== "open_meteo") {
      return b2`<ha-card class="compact-card ${atmosphere}"><header><div><div class="brand"><span class="aurora-logo" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><radialGradient id="abg" cx="58%" cy="34%" r="72%"><stop offset="0" stop-color="#0c7896"/><stop offset=".5" stop-color="#063a62"/><stop offset="1" stop-color="#07102a"/></radialGradient><linearGradient id="ara" x1="10%" y1="90%" x2="80%" y2="10%"><stop offset="0" stop-color="#5838ff"/><stop offset=".3" stop-color="#1aa8ff"/><stop offset=".58" stop-color="#39f0d0"/><stop offset="1" stop-color="#87ffd6"/></linearGradient><filter id="agl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle cx="50" cy="50" r="44" fill="url(#abg)" stroke="#18bfe9" stroke-width="1.4"/><path d="M18 72C31 58 29 40 42 24C36 45 48 53 52 66C58 51 69 42 79 23C76 46 83 59 70 76C58 90 34 91 18 72Z" fill="url(#ara)" opacity=".92" filter="url(#agl)"/><path d="M23 76C40 66 43 55 49 39C50 57 62 62 69 75C57 84 39 87 23 76Z" fill="#6746ff" opacity=".42"/></svg></span><span>Aurora</span></div><div class="title">${this._t("choose_source")}</div></div></header><main lang="${auroraLocale(this.hass)}" dir="${textDirection(this.hass)}"><div class="message">${this._t("select_entity_help")}</div></main></ha-card>`;
    }
    return b2`
      <ha-card class="compact-card ${atmosphere}" @click=${() => this.openExpanded()} title="${this._t("open_expanded")}">
        <header>
          <div class="header-identity">
            <div class="brand"><span class="aurora-logo" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><radialGradient id="abg" cx="58%" cy="34%" r="72%"><stop offset="0" stop-color="#0c7896"/><stop offset=".5" stop-color="#063a62"/><stop offset="1" stop-color="#07102a"/></radialGradient><linearGradient id="ara" x1="10%" y1="90%" x2="80%" y2="10%"><stop offset="0" stop-color="#5838ff"/><stop offset=".3" stop-color="#1aa8ff"/><stop offset=".58" stop-color="#39f0d0"/><stop offset="1" stop-color="#87ffd6"/></linearGradient><filter id="agl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle cx="50" cy="50" r="44" fill="url(#abg)" stroke="#18bfe9" stroke-width="1.4"/><path d="M18 72C31 58 29 40 42 24C36 45 48 53 52 66C58 51 69 42 79 23C76 46 83 59 70 76C58 90 34 91 18 72Z" fill="url(#ara)" opacity=".92" filter="url(#agl)"/><path d="M23 76C40 66 43 55 49 39C50 57 62 62 69 75C57 84 39 87 23 76Z" fill="#6746ff" opacity=".42"/></svg></span><span class="brand-copy"><span class="brand-name">Aurora</span><span class="brand-location">${name}<span class="brand-clock"> · ${this._formatLocalClock()}</span></span></span></div>
          </div>
          ${current ? b2`<div class="current">${current.temperature.toFixed(1)}°</div>` : A}
        </header>

        <main>
          ${this.status === "loading" ? b2`<div class="message">${this._t("loading")}</div>` : A}
          ${this.errorMessage ? b2`<div class="message error"><b>${this._t("error")}</b> ${this.errorMessage}</div>` : A}
          ${this.status === "ok" ? this.renderGraph(false) : A}
        </main>

        <footer lang="${auroraLocale(this.hass)}" dir="${textDirection(this.hass)}">
          ${this.config?.show_temperature !== false ? b2`<span class="legend-item"><span class="legend-dot temp"></span><span>${weatherLabel(this.hass, "temperature")}</span></span>` : A}
          ${this.config?.show_precipitation !== false ? b2`<span class="legend-item"><span class="legend-dot rain"></span><span>${weatherLabel(this.hass, "precipitation")}</span></span>` : A}
          ${this.config?.show_wind !== false ? b2`<span class="legend-item"><span class="legend-dot wind"></span><span>${weatherLabel(this.hass, "wind")}</span></span>` : A}
          ${this.config?.show_wind_gust !== false && this._hasGustData() ? b2`<span class="legend-item"><span class="legend-dot gust"></span><span>${weatherLabel(this.hass, "gust")}</span></span>` : A}
          ${this._renderForecastUpdated()}
          ${this.config.weather_source === "open_meteo" ? b2`<a class="provider-credit" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" @click=${(event) => event.stopPropagation()}>Weather data by Open-Meteo (CC BY 4.0)</a>` : A}
          <span class="version">v1.4.3</span>
        </footer>
      </ha-card>

      ${this.expanded ? b2`
        <div class="expand-backdrop" @click=${() => this.closeExpanded()}>
          <section class="expand-panel ${atmosphere}" role="dialog" aria-modal="true" aria-label="${this._t("expanded_forecast")}" @click=${(event) => event.stopPropagation()}>
            <button class="close-button" aria-label="${this._t("close_expanded")}" @click=${() => this.closeExpanded()}>×</button>
            <header class="expanded-header">
              <div class="header-identity">
                <div class="brand expanded-brand"><span class="aurora-logo" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><radialGradient id="abg" cx="58%" cy="34%" r="72%"><stop offset="0" stop-color="#0c7896"/><stop offset=".5" stop-color="#063a62"/><stop offset="1" stop-color="#07102a"/></radialGradient><linearGradient id="ara" x1="10%" y1="90%" x2="80%" y2="10%"><stop offset="0" stop-color="#5838ff"/><stop offset=".3" stop-color="#1aa8ff"/><stop offset=".58" stop-color="#39f0d0"/><stop offset="1" stop-color="#87ffd6"/></linearGradient><filter id="agl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle cx="50" cy="50" r="44" fill="url(#abg)" stroke="#18bfe9" stroke-width="1.4"/><path d="M18 72C31 58 29 40 42 24C36 45 48 53 52 66C58 51 69 42 79 23C76 46 83 59 70 76C58 90 34 91 18 72Z" fill="url(#ara)" opacity=".92" filter="url(#agl)"/><path d="M23 76C40 66 43 55 49 39C50 57 62 62 69 75C57 84 39 87 23 76Z" fill="#6746ff" opacity=".42"/></svg></span><span class="brand-copy"><span class="brand-name">Aurora</span><span class="brand-location">${name}<span class="brand-clock"> · ${this._formatLocalClock()}</span></span></span></div>
              </div>
              ${current ? b2`<div class="expanded-current">${current.temperature.toFixed(1)}°</div>` : A}
            </header>
            <div class="expanded-body">${this.errorMessage ? b2`<div class="message error">${this.errorMessage}</div>` : A}${this.renderGraph(true)}
              ${this._renderExpandedInfo()}</div>
            <footer class="expanded-footer" lang="${auroraLocale(this.hass)}" dir="${textDirection(this.hass)}">
              ${this.config?.show_temperature !== false ? b2`<span class="legend-item"><span class="legend-dot temp"></span><span>${weatherLabel(this.hass, "temperature")}</span></span>` : A}
              ${this.config?.show_precipitation !== false ? b2`<span class="legend-item"><span class="legend-dot rain"></span><span>${weatherLabel(this.hass, "precipitation")}</span></span>` : A}
              ${this.config?.show_wind !== false ? b2`<span class="legend-item"><span class="legend-dot wind"></span><span>${weatherLabel(this.hass, "wind")}</span></span>` : A}
              ${this.config?.show_wind_gust !== false && this._hasGustData() ? b2`<span class="legend-item"><span class="legend-dot gust"></span><span>${weatherLabel(this.hass, "gust")}</span></span>` : A}
              ${this._renderForecastUpdated()}
              ${this.config.weather_source === "open_meteo" ? b2`<a class="provider-credit" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" @click=${(event) => event.stopPropagation()}>Weather data by Open-Meteo (CC BY 4.0)</a>` : A}
              <span class="expanded-note">${this._t("hours_available", { count: Math.min(Number(this.config?.hours) || 48, this.forecast.length) })}</span>
            </footer>
          </section>
        </div>
      ` : A}
    `;
  }
};
__publicField(AuroraWeatherCard, "properties", {
  hass: { attribute: false },
  config: { state: true },
  status: { state: true },
  forecast: { state: true },
  forecastReceivedAt: { state: true },
  errorMessage: { state: true },
  containerWidth: { state: true },
  expanded: { state: true }
});
__publicField(AuroraWeatherCard, "styles", i`

    :host { display: block; width: 100%; min-width: 0; }
    ha-card { --primary-text-color:#f4f8fc; --secondary-text-color:#aeb9c6; --secondary-background-color:rgba(255,255,255,.06); --error-color:#ff6b6b; color:#f4f8fc; position: relative; display: block; width: 100%; min-width: 0; box-sizing: border-box; overflow: hidden; border-radius: 18px; background: radial-gradient(120% 100% at 78% 0%, rgba(30,108,155,.10), transparent 48%), linear-gradient(145deg, rgba(23,30,38,.985), rgba(15,20,26,.995)); border: 1px solid rgba(125,170,205,.18); box-shadow: inset 0 1px 0 rgba(255,255,255,.035); }
    ha-card::before, .expand-panel::after {
      content:'';
      position:absolute;
      inset:-8%;
      pointer-events:none;
      opacity:0;
      transition:opacity .55s ease;
      background-repeat:no-repeat;
      background-size:140% 140%, 130% 130%, 100% 100%;
      transform:translate3d(0,0,0);
      will-change:transform, background-position, opacity;
    }
    .expand-panel::after {
      inset:0;
    }
    ha-card.atmosphere-dynamic::before, .expand-panel.atmosphere-dynamic::after {
      opacity:1;
      animation:auroraDrift 22s ease-in-out infinite alternate;
    }

    .season-spring::before, .expand-panel.season-spring::after {
      background-image:
        radial-gradient(70% 52% at 14% 2%, rgba(80,214,165,.145), transparent 68%),
        radial-gradient(58% 46% at 82% 8%, rgba(88,167,255,.090), transparent 70%);
    }
    .season-summer::before, .expand-panel.season-summer::after {
      background-image:
        radial-gradient(62% 58% at 88% 0%, rgba(255,211,110,.175), transparent 70%),
        radial-gradient(50% 45% at 18% 10%, rgba(89,188,255,.085), transparent 72%);
    }
    .season-autumn::before, .expand-panel.season-autumn::after {
      background-image:
        radial-gradient(68% 54% at 82% 0%, rgba(222,145,70,.140), transparent 70%),
        radial-gradient(48% 40% at 12% 12%, rgba(147,94,58,.050), transparent 74%);
    }
    .season-winter::before, .expand-panel.season-winter::after {
      background-image:
        radial-gradient(74% 58% at 18% 0%, rgba(92,178,244,.160), transparent 70%),
        radial-gradient(56% 48% at 82% 8%, rgba(160,211,255,.070), transparent 72%);
    }

    .weather-rain::before, .expand-panel.weather-rain::after {
      background-image:
        linear-gradient(155deg, rgba(25,76,114,.170), transparent 58%),
        radial-gradient(72% 66% at 78% 0%, rgba(67,131,176,.120), transparent 72%);
    }
    .weather-sunny::before, .expand-panel.weather-sunny::after {
      background-image:
        radial-gradient(58% 62% at 90% -4%, rgba(255,205,93,.215), transparent 70%),
        radial-gradient(42% 40% at 74% 12%, rgba(255,235,168,.075), transparent 74%);
    }
    .weather-snow::before, .expand-panel.weather-snow::after {
      background-image:
        radial-gradient(68% 58% at 76% 0%, rgba(218,240,255,.165), transparent 70%),
        radial-gradient(48% 42% at 20% 10%, rgba(116,182,234,.075), transparent 74%);
    }
    .weather-cloudy::before, .expand-panel.weather-cloudy::after {
      background-image:
        radial-gradient(66% 56% at 75% 0%, rgba(116,142,164,.100), transparent 72%),
        radial-gradient(52% 44% at 14% 10%, rgba(75,101,124,.050), transparent 74%);
    }

    /* Aurora Night atmosphere */
    .night::before, .expand-panel.night::after {
      background-image:
        radial-gradient(78% 42% at 4% -8%, rgba(29,255,184,.34), transparent 61%),
        radial-gradient(68% 37% at 39% -7%, rgba(31,205,219,.245), transparent 64%),
        radial-gradient(60% 38% at 76% -9%, rgba(127,74,255,.255), transparent 65%),
        radial-gradient(42% 25% at 56% 2%, rgba(41,139,255,.12), transparent 70%),
        linear-gradient(180deg, rgba(3,12,27,.12), transparent 52%);
      background-size:160% 135%, 165% 140%, 160% 135%, 145% 125%, 100% 100%;
      opacity:.96;
      animation:auroraNightMove 9s ease-in-out infinite alternate;
      filter:saturate(1.16) blur(.15px);
    }
    .night.weather-rain::before, .expand-panel.night.weather-rain::after {
      background-image:
        radial-gradient(72% 38% at 6% -7%, rgba(27,224,173,.255), transparent 63%),
        radial-gradient(62% 34% at 40% -5%, rgba(30,166,201,.18), transparent 66%),
        radial-gradient(56% 35% at 76% -8%, rgba(105,70,225,.19), transparent 68%),
        radial-gradient(38% 23% at 57% 1%, rgba(36,112,210,.09), transparent 72%),
        linear-gradient(155deg, rgba(20,62,92,.14), transparent 54%);
      opacity:.88;
    }

    /* TEST 3.0: clearer day/night atmosphere.
       These overlays use only CSS; no image assets are loaded. */
    .atmosphere-dynamic.day {
      background:
        radial-gradient(115% 90% at 82% -8%, rgba(70,155,205,.15), transparent 52%),
        linear-gradient(145deg, rgba(24,34,43,.985), rgba(14,21,28,.995));
    }
    .atmosphere-dynamic.night {
      background:
        radial-gradient(115% 90% at 78% -8%, rgba(23,67,115,.17), transparent 54%),
        linear-gradient(145deg, rgba(11,20,33,.995), rgba(5,10,19,.998));
    }

    @media (prefers-reduced-motion: reduce) {
      ha-card.atmosphere-dynamic::before,
      .expand-panel.atmosphere-dynamic::after {
        animation:none;
      }
    }
    ha-card > *, .expand-panel > * { position:relative; z-index:1; }
    .compact-card { cursor: pointer; transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease; }
    .compact-card:hover { border-color: rgba(72,190,255,.34); box-shadow: inset 0 1px 0 rgba(255,255,255,.045), 0 8px 22px rgba(0,0,0,.18); }
    .compact-card:active { transform: scale(.995); }
    header { position: relative; display: flex; align-items: center; justify-content: space-between; padding: 15px 18px 5px; }
    header::after { content: ''; position: absolute; left: 18px; right: 18px; bottom: -1px; height: 1px; background: linear-gradient(90deg, transparent, rgba(77,181,255,.13), transparent); }
    .brand { display:flex; align-items:center; gap:7px; color: var(--secondary-text-color); font-size: 12px; font-weight: 600; letter-spacing: .02em; }
    .aurora-logo { width:40px; height:40px; flex:0 0 auto; display:inline-flex; filter:drop-shadow(0 0 6px rgba(36,202,255,.34)) drop-shadow(0 0 10px rgba(95,62,255,.18)); }
    .aurora-logo svg { width:100%; height:100%; display:block; overflow:visible; }
    .expanded-brand .aurora-logo { width:50px; height:50px; }
    .brand-copy { display:flex; flex-direction:column; justify-content:center; min-width:0; line-height:1.05; }
    .brand-name { color:#f4f8fb; font-size:18px; font-weight:740; letter-spacing:-.02em; }
    .brand-location { color:#55dff4; font-size:13px; font-weight:620; margin-top:3px; white-space:nowrap; }
    .brand-clock { color:#c7d3df; font-weight:600; opacity:.92; }
    .expanded-brand .brand-name { font-size:22px; }
    .expanded-brand .brand-location { font-size:15px; margin-top:4px; }
    .wind-direction path {
      fill:#e8f3f9;
      stroke:rgba(7,18,28,.88);
      stroke-width:.65;
      stroke-linejoin:round;
      filter:drop-shadow(0 0 2px rgba(86,204,255,.38));
    }
    .wind-direction { opacity:.96; transform-box:fill-box; transform-origin:center; }
    .title { margin-top: 4px; font-size: 15.5px; font-weight: 700; letter-spacing: -.015em; }
    .current { font-size: 18.5px; font-weight: 680; font-variant-numeric: tabular-nums; letter-spacing: -.025em; }
    main { padding: 0 10px; min-width: 0; }
    .chart-wrap { width: 100%; min-width: 0; overflow: hidden; }
    svg { display: block; width: 100%; height: auto; max-width: none; }
    .grid-line { stroke: rgba(160,190,215,.66); stroke-width: 1; opacity: .88; stroke-dasharray: 4 5; }
    .day-line { stroke: rgba(165,195,220,.62); stroke-width: 1.1; stroke-dasharray: 4 6; opacity: .92; }
    .axis-label, .time-label, .day-label, .rain-axis-label { fill: var(--secondary-text-color); font-family: inherit; font-size: 11px; }
    .rain-unit-label { fill: #2aa8ff; font-family: inherit; font-size: 10px; font-weight: 700; paint-order: stroke; stroke: rgba(17,21,27,.92); stroke-width: 3px; stroke-linejoin: round; }
    .day-label { font-weight: 650; fill: var(--primary-text-color); opacity: .90; font-size: 10.5px; }
    .expanded-chart .day-label { font-size: 13px; font-weight: 700; }
    .rain-axis-blue { fill: #2aa8ff; font-weight: 650; }
    .weather-icon { filter: drop-shadow(0 2px 2px rgba(0,0,0,.42)); pointer-events: none; } .wx-icon-svg { transform-box: fill-box; transform-origin: center; }
    .temperature-line { fill: none; stroke: #ff3038; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
    .temperature-area { fill: url(#tempArea); pointer-events: none; }
    .rain-bar { fill: url(#rainBar); opacity: .92; }
    .wind-separator { stroke: var(--divider-color); stroke-width: 1; opacity: .38; }
    .wind-grid { stroke: rgba(160,190,215,.66); stroke-width: 1; opacity: .88; stroke-dasharray: 4 5; }
    .time-grid { stroke: rgba(145,175,200,.52); stroke-width: 1; opacity: .72; stroke-dasharray: 3 6; }
    .expanded-chart .time-grid { opacity: .80; }
    .expanded-chart .grid-line, .expanded-chart .wind-grid { opacity: .92; }
    .wind-line { fill: none; stroke: #b44cff; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
    .gust-line { fill: none; stroke: #ffd400; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 6 4; }
    .wind-axis-label { fill: #cfa8ff; font-family: inherit; font-size: 10px; }
    .wind-unit-label { fill: #cfa8ff; font-family: inherit; font-size: 10px; font-weight: 650; }
    .expanded-chart .wind-unit-label { font-size: 11.5px; font-weight: 700; }
    .message { margin: 14px 8px; padding: 14px; border-radius: 12px; background: var(--secondary-background-color); }
    .message.error { color: var(--error-color); }
    footer { display: flex; align-items: center; flex-wrap: nowrap; gap: 12px; padding: 8px 16px 12px; color: var(--secondary-text-color); font-size: 11.5px; border-top: 1px solid rgba(255,255,255,.035); white-space: nowrap; overflow: hidden; }
    .legend-item { display: inline-flex; align-items: center; gap: 5px; min-width: 0; flex: 0 0 auto; }
    .legend-dot { width: 14px; height: 3px; flex: 0 0 14px; display: inline-block; border-radius: 999px; box-shadow: 0 0 6px color-mix(in srgb, currentColor 24%, transparent); }
    .legend-dot.temp { background: #ff3038; }
    .legend-dot.rain { background: #2aa8ff; }
    .legend-dot.wind { background: #b44cff; }
    .legend-dot.gust { background: repeating-linear-gradient(90deg, #ffd400 0 5px, transparent 5px 8px); box-shadow: none; }
    .provider-credit { color:var(--secondary-text-color); font-size:10px; }
    .forecast-updated { flex-basis:100%; font-size:10px; color:var(--secondary-text-color); }
    .version { margin-inline-start: auto; padding-right: 2px; opacity: .55; font-size: 10px; white-space: nowrap; flex: 0 0 auto; }

    .day-label { paint-order: stroke; stroke: rgba(17,21,27,.92); stroke-width: 3px; stroke-linejoin: round; }
    .rain-axis-label { paint-order: stroke; stroke: rgba(17,21,27,.92); stroke-width: 3px; stroke-linejoin: round; }

    .expand-backdrop { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; padding: 8px 18px; box-sizing: border-box; background: rgba(3,7,12,.72); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); animation: auroraFade .20s ease-out both; }
    .expand-panel { --primary-text-color:#f4f8fc; --secondary-text-color:#aeb9c6; --secondary-background-color:rgba(255,255,255,.06); color:#f4f8fc; position: relative; width: min(1240px, 94vw); max-height: calc(100vh - 16px); overflow: hidden; box-sizing: border-box; border-radius: 24px; background: radial-gradient(110% 80% at 75% 0%, rgba(25,124,178,.16), transparent 48%), linear-gradient(145deg, rgba(20,29,39,.995), rgba(8,14,21,.995)); border: 1px solid rgba(83,191,255,.34); box-shadow: 0 28px 80px rgba(0,0,0,.58), inset 0 1px 0 rgba(255,255,255,.07); animation: auroraGrow .24s cubic-bezier(.2,.8,.2,1) both; }
    .expand-panel::before { content:''; position:absolute; inset:0 8% auto; height:1px; background:linear-gradient(90deg,transparent,rgba(108,224,255,.9),transparent); box-shadow:0 0 14px rgba(65,196,255,.45); pointer-events:none; }
    .close-button { position:absolute; z-index:2; top:14px; right:16px; width:38px; height:38px; border:0; border-radius:999px; color:#eef7ff; background:rgba(255,255,255,.07); font:300 30px/34px system-ui,sans-serif; cursor:pointer; }
    .close-button:hover { background:rgba(255,255,255,.13); }
    .expanded-header { padding:24px 30px 10px; }
    .expanded-brand { font-size:14px; }
    .expanded-title { margin-top:6px; font-size:28px; font-weight:720; letter-spacing:-.02em; }
    .expanded-current { padding-right:46px; font-size:34px; font-weight:700; font-variant-numeric:tabular-nums; letter-spacing:-.03em; }
    .expanded-body { padding:0 16px 4px; }
    .expanded-chart .weather-icon { transform-box: fill-box; }
    .expanded-footer { display:flex; align-items:center; flex-wrap:nowrap; padding:12px 30px 22px; font-size:13px; gap:16px; white-space:nowrap; overflow:hidden; }
    .expanded-footer .legend-dot { width:18px; flex-basis:18px; }
    .expanded-note { margin-inline-start:auto; opacity:.58; }
    @keyframes auroraDrift {
      0%   { transform:translate3d(-1.2%, -.8%, 0) scale(1.015); background-position:0% 0%, 100% 0%, 0 0; }
      50%  { transform:translate3d(.6%, .4%, 0) scale(1.025); background-position:42% 18%, 62% 12%, 0 0; }
      100% { transform:translate3d(1.4%, -.4%, 0) scale(1.02); background-position:100% 8%, 0% 18%, 0 0; }
    }
    @keyframes auroraNightMove {
      0% {
        transform:translate3d(-7%, -2%, 0) scale(1.06);
        background-position:-20% 0%, 115% 0%, -10% 3%, 105% 2%, 0 0;
      }
      25% {
        transform:translate3d(-2%, 1%, 0) scale(1.075);
        background-position:18% 12%, 78% 18%, 30% 8%, 75% 14%, 0 0;
      }
      50% {
        transform:translate3d(3%, -1%, 0) scale(1.065);
        background-position:58% 4%, 42% 7%, 66% 18%, 38% 5%, 0 0;
      }
      75% {
        transform:translate3d(6%, .7%, 0) scale(1.08);
        background-position:92% 16%, 12% 12%, 104% 5%, 10% 18%, 0 0;
      }
      100% {
        transform:translate3d(8%, -2%, 0) scale(1.06);
        background-position:125% 5%, -25% 20%, 125% 15%, -20% 7%, 0 0;
      }
    }
    @keyframes auroraFade { from { opacity:0; } to { opacity:1; } }
    @keyframes auroraGrow { from { opacity:0; transform:scale(.86) translateY(18px); } to { opacity:1; transform:scale(1) translateY(0); } }

    @media (min-width: 600px) { .weather-icon { font-size: 17px; } .expanded-chart .weather-icon { transform-box: fill-box; } }
    @media (min-width: 900px) {
      header { padding: 20px 24px 8px; }
      .brand { font-size: 13px; }
      .title { font-size: 16px; }
      .current { font-size: 20px; }
      main { padding-inline: 14px; }
      footer { padding: 8px 24px 14px; font-size: 12px; }
    }
    @media (max-width: 680px) {
      footer { gap: 8px; padding: 8px 10px 11px; font-size: 10.5px; }
      footer .legend-item { gap: 4px; }
      footer .legend-dot { width: 12px; flex-basis: 12px; }
      footer .version { display: none; }
    }
    @media (max-width: 430px) {
      footer { gap: 6px; padding-inline: 8px; font-size: 9.5px; }
      footer .legend-dot { width: 10px; flex-basis: 10px; }
    }
    @media (max-height: 620px) and (min-width: 521px) {
      .expand-panel { max-height: 96vh; overflow-y:auto; overflow-x:hidden; }
    }
    @media (max-width: 520px) {
      .expand-backdrop { padding:8px; }
      .expand-panel { width:100%; max-height:96vh; border-radius:18px; }
      .expanded-header { padding:18px 18px 6px; }
      .expanded-title { font-size:21px; }
      .expanded-current { font-size:26px; padding-right:40px; }
      .expanded-body { padding:0 4px; }
      .expanded-footer { padding:10px 12px 16px; font-size:10.5px; gap:8px; flex-wrap:nowrap; }
      .expanded-footer .legend-dot { width:12px; flex-basis:12px; }
      .expanded-note { display:none; }
      header { padding-inline: 14px; }
      main { padding-inline: 2px; }
      .title { font-size: 15px; }
      .current { font-size: 18px; }
      svg { min-height: 0; }
    }
    .expanded-info{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:6px;padding:8px 12px 12px}
    .info-tile{min-width:0;min-height:72px;box-sizing:border-box;display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:12px;border:1px solid rgba(20,154,232,.28);background:linear-gradient(180deg,rgba(10,42,65,.58),rgba(4,20,33,.72));box-shadow:inset 0 1px 0 rgba(255,255,255,.035),0 0 12px rgba(0,126,210,.06)}
    .metric-svg{flex:0 0 34px;width:34px;height:34px;overflow:visible;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 4px currentColor)}
    .metric-svg .metric-fill{fill:currentColor;stroke:currentColor}.metric-svg .metric-accent{fill:none;stroke:currentColor;stroke-width:3.4}
    .temp-svg{color:#ff7a1a;filter:drop-shadow(0 0 4px rgba(255,122,26,.55))}
    .temp-svg .temp-outline{fill:none;stroke:#f2f6fb;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
    .temp-svg .temp-liquid{fill:none;stroke:#ff7a1a;stroke-width:3.2;stroke-linecap:round}
    .temp-svg .temp-liquid-bulb{fill:#ff7a1a;stroke:#ffb15a;stroke-width:1.2}
    .temp-svg .temp-tick{fill:none;stroke:#f2f6fb;stroke-width:1.6;stroke-linecap:round;opacity:.95}
    .rain-svg{color:#28b9ff}.wind-svg{color:#20e879}.gust-svg{color:#d84cff}.humidity-svg{color:#2dcdf2}.pressure-svg{color:#d9e3ec}.sun-svg{color:#ffc400}
    .wind-direction{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#d7e3ec}
    .dir-arrow{position:relative;display:inline-block;width:3px;height:13px;border-radius:2px;background:#d7e3ec;transform-origin:50% 50%;filter:drop-shadow(0 0 3px rgba(210,235,255,.7))}
    .dir-arrow::before{content:"";position:absolute;left:50%;top:-2px;width:7px;height:7px;border-left:2px solid #d7e3ec;border-top:2px solid #d7e3ec;transform:translateX(-50%) rotate(45deg)}
    .info-label{color:#cbd5df;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.info-value{color:#f5f8fb;font-size:18px;line-height:1.15;white-space:nowrap}.info-value small{font-size:10px;color:#c8d2dc}.info-sub{margin-top:2px;color:#aeb9c6;font-size:9px}.sun-value{font-size:13px;white-space:normal;overflow-wrap:anywhere}
    @media(max-width:900px){.expanded-info{grid-template-columns:repeat(4,minmax(0,1fr))}}

    /* Translations can be longer than the original Norwegian labels. */

    /* Shared light palette for normal and expanded views. */
    .mode-light.mode-light { color-scheme:light; --primary-text-color:#152c40; --secondary-text-color:#40576a; --secondary-background-color:#e0ebf2; --divider-color:#55758c; --error-color:#b42332; color:var(--primary-text-color); background:linear-gradient(145deg,#f7fbff,#e7f0f7); border-color:#9db7cb; box-shadow:0 8px 28px rgba(20,50,75,.14); }
    ha-card.mode-light::before, .expand-panel.mode-light::after { opacity:.10; filter:none; }
    .mode-light .brand-name, .mode-light .info-value { color:var(--primary-text-color); }
    .mode-light .brand-location { color:#00647b; }
    .mode-light .brand-clock, .mode-light .info-label, .mode-light .info-sub, .mode-light .info-value small, .mode-light .wind-direction { color:var(--secondary-text-color); }
    .mode-light .info-tile { background:rgba(255,255,255,.75); border-color:#aac4d6; box-shadow:none; }
    .mode-light .close-button { color:#152c40; background:#d6e5ef; }
    .mode-light .close-button:hover { background:#bbd3e4; }
    .mode-light .temperature-line { stroke:#c62030; }
    .mode-light .wind-line { stroke:#7631b8; }
    .mode-light .gust-line { stroke:#826000; }
    .mode-light .rain-bar { fill:#0876bb; }
    .mode-light .day-label, .mode-light .rain-axis-label { stroke: none; }
    .mode-light .rain-axis-blue, .mode-light .rain-unit-label { fill:#0068a6; stroke:none; }
    .mode-light .wind-axis-label, .mode-light .wind-unit-label { fill:#7631b8; }
    .mode-light .legend-dot.temp { background:#c62030; }
    .mode-light .legend-dot.rain { background:#0876bb; }
    .mode-light .legend-dot.wind { background:#7631b8; }
    .mode-light .legend-dot.gust { background:repeating-linear-gradient(90deg,#826000 0 5px,transparent 5px 8px); }
    .mode-light .grid-line, .mode-light .wind-grid, .mode-light .day-line { stroke:#67859b; }
    .mode-light .time-grid { stroke:#7893a6; }
    .mode-light .wind-direction path { fill:#25485e; stroke:#fff; filter:none; }
    .mode-light .dir-arrow { background:#40576a; filter:none; }
    .mode-light .dir-arrow::before { border-color:#40576a; }
    .mode-light .temp-outline, .mode-light .temp-tick { stroke:#40576a; }
    .mode-light .metric-svg { filter:none; }
    .mode-light .rain-svg, .mode-light .humidity-svg { color:#0068a6; }
    .mode-light .wind-svg { color:#177644; }
    .mode-light .gust-svg { color:#7631b8; }
    .mode-light .pressure-svg { color:#40576a; }
    .mode-light .sun-svg { color:#826000; }
    .mode-light .expanded-note { opacity:1; }
    .mode-dark { color-scheme:dark; }
    footer, .expanded-footer { flex-wrap: wrap; white-space: normal; }
    .legend-item { max-width: 100%; overflow-wrap: anywhere; }
    .info-label { white-space: normal; overflow: visible; overflow-wrap: anywhere; }

  `);
if (!customElements.get("aurora-weather-card-editor-v1-4-3")) {
  customElements.define("aurora-weather-card-editor-v1-4-3", AuroraWeatherCardEditor);
}
if (!customElements.get("aurora-weather-card")) {
  customElements.define("aurora-weather-card", AuroraWeatherCard);
}
window.customCards = window.customCards || [];
var auroraPickerEntry = {
  type: "aurora-weather-card",
  name: "Aurora Weather Card v1.4.3",
  preview: false,
  description: "24/48-hour weather forecast with temperature, precipitation, wind, gusts and Aurora backgrounds",
  getEntitySuggestion: (_hass, entityId) => {
    if (!entityId || !entityId.startsWith("weather.")) return null;
    return {
      config: {
        type: "custom:aurora-weather-card",
        entity: entityId,
        hours: 48,
        theme: "aurora_dynamic"
      }
    };
  }
};
var existingAuroraIndex = window.customCards.findIndex((card) => card.type === "aurora-weather-card");
if (existingAuroraIndex >= 0) window.customCards.splice(existingAuroraIndex, 1, auroraPickerEntry);
else window.customCards.push(auroraPickerEntry);
console.info("%c AURORA WEATHER CARD v1.4.3 %c stable ", "color:#fff;background:#1577d3;font-weight:700", "color:#1577d3;background:#fff");
