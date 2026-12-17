import { o as e, r as t } from "./rolldown-runtime.js";
import { t as n } from "./dist-2.js";
import { t as r } from "./preload-helper.js";
import { n as i, t as a } from "./dither.js";
import { t as o } from "./ctxmenu.js";
import { t as s } from "./leave.js";
function c(e) {
  this.content = e;
}
((c.prototype = {
  constructor: c,
  find: function (e) {
    for (var t = 0; t < this.content.length; t += 2) if (this.content[t] === e) return t;
    return -1;
  },
  get: function (e) {
    var t = this.find(e);
    return t == -1 ? void 0 : this.content[t + 1];
  },
  update: function (e, t, n) {
    var r = n && n != e ? this.remove(n) : this,
      i = r.find(e),
      a = r.content.slice();
    return (i == -1 ? a.push(n || e, t) : ((a[i + 1] = t), n && (a[i] = n)), new c(a));
  },
  remove: function (e) {
    var t = this.find(e);
    if (t == -1) return this;
    var n = this.content.slice();
    return (n.splice(t, 2), new c(n));
  },
  addToStart: function (e, t) {
    return new c([e, t].concat(this.remove(e).content));
  },
  addToEnd: function (e, t) {
    var n = this.remove(e).content.slice();
    return (n.push(e, t), new c(n));
  },
  addBefore: function (e, t, n) {
    var r = this.remove(t),
      i = r.content.slice(),
      a = r.find(e);
    return (i.splice(a == -1 ? i.length : a, 0, t, n), new c(i));
  },
  forEach: function (e) {
    for (var t = 0; t < this.content.length; t += 2) e(this.content[t], this.content[t + 1]);
  },
  prepend: function (e) {
    return ((e = c.from(e)), e.size ? new c(e.content.concat(this.subtract(e).content)) : this);
  },
  append: function (e) {
    return ((e = c.from(e)), e.size ? new c(this.subtract(e).content.concat(e.content)) : this);
  },
  subtract: function (e) {
    var t = this;
    e = c.from(e);
    for (var n = 0; n < e.content.length; n += 2) t = t.remove(e.content[n]);
    return t;
  },
  toObject: function () {
    var e = {};
    return (
      this.forEach(function (t, n) {
        e[t] = n;
      }),
      e
    );
  },
  get size() {
    return this.content.length >> 1;
  },
}),
  (c.from = function (e) {
    if (e instanceof c) return e;
    var t = [];
    if (e) for (var n in e) t.push(n, e[n]);
    return new c(t);
  }));
function l(e, t, n) {
  for (let r = 0; ; r++) {
    if (r == e.childCount || r == t.childCount) return e.childCount == t.childCount ? null : n;
    let i = e.child(r),
      a = t.child(r);
    if (i == a) n += i.nodeSize;
    else {
      if (!i.sameMarkup(a)) return n;
      if (i.isText && i.text != a.text) {
        let e = i.text,
          t = a.text,
          r = 0;
        for (; e[r] == t[r]; r++) n++;
        return (r && r < e.length && r < t.length && f(e.charCodeAt(r - 1)) && d(e.charCodeAt(r)) && n--, n);
      }
      if (i.content.size || a.content.size) {
        let e = l(i.content, a.content, n + 1);
        if (e != null) return e;
      }
      n += i.nodeSize;
    }
  }
}
function u(e, t, n, r) {
  for (let i = e.childCount, a = t.childCount; ;) {
    if (i == 0 || a == 0) return i == a ? null : { a: n, b: r };
    let o = e.child(--i),
      s = t.child(--a),
      c = o.nodeSize;
    if (o == s) ((n -= c), (r -= c));
    else {
      if (!o.sameMarkup(s)) return { a: n, b: r };
      if (o.isText && o.text != s.text) {
        let e = o.text,
          t = s.text,
          i = e.length,
          a = t.length;
        for (; i > 0 && a > 0 && e[i - 1] == t[a - 1];) (i--, a--, n--, r--);
        return (i && a && i < e.length && f(e.charCodeAt(i - 1)) && d(e.charCodeAt(i)) && (n++, r++), { a: n, b: r });
      }
      if (o.content.size || s.content.size) {
        let e = u(o.content, s.content, n - 1, r - 1);
        if (e) return e;
      }
      ((n -= c), (r -= c));
    }
  }
}
function d(e) {
  return e >= 56320 && e < 57344;
}
function f(e) {
  return e >= 55296 && e < 56320;
}
var p = class e {
  constructor(e, t) {
    if (((this.content = e), (this.size = t || 0), t == null)) for (let t = 0; t < e.length; t++) this.size += e[t].nodeSize;
  }
  nodesBetween(e, t, n, r = 0, i) {
    for (let a = 0, o = 0; o < t; a++) {
      let s = this.content[a],
        c = o + s.nodeSize;
      if (c > e && n(s, r + o, i || null, a) !== !1 && s.content.size) {
        let i = o + 1;
        s.nodesBetween(Math.max(0, e - i), Math.min(s.content.size, t - i), n, r + i);
      }
      o = c;
    }
  }
  descendants(e) {
    this.nodesBetween(0, this.size, e);
  }
  textBetween(e, t, n, r) {
    let i = ``,
      a = !0;
    return (
      this.nodesBetween(
        e,
        t,
        (o, s) => {
          let c = o.isText
            ? o.text.slice(Math.max(e, s) - s, t - s)
            : o.isLeaf
              ? r
                ? typeof r == `function`
                  ? r(o)
                  : r
                : o.type.spec.leafText
                  ? o.type.spec.leafText(o)
                  : ``
              : ``;
          (o.isBlock && ((o.isLeaf && c) || o.isTextblock) && n && (a ? (a = !1) : (i += n)), (i += c));
        },
        0,
      ),
      i
    );
  }
  append(t) {
    if (!t.size) return this;
    if (!this.size) return t;
    let n = this.lastChild,
      r = t.firstChild,
      i = this.content.slice(),
      a = 0;
    for (n.isText && n.sameMarkup(r) && ((i[i.length - 1] = n.withText(n.text + r.text)), (a = 1)); a < t.content.length; a++) i.push(t.content[a]);
    return new e(i, this.size + t.size);
  }
  cut(t, n = this.size) {
    if (t == 0 && n == this.size) return this;
    let r = [],
      i = 0;
    if (n > t)
      for (let e = 0, a = 0; a < n; e++) {
        let o = this.content[e],
          s = a + o.nodeSize;
        (s > t &&
          ((a < t || s > n) &&
            (o = o.isText ? o.cut(Math.max(0, t - a), Math.min(o.text.length, n - a)) : o.cut(Math.max(0, t - a - 1), Math.min(o.content.size, n - a - 1))),
          r.push(o),
          (i += o.nodeSize)),
          (a = s));
      }
    return new e(r, i);
  }
  cutByIndex(t, n) {
    return t == n ? e.empty : t == 0 && n == this.content.length ? this : new e(this.content.slice(t, n));
  }
  replaceChild(t, n) {
    let r = this.content[t];
    if (r == n) return this;
    let i = this.content.slice(),
      a = this.size + n.nodeSize - r.nodeSize;
    return ((i[t] = n), new e(i, a));
  }
  addToStart(t) {
    return new e([t].concat(this.content), this.size + t.nodeSize);
  }
  addToEnd(t) {
    return new e(this.content.concat(t), this.size + t.nodeSize);
  }
  eq(e) {
    if (this.content.length != e.content.length) return !1;
    for (let t = 0; t < this.content.length; t++) if (!this.content[t].eq(e.content[t])) return !1;
    return !0;
  }
  get firstChild() {
    return this.content.length ? this.content[0] : null;
  }
  get lastChild() {
    return this.content.length ? this.content[this.content.length - 1] : null;
  }
  get childCount() {
    return this.content.length;
  }
  child(e) {
    let t = this.content[e];
    if (!t) throw RangeError(`Index ` + e + ` out of range for ` + this);
    return t;
  }
  maybeChild(e) {
    return this.content[e] || null;
  }
  forEach(e) {
    for (let t = 0, n = 0; t < this.content.length; t++) {
      let r = this.content[t];
      (e(r, n, t), (n += r.nodeSize));
    }
  }
  findDiffStart(e, t = 0) {
    return l(this, e, t);
  }
  findDiffEnd(e, t = this.size, n = e.size) {
    return u(this, e, t, n);
  }
  findIndex(e) {
    if (e == 0) return h(0, e);
    if (e == this.size) return h(this.content.length, e);
    if (e > this.size || e < 0) throw RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, n = 0; ; t++) {
      let r = this.child(t),
        i = n + r.nodeSize;
      if (i >= e) return i == e ? h(t + 1, i) : h(t, n);
      n = i;
    }
  }
  toString() {
    return `<` + this.toStringInner() + `>`;
  }
  toStringInner() {
    return this.content.join(`, `);
  }
  toJSON() {
    return this.content.length ? this.content.map((e) => e.toJSON()) : null;
  }
  static fromJSON(t, n) {
    if (!n) return e.empty;
    if (!Array.isArray(n)) throw RangeError(`Invalid input for Fragment.fromJSON`);
    return e.fromArray(n.map(t.nodeFromJSON));
  }
  static fromArray(t) {
    if (!t.length) return e.empty;
    let n,
      r = 0;
    for (let e = 0; e < t.length; e++) {
      let i = t[e];
      ((r += i.nodeSize),
        e && i.isText && t[e - 1].sameMarkup(i) ? ((n ||= t.slice(0, e)), (n[n.length - 1] = i.withText(n[n.length - 1].text + i.text))) : n && n.push(i));
    }
    return new e(n || t, r);
  }
  static from(t) {
    if (!t) return e.empty;
    if (t instanceof e) return t;
    if (Array.isArray(t)) return this.fromArray(t);
    if (t.attrs) return new e([t], t.nodeSize);
    throw RangeError(`Can not convert ` + t + ` to a Fragment` + (t.nodesBetween ? ` (looks like multiple versions of prosemirror-model were loaded)` : ``));
  }
};
p.empty = new p([], 0);
var m = { index: 0, offset: 0 };
function h(e, t) {
  return ((m.index = e), (m.offset = t), m);
}
function g(e, t) {
  if (e === t) return !0;
  if (!(e && typeof e == `object`) || !(t && typeof t == `object`)) return !1;
  let n = Array.isArray(e);
  if (Array.isArray(t) != n) return !1;
  if (n) {
    if (e.length != t.length) return !1;
    for (let n = 0; n < e.length; n++) if (!g(e[n], t[n])) return !1;
  } else {
    for (let n in e) if (!(n in t) || !g(e[n], t[n])) return !1;
    for (let n in t) if (!(n in e)) return !1;
  }
  return !0;
}
var _ = class e {
  constructor(e, t) {
    ((this.type = e), (this.attrs = t));
  }
  addToSet(e) {
    let t,
      n = !1;
    for (let r = 0; r < e.length; r++) {
      let i = e[r];
      if (this.eq(i)) return e;
      if (this.type.excludes(i.type)) t ||= e.slice(0, r);
      else if (i.type.excludes(this.type)) return e;
      else (!n && i.type.rank > this.type.rank && ((t ||= e.slice(0, r)), t.push(this), (n = !0)), t && t.push(i));
    }
    return ((t ||= e.slice()), n || t.push(this), t);
  }
  removeFromSet(e) {
    for (let t = 0; t < e.length; t++) if (this.eq(e[t])) return e.slice(0, t).concat(e.slice(t + 1));
    return e;
  }
  isInSet(e) {
    for (let t = 0; t < e.length; t++) if (this.eq(e[t])) return !0;
    return !1;
  }
  eq(e) {
    return this == e || (this.type == e.type && g(this.attrs, e.attrs));
  }
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return e;
  }
  static fromJSON(e, t) {
    if (!t) throw RangeError(`Invalid input for Mark.fromJSON`);
    let n = e.marks[t.type];
    if (!n) throw RangeError(`There is no mark type ${t.type} in this schema`);
    return n.create(t.attrs);
  }
  static sameSet(e, t) {
    if (e == t) return !0;
    if (e.length != t.length) return !1;
    for (let n = 0; n < e.length; n++) if (!e[n].eq(t[n])) return !1;
    return !0;
  }
  static setFrom(t) {
    if (!t || (Array.isArray(t) && t.length == 0)) return e.none;
    if (t instanceof e) return [t];
    let n = t.slice();
    return (n.sort((e, t) => e.type.rank - t.type.rank), n);
  }
};
_.none = [];
var v = class extends Error {},
  y = class e {
    constructor(e, t, n) {
      ((this.content = e), (this.openStart = t), (this.openEnd = n));
    }
    get size() {
      return this.content.size - this.openStart - this.openEnd;
    }
    insertAt(t, n) {
      let r = te(this.content, t + this.openStart, n, this.openStart + 1, this.openEnd + 1);
      return r && new e(r, this.openStart, this.openEnd);
    }
    removeBetween(t, n) {
      return new e(ee(this.content, t + this.openStart, n + this.openStart), this.openStart, this.openEnd);
    }
    eq(e) {
      return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd;
    }
    toString() {
      return this.content + `(` + this.openStart + `,` + this.openEnd + `)`;
    }
    toJSON() {
      if (!this.content.size) return null;
      let e = { content: this.content.toJSON() };
      return (this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e);
    }
    static fromJSON(t, n) {
      if (!n) return e.empty;
      let r = n.openStart || 0,
        i = n.openEnd || 0;
      if (typeof r != `number` || typeof i != `number`) throw RangeError(`Invalid input for Slice.fromJSON`);
      return new e(p.fromJSON(t, n.content), r, i);
    }
    static maxOpen(t, n = !0) {
      let r = 0,
        i = 0;
      for (let e = t.firstChild; e && !e.isLeaf && (n || !e.type.spec.isolating); e = e.firstChild) r++;
      for (let e = t.lastChild; e && !e.isLeaf && (n || !e.type.spec.isolating); e = e.lastChild) i++;
      return new e(t, r, i);
    }
  };
y.empty = new y(p.empty, 0, 0);
function ee(e, t, n) {
  let { index: r, offset: i } = e.findIndex(t),
    a = e.maybeChild(r),
    { index: o, offset: s } = e.findIndex(n);
  if (i == t || a.isText) {
    if (s != n && !e.child(o).isText) throw RangeError(`Removing non-flat range`);
    return e.cut(0, t).append(e.cut(n));
  }
  if (r != o) throw RangeError(`Removing non-flat range`);
  return e.replaceChild(r, a.copy(ee(a.content, t - i - 1, n - i - 1)));
}
function te(e, t, n, r, i, a) {
  let { index: o, offset: s } = e.findIndex(t),
    c = e.maybeChild(o);
  if (s == t || c.isText) return a && r <= 0 && i <= 0 && !a.canReplace(o, o, n) ? null : e.cut(0, t).append(n).append(e.cut(t));
  let l = te(c.content, t - s - 1, n, o == 0 ? r - 1 : 0, o == e.childCount - 1 ? i - 1 : 0, c);
  return l && e.replaceChild(o, c.copy(l));
}
function ne(e, t, n) {
  if (n.openStart > e.depth) throw new v(`Inserted content deeper than insertion position`);
  if (e.depth - n.openStart != t.depth - n.openEnd) throw new v(`Inconsistent open depths`);
  return re(e, t, n, 0);
}
function re(e, t, n, r) {
  let i = e.index(r),
    a = e.node(r);
  if (i == t.index(r) && r < e.depth - n.openStart) {
    let o = re(e, t, n, r + 1);
    return a.copy(a.content.replaceChild(i, o));
  }
  if (!n.content.size) return ce(a, ue(e, t, r));
  if (!n.openStart && !n.openEnd && e.depth == r && t.depth == r) {
    let r = e.parent,
      i = r.content;
    return ce(r, i.cut(0, e.parentOffset).append(n.content).append(i.cut(t.parentOffset)));
  }
  {
    let { start: i, end: o } = de(n, e);
    return ce(a, le(e, i, o, t, r));
  }
}
function ie(e, t) {
  if (!t.type.compatibleContent(e.type)) throw new v(`Cannot join ` + t.type.name + ` onto ` + e.type.name);
}
function ae(e, t, n) {
  let r = e.node(n);
  return (ie(r, t.node(n)), r);
}
function oe(e, t) {
  let n = t.length - 1;
  n >= 0 && e.isText && e.sameMarkup(t[n]) ? (t[n] = e.withText(t[n].text + e.text)) : t.push(e);
}
function se(e, t, n, r) {
  let i = (t || e).node(n),
    a = 0,
    o = t ? t.index(n) : i.childCount;
  e && ((a = e.index(n)), e.depth > n ? a++ : e.textOffset && (oe(e.nodeAfter, r), a++));
  for (let e = a; e < o; e++) oe(i.child(e), r);
  t && t.depth == n && t.textOffset && oe(t.nodeBefore, r);
}
function ce(e, t) {
  if (!e.type.validContent(t)) throw new v(`Invalid content for node ` + e.type.name);
  return e.copy(t);
}
function le(e, t, n, r, i) {
  let a = e.depth > i && ae(e, t, i + 1),
    o = r.depth > i && ae(n, r, i + 1),
    s = [];
  return (
    se(null, e, i, s),
    a && o && t.index(i) == n.index(i)
      ? (ie(a, o), oe(ce(a, le(e, t, n, r, i + 1)), s))
      : (a && oe(ce(a, ue(e, t, i + 1)), s), se(t, n, i, s), o && oe(ce(o, ue(n, r, i + 1)), s)),
    se(r, null, i, s),
    new p(s)
  );
}
function ue(e, t, n) {
  let r = [];
  return (se(null, e, n, r), e.depth > n && oe(ce(ae(e, t, n + 1), ue(e, t, n + 1)), r), se(t, null, n, r), new p(r));
}
function de(e, t) {
  let n = t.depth - e.openStart,
    r = t.node(n).copy(e.content);
  for (let e = n - 1; e >= 0; e--) r = t.node(e).copy(p.from(r));
  return { start: r.resolveNoCache(e.openStart + n), end: r.resolveNoCache(r.content.size - e.openEnd - n) };
}
var fe = class e {
    constructor(e, t, n) {
      ((this.pos = e), (this.path = t), (this.parentOffset = n), (this.depth = t.length / 3 - 1));
    }
    resolveDepth(e) {
      return e == null ? this.depth : e < 0 ? this.depth + e : e;
    }
    get parent() {
      return this.node(this.depth);
    }
    get doc() {
      return this.node(0);
    }
    node(e) {
      return this.path[this.resolveDepth(e) * 3];
    }
    index(e) {
      return this.path[this.resolveDepth(e) * 3 + 1];
    }
    indexAfter(e) {
      return ((e = this.resolveDepth(e)), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1));
    }
    start(e) {
      return ((e = this.resolveDepth(e)), e == 0 ? 0 : this.path[e * 3 - 1] + 1);
    }
    end(e) {
      return ((e = this.resolveDepth(e)), this.start(e) + this.node(e).content.size);
    }
    before(e) {
      if (((e = this.resolveDepth(e)), !e)) throw RangeError(`There is no position before the top-level node`);
      return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
    }
    after(e) {
      if (((e = this.resolveDepth(e)), !e)) throw RangeError(`There is no position after the top-level node`);
      return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
    }
    get textOffset() {
      return this.pos - this.path[this.path.length - 1];
    }
    get nodeAfter() {
      let e = this.parent,
        t = this.index(this.depth);
      if (t == e.childCount) return null;
      let n = this.pos - this.path[this.path.length - 1],
        r = e.child(t);
      return n ? e.child(t).cut(n) : r;
    }
    get nodeBefore() {
      let e = this.index(this.depth),
        t = this.pos - this.path[this.path.length - 1];
      return t ? this.parent.child(e).cut(0, t) : e == 0 ? null : this.parent.child(e - 1);
    }
    posAtIndex(e, t) {
      t = this.resolveDepth(t);
      let n = this.path[t * 3],
        r = t == 0 ? 0 : this.path[t * 3 - 1] + 1;
      for (let t = 0; t < e; t++) r += n.child(t).nodeSize;
      return r;
    }
    marks() {
      let e = this.parent,
        t = this.index();
      if (e.content.size == 0) return _.none;
      if (this.textOffset) return e.child(t).marks;
      let n = e.maybeChild(t - 1),
        r = e.maybeChild(t);
      if (!n) {
        let e = n;
        ((n = r), (r = e));
      }
      let i = n.marks;
      for (var a = 0; a < i.length; a++) i[a].type.spec.inclusive === !1 && (!r || !i[a].isInSet(r.marks)) && (i = i[a--].removeFromSet(i));
      return i;
    }
    marksAcross(e) {
      let t = this.parent.maybeChild(this.index());
      if (!t || !t.isInline) return null;
      let n = t.marks,
        r = e.parent.maybeChild(e.index());
      for (var i = 0; i < n.length; i++) n[i].type.spec.inclusive === !1 && (!r || !n[i].isInSet(r.marks)) && (n = n[i--].removeFromSet(n));
      return n;
    }
    sharedDepth(e) {
      for (let t = this.depth; t > 0; t--) if (this.start(t) <= e && this.end(t) >= e) return t;
      return 0;
    }
    blockRange(e = this, t) {
      if (e.pos < this.pos) return e.blockRange(this);
      for (let n = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); n >= 0; n--)
        if (e.pos <= this.end(n) && (!t || t(this.node(n)))) return new ge(this, e, n);
      return null;
    }
    sameParent(e) {
      return this.pos - this.parentOffset == e.pos - e.parentOffset;
    }
    max(e) {
      return e.pos > this.pos ? e : this;
    }
    min(e) {
      return e.pos < this.pos ? e : this;
    }
    toString() {
      let e = ``;
      for (let t = 1; t <= this.depth; t++) e += (e ? `/` : ``) + this.node(t).type.name + `_` + this.index(t - 1);
      return e + `:` + this.parentOffset;
    }
    static resolve(t, n) {
      if (!(n >= 0 && n <= t.content.size)) throw RangeError(`Position ` + n + ` out of range`);
      let r = [],
        i = 0,
        a = n;
      for (let e = t; ;) {
        let { index: t, offset: n } = e.content.findIndex(a),
          o = a - n;
        if ((r.push(e, t, i + n), !o || ((e = e.child(t)), e.isText))) break;
        ((a = o - 1), (i += n + 1));
      }
      return new e(n, r, a);
    }
    static resolveCached(t, n) {
      let r = he.get(t);
      if (r)
        for (let e = 0; e < r.elts.length; e++) {
          let t = r.elts[e];
          if (t.pos == n) return t;
        }
      else he.set(t, (r = new pe()));
      let i = (r.elts[r.i] = e.resolve(t, n));
      return ((r.i = (r.i + 1) % me), i);
    }
  },
  pe = class {
    constructor() {
      ((this.elts = []), (this.i = 0));
    }
  },
  me = 12,
  he = new WeakMap(),
  ge = class {
    constructor(e, t, n) {
      ((this.$from = e), (this.$to = t), (this.depth = n));
    }
    get start() {
      return this.$from.before(this.depth + 1);
    }
    get end() {
      return this.$to.after(this.depth + 1);
    }
    get parent() {
      return this.$from.node(this.depth);
    }
    get startIndex() {
      return this.$from.index(this.depth);
    }
    get endIndex() {
      return this.$to.indexAfter(this.depth);
    }
  },
  _e = Object.create(null),
  b = class e {
    constructor(e, t, n, r = _.none) {
      ((this.type = e), (this.attrs = t), (this.marks = r), (this.content = n || p.empty));
    }
    get children() {
      return this.content.content;
    }
    get nodeSize() {
      return this.isLeaf ? 1 : 2 + this.content.size;
    }
    get childCount() {
      return this.content.childCount;
    }
    child(e) {
      return this.content.child(e);
    }
    maybeChild(e) {
      return this.content.maybeChild(e);
    }
    forEach(e) {
      this.content.forEach(e);
    }
    nodesBetween(e, t, n, r = 0) {
      this.content.nodesBetween(e, t, n, r, this);
    }
    descendants(e) {
      this.nodesBetween(0, this.content.size, e);
    }
    get textContent() {
      return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, ``);
    }
    textBetween(e, t, n, r) {
      return this.content.textBetween(e, t, n, r);
    }
    get firstChild() {
      return this.content.firstChild;
    }
    get lastChild() {
      return this.content.lastChild;
    }
    eq(e) {
      return this == e || (this.sameMarkup(e) && this.content.eq(e.content));
    }
    sameMarkup(e) {
      return this.hasMarkup(e.type, e.attrs, e.marks);
    }
    hasMarkup(e, t, n) {
      return this.type == e && g(this.attrs, t || e.defaultAttrs || _e) && _.sameSet(this.marks, n || _.none);
    }
    copy(t = null) {
      return t == this.content ? this : new e(this.type, this.attrs, t, this.marks);
    }
    mark(t) {
      return t == this.marks ? this : new e(this.type, this.attrs, this.content, t);
    }
    cut(e, t = this.content.size) {
      return e == 0 && t == this.content.size ? this : this.copy(this.content.cut(e, t));
    }
    slice(e, t = this.content.size, n = !1) {
      if (e == t) return y.empty;
      let r = this.resolve(e),
        i = this.resolve(t),
        a = n ? 0 : r.sharedDepth(t),
        o = r.start(a);
      return new y(r.node(a).content.cut(r.pos - o, i.pos - o), r.depth - a, i.depth - a);
    }
    replace(e, t, n) {
      return ne(this.resolve(e), this.resolve(t), n);
    }
    nodeAt(e) {
      for (let t = this; ;) {
        let { index: n, offset: r } = t.content.findIndex(e);
        if (((t = t.maybeChild(n)), !t)) return null;
        if (r == e || t.isText) return t;
        e -= r + 1;
      }
    }
    childAfter(e) {
      let { index: t, offset: n } = this.content.findIndex(e);
      return { node: this.content.maybeChild(t), index: t, offset: n };
    }
    childBefore(e) {
      if (e == 0) return { node: null, index: 0, offset: 0 };
      let { index: t, offset: n } = this.content.findIndex(e);
      if (n < e) return { node: this.content.child(t), index: t, offset: n };
      let r = this.content.child(t - 1);
      return { node: r, index: t - 1, offset: n - r.nodeSize };
    }
    resolve(e) {
      return fe.resolveCached(this, e);
    }
    resolveNoCache(e) {
      return fe.resolve(this, e);
    }
    rangeHasMark(e, t, n) {
      let r = !1;
      return (t > e && this.nodesBetween(e, t, (e) => (n.isInSet(e.marks) && (r = !0), !r)), r);
    }
    get isBlock() {
      return this.type.isBlock;
    }
    get isTextblock() {
      return this.type.isTextblock;
    }
    get inlineContent() {
      return this.type.inlineContent;
    }
    get isInline() {
      return this.type.isInline;
    }
    get isText() {
      return this.type.isText;
    }
    get isLeaf() {
      return this.type.isLeaf;
    }
    get isAtom() {
      return this.type.isAtom;
    }
    toString() {
      if (this.type.spec.toDebugString) return this.type.spec.toDebugString(this);
      let e = this.type.name;
      return (this.content.size && (e += `(` + this.content.toStringInner() + `)`), ye(this.marks, e));
    }
    contentMatchAt(e) {
      let t = this.type.contentMatch.matchFragment(this.content, 0, e);
      if (!t) throw Error(`Called contentMatchAt on a node with invalid content`);
      return t;
    }
    canReplace(e, t, n = p.empty, r = 0, i = n.childCount) {
      let a = this.contentMatchAt(e).matchFragment(n, r, i),
        o = a && a.matchFragment(this.content, t);
      if (!o || !o.validEnd) return !1;
      for (let e = r; e < i; e++) if (!this.type.allowsMarks(n.child(e).marks)) return !1;
      return !0;
    }
    canReplaceWith(e, t, n, r) {
      if (r && !this.type.allowsMarks(r)) return !1;
      let i = this.contentMatchAt(e).matchType(n),
        a = i && i.matchFragment(this.content, t);
      return a ? a.validEnd : !1;
    }
    canAppend(e) {
      return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
    }
    check() {
      (this.type.checkContent(this.content), be(this.type.attrs, this.attrs, `node`, this.type.name));
      let e = _.none;
      for (let t = 0; t < this.marks.length; t++) {
        let n = this.marks[t];
        (be(n.type.attrs, n.attrs, `mark`, n.type.name), (e = n.addToSet(e)));
      }
      if (!_.sameSet(e, this.marks)) throw RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((e) => e.type.name)}`);
      this.content.forEach((e) => e.check());
    }
    toJSON() {
      let e = { type: this.type.name };
      for (let t in this.attrs) {
        e.attrs = this.attrs;
        break;
      }
      return (this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((e) => e.toJSON())), e);
    }
    static fromJSON(e, t) {
      if (!t) throw RangeError(`Invalid input for Node.fromJSON`);
      let n;
      if (t.marks) {
        if (!Array.isArray(t.marks)) throw RangeError(`Invalid mark data for Node.fromJSON`);
        n = t.marks.map(e.markFromJSON);
      }
      if (t.type == `text`) {
        if (typeof t.text != `string`) throw RangeError(`Invalid text node in JSON`);
        return e.text(t.text, n);
      }
      let r = p.fromJSON(e, t.content);
      return e.nodeType(t.type).create(t.attrs, r, n);
    }
  };
b.prototype.text = void 0;
var ve = class e extends b {
  constructor(e, t, n, r) {
    if ((super(e, t, null, r), !n)) throw RangeError(`Empty text nodes are not allowed`);
    this.text = n;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : ye(this.marks, JSON.stringify(this.text));
  }
  get textContent() {
    return this.text;
  }
  textBetween(e, t) {
    return this.text.slice(e, t);
  }
  get nodeSize() {
    return this.text.length;
  }
  mark(t) {
    return t == this.marks ? this : new e(this.type, this.attrs, this.text, t);
  }
  withText(t) {
    return t == this.text ? this : new e(this.type, this.attrs, t, this.marks);
  }
  cut(e = 0, t = this.text.length) {
    return e == 0 && t == this.text.length ? this : this.withText(this.text.slice(e, t));
  }
  eq(e) {
    return this.sameMarkup(e) && this.text == e.text;
  }
  toJSON() {
    let e = super.toJSON();
    return ((e.text = this.text), e);
  }
};
function ye(e, t) {
  for (let n = e.length - 1; n >= 0; n--) t = e[n].type.name + `(` + t + `)`;
  return t;
}
function be(e, t, n, r) {
  for (let i in t) if (!(i in e)) throw RangeError(`Unsupported attribute ${i} for ${n} of type ${r}`);
  for (let n in e) e[n].validate && e[n].validate(t[n]);
}
var xe = class e {
  constructor(e) {
    ((this.validEnd = e), (this.next = []), (this.wrapCache = []));
  }
  static parse(t, n) {
    let r = new Se(t, n);
    if (r.next == null) return e.empty;
    let i = Ce(r);
    r.next && r.err(`Unexpected trailing text`);
    let a = Ne(Ae(i));
    return (Pe(a, r), a);
  }
  matchType(e) {
    for (let t = 0; t < this.next.length; t++) if (this.next[t].type == e) return this.next[t].next;
    return null;
  }
  matchFragment(e, t = 0, n = e.childCount) {
    let r = this;
    for (let i = t; r && i < n; i++) r = r.matchType(e.child(i).type);
    return r;
  }
  get inlineContent() {
    return this.next.length != 0 && this.next[0].type.isInline;
  }
  get defaultType() {
    for (let e = 0; e < this.next.length; e++) {
      let { type: t } = this.next[e];
      if (!(t.isText || t.hasRequiredAttrs())) return t;
    }
    return null;
  }
  compatible(e) {
    for (let t = 0; t < this.next.length; t++) for (let n = 0; n < e.next.length; n++) if (this.next[t].type == e.next[n].type) return !0;
    return !1;
  }
  fillBefore(e, t = !1, n = 0) {
    let r = [this];
    function i(a, o) {
      let s = a.matchFragment(e, n);
      if (s && (!t || s.validEnd)) return p.from(o.map((e) => e.createAndFill()));
      for (let e = 0; e < a.next.length; e++) {
        let { type: t, next: n } = a.next[e];
        if (!(t.isText || t.hasRequiredAttrs()) && r.indexOf(n) == -1) {
          r.push(n);
          let e = i(n, o.concat(t));
          if (e) return e;
        }
      }
      return null;
    }
    return i(this, []);
  }
  findWrapping(e) {
    for (let t = 0; t < this.wrapCache.length; t += 2) if (this.wrapCache[t] == e) return this.wrapCache[t + 1];
    let t = this.computeWrapping(e);
    return (this.wrapCache.push(e, t), t);
  }
  computeWrapping(e) {
    let t = Object.create(null),
      n = [{ match: this, type: null, via: null }];
    for (; n.length;) {
      let r = n.shift(),
        i = r.match;
      if (i.matchType(e)) {
        let e = [];
        for (let t = r; t.type; t = t.via) e.push(t.type);
        return e.reverse();
      }
      for (let e = 0; e < i.next.length; e++) {
        let { type: a, next: o } = i.next[e];
        !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in t) && (!r.type || o.validEnd) && (n.push({ match: a.contentMatch, type: a, via: r }), (t[a.name] = !0));
      }
    }
    return null;
  }
  get edgeCount() {
    return this.next.length;
  }
  edge(e) {
    if (e >= this.next.length) throw RangeError(`There's no ${e}th edge in this content match`);
    return this.next[e];
  }
  toString() {
    let e = [];
    function t(n) {
      e.push(n);
      for (let r = 0; r < n.next.length; r++) e.indexOf(n.next[r].next) == -1 && t(n.next[r].next);
    }
    return (
      t(this),
      e.map((t, n) => {
        let r = n + (t.validEnd ? `*` : ` `) + ` `;
        for (let n = 0; n < t.next.length; n++) r += (n ? `, ` : ``) + t.next[n].type.name + `->` + e.indexOf(t.next[n].next);
        return r;
      }).join(`
`)
    );
  }
};
xe.empty = new xe(!0);
var Se = class {
  constructor(e, t) {
    ((this.string = e),
      (this.nodeTypes = t),
      (this.inline = null),
      (this.pos = 0),
      (this.tokens = e.split(/\s*(?=\b|\W|$)/)),
      this.tokens[this.tokens.length - 1] == `` && this.tokens.pop(),
      this.tokens[0] == `` && this.tokens.shift());
  }
  get next() {
    return this.tokens[this.pos];
  }
  eat(e) {
    return this.next == e && (this.pos++ || !0);
  }
  err(e) {
    throw SyntaxError(e + ` (in content expression '` + this.string + `')`);
  }
};
function Ce(e) {
  let t = [];
  do t.push(we(e));
  while (e.eat(`|`));
  return t.length == 1 ? t[0] : { type: `choice`, exprs: t };
}
function we(e) {
  let t = [];
  do t.push(Te(e));
  while (e.next && e.next != `)` && e.next != `|`);
  return t.length == 1 ? t[0] : { type: `seq`, exprs: t };
}
function Te(e) {
  let t = ke(e);
  for (;;)
    if (e.eat(`+`)) t = { type: `plus`, expr: t };
    else if (e.eat(`*`)) t = { type: `star`, expr: t };
    else if (e.eat(`?`)) t = { type: `opt`, expr: t };
    else if (e.eat(`{`)) t = De(e, t);
    else break;
  return t;
}
function Ee(e) {
  /\D/.test(e.next) && e.err(`Expected number, got '` + e.next + `'`);
  let t = Number(e.next);
  return (e.pos++, t);
}
function De(e, t) {
  let n = Ee(e),
    r = n;
  return (e.eat(`,`) && (r = e.next == `}` ? -1 : Ee(e)), e.eat(`}`) || e.err(`Unclosed braced range`), { type: `range`, min: n, max: r, expr: t });
}
function Oe(e, t) {
  let n = e.nodeTypes,
    r = n[t];
  if (r) return [r];
  let i = [];
  for (let e in n) {
    let r = n[e];
    r.isInGroup(t) && i.push(r);
  }
  return (i.length == 0 && e.err(`No node type or group '` + t + `' found`), i);
}
function ke(e) {
  if (e.eat(`(`)) {
    let t = Ce(e);
    return (e.eat(`)`) || e.err(`Missing closing paren`), t);
  }
  if (/\W/.test(e.next)) e.err(`Unexpected token '` + e.next + `'`);
  else {
    let t = Oe(e, e.next).map(
      (t) => (e.inline == null ? (e.inline = t.isInline) : e.inline != t.isInline && e.err(`Mixing inline and block content`), { type: `name`, value: t }),
    );
    return (e.pos++, t.length == 1 ? t[0] : { type: `choice`, exprs: t });
  }
}
function Ae(e) {
  let t = [[]];
  return (i(a(e, 0), n()), t);
  function n() {
    return t.push([]) - 1;
  }
  function r(e, n, r) {
    let i = { term: r, to: n };
    return (t[e].push(i), i);
  }
  function i(e, t) {
    e.forEach((e) => (e.to = t));
  }
  function a(e, t) {
    if (e.type == `choice`) return e.exprs.reduce((e, n) => e.concat(a(n, t)), []);
    if (e.type == `seq`)
      for (let r = 0; ; r++) {
        let o = a(e.exprs[r], t);
        if (r == e.exprs.length - 1) return o;
        i(o, (t = n()));
      }
    else if (e.type == `star`) {
      let o = n();
      return (r(t, o), i(a(e.expr, o), o), [r(o)]);
    } else if (e.type == `plus`) {
      let o = n();
      return (i(a(e.expr, t), o), i(a(e.expr, o), o), [r(o)]);
    } else if (e.type == `opt`) return [r(t)].concat(a(e.expr, t));
    else if (e.type == `range`) {
      let o = t;
      for (let t = 0; t < e.min; t++) {
        let t = n();
        (i(a(e.expr, o), t), (o = t));
      }
      if (e.max == -1) i(a(e.expr, o), o);
      else
        for (let t = e.min; t < e.max; t++) {
          let t = n();
          (r(o, t), i(a(e.expr, o), t), (o = t));
        }
      return [r(o)];
    } else if (e.type == `name`) return [r(t, void 0, e.value)];
    else throw Error(`Unknown expr type`);
  }
}
function je(e, t) {
  return t - e;
}
function Me(e, t) {
  let n = [];
  return (r(t), n.sort(je));
  function r(t) {
    let i = e[t];
    if (i.length == 1 && !i[0].term) return r(i[0].to);
    n.push(t);
    for (let e = 0; e < i.length; e++) {
      let { term: t, to: a } = i[e];
      !t && n.indexOf(a) == -1 && r(a);
    }
  }
}
function Ne(e) {
  let t = Object.create(null);
  return n(Me(e, 0));
  function n(r) {
    let i = [];
    r.forEach((t) => {
      e[t].forEach(({ term: t, to: n }) => {
        if (!t) return;
        let r;
        for (let e = 0; e < i.length; e++) i[e][0] == t && (r = i[e][1]);
        Me(e, n).forEach((e) => {
          (r || i.push([t, (r = [])]), r.indexOf(e) == -1 && r.push(e));
        });
      });
    });
    let a = (t[r.join(`,`)] = new xe(r.indexOf(e.length - 1) > -1));
    for (let e = 0; e < i.length; e++) {
      let r = i[e][1].sort(je);
      a.next.push({ type: i[e][0], next: t[r.join(`,`)] || n(r) });
    }
    return a;
  }
}
function Pe(e, t) {
  for (let n = 0, r = [e]; n < r.length; n++) {
    let e = r[n],
      i = !e.validEnd,
      a = [];
    for (let t = 0; t < e.next.length; t++) {
      let { type: n, next: o } = e.next[t];
      (a.push(n.name), i && !(n.isText || n.hasRequiredAttrs()) && (i = !1), r.indexOf(o) == -1 && r.push(o));
    }
    i && t.err(`Only non-generatable nodes (` + a.join(`, `) + `) in a required position (see https://prosemirror.net/docs/guide/#generatable)`);
  }
}
function Fe(e) {
  let t = Object.create(null);
  for (let n in e) {
    let r = e[n];
    if (!r.hasDefault) return null;
    t[n] = r.default;
  }
  return t;
}
function Ie(e, t) {
  let n = Object.create(null);
  for (let r in e) {
    let i = e[r],
      a = t && t[r];
    if (a === void 0) {
      if (i.hasDefault) a = i.default;
      else throw RangeError(`No value supplied for attribute ` + r);
    } else i.validate && i.validate(a);
    n[r] = a;
  }
  return n;
}
function Le(e, t) {
  let n = Object.create(null);
  if (t) for (let r in t) n[r] = new Be(e, r, t[r]);
  return n;
}
var Re = class e {
  constructor(e, t, n) {
    ((this.name = e),
      (this.schema = t),
      (this.spec = n),
      (this.markSet = null),
      (this.groups = n.group ? n.group.split(` `) : []),
      (this.attrs = Le(e, n.attrs)),
      (this.defaultAttrs = Fe(this.attrs)),
      (this.contentMatch = null),
      (this.inlineContent = null),
      (this.isBlock = !(n.inline || e == `text`)),
      (this.isText = e == `text`));
  }
  get isInline() {
    return !this.isBlock;
  }
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  get isLeaf() {
    return this.contentMatch == xe.empty;
  }
  get isAtom() {
    return this.isLeaf || !!this.spec.atom;
  }
  isInGroup(e) {
    return this.groups.indexOf(e) > -1;
  }
  get whitespace() {
    return this.spec.whitespace || (this.spec.code ? `pre` : `normal`);
  }
  hasRequiredAttrs() {
    for (let e in this.attrs) if (this.attrs[e].isRequired) return !0;
    return !1;
  }
  compatibleContent(e) {
    return this == e || this.contentMatch.compatible(e.contentMatch);
  }
  computeAttrs(e) {
    return !e && this.defaultAttrs ? this.defaultAttrs : Ie(this.attrs, e);
  }
  create(e = null, t, n) {
    if (this.isText) throw Error(`NodeType.create can't construct text nodes`);
    return new b(this, this.computeAttrs(e), p.from(t), _.setFrom(n));
  }
  createChecked(e = null, t, n) {
    return ((t = p.from(t)), this.checkContent(t), new b(this, this.computeAttrs(e), t, _.setFrom(n)));
  }
  createAndFill(e = null, t, n) {
    if (((e = this.computeAttrs(e)), (t = p.from(t)), t.size)) {
      let e = this.contentMatch.fillBefore(t);
      if (!e) return null;
      t = e.append(t);
    }
    let r = this.contentMatch.matchFragment(t),
      i = r && r.fillBefore(p.empty, !0);
    return i ? new b(this, e, t.append(i), _.setFrom(n)) : null;
  }
  validContent(e) {
    let t = this.contentMatch.matchFragment(e);
    if (!t || !t.validEnd) return !1;
    for (let t = 0; t < e.childCount; t++) if (!this.allowsMarks(e.child(t).marks)) return !1;
    return !0;
  }
  checkContent(e) {
    if (!this.validContent(e)) throw RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
  }
  checkAttrs(e) {}
  allowsMarkType(e) {
    return this.markSet == null || this.markSet.indexOf(e) > -1;
  }
  allowsMarks(e) {
    if (this.markSet == null) return !0;
    for (let t = 0; t < e.length; t++) if (!this.allowsMarkType(e[t].type)) return !1;
    return !0;
  }
  allowedMarks(e) {
    if (this.markSet == null) return e;
    let t;
    for (let n = 0; n < e.length; n++) this.allowsMarkType(e[n].type) ? t && t.push(e[n]) : (t ||= e.slice(0, n));
    return t ? (t.length ? t : _.none) : e;
  }
  static compile(t, n) {
    let r = Object.create(null);
    t.forEach((t, i) => (r[t] = new e(t, n, i)));
    let i = n.spec.topNode || `doc`;
    if (!r[i]) throw RangeError(`Schema is missing its top node type ('` + i + `')`);
    if (!r.text) throw RangeError(`Every schema needs a 'text' type`);
    for (let e in r.text.attrs) throw RangeError(`The text node type should not have attributes`);
    return r;
  }
};
function ze(e, t, n) {
  let r = n.split(`|`);
  return (n) => {
    let i = n === null ? `null` : typeof n;
    if (r.indexOf(i) < 0) throw RangeError(`Expected value of type ${r} for attribute ${t} on type ${e}, got ${i}`);
  };
}
var Be = class {
    constructor(e, t, n) {
      ((this.hasDefault = Object.prototype.hasOwnProperty.call(n, `default`)),
        (this.default = n.default),
        (this.validate = typeof n.validate == `string` ? ze(e, t, n.validate) : n.validate));
    }
    get isRequired() {
      return !this.hasDefault;
    }
  },
  Ve = class e {
    constructor(e, t, n, r) {
      ((this.name = e), (this.rank = t), (this.schema = n), (this.spec = r), (this.attrs = Le(e, r.attrs)), (this.excluded = null));
      let i = Fe(this.attrs);
      this.instance = i ? new _(this, i) : null;
    }
    create(e = null) {
      return !e && this.instance ? this.instance : new _(this, Ie(this.attrs, e));
    }
    static compile(t, n) {
      let r = Object.create(null),
        i = 0;
      return (t.forEach((t, a) => (r[t] = new e(t, i++, n, a))), r);
    }
    removeFromSet(e) {
      for (var t = 0; t < e.length; t++) e[t].type == this && ((e = e.slice(0, t).concat(e.slice(t + 1))), t--);
      return e;
    }
    isInSet(e) {
      for (let t = 0; t < e.length; t++) if (e[t].type == this) return e[t];
    }
    excludes(e) {
      return this.excluded.indexOf(e) > -1;
    }
  },
  He = class {
    constructor(e) {
      ((this.linebreakReplacement = null), (this.cached = Object.create(null)));
      let t = (this.spec = {});
      for (let n in e) t[n] = e[n];
      ((t.nodes = c.from(e.nodes)),
        (t.marks = c.from(e.marks || {})),
        (this.nodes = Re.compile(this.spec.nodes, this)),
        (this.marks = Ve.compile(this.spec.marks, this)));
      let n = Object.create(null);
      for (let e in this.nodes) {
        if (e in this.marks) throw RangeError(e + ` can not be both a node and a mark`);
        let t = this.nodes[e],
          r = t.spec.content || ``,
          i = t.spec.marks;
        if (((t.contentMatch = n[r] || (n[r] = xe.parse(r, this.nodes))), (t.inlineContent = t.contentMatch.inlineContent), t.spec.linebreakReplacement)) {
          if (this.linebreakReplacement) throw RangeError(`Multiple linebreak nodes defined`);
          if (!t.isInline || !t.isLeaf) throw RangeError(`Linebreak replacement nodes must be inline leaf nodes`);
          this.linebreakReplacement = t;
        }
        t.markSet = i == `_` ? null : i ? Ue(this, i.split(` `)) : i == `` || !t.inlineContent ? [] : null;
      }
      for (let e in this.marks) {
        let t = this.marks[e],
          n = t.spec.excludes;
        t.excluded = n == null ? [t] : n == `` ? [] : Ue(this, n.split(` `));
      }
      ((this.nodeFromJSON = (e) => b.fromJSON(this, e)),
        (this.markFromJSON = (e) => _.fromJSON(this, e)),
        (this.topNodeType = this.nodes[this.spec.topNode || `doc`]),
        (this.cached.wrappings = Object.create(null)));
    }
    node(e, t = null, n, r) {
      if (typeof e == `string`) e = this.nodeType(e);
      else if (!(e instanceof Re)) throw RangeError(`Invalid node type: ` + e);
      else if (e.schema != this) throw RangeError(`Node type from different schema used (` + e.name + `)`);
      return e.createChecked(t, n, r);
    }
    text(e, t) {
      let n = this.nodes.text;
      return new ve(n, n.defaultAttrs, e, _.setFrom(t));
    }
    mark(e, t) {
      return (typeof e == `string` && (e = this.marks[e]), e.create(t));
    }
    nodeType(e) {
      let t = this.nodes[e];
      if (!t) throw RangeError(`Unknown node type: ` + e);
      return t;
    }
  };
function Ue(e, t) {
  let n = [];
  for (let r = 0; r < t.length; r++) {
    let i = t[r],
      a = e.marks[i],
      o = a;
    if (a) n.push(a);
    else
      for (let t in e.marks) {
        let r = e.marks[t];
        (i == `_` || (r.spec.group && r.spec.group.split(` `).indexOf(i) > -1)) && n.push((o = r));
      }
    if (!o) throw SyntaxError(`Unknown mark type: '` + t[r] + `'`);
  }
  return n;
}
function We(e) {
  return e.tag != null;
}
function Ge(e) {
  return e.style != null;
}
var Ke = class e {
    constructor(e, t) {
      ((this.schema = e), (this.rules = t), (this.tags = []), (this.styles = []));
      let n = (this.matchedStyles = []);
      (t.forEach((e) => {
        if (We(e)) this.tags.push(e);
        else if (Ge(e)) {
          let t = /[^=]*/.exec(e.style)[0];
          (n.indexOf(t) < 0 && n.push(t), this.styles.push(e));
        }
      }),
        (this.normalizeLists = !this.tags.some((t) => {
          if (!/^(ul|ol)\b/.test(t.tag) || !t.node) return !1;
          let n = e.nodes[t.node];
          return n.contentMatch.matchType(n);
        })));
    }
    parse(e, t = {}) {
      let n = new tt(this, t, !1);
      return (n.addAll(e, _.none, t.from, t.to), n.finish());
    }
    parseSlice(e, t = {}) {
      let n = new tt(this, t, !0);
      return (n.addAll(e, _.none, t.from, t.to), y.maxOpen(n.finish()));
    }
    matchTag(e, t, n) {
      for (let r = n ? this.tags.indexOf(n) + 1 : 0; r < this.tags.length; r++) {
        let n = this.tags[r];
        if (rt(e, n.tag) && (n.namespace === void 0 || e.namespaceURI == n.namespace) && (!n.context || t.matchesContext(n.context))) {
          if (n.getAttrs) {
            let t = n.getAttrs(e);
            if (t === !1) continue;
            n.attrs = t || void 0;
          }
          return n;
        }
      }
    }
    matchStyle(e, t, n, r) {
      for (let i = r ? this.styles.indexOf(r) + 1 : 0; i < this.styles.length; i++) {
        let r = this.styles[i],
          a = r.style;
        if (!(
          a.indexOf(e) != 0 ||
          (r.context && !n.matchesContext(r.context)) ||
          (a.length > e.length && (a.charCodeAt(e.length) != 61 || a.slice(e.length + 1) != t))
        )) {
          if (r.getAttrs) {
            let e = r.getAttrs(t);
            if (e === !1) continue;
            r.attrs = e || void 0;
          }
          return r;
        }
      }
    }
    static schemaRules(e) {
      let t = [];
      function n(e) {
        let n = e.priority == null ? 50 : e.priority,
          r = 0;
        for (; r < t.length; r++) {
          let e = t[r];
          if ((e.priority == null ? 50 : e.priority) < n) break;
        }
        t.splice(r, 0, e);
      }
      for (let t in e.marks) {
        let r = e.marks[t].spec.parseDOM;
        r &&
          r.forEach((e) => {
            (n((e = it(e))), e.mark || e.ignore || e.clearMark || (e.mark = t));
          });
      }
      for (let t in e.nodes) {
        let r = e.nodes[t].spec.parseDOM;
        r &&
          r.forEach((e) => {
            (n((e = it(e))), e.node || e.ignore || e.mark || (e.node = t));
          });
      }
      return t;
    }
    static fromSchema(t) {
      return t.cached.domParser || (t.cached.domParser = new e(t, e.schemaRules(t)));
    }
  },
  qe = {
    address: !0,
    article: !0,
    aside: !0,
    blockquote: !0,
    body: !0,
    canvas: !0,
    dd: !0,
    div: !0,
    dl: !0,
    fieldset: !0,
    figcaption: !0,
    figure: !0,
    footer: !0,
    form: !0,
    h1: !0,
    h2: !0,
    h3: !0,
    h4: !0,
    h5: !0,
    h6: !0,
    header: !0,
    hgroup: !0,
    hr: !0,
    li: !0,
    noscript: !0,
    ol: !0,
    output: !0,
    p: !0,
    pre: !0,
    section: !0,
    table: !0,
    tfoot: !0,
    ul: !0,
  },
  Je = { head: !0, noscript: !0, object: !0, script: !0, style: !0, title: !0 },
  Ye = { ol: !0, ul: !0 },
  Xe = 1,
  Ze = 2,
  Qe = 4;
function $e(e, t, n) {
  return t == null ? (e && e.whitespace == `pre` ? 3 : n & -5) : (t ? Xe : 0) | (t === `full` ? Ze : 0);
}
var et = class {
    constructor(e, t, n, r, i, a) {
      ((this.type = e),
        (this.attrs = t),
        (this.marks = n),
        (this.solid = r),
        (this.options = a),
        (this.content = []),
        (this.activeMarks = _.none),
        (this.match = i || (a & Qe ? null : e.contentMatch)));
    }
    findWrapping(e) {
      if (!this.match) {
        if (!this.type) return [];
        let t = this.type.contentMatch.fillBefore(p.from(e));
        if (t) this.match = this.type.contentMatch.matchFragment(t);
        else {
          let t = this.type.contentMatch,
            n;
          return (n = t.findWrapping(e.type)) ? ((this.match = t), n) : null;
        }
      }
      return this.match.findWrapping(e.type);
    }
    finish(e) {
      if (!(this.options & Xe)) {
        let e = this.content[this.content.length - 1],
          t;
        if (e && e.isText && (t = /[ \t\r\n\u000c]+$/.exec(e.text))) {
          let n = e;
          e.text.length == t[0].length ? this.content.pop() : (this.content[this.content.length - 1] = n.withText(n.text.slice(0, n.text.length - t[0].length)));
        }
      }
      let t = p.from(this.content);
      return (!e && this.match && (t = t.append(this.match.fillBefore(p.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t);
    }
    inlineContext(e) {
      return this.type
        ? this.type.inlineContent
        : this.content.length
          ? this.content[0].isInline
          : e.parentNode && !qe.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
    }
  },
  tt = class {
    constructor(e, t, n) {
      ((this.parser = e), (this.options = t), (this.isOpen = n), (this.open = 0), (this.localPreserveWS = !1));
      let r = t.topNode,
        i,
        a = $e(null, t.preserveWhitespace, 0) | (n ? Qe : 0);
      ((i = r
        ? new et(r.type, r.attrs, _.none, !0, t.topMatch || r.type.contentMatch, a)
        : n
          ? new et(null, null, _.none, !0, null, a)
          : new et(e.schema.topNodeType, null, _.none, !0, null, a)),
        (this.nodes = [i]),
        (this.find = t.findPositions),
        (this.needsBlock = !1));
    }
    get top() {
      return this.nodes[this.open];
    }
    addDOM(e, t) {
      e.nodeType == 3 ? this.addTextNode(e, t) : e.nodeType == 1 && this.addElement(e, t);
    }
    addTextNode(e, t) {
      let n = e.nodeValue,
        r = this.top,
        i = r.options & Ze ? `full` : this.localPreserveWS || (r.options & Xe) > 0,
        { schema: a } = this.parser;
      if (i === `full` || r.inlineContext(e) || /[^ \t\r\n\u000c]/.test(n)) {
        if (!i) {
          if (((n = n.replace(/[ \t\r\n\u000c]+/g, ` `)), /^[ \t\r\n\u000c]/.test(n) && this.open == this.nodes.length - 1)) {
            let t = r.content[r.content.length - 1],
              i = e.previousSibling;
            (!t || (i && i.nodeName == `BR`) || (t.isText && /[ \t\r\n\u000c]$/.test(t.text))) && (n = n.slice(1));
          }
        } else if (i === `full`)
          n = n.replace(
            /\r\n?/g,
            `
`,
          );
        else if (a.linebreakReplacement && /[\r\n]/.test(n) && this.top.findWrapping(a.linebreakReplacement.create())) {
          let e = n.split(/\r?\n|\r/);
          for (let n = 0; n < e.length; n++) (n && this.insertNode(a.linebreakReplacement.create(), t, !0), e[n] && this.insertNode(a.text(e[n]), t, !/\S/.test(e[n])));
          n = ``;
        } else n = n.replace(/\r?\n|\r/g, ` `);
        (n && this.insertNode(a.text(n), t, !/\S/.test(n)), this.findInText(e));
      } else this.findInside(e);
    }
    addElement(e, t, n) {
      let r = this.localPreserveWS,
        i = this.top;
      (e.tagName == `PRE` || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
      let a = e.nodeName.toLowerCase(),
        o;
      Ye.hasOwnProperty(a) && this.parser.normalizeLists && nt(e);
      let s = (this.options.ruleFromNode && this.options.ruleFromNode(e)) || (o = this.parser.matchTag(e, this, n));
      out: if (s ? s.ignore : Je.hasOwnProperty(a)) (this.findInside(e), this.ignoreFallback(e, t));
      else if (!s || s.skip || s.closeParent) {
        s && s.closeParent ? (this.open = Math.max(0, this.open - 1)) : s && s.skip.nodeType && (e = s.skip);
        let n,
          r = this.needsBlock;
        if (qe.hasOwnProperty(a)) (i.content.length && i.content[0].isInline && this.open && (this.open--, (i = this.top)), (n = !0), i.type || (this.needsBlock = !0));
        else if (!e.firstChild) {
          this.leafFallback(e, t);
          break out;
        }
        let o = s && s.skip ? t : this.readStyles(e, t);
        (o && this.addAll(e, o), n && this.sync(i), (this.needsBlock = r));
      } else {
        let n = this.readStyles(e, t);
        n && this.addElementByRule(e, s, n, s.consuming === !1 ? o : void 0);
      }
      this.localPreserveWS = r;
    }
    leafFallback(e, t) {
      e.nodeName == `BR` &&
        this.top.type &&
        this.top.type.inlineContent &&
        this.addTextNode(
          e.ownerDocument.createTextNode(`
`),
          t,
        );
    }
    ignoreFallback(e, t) {
      e.nodeName == `BR` && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text(`-`), t, !0);
    }
    readStyles(e, t) {
      let n = e.style;
      if (n && n.length)
        for (let e = 0; e < this.parser.matchedStyles.length; e++) {
          let r = this.parser.matchedStyles[e],
            i = n.getPropertyValue(r);
          if (i)
            for (let e; ;) {
              let n = this.parser.matchStyle(r, i, this, e);
              if (!n) break;
              if (n.ignore) return null;
              if (((t = n.clearMark ? t.filter((e) => !n.clearMark(e)) : t.concat(this.parser.schema.marks[n.mark].create(n.attrs))), n.consuming === !1)) e = n;
              else break;
            }
        }
      return t;
    }
    addElementByRule(e, t, n, r) {
      let i, a;
      if (t.node) {
        if (((a = this.parser.schema.nodes[t.node]), a.isLeaf)) this.insertNode(a.create(t.attrs), n, e.nodeName == `BR`) || this.leafFallback(e, n);
        else {
          let e = this.enter(a, t.attrs || null, n, t.preserveWhitespace);
          e && ((i = !0), (n = e));
        }
      } else {
        let e = this.parser.schema.marks[t.mark];
        n = n.concat(e.create(t.attrs));
      }
      let o = this.top;
      if (a && a.isLeaf) this.findInside(e);
      else if (r) this.addElement(e, n, r);
      else if (t.getContent) (this.findInside(e), t.getContent(e, this.parser.schema).forEach((e) => this.insertNode(e, n, !1)));
      else {
        let r = e;
        (typeof t.contentElement == `string`
          ? (r = e.querySelector(t.contentElement))
          : typeof t.contentElement == `function`
            ? (r = t.contentElement(e))
            : t.contentElement && (r = t.contentElement),
          this.findAround(e, r, !0),
          this.addAll(r, n),
          this.findAround(e, r, !1));
      }
      i && this.sync(o) && this.open--;
    }
    addAll(e, t, n, r) {
      let i = n || 0;
      for (let a = n ? e.childNodes[n] : e.firstChild, o = r == null ? null : e.childNodes[r]; a != o; a = a.nextSibling, ++i)
        (this.findAtPoint(e, i), this.addDOM(a, t));
      this.findAtPoint(e, i);
    }
    findPlace(e, t, n) {
      let r, i;
      for (let t = this.open, a = 0; t >= 0; t--) {
        let o = this.nodes[t],
          s = o.findWrapping(e);
        if (s && (!r || r.length > s.length + a) && ((r = s), (i = o), !s.length)) break;
        if (o.solid) {
          if (n) break;
          a += 2;
        }
      }
      if (!r) return null;
      this.sync(i);
      for (let e = 0; e < r.length; e++) t = this.enterInner(r[e], null, t, !1);
      return t;
    }
    insertNode(e, t, n) {
      if (e.isInline && this.needsBlock && !this.top.type) {
        let e = this.textblockFromContext();
        e && (t = this.enterInner(e, null, t));
      }
      let r = this.findPlace(e, t, n);
      if (r) {
        this.closeExtra();
        let t = this.top;
        t.match &&= t.match.matchType(e.type);
        let n = _.none;
        for (let i of r.concat(e.marks)) (t.type ? t.type.allowsMarkType(i.type) : at(i.type, e.type)) && (n = i.addToSet(n));
        return (t.content.push(e.mark(n)), !0);
      }
      return !1;
    }
    enter(e, t, n, r) {
      let i = this.findPlace(e.create(t), n, !1);
      return ((i &&= this.enterInner(e, t, n, !0, r)), i);
    }
    enterInner(e, t, n, r = !1, i) {
      this.closeExtra();
      let a = this.top;
      a.match = a.match && a.match.matchType(e);
      let o = $e(e, i, a.options);
      a.options & Qe && a.content.length == 0 && (o |= Qe);
      let s = _.none;
      return (
        (n = n.filter((t) => !(a.type ? a.type.allowsMarkType(t.type) : at(t.type, e)) || ((s = t.addToSet(s)), !1))),
        this.nodes.push(new et(e, t, s, r, null, o)),
        this.open++,
        n
      );
    }
    closeExtra(e = !1) {
      let t = this.nodes.length - 1;
      if (t > this.open) {
        for (; t > this.open; t--) this.nodes[t - 1].content.push(this.nodes[t].finish(e));
        this.nodes.length = this.open + 1;
      }
    }
    finish() {
      return ((this.open = 0), this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen)));
    }
    sync(e) {
      for (let t = this.open; t >= 0; t--)
        if (this.nodes[t] == e) return ((this.open = t), !0);
        else this.localPreserveWS && (this.nodes[t].options |= Xe);
      return !1;
    }
    get currentPos() {
      this.closeExtra();
      let e = 0;
      for (let t = this.open; t >= 0; t--) {
        let n = this.nodes[t].content;
        for (let t = n.length - 1; t >= 0; t--) e += n[t].nodeSize;
        t && e++;
      }
      return e;
    }
    findAtPoint(e, t) {
      if (this.find) for (let n = 0; n < this.find.length; n++) this.find[n].node == e && this.find[n].offset == t && (this.find[n].pos = this.currentPos);
    }
    findInside(e) {
      if (this.find)
        for (let t = 0; t < this.find.length; t++) this.find[t].pos == null && e.nodeType == 1 && e.contains(this.find[t].node) && (this.find[t].pos = this.currentPos);
    }
    findAround(e, t, n) {
      if (e != t && this.find)
        for (let r = 0; r < this.find.length; r++)
          this.find[r].pos == null &&
            e.nodeType == 1 &&
            e.contains(this.find[r].node) &&
            t.compareDocumentPosition(this.find[r].node) & (n ? 2 : 4) &&
            (this.find[r].pos = this.currentPos);
    }
    findInText(e) {
      if (this.find)
        for (let t = 0; t < this.find.length; t++) this.find[t].node == e && (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
    }
    matchesContext(e) {
      if (e.indexOf(`|`) > -1) return e.split(/\s*\|\s*/).some(this.matchesContext, this);
      let t = e.split(`/`),
        n = this.options.context,
        r = !this.isOpen && (!n || n.parent.type == this.nodes[0].type),
        i = -(n ? n.depth + 1 : 0) + +!r,
        a = (e, o) => {
          for (; e >= 0; e--) {
            let s = t[e];
            if (s == ``) {
              if (e == t.length - 1 || e == 0) continue;
              for (; o >= i; o--) if (a(e - 1, o)) return !0;
              return !1;
            }
            {
              let e = o > 0 || (o == 0 && r) ? this.nodes[o].type : n && o >= i ? n.node(o - i).type : null;
              if (!e || (e.name != s && !e.isInGroup(s))) return !1;
              o--;
            }
          }
          return !0;
        };
      return a(t.length - 1, this.open);
    }
    textblockFromContext() {
      let e = this.options.context;
      if (e)
        for (let t = e.depth; t >= 0; t--) {
          let n = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
          if (n && n.isTextblock && n.defaultAttrs) return n;
        }
      for (let e in this.parser.schema.nodes) {
        let t = this.parser.schema.nodes[e];
        if (t.isTextblock && t.defaultAttrs) return t;
      }
    }
  };
function nt(e) {
  for (let t = e.firstChild, n = null; t; t = t.nextSibling) {
    let e = t.nodeType == 1 ? t.nodeName.toLowerCase() : null;
    e && Ye.hasOwnProperty(e) && n ? (n.appendChild(t), (t = n)) : e == `li` ? (n = t) : e && (n = null);
  }
}
function rt(e, t) {
  return (e.matches || e.msMatchesSelector || e.webkitMatchesSelector || e.mozMatchesSelector).call(e, t);
}
function it(e) {
  let t = {};
  for (let n in e) t[n] = e[n];
  return t;
}
function at(e, t) {
  let n = t.schema.nodes;
  for (let r in n) {
    let i = n[r];
    if (!i.allowsMarkType(e)) continue;
    let a = [],
      o = (e) => {
        a.push(e);
        for (let n = 0; n < e.edgeCount; n++) {
          let { type: r, next: i } = e.edge(n);
          if (r == t || (a.indexOf(i) < 0 && o(i))) return !0;
        }
      };
    if (o(i.contentMatch)) return !0;
  }
}
var ot = class e {
  constructor(e, t) {
    ((this.nodes = e), (this.marks = t));
  }
  serializeFragment(e, t = {}, n) {
    n ||= ct(t).createDocumentFragment();
    let r = n,
      i = [];
    return (
      e.forEach((e) => {
        if (i.length || e.marks.length) {
          let n = 0,
            a = 0;
          for (; n < i.length && a < e.marks.length;) {
            let t = e.marks[a];
            if (!this.marks[t.type.name]) a++;
            else {
              if (!t.eq(i[n][0]) || t.type.spec.spanning === !1) break;
              (n++, a++);
            }
          }
          for (; n < i.length;) r = i.pop()[1];
          for (; a < e.marks.length;) {
            let n = e.marks[a++],
              o = this.serializeMark(n, e.isInline, t);
            o && (i.push([n, r]), r.appendChild(o.dom), (r = o.contentDOM || o.dom));
          }
        }
        r.appendChild(this.serializeNodeInner(e, t));
      }),
      n
    );
  }
  serializeNodeInner(e, t) {
    if (e.isText) return ct(t).createTextNode(e.text);
    let { dom: n, contentDOM: r } = ft(ct(t), this.nodes[e.type.name](e), null, e.attrs);
    if (r) {
      if (e.isLeaf) throw RangeError(`Content hole not allowed in a leaf node spec`);
      this.serializeFragment(e.content, t, r);
    }
    return n;
  }
  serializeNode(e, t = {}) {
    let n = this.serializeNodeInner(e, t);
    for (let r = e.marks.length - 1; r >= 0; r--) {
      let i = this.serializeMark(e.marks[r], e.isInline, t);
      i && ((i.contentDOM || i.dom).appendChild(n), (n = i.dom));
    }
    return n;
  }
  serializeMark(e, t, n = {}) {
    let r = this.marks[e.type.name];
    return r && ft(ct(n), r(e, t), null, e.attrs);
  }
  static renderSpec(e, t, n = null, r) {
    return typeof t == `string` ? { dom: e.createTextNode(t) } : ft(e, t, n, r);
  }
  static fromSchema(t) {
    return t.cached.domSerializer || (t.cached.domSerializer = new e(this.nodesFromSchema(t), this.marksFromSchema(t)));
  }
  static nodesFromSchema(e) {
    let t = st(e.nodes);
    return ((t.text ||= (e) => e.text), t);
  }
  static marksFromSchema(e) {
    return st(e.marks);
  }
};
function st(e) {
  let t = {};
  for (let n in e) {
    let r = e[n].spec.toDOM;
    r && (t[n] = r);
  }
  return t;
}
function ct(e) {
  return e.document || window.document;
}
var lt = new WeakMap();
function ut(e) {
  let t = lt.get(e);
  return (t === void 0 && lt.set(e, (t = dt(e))), t);
}
function dt(e) {
  let t = null;
  function n(e) {
    if (e && typeof e == `object`) {
      if (Array.isArray(e)) {
        if (typeof e[0] == `string`) ((t ||= []), t.push(e));
        else for (let t = 0; t < e.length; t++) n(e[t]);
      } else for (let t in e) n(e[t]);
    }
  }
  return (n(e), t);
}
function ft(e, t, n, r) {
  if (t.nodeType == 1) return { dom: t };
  if (t.dom && t.dom.nodeType == 1) return t;
  let i = t[0],
    a;
  if (typeof i != `string`) throw RangeError(`Invalid array passed to renderSpec`);
  if (r && (a = ut(r)) && a.indexOf(t) > -1)
    throw RangeError(`Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.`);
  let o = i.indexOf(` `);
  o > 0 && ((n = i.slice(0, o)), (i = i.slice(o + 1)));
  let s,
    c = n ? e.createElementNS(n, i) : e.createElement(i),
    l = t[1],
    u = 1;
  if (l && typeof l == `object` && l.nodeType == null && !Array.isArray(l)) {
    u = 2;
    for (let e in l)
      if (l[e] != null) {
        let t = e.indexOf(` `);
        t > 0 ? c.setAttributeNS(e.slice(0, t), e.slice(t + 1), l[e]) : e == `style` && c.style ? (c.style.cssText = l[e]) : c.setAttribute(e, l[e]);
      }
  }
  for (let i = u; i < t.length; i++) {
    let a = t[i];
    if (a === 0) {
      if (i < t.length - 1 || i > u) throw RangeError(`Content hole must be the only child of its parent node`);
      return { dom: c, contentDOM: c };
    }
    if (typeof a == `string`) c.appendChild(e.createTextNode(a));
    else {
      let { dom: t, contentDOM: i } = ft(e, a, n, r);
      if ((c.appendChild(t), i)) {
        if (s) throw RangeError(`Multiple content holes`);
        s = i;
      }
    }
  }
  return { dom: c, contentDOM: s };
}
var pt = 65535,
  mt = 2 ** 16;
function ht(e, t) {
  return e + t * mt;
}
function gt(e) {
  return e & pt;
}
function _t(e) {
  return (e - (e & pt)) / mt;
}
var vt = 1,
  yt = 2,
  bt = 4,
  xt = 8,
  St = class {
    constructor(e, t, n) {
      ((this.pos = e), (this.delInfo = t), (this.recover = n));
    }
    get deleted() {
      return (this.delInfo & xt) > 0;
    }
    get deletedBefore() {
      return (this.delInfo & 5) > 0;
    }
    get deletedAfter() {
      return (this.delInfo & 6) > 0;
    }
    get deletedAcross() {
      return (this.delInfo & bt) > 0;
    }
  },
  Ct = class e {
    constructor(t, n = !1) {
      if (((this.ranges = t), (this.inverted = n), !t.length && e.empty)) return e.empty;
    }
    recover(e) {
      let t = 0,
        n = gt(e);
      if (!this.inverted) for (let e = 0; e < n; e++) t += this.ranges[e * 3 + 2] - this.ranges[e * 3 + 1];
      return this.ranges[n * 3] + t + _t(e);
    }
    mapResult(e, t = 1) {
      return this._map(e, t, !1);
    }
    map(e, t = 1) {
      return this._map(e, t, !0);
    }
    _map(e, t, n) {
      let r = 0,
        i = this.inverted ? 2 : 1,
        a = this.inverted ? 1 : 2;
      for (let o = 0; o < this.ranges.length; o += 3) {
        let s = this.ranges[o] - (this.inverted ? r : 0);
        if (s > e) break;
        let c = this.ranges[o + i],
          l = this.ranges[o + a],
          u = s + c;
        if (e <= u) {
          let i = c ? (e == s ? -1 : e == u ? 1 : t) : t,
            a = s + r + (i < 0 ? 0 : l);
          if (n) return a;
          let d = e == (t < 0 ? s : u) ? null : ht(o / 3, e - s),
            f = 0;
          return (c && ((f |= e == s ? yt : e == u ? vt : bt), (t < 0 ? e != s : e != u) && (f |= xt)), new St(a, f, d));
        }
        r += l - c;
      }
      return n ? e + r : new St(e + r, 0, null);
    }
    touches(e, t) {
      let n = 0,
        r = gt(t),
        i = this.inverted ? 2 : 1,
        a = this.inverted ? 1 : 2;
      for (let t = 0; t < this.ranges.length; t += 3) {
        let o = this.ranges[t] - (this.inverted ? n : 0);
        if (o > e) break;
        let s = this.ranges[t + i];
        if (e <= o + s && t == r * 3) return !0;
        n += this.ranges[t + a] - s;
      }
      return !1;
    }
    forEach(e) {
      let t = this.inverted ? 2 : 1,
        n = this.inverted ? 1 : 2;
      for (let r = 0, i = 0; r < this.ranges.length; r += 3) {
        let a = this.ranges[r],
          o = a - (this.inverted ? i : 0),
          s = a + (this.inverted ? 0 : i),
          c = this.ranges[r + t],
          l = this.ranges[r + n];
        (e(o, o + c, s, s + l), (i += l - c));
      }
    }
    invert() {
      return new e(this.ranges, !this.inverted);
    }
    toString() {
      return (this.inverted ? `-` : ``) + JSON.stringify(this.ranges);
    }
    static offset(t) {
      return t == 0 ? e.empty : new e(t < 0 ? [0, -t, 0] : [0, 0, t]);
    }
  };
Ct.empty = new Ct([]);
var wt = class e {
    constructor(e, t, n = 0, r = e ? e.length : 0) {
      ((this.mirror = t), (this.from = n), (this.to = r), (this._maps = e || []), (this.ownData = !(e || t)));
    }
    get maps() {
      return this._maps;
    }
    slice(t = 0, n = this.maps.length) {
      return new e(this._maps, this.mirror, t, n);
    }
    appendMap(e, t) {
      ((this.ownData ||= ((this._maps = this._maps.slice()), (this.mirror = this.mirror && this.mirror.slice()), !0)),
        (this.to = this._maps.push(e)),
        t != null && this.setMirror(this._maps.length - 1, t));
    }
    appendMapping(e) {
      for (let t = 0, n = this._maps.length; t < e._maps.length; t++) {
        let r = e.getMirror(t);
        this.appendMap(e._maps[t], r != null && r < t ? n + r : void 0);
      }
    }
    getMirror(e) {
      if (this.mirror) {
        for (let t = 0; t < this.mirror.length; t++) if (this.mirror[t] == e) return this.mirror[t + (t % 2 ? -1 : 1)];
      }
    }
    setMirror(e, t) {
      ((this.mirror ||= []), this.mirror.push(e, t));
    }
    appendMappingInverted(e) {
      for (let t = e.maps.length - 1, n = this._maps.length + e._maps.length; t >= 0; t--) {
        let r = e.getMirror(t);
        this.appendMap(e._maps[t].invert(), r != null && r > t ? n - r - 1 : void 0);
      }
    }
    invert() {
      let t = new e();
      return (t.appendMappingInverted(this), t);
    }
    map(e, t = 1) {
      if (this.mirror) return this._map(e, t, !0);
      for (let n = this.from; n < this.to; n++) e = this._maps[n].map(e, t);
      return e;
    }
    mapResult(e, t = 1) {
      return this._map(e, t, !1);
    }
    _map(e, t, n) {
      let r = 0;
      for (let n = this.from; n < this.to; n++) {
        let i = this._maps[n].mapResult(e, t);
        if (i.recover != null) {
          let t = this.getMirror(n);
          if (t != null && t > n && t < this.to) {
            ((n = t), (e = this._maps[t].recover(i.recover)));
            continue;
          }
        }
        ((r |= i.delInfo), (e = i.pos));
      }
      return n ? e : new St(e, r, null);
    }
  },
  Tt = Object.create(null),
  x = class {
    getMap() {
      return Ct.empty;
    }
    merge(e) {
      return null;
    }
    static fromJSON(e, t) {
      if (!t || !t.stepType) throw RangeError(`Invalid input for Step.fromJSON`);
      let n = Tt[t.stepType];
      if (!n) throw RangeError(`No step type ${t.stepType} defined`);
      return n.fromJSON(e, t);
    }
    static jsonID(e, t) {
      if (e in Tt) throw RangeError(`Duplicate use of step JSON ID ` + e);
      return ((Tt[e] = t), (t.prototype.jsonID = e), t);
    }
  },
  Et = class e {
    constructor(e, t) {
      ((this.doc = e), (this.failed = t));
    }
    static ok(t) {
      return new e(t, null);
    }
    static fail(t) {
      return new e(null, t);
    }
    static fromReplace(t, n, r, i) {
      try {
        return e.ok(t.replace(n, r, i));
      } catch (t) {
        if (t instanceof v) return e.fail(t.message);
        throw t;
      }
    }
  };
function Dt(e, t, n) {
  let r = [];
  for (let i = 0; i < e.childCount; i++) {
    let a = e.child(i);
    (a.content.size && (a = a.copy(Dt(a.content, t, a))), a.isInline && (a = t(a, n, i)), r.push(a));
  }
  return p.fromArray(r);
}
var Ot = class e extends x {
  constructor(e, t, n) {
    (super(), (this.from = e), (this.to = t), (this.mark = n));
  }
  apply(e) {
    let t = e.slice(this.from, this.to),
      n = e.resolve(this.from),
      r = n.node(n.sharedDepth(this.to)),
      i = new y(
        Dt(t.content, (e, t) => (!e.isAtom || !t.type.allowsMarkType(this.mark.type) ? e : e.mark(this.mark.addToSet(e.marks))), r),
        t.openStart,
        t.openEnd,
      );
    return Et.fromReplace(e, this.from, this.to, i);
  }
  invert(t) {
    let n = [];
    return (
      t.nodesBetween(this.from, this.to, (t, r) => {
        if (t.isInline && t.isAtom) {
          let i = this.mark.addToSet(t.marks);
          if (!_.sameSet(i, t.marks)) {
            let a = Math.max(this.from, r),
              o = Math.min(this.to, r + t.nodeSize);
            At(kt, a, o, this.mark, n);
            for (let r of t.marks) r.isInSet(i) || At(e, a, o, r, n);
          }
        }
      }),
      n.length == 1 ? n[0] : new jt(n)
    );
  }
  map(t) {
    let n = t.map(this.from, 1),
      r = t.map(this.to, -1);
    return n >= r ? null : new e(n, r, this.mark);
  }
  merge(t) {
    return t instanceof e && t.mark.eq(this.mark) && this.from <= t.to && this.to >= t.from
      ? new e(Math.min(this.from, t.from), Math.max(this.to, t.to), this.mark)
      : null;
  }
  toJSON() {
    return { stepType: `addMark`, mark: this.mark.toJSON(), from: this.from, to: this.to };
  }
  static fromJSON(t, n) {
    if (typeof n.from != `number` || typeof n.to != `number`) throw RangeError(`Invalid input for AddMarkStep.fromJSON`);
    return new e(n.from, n.to, t.markFromJSON(n.mark));
  }
};
x.jsonID(`addMark`, Ot);
var kt = class e extends x {
  constructor(e, t, n) {
    (super(), (this.from = e), (this.to = t), (this.mark = n));
  }
  apply(e) {
    let t = e.slice(this.from, this.to),
      n = new y(
        Dt(t.content, (e) => e.mark(this.mark.removeFromSet(e.marks)), e),
        t.openStart,
        t.openEnd,
      );
    return Et.fromReplace(e, this.from, this.to, n);
  }
  invert(e) {
    let t = [];
    return (
      e.nodesBetween(this.from, this.to, (e, n) => {
        e.isInline && e.isAtom && this.mark.isInSet(e.marks) && At(Ot, Math.max(this.from, n), Math.min(this.to, n + e.nodeSize), this.mark, t);
      }),
      t.length == 1 ? t[0] : new jt(t)
    );
  }
  map(t) {
    let n = t.map(this.from, 1),
      r = t.map(this.to, -1);
    return n >= r ? null : new e(n, r, this.mark);
  }
  merge(t) {
    return t instanceof e && t.mark.eq(this.mark) && this.from <= t.to && this.to >= t.from
      ? new e(Math.min(this.from, t.from), Math.max(this.to, t.to), this.mark)
      : null;
  }
  toJSON() {
    return { stepType: `removeMark`, mark: this.mark.toJSON(), from: this.from, to: this.to };
  }
  static fromJSON(t, n) {
    if (typeof n.from != `number` || typeof n.to != `number`) throw RangeError(`Invalid input for RemoveMarkStep.fromJSON`);
    return new e(n.from, n.to, t.markFromJSON(n.mark));
  }
};
x.jsonID(`removeMark`, kt);
function At(e, t, n, r, i) {
  let a = i.length ? i[i.length - 1] : null;
  a && a instanceof e && a.to == t && a.mark.eq(r) ? (i[i.length - 1] = new e(a.from, n, r)) : i.push(new e(t, n, r));
}
var jt = class e extends x {
  constructor(e) {
    (super(), (this.steps = e));
  }
  apply(e) {
    for (let t of this.steps) {
      let n = t.apply(e);
      if (!n.doc) return n;
      e = n.doc;
    }
    return new Et(e, null);
  }
  invert(t) {
    return new e(this.steps.map((e) => e.invert(t)));
  }
  map(t) {
    let n = [];
    for (let e of this.steps) {
      let r = e.map(t);
      r && n.push(r);
    }
    return n.length ? new e(n) : null;
  }
  toJSON() {
    return { stepType: `markSet`, steps: this.steps.map((e) => e.toJSON()) };
  }
  static fromJSON(t, n) {
    if (!Array.isArray(n.steps) || !n.steps.every((e) => e.stepType == `addMark` || e.stepType == `removeMark`)) throw RangeError(`Invalid JSON for MarkSetStep`);
    return new e(n.steps.map((e) => x.fromJSON(t, e)));
  }
};
x.jsonID(`markSet`, jt);
var Mt = class e extends x {
  constructor(e, t) {
    (super(), (this.pos = e), (this.mark = t));
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return Et.fail(`No node at mark step's position`);
    let n = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return Et.fromReplace(e, this.pos, this.pos + 1, new y(p.from(n), 0, +!t.isLeaf));
  }
  invert(t) {
    let n = t.nodeAt(this.pos);
    if (n) {
      let t = this.mark.addToSet(n.marks);
      if (t.length == n.marks.length) {
        for (let r = 0; r < n.marks.length; r++) if (!n.marks[r].isInSet(t)) return new e(this.pos, n.marks[r]);
        return new e(this.pos, this.mark);
      }
    }
    return new Nt(this.pos, this.mark);
  }
  map(t) {
    let n = t.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new e(n.pos, this.mark);
  }
  toJSON() {
    return { stepType: `addNodeMark`, pos: this.pos, mark: this.mark.toJSON() };
  }
  static fromJSON(t, n) {
    if (typeof n.pos != `number`) throw RangeError(`Invalid input for AddNodeMarkStep.fromJSON`);
    return new e(n.pos, t.markFromJSON(n.mark));
  }
};
x.jsonID(`addNodeMark`, Mt);
var Nt = class e extends x {
  constructor(e, t) {
    (super(), (this.pos = e), (this.mark = t));
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return Et.fail(`No node at mark step's position`);
    let n = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return Et.fromReplace(e, this.pos, this.pos + 1, new y(p.from(n), 0, +!t.isLeaf));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Mt(this.pos, this.mark);
  }
  map(t) {
    let n = t.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new e(n.pos, this.mark);
  }
  toJSON() {
    return { stepType: `removeNodeMark`, pos: this.pos, mark: this.mark.toJSON() };
  }
  static fromJSON(t, n) {
    if (typeof n.pos != `number`) throw RangeError(`Invalid input for RemoveNodeMarkStep.fromJSON`);
    return new e(n.pos, t.markFromJSON(n.mark));
  }
};
x.jsonID(`removeNodeMark`, Nt);
var Pt = class e extends x {
  constructor(e, t, n, r = !1) {
    (super(), (this.from = e), (this.to = t), (this.slice = n), (this.structure = r));
  }
  apply(e) {
    return this.structure && It(e, this.from, this.to) ? Et.fail(`Structure replace would overwrite content`) : Et.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Ct([this.from, this.to - this.from, this.slice.size]);
  }
  invert(t) {
    return new e(this.from, this.from + this.slice.size, t.slice(this.from, this.to));
  }
  map(t) {
    let n = t.mapResult(this.to, -1),
      r = this.from == this.to && e.MAP_BIAS < 0 ? n : t.mapResult(this.from, 1);
    return r.deletedAcross && n.deletedAcross ? null : new e(r.pos, Math.max(r.pos, n.pos), this.slice, this.structure);
  }
  merge(t) {
    if (!(t instanceof e) || t.structure || this.structure) return null;
    if (this.from + this.slice.size == t.from && !this.slice.openEnd && !t.slice.openStart) {
      let n = this.slice.size + t.slice.size == 0 ? y.empty : new y(this.slice.content.append(t.slice.content), this.slice.openStart, t.slice.openEnd);
      return new e(this.from, this.to + (t.to - t.from), n, this.structure);
    }
    if (t.to == this.from && !this.slice.openStart && !t.slice.openEnd) {
      let n = this.slice.size + t.slice.size == 0 ? y.empty : new y(t.slice.content.append(this.slice.content), t.slice.openStart, this.slice.openEnd);
      return new e(t.from, this.to, n, this.structure);
    }
    return null;
  }
  toJSON() {
    let e = { stepType: `replace`, from: this.from, to: this.to };
    return (this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e);
  }
  static fromJSON(t, n) {
    if (typeof n.from != `number` || typeof n.to != `number`) throw RangeError(`Invalid input for ReplaceStep.fromJSON`);
    return new e(n.from, n.to, y.fromJSON(t, n.slice), !!n.structure);
  }
};
((Pt.MAP_BIAS = 1), x.jsonID(`replace`, Pt));
var Ft = class e extends x {
  constructor(e, t, n, r, i, a, o = !1) {
    (super(), (this.from = e), (this.to = t), (this.gapFrom = n), (this.gapTo = r), (this.slice = i), (this.insert = a), (this.structure = o));
  }
  apply(e) {
    if (this.structure && (It(e, this.from, this.gapFrom) || It(e, this.gapTo, this.to))) return Et.fail(`Structure gap-replace would overwrite content`);
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd) return Et.fail(`Gap is not a flat range`);
    let n = this.slice.insertAt(this.insert, t.content);
    return n ? Et.fromReplace(e, this.from, this.to, n) : Et.fail(`Content does not fit in gap`);
  }
  getMap() {
    return new Ct([this.from, this.gapFrom - this.from, this.insert, this.gapTo, this.to - this.gapTo, this.slice.size - this.insert]);
  }
  invert(t) {
    let n = this.gapTo - this.gapFrom;
    return new e(
      this.from,
      this.from + this.slice.size + n,
      this.from + this.insert,
      this.from + this.insert + n,
      t.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from),
      this.gapFrom - this.from,
      this.structure,
    );
  }
  map(t) {
    let n = t.mapResult(this.from, 1),
      r = t.mapResult(this.to, -1),
      i = this.from == this.gapFrom ? n.pos : t.map(this.gapFrom, -1),
      a = this.to == this.gapTo ? r.pos : t.map(this.gapTo, 1);
    return (n.deletedAcross && r.deletedAcross) || i < n.pos || a > r.pos ? null : new e(n.pos, r.pos, i, a, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let e = { stepType: `replaceAround`, from: this.from, to: this.to, gapFrom: this.gapFrom, gapTo: this.gapTo, insert: this.insert };
    return (this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e);
  }
  static fromJSON(t, n) {
    if (typeof n.from != `number` || typeof n.to != `number` || typeof n.gapFrom != `number` || typeof n.gapTo != `number` || typeof n.insert != `number`)
      throw RangeError(`Invalid input for ReplaceAroundStep.fromJSON`);
    return new e(n.from, n.to, n.gapFrom, n.gapTo, y.fromJSON(t, n.slice), n.insert, !!n.structure);
  }
};
x.jsonID(`replaceAround`, Ft);
function It(e, t, n) {
  let r = e.resolve(t),
    i = n - t,
    a = r.depth;
  for (; i > 0 && a > 0 && r.indexAfter(a) == r.node(a).childCount;) (a--, i--);
  if (i > 0) {
    let e = r.node(a).maybeChild(r.indexAfter(a));
    for (; i > 0;) {
      if (!e || e.isLeaf) return !0;
      ((e = e.firstChild), i--);
    }
  }
  return !1;
}
function Lt(e, t, n, r) {
  let i = [];
  (e.doc.nodesBetween(t, n, (e, a, o) => {
    if (!e.isInline) return;
    let s = e.marks;
    !r.isInSet(s) && o.type.allowsMarkType(r.type) && At(Ot, Math.max(a, t), Math.min(a + e.nodeSize, n), r, i);
  }),
    i.forEach((t) => e.step(t)));
}
function Rt(e, t, n, r) {
  let i = [],
    a = 0;
  (e.doc.nodesBetween(t, n, (e, o) => {
    if (!e.isInline || !e.isAtom) return;
    a++;
    let s = null;
    if (r instanceof Ve) {
      let t = e.marks,
        n;
      for (; (n = r.isInSet(t));) ((s ||= []).push(n), (t = n.removeFromSet(t)));
    } else r ? r.isInSet(e.marks) && (s = [r]) : (s = e.marks);
    if (s && s.length) {
      let r = Math.min(o + e.nodeSize, n);
      for (let e = 0; e < s.length; e++) {
        let n = s[e],
          c;
        for (let e = 0; e < i.length; e++) {
          let t = i[e];
          t.step == a - 1 && n.eq(i[e].style) && (c = t);
        }
        c ? ((c.to = r), (c.step = a)) : i.push({ style: n, from: Math.max(o, t), to: r, step: a });
      }
    }
  }),
    i.forEach((t) => e.step(new kt(t.from, t.to, t.style))));
}
function zt(e, t, n, r = n.contentMatch, i = !0) {
  let a = e.doc.nodeAt(t),
    o = [],
    s = t + 1;
  for (let t = 0; t < a.childCount; t++) {
    let c = a.child(t),
      l = s + c.nodeSize,
      u = r.matchType(c.type);
    if (!u) o.push(new Pt(s, l, y.empty));
    else {
      r = u;
      for (let t = 0; t < c.marks.length; t++) n.allowsMarkType(c.marks[t].type) || e.step(new kt(s, l, c.marks[t]));
      if (i && c.isText && n.whitespace != `pre`) {
        let e,
          t = /\r?\n|\r/g,
          r;
        for (; (e = t.exec(c.text));)
          ((r ||= new y(p.from(n.schema.text(` `, n.allowedMarks(c.marks))), 0, 0)), o.push(new Pt(s + e.index, s + e.index + e[0].length, r)));
      }
    }
    s = l;
  }
  if (!r.validEnd) {
    let t = r.fillBefore(p.empty, !0);
    e.replace(s, s, new y(t, 0, 0));
  }
  for (let t = o.length - 1; t >= 0; t--) e.step(o[t]);
}
function Bt(e, t, n) {
  return (t == 0 || e.canReplace(t, e.childCount)) && (n == e.childCount || e.canReplace(0, n));
}
function Vt(e) {
  let t = e.parent.content.cutByIndex(e.startIndex, e.endIndex);
  for (let n = e.depth, r = 0, i = 0; ; --n) {
    let a = e.$from.node(n),
      o = e.$from.index(n) + r,
      s = e.$to.indexAfter(n) - i;
    if (n < e.depth && a.canReplace(o, s, t)) return n;
    if (n == 0 || a.type.spec.isolating || !Bt(a, o, s)) break;
    (o && (r = 1), s < a.childCount && (i = 1));
  }
  return null;
}
function Ht(e, t, n) {
  let { $from: r, $to: i, depth: a } = t,
    o = r.before(a + 1),
    s = i.after(a + 1),
    c = o,
    l = s,
    u = p.empty,
    d = 0;
  for (let e = a, t = !1; e > n; e--) t || r.index(e) > 0 ? ((t = !0), (u = p.from(r.node(e).copy(u))), d++) : c--;
  let f = p.empty,
    m = 0;
  for (let e = a, t = !1; e > n; e--) t || i.after(e + 1) < i.end(e) ? ((t = !0), (f = p.from(i.node(e).copy(f))), m++) : l++;
  e.step(new Ft(c, l, o, s, new y(u.append(f), d, m), u.size - d, !0));
}
function Ut(e, t, n = null, r = e) {
  let i = Gt(e, t),
    a = i && Kt(r, t);
  return a ? i.map(Wt).concat({ type: t, attrs: n }).concat(a.map(Wt)) : null;
}
function Wt(e) {
  return { type: e, attrs: null };
}
function Gt(e, t) {
  let { parent: n, startIndex: r, endIndex: i } = e,
    a = n.contentMatchAt(r).findWrapping(t);
  if (!a) return null;
  let o = a.length ? a[0] : t;
  return n.canReplaceWith(r, i, o) ? a : null;
}
function Kt(e, t) {
  let { parent: n, startIndex: r, endIndex: i } = e,
    a = n.child(r),
    o = t.contentMatch.findWrapping(a.type);
  if (!o) return null;
  let s = (o.length ? o[o.length - 1] : t).contentMatch;
  for (let e = r; s && e < i; e++) s = s.matchType(n.child(e).type);
  return !s || !s.validEnd ? null : o;
}
function qt(e, t, n) {
  let r = p.empty;
  for (let e = n.length - 1; e >= 0; e--) {
    if (r.size) {
      let t = n[e].type.contentMatch.matchFragment(r);
      if (!t || !t.validEnd) throw RangeError(`Wrapper type given to Transform.wrap does not form valid content of its parent wrapper`);
    }
    r = p.from(n[e].type.create(n[e].attrs, r));
  }
  let i = t.start,
    a = t.end;
  e.step(new Ft(i, a, i, a, new y(r, 0, 0), n.length, !0));
}
function Jt(e, t, n, r, i) {
  if (!r.isTextblock) throw RangeError(`Type given to setBlockType should be a textblock`);
  let a = e.steps.length;
  e.doc.nodesBetween(t, n, (t, n) => {
    let o = typeof i == `function` ? i(t) : i;
    if (t.isTextblock && !t.hasMarkup(r, o) && Zt(e.doc, e.mapping.slice(a).map(n), r)) {
      let i = null;
      if (r.schema.linebreakReplacement) {
        let e = r.whitespace == `pre`,
          t = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        e && !t ? (i = !1) : !e && t && (i = !0);
      }
      (i === !1 && Xt(e, t, n, a), zt(e, e.mapping.slice(a).map(n, 1), r, void 0, i === null));
      let s = e.mapping.slice(a),
        c = s.map(n, 1),
        l = s.map(n + t.nodeSize, 1);
      return (e.step(new Ft(c, l, c + 1, l - 1, new y(p.from(r.create(o, null, t.marks)), 0, 0), 1, !0)), i === !0 && Yt(e, t, n, a), !1);
    }
  });
}
function Yt(e, t, n, r) {
  t.forEach((i, a) => {
    if (i.isText) {
      let o,
        s = /\r?\n|\r/g;
      for (; (o = s.exec(i.text));) {
        let i = e.mapping.slice(r).map(n + 1 + a + o.index);
        e.replaceWith(i, i + 1, t.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function Xt(e, t, n, r) {
  t.forEach((i, a) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let i = e.mapping.slice(r).map(n + 1 + a);
      e.replaceWith(
        i,
        i + 1,
        t.type.schema.text(`
`),
      );
    }
  });
}
function Zt(e, t, n) {
  let r = e.resolve(t),
    i = r.index();
  return r.parent.canReplaceWith(i, i + 1, n);
}
function Qt(e, t, n, r, i) {
  let a = e.doc.nodeAt(t);
  if (!a) throw RangeError(`No node at given position`);
  n ||= a.type;
  let o = n.create(r, null, i || a.marks);
  if (a.isLeaf) return e.replaceWith(t, t + a.nodeSize, o);
  if (!n.validContent(a.content)) throw RangeError(`Invalid content for node type ` + n.name);
  e.step(new Ft(t, t + a.nodeSize, t + 1, t + a.nodeSize - 1, new y(p.from(o), 0, 0), 1, !0));
}
function $t(e, t, n = 1, r) {
  let i = e.resolve(t),
    a = i.depth - n,
    o = (r && r[r.length - 1]) || i.parent;
  if (
    a < 0 ||
    i.parent.type.spec.isolating ||
    !i.parent.canReplace(i.index(), i.parent.childCount) ||
    !o.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount))
  )
    return !1;
  for (let e = i.depth - 1, t = n - 2; e > a; e--, t--) {
    let n = i.node(e),
      a = i.index(e);
    if (n.type.spec.isolating) return !1;
    let o = n.content.cutByIndex(a, n.childCount),
      s = r && r[t + 1];
    s && (o = o.replaceChild(0, s.type.create(s.attrs)));
    let c = (r && r[t]) || n;
    if (!n.canReplace(a + 1, n.childCount) || !c.type.validContent(o)) return !1;
  }
  let s = i.indexAfter(a),
    c = r && r[0];
  return i.node(a).canReplaceWith(s, s, c ? c.type : i.node(a + 1).type);
}
function en(e, t, n = 1, r) {
  let i = e.doc.resolve(t),
    a = p.empty,
    o = p.empty;
  for (let e = i.depth, t = i.depth - n, s = n - 1; e > t; e--, s--) {
    a = p.from(i.node(e).copy(a));
    let t = r && r[s];
    o = p.from(t ? t.type.create(t.attrs, o) : i.node(e).copy(o));
  }
  e.step(new Pt(t, t, new y(a.append(o), n, n), !0));
}
function tn(e, t) {
  let n = e.resolve(t),
    r = n.index();
  return rn(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
}
function nn(e, t) {
  t.content.size || e.type.compatibleContent(t.type);
  let n = e.contentMatchAt(e.childCount),
    { linebreakReplacement: r } = e.type.schema;
  for (let i = 0; i < t.childCount; i++) {
    let a = t.child(i),
      o = a.type == r ? e.type.schema.nodes.text : a.type;
    if (((n = n.matchType(o)), !n || !e.type.allowsMarks(a.marks))) return !1;
  }
  return n.validEnd;
}
function rn(e, t) {
  return !!(e && t && !e.isLeaf && nn(e, t));
}
function an(e, t, n) {
  let r = null,
    { linebreakReplacement: i } = e.doc.type.schema,
    a = e.doc.resolve(t - n),
    o = a.node().type;
  if (i && o.inlineContent) {
    let e = o.whitespace == `pre`,
      t = !!o.contentMatch.matchType(i);
    e && !t ? (r = !1) : !e && t && (r = !0);
  }
  let s = e.steps.length;
  if (r === !1) {
    let r = e.doc.resolve(t + n);
    Xt(e, r.node(), r.before(), s);
  }
  o.inlineContent && zt(e, t + n - 1, o, a.node().contentMatchAt(a.index()), r == null);
  let c = e.mapping.slice(s),
    l = c.map(t - n);
  if ((e.step(new Pt(l, c.map(t + n, -1), y.empty, !0)), r === !0)) {
    let t = e.doc.resolve(l);
    Yt(e, t.node(), t.before(), e.steps.length);
  }
  return e;
}
function on(e, t, n) {
  let r = e.resolve(t);
  if (r.parent.canReplaceWith(r.index(), r.index(), n)) return t;
  if (r.parentOffset == 0)
    for (let e = r.depth - 1; e >= 0; e--) {
      let t = r.index(e);
      if (r.node(e).canReplaceWith(t, t, n)) return r.before(e + 1);
      if (t > 0) return null;
    }
  if (r.parentOffset == r.parent.content.size)
    for (let e = r.depth - 1; e >= 0; e--) {
      let t = r.indexAfter(e);
      if (r.node(e).canReplaceWith(t, t, n)) return r.after(e + 1);
      if (t < r.node(e).childCount) return null;
    }
  return null;
}
function sn(e, t, n) {
  let r = e.resolve(t);
  if (!n.content.size) return t;
  let i = n.content;
  for (let e = 0; e < n.openStart; e++) i = i.firstChild.content;
  for (let e = 1; e <= (n.openStart == 0 && n.size ? 2 : 1); e++)
    for (let t = r.depth; t >= 0; t--) {
      let n = t == r.depth ? 0 : r.pos <= (r.start(t + 1) + r.end(t + 1)) / 2 ? -1 : 1,
        a = r.index(t) + +(n > 0),
        o = r.node(t),
        s = !1;
      if (e == 1) s = o.canReplace(a, a, i);
      else {
        let e = o.contentMatchAt(a).findWrapping(i.firstChild.type);
        s = e && o.canReplaceWith(a, a, e[0]);
      }
      if (s) return n == 0 ? r.pos : n < 0 ? r.before(t + 1) : r.after(t + 1);
    }
  return null;
}
function cn(e, t, n = t, r = y.empty) {
  if (t == n && !r.size) return null;
  let i = e.resolve(t),
    a = e.resolve(n);
  return ln(i, a, r) ? new Pt(t, n, r) : new un(i, a, r).fit();
}
function ln(e, t, n) {
  return !n.openStart && !n.openEnd && e.start() == t.start() && e.parent.canReplace(e.index(), t.index(), n.content);
}
var un = class {
  constructor(e, t, n) {
    ((this.$from = e), (this.$to = t), (this.unplaced = n), (this.frontier = []), (this.placed = p.empty));
    for (let t = 0; t <= e.depth; t++) {
      let n = e.node(t);
      this.frontier.push({ type: n.type, match: n.contentMatchAt(e.indexAfter(t)) });
    }
    for (let t = e.depth; t > 0; t--) this.placed = p.from(e.node(t).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size;) {
      let e = this.findFittable();
      e ? this.placeNodes(e) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(),
      t = this.placed.size - this.depth - this.$from.depth,
      n = this.$from,
      r = this.close(e < 0 ? this.$to : n.doc.resolve(e));
    if (!r) return null;
    let i = this.placed,
      a = n.depth,
      o = r.depth;
    for (; a && o && i.childCount == 1;) ((i = i.firstChild.content), a--, o--);
    let s = new y(i, a, o);
    return e > -1 ? new Ft(n.pos, e, this.$to.pos, this.$to.end(), s, t) : s.size || n.pos != this.$to.pos ? new Pt(n.pos, r.pos, s) : null;
  }
  findFittable() {
    let e = this.unplaced.openStart;
    for (let t = this.unplaced.content, n = 0, r = this.unplaced.openEnd; n < e; n++) {
      let i = t.firstChild;
      if ((t.childCount > 1 && (r = 0), i.type.spec.isolating && r <= n)) {
        e = n;
        break;
      }
      t = i.content;
    }
    for (let t = 1; t <= 2; t++)
      for (let n = t == 1 ? e : this.unplaced.openStart; n >= 0; n--) {
        let e,
          r = null;
        n ? ((r = pn(this.unplaced.content, n - 1).firstChild), (e = r.content)) : (e = this.unplaced.content);
        let i = e.firstChild;
        for (let e = this.depth; e >= 0; e--) {
          let { type: a, match: o } = this.frontier[e],
            s,
            c = null;
          if (t == 1 && (i ? o.matchType(i.type) || (c = o.fillBefore(p.from(i), !1)) : r && a.compatibleContent(r.type)))
            return { sliceDepth: n, frontierDepth: e, parent: r, inject: c };
          if (t == 2 && i && (s = o.findWrapping(i.type))) return { sliceDepth: n, frontierDepth: e, parent: r, wrap: s };
          if (r && o.matchType(r.type)) break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: n } = this.unplaced;
    return vn(e, -1) <= t ? !1 : (this.unplaced.size > 1 && vn(e, 1) > n && n++, (this.unplaced = new y(e, t + 1, n)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: n } = this.unplaced,
      r = pn(e, t);
    if (r.childCount <= 1 && t > 0) {
      let i = e.size - t <= t + r.size;
      this.unplaced = new y(dn(e, t - 1, 1), t - 1, i ? t - 1 : n);
    } else this.unplaced = new y(dn(e, t, 1), t, n);
  }
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: n, inject: r, wrap: i }) {
    for (; this.depth > t;) this.closeFrontierNode();
    if (i) for (let e = 0; e < i.length; e++) this.openFrontierNode(i[e]);
    let a = this.unplaced,
      o = n ? n.content : a.content,
      s = a.openStart - e,
      c = 0,
      l = [],
      { match: u, type: d } = this.frontier[t];
    if (r) {
      for (let e = 0; e < r.childCount; e++) l.push(r.child(e));
      u = u.matchFragment(r);
    }
    let f = o.size + e - (a.content.size - a.openEnd);
    for (; c < o.childCount;) {
      let e = o.child(c),
        t = u.matchType(e.type);
      if (!t) break;
      (c++, (c > 1 || s == 0 || e.content.size) && ((u = t), l.push(mn(e.mark(d.allowedMarks(e.marks)), c == 1 ? s : 0, c == o.childCount ? f : -1))));
    }
    let m = c == o.childCount;
    (m || (f = -1),
      (this.placed = fn(this.placed, t, p.from(l))),
      (this.frontier[t].match = u),
      m && f < 0 && n && n.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode());
    for (let e = 0, t = o; e < f; e++) {
      let e = t.lastChild;
      (this.frontier.push({ type: e.type, match: e.contentMatchAt(e.childCount) }), (t = e.content));
    }
    this.unplaced = m ? (e == 0 ? y.empty : new y(dn(a.content, e - 1, 1), e - 1, f < 0 ? a.openEnd : e - 1)) : new y(dn(a.content, e, c), a.openStart, a.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock) return -1;
    let e = this.frontier[this.depth],
      t;
    if (
      !e.type.isTextblock ||
      !hn(this.$to, this.$to.depth, e.type, e.match, !1) ||
      (this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
    )
      return -1;
    let { depth: n } = this.$to,
      r = this.$to.after(n);
    for (; n > 1 && r == this.$to.end(--n);) ++r;
    return r;
  }
  findCloseLevel(e) {
    scan: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: n, type: r } = this.frontier[t],
        i = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)),
        a = hn(e, t, r, n, i);
      if (a) {
        for (let n = t - 1; n >= 0; n--) {
          let { match: t, type: r } = this.frontier[n],
            i = hn(e, n, r, t, !0);
          if (!i || i.childCount) continue scan;
        }
        return { depth: t, fit: a, move: i ? e.doc.resolve(e.after(t + 1)) : e };
      }
    }
  }
  close(e) {
    let t = this.findCloseLevel(e);
    if (!t) return null;
    for (; this.depth > t.depth;) this.closeFrontierNode();
    (t.fit.childCount && (this.placed = fn(this.placed, t.depth, t.fit)), (e = t.move));
    for (let n = t.depth + 1; n <= e.depth; n++) {
      let t = e.node(n),
        r = t.type.contentMatch.fillBefore(t.content, !0, e.index(n));
      this.openFrontierNode(t.type, t.attrs, r);
    }
    return e;
  }
  openFrontierNode(e, t = null, n) {
    let r = this.frontier[this.depth];
    ((r.match = r.match.matchType(e)), (this.placed = fn(this.placed, this.depth, p.from(e.create(t, n)))), this.frontier.push({ type: e, match: e.contentMatch }));
  }
  closeFrontierNode() {
    let e = this.frontier.pop().match.fillBefore(p.empty, !0);
    e.childCount && (this.placed = fn(this.placed, this.frontier.length, e));
  }
};
function dn(e, t, n) {
  return t == 0 ? e.cutByIndex(n, e.childCount) : e.replaceChild(0, e.firstChild.copy(dn(e.firstChild.content, t - 1, n)));
}
function fn(e, t, n) {
  return t == 0 ? e.append(n) : e.replaceChild(e.childCount - 1, e.lastChild.copy(fn(e.lastChild.content, t - 1, n)));
}
function pn(e, t) {
  for (let n = 0; n < t; n++) e = e.firstChild.content;
  return e;
}
function mn(e, t, n) {
  if (t <= 0) return e;
  let r = e.content;
  return (
    t > 1 && (r = r.replaceChild(0, mn(r.firstChild, t - 1, r.childCount == 1 ? n - 1 : 0))),
    t > 0 && ((r = e.type.contentMatch.fillBefore(r).append(r)), n <= 0 && (r = r.append(e.type.contentMatch.matchFragment(r).fillBefore(p.empty, !0)))),
    e.copy(r)
  );
}
function hn(e, t, n, r, i) {
  let a = e.node(t),
    o = i ? e.indexAfter(t) : e.index(t);
  if (o == a.childCount && !n.compatibleContent(a.type)) return null;
  let s = r.fillBefore(a.content, !0, o);
  return s && !gn(n, a.content, o) ? s : null;
}
function gn(e, t, n) {
  for (let r = n; r < t.childCount; r++) if (!e.allowsMarks(t.child(r).marks)) return !0;
  return !1;
}
function _n(e) {
  return e.spec.defining || e.spec.definingForContent;
}
function vn(e, t) {
  for (let n = 0; ; n++) {
    let r = t < 0 ? e.firstChild : e.lastChild;
    if (!r || r.isAtom) return n;
    e = r.content;
  }
}
function yn(e, t, n, r) {
  if (!r.size) return e.deleteRange(t, n);
  let i = e.doc.resolve(t),
    a = e.doc.resolve(n);
  if (ln(i, a, r)) return e.step(new Pt(t, n, r));
  let o = Cn(i, a);
  o[o.length - 1] == 0 && o.pop();
  let s = -(i.depth + 1);
  o.unshift(s);
  for (let e = i.depth, t = i.pos - 1; e > 0; e--, t--) {
    let n = i.node(e).type.spec;
    if (n.defining || n.definingAsContext || n.isolating) break;
    o.indexOf(e) > -1 ? (s = e) : i.before(e) == t && o.splice(1, 0, -e);
  }
  let c = o.indexOf(s),
    l = [],
    u = r.openStart;
  for (let e = r.content, t = 0; ; t++) {
    let n = e.firstChild;
    if ((l.push(n), t == r.openStart)) break;
    e = n.content;
  }
  for (let e = u - 1; e >= 0; e--) {
    let t = l[e],
      n = _n(t.type);
    if (n && !t.sameMarkup(i.node(Math.abs(s) - 1))) u = e;
    else if (n || !t.type.isTextblock) break;
  }
  for (let t = r.openStart; t >= 0; t--) {
    let s = (t + u + 1) % (r.openStart + 1),
      d = l[s];
    if (d)
      for (let t = 0; t < o.length; t++) {
        let l = o[(t + c) % o.length],
          u = !0;
        l < 0 && ((u = !1), (l = -l));
        let f = i.node(l - 1),
          p = i.index(l - 1);
        if (f.canReplaceWith(p, p, d.type, d.marks)) return e.replace(i.before(l), u ? a.after(l) : n, new y(bn(r.content, 0, r.openStart, s), s, r.openEnd));
      }
  }
  let d = e.steps.length;
  for (let s = o.length - 1; s >= 0 && (e.replace(t, n, r), !(e.steps.length > d)); s--) {
    let e = o[s];
    e < 0 || ((t = i.before(e)), (n = a.after(e)));
  }
}
function bn(e, t, n, r, i) {
  if (t < n) {
    let i = e.firstChild;
    e = e.replaceChild(0, i.copy(bn(i.content, t + 1, n, r, i)));
  }
  if (t > r) {
    let t = i.contentMatchAt(0),
      n = t.fillBefore(e).append(e);
    e = n.append(t.matchFragment(n).fillBefore(p.empty, !0));
  }
  return e;
}
function xn(e, t, n, r) {
  if (!r.isInline && t == n && e.doc.resolve(t).parent.content.size) {
    let i = on(e.doc, t, r.type);
    i != null && (t = n = i);
  }
  e.replaceRange(t, n, new y(p.from(r), 0, 0));
}
function Sn(e, t, n) {
  let r = e.doc.resolve(t),
    i = e.doc.resolve(n);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let a = r.sharedDepth(n),
      o = !1;
    for (let e = r.depth; e > a; e--) r.node(e).type.spec.isolating && (o = !0);
    for (let e = i.depth; e > a; e--) i.node(e).type.spec.isolating && (o = !0);
    if (!o) {
      for (let e = r.depth; e > 0 && t == r.start(e); e--) t = r.before(e);
      for (let e = i.depth; e > 0 && n == i.start(e); e--) n = i.before(e);
      ((r = e.doc.resolve(t)), (i = e.doc.resolve(n)));
    }
  }
  let a = Cn(r, i);
  for (let t = 0; t < a.length; t++) {
    let n = a[t],
      o = t == a.length - 1;
    if ((o && n == 0) || r.node(n).type.contentMatch.validEnd) return e.delete(r.start(n), i.end(n));
    if (n > 0 && (o || r.node(n - 1).canReplace(r.index(n - 1), i.indexAfter(n - 1)))) return e.delete(r.before(n), i.after(n));
  }
  for (let a = 1; a <= r.depth && a <= i.depth; a++)
    if (
      t - r.start(a) == r.depth - a &&
      n > r.end(a) &&
      i.end(a) - n != i.depth - a &&
      r.start(a - 1) == i.start(a - 1) &&
      r.node(a - 1).canReplace(r.index(a - 1), i.index(a - 1))
    )
      return e.delete(r.before(a), n);
  e.delete(t, n);
}
function Cn(e, t) {
  let n = [],
    r = Math.min(e.depth, t.depth);
  for (let i = r; i >= 0; i--) {
    let r = e.start(i);
    if (r < e.pos - (e.depth - i) || t.end(i) > t.pos + (t.depth - i) || e.node(i).type.spec.isolating || t.node(i).type.spec.isolating) break;
    (r == t.start(i) || (i == e.depth && i == t.depth && e.parent.inlineContent && t.parent.inlineContent && i && t.start(i - 1) == r - 1)) && n.push(i);
  }
  return n;
}
var wn = class e extends x {
  constructor(e, t, n) {
    (super(), (this.pos = e), (this.attr = t), (this.value = n));
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return Et.fail(`No node at attribute step's position`);
    let n = Object.create(null);
    for (let e in t.attrs) n[e] = t.attrs[e];
    n[this.attr] = this.value;
    let r = t.type.create(n, null, t.marks);
    return Et.fromReplace(e, this.pos, this.pos + 1, new y(p.from(r), 0, +!t.isLeaf));
  }
  getMap() {
    return Ct.empty;
  }
  invert(t) {
    return new e(this.pos, this.attr, t.nodeAt(this.pos).attrs[this.attr]);
  }
  map(t) {
    let n = t.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new e(n.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: `attr`, pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(t, n) {
    if (typeof n.pos != `number` || typeof n.attr != `string`) throw RangeError(`Invalid input for AttrStep.fromJSON`);
    return new e(n.pos, n.attr, n.value);
  }
};
x.jsonID(`attr`, wn);
var Tn = class e extends x {
  constructor(e, t) {
    (super(), (this.attr = e), (this.value = t));
  }
  apply(e) {
    let t = Object.create(null);
    for (let n in e.attrs) t[n] = e.attrs[n];
    t[this.attr] = this.value;
    let n = e.type.create(t, e.content, e.marks);
    return Et.ok(n);
  }
  getMap() {
    return Ct.empty;
  }
  invert(t) {
    return new e(this.attr, t.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: `docAttr`, attr: this.attr, value: this.value };
  }
  static fromJSON(t, n) {
    if (typeof n.attr != `string`) throw RangeError(`Invalid input for DocAttrStep.fromJSON`);
    return new e(n.attr, n.value);
  }
};
x.jsonID(`docAttr`, Tn);
var En = class extends Error {};
((En = function e(t) {
  let n = Error.call(this, t);
  return ((n.__proto__ = e.prototype), n);
}),
  (En.prototype = Object.create(Error.prototype)),
  (En.prototype.constructor = En),
  (En.prototype.name = `TransformError`));
var Dn = class {
    constructor(e) {
      ((this.doc = e), (this.steps = []), (this.docs = []), (this.mapping = new wt()));
    }
    get before() {
      return this.docs.length ? this.docs[0] : this.doc;
    }
    step(e) {
      let t = this.maybeStep(e);
      if (t.failed) throw new En(t.failed);
      return this;
    }
    maybeStep(e) {
      let t = e.apply(this.doc);
      return (t.failed || this.addStep(e, t.doc), t);
    }
    get docChanged() {
      return this.steps.length > 0;
    }
    changedRange() {
      let e = 1e9,
        t = -1e9;
      for (let n = 0; n < this.mapping.maps.length; n++) {
        let r = this.mapping.maps[n];
        (n && ((e = r.map(e, 1)), (t = r.map(t, -1))),
          r.forEach((n, r, i, a) => {
            ((e = Math.min(e, i)), (t = Math.max(t, a)));
          }));
      }
      return e == 1e9 ? null : { from: e, to: t };
    }
    addStep(e, t) {
      (this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), (this.doc = t));
    }
    replace(e, t = e, n = y.empty) {
      let r = cn(this.doc, e, t, n);
      return (r && this.step(r), this);
    }
    replaceWith(e, t, n) {
      return this.replace(e, t, new y(p.from(n), 0, 0));
    }
    delete(e, t) {
      return this.replace(e, t, y.empty);
    }
    insert(e, t) {
      return this.replaceWith(e, e, t);
    }
    replaceRange(e, t, n) {
      return (yn(this, e, t, n), this);
    }
    replaceRangeWith(e, t, n) {
      return (xn(this, e, t, n), this);
    }
    deleteRange(e, t) {
      return (Sn(this, e, t), this);
    }
    lift(e, t) {
      return (Ht(this, e, t), this);
    }
    join(e, t = 1) {
      return (an(this, e, t), this);
    }
    wrap(e, t) {
      return (qt(this, e, t), this);
    }
    setBlockType(e, t = e, n, r = null) {
      return (Jt(this, e, t, n, r), this);
    }
    setNodeMarkup(e, t, n = null, r) {
      return (Qt(this, e, t, n, r), this);
    }
    setNodeAttribute(e, t, n) {
      return (this.step(new wn(e, t, n)), this);
    }
    setDocAttribute(e, t) {
      return (this.step(new Tn(e, t)), this);
    }
    addNodeMark(e, t) {
      return (this.step(new Mt(e, t)), this);
    }
    removeNodeMark(e, t) {
      let n = this.doc.nodeAt(e);
      if (!n) throw RangeError(`No node at position ` + e);
      if (t instanceof _) t.isInSet(n.marks) && this.step(new Nt(e, t));
      else {
        let r = n.marks,
          i,
          a = [];
        for (; (i = t.isInSet(r));) (a.push(new Nt(e, i)), (r = i.removeFromSet(r)));
        for (let e = a.length - 1; e >= 0; e--) this.step(a[e]);
      }
      return this;
    }
    split(e, t = 1, n) {
      return (en(this, e, t, n), this);
    }
    addMark(e, t, n) {
      return (Lt(this, e, t, n), this);
    }
    removeMark(e, t, n) {
      return (Rt(this, e, t, n), this);
    }
    clearIncompatible(e, t, n) {
      return (zt(this, e, t, n), this);
    }
  },
  On = Object.create(null),
  S = class {
    constructor(e, t, n) {
      ((this.$anchor = e), (this.$head = t), (this.ranges = n || [new kn(e.min(t), e.max(t))]));
    }
    get anchor() {
      return this.$anchor.pos;
    }
    get head() {
      return this.$head.pos;
    }
    get from() {
      return this.$from.pos;
    }
    get to() {
      return this.$to.pos;
    }
    get $from() {
      return this.ranges[0].$from;
    }
    get $to() {
      return this.ranges[0].$to;
    }
    get empty() {
      let e = this.ranges;
      for (let t = 0; t < e.length; t++) if (e[t].$from.pos != e[t].$to.pos) return !1;
      return !0;
    }
    content() {
      return this.$from.doc.slice(this.from, this.to, !0);
    }
    replace(e, t = y.empty) {
      let n = t.content.lastChild,
        r = null;
      for (let e = 0; e < t.openEnd; e++) ((r = n), (n = n.lastChild));
      let i = e.steps.length,
        a = this.ranges;
      for (let o = 0; o < a.length; o++) {
        let { $from: s, $to: c } = a[o],
          l = e.mapping.slice(i);
        (e.replaceRange(l.map(s.pos), l.map(c.pos), o ? y.empty : t), o == 0 && Ln(e, i, (n ? n.isInline : r && r.isTextblock) ? -1 : 1));
      }
    }
    replaceWith(e, t) {
      let n = e.steps.length,
        r = this.ranges;
      for (let i = 0; i < r.length; i++) {
        let { $from: a, $to: o } = r[i],
          s = e.mapping.slice(n),
          c = s.map(a.pos),
          l = s.map(o.pos);
        i ? e.deleteRange(c, l) : (e.replaceRangeWith(c, l, t), Ln(e, n, t.isInline ? -1 : 1));
      }
    }
    static findFrom(e, t, n = !1) {
      let r = e.parent.inlineContent ? new C(e) : In(e.node(0), e.parent, e.pos, e.index(), t, n);
      if (r) return r;
      for (let r = e.depth - 1; r >= 0; r--) {
        let i = t < 0 ? In(e.node(0), e.node(r), e.before(r + 1), e.index(r), t, n) : In(e.node(0), e.node(r), e.after(r + 1), e.index(r) + 1, t, n);
        if (i) return i;
      }
      return null;
    }
    static near(e, t = 1) {
      return this.findFrom(e, t) || this.findFrom(e, -t) || new Pn(e.node(0));
    }
    static atStart(e) {
      return In(e, e, 0, 0, 1) || new Pn(e);
    }
    static atEnd(e) {
      return In(e, e, e.content.size, e.childCount, -1) || new Pn(e);
    }
    static fromJSON(e, t) {
      if (!t || !t.type) throw RangeError(`Invalid input for Selection.fromJSON`);
      let n = On[t.type];
      if (!n) throw RangeError(`No selection type ${t.type} defined`);
      return n.fromJSON(e, t);
    }
    static jsonID(e, t) {
      if (e in On) throw RangeError(`Duplicate use of selection JSON ID ` + e);
      return ((On[e] = t), (t.prototype.jsonID = e), t);
    }
    getBookmark() {
      return C.between(this.$anchor, this.$head).getBookmark();
    }
  };
S.prototype.visible = !0;
var kn = class {
    constructor(e, t) {
      ((this.$from = e), (this.$to = t));
    }
  },
  An = !1;
function jn(e) {
  !An && !e.parent.inlineContent && ((An = !0), console.warn(`TextSelection endpoint not pointing into a node with inline content (` + e.parent.type.name + `)`));
}
var C = class e extends S {
  constructor(e, t = e) {
    (jn(e), jn(t), super(e, t));
  }
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(t, n) {
    let r = t.resolve(n.map(this.head));
    if (!r.parent.inlineContent) return S.near(r);
    let i = t.resolve(n.map(this.anchor));
    return new e(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = y.empty) {
    if ((super.replace(e, t), t == y.empty)) {
      let t = this.$from.marksAcross(this.$to);
      t && e.ensureMarks(t);
    }
  }
  eq(t) {
    return t instanceof e && t.anchor == this.anchor && t.head == this.head;
  }
  getBookmark() {
    return new Mn(this.anchor, this.head);
  }
  toJSON() {
    return { type: `text`, anchor: this.anchor, head: this.head };
  }
  static fromJSON(t, n) {
    if (typeof n.anchor != `number` || typeof n.head != `number`) throw RangeError(`Invalid input for TextSelection.fromJSON`);
    return new e(t.resolve(n.anchor), t.resolve(n.head));
  }
  static create(e, t, n = t) {
    let r = e.resolve(t);
    return new this(r, n == t ? r : e.resolve(n));
  }
  static between(t, n, r) {
    let i = t.pos - n.pos;
    if (((!r || i) && (r = i >= 0 ? 1 : -1), !n.parent.inlineContent)) {
      let e = S.findFrom(n, r, !0) || S.findFrom(n, -r, !0);
      if (e) n = e.$head;
      else return S.near(n, r);
    }
    return (
      t.parent.inlineContent || (i == 0 ? (t = n) : ((t = (S.findFrom(t, -r, !0) || S.findFrom(t, r, !0)).$anchor), t.pos < n.pos != i < 0 && (t = n))),
      new e(t, n)
    );
  }
};
S.jsonID(`text`, C);
var Mn = class e {
    constructor(e, t) {
      ((this.anchor = e), (this.head = t));
    }
    map(t) {
      return new e(t.map(this.anchor), t.map(this.head));
    }
    resolve(e) {
      return C.between(e.resolve(this.anchor), e.resolve(this.head));
    }
  },
  w = class e extends S {
    constructor(e) {
      let t = e.nodeAfter,
        n = e.node(0).resolve(e.pos + t.nodeSize);
      (super(e, n), (this.node = t));
    }
    map(t, n) {
      let { deleted: r, pos: i } = n.mapResult(this.anchor),
        a = t.resolve(i);
      return r ? S.near(a) : new e(a);
    }
    content() {
      return new y(p.from(this.node), 0, 0);
    }
    eq(t) {
      return t instanceof e && t.anchor == this.anchor;
    }
    toJSON() {
      return { type: `node`, anchor: this.anchor };
    }
    getBookmark() {
      return new Nn(this.anchor);
    }
    static fromJSON(t, n) {
      if (typeof n.anchor != `number`) throw RangeError(`Invalid input for NodeSelection.fromJSON`);
      return new e(t.resolve(n.anchor));
    }
    static create(t, n) {
      return new e(t.resolve(n));
    }
    static isSelectable(e) {
      return !e.isText && e.type.spec.selectable !== !1;
    }
  };
((w.prototype.visible = !1), S.jsonID(`node`, w));
var Nn = class e {
    constructor(e) {
      this.anchor = e;
    }
    map(t) {
      let { deleted: n, pos: r } = t.mapResult(this.anchor);
      return n ? new Mn(r, r) : new e(r);
    }
    resolve(e) {
      let t = e.resolve(this.anchor),
        n = t.nodeAfter;
      return n && w.isSelectable(n) ? new w(t) : S.near(t);
    }
  },
  Pn = class e extends S {
    constructor(e) {
      super(e.resolve(0), e.resolve(e.content.size));
    }
    replace(e, t = y.empty) {
      if (t == y.empty) {
        e.delete(0, e.doc.content.size);
        let t = S.atStart(e.doc);
        t.eq(e.selection) || e.setSelection(t);
      } else super.replace(e, t);
    }
    toJSON() {
      return { type: `all` };
    }
    static fromJSON(t) {
      return new e(t);
    }
    map(t) {
      return new e(t);
    }
    eq(t) {
      return t instanceof e;
    }
    getBookmark() {
      return Fn;
    }
  };
S.jsonID(`all`, Pn);
var Fn = {
  map() {
    return this;
  },
  resolve(e) {
    return new Pn(e);
  },
};
function In(e, t, n, r, i, a = !1) {
  if (t.inlineContent) return C.create(e, n);
  for (let o = r - (i > 0 ? 0 : 1); i > 0 ? o < t.childCount : o >= 0; o += i) {
    let r = t.child(o);
    if (!r.isAtom) {
      let t = In(e, r, n + i, i < 0 ? r.childCount : 0, i, a);
      if (t) return t;
    } else if (!a && w.isSelectable(r)) return w.create(e, n - (i < 0 ? r.nodeSize : 0));
    n += r.nodeSize * i;
  }
  return null;
}
function Ln(e, t, n) {
  let r = e.steps.length - 1;
  if (r < t) return;
  let i = e.steps[r];
  if (!(i instanceof Pt || i instanceof Ft)) return;
  let a = e.mapping.maps[r],
    o;
  (a.forEach((e, t, n, r) => {
    o ??= r;
  }),
    e.setSelection(S.near(e.doc.resolve(o), n)));
}
var Rn = 1,
  zn = 2,
  Bn = 4,
  Vn = class extends Dn {
    constructor(e) {
      (super(e.doc),
        (this.curSelectionFor = 0),
        (this.updated = 0),
        (this.meta = Object.create(null)),
        (this.time = Date.now()),
        (this.curSelection = e.selection),
        (this.storedMarks = e.storedMarks));
    }
    get selection() {
      return (
        this.curSelectionFor < this.steps.length &&
          ((this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor))), (this.curSelectionFor = this.steps.length)),
        this.curSelection
      );
    }
    setSelection(e) {
      if (e.$from.doc != this.doc) throw RangeError(`Selection passed to setSelection must point at the current document`);
      return ((this.curSelection = e), (this.curSelectionFor = this.steps.length), (this.updated = (this.updated | Rn) & -3), (this.storedMarks = null), this);
    }
    get selectionSet() {
      return (this.updated & Rn) > 0;
    }
    setStoredMarks(e) {
      return ((this.storedMarks = e), (this.updated |= zn), this);
    }
    ensureMarks(e) {
      return (_.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this);
    }
    addStoredMark(e) {
      return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
    }
    removeStoredMark(e) {
      return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
    }
    get storedMarksSet() {
      return (this.updated & zn) > 0;
    }
    addStep(e, t) {
      (super.addStep(e, t), (this.updated &= -3), (this.storedMarks = null));
    }
    setTime(e) {
      return ((this.time = e), this);
    }
    replaceSelection(e) {
      return (this.selection.replace(this, e), this);
    }
    replaceSelectionWith(e, t = !0) {
      let n = this.selection;
      return (t && (e = e.mark(this.storedMarks || (n.empty ? n.$from.marks() : n.$from.marksAcross(n.$to) || _.none))), n.replaceWith(this, e), this);
    }
    deleteSelection() {
      return (this.selection.replace(this), this);
    }
    insertText(e, t, n) {
      let r = this.doc.type.schema;
      if (t == null) return e ? this.replaceSelectionWith(r.text(e), !0) : this.deleteSelection();
      {
        if (((n ??= t), !e)) return this.deleteRange(t, n);
        let i = this.storedMarks;
        if (!i) {
          let e = this.doc.resolve(t);
          i = n == t ? e.marks() : e.marksAcross(this.doc.resolve(n));
        }
        return (
          this.replaceRangeWith(t, n, r.text(e, i)),
          !this.selection.empty && this.selection.to == t + e.length && this.setSelection(S.near(this.selection.$to)),
          this
        );
      }
    }
    setMeta(e, t) {
      return ((this.meta[typeof e == `string` ? e : e.key] = t), this);
    }
    getMeta(e) {
      return this.meta[typeof e == `string` ? e : e.key];
    }
    get isGeneric() {
      for (let e in this.meta) return !1;
      return !0;
    }
    scrollIntoView() {
      return ((this.updated |= Bn), this);
    }
    get scrolledIntoView() {
      return (this.updated & Bn) > 0;
    }
  };
function Hn(e, t) {
  return !t || !e ? e : e.bind(t);
}
var Un = class {
    constructor(e, t, n) {
      ((this.name = e), (this.init = Hn(t.init, n)), (this.apply = Hn(t.apply, n)));
    }
  },
  Wn = [
    new Un(`doc`, {
      init(e) {
        return e.doc || e.schema.topNodeType.createAndFill();
      },
      apply(e) {
        return e.doc;
      },
    }),
    new Un(`selection`, {
      init(e, t) {
        return e.selection || S.atStart(t.doc);
      },
      apply(e) {
        return e.selection;
      },
    }),
    new Un(`storedMarks`, {
      init(e) {
        return e.storedMarks || null;
      },
      apply(e, t, n, r) {
        return r.selection.$cursor ? e.storedMarks : null;
      },
    }),
    new Un(`scrollToSelection`, {
      init() {
        return 0;
      },
      apply(e, t) {
        return e.scrolledIntoView ? t + 1 : t;
      },
    }),
  ],
  Gn = class {
    constructor(e, t) {
      ((this.schema = e),
        (this.plugins = []),
        (this.pluginsByKey = Object.create(null)),
        (this.fields = Wn.slice()),
        t &&
          t.forEach((e) => {
            if (this.pluginsByKey[e.key]) throw RangeError(`Adding different instances of a keyed plugin (` + e.key + `)`);
            (this.plugins.push(e), (this.pluginsByKey[e.key] = e), e.spec.state && this.fields.push(new Un(e.key, e.spec.state, e)));
          }));
    }
  },
  Kn = class e {
    constructor(e) {
      this.config = e;
    }
    get schema() {
      return this.config.schema;
    }
    get plugins() {
      return this.config.plugins;
    }
    apply(e) {
      return this.applyTransaction(e).state;
    }
    filterTransaction(e, t = -1) {
      for (let n = 0; n < this.config.plugins.length; n++)
        if (n != t) {
          let t = this.config.plugins[n];
          if (t.spec.filterTransaction && !t.spec.filterTransaction.call(t, e, this)) return !1;
        }
      return !0;
    }
    applyTransaction(e) {
      if (!this.filterTransaction(e)) return { state: this, transactions: [] };
      let t = [e],
        n = this.applyInner(e),
        r = null;
      for (;;) {
        let i = !1;
        for (let a = 0; a < this.config.plugins.length; a++) {
          let o = this.config.plugins[a];
          if (o.spec.appendTransaction) {
            let s = r ? r[a].n : 0,
              c = r ? r[a].state : this,
              l = s < t.length && o.spec.appendTransaction.call(o, s ? t.slice(s) : t, c, n);
            if (l && n.filterTransaction(l, a)) {
              if ((l.setMeta(`appendedTransaction`, e), !r)) {
                r = [];
                for (let e = 0; e < this.config.plugins.length; e++) r.push(e < a ? { state: n, n: t.length } : { state: this, n: 0 });
              }
              (t.push(l), (n = n.applyInner(l)), (i = !0));
            }
            r && (r[a] = { state: n, n: t.length });
          }
        }
        if (!i) return { state: n, transactions: t };
      }
    }
    applyInner(t) {
      if (!t.before.eq(this.doc)) throw RangeError(`Applying a mismatched transaction`);
      let n = new e(this.config),
        r = this.config.fields;
      for (let e = 0; e < r.length; e++) {
        let i = r[e];
        n[i.name] = i.apply(t, this[i.name], this, n);
      }
      return n;
    }
    get tr() {
      return new Vn(this);
    }
    static create(t) {
      let n = new Gn(t.doc ? t.doc.type.schema : t.schema, t.plugins),
        r = new e(n);
      for (let e = 0; e < n.fields.length; e++) r[n.fields[e].name] = n.fields[e].init(t, r);
      return r;
    }
    reconfigure(t) {
      let n = new Gn(this.schema, t.plugins),
        r = n.fields,
        i = new e(n);
      for (let e = 0; e < r.length; e++) {
        let n = r[e].name;
        i[n] = this.hasOwnProperty(n) ? this[n] : r[e].init(t, i);
      }
      return i;
    }
    toJSON(e) {
      let t = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
      if ((this.storedMarks && (t.storedMarks = this.storedMarks.map((e) => e.toJSON())), e && typeof e == `object`))
        for (let n in e) {
          if (n == `doc` || n == `selection`) throw RangeError("The JSON fields `doc` and `selection` are reserved");
          let r = e[n],
            i = r.spec.state;
          i && i.toJSON && (t[n] = i.toJSON.call(r, this[r.key]));
        }
      return t;
    }
    static fromJSON(t, n, r) {
      if (!n) throw RangeError(`Invalid input for EditorState.fromJSON`);
      if (!t.schema) throw RangeError(`Required config field 'schema' missing`);
      let i = new Gn(t.schema, t.plugins),
        a = new e(i);
      return (
        i.fields.forEach((e) => {
          if (e.name == `doc`) a.doc = b.fromJSON(t.schema, n.doc);
          else if (e.name == `selection`) a.selection = S.fromJSON(a.doc, n.selection);
          else if (e.name == `storedMarks`) n.storedMarks && (a.storedMarks = n.storedMarks.map(t.schema.markFromJSON));
          else {
            if (r)
              for (let i in r) {
                let o = r[i],
                  s = o.spec.state;
                if (o.key == e.name && s && s.fromJSON && Object.prototype.hasOwnProperty.call(n, i)) {
                  a[e.name] = s.fromJSON.call(o, t, n[i], a);
                  return;
                }
              }
            a[e.name] = e.init(t, a);
          }
        }),
        a
      );
    }
  };
function qn(e, t, n) {
  for (let r in e) {
    let i = e[r];
    (i instanceof Function ? (i = i.bind(t)) : r == `handleDOMEvents` && (i = qn(i, t, {})), (n[r] = i));
  }
  return n;
}
var Jn = class {
    constructor(e) {
      ((this.spec = e), (this.props = {}), e.props && qn(e.props, this, this.props), (this.key = e.key ? e.key.key : Xn(`plugin`)));
    }
    getState(e) {
      return e[this.key];
    }
  },
  Yn = Object.create(null);
function Xn(e) {
  return e in Yn ? e + `$` + ++Yn[e] : ((Yn[e] = 0), e + `$`);
}
var Zn = class {
    constructor(e = `key`) {
      this.key = Xn(e);
    }
    get(e) {
      return e.config.pluginsByKey[this.key];
    }
    getState(e) {
      return e[this.key];
    }
  },
  T = function (e) {
    for (var t = 0; ; t++) if (((e = e.previousSibling), !e)) return t;
  },
  Qn = function (e) {
    let t = e.assignedSlot || e.parentNode;
    return t && t.nodeType == 11 ? t.host : t;
  },
  $n = null,
  er = function (e, t, n) {
    let r = ($n ||= document.createRange());
    return (r.setEnd(e, n ?? e.nodeValue.length), r.setStart(e, t || 0), r);
  },
  tr = function () {
    $n = null;
  },
  nr = function (e, t, n, r) {
    return n && (ir(e, t, n, r, -1) || ir(e, t, n, r, 1));
  },
  rr = /^(img|br|input|textarea|hr)$/i;
function ir(e, t, n, r, i) {
  for (;;) {
    if (e == n && t == r) return !0;
    if (t == (i < 0 ? 0 : ar(e))) {
      let n = e.parentNode;
      if (!n || !E(n) || ur(e) || rr.test(e.nodeName) || e.contentEditable == `false`) return !1;
      ((t = T(e) + (i < 0 ? 0 : 1)), (e = n));
    } else if (E(e)) {
      let n = e.childNodes[t + (i < 0 ? -1 : 0)];
      if (E(n) && n.contentEditable == `false`) {
        if (n.pmViewDesc?.ignoreForSelection) t += i;
        else return !1;
      } else ((e = n), (t = i < 0 ? ar(e) : 0));
    } else return !1;
  }
}
function ar(e) {
  return e.nodeType == 3 ? e.nodeValue.length : e.childNodes.length;
}
function E(e) {
  return e.nodeType == 1;
}
function D(e) {
  return e.nodeType == 3;
}
function or(e, t) {
  return t ? e.contains(E(t) ? t : t.parentNode) : !1;
}
function sr(e, t) {
  for (;;) {
    if (D(e) && t) return e;
    if (E(e) && t > 0) {
      if (e.contentEditable == `false`) return null;
      ((e = e.childNodes[t - 1]), (t = ar(e)));
    } else if (e.parentNode && !ur(e)) ((t = T(e)), (e = e.parentNode));
    else return null;
  }
}
function cr(e, t) {
  for (;;) {
    if (D(e) && t < e.nodeValue.length) return e;
    if (E(e) && t < e.childNodes.length) {
      if (e.contentEditable == `false`) return null;
      ((e = e.childNodes[t]), (t = 0));
    } else if (e.parentNode && !ur(e)) ((t = T(e) + 1), (e = e.parentNode));
    else return null;
  }
}
function lr(e, t, n) {
  for (let r = t == 0, i = t == ar(e); r || i;) {
    if (e == n) return !0;
    let t = T(e);
    if (((e = e.parentNode), !e)) return !1;
    ((r &&= t == 0), (i &&= t == ar(e)));
  }
}
function ur(e) {
  let t;
  for (let n = e; n && !(t = n.pmViewDesc); n = n.parentNode);
  return t && t.node && t.node.isBlock && (t.dom == e || t.contentDOM == e);
}
var dr = function (e) {
  return e.focusNode && nr(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset);
};
function fr(e, t) {
  let n = document.createEvent(`Event`);
  return (n.initEvent(`keydown`, !0, !0), (n.keyCode = e), (n.key = n.code = t), n);
}
function pr(e) {
  let t = e.activeElement;
  for (; t && t.shadowRoot;) t = t.shadowRoot.activeElement;
  return t;
}
function mr(e, t, n) {
  if (e.caretPositionFromPoint)
    try {
      let r = e.caretPositionFromPoint(t, n);
      if (r) return { node: r.offsetNode, offset: Math.min(ar(r.offsetNode), r.offset) };
    } catch {}
  if (e.caretRangeFromPoint) {
    let r = e.caretRangeFromPoint(t, n);
    if (r) return { node: r.startContainer, offset: Math.min(ar(r.startContainer), r.startOffset) };
  }
}
var hr = typeof navigator < `u` ? navigator : null,
  gr = typeof document < `u` ? document : null,
  _r = (hr && hr.userAgent) || ``,
  vr = /Edge\/(\d+)/.exec(_r),
  yr = /MSIE \d/.exec(_r),
  br = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(_r),
  xr = !!(yr || br || vr),
  Sr = yr ? document.documentMode : br ? +br[1] : vr ? +vr[1] : 0,
  Cr = !xr && /gecko\/(\d+)/i.test(_r);
Cr && +(/Firefox\/(\d+)/.exec(_r) || [0, 0])[1];
var wr = !xr && /Chrome\/(\d+)/.exec(_r),
  Tr = !!wr,
  Er = wr ? +wr[1] : 0,
  Dr = !xr && !!hr && /Apple Computer/.test(hr.vendor),
  Or = Dr && (/Mobile\/\w+/.test(_r) || (!!hr && hr.maxTouchPoints > 2)),
  kr = Or || (hr ? /Mac/.test(hr.platform) : !1),
  Ar = hr ? /Win/.test(hr.platform) : !1,
  jr = /Android \d/.test(_r),
  Mr = !!gr && `webkitFontSmoothing` in gr.documentElement.style,
  Nr = Mr ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
function Pr(e) {
  let t = e.defaultView && e.defaultView.visualViewport;
  return t ? { left: 0, right: t.width, top: 0, bottom: t.height } : { left: 0, right: e.documentElement.clientWidth, top: 0, bottom: e.documentElement.clientHeight };
}
function Fr(e, t) {
  return typeof e == `number` ? e : e[t];
}
function Ir(e) {
  let t = e.getBoundingClientRect(),
    n = t.width / e.offsetWidth || 1,
    r = t.height / e.offsetHeight || 1;
  return { left: t.left, right: t.left + e.clientWidth * n, top: t.top, bottom: t.top + e.clientHeight * r };
}
function Lr(e, t, n) {
  if (!Qr(t) && t.left == 0) return;
  let r = e.someProp(`scrollThreshold`) || 0,
    i = e.someProp(`scrollMargin`) || 5,
    a = e.dom.ownerDocument;
  for (let o = n || e.dom; o;) {
    if (!E(o)) {
      o = Qn(o);
      continue;
    }
    let e = o == a.body,
      n = e ? Pr(a) : Ir(o),
      s = 0,
      c = 0;
    if (
      (t.top < n.top + Fr(r, `top`)
        ? (c = -(n.top - t.top + Fr(i, `top`)))
        : t.bottom > n.bottom - Fr(r, `bottom`) && (c = t.bottom - t.top > n.bottom - n.top ? t.top + Fr(i, `top`) - n.top : t.bottom - n.bottom + Fr(i, `bottom`)),
      t.left < n.left + Fr(r, `left`) ? (s = -(n.left - t.left + Fr(i, `left`))) : t.right > n.right - Fr(r, `right`) && (s = t.right - n.right + Fr(i, `right`)),
      s || c)
    ) {
      if (e) a.defaultView.scrollBy(s, c);
      else {
        let e = o.scrollLeft,
          n = o.scrollTop;
        (c && (o.scrollTop += c), s && (o.scrollLeft += s));
        let r = o.scrollLeft - e,
          i = o.scrollTop - n;
        t = { left: t.left - r, top: t.top - i, right: t.right - r, bottom: t.bottom - i };
      }
    }
    let l = e ? `fixed` : getComputedStyle(o).position;
    if (/^(fixed|sticky)$/.test(l)) break;
    o = l == `absolute` ? o.offsetParent : Qn(o);
  }
}
function Rr(e) {
  let t = e.dom.getBoundingClientRect(),
    n = Math.max(0, t.top),
    r,
    i;
  for (let a = (t.left + t.right) / 2, o = n + 1; o < Math.min(innerHeight, t.bottom); o += 5) {
    let t = e.root.elementFromPoint(a, o);
    if (!t || t == e.dom || !e.dom.contains(t)) continue;
    let s = t.getBoundingClientRect();
    if (s.top >= n - 20) {
      ((r = t), (i = s.top));
      break;
    }
  }
  return { refDOM: r, refTop: i, stack: zr(e.dom) };
}
function zr(e) {
  let t = [],
    n = e.ownerDocument;
  for (let r = e; r && (t.push({ dom: r, top: r.scrollTop, left: r.scrollLeft }), e != n); r = Qn(r));
  return t;
}
function Br({ refDOM: e, refTop: t, stack: n }) {
  let r = e ? e.getBoundingClientRect().top : 0;
  Vr(n, r == 0 ? 0 : r - t);
}
function Vr(e, t) {
  for (let n = 0; n < e.length; n++) {
    let { dom: r, top: i, left: a } = e[n];
    (r.scrollTop != i + t && (r.scrollTop = i + t), r.scrollLeft != a && (r.scrollLeft = a));
  }
}
var Hr = null;
function Ur(e) {
  if (e.setActive) return e.setActive();
  if (Hr) return e.focus(Hr);
  let t = zr(e);
  (e.focus(
    Hr == null
      ? {
          get preventScroll() {
            return ((Hr = { preventScroll: !0 }), !0);
          },
        }
      : void 0,
  ),
    Hr || ((Hr = !1), Vr(t, 0)));
}
function Wr(e, t) {
  let n,
    r = 2e8,
    i,
    a = 0,
    o = t.top,
    s = t.top,
    c,
    l;
  for (let u = e.firstChild, d = 0; u; u = u.nextSibling, d++) {
    let e;
    if (E(u)) e = u.getClientRects();
    else if (D(u)) e = er(u).getClientRects();
    else continue;
    for (let f = 0; f < e.length; f++) {
      let p = e[f];
      if (p.top <= o && p.bottom >= s) {
        ((o = Math.max(p.bottom, o)), (s = Math.min(p.top, s)));
        let e = p.left > t.left ? p.left - t.left : p.right < t.left ? t.left - p.right : 0;
        if (e < r) {
          ((n = u), (r = e), (i = e && D(n) ? { left: p.right < t.left ? p.right : p.left, top: t.top } : t), E(u) && e && (a = d + +(t.left >= (p.left + p.right) / 2)));
          continue;
        }
      } else p.top > t.top && !c && p.left <= t.left && p.right >= t.left && ((c = u), (l = { left: Math.max(p.left, Math.min(p.right, t.left)), top: p.top }));
      !n && ((t.left >= p.right && t.top >= p.top) || (t.left >= p.left && t.top >= p.bottom)) && (a = d + 1);
    }
  }
  return (!n && c && ((n = c), (i = l), (r = 0)), n && D(n) ? Gr(n, i) : !n || r ? { node: e, offset: a } : Wr(n, i));
}
function Gr(e, t) {
  let n = e.nodeValue.length,
    r = document.createRange(),
    i;
  for (let a = 0; a < n; a++) {
    (r.setEnd(e, a + 1), r.setStart(e, a));
    let n = $r(r, 1);
    if (n.top != n.bottom && Kr(t, n)) {
      i = { node: e, offset: a + +(t.left >= (n.left + n.right) / 2) };
      break;
    }
  }
  return (r.detach(), i || { node: e, offset: 0 });
}
function Kr(e, t) {
  return e.left >= t.left - 1 && e.left <= t.right + 1 && e.top >= t.top - 1 && e.top <= t.bottom + 1;
}
function qr(e, t) {
  let n = e.parentNode;
  return n && /^li$/i.test(n.nodeName) && t.left < e.getBoundingClientRect().left ? n : e;
}
function Jr(e, t, n) {
  let { node: r, offset: i } = Wr(t, n),
    a = -1;
  if (E(r) && !r.firstChild) {
    let e = r.getBoundingClientRect();
    a = e.left != e.right && n.left > (e.left + e.right) / 2 ? 1 : -1;
  }
  return e.docView.posFromDOM(r, i, a);
}
function Yr(e, t, n, r) {
  let i = -1;
  for (let n = t, a = !1; n != e.dom;) {
    let t = e.docView.nearestDesc(n, !0),
      o;
    if (!t) return null;
    if (
      E(t.dom) &&
      ((t.node.isBlock && t.parent) || !t.contentDOM) &&
      ((o = t.dom.getBoundingClientRect()).width || o.height) &&
      (t.node.isBlock &&
        t.parent &&
        !/^T(R|BODY|HEAD|FOOT)$/.test(t.dom.nodeName) &&
        ((!a && o.left > r.left) || o.top > r.top ? (i = t.posBefore) : ((!a && o.right < r.left) || o.bottom < r.top) && (i = t.posAfter), (a = !0)),
      !t.contentDOM && i < 0 && !t.node.isText)
    )
      return (t.node.isBlock ? r.top < (o.top + o.bottom) / 2 : r.left < (o.left + o.right) / 2) ? t.posBefore : t.posAfter;
    n = t.dom.parentNode;
  }
  return i > -1 ? i : e.docView.posFromDOM(t, n, -1);
}
function Xr(e, t, n) {
  let r = e.childNodes.length;
  if (r && n.top < n.bottom)
    for (let i = Math.max(0, Math.min(r - 1, Math.floor((r * (t.top - n.top)) / (n.bottom - n.top)) - 2)), a = i; ;) {
      let n = e.childNodes[a];
      if (E(n)) {
        let e = n.getClientRects();
        for (let r = 0; r < e.length; r++) {
          let i = e[r];
          if (Kr(t, i)) return Xr(n, t, i);
        }
      }
      if ((a = (a + 1) % r) == i) break;
    }
  return e;
}
function Zr(e, t) {
  let n = e.dom.ownerDocument,
    r,
    i = 0,
    a = mr(n, t.left, t.top);
  a && ({ node: r, offset: i } = a);
  let o = (e.root.elementFromPoint ? e.root : n).elementFromPoint(t.left, t.top),
    s;
  if (!o || !e.dom.contains(o)) {
    let n = e.dom.getBoundingClientRect();
    if (!Kr(t, n) || ((o = Xr(e.dom, t, n)), !o)) return null;
  }
  if (Dr) for (let e = o; r && e; e = Qn(e)) e.draggable && (r = void 0);
  if (((o = qr(o, t)), r)) {
    if (Cr && E(r) && ((i = Math.min(i, r.childNodes.length)), i < r.childNodes.length)) {
      let e = r.childNodes[i],
        n;
      e.nodeName == `IMG` && (n = e.getBoundingClientRect()).right <= t.left && n.bottom > t.top && i++;
    }
    let n;
    (Mr && i && E(r) && E((n = r.childNodes[i - 1])) && n.contentEditable == `false` && n.getBoundingClientRect().top >= t.top && i--,
      r == e.dom && i == r.childNodes.length - 1 && E(r.lastChild) && t.top > r.lastChild.getBoundingClientRect().bottom
        ? (s = e.state.doc.content.size)
        : (i == 0 || !E(r) || r.childNodes[i - 1].nodeName != `BR`) && (s = Yr(e, r, i, t)));
  }
  s ??= Jr(e, o, t);
  let c = e.docView.nearestDesc(o, !0);
  return { pos: s, inside: c ? c.posAtStart - c.border : -1 };
}
function Qr(e) {
  return e.top < e.bottom || e.left < e.right;
}
function $r(e, t) {
  let n = e.getClientRects();
  if (n.length) {
    let e = n[t < 0 ? 0 : n.length - 1];
    if (Qr(e)) return e;
  }
  return Array.prototype.find.call(n, Qr) || e.getBoundingClientRect();
}
var ei = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function ti(e, t, n) {
  let { node: r, offset: i, atom: a } = e.docView.domFromPos(t, n < 0 ? -1 : 1),
    o = Mr || Cr;
  if (D(r)) {
    if (o && (ei.test(r.nodeValue) || (n < 0 ? !i : i == r.nodeValue.length))) {
      let e = $r(er(r, i, i), n);
      if (Cr && i && /\s/.test(r.nodeValue[i - 1]) && i < r.nodeValue.length) {
        let t = $r(er(r, i - 1, i - 1), -1);
        if (t.top == e.top) {
          let n = $r(er(r, i, i + 1), -1);
          if (n.top != e.top) return ni(n, n.left < t.left);
        }
      }
      return e;
    }
    {
      let e = i,
        t = i,
        a = n < 0 ? 1 : -1;
      return (n < 0 && !i ? (t++, (a = -1)) : n >= 0 && i == r.nodeValue.length ? (e--, (a = 1)) : n < 0 ? e-- : t++, ni($r(er(r, e, t), a), a < 0));
    }
  }
  if (!e.state.doc.resolve(t - (a || 0)).parent.inlineContent) {
    if (a == null && i && (n < 0 || i == ar(r))) {
      let e = r.childNodes[i - 1];
      if (E(e)) return ri(e.getBoundingClientRect(), !1);
    }
    if (a == null && i < ar(r)) {
      let e = r.childNodes[i];
      if (E(e)) return ri(e.getBoundingClientRect(), !0);
    }
    return ri(r.getBoundingClientRect(), n >= 0);
  }
  if (a == null && i && (n < 0 || i == ar(r))) {
    let e = r.childNodes[i - 1],
      t = D(e) ? er(e, ar(e) - +!o) : E(e) && (e.nodeName != `BR` || !e.nextSibling) ? e : null;
    if (t) return ni($r(t, 1), !1);
  }
  if (a == null && i < ar(r)) {
    let e = r.childNodes[i];
    for (; e.pmViewDesc && e.pmViewDesc.ignoreForCoords;) e = e.nextSibling;
    let t = e ? (D(e) ? er(e, 0, +!o) : E(e) ? e : null) : null;
    if (t) return ni($r(t, -1), !0);
  }
  return ni($r(D(r) ? er(r) : r, -n), n >= 0);
}
function ni(e, t) {
  if (e.width == 0) return e;
  let n = t ? e.left : e.right;
  return { top: e.top, bottom: e.bottom, left: n, right: n };
}
function ri(e, t) {
  if (e.height == 0) return e;
  let n = t ? e.top : e.bottom;
  return { top: n, bottom: n, left: e.left, right: e.right };
}
function ii(e, t, n) {
  let r = e.state,
    i = e.root.activeElement;
  (r != t && e.updateState(t), i != e.dom && e.focus());
  try {
    return n();
  } finally {
    (r != t && e.updateState(r), i != e.dom && i && i.focus());
  }
}
function ai(e, t, n) {
  let r = t.selection,
    i = n == `up` ? r.$from : r.$to;
  return ii(e, t, () => {
    let { node: t } = e.docView.domFromPos(i.pos, n == `up` ? -1 : 1);
    for (;;) {
      let n = e.docView.nearestDesc(t, !0);
      if (!n) break;
      if (n.node.isBlock) {
        t = n.contentDOM || n.dom;
        break;
      }
      t = n.dom.parentNode;
    }
    let r = ti(e, i.pos, 1);
    for (let e = t.firstChild; e; e = e.nextSibling) {
      let t;
      if (E(e)) t = e.getClientRects();
      else if (D(e)) t = er(e, 0, e.nodeValue.length).getClientRects();
      else continue;
      for (let e = 0; e < t.length; e++) {
        let i = t[e];
        if (i.bottom > i.top + 1 && (n == `up` ? r.top - i.top > (i.bottom - r.top) * 2 : i.bottom - r.bottom > (r.bottom - i.top) * 2)) return !1;
      }
    }
    return !0;
  });
}
var oi = /[\u0590-\u08ac]/;
function si(e, t, n) {
  let { $head: r } = t.selection;
  if (!r.parent.isTextblock) return !1;
  let i = r.parentOffset,
    a = !i,
    o = i == r.parent.content.size,
    s = e.domSelection();
  return s
    ? !oi.test(r.parent.textContent) || !s.modify
      ? n == `left` || n == `backward`
        ? a
        : o
      : ii(e, t, () => {
          let { focusNode: t, focusOffset: i, anchorNode: a, anchorOffset: o } = e.domSelectionRange(),
            c = s.caretBidiLevel;
          s.modify(`move`, n, `character`);
          let l = r.depth ? e.docView.domAfterPos(r.before()) : e.dom,
            { focusNode: u, focusOffset: d } = e.domSelectionRange(),
            f = (u && !or(l, u)) || (t == u && i == d);
          try {
            (s.collapse(a, o), t && (t != a || i != o) && s.extend && s.extend(t, i));
          } catch {}
          return (c != null && (s.caretBidiLevel = c), f);
        })
    : r.pos == r.start() || r.pos == r.end();
}
var ci = null,
  li = null,
  ui = !1;
function di(e, t, n) {
  return ci == t && li == n ? ui : ((ci = t), (li = n), (ui = n == `up` || n == `down` ? ai(e, t, n) : si(e, t, n)));
}
var fi = 0,
  pi = 1,
  mi = 2,
  hi = 3,
  gi = class {
    constructor(e, t, n, r) {
      ((this.parent = e), (this.children = t), (this.dom = n), (this.contentDOM = r), (this.dirty = fi), (n.pmViewDesc = this));
    }
    matchesWidget(e) {
      return !1;
    }
    matchesMark(e) {
      return !1;
    }
    matchesNode(e, t, n) {
      return !1;
    }
    matchesHack(e) {
      return !1;
    }
    parseRule(e) {
      return null;
    }
    stopEvent(e) {
      return !1;
    }
    get size() {
      let e = 0;
      for (let t = 0; t < this.children.length; t++) e += this.children[t].size;
      return e;
    }
    get border() {
      return 0;
    }
    destroy() {
      ((this.parent = void 0), this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0));
      for (let e = 0; e < this.children.length; e++) this.children[e].destroy();
    }
    posBeforeChild(e) {
      for (let t = 0, n = this.posAtStart; ; t++) {
        let r = this.children[t];
        if (r == e) return n;
        n += r.size;
      }
    }
    get posBefore() {
      return this.parent.posBeforeChild(this);
    }
    get posAtStart() {
      return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
    }
    get posAfter() {
      return this.posBefore + this.size;
    }
    get posAtEnd() {
      return this.posAtStart + this.size - 2 * this.border;
    }
    localPosFromDOM(e, t, n) {
      if (this.contentDOM && or(this.contentDOM, e)) {
        if (n < 0) {
          let n, r;
          if (e == this.contentDOM) n = e.childNodes[t - 1];
          else {
            for (; e.parentNode != this.contentDOM;) e = e.parentNode;
            n = e.previousSibling;
          }
          for (; n && !((r = n.pmViewDesc) && r.parent == this);) n = n.previousSibling;
          return n ? this.posBeforeChild(r) + r.size : this.posAtStart;
        }
        {
          let n, r;
          if (e == this.contentDOM) n = e.childNodes[t];
          else {
            for (; e.parentNode != this.contentDOM;) e = e.parentNode;
            n = e.nextSibling;
          }
          for (; n && !((r = n.pmViewDesc) && r.parent == this);) n = n.nextSibling;
          return n ? this.posBeforeChild(r) : this.posAtEnd;
        }
      }
      let r;
      if (e == this.dom && this.contentDOM) r = t > T(this.contentDOM);
      else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) {
        let n = e.compareDocumentPosition(this.contentDOM);
        r = n & 16 ? t > Array.from(e.childNodes).findIndex((e) => e.contains(this.contentDOM)) : !(n & 4);
      } else if (this.dom.firstChild) {
        if (t == 0)
          for (let t = e; ; t = t.parentNode) {
            if (t == this.dom) {
              r = !1;
              break;
            }
            if (t.previousSibling) break;
          }
        if (r == null && t == e.childNodes.length)
          for (let t = e; ; t = t.parentNode) {
            if (t == this.dom) {
              r = !0;
              break;
            }
            if (t.nextSibling) break;
          }
      }
      return (r ?? n > 0) ? this.posAtEnd : this.posAtStart;
    }
    nearestDesc(e, t = !1) {
      for (let n = !0, r = e; r; r = r.parentNode) {
        let i = this.getDesc(r),
          a;
        if (i && (!t || i.node)) {
          if (n && (a = i.nodeDOM) && !(E(a) ? or(a, e) : a == e)) n = !1;
          else return i;
        }
      }
    }
    getDesc(e) {
      let t = e.pmViewDesc;
      for (let e = t; e; e = e.parent) if (e == this) return t;
    }
    posFromDOM(e, t, n) {
      for (let r = e; r; r = r.parentNode) {
        let i = this.getDesc(r);
        if (i) return i.localPosFromDOM(e, t, n);
      }
      return -1;
    }
    descAt(e) {
      for (let t = 0, n = 0; t < this.children.length; t++) {
        let r = this.children[t],
          i = n + r.size;
        if (n == e && i != n) {
          for (; !r.border && r.children.length;)
            for (let e = 0; e < r.children.length; e++) {
              let t = r.children[e];
              if (t.size) {
                r = t;
                break;
              }
            }
          return r;
        }
        if (e < i) return r.descAt(e - n - r.border);
        n = i;
      }
    }
    domFromPos(e, t) {
      if (!this.contentDOM) return { node: this.dom, offset: 0, atom: e + 1 };
      let n = 0,
        r = 0;
      for (let t = 0; n < this.children.length; n++) {
        let i = this.children[n],
          a = t + i.size;
        if (a > e) {
          r = e - t;
          break;
        }
        t = a;
      }
      if (r) return this.children[n].domFromPos(r - this.children[n].border, t);
      for (; n > 0; n--) {
        let e = this.children[n - 1];
        if (e.size || !(e instanceof Ci || (e instanceof _i && e.side >= 0))) break;
      }
      if (t <= 0) {
        let e,
          r = !0;
        for (; (e = n ? this.children[n - 1] : null), e && e.dom.parentNode != this.contentDOM; n--, r = !1);
        return e && t && r && !e.border && !e.domAtom ? e.domFromPos(e.size, t) : { node: this.contentDOM, offset: e ? T(e.dom) + 1 : 0 };
      }
      {
        let e,
          r = !0;
        for (; (e = n < this.children.length ? this.children[n] : null), e && e.dom.parentNode != this.contentDOM; n++, r = !1);
        return e && r && !e.border && !e.domAtom ? e.domFromPos(0, t) : { node: this.contentDOM, offset: e ? T(e.dom) : this.contentDOM.childNodes.length };
      }
    }
    parseRange(e, t, n = 0) {
      if (this.children.length == 0) return { node: this.contentDOM, from: e, to: t, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
      let r = -1,
        i = -1;
      for (let a = n, o = 0; ; o++) {
        let n = this.children[o],
          s = a + n.size;
        if (r == -1 && e <= s) {
          let i = a + n.border;
          if (e >= i && t <= s - n.border && n.node && n.contentDOM && this.contentDOM.contains(n.contentDOM)) return n.parseRange(e, t, i);
          e = a;
          for (let t = o; t > 0; t--) {
            let n = this.children[t - 1];
            if (n.size && n.dom.parentNode == this.contentDOM && !n.emptyChildAt(1)) {
              r = T(n.dom) + 1;
              break;
            }
            e -= n.size;
          }
          r == -1 && (r = 0);
        }
        if (r > -1 && (s > t || o == this.children.length - 1)) {
          t = s;
          for (let e = o + 1; e < this.children.length; e++) {
            let n = this.children[e];
            if (n.size && n.dom.parentNode == this.contentDOM && !n.emptyChildAt(-1)) {
              i = T(n.dom);
              break;
            }
            t += n.size;
          }
          i == -1 && (i = this.contentDOM.childNodes.length);
          break;
        }
        a = s;
      }
      return { node: this.contentDOM, from: e, to: t, fromOffset: r, toOffset: i };
    }
    emptyChildAt(e) {
      if (this.border || !this.contentDOM || !this.children.length) return !1;
      let t = this.children[e < 0 ? 0 : this.children.length - 1];
      return t.size == 0 || t.emptyChildAt(e);
    }
    domAfterPos(e) {
      let { node: t, offset: n } = this.domFromPos(e, 0);
      if (!E(t) || n == t.childNodes.length) throw RangeError(`No node after pos ` + e);
      return t.childNodes[n];
    }
    setSelection(e, t, n, r = !1) {
      let i = Math.min(e, t),
        a = Math.max(e, t);
      for (let o = 0, s = 0; o < this.children.length; o++) {
        let c = this.children[o],
          l = s + c.size;
        if (i > s && a < l) return c.setSelection(e - s - c.border, t - s - c.border, n, r);
        s = l;
      }
      let o = this.domFromPos(e, e ? -1 : 1),
        s = t == e ? o : this.domFromPos(t, t ? -1 : 1),
        c = n.root.getSelection(),
        l = n.domSelectionRange(),
        u = !1;
      if ((Cr || Dr) && e == t) {
        let { node: e, offset: t } = o;
        if (D(e)) {
          if (
            ((u = !!(
              t &&
              e.nodeValue[t - 1] ==
                `
`
            )),
            u && t == e.nodeValue.length)
          )
            for (let t = e, n; t; t = t.parentNode) {
              if ((n = t.nextSibling)) {
                n.nodeName == `BR` && (o = s = { node: n.parentNode, offset: T(n) + 1 });
                break;
              }
              let e = t.pmViewDesc;
              if (e && e.node && e.node.isBlock) break;
            }
        } else {
          let n = e.childNodes[t - 1];
          u = n && (n.nodeName == `BR` || n.contentEditable == `false`);
        }
      }
      if (Cr && l.focusNode && l.focusNode != s.node && E(l.focusNode)) {
        let e = l.focusNode.childNodes[l.focusOffset];
        e && e.contentEditable == `false` && (r = !0);
      }
      if (!(r || (u && Dr)) && nr(o.node, o.offset, l.anchorNode, l.anchorOffset) && nr(s.node, s.offset, l.focusNode, l.focusOffset)) return;
      let d = !1;
      if ((c.extend || e == t) && !(u && Cr)) {
        c.collapse(o.node, o.offset);
        try {
          (e != t && c.extend(s.node, s.offset), (d = !0));
        } catch {}
      }
      if (!d) {
        if (e > t) {
          let e = o;
          ((o = s), (s = e));
        }
        let n = document.createRange();
        (n.setEnd(s.node, s.offset), n.setStart(o.node, o.offset), c.removeAllRanges(), c.addRange(n));
      }
    }
    ignoreMutation(e) {
      return !this.contentDOM && e.type != `selection`;
    }
    get contentLost() {
      return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
    }
    markDirty(e, t) {
      for (let n = 0, r = 0; r < this.children.length; r++) {
        let i = this.children[r],
          a = n + i.size;
        if (n == a ? e <= a && t >= n : e < a && t > n) {
          let r = n + i.border,
            o = a - i.border;
          if (e >= r && t <= o) {
            ((this.dirty = e == n || t == a ? mi : pi),
              e == r && t == o && (i.contentLost || i.dom.parentNode != this.contentDOM) ? (i.dirty = hi) : i.markDirty(e - r, t - r));
            return;
          }
          i.dirty = i.dom == i.contentDOM && i.dom.parentNode == this.contentDOM && !i.children.length ? mi : hi;
        }
        n = a;
      }
      this.dirty = mi;
    }
    markParentsDirty() {
      let e = 1;
      for (let t = this.parent; t; t = t.parent, e++) {
        let n = e == 1 ? mi : pi;
        t.dirty < n && (t.dirty = n);
      }
    }
    get domAtom() {
      return !1;
    }
    get ignoreForCoords() {
      return !1;
    }
    get ignoreForSelection() {
      return !1;
    }
    isText(e) {
      return !1;
    }
  },
  _i = class extends gi {
    constructor(e, t, n, r) {
      let i,
        a = t.type.toDOM;
      if (
        (typeof a == `function` &&
          (a = a(n, () => {
            if (!i) return r;
            if (i.parent) return i.parent.posBeforeChild(i);
          })),
        !t.type.spec.raw)
      ) {
        let e = E(a) ? a : document.createElement(`span`);
        (e != a && (e.appendChild(a), (a = e)), e.hasAttribute(`contenteditable`) || (e.contentEditable = `false`), e.classList.add(`ProseMirror-widget`));
      }
      (super(e, [], a, null), (this.widget = t), (this.widget = t), (i = this));
    }
    matchesWidget(e) {
      return this.dirty == fi && e.type.eq(this.widget.type);
    }
    parseRule() {
      return { ignore: !0 };
    }
    stopEvent(e) {
      let t = this.widget.spec.stopEvent;
      return t ? t(e) : !1;
    }
    ignoreMutation(e) {
      return e.type != `selection` || this.widget.spec.ignoreSelection;
    }
    destroy() {
      (this.widget.type.destroy(this.dom), super.destroy());
    }
    get domAtom() {
      return !0;
    }
    get ignoreForSelection() {
      return !!this.widget.type.spec.relaxedSide;
    }
    get side() {
      return this.widget.type.side;
    }
  },
  vi = class extends gi {
    constructor(e, t, n, r) {
      (super(e, [], t, null), (this.textDOM = n), (this.text = r));
    }
    get size() {
      return this.text.length;
    }
    localPosFromDOM(e, t) {
      return e == this.textDOM ? this.posAtStart + t : this.posAtStart + (t ? this.size : 0);
    }
    domFromPos(e) {
      return { node: this.textDOM, offset: e };
    }
    ignoreMutation(e) {
      return e.type === `characterData` && e.target.nodeValue == e.oldValue;
    }
  },
  yi = class e extends gi {
    constructor(e, t, n, r, i) {
      (super(e, [], n, r), (this.mark = t), (this.spec = i));
    }
    static create(t, n, r, i) {
      let a = i.nodeViews[n.type.name],
        o = a && a(n, i, r);
      return ((!o || !o.dom) && (o = ot.renderSpec(document, n.type.spec.toDOM(n, r), null, n.attrs)), new e(t, n, o.dom, o.contentDOM || o.dom, o));
    }
    parseRule() {
      return this.dirty & hi || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
    }
    matchesMark(e) {
      return this.dirty != hi && this.mark.eq(e);
    }
    markDirty(e, t) {
      if ((super.markDirty(e, t), this.dirty != fi)) {
        let e = this.parent;
        for (; !e.node;) e = e.parent;
        (e.dirty < this.dirty && (e.dirty = this.dirty), (this.dirty = fi));
      }
    }
    slice(t, n, r) {
      let i = e.create(this.parent, this.mark, !0, r),
        a = this.children,
        o = this.size;
      (n < o && (a = Bi(a, n, o, r)), t > 0 && (a = Bi(a, 0, t, r)));
      for (let e = 0; e < a.length; e++) a[e].parent = i;
      return ((i.children = a), i);
    }
    ignoreMutation(e) {
      return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
    }
    destroy() {
      (this.spec.destroy && this.spec.destroy(), super.destroy());
    }
  },
  bi = class e extends gi {
    constructor(e, t, n, r, i, a, o) {
      (super(e, [], i, a), (this.node = t), (this.outerDeco = n), (this.innerDeco = r), (this.nodeDOM = o));
    }
    static create(t, n, r, i, a, o) {
      let s = a.nodeViews[n.type.name],
        c,
        l =
          s &&
          s(
            n,
            a,
            () => {
              if (!c) return o;
              if (c.parent) return c.parent.posBeforeChild(c);
            },
            r,
            i,
          ),
        u = l && l.dom,
        d = l && l.contentDOM;
      if (n.isText) {
        if (!u) u = document.createTextNode(n.text);
        else if (!D(u)) throw RangeError(`Text must be rendered as a DOM text node`);
      } else if (!u) {
        let e = ot.renderSpec(document, n.type.spec.toDOM(n), null, n.attrs);
        ({ dom: u, contentDOM: d } = e);
      }
      !d && !n.isText && u.nodeName != `BR` && (u.hasAttribute(`contenteditable`) || (u.contentEditable = `false`), n.type.spec.draggable && (u.draggable = !0));
      let f = u;
      return ((u = ji(u, r, n)), l ? (c = new wi(t, n, r, i, u, d || null, f, l)) : n.isText ? new Si(t, n, r, i, u, f) : new e(t, n, r, i, u, d || null, f));
    }
    parseRule(e) {
      if (this.node.type.spec.reparseInView) return null;
      let t = { node: this.node.type.name, attrs: this.node.attrs };
      if ((this.node.type.whitespace == `pre` && (t.preserveWhitespace = `full`), !this.contentDOM)) t.getContent = () => this.node.content;
      else if (!this.contentLost) t.contentElement = this.contentDOM;
      else {
        for (let e = this.children.length - 1; e >= 0; e--) {
          let n = this.children[e];
          if (this.dom.contains(n.dom.parentNode)) {
            t.contentElement = n.dom.parentNode;
            break;
          }
        }
        if (!t.contentElement) {
          let n = e && e.find((t) => E(t) && e.indexOf(t.parentNode) < 0 && this.dom.contains(t));
          n ? (t.contentElement = n) : (t.getContent = () => p.empty);
        }
      }
      return t;
    }
    matchesNode(e, t, n) {
      return this.dirty == fi && e.eq(this.node) && Mi(t, this.outerDeco) && n.eq(this.innerDeco);
    }
    get size() {
      return this.node.nodeSize;
    }
    get border() {
      return +!this.node.isLeaf;
    }
    updateChildren(e, t) {
      let n = this.node.inlineContent,
        r = t,
        i = e.composing ? this.localCompositionInfo(e, t) : null,
        a = i && i.pos > -1 ? i : null,
        o = i && i.pos < 0,
        s = new Pi(this, a && a.node, e),
        c = this.node.inlineContent,
        l = c && this.node.isBlock;
      (Li(
        this.node,
        this.innerDeco,
        (t, i, a) => {
          (t.spec.marks
            ? s.syncToMarks(t.spec.marks, n, e, i)
            : t.type.side >= 0 && !a && s.syncToMarks(i == this.node.childCount ? _.none : this.node.child(i).marks, n, e, i),
            s.placeWidget(t, e, r));
        },
        (t, a, u, d) => {
          (s.syncToMarks(t.marks, n, e, d), l && t.isAtom && !t.isText && s.addHackNode(`IMG`, s.top));
          let f;
          (s.findNodeMatch(t, a, u, d) ||
            (o && e.state.selection.from > r && e.state.selection.to < r + t.nodeSize && (f = s.findIndexWithChild(i.node)) > -1 && s.updateNodeAt(t, a, u, f, e)) ||
            s.updateNextNode(t, a, u, e, d, r) ||
            s.addNode(t, a, u, e, r),
            (r += t.nodeSize),
            c && (l = t.isAtom && !t.isText));
        },
      ),
        s.syncToMarks([], n, e, 0),
        this.node.isTextblock && s.addTextblockHacks(),
        s.destroyRest(),
        (s.changed || this.dirty == mi) && (a && this.protectLocalComposition(e, a), Ti(this.contentDOM, this.children, e), Or && Ri(this.dom)));
    }
    localCompositionInfo(e, t) {
      let { from: n, to: r } = e.state.selection;
      if (!(e.state.selection instanceof C) || n < t || r > t + this.node.content.size) return null;
      let i = e.input.compositionNode;
      if (!i || !this.dom.contains(i.parentNode)) return null;
      if (this.node.inlineContent) {
        let e = i.nodeValue,
          a = zi(this.node.content, e, n - t, r - t);
        return a < 0 ? null : { node: i, pos: a, text: e };
      }
      return { node: i, pos: -1, text: `` };
    }
    protectLocalComposition(e, { node: t, pos: n, text: r }) {
      if (this.getDesc(t)) return;
      let i = t;
      for (; i.parentNode != this.contentDOM; i = i.parentNode) {
        for (; i.previousSibling;) i.parentNode.removeChild(i.previousSibling);
        for (; i.nextSibling;) i.parentNode.removeChild(i.nextSibling);
        i.pmViewDesc && (i.pmViewDesc = void 0);
      }
      let a = new vi(this, i, t, r);
      (e.input.compositionNodes.push(a), (this.children = Bi(this.children, n, n + r.length, e, a)));
    }
    update(e, t, n, r) {
      return this.dirty == hi || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, t, n, r), !0);
    }
    updateInner(e, t, n, r) {
      (this.updateOuterDeco(t), (this.node = e), (this.innerDeco = n), this.contentDOM && this.updateChildren(r, this.posAtStart), (this.dirty = fi));
    }
    updateOuterDeco(e) {
      if (Mi(e, this.outerDeco)) return;
      let t = !E(this.nodeDOM),
        n = this.dom;
      ((this.dom = ki(this.dom, this.nodeDOM, Oi(this.outerDeco, this.node, t), Oi(e, this.node, t))),
        this.dom != n && ((n.pmViewDesc = void 0), (this.dom.pmViewDesc = this)),
        (this.outerDeco = e));
    }
    selectNode() {
      E(this.nodeDOM) && (this.nodeDOM.classList.add(`ProseMirror-selectednode`), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
    }
    deselectNode() {
      E(this.nodeDOM) &&
        (this.nodeDOM.classList.remove(`ProseMirror-selectednode`), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute(`draggable`));
    }
    get domAtom() {
      return this.node.isAtom;
    }
  };
function xi(e, t, n, r, i) {
  ji(r, t, e);
  let a = new bi(void 0, e, t, n, r, r, r);
  return (a.contentDOM && a.updateChildren(i, 0), a);
}
var Si = class e extends bi {
    constructor(e, t, n, r, i, a) {
      super(e, t, n, r, i, null, a);
    }
    parseRule() {
      let e = this.nodeDOM.parentNode;
      for (; e && e != this.dom && !e.pmIsDeco;) e = e.parentNode;
      return { skip: e || !0 };
    }
    update(e, t, n, r) {
      return this.dirty == hi || (this.dirty != fi && !this.inParent()) || !e.sameMarkup(this.node)
        ? !1
        : (this.updateOuterDeco(t),
          (this.dirty != fi || e.text != this.node.text) &&
            e.text != this.nodeDOM.nodeValue &&
            ((this.nodeDOM.nodeValue = e.text), r.trackWrites == this.nodeDOM && (r.trackWrites = null)),
          (this.node = e),
          (this.dirty = fi),
          !0);
    }
    inParent() {
      let e = this.parent.contentDOM;
      for (let t = this.nodeDOM; t; t = t.parentNode) if (t == e) return !0;
      return !1;
    }
    domFromPos(e) {
      return { node: this.nodeDOM, offset: e };
    }
    localPosFromDOM(e, t, n) {
      return e == this.nodeDOM ? this.posAtStart + Math.min(t, this.node.text.length) : super.localPosFromDOM(e, t, n);
    }
    ignoreMutation(e) {
      return e.type != `characterData` && e.type != `selection`;
    }
    slice(t, n, r) {
      let i = this.node.cut(t, n),
        a = document.createTextNode(i.text);
      return new e(this.parent, i, this.outerDeco, this.innerDeco, a, a);
    }
    markDirty(e, t) {
      (super.markDirty(e, t), this.dom != this.nodeDOM && (e == 0 || t == this.nodeDOM.nodeValue.length) && (this.dirty = hi));
    }
    get domAtom() {
      return !1;
    }
    isText(e) {
      return this.node.text == e;
    }
  },
  Ci = class extends gi {
    parseRule() {
      return { ignore: !0 };
    }
    matchesHack(e) {
      return this.dirty == fi && this.dom.nodeName == e;
    }
    get domAtom() {
      return !0;
    }
    get ignoreForCoords() {
      return this.dom.nodeName == `IMG`;
    }
  },
  wi = class extends bi {
    constructor(e, t, n, r, i, a, o, s) {
      (super(e, t, n, r, i, a, o), (this.spec = s));
    }
    update(e, t, n, r) {
      if (this.dirty == hi) return !1;
      if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) {
        let i = this.spec.update(e, t, n);
        return (i && this.updateInner(e, t, n, r), i);
      }
      return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, t, n, r);
    }
    selectNode() {
      this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
    }
    deselectNode() {
      this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
    }
    setSelection(e, t, n, r) {
      this.spec.setSelection ? this.spec.setSelection(e, t, n.root) : super.setSelection(e, t, n, r);
    }
    destroy() {
      (this.spec.destroy && this.spec.destroy(), super.destroy());
    }
    stopEvent(e) {
      return this.spec.stopEvent ? this.spec.stopEvent(e) : !1;
    }
    ignoreMutation(e) {
      return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
    }
  };
function Ti(e, t, n) {
  let r = e.firstChild,
    i = !1;
  for (let a = 0; a < t.length; a++) {
    let o = t[a],
      s = o.dom;
    if (s.parentNode == e) {
      for (; s != r;) ((r = Ni(r)), (i = !0));
      r = r.nextSibling;
    } else ((i = !0), e.insertBefore(s, r));
    if (o instanceof yi) {
      let t = r ? r.previousSibling : e.lastChild;
      (Ti(o.contentDOM, o.children, n), (r = t ? t.nextSibling : e.firstChild));
    }
  }
  for (; r;) ((r = Ni(r)), (i = !0));
  i && n.trackWrites == e && (n.trackWrites = null);
}
var Ei = function (e) {
  e && (this.nodeName = e);
};
Ei.prototype = Object.create(null);
var Di = [new Ei()];
function Oi(e, t, n) {
  if (e.length == 0) return Di;
  let r = n ? Di[0] : new Ei(),
    i = [r];
  for (let a = 0; a < e.length; a++) {
    let o = e[a].type.attrs;
    if (o) {
      o.nodeName && i.push((r = new Ei(o.nodeName)));
      for (let e in o) {
        let a = o[e];
        a != null &&
          (n && i.length == 1 && i.push((r = new Ei(t.isInline ? `span` : `div`))),
          e == `class` ? (r.class = (r.class ? r.class + ` ` : ``) + a) : e == `style` ? (r.style = (r.style ? r.style + `;` : ``) + a) : e != `nodeName` && (r[e] = a));
      }
    }
  }
  return i;
}
function ki(e, t, n, r) {
  if (n == Di && r == Di) return t;
  let i = t;
  for (let t = 0; t < r.length; t++) {
    let a = r[t],
      o = n[t];
    if (t) {
      let t;
      ((o && o.nodeName == a.nodeName && i != e && (t = i.parentNode) && t.nodeName.toLowerCase() == a.nodeName) ||
        ((t = document.createElement(a.nodeName)), (t.pmIsDeco = !0), t.appendChild(i), (o = Di[0])),
        (i = t));
    }
    Ai(i, o || Di[0], a);
  }
  return i;
}
function Ai(e, t, n) {
  for (let r in t) r != `class` && r != `style` && r != `nodeName` && !(r in n) && e.removeAttribute(r);
  for (let r in n) r != `class` && r != `style` && r != `nodeName` && n[r] != t[r] && e.setAttribute(r, n[r]);
  if (t.class != n.class) {
    let r = t.class ? t.class.split(` `).filter(Boolean) : [],
      i = n.class ? n.class.split(` `).filter(Boolean) : [];
    for (let t = 0; t < r.length; t++) i.indexOf(r[t]) == -1 && e.classList.remove(r[t]);
    for (let t = 0; t < i.length; t++) r.indexOf(i[t]) == -1 && e.classList.add(i[t]);
    e.classList.length == 0 && e.removeAttribute(`class`);
  }
  if (t.style != n.style) {
    if (t.style) {
      let n = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g,
        r;
      for (; (r = n.exec(t.style));) e.style.removeProperty(r[1]);
    }
    n.style && (e.style.cssText += n.style);
  }
}
function ji(e, t, n) {
  return ki(e, e, Di, Oi(t, n, !E(e)));
}
function Mi(e, t) {
  if (e.length != t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!e[n].type.eq(t[n].type)) return !1;
  return !0;
}
function Ni(e) {
  let t = e.nextSibling;
  return (e.parentNode.removeChild(e), t);
}
var Pi = class {
  constructor(e, t, n) {
    ((this.lock = t), (this.view = n), (this.index = 0), (this.stack = []), (this.changed = !1), (this.top = e), (this.preMatch = Fi(e.node.content, e)));
  }
  destroyBetween(e, t) {
    if (e != t) {
      for (let n = e; n < t; n++) this.top.children[n].destroy();
      (this.top.children.splice(e, t - e), (this.changed = !0));
    }
  }
  destroyRest() {
    this.destroyBetween(this.index, this.top.children.length);
  }
  syncToMarks(e, t, n, r) {
    let i = 0,
      a = this.stack.length >> 1,
      o = Math.min(a, e.length);
    for (; i < o && (i == a - 1 ? this.top : this.stack[(i + 1) << 1]).matchesMark(e[i]) && e[i].type.spec.spanning !== !1;) i++;
    for (; i < a;) (this.destroyRest(), (this.top.dirty = fi), (this.index = this.stack.pop()), (this.top = this.stack.pop()), a--);
    for (; a < e.length;) {
      this.stack.push(this.top, this.index + 1);
      let i = -1,
        o = this.top.children.length;
      r < this.preMatch.index && (o = Math.min(this.index + 3, o));
      for (let t = this.index; t < o; t++) {
        let n = this.top.children[t];
        if (n.matchesMark(e[a]) && !this.isLocked(n.dom)) {
          i = t;
          break;
        }
      }
      if (i < 0 && this.index < this.top.children.length) {
        let t = this.top.children[this.index];
        t instanceof yi &&
          t.dirty != hi &&
          t.mark.type == e[a].type &&
          t.spec.update &&
          !this.isLocked(t.dom) &&
          t.spec.update(e[a]) &&
          ((t.mark = e[a]), (i = this.index), (this.changed = !0));
      }
      if (i > -1) (i > this.index && ((this.changed = !0), this.destroyBetween(this.index, i)), (this.top = this.top.children[this.index]));
      else {
        let r = yi.create(this.top, e[a], t, n);
        (this.top.children.splice(this.index, 0, r), (this.top = r), (this.changed = !0));
      }
      ((this.index = 0), a++);
    }
  }
  findNodeMatch(e, t, n, r) {
    let i = -1,
      a;
    if (r >= this.preMatch.index && (a = this.preMatch.matches[r - this.preMatch.index]).parent == this.top && a.matchesNode(e, t, n))
      i = this.top.children.indexOf(a, this.index);
    else
      for (let r = this.index, a = Math.min(this.top.children.length, r + 5); r < a; r++) {
        let a = this.top.children[r];
        if (a.matchesNode(e, t, n) && !this.preMatch.matched.has(a)) {
          i = r;
          break;
        }
      }
    return i < 0 ? !1 : (this.destroyBetween(this.index, i), this.index++, !0);
  }
  updateNodeAt(e, t, n, r, i) {
    let a = this.top.children[r];
    return (a.dirty == hi && a.dom == a.contentDOM && (a.dirty = mi), a.update(e, t, n, i) ? (this.destroyBetween(this.index, r), this.index++, !0) : !1);
  }
  findIndexWithChild(e) {
    for (;;) {
      let t = e.parentNode;
      if (!t) return -1;
      if (t == this.top.contentDOM) {
        let t = e.pmViewDesc;
        if (t) {
          for (let e = this.index; e < this.top.children.length; e++) if (this.top.children[e] == t) return e;
        }
        return -1;
      }
      e = t;
    }
  }
  updateNextNode(e, t, n, r, i, a) {
    for (let o = this.index; o < this.top.children.length; o++) {
      let s = this.top.children[o];
      if (s instanceof bi) {
        let c = this.preMatch.matched.get(s);
        if (c != null && c != i) return !1;
        let l = s.dom,
          u,
          d = this.isLocked(l) && !(e.isText && s.node && s.node.isText && s.nodeDOM.nodeValue == e.text && s.dirty != hi && Mi(t, s.outerDeco));
        if (!d && s.update(e, t, n, r)) return (this.destroyBetween(this.index, o), s.dom != l && (this.changed = !0), this.index++, !0);
        if (!d && (u = this.recreateWrapper(s, e, t, n, r, a)))
          return (
            this.destroyBetween(this.index, o),
            (this.top.children[this.index] = u),
            u.contentDOM && ((u.dirty = mi), u.updateChildren(r, a + 1), (u.dirty = fi)),
            (this.changed = !0),
            this.index++,
            !0
          );
        break;
      }
    }
    return !1;
  }
  recreateWrapper(e, t, n, r, i, a) {
    if (e.dirty || t.isAtom || !e.children.length || !e.node.content.eq(t.content) || !Mi(n, e.outerDeco) || !r.eq(e.innerDeco)) return null;
    let o = bi.create(this.top, t, n, r, i, a);
    if (o.contentDOM) {
      ((o.children = e.children), (e.children = []));
      for (let e of o.children) e.parent = o;
    }
    return (e.destroy(), o);
  }
  addNode(e, t, n, r, i) {
    let a = bi.create(this.top, e, t, n, r, i);
    (a.contentDOM && a.updateChildren(r, i + 1), this.top.children.splice(this.index++, 0, a), (this.changed = !0));
  }
  placeWidget(e, t, n) {
    let r = this.index < this.top.children.length ? this.top.children[this.index] : null;
    if (r && r.matchesWidget(e) && (e == r.widget || !r.widget.type.toDOM.parentNode)) this.index++;
    else {
      let r = new _i(this.top, e, t, n);
      (this.top.children.splice(this.index++, 0, r), (this.changed = !0));
    }
  }
  addTextblockHacks() {
    let e = this.top.children[this.index - 1],
      t = this.top;
    for (; e instanceof yi;) ((t = e), (e = t.children[t.children.length - 1]));
    (!e || !(e instanceof Si) || /\n$/.test(e.node.text) || (this.view.requiresGeckoHackNode && /\s$/.test(e.node.text))) &&
      ((Dr || Tr) && e && e.dom.contentEditable == `false` && this.addHackNode(`IMG`, t), this.addHackNode(`BR`, this.top));
  }
  addHackNode(e, t) {
    if (t == this.top && this.index < t.children.length && t.children[this.index].matchesHack(e)) this.index++;
    else {
      let n = document.createElement(e);
      (e == `IMG` && ((n.className = `ProseMirror-separator`), (n.alt = ``)), e == `BR` && (n.className = `ProseMirror-trailingBreak`));
      let r = new Ci(this.top, [], n, null);
      (t == this.top ? t.children.splice(this.index++, 0, r) : t.children.push(r), (this.changed = !0));
    }
  }
  isLocked(e) {
    return this.lock && (e == this.lock || (E(e) && e.contains(this.lock.parentNode)));
  }
};
function Fi(e, t) {
  let n = t,
    r = n.children.length,
    i = e.childCount,
    a = new Map(),
    o = [];
  outer: for (; i > 0;) {
    let s;
    for (;;)
      if (r) {
        let e = n.children[r - 1];
        if (e instanceof yi) ((n = e), (r = e.children.length));
        else {
          ((s = e), r--);
          break;
        }
      } else if (n == t) break outer;
      else ((r = n.parent.children.indexOf(n)), (n = n.parent));
    let c = s.node;
    if (c) {
      if (c != e.child(i - 1)) break;
      (--i, a.set(s, i), o.push(s));
    }
  }
  return { index: i, matched: a, matches: o.reverse() };
}
function Ii(e, t) {
  return e.type.side - t.type.side;
}
function Li(e, t, n, r) {
  let i = t.locals(e),
    a = 0;
  if (i.length == 0) {
    for (let n = 0; n < e.childCount; n++) {
      let o = e.child(n);
      (r(o, i, t.forChild(a, o), n), (a += o.nodeSize));
    }
    return;
  }
  let o = 0,
    s = [],
    c = null;
  for (let l = 0; ;) {
    let u, d;
    for (; o < i.length && i[o].to == a;) {
      let e = i[o++];
      e.widget && (u ? (d ||= [u]).push(e) : (u = e));
    }
    if (u) {
      if (d) {
        d.sort(Ii);
        for (let e = 0; e < d.length; e++) n(d[e], l, !!c);
      } else n(u, l, !!c);
    }
    let f, p;
    if (c) ((p = -1), (f = c), (c = null));
    else if (l < e.childCount) ((p = l), (f = e.child(l++)));
    else break;
    for (let e = 0; e < s.length; e++) s[e].to <= a && s.splice(e--, 1);
    for (; o < i.length && i[o].from <= a && i[o].to > a;) s.push(i[o++]);
    let m = a + f.nodeSize;
    if (f.isText) {
      let e = m;
      o < i.length && i[o].from < e && (e = i[o].from);
      for (let t = 0; t < s.length; t++) s[t].to < e && (e = s[t].to);
      e < m && ((c = f.cut(e - a)), (f = f.cut(0, e - a)), (m = e), (p = -1));
    } else for (; o < i.length && i[o].to < m;) o++;
    let h = f.isInline && !f.isLeaf ? s.filter((e) => !e.inline) : s.slice();
    (r(f, h, t.forChild(a, f), p), (a = m));
  }
}
function Ri(e) {
  if (e.nodeName == `UL` || e.nodeName == `OL`) {
    let t = e.style.cssText;
    ((e.style.cssText = t + `; list-style: square !important`), window.getComputedStyle(e).listStyle, (e.style.cssText = t));
  }
}
function zi(e, t, n, r) {
  for (let i = 0, a = 0; i < e.childCount && a <= r;) {
    let o = e.child(i++),
      s = a;
    if (((a += o.nodeSize), !o.isText)) continue;
    let c = o.text;
    for (; i < e.childCount;) {
      let t = e.child(i++);
      if (((a += t.nodeSize), !t.isText)) break;
      c += t.text;
    }
    if (a >= n) {
      if (a >= r && c.slice(r - t.length - s, r - s) == t) return r - t.length;
      let e = s < r ? c.lastIndexOf(t, r - s - 1) : -1;
      if (e >= 0 && e + t.length + s >= n) return s + e;
      if (n == r && c.length >= r + t.length - s && c.slice(r - s, r - s + t.length) == t) return r;
    }
  }
  return -1;
}
function Bi(e, t, n, r, i) {
  let a = [];
  for (let o = 0, s = 0; o < e.length; o++) {
    let c = e[o],
      l = s,
      u = (s += c.size);
    l >= n || u <= t ? a.push(c) : (l < t && a.push(c.slice(0, t - l, r)), (i &&= (a.push(i), void 0)), u > n && a.push(c.slice(n - l, c.size, r)));
  }
  return a;
}
function Vi(e, t = null) {
  let n = e.domSelectionRange(),
    r = e.state.doc;
  if (!n.focusNode) return null;
  let i = e.docView.nearestDesc(n.focusNode),
    a = i && i.size == 0,
    o = e.docView.posFromDOM(n.focusNode, n.focusOffset, 1);
  if (o < 0) return null;
  let s = r.resolve(o),
    c,
    l;
  if (dr(n)) {
    for (c = o; i && !i.node;) i = i.parent;
    if (i && i.node.isAtom && w.isSelectable(i.node) && i.parent && !(i.node.isInline && lr(n.focusNode, n.focusOffset, i.dom))) {
      let e = i.posBefore;
      l = new w(o == e ? s : r.resolve(e));
    } else if (
      Cr &&
      t == `key` &&
      o > e.state.selection.to &&
      E(n.focusNode) &&
      n.focusOffset == n.focusNode.childNodes.length &&
      i &&
      i.posAtStart > e.state.selection.to
    )
      for (let e = n.focusNode; ; e = e.parentNode) {
        if (getComputedStyle(e).overflow != `visible`) {
          l = S.findFrom(r.resolve(i.posAtStart), 1);
          break;
        }
        if (e == i.dom || e.nextSibling || !e.parentNode || !E(e.parentNode)) break;
      }
  } else {
    if (n instanceof e.dom.ownerDocument.defaultView.Selection && n.rangeCount > 1) {
      let t = o,
        i = o;
      for (let r = 0; r < n.rangeCount; r++) {
        let a = n.getRangeAt(r);
        ((t = Math.min(t, e.docView.posFromDOM(a.startContainer, a.startOffset, 1))), (i = Math.max(i, e.docView.posFromDOM(a.endContainer, a.endOffset, -1))));
      }
      if (t < 0) return null;
      (([c, o] = i == e.state.selection.anchor ? [i, t] : [t, i]), (s = r.resolve(o)));
    } else c = e.docView.posFromDOM(n.anchorNode, n.anchorOffset, 1);
    if (c < 0) return null;
  }
  let u = r.resolve(c);
  if (!l) {
    let n = t == `pointer` || (e.state.selection.head < s.pos && !a) ? 1 : -1;
    l = Qi(e, u, s, n);
  }
  return l;
}
function Hi(e) {
  return e.editable ? e.hasFocus() : ea(e) && document.activeElement && document.activeElement.contains(e.dom);
}
function Ui(e, t = !1) {
  let n = e.state.selection;
  if ((Xi(e, n), !Hi(e))) return;
  let r = e.input.mouseDown;
  if (!t && Tr && r) {
    let t = e.domSelectionRange(),
      n = e.domObserver.currentSelection;
    if (t.anchorNode && n.anchorNode && nr(t.anchorNode, t.anchorOffset, n.anchorNode, n.anchorOffset) && r.delaySelUpdate()) {
      e.domObserver.setCurSelection();
      return;
    }
  }
  if ((e.domObserver.disconnectSelection(), e.cursorWrapper)) Yi(e);
  else {
    let { anchor: r, head: i } = n,
      a,
      o;
    (Wi && !(n instanceof C) && (n.$from.parent.inlineContent || (a = Gi(e, n.from)), !n.empty && !n.$from.parent.inlineContent && (o = Gi(e, n.to))),
      e.docView.setSelection(r, i, e, t),
      Wi && (a && qi(a), o && qi(o)),
      n.visible ? e.dom.classList.remove(`ProseMirror-hideselection`) : (e.dom.classList.add(`ProseMirror-hideselection`), `onselectionchange` in document && Ji(e)));
  }
  (e.domObserver.setCurSelection(), e.domObserver.connectSelection());
}
var Wi = Dr || (Tr && Er < 63);
function Gi(e, t) {
  let { node: n, offset: r } = e.docView.domFromPos(t, 0),
    i = r < n.childNodes.length ? n.childNodes[r] : null,
    a = r ? n.childNodes[r - 1] : null;
  if (Dr && i && i.contentEditable == `false`) return Ki(i);
  if ((!i || i.contentEditable == `false`) && (!a || a.contentEditable == `false`)) {
    if (i) return Ki(i);
    if (a) return Ki(a);
  }
}
function Ki(e) {
  return ((e.contentEditable = `true`), Dr && e.draggable && ((e.draggable = !1), (e.wasDraggable = !0)), e);
}
function qi(e) {
  ((e.contentEditable = `false`), (e.wasDraggable &&= ((e.draggable = !0), null)));
}
function Ji(e) {
  let t = e.dom.ownerDocument;
  t.removeEventListener(`selectionchange`, e.input.hideSelectionGuard);
  let n = e.domSelectionRange(),
    r = n.anchorNode,
    i = n.anchorOffset;
  t.addEventListener(
    `selectionchange`,
    (e.input.hideSelectionGuard = () => {
      (n.anchorNode != r || n.anchorOffset != i) &&
        (t.removeEventListener(`selectionchange`, e.input.hideSelectionGuard),
        setTimeout(() => {
          (!Hi(e) || e.state.selection.visible) && e.dom.classList.remove(`ProseMirror-hideselection`);
        }, 20));
    }),
  );
}
function Yi(e) {
  let t = e.domSelection();
  if (!t) return;
  let n = e.cursorWrapper.dom,
    r = n.nodeName == `IMG`;
  (r ? t.collapse(n.parentNode, T(n) + 1) : t.collapse(n, 0), !r && !e.state.selection.visible && xr && Sr <= 11 && ((n.disabled = !0), (n.disabled = !1)));
}
function Xi(e, t) {
  if (t instanceof w) {
    let n = e.docView.descAt(t.from);
    n != e.lastSelectedViewDesc && (Zi(e), n && n.selectNode(), (e.lastSelectedViewDesc = n));
  } else Zi(e);
}
function Zi(e) {
  e.lastSelectedViewDesc &&= (e.lastSelectedViewDesc.parent && e.lastSelectedViewDesc.deselectNode(), void 0);
}
function Qi(e, t, n, r) {
  return e.someProp(`createSelectionBetween`, (r) => r(e, t, n)) || C.between(t, n, r);
}
function $i(e) {
  return e.editable && !e.hasFocus() ? !1 : ea(e);
}
function ea(e) {
  let t = e.domSelectionRange();
  if (!t.anchorNode) return !1;
  try {
    return or(e.dom, t.anchorNode) && (e.editable || or(e.dom, t.focusNode));
  } catch {
    return !1;
  }
}
function ta(e) {
  let t = e.docView.domFromPos(e.state.selection.anchor, 0),
    n = e.domSelectionRange();
  return nr(t.node, t.offset, n.anchorNode, n.anchorOffset);
}
function na(e, t) {
  let { $anchor: n, $head: r } = e.selection,
    i = t > 0 ? n.max(r) : n.min(r),
    a = i.parent.inlineContent ? (i.depth ? e.doc.resolve(t > 0 ? i.after() : i.before()) : null) : i;
  return a && S.findFrom(a, t);
}
function ra(e, t) {
  return (e.dispatch(e.state.tr.setSelection(t).scrollIntoView()), !0);
}
function ia(e, t, n) {
  let r = e.state.selection;
  if (r instanceof C) {
    if (n.indexOf(`s`) > -1) {
      let { $head: n } = r,
        i = n.textOffset ? null : t < 0 ? n.nodeBefore : n.nodeAfter;
      if (!i || i.isText || !i.isLeaf) return !1;
      let a = e.state.doc.resolve(n.pos + i.nodeSize * (t < 0 ? -1 : 1));
      return ra(e, new C(r.$anchor, a));
    }
    if (!r.empty) return !1;
    if (e.endOfTextblock(t > 0 ? `forward` : `backward`)) {
      let n = na(e.state, t);
      return n && n instanceof w ? ra(e, n) : !1;
    }
    if (!kr || n.indexOf(`m`) < 0) {
      let n = r.$head,
        i = n.textOffset ? null : t < 0 ? n.nodeBefore : n.nodeAfter,
        a;
      if (!i || i.isText) return !1;
      let o = t < 0 ? n.pos - i.nodeSize : n.pos;
      return i.isAtom || ((a = e.docView.descAt(o)) && !a.contentDOM)
        ? w.isSelectable(i)
          ? ra(e, new w(t < 0 ? e.state.doc.resolve(n.pos - i.nodeSize) : n))
          : ra(e, new C(e.state.doc.resolve(t < 0 ? o : o + i.nodeSize)))
        : !1;
    }
  } else if (r instanceof w && r.node.isInline) return ra(e, new C(t > 0 ? r.$to : r.$from));
  else {
    let n = na(e.state, t);
    return n ? ra(e, n) : !1;
  }
}
function aa(e, t) {
  let n = e.pmViewDesc;
  return n ? n.size == 0 && (t < 0 || e.nextSibling || e.nodeName != `BR`) : E(e) && e.contentEditable == `false`;
}
function oa(e, t) {
  return t < 0 ? sa(e) : ca(e);
}
function sa(e) {
  let t = e.domSelectionRange(),
    n = t.focusNode,
    r = t.focusOffset;
  if (!n) return;
  let i,
    a,
    o = !1;
  for (Cr && E(n) && r < ar(n) && aa(n.childNodes[r], -1) && (o = !0); ;)
    if (r > 0) {
      if (!E(n)) break;
      let e = n.childNodes[r - 1];
      if (aa(e, -1)) ((i = n), (a = --r));
      else if (D(e)) ((n = e), (r = n.nodeValue.length));
      else break;
    } else if (la(n)) break;
    else {
      let t = n.previousSibling;
      for (; t && aa(t, -1);) ((i = n.parentNode), (a = T(t)), (t = t.previousSibling));
      if (t) ((n = t), (r = ar(n)));
      else {
        if (((n = n.parentNode), n == e.dom)) break;
        r = 0;
      }
    }
  o ? fa(e, n, r) : i && fa(e, i, a);
}
function ca(e) {
  let t = e.domSelectionRange(),
    n = t.focusNode,
    r = t.focusOffset;
  if (!n) return;
  let i = ar(n),
    a,
    o;
  for (;;)
    if (r < i) {
      if (!E(n)) break;
      let e = n.childNodes[r];
      if (aa(e, 1)) ((a = n), (o = ++r));
      else break;
    } else if (la(n)) break;
    else {
      let t = n.nextSibling;
      for (; t && aa(t, 1);) ((a = t.parentNode), (o = T(t) + 1), (t = t.nextSibling));
      if (t) ((n = t), (r = 0), (i = ar(n)));
      else {
        if (((n = n.parentNode), n == e.dom)) break;
        r = i = 0;
      }
    }
  a && fa(e, a, o);
}
function la(e) {
  let t = e.pmViewDesc;
  return t && t.node && t.node.isBlock;
}
function ua(e, t) {
  for (; e && t == e.childNodes.length && !ur(e);) ((t = T(e) + 1), (e = e.parentNode));
  for (; e && t < e.childNodes.length;) {
    let n = e.childNodes[t];
    if (D(n)) return n;
    if (E(n) && n.contentEditable == `false`) break;
    ((e = n), (t = 0));
  }
}
function da(e, t) {
  for (; e && !t && !ur(e);) ((t = T(e)), (e = e.parentNode));
  for (; e && t;) {
    let n = e.childNodes[t - 1];
    if (D(n)) return n;
    if (E(n) && n.contentEditable == `false`) break;
    ((e = n), (t = e.childNodes.length));
  }
}
function fa(e, t, n) {
  if (!D(t)) {
    let e, r;
    (r = ua(t, n)) ? ((t = r), (n = 0)) : (e = da(t, n)) && ((t = e), (n = e.nodeValue.length));
  }
  let r = e.domSelection(),
    i = e.domSelectionRange();
  if (!r) return;
  (dr(i) ? r.collapse(t, n) : r.extend && (r.collapse(i.anchorNode, i.anchorOffset), r.extend(t, n)), e.domObserver.setCurSelection());
  let { state: a } = e;
  setTimeout(() => {
    e.state == a && Ui(e);
  }, 50);
}
function pa(e, t) {
  let n = e.state.doc.resolve(t);
  if (!(Tr || Ar) && n.parent.inlineContent) {
    let r = e.coordsAtPos(t);
    if (t > n.start()) {
      let n = e.coordsAtPos(t - 1),
        i = (n.top + n.bottom) / 2;
      if (i > r.top && i < r.bottom && Math.abs(n.left - r.left) > 1) return n.left < r.left ? `ltr` : `rtl`;
    }
    if (t < n.end()) {
      let n = e.coordsAtPos(t + 1),
        i = (n.top + n.bottom) / 2;
      if (i > r.top && i < r.bottom && Math.abs(n.left - r.left) > 1) return n.left > r.left ? `ltr` : `rtl`;
    }
  }
  let r = e.dom;
  for (let t = n.depth; t > 0; t--)
    if (n.node(t).isBlock) {
      r = e.nodeDOM(n.before(t)) || r;
      break;
    }
  return getComputedStyle(r).direction == `rtl` ? `rtl` : `ltr`;
}
function ma(e, t, n) {
  let r = e.state.selection;
  if ((r instanceof C && !r.empty) || n.indexOf(`s`) > -1 || (kr && n.indexOf(`m`) > -1)) return !1;
  let { $from: i, $to: a } = r;
  if (!i.parent.inlineContent || e.endOfTextblock(t < 0 ? `up` : `down`)) {
    let n = na(e.state, t);
    if (n && n instanceof w) return ra(e, n);
  }
  if (!i.parent.inlineContent) {
    let n = t < 0 ? i : a,
      o = r instanceof Pn ? S.near(n, t) : S.findFrom(n, t);
    return o ? ra(e, o) : !1;
  }
  return !1;
}
function ha(e, t) {
  if (!(e.state.selection instanceof C)) return !0;
  let { $head: n, $anchor: r, empty: i } = e.state.selection;
  if (!n.sameParent(r)) return !0;
  if (!i) return !1;
  if (e.endOfTextblock(t > 0 ? `forward` : `backward`)) return !0;
  let a = !n.textOffset && (t < 0 ? n.nodeBefore : n.nodeAfter);
  if (a && !a.isText) {
    let r = e.state.tr;
    return (t < 0 ? r.delete(n.pos - a.nodeSize, n.pos) : r.delete(n.pos, n.pos + a.nodeSize), e.dispatch(r), !0);
  }
  return !1;
}
function ga(e, t, n) {
  (e.domObserver.stop(), (t.contentEditable = n), e.domObserver.start());
}
function _a(e) {
  if (!Dr || e.state.selection.$head.parentOffset > 0) return !1;
  let { focusNode: t, focusOffset: n } = e.domSelectionRange();
  if (t && E(t) && n == 0 && t.firstChild && E(t.firstChild) && t.firstChild.contentEditable == `false`) {
    let n = t.firstChild;
    (ga(e, n, `true`), setTimeout(() => ga(e, n, `false`), 20));
  }
  return !1;
}
function va(e) {
  let t = ``;
  return (e.ctrlKey && (t += `c`), e.metaKey && (t += `m`), e.altKey && (t += `a`), e.shiftKey && (t += `s`), t);
}
function ya(e, t) {
  let n = t.keyCode,
    r = va(t);
  if (n == 8 || (kr && n == 72 && r == `c`)) return ha(e, -1) || oa(e, -1);
  if ((n == 46 && !t.shiftKey) || (kr && n == 68 && r == `c`)) return ha(e, 1) || oa(e, 1);
  if (n == 13 || n == 27) return !0;
  if (n == 37 || (kr && n == 66 && r == `c`)) {
    let t = n == 37 ? (pa(e, e.state.selection.from) == `ltr` ? -1 : 1) : -1;
    return ia(e, t, r) || oa(e, t);
  }
  if (n == 39 || (kr && n == 70 && r == `c`)) {
    let t = n == 39 ? (pa(e, e.state.selection.from) == `ltr` ? 1 : -1) : 1;
    return ia(e, t, r) || oa(e, t);
  }
  return n == 38 || (kr && n == 80 && r == `c`)
    ? ma(e, -1, r) || oa(e, -1)
    : n == 40 || (kr && n == 78 && r == `c`)
      ? _a(e) || ma(e, 1, r) || oa(e, 1)
      : !(r != (kr ? `m` : `c`) || (n != 66 && n != 73 && n != 89 && n != 90));
}
function ba(e, t) {
  e.someProp(`transformCopied`, (n) => {
    t = n(t, e);
  });
  let n = [],
    { content: r, openStart: i, openEnd: a } = t;
  for (; i > 1 && a > 1 && r.childCount == 1 && r.firstChild.childCount == 1;) {
    (i--, a--);
    let e = r.firstChild;
    (n.push(e.type.name, e.attrs == e.type.defaultAttrs ? null : e.attrs), (r = e.content));
  }
  let o = e.someProp(`clipboardSerializer`) || ot.fromSchema(e.state.schema),
    s = Aa(),
    c = s.createElement(`div`);
  c.appendChild(o.serializeFragment(r, { document: s }));
  let l = c.firstChild,
    u,
    d = 0;
  for (; l && E(l) && (u = ka[l.nodeName.toLowerCase()]);) {
    for (let e = u.length - 1; e >= 0; e--) {
      let t = s.createElement(u[e]);
      for (; c.firstChild;) t.appendChild(c.firstChild);
      (c.appendChild(t), d++);
    }
    l = c.firstChild;
  }
  return (
    l && E(l) && l.setAttribute(`data-pm-slice`, `${i} ${a}${d ? ` -${d}` : ``} ${JSON.stringify(n)}`),
    {
      dom: c,
      text:
        e.someProp(`clipboardTextSerializer`, (n) => n(t, e)) ||
        t.content.textBetween(
          0,
          t.content.size,
          `

`,
        ),
      slice: t,
    }
  );
}
function xa(e, t, n, r, i) {
  let a = i.parent.type.spec.code,
    o,
    s;
  if (!n && !t) return null;
  let c = !!t && (r || a || !n);
  if (c) {
    if (
      (e.someProp(`transformPastedText`, (n) => {
        t = n(t, a || r, e);
      }),
      a)
    )
      return (
        (s = new y(
          p.from(
            e.state.schema.text(
              t.replace(
                /\r\n?/g,
                `
`,
              ),
            ),
          ),
          0,
          0,
        )),
        e.someProp(`transformPasted`, (t) => {
          s = t(s, e, !0);
        }),
        s
      );
    let n = e.someProp(`clipboardTextParser`, (n) => n(t, i, r, e));
    if (n) s = n;
    else {
      let n = i.marks(),
        { schema: r } = e.state,
        a = ot.fromSchema(r);
      ((o = document.createElement(`div`)),
        t.split(/(?:\r\n?|\n)+/).forEach((e) => {
          let t = o.appendChild(document.createElement(`p`));
          e && t.appendChild(a.serializeNode(r.text(e, n)));
        }));
    }
  } else
    (e.someProp(`transformPastedHTML`, (t) => {
      n = t(n, e);
    }),
      (o = Na(n)),
      Mr && Pa(o));
  let l = o && o.querySelector(`[data-pm-slice]`),
    u = l && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(l.getAttribute(`data-pm-slice`) || ``);
  if (u && u[3])
    for (let e = +u[3]; e > 0; e--) {
      let e = o.firstChild;
      for (; e && !E(e);) e = e.nextSibling;
      if (!e) break;
      o = e;
    }
  if (
    ((s ||= (e.someProp(`clipboardParser`) || e.someProp(`domParser`) || Ke.fromSchema(e.state.schema)).parseSlice(o, {
      preserveWhitespace: !!(c || u),
      context: i,
      ruleFromNode(e) {
        return e.nodeName == `BR` && !e.nextSibling && e.parentNode && !Sa.test(e.parentNode.nodeName) ? { ignore: !0 } : null;
      },
    })),
    u)
  )
    s = Fa(Oa(s, +u[1], +u[2]), u[4]);
  else if (((s = y.maxOpen(Ca(s.content, i), !0)), s.openStart || s.openEnd)) {
    let e = 0,
      t = 0;
    for (let t = s.content.firstChild; e < s.openStart && !t.type.spec.isolating; e++, t = t.firstChild);
    for (let e = s.content.lastChild; t < s.openEnd && !e.type.spec.isolating; t++, e = e.lastChild);
    s = Oa(s, e, t);
  }
  return (
    e.someProp(`transformPasted`, (t) => {
      s = t(s, e, c);
    }),
    s
  );
}
var Sa = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function Ca(e, t) {
  if (e.childCount < 2) return e;
  for (let n = t.depth; n >= 0; n--) {
    let r = t.node(n).contentMatchAt(t.index(n)),
      i,
      a = [];
    if (
      (e.forEach((e) => {
        if (!a) return;
        let t = r.findWrapping(e.type),
          n;
        if (!t) return (a = null);
        if ((n = a.length && i.length && Ta(t, i, e, a[a.length - 1], 0))) a[a.length - 1] = n;
        else {
          a.length && (a[a.length - 1] = Ea(a[a.length - 1], i.length));
          let n = wa(e, t);
          (a.push(n), (r = r.matchType(n.type)), (i = t));
        }
      }),
      a)
    )
      return p.from(a);
  }
  return e;
}
function wa(e, t, n = 0) {
  for (let r = t.length - 1; r >= n; r--) e = t[r].create(null, p.from(e));
  return e;
}
function Ta(e, t, n, r, i) {
  if (i < e.length && i < t.length && e[i] == t[i]) {
    let a = Ta(e, t, n, r.lastChild, i + 1);
    if (a) return r.copy(r.content.replaceChild(r.childCount - 1, a));
    if (r.contentMatchAt(r.childCount).matchType(i == e.length - 1 ? n.type : e[i + 1])) return r.copy(r.content.append(p.from(wa(n, e, i + 1))));
  }
}
function Ea(e, t) {
  if (t == 0) return e;
  let n = e.content.replaceChild(e.childCount - 1, Ea(e.lastChild, t - 1)),
    r = e.contentMatchAt(e.childCount).fillBefore(p.empty, !0);
  return e.copy(n.append(r));
}
function Da(e, t, n, r, i, a) {
  let o = t < 0 ? e.firstChild : e.lastChild,
    s = o.content;
  return (
    e.childCount > 1 && (a = 0),
    i < r - 1 && (s = Da(s, t, n, r, i + 1, a)),
    i >= n &&
      (s =
        t < 0
          ? o
              .contentMatchAt(0)
              .fillBefore(s, a <= i)
              .append(s)
          : s.append(o.contentMatchAt(o.childCount).fillBefore(p.empty, !0))),
    e.replaceChild(t < 0 ? 0 : e.childCount - 1, o.copy(s))
  );
}
function Oa(e, t, n) {
  return (
    t < e.openStart && (e = new y(Da(e.content, -1, t, e.openStart, 0, e.openEnd), t, e.openEnd)),
    n < e.openEnd && (e = new y(Da(e.content, 1, n, e.openEnd, 0, 0), e.openStart, n)),
    e
  );
}
var ka = {
  thead: [`table`],
  tbody: [`table`],
  tfoot: [`table`],
  caption: [`table`],
  colgroup: [`table`],
  col: [`table`, `colgroup`],
  tr: [`table`, `tbody`],
  td: [`table`, `tbody`, `tr`],
  th: [`table`, `tbody`, `tr`],
};
function Aa() {
  return document.implementation.createHTMLDocument(`title`);
}
var ja = null;
function Ma(e) {
  let t = window.trustedTypes;
  if (!t) return e;
  if (!ja) {
    if ((ja = t.defaultPolicy))
      try {
        return ja.createHTML(e);
      } catch {}
    ja = t.createPolicy(`ProseMirrorClipboard`, { createHTML: (e) => e });
  }
  return ja.createHTML(e);
}
function Na(e) {
  let t = /^(\s*<meta [^>]*>)*/.exec(e);
  t && (e = e.slice(t[0].length));
  let n = Aa(),
    r = n.body,
    i = /<([a-z][^>\s]+)/i.exec(e),
    a;
  if (
    ((a = i && ka[i[1].toLowerCase()]) &&
      (e =
        a.map((e) => `<` + e + `>`).join(``) +
        e +
        a
          .map((e) => `</` + e + `>`)
          .reverse()
          .join(``)),
    (r.innerHTML = Ma(e)),
    a)
  )
    for (let e = 0; e < a.length; e++) r = r.querySelector(a[e]) || r;
  for (let e = 0; e < n.styleSheets.length; e++) {
    let t = n.styleSheets[e];
    for (let e = 0; e < t.rules.length; e++) {
      let n = t.rules[e];
      if (n instanceof CSSStyleRule) {
        let e = r.querySelectorAll(n.selectorText);
        for (let t = 0; t < e.length; t++) e[t].style.cssText += n.style.cssText;
      }
    }
  }
  return r;
}
function Pa(e) {
  let t = e.querySelectorAll(Tr ? `span:not([class]):not([style])` : `span.Apple-converted-space`);
  for (let n = 0; n < t.length; n++) {
    let r = t[n];
    r.childNodes.length == 1 && r.textContent == `\xA0` && r.parentNode && r.parentNode.replaceChild(e.ownerDocument.createTextNode(` `), r);
  }
}
function Fa(e, t) {
  if (!e.size) return e;
  let n = e.content.firstChild.type.schema,
    r;
  try {
    r = JSON.parse(t);
  } catch {
    return e;
  }
  let { content: i, openStart: a, openEnd: o } = e;
  for (let e = r.length - 2; e >= 0; e -= 2) {
    let t = n.nodes[r[e]];
    if (!t || t.hasRequiredAttrs()) break;
    try {
      i = p.from(t.create(r[e + 1], i));
    } catch {
      break;
    }
    (a++, o++);
  }
  return new y(i, a, o);
}
var Ia = {},
  La = {},
  Ra = { touchstart: !0, touchmove: !0 },
  za = class {
    constructor() {
      ((this.shiftKey = !1),
        (this.mouseDown = null),
        (this.lastKeyCode = null),
        (this.lastKeyCodeTime = 0),
        (this.lastClick = { time: 0, x: 0, y: 0, type: ``, button: 0 }),
        (this.lastSelectionOrigin = null),
        (this.lastSelectionTime = 0),
        (this.lastIOSEnter = 0),
        (this.lastIOSEnterFallbackTimeout = -1),
        (this.lastFocus = 0),
        (this.lastTouch = 0),
        (this.lastChromeDelete = 0),
        (this.composing = !1),
        (this.compositionNode = null),
        (this.composingTimeout = -1),
        (this.compositionNodes = []),
        (this.compositionEndedAt = -2e8),
        (this.compositionID = 1),
        (this.badSafariComposition = !1),
        (this.compositionPendingChanges = 0),
        (this.domChangeCount = 0),
        (this.eventHandlers = Object.create(null)),
        (this.hideSelectionGuard = null));
    }
  };
function Ba(e) {
  for (let t in Ia) {
    let n = Ia[t];
    e.dom.addEventListener(
      t,
      (e.input.eventHandlers[t] = (t) => {
        Ga(e, t) && !Wa(e, t) && (e.editable || !(t.type in La)) && n(e, t);
      }),
      Ra[t] ? { passive: !0 } : void 0,
    );
  }
  (Dr && e.dom.addEventListener(`input`, () => null), Ua(e));
}
function Va(e, t) {
  ((e.input.lastSelectionOrigin = t), (e.input.lastSelectionTime = Date.now()));
}
function Ha(e) {
  (e.input.mouseDown && e.input.mouseDown.done(), e.domObserver.stop());
  for (let t in e.input.eventHandlers) e.dom.removeEventListener(t, e.input.eventHandlers[t]);
  (clearTimeout(e.input.composingTimeout), clearTimeout(e.input.lastIOSEnterFallbackTimeout));
}
function Ua(e) {
  e.someProp(`handleDOMEvents`, (t) => {
    for (let n in t) e.input.eventHandlers[n] || e.dom.addEventListener(n, (e.input.eventHandlers[n] = (t) => Wa(e, t)));
  });
}
function Wa(e, t) {
  return e.someProp(`handleDOMEvents`, (n) => {
    let r = n[t.type];
    return r ? r(e, t) || t.defaultPrevented : !1;
  });
}
function Ga(e, t) {
  if (!t.bubbles) return !0;
  if (t.defaultPrevented) return !1;
  for (let n = t.target; n != e.dom; n = n.parentNode) if (!n || n.nodeType == 11 || (n.pmViewDesc && n.pmViewDesc.stopEvent(t))) return !1;
  return !0;
}
function Ka(e, t) {
  !Wa(e, t) && Ia[t.type] && (e.editable || !(t.type in La)) && Ia[t.type](e, t);
}
((La.keydown = (e, t) => {
  let n = t;
  if (
    ((e.input.shiftKey = n.keyCode == 16 || n.shiftKey),
    !lo(e) && ((e.input.lastKeyCode = n.keyCode), (e.input.lastKeyCodeTime = Date.now()), !(jr && Tr && n.keyCode == 13)))
  ) {
    if ((n.keyCode != 229 && e.domObserver.forceFlush(), Or && n.keyCode == 13 && !n.ctrlKey && !n.altKey && !n.metaKey)) {
      let t = Date.now();
      ((e.input.lastIOSEnter = t),
        (e.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
          e.input.lastIOSEnter == t && (e.someProp(`handleKeyDown`, (t) => t(e, fr(13, `Enter`))), (e.input.lastIOSEnter = 0));
        }, 200)));
    } else e.someProp(`handleKeyDown`, (t) => t(e, n)) || ya(e, n) ? n.preventDefault() : Va(e, `key`);
  }
}),
  (La.keyup = (e, t) => {
    t.keyCode == 16 && (e.input.shiftKey = !1);
  }),
  (La.keypress = (e, t) => {
    let n = t;
    if (lo(e) || !n.charCode || (n.ctrlKey && !n.altKey) || (kr && n.metaKey)) return;
    if (e.someProp(`handleKeyPress`, (t) => t(e, n))) {
      n.preventDefault();
      return;
    }
    let r = e.state.selection;
    if (!(r instanceof C) || !r.$from.sameParent(r.$to)) {
      let t = String.fromCharCode(n.charCode),
        i = () => e.state.tr.insertText(t).scrollIntoView();
      (!/[\r\n]/.test(t) && !e.someProp(`handleTextInput`, (n) => n(e, r.$from.pos, r.$to.pos, t, i)) && e.dispatch(i()), n.preventDefault());
    }
  }));
function qa(e) {
  return { left: e.clientX, top: e.clientY };
}
function Ja(e, t) {
  let n = t.x - e.clientX,
    r = t.y - e.clientY;
  return n * n + r * r < 100;
}
function Ya(e, t, n, r, i) {
  if (r == -1) return !1;
  let a = e.state.doc.resolve(r);
  for (let r = a.depth + 1; r > 0; r--)
    if (e.someProp(t, (t) => (r > a.depth ? t(e, n, a.nodeAfter, a.before(r), i, !0) : t(e, n, a.node(r), a.before(r), i, !1)))) return !0;
  return !1;
}
function Xa(e, t, n) {
  if ((e.focused || e.focus(), e.state.selection.eq(t))) return;
  let r = e.state.tr.setSelection(t);
  (r.setMeta(`pointer`, !0), e.dispatch(r));
}
function Za(e, t) {
  if (t == -1) return !1;
  let n = e.state.doc.resolve(t),
    r = n.nodeAfter;
  return r && r.isAtom && w.isSelectable(r) ? (Xa(e, new w(n)), !0) : !1;
}
function Qa(e, t) {
  if (t == -1) return !1;
  let n = e.state.selection,
    r,
    i;
  n instanceof w && (r = n.node);
  let a = e.state.doc.resolve(t);
  for (let e = a.depth + 1; e > 0; e--) {
    let t = e > a.depth ? a.nodeAfter : a.node(e);
    if (w.isSelectable(t)) {
      i = r && n.$from.depth > 0 && e >= n.$from.depth && a.before(n.$from.depth + 1) == n.$from.pos ? a.before(n.$from.depth) : a.before(e);
      break;
    }
  }
  return i != null && (Xa(e, w.create(e.state.doc, i)), !0);
}
function $a(e, t, n, r, i) {
  return Ya(e, `handleClickOn`, t, n, r) || e.someProp(`handleClick`, (n) => n(e, t, r)) || (i ? Qa(e, n) : Za(e, n));
}
function eo(e, t, n, r) {
  return Ya(e, `handleDoubleClickOn`, t, n, r) || e.someProp(`handleDoubleClick`, (n) => n(e, t, r));
}
function to(e, t, n, r) {
  return Ya(e, `handleTripleClickOn`, t, n, r) || e.someProp(`handleTripleClick`, (n) => n(e, t, r)) || no(e, n, r);
}
function no(e, t, n) {
  if (n.button != 0) return !1;
  let r = ro(e, t, !0),
    i = e.state.doc;
  return r ? (Xa(e, r), r instanceof C && i.eq(e.state.doc) && (e.input.mouseDown = new co(e, r)), !0) : !1;
}
function ro(e, t, n) {
  let r = e.state.doc;
  if (t == -1) return r.inlineContent ? C.create(r, 0, r.content.size) : null;
  let i = r.resolve(t);
  for (let e = i.depth + 1; e > 0; e--) {
    let t = e > i.depth ? i.nodeAfter : i.node(e),
      a = i.before(e);
    if (t.inlineContent) return C.create(r, a + 1, a + 1 + t.content.size);
    if (n && w.isSelectable(t)) return w.create(r, a);
  }
  return null;
}
function io(e) {
  return go(e);
}
var ao = kr ? `metaKey` : `ctrlKey`;
Ia.mousedown = (e, t) => {
  let n = t;
  e.input.shiftKey = n.shiftKey;
  let r = io(e),
    i = Date.now(),
    a = `singleClick`;
  (i - e.input.lastClick.time < 500 &&
    Ja(n, e.input.lastClick) &&
    !n[ao] &&
    e.input.lastClick.button == n.button &&
    (e.input.lastClick.type == `singleClick` ? (a = `doubleClick`) : e.input.lastClick.type == `doubleClick` && (a = `tripleClick`)),
    (e.input.lastClick = { time: i, x: n.clientX, y: n.clientY, type: a, button: n.button }),
    e.input.mouseDown && e.input.mouseDown.done());
  let o = e.posAtCoords(qa(n));
  o && (a == `singleClick` ? (e.input.mouseDown = new so(e, o, n, !!r)) : (a == `doubleClick` ? eo : to)(e, o.pos, o.inside, n) ? n.preventDefault() : Va(e, `pointer`));
};
var oo = class {
    constructor(e) {
      ((this.view = e),
        (this.mightDrag = null),
        e.root.addEventListener(`mouseup`, (this.up = this.up.bind(this))),
        e.root.addEventListener(`mousemove`, (this.move = this.move.bind(this))));
    }
    up(e) {
      this.done();
    }
    move(e) {
      e.buttons == 0 && this.done();
    }
    done() {
      (this.view.root.removeEventListener(`mouseup`, this.up),
        this.view.root.removeEventListener(`mousemove`, this.move),
        this.view.input.mouseDown == this && (this.view.input.mouseDown = null));
    }
    delaySelUpdate() {
      return !1;
    }
  },
  so = class extends oo {
    constructor(e, t, n, r) {
      (super(e),
        (this.pos = t),
        (this.event = n),
        (this.flushed = r),
        (this.delayedSelectionSync = !1),
        (this.startDoc = e.state.doc),
        (this.selectNode = !!n[ao]),
        (this.allowDefault = n.shiftKey));
      let i, a;
      if (t.inside > -1) ((i = e.state.doc.nodeAt(t.inside)), (a = t.inside));
      else {
        let n = e.state.doc.resolve(t.pos);
        ((i = n.parent), (a = n.depth ? n.before() : 0));
      }
      let o = r ? null : n.target,
        s = o ? e.docView.nearestDesc(o, !0) : null;
      this.target = s && E(s.nodeDOM) ? s.nodeDOM : null;
      let { selection: c } = e.state;
      (n.button == 0 &&
        ((i.type.spec.draggable && i.type.spec.selectable !== !1) || (c instanceof w && c.from <= a && c.to > a)) &&
        (this.mightDrag = {
          node: i,
          pos: a,
          addAttr: !(!this.target || this.target.draggable),
          setUneditable: !!(this.target && Cr && !this.target.hasAttribute(`contentEditable`)),
        }),
        this.target &&
          this.mightDrag &&
          (this.mightDrag.addAttr || this.mightDrag.setUneditable) &&
          (this.view.domObserver.stop(),
          this.mightDrag.addAttr && (this.target.draggable = !0),
          this.mightDrag.setUneditable &&
            setTimeout(() => {
              this.view.input.mouseDown == this && this.target.setAttribute(`contentEditable`, `false`);
            }, 20),
          this.view.domObserver.start()),
        Va(e, `pointer`));
    }
    done() {
      (super.done(),
        this.mightDrag &&
          this.target &&
          (this.view.domObserver.stop(),
          this.mightDrag.addAttr && this.target.removeAttribute(`draggable`),
          this.mightDrag.setUneditable && this.target.removeAttribute(`contentEditable`),
          this.view.domObserver.start()),
        this.delayedSelectionSync &&
          setTimeout(() => {
            this.view.isDestroyed || Ui(this.view);
          }));
    }
    up(e) {
      if ((this.done(), !this.view.dom.contains(e.target))) return;
      let t = this.pos;
      (this.view.state.doc != this.startDoc && (t = this.view.posAtCoords(qa(e))),
        this.updateAllowDefault(e),
        this.allowDefault || !t
          ? Va(this.view, `pointer`)
          : $a(this.view, t.pos, t.inside, e, this.selectNode)
            ? e.preventDefault()
            : e.button == 0 &&
                (this.flushed ||
                  (Dr && this.mightDrag && !this.mightDrag.node.isAtom) ||
                  (Tr &&
                    !this.view.state.selection.visible &&
                    Math.min(Math.abs(t.pos - this.view.state.selection.from), Math.abs(t.pos - this.view.state.selection.to)) <= 2))
              ? (Xa(this.view, S.near(this.view.state.doc.resolve(t.pos))), e.preventDefault())
              : Va(this.view, `pointer`));
    }
    move(e) {
      (this.updateAllowDefault(e), Va(this.view, `pointer`), super.move(e));
    }
    updateAllowDefault(e) {
      !this.allowDefault && (Math.abs(this.event.x - e.clientX) > 4 || Math.abs(this.event.y - e.clientY) > 4) && (this.allowDefault = !0);
    }
    delaySelUpdate() {
      return this.allowDefault ? ((this.delayedSelectionSync = !0), !0) : !1;
    }
  },
  co = class extends oo {
    constructor(e, t) {
      (super(e), (this.startSelection = t), (this.startDoc = e.state.doc));
    }
    move(e) {
      if (e.buttons == 0 || this.view.isDestroyed || !this.view.state.doc.eq(this.startDoc)) {
        this.done();
        return;
      }
      (e.preventDefault(), Va(this.view, `pointer`));
      let t = this.view.posAtCoords(qa(e)),
        n = t && ro(this.view, t.inside, !1);
      if (!n) return;
      let { doc: r } = this.view.state,
        i = this.startSelection,
        [a, o] = n.from < i.from ? [i.to, n.from] : [i.from, n.to];
      Xa(this.view, C.create(r, a, o));
    }
  };
((Ia.touchstart = (e) => {
  ((e.input.lastTouch = Date.now()), io(e), Va(e, `pointer`));
}),
  (Ia.touchmove = (e) => {
    ((e.input.lastTouch = Date.now()), Va(e, `pointer`));
  }),
  (Ia.contextmenu = (e) => io(e)));
function lo(e, t) {
  return e.composing ? !0 : Dr && Math.abs(Date.now() - e.input.compositionEndedAt) < 500 ? ((e.input.compositionEndedAt = -2e8), !0) : !1;
}
var uo = jr ? 5e3 : -1;
La.compositionstart = La.compositionupdate = (e) => {
  if (!e.composing) {
    e.domObserver.flush();
    let { state: t } = e,
      n = t.selection.$to;
    if (
      t.selection instanceof C &&
      t.selection.empty &&
      (t.storedMarks || (!n.textOffset && n.parentOffset && n.nodeBefore.marks.some((e) => e.type.spec.inclusive === !1)) || (Tr && Ar && fo(e)))
    )
      ((e.markCursor = e.state.storedMarks || n.marks()), go(e, !0), (e.markCursor = null));
    else if ((go(e, !t.selection.empty), Cr && t.selection.empty && n.parentOffset && !n.textOffset && n.nodeBefore.marks.length)) {
      let t = e.domSelectionRange();
      for (let n = t.focusNode, r = t.focusOffset; n && E(n) && r != 0;) {
        let t = r < 0 ? n.lastChild : n.childNodes[r - 1];
        if (!t) break;
        if (D(t)) {
          let n = e.domSelection();
          n && n.collapse(t, t.nodeValue.length);
          break;
        }
        ((n = t), (r = -1));
      }
    }
    e.input.composing = !0;
  }
  po(e, uo);
};
function fo(e) {
  let { focusNode: t, focusOffset: n } = e.domSelectionRange();
  if (!t || !E(t) || n >= t.childNodes.length) return !1;
  let r = t.childNodes[n];
  return E(r) && r.contentEditable == `false`;
}
La.compositionend = (e, t) => {
  e.composing &&
    ((e.input.composing = !1),
    (e.input.compositionEndedAt = Date.now()),
    (e.input.compositionPendingChanges = e.domObserver.pendingRecords().length ? e.input.compositionID : 0),
    (e.input.compositionNode = null),
    e.input.badSafariComposition ? e.domObserver.forceFlush() : e.input.compositionPendingChanges && Promise.resolve().then(() => e.domObserver.flush()),
    e.input.compositionID++,
    po(e, 20));
};
function po(e, t) {
  (clearTimeout(e.input.composingTimeout), t > -1 && (e.input.composingTimeout = setTimeout(() => go(e), t)));
}
function mo(e) {
  for (e.composing && ((e.input.composing = !1), (e.input.compositionEndedAt = Date.now())); e.input.compositionNodes.length > 0;)
    e.input.compositionNodes.pop().markParentsDirty();
}
function ho(e) {
  let t = e.domSelectionRange();
  if (!t.focusNode) return null;
  let n = sr(t.focusNode, t.focusOffset),
    r = cr(t.focusNode, t.focusOffset);
  if (n && r && n != r) {
    let t = r.pmViewDesc,
      i = e.domObserver.lastChangedTextNode;
    if (n == i || r == i) return i;
    if (!t || !t.isText(r.nodeValue)) return r;
    if (e.input.compositionNode == r) {
      let e = n.pmViewDesc;
      if (e && e.isText(n.nodeValue)) return r;
    }
  }
  return n || r;
}
function go(e, t = !1) {
  if (!(jr && e.domObserver.flushingSoon >= 0)) {
    if ((e.domObserver.forceFlush(), mo(e), t || (e.docView && e.docView.dirty))) {
      let n = Vi(e),
        r = e.state.selection;
      return (
        n && !n.eq(r)
          ? e.dispatch(e.state.tr.setSelection(n))
          : (e.markCursor || t) && !r.$from.node(r.$from.sharedDepth(r.to)).inlineContent
            ? e.dispatch(e.state.tr.deleteSelection())
            : e.updateState(e.state),
        !0
      );
    }
    return !1;
  }
}
function _o(e, t) {
  if (!e.dom.parentNode) return;
  let n = e.dom.parentNode.appendChild(document.createElement(`div`));
  (n.appendChild(t), (n.style.cssText = `position: fixed; left: -10000px; top: 10px`));
  let r = getSelection(),
    i = document.createRange();
  (i.selectNodeContents(t),
    e.dom.blur(),
    r.removeAllRanges(),
    r.addRange(i),
    setTimeout(() => {
      (n.parentNode && n.parentNode.removeChild(n), e.focus());
    }, 50));
}
var vo = (xr && Sr < 15) || (Or && Nr < 604);
Ia.copy = La.cut = (e, t) => {
  let n = t,
    r = e.state.selection,
    i = n.type == `cut`;
  if (r.empty) return;
  let a = vo ? null : n.clipboardData,
    { dom: o, text: s } = ba(e, r.content());
  (a ? (n.preventDefault(), a.clearData(), a.setData(`text/html`, o.innerHTML), a.setData(`text/plain`, s)) : _o(e, o),
    i && e.dispatch(e.state.tr.deleteSelection().scrollIntoView().setMeta(`uiEvent`, `cut`)));
};
function yo(e) {
  return e.openStart == 0 && e.openEnd == 0 && e.content.childCount == 1 ? e.content.firstChild : null;
}
function bo(e, t) {
  if (!e.dom.parentNode) return;
  let n = e.input.shiftKey || e.state.selection.$from.parent.type.spec.code,
    r = e.dom.parentNode.appendChild(document.createElement(n ? `textarea` : `div`));
  (n || (r.contentEditable = `true`), (r.style.cssText = `position: fixed; left: -10000px; top: 10px`), r.focus());
  let i = e.input.shiftKey && e.input.lastKeyCode != 45;
  setTimeout(() => {
    (e.focus(), r.parentNode && r.parentNode.removeChild(r), n ? xo(e, r.value, null, i, t) : xo(e, r.textContent, r.innerHTML, i, t));
  }, 50);
}
function xo(e, t, n, r, i) {
  let a = xa(e, t, n, r, e.state.selection.$from);
  if (e.someProp(`handlePaste`, (t) => t(e, i, a || y.empty))) return !0;
  if (!a) return !1;
  let o = yo(a),
    s = o ? e.state.tr.replaceSelectionWith(o, r) : e.state.tr.replaceSelection(a);
  return (e.dispatch(s.scrollIntoView().setMeta(`paste`, !0).setMeta(`uiEvent`, `paste`)), !0);
}
function So(e) {
  let t = e.getData(`text/plain`) || e.getData(`Text`);
  if (t) return t;
  let n = e.getData(`text/uri-list`);
  return n ? n.replace(/\r?\n/g, ` `) : ``;
}
La.paste = (e, t) => {
  let n = t;
  if (e.composing && !jr) return;
  let r = vo ? null : n.clipboardData,
    i = e.input.shiftKey && e.input.lastKeyCode != 45;
  r && xo(e, So(r), r.getData(`text/html`), i, n) ? n.preventDefault() : bo(e, n);
};
var Co = class {
    constructor(e, t, n) {
      ((this.slice = e), (this.move = t), (this.node = n));
    }
  },
  wo = kr ? `altKey` : `ctrlKey`;
function To(e, t) {
  let n;
  return (
    e.someProp(`dragCopies`, (e) => {
      n ||= e(t);
    }),
    n == null ? !t[wo] : !n
  );
}
((Ia.dragstart = (e, t) => {
  let n = t,
    r = e.input.mouseDown;
  if ((r && r.done(), !n.dataTransfer)) return;
  let i = e.state.selection,
    a = i.empty ? null : e.posAtCoords(qa(n)),
    o;
  if (!(a && a.pos >= i.from && a.pos <= (i instanceof w ? i.to - 1 : i.to))) {
    if (r && r.mightDrag) o = w.create(e.state.doc, r.mightDrag.pos);
    else if (n.target && E(n.target)) {
      let t = e.docView.nearestDesc(n.target, !0);
      t && t.node.type.spec.draggable && t != e.docView && (o = w.create(e.state.doc, t.posBefore));
    }
  }
  let { dom: s, text: c, slice: l } = ba(e, (o || e.state.selection).content());
  ((!n.dataTransfer.files.length || !Tr || Er > 120) && n.dataTransfer.clearData(),
    n.dataTransfer.setData(vo ? `Text` : `text/html`, s.innerHTML),
    (n.dataTransfer.effectAllowed = `copyMove`),
    vo || n.dataTransfer.setData(`text/plain`, c),
    (e.dragging = new Co(l, To(e, n), o)));
}),
  (Ia.dragend = (e) => {
    let t = e.dragging;
    window.setTimeout(() => {
      e.dragging == t && (e.dragging = null);
    }, 50);
  }),
  (La.dragover = La.dragenter = (e, t) => t.preventDefault()),
  (La.drop = (e, t) => {
    try {
      Eo(e, t, e.dragging);
    } finally {
      e.dragging = null;
    }
  }));
function Eo(e, t, n) {
  if (!t.dataTransfer) return;
  let r = e.posAtCoords(qa(t));
  if (!r) return;
  let i = e.state.doc.resolve(r.pos),
    a = n && n.slice;
  a
    ? e.someProp(`transformPasted`, (t) => {
        a = t(a, e, !1);
      })
    : (a = xa(e, So(t.dataTransfer), vo ? null : t.dataTransfer.getData(`text/html`), !1, i));
  let o = !!(n && To(e, t));
  if (e.someProp(`handleDrop`, (n) => n(e, t, a || y.empty, o))) {
    t.preventDefault();
    return;
  }
  if (!a) return;
  t.preventDefault();
  let s = a ? sn(e.state.doc, i.pos, a) : i.pos;
  s ??= i.pos;
  let c = e.state.tr;
  if (o) {
    let { node: e } = n;
    e ? e.replace(c) : c.deleteSelection();
  }
  let l = c.mapping.map(s),
    u = a.openStart == 0 && a.openEnd == 0 && a.content.childCount == 1,
    d = c.doc;
  if ((u ? c.replaceRangeWith(l, l, a.content.firstChild) : c.replaceRange(l, l, a), c.doc.eq(d))) return;
  let f = c.doc.resolve(l);
  if (u && w.isSelectable(a.content.firstChild) && f.nodeAfter && f.nodeAfter.sameMarkup(a.content.firstChild)) c.setSelection(new w(f));
  else {
    let t = c.mapping.map(s);
    (c.mapping.maps[c.mapping.maps.length - 1].forEach((e, n, r, i) => (t = i)), c.setSelection(Qi(e, f, c.doc.resolve(t))));
  }
  (e.focus(), e.dispatch(c.setMeta(`uiEvent`, `drop`)));
}
((Ia.focus = (e) => {
  ((e.input.lastFocus = Date.now()),
    e.focused ||
      (e.domObserver.stop(),
      e.dom.classList.add(`ProseMirror-focused`),
      e.domObserver.start(),
      (e.focused = !0),
      setTimeout(() => {
        e.docView && e.hasFocus() && !e.domObserver.currentSelection.eq(e.domSelectionRange()) && Ui(e);
      }, 20)));
}),
  (Ia.blur = (e, t) => {
    let n = t;
    e.focused &&=
      (e.domObserver.stop(),
      e.dom.classList.remove(`ProseMirror-focused`),
      e.domObserver.start(),
      n.relatedTarget && e.dom.contains(n.relatedTarget) && e.domObserver.currentSelection.clear(),
      !1);
  }),
  (Ia.beforeinput = (e, t) => {
    if (jr && t.inputType == `deleteContentBackward`) {
      e.domObserver.flushSoon();
      let { domChangeCount: t } = e.input;
      setTimeout(() => {
        if (e.input.domChangeCount != t || (e.dom.blur(), e.focus(), e.someProp(`handleKeyDown`, (t) => t(e, fr(8, `Backspace`))))) return;
        let { $cursor: n } = e.state.selection;
        n && n.pos > 0 && e.dispatch(e.state.tr.delete(n.pos - 1, n.pos).scrollIntoView());
      }, 50);
    }
  }));
for (let e in La) Ia[e] = La[e];
function Do(e, t) {
  if (e == t) return !0;
  for (let n in e) if (e[n] !== t[n]) return !1;
  for (let n in t) if (!(n in e)) return !1;
  return !0;
}
var Oo = class {
    constructor(e) {
      ((this.frag = e), (this.index = 0), (this.off = 0));
    }
    nodeAt(e) {
      for (; this.off <= e && this.index < this.frag.childCount;) {
        let t = this.frag.child(this.index);
        if (this.off == e) return t;
        ((this.off += t.nodeSize), this.index++);
      }
      return null;
    }
  },
  ko = class e {
    constructor(e, t) {
      ((this.toDOM = e), (this.spec = t || Po), (this.side = this.spec.side || 0));
    }
    map(e, t, n, r) {
      let { pos: i, deleted: a } = e.mapResult(t.from + r, this.side < 0 ? -1 : 1);
      return a ? null : new Mo(i - n, i - n, this);
    }
    valid() {
      return !0;
    }
    eq(t) {
      return this == t || (t instanceof e && ((this.spec.key && this.spec.key == t.spec.key) || (this.toDOM == t.toDOM && Do(this.spec, t.spec))));
    }
    destroy(e) {
      this.spec.destroy && this.spec.destroy(e);
    }
  },
  Ao = class e {
    constructor(e, t) {
      ((this.attrs = e), (this.spec = t || Po));
    }
    map(e, t, n, r) {
      let i = e.map(t.from + r, this.spec.inclusiveStart ? -1 : 1) - n,
        a = e.map(t.to + r, this.spec.inclusiveEnd ? 1 : -1) - n;
      return i >= a ? null : new Mo(i, a, this);
    }
    valid(e, t) {
      return t.from < t.to;
    }
    eq(t) {
      return this == t || (t instanceof e && Do(this.attrs, t.attrs) && Do(this.spec, t.spec));
    }
    static is(t) {
      return t.type instanceof e;
    }
    destroy() {}
  },
  jo = class e {
    constructor(e, t) {
      ((this.attrs = e), (this.spec = t || Po));
    }
    map(e, t, n, r) {
      let i = e.mapResult(t.from + r, 1);
      if (i.deleted) return null;
      let a = e.mapResult(t.to + r, -1);
      return a.deleted || a.pos <= i.pos ? null : new Mo(i.pos - n, a.pos - n, this);
    }
    valid(e, t, n) {
      let r = n.nodeAt(t.from);
      return !!r && !r.isText && t.from + r.nodeSize == t.to;
    }
    eq(t) {
      return this == t || (t instanceof e && Do(this.attrs, t.attrs) && Do(this.spec, t.spec));
    }
    destroy() {}
  },
  Mo = class e {
    constructor(e, t, n) {
      ((this.from = e), (this.to = t), (this.type = n));
    }
    copy(t, n) {
      return new e(t, n, this.type);
    }
    eq(e, t = 0) {
      return this.type.eq(e.type) && this.from + t == e.from && this.to + t == e.to;
    }
    map(e, t, n) {
      return this.type.map(e, this, t, n);
    }
    static widget(t, n, r) {
      return new e(t, t, new ko(n, r));
    }
    static inline(t, n, r, i) {
      return new e(t, n, new Ao(r, i));
    }
    static node(t, n, r, i) {
      return new e(t, n, new jo(r, i));
    }
    get spec() {
      return this.type.spec;
    }
    get inline() {
      return this.type instanceof Ao;
    }
    get widget() {
      return this.type instanceof ko;
    }
  },
  No = [],
  Po = {},
  Fo = class e {
    constructor(e, t) {
      ((this.local = e.length ? e : No), (this.children = t.length ? t : No));
    }
    static create(e, t) {
      return t.length ? Uo(t, e, 0, Po) : Io;
    }
    find(e, t, n) {
      let r = [];
      return (this.findInner(e ?? 0, t ?? 1e9, r, 0, n), r);
    }
    findInner(e, t, n, r, i) {
      for (let a = 0; a < this.local.length; a++) {
        let o = this.local[a];
        o.from <= t && o.to >= e && (!i || i(o.spec)) && n.push(o.copy(o.from + r, o.to + r));
      }
      for (let a = 0; a < this.children.length; a += 3)
        if (this.children[a] < t && this.children[a + 1] > e) {
          let o = this.children[a] + 1;
          this.children[a + 2].findInner(e - o, t - o, n, r + o, i);
        }
    }
    map(e, t, n) {
      return this == Io || e.maps.length == 0 ? this : this.mapInner(e, t, 0, 0, n || Po);
    }
    mapInner(t, n, r, i, a) {
      let o;
      if (this.local.length) {
        let e = new Oo(n.content);
        for (let s = 0; s < this.local.length; s++) {
          let c = this.local[s].map(t, r, i);
          c && c.type.valid(n, c, e) ? (o ||= []).push(c) : a.onRemove && a.onRemove(this.local[s].spec);
        }
      }
      return this.children.length ? Ro(this.children, o || [], t, n, r, i, a) : o ? new e(o.sort(Wo), No) : Io;
    }
    add(t, n) {
      return n.length ? (this == Io ? e.create(t, n) : this.addInner(t, n, 0)) : this;
    }
    addInner(t, n, r) {
      let i,
        a = 0;
      t.forEach((e, t) => {
        let o = t + r,
          s;
        if ((s = Vo(n, e, o))) {
          for (i ||= this.children.slice(); a < i.length && i[a] < t;) a += 3;
          (i[a] == t ? (i[a + 2] = i[a + 2].addInner(e, s, o + 1)) : i.splice(a, 0, t, t + e.nodeSize, Uo(s, e, o + 1, Po)), (a += 3));
        }
      });
      let o = zo(a ? Ho(n) : n, -r);
      if (o.length) {
        let e = new Oo(t.content);
        for (let n = 0; n < o.length; n++) o[n].type.valid(t, o[n], e) || o.splice(n--, 1);
      }
      return new e(o.length ? this.local.concat(o).sort(Wo) : this.local, i || this.children);
    }
    remove(e) {
      return e.length == 0 || this == Io ? this : this.removeInner(e, 0);
    }
    removeInner(t, n) {
      let r = this.children,
        i = this.local;
      for (let e = 0; e < r.length; e += 3) {
        let i,
          a = r[e] + n,
          o = r[e + 1] + n;
        for (let e = 0, n; e < t.length; e++) (n = t[e]) && n.from > a && n.to < o && ((t[e] = null), (i ||= []).push(n));
        if (!i) continue;
        r == this.children && (r = this.children.slice());
        let s = r[e + 2].removeInner(i, a + 1);
        s == Io ? (r.splice(e, 3), (e -= 3)) : (r[e + 2] = s);
      }
      if (i.length) {
        for (let e = 0, r; e < t.length; e++)
          if ((r = t[e])) for (let e = 0; e < i.length; e++) i[e].eq(r, n) && (i == this.local && (i = this.local.slice()), i.splice(e--, 1));
      }
      return r == this.children && i == this.local ? this : i.length || r.length ? new e(i, r) : Io;
    }
    forChild(t, n) {
      if (this == Io) return this;
      if (n.isLeaf) return e.empty;
      let r, i;
      for (let e = 0; e < this.children.length; e += 3)
        if (this.children[e] >= t) {
          this.children[e] == t && (r = this.children[e + 2]);
          break;
        }
      let a = t + 1,
        o = a + n.content.size;
      for (let e = 0; e < this.local.length; e++) {
        let t = this.local[e];
        if (t.from < o && t.to > a && t.type instanceof Ao) {
          let e = Math.max(a, t.from) - a,
            n = Math.min(o, t.to) - a;
          e < n && (i ||= []).push(t.copy(e, n));
        }
      }
      if (i) {
        let t = new e(i.sort(Wo), No);
        return r ? new Lo([t, r]) : t;
      }
      return r || Io;
    }
    eq(t) {
      if (this == t) return !0;
      if (!(t instanceof e) || this.local.length != t.local.length || this.children.length != t.children.length) return !1;
      for (let e = 0; e < this.local.length; e++) if (!this.local[e].eq(t.local[e])) return !1;
      for (let e = 0; e < this.children.length; e += 3)
        if (this.children[e] != t.children[e] || this.children[e + 1] != t.children[e + 1] || !this.children[e + 2].eq(t.children[e + 2])) return !1;
      return !0;
    }
    locals(e) {
      return Go(this.localsInner(e));
    }
    localsInner(e) {
      if (this == Io) return No;
      if (e.inlineContent || !this.local.some(Ao.is)) return this.local;
      let t = [];
      for (let e = 0; e < this.local.length; e++) this.local[e].type instanceof Ao || t.push(this.local[e]);
      return t;
    }
    forEachSet(e) {
      e(this);
    }
  };
((Fo.empty = new Fo([], [])), (Fo.removeOverlap = Go));
var Io = Fo.empty,
  Lo = class e {
    constructor(e) {
      this.members = e;
    }
    map(t, n) {
      let r = this.members.map((e) => e.map(t, n, Po));
      return e.from(r);
    }
    forChild(t, n) {
      if (n.isLeaf) return Fo.empty;
      let r = [];
      for (let i = 0; i < this.members.length; i++) {
        let a = this.members[i].forChild(t, n);
        a != Io && (a instanceof e ? (r = r.concat(a.members)) : r.push(a));
      }
      return e.from(r);
    }
    eq(t) {
      if (!(t instanceof e) || t.members.length != this.members.length) return !1;
      for (let e = 0; e < this.members.length; e++) if (!this.members[e].eq(t.members[e])) return !1;
      return !0;
    }
    locals(e) {
      let t,
        n = !0;
      for (let r = 0; r < this.members.length; r++) {
        let i = this.members[r].localsInner(e);
        if (i.length) {
          if (!t) t = i;
          else {
            n &&= ((t = t.slice()), !1);
            for (let e = 0; e < i.length; e++) t.push(i[e]);
          }
        }
      }
      return t ? Go(n ? t : t.sort(Wo)) : No;
    }
    static from(t) {
      switch (t.length) {
        case 0:
          return Io;
        case 1:
          return t[0];
        default:
          return new e(t.every((e) => e instanceof Fo) ? t : t.reduce((e, t) => e.concat(t instanceof Fo ? t : t.members), []));
      }
    }
    forEachSet(e) {
      for (let t = 0; t < this.members.length; t++) this.members[t].forEachSet(e);
    }
  };
function Ro(e, t, n, r, i, a, o) {
  let s = e.slice();
  for (let e = 0, t = a; e < n.maps.length; e++) {
    let r = 0;
    (n.maps[e].forEach((e, n, i, a) => {
      let o = a - i - (n - e);
      for (let i = 0; i < s.length; i += 3) {
        let a = s[i + 1];
        if (a < 0 || e > a + t - r) continue;
        let c = s[i] + t - r;
        n >= c ? (s[i + 1] = e <= c ? -2 : -1) : e >= t && o && ((s[i] += o), (s[i + 1] += o));
      }
      r += o;
    }),
      (t = n.maps[e].map(t, -1)));
  }
  let c = !1;
  for (let t = 0; t < s.length; t += 3)
    if (s[t + 1] < 0) {
      if (s[t + 1] == -2) {
        ((c = !0), (s[t + 1] = -1));
        continue;
      }
      let l = n.map(e[t] + a),
        u = l - i;
      if (u < 0 || u >= r.content.size) {
        c = !0;
        continue;
      }
      let d = n.map(e[t + 1] + a, -1) - i,
        { index: f, offset: p } = r.content.findIndex(u),
        m = r.maybeChild(f);
      if (m && p == u && p + m.nodeSize == d) {
        let r = s[t + 2].mapInner(n, m, l + 1, e[t] + a + 1, o);
        r == Io ? ((s[t + 1] = -2), (c = !0)) : ((s[t] = u), (s[t + 1] = d), (s[t + 2] = r));
      } else c = !0;
    }
  if (c) {
    let c = Uo(Bo(s, e, t, n, i, a, o), r, 0, o);
    t = c.local;
    for (let e = 0; e < s.length; e += 3) s[e + 1] < 0 && (s.splice(e, 3), (e -= 3));
    for (let e = 0, t = 0; e < c.children.length; e += 3) {
      let n = c.children[e];
      for (; t < s.length && s[t] < n;) t += 3;
      s.splice(t, 0, c.children[e], c.children[e + 1], c.children[e + 2]);
    }
  }
  return new Fo(t.sort(Wo), s);
}
function zo(e, t) {
  if (!t || !e.length) return e;
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    n.push(new Mo(i.from + t, i.to + t, i.type));
  }
  return n;
}
function Bo(e, t, n, r, i, a, o) {
  function s(e, t) {
    for (let a = 0; a < e.local.length; a++) {
      let s = e.local[a].map(r, i, t);
      s ? n.push(s) : o.onRemove && o.onRemove(e.local[a].spec);
    }
    for (let n = 0; n < e.children.length; n += 3) s(e.children[n + 2], e.children[n] + t + 1);
  }
  for (let n = 0; n < e.length; n += 3) e[n + 1] == -1 && s(e[n + 2], t[n] + a + 1);
  return n;
}
function Vo(e, t, n) {
  if (t.isLeaf) return null;
  let r = n + t.nodeSize,
    i = null;
  for (let t = 0, a; t < e.length; t++) (a = e[t]) && a.from > n && a.to < r && ((i ||= []).push(a), (e[t] = null));
  return i;
}
function Ho(e) {
  let t = [];
  for (let n = 0; n < e.length; n++) e[n] != null && t.push(e[n]);
  return t;
}
function Uo(e, t, n, r) {
  let i = [],
    a = !1;
  t.forEach((t, o) => {
    let s = Vo(e, t, o + n);
    if (s) {
      a = !0;
      let e = Uo(s, t, n + o + 1, r);
      e != Io && i.push(o, o + t.nodeSize, e);
    }
  });
  let o = zo(a ? Ho(e) : e, -n).sort(Wo);
  if (o.length) {
    let e = new Oo(t.content);
    for (let n = 0; n < o.length; n++) o[n].type.valid(t, o[n], e) || (r.onRemove && r.onRemove(o[n].spec), o.splice(n--, 1));
  }
  return o.length || i.length ? new Fo(o, i) : Io;
}
function Wo(e, t) {
  return e.from - t.from || e.to - t.to;
}
function Go(e) {
  let t = e;
  for (let n = 0; n < t.length - 1; n++) {
    let r = t[n];
    if (r.from != r.to)
      for (let i = n + 1; i < t.length; i++) {
        let a = t[i];
        if (a.from == r.from) a.to != r.to && (t == e && (t = e.slice()), (t[i] = a.copy(a.from, r.to)), Ko(t, i + 1, a.copy(r.to, a.to)));
        else {
          a.from < r.to && (t == e && (t = e.slice()), (t[n] = r.copy(r.from, a.from)), Ko(t, i, r.copy(a.from, r.to)));
          break;
        }
      }
  }
  return t;
}
function Ko(e, t, n) {
  for (; t < e.length && Wo(n, e[t]) > 0;) t++;
  e.splice(t, 0, n);
}
function qo(e) {
  let t = [];
  return (
    e.someProp(`decorations`, (n) => {
      let r = n(e.state);
      r && r != Io && t.push(r);
    }),
    e.cursorWrapper && t.push(Fo.create(e.state.doc, [e.cursorWrapper.deco])),
    Lo.from(t)
  );
}
var Jo = { childList: !0, characterData: !0, characterDataOldValue: !0, attributes: !0, attributeOldValue: !0, subtree: !0 },
  Yo = xr && Sr <= 11,
  Xo = class {
    constructor() {
      ((this.anchorNode = null), (this.anchorOffset = 0), (this.focusNode = null), (this.focusOffset = 0));
    }
    set(e) {
      ((this.anchorNode = e.anchorNode), (this.anchorOffset = e.anchorOffset), (this.focusNode = e.focusNode), (this.focusOffset = e.focusOffset));
    }
    clear() {
      this.anchorNode = this.focusNode = null;
    }
    eq(e) {
      return e.anchorNode == this.anchorNode && e.anchorOffset == this.anchorOffset && e.focusNode == this.focusNode && e.focusOffset == this.focusOffset;
    }
  },
  Zo = class {
    constructor(e, t) {
      ((this.view = e),
        (this.handleDOMChange = t),
        (this.queue = []),
        (this.flushingSoon = -1),
        (this.observer = null),
        (this.currentSelection = new Xo()),
        (this.onCharData = null),
        (this.suppressingSelectionUpdates = !1),
        (this.lastChangedTextNode = null),
        (this.observer =
          window.MutationObserver &&
          new window.MutationObserver((t) => {
            for (let e = 0; e < t.length; e++) this.queue.push(t[e]);
            xr &&
            Sr <= 11 &&
            t.some((e) => (e.type == `childList` && e.removedNodes.length) || (e.type == `characterData` && e.oldValue.length > e.target.nodeValue.length))
              ? this.flushSoon()
              : Dr && e.composing && t.some((e) => e.type == `childList` && e.target.nodeName == `TR`)
                ? ((e.input.badSafariComposition = !0), this.flushSoon())
                : this.flush();
          })),
        Yo &&
          (this.onCharData = (e) => {
            (this.queue.push({ target: e.target, type: `characterData`, oldValue: e.prevValue }), this.flushSoon());
          }),
        (this.onSelectionChange = this.onSelectionChange.bind(this)));
    }
    flushSoon() {
      this.flushingSoon < 0 &&
        (this.flushingSoon = window.setTimeout(() => {
          ((this.flushingSoon = -1), this.flush());
        }, 20));
    }
    forceFlush() {
      this.flushingSoon > -1 && (window.clearTimeout(this.flushingSoon), (this.flushingSoon = -1), this.flush());
    }
    start() {
      (this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, Jo)),
        this.onCharData && this.view.dom.addEventListener(`DOMCharacterDataModified`, this.onCharData),
        this.connectSelection());
    }
    stop() {
      if (this.observer) {
        let e = this.observer.takeRecords();
        if (e.length) {
          for (let t = 0; t < e.length; t++) this.queue.push(e[t]);
          window.setTimeout(() => this.flush(), 20);
        }
        this.observer.disconnect();
      }
      (this.onCharData && this.view.dom.removeEventListener(`DOMCharacterDataModified`, this.onCharData), this.disconnectSelection());
    }
    connectSelection() {
      this.view.dom.ownerDocument.addEventListener(`selectionchange`, this.onSelectionChange);
    }
    disconnectSelection() {
      this.view.dom.ownerDocument.removeEventListener(`selectionchange`, this.onSelectionChange);
    }
    suppressSelectionUpdates() {
      ((this.suppressingSelectionUpdates = !0), setTimeout(() => (this.suppressingSelectionUpdates = !1), 50));
    }
    onSelectionChange() {
      if ($i(this.view)) {
        if (this.suppressingSelectionUpdates) return Ui(this.view);
        if (xr && Sr <= 11 && !this.view.state.selection.empty) {
          let e = this.view.domSelectionRange();
          if (e.focusNode && nr(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset)) return this.flushSoon();
        }
        this.flush();
      }
    }
    setCurSelection() {
      this.currentSelection.set(this.view.domSelectionRange());
    }
    ignoreSelectionChange(e) {
      if (!e.focusNode) return !0;
      let t = new Set(),
        n;
      for (let n = e.focusNode; n; n = Qn(n)) t.add(n);
      for (let r = e.anchorNode; r; r = Qn(r))
        if (t.has(r)) {
          n = r;
          break;
        }
      let r = n && this.view.docView.nearestDesc(n);
      if (r && r.ignoreMutation({ type: `selection`, target: D(n) ? n.parentNode : n })) return (this.setCurSelection(), !0);
    }
    pendingRecords() {
      if (this.observer) for (let e of this.observer.takeRecords()) this.queue.push(e);
      return this.queue;
    }
    flush() {
      let { view: e } = this;
      if (!e.docView || this.flushingSoon > -1) return;
      let t = this.pendingRecords();
      t.length && (this.queue = []);
      let n,
        r = !1;
      !this.suppressingSelectionUpdates && $i(e) && ((n = e.domSelectionRange()), (r = !this.currentSelection.eq(n) && !this.ignoreSelectionChange(n)));
      let i = -1,
        a = -1,
        o = !1,
        s = [];
      if (e.editable)
        for (let e = 0; e < t.length; e++) {
          let n = this.registerMutation(t[e], s);
          n && ((i = i < 0 ? n.from : Math.min(n.from, i)), (a = a < 0 ? n.to : Math.max(n.to, a)), n.typeOver && (o = !0));
        }
      if (
        s.some((e) => e.nodeName == `BR`) &&
        (e.input.lastKeyCode == 8 ||
          e.input.lastKeyCode == 46 ||
          (Tr && (e.composing || e.input.compositionEndedAt > Date.now() - 50) && t.some((e) => e.type == `childList` && e.removedNodes.length)))
      ) {
        for (let e of s)
          if (e.nodeName == `BR` && e.parentNode) {
            let t = e.nextSibling;
            for (; t && E(t);) {
              if (t.contentEditable == `false`) {
                e.parentNode.removeChild(e);
                break;
              }
              t = t.firstChild;
            }
          }
      } else if (Cr && s.length) {
        let t = s.filter((e) => e.nodeName == `BR`);
        if (t.length == 2) {
          let [e, n] = t;
          e.parentNode && e.parentNode.parentNode == n.parentNode ? n.remove() : e.remove();
        } else {
          let { focusNode: n } = this.currentSelection;
          for (let r of t) {
            let t = r.parentNode;
            t && t.nodeName == `LI` && (!n || rs(e, n) != t) && r.remove();
          }
        }
      }
      let c = null;
      i < 0 &&
      r &&
      e.input.lastFocus > Date.now() - 200 &&
      Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 &&
      dr(n) &&
      (c = Vi(e)) &&
      c.eq(S.near(e.state.doc.resolve(0), 1))
        ? ((e.input.lastFocus = 0), Ui(e), this.currentSelection.set(n), e.scrollToSelection())
        : (i > -1 || r) &&
          (i > -1 && (e.docView.markDirty(i, a), es(e)),
          e.input.badSafariComposition && ((e.input.badSafariComposition = !1), is(e, s)),
          this.handleDOMChange(i, a, o, s),
          e.docView && e.docView.dirty ? e.updateState(e.state) : n && !this.currentSelection.eq(n) && Ui(e),
          n && this.currentSelection.set(n));
    }
    registerMutation(e, t) {
      if (t.indexOf(e.target) > -1) return null;
      let n = this.view.docView.nearestDesc(e.target);
      if (
        (e.type == `attributes` &&
          (n == this.view.docView || e.attributeName == `contenteditable` || (e.attributeName == `style` && !e.oldValue && !e.target.getAttribute(`style`)))) ||
        !n ||
        n.ignoreMutation(e)
      )
        return null;
      if (e.type == `childList`) {
        for (let n = 0; n < e.addedNodes.length; n++) {
          let r = e.addedNodes[n];
          (t.push(r), D(r) && (this.lastChangedTextNode = r));
        }
        if (n.contentDOM && n.contentDOM != n.dom && !n.contentDOM.contains(e.target)) return { from: n.posBefore, to: n.posAfter };
        let r = e.previousSibling,
          i = e.nextSibling;
        if (xr && Sr <= 11 && e.addedNodes.length)
          for (let t = 0; t < e.addedNodes.length; t++) {
            let { previousSibling: n, nextSibling: a } = e.addedNodes[t];
            ((!n || Array.prototype.indexOf.call(e.addedNodes, n) < 0) && (r = n), (!a || Array.prototype.indexOf.call(e.addedNodes, a) < 0) && (i = a));
          }
        let a = r && r.parentNode == e.target ? T(r) + 1 : 0,
          o = n.localPosFromDOM(e.target, a, -1),
          s = i && i.parentNode == e.target ? T(i) : e.target.childNodes.length;
        return { from: o, to: n.localPosFromDOM(e.target, s, 1) };
      }
      return e.type == `attributes`
        ? { from: n.posAtStart - n.border, to: n.posAtEnd + n.border }
        : ((this.lastChangedTextNode = e.target), { from: n.posAtStart, to: n.posAtEnd, typeOver: e.target.nodeValue == e.oldValue });
    }
  },
  Qo = new WeakMap(),
  $o = !1;
function es(e) {
  if (!Qo.has(e) && (Qo.set(e, null), [`normal`, `nowrap`, `pre-line`].indexOf(getComputedStyle(e.dom).whiteSpace) !== -1)) {
    if (((e.requiresGeckoHackNode = Cr), $o)) return;
    (console.warn(
      `ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package.`,
    ),
      ($o = !0));
  }
}
function ts(e, t) {
  let n = t.startContainer,
    r = t.startOffset,
    i = t.endContainer,
    a = t.endOffset,
    o = e.domAtPos(e.state.selection.anchor);
  return (nr(o.node, o.offset, i, a) && ([n, r, i, a] = [i, a, n, r]), { anchorNode: n, anchorOffset: r, focusNode: i, focusOffset: a });
}
function ns(e, t) {
  if (t.getComposedRanges) {
    let n = t.getComposedRanges(e.root)[0];
    if (n) return ts(e, n);
  }
  let n;
  function r(e) {
    (e.preventDefault(), e.stopImmediatePropagation(), (n = e.getTargetRanges()[0]));
  }
  return (e.dom.addEventListener(`beforeinput`, r, !0), document.execCommand(`indent`), e.dom.removeEventListener(`beforeinput`, r, !0), n ? ts(e, n) : null);
}
function rs(e, t) {
  for (let n = t.parentNode; n && n != e.dom; n = n.parentNode) {
    let t = e.docView.nearestDesc(n, !0);
    if (t && t.node.isBlock) return n;
  }
  return null;
}
function is(e, t) {
  let { focusNode: n, focusOffset: r } = e.domSelectionRange();
  for (let i of t)
    if (i.parentNode?.nodeName == `TR`) {
      let t = i.nextSibling;
      for (; t && t.nodeName != `TD` && t.nodeName != `TH`;) t = t.nextSibling;
      if (t) {
        let a = t;
        for (;;) {
          let e = a.firstChild;
          if (!e || !E(e) || e.contentEditable == `false` || /^(BR|IMG)$/.test(e.nodeName)) break;
          a = e;
        }
        (a.insertBefore(i, a.firstChild), n == i && e.domSelection().collapse(i, r));
      } else i.parentNode.removeChild(i);
    }
}
function as(e, t, n, r) {
  let { node: i, fromOffset: a, toOffset: o, from: s, to: c } = e.docView.parseRange(t, n),
    l = e.domSelectionRange(),
    u,
    d = l.anchorNode;
  if (
    (d && or(e.dom, d) && ((u = [{ node: d, offset: l.anchorOffset }]), dr(l) || u.push({ node: l.focusNode, offset: l.focusOffset })), Tr && e.input.lastKeyCode === 8)
  )
    for (let e = o; e > a; e--) {
      let t = i.childNodes[e - 1],
        n = t.pmViewDesc;
      if (t.nodeName == `BR` && !n) {
        o = e;
        break;
      }
      if (!n || n.size) break;
    }
  let f = e.state.doc,
    p = e.someProp(`domParser`) || Ke.fromSchema(e.state.schema),
    m = f.resolve(s),
    h = null,
    g = p.parse(i, {
      topNode: m.parent,
      topMatch: m.parent.contentMatchAt(m.index()),
      topOpen: !0,
      from: a,
      to: o,
      preserveWhitespace: m.parent.type.whitespace != `pre` || `full`,
      findPositions: u,
      ruleFromNode: ss(r),
      context: m,
    });
  if (u && u[0].pos != null) {
    let e = u[0].pos,
      t = u[1] && u[1].pos;
    ((t ??= e), (h = { anchor: e + s, head: t + s }));
  }
  return { doc: g, sel: h, from: s, to: c };
}
var ss = (e) => (t) => {
    let n = t.pmViewDesc;
    if (n) return n.parseRule(e);
    if (t.nodeName == `BR` && t.parentNode) {
      if (Dr && /^(ul|ol)$/i.test(t.parentNode.nodeName)) {
        let e = document.createElement(`div`);
        return (e.appendChild(document.createElement(`li`)), { skip: e });
      }
      if (t.parentNode.lastChild == t || (Dr && /^(tr|table)$/i.test(t.parentNode.nodeName))) return { ignore: !0 };
    } else if (t.nodeName == `IMG` && t.getAttribute(`mark-placeholder`)) return { ignore: !0 };
    return null;
  },
  cs =
    /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function ls(e, t, n, r, i) {
  let a = e.input.compositionPendingChanges || (e.composing ? e.input.compositionID : 0);
  if (((e.input.compositionPendingChanges = 0), t < 0)) {
    let t = e.input.lastSelectionTime > Date.now() - 50 ? e.input.lastSelectionOrigin : null,
      n = Vi(e, t);
    if (n && !e.state.selection.eq(n)) {
      if (Tr && jr && e.input.lastKeyCode === 13 && Date.now() - 100 < e.input.lastKeyCodeTime && e.someProp(`handleKeyDown`, (t) => t(e, fr(13, `Enter`)))) return;
      let r = e.state.tr.setSelection(n);
      (t == `pointer` ? r.setMeta(`pointer`, !0) : t == `key` && r.scrollIntoView(), a && r.setMeta(`composition`, a), e.dispatch(r));
    }
    return;
  }
  let o = e.state.doc.resolve(t),
    s = o.sharedDepth(n);
  ((t = o.before(s + 1)), (n = e.state.doc.resolve(n).after(s + 1)));
  let c = e.state.selection,
    l = as(e, t, n, i),
    u = e.state.doc,
    d = u.slice(l.from, l.to),
    f,
    p;
  (e.input.lastKeyCode === 8 && Date.now() - 100 < e.input.lastKeyCodeTime ? ((f = e.state.selection.to), (p = `end`)) : ((f = e.state.selection.from), (p = `start`)),
    (e.input.lastKeyCode = null));
  let m = hs(d.content, l.doc.content, l.from, f, p);
  if (
    (m && e.input.domChangeCount++,
    ((Or && e.input.lastIOSEnter > Date.now() - 225) || jr) &&
      i.some((e) => E(e) && !cs.test(e.nodeName)) &&
      (!m || m.endA >= m.endB) &&
      e.someProp(`handleKeyDown`, (t) => t(e, fr(13, `Enter`))))
  ) {
    e.input.lastIOSEnter = 0;
    return;
  }
  if (!m) {
    if (r && c instanceof C && !c.empty && c.$head.sameParent(c.$anchor) && !e.composing && !(l.sel && l.sel.anchor != l.sel.head))
      m = { start: c.from, endA: c.to, endB: c.to };
    else {
      if (l.sel) {
        let t = us(e, e.state.doc, l.sel);
        if (t && !t.eq(e.state.selection)) {
          let n = e.state.tr.setSelection(t);
          (a && n.setMeta(`composition`, a), e.dispatch(n));
        }
      }
      return;
    }
  }
  (e.state.selection.from < e.state.selection.to &&
    m.start == m.endB &&
    e.state.selection instanceof C &&
    (m.start > e.state.selection.from && m.start <= e.state.selection.from + 2 && e.state.selection.from >= l.from
      ? (m.start = e.state.selection.from)
      : m.endA < e.state.selection.to &&
        m.endA >= e.state.selection.to - 2 &&
        e.state.selection.to <= l.to &&
        ((m.endB += e.state.selection.to - m.endA), (m.endA = e.state.selection.to))),
    xr &&
      Sr <= 11 &&
      m.endB == m.start + 1 &&
      m.endA == m.start &&
      m.start > l.from &&
      l.doc.textBetween(m.start - l.from - 1, m.start - l.from + 1) == ` \xA0` &&
      (m.start--, m.endA--, m.endB--));
  let h = l.doc.resolveNoCache(m.start - l.from),
    g = l.doc.resolveNoCache(m.endB - l.from),
    _ = u.resolve(m.start),
    v = h.sameParent(g) && h.parent.inlineContent && _.end() >= m.endA;
  if (
    ((Or && e.input.lastIOSEnter > Date.now() - 225 && (!v || i.some((e) => e.nodeName == `DIV` || e.nodeName == `P`))) || (!v && ps(l.doc, h.pos, g.pos))) &&
    e.someProp(`handleKeyDown`, (t) => t(e, fr(13, `Enter`)))
  ) {
    e.input.lastIOSEnter = 0;
    return;
  }
  if (
    e.state.selection.anchor > m.start &&
    (v ? m.endA > m.start && m.endB == m.start : fs(u, m.start, m.endA, h, g)) &&
    e.someProp(`handleKeyDown`, (t) => t(e, fr(8, `Backspace`)))
  ) {
    jr && Tr && e.domObserver.suppressSelectionUpdates();
    return;
  }
  (Tr && m.endB == m.start && (e.input.lastChromeDelete = Date.now()),
    jr &&
      !v &&
      h.start() != g.start() &&
      g.parentOffset == 0 &&
      h.depth == g.depth &&
      l.sel &&
      l.sel.anchor == l.sel.head &&
      l.sel.head == m.endA &&
      ((m.endB -= 2),
      (g = l.doc.resolveNoCache(m.endB - l.from)),
      setTimeout(() => {
        e.someProp(`handleKeyDown`, function (t) {
          return t(e, fr(13, `Enter`));
        });
      }, 20)));
  let y = m.start,
    ee = m.endA,
    te = (t) => {
      let n = t || e.state.tr.replace(y, ee, l.doc.slice(m.start - l.from, m.endB - l.from));
      if (l.sel) {
        let t = us(e, n.doc, l.sel);
        t &&
          !(
            (Tr && e.composing && t.empty && (m.start != m.endB || e.input.lastChromeDelete < Date.now() - 100) && (t.head == y || t.head == n.mapping.map(ee) - 1)) ||
            (xr && t.empty && t.head == y)
          ) &&
          n.setSelection(t);
      }
      return (a && n.setMeta(`composition`, a), n.scrollIntoView());
    },
    ne;
  if (v) {
    if (h.pos == g.pos) {
      xr && Sr <= 11 && h.parentOffset == 0 && (e.domObserver.suppressSelectionUpdates(), setTimeout(() => Ui(e), 20));
      let t = te(e.state.tr.delete(y, ee)),
        n = u.resolve(m.start).marksAcross(u.resolve(m.endA));
      (n && t.ensureMarks(n), e.dispatch(t));
    } else if (m.endA == m.endB && (ne = ds(h.parent.content.cut(h.parentOffset, g.parentOffset), _.parent.content.cut(_.parentOffset, m.endA - _.start())))) {
      let t = te(e.state.tr);
      (ne.type == `add` ? t.addMark(y, ee, ne.mark) : t.removeMark(y, ee, ne.mark), e.dispatch(t));
    } else if (h.parent.child(h.index()).isText && h.index() == g.index() - +!g.textOffset) {
      let t = h.parent.textBetween(h.parentOffset, g.parentOffset),
        n = () => te(e.state.tr.insertText(t, y, ee));
      e.someProp(`handleTextInput`, (r) => r(e, y, ee, t, n)) || e.dispatch(n());
    } else e.dispatch(te());
  } else e.dispatch(te());
}
function us(e, t, n) {
  return Math.max(n.anchor, n.head) > t.content.size ? null : Qi(e, t.resolve(n.anchor), t.resolve(n.head));
}
function ds(e, t) {
  let n = e.firstChild.marks,
    r = t.firstChild.marks,
    i = n,
    a = r,
    o,
    s,
    c;
  for (let e = 0; e < r.length; e++) i = r[e].removeFromSet(i);
  for (let e = 0; e < n.length; e++) a = n[e].removeFromSet(a);
  if (i.length == 1 && a.length == 0) ((s = i[0]), (o = `add`), (c = (e) => e.mark(s.addToSet(e.marks))));
  else if (i.length == 0 && a.length == 1) ((s = a[0]), (o = `remove`), (c = (e) => e.mark(s.removeFromSet(e.marks))));
  else return null;
  let l = [];
  for (let e = 0; e < t.childCount; e++) l.push(c(t.child(e)));
  if (p.from(l).eq(e)) return { mark: s, type: o };
}
function fs(e, t, n, r, i) {
  if (n - t <= i.pos - r.pos || ms(r, !0, !1) < i.pos) return !1;
  let a = e.resolve(t);
  if (!r.parent.inlineContent) {
    let e = a.nodeAfter;
    return e != null && n == t + e.nodeSize;
  }
  if (a.parentOffset < a.parent.content.size || !a.parent.isTextblock) return !1;
  let o = e.resolve(ms(a, !0, !0));
  return !o.parent.isTextblock || o.pos > n || ms(o, !0, !1) < n ? !1 : r.parent.content.cut(r.parentOffset).eq(o.parent.content);
}
function ps(e, t, n) {
  let r = 0,
    i = 0;
  return (
    e.nodesBetween(t, n, (e, a) => {
      e.isTextblock && a >= t && a < n ? r++ : (e.isText ? /\S/.test(e.text.slice(Math.max(0, t - a), Math.min(e.nodeSize, n - a))) : e.isLeaf) && i++;
    }),
    i == 0 && r == 1
  );
}
function ms(e, t, n) {
  let r = e.depth,
    i = t ? e.end() : e.pos;
  for (; r > 0 && (t || e.indexAfter(r) == e.node(r).childCount);) (r--, i++, (t = !1));
  if (n) {
    let t = e.node(r).maybeChild(e.indexAfter(r));
    for (; t && !t.isLeaf;) ((t = t.firstChild), i++);
  }
  return i;
}
function hs(e, t, n, r, i) {
  let a = e.findDiffStart(t, n),
    o = n + e.size,
    s = n + t.size;
  if (a == null) return null;
  let { a: c, b: l } = e.findDiffEnd(t, o, s);
  if (i == `end`) {
    let e = Math.max(0, a - Math.min(c, l));
    r -= c + e - a;
  }
  if (c < a && o < s) {
    let e = r <= a && r >= c ? a - r : 0;
    ((a -= e), (l = a + (l - c)), (c = a));
  } else if (l < a) {
    let e = r <= a && r >= l ? a - r : 0;
    ((a -= e), (c = a + (c - l)), (l = a));
  }
  return { start: a, endA: c, endB: l };
}
var gs = class {
  constructor(e, t) {
    ((this._root = null),
      (this.focused = !1),
      (this.trackWrites = null),
      (this.mounted = !1),
      (this.markCursor = null),
      (this.cursorWrapper = null),
      (this.lastSelectedViewDesc = void 0),
      (this.input = new za()),
      (this.prevDirectPlugins = []),
      (this.pluginViews = []),
      (this.requiresGeckoHackNode = !1),
      (this.dragging = null),
      (this._props = t),
      (this.state = t.state),
      (this.directPlugins = t.plugins || []),
      this.directPlugins.forEach(Cs),
      (this.dispatch = this.dispatch.bind(this)),
      (this.dom = (e && e.mount) || document.createElement(`div`)),
      e && (e.appendChild ? e.appendChild(this.dom) : typeof e == `function` ? e(this.dom) : e.mount && (this.mounted = !0)),
      (this.editable = ys(this)),
      vs(this),
      (this.nodeViews = xs(this)),
      (this.docView = xi(this.state.doc, _s(this), qo(this), this.dom, this)),
      (this.domObserver = new Zo(this, (e, t, n, r) => ls(this, e, t, n, r))),
      this.domObserver.start(),
      Ba(this),
      this.updatePluginViews());
  }
  get composing() {
    return this.input.composing;
  }
  get props() {
    if (this._props.state != this.state) {
      let e = this._props;
      this._props = {};
      for (let t in e) this._props[t] = e[t];
      this._props.state = this.state;
    }
    return this._props;
  }
  update(e) {
    e.handleDOMEvents != this._props.handleDOMEvents && Ua(this);
    let t = this._props;
    ((this._props = e), e.plugins && (e.plugins.forEach(Cs), (this.directPlugins = e.plugins)), this.updateStateInner(e.state, t));
  }
  setProps(e) {
    let t = {};
    for (let e in this._props) t[e] = this._props[e];
    t.state = this.state;
    for (let n in e) t[n] = e[n];
    this.update(t);
  }
  updateState(e) {
    this.updateStateInner(e, this._props);
  }
  updateStateInner(e, t) {
    let n = this.state,
      r = !1,
      i = !1;
    (e.storedMarks && this.composing && (mo(this), (i = !0)), (this.state = e));
    let a = n.plugins != e.plugins || this._props.plugins != t.plugins;
    if (a || this._props.plugins != t.plugins || this._props.nodeViews != t.nodeViews) {
      let e = xs(this);
      Ss(e, this.nodeViews) && ((this.nodeViews = e), (r = !0));
    }
    ((a || t.handleDOMEvents != this._props.handleDOMEvents) && Ua(this), (this.editable = ys(this)), vs(this));
    let o = qo(this),
      s = _s(this),
      c = n.plugins != e.plugins && !n.doc.eq(e.doc) ? `reset` : e.scrollToSelection > n.scrollToSelection ? `to selection` : `preserve`,
      l = r || !this.docView.matchesNode(e.doc, s, o);
    (l || !e.selection.eq(n.selection)) && (i = !0);
    let u = c == `preserve` && i && this.dom.style.overflowAnchor == null && Rr(this);
    if (i) {
      this.domObserver.stop();
      let t = l && (xr || Tr) && !this.composing && !n.selection.empty && !e.selection.empty && bs(n.selection, e.selection);
      if (l) {
        let n = Tr ? (this.trackWrites = this.domSelectionRange().focusNode) : null;
        (this.composing && (this.input.compositionNode = ho(this)),
          (r || !this.docView.update(e.doc, s, o, this)) && (this.docView.updateOuterDeco(s), this.docView.destroy(), (this.docView = xi(e.doc, s, o, this.dom, this))),
          n && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (t = !0));
      }
      let i = this.input.mouseDown;
      (t || !(i && this.domObserver.currentSelection.eq(this.domSelectionRange()) && ta(this) && i.delaySelUpdate())
        ? Ui(this, t)
        : (Xi(this, e.selection), this.domObserver.setCurSelection()),
        this.domObserver.start());
    }
    (this.updatePluginViews(n),
      this.dragging?.node && !n.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, n),
      c == `reset` ? (this.dom.scrollTop = 0) : c == `to selection` ? this.scrollToSelection() : u && Br(u));
  }
  scrollToSelection() {
    let e = this.domSelectionRange().focusNode;
    if (e && or(this.dom, e) && !this.someProp(`handleScrollToSelection`, (e) => e(this))) {
      if (this.state.selection instanceof w) {
        let t = this.docView.domAfterPos(this.state.selection.from);
        E(t) && Lr(this, t.getBoundingClientRect(), e);
      } else Lr(this, this.coordsAtPos(this.state.selection.head, 1), e);
    }
  }
  destroyPluginViews() {
    let e;
    for (; (e = this.pluginViews.pop());) e.destroy && e.destroy();
  }
  updatePluginViews(e) {
    if (!e || e.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
      ((this.prevDirectPlugins = this.directPlugins), this.destroyPluginViews());
      for (let e = 0; e < this.directPlugins.length; e++) {
        let t = this.directPlugins[e];
        t.spec.view && this.pluginViews.push(t.spec.view(this));
      }
      for (let e = 0; e < this.state.plugins.length; e++) {
        let t = this.state.plugins[e];
        t.spec.view && this.pluginViews.push(t.spec.view(this));
      }
    } else
      for (let t = 0; t < this.pluginViews.length; t++) {
        let n = this.pluginViews[t];
        n.update && n.update(this, e);
      }
  }
  updateDraggedNode(e, t) {
    let n = e.node,
      r = -1;
    if (n.from < this.state.doc.content.size && this.state.doc.nodeAt(n.from) == n.node) r = n.from;
    else {
      let e = n.from + (this.state.doc.content.size - t.doc.content.size);
      (e > 0 && e < this.state.doc.content.size && this.state.doc.nodeAt(e)) == n.node && (r = e);
    }
    this.dragging = new Co(e.slice, e.move, r < 0 ? void 0 : w.create(this.state.doc, r));
  }
  someProp(e, t) {
    let n = this._props && this._props[e],
      r;
    if (n != null && (r = t ? t(n) : n)) return r;
    for (let n = 0; n < this.directPlugins.length; n++) {
      let i = this.directPlugins[n].props[e];
      if (i != null && (r = t ? t(i) : i)) return r;
    }
    let i = this.state.plugins;
    if (i)
      for (let n = 0; n < i.length; n++) {
        let a = i[n].props[e];
        if (a != null && (r = t ? t(a) : a)) return r;
      }
  }
  hasFocus() {
    if (xr) {
      let e = this.root.activeElement;
      if (e == this.dom) return !0;
      if (!e || !this.dom.contains(e)) return !1;
      for (; e && this.dom != e && this.dom.contains(e);) {
        if (e.contentEditable == `false`) return !1;
        e = e.parentElement;
      }
      return !0;
    }
    return this.root.activeElement == this.dom;
  }
  focus() {
    (this.domObserver.stop(), this.editable && Ur(this.dom), Ui(this), this.domObserver.start());
  }
  get root() {
    let e = this._root;
    if (e == null) {
      for (let e = this.dom.parentNode; e; e = e.parentNode)
        if (e.nodeType == 9 || (e.nodeType == 11 && e.host))
          return (e.getSelection || (Object.getPrototypeOf(e).getSelection = () => e.ownerDocument.getSelection()), (this._root = e));
    }
    return e || document;
  }
  updateRoot() {
    this._root = null;
  }
  posAtCoords(e) {
    return Zr(this, e);
  }
  coordsAtPos(e, t = 1) {
    return ti(this, e, t);
  }
  domAtPos(e, t = 0) {
    return this.docView.domFromPos(e, t);
  }
  nodeDOM(e) {
    let t = this.docView.descAt(e);
    return t ? t.nodeDOM : null;
  }
  posAtDOM(e, t, n = -1) {
    let r = this.docView.posFromDOM(e, t, n);
    if (r == null) throw RangeError(`DOM position not inside the editor`);
    return r;
  }
  endOfTextblock(e, t) {
    return di(this, t || this.state, e);
  }
  pasteHTML(e, t) {
    return xo(this, ``, e, !1, t || new ClipboardEvent(`paste`));
  }
  pasteText(e, t) {
    return xo(this, e, null, !0, t || new ClipboardEvent(`paste`));
  }
  serializeForClipboard(e) {
    return ba(this, e);
  }
  destroy() {
    this.docView &&
      (Ha(this),
      this.destroyPluginViews(),
      this.mounted
        ? (this.docView.update(this.state.doc, [], qo(this), this), (this.dom.textContent = ``))
        : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom),
      this.docView.destroy(),
      (this.docView = null),
      tr());
  }
  get isDestroyed() {
    return this.docView == null;
  }
  dispatchEvent(e) {
    return Ka(this, e);
  }
  domSelectionRange() {
    let e = this.dom.isConnected !== !1 && this.domSelection();
    return e
      ? (Dr && this.root.nodeType === 11 && pr(this.dom.ownerDocument) == this.dom && ns(this, e)) || e
      : { focusNode: null, focusOffset: 0, anchorNode: null, anchorOffset: 0 };
  }
  domSelection() {
    return this.root.getSelection();
  }
};
gs.prototype.dispatch = function (e) {
  let t = this._props.dispatchTransaction;
  t ? t.call(this, e) : this.updateState(this.state.apply(e));
};
function _s(e) {
  let t = Object.create(null);
  return (
    (t.class = `ProseMirror`),
    (t.contenteditable = String(e.editable)),
    e.someProp(`attributes`, (n) => {
      if ((typeof n == `function` && (n = n(e.state)), n))
        for (let e in n)
          e == `class`
            ? (t.class += ` ` + n[e])
            : e == `style`
              ? (t.style = (t.style ? t.style + `;` : ``) + n[e])
              : !t[e] && e != `contenteditable` && e != `nodeName` && (t[e] = String(n[e]));
    }),
    (t.translate ||= `no`),
    [Mo.node(0, e.state.doc.content.size, t)]
  );
}
function vs(e) {
  if (e.markCursor) {
    let t = document.createElement(`img`);
    ((t.className = `ProseMirror-separator`),
      t.setAttribute(`mark-placeholder`, `true`),
      t.setAttribute(`alt`, ``),
      (e.cursorWrapper = { dom: t, deco: Mo.widget(e.state.selection.from, t, { raw: !0, marks: e.markCursor }) }));
  } else e.cursorWrapper = null;
}
function ys(e) {
  return !e.someProp(`editable`, (t) => t(e.state) === !1);
}
function bs(e, t) {
  let n = Math.min(e.$anchor.sharedDepth(e.head), t.$anchor.sharedDepth(t.head));
  return e.$anchor.start(n) != t.$anchor.start(n);
}
function xs(e) {
  let t = Object.create(null);
  function n(e) {
    for (let n in e) Object.prototype.hasOwnProperty.call(t, n) || (t[n] = e[n]);
  }
  return (e.someProp(`nodeViews`, n), e.someProp(`markViews`, n), t);
}
function Ss(e, t) {
  let n = 0,
    r = 0;
  for (let r in e) {
    if (e[r] != t[r]) return !0;
    n++;
  }
  for (let e in t) r++;
  return n != r;
}
function Cs(e) {
  if (e.spec.state || e.spec.filterTransaction || e.spec.appendTransaction) throw RangeError(`Plugins passed directly to the view must not have a state component`);
}
var ws = (e, t) => !e.selection.empty && (t && t(e.tr.deleteSelection().scrollIntoView()), !0);
function Ts(e, t) {
  let { $cursor: n } = e.selection;
  return !n || (t ? !t.endOfTextblock(`backward`, e) : n.parentOffset > 0) ? null : n;
}
var Es = (e, t, n) => {
  let r = Ts(e, n);
  if (!r) return !1;
  let i = ks(r);
  if (!i) {
    let n = r.blockRange(),
      i = n && Vt(n);
    return i != null && (t && t(e.tr.lift(n, i).scrollIntoView()), !0);
  }
  let a = i.nodeBefore;
  if (Us(e, i, t, -1)) return !0;
  if (r.parent.content.size == 0 && (Ds(a, `end`) || w.isSelectable(a)))
    for (let n = r.depth; ; n--) {
      let o = cn(e.doc, r.before(n), r.after(n), y.empty);
      if (o && o.slice.size < o.to - o.from) {
        if (t) {
          let n = e.tr.step(o);
          (n.setSelection(Ds(a, `end`) ? S.findFrom(n.doc.resolve(n.mapping.map(i.pos, -1)), -1) : w.create(n.doc, i.pos - a.nodeSize)), t(n.scrollIntoView()));
        }
        return !0;
      }
      if (n == 1 || r.node(n - 1).childCount > 1) break;
    }
  return a.isAtom && i.depth == r.depth - 1 ? (t && t(e.tr.delete(i.pos - a.nodeSize, i.pos).scrollIntoView()), !0) : !1;
};
function Ds(e, t, n = !1) {
  for (let r = e; r; r = t == `start` ? r.firstChild : r.lastChild) {
    if (r.isTextblock) return !0;
    if (n && r.childCount != 1) return !1;
  }
  return !1;
}
var Os = (e, t, n) => {
  let { $head: r, empty: i } = e.selection,
    a = r;
  if (!i) return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock(`backward`, e) : r.parentOffset > 0) return !1;
    a = ks(r);
  }
  let o = a && a.nodeBefore;
  return !o || !w.isSelectable(o) ? !1 : (t && t(e.tr.setSelection(w.create(e.doc, a.pos - o.nodeSize)).scrollIntoView()), !0);
};
function ks(e) {
  if (!e.parent.type.spec.isolating)
    for (let t = e.depth - 1; t >= 0; t--) {
      if (e.index(t) > 0) return e.doc.resolve(e.before(t + 1));
      if (e.node(t).type.spec.isolating) break;
    }
  return null;
}
function As(e, t) {
  let { $cursor: n } = e.selection;
  return !n || (t ? !t.endOfTextblock(`forward`, e) : n.parentOffset < n.parent.content.size) ? null : n;
}
var js = (e, t, n) => {
    let r = As(e, n);
    if (!r) return !1;
    let i = Ns(r);
    if (!i) return !1;
    let a = i.nodeAfter;
    if (Us(e, i, t, 1)) return !0;
    if (r.parent.content.size == 0 && (Ds(a, `start`) || w.isSelectable(a))) {
      let n = cn(e.doc, r.before(), r.after(), y.empty);
      if (n && n.slice.size < n.to - n.from) {
        if (t) {
          let r = e.tr.step(n);
          (r.setSelection(Ds(a, `start`) ? S.findFrom(r.doc.resolve(r.mapping.map(i.pos)), 1) : w.create(r.doc, r.mapping.map(i.pos))), t(r.scrollIntoView()));
        }
        return !0;
      }
    }
    return a.isAtom && i.depth == r.depth - 1 ? (t && t(e.tr.delete(i.pos, i.pos + a.nodeSize).scrollIntoView()), !0) : !1;
  },
  Ms = (e, t, n) => {
    let { $head: r, empty: i } = e.selection,
      a = r;
    if (!i) return !1;
    if (r.parent.isTextblock) {
      if (n ? !n.endOfTextblock(`forward`, e) : r.parentOffset < r.parent.content.size) return !1;
      a = Ns(r);
    }
    let o = a && a.nodeAfter;
    return !o || !w.isSelectable(o) ? !1 : (t && t(e.tr.setSelection(w.create(e.doc, a.pos)).scrollIntoView()), !0);
  };
function Ns(e) {
  if (!e.parent.type.spec.isolating)
    for (let t = e.depth - 1; t >= 0; t--) {
      let n = e.node(t);
      if (e.index(t) + 1 < n.childCount) return e.doc.resolve(e.after(t + 1));
      if (n.type.spec.isolating) break;
    }
  return null;
}
var Ps = (e, t) => {
  let { $head: n, $anchor: r } = e.selection;
  return !n.parent.type.spec.code || !n.sameParent(r)
    ? !1
    : (t &&
        t(
          e.tr
            .insertText(
              `
`,
            )
            .scrollIntoView(),
        ),
      !0);
};
function Fs(e) {
  for (let t = 0; t < e.edgeCount; t++) {
    let { type: n } = e.edge(t);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
var Is = (e, t) => {
    let { $head: n, $anchor: r } = e.selection;
    if (!n.parent.type.spec.code || !n.sameParent(r)) return !1;
    let i = n.node(-1),
      a = n.indexAfter(-1),
      o = Fs(i.contentMatchAt(a));
    if (!o || !i.canReplaceWith(a, a, o)) return !1;
    if (t) {
      let r = n.after(),
        i = e.tr.replaceWith(r, r, o.createAndFill());
      (i.setSelection(S.near(i.doc.resolve(r), 1)), t(i.scrollIntoView()));
    }
    return !0;
  },
  Ls = (e, t) => {
    let n = e.selection,
      { $from: r, $to: i } = n;
    if (n instanceof Pn || r.parent.inlineContent || i.parent.inlineContent) return !1;
    let a = Fs(i.parent.contentMatchAt(i.indexAfter()));
    if (!a || !a.isTextblock) return !1;
    if (t) {
      let n = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos,
        o = e.tr.insert(n, a.createAndFill());
      (o.setSelection(C.create(o.doc, n + 1)), t(o.scrollIntoView()));
    }
    return !0;
  },
  Rs = (e, t) => {
    let { $cursor: n } = e.selection;
    if (!n || n.parent.content.size) return !1;
    if (n.depth > 1 && n.after() != n.end(-1)) {
      let r = n.before();
      if ($t(e.doc, r)) return (t && t(e.tr.split(r).scrollIntoView()), !0);
    }
    let r = n.blockRange(),
      i = r && Vt(r);
    return i != null && (t && t(e.tr.lift(r, i).scrollIntoView()), !0);
  };
function zs(e) {
  return (t, n) => {
    if (t.selection instanceof w && t.selection.node.isBlock) {
      let { $from: e } = t.selection;
      return !e.parentOffset || !$t(t.doc, e.pos) ? !1 : (n && n(t.tr.split(e.pos).scrollIntoView()), !0);
    }
    if (!t.selection.$from.depth) return !1;
    let r = t.tr;
    !t.selection.empty && (t.selection instanceof C || t.selection instanceof Pn) && r.deleteSelection();
    let { $from: i } = r.selection,
      a = r.steps.length,
      o = [],
      s,
      c,
      l = !1,
      u = !1;
    for (let t = i.depth; ; t--)
      if (i.node(t).isBlock) {
        ((l = i.end(t) == i.pos + (i.depth - t)), (u = i.start(t) == i.pos - (i.depth - t)), (c = Fs(i.node(t - 1).contentMatchAt(i.indexAfter(t - 1)))));
        let n = e && e(i.parent, l, i);
        (o.unshift(n || (l && c ? { type: c } : null)), (s = t));
        break;
      } else {
        if (t == 1) return !1;
        o.unshift(null);
      }
    let d = i.pos,
      f = $t(r.doc, d, o.length, o);
    if (((f ||= ((o[0] = c ? { type: c } : null), $t(r.doc, d, o.length, o))), !f)) return !1;
    if ((r.split(d, o.length, o), !l && u && i.node(s).type != c)) {
      let e = r.mapping.slice(a),
        t = e.map(i.before(s)),
        n = r.doc.resolve(t);
      c && i.node(s - 1).canReplaceWith(n.index(), n.index() + 1, c) && r.setNodeMarkup(e.map(i.before(s)), c);
    }
    return (n && n(r.scrollIntoView()), !0);
  };
}
var Bs = zs(),
  Vs = (e, t) => (t && t(e.tr.setSelection(new Pn(e.doc))), !0);
function Hs(e, t, n) {
  let r = t.nodeBefore,
    i = t.nodeAfter,
    a = t.index();
  return !r || !i || !r.type.compatibleContent(i.type)
    ? !1
    : !r.content.size && t.parent.canReplace(a - 1, a)
      ? (n && n(e.tr.delete(t.pos - r.nodeSize, t.pos).scrollIntoView()), !0)
      : !t.parent.canReplace(a, a + 1) || !(i.isTextblock || tn(e.doc, t.pos))
        ? !1
        : (n && n(e.tr.join(t.pos).scrollIntoView()), !0);
}
function Us(e, t, n, r) {
  let i = t.nodeBefore,
    a = t.nodeAfter,
    o,
    s,
    c = i.type.spec.isolating || a.type.spec.isolating;
  if (!c && Hs(e, t, n)) return !0;
  let l = !c && t.parent.canReplace(t.index(), t.index() + 1);
  if (l && (o = (s = i.contentMatchAt(i.childCount)).findWrapping(a.type)) && s.matchType(o[0] || a.type).validEnd) {
    if (n) {
      let r = t.pos + a.nodeSize,
        s = p.empty;
      for (let e = o.length - 1; e >= 0; e--) s = p.from(o[e].create(null, s));
      s = p.from(i.copy(s));
      let c = e.tr.step(new Ft(t.pos - 1, r, t.pos, r, new y(s, 1, 0), o.length, !0)),
        l = c.doc.resolve(r + 2 * o.length);
      (l.nodeAfter && l.nodeAfter.type == i.type && tn(c.doc, l.pos) && c.join(l.pos), n(c.scrollIntoView()));
    }
    return !0;
  }
  let u = a.type.spec.isolating || (r > 0 && c) ? null : S.findFrom(t, 1),
    d = u && u.$from.blockRange(u.$to),
    f = d && Vt(d);
  if (f != null && f >= t.depth) return (n && n(e.tr.lift(d, f).scrollIntoView()), !0);
  if (l && Ds(a, `start`, !0) && Ds(i, `end`)) {
    let r = i,
      o = [];
    for (; o.push(r), !r.isTextblock;) r = r.lastChild;
    let s = a,
      c = 1;
    for (; !s.isTextblock; s = s.firstChild) c++;
    if (r.canReplace(r.childCount, r.childCount, s.content)) {
      if (n) {
        let r = p.empty;
        for (let e = o.length - 1; e >= 0; e--) r = p.from(o[e].copy(r));
        n(e.tr.step(new Ft(t.pos - o.length, t.pos + a.nodeSize, t.pos + c, t.pos + a.nodeSize - c, new y(r, o.length, 0), 0, !0)).scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Ws(e) {
  return function (t, n) {
    let r = t.selection,
      i = e < 0 ? r.$from : r.$to,
      a = i.depth;
    for (; i.node(a).isInline;) {
      if (!a) return !1;
      a--;
    }
    return i.node(a).isTextblock ? (n && n(t.tr.setSelection(C.create(t.doc, e < 0 ? i.start(a) : i.end(a)))), !0) : !1;
  };
}
var Gs = Ws(-1),
  Ks = Ws(1);
function qs(e, t = null) {
  return function (n, r) {
    let { $from: i, $to: a } = n.selection,
      o = i.blockRange(a),
      s = o && Ut(o, e, t);
    return s ? (r && r(n.tr.wrap(o, s).scrollIntoView()), !0) : !1;
  };
}
function Js(e, t = null) {
  return function (n, r) {
    let i = !1;
    for (let r = 0; r < n.selection.ranges.length && !i; r++) {
      let {
        $from: { pos: a },
        $to: { pos: o },
      } = n.selection.ranges[r];
      n.doc.nodesBetween(a, o, (r, a) => {
        if (i) return !1;
        if (r.isTextblock && !r.hasMarkup(e, t)) {
          if (r.type == e) i = !0;
          else {
            let t = n.doc.resolve(a),
              r = t.index();
            i = t.parent.canReplaceWith(r, r + 1, e);
          }
        }
      });
    }
    if (!i) return !1;
    if (r) {
      let i = n.tr;
      for (let r = 0; r < n.selection.ranges.length; r++) {
        let {
          $from: { pos: a },
          $to: { pos: o },
        } = n.selection.ranges[r];
        i.setBlockType(a, o, e, t);
      }
      r(i.scrollIntoView());
    }
    return !0;
  };
}
function Ys(e, t, n, r) {
  for (let i = 0; i < t.length; i++) {
    let { $from: a, $to: o } = t[i],
      s = a.depth == 0 && e.inlineContent && e.type.allowsMarkType(n);
    if (
      (e.nodesBetween(a.pos, o.pos, (e, t) => {
        if (s || (!r && e.isAtom && e.isInline && t >= a.pos && t + e.nodeSize <= o.pos)) return !1;
        s = e.inlineContent && e.type.allowsMarkType(n);
      }),
      s)
    )
      return !0;
  }
  return !1;
}
function Xs(e) {
  let t = [];
  for (let n = 0; n < e.length; n++) {
    let { $from: r, $to: i } = e[n];
    (r.doc.nodesBetween(r.pos, i.pos, (e, n) => {
      if (e.isAtom && e.content.size && e.isInline && n >= r.pos && n + e.nodeSize <= i.pos)
        return (n + 1 > r.pos && t.push(new kn(r, r.doc.resolve(n + 1))), (r = r.doc.resolve(n + 1 + e.content.size)), !1);
    }),
      r.pos < i.pos && t.push(new kn(r, i)));
  }
  return t;
}
function Zs(e, t = null, n) {
  let r = (n && n.removeWhenPresent) !== !1,
    i = (n && n.enterInlineAtoms) !== !1,
    a = !(n && n.includeWhitespace);
  return function (n, o) {
    let { empty: s, $cursor: c, ranges: l } = n.selection;
    if ((s && !c) || !Ys(n.doc, l, e, i)) return !1;
    if (o) {
      if (c) e.isInSet(n.storedMarks || c.marks()) ? o(n.tr.removeStoredMark(e)) : o(n.tr.addStoredMark(e.create(t)));
      else {
        let s,
          c = n.tr;
        (i || (l = Xs(l)),
          (s = r
            ? !l.some((t) => n.doc.rangeHasMark(t.$from.pos, t.$to.pos, e))
            : !l.every((t) => {
                let n = !1;
                return (
                  c.doc.nodesBetween(t.$from.pos, t.$to.pos, (r, i, a) => {
                    if (n) return !1;
                    n =
                      !e.isInSet(r.marks) &&
                      !!a &&
                      a.type.allowsMarkType(e) &&
                      !(r.isText && /^\s*$/.test(r.textBetween(Math.max(0, t.$from.pos - i), Math.min(r.nodeSize, t.$to.pos - i))));
                  }),
                  !n
                );
              })));
        for (let n = 0; n < l.length; n++) {
          let { $from: r, $to: i } = l[n];
          if (!s) c.removeMark(r.pos, i.pos, e);
          else {
            let n = r.pos,
              o = i.pos,
              s = r.nodeAfter,
              l = i.nodeBefore,
              u = a && s && s.isText ? /^\s*/.exec(s.text)[0].length : 0,
              d = a && l && l.isText ? /\s*$/.exec(l.text)[0].length : 0;
            (n + u < o && ((n += u), (o -= d)), c.addMark(n, o, e.create(t)));
          }
        }
        o(c.scrollIntoView());
      }
    }
    return !0;
  };
}
function Qs(...e) {
  return function (t, n, r) {
    for (let i = 0; i < e.length; i++) if (e[i](t, n, r)) return !0;
    return !1;
  };
}
var $s = Qs(ws, Es, Os),
  ec = Qs(ws, js, Ms),
  tc = { Enter: Qs(Ps, Ls, Rs, Bs), "Mod-Enter": Is, Backspace: $s, "Mod-Backspace": $s, "Shift-Backspace": $s, Delete: ec, "Mod-Delete": ec, "Mod-a": Vs },
  nc = {
    "Ctrl-h": tc.Backspace,
    "Alt-Backspace": tc[`Mod-Backspace`],
    "Ctrl-d": tc.Delete,
    "Ctrl-Alt-Backspace": tc[`Mod-Delete`],
    "Alt-Delete": tc[`Mod-Delete`],
    "Alt-d": tc[`Mod-Delete`],
    "Ctrl-a": Gs,
    "Ctrl-e": Ks,
  };
for (let e in tc) nc[e] = tc[e];
var rc = (typeof navigator < `u` ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < `u` && os.platform && os.platform() == `darwin`) ? nc : tc;
function ic(e, t = null) {
  return function (n, r) {
    let { $from: i, $to: a } = n.selection,
      o = i.blockRange(a);
    if (!o) return !1;
    let s = r ? n.tr : null;
    return ac(s, o, e, t) ? (r && r(s.scrollIntoView()), !0) : !1;
  };
}
function ac(e, t, n, r = null) {
  let i = !1,
    a = t,
    o = t.$from.doc;
  if (t.depth >= 2 && t.$from.node(t.depth - 1).type.compatibleContent(n) && t.startIndex == 0) {
    if (t.$from.index(t.depth - 1) == 0) return !1;
    let e = o.resolve(t.start - 2);
    ((a = new ge(e, e, t.depth)), t.endIndex < t.parent.childCount && (t = new ge(t.$from, o.resolve(t.$to.end(t.depth)), t.depth)), (i = !0));
  }
  let s = Ut(a, n, r, t);
  return s ? (e && oc(e, t, s, i, n), !0) : !1;
}
function oc(e, t, n, r, i) {
  let a = p.empty;
  for (let e = n.length - 1; e >= 0; e--) a = p.from(n[e].type.create(n[e].attrs, a));
  e.step(new Ft(t.start - (r ? 2 : 0), t.end, t.start, t.end, new y(a, 0, 0), n.length, !0));
  let o = 0;
  for (let e = 0; e < n.length; e++) n[e].type == i && (o = e + 1);
  let s = n.length - o,
    c = t.start + n.length - (r ? 2 : 0),
    l = t.parent;
  for (let n = t.startIndex, r = t.endIndex, i = !0; n < r; n++, i = !1) (!i && $t(e.doc, c, s) && (e.split(c, s), (c += 2 * s)), (c += l.child(n).nodeSize));
  return e;
}
function sc(e, t) {
  return function (n, r) {
    let { $from: i, $to: a, node: o } = n.selection;
    if ((o && o.isBlock) || i.depth < 2 || !i.sameParent(a)) return !1;
    let s = i.node(-1);
    if (s.type != e) return !1;
    if (i.parent.content.size == 0 && i.node(-1).childCount == i.indexAfter(-1)) {
      if (i.depth == 3 || i.node(-3).type != e || i.index(-2) != i.node(-2).childCount - 1) return !1;
      if (r) {
        let t = p.empty,
          a = i.index(-1) ? 1 : i.index(-2) ? 2 : 3;
        for (let e = i.depth - a; e >= i.depth - 3; e--) t = p.from(i.node(e).copy(t));
        let o = i.indexAfter(-1) < i.node(-2).childCount ? 1 : i.indexAfter(-2) < i.node(-3).childCount ? 2 : 3;
        t = t.append(p.from(e.createAndFill()));
        let s = i.before(i.depth - (a - 1)),
          c = n.tr.replace(s, i.after(-o), new y(t, 4 - a, 0)),
          l = -1;
        (c.doc.nodesBetween(s, c.doc.content.size, (e, t) => {
          if (l > -1) return !1;
          e.isTextblock && e.content.size == 0 && (l = t + 1);
        }),
          l > -1 && c.setSelection(S.near(c.doc.resolve(l))),
          r(c.scrollIntoView()));
      }
      return !0;
    }
    let c = a.pos == i.end() ? s.contentMatchAt(0).defaultType : null,
      l = n.tr.delete(i.pos, a.pos),
      u = c ? [t ? { type: e, attrs: t } : null, { type: c }] : void 0;
    return $t(l.doc, i.pos, 2, u) ? (r && r(l.split(i.pos, 2, u).scrollIntoView()), !0) : !1;
  };
}
function cc(e) {
  return function (t, n) {
    let { $from: r, $to: i } = t.selection,
      a = r.blockRange(i, (t) => t.childCount > 0 && t.firstChild.type == e);
    return a ? (n ? (r.node(a.depth - 1).type == e ? lc(t, n, e, a) : uc(t, n, a)) : !0) : !1;
  };
}
function lc(e, t, n, r) {
  let i = e.tr,
    a = r.end,
    o = r.$to.end(r.depth);
  a < o &&
    (i.step(new Ft(a - 1, o, a, o, new y(p.from(n.create(null, r.parent.copy())), 1, 0), 1, !0)), (r = new ge(i.doc.resolve(r.$from.pos), i.doc.resolve(o), r.depth)));
  let s = Vt(r);
  if (s == null) return !1;
  i.lift(r, s);
  let c = i.doc.resolve(i.mapping.map(a, -1) - 1);
  return (tn(i.doc, c.pos) && c.nodeBefore.type == c.nodeAfter.type && i.join(c.pos), t(i.scrollIntoView()), !0);
}
function uc(e, t, n) {
  let r = e.tr,
    i = n.parent;
  for (let e = n.end, t = n.endIndex - 1, a = n.startIndex; t > a; t--) ((e -= i.child(t).nodeSize), r.delete(e - 1, e + 1));
  let a = r.doc.resolve(n.start),
    o = a.nodeAfter;
  if (r.mapping.map(n.end) != n.start + a.nodeAfter.nodeSize) return !1;
  let s = n.startIndex == 0,
    c = n.endIndex == i.childCount,
    l = a.node(-1),
    u = a.index(-1);
  if (!l.canReplace(u + +!s, u + 1, o.content.append(c ? p.empty : p.from(i)))) return !1;
  let d = a.pos,
    f = d + o.nodeSize;
  return (
    r.step(new Ft(d - +!!s, f + +!!c, d + 1, f - 1, new y((s ? p.empty : p.from(i.copy(p.empty))).append(c ? p.empty : p.from(i.copy(p.empty))), +!s, +!c), +!s)),
    t(r.scrollIntoView()),
    !0
  );
}
function dc(e) {
  return function (t, n) {
    let { $from: r, $to: i } = t.selection,
      a = r.blockRange(i, (t) => t.childCount > 0 && t.firstChild.type == e);
    if (!a) return !1;
    let o = a.startIndex;
    if (o == 0) return !1;
    let s = a.parent,
      c = s.child(o - 1);
    if (c.type != e) return !1;
    if (n) {
      let r = c.lastChild && c.lastChild.type == s.type,
        i = p.from(r ? e.create() : null),
        o = new y(p.from(e.create(null, p.from(s.type.create(null, i)))), r ? 3 : 1, 0),
        l = a.start,
        u = a.end;
      n(t.tr.step(new Ft(l - (r ? 3 : 1), u, l, u, o, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
var fc = () => Math.random().toString(36).slice(2, 10),
  pc = {
    em: { parseDOM: [{ tag: `i` }, { tag: `em` }, { style: `font-style=italic` }], toDOM: () => [`em`, 0] },
    strong: {
      parseDOM: [
        { tag: `strong` },
        { tag: `b`, getAttrs: (e) => e.style.fontWeight !== `normal` && null },
        { style: `font-weight`, getAttrs: (e) => /^(bold(er)?|[6-9]\d\d)$/.test(e) && null },
      ],
      toDOM: () => [`strong`, 0],
    },
    underline: { parseDOM: [{ tag: `u` }, { style: `text-decoration=underline` }], toDOM: () => [`u`, 0] },
    link: {
      attrs: { href: {} },
      inclusive: !1,
      parseDOM: [{ tag: `a[href]`, getAttrs: (e) => ({ href: e.getAttribute(`href`) }) }],
      toDOM: (e) => [`a`, { href: e.attrs.href, rel: `noopener`, target: `_blank` }, 0],
    },
    comment: {
      attrs: { id: {} },
      inclusive: !1,
      excludes: ``,
      parseDOM: [{ tag: `span.cm[data-c]`, getAttrs: (e) => ({ id: e.getAttribute(`data-c`) }) }],
      toDOM: (e) => [`span`, { class: `cm`, "data-c": e.attrs.id }, 0],
    },
    ins: {
      attrs: { by: { default: `` }, at: { default: `` }, id: { default: `` } },
      inclusive: !1,
      excludes: `del`,
      parseDOM: [{ tag: `ins`, getAttrs: (e) => ({ by: e.getAttribute(`data-by`) || ``, at: e.getAttribute(`data-at`) || ``, id: e.getAttribute(`data-id`) || `` }) }],
      toDOM: (e) => [`ins`, { "data-by": e.attrs.by, "data-at": e.attrs.at, "data-id": e.attrs.id, title: `added by ` + e.attrs.by }, 0],
    },
    del: {
      attrs: { by: { default: `` }, at: { default: `` }, id: { default: `` } },
      inclusive: !1,
      excludes: `ins`,
      parseDOM: [{ tag: `del`, getAttrs: (e) => ({ by: e.getAttribute(`data-by`) || ``, at: e.getAttribute(`data-at`) || ``, id: e.getAttribute(`data-id`) || `` }) }],
      toDOM: (e) => [`del`, { "data-by": e.attrs.by, "data-at": e.attrs.at, "data-id": e.attrs.id, title: `taken away by ` + e.attrs.by }, 0],
    },
  },
  O = new He({
    nodes: {
      doc: { content: `block+` },
      paragraph: { content: `inline*`, group: `block`, parseDOM: [{ tag: `p` }], toDOM: () => [`p`, 0] },
      heading: {
        attrs: { level: { default: 1 }, id: { default: null } },
        content: `inline*`,
        group: `block`,
        defining: !0,
        parseDOM: [1, 2, 3, 4, 5, 6].map((e) => ({ tag: `h` + e, getAttrs: () => ({ level: Math.min(3, e) }) })),
        toDOM: (e) => [`h` + e.attrs.level, { "data-id": e.attrs.id || `` }, 0],
      },
      blockquote: { content: `block+`, group: `block`, defining: !0, parseDOM: [{ tag: `blockquote` }], toDOM: () => [`blockquote`, 0] },
      bullet_list: { content: `list_item+`, group: `block`, parseDOM: [{ tag: `ul` }], toDOM: () => [`ul`, 0] },
      ordered_list: {
        attrs: { order: { default: 1 } },
        content: `list_item+`,
        group: `block`,
        parseDOM: [{ tag: `ol`, getAttrs: (e) => ({ order: e.hasAttribute(`start`) ? +e.getAttribute(`start`) : 1 }) }],
        toDOM: (e) => (e.attrs.order === 1 ? [`ol`, 0] : [`ol`, { start: e.attrs.order }, 0]),
      },
      list_item: { content: `paragraph block*`, defining: !0, parseDOM: [{ tag: `li` }], toDOM: () => [`li`, 0] },
      kicker: { content: `inline*`, group: `block`, defining: !0, parseDOM: [{ tag: `p.kicker` }], toDOM: () => [`p`, { class: `kicker` }, 0] },
      standfirst: { content: `inline*`, group: `block`, defining: !0, parseDOM: [{ tag: `p.standfirst` }], toDOM: () => [`p`, { class: `standfirst` }, 0] },
      byline: { content: `inline*`, group: `block`, defining: !0, parseDOM: [{ tag: `p.byline` }], toDOM: () => [`p`, { class: `byline` }, 0] },
      pullquote: {
        content: `inline*`,
        group: `block`,
        defining: !0,
        parseDOM: [{ tag: `p.pullquote` }, { tag: `aside.pullquote` }],
        toDOM: () => [`p`, { class: `pullquote` }, 0],
      },
      aside: { content: `inline*`, group: `block`, defining: !0, parseDOM: [{ tag: `p.aside` }], toDOM: () => [`p`, { class: `aside` }, 0] },
      horizontal_rule: { group: `block`, parseDOM: [{ tag: `hr` }], toDOM: () => [`hr`] },
      scene_break: { group: `block`, atom: !0, selectable: !0, parseDOM: [{ tag: `div.sbreak` }], toDOM: () => [`div`, { class: `sbreak` }, `* * *`] },
      figure: {
        group: `block`,
        content: `inline*`,
        defining: !0,
        isolating: !0,
        attrs: {
          path: { default: `` },
          orig: { default: `` },
          ratio: { default: `3:2` },
          algo: { default: `atkinson` },
          contrast: { default: 10 },
          src: { default: `` },
        },
        parseDOM: [
          {
            tag: `figure`,
            contentElement: `figcaption`,
            getAttrs: (e) => {
              let t = e.querySelector(`img`);
              return {
                path: e.getAttribute(`data-path`) || ``,
                ratio: e.getAttribute(`data-ratio`) || `3:2`,
                algo: e.getAttribute(`data-algo`) || `atkinson`,
                src: (t && !e.getAttribute(`data-path`) && t.getAttribute(`src`)) || ``,
              };
            },
          },
        ],
        toDOM: (e) => [`figure`, { "data-path": e.attrs.path, "data-ratio": e.attrs.ratio, "data-algo": e.attrs.algo }, [`div`, { class: `ph` }], [`figcaption`, 0]],
      },
      text: { group: `inline` },
      hard_break: { inline: !0, group: `inline`, selectable: !1, parseDOM: [{ tag: `br` }], toDOM: () => [`br`] },
    },
    marks: pc,
  }),
  mc = [`action`, `scene`, `character`, `paren`, `dialogue`, `transition`, `shot`, `general`],
  hc = {
    scene: `scene heading`,
    action: `action`,
    character: `character`,
    paren: `parenthetical`,
    dialogue: `dialogue`,
    transition: `transition`,
    shot: `shot`,
    general: `general`,
  },
  gc = (e) => ({
    content: `inline*`,
    group: `block`,
    defining: !0,
    attrs: e === `scene` ? { id: { default: null } } : {},
    marks: `em strong underline comment ins del`,
    parseDOM: [{ tag: `p.sp-` + e, getAttrs: (t) => (e === `scene` ? { id: t.getAttribute(`data-id`) || null } : null) }],
    toDOM: (t) => [`p`, e === `scene` ? { class: `sp-` + e, "data-id": t.attrs.id || `` } : { class: `sp-` + e }, 0],
  }),
  _c = { doc: { content: `block+` } };
(mc.forEach((e) => {
  _c[e] = gc(e);
}),
  (_c.text = { group: `inline` }),
  (_c.hard_break = { inline: !0, group: `inline`, selectable: !1, parseDOM: [{ tag: `br` }], toDOM: () => [`br`] }));
var k = new He({ nodes: _c, marks: { em: pc.em, strong: pc.strong, underline: pc.underline, comment: pc.comment, ins: pc.ins, del: pc.del } }),
  vc = (e) => (e === `screenplay` ? k : O),
  yc = {
    paragraph: `text`,
    heading1: `title`,
    heading2: `subheading`,
    heading3: `small heading`,
    kicker: `kicker`,
    standfirst: `standfirst`,
    byline: `byline`,
    pullquote: `pull quote`,
    aside: `aside`,
    blockquote: `quotation`,
    list_item: `list`,
    figure: `caption`,
    scene_break: `scene break`,
    horizontal_rule: `divider`,
  };
function bc(e) {
  let t = vc(e);
  return e === `screenplay` ? t.node(`doc`, null, [t.node(`scene`, { id: fc() }), t.node(`action`)]).toJSON() : t.node(`doc`, null, [t.node(`paragraph`)]).toJSON();
}
function xc(e, t = !1) {
  let n = ``;
  return (
    e.descendants(
      (e) => (
        e.isText
          ? (t || !e.marks.some((e) => e.type.name === `del`)) && (n += e.text)
          : e.isBlock &&
            n &&
            !n.endsWith(`
`) &&
            (n += `
`),
        !0
      ),
    ),
    n
  );
}
function Sc(e) {
  let t = String(e).match(/[\p{L}\p{N}][\p{L}\p{N}'’\-]*/gu);
  return t ? t.length : 0;
}
for (
  var Cc = {
      8: `Backspace`,
      9: `Tab`,
      10: `Enter`,
      12: `NumLock`,
      13: `Enter`,
      16: `Shift`,
      17: `Control`,
      18: `Alt`,
      20: `CapsLock`,
      27: `Escape`,
      32: ` `,
      33: `PageUp`,
      34: `PageDown`,
      35: `End`,
      36: `Home`,
      37: `ArrowLeft`,
      38: `ArrowUp`,
      39: `ArrowRight`,
      40: `ArrowDown`,
      44: `PrintScreen`,
      45: `Insert`,
      46: `Delete`,
      59: `;`,
      61: `=`,
      91: `Meta`,
      92: `Meta`,
      106: `*`,
      107: `+`,
      108: `,`,
      109: `-`,
      110: `.`,
      111: `/`,
      144: `NumLock`,
      145: `ScrollLock`,
      160: `Shift`,
      161: `Shift`,
      162: `Control`,
      163: `Control`,
      164: `Alt`,
      165: `Alt`,
      173: `-`,
      186: `;`,
      187: `=`,
      188: `,`,
      189: `-`,
      190: `.`,
      191: `/`,
      192: "`",
      219: `[`,
      220: `\\`,
      221: `]`,
      222: `'`,
    },
    wc = {
      48: `)`,
      49: `!`,
      50: `@`,
      51: `#`,
      52: `$`,
      53: `%`,
      54: `^`,
      55: `&`,
      56: `*`,
      57: `(`,
      59: `:`,
      61: `+`,
      173: `_`,
      186: `:`,
      187: `+`,
      188: `<`,
      189: `_`,
      190: `>`,
      191: `?`,
      192: `~`,
      219: `{`,
      220: `|`,
      221: `}`,
      222: `"`,
    },
    Tc = typeof navigator < `u` && /Mac/.test(navigator.platform),
    Ec = typeof navigator < `u` && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent),
    Dc = 0;
  Dc < 10;
  Dc++
)
  Cc[48 + Dc] = Cc[96 + Dc] = String(Dc);
for (var Dc = 1; Dc <= 24; Dc++) Cc[Dc + 111] = `F` + Dc;
for (var Dc = 65; Dc <= 90; Dc++) ((Cc[Dc] = String.fromCharCode(Dc + 32)), (wc[Dc] = String.fromCharCode(Dc)));
for (var Oc in Cc) wc.hasOwnProperty(Oc) || (wc[Oc] = Cc[Oc]);
function kc(e) {
  var t =
    (!((Tc && e.metaKey && e.shiftKey && !e.ctrlKey && !e.altKey) || (Ec && e.shiftKey && e.key && e.key.length == 1) || e.key == `Unidentified`) && e.key) ||
    (e.shiftKey ? wc : Cc)[e.keyCode] ||
    e.key ||
    `Unidentified`;
  return (
    t == `Esc` && (t = `Escape`),
    t == `Del` && (t = `Delete`),
    t == `Left` && (t = `ArrowLeft`),
    t == `Up` && (t = `ArrowUp`),
    t == `Right` && (t = `ArrowRight`),
    t == `Down` && (t = `ArrowDown`),
    t
  );
}
var Ac = typeof navigator < `u` && /Mac|iP(hone|[oa]d)/.test(navigator.platform),
  jc = typeof navigator < `u` && /Win/.test(navigator.platform);
function Mc(e) {
  let t = e.split(/-(?!$)/),
    n = t[t.length - 1];
  n == `Space` && (n = ` `);
  let r, i, a, o;
  for (let e = 0; e < t.length - 1; e++) {
    let n = t[e];
    if (/^(cmd|meta|m)$/i.test(n)) o = !0;
    else if (/^a(lt)?$/i.test(n)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(n)) i = !0;
    else if (/^s(hift)?$/i.test(n)) a = !0;
    else if (/^mod$/i.test(n)) Ac ? (o = !0) : (i = !0);
    else throw Error(`Unrecognized modifier name: ` + n);
  }
  return (r && (n = `Alt-` + n), i && (n = `Ctrl-` + n), o && (n = `Meta-` + n), a && (n = `Shift-` + n), n);
}
function Nc(e) {
  let t = Object.create(null);
  for (let n in e) t[Mc(n)] = e[n];
  return t;
}
function Pc(e, t, n = !0) {
  return (t.altKey && (e = `Alt-` + e), t.ctrlKey && (e = `Ctrl-` + e), t.metaKey && (e = `Meta-` + e), n && t.shiftKey && (e = `Shift-` + e), e);
}
function Fc(e) {
  return new Jn({ props: { handleKeyDown: Ic(e) } });
}
function Ic(e) {
  let t = Nc(e);
  return function (e, n) {
    let r = kc(n),
      i,
      a = t[Pc(r, n)];
    if (a && a(e.state, e.dispatch, e)) return !0;
    if (r.length == 1 && r != ` `) {
      if (n.shiftKey) {
        let i = t[Pc(r, n, !1)];
        if (i && i(e.state, e.dispatch, e)) return !0;
      }
      if ((n.altKey || n.metaKey || n.ctrlKey) && !(jc && n.ctrlKey && n.altKey) && (i = Cc[n.keyCode]) && i != r) {
        let r = t[Pc(i, n)];
        if (r && r(e.state, e.dispatch, e)) return !0;
      }
    }
    return !1;
  };
}
var Lc = 200,
  A = function () {};
((A.prototype.append = function (e) {
  return e.length
    ? ((e = A.from(e)), (!this.length && e) || (e.length < Lc && this.leafAppend(e)) || (this.length < Lc && e.leafPrepend(this)) || this.appendInner(e))
    : this;
}),
  (A.prototype.prepend = function (e) {
    return e.length ? A.from(e).append(this) : this;
  }),
  (A.prototype.appendInner = function (e) {
    return new zc(this, e);
  }),
  (A.prototype.slice = function (e, t) {
    return (e === void 0 && (e = 0), t === void 0 && (t = this.length), e >= t ? A.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, t)));
  }),
  (A.prototype.get = function (e) {
    if (!(e < 0 || e >= this.length)) return this.getInner(e);
  }),
  (A.prototype.forEach = function (e, t, n) {
    (t === void 0 && (t = 0), n === void 0 && (n = this.length), t <= n ? this.forEachInner(e, t, n, 0) : this.forEachInvertedInner(e, t, n, 0));
  }),
  (A.prototype.map = function (e, t, n) {
    (t === void 0 && (t = 0), n === void 0 && (n = this.length));
    var r = [];
    return (
      this.forEach(
        function (t, n) {
          return r.push(e(t, n));
        },
        t,
        n,
      ),
      r
    );
  }),
  (A.from = function (e) {
    return e instanceof A ? e : e && e.length ? new Rc(e) : A.empty;
  }));
var Rc = (function (e) {
  function t(t) {
    (e.call(this), (this.values = t));
  }
  (e && (t.__proto__ = e), (t.prototype = Object.create(e && e.prototype)), (t.prototype.constructor = t));
  var n = { length: { configurable: !0 }, depth: { configurable: !0 } };
  return (
    (t.prototype.flatten = function () {
      return this.values;
    }),
    (t.prototype.sliceInner = function (e, n) {
      return e == 0 && n == this.length ? this : new t(this.values.slice(e, n));
    }),
    (t.prototype.getInner = function (e) {
      return this.values[e];
    }),
    (t.prototype.forEachInner = function (e, t, n, r) {
      for (var i = t; i < n; i++) if (e(this.values[i], r + i) === !1) return !1;
    }),
    (t.prototype.forEachInvertedInner = function (e, t, n, r) {
      for (var i = t - 1; i >= n; i--) if (e(this.values[i], r + i) === !1) return !1;
    }),
    (t.prototype.leafAppend = function (e) {
      if (this.length + e.length <= Lc) return new t(this.values.concat(e.flatten()));
    }),
    (t.prototype.leafPrepend = function (e) {
      if (this.length + e.length <= Lc) return new t(e.flatten().concat(this.values));
    }),
    (n.length.get = function () {
      return this.values.length;
    }),
    (n.depth.get = function () {
      return 0;
    }),
    Object.defineProperties(t.prototype, n),
    t
  );
})(A);
A.empty = new Rc([]);
var zc = (function (e) {
    function t(t, n) {
      (e.call(this), (this.left = t), (this.right = n), (this.length = t.length + n.length), (this.depth = Math.max(t.depth, n.depth) + 1));
    }
    return (
      e && (t.__proto__ = e),
      (t.prototype = Object.create(e && e.prototype)),
      (t.prototype.constructor = t),
      (t.prototype.flatten = function () {
        return this.left.flatten().concat(this.right.flatten());
      }),
      (t.prototype.getInner = function (e) {
        return e < this.left.length ? this.left.get(e) : this.right.get(e - this.left.length);
      }),
      (t.prototype.forEachInner = function (e, t, n, r) {
        var i = this.left.length;
        if (
          (t < i && this.left.forEachInner(e, t, Math.min(n, i), r) === !1) ||
          (n > i && this.right.forEachInner(e, Math.max(t - i, 0), Math.min(this.length, n) - i, r + i) === !1)
        )
          return !1;
      }),
      (t.prototype.forEachInvertedInner = function (e, t, n, r) {
        var i = this.left.length;
        if (
          (t > i && this.right.forEachInvertedInner(e, t - i, Math.max(n, i) - i, r + i) === !1) ||
          (n < i && this.left.forEachInvertedInner(e, Math.min(t, i), n, r) === !1)
        )
          return !1;
      }),
      (t.prototype.sliceInner = function (e, t) {
        if (e == 0 && t == this.length) return this;
        var n = this.left.length;
        return t <= n ? this.left.slice(e, t) : e >= n ? this.right.slice(e - n, t - n) : this.left.slice(e, n).append(this.right.slice(0, t - n));
      }),
      (t.prototype.leafAppend = function (e) {
        var n = this.right.leafAppend(e);
        if (n) return new t(this.left, n);
      }),
      (t.prototype.leafPrepend = function (e) {
        var n = this.left.leafPrepend(e);
        if (n) return new t(n, this.right);
      }),
      (t.prototype.appendInner = function (e) {
        return this.left.depth >= Math.max(this.right.depth, e.depth) + 1 ? new t(this.left, new t(this.right, e)) : new t(this, e);
      }),
      t
    );
  })(A),
  Bc = 500,
  Vc = class e {
    constructor(e, t) {
      ((this.items = e), (this.eventCount = t));
    }
    popEvent(t, n) {
      if (this.eventCount == 0) return null;
      let r = this.items.length;
      for (; ; r--)
        if (this.items.get(r - 1).selection) {
          --r;
          break;
        }
      let i, a;
      n && ((i = this.remapping(r, this.items.length)), (a = i.maps.length));
      let o = t.tr,
        s,
        c,
        l = [],
        u = [];
      return (
        this.items.forEach(
          (t, n) => {
            if (!t.step) (i || ((i = this.remapping(r, n + 1)), (a = i.maps.length)), a--, u.push(t));
            else {
              if (i) {
                u.push(new Uc(t.map));
                let e = t.step.map(i.slice(a)),
                  n;
                (e && o.maybeStep(e).doc && ((n = o.mapping.maps[o.mapping.maps.length - 1]), l.push(new Uc(n, void 0, void 0, l.length + u.length))),
                  a--,
                  n && i.appendMap(n, a));
              } else o.maybeStep(t.step);
              if (t.selection)
                return ((s = i ? t.selection.map(i.slice(a)) : t.selection), (c = new e(this.items.slice(0, r).append(u.reverse().concat(l)), this.eventCount - 1)), !1);
            }
          },
          this.items.length,
          0,
        ),
        { remaining: c, transform: o, selection: s }
      );
    }
    addTransform(t, n, r, i) {
      let a = [],
        o = this.eventCount,
        s = this.items,
        c = !i && s.length ? s.get(s.length - 1) : null;
      for (let e = 0; e < t.steps.length; e++) {
        let r = t.steps[e].invert(t.docs[e]),
          l = new Uc(t.mapping.maps[e], r, n),
          u;
        ((u = c && c.merge(l)) && ((l = u), e ? a.pop() : (s = s.slice(0, s.length - 1))), a.push(l), (n &&= (o++, void 0)), i || (c = l));
      }
      let l = o - r.depth;
      return (l > Gc && ((s = Hc(s, l)), (o -= l)), new e(s.append(a), o));
    }
    remapping(e, t) {
      let n = new wt();
      return (
        this.items.forEach(
          (t, r) => {
            let i = t.mirrorOffset != null && r - t.mirrorOffset >= e ? n.maps.length - t.mirrorOffset : void 0;
            n.appendMap(t.map, i);
          },
          e,
          t,
        ),
        n
      );
    }
    addMaps(t) {
      return this.eventCount == 0 ? this : new e(this.items.append(t.map((e) => new Uc(e))), this.eventCount);
    }
    rebased(t, n) {
      if (!this.eventCount) return this;
      n = Math.min(this.items.length, n);
      let r = [],
        i = this.items.length - n,
        a = t.mapping,
        o = t.steps.length,
        s = this.eventCount;
      this.items.forEach((e) => {
        e.selection && s--;
      }, i);
      let c = n;
      this.items.forEach((e) => {
        let n = a.getMirror(--c);
        if (n == null) return;
        o = Math.min(o, n);
        let i = a.maps[n];
        if (e.step) {
          let o = t.steps[n].invert(t.docs[n]),
            l = e.selection && e.selection.map(a.slice(c + 1, n));
          (l && s++, r.push(new Uc(i, o, l)));
        } else r.push(new Uc(i));
      }, i);
      let l = [];
      for (let e = n; e < o; e++) l.push(new Uc(a.maps[e]));
      let u = this.items.slice(0, i).append(l).append(r),
        d = new e(u, s);
      return (d.emptyItemCount() > Bc && (d = d.compress(this.items.length - r.length)), d);
    }
    emptyItemCount() {
      let e = 0;
      return (
        this.items.forEach((t) => {
          t.step || e++;
        }),
        e
      );
    }
    compress(t = this.items.length) {
      let n = this.remapping(0, t),
        r = n.maps.length,
        i = [],
        a = 0;
      return (
        this.items.forEach(
          (e, o) => {
            if (o >= t) (i.push(e), e.selection && a++);
            else if (e.step) {
              let t = e.step.map(n.slice(r)),
                o = t && t.getMap();
              if ((r--, o && n.appendMap(o, r), t)) {
                let s = e.selection && e.selection.map(n.slice(r));
                s && a++;
                let c = new Uc(o.invert(), t, s),
                  l,
                  u = i.length - 1;
                (l = i.length && i[u].merge(c)) ? (i[u] = l) : i.push(c);
              }
            } else e.map && r--;
          },
          this.items.length,
          0,
        ),
        new e(A.from(i.reverse()), a)
      );
    }
  };
Vc.empty = new Vc(A.empty, 0);
function Hc(e, t) {
  let n;
  return (
    e.forEach((e, r) => {
      if (e.selection && t-- == 0) return ((n = r), !1);
    }),
    e.slice(n)
  );
}
var Uc = class e {
    constructor(e, t, n, r) {
      ((this.map = e), (this.step = t), (this.selection = n), (this.mirrorOffset = r));
    }
    merge(t) {
      if (this.step && t.step && !t.selection) {
        let n = t.step.merge(this.step);
        if (n) return new e(n.getMap().invert(), n, this.selection);
      }
    }
  },
  Wc = class {
    constructor(e, t, n, r, i) {
      ((this.done = e), (this.undone = t), (this.prevRanges = n), (this.prevTime = r), (this.prevComposition = i));
    }
  },
  Gc = 20;
function Kc(e, t, n, r) {
  let i = n.getMeta(el),
    a;
  if (i) return i.historyState;
  n.getMeta(tl) && (e = new Wc(e.done, e.undone, null, 0, -1));
  let o = n.getMeta(`appendedTransaction`);
  if (n.steps.length == 0) return e;
  if (o && o.getMeta(el))
    return o.getMeta(el).redo
      ? new Wc(e.done.addTransform(n, void 0, r, $c(t)), e.undone, Jc(n.mapping.maps), e.prevTime, e.prevComposition)
      : new Wc(e.done, e.undone.addTransform(n, void 0, r, $c(t)), null, e.prevTime, e.prevComposition);
  if (n.getMeta(`addToHistory`) !== !1 && !(o && o.getMeta(`addToHistory`) === !1)) {
    let i = n.getMeta(`composition`),
      a = e.prevTime == 0 || (!o && e.prevComposition != i && (e.prevTime < (n.time || 0) - r.newGroupDelay || !qc(n, e.prevRanges))),
      s = o ? Yc(e.prevRanges, n.mapping) : Jc(n.mapping.maps);
    return new Wc(e.done.addTransform(n, a ? t.selection.getBookmark() : void 0, r, $c(t)), Vc.empty, s, n.time, i ?? e.prevComposition);
  }
  return (a = n.getMeta(`rebased`))
    ? new Wc(e.done.rebased(n, a), e.undone.rebased(n, a), Yc(e.prevRanges, n.mapping), e.prevTime, e.prevComposition)
    : new Wc(e.done.addMaps(n.mapping.maps), e.undone.addMaps(n.mapping.maps), Yc(e.prevRanges, n.mapping), e.prevTime, e.prevComposition);
}
function qc(e, t) {
  if (!t) return !1;
  if (!e.docChanged) return !0;
  let n = !1;
  return (
    e.mapping.maps[0].forEach((e, r) => {
      for (let i = 0; i < t.length; i += 2) e <= t[i + 1] && r >= t[i] && (n = !0);
    }),
    n
  );
}
function Jc(e) {
  let t = [];
  for (let n = e.length - 1; n >= 0 && t.length == 0; n--) e[n].forEach((e, n, r, i) => t.push(r, i));
  return t;
}
function Yc(e, t) {
  if (!e) return null;
  let n = [];
  for (let r = 0; r < e.length; r += 2) {
    let i = t.map(e[r], 1),
      a = t.map(e[r + 1], -1);
    i <= a && n.push(i, a);
  }
  return n;
}
function Xc(e, t, n) {
  let r = $c(t),
    i = el.get(t).spec.config,
    a = (n ? e.undone : e.done).popEvent(t, r);
  if (!a) return null;
  let o = a.selection.resolve(a.transform.doc),
    s = (n ? e.done : e.undone).addTransform(a.transform, t.selection.getBookmark(), i, r),
    c = new Wc(n ? s : a.remaining, n ? a.remaining : s, null, 0, -1);
  return a.transform.setSelection(o).setMeta(el, { redo: n, historyState: c });
}
var Zc = !1,
  Qc = null;
function $c(e) {
  let t = e.plugins;
  if (Qc != t) {
    ((Zc = !1), (Qc = t));
    for (let e = 0; e < t.length; e++)
      if (t[e].spec.historyPreserveItems) {
        Zc = !0;
        break;
      }
  }
  return Zc;
}
var el = new Zn(`history`),
  tl = new Zn(`closeHistory`);
function nl(e = {}) {
  return (
    (e = { depth: e.depth || 100, newGroupDelay: e.newGroupDelay || 500 }),
    new Jn({
      key: el,
      state: {
        init() {
          return new Wc(Vc.empty, Vc.empty, null, 0, -1);
        },
        apply(t, n, r) {
          return Kc(n, r, t, e);
        },
      },
      config: e,
      props: {
        handleDOMEvents: {
          beforeinput(e, t) {
            let n = t.inputType,
              r = n == `historyUndo` ? il : n == `historyRedo` ? al : null;
            return !r || !e.editable ? !1 : (t.preventDefault(), r(e.state, e.dispatch));
          },
        },
      },
    })
  );
}
function rl(e, t) {
  return (n, r) => {
    let i = el.getState(n);
    if (!i || (e ? i.undone : i.done).eventCount == 0) return !1;
    if (r) {
      let a = Xc(i, n, e);
      a && r(t ? a.scrollIntoView() : a);
    }
    return !0;
  };
}
var il = rl(!1, !0),
  al = rl(!0, !0),
  ol = class {
    constructor(e, t, n = {}) {
      ((this.match = e),
        (this.match = e),
        (this.handler = typeof t == `string` ? sl(t) : t),
        (this.undoable = n.undoable !== !1),
        (this.inCode = n.inCode || !1),
        (this.inCodeMark = n.inCodeMark !== !1));
    }
  };
function sl(e) {
  return function (t, n, r, i) {
    let a = e;
    if (n[1]) {
      let e = n[0].lastIndexOf(n[1]);
      ((a += n[0].slice(e + n[1].length)), (r += e));
      let t = r - i;
      t > 0 && ((a = n[0].slice(e - t, e) + a), (r = i));
    }
    return t.tr.insertText(a, r, i);
  };
}
var cl = 500;
function ll({ rules: e }) {
  let t = new Jn({
    state: {
      init() {
        return null;
      },
      apply(e, t) {
        return e.getMeta(this) || (e.selectionSet || e.docChanged ? null : t);
      },
    },
    props: {
      handleTextInput(n, r, i, a) {
        return ul(n, r, i, a, e, t);
      },
      handleDOMEvents: {
        compositionend: (n) => {
          setTimeout(() => {
            let { $cursor: r } = n.state.selection;
            r && ul(n, r.pos, r.pos, ``, e, t);
          });
        },
      },
    },
    isInputRules: !0,
  });
  return t;
}
function ul(e, t, n, r, i, a) {
  if (e.composing) return !1;
  let o = e.state,
    s = o.doc.resolve(t),
    c = s.parent.textBetween(Math.max(0, s.parentOffset - cl), s.parentOffset, null, `￼`) + r;
  for (let l = 0; l < i.length; l++) {
    let u = i[l];
    if (!u.inCodeMark && s.marks().some((e) => e.type.spec.code)) continue;
    if (s.parent.type.spec.code) {
      if (!u.inCode) continue;
    } else if (u.inCode === `only`) continue;
    let d = u.match.exec(c);
    if (!d || d[0].length < r.length) continue;
    let f = t - (d[0].length - r.length);
    if (!u.inCodeMark) {
      let e = !1;
      if (
        (o.doc.nodesBetween(f, s.pos, (t) => {
          t.isInline && t.marks.some((e) => e.type.spec.code) && (e = !0);
        }),
        e)
      )
        continue;
    }
    let p = u.handler(o, d, f, n);
    if (p) return (u.undoable && p.setMeta(a, { transform: p, from: t, to: n, text: r }), e.dispatch(p), !0);
  }
  return !1;
}
new ol(/--$/, `—`, { inCodeMark: !1 });
var dl = new ol(/\.\.\.$/, `…`, { inCodeMark: !1 }),
  fl = [
    new ol(/(?:^|[\s\{\[\(\<'"\u2018\u201C])(")$/, `“`, { inCodeMark: !1 }),
    new ol(/"$/, `”`, { inCodeMark: !1 }),
    new ol(/(?:^|[\s\{\[\(\<'"\u2018\u201C])(')$/, `‘`, { inCodeMark: !1 }),
    new ol(/'$/, `’`, { inCodeMark: !1 }),
  ];
function pl(e, t, n = null, r) {
  return new ol(e, (e, i, a, o) => {
    let s = n instanceof Function ? n(i) : n,
      c = e.tr.delete(a, o),
      l = c.doc.resolve(a).blockRange(),
      u = l && Ut(l, t, s);
    if (!u) return null;
    c.wrap(l, u);
    let d = c.doc.resolve(a - 1).nodeBefore;
    return (d && d.type == t && tn(c.doc, a - 1) && (!r || r(i, d)) && c.join(a - 1), c);
  });
}
function ml(e, t, n = null) {
  return new ol(e, (e, r, i, a) => {
    let o = e.doc.resolve(i),
      s = n instanceof Function ? n(r) : n;
    return o.node(-1).canReplaceWith(o.index(-1), o.indexAfter(-1), t) ? e.tr.delete(i, a).setBlockType(i, i, t, s) : null;
  });
}
function hl(e = {}) {
  return new Jn({
    view(t) {
      return new gl(t, e);
    },
  });
}
var gl = class {
    constructor(e, t) {
      ((this.editorView = e),
        (this.cursorPos = null),
        (this.element = null),
        (this.timeout = -1),
        (this.lastDragEvent = null),
        (this.width = t.width ?? 1),
        (this.color = t.color === !1 ? void 0 : t.color || `black`),
        (this.class = t.class),
        (this.handlers = [`dragover`, `dragend`, `drop`, `dragleave`].map((t) => {
          let n = (e) => {
            this[t](e);
          };
          return (e.dom.addEventListener(t, n), { name: t, handler: n });
        })));
    }
    destroy() {
      (this.setCursor(null), this.handlers.forEach(({ name: e, handler: t }) => this.editorView.dom.removeEventListener(e, t)));
    }
    update(e, t) {
      if (this.cursorPos != null && t.doc != e.state.doc) {
        if (this.lastDragEvent) {
          let e = this.computeTarget(this.lastDragEvent);
          e == this.cursorPos ? this.updateOverlay() : this.setCursor(e);
        } else this.updateOverlay();
      }
    }
    setCursor(e) {
      e != this.cursorPos && ((this.cursorPos = e), e == null ? (this.element.parentNode.removeChild(this.element), (this.element = null)) : this.updateOverlay());
    }
    updateOverlay() {
      let e = this.editorView.state.doc.resolve(this.cursorPos),
        t = !e.parent.inlineContent,
        n,
        r = this.editorView.dom,
        i = r.getBoundingClientRect(),
        a = i.width / r.offsetWidth,
        o = i.height / r.offsetHeight;
      if (t) {
        let t = e.nodeBefore,
          r = e.nodeAfter;
        if (t || r) {
          let e = this.editorView.nodeDOM(this.cursorPos - (t ? t.nodeSize : 0));
          if (e) {
            let i = e.getBoundingClientRect(),
              a = t ? i.bottom : i.top;
            t && r && (a = (a + this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top) / 2);
            let s = (this.width / 2) * o;
            n = { left: i.left, right: i.right, top: a - s, bottom: a + s };
          }
        }
      }
      if (!n) {
        let e = this.editorView.coordsAtPos(this.cursorPos),
          t = (this.width / 2) * a;
        n = { left: e.left - t, right: e.left + t, top: e.top, bottom: e.bottom };
      }
      let s = this.editorView.dom.offsetParent;
      (this.element ||
        ((this.element = s.appendChild(document.createElement(`div`))),
        this.class && (this.element.className = this.class),
        (this.element.style.cssText = `position: absolute; z-index: 50; pointer-events: none;`),
        this.color && (this.element.style.backgroundColor = this.color)),
        this.element.classList.toggle(`prosemirror-dropcursor-block`, t),
        this.element.classList.toggle(`prosemirror-dropcursor-inline`, !t));
      let c, l;
      if (!s || (s == document.body && getComputedStyle(s).position == `static`)) ((c = -pageXOffset), (l = -pageYOffset));
      else {
        let e = s.getBoundingClientRect(),
          t = e.width / s.offsetWidth,
          n = e.height / s.offsetHeight;
        ((c = e.left - s.scrollLeft * t), (l = e.top - s.scrollTop * n));
      }
      ((this.element.style.left = (n.left - c) / a + `px`),
        (this.element.style.top = (n.top - l) / o + `px`),
        (this.element.style.width = (n.right - n.left) / a + `px`),
        (this.element.style.height = (n.bottom - n.top) / o + `px`));
    }
    scheduleRemoval(e) {
      (clearTimeout(this.timeout), (this.timeout = setTimeout(() => this.setCursor(null), e)));
    }
    computeTarget(e) {
      let t = this.editorView.posAtCoords({ left: e.clientX, top: e.clientY }),
        n = t && t.inside >= 0 && this.editorView.state.doc.nodeAt(t.inside),
        r = n && n.type.spec.disableDropCursor,
        i = typeof r == `function` ? r(this.editorView, t, e) : r;
      if (!t || i) return null;
      let a = t.pos;
      if (this.editorView.dragging && this.editorView.dragging.slice) {
        let e = sn(this.editorView.state.doc, a, this.editorView.dragging.slice);
        e != null && (a = e);
      }
      return a;
    }
    dragover(e) {
      if (!this.editorView.editable) return;
      this.lastDragEvent = e;
      let t = this.computeTarget(e);
      t != null && (this.setCursor(t), this.scheduleRemoval(5e3));
    }
    dragend() {
      this.scheduleRemoval(20);
    }
    drop() {
      this.scheduleRemoval(20);
    }
    dragleave(e) {
      this.editorView.dom.contains(e.relatedTarget) || this.setCursor(null);
    }
  },
  _l = class e extends S {
    constructor(e) {
      super(e, e);
    }
    map(t, n) {
      let r = t.resolve(n.map(this.head));
      return e.valid(r) ? new e(r) : S.near(r);
    }
    content() {
      return y.empty;
    }
    eq(t) {
      return t instanceof e && t.head == this.head;
    }
    toJSON() {
      return { type: `gapcursor`, pos: this.head };
    }
    static fromJSON(t, n) {
      if (typeof n.pos != `number`) throw RangeError(`Invalid input for GapCursor.fromJSON`);
      return new e(t.resolve(n.pos));
    }
    getBookmark() {
      return new vl(this.anchor);
    }
    static valid(e) {
      let t = e.parent;
      if (t.inlineContent || !bl(e) || !xl(e)) return !1;
      let n = t.type.spec.allowGapCursor;
      if (n != null) return n;
      let r = t.contentMatchAt(e.index()).defaultType;
      return r && r.isTextblock;
    }
    static findGapCursorFrom(t, n, r = !1) {
      search: for (;;) {
        if (!r && e.valid(t)) return t;
        let i = t.pos,
          a = null;
        for (let r = t.depth; ; r--) {
          let o = t.node(r);
          if (n > 0 ? t.indexAfter(r) < o.childCount : t.index(r) > 0) {
            a = o.child(n > 0 ? t.indexAfter(r) : t.index(r) - 1);
            break;
          }
          if (r == 0) return null;
          i += n;
          let s = t.doc.resolve(i);
          if (e.valid(s)) return s;
        }
        for (;;) {
          let o = n > 0 ? a.firstChild : a.lastChild;
          if (!o) {
            if (a.isAtom && !a.isText && !w.isSelectable(a)) {
              ((t = t.doc.resolve(i + a.nodeSize * n)), (r = !1));
              continue search;
            }
            break;
          }
          ((a = o), (i += n));
          let s = t.doc.resolve(i);
          if (e.valid(s)) return s;
        }
        return null;
      }
    }
  };
((_l.prototype.visible = !1), (_l.findFrom = _l.findGapCursorFrom), S.jsonID(`gapcursor`, _l));
var vl = class e {
  constructor(e) {
    this.pos = e;
  }
  map(t) {
    return new e(t.map(this.pos));
  }
  resolve(e) {
    let t = e.resolve(this.pos);
    return _l.valid(t) ? new _l(t) : S.near(t);
  }
};
function yl(e) {
  return e.isAtom || e.spec.isolating || e.spec.createGapCursor;
}
function bl(e) {
  for (let t = e.depth; t >= 0; t--) {
    let n = e.index(t),
      r = e.node(t);
    if (n == 0) {
      if (r.type.spec.isolating) return !0;
    } else
      for (let e = r.child(n - 1); ; e = e.lastChild) {
        if ((e.childCount == 0 && !e.inlineContent) || yl(e.type)) return !0;
        if (e.inlineContent) return !1;
      }
  }
  return !0;
}
function xl(e) {
  for (let t = e.depth; t >= 0; t--) {
    let n = e.indexAfter(t),
      r = e.node(t);
    if (n == r.childCount) {
      if (r.type.spec.isolating) return !0;
    } else
      for (let e = r.child(n); ; e = e.firstChild) {
        if ((e.childCount == 0 && !e.inlineContent) || yl(e.type)) return !0;
        if (e.inlineContent) return !1;
      }
  }
  return !0;
}
function Sl() {
  return new Jn({
    props: {
      decorations: Dl,
      createSelectionBetween(e, t, n) {
        return t.pos == n.pos && _l.valid(n) ? new _l(n) : null;
      },
      handleClick: Tl,
      handleKeyDown: Cl,
      handleDOMEvents: { beforeinput: El },
    },
  });
}
var Cl = Ic({ ArrowLeft: wl(`horiz`, -1), ArrowRight: wl(`horiz`, 1), ArrowUp: wl(`vert`, -1), ArrowDown: wl(`vert`, 1) });
function wl(e, t) {
  let n = e == `vert` ? (t > 0 ? `down` : `up`) : t > 0 ? `right` : `left`;
  return function (e, r, i) {
    let a = e.selection,
      o = t > 0 ? a.$to : a.$from,
      s = a.empty;
    if (a instanceof C) {
      if (!i.endOfTextblock(n) || o.depth == 0) return !1;
      ((s = !1), (o = e.doc.resolve(t > 0 ? o.after() : o.before())));
    }
    let c = _l.findGapCursorFrom(o, t, s);
    return c ? (r && r(e.tr.setSelection(new _l(c))), !0) : !1;
  };
}
function Tl(e, t, n) {
  if (!e || !e.editable) return !1;
  let r = e.state.doc.resolve(t);
  if (!_l.valid(r)) return !1;
  let i = e.posAtCoords({ left: n.clientX, top: n.clientY });
  return i && i.inside > -1 && w.isSelectable(e.state.doc.nodeAt(i.inside)) ? !1 : (e.dispatch(e.state.tr.setSelection(new _l(r))), !0);
}
function El(e, t) {
  if (t.inputType != `insertCompositionText` || !(e.state.selection instanceof _l)) return !1;
  let { $from: n } = e.state.selection,
    r = n.parent.contentMatchAt(n.index()).findWrapping(e.state.schema.nodes.text);
  if (!r) return !1;
  let i = p.empty;
  for (let e = r.length - 1; e >= 0; e--) i = p.from(r[e].createAndFill(null, i));
  let a = e.state.tr.replace(n.pos, n.pos, new y(i, 0, 0));
  return (a.setSelection(C.near(a.doc.resolve(n.pos + 1))), e.dispatch(a), !1);
}
function Dl(e) {
  if (!(e.selection instanceof _l)) return null;
  let t = document.createElement(`div`);
  return ((t.className = `ProseMirror-gapcursor`), Fo.create(e.doc, [Mo.widget(e.selection.head, t, { key: `gapcursor` })]));
}
var Ol = new Jn({
  appendTransaction(e, t, n) {
    if (!e.some((e) => e.docChanged)) return null;
    let r = null,
      i = new Set();
    return (
      n.doc.descendants((e, t) => {
        if (e.type.name === `heading` || e.type.name === `scene`) {
          let a = e.attrs.id;
          return (!a || i.has(a) ? ((r ||= n.tr), r.setNodeMarkup(t, null, { ...e.attrs, id: fc() })) : i.add(a), !1);
        }
        return !e.isTextblock;
      }),
      r ? r.setMeta(`nosuggest`, !0).setMeta(`addToHistory`, !1) : null
    );
  },
});
function kl(e, t) {
  let n = /[.!?…]+["'”’»)\]]*\s+/g,
    r = 0,
    i = e.length,
    a;
  for (; (a = n.exec(e));) {
    let e = a.index + a[0].length;
    if (e <= t) r = e;
    else {
      i = e;
      break;
    }
  }
  return [r, i];
}
var Al = new Zn(`focus`);
function jl(e) {
  return new Jn({
    key: Al,
    props: {
      decorations(t) {
        let n = e.focus();
        if (!n || n === `off`) return null;
        let r = e.isActive(),
          { $head: i } = t.selection,
          a = [],
          o = r && i.parent.isTextblock && i.depth > 0 ? i.before(i.depth) : -1;
        if (
          (t.doc.descendants((e, t) => (e.isTextblock || (e.isBlock && e.isAtom) ? (t !== o && a.push(Mo.node(t, t + e.nodeSize, { class: `dim` })), !1) : !0)),
          n === `sentence` && o >= 0)
        ) {
          let e = i.start(),
            t = i.parent,
            n = t.textBetween(
              0,
              t.content.size,
              `
`,
              `￼`,
            ),
            [r, o] = kl(n, i.parentOffset);
          (r > 0 && a.push(Mo.inline(e, e + r, { class: `dimt` })), o < n.length && a.push(Mo.inline(e + o, e + n.length, { class: `dimt` })));
        }
        return Fo.create(t.doc, a);
      },
    },
  });
}
function Ml(e, t, n) {
  if (!t.docChanged || t.getMeta(`nosuggest`) || t.getMeta(`history$`) || t.getMeta(`remote`) || t.steps.length !== 1 || !(t.steps[0] instanceof Pt)) return t;
  let r = t.steps[0],
    i = r.from,
    a = r.to,
    o = r.slice,
    s = e.schema,
    c = s.marks.ins,
    l = s.marks.del,
    u = new Date().toISOString().slice(0, 16),
    d = e.tr.setMeta(`nosuggest`, !0);
  if (a > i) {
    let r = [];
    if (
      (e.doc.nodesBetween(i, a, (e, t) => {
        if (e.isInline) {
          let o = Math.max(t, i),
            s = Math.min(t + e.nodeSize, a),
            u = e.marks.find((e) => e.type === c);
          return (s > o && r.push({ a: o, b: s, mine: !!u && u.attrs.by === n, del: e.marks.some((e) => e.type === l) }), !1);
        }
        return !0;
      }),
      !r.length && !o.size)
    )
      return t;
    for (let e = r.length - 1; e >= 0; e--) {
      let t = r[e];
      t.mine ? d.delete(t.a, t.b) : t.del || d.addMark(t.a, t.b, l.create({ by: n, at: u }));
    }
  }
  let f;
  if (o.size) {
    let e = d.mapping.map(a);
    d.replace(e, e, o);
    let t = d.steps.length ? d.steps[d.steps.length - 1].getMap().map(e, 1) : e;
    (t > e && d.addMark(e, t, c.create({ by: n, at: u })), (f = t));
  } else f = e.selection.empty && e.selection.head === i ? d.mapping.map(a, 1) : d.mapping.map(i, -1);
  try {
    d.setSelection(C.create(d.doc, Math.max(0, Math.min(f, d.doc.content.size))));
  } catch {}
  return (t.storedMarks && d.setStoredMarks(t.storedMarks), d.scrollIntoView());
}
function Nl(e) {
  let t = [],
    n = null;
  return (
    e.descendants((e, r) => {
      if (!e.isInline) return (e.isBlock && (n = null), !0);
      let i = e.marks.find((e) => e.type.name === `ins` || e.type.name === `del`);
      if (!i) return ((n = null), !1);
      let a = i.type.name,
        o = i.attrs.by;
      return (
        n && n.kind === a && n.by === o && n.to === r
          ? ((n.to = r + e.nodeSize), (n.text += e.text || ` `))
          : ((n = { kind: a, by: o, at: i.attrs.at, from: r, to: r + e.nodeSize, text: e.text || ` ` }), t.push(n)),
        !1
      );
    }),
    t
  );
}
function Pl(e, t, n) {
  let { state: r } = e,
    i = r.tr.setMeta(`nosuggest`, !0),
    a = r.schema.marks[t.kind];
  ((t.kind === `ins`) === n ? i.removeMark(t.from, t.to, a) : i.delete(t.from, t.to), e.dispatch(i));
}
function Fl(e, t) {
  let n = [];
  return (
    e.descendants((e, r) => {
      if (e.isInline && e.marks.some((e) => e.type.name === `comment` && e.attrs.id === t)) {
        let t = n[n.length - 1];
        t && t.to === r ? (t.to = r + e.nodeSize) : n.push({ from: r, to: r + e.nodeSize });
      }
      return !0;
    }),
    n
  );
}
function Il(e, t) {
  let { from: n, to: r } = e.state.selection;
  return n !== r && (e.dispatch(e.state.tr.addMark(n, r, e.state.schema.marks.comment.create({ id: t })).setMeta(`nosuggest`, !0)), !0);
}
function Ll(e, t) {
  let n = e.state.tr.setMeta(`nosuggest`, !0),
    r = e.state.schema.marks.comment;
  (Fl(e.state.doc, t).forEach((e) => n.removeMark(e.from, e.to, r.create({ id: t }))), n.docChanged && e.dispatch(n));
}
var j = O.nodes,
  Rl = O.marks,
  zl = (e, t) => (t && t(e.tr.replaceSelectionWith(e.schema.nodes.hard_break.create()).scrollIntoView()), !0);
function Bl() {
  return ll({
    rules: fl.concat(dl, [
      ml(/^(#{1,3})\s$/, j.heading, (e) => ({ level: e[1].length })),
      pl(/^\s*>\s$/, j.blockquote),
      pl(/^\s*([-+*])\s$/, j.bullet_list),
      pl(
        /^(\d+)\.\s$/,
        j.ordered_list,
        (e) => ({ order: +e[1] }),
        (e, t) => t.childCount + t.attrs.order === +e[1],
      ),
      new ol(/^(\*\*\*|---)$/, (e, t, n, r) => {
        let i = e.doc.resolve(n);
        if (i.parent.type !== j.paragraph || i.parent.content.size !== t[0].length - 1) return null;
        let a = t[0] === `***` ? j.scene_break.create() : j.horizontal_rule.create(),
          o = e.tr.replaceRangeWith(i.before(), i.after(), a),
          s = o.mapping.map(i.after());
        return (o.insert(s, j.paragraph.create()), o.setSelection(C.create(o.doc, s + 1)), o);
      }),
    ]),
  });
}
var Vl = () =>
    Fc({
      "Mod-z": il,
      "Shift-Mod-z": al,
      "Mod-y": al,
      "Mod-b": Zs(Rl.strong),
      "Mod-i": Zs(Rl.em),
      "Mod-u": Zs(Rl.underline),
      Enter: sc(j.list_item),
      "Mod-[": cc(j.list_item),
      "Mod-]": dc(j.list_item),
      Tab: dc(j.list_item),
      "Shift-Tab": cc(j.list_item),
      "Shift-Enter": Qs(Is, zl),
      "Mod-Enter": Qs(Is, zl),
      "Mod-Alt-0": Js(j.paragraph),
      "Mod-Alt-1": Js(j.heading, { level: 1 }),
      "Mod-Alt-2": Js(j.heading, { level: 2 }),
      "Mod-Alt-3": Js(j.heading, { level: 3 }),
      "Mod-'": qs(j.blockquote),
    }),
  Hl = { scene: `action`, action: `action`, character: `dialogue`, paren: `dialogue`, dialogue: `action`, transition: `scene`, shot: `action`, general: `general` },
  Ul = { action: `character`, character: `transition`, transition: `scene`, scene: `shot`, shot: `action`, dialogue: `paren`, paren: `dialogue`, general: `action` },
  Wl = { action: `shot`, character: `action`, transition: `character`, scene: `transition`, shot: `scene`, dialogue: `paren`, paren: `dialogue`, general: `action` },
  Gl = k.nodes,
  Kl = k.marks;
function ql(e, t) {
  let { $from: n, $to: r, empty: i } = e.selection;
  if (!n.sameParent(r) || !n.parent.isTextblock) return !1;
  let a = n.parent,
    o = a.type.name;
  if (!Hl[o]) return !1;
  if (i && a.content.size === 0 && o !== `action`) return (t && t(e.tr.setBlockType(n.pos, n.pos, Gl.action)), !0);
  if (t) {
    let n = e.tr;
    i || n.deleteSelection();
    let r = n.selection.from,
      s = n.doc.resolve(r).parentOffset === n.doc.resolve(r).parent.content.size ? Gl[Hl[o]] : a.type;
    (n.split(r, 1, [{ type: s, attrs: s === Gl.scene ? { id: null } : null }]), t(n.scrollIntoView()));
  }
  return !0;
}
var Jl = (e) => (t, n) => {
    let { $from: r } = t.selection,
      i = r.parent.type.name;
    if (!e[i]) return !1;
    if (n) {
      let a = Gl[e[i]];
      n(t.tr.setBlockType(r.pos, r.pos, a, a === Gl.scene ? { id: null } : null));
    }
    return !0;
  },
  Yl = (e) => (t, n) => {
    let { $from: r } = t.selection;
    return Gl[e] ? (n && n(t.tr.setBlockType(r.pos, r.pos, Gl[e], e === `scene` ? { id: null } : null)), !0) : !1;
  };
function Xl() {
  return ll({
    rules: fl.concat(dl, [
      new ol(/^(int|ext|est|int\.\/ext|i\/e)\.\s$/i, (e, t, n, r) => {
        let i = e.doc.resolve(n);
        return i.parent.type !== Gl.action && i.parent.type !== Gl.general ? null : e.tr.insertText(` `, r).setBlockType(n, n, Gl.scene, { id: null });
      }),
      new ol(/^\($/, (e, t, n, r) => (e.doc.resolve(n).parent.type === Gl.dialogue ? e.tr.insertText(`(`, r).setBlockType(n, n, Gl.paren) : null)),
    ]),
  });
}
var Zl = () =>
    Fc({
      "Mod-z": il,
      "Shift-Mod-z": al,
      "Mod-y": al,
      "Mod-b": Zs(Kl.strong),
      "Mod-i": Zs(Kl.em),
      "Mod-u": Zs(Kl.underline),
      Enter: ql,
      Tab: Jl(Ul),
      "Shift-Tab": Jl(Wl),
      "Shift-Enter": zl,
      "Mod-1": Yl(`scene`),
      "Mod-2": Yl(`action`),
      "Mod-3": Yl(`character`),
      "Mod-4": Yl(`paren`),
      "Mod-5": Yl(`dialogue`),
      "Mod-6": Yl(`transition`),
      "Mod-7": Yl(`shot`),
    }),
  Ql = class {
    constructor(e, t, n, r) {
      ((this.node = e),
        (this.view = t),
        (this.getPos = n),
        (this.cb = r),
        (this.dom = document.createElement(`figure`)),
        (this.dom.className = `fig`),
        (this.ph = document.createElement(`div`)),
        (this.ph.className = `ph`),
        (this.ph.contentEditable = `false`),
        this.dom.appendChild(this.ph),
        (this.contentDOM = document.createElement(`figcaption`)),
        this.dom.appendChild(this.contentDOM),
        this.ph.addEventListener(`mousedown`, (e) => {
          (e.preventDefault(), r.openFigure && r.openFigure(this.view, this.getPos(), this.node, this.ph));
        }),
        this.render());
    }
    render() {
      let e = String(this.node.attrs.ratio || `3:2`)
        .split(`:`)
        .map(Number);
      this.ph.style.aspectRatio = (e[0] || 3) + ` / ` + (e[1] || 2);
      let t = this.node.attrs.path;
      if (((this.ph.textContent = ``), t)) {
        let e = new Image();
        ((e.alt = ``),
          (e.draggable = !1),
          this.ph.appendChild(e),
          this.ph.classList.add(`has`),
          (this.cb.url ? this.cb.url(t) : Promise.resolve(``)).then((t) => {
            t && (e.src = t);
          }));
      } else {
        this.ph.classList.remove(`has`);
        let e = document.createElement(`span`);
        ((e.textContent = this.node.attrs.src ? `preparing the picture…` : `image`), this.ph.appendChild(e));
      }
    }
    update(e) {
      if (e.type !== this.node.type) return !1;
      let t = e.attrs.path !== this.node.attrs.path || e.attrs.ratio !== this.node.attrs.ratio;
      return ((this.node = e), t && this.render(), !0);
    }
    stopEvent(e) {
      return this.ph.contains(e.target);
    }
    ignoreMutation(e) {
      return this.ph.contains(e.target) || e.target === this.ph;
    }
  },
  $l = {
    kicker: `kicker`,
    standfirst: `standfirst`,
    byline: `byline`,
    pullquote: `pull quote`,
    aside: `aside`,
    scene: `INT. PLACE - DAY`,
    action: `action`,
    character: `CHARACTER`,
    paren: `(parenthetical)`,
    dialogue: `dialogue`,
    transition: `CUT TO:`,
    shot: `shot`,
  },
  eu = new Jn({
    props: {
      decorations(e) {
        let t = [];
        return (
          e.doc.forEach((e, n) => {
            e.isTextblock &&
              e.content.size === 0 &&
              ($l[e.type.name] || (e.type.name === `heading` && e.attrs.level === 1)) &&
              t.push(Mo.node(n, n + e.nodeSize, { class: `ph-empty`, "data-ph": $l[e.type.name] || `title` }));
          }),
          Fo.create(e.doc, t)
        );
      },
    },
  });
function tu(e, t, n) {
  let r = t.type === `screenplay` ? `screenplay` : `prose`,
    i = vc(t.type),
    a;
  try {
    a = b.fromJSON(i, t.doc);
  } catch {
    a = i.node(`doc`, null, [r === `screenplay` ? i.nodes.action.create() : i.nodes.paragraph.create()]);
  }
  let o = [r === `screenplay` ? Xl() : Bl(), Fc({ ...(n.keys || {}) }), r === `screenplay` ? Zl() : Vl(), Fc(rc), nl(), hl(), Sl(), Ol, jl(n), eu, ...(n.plugins || [])],
    s = new gs(e, {
      state: Kn.create({ doc: a, plugins: o }),
      nodeViews: r === `prose` ? { figure: (e, t, r) => new Ql(e, t, r, n.cb || {}) } : {},
      attributes: { class: `pm ` + (r === `screenplay` ? `sp` : `pr`), spellcheck: `true` },
      handleKeyDown: (e, t) => (n.onKey ? n.onKey(e, t) : !1),
      dispatchTransaction(e) {
        let t = this,
          r = e;
        (n.suggest && n.suggest() && r.docChanged && (r = Ml(t.state, r, n.user || `someone`)),
          t.updateState(t.state.apply(r)),
          r.docChanged && n.onChange && n.onChange(t, r),
          n.onSelect && n.onSelect(t, r));
      },
    });
  return ((s.sheetId = t.id), (s.kind = r), s);
}
var nu = {};
function ru(e) {
  let t = nu[e];
  if (t) return t;
  t = nu[e] = [];
  for (let e = 0; e < 128; e++) {
    let n = String.fromCharCode(e);
    t.push(n);
  }
  for (let n = 0; n < e.length; n++) {
    let r = e.charCodeAt(n);
    t[r] = `%` + (`0` + r.toString(16).toUpperCase()).slice(-2);
  }
  return t;
}
function iu(e, t) {
  typeof t != `string` && (t = iu.defaultChars);
  let n = ru(t);
  return e.replace(/(%[a-f0-9]{2})+/gi, function (e) {
    let t = ``;
    for (let r = 0, i = e.length; r < i; r += 3) {
      let a = parseInt(e.slice(r + 1, r + 3), 16);
      if (a < 128) t += n[a];
      else {
        if ((a & 224) == 192 && r + 3 < i) {
          let n = parseInt(e.slice(r + 4, r + 6), 16);
          if ((n & 192) == 128) {
            let e = ((a << 6) & 1984) | (n & 63);
            ((t += e < 128 ? `��` : String.fromCharCode(e)), (r += 3));
            continue;
          }
        }
        if ((a & 240) == 224 && r + 6 < i) {
          let n = parseInt(e.slice(r + 4, r + 6), 16),
            i = parseInt(e.slice(r + 7, r + 9), 16);
          if ((n & 192) == 128 && (i & 192) == 128) {
            let e = ((a << 12) & 61440) | ((n << 6) & 4032) | (i & 63);
            ((t += e < 2048 || (e >= 55296 && e <= 57343) ? `���` : String.fromCharCode(e)), (r += 6));
            continue;
          }
        }
        if ((a & 248) == 240 && r + 9 < i) {
          let n = parseInt(e.slice(r + 4, r + 6), 16),
            i = parseInt(e.slice(r + 7, r + 9), 16),
            o = parseInt(e.slice(r + 10, r + 12), 16);
          if ((n & 192) == 128 && (i & 192) == 128 && (o & 192) == 128) {
            let e = ((a << 18) & 1835008) | ((n << 12) & 258048) | ((i << 6) & 4032) | (o & 63);
            (e < 65536 || e > 1114111 ? (t += `����`) : ((e -= 65536), (t += String.fromCharCode(55296 + (e >> 10), 56320 + (e & 1023)))), (r += 9));
            continue;
          }
        }
        t += `�`;
      }
    }
    return t;
  });
}
((iu.defaultChars = `;/?:@&=+$,#`), (iu.componentChars = ``));
var au = {};
function ou(e) {
  let t = au[e];
  if (t) return t;
  t = au[e] = [];
  for (let e = 0; e < 128; e++) {
    let n = String.fromCharCode(e);
    /^[0-9a-z]$/i.test(n) ? t.push(n) : t.push(`%` + (`0` + e.toString(16).toUpperCase()).slice(-2));
  }
  for (let n = 0; n < e.length; n++) t[e.charCodeAt(n)] = e[n];
  return t;
}
function su(e, t, n) {
  (typeof t != `string` && ((n = t), (t = su.defaultChars)), n === void 0 && (n = !0));
  let r = ou(t),
    i = ``;
  for (let t = 0, a = e.length; t < a; t++) {
    let o = e.charCodeAt(t);
    if (n && o === 37 && t + 2 < a && /^[0-9a-f]{2}$/i.test(e.slice(t + 1, t + 3))) ((i += e.slice(t, t + 3)), (t += 2));
    else if (o < 128) i += r[o];
    else if (o >= 55296 && o <= 57343) {
      if (o >= 55296 && o <= 56319 && t + 1 < a) {
        let n = e.charCodeAt(t + 1);
        if (n >= 56320 && n <= 57343) {
          ((i += encodeURIComponent(e[t] + e[t + 1])), t++);
          continue;
        }
      }
      i += `%EF%BF%BD`;
    } else i += encodeURIComponent(e[t]);
  }
  return i;
}
((su.defaultChars = `;/?:@&=+$,-_.!~*'()#`), (su.componentChars = `-_.!~*'()`));
function cu(e) {
  let t = ``;
  return (
    (t += e.protocol || ``),
    (t += e.slashes ? `//` : ``),
    (t += e.auth ? e.auth + `@` : ``),
    e.hostname && e.hostname.indexOf(`:`) !== -1 ? (t += `[` + e.hostname + `]`) : (t += e.hostname || ``),
    (t += e.port ? `:` + e.port : ``),
    (t += e.pathname || ``),
    (t += e.search || ``),
    (t += e.hash || ``),
    t
  );
}
function lu() {
  ((this.protocol = null),
    (this.slashes = null),
    (this.auth = null),
    (this.port = null),
    (this.hostname = null),
    (this.hash = null),
    (this.search = null),
    (this.pathname = null));
}
var uu = /^([a-z0-9.+-]+:)/i,
  du = /:[0-9]*$/,
  fu = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,
  pu = [
    `%`,
    `/`,
    `?`,
    `;`,
    `#`,
    `'`,
    `{`,
    `}`,
    `|`,
    `\\`,
    `^`,
    "`",
    `<`,
    `>`,
    `"`,
    "`",
    ` `,
    `\r`,
    `
`,
    `	`,
  ],
  mu = [`/`, `?`, `#`],
  hu = 255,
  gu = /^[+a-z0-9A-Z_-]{0,63}$/,
  _u = /^([+a-z0-9A-Z_-]{0,63})(.*)$/,
  vu = { javascript: !0, "javascript:": !0 },
  yu = { http: !0, https: !0, ftp: !0, gopher: !0, file: !0, "http:": !0, "https:": !0, "ftp:": !0, "gopher:": !0, "file:": !0 };
function bu(e, t) {
  if (e && e instanceof lu) return e;
  let n = new lu();
  return (n.parse(e, t), n);
}
((lu.prototype.parse = function (e, t) {
  let n,
    r,
    i,
    a = e;
  if (((a = a.trim()), !t && e.split(`#`).length === 1)) {
    let e = fu.exec(a);
    if (e) return ((this.pathname = e[1]), e[2] && (this.search = e[2]), this);
  }
  let o = uu.exec(a);
  if (
    (o && ((o = o[0]), (n = o.toLowerCase()), (this.protocol = o), (a = a.substr(o.length))),
    (t || o || a.match(/^\/\/[^@\/]+@[^@\/]+/)) && ((i = a.substr(0, 2) === `//`), i && !(o && vu[o]) && ((a = a.substr(2)), (this.slashes = !0))),
    !vu[o] && (i || (o && !yu[o])))
  ) {
    let e = -1;
    for (let t = 0; t < mu.length; t++) ((r = a.indexOf(mu[t])), r !== -1 && (e === -1 || r < e) && (e = r));
    let t, n;
    ((n = e === -1 ? a.lastIndexOf(`@`) : a.lastIndexOf(`@`, e)), n !== -1 && ((t = a.slice(0, n)), (a = a.slice(n + 1)), (this.auth = t)), (e = -1));
    for (let t = 0; t < pu.length; t++) ((r = a.indexOf(pu[t])), r !== -1 && (e === -1 || r < e) && (e = r));
    (e === -1 && (e = a.length), a[e - 1] === `:` && e--);
    let i = a.slice(0, e);
    ((a = a.slice(e)), this.parseHost(i), (this.hostname = this.hostname || ``));
    let o = this.hostname[0] === `[` && this.hostname[this.hostname.length - 1] === `]`;
    if (!o) {
      let e = this.hostname.split(/\./);
      for (let t = 0, n = e.length; t < n; t++) {
        let n = e[t];
        if (n && !n.match(gu)) {
          let r = ``;
          for (let e = 0, t = n.length; e < t; e++) n.charCodeAt(e) > 127 ? (r += `x`) : (r += n[e]);
          if (!r.match(gu)) {
            let r = e.slice(0, t),
              i = e.slice(t + 1),
              o = n.match(_u);
            (o && (r.push(o[1]), i.unshift(o[2])), i.length && (a = i.join(`.`) + a), (this.hostname = r.join(`.`)));
            break;
          }
        }
      }
    }
    (this.hostname.length > hu && (this.hostname = ``), o && (this.hostname = this.hostname.substr(1, this.hostname.length - 2)));
  }
  let s = a.indexOf(`#`);
  s !== -1 && ((this.hash = a.substr(s)), (a = a.slice(0, s)));
  let c = a.indexOf(`?`);
  return (
    c !== -1 && ((this.search = a.substr(c)), (a = a.slice(0, c))),
    a && (this.pathname = a),
    yu[n] && this.hostname && !this.pathname && (this.pathname = ``),
    this
  );
}),
  (lu.prototype.parseHost = function (e) {
    let t = du.exec(e);
    (t && ((t = t[0]), t !== `:` && (this.port = t.substr(1)), (e = e.substr(0, e.length - t.length))), e && (this.hostname = e));
  }));
var xu = t({ decode: () => iu, encode: () => su, format: () => cu, parse: () => bu }),
  Su = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
  Cu = /[\0-\x1F\x7F-\x9F]/,
  wu =
    /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,
  Tu =
    /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/,
  Eu =
    /[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/,
  Du = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/,
  Ou = t({ Any: () => Su, Cc: () => Cu, Cf: () => wu, P: () => Tu, S: () => Eu, Z: () => Du }),
  ku = new Uint16Array(
    `ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻\xA0ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌`
      .split(``)
      .map((e) => e.charCodeAt(0)),
  ),
  Au = new Uint16Array(`Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢`.split(``).map((e) => e.charCodeAt(0))),
  ju = new Map([
    [0, 65533],
    [128, 8364],
    [130, 8218],
    [131, 402],
    [132, 8222],
    [133, 8230],
    [134, 8224],
    [135, 8225],
    [136, 710],
    [137, 8240],
    [138, 352],
    [139, 8249],
    [140, 338],
    [142, 381],
    [145, 8216],
    [146, 8217],
    [147, 8220],
    [148, 8221],
    [149, 8226],
    [150, 8211],
    [151, 8212],
    [152, 732],
    [153, 8482],
    [154, 353],
    [155, 8250],
    [156, 339],
    [158, 382],
    [159, 376],
  ]),
  Mu =
    String.fromCodePoint ??
    function (e) {
      let t = ``;
      return (e > 65535 && ((e -= 65536), (t += String.fromCharCode(((e >>> 10) & 1023) | 55296)), (e = 56320 | (e & 1023))), (t += String.fromCharCode(e)), t);
    };
function Nu(e) {
  return (e >= 55296 && e <= 57343) || e > 1114111 ? 65533 : (ju.get(e) ?? e);
}
var M;
(function (e) {
  ((e[(e.NUM = 35)] = `NUM`),
    (e[(e.SEMI = 59)] = `SEMI`),
    (e[(e.EQUALS = 61)] = `EQUALS`),
    (e[(e.ZERO = 48)] = `ZERO`),
    (e[(e.NINE = 57)] = `NINE`),
    (e[(e.LOWER_A = 97)] = `LOWER_A`),
    (e[(e.LOWER_F = 102)] = `LOWER_F`),
    (e[(e.LOWER_X = 120)] = `LOWER_X`),
    (e[(e.LOWER_Z = 122)] = `LOWER_Z`),
    (e[(e.UPPER_A = 65)] = `UPPER_A`),
    (e[(e.UPPER_F = 70)] = `UPPER_F`),
    (e[(e.UPPER_Z = 90)] = `UPPER_Z`));
})((M ||= {}));
var Pu = 32,
  Fu;
(function (e) {
  ((e[(e.VALUE_LENGTH = 49152)] = `VALUE_LENGTH`), (e[(e.BRANCH_LENGTH = 16256)] = `BRANCH_LENGTH`), (e[(e.JUMP_TABLE = 127)] = `JUMP_TABLE`));
})((Fu ||= {}));
function Iu(e) {
  return e >= M.ZERO && e <= M.NINE;
}
function Lu(e) {
  return (e >= M.UPPER_A && e <= M.UPPER_F) || (e >= M.LOWER_A && e <= M.LOWER_F);
}
function Ru(e) {
  return (e >= M.UPPER_A && e <= M.UPPER_Z) || (e >= M.LOWER_A && e <= M.LOWER_Z) || Iu(e);
}
function zu(e) {
  return e === M.EQUALS || Ru(e);
}
var N;
(function (e) {
  ((e[(e.EntityStart = 0)] = `EntityStart`),
    (e[(e.NumericStart = 1)] = `NumericStart`),
    (e[(e.NumericDecimal = 2)] = `NumericDecimal`),
    (e[(e.NumericHex = 3)] = `NumericHex`),
    (e[(e.NamedEntity = 4)] = `NamedEntity`));
})((N ||= {}));
var Bu;
(function (e) {
  ((e[(e.Legacy = 0)] = `Legacy`), (e[(e.Strict = 1)] = `Strict`), (e[(e.Attribute = 2)] = `Attribute`));
})((Bu ||= {}));
var Vu = class {
  constructor(e, t, n) {
    ((this.decodeTree = e),
      (this.emitCodePoint = t),
      (this.errors = n),
      (this.state = N.EntityStart),
      (this.consumed = 1),
      (this.result = 0),
      (this.treeIndex = 0),
      (this.excess = 1),
      (this.decodeMode = Bu.Strict));
  }
  startEntity(e) {
    ((this.decodeMode = e), (this.state = N.EntityStart), (this.result = 0), (this.treeIndex = 0), (this.excess = 1), (this.consumed = 1));
  }
  write(e, t) {
    switch (this.state) {
      case N.EntityStart:
        return e.charCodeAt(t) === M.NUM
          ? ((this.state = N.NumericStart), (this.consumed += 1), this.stateNumericStart(e, t + 1))
          : ((this.state = N.NamedEntity), this.stateNamedEntity(e, t));
      case N.NumericStart:
        return this.stateNumericStart(e, t);
      case N.NumericDecimal:
        return this.stateNumericDecimal(e, t);
      case N.NumericHex:
        return this.stateNumericHex(e, t);
      case N.NamedEntity:
        return this.stateNamedEntity(e, t);
    }
  }
  stateNumericStart(e, t) {
    return t >= e.length
      ? -1
      : (e.charCodeAt(t) | Pu) === M.LOWER_X
        ? ((this.state = N.NumericHex), (this.consumed += 1), this.stateNumericHex(e, t + 1))
        : ((this.state = N.NumericDecimal), this.stateNumericDecimal(e, t));
  }
  addToNumericResult(e, t, n, r) {
    if (t !== n) {
      let i = n - t;
      ((this.result = this.result * r ** +i + parseInt(e.substr(t, i), r)), (this.consumed += i));
    }
  }
  stateNumericHex(e, t) {
    let n = t;
    for (; t < e.length;) {
      let r = e.charCodeAt(t);
      if (Iu(r) || Lu(r)) t += 1;
      else return (this.addToNumericResult(e, n, t, 16), this.emitNumericEntity(r, 3));
    }
    return (this.addToNumericResult(e, n, t, 16), -1);
  }
  stateNumericDecimal(e, t) {
    let n = t;
    for (; t < e.length;) {
      let r = e.charCodeAt(t);
      if (Iu(r)) t += 1;
      else return (this.addToNumericResult(e, n, t, 10), this.emitNumericEntity(r, 2));
    }
    return (this.addToNumericResult(e, n, t, 10), -1);
  }
  emitNumericEntity(e, t) {
    var n;
    if (this.consumed <= t) return ((n = this.errors) == null || n.absenceOfDigitsInNumericCharacterReference(this.consumed), 0);
    if (e === M.SEMI) this.consumed += 1;
    else if (this.decodeMode === Bu.Strict) return 0;
    return (
      this.emitCodePoint(Nu(this.result), this.consumed),
      this.errors && (e !== M.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)),
      this.consumed
    );
  }
  stateNamedEntity(e, t) {
    let { decodeTree: n } = this,
      r = n[this.treeIndex],
      i = (r & Fu.VALUE_LENGTH) >> 14;
    for (; t < e.length; t++, this.excess++) {
      let a = e.charCodeAt(t);
      if (((this.treeIndex = Uu(n, r, this.treeIndex + Math.max(1, i), a)), this.treeIndex < 0))
        return this.result === 0 || (this.decodeMode === Bu.Attribute && (i === 0 || zu(a))) ? 0 : this.emitNotTerminatedNamedEntity();
      if (((r = n[this.treeIndex]), (i = (r & Fu.VALUE_LENGTH) >> 14), i !== 0)) {
        if (a === M.SEMI) return this.emitNamedEntityData(this.treeIndex, i, this.consumed + this.excess);
        this.decodeMode !== Bu.Strict && ((this.result = this.treeIndex), (this.consumed += this.excess), (this.excess = 0));
      }
    }
    return -1;
  }
  emitNotTerminatedNamedEntity() {
    var e;
    let { result: t, decodeTree: n } = this,
      r = (n[t] & Fu.VALUE_LENGTH) >> 14;
    return (this.emitNamedEntityData(t, r, this.consumed), (e = this.errors) == null || e.missingSemicolonAfterCharacterReference(), this.consumed);
  }
  emitNamedEntityData(e, t, n) {
    let { decodeTree: r } = this;
    return (this.emitCodePoint(t === 1 ? r[e] & ~Fu.VALUE_LENGTH : r[e + 1], n), t === 3 && this.emitCodePoint(r[e + 2], n), n);
  }
  end() {
    var e;
    switch (this.state) {
      case N.NamedEntity:
        return this.result !== 0 && (this.decodeMode !== Bu.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
      case N.NumericDecimal:
        return this.emitNumericEntity(0, 2);
      case N.NumericHex:
        return this.emitNumericEntity(0, 3);
      case N.NumericStart:
        return ((e = this.errors) == null || e.absenceOfDigitsInNumericCharacterReference(this.consumed), 0);
      case N.EntityStart:
        return 0;
    }
  }
};
function Hu(e) {
  let t = ``,
    n = new Vu(e, (e) => (t += Mu(e)));
  return function (e, r) {
    let i = 0,
      a = 0;
    for (; (a = e.indexOf(`&`, a)) >= 0;) {
      ((t += e.slice(i, a)), n.startEntity(r));
      let o = n.write(e, a + 1);
      if (o < 0) {
        i = a + n.end();
        break;
      }
      ((i = a + o), (a = o === 0 ? i + 1 : i));
    }
    let o = t + e.slice(i);
    return ((t = ``), o);
  };
}
function Uu(e, t, n, r) {
  let i = (t & Fu.BRANCH_LENGTH) >> 7,
    a = t & Fu.JUMP_TABLE;
  if (i === 0) return a !== 0 && r === a ? n : -1;
  if (a) {
    let t = r - a;
    return t < 0 || t >= i ? -1 : e[n + t] - 1;
  }
  let o = n,
    s = o + i - 1;
  for (; o <= s;) {
    let t = (o + s) >>> 1,
      n = e[t];
    if (n < r) o = t + 1;
    else if (n > r) s = t - 1;
    else return e[t + i];
  }
  return -1;
}
var Wu = Hu(ku);
Hu(Au);
function Gu(e, t = Bu.Legacy) {
  return Wu(e, t);
}
function Ku(e) {
  return Wu(e, Bu.Strict);
}
var qu = t({
  arrayReplaceAt: () => $u,
  asciiTrim: () => xd,
  assign: () => Qu,
  escapeHtml: () => fd,
  escapeRE: () => md,
  fromCodePoint: () => td,
  has: () => Zu,
  isMdAsciiPunct: () => vd,
  isPunctChar: () => gd,
  isPunctCharCode: () => _d,
  isSpace: () => P,
  isString: () => Yu,
  isValidEntityCode: () => ed,
  isWhiteSpace: () => hd,
  lib: () => Sd,
  normalizeReference: () => yd,
  unescapeAll: () => sd,
  unescapeMd: () => od,
});
function Ju(e) {
  return Object.prototype.toString.call(e);
}
function Yu(e) {
  return Ju(e) === `[object String]`;
}
var Xu = Object.prototype.hasOwnProperty;
function Zu(e, t) {
  return Xu.call(e, t);
}
function Qu(e) {
  return (
    Array.prototype.slice.call(arguments, 1).forEach(function (t) {
      if (t) {
        if (typeof t != `object`) throw TypeError(t + `must be object`);
        Object.keys(t).forEach(function (n) {
          e[n] = t[n];
        });
      }
    }),
    e
  );
}
function $u(e, t, n) {
  return [].concat(e.slice(0, t), n, e.slice(t + 1));
}
function ed(e) {
  return !(
    (e >= 55296 && e <= 57343) ||
    (e >= 64976 && e <= 65007) ||
    (e & 65535) == 65535 ||
    (e & 65535) == 65534 ||
    (e >= 0 && e <= 8) ||
    e === 11 ||
    (e >= 14 && e <= 31) ||
    (e >= 127 && e <= 159) ||
    e > 1114111
  );
}
function td(e) {
  if (e > 65535) {
    e -= 65536;
    let t = 55296 + (e >> 10),
      n = 56320 + (e & 1023);
    return String.fromCharCode(t, n);
  }
  return String.fromCharCode(e);
}
var nd = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,
  rd = RegExp(nd.source + `|&([a-z#][a-z0-9]{1,31});`, `gi`),
  id = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;
function ad(e, t) {
  if (t.charCodeAt(0) === 35 && id.test(t)) {
    let n = t[1].toLowerCase() === `x` ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10);
    return ed(n) ? td(n) : e;
  }
  let n = Gu(e);
  return n === e ? e : n;
}
function od(e) {
  return e.indexOf(`\\`) < 0 ? e : e.replace(nd, `$1`);
}
function sd(e) {
  return e.indexOf(`\\`) < 0 && e.indexOf(`&`) < 0
    ? e
    : e.replace(rd, function (e, t, n) {
        return t || ad(e, n);
      });
}
var cd = /[&<>"]/,
  ld = /[&<>"]/g,
  ud = { "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` };
function dd(e) {
  return ud[e];
}
function fd(e) {
  return cd.test(e) ? e.replace(ld, dd) : e;
}
var pd = /[.?*+^$[\]\\(){}|-]/g;
function md(e) {
  return e.replace(pd, `\\$&`);
}
function P(e) {
  switch (e) {
    case 9:
    case 32:
      return !0;
  }
  return !1;
}
function hd(e) {
  if (e >= 8192 && e <= 8202) return !0;
  switch (e) {
    case 9:
    case 10:
    case 11:
    case 12:
    case 13:
    case 32:
    case 160:
    case 5760:
    case 8239:
    case 8287:
    case 12288:
      return !0;
  }
  return !1;
}
function gd(e) {
  return Tu.test(e) || Eu.test(e);
}
function _d(e) {
  return gd(td(e));
}
function vd(e) {
  switch (e) {
    case 33:
    case 34:
    case 35:
    case 36:
    case 37:
    case 38:
    case 39:
    case 40:
    case 41:
    case 42:
    case 43:
    case 44:
    case 45:
    case 46:
    case 47:
    case 58:
    case 59:
    case 60:
    case 61:
    case 62:
    case 63:
    case 64:
    case 91:
    case 92:
    case 93:
    case 94:
    case 95:
    case 96:
    case 123:
    case 124:
    case 125:
    case 126:
      return !0;
    default:
      return !1;
  }
}
function yd(e) {
  return ((e = e.trim().replace(/\s+/g, ` `)), e.toLowerCase().toUpperCase());
}
function bd(e) {
  return e === 32 || e === 9 || e === 10 || e === 13;
}
function xd(e) {
  let t = 0;
  for (; t < e.length && bd(e.charCodeAt(t)); t++);
  let n = e.length - 1;
  for (; n >= t && bd(e.charCodeAt(n)); n--);
  return e.slice(t, n + 1);
}
var Sd = { mdurl: xu, ucmicro: Ou };
function Cd(e, t, n) {
  let r,
    i,
    a,
    o,
    s = e.posMax,
    c = e.pos;
  for (e.pos = t + 1, r = 1; e.pos < s;) {
    if (((a = e.src.charCodeAt(e.pos)), a === 93 && (r--, r === 0))) {
      i = !0;
      break;
    }
    if (((o = e.pos), e.md.inline.skipToken(e), a === 91)) {
      if (o === e.pos - 1) r++;
      else if (n) return ((e.pos = c), -1);
    }
  }
  let l = -1;
  return (i && (l = e.pos), (e.pos = c), l);
}
function wd(e, t, n) {
  let r,
    i = t,
    a = { ok: !1, pos: 0, str: `` };
  if (e.charCodeAt(i) === 60) {
    for (i++; i < n;) {
      if (((r = e.charCodeAt(i)), r === 10 || r === 60)) return a;
      if (r === 62) return ((a.pos = i + 1), (a.str = sd(e.slice(t + 1, i))), (a.ok = !0), a);
      r === 92 && i + 1 < n ? (i += 2) : i++;
    }
    return a;
  }
  let o = 0;
  for (; i < n && ((r = e.charCodeAt(i)), !(r === 32 || r < 32 || r === 127));)
    if (r === 92 && i + 1 < n) {
      if (e.charCodeAt(i + 1) === 32) {
        i++;
        continue;
      }
      i += 2;
    } else {
      if (r === 40 && (o++, o > 32)) return a;
      if (r === 41) {
        if (o === 0) break;
        o--;
      }
      i++;
    }
  return (t === i || o !== 0 || ((a.str = sd(e.slice(t, i))), (a.pos = i), (a.ok = !0)), a);
}
function Td(e, t, n, r) {
  let i,
    a = t,
    o = { ok: !1, can_continue: !1, pos: 0, str: ``, marker: 0 };
  if (r) ((o.str = r.str), (o.marker = r.marker));
  else {
    if (a >= n) return o;
    let r = e.charCodeAt(a);
    if (r !== 34 && r !== 39 && r !== 40) return o;
    (t++, a++, r === 40 && (r = 41), (o.marker = r));
  }
  for (; a < n;) {
    if (((i = e.charCodeAt(a)), i === o.marker)) return ((o.pos = a + 1), (o.str += sd(e.slice(t, a))), (o.ok = !0), o);
    if (i === 40 && o.marker === 41) return o;
    (i === 92 && a + 1 < n && a++, a++);
  }
  return ((o.can_continue = !0), (o.str += sd(e.slice(t, a))), o);
}
var Ed = t({ parseLinkDestination: () => wd, parseLinkLabel: () => Cd, parseLinkTitle: () => Td }),
  Dd = {};
((Dd.code_inline = function (e, t, n, r, i) {
  let a = e[t];
  return `<code` + i.renderAttrs(a) + `>` + fd(a.content) + `</code>`;
}),
  (Dd.code_block = function (e, t, n, r, i) {
    let a = e[t];
    return (
      `<pre` +
      i.renderAttrs(a) +
      `><code>` +
      fd(e[t].content) +
      `</code></pre>
`
    );
  }),
  (Dd.fence = function (e, t, n, r, i) {
    let a = e[t],
      o = a.info ? sd(a.info).trim() : ``,
      s = ``,
      c = ``;
    if (o) {
      let e = o.split(/(\s+)/g);
      ((s = e[0]), (c = e.slice(2).join(``)));
    }
    let l;
    if (((l = (n.highlight && n.highlight(a.content, s, c)) || fd(a.content)), l.indexOf(`<pre`) === 0))
      return (
        l +
        `
`
      );
    if (o) {
      let e = a.attrIndex(`class`),
        t = a.attrs ? a.attrs.slice() : [];
      e < 0 ? t.push([`class`, n.langPrefix + s]) : ((t[e] = t[e].slice()), (t[e][1] += ` ` + n.langPrefix + s));
      let r = { attrs: t };
      return `<pre><code${i.renderAttrs(r)}>${l}</code></pre>\n`;
    }
    return `<pre><code${i.renderAttrs(a)}>${l}</code></pre>\n`;
  }),
  (Dd.image = function (e, t, n, r, i) {
    let a = e[t];
    return ((a.attrs[a.attrIndex(`alt`)][1] = i.renderInlineAsText(a.children, n, r)), i.renderToken(e, t, n));
  }),
  (Dd.hardbreak = function (e, t, n) {
    return n.xhtmlOut
      ? `<br />
`
      : `<br>
`;
  }),
  (Dd.softbreak = function (e, t, n) {
    return n.breaks
      ? n.xhtmlOut
        ? `<br />
`
        : `<br>
`
      : `
`;
  }),
  (Dd.text = function (e, t) {
    return fd(e[t].content);
  }),
  (Dd.html_block = function (e, t) {
    return e[t].content;
  }),
  (Dd.html_inline = function (e, t) {
    return e[t].content;
  }));
function Od() {
  this.rules = Qu({}, Dd);
}
((Od.prototype.renderAttrs = function (e) {
  let t, n, r;
  if (!e.attrs) return ``;
  for (r = ``, t = 0, n = e.attrs.length; t < n; t++) r += ` ` + fd(e.attrs[t][0]) + `="` + fd(e.attrs[t][1]) + `"`;
  return r;
}),
  (Od.prototype.renderToken = function (e, t, n) {
    let r = e[t],
      i = ``;
    if (r.hidden) return ``;
    (r.block &&
      r.nesting !== -1 &&
      t &&
      e[t - 1].hidden &&
      (i += `
`),
      (i += (r.nesting === -1 ? `</` : `<`) + r.tag),
      (i += this.renderAttrs(r)),
      r.nesting === 0 && n.xhtmlOut && (i += ` /`));
    let a = !1;
    if (r.block && ((a = !0), r.nesting === 1 && t + 1 < e.length)) {
      let n = e[t + 1];
      (n.type === `inline` || n.hidden || (n.nesting === -1 && n.tag === r.tag)) && (a = !1);
    }
    return (
      (i += a
        ? `>
`
        : `>`),
      i
    );
  }),
  (Od.prototype.renderInline = function (e, t, n) {
    let r = ``,
      i = this.rules;
    for (let a = 0, o = e.length; a < o; a++) {
      let o = e[a].type;
      i[o] === void 0 ? (r += this.renderToken(e, a, t)) : (r += i[o](e, a, t, n, this));
    }
    return r;
  }),
  (Od.prototype.renderInlineAsText = function (e, t, n) {
    let r = ``;
    for (let i = 0, a = e.length; i < a; i++)
      switch (e[i].type) {
        case `text`:
          r += e[i].content;
          break;
        case `image`:
          r += this.renderInlineAsText(e[i].children, t, n);
          break;
        case `html_inline`:
        case `html_block`:
          r += e[i].content;
          break;
        case `softbreak`:
        case `hardbreak`:
          r += `
`;
      }
    return r;
  }),
  (Od.prototype.render = function (e, t, n) {
    let r = ``,
      i = this.rules;
    for (let a = 0, o = e.length; a < o; a++) {
      let o = e[a].type;
      o === `inline` ? (r += this.renderInline(e[a].children, t, n)) : i[o] === void 0 ? (r += this.renderToken(e, a, t, n)) : (r += i[o](e, a, t, n, this));
    }
    return r;
  }));
function kd() {
  ((this.__rules__ = []), (this.__cache__ = null));
}
((kd.prototype.__find__ = function (e) {
  for (let t = 0; t < this.__rules__.length; t++) if (this.__rules__[t].name === e) return t;
  return -1;
}),
  (kd.prototype.__compile__ = function () {
    let e = this,
      t = [``];
    (e.__rules__.forEach(function (e) {
      e.enabled &&
        e.alt.forEach(function (e) {
          t.indexOf(e) < 0 && t.push(e);
        });
    }),
      (e.__cache__ = {}),
      t.forEach(function (t) {
        ((e.__cache__[t] = []),
          e.__rules__.forEach(function (n) {
            n.enabled && ((t && n.alt.indexOf(t) < 0) || e.__cache__[t].push(n.fn));
          }));
      }));
  }),
  (kd.prototype.at = function (e, t, n) {
    let r = this.__find__(e),
      i = n || {};
    if (r === -1) throw Error(`Parser rule not found: ` + e);
    ((this.__rules__[r].fn = t), (this.__rules__[r].alt = i.alt || []), (this.__cache__ = null));
  }),
  (kd.prototype.before = function (e, t, n, r) {
    let i = this.__find__(e),
      a = r || {};
    if (i === -1) throw Error(`Parser rule not found: ` + e);
    (this.__rules__.splice(i, 0, { name: t, enabled: !0, fn: n, alt: a.alt || [] }), (this.__cache__ = null));
  }),
  (kd.prototype.after = function (e, t, n, r) {
    let i = this.__find__(e),
      a = r || {};
    if (i === -1) throw Error(`Parser rule not found: ` + e);
    (this.__rules__.splice(i + 1, 0, { name: t, enabled: !0, fn: n, alt: a.alt || [] }), (this.__cache__ = null));
  }),
  (kd.prototype.push = function (e, t, n) {
    let r = n || {};
    (this.__rules__.push({ name: e, enabled: !0, fn: t, alt: r.alt || [] }), (this.__cache__ = null));
  }),
  (kd.prototype.enable = function (e, t) {
    Array.isArray(e) || (e = [e]);
    let n = [];
    return (
      e.forEach(function (e) {
        let r = this.__find__(e);
        if (r < 0) {
          if (t) return;
          throw Error(`Rules manager: invalid rule name ` + e);
        }
        ((this.__rules__[r].enabled = !0), n.push(e));
      }, this),
      (this.__cache__ = null),
      n
    );
  }),
  (kd.prototype.enableOnly = function (e, t) {
    (Array.isArray(e) || (e = [e]),
      this.__rules__.forEach(function (e) {
        e.enabled = !1;
      }),
      this.enable(e, t));
  }),
  (kd.prototype.disable = function (e, t) {
    Array.isArray(e) || (e = [e]);
    let n = [];
    return (
      e.forEach(function (e) {
        let r = this.__find__(e);
        if (r < 0) {
          if (t) return;
          throw Error(`Rules manager: invalid rule name ` + e);
        }
        ((this.__rules__[r].enabled = !1), n.push(e));
      }, this),
      (this.__cache__ = null),
      n
    );
  }),
  (kd.prototype.getRules = function (e) {
    return (this.__cache__ === null && this.__compile__(), this.__cache__[e] || []);
  }));
function Ad(e, t, n) {
  ((this.type = e),
    (this.tag = t),
    (this.attrs = null),
    (this.map = null),
    (this.nesting = n),
    (this.level = 0),
    (this.children = null),
    (this.content = ``),
    (this.markup = ``),
    (this.info = ``),
    (this.meta = null),
    (this.block = !1),
    (this.hidden = !1));
}
((Ad.prototype.attrIndex = function (e) {
  if (!this.attrs) return -1;
  let t = this.attrs;
  for (let n = 0, r = t.length; n < r; n++) if (t[n][0] === e) return n;
  return -1;
}),
  (Ad.prototype.attrPush = function (e) {
    this.attrs ? this.attrs.push(e) : (this.attrs = [e]);
  }),
  (Ad.prototype.attrSet = function (e, t) {
    let n = this.attrIndex(e),
      r = [e, t];
    n < 0 ? this.attrPush(r) : (this.attrs[n] = r);
  }),
  (Ad.prototype.attrGet = function (e) {
    let t = this.attrIndex(e),
      n = null;
    return (t >= 0 && (n = this.attrs[t][1]), n);
  }),
  (Ad.prototype.attrJoin = function (e, t) {
    let n = this.attrIndex(e);
    n < 0 ? this.attrPush([e, t]) : (this.attrs[n][1] = this.attrs[n][1] + ` ` + t);
  }));
function jd(e, t, n) {
  ((this.src = e), (this.env = n), (this.tokens = []), (this.inlineMode = !1), (this.md = t));
}
jd.prototype.Token = Ad;
var Md = /\r\n?|\n/g,
  Nd = /\0/g;
function Pd(e) {
  let t;
  ((t = e.src.replace(
    Md,
    `
`,
  )),
    (t = t.replace(Nd, `�`)),
    (e.src = t));
}
function Fd(e) {
  let t;
  e.inlineMode
    ? ((t = new e.Token(`inline`, ``, 0)), (t.content = e.src), (t.map = [0, 1]), (t.children = []), e.tokens.push(t))
    : e.md.block.parse(e.src, e.md, e.env, e.tokens);
}
function Id(e) {
  let t = e.tokens;
  for (let n = 0, r = t.length; n < r; n++) {
    let r = t[n];
    r.type === `inline` && e.md.inline.parse(r.content, e.md, e.env, r.children);
  }
}
function Ld(e) {
  return /^<a[>\s]/i.test(e);
}
function Rd(e) {
  return /^<\/a\s*>/i.test(e);
}
function zd(e) {
  let t = e.tokens;
  if (e.md.options.linkify)
    for (let n = 0, r = t.length; n < r; n++) {
      if (t[n].type !== `inline` || !e.md.linkify.pretest(t[n].content)) continue;
      let r = t[n].children,
        i = [],
        a = 0;
      for (let t = r.length - 1; t >= 0; t--) {
        let n = r[t];
        if (n.type === `link_close`) for (t--; r[t].level !== n.level && r[t].type !== `link_open`;) t--;
        else if ((n.type === `html_inline` && (Ld(n.content) && a > 0 && a--, Rd(n.content) && a++), !(a > 0) && n.type === `text` && e.md.linkify.test(n.content))) {
          let a = n.content,
            o = e.md.linkify.match(a),
            s = [],
            c = n.level,
            l = 0;
          o.length > 0 && o[0].index === 0 && t > 0 && r[t - 1].type === `text_special` && (o = o.slice(1));
          for (let t = 0; t < o.length; t++) {
            let n = o[t].url,
              r = e.md.normalizeLink(n);
            if (!e.md.validateLink(r)) continue;
            let i = o[t].text;
            i = o[t].schema
              ? o[t].schema === `mailto:` && !/^mailto:/i.test(i)
                ? e.md.normalizeLinkText(`mailto:` + i).replace(/^mailto:/, ``)
                : e.md.normalizeLinkText(i)
              : e.md.normalizeLinkText(`http://` + i).replace(/^http:\/\//, ``);
            let u = o[t].index;
            if (u > l) {
              let t = new e.Token(`text`, ``, 0);
              ((t.content = a.slice(l, u)), (t.level = c), s.push(t));
            }
            let d = new e.Token(`link_open`, `a`, 1);
            ((d.attrs = [[`href`, r]]), (d.level = c++), (d.markup = `linkify`), (d.info = `auto`), s.push(d));
            let f = new e.Token(`text`, ``, 0);
            ((f.content = i), (f.level = c), s.push(f));
            let p = new e.Token(`link_close`, `a`, -1);
            ((p.level = --c), (p.markup = `linkify`), (p.info = `auto`), s.push(p), (l = o[t].lastIndex));
          }
          if (l < a.length) {
            let t = new e.Token(`text`, ``, 0);
            ((t.content = a.slice(l)), (t.level = c), s.push(t));
          }
          i.push({ index: t, nodes: s });
        }
      }
      if (i.length > 0) {
        let e = r.length;
        for (let t of i) e += t.nodes.length - 1;
        let a = Array(e),
          o = 0,
          s = 0;
        i.reverse();
        for (let e = 0; e < r.length; e++) {
          let t = i[o];
          if (t?.index === e) {
            for (let e of t.nodes) a[s++] = e;
            o++;
          } else a[s++] = r[e];
        }
        t[n].children = a;
      }
    }
}
var Bd = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/,
  Vd = /\((c|tm|r)\)/i,
  Hd = /\((c|tm|r)\)/gi,
  Ud = { c: `©`, r: `®`, tm: `™` };
function Wd(e, t) {
  return Ud[t.toLowerCase()];
}
function Gd(e) {
  let t = 0;
  for (let n = e.length - 1; n >= 0; n--) {
    let r = e[n];
    (r.type === `text` && !t && (r.content = r.content.replace(Hd, Wd)),
      r.type === `link_open` && r.info === `auto` && t--,
      r.type === `link_close` && r.info === `auto` && t++);
  }
}
function Kd(e) {
  let t = 0;
  for (let n = e.length - 1; n >= 0; n--) {
    let r = e[n];
    (r.type === `text` &&
      !t &&
      Bd.test(r.content) &&
      (r.content = r.content
        .replace(/\+-/g, `±`)
        .replace(/\.{2,}/g, `…`)
        .replace(/([?!])…/g, `$1..`)
        .replace(/([?!]){4,}/g, `$1$1$1`)
        .replace(/,{2,}/g, `,`)
        .replace(/(^|[^-])---(?=[^-]|$)/gm, `$1—`)
        .replace(/(^|\s)--(?=\s|$)/gm, `$1–`)
        .replace(/(^|[^-\s])--(?=[^-\s]|$)/gm, `$1–`)),
      r.type === `link_open` && r.info === `auto` && t--,
      r.type === `link_close` && r.info === `auto` && t++);
  }
}
function qd(e) {
  let t;
  if (e.md.options.typographer)
    for (t = e.tokens.length - 1; t >= 0; t--)
      e.tokens[t].type === `inline` && (Vd.test(e.tokens[t].content) && Gd(e.tokens[t].children), Bd.test(e.tokens[t].content) && Kd(e.tokens[t].children));
}
var Jd = /['"]/,
  Yd = /['"]/g,
  Xd = `’`,
  Zd = 1e3;
function Qd(e, t, n) {
  for (; e.length > n;) {
    let n = e.pop();
    n.isSingleQuote ? (t.single = n.prevSameQuoteIdx) : (t.double = n.prevSameQuoteIdx);
  }
}
function $d(e, t, n, r) {
  (e[t] || (e[t] = []), e[t].push({ pos: n, ch: r }));
}
function ef(e, t) {
  let n = ``,
    r = 0;
  t.sort((e, t) => e.pos - t.pos);
  for (let i = 0; i < t.length; i++) {
    let a = t[i];
    ((n += e.slice(r, a.pos) + a.ch), (r = a.pos + 1));
  }
  return n + e.slice(r);
}
function tf(e, t) {
  let n,
    r = [],
    i = { single: -1, double: -1 },
    a = {};
  for (let o = 0; o < e.length; o++) {
    let s = e[o],
      c = e[o].level;
    for (n = r.length - 1; n >= 0 && !(r[n].level <= c); n--);
    if ((Qd(r, i, n + 1), s.type !== `text`)) continue;
    let l = s.content,
      u = 0,
      d = l.length;
    OUTER: for (; u < d;) {
      Yd.lastIndex = u;
      let s = Yd.exec(l);
      if (!s) break;
      let f = !0,
        p = !0;
      u = s.index + 1;
      let m = s[0] === `'`,
        h = 32;
      if (s.index - 1 >= 0) h = l.charCodeAt(s.index - 1);
      else
        for (n = o - 1; n >= 0 && e[n].type !== `softbreak` && e[n].type !== `hardbreak`; n--)
          if (e[n].content) {
            h = e[n].content.charCodeAt(e[n].content.length - 1);
            break;
          }
      let g = 32;
      if (u < d) g = l.charCodeAt(u);
      else
        for (n = o + 1; n < e.length && e[n].type !== `softbreak` && e[n].type !== `hardbreak`; n++)
          if (e[n].content) {
            g = e[n].content.charCodeAt(0);
            break;
          }
      let _ = vd(h) || _d(h),
        v = vd(g) || _d(g),
        y = hd(h),
        ee = hd(g);
      if (
        (ee ? (f = !1) : v && (y || _ || (f = !1)),
        y ? (p = !1) : _ && (ee || v || (p = !1)),
        g === 34 && s[0] === `"` && h >= 48 && h <= 57 && (p = f = !1),
        f && p && ((f = _), (p = v)),
        !f && !p)
      )
        m && $d(a, o, s.index, Xd);
      else {
        if (p && ((n = m ? i.single : i.double), n >= 0 && r[n].level === c)) {
          let e = r[n],
            c,
            l;
          (m ? ((c = t.md.options.quotes[2]), (l = t.md.options.quotes[3])) : ((c = t.md.options.quotes[0]), (l = t.md.options.quotes[1])),
            $d(a, o, s.index, l),
            $d(a, e.tokenIdx, e.contentPos, c),
            Qd(r, i, n));
          continue OUTER;
        }
        if (f) {
          if (r.length >= Zd) return;
          (r.push({ tokenIdx: o, contentPos: s.index, isSingleQuote: m, level: c, prevSameQuoteIdx: m ? i.single : i.double }),
            m ? (i.single = r.length - 1) : (i.double = r.length - 1));
        } else p && m && $d(a, o, s.index, Xd);
      }
    }
  }
  Object.keys(a).forEach(function (t) {
    e[t].content = ef(e[t].content, a[t]);
  });
}
function nf(e) {
  if (e.md.options.typographer)
    for (let t = e.tokens.length - 1; t >= 0; t--) e.tokens[t].type === `inline` && Jd.test(e.tokens[t].content) && tf(e.tokens[t].children, e);
}
function rf(e) {
  let t,
    n,
    r = e.tokens,
    i = r.length;
  for (let e = 0; e < i; e++) {
    if (r[e].type !== `inline`) continue;
    let i = r[e].children,
      a = i.length;
    for (t = 0; t < a; t++) i[t].type === `text_special` && (i[t].type = `text`);
    for (t = n = 0; t < a; t++)
      i[t].type === `text` && t + 1 < a && i[t + 1].type === `text` ? (i[t + 1].content = i[t].content + i[t + 1].content) : (t !== n && (i[n] = i[t]), n++);
    t !== n && (i.length = n);
  }
}
var af = [
  [`normalize`, Pd],
  [`block`, Fd],
  [`inline`, Id],
  [`linkify`, zd],
  [`replacements`, qd],
  [`smartquotes`, nf],
  [`text_join`, rf],
];
function of() {
  this.ruler = new kd();
  for (let e = 0; e < af.length; e++) this.ruler.push(af[e][0], af[e][1]);
}
((of.prototype.process = function (e) {
  let t = this.ruler.getRules(``);
  for (let n = 0, r = t.length; n < r; n++) t[n](e);
}),
  (of.prototype.State = jd));
function sf(e, t, n, r) {
  ((this.src = e),
    (this.md = t),
    (this.env = n),
    (this.tokens = r),
    (this.bMarks = []),
    (this.eMarks = []),
    (this.tShift = []),
    (this.sCount = []),
    (this.bsCount = []),
    (this.blkIndent = 0),
    (this.line = 0),
    (this.lineMax = 0),
    (this.tight = !1),
    (this.ddIndent = -1),
    (this.listIndent = -1),
    (this.parentType = `root`),
    (this.level = 0));
  let i = this.src;
  for (let e = 0, t = 0, n = 0, r = 0, a = i.length, o = !1; t < a; t++) {
    let s = i.charCodeAt(t);
    if (!o) {
      if (P(s)) {
        (n++, s === 9 ? (r += 4 - (r % 4)) : r++);
        continue;
      }
      o = !0;
    }
    (s === 10 || t === a - 1) &&
      (s !== 10 && t++,
      this.bMarks.push(e),
      this.eMarks.push(t),
      this.tShift.push(n),
      this.sCount.push(r),
      this.bsCount.push(0),
      (o = !1),
      (n = 0),
      (r = 0),
      (e = t + 1));
  }
  (this.bMarks.push(i.length), this.eMarks.push(i.length), this.tShift.push(0), this.sCount.push(0), this.bsCount.push(0), (this.lineMax = this.bMarks.length - 1));
}
((sf.prototype.push = function (e, t, n) {
  let r = new Ad(e, t, n);
  return ((r.block = !0), n < 0 && this.level--, (r.level = this.level), n > 0 && this.level++, this.tokens.push(r), r);
}),
  (sf.prototype.isEmpty = function (e) {
    return this.bMarks[e] + this.tShift[e] >= this.eMarks[e];
  }),
  (sf.prototype.skipEmptyLines = function (e) {
    for (let t = this.lineMax; e < t && !(this.bMarks[e] + this.tShift[e] < this.eMarks[e]); e++);
    return e;
  }),
  (sf.prototype.skipSpaces = function (e) {
    for (let t = this.src.length; e < t && P(this.src.charCodeAt(e)); e++);
    return e;
  }),
  (sf.prototype.skipSpacesBack = function (e, t) {
    if (e <= t) return e;
    for (; e > t;) if (!P(this.src.charCodeAt(--e))) return e + 1;
    return e;
  }),
  (sf.prototype.skipChars = function (e, t) {
    for (let n = this.src.length; e < n && this.src.charCodeAt(e) === t; e++);
    return e;
  }),
  (sf.prototype.skipCharsBack = function (e, t, n) {
    if (e <= n) return e;
    for (; e > n;) if (t !== this.src.charCodeAt(--e)) return e + 1;
    return e;
  }),
  (sf.prototype.getLines = function (e, t, n, r) {
    if (e >= t) return ``;
    let i = Array(t - e);
    for (let a = 0, o = e; o < t; o++, a++) {
      let e = 0,
        s = this.bMarks[o],
        c = s,
        l;
      for (l = o + 1 < t || r ? this.eMarks[o] + 1 : this.eMarks[o]; c < l && e < n;) {
        let t = this.src.charCodeAt(c);
        if (P(t)) t === 9 ? (e += 4 - ((e + this.bsCount[o]) % 4)) : e++;
        else if (c - s < this.tShift[o]) e++;
        else break;
        c++;
      }
      e > n ? (i[a] = Array(e - n + 1).join(` `) + this.src.slice(c, l)) : (i[a] = this.src.slice(c, l));
    }
    return i.join(``);
  }),
  (sf.prototype.Token = Ad));
var cf = 65536;
function lf(e, t) {
  let n = e.bMarks[t] + e.tShift[t],
    r = e.eMarks[t];
  return e.src.slice(n, r);
}
function uf(e) {
  let t = [],
    n = e.length,
    r = 0,
    i = e.charCodeAt(r),
    a = !1,
    o = 0,
    s = ``;
  for (; r < n;)
    (i === 124 && (a ? ((s += e.substring(o, r - 1)), (o = r)) : (t.push(s + e.substring(o, r)), (s = ``), (o = r + 1))), (a = i === 92), r++, (i = e.charCodeAt(r)));
  return (t.push(s + e.substring(o)), t);
}
function df(e, t, n, r) {
  if (t + 2 > n) return !1;
  let i = t + 1;
  if (e.sCount[i] < e.blkIndent || e.sCount[i] - e.blkIndent >= 4) return !1;
  let a = e.bMarks[i] + e.tShift[i];
  if (a >= e.eMarks[i]) return !1;
  let o = e.src.charCodeAt(a++);
  if ((o !== 124 && o !== 45 && o !== 58) || a >= e.eMarks[i]) return !1;
  let s = e.src.charCodeAt(a++);
  if ((s !== 124 && s !== 45 && s !== 58 && !P(s)) || (o === 45 && P(s))) return !1;
  for (; a < e.eMarks[i];) {
    let t = e.src.charCodeAt(a);
    if (t !== 124 && t !== 45 && t !== 58 && !P(t)) return !1;
    a++;
  }
  let c = lf(e, t + 1),
    l = c.split(`|`),
    u = [];
  for (let e = 0; e < l.length; e++) {
    let t = l[e].trim();
    if (!t) {
      if (e === 0 || e === l.length - 1) continue;
      return !1;
    }
    if (!/^:?-+:?$/.test(t)) return !1;
    t.charCodeAt(t.length - 1) === 58 ? u.push(t.charCodeAt(0) === 58 ? `center` : `right`) : t.charCodeAt(0) === 58 ? u.push(`left`) : u.push(``);
  }
  if (((c = lf(e, t).trim()), c.indexOf(`|`) === -1 || e.sCount[t] - e.blkIndent >= 4)) return !1;
  ((l = uf(c)), l.length && l[0] === `` && l.shift(), l.length && l[l.length - 1] === `` && l.pop());
  let d = l.length;
  if (d === 0 || d !== u.length) return !1;
  if (r) return !0;
  let f = e.parentType;
  e.parentType = `table`;
  let p = e.md.block.ruler.getRules(`blockquote`),
    m = e.push(`table_open`, `table`, 1),
    h = [t, 0];
  m.map = h;
  let g = e.push(`thead_open`, `thead`, 1);
  g.map = [t, t + 1];
  let _ = e.push(`tr_open`, `tr`, 1);
  _.map = [t, t + 1];
  for (let t = 0; t < l.length; t++) {
    let n = e.push(`th_open`, `th`, 1);
    u[t] && (n.attrs = [[`style`, `text-align:` + u[t]]]);
    let r = e.push(`inline`, ``, 0);
    ((r.content = l[t].trim()), (r.children = []), e.push(`th_close`, `th`, -1));
  }
  (e.push(`tr_close`, `tr`, -1), e.push(`thead_close`, `thead`, -1));
  let v,
    y = 0;
  for (i = t + 2; i < n && !(e.sCount[i] < e.blkIndent); i++) {
    let r = !1;
    for (let t = 0, a = p.length; t < a; t++)
      if (p[t](e, i, n, !0)) {
        r = !0;
        break;
      }
    if (
      r ||
      ((c = lf(e, i).trim()), !c) ||
      e.sCount[i] - e.blkIndent >= 4 ||
      ((l = uf(c)), l.length && l[0] === `` && l.shift(), l.length && l[l.length - 1] === `` && l.pop(), (y += d - l.length), y > cf)
    )
      break;
    if (i === t + 2) {
      let n = e.push(`tbody_open`, `tbody`, 1);
      n.map = v = [t + 2, 0];
    }
    let a = e.push(`tr_open`, `tr`, 1);
    a.map = [i, i + 1];
    for (let t = 0; t < d; t++) {
      let n = e.push(`td_open`, `td`, 1);
      u[t] && (n.attrs = [[`style`, `text-align:` + u[t]]]);
      let r = e.push(`inline`, ``, 0);
      ((r.content = l[t] ? l[t].trim() : ``), (r.children = []), e.push(`td_close`, `td`, -1));
    }
    e.push(`tr_close`, `tr`, -1);
  }
  return (v && (e.push(`tbody_close`, `tbody`, -1), (v[1] = i)), e.push(`table_close`, `table`, -1), (h[1] = i), (e.parentType = f), (e.line = i), !0);
}
function ff(e, t, n) {
  if (e.sCount[t] - e.blkIndent < 4) return !1;
  let r = t + 1,
    i = r;
  for (; r < n;)
    if (e.isEmpty(r)) r++;
    else if (e.sCount[r] - e.blkIndent >= 4) (r++, (i = r));
    else break;
  e.line = i;
  let a = e.push(`code_block`, `code`, 0);
  return (
    (a.content =
      e.getLines(t, i, 4 + e.blkIndent, !1) +
      `
`),
    (a.map = [t, e.line]),
    !0
  );
}
function pf(e, t, n, r) {
  let i = e.bMarks[t] + e.tShift[t],
    a = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4 || i + 3 > a) return !1;
  let o = e.src.charCodeAt(i);
  if (o !== 126 && o !== 96) return !1;
  let s = i;
  i = e.skipChars(i, o);
  let c = i - s;
  if (c < 3) return !1;
  let l = e.src.slice(s, i),
    u = e.src.slice(i, a);
  if (o === 96 && u.indexOf(String.fromCharCode(o)) >= 0) return !1;
  if (r) return !0;
  let d = t,
    f = !1;
  for (; d++, !(d >= n || ((i = s = e.bMarks[d] + e.tShift[d]), (a = e.eMarks[d]), i < a && e.sCount[d] < e.blkIndent));)
    if (e.src.charCodeAt(i) === o && !(e.sCount[d] - e.blkIndent >= 4) && ((i = e.skipChars(i, o)), !(i - s < c) && ((i = e.skipSpaces(i)), !(i < a)))) {
      f = !0;
      break;
    }
  ((c = e.sCount[t]), (e.line = d + +!!f));
  let p = e.push(`fence`, `code`, 0);
  return ((p.info = u), (p.content = e.getLines(t + 1, d, c, !0)), (p.markup = l), (p.map = [t, e.line]), !0);
}
function mf(e, t, n, r) {
  let i = e.bMarks[t] + e.tShift[t],
    a = e.eMarks[t],
    o = e.lineMax;
  if (e.sCount[t] - e.blkIndent >= 4 || e.src.charCodeAt(i) !== 62) return !1;
  if (r) return !0;
  let s = [],
    c = [],
    l = [],
    u = [],
    d = e.md.block.ruler.getRules(`blockquote`),
    f = e.parentType;
  e.parentType = `blockquote`;
  let p = !1,
    m;
  for (m = t; m < n; m++) {
    let t = e.sCount[m] < e.blkIndent;
    if (((i = e.bMarks[m] + e.tShift[m]), (a = e.eMarks[m]), i >= a)) break;
    if (e.src.charCodeAt(i++) === 62 && !t) {
      let t = e.sCount[m] + 1,
        n,
        r;
      e.src.charCodeAt(i) === 32
        ? (i++, t++, (r = !1), (n = !0))
        : e.src.charCodeAt(i) === 9
          ? ((n = !0), (e.bsCount[m] + t) % 4 == 3 ? (i++, t++, (r = !1)) : (r = !0))
          : (n = !1);
      let o = t;
      for (s.push(e.bMarks[m]), e.bMarks[m] = i; i < a;) {
        let t = e.src.charCodeAt(i);
        if (P(t)) t === 9 ? (o += 4 - ((o + e.bsCount[m] + +!!r) % 4)) : o++;
        else break;
        i++;
      }
      ((p = i >= a),
        c.push(e.bsCount[m]),
        (e.bsCount[m] = e.sCount[m] + 1 + +!!n),
        l.push(e.sCount[m]),
        (e.sCount[m] = o - t),
        u.push(e.tShift[m]),
        (e.tShift[m] = i - e.bMarks[m]));
      continue;
    }
    if (p) break;
    let r = !1;
    for (let t = 0, i = d.length; t < i; t++)
      if (d[t](e, m, n, !0)) {
        r = !0;
        break;
      }
    if (r) {
      ((e.lineMax = m), e.blkIndent !== 0 && (s.push(e.bMarks[m]), c.push(e.bsCount[m]), u.push(e.tShift[m]), l.push(e.sCount[m]), (e.sCount[m] -= e.blkIndent)));
      break;
    }
    (s.push(e.bMarks[m]), c.push(e.bsCount[m]), u.push(e.tShift[m]), l.push(e.sCount[m]), (e.sCount[m] = -1));
  }
  let h = e.blkIndent;
  e.blkIndent = 0;
  let g = e.push(`blockquote_open`, `blockquote`, 1);
  g.markup = `>`;
  let _ = [t, 0];
  ((g.map = _), e.md.block.tokenize(e, t, m));
  let v = e.push(`blockquote_close`, `blockquote`, -1);
  ((v.markup = `>`), (e.lineMax = o), (e.parentType = f), (_[1] = e.line));
  for (let n = 0; n < u.length; n++) ((e.bMarks[n + t] = s[n]), (e.tShift[n + t] = u[n]), (e.sCount[n + t] = l[n]), (e.bsCount[n + t] = c[n]));
  return ((e.blkIndent = h), !0);
}
function hf(e, t, n, r) {
  let i = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4) return !1;
  let a = e.bMarks[t] + e.tShift[t],
    o = e.src.charCodeAt(a++);
  if (o !== 42 && o !== 45 && o !== 95) return !1;
  let s = 1;
  for (; a < i;) {
    let t = e.src.charCodeAt(a++);
    if (t !== o && !P(t)) return !1;
    t === o && s++;
  }
  if (s < 3) return !1;
  if (r) return !0;
  e.line = t + 1;
  let c = e.push(`hr`, `hr`, 0);
  return ((c.map = [t, e.line]), (c.markup = Array(s + 1).join(String.fromCharCode(o))), !0);
}
function gf(e, t) {
  let n = e.eMarks[t],
    r = e.bMarks[t] + e.tShift[t],
    i = e.src.charCodeAt(r++);
  return (i !== 42 && i !== 45 && i !== 43) || (r < n && !P(e.src.charCodeAt(r))) ? -1 : r;
}
function _f(e, t) {
  let n = e.bMarks[t] + e.tShift[t],
    r = e.eMarks[t],
    i = n;
  if (i + 1 >= r) return -1;
  let a = e.src.charCodeAt(i++);
  if (a < 48 || a > 57) return -1;
  for (;;) {
    if (i >= r) return -1;
    if (((a = e.src.charCodeAt(i++)), a >= 48 && a <= 57)) {
      if (i - n >= 10) return -1;
    } else {
      if (a === 41 || a === 46) break;
      return -1;
    }
  }
  return i < r && ((a = e.src.charCodeAt(i)), !P(a)) ? -1 : i;
}
function vf(e, t) {
  let n = e.level + 2;
  for (let r = t + 2, i = e.tokens.length - 2; r < i; r++)
    e.tokens[r].level === n && e.tokens[r].type === `paragraph_open` && ((e.tokens[r + 2].hidden = !0), (e.tokens[r].hidden = !0), (r += 2));
}
function yf(e, t, n, r) {
  let i,
    a,
    o,
    s,
    c = t,
    l = !0;
  if (e.sCount[c] - e.blkIndent >= 4 || (e.listIndent >= 0 && e.sCount[c] - e.listIndent >= 4 && e.sCount[c] < e.blkIndent)) return !1;
  let u = !1;
  r && e.parentType === `paragraph` && e.sCount[c] >= e.blkIndent && (u = !0);
  let d, f, p;
  if ((p = _f(e, c)) >= 0) {
    if (((d = !0), (o = e.bMarks[c] + e.tShift[c]), (f = Number(e.src.slice(o, p - 1))), u && f !== 1)) return !1;
  } else if ((p = gf(e, c)) >= 0) d = !1;
  else return !1;
  if (u && e.skipSpaces(p) >= e.eMarks[c]) return !1;
  if (r) return !0;
  let m = e.src.charCodeAt(p - 1),
    h = e.tokens.length;
  d ? ((s = e.push(`ordered_list_open`, `ol`, 1)), f !== 1 && (s.attrs = [[`start`, f]])) : (s = e.push(`bullet_list_open`, `ul`, 1));
  let g = [c, 0];
  ((s.map = g), (s.markup = String.fromCharCode(m)));
  let _ = !1,
    v = e.md.block.ruler.getRules(`list`),
    y = e.parentType;
  for (e.parentType = `list`; c < n;) {
    ((a = p), (i = e.eMarks[c]));
    let t = e.sCount[c] + p - (e.bMarks[c] + e.tShift[c]),
      r = t;
    for (; a < i;) {
      let t = e.src.charCodeAt(a);
      if (t === 9) r += 4 - ((r + e.bsCount[c]) % 4);
      else if (t === 32) r++;
      else break;
      a++;
    }
    let u = a,
      f;
    ((f = u >= i ? 1 : r - t), f > 4 && (f = 1));
    let h = t + f;
    ((s = e.push(`list_item_open`, `li`, 1)), (s.markup = String.fromCharCode(m)));
    let g = [c, 0];
    ((s.map = g), d && (s.info = e.src.slice(o, p - 1)));
    let y = e.tight,
      ee = e.tShift[c],
      te = e.sCount[c],
      ne = e.listIndent;
    if (
      ((e.listIndent = e.blkIndent),
      (e.blkIndent = h),
      (e.tight = !0),
      (e.tShift[c] = u - e.bMarks[c]),
      (e.sCount[c] = r),
      u >= i && e.isEmpty(c + 1) ? (e.line = Math.min(e.line + 2, n)) : e.md.block.tokenize(e, c, n, !0),
      (!e.tight || _) && (l = !1),
      (_ = e.line - c > 1 && e.isEmpty(e.line - 1)),
      (e.blkIndent = e.listIndent),
      (e.listIndent = ne),
      (e.tShift[c] = ee),
      (e.sCount[c] = te),
      (e.tight = y),
      (s = e.push(`list_item_close`, `li`, -1)),
      (s.markup = String.fromCharCode(m)),
      (c = e.line),
      (g[1] = c),
      c >= n || e.sCount[c] < e.blkIndent || e.sCount[c] - e.blkIndent >= 4)
    )
      break;
    let re = !1;
    for (let t = 0, r = v.length; t < r; t++)
      if (v[t](e, c, n, !0)) {
        re = !0;
        break;
      }
    if (re) break;
    if (d) {
      if (((p = _f(e, c)), p < 0)) break;
      o = e.bMarks[c] + e.tShift[c];
    } else if (((p = gf(e, c)), p < 0)) break;
    if (m !== e.src.charCodeAt(p - 1)) break;
  }
  return (
    (s = d ? e.push(`ordered_list_close`, `ol`, -1) : e.push(`bullet_list_close`, `ul`, -1)),
    (s.markup = String.fromCharCode(m)),
    (g[1] = c),
    (e.line = c),
    (e.parentType = y),
    l && vf(e, h),
    !0
  );
}
var bf = 999;
function xf(e) {
  let t = e.length;
  for (let n = 0; n < e.length - 1; n++) {
    let r = e.charCodeAt(n);
    if (r < 55296 || r > 56319) continue;
    let i = e.charCodeAt(n + 1);
    i >= 56320 && i <= 57343 && (t--, n++);
  }
  return t;
}
function Sf(e, t) {
  return Math.min(e.eMarks[t] + 1, e.src.length);
}
function Cf(e, t) {
  let n = e.lineMax;
  if (t >= n || e.isEmpty(t)) return -1;
  let r = !1;
  if ((e.sCount[t] - e.blkIndent > 3 && (r = !0), e.sCount[t] < 0 && (r = !0), !r)) {
    let r = e.md.block.ruler.getRules(`reference`),
      i = e.parentType;
    e.parentType = `reference`;
    let a = !1;
    for (let i = 0, o = r.length; i < o; i++)
      if (r[i](e, t, n, !0)) {
        a = !0;
        break;
      }
    if (((e.parentType = i), a)) return -1;
  }
  return e.bMarks[t] + e.tShift[t];
}
function wf(e, t, n, r) {
  let i = e.src,
    a = e.bMarks[t] + e.tShift[t],
    o = t + 1;
  if (e.sCount[t] - e.blkIndent >= 4 || i.charCodeAt(a) !== 91) return !1;
  let s = Sf(e, t),
    c = ``,
    l = -1,
    u = ++a;
  for (; a < s;) {
    if (c.length + a - u > bf * 2) return !1;
    let t = i.charCodeAt(a);
    if (t === 91) return !1;
    if (t === 93) {
      l = a;
      break;
    }
    if ((t === 92 && (t = i.charCodeAt(++a)), t === 10 && a < s)) {
      let t = Cf(e, o);
      if (t < 0) return !1;
      ((c += i.slice(u, s)), (a = u = t), (s = Sf(e, o++)));
    } else a++;
  }
  if (l < 0 || i.charCodeAt(l + 1) !== 58 || ((c += i.slice(u, l)), c.length > bf && xf(c) > bf)) return !1;
  for (a = l + 2; a < s;) {
    let t = i.charCodeAt(a);
    if (t === 10) {
      let t = Cf(e, o);
      if (t < 0) break;
      ((a = t), (s = Sf(e, o++)));
    } else if (P(t)) a++;
    else break;
  }
  let d = e.md.helpers.parseLinkDestination(i, a, s);
  if (!d.ok) return !1;
  let f = e.md.normalizeLink(d.str);
  if (!e.md.validateLink(f)) return !1;
  a = d.pos;
  let p = a,
    m = s,
    h = o;
  for (; a < s;) {
    let t = i.charCodeAt(a);
    if (t === 10) {
      let t = Cf(e, o);
      if (t < 0) break;
      ((a = t), (s = Sf(e, o++)));
    } else if (P(t)) a++;
    else break;
  }
  let g = a,
    _ = e.md.helpers.parseLinkTitle(i, a, s);
  for (; _.can_continue;) {
    let t = Cf(e, o);
    if (t < 0) break;
    ((a = t), (s = Sf(e, o++)), (_ = e.md.helpers.parseLinkTitle(i, a, s, _)));
  }
  let v;
  for (g !== p && _.ok ? ((v = _.str), (a = _.pos)) : ((v = ``), (a = p), (s = m), (o = h)); a < s && P(i.charCodeAt(a));) a++;
  if (a < s && i.charCodeAt(a) !== 10 && v) for (v = ``, a = p, s = m, o = h; a < s && P(i.charCodeAt(a));) a++;
  if (a < s && i.charCodeAt(a) !== 10) return !1;
  let y = yd(c);
  return y
    ? (r || (e.env.references === void 0 && (e.env.references = {}), e.env.references[y] === void 0 && (e.env.references[y] = { title: v, href: f }), (e.line = o)), !0)
    : !1;
}
var Tf =
    `address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(
      `.`,
    ),
  Ef = `<[A-Za-z][A-Za-z0-9\\-]*(?:\\s+[a-zA-Z_:][a-zA-Z0-9:._-]*(?:\\s*=\\s*(?:[^"'=<>\`\\x00-\\x20]+|'[^']*'|"[^"]*"))?)*\\s*\\/?>`,
  Df = `<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>`;
RegExp(`^(?:` + Ef + `|` + Df + `|<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->|<[?][\\s\\S]*?[?]>|<![A-Za-z][^>]*>|<!\\[CDATA\\[[\\s\\S]*?\\]\\]>)`);
var Of = RegExp(`^(?:` + Ef + `|` + Df + `)`),
  kf = [
    [/^<(script|pre|style|textarea)(?=(\s|>|$))/i, /<\/(script|pre|style|textarea)>/i, !0],
    [/^<!--/, /-->/, !0],
    [/^<\?/, /\?>/, !0],
    [/^<![A-Za-z]/, />/, !0],
    [/^<!\[CDATA\[/, /\]\]>/, !0],
    [RegExp(`^</?(` + Tf.join(`|`) + `)(?=(\\s|/?>|$))`, `i`), /^$/, !0],
    [RegExp(Of.source + `\\s*$`), /^$/, !1],
  ];
function Af(e, t, n, r) {
  let i = e.bMarks[t] + e.tShift[t],
    a = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4 || !e.md.options.html || e.src.charCodeAt(i) !== 60) return !1;
  let o = e.src.slice(i, a),
    s = 0;
  for (; s < kf.length && !kf[s][0].test(o); s++);
  if (s === kf.length) return !1;
  if (r) return kf[s][2];
  let c = t + 1,
    l = kf[s][1].test(``);
  if (!kf[s][1].test(o)) {
    for (; c < n && !(e.sCount[c] < e.blkIndent && (l || !e.isEmpty(c))); c++)
      if (((i = e.bMarks[c] + e.tShift[c]), (a = e.eMarks[c]), (o = e.src.slice(i, a)), kf[s][1].test(o))) {
        o.length !== 0 && c++;
        break;
      }
  }
  e.line = c;
  let u = e.push(`html_block`, ``, 0);
  return ((u.map = [t, c]), (u.content = e.getLines(t, c, e.blkIndent, !0)), !0);
}
function jf(e, t, n, r) {
  let i = e.bMarks[t] + e.tShift[t],
    a = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4) return !1;
  let o = e.src.charCodeAt(i);
  if (o !== 35 || i >= a) return !1;
  let s = 1;
  for (o = e.src.charCodeAt(++i); o === 35 && i < a && s <= 6;) (s++, (o = e.src.charCodeAt(++i)));
  if (s > 6 || (i < a && !P(o))) return !1;
  if (r) return !0;
  a = e.skipSpacesBack(a, i);
  let c = e.skipCharsBack(a, 35, i);
  (c > i && P(e.src.charCodeAt(c - 1)) && (a = c), (e.line = t + 1));
  let l = e.push(`heading_open`, `h` + String(s), 1);
  ((l.markup = `########`.slice(0, s)), (l.map = [t, e.line]));
  let u = e.push(`inline`, ``, 0);
  ((u.content = xd(e.src.slice(i, a))), (u.map = [t, e.line]), (u.children = []));
  let d = e.push(`heading_close`, `h` + String(s), -1);
  return ((d.markup = `########`.slice(0, s)), !0);
}
function Mf(e, t, n) {
  let r = e.md.block.ruler.getRules(`paragraph`);
  if (e.sCount[t] - e.blkIndent >= 4) return !1;
  let i = e.parentType;
  e.parentType = `paragraph`;
  let a = 0,
    o,
    s = t + 1;
  for (; s < n && !e.isEmpty(s); s++) {
    if (e.sCount[s] - e.blkIndent > 3) continue;
    if (e.sCount[s] >= e.blkIndent) {
      let t = e.bMarks[s] + e.tShift[s],
        n = e.eMarks[s];
      if (t < n && ((o = e.src.charCodeAt(t)), (o === 45 || o === 61) && ((t = e.skipChars(t, o)), (t = e.skipSpaces(t)), t >= n))) {
        a = o === 61 ? 1 : 2;
        break;
      }
    }
    if (e.sCount[s] < 0) continue;
    let t = !1;
    for (let i = 0, a = r.length; i < a; i++)
      if (r[i](e, s, n, !0)) {
        t = !0;
        break;
      }
    if (t) break;
  }
  if (!a) return ((e.parentType = i), !1);
  let c = xd(e.getLines(t, s, e.blkIndent, !1));
  e.line = s + 1;
  let l = e.push(`heading_open`, `h` + String(a), 1);
  ((l.markup = String.fromCharCode(o)), (l.map = [t, e.line]));
  let u = e.push(`inline`, ``, 0);
  ((u.content = c), (u.map = [t, e.line - 1]), (u.children = []));
  let d = e.push(`heading_close`, `h` + String(a), -1);
  return ((d.markup = String.fromCharCode(o)), (e.parentType = i), !0);
}
function Nf(e, t, n) {
  let r = e.md.block.ruler.getRules(`paragraph`),
    i = e.parentType,
    a = t + 1;
  for (e.parentType = `paragraph`; a < n && !e.isEmpty(a); a++) {
    if (e.sCount[a] - e.blkIndent > 3 || e.sCount[a] < 0) continue;
    let t = !1;
    for (let i = 0, o = r.length; i < o; i++)
      if (r[i](e, a, n, !0)) {
        t = !0;
        break;
      }
    if (t) break;
  }
  let o = xd(e.getLines(t, a, e.blkIndent, !1));
  e.line = a;
  let s = e.push(`paragraph_open`, `p`, 1);
  s.map = [t, e.line];
  let c = e.push(`inline`, ``, 0);
  return ((c.content = o), (c.map = [t, e.line]), (c.children = []), e.push(`paragraph_close`, `p`, -1), (e.parentType = i), !0);
}
var Pf = [
  [`table`, df, [`paragraph`, `reference`]],
  [`code`, ff],
  [`fence`, pf, [`paragraph`, `reference`, `blockquote`, `list`]],
  [`blockquote`, mf, [`paragraph`, `reference`, `blockquote`, `list`]],
  [`hr`, hf, [`paragraph`, `reference`, `blockquote`, `list`]],
  [`list`, yf, [`paragraph`, `reference`, `blockquote`]],
  [`reference`, wf],
  [`html_block`, Af, [`paragraph`, `reference`, `blockquote`]],
  [`heading`, jf, [`paragraph`, `reference`, `blockquote`]],
  [`lheading`, Mf],
  [`paragraph`, Nf],
];
function Ff() {
  this.ruler = new kd();
  for (let e = 0; e < Pf.length; e++) this.ruler.push(Pf[e][0], Pf[e][1], { alt: (Pf[e][2] || []).slice() });
}
((Ff.prototype.tokenize = function (e, t, n) {
  let r = this.ruler.getRules(``),
    i = r.length,
    a = e.md.options.maxNesting,
    o = t,
    s = !1;
  for (; o < n && ((e.line = o = e.skipEmptyLines(o)), !(o >= n || e.sCount[o] < e.blkIndent));) {
    if (e.level >= a) {
      e.line = n;
      break;
    }
    let t = e.line,
      c = !1;
    for (let a = 0; a < i; a++)
      if (((c = r[a](e, o, n, !1)), c)) {
        if (t >= e.line) throw Error(`block rule didn't increment state.line`);
        break;
      }
    if (!c) throw Error(`none of the block rules matched`);
    ((e.tight = !s), e.isEmpty(e.line - 1) && (s = !0), (o = e.line), o < n && e.isEmpty(o) && ((s = !0), o++, (e.line = o)));
  }
}),
  (Ff.prototype.parse = function (e, t, n, r) {
    if (!e) return;
    let i = new this.State(e, t, n, r);
    this.tokenize(i, i.line, i.lineMax);
  }),
  (Ff.prototype.State = sf));
function If(e, t, n, r) {
  ((this.src = e),
    (this.env = n),
    (this.md = t),
    (this.tokens = r),
    (this.tokens_meta = Array(r.length)),
    (this.pos = 0),
    (this.posMax = this.src.length),
    (this.level = 0),
    (this.pending = ``),
    (this.pendingLevel = 0),
    (this.cache = {}),
    (this.delimiters = []),
    (this._prev_delimiters = []),
    (this.backticks = {}),
    (this.backticksScanned = !1),
    (this.skipHtmlSpecial = !1),
    (this.linkLevel = 0));
}
((If.prototype.pushPending = function () {
  let e = new Ad(`text`, ``, 0);
  return ((e.content = this.pending), (e.level = this.pendingLevel), this.tokens.push(e), (this.pending = ``), e);
}),
  (If.prototype.push = function (e, t, n) {
    this.pending && this.pushPending();
    let r = new Ad(e, t, n),
      i = null;
    return (
      n < 0 && (this.level--, (this.delimiters = this._prev_delimiters.pop())),
      (r.level = this.level),
      n > 0 && (this.level++, this._prev_delimiters.push(this.delimiters), (this.delimiters = []), (i = { delimiters: this.delimiters })),
      (this.pendingLevel = this.level),
      this.tokens.push(r),
      this.tokens_meta.push(i),
      r
    );
  }),
  (If.prototype.scanDelims = function (e, t) {
    let n = this.posMax,
      r = this.src.charCodeAt(e),
      i;
    if (e === 0) i = 32;
    else if (e === 1) ((i = this.src.charCodeAt(0)), (i & 63488) == 55296 && (i = 65533));
    else if (((i = this.src.charCodeAt(e - 1)), (i & 64512) == 56320)) {
      let t = this.src.charCodeAt(e - 2);
      i = (t & 64512) == 55296 ? 65536 + ((t - 55296) << 10) + (i - 56320) : 65533;
    } else (i & 64512) == 55296 && (i = 65533);
    let a = e;
    for (; a < n && this.src.charCodeAt(a) === r;) a++;
    let o = a - e,
      s = a < n ? this.src.charCodeAt(a) : 32;
    if ((s & 64512) == 55296) {
      let e = this.src.charCodeAt(a + 1);
      s = (e & 64512) == 56320 ? 65536 + ((s - 55296) << 10) + (e - 56320) : 65533;
    } else (s & 64512) == 56320 && (s = 65533);
    let c = vd(i) || _d(i),
      l = vd(s) || _d(s),
      u = hd(i),
      d = hd(s),
      f = !d && (!l || u || c),
      p = !u && (!c || d || l);
    return { can_open: f && (t || !p || c), can_close: p && (t || !f || l), length: o };
  }),
  (If.prototype.Token = Ad));
function Lf(e) {
  switch (e) {
    case 10:
    case 33:
    case 35:
    case 36:
    case 37:
    case 38:
    case 42:
    case 43:
    case 45:
    case 58:
    case 60:
    case 61:
    case 62:
    case 64:
    case 91:
    case 92:
    case 93:
    case 94:
    case 95:
    case 96:
    case 123:
    case 125:
    case 126:
      return !0;
    default:
      return !1;
  }
}
function Rf(e, t) {
  let n = e.pos;
  for (; n < e.posMax && !Lf(e.src.charCodeAt(n));) n++;
  return n !== e.pos && (t || (e.pending += e.src.slice(e.pos, n)), (e.pos = n), !0);
}
function zf(e) {
  return (e >= 65 && e <= 90) || (e >= 97 && e <= 122);
}
function Bf(e) {
  return (e >= 65 && e <= 90) || (e >= 97 && e <= 122) || (e >= 48 && e <= 57) || e === 43 || e === 45 || e === 46;
}
function Vf(e, t) {
  if (!e.md.options.linkify || e.linkLevel > 0) return !1;
  let n = e.pos,
    r = e.posMax;
  if (n + 3 > r || e.src.charCodeAt(n) !== 58 || e.src.charCodeAt(n + 1) !== 47 || e.src.charCodeAt(n + 2) !== 47) return !1;
  let i = n - Math.min(10, e.pending.length, n),
    a = n;
  for (; a > i && Bf(e.src.charCodeAt(a - 1));) a--;
  if (a === n || !zf(e.src.charCodeAt(a))) return !1;
  let o = n - a,
    s = e.md.linkify.matchAtStart(e.src.slice(a));
  if (!s) return !1;
  let c = s.url;
  if (c.length <= o) return !1;
  let l = c.length;
  for (; l > 0 && c.charCodeAt(l - 1) === 42;) l--;
  l !== c.length && (c = c.slice(0, l));
  let u = e.md.normalizeLink(c);
  if (!e.md.validateLink(u)) return !1;
  if (!t) {
    e.pending = e.pending.slice(0, -o);
    let t = e.push(`link_open`, `a`, 1);
    ((t.attrs = [[`href`, u]]), (t.markup = `linkify`), (t.info = `auto`));
    let n = e.push(`text`, ``, 0);
    n.content = e.md.normalizeLinkText(c);
    let r = e.push(`link_close`, `a`, -1);
    ((r.markup = `linkify`), (r.info = `auto`));
  }
  return ((e.pos += c.length - o), !0);
}
function Hf(e, t) {
  let n = e.pos;
  if (e.src.charCodeAt(n) !== 10) return !1;
  let r = e.pending.length - 1,
    i = e.posMax;
  if (!t) {
    if (r >= 0 && e.pending.charCodeAt(r) === 32) {
      if (r >= 1 && e.pending.charCodeAt(r - 1) === 32) {
        let t = r - 1;
        for (; t >= 1 && e.pending.charCodeAt(t - 1) === 32;) t--;
        ((e.pending = e.pending.slice(0, t)), e.push(`hardbreak`, `br`, 0));
      } else ((e.pending = e.pending.slice(0, -1)), e.push(`softbreak`, `br`, 0));
    } else e.push(`softbreak`, `br`, 0);
  }
  for (n++; n < i && P(e.src.charCodeAt(n));) n++;
  return ((e.pos = n), !0);
}
var Uf = [];
for (let e = 0; e < 256; e++) Uf.push(0);
`\\!"#$%&'()*+,./:;<=>?@[]^_\`{|}~-`.split(``).forEach(function (e) {
  Uf[e.charCodeAt(0)] = 1;
});
function Wf(e, t) {
  let n = e.pos,
    r = e.posMax;
  if (e.src.charCodeAt(n) !== 92 || (n++, n >= r)) return !1;
  let i = e.src.charCodeAt(n);
  if (i === 10) {
    for (t || e.push(`hardbreak`, `br`, 0), n++; n < r && ((i = e.src.charCodeAt(n)), P(i));) n++;
    return ((e.pos = n), !0);
  }
  if (i === 32) {
    if (!t) {
      let t = e.push(`text_special`, ``, 0);
      ((t.content = `\\`), (t.markup = `\\`), (t.info = `escape`));
    }
    return ((e.pos = n), !0);
  }
  let a = e.src[n];
  if (i >= 55296 && i <= 56319 && n + 1 < r) {
    let t = e.src.charCodeAt(n + 1);
    t >= 56320 && t <= 57343 && ((a += e.src[n + 1]), n++);
  }
  let o = `\\` + a;
  if (!t) {
    let t = e.push(`text_special`, ``, 0);
    ((t.content = i < 256 && Uf[i] !== 0 ? a : o), (t.markup = o), (t.info = `escape`));
  }
  return ((e.pos = n + 1), !0);
}
function Gf(e, t) {
  let n = e.pos;
  if (e.src.charCodeAt(n) !== 96) return !1;
  let r = n;
  n++;
  let i = e.posMax;
  for (; n < i && e.src.charCodeAt(n) === 96;) n++;
  let a = e.src.slice(r, n),
    o = a.length;
  if (e.backticksScanned && (e.backticks[o] || 0) <= r) return (t || (e.pending += a), (e.pos += o), !0);
  let s = n,
    c;
  for (; (c = e.src.indexOf("`", s)) !== -1;) {
    for (s = c + 1; s < i && e.src.charCodeAt(s) === 96;) s++;
    let r = s - c;
    if (r === o) {
      if (!t) {
        let t = e.push(`code_inline`, `code`, 0);
        ((t.markup = a),
          (t.content = e.src
            .slice(n, c)
            .replace(/\n/g, ` `)
            .replace(/^ (.+) $/, `$1`)));
      }
      return ((e.pos = s), !0);
    }
    e.backticks[r] = c;
  }
  return ((e.backticksScanned = !0), t || (e.pending += a), (e.pos += o), !0);
}
function Kf(e, t) {
  let n = e.pos,
    r = e.src.charCodeAt(n);
  if (t || r !== 126) return !1;
  let i = e.scanDelims(e.pos, !0),
    a = i.length,
    o = String.fromCharCode(r);
  if (a < 2) return !1;
  let s;
  a % 2 && ((s = e.push(`text`, ``, 0)), (s.content = o), a--);
  for (let t = 0; t < a; t += 2)
    ((s = e.push(`text`, ``, 0)),
      (s.content = o + o),
      e.delimiters.push({ marker: r, length: 0, token: e.tokens.length - 1, end: -1, open: i.can_open, close: i.can_close }));
  return ((e.pos += i.length), !0);
}
function qf(e, t) {
  let n,
    r = [],
    i = t.length;
  for (let a = 0; a < i; a++) {
    let i = t[a];
    if (i.marker !== 126 || i.end === -1) continue;
    let o = t[i.end];
    ((n = e.tokens[i.token]),
      (n.type = `s_open`),
      (n.tag = `s`),
      (n.nesting = 1),
      (n.markup = `~~`),
      (n.content = ``),
      (n = e.tokens[o.token]),
      (n.type = `s_close`),
      (n.tag = `s`),
      (n.nesting = -1),
      (n.markup = `~~`),
      (n.content = ``),
      e.tokens[o.token - 1].type === `text` && e.tokens[o.token - 1].content === `~` && r.push(o.token - 1));
  }
  for (; r.length;) {
    let t = r.pop(),
      i = t + 1;
    for (; i < e.tokens.length && e.tokens[i].type === `s_close`;) i++;
    (i--, t !== i && ((n = e.tokens[i]), (e.tokens[i] = e.tokens[t]), (e.tokens[t] = n)));
  }
}
function Jf(e) {
  let t = e.tokens_meta,
    n = e.tokens_meta.length;
  qf(e, e.delimiters);
  for (let r = 0; r < n; r++) t[r] && t[r].delimiters && qf(e, t[r].delimiters);
}
var Yf = { tokenize: Kf, postProcess: Jf };
function Xf(e, t) {
  let n = e.pos,
    r = e.src.charCodeAt(n);
  if (t || (r !== 95 && r !== 42)) return !1;
  let i = e.scanDelims(e.pos, r === 42);
  for (let t = 0; t < i.length; t++) {
    let t = e.push(`text`, ``, 0);
    ((t.content = String.fromCharCode(r)), e.delimiters.push({ marker: r, length: i.length, token: e.tokens.length - 1, end: -1, open: i.can_open, close: i.can_close }));
  }
  return ((e.pos += i.length), !0);
}
function Zf(e, t) {
  let n = t.length;
  for (let r = n - 1; r >= 0; r--) {
    let n = t[r];
    if ((n.marker !== 95 && n.marker !== 42) || n.end === -1) continue;
    let i = t[n.end],
      a = r > 0 && t[r - 1].end === n.end + 1 && t[r - 1].marker === n.marker && t[r - 1].token === n.token - 1 && t[n.end + 1].token === i.token + 1,
      o = String.fromCharCode(n.marker),
      s = e.tokens[n.token];
    ((s.type = a ? `strong_open` : `em_open`), (s.tag = a ? `strong` : `em`), (s.nesting = 1), (s.markup = a ? o + o : o), (s.content = ``));
    let c = e.tokens[i.token];
    ((c.type = a ? `strong_close` : `em_close`),
      (c.tag = a ? `strong` : `em`),
      (c.nesting = -1),
      (c.markup = a ? o + o : o),
      (c.content = ``),
      a && ((e.tokens[t[r - 1].token].content = ``), (e.tokens[t[n.end + 1].token].content = ``), r--));
  }
}
function Qf(e) {
  let t = e.tokens_meta,
    n = e.tokens_meta.length;
  Zf(e, e.delimiters);
  for (let r = 0; r < n; r++) t[r] && t[r].delimiters && Zf(e, t[r].delimiters);
}
var $f = { tokenize: Xf, postProcess: Qf };
function ep(e, t) {
  let n,
    r,
    i,
    a,
    o = ``,
    s = ``,
    c = e.pos,
    l = !0;
  if (e.src.charCodeAt(e.pos) !== 91) return !1;
  let u = e.pos,
    d = e.posMax,
    f = e.pos + 1,
    p = e.md.helpers.parseLinkLabel(e, e.pos, !0);
  if (p < 0) return !1;
  let m = p + 1;
  if (m < d && e.src.charCodeAt(m) === 40) {
    for (l = !1, m++; m < d && ((n = e.src.charCodeAt(m)), P(n) || n === 10); m++);
    if (m >= d) return !1;
    if (((c = m), (i = e.md.helpers.parseLinkDestination(e.src, m, e.posMax)), i.ok)) {
      for (o = e.md.normalizeLink(i.str), e.md.validateLink(o) ? (m = i.pos) : (o = ``), c = m; m < d && ((n = e.src.charCodeAt(m)), P(n) || n === 10); m++);
      if (((i = e.md.helpers.parseLinkTitle(e.src, m, e.posMax)), m < d && c !== m && i.ok))
        for (s = i.str, m = i.pos; m < d && ((n = e.src.charCodeAt(m)), P(n) || n === 10); m++);
    }
    ((m >= d || e.src.charCodeAt(m) !== 41) && (l = !0), m++);
  }
  if (l) {
    if (e.env.references === void 0) return !1;
    if (
      (m < d && e.src.charCodeAt(m) === 91 ? ((c = m + 1), (m = e.md.helpers.parseLinkLabel(e, m)), m >= 0 ? (r = e.src.slice(c, m++)) : (m = p + 1)) : (m = p + 1),
      (r ||= e.src.slice(f, p)),
      (a = e.env.references[yd(r)]),
      !a)
    )
      return ((e.pos = u), !1);
    ((o = a.href), (s = a.title));
  }
  if (!t) {
    ((e.pos = f), (e.posMax = p));
    let t = e.push(`link_open`, `a`, 1),
      n = [[`href`, o]];
    ((t.attrs = n), s && n.push([`title`, s]), e.linkLevel++, e.md.inline.tokenize(e), e.linkLevel--, e.push(`link_close`, `a`, -1));
  }
  return ((e.pos = m), (e.posMax = d), !0);
}
function tp(e, t) {
  let n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u = ``,
    d = e.pos,
    f = e.posMax;
  if (e.src.charCodeAt(e.pos) !== 33 || e.src.charCodeAt(e.pos + 1) !== 91) return !1;
  let p = e.pos + 2,
    m = e.md.helpers.parseLinkLabel(e, e.pos + 1, !1);
  if (m < 0) return !1;
  if (((a = m + 1), a < f && e.src.charCodeAt(a) === 40)) {
    for (a++; a < f && ((n = e.src.charCodeAt(a)), P(n) || n === 10); a++);
    if (a >= f) return !1;
    for (
      l = a, s = e.md.helpers.parseLinkDestination(e.src, a, e.posMax), s.ok && ((u = e.md.normalizeLink(s.str)), e.md.validateLink(u) ? (a = s.pos) : (u = ``)), l = a;
      a < f && ((n = e.src.charCodeAt(a)), P(n) || n === 10);
      a++
    );
    if (((s = e.md.helpers.parseLinkTitle(e.src, a, e.posMax)), a < f && l !== a && s.ok))
      for (c = s.str, a = s.pos; a < f && ((n = e.src.charCodeAt(a)), P(n) || n === 10); a++);
    else c = ``;
    if (a >= f || e.src.charCodeAt(a) !== 41) return ((e.pos = d), !1);
    a++;
  } else {
    if (e.env.references === void 0) return !1;
    if (
      (a < f && e.src.charCodeAt(a) === 91 ? ((l = a + 1), (a = e.md.helpers.parseLinkLabel(e, a)), a >= 0 ? (i = e.src.slice(l, a++)) : (a = m + 1)) : (a = m + 1),
      (i ||= e.src.slice(p, m)),
      (o = e.env.references[yd(i)]),
      !o)
    )
      return ((e.pos = d), !1);
    ((u = o.href), (c = o.title));
  }
  if (!t) {
    r = e.src.slice(p, m);
    let t = [];
    e.md.inline.parse(r, e.md, e.env, t);
    let n = e.push(`image`, `img`, 0),
      i = [
        [`src`, u],
        [`alt`, ``],
      ];
    ((n.attrs = i), (n.children = t), (n.content = r), c && i.push([`title`, c]));
  }
  return ((e.pos = a), (e.posMax = f), !0);
}
var np = /^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,
  rp = /^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;
function ip(e, t) {
  let n = e.pos;
  if (e.src.charCodeAt(n) !== 60) return !1;
  let r = e.pos,
    i = e.posMax;
  for (;;) {
    if (++n >= i) return !1;
    let t = e.src.charCodeAt(n);
    if (t === 60) return !1;
    if (t === 62) break;
  }
  let a = e.src.slice(r + 1, n);
  if (rp.test(a)) {
    let n = e.md.normalizeLink(a);
    if (!e.md.validateLink(n)) return !1;
    if (!t) {
      let t = e.push(`link_open`, `a`, 1);
      ((t.attrs = [[`href`, n]]), (t.markup = `autolink`), (t.info = `auto`));
      let r = e.push(`text`, ``, 0);
      r.content = e.md.normalizeLinkText(a);
      let i = e.push(`link_close`, `a`, -1);
      ((i.markup = `autolink`), (i.info = `auto`));
    }
    return ((e.pos += a.length + 2), !0);
  }
  if (np.test(a)) {
    let n = e.md.normalizeLink(`mailto:` + a);
    if (!e.md.validateLink(n)) return !1;
    if (!t) {
      let t = e.push(`link_open`, `a`, 1);
      ((t.attrs = [[`href`, n]]), (t.markup = `autolink`), (t.info = `auto`));
      let r = e.push(`text`, ``, 0);
      r.content = e.md.normalizeLinkText(a);
      let i = e.push(`link_close`, `a`, -1);
      ((i.markup = `autolink`), (i.info = `auto`));
    }
    return ((e.pos += a.length + 2), !0);
  }
  return !1;
}
function ap(e) {
  return /^<a[>\s]/i.test(e);
}
function op(e) {
  return /^<\/a\s*>/i.test(e);
}
function sp(e) {
  let t = e | 32;
  return t >= 97 && t <= 122;
}
function cp(e, t) {
  let n = e.src,
    r,
    i;
  if (n.startsWith(`<!--`, t)) {
    if (n.startsWith(`>`, t + 4)) return t + 5;
    if (n.startsWith(`->`, t + 4)) return t + 6;
    ((r = t + 4), (i = `-->`));
  } else if (n.startsWith(`<![CDATA[`, t)) ((r = t + 9), (i = `]]>`));
  else if (n.charCodeAt(t + 1) === 63) ((r = t + 2), (i = `?>`));
  else if (sp(n.charCodeAt(t + 2))) ((r = t + 3), (i = `>`));
  else return -1;
  if (e.skipHtmlSpecial) return -1;
  let a = n.indexOf(i, r);
  return a < 0 ? ((e.skipHtmlSpecial = !0), -1) : a + i.length;
}
function lp(e, t) {
  if (!e.md.options.html) return !1;
  let n = e.posMax,
    r = e.pos;
  if (e.src.charCodeAt(r) !== 60 || r + 2 >= n) return !1;
  let i,
    a = e.src.charCodeAt(r + 1);
  if (a === 33 || a === 63) i = cp(e, r);
  else if (a === 47 || sp(a)) {
    let t = e.src.slice(r).match(Of);
    i = t ? r + t[0].length : -1;
  } else return !1;
  if (i < 0) return !1;
  if (!t) {
    let t = e.push(`html_inline`, ``, 0);
    ((t.content = e.src.slice(r, i)), ap(t.content) && e.linkLevel++, op(t.content) && e.linkLevel--);
  }
  return ((e.pos = i), !0);
}
var up = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,
  dp = /^&([a-z][a-z0-9]{1,31});/i;
function fp(e, t) {
  let n = e.pos,
    r = e.posMax;
  if (e.src.charCodeAt(n) !== 38 || n + 1 >= r) return !1;
  if (e.src.charCodeAt(n + 1) === 35) {
    let r = e.src.slice(n).match(up);
    if (r) {
      if (!t) {
        let t = r[1][0].toLowerCase() === `x` ? parseInt(r[1].slice(1), 16) : parseInt(r[1], 10),
          n = e.push(`text_special`, ``, 0);
        ((n.content = ed(t) ? td(t) : td(65533)), (n.markup = r[0]), (n.info = `entity`));
      }
      return ((e.pos += r[0].length), !0);
    }
  } else {
    let r = e.src.slice(n).match(dp);
    if (r) {
      let n = Ku(r[0]);
      if (n !== r[0]) {
        if (!t) {
          let t = e.push(`text_special`, ``, 0);
          ((t.content = n), (t.markup = r[0]), (t.info = `entity`));
        }
        return ((e.pos += r[0].length), !0);
      }
    }
  }
  return !1;
}
function pp(e) {
  let t = {},
    n = e.length;
  if (!n) return;
  let r = 0,
    i = -2,
    a = [];
  for (let o = 0; o < n; o++) {
    let n = e[o];
    if ((a.push(0), (e[r].marker !== n.marker || i !== n.token - 1) && (r = o), (i = n.token), (n.length = n.length || 0), !n.close)) continue;
    t.hasOwnProperty(n.marker) || (t[n.marker] = [-1, -1, -1, -1, -1, -1]);
    let s = t[n.marker][(n.open ? 3 : 0) + (n.length % 3)],
      c = r - a[r] - 1,
      l = c;
    for (; c > s; c -= a[c] + 1) {
      let t = e[c];
      if (t.marker === n.marker && t.open && t.end < 0) {
        let r = !1;
        if (((t.close || n.open) && (t.length + n.length) % 3 == 0 && (t.length % 3 != 0 || n.length % 3 != 0) && (r = !0), !r)) {
          let r = c > 0 && !e[c - 1].open ? a[c - 1] + 1 : 0;
          ((a[o] = o - c + r), (a[c] = r), (n.open = !1), (t.end = o), (t.close = !1), (l = -1), (i = -2));
          break;
        }
      }
    }
    l !== -1 && (t[n.marker][(n.open ? 3 : 0) + ((n.length || 0) % 3)] = l);
  }
}
function mp(e) {
  let t = e.tokens_meta,
    n = e.tokens_meta.length;
  pp(e.delimiters);
  for (let e = 0; e < n; e++) t[e] && t[e].delimiters && pp(t[e].delimiters);
}
function hp(e) {
  let t,
    n,
    r = 0,
    i = e.tokens,
    a = e.tokens.length;
  for (t = n = 0; t < a; t++)
    (i[t].nesting < 0 && r--,
      (i[t].level = r),
      i[t].nesting > 0 && r++,
      i[t].type === `text` && t + 1 < a && i[t + 1].type === `text` ? (i[t + 1].content = i[t].content + i[t + 1].content) : (t !== n && (i[n] = i[t]), n++));
  t !== n && (i.length = n);
}
var gp = [
    [`text`, Rf],
    [`linkify`, Vf],
    [`newline`, Hf],
    [`escape`, Wf],
    [`backticks`, Gf],
    [`strikethrough`, Yf.tokenize],
    [`emphasis`, $f.tokenize],
    [`link`, ep],
    [`image`, tp],
    [`autolink`, ip],
    [`html_inline`, lp],
    [`entity`, fp],
  ],
  _p = [
    [`balance_pairs`, mp],
    [`strikethrough`, Yf.postProcess],
    [`emphasis`, $f.postProcess],
    [`fragments_join`, hp],
  ];
function vp() {
  this.ruler = new kd();
  for (let e = 0; e < gp.length; e++) this.ruler.push(gp[e][0], gp[e][1]);
  this.ruler2 = new kd();
  for (let e = 0; e < _p.length; e++) this.ruler2.push(_p[e][0], _p[e][1]);
}
((vp.prototype.skipToken = function (e) {
  let t = e.pos,
    n = this.ruler.getRules(``),
    r = n.length,
    i = e.md.options.maxNesting,
    a = e.cache;
  if (a[t] !== void 0) {
    e.pos = a[t];
    return;
  }
  let o = !1;
  if (e.level < i) {
    for (let i = 0; i < r; i++)
      if ((e.level++, (o = n[i](e, !0)), e.level--, o)) {
        if (t >= e.pos) throw Error(`inline rule didn't increment state.pos`);
        break;
      }
  } else e.pos = e.posMax;
  (o || e.pos++, (a[t] = e.pos));
}),
  (vp.prototype.tokenize = function (e) {
    let t = this.ruler.getRules(``),
      n = t.length,
      r = e.posMax,
      i = e.md.options.maxNesting;
    for (; e.pos < r;) {
      let a = e.pos,
        o = !1;
      if (e.level < i) {
        for (let r = 0; r < n; r++)
          if (((o = t[r](e, !1)), o)) {
            if (a >= e.pos) throw Error(`inline rule didn't increment state.pos`);
            break;
          }
      }
      if (o) {
        if (e.pos >= r) break;
      } else e.pending += e.src[e.pos++];
    }
    e.pending && e.pushPending();
  }),
  (vp.prototype.parse = function (e, t, n, r) {
    let i = new this.State(e, t, n, r);
    this.tokenize(i);
    let a = this.ruler2.getRules(``),
      o = a.length;
    for (let e = 0; e < o; e++) a[e](i);
  }),
  (vp.prototype.State = If));
function yp(e) {
  let t = {};
  ((e ||= {}),
    (t.src_Any = Su.source),
    (t.src_Cc = Cu.source),
    (t.src_Z = Du.source),
    (t.src_P = Tu.source),
    (t.src_ZPCc = [t.src_Z, t.src_P, t.src_Cc].join(`|`)),
    (t.src_ZCc = [t.src_Z, t.src_Cc].join(`|`)));
  let n = `[><｜]`;
  return (
    (t.src_pseudo_letter = `(?:(?!${n}|${t.src_ZPCc})${t.src_Any})`),
    (t.src_ip4 = `(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)`),
    (t.src_auth = `(?:(?:(?!${t.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`),
    (t.src_port = `(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?`),
    (t.src_host_terminator = `(?=$|${n}|${t.src_ZPCc})(?!${e[`---`] ? `-(?!--)|` : `-|`}_|:\\d|\\.-|\\.(?!$|${t.src_ZPCc}))`),
    (t.src_path =
      `(?:[/?#](?:(?!${t.src_ZCc}|${n}|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!${t.src_ZCc}|\\]).)*\\]|\\((?:(?!${t.src_ZCc}|[)]).)*\\)|\\{(?:(?!${t.src_ZCc}|[}]).)*\\}|\\"(?:(?!${t.src_ZCc}|["]).)+\\"|\\'(?:(?!${t.src_ZCc}|[']).)+\\'|\\'(?=${t.src_pseudo_letter}|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!${t.src_ZCc}|[.]|$)|` +
      (e[`---`] ? `\\-(?!--(?:[^-]|$))(?:-*)|` : `\\-+|`) +
      `,(?!${t.src_ZCc}|$)|;(?!${t.src_ZCc}|$)|\\!+(?!${t.src_ZCc}|[!]|$)|\\?(?!${t.src_ZCc}|[?]|$))+|\\/)?`),
    (t.src_email_name = `[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]{0,63}`),
    (t.src_xn = `xn--[a-z0-9\\-]{1,59}`),
    (t.src_domain_root = `(?:` + t.src_xn + `|${t.src_pseudo_letter}{1,63})`),
    (t.src_domain = `(?:` + t.src_xn + `|(?:${t.src_pseudo_letter})|(?:${t.src_pseudo_letter}(?:-|${t.src_pseudo_letter}){0,61}${t.src_pseudo_letter}))`),
    (t.src_host = `(?:(?:(?:(?:${t.src_domain})\\.)*${t.src_domain}))`),
    (t.tpl_host_fuzzy = `(?:` + t.src_ip4 + `|(?:(?:(?:${t.src_domain})\\.)+(?:%TLDS%)))`),
    (t.tpl_host_no_ip_fuzzy = `(?:(?:(?:${t.src_domain})\\.)+(?:%TLDS%))`),
    (t.src_host_strict = t.src_host + t.src_host_terminator),
    (t.tpl_host_fuzzy_strict = t.tpl_host_fuzzy + t.src_host_terminator),
    (t.src_host_port_strict = t.src_host + t.src_port + t.src_host_terminator),
    (t.tpl_host_port_fuzzy_strict = t.tpl_host_fuzzy + t.src_port + t.src_host_terminator),
    (t.tpl_host_port_no_ip_fuzzy_strict = t.tpl_host_no_ip_fuzzy + t.src_port + t.src_host_terminator),
    (t.tpl_host_fuzzy_test = `localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:${t.src_ZPCc}|>|$))`),
    (t.tpl_email_fuzzy = `(^|${n}|"|\\(|${t.src_ZCc})(${t.src_email_name}@${t.tpl_host_fuzzy_strict})`),
    (t.tpl_link_fuzzy = `(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uff5c]|${t.src_ZPCc}))((?![$+<=>^\`|\uff5c])${t.tpl_host_port_fuzzy_strict}${t.src_path})`),
    (t.tpl_link_no_ip_fuzzy = `(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uff5c]|${t.src_ZPCc}))((?![$+<=>^\`|\uff5c])${t.tpl_host_port_no_ip_fuzzy_strict}${t.src_path})`),
    t
  );
}
function bp(e) {
  return (
    Array.prototype.slice.call(arguments, 1).forEach(function (t) {
      t &&
        Object.keys(t).forEach(function (n) {
          e[n] = t[n];
        });
    }),
    e
  );
}
function xp(e) {
  return Object.prototype.toString.call(e);
}
function Sp(e) {
  return xp(e) === `[object String]`;
}
function Cp(e) {
  return xp(e) === `[object Object]`;
}
function wp(e) {
  return xp(e) === `[object RegExp]`;
}
function Tp(e) {
  return xp(e) === `[object Function]`;
}
function Ep(e) {
  return e.replace(/[.?*+^$[\]\\(){}|-]/g, `\\$&`);
}
var Dp = { fuzzyLink: !0, fuzzyEmail: !0, fuzzyIP: !1 };
function Op(e) {
  return Object.keys(e || {}).reduce(function (e, t) {
    return e || Dp.hasOwnProperty(t);
  }, !1);
}
var kp = {
    "http:": {
      validate: function (e, t, n) {
        let r = e.slice(t);
        return (
          n.re.http || (n.re.http = RegExp(`^\\/\\/${n.re.src_auth}${n.re.src_host_port_strict}${n.re.src_path}`, `i`)),
          n.re.http.test(r) ? r.match(n.re.http)[0].length : 0
        );
      },
    },
    "https:": `http:`,
    "ftp:": `http:`,
    "//": {
      validate: function (e, t, n) {
        let r = e.slice(t);
        return (
          n.re.no_http ||
            (n.re.no_http = RegExp(
              `^` + n.re.src_auth + `(?:localhost|(?:(?:${n.re.src_domain})\\.)+${n.re.src_domain_root})` + n.re.src_port + n.re.src_host_terminator + n.re.src_path,
              `i`,
            )),
          n.re.no_http.test(r) ? ((t >= 3 && e[t - 3] === `:`) || (t >= 3 && e[t - 3] === `/`) ? 0 : r.match(n.re.no_http)[0].length) : 0
        );
      },
    },
    "mailto:": {
      validate: function (e, t, n) {
        let r = e.slice(t);
        return (n.re.mailto || (n.re.mailto = RegExp(`^${n.re.src_email_name}@${n.re.src_host_strict}`, `i`)), n.re.mailto.test(r) ? r.match(n.re.mailto)[0].length : 0);
      },
    },
  },
  Ap = `a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]`,
  jp = `biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф`.split(`|`);
function Mp(e) {
  return function (t, n) {
    let r = t.slice(n);
    return e.test(r) ? r.match(e)[0].length : 0;
  };
}
function Np() {
  return function (e, t) {
    t.normalize(e);
  };
}
function Pp(e) {
  let t = (e.re = yp(e.__opts__)),
    n = e.__tlds__.slice();
  (e.onCompile(), e.__tlds_replaced__ || n.push(Ap), n.push(t.src_xn), (t.src_tlds = n.join(`|`)));
  function r(e) {
    return e.replace(`%TLDS%`, t.src_tlds);
  }
  ((t.email_fuzzy = RegExp(r(t.tpl_email_fuzzy), `i`)),
    (t.email_fuzzy_global = RegExp(r(t.tpl_email_fuzzy), `ig`)),
    (t.link_fuzzy = RegExp(r(t.tpl_link_fuzzy), `i`)),
    (t.link_fuzzy_global = RegExp(r(t.tpl_link_fuzzy), `ig`)),
    (t.link_no_ip_fuzzy = RegExp(r(t.tpl_link_no_ip_fuzzy), `i`)),
    (t.link_no_ip_fuzzy_global = RegExp(r(t.tpl_link_no_ip_fuzzy), `ig`)),
    (t.host_fuzzy_test = RegExp(r(t.tpl_host_fuzzy_test), `i`)));
  let i = [];
  e.__compiled__ = {};
  function a(e, t) {
    throw Error(`(LinkifyIt) Invalid schema "${e}": ${t}`);
  }
  (Object.keys(e.__schemas__).forEach(function (t) {
    let n = e.__schemas__[t];
    if (n === null) return;
    let r = { validate: null, link: null };
    ((e.__compiled__[t] = r),
      Cp(n)
        ? (wp(n.validate) ? (r.validate = Mp(n.validate)) : Tp(n.validate) ? (r.validate = n.validate) : a(t, n),
          Tp(n.normalize) ? (r.normalize = n.normalize) : n.normalize ? a(t, n) : (r.normalize = Np()))
        : Sp(n)
          ? i.push(t)
          : a(t, n));
  }),
    i.forEach(function (t) {
      e.__compiled__[e.__schemas__[t]] &&
        ((e.__compiled__[t].validate = e.__compiled__[e.__schemas__[t]].validate), (e.__compiled__[t].normalize = e.__compiled__[e.__schemas__[t]].normalize));
    }),
    (e.__compiled__[``] = { validate: null, normalize: Np() }));
  let o = Object.keys(e.__compiled__)
    .filter(function (t) {
      return t.length > 0 && e.__compiled__[t];
    })
    .map(Ep)
    .join(`|`);
  ((e.re.schema_test = RegExp(`(^|(?!_)(?:[><\uff5c]|${t.src_ZPCc}))(${o})`, `i`)),
    (e.re.schema_search = RegExp(`(^|(?!_)(?:[><\uff5c]|${t.src_ZPCc}))(${o})`, `ig`)),
    (e.re.schema_at_start = RegExp(`^${e.re.schema_search.source}`, `i`)),
    (e.re.pretest = RegExp(`(${e.re.schema_test.source})|(${e.re.host_fuzzy_test.source})|@`, `i`)));
}
function Fp(e, t, n, r) {
  let i = e.slice(n, r);
  ((this.schema = t.toLowerCase()), (this.index = n), (this.lastIndex = r), (this.raw = i), (this.text = i), (this.url = i));
}
function Ip(e, t) {
  if (!(this instanceof Ip)) return new Ip(e, t);
  (t || (Op(e) && ((t = e), (e = {}))),
    (this.__opts__ = bp({}, Dp, t)),
    (this.__schemas__ = bp({}, kp, e)),
    (this.__compiled__ = {}),
    (this.__tlds__ = jp),
    (this.__tlds_replaced__ = !1),
    (this.re = {}),
    Pp(this));
}
((Ip.prototype.add = function (e, t) {
  return ((this.__schemas__[e] = t), Pp(this), this);
}),
  (Ip.prototype.set = function (e) {
    return ((this.__opts__ = bp(this.__opts__, e)), this);
  }),
  (Ip.prototype.test = function (e) {
    if (!e.length) return !1;
    let t, n;
    if (this.re.schema_test.test(e)) {
      for (n = this.re.schema_search, n.lastIndex = 0; (t = n.exec(e)) !== null;) if (this.testSchemaAt(e, t[2], n.lastIndex)) return !0;
    }
    return !!(
      (this.__opts__.fuzzyLink &&
        this.__compiled__[`http:`] &&
        e.search(this.re.host_fuzzy_test) >= 0 &&
        e.match(this.__opts__.fuzzyIP ? this.re.link_fuzzy : this.re.link_no_ip_fuzzy) !== null) ||
      (this.__opts__.fuzzyEmail && this.__compiled__[`mailto:`] && e.indexOf(`@`) >= 0 && e.match(this.re.email_fuzzy) !== null)
    );
  }),
  (Ip.prototype.pretest = function (e) {
    return this.re.pretest.test(e);
  }),
  (Ip.prototype.testSchemaAt = function (e, t, n) {
    return this.__compiled__[t.toLowerCase()] ? this.__compiled__[t.toLowerCase()].validate(e, n, this) : 0;
  }),
  (Ip.prototype.match = function (e) {
    let t = [],
      n = [],
      r = [],
      i = [],
      a,
      o,
      s;
    function c(e, t) {
      return e ? (t ? (e.index === t.index ? (e.lastIndex >= t.lastIndex ? e : t) : e.index < t.index ? e : t) : e) : t;
    }
    if (!e.length) return null;
    if (this.re.schema_test.test(e))
      for (s = this.re.schema_search, s.lastIndex = 0; (a = s.exec(e)) !== null;)
        ((o = this.testSchemaAt(e, a[2], s.lastIndex)), o && n.push({ schema: a[2], index: a.index + a[1].length, lastIndex: a.index + a[0].length + o }));
    if (this.__opts__.fuzzyLink && this.__compiled__[`http:`])
      for (s = this.__opts__.fuzzyIP ? this.re.link_fuzzy_global : this.re.link_no_ip_fuzzy_global, s.lastIndex = 0; (a = s.exec(e)) !== null;)
        r.push({ schema: ``, index: a.index + a[1].length, lastIndex: a.index + a[0].length });
    if (this.__opts__.fuzzyEmail && this.__compiled__[`mailto:`])
      for (s = this.re.email_fuzzy_global, s.lastIndex = 0; (a = s.exec(e)) !== null;)
        i.push({ schema: `mailto:`, index: a.index + a[1].length, lastIndex: a.index + a[0].length });
    let l = [0, 0, 0],
      u = 0;
    for (;;) {
      let a = [n[l[0]], i[l[1]], r[l[2]]],
        o = c(c(a[0], a[1]), a[2]);
      if (!o) break;
      if ((o === a[0] ? l[0]++ : o === a[1] ? l[1]++ : l[2]++, o.index < u)) continue;
      let s = new Fp(e, o.schema, o.index, o.lastIndex);
      (this.__compiled__[s.schema].normalize(s, this), t.push(s), (u = o.lastIndex));
    }
    return t.length ? t : null;
  }),
  (Ip.prototype.matchAtStart = function (e) {
    if (!e.length) return null;
    let t = this.re.schema_at_start.exec(e);
    if (!t) return null;
    let n = this.testSchemaAt(e, t[2], t[0].length);
    if (!n) return null;
    let r = new Fp(e, t[2], t.index + t[1].length, t.index + t[0].length + n);
    return (this.__compiled__[r.schema].normalize(r, this), r);
  }),
  (Ip.prototype.tlds = function (e, t) {
    return (
      (e = Array.isArray(e) ? e : [e]),
      t
        ? ((this.__tlds__ = this.__tlds__
            .concat(e)
            .sort()
            .filter(function (e, t, n) {
              return e !== n[t - 1];
            })
            .reverse()),
          Pp(this),
          this)
        : ((this.__tlds__ = e.slice()), (this.__tlds_replaced__ = !0), Pp(this), this)
    );
  }),
  (Ip.prototype.normalize = function (e) {
    (e.schema || (e.url = `http://${e.url}`), e.schema === `mailto:` && !/^mailto:/i.test(e.url) && (e.url = `mailto:${e.url}`));
  }),
  (Ip.prototype.onCompile = function () {}));
var Lp = 2147483647,
  Rp = 36,
  zp = 1,
  Bp = 26,
  Vp = 38,
  Hp = 700,
  Up = 72,
  Wp = 128,
  Gp = `-`,
  Kp = /^xn--/,
  qp = /[^\0-\x7F]/,
  Jp = /[\x2E\u3002\uFF0E\uFF61]/g,
  Yp = { overflow: `Overflow: input needs wider integers to process`, "not-basic": `Illegal input >= 0x80 (not a basic code point)`, "invalid-input": `Invalid input` },
  Xp = 35,
  Zp = Math.floor,
  Qp = String.fromCharCode;
function $p(e) {
  throw RangeError(Yp[e]);
}
function em(e, t) {
  let n = [],
    r = e.length;
  for (; r--;) n[r] = t(e[r]);
  return n;
}
function tm(e, t) {
  let n = e.split(`@`),
    r = ``;
  (n.length > 1 && ((r = n[0] + `@`), (e = n[1])), (e = e.replace(Jp, `.`)));
  let i = em(e.split(`.`), t).join(`.`);
  return r + i;
}
function nm(e) {
  let t = [],
    n = 0,
    r = e.length;
  for (; n < r;) {
    let i = e.charCodeAt(n++);
    if (i >= 55296 && i <= 56319 && n < r) {
      let r = e.charCodeAt(n++);
      (r & 64512) == 56320 ? t.push(((i & 1023) << 10) + (r & 1023) + 65536) : (t.push(i), n--);
    } else t.push(i);
  }
  return t;
}
var rm = (e) => String.fromCodePoint(...e),
  im = function (e) {
    return e >= 48 && e < 58 ? 26 + (e - 48) : e >= 65 && e < 91 ? e - 65 : e >= 97 && e < 123 ? e - 97 : Rp;
  },
  am = function (e, t) {
    return e + 22 + 75 * (e < 26) - ((t != 0) << 5);
  },
  om = function (e, t, n) {
    let r = 0;
    for (e = n ? Zp(e / Hp) : e >> 1, e += Zp(e / t); e > 455; r += Rp) e = Zp(e / Xp);
    return Zp(r + (36 * e) / (e + Vp));
  },
  sm = function (e) {
    let t = [],
      n = e.length,
      r = 0,
      i = Wp,
      a = Up,
      o = e.lastIndexOf(Gp);
    o < 0 && (o = 0);
    for (let n = 0; n < o; ++n) (e.charCodeAt(n) >= 128 && $p(`not-basic`), t.push(e.charCodeAt(n)));
    for (let s = o > 0 ? o + 1 : 0; s < n;) {
      let o = r;
      for (let t = 1, i = Rp; ; i += Rp) {
        s >= n && $p(`invalid-input`);
        let o = im(e.charCodeAt(s++));
        (o >= Rp && $p(`invalid-input`), o > Zp((Lp - r) / t) && $p(`overflow`), (r += o * t));
        let c = i <= a ? zp : i >= a + Bp ? Bp : i - a;
        if (o < c) break;
        let l = Rp - c;
        (t > Zp(Lp / l) && $p(`overflow`), (t *= l));
      }
      let c = t.length + 1;
      ((a = om(r - o, c, o == 0)), Zp(r / c) > Lp - i && $p(`overflow`), (i += Zp(r / c)), (r %= c), t.splice(r++, 0, i));
    }
    return String.fromCodePoint(...t);
  },
  cm = function (e) {
    let t = [];
    e = nm(e);
    let n = e.length,
      r = Wp,
      i = 0,
      a = Up;
    for (let n of e) n < 128 && t.push(Qp(n));
    let o = t.length,
      s = o;
    for (o && t.push(Gp); s < n;) {
      let n = Lp;
      for (let t of e) t >= r && t < n && (n = t);
      let c = s + 1;
      (n - r > Zp((Lp - i) / c) && $p(`overflow`), (i += (n - r) * c), (r = n));
      for (let n of e)
        if ((n < r && ++i > Lp && $p(`overflow`), n === r)) {
          let e = i;
          for (let n = Rp; ; n += Rp) {
            let r = n <= a ? zp : n >= a + Bp ? Bp : n - a;
            if (e < r) break;
            let i = e - r,
              o = Rp - r;
            (t.push(Qp(am(r + (i % o), 0))), (e = Zp(i / o)));
          }
          (t.push(Qp(am(e, 0))), (a = om(i, c, s === o)), (i = 0), ++s);
        }
      (++i, ++r);
    }
    return t.join(``);
  },
  lm = {
    version: `2.3.1`,
    ucs2: { decode: nm, encode: rm },
    decode: sm,
    encode: cm,
    toASCII: function (e) {
      return tm(e, function (e) {
        return qp.test(e) ? `xn--` + cm(e) : e;
      });
    },
    toUnicode: function (e) {
      return tm(e, function (e) {
        return Kp.test(e) ? sm(e.slice(4).toLowerCase()) : e;
      });
    },
  },
  um = {
    default: {
      options: { html: !1, xhtmlOut: !1, breaks: !1, langPrefix: `language-`, linkify: !1, typographer: !1, quotes: `“”‘’`, highlight: null, maxNesting: 100 },
      components: { core: {}, block: {}, inline: {} },
    },
    zero: {
      options: { html: !1, xhtmlOut: !1, breaks: !1, langPrefix: `language-`, linkify: !1, typographer: !1, quotes: `“”‘’`, highlight: null, maxNesting: 20 },
      components: {
        core: { rules: [`normalize`, `block`, `inline`, `text_join`] },
        block: { rules: [`paragraph`] },
        inline: { rules: [`text`], rules2: [`balance_pairs`, `fragments_join`] },
      },
    },
    commonmark: {
      options: { html: !0, xhtmlOut: !0, breaks: !1, langPrefix: `language-`, linkify: !1, typographer: !1, quotes: `“”‘’`, highlight: null, maxNesting: 20 },
      components: {
        core: { rules: [`normalize`, `block`, `inline`, `text_join`] },
        block: { rules: [`blockquote`, `code`, `fence`, `heading`, `hr`, `html_block`, `lheading`, `list`, `reference`, `paragraph`] },
        inline: {
          rules: [`autolink`, `backticks`, `emphasis`, `entity`, `escape`, `html_inline`, `image`, `link`, `newline`, `text`],
          rules2: [`balance_pairs`, `emphasis`, `fragments_join`],
        },
      },
    },
  },
  dm = /^(vbscript|javascript|file|data):/,
  fm = /^data:image\/(gif|png|jpeg|webp);/;
function pm(e) {
  let t = e.trim().toLowerCase();
  return !dm.test(t) || fm.test(t);
}
var mm = [`http:`, `https:`, `mailto:`];
function hm(e) {
  let t = bu(e, !0);
  if (t.hostname && (!t.protocol || mm.indexOf(t.protocol) >= 0))
    try {
      t.hostname = lm.toASCII(t.hostname);
    } catch {}
  return su(cu(t));
}
function gm(e) {
  let t = bu(e, !0);
  if (t.hostname && (!t.protocol || mm.indexOf(t.protocol) >= 0))
    try {
      t.hostname = lm.toUnicode(t.hostname);
    } catch {}
  return iu(cu(t), iu.defaultChars + `%`);
}
function _m(e, t) {
  if (!(this instanceof _m)) return new _m(e, t);
  (t || Yu(e) || ((t = e || {}), (e = `default`)),
    (this.inline = new vp()),
    (this.block = new Ff()),
    (this.core = new of()),
    (this.renderer = new Od()),
    (this.linkify = new Ip()),
    (this.validateLink = pm),
    (this.normalizeLink = hm),
    (this.normalizeLinkText = gm),
    (this.utils = qu),
    (this.helpers = Qu({}, Ed)),
    (this.options = {}),
    this.configure(e),
    t && this.set(t));
}
((_m.prototype.set = function (e) {
  return (Qu(this.options, e), this);
}),
  (_m.prototype.configure = function (e) {
    let t = this;
    if (Yu(e)) {
      let t = e;
      if (((e = um[t]), !e)) throw Error('Wrong `markdown-it` preset "' + t + `", check name`);
    }
    if (!e) throw Error("Wrong `markdown-it` preset, can't be empty");
    return (
      e.options && t.set(e.options),
      e.components &&
        Object.keys(e.components).forEach(function (n) {
          (e.components[n].rules && t[n].ruler.enableOnly(e.components[n].rules), e.components[n].rules2 && t[n].ruler2.enableOnly(e.components[n].rules2));
        }),
      this
    );
  }),
  (_m.prototype.enable = function (e, t) {
    let n = [];
    (Array.isArray(e) || (e = [e]),
      [`core`, `block`, `inline`].forEach(function (t) {
        n = n.concat(this[t].ruler.enable(e, !0));
      }, this),
      (n = n.concat(this.inline.ruler2.enable(e, !0))));
    let r = e.filter(function (e) {
      return n.indexOf(e) < 0;
    });
    if (r.length && !t) throw Error(`MarkdownIt. Failed to enable unknown rule(s): ` + r);
    return this;
  }),
  (_m.prototype.disable = function (e, t) {
    let n = [];
    (Array.isArray(e) || (e = [e]),
      [`core`, `block`, `inline`].forEach(function (t) {
        n = n.concat(this[t].ruler.disable(e, !0));
      }, this),
      (n = n.concat(this.inline.ruler2.disable(e, !0))));
    let r = e.filter(function (e) {
      return n.indexOf(e) < 0;
    });
    if (r.length && !t) throw Error(`MarkdownIt. Failed to disable unknown rule(s): ` + r);
    return this;
  }),
  (_m.prototype.use = function (e) {
    let t = [this].concat(Array.prototype.slice.call(arguments, 1));
    return (e.apply(e, t), this);
  }),
  (_m.prototype.parse = function (e, t) {
    if (typeof e != `string`) throw Error(`Input data should be a String`);
    let n = new this.core.State(e, this, t);
    return (this.core.process(n), n.tokens);
  }),
  (_m.prototype.render = function (e, t) {
    return ((t ||= {}), this.renderer.render(this.parse(e, t), this.options, t));
  }),
  (_m.prototype.parseInline = function (e, t) {
    let n = new this.core.State(e, this, t);
    return ((n.inlineMode = !0), this.core.process(n), n.tokens);
  }),
  (_m.prototype.renderInline = function (e, t) {
    return ((t ||= {}), this.renderer.render(this.parseInline(e, t), this.options, t));
  }));
var vm = (e) => new window.DOMParser().parseFromString(`<!doctype html><body>` + e + `</body>`, `text/html`);
function ym(e) {
  let t = e.ownerDocument;
  return (
    Array.from(e.querySelectorAll(`img`)).forEach((n) => {
      let r = t.createElement(`figure`),
        i = t.createElement(`figcaption`),
        a = t.createElement(`img`);
      ((i.textContent = n.getAttribute(`alt`) || n.getAttribute(`title`) || ``), a.setAttribute(`src`, n.getAttribute(`src`) || ``), r.appendChild(a), r.appendChild(i));
      let o = n;
      for (; o.parentElement && o.parentElement !== e;) o = o.parentElement;
      if (o === n) {
        n.replaceWith(r);
        return;
      }
      let s = o.cloneNode(!0);
      (s.querySelectorAll(`img`).forEach((e) => e.remove()), s.textContent.trim() ? (o.after(r), n.remove()) : o.replaceWith(r));
    }),
    e.querySelectorAll(`pre`).forEach((e) => {
      let n = t.createElement(`p`);
      ((n.textContent = e.textContent), e.replaceWith(n));
    }),
    e
  );
}
function bm(e) {
  return Ke.fromSchema(O)
    .parse(ym(vm(e).body))
    .toJSON();
}
var xm = new _m(`commonmark`, { html: !1, linkify: !0, typographer: !1 });
function Sm(e) {
  return bm(xm.render(String(e)));
}
function Cm(e) {
  let t = String(e).replace(
      /\r\n?/g,
      `
`,
    ),
    n = /\n\s*\n/.test(t)
      ? t.split(/\n\s*\n/)
      : t.split(`
`),
    r = (e) => e.replace(/[&<>]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;` })[e]);
  return bm(n.map((e) => `<p>` + r(e.trim()).replace(/\n/g, `<br>`) + `</p>`).join(``));
}
async function wm(t) {
  let n =
    (
      await r(async () => {
        let { default: t } = await import(`./lib.js`).then((t) => e(t.default));
        return { default: t };
      }, [])
    ).default || (await r(() => import(`./lib.js`).then((t) => e(t.default)), []));
  return bm(
    (
      await n.convertToHtml(
        { arrayBuffer: t },
        { convertImage: n.images.imgElement((e) => e.read(`base64`).then((t) => ({ src: `data:` + e.contentType + `;base64,` + t }))) },
      )
    ).value,
  );
}
function Tm(e) {
  let t = String(e),
    n = 0,
    r = ``,
    i = ``,
    a = 0,
    o = 0,
    s = 1,
    c = 0,
    l = [],
    u = { b: 0, i: 0, u: 0 },
    d = (() => {
      try {
        return new TextDecoder(`windows-1252`);
      } catch {
        return null;
      }
    })(),
    f =
      /^(fonttbl|colortbl|stylesheet|info|pict|object|header|footer|headerl|headerr|footerl|footerr|footnote|xmlnstbl|listtable|listoverridetable|rsidtbl|generator|themedata|colorschememapping|datastore|latentstyles|pgdsctbl|filetbl|revtbl|bkmkstart|bkmkend|field|fldinst)$/,
    p = ``,
    m = (e) => (e === `&` ? `&amp;` : e === `<` ? `&lt;` : e === `>` ? `&gt;` : e),
    h = (e) => {
      if (a || !e) return;
      if (c) {
        let t = Math.min(c, e.length);
        if (((e = e.slice(t)), (c -= t), !e)) return;
      }
      let t = (u.b ? `b` : ``) + (u.i ? `i` : ``) + (u.u ? `u` : ``);
      (t !== p && ((i += _(p) + g(t)), (p = t)), (i += Array.from(e).map(m).join(``)));
    },
    g = (e) =>
      e
        .split(``)
        .map((e) => `<` + e + `>`)
        .join(``),
    _ = (e) =>
      e
        .split(``)
        .reverse()
        .map((e) => `</` + e + `>`)
        .join(``),
    v = () => {
      ((i += _(p)), (p = ``), (r += `<p>` + i + `</p>`), (i = ``));
    };
  for (; n < t.length;) {
    let e = t[n];
    if (e === `{`) {
      (l.push({ ...u, skip: a, uc: s }), o++, n++, t.startsWith(`\\*`, n) && (a ||= o));
      continue;
    }
    if (e === `}`) {
      let e = l.pop() || { b: 0, i: 0, u: 0, skip: 0, uc: 1 };
      (a && a >= o && (a = e.skip), o--, (u.b = e.b), (u.i = e.i), (u.u = e.u), (s = e.uc), n++);
      continue;
    }
    if (e === `\\`) {
      let e = t[n + 1];
      if (e === `'`) {
        let e = t.substr(n + 2, 2),
          r = parseInt(e, 16);
        (h(d ? d.decode(new Uint8Array([r])) : String.fromCharCode(r)), (n += 4));
        continue;
      }
      if (e === `\\` || e === `{` || e === `}`) {
        (h(e), (n += 2));
        continue;
      }
      if (e === `~`) {
        (h(`\xA0`), (n += 2));
        continue;
      }
      if (e === `-` || e === `_`) {
        n += 2;
        continue;
      }
      if (
        e ===
          `
` ||
        e === `\r`
      ) {
        (a || v(), (n += 2));
        continue;
      }
      let r = /^\\([a-zA-Z]+)(-?\d+)? ?/.exec(t.slice(n, n + 40));
      if (!r) {
        n++;
        continue;
      }
      let i = r[1],
        l = r[2] == null ? null : +r[2];
      if (((n += r[0].length), f.test(i))) {
        a ||= o;
        continue;
      }
      if (a) continue;
      if (i === `par` || i === `sect` || i === `page`) v();
      else if (i === `line`)
        h(`
`);
      else if (i === `tab`) h(`	`);
      else if (i === `b`) u.b = l === 0 ? 0 : 1;
      else if (i === `i`) u.i = l === 0 ? 0 : 1;
      else if (i === `ul`) u.u = l === 0 ? 0 : 1;
      else if (i === `ulnone`) u.u = 0;
      else if (i === `plain`) ((u.b = 0), (u.i = 0), (u.u = 0));
      else if (i === `uc`) s = l || 1;
      else if (i === `u`) {
        let e = l;
        (e < 0 && (e += 65536), h(String.fromCharCode(e)), (c = s));
      } else
        i === `emdash`
          ? h(`—`)
          : i === `endash`
            ? h(`–`)
            : i === `lquote`
              ? h(`‘`)
              : i === `rquote`
                ? h(`’`)
                : i === `ldblquote`
                  ? h(`“`)
                  : i === `rdblquote`
                    ? h(`”`)
                    : i === `bullet` && h(`•`);
      continue;
    }
    if (
      e === `\r` ||
      e ===
        `
`
    ) {
      n++;
      continue;
    }
    let r = n;
    for (
      ;
      r < t.length &&
      !`\\{}\r
`.includes(t[r]);
    )
      r++;
    (h(t.slice(n, r)), (n = r));
  }
  return (i && v(), r.replace(/<p><\/p>(?=<p><\/p>)/g, ``).replace(/\n/g, `<br>`));
}
var Em = (e) => bm(Tm(e)),
  Dm = k.nodes;
function Om(e) {
  let t = [],
    n = /(\*\*\*|\*\*|\*|_)(.+?)\1/g,
    r = 0,
    i;
  for (; (i = n.exec(e));) {
    i.index > r && t.push(k.text(e.slice(r, i.index)));
    let n =
      i[1] === `***`
        ? [k.marks.strong.create(), k.marks.em.create()]
        : i[1] === `**`
          ? [k.marks.strong.create()]
          : i[1] === `*`
            ? [k.marks.em.create()]
            : [k.marks.underline.create()];
    (i[2] && t.push(k.text(i[2], n)), (r = i.index + i[0].length));
  }
  return (r < e.length && t.push(k.text(e.slice(r))), t.filter((e) => e.text));
}
var km = (e, t) => Dm[e].create(e === `scene` ? { id: fc() } : null, t ? Om(t) : null);
function Am(e) {
  let t = String(e)
      .replace(
        /\r\n?/g,
        `
`,
      )
      .replace(/\/\*[\s\S]*?\*\//g, ``)
      .replace(/\[\[[\s\S]*?\]\]/g, ``).split(`
`),
    n = 0,
    r = ``;
  if (/^\s*[A-Za-z ]+:\s*\S?/.test(t[0] || ``) && !/^(INT|EXT|EST)/i.test(t[0]))
    for (; n < t.length && t[n].trim() !== ``;) {
      let e = /^\s*title:\s*(.*)$/i.exec(t[n]);
      (e && (r = e[1].trim()), n++);
    }
  let i = [],
    a = (e) => e < 0 || e >= t.length || t[e].trim() === ``;
  for (; n < t.length; n++) {
    let e = t[n],
      r = e.trim();
    if (!r || /^={3,}$/.test(r) || /^#/.test(r) || /^=[^=]/.test(r)) continue;
    if ((/^(INT|EXT|EST|INT\.\/EXT|INT\/EXT|I\/E)[ .]/i.test(r) && a(n - 1)) || /^\.[A-Za-z0-9]/.test(r)) {
      i.push(km(`scene`, r.replace(/^\./, ``)));
      continue;
    }
    if (/^>.*<$/.test(r)) {
      i.push(km(`general`, r.replace(/^>\s*|\s*<$/g, ``)));
      continue;
    }
    if (/^>/.test(r) || (/^[A-Z0-9 .'\-]+TO:$/.test(r) && a(n - 1) && a(n + 1))) {
      i.push(km(`transition`, r.replace(/^>\s*/, ``)));
      continue;
    }
    if (/^!/.test(r)) {
      i.push(km(`action`, r.slice(1)));
      continue;
    }
    let o = /^@/.test(r),
      s = /^[^a-z]*[A-Z][^a-z]*$/.test(r.replace(/\(.*?\)/g, ``)) && !/^[!]/.test(r);
    if ((o || s) && a(n - 1) && !a(n + 1)) {
      for (i.push(km(`character`, r.replace(/^@/, ``).replace(/\s*\^$/, ``))); n + 1 < t.length && t[n + 1].trim() !== ``;) {
        n++;
        let e = t[n].trim();
        i.push(km(/^\(.*\)$/.test(e) ? `paren` : `dialogue`, e));
      }
      continue;
    }
    let c = e.replace(/^\s+/, ``);
    for (; n + 1 < t.length && t[n + 1].trim() !== `` && !/^(INT|EXT|EST)[ .]/i.test(t[n + 1].trim());)
      (n++,
        (c +=
          `
` + t[n].trim()));
    i.push(
      Dm.action.create(
        null,
        c
          .split(
            `
`,
          )
          .flatMap((e, t) => (t ? [Dm.hard_break.create(), ...Om(e)] : Om(e))),
      ),
    );
  }
  return (i.length || i.push(Dm.action.create()), { doc: k.node(`doc`, null, i).toJSON(), title: r });
}
var jm = {
  "Scene Heading": `scene`,
  Action: `action`,
  Character: `character`,
  Parenthetical: `paren`,
  Dialogue: `dialogue`,
  Transition: `transition`,
  Shot: `shot`,
  General: `general`,
};
function Mm(e) {
  let t = new window.DOMParser().parseFromString(String(e), `text/xml`),
    n = [];
  return (
    t.querySelectorAll(`Content > Paragraph`).forEach((e) => {
      let t = jm[e.getAttribute(`Type`)] || `action`,
        r = [];
      (e.querySelectorAll(`:scope > Text`).forEach((e) => {
        let t = e.getAttribute(`Style`) || ``,
          n = [];
        (/Bold/.test(t) && n.push(k.marks.strong.create()),
          /Italic/.test(t) && n.push(k.marks.em.create()),
          /Underline/.test(t) && n.push(k.marks.underline.create()),
          e.textContent && r.push(k.text(e.textContent, n)));
      }),
        n.push(Dm[t].create(t === `scene` ? { id: fc() } : null, r)));
    }),
    n.length || n.push(Dm.action.create()),
    k.node(`doc`, null, n).toJSON()
  );
}
function Nm(e) {
  let t = (e) => (
    (e.content &&= e.content.filter((e) => !(e.type === `text` && (e.marks || []).some((e) => e.type === `ins`))).map(t)),
    e.marks && ((e.marks = e.marks.filter((e) => e.type !== `del` && e.type !== `comment` && e.type !== `ins`)), e.marks.length || delete e.marks),
    e
  );
  return t(JSON.parse(JSON.stringify(e)));
}
var Pm = (e) => {
  let t = ``;
  return (
    e.forEach((e) => {
      t += e.isText
        ? e.text
        : e.type.name === `hard_break`
          ? `
`
          : ``;
    }),
    t
  );
};
function Fm(e) {
  let t = ``;
  return (
    e.forEach((e) => {
      if (e.type.name === `hard_break`) {
        t += `  
`;
        return;
      }
      if (!e.isText) return;
      let n = e.text.replace(/([\\*_`[\]])/g, `\\$1`),
        r = (t) => e.marks.some((e) => e.type.name === t),
        i = e.marks.find((e) => e.type.name === `link`);
      (r(`em`) && (n = `*` + n + `*`), r(`strong`) && (n = `**` + n + `**`), i && (n = `[` + n + `](` + i.attrs.href + `)`), (t += n));
    }),
    t
  );
}
function Im(e, t = (e) => e) {
  let n = b.fromJSON(O, Nm(e)),
    r = [],
    i = (e, n = ``) => {
      let a = e.type.name;
      if (a === `paragraph`) r.push(n + Fm(e));
      else if (a === `heading`) r.push(`#`.repeat(e.attrs.level) + ` ` + Fm(e));
      else if (a === `blockquote`) e.forEach((e) => i(e, n + `> `));
      else if (a === `bullet_list`) e.forEach((e) => e.forEach((e, t, r) => i(e, n + (r === 0 ? `- ` : `  `))));
      else if (a === `ordered_list`) {
        let t = e.attrs.order;
        e.forEach((e) => {
          (e.forEach((e, r, a) => i(e, n + (a === 0 ? t + `. ` : `   `))), t++);
        });
      } else
        a === `horizontal_rule`
          ? r.push(`---`)
          : a === `scene_break`
            ? r.push(`* * *`)
            : a === `figure`
              ? r.push(`![` + Pm(e) + `](` + (e.attrs.path ? t(e.attrs.path) : `image`) + `)`)
              : a === `kicker`
                ? r.push(n + Fm(e).toUpperCase())
                : a === `standfirst`
                  ? r.push(n + `*` + Fm(e) + `*`)
                  : a === `byline`
                    ? r.push(n + Fm(e))
                    : a === `pullquote`
                      ? r.push(n + `> ` + Fm(e))
                      : a === `aside` && r.push(n + `> *` + Fm(e) + `*`);
    };
  return (
    n.forEach((e) => i(e)),
    r.join(`

`) +
      `
`
  );
}
function Lm(e) {
  let t = b.fromJSON(O, Nm(e)),
    n = [],
    r = (e, t = ``) => {
      let i = e.type.name;
      if (e.isTextblock && i !== `figure`) n.push(t + Pm(e));
      else if (i === `figure`) n.push(`[image: ` + Pm(e) + `]`);
      else if (i === `scene_break`) n.push(`* * *`);
      else if (i === `horizontal_rule`) n.push(``);
      else if (i === `bullet_list` || i === `ordered_list`) {
        let n = e.attrs.order || 1;
        e.forEach((e) => {
          (e.forEach((e, a, o) => r(e, t + (o === 0 ? (i === `bullet_list` ? `• ` : n + `. `) : `   `))), n++);
        });
      } else e.forEach((e) => r(e, t + (i === `blockquote` ? `    ` : ``)));
    };
  return (
    t.forEach((e) => r(e)),
    n.join(`

`) +
      `
`
  );
}
function Rm(e) {
  let t = b.fromJSON(k, Nm(e)),
    n = [];
  return (t.forEach((e) => n.push({ type: e.type.name, node: e, text: Pm(e) })), n);
}
function zm(e) {
  let t = ``;
  return (
    e.forEach((e) => {
      if (e.type.name === `hard_break`) {
        t += `
`;
        return;
      }
      if (!e.isText) return;
      let n = e.text,
        r = (t) => e.marks.some((e) => e.type.name === t);
      (r(`underline`) && (n = `_` + n + `_`), r(`em`) && (n = `*` + n + `*`), r(`strong`) && (n = `**` + n + `**`), (t += n));
    }),
    t
  );
}
function Bm(e, t = ``) {
  let n = t ? [`Title: ` + t, ``] : [],
    r = ``;
  return (
    Rm(e).forEach((e) => {
      let t = zm(e.node).trim();
      (((e.type !== `paren` && e.type !== `dialogue`) || ![`character`, `paren`, `dialogue`].includes(r)) && n.push(``),
        e.type === `scene`
          ? n.push(/^(INT|EXT|EST|I\/E)[ .]/i.test(t) ? t.toUpperCase() : `.` + t.toUpperCase())
          : e.type === `character`
            ? n.push(/[a-z]/.test(t) ? `@` + t : t.toUpperCase())
            : e.type === `paren`
              ? n.push(/^\(.*\)$/.test(t) ? t : `(` + t + `)`)
              : e.type === `transition`
                ? n.push(/TO:$/i.test(t) ? t.toUpperCase() : `> ` + t.toUpperCase())
                : e.type === `shot`
                  ? n.push(t.toUpperCase())
                  : e.type === `action` && /^[^a-z]+$/.test(t) && /[A-Z]/.test(t)
                    ? n.push(`!` + t)
                    : n.push(t),
        (r = e.type));
    }),
    n
      .join(
        `
`,
      )
      .replace(/^\n+/, ``) +
      `
`
  );
}
var Vm = {
    scene: `Scene Heading`,
    action: `Action`,
    character: `Character`,
    paren: `Parenthetical`,
    dialogue: `Dialogue`,
    transition: `Transition`,
    shot: `Shot`,
    general: `General`,
  },
  Hm = (e) => String(e).replace(/[&<>"]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e]);
function Um(e, t = ``) {
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="no" ?>
<FinalDraft DocumentType="Script" Template="No" Version="5">
  <Content>
` +
    Rm(e).map((e) => {
      let t = [];
      return (
        e.node.forEach((n) => {
          if (n.type.name === `hard_break`) {
            t.push(`<Text>
</Text>`);
            return;
          }
          if (!n.isText) return;
          let r = [];
          (n.marks.some((e) => e.type.name === `strong`) && r.push(`Bold`),
            n.marks.some((e) => e.type.name === `em`) && r.push(`Italic`),
            n.marks.some((e) => e.type.name === `underline`) && r.push(`Underline`));
          let i = [`scene`, `character`, `transition`, `shot`].includes(e.type) ? n.text.toUpperCase() : n.text;
          t.push(`<Text` + (r.length ? ` Style="` + r.join(`+`) + `"` : ``) + `>` + Hm(i) + `</Text>`);
        }),
        `    <Paragraph Type="` + Vm[e.type] + `">` + (t.join(``) || `<Text></Text>`) + `</Paragraph>`
      );
    }).join(`
`) +
    `
  </Content>
` +
    (t
      ? `  <TitlePage><Content><Paragraph Alignment="Center" Type="General"><Text>` +
        Hm(t) +
        `</Text></Paragraph></Content></TitlePage>
`
      : ``) +
    `</FinalDraft>
`
  );
}
function Wm(e) {
  let t = { action: 61, scene: 61, general: 61, shot: 61, character: 38, paren: 26, dialogue: 35, transition: 16 },
    n = { scene: 2, action: 1, character: 1, transition: 1, shot: 1, general: 1, paren: 0, dialogue: 0 },
    r = 0;
  try {
    Rm(e).forEach((e) => {
      r +=
        (n[e.type] || 0) +
        Math.max(
          1,
          e.text
            .split(
              `
`,
            )
            .reduce((n, r) => n + Math.max(1, Math.ceil(r.length / (t[e.type] || 61))), 0),
        );
    });
  } catch {
    return 0;
  }
  return r / 55;
}
async function Gm(e, t) {
  let n = await r(() => import(`./dist.js`), []),
    { Document: i, Packer: a, Paragraph: o, TextRun: s, HeadingLevel: c, AlignmentType: l, ImageRun: u, PageBreak: d } = n,
    f = (e, t = {}) => {
      let n = [];
      return (
        e.forEach((e) => {
          if (e.type.name === `hard_break`) {
            n.push(new s({ break: 1, ...t }));
            return;
          }
          if (!e.isText) return;
          let r = (t) => e.marks.some((e) => e.type.name === t);
          n.push(
            new s({
              text: e.text,
              bold: r(`strong`) || t.bold,
              italics: r(`em`) || t.italics,
              underline: r(`underline`) ? {} : void 0,
              font: t.font,
              size: t.size,
              allCaps: t.allCaps,
            }),
          );
        }),
        n
      );
    },
    p = [];
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    if ((n > 0 && t.pageBreaks && p.push(new o({ children: [new d()] })), r.kind === `folder`)) {
      p.push(new o({ heading: c.TITLE, children: [new s(r.title)] }));
      continue;
    }
    if (r.type === `screenplay`) {
      let e = { font: `Courier Prime`, size: 24 },
        t = { scene: [0, 0], action: [0, 0], general: [0, 0], shot: [0, 0], character: [3168, 0], paren: [2304, 2880], dialogue: [1440, 2160], transition: [0, 0] };
      Rm(r.doc).forEach((n) => {
        let r = [`scene`, `character`, `transition`, `shot`].includes(n.type);
        p.push(
          new o({
            indent: { left: t[n.type][0], right: t[n.type][1] },
            alignment: n.type === `transition` ? l.RIGHT : l.LEFT,
            spacing: { before: n.type === `paren` || n.type === `dialogue` ? 0 : 240, after: 0, line: 240 },
            keepNext: n.type === `scene` || n.type === `character`,
            children: f(n.node, { ...e, allCaps: r }),
          }),
        );
      });
      continue;
    }
    t.titles && r.title && p.push(new o({ heading: c.HEADING_1, children: [new s(r.title)] }));
    let i = b.fromJSON(O, Nm(r.doc));
    for (let e of i.content.content) {
      let n = e.type.name;
      if (n === `paragraph`) p.push(new o({ children: f(e), spacing: { after: 160 } }));
      else if (n === `heading`) p.push(new o({ heading: [c.HEADING_1, c.HEADING_2, c.HEADING_3][e.attrs.level - 1], children: f(e) }));
      else if (n === `kicker`) p.push(new o({ children: f(e, { allCaps: !0, size: 18, characterSpacing: 40 }), spacing: { after: 60 } }));
      else if (n === `standfirst`) p.push(new o({ children: f(e, { size: 28 }), spacing: { after: 200 } }));
      else if (n === `byline`)
        p.push(
          new o({ children: f(e, { size: 20, italics: !0 }), spacing: { after: 320 }, border: { bottom: { style: `single`, size: 4, color: `999999`, space: 6 } } }),
        );
      else if (n === `pullquote`)
        p.push(
          new o({
            alignment: l.CENTER,
            indent: { left: 720, right: 720 },
            spacing: { before: 240, after: 240 },
            border: { top: { style: `single`, size: 6, color: `000000`, space: 8 }, bottom: { style: `single`, size: 6, color: `000000`, space: 8 } },
            children: f(e, { size: 30 }),
          }),
        );
      else if (n === `aside`)
        p.push(
          new o({
            indent: { left: 360, right: 360 },
            shading: { fill: `F0F0F0`, type: `clear`, color: `auto` },
            spacing: { before: 120, after: 200 },
            children: f(e, { size: 20 }),
          }),
        );
      else if (n === `blockquote`) e.descendants((e) => !e.isTextblock || (p.push(new o({ indent: { left: 720, right: 720 }, children: f(e, { italics: !0 }) })), !1));
      else if (n === `bullet_list` || n === `ordered_list`) {
        let t = e.attrs.order || 1;
        e.forEach((e) => {
          (e.forEach((e, r, i) => {
            e.isTextblock && p.push(new o({ indent: { left: 720, hanging: 360 }, children: [new s(i === 0 ? (n === `bullet_list` ? `•	` : t + `.	`) : `	`), ...f(e)] }));
          }),
            t++);
        });
      } else if (n === `scene_break`) p.push(new o({ alignment: l.CENTER, children: [new s(`* * *`)] }));
      else if (n === `horizontal_rule`) p.push(new o({ border: { bottom: { style: `single`, size: 6, color: `000000`, space: 1 } }, children: [] }));
      else if (n === `figure`) {
        let n = e.attrs.path && t.image ? await t.image(e.attrs.path).catch(() => null) : null;
        if (n) {
          let e = Math.round((440 * n.h) / n.w);
          p.push(new o({ alignment: l.CENTER, children: [new u({ type: `png`, data: n.data, transformation: { width: 440, height: e } })] }));
        } else p.push(new o({ alignment: l.CENTER, children: [new s({ text: `[image]`, italics: !0 })] }));
        p.push(new o({ alignment: l.CENTER, spacing: { after: 240 }, children: f(e, { italics: !0, size: 18 }) }));
      }
    }
  }
  let m = e.some((e) => e.type === `screenplay`),
    h = new n.Document({
      creator: `cormac · function-system`,
      title: t.title || ``,
      styles: { default: { document: { run: { font: m ? `Courier Prime` : `Georgia`, size: 24 } } } },
      sections: [{ properties: m ? { page: { margin: { top: 1440, bottom: 1440, left: 2160, right: 1440 } } } : {}, children: p }],
    });
  return a.toBlob(h);
}
function Km(e, t) {
  let n = (e) => String(e).replace(/[&<>"]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e]),
    r = (e) => {
      let t = ``;
      return (
        e.forEach((e) => {
          if (e.type.name === `hard_break`) {
            t += `<br>`;
            return;
          }
          if (!e.isText) return;
          let r = n(e.text);
          (e.marks.forEach((e) => {
            (e.type.name === `em` && (r = `<i>` + r + `</i>`),
              e.type.name === `strong` && (r = `<b>` + r + `</b>`),
              e.type.name === `underline` && (r = `<u>` + r + `</u>`),
              e.type.name === `link` && (r = `<a href="` + n(e.attrs.href) + `">` + r + `</a>`));
          }),
            (t += r));
        }),
        t
      );
    },
    i = ``,
    a = !1;
  e.forEach((e, o) => {
    if (e.kind === `folder`) {
      i += `<h1 class="ch">` + n(e.title) + `</h1>`;
      return;
    }
    if (e.type === `screenplay`) {
      ((a = !0),
        Rm(e.doc).forEach((e) => {
          i += `<p class="s-` + e.type + `">` + r(e.node) + `</p>`;
        }));
      return;
    }
    t.titles && e.title && (i += `<h2 class="st">` + n(e.title) + `</h2>`);
    let s = b.fromJSON(O, Nm(e.doc)),
      c = (e) => {
        let n = e.type.name;
        if (n === `paragraph`) return `<p>` + r(e) + `</p>`;
        if (n === `heading`) return `<h` + (e.attrs.level + 1) + `>` + r(e) + `</h` + (e.attrs.level + 1) + `>`;
        if (n === `blockquote`) {
          let t = ``;
          return (
            e.forEach((e) => {
              t += c(e);
            }),
            `<blockquote>` + t + `</blockquote>`
          );
        }
        if (n === `bullet_list` || n === `ordered_list`) {
          let t = ``;
          return (
            e.forEach((e) => {
              let n = ``;
              (e.forEach((e) => {
                n += c(e);
              }),
                (t += `<li>` + n + `</li>`));
            }),
            n === `bullet_list` ? `<ul>` + t + `</ul>` : `<ol start="` + e.attrs.order + `">` + t + `</ol>`
          );
        }
        if (n === `scene_break`) return `<p class="sb">* * *</p>`;
        if (n === `horizontal_rule`) return `<hr>`;
        if (n === `kicker` || n === `standfirst` || n === `byline` || n === `pullquote` || n === `aside`) return `<p class="` + n + `">` + r(e) + `</p>`;
        if (n === `figure`) {
          let n = t.urls && t.urls[e.attrs.path],
            i = String(e.attrs.ratio || `3:2`).replace(`:`, ` / `);
          return (
            `<figure>` +
            (n ? `<img src="` + n + `" alt="">` : `<div class="ph" style="aspect-ratio:` + i + `"><span>image</span></div>`) +
            `<figcaption>` +
            r(e) +
            `</figcaption></figure>`
          );
        }
        return ``;
      };
    s.forEach((e) => {
      i += c(e);
    });
  });
  let o = a
    ? `@page{size:letter;margin:1in 1in 1in 1.5in}body{font:12pt/1 "Courier Prime","Courier New",monospace;margin:0}p{margin:0;white-space:pre-wrap}.s-scene,.s-action,.s-general,.s-shot,.s-character,.s-transition{margin-top:12pt}.s-scene,.s-character,.s-transition,.s-shot{text-transform:uppercase}.s-scene{break-after:avoid}.s-character{margin-left:2.2in;break-after:avoid}.s-paren{margin-left:1.6in;margin-right:2in}.s-dialogue{margin-left:1in;margin-right:1.5in}.s-transition{text-align:right}h1.ch{font:12pt "Courier Prime",monospace;text-transform:uppercase;text-align:center;margin:0 0 24pt;break-before:page}h1.ch:first-child{break-before:auto}`
    : `@page{size:A4;margin:22mm 22mm 24mm}body{font:11.5pt/1.5 "EB Garamond",Georgia,serif;margin:0;color:#000}h1.ch{font-size:20pt;font-weight:600;margin:0 0 18pt;break-before:page}h1.ch:first-child{break-before:auto}h2,h2.st{font-size:15pt;font-weight:600;margin:18pt 0 8pt}h3{font-size:13pt;font-weight:600;margin:14pt 0 6pt}h4{font-size:11.5pt;font-style:italic;font-weight:400;margin:12pt 0 4pt}p{margin:0 0 8pt}blockquote{margin:8pt 24pt;font-style:italic}.sb{text-align:center;margin:14pt 0}figure{margin:14pt 0;break-inside:avoid}figure img{width:100%;display:block;image-rendering:pixelated}figure .ph{background:repeating-linear-gradient(45deg,#000 0 1px,#fff 1px 6px);display:flex;align-items:center;justify-content:center}figure .ph span{background:#fff;padding:2px 6px;font:9pt sans-serif}figcaption{font-size:9.5pt;margin-top:5pt}a{color:inherit}.kicker{font:8.5pt/1.4 Helvetica,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#444;margin:0 0 4pt}.standfirst{font-size:13.5pt;line-height:1.4;color:#333;margin:0 0 10pt}.byline{font:9pt/1.5 Helvetica,Arial,sans-serif;color:#666;margin:0 0 16pt;padding-bottom:8pt;border-bottom:.5pt solid #999}.pullquote{font-size:16pt;line-height:1.3;text-align:center;margin:16pt 18pt;padding:10pt 0;border-top:.75pt solid #000;border-bottom:.75pt solid #000}.aside{font:9.5pt/1.5 Helvetica,Arial,sans-serif;color:#333;background:#f0f0f0;padding:7pt 10pt;margin:0 0 10pt}`;
  return (
    `<!doctype html><html><head><meta charset="utf-8"><title>` +
    n(t.title || `cormac`) +
    `</title><style>` +
    o +
    `</style></head><body>` +
    (t.title && !a ? `<p style="font-size:9pt;letter-spacing:.12em;text-transform:uppercase;margin:0 0 24pt">` + n(t.title) + `</p>` : ``) +
    i +
    `</body></html>`
  );
}
var qm = window.FS_CONFIG || {},
  F = n(qm.url, qm.key, { auth: { persistSession: !0, autoRefreshToken: !0, detectSessionInUrl: !1, lock: (e, t, n) => n() } }),
  I = new URLSearchParams(location.search).get(`id`) || ``,
  Jm = `xnihil-media`,
  Ym = 52428800,
  L = (e, t = document) => t.querySelector(e),
  Xm = (e, t = document) => Array.from(t.querySelectorAll(e)),
  R = (e) => String(e ?? ``).replace(/[&<>"]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e]),
  Zm = (e, t, n) => Math.max(t, Math.min(n, e)),
  Qm = (e) => JSON.parse(JSON.stringify(e)),
  $m = () => new Date().toISOString(),
  eh = {
    get(e, t) {
      try {
        let n = localStorage.getItem(`cormac.` + e);
        return n == null ? t : JSON.parse(n);
      } catch {
        return t;
      }
    },
    set(e, t) {
      try {
        localStorage.setItem(`cormac.` + e, JSON.stringify(t));
      } catch {}
    },
  },
  z = null,
  B = {},
  th = ``,
  nh = ``,
  rh = !1,
  ih = !1,
  V = {
    sel: null,
    view: `write`,
    tab: `sheet`,
    zen: !1,
    suggest: !1,
    beatMode: `board`,
    beatSel: null,
    lang: `auto`,
    showDone: !1,
    newComment: null,
    comment: null,
    focus: eh.get(`focus`, `paragraph`),
    typewriter: eh.get(`typewriter`, !0),
    font: eh.get(`font`, `serif`),
    size: eh.get(`size`, 20),
    width: eh.get(`width`, 660),
  },
  ah = { article: `article`, book: `book`, screenplay: `screenplay`, notes: `notes` },
  oh = { text: `text`, screenplay: `screenplay`, note: `note` },
  sh = [
    [``, `no status`],
    [`todo`, `to do`],
    [`draft`, `first draft`],
    [`revised`, `revised`],
    [`final`, `final`],
  ],
  ch = [``, `#1a2bff`, `#ff5b3f`, `#e8b100`, `#2f9e6b`, `#9a9a9a`],
  lh = [``, `#1a2bff`, `#ff5b3f`, `#ffd84d`, `#7ad1a8`, `#b5b5b5`],
  H = (e) => z.sheets.find((t) => t.id === e),
  uh = (e) => z.sheets.filter((t) => (t.parent || null) === e && !t.trash).sort((e, t) => e.ix - t.ix);
function dh(e, t, n = 0) {
  uh(e).forEach((e) => {
    (t(e, n), e.kind === `folder` && dh(e.id, t, n + 1));
  });
}
function fh() {
  let e = [];
  return (
    dh(null, (t) => {
      t.kind === `sheet` && t.type !== `note` && e.push(t);
    }),
    e
  );
}
function ph(e) {
  if (e === `all`) return fh();
  let t = e && H(e);
  if (!t || t.trash) return [];
  if (t.kind === `sheet`) return [t];
  let n = [];
  return (
    dh(t.id, (e) => {
      e.kind === `sheet` && n.push(e);
    }),
    n
  );
}
var mh = `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
  hh = `Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.`,
  gh = `Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
  U = (e, t, n) => Object.assign({ type: e, content: t ? [{ type: `text`, text: t }] : [] }, n ? { attrs: n } : {}),
  _h = (e, t) => [U(`paragraph`, ``), { type: `paragraph`, content: [{ type: `text`, text: e, marks: [{ type: `strong` }] }] }, U(`paragraph`, t)],
  vh = {
    text: [
      {
        id: `feature`,
        name: `feature`,
        hint: `kicker, title, standfirst, byline, subheadings, a pull quote, a picture with its caption, an aside`,
        doc: [
          U(`kicker`, `Lorem ipsum`),
          U(`heading`, `Dolor sit amet, consectetur adipiscing`, { level: 1 }),
          U(`standfirst`, mh),
          U(`byline`, `by Lorem Ipsum · 29 october 2026`),
          U(`paragraph`, mh + ` ` + hh),
          U(`paragraph`, gh + ` ` + mh),
          U(`heading`, `Sed do eiusmod`, { level: 2 }),
          U(`paragraph`, hh),
          U(`pullquote`, `Ut enim ad minim veniam, quis nostrud exercitation ullamco.`),
          U(`paragraph`, mh + ` ` + gh),
          ((e) => ({ type: `figure`, attrs: { path: ``, orig: ``, ratio: `3:2`, algo: `atkinson`, contrast: 10, src: `` }, content: [{ type: `text`, text: e }] }))(
            `Lorem ipsum dolor sit amet: a caption under the picture.`,
          ),
          U(`paragraph`, hh),
          U(`heading`, `Tempor incididunt`, { level: 2 }),
          U(`paragraph`, mh),
          U(`aside`, `Lorem ipsum: dolor sit amet, consectetur adipiscing elit. Where, when, how much.`),
          U(`paragraph`, gh),
        ],
      },
      {
        id: `news`,
        name: `news`,
        hint: `title, standfirst, byline, the facts first`,
        doc: [
          U(`heading`, `Lorem ipsum dolor sit amet`, { level: 1 }),
          U(`standfirst`, gh),
          U(`byline`, `Lorem Ipsum · 29 october 2026`),
          U(`paragraph`, mh),
          U(`paragraph`, hh),
          U(`paragraph`, gh),
          U(`paragraph`, mh),
        ],
      },
      {
        id: `review`,
        name: `review`,
        hint: `kicker with what is reviewed, title, standfirst, byline, the text, an aside with the details`,
        doc: [
          U(`kicker`, `Lorem ipsum, dolor sit amet (2026)`),
          U(`heading`, `Consectetur adipiscing elit`, { level: 1 }),
          U(`standfirst`, gh),
          U(`byline`, `by Lorem Ipsum`),
          U(`paragraph`, mh + ` ` + hh),
          U(`paragraph`, gh + ` ` + mh),
          U(`pullquote`, `Duis aute irure dolor in reprehenderit.`),
          U(`paragraph`, hh),
          U(`aside`, `Lorem ipsum, dolor sit amet. Consectetur, Milan, until 29 november. Adipiscing elit, €12.`),
        ],
      },
      {
        id: `interview`,
        name: `interview`,
        hint: `title, standfirst, byline, an introduction, then questions in bold and answers`,
        doc: [
          U(`heading`, `Lorem ipsum: “dolor sit amet”`, { level: 1 }),
          U(`standfirst`, gh),
          U(`byline`, `interview by Lorem Ipsum`),
          U(`paragraph`, mh + ` ` + hh),
        ].concat(_h(`Ut enim ad minim veniam?`, mh), _h(`Quis nostrud exercitation ullamco laboris?`, hh + ` ` + gh), _h(`Duis aute irure dolor?`, mh)),
      },
      {
        id: `treatment`,
        name: `treatment`,
        hint: `title, logline as the standfirst, byline, one part per act`,
        doc: [
          U(`heading`, `Lorem ipsum`, { level: 1 }),
          U(`standfirst`, `Logline: ` + gh),
          U(`byline`, `a film by Lorem Ipsum · treatment, first draft`),
          U(`heading`, `Act one`, { level: 2 }),
          U(`paragraph`, mh + ` ` + hh),
          U(`heading`, `Act two`, { level: 2 }),
          U(`paragraph`, gh + ` ` + mh),
          U(`heading`, `Act three`, { level: 2 }),
          U(`paragraph`, hh),
        ],
      },
      { id: `blank`, name: `blank`, hint: `nothing laid out`, doc: [U(`paragraph`, ``)] },
    ],
    screenplay: [
      {
        id: `scene`,
        name: `a scene`,
        hint: `fade in, a scene heading, action, two characters talking, a transition: every element once`,
        doc: [
          U(`transition`, `FADE IN:`),
          U(`scene`, `INT. LOREM IPSUM - DAY`),
          U(`action`, mh + ` ` + gh),
          U(`character`, `DOLOR`),
          U(`paren`, `(sit amet)`),
          U(`dialogue`, `Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.`),
          U(`character`, `AMET`),
          U(`dialogue`, `Et dolore magna aliqua?`),
          U(`action`, hh),
          U(`shot`, `CLOSE ON DOLOR`),
          U(`dialogue`, ``),
          U(`transition`, `CUT TO:`),
        ],
      },
      {
        id: `short`,
        name: `short film`,
        hint: `three scenes, day, night, day`,
        doc: [
          U(`transition`, `FADE IN:`),
          U(`scene`, `EXT. LOREM IPSUM - DAY`),
          U(`action`, mh),
          U(`character`, `DOLOR`),
          U(`dialogue`, `Sit amet, consectetur adipiscing elit.`),
          U(`scene`, `INT. SED DO EIUSMOD - NIGHT`),
          U(`action`, hh),
          U(`character`, `AMET`),
          U(`paren`, `(quietly)`),
          U(`dialogue`, `Tempor incididunt ut labore et dolore magna aliqua.`),
          U(`character`, `DOLOR`),
          U(`dialogue`, `Ut enim ad minim veniam.`),
          U(`scene`, `EXT. LOREM IPSUM - DAY`),
          U(`action`, gh),
          U(`transition`, `FADE OUT.`),
        ],
      },
      { id: `blank`, name: `blank`, hint: `a scene heading and an action line`, doc: [U(`scene`, ``), U(`action`, ``)] },
    ],
  };
function yh(e, t) {
  let n = vh[e === `screenplay` ? `screenplay` : `text`],
    r = { type: `doc`, content: Qm((n.find((e) => e.id === t) || n[0]).doc) };
  return (vg(r), r);
}
function bh(e, t) {
  let n = g_(),
    r = n && n.kind === `sheet` && (n.type === `screenplay`) == (e === `screenplay`) && !Xg(n),
    i = yh(e, t),
    a = (vh[e === `screenplay` ? `screenplay` : `text`].find((e) => e.id === t) || {}).name || t;
  if (r) {
    let e = G.get(n.id);
    if (e && !e.isDestroyed) {
      let t = b.fromJSON(e.state.schema, i);
      (e.dispatch(e.state.tr.replaceWith(0, e.state.doc.content.size, t.content).setMeta(`nosuggest`, !0)), e.focus());
    } else ((n.doc = i), W(`s`, n.id), Xh());
    J(`the sheet is laid out as ` + a + `: overwrite the latin.`, 5e3);
  } else (_g(wh({ type: e === `screenplay` ? `screenplay` : `text`, title: a, doc: i, sibling: !0 }, n ? n.id : null).id), J(`a new sheet, laid out as ` + a + `.`, 4e3));
  q();
}
function xh(e) {
  let t = e.type || `text`;
  return Object.assign(
    { id: fc(), kind: `sheet`, type: t, title: `untitled`, parent: null, ix: 0, words: 0, synopsis: ``, status: ``, label: ``, target: 0, notes: ``, open: !0 },
    e,
    { doc: e.doc || (t === `screenplay` ? yh(`screenplay`, `scene`) : bc(t)) },
  );
}
function Sh(e) {
  let t = { v: 1, mode: `cormac`, kind: e, sheets: [], comments: [], research: [], beats: [], acts: [`act one`, `act two`, `act three`], goal: 0 };
  if (e === `book`) {
    let e = xh({ kind: `folder`, title: `chapter one`, ix: 0 });
    t.sheets.push(e, xh({ title: `the beginning`, parent: e.id, ix: 0 }));
  } else
    e === `screenplay`
      ? t.sheets.push(xh({ type: `screenplay`, title: `script`, ix: 0 }))
      : e === `notes`
        ? t.sheets.push(xh({ type: `note`, title: `a note`, ix: 0 }))
        : t.sheets.push(xh({ title: `untitled`, ix: 0 }));
  return t;
}
function Ch(e) {
  uh(e).forEach((e, t) => {
    e.ix !== t && ((e.ix = t), W(`s`, e.id));
  });
}
function wh(e, t) {
  let n = null,
    r = 1e9,
    i = t ? H(t) : null;
  i && i.kind === `folder` && !e.sibling ? (n = i.id) : i && ((n = i.parent || null), (r = i.ix + 0.5));
  let a = xh(Object.assign({ parent: n, ix: r }, e));
  if ((delete a.sibling, z.sheets.push(a), W(`s`, a.id), Ch(n), n)) {
    let e = H(n);
    e && (e.open = !0);
  }
  return a;
}
var Th = { s: new Map(), c: new Map(), r: new Map(), b: new Map() },
  Eh = { s: new Set(), c: new Set(), r: new Set(), b: new Set() },
  Dh = 0,
  Oh = 0,
  kh = !1,
  Ah = null,
  jh = 0,
  Mh = 0;
function W(e, t) {
  (e === `m` ? Dh++ : Th[e].set(t, (Th[e].get(t) || 0) + 1), Fh());
}
function Nh(e, t) {
  (Eh[e].add(t), Th[e].delete(t), Fh());
}
function Ph(e) {
  let t = L(`#bst`);
  t && (t.textContent = e);
}
function Fh() {
  rh && (clearTimeout(Oh), Ph(`editing`), (Oh = setTimeout(zh, 1200)));
}
function Ih() {
  return Qm(z);
}
var Lh = { s: `sheets`, c: `comments`, r: `research`, b: `beats` };
function Rh(e) {
  for (let t of [`s`, `c`, `r`, `b`]) {
    let n = Lh[t],
      r = new Map((z[n] || []).map((e) => [e.id, e])),
      i = new Map((e[n] || []).map((e) => [e.id, e])),
      a = [];
    for (let [e, n] of i) {
      if (Eh[t].has(e)) continue;
      let i = r.get(e);
      a.push(i && Th[t].has(e) ? i : n);
    }
    for (let [e, n] of r) !i.has(e) && Th[t].has(e) && a.push(n);
    z[n] = a;
  }
  Dh || ((z.acts = e.acts || z.acts), (z.kind = e.kind || z.kind), (z.goal = e.goal == null ? z.goal : e.goal), (z.docs = e.docs || z.docs));
}
async function zh() {
  if (!rh) return;
  if (kh) {
    Fh();
    return;
  }
  ((kh = !0), Kh());
  let e = {};
  for (let t of [`s`, `c`, `r`, `b`]) e[t] = new Map(Th[t]);
  let t = Dh;
  try {
    let { data: n } = await F.from(`xn_content`).select(`data,updated_at`).eq(`id`, I).maybeSingle(),
      r = !1;
    n && n.data && n.data.mode === `cormac` && Ah && n.updated_at !== Ah && (Rh(n.data), (r = !0));
    let { data: i, error: a } = await F.from(`xn_content`).upsert({ id: I, data: Ih() }).select(`updated_at`).maybeSingle();
    if (a) throw a;
    Ah = i && i.updated_at;
    for (let t of [`s`, `c`, `r`, `b`]) for (let [n, r] of e[t]) Th[t].get(n) === r && Th[t].delete(n);
    (Dh === t && (Dh = 0), Eh.s.clear(), Eh.c.clear(), Eh.r.clear(), Eh.b.clear(), Ph(`saved`), clearTimeout(jh), (jh = setTimeout(Uh, 3e3)), Hh(), r && Vh());
  } catch (e) {
    Ph(`not saved: ` + (e.message || e));
  } finally {
    kh = !1;
  }
}
async function Bh() {
  if (!rh || kh || document.hidden) return;
  let { data: e } = await F.from(`xn_content`).select(`updated_at`).eq(`id`, I).maybeSingle();
  if (!e || e.updated_at === Ah) return;
  let { data: t } = await F.from(`xn_content`).select(`data,updated_at`).eq(`id`, I).maybeSingle();
  t && t.data && t.data.mode === `cormac` && (Kh(), Rh(t.data), (Ah = t.updated_at), Vh());
}
function Vh() {
  let e = !1;
  for (let [t, n] of G) {
    let r = H(t);
    !r || r.trash ? (e = !0) : Th.s.has(t) || (JSON.stringify(n.state.doc.toJSON()) !== JSON.stringify(r.doc) && qh(n, r.doc));
  }
  (e && Xh(), q(), X(), V.view === `beats` && fv(), qg());
}
function Hh() {
  (clearTimeout(Mh),
    (Mh = setTimeout(() => {
      let e = fh().reduce((e, t) => e + (t.words || 0), 0),
        t = fh().some((e) => e.type === `screenplay`),
        n =
          (ah[z.kind] || `writing`) +
          `, ` +
          (t
            ? Math.max(
                1,
                Math.round(
                  fh()
                    .filter((e) => e.type === `screenplay`)
                    .reduce((e, t) => e + Wm(t.doc), 0),
                ),
              ) + ` pages`
            : e.toLocaleString(`en-GB`) + ` words`);
      n !== B.format &&
        ((B.format = n),
        F.rpc(`patch_doc`, { tbl: `boards`, doc_id: I, patch: { format: n } }).then(
          () => {},
          () => {},
        ));
    }, 1500)));
}
async function Uh() {
  let e = document.createElement(`canvas`);
  ((e.width = 256), (e.height = 256));
  let t = e.getContext(`2d`);
  ((t.fillStyle = `#ffffff`), t.fillRect(0, 0, 256, 256));
  let n = fh()[0] || z.sheets.find((e) => e.kind === `sheet`),
    r = n && n.type === `screenplay`;
  ((t.fillStyle = `#0a0a0a`),
    (t.font = `500 17px "EB Garamond", Georgia, serif`),
    t.fillText(String(B.name || `untitled`).slice(0, 26), 22, 38),
    (t.fillStyle = `#4d4d4d`),
    (t.font = r ? `10px "Courier Prime", monospace` : `11.5px "EB Garamond", Georgia, serif`));
  let i = ``;
  try {
    i = n ? xc(b.fromJSON(r ? k : O, n.doc)) : ``;
  } catch {}
  let a = i.replace(/\s+/g, ` `).split(` `),
    o = ``,
    s = 64;
  for (let e of a) {
    let n = o ? o + ` ` + e : e;
    if (t.measureText(n).width > 212) {
      if ((t.fillText(o, 22, s), (s += 15), (o = e), s > 240)) break;
    } else o = n;
  }
  (s <= 240 && o && t.fillText(o, 22, s),
    await F.from(`xn_thumbs`).upsert({ id: I, data: { kind: `text`, thumbs: [e.toDataURL(`image/jpeg`, 0.85)], name: B.name || ``, tool: `cormac` } }));
}
var G = new Map(),
  K = null,
  Wh = new Map();
function Gh(e) {
  let t = G.get(e),
    n = H(e);
  t && n && ((n.doc = t.state.doc.toJSON()), (n.words = Sc(xc(t.state.doc))), (n.updated = $m()), Wh.delete(e));
}
function Kh() {
  for (let e of [...Wh.keys()]) (clearTimeout(Wh.get(e)), Gh(e));
}
function qh(e, t) {
  let n;
  try {
    n = b.fromJSON(e.state.schema, t);
  } catch {
    return;
  }
  let r = Math.min(e.state.selection.from, n.content.size);
  e.updateState(Kn.create({ doc: n, plugins: e.state.plugins, selection: C.near(n.resolve(r)) }));
}
function Jh() {
  Kh();
  for (let e of G.values()) e.destroy();
  (G.clear(), (K = null));
}
function Yh(e) {
  return {
    user: th,
    suggest: () => V.suggest,
    focus: () => (V.zen ? V.focus : `off`),
    isActive: () => !!K && K.sheetId === e.id,
    onChange: (t) => {
      (clearTimeout(Wh.get(e.id)),
        Wh.set(
          e.id,
          setTimeout(() => Gh(e.id), 400),
        ),
        W(`s`, e.id),
        qg(),
        ng(),
        (V.tab === `changes` || V.tab === `comments`) && h_());
    },
    onSelect: (e, t) => {
      (Ag(e, t), e === K && i_());
    },
    onKey: (e, t) => Wg(e, t),
    cb: { url: Z_, openFigure: av },
    plugins: [Tg],
    keys: {
      "Mod-Alt-m": (e, t, n) => (Og(n), !0),
      "Mod-Shift-m": (e, t, n) => (Og(n), !0),
      "Mod-k": (e, t, n) => (e.selection.empty || n.kind !== `prose` ? !1 : (Pg(n), !0)),
    },
  };
}
function Xh() {
  Jh();
  let e = L(`#page`);
  if (((e.innerHTML = ``), !z)) return;
  let t = ph(V.sel);
  if ((e.classList.toggle(`spw`, !!t.length && t.every((e) => e.type === `screenplay`)), !t.length)) {
    let t = V.sel && H(V.sel);
    ((e.innerHTML =
      `<p class="hint" style="font-size:14px">` +
      (t && t.kind === `folder` ? `this chapter is empty. add a section with + text in the binder.` : `choose a sheet in the binder.`) +
      `</p>`),
      qg());
  } else
    (t.forEach((t) => {
      let n = document.createElement(`section`);
      ((n.className = `sheet`),
        (n.dataset.id = t.id),
        (n.innerHTML =
          `<div class="shh"><input value="` +
          R(t.title) +
          `" aria-label="title of the sheet" spellcheck="false"><span class="k">` +
          R(oh[t.type] || ``) +
          `</span></div><div class="ed"></div>`),
        e.appendChild(n));
      let r = L(`input`, n);
      ((r.oninput = () => {
        ((t.title = r.value), W(`s`, t.id), eg());
      }),
        (r.onkeydown = (e) => {
          if (e.key === `Enter` || e.key === `ArrowDown`) {
            e.preventDefault();
            let n = G.get(t.id);
            n && (n.focus(), n.dispatch(n.state.tr.setSelection(C.atStart(n.state.doc))));
          }
        }),
        vg(t.doc) && W(`s`, t.id));
      let i = tu(L(`.ed`, n), t, Yh(t));
      (i.dom.addEventListener(`focus`, () => {
        (Zh(i), i_());
      }),
        i.dom.addEventListener(`blur`, () => {
          (i_(),
            setTimeout(() => {
              !i.isDestroyed && !i.hasFocus() && !L(`#float`).contains(document.activeElement) && ((L(`#float`).hidden = !0), Lg());
            }, 160));
        }),
        G.set(t.id, i));
    }),
      (K = G.get(t[0].id) || null),
      Qh(),
      qg(),
      X());
}
function Zh(e) {
  if (K === e) return;
  let t = K;
  ((K = e),
    V.zen && (t && !t.isDestroyed && t.dispatch(t.state.tr.setMeta(`focus`, 1)), e.dispatch(e.state.tr.setMeta(`focus`, 1))),
    (V.tab === `sheet` || V.tab === `words`) && h_());
}
function Qh() {
  let e = document.documentElement.style;
  (e.setProperty(`--wfont`, V.font === `mono` ? `"IBM Plex Mono", ui-monospace, monospace` : V.font === `sans` ? `var(--sans)` : `"EB Garamond", Georgia, serif`),
    e.setProperty(`--wsize`, (V.font === `mono` ? V.size - 3 : V.size) + `px`),
    e.setProperty(`--measure`, V.width + `px`),
    requestAnimationFrame(i_));
}
var $h = 0,
  eg = () => {
    (clearTimeout($h), ($h = setTimeout(q, 150)));
  },
  tg = 0,
  ng = () => {
    (clearTimeout(tg), (tg = setTimeout(q, 600)));
  },
  rg = (e) => (e >= 1e3 ? (e / 1e3).toFixed(e >= 1e4 ? 0 : 1) + `k` : String(e || ``));
function ig(e) {
  let t = 0;
  return (
    dh(e, (e) => {
      e.kind === `sheet` && e.type !== `note` && (t += e.words || 0);
    }),
    t
  );
}
function ag(e) {
  let t = G.get(e.id),
    n;
  try {
    n = t ? t.state.doc : b.fromJSON(e.type === `screenplay` ? k : O, e.doc);
  } catch {
    return [];
  }
  let r = [];
  return (
    n.forEach((e, t) => {
      (e.type.name === `heading` || e.type.name === `scene`) &&
        r.push({ id: e.attrs.id, level: e.type.name === `scene` ? 1 : e.attrs.level, text: e.textContent || `untitled`, pos: t });
    }),
    r
  );
}
function q() {
  let e = L(`#binder`);
  if (!e || !z) return;
  let t = V.sel,
    n = new Set(ph(t).length <= 1 ? ph(t).map((e) => e.id) : []),
    r = `<div class="bh"><h3>` + R(ah[z.kind] || `binder`) + `</h3></div>`,
    i = fh().reduce((e, t) => e + (t.words || 0), 0);
  ((r +=
    `<div class="bn all" data-id="all" aria-current="` +
    (t === `all`) +
    `"><span class="tw"></span><span class="ic">≡</span><span class="nm">the whole ` +
    R(z.kind === `notes` ? `set` : z.kind === `screenplay` ? `script` : z.kind || `text`) +
    `</span><span class="wc">` +
    rg(i) +
    `</span></div>`),
    dh(null, (e, i) => {
      if (e.parent) {
        let t = H(e.parent),
          n = !1;
        for (; t;) (t.open || (n = !0), (t = t.parent ? H(t.parent) : null));
        if (n) return;
      }
      let a = e.kind === `folder`,
        o = a ? `` : e.type === `screenplay` ? `▤` : e.type === `note` ? `·` : `¶`;
      ((r +=
        `<div class="bn" draggable="true" data-id="` +
        e.id +
        `" style="--d:` +
        i +
        `" aria-current="` +
        (t === e.id) +
        `"><span class="tw">` +
        (a ? (e.open ? `▾` : `▸`) : ``) +
        `</span><span class="ic">` +
        o +
        `</span><span class="nm">` +
        R(e.title || `untitled`) +
        `</span>` +
        (e.label ? `<span class="lb" style="background:` + R(e.label) + `"></span>` : ``) +
        `<span class="wc">` +
        rg(a ? ig(e.id) : e.words) +
        `</span></div>`),
        n.has(e.id) &&
          ag(e).forEach((t) => {
            r +=
              `<div class="ol" draggable="true" data-sheet="` +
              e.id +
              `" data-oid="` +
              R(t.id || ``) +
              `" style="--d:` +
              i +
              `;--l:` +
              (t.level - 1) +
              `"><span class="nm">` +
              R(t.text) +
              `</span></div>`;
          }));
    }),
    (r +=
      `<div class="adds"><button class="btn" type="button" data-add="text">+ text</button>` +
      (z.kind === `screenplay` ? `` : `<button class="btn" type="button" data-add="folder">+ chapter</button>`) +
      `<button class="btn" type="button" data-add="screenplay">+ screenplay</button><button class="btn" type="button" data-add="note">+ note</button><button class="btn" type="button" data-add="import">import…</button><button class="btn" type="button" data-add="templates">templates…</button></div>`));
  let a = z.sheets.filter((e) => e.trash);
  (a.length && (r += `<div class="trash"><button type="button" id="b-trash">trash, ` + a.length + `</button></div>`), (e.innerHTML = r));
}
(L(`#binder`).addEventListener(`click`, (e) => {
  let t = e.target.closest(`[data-add]`);
  if (t) {
    let e = t.dataset.add;
    if (e === `import`) {
      let e = t.getBoundingClientRect();
      o(e.left, e.bottom + 4, [
        { label: `files from this computer (docx, rtf, md, txt, fountain, fdx)…`, fn: () => L(`#f-import`).click() },
        { label: `a google doc or a link…`, fn: () => Tv() },
      ]);
      return;
    }
    if (e === `templates`) {
      ((V.tab = `format`), X(!0), document.body.classList.add(`showpanel`));
      let e = L(`#panel .tpls`);
      e && e.scrollIntoView({ block: `center` });
      return;
    }
    let n = V.sel && V.sel !== `all` ? V.sel : null,
      r = wh(
        e === `folder` ? { kind: `folder`, title: `new chapter`, sibling: !0 } : { type: e, title: e === `note` ? `a note` : e === `screenplay` ? `script` : `untitled` },
        n,
      );
    (e === `folder` && wh({ title: `untitled`, parent: r.id }, r.id),
      _g(e === `folder` ? uh(r.id)[0].id : r.id),
      setTimeout(() => {
        let e = L(`.sheet .shh input`);
        e && (e.focus(), e.select());
      }, 30));
    return;
  }
  if (e.target.id === `b-trash`) {
    og(e);
    return;
  }
  let n = e.target.closest(`.ol`);
  if (n) {
    hg(n.dataset.sheet, n.dataset.oid);
    return;
  }
  let r = e.target.closest(`.bn`);
  if (!r) return;
  let i = r.dataset.id === `all` ? null : H(r.dataset.id);
  i && i.kind === `folder` && e.target.closest(`.tw`) ? ((i.open = !i.open), W(`s`, i.id), q()) : (_g(r.dataset.id), document.body.classList.remove(`showbinder`));
}),
  L(`#binder`).addEventListener(`contextmenu`, (e) => {
    let t = e.target.closest(`.bn`);
    if (!t || t.dataset.id === `all`) return;
    e.preventDefault();
    let n = H(t.dataset.id);
    if (!n) return;
    let r = uh(n.parent || null),
      i = r.indexOf(n);
    o(e.clientX, e.clientY, [
      {
        label: `rename`,
        fn: () => {
          (_g(n.id),
            setTimeout(() => {
              let e = L(`.sheet[data-id="` + n.id + `"] .shh input`) || L(`#p-title`);
              e && (e.focus(), e.select());
            }, 40));
        },
      },
      n.kind === `folder`
        ? {
            label: `add a section inside`,
            fn: () => {
              _g(wh({ title: `untitled` }, n.id).id);
            },
          }
        : null,
      {
        label: `duplicate`,
        fn: () => {
          let e = Qm(n);
          ((e.id = fc()), (e.title = n.title + ` (copy)`), (e.ix = n.ix + 0.5), z.sheets.push(e), W(`s`, e.id), Ch(n.parent || null), _g(e.id));
        },
      },
      n.kind === `sheet` && n.type !== `screenplay` ? { label: `split at the headings`, fn: () => gg(n) } : null,
      n.kind === `sheet` && n.type === `text`
        ? {
            label: `make it a note`,
            fn: () => {
              ((n.type = `note`), W(`s`, n.id), q(), Xh());
            },
          }
        : null,
      n.kind === `sheet` && n.type === `note`
        ? {
            label: `make it part of the text`,
            fn: () => {
              ((n.type = `text`), W(`s`, n.id), q(), Xh());
            },
          }
        : null,
      `-`,
      {
        label: `move up`,
        disabled: i <= 0,
        fn: () => {
          ((n.ix = r[i - 1].ix - 0.5), W(`s`, n.id), Ch(n.parent || null), q(), (V.sel === `all` || V.sel === n.parent) && Xh());
        },
      },
      {
        label: `move down`,
        disabled: i >= r.length - 1,
        fn: () => {
          ((n.ix = r[i + 1].ix + 0.5), W(`s`, n.id), Ch(n.parent || null), q(), (V.sel === `all` || V.sel === n.parent) && Xh());
        },
      },
      n.parent
        ? {
            label: `move out of the chapter`,
            fn: () => {
              let e = H(n.parent);
              ((n.parent = e.parent || null), (n.ix = e.ix + 0.5), W(`s`, n.id), Ch(n.parent), q());
            },
          }
        : null,
      `-`,
      {
        label: `move to the trash`,
        fn: () => {
          ((n.trash = !0), W(`s`, n.id), V.sel === n.id && (V.sel = `all`), q(), Xh(), J(n.title + ` is in the trash, at the foot of the binder.`));
        },
      },
    ]);
  }));
function og(e) {
  let t = e.target.getBoundingClientRect(),
    n = z.sheets.filter((e) => e.trash);
  o(
    t.left,
    t.bottom + 4,
    n
      .map((e) => ({
        label: `take back: ` + (e.title || `untitled`),
        fn: () => {
          ((e.trash = !1), (e.parent = e.parent && H(e.parent) && !H(e.parent).trash ? e.parent : null), W(`s`, e.id), Ch(e.parent || null), q(), _g(e.id));
        },
      }))
      .concat([
        `-`,
        {
          label: `empty the trash`,
          fn: () => {
            (n.forEach((e) => {
              ((z.sheets = z.sheets.filter((t) => t !== e)), Nh(`s`, e.id));
            }),
              q(),
              J(`the trash is empty.`));
          },
        },
      ]),
  );
}
var sg = null,
  cg = null;
L(`#binder`).addEventListener(`dragstart`, (e) => {
  let t = e.target.closest(`.ol`),
    n = e.target.closest(`.bn`);
  t
    ? ((cg = { sheet: t.dataset.sheet, id: t.dataset.oid }), e.dataTransfer.setData(`text/plain`, `o`), (e.dataTransfer.effectAllowed = `move`))
    : n && n.dataset.id !== `all` && ((sg = n.dataset.id), e.dataTransfer.setData(`text/plain`, `s`), (e.dataTransfer.effectAllowed = `move`));
});
var lg = () => Xm(`#binder .drop-before, #binder .drop-after, #binder .drop-in`).forEach((e) => e.classList.remove(`drop-before`, `drop-after`, `drop-in`));
function ug(e, t) {
  let n = t.getBoundingClientRect(),
    r = (e.clientY - n.top) / n.height;
  return r < 0.3 ? `before` : r > 0.7 ? `after` : `in`;
}
(L(`#binder`).addEventListener(`dragover`, (e) => {
  if (cg) {
    let t = e.target.closest(`.ol`);
    if (!t || t.dataset.sheet !== cg.sheet) return;
    (e.preventDefault(), lg(), t.classList.add(ug(e, t) === `before` ? `drop-before` : `drop-after`));
    return;
  }
  if (!sg) return;
  let t = e.target.closest(`.bn`);
  if (!t || t.dataset.id === `all` || t.dataset.id === sg) return;
  (e.preventDefault(), lg());
  let n = H(t.dataset.id),
    r = ug(e, t);
  t.classList.add(r === `in` && n.kind === `folder` ? `drop-in` : r === `before` ? `drop-before` : `drop-after`);
}),
  L(`#binder`).addEventListener(`dragleave`, (e) => {
    (!e.relatedTarget || !L(`#binder`).contains(e.relatedTarget)) && lg();
  }),
  L(`#binder`).addEventListener(`drop`, (e) => {
    if ((e.preventDefault(), lg(), cg)) {
      let t = e.target.closest(`.ol`);
      (t && t.dataset.sheet === cg.sheet && t.dataset.oid !== cg.id && fg(cg.sheet, cg.id, t.dataset.oid, ug(e, t) === `before` ? `before` : `after`), (cg = null));
      return;
    }
    if (!sg) return;
    let t = e.target.closest(`.bn`),
      n = H(sg);
    if (((sg = null), !t || !n || t.dataset.id === `all` || t.dataset.id === n.id)) return;
    let r = H(t.dataset.id),
      i = ug(e, t),
      a = r;
    for (; a;) {
      if (a.id === n.id) return;
      a = a.parent ? H(a.parent) : null;
    }
    let o = n.parent || null;
    (i === `in` && r.kind === `folder`
      ? ((n.parent = r.id), (n.ix = 1e9), (r.open = !0))
      : ((n.parent = r.parent || null), (n.ix = r.ix + (i === `before` ? -0.5 : 0.5))),
      W(`s`, n.id),
      Ch(o),
      Ch(n.parent || null),
      q(),
      (V.sel === `all` || ph(V.sel).length > 1) && Xh());
  }),
  L(`#binder`).addEventListener(`dragend`, () => {
    ((sg = null), (cg = null), lg());
  }));
function dg(e, t) {
  let n = -1,
    r = 0,
    i = e.content.size;
  return (
    e.forEach((a, o) => {
      let s = a.type.name === `heading` || a.type.name === `scene`,
        c = a.type.name === `scene` ? 1 : a.attrs.level;
      n < 0 ? s && a.attrs.id === t && ((n = o), (r = c)) : s && c <= r && i === e.content.size && o > n && (i = o);
    }),
    n < 0 ? null : { from: n, to: i }
  );
}
function fg(e, t, n, r) {
  let i = G.get(e);
  if (!i) return;
  let a = i.state.doc,
    o = dg(a, t),
    s = dg(a, n);
  if (!o || !s) return;
  let c = r === `before` ? s.from : s.to;
  if (c >= o.from && c <= o.to) return;
  let l = a.slice(o.from, o.to).content,
    u = i.state.tr.setMeta(`nosuggest`, !0);
  (c > o.to ? (u.insert(c, l), u.delete(o.from, o.to)) : (u.delete(o.from, o.to), u.insert(c, l)), i.dispatch(u), q(), J(`moved.`));
}
L(`#binder`).addEventListener(`contextmenu`, (e) => {
  let t = e.target.closest(`.ol`);
  if (!t) return;
  e.preventDefault();
  let n = t.dataset.sheet,
    r = t.dataset.oid;
  if (!H(n)) return;
  let i = pg(n, r, -1),
    a = pg(n, r, 1);
  o(e.clientX, e.clientY, [
    { label: `go there`, fn: () => hg(n, r) },
    { label: `move up`, disabled: !i, fn: () => fg(n, r, i, `before`) },
    { label: `move down`, disabled: !a, fn: () => fg(n, r, a, `after`) },
    `-`,
    { label: `make it a sheet of its own`, disabled: !G.has(n), fn: () => mg(n, r) },
  ]);
});
function pg(e, t, n) {
  let r = ag(H(e)),
    i = r.findIndex((e) => e.id === t);
  if (i < 0) return null;
  let a = r[i].level;
  for (let e = i + n; e >= 0 && e < r.length; e += n) {
    if (r[e].level < a) return null;
    if (r[e].level === a) return r[e].id;
  }
  return null;
}
function mg(e, t) {
  let n = G.get(e),
    r = H(e);
  if (!n || !r) return;
  let i = n.state.doc,
    a = dg(i, t);
  if (!a) return;
  let o = i.nodeAt(a.from),
    s = n.state.schema,
    c = r.type === `screenplay`,
    l = [];
  (i.slice(c ? a.from : a.from + o.nodeSize, a.to).content.forEach((e) => l.push(e)), n.dispatch(n.state.tr.delete(a.from, a.to).setMeta(`nosuggest`, !0)), Gh(e));
  let u = xh({
    type: r.type,
    title: o.textContent || `untitled`,
    parent: r.parent || null,
    ix: r.ix + 0.5,
    doc: s.node(`doc`, null, l.length ? l : [c ? s.nodes.action.create() : s.nodes.paragraph.create()]).toJSON(),
  });
  ((u.words = Sc(xc(b.fromJSON(s, u.doc)))),
    z.sheets.push(u),
    W(`s`, u.id),
    Ch(r.parent || null),
    q(),
    J((o.textContent || `the section`) + ` is now a sheet, after ` + (r.title || `this one`) + `.`));
}
function hg(e, t) {
  let n = () => {
    let n = G.get(e);
    if (!n) return !1;
    let r = -1;
    if ((n.state.doc.descendants((e, n) => (r < 0 && e.attrs && e.attrs.id === t && (e.type.name === `heading` || e.type.name === `scene`) && (r = n), r < 0)), r < 0))
      return !0;
    (n.focus(), n.dispatch(n.state.tr.setSelection(C.near(n.state.doc.resolve(r + 1)))));
    let i = n.coordsAtPos(r + 1),
      a = L(`#desk`),
      o = a.getBoundingClientRect();
    return ((a.scrollTop += i.top - o.top - o.height * 0.3), !0);
  };
  (V.view !== `write` && cv(`write`), G.has(e) ? n() : (_g(e), setTimeout(n, 60)));
}
function gg(e) {
  G.get(e.id) && Gh(e.id);
  let t = b.fromJSON(O, e.doc),
    n = 9;
  if (
    (t.forEach((e) => {
      e.type.name === `heading` && (n = Math.min(n, e.attrs.level));
    }),
    n === 9)
  ) {
    J(`this sheet has no headings to split at.`);
    return;
  }
  let r = [{ title: e.title, nodes: [] }];
  t.forEach((e) => {
    e.type.name === `heading` && e.attrs.level === n ? r.push({ title: e.textContent || `untitled`, nodes: [] }) : r[r.length - 1].nodes.push(e);
  });
  let i = r[0],
    a = r.slice(1);
  ((e.doc = O.node(`doc`, null, i.nodes.length ? i.nodes : [O.nodes.paragraph.create()]).toJSON()), W(`s`, e.id));
  let o = e.ix;
  (a.forEach((t) => {
    o += 0.01;
    let n = xh({
      title: t.title,
      parent: e.parent || null,
      ix: o,
      type: e.type,
      doc: O.node(`doc`, null, t.nodes.length ? t.nodes : [O.nodes.paragraph.create()]).toJSON(),
    });
    ((n.words = Sc(xc(b.fromJSON(O, n.doc)))), z.sheets.push(n), W(`s`, n.id));
  }),
    Ch(e.parent || null),
    q(),
    Xh(),
    J(`split in ` + r.length + ` sheets.`));
}
function _g(e) {
  (Kh(), (V.sel = e), (V.comment = null), eh.set(`sel.` + I, e), V.view === `write` ? Xh() : cv(`write`), q(), X());
}
function vg(e) {
  let t = !1,
    n = (e) => {
      ((e.type === `heading` || e.type === `scene`) && (!e.attrs || !e.attrs.id) && ((e.attrs = Object.assign({}, e.attrs, { id: fc() })), (t = !0)),
        (e.content || []).forEach((e) => {
          e.type !== `text` && n(e);
        }));
    };
  return (e && n(e), t);
}
var yg = 0;
function J(e, t = 3600) {
  let n = L(`#msg`);
  ((n.textContent = e), n.classList.add(`on`), clearTimeout(yg), (yg = setTimeout(() => n.classList.remove(`on`), t)));
}
function bg(e, t, n, r = ``) {
  let i = L(`#pop`);
  ((i.className = `pop ` + r), (i.innerHTML = `<button type="button" class="x" aria-label="close">×</button>` + n), (i.hidden = !1));
  let a = i.getBoundingClientRect();
  return ((i.style.left = Zm(e, 8, innerWidth - a.width - 8) + `px`), (i.style.top = Zm(t, 8, innerHeight - a.height - 8) + `px`), (L(`.x`, i).onclick = xg), i);
}
function xg() {
  let e = L(`#pop`);
  ((e.hidden = !0), (e.innerHTML = ``), (Z = null));
}
addEventListener(
  `pointerdown`,
  (e) => {
    let t = L(`#pop`);
    (!t.hidden && !t.contains(e.target) && !e.target.closest(`figure.fig .ph`) && !e.target.closest(`#b-export`) && xg(),
      !e.target.closest(`#binder`) && !e.target.closest(`#b-binder`) && document.body.classList.remove(`showbinder`),
      !e.target.closest(`#panel`) && !e.target.closest(`#b-panel`) && !e.target.closest(`#float`) && document.body.classList.remove(`showpanel`));
  },
  !0,
);
function Sg(e, t) {
  let n = URL.createObjectURL(e),
    r = document.createElement(`a`);
  ((r.href = n), (r.download = t), document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 8e3));
}
var Cg = () =>
  String(B.name || `cormac`)
    .replace(/[\\/:*?"<>|]+/g, ` `)
    .trim()
    .slice(0, 80) || `cormac`;
function wg(e) {
  if (!e) return ``;
  let t = new Date(e.length === 16 ? e + `:00Z` : e);
  if (isNaN(t)) return ``;
  let n = new Date(),
    r = t.toTimeString().slice(0, 5);
  return t.toDateString() === n.toDateString()
    ? `today ` + r
    : t.getDate() +
        ` ` +
        [`jan`, `feb`, `mar`, `apr`, `may`, `jun`, `jul`, `aug`, `sep`, `oct`, `nov`, `dec`][t.getMonth()] +
        (t.getFullYear() === n.getFullYear() ? `` : ` ` + t.getFullYear()) +
        `, ` +
        r;
}
var Tg = new Jn({
  props: {
    decorations(e) {
      if (!V.comment) return null;
      let t = Fl(e.doc, V.comment);
      return t.length
        ? Fo.create(
            e.doc,
            t.map((e) => Mo.inline(e.from, e.to, { class: `cmon` })),
          )
        : null;
    },
  },
});
function Eg(e) {
  if (V.comment !== e) {
    V.comment = e;
    for (let e of G.values()) e.dispatch(e.state.tr.setMeta(`cm`, 1));
    V.tab === `comments` && Xm(`#panel .thr`).forEach((t) => t.classList.toggle(`on`, t.dataset.c === e));
  }
}
function Dg(e) {
  let t = e.state.selection,
    n = e.state.doc.resolve(t.from);
  for (let e of [n.nodeAfter, n.nodeBefore]) {
    let t = e && e.marks.find((e) => e.type.name === `comment`);
    if (t) return t.attrs.id;
  }
  return null;
}
function Og(e) {
  if (!e) {
    J(`click in the text first.`);
    return;
  }
  let { from: t, to: n } = e.state.selection;
  if (t === n) {
    J(`select the words you want to comment on first.`);
    return;
  }
  let r = fc(),
    i = e.state.doc.textBetween(t, n, ` `).trim().slice(0, 280);
  i
    ? (Il(e, r),
      z.comments.push({ id: r, sheet: e.sheetId, quote: i, by: th, at: $m(), text: ``, replies: [], done: !1 }),
      W(`c`, r),
      (V.newComment = r),
      (L(`#float`).hidden = !0),
      (V.tab = `comments`),
      Eg(r),
      X(!0),
      document.body.classList.add(`showpanel`),
      setTimeout(() => {
        let e = L(`#panel textarea[data-ct="` + r + `"]`);
        e && e.focus();
      }, 30))
    : J(`select the words you want to comment on first.`);
}
var kg = !1;
(L(`#desk`).addEventListener(
  `mousedown`,
  () => {
    kg = !0;
  },
  !0,
),
  document.addEventListener(
    `keydown`,
    () => {
      kg = !1;
    },
    !0,
  ));
function Ag(e, t) {
  if (!(t.getMeta(`cm`) || t.getMeta(`focus`) || t.getMeta(`focus-refresh`))) {
    if (e !== K) {
      if (e.hasFocus()) Zh(e);
      else return;
    }
    (Ng(e),
      (t.docChanged || t.selectionSet) && Bg(e),
      V.zen && V.typewriter && e.hasFocus() && (t.docChanged || (t.selectionSet && !kg)) && jg(e),
      Eg(Dg(e)),
      qg(),
      V.tab === `words` && U_());
  }
}
function jg(e) {
  if (V.view !== `write`) return;
  let t = L(`#desk`),
    n;
  try {
    n = e.coordsAtPos(e.state.selection.head);
  } catch {
    return;
  }
  let r = t.getBoundingClientRect(),
    i = r.top + r.height * 0.45;
  Math.abs(n.top - i) > 3 && (t.scrollTop += n.top - i);
}
var Mg = null;
function Ng(e) {
  let t = L(`#float`),
    n = e.state.selection;
  if (n.empty || !(n instanceof C) || !e.hasFocus() || Y) {
    ((t.hidden = !0), (Mg = null));
    return;
  }
  let r = e.kind === `screenplay`,
    i = e.state.doc.textBetween(n.from, n.to, ` `).trim(),
    a = /^[\p{L}-]+$/u.test(i);
  ((t.innerHTML =
    `<button type="button" data-f="strong" title="bold (⌘B)"><b>b</b></button><button type="button" data-f="em" title="italic (⌘I)"><i>i</i></button><button type="button" data-f="underline" title="underline (⌘U)"><u>u</u></button>` +
    (r ? `` : `<button type="button" data-f="link" title="link (⌘K)">link</button>`) +
    `<button type="button" data-f="comment" title="comment (⌘⌥M)">comment</button>` +
    (a ? `<button type="button" data-f="syn">synonyms</button>` : ``)),
    (t.hidden = !1),
    (Mg = e));
  let o, s;
  try {
    ((o = e.coordsAtPos(n.from)), (s = e.coordsAtPos(n.to)));
  } catch {
    t.hidden = !0;
    return;
  }
  let c = t.offsetWidth,
    l = t.offsetHeight,
    u = o.top === s.top ? (o.left + s.right) / 2 - c / 2 : o.left,
    d = e_ ? o.top - l - 8 : s.bottom + 34;
  (d < 56 && (d = s.bottom + 8), (t.style.left = Zm(u, 8, innerWidth - c - 8) + `px`), (t.style.top = d + `px`));
}
L(`#float`).addEventListener(`mousedown`, (e) => {
  e.preventDefault();
  let t = e.target.closest(`[data-f]`);
  if (!t || !Mg) return;
  let n = Mg,
    r = t.dataset.f;
  r === `strong` || r === `em` || r === `underline`
    ? (Zs(n.state.schema.marks[r])(n.state, n.dispatch), Ng(n))
    : r === `link`
      ? Pg(n)
      : r === `comment`
        ? Og(n)
        : r === `syn` && ((V.tab = `words`), X(!0), document.body.classList.add(`showpanel`), G_());
});
function Pg(e) {
  let { from: t, to: n } = e.state.selection,
    r = e.state.schema.marks.link,
    i = ``;
  e.state.doc.nodesBetween(t, n, (e) => {
    let t = e.marks && e.marks.find((e) => e.type === r);
    t && (i = t.attrs.href);
  });
  let a = e.coordsAtPos(t);
  (bg(
    a.left,
    a.bottom + 10,
    `<h4>link</h4><input type="text" id="lk-u" placeholder="https://" spellcheck="false" value="` +
      R(i) +
      `"><div class="btns"><button type="button" class="btn p" id="lk-ok">apply</button>` +
      (i ? `<button type="button" class="btn" id="lk-rm">remove the link</button>` : ``) +
      `</div>`,
  ),
    (L(`#float`).hidden = !0));
  let o = L(`#lk-u`);
  (o.focus(), o.select());
  let s = () => {
    let i = o.value.trim();
    i
      ? (/^[a-z][a-z0-9+.-]*:/i.test(i) || (i = `https://` + i), e.dispatch(e.state.tr.removeMark(t, n, r).addMark(t, n, r.create({ href: i }))), xg(), e.focus())
      : (xg(), e.focus());
  };
  ((L(`#lk-ok`).onclick = s),
    (o.onkeydown = (t) => {
      t.key === `Enter` ? (t.preventDefault(), s()) : t.key === `Escape` && (t.preventDefault(), xg(), e.focus());
    }));
  let c = L(`#lk-rm`);
  c &&
    (c.onclick = () => {
      (e.dispatch(e.state.tr.removeMark(t, n, r)), xg(), e.focus());
    });
}
var Y = null,
  Fg = null;
function Ig(e, t, n, r) {
  let i = L(`#menu`);
  ((Y = { kind: t, view: e, items: n, ix: Y && Y.kind === t && Y.from === r ? Math.min(Y.ix, n.length - 1) : 0, from: r }),
    (i.className = `cmenu` + (t === `auto` ? ` sp` : ``)),
    (i.innerHTML = n
      .map(
        (e, t) =>
          `<button type="button" data-i="` +
          t +
          `"` +
          (t === Y.ix ? ` class="on"` : ``) +
          `><span>` +
          R(e.label) +
          `</span>` +
          (e.hint ? `<span class="h">` + R(e.hint) + `</span>` : ``) +
          `</button>`,
      )
      .join(``)),
    (i.hidden = !1),
    (L(`#float`).hidden = !0));
  let a = e.coordsAtPos(e.state.selection.head),
    o = i.offsetHeight,
    s = i.offsetWidth,
    c = a.bottom + 6;
  (c + o > innerHeight - 34 && (c = a.top - o - 6), (i.style.left = Zm(a.left - 10, 8, innerWidth - s - 8) + `px`), (i.style.top = c + `px`));
}
function Lg() {
  Y = null;
  let e = L(`#menu`);
  e && (e.hidden = !0);
}
function Rg(e) {
  ((Y.ix = (Y.ix + e + Y.items.length) % Y.items.length), Xm(`#menu button`).forEach((e, t) => e.classList.toggle(`on`, t === Y.ix)));
  let t = L(`#menu button.on`);
  t && t.scrollIntoView({ block: `nearest` });
}
function zg(e, t) {
  let n = Y;
  if (!n) return;
  let r = n.items[e];
  (Lg(), r && r.fn(n.view, t), n.view.focus());
}
L(`#menu`).addEventListener(`mousedown`, (e) => {
  e.preventDefault();
  let t = e.target.closest(`[data-i]`);
  t && zg(+t.dataset.i, !1);
});
function Bg(e) {
  let t = e.state.selection;
  if (!t.empty || !e.hasFocus()) {
    Lg();
    return;
  }
  let n = t.$head,
    r = n.parent;
  if (!r.isTextblock) {
    Lg();
    return;
  }
  let i = r.textContent,
    a = n.start(),
    o = n.parentOffset === r.content.size;
  if (Fg && Fg.start === a && Fg.text === i) {
    Lg();
    return;
  }
  Fg = null;
  let s = /^\/([\p{L}0-9 ]{0,24})$/u.exec(i);
  if (s && o && (e.kind === `screenplay` || /^(paragraph|kicker|standfirst|byline|pullquote|aside)$/.test(r.type.name))) {
    let t = s[1].trim().toLowerCase(),
      n = Vg(e).filter((e) => !t || e.label.includes(t) || (e.also || ``).includes(t));
    if (n.length) {
      Ig(
        e,
        `slash`,
        n.map((e) => ({
          label: e.label,
          hint: e.hint,
          fn: (t) => {
            let n = t.state,
              r = n.selection.$head,
              i = r.start();
            (t.dispatch(n.tr.delete(i, i + r.parent.content.size).setMeta(`nosuggest`, !0)), e.run(t));
          },
        })),
        a,
      );
      return;
    }
  }
  if (e.kind === `screenplay` && o) {
    let t = Ug(r, i);
    if (t.length) {
      Ig(e, `auto`, t, a);
      return;
    }
  }
  Lg();
}
function Vg(e) {
  if (e.kind === `screenplay`) return mc.map((e, t) => ({ label: hc[e], hint: t < 7 ? `⌘` + [2, 1, 3, 4, 5, 6, 7][t] : ``, run: (t) => Yl(e)(t.state, t.dispatch) }));
  let t = O.nodes,
    n = (e) => (n) => {
      let r = n.state,
        i = r.selection.$head,
        a = i.before(),
        o = i.after(),
        s = r.tr.replaceRangeWith(a, o, e),
        c = s.mapping.map(o);
      (e.isTextblock || (s.insert(c, t.paragraph.create()), s.setSelection(C.create(s.doc, c + 1))), n.dispatch(s.scrollIntoView()));
    };
  return [
    { label: `title`, hint: `#`, also: `heading h1 chapter`, run: (e) => Js(t.heading, { level: 1 })(e.state, e.dispatch) },
    { label: `kicker`, hint: ``, also: `eyebrow section label above the title`, run: (e) => Js(t.kicker)(e.state, e.dispatch) },
    { label: `standfirst`, hint: ``, also: `dek subtitle intro summary`, run: (e) => Js(t.standfirst)(e.state, e.dispatch) },
    { label: `byline`, hint: ``, also: `author by date`, run: (e) => Js(t.byline)(e.state, e.dispatch) },
    { label: `text`, hint: ``, also: `paragraph body plain`, run: (e) => Js(t.paragraph)(e.state, e.dispatch) },
    { label: `pull quote`, hint: ``, also: `quote big callout`, run: (e) => Js(t.pullquote)(e.state, e.dispatch) },
    { label: `aside`, hint: ``, also: `note box details small`, run: (e) => Js(t.aside)(e.state, e.dispatch) },
    { label: `subheading`, hint: `##`, also: `heading section`, run: (e) => Js(t.heading, { level: 2 })(e.state, e.dispatch) },
    { label: `small heading`, hint: `###`, also: `heading`, run: (e) => Js(t.heading, { level: 3 })(e.state, e.dispatch) },
    { label: `quotation`, hint: `>`, also: `quote blockquote`, run: (e) => qs(t.blockquote)(e.state, e.dispatch) },
    { label: `list`, hint: `-`, also: `bullet`, run: (e) => ic(t.bullet_list)(e.state, e.dispatch) },
    { label: `numbered list`, hint: `1.`, also: `list ordered`, run: (e) => ic(t.ordered_list)(e.state, e.dispatch) },
    {
      label: `image with a caption`,
      hint: ``,
      also: `picture figure photo`,
      run: (e) => {
        let n = e.state,
          r = n.selection.$head,
          i = r.before(),
          a = r.after(),
          o = n.tr.replaceRangeWith(i, a, t.figure.create()),
          s = o.mapping.map(i, -1);
        (o.insert(s + o.doc.nodeAt(s).nodeSize, t.paragraph.create()),
          o.setSelection(C.create(o.doc, s + 1)),
          e.dispatch(o.scrollIntoView()),
          setTimeout(() => {
            let t = e.nodeDOM(s),
              n = t && t.querySelector && t.querySelector(`.ph`),
              r = e.state.doc.nodeAt(s);
            n && r && av(e, s, r, n);
          }, 30));
      },
    },
    { label: `scene break`, hint: `***`, also: `break asterisks`, run: n(t.scene_break.create()) },
    { label: `divider`, hint: `---`, also: `rule line`, run: n(t.horizontal_rule.create()) },
    {
      label: `from the research`,
      hint: ``,
      also: `research note link`,
      run: () => {
        ((V.tab = `research`), X(!0), document.body.classList.add(`showpanel`));
      },
    },
  ];
}
function Hg(e) {
  let t = new Map(),
    n = new Map();
  fh()
    .filter((e) => e.type === `screenplay`)
    .forEach((r) => {
      let i = G.get(r.id),
        a;
      try {
        a = i ? i.state.doc : b.fromJSON(k, r.doc);
      } catch {
        return;
      }
      a.forEach((r) => {
        if (r === e) return;
        let i = r.textContent.trim().toUpperCase();
        if (i) {
          if (r.type.name === `character`) {
            let e = i.replace(/\s*\(.*$/, ``).trim();
            e && t.set(e, (t.get(e) || 0) + 1);
          } else if (r.type.name === `scene`) {
            let e = /^(?:INT\.\/EXT\.|INT\.|EXT\.|EST\.|I\/E\.?)\s+(.*?)(?:\s+[-–]\s+.*)?$/.exec(i);
            e && e[1] && n.set(e[1], (n.get(e[1]) || 0) + 1);
          }
        }
      });
    });
  let r = (e) => [...e.entries()].sort((e, t) => t[1] - e[1]).map((e) => e[0]);
  return { names: r(t), locs: r(n) };
}
function Ug(e, t) {
  let n = e.type.name,
    r = t.toUpperCase(),
    i = (e, t) => ({
      label: e,
      fn: (n, r) => {
        let i = n.state,
          a = i.selection.$head,
          o = a.start();
        (n.dispatch(i.tr.insertText(e, o, o + a.parent.content.size)), r && t && ql(n.state, n.dispatch));
      },
    });
  if (n === `character`) {
    if (!t.trim()) return [];
    let n = /^(.*\S)\s*\(([^)]*)$/.exec(t);
    return n
      ? [`V.O.`, `O.S.`, `CONT'D`, `O.C.`].filter((e) => e.startsWith(n[2].toUpperCase())).map((e) => i(n[1].toUpperCase() + ` (` + e + `)`, !0))
      : Hg(e)
          .names.filter((e) => e.startsWith(r) && e !== r)
          .slice(0, 8)
          .map((e) => i(e, !0));
  }
  if (n === `scene`) {
    if (!t.trim()) return [];
    let n = /^(INT\.\/EXT\.|INT\.|EXT\.|EST\.|I\/E\.?)\s+(.*)$/i.exec(t);
    if (!n) return [`INT. `, `EXT. `, `INT./EXT. `, `EST. `].filter((e) => e.startsWith(r) && e !== r).map((e) => i(e, !1));
    let a = n[1].toUpperCase(),
      o = n[2],
      s = /^(.*?)\s+[-–]\s*(.*)$/.exec(o);
    return s
      ? [`DAY`, `NIGHT`, `CONTINUOUS`, `LATER`, `MOMENTS LATER`, `MORNING`, `EVENING`, `DAWN`, `DUSK`, `SAME TIME`]
          .filter((e) => e.startsWith(s[2].toUpperCase()) && e !== s[2].toUpperCase())
          .map((e) => i(a + ` ` + s[1].toUpperCase() + ` - ` + e, !0))
      : Hg(e)
          .locs.filter((e) => e.startsWith(o.toUpperCase()) && e !== o.toUpperCase())
          .slice(0, 8)
          .map((e) => i(a + ` ` + e + ` - `, !1));
  }
  return n === `transition` && t.trim()
    ? [`CUT TO:`, `FADE IN:`, `FADE OUT.`, `FADE TO BLACK.`, `DISSOLVE TO:`, `SMASH CUT TO:`, `MATCH CUT TO:`, `JUMP CUT TO:`]
        .filter((e) => e.startsWith(r) && e !== r)
        .map((e) => i(e, !0))
    : [];
}
function Wg(e, t) {
  if (Y && Y.view === e) {
    if (t.key === `ArrowDown`) return (Rg(1), !0);
    if (t.key === `ArrowUp`) return (Rg(-1), !0);
    if (t.key === `Enter` && !t.shiftKey) return (zg(Y.ix, !0), !0);
    if (t.key === `Tab` && !t.shiftKey) return (zg(Y.ix, !1), !0);
    if (t.key === `Escape`) return ((Fg = { start: Y.from, text: e.state.selection.$head.parent.textContent }), Lg(), !0);
  }
  return t.key === `Escape` && V.zen ? (f_(!1), !0) : !1;
}
var Gg = 0,
  Kg = null,
  qg = () => {
    (clearTimeout(Gg), (Gg = setTimeout($g, 140)));
  },
  Jg = (e) => Math.round(e).toLocaleString(`en-GB`),
  Yg = (e) => (e < 1 ? `under a page` : (e < 10 ? Math.round(e * 2) / 2 : Math.round(e)) + (e >= 1.25 ? ` pages` : ` page`));
function Xg(e) {
  return K && !K.isDestroyed && K.sheetId === e.id ? Sc(xc(K.state.doc)) : e.words || 0;
}
function Zg(e) {
  let t = e.state.selection.$head;
  for (let e = t.depth; e > 0; e--) {
    let n = t.node(e).type.name;
    if (n === `blockquote`) return `quotation`;
    if (n === `list_item`) return `list`;
  }
  let n = t.parent;
  return n.type.name === `heading` ? yc[`heading` + n.attrs.level] : yc[n.type.name] || `text`;
}
function Qg(e, t) {
  let n = Zm(Math.round((e / t) * 100), 0, 100);
  return `<span class="goal"><span class="gb"><i style="width:` + n + `%"></i></span>` + n + `%</span>`;
}
function $g() {
  let e = L(`#status`);
  if (!e) return;
  if (!z || !rh) {
    e.innerHTML = ``;
    return;
  }
  if (V.view !== `write`) {
    e.innerHTML = `<span>` + z.beats.length + ` beats</span><span>` + z.acts.length + ` acts</span>`;
    return;
  }
  let t = K && !K.isDestroyed ? K : null,
    n = ``;
  if (t) {
    let e = t.state.selection.$head.parent.type.name;
    t.kind === `screenplay`
      ? (n +=
          `<select id="s-el" aria-label="element">` +
          mc.map((t) => `<option value="` + t + `"` + (t === e ? ` selected` : ``) + `>` + hc[t] + `</option>`).join(``) +
          `</select>`)
      : (n += `<button type="button" id="s-blk" class="opt" title="the parts of the text: change this one, or see them all">` + R(Zg(t)) + ` ▾</button>`);
    let r = t.state.selection,
      i = r.empty ? 0 : Sc(t.state.doc.textBetween(r.from, r.to, ` `)),
      a = Sc(xc(t.state.doc));
    ((n += `<span>` + (i ? Jg(i) + ` of ` : ``) + Jg(a) + (a === 1 ? ` word` : ` words`) + `</span>`),
      t.kind === `screenplay` && (n += `<span>` + Yg(Wm(t.state.doc.toJSON())) + `</span>`));
    let o = H(t.sheetId);
    o && o.target && (n += `<span title="target of the sheet: ` + Jg(o.target) + ` words">` + Qg(a, o.target) + `</span>`);
  }
  let r = fh().reduce((e, t) => e + Xg(t), 0);
  Kg ??= r;
  let i = L(`#p-wc`);
  if (i && t) {
    let e = H(t.sheetId);
    e && (i.textContent = Jg(Xg(e)) + ` words` + (e.type === `screenplay` ? `, ` + Yg(Wm(t.state.doc.toJSON())) : ``));
  }
  ((ph(V.sel).length !== fh().length || !t) && (n += `<span>` + Jg(r) + ` in all</span>`),
    r - Kg > 0 && (n += `<span>+` + Jg(r - Kg) + ` this session</span>`),
    z.goal && (n += `<span title="goal of the project: ` + Jg(z.goal) + ` words">` + Qg(r, z.goal) + `</span>`),
    (n += `<span class="sp"></span>`),
    (!t || t.kind !== `screenplay`) &&
      (n +=
        `<select id="s-font" class="opt" aria-label="typeface of the text">` +
        [
          [`serif`, `text in garamond`],
          [`sans`, `text in sans`],
          [`mono`, `text in mono`],
        ]
          .map(([e, t]) => `<option value="` + e + `"` + (V.font === e ? ` selected` : ``) + `>` + t + `</option>`)
          .join(``) +
        `</select><span class="opt"><span class="lb2">size</span> <button type="button" id="s-sm" title="smaller text" aria-label="smaller text">−</button> ` +
        V.size +
        ` <button type="button" id="s-lg" title="larger text" aria-label="larger text">+</button></span><select id="s-w" class="opt" aria-label="length of the lines">` +
        [
          [560, `short lines`],
          [660, `medium lines`],
          [780, `long lines`],
        ]
          .map(([e, t]) => `<option value="` + e + `"` + (V.width === e ? ` selected` : ``) + `>` + t + `</option>`)
          .join(``) +
        `</select>`),
    (n +=
      `<select id="s-focus" class="opt" aria-label="what focus keeps in light" title="in focus, the rest of the text is dimmed">` +
      [
        [`paragraph`, `focus keeps the paragraph`],
        [`sentence`, `focus keeps the sentence`],
        [`off`, `focus dims nothing`],
      ]
        .map(([e, t]) => `<option value="` + e + `"` + (V.focus === e ? ` selected` : ``) + `>` + t + `</option>`)
        .join(``) +
      `</select>`),
    (n +=
      `<button type="button" id="s-tw" class="opt" aria-pressed="` +
      V.typewriter +
      `" title="in focus, keep the line you write in the middle of the screen">` +
      (V.typewriter ? `typewriter on` : `typewriter off`) +
      `</button>`),
    (e.innerHTML = n));
}
(L(`#status`).addEventListener(`change`, (e) => {
  let t = e.target;
  if (t.id === `s-el` && K) (Yl(t.value)(K.state, K.dispatch), K.focus());
  else if (t.id === `s-font`) ((V.font = t.value), eh.set(`font`, V.font), Qh());
  else if (t.id === `s-w`) ((V.width = +t.value), eh.set(`width`, V.width), Qh());
  else if (t.id === `s-focus`) {
    ((V.focus = t.value), eh.set(`focus`, V.focus));
    for (let e of G.values()) e.dispatch(e.state.tr.setMeta(`focus`, 1));
    K && K.focus();
  }
}),
  L(`#status`).addEventListener(`click`, (e) => {
    let t = e.target.closest(`button`);
    t &&
      (t.id === `s-blk`
        ? ((V.tab = `format`), X(!0), document.body.classList.add(`showpanel`))
        : t.id === `s-sm` || t.id === `s-lg`
          ? ((V.size = Zm(V.size + (t.id === `s-lg` ? 1 : -1), 14, 30)), eh.set(`size`, V.size), Qh(), $g())
          : t.id === `s-tw` && ((V.typewriter = !V.typewriter), eh.set(`typewriter`, V.typewriter), $g(), K && (K.focus(), V.typewriter && V.zen && jg(K))));
  }));
var e_ = matchMedia(`(hover:hover) and (pointer:fine)`).matches,
  t_ = document.createElement(`div`);
((t_.className = `caret`), (t_.hidden = !0), t_.setAttribute(`aria-hidden`, `true`), e_ && document.body.classList.add(`owncaret`));
var n_ = 0,
  r_ = ``;
function i_() {
  if (!e_) return;
  let e = K && !K.isDestroyed ? K : null,
    t = e && e.state.selection;
  if (!e || V.view !== `write` || !e.hasFocus() || !document.hasFocus() || !t.empty || !(t instanceof C)) {
    t_.hidden = !0;
    return;
  }
  let n = L(`#page`);
  t_.parentNode !== n && n.appendChild(t_);
  let r;
  try {
    r = e.coordsAtPos(t.head);
  } catch {
    t_.hidden = !0;
    return;
  }
  let i = n.getBoundingClientRect(),
    a = Math.round(r.left - i.left) + `:` + Math.round(r.top - i.top) + `:` + Math.round(r.bottom - r.top);
  ((t_.style.left = r.left - i.left + `px`),
    (t_.style.top = r.top - i.top + `px`),
    (t_.style.height = Math.max(10, r.bottom - r.top) + `px`),
    (t_.hidden = !1),
    a !== r_ && ((r_ = a), t_.classList.add(`solid`), clearTimeout(n_), (n_ = setTimeout(() => t_.classList.remove(`solid`), 600))));
}
(addEventListener(`blur`, () => {
  t_.hidden = !0;
}),
  addEventListener(`focus`, () => setTimeout(i_, 30)),
  addEventListener(`resize`, () => requestAnimationFrame(i_)),
  document.fonts && document.fonts.ready && document.fonts.ready.then(() => i_()),
  L(`#page`).addEventListener(`load`, () => i_(), !0));
var a_ = window.visualViewport,
  o_ = 0;
function s_() {
  if (!a_) return;
  let e = matchMedia(`(max-width:900px)`).matches,
    t = document.documentElement.style;
  if ((document.body.classList.toggle(`vv`, e), !e)) {
    document.body.classList.remove(`kb`);
    return;
  }
  ((o_ = Math.max(o_, a_.height)), t.setProperty(`--vvh`, Math.round(a_.height) + `px`), t.setProperty(`--vvt`, Math.round(a_.offsetTop) + `px`));
  let n = o_ - a_.height > 140;
  (n !== document.body.classList.contains(`kb`) && document.body.classList.toggle(`kb`, n), requestAnimationFrame(c_));
}
function c_() {
  let e = K && !K.isDestroyed ? K : null;
  if (!e || !e.hasFocus() || V.view !== `write`) return;
  let t;
  try {
    t = e.coordsAtPos(e.state.selection.head);
  } catch {
    return;
  }
  let n = L(`#desk`),
    r = n.getBoundingClientRect();
  V.zen && V.typewriter ? jg(e) : t.bottom > r.bottom - 24 ? (n.scrollTop += t.bottom - r.bottom + 56) : t.top < r.top + 8 && (n.scrollTop -= r.top + 32 - t.top);
}
(a_ && (a_.addEventListener(`resize`, s_), a_.addEventListener(`scroll`, s_)),
  addEventListener(`orientationchange`, () => {
    ((o_ = 0), setTimeout(s_, 350));
  }),
  addEventListener(`resize`, () => {
    ((!a_ || a_.height > o_) && (o_ = 0), s_());
  }),
  s_());
var l_ = !1,
  u_ = 0,
  d_ = null;
function f_(e = !V.zen) {
  ((V.zen = e), document.body.classList.toggle(`zen`, e), document.body.classList.remove(`moved`), xg(), Lg(), (L(`#float`).hidden = !0));
  let t = L(`#b-zen`);
  if ((t && (t.textContent = e ? `leave full screen` : `full screen`), e)) {
    V.view !== `write` && cv(`write`);
    let e = document.documentElement;
    (e.requestFullscreen &&
      !document.fullscreenElement &&
      e.requestFullscreen().then(
        () => {
          l_ = !0;
        },
        () => {},
      ),
      J(e_ ? `full screen. move the mouse for the tools, esc to come back.` : `full screen. leave full screen is at the top right.`, 2600));
  } else l_ && document.fullscreenElement && ((l_ = !1), document.exitFullscreen().catch(() => {}));
  for (let e of G.values()) e.dispatch(e.state.tr.setMeta(`focus`, 1));
  (K && (K.focus(), e && V.typewriter && setTimeout(() => jg(K), 60)), setTimeout(i_, 80), qg());
}
document.addEventListener(`fullscreenchange`, () => {
  !document.fullscreenElement && l_ && ((l_ = !1), V.zen && f_(!1));
});
function p_() {
  document.querySelector(`.bar:hover, .status:hover`) || !L(`#pop`).hidden || Y || document.querySelector(`.ctx`)
    ? (u_ = setTimeout(p_, 1200))
    : document.body.classList.remove(`moved`);
}
(addEventListener(`mousemove`, (e) => {
  V.zen &&
    ((d_ && Math.abs(e.clientX - d_[0]) + Math.abs(e.clientY - d_[1]) < 6) ||
      ((d_ = [e.clientX, e.clientY]), document.body.classList.add(`moved`), clearTimeout(u_), (u_ = setTimeout(p_, 1800))));
}),
  document.addEventListener(
    `keydown`,
    (e) => {
      V.zen &&
        document.body.classList.contains(`moved`) &&
        !e.metaKey &&
        !e.ctrlKey &&
        e.key !== `Escape` &&
        ((e.target && e.target.closest && e.target.closest(`.bar, .status, .pop`)) || (clearTimeout(u_), document.body.classList.remove(`moved`), (d_ = null)));
    },
    !0,
  ));
var m_ = 0,
  h_ = () => {
    (clearTimeout(m_), (m_ = setTimeout(() => X(), 300)));
  };
function g_() {
  if (K && !K.isDestroyed) return H(K.sheetId);
  let e = V.sel && V.sel !== `all` ? H(V.sel) : null;
  return e && e.kind === `sheet` ? e : ph(V.sel)[0] || null;
}
function X(e) {
  let t = L(`#panel`);
  if (!t) return;
  if (!z || !rh) {
    t.innerHTML = ``;
    return;
  }
  let n = document.activeElement;
  if (!e && t.contains(n) && /^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)) return;
  let r = t.scrollTop;
  if (V.view === `beats`) {
    t.innerHTML = xv();
    return;
  }
  let i = z.comments.filter((e) => !e.done).length,
    a = 0;
  for (let e of G.values()) a += Nl(e.state.doc).length;
  let o =
    `<div class="ptabs">` +
    [
      [`format`, `format`],
      [`sheet`, `sheet`],
      [`comments`, `comments`, i],
      [`changes`, `changes`, a],
      [`research`, `research`, z.research.length],
      [`words`, `words`],
    ]
      .map(
        ([e, t, n]) =>
          `<button type="button" data-tab="` + e + `" aria-pressed="` + (V.tab === e) + `">` + t + (n ? `<span class="n">` + n + `</span>` : ``) + `</button>`,
      )
      .join(``) +
    `</div><div class="pbody">`;
  (V.tab === `sheet`
    ? (o += y_())
    : V.tab === `format`
      ? (o += __())
      : V.tab === `comments`
        ? (o += b_())
        : V.tab === `changes`
          ? (o += w_())
          : V.tab === `research`
            ? (o += D_())
            : (o += H_()),
    (t.innerHTML = o + `</div>`),
    (t.scrollTop = r),
    V.tab === `research` &&
      Xm(`#panel img[data-rimg]`).forEach((e) =>
        Z_(e.dataset.rimg).then((t) => {
          t && (e.src = t);
        }),
      ),
    V.tab === `words` && ((W_ = ``), G_()));
}
L(`#panel`).addEventListener(`click`, (e) => {
  let t = e.target.closest(`[data-tab]`);
  if (t) {
    ((V.tab = t.dataset.tab), X(!0));
    return;
  }
  let n = e.target.closest(`[data-fmt]`);
  if (n && K && !K.isDestroyed) {
    e.preventDefault();
    let t = K;
    if (t.kind === `screenplay`) Yl(n.dataset.fmt)(t.state, t.dispatch);
    else {
      let e = Vg(t).find((e) => e.label === n.dataset.fmt);
      e && e.run(t);
    }
    (t.focus(), setTimeout(() => X(!0), 30));
    return;
  }
  let r = e.target.closest(`[data-tpl]`);
  r ? bh(r.dataset.tpltype, r.dataset.tpl) : e.target.closest(`#b-link`) && Tv();
});
function __() {
  let e = g_(),
    t = K && !K.isDestroyed ? K : null,
    n = e && e.type === `screenplay`,
    r = ``;
  if (n) {
    let e = t ? t.state.selection.$head.parent.type.name : ``,
      n = {
        scene: [`INT. LOREM IPSUM - DAY`, `left, capitals: INT. or EXT., the place, a dash, the time of day`],
        action: [`Dolor sit amet, consectetur adipiscing elit.`, `left, full width, present tense`],
        character: [`DOLOR`, `centred, capitals; (V.O.) or (O.S.) after the name when the voice is off`],
        paren: [`(sit amet)`, `under the name, in brackets`],
        dialogue: [`Consectetur adipiscing elit, sed do eiusmod.`, `a narrow column under the name`],
        transition: [`CUT TO:`, `right, capitals, ends with a colon`],
        shot: [`CLOSE ON DOLOR`, `left, capitals, for a shot that must be named`],
        general: [``, `plain, for anything else`],
      };
    r +=
      `<div class="sec"><h3>elements <span class="x">as in final draft</span></h3><div class="fmts">` +
      mc
        .map(
          (t) =>
            `<button type="button" class="fmt sp-` +
            t +
            `" data-fmt="` +
            t +
            `" aria-pressed="` +
            (t === e) +
            `"><span class="nm">` +
            hc[t] +
            `</span><span class="ex">` +
            R(n[t][0]) +
            `</span><span class="how">` +
            R(n[t][1]) +
            `</span></button>`,
        )
        .join(``) +
      `</div></div>`;
  } else {
    let e = t ? Zg(t) : ``;
    r +=
      `<div class="sec"><h3>parts of the text</h3><div class="fmts">` +
      [
        [`kicker`, `a word or two above the title: the section, the series, the subject`],
        [`title`, `the title (h1)`],
        [`standfirst`, `the lines under the title that say what the piece is`],
        [`byline`, `who wrote it, and when`],
        [`text`, `the body`],
        [`subheading`, `a crosshead inside the body (h2)`],
        [`small heading`, `a smaller one (h3)`],
        [`pull quote`, `a line lifted from the text, large, between rules`],
        [`quotation`, `a quoted passage, indented`],
        [`aside`, `a note in small type: details, where and when, a box`],
        [`list`, `a list with bullets`],
        [`numbered list`, `a list with numbers`],
        [`image with a caption`, `a picture, dithered, with its caption`],
        [`scene break`, `three asterisks`],
        [`divider`, `a rule`],
      ]
        .map(
          ([t, n]) =>
            `<button type="button" class="fmt" data-fmt="` +
            t +
            `" aria-pressed="` +
            (t === e) +
            `"><span class="nm">` +
            t +
            `</span><span class="how">` +
            n +
            `</span></button>`,
        )
        .join(``) +
      `</div></div>`;
  }
  let i = n ? `screenplay` : `text`;
  return (
    (r +=
      `<div class="sec"><h3>templates</h3><div class="tpls">` +
      vh[i]
        .map(
          (e) =>
            `<button type="button" class="tpl" data-tpl="` +
            e.id +
            `" data-tpltype="` +
            i +
            `"><span class="nm">` +
            R(e.name) +
            `</span><span class="how">` +
            R(e.hint) +
            `</span></button>`,
        )
        .join(``) +
      `</div></div>`),
    (r += `<div class="sec"><h3>bring in</h3><div style="margin:2px 0 4px"><button class="btn" type="button" id="b-link">from a google doc or a link…</button></div></div>`),
    r
  );
}
function v_(e, t) {
  let n = e.kind === `folder`;
  return (
    `<div class="row"><label for="` +
    t +
    `title">title</label><input type="text" id="` +
    t +
    `title" data-s="` +
    e.id +
    `" data-k="title" value="` +
    R(e.title) +
    `"></div>` +
    (!n && e.type !== `screenplay`
      ? `<div class="row"><label for="` +
        t +
        `type">kind</label><select id="` +
        t +
        `type" data-s="` +
        e.id +
        `" data-k="type"><option value="text"` +
        (e.type === `text` ? ` selected` : ``) +
        `>part of the text</option><option value="note"` +
        (e.type === `note` ? ` selected` : ``) +
        `>a note, left out of exports</option></select></div>`
      : ``) +
    `<div class="row"><label for="` +
    t +
    `status">status</label><select id="` +
    t +
    `status" data-s="` +
    e.id +
    `" data-k="status">` +
    sh.map(([t, n]) => `<option value="` + t + `"` + ((e.status || ``) === t ? ` selected` : ``) + `>` + n + `</option>`).join(``) +
    `</select></div><div class="row"><label>label</label><span class="chips cols">` +
    ch
      .map(
        (t) =>
          `<button type="button" data-lab="` +
          t +
          `" data-s="` +
          e.id +
          `" aria-pressed="` +
          ((e.label || ``) === t) +
          `" title="` +
          (t ? `label` : `no label`) +
          `" style="` +
          (t ? `background:` + t : ``) +
          `">` +
          (t ? `` : `×`) +
          `</button>`,
      )
      .join(``) +
    `</span></div>` +
    (n
      ? ``
      : `<div class="row"><label for="` +
        t +
        `target">target</label><input type="number" id="` +
        t +
        `target" data-s="` +
        e.id +
        `" data-k="target" min="0" step="100" placeholder="words" value="` +
        (e.target || ``) +
        `"></div>`) +
    `<div class="sub">synopsis</div><textarea data-s="` +
    e.id +
    `" data-k="synopsis" placeholder="what this ` +
    (n ? `chapter` : `part`) +
    ` is about, in a few lines.">` +
    R(e.synopsis || ``) +
    `</textarea><div class="sub">notes</div><textarea data-s="` +
    e.id +
    `" data-k="notes" placeholder="notes for yourself, not part of the text.">` +
    R(e.notes || ``) +
    `</textarea>`
  );
}
function y_() {
  let e = g_(),
    t = ``;
  if (e) {
    let n = Xg(e);
    t +=
      `<div class="sec"><h3>` +
      R(oh[e.type] || `sheet`) +
      `<span class="x" id="p-wc">` +
      Jg(n) +
      ` words` +
      (e.type === `screenplay` ? `, ` + Yg(Wm(G.has(e.id) ? G.get(e.id).state.doc.toJSON() : e.doc)) : ``) +
      `</span></h3>` +
      v_(e, `p-`) +
      `</div>`;
    let r = e.parent && H(e.parent);
    r && (t += `<div class="sec"><h3>chapter<span class="x">` + Jg(ig(r.id)) + ` words</span></h3>` + v_(r, `f-`) + `</div>`);
  } else V.sel && H(V.sel) && (t += `<div class="sec"><h3>chapter</h3>` + v_(H(V.sel), `f-`) + `</div>`);
  let n = fh(),
    r = n.reduce((e, t) => e + Xg(t), 0),
    i = n.filter((e) => e.type === `screenplay`);
  return (
    (t +=
      `<div class="sec"><h3>project</h3><div class="row"><label for="p-kind">kind</label><select id="p-kind">` +
      Object.keys(ah)
        .map((e) => `<option value="` + e + `"` + (z.kind === e ? ` selected` : ``) + `>` + e + `</option>`)
        .join(``) +
      `</select></div><div class="row"><label for="p-goal">goal</label><input type="number" id="p-goal" min="0" step="500" placeholder="words" value="` +
      (z.goal || ``) +
      `"></div><p class="hint">` +
      Jg(r) +
      ` words in ` +
      n.length +
      (n.length === 1 ? ` sheet` : ` sheets`) +
      (i.length ? `, the screenplay is ` + Yg(i.reduce((e, t) => e + Wm(t.doc), 0)) + ` long` : ``) +
      `. everyone who has this file sees the same text.</p></div>`),
    (t += `<div class="sec"><details><summary class="sub" style="cursor:pointer">keys</summary>` + (e && e.type, ``) + `</details></div>`),
    t
  );
}
(L(`#panel`).addEventListener(`input`, (e) => {
  let t = e.target,
    n = z && z.beats;
  if (t.dataset.s && t.dataset.k) {
    let e = H(t.dataset.s);
    if (!e) return;
    let n = t.dataset.k;
    if (((e[n] = n === `target` ? Math.max(0, +t.value || 0) : t.value), W(`s`, e.id), n === `title`)) {
      let t = L(`.sheet[data-id="` + e.id + `"] .shh input`);
      (t && (t.value = e.title), eg());
    }
    (n === `type` && (eg(), qg()), n === `target` && qg());
  } else if (t.id === `p-goal`) ((z.goal = Math.max(0, +t.value || 0)), W(`m`), qg());
  else if (t.id === `p-kind`) ((z.kind = t.value), W(`m`), eg());
  else if (t.dataset.ct) {
    let e = z.comments.find((e) => e.id === t.dataset.ct);
    e && ((e.text = t.value), W(`c`, e.id));
  } else if (t.dataset.rf) {
    let e = z.research.find((e) => e.id === V.rEdit);
    e && ((e[t.dataset.rf] = t.value), W(`r`, e.id));
  } else if (t.id === `r-q`) {
    let e = t.value.toLowerCase();
    Xm(`#panel .ri`).forEach((t) => {
      t.hidden = !!e && !t.textContent.toLowerCase().includes(e);
    });
  } else t.id && t.id.startsWith(`bt-`) && n && Sv(t);
}),
  L(`#panel`).addEventListener(`change`, (e) => {
    let t = e.target;
    (t.tagName === `SELECT` && t.dataset.k === `type` && X(!0), t.id === `w-lang` && ((V.lang = t.value), G_(!0)), t.id === `w-q` && G_(!0, t.value));
  }),
  L(`#panel`).addEventListener(`keydown`, (e) => {
    let t = e.target;
    if ((t.id === `w-q` && e.key === `Enter` && (e.preventDefault(), G_(!0, t.value)), (t.dataset.ct || t.dataset.rt) && e.key === `Enter` && (e.metaKey || e.ctrlKey))) {
      e.preventDefault();
      let n = L(`[data-cok="` + t.dataset.ct + `"], [data-rok="` + t.dataset.rt + `"]`, L(`#panel`));
      n && n.click();
    }
    t.id === `r-new` && e.key === `Enter` && (e.metaKey || e.ctrlKey) && (e.preventDefault(), L(`#r-add`).click());
  }));
function b_() {
  let e = new Set(ph(V.sel).map((e) => e.id)),
    t = z.comments.filter((e) => V.showDone || !e.done),
    n = (e) => {
      let t = G.get(e.sheet);
      if (!t) return 1e9;
      let n = Fl(t.state.doc, e.id);
      return n.length ? n[0].from : 1e9;
    },
    r = t.filter((t) => e.has(t.sheet)).sort((e, t) => n(e) - n(t)),
    i = t.filter((t) => !e.has(t.sheet)),
    a =
      `<div class="sec"><h3>comments<span class="x">` +
      z.comments.filter((e) => !e.done).length +
      ` open</span></h3><div class="btns"><button type="button" class="btn" data-cnew>comment on the selection</button><button type="button" class="btn" data-cshow aria-pressed="` +
      V.showDone +
      `">resolved too</button></div>`;
  return (!r.length && !i.length && (a += ``), (a += r.map(x_).join(``)), i.length && (a += `<div class="sub">in other sheets</div>` + i.map(x_).join(``)), a + `</div>`);
}
function x_(e) {
  let t = e.by === th,
    n = !e.done && (V.newComment === e.id || (t && !e.text)),
    r = H(e.sheet),
    i =
      `<div class="thr` +
      (V.comment === e.id ? ` on` : ``) +
      `" data-c="` +
      e.id +
      `"><div class="q" data-cgo="` +
      e.id +
      `" title="show in the text">` +
      R(e.quote || ``) +
      `</div><div class="by">` +
      R(e.by) +
      `, ` +
      wg(e.at) +
      (e.done ? `, resolved` : ``) +
      (r && !G.has(r.id) ? `, in ` + R(r.title) : ``) +
      `</div>`;
  return (
    (i += n
      ? `<textarea data-ct="` +
        e.id +
        `" placeholder="your comment">` +
        R(e.text) +
        `</textarea><div class="acts"><button type="button" data-cok="` +
        e.id +
        `">comment</button><button type="button" data-cdel="` +
        e.id +
        `">cancel</button></div>`
      : `<div class="m"` + (t && !e.done ? ` data-cedit="` + e.id + `" title="double-click to edit"` : ``) + `>` + R(e.text || ``) + `</div>`),
    (e.replies || []).forEach((e) => {
      i +=
        `<div class="m"><span class="by">` +
        R(e.by) +
        `, ` +
        wg(e.at) +
        `</span>
` +
        R(e.text) +
        `</div>`;
    }),
    V.reply === e.id
      ? (i +=
          `<textarea data-rt="` +
          e.id +
          `" placeholder="your reply"></textarea><div class="acts"><button type="button" data-rok="` +
          e.id +
          `">reply</button><button type="button" data-rx>cancel</button></div>`)
      : n ||
        (i +=
          `<div class="acts">` +
          (e.done ? `` : `<button type="button" data-rp="` + e.id + `">reply</button><button type="button" data-res="` + e.id + `">resolve</button>`) +
          (t || th === nh ? `<button type="button" data-cdel="` + e.id + `">delete</button>` : ``) +
          `</div>`),
    i + `</div>`
  );
}
function S_(e, t) {
  let n = G.get(e);
  if (n) {
    Ll(n, t);
    return;
  }
  let r = H(e);
  if (!r) return;
  let i = (e) => {
    (e.marks && ((e.marks = e.marks.filter((e) => !(e.type === `comment` && e.attrs && e.attrs.id === t))), e.marks.length || delete e.marks),
      (e.content || []).forEach(i));
  };
  (i(r.doc), W(`s`, r.id));
}
function C_(e) {
  let t = () => {
    let t = G.get(e.sheet);
    if (!t) return;
    let n = Fl(t.state.doc, e.id);
    if (!n.length) {
      Eg(e.id);
      return;
    }
    (t.focus(), t.dispatch(t.state.tr.setSelection(C.create(t.state.doc, n[0].from, n[n.length - 1].to))));
    let r = t.coordsAtPos(n[0].from),
      i = L(`#desk`),
      a = i.getBoundingClientRect();
    ((r.top < a.top + 40 || r.top > a.bottom - 80) && (i.scrollTop += r.top - a.top - a.height * 0.35), Eg(e.id));
  };
  G.has(e.sheet) ? t() : (_g(e.sheet), setTimeout(t, 60));
}
(L(`#panel`).addEventListener(`click`, (e) => {
  let t = e.target.closest(`button,[data-cgo]`);
  if (!t || !z) return;
  let n = t.dataset,
    r = (e) => z.comments.find((t) => t.id === e);
  if (`cnew` in n) Og(K);
  else if (`cshow` in n) ((V.showDone = !V.showDone), X(!0));
  else if (n.cgo) {
    let e = r(n.cgo);
    e && C_(e);
  } else if (n.cok) {
    let e = r(n.cok);
    ((V.newComment = null), e && !e.text.trim() && (S_(e.sheet, e.id), (z.comments = z.comments.filter((t) => t !== e)), Nh(`c`, e.id)), X(!0), K && K.focus());
  } else if (n.cdel) {
    let e = r(n.cdel);
    if (!e) return;
    (S_(e.sheet, e.id), (z.comments = z.comments.filter((t) => t !== e)), Nh(`c`, e.id), (V.newComment = null), Eg(null), X(!0));
  } else if (n.rp) {
    ((V.reply = n.rp), X(!0));
    let e = L(`#panel textarea[data-rt]`);
    e && e.focus();
  } else if (`rx` in n) ((V.reply = null), X(!0));
  else if (n.rok) {
    let e = r(n.rok),
      t = L(`#panel textarea[data-rt]`),
      i = t ? t.value.trim() : ``;
    (e && i && ((e.replies = e.replies || []), e.replies.push({ id: fc(), by: th, at: $m(), text: i }), W(`c`, e.id)), (V.reply = null), X(!0));
  } else if (n.res) {
    let e = r(n.res);
    if (!e) return;
    ((e.done = !0), (e.doneBy = th), (e.doneAt = $m()), W(`c`, e.id), S_(e.sheet, e.id), Eg(null), X(!0), J(`resolved. resolved too shows it again.`));
  }
}),
  L(`#panel`).addEventListener(`dblclick`, (e) => {
    let t = e.target.closest(`[data-cedit]`);
    if (t) {
      ((V.newComment = t.dataset.cedit), X(!0));
      let e = L(`#panel textarea[data-ct]`);
      e && (e.focus(), e.setSelectionRange(e.value.length, e.value.length));
    }
  }));
function w_() {
  let e =
      `<div class="sec"><h3>suggested changes</h3><p class="hint">` +
      (V.suggest
        ? `you are suggesting: what you type is marked in blue, what you delete stays, struck through, until it is accepted or rejected.`
        : `press suggest in the bar to propose changes instead of making them. the author accepts or rejects them here.`) +
      `</p>`,
    t = 0;
  for (let [n, r] of G) {
    let i = Nl(r.state.doc);
    if (!i.length) continue;
    t += i.length;
    let a = H(n);
    e +=
      `<div class="sub">` +
      R(a ? a.title : ``) +
      `</div>` +
      i
        .map(
          (e, t) =>
            `<div class="ch"><span class="k ` +
            e.kind +
            `">` +
            (e.kind === `ins` ? `added` : `taken away`) +
            `</span> <span class="by">` +
            R(e.by) +
            (e.at ? `, ` + wg(e.at) : ``) +
            `</span><div class="tx" data-chgo="` +
            n +
            `:` +
            t +
            `" title="show in the text">` +
            R(e.text) +
            `</div><div class="acts"><button type="button" data-acc="` +
            n +
            `:` +
            t +
            `">accept</button><button type="button" data-rej="` +
            n +
            `:` +
            t +
            `">reject</button></div></div>`,
        )
        .join(``);
  }
  return (
    (e += t
      ? `<div class="btns" style="margin-top:12px"><button type="button" class="btn" data-accall>accept all</button><button type="button" class="btn" data-rejall>reject all</button></div>`
      : `<p class="hint">no open suggestions in the sheets on the page.</p>`),
    e + `</div>`
  );
}
L(`#panel`).addEventListener(`click`, (e) => {
  let t = e.target.closest(`[data-acc],[data-rej],[data-chgo],[data-accall],[data-rejall]`);
  if (!t) return;
  let n = t.dataset,
    r = (e) => {
      let [t, n] = e.split(`:`),
        r = G.get(t);
      return r ? [r, Nl(r.state.doc)[+n]] : [null, null];
    };
  if (n.acc || n.rej) {
    let [e, t] = r(n.acc || n.rej);
    (e && t && Pl(e, t, !!n.acc), X(!0));
  } else if (n.chgo) {
    let [e, t] = r(n.chgo);
    e && t && (e.focus(), e.dispatch(e.state.tr.setSelection(C.create(e.state.doc, t.from, t.to)).scrollIntoView()));
  } else {
    let e = `accall` in n;
    for (let t of G.values())
      Nl(t.state.doc)
        .reverse()
        .forEach((n) => Pl(t, n, e));
    (X(!0), J(e ? `all accepted.` : `all rejected.`));
  }
});
var T_ = { link: `link`, quote: `quotation`, note: `note`, image: `picture` };
function E_(e) {
  try {
    let t = new URL(e);
    return (t.hostname.replace(/^www\./, ``) + t.pathname).replace(/\/$/, ``).slice(0, 60);
  } catch {
    return e.slice(0, 60);
  }
}
function D_() {
  let e = z.research.slice().reverse(),
    t =
      `<div class="sec"><h3>research<span class="x">` +
      (e.length || ``) +
      `</span></h3><textarea id="r-new" placeholder="paste a link, a quotation or a note. a line with only a link becomes a link; text between quotation marks becomes a quotation, and a last line that starts with a dash is its source."></textarea><div class="btns"><button type="button" class="btn p" id="r-add">add</button><button type="button" class="btn" id="r-img">add a picture…</button></div><div class="drop" id="r-drop">or drop pictures, links or text here</div>` +
      (e.length > 5 ? `<input type="text" id="r-q" class="rq" placeholder="search the research">` : ``) +
      `</div><div class="sec">`;
  return (e.length || (t += ``), (t += e.map(O_).join(``)), t + `</div>`);
}
function O_(e) {
  return V.rEdit === e.id
    ? `<div class="ri" data-r="` +
        e.id +
        `"><input type="text" data-rf="title" placeholder="title" value="` +
        R(e.title || ``) +
        `"><textarea data-rf="text" placeholder="text">` +
        R(e.text || ``) +
        `</textarea>` +
        (e.kind === `link` ? `<input type="text" data-rf="url" placeholder="https://" value="` + R(e.url || ``) + `">` : ``) +
        (e.kind === `link` ? `` : `<input type="text" data-rf="source" placeholder="source" value="` + R(e.source || ``) + `">`) +
        `<div class="acts"><button type="button" data-rdone>done</button></div></div>`
    : `<div class="ri" data-r="` +
        e.id +
        `"><div class="k">` +
        T_[e.kind] +
        (e.by ? `, ` + R(e.by) : ``) +
        `</div>` +
        (e.title ? `<div class="tt">` + R(e.title) + `</div>` : ``) +
        (e.kind === `image` && e.path ? `<img data-rimg="` + R(e.path) + `" alt="">` : ``) +
        (e.text ? `<div class="tx">` + R(e.text) + `</div>` : ``) +
        (e.url ? `<a href="` + R(e.url) + `" target="_blank" rel="noopener">` + R(E_(e.url)) + `</a>` : ``) +
        (e.source ? `<div class="k">` + R(e.source) + `</div>` : ``) +
        `<div class="acts"><button type="button" data-rin="` +
        e.id +
        `">into the text</button><button type="button" data-red="` +
        e.id +
        `">edit</button><button type="button" data-rrm="` +
        e.id +
        `">remove</button></div></div>`;
}
function k_(e) {
  let t = String(e).trim();
  if (!t) return null;
  let n = { id: fc(), by: th, at: $m(), title: ``, text: ``, url: ``, source: `` };
  if (/^https?:\/\/\S+$/i.test(t)) return Object.assign(n, { kind: `link`, url: t, title: E_(t) });
  let r = t.split(`
`),
    i = ``;
  r.length > 1 && /^\s*[—–-]{1,2}\s*\S/.test(r[r.length - 1]) && (i = r.pop().replace(/^\s*[—–-]{1,2}\s*/, ``));
  let a = r
      .join(
        `
`,
      )
      .trim(),
    o = /^\s*(["“«„'‘]|>)/.test(a);
  o &&
    (a = a
      .replace(/^\s*>\s?/gm, ``)
      .replace(/^\s*["“«„'‘]\s*/, ``)
      .replace(/\s*["”»'’]\s*$/, ``));
  let s = (/(https?:\/\/\S+)/.exec(a) || [])[1] || ``;
  return Object.assign(n, { kind: o ? `quote` : `note`, text: a, source: i, url: o ? `` : s });
}
function A_(e) {
  e && (z.research.push(e), W(`r`, e.id), X(!0));
}
async function j_(e) {
  if (!/^image\//.test(e.type)) J(`only pictures can be dropped here: jpeg, png, gif or webp.`);
  else
    try {
      J(`uploading the picture…`, 2e4);
      let t = (e.type.split(`/`)[1] || `png`)
          .replace(`jpeg`, `jpg`)
          .replace(/[^a-z0-9]/g, ``)
          .slice(0, 5),
        n = await $_(I + `/cormac-src-` + fc() + `.` + t, e);
      (J_.set(n, Promise.resolve(URL.createObjectURL(e))),
        A_({ id: fc(), kind: `image`, by: th, at: $m(), title: e.name.replace(/\.[^.]+$/, ``), text: ``, url: ``, source: ``, path: n }),
        J(`the picture is in the research.`));
    } catch (e) {
      J(`could not upload the picture: ` + (e.message || e));
    }
}
(L(`#panel`).addEventListener(`click`, async (e) => {
  let t = e.target.closest(`button`);
  if (!t || !z) return;
  let n = t.dataset,
    r = (e) => z.research.find((t) => t.id === e);
  if (t.id === `r-add`) A_(k_(L(`#r-new`).value));
  else if (t.id === `r-img`) ((L(`#f-image`).dataset.mode = `research`), L(`#f-image`).click());
  else if (n.red) {
    ((V.rEdit = n.red), X(!0));
    let e = L(`#panel .ri input`);
    e && e.focus();
  } else if (`rdone` in n) ((V.rEdit = null), X(!0));
  else if (n.rrm) {
    let e = r(n.rrm);
    e && ((z.research = z.research.filter((t) => t !== e)), Nh(`r`, e.id), X(!0));
  } else if (n.rin) {
    let e = r(n.rin);
    e && N_(e);
  }
}),
  L(`#panel`).addEventListener(`dragover`, (e) => {
    let t = e.target.closest(`#r-drop`);
    t && (e.preventDefault(), t.classList.add(`over`));
  }),
  L(`#panel`).addEventListener(`dragleave`, (e) => {
    let t = e.target.closest(`#r-drop`);
    t && t.classList.remove(`over`);
  }),
  L(`#panel`).addEventListener(`drop`, (e) => {
    let t = e.target.closest(`#r-drop`);
    if (!t) return;
    (e.preventDefault(), t.classList.remove(`over`));
    let n = [...(e.dataTransfer.files || [])];
    if (n.length) {
      n.forEach(j_);
      return;
    }
    let r = e.dataTransfer.getData(`text/uri-list`),
      i = e.dataTransfer.getData(`text/plain`);
    A_(
      k_(
        r && !/^#/.test(r)
          ? r.split(`
`)[0]
          : i,
      ),
    );
  }));
function M_(e, t) {
  let { $from: n } = e.state.selection,
    r = e.state.tr;
  if (n.depth === 0) r.insert(n.pos, t);
  else {
    let e = n.node(1);
    e.type.name === `paragraph` && e.content.size === 0 ? r.replaceWith(n.before(1), n.after(1), t) : r.insert(n.after(1), t);
  }
  e.dispatch(r.scrollIntoView());
}
async function N_(e) {
  let t = K && !K.isDestroyed ? K : null;
  if (!t || V.view !== `write`) {
    J(`click in the text where it should go, then choose into the text.`);
    return;
  }
  let n = t.state.schema,
    r = t.state.selection,
    i = (e) =>
      String(e || ``)
        .replace(/\s*\n\s*/g, ` `)
        .trim();
  if (t.kind === `screenplay`) {
    let n = e.kind === `link` ? e.title || e.url : i(e.text || e.title);
    (n && t.dispatch(t.state.tr.insertText(n)), t.focus());
  } else {
    if (e.kind === `link`) {
      let i = n.marks.link.create({ href: e.url });
      r.empty ? t.dispatch(t.state.tr.insert(r.from, n.text(e.title || E_(e.url), [i]))) : t.dispatch(t.state.tr.addMark(r.from, r.to, i));
    } else if (e.kind === `quote`) {
      let r = String(e.text || ``)
        .split(/\n+/)
        .map((e) => e.trim())
        .filter(Boolean)
        .map((e) => n.nodes.paragraph.create(null, n.text(e)));
      (e.source && r.push(n.nodes.paragraph.create(null, n.text(e.source))), r.length && M_(t, n.nodes.blockquote.create(null, r)));
    } else if (e.kind === `note`)
      String(e.text || ``)
        .split(/\n\s*\n/)
        .map(i)
        .filter(Boolean)
        .forEach((e) => M_(t, n.nodes.paragraph.create(null, n.text(e))));
    else if (e.kind === `image`) {
      J(`dithering the picture…`, 2e4);
      try {
        let r = await nv(e.path, { ratio: `3:2`, algo: `atkinson`, contrast: 10 }),
          a = i(e.source || e.title);
        (M_(t, n.nodes.figure.create(r, a ? n.text(a) : null)), J(`the picture is in the text, dithered. click it to change shape or dither.`));
      } catch (e) {
        J(`could not prepare the picture: ` + (e.message || e));
      }
    }
    t.focus();
  }
}
var P_ = null,
  F_ = null,
  I_ = 0,
  L_ = new Map();
function R_() {
  return (
    F_ ||
    ((F_ = fetch(`/x-nihil/cormac-thes-it.txt`)
      .then((e) => (e.ok ? e.text() : ``))
      .then((e) => {
        let t = new Map();
        return (
          e
            .split(
              `
`,
            )
            .forEach((e) => {
              let n = e.indexOf(`	`);
              n > 0 && t.set(e.slice(0, n), e.slice(n + 1));
            }),
          (P_ = t),
          t
        );
      })
      .catch(() => ((P_ = new Map()), P_))),
    F_)
  );
}
function z_(e) {
  if (!P_) return null;
  let t = [
    e,
    e.replace(/i$/, `o`),
    e.replace(/e$/, `a`),
    e.replace(/i$/, `e`),
    e.replace(/he$/, `a`),
    e.replace(/hi$/, `o`),
    e.replace(/ie$/, `ia`),
    e.replace(/a$/, `o`),
  ];
  for (let e of t) {
    let t = P_.get(e);
    if (t)
      return {
        lemma: e,
        senses: t.split(`	`).map((e) => {
          let t = e.split(`|`);
          return { pos: t[0], syns: t.slice(1).filter(Boolean) };
        }),
      };
  }
  return null;
}
async function B_(e) {
  let t = `en:` + e;
  if (L_.has(t)) return L_.get(t);
  let n = null;
  try {
    let t = await (await fetch(`https://api.datamuse.com/words?rel_syn=` + encodeURIComponent(e) + `&max=36`)).json(),
      r = t.length < 8 ? await (await fetch(`https://api.datamuse.com/words?ml=` + encodeURIComponent(e) + `&max=24`)).json() : [],
      i = [];
    t.length && i.push({ pos: `synonyms`, syns: t.map((e) => e.word) });
    let a = r.map((e) => e.word).filter((e) => !t.some((t) => t.word === e));
    (a.length && i.push({ pos: `close in meaning`, syns: a }), (n = i.length ? { lemma: e, senses: i } : null));
  } catch {
    n = { error: !0 };
  }
  return (L_.set(t, n), n);
}
function V_(e) {
  let t = e.state.selection;
  if (!t.empty) {
    let n = e.state.doc.textBetween(t.from, t.to, ` `),
      r = /^(\s*)([\p{L}-]+)\s*$/u.exec(n);
    return r ? { word: r[2], from: t.from + r[1].length, to: t.from + r[1].length + r[2].length } : null;
  }
  let n = t.$head,
    r = n.parent;
  if (!r.isTextblock) return null;
  let i = r.textBetween(0, r.content.size, `\0`, `\0`),
    a = n.parentOffset,
    o = /[\p{L}-]/u,
    s = a,
    c = a;
  for (; s > 0 && o.test(i[s - 1]);) s--;
  for (; c < i.length && o.test(i[c]);) c++;
  for (; s < c && i[s] === `-`;) s++;
  for (; c > s && i[c - 1] === `-`;) c--;
  return c > s ? { word: i.slice(s, c), from: n.start() + s, to: n.start() + c } : null;
}
function H_() {
  return (
    `<div class="sec"><h3>synonyms<span class="x"><select id="w-lang" aria-label="language">` +
    [
      [`auto`, `italian or english`],
      [`it`, `italian`],
      [`en`, `english`],
    ]
      .map(([e, t]) => `<option value="` + e + `"` + (V.lang === e ? ` selected` : ``) + `>` + t + `</option>`)
      .join(``) +
    `</select></span></h3><input type="text" id="w-q" class="rq" placeholder="a word, or put the caret on one" spellcheck="false"><div id="w-syn"><p class="hint">put the caret on a word.</p></div></div><div class="sec"><h3>this page</h3><div id="w-stats"></div></div><div class="sec"><h3>words you repeat</h3><div id="w-rep"></div></div>`
  );
}
var U_ = () => {
    (clearTimeout(I_), (I_ = setTimeout(() => G_(), 350)));
  },
  W_ = ``;
async function G_(e, t) {
  if (V.tab !== `words` || V.view !== `write`) return;
  let n = L(`#w-syn`);
  if (!n) return;
  let r = K && !K.isDestroyed ? K : null,
    i = t == null ? r && V_(r) : null,
    a = t == null ? (i ? i.word : ``) : String(t).trim();
  V.synRange = i && r ? { sheet: r.sheetId, from: i.from, to: i.to, word: i.word } : null;
  let o = L(`#w-q`);
  if ((o && document.activeElement !== o && t == null && (o.value = a), q_(), !a)) {
    ((n.innerHTML = `<p class="hint">put the caret on a word.</p>`), (W_ = ``));
    return;
  }
  let s = V.lang + `:` + a.toLowerCase();
  if (s === W_ && !e) return;
  ((W_ = s), (n.innerHTML = `<p class="hint">looking…</p>`));
  let c = a.toLowerCase(),
    l = null,
    u = ``;
  (V.lang !== `en` && (await R_(), (l = z_(c)), (u = `it`)),
    !l && V.lang !== `it` && ((l = await B_(c)), (u = `en`)),
    W_ === s &&
      (n.innerHTML =
        !l || l.error
          ? `<p class="hint">` + (l && l.error ? `the english synonyms come from datamuse.com and need a connection.` : `nothing found for ` + R(a) + `.`) + `</p>`
          : (l.lemma === c ? `` : `<p class="hint">for ` + R(l.lemma) + `</p>`) +
            l.senses
              .slice(0, 12)
              .map(
                (e) =>
                  `<div class="sub">` +
                  R(e.pos.replace(/[()]/g, ``)) +
                  `</div><div class="syn">` +
                  e.syns
                    .slice(0, 24)
                    .map((e) => `<button type="button" data-syn="` + R(e) + `">` + R(e) + `</button>`)
                    .join(``) +
                  `</div>`,
              )
              .join(``) +
            (u === `it` ? `<p class="hint">italian thesaurus of libreoffice (gpl).</p>` : `<p class="hint">english synonyms from datamuse.com.</p>`)));
}
(L(`#panel`).addEventListener(`mousedown`, (e) => {
  e.target.closest(`[data-syn]`) && e.preventDefault();
}),
  L(`#panel`).addEventListener(`click`, (e) => {
    let t = e.target.closest(`[data-syn]`);
    if (!t) return;
    let n = V.synRange,
      r = n && G.get(n.sheet);
    if (!r) {
      J(`put the caret on the word you want to change.`);
      return;
    }
    if (r.state.doc.textBetween(n.from, n.to) !== n.word) {
      J(`the text has changed: put the caret on the word again.`);
      return;
    }
    let i = t.dataset.syn.replace(/\s*\(.*?\)\s*/g, ` `).trim();
    if (!i) return;
    n.word === n.word.toUpperCase() && n.word.length > 1
      ? (i = i.toUpperCase())
      : n.word[0] === n.word[0].toUpperCase() && n.word[0] !== n.word[0].toLowerCase() && (i = i[0].toUpperCase() + i.slice(1));
    let a = r.state.doc.resolve(n.from + 1).marks();
    (r.dispatch(r.state.tr.replaceWith(n.from, n.to, r.state.schema.text(i, a)).scrollIntoView()), r.focus());
  }));
var K_ = new Set(
  `the and that with this from have were they their there which would about into what when been your will more then them than some only also just like very over such even most other these those after before where while could should being does each here much many because through again still ever said says into onto upon whom whose shall might must every quite rather della delle degli dello nella nelle negli nello alla alle agli allo dalla dalle dagli dallo sulla sulle sugli sullo sono come anche questo questa questi queste quello quella quelli quelle perché quando dove cosa essere avere fatto ogni molto poco tutto tutti tutte ancora sempre mentre prima dopo però quindi oppure senza sopra sotto dentro fuori loro suoi miei tuoi nostro nostra vostro vostra hanno aveva avevo erano stato stata stati state fare solo così già cioè qualcosa qualche niente nulla altro altra altri altre essa esso esse essi anche dell nell sull dall quel quale quali tanto tanta tale tali fino verso contro mezzo`.split(
    /\s+/,
  ),
);
function q_() {
  let e = L(`#w-stats`),
    t = L(`#w-rep`);
  if (!e || !t) return;
  let n = ph(V.sel),
    r = ``,
    i = 0,
    a = 0,
    o = new Map();
  n.forEach((e) => {
    let t = G.get(e.id),
      n;
    try {
      n = t ? t.state.doc : b.fromJSON(e.type === `screenplay` ? k : O, e.doc);
    } catch {
      return;
    }
    ((r +=
      xc(n) +
      `
`),
      e.type === `screenplay` &&
        ((i += Wm(n.toJSON())),
        n.forEach((e) => {
          if ((e.type.name === `scene` && a++, e.type.name === `character`)) {
            let t = e.textContent
              .trim()
              .toUpperCase()
              .replace(/\s*\(.*$/, ``);
            t && o.set(t, (o.get(t) || 0) + 1);
          }
        })));
  });
  let s = r.match(/[\p{L}\p{N}][\p{L}\p{N}'’\-]*/gu) || [],
    c = (r.match(/[^.!?…\n]+[.!?…]+/g) || []).length || +!!s.length,
    l = r
      .split(
        `
`,
      )
      .filter((e) => e.trim()).length,
    u =
      `<div class="rep"><span>words</span><span>` +
      Jg(s.length) +
      `</span><span>characters</span><span>` +
      Jg(r.replace(/\n/g, ``).length) +
      `</span><span>sentences</span><span>` +
      Jg(c) +
      `</span><span>words in a sentence, on average</span><span>` +
      (c ? Math.round(s.length / c) : 0) +
      `</span><span>paragraphs</span><span>` +
      Jg(l) +
      `</span><span>reading time</span><span>` +
      Math.max(1, Math.round(s.length / 230)) +
      ` min</span>`;
  (i && (u += `<span>pages of screenplay</span><span>` + Yg(i) + `</span><span>scenes</span><span>` + a + `</span>`),
    (u += `</div>`),
    o.size &&
      (u +=
        `<div class="sub">who speaks</div><div class="rep">` +
        [...o.entries()]
          .sort((e, t) => t[1] - e[1])
          .slice(0, 10)
          .map(([e, t]) => `<span>` + R(e) + `</span><span>` + t + `</span>`)
          .join(``) +
        `</div>`),
    (e.innerHTML = u));
  let d = new Map();
  s.forEach((e) => {
    let t = e.toLowerCase().replace(/['’].*$/, ``);
    t.length >= 4 && !K_.has(t) && !/^\d+$/.test(t) && d.set(t, (d.get(t) || 0) + 1);
  });
  let f = [...d.entries()]
    .filter((e) => e[1] >= 3)
    .sort((e, t) => t[1] - e[1])
    .slice(0, 16);
  t.innerHTML = f.length
    ? `<div class="rep">` +
      f.map(([e, t]) => `<span><button type="button" class="lnk" data-find="` + R(e) + `">` + R(e) + `</button></span><span>` + t + `</span>`).join(``) +
      `</div>`
    : `<p class="hint">nothing repeated three times or more.</p>`;
}
(L(`#panel`).addEventListener(`click`, (e) => {
  let t = e.target.closest(`[data-find]`);
  if (!t) return;
  let n = t.dataset.find,
    r = RegExp(`(^|[^\\p{L}])(` + n.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`) + `)(?![\\p{L}])`, `iu`),
    i = [...G.values()];
  if (!i.length) return;
  let a = Math.max(0, i.indexOf(K));
  for (let e = 0; e <= i.length; e++) {
    let t = i[(a + e) % i.length],
      o = e === 0 && t === K ? t.state.selection.to : 0,
      s = -1;
    if (
      (t.state.doc.descendants((e, t) => {
        if (s >= 0) return !1;
        if (e.isText && t + e.nodeSize > o) {
          let n = Math.max(0, o - t),
            i = r.exec(e.text.slice(n));
          i && (s = t + n + i.index + i[1].length);
        }
        return !0;
      }),
      s >= 0)
    ) {
      (t.focus(), t.dispatch(t.state.tr.setSelection(C.create(t.state.doc, s, s + n.length)).scrollIntoView()));
      return;
    }
  }
}),
  L(`#panel`).addEventListener(`click`, (e) => {
    let t = e.target.closest(`[data-lab]`);
    if (!t) return;
    let n = H(t.dataset.s);
    n && ((n.label = t.dataset.lab), W(`s`, n.id), Xm(`[data-lab][data-s="` + n.id + `"]`).forEach((e) => e.setAttribute(`aria-pressed`, String(e === t))), q());
  }));
var J_ = new Map(),
  Y_ = [`3:2`, `4:3`, `1:1`, `4:5`, `2:3`, `16:9`],
  X_ = [
    [`atkinson`, `atkinson`],
    [`floyd`, `floyd-steinberg`],
    [`bayer8`, `pattern`],
    [`threshold`, `threshold`],
    [`blot`, `photocopy`],
  ];
function Z_(e) {
  return e
    ? (J_.has(e) ||
        J_.set(
          e,
          F.storage
            .from(Jm)
            .download(e)
            .then(({ data: e, error: t }) => {
              if (t) throw t;
              return URL.createObjectURL(e);
            })
            .catch(() => (J_.delete(e), ``)),
        ),
      J_.get(e))
    : Promise.resolve(``);
}
async function Q_(e) {
  let { data: t, error: n } = await F.storage.from(Jm).download(e);
  if (n) throw n;
  return t;
}
async function $_(e, t) {
  if (t.size > Ym) throw Error(`the file is larger than 50 MB`);
  let { error: n } = await F.storage.from(Jm).upload(e, t, { contentType: t.type || `application/octet-stream`, upsert: !1 });
  if (n) throw n;
  return e;
}
var ev = (e) => {
  let t = String(e || `3:2`)
    .split(`:`)
    .map(Number);
  return (t[0] || 3) / (t[1] || 2);
};
async function tv(e, t) {
  let n;
  try {
    n = await createImageBitmap(e);
  } catch {
    throw Error(`this picture cannot be read here: use jpeg, png, gif or webp`);
  }
  let r = ev(t.ratio),
    o = Math.round(640 / r),
    s = document.createElement(`canvas`);
  ((s.width = 640), (s.height = o));
  let c = s.getContext(`2d`, { willReadFrequently: !0 });
  ((c.fillStyle = `#fff`), c.fillRect(0, 0, 640, o));
  let l = n.width / n.height,
    u = n.width,
    d = n.height,
    f = 0,
    p = 0;
  (l > r ? ((u = n.height * r), (f = (n.width - u) / 2)) : ((d = n.width / r), (p = (n.height - d) / 2)),
    (c.imageSmoothingQuality = `high`),
    c.drawImage(n, f, p, u, d, 0, 0, 640, o),
    n.close && n.close());
  let m = c.getImageData(0, 0, 640, o),
    h = m.data;
  for (let e = 0; e < h.length; e += 4) {
    let t = (h[e] * 0.3 + h[e + 1] * 0.59 + h[e + 2] * 0.11) / 255;
    ((t = t > 0.94 ? 1 : 0.12 + 0.88 * t ** 0.95), (h[e] = h[e + 1] = h[e + 2] = t * 255), (h[e + 3] = 255));
  }
  return (
    c.putImageData(i(m, { algo: t.algo || `atkinson`, palette: a.bw, contrast: +t.contrast || 0 }), 0, 0),
    { blob: await new Promise((e) => s.toBlob(e, `image/png`)), w: 640, h: o }
  );
}
async function nv(e, t) {
  let n, r;
  if (e instanceof Blob) {
    let t = ((e.type || `image/png`).split(`/`)[1] || `png`)
      .replace(`jpeg`, `jpg`)
      .replace(/[^a-z0-9]/g, ``)
      .slice(0, 5);
    ((n = await $_(I + `/cormac-src-` + fc() + `.` + t, e)), (r = e), J_.set(n, Promise.resolve(URL.createObjectURL(e))));
  } else ((n = e), (r = await Q_(e)));
  let i = await tv(r, t),
    a = await $_(I + `/cormac-` + fc() + `.png`, i.blob);
  return (J_.set(a, Promise.resolve(URL.createObjectURL(i.blob))), Object.assign({}, t, { path: a, orig: n, src: `` }));
}
async function rv(e) {
  let t = [],
    n = (e) => {
      (e.type === `figure` && e.attrs && e.attrs.src && t.push(e),
        (e.content || []).forEach((e) => {
          e.type !== `text` && n(e);
        }));
    };
  n(e);
  for (let e = 0; e < t.length; e++) {
    let n = t[e];
    J(`preparing the pictures, ` + (e + 1) + ` of ` + t.length + `…`, 2e4);
    try {
      let e = await (await fetch(n.attrs.src)).blob();
      Object.assign(n.attrs, await nv(e, Object.assign({ ratio: `3:2`, algo: `atkinson`, contrast: 10 }, n.attrs, { ratio: n.attrs.ratio || `3:2` })));
    } catch {
      n.attrs.src = ``;
    }
  }
  return t.length;
}
var Z = null;
function iv() {
  if (!Z) return null;
  let e = Z.v;
  if (e.isDestroyed) return null;
  let t = e.state.doc.nodeAt(Z.pos);
  return (
    (!t || t.type.name !== `figure` || (Z.attrs.path && t.attrs.path !== Z.attrs.path)) &&
      ((Z.pos = -1),
      e.state.doc.descendants(
        (e, t) => (Z.pos < 0 && e.type.name === `figure` && e.attrs.path === Z.attrs.path && e.attrs.orig === Z.attrs.orig && (Z.pos = t), Z.pos < 0),
      ),
      (t = Z.pos >= 0 ? e.state.doc.nodeAt(Z.pos) : null)),
    t
  );
}
function av(e, t, n, r) {
  ((Z = { v: e, pos: t, attrs: Object.assign({}, n.attrs), el: r }), ov());
}
function ov() {
  let e = Z.attrs,
    t = z.research.filter((e) => e.kind === `image`),
    n = Z.el.getBoundingClientRect(),
    r =
      `<h4>figure</h4><div class="btns"><button type="button" class="btn p" data-fg="pick">` +
      (e.orig ? `another picture…` : `choose a picture…`) +
      `</button></div>` +
      (t.length
        ? `<div class="sub">from the research</div><div class="chips">` +
          t.map((e) => `<button type="button" data-fr="` + e.id + `">` + R((e.title || `picture`).slice(0, 24)) + `</button>`).join(``) +
          `</div>`
        : ``) +
      `<div class="sub">shape</div><div class="chips">` +
      Y_.map((t) => `<button type="button" data-fratio="` + t + `" aria-pressed="` + (e.ratio === t) + `">` + t + `</button>`).join(``) +
      `</div><div class="sub">dither</div><div class="chips">` +
      X_.map(([t, n]) => `<button type="button" data-falgo="` + t + `" aria-pressed="` + (e.algo === t) + `">` + n + `</button>`).join(``) +
      `</div><div class="sub">contrast</div><input type="range" min="-60" max="60" step="5" value="` +
      (+e.contrast || 0) +
      `" data-fg="contrast" style="width:100%;accent-color:var(--blue)"><p class="hint">` +
      (e.orig
        ? `the original is kept: a new shape or dither redraws it from there.`
        : `the picture is cut to the shape and dithered in black and white. the caption is the line under it.`) +
      `</p><div class="btns"><button type="button" class="btn" data-fg="remove">remove the figure</button></div><p class="hint" id="fg-st"></p>`;
  bg(n.right + 316 < innerWidth ? n.right + 12 : n.left, n.right + 316 < innerWidth ? n.top : n.bottom - 40, r);
}
async function sv(e, t) {
  let n = L(`#fg-st`);
  if (Z)
    try {
      if ((t && e.orig && (n && (n.textContent = `dithering…`), (e = await nv(e.orig, e))), !iv())) {
        xg();
        return;
      }
      (Z.v.dispatch(Z.v.state.tr.setNodeMarkup(Z.pos, null, e).setMeta(`nosuggest`, !0)), (Z.attrs = Object.assign({}, e)), n && (n.textContent = ``), ov());
    } catch (e) {
      n && (n.textContent = `could not do it: ` + (e.message || e));
    }
}
(L(`#pop`).addEventListener(`click`, (e) => {
  let t = e.target.closest(`button`);
  if (!t || !Z) return;
  let n = t.dataset;
  if (n.fg === `pick`) ((L(`#f-image`).dataset.mode = `figure`), L(`#f-image`).click());
  else if (n.fg === `remove`) {
    let e = iv();
    (e && Z.v.dispatch(Z.v.state.tr.delete(Z.pos, Z.pos + e.nodeSize)), xg());
  } else if (n.fratio) sv(Object.assign({}, Z.attrs, { ratio: n.fratio }), !0);
  else if (n.falgo) sv(Object.assign({}, Z.attrs, { algo: n.falgo }), !0);
  else if (n.fr) {
    let e = z.research.find((e) => e.id === n.fr);
    e && sv(Object.assign({}, Z.attrs, { orig: e.path }), !0);
  }
}),
  L(`#pop`).addEventListener(`change`, (e) => {
    e.target.dataset.fg === `contrast` && Z && sv(Object.assign({}, Z.attrs, { contrast: +e.target.value }), !0);
  }),
  L(`#f-image`).addEventListener(`change`, async (e) => {
    let t = e.target.files[0],
      n = e.target.dataset.mode;
    if (((e.target.value = ``), !t)) return;
    if (n === `research`) {
      j_(t);
      return;
    }
    if (!Z) return;
    let r = L(`#fg-st`);
    r && (r.textContent = `uploading and dithering…`);
    try {
      await sv(await nv(t, Z.attrs), !1);
    } catch (e) {
      r ? (r.textContent = `could not do it: ` + (e.message || e)) : J(`could not prepare the picture: ` + (e.message || e));
    }
  }));
function cv(e) {
  (Kh(),
    (V.view = e),
    Lg(),
    xg(),
    (L(`#float`).hidden = !0),
    (t_.hidden = !0),
    Xm(`.bar [data-view]`).forEach((t) => t.setAttribute(`aria-pressed`, String(t.dataset.view === e))),
    (L(`#beats`).hidden = e !== `beats`),
    (L(`#desk`).hidden = e !== `write`),
    e === `write` ? Xh() : (Jh(), fv()),
    X(!0),
    qg());
}
function lv(e) {
  let t = e && H(e.sheet);
  if (!t || t.trash) return `not found`;
  let n = ag(t).find((t) => t.id === e.id);
  return n ? n.text : `not found in ` + (t.title || `the sheet`);
}
function uv(e, t) {
  return (
    `<div class="card` +
    (V.beatSel === e.id ? ` sel` : ``) +
    `" data-b="` +
    e.id +
    `" style="` +
    (t ? `left:` + (e.x | 0) + `px;top:` + (e.y | 0) + `px;` : ``) +
    (e.color ? `--bc:` + e.color : ``) +
    `"` +
    (t ? `` : ` draggable="true"`) +
    `><div class="ct">` +
    R(e.title || `untitled`) +
    `</div>` +
    (e.text ? `<div class="cx">` + R(e.text) + `</div>` : ``) +
    (e.link ? `<div class="cl">` + R(lv(e.link)) + `</div>` : ``) +
    `</div>`
  );
}
function dv(e) {
  return z.beats.filter((t) => (e < 0 ? t.act == null || t.act >= z.acts.length : t.act === e)).sort((e, t) => (e.ix || 0) - (t.ix || 0));
}
function fv() {
  let e = L(`#beats`);
  if (!z) return;
  let t = V.beatMode === `board`,
    n =
      `<div class="bbar"><span class="seg"><button type="button" class="btn" data-bm="board" aria-pressed="` +
      t +
      `">board</button><button type="button" class="btn" data-bm="structure" aria-pressed="` +
      !t +
      `">by acts</button></span><button type="button" class="btn" id="bt-add">+ beat</button>` +
      (t ? `` : `<button type="button" class="btn" id="bt-act">+ act</button>`) +
      `<button type="button" class="btn" id="bt-scenes">beats from the scenes</button><span>` +
      (t
        ? `double-click the board for a new card; drag the cards where you want them.`
        : `drag the cards between the acts, and up or down to change the order. click the name of an act to rename it.`) +
      `</span></div>`;
  ((n += t
    ? `<div class="board" id="board">` + z.beats.map((e) => uv(e, !0)).join(``) + `</div>`
    : `<div class="actrow">` + z.acts.map((e, t) => pv(e, t)).join(``) + pv(`not placed`, -1) + `</div>`),
    (e.innerHTML = n),
    qg());
}
function pv(e, t) {
  return (
    `<div class="act" data-act="` +
    t +
    `"><h4` +
    (t >= 0 ? ` contenteditable="true" spellcheck="false" data-actname="` + t + `"` : ``) +
    `>` +
    R(e) +
    `</h4><div class="lane" data-lane="` +
    t +
    `">` +
    dv(t)
      .map((e) => uv(e, !1))
      .join(``) +
    `</div></div>`
  );
}
function mv(e) {
  let t = Object.assign({ id: fc(), title: ``, text: ``, color: ``, act: null, x: 40, y: 80, link: null, ix: z.beats.length }, e);
  return (z.beats.push(t), W(`b`, t.id), t);
}
function hv(e) {
  ((V.beatSel = e), Xm(`#beats .card`).forEach((t) => t.classList.toggle(`sel`, t.dataset.b === e)), X(!0));
}
function gv(e) {
  Xm(`#beats .card[data-b="` + e.id + `"]`).forEach((t) => {
    let n = document.createElement(`div`);
    ((n.innerHTML = uv(e, V.beatMode === `board`)), t.replaceWith(n.firstChild));
  });
}
(L(`#beats`).addEventListener(`click`, (e) => {
  let t = e.target;
  if (!z) return;
  let n = t.closest(`[data-bm]`);
  if (n) {
    ((V.beatMode = n.dataset.bm), fv());
    return;
  }
  if (t.id === `bt-add`) {
    let e = L(`#beats`),
      t = z.beats.length,
      n = mv(V.beatMode === `board` ? { x: e.scrollLeft + 40 + (t % 5) * 30, y: e.scrollTop + 80 + (t % 5) * 24 } : { act: z.acts.length ? 0 : null, ix: dv(0).length });
    (fv(),
      hv(n.id),
      setTimeout(() => {
        let e = L(`#bt-title`);
        e && e.focus();
      }, 30));
    return;
  }
  if (t.id === `bt-act`) {
    (z.acts.push(`act ` + ([`one`, `two`, `three`, `four`, `five`, `six`, `seven`, `eight`, `nine`, `ten`][z.acts.length] || z.acts.length + 1)), W(`m`), fv());
    return;
  }
  if (t.id === `bt-scenes`) {
    bv();
    return;
  }
  let r = t.closest(`.card`);
  r && V.beatMode !== `board`
    ? hv(r.dataset.b)
    : !r && t.closest(`.board,.actrow`) && !t.closest(`h4`) && ((V.beatSel = null), Xm(`#beats .card.sel`).forEach((e) => e.classList.remove(`sel`)), X(!0));
}),
  L(`#beats`).addEventListener(`dblclick`, (e) => {
    let t = e.target.closest(`.card`);
    if (t) {
      hv(t.dataset.b);
      let e = L(`#bt-title`);
      e && e.focus();
      return;
    }
    let n = e.target.closest(`#board`);
    if (!n || e.target !== n) return;
    let r = n.getBoundingClientRect(),
      i = mv({ x: Math.max(0, e.clientX - r.left - 105), y: Math.max(0, e.clientY - r.top - 20) });
    (fv(),
      hv(i.id),
      setTimeout(() => {
        let e = L(`#bt-title`);
        e && e.focus();
      }, 30));
  }));
var Q = null;
(L(`#beats`).addEventListener(`pointerdown`, (e) => {
  let t = e.target.closest(`.board .card`);
  if (!t || e.button !== 0) return;
  let n = z.beats.find((e) => e.id === t.dataset.b);
  n && ((Q = { b: n, card: t, sx: e.clientX, sy: e.clientY, x: n.x || 0, y: n.y || 0, moved: !1 }), t.setPointerCapture(e.pointerId), V.beatSel !== n.id && hv(n.id));
}),
  L(`#beats`).addEventListener(`pointermove`, (e) => {
    if (!Q) return;
    let t = e.clientX - Q.sx,
      n = e.clientY - Q.sy;
    (Math.abs(t) + Math.abs(n) > 3 && (Q.moved = !0),
      Q.moved &&
        ((Q.b.x = Math.max(0, Math.round(Q.x + t))), (Q.b.y = Math.max(0, Math.round(Q.y + n))), (Q.card.style.left = Q.b.x + `px`), (Q.card.style.top = Q.b.y + `px`)));
  }));
var _v = () => {
  (Q && Q.moved && W(`b`, Q.b.id), (Q = null));
};
(L(`#beats`).addEventListener(`pointerup`, _v), L(`#beats`).addEventListener(`pointercancel`, _v));
var vv = null;
L(`#beats`).addEventListener(`dragstart`, (e) => {
  let t = e.target.closest(`.actrow .card`);
  t && ((vv = t.dataset.b), e.dataTransfer.setData(`text/plain`, `beat`), (e.dataTransfer.effectAllowed = `move`));
});
function yv(e, t) {
  return (
    [...e.querySelectorAll(`.card`)].find((e) => {
      let n = e.getBoundingClientRect();
      return t < n.top + n.height / 2 && e.dataset.b !== vv;
    }) || null
  );
}
(L(`#beats`).addEventListener(`dragover`, (e) => {
  let t = e.target.closest(`.lane`);
  if (!t || !vv) return;
  (e.preventDefault(),
    Xm(`#beats .lane.over`).forEach((e) => e !== t && e.classList.remove(`over`)),
    t.classList.add(`over`),
    Xm(`#beats .card.drop-before`).forEach((e) => e.classList.remove(`drop-before`)));
  let n = yv(t, e.clientY);
  n && n.classList.add(`drop-before`);
}),
  L(`#beats`).addEventListener(`drop`, (e) => {
    let t = e.target.closest(`.lane`);
    if (!t || !vv) return;
    e.preventDefault();
    let n = z.beats.find((e) => e.id === vv),
      r = +t.dataset.lane,
      i = yv(t, e.clientY);
    if (!n) return;
    n.act = r < 0 ? null : r;
    let a = dv(r).filter((e) => e !== n),
      o = i ? a.findIndex((e) => e.id === i.dataset.b) : a.length;
    (a.splice(o < 0 ? a.length : o, 0, n),
      a.forEach((e, t) => {
        (e.ix !== t || e === n) && ((e.ix = t), W(`b`, e.id));
      }),
      (vv = null),
      fv(),
      hv(n.id));
  }),
  L(`#beats`).addEventListener(`dragend`, () => {
    ((vv = null), Xm(`#beats .lane.over`).forEach((e) => e.classList.remove(`over`)), Xm(`#beats .card.drop-before`).forEach((e) => e.classList.remove(`drop-before`)));
  }),
  L(`#beats`).addEventListener(`keydown`, (e) => {
    e.target.dataset.actname != null && e.key === `Enter` && (e.preventDefault(), e.target.blur());
  }),
  L(`#beats`).addEventListener(`focusout`, (e) => {
    let t = e.target;
    if (t.dataset.actname == null) return;
    let n = +t.dataset.actname,
      r = t.textContent.trim();
    r && r !== z.acts[n] ? ((z.acts[n] = r), W(`m`)) : r || (t.textContent = z.acts[n]);
  }),
  L(`#beats`).addEventListener(`contextmenu`, (e) => {
    let t = e.target.closest(`[data-actname]`);
    if (!t) return;
    e.preventDefault();
    let n = +t.dataset.actname;
    o(e.clientX, e.clientY, [
      {
        label: `remove this act (its cards stay, not placed)`,
        fn: () => {
          (z.beats.forEach((e) => {
            e.act === n ? ((e.act = null), W(`b`, e.id)) : e.act > n && (e.act--, W(`b`, e.id));
          }),
            z.acts.splice(n, 1),
            W(`m`),
            fv());
        },
      },
    ]);
  }));
function bv() {
  let e = new Set(z.beats.filter((e) => e.link).map((e) => e.link.sheet + `:` + e.link.id)),
    t = 0;
  (fh().forEach((n) => {
    (vg(n.doc) && W(`s`, n.id),
      ag(n)
        .filter((e) => n.type === `screenplay` || e.level <= 2)
        .forEach((r) => {
          if (!r.id || e.has(n.id + `:` + r.id)) return;
          let i = z.beats.length;
          (mv({ title: r.text, x: 40 + (i % 8) * 236, y: 80 + Math.floor(i / 8) * 150, link: { sheet: n.id, id: r.id }, ix: dv(-1).length }), t++);
        }));
  }),
    fv(),
    J(t ? t + (t === 1 ? ` beat added, for one scene or heading.` : ` beats added, one for each scene or heading.`) : `every scene and heading already has its beat.`));
}
function xv() {
  let e = z.beats.find((e) => e.id === V.beatSel);
  if (!e) return `<div class="sec"><h3>beats<span class="x">` + z.beats.length + `</span></h3></div>`;
  let t = [];
  fh().forEach((e) =>
    ag(e).forEach((n) => {
      n.id && t.push({ v: e.id + `:` + n.id, l: (e.title || `untitled`) + `: ` + n.text });
    }),
  );
  let n = e.link ? e.link.sheet + `:` + e.link.id : ``;
  return (
    `<div class="sec"><h3>beat</h3><div class="row"><label for="bt-title">title</label><input type="text" id="bt-title" value="` +
    R(e.title) +
    `" placeholder="what happens, in a few words"></div><div class="sub">the beat</div><textarea id="bt-text" placeholder="who wants what, what stands in the way, what changes.">` +
    R(e.text) +
    `</textarea><div class="row"><label>colour</label><span class="chips cols">` +
    lh
      .map(
        (t) =>
          `<button type="button" data-bcol="` +
          t +
          `" aria-pressed="` +
          ((e.color || ``) === t) +
          `" style="` +
          (t ? `background:` + t : ``) +
          `">` +
          (t ? `` : `×`) +
          `</button>`,
      )
      .join(``) +
    `</span></div><div class="row"><label for="bt-act">act</label><select id="bt-act"><option value="">not placed</option>` +
    z.acts.map((t, n) => `<option value="` + n + `"` + (e.act === n ? ` selected` : ``) + `>` + R(t) + `</option>`).join(``) +
    `</select></div><div class="row"><label for="bt-link">linked to</label><select id="bt-link"><option value="">nothing</option>` +
    t.map((e) => `<option value="` + R(e.v) + `"` + (e.v === n ? ` selected` : ``) + `>` + R(e.l.slice(0, 60)) + `</option>`).join(``) +
    `</select></div><div class="btns" style="margin-top:8px"><button type="button" class="btn" id="bt-open"` +
    (e.link ? `` : ` disabled`) +
    `>go to the text</button><button type="button" class="btn" id="bt-make"` +
    (e.link ? ` disabled` : ``) +
    ` title="adds a scene heading, or a heading, at the end of the text, with the title and the text of the beat">write it in the text</button><button type="button" class="btn" id="bt-del">delete</button></div></div>`
  );
}
function Sv(e) {
  let t = z.beats.find((e) => e.id === V.beatSel);
  if (t) {
    if (e.id === `bt-title`) t.title = e.value;
    else if (e.id === `bt-text`) t.text = e.value;
    else if (e.id === `bt-act`) ((t.act = e.value === `` ? null : +e.value), (t.ix = 1e6));
    else if (e.id === `bt-link`) {
      let [n, r] = e.value.split(`:`);
      t.link = e.value ? { sheet: n, id: r } : null;
    } else return;
    (W(`b`, t.id),
      e.id === `bt-act`
        ? (dv(t.act == null ? -1 : t.act).forEach((e, t) => {
            e.ix = t;
          }),
          fv())
        : gv(t),
      e.id === `bt-link` && X(!0));
  }
}
L(`#panel`).addEventListener(`click`, (e) => {
  if (V.view !== `beats` || !z) return;
  let t = e.target.closest(`button`);
  if (!t) return;
  let n = z.beats.find((e) => e.id === V.beatSel);
  n &&
    (t.dataset.bcol == null
      ? t.id === `bt-open`
        ? hg(n.link.sheet, n.link.id)
        : t.id === `bt-make`
          ? (Cv(n), fv(), X(!0))
          : t.id === `bt-del` && ((z.beats = z.beats.filter((e) => e !== n)), Nh(`b`, n.id), (V.beatSel = null), fv(), X(!0))
      : ((n.color = t.dataset.bcol), W(`b`, n.id), gv(n), X(!0)));
});
function Cv(e) {
  let t = fh().find((e) => e.type === `screenplay`) || fh()[0];
  if (!t) {
    J(`there is no sheet to write in.`);
    return;
  }
  let n = t.type === `screenplay` ? k : O,
    r = fc(),
    i = (e) =>
      String(e || ``)
        .replace(/\s*\n\s*/g, ` `)
        .trim(),
    a =
      t.type === `screenplay`
        ? [n.nodes.scene.create({ id: r }, i(e.title) ? n.text(i(e.title).toUpperCase()) : null), n.nodes.action.create(null, i(e.text) ? n.text(i(e.text)) : null)]
        : [n.nodes.heading.create({ level: 2, id: r }, i(e.title) ? n.text(i(e.title)) : null), n.nodes.paragraph.create(null, i(e.text) ? n.text(i(e.text)) : null)],
    o;
  try {
    o = b.fromJSON(n, t.doc);
  } catch {
    return;
  }
  ((t.doc = n.node(`doc`, null, o.content.append(p.from(a))).toJSON()),
    (t.words = Sc(xc(b.fromJSON(n, t.doc)))),
    (e.link = { sheet: t.id, id: r }),
    W(`s`, t.id),
    W(`b`, e.id),
    J(`written at the end of ` + (t.title || `the text`) + `.`));
}
async function wv(e) {
  let t = null,
    n = 0,
    r = 0;
  for (let i of e) {
    let a = (i.name.split(`.`).pop() || ``).toLowerCase(),
      o = i.name.replace(/\.[^.]+$/, ``);
    if (a === `doc`) J(`a .doc file cannot be read here: open it in word or pages, save it as .docx and import that.`, 6e3);
    else
      try {
        J(`importing ` + i.name + `…`, 3e4);
        let s,
          c = `text`,
          l = o;
        if (a === `docx`) s = await wm(await i.arrayBuffer());
        else if (a === `rtf`) s = Em(await i.text());
        else if (a === `md` || a === `markdown`) s = Sm(await i.text());
        else if (a === `fountain` || a === `spmd`) {
          let e = Am(await i.text());
          ((s = e.doc), (c = `screenplay`), e.title && (l = e.title));
        } else a === `fdx` ? ((s = Mm(await i.text())), (c = `screenplay`)) : (s = Cm(await i.text()));
        (z || ((z = Sh(c === `screenplay` ? `screenplay` : e.length > 1 ? `book` : `article`)), (z.sheets = []), Bv()), vg(s), (r += await rv(s)));
        let u = t ? t.id : V.sel && V.sel !== `all` ? V.sel : null,
          d = wh({ type: c, title: l, doc: s, sibling: !!t }, u);
        ((d.words = Sc(xc(b.fromJSON(c === `screenplay` ? k : O, d.doc)))), (t = d), n++);
      } catch (e) {
        J(`could not import ` + i.name + `: ` + (e.message || e), 6e3);
      }
  }
  if (!t) return;
  _g(t.id);
  let i = 0;
  try {
    b.fromJSON(O, t.doc).forEach((e) => {
      e.type.name === `heading` && i++;
    });
  } catch {}
  J(
    (n === 1 ? `imported.` : n + ` files imported.`) +
      (r ? ` the pictures are dithered.` : ``) +
      (n === 1 && i > 1 && t.type !== `screenplay` ? ` to make a sheet of each part, right-click it in the binder and choose split at the headings.` : ``),
    7e3,
  );
}
L(`#b-import`).onclick = () => L(`#f-import`).click();
async function Tv(e) {
  let t = e || prompt(`the address of a google doc (shared with anyone with the link), or of a .docx, .md, .txt, .rtf, .fountain or .fdx file`);
  if (!t) return;
  let n = t.trim();
  if (!/^https?:\/\//i.test(n)) {
    J(`that is not a web address.`);
    return;
  }
  let r = /docs\.google\.com\/document\/d\/([\w-]+)/.exec(n);
  J(`fetching…`, 3e4);
  try {
    let { data: e } = await F.auth.getSession(),
      t = e && e.session ? e.session.access_token : qm.key,
      i = await fetch(qm.url + `/functions/v1/xfind?` + (r ? `gdoc=` + encodeURIComponent(r[1]) : `file=` + encodeURIComponent(n)), {
        headers: { Authorization: `Bearer ` + t, apikey: qm.key },
      });
    if (!i.ok) {
      let e = ``;
      try {
        e = (await i.json()).error || ``;
      } catch {}
      throw Error(e || `could not fetch it (` + i.status + `)`);
    }
    let a = await i.blob(),
      o = decodeURIComponent(i.headers.get(`X-File-Name`) || ``) || (r ? `google doc` : n.split(`?`)[0].split(`/`).pop() || `link`),
      s = a.type || ``,
      c = o;
    if (
      (/\.[a-z0-9]{2,8}$/i.test(c) ||
        (c += /wordprocessingml/.test(s) ? `.docx` : /rtf/.test(s) ? `.rtf` : /markdown/.test(s) ? `.md` : /html/.test(s) ? `.html` : `.txt`),
      /\.html?$/i.test(c))
    ) {
      let e = bm(await a.text());
      (z || ((z = Sh(`article`)), (z.sheets = []), Bv()), vg(e));
      let t = await rv(e),
        n = wh({ type: `text`, title: c.replace(/\.[^.]+$/, ``), doc: e, sibling: !0 }, V.sel && V.sel !== `all` ? V.sel : null);
      ((n.words = Sc(xc(b.fromJSON(O, n.doc)))), _g(n.id), J(`imported.` + (t ? ` the pictures are dithered.` : ``), 5e3));
      return;
    }
    await wv([new File([a], c, { type: s })]);
  } catch (e) {
    J((e.message || String(e)) + (r ? `. in google docs: share, general access, anyone with the link.` : ``), 9e3);
  }
}
(L(`#f-import`).addEventListener(`change`, (e) => {
  let t = [...e.target.files];
  ((e.target.value = ``), t.length && wv(t));
}),
  L(`#desk`).addEventListener(`dragover`, (e) => {
    [...(e.dataTransfer.types || [])].includes(`Files`) && e.preventDefault();
  }),
  L(`#desk`).addEventListener(
    `drop`,
    (e) => {
      let t = [...(e.dataTransfer.files || [])];
      if (!t.length) return;
      (e.preventDefault(), e.stopPropagation());
      let n = t.filter((e) => /^image\//.test(e.type)),
        r = t.filter((e) => !/^image\//.test(e.type));
      if ((r.length && wv(r), n.length && K && K.kind === `prose`)) {
        let t = K,
          r = t.posAtCoords({ left: e.clientX, top: e.clientY });
        (r && t.dispatch(t.state.tr.setSelection(C.near(t.state.doc.resolve(r.pos)))),
          (async () => {
            for (let e of n) {
              J(`dithering ` + e.name + `…`, 2e4);
              try {
                let n = await nv(e, { ratio: `3:2`, algo: `atkinson`, contrast: 10 });
                M_(t, t.state.schema.nodes.figure.create(n));
              } catch (t) {
                J(`could not prepare ` + e.name + `: ` + (t.message || t));
              }
            }
            J(`done. click a picture to change its shape or dither.`);
          })());
      }
    },
    !0,
  ));
var $ = { scope: `all`, fmt: `docx`, titles: !0, breaks: !1, ch: ``, newCh: `` },
  Ev = null;
function Dv(e) {
  let t = g_(),
    n = [];
  if (e === `sheet`) return t ? [t] : [];
  if (e === `chapter`) {
    let e = V.sel && H(V.sel) && H(V.sel).kind === `folder` ? H(V.sel) : t && t.parent ? H(t.parent) : null;
    return e
      ? (n.push(e),
        dh(e.id, (e) => {
          (e.kind === `folder` || e.type !== `note`) && n.push(e);
        }),
        n)
      : t
        ? [t]
        : [];
  }
  return (
    dh(null, (e) => {
      (e.kind === `folder` || e.type !== `note`) && n.push(e);
    }),
    n.filter((e) => e.kind === `sheet` || ph(e.id).length)
  );
}
function Ov(e) {
  let t = e.filter((e) => e.kind === `sheet`);
  return (
    t.length && t.every((e) => e.type === `screenplay`)
      ? [
          [`pdf`, `print or pdf`],
          [`fdx`, `final draft`],
          [`fountain`, `fountain`],
          [`docx`, `word`],
          [`txt`, `text`],
        ]
      : [
          [`docx`, `word`],
          [`pdf`, `print or pdf`],
          [`md`, `markdown`],
          [`txt`, `text`],
        ]
  ).concat([[`docs`, `function-system docs`]]);
}
function kv() {
  if (!z || !rh) return;
  Kh();
  let e = g_(),
    t = V.sel && H(V.sel) && H(V.sel).kind === `folder` ? H(V.sel) : e && e.parent ? H(e.parent) : null;
  ($.scope === `chapter` && !t && ($.scope = `all`), $.scope === `sheet` && !e && ($.scope = `all`));
  let n = Ov(Dv($.scope));
  n.some((e) => e[0] === $.fmt) || ($.fmt = n[0][0]);
  let r =
      `<h4>export</h4><div class="sub">what</div><div class="chips">` +
      (e ? `<button type="button" data-exs="sheet" aria-pressed="` + ($.scope === `sheet`) + `">this sheet</button>` : ``) +
      (t ? `<button type="button" data-exs="chapter" aria-pressed="` + ($.scope === `chapter`) + `">this chapter</button>` : ``) +
      `<button type="button" data-exs="all" aria-pressed="` +
      ($.scope === `all`) +
      `">everything</button></div><div class="sub">as</div><div class="chips">` +
      n.map(([e, t]) => `<button type="button" data-exf="` + e + `" aria-pressed="` + ($.fmt === e) + `">` + t + `</button>`).join(``) +
      `</div>` +
      ($.fmt === `docs` ? Av() : ``) +
      `<label class="chk"><input type="checkbox" id="ex-t"` +
      ($.titles ? ` checked` : ``) +
      `> the titles of the sheets as headings</label><label class="chk"><input type="checkbox" id="ex-b"` +
      ($.breaks ? ` checked` : ``) +
      `> each sheet on a new page</label><div class="btns"><button type="button" class="btn p" id="ex-go">` +
      ($.fmt === `docs` ? `save in docs` : `export`) +
      `</button></div>`,
    i = L(`#b-export`).getBoundingClientRect();
  (bg(i.right - 300, i.bottom + 8, r),
    $.fmt === `docs` &&
      !Ev &&
      F.from(`docs_channels`)
        .select(`id,data`)
        .then(({ data: e }) => {
          ((Ev = (e || []).map((e) => ({ id: e.id, name: (e.data && e.data.name) || `` })).sort((e, t) => e.name.localeCompare(t.name))),
            !L(`#pop`).hidden && $.fmt === `docs` && kv());
        }));
}
function Av() {
  let e = jv(),
    t = z.docs && z.docs[e];
  return (
    `<div class="sub">channel in docs</div><select id="ex-ch" style="width:100%;background:var(--bg);border:0;border-bottom:1px solid var(--rule);padding:4px 0;margin:0 0 6px"><option value="">no channel, only in docs</option>` +
    (Ev || []).map((e) => `<option value="` + R(e.id) + `"` + ($.ch === e.id ? ` selected` : ``) + `>` + R(e.name) + `</option>`).join(``) +
    `<option value="+"` +
    ($.ch === `+` ? ` selected` : ``) +
    `>a new channel…</option></select>` +
    ($.ch === `+` ? `<input type="text" id="ex-newch" placeholder="name of the new channel" value="` + R($.newCh) + `">` : ``) +
    `<p class="hint">` +
    (t ? `it is already in docs, saved ` + wg(t.at) + `: saving replaces that file.` : `it goes into docs as a word file that everyone in function-system can open.`) +
    `</p>`
  );
}
var jv = () => {
  let e = Dv($.scope);
  return $.scope === `all` ? `all` : $.scope + `:` + ((e[0] && e[0].id) || ``);
};
function Mv(e, t, n) {
  let r = document.createElement(`canvas`);
  ((r.width = 480), (r.height = 640));
  let i = r.getContext(`2d`);
  ((i.fillStyle = `#ffffff`),
    i.fillRect(0, 0, 480, 640),
    (i.fillStyle = `#0a0a0a`),
    (i.font = `500 26px "EB Garamond", Georgia, serif`),
    i.fillText(String(e || `untitled`).slice(0, 30), 44, 78),
    (i.fillStyle = `#333333`),
    (i.font = n ? `15px "Courier Prime", monospace` : `17px "EB Garamond", Georgia, serif`));
  let a = 124,
    o = ``;
  for (let e of String(t).replace(/\s+/g, ` `).split(` `)) {
    let t = o ? o + ` ` + e : e;
    if (i.measureText(t).width > 392) {
      if ((i.fillText(o, 44, a), (a += 25), (o = e), a > 600)) break;
    } else o = t;
  }
  return (a <= 600 && o && i.fillText(o, 44, a), new Promise((e) => r.toBlob(e, `image/jpeg`, 0.86)));
}
async function Nv(e, t, n) {
  let r = jv();
  z.docs = z.docs || {};
  let i = z.docs[r] && z.docs[r].id,
    a = null;
  if (i) {
    let { data: e } = await F.from(`docs_blocks`).select(`id,data`).eq(`id`, i).maybeSingle();
    ((a = e), a || (i = ``));
  }
  i ||= `k-` + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  let o = $.ch,
    s = ``;
  if (o === `+`) {
    let e = String($.newCh || ``).trim();
    if (!e) throw Error(`write the name of the new channel`);
    o = `c-` + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    let { error: t } = await F.from(`docs_channels`).upsert({ id: o, data: { name: e, description: ``, project: ``, by: th, created: $m().slice(0, 10) } });
    if (t) throw t;
    ((Ev = null), ($.ch = o), (s = e));
  } else o && (s = ((Ev || []).find((e) => e.id === o) || {}).name || ``);
  let c = `application/vnd.openxmlformats-officedocument.wordprocessingml.document`,
    l = Date.now().toString(36),
    u = await Gm(e, n),
    d = `files/` + i + `-` + l + `.docx`,
    f = `thumbs/` + i + `-` + l + `.jpg`,
    p = await F.storage.from(`docs`).upload(d, new Blob([u], { type: c }), { contentType: c, upsert: !1 });
  if (p.error) throw p.error;
  let m = t
      .map((e) => (e.type === `screenplay` ? Bm(e.doc) : Lm(e.doc)))
      .join(
        `

`,
      )
      .trim(),
    h = (B.name || `cormac`) + ($.scope === `all` ? `` : `, ` + (e[0].title || `untitled`)),
    g = await Mv(
      h,
      m,
      t.every((e) => e.type === `screenplay`),
    );
  g && (await F.storage.from(`docs`).upload(f, g, { contentType: `image/jpeg`, upsert: !1 }));
  let _ = (a && a.data) || {},
    v = o ? Array.from(new Set((_.channels || []).concat([o]))) : _.channels || [],
    y = Object.assign({}, _, {
      name: h,
      type: `doc`,
      file: { path: d, mime: c, size: u.size, name: Cg() + `.docx` },
      thumb: g ? f : ``,
      excerpt: m.slice(0, 600),
      channels: v,
      by: _.by || th,
      created: _.created || $m(),
      text: ``,
      cormac: I,
      words: Sc(m),
    }),
    { error: ee } = await F.from(`docs_blocks`).upsert({ id: i, data: y });
  if (ee) throw ee;
  let te = [_.file && _.file.path, _.thumb].filter((e) => e && e !== d && e !== f);
  (te.length &&
    F.storage
      .from(`docs`)
      .remove(te)
      .then(
        () => {},
        () => {},
      ),
    (z.docs[r] = { id: i, at: $m() }),
    W(`m`),
    J(`saved in docs` + (s ? `, in ` + s : ``) + `. it is the same file each time you save from here.`, 5e3));
}
((L(`#b-export`).onclick = () => {
  L(`#pop`).hidden || Z ? kv() : xg();
}),
  L(`#pop`).addEventListener(`click`, (e) => {
    let t = e.target.closest(`button`);
    if (!t) return;
    let n = t.dataset;
    n.exs ? (($.scope = n.exs), kv()) : n.exf ? (($.fmt = n.exf), kv()) : t.id === `ex-go` && Iv();
  }),
  L(`#pop`).addEventListener(`change`, (e) => {
    (e.target.id === `ex-t` && ($.titles = e.target.checked),
      e.target.id === `ex-b` && ($.breaks = e.target.checked),
      e.target.id === `ex-ch` &&
        (($.ch = e.target.value),
        kv(),
        $.ch === `+` &&
          setTimeout(() => {
            let e = L(`#ex-newch`);
            e && e.focus();
          }, 20)));
  }),
  L(`#pop`).addEventListener(`input`, (e) => {
    e.target.id === `ex-newch` && ($.newCh = e.target.value);
  }));
function Pv(e) {
  let t = new Set();
  return (
    e.forEach((e) => {
      let n = (e) => {
        (e.type === `figure` && e.attrs && e.attrs.path && t.add(e.attrs.path),
          (e.content || []).forEach((e) => {
            e.type !== `text` && n(e);
          }));
      };
      e.doc && n(e.doc);
    }),
    [...t]
  );
}
var Fv = (e) => ({ type: `doc`, content: e.flatMap((e) => (e.doc && e.doc.content) || []) });
async function Iv() {
  Kh();
  let t = Dv($.scope),
    n = t.filter((e) => e.kind === `sheet`),
    i = Cg();
  if (!n.length) {
    J(`there is nothing to export here.`);
    return;
  }
  let a = L(`#ex-go`);
  a && ((a.disabled = !0), (a.textContent = `preparing…`));
  try {
    let a = {
      titles: $.titles,
      pageBreaks: $.breaks,
      title: B.name || ``,
      image: async (e) => {
        let t = await Q_(e),
          n = await createImageBitmap(t),
          r = { data: new Uint8Array(await t.arrayBuffer()), w: n.width, h: n.height };
        return (n.close && n.close(), r);
      },
    };
    if ($.fmt === `docs`) await Nv(t, n, a);
    else if ($.fmt === `docx`)
      Sg(
        await Gm(t, {
          titles: $.titles,
          pageBreaks: $.breaks,
          title: B.name || ``,
          image: async (e) => {
            let t = await Q_(e),
              n = await createImageBitmap(t),
              r = { data: new Uint8Array(await t.arrayBuffer()), w: n.width, h: n.height };
            return (n.close && n.close(), r);
          },
        }),
        i + `.docx`,
      );
    else if ($.fmt === `md` || $.fmt === `txt`) {
      let n = [],
        a = (e) => (n.push(e), `images/` + e.split(`/`).pop()),
        o = ``;
      if (
        (t.forEach((e) => {
          e.kind === `folder`
            ? (o +=
                ($.fmt === `md` ? `# ` : ``) +
                e.title +
                `

`)
            : ($.titles &&
                e.title &&
                e.type !== `screenplay` &&
                (o +=
                  ($.fmt === `md` ? `## ` : ``) +
                  e.title +
                  `

`),
              (o +=
                (e.type === `screenplay` ? Bm(e.doc) : $.fmt === `md` ? Im(e.doc, a) : Lm(e.doc)) +
                `
`));
        }),
        $.fmt === `md` && n.length)
      ) {
        let t = (
            await r(async () => {
              let { default: t } = await import(`./jszip.min.js`).then((t) => e(t.t()));
              return { default: t };
            }, [])
          ).default,
          a = new t();
        a.file(i + `.md`, o);
        for (let e of new Set(n))
          try {
            a.file(`images/` + e.split(`/`).pop(), await Q_(e));
          } catch {}
        Sg(await a.generateAsync({ type: `blob` }), i + `.zip`);
      } else Sg(new Blob([o], { type: $.fmt === `md` ? `text/markdown` : `text/plain` }), i + `.` + $.fmt);
    } else if ($.fmt === `fountain`) Sg(new Blob([Bm(Fv(n), B.name || ``)], { type: `text/plain` }), i + `.fountain`);
    else if ($.fmt === `fdx`) Sg(new Blob([Um(Fv(n), B.name || ``)], { type: `application/xml` }), i + `.fdx`);
    else if ($.fmt === `pdf`) {
      let e = {};
      for (let t of Pv(n)) e[t] = await Z_(t);
      Lv(
        Km(
          t.map((e) => (e.kind === `sheet` && !$.titles ? Object.assign({}, e, { title: `` }) : e)),
          { title: B.name || ``, titles: $.titles, urls: e },
        ),
      );
    }
    xg();
  } catch (e) {
    (J(`could not export: ` + (e.message || e), 6e3), a && ((a.disabled = !1), (a.textContent = `export`)));
  }
}
function Lv(e) {
  let t = [];
  for (let e of document.styleSheets)
    try {
      for (let n of e.cssRules) n.type === CSSRule.FONT_FACE_RULE && t.push(n.cssText);
    } catch {}
  let n = document.createElement(`iframe`);
  (n.setAttribute(`aria-hidden`, `true`),
    (n.style.cssText = `position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden`),
    document.body.appendChild(n),
    (n.onload = async () => {
      try {
        (await n.contentDocument.fonts.ready,
          await Promise.all(
            [...n.contentDocument.images].map((e) =>
              e.complete
                ? 0
                : new Promise((t) => {
                    e.onload = e.onerror = t;
                  }),
            ),
          ));
      } catch {}
      try {
        (n.contentWindow.focus(), n.contentWindow.print());
      } catch {
        J(`could not open the print dialog.`);
      }
      setTimeout(() => n.remove(), 6e4);
    }),
    (n.srcdoc = e.replace(
      `<style>`,
      `<style>` +
        t.join(`
`),
    )));
}
(Xm(`.bar [data-view]`).forEach((e) => {
  e.onclick = () => {
    z && rh && cv(e.dataset.view);
  };
}),
  (L(`#b-zen`).onclick = () => {
    z && rh && f_(!V.zen);
  }),
  (L(`#zenx`).onclick = () => f_(!1)),
  (L(`#b-binder`).onclick = () => document.body.classList.toggle(`showbinder`)),
  (L(`#b-panel`).onclick = () => document.body.classList.toggle(`showpanel`)),
  (L(`#b-suggest`).onclick = () => {
    z &&
      rh &&
      ((V.suggest = !V.suggest),
      eh.set(`suggest.` + I, V.suggest),
      L(`#b-suggest`).setAttribute(`aria-pressed`, String(V.suggest)),
      J(V.suggest ? `suggesting: what you type is marked, what you delete is struck through, until it is accepted or rejected in changes.` : `writing directly.`, 5e3),
      V.tab === `changes` && X(!0));
  }),
  L(`#b-name`).addEventListener(`change`, () => {
    let e = L(`#b-name`).value.trim();
    ((B.name = e),
      (document.title = (e || `cormac`) + ` · cormac`),
      F.rpc(`patch_doc`, { tbl: `boards`, doc_id: I, patch: { name: e } }).then(
        ({ error: e }) => {
          e && J(`could not rename: ` + e.message);
        },
        () => {},
      ),
      clearTimeout(jh),
      (jh = setTimeout(Uh, 1500)));
  }),
  L(`#b-name`).addEventListener(`keydown`, (e) => {
    e.key === `Enter` && (e.preventDefault(), e.target.blur(), K && K.focus());
  }),
  document.addEventListener(`keydown`, (e) => {
    let t = e.metaKey || e.ctrlKey;
    if (t && e.shiftKey && e.key === `Enter`) (e.preventDefault(), z && rh && f_());
    else if (t && !e.shiftKey && (e.key === `s` || e.key === `S`)) (e.preventDefault(), clearTimeout(Oh), zh());
    else if (e.key === `Escape`) {
      if (e.defaultPrevented) return;
      if (!L(`#pop`).hidden) {
        (xg(), K && K.focus());
        return;
      }
      if (Y) {
        Lg();
        return;
      }
      V.zen && f_(!1);
    }
  }),
  document.addEventListener(`visibilitychange`, () => {
    document.hidden && rh && (clearTimeout(Oh), (Wh.size || [...Object.values(Th)].some((e) => e.size) || Dh) && zh());
  }),
  addEventListener(`beforeunload`, (e) => {
    rh && (Kh(), ([...Object.values(Th)].some((e) => e.size) || Dh || kh) && (zh(), e.preventDefault(), (e.returnValue = ``)));
  }),
  L(`#page`).addEventListener(`click`, (e) => {
    let t = e.target.closest(`[data-kind]`);
    t && (t.dataset.kind === `import` ? L(`#f-import`).click() : ((z = Sh(t.dataset.kind)), Bv()));
  }));
function Rv() {
  ((L(`#binder`).innerHTML = ``),
    (L(`#panel`).innerHTML = ``),
    (L(`#status`).innerHTML = ``),
    L(`#page`).classList.remove(`spw`),
    (L(`#page`).innerHTML =
      `<div class="start"><h2>what are you writing?</h2><p>a cormac file is one project. you can change its kind later, and keep texts, screenplays and notes in the same file.</p><div class="kinds"><button type="button" data-kind="article"><b>an article</b><span>one text, divided by its headings into sections you can move.</span></button><button type="button" data-kind="book"><b>a book</b><span>chapters and sections in the binder, to reorder by dragging.</span></button><button type="button" data-kind="screenplay"><b>a screenplay</b><span>scene headings, action, characters and dialogue as in final draft, with beats.</span></button><button type="button" data-kind="notes"><b>notes</b><span>notes and research, to sort and turn into a text later.</span></button></div><p style="margin-top:24px"><button type="button" class="btn" data-kind="import">import a file…</button> word (.docx), rtf, markdown, text, fountain or final draft.</p></div>`));
}
function zv(e) {
  return (
    [`sheets`, `comments`, `research`, `beats`].forEach((t) => {
      Array.isArray(e[t]) || (e[t] = []);
    }),
    Array.isArray(e.acts) || (e.acts = [`act one`, `act two`, `act three`]),
    ah[e.kind] || (e.kind = `article`),
    e.sheets.forEach((e) => {
      ((e.kind ||= `sheet`), e.kind === `sheet` && !e.doc && (e.doc = bc(e.type)), e.kind === `sheet` && !e.type && (e.type = `text`));
    }),
    e
  );
}
function Bv() {
  zv(z);
  let e = !rh;
  ((rh = !0), e && (W(`m`), z.sheets.forEach((e) => W(`s`, e.id))), Vv());
}
function Vv() {
  let e = eh.get(`sel.` + I, null);
  if (!((e) => e === `all` || (e && H(e) && !H(e).trash))(e)) {
    let t = fh()[0] || z.sheets.find((e) => !e.trash && e.kind === `sheet`);
    e = t ? t.id : `all`;
  }
  V.sel = e;
  let t = !!(nh && th && nh !== th);
  ((V.suggest = eh.get(`suggest.` + I, t)),
    L(`#b-suggest`).setAttribute(`aria-pressed`, String(V.suggest)),
    Qh(),
    q(),
    cv(`write`),
    X(!0),
    qg(),
    V.suggest &&
      t &&
      eh.get(`suggest.` + I, null) == null &&
      J(`this file is ` + nh + `’s: what you write here is marked as a suggestion. press suggest to write directly.`, 7e3),
    (Bh.on ||= setInterval(Bh, 2e4)),
    setTimeout(() => {
      K && K.focus();
    }, 80));
}
async function Hv() {
  Qh();
  let { data: e } = await F.auth.getSession();
  if (!e || !e.session) {
    location.href = `/`;
    return;
  }
  let t = String(e.session.user.email || ``).toLowerCase(),
    [n, r, i] = await Promise.all([
      F.from(`members`).select(`email,person`),
      F.from(`boards`).select(`id,data`).eq(`id`, I).maybeSingle(),
      F.from(`xn_content`).select(`id,data,updated_at`).eq(`id`, I).maybeSingle(),
    ]);
  r.data
    ? ((th = ((n.data || []).find((e) => String(e.email).toLowerCase() === t) || {}).person || t.split(`@`)[0]),
      (B = r.data.data || {}),
      (nh = B.owner || ``),
      (ih = !0),
      (L(`#b-name`).value = B.name || ``),
      (document.title = (B.name || `cormac`) + ` · cormac`),
      i.data && i.data.data && i.data.data.mode === `cormac`
        ? ((z = zv(i.data.data)), (Ah = i.data.updated_at), (rh = !0), Vv())
        : i.data && i.data.data && i.data.data.mode
          ? (L(`#page`).innerHTML =
              `<p class="hint" style="font-size:14px">this file belongs to another tool. <a href="/#tools" style="color:var(--blue)">back to tools</a></p>`)
          : Rv())
    : (L(`#page`).innerHTML =
        `<p class="hint" style="font-size:14px">this file does not exist, or it is not shared with you. <a href="/#tools" style="color:var(--blue)">back to tools</a></p>`);
}
(Hv(),
  s({
    sb: F,
    id: I,
    name: () => (ih ? B.name || `` : null),
    setName: (e) => {
      ((B.name = e), (L(`#b-name`).value = e), (document.title = e + ` · cormac`));
    },
    beforeLeave: async (e) => {
      e ? (rh = !1) : (clearTimeout(Oh), await zh());
    },
  }));
