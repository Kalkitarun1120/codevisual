const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/js/lang/python.js", "assets/js/app.js", "assets/styles/app.css", "assets/js/lang/html.js", "assets/js/lang/css.js", "assets/js/lang/javascript.js"]))) => i.map(i => d[i]);
import {
    D as e,
    E as t,
    T as n,
    _ as r,
    a as i,
    c as a,
    d as o,
    f as s,
    g as c,
    h as l,
    i as u,
    l as d,
    n as f,
    o as p,
    p as m,
    r as h,
    t as g,
    u as _,
    w as v,
    y
} from "./app.js";
var b = e(v(), 1),
    ee = [],
    te = []; {
    let e = `lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,1n,9,16,o,,x,1i,3,,i,,7,a,2,t,3,1k,,,7,2,2,2,3,9,,a,2,q,,2,3,1k,,,5,4,2,2,3,3,,u,2,3,,b,3,1k,,,8,,3,,3,k,2,m,6,,3,1k,,,7,2,2,2,3,7,3,a,2,u,,1n,5,3,3,,4,9,,14,5,1j,,,7,,3,,4,7,2,b,2,t,3,1k,,,7,,3,,4,7,2,b,2,f,,c,4,1j,2,,7,,3,,4,9,,a,2,t,3,1y,,4,6,,,,8,i,2,1p,,,8,c,8,2q,,,a,b,7,21,2,r,,,,,,4,2,1d,k,,2,5,b,,10,9,,2u,b,,6,n,4,4,3,g,4,d,,,3,6,,f,,jj,3,qa,4,s,3,t,2,u,2,1s,w,9,,19,3,,,39,2,y,,3a,c,4,c,63,5,1l,a,,,,,2,o,2,,1c,1a,2,c,k,5,1b,h,12,9,c,3,u,d,1k,e,1c,k,48,3,,l,4,,6,,2,3,5i,1s,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,n,5,4,,2b,2,1e,i,q,i,d,,12,8,p,d,18,4,1b,e,10,,1v,e,c,,8,2,1a,,1f,,,3,2,2,5,2,,,15,5,5,2,6k,8,,2,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,1t,5,8t,2,25,6,1y,b,1d,4,3e,3,1h,f,15,,2,2,a,4,19,b,7,,1p,3,10,e,g,2,18,,c,3,1c,e,8,4,,2,2k,c,6,,2,,4d,c,l,4,1j,2,,7,2,2,2,3,9,,a,2,2,7,3,5,1v,9,,,2,,,4,,5,,,e,2,2a,i,n,,29,k,6j,7,2,9,r,2,2a,h,2y,d,2t,3,2,a,74,f,6t,6,,2,2,4,,,,2,3x,7,2,7,3,,s,a,14,7,,4,8,,9,b,1a,g,5i,8,5j,8,,8,2a,m,,e,3e,6,3,,,2,,7,,,1u,5,,2,,5,9n,4,9,2,,,1c,7,3,5,n,,44l,,6,f,8ug,i,1xc,5,1n,7,t4,,,1j,7,4,29,,b,2,f57,2,3mp,1a,2,n,f2,5,3,6,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,2s,,4g,7,af,,1p,4,e4,4,72,2,6r,,2,,7,2,5,,d6,7,31,7,240,5`.split(`,`).map(e => e ? parseInt(e, 36) : 1);
    for (let t = 0, n = 0; t < e.length; t++)(t % 2 ? te : ee).push(n += e[t])
}

function ne(e) {
    if (e < 768) return !1;
    for (let t = 0, n = ee.length;;) {
        let r = t + n >> 1;
        if (e < ee[r]) n = r;
        else if (e >= te[r]) t = r + 1;
        else return !0;
        if (t == n) return !1
    }
}

function re(e) {
    return e >= 127462 && e <= 127487
}
var ie = 8205;

function ae(e, t, n = !0, r = !0) {
    return (n ? oe : se)(e, t, r)
}

function oe(e, t, n) {
    if (t == e.length) return t;
    t && le(e.charCodeAt(t)) && ue(e.charCodeAt(t - 1)) && t--;
    let r = ce(e, t);
    for (t += de(r); t < e.length;) {
        let i = ce(e, t);
        if (r == ie || i == ie || n && ne(i)) t += de(i), r = i;
        else if (re(i)) {
            let n = 0,
                r = t - 2;
            for (; r >= 0 && re(ce(e, r));) n++, r -= 2;
            if (n % 2 == 0) break;
            t += 2
        } else break
    }
    return t
}

function se(e, t, n) {
    for (; t > 1;) {
        let r = oe(e, t - 2, n);
        if (r < t) return r;
        t--
    }
    return 0
}

function ce(e, t) {
    let n = e.charCodeAt(t);
    if (!ue(n) || t + 1 == e.length) return n;
    let r = e.charCodeAt(t + 1);
    return le(r) ? (n - 55296 << 10) + (r - 56320) + 65536 : n
}

function le(e) {
    return e >= 56320 && e < 57344
}

function ue(e) {
    return e >= 55296 && e < 56320
}

function de(e) {
    return e < 65536 ? 1 : 2
}
var x = class e {
        lineAt(e) {
            if (e < 0 || e > this.length) throw RangeError(`Invalid position ${e} in document of length ${this.length}`);
            return this.lineInner(e, !1, 1, 0)
        }
        line(e) {
            if (e < 1 || e > this.lines) throw RangeError(`Invalid line number ${e} in ${this.lines}-line document`);
            return this.lineInner(e, !0, 1, 0)
        }
        replace(e, t, n) {
            [e, t] = xe(this, e, t);
            let r = [];
            return this.decompose(0, e, r, 2), n.length && n.decompose(0, n.length, r, 3), this.decompose(t, this.length, r, 1), pe.from(r, this.length - (t - e) + n.length)
        }
        append(e) {
            return this.replace(this.length, this.length, e)
        }
        slice(e, t = this.length) {
            [e, t] = xe(this, e, t);
            let n = [];
            return this.decompose(e, t, n, 0), pe.from(n, t - e)
        }
        eq(e) {
            if (e == this) return !0;
            if (e.length != this.length || e.lines != this.lines) return !1;
            let t = this.scanIdentical(e, 1),
                n = this.length - this.scanIdentical(e, -1),
                r = new _e(this),
                i = new _e(e);
            for (let e = t, a = t;;) {
                if (r.next(e), i.next(e), e = 0, r.lineBreak != i.lineBreak || r.done != i.done || r.value != i.value) return !1;
                if (a += r.value.length, r.done || a >= n) return !0
            }
        }
        iter(e = 1) {
            return new _e(this, e)
        }
        iterRange(e, t = this.length) {
            return new ve(this, e, t)
        }
        iterLines(e, t) {
            let n;
            if (e == null) n = this.iter();
            else {
                t ??= this.lines + 1;
                let r = this.line(e).from;
                n = this.iterRange(r, Math.max(r, t == this.lines + 1 ? this.length : t <= 1 ? 0 : this.line(t - 1).to))
            }
            return new ye(n)
        }
        toString() {
            return this.sliceString(0)
        }
        toJSON() {
            let e = [];
            return this.flatten(e), e
        }
        constructor() {}
        static of (t) {
            if (t.length == 0) throw RangeError(`A document must have at least one line`);
            return t.length == 1 && !t[0] ? e.empty : t.length <= 32 ? new fe(t) : pe.from(fe.split(t, []))
        }
    },
    fe = class e extends x {
        constructor(e, t = me(e)) {
            super(), this.text = e, this.length = t
        }
        get lines() {
            return this.text.length
        }
        get children() {
            return null
        }
        lineInner(e, t, n, r) {
            for (let i = 0;; i++) {
                let a = this.text[i],
                    o = r + a.length;
                if ((t ? n : o) >= e) return new be(r, o, n, a);
                r = o + 1, n++
            }
        }
        decompose(t, n, r, i) {
            let a = t <= 0 && n >= this.length ? this : new e(ge(this.text, t, n), Math.min(n, this.length) - Math.max(0, t));
            if (i & 1) {
                let t = r.pop(),
                    n = he(a.text, t.text.slice(), 0, a.length);
                if (n.length <= 32) r.push(new e(n, t.length + a.length));
                else {
                    let t = n.length >> 1;
                    r.push(new e(n.slice(0, t)), new e(n.slice(t)))
                }
            } else r.push(a)
        }
        replace(t, n, r) {
            if (!(r instanceof e)) return super.replace(t, n, r);
            [t, n] = xe(this, t, n);
            let i = he(this.text, he(r.text, ge(this.text, 0, t)), n),
                a = this.length + r.length - (n - t);
            return i.length <= 32 ? new e(i, a) : pe.from(e.split(i, []), a)
        }
        sliceString(e, t = this.length, n = `
`) {
            [e, t] = xe(this, e, t);
            let r = ``;
            for (let i = 0, a = 0; i <= t && a < this.text.length; a++) {
                let o = this.text[a],
                    s = i + o.length;
                i > e && a && (r += n), e < s && t > i && (r += o.slice(Math.max(0, e - i), t - i)), i = s + 1
            }
            return r
        }
        flatten(e) {
            for (let t of this.text) e.push(t)
        }
        scanIdentical() {
            return 0
        }
        static split(t, n) {
            let r = [],
                i = -1;
            for (let a of t) r.push(a), i += a.length + 1, r.length == 32 && (n.push(new e(r, i)), r = [], i = -1);
            return i > -1 && n.push(new e(r, i)), n
        }
    },
    pe = class e extends x {
        constructor(e, t) {
            super(), this.children = e, this.length = t, this.lines = 0;
            for (let t of e) this.lines += t.lines
        }
        lineInner(e, t, n, r) {
            for (let i = 0;; i++) {
                let a = this.children[i],
                    o = r + a.length,
                    s = n + a.lines - 1;
                if ((t ? s : o) >= e) return a.lineInner(e, t, n, r);
                r = o + 1, n = s + 1
            }
        }
        decompose(e, t, n, r) {
            for (let i = 0, a = 0; a <= t && i < this.children.length; i++) {
                let o = this.children[i],
                    s = a + o.length;
                if (e <= s && t >= a) {
                    let i = r & (a <= e | (s >= t ? 2 : 0));
                    a >= e && s <= t && !i ? n.push(o) : o.decompose(e - a, t - a, n, i)
                }
                a = s + 1
            }
        }
        replace(t, n, r) {
            if ([t, n] = xe(this, t, n), r.lines < this.lines)
                for (let i = 0, a = 0; i < this.children.length; i++) {
                    let o = this.children[i],
                        s = a + o.length;
                    if (t >= a && n <= s) {
                        let c = o.replace(t - a, n - a, r),
                            l = this.lines - o.lines + c.lines;
                        if (c.lines < l >> 4 && c.lines > l >> 6) {
                            let a = this.children.slice();
                            return a[i] = c, new e(a, this.length - (n - t) + r.length)
                        }
                        return super.replace(a, s, c)
                    }
                    a = s + 1
                }
            return super.replace(t, n, r)
        }
        sliceString(e, t = this.length, n = `
`) {
            [e, t] = xe(this, e, t);
            let r = ``;
            for (let i = 0, a = 0; i < this.children.length && a <= t; i++) {
                let o = this.children[i],
                    s = a + o.length;
                a > e && i && (r += n), e < s && t > a && (r += o.sliceString(e - a, t - a, n)), a = s + 1
            }
            return r
        }
        flatten(e) {
            for (let t of this.children) t.flatten(e)
        }
        scanIdentical(t, n) {
            if (!(t instanceof e)) return 0;
            let r = 0,
                [i, a, o, s] = n > 0 ? [0, 0, this.children.length, t.children.length] : [this.children.length - 1, t.children.length - 1, -1, -1];
            for (;; i += n, a += n) {
                if (i == o || a == s) return r;
                let e = this.children[i],
                    c = t.children[a];
                if (e != c) return r + e.scanIdentical(c, n);
                r += e.length + 1
            }
        }
        static from(t, n = t.reduce((e, t) => e + t.length + 1, -1)) {
            let r = 0;
            for (let e of t) r += e.lines;
            if (r < 32) {
                let e = [];
                for (let n of t) n.flatten(e);
                return new fe(e, n)
            }
            let i = Math.max(32, r >> 5),
                a = i << 1,
                o = i >> 1,
                s = [],
                c = 0,
                l = -1,
                u = [];

            function d(t) {
                let n;
                if (t.lines > a && t instanceof e)
                    for (let e of t.children) d(e);
                else t.lines > o && (c > o || !c) ? (f(), s.push(t)) : t instanceof fe && c && (n = u[u.length - 1]) instanceof fe && t.lines + n.lines <= 32 ? (c += t.lines, l += t.length + 1, u[u.length - 1] = new fe(n.text.concat(t.text), n.length + 1 + t.length)) : (c + t.lines > i && f(), c += t.lines, l += t.length + 1, u.push(t))
            }

            function f() {
                c != 0 && (s.push(u.length == 1 ? u[0] : e.from(u, l)), l = -1, c = u.length = 0)
            }
            for (let e of t) d(e);
            return f(), s.length == 1 ? s[0] : new e(s, n)
        }
    };
x.empty = new fe([``], 0);

function me(e) {
    let t = -1;
    for (let n of e) t += n.length + 1;
    return t
}

function he(e, t, n = 0, r = 1e9) {
    for (let i = 0, a = 0, o = !0; a < e.length && i <= r; a++) {
        let s = e[a],
            c = i + s.length;
        c >= n && (c > r && (s = s.slice(0, r - i)), i < n && (s = s.slice(n - i)), o ? (t[t.length - 1] += s, o = !1) : t.push(s)), i = c + 1
    }
    return t
}

function ge(e, t, n) {
    return he(e, [``], t, n)
}
var _e = class {
        constructor(e, t = 1) {
            this.dir = t, this.done = !1, this.lineBreak = !1, this.value = ``, this.nodes = [e], this.offsets = [t > 0 ? 1 : (e instanceof fe ? e.text.length : e.children.length) << 1]
        }
        nextInner(e, t) {
            for (this.done = this.lineBreak = !1;;) {
                let n = this.nodes.length - 1,
                    r = this.nodes[n],
                    i = this.offsets[n],
                    a = i >> 1,
                    o = r instanceof fe ? r.text.length : r.children.length;
                if (a == (t > 0 ? o : 0)) {
                    if (n == 0) return this.done = !0, this.value = ``, this;
                    t > 0 && this.offsets[n - 1]++, this.nodes.pop(), this.offsets.pop()
                } else if ((i & 1) == (t > 0 ? 0 : 1)) {
                    if (this.offsets[n] += t, e == 0) return this.lineBreak = !0, this.value = `
`, this;
                    e--
                } else if (r instanceof fe) {
                    let i = r.text[a + (t < 0 ? -1 : 0)];
                    if (this.offsets[n] += t, i.length > Math.max(0, e)) return this.value = e == 0 ? i : t > 0 ? i.slice(e) : i.slice(0, i.length - e), this;
                    e -= i.length
                } else {
                    let i = r.children[a + (t < 0 ? -1 : 0)];
                    e > i.length ? (e -= i.length, this.offsets[n] += t) : (t < 0 && this.offsets[n]--, this.nodes.push(i), this.offsets.push(t > 0 ? 1 : (i instanceof fe ? i.text.length : i.children.length) << 1))
                }
            }
        }
        next(e = 0) {
            return e < 0 && (this.nextInner(-e, -this.dir), e = this.value.length), this.nextInner(e, this.dir)
        }
    },
    ve = class {
        constructor(e, t, n) {
            this.value = ``, this.done = !1, this.cursor = new _e(e, t > n ? -1 : 1), this.pos = t > n ? e.length : 0, this.from = Math.min(t, n), this.to = Math.max(t, n)
        }
        nextInner(e, t) {
            if (t < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = ``, this.done = !0, this;
            e += Math.max(0, t < 0 ? this.pos - this.to : this.from - this.pos);
            let n = t < 0 ? this.pos - this.from : this.to - this.pos;
            e > n && (e = n), n -= e;
            let {
                value: r
            } = this.cursor.next(e);
            return this.pos += (r.length + e) * t, this.value = r.length <= n ? r : t < 0 ? r.slice(r.length - n) : r.slice(0, n), this.done = !this.value, this
        }
        next(e = 0) {
            return e < 0 ? e = Math.max(e, this.from - this.pos) : e > 0 && (e = Math.min(e, this.to - this.pos)), this.nextInner(e, this.cursor.dir)
        }
        get lineBreak() {
            return this.cursor.lineBreak && this.value != ``
        }
    },
    ye = class {
        constructor(e) {
            this.inner = e, this.afterBreak = !0, this.value = ``, this.done = !1
        }
        next(e = 0) {
            let {
                done: t,
                lineBreak: n,
                value: r
            } = this.inner.next(e);
            return t && this.afterBreak ? (this.value = ``, this.afterBreak = !1) : t ? (this.done = !0, this.value = ``) : n ? this.afterBreak ? this.value = `` : (this.afterBreak = !0, this.next()) : (this.value = r, this.afterBreak = !1), this
        }
        get lineBreak() {
            return !1
        }
    };
typeof Symbol < `u` && (x.prototype[Symbol.iterator] = function() {
    return this.iter()
}, _e.prototype[Symbol.iterator] = ve.prototype[Symbol.iterator] = ye.prototype[Symbol.iterator] = function() {
    return this
});
var be = class {
    constructor(e, t, n, r) {
        this.from = e, this.to = t, this.number = n, this.text = r
    }
    get length() {
        return this.to - this.from
    }
};

function xe(e, t, n) {
    return t = Math.max(0, Math.min(e.length, t)), [t, Math.max(t, Math.min(e.length, n))]
}

function S(e, t, n = !0, r = !0) {
    return ae(e, t, n, r)
}

function C(e, t) {
    let n = e.charCodeAt(t);
    if (!(n >= 55296 && n < 56320) || t + 1 == e.length) return n;
    let r = e.charCodeAt(t + 1);
    return r >= 56320 && r < 57344 ? (n - 55296 << 10) + (r - 56320) + 65536 : n
}

function Se(e) {
    return e <= 65535 ? String.fromCharCode(e) : (e -= 65536, String.fromCharCode((e >> 10) + 55296, (e & 1023) + 56320))
}

function Ce(e) {
    return e < 65536 ? 1 : 2
}
var we = /\r\n?|\n/,
    w = (function(e) {
        return e[e.Simple = 0] = `Simple`, e[e.TrackDel = 1] = `TrackDel`, e[e.TrackBefore = 2] = `TrackBefore`, e[e.TrackAfter = 3] = `TrackAfter`, e
    })(w ||= {}),
    Te = class e {
        constructor(e) {
            this.sections = e
        }
        get length() {
            let e = 0;
            for (let t = 0; t < this.sections.length; t += 2) e += this.sections[t];
            return e
        }
        get newLength() {
            let e = 0;
            for (let t = 0; t < this.sections.length; t += 2) {
                let n = this.sections[t + 1];
                e += n < 0 ? this.sections[t] : n
            }
            return e
        }
        get empty() {
            return this.sections.length == 0 || this.sections.length == 2 && this.sections[1] < 0
        }
        iterGaps(e) {
            for (let t = 0, n = 0, r = 0; t < this.sections.length;) {
                let i = this.sections[t++],
                    a = this.sections[t++];
                a < 0 ? (e(n, r, i), r += i) : r += a, n += i
            }
        }
        iterChangedRanges(e, t = !1) {
            tt(this, e, t)
        }
        get invertedDesc() {
            let t = [];
            for (let e = 0; e < this.sections.length;) {
                let n = this.sections[e++],
                    r = this.sections[e++];
                r < 0 ? t.push(n, r) : t.push(r, n)
            }
            return new e(t)
        }
        composeDesc(e) {
            return this.empty ? e : e.empty ? this : rt(this, e)
        }
        mapDesc(e, t = !1) {
            return e.empty ? this : nt(this, e, t)
        }
        mapPos(e, t = -1, n = w.Simple) {
            let r = 0,
                i = 0;
            for (let a = 0; a < this.sections.length;) {
                let o = this.sections[a++],
                    s = this.sections[a++],
                    c = r + o;
                if (s < 0) {
                    if (c > e) return i + (e - r);
                    i += o
                } else {
                    if (n != w.Simple && c >= e && (n == w.TrackDel && r < e && c > e || n == w.TrackBefore && r < e || n == w.TrackAfter && c > e)) return null;
                    if (c > e || c == e && t < 0 && !o) return e == r || t < 0 ? i : i + s;
                    i += s
                }
                r = c
            }
            if (e > r) throw RangeError(`Position ${e} is out of range for changeset of length ${r}`);
            return i
        }
        touchesRange(e, t = e) {
            for (let n = 0, r = 0; n < this.sections.length && r <= t;) {
                let i = this.sections[n++],
                    a = this.sections[n++],
                    o = r + i;
                if (a >= 0 && r <= t && o >= e) return r < e && o > t ? `cover` : !0;
                r = o
            }
            return !1
        }
        toString() {
            let e = ``;
            for (let t = 0; t < this.sections.length;) {
                let n = this.sections[t++],
                    r = this.sections[t++];
                e += (e ? ` ` : ``) + n + (r >= 0 ? `:` + r : ``)
            }
            return e
        }
        toJSON() {
            return this.sections
        }
        static fromJSON(t) {
            if (!Array.isArray(t) || t.length % 2 || t.some(e => typeof e != `number`)) throw RangeError(`Invalid JSON representation of ChangeDesc`);
            return new e(t)
        }
        static create(t) {
            return new e(t)
        }
    },
    Ee = class e extends Te {
        constructor(e, t) {
            super(e), this.inserted = t
        }
        apply(e) {
            if (this.length != e.length) throw RangeError(`Applying change set to a document with the wrong length`);
            return tt(this, (t, n, r, i, a) => e = e.replace(r, r + (n - t), a), !1), e
        }
        mapDesc(e, t = !1) {
            return nt(this, e, t, !0)
        }
        invert(t) {
            let n = this.sections.slice(),
                r = [];
            for (let e = 0, i = 0; e < n.length; e += 2) {
                let a = n[e],
                    o = n[e + 1];
                if (o >= 0) {
                    n[e] = o, n[e + 1] = a;
                    let s = e >> 1;
                    for (; r.length < s;) r.push(x.empty);
                    r.push(a ? t.slice(i, i + a) : x.empty)
                }
                i += a
            }
            return new e(n, r)
        }
        compose(e) {
            return this.empty ? e : e.empty ? this : rt(this, e, !0)
        }
        map(e, t = !1) {
            return e.empty ? this : nt(this, e, t, !0)
        }
        iterChanges(e, t = !1) {
            tt(this, e, t)
        }
        get desc() {
            return Te.create(this.sections)
        }
        filter(t) {
            let n = [],
                r = [],
                i = [],
                a = new it(this);
            e: for (let e = 0, o = 0;;) {
                let s = e == t.length ? 1e9 : t[e++];
                for (; o < s || o == s && a.len == 0;) {
                    if (a.done) break e;
                    let e = Math.min(a.len, s - o);
                    T(i, e, -1);
                    let t = a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0;
                    T(n, e, t), t > 0 && et(r, n, a.text), a.forward(e), o += e
                }
                let c = t[e++];
                for (; o < c;) {
                    if (a.done) break e;
                    let e = Math.min(a.len, c - o);
                    T(n, e, -1), T(i, e, a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0), a.forward(e), o += e
                }
            }
            return {
                changes: new e(n, r),
                filtered: Te.create(i)
            }
        }
        toJSON() {
            let e = [];
            for (let t = 0; t < this.sections.length; t += 2) {
                let n = this.sections[t],
                    r = this.sections[t + 1];
                r < 0 ? e.push(n) : r == 0 ? e.push([n]) : e.push([n].concat(this.inserted[t >> 1].toJSON()))
            }
            return e
        }
        static of (t, n, r) {
            let i = [],
                a = [],
                o = 0,
                s = null;

            function c(t = !1) {
                if (!t && !i.length) return;
                o < n && T(i, n - o, -1);
                let r = new e(i, a);
                s = s ? s.compose(r.map(s)) : r, i = [], a = [], o = 0
            }

            function l(t) {
                if (Array.isArray(t))
                    for (let e of t) l(e);
                else if (t instanceof e) {
                    if (t.length != n) throw RangeError(`Mismatched change set length (got ${t.length}, expected ${n})`);
                    c(), s = s ? s.compose(t.map(s)) : t
                } else {
                    let {
                        from: e,
                        to: s = e,
                        insert: l
                    } = t;
                    if (e > s || e < 0 || s > n) throw RangeError(`Invalid change range ${e} to ${s} (in doc of length ${n})`);
                    let u = l ? typeof l == `string` ? x.of(l.split(r || we)) : l : x.empty,
                        d = u.length;
                    if (e == s && d == 0) return;
                    e < o && c(), e > o && T(i, e - o, -1), T(i, s - e, d), et(a, i, u), o = s
                }
            }
            return l(t), c(!s), s
        }
        static empty(t) {
            return new e(t ? [t, -1] : [], [])
        }
        static fromJSON(t) {
            if (!Array.isArray(t)) throw RangeError(`Invalid JSON representation of ChangeSet`);
            let n = [],
                r = [];
            for (let e = 0; e < t.length; e++) {
                let i = t[e];
                if (typeof i == `number`) n.push(i, -1);
                else if (!Array.isArray(i) || typeof i[0] != `number` || i.some((e, t) => t && typeof e != `string`)) throw RangeError(`Invalid JSON representation of ChangeSet`);
                else if (i.length == 1) n.push(i[0], 0);
                else {
                    for (; r.length < e;) r.push(x.empty);
                    r[e] = x.of(i.slice(1)), n.push(i[0], r[e].length)
                }
            }
            return new e(n, r)
        }
        static createSet(t, n) {
            return new e(t, n)
        }
    };

function T(e, t, n, r = !1) {
    if (t == 0 && n <= 0) return;
    let i = e.length - 2;
    i >= 0 && n <= 0 && n == e[i + 1] ? e[i] += t : i >= 0 && t == 0 && e[i] == 0 ? e[i + 1] += n : r ? (e[i] += t, e[i + 1] += n) : e.push(t, n)
}

function et(e, t, n) {
    if (n.length == 0) return;
    let r = t.length - 2 >> 1;
    if (r < e.length) e[e.length - 1] = e[e.length - 1].append(n);
    else {
        for (; e.length < r;) e.push(x.empty);
        e.push(n)
    }
}

function tt(e, t, n) {
    let r = e.inserted;
    for (let i = 0, a = 0, o = 0; o < e.sections.length;) {
        let s = e.sections[o++],
            c = e.sections[o++];
        if (c < 0) i += s, a += s;
        else {
            let l = i,
                u = a,
                d = x.empty;
            for (; l += s, u += c, c && r && (d = d.append(r[o - 2 >> 1])), !(n || o == e.sections.length || e.sections[o + 1] < 0);) s = e.sections[o++], c = e.sections[o++];
            t(i, l, a, u, d), i = l, a = u
        }
    }
}

function nt(e, t, n, r = !1) {
    let i = [],
        a = r ? [] : null,
        o = new it(e),
        s = new it(t);
    for (let e = -1;;)
        if (o.done && s.len || s.done && o.len) throw Error(`Mismatched change set lengths`);
        else if (o.ins == -1 && s.ins == -1) {
        let e = Math.min(o.len, s.len);
        T(i, e, -1), o.forward(e), s.forward(e)
    } else if (s.ins >= 0 && (o.ins < 0 || e == o.i || o.off == 0 && (s.len < o.len || s.len == o.len && !n))) {
        let t = s.len;
        for (T(i, s.ins, -1); t;) {
            let n = Math.min(o.len, t);
            o.ins >= 0 && e < o.i && o.len <= n && (T(i, 0, o.ins), a && et(a, i, o.text), e = o.i), o.forward(n), t -= n
        }
        s.next()
    } else if (o.ins >= 0) {
        let t = 0,
            n = o.len;
        for (; n;)
            if (s.ins == -1) {
                let e = Math.min(n, s.len);
                t += e, n -= e, s.forward(e)
            } else if (s.ins == 0 && s.len < n) n -= s.len, s.next();
        else break;
        T(i, t, e < o.i ? o.ins : 0), a && e < o.i && et(a, i, o.text), e = o.i, o.forward(o.len - n)
    } else if (o.done && s.done) return a ? Ee.createSet(i, a) : Te.create(i);
    else throw Error(`Mismatched change set lengths`)
}

function rt(e, t, n = !1) {
    let r = [],
        i = n ? [] : null,
        a = new it(e),
        o = new it(t);
    for (let e = !1;;)
        if (a.done && o.done) return i ? Ee.createSet(r, i) : Te.create(r);
        else if (a.ins == 0) T(r, a.len, 0, e), a.next();
    else if (o.len == 0 && !o.done) T(r, 0, o.ins, e), i && et(i, r, o.text), o.next();
    else if (a.done || o.done) throw Error(`Mismatched change set lengths`);
    else {
        let t = Math.min(a.len2, o.len),
            n = r.length;
        if (a.ins == -1) {
            let n = o.ins == -1 ? -1 : o.off ? 0 : o.ins;
            T(r, t, n, e), i && n && et(i, r, o.text)
        } else o.ins == -1 ? (T(r, a.off ? 0 : a.len, t, e), i && et(i, r, a.textBit(t))) : (T(r, a.off ? 0 : a.len, o.off ? 0 : o.ins, e), i && !o.off && et(i, r, o.text));
        e = (a.ins > t || o.ins >= 0 && o.len > t) && (e || r.length > n), a.forward2(t), o.forward(t)
    }
}
var it = class {
        constructor(e) {
            this.set = e, this.i = 0, this.next()
        }
        next() {
            let {
                sections: e
            } = this.set;
            this.i < e.length ? (this.len = e[this.i++], this.ins = e[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
        }
        get done() {
            return this.ins == -2
        }
        get len2() {
            return this.ins < 0 ? this.len : this.ins
        }
        get text() {
            let {
                inserted: e
            } = this.set, t = this.i - 2 >> 1;
            return t >= e.length ? x.empty : e[t]
        }
        textBit(e) {
            let {
                inserted: t
            } = this.set, n = this.i - 2 >> 1;
            return n >= t.length && !e ? x.empty : t[n].slice(this.off, e == null ? void 0 : this.off + e)
        }
        forward(e) {
            e == this.len ? this.next() : (this.len -= e, this.off += e)
        }
        forward2(e) {
            this.ins == -1 ? this.forward(e) : e == this.ins ? this.next() : (this.ins -= e, this.off += e)
        }
    },
    at = class e {
        constructor(e, t, n, r) {
            this.from = e, this.to = t, this.flags = n, this.goalColumn = r
        }
        get anchor() {
            return this.flags & 32 ? this.to : this.from
        }
        get head() {
            return this.flags & 32 ? this.from : this.to
        }
        get empty() {
            return this.from == this.to
        }
        get assoc() {
            return this.flags & 8 ? -1 : this.flags & 16 ? 1 : 0
        }
        get undirectional() {
            return (this.flags & 64) > 0
        }
        get bidiLevel() {
            let e = this.flags & 7;
            return e == 7 ? null : e
        }
        map(t, n = -1) {
            let r, i;
            return this.empty ? r = i = t.mapPos(this.from, n) : (r = t.mapPos(this.from, 1), i = t.mapPos(this.to, -1)), r == this.from && i == this.to ? this : new e(r, i, this.flags, this.goalColumn)
        }
        extend(e, t = e, n = 0) {
            if (e <= this.anchor && t >= this.anchor) return E.range(e, t, void 0, void 0, n);
            let r = Math.abs(e - this.anchor) > Math.abs(t - this.anchor) ? e : t;
            return E.range(this.anchor, r, void 0, void 0, n)
        }
        eq(e, t = !1) {
            return this.anchor == e.anchor && this.head == e.head && this.goalColumn == e.goalColumn && (!t || !this.empty || this.assoc == e.assoc)
        }
        toJSON() {
            return {
                anchor: this.anchor,
                head: this.head
            }
        }
        static fromJSON(e) {
            if (!e || typeof e.anchor != `number` || typeof e.head != `number`) throw RangeError(`Invalid JSON representation for SelectionRange`);
            return E.range(e.anchor, e.head)
        }
        static create(t, n, r, i) {
            return new e(t, n, r, i)
        }
    },
    E = class e {
        constructor(e, t) {
            this.ranges = e, this.mainIndex = t
        }
        map(t, n = -1) {
            return t.empty ? this : e.create(this.ranges.map(e => e.map(t, n)), this.mainIndex)
        }
        eq(e, t = !1) {
            if (this.ranges.length != e.ranges.length || this.mainIndex != e.mainIndex) return !1;
            for (let n = 0; n < this.ranges.length; n++)
                if (!this.ranges[n].eq(e.ranges[n], t)) return !1;
            return !0
        }
        get main() {
            return this.ranges[this.mainIndex]
        }
        asSingle() {
            return this.ranges.length == 1 ? this : new e([this.main], 0)
        }
        addRange(t, n = !0) {
            return e.create([t].concat(this.ranges), n ? 0 : this.mainIndex + 1)
        }
        replaceRange(t, n = this.mainIndex) {
            let r = this.ranges.slice();
            return r[n] = t, e.create(r, this.mainIndex)
        }
        toJSON() {
            return {
                ranges: this.ranges.map(e => e.toJSON()),
                main: this.mainIndex
            }
        }
        static fromJSON(t) {
            if (!t || !Array.isArray(t.ranges) || typeof t.main != `number` || t.main >= t.ranges.length) throw RangeError(`Invalid JSON representation for EditorSelection`);
            return new e(t.ranges.map(e => at.fromJSON(e)), t.main)
        }
        static single(t, n = t) {
            return new e([e.range(t, n)], 0)
        }
        static create(t, n = 0) {
            if (t.length == 0) throw RangeError(`A selection needs at least one range`);
            for (let r = 0, i = 0; i < t.length; i++) {
                let a = t[i];
                if (a.empty ? a.from <= r : a.from < r) return e.normalized(t.slice(), n);
                r = a.to
            }
            return new e(t, n)
        }
        static cursor(e, t = 0, n, r) {
            return at.create(e, e, (t == 0 ? 0 : t < 0 ? 8 : 16) | (n == null ? 7 : Math.min(6, n)), r)
        }
        static range(e, t, n, r, i) {
            let a = r == null ? 7 : Math.min(6, r);
            return !i && e != t && (i = t < e ? 1 : -1), i && (a |= i < 0 ? 8 : 16), t < e ? at.create(t, e, a | 32, n) : at.create(e, t, a, n)
        }
        static undirectionalRange(e, t) {
            return at.create(e, t, 64, void 0)
        }
        static normalized(t, n = 0) {
            let r = t[n];
            t.sort((e, t) => e.from - t.from), n = t.indexOf(r);
            for (let r = 1; r < t.length; r++) {
                let i = t[r],
                    a = t[r - 1];
                if (i.empty ? i.from <= a.to : i.from < a.to) {
                    let o = a.from,
                        s = Math.max(i.to, a.to);
                    r <= n && n--, t.splice(--r, 2, i.anchor > i.head ? e.range(s, o) : e.range(o, s))
                }
            }
            return new e(t, n)
        }
    };

function ot(e, t) {
    for (let n of e.ranges)
        if (n.to > t) throw RangeError(`Selection points outside of document`)
}
var st = 0,
    D = class e {
        constructor(e, t, n, r, i) {
            this.combine = e, this.compareInput = t, this.compare = n, this.isStatic = r, this.id = st++, this.default = e([]), this.extensions = typeof i == `function` ? i(this) : i
        }
        get reader() {
            return this
        }
        static define(t = {}) {
            return new e(t.combine || (e => e), t.compareInput || ((e, t) => e === t), t.compare || (t.combine ? (e, t) => e === t : ct), !!t.static, t.enables)
        } of (e) {
            return new lt([], this, 0, e)
        }
        compute(e, t) {
            if (this.isStatic) throw Error(`Can't compute a static facet`);
            return new lt(e, this, 1, t)
        }
        computeN(e, t) {
            if (this.isStatic) throw Error(`Can't compute a static facet`);
            return new lt(e, this, 2, t)
        }
        from(e, t) {
            return t ||= e => e, this.compute([e], n => t(n.field(e)))
        }
    };

function ct(e, t) {
    return e == t || e.length == t.length && e.every((e, n) => e === t[n])
}
var lt = class {
    constructor(e, t, n, r) {
        this.dependencies = e, this.facet = t, this.type = n, this.value = r, this.id = st++
    }
    dynamicSlot(e) {
        let t = this.value,
            n = this.facet.compareInput,
            r = this.id,
            i = e[r] >> 1,
            a = this.type == 2,
            o = !1,
            s = !1,
            c = [];
        for (let t of this.dependencies) t == `doc` ? o = !0 : t == `selection` ? s = !0 : (e[t.id] ?? 1) & 1 || c.push(e[t.id]);
        return {
            create(e) {
                return e.values[i] = t(e), 1
            },
            update(e, r) {
                if (o && r.docChanged || s && (r.docChanged || r.selection) || dt(e, c)) {
                    let r = t(e);
                    if (a ? !ut(r, e.values[i], n) : !n(r, e.values[i])) return e.values[i] = r, 1
                }
                return 0
            },
            reconfigure: (e, o) => {
                let s, c = o.config.address[r];
                if (c != null) {
                    let r = wt(o, c);
                    if (this.dependencies.every(t => t instanceof D ? o.facet(t) === e.facet(t) : t instanceof mt ? o.field(t, !1) == e.field(t, !1) : !0) || (a ? ut(s = t(e), r, n) : n(s = t(e), r))) return e.values[i] = r, 0
                } else s = t(e);
                return e.values[i] = s, 1
            }
        }
    }
    get extension() {
        return this
    }
};

function ut(e, t, n) {
    if (e.length != t.length) return !1;
    for (let r = 0; r < e.length; r++)
        if (!n(e[r], t[r])) return !1;
    return !0
}

function dt(e, t) {
    let n = !1;
    for (let r of t) Ct(e, r) & 1 && (n = !0);
    return n
}

function ft(e, t, n) {
    let r = n.map(t => e[t.id]),
        i = n.map(e => e.type),
        a = r.filter(e => !(e & 1)),
        o = e[t.id] >> 1;

    function s(e) {
        let n = [];
        for (let t = 0; t < r.length; t++) {
            let a = wt(e, r[t]);
            if (i[t] == 2)
                for (let e of a) n.push(e);
            else n.push(a)
        }
        return t.combine(n)
    }
    return {
        create(e) {
            for (let t of r) Ct(e, t);
            return e.values[o] = s(e), 1
        },
        update(e, n) {
            if (!dt(e, a)) return 0;
            let r = s(e);
            return t.compare(r, e.values[o]) ? 0 : (e.values[o] = r, 1)
        },
        reconfigure(e, i) {
            let a = dt(e, r),
                c = i.config.facets[t.id],
                l = i.facet(t);
            if (c && !a && ct(n, c)) return e.values[o] = l, 0;
            let u = s(e);
            return t.compare(u, l) ? (e.values[o] = l, 0) : (e.values[o] = u, 1)
        }
    }
}
var pt = D.define({
        static: !0
    }),
    mt = class e {
        constructor(e, t, n, r, i) {
            this.id = e, this.createF = t, this.updateF = n, this.compareF = r, this.spec = i, this.provides = void 0
        }
        static define(t) {
            let n = new e(st++, t.create, t.update, t.compare || ((e, t) => e === t), t);
            return t.provide && (n.provides = t.provide(n)), n
        }
        create(e) {
            return (e.facet(pt).find(e => e.field == this)?.create || this.createF)(e)
        }
        slot(e) {
            let t = e[this.id] >> 1;
            return {
                create: e => (e.values[t] = this.create(e), 1),
                update: (e, n) => {
                    let r = e.values[t],
                        i = this.updateF(r, n);
                    return this.compareF(r, i) ? 0 : (e.values[t] = i, 1)
                },
                reconfigure: (e, n) => {
                    let r = e.facet(pt),
                        i = n.facet(pt),
                        a;
                    return (a = r.find(e => e.field == this)) && a != i.find(e => e.field == this) ? (e.values[t] = a.create(e), 1) : n.config.address[this.id] == null ? (e.values[t] = this.create(e), 1) : (e.values[t] = n.field(this), 0)
                }
            }
        }
        init(e) {
            return [this, pt.of({
                field: this,
                create: e
            })]
        }
        get extension() {
            return this
        }
    },
    ht = {
        lowest: 4,
        low: 3,
        default: 2,
        high: 1,
        highest: 0
    };

function gt(e) {
    return t => new vt(t, e)
}
var _t = {
        highest: gt(ht.highest),
        high: gt(ht.high),
        default: gt(ht.default),
        low: gt(ht.low),
        lowest: gt(ht.lowest)
    },
    vt = class {
        constructor(e, t) {
            this.inner = e, this.prec = t
        }
        get extension() {
            return this
        }
    },
    yt = class e { of (e) {
            return new bt(this, e)
        }
        reconfigure(t) {
            return e.reconfigure.of({
                compartment: this,
                extension: t
            })
        }
        get(e) {
            return e.config.compartments.get(this)
        }
    },
    bt = class {
        constructor(e, t) {
            this.compartment = e, this.inner = t
        }
        get extension() {
            return this
        }
    },
    xt = class e {
        constructor(e, t, n, r, i, a) {
            for (this.base = e, this.compartments = t, this.dynamicSlots = n, this.address = r, this.staticValues = i, this.facets = a, this.statusTemplate = []; this.statusTemplate.length < n.length;) this.statusTemplate.push(0)
        }
        staticFacet(e) {
            let t = this.address[e.id];
            return t == null ? e.default : this.staticValues[t >> 1]
        }
        static resolve(t, n, r) {
            let i = [],
                a = Object.create(null),
                o = new Map;
            for (let e of St(t, n, o)) e instanceof mt ? i.push(e) : (a[e.facet.id] || (a[e.facet.id] = [])).push(e);
            let s = Object.create(null),
                c = [],
                l = [];
            for (let e of i) s[e.id] = l.length << 1, l.push(t => e.slot(t));
            let u = r?.config.facets;
            for (let e in a) {
                let t = a[e],
                    n = t[0].facet,
                    i = u && u[e] || [];
                if (t.every(e => e.type == 0)) {
                    if (s[n.id] = c.length << 1 | 1, ct(i, t)) c.push(r.facet(n));
                    else {
                        let e = n.combine(t.map(e => e.value));
                        c.push(r && n.compare(e, r.facet(n)) ? r.facet(n) : e)
                    }
                } else {
                    for (let e of t) e.type == 0 ? (s[e.id] = c.length << 1 | 1, c.push(e.value)) : (s[e.id] = l.length << 1, l.push(t => e.dynamicSlot(t)));
                    s[n.id] = l.length << 1, l.push(e => ft(e, n, t))
                }
            }
            let d = l.map(e => e(s));
            return new e(t, o, d, s, c, a)
        }
    };

function St(e, t, n) {
    let r = [
            [],
            [],
            [],
            [],
            []
        ],
        i = new Map;

    function a(e, o) {
        let s = i.get(e);
        if (s != null) {
            if (s <= o) return;
            let t = r[s].indexOf(e);
            t > -1 && r[s].splice(t, 1), e instanceof bt && n.delete(e.compartment)
        }
        if (i.set(e, o), Array.isArray(e))
            for (let t of e) a(t, o);
        else if (e instanceof bt) {
            if (n.has(e.compartment)) throw RangeError(`Duplicate use of compartment in extensions`);
            let r = t.get(e.compartment) || e.inner;
            n.set(e.compartment, r), a(r, o)
        } else if (e instanceof vt) a(e.inner, e.prec);
        else if (e instanceof mt) r[o].push(e), e.provides && a(e.provides, o);
        else if (e instanceof lt) r[o].push(e), e.facet.extensions && a(e.facet.extensions, ht.default);
        else {
            let t = e.extension;
            if (!t) throw Error(`Unrecognized extension value in extension set (${e}).`);
            if (t == e) throw Error(`Unrecognized extension value in extension set (${e}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
            a(t, o)
        }
    }
    return a(e, ht.default), r.reduce((e, t) => e.concat(t))
}

function Ct(e, t) {
    if (t & 1) return 2;
    let n = t >> 1,
        r = e.status[n];
    if (r == 4) throw Error(`Cyclic dependency between fields and/or facets`);
    if (r & 2) return r;
    e.status[n] = 4;
    let i = e.computeSlot(e, e.config.dynamicSlots[n]);
    return e.status[n] = 2 | i
}

function wt(e, t) {
    return t & 1 ? e.config.staticValues[t >> 1] : e.values[t >> 1]
}
var Tt = D.define(),
    Et = D.define({
        combine: e => e.some(e => e),
        static: !0
    }),
    en = D.define({
        combine: e => e.length ? e[0] : void 0,
        static: !0
    }),
    tn = D.define(),
    nn = D.define(),
    rn = D.define(),
    an = D.define({
        combine: e => e.length ? e[0] : !1
    }),
    on = class {
        constructor(e, t) {
            this.type = e, this.value = t
        }
        static define() {
            return new sn
        }
    },
    sn = class { of (e) {
            return new on(this, e)
        }
    },
    cn = class {
        constructor(e) {
            this.map = e
        } of (e) {
            return new O(this, e)
        }
    },
    O = class e {
        constructor(e, t) {
            this.type = e, this.value = t
        }
        map(t) {
            let n = this.type.map(this.value, t);
            return n === void 0 ? void 0 : n == this.value ? this : new e(this.type, n)
        }
        is(e) {
            return this.type == e
        }
        static define(e = {}) {
            return new cn(e.map || (e => e))
        }
        static mapEffects(e, t) {
            if (!e.length) return e;
            let n = [];
            for (let r of e) {
                let e = r.map(t);
                e && n.push(e)
            }
            return n
        }
    };
O.reconfigure = O.define(), O.appendConfig = O.define();
var k = class e {
    constructor(t, n, r, i, a, o) {
        this.startState = t, this.changes = n, this.selection = r, this.effects = i, this.annotations = a, this.scrollIntoView = o, this._doc = null, this._state = null, r && ot(r, n.newLength), a.some(t => t.type == e.time) || (this.annotations = a.concat(e.time.of(Date.now())))
    }
    static create(t, n, r, i, a, o) {
        return new e(t, n, r, i, a, o)
    }
    get newDoc() {
        return this._doc ||= this.changes.apply(this.startState.doc)
    }
    get newSelection() {
        return this.selection || this.startState.selection.map(this.changes)
    }
    get state() {
        return this._state || this.startState.applyTransaction(this), this._state
    }
    annotation(e) {
        for (let t of this.annotations)
            if (t.type == e) return t.value
    }
    get docChanged() {
        return !this.changes.empty
    }
    get reconfigured() {
        return this.startState.config != this.state.config
    }
    isUserEvent(t) {
        let n = this.annotation(e.userEvent);
        return !!(n && (n == t || n.length > t.length && n.slice(0, t.length) == t && n[t.length] == `.`))
    }
};
k.time = on.define(), k.userEvent = on.define(), k.addToHistory = on.define(), k.remote = on.define();

function ln(e, t) {
    let n = [];
    for (let r = 0, i = 0;;) {
        let a, o;
        if (r < e.length && (i == t.length || t[i] >= e[r])) a = e[r++], o = e[r++];
        else if (i < t.length) a = t[i++], o = t[i++];
        else return n;
        !n.length || n[n.length - 1] < a ? n.push(a, o) : n[n.length - 1] < o && (n[n.length - 1] = o)
    }
}

function un(e, t, n) {
    let r, i, a;
    return n ? (r = t.changes, i = Ee.empty(t.changes.length), a = e.changes.compose(t.changes)) : (r = t.changes.map(e.changes), i = e.changes.mapDesc(t.changes, !0), a = e.changes.compose(r)), {
        changes: a,
        selection: t.selection ? t.selection.map(i) : e.selection?.map(r),
        effects: O.mapEffects(e.effects, r).concat(O.mapEffects(t.effects, i)),
        annotations: e.annotations.length ? e.annotations.concat(t.annotations) : t.annotations,
        scrollIntoView: e.scrollIntoView || t.scrollIntoView
    }
}

function dn(e, t, n) {
    let r = t.selection,
        i = gn(t.annotations);
    return t.userEvent && (i = i.concat(k.userEvent.of(t.userEvent))), {
        changes: t.changes instanceof Ee ? t.changes : Ee.of(t.changes || [], n, e.facet(en)),
        selection: r && (r instanceof E ? r : E.single(r.anchor, r.head)),
        effects: gn(t.effects),
        annotations: i,
        scrollIntoView: !!t.scrollIntoView
    }
}

function fn(e, t, n) {
    let r = dn(e, t.length ? t[0] : {}, e.doc.length);
    t.length && t[0].filter === !1 && (n = !1);
    for (let i = 1; i < t.length; i++) {
        t[i].filter === !1 && (n = !1);
        let a = !!t[i].sequential;
        r = un(r, dn(e, t[i], a ? r.changes.newLength : e.doc.length), a)
    }
    let i = k.create(e, r.changes, r.selection, r.effects, r.annotations, r.scrollIntoView);
    return mn(n ? pn(i) : i)
}

function pn(e) {
    let t = e.startState,
        n = !0;
    for (let r of t.facet(tn)) {
        let t = r(e);
        if (t === !1) {
            n = !1;
            break
        }
        Array.isArray(t) && (n = n === !0 ? t : ln(n, t))
    }
    if (n !== !0) {
        let r, i;
        if (n === !1) i = e.changes.invertedDesc, r = Ee.empty(t.doc.length);
        else {
            let t = e.changes.filter(n);
            r = t.changes, i = t.filtered.mapDesc(t.changes).invertedDesc
        }
        e = k.create(t, r, e.selection && e.selection.map(i), O.mapEffects(e.effects, i), e.annotations, e.scrollIntoView)
    }
    let r = t.facet(nn);
    for (let n = r.length - 1; n >= 0; n--) {
        let i = r[n](e);
        e = i instanceof k ? i : Array.isArray(i) && i.length == 1 && i[0] instanceof k ? i[0] : fn(t, gn(i), !1)
    }
    return e
}

function mn(e) {
    let t = e.startState,
        n = t.facet(rn),
        r = e;
    for (let i = n.length - 1; i >= 0; i--) {
        let a = n[i](e);
        a && Object.keys(a).length && (r = un(r, dn(t, a, e.changes.newLength), !0))
    }
    return r == e ? e : k.create(t, e.changes, e.selection, r.effects, r.annotations, r.scrollIntoView)
}
var hn = [];

function gn(e) {
    return e == null ? hn : Array.isArray(e) ? e : [e]
}
var _n = (function(e) {
        return e[e.Word = 0] = `Word`, e[e.Space = 1] = `Space`, e[e.Other = 2] = `Other`, e
    })(_n ||= {}),
    vn = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/,
    yn;
try {
    yn = RegExp(`[\\p{Alphabetic}\\p{Number}_]`, `u`)
} catch {}

function bn(e) {
    if (yn) return yn.test(e);
    for (let t = 0; t < e.length; t++) {
        let n = e[t];
        if (/\w/.test(n) || n > `` && (n.toUpperCase() != n.toLowerCase() || vn.test(n))) return !0
    }
    return !1
}

function xn(e) {
    return t => {
        if (!/\S/.test(t)) return _n.Space;
        if (bn(t)) return _n.Word;
        for (let n = 0; n < e.length; n++)
            if (t.indexOf(e[n]) > -1) return _n.Word;
        return _n.Other
    }
}
var A = class e {
    constructor(e, t, n, r, i, a) {
        this.config = e, this.doc = t, this.selection = n, this.values = r, this.status = e.statusTemplate.slice(), this.computeSlot = i, a && (a._state = this);
        for (let e = 0; e < this.config.dynamicSlots.length; e++) Ct(this, e << 1);
        this.computeSlot = null
    }
    field(e, t = !0) {
        let n = this.config.address[e.id];
        if (n == null) {
            if (t) throw RangeError(`Field is not present in this state`)
        } else return Ct(this, n), wt(this, n)
    }
    update(...e) {
        return fn(this, e, !0)
    }
    applyTransaction(t) {
        let n = this.config,
            {
                base: r,
                compartments: i
            } = n,
            a;
        for (let e of t.effects) e.is(yt.reconfigure) ? (n &&= (i = new Map, n.compartments.forEach((e, t) => i.set(t, e)), null), i.set(e.value.compartment, e.value.extension)) : e.is(O.reconfigure) ? (n = null, r = e.value) : e.is(O.appendConfig) && (n = null, r = gn(r).concat(e.value));
        n ? a = t.startState.values.slice() : (n = xt.resolve(r, i, this), a = new e(n, this.doc, this.selection, n.dynamicSlots.map(() => null), (e, t) => t.reconfigure(e, this), null).values);
        let o = t.startState.facet(Et) ? t.newSelection : t.newSelection.asSingle();
        new e(n, t.newDoc, o, a, (e, n) => n.update(e, t), t)
    }
    replaceSelection(e) {
        return typeof e == `string` && (e = this.toText(e)), this.changeByRange(t => ({
            changes: {
                from: t.from,
                to: t.to,
                insert: e
            },
            range: E.cursor(t.from + e.length, -1)
        }))
    }
    changeByRange(e) {
        let t = this.selection,
            n = e(t.ranges[0]),
            r = this.changes(n.changes),
            i = [n.range],
            a = gn(n.effects);
        for (let n = 1; n < t.ranges.length; n++) {
            let o = e(t.ranges[n]),
                s = this.changes(o.changes),
                c = s.map(r);
            for (let e = 0; e < n; e++) i[e] = i[e].map(c);
            let l = r.mapDesc(s, !0);
            i.push(o.range.map(l)), r = r.compose(c), a = O.mapEffects(a, c).concat(O.mapEffects(gn(o.effects), l))
        }
        return {
            changes: r,
            selection: E.create(i, t.mainIndex),
            effects: a
        }
    }
    changes(t = []) {
        return t instanceof Ee ? t : Ee.of(t, this.doc.length, this.facet(e.lineSeparator))
    }
    toText(t) {
        return x.of(t.split(this.facet(e.lineSeparator) || we))
    }
    sliceDoc(e = 0, t = this.doc.length) {
        return this.doc.sliceString(e, t, this.lineBreak)
    }
    facet(e) {
        let t = this.config.address[e.id];
        return t == null ? e.default : (Ct(this, t), wt(this, t))
    }
    toJSON(e) {
        let t = {
            doc: this.sliceDoc(),
            selection: this.selection.toJSON()
        };
        if (e)
            for (let n in e) {
                let r = e[n];
                r instanceof mt && this.config.address[r.id] != null && (t[n] = r.spec.toJSON(this.field(e[n]), this))
            }
        return t
    }
    static fromJSON(t, n = {}, r) {
        if (!t || typeof t.doc != `string`) throw RangeError(`Invalid JSON representation for EditorState`);
        let i = [];
        if (r) {
            for (let e in r)
                if (Object.prototype.hasOwnProperty.call(t, e)) {
                    let n = r[e],
                        a = t[e];
                    i.push(n.init(e => n.spec.fromJSON(a, e)))
                }
        }
        return e.create({
            doc: t.doc,
            selection: E.fromJSON(t.selection),
            extensions: n.extensions ? i.concat([n.extensions]) : i
        })
    }
    static create(t = {}) {
        let n = xt.resolve(t.extensions || [], new Map),
            r = t.doc instanceof x ? t.doc : x.of((t.doc || ``).split(n.staticFacet(e.lineSeparator) || we)),
            i = t.selection ? t.selection instanceof E ? t.selection : E.single(t.selection.anchor, t.selection.head) : E.single(0);
        return ot(i, r.length), n.staticFacet(Et) || (i = i.asSingle()), new e(n, r, i, n.dynamicSlots.map(() => null), (e, t) => t.create(e), null)
    }
    get tabSize() {
        return this.facet(e.tabSize)
    }
    get lineBreak() {
        return this.facet(e.lineSeparator) || `
`
    }
    get readOnly() {
        return this.facet(an)
    }
    phrase(t, ...n) {
        for (let n of this.facet(e.phrases))
            if (Object.prototype.hasOwnProperty.call(n, t)) {
                t = n[t];
                break
            }
        return n.length && (t = t.replace(/\$(\$|\d*)/g, (e, t) => {
            if (t == `$`) return `$`;
            let r = +(t || 1);
            return !r || r > n.length ? e : n[r - 1]
        })), t
    }
    languageDataAt(e, t, n = -1) {
        let r = [];
        for (let i of this.facet(Tt))
            for (let a of i(this, t, n)) Object.prototype.hasOwnProperty.call(a, e) && r.push(a[e]);
        return r
    }
    charCategorizer(e) {
        let t = this.languageDataAt(`wordChars`, e);
        return xn(t.length ? t[0] : ``)
    }
    wordAt(e) {
        let {
            text: t,
            from: n,
            length: r
        } = this.doc.lineAt(e), i = this.charCategorizer(e), a = e - n, o = e - n;
        for (; a > 0;) {
            let e = S(t, a, !1);
            if (i(t.slice(e, a)) != _n.Word) break;
            a = e
        }
        for (; o < r;) {
            let e = S(t, o);
            if (i(t.slice(o, e)) != _n.Word) break;
            o = e
        }
        return a == o ? null : E.range(a + n, o + n)
    }
};
A.allowMultipleSelections = Et, A.tabSize = D.define({
    combine: e => e.length ? e[0] : 4
}), A.lineSeparator = en, A.readOnly = an, A.phrases = D.define({
    compare(e, t) {
        let n = Object.keys(e),
            r = Object.keys(t);
        return n.length == r.length && n.every(n => e[n] == t[n])
    }
}), A.languageData = Tt, A.changeFilter = tn, A.transactionFilter = nn, A.transactionExtender = rn, yt.reconfigure = O.define();

function Sn(e, t, n = {}) {
    let r = {};
    for (let t of e)
        for (let e of Object.keys(t)) {
            let i = t[e],
                a = r[e];
            if (a === void 0) r[e] = i;
            else if (a !== i && i !== void 0) {
                if (Object.hasOwnProperty.call(n, e)) r[e] = n[e](a, i);
                else throw Error(`Config merge conflict for field ` + e)
            }
        }
    for (let e in t) r[e] === void 0 && (r[e] = t[e]);
    return r
}
var Cn = class {
    eq(e) {
        return this == e
    }
    range(e, t = e) {
        return Tn.create(e, t, this)
    }
};
Cn.prototype.startSide = Cn.prototype.endSide = 0, Cn.prototype.point = !1, Cn.prototype.mapMode = w.TrackDel;

function wn(e, t) {
    return e == t || e.constructor == t.constructor && e.eq(t)
}
var Tn = class e {
    constructor(e, t, n) {
        this.from = e, this.to = t, this.value = n
    }
    static create(t, n, r) {
        return new e(t, n, r)
    }
};

function En(e, t) {
    return e.from - t.from || e.value.startSide - t.value.startSide
}
var er = class e {
        constructor(e, t, n, r) {
            this.from = e, this.to = t, this.value = n, this.maxPoint = r
        }
        get length() {
            return tr(this.to)
        }
        findIndex(e, t, n, r = 0) {
            let i = n ? this.to : this.from;
            for (let a = r, o = i.length;;) {
                if (a == o) return a;
                let r = a + o >> 1,
                    s = i[r] - e || (n ? this.value[r].endSide : this.value[r].startSide) - t;
                if (r == a) return s >= 0 ? a : o;
                s >= 0 ? o = r : a = r + 1
            }
        }
        between(e, t, n, r) {
            for (let i = this.findIndex(t, -1e9, !0), a = this.findIndex(n, 1e9, !1, i); i < a; i++)
                if (r(this.from[i] + e, this.to[i] + e, this.value[i]) === !1) return !1
        }
        map(t, n, r, i, a) {
            let o = [],
                s = [],
                c = [],
                l = -1,
                u = -1;
            e: for (let e = 0; e < this.value.length; e++) {
                let d = this.value[e],
                    f = this.from[e] + t,
                    p = this.to[e] + t,
                    m, h;
                if (f == p) {
                    let e = n.mapPos(f, d.startSide, d.mapMode);
                    if (e == null || (m = h = e, d.startSide != d.endSide && (h = n.mapPos(f, d.endSide)) < m)) continue
                } else if (m = n.mapPos(f, d.startSide), h = n.mapPos(p, d.endSide), m > h || m == h && d.startSide > 0 && d.endSide <= 0) continue;
                if (!((h - m || d.endSide - d.startSide) < 0)) {
                    if (l < 0 && (l = m), d.point && (u = Math.max(u, h - m)), (m - r || d.startSide - i) >= 0) o.push(d), s.push(m - l), c.push(h - l), r = h, i = d.endSide;
                    else {
                        if (m == h)
                            for (let e = o.length; e > 0; e--) {
                                if ((m - (c[e - 1] + l) || d.startSide - o[e - 1].endSide) >= 0) {
                                    o.splice(e, 0, d), s.splice(e, 0, m - l), c.splice(e, 0, h - l);
                                    continue e
                                }
                                if ((m - (s[e - 1] + l) || d.endSide - o[e - 1].startSide) > 0) break
                            }
                        a(m, h, d)
                    }
                }
            }
            return {
                mapped: o.length ? new e(s, c, o, u) : null,
                pos: l
            }
        }
    },
    j = class e {
        constructor(e, t, n, r) {
            this.chunkPos = e, this.chunk = t, this.nextLayer = n, this.maxPoint = r
        }
        static create(t, n, r, i) {
            return new e(t, n, r, i)
        }
        get length() {
            let e = this.chunk.length - 1;
            return e < 0 ? 0 : Math.max(this.chunkEnd(e), this.nextLayer.length)
        }
        get size() {
            if (this.isEmpty) return 0;
            let e = this.nextLayer.size;
            for (let t of this.chunk) e += t.value.length;
            return e
        }
        chunkEnd(e) {
            return this.chunkPos[e] + this.chunk[e].length
        }
        update(t) {
            let {
                add: n = [],
                sort: r = !1,
                filterFrom: i = 0,
                filterTo: a = this.length
            } = t, o = t.filter;
            if (n.length == 0 && !o) return this;
            if (r && (n = n.slice().sort(En)), this.isEmpty) return n.length ? e.of(n) : this;
            let s = new ar(this, null, -1).goto(0),
                c = 0,
                l = [],
                u = new rr;
            for (; s.value || c < n.length;)
                if (c < n.length && (s.from - n[c].from || s.startSide - n[c].value.startSide) >= 0) {
                    let e = n[c++];
                    u.addInner(e.from, e.to, e.value, !1) || l.push(e)
                } else s.rangeIndex == 1 && s.chunkIndex < this.chunk.length && (c == n.length || this.chunkEnd(s.chunkIndex) < n[c].from) && (!o || i > this.chunkEnd(s.chunkIndex) || a < this.chunkPos[s.chunkIndex]) && u.addChunk(this.chunkPos[s.chunkIndex], this.chunk[s.chunkIndex]) ? s.nextChunk() : ((!o || i > s.to || a < s.from || o(s.from, s.to, s.value)) && (u.addInner(s.from, s.to, s.value, !1) || l.push(Tn.create(s.from, s.to, s.value))), s.next());
            return u.finishInner(this.nextLayer.isEmpty && !l.length ? e.empty : this.nextLayer.update({
                add: l,
                filter: o,
                filterFrom: i,
                filterTo: a
            }))
        }
        map(t) {
            if (t.empty || this.isEmpty) return this;
            let n = [],
                r = [],
                i = -1,
                a, o = (e, t, n) => {
                    (a ||= new rr).addRange(e, t, n, !1)
                };
            for (let e = 0; e < this.chunk.length; e++) {
                let a = this.chunkPos[e],
                    s = this.chunk[e],
                    c = t.touchesRange(a, a + s.length);
                if (c === !1) i = Math.max(i, s.maxPoint), n.push(s), r.push(t.mapPos(a));
                else if (c === !0) {
                    let [e, c] = n.length ? [tr(r) + tr(n).length, tr(tr(n).value).endSide] : [-1, -1], {
                        mapped: l,
                        pos: u
                    } = s.map(a, t, e, c, o);
                    l && (i = Math.max(i, l.maxPoint), n.push(l), r.push(u))
                }
            }
            let s = this.nextLayer.map(t);
            return a && (s = a.finishInner(s)), n.length == 0 ? s : new e(r, n, s || e.empty, i)
        }
        between(e, t, n) {
            if (!this.isEmpty) {
                for (let r = 0; r < this.chunk.length; r++) {
                    let i = this.chunkPos[r],
                        a = this.chunk[r];
                    if (t >= i && e <= i + a.length && a.between(i, e - i, t - i, n) === !1) return
                }
                this.nextLayer.between(e, t, n)
            }
        }
        iter(e = 0) {
            return or.from([this]).goto(e)
        }
        get isEmpty() {
            return this.nextLayer == this
        }
        static iter(e, t = 0) {
            return or.from(e).goto(t)
        }
        static compare(e, t, n, r, i = -1) {
            let a = e.filter(e => e.maxPoint > 0 || !e.isEmpty && e.maxPoint >= i),
                o = t.filter(e => e.maxPoint > 0 || !e.isEmpty && e.maxPoint >= i),
                s = ir(a, o, n),
                c = new cr(a, s, i),
                l = new cr(o, s, i);
            n.iterGaps((e, t, n) => lr(c, e, l, t, n, r)), n.empty && n.length == 0 && lr(c, 0, l, 0, 0, r)
        }
        static eq(e, t, n = 0, r) {
            r ??= 1e9 - 1;
            let i = e.filter(e => !e.isEmpty && t.indexOf(e) < 0),
                a = t.filter(t => !t.isEmpty && e.indexOf(t) < 0);
            if (i.length != a.length) return !1;
            if (!i.length) return !0;
            let o = ir(i, a),
                s = new cr(i, o, 0).goto(n),
                c = new cr(a, o, 0).goto(n);
            for (;;) {
                if (s.to != c.to || !ur(s.active, c.active) || s.point && (!c.point || !wn(s.point, c.point))) return !1;
                if (s.to > r) return !0;
                s.next(), c.next()
            }
        }
        static spans(e, t, n, r, i = -1) {
            let a = new cr(e, null, i).goto(t),
                o = t,
                s = a.openStart;
            for (;;) {
                let e = Math.min(a.to, n);
                if (a.point) {
                    let n = a.activeForPoint(a.to),
                        i = a.pointFrom < t ? n.length + 1 : a.point.startSide < 0 ? n.length : Math.min(n.length, s);
                    r.point(o, e, a.point, n, i, a.pointRank), s = Math.min(a.openEnd(e), n.length)
                } else e > o && (r.span(o, e, a.active, s), s = a.openEnd(e));
                if (a.to > n) return s + (a.point && a.to > n ? 1 : 0);
                o = a.to, a.next()
            }
        }
        static of (e, t = !1) {
            let n = new rr;
            for (let r of e instanceof Tn ? [e] : t ? nr(e) : e) n.add(r.from, r.to, r.value);
            return n.finish()
        }
        static join(t) {
            if (!t.length) return e.empty;
            let n = tr(t);
            for (let r = t.length - 2; r >= 0; r--)
                for (let i = t[r]; i != e.empty; i = i.nextLayer) n = new e(i.chunkPos, i.chunk, n, Math.max(i.maxPoint, n.maxPoint));
            return n
        }
    };
j.empty = new j([], [], null, -1);

function tr(e) {
    return e[e.length - 1]
}

function nr(e) {
    if (e.length > 1)
        for (let t = e[0], n = 1; n < e.length; n++) {
            let r = e[n];
            if (En(t, r) > 0) return e.slice().sort(En);
            t = r
        }
    return e
}
j.empty.nextLayer = j.empty;
var rr = class e {
    finishChunk(e) {
        this.chunks.push(new er(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, e && (this.from = [], this.to = [], this.value = [])
    }
    constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
    }
    add(e, t, n) {
        this.addRange(e, t, n, !0)
    }
    addRange(t, n, r, i) {
        this.addInner(t, n, r, i) || (this.nextLayer ||= new e).addRange(t, n, r, i)
    }
    addInner(e, t, n, r) {
        let i = e - this.lastTo || n.startSide - this.last.endSide;
        if (r && i <= 0 && (e - this.lastFrom || n.startSide - this.last.startSide) < 0) throw Error("Ranges must be added sorted by `from` position and `startSide`");
        return i < 0 ? !1 : (this.from.length == 250 && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = e), this.from.push(e - this.chunkStart), this.to.push(t - this.chunkStart), this.last = n, this.lastFrom = e, this.lastTo = t, this.value.push(n), n.point && (this.maxPoint = Math.max(this.maxPoint, t - e)), !0)
    }
    addChunk(e, t) {
        if ((e - this.lastTo || t.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, t.maxPoint), this.chunks.push(t), this.chunkPos.push(e);
        let n = t.value.length - 1;
        return this.last = t.value[n], this.lastFrom = t.from[n] + e, this.lastTo = t.to[n] + e, !0
    }
    finish() {
        return this.finishInner(j.empty)
    }
    finishInner(e) {
        if (this.from.length && this.finishChunk(!1), this.chunks.length == 0) return e;
        let t = j.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(e) : e, this.setMaxPoint);
        return this.from = null, t
    }
};

function ir(e, t, n) {
    let r = new Map;
    for (let t of e)
        for (let e = 0; e < t.chunk.length; e++) t.chunk[e].maxPoint <= 0 && r.set(t.chunk[e], t.chunkPos[e]);
    let i = new Set;
    for (let e of t)
        for (let t = 0; t < e.chunk.length; t++) {
            let a = r.get(e.chunk[t]);
            a != null && (n ? n.mapPos(a) : a) == e.chunkPos[t] && !n?.touchesRange(a, a + e.chunk[t].length) && i.add(e.chunk[t])
        }
    return i
}
var ar = class {
        constructor(e, t, n, r = 0) {
            this.layer = e, this.skip = t, this.minPoint = n, this.rank = r
        }
        get startSide() {
            return this.value ? this.value.startSide : 0
        }
        get endSide() {
            return this.value ? this.value.endSide : 0
        }
        goto(e, t = -1e9) {
            return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(e, t, !1), this
        }
        gotoInner(e, t, n) {
            for (; this.chunkIndex < this.layer.chunk.length;) {
                let t = this.layer.chunk[this.chunkIndex];
                if (!(this.skip && this.skip.has(t) || this.layer.chunkEnd(this.chunkIndex) < e || t.maxPoint < this.minPoint)) break;
                this.chunkIndex++, n = !1
            }
            if (this.chunkIndex < this.layer.chunk.length) {
                let r = this.layer.chunk[this.chunkIndex].findIndex(e - this.layer.chunkPos[this.chunkIndex], t, !0);
                (!n || this.rangeIndex < r) && this.setRangeIndex(r)
            }
            this.next()
        }
        forward(e, t) {
            (this.to - e || this.endSide - t) < 0 && this.gotoInner(e, t, !0)
        }
        next() {
            for (;;)
                if (this.chunkIndex == this.layer.chunk.length) {
                    this.from = this.to = 1e9, this.value = null;
                    break
                } else {
                    let e = this.layer.chunkPos[this.chunkIndex],
                        t = this.layer.chunk[this.chunkIndex],
                        n = e + t.from[this.rangeIndex];
                    if (this.from = n, this.to = e + t.to[this.rangeIndex], this.value = t.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
                }
        }
        setRangeIndex(e) {
            if (e == this.layer.chunk[this.chunkIndex].value.length) {
                if (this.chunkIndex++, this.skip)
                    for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
                this.rangeIndex = 0
            } else this.rangeIndex = e
        }
        nextChunk() {
            this.chunkIndex++, this.rangeIndex = 0, this.next()
        }
        compare(e) {
            return this.from - e.from || this.startSide - e.startSide || this.rank - e.rank || this.to - e.to || this.endSide - e.endSide
        }
    },
    or = class e {
        constructor(e) {
            this.heap = e
        }
        static from(t, n = null, r = -1) {
            let i = [];
            for (let e = 0; e < t.length; e++)
                for (let a = t[e]; !a.isEmpty; a = a.nextLayer) a.maxPoint >= r && i.push(new ar(a, n, r, e));
            return i.length == 1 ? i[0] : new e(i)
        }
        get startSide() {
            return this.value ? this.value.startSide : 0
        }
        goto(e, t = -1e9) {
            for (let n of this.heap) n.goto(e, t);
            for (let e = this.heap.length >> 1; e >= 0; e--) sr(this.heap, e);
            return this.next(), this
        }
        forward(e, t) {
            for (let n of this.heap) n.forward(e, t);
            for (let e = this.heap.length >> 1; e >= 0; e--) sr(this.heap, e);
            (this.to - e || this.value.endSide - t) < 0 && this.next()
        }
        next() {
            if (this.heap.length == 0) this.from = this.to = 1e9, this.value = null, this.rank = -1;
            else {
                let e = this.heap[0];
                this.from = e.from, this.to = e.to, this.value = e.value, this.rank = e.rank, e.value && e.next(), sr(this.heap, 0)
            }
        }
    };

function sr(e, t) {
    for (let n = e[t];;) {
        let r = (t << 1) + 1;
        if (r >= e.length) break;
        let i = e[r];
        if (r + 1 < e.length && i.compare(e[r + 1]) >= 0 && (i = e[r + 1], r++), n.compare(i) < 0) break;
        e[r] = n, e[t] = i, t = r
    }
}
var cr = class {
    constructor(e, t, n) {
        this.minPoint = n, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = or.from(e, t, n)
    }
    goto(e, t = -1e9) {
        return this.cursor.goto(e, t), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = e, this.endSide = t, this.openStart = -1, this.next(), this
    }
    forward(e, t) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - e || this.active[this.minActive].endSide - t) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(e, t)
    }
    removeActive(e) {
        dr(this.active, e), dr(this.activeTo, e), dr(this.activeRank, e), this.minActive = pr(this.active, this.activeTo)
    }
    addActive(e) {
        let t = 0,
            {
                value: n,
                to: r,
                rank: i
            } = this.cursor;
        for (; t < this.activeRank.length && (i - this.activeRank[t] || r - this.activeTo[t]) > 0;) t++;
        fr(this.active, t, n), fr(this.activeTo, t, r), fr(this.activeRank, t, i), e && fr(e, t, this.cursor.from), this.minActive = pr(this.active, this.activeTo)
    }
    next() {
        let e = this.to,
            t = this.point;
        this.point = null;
        let n = this.openStart < 0 ? [] : null;
        for (;;) {
            let r = this.minActive;
            if (r > -1 && (this.activeTo[r] - this.cursor.from || this.active[r].endSide - this.cursor.startSide) < 0) {
                if (this.activeTo[r] > e) {
                    this.to = this.activeTo[r], this.endSide = this.active[r].endSide;
                    break
                }
                this.removeActive(r), n && dr(n, r)
            } else if (!this.cursor.value) {
                this.to = this.endSide = 1e9;
                break
            } else if (this.cursor.from > e) {
                this.to = this.cursor.from, this.endSide = this.cursor.startSide;
                break
            } else {
                let e = this.cursor.value;
                if (!e.point) this.addActive(n), this.cursor.next();
                else if (t && this.cursor.to == this.to && this.cursor.from < this.cursor.to) this.cursor.next();
                else {
                    this.point = e, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = e.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                    break
                }
            }
        }
        if (n) {
            this.openStart = 0;
            for (let t = n.length - 1; t >= 0 && n[t] < e; t--) this.openStart++
        }
    }
    activeForPoint(e) {
        if (!this.active.length) return this.active;
        let t = [];
        for (let n = this.active.length - 1; n >= 0 && !(this.activeRank[n] < this.pointRank); n--)(this.activeTo[n] > e || this.activeTo[n] == e && this.active[n].endSide >= this.point.endSide) && t.push(this.active[n]);
        return t.reverse()
    }
    openEnd(e) {
        let t = 0;
        for (let n = this.activeTo.length - 1; n >= 0 && this.activeTo[n] > e; n--) t++;
        return t
    }
};

function lr(e, t, n, r, i, a) {
    e.goto(t), n.goto(r);
    let o = r + i,
        s = r,
        c = r - t,
        l = !!a.boundChange;
    for (let t = !1;;) {
        let r = e.to + c - n.to,
            i = r || e.endSide - n.endSide,
            u = i < 0 ? e.to + c : n.to,
            d = Math.min(u, o);
        if (e.point || n.point ? (e.point && n.point && wn(e.point, n.point) && ur(e.activeForPoint(e.to), n.activeForPoint(n.to)) || a.comparePoint(s, d, e.point, n.point), t = !1) : (t &&= (a.boundChange(s), !1), d > s && !ur(e.active, n.active) && a.compareRange(s, d, e.active, n.active), l && d < o && (r || e.openEnd(u) != n.openEnd(u)) && (t = !0)), u > o) break;
        s = u, i <= 0 && e.next(), i >= 0 && n.next()
    }
}

function ur(e, t) {
    if (e.length != t.length) return !1;
    for (let n = 0; n < e.length; n++)
        if (e[n] != t[n] && !wn(e[n], t[n])) return !1;
    return !0
}

function dr(e, t) {
    for (let n = t, r = e.length - 1; n < r; n++) e[n] = e[n + 1];
    e.pop()
}

function fr(e, t, n) {
    for (let n = e.length - 1; n >= t; n--) e[n + 1] = e[n];
    e[t] = n
}

function pr(e, t) {
    let n = -1,
        r = 1e9;
    for (let i = 0; i < t.length; i++)(t[i] - r || e[i].endSide - e[n].endSide) < 0 && (n = i, r = t[i]);
    return n
}

function mr(e, t, n = e.length) {
    let r = 0;
    for (let i = 0; i < n && i < e.length;) e.charCodeAt(i) == 9 ? (r += t - r % t, i++) : (r++, i = S(e, i));
    return r
}

function hr(e, t, n, r) {
    for (let r = 0, i = 0;;) {
        if (i >= t) return r;
        if (r == e.length) break;
        i += e.charCodeAt(r) == 9 ? n - i % n : 1, r = S(e, r)
    }
    return r === !0 ? -1 : e.length
}
var gr = `ͼ`,
    _r = typeof Symbol > `u` ? `__ͼ` : Symbol.for(gr),
    vr = typeof Symbol > `u` ? `__styleSet` + Math.floor(Math.random() * 1e8) : Symbol(`styleSet`),
    yr = typeof globalThis < `u` ? globalThis : typeof window < `u` ? window : {},
    br = class {
        constructor(e, t) {
            this.rules = [];
            let {
                finish: n
            } = t || {};

            function r(e, t, i, a) {
                let o = [],
                    s = /^@(\w+)\b/.exec(e[0]),
                    c = s && s[1] == `keyframes`;
                if (s && t == null) return i.push(e[0] + `;`);
                for (let n in t) {
                    let a = t[n];
                    if (/&/.test(n)) r(n.split(/,\s*/).map(t => e.map(e => t.replace(/&/, e))).reduce((e, t) => e.concat(t)), a, i);
                    else if (a && typeof a == `object`) {
                        if (!s) throw RangeError(`The value of a property (` + n + `) should be a primitive value.`);
                        r(xr(n), a, o, c)
                    } else a != null && (/^--/.test(n) || (n = n.replace(/_.*/, ``).replace(/[A-Z]/g, e => `-` + e.toLowerCase())), o.push(n + `: ` + a + `;`))
                }(o.length || c) && i.push((n && !s && !a ? e.map(n) : e).join(`, `) + ` {` + o.join(` `) + `}`)
            }
            for (let t in e) r(xr(t), e[t], this.rules)
        }
        getRules() {
            return this.rules.join(`
`)
        }
        static newName() {
            let e = yr[_r] || 1;
            return yr[_r] = e + 1, gr + e.toString(36)
        }
        static mount(e, t, n) {
            let r = e[vr],
                i = n && n.nonce;
            r ? i && r.setNonce(i) : r = new Cr(e, i), r.mount(Array.isArray(t) ? t : [t], e)
        }
    };

function xr(e) {
    if (/^@/.test(e)) return [e];
    let t = [],
        n = 0,
        r = null,
        i = 0,
        a = 0;
    for (let o = 0; o < e.length; o++) {
        let s = e[o];
        s == `\\` ? o++ : s == `"` || s == `'` ? s == r ? r = !1 : r ||= s : (s == `[` || s == `(`) && !r ? n++ : (s == `]` || s == `)`) && !r ? n-- : s == `,` && !n && !r && (t.push(e.slice(a, i)), a = o + 1), /\S/.test(s) ? i = o + 1 : o == a && a++
    }
    return t.push(e.slice(a, i)), t
}
for (var Sr = new Map, Cr = class {
        constructor(e, t) {
            let n = e.ownerDocument || e,
                r = n.defaultView;
            if (!e.head && e.adoptedStyleSheets && r.CSSStyleSheet) {
                let t = Sr.get(n);
                if (t) return e[vr] = t;
                this.sheet = new r.CSSStyleSheet, Sr.set(n, this)
            } else this.styleTag = n.createElement(`style`), t && this.styleTag.setAttribute(`nonce`, t);
            this.modules = [], e[vr] = this
        }
        mount(e, t) {
            let n = this.sheet,
                r = 0,
                i = 0,
                a = !1;
            for (let t = 0; t < e.length; t++) {
                let o = e[t],
                    s = this.modules.indexOf(o);
                if (s < i && s > -1 && (this.modules.splice(s, 1), a = !0, i--, s = -1), s == -1) {
                    if (this.modules.splice(i++, 0, o), a = !0, n)
                        for (let e = 0; e < o.rules.length; e++) n.insertRule(o.rules[e], r++)
                } else {
                    for (; i < s;) r += this.modules[i++].rules.length;
                    r += o.rules.length, i++
                }
            }
            if (n) t.adoptedStyleSheets.indexOf(this.sheet) < 0 && (t.adoptedStyleSheets = [this.sheet, ...t.adoptedStyleSheets]);
            else {
                if (a) {
                    let e = ``;
                    for (let t = 0; t < this.modules.length; t++) e += this.modules[t].getRules() + `
`;
                    this.styleTag.textContent = e
                }
                let e = t.head || t;
                this.styleTag.parentNode != e && e.insertBefore(this.styleTag, e.firstChild)
            }
        }
        setNonce(e) {
            this.styleTag && this.styleTag.getAttribute(`nonce`) != e && this.styleTag.setAttribute(`nonce`, e)
        }
    }, wr = {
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
        222: `'`
    }, Tr = {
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
        222: `"`
    }, Er = typeof navigator < `u` && /Mac/.test(navigator.platform), ei = typeof navigator < `u` && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), M = 0; M < 10; M++) wr[48 + M] = wr[96 + M] = String(M);
for (var M = 1; M <= 24; M++) wr[M + 111] = `F` + M;
for (var M = 65; M <= 90; M++) wr[M] = String.fromCharCode(M + 32), Tr[M] = String.fromCharCode(M);
for (var ti in wr) Tr.hasOwnProperty(ti) || (Tr[ti] = wr[ti]);

function ni(e) {
    var t = !(Er && e.metaKey && e.shiftKey && !e.ctrlKey && !e.altKey || ei && e.shiftKey && e.key && e.key.length == 1 || e.key == `Unidentified`) && e.key || (e.shiftKey ? Tr : wr)[e.keyCode] || e.key || `Unidentified`;
    return t == `Esc` && (t = `Escape`), t == `Del` && (t = `Delete`), t == `Left` && (t = `ArrowLeft`), t == `Up` && (t = `ArrowUp`), t == `Right` && (t = `ArrowRight`), t == `Down` && (t = `ArrowDown`), t
}
var N = typeof navigator < `u` ? navigator : {
        userAgent: ``,
        vendor: ``,
        platform: ``
    },
    ri = typeof document < `u` ? document : {
        documentElement: {
            style: {}
        }
    },
    ii = /Edge\/(\d+)/.exec(N.userAgent),
    ai = /MSIE \d/.test(N.userAgent),
    oi = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(N.userAgent),
    si = !!(ai || oi || ii),
    ci = !si && /gecko\/(\d+)/i.test(N.userAgent),
    li = !si && /Chrome\/(\d+)/.exec(N.userAgent),
    ui = `webkitFontSmoothing` in ri.documentElement.style,
    di = !si && /Apple Computer/.test(N.vendor),
    fi = di && (/Mobile\/\w+/.test(N.userAgent) || N.maxTouchPoints > 2),
    P = {
        mac: fi || /Mac/.test(N.platform),
        windows: /Win/.test(N.platform),
        linux: /Linux|X11/.test(N.platform),
        ie: si,
        ie_version: ai ? ri.documentMode || 6 : oi ? +oi[1] : ii ? +ii[1] : 0,
        gecko: ci,
        gecko_version: ci ? +(/Firefox\/(\d+)/.exec(N.userAgent) || [0, 0])[1] : 0,
        chrome: !!li,
        chrome_version: li ? +li[1] : 0,
        ios: fi,
        android: /Android\b/.test(N.userAgent),
        webkit: ui,
        webkit_version: ui ? +(/\bAppleWebKit\/(\d+)/.exec(N.userAgent) || [0, 0])[1] : 0,
        safari: di,
        safari_version: di ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(N.userAgent) || [0, 0])[1] : 0,
        tabSize: ri.documentElement.style.tabSize == null ? `-moz-tab-size` : `tab-size`
    };

function pi(e, t) {
    for (let n in e) n == `class` && t.class ? t.class += ` ` + e.class : n == `style` && t.style ? t.style += `;` + e.style : t[n] = e[n];
    return t
}
var mi = Object.create(null);

function hi(e, t, n) {
    if (e == t) return !0;
    e ||= mi, t ||= mi;
    let r = Object.keys(e),
        i = Object.keys(t);
    if (+r.length != +i.length) return !1;
    for (let a of r)
        if (a != n && (i.indexOf(a) == -1 || e[a] !== t[a])) return !1;
    return !0
}

function gi(e, t) {
    for (let n = e.attributes.length - 1; n >= 0; n--) {
        let r = e.attributes[n].name;
        t[r] ?? e.removeAttribute(r)
    }
    for (let n in t) {
        let r = t[n];
        n == `style` ? e.style.cssText = r : e.getAttribute(n) != r && e.setAttribute(n, r)
    }
}

function _i(e, t, n) {
    let r = !1;
    if (t)
        for (let i in t) n && i in n || (r = !0, i == `style` ? e.style.cssText = `` : e.removeAttribute(i));
    if (n)
        for (let i in n) t && t[i] == n[i] || (r = !0, i == `style` ? e.style.cssText = n[i] : e.setAttribute(i, n[i]));
    return r
}

function vi(e) {
    let t = Object.create(null);
    for (let n = 0; n < e.attributes.length; n++) {
        let r = e.attributes[n];
        t[r.name] = r.value
    }
    return t
}
var yi = class {
        eq(e) {
            return !1
        }
        updateDOM(e, t, n) {
            return !1
        }
        compare(e) {
            return this == e || this.constructor == e.constructor && this.eq(e)
        }
        get estimatedHeight() {
            return -1
        }
        get lineBreaks() {
            return 0
        }
        ignoreEvent(e) {
            return !0
        }
        coordsAt(e, t, n) {
            return null
        }
        get isHidden() {
            return !1
        }
        get editable() {
            return !1
        }
        destroy(e) {}
    },
    F = (function(e) {
        return e[e.Text = 0] = `Text`, e[e.WidgetBefore = 1] = `WidgetBefore`, e[e.WidgetAfter = 2] = `WidgetAfter`, e[e.WidgetRange = 3] = `WidgetRange`, e
    })(F ||= {}),
    I = class extends Cn {
        constructor(e, t, n, r) {
            super(), this.startSide = e, this.endSide = t, this.widget = n, this.spec = r
        }
        get heightRelevant() {
            return !1
        }
        static mark(e) {
            return new bi(e)
        }
        static widget(e) {
            let t = Math.max(-1e4, Math.min(1e4, e.side || 0)),
                n = !!e.block;
            return t += n && !e.inlineOrder ? t > 0 ? 3e8 : -4e8 : t > 0 ? 1e8 : -1e8, new Si(e, t, t, n, e.widget || null, !1)
        }
        static replace(e) {
            let t = !!e.block,
                n, r;
            if (e.isBlockGap) n = -5e8, r = 4e8;
            else {
                let {
                    start: i,
                    end: a
                } = Ci(e, t);
                n = (i ? t ? -3e8 : -1 : 5e8) - 1, r = (a ? t ? 2e8 : 1 : -6e8) + 1
            }
            return new Si(e, n, r, t, e.widget || null, !0)
        }
        static line(e) {
            return new xi(e)
        }
        static set(e, t = !1) {
            return j.of(e, t)
        }
        hasHeight() {
            return this.widget ? this.widget.estimatedHeight > -1 : !1
        }
    };
I.none = j.empty;
var bi = class e extends I {
    constructor(e) {
        let {
            start: t,
            end: n
        } = Ci(e);
        super(t ? -1 : 5e8, n ? 1 : -6e8, null, e), this.tagName = e.tagName || `span`, this.attrs = e.class && e.attributes ? pi(e.attributes, {
            class: e.class
        }) : e.class ? {
            class: e.class
        } : e.attributes || mi
    }
    eq(t) {
        return this == t || t instanceof e && this.tagName == t.tagName && hi(this.attrs, t.attrs)
    }
    range(e, t = e) {
        if (e >= t) throw RangeError(`Mark decorations may not be empty`);
        return super.range(e, t)
    }
};
bi.prototype.point = !1;
var xi = class e extends I {
    constructor(e) {
        super(-2e8, -2e8, null, e)
    }
    eq(t) {
        return t instanceof e && this.spec.class == t.spec.class && hi(this.spec.attributes, t.spec.attributes)
    }
    range(e, t = e) {
        if (t != e) throw RangeError(`Line decoration ranges must be zero-length`);
        return super.range(e, t)
    }
};
xi.prototype.mapMode = w.TrackBefore, xi.prototype.point = !0;
var Si = class e extends I {
    constructor(e, t, n, r, i, a) {
        super(t, n, i, e), this.block = r, this.isReplace = a, this.mapMode = r ? t <= 0 ? w.TrackBefore : w.TrackAfter : w.TrackDel
    }
    get type() {
        return this.startSide == this.endSide ? this.startSide <= 0 ? F.WidgetBefore : F.WidgetAfter : F.WidgetRange
    }
    get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
    }
    eq(t) {
        return t instanceof e && wi(this.widget, t.widget) && this.block == t.block && this.startSide == t.startSide && this.endSide == t.endSide
    }
    range(e, t = e) {
        if (this.isReplace && (e > t || e == t && this.startSide > 0 && this.endSide <= 0)) throw RangeError(`Invalid range for replacement decoration`);
        if (!this.isReplace && t != e) throw RangeError(`Widget decorations can only have zero-length ranges`);
        return super.range(e, t)
    }
};
Si.prototype.point = !0;

function Ci(e, t = !1) {
    let {
        inclusiveStart: n,
        inclusiveEnd: r
    } = e;
    return n ??= e.inclusive, r ??= e.inclusive, {
        start: n ?? t,
        end: r ?? t
    }
}

function wi(e, t) {
    return e == t || !!(e && t && e.compare(t))
}

function Ti(e, t, n, r = 0) {
    let i = n.length - 1;
    i >= 0 && n[i] + r >= e ? n[i] = Math.max(n[i], t) : n.push(e, t)
}
var Ei = class e extends Cn {
    constructor(e, t, n) {
        super(), this.tagName = e, this.attributes = t, this.rank = n
    }
    eq(t) {
        return t == this || t instanceof e && this.tagName == t.tagName && hi(this.attributes, t.attributes)
    }
    static create(t) {
        return new e(t.tagName, t.attributes || mi, t.rank == null ? 50 : Math.max(0, Math.min(t.rank, 100)))
    }
    static set(e, t = !1) {
        return j.of(e, t)
    }
};
Ei.prototype.startSide = Ei.prototype.endSide = -1;
var L = e => e.nodeType == 1,
    ea = e => e.nodeType == 3;

function ta(e) {
    return (e.nodeType == 11 ? e.getSelection ? e : e.ownerDocument : e).getSelection()
}

function na(e, t) {
    return t ? e == t || e.contains(t.nodeType == 1 ? t : t.parentNode) : !1
}

function ra(e, t) {
    if (!t.anchorNode) return !1;
    try {
        return na(e, t.anchorNode)
    } catch {
        return !1
    }
}

function ia(e) {
    return ea(e) ? Sa(e, 0, e.nodeValue.length).getClientRects() : L(e) ? e.getClientRects() : []
}

function aa(e, t, n, r) {
    return n ? ca(e, t, n, r, -1) || ca(e, t, n, r, 1) : !1
}

function oa(e) {
    for (var t = 0;; t++)
        if (!(e = e.previousSibling)) return t
}

function sa(e) {
    return L(e) && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(e.nodeName)
}

function ca(e, t, n, r, i) {
    for (;;) {
        if (e == n && t == r) return !0;
        if (t == (i < 0 ? 0 : la(e))) {
            if (e.nodeName == `DIV`) return !1;
            let n = e.parentNode;
            if (!n || !L(n)) return !1;
            t = oa(e) + (i < 0 ? 0 : 1), e = n
        } else if (L(e)) {
            if (e = e.childNodes[t + (i < 0 ? -1 : 0)], L(e) && (e.nodeName == `IMG` || e.nodeName == `BR` || e.contentEditable == `false`)) return !1;
            t = i < 0 ? la(e) : 0
        } else return !1
    }
}

function la(e) {
    return ea(e) ? e.nodeValue.length : e.childNodes.length
}

function ua(e, t) {
    let {
        left: n,
        right: r
    } = e;
    if (n == r) return e;
    let i = t ? n : r;
    return {
        left: i,
        right: i,
        top: e.top,
        bottom: e.bottom
    }
}

function da(e, t) {
    let {
        left: n,
        right: r,
        top: i,
        bottom: a
    } = e;
    for (let e of t) e.left != null && (n = Math.max(n, e.left)), e.right != null && (r = Math.min(r, e.right)), e.top != null && (i = Math.max(i, e.top)), e.bottom != null && (a = Math.min(a, e.bottom));
    return {
        left: n,
        right: r,
        top: i,
        bottom: a
    }
}

function fa(e) {
    let t = e.visualViewport;
    return t ? {
        left: 0,
        right: t.width,
        top: 0,
        bottom: t.height
    } : {
        left: 0,
        right: e.innerWidth,
        top: 0,
        bottom: e.innerHeight
    }
}

function pa(e, t) {
    let n = t.width / e.offsetWidth,
        r = t.height / e.offsetHeight;
    return (n > .995 && n < 1.005 || !isFinite(n) || Math.abs(t.width - e.offsetWidth) < 1) && (n = 1), (r > .995 && r < 1.005 || !isFinite(r) || Math.abs(t.height - e.offsetHeight) < 1) && (r = 1), {
        scaleX: n,
        scaleY: r
    }
}

function ma(e, t, n, r, i, a, o, s, c) {
    let l = e.ownerDocument,
        u = l.defaultView || window;
    for (let d = e, f = !1; d && !f;)
        if (L(d)) {
            let e, p = d == l.body,
                m = 1,
                h = 1,
                g = !0,
                _ = !0;
            if (p) e = fa(u);
            else {
                let t = getComputedStyle(d);
                if (/^(fixed|sticky)$/.test(t.position) && (f = !0), (d.scrollHeight <= d.clientHeight || !/auto|scroll/.test(t.overflowY)) && (_ = !1), (d.scrollWidth <= d.clientWidth || !/auto|scroll/.test(t.overflowX)) && (g = !1), !g && !_) {
                    d = d.assignedSlot || d.parentNode;
                    continue
                }
                let n = d.getBoundingClientRect();
                ({
                    scaleX: m,
                    scaleY: h
                } = pa(d, n)), e = {
                    left: n.left,
                    right: n.left + d.clientWidth * m,
                    top: n.top,
                    bottom: n.top + d.clientHeight * h
                }
            }
            let v = da(e, n),
                y = 0,
                b = 0;
            if (_) {
                if (a == `nearest`) t.top < v.top + s ? (b = t.top - (v.top + s), r > 0 && t.bottom > v.bottom + b && (b = t.bottom - v.bottom + s)) : t.bottom > v.bottom - s && (b = t.bottom - v.bottom + s, r < 0 && t.top - b < v.top && (b = t.top - (v.top + s)));
                else {
                    let e = t.bottom - t.top,
                        n = v.bottom - v.top;
                    b = (a == `center` && e <= n ? t.top + e / 2 - n / 2 : a == `start` || a == `center` && r < 0 ? t.top - s : t.bottom - n + s) - v.top
                }
            }
            if (g && (i == `nearest` ? t.left < v.left + o ? (y = t.left - (v.left + o), r > 0 && t.right > v.right + y && (y = t.right - v.right + o)) : t.right > v.right - o && (y = t.right - v.right + o, r < 0 && t.left < v.left + y && (y = t.left - (v.left + o))) : y = (i == `center` ? t.left + (t.right - t.left) / 2 - (v.right - v.left) / 2 : i == `start` == c ? t.left - o : t.right - (v.right - v.left) + o) - v.left), y || b) {
                if (p) u.scrollBy(y, b);
                else {
                    let e = 0,
                        n = 0;
                    if (b) {
                        let e = d.scrollTop;
                        d.scrollTop += b / h, n = (d.scrollTop - e) * h
                    }
                    if (y) {
                        let t = d.scrollLeft;
                        d.scrollLeft += y / m, e = (d.scrollLeft - t) * m
                    }
                    t = {
                        left: t.left - e,
                        top: t.top - n,
                        right: t.right - e,
                        bottom: t.bottom - n
                    }, e && Math.abs(e - y) < 1 && (i = `nearest`), n && Math.abs(n - b) < 1 && (a = `nearest`)
                }
            }
            if (p) break;
            (t.top < e.top || t.bottom > e.bottom || t.left < e.left || t.right > e.right) && (t = {
                left: Math.max(t.left, e.left),
                right: Math.min(t.right, e.right),
                top: Math.max(t.top, e.top),
                bottom: Math.min(t.bottom, e.bottom)
            }), n = n.filter(e => !d.contains(e.elt)), d = d.assignedSlot || d.parentNode
        } else if (d.nodeType == 11) d = d.host;
    else break
}

function ha(e, t = !0) {
    let n = e.ownerDocument,
        r = null,
        i = null;
    for (let a = e.parentNode; a && !(a == n.body || (!t || r) && i);)
        if (L(a)) !i && a.scrollHeight > a.clientHeight && /scroll|auto/.test(getComputedStyle(a).overflowY) && (i = a), t && !r && a.scrollWidth > a.clientWidth && /scroll|auto/.test(getComputedStyle(a).overflowX) && (r = a), a = a.assignedSlot || a.parentNode;
        else if (a.nodeType == 11) a = a.host;
    else break;
    return {
        x: r,
        y: i
    }
}
var ga = class {
    constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
    }
    eq(e) {
        return this.anchorNode == e.anchorNode && this.anchorOffset == e.anchorOffset && this.focusNode == e.focusNode && this.focusOffset == e.focusOffset
    }
    setRange(e) {
        let {
            anchorNode: t,
            focusNode: n
        } = e;
        this.set(t, Math.min(e.anchorOffset, t ? la(t) : 0), n, Math.min(e.focusOffset, n ? la(n) : 0))
    }
    set(e, t, n, r) {
        this.anchorNode = e, this.anchorOffset = t, this.focusNode = n, this.focusOffset = r
    }
};

function _a(e) {
    let t = [];
    for (let n = e; n; n = n.nodeType == 11 ? n.host : n.parentNode) L(n) && t.push({
        node: n,
        left: n.scrollLeft,
        top: n.scrollTop
    });
    return t
}

function va(e, t = !0) {
    for (let {
            node: n,
            left: r,
            top: i
        } of e) t && n.scrollTop != i && (n.scrollTop = i), n.scrollLeft != r && (n.scrollLeft = r)
}
var ya = null;
P.safari && P.safari_version >= 26 && (ya = !1);

function ba(e) {
    if (e.setActive) return e.setActive();
    if (ya) return e.focus(ya);
    let t = _a(e);
    e.focus(ya == null ? {
        get preventScroll() {
            return ya = {
                preventScroll: !0
            }, !0
        }
    } : void 0), ya || (ya = !1, va(t))
}
var xa;

function Sa(e, t, n = t) {
    let r = xa ||= document.createRange();
    return r.setEnd(e, n), r.setStart(e, t), r
}

function Ca(e, t, n, r) {
    let i = {
        key: t,
        code: t,
        keyCode: n,
        which: n,
        cancelable: !0
    };
    r && ({
        altKey: i.altKey,
        ctrlKey: i.ctrlKey,
        shiftKey: i.shiftKey,
        metaKey: i.metaKey
    } = r);
    let a = new KeyboardEvent(`keydown`, i);
    a.synthetic = !0, e.dispatchEvent(a);
    let o = new KeyboardEvent(`keyup`, i);
    return o.synthetic = !0, e.dispatchEvent(o), a.defaultPrevented || o.defaultPrevented
}

function wa(e) {
    for (; e;) {
        if (e && (e.nodeType == 9 || e.nodeType == 11 && e.host)) return e;
        e = e.assignedSlot || e.parentNode
    }
    return null
}

function Ta(e, t) {
    let n = t.focusNode,
        r = t.focusOffset;
    if (!n || t.anchorNode != n || t.anchorOffset != r) return !1;
    for (r = Math.min(r, la(n));;)
        if (r) {
            if (!L(n)) return !1;
            let e = n.childNodes[r - 1];
            e.contentEditable == `false` ? r-- : (n = e, r = la(n))
        } else if (n == e) return !0;
    else r = oa(n), n = n.parentNode
}

function Ea(e) {
    return e instanceof Window ? e.pageYOffset > Math.max(0, e.document.documentElement.scrollHeight - e.innerHeight - 4) : e.scrollTop > Math.max(1, e.scrollHeight - e.clientHeight - 4)
}

function eo(e, t) {
    for (let n = e, r = t;;)
        if (ea(n) && r > 0) return {
            node: n,
            offset: r
        };
        else if (L(n) && r > 0) {
        if (n.contentEditable == `false`) return null;
        n = n.childNodes[r - 1], r = la(n)
    } else if (n.parentNode && !sa(n)) r = oa(n), n = n.parentNode;
    else return null
}

function to(e, t) {
    for (let n = e, r = t;;)
        if (ea(n) && r < n.nodeValue.length) return {
            node: n,
            offset: r
        };
        else if (L(n) && r < n.childNodes.length) {
        if (n.contentEditable == `false`) return null;
        n = n.childNodes[r], r = 0
    } else if (n.parentNode && !sa(n)) r = oa(n) + 1, n = n.parentNode;
    else return null
}
var no = class e {
        constructor(e, t, n = !0) {
            this.node = e, this.offset = t, this.precise = n
        }
        static before(t, n) {
            return new e(t.parentNode, oa(t), n)
        }
        static after(t, n) {
            return new e(t.parentNode, oa(t) + 1, n)
        }
    },
    R = (function(e) {
        return e[e.LTR = 0] = `LTR`, e[e.RTL = 1] = `RTL`, e
    })(R ||= {}),
    ro = R.LTR,
    io = R.RTL;

function ao(e) {
    let t = [];
    for (let n = 0; n < e.length; n++) t.push(1 << e[n]);
    return t
}
var oo = ao(`88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008`),
    so = ao(`4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333`),
    co = Object.create(null),
    lo = [];
for (let e of [`()`, `[]`, `{}`]) {
    let t = e.charCodeAt(0),
        n = e.charCodeAt(1);
    co[t] = n, co[n] = -t
}

function uo(e) {
    return e <= 247 ? oo[e] : 1424 <= e && e <= 1524 ? 2 : 1536 <= e && e <= 1785 ? so[e - 1536] : 1774 <= e && e <= 2220 ? 4 : 8192 <= e && e <= 8204 ? 256 : 64336 <= e && e <= 65023 ? 4 : 1
}
var fo = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/,
    po = class {
        get dir() {
            return this.level % 2 ? io : ro
        }
        constructor(e, t, n) {
            this.from = e, this.to = t, this.level = n
        }
        side(e, t) {
            return this.dir == t == e ? this.to : this.from
        }
        forward(e, t) {
            return e == (this.dir == t)
        }
        static find(e, t, n, r) {
            let i = -1;
            for (let a = 0; a < e.length; a++) {
                let o = e[a];
                if (o.from <= t && o.to >= t) {
                    if (o.level == n) return a;
                    (i < 0 || (r == 0 ? e[i].level > o.level : r < 0 ? o.from < t : o.to > t)) && (i = a)
                }
            }
            if (i < 0) throw RangeError(`Index out of range`);
            return i
        }
    };

function mo(e, t) {
    if (e.length != t.length) return !1;
    for (let n = 0; n < e.length; n++) {
        let r = e[n],
            i = t[n];
        if (r.from != i.from || r.to != i.to || r.direction != i.direction || !mo(r.inner, i.inner)) return !1
    }
    return !0
}
var z = [];

function ho(e, t, n, r, i) {
    for (let a = 0; a <= r.length; a++) {
        let o = a ? r[a - 1].to : t,
            s = a < r.length ? r[a].from : n,
            c = a ? 256 : i;
        for (let t = o, n = c, r = c; t < s; t++) {
            let i = uo(e.charCodeAt(t));
            i == 512 ? i = n : i == 8 && r == 4 && (i = 16), z[t] = i == 4 ? 2 : i, i & 7 && (r = i), n = i
        }
        for (let e = o, t = c, r = c; e < s; e++) {
            let i = z[e];
            if (i == 128) e < s - 1 && t == z[e + 1] && t & 24 ? i = z[e] = t : z[e] = 256;
            else if (i == 64) {
                let i = e + 1;
                for (; i < s && z[i] == 64;) i++;
                let a = e && t == 8 || i < n && z[i] == 8 ? r == 1 ? 1 : 8 : 256;
                for (let t = e; t < i; t++) z[t] = a;
                e = i - 1
            } else i == 8 && r == 1 && (z[e] = 1);
            t = i, i & 7 && (r = i)
        }
    }
}

function go(e, t, n, r, i) {
    let a = i == 1 ? 2 : 1;
    for (let o = 0, s = 0, c = 0; o <= r.length; o++) {
        let l = o ? r[o - 1].to : t,
            u = o < r.length ? r[o].from : n;
        for (let t = l, n, r, o; t < u; t++)
            if (r = co[n = e.charCodeAt(t)]) {
                if (r < 0) {
                    for (let e = s - 3; e >= 0; e -= 3)
                        if (lo[e + 1] == -r) {
                            let n = lo[e + 2],
                                r = n & 2 ? i : n & 4 ? n & 1 ? a : i : 0;
                            r && (z[t] = z[lo[e]] = r), s = e;
                            break
                        }
                } else if (lo.length == 189) break;
                else lo[s++] = t, lo[s++] = n, lo[s++] = c
            } else if ((o = z[t]) == 2 || o == 1) {
            let e = o == i;
            c = +!e;
            for (let t = s - 3; t >= 0; t -= 3) {
                let n = lo[t + 2];
                if (n & 2) break;
                if (e) lo[t + 2] |= 2;
                else {
                    if (n & 4) break;
                    lo[t + 2] |= 4
                }
            }
        }
    }
}

function _o(e, t, n, r) {
    for (let i = 0, a = r; i <= n.length; i++) {
        let o = i ? n[i - 1].to : e,
            s = i < n.length ? n[i].from : t;
        for (let c = o; c < s;) {
            let o = z[c];
            if (o == 256) {
                let o = c + 1;
                for (;;)
                    if (o == s) {
                        if (i == n.length) break;
                        o = n[i++].to, s = i < n.length ? n[i].from : t
                    } else if (z[o] == 256) o++;
                else break;
                let l = a == 1,
                    u = l == ((o < t ? z[o] : r) == 1) ? l ? 1 : 2 : r;
                for (let t = o, r = i, a = r ? n[r - 1].to : e; t > c;) t == a && (t = n[--r].from, a = r ? n[r - 1].to : e), z[--t] = u;
                c = o
            } else a = o, c++
        }
    }
}

function vo(e, t, n, r, i, a, o) {
    let s = r % 2 ? 2 : 1;
    if (r % 2 == i % 2)
        for (let c = t, l = 0; c < n;) {
            let t = !0,
                u = !1;
            if (l == a.length || c < a[l].from) {
                let e = z[c];
                e != s && (t = !1, u = e == 16)
            }
            let d = !t && s == 1 ? [] : null,
                f = t ? r : r + 1,
                p = c;
            e: for (;;)
                if (l < a.length && p == a[l].from) {
                    if (u) break;
                    let m = a[l];
                    if (!t)
                        for (let e = m.to, t = l + 1;;) {
                            if (e == n) break e;
                            if (t < a.length && a[t].from == e) e = a[t++].to;
                            else if (z[e] == s) break e;
                            else break
                        }
                    l++, d ? d.push(m) : (m.from > c && o.push(new po(c, m.from, f)), yo(e, m.direction == ro == !(f % 2) ? r : r + 1, i, m.inner, m.from, m.to, o), c = m.to), p = m.to
                } else
            if (p == n || (t ? z[p] != s : z[p] == s)) break;
            else p++;
            d ? vo(e, c, p, r + 1, i, d, o) : c < p && o.push(new po(c, p, f)), c = p
        } else
            for (let c = n, l = a.length; c > t;) {
                let n = !0,
                    u = !1;
                if (!l || c > a[l - 1].to) {
                    let e = z[c - 1];
                    e != s && (n = !1, u = e == 16)
                }
                let d = !n && s == 1 ? [] : null,
                    f = n ? r : r + 1,
                    p = c;
                e: for (;;)
                    if (l && p == a[l - 1].to) {
                        if (u) break;
                        let m = a[--l];
                        if (!n)
                            for (let e = m.from, n = l;;) {
                                if (e == t) break e;
                                if (n && a[n - 1].to == e) e = a[--n].from;
                                else if (z[e - 1] == s) break e;
                                else break
                            }
                        d ? d.push(m) : (m.to < c && o.push(new po(m.to, c, f)), yo(e, m.direction == ro == !(f % 2) ? r : r + 1, i, m.inner, m.from, m.to, o), c = m.from), p = m.from
                    } else
                if (p == t || (n ? z[p - 1] != s : z[p - 1] == s)) break;
                else p--;
                d ? vo(e, p, c, r + 1, i, d, o) : p < c && o.push(new po(p, c, f)), c = p
            }
}

function yo(e, t, n, r, i, a, o) {
    let s = t % 2 ? 2 : 1;
    ho(e, i, a, r, s), go(e, i, a, r, s), _o(i, a, r, s), vo(e, i, a, t, n, r, o)
}

function bo(e, t, n) {
    if (!e) return [new po(0, 0, +(t == io))];
    if (t == ro && !n.length && !fo.test(e)) return xo(e.length);
    if (n.length)
        for (; e.length > z.length;) z[z.length] = 256;
    let r = [],
        i = t == ro ? 0 : 1;
    return yo(e, i, i, n, 0, e.length, r), r
}

function xo(e) {
    return [new po(0, e, 0)]
}
var So = ``;

function Co(e, t, n, r, i) {
    if (!e.length) return null;
    let a = r.head - e.from,
        o;
    if (r.head == e.from && r.assoc < 0) {
        if (!i) return null;
        a = t[o = 0].side(!1, n)
    } else if (r.head == e.to && r.assoc > 0) {
        if (i) return null;
        a = t[o = t.length - 1].side(!0, n)
    } else o = po.find(t, a, r.bidiLevel ?? -1, r.assoc);
    let s = t[o],
        c = s.side(i, n);
    if (a == c) {
        let e = o += i ? 1 : -1;
        if (e < 0 || e >= t.length) return null;
        s = t[o = e], a = s.side(!i, n), c = s.side(i, n)
    }
    let l = S(e.text, a, s.forward(i, n));
    (l < s.from || l > s.to) && (l = c), So = e.text.slice(Math.min(a, l), Math.max(a, l));
    let u = o == (i ? t.length - 1 : 0) ? null : t[o + (i ? 1 : -1)];
    if (l == c) {
        if (!u) return i ? E.cursor(e.to, 1) : E.cursor(e.from, -1);
        if (u.level + +!i < s.level) return E.cursor(u.side(!i, n) + e.from, u.forward(i, n) ? 1 : -1, u.level)
    }
    return E.cursor(l + e.from, s.forward(i, n) ? -1 : 1, s.level)
}

function wo(e, t, n) {
    for (let r = t; r < n; r++) {
        let t = uo(e.charCodeAt(r));
        if (t == 1) return ro;
        if (t == 2 || t == 4) return io
    }
}
var To = D.define(),
    Eo = D.define(),
    es = D.define(),
    ts = D.define(),
    ns = D.define(),
    rs = D.define(),
    is = D.define(),
    as = D.define(),
    os = D.define(),
    ss = D.define({
        combine: e => e.some(e => e)
    }),
    cs = D.define({
        combine: e => e.some(e => e)
    }),
    ls = D.define(),
    us = class e {
        constructor(e, t, n, r, i, a = !1) {
            this.range = e, this.y = t, this.x = n, this.yMargin = r, this.xMargin = i, this.isSnapshot = a
        }
        map(t) {
            return t.empty ? this : new e(this.range.map(t), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
        }
        clip(t) {
            return this.range.to <= t.doc.length ? this : new e(E.cursor(t.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
        }
    },
    ds = O.define({
        map: (e, t) => e.map(t)
    }),
    fs = O.define();

function B(e, t, n) {
    let r = e.facet(ts);
    r.length ? r[0](t) : window.onerror && window.onerror(String(t), n, void 0, void 0, t) || (n ? console.error(n + `:`, t) : console.error(t))
}
var ps = D.define({
        combine: e => !e.length || e[0]
    }),
    ms = 0,
    hs = D.define({
        combine(e) {
            return e.filter((t, n) => {
                for (let r = 0; r < n; r++)
                    if (e[r].plugin == t.plugin) return !1;
                return !0
            })
        }
    }),
    gs = class e {
        constructor(e, t, n, r, i) {
            this.id = e, this.create = t, this.domEventHandlers = n, this.domEventObservers = r, this.baseExtensions = i(this), this.extension = this.baseExtensions.concat(hs.of({
                plugin: this,
                arg: void 0
            }))
        } of (e) {
            return this.baseExtensions.concat(hs.of({
                plugin: this,
                arg: e
            }))
        }
        static define(t, n) {
            let {
                eventHandlers: r,
                eventObservers: i,
                provide: a,
                decorations: o
            } = n || {};
            return new e(ms++, t, r, i, e => {
                let t = [];
                return o && t.push(bs.of(t => {
                    let n = t.plugin(e);
                    return n ? o(n) : I.none
                })), a && t.push(a(e)), t
            })
        }
        static fromClass(t, n) {
            return e.define((e, n) => new t(e, n), n)
        }
    },
    _s = class {
        constructor(e) {
            this.spec = e, this.mustUpdate = null, this.value = null
        }
        get plugin() {
            return this.spec && this.spec.plugin
        }
        update(e) {
            if (!this.value) {
                if (this.spec) try {
                    this.value = this.spec.plugin.create(e, this.spec.arg)
                } catch (t) {
                    B(e.state, t, `CodeMirror plugin crashed`), this.deactivate()
                }
            } else if (this.mustUpdate) {
                let e = this.mustUpdate;
                if (this.mustUpdate = null, this.value.update) try {
                    this.value.update(e)
                } catch (t) {
                    if (B(e.state, t, `CodeMirror plugin crashed`), this.value.destroy) try {
                        this.value.destroy()
                    } catch {}
                    this.deactivate()
                }
            }
            return this
        }
        destroy(e) {
            if (this.value?.destroy) try {
                this.value.destroy()
            } catch (t) {
                B(e.state, t, `CodeMirror plugin crashed`)
            }
        }
        deactivate() {
            this.spec = this.value = null
        }
    },
    vs = D.define(),
    ys = D.define(),
    bs = D.define(),
    xs = D.define(),
    Ss = D.define(),
    Cs = D.define(),
    ws = D.define();

function Ts(e, t) {
    let n = e.state.facet(ws);
    if (!n.length) return n;
    let r = n.map(t => t instanceof Function ? t(e) : t),
        i = [];
    return j.spans(r, t.from, t.to, {
        point() {},
        span(e, n, r, a) {
            let o = e - t.from,
                s = n - t.from,
                c = i;
            for (let e = r.length - 1; e >= 0; e--, a--) {
                let t = r[e].spec.bidiIsolate,
                    n;
                if (a > 0 && c.length && (n = c[c.length - 1]).to == o && n.direction == t) n.to = s, c = n.inner;
                else {
                    let e = {
                        from: o,
                        to: s,
                        direction: t,
                        inner: []
                    };
                    c.push(e), c = e.inner
                }
            }
        }
    }), Es(t.text, i)
}

function Es(e, t) {
    for (let n of t) {
        if (n.direction == null) {
            for (let t = n.from, r = 0; t < n.to; r++) {
                let i = r < n.inner.length ? n.inner[r] : null,
                    a = wo(e, t, i ? i.from : n.to);
                if (a != null) {
                    n.direction = a;
                    break
                }
                if (!i) break;
                t = i.to
            }
            n.direction ??= R.LTR
        }
        Es(e, n.inner)
    }
    return t
}
var ec = D.define(),
    tc = D.define();

function nc(e) {
    let t = [];
    for (let n of e.state.facet(tc)) {
        let r = n(e);
        r && t.push(r)
    }
    for (let n of e.state.facet(ec)) {
        let r = n(e);
        if (r) {
            let {
                win: n
            } = e, i = 0, a = n.innerWidth, o = 0, s = n.innerHeight;
            if (e.viewState.scrollParent) {
                let t = e.viewState.scrollParent.getBoundingClientRect();
                i = Math.max(t.left, i), a = Math.min(t.right, a), o = Math.max(t.top, o), s = Math.min(t.bottom, s)
            }
            let c = {
                elt: e.dom
            };
            r.left != null && (c.left = i + r.left), r.right != null && (c.right = a - r.right), r.top != null && (c.top = o + r.top), r.bottom != null && (c.bottom = s - r.bottom), t.push(c)
        }
    }
    return t
}
var rc = D.define(),
    ic = class e {
        constructor(e, t, n, r) {
            this.fromA = e, this.toA = t, this.fromB = n, this.toB = r
        }
        join(t) {
            return new e(Math.min(this.fromA, t.fromA), Math.max(this.toA, t.toA), Math.min(this.fromB, t.fromB), Math.max(this.toB, t.toB))
        }
        addToSet(e) {
            let t = e.length,
                n = this;
            for (; t > 0; t--) {
                let r = e[t - 1];
                if (!(r.fromA > n.toA)) {
                    if (r.toA < n.fromA) break;
                    n = n.join(r), e.splice(t - 1, 1)
                }
            }
            return e.splice(t, 0, n), e
        }
        static extendWithRanges(t, n) {
            if (n.length == 0) return t;
            let r = [];
            for (let i = 0, a = 0, o = 0;;) {
                let s = i < t.length ? t[i].fromB : 1e9,
                    c = a < n.length ? n[a] : 1e9,
                    l = Math.min(s, c);
                if (l == 1e9) break;
                let u = l + o,
                    d = l,
                    f = u;
                for (;;)
                    if (a < n.length && n[a] <= d) {
                        let e = n[a + 1];
                        a += 2, d = Math.max(d, e);
                        for (let e = i; e < t.length && t[e].fromB <= d; e++) o = t[e].toA - t[e].toB;
                        f = Math.max(f, e + o)
                    } else if (i < t.length && t[i].fromB <= d) {
                    let e = t[i++];
                    d = Math.max(d, e.toB), f = Math.max(f, e.toA), o = e.toA - e.toB
                } else break;
                r.push(new e(u, f, l, d))
            }
            return r
        }
    },
    ac = class e {
        constructor(e, t, n) {
            this.view = e, this.state = t, this.transactions = n, this.flags = 0, this.startState = e.state, this.changes = Ee.empty(this.startState.doc.length);
            for (let e of n) this.changes = this.changes.compose(e.changes);
            let r = [];
            this.changes.iterChangedRanges((e, t, n, i) => r.push(new ic(e, t, n, i))), this.changedRanges = r
        }
        static create(t, n, r) {
            return new e(t, n, r)
        }
        get viewportChanged() {
            return (this.flags & 4) > 0
        }
        get viewportMoved() {
            return (this.flags & 8) > 0
        }
        get heightChanged() {
            return (this.flags & 2) > 0
        }
        get geometryChanged() {
            return this.docChanged || (this.flags & 18) > 0
        }
        get focusChanged() {
            return (this.flags & 1) > 0
        }
        get docChanged() {
            return !this.changes.empty
        }
        get selectionSet() {
            return this.transactions.some(e => e.selection)
        }
        get empty() {
            return this.flags == 0 && this.transactions.length == 0
        }
    },
    oc = [],
    V = class {
        constructor(e, t, n = 0) {
            this.dom = e, this.length = t, this.flags = n, this.parent = null, e.cmTile = this
        }
        get breakAfter() {
            return this.flags & 1
        }
        get children() {
            return oc
        }
        isWidget() {
            return !1
        }
        get isHidden() {
            return !1
        }
        isComposite() {
            return !1
        }
        isLine() {
            return !1
        }
        isText() {
            return !1
        }
        isBlock() {
            return !1
        }
        get domAttrs() {
            return null
        }
        sync(e) {
            if (this.flags |= 2, this.flags & 4) {
                this.flags &= -5;
                let e = this.domAttrs;
                e && gi(this.dom, e)
            }
        }
        toString() {
            return this.constructor.name + (this.children.length ? `(${this.children})` : ``) + (this.breakAfter ? `#` : ``)
        }
        destroy() {
            this.parent = null
        }
        setDOM(e) {
            this.dom = e, e.cmTile = this
        }
        get posAtStart() {
            return this.parent ? this.parent.posBefore(this) : 0
        }
        get posAtEnd() {
            return this.posAtStart + this.length
        }
        posBefore(e, t = this.posAtStart) {
            let n = t;
            for (let t of this.children) {
                if (t == e) return n;
                n += t.length + t.breakAfter
            }
            throw RangeError(`Invalid child in posBefore`)
        }
        posAfter(e) {
            return this.posBefore(e) + e.length
        }
        covers(e) {
            return !0
        }
        coordsIn(e, t, n) {
            return null
        }
        domPosFor(e, t) {
            let n = oa(this.dom),
                r = this.length ? e > 0 : t > 0;
            return new no(this.parent.dom, n + +!!r, e == 0 || e == this.length)
        }
        markDirty(e) {
            this.flags &= -3, e && (this.flags |= 4), this.parent && this.parent.flags & 2 && this.parent.markDirty(!1)
        }
        get overrideDOMText() {
            return null
        }
        get root() {
            for (let e = this; e; e = e.parent)
                if (e instanceof lc) return e;
            return null
        }
        static get(e) {
            return e.cmTile
        }
    },
    sc = class extends V {
        constructor(e) {
            super(e, 0), this._children = []
        }
        isComposite() {
            return !0
        }
        get children() {
            return this._children
        }
        get lastChild() {
            return this.children.length ? this.children[this.children.length - 1] : null
        }
        append(e) {
            this.children.push(e), e.parent = this
        }
        sync(e) {
            if (this.flags & 2) return;
            super.sync(e);
            let t = this.dom,
                n = null,
                r, i = e?.node == t ? e : null,
                a = 0;
            for (let o of this.children) {
                if (o.sync(e), a += o.length + o.breakAfter, r = n ? n.nextSibling : t.firstChild, i && r != o.dom && (i.written = !0), o.dom.parentNode == t)
                    for (; r && r != o.dom;) r = cc(r);
                else t.insertBefore(o.dom, r);
                n = o.dom
            }
            for (r = n ? n.nextSibling : t.firstChild, i && r && (i.written = !0); r;) r = cc(r);
            this.length = a
        }
    };

function cc(e) {
    let t = e.nextSibling;
    return e.parentNode.removeChild(e), t
}
var lc = class extends sc {
        constructor(e, t) {
            super(t), this.view = e
        }
        owns(e) {
            for (; e; e = e.parent)
                if (e == this) return !0;
            return !1
        }
        isBlock() {
            return !0
        }
        nearest(e) {
            for (;;) {
                if (!e) return null;
                let t = V.get(e);
                if (t && this.owns(t)) return t;
                e = e.parentNode
            }
        }
        blockTiles(e) {
            for (let t = [], n = this, r = 0, i = 0;;)
                if (r == n.children.length) {
                    if (!t.length) return;
                    n = n.parent, n.breakAfter && i++, r = t.pop()
                } else {
                    let a = n.children[r++];
                    if (a instanceof uc) t.push(r), n = a, r = 0;
                    else {
                        let t = i + a.length,
                            n = e(a, i);
                        if (n !== void 0) return n;
                        i = t + a.breakAfter
                    }
                }
        }
        resolveBlock(e, t) {
            let n, r = -1,
                i, a = -1;
            if (this.blockTiles((o, s) => {
                    let c = s + o.length;
                    if (e >= s && e <= c) {
                        if (o.isWidget() && t >= -1 && t <= 1) {
                            if (o.flags & 32) return !0;
                            o.flags & 16 && (n = void 0)
                        }(s < e || e == c && (t < -1 ? o.length : o.covers(1))) && (!n || !o.isWidget() && n.isWidget()) && (n = o, r = e - s), (c > e || e == s && (t > 1 ? o.length : o.covers(-1))) && (!i || !o.isWidget() && i.isWidget()) && (i = o, a = e - s)
                    }
                }), !n && !i) throw Error(`No tile at position ` + e);
            return n && t < 0 || !i ? {
                tile: n,
                offset: r
            } : {
                tile: i,
                offset: a
            }
        }
    },
    uc = class e extends sc {
        constructor(e, t, n) {
            super(e), this.wrapper = t, this._attrs = n ? pi(this.wrapper.attributes, {
                class: `cm-wrapper-partial-top`
            }) : this.wrapper.attributes
        }
        isBlock() {
            return !0
        }
        covers(e) {
            return this.children.length ? e < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1) : !1
        }
        get domAttrs() {
            return this._attrs
        }
        static of (t, n, r) {
            let i = new e(r || document.createElement(t.tagName), t, n);
            return r || (i.flags |= 4), i
        }
    },
    dc = class e extends sc {
        constructor(e, t) {
            super(e), this.attrs = t
        }
        isLine() {
            return !0
        }
        static start(t, n, r) {
            let i = new e(n || document.createElement(`div`), t);
            return n && r || (i.flags |= 4), i
        }
        get domAttrs() {
            return this.attrs
        }
        resolveInline(e, t, n = !1) {
            let r = null,
                i = -1,
                a = null,
                o = -1;

            function s(e, c) {
                for (let l = 0, u = 0; l < e.children.length && u <= c; l++) {
                    let d = e.children[l],
                        f = u + d.length;
                    f >= c && (d.isComposite() ? s(d, c - u) : (!a || n && a.isHidden && (t > 0 && !(a.flags & 32) || n && pc(a, d))) && (f > c || d.flags & 32 && t <= 1) ? (a = d, o = c - u) : (u < c || d.flags & 16 && !(n && d.isHidden) && t >= -1) && (r = d, i = c - u)), u = f
                }
            }
            s(this, e);
            let c = (t < 0 ? r : a) || r || a;
            return c ? {
                tile: c,
                offset: c == r ? i : o
            } : null
        }
        coordsIn(e, t, n) {
            let r = this.resolveInline(e, t, !0);
            return r ? r.tile.coordsIn(Math.max(0, r.offset), t, n) : fc(this)
        }
        domIn(e, t) {
            let n = this.resolveInline(e, t);
            if (n) {
                let {
                    tile: e,
                    offset: r
                } = n;
                if (this.dom.contains(e.dom)) return e.isText() ? new no(e.dom, Math.min(e.dom.nodeValue.length, r)) : e.domPosFor(r, e.flags & 16 ? 1 : e.flags & 32 ? -1 : t);
                let i = n.tile.parent,
                    a = !1;
                for (let e of i.children) {
                    if (a) return new no(e.dom, 0);
                    e == n.tile && (a = !0)
                }
            }
            return new no(this.dom, 0)
        }
    };

function fc(e) {
    let t = e.dom.lastChild;
    if (!t) return e.dom.getBoundingClientRect();
    let n = ia(t);
    return n[n.length - 1] || null
}

function pc(e, t) {
    let n = e.coordsIn(0, 1),
        r = t.coordsIn(0, 1);
    return n && r && r.top < n.bottom
}
var H = class e extends sc {
        constructor(e, t) {
            super(e), this.mark = t
        }
        get domAttrs() {
            return this.mark.attrs
        }
        static of (t, n) {
            let r = new e(n || document.createElement(t.tagName), t);
            return n || (r.flags |= 4), r
        }
    },
    mc = class e extends V {
        constructor(e, t) {
            super(e, t.length), this.text = t
        }
        sync(e) {
            this.flags & 2 || (super.sync(e), this.dom.nodeValue != this.text && (e && e.node == this.dom && (e.written = !0), this.dom.nodeValue = this.text))
        }
        isText() {
            return !0
        }
        toString() {
            return JSON.stringify(this.text)
        }
        coordsIn(e, t, n) {
            let r = this.dom.nodeValue.length;
            e > r && (e = r);
            let i = e,
                a = e,
                o = 0;
            e == 0 && t < 0 || e == r && t >= 0 ? P.chrome || P.gecko || (e ? (i--, o = 1) : a < r && (a++, o = -1)) : t < 0 ? i-- : a < r && a++;
            let s = Sa(this.dom, i, a).getClientRects();
            if (!s.length) return null;
            let c = s[(o ? o < 0 : t >= 0) ? 0 : s.length - 1];
            return P.safari && !o && c.width == 0 && (c = Array.prototype.find.call(s, e => e.width) || c), n == null ? c : ua(c, (o ? o > 0 : t < 0) == n)
        }
        static of (t, n) {
            let r = new e(n || document.createTextNode(t), t);
            return n || (r.flags |= 2), r
        }
    },
    hc = class e extends V {
        constructor(e, t, n, r) {
            super(e, t, r), this.widget = n
        }
        isWidget() {
            return !0
        }
        get isHidden() {
            return this.widget.isHidden
        }
        covers(e) {
            return this.flags & 48 ? !1 : (this.flags & (e < 0 ? 64 : 128)) > 0
        }
        coordsIn(e, t) {
            return this.coordsInWidget(e, t, !1)
        }
        coordsInWidget(e, t, n) {
            let r = this.widget.coordsAt(this.dom, e, t);
            if (r) return r;
            if (n) return ua(this.dom.getBoundingClientRect(), this.length ? e == 0 : t <= 0); {
                let t = this.dom.getClientRects(),
                    n = null;
                if (!t.length) return null;
                let r = this.flags & 16 ? !0 : this.flags & 32 ? !1 : e > 0;
                for (let i = r ? t.length - 1 : 0; n = t[i], !(e > 0 ? i == 0 : i == t.length - 1 || n.top < n.bottom); i += r ? -1 : 1);
                return ua(n, !r)
            }
        }
        get overrideDOMText() {
            if (!this.length) return x.empty;
            let {
                root: e
            } = this;
            if (!e) return x.empty;
            let t = this.posAtStart;
            return e.view.state.doc.slice(t, t + this.length)
        }
        destroy() {
            super.destroy(), this.widget.destroy(this.dom)
        }
        static of (t, n, r, i, a) {
            return a || (a = t.toDOM(n), t.editable || (a.contentEditable = `false`)), new e(a, r, t, i)
        }
    },
    gc = class extends V {
        constructor(e) {
            let t = document.createElement(`img`);
            t.className = `cm-widgetBuffer`, t.setAttribute(`aria-hidden`, `true`), super(t, 0, e)
        }
        get isHidden() {
            return !0
        }
        get overrideDOMText() {
            return x.empty
        }
        coordsIn(e, t, n) {
            let r = this.dom.getBoundingClientRect();
            return n == null ? r : ua(r, t > 0 == n)
        }
    },
    _c = class {
        constructor(e) {
            this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = e
        }
        advance(e, t, n) {
            let {
                tile: r,
                index: i,
                beforeBreak: a,
                parents: o
            } = this;
            for (; e || t > 0;)
                if (!r.isComposite()) {
                    let t = r.length;
                    if (i < t && e) {
                        let a = Math.min(e, t - i);
                        n && n.skip(r, i, i + a), e -= a, i += a
                    }
                    if (i == t) a = !!r.breakAfter, {
                        tile: r,
                        index: i
                    } = o.pop(), i++;
                    else if (!e) break
                } else if (a) {
                if (!e) break;
                n && n.break(), e--, a = !1
            } else if (i == r.children.length) {
                if (!e && !o.length) break;
                n && n.leave(r), a = !!r.breakAfter, {
                    tile: r,
                    index: i
                } = o.pop(), i++
            } else {
                let s = r.children[i],
                    c = s.breakAfter;
                (t > 0 ? s.length <= e : s.length < e) && (!n || n.skip(s, 0, s.length) !== !1 || !s.isComposite) ? (a = !!c, i++, e -= s.length) : (o.push({
                    tile: r,
                    index: i
                }), r = s, i = 0, n && s.isComposite() && n.enter(s))
            }
            return this.tile = r, this.index = i, this.beforeBreak = a, this
        }
        get root() {
            return this.parents.length ? this.parents[0].tile : this.tile
        }
    },
    vc = class {
        constructor(e, t, n, r) {
            this.from = e, this.to = t, this.wrapper = n, this.rank = r
        }
    },
    yc = class {
        constructor(e, t, n) {
            this.cache = e, this.root = t, this.blockWrappers = n, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0, this.lastGapEnd = 0
        }
        addText(e, t, n, r) {
            this.flushBuffer();
            let i = this.ensureMarks(t, n),
                a = i.lastChild;
            if (a && a.isText() && !(a.flags & 8) && a.length + e.length < 512) {
                this.cache.reused.set(a, 2);
                let t = i.children[i.children.length - 1] = new mc(a.dom, a.text + e);
                t.parent = i
            } else i.append(r || mc.of(e, this.cache.find(mc)?.dom));
            this.pos += e.length, this.afterWidget = null
        }
        addComposition(e, t) {
            let n = this.curLine;
            n.dom != t.line.dom && (n.setDOM(this.cache.reused.has(t.line) ? nl(t.line.dom) : t.line.dom), this.cache.reused.set(t.line, 2));
            let r = n;
            for (let e = t.marks.length - 1; e >= 0; e--) {
                let n = t.marks[e],
                    i = r.lastChild;
                if (i instanceof H && i.mark.eq(n.mark)) i.dom != n.dom && i.setDOM(nl(n.dom)), r = i;
                else {
                    let {
                        dom: e
                    } = n;
                    this.cache.reused.get(n) && V.get(n.dom) && (e = nl(n.dom));
                    let t = H.of(n.mark, e);
                    r.append(t), r = t
                }
                this.cache.reused.set(n, 2)
            }
            let i = V.get(e.text);
            i && this.cache.reused.set(i, 2);
            let a = new mc(e.text, e.text.nodeValue);
            a.flags |= 8, this.pos = e.range.toB, r.append(a)
        }
        addInlineWidget(e, t, n) {
            let r = this.afterWidget && e.flags & 48 && (this.afterWidget.flags & 48) == (e.flags & 48);
            r || this.flushBuffer();
            let i = this.ensureMarks(t, n);
            !r && !(e.flags & 16) && i.append(this.getBuffer(1)), i.append(e), this.pos += e.length, this.afterWidget = e
        }
        addMark(e, t, n) {
            this.flushBuffer(), this.ensureMarks(t, n).append(e), this.pos += e.length, this.afterWidget = null
        }
        addBlockWidget(e) {
            this.getBlockPos().append(e), this.pos += e.length, e.widget instanceof al && (this.lastGapEnd = this.pos), this.lastBlock = e, this.endLine()
        }
        continueWidget(e) {
            let t = this.afterWidget || this.lastBlock;
            t.length += e, this.pos += e
        }
        addLineStart(e, t) {
            e ||= Ec;
            let n = dc.start(e, t || this.cache.find(dc)?.dom, !!t);
            this.getBlockPos().append(this.lastBlock = this.curLine = n)
        }
        addLine(e) {
            this.getBlockPos().append(e), this.pos += e.length, this.lastBlock = e, this.endLine()
        }
        addBreak() {
            this.lastBlock.flags |= 1, this.endLine(), this.pos++
        }
        addLineStartIfNotCovered(e) {
            this.blockPosCovered() || this.addLineStart(e)
        }
        ensureLine(e) {
            this.curLine || this.addLineStart(e)
        }
        ensureMarks(e, t) {
            let n = this.curLine;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r],
                    a;
                if (t > 0 && (a = n.lastChild) && a instanceof H && a.mark.eq(i)) n = a, t--;
                else {
                    let e = H.of(i, this.cache.find(H, e => e.mark.eq(i))?.dom);
                    n.append(e), n = e, t = 0
                }
            }
            return n
        }
        endLine() {
            if (this.curLine) {
                this.flushBuffer();
                let e = this.curLine.lastChild;
                (!e || !wc(this.curLine, !1) || e.dom.nodeName != `BR` && e.isWidget() && !(P.ios && wc(this.curLine, !0))) && this.curLine.append(this.cache.findWidget(il, 0, 32) || new hc(il.toDOM(), 0, il, 32)), this.curLine = this.afterWidget = null
            }
        }
        updateBlockWrappers() {
            this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
            for (let e = this.wrappers.length - 1; e >= 0; e--) this.wrappers[e].to < this.pos && this.wrappers.splice(e, 1);
            for (let e = this.blockWrappers; e.value && e.from <= this.pos; e.next())
                if (e.to >= this.pos) {
                    let t = e.rank * 102 + e.value.rank,
                        n = new vc(e.from, e.to, e.value, t),
                        r = this.wrappers.length;
                    for (; r > 0 && (this.wrappers[r - 1].rank - n.rank || this.wrappers[r - 1].to - n.to) < 0;) r--;
                    this.wrappers.splice(r, 0, n)
                }
            this.wrapperPos = this.pos
        }
        getBlockPos() {
            this.updateBlockWrappers();
            let e = this.root;
            for (let t of this.wrappers) {
                let n = e.lastChild;
                if (t.from < this.pos && n instanceof uc && n.wrapper.eq(t.wrapper)) e = n;
                else {
                    let n = uc.of(t.wrapper, t.from < this.lastGapEnd, this.cache.find(uc, e => e.wrapper.eq(t.wrapper))?.dom);
                    e.append(n), e = n
                }
            }
            return e
        }
        blockPosCovered() {
            let e = this.lastBlock;
            return e != null && !e.breakAfter && (!e.isWidget() || (e.flags & 160) > 0)
        }
        getBuffer(e) {
            let t = 2 | (e < 0 ? 16 : 32),
                n = this.cache.find(gc, void 0, 1);
            return n && (n.flags = t), n || new gc(t)
        }
        flushBuffer() {
            this.afterWidget && !(this.afterWidget.flags & 32) && (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
        }
    },
    bc = class {
        constructor(e) {
            this.skipCount = 0, this.text = ``, this.textOff = 0, this.cursor = e.iter()
        }
        skip(e) {
            this.textOff + e <= this.text.length ? this.textOff += e : (this.skipCount += e - (this.text.length - this.textOff), this.text = ``, this.textOff = 0)
        }
        next(e) {
            if (this.textOff == this.text.length) {
                let {
                    value: t,
                    lineBreak: n,
                    done: r
                } = this.cursor.next(this.skipCount);
                if (this.skipCount = 0, r) throw Error(`Ran out of text content when drawing inline views`);
                this.text = t;
                let i = this.textOff = Math.min(e, t.length);
                return n ? null : t.slice(0, i)
            }
            let t = Math.min(this.text.length, this.textOff + e),
                n = this.text.slice(this.textOff, t);
            return this.textOff = t, n
        }
    },
    xc = [hc, dc, mc, H, gc, uc, lc];
for (let e = 0; e < xc.length; e++) xc[e].bucket = e;
var Sc = class {
        constructor(e) {
            this.view = e, this.buckets = xc.map(() => []), this.index = xc.map(() => 0), this.reused = new Map, this.dir = 1
        }
        add(e) {
            let t = e.constructor.bucket,
                n = this.buckets[t];
            n.length < 6 ? n.push(e) : n[this.index[t] = (this.index[t] + 1) % 6] = e
        }
        find(e, t, n = 2) {
            let r = e.bucket,
                i = this.buckets[r],
                a = this.index[r],
                [o, s, c] = this.dir > 0 ? [0, i.length, 1] : [i.length - 1, -1, -1];
            for (let e = o; e != s; e += c) {
                let o = (e + a) % i.length,
                    s = i[o];
                if ((!t || t(s)) && !this.reused.has(s)) return i.splice(o, 1), o < a && this.index[r]--, this.reused.set(s, n), s
            }
            return null
        }
        findWidget(e, t, n) {
            let r = this.buckets[0];
            if (r.length)
                for (let i = 0, a = 0;; i++) {
                    if (i == r.length) {
                        if (a) return null;
                        a = 1, i = 0
                    }
                    let o = r[i];
                    if (!this.reused.has(o) && (a == 0 ? o.widget.compare(e) : o.widget.constructor == e.constructor && e.updateDOM(o.dom, this.view, o.widget))) return r.splice(i, 1), i < this.index[0] && this.index[0]--, o.widget == e && o.length == t && (o.flags & 497) == n ? (this.reused.set(o, 1), o) : (this.reused.set(o, 2), new hc(o.dom, t, e, o.flags & -498 | n))
                }
        }
        reuse(e) {
            return this.reused.set(e, 1), e
        }
        maybeReuse(e, t = 2) {
            if (!this.reused.has(e)) return this.reused.set(e, t), e.dom
        }
        clear() {
            for (let e = 0; e < this.buckets.length; e++) this.buckets[e].length = this.index[e] = 0
        }
    },
    Cc = class {
        constructor(e, t, n, r, i) {
            this.view = e, this.decorations = r, this.disallowBlockEffectsFor = i, this.openWidget = !1, this.openMarks = 0, this.cache = new Sc(e), this.text = new bc(e.state.doc), this.builder = new yc(this.cache, new lc(e, e.contentDOM), j.iter(n)), this.cache.reused.set(t, 2), this.old = new _c(t), this.reuseWalker = {
                skip: (e, t, n) => {
                    if (this.cache.add(e), e.isComposite()) return !1
                },
                enter: e => this.cache.add(e),
                leave: () => {},
                break: () => {}
            }
        }
        run(e, t) {
            let n = t && this.getCompositionContext(t.text);
            for (let r = 0, i = 0, a = 0;;) {
                let o = a < e.length ? e[a++] : null,
                    s = o ? o.fromA : this.old.root.length;
                if (s > r) {
                    let e = s - r;
                    this.cache.dir = -1, this.preserve(e, !a, !o), this.cache.dir = 1, r = s, i += e
                }
                if (!o) break;
                t && o.fromA <= t.range.fromA && o.toA >= t.range.toA ? (this.forward(o.fromA, t.range.fromA, t.range.fromA < t.range.toA ? 1 : -1), this.emit(i, t.range.fromB), this.builder.flushBuffer(), this.cache.clear(), this.builder.addComposition(t, n), this.text.skip(t.range.toB - t.range.fromB), this.forward(t.range.fromA, o.toA), this.emit(t.range.toB, o.toB)) : (this.forward(o.fromA, o.toA), this.emit(i, o.toB)), i = o.toB, r = o.toA
            }
            return this.builder.curLine && this.builder.endLine(), this.builder.root
        }
        preserve(e, t, n) {
            let r = tl(this.old),
                i = this.openMarks;
            this.old.advance(e, n ? 1 : -1, {
                skip: (e, t, n) => {
                    if (e.isWidget()) {
                        if (this.openWidget) this.builder.continueWidget(n - t);
                        else {
                            let a = n > 0 || t < e.length ? hc.of(e.widget, this.view, n - t, e.flags & 496, this.cache.maybeReuse(e)) : this.cache.reuse(e);
                            a.flags & 256 ? (a.flags &= -2, this.builder.addBlockWidget(a)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(a, r, i), i = r.length)
                        }
                    } else if (e.isText()) this.builder.ensureLine(null), !t && n == e.length && !this.cache.reused.has(e) ? this.builder.addText(e.text, r, i, this.cache.reuse(e)) : (this.cache.add(e), this.builder.addText(e.text.slice(t, n), r, i)), i = r.length;
                    else if (e.isLine()) e.flags &= -2, this.cache.reused.set(e, 1), this.builder.addLine(e);
                    else if (e instanceof gc) this.cache.add(e);
                    else if (e instanceof H) this.builder.ensureLine(null), this.builder.addMark(e, r, i), this.cache.reused.set(e, 1), i = r.length;
                    else return !1;
                    this.openWidget = !1
                },
                enter: e => {
                    e.isLine() ? this.builder.addLineStart(e.attrs, this.cache.maybeReuse(e)) : (this.cache.add(e), e instanceof H && r.unshift(e.mark)), this.openWidget = !1
                },
                leave: e => {
                    e.isLine() ? r.length &&= i = 0 : e instanceof H && (r.shift(), i = Math.min(i, r.length))
                },
                break: () => {
                    this.builder.addBreak(), this.openWidget = !1
                }
            }), this.text.skip(e)
        }
        emit(e, t) {
            let n = null,
                r = this.builder,
                i = -1,
                a = j.spans(this.decorations, e, t, {
                    point: (e, t, a, o, s, c) => {
                        if (a instanceof Si) {
                            if (this.disallowBlockEffectsFor[c]) {
                                if (a.block) throw RangeError(`Block decorations may not be specified via plugins`);
                                if (t > this.view.state.doc.lineAt(e).to) throw RangeError(`Decorations that replace line breaks may not be specified via plugins`)
                            }
                            if (i = o.length, s > o.length) r.continueWidget(t - e);
                            else {
                                let i = a.widget || (a.block ? rl.block : rl.inline),
                                    c = Tc(a),
                                    l = this.cache.findWidget(i, t - e, c) || hc.of(i, this.view, t - e, c);
                                a.block ? (a.startSide > 0 && r.addLineStartIfNotCovered(n), r.addBlockWidget(l)) : (r.ensureLine(n), r.addInlineWidget(l, o, s))
                            }
                            n = null
                        } else n = el(n, a);
                        t > e && this.text.skip(t - e)
                    },
                    span: (e, t, a, o) => {
                        for (let i = e; i < t;) {
                            let s = this.text.next(Math.min(512, t - i));
                            s == null ? (r.addLineStartIfNotCovered(n), r.addBreak(), i++) : (r.ensureLine(n), r.addText(s, a, i == e ? o : a.length), i += s.length), n = null
                        }
                        i = a.length
                    }
                });
            i > -1 && (this.openWidget = a > i), this.openWidget || r.addLineStartIfNotCovered(n), this.openMarks = a
        }
        forward(e, t, n = 1) {
            t - e <= 10 ? this.old.advance(t - e, n, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(t - e - 10, -1), this.old.advance(5, n, this.reuseWalker))
        }
        getCompositionContext(e) {
            let t = [],
                n = null;
            for (let r = e.parentNode;; r = r.parentNode) {
                let e = V.get(r);
                if (r == this.view.contentDOM) break;
                e instanceof H ? t.push(e) : e?.isLine() ? n = e : e instanceof uc || (r.nodeName == `DIV` && !n ? n = new dc(r, Ec) : n || t.push(H.of(new bi({
                    tagName: r.nodeName.toLowerCase(),
                    attributes: vi(r)
                }), r)))
            }
            return n ? {
                line: n,
                marks: t
            } : null
        }
    };

function wc(e, t) {
    let n = e => {
        for (let r of e.children)
            if ((t ? r.isText() : r.length) || n(r)) return !0;
        return !1
    };
    return n(e)
}

function Tc(e) {
    let t = e.isReplace ? (e.startSide < 0 ? 64 : 0) | (e.endSide > 0 ? 128 : 0) : e.startSide > 0 ? 32 : 16;
    return e.block && (t |= 256), t
}
var Ec = {
    class: `cm-line`
};

function el(e, t) {
    let n = t.spec.attributes,
        r = t.spec.class;
    return !n && !r || (e ||= {
        class: `cm-line`
    }, n && pi(n, e), r && (e.class += ` ` + r)), e
}

function tl(e) {
    let t = [];
    for (let n = e.parents.length; n > 1; n--) {
        let r = n == e.parents.length ? e.tile : e.parents[n].tile;
        r instanceof H && t.push(r.mark)
    }
    return t
}

function nl(e) {
    let t = V.get(e);
    return t && t.setDOM(e.cloneNode()), e
}
var rl = class extends yi {
    constructor(e) {
        super(), this.tag = e
    }
    eq(e) {
        return e.tag == this.tag
    }
    toDOM() {
        return document.createElement(this.tag)
    }
    updateDOM(e) {
        return e.nodeName.toLowerCase() == this.tag
    }
    get isHidden() {
        return !0
    }
};
rl.inline = new rl(`span`), rl.block = new rl(`div`);
var il = new class extends yi {
        toDOM() {
            return document.createElement(`br`)
        }
        get isHidden() {
            return !0
        }
        get editable() {
            return !0
        }
    },
    al = class extends yi {
        constructor(e) {
            super(), this.height = e
        }
        toDOM() {
            let e = document.createElement(`div`);
            return e.className = `cm-gap`, this.updateDOM(e), e
        }
        eq(e) {
            return e.height == this.height
        }
        updateDOM(e) {
            return e.style.height = this.height + `px`, !0
        }
        get editable() {
            return !0
        }
        get estimatedHeight() {
            return this.height
        }
        ignoreEvent() {
            return !1
        }
    },
    ol = class {
        constructor(e) {
            this.view = e, this.decorations = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = I.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new lc(e, e.contentDOM), this.updateInner([new ic(0, 0, 0, e.state.doc.length)], null)
        }
        update(e) {
            let t = e.changedRanges;
            this.minWidth > 0 && t.length && (t.every(({
                fromA: e,
                toA: t
            }) => t < this.minWidthFrom || e > this.minWidthTo) ? (this.minWidthFrom = e.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = e.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(e);
            let n = -1;
            this.view.inputState.composing >= 0 && !this.view.observer.editContext && (this.domChanged?.newSel ? n = this.domChanged.newSel.head : !_l(e.changes, this.hasComposition) && !e.selectionSet && (n = e.state.selection.main.head));
            let r = n > -1 ? ul(this.view, e.changes, n) : null;
            if (this.domChanged = null, this.hasComposition) {
                let {
                    from: n,
                    to: r
                } = this.hasComposition;
                t = new ic(n, r, e.changes.mapPos(n, -1), e.changes.mapPos(r, 1)).addToSet(t.slice())
            }
            this.hasComposition = r ? {
                from: r.range.fromB,
                to: r.range.toB
            } : null, (P.ie || P.chrome) && !r && e && e.state.doc.lines != e.startState.doc.lines && (this.forceSelection = !0);
            let i = this.decorations,
                a = this.blockWrappers;
            this.updateDeco();
            let o = pl(i, this.decorations, e.changes);
            o.length && (t = ic.extendWithRanges(t, o));
            let s = hl(a, this.blockWrappers, e.changes);
            return s.length && (t = ic.extendWithRanges(t, s)), r && !t.some(e => e.fromA <= r.range.fromA && e.toA >= r.range.toA) && (t = r.range.addToSet(t.slice())), this.tile.flags & 2 && t.length == 0 ? !1 : (this.updateInner(t, r), e.transactions.length && (this.lastUpdate = Date.now()), !0)
        }
        updateInner(e, t) {
            this.view.viewState.setMustMeasure();
            let {
                observer: n
            } = this.view;
            n.ignore(() => {
                if (t || e.length) {
                    let n = this.tile,
                        r = new Cc(this.view, n, this.blockWrappers, this.decorations, this.dynamicDecorationMap);
                    t && V.get(t.text) && r.cache.reused.set(V.get(t.text), 2), this.tile = r.run(e, t), sl(n, r.cache.reused)
                }
                this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + `px`, this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + `px` : ``;
                let r = P.chrome || P.ios ? {
                    node: n.selectionRange.focusNode,
                    written: !1
                } : void 0;
                this.tile.sync(r), r && (r.written || n.selectionRange.focusNode != r.node || !this.tile.dom.contains(r.node)) && (this.forceSelection = !0), this.tile.dom.style.height = ``
            });
            let r = [];
            if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
                for (let e of this.tile.children) e.isWidget() && e.widget instanceof al && r.push(e.dom);
            n.updateGaps(r)
        }
        updateEditContextFormatting(e) {
            this.editContextFormatting = this.editContextFormatting.map(e.changes);
            for (let t of e.transactions)
                for (let e of t.effects) e.is(fs) && (this.editContextFormatting = e.value)
        }
        updateSelection(e = !1, t = !1) {
            let {
                view: n
            } = this;
            (e || !n.observer.selectionRange.focusNode) && n.observer.readSelectionRange();
            let {
                dom: r
            } = this.tile, i = n.root.activeElement, a = i == r, o = !a && !(n.state.facet(ps) || r.tabIndex > -1) && ra(r, n.observer.selectionRange) && !(i && r.contains(i));
            if (!(a || t || o)) return;
            if (n.inputState.androidSelection > -1) {
                n.inputState.androidSelectionNeedsFlush = !0;
                return
            }
            let s = this.forceSelection;
            this.forceSelection = !1;
            let c = n.state.selection.main,
                l, u;
            if (c.empty ? u = l = this.inlineDOMNearPos(c.anchor, c.assoc || 1) : (u = this.inlineDOMNearPos(c.head, c.head == c.from ? 1 : -1), l = this.inlineDOMNearPos(c.anchor, c.anchor == c.from ? 1 : -1)), P.gecko && c.empty && !this.hasComposition && cl(l)) {
                let e = document.createTextNode(``);
                n.observer.ignore(() => l.node.insertBefore(e, l.node.childNodes[l.offset] || null)), l = u = new no(e, 0), s = !0
            }
            let d = n.observer.selectionRange;
            !s && d.focusNode && (aa(l.node, l.offset, d.anchorNode, d.anchorOffset) && aa(u.node, u.offset, d.focusNode, d.focusOffset) || this.suppressWidgetCursorChange(d, c)) || (n.observer.ignore(() => {
                P.android && P.chrome && r.contains(d.focusNode) && gl(d.focusNode, r) && (r.blur(), r.focus({
                    preventScroll: !0
                }));
                let e = ta(n.root);
                if (e) {
                    if (c.empty) {
                        if (P.gecko) {
                            let e = dl(l.node, l.offset);
                            if (e && e != 3) {
                                let t = (e == 1 ? eo : to)(l.node, l.offset);
                                t && (l = new no(t.node, t.offset))
                            }
                        }
                        e.collapse(l.node, l.offset), c.bidiLevel != null && e.caretBidiLevel !== void 0 && (e.caretBidiLevel = c.bidiLevel)
                    } else if (e.extend) {
                        e.collapse(l.node, l.offset);
                        try {
                            e.extend(u.node, u.offset)
                        } catch {}
                    } else {
                        let t = document.createRange();
                        c.anchor > c.head && ([l, u] = [u, l]), t.setEnd(u.node, u.offset), t.setStart(l.node, l.offset), e.removeAllRanges(), e.addRange(t)
                    }
                }
                o && n.root.activeElement == r && (r.blur(), i && i.focus())
            }), n.observer.setSelectionRange(l, u)), this.impreciseAnchor = l.precise ? null : new no(d.anchorNode, d.anchorOffset), this.impreciseHead = u.precise ? null : new no(d.focusNode, d.focusOffset)
        }
        suppressWidgetCursorChange(e, t) {
            return this.hasComposition && t.empty && aa(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset) && this.posFromDOM(e.focusNode, e.focusOffset) == t.head
        }
        enforceCursorAssoc() {
            if (this.hasComposition) return;
            let {
                view: e
            } = this, t = e.state.selection.main, n = ta(e.root), {
                anchorNode: r,
                anchorOffset: i
            } = e.observer.selectionRange;
            if (!n || !t.empty || !t.assoc || !n.modify) return;
            let a = this.lineAt(t.head, t.assoc);
            if (!a) return;
            let o = a.posAtStart;
            if (t.head == o || t.head == o + a.length) return;
            let s = this.coordsAt(t.head, -1),
                c = this.coordsAt(t.head, 1);
            if (!s || !c || s.bottom > c.top) return;
            let l = this.domAtPos(t.head + t.assoc, t.assoc);
            n.collapse(l.node, l.offset), n.modify(`move`, t.assoc < 0 ? `forward` : `backward`, `lineboundary`), e.observer.readSelectionRange();
            let u = e.observer.selectionRange;
            e.docView.posFromDOM(u.anchorNode, u.anchorOffset) != t.from && n.collapse(r, i)
        }
        posFromDOM(e, t) {
            let n = this.tile.nearest(e);
            if (!n) return this.tile.dom.compareDocumentPosition(e) & 2 ? 0 : this.view.state.doc.length;
            let r = n.posAtStart;
            if (n.isComposite()) {
                let i;
                if (e == n.dom) i = n.dom.childNodes[t];
                else {
                    let r = la(e) == 0 ? 0 : t == 0 ? -1 : 1;
                    for (;;) {
                        let t = e.parentNode;
                        if (t == n.dom) break;
                        r == 0 && t.firstChild != t.lastChild && (r = e == t.firstChild ? -1 : 1), e = t
                    }
                    i = r < 0 ? e : e.nextSibling
                }
                if (i == n.dom.firstChild) return r;
                for (; i && !V.get(i);) i = i.nextSibling;
                if (!i) return r + n.length;
                for (let e = 0, t = r;; e++) {
                    let r = n.children[e];
                    if (r.dom == i) return t;
                    t += r.length + r.breakAfter
                }
            } else if (n.isText()) return e == n.dom ? r + t : r + (t ? n.length : 0);
            else return r
        }
        domAtPos(e, t) {
            let {
                tile: n,
                offset: r
            } = this.tile.resolveBlock(e, t);
            return n.isWidget() ? n.domPosFor(r, t) : n.domIn(r, t)
        }
        inlineDOMNearPos(e, t) {
            let n, r = -1,
                i = !1,
                a, o = -1,
                s = !1;
            return this.tile.blockTiles((t, c) => {
                if (t.isWidget()) {
                    if (t.flags & 32 && c >= e) return !0;
                    t.flags & 16 && (i = !0)
                } else {
                    let l = c + t.length;
                    if (c <= e && (n = t, r = e - c, i = l < e), l >= e && !a && (a = t, o = e - c, s = c > e), c > e && a) return !0
                }
            }), !n && !a ? this.domAtPos(e, t) : (i && a ? n = null : s && n && (a = null), n && t < 0 || !a ? n.domIn(r, t) : a.domIn(o, t))
        }
        coordsAt(e, t, n) {
            let {
                tile: r,
                offset: i
            } = this.tile.resolveBlock(e, t);
            return r.isWidget() ? r.widget instanceof al ? null : r.coordsInWidget(i, t, !0) : r.coordsIn(i, t, n)
        }
        lineAt(e, t) {
            let {
                tile: n
            } = this.tile.resolveBlock(e, t);
            return n.isLine() ? n : null
        }
        coordsForChar(e) {
            let {
                tile: t,
                offset: n
            } = this.tile.resolveBlock(e, 1);
            if (!t.isLine()) return null;

            function r(e, t) {
                if (e.isComposite())
                    for (let n of e.children) {
                        if (n.length >= t) {
                            let e = r(n, t);
                            if (e) return e
                        }
                        if ((t -= n.length) < 0) break
                    } else if (e.isText() && t < e.length) {
                        let n = S(e.text, t);
                        if (n == t) return null;
                        let r = Sa(e.dom, t, n).getClientRects();
                        for (let e = 0; e < r.length; e++) {
                            let t = r[e];
                            if (e == r.length - 1 || t.top < t.bottom && t.left < t.right) return t
                        }
                    }
                return null
            }
            return r(t, n)
        }
        measureVisibleLineHeights(e) {
            let t = [],
                {
                    from: n,
                    to: r
                } = e,
                i = this.view.contentDOM.clientWidth,
                a = i > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
                o = -1,
                s = this.view.textDirection == R.LTR,
                c = 0,
                l = (e, u, d) => {
                    for (let f = 0; f < e.children.length && !(u > r); f++) {
                        let r = e.children[f],
                            p = u + r.length,
                            m = r.dom.getBoundingClientRect(),
                            {
                                height: h
                            } = m;
                        if (d && !f && (c += m.top - d.top), r instanceof uc) p > n && l(r, u, m);
                        else if (u >= n && (c > 0 && t.push(-c), t.push(h + c), c = 0, a)) {
                            let e = r.dom.lastChild,
                                t = e ? ia(e) : [];
                            if (t.length) {
                                let e = t[t.length - 1],
                                    n = s ? e.right - m.left : m.right - e.left;
                                n > o && (o = n, this.minWidth = i, this.minWidthFrom = u, this.minWidthTo = p)
                            }
                        }
                        d && f == e.children.length - 1 && (c += d.bottom - m.bottom), u = p + r.breakAfter
                    }
                };
            return l(this.tile, 0, null), t
        }
        textDirectionAt(e) {
            let {
                tile: t
            } = this.tile.resolveBlock(e, 1);
            return getComputedStyle(t.dom).direction == `rtl` ? R.RTL : R.LTR
        }
        measureTextSize() {
            let e = this.tile.blockTiles(e => {
                if (e.isLine() && e.children.length && e.length <= 20) {
                    let t = 0,
                        n;
                    for (let r of e.children) {
                        if (!r.isText() || /[^ -~]/.test(r.text)) return;
                        let e = ia(r.dom);
                        if (e.length != 1) return;
                        t += e[0].width, n = e[0].height
                    }
                    if (t) return {
                        lineHeight: e.dom.getBoundingClientRect().height,
                        charWidth: t / e.length,
                        textHeight: n
                    }
                }
            });
            if (e) return e;
            let t = document.createElement(`div`),
                n, r, i;
            return t.className = `cm-line`, t.style.width = `99999px`, t.style.position = `absolute`, t.textContent = `abc def ghi jkl mno pqr stu`, this.view.observer.ignore(() => {
                this.tile.dom.appendChild(t);
                let e = ia(t.firstChild)[0];
                n = t.getBoundingClientRect().height, r = e && e.width ? e.width / 27 : 7, i = e && e.height ? e.height : n, t.remove()
            }), {
                lineHeight: n,
                charWidth: r,
                textHeight: i
            }
        }
        computeBlockGapDeco() {
            let e = [],
                t = this.view.viewState;
            for (let n = 0, r = 0;; r++) {
                let i = r == t.viewports.length ? null : t.viewports[r],
                    a = i ? i.from - 1 : this.view.state.doc.length;
                if (a > n) {
                    let r = (t.lineBlockAt(a).bottom - t.lineBlockAt(n).top) / this.view.scaleY;
                    e.push(I.replace({
                        widget: new al(r),
                        block: !0,
                        inclusive: !0,
                        isBlockGap: !0
                    }).range(n, a))
                }
                if (!i) break;
                n = i.to + 1
            }
            return I.set(e)
        }
        updateDeco() {
            let e = 1,
                t = this.view.state.facet(bs).map(t => (this.dynamicDecorationMap[e++] = typeof t == `function`) ? t(this.view) : t),
                n = !1,
                r = this.view.state.facet(Ss).map((e, t) => {
                    let r = typeof e == `function`;
                    return r && (n = !0), r ? e(this.view) : e
                });
            for (r.length && (this.dynamicDecorationMap[e++] = n, t.push(j.join(r))), this.decorations = [this.editContextFormatting, ...t, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; e < this.decorations.length;) this.dynamicDecorationMap[e++] = !1;
            this.blockWrappers = this.view.state.facet(xs).map(e => typeof e == `function` ? e(this.view) : e)
        }
        scrollIntoView(e) {
            if (e.isSnapshot) {
                let t = this.view.viewState.lineBlockAt(e.range.head);
                this.view.scrollDOM.scrollTop = t.top - e.yMargin, this.view.scrollDOM.scrollLeft = e.xMargin;
                return
            }
            for (let t of this.view.state.facet(ls)) try {
                if (t(this.view, e.range, e)) return !0
            } catch (e) {
                B(this.view.state, e, `scroll handler`)
            }
            let {
                range: t
            } = e, n = this.coordsAt(t.head, t.assoc || (t.head > t.anchor ? -1 : 1)), r;
            if (!n) return;
            !t.empty && (r = this.coordsAt(t.anchor, t.anchor > t.head ? -1 : 1)) && (n = {
                left: Math.min(n.left, r.left),
                top: Math.min(n.top, r.top),
                right: Math.max(n.right, r.right),
                bottom: Math.max(n.bottom, r.bottom)
            });
            let {
                offsetWidth: i,
                offsetHeight: a
            } = this.view.scrollDOM;
            if (ma(this.view.scrollDOM, n, nc(this.view), t.head < t.anchor ? -1 : 1, e.x, e.y, Math.max(Math.min(e.xMargin, i), -i), Math.max(Math.min(e.yMargin, a), -a), this.view.textDirection == R.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (n.top > window.visualViewport.offsetTop + window.visualViewport.height || n.bottom < window.visualViewport.offsetTop)) {
                let e = this.view.docView.lineAt(t.head, 1);
                if (e) {
                    let t = _a(e.dom);
                    e.dom.scrollIntoView({
                        block: `nearest`
                    }), va(t, !1)
                }
            }
        }
        lineHasWidget(e) {
            let t = e => e.isWidget() || e.children.some(t);
            return t(this.tile.resolveBlock(e, 1).tile)
        }
        destroy() {
            sl(this.tile)
        }
    };

function sl(e, t) {
    let n = t?.get(e);
    if (n != 1) {
        n ?? e.destroy();
        for (let n of e.children) sl(n, t)
    }
}

function cl(e) {
    return L(e.node) && e.node.firstChild && (e.offset == 0 || e.node.childNodes[e.offset - 1].contentEditable == `false`) && (e.offset == e.node.childNodes.length || e.node.childNodes[e.offset].contentEditable == `false`)
}

function ll(e, t) {
    let n = e.observer.selectionRange;
    if (!n.focusNode) return null;
    let r = eo(n.focusNode, n.focusOffset),
        i = to(n.focusNode, n.focusOffset),
        a = r || i;
    if (i && r && i.node != r.node) {
        let t = V.get(i.node);
        if (!t || t.isText() && t.text != i.node.nodeValue) a = i;
        else if (e.docView.lastCompositionAfterCursor) {
            let e = V.get(r.node);
            !e || e.isText() && e.text != r.node.nodeValue || (a = i)
        }
    }
    if (e.docView.lastCompositionAfterCursor = a != r, !a) return null;
    let o = t - a.offset;
    return {
        from: o,
        to: o + a.node.nodeValue.length,
        node: a.node
    }
}

function ul(e, t, n) {
    let r = ll(e, n);
    if (!r) return null;
    let {
        node: i,
        from: a,
        to: o
    } = r, s = i.nodeValue;
    if (/[\n\r]/.test(s) || e.state.doc.sliceString(r.from, r.to) != s) return null;
    let c = t.invertedDesc;
    return {
        range: new ic(c.mapPos(a), c.mapPos(o), a, o),
        text: i
    }
}

function dl(e, t) {
    return L(e) ? (t && e.childNodes[t - 1].contentEditable == `false` ? 1 : 0) | (t < e.childNodes.length && e.childNodes[t].contentEditable == `false` ? 2 : 0) : 0
}
var fl = class {
    constructor() {
        this.changes = []
    }
    compareRange(e, t) {
        Ti(e, t, this.changes)
    }
    comparePoint(e, t) {
        Ti(e, t, this.changes)
    }
    boundChange(e) {
        Ti(e, e, this.changes)
    }
};

function pl(e, t, n) {
    let r = new fl;
    return j.compare(e, t, n, r), r.changes
}
var ml = class {
    constructor() {
        this.changes = []
    }
    compareRange(e, t) {
        Ti(e, t, this.changes)
    }
    comparePoint() {}
    boundChange(e) {
        Ti(e, e, this.changes)
    }
};

function hl(e, t, n) {
    let r = new ml;
    return j.compare(e, t, n, r), r.changes
}

function gl(e, t) {
    for (let n = e; n && n != t; n = n.assignedSlot || n.parentNode)
        if (L(n) && n.contentEditable == `false`) return !0;
    return !1
}

function _l(e, t) {
    let n = !1;
    return t && e.iterChangedRanges((e, r) => {
        e < t.to && r > t.from && (n = !0)
    }), n
}

function vl(e, t, n = 1) {
    let r = e.charCategorizer(t),
        i = e.doc.lineAt(t),
        a = t - i.from;
    if (i.length == 0) return E.cursor(t);
    a == 0 ? n = 1 : a == i.length && (n = -1);
    let o = a,
        s = a;
    n < 0 ? o = S(i.text, a, !1) : s = S(i.text, a);
    let c = r(i.text.slice(o, s));
    for (; o > 0;) {
        let e = S(i.text, o, !1);
        if (r(i.text.slice(e, o)) != c) break;
        o = e
    }
    for (; s < i.length;) {
        let e = S(i.text, s);
        if (r(i.text.slice(s, e)) != c) break;
        s = e
    }
    return E.undirectionalRange(o + i.from, s + i.from)
}

function yl(e, t, n, r, i) {
    let a = Math.round((r - t.left) * e.defaultCharacterWidth);
    if (e.lineWrapping && n.height > e.defaultLineHeight * 1.5) {
        let t = e.viewState.heightOracle.textHeight,
            r = Math.floor((i - n.top - (e.defaultLineHeight - t) * .5) / t);
        a += r * e.viewState.heightOracle.lineLength
    }
    let o = e.state.sliceDoc(n.from, n.to);
    return n.from + hr(o, a, e.state.tabSize)
}

function bl(e, t, n) {
    let r = e.lineBlockAt(t);
    if (Array.isArray(r.type)) {
        let e;
        for (let i of r.type) {
            if (i.from > t) break;
            if (!(i.to < t)) {
                if (i.from < t && i.to > t) return i;
                (!e || i.type == F.Text && (e.type != i.type || (n < 0 ? i.from < t : i.to > t))) && (e = i)
            }
        }
        return e || r
    }
    return r
}

function xl(e, t, n, r) {
    let i = bl(e, t.head, t.assoc || -1),
        a = !r || i.type != F.Text || !(e.lineWrapping || i.widgetLineBreaks) ? null : e.coordsAtPos(t.assoc < 0 && t.head > i.from ? t.head - 1 : t.head);
    if (a) {
        let t = e.dom.getBoundingClientRect(),
            r = e.textDirectionAt(i.from),
            o = e.posAndSideAtCoords({
                x: n == (r == R.LTR) ? t.right - 1 : t.left + 1,
                y: (a.top + a.bottom) / 2
            });
        if (o) return E.cursor(o.pos, o.assoc)
    }
    return E.cursor(n ? i.to : i.from, n ? 1 : -1)
}

function Sl(e, t, n, r) {
    let i = e.state.doc.lineAt(t.head),
        a = e.bidiSpans(i),
        o = e.textDirectionAt(i.from);
    for (let s = t, c = null;;) {
        let t = Co(i, a, o, s, n),
            l = So;
        if (!t) {
            if (i.number == (n ? e.state.doc.lines : 1)) return s;
            l = `
`, i = e.state.doc.line(i.number + (n ? 1 : -1)), a = e.bidiSpans(i), t = n ? E.cursor(i.from, -1) : E.cursor(i.to, 1)
        }
        if (!c) {
            if (!r) return t;
            c = r(l)
        } else if (!c(l)) return s;
        s = t
    }
}

function Cl(e, t, n) {
    let r = e.state.charCategorizer(t),
        i = r(n);
    return e => {
        let t = r(e);
        return i == _n.Space && (i = t), i == t
    }
}

function wl(e, t, n, r) {
    let i = t.head,
        a = n ? 1 : -1;
    if (i == (n ? e.state.doc.length : 0)) return E.cursor(i, t.assoc);
    let o = t.goalColumn,
        s, c = e.contentDOM.getBoundingClientRect(),
        l = e.coordsAtPos(i, t.assoc || ((t.empty ? n : t.head == t.from) ? 1 : -1)),
        u = e.documentTop;
    if (l) o ??= l.left - c.left, s = a < 0 ? l.top : l.bottom;
    else {
        let t = e.viewState.lineBlockAt(i);
        o ??= Math.min(c.right - c.left, e.defaultCharacterWidth * (i - t.from)), s = (a < 0 ? t.top : t.bottom) + u
    }
    let d = c.left + o,
        f = e.viewState.heightOracle.textHeight >> 1,
        p = r ?? f;
    for (let t = 0;; t += f) {
        let r = s + (p + t) * a,
            i = nu(e, {
                x: d,
                y: r
            }, !1, a);
        if (n ? r > c.bottom : r < c.top) return E.cursor(i.pos, i.assoc);
        let l = e.coordsAtPos(i.pos, i.assoc),
            u = l ? (l.top + l.bottom) / 2 : 0;
        if (!l || (n ? u > s : u < s)) return E.cursor(i.pos, i.assoc, void 0, o)
    }
}

function Tl(e, t, n) {
    for (;;) {
        let r = 0;
        for (let i of e) i.between(t - 1, t + 1, (e, i, a) => {
            if (t > e && t < i) {
                let a = r || n || (t - e < i - t ? -1 : 1);
                t = a < 0 ? e : i, r = a
            }
        });
        if (!r) return t
    }
}

function El(e, t) {
    let n = null;
    for (let r = 0; r < t.ranges.length; r++) {
        let i = t.ranges[r],
            a = null;
        if (i.empty) {
            let t = Tl(e, i.from, 0);
            t != i.from && (a = E.cursor(t, -1))
        } else {
            let t = Tl(e, i.from, -1),
                n = Tl(e, i.to, 1);
            (t != i.from || n != i.to) && (a = i.undirectional ? E.undirectionalRange(i.from, i.to) : E.range(i.from == i.anchor ? t : n, i.from == i.head ? t : n))
        }
        a && (n ||= t.ranges.slice(), n[r] = a)
    }
    return n ? E.create(n, t.mainIndex) : t
}

function eu(e, t, n) {
    let r = Tl(e.state.facet(Cs).map(t => t(e)), n.from, t.head > n.from ? -1 : 1);
    return r == n.from ? n : E.cursor(r, r < n.from ? 1 : -1)
}
var tu = class {
    constructor(e, t) {
        this.pos = e, this.assoc = t
    }
};

function nu(e, t, n, r) {
    let i = e.contentDOM.getBoundingClientRect(),
        a = i.top + e.viewState.paddingTop,
        {
            x: o,
            y: s
        } = t,
        c = s - a,
        l;
    for (;;) {
        if (c < 0) return new tu(0, 1);
        if (c > e.viewState.docHeight) return new tu(e.state.doc.length, -1);
        if (l = e.elementAtHeight(c), r == null) break;
        if (l.type == F.Text) {
            if (r < 0 ? l.to < e.viewport.from : l.from > e.viewport.to) break;
            let t = e.docView.coordsAt(r < 0 ? l.from : l.to, r > 0 ? -1 : 1);
            if (t && (r < 0 ? t.top <= c + a : t.bottom >= c + a)) break
        }
        let t = e.viewState.heightOracle.textHeight / 2;
        c = r > 0 ? l.bottom + t : l.top - t
    }
    if (e.viewport.from >= l.to || e.viewport.to <= l.from) {
        if (n) return null;
        if (l.type == F.Text) {
            let t = yl(e, i, l, o, s);
            return new tu(t, t == l.from ? 1 : -1)
        }
    }
    if (l.type != F.Text) return c < (l.top + l.bottom) / 2 ? new tu(l.from, 1) : new tu(l.to, -1);
    let u = e.docView.lineAt(l.from, 2);
    return u && u.length == l.length || (u = e.docView.lineAt(l.from, -2)), new ru(e, o, s, e.textDirectionAt(l.from)).scanTile(u, l.from)
}
var ru = class {
        constructor(e, t, n, r) {
            this.view = e, this.x = t, this.y = n, this.baseDir = r, this.line = null, this.spans = null
        }
        bidiSpansAt(e) {
            return (!this.line || this.line.from > e || this.line.to < e) && (this.line = this.view.state.doc.lineAt(e), this.spans = this.view.bidiSpans(this.line)), this
        }
        baseDirAt(e, t) {
            let {
                line: n,
                spans: r
            } = this.bidiSpansAt(e);
            return r[po.find(r, e - n.from, -1, t)].level == this.baseDir
        }
        dirAt(e, t) {
            let {
                line: n,
                spans: r
            } = this.bidiSpansAt(e);
            return r[po.find(r, e - n.from, -1, t)].dir
        }
        bidiIn(e, t) {
            let {
                spans: n,
                line: r
            } = this.bidiSpansAt(e);
            return n.length > 1 || n.length && (n[0].level != this.baseDir || n[0].to + r.from < t)
        }
        scan(e, t, n = !1) {
            let r = 0,
                i = e.length - 1,
                a = new Set,
                o = this.bidiIn(e[0], e[i]),
                s, c, l = -1,
                u = 1e9,
                d;
            for (; r < i;) {
                let n = i - r,
                    f = r + i >> 1;
                e: if (a.has(f)) {
                    for (let e = 1; e < n; e++) {
                        let t = f + e;
                        if (t >= i && (t -= n), !a.has(t)) {
                            f = t;
                            break e
                        }
                    }
                    break
                }
                a.add(f);
                let p = t(f),
                    m = 0;
                if (p)
                    for (let e = 0; e < p.length; e++) {
                        let t = p[e];
                        if (!(t.width == 0 && p.length > 1)) {
                            if (t.bottom < this.y)(!s || s.bottom < t.bottom) && (s = t), m = 1;
                            else if (t.top > this.y)(!c || c.top > t.top) && (c = t), m = -1;
                            else {
                                let e = t.left > this.x ? this.x - t.left : t.right < this.x ? this.x - t.right : 0,
                                    n = Math.abs(e);
                                n < u && (l = f, u = n, d = t), e && (m = e < 0 == (this.baseDir == R.LTR) ? -1 : 1)
                            }
                        }
                    }
                m == -1 && (!o || this.baseDirAt(e[f], 1)) ? i = f : m == 1 && (!o || this.baseDirAt(e[f + 1], -1)) && (r = f + 1)
            }
            if (!d) {
                if (!c && !s) return {
                    i: 0,
                    after: !1
                };
                let n = s && (!c || this.y - s.bottom < c.top - this.y) ? s : c;
                return this.y = (n.top + n.bottom) / 2, this.scan(e, t, !0)
            }
            if (u && !n) {
                let {
                    top: n,
                    bottom: r
                } = d;
                if (s && s.bottom > (n + n + r) / 3) return this.y = s.bottom - 1, this.scan(e, t, !0);
                if (c && c.top < (n + r + r) / 3) return this.y = c.top + 1, this.scan(e, t, !0)
            }
            let f = (o ? this.dirAt(e[l], 1) : this.baseDir) == R.LTR;
            return {
                i: l,
                after: this.x > (d.left + d.right) / 2 == f
            }
        }
        scanText(e, t) {
            let n = [];
            for (let r = 0; r < e.length; r = S(e.text, r)) n.push(t + r);
            n.push(t + e.length);
            let r = this.scan(n, r => {
                let i = n[r] - t,
                    a = n[r + 1] - t;
                return Sa(e.dom, i, a).getClientRects()
            });
            return r.after ? new tu(n[r.i + 1], -1) : new tu(n[r.i], 1)
        }
        scanTile(e, t) {
            if (!e.length) return new tu(t, 1);
            if (e.children.length == 1) {
                let n = e.children[0];
                if (n.isText()) return this.scanText(n, t);
                if (n.isComposite()) return this.scanTile(n, t)
            }
            let n = [t];
            for (let r = 0, i = t; r < e.children.length; r++) n.push(i += e.children[r].length);
            let r = this.scan(n, t => {
                    let n = e.children[t];
                    return n.flags & 48 ? null : (L(n.dom) ? n.dom : Sa(n.dom, 0, n.length)).getClientRects()
                }),
                i = e.children[r.i],
                a = n[r.i];
            return i.isText() ? this.scanText(i, a) : i.isComposite() ? this.scanTile(i, a) : r.after ? new tu(n[r.i + 1], -1) : new tu(a, 1)
        }
    },
    iu = `￿`,
    au = class {
        constructor(e, t) {
            this.points = e, this.text = ``, this.afterBreak = !0, this.lineSeparator = t.state.facet(A.lineSeparator)
        }
        append(e) {
            this.text += e, e.length && (this.afterBreak = !1)
        }
        lineBreak() {
            this.text += iu, this.afterBreak = !0
        }
        readRange(e, t, n) {
            for (let r = e; r;)
                if (t) {
                    let e = r.nextSibling;
                    if (!e) {
                        r = r.parentNode;
                        let e = V.get(r);
                        if (e && !e.parent) break;
                        this.findPointAtEnd(r), (e ? e.breakAfter : sa(r)) && !su(r, n) && this.lineBreak()
                    } else if (e == n) break;
                    else r = e, t = !1
                } else {
                    this.findPointBefore(r);
                    let e = V.get(r),
                        i = e && e.overrideDOMText;
                    if (i != null) {
                        this.findPointInside(r, i.length);
                        for (let e = i.iter(); !e.next().done;) e.lineBreak ? this.lineBreak() : this.append(e.value)
                    } else if (ea(r)) this.readTextNode(r);
                    else if (r.nodeName == `BR`) r.nextSibling && this.lineBreak();
                    else if (L(r)) {
                        (e ? e.isBlock() : sa(r)) && !this.afterBreak && this.lineBreak();
                        let t = r.firstChild;
                        if (t) {
                            if (t == n) break;
                            r = t;
                            continue
                        }(e ? e.breakAfter : sa(r) && !su(r, n)) && this.lineBreak()
                    }
                    t = !0
                }
            return this
        }
        readTextNode(e) {
            let t = e.nodeValue;
            for (let n of this.points) n.node == e && (n.pos = this.text.length + Math.min(n.offset, t.length));
            for (let n = 0, r = this.lineSeparator ? null : /\r\n?|\n/g;;) {
                let i = -1,
                    a = 1,
                    o;
                if (this.lineSeparator ? (i = t.indexOf(this.lineSeparator, n), a = this.lineSeparator.length) : (o = r.exec(t)) && (i = o.index, a = o[0].length), this.append(t.slice(n, i < 0 ? t.length : i)), i < 0) break;
                if (this.lineBreak(), a > 1)
                    for (let t of this.points) t.node == e && t.pos > this.text.length && (t.pos -= a - 1);
                n = i + a
            }
        }
        findPointBefore(e) {
            let t = e.parentNode;
            for (let n of this.points) n.node == t && t.childNodes[n.offset] == e && (n.pos = this.text.length)
        }
        findPointAtEnd(e) {
            for (let t of this.points) t.node == e && t.offset == e.childNodes.length && (t.pos = this.text.length)
        }
        findPointInside(e, t) {
            for (let n of this.points)(ea(e) ? n.node == e : e.contains(n.node)) && (n.pos = this.text.length + (ou(e, n.node, n.offset) ? t : 0))
        }
    };

function ou(e, t, n) {
    for (;;) {
        if (!t || n < la(t)) return !1;
        if (t == e) return !0;
        n = oa(t) + 1, t = t.parentNode
    }
}

function su(e, t) {
    let n;
    for (let r = e.nextSibling; r && e != t; r = r.nextSibling) {
        let t = V.get(e);
        if (!t?.isWidget()) return !1;
        t && (n ||= []).push(t)
    }
    if (n) {
        for (let e of n)
            if (e.overrideDOMText?.length) return !1
    }
    return !0
}
var cu = class {
        constructor(e, t) {
            this.node = e, this.offset = t, this.pos = -1
        }
    },
    lu = class {
        constructor(e, t, n, r) {
            this.typeOver = r, this.bounds = null, this.text = ``, this.domChanged = t > -1;
            let {
                impreciseHead: i,
                impreciseAnchor: a
            } = e.docView, o = e.state.selection;
            if (e.state.readOnly && t > -1) this.newSel = null;
            else if (t > -1 && (this.bounds = uu(e.docView.tile, t, n))) {
                let t = i || a ? [] : hu(e),
                    n = new au(t, e);
                this.bounds.startDOM ? n.readRange(this.bounds.startDOM, !0, this.bounds.endDOM) : e.contentDOM.firstChild && n.readRange(e.contentDOM.firstChild, !1, this.bounds.endDOM), this.text = n.text, this.newSel = gu(t, this.bounds.from)
            } else {
                let t = e.observer.selectionRange,
                    n = i && i.node == t.focusNode && i.offset == t.focusOffset || !na(e.contentDOM, t.focusNode) ? o.main.head : e.docView.posFromDOM(t.focusNode, t.focusOffset),
                    r = a && a.node == t.anchorNode && a.offset == t.anchorOffset || !na(e.contentDOM, t.anchorNode) ? o.main.anchor : e.docView.posFromDOM(t.anchorNode, t.anchorOffset),
                    s = e.viewport;
                if ((P.ios || P.chrome) && n != r && Math.min(n, r) <= o.main.from && Math.max(n, r) >= o.main.to && (s.from > 0 || s.to < e.state.doc.length)) {
                    let t = Math.min(n, r),
                        i = Math.max(n, r),
                        a = s.from - t,
                        o = s.to - i;
                    a != 0 && a != 1 && t != 0 || o != 0 && o != -1 && i != e.state.doc.length || (n = 0, r = e.state.doc.length)
                }
                if (e.inputState.composing > -1 && o.ranges.length > 1) this.newSel = o.replaceRange(E.range(r, n));
                else if (e.lineWrapping && r == n && !(o.main.empty && o.main.head == n) && e.inputState.lastTouchTime > Date.now() - 100) {
                    let t = e.coordsAtPos(n, -1),
                        r = 0;
                    t && (r = e.inputState.lastTouchY <= t.bottom ? -1 : 1), this.newSel = E.create([E.cursor(n, r)])
                } else this.newSel = E.single(r, n)
            }
        }
    };

function uu(e, t, n) {
    let r = null,
        i = null,
        a = (e, o) => {
            for (let s = 0; s < e.children.length && !i; s++) {
                let c = e.children[s],
                    l = o + c.length;
                c.dom.parentNode == e.dom && (l < t ? r = c : o > n ? i = c : (o < t || l > n) && a(c, o)), o = l + c.breakAfter
            }
        };
    return a(e, 0), {
        from: r ? r.posAtEnd + r.breakAfter : 0,
        to: i ? i.posAtStart : e.length,
        startDOM: r ? r.dom : null,
        endDOM: i ? i.dom : null
    }
}

function du(e, t) {
    let n, {
            newSel: r
        } = t,
        {
            state: i
        } = e,
        a = i.selection.main,
        o = e.inputState.lastKeyTime > Date.now() - 100 ? e.inputState.lastKeyCode : -1;
    if (t.bounds) {
        let {
            from: e,
            to: r
        } = t.bounds, s = a.from, c = null;
        (o === 8 || P.android && t.text.length < r - e) && (s = a.to, c = `end`);
        let l = i.doc.sliceString(e, r, iu),
            u, d;
        !a.empty && a.from >= e && a.to <= r && (t.typeOver || l != t.text) && l.slice(0, a.from - e) == t.text.slice(0, a.from - e) && l.slice(a.to - e) == t.text.slice(u = t.text.length - (l.length - (a.to - e))) ? n = {
            from: a.from,
            to: a.to,
            insert: x.of(t.text.slice(a.from - e, u).split(iu))
        } : (d = mu(l, t.text, s - e, c)) && (P.chrome && o == 13 && d.toB == d.from + 2 && t.text.slice(d.from, d.toB) == `￿￿` && d.toB--, n = {
            from: e + d.from,
            to: e + d.toA,
            insert: x.of(t.text.slice(d.from, d.toB).split(iu))
        })
    } else r && (!e.hasFocus && i.facet(ps) || _u(r, a)) && (r = null);
    if (!n && !r) return !1;
    if ((P.mac || P.android) && n && n.from == n.to && n.from == a.head - 1 && /^\. ?$/.test(n.insert.toString()) && e.contentDOM.getAttribute(`autocorrect`) == `off` ? (r && n.insert.length == 2 && (r = E.single(r.main.anchor - 1, r.main.head - 1)), n = {
            from: n.from,
            to: n.to,
            insert: x.of([n.insert.toString().replace(`.`, ` `)])
        }) : i.doc.lineAt(a.from).to < a.to && e.docView.lineHasWidget(a.to) && e.inputState.insertingTextAt > Date.now() - 50 ? n = {
            from: a.from,
            to: a.to,
            insert: i.toText(e.inputState.insertingText)
        } : P.chrome && n && n.from == n.to && n.from == a.head && n.insert.toString() == `
 ` && e.lineWrapping && (r &&= E.single(r.main.anchor - 1, r.main.head - 1), n = {
            from: a.from,
            to: a.to,
            insert: x.of([` `])
        }), n) return fu(e, n, r, o);
    if (r && !_u(r, a)) {
        let t = !1,
            n = `select`;
        return e.inputState.lastSelectionTime > Date.now() - 50 && (e.inputState.lastSelectionOrigin == `select` && (t = !0), (n = e.inputState.lastSelectionOrigin) == `select.pointer` && (r = El(i.facet(Cs).map(t => t(e)), r))), e.dispatch({
            selection: r,
            scrollIntoView: t,
            userEvent: n
        }), !0
    }
    return !1
}

function fu(e, t, n, r = -1) {
    if (P.ios && e.inputState.flushIOSKey(t)) return !0;
    let i = e.state.selection.main;
    if (P.android && (t.to == i.to && (t.from == i.from || t.from == i.from - 1 && e.state.sliceDoc(t.from, i.from) == ` `) && t.insert.length == 1 && t.insert.lines == 2 && Ca(e.contentDOM, `Enter`, 13) || (t.from == i.from - 1 && t.to == i.to && t.insert.length == 0 || r == 8 && t.insert.length < t.to - t.from && t.to > i.head) && Ca(e.contentDOM, `Backspace`, 8) || t.from == i.from && t.to == i.to + 1 && t.insert.length == 0 && Ca(e.contentDOM, `Delete`, 46))) return !0;
    let a = t.insert.toString();
    e.inputState.composing >= 0 && e.inputState.composing++;
    let o, s = () => o ||= pu(e, t, n);
    return e.state.facet(rs).some(n => n(e, t.from, t.to, a, s)) || e.dispatch(s()), !0
}

function pu(e, t, n) {
    let r, i = e.state,
        a = i.selection.main,
        o = -1;
    if (t.from == t.to && t.from < a.from || t.from > a.to) {
        let n = t.from < a.from ? -1 : 1,
            r = n < 0 ? a.from : a.to,
            s = Tl(i.facet(Cs).map(t => t(e)), r, n);
        t.from == s && (o = s)
    }
    if (o > -1) r = {
        changes: t,
        selection: E.cursor(t.from + t.insert.length, -1)
    };
    else if (t.from >= a.from && t.to <= a.to && t.to - t.from >= (a.to - a.from) / 3 && (!n || n.main.empty && n.main.from == t.from + t.insert.length) && e.inputState.composing < 0) {
        let n = a.from < t.from ? i.sliceDoc(a.from, t.from) : ``,
            o = a.to > t.to ? i.sliceDoc(t.to, a.to) : ``;
        r = i.replaceSelection(e.state.toText(n + t.insert.sliceString(0, void 0, e.state.lineBreak) + o))
    } else {
        let o = i.changes(t),
            s = n && n.main.to <= o.newLength ? n.main : void 0;
        if (i.selection.ranges.length > 1 && (e.inputState.composing >= 0 || e.inputState.compositionPendingChange) && t.to <= a.to + 10 && t.to >= a.to - 10) {
            let c = e.state.sliceDoc(t.from, t.to),
                l, u = n && ll(e, n.main.head);
            if (u) {
                let e = t.insert.length - (t.to - t.from);
                l = {
                    from: u.from,
                    to: u.to - e
                }
            } else l = e.state.doc.lineAt(a.head);
            let d = a.to - t.to;
            r = i.changeByRange(n => {
                if (n.from == a.from && n.to == a.to) return {
                    changes: o,
                    range: s || n.map(o)
                };
                let r = n.to - d,
                    u = r - c.length;
                if (e.state.sliceDoc(u, r) != c || r >= l.from && u <= l.to) return {
                    range: n
                };
                let f = i.changes({
                        from: u,
                        to: r,
                        insert: t.insert
                    }),
                    p = n.to - a.to;
                return {
                    changes: f,
                    range: s ? E.range(Math.max(0, s.anchor + p), Math.max(0, s.head + p)) : n.map(f)
                }
            })
        } else r = {
            changes: o,
            selection: s && i.selection.replaceRange(s)
        }
    }
    let s = `input.type`;
    return (e.composing || e.inputState.compositionPendingChange && e.inputState.compositionEndedAt > Date.now() - 50) && (e.inputState.compositionPendingChange = !1, s += `.compose`, e.inputState.compositionFirstChange && (s += `.start`, e.inputState.compositionFirstChange = !1)), i.update(r, {
        userEvent: s,
        scrollIntoView: !0
    })
}

function mu(e, t, n, r) {
    let i = Math.min(e.length, t.length),
        a = 0;
    for (; a < i && e.charCodeAt(a) == t.charCodeAt(a);) a++;
    if (a == i && e.length == t.length) return null;
    let o = e.length,
        s = t.length;
    for (; o > 0 && s > 0 && e.charCodeAt(o - 1) == t.charCodeAt(s - 1);) o--, s--;
    if (r == `end`) {
        let e = Math.max(0, a - Math.min(o, s));
        n -= o + e - a
    }
    if (o < a && e.length < t.length) {
        let e = n <= a && n >= o ? a - n : 0;
        a -= e, s = a + (s - o), o = a
    } else if (s < a) {
        let e = n <= a && n >= s ? a - n : 0;
        a -= e, o = a + (o - s), s = a
    }
    return {
        from: a,
        toA: o,
        toB: s
    }
}

function hu(e) {
    let t = [];
    if (e.root.activeElement != e.contentDOM) return t;
    let {
        anchorNode: n,
        anchorOffset: r,
        focusNode: i,
        focusOffset: a
    } = e.observer.selectionRange;
    return n && (t.push(new cu(n, r)), i != n || a != r) && t.push(new cu(i, a)), t
}

function gu(e, t) {
    if (e.length == 0) return null;
    let n = e[0].pos,
        r = e.length == 2 ? e[1].pos : n;
    return n < 0 || r < 0 ? null : n == r ? E.create([E.cursor(r + t, -1)]) : E.single(n + t, r + t)
}

function _u(e, t) {
    return t.head == e.main.head && t.anchor == e.main.anchor
}
var vu = class {
    setSelectionOrigin(e) {
        this.lastSelectionOrigin = e, this.lastSelectionTime = Date.now()
    }
    constructor(e) {
        this.view = e, this.lastKeyCode = 0, this.lastKeyTime = 0, this.touchActive = !1, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.lastIOSMomentumScroll = 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = ``, this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.androidSelection = -1, this.androidSelectionNeedsFlush = !1, this.contentOffset = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = e.hasFocus, P.safari && e.contentDOM.addEventListener(`input`, () => null), P.gecko && ef(e.contentDOM.ownerDocument)
    }
    handleEvent(e) {
        id(this.view, e) && !this.ignoreDuringComposition(e) && (e.type == `keydown` && this.keydown(e) || (this.view.updateState == 0 ? this.runHandlers(e.type, e) : Promise.resolve().then(() => this.runHandlers(e.type, e))))
    }
    runHandlers(e, t) {
        let n = this.handlers[e];
        if (n) {
            for (let e of n.observers) e(this.view, t);
            for (let e of n.handlers) {
                if (t.defaultPrevented) break;
                if (e(this.view, t)) {
                    t.preventDefault();
                    break
                }
            }
        }
    }
    ensureHandlers(e) {
        let t = xu(e),
            n = this.handlers,
            r = this.view.contentDOM;
        for (let e in t)
            if (e != `scroll`) {
                let i = !t[e].handlers.length,
                    a = n[e];
                a && i != !a.handlers.length && (r.removeEventListener(e, this.handleEvent), a = null), a || r.addEventListener(e, this.handleEvent, {
                    passive: i
                })
            }
        for (let e in n) e != `scroll` && !t[e] && r.removeEventListener(e, this.handleEvent);
        this.handlers = t
    }
    keydown(e) {
        if (this.lastKeyCode = e.keyCode, this.lastKeyTime = Date.now(), this.composing >= 0 && e.isComposing === !1 && Td(this.view), e.keyCode == 9 && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && e.keyCode != 27 && wu.indexOf(e.keyCode) < 0 && (this.tabFocusMode = -1), P.android && P.chrome && !e.synthetic && (e.keyCode == 13 || e.keyCode == 8)) return this.view.observer.delayAndroidKey(e.key, e.keyCode), !0;
        if (P.ios && !e.synthetic && !e.altKey && !e.metaKey && (Su.some(t => t.keyCode == e.keyCode) && !e.ctrlKey || Cu.indexOf(e.key) > -1 && e.ctrlKey)) {
            let t = {
                ctrlKey: e.ctrlKey,
                altKey: e.altKey,
                metaKey: e.metaKey,
                shiftKey: e.shiftKey
            };
            t.shiftKey && P.ios && !/^(off|none)$/.test(this.view.contentDOM.autocapitalize) && yu(this.view.win) && (t.shiftKey = !1);
            let n = this.pendingIOSKey = {
                key: e.key,
                keyCode: e.keyCode,
                mods: t
            };
            return setTimeout(() => {
                this.pendingIOSKey == n && this.flushIOSKey()
            }, 50), !0
        }
        return e.keyCode != 229 && this.view.observer.forceFlush(), !1
    }
    flushIOSKey(e) {
        let t = this.pendingIOSKey;
        return !t || this.view.observer.pendingRecords().length || t.key == `Enter` && e && e.from < e.to && /^\S+$/.test(e.insert.toString()) ? !1 : (this.pendingIOSKey = void 0, Ca(this.view.contentDOM, t.key, t.keyCode, t.mods))
    }
    offsetContentBy(e, t) {
        this.contentOffset ? this.contentOffset.offset += e : this.contentOffset = {
            offset: e,
            scroller: t,
            timeout: 0
        }, this.view.scrollDOM.style.setProperty(`--scroll-offset`, -e + `px`), this.scheduleContentOffsetClear()
    }
    scheduleContentOffsetClear() {
        this.contentOffset && (this.view.win.clearTimeout(this.contentOffset.timeout), this.contentOffset.timeout = this.view.win.setTimeout(() => this.clearContentOffset(), 300))
    }
    clearContentOffset() {
        let e = this.contentOffset;
        e && (this.contentOffset = null, this.view.win.clearTimeout(e.timeout), this.view.scrollDOM.style.removeProperty(`--scroll-offset`), e.scroller ? e.scroller.scrollTop += e.offset : this.view.win.scrollBy(0, e.offset))
    }
    ignoreDuringComposition(e) {
        return !/^key/.test(e.type) || e.synthetic ? !1 : this.composing > 0 ? !0 : P.safari && !P.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100 ? (this.compositionPendingKey = !1, !0) : !1
    }
    startMouseSelection(e) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = e
    }
    update(e) {
        this.view.observer.update(e), this.mouseSelection && this.mouseSelection.update(e), this.draggedContent && e.docChanged && (this.draggedContent = this.draggedContent.map(e.changes)), e.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
    }
    destroy() {
        this.mouseSelection && this.mouseSelection.destroy(), this.contentOffset && this.view.win.clearTimeout(this.contentOffset.timeout)
    }
    scheduleAndroidSelectionEnd() {
        this.view.win.clearTimeout(this.androidSelection), this.androidSelection = this.view.win.setTimeout(() => this.endAndroidSelection(), 1e3)
    }
    endAndroidSelection() {
        this.androidSelection > -1 && (this.view.win.clearTimeout(this.androidSelection), this.androidSelection = -1, this.androidSelectionNeedsFlush && (this.androidSelectionNeedsFlush = !1, this.view.docView.updateSelection(!0)))
    }
};

function yu(e) {
    return e.visualViewport ? e.visualViewport.height * e.visualViewport.scale / e.document.documentElement.clientHeight < .85 : !1
}

function bu(e, t) {
    return (n, r) => {
        try {
            return t.call(e, r, n)
        } catch (e) {
            B(n.state, e)
        }
    }
}

function xu(e) {
    let t = Object.create(null);

    function n(e) {
        return t[e] || (t[e] = {
            observers: [],
            handlers: []
        })
    }
    for (let t of e) {
        let e = t.spec,
            r = e && e.plugin.domEventHandlers,
            i = e && e.plugin.domEventObservers;
        if (r)
            for (let e in r) {
                let i = r[e];
                i && n(e).handlers.push(bu(t.value, i))
            }
        if (i)
            for (let e in i) {
                let r = i[e];
                r && n(e).observers.push(bu(t.value, r))
            }
    }
    for (let e in ad) n(e).handlers.push(ad[e]);
    for (let e in U) n(e).observers.push(U[e]);
    return t
}
var Su = [{
        key: `Backspace`,
        keyCode: 8,
        inputType: `deleteContentBackward`
    }, {
        key: `Enter`,
        keyCode: 13,
        inputType: `insertParagraph`
    }, {
        key: `Enter`,
        keyCode: 13,
        inputType: `insertLineBreak`
    }, {
        key: `Delete`,
        keyCode: 46,
        inputType: `deleteContentForward`
    }],
    Cu = `dthko`,
    wu = [16, 17, 18, 20, 91, 92, 224, 225],
    Tu = 6;

function Eu(e) {
    return Math.max(0, e) * .7 + 8
}

function ed(e, t) {
    return Math.max(Math.abs(e.clientX - t.clientX), Math.abs(e.clientY - t.clientY))
}
var td = class {
    constructor(e, t, n, r) {
        this.view = e, this.startEvent = t, this.style = n, this.mustSelect = r, this.scrollSpeed = {
            x: 0,
            y: 0
        }, this.scrolling = -1, this.lastEvent = t, this.scrollParents = ha(e.contentDOM), this.atoms = e.state.facet(Cs).map(t => t(e));
        let i = e.contentDOM.ownerDocument;
        i.addEventListener(`mousemove`, this.move = this.move.bind(this)), i.addEventListener(`mouseup`, this.up = this.up.bind(this)), this.extend = t.shiftKey, this.multiple = e.state.facet(A.allowMultipleSelections) && nd(e, t), this.dragging = rd(e, t) && hd(t) == 1 ? null : !1
    }
    start(e) {
        this.dragging === !1 && this.select(e)
    }
    move(e) {
        if (e.buttons == 0) return this.destroy();
        if (this.dragging || this.dragging == null && ed(this.startEvent, e) < 10) return;
        this.select(this.lastEvent = e);
        let t = 0,
            n = 0,
            r = 0,
            i = 0,
            a = this.view.win.innerWidth,
            o = this.view.win.innerHeight;
        this.scrollParents.x && ({
            left: r,
            right: a
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
            top: i,
            bottom: o
        } = this.scrollParents.y.getBoundingClientRect());
        let s = da({
            left: r,
            right: a,
            top: i,
            bottom: o
        }, nc(this.view));
        e.clientX <= s.left + Tu ? t = -Eu(s.left - e.clientX) : e.clientX >= s.right - Tu && (t = Eu(e.clientX - s.right)), e.clientY <= s.top + Tu ? n = -Eu(s.top - e.clientY) : e.clientY >= s.bottom - Tu && (n = Eu(e.clientY - s.bottom)), this.setScrollSpeed(t, n)
    }
    up(e) {
        this.dragging ?? this.select(this.lastEvent), this.dragging || e.preventDefault(), this.destroy()
    }
    destroy() {
        this.setScrollSpeed(0, 0);
        let e = this.view.contentDOM.ownerDocument;
        e.removeEventListener(`mousemove`, this.move), e.removeEventListener(`mouseup`, this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
    }
    setScrollSpeed(e, t) {
        this.scrollSpeed = {
            x: e,
            y: t
        }, e || t ? this.scrolling < 0 && (this.scrolling = setInterval(() => this.scroll(), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
    }
    scroll() {
        let {
            x: e,
            y: t
        } = this.scrollSpeed;
        e && this.scrollParents.x && (this.scrollParents.x.scrollLeft += e, e = 0), t && this.scrollParents.y && (this.scrollParents.y.scrollTop += t, t = 0), (e || t) && this.view.win.scrollBy(e, t), this.dragging === !1 && this.select(this.lastEvent)
    }
    select(e) {
        let {
            view: t
        } = this, n = El(this.atoms, this.style.get(e, this.extend, this.multiple));
        (this.mustSelect || !n.eq(t.state.selection, this.dragging === !1)) && this.view.dispatch({
            selection: n,
            userEvent: `select.pointer`
        }), this.mustSelect = !1
    }
    update(e) {
        e.transactions.some(e => e.isUserEvent(`input.type`)) ? this.destroy() : this.style.update(e) && setTimeout(() => this.select(this.lastEvent), 20)
    }
};

function nd(e, t) {
    let n = e.state.facet(To);
    return n.length ? n[0](t) : P.mac ? t.metaKey : t.ctrlKey
}

function rd(e, t) {
    let {
        main: n
    } = e.state.selection;
    if (n.empty) return !1;
    let r = ta(e.root);
    if (!r || r.rangeCount == 0) return !0;
    let i = r.getRangeAt(0).getClientRects();
    for (let e = 0; e < i.length; e++) {
        let n = i[e];
        if (n.left <= t.clientX && n.right >= t.clientX && n.top <= t.clientY && n.bottom >= t.clientY) return !0
    }
    return !1
}

function id(e, t) {
    if (!t.bubbles) return !0;
    if (t.defaultPrevented) return !1;
    for (let n = t.target, r; n != e.contentDOM; n = n.parentNode)
        if (!n || n.nodeType == 11 || (r = V.get(n)) && r.isWidget() && !r.isHidden && r.widget.ignoreEvent(t)) return !1;
    return !0
}
var ad = Object.create(null),
    U = Object.create(null),
    od = P.ie && P.ie_version < 15 || P.ios && P.webkit_version < 604;

function sd(e) {
    let t = e.dom.parentNode;
    if (!t) return;
    let n = t.appendChild(document.createElement(`textarea`));
    n.style.cssText = `position: fixed; left: -10000px; top: 10px`, n.focus(), setTimeout(() => {
        e.focus(), n.remove(), ld(e, n.value)
    }, 50)
}

function cd(e, t, n) {
    for (let r of e.facet(t)) n = r(n, e);
    return n
}

function ld(e, t) {
    t = cd(e.state, as, t);
    let {
        state: n
    } = e, r, i = 1, a = n.toText(t), o = a.lines == n.selection.ranges.length;
    if (xd != null && n.selection.ranges.every(e => e.empty) && xd == a.toString()) {
        let e = -1;
        r = n.changeByRange(r => {
            let s = n.doc.lineAt(r.from);
            if (s.from == e) return {
                range: r
            };
            e = s.from;
            let c = n.toText((o ? a.line(i++).text : t) + n.lineBreak);
            return {
                changes: {
                    from: s.from,
                    insert: c
                },
                range: E.cursor(r.from + c.length, -1)
            }
        })
    } else r = o ? n.changeByRange(e => {
        let t = a.line(i++);
        return {
            changes: {
                from: e.from,
                to: e.to,
                insert: t.text
            },
            range: E.cursor(e.from + t.length, -1)
        }
    }) : n.replaceSelection(a);
    e.dispatch(r, {
        userEvent: `input.paste`,
        scrollIntoView: !0
    })
}
U.scroll = e => {
    let t = e.inputState;
    t.lastScrollTop = e.scrollDOM.scrollTop, t.lastScrollLeft = e.scrollDOM.scrollLeft, P.ios && (t.touchActive || (t.lastIOSMomentumScroll = Date.now()), e.inputState.scheduleContentOffsetClear())
}, U.wheel = U.mousewheel = e => {
    e.inputState.lastWheelEvent = Date.now()
}, ad.keydown = (e, t) => (e.inputState.setSelectionOrigin(`select`), t.keyCode == 27 && e.inputState.tabFocusMode != 0 && (e.inputState.tabFocusMode = Date.now() + 2e3), !1), U.touchstart = (e, t) => {
    let n = e.inputState,
        r = t.targetTouches[0];
    n.touchActive = !0, n.lastTouchTime = Date.now(), r && (n.lastTouchX = r.clientX, n.lastTouchY = r.clientY), n.setSelectionOrigin(`select.pointer`)
}, U.touchmove = e => {
    e.inputState.setSelectionOrigin(`select.pointer`)
}, U.touchend = U.touchcancel = (e, t) => {
    e.inputState.touchActive = !1
}, ad.mousedown = (e, t) => {
    if (e.observer.flush(), e.inputState.lastTouchTime > Date.now() - 2e3) return !1;
    let n = null;
    for (let r of e.state.facet(es))
        if (n = r(e, t)) break;
    if (!n && t.button == 0 && (n = gd(e, t)), n) {
        let r = !e.hasFocus;
        e.inputState.startMouseSelection(new td(e, t, n, r)), r && e.observer.ignore(() => {
            ba(e.contentDOM);
            let t = e.root.activeElement;
            t && !t.contains(e.contentDOM) && t.blur()
        });
        let i = e.inputState.mouseSelection;
        if (i) return i.start(t), i.dragging === !1
    } else e.inputState.setSelectionOrigin(`select.pointer`);
    return !1
};

function ud(e, t, n, r) {
    if (r == 1) return E.cursor(t, n);
    if (r == 2) return vl(e.state, t, n); {
        let r = e.docView.lineAt(t, n),
            i = e.state.doc.lineAt(r ? r.posAtEnd : t),
            a = r ? r.posAtStart : i.from,
            o = r ? r.posAtEnd : i.to;
        return o < e.state.doc.length && o == i.to && o++, E.undirectionalRange(a, o)
    }
}
var dd = P.ie && P.ie_version <= 11,
    fd = null,
    pd = 0,
    md = 0;

function hd(e) {
    if (!dd) return e.detail;
    let t = fd,
        n = md;
    return fd = e, md = Date.now(), pd = !t || n > Date.now() - 400 && Math.abs(t.clientX - e.clientX) < 2 && Math.abs(t.clientY - e.clientY) < 2 ? (pd + 1) % 3 : 1
}

function gd(e, t) {
    let n = e.posAndSideAtCoords({
            x: t.clientX,
            y: t.clientY
        }, !1),
        r = hd(t),
        i = e.state.selection;
    return {
        update(e) {
            e.docChanged && (n.pos = e.changes.mapPos(n.pos), i = i.map(e.changes))
        },
        get(t, a, o) {
            let s = e.posAndSideAtCoords({
                    x: t.clientX,
                    y: t.clientY
                }, !1),
                c, l = ud(e, s.pos, s.assoc, r);
            if (n.pos != s.pos && !a) {
                let t = ud(e, n.pos, n.assoc, r),
                    i = Math.min(t.from, l.from),
                    a = Math.max(t.to, l.to);
                l = i < l.from ? E.range(i, a, l.assoc) : E.range(a, i, l.assoc)
            }
            return a ? i.replaceRange(i.main.extend(l.from, l.to, l.assoc)) : o && r == 1 && i.ranges.length > 1 && (c = _d(i, s.pos)) ? c : o ? i.addRange(l) : E.create([l])
        }
    }
}

function _d(e, t) {
    for (let n = 0; n < e.ranges.length; n++) {
        let {
            from: r,
            to: i
        } = e.ranges[n];
        if (r <= t && i >= t) return E.create(e.ranges.slice(0, n).concat(e.ranges.slice(n + 1)), e.mainIndex == n ? 0 : e.mainIndex - +(e.mainIndex > n))
    }
    return null
}
ad.dragstart = (e, t) => {
    let {
        selection: {
            main: n
        }
    } = e.state;
    if (t.target.draggable) {
        let r = e.docView.tile.nearest(t.target);
        if (r && r.isWidget()) {
            let e = r.posAtStart,
                t = e + r.length;
            (e >= n.to || t <= n.from) && (n = E.undirectionalRange(e, t))
        }
    }
    let {
        inputState: r
    } = e;
    return r.mouseSelection && (r.mouseSelection.dragging = !0), r.draggedContent = n, t.dataTransfer && (t.dataTransfer.setData(`Text`, cd(e.state, os, e.state.sliceDoc(n.from, n.to))), t.dataTransfer.effectAllowed = `copyMove`), !1
}, ad.dragend = e => (e.inputState.draggedContent = null, !1);

function vd(e, t, n, r) {
    if (!(n = cd(e.state, as, n))) return;
    let i = e.posAtCoords({
            x: t.clientX,
            y: t.clientY
        }, !1),
        {
            draggedContent: a
        } = e.inputState,
        o = r && a && function(e, t) {
            let n = e.state.facet(Eo);
            return n.length ? n[0](t) : P.mac ? !t.altKey : !t.ctrlKey
        }(e, t) ? {
            from: a.from,
            to: a.to
        } : null,
        s = {
            from: i,
            insert: n
        },
        c = e.state.changes(o ? [o, s] : s);
    e.focus(), e.dispatch({
        changes: c,
        selection: {
            anchor: c.mapPos(i, -1),
            head: c.mapPos(i, 1)
        },
        userEvent: o ? `move.drop` : `input.drop`
    }), e.inputState.draggedContent = null
}
ad.drop = (e, t) => {
    if (!t.dataTransfer) return !1;
    if (e.state.readOnly) return !0;
    let n = t.dataTransfer.files;
    if (n && n.length) {
        let r = Array(n.length),
            i = 0,
            a = () => {
                ++i == n.length && vd(e, t, r.filter(e => e != null).join(e.state.lineBreak), !1)
            };
        for (let e = 0; e < n.length; e++) {
            let t = new FileReader;
            t.onerror = a, t.onload = () => {
                /[\x00-\x08\x0e-\x1f]{2}/.test(t.result) || (r[e] = t.result), a()
            }, t.readAsText(n[e])
        }
        return !0
    } {
        let n = t.dataTransfer.getData(`Text`);
        if (n) return vd(e, t, n, !0), !0
    }
    return !1
}, ad.paste = (e, t) => {
    if (e.state.readOnly) return !0;
    e.observer.flush();
    let n = od ? null : t.clipboardData;
    return n ? (ld(e, n.getData(`text/plain`) || n.getData(`text/uri-list`)), !0) : (sd(e), !1)
};

function yd(e, t) {
    let n = e.dom.parentNode;
    if (!n) return;
    let r = n.appendChild(document.createElement(`textarea`));
    r.style.cssText = `position: fixed; left: -10000px; top: 10px`, r.value = t, r.focus(), r.selectionEnd = t.length, r.selectionStart = 0, setTimeout(() => {
        r.remove(), e.focus()
    }, 50)
}

function bd(e) {
    let t = [],
        n = [],
        r = !1;
    for (let r of e.selection.ranges) r.empty || (t.push(e.sliceDoc(r.from, r.to)), n.push(r));
    if (!t.length) {
        let i = -1;
        for (let {
                from: r
            } of e.selection.ranges) {
            let a = e.doc.lineAt(r);
            a.number > i && (t.push(a.text), n.push({
                from: a.from,
                to: Math.min(e.doc.length, a.to + 1)
            })), i = a.number
        }
        r = !0
    }
    return {
        text: cd(e, os, t.join(e.lineBreak)),
        ranges: n,
        linewise: r
    }
}
var xd = null;
ad.copy = ad.cut = (e, t) => {
    if (!ra(e.contentDOM, e.observer.selectionRange)) return !1;
    let {
        text: n,
        ranges: r,
        linewise: i
    } = bd(e.state);
    if (!n && !i) return !1;
    xd = i ? n : null, t.type == `cut` && !e.state.readOnly && e.dispatch({
        changes: r,
        scrollIntoView: !0,
        userEvent: `delete.cut`
    });
    let a = od ? null : t.clipboardData;
    return a ? (a.clearData(), a.setData(`text/plain`, n), !0) : (yd(e, n), !1)
};
var Sd = on.define();

function Cd(e, t) {
    let n = [];
    for (let r of e.facet(is)) {
        let i = r(e, t);
        i && n.push(i)
    }
    return n.length ? e.update({
        effects: n,
        annotations: Sd.of(!0)
    }) : null
}

function wd(e) {
    setTimeout(() => {
        let t = e.hasFocus;
        if (t != e.inputState.notifiedFocused) {
            let n = Cd(e.state, t);
            n ? e.dispatch(n) : e.update([])
        }
    }, 10)
}
U.focus = e => {
    e.inputState.lastFocusTime = Date.now(), !e.scrollDOM.scrollTop && (e.inputState.lastScrollTop || e.inputState.lastScrollLeft) && (e.scrollDOM.scrollTop = e.inputState.lastScrollTop, e.scrollDOM.scrollLeft = e.inputState.lastScrollLeft), wd(e)
}, U.blur = e => {
    e.observer.clearSelectionRange(), wd(e)
}, U.compositionstart = U.compositionupdate = (e, t) => {
    if (!e.observer.editContext && (e.inputState.compositionFirstChange ?? (e.inputState.compositionFirstChange = !0), e.inputState.composing < 0)) {
        let {
            main: t
        } = e.state.selection;
        !t.empty && e.lineBlockAt(t.from).from != e.lineBlockAt(t.to).from && !e.state.readOnly && e.dispatch({
            changes: e.state.selection.ranges.filter(e => !e.empty).map(e => ({
                from: e.from,
                to: e.to
            })),
            userEvent: `input`
        }), e.inputState.composing = 0
    }
};
var Td = U.compositionend = e => {
    e.observer.editContext || (e.inputState.composing = -1, e.inputState.compositionEndedAt = Date.now(), e.inputState.compositionPendingKey = !0, e.inputState.compositionPendingChange = e.observer.pendingRecords().length > 0, e.inputState.compositionFirstChange = null, P.chrome && P.android ? e.observer.flushSoon() : e.inputState.compositionPendingChange ? Promise.resolve().then(() => e.observer.flush()) : setTimeout(() => {
        e.inputState.composing < 0 && e.docView.hasComposition && e.update([])
    }, 50))
};
U.contextmenu = e => {
    e.inputState.endAndroidSelection(), e.inputState.lastContextMenu = Date.now()
}, ad.beforeinput = (e, t) => {
    if (e.inputState.composing >= 0 && t.isComposing === !1 && Td(e), (t.inputType == `insertText` || t.inputType == `insertCompositionText`) && (e.inputState.insertingText = t.data, e.inputState.insertingTextAt = Date.now()), t.inputType == `insertReplacementText` && e.observer.editContext) {
        let n = t.dataTransfer?.getData(`text/plain`),
            r = t.getTargetRanges();
        if (n && r.length) {
            let t = r[0];
            return fu(e, {
                from: e.posAtDOM(t.startContainer, t.startOffset),
                to: e.posAtDOM(t.endContainer, t.endOffset),
                insert: e.state.toText(n)
            }, null), !0
        }
    }
    let n;
    if (P.chrome && P.android && (n = Su.find(e => e.inputType == t.inputType)) && (e.observer.delayAndroidKey(n.key, n.keyCode), n.key == `Backspace` || n.key == `Delete`)) {
        let t = window.visualViewport?.height || 0;
        setTimeout(() => {
            (window.visualViewport?.height || 0) > t + 10 && e.hasFocus && (e.contentDOM.blur(), e.focus())
        }, 100)
    }
    return P.ios && t.inputType == `deleteContentForward` && e.observer.flushSoon(), P.safari && t.inputType == `insertText` && e.inputState.composing >= 0 && setTimeout(() => U.compositionend(e, t), 20), !1
};
var Ed = new Set;

function ef(e) {
    Ed.has(e) || (Ed.add(e), e.addEventListener(`copy`, () => {}), e.addEventListener(`cut`, () => {}))
}
var tf = [`pre-wrap`, `normal`, `pre-line`, `break-spaces`],
    nf = !1;

function rf() {
    nf = !1
}
var af = class {
        constructor(e) {
            this.lineWrapping = e, this.doc = x.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
        }
        heightForGap(e, t) {
            let n = this.doc.lineAt(t).number - this.doc.lineAt(e).number + 1;
            return this.lineWrapping && (n += Math.max(0, Math.ceil((t - e - n * this.lineLength * .5) / this.lineLength))), this.lineHeight * n
        }
        heightForLine(e) {
            return this.lineWrapping ? (1 + Math.max(0, Math.ceil((e - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight : this.lineHeight
        }
        setDoc(e) {
            return this.doc = e, this
        }
        mustRefreshForWrapping(e) {
            return tf.indexOf(e) > -1 != this.lineWrapping
        }
        mustRefreshForHeights(e) {
            let t = !1;
            for (let n = 0; n < e.length; n++) {
                let r = e[n];
                r < 0 ? n++ : this.heightSamples[Math.floor(r * 10)] || (t = !0, this.heightSamples[Math.floor(r * 10)] = !0)
            }
            return t
        }
        refresh(e, t, n, r, i, a) {
            let o = tf.indexOf(e) > -1,
                s = Math.abs(t - this.lineHeight) > .3 || this.lineWrapping != o;
            if (this.lineWrapping = o, this.lineHeight = t, this.charWidth = n, this.textHeight = r, this.lineLength = i, s) {
                this.heightSamples = {};
                for (let e = 0; e < a.length; e++) {
                    let t = a[e];
                    t < 0 ? e++ : this.heightSamples[Math.floor(t * 10)] = !0
                }
            }
            return s
        }
    },
    of = class {
        constructor(e, t, n) {
            this.from = e, this.heights = t, this.gaps = n, this.index = 0
        }
        get more() {
            return this.index < this.heights.length
        }
        hasGap(e, t) {
            if (this.gaps) {
                for (let n of this.gaps)
                    if (n.from < t && n.to > e) return !0
            }
            return !1
        }
    },
    sf = class e {
        constructor(e, t, n, r, i) {
            this.from = e, this.length = t, this.top = n, this.height = r, this._content = i
        }
        get type() {
            return typeof this._content == `number` ? F.Text : Array.isArray(this._content) ? this._content : this._content.type
        }
        get to() {
            return this.from + this.length
        }
        get bottom() {
            return this.top + this.height
        }
        get widget() {
            return this._content instanceof Si ? this._content.widget : null
        }
        get widgetLineBreaks() {
            return typeof this._content == `number` ? this._content : 0
        }
        join(t) {
            let n = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(t._content) ? t._content : [t]);
            return new e(this.from, this.length + t.length, this.top, this.height + t.height, n)
        }
    },
    W = (function(e) {
        return e[e.ByPos = 0] = `ByPos`, e[e.ByHeight = 1] = `ByHeight`, e[e.ByPosNoHeight = 2] = `ByPosNoHeight`, e
    })(W ||= {}),
    cf = .001,
    lf = class e {
        constructor(e, t, n = 2) {
            this.length = e, this.height = t, this.flags = n
        }
        get outdated() {
            return (this.flags & 2) > 0
        }
        set outdated(e) {
            this.flags = (e ? 2 : 0) | this.flags & -3
        }
        setHeight(e) {
            this.height != e && (Math.abs(this.height - e) > cf && (nf = !0), this.height = e)
        }
        replace(t, n, r) {
            return e.of(r)
        }
        decomposeLeft(e, t) {
            t.push(this)
        }
        decomposeRight(e, t) {
            t.push(this)
        }
        applyChanges(e, t, n, r) {
            let i = this,
                a = n.doc;
            for (let o = r.length - 1; o >= 0; o--) {
                let {
                    fromA: s,
                    toA: c,
                    fromB: l,
                    toB: u
                } = r[o], d = i.lineAt(s, W.ByPosNoHeight, n.setDoc(t), 0, 0), f = d.to >= c ? d : i.lineAt(c, W.ByPosNoHeight, n, 0, 0);
                for (u += f.to - c, c = f.to; o > 0 && d.from <= r[o - 1].toA;) s = r[o - 1].fromA, l = r[o - 1].fromB, o--, s < d.from && (d = i.lineAt(s, W.ByPosNoHeight, n, 0, 0));
                l += d.from - s, s = d.from;
                let p = vf.build(n.setDoc(a), e, l, u);
                i = uf(i, i.replace(s, c, p))
            }
            return i.updateHeight(n, 0)
        }
        static empty() {
            return new pf(0, 0, 0)
        }
        static of (t) {
            if (t.length == 1) return t[0];
            let n = 0,
                r = t.length,
                i = 0,
                a = 0;
            for (;;)
                if (n == r) {
                    if (i > a * 2) {
                        let e = t[n - 1];
                        e.break ? t.splice(--n, 1, e.left, null, e.right) : t.splice(--n, 1, e.left, e.right), r += 1 + e.break, i -= e.size
                    } else if (a > i * 2) {
                        let e = t[r];
                        e.break ? t.splice(r, 1, e.left, null, e.right) : t.splice(r, 1, e.left, e.right), r += 2 + e.break, a -= e.size
                    } else break
                } else if (i < a) {
                let e = t[n++];
                e && (i += e.size)
            } else {
                let e = t[--r];
                e && (a += e.size)
            }
            let o = !1;
            return t[n - 1] == null ? (o = !0, n--) : t[n] ?? (o = !0, r++), new hf(e.of(t.slice(0, n)), o, e.of(t.slice(r)))
        }
    };

function uf(e, t) {
    return e == t ? e : (e.constructor != t.constructor && (nf = !0), t)
}
lf.prototype.size = 1;
var df = I.replace({}),
    ff = class extends lf {
        constructor(e, t, n) {
            super(e, t), this.deco = n, this.spaceAbove = 0
        }
        mainBlock(e, t) {
            return new sf(t, this.length, e + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
        }
        blockAt(e, t, n, r) {
            return this.spaceAbove && e < n + this.spaceAbove ? new sf(r, 0, n, this.spaceAbove, df) : this.mainBlock(n, r)
        }
        lineAt(e, t, n, r, i) {
            let a = this.mainBlock(r, i);
            return this.spaceAbove ? this.blockAt(0, n, r, i).join(a) : a
        }
        forEachLine(e, t, n, r, i, a) {
            e <= i + this.length && t >= i && a(this.lineAt(0, W.ByPos, n, r, i))
        }
        setMeasuredHeight(e) {
            let t = e.heights[e.index++];
            t < 0 ? (this.spaceAbove = -t, t = e.heights[e.index++]) : this.spaceAbove = 0, this.setHeight(t)
        }
        updateHeight(e, t = 0, n = !1, r) {
            return r && r.from <= t && r.more && this.setMeasuredHeight(r), this.outdated = !1, this
        }
        toString() {
            return `block(${this.length})`
        }
    },
    pf = class e extends ff {
        constructor(e, t, n) {
            super(e, t, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = n
        }
        mainBlock(e, t) {
            return new sf(t, this.length, e + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
        }
        replace(t, n, r) {
            let i = r[0];
            return r.length == 1 && (i instanceof e || i instanceof mf && i.flags & 4) && Math.abs(this.length - i.length) < 10 ? (i instanceof mf ? i = new e(i.length, this.height, this.spaceAbove) : i.height = this.height, this.outdated || (i.outdated = !1), i) : lf.of(r)
        }
        updateHeight(e, t = 0, n = !1, r) {
            let i = !1;
            return r && r.from <= t && r.more ? (this.setMeasuredHeight(r), i = r.hasGap(t, t + this.length)) : (n || this.outdated) && (i = !0), i && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, e.heightForLine(this.length - this.collapsed)) + this.breaks * e.lineHeight)), this.outdated = !1, this
        }
        toString() {
            return `line(${this.length}${this.collapsed?-this.collapsed:``}${this.widgetHeight?`:`+this.widgetHeight:``})`
        }
    },
    mf = class e extends lf {
        constructor(e) {
            super(e, 0)
        }
        heightMetrics(e, t) {
            let n = e.doc.lineAt(t).number,
                r = e.doc.lineAt(t + this.length).number,
                i = r - n + 1,
                a, o = 0;
            if (e.lineWrapping) {
                let t = Math.min(this.height, e.lineHeight * i);
                a = t / i, this.length > i + 1 && (o = (this.height - t) / (this.length - i - 1))
            } else a = this.height / i;
            return {
                firstLine: n,
                lastLine: r,
                perLine: a,
                perChar: o
            }
        }
        blockAt(e, t, n, r) {
            let {
                firstLine: i,
                lastLine: a,
                perLine: o,
                perChar: s
            } = this.heightMetrics(t, r);
            if (t.lineWrapping) {
                let i = r + (e < t.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (e - n) / this.height)) * this.length)),
                    a = t.doc.lineAt(i),
                    c = o + a.length * s,
                    l = Math.max(n, e - c / 2);
                return new sf(a.from, a.length, l, c, 0)
            } {
                let r = Math.max(0, Math.min(a - i, Math.floor((e - n) / o))),
                    {
                        from: s,
                        length: c
                    } = t.doc.line(i + r);
                return new sf(s, c, n + o * r, o, 0)
            }
        }
        lineAt(e, t, n, r, i) {
            if (t == W.ByHeight) return this.blockAt(e, n, r, i);
            if (t == W.ByPosNoHeight) {
                let {
                    from: t,
                    to: r
                } = n.doc.lineAt(e);
                return new sf(t, r - t, 0, 0, 0)
            }
            let {
                firstLine: a,
                perLine: o,
                perChar: s
            } = this.heightMetrics(n, i), c = n.doc.lineAt(e), l = o + c.length * s, u = c.number - a, d = r + o * u + s * (c.from - i - u);
            return new sf(c.from, c.length, Math.max(r, Math.min(d, r + this.height - l)), l, 0)
        }
        forEachLine(e, t, n, r, i, a) {
            e = Math.max(e, i), t = Math.min(t, i + this.length);
            let {
                firstLine: o,
                perLine: s,
                perChar: c
            } = this.heightMetrics(n, i);
            for (let l = e, u = r; l <= t;) {
                let t = n.doc.lineAt(l);
                if (l == e) {
                    let n = t.number - o;
                    u += s * n + c * (e - i - n)
                }
                let r = s + c * t.length;
                a(new sf(t.from, t.length, u, r, 0)), u += r, l = t.to + 1
            }
        }
        replace(t, n, r) {
            let i = this.length - n;
            if (i > 0) {
                let t = r[r.length - 1];
                t instanceof e ? r[r.length - 1] = new e(t.length + i) : r.push(null, new e(i - 1))
            }
            if (t > 0) {
                let n = r[0];
                n instanceof e ? r[0] = new e(t + n.length) : r.unshift(new e(t - 1), null)
            }
            return lf.of(r)
        }
        decomposeLeft(t, n) {
            n.push(new e(t - 1), null)
        }
        decomposeRight(t, n) {
            n.push(null, new e(this.length - t - 1))
        }
        updateHeight(t, n = 0, r = !1, i) {
            let a = n + this.length;
            if (i && i.from <= n + this.length && i.more) {
                let r = [],
                    o = Math.max(n, i.from),
                    s = -1;
                for (i.from > n && r.push(new e(i.from - n - 1).updateHeight(t, n)); o <= a && i.more;) {
                    let e = t.doc.lineAt(o).length;
                    r.length && r.push(null);
                    let n = i.heights[i.index++],
                        a = 0;
                    n < 0 && (a = -n, n = i.heights[i.index++]), s == -1 ? s = n : Math.abs(n - s) >= cf && (s = -2);
                    let c = new pf(e, n, a);
                    c.outdated = !1, r.push(c), o += e + 1
                }
                o <= a && r.push(null, new e(a - o).updateHeight(t, o));
                let c = lf.of(r);
                return (s < 0 || Math.abs(c.height - this.height) >= cf || Math.abs(s - this.heightMetrics(t, n).perLine) >= cf) && (nf = !0), uf(this, c)
            }
            return (r || this.outdated) && (this.setHeight(t.heightForGap(n, n + this.length)), this.outdated = !1), this
        }
        toString() {
            return `gap(${this.length})`
        }
    },
    hf = class extends lf {
        constructor(e, t, n) {
            super(e.length + +!!t + n.length, e.height + n.height, +!!t | (e.outdated || n.outdated ? 2 : 0)), this.left = e, this.right = n, this.size = e.size + n.size
        }
        get break() {
            return this.flags & 1
        }
        blockAt(e, t, n, r) {
            let i = n + this.left.height;
            return e < i ? this.left.blockAt(e, t, n, r) : this.right.blockAt(e, t, i, r + this.left.length + this.break)
        }
        lineAt(e, t, n, r, i) {
            let a = r + this.left.height,
                o = i + this.left.length + this.break,
                s = t == W.ByHeight ? e < a : e < o,
                c = s ? this.left.lineAt(e, t, n, r, i) : this.right.lineAt(e, t, n, a, o);
            if (this.break || (s ? c.to < o : c.from > o)) return c;
            let l = t == W.ByPosNoHeight ? W.ByPosNoHeight : W.ByPos;
            return s ? c.join(this.right.lineAt(o, l, n, a, o)) : this.left.lineAt(o, l, n, r, i).join(c)
        }
        forEachLine(e, t, n, r, i, a) {
            let o = r + this.left.height,
                s = i + this.left.length + this.break;
            if (this.break) e < s && this.left.forEachLine(e, t, n, r, i, a), t >= s && this.right.forEachLine(e, t, n, o, s, a);
            else {
                let c = this.lineAt(s, W.ByPos, n, r, i);
                e < c.from && this.left.forEachLine(e, Math.min(t, c.from - 1), n, r, i, a), c.to >= e && c.from <= t && a(c), t > c.to && this.right.forEachLine(Math.max(e, c.to + 1), t, n, o, s, a)
            }
        }
        replace(e, t, n) {
            let r = this.left.length + this.break;
            if (t < r) return this.balanced(this.left.replace(e, t, n), this.right);
            if (e > this.left.length) return this.balanced(this.left, this.right.replace(e - r, t - r, n));
            let i = [];
            e > 0 && this.decomposeLeft(e, i);
            let a = i.length;
            for (let e of n) i.push(e);
            if (e > 0 && gf(i, a - 1), t < this.length) {
                let e = i.length;
                this.decomposeRight(t, i), gf(i, e)
            }
            return lf.of(i)
        }
        decomposeLeft(e, t) {
            let n = this.left.length;
            if (e <= n) return this.left.decomposeLeft(e, t);
            t.push(this.left), this.break && (n++, e >= n && t.push(null)), e > n && this.right.decomposeLeft(e - n, t)
        }
        decomposeRight(e, t) {
            let n = this.left.length,
                r = n + this.break;
            if (e >= r) return this.right.decomposeRight(e - r, t);
            e < n && this.left.decomposeRight(e, t), this.break && e < r && t.push(null), t.push(this.right)
        }
        balanced(e, t) {
            return e.size > 2 * t.size || t.size > 2 * e.size ? lf.of(this.break ? [e, null, t] : [e, t]) : (this.left = uf(this.left, e), this.right = uf(this.right, t), this.setHeight(e.height + t.height), this.outdated = e.outdated || t.outdated, this.size = e.size + t.size, this.length = e.length + this.break+t.length, this)
        }
        updateHeight(e, t = 0, n = !1, r) {
            let {
                left: i,
                right: a
            } = this, o = t + i.length + this.break, s = null;
            return r && r.from <= t + i.length && r.more ? s = i = i.updateHeight(e, t, n, r) : i.updateHeight(e, t, n), r && r.from <= o + a.length && r.more ? s = a = a.updateHeight(e, o, n, r) : a.updateHeight(e, o, n), s ? this.balanced(i, a) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
        }
        toString() {
            return this.left + (this.break ? ` ` : `-`) + this.right
        }
    };

function gf(e, t) {
    let n, r;
    e[t] == null && (n = e[t - 1]) instanceof mf && (r = e[t + 1]) instanceof mf && e.splice(t - 1, 3, new mf(n.length + 1 + r.length))
}
var _f = 5,
    vf = class e {
        constructor(e, t) {
            this.pos = e, this.oracle = t, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = e
        }
        get isCovered() {
            return this.covering && this.nodes[this.nodes.length - 1] == this.covering
        }
        span(e, t) {
            if (this.lineStart > -1) {
                let e = Math.min(t, this.lineEnd),
                    n = this.nodes[this.nodes.length - 1];
                n instanceof pf ? n.length += e - this.pos : (e > this.pos || !this.isCovered) && this.nodes.push(new pf(e - this.pos, -1, 0)), this.writtenTo = e, t > e && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
            }
            this.pos = t
        }
        point(e, t, n) {
            if (e < t || n.heightRelevant) {
                let r = n.widget ? n.widget.estimatedHeight : 0,
                    i = n.widget ? n.widget.lineBreaks : 0;
                r < 0 && (r = this.oracle.lineHeight);
                let a = t - e;
                n.block ? this.addBlock(new ff(a, r, n)) : (a || i || r >= _f) && this.addLineDeco(r, i, a)
            } else t > e && this.span(e, t);
            this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
        }
        enterLine() {
            if (this.lineStart > -1) return;
            let {
                from: e,
                to: t
            } = this.oracle.doc.lineAt(this.pos);
            this.lineStart = e, this.lineEnd = t, this.writtenTo < e && ((this.writtenTo < e - 1 || this.nodes[this.nodes.length - 1] == null) && this.nodes.push(this.blankContent(this.writtenTo, e - 1)), this.nodes.push(null)), this.pos > e && this.nodes.push(new pf(this.pos - e, -1, 0)), this.writtenTo = this.pos
        }
        blankContent(e, t) {
            let n = new mf(t - e);
            return this.oracle.doc.lineAt(e).to == t && (n.flags |= 4), n
        }
        ensureLine() {
            this.enterLine();
            let e = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
            if (e instanceof pf) return e;
            let t = new pf(0, -1, 0);
            return this.nodes.push(t), t
        }
        addBlock(e) {
            this.enterLine();
            let t = e.deco;
            t && t.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(e), this.writtenTo = this.pos += e.length, t && t.endSide > 0 && (this.covering = e)
        }
        addLineDeco(e, t, n) {
            let r = this.ensureLine();
            r.length += n, r.collapsed += n, r.widgetHeight = Math.max(r.widgetHeight, e), r.breaks += t, this.writtenTo = this.pos += n
        }
        finish(e) {
            let t = this.nodes.length == 0 ? null : this.nodes[this.nodes.length - 1];
            this.lineStart > -1 && !(t instanceof pf) && !this.isCovered ? this.nodes.push(new pf(0, -1, 0)) : (this.writtenTo < this.pos || t == null) && this.nodes.push(this.blankContent(this.writtenTo, this.pos));
            let n = e;
            for (let e of this.nodes) e instanceof pf && e.updateHeight(this.oracle, n), n += e ? e.length : 1;
            return this.nodes
        }
        static build(t, n, r, i) {
            let a = new e(r, t);
            return j.spans(n, r, i, a, 0), a.finish(r)
        }
    };

function yf(e, t, n) {
    let r = new bf;
    return j.compare(e, t, n, r, 0), r.changes
}
var bf = class {
    constructor() {
        this.changes = []
    }
    compareRange() {}
    comparePoint(e, t, n, r) {
        (e < t || n && n.heightRelevant || r && r.heightRelevant) && Ti(e, t, this.changes, 5)
    }
};

function xf(e, t) {
    let n = e.getBoundingClientRect(),
        r = e.ownerDocument,
        i = r.defaultView || window,
        a = Math.max(0, n.left),
        o = Math.min(i.innerWidth, n.right),
        s = Math.max(0, n.top),
        c = Math.min(i.innerHeight, n.bottom);
    for (let t = e.parentNode; t && t != r.body;)
        if (L(t)) {
            let n = window.getComputedStyle(t);
            if ((t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth) && n.overflow != `visible`) {
                let n = t.getBoundingClientRect();
                a = Math.max(a, n.left), o = Math.min(o, n.right), s = Math.max(s, n.top), c = Math.min(t == e.parentNode ? i.innerHeight : c, n.bottom)
            }
            t = n.position == `absolute` || n.position == `fixed` ? t.offsetParent : t.parentNode
        } else if (t.nodeType == 11) t = t.host;
    else break;
    return {
        left: a - n.left,
        right: Math.max(a, o) - n.left,
        top: s - (n.top + t),
        bottom: Math.max(s, c) - (n.top + t)
    }
}

function Sf(e) {
    let t = e.getBoundingClientRect(),
        n = e.ownerDocument.defaultView || window;
    return t.left < n.innerWidth && t.right > 0 && t.top < n.innerHeight && t.bottom > 0
}

function Cf(e, t) {
    let n = e.getBoundingClientRect();
    return {
        left: 0,
        right: n.right - n.left,
        top: t,
        bottom: n.bottom - (n.top + t)
    }
}
var wf = class {
        constructor(e, t, n, r) {
            this.from = e, this.to = t, this.size = n, this.displaySize = r
        }
        static same(e, t) {
            if (e.length != t.length) return !1;
            for (let n = 0; n < e.length; n++) {
                let r = e[n],
                    i = t[n];
                if (r.from != i.from || r.to != i.to || r.size != i.size) return !1
            }
            return !0
        }
        draw(e, t) {
            return I.replace({
                widget: new Tf(this.displaySize * (t ? e.scaleY : e.scaleX), t)
            }).range(this.from, this.to)
        }
    },
    Tf = class extends yi {
        constructor(e, t) {
            super(), this.size = e, this.vertical = t
        }
        eq(e) {
            return e.size == this.size && e.vertical == this.vertical
        }
        toDOM() {
            let e = document.createElement(`div`);
            return this.vertical ? e.style.height = this.size + `px` : (e.style.width = this.size + `px`, e.style.height = `2px`, e.style.display = `inline-block`), e
        }
        get estimatedHeight() {
            return this.vertical ? this.size : -1
        }
    },
    Ef = class {
        constructor(e, t) {
            this.view = e, this.state = t, this.pixelViewport = {
                left: 0,
                right: window.innerWidth,
                top: 0,
                bottom: 0
            }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = ap, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = R.LTR, this.visibleRanges = [], this.mustEnforceCursorAssoc = !1;
            let n = t.facet(ys).some(e => typeof e != `function` && e.class == `cm-lineWrapping`);
            this.heightOracle = new af(n), this.stateDeco = op(t), this.heightMap = lf.empty().applyChanges(this.stateDeco, x.empty, this.heightOracle.setDoc(t.doc), [new ic(0, 0, 0, t.doc.length)]);
            for (let e = 0; e < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); e++);
            this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = I.set(this.lineGaps.map(e => e.draw(this, n))), this.scrollParent = e.scrollDOM, this.computeVisibleRanges()
        }
        updateForViewport() {
            let e = [this.viewport],
                {
                    main: t
                } = this.state.selection;
            for (let n = 0; n <= 1; n++) {
                let r = n ? t.head : t.anchor;
                if (!e.some(({
                        from: e,
                        to: t
                    }) => r >= e && r <= t)) {
                    let {
                        from: t,
                        to: n
                    } = this.lineBlockAt(r);
                    e.push(new ep(t, n))
                }
            }
            return this.viewports = e.sort((e, t) => e.from - t.from), this.updateScaler()
        }
        updateScaler() {
            let e = this.scaler;
            return this.scaler = this.heightMap.height <= 7e6 ? ap : sp.get(this.heightOracle, this.heightMap, this.viewports), e.eq(this.scaler) ? 0 : 2
        }
        updateViewportLines() {
            this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, e => {
                this.viewportLines.push(cp(e, this.scaler))
            })
        }
        update(e, t = null) {
            this.state = e.state;
            let n = this.stateDeco;
            this.stateDeco = op(this.state);
            let r = e.changedRanges,
                i = ic.extendWithRanges(r, yf(n, this.stateDeco, e ? e.changes : Ee.empty(this.state.doc.length))),
                a = this.heightMap.height,
                o = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
            rf(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, e.startState.doc, this.heightOracle.setDoc(this.state.doc), i), (this.heightMap.height != a || nf) && (e.flags |= 2), o ? (this.scrollAnchorPos = e.changes.mapPos(o.from, -1), this.scrollAnchorHeight = o.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = a);
            let s = i.length ? this.mapViewport(this.viewport, e.changes) : this.viewport;
            (t && (t.range.head < s.from || t.range.head > s.to) || !this.viewportIsAppropriate(s)) && (s = this.getViewport(0, t));
            let c = s.from != this.viewport.from || s.to != this.viewport.to;
            this.viewport = s, e.flags |= this.updateForViewport(), (c || !e.changes.empty || e.flags & 2) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, e.changes))), e.flags |= this.computeVisibleRanges(e.changes), t && (this.scrollTarget = t), !this.mustEnforceCursorAssoc && (e.selectionSet || e.focusChanged) && e.view.lineWrapping && e.state.selection.main.empty && e.state.selection.main.assoc && !e.state.facet(cs) && (this.mustEnforceCursorAssoc = !0)
        }
        measure() {
            let {
                view: e
            } = this, t = e.contentDOM, n = window.getComputedStyle(t), r = this.heightOracle, i = n.whiteSpace;
            this.defaultTextDirection = n.direction == `rtl` ? R.RTL : R.LTR;
            let a = this.heightOracle.mustRefreshForWrapping(i) || this.mustMeasureContent === `refresh`,
                o = t.getBoundingClientRect(),
                s = a || this.mustMeasureContent || this.contentDOMHeight != o.height;
            this.contentDOMHeight = o.height, this.mustMeasureContent = !1;
            let c = 0,
                l = 0;
            if (o.width && o.height) {
                let {
                    scaleX: e,
                    scaleY: n
                } = pa(t, o);
                (e > .005 && Math.abs(this.scaleX - e) > .005 || n > .005 && Math.abs(this.scaleY - n) > .005) && (this.scaleX = e, this.scaleY = n, c |= 16, a = s = !0)
            }
            let u = (parseInt(n.paddingTop) || 0) * this.scaleY,
                d = (parseInt(n.paddingBottom) || 0) * this.scaleY;
            (this.paddingTop != u || this.paddingBottom != d) && (this.paddingTop = u, this.paddingBottom = d, c |= 18), this.editorWidth != e.scrollDOM.clientWidth && (r.lineWrapping && (s = !0), this.editorWidth = e.scrollDOM.clientWidth, c |= 16);
            let f = ha(this.view.contentDOM, !1).y;
            f != this.scrollParent && (this.scrollParent = f, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
            let p = this.getScrollOffset();
            this.scrollOffset != p && (this.scrollAnchorHeight = -1, this.scrollOffset = p), this.scrolledToBottom = Ea(this.scrollParent || e.win);
            let m = (this.printing ? Cf : xf)(t, this.paddingTop),
                h = m.top - this.pixelViewport.top,
                g = m.bottom - this.pixelViewport.bottom;
            this.pixelViewport = m;
            let _ = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
            if (_ != this.inView && (this.inView = _, _ && (s = !0)), !this.inView && !this.scrollTarget && !Sf(e.dom)) return 0;
            let v = o.width,
                y = this.contentDOMWidth;
            if ((y != v || this.editorHeight != e.scrollDOM.clientHeight) && (this.contentDOMWidth = o.width, this.editorHeight = e.scrollDOM.clientHeight, c |= 16), s) {
                let t = e.docView.measureVisibleLineHeights(this.viewport);
                if (r.mustRefreshForHeights(t) && (a = !0), a || r.lineWrapping && Math.abs(v - y) > r.charWidth) {
                    let {
                        lineHeight: n,
                        charWidth: o,
                        textHeight: s
                    } = e.docView.measureTextSize();
                    (a = n > 0 && r.refresh(i, n, o, s, Math.max(5, v / o), t)) && (e.docView.minWidth = 0, c |= 16)
                }
                h > 0 && g > 0 ? l = Math.max(h, g) : h < 0 && g < 0 && (l = Math.min(h, g)), rf();
                for (let n of this.viewports) {
                    let i = n.from == this.viewport.from ? t : e.docView.measureVisibleLineHeights(n),
                        o = this.lineGaps.length && this.heightOracle.lineWrapping ? this.lineGaps : null;
                    this.heightMap = (a ? lf.empty().applyChanges(this.stateDeco, x.empty, this.heightOracle, [new ic(0, 0, 0, e.state.doc.length)]) : this.heightMap).updateHeight(r, 0, a, new of (n.from, i, o))
                }
                nf && (c |= 2)
            }
            let b = !this.viewportIsAppropriate(this.viewport, l) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
            return b && (c & 2 && (c |= this.updateScaler()), this.viewport = this.getViewport(l, this.scrollTarget), c |= this.updateForViewport()), (c & 2 || b) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(a ? [] : this.lineGaps, e)), c |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && this.view.hasFocus && (this.mustEnforceCursorAssoc = !1, e.docView.enforceCursorAssoc()), c
        }
        setMustMeasure() {
            this.mustMeasureContent ||= !0
        }
        get visibleTop() {
            return this.scaler.fromDOM(this.pixelViewport.top)
        }
        get visibleBottom() {
            return this.scaler.fromDOM(this.pixelViewport.bottom)
        }
        getViewport(e, t) {
            let n = .5 - Math.max(-.5, Math.min(.5, e / 1e3 / 2)),
                r = this.heightMap,
                i = this.heightOracle,
                {
                    visibleTop: a,
                    visibleBottom: o
                } = this,
                s = new ep(r.lineAt(a - n * 1e3, W.ByHeight, i, 0, 0).from, r.lineAt(o + (1 - n) * 1e3, W.ByHeight, i, 0, 0).to);
            if (t) {
                let {
                    head: e
                } = t.range;
                if (e < s.from || e > s.to) {
                    let n = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
                        a = r.lineAt(e, W.ByPos, i, 0, 0),
                        o;
                    o = t.y == `center` ? (a.top + a.bottom) / 2 - n / 2 : t.y == `start` || t.y == `nearest` && e < s.from ? a.top : a.bottom - n, s = new ep(r.lineAt(o - 500, W.ByHeight, i, 0, 0).from, r.lineAt(o + n + 500, W.ByHeight, i, 0, 0).to)
                }
            }
            return s
        }
        mapViewport(e, t) {
            let n = t.mapPos(e.from, -1),
                r = t.mapPos(e.to, 1);
            return new ep(this.heightMap.lineAt(n, W.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(r, W.ByPos, this.heightOracle, 0, 0).to)
        }
        viewportIsAppropriate({
            from: e,
            to: t
        }, n = 0) {
            if (!this.inView) return !0;
            let {
                top: r
            } = this.heightMap.lineAt(e, W.ByPos, this.heightOracle, 0, 0), {
                bottom: i
            } = this.heightMap.lineAt(t, W.ByPos, this.heightOracle, 0, 0), {
                visibleTop: a,
                visibleBottom: o
            } = this;
            return (e == 0 || r <= a - Math.max(10, Math.min(-n, 250))) && (t == this.state.doc.length || i >= o + Math.max(10, Math.min(n, 250))) && r > a - 2e3 && i < o + 2e3
        }
        mapLineGaps(e, t) {
            if (!e.length || t.empty) return e;
            let n = [];
            for (let r of e) t.touchesRange(r.from, r.to) || n.push(new wf(t.mapPos(r.from), t.mapPos(r.to), r.size, r.displaySize));
            return n
        }
        ensureLineGaps(e, t) {
            let n = this.heightOracle.lineWrapping,
                r = n ? 1e4 : 2e3,
                i = r >> 1,
                a = r << 1;
            if (this.defaultTextDirection != R.LTR && !n) return [];
            let o = [],
                s = (r, a, c, l) => {
                    if (a - r < i) return;
                    let u = this.state.selection.main,
                        d = [u.from];
                    u.empty || d.push(u.to);
                    for (let e of d)
                        if (e > r && e < a) {
                            s(r, e - 10, c, l), s(e + 10, a, c, l);
                            return
                        }
                    let f = ip(e, e => e.from >= c.from && e.to <= c.to && Math.abs(e.from - r) < i && Math.abs(e.to - a) < i && !d.some(t => e.from < t && e.to > t));
                    if (!f) {
                        if (a < c.to && t && n && t.visibleRanges.some(e => e.from <= a && e.to >= a)) {
                            let e = t.moveToLineBoundary(E.cursor(a), !1, !0).head;
                            e > r && (a = e)
                        }
                        let e = this.gapSize(c, r, a, l);
                        f = new wf(r, a, e, n || e < 2e6 ? e : 2e6)
                    }
                    o.push(f)
                },
                c = t => {
                    if (t.length < a || t.type != F.Text) return;
                    let i = tp(t.from, t.to, this.stateDeco);
                    if (i.total < a) return;
                    let o = this.scrollTarget ? this.scrollTarget.range.head : null,
                        c, l;
                    if (n) {
                        let e = r / this.heightOracle.lineLength * this.heightOracle.lineHeight,
                            n, a;
                        if (o != null) {
                            let r = rp(i, o),
                                s = ((this.visibleBottom - this.visibleTop) / 2 + e) / t.height;
                            n = r - s, a = r + s
                        } else n = (this.visibleTop - t.top - e) / t.height, a = (this.visibleBottom - t.top + e) / t.height;
                        c = np(i, n), l = np(i, a)
                    } else {
                        let n = i.total * this.heightOracle.charWidth,
                            a = r * this.heightOracle.charWidth,
                            s = 0;
                        if (n > 2e6)
                            for (let n of e) n.from >= t.from && n.from < t.to && n.size != n.displaySize && n.from * this.heightOracle.charWidth + s < this.pixelViewport.left && (s = n.size - n.displaySize);
                        let u = this.pixelViewport.left + s,
                            d = this.pixelViewport.right + s,
                            f, p;
                        if (o != null) {
                            let e = rp(i, o),
                                t = ((d - u) / 2 + a) / n;
                            f = e - t, p = e + t
                        } else f = (u - a) / n, p = (d + a) / n;
                        c = np(i, f), l = np(i, p)
                    }
                    c > t.from && s(t.from, c, t, i), l < t.to && s(l, t.to, t, i)
                };
            for (let e of this.viewportLines) Array.isArray(e.type) ? e.type.forEach(c) : c(e);
            return o
        }
        gapSize(e, t, n, r) {
            let i = rp(r, n) - rp(r, t);
            return this.heightOracle.lineWrapping ? e.height * i : r.total * this.heightOracle.charWidth * i
        }
        updateLineGaps(e) {
            wf.same(e, this.lineGaps) || (this.lineGaps = e, this.lineGapDeco = I.set(e.map(e => e.draw(this, this.heightOracle.lineWrapping))))
        }
        computeVisibleRanges(e) {
            let t = this.stateDeco;
            this.lineGaps.length && (t = t.concat(this.lineGapDeco));
            let n = [];
            j.spans(t, this.viewport.from, this.viewport.to, {
                span(e, t) {
                    n.push({
                        from: e,
                        to: t
                    })
                },
                point() {}
            }, 20);
            let r = 0;
            if (n.length != this.visibleRanges.length) r = 12;
            else
                for (let t = 0; t < n.length && !(r & 8); t++) {
                    let i = this.visibleRanges[t],
                        a = n[t];
                    (i.from != a.from || i.to != a.to) && (r |= 4, e && e.mapPos(i.from, -1) == a.from && e.mapPos(i.to, 1) == a.to || (r |= 8))
                }
            return this.visibleRanges = n, r
        }
        lineBlockAt(e) {
            return e >= this.viewport.from && e <= this.viewport.to && this.viewportLines.find(t => t.from <= e && t.to >= e) || cp(this.heightMap.lineAt(e, W.ByPos, this.heightOracle, 0, 0), this.scaler)
        }
        lineBlockAtHeight(e) {
            return e >= this.viewportLines[0].top && e <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find(t => t.top <= e && t.bottom >= e) || cp(this.heightMap.lineAt(this.scaler.fromDOM(e), W.ByHeight, this.heightOracle, 0, 0), this.scaler)
        }
        getScrollOffset() {
            return this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop * this.scaleY : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top
        }
        scrollAnchorAt(e) {
            let t = this.lineBlockAtHeight(e + 12 - this.paddingTop);
            return t.from >= this.viewport.from || this.viewportLines[0].top - e > 200 ? t : this.viewportLines[0]
        }
        elementAtHeight(e) {
            return cp(this.heightMap.blockAt(this.scaler.fromDOM(e), this.heightOracle, 0, 0), this.scaler)
        }
        get docHeight() {
            return this.scaler.toDOM(this.heightMap.height)
        }
        get contentHeight() {
            return this.docHeight + this.paddingTop + this.paddingBottom
        }
    },
    ep = class {
        constructor(e, t) {
            this.from = e, this.to = t
        }
    };

function tp(e, t, n) {
    let r = [],
        i = e,
        a = 0;
    return j.spans(n, e, t, {
        span() {},
        point(e, t) {
            e > i && (r.push({
                from: i,
                to: e
            }), a += e - i), i = t
        }
    }, 20), i < t && (r.push({
        from: i,
        to: t
    }), a += t - i), {
        total: a,
        ranges: r
    }
}

function np({
    total: e,
    ranges: t
}, n) {
    if (n <= 0) return t[0].from;
    if (n >= 1) return t[t.length - 1].to;
    let r = Math.floor(e * n);
    for (let e = 0;; e++) {
        let {
            from: n,
            to: i
        } = t[e], a = i - n;
        if (r <= a) return n + r;
        r -= a
    }
}

function rp(e, t) {
    let n = 0;
    for (let {
            from: r,
            to: i
        } of e.ranges) {
        if (t <= i) {
            n += t - r;
            break
        }
        n += i - r
    }
    return n / e.total
}

function ip(e, t) {
    for (let n of e)
        if (t(n)) return n
}
var ap = {
    toDOM(e) {
        return e
    },
    fromDOM(e) {
        return e
    },
    scale: 1,
    eq(e) {
        return e == this
    }
};

function op(e) {
    let t = e.facet(bs).filter(e => typeof e != `function`),
        n = e.facet(Ss).filter(e => typeof e != `function`);
    return n.length && t.push(j.join(n)), t
}
var sp = class e {
    constructor(e, t) {
        this.scale = e, this.viewports = t
    }
    static get(t, n, r) {
        let i = 0,
            a = 0,
            o = 0,
            s = r.map(({
                from: e,
                to: r
            }) => {
                let a = n.lineAt(e, W.ByPos, t, 0, 0).top,
                    o = n.lineAt(r, W.ByPos, t, 0, 0).bottom;
                return i += o - a, {
                    from: e,
                    to: r,
                    top: a,
                    bottom: o,
                    domTop: 0,
                    domBottom: 0
                }
            });
        if (n.height - i < 10) return ap;
        let c = (7e6 - i) / (n.height - i);
        for (let e of s) e.domTop = o + (e.top - a) * c, o = e.domBottom = e.domTop + (e.bottom - e.top), a = e.bottom;
        return new e(c, s)
    }
    toDOM(e) {
        for (let t = 0, n = 0, r = 0;; t++) {
            let i = t < this.viewports.length ? this.viewports[t] : null;
            if (!i || e < i.top) return r + (e - n) * this.scale;
            if (e <= i.bottom) return i.domTop + (e - i.top);
            n = i.bottom, r = i.domBottom
        }
    }
    fromDOM(e) {
        for (let t = 0, n = 0, r = 0;; t++) {
            let i = t < this.viewports.length ? this.viewports[t] : null;
            if (!i || e < i.domTop) return n + (e - r) / this.scale;
            if (e <= i.domBottom) return i.top + (e - i.domTop);
            n = i.bottom, r = i.domBottom
        }
    }
    eq(t) {
        return t instanceof e && this.scale == t.scale && this.viewports.length == t.viewports.length && this.viewports.every((e, n) => e.from == t.viewports[n].from && e.to == t.viewports[n].to)
    }
};

function cp(e, t) {
    if (t.scale == 1) return e;
    let n = t.toDOM(e.top),
        r = t.toDOM(e.bottom);
    return new sf(e.from, e.length, n, r - n, Array.isArray(e._content) ? e._content.map(e => cp(e, t)) : e._content)
}
var lp = D.define({
        combine: e => e.join(` `)
    }),
    up = D.define({
        combine: e => e.indexOf(!0) > -1
    }),
    dp = br.newName(),
    fp = br.newName(),
    pp = br.newName(),
    mp = {
        "&light": `.` + fp,
        "&dark": `.` + pp
    };

function hp(e, t, n) {
    return new br(t, {
        finish(t) {
            return /&/.test(t) ? t.replace(/&\w*/, t => {
                if (t == `&`) return e;
                if (!n || !n[t]) throw RangeError(`Unsupported selector: ${t}`);
                return n[t]
            }) : e + ` ` + t
        }
    })
}
var gp = hp(`.` + dp, {
        "&": {
            position: `relative !important`,
            boxSizing: `border-box`,
            "&.cm-focused": {
                outline: `1px dotted #212121`
            },
            display: `flex !important`,
            flexDirection: `column`
        },
        ".cm-scroller": {
            display: `flex !important`,
            alignItems: `flex-start !important`,
            fontFamily: `monospace`,
            lineHeight: 1.4,
            height: `100%`,
            overflowX: `auto`,
            position: `relative`,
            zIndex: 0,
            overflowAnchor: `none`,
            "--scroll-offset": ``,
            "& > *": {
                transform: `translateY(var(--scroll-offset))`
            }
        },
        ".cm-content": {
            margin: 0,
            flexGrow: 2,
            flexShrink: 0,
            display: `block`,
            whiteSpace: `pre`,
            wordWrap: `normal`,
            boxSizing: `border-box`,
            minHeight: `100%`,
            padding: `4px 0`,
            outline: `none`,
            "&[contenteditable=true]": {
                WebkitUserModify: `read-write-plaintext-only`
            }
        },
        ".cm-lineWrapping": {
            whiteSpace_fallback: `pre-wrap`,
            whiteSpace: `break-spaces`,
            wordBreak: `break-word`,
            overflowWrap: `anywhere`,
            flexShrink: 1
        },
        "&light .cm-content": {
            caretColor: `black`
        },
        "&dark .cm-content": {
            caretColor: `white`
        },
        ".cm-line": {
            display: `block`,
            padding: `0 2px 0 6px`
        },
        ".cm-wrapper-partial-top": {
            borderTopWidth: `0 !important`,
            paddingTop: `0 !important`
        },
        ".cm-layer": {
            userSelect: `none`,
            position: `absolute`,
            left: 0,
            top: 0,
            contain: `size style`,
            "& > *": {
                position: `absolute`
            }
        },
        "&light .cm-selectionBackground": {
            background: `#d9d9d9`
        },
        "&dark .cm-selectionBackground": {
            background: `#222`
        },
        "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
            background: `#d7d4f0`
        },
        "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
            background: `#233`
        },
        ".cm-cursorLayer": {
            pointerEvents: `none`
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer": {
            animation: `steps(1) cm-blink 1.2s infinite`
        },
        "@keyframes cm-blink": {
            "0%": {},
            "50%": {
                opacity: 0
            },
            "100%": {}
        },
        "@keyframes cm-blink2": {
            "0%": {},
            "50%": {
                opacity: 0
            },
            "100%": {}
        },
        ".cm-cursor, .cm-dropCursor": {
            borderLeft: `1.2px solid black`,
            marginLeft: `-0.6px`,
            pointerEvents: `none`
        },
        ".cm-cursor": {
            display: `none`
        },
        "&dark .cm-cursor": {
            borderLeftColor: `#ddd`
        },
        ".cm-selectionHandle": {
            backgroundColor: `currentColor`,
            width: `1.5px`,
            display: `none`
        },
        ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
            content: `""`,
            backgroundColor: `inherit`,
            borderRadius: `50%`,
            width: `8px`,
            height: `8px`,
            position: `absolute`,
            left: `-3.25px`
        },
        ".cm-selectionHandle-start::before": {
            top: `-8px`
        },
        ".cm-selectionHandle-end::before": {
            bottom: `-8px`
        },
        ".cm-dropCursor": {
            position: `absolute`
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": {
            display: `block`
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionHandle": {
            display: `block`
        },
        ".cm-iso": {
            unicodeBidi: `isolate`
        },
        ".cm-announced": {
            position: `fixed`,
            top: `-10000px`
        },
        "@media print": {
            ".cm-announced": {
                display: `none`
            }
        },
        "&light .cm-activeLine": {
            backgroundColor: `#cceeff44`
        },
        "&dark .cm-activeLine": {
            backgroundColor: `#99eeff33`
        },
        "&light .cm-specialChar": {
            color: `red`
        },
        "&dark .cm-specialChar": {
            color: `#f78`
        },
        ".cm-gutters": {
            flexShrink: 0,
            display: `flex`,
            height: `100%`,
            boxSizing: `border-box`,
            zIndex: 200
        },
        ".cm-gutters-before": {
            insetInlineStart: 0
        },
        ".cm-gutters-after": {
            insetInlineEnd: 0
        },
        "&light .cm-gutters": {
            backgroundColor: `#f5f5f5`,
            color: `#6c6c6c`,
            border: `0px solid #ddd`,
            "&.cm-gutters-before": {
                borderRightWidth: `1px`
            },
            "&.cm-gutters-after": {
                borderLeftWidth: `1px`
            }
        },
        "&dark .cm-gutters": {
            backgroundColor: `#333338`,
            color: `#ccc`
        },
        ".cm-gutter": {
            display: `flex !important`,
            flexDirection: `column`,
            flexShrink: 0,
            boxSizing: `border-box`,
            minHeight: `100%`,
            overflow: `hidden`
        },
        ".cm-gutterElement": {
            boxSizing: `border-box`
        },
        ".cm-lineNumbers .cm-gutterElement": {
            padding: `0 3px 0 5px`,
            minWidth: `20px`,
            textAlign: `right`,
            whiteSpace: `nowrap`
        },
        "&light .cm-activeLineGutter": {
            backgroundColor: `#e2f2ff`
        },
        "&dark .cm-activeLineGutter": {
            backgroundColor: `#222227`
        },
        ".cm-panels": {
            boxSizing: `border-box`,
            position: `sticky`,
            left: 0,
            right: 0,
            zIndex: 300
        },
        "&light .cm-panels": {
            backgroundColor: `#f5f5f5`,
            color: `black`
        },
        ".cm-panels-top": {
            top: `0`
        },
        ".cm-panels-bottom": {
            bottom: `0`
        },
        "&light .cm-panels-top": {
            borderBottom: `1px solid #ddd`
        },
        "&light .cm-panels-bottom": {
            borderTop: `1px solid #ddd`
        },
        "&dark .cm-panels": {
            backgroundColor: `#333338`,
            color: `white`
        },
        ".cm-dialog": {
            padding: `2px 19px 4px 6px`,
            position: `relative`,
            "& label": {
                fontSize: `80%`
            }
        },
        ".cm-dialog-close": {
            position: `absolute`,
            top: `3px`,
            right: `4px`,
            backgroundColor: `inherit`,
            border: `none`,
            font: `inherit`,
            fontSize: `14px`,
            padding: `0`
        },
        ".cm-tab": {
            display: `inline-block`,
            overflow: `hidden`,
            verticalAlign: `bottom`
        },
        ".cm-widgetBuffer": {
            verticalAlign: `baseline`,
            height: `1em`,
            width: 0,
            display: `inline`
        },
        ".cm-placeholder": {
            color: `#888`,
            display: `inline-block`,
            verticalAlign: `top`,
            userSelect: `none`
        },
        ".cm-highlightSpace": {
            background: `radial-gradient(circle at 50% 55%, #aaa 20%, transparent 0) no-repeat`,
            backgroundSize: `.4em`,
            backgroundPosition: `calc(min(50%, 0px)) center`
        },
        ".cm-highlightTab": {
            backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`,
            backgroundSize: `auto 100%`,
            backgroundPosition: `right 90%`,
            backgroundRepeat: `no-repeat`
        },
        ".cm-trailingSpace": {
            backgroundColor: `#ff332255`
        },
        ".cm-button": {
            verticalAlign: `middle`,
            color: `inherit`,
            fontSize: `70%`,
            padding: `.2em 1em`,
            borderRadius: `1px`
        },
        "&light .cm-button": {
            backgroundImage: `linear-gradient(#eff1f5, #d9d9df)`,
            border: `1px solid #888`,
            "&:active": {
                backgroundImage: `linear-gradient(#b4b4b4, #d0d3d6)`
            }
        },
        "&dark .cm-button": {
            backgroundImage: `linear-gradient(#393939, #111)`,
            border: `1px solid #888`,
            "&:active": {
                backgroundImage: `linear-gradient(#111, #333)`
            }
        },
        ".cm-textfield": {
            verticalAlign: `middle`,
            color: `inherit`,
            fontSize: `70%`,
            border: `1px solid silver`,
            padding: `.2em .5em`
        },
        "&light .cm-textfield": {
            backgroundColor: `white`
        },
        "&dark .cm-textfield": {
            border: `1px solid #555`,
            backgroundColor: `inherit`
        }
    }, mp),
    _p = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
    },
    vp = P.ie && P.ie_version <= 11,
    yp = class {
        constructor(e) {
            this.view = e, this.active = !1, this.editContext = null, this.selectionRange = new ga, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = e.contentDOM, this.observer = new MutationObserver(t => {
                for (let e of t) this.queue.push(e);
                (P.ie && P.ie_version <= 11 || P.ios && e.composing) && t.some(e => e.type == `childList` && e.removedNodes.length || e.type == `characterData` && e.oldValue.length > e.target.nodeValue.length) || P.ios && t.some(e => e.type == `childList` && Array.prototype.some.call(e.addedNodes, sa)) ? this.flushSoon() : this.flush()
            }), window.EditContext && P.android && e.constructor.EDIT_CONTEXT !== !1 && !(P.chrome && P.chrome_version < 126) && (this.editContext = new Cp(e), e.state.facet(ps) && (e.contentDOM.editContext = this.editContext.editContext)), vp && (this.onCharData = e => {
                this.queue.push({
                    target: e.target,
                    type: `characterData`,
                    oldValue: e.prevValue
                }), this.flushSoon()
            }), this.onSelectionChange = this.onSelectionChange.bind(this), this.onResize = this.onResize.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), this.onScrollEnd = this.onScrollEnd.bind(this), window.matchMedia && (this.printQuery = window.matchMedia(`print`)), typeof ResizeObserver == `function` && (this.resizeScroll = new ResizeObserver(() => {
                this.view.docView?.lastUpdate < Date.now() - 75 && this.onResize()
            }), this.resizeScroll.observe(e.scrollDOM)), this.addWindowListeners(this.win = e.win), this.start(), typeof IntersectionObserver == `function` && (this.intersection = new IntersectionObserver(e => {
                this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), e.length > 0 && e[e.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent(`Event`)))
            }, {
                threshold: [0, .001]
            }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver(e => {
                e.length > 0 && e[e.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent(`Event`))
            }, {})), this.listenForScroll(), this.readSelectionRange()
        }
        onScrollChanged(e) {
            this.view.inputState.runHandlers(`scroll`, e), this.intersecting && this.view.measure()
        }
        onScroll(e) {
            this.intersecting && this.flush(this.pendingRecords().length > 0), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(e)
        }
        onScrollEnd(e) {
            P.ios && this.view.inputState.clearContentOffset()
        }
        onResize() {
            this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout(() => {
                this.resizeTimeout = -1, this.view.requestMeasure()
            }, 50))
        }
        onPrint(e) {
            (e.type != `change` && e.type || e.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout(() => {
                this.view.viewState.printing = !1, this.view.requestMeasure()
            }, 500))
        }
        updateGaps(e) {
            if (this.gapIntersection && (e.length != this.gaps.length || this.gaps.some((t, n) => t != e[n]))) {
                this.gapIntersection.disconnect();
                for (let t of e) this.gapIntersection.observe(t);
                this.gaps = e
            }
        }
        onSelectionChange(e) {
            let t = this.selectionChanged;
            if (!this.readSelectionRange() || this.delayedAndroidKey) return;
            let {
                view: n
            } = this, r = this.selectionRange;
            if (n.state.facet(ps) ? n.root.activeElement != this.dom : !ra(this.dom, r)) return;
            let i = r.anchorNode && n.docView.tile.nearest(r.anchorNode);
            i && i.isWidget() && i.widget.ignoreEvent(e) ? t || (this.selectionChanged = !1) : (P.ie && P.ie_version <= 11 || P.android && P.chrome) && !n.state.selection.main.empty && r.focusNode && aa(r.focusNode, r.focusOffset, r.anchorNode, r.anchorOffset) ? this.flushSoon() : this.flush(!1)
        }
        readSelectionRange() {
            let {
                view: e
            } = this, t = e.dom.isConnected ? ta(e.root) : null;
            if (!t) return !1;
            let n = P.safari && e.root.nodeType == 11 && e.root.activeElement == this.dom && Sp(this.view, t) || t;
            if (!n || this.selectionRange.eq(n)) return !1;
            let r = ra(this.dom, n);
            return r && !this.selectionChanged && e.inputState.lastFocusTime > Date.now() - 200 && e.inputState.lastTouchTime < Date.now() - 300 && Ta(this.dom, n) && this.view.updateState == 0 ? (this.view.inputState.lastFocusTime = 0, e.docView.updateSelection(), !1) : (this.selectionRange.setRange(n), r && (this.selectionChanged = !0), !0)
        }
        setSelectionRange(e, t) {
            this.selectionRange.set(e.node, e.offset, t.node, t.offset), this.selectionChanged = !1
        }
        clearSelectionRange() {
            this.selectionRange.set(null, 0, null, 0)
        }
        listenForScroll() {
            this.parentCheck = -1;
            let e = 0,
                t = null;
            for (let n = this.dom; n;)
                if (L(n)) !t && e < this.scrollTargets.length && this.scrollTargets[e] == n ? e++ : t ||= this.scrollTargets.slice(0, e), t && t.push(n), n = n.assignedSlot || n.parentNode;
                else if (n.nodeType == 11) n = n.host;
            else break;
            if (e < this.scrollTargets.length && !t && (t = this.scrollTargets.slice(0, e)), t) {
                for (let e of this.scrollTargets) e.removeEventListener(`scroll`, this.onScroll), e.removeEventListener(`scrollend`, this.onScrollEnd);
                for (let e of this.scrollTargets = t) e.addEventListener(`scroll`, this.onScroll), e.addEventListener(`scrollend`, this.onScrollEnd)
            }
        }
        ignore(e) {
            if (!this.active) return e();
            try {
                return this.stop(), e()
            } finally {
                this.start(), this.clear()
            }
        }
        start() {
            this.active ||= (this.observer.observe(this.dom, _p), vp && this.dom.addEventListener(`DOMCharacterDataModified`, this.onCharData), !0)
        }
        stop() {
            this.active && (this.active = !1, this.observer.disconnect(), vp && this.dom.removeEventListener(`DOMCharacterDataModified`, this.onCharData))
        }
        clear() {
            this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
        }
        delayAndroidKey(e, t) {
            if (!this.delayedAndroidKey) {
                let e = () => {
                    let e = this.delayedAndroidKey;
                    e && (this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = e.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && e.force && Ca(this.dom, e.key, e.keyCode))
                };
                this.flushingAndroidKey = this.view.win.requestAnimationFrame(e)
            }
            this.delayedAndroidKey && e != `Enter` || (this.delayedAndroidKey = {
                key: e,
                keyCode: t,
                force: this.lastChange < Date.now() - 50 || !!this.delayedAndroidKey?.force
            })
        }
        clearDelayedAndroidKey() {
            this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
        }
        flushSoon() {
            this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame(() => {
                this.delayedFlush = -1, this.flush()
            }))
        }
        clearDelayedFlush() {
            this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1)
        }
        forceFlush() {
            this.clearDelayedFlush(), this.flush()
        }
        pendingRecords() {
            for (let e of this.observer.takeRecords()) this.queue.push(e);
            return this.queue
        }
        processRecords() {
            let e = this.pendingRecords();
            e.length && (this.queue = [], this.view.viewState.setMustMeasure());
            let t = -1,
                n = -1,
                r = !1;
            for (let i of e) {
                let e = this.readMutation(i);
                e && (e.typeOver && (r = !0), t == -1 ? {
                    from: t,
                    to: n
                } = e : (t = Math.min(e.from, t), n = Math.max(e.to, n)))
            }
            return {
                from: t,
                to: n,
                typeOver: r
            }
        }
        readChange() {
            let {
                from: e,
                to: t,
                typeOver: n
            } = this.processRecords(), r = this.selectionChanged && ra(this.dom, this.selectionRange);
            if (e < 0 && !r) return null;
            e > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
            let i = new lu(this.view, e, t, n);
            return this.view.docView.domChanged = {
                newSel: i.newSel ? i.newSel.main : null
            }, i
        }
        flush(e = !0) {
            if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
            e && this.readSelectionRange();
            let t = this.selectionChanged,
                n = this.readChange();
            if (!n) return this.view.requestMeasure(), !1;
            let r = this.view.state;
            P.android && P.chrome && !n.domChanged && n.newSel && (n.newSel.main.from == r.selection.main.from || n.newSel.main.to == r.selection.main.to) && this.view.inputState.scheduleAndroidSelectionEnd();
            let i = du(this.view, n);
            return this.view.state == r && (n.domChanged || t) && this.view.update([]), i
        }
        readMutation(e) {
            let t = this.view.docView.tile.nearest(e.target);
            if (!t || t.isWidget()) return null;
            if (t.markDirty(e.type == `attributes`), e.type == `childList`) {
                let n = bp(t, e.previousSibling || e.target.previousSibling, -1),
                    r = bp(t, e.nextSibling || e.target.nextSibling, 1);
                return {
                    from: n ? t.posAfter(n) : t.posAtStart,
                    to: r ? t.posBefore(r) : t.posAtEnd,
                    typeOver: !1
                }
            }
            return e.type == `characterData` ? {
                from: t.posAtStart,
                to: t.posAtEnd,
                typeOver: e.target.nodeValue == e.oldValue
            } : null
        }
        setWindow(e) {
            e != this.win && (this.removeWindowListeners(this.win), this.win = e, this.addWindowListeners(this.win))
        }
        addWindowListeners(e) {
            e.addEventListener(`resize`, this.onResize), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener(`change`, this.onPrint) : this.printQuery.addListener(this.onPrint) : e.addEventListener(`beforeprint`, this.onPrint), e.addEventListener(`scroll`, this.onScroll), e.addEventListener(`scrollend`, this.onScrollEnd), e.document.addEventListener(`selectionchange`, this.onSelectionChange)
        }
        removeWindowListeners(e) {
            e.removeEventListener(`scroll`, this.onScroll), e.removeEventListener(`scrollend`, this.onScrollEnd), e.removeEventListener(`resize`, this.onResize), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener(`change`, this.onPrint) : this.printQuery.removeListener(this.onPrint) : e.removeEventListener(`beforeprint`, this.onPrint), e.document.removeEventListener(`selectionchange`, this.onSelectionChange)
        }
        update(e) {
            this.editContext && (this.editContext.update(e), e.startState.facet(ps) != e.state.facet(ps) && (e.view.contentDOM.editContext = e.state.facet(ps) ? this.editContext.editContext : null))
        }
        destroy() {
            var e, t, n;
            this.stop(), (e = this.intersection) == null || e.disconnect(), (t = this.gapIntersection) == null || t.disconnect(), (n = this.resizeScroll) == null || n.disconnect();
            for (let e of this.scrollTargets) e.removeEventListener(`scroll`, this.onScroll), e.removeEventListener(`scrollend`, this.onScrollEnd);
            this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
        }
    };

function bp(e, t, n) {
    for (; t;) {
        let r = V.get(t);
        if (r && r.parent == e) return r;
        let i = t.parentNode;
        t = i == e.dom ? n > 0 ? t.nextSibling : t.previousSibling : i
    }
    return null
}

function xp(e, t) {
    let n = t.startContainer,
        r = t.startOffset,
        i = t.endContainer,
        a = t.endOffset,
        o = e.docView.domAtPos(e.state.selection.main.anchor, 1);
    return aa(o.node, o.offset, i, a) && ([n, r, i, a] = [i, a, n, r]), {
        anchorNode: n,
        anchorOffset: r,
        focusNode: i,
        focusOffset: a
    }
}

function Sp(e, t) {
    if (t.getComposedRanges) {
        let n = t.getComposedRanges(e.root)[0];
        if (n) return xp(e, n)
    }
    let n = null;

    function r(e) {
        e.preventDefault(), e.stopImmediatePropagation(), n = e.getTargetRanges()[0]
    }
    return e.contentDOM.addEventListener(`beforeinput`, r, !0), e.dom.ownerDocument.execCommand(`indent`), e.contentDOM.removeEventListener(`beforeinput`, r, !0), n ? xp(e, n) : null
}
var Cp = class {
        constructor(e) {
            this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(e.state);
            let t = this.editContext = new window.EditContext({
                text: e.state.doc.sliceString(this.from, this.to),
                selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, e.state.selection.main.anchor))),
                selectionEnd: this.toContextPos(e.state.selection.main.head)
            });
            this.handlers.textupdate = n => {
                let r = e.state.selection.main,
                    {
                        anchor: i,
                        head: a
                    } = r,
                    o = this.toEditorPos(n.updateRangeStart),
                    s = this.toEditorPos(n.updateRangeEnd);
                e.inputState.composing >= 0 && !this.composing && (this.composing = {
                    contextBase: n.updateRangeStart,
                    editorBase: o,
                    drifted: !1
                });
                let c = s - o > n.text.length;
                o == this.from && i < this.from ? o = i : s == this.to && i > this.to && (s = i);
                let l = mu(e.state.sliceDoc(o, s), n.text, (c ? r.from : r.to) - o, c ? `end` : null);
                if (!l) {
                    let t = E.single(this.toEditorPos(n.selectionStart), this.toEditorPos(n.selectionEnd));
                    _u(t, r) || e.dispatch({
                        selection: t,
                        userEvent: `select`
                    });
                    return
                }
                let u = {
                    from: l.from + o,
                    to: l.toA + o,
                    insert: x.of(n.text.slice(l.from, l.toB).split(`
`))
                };
                if ((P.mac || P.android) && u.from == a - 1 && /^\. ?$/.test(n.text) && e.contentDOM.getAttribute(`autocorrect`) == `off` && (u = {
                        from: o,
                        to: s,
                        insert: x.of([n.text.replace(`.`, ` `)])
                    }), this.pendingContextChange = u, !e.state.readOnly) {
                    let t = this.to - this.from + (u.to - u.from + u.insert.length);
                    fu(e, u, E.single(this.toEditorPos(n.selectionStart, t), this.toEditorPos(n.selectionEnd, t)))
                }
                this.pendingContextChange && (this.revertPending(e.state), this.setSelection(e.state)), u.from < u.to && !u.insert.length && e.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(t.text.slice(Math.max(0, n.updateRangeStart - 1), Math.min(t.text.length, n.updateRangeStart + 1))) && this.handlers.compositionend(n)
            }, this.handlers.characterboundsupdate = n => {
                let r = [],
                    i = null;
                for (let t = this.toEditorPos(n.rangeStart), a = this.toEditorPos(n.rangeEnd); t < a; t++) {
                    let n = e.coordsForChar(t);
                    i = n && new DOMRect(n.left, n.top, n.right - n.left, n.bottom - n.top) || i || new DOMRect, r.push(i)
                }
                t.updateCharacterBounds(n.rangeStart, r)
            }, this.handlers.textformatupdate = t => {
                let n = [];
                for (let e of t.getTextFormats()) {
                    let t = e.underlineStyle,
                        r = e.underlineThickness;
                    if (!/none/i.test(t) && !/none/i.test(r)) {
                        let i = this.toEditorPos(e.rangeStart),
                            a = this.toEditorPos(e.rangeEnd);
                        if (i < a) {
                            let e = `text-decoration: underline ${/^[a-z]/.test(t)?t+` `:t==`Dashed`?`dashed `:t==`Squiggle`?`wavy `:``}${/thin/i.test(r)?1:2}px`;
                            n.push(I.mark({
                                attributes: {
                                    style: e
                                }
                            }).range(i, a))
                        }
                    }
                }
                e.dispatch({
                    effects: fs.of(I.set(n))
                })
            }, this.handlers.compositionstart = () => {
                e.inputState.composing < 0 && (e.inputState.composing = 0, e.inputState.compositionFirstChange = !0)
            }, this.handlers.compositionend = () => {
                if (e.inputState.composing = -1, e.inputState.compositionFirstChange = null, this.composing) {
                    let {
                        drifted: t
                    } = this.composing;
                    this.composing = null, t && this.reset(e.state)
                }
            };
            for (let e in this.handlers) t.addEventListener(e, this.handlers[e]);
            this.measureReq = {
                read: e => {
                    let t = ta(e.root);
                    t && t.rangeCount && this.editContext.updateSelectionBounds(t.getRangeAt(0).getBoundingClientRect())
                }
            }
        }
        applyEdits(e) {
            let t = 0,
                n = !1,
                r = this.pendingContextChange;
            return e.changes.iterChanges((i, a, o, s, c) => {
                if (n) return;
                let l = c.length - (a - i);
                if (r && a >= r.to) {
                    if (r.from == i && r.to == a && r.insert.eq(c)) {
                        r = this.pendingContextChange = null, t += l, this.to += l;
                        return
                    }
                    r = null, this.revertPending(e.state)
                }
                if (i += t, (a += t) <= this.from) this.from += l, this.to += l;
                else if (i < this.to) {
                    if (i < this.from || a > this.to || this.to - this.from + c.length > 3e4) {
                        n = !0;
                        return
                    }
                    this.editContext.updateText(this.toContextPos(i), this.toContextPos(a), c.toString()), this.to += l
                }
                t += l
            }), r && !n && this.revertPending(e.state), !n
        }
        update(e) {
            let t = this.pendingContextChange,
                n = e.startState.selection.main;
            this.composing && (this.composing.drifted || !e.changes.touchesRange(n.from, n.to) && e.transactions.some(e => !e.isUserEvent(`input.type`) && e.changes.touchesRange(this.from, this.to))) ? (this.composing.drifted = !0, this.composing.editorBase = e.changes.mapPos(this.composing.editorBase)) : !this.applyEdits(e) || !this.rangeIsValid(e.state) ? (this.pendingContextChange = null, this.reset(e.state)) : (e.docChanged || e.selectionSet || t) && this.setSelection(e.state), (e.geometryChanged || e.docChanged || e.selectionSet) && e.view.requestMeasure(this.measureReq)
        }
        resetRange(e) {
            let {
                head: t
            } = e.selection.main;
            this.from = Math.max(0, t - 1e4), this.to = Math.min(e.doc.length, t + 1e4)
        }
        reset(e) {
            this.resetRange(e), this.editContext.updateText(0, this.editContext.text.length, e.doc.sliceString(this.from, this.to)), this.setSelection(e)
        }
        revertPending(e) {
            let t = this.pendingContextChange;
            this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(t.from), this.toContextPos(t.from + t.insert.length), e.doc.sliceString(t.from, t.to))
        }
        setSelection(e) {
            let {
                main: t
            } = e.selection, n = this.toContextPos(Math.max(this.from, Math.min(this.to, t.anchor))), r = this.toContextPos(t.head);
            (this.editContext.selectionStart != n || this.editContext.selectionEnd != r) && this.editContext.updateSelection(n, r)
        }
        rangeIsValid(e) {
            let {
                head: t
            } = e.selection.main;
            return !(this.from > 0 && t - this.from < 500 || this.to < e.doc.length && this.to - t < 500 || this.to - this.from > 3e4)
        }
        toEditorPos(e, t = this.to - this.from) {
            e = Math.min(e, t);
            let n = this.composing;
            return n && n.drifted ? n.editorBase + (e - n.contextBase) : e + this.from
        }
        toContextPos(e) {
            let t = this.composing;
            return t && t.drifted ? t.contextBase + (e - t.editorBase) : e - this.from
        }
        destroy() {
            for (let e in this.handlers) this.editContext.removeEventListener(e, this.handlers[e])
        }
    },
    G = class e {
        get state() {
            return this.viewState.state
        }
        get viewport() {
            return this.viewState.viewport
        }
        get visibleRanges() {
            return this.viewState.visibleRanges
        }
        get inView() {
            return this.viewState.inView
        }
        get composing() {
            return !!this.inputState && this.inputState.composing > 0
        }
        get compositionStarted() {
            return !!this.inputState && this.inputState.composing >= 0
        }
        get root() {
            return this._root
        }
        get win() {
            return this.dom.ownerDocument.defaultView || window
        }
        constructor(e = {}) {
            this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.clearAnnouncement = -1, this.contentDOM = document.createElement(`div`), this.scrollDOM = document.createElement(`div`), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = `cm-scroller`, this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement(`div`), this.announceDOM.className = `cm-announced`, this.announceDOM.setAttribute(`aria-live`, `polite`), this.dom = document.createElement(`div`), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), e.parent && e.parent.appendChild(this.dom);
            let {
                dispatch: t
            } = e;
            this.dispatchTransactions = e.dispatchTransactions || t && (e => e.forEach(e => t(e, this))) || (e => this.update(e)), this.dispatch = this.dispatch.bind(this), this._root = e.root || wa(e.parent) || document, this.viewState = new Ef(this, e.state || A.create(e)), e.scrollTo && e.scrollTo.is(ds) && (this.viewState.scrollTarget = e.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(hs).map(e => new _s(e));
            for (let e of this.plugins) e.update(this);
            this.observer = new yp(this), this.inputState = new vu(this), this.inputState.ensureHandlers(this.plugins), this.docView = new ol(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), document.fonts?.ready && document.fonts.ready.then(() => {
                this.viewState.mustMeasureContent = `refresh`, this.requestMeasure()
            })
        }
        dispatch(...e) {
            let t = e.length == 1 && e[0] instanceof k ? e : e.length == 1 && Array.isArray(e[0]) ? e[0] : [this.state.update(...e)];
            this.dispatchTransactions(t, this)
        }
        update(t) {
            if (this.updateState != 0) throw Error(`Calls to EditorView.update are not allowed while an update is in progress`);
            let n = !1,
                r = !1,
                i, a = this.state;
            for (let e of t) {
                if (e.startState != a) throw RangeError(`Trying to update state with a transaction that doesn't start from the previous state.`);
                a = e.state
            }
            if (this.destroyed) {
                this.viewState.state = a;
                return
            }
            let o = this.hasFocus,
                s = 0,
                c = null;
            t.some(e => e.annotation(Sd)) ? (this.inputState.notifiedFocused = o, s = 1) : o != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = o, (c = Cd(a, o)) || (s = 1));
            let l = this.observer.delayedAndroidKey,
                u = null;
            if (l ? (this.observer.clearDelayedAndroidKey(), u = this.observer.readChange()) : this.observer.delayedFlush > -1 ? (this.observer.clearDelayedFlush(), u = this.observer.readChange()) : this.observer.clear(), (u && !this.state.doc.eq(a.doc) || !this.state.selection.eq(a.selection)) && (u = null), a.facet(A.phrases) != this.state.facet(A.phrases)) return this.setState(a);
            i = ac.create(this, a, t), i.flags |= s;
            let d = this.viewState.scrollTarget;
            try {
                this.updateState = 2;
                for (let n of t) {
                    if (d &&= d.map(n.changes), n.scrollIntoView) {
                        let {
                            main: t
                        } = n.state.selection, {
                            x: r,
                            y: i
                        } = this.state.facet(e.cursorScrollMargin);
                        d = new us(t.empty ? t : E.cursor(t.head, t.head > t.anchor ? -1 : 1), `nearest`, `nearest`, i, r)
                    }
                    for (let e of n.effects) e.is(ds) && (d = e.value.clip(this.state))
                }
                this.viewState.update(i, d), this.bidiCache = Ep.update(this.bidiCache, i.changes), i.empty || (this.updatePlugins(i), this.inputState.update(i)), n = this.docView.update(i), this.state.facet(rc) != this.styleModules && this.mountStyles(), r = this.updateAttrs(), this.showAnnouncements(t), this.docView.updateSelection(n, t.some(e => e.isUserEvent(`select.pointer`)))
            } finally {
                this.updateState = 0
            }
            if (i.startState.facet(lp) != i.state.facet(lp) && this.viewState.setMustMeasure(), (n || r || d || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), n && this.docViewUpdate(), !i.empty)
                for (let e of this.state.facet(ns)) try {
                    e(i)
                } catch (e) {
                    B(this.state, e, `update listener`)
                }(c || u) && Promise.resolve().then(() => {
                    c && this.state == c.startState && this.dispatch(c), u && !du(this, u) && l.force && Ca(this.contentDOM, l.key, l.keyCode)
                })
        }
        setState(e) {
            var t;
            if (this.updateState != 0) throw Error(`Calls to EditorView.setState are not allowed while an update is in progress`);
            if (this.destroyed) {
                this.viewState.state = e;
                return
            }
            this.updateState = 2;
            let n = this.hasFocus;
            try {
                for (let e of this.plugins) e.destroy(this);
                this.measureRequests = [], this.viewState = new Ef(this, e), this.plugins = e.facet(hs).map(e => new _s(e)), this.pluginMap.clear();
                for (let e of this.plugins) e.update(this);
                this.docView.destroy(), this.docView = new ol(this), this.inputState.ensureHandlers(this.plugins), (t = this.inputState.mouseSelection) == null || t.destroy(), this.inputState.draggedContent = null, this.mountStyles(), this.updateAttrs(), this.bidiCache = []
            } finally {
                this.updateState = 0
            }
            n && this.focus(), this.requestMeasure()
        }
        updatePlugins(e) {
            let t = e.startState.facet(hs),
                n = e.state.facet(hs);
            if (t != n) {
                let r = [];
                for (let i of n) {
                    let n = t.indexOf(i);
                    if (n < 0) r.push(new _s(i));
                    else {
                        let t = this.plugins[n];
                        t.mustUpdate = e, r.push(t)
                    }
                }
                for (let t of this.plugins) t.mustUpdate != e && t.destroy(this);
                this.plugins = r, this.pluginMap.clear()
            } else
                for (let t of this.plugins) t.mustUpdate = e;
            for (let e = 0; e < this.plugins.length; e++) this.plugins[e].update(this);
            t != n && this.inputState.ensureHandlers(this.plugins)
        }
        docViewUpdate() {
            for (let e of this.plugins) {
                let t = e.value;
                if (t && t.docViewUpdate) try {
                    t.docViewUpdate(this)
                } catch (e) {
                    B(this.state, e, `doc view update listener`)
                }
            }
        }
        measure(e = !0) {
            if (this.destroyed) return;
            if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) {
                this.measureScheduled = -1, this.requestMeasure();
                return
            }
            this.measureScheduled = 0, e && this.observer.forceFlush();
            let t = null,
                n = this.viewState.scrollParent,
                r = this.viewState.getScrollOffset(),
                {
                    scrollAnchorPos: i,
                    scrollAnchorHeight: a,
                    scaleY: o
                } = this.viewState;
            Math.abs(r - this.viewState.scrollOffset) > 1 && (a = -1), this.viewState.scrollAnchorHeight = -1;
            try {
                for (let e = 0;; e++) {
                    if (a < 0) {
                        if (Ea(n || this.win)) i = -1, a = this.viewState.heightMap.height / this.viewState.scaleY;
                        else {
                            let e = this.viewState.scrollAnchorAt(r);
                            i = e.from, a = e.top
                        }
                        o = this.viewState.scaleY
                    }
                    this.updateState = 1;
                    let s = this.viewState.measure();
                    if (!s && !this.measureRequests.length && this.viewState.scrollTarget == null) break;
                    if (e > 5) {
                        console.warn(this.measureRequests.length ? `Measure loop restarted more than 5 times` : `Viewport failed to stabilize`);
                        break
                    }
                    let c = [];
                    s & 4 || ([this.measureRequests, c] = [c, this.measureRequests]);
                    let l = c.map(e => {
                            try {
                                return e.read(this)
                            } catch (e) {
                                return B(this.state, e), Tp
                            }
                        }),
                        u = ac.create(this, this.state, []),
                        d = !1;
                    u.flags |= s, t ? t.flags |= s : t = u, this.updateState = 2, u.empty || (this.updatePlugins(u), this.inputState.update(u), this.updateAttrs(), (d = this.docView.update(u)) && this.docViewUpdate());
                    for (let e = 0; e < c.length; e++)
                        if (l[e] != Tp) try {
                            let t = c[e];
                            t.write && t.write(l[e], this)
                        } catch (e) {
                            B(this.state, e)
                        }
                    if (d && this.docView.updateSelection(!0), !u.viewportChanged && this.measureRequests.length == 0) {
                        if (this.viewState.editorHeight) {
                            if (this.viewState.scrollTarget) {
                                this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, a = -1;
                                continue
                            } {
                                let e = (i < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(i).top) / this.viewState.scaleY - a / o;
                                if ((e > 1 || e < -1) && (n == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                                    r += e, P.ios && this.inputState.lastIOSMomentumScroll > Date.now() - 100 ? this.inputState.offsetContentBy(e, n) : n ? i < 0 ? n.scrollTop = n.scrollHeight : n.scrollTop += e : this.win.scrollBy(0, e), a = -1;
                                    continue
                                }
                            }
                        }
                        break
                    }
                }
            } finally {
                this.updateState = 0, this.measureScheduled = -1
            }
            if (t && !t.empty)
                for (let e of this.state.facet(ns)) e(t)
        }
        get themeClasses() {
            return dp + ` ` + (this.state.facet(up) ? pp : fp) + ` ` + this.state.facet(lp)
        }
        updateAttrs() {
            let e = em(this, vs, {
                    class: `cm-editor` + (this.hasFocus ? ` cm-focused ` : ` `) + this.themeClasses
                }),
                t = {
                    spellcheck: `false`,
                    autocorrect: `off`,
                    autocapitalize: `off`,
                    writingsuggestions: `false`,
                    translate: `no`,
                    contenteditable: this.state.facet(ps) ? `true` : `false`,
                    class: `cm-content`,
                    style: `${P.tabSize}: ${this.state.tabSize}`,
                    role: `textbox`,
                    "aria-multiline": `true`
                };
            this.state.readOnly && (t[`aria-readonly`] = `true`), em(this, ys, t);
            let n = this.observer.ignore(() => {
                let n = _i(this.contentDOM, this.contentAttrs, t),
                    r = _i(this.dom, this.editorAttrs, e);
                return n || r
            });
            return this.editorAttrs = e, this.contentAttrs = t, n
        }
        showAnnouncements(t) {
            let n = !0;
            for (let r of t)
                for (let t of r.effects)
                    if (t.is(e.announce)) {
                        n &&= (this.announceDOM.textContent = ``, this.win.clearTimeout(this.clearAnnouncement), this.clearAnnouncement = this.win.setTimeout(() => {
                            this.announceDOM.textContent = `\xA0`
                        }, 200), !1);
                        let e = this.announceDOM.appendChild(document.createElement(`div`));
                        e.textContent = t.value
                    }
        }
        mountStyles() {
            this.styleModules = this.state.facet(rc);
            let t = this.state.facet(e.cspNonce);
            br.mount(this.root, this.styleModules.concat(gp).reverse(), t ? {
                nonce: t
            } : void 0)
        }
        readMeasured() {
            if (this.updateState == 2) throw Error(`Reading the editor layout isn't allowed during an update`);
            this.updateState == 0 && this.measureScheduled > -1 && this.measure(!1)
        }
        requestMeasure(e) {
            if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame(() => this.measure())), e) {
                if (this.measureRequests.indexOf(e) > -1) return;
                if (e.key != null) {
                    for (let t = 0; t < this.measureRequests.length; t++)
                        if (this.measureRequests[t].key === e.key) {
                            this.measureRequests[t] = e;
                            return
                        }
                }
                this.measureRequests.push(e)
            }
        }
        plugin(e) {
            let t = this.pluginMap.get(e);
            return (t === void 0 || t && t.plugin != e) && this.pluginMap.set(e, t = this.plugins.find(t => t.plugin == e) || null), t && t.update(this).value
        }
        get documentTop() {
            return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
        }
        get documentPadding() {
            return {
                top: this.viewState.paddingTop,
                bottom: this.viewState.paddingBottom
            }
        }
        get scaleX() {
            return this.viewState.scaleX
        }
        get scaleY() {
            return this.viewState.scaleY
        }
        elementAtHeight(e) {
            return this.readMeasured(), this.viewState.elementAtHeight(e)
        }
        lineBlockAtHeight(e) {
            return this.readMeasured(), this.viewState.lineBlockAtHeight(e)
        }
        get viewportLineBlocks() {
            return this.viewState.viewportLines
        }
        lineBlockAt(e) {
            return this.viewState.lineBlockAt(e)
        }
        get contentHeight() {
            return this.viewState.contentHeight
        }
        moveByChar(e, t, n) {
            return eu(this, e, Sl(this, e, t, n))
        }
        moveByGroup(e, t) {
            return eu(this, e, Sl(this, e, t, t => Cl(this, e.head, t)))
        }
        visualLineSide(e, t) {
            return t ? E.cursor(e.to, 1) : E.cursor(e.from, -1)
        }
        moveToLineBoundary(e, t, n = !0) {
            return xl(this, e, t, n)
        }
        moveVertically(e, t, n) {
            return eu(this, e, wl(this, e, t, n))
        }
        domAtPos(e, t = 1) {
            return this.docView.domAtPos(e, t)
        }
        posAtDOM(e, t = 0) {
            return this.docView.posFromDOM(e, t)
        }
        posAtCoords(e, t = !0) {
            this.readMeasured();
            let n = nu(this, e, t);
            return n && n.pos
        }
        posAndSideAtCoords(e, t = !0) {
            return this.readMeasured(), nu(this, e, t)
        }
        coordsAtPos(e, t = 1) {
            this.readMeasured();
            let n = this.state.doc.lineAt(e),
                r = this.bidiSpans(n),
                i = r[po.find(r, e - n.from, -1, t)];
            return n.length && (e == n.from && t < 0 || e == n.to && t > 0) && i.dir != this.textDirectionAt(n.from) && (e == n.to ? (e = n.from + i.from, t = 1) : (e = n.from + i.to, t = -1)), this.docView.coordsAt(e, t, i.dir == R.RTL)
        }
        coordsForChar(e) {
            return this.readMeasured(), this.docView.coordsForChar(e)
        }
        get defaultCharacterWidth() {
            return this.viewState.heightOracle.charWidth
        }
        get defaultLineHeight() {
            return this.viewState.heightOracle.lineHeight
        }
        get textDirection() {
            return this.viewState.defaultTextDirection
        }
        textDirectionAt(e) {
            return !this.state.facet(ss) || e < this.viewport.from || e > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(e))
        }
        get lineWrapping() {
            return this.viewState.heightOracle.lineWrapping
        }
        bidiSpans(e) {
            if (e.length > wp) return xo(e.length);
            let t = this.textDirectionAt(e.from),
                n;
            for (let r of this.bidiCache)
                if (r.from == e.from && r.dir == t && (r.fresh || mo(r.isolates, n = Ts(this, e)))) return r.order;
            n ||= Ts(this, e);
            let r = bo(e.text, t, n);
            return this.bidiCache.push(new Ep(e.from, e.to, t, n, !0, r)), r
        }
        get hasFocus() {
            return (this.dom.ownerDocument.hasFocus() || P.safari && this.inputState?.lastContextMenu > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
        }
        focus() {
            this.observer.ignore(() => {
                ba(this.contentDOM), this.docView.updateSelection()
            })
        }
        setRoot(e) {
            this._root != e && (this._root = e, this.observer.setWindow((e.nodeType == 9 ? e : e.ownerDocument).defaultView || window), this.mountStyles())
        }
        destroy() {
            this.root.activeElement == this.contentDOM && this.contentDOM.blur();
            for (let e of this.plugins) e.destroy(this);
            this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.win.clearTimeout(this.clearAnnouncement), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
        }
        static scrollIntoView(e, t = {}) {
            return ds.of(new us(typeof e == `number` ? E.cursor(e) : e, t.y ?? `nearest`, t.x ?? `nearest`, t.yMargin ?? 5, t.xMargin ?? 5))
        }
        scrollSnapshot() {
            let {
                scrollTop: e,
                scrollLeft: t
            } = this.scrollDOM, n = this.viewState.scrollAnchorAt(e);
            return ds.of(new us(E.cursor(n.from), `start`, `start`, n.top - e, t, !0))
        }
        setTabFocusMode(e) {
            e == null ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : typeof e == `boolean` ? this.inputState.tabFocusMode = e ? 0 : -1 : this.inputState.tabFocusMode != 0 && (this.inputState.tabFocusMode = Date.now() + e)
        }
        static domEventHandlers(e) {
            return gs.define(() => ({}), {
                eventHandlers: e
            })
        }
        static domEventObservers(e) {
            return gs.define(() => ({}), {
                eventObservers: e
            })
        }
        static theme(e, t) {
            let n = br.newName(),
                r = [lp.of(n), rc.of(hp(`.${n}`, e))];
            return t && t.dark && r.push(up.of(!0)), r
        }
        static baseTheme(e) {
            return _t.lowest(rc.of(hp(`.` + dp, e, mp)))
        }
        static findFromDOM(e) {
            let t = e.querySelector(`.cm-content`);
            return (t && V.get(t) || V.get(e))?.root?.view || null
        }
    };
G.styleModule = rc, G.inputHandler = rs, G.clipboardInputFilter = as, G.clipboardOutputFilter = os, G.scrollHandler = ls, G.focusChangeEffect = is, G.perLineTextDirection = ss, G.exceptionSink = ts, G.updateListener = ns, G.editable = ps, G.mouseSelectionStyle = es, G.dragMovesSelection = Eo, G.clickAddsSelectionRange = To, G.decorations = bs, G.blockWrappers = xs, G.outerDecorations = Ss, G.atomicRanges = Cs, G.bidiIsolatedRanges = ws, G.cursorScrollMargin = D.define({
    combine: e => {
        let t = 5,
            n = 5;
        for (let r of e) typeof r == `number` ? t = n = r : {
            x: t,
            y: n
        } = r;
        return {
            x: t,
            y: n
        }
    }
}), G.coveredMargins = tc, G.scrollMargins = ec, G.darkTheme = up, G.cspNonce = D.define({
    combine: e => e.length ? e[0] : ``
}), G.contentAttributes = ys, G.editorAttributes = vs, G.lineWrapping = G.contentAttributes.of({
    class: `cm-lineWrapping`
}), G.announce = O.define();
var wp = 4096,
    Tp = {},
    Ep = class e {
        constructor(e, t, n, r, i, a) {
            this.from = e, this.to = t, this.dir = n, this.isolates = r, this.fresh = i, this.order = a
        }
        static update(t, n) {
            if (n.empty && !t.some(e => e.fresh)) return t;
            let r = [],
                i = t.length ? t[t.length - 1].dir : R.LTR;
            for (let a = Math.max(0, t.length - 10); a < t.length; a++) {
                let o = t[a];
                o.dir == i && !n.touchesRange(o.from, o.to) && r.push(new e(n.mapPos(o.from, 1), n.mapPos(o.to, -1), o.dir, o.isolates, !1, o.order))
            }
            return r
        }
    };

function em(e, t, n) {
    for (let r = e.state.facet(t), i = r.length - 1; i >= 0; i--) {
        let t = r[i],
            a = typeof t == `function` ? t(e) : t;
        a && pi(a, n)
    }
    return n
}
var tm = P.mac ? `mac` : P.windows ? `win` : P.linux ? `linux` : `key`;

function nm(e, t) {
    let n = e.split(/-(?!$)/),
        r = n[n.length - 1],
        i, a, o, s;
    r == `Space` && (r = ` `);
    for (let e = 0; e < n.length - 1; ++e) {
        let r = n[e];
        if (/^(cmd|meta|m)$/i.test(r)) s = !0;
        else if (/^a(lt)?$/i.test(r)) i = !0;
        else if (/^(c|ctrl|control)$/i.test(r)) a = !0;
        else if (/^s(hift)?$/i.test(r)) o = !0;
        else if (/^mod$/i.test(r)) t == `mac` ? s = !0 : a = !0;
        else throw Error(`Unrecognized modifier name: ` + r)
    }
    return i && (r = `Alt-` + r), a && (r = `Ctrl-` + r), s && (r = `Meta-` + r), o && (r = `Shift-` + r), r
}

function rm(e, t, n) {
    return t.altKey && (e = `Alt-` + e), t.ctrlKey && (e = `Ctrl-` + e), t.metaKey && (e = `Meta-` + e), n !== !1 && t.shiftKey && (e = `Shift-` + e), e
}
var im = _t.default(G.domEventHandlers({
        keydown(e, t) {
            return dm(function(e) {
                let t = e.facet(am),
                    n = om.get(t);
                return n || om.set(t, n = lm(t.reduce((e, t) => e.concat(t), []))), n
            }(t.state), e, t, `editor`)
        }
    })),
    am = D.define({
        enables: im
    }),
    om = new WeakMap,
    sm = null,
    cm = 4e3;

function lm(e, t = tm) {
    let n = Object.create(null),
        r = Object.create(null),
        i = (e, t) => {
            let n = r[e];
            if (n == null) r[e] = t;
            else if (n != t) throw Error(`Key binding ` + e + ` is used both as a regular binding and as a multi-stroke prefix`)
        },
        a = (e, r, a, o, s) => {
            let c = n[e] || (n[e] = Object.create(null)),
                l = r.split(/ (?!$)/).map(e => nm(e, t));
            for (let t = 1; t < l.length; t++) {
                let n = l.slice(0, t).join(` `);
                i(n, !0), c[n] || (c[n] = {
                    preventDefault: !0,
                    stopPropagation: !1,
                    run: [t => {
                        let r = sm = {
                            view: t,
                            prefix: n,
                            scope: e
                        };
                        return setTimeout(() => {
                            sm == r && (sm = null)
                        }, cm), !0
                    }]
                })
            }
            let u = l.join(` `);
            i(u, !1);
            let d = c[u] || (c[u] = {
                preventDefault: !1,
                stopPropagation: !1,
                run: (c._any?.run)?.slice() || []
            });
            a && d.run.push(a), o && (d.preventDefault = !0), s && (d.stopPropagation = !0)
        };
    for (let r of e) {
        let e = r.scope ? r.scope.split(` `) : [`editor`];
        if (r.any)
            for (let t of e) {
                let e = n[t] || (n[t] = Object.create(null));
                e._any ||= {
                    preventDefault: !1,
                    stopPropagation: !1,
                    run: []
                };
                let {
                    any: i
                } = r;
                for (let t in e) e[t].run.push(e => i(e, um))
            }
        let i = r[t] || r.key;
        if (i)
            for (let t of e) a(t, i, r.run, r.preventDefault, r.stopPropagation), r.shift && a(t, `Shift-` + i, r.shift, r.preventDefault, r.stopPropagation)
    }
    return n
}
var um = null;

function dm(e, t, n, r) {
    um = t;
    let i = ni(t),
        a = Ce(C(i, 0)) == i.length && i != ` `,
        o = ``,
        s = !1,
        c = !1,
        l = !1;
    sm && sm.view == n && sm.scope == r && (o = sm.prefix + ` `, wu.indexOf(t.keyCode) < 0 && (c = !0, sm = null));
    let u = new Set,
        d = e => {
            if (e) {
                for (let t of e.run)
                    if (!u.has(t) && (u.add(t), t(n))) return e.stopPropagation && (l = !0), !0;
                e.preventDefault && (e.stopPropagation && (l = !0), c = !0)
            }
            return !1
        },
        f = e[r],
        p, m;
    return f && (d(f[o + rm(i, t, !a)]) ? s = !0 : a && (t.altKey || t.metaKey || t.ctrlKey) && !(P.windows && t.ctrlKey && t.altKey) && !(P.mac && t.altKey && !(t.ctrlKey || t.metaKey)) && (p = wr[t.keyCode]) && p != i ? (d(f[o + rm(p, t, !0)]) || t.shiftKey && (m = Tr[t.keyCode]) != i && m != p && d(f[o + rm(m, t, !1)])) && (s = !0) : a && t.shiftKey && d(f[o + rm(i, t, !0)]) && (s = !0), !s && d(f._any) && (s = !0)), c && (s = !0), s && l && t.stopPropagation(), um = null, s
}
var fm = class e {
    constructor(e, t, n, r, i) {
        this.className = e, this.left = t, this.top = n, this.width = r, this.height = i
    }
    draw() {
        let e = document.createElement(`div`);
        return e.className = this.className, this.adjust(e), e
    }
    update(e, t) {
        return t.className == this.className && (this.adjust(e), !0)
    }
    adjust(e) {
        e.style.left = this.left + `px`, e.style.top = this.top + `px`, this.width != null && (e.style.width = this.width + `px`), e.style.height = this.height + `px`
    }
    eq(e) {
        return this.left == e.left && this.top == e.top && this.width == e.width && this.height == e.height && this.className == e.className
    }
    static forRange(t, n, r) {
        if (r.empty) {
            let i = t.coordsAtPos(r.head, r.assoc || 1);
            if (!i) return [];
            let a = pm(t);
            return [new e(n, i.left - a.left, i.top - a.top, null, i.bottom - i.top)]
        }
        return hm(t, n, r)
    }
};

function pm(e) {
    let t = e.scrollDOM.getBoundingClientRect();
    return {
        left: (e.textDirection == R.LTR ? t.left : t.right - e.scrollDOM.clientWidth * e.scaleX) - e.scrollDOM.scrollLeft * e.scaleX,
        top: t.top - e.scrollDOM.scrollTop * e.scaleY
    }
}

function mm(e, t, n, r) {
    let i = e.coordsAtPos(t, n * 2);
    if (!i) return r;
    let a = e.dom.getBoundingClientRect(),
        o = (i.top + i.bottom) / 2,
        s = e.posAtCoords({
            x: a.left + 1,
            y: o
        }),
        c = e.posAtCoords({
            x: a.right - 1,
            y: o
        });
    return s == null || c == null ? r : {
        from: Math.max(r.from, Math.min(s, c)),
        to: Math.min(r.to, Math.max(s, c))
    }
}

function hm(e, t, n) {
    if (n.to <= e.viewport.from || n.from >= e.viewport.to) return [];
    let r = Math.max(n.from, e.viewport.from),
        i = Math.min(n.to, e.viewport.to),
        a = e.textDirection == R.LTR,
        o = e.contentDOM,
        s = o.getBoundingClientRect(),
        c = pm(e),
        l = o.querySelector(`.cm-line`),
        u = l && window.getComputedStyle(l),
        d = s.left + (u ? parseInt(u.paddingLeft) + Math.min(0, parseInt(u.textIndent)) : 0),
        f = s.right - (u ? parseInt(u.paddingRight) : 0),
        p = bl(e, r, 1),
        m = bl(e, i, -1),
        h = p.type == F.Text ? p : null,
        g = m.type == F.Text ? m : null;
    if (h && (e.lineWrapping || p.widgetLineBreaks) && (h = mm(e, r, 1, h)), g && (e.lineWrapping || m.widgetLineBreaks) && (g = mm(e, i, -1, g)), h && g && h.from == g.from && h.to == g.to) return v(y(n.from, n.to, h)); {
        let t = h ? y(n.from, null, h) : b(p, !1),
            r = g ? y(null, n.to, g) : b(m, !0),
            i = [];
        return (h || p).to < (g || m).from - (h && g ? 1 : 0) || p.widgetLineBreaks > 1 && t.bottom + e.defaultLineHeight / 2 < r.top ? i.push(_(d, t.bottom, f, r.top)) : t.bottom < r.top && e.elementAtHeight((t.bottom + r.top) / 2).type == F.Text && (t.bottom = r.top = (t.bottom + r.top) / 2), v(t).concat(i).concat(v(r))
    }

    function _(e, n, r, i) {
        return new fm(t, e - c.left, n - c.top, Math.max(0, r - e), i - n)
    }

    function v({
        top: e,
        bottom: t,
        horizontal: n
    }) {
        let r = [];
        for (let i = 0; i < n.length; i += 2) r.push(_(n[i], e, n[i + 1], t));
        return r
    }

    function y(t, n, r) {
        let i = 1e9,
            o = -1e9,
            s = [];

        function c(t, n, c, l, u) {
            let p = e.coordsAtPos(t, t == r.to ? -2 : 2),
                m = e.coordsAtPos(c, c == r.from ? 2 : -2);
            p && m && (i = Math.min(p.top, m.top, i), o = Math.max(p.bottom, m.bottom, o), u == R.LTR ? s.push(a && n ? d : p.left, a && l ? f : m.right) : s.push(!a && l ? d : m.left, !a && n ? f : p.right))
        }
        let l = t ?? r.from,
            u = n ?? r.to;
        for (let r of e.visibleRanges)
            if (r.to > l && r.from < u)
                for (let i = Math.max(r.from, l), a = Math.min(r.to, u);;) {
                    let r = e.state.doc.lineAt(i);
                    for (let o of e.bidiSpans(r)) {
                        let e = o.from + r.from,
                            s = o.to + r.from;
                        if (e >= a) break;
                        s > i && c(Math.max(e, i), t == null && e <= l, Math.min(s, a), n == null && s >= u, o.dir)
                    }
                    if ((i = r.to + 1) >= a) break
                }
        return s.length == 0 && c(l, t == null, u, n == null, e.textDirection), {
            top: i,
            bottom: o,
            horizontal: s
        }
    }

    function b(e, t) {
        let n = s.top + (t ? e.top : e.bottom);
        return {
            top: n,
            bottom: n,
            horizontal: []
        }
    }
}

function gm(e, t) {
    return e.constructor == t.constructor && e.eq(t)
}
var _m = class {
        constructor(e, t) {
            this.view = e, this.layer = t, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
                read: this.measure.bind(this),
                write: this.draw.bind(this)
            }, this.dom = e.scrollDOM.appendChild(document.createElement(`div`)), this.dom.classList.add(`cm-layer`), t.above && this.dom.classList.add(`cm-layer-above`), t.class && this.dom.classList.add(t.class), this.scale(), this.dom.setAttribute(`aria-hidden`, `true`), this.setOrder(e.state), e.requestMeasure(this.measureReq), t.mount && t.mount(this.dom, e)
        }
        update(e) {
            e.startState.facet(vm) != e.state.facet(vm) && this.setOrder(e.state), (this.layer.update(e, this.dom) || e.geometryChanged) && (this.scale(), e.view.requestMeasure(this.measureReq))
        }
        docViewUpdate(e) {
            this.layer.updateOnDocViewUpdate !== !1 && e.requestMeasure(this.measureReq)
        }
        setOrder(e) {
            let t = 0,
                n = e.facet(vm);
            for (; t < n.length && n[t] != this.layer;) t++;
            this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - t)
        }
        measure() {
            return this.layer.markers(this.view)
        }
        scale() {
            let {
                scaleX: e,
                scaleY: t
            } = this.view;
            (e != this.scaleX || t != this.scaleY) && (this.scaleX = e, this.scaleY = t, this.dom.style.transform = `scale(${1/e}, ${1/t})`)
        }
        draw(e) {
            if (e.length != this.drawn.length || e.some((e, t) => !gm(e, this.drawn[t]))) {
                let t = this.dom.firstChild,
                    n = 0;
                for (let r of e) r.update && t && r.constructor && this.drawn[n].constructor && r.update(t, this.drawn[n]) ? (t = t.nextSibling, n++) : this.dom.insertBefore(r.draw(), t);
                for (; t;) {
                    let e = t.nextSibling;
                    t.remove(), t = e
                }
                this.drawn = e, P.webkit && (this.dom.style.display = this.dom.firstChild ? `` : `none`)
            }
        }
        destroy() {
            this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
        }
    },
    vm = D.define();

function ym(e) {
    return [gs.define(t => new _m(t, e)), vm.of(e)]
}
var bm = !P.ios,
    xm = D.define({
        combine(e) {
            return Sn(e, {
                cursorBlinkRate: 1200,
                drawRangeCursor: !0,
                iosSelectionHandles: !0
            }, {
                cursorBlinkRate: (e, t) => Math.min(e, t),
                drawRangeCursor: (e, t) => e || t
            })
        }
    });

function Sm(e = {}) {
    return [xm.of(e), wm, Em, th, cs.of(!0)]
}

function Cm(e) {
    return e.startState.facet(xm) != e.state.facet(xm)
}
var wm = ym({
    above: !0,
    markers(e) {
        let {
            state: t
        } = e, n = t.facet(xm), r = [];
        for (let i of t.selection.ranges) {
            let a = i == t.selection.main;
            if (i.empty || n.drawRangeCursor && !(a && P.ios && n.iosSelectionHandles)) {
                let t = a ? `cm-cursor cm-cursor-primary` : `cm-cursor cm-cursor-secondary`,
                    n = i.empty ? i : E.cursor(i.head, i.assoc);
                for (let i of fm.forRange(e, t, n)) r.push(i)
            }
        }
        return r
    },
    update(e, t) {
        e.transactions.some(e => e.selection) && (t.style.animationName = t.style.animationName == `cm-blink` ? `cm-blink2` : `cm-blink`);
        let n = Cm(e);
        return n && Tm(e.state, t), e.docChanged || e.selectionSet || n
    },
    mount(e, t) {
        Tm(t.state, e)
    },
    class: `cm-cursorLayer`
});

function Tm(e, t) {
    t.style.animationDuration = e.facet(xm).cursorBlinkRate + `ms`
}
var Em = ym({
        above: !1,
        markers(e) {
            let t = [],
                {
                    main: n,
                    ranges: r
                } = e.state.selection;
            for (let i of r)
                if (!i.empty && (bm || i != n))
                    for (let n of fm.forRange(e, `cm-selectionBackground`, i)) t.push(n);
            if (P.ios && !n.empty && e.state.facet(xm).iosSelectionHandles) {
                for (let r of fm.forRange(e, `cm-selectionHandle cm-selectionHandle-start`, E.cursor(n.from, 1))) t.push(r);
                for (let r of fm.forRange(e, `cm-selectionHandle cm-selectionHandle-end`, E.cursor(n.to, 1))) t.push(r)
            }
            return t
        },
        update(e, t) {
            return e.docChanged || e.selectionSet || e.viewportChanged || Cm(e)
        },
        class: `cm-selectionLayer`
    }),
    eh = P.gecko && P.gecko_version == 153 ? `#ffffff01` : `transparent`,
    th = _t.highest(G.theme({
        ".cm-line": { ...bm ? {
                "& ::selection, &::selection": {
                    backgroundColor: `${eh} !important`
                }
            } : {},
            caretColor: `transparent !important`
        },
        ".cm-content": {
            caretColor: `transparent !important`,
            "& :focus": {
                caretColor: `initial !important`,
                ...bm ? {
                    "&::selection, & ::selection": {
                        backgroundColor: `Highlight !important`
                    }
                } : {}
            }
        }
    }));

function nh(e, t, n, r, i) {
    t.lastIndex = 0;
    for (let a = e.iterRange(n, r), o = n, s; !a.next().done; o += a.value.length)
        if (!a.lineBreak)
            for (; s = t.exec(a.value);) i(o + s.index, s)
}

function rh(e, t) {
    let n = e.visibleRanges;
    if (n.length == 1 && n[0].from == e.viewport.from && n[0].to == e.viewport.to) return n;
    let r = [];
    for (let {
            from: i,
            to: a
        } of n) i = Math.max(e.state.doc.lineAt(i).from, i - t), a = Math.min(e.state.doc.lineAt(a).to, a + t), r.length && r[r.length - 1].to >= i ? r[r.length - 1].to = a : r.push({
        from: i,
        to: a
    });
    return r
}
var ih = class {
        constructor(e) {
            let {
                regexp: t,
                decoration: n,
                decorate: r,
                boundary: i,
                maxLength: a = 1e3
            } = e;
            if (!t.global) throw RangeError(`The regular expression given to MatchDecorator should have its 'g' flag set`);
            if (this.regexp = t, r) this.addMatch = (e, t, n, i) => r(i, n, n + e[0].length, e, t);
            else if (typeof n == `function`) this.addMatch = (e, t, r, i) => {
                let a = n(e, t, r);
                a && i(r, r + e[0].length, a)
            };
            else if (n) this.addMatch = (e, t, r, i) => i(r, r + e[0].length, n);
            else throw RangeError(`Either 'decorate' or 'decoration' should be provided to MatchDecorator`);
            this.boundary = i, this.maxLength = a
        }
        createDeco(e) {
            let t = new rr,
                n = t.add.bind(t);
            for (let {
                    from: t,
                    to: r
                } of rh(e, this.maxLength)) nh(e.state.doc, this.regexp, t, r, (t, r) => this.addMatch(r, e, t, n));
            return t.finish()
        }
        updateDeco(e, t) {
            let n = 1e9,
                r = -1;
            return e.docChanged && e.changes.iterChanges((t, i, a, o) => {
                o >= e.view.viewport.from && a <= e.view.viewport.to && (n = Math.min(a, n), r = Math.max(o, r))
            }), e.viewportMoved || r - n > 1e3 ? this.createDeco(e.view) : r > -1 ? this.updateRange(e.view, t.map(e.changes), n, r) : t
        }
        updateRange(e, t, n, r) {
            for (let i of e.visibleRanges) {
                let a = Math.max(i.from, n),
                    o = Math.min(i.to, r);
                if (o >= a) {
                    let n = e.state.doc.lineAt(a),
                        r = n.to < o ? e.state.doc.lineAt(o) : n,
                        s = Math.max(i.from, n.from),
                        c = Math.min(i.to, r.to);
                    if (this.boundary) {
                        for (; a > n.from; a--)
                            if (this.boundary.test(n.text[a - 1 - n.from])) {
                                s = a;
                                break
                            }
                        for (; o < r.to; o++)
                            if (this.boundary.test(r.text[o - r.from])) {
                                c = o;
                                break
                            }
                    }
                    let l = [],
                        u, d = (e, t, n) => l.push(n.range(e, t));
                    if (n == r)
                        for (this.regexp.lastIndex = s - n.from;
                            (u = this.regexp.exec(n.text)) && u.index < c - n.from;) this.addMatch(u, e, u.index + n.from, d);
                    else nh(e.state.doc, this.regexp, s, c, (t, n) => this.addMatch(n, e, t, d));
                    t = t.update({
                        filterFrom: s,
                        filterTo: c,
                        filter: (e, t) => e < s || t > c,
                        add: l
                    })
                }
            }
            return t
        }
    },
    ah = /x/.unicode == null ? `g` : `gu`,
    oh = RegExp(`[\0-\b
--­؜​‎‏\u2028\u2029‭‮⁦⁧⁩﻿￹-￼]`, ah),
    sh = {
        0: `null`,
        7: `bell`,
        8: `backspace`,
        10: `newline`,
        11: `vertical tab`,
        13: `carriage return`,
        27: `escape`,
        8203: `zero width space`,
        8204: `zero width non-joiner`,
        8205: `zero width joiner`,
        8206: `left-to-right mark`,
        8207: `right-to-left mark`,
        8232: `line separator`,
        8237: `left-to-right override`,
        8238: `right-to-left override`,
        8294: `left-to-right isolate`,
        8295: `right-to-left isolate`,
        8297: `pop directional isolate`,
        8233: `paragraph separator`,
        65279: `zero width no-break space`,
        65532: `object replacement`
    },
    ch = null;

function lh() {
    if (ch == null && typeof document < `u` && document.body) {
        let e = document.body.style;
        ch = (e.tabSize ?? e.MozTabSize) != null
    }
    return ch || !1
}
var uh = D.define({
    combine(e) {
        let t = Sn(e, {
            render: null,
            specialChars: oh,
            addSpecialChars: null
        });
        return (t.replaceTabs = !lh()) && (t.specialChars = RegExp(`	|` + t.specialChars.source, ah)), t.addSpecialChars && (t.specialChars = RegExp(t.specialChars.source + `|` + t.addSpecialChars.source, ah)), t
    }
});

function dh(e = {}) {
    return [uh.of(e), ph()]
}
var fh = null;

function ph() {
    return fh ||= gs.fromClass(class {
        constructor(e) {
            this.view = e, this.decorations = I.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(e.state.facet(uh)), this.decorations = this.decorator.createDeco(e)
        }
        makeDecorator(e) {
            return new ih({
                regexp: e.specialChars,
                decoration: (t, n, r) => {
                    let {
                        doc: i
                    } = n.state, a = C(t[0], 0);
                    if (a == 9) {
                        let e = i.lineAt(r),
                            t = n.state.tabSize,
                            a = mr(e.text, t, r - e.from);
                        return I.replace({
                            widget: new _h((t - a % t) * this.view.defaultCharacterWidth / this.view.scaleX)
                        })
                    }
                    return this.decorationCache[a] || (this.decorationCache[a] = I.replace({
                        widget: new gh(e, a)
                    }))
                },
                boundary: e.replaceTabs ? void 0 : /[^]/
            })
        }
        update(e) {
            let t = e.state.facet(uh);
            e.startState.facet(uh) == t ? this.decorations = this.decorator.updateDeco(e, this.decorations) : (this.decorator = this.makeDecorator(t), this.decorations = this.decorator.createDeco(e.view))
        }
    }, {
        decorations: e => e.decorations
    })
}
var mh = `•`;

function hh(e) {
    return e >= 32 ? mh : e == 10 ? `␤` : String.fromCharCode(9216 + e)
}
var gh = class extends yi {
        constructor(e, t) {
            super(), this.options = e, this.code = t
        }
        eq(e) {
            return e.code == this.code
        }
        toDOM(e) {
            let t = hh(this.code),
                n = e.state.phrase(`Control character`) + ` ` + (sh[this.code] || `0x` + this.code.toString(16)),
                r = this.options.render && this.options.render(this.code, n, t);
            if (r) return r;
            let i = document.createElement(`span`);
            return i.textContent = t, i.title = n, i.setAttribute(`aria-label`, n), i.className = `cm-specialChar`, i
        }
        ignoreEvent() {
            return !1
        }
    },
    _h = class extends yi {
        constructor(e) {
            super(), this.width = e
        }
        eq(e) {
            return e.width == this.width
        }
        toDOM() {
            let e = document.createElement(`span`);
            return e.textContent = `	`, e.className = `cm-tab`, e.style.width = this.width + `px`, e
        }
        ignoreEvent() {
            return !1
        }
    },
    vh = `-10000px`,
    yh = class {
        constructor(e, t, n, r) {
            this.facet = t, this.createTooltipView = n, this.removeTooltipView = r, this.input = e.state.facet(t), this.tooltips = this.input.filter(e => e);
            let i = null;
            this.tooltipViews = this.tooltips.map(e => i = n(e, i))
        }
        update(e, t) {
            var n;
            let r = e.state.facet(this.facet),
                i = r.filter(e => e);
            if (r === this.input) {
                for (let t of this.tooltipViews) t.update && t.update(e);
                return !1
            }
            let a = [],
                o = t ? [] : null;
            for (let n = 0; n < i.length; n++) {
                let r = i[n],
                    s = -1;
                if (r) {
                    for (let e = 0; e < this.tooltips.length; e++) {
                        let t = this.tooltips[e];
                        t && t.create == r.create && (s = e)
                    }
                    if (s < 0) a[n] = this.createTooltipView(r, n ? a[n - 1] : null), o && (o[n] = !!r.above);
                    else {
                        let r = a[n] = this.tooltipViews[s];
                        o && (o[n] = t[s]), r.update && r.update(e)
                    }
                }
            }
            for (let e of this.tooltipViews) a.indexOf(e) < 0 && (this.removeTooltipView(e), (n = e.destroy) == null || n.call(e));
            return t && (o.forEach((e, n) => t[n] = e), t.length = o.length), this.input = r, this.tooltips = i, this.tooltipViews = a, !0
        }
    };

function bh(e) {
    let t = e.dom.ownerDocument.documentElement,
        n = t.clientWidth,
        r = getComputedStyle(t);
    if (!/stable/.test(r.scrollbarGutter || ``)) return {
        left: 0,
        right: n
    };
    let i = t.getBoundingClientRect(),
        a = e.win.scrollX;
    return {
        left: Math.max(0, i.left + a - parseFloat(r.marginLeft)),
        right: Math.min(n, i.right + a + parseFloat(r.marginRight))
    }
}

function xh(e) {
    let {
        left: t,
        right: n
    } = bh(e);
    return {
        top: 0,
        left: t,
        right: n,
        bottom: e.dom.ownerDocument.documentElement.clientHeight
    }
}
var Sh = D.define({
        combine: e => ({
            position: P.ios ? `absolute` : e.find(e => e.position)?.position || `fixed`,
            parent: e.find(e => e.parent)?.parent || null,
            tooltipSpace: e.find(e => e.tooltipSpace)?.tooltipSpace || xh
        })
    }),
    Ch = new WeakMap,
    wh = gs.fromClass(class {
        constructor(e) {
            this.view = e, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
            let t = e.state.facet(Sh);
            this.position = t.position, this.parent = t.parent, this.classes = e.themeClasses, this.createContainer(), this.measureReq = {
                read: this.readMeasure.bind(this),
                write: this.writeMeasure.bind(this),
                key: this
            }, this.resizeObserver = typeof ResizeObserver == `function` ? new ResizeObserver(() => this.measureSoon()) : null, this.manager = new yh(e, tg, (e, t) => this.createTooltip(e, t), e => {
                this.resizeObserver && this.resizeObserver.unobserve(e.dom), e.dom.remove()
            }), this.above = this.manager.tooltips.map(e => !!e.above), this.intersectionObserver = typeof IntersectionObserver == `function` ? new IntersectionObserver(e => {
                Date.now() > this.lastTransaction - 50 && e.length > 0 && e[e.length - 1].intersectionRatio < 1 && this.measureSoon()
            }, {
                threshold: [1]
            }) : null, this.observeIntersection(), e.win.addEventListener(`resize`, this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
            this.parent ? (this.container = document.createElement(`div`), this.container.style.position = `relative`, this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
            if (this.intersectionObserver) {
                this.intersectionObserver.disconnect();
                for (let e of this.manager.tooltipViews) this.intersectionObserver.observe(e.dom)
            }
        }
        measureSoon() {
            this.measureTimeout < 0 && (this.measureTimeout = setTimeout(() => {
                this.measureTimeout = -1, this.maybeMeasure()
            }, 50))
        }
        update(e) {
            e.transactions.length && (this.lastTransaction = Date.now());
            let t = this.manager.update(e, this.above);
            t && this.observeIntersection();
            let n = t || e.geometryChanged,
                r = e.state.facet(Sh);
            if (r.position != this.position && !this.madeAbsolute) {
                this.position = r.position;
                for (let e of this.manager.tooltipViews) e.dom.style.position = this.position;
                n = !0
            }
            if (r.parent != this.parent) {
                this.parent && this.container.remove(), this.parent = r.parent, this.createContainer();
                for (let e of this.manager.tooltipViews) this.container.appendChild(e.dom);
                n = !0
            } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
            n && this.maybeMeasure()
        }
        createTooltip(e, t) {
            let n = e.create(this.view),
                r = t ? t.dom : null;
            if (n.dom.classList.add(`cm-tooltip`), e.arrow && !n.dom.querySelector(`.cm-tooltip > .cm-tooltip-arrow`)) {
                let e = document.createElement(`div`);
                e.className = `cm-tooltip-arrow`, n.dom.appendChild(e)
            }
            return n.dom.style.position = this.position, n.dom.style.top = vh, n.dom.style.left = `0px`, this.container.insertBefore(n.dom, r), n.mount && n.mount(this.view), this.resizeObserver && this.resizeObserver.observe(n.dom), n
        }
        destroy() {
            var e, t, n;
            this.view.win.removeEventListener(`resize`, this.measureSoon);
            for (let t of this.manager.tooltipViews) t.dom.remove(), (e = t.destroy) == null || e.call(t);
            this.parent && this.container.remove(), (t = this.resizeObserver) == null || t.disconnect(), (n = this.intersectionObserver) == null || n.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
            let e = 1,
                t = 1,
                n = !1,
                r = 0;
            if (this.position == `fixed` && this.manager.tooltipViews.length) {
                let {
                    dom: e
                } = this.manager.tooltipViews[0];
                if (P.safari) {
                    if (e.style.top == vh && e.style.left == `0px`) {
                        let t = e.getBoundingClientRect();
                        n = Math.abs(t.top + 1e4) > 1 || Math.abs(t.left) > 1
                    }
                } else n = !!e.offsetParent && e.offsetParent != this.container.ownerDocument.body
            }
            if (n || this.position == `absolute`) {
                if (this.parent) {
                    let n = this.parent.getBoundingClientRect();
                    n.width && n.height && (e = n.width / this.parent.offsetWidth, t = n.height / this.parent.offsetHeight)
                } else({
                    scaleX: e,
                    scaleY: t
                } = this.view.viewState)
            } else r = bh(this.view).left;
            return {
                visible: da(this.view.scrollDOM.getBoundingClientRect(), nc(this.view)),
                parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
                pos: this.manager.tooltips.map((e, t) => {
                    let n = this.manager.tooltipViews[t];
                    return n.getCoords ? n.getCoords(e.pos) : this.view.coordsAtPos(e.pos)
                }),
                size: this.manager.tooltipViews.map(({
                    dom: e
                }) => e.getBoundingClientRect()),
                space: this.view.state.facet(Sh).tooltipSpace(this.view),
                scaleX: e,
                scaleY: t,
                makeAbsolute: n,
                fixedLeft: r
            }
        }
        writeMeasure(e) {
            if (e.makeAbsolute) {
                this.madeAbsolute = !0, this.position = `absolute`;
                for (let e of this.manager.tooltipViews) e.dom.style.position = `absolute`
            }
            let {
                visible: t,
                space: n,
                scaleX: r,
                scaleY: i
            } = e, a = [];
            for (let o = 0; o < this.manager.tooltips.length; o++) {
                let s = this.manager.tooltips[o],
                    c = this.manager.tooltipViews[o],
                    {
                        dom: l
                    } = c,
                    u = e.pos[o],
                    d = e.size[o];
                if (!u || s.clip !== !1 && (u.bottom <= Math.max(t.top, n.top) || u.top >= Math.min(t.bottom, n.bottom) || u.right < Math.max(t.left, n.left) - .1 || u.left > Math.min(t.right, n.right) + .1)) {
                    l.style.top = vh;
                    continue
                }
                let f = s.arrow ? c.dom.querySelector(`.cm-tooltip-arrow`) : null,
                    p = f ? 7 : 0,
                    m = d.right - d.left,
                    h = Ch.get(c) ?? d.bottom - d.top,
                    g = c.offset || eg,
                    _ = this.view.textDirection == R.LTR,
                    v = d.width > n.right - n.left ? _ ? n.left : n.right - d.width : _ ? Math.max(n.left, Math.min(u.left - (f ? 14 : 0) + g.x, n.right - m)) : Math.min(Math.max(n.left, u.left - m + (f ? 14 : 0) - g.x), n.right - m),
                    y = this.above[o];
                !s.strictSide && (y ? u.top - h - p - g.y < n.top : u.bottom + h + p + g.y > n.bottom) && y == n.bottom - u.bottom > u.top - n.top && (y = this.above[o] = !y);
                let b = (y ? u.top - n.top : n.bottom - u.bottom) - p;
                if (b < h && c.resize !== !1) {
                    if (b < this.view.defaultLineHeight) {
                        l.style.top = vh;
                        continue
                    }
                    Ch.set(c, h), l.style.height = (h = b) / i + `px`
                } else l.style.height && (l.style.height = ``);
                let ee = y ? u.top - h - p - g.y : u.bottom + p + g.y,
                    te = v + m;
                if (c.overlap !== !0)
                    for (let e of a) e.left < te && e.right > v && e.top < ee + h && e.bottom > ee && (ee = y ? e.top - h - 2 - p : e.bottom + p + 2);
                if (this.position == `absolute` ? (l.style.top = (ee - e.parent.top) / i + `px`, Th(l, (v - e.parent.left) / r)) : (l.style.top = ee / i + `px`, Th(l, (v - e.fixedLeft) / r)), f) {
                    let e = u.left + (_ ? g.x : -g.x) - (v + 14 - 7);
                    f.style.left = e / r + `px`
                }
                c.overlap !== !0 && a.push({
                    left: v,
                    top: ee,
                    right: te,
                    bottom: ee + h
                }), l.classList.toggle(`cm-tooltip-above`, y), l.classList.toggle(`cm-tooltip-below`, !y), c.positioned && c.positioned(e.space)
            }
        }
        maybeMeasure() {
            if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
                for (let e of this.manager.tooltipViews) e.dom.style.top = vh
        }
    }, {
        eventObservers: {
            scroll() {
                this.maybeMeasure()
            }
        }
    });

function Th(e, t) {
    let n = parseInt(e.style.left, 10);
    (isNaN(n) || Math.abs(t - n) > 1) && (e.style.left = t + `px`)
}
var Eh = G.baseTheme({
        ".cm-tooltip": {
            zIndex: 500,
            boxSizing: `border-box`
        },
        "&light .cm-tooltip": {
            border: `1px solid #bbb`,
            backgroundColor: `#f5f5f5`
        },
        "&light .cm-tooltip-section:not(:first-child)": {
            borderTop: `1px solid #bbb`
        },
        "&dark .cm-tooltip": {
            backgroundColor: `#333338`,
            color: `white`
        },
        ".cm-tooltip-arrow": {
            height: `7px`,
            width: `14px`,
            position: `absolute`,
            zIndex: -1,
            overflow: `hidden`,
            "&:before, &:after": {
                content: `''`,
                position: `absolute`,
                width: 0,
                height: 0,
                borderLeft: `7px solid transparent`,
                borderRight: `7px solid transparent`
            },
            ".cm-tooltip-above &": {
                bottom: `-7px`,
                "&:before": {
                    borderTop: `7px solid #bbb`
                },
                "&:after": {
                    borderTop: `7px solid #f5f5f5`,
                    bottom: `1px`
                }
            },
            ".cm-tooltip-below &": {
                top: `-7px`,
                "&:before": {
                    borderBottom: `7px solid #bbb`
                },
                "&:after": {
                    borderBottom: `7px solid #f5f5f5`,
                    top: `1px`
                }
            }
        },
        "&dark .cm-tooltip .cm-tooltip-arrow": {
            "&:before": {
                borderTopColor: `#333338`,
                borderBottomColor: `#333338`
            },
            "&:after": {
                borderTopColor: `transparent`,
                borderBottomColor: `transparent`
            }
        }
    }),
    eg = {
        x: 0,
        y: 0
    },
    tg = D.define({
        enables: [wh, Eh]
    });

function ng(e, t) {
    let n = e.plugin(wh);
    if (!n) return null;
    let r = n.manager.tooltips.indexOf(t);
    return r < 0 ? null : n.manager.tooltipViews[r]
}
var rg = class extends Cn {
    compare(e) {
        return this == e || this.constructor == e.constructor && this.eq(e)
    }
    eq(e) {
        return !1
    }
    destroy(e) {}
};
rg.prototype.elementClass = ``, rg.prototype.toDOM = void 0, rg.prototype.mapMode = w.TrackBefore, rg.prototype.startSide = rg.prototype.endSide = -1, rg.prototype.point = !0;
var ig = D.define(),
    ag = D.define(),
    og = D.define(),
    sg = D.define({
        combine: e => e.some(e => e)
    }),
    cg = gs.fromClass(class {
        constructor(e) {
            this.view = e, this.domAfter = null, this.prevViewport = e.viewport, this.dom = document.createElement(`div`), this.dom.className = `cm-gutters cm-gutters-before`, this.dom.setAttribute(`aria-hidden`, `true`), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + `px`, this.gutters = e.state.facet(og).map(t => new fg(e, t)), this.fixed = !e.state.facet(sg);
            for (let e of this.gutters) e.config.side == `after` ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom);
            this.fixed && (this.dom.style.position = `sticky`), this.syncGutters(!1), e.scrollDOM.insertBefore(this.dom, e.contentDOM)
        }
        getDOMAfter() {
            return this.domAfter || (this.domAfter = document.createElement(`div`), this.domAfter.className = `cm-gutters cm-gutters-after`, this.domAfter.setAttribute(`aria-hidden`, `true`), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + `px`, this.domAfter.style.position = this.fixed ? `sticky` : ``, this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
        }
        update(e) {
            if (this.updateGutters(e)) {
                let t = this.prevViewport,
                    n = e.view.viewport,
                    r = Math.min(t.to, n.to) - Math.max(t.from, n.from);
                this.syncGutters(r < (n.to - n.from) * .8)
            }
            if (e.geometryChanged) {
                let e = this.view.contentHeight / this.view.scaleY + `px`;
                this.dom.style.minHeight = e, this.domAfter && (this.domAfter.style.minHeight = e)
            }
            this.view.state.facet(sg) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? `sticky` : ``, this.domAfter && (this.domAfter.style.position = this.fixed ? `sticky` : ``)), this.prevViewport = e.view.viewport
        }
        syncGutters(e) {
            let t = this.dom.nextSibling;
            e && (this.dom.remove(), this.domAfter && this.domAfter.remove());
            let n = j.iter(this.view.state.facet(ig), this.view.viewport.from),
                r = [],
                i = this.gutters.map(e => new dg(e, this.view.viewport, -this.view.documentPadding.top));
            for (let e of this.view.viewportLineBlocks)
                if (r.length && (r = []), Array.isArray(e.type)) {
                    let t = !0;
                    for (let a of e.type)
                        if (a.type == F.Text && t) {
                            ug(n, r, a.from);
                            for (let e of i) e.line(this.view, a, r);
                            t = !1
                        } else if (a.widget)
                        for (let e of i) e.widget(this.view, a)
                } else if (e.type == F.Text) {
                ug(n, r, e.from);
                for (let t of i) t.line(this.view, e, r)
            } else if (e.widget)
                for (let t of i) t.widget(this.view, e);
            for (let e of i) e.finish();
            e && (this.view.scrollDOM.insertBefore(this.dom, t), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
        }
        updateGutters(e) {
            let t = e.startState.facet(og),
                n = e.state.facet(og),
                r = e.docChanged || e.heightChanged || e.viewportChanged || !j.eq(e.startState.facet(ig), e.state.facet(ig), e.view.viewport.from, e.view.viewport.to);
            if (t == n)
                for (let t of this.gutters) t.update(e) && (r = !0);
            else {
                r = !0;
                let i = [];
                for (let r of n) {
                    let n = t.indexOf(r);
                    n < 0 ? i.push(new fg(this.view, r)) : (this.gutters[n].update(e), i.push(this.gutters[n]))
                }
                for (let e of this.gutters) e.dom.remove(), i.indexOf(e) < 0 && e.destroy();
                for (let e of i) e.config.side == `after` ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom);
                this.gutters = i
            }
            return r
        }
        destroy() {
            for (let e of this.gutters) e.destroy();
            this.dom.remove(), this.domAfter && this.domAfter.remove()
        }
    }, {
        provide: e => G.coveredMargins.of(t => {
            let n = t.plugin(e);
            if (!n || n.gutters.length == 0 || !n.fixed) return null;
            let r = n.dom.getBoundingClientRect(),
                i = n.domAfter?.getBoundingClientRect();
            return t.textDirection == R.LTR ? {
                left: r.right,
                right: i?.left,
                elt: n.dom
            } : {
                right: r.left,
                left: i?.right,
                elt: n.dom
            }
        })
    });

function lg(e) {
    return Array.isArray(e) ? e : [e]
}

function ug(e, t, n) {
    for (; e.value && e.from <= n;) e.from == n && t.push(e.value), e.next()
}
var dg = class {
        constructor(e, t, n) {
            this.gutter = e, this.height = n, this.i = 0, this.cursor = j.iter(e.markers, t.from)
        }
        addElement(e, t, n) {
            let {
                gutter: r
            } = this, i = (t.top - this.height) / e.scaleY, a = t.height / e.scaleY;
            if (this.i == r.elements.length) {
                let t = new pg(e, a, i, n);
                r.elements.push(t), r.dom.appendChild(t.dom)
            } else r.elements[this.i].update(e, a, i, n);
            this.height = t.bottom, this.i++
        }
        line(e, t, n) {
            let r = [];
            ug(this.cursor, r, t.from), n.length && (r = r.concat(n));
            let i = this.gutter.config.lineMarker(e, t, r);
            i && r.unshift(i);
            let a = this.gutter;
            (r.length != 0 || a.config.renderEmptyElements) && this.addElement(e, t, r)
        }
        widget(e, t) {
            let n = this.gutter.config.widgetMarker(e, t.widget, t),
                r = n ? [n] : null;
            for (let n of e.state.facet(ag)) {
                let i = n(e, t.widget, t);
                i && (r ||= []).push(i)
            }
            r && this.addElement(e, t, r)
        }
        finish() {
            let e = this.gutter;
            for (; e.elements.length > this.i;) {
                let t = e.elements.pop();
                e.dom.removeChild(t.dom), t.destroy()
            }
        }
    },
    fg = class {
        constructor(e, t) {
            this.view = e, this.config = t, this.elements = [], this.spacer = null, this.dom = document.createElement(`div`), this.dom.className = `cm-gutter` + (this.config.class ? ` ` + this.config.class : ``);
            for (let n in t.domEventHandlers) this.dom.addEventListener(n, r => {
                let i = r.target,
                    a;
                if (i != this.dom && this.dom.contains(i)) {
                    for (; i.parentNode != this.dom;) i = i.parentNode;
                    let e = i.getBoundingClientRect();
                    a = (e.top + e.bottom) / 2
                } else a = r.clientY;
                let o = e.lineBlockAtHeight(a - e.documentTop);
                t.domEventHandlers[n](e, o, r) && r.preventDefault()
            });
            this.markers = lg(t.markers(e)), t.initialSpacer && (this.spacer = new pg(e, 0, 0, [t.initialSpacer(e)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += `visibility: hidden; pointer-events: none`)
        }
        update(e) {
            let t = this.markers;
            if (this.markers = lg(this.config.markers(e.view)), this.spacer && this.config.updateSpacer) {
                let t = this.config.updateSpacer(this.spacer.markers[0], e);
                t != this.spacer.markers[0] && this.spacer.update(e.view, 0, 0, [t])
            }
            let n = e.view.viewport;
            return !j.eq(this.markers, t, n.from, n.to) || (this.config.lineMarkerChange ? this.config.lineMarkerChange(e) : !1)
        }
        destroy() {
            for (let e of this.elements) e.destroy()
        }
    },
    pg = class {
        constructor(e, t, n, r) {
            this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement(`div`), this.dom.className = `cm-gutterElement`, this.update(e, t, n, r)
        }
        update(e, t, n, r) {
            this.height != t && (this.height = t, this.dom.style.height = t + `px`), this.above != n && (this.dom.style.marginTop = (this.above = n) ? n + `px` : ``), mg(this.markers, r) || this.setMarkers(e, r)
        }
        setMarkers(e, t) {
            let n = `cm-gutterElement`,
                r = this.dom.firstChild;
            for (let i = 0, a = 0;;) {
                let o = a,
                    s = i < t.length ? t[i++] : null,
                    c = !1;
                if (s) {
                    let e = s.elementClass;
                    e && (n += ` ` + e);
                    for (let e = a; e < this.markers.length; e++)
                        if (this.markers[e].compare(s)) {
                            o = e, c = !0;
                            break
                        }
                } else o = this.markers.length;
                for (; a < o;) {
                    let e = this.markers[a++];
                    if (e.toDOM) {
                        e.destroy(r);
                        let t = r.nextSibling;
                        r.remove(), r = t
                    }
                }
                if (!s) break;
                s.toDOM && (c ? r = r.nextSibling : this.dom.insertBefore(s.toDOM(e), r)), c && a++
            }
            this.dom.className = n, this.markers = t
        }
        destroy() {
            this.setMarkers(null, [])
        }
    };

function mg(e, t) {
    if (e.length != t.length) return !1;
    for (let n = 0; n < e.length; n++)
        if (!e[n].compare(t[n])) return !1;
    return !0
}
var hg = D.define(),
    gg = D.define(),
    _g = D.define({
        combine(e) {
            return Sn(e, {
                formatNumber: String,
                domEventHandlers: {}
            }, {
                domEventHandlers(e, t) {
                    let n = Object.assign({}, e);
                    for (let e in t) {
                        let r = n[e],
                            i = t[e];
                        n[e] = r ? (e, t, n) => r(e, t, n) || i(e, t, n) : i
                    }
                    return n
                }
            })
        }
    }),
    vg = class extends rg {
        constructor(e) {
            super(), this.number = e
        }
        eq(e) {
            return this.number == e.number
        }
        toDOM() {
            return document.createTextNode(this.number)
        }
    };

function yg(e, t) {
    return e.state.facet(_g).formatNumber(t, e.state)
}
var bg = og.compute([_g], e => ({
    class: `cm-lineNumbers`,
    renderEmptyElements: !1,
    markers(e) {
        return e.state.facet(hg)
    },
    lineMarker(e, t, n) {
        return n.some(e => e.toDOM) ? null : new vg(yg(e, e.state.doc.lineAt(t.from).number))
    },
    widgetMarker: (e, t, n) => {
        for (let r of e.state.facet(gg)) {
            let i = r(e, t, n);
            if (i) return i
        }
        return null
    },
    lineMarkerChange: e => e.startState.facet(_g) != e.state.facet(_g),
    initialSpacer(e) {
        return new vg(yg(e, Sg(e.state.doc.lines)))
    },
    updateSpacer(e, t) {
        let n = yg(t.view, Sg(t.view.state.doc.lines));
        return n == e.number ? e : new vg(n)
    },
    domEventHandlers: e.facet(_g).domEventHandlers,
    side: `before`
}));

function xg(e = {}) {
    return [_g.of(e), [cg], bg]
}

function Sg(e) {
    let t = 9;
    for (; t < e;) t = t * 10 + 9;
    return t
}
var Cg = new class extends rg {
        constructor() {
            super(...arguments), this.elementClass = `cm-activeLineGutter`
        }
    },
    wg = ig.compute([`selection`], e => {
        let t = [],
            n = -1;
        for (let r of e.selection.ranges) {
            let i = e.doc.lineAt(r.head).from;
            i > n && (n = i, t.push(Cg.range(i)))
        }
        return j.of(t)
    }),
    Tg = new s;

function Eg(e) {
    return D.define({
        combine: e ? t => t.concat(e) : void 0
    })
}
var e_ = new s,
    t_ = class {
        constructor(e, t, n = [], r = ``) {
            this.data = e, this.name = r, A.prototype.hasOwnProperty(`tree`) || Object.defineProperty(A.prototype, "tree", {
                get() {
                    return K(this)
                }
            }), this.parser = t, this.extension = [f_.of(this), A.languageData.of((e, t, n) => {
                let r = n_(e, t, n),
                    i = r.type.prop(Tg);
                if (!i) return [];
                let a = e.facet(i),
                    o = r.type.prop(e_);
                if (o) {
                    let i = r.resolve(t - r.from, n);
                    for (let t of o)
                        if (t.test(i, e)) {
                            let n = e.facet(t.facet);
                            return t.type == `replace` ? n : n.concat(a)
                        }
                }
                return a
            })].concat(n)
        }
        isActiveAt(e, t, n = -1) {
            return n_(e, t, n).type.prop(Tg) == this.data
        }
        findRegions(e) {
            let t = e.facet(f_);
            if (t?.data == this.data) return [{
                from: 0,
                to: e.doc.length
            }];
            if (!t || !t.allowsNesting) return [];
            let n = [],
                r = (e, t) => {
                    if (e.prop(Tg) == this.data) {
                        n.push({
                            from: t,
                            to: t + e.length
                        });
                        return
                    }
                    let i = e.prop(s.mounted);
                    if (i) {
                        if (i.tree.prop(Tg) == this.data) {
                            if (i.overlay)
                                for (let e of i.overlay) n.push({
                                    from: e.from + t,
                                    to: e.to + t
                                });
                            else n.push({
                                from: t,
                                to: t + e.length
                            });
                            return
                        }
                        if (i.overlay) {
                            let e = n.length;
                            if (r(i.tree, i.overlay[0].from + t), n.length > e) return
                        }
                    }
                    for (let n = 0; n < e.children.length; n++) {
                        let i = e.children[n];
                        i instanceof c && r(i, e.positions[n] + t)
                    }
                };
            return r(K(e), 0), n
        }
        get allowsNesting() {
            return !0
        }
    };
t_.setState = O.define();

function n_(e, t, n) {
    let r = e.facet(f_),
        i = K(e).topNode;
    if (!r || r.allowsNesting)
        for (let e = i; e; e = e.enter(t, n, o.ExcludeBuffers | o.EnterBracketed)) e.type.isTop && (i = e);
    return i
}
var r_ = class e extends t_ {
    constructor(e, t, n) {
        super(e, t, [], n), this.parser = t
    }
    static define(t) {
        let n = Eg(t.languageData);
        return new e(n, t.parser.configure({
            props: [Tg.add(e => e.isTop ? n : void 0)]
        }), t.name)
    }
    configure(t, n) {
        return new e(this.data, this.parser.configure(t), n || this.name)
    }
    get allowsNesting() {
        return this.parser.hasWrappers()
    }
};

function K(e) {
    let t = e.field(t_.state, !1);
    return t ? t.tree : c.empty
}
var i_ = class {
        constructor(e) {
            this.doc = e, this.cursorPos = 0, this.string = ``, this.cursor = e.iter()
        }
        get length() {
            return this.doc.length
        }
        syncTo(e) {
            return this.string = this.cursor.next(e - this.cursorPos).value, this.cursorPos = e + this.string.length, this.cursorPos - this.string.length
        }
        chunk(e) {
            return this.syncTo(e), this.string
        }
        get lineChunks() {
            return !0
        }
        read(e, t) {
            let n = this.cursorPos - this.string.length;
            return e < n || t >= this.cursorPos ? this.doc.sliceString(e, t) : this.string.slice(e - n, t - n)
        }
    },
    a_ = null,
    o_ = class e {
        constructor(e, t, n = [], r, i, a, o, s) {
            this.parser = e, this.state = t, this.fragments = n, this.tree = r, this.treeLen = i, this.viewport = a, this.skipped = o, this.scheduleOn = s, this.parse = null, this.tempSkipped = []
        }
        static create(t, n, r) {
            return new e(t, n, [], c.empty, 0, r, [], null)
        }
        startParse() {
            return this.parser.startParse(new i_(this.state.doc), this.fragments)
        }
        work(e, t) {
            return t != null && t >= this.state.doc.length && (t = void 0), this.tree != c.empty && this.isDone(t ?? this.state.doc.length) ? (this.takeTree(), !0) : this.withContext(() => {
                if (typeof e == `number`) {
                    let t = Date.now() + e;
                    e = () => Date.now() > t
                }
                for (this.parse ||= this.startParse(), t != null && (this.parse.stoppedAt == null || this.parse.stoppedAt > t) && t < this.state.doc.length && this.parse.stopAt(t);;) {
                    let n = this.parse.advance();
                    if (n) {
                        if (this.fragments = this.withoutTempSkipped(r.addTree(n, this.fragments, this.parse.stoppedAt != null)), this.treeLen = this.parse.stoppedAt ?? this.state.doc.length, this.tree = n, this.parse = null, this.treeLen < (t ?? this.state.doc.length)) this.parse = this.startParse();
                        else return !0
                    }
                    if (e()) return !1
                }
            })
        }
        takeTree() {
            let e, t;
            this.parse && (e = this.parse.parsedPos) >= this.treeLen && ((this.parse.stoppedAt == null || this.parse.stoppedAt > e) && this.parse.stopAt(e), this.withContext(() => {
                for (; !(t = this.parse.advance()););
            }), this.treeLen = e, this.tree = t, this.fragments = this.withoutTempSkipped(r.addTree(this.tree, this.fragments, !0)), this.parse = null)
        }
        withContext(e) {
            let t = a_;
            a_ = this;
            try {
                return e()
            } finally {
                a_ = t
            }
        }
        withoutTempSkipped(e) {
            for (let t; t = this.tempSkipped.pop();) e = s_(e, t.from, t.to);
            return e
        }
        changes(t, n) {
            let {
                fragments: i,
                tree: a,
                treeLen: o,
                viewport: s,
                skipped: l
            } = this;
            if (this.takeTree(), !t.empty) {
                let e = [];
                if (t.iterChangedRanges((t, n, r, i) => e.push({
                        fromA: t,
                        toA: n,
                        fromB: r,
                        toB: i
                    })), i = r.applyChanges(i, e), a = c.empty, o = 0, s = {
                        from: t.mapPos(s.from, -1),
                        to: t.mapPos(s.to, 1)
                    }, this.skipped.length) {
                    l = [];
                    for (let e of this.skipped) {
                        let n = t.mapPos(e.from, 1),
                            r = t.mapPos(e.to, -1);
                        n < r && l.push({
                            from: n,
                            to: r
                        })
                    }
                }
            }
            return new e(this.parser, n, i, a, o, s, l, this.scheduleOn)
        }
        updateViewport(e) {
            if (this.viewport.from == e.from && this.viewport.to == e.to) return !1;
            this.viewport = e;
            let t = this.skipped.length;
            for (let t = 0; t < this.skipped.length; t++) {
                let {
                    from: n,
                    to: r
                } = this.skipped[t];
                n < e.to && r > e.from && (this.fragments = s_(this.fragments, n, r), this.skipped.splice(t--, 1))
            }
            return this.skipped.length >= t ? !1 : (this.reset(), !0)
        }
        reset() {
            this.parse &&= (this.takeTree(), null)
        }
        skipUntilInView(e, t) {
            this.skipped.push({
                from: e,
                to: t
            })
        }
        static getSkippingParser(e) {
            return new class extends l {
                createParse(t, n, r) {
                    let i = r[0].from,
                        a = r[r.length - 1].to;
                    return {
                        parsedPos: i,
                        advance() {
                            let t = a_;
                            if (t) {
                                for (let e of r) t.tempSkipped.push(e);
                                e && (t.scheduleOn = t.scheduleOn ? Promise.all([t.scheduleOn, e]) : e)
                            }
                            return this.parsedPos = a, new c(m.none, [], [], a - i)
                        },
                        stoppedAt: null,
                        stopAt() {}
                    }
                }
            }
        }
        isDone(e) {
            e = Math.min(e, this.state.doc.length);
            let t = this.fragments;
            return this.treeLen >= e && t.length && t[0].from == 0 && t[0].to >= e
        }
        static get() {
            return a_
        }
    };

function s_(e, t, n) {
    return r.applyChanges(e, [{
        fromA: t,
        toA: n,
        fromB: t,
        toB: n
    }])
}
var c_ = class e {
    constructor(e) {
        this.context = e, this.tree = e.tree
    }
    apply(t) {
        if (!t.docChanged && this.tree == this.context.tree) return this;
        let n = this.context.changes(t.changes, t.state),
            r = this.context.treeLen == t.startState.doc.length ? void 0 : Math.max(t.changes.mapPos(this.context.treeLen), n.viewport.to);
        return n.work(20, r) || n.takeTree(), new e(n)
    }
    static init(t) {
        let n = Math.min(3e3, t.doc.length),
            r = o_.create(t.facet(f_).parser, t, {
                from: 0,
                to: n
            });
        return r.work(20, n) || r.takeTree(), new e(r)
    }
};
t_.state = mt.define({
    create: c_.init,
    update(e, t) {
        for (let e of t.effects)
            if (e.is(t_.setState)) return e.value;
        return t.startState.facet(f_) == t.state.facet(f_) ? e.apply(t) : c_.init(t.state)
    }
});
var l_ = e => {
    let t = setTimeout(() => e(), 500);
    return () => clearTimeout(t)
};
typeof requestIdleCallback < `u` && (l_ = e => {
    let t = -1,
        n = setTimeout(() => {
            t = requestIdleCallback(e, {
                timeout: 400
            })
        }, 100);
    return () => t < 0 ? clearTimeout(n) : cancelIdleCallback(t)
});
var u_ = typeof navigator < `u` && navigator.scheduling?.isInputPending ? () => navigator.scheduling.isInputPending() : null,
    d_ = gs.fromClass(class {
        constructor(e) {
            this.view = e, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(e) {
            let t = this.view.state.field(t_.state).context;
            (t.updateViewport(e.view.viewport) || this.view.viewport.to > t.treeLen) && this.scheduleWork(), (e.docChanged || e.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(t)
        }
        scheduleWork() {
            if (this.working) return;
            let {
                state: e
            } = this.view, t = e.field(t_.state);
            t.tree == t.context.tree && t.context.isDone(e.doc.length) || (this.working = l_(this.work))
        }
        work(e) {
            this.working = null;
            let t = Date.now();
            if (this.chunkEnd < t && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = t + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
            let {
                state: n,
                viewport: {
                    to: r
                }
            } = this.view, i = n.field(t_.state);
            if (i.tree == i.context.tree && i.context.isDone(r + 1e5)) return;
            let a = Date.now() + Math.min(this.chunkBudget, 100, e && !u_ ? Math.max(25, e.timeRemaining() - 5) : 1e9),
                o = i.context.treeLen < r && n.doc.length > r + 1e3,
                s = i.context.work(() => u_ && u_() || Date.now() > a, r + (o ? 0 : 1e5));
            this.chunkBudget -= Date.now() - t, (s || this.chunkBudget <= 0) && (i.context.takeTree(), this.view.dispatch({
                effects: t_.setState.of(new c_(i.context))
            })), this.chunkBudget > 0 && (!s || o) && this.scheduleWork(), this.checkAsyncSchedule(i.context)
        }
        checkAsyncSchedule(e) {
            e.scheduleOn &&= (this.workScheduled++, e.scheduleOn.then(() => this.scheduleWork()).catch(e => B(this.view.state, e)).then(() => this.workScheduled--), null)
        }
        destroy() {
            this.working && this.working()
        }
        isWorking() {
            return !!(this.working || this.workScheduled > 0)
        }
    }, {
        eventHandlers: {
            focus() {
                this.scheduleWork()
            }
        }
    }),
    f_ = D.define({
        combine(e) {
            return e.length ? e[0] : null
        },
        enables: e => [t_.state, d_, G.contentAttributes.compute([e], t => {
            let n = t.facet(e);
            return n && n.name ? {
                "data-language": n.name
            } : {}
        })]
    }),
    p_ = class {
        constructor(e, t = []) {
            this.language = e, this.support = t, this.extension = [e, t]
        }
    },
    m_ = D.define(),
    h_ = D.define({
        combine: e => {
            if (!e.length) return `  `;
            let t = e[0];
            if (!t || /\S/.test(t) || Array.from(t).some(e => e != t[0])) throw Error(`Invalid indent unit: ` + JSON.stringify(e[0]));
            return t
        }
    });

function g_(e) {
    let t = e.facet(h_);
    return t.charCodeAt(0) == 9 ? e.tabSize * t.length : t.length
}

function __(e, t) {
    let n = ``,
        r = e.tabSize,
        i = e.facet(h_)[0];
    if (i == `	`) {
        for (; t >= r;) n += `	`, t -= r;
        i = ` `
    }
    for (let e = 0; e < t; e++) n += i;
    return n
}

function v_(e, t) {
    e instanceof A && (e = new y_(e));
    for (let n of e.state.facet(m_)) {
        let r = n(e, t);
        if (r !== void 0) return r
    }
    let n = K(e.state);
    return n.length >= t ? x_(e, n, t) : null
}
var y_ = class {
        constructor(e, t = {}) {
            this.state = e, this.options = t, this.unit = g_(e)
        }
        lineAt(e, t = 1) {
            let n = this.state.doc.lineAt(e),
                {
                    simulateBreak: r,
                    simulateDoubleBreak: i
                } = this.options;
            return r != null && r >= n.from && r <= n.to ? i && r == e ? {
                text: ``,
                from: e
            } : (t < 0 ? r < e : r <= e) ? {
                text: n.text.slice(r - n.from),
                from: r
            } : {
                text: n.text.slice(0, r - n.from),
                from: n.from
            } : n
        }
        textAfterPos(e, t = 1) {
            if (this.options.simulateDoubleBreak && e == this.options.simulateBreak) return ``;
            let {
                text: n,
                from: r
            } = this.lineAt(e, t);
            return n.slice(e - r, Math.min(n.length, e + 100 - r))
        }
        column(e, t = 1) {
            let {
                text: n,
                from: r
            } = this.lineAt(e, t), i = this.countColumn(n, e - r), a = this.options.overrideIndentation ? this.options.overrideIndentation(r) : -1;
            return a > -1 && (i += a - this.countColumn(n, n.search(/\S|$/))), i
        }
        countColumn(e, t = e.length) {
            return mr(e, this.state.tabSize, t)
        }
        lineIndent(e, t = 1) {
            let {
                text: n,
                from: r
            } = this.lineAt(e, t), i = this.options.overrideIndentation;
            if (i) {
                let e = i(r);
                if (e > -1) return e
            }
            return this.countColumn(n, n.search(/\S|$/))
        }
        get simulatedBreak() {
            return this.options.simulateBreak || null
        }
    },
    b_ = new s;

function x_(e, t, n) {
    let r = t.resolveStack(n),
        i = t.resolveInner(n, -1).resolve(n, 0).enterUnfinishedNodesBefore(n);
    if (i != r.node) {
        let e = [];
        for (let t = i; t && !(t.from < r.node.from || t.to > r.node.to || t.from == r.node.from && t.type == r.node.type); t = t.parent) e.push(t);
        for (let t = e.length - 1; t >= 0; t--) r = {
            node: e[t],
            next: r
        }
    }
    return S_(r, e, n)
}

function S_(e, t, n) {
    for (let r = e; r; r = r.next) {
        let e = C_(r.node);
        if (e) return e(T_.create(t, n, r))
    }
    return 0
}

function C_(e) {
    let t = e.type.prop(b_);
    if (t) return t;
    let n = e.firstChild,
        r;
    if (n && (r = n.type.prop(s.closedBy))) {
        let t = e.lastChild,
            n = t && r.indexOf(t.name) > -1;
        return e => n1(e, !0, 1, void 0, n && !(e.pos == e.options.simulateBreak && e.options.simulateDoubleBreak) ? t.from : void 0)
    }
    return e.parent == null ? w_ : null
}

function w_() {
    return 0
}
var T_ = class e extends y_ {
    constructor(e, t, n) {
        super(e.state, e.options), this.base = e, this.pos = t, this.context = n
    }
    get node() {
        return this.context.node
    }
    static create(t, n, r) {
        return new e(t, n, r)
    }
    get textAfter() {
        return this.textAfterPos(this.pos)
    }
    get baseIndent() {
        return this.baseIndentFor(this.node)
    }
    baseIndentFor(e) {
        let t = this.state.doc.lineAt(e.from);
        for (;;) {
            let n = e.resolve(t.from);
            for (; n.parent && n.parent.from == n.from;) n = n.parent;
            if (E_(n, e)) break;
            t = this.state.doc.lineAt(n.from)
        }
        return this.lineIndent(t.from)
    }
    continue () {
        return S_(this.context.next, this.base, this.pos)
    }
};

function E_(e, t) {
    for (let n = t; n; n = n.parent)
        if (e == n) return !0;
    return !1
}

function e1(e) {
    let t = e.node,
        n = t.childAfter(t.from),
        r = t.lastChild;
    if (!n) return null;
    let i = e.options.simulateBreak,
        a = e.state.doc.lineAt(n.from),
        o = i == null || i <= a.from ? a.to : Math.min(a.to, i);
    for (let e = n.to;;) {
        let i = t.childAfter(e);
        if (!i || i == r) return null;
        if (!i.type.isSkipped) {
            if (i.from >= o) return null;
            let e = /^ */.exec(a.text.slice(n.to - a.from))[0].length;
            return {
                from: n.from,
                to: n.to + e
            }
        }
        e = i.to
    }
}

function t1({
    closing: e,
    align: t = !0,
    units: n = 1
}) {
    return r => n1(r, t, n, e)
}

function n1(e, t, n, r, i) {
    let a = e.textAfter,
        o = a.match(/^\s*/)[0].length,
        s = r && a.slice(o, o + r.length) == r || i == e.pos + o,
        c = t ? e1(e) : null;
    return c ? s ? e.column(c.from) : e.column(c.to) : e.baseIndent + (s ? 0 : e.unit * n)
}
var r1 = e => e.baseIndent;

function i1({
    except: e,
    units: t = 1
} = {}) {
    return n => {
        let r = e && e.test(n.textAfter);
        return n.baseIndent + (r ? 0 : t * n.unit)
    }
}
var a1 = 200;

function o1() {
    return A.transactionFilter.of(e => {
        if (!e.docChanged || !e.isUserEvent(`input.type`) && !e.isUserEvent(`input.complete`)) return e;
        let t = e.startState.languageDataAt(`indentOnInput`, e.startState.selection.main.head);
        if (!t.length) return e;
        let n = e.newDoc,
            {
                head: r
            } = e.newSelection.main,
            i = n.lineAt(r);
        if (r > i.from + a1) return e;
        let a = n.sliceString(i.from, r);
        if (!t.some(e => e.test(a))) return e;
        let {
            state: o
        } = e, s = -1, c = [];
        for (let {
                head: e
            } of o.selection.ranges) {
            let t = o.doc.lineAt(e);
            if (t.from == s) continue;
            s = t.from;
            let n = v_(o, t.from);
            if (n == null) continue;
            let r = /^\s*/.exec(t.text)[0],
                i = __(o, n);
            r != i && c.push({
                from: t.from,
                to: t.from + r.length,
                insert: i
            })
        }
        return c.length ? [e, {
            changes: c,
            sequential: !0
        }] : e
    })
}
var s1 = new s;

function c1(e) {
    let t = e.firstChild,
        n = e.lastChild;
    return t && t.to < n.from ? {
        from: t.to,
        to: n.type.isError ? e.to : n.from
    } : null
}
var l1 = class e {
        constructor(e, t) {
            this.specs = e;
            let n;

            function r(e) {
                let t = br.newName();
                return (n ||= Object.create(null))[`.` + t] = e, t
            }
            let a = typeof t.all == `string` ? t.all : t.all ? r(t.all) : void 0,
                o = t.scope;
            this.scope = o instanceof t_ ? e => e.prop(Tg) == o.data : o ? e => e == o : void 0, this.style = i(e.map(e => ({
                tag: e.tag,
                class: e.class || r(Object.assign({}, e, {
                    tag: null
                }))
            })), {
                all: a
            }).style, this.module = n ? new br(n) : null, this.themeType = t.themeType
        }
        static define(t, n) {
            return new e(t, n || {})
        }
    },
    u1 = D.define(),
    d1 = D.define({
        combine(e) {
            return e.length ? [e[0]] : null
        }
    });

function f1(e) {
    let t = e.facet(u1);
    return t.length ? t : e.facet(d1)
}

function p1(e, t) {
    let n = [h1],
        r;
    return e instanceof l1 && (e.module && n.push(G.styleModule.of(e.module)), r = e.themeType), t?.fallback ? n.push(d1.of(e)) : r ? n.push(u1.computeN([G.darkTheme], t => t.facet(G.darkTheme) == (r == `dark`) ? [e] : [])) : n.push(u1.of(e)), n
}
var m1 = class {
        constructor(e) {
            this.markCache = Object.create(null), this.tree = K(e.state), this.decorations = this.buildDeco(e, f1(e.state)), this.decoratedTo = e.viewport.to
        }
        update(e) {
            let t = K(e.state),
                n = f1(e.state),
                r = n != f1(e.startState),
                {
                    viewport: i
                } = e.view,
                a = e.changes.mapPos(this.decoratedTo, 1);
            t.length < i.to && !r && t.type == this.tree.type && a >= i.to ? (this.decorations = this.decorations.map(e.changes), this.decoratedTo = a) : (t != this.tree || e.viewportChanged || r) && (this.tree = t, this.decorations = this.buildDeco(e.view, n), this.decoratedTo = i.to)
        }
        buildDeco(e, t) {
            if (!t || !this.tree.length) return I.none;
            let n = new rr;
            for (let {
                    from: r,
                    to: i
                } of e.visibleRanges) h(this.tree, t, (e, t, r) => {
                n.add(e, t, this.markCache[r] || (this.markCache[r] = I.mark({
                    class: r
                })))
            }, r, i);
            return n.finish()
        }
    },
    h1 = _t.high(gs.fromClass(m1, {
        decorations: e => e.decorations
    }));
p.meta, p.link, p.heading, p.emphasis, p.strong, p.strikethrough, p.keyword, p.atom, p.bool, p.url, p.contentSeparator, p.labelName, p.literal, p.inserted, p.string, p.deleted, p.regexp, p.escape, p.string, p.variableName, p.variableName, p.typeName, p.namespace, p.className, p.variableName, p.macroName, p.propertyName, p.comment, p.invalid;
var g1 = G.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
            backgroundColor: `#328c8252`
        },
        "&.cm-focused .cm-nonmatchingBracket": {
            backgroundColor: `#bb555544`
        }
    }),
    _1 = 1e4,
    v1 = `()[]{}`,
    y1 = D.define({
        combine(e) {
            return Sn(e, {
                afterCursor: !0,
                brackets: v1,
                maxScanDistance: _1,
                renderMatch: S1
            })
        }
    }),
    b1 = I.mark({
        class: `cm-matchingBracket`
    }),
    x1 = I.mark({
        class: `cm-nonmatchingBracket`
    });

function S1(e) {
    let t = [],
        n = e.matched ? b1 : x1;
    return t.push(n.range(e.start.from, e.start.to)), e.end && t.push(n.range(e.end.from, e.end.to)), t
}

function C1(e) {
    let t = [],
        n = e.facet(y1);
    for (let r of e.selection.ranges) {
        if (!r.empty) continue;
        let i = n0(e, r.head, -1, n) || r.head > 0 && n0(e, r.head - 1, 1, n) || n.afterCursor && (n0(e, r.head, 1, n) || r.head < e.doc.length && n0(e, r.head + 1, -1, n));
        i && (t = t.concat(n.renderMatch(i, e)))
    }
    return I.set(t, !0)
}
var w1 = [gs.fromClass(class {
    constructor(e) {
        this.paused = !1, this.decorations = C1(e.state)
    }
    update(e) {
        (e.docChanged || e.selectionSet || this.paused) && (e.view.composing ? (this.decorations = this.decorations.map(e.changes), this.paused = !0) : (this.decorations = C1(e.state), this.paused = !1))
    }
}, {
    decorations: e => e.decorations
}), g1];

function T1(e = {}) {
    return [y1.of(e), w1]
}
var E1 = new s;

function e0(e, t, n) {
    let r = e.prop(t < 0 ? s.openedBy : s.closedBy);
    if (r) return r;
    if (e.name.length == 1) {
        let r = n.indexOf(e.name);
        if (r > -1 && r % 2 == +(t < 0)) return [n[r + t]]
    }
    return null
}

function t0(e) {
    let t = e.type.prop(E1);
    return t ? t(e.node) : e
}

function n0(e, t, n, r = {}) {
    let i = r.maxScanDistance || _1,
        a = r.brackets || v1,
        o = K(e),
        s = o.resolveInner(t, n);
    for (let r = s; r; r = r.parent) {
        let i = e0(r.type, n, a);
        if (i && r.from < r.to) {
            let o = t0(r);
            if (o && (n > 0 ? t >= o.from && t < o.to : t > o.from && t <= o.to)) return r0(e, t, n, r, o, i, a)
        }
    }
    return i0(e, t, n, o, s.type, i, a)
}

function r0(e, t, n, r, i, a, o) {
    let s = r.parent,
        c = {
            from: i.from,
            to: i.to
        },
        l = 0,
        u = s?.cursor();
    if (u && (n < 0 ? u.childBefore(r.from) : u.childAfter(r.to)))
        do
            if (n < 0 ? u.to <= r.from : u.from >= r.to) {
                if (l == 0 && a.indexOf(u.type.name) > -1 && u.from < u.to) {
                    let e = t0(u);
                    return {
                        start: c,
                        end: e ? {
                            from: e.from,
                            to: e.to
                        } : void 0,
                        matched: !0
                    }
                }
                if (e0(u.type, n, o)) l++;
                else if (e0(u.type, -n, o)) {
                    if (l == 0) {
                        let e = t0(u);
                        return {
                            start: c,
                            end: e && e.from < e.to ? {
                                from: e.from,
                                to: e.to
                            } : void 0,
                            matched: !1
                        }
                    }
                    l--
                }
            }
    while (n < 0 ? u.prevSibling() : u.nextSibling());
    return {
        start: c,
        matched: !1
    }
}

function i0(e, t, n, r, i, a, o) {
    if (n < 0 ? !t : t == e.doc.length) return null;
    let s = n < 0 ? e.sliceDoc(t - 1, t) : e.sliceDoc(t, t + 1),
        c = o.indexOf(s);
    if (c < 0 || c % 2 == 0 != n > 0) return null;
    let l = {
            from: n < 0 ? t - 1 : t,
            to: n > 0 ? t + 1 : t
        },
        u = e.doc.iterRange(t, n > 0 ? e.doc.length : 0),
        d = 0;
    for (let e = 0; !u.next().done && e <= a;) {
        let a = u.value;
        n < 0 && (e += a.length);
        let s = t + e * n;
        for (let e = n > 0 ? 0 : a.length - 1, t = n > 0 ? a.length : -1; e != t; e += n) {
            let t = o.indexOf(a[e]);
            if (!(t < 0 || r.resolveInner(s + e, 1).type != i)) {
                if (t % 2 == 0 == n > 0) d++;
                else if (d == 1) return {
                    start: l,
                    end: {
                        from: s + e,
                        to: s + e + 1
                    },
                    matched: t >> 1 == c >> 1
                };
                else d--
            }
        }
        n > 0 && (e += a.length)
    }
    return u.done ? {
        start: l,
        matched: !1
    } : null
}
var a0 = Object.create(null),
    o0 = [m.none],
    s0 = [],
    c0 = Object.create(null),
    l0 = Object.create(null);
for (let [e, t] of [
        [`variable`, `variableName`],
        [`variable-2`, `variableName.special`],
        [`string-2`, `string.special`],
        [`def`, `variableName.definition`],
        [`tag`, `tagName`],
        [`attribute`, `attributeName`],
        [`type`, `typeName`],
        [`builtin`, `variableName.standard`],
        [`qualifier`, `modifier`],
        [`error`, `invalid`],
        [`header`, `heading`],
        [`property`, `propertyName`]
    ]) l0[e] = d0(a0, t);

function u0(e, t) {
    s0.indexOf(e) > -1 || (s0.push(e), console.warn(t))
}

function d0(e, t) {
    let n = [];
    for (let r of t.split(` `)) {
        let t = [];
        for (let n of r.split(`.`)) {
            let r = e[n] || p[n];
            r ? typeof r == `function` ? t.length ? t = t.map(r) : u0(n, `Modifier ${n} used at start of tag`) : t.length ? u0(n, `Tag ${n} used as modifier`) : t = Array.isArray(r) ? r : [r] : u0(n, `Unknown highlighting tag ${n}`)
        }
        for (let e of t) n.push(e)
    }
    if (!n.length) return 0;
    let r = t.replace(/ /g, `_`),
        i = r + ` ` + n.map(e => e.id),
        a = c0[i];
    if (a) return a.id;
    let o = c0[i] = m.define({
        id: o0.length,
        name: r,
        props: [u({
            [r]: n
        })]
    });
    return o0.push(o), o.id
}
R.RTL, R.LTR;
var f0 = class {
    constructor(e, t, n, r) {
        this.state = e, this.pos = t, this.explicit = n, this.view = r, this.abortListeners = [], this.abortOnDocChange = !1
    }
    tokenBefore(e) {
        let t = K(this.state).resolveInner(this.pos, -1);
        for (; t && e.indexOf(t.name) < 0;) t = t.parent;
        return t ? {
            from: t.from,
            to: this.pos,
            text: this.state.sliceDoc(t.from, this.pos),
            type: t.type
        } : null
    }
    matchBefore(e) {
        let t = this.state.doc.lineAt(this.pos),
            n = Math.max(t.from, this.pos - 250),
            r = t.text.slice(n - t.from, this.pos - t.from),
            i = r.search(y0(e, !1));
        return i < 0 ? null : {
            from: n + i,
            to: this.pos,
            text: r.slice(i)
        }
    }
    get aborted() {
        return this.abortListeners == null
    }
    addEventListener(e, t, n) {
        e == `abort` && this.abortListeners && (this.abortListeners.push(t), n && n.onDocChange && (this.abortOnDocChange = !0))
    }
};

function p0(e) {
    let t = Object.keys(e).join(``),
        n = /\w/.test(t);
    return n && (t = t.replace(/\w/g, ``)), `[${n?`\\w`:``}${t.replace(/[^\w\s]/g,`\\$&`)}]`
}

function m0(e) {
    let t = Object.create(null),
        n = Object.create(null);
    for (let {
            label: r
        } of e) {
        t[r[0]] = !0;
        for (let e = 1; e < r.length; e++) n[r[e]] = !0
    }
    let r = p0(t) + p0(n) + `*$`;
    return [RegExp(`^` + r), new RegExp(r)]
}

function h0(e) {
    let t = e.map(e => typeof e == `string` ? {
            label: e
        } : e),
        [n, r] = t.every(e => /^\w+$/.test(e.label)) ? [/\w*$/, /\w+$/] : m0(t);
    return e => {
        let i = e.matchBefore(r);
        return i || e.explicit ? {
            from: i ? i.from : e.pos,
            options: t,
            validFor: n
        } : null
    }
}

function g0(e, t) {
    return n => {
        for (let t = K(n.state).resolveInner(n.pos, -1); t; t = t.parent) {
            if (e.indexOf(t.name) > -1) return null;
            if (t.type.isTop) break
        }
        return t(n)
    }
}
var _0 = class {
    constructor(e, t, n, r) {
        this.completion = e, this.source = t, this.match = n, this.score = r
    }
};

function v0(e) {
    return e.selection.main.from
}

function y0(e, t) {
    let {
        source: n
    } = e, r = t && n[0] != `^`, i = n[n.length - 1] != `$`;
    return !r && !i ? e : RegExp(`${r?`^`:``}(?:${n})${i?`$`:``}`, e.flags ?? (e.ignoreCase ? `i` : ``))
}
var b0 = on.define();

function x0(e, t, n, r) {
    let {
        main: i
    } = e.selection, a = n - i.from, o = r - i.from;
    return { ...e.changeByRange(s => {
            if (s != i && n != r && e.sliceDoc(s.from + a, s.from + o) != e.sliceDoc(n, r)) return {
                range: s
            };
            let c = e.toText(t);
            return {
                changes: {
                    from: s.from + a,
                    to: r == i.from ? s.to : s.from + o,
                    insert: c
                },
                range: E.cursor(s.from + a + c.length)
            }
        }),
        scrollIntoView: !0,
        userEvent: `input.complete`
    }
}
var S0 = new WeakMap;

function C0(e) {
    if (!Array.isArray(e)) return e;
    let t = S0.get(e);
    return t || S0.set(e, t = h0(e)), t
}
var w0 = O.define(),
    T0 = O.define(),
    E0 = class {
        constructor(e) {
            this.pattern = e, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
            for (let t = 0; t < e.length;) {
                let n = C(e, t),
                    r = Ce(n);
                this.chars.push(n);
                let i = e.slice(t, t + r),
                    a = i.toUpperCase();
                this.folded.push(C(a == i ? i.toLowerCase() : a, 0)), t += r
            }
            this.astral = e.length != this.chars.length
        }
        ret(e, t) {
            return this.score = e, this.matched = t, this
        }
        match(e) {
            if (this.pattern.length == 0) return this.ret(-100, []);
            if (e.length < this.pattern.length) return null;
            let {
                chars: t,
                folded: n,
                any: r,
                precise: i,
                byWord: a
            } = this;
            if (t.length == 1) {
                let r = C(e, 0),
                    i = Ce(r),
                    a = i == e.length ? 0 : -100;
                if (r != t[0]) {
                    if (r == n[0]) a += -200;
                    else return null
                }
                return this.ret(a, [0, i])
            }
            let o = e.indexOf(this.pattern);
            if (o == 0) return this.ret(e.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
            let s = t.length,
                c = 0;
            if (o < 0) {
                for (let i = 0, a = Math.min(e.length, 200); i < a && c < s;) {
                    let a = C(e, i);
                    (a == t[c] || a == n[c]) && (r[c++] = i), i += Ce(a)
                }
                if (c < s) return null
            }
            let l = 0,
                u = 0,
                d = !1,
                f = 0,
                p = -1,
                m = -1,
                h = /[a-z]/.test(e),
                g = !0;
            for (let r = 0, c = Math.min(e.length, 200), _ = 0; r < c && u < s;) {
                let c = C(e, r);
                o < 0 && (l < s && c == t[l] && (i[l++] = r), f < s && (c == t[f] || c == n[f] ? (f == 0 && (p = r), m = r + 1, f++) : f = 0));
                let v, y = c < 255 ? c >= 48 && c <= 57 || c >= 97 && c <= 122 ? 2 : +(c >= 65 && c <= 90) : (v = Se(c)) == v.toLowerCase() ? v == v.toUpperCase() ? 0 : 2 : 1;
                (!r || y == 1 && h || _ == 0 && y != 0) && (t[u] == c || n[u] == c && (d = !0) ? a[u++] = r : a.length && (g = !1)), _ = y, r += Ce(c)
            }
            return u == s && a[0] == 0 && g ? this.result(-100 + (d ? -200 : 0), a, e) : f == s && p == 0 ? this.ret(-200 - e.length + (m == e.length ? 0 : -100), [0, m]) : o > -1 ? this.ret(-700 - e.length, [o, o + this.pattern.length]) : f == s ? this.ret(-900 - e.length, [p, m]) : u == s ? this.result(-100 + (d ? -200 : 0) + -700 + (g ? 0 : -1100), a, e) : t.length == 2 ? null : this.result((r[0] ? -700 : 0) - 1300, r, e)
        }
        result(e, t, n) {
            let r = [],
                i = 0;
            for (let e of t) {
                let t = e + (this.astral ? Ce(C(n, e)) : 1);
                i && r[i - 1] == e ? r[i - 1] = t : (r[i++] = e, r[i++] = t)
            }
            return this.ret(e - n.length, r)
        }
    },
    ev = class {
        constructor(e) {
            this.pattern = e, this.matched = [], this.score = 0, this.folded = e.toLowerCase()
        }
        match(e) {
            if (e.length < this.pattern.length) return null;
            let t = e.slice(0, this.pattern.length),
                n = t == this.pattern ? 0 : t.toLowerCase() == this.folded ? -200 : null;
            return n == null ? null : (this.matched = [0, t.length], this.score = n + (e.length == this.pattern.length ? 0 : -100), this)
        }
    },
    q = D.define({
        combine(e) {
            return Sn(e, {
                activateOnTyping: !0,
                activateOnCompletion: () => !1,
                activateOnTypingDelay: 100,
                selectOnOpen: !0,
                override: null,
                closeOnBlur: !0,
                maxRenderedOptions: 100,
                defaultKeymap: !0,
                tooltipClass: () => ``,
                optionClass: () => ``,
                aboveCursor: !1,
                icons: !0,
                addToOptions: [],
                positionInfo: nv,
                filterStrict: !1,
                compareCompletions: (e, t) => (e.sortText || e.label).localeCompare(t.sortText || t.label),
                interactionDelay: 75,
                updateSyncTime: 100
            }, {
                defaultKeymap: (e, t) => e && t,
                closeOnBlur: (e, t) => e && t,
                icons: (e, t) => e && t,
                tooltipClass: (e, t) => n => tv(e(n), t(n)),
                optionClass: (e, t) => n => tv(e(n), t(n)),
                addToOptions: (e, t) => e.concat(t),
                filterStrict: (e, t) => e || t
            })
        }
    });

function tv(e, t) {
    return e ? t ? e + ` ` + t : e : t
}

function nv(e, t, n, r, i, a) {
    let o = e.textDirection == R.RTL,
        s = o,
        c = !1,
        l = `top`,
        u, d, f = t.left - i.left,
        p = i.right - t.right,
        m = r.right - r.left,
        h = r.bottom - r.top;
    if (s && f < Math.min(m, p) ? s = !1 : !s && p < Math.min(m, f) && (s = !0), m <= (s ? f : p)) u = Math.max(i.top, Math.min(n.top, i.bottom - h)) - t.top, d = Math.min(400, s ? f : p);
    else {
        c = !0, d = Math.min(400, (o ? t.right : i.right - t.left) - 30);
        let e = i.bottom - t.bottom;
        e >= h || e > t.top ? u = n.bottom - t.top : (l = `bottom`, u = t.bottom - n.top)
    }
    let g = (t.bottom - t.top) / a.offsetHeight,
        _ = (t.right - t.left) / a.offsetWidth;
    return {
        style: `${l}: ${u/g}px; max-width: ${d/_}px`,
        class: `cm-completionInfo-` + (c ? o ? `left-narrow` : `right-narrow` : s ? `left` : `right`)
    }
}
var rv = O.define();

function iv(e) {
    let t = e.addToOptions.slice();
    return e.icons && t.push({
        render(e) {
            let t = document.createElement(`div`);
            return t.classList.add(`cm-completionIcon`), e.type && t.classList.add(...e.type.split(/\s+/g).map(e => `cm-completionIcon-` + e)), t.setAttribute(`aria-hidden`, `true`), t
        },
        position: 20
    }), t.push({
        render(e, t, n, r) {
            let i = document.createElement(`span`);
            i.className = `cm-completionLabel`;
            let a = e.displayLabel || e.label,
                o = 0;
            for (let e = 0; e < r.length;) {
                let t = r[e++],
                    n = r[e++];
                t > o && i.appendChild(document.createTextNode(a.slice(o, t)));
                let s = i.appendChild(document.createElement(`span`));
                s.appendChild(document.createTextNode(a.slice(t, n))), s.className = `cm-completionMatchedText`, o = n
            }
            return o < a.length && i.appendChild(document.createTextNode(a.slice(o))), i
        },
        position: 50
    }, {
        render(e) {
            if (!e.detail) return null;
            let t = document.createElement(`span`);
            return t.className = `cm-completionDetail`, t.textContent = e.detail, t
        },
        position: 80
    }), t.sort((e, t) => e.position - t.position).map(e => e.render)
}

function av(e, t, n) {
    if (e <= n) return {
        from: 0,
        to: e
    };
    if (t < 0 && (t = 0), t <= e >> 1) {
        let e = Math.floor(t / n);
        return {
            from: e * n,
            to: (e + 1) * n
        }
    }
    let r = Math.ceil((e - t) / n);
    return {
        from: e - r * n,
        to: e - (r - 1) * n
    }
}
var ov = class {
    constructor(e, t, n) {
        this.view = e, this.stateField = t, this.applyCompletion = n, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
            read: () => this.measureInfo(),
            write: e => this.placeInfo(e),
            key: this
        }, this.space = null, this.currentClass = ``;
        let r = e.state.field(t),
            {
                options: i,
                selected: a
            } = r.open,
            o = e.state.facet(q);
        this.optionContent = iv(o), this.optionClass = o.optionClass, this.tooltipClass = o.tooltipClass, this.range = av(i.length, a, o.maxRenderedOptions), this.dom = document.createElement(`div`), this.dom.className = `cm-tooltip-autocomplete`, this.updateTooltipClass(e.state), this.dom.addEventListener(`mousedown`, n => {
            let {
                options: r
            } = e.state.field(t).open;
            for (let t = n.target, i; t && t != this.dom; t = t.parentNode)
                if (t.nodeName == `LI` && (i = /-(\d+)$/.exec(t.id)) && +i[1] < r.length) {
                    this.applyCompletion(e, r[+i[1]]), n.preventDefault();
                    return
                }
            if (n.target == this.list) {
                let t = this.list.classList.contains(`cm-completionListIncompleteTop`) && n.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains(`cm-completionListIncompleteBottom`) && n.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
                t != null && (e.dispatch({
                    effects: rv.of(t)
                }), n.preventDefault())
            }
        }), this.dom.addEventListener(`focusout`, t => {
            let n = e.state.field(this.stateField, !1);
            n && n.tooltip && e.state.facet(q).closeOnBlur && t.relatedTarget != e.contentDOM && e.dispatch({
                effects: T0.of(null)
            })
        }), this.showOptions(i, r.id)
    }
    mount() {
        this.updateSel()
    }
    showOptions(e, t) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(e, t, this.range)), this.list.addEventListener(`scroll`, () => {
            this.info && this.view.requestMeasure(this.placeInfoReq)
        })
    }
    update(e) {
        let t = e.state.field(this.stateField),
            n = e.startState.field(this.stateField);
        if (this.updateTooltipClass(e.state), t != n) {
            let {
                options: r,
                selected: i,
                disabled: a
            } = t.open;
            n.open && n.open.options == r || (this.range = av(r.length, i, e.state.facet(q).maxRenderedOptions), this.showOptions(r, t.id)), this.updateSel(), a != n.open?.disabled && this.dom.classList.toggle(`cm-tooltip-autocomplete-disabled`, !!a)
        }
    }
    updateTooltipClass(e) {
        let t = this.tooltipClass(e);
        if (t != this.currentClass) {
            for (let e of this.currentClass.split(` `)) e && this.dom.classList.remove(e);
            for (let e of t.split(` `)) e && this.dom.classList.add(e);
            this.currentClass = t
        }
    }
    positioned(e) {
        this.space = e, this.info && this.view.requestMeasure(this.placeInfoReq)
    }
    updateSel() {
        let e = this.view.state.field(this.stateField),
            t = e.open;
        (t.selected > -1 && t.selected < this.range.from || t.selected >= this.range.to) && (this.range = av(t.options.length, t.selected, this.view.state.facet(q).maxRenderedOptions), this.showOptions(t.options, e.id));
        let n = this.updateSelectedOption(t.selected);
        if (n) {
            this.destroyInfo();
            let {
                completion: r
            } = t.options[t.selected], {
                info: i
            } = r;
            if (!i) return;
            let a = typeof i == `string` ? document.createTextNode(i) : i(r);
            if (!a) return;
            `then` in a ? a.then(t => {
                t && this.view.state.field(this.stateField, !1) == e && this.addInfoPane(t, r)
            }).catch(e => B(this.view.state, e, `completion info`)) : (this.addInfoPane(a, r), n.setAttribute(`aria-describedby`, this.info.id))
        }
    }
    addInfoPane(e, t) {
        this.destroyInfo();
        let n = this.info = document.createElement(`div`);
        if (n.className = `cm-tooltip cm-completionInfo`, n.id = `cm-completionInfo-` + Math.floor(Math.random() * 65535).toString(16), e.nodeType != null) n.appendChild(e), this.infoDestroy = null;
        else {
            let {
                dom: t,
                destroy: r
            } = e;
            n.appendChild(t), this.infoDestroy = r || null
        }
        this.dom.appendChild(n), this.view.requestMeasure(this.placeInfoReq)
    }
    updateSelectedOption(e) {
        let t = null;
        for (let n = this.list.firstChild, r = this.range.from; n; n = n.nextSibling, r++) n.nodeName != `LI` || !n.id ? r-- : r == e ? n.hasAttribute(`aria-selected`) || (n.setAttribute(`aria-selected`, `true`), t = n) : n.hasAttribute(`aria-selected`) && (n.removeAttribute(`aria-selected`), n.removeAttribute(`aria-describedby`));
        return t && sv(this.list, t), t
    }
    measureInfo() {
        let e = this.dom.querySelector(`[aria-selected]`);
        if (!e || !this.info) return null;
        let t = this.dom.getBoundingClientRect(),
            n = this.info.getBoundingClientRect(),
            r = e.getBoundingClientRect(),
            i = this.space;
        if (!i) {
            let e = this.dom.ownerDocument.documentElement;
            i = {
                left: 0,
                top: 0,
                right: e.clientWidth,
                bottom: e.clientHeight
            }
        }
        return r.top > Math.min(i.bottom, t.bottom) - 10 || r.bottom < Math.max(i.top, t.top) + 10 ? null : this.view.state.facet(q).positionInfo(this.view, t, r, n, i, this.dom)
    }
    placeInfo(e) {
        this.info && (e ? (e.style && (this.info.style.cssText = e.style), this.info.className = `cm-tooltip cm-completionInfo ` + (e.class || ``)) : this.info.style.cssText = `top: -1e6px`)
    }
    createListBox(e, t, n) {
        let r = document.createElement(`ul`);
        r.id = t, r.setAttribute(`role`, `listbox`), r.setAttribute(`aria-expanded`, `true`), r.setAttribute(`aria-label`, this.view.state.phrase(`Completions`)), r.addEventListener(`mousedown`, e => {
            e.target == r && e.preventDefault()
        });
        let i = null;
        for (let a = n.from; a < n.to; a++) {
            let {
                completion: o,
                match: s
            } = e[a], {
                section: c
            } = o;
            if (c) {
                let e = typeof c == `string` ? c : c.name;
                if (e != i && (a > n.from || n.from == 0)) {
                    if (i = e, typeof c != `string` && c.header) r.appendChild(c.header(c));
                    else {
                        let t = r.appendChild(document.createElement(`completion-section`));
                        t.textContent = e
                    }
                }
            }
            let l = r.appendChild(document.createElement(`li`));
            l.id = t + `-` + a, l.setAttribute(`role`, `option`);
            let u = this.optionClass(o);
            u && (l.className = u);
            for (let e of this.optionContent) {
                let t = e(o, this.view.state, this.view, s);
                t && l.appendChild(t)
            }
        }
        return n.from && r.classList.add(`cm-completionListIncompleteTop`), n.to < e.length && r.classList.add(`cm-completionListIncompleteBottom`), r
    }
    destroyInfo() {
        this.info &&= (this.infoDestroy && this.infoDestroy(), this.info.remove(), null)
    }
    destroy() {
        this.destroyInfo()
    }
};

function sv(e, t) {
    let n = e.getBoundingClientRect(),
        r = t.getBoundingClientRect(),
        i = n.height / e.offsetHeight;
    r.top < n.top ? e.scrollTop -= (n.top - r.top) / i : r.bottom > n.bottom && (e.scrollTop += (r.bottom - n.bottom) / i)
}

function cv(e) {
    return (e.boost || 0) * 100 + (e.apply ? 10 : 0) + (e.info ? 5 : 0) + +!!e.type
}

function lv(e, t) {
    let n = [],
        r = null,
        i = null,
        a = e => {
            n.push(e);
            let {
                section: t
            } = e.completion;
            if (t) {
                r ||= [];
                let e = typeof t == `string` ? t : t.name;
                r.some(t => t.name == e) || r.push(typeof t == `string` ? {
                    name: e
                } : t)
            }
        },
        o = t.facet(q);
    for (let r of e)
        if (r.hasResult()) {
            let e = r.result.getMatch;
            if (r.result.filter === !1)
                for (let t of r.result.options) a(new _0(t, r.source, e ? e(t) : [], 1e9 - n.length));
            else {
                let n = t.sliceDoc(r.from, r.to),
                    s, c = o.filterStrict ? new ev(n) : new E0(n);
                for (let t of r.result.options)
                    if (s = c.match(t.label)) {
                        let n = t.displayLabel ? e ? e(t, s.matched) : [] : s.matched,
                            o = s.score + (t.boost || 0);
                        if (a(new _0(t, r.source, n, o)), typeof t.section == `object` && t.section.rank === `dynamic`) {
                            let {
                                name: e
                            } = t.section;
                            i ||= Object.create(null), i[e] = Math.max(o, i[e] || -1e9)
                        }
                    }
            }
        }
    if (r) {
        let e = Object.create(null),
            t = 0,
            a = (e, t) => (e.rank === `dynamic` && t.rank === `dynamic` ? i[t.name] - i[e.name] : 0) || (typeof e.rank == `number` ? e.rank : 1e9) - (typeof t.rank == `number` ? t.rank : 1e9) || (e.name < t.name ? -1 : 1);
        for (let n of r.sort(a)) t -= 1e5, e[n.name] = t;
        for (let t of n) {
            let {
                section: n
            } = t.completion;
            n && (t.score += e[typeof n == `string` ? n : n.name])
        }
    }
    let s = [],
        c = null,
        l = o.compareCompletions;
    for (let e of n.sort((e, t) => t.score - e.score || l(e.completion, t.completion))) {
        let t = e.completion;
        !c || c.label != t.label || c.detail != t.detail || c.type != null && t.type != null && c.type != t.type || c.apply != t.apply || c.boost != t.boost ? s.push(e) : cv(e.completion) > cv(c) && (s[s.length - 1] = e), c = e.completion
    }
    return s
}
var uv = class e {
        constructor(e, t, n, r, i, a) {
            this.options = e, this.attrs = t, this.tooltip = n, this.timestamp = r, this.selected = i, this.disabled = a
        }
        setSelected(t, n) {
            return t == this.selected || t >= this.options.length ? this : new e(this.options, hv(n, t), this.tooltip, this.timestamp, t, this.disabled)
        }
        static build(t, n, r, i, a, o) {
            if (i && !o && t.some(e => e.isPending)) return i.setDisabled();
            let s = lv(t, n);
            if (!s.length) return i && t.some(e => e.isPending) ? i.setDisabled() : null;
            let c = n.facet(q).selectOnOpen ? 0 : -1;
            if (i && i.selected != c && i.selected != -1) {
                let e = i.options[i.selected].completion;
                for (let t = 0; t < s.length; t++)
                    if (s[t].completion == e) {
                        c = t;
                        break
                    }
            }
            return new e(s, hv(r, c), {
                pos: t.reduce((e, t) => t.hasResult() ? Math.min(e, t.from) : e, 1e8),
                create: Cv,
                above: a.aboveCursor
            }, i ? i.timestamp : Date.now(), c, !1)
        }
        map(t) {
            return new e(this.options, this.attrs, { ...this.tooltip,
                pos: t.mapPos(this.tooltip.pos)
            }, this.timestamp, this.selected, this.disabled)
        }
        setDisabled() {
            return new e(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
        }
    },
    dv = class e {
        constructor(e, t, n) {
            this.active = e, this.id = t, this.open = n
        }
        static start() {
            return new e(gv, `cm-ac-` + Math.floor(Math.random() * 2e6).toString(36), null)
        }
        update(t) {
            let {
                state: n
            } = t, r = n.facet(q), i = (r.override || n.languageDataAt(`autocomplete`, v0(n)).map(C0)).map(e => (this.active.find(t => t.source == e) || new vv(e, +!!this.active.some(e => e.state != 0))).update(t, r));
            i.length == this.active.length && i.every((e, t) => e == this.active[t]) && (i = this.active);
            let a = this.open,
                o = t.effects.some(e => e.is(xv));
            a && t.docChanged && (a = a.map(t.changes)), t.selection || i.some(e => e.hasResult() && t.changes.touchesRange(e.from, e.to)) || !fv(i, this.active) || o ? a = uv.build(i, n, this.id, a, r, o) : a && a.disabled && !i.some(e => e.isPending) && (a = null), !a && i.every(e => !e.isPending) && i.some(e => e.hasResult()) && (i = i.map(e => e.hasResult() ? new vv(e.source, 0) : e));
            for (let e of t.effects) e.is(rv) && (a &&= a.setSelected(e.value, this.id));
            return i == this.active && a == this.open ? this : new e(i, this.id, a)
        }
        get tooltip() {
            return this.open ? this.open.tooltip : null
        }
        get attrs() {
            return this.open ? this.open.attrs : this.active.length ? pv : mv
        }
    };

function fv(e, t) {
    if (e == t) return !0;
    for (let n = 0, r = 0;;) {
        for (; n < e.length && !e[n].hasResult();) n++;
        for (; r < t.length && !t[r].hasResult();) r++;
        let i = n == e.length,
            a = r == t.length;
        if (i || a) return i == a;
        if (e[n++].result != t[r++].result) return !1
    }
}
var pv = {
        "aria-autocomplete": `list`
    },
    mv = {};

function hv(e, t) {
    let n = {
        "aria-autocomplete": `list`,
        "aria-haspopup": `listbox`,
        "aria-controls": e
    };
    return t > -1 && (n[`aria-activedescendant`] = e + `-` + t), n
}
var gv = [];

function _v(e, t) {
    if (e.isUserEvent(`input.complete`)) {
        let n = e.annotation(b0);
        if (n && t.activateOnCompletion(n)) return 12
    }
    let n = e.isUserEvent(`input.type`);
    return n && t.activateOnTyping ? 5 : n ? 1 : e.isUserEvent(`delete.backward`) ? 2 : e.selection ? 8 : e.docChanged ? 16 : 0
}
var vv = class e {
        constructor(e, t, n = !1) {
            this.source = e, this.state = t, this.explicit = n
        }
        hasResult() {
            return !1
        }
        get isPending() {
            return this.state == 1
        }
        update(t, n) {
            let r = _v(t, n),
                i = this;
            (r & 8 || r & 16 && this.touches(t)) && (i = new e(i.source, 0)), r & 4 && i.state == 0 && (i = new e(this.source, 1)), i = i.updateFor(t, r);
            for (let n of t.effects)
                if (n.is(w0)) i = new e(i.source, 1, n.value);
                else if (n.is(T0)) i = new e(i.source, 0);
            else if (n.is(xv))
                for (let e of n.value) e.source == i.source && (i = e);
            return i
        }
        updateFor(e, t) {
            return this.map(e.changes)
        }
        map(e) {
            return this
        }
        touches(e) {
            return e.changes.touchesRange(v0(e.state))
        }
    },
    yv = class e extends vv {
        constructor(e, t, n, r, i, a) {
            super(e, 3, t), this.limit = n, this.result = r, this.from = i, this.to = a
        }
        hasResult() {
            return !0
        }
        updateFor(t, n) {
            if (!(n & 3)) return this.map(t.changes);
            let r = this.result;
            r.map && !t.changes.empty && (r = r.map(r, t.changes));
            let i = t.changes.mapPos(this.from),
                a = t.changes.mapPos(this.to, 1),
                o = v0(t.state);
            if (o > a || !r || n & 2 && (v0(t.startState) == this.from || o < this.limit)) return new vv(this.source, n & 4 ? 1 : 0);
            let s = t.changes.mapPos(this.limit);
            return bv(r.validFor, t.state, i, a) ? new e(this.source, this.explicit, s, r, i, a) : r.update && (r = r.update(r, i, a, new f0(t.state, o, !1))) ? new e(this.source, this.explicit, s, r, r.from, r.to ?? v0(t.state)) : new vv(this.source, 1, this.explicit)
        }
        map(t) {
            if (t.empty) return this;
            let n = this.result.map ? this.result.map(this.result, t) : this.result;
            return n ? new e(this.source, this.explicit, t.mapPos(this.limit), n, t.mapPos(this.from), t.mapPos(this.to, 1)) : new vv(this.source, 0)
        }
        touches(e) {
            return e.changes.touchesRange(this.from, this.to)
        }
    };

function bv(e, t, n, r) {
    if (!e) return !1;
    let i = t.sliceDoc(n, r);
    return typeof e == `function` ? e(i, n, r, t) : y0(e, !0).test(i)
}
var xv = O.define({
        map(e, t) {
            return e.map(e => e.map(t))
        }
    }),
    J = mt.define({
        create() {
            return dv.start()
        },
        update(e, t) {
            return e.update(t)
        },
        provide: e => [tg.from(e, e => e.tooltip), G.contentAttributes.from(e, e => e.attrs)]
    });

function Sv(e, t) {
    let n = t.completion.apply || t.completion.label,
        r = e.state.field(J).active.find(e => e.source == t.source);
    return r instanceof yv && (typeof n == `string` ? e.dispatch({ ...x0(e.state, n, r.from, r.to),
        annotations: b0.of(t.completion)
    }) : n(e, t.completion, r.from, r.to), !0)
}
var Cv = function(e, t) {
    return n => new ov(n, e, t)
}(J, Sv);

function wv(e, t = `option`) {
    return n => {
        let r = n.state.field(J, !1);
        if (!r || !r.open || r.open.disabled || Date.now() - r.open.timestamp < n.state.facet(q).interactionDelay) return !1;
        let i = 1,
            a;
        t == `page` && (a = ng(n, r.open.tooltip)) && (i = Math.max(2, Math.floor(a.dom.offsetHeight / a.dom.querySelector(`li`).offsetHeight) - 1));
        let {
            length: o
        } = r.open.options, s = r.open.selected > -1 ? r.open.selected + i * (e ? 1 : -1) : e ? 0 : o - 1;
        return s < 0 ? s = t == `page` ? 0 : o - 1 : s >= o && (s = t == `page` ? o - 1 : 0), n.dispatch({
            effects: rv.of(s)
        }), !0
    }
}
var Tv = e => {
        let t = e.state.field(J, !1);
        return e.state.readOnly || !t || !t.open || t.open.selected < 0 || t.open.disabled || Date.now() - t.open.timestamp < e.state.facet(q).interactionDelay ? !1 : Sv(e, t.open.options[t.open.selected])
    },
    Ev = e => e.state.field(J, !1) ? (e.dispatch({
        effects: w0.of(!0)
    }), !0) : !1,
    ey = e => {
        let t = e.state.field(J, !1);
        return !t || !t.active.some(e => e.state != 0) ? !1 : (e.dispatch({
            effects: T0.of(null)
        }), !0)
    },
    ty = class {
        constructor(e, t) {
            this.active = e, this.context = t, this.time = Date.now(), this.updates = [], this.done = void 0
        }
    },
    ny = 50,
    ry = 1e3,
    iy = gs.fromClass(class {
        constructor(e) {
            this.view = e, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
            for (let t of e.state.field(J).active) t.isPending && this.startQuery(t)
        }
        update(e) {
            let t = e.state.field(J),
                n = e.state.facet(q);
            if (!e.selectionSet && !e.docChanged && e.startState.field(J) == t) return;
            let r = e.transactions.some(e => {
                let t = _v(e, n);
                return t & 8 || (e.selection || e.docChanged) && !(t & 3)
            });
            for (let t = 0; t < this.running.length; t++) {
                let n = this.running[t];
                if (r || n.context.abortOnDocChange && e.docChanged || n.updates.length + e.transactions.length > ny && Date.now() - n.time > ry) {
                    for (let e of n.context.abortListeners) try {
                        e()
                    } catch (e) {
                        B(this.view.state, e)
                    }
                    n.context.abortListeners = null, this.running.splice(t--, 1)
                } else n.updates.push(...e.transactions)
            }
            this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), e.transactions.some(e => e.effects.some(e => e.is(w0))) && (this.pendingStart = !0);
            let i = this.pendingStart ? 50 : n.activateOnTypingDelay;
            if (this.debounceUpdate = t.active.some(e => e.isPending && !this.running.some(t => t.active.source == e.source)) ? setTimeout(() => this.startUpdate(), i) : -1, this.composing != 0)
                for (let t of e.transactions) t.isUserEvent(`input.type`) ? this.composing = 2 : this.composing == 2 && t.selection && (this.composing = 3)
        }
        startUpdate() {
            this.debounceUpdate = -1, this.pendingStart = !1;
            let {
                state: e
            } = this.view, t = e.field(J);
            for (let e of t.active) e.isPending && !this.running.some(t => t.active.source == e.source) && this.startQuery(e);
            this.running.length && t.open && t.open.disabled && (this.debounceAccept = setTimeout(() => this.accept(), this.view.state.facet(q).updateSyncTime))
        }
        startQuery(e) {
            let {
                state: t
            } = this.view, n = new f0(t, v0(t), e.explicit, this.view), r = new ty(e, n);
            this.running.push(r), Promise.resolve(e.source(n)).then(e => {
                r.context.aborted || (r.done = e || null, this.scheduleAccept())
            }, e => {
                this.view.dispatch({
                    effects: T0.of(null)
                }), B(this.view.state, e)
            })
        }
        scheduleAccept() {
            this.running.every(e => e.done !== void 0) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout(() => this.accept(), this.view.state.facet(q).updateSyncTime))
        }
        accept() {
            this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
            let e = [],
                t = this.view.state.facet(q),
                n = this.view.state.field(J);
            for (let r = 0; r < this.running.length; r++) {
                let i = this.running[r];
                if (i.done === void 0) continue;
                if (this.running.splice(r--, 1), i.done) {
                    let n = v0(i.updates.length ? i.updates[0].startState : this.view.state),
                        r = Math.min(n, i.done.from + +!i.active.explicit),
                        a = new yv(i.active.source, i.active.explicit, r, i.done, i.done.from, i.done.to ?? n);
                    for (let e of i.updates) a = a.update(e, t);
                    if (a.hasResult()) {
                        e.push(a);
                        continue
                    }
                }
                let a = n.active.find(e => e.source == i.active.source);
                if (a && a.isPending) {
                    if (i.done == null) {
                        let n = new vv(i.active.source, 0);
                        for (let e of i.updates) n = n.update(e, t);
                        n.isPending || e.push(n)
                    } else this.startQuery(a)
                }
            }(e.length || n.open && n.open.disabled) && this.view.dispatch({
                effects: xv.of(e)
            })
        }
    }, {
        eventHandlers: {
            blur(e) {
                let t = this.view.state.field(J, !1);
                if (t && t.tooltip && this.view.state.facet(q).closeOnBlur) {
                    let n = t.open && ng(this.view, t.open.tooltip);
                    n && n.dom.contains(e.relatedTarget) || setTimeout(() => this.view.dispatch({
                        effects: T0.of(null)
                    }), 10)
                }
            },
            compositionstart() {
                this.composing = 1
            },
            compositionend() {
                this.composing == 3 && setTimeout(() => this.view.dispatch({
                    effects: w0.of(!1)
                }), 20), this.composing = 0
            }
        }
    }),
    ay = typeof navigator == `object` && /Win/.test(navigator.platform),
    oy = _t.highest(G.domEventHandlers({
        keydown(e, t) {
            let n = t.state.field(J, !1);
            if (!n || !n.open || n.open.disabled || n.open.selected < 0 || !e.key || e.key.length > 1 || e.ctrlKey && !(ay && e.altKey) || e.metaKey) return !1;
            let r = n.open.options[n.open.selected],
                i = n.active.find(e => e.source == r.source),
                a = r.completion.commitCharacters || i.result.commitCharacters;
            return a && a.indexOf(e.key) > -1 && Sv(t, r), !1
        }
    })),
    sy = G.baseTheme({
        ".cm-tooltip.cm-tooltip-autocomplete": {
            "& > ul": {
                fontFamily: `monospace`,
                whiteSpace: `nowrap`,
                overflow: `hidden auto`,
                maxWidth_fallback: `700px`,
                maxWidth: `min(700px, 95vw)`,
                minWidth: `250px`,
                maxHeight: `10em`,
                height: `100%`,
                listStyle: `none`,
                margin: 0,
                padding: 0,
                "& > li, & > completion-section": {
                    padding: `1px 3px`,
                    lineHeight: 1.2
                },
                "& > li": {
                    overflowX: `hidden`,
                    textOverflow: `ellipsis`,
                    cursor: `pointer`
                },
                "& > completion-section": {
                    display: `list-item`,
                    borderBottom: `1px solid silver`,
                    paddingLeft: `0.5em`,
                    opacity: .7
                }
            }
        },
        "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
            background: `#17c`,
            color: `white`
        },
        "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
            background: `#777`
        },
        "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
            background: `#347`,
            color: `white`
        },
        "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
            background: `#444`
        },
        ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
            content: `"···"`,
            opacity: .5,
            display: `block`,
            textAlign: `center`,
            cursor: `pointer`
        },
        ".cm-tooltip.cm-completionInfo": {
            position: `absolute`,
            padding: `3px 9px`,
            width: `max-content`,
            maxWidth: `400px`,
            boxSizing: `border-box`,
            whiteSpace: `pre-line`
        },
        ".cm-completionInfo.cm-completionInfo-left": {
            right: `100%`
        },
        ".cm-completionInfo.cm-completionInfo-right": {
            left: `100%`
        },
        ".cm-completionInfo.cm-completionInfo-left-narrow": {
            right: `30px`
        },
        ".cm-completionInfo.cm-completionInfo-right-narrow": {
            left: `30px`
        },
        "&light .cm-snippetField": {
            backgroundColor: `#00000022`
        },
        "&dark .cm-snippetField": {
            backgroundColor: `#ffffff22`
        },
        ".cm-snippetFieldPosition": {
            verticalAlign: `text-top`,
            width: 0,
            height: `1.15em`,
            display: `inline-block`,
            margin: `0 -0.7px -.7em`,
            borderLeft: `1.4px dotted #888`
        },
        ".cm-completionMatchedText": {
            textDecoration: `underline`
        },
        ".cm-completionDetail": {
            marginLeft: `0.5em`,
            fontStyle: `italic`
        },
        ".cm-completionIcon": {
            fontSize: `90%`,
            width: `.8em`,
            display: `inline-block`,
            textAlign: `center`,
            paddingRight: `.6em`,
            opacity: `0.6`,
            boxSizing: `content-box`
        },
        ".cm-completionIcon-function, .cm-completionIcon-method": {
            "&:after": {
                content: `'ƒ'`
            }
        },
        ".cm-completionIcon-class": {
            "&:after": {
                content: `'○'`
            }
        },
        ".cm-completionIcon-interface": {
            "&:after": {
                content: `'◌'`
            }
        },
        ".cm-completionIcon-variable": {
            "&:after": {
                content: `'𝑥'`
            }
        },
        ".cm-completionIcon-constant": {
            "&:after": {
                content: `'𝐶'`
            }
        },
        ".cm-completionIcon-type": {
            "&:after": {
                content: `'𝑡'`
            }
        },
        ".cm-completionIcon-enum": {
            "&:after": {
                content: `'∪'`
            }
        },
        ".cm-completionIcon-property": {
            "&:after": {
                content: `'□'`
            }
        },
        ".cm-completionIcon-keyword": {
            "&:after": {
                content: `'🔑︎'`
            }
        },
        ".cm-completionIcon-namespace": {
            "&:after": {
                content: `'▢'`
            }
        },
        ".cm-completionIcon-text": {
            "&:after": {
                content: `'abc'`,
                fontSize: `50%`,
                verticalAlign: `middle`
            }
        }
    }),
    cy = class {
        constructor(e, t, n, r) {
            this.field = e, this.line = t, this.from = n, this.to = r
        }
    },
    ly = class e {
        constructor(e, t, n) {
            this.field = e, this.from = t, this.to = n
        }
        map(t) {
            let n = t.mapPos(this.from, -1, w.TrackDel),
                r = t.mapPos(this.to, 1, w.TrackDel);
            return n == null || r == null ? null : new e(this.field, n, r)
        }
    },
    uy = class e {
        constructor(e, t) {
            this.lines = e, this.fieldPositions = t
        }
        instantiate(e, t) {
            let n = [],
                r = [t],
                i = e.doc.lineAt(t),
                a = /^\s*/.exec(i.text)[0];
            for (let i of this.lines) {
                if (n.length) {
                    let n = a,
                        o = /^\t*/.exec(i)[0].length;
                    for (let t = 0; t < o; t++) n += e.facet(h_);
                    r.push(t + n.length - o), i = n + i.slice(o)
                }
                n.push(i), t += i.length + 1
            }
            return {
                text: n,
                ranges: this.fieldPositions.map(e => new ly(e.field, r[e.line] + e.from, r[e.line] + e.to))
            }
        }
        static parse(t) {
            let n = [],
                r = [],
                i = [],
                a;
            for (let e of t.split(/\r\n?|\n/)) {
                for (; a = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(e);) {
                    let t = a[1] ? +a[1] : null,
                        o = a[2] || a[3] || ``,
                        s = -1;
                    t === 0 && (t = 1e9);
                    let c = o.replace(/\\[{}]/g, e => e[1]);
                    for (let e = 0; e < n.length; e++)(t == null ? c && n[e].name == c : n[e].seq == t) && (s = e);
                    if (s < 0) {
                        let e = 0;
                        for (; e < n.length && (t == null || n[e].seq != null && n[e].seq < t);) e++;
                        n.splice(e, 0, {
                            seq: t,
                            name: c
                        }), s = e;
                        for (let e of i) e.field >= s && e.field++
                    }
                    for (let e of i)
                        if (e.line == r.length && e.from > a.index) {
                            let t = a[2] ? 3 + (a[1] || ``).length : 2;
                            e.from -= t, e.to -= t
                        }
                    i.push(new cy(s, r.length, a.index, a.index + c.length)), e = e.slice(0, a.index) + o + e.slice(a.index + a[0].length)
                }
                e = e.replace(/\\([{}])/g, (e, t, n) => {
                    for (let e of i) e.line == r.length && e.from > n && (e.from--, e.to--);
                    return t
                }), r.push(e)
            }
            return new e(r, i)
        }
    },
    dy = I.widget({
        widget: new class extends yi {
            toDOM() {
                let e = document.createElement(`span`);
                return e.className = `cm-snippetFieldPosition`, e
            }
            ignoreEvent() {
                return !1
            }
        }
    }),
    fy = I.mark({
        class: `cm-snippetField`
    }),
    py = class e {
        constructor(e, t) {
            this.ranges = e, this.active = t, this.deco = I.set(e.map(e => (e.from == e.to ? dy : fy).range(e.from, e.to)), !0)
        }
        map(t) {
            let n = [];
            for (let e of this.ranges) {
                let r = e.map(t);
                if (!r) return null;
                n.push(r)
            }
            return new e(n, this.active)
        }
        selectionInsideField(e) {
            return e.ranges.every(e => this.ranges.some(t => t.field == this.active && t.from <= e.from && t.to >= e.to))
        }
    },
    my = O.define({
        map(e, t) {
            return e && e.map(t)
        }
    }),
    hy = O.define(),
    gy = mt.define({
        create() {
            return null
        },
        update(e, t) {
            for (let n of t.effects) {
                if (n.is(my)) return n.value;
                if (n.is(hy) && e) return new py(e.ranges, n.value)
            }
            return e && t.docChanged && (e = e.map(t.changes)), e && t.selection && !e.selectionInsideField(t.selection) && (e = null), e
        },
        provide: e => G.decorations.from(e, e => e ? e.deco : I.none)
    });

function _y(e, t) {
    return E.create(e.filter(e => e.field == t).map(e => E.range(e.from, e.to)))
}

function vy(e) {
    let t = uy.parse(e);
    return (e, n, r, i) => {
        let {
            text: a,
            ranges: o
        } = t.instantiate(e.state, r), {
            main: s
        } = e.state.selection, c = {
            changes: {
                from: r,
                to: i == s.from ? s.to : i,
                insert: x.of(a)
            },
            scrollIntoView: !0,
            annotations: n ? [b0.of(n), k.userEvent.of(`input.complete`)] : void 0
        };
        if (o.length && (c.selection = _y(o, 0)), o.some(e => e.field > 0)) {
            let t = new py(o, 0),
                n = c.effects = [my.of(t)];
            e.state.field(gy, !1) === void 0 && n.push(O.appendConfig.of([gy, Sy, wy, sy]))
        }
        e.dispatch(e.state.update(c))
    }
}

function yy(e) {
    return ({
        state: t,
        dispatch: n
    }) => {
        let r = t.field(gy, !1);
        if (!r || e < 0 && r.active == 0) return !1;
        let i = r.active + e,
            a = e > 0 && !r.ranges.some(t => t.field == i + e);
        return n(t.update({
            selection: _y(r.ranges, i),
            effects: my.of(a ? null : new py(r.ranges, i)),
            scrollIntoView: !0
        })), !0
    }
}
var by = [{
        key: `Tab`,
        run: yy(1),
        shift: yy(-1)
    }, {
        key: `Escape`,
        run: ({
            state: e,
            dispatch: t
        }) => e.field(gy, !1) ? (t(e.update({
            effects: my.of(null)
        })), !0) : !1
    }],
    xy = D.define({
        combine(e) {
            return e.length ? e[0] : by
        }
    }),
    Sy = _t.highest(am.compute([xy], e => e.facet(xy)));

function Cy(e, t) {
    return { ...t,
        apply: vy(e)
    }
}
var wy = G.domEventHandlers({
        mousedown(e, t) {
            let n = t.state.field(gy, !1),
                r;
            if (!n || (r = t.posAtCoords({
                    x: e.clientX,
                    y: e.clientY
                })) == null) return !1;
            let i = n.ranges.find(e => e.from <= r && e.to >= r);
            return !i || i.field == n.active ? !1 : (t.dispatch({
                selection: _y(n.ranges, i.field),
                effects: my.of(n.ranges.some(e => e.field > i.field) ? new py(n.ranges, i.field) : null),
                scrollIntoView: !0
            }), !0)
        }
    }),
    Ty = {
        brackets: [`(`, `[`, `{`, `'`, `"`],
        before: `)]}:;>`,
        stringPrefixes: []
    },
    Ey = O.define({
        map(e, t) {
            return t.mapPos(e, -1, w.TrackAfter) ?? void 0
        }
    }),
    e2 = new class extends Cn {};
e2.startSide = 1, e2.endSide = -1;
var t2 = mt.define({
        create() {
            return j.empty
        },
        update(e, t) {
            if (e = e.map(t.changes), t.selection) {
                let n = t.state.doc.lineAt(t.selection.main.head);
                e = e.update({
                    filter: e => e >= n.from && e <= n.to
                })
            }
            for (let n of t.effects) n.is(Ey) && (e = e.update({
                add: [e2.range(n.value, n.value + 1)]
            }));
            return e
        }
    }),
    n2 = `()[]{}<>«»»«［］｛｝`;

function r2(e) {
    for (let t = 0; t < 16; t += 2)
        if (n2.charCodeAt(t) == e) return n2.charAt(t + 1);
    return Se(e < 128 ? e : e + 1)
}

function i2(e, t) {
    return e.languageDataAt(`closeBrackets`, t)[0] || Ty
}
var a2 = typeof navigator == `object` && /Android\b/.test(navigator.userAgent),
    o2 = G.inputHandler.of((e, t, n, r) => {
        if ((a2 ? e.composing : e.compositionStarted) || e.state.readOnly) return !1;
        let i = e.state.selection.main;
        if (r.length > 2 || r.length == 2 && Ce(C(r, 0)) == 1 || t != i.from || n != i.to) return !1;
        let a = c2(e.state, r);
        return a ? (e.dispatch(a), !0) : !1
    }),
    s2 = [{
        key: `Backspace`,
        run: ({
            state: e,
            dispatch: t
        }) => {
            if (e.readOnly) return !1;
            let n = i2(e, e.selection.main.head).brackets || Ty.brackets,
                r = null,
                i = e.changeByRange(t => {
                    if (t.empty) {
                        let r = function(e, t) {
                            let n = e.sliceString(t - 2, t);
                            return Ce(C(n, 0)) == n.length ? n : n.slice(1)
                        }(e.doc, t.head);
                        for (let i of n)
                            if (i == r && u2(e.doc, t.head) == r2(C(i, 0))) return {
                                changes: {
                                    from: t.head - i.length,
                                    to: t.head + i.length
                                },
                                range: E.cursor(t.head - i.length)
                            }
                    }
                    return {
                        range: r = t
                    }
                });
            return r || t(e.update(i, {
                scrollIntoView: !0,
                userEvent: `delete.backward`
            })), !r
        }
    }];

function c2(e, t) {
    let n = i2(e, e.selection.main.head),
        r = n.brackets || Ty.brackets;
    for (let i of r) {
        let a = r2(C(i, 0));
        if (t == i) return a == i ? p2(e, i, r.indexOf(i + i + i) > -1, n) : d2(e, i, a, n.before || Ty.before);
        if (t == a && l2(e, e.selection.main.from)) return f2(e, i, a)
    }
    return null
}

function l2(e, t) {
    let n = !1;
    return e.field(t2).between(0, e.doc.length, e => {
        e == t && (n = !0)
    }), n
}

function u2(e, t) {
    let n = e.sliceString(t, t + 2);
    return n.slice(0, Ce(C(n, 0)))
}

function d2(e, t, n, r) {
    let i = null,
        a = e.changeByRange(a => {
            if (!a.empty) return {
                changes: [{
                    insert: t,
                    from: a.from
                }, {
                    insert: n,
                    from: a.to
                }],
                effects: Ey.of(a.to + t.length),
                range: E.range(a.anchor + t.length, a.head + t.length)
            };
            let o = u2(e.doc, a.head);
            return !o || /\s/.test(o) || r.indexOf(o) > -1 ? {
                changes: {
                    insert: t + n,
                    from: a.head
                },
                effects: Ey.of(a.head + t.length),
                range: E.cursor(a.head + t.length)
            } : {
                range: i = a
            }
        });
    return i ? null : e.update(a, {
        scrollIntoView: !0,
        userEvent: `input.type`
    })
}

function f2(e, t, n) {
    let r = null,
        i = e.changeByRange(t => t.empty && u2(e.doc, t.head) == n ? {
            changes: {
                from: t.head,
                to: t.head + n.length,
                insert: n
            },
            range: E.cursor(t.head + n.length)
        } : r = {
            range: t
        });
    return r ? null : e.update(i, {
        scrollIntoView: !0,
        userEvent: `input.type`
    })
}

function p2(e, t, n, r) {
    let i = r.stringPrefixes || Ty.stringPrefixes,
        a = null,
        o = e.changeByRange(r => {
            if (!r.empty) return {
                changes: [{
                    insert: t,
                    from: r.from
                }, {
                    insert: t,
                    from: r.to
                }],
                effects: Ey.of(r.to + t.length),
                range: E.range(r.anchor + t.length, r.head + t.length)
            };
            let o = r.head,
                s = u2(e.doc, o),
                c;
            if (s == t) {
                if (m2(e, o)) return {
                    changes: {
                        insert: t + t,
                        from: o
                    },
                    effects: Ey.of(o + t.length),
                    range: E.cursor(o + t.length)
                };
                if (l2(e, o)) {
                    let r = n && e.sliceDoc(o, o + t.length * 3) == t + t + t ? t + t + t : t;
                    return {
                        changes: {
                            from: o,
                            to: o + r.length,
                            insert: r
                        },
                        range: E.cursor(o + r.length)
                    }
                }
            } else if (n && e.sliceDoc(o - 2 * t.length, o) == t + t && (c = g2(e, o - 2 * t.length, i)) > -1 && m2(e, c)) return {
                changes: {
                    insert: t + t + t + t,
                    from: o
                },
                effects: Ey.of(o + t.length),
                range: E.cursor(o + t.length)
            };
            else if (e.charCategorizer(o)(s) != _n.Word && g2(e, o, i) > -1 && !h2(e, o, t, i)) return {
                changes: {
                    insert: t + t,
                    from: o
                },
                effects: Ey.of(o + t.length),
                range: E.cursor(o + t.length)
            };
            return {
                range: a = r
            }
        });
    return a ? null : e.update(o, {
        scrollIntoView: !0,
        userEvent: `input.type`
    })
}

function m2(e, t) {
    let n = K(e).resolveInner(t + 1);
    return n.parent && n.from == t
}

function h2(e, t, n, r) {
    let i = K(e).resolveInner(t, -1),
        a = r.reduce((e, t) => Math.max(e, t.length), 0);
    for (let o = 0; o < 5; o++) {
        let o = e.sliceDoc(i.from, Math.min(i.to, i.from + n.length + a)),
            s = o.indexOf(n);
        if (!s || s > -1 && r.indexOf(o.slice(0, s)) > -1) {
            let t = i.firstChild;
            for (; t && t.from == i.from && t.to - t.from > n.length + s;) {
                if (e.sliceDoc(t.to - n.length, t.to) == n) return !1;
                t = t.firstChild
            }
            return !0
        }
        let c = i.to == t && i.parent;
        if (!c) break;
        i = c
    }
    return !1
}

function g2(e, t, n) {
    let r = e.charCategorizer(t);
    if (r(e.sliceDoc(t - 1, t)) != _n.Word) return t;
    for (let i of n) {
        let n = t - i.length;
        if (e.sliceDoc(n, t) == i && r(e.sliceDoc(n - 1, n)) != _n.Word) return n
    }
    return -1
}

function _2(e = {}) {
    return [oy, J, q.of(e), iy, y2, sy]
}
var v2 = [{
        key: `Ctrl-Space`,
        run: Ev
    }, {
        mac: "Alt-`",
        run: Ev
    }, {
        mac: `Alt-i`,
        run: Ev
    }, {
        key: `Escape`,
        run: ey
    }, {
        key: `ArrowDown`,
        run: wv(!0)
    }, {
        key: `ArrowUp`,
        run: wv(!1)
    }, {
        key: `PageDown`,
        run: wv(!0, `page`)
    }, {
        key: `PageUp`,
        run: wv(!1, `page`)
    }, {
        key: `Enter`,
        run: Tv
    }],
    y2 = _t.highest(am.computeN([q], e => e.facet(q).defaultKeymap ? [v2] : [])),
    b2 = e => {
        let {
            state: t
        } = e, n = t.doc.lineAt(t.selection.main.from), r = T2(e.state, n.from);
        return r.line ? S2(e) : r.block ? w2(e) : !1
    };

function x2(e, t) {
    return ({
        state: n,
        dispatch: r
    }) => {
        if (n.readOnly) return !1;
        let i = e(t, n);
        return i ? (r(n.update(i)), !0) : !1
    }
}
var S2 = x2(function(e, t, n = t.selection.ranges) {
        let r = [],
            i = -1;
        e: for (let {
                from: e,
                to: a
            } of n) {
            let n = r.length,
                o = 1e9,
                s;
            for (let n = e; n <= a;) {
                let c = t.doc.lineAt(n);
                if (s == null && !(s = T2(t, c.from).line)) continue e;
                if (c.from > i && (e == a || a > c.from)) {
                    i = c.from;
                    let e = /^\s*/.exec(c.text)[0].length,
                        t = e == c.length,
                        n = c.text.slice(e, e + s.length) == s ? e : -1;
                    e < c.text.length && e < o && (o = e), r.push({
                        line: c,
                        comment: n,
                        token: s,
                        indent: e,
                        empty: t,
                        single: !1
                    })
                }
                n = c.to + 1
            }
            if (o < 1e9)
                for (let e = n; e < r.length; e++) r[e].indent < r[e].line.text.length && (r[e].indent = o);
            r.length == n + 1 && (r[n].single = !0)
        }
        if (e != 2 && r.some(e => e.comment < 0 && (!e.empty || e.single))) {
            let e = [];
            for (let {
                    line: t,
                    token: n,
                    indent: i,
                    empty: a,
                    single: o
                } of r)(o || !a) && e.push({
                from: t.from + i,
                insert: n + ` `
            });
            let n = t.changes(e);
            return {
                changes: n,
                selection: t.selection.map(n, 1)
            }
        }
        if (e != 1 && r.some(e => e.comment >= 0)) {
            let e = [];
            for (let {
                    line: t,
                    comment: n,
                    token: i
                } of r)
                if (n >= 0) {
                    let r = t.from + n,
                        a = r + i.length;
                    t.text[a - t.from] == ` ` && a++, e.push({
                        from: r,
                        to: a
                    })
                }
            return {
                changes: e
            }
        }
        return null
    }, 0),
    C2 = x2(n4, 0),
    w2 = x2((e, t) => n4(e, t, t4(t)), 0);

function T2(e, t) {
    let n = e.languageDataAt(`commentTokens`, t, 1);
    return n.length ? n[0] : {}
}
var E2 = 50;

function e4(e, {
    open: t,
    close: n
}, r, i) {
    let a = e.sliceDoc(r - E2, r),
        o = e.sliceDoc(i, i + E2),
        s = /\s*$/.exec(a)[0].length,
        c = /^\s*/.exec(o)[0].length,
        l = a.length - s,
        u, d;
    if (a.slice(l - t.length, l) == t && o.slice(c, c + n.length) == n) return {
        open: {
            pos: r - s,
            margin: s && 1
        },
        close: {
            pos: i + c,
            margin: c && 1
        }
    };
    i - r <= 100 ? u = d = e.sliceDoc(r, i) : (u = e.sliceDoc(r, r + E2), d = e.sliceDoc(i - E2, i));
    let f = /^\s*/.exec(u)[0].length,
        p = /\s*$/.exec(d)[0].length,
        m = d.length - p - n.length;
    return u.slice(f, f + t.length) == t && d.slice(m, m + n.length) == n ? {
        open: {
            pos: r + f + t.length,
            margin: +!!/\s/.test(u.charAt(f + t.length))
        },
        close: {
            pos: i - p - n.length,
            margin: +!!/\s/.test(d.charAt(m - 1))
        }
    } : null
}

function t4(e) {
    let t = [];
    for (let n of e.selection.ranges) {
        let r = e.doc.lineAt(n.from),
            i = n.to <= r.to ? r : e.doc.lineAt(n.to);
        i.from > r.from && i.from == n.to && (i = n.to == r.to + 1 ? r : e.doc.lineAt(n.to - 1));
        let a = t.length - 1;
        a >= 0 && t[a].to > r.from ? t[a].to = i.to : t.push({
            from: r.from + /^\s*/.exec(r.text)[0].length,
            to: i.to
        })
    }
    return t
}

function n4(e, t, n = t.selection.ranges) {
    let r = n.map(e => T2(t, e.from).block);
    if (!r.every(e => e)) return null;
    let i = n.map((e, n) => e4(t, r[n], e.from, e.to));
    if (e != 2 && !i.every(e => e)) return {
        changes: t.changes(n.map((e, t) => i[t] ? [] : [{
            from: e.from,
            insert: r[t].open + ` `
        }, {
            from: e.to,
            insert: ` ` + r[t].close
        }]))
    };
    if (e != 1 && i.some(e => e)) {
        let e = [];
        for (let t = 0, n; t < i.length; t++)
            if (n = i[t]) {
                let i = r[t],
                    {
                        open: a,
                        close: o
                    } = n;
                e.push({
                    from: a.pos - i.open.length,
                    to: a.pos + a.margin
                }, {
                    from: o.pos - o.margin,
                    to: o.pos + i.close.length
                })
            }
        return {
            changes: e
        }
    }
    return null
}
var r4 = on.define(),
    i4 = on.define(),
    a4 = D.define(),
    o4 = D.define({
        combine(e) {
            return Sn(e, {
                minDepth: 100,
                newGroupDelay: 500,
                joinToEvent: (e, t) => t
            }, {
                minDepth: Math.max,
                newGroupDelay: Math.min,
                joinToEvent: (e, t) => (n, r) => e(n, r) || t(n, r)
            })
        }
    }),
    s4 = mt.define({
        create() {
            return T4.empty
        },
        update(e, t) {
            let n = t.state.facet(o4),
                r = t.annotation(r4);
            if (r) {
                let i = m4.fromTransaction(t, r.selection),
                    a = r.side,
                    o = a == 0 ? e.undone : e.done;
                return o = i ? h4(o, o.length, n.minDepth, i) : b4(o, t.startState.selection), new T4(a == 0 ? r.rest : o, a == 0 ? o : r.rest)
            }
            let i = t.annotation(i4);
            if ((i == `full` || i == `before`) && (e = e.isolate()), t.annotation(k.addToHistory) === !1) return t.changes.empty ? e : e.addMapping(t.changes.desc);
            let a = m4.fromTransaction(t),
                o = t.annotation(k.time),
                s = t.annotation(k.userEvent);
            return a ? e = e.addChanges(a, o, s, n, t) : t.selection && (e = e.addSelection(t.startState.selection, o, s, n.newGroupDelay)), (i == `full` || i == `after`) && (e = e.isolate()), e
        },
        toJSON(e) {
            return {
                done: e.done.map(e => e.toJSON()),
                undone: e.undone.map(e => e.toJSON())
            }
        },
        fromJSON(e) {
            return new T4(e.done.map(m4.fromJSON), e.undone.map(m4.fromJSON))
        }
    });

function c4(e = {}) {
    return [s4, o4.of(e), G.domEventHandlers({
        beforeinput(e, t) {
            let n = e.inputType == `historyUndo` ? u4 : e.inputType == `historyRedo` ? d4 : null;
            return n ? (e.preventDefault(), n(t)) : !1
        }
    })]
}

function l4(e, t) {
    return function({
        state: n,
        dispatch: r
    }) {
        if (!t && n.readOnly) return !1;
        let i = n.field(s4, !1);
        if (!i) return !1;
        let a = i.pop(e, n, t);
        return a ? (r(a), !0) : !1
    }
}
var u4 = l4(0, !1),
    d4 = l4(1, !1),
    f4 = l4(0, !0),
    p4 = l4(1, !0),
    m4 = class e {
        constructor(e, t, n, r, i) {
            this.changes = e, this.effects = t, this.mapped = n, this.startSelection = r, this.selectionsAfter = i
        }
        setSelAfter(t) {
            return new e(this.changes, this.effects, this.mapped, this.startSelection, t)
        }
        toJSON() {
            return {
                changes: this.changes?.toJSON(),
                mapped: this.mapped?.toJSON(),
                startSelection: this.startSelection?.toJSON(),
                selectionsAfter: this.selectionsAfter.map(e => e.toJSON())
            }
        }
        static fromJSON(t) {
            return new e(t.changes && Ee.fromJSON(t.changes), [], t.mapped && Te.fromJSON(t.mapped), t.startSelection && E.fromJSON(t.startSelection), t.selectionsAfter.map(E.fromJSON))
        }
        static fromTransaction(t, n) {
            let r = Y;
            for (let e of t.startState.facet(a4)) {
                let n = e(t);
                n.length && (r = r.concat(n))
            }
            return !r.length && t.changes.empty ? null : new e(t.changes.invert(t.startState.doc), r, void 0, n || t.startState.selection, Y)
        }
        static selection(t) {
            return new e(void 0, Y, void 0, void 0, t)
        }
    };

function h4(e, t, n, r) {
    let i = t + 1 > n + 20 ? t - n - 1 : 0,
        a = e.slice(i, t);
    return a.push(r), a
}

function g4(e, t) {
    let n = [],
        r = !1;
    return e.iterChangedRanges((e, t) => n.push(e, t)), t.iterChangedRanges((e, t, i, a) => {
        for (let e = 0; e < n.length;) {
            let t = n[e++],
                o = n[e++];
            a >= t && i <= o && (r = !0)
        }
    }), r
}

function _4(e, t) {
    return e.ranges.length == t.ranges.length && e.ranges.filter((e, n) => e.empty != t.ranges[n].empty).length === 0
}

function v4(e, t) {
    return e.length ? t.length ? e.concat(t) : e : t
}
var Y = [],
    y4 = 200;

function b4(e, t) {
    if (e.length) {
        let n = e[e.length - 1],
            r = n.selectionsAfter.slice(Math.max(0, n.selectionsAfter.length - y4));
        return r.length && r[r.length - 1].eq(t) ? e : (r.push(t), h4(e, e.length - 1, 1e9, n.setSelAfter(r)))
    }
    return [m4.selection([t])]
}

function x4(e) {
    let t = e[e.length - 1],
        n = e.slice();
    return n[e.length - 1] = t.setSelAfter(t.selectionsAfter.slice(0, t.selectionsAfter.length - 1)), n
}

function S4(e, t) {
    if (!e.length) return e;
    let n = e.length,
        r = Y;
    for (; n;) {
        let i = C4(e[n - 1], t, r);
        if (i.changes && !i.changes.empty || i.effects.length) {
            let t = e.slice(0, n);
            return t[n - 1] = i, t
        }
        t = i.mapped, n--, r = i.selectionsAfter
    }
    return r.length ? [m4.selection(r)] : Y
}

function C4(e, t, n) {
    let r = v4(e.selectionsAfter.length ? e.selectionsAfter.map(e => e.map(t)) : Y, n);
    if (!e.changes) return m4.selection(r);
    let i = e.changes.map(t),
        a = t.mapDesc(e.changes, !0),
        o = e.mapped ? e.mapped.composeDesc(a) : a;
    return new m4(i, O.mapEffects(e.effects, t), o, e.startSelection.map(a), r)
}
var w4 = /^(input\.type|delete)($|\.)/,
    T4 = class e {
        constructor(e, t, n = 0, r = void 0) {
            this.done = e, this.undone = t, this.prevTime = n, this.prevUserEvent = r
        }
        isolate() {
            return this.prevTime ? new e(this.done, this.undone) : this
        }
        addChanges(t, n, r, i, a) {
            let o = this.done,
                s = o[o.length - 1];
            return o = s && s.changes && !s.changes.empty && t.changes && (!r || w4.test(r)) && (!s.selectionsAfter.length && n - this.prevTime < i.newGroupDelay && i.joinToEvent(a, g4(s.changes, t.changes)) || r == `input.type.compose`) ? h4(o, o.length - 1, i.minDepth, new m4(t.changes.compose(s.changes), v4(O.mapEffects(t.effects, s.changes), s.effects), s.mapped, s.startSelection, Y)) : h4(o, o.length, i.minDepth, t), new e(o, Y, n, r)
        }
        addSelection(t, n, r, i) {
            let a = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Y;
            return a.length > 0 && n - this.prevTime < i && r == this.prevUserEvent && r && /^select($|\.)/.test(r) && _4(a[a.length - 1], t) ? this : new e(b4(this.done, t), this.undone, n, r)
        }
        addMapping(t) {
            return new e(S4(this.done, t), S4(this.undone, t), this.prevTime, this.prevUserEvent)
        }
        pop(e, t, n) {
            let r = e == 0 ? this.done : this.undone;
            if (r.length == 0) return null;
            let i = r[r.length - 1],
                a = i.selectionsAfter[0] || (i.startSelection ? i.startSelection.map(i.changes.invertedDesc, 1) : t.selection);
            if (n && i.selectionsAfter.length) return t.update({
                selection: i.selectionsAfter[i.selectionsAfter.length - 1],
                annotations: r4.of({
                    side: e,
                    rest: x4(r),
                    selection: a
                }),
                userEvent: e == 0 ? `select.undo` : `select.redo`,
                scrollIntoView: !0
            });
            if (i.changes) {
                let n = r.length == 1 ? Y : r.slice(0, r.length - 1);
                return i.mapped && (n = S4(n, i.mapped)), t.update({
                    changes: i.changes,
                    selection: i.startSelection,
                    effects: i.effects,
                    annotations: r4.of({
                        side: e,
                        rest: n,
                        selection: a
                    }),
                    filter: !1,
                    userEvent: e == 0 ? `undo` : `redo`,
                    scrollIntoView: !0
                })
            }
            return null
        }
    };
T4.empty = new T4(Y, Y);
var E4 = [{
    key: `Mod-z`,
    run: u4,
    preventDefault: !0
}, {
    key: `Mod-y`,
    mac: `Mod-Shift-z`,
    run: d4,
    preventDefault: !0
}, {
    linux: `Ctrl-Shift-z`,
    run: d4,
    preventDefault: !0
}, {
    key: `Mod-u`,
    run: f4,
    preventDefault: !0
}, {
    key: `Alt-u`,
    mac: `Mod-Shift-u`,
    run: p4,
    preventDefault: !0
}];

function e3(e, t) {
    return E.create(e.ranges.map(t), e.mainIndex)
}

function t3(e, t) {
    return e.update({
        selection: t,
        scrollIntoView: !0,
        userEvent: `select`
    })
}

function n3({
    state: e,
    dispatch: t
}, n) {
    let r = e3(e.selection, n);
    return !r.eq(e.selection, !0) && (t(t3(e, r)), !0)
}

function r3(e, t) {
    return E.cursor(t ? e.to : e.from)
}

function i3(e, t) {
    return n3(e, n => n.empty ? e.moveByChar(n, t) : r3(n, t))
}

function X(e) {
    return e.textDirectionAt(e.state.selection.main.head) == R.LTR
}
var a3 = e => i3(e, !X(e)),
    o3 = e => i3(e, X(e));

function s3(e, t) {
    return n3(e, n => n.empty ? e.moveByGroup(n, t) : r3(n, t))
}
var c3 = e => s3(e, !X(e)),
    l3 = e => s3(e, X(e));

function u3(e, t, n) {
    if (t.type.prop(n)) return !0;
    let r = t.to - t.from;
    return r && (r > 2 || /[^\s,.;:]/.test(e.sliceDoc(t.from, t.to))) || t.firstChild
}

function d3(e, t, n) {
    let r = K(e).resolveInner(t.head),
        i = n ? s.closedBy : s.openedBy;
    for (let a = t.head;;) {
        let t = n ? r.childAfter(a) : r.childBefore(a);
        if (!t) break;
        u3(e, t, i) ? r = t : a = n ? t.to : t.from
    }
    let a = r.type.prop(i),
        o, c;
    return c = a && (o = n ? n0(e, r.from, 1) : n0(e, r.to, -1)) && o.matched ? n ? o.end.to : o.end.from : n ? r.to : r.from, E.cursor(c, n ? -1 : 1)
}
var f3 = e => n3(e, t => d3(e.state, t, !X(e))),
    p3 = e => n3(e, t => d3(e.state, t, X(e)));

function m3(e, t) {
    return n3(e, n => {
        if (!n.empty) return r3(n, t);
        let r = e.moveVertically(n, t);
        return r.head == n.head ? e.moveToLineBoundary(n, t) : r
    })
}
var h3 = e => m3(e, !1),
    g3 = e => m3(e, !0);

function _3(e) {
    let t = e.scrollDOM.clientHeight < e.scrollDOM.scrollHeight - 2,
        n = 0,
        r = 0,
        i;
    if (t) {
        for (let t of e.state.facet(G.scrollMargins)) {
            let i = t(e);
            i?.top && (n = Math.max(i?.top, n)), i?.bottom && (r = Math.max(i?.bottom, r))
        }
        i = e.scrollDOM.clientHeight - n - r
    } else i = (e.dom.ownerDocument.defaultView || window).innerHeight;
    return {
        marginTop: n,
        marginBottom: r,
        selfScroll: t,
        height: Math.max(e.defaultLineHeight, i - 5)
    }
}

function v3(e, t) {
    let n = _3(e),
        {
            state: r
        } = e,
        i = e3(r.selection, r => r.empty ? e.moveVertically(r, t, n.height) : r3(r, t)),
        a;
    if (i.eq(r.selection)) return !1;
    if (n.selfScroll) {
        let t = e.coordsAtPos(r.selection.main.head),
            o = e.scrollDOM.getBoundingClientRect(),
            s = o.top + n.marginTop,
            c = o.bottom - n.marginBottom;
        t && t.top > s && t.bottom < c && (a = G.scrollIntoView(i.main.head, {
            y: `start`,
            yMargin: t.top - s
        }))
    }
    return e.dispatch(t3(r, i), {
        effects: a
    }), !0
}
var y3 = e => v3(e, !1),
    b3 = e => v3(e, !0);

function x3(e, t, n) {
    let r = e.lineBlockAt(t.head),
        i = e.moveToLineBoundary(t, n);
    if (i.head == t.head && i.head != (n ? r.to : r.from) && (i = e.moveToLineBoundary(t, n, !1)), !n && i.head == r.from && r.length) {
        let n = /^\s*/.exec(e.state.sliceDoc(r.from, Math.min(r.from + 100, r.to)))[0].length;
        n && t.head != r.from + n && (i = E.cursor(r.from + n))
    }
    return i
}
var S3 = e => n3(e, t => x3(e, t, !0)),
    C3 = e => n3(e, t => x3(e, t, !1)),
    w3 = e => n3(e, t => x3(e, t, !X(e))),
    T3 = e => n3(e, t => x3(e, t, X(e))),
    E3 = e => n3(e, t => e.moveToLineBoundary(t, !1, !1)),
    e6 = e => n3(e, t => e.moveToLineBoundary(t, !0, !1));

function t6(e, t, n) {
    let r = !1,
        i = e3(e.selection, t => {
            let i = n0(e, t.head, -1) || n0(e, t.head, 1) || t.head > 0 && n0(e, t.head - 1, 1) || t.head < e.doc.length && n0(e, t.head + 1, -1);
            if (!i || !i.end) return t;
            r = !0;
            let a = i.start.from == t.head ? i.end.to : i.end.from;
            return n ? E.range(t.anchor, a) : E.cursor(a)
        });
    return r ? (t(t3(e, i)), !0) : !1
}
var n6 = ({
    state: e,
    dispatch: t
}) => t6(e, t, !1);

function Z(e, t, n) {
    let r = e3(e.state.selection, e => {
        e.undirectional && e.head >= e.anchor != t && (e = E.range(e.head, e.anchor));
        let r = n(e);
        return E.range(e.anchor, r.head, r.goalColumn, r.bidiLevel || void 0, r.assoc)
    });
    return !r.eq(e.state.selection) && (e.dispatch(t3(e.state, r)), !0)
}

function r6(e, t) {
    return Z(e, t, n => e.moveByChar(n, t))
}
var i6 = e => r6(e, !X(e)),
    a6 = e => r6(e, X(e));

function o6(e, t) {
    return Z(e, t, n => e.moveByGroup(n, t))
}
var s6 = e => o6(e, !X(e)),
    c6 = e => o6(e, X(e)),
    l6 = e => {
        let t = !X(e);
        return Z(e, t, n => d3(e.state, n, t))
    },
    u6 = e => {
        let t = X(e);
        return Z(e, t, n => d3(e.state, n, t))
    };

function d6(e, t) {
    return Z(e, t, n => e.moveVertically(n, t))
}
var f6 = e => d6(e, !1),
    p6 = e => d6(e, !0);

function m6(e, t) {
    return Z(e, t, n => e.moveVertically(n, t, _3(e).height))
}
var h6 = e => m6(e, !1),
    g6 = e => m6(e, !0),
    _6 = e => Z(e, !0, t => x3(e, t, !0)),
    v6 = e => Z(e, !1, t => x3(e, t, !1)),
    y6 = e => {
        let t = !X(e);
        return Z(e, t, n => x3(e, n, t))
    },
    b6 = e => {
        let t = X(e);
        return Z(e, t, n => x3(e, n, t))
    },
    x6 = e => Z(e, !1, t => E.cursor(e.lineBlockAt(t.head).from)),
    S6 = e => Z(e, !0, t => E.cursor(e.lineBlockAt(t.head).to)),
    C6 = ({
        state: e,
        dispatch: t
    }) => (t(t3(e, {
        anchor: 0
    })), !0),
    w6 = ({
        state: e,
        dispatch: t
    }) => (t(t3(e, {
        anchor: e.doc.length
    })), !0),
    T6 = ({
        state: e,
        dispatch: t
    }) => (t(t3(e, {
        anchor: e.selection.main.anchor,
        head: 0
    })), !0),
    E6 = ({
        state: e,
        dispatch: t
    }) => (t(t3(e, {
        anchor: e.selection.main.anchor,
        head: e.doc.length
    })), !0),
    eb = ({
        state: e,
        dispatch: t
    }) => (t(e.update({
        selection: {
            anchor: 0,
            head: e.doc.length
        },
        userEvent: `select`
    })), !0),
    tb = ({
        state: e,
        dispatch: t
    }) => {
        let n = bb(e).map(({
            from: t,
            to: n
        }) => E.undirectionalRange(t, Math.min(n + 1, e.doc.length)));
        return t(e.update({
            selection: E.create(n),
            userEvent: `select`
        })), !0
    },
    nb = ({
        state: e,
        dispatch: t
    }) => {
        let n = e3(e.selection, t => {
            let n = K(e),
                r = n.resolveStack(t.from, 1);
            if (t.empty) {
                let e = n.resolveStack(t.from, -1);
                e.node.from >= r.node.from && e.node.to <= r.node.to && (r = e)
            }
            for (let e = r; e; e = e.next) {
                let {
                    node: n
                } = e;
                if ((n.from < t.from && n.to >= t.to || n.to > t.to && n.from <= t.from) && e.next) return E.undirectionalRange(n.from, n.to)
            }
            return t
        });
        return !n.eq(e.selection) && (t(t3(e, n)), !0)
    };

function rb(e, t) {
    let {
        state: n
    } = e, r = n.selection, i = n.selection.ranges.slice();
    for (let r of n.selection.ranges) {
        let a = n.doc.lineAt(r.head);
        if (t ? a.to < e.state.doc.length : a.from > 0)
            for (let n = r;;) {
                let r = e.moveVertically(n, t);
                if (r.head < a.from || r.head > a.to) {
                    i.some(e => e.head == r.head) || i.push(r);
                    break
                }
                if (r.head == n.head) break;
                n = r
            }
    }
    return i.length != r.ranges.length && (e.dispatch(t3(n, E.create(i, i.length - 1))), !0)
}
var ib = e => rb(e, !1),
    ab = e => rb(e, !0),
    ob = ({
        state: e,
        dispatch: t
    }) => {
        let n = e.selection,
            r = null;
        return n.ranges.length > 1 ? r = E.create([n.main]) : n.main.empty || (r = E.create([E.cursor(n.main.head)])), r ? (t(t3(e, r)), !0) : !1
    };

function sb(e, t) {
    if (e.state.readOnly) return !1;
    let n = `delete.selection`,
        {
            state: r
        } = e,
        i = r.changeByRange(r => {
            let {
                from: i,
                to: a
            } = r;
            if (i == a) {
                let o = t(r);
                o < i ? (n = `delete.backward`, o = cb(e, o, !1)) : o > i && (n = `delete.forward`, o = cb(e, o, !0)), i = Math.min(i, o), a = Math.max(a, o)
            } else i = cb(e, i, !1), a = cb(e, a, !0);
            return i == a ? {
                range: r
            } : {
                changes: {
                    from: i,
                    to: a
                },
                range: E.cursor(i, i < r.head ? -1 : 1)
            }
        });
    return !i.changes.empty && (e.dispatch(r.update(i, {
        scrollIntoView: !0,
        userEvent: n,
        effects: n == `delete.selection` ? G.announce.of(r.phrase(`Selection deleted`)) : void 0
    })), !0)
}

function cb(e, t, n) {
    if (e instanceof G)
        for (let r of e.state.facet(G.atomicRanges).map(t => t(e))) r.between(t, t, (e, r) => {
            e < t && r > t && (t = n ? r : e)
        });
    return t
}
var lb = (e, t, n) => sb(e, r => {
        let i = r.from,
            {
                state: a
            } = e,
            o = a.doc.lineAt(i),
            s, c;
        if (n && !t && i > o.from && i < o.from + 200 && !/[^ \t]/.test(s = o.text.slice(0, i - o.from))) {
            if (s[s.length - 1] == `	`) return i - 1;
            let e = mr(s, a.tabSize) % g_(a) || g_(a);
            for (let t = 0; t < e && s[s.length - 1 - t] == ` `; t++) i--;
            c = i
        } else(c = S(o.text, i - o.from, t, t) + o.from) == i && o.number != (t ? a.doc.lines : 1) ? c += t ? 1 : -1 : !t && /[\ufe00-\ufe0f]/.test(o.text.slice(c - o.from, i - o.from)) && (c = S(o.text, c - o.from, !1, !1) + o.from);
        return c
    }),
    ub = e => lb(e, !1, !0),
    db = e => lb(e, !0, !1),
    fb = (e, t) => sb(e, n => {
        let r = n.head,
            {
                state: i
            } = e,
            a = i.doc.lineAt(r),
            o = i.charCategorizer(r);
        for (let e = null;;) {
            if (r == (t ? a.to : a.from)) {
                r == n.head && a.number != (t ? i.doc.lines : 1) && (r += t ? 1 : -1);
                break
            }
            let s = S(a.text, r - a.from, t) + a.from,
                c = a.text.slice(Math.min(r, s) - a.from, Math.max(r, s) - a.from),
                l = o(c);
            if (e != null && l != e) break;
            (c != ` ` || r != n.head) && (e = l), r = s
        }
        return r
    }),
    pb = e => fb(e, !1),
    mb = e => fb(e, !0),
    hb = e => sb(e, t => {
        let n = e.lineBlockAt(t.head).to;
        return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1)
    }),
    gb = e => sb(e, t => {
        let n = e.moveToLineBoundary(t, !1).head;
        return t.head > n ? n : Math.max(0, t.head - 1)
    }),
    _b = e => sb(e, t => {
        let n = e.moveToLineBoundary(t, !0).head;
        return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1)
    }),
    vb = ({
        state: e,
        dispatch: t
    }) => {
        if (e.readOnly) return !1;
        let n = e.changeByRange(e => ({
            changes: {
                from: e.from,
                to: e.to,
                insert: x.of([``, ``])
            },
            range: E.cursor(e.from)
        }));
        return t(e.update(n, {
            scrollIntoView: !0,
            userEvent: `input`
        })), !0
    },
    yb = ({
        state: e,
        dispatch: t
    }) => {
        if (e.readOnly) return !1;
        let n = e.changeByRange(t => {
            if (!t.empty || t.from == 0 || t.from == e.doc.length) return {
                range: t
            };
            let n = t.from,
                r = e.doc.lineAt(n),
                i = n == r.from ? n - 1 : S(r.text, n - r.from, !1) + r.from,
                a = n == r.to ? n + 1 : S(r.text, n - r.from, !0) + r.from;
            return {
                changes: {
                    from: i,
                    to: a,
                    insert: e.doc.slice(n, a).append(e.doc.slice(i, n))
                },
                range: E.cursor(a)
            }
        });
        return !n.changes.empty && (t(e.update(n, {
            scrollIntoView: !0,
            userEvent: `move.character`
        })), !0)
    };

function bb(e) {
    let t = [],
        n = -1;
    for (let r of e.selection.ranges) {
        let i = e.doc.lineAt(r.from),
            a = e.doc.lineAt(r.to);
        if (!r.empty && r.to == a.from && (a = e.doc.lineAt(r.to - 1)), n >= i.number) {
            let e = t[t.length - 1];
            e.to = a.to, e.ranges.push(r)
        } else t.push({
            from: i.from,
            to: a.to,
            ranges: [r]
        });
        n = a.number + 1
    }
    return t
}

function xb(e, t, n) {
    if (e.readOnly) return !1;
    let r = [],
        i = [];
    for (let t of bb(e)) {
        if (n ? t.to == e.doc.length : t.from == 0) continue;
        let a = e.doc.lineAt(n ? t.to + 1 : t.from - 1),
            o = a.length + 1;
        if (n) {
            r.push({
                from: t.to,
                to: a.to
            }, {
                from: t.from,
                insert: a.text + e.lineBreak
            });
            for (let n of t.ranges) i.push(E.range(Math.min(e.doc.length, n.anchor + o), Math.min(e.doc.length, n.head + o)))
        } else {
            r.push({
                from: a.from,
                to: t.from
            }, {
                from: t.to,
                insert: e.lineBreak + a.text
            });
            for (let e of t.ranges) i.push(E.range(e.anchor - o, e.head - o))
        }
    }
    return r.length ? (t(e.update({
        changes: r,
        scrollIntoView: !0,
        selection: E.create(i, e.selection.mainIndex),
        userEvent: `move.line`
    })), !0) : !1
}
var Sb = ({
        state: e,
        dispatch: t
    }) => xb(e, t, !1),
    Cb = ({
        state: e,
        dispatch: t
    }) => xb(e, t, !0);

function wb(e, t, n) {
    if (e.readOnly) return !1;
    let r = [];
    for (let t of bb(e)) n ? r.push({
        from: t.from,
        insert: e.doc.slice(t.from, t.to) + e.lineBreak
    }) : r.push({
        from: t.to,
        insert: e.lineBreak + e.doc.slice(t.from, t.to)
    });
    let i = e.changes(r);
    return t(e.update({
        changes: i,
        selection: e.selection.map(i, n ? 1 : -1),
        scrollIntoView: !0,
        userEvent: `input.copyline`
    })), !0
}
var Tb = ({
        state: e,
        dispatch: t
    }) => wb(e, t, !1),
    Eb = ({
        state: e,
        dispatch: t
    }) => wb(e, t, !0),
    e8 = e => {
        if (e.state.readOnly) return !1;
        let {
            state: t
        } = e, n = t.changes(bb(t).map(({
            from: e,
            to: n
        }) => (e > 0 ? e-- : n < t.doc.length && n++, {
            from: e,
            to: n
        }))), r = e3(t.selection, t => {
            let n;
            if (e.lineWrapping) {
                let r = e.lineBlockAt(t.head),
                    i = e.coordsAtPos(t.head, t.assoc || 1);
                i && (n = r.bottom + e.documentTop - i.bottom + e.defaultLineHeight / 2)
            }
            return e.moveVertically(t, !0, n)
        }).map(n);
        return e.dispatch({
            changes: n,
            selection: r,
            scrollIntoView: !0,
            userEvent: `delete.line`
        }), !0
    };

function t8(e, t) {
    if (/\(\)|\[\]|\{\}/.test(e.sliceDoc(t - 1, t + 1))) return {
        from: t,
        to: t
    };
    let n = K(e).resolveInner(t),
        r = n.childBefore(t),
        i = n.childAfter(t),
        a;
    return r && i && r.to <= t && i.from >= t && (a = r.type.prop(s.closedBy)) && a.indexOf(i.name) > -1 && e.doc.lineAt(r.to).from == e.doc.lineAt(i.from).from && !/\S/.test(e.sliceDoc(r.to, i.from)) ? {
        from: r.to,
        to: i.from
    } : null
}
var n8 = i8(!1),
    r8 = i8(!0);

function i8(e) {
    return ({
        state: t,
        dispatch: n
    }) => {
        if (t.readOnly) return !1;
        let r = t.changeByRange(n => {
            let {
                from: r,
                to: i
            } = n, a = t.doc.lineAt(r), o = !e && r == i && t8(t, r);
            e && (r = i = (i <= a.to ? a : t.doc.lineAt(i)).to);
            let s = new y_(t, {
                    simulateBreak: r,
                    simulateDoubleBreak: !!o
                }),
                c = v_(s, r);
            for (c ??= mr(/^\s*/.exec(t.doc.lineAt(r).text)[0], t.tabSize); i < a.to && /\s/.test(a.text[i - a.from]);) i++;
            o ? {
                from: r,
                to: i
            } = o : r > a.from && r < a.from + 100 && !/\S/.test(a.text.slice(0, r)) && (r = a.from);
            let l = [``, __(t, c)];
            return o && l.push(__(t, s.lineIndent(a.from, -1))), {
                changes: {
                    from: r,
                    to: i,
                    insert: x.of(l)
                },
                range: E.cursor(r + 1 + l[1].length)
            }
        });
        return n(t.update(r, {
            scrollIntoView: !0,
            userEvent: `input`
        })), !0
    }
}

function a8(e, t) {
    let n = -1;
    return e.changeByRange(r => {
        let i = [];
        for (let a = r.from; a <= r.to;) {
            let o = e.doc.lineAt(a);
            o.number > n && (r.empty || r.to > o.from) && (t(o, i, r), n = o.number), a = o.to + 1
        }
        let a = e.changes(i);
        return {
            changes: i,
            range: E.range(a.mapPos(r.anchor, 1), a.mapPos(r.head, 1))
        }
    })
}
var o8 = ({
        state: e,
        dispatch: t
    }) => {
        if (e.readOnly) return !1;
        let n = Object.create(null),
            r = new y_(e, {
                overrideIndentation: e => n[e] ?? -1
            }),
            i = a8(e, (t, i, a) => {
                let o = v_(r, t.from);
                if (o == null) return;
                /\S/.test(t.text) || (o = 0);
                let s = /^\s*/.exec(t.text)[0],
                    c = __(e, o);
                (s != c || a.from < t.from + s.length) && (n[t.from] = o, i.push({
                    from: t.from,
                    to: t.from + s.length,
                    insert: c
                }))
            });
        return i.changes.empty || t(e.update(i, {
            userEvent: `indent`
        })), !0
    },
    s8 = ({
        state: e,
        dispatch: t
    }) => !e.readOnly && (t(e.update(a8(e, (t, n) => {
        n.push({
            from: t.from,
            insert: e.facet(h_)
        })
    }), {
        userEvent: `input.indent`
    })), !0),
    c8 = ({
        state: e,
        dispatch: t
    }) => !e.readOnly && (t(e.update(a8(e, (t, n) => {
        let r = /^\s*/.exec(t.text)[0];
        if (!r) return;
        let i = mr(r, e.tabSize),
            a = 0,
            o = __(e, Math.max(0, i - g_(e)));
        for (; a < r.length && a < o.length && r.charCodeAt(a) == o.charCodeAt(a);) a++;
        n.push({
            from: t.from + a,
            to: t.from + r.length,
            insert: o.slice(a)
        })
    }), {
        userEvent: `delete.dedent`
    })), !0),
    l8 = e => (e.setTabFocusMode(), !0),
    u8 = [{
        key: `Ctrl-b`,
        run: a3,
        shift: i6,
        preventDefault: !0
    }, {
        key: `Ctrl-f`,
        run: o3,
        shift: a6
    }, {
        key: `Ctrl-p`,
        run: h3,
        shift: f6
    }, {
        key: `Ctrl-n`,
        run: g3,
        shift: p6
    }, {
        key: `Ctrl-a`,
        run: E3,
        shift: x6
    }, {
        key: `Ctrl-e`,
        run: e6,
        shift: S6
    }, {
        key: `Ctrl-d`,
        run: db
    }, {
        key: `Ctrl-h`,
        run: ub
    }, {
        key: `Ctrl-k`,
        run: hb
    }, {
        key: `Ctrl-Alt-h`,
        run: pb
    }, {
        key: `Ctrl-o`,
        run: vb
    }, {
        key: `Ctrl-t`,
        run: yb
    }, {
        key: `Ctrl-v`,
        run: b3
    }],
    d8 = [{
        key: `ArrowLeft`,
        run: a3,
        shift: i6,
        preventDefault: !0
    }, {
        key: `Mod-ArrowLeft`,
        mac: `Alt-ArrowLeft`,
        run: c3,
        shift: s6,
        preventDefault: !0
    }, {
        mac: `Cmd-ArrowLeft`,
        run: w3,
        shift: y6,
        preventDefault: !0
    }, {
        key: `ArrowRight`,
        run: o3,
        shift: a6,
        preventDefault: !0
    }, {
        key: `Mod-ArrowRight`,
        mac: `Alt-ArrowRight`,
        run: l3,
        shift: c6,
        preventDefault: !0
    }, {
        mac: `Cmd-ArrowRight`,
        run: T3,
        shift: b6,
        preventDefault: !0
    }, {
        key: `ArrowUp`,
        run: h3,
        shift: f6,
        preventDefault: !0
    }, {
        mac: `Cmd-ArrowUp`,
        run: C6,
        shift: T6
    }, {
        mac: `Ctrl-ArrowUp`,
        run: y3,
        shift: h6
    }, {
        key: `ArrowDown`,
        run: g3,
        shift: p6,
        preventDefault: !0
    }, {
        mac: `Cmd-ArrowDown`,
        run: w6,
        shift: E6
    }, {
        mac: `Ctrl-ArrowDown`,
        run: b3,
        shift: g6
    }, {
        key: `PageUp`,
        run: y3,
        shift: h6
    }, {
        key: `PageDown`,
        run: b3,
        shift: g6
    }, {
        key: `Home`,
        run: C3,
        shift: v6,
        preventDefault: !0
    }, {
        key: `Mod-Home`,
        run: C6,
        shift: T6
    }, {
        key: `End`,
        run: S3,
        shift: _6,
        preventDefault: !0
    }, {
        key: `Mod-End`,
        run: w6,
        shift: E6
    }, {
        key: `Enter`,
        run: n8,
        shift: n8
    }, {
        key: `Mod-a`,
        run: eb
    }, {
        key: `Backspace`,
        run: ub,
        shift: ub,
        preventDefault: !0
    }, {
        key: `Delete`,
        run: db,
        preventDefault: !0
    }, {
        key: `Mod-Backspace`,
        mac: `Alt-Backspace`,
        run: pb,
        preventDefault: !0
    }, {
        key: `Mod-Delete`,
        mac: `Alt-Delete`,
        run: mb,
        preventDefault: !0
    }, {
        mac: `Mod-Backspace`,
        run: gb,
        preventDefault: !0
    }, {
        mac: `Mod-Delete`,
        run: _b,
        preventDefault: !0
    }].concat(u8.map(e => ({
        mac: e.key,
        run: e.run,
        shift: e.shift
    }))),
    f8 = [{
        key: `Alt-ArrowLeft`,
        mac: `Ctrl-ArrowLeft`,
        run: f3,
        shift: l6
    }, {
        key: `Alt-ArrowRight`,
        mac: `Ctrl-ArrowRight`,
        run: p3,
        shift: u6
    }, {
        key: `Alt-ArrowUp`,
        run: Sb
    }, {
        key: `Shift-Alt-ArrowUp`,
        run: Tb
    }, {
        key: `Alt-ArrowDown`,
        run: Cb
    }, {
        key: `Shift-Alt-ArrowDown`,
        run: Eb
    }, {
        key: `Mod-Alt-ArrowUp`,
        run: ib
    }, {
        key: `Mod-Alt-ArrowDown`,
        run: ab
    }, {
        key: `Escape`,
        run: ob
    }, {
        key: `Mod-Enter`,
        run: r8
    }, {
        key: `Alt-l`,
        mac: `Ctrl-l`,
        run: tb
    }, {
        key: `Mod-i`,
        run: nb,
        preventDefault: !0
    }, {
        key: `Mod-[`,
        run: c8
    }, {
        key: `Mod-]`,
        run: s8
    }, {
        key: `Mod-Alt-\\`,
        run: o8
    }, {
        key: `Shift-Mod-k`,
        run: e8
    }, {
        key: `Shift-Mod-\\`,
        run: n6
    }, {
        key: `Mod-/`,
        run: b2
    }, {
        key: `Alt-A`,
        mac: `Ctrl-A`,
        run: C2
    }, {
        key: `Ctrl-m`,
        mac: `Shift-Alt-m`,
        run: l8
    }].concat(d8),
    p8 = {
        key: `Tab`,
        run: s8,
        shift: c8
    },
    m8 = (e, t = `keyword`) => e.split(` `).map(e => ({
        label: e,
        type: t
    })),
    Q = (e, t, n, r = 0) => Cy(n, {
        label: e,
        detail: t,
        type: `snippet`,
        boost: r
    }),
    $ = e => e.split(` `).map(e => {
        let t = e.endsWith(`()`),
            n = e.replace(`()`, ``);
        return Cy(n + (t ? `()` : `(#{})`), {
            label: n,
            type: `method`,
            detail: t ? `()` : `(…)`
        })
    }),
    h8 = [Q(`for`, `counted loop`, `for (int #{i} = 0; #{i} < #{n}; #{i}++) {
	#{0}
}`), Q(`while`, `loop`, `while (#{condition}) {
	#{0}
}`), Q(`if`, `condition`, `if (#{condition}) {
	#{0}
}`), Q(`ifelse`, `two branches`, `if (#{condition}) {
	#{}
} else {
	#{0}
}`), ...m8(`boolean bool break case catch char class const continue default do double else enum false float int long new private protected public return short static switch this throw true try void`)],
    g8 = $(`println print printf flush()`),
    _8 = [Q(`sout`, `System.out.println`, `System.out.println(#{});`), Q(`System.out.println`, `print a line`, `System.out.println(#{});`, -1), Q(`println`, `print a line`, `System.out.println(#{});`), Q(`main`, `Java entry point`, `public static void main(String[] args) {
	#{0}
}`), Q(`scanner`, `read input`, `java.util.Scanner #{sc} = new java.util.Scanner(System.in);`), Q(`foreach`, `enhanced loop`, `for (#{int} #{item} : #{values}) {
	#{0}
}`), ...m8(`abstract byte extends final finally implements import instanceof interface null package record super synchronized throws var`), ...m8(`System Math String StringBuilder Integer Double Character Boolean Object Scanner Arrays Collections List ArrayList LinkedList Stack Queue PriorityQueue ArrayDeque HashMap Map Set HashSet`, `class`)],
    v8 = [Q(`cout`, `print`, `cout << #{};`), Q(`cin`, `read input`, `cin >> #{};`), ...m8(`endl string vector array list pair queue deque stack set map unordered_map unordered_set priority_queue size_t`, `type`), ...$(`sort min max swap find getline reverse accumulate lower_bound upper_bound`)],
    y8 = v8.map(e => {
        let {
            label: t
        } = e;
        return t === `cout` || t === `cin` ? Q(t, `std::` + t, `std::` + t + (t === `cout` ? ` << #{};` : ` >> #{};`)) : e.type === `method` ? Cy(`std::` + t + `(#{})`, {
            label: t,
            type: `function`,
            detail: `std::`
        }) : { ...e,
            detail: `std::`,
            apply: `std::` + t
        }
    }),
    b8 = [Q(`main`, `C++ entry point`, `int main() {
	#{0}
	return 0;
}`), Q(`foreach`, `range loop`, `for (const auto& #{item} : #{values}) {
	#{0}
}`), ...m8(`auto constexpr delete namespace nullptr operator sizeof struct template typename using unsigned virtual std`)],
    x8 = [...h8.filter(e => e.type === `snippet`), Q(`main`, `C entry point`, `int main(void) {
	#{0}
	return 0;
}`), Q(`printf`, `print`, `printf("#{%d}\\n", #{value});`), Q(`scanf`, `read input`, `scanf("#{%d}", &#{value});`), ...m8(`auto bool break case char const continue default do double else enum false float int long return short signed sizeof static struct switch true typedef union unsigned void volatile NULL size_t`), ...$(`malloc calloc realloc free strlen strcmp strcpy memcpy memset puts fgets getchar() sqrt pow`)],
    S8 = [Q(`for`, `iterate`, `for #{item} in #{values}:
	#{0}`), Q(`while`, `loop`, `while #{condition}:
	#{0}`), Q(`if`, `condition`, `if #{condition}:
	#{0}`), Q(`def`, `function`, `def #{name}(#{args}):
	#{0}`), ...m8(`and as assert async await break class continue del elif else except False finally from global import in is lambda None nonlocal not or pass raise return True try with yield`), ...$(`print input() int float str bool list dict tuple set range len sum max min sorted zip map filter enumerate reversed abs round open isinstance`)],
    C8 = $(`append extend insert pop remove clear() sort() reverse() split() strip() join items() keys() values() get update add popleft()`),
    w8 = {
        System: [...m8(`out in err`, `property`), ...$(`currentTimeMillis() nanoTime() exit`)],
        "System.out": g8,
        "System.err": g8,
        Math: $(`max min abs sqrt pow round floor ceil random()`),
        Arrays: $(`sort fill binarySearch copyOf toString deepToString asList`),
        Collections: $(`sort reverse max min shuffle`),
        Integer: $(`parseInt valueOf toString`),
        Scanner: $(`nextInt() next() nextLine() nextDouble() nextLong() hasNext() hasNextInt() close()`),
        String: $(`length() charAt substring equals equalsIgnoreCase contains indexOf split trim() replace toLowerCase() toUpperCase() isEmpty()`),
        StringBuilder: $(`append insert reverse() length() charAt toString()`),
        array: m8(`length`, `property`),
        list: $(`add get set size() remove contains clear() isEmpty()`),
        Map: $(`put get getOrDefault containsKey remove size() keySet() values() entrySet()`),
        Queue: $(`offer poll() peek() add remove() size() isEmpty()`),
        Stack: $(`push pop() peek() empty() size() isEmpty()`),
        Set: $(`add remove contains size() isEmpty()`),
        vector: $(`push_back pop_back() size() empty() front() back() begin() end() clear() at resize`),
        deque: $(`push_back push_front pop_back() pop_front() size() empty() front() back() begin() end() clear() resize`),
        string: $(`length() size() substr find append push_back empty() begin() end() clear()`),
        stack: $(`push pop() top() size() empty()`),
        queue: $(`push pop() front() back() size() empty()`),
        map: $(`insert find count erase size() empty() begin() end()`)
    };

function T8(e, t, n) {
    if (!n && e === `String`) return $(`valueOf format join`);
    if (!n && [`System`, `System.out`, `System.err`, `Arrays`, `Math`, `Integer`, `Collections`].includes(e)) return w8[e];
    let r = e.replaceAll(`$`, `\\$`),
        i = RegExp(`\\b(\\w+)(?:\\s*<[^;{}]+>)?(?:\\s*(\\[\\s*\\]))?\\s+[&*]*` + r + `(?![\\w$])`, `g`),
        a = [...t.matchAll(i)].at(-1);
    if (!a) return;
    if (!n && a[2]) return w8.array;
    let o = a[1];
    if (n) {
        if (o === `unordered_map` || o === `set` || o === `unordered_set`) return w8.map;
        if (o === `list`) return w8.deque;
        if (o === `priority_queue`) return w8.stack
    } else {
        if (/^(?:ArrayList|LinkedList|List)$/.test(o)) return w8.list;
        if (/^(?:Hash|Tree)?Map$/.test(o)) return w8.Map;
        if (/^(?:Hash|Tree)?Set$/.test(o)) return w8.Set;
        if (o === `PriorityQueue`) return w8.Queue
    }
    return Object.hasOwn(w8, o) ? w8[o] : void 0
}

function E8(e) {
    let t = e === `cpp`,
        n = e === `python` ? S8 : e === `c` ? x8 : [...h8.filter(e => e.label !== (t ? `boolean` : `bool`)), ...t ? b8 : _8];
    return r => {
        let {
            state: i,
            pos: a,
            explicit: o
        } = r;
        if (i.readOnly) return null;
        let s = K(i);
        for (let e = s.resolveInner(a, -1); e; e = e.parent)
            if (/Comment|StringLiteral|CharLiteral|CharacterLiteral|TextBlock|RawString|^String$|^Char$/.test(e.name)) return null;
        let c = r.matchBefore(/[\w$]*/);
        if (!c || /^\d/.test(c.text)) return null;
        let l = i.sliceDoc(0, c.from),
            u = l.match(/([\w$]+(?:\.(?:out|err))?)(\.|::|->)$/);
        if (!o && !c.text && !u) return null;
        let d;
        if (u && (d = e === `python` ? C8 : e === `c` ? void 0 : t && u[1] === `std` && u[2] === `::` ? v8 : T8(u[1], l, t)), !d) {
            if (u && !o && !c.text) return null;
            d = u ? [] : [...n], !u && t && d.push(.../\busing\s+namespace\s+std\s*;/.test(l) ? v8 : y8);
            let e = new Set(d.map(e => e.label));
            s.iterate({
                enter(t) {
                    if (t.from === c.from || !/^(Definition|Identifier|FieldIdentifier|TypeIdentifier|VariableName|PropertyName)$/.test(t.name)) return;
                    let n = i.sliceDoc(t.from, t.to);
                    if (e.has(n) || n.length > 70) return;
                    e.add(n);
                    let r = /MethodDeclaration|FunctionDeclarator/.test(t.node.parent?.name);
                    d.push({
                        label: n,
                        type: r ? `function` : `variable`,
                        detail: `this file`,
                        boost: 2
                    })
                }
            })
        }
        return {
            from: c.from,
            options: d,
            validFor: /^[\w$]*$/
        }
    }
}
var ex = 1,
    tx = 2,
    nx = 3,
    rx = 82,
    ix = 76,
    ax = 117,
    ox = 85,
    sx = 97,
    cx = 122,
    lx = 65,
    ux = 90,
    dx = 95,
    fx = 48,
    px = 34,
    mx = 40,
    hx = 41,
    gx = 32,
    _x = 62,
    vx = new a(e => {
        if (e.next == ix || e.next == ox ? e.advance() : e.next == ax && (e.advance(), e.next == 56 && e.advance()), e.next != rx || (e.advance(), e.next != px)) return;
        e.advance();
        let t = ``;
        for (; e.next != mx;) {
            if (e.next == gx || e.next <= 13 || e.next == hx) return;
            t += String.fromCharCode(e.next), e.advance()
        }
        for (e.advance();;) {
            if (e.next < 0) return e.acceptToken(ex);
            if (e.next == hx) {
                let n = !0;
                for (let r = 0; n && r < t.length; r++) e.peek(r + 1) != t.charCodeAt(r) && (n = !1);
                if (n && e.peek(t.length + 1) == px) return e.acceptToken(ex, 2 + t.length)
            }
            e.advance()
        }
    }),
    yx = new a(e => {
        if (e.next == _x) e.peek(1) == _x && e.acceptToken(tx, 1);
        else {
            let t = !1,
                n = 0;
            for (;; n++) {
                if (e.next >= lx && e.next <= ux) t = !0;
                else if (e.next >= sx && e.next <= cx) return;
                else if (e.next != dx && !(e.next >= fx && e.next <= 57)) break;
                e.advance()
            }
            t && n > 1 && e.acceptToken(nx)
        }
    }, {
        extend: !0
    }),
    bx = u({
        "typedef struct union enum class typename decltype auto template operator friend noexcept namespace using requires concept import export module __attribute__ __declspec __based": p.definitionKeyword,
        "extern MsCallModifier MsPointerModifier extern static register thread_local inline const volatile restrict _Atomic mutable constexpr constinit consteval virtual explicit VirtualSpecifier Access": p.modifier,
        "if else switch for while do case default return break continue goto throw try catch": p.controlKeyword,
        "co_return co_yield co_await": p.controlKeyword,
        "new sizeof delete static_assert": p.operatorKeyword,
        "NULL nullptr": p.null,
        this: p.self,
        "True False": p.bool,
        "TypeSize PrimitiveType": p.standard(p.typeName),
        TypeIdentifier: p.typeName,
        FieldIdentifier: p.propertyName,
        "CallExpression/FieldExpression/FieldIdentifier": p.function(p.propertyName),
        "ModuleName/Identifier": p.namespace,
        PartitionName: p.labelName,
        StatementIdentifier: p.labelName,
        "Identifier DestructorName": p.variableName,
        "CallExpression/Identifier": p.function(p.variableName),
        "CallExpression/ScopedIdentifier/Identifier": p.function(p.variableName),
        "FunctionDeclarator/Identifier FunctionDeclarator/DestructorName": p.function(p.definition(p.variableName)),
        NamespaceIdentifier: p.namespace,
        OperatorName: p.operator,
        ArithOp: p.arithmeticOperator,
        LogicOp: p.logicOperator,
        BitOp: p.bitwiseOperator,
        CompareOp: p.compareOperator,
        AssignOp: p.definitionOperator,
        UpdateOp: p.updateOperator,
        LineComment: p.lineComment,
        BlockComment: p.blockComment,
        Number: p.number,
        String: p.string,
        "RawString SystemLibString": p.special(p.string),
        CharLiteral: p.character,
        EscapeSequence: p.escape,
        "UserDefinedLiteral/Identifier": p.literal,
        PreprocArg: p.meta,
        "PreprocDirectiveName #include #ifdef #ifndef #if #define #else #endif #elif": p.processingInstruction,
        MacroName: p.special(p.name),
        "( )": p.paren,
        "[ ]": p.squareBracket,
        "{ }": p.brace,
        "< >": p.angleBracket,
        ". ->": p.derefOperator,
        ", ;": p.separator
    }),
    xx = {
        __proto__: null,
        bool: 36,
        char: 36,
        int: 36,
        float: 36,
        double: 36,
        void: 36,
        size_t: 36,
        ssize_t: 36,
        intptr_t: 36,
        uintptr_t: 36,
        charptr_t: 36,
        int8_t: 36,
        int16_t: 36,
        int32_t: 36,
        int64_t: 36,
        uint8_t: 36,
        uint16_t: 36,
        uint32_t: 36,
        uint64_t: 36,
        char8_t: 36,
        char16_t: 36,
        char32_t: 36,
        char64_t: 36,
        const: 70,
        volatile: 72,
        restrict: 74,
        _Atomic: 76,
        mutable: 78,
        constexpr: 80,
        constinit: 82,
        consteval: 84,
        struct: 88,
        __declspec: 92,
        final: 148,
        override: 148,
        public: 152,
        private: 152,
        protected: 152,
        virtual: 154,
        extern: 160,
        static: 162,
        register: 164,
        inline: 166,
        thread_local: 168,
        __attribute__: 172,
        __based: 178,
        __restrict: 180,
        __uptr: 180,
        __sptr: 180,
        _unaligned: 180,
        __unaligned: 180,
        noexcept: 194,
        requires: 198,
        TRUE: 798,
        true: 798,
        FALSE: 800,
        false: 800,
        typename: 218,
        class: 220,
        template: 234,
        throw: 248,
        __cdecl: 256,
        __clrcall: 256,
        __stdcall: 256,
        __fastcall: 256,
        __thiscall: 256,
        __vectorcall: 256,
        try: 260,
        catch: 264,
        export: 282,
        import: 286,
        case: 296,
        default: 298,
        if: 308,
        else: 314,
        switch: 318,
        do: 322,
        while: 324,
        for: 330,
        return: 334,
        break: 338,
        continue: 342,
        goto: 346,
        co_return: 350,
        co_yield: 354,
        using: 362,
        typedef: 366,
        namespace: 380,
        new: 398,
        delete: 400,
        co_await: 402,
        concept: 406,
        enum: 410,
        static_assert: 414,
        friend: 422,
        union: 424,
        explicit: 430,
        operator: 444,
        module: 456,
        signed: 518,
        unsigned: 518,
        long: 518,
        short: 518,
        decltype: 528,
        auto: 530,
        sizeof: 566,
        NULL: 572,
        nullptr: 586,
        this: 588
    },
    Sx = {
        __proto__: null,
        "<": 767
    },
    Cx = {
        __proto__: null,
        ">": 135
    },
    wx = {
        __proto__: null,
        operator: 388,
        new: 576,
        delete: 582
    },
    Tx = d.deserialize({
        version: 14,
        states: "$<[Q!QQVOOP'gOUOOO([OWO'#CdO,UQUO'#CgO,`QUO'#FjO-vQbO'#CxO.XQUO'#CxO0WQUO'#KaO0_QUO'#CwO0jOpO'#DvO0rQ!dO'#D]OOQR'#JP'#JPO5[QVO'#GUO5iQUO'#JWOOQQ'#JW'#JWO8}QUO'#KtO<hQUO'#KtO?OQVO'#E^O?`QUO'#E^OOQQ'#Ed'#EdOOQQ'#Ee'#EeO?eQVO'#EfO@[QVO'#EiOBXQUO'#FPOByQUO'#FhOOQR'#Fj'#FjOCOQUO'#FjOOQR'#LX'#LXOOQR'#LW'#LWOEWQVO'#KWOF{QUO'#L_OGYQUO'#KxOGnQUO'#L_OH`QUO'#LaOOQR'#HU'#HUOOQR'#HV'#HVOOQR'#HW'#HWOOQR'#LT'#LTOOQR'#J`'#J`Q!QQVOOOHnQVO'#FOOIZQUO'#EhOIbQUOOOK^QVO'#HgOKnQUO'#HgONYQUO'#KxONdQUO'#KxOOQQ'#Kx'#KxO!!bQUO'#KxOOQQ'#Js'#JsO!!oQUO'#HxOOQQ'#Ka'#KaO!&aQUO'#KaO!&}QUO'#KWO!(}QVO'#I]O!(}QVO'#I`OCTQUO'#KWOOQQ'#Ip'#IpOOQQ'#KW'#KWO!-QQUO'#KaOOQR'#K`'#K`O!-XQUO'#DZO!/pQUO'#KuOOQQ'#Ku'#KuO!/wQUO'#KuO!0OQUO'#ETO!0TQUO'#EWO!0YQUO'#FRO8}QUO'#FPO!QQVO'#F^O!0_Q#vO'#F`O!0jQUO'#FkO!0rQUO'#FpO!0wQVO'#FrO!0rQUO'#FuO!3vQUO'#FvO!3{QVO'#FxO!4VQUO'#FzO!4[QUO'#F|O!4aQUO'#GOO!4fQVO'#GQO!(}QVO'#GSO!4mQUO'#GpO!4{QUO'#GYO!(}QVO'#FeO!6YQUO'#FeO!6_QVO'#G`O!6fQUO'#GaO!6qQUO'#GnO!6vQUO'#GrO!6{QUO'#GzO!7mQ&lO'#HiO!:pQUO'#GuO!;QQUO'#HXO!;]QUO'#HZO!;eQUO'#DXO!;eQUO'#HuO!;eQUO'#HvO!;|QUO'#HwO!<_QUO'#H|O!=SQUO'#H}O!>xQVO'#IbO!(}QVO'#IdO!?SQUO'#IgO!?ZQVO'#IjP!AQO!LQO'#CaP!A]{,UO'#CbP!6q{,UO'#CbP!Ah{7[O'#CbP!6q{,UO'#CbP!Am{,UO'#CbP!AxOSO'#IzPOOO)CEp)CEpOOOO'#I}'#I}O!BSOWO,59OOOQR,59O,59OO!(}QVO,59VOOQQ,59X,59XOOQR'#Do'#DoO!(}QVO,5;ROOQR,5<U,5<UO!B_QUO,59ZO!(}QVO,5>qOOQR'#IX'#IXOOQR'#IY'#IYOOQR'#IZ'#IZOOQR'#I['#I[O!(}QVO,5>rO!(}QVO,5>rO!(}QVO,5>rO!(}QVO,5>rO!(}QVO,5>rO!(}QVO,5>rO!(}QVO,5>rO!(}QVO,5>rO!(}QVO,5>rO!(}QVO,5>rO!D^QVO,5>zOOQQ,5?W,5?WO!FPQVO'#CjO!IxQUO'#CzOOQQ,59d,59dOOQQ,59c,59cOOQQ,5<},5<}O!JVQ&lO,5=mO!?SQUO,5?RO!LyQVO,5?UO!MQQbO,59dO!M]QVO'#FYOOQQ,5?P,5?PO!MmQVO,59WO!MtO`O,5:bO!MyQbO'#D^O!N[QbO'#KeO!NjQbO,59wO!NrQbO'#CxO# TQUO'#CxO# YQUO'#KaO# dQUO'#CwOOQR-E<}-E<}O# oQUO,5AvO# vQVO'#EfO@[QVO'#EiOBXQUO,5;kOOQR,5<p,5<pO#$oQUO'#KWO#$vQUO'#KWO!(}QVO'#IUO8}QUO,5;kO#%ZQ&lO'#HiO#(bQUO'#CtO#+VQbO'#CxO#+[QUO'#CwO#.xQUO'#KaOOQQ-E=U-E=UO#1]QUO,5A`O#1gQUO'#KaO#1qQUO,5A`OOQR,5Av,5AvOOQQ,5>l,5>lO#3uQUO'#CgO#4kQUO,5>pO#6^QUO'#IeOOQR'#JO'#JOO#6fQUO,5:xO#7SQUO,5:xO#7sQUO,5:xO#8hQUO'#CuO!0TQUO'#CmOOQQ'#JX'#JXO#7SQUO,5:xO#8pQUO,5;QO!4{QUO'#DOO#9yQUO,5;QO#:OQUO,5>QO#;[QUO'#DOO#;rQUO,5>{O#;wQUO'#LOO#=QQUO,5;TO#=YQVO,5;TO#=dQUO,5;TOOQQ,5;T,5;TO#?]QUO'#LdO#?dQUO,5>UO#?iQbO'#CxO#?tQUO'#GcO#?yQUO'#E^O#@jQUO,5;kO#ARQUO'#LUO#AZQUO,5;rOKnQUO'#HfOBXQUO'#HgO#A`QUO'#KxO!6qQUO'#HjO#BWQUO'#CuO!0wQVO,5<SOOQQ'#Cg'#CgOOQR'#Jj'#JjO#B]QVO,5=`OOQQ,5?Z,5?ZO#DfQbO'#CxO#DqQUO'#GcOOQQ'#Jk'#JkOOQQ-E=i-E=iOGYQUO,5AyOGnQUO,5AyO#DvQUO,5A{O#ERQUO'#G|OOQR,5Ay,5AyO#DvQUO,5AyO#E^QUO'#HOO#EfQUO,5A{OOQR,5A{,5A{OOQR,5A|,5A|O#EtQVO,5A|OOQR-E=^-E=^O#GnQVO,5;jOOQR,5;j,5;jO#IoQUO'#EjO#JtQUO'#EwO#KkQVO'#ExO#M}QUO'#EvO#NVQUO'#EyO$ UQUO'#EzOOQQ'#LR'#LRO$ {QUO,5;SO$#RQUO'#EvOOQQ,5;S,5;SO$$OQUO,5;SO$%qQUO,5:yO$([QVO,5>PO$(fQUO'#E[O$(sQUO,5>ROOQQ,5>S,5>SO$,aQVO'#C|OOQQ-E=q-E=qOOQQ,5>d,5>dOOQQ,59a,59aO$,kQUO,5>wO$.kQUO,5>zO!6qQUO,59uO$/OQUO,5;qO$/]QUO,5<{O!0TQUO,5:oOOQQ,5:r,5:rO$/hQUO,5;mO$/mQUO'#KtOBXQUO,5;kOOQR,5;x,5;xO$0^QUO'#FbO$0lQUO'#FbO$0qQUO,5;zO$4[QVO'#FmO!0wQVO,5<VO!0rQUO,5<VO!0YQUO,5<[O$4cQVO'#GUO$7_QUO,5<^O!0wQVO,5<aO$:uQVO,5<bO$;SQUO,5<dOOQR,5<d,5<dO$<]QUO,5<dOOQR,5<f,5<fOOQR,5<h,5<hOOQQ'#Fi'#FiO$<bQUO,5<jO$<gQUO,5<lOOQR,5<l,5<lO$=mQUO,5<nO$>sQUO'#L^O$>{QUO,5<rO$?WQUO,5=[O$?]QUO,5=[O!4{QUO,5<tO$?eQUO,5<tO$?yQUO,5<PO$APQVO,5<PO$CbQUO,5<zOOQR,5<z,5<zOOQR,5<{,5<{O$?]QUO,5<{O$DhQUO,5<{O$DsQUO,5=YO!(}QVO,5=^O!(}QVO,5=fO#NsQUO,5=mOOQQ,5>T,5>TO$FxQUO,5>TO$GSQUO,5>TO$GXQUO,5>TO$G^QUO,5>TO!6qQUO,5>TO$I[QUO'#KaO$IcQUO,5=oO$InQUO,5=aOKnQUO,5=oO$JhQUO,5=sOOQR,5=s,5=sO$JpQUO,5=sO$L{QVO'#H[OOQQ,5=u,5=uO!;`QUO,5=uO%#vQUO'#KqO%#}QUO'#KbO%$cQUO'#KqO%$mQUO'#DyO%%OQUO'#D|O%'{QUO'#KbOOQQ'#Kb'#KbO%)nQUO'#KbO%#}QUO'#KbO%)sQUO'#KbOOQQ,59s,59sOOQQ,5>a,5>aOOQQ,5>b,5>bO%){QUO'#HzO%*TQUO,5>cOOQQ,5>c,5>cO%-oQUO,5>cO%-zQUO,5>hO%1fQVO,5>iO%1mQUO,5>|O# vQVO'#EfO%4sQUO,5>|OOQQ,5>|,5>|O%5dQUO,5?OO%7hQUO,5?RO!<_QUO,5?RO%9dQUO,5?UO%=PQVO,5?UPOOO'#I|'#I|P%=WO!LQO,58{POOO,58{,58{P!Am{,UO,58|P%=c{,UO,58|P%=q{7[O,58|PO{O'#Jw'#JwP%>S{,UO'#LkPOOO'#Lk'#LkP%>Y{,UO'#LkPOOO,58|,58|POOO,5?f,5?fP%>_OSO,5?fOOOO-E<{-E<{OOQR1G.j1G.jO%>fQUO1G.qO%?lQUO1G0mOOQQ1G0m1G0mO%@xQUO'#CpO%CXQbO'#CxO%CdQUO'#CsO%CiQUO'#CsO%CnQUO1G.uO#BWQUO'#CrOOQQ1G.u1G.uO%EqQUO1G4]O%FwQUO1G4^O%HjQUO1G4^O%J]QUO1G4^O%LOQUO1G4^O%MqQUO1G4^O& dQUO1G4^O&#VQUO1G4^O&$xQUO1G4^O&&kQUO1G4^O&(^QUO1G4^O&*PQUO1G4^O&+rQUO'#KVO&,{QUO'#KVO&-TQUO,59UOOQQ,5=P,5=PO&/]QUO,5=PO&/gQUO,5=PO&/lQUO,5=PO&/qQUO,5=PO!6qQUO,5=PO#NsQUO1G3XO&/{QUO1G4mO!<_QUO1G4mO&1wQUO1G4pO&3jQVO1G4pOOQQ1G/O1G/OOOQQ1G.}1G.}OOQQ1G2i1G2iO!JVQ&lO1G3XO&3qQUO'#LVO@[QVO'#EiO&4zQUO'#F]OOQQ'#Jb'#JbO&5PQUO'#FZO&5[QUO'#LVO&5dQUO,5;tO&5iQUO1G.rOOQQ1G.r1G.rOOQR1G/|1G/|O&7[Q!dO'#JQO&7aQbO,59xO&9rQ!eO'#D`O&9yQ!dO'#JSO&:OQbO,5APO&:OQbO,5APOOQR1G/c1G/cO&:ZQbO1G/cO&:`Q&lO'#GeO&;^QbO,59dOOQR1G7b1G7bO#@jQUO1G1VO&;iQUO1G1^OBXQUO1G1VO&=zQUO'#CzO#+VQbO,59dO&AmQUO1G6zOOQR-E<|-E<|O&CPQUO1G0dO#6fQUO1G0dOOQQ-E=V-E=VO#7SQUO1G0dOOQQ1G0l1G0lO&CtQUO,59jOOQQ1G3l1G3lO&D[QUO,59jO&DrQUO,59jO!MmQVO1G4gO!(}QVO'#JZO&E^QUO,5AjOOQQ1G0o1G0oO!(}QVO1G0oO!6qQUO'#JpO&EfQUO,5BOOOQQ1G3p1G3pOOQR1G1V1G1VO&IcQVO'#FOO!MmQVO,5;sOOQQ,5;s,5;sOBXQUO'#JdO&K_QUO,5ApO&KgQVO'#E[OOQR1G1^1G1^O&NUQUO'#LdOOQR1G1n1G1nOOQR-E=h-E=hOOQR1G7e1G7eO#DvQUO1G7eOGYQUO1G7eO#DvQUO1G7gOOQR1G7g1G7gO&N^QUO'#G}O&NfQUO'#L`OOQQ,5=h,5=hO&NtQUO,5=jO&NyQUO,5=kOOQR1G7h1G7hO#EtQVO1G7hO' OQUO1G7hO'!UQVO,5=kOOQR1G1U1G1UO$/UQUO'#E]O'!zQUO'#E]OOQQ'#LQ'#LQO'#eQUO'#LPO'#pQUO,5;UO'#xQUO'#ElO'$]QUO'#ElO'$pQUO'#EtOOQQ'#J]'#J]O'$uQUO,5;cO'%lQUO,5;cO'&gQUO,5;dO''mQVO,5;dOOQQ,5;d,5;dO''wQVO,5;dO''mQVO,5;dO'(OQUO,5;bO'({QUO,5;eO')WQUO'#KwO')`QUO,5:vO')eQUO,5;fOOQQ1G0n1G0nOOQQ'#J^'#J^O'(OQUO,5;bO!4{QUO'#E}OOQQ,5;b,5;bO'*`QUO'#E`O',YQUO'#E{OHuQUO1G0nO',_QUO'#EbOOQQ'#JY'#JYO'-wQUO'#KyOOQQ'#Ky'#KyO'.qQUO1G0eO'/iQUO1G3kO'0oQVO1G3kOOQQ1G3k1G3kO'0yQVO1G3kO'1QQUO'#LgO'2^QUO'#K_O'2lQUO'#K^O'2wQUO,59hO'3PQUO1G/aO'3UQUO'#FPOOQR1G1]1G1]OOQR1G2g1G2gO$?]QUO1G2gO'3`QUO1G2gO'3kQUO1G0ZOOQR'#Ja'#JaO'3pQVO1G1XO'9iQUO'#FTO'9nQUO1G1VO!6qQUO'#JeO'9|QUO,5;|O$0lQUO,5;|OOQQ'#Fc'#FcOOQQ,5;|,5;|O':[QUO1G1fOOQR1G1f1G1fO':dQUO,5<XO$/UQUO'#FWOBXQUO'#FWO':kQUO,5<XO!(}QVO,5<XO':sQUO,5<XO':xQVO1G1qO!0wQVO1G1qOOQR1G1v1G1vO'@hQUO1G1xOOQR1G1{1G1{O'@mQUO1G1|OBXQUO1G2]O'AvQVO1G1|O'D[QUO1G1|O'DaQUO'#GWO8}QUO1G2]OOQR1G2O1G2OOOQR1G2U1G2UOOQR1G2W1G2WOOQR1G2Y1G2YO$?]QUO'#JiO'DfQUO,5AxO'DnQUO1G2^O!4{QUO1G2^OOQR1G2v1G2vO'DvQUO1G2vO$?eQUO1G2`OOQQ'#Cv'#CvO'D{QUO'#G[O'EvQUO'#G[O'E{QUO'#LYO'FZQUO'#G_OOQQ'#LZ'#LZO'FiQUO1G2`O'FnQVO1G1kO'IPQVO'#GUOBXQUO'#FWOOQR'#Jf'#JfO'FnQVO1G1kO'IZQUO'#FvOOQR1G2f1G2fO'I`QUO1G2gO'IeQUO'#JhO'3`QUO1G2gO!(}QVO1G2tO'ImQUO1G2xO'JvQUO1G3QO'K|QUO1G3XOOQQ1G3o1G3oO'LbQUO1G3oOOQR1G3Z1G3ZO'LgQUO'#KaO'3UQUO'#L[OGnQUO'#L_OOQR'#Gy'#GyO#DvQUO'#LaOOQR'#HQ'#HQO'LqQUO'#GvO'$pQUO'#GuOOQR1G2{1G2{O'MnQUO1G2{O'NeQUO1G3ZO'NpQUO1G3_O'NuQUO1G3_OOQR1G3_1G3_O'N}QUO'#H]OOQR'#H]'#H]O(!WQUO'#H]O!(}QVO'#H`O!(}QVO'#H_OOQR'#Lc'#LcO(!]QUO'#LcOOQR'#Jm'#JmO(!bQVO,5=vOOQQ,5=v,5=vO(!iQUO'#H^O(!qQUO'#HZOOQQ1G3a1G3aO(!{QUO,5@|OOQQ,5@|,5@|O%)nQUO,5@|O%)sQUO,5@|O%$mQUO,5:eO(&jQUO'#KrO(&xQUO'#KrOOQQ,5:e,5:eOOQQ'#JT'#JTO('TQUO'#D}O('_QUO'#KxOGnQUO'#L_O((ZQUO'#D}OOQQ'#Hp'#HpOOQQ'#Hr'#HrOOQQ'#Hs'#HsOOQQ'#Ks'#KsOOQQ'#JV'#JVO((eQUO,5:hOOQQ,5:h,5:hO()bQUO'#L_O()oQUO'#HtO(*VQUO,5@|O(*^QUO'#H{O(*iQUO'#LfO(*qQUO,5>fO(*vQUO'#LeOOQQ1G3}1G3}O(.mQUO1G3}O(.tQUO1G3}O(.{QUO1G4TO(0RQUO1G4TO(0WQUO,5BUO!6qQUO1G4hO!(}QVO'#IiOOQQ1G4m1G4mO(0]QUO1G4mO(2`QVO1G4pPOOO-E<z-E<zPOOO1G.g1G.gPOOO1G.h1G.hP!Am{,UO1G.hP(4`QUO'#LmP(4k{7[O1G.hPO{O-E=u-E=uPOOO,5BV,5BVP(4y{,UO,5BVPOOO1G5Q1G5QO!(}QVO7+$]O(5OQUO'#CzOOQQ,59_,59_O(5ZQbO,59dO(5fQbO,59_OOQQ,59^,59^OOQQ7+)w7+)wO!MmQVO'#JvO(5qQUO,5@qOOQQ1G.p1G.pOOQQ1G2k1G2kO(5yQUO1G2kO(6OQUO7+(sOOQQ7+*X7+*XO(8dQUO7+*XO(8kQUO7+*XO(2`QVO7+*[O#NsQUO7+(sO(8xQVO'#JcO(9]QUO,5AqO(9eQUO,5;vOOQQ'#Cp'#CpOOQQ,5;w,5;wO!(}QVO'#F[OOQQ-E=`-E=`O!MmQVO,5;uOOQQ1G1`1G1`OOQQ,5?l,5?lOOQQ-E=O-E=OOOQR'#Dg'#DgOOQR'#Di'#DiOOQR'#Dl'#DlO(:nQ!eO'#KfO(:uQMkO'#KfO(:|Q!eO'#KfOOQR'#Kf'#KfOOQR'#JR'#JRO(;TQ!eO,59zOOQQ,59z,59zO(;[QbO,5?nOOQQ-E=Q-E=QO(;jQbO1G6kOOQR7+$}7+$}OOQR7+&q7+&qOOQR7+&x7+&xO'9nQUO7+&qO(;uQUO7+&OO#6fQUO7+&OO(<jQUO1G/UO(=QQUO1G/UO(=lQUO7+*ROOQQ7+*V7+*VO(?_QUO,5?uOOQQ-E=X-E=XO(@hQUO7+&ZOOQQ,5@[,5@[OOQQ-E=n-E=nO(@mQUO'#LVO@[QVO'#EiO(AyQUO1G1_OOQQ1G1_1G1_O(CSQUO,5@OOOQQ,5@O,5@OOOQQ-E=b-E=bO(ChQUO'#KwOOQR7+-P7+-PO#DvQUO7+-POOQR7+-R7+-RO(CuQUO,5=iO#ERQUO'#JlO(DWQUO,5AzOOQR1G3U1G3UOOQR1G3V1G3VO(DfQUO7+-SOOQR7+-S7+-SO(F^QUO,5:wO(G{QUO'#EwO!(}QVO,5;VO(HnQUO,5:wO(HxQUO'#EpO(IZQUO'#EzOOQQ,5;Z,5;ZO#KkQVO'#ExO(IqQUO,5:wO(IxQUO'#EyO#GuQUO'#J[O(KbQUO,5AkOOQQ1G0p1G0pO(KmQUO,5;WO!<_QUO,5;^O(LWQUO,5;_O(LfQUO,5;WO(NxQUO,5;`OOQQ-E=Z-E=ZO) QQUO1G0}OOQQ1G1O1G1OO) {QUO1G1OO)#RQVO1G1OO)#YQVO1G1OO)#dQUO1G0|OOQQ1G0|1G0|OOQQ1G1P1G1PO)$aQUO'#JqO)$kQUO,5AcOOQQ1G0b1G0bOOQQ-E=[-E=[O)$sQUO,5;iO!<_QUO,5;iO)%pQVO,5:zO)%wQUO,5;gO$ {QUO7+&YOOQQ7+&Y7+&YO!(}QVO'#EfO)&OQUO,5:|OOQQ'#Kz'#KzOOQQ-E=W-E=WOOQQ,5Ae,5AeOOQQ'#Jn'#JnO))sQUO7+&PPOQQ7+&P7+&POOQQ7+)V7+)VO)*kQUO7+)VO)+qQVO7+)VOOQQ,5>m,5>mO$)hQVO'#JuO)+xQUO,5@xOOQQ1G/S1G/SOOQQ7+${7+${O),TQUO7+(RO),YQUO7+(ROOQR7+(R7+(RO$?]QUO7+(ROOQQ7+%u7+%uOOQR-E=_-E=_O!0YQUO,5;oOOQQ,5@P,5@POOQQ-E=c-E=cO$0lQUO1G1hOOQQ1G1h1G1hOOQR7+'Q7+'QOOQR1G1s1G1sOBXQUO,5;rO),vQUO,5<YO),}QUO1G1sO).WQUO1G1sO!0wQVO7+']O).]QVO7+']O)3{QUO7+'dO)4QQVO7+'hO)6fQUO7+'wO)6pQUO7+'hO)7vQVO7+'hOKnQUO7+'wO$?OQUO,5<rOOQQ,5@T,5@TOOQQ-E=g-E=gO!4{QUO7+'xO)7}QUO7+'xOOQR7+(b7+(bO)8SQUO7+'zO)8XQUO,5<vO'D{QUO,5<vO)9PQUO,5<vO'D{QUO,5<vOOQQ,5<w,5<wO)9bQVO,5<xO'FZQUO'#JgO)9lQUO,5AtO)9tQUO,5<yOOQR7+'z7+'zO):PQVO7+'VO)6iQUO'#LUOOQR-E=d-E=dO)<bQVO,5<bOOQQ,5@S,5@SO!6qQUO,5@SOOQQ-E=f-E=fO)>yQUO7+(`O)@PQUO7+(dO)@UQVO7+(dOOQQ7+(l7+(lOOQQ7+)Z7+)ZO)@^QUO'#KqO)@hQUO'#KqOOQR,5=b,5=bO)@uQUO,5=bO!;eQUO,5=bO!;eQUO,5=bO!;eQUO,5=bOOQR7+(g7+(gOOQR7+(u7+(uOOQR7+(y7+(yOOQR,5=w,5=wO)@zQUO,5=zO)BQQUO,5=yOOQR,5A},5A}OOQR-E=k-E=kOOQQ1G3b1G3bO)CWQUO,5=xO)C]QVO'#EfOOQQ1G6h1G6hO%)nQUO1G6hO%)sQUO1G6hOOQQ1G0P1G0POOQQ-E=R-E=RO)EtQUO,5A^O(&jQUO'#JUO)FPQUO,5A^O)FPQUO,5A^O)FXQUO,5:iO8}QUO,5:iOOQQ,5>],5>]O)FcQUO,5AyO)FjQUO'#EVO)GtQUO'#EVO)H_QUO,5:iO)HiQUO'#HlO)HiQUO'#HmOOQQ'#Kv'#KvO)IWQUO'#KvO!(}QVO'#HnOOQQ,5:i,5:iO)IxQUO,5:iO!MmQVO,5:iOOQQ-E=T-E=TOOQQ1G0S1G0SOOQQ,5>`,5>`O)I}QUO1G6hO!(}QVO,5>gO)MlQUO'#JtO)MwQUO,5BQOOQQ1G4Q1G4QO)NPQUO,5BPOOQQ,5BP,5BPOOQQ7+)i7+)iO*#nQUO7+)iOOQQ7+)o7+)oO*(mQVO1G7pO**oQUO7+*SO**tQUO,5?TO*+zQUO7+*[POOO7+$S7+$SP*-mQUO'#LnP*-uQUO,5BXP!Am{,UO7+$SPOOO1G7q1G7qO*-zQUO<<GwOOQQ1G.y1G.yOOQQ'#IT'#ITO*/mQUO,5@bOOQQ,5@b,5@bOOQQ-E=t-E=tOOQQ7+(V7+(VOOQQ<<Ms<<MsO*0vQUO<<MsO*2yQUO<<MvO*4lQUO<<L_O*5QQUO,5?}OOQQ,5?},5?}OOQQ-E=a-E=aOOQQ1G1b1G1bO*6ZQUO,5;vO*7aQUO1G1aOOQQ1G1a1G1aOOQR,5AQ,5AQO*8jQ!eO,5AQO*8qQMkO,5AQO*8xQ!eO,5AQOOQR-E=P-E=POOQQ1G/f1G/fO*9PQ!eO'#DwOOQQ1G5Y1G5YOOQR<<J]<<J]O*9WQUO<<IjO*9{QUO7+$pOOQQ<<Iu<<IuO(8xQVO,5;ROOQR<=!k<=!kOOQQ1G3T1G3TOOQQ,5@W,5@WOOQQ-E=j-E=jOOQR<=!n<=!nO*:xQUO1G0cO*;PQUO'#EzO*;aQUO1G0cO*;hQUO'#JOO*=OQUO1G0qO!(}QVO1G0qOOQQ,5;[,5;[OOQQ,5;],5;]OOQQ,5?v,5?vOOQQ-E=Y-E=YO!<_QUO1G0xO*>_QUO1G0xOOQQ1G0y1G0yO*>pQUO'#ElOOQQ1G0z1G0zOOQQ7+&j7+&jO*?UQUO7+&jO*@[QVO7+&jOOQQ7+&h7+&hOOQQ,5@],5@]OOQQ-E=o-E=oO*AWQUO1G1TO*AbQUO1G1TO*A{QUO1G0fOOQQ1G0f1G0fO*CRQUO'#LSO*CZQUO1G1ROOQQ<<It<<ItOOQQ'#Hb'#HbO',_QUO,5={OOQQ'#Hd'#HdO',_QUO,5=}OOQQ-E=l-E=lPOQQ<<Ik<<IkPOQQ-E=m-E=mOOQQ<<Lq<<LqO*C`QUO'#LiO*DlQUO'#LhOOQQ,5@a,5@aOOQQ-E=s-E=sOOQR<<Km<<KmO$?]QUO<<KmO*DzQUO<<KmOOQR1G1Z1G1ZOOQQ7+'S7+'SO!MmQVO1G1tO*EPQUO1G1tOOQR7+'_7+'_OOQR<<Jw<<JwO!0wQVO<<JwOOQR<<KO<<KOO*E[QUO<<KSO*FbQVO<<KSOKnQUO<<KcO!MmQVO<<KcO*FiQUO<<KSO!0wQVO<<KSO*GrQUO<<KSO*GwQUO<<KcO*HSQUO<<KdOOQR<<Kd<<KdOOQR<<Kf<<KfO*HXQUO1G2bO)8XQUO1G2bO'D{QUO1G2bO*HjQUO1G2dO*IpQVO1G2dOOQQ1G2d1G2dO*IzQVO1G2dO*JRQUO,5@ROOQQ-E=e-E=eOOQQ1G2e1G2eO*JaQUO1G1|O*KjQVO1G1|O*KqQUO1G1|OOQQ1G5n1G5nOOQR<<Kz<<KzOOQR<<LO<<LOO*KvQVO<<LOO*LRQUO<<LOOOQR1G2|1G2|O*LWQUO1G2|O*L_QUO1G3eOOQR1G3d1G3dOOQQ7+,S7+,SO%)nQUO7+,SO*LjQUO1G6xO*LjQUO1G6xO(&jQUO,5?pO*LrQUO,5?pOOQQ-E=S-E=SO*L}QUO1G0TOOQQ1G0T1G0TO*MXQUO1G0TO!MmQVO1G0TO*M^QUO1G0TOOQQ1G3w1G3wO*MhQUO,5:qO)FjQUO,5:qO*NUQUO,5:qO)FjQUO,5:qO$$TQUO,5:uO*NsQVO,5>VO)HiQUO'#JrO*N}QUO1G0TO+ `QVO1G0TOOQQ1G3u1G3uO+ gQUO,5>WO+ rQUO,5>XO+!aQUO,5>YO+#gQUO1G0TO%)sQUO7+,SO+$mQUO1G4ROOQQ,5@`,5@`OOQQ-E=r-E=rOOQQ<<MT<<MTOOQQ<<Mn<<MnO+%vQUO1G4oP+'yQUO'#JxP+(RQUO,5BYPO{O1G7s1G7sPOOO<<Gn<<GnOOQQANC_ANC_OOQR1G6l1G6lO+(ZQ!eO,5:cOOQQ,5:c,5:cO+(bQUO1G0mO+)nQUO7+&]O+*}QUO7+&dO++`QUO,5;WOOQQ<<JU<<JUO++nQUO7+&oOOQQ7+&Q7+&QO!4{QUO'#J_O+,iQUO,5AnOOQQ7+&m7+&mOOQQ1G3g1G3gO+,qQUO1G3iOOQQ,5>n,5>nO+0fQUOANAXOOQRANAXANAXO+0kQUO7+'`OOQRAN@cAN@cO+1wQVOAN@nO+2OQUOAN@nO!0wQVOAN@nO+3XQUOAN@nO+3^QUOAN@}O+3iQUOAN@}O+4oQUOAN@}OOQRAN@nAN@nO!MmQVOAN@}OOQRANAOANAOO+4tQUO7+'|O)8XQUO7+'|OOQQ7+(O7+(OO+5VQUO7+(OO+6]QVO7+(OO+6dQVO7+'hO+6kQUOANAjOOQR7+(h7+(hOOQR7+)P7+)PO+6pQUO7+)PO+6uQUO7+)POOQQ<= n<= nO+6}QUO7+,dO+7VQUO1G5[OOQQ1G5[1G5[O+7bQUO7+%oOOQQ7+%o7+%oO+7sQUO7+%oO+ `QVO7+%oOOQQ7+)a7+)aO+7xQUO7+%oO+9OQUO7+%oO!MmQVO7+%oO+9YQUO1G0]O*MhQUO1G0]O)FjQUO1G0]OOQQ1G0a1G0aO+9wQUO1G3qO+:}QVO1G3qOOQQ1G3q1G3qO+;XQVO1G3qO+;`QUO,5@^OOQQ-E=p-E=pOOQQ1G3r1G3rO%)nQUO<= nOOQQ7+*Z7+*ZPOQQ,5@d,5@dPOQQ-E=v-E=vOOQQ1G/}1G/}OOQQ,5?y,5?yOOQQ-E=]-E=]OOQRG26sG26sO+;wQUOG26YO!0wQVOG26YO+=QQUOG26YOOQRG26YG26YO!MmQVOG26iO!0wQVOG26iO+=VQUOG26iO+>]QUOG26iO+>bQUO<<KhOOQQ<<Kj<<KjOOQRG27UG27UOOQR<<Lk<<LkO+>sQUO<<LkOOQQ7+*v7+*vOOQQ<<IZ<<IZO+>xQUO<<IZO!MmQVO<<IZO+>}QUO<<IZO+@TQUO<<IZO+ `QVO<<IZOOQQ<<L{<<L{O+@fQUO7+%wO*MhQUO7+%wOOQQ7+)]7+)]O+ATQUO7+)]O+BZQVO7+)]OOQQANEYANEYO!0wQVOLD+tOOQRLD+tLD+tO+BbQUOLD,TO+ChQUOLD,TOOQRLD,TLD,TO!0wQVOLD,TOOQRANBVANBVOOQQAN>uAN>uO+CmQUOAN>uO+DsQUOAN>uO!MmQVOAN>uO+DxQUO<<IcOOQQ<<Lw<<LwOOQR!$( `!$( `O!0wQVO!$( oOOQR!$( o!$( oOOQQG24aG24aO+EgQUOG24aO+FmQUOG24aOOQR!)9EZ!)9EZOOQQLD){LD){O+FrQUO'#CgO(gQUO'#CgO+JoQUO'#CzO+M`QUO'#CzO!FZQUO'#CzO+NXQUO'#CzO+NlQUO'#CzO,$_QUO'#CzO,$oQUO'#CzO,$}QUO'#CzO,%[QbO,59dO,%gQbO,59dO,%rQbO,59dO,%}QbO'#CxO,&`QbO'#CxO,&qQbO'#CxO,'SQUO'#CgO,)gQUO'#CgO,)tQUO'#CgO,,lQUO'#CgO,/oQUO'#CgO,0PQUO'#CgO,1uQUO'#CgO,4uQUO'#CgO,5SQUO'#CgO,5^QUO,5:xO#?yQUO,5:xO#?yQUO,5:xO#=iQUO'#LdO,5zQbO'#CxO,6VQbO'#CxO,6bQbO'#CxO,6mQbO'#CxO#7SQUO'#E^O,6xQUO'#E^O,8VQUO'#HgO,8wQbO'#CxO,9SQbO'#CxO,9_QUO'#CwO,9dQUO'#CwO,9iQUO'#CpO,9wQbO,59dO,:SQbO,59dO,:_QbO,59dO,:jQbO,59dO,:uQbO,59dO,;QQbO,59dO,;]QbO,59dO,5^QUO1G0dO,;hQUO1G0dO#?yQUO1G0dO,6xQUO1G0dO,=uQUO'#KaO,>VQUO'#CzO,>eQbO,59dO,5^QUO7+&OO,;hQUO7+&OO,>pQUO'#EwO,?cQUO'#EzO,@SQUO'#E^O,@XQUO'#GcO,@^QUO'#CwO,@cQUO'#CxO,@hQUO'#CxO,@mQUO'#GcO,@rQUO'#CwO,@wQUO'#KaO,AeQUO'#KaO,AoQUO'#CwO,AzQUO'#CwO,BVQUO'#CwO,;hQUO,5:xO,6xQUO,5:xO,6xQUO,5:xO,BbQUO'#KaO,BuQbO'#CxO,CQQUO'#CsO,CVQUO'#E^",
        stateData: ",C{~O(pOSSOSRPQVPQ'ePQ'gPQ'hPQ'iPQ'jPQ'kPQ'lPQ'mPQ(qPQ~O*cOS~OPmO]eOb!]Oe!POmTOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO!O!_O!TxO!VfO!X!XO!Y!WO!i!YO!opO!r!`O!s!aO!t!aO!u!bO!v!aO!x!cO!{!dO#V#QO#a#VO#b#TO#i#OO#p!xO#t!fO#v!eO$R!gO$T!hO$Y!vO$Z!wO$`!iO$e!jO$g!kO$h!lO$k!mO$m!nO$o!oO$q!pO$s!qO$u!rO$w!sO${!tO$}!uO%U!yO%_#ZO%`#[O%a#YO%c!zO%e#UO%g!{O%l#SO%o!|O%v!}O%|#PO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(xRO)WYO)ZaO)]|O)^{O)`iO)a!ZO)cXO)ocO)pdO~OR#cOV#^O'e#_O'g#`O'h#aO'i#aO'j#bO'k#bO'l#`O'm#`O(q#]O~OX#eO(u#gO(w#eO~O]ZX]jXejXmhXqZXqjXsjXtjXujXvjXwjXxjXyjXzjX!OjX!TjX!VZX!VjX!XZX!YZX![ZX!^ZX!_ZX!aZX!bZX!eZX!fZX!gZX!hZX!rjX!sjX!tjX!ujX!vjX!xjX!{jX%vjX&rjX&sjX(xjX({ZX(|$]X(}ZX)OZX)ZZX)ZjX)[ZX)]ZX)]jX)^ZX)^jX)_ZX)`ZX)aZX)qZX~O)`jX!UZX~P(gO]$PO!V#nO!X#}O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO(}#mO)O#mO)Z#oO)[#qO)]#pO)^#rO)_#jO)`#lO)a$OO~Oe$TO%Y$UO'[$VO'_$WO)P$QO~Om$XO~O!T$YO])TXe)TXs)TXt)TXu)TXv)TXw)TXx)TXy)TXz)TX!O)TX!V)TX!r)TX!s)TX!t)TX!u)TX!v)TX!x)TX!{)TX%v)TX&r)TX&s)TX(x)TX)Z)TX)])TX)^)TX)`)TX~Om$XO~P.^Om$XO!g$[O)q$[O~OX$]O)d$]O~O!R$^O)V)XP)a)XP~OPmO]$gOb!]Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO!O!_O!TxO!V$hO!X!XO!Y!WO!i!YO!r!aO!s!aO!t!aO!u!aO!v!aO!x!cO#V#QO#a#VO#b#TO#v!eO$Y!vO$Z!wO$`!iO$e!jO$g!kO$h!lO$k!mO$m!nO$o!oO$q!pO$s!qO$u!rO$w!sO%_#ZO%`#[O%a#YO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO)WYO)Z$mO)^$mO)`iO)a!ZO)cXO)ocO)pdO~Om$aO#t$nO(xRO~P0}O](_Xb'zXe(_Xm'zXm(_Xs'zXs(_Xt'zXt(_Xu'zXu(_Xv'zXv(_Xw'zXw(_Xx'zXx(_Xy'zXy(_Xz'zXz(_X|'zX!O'zX!V(_X!o(_X!r'zX!r(_X!s'zX!s(_X!t'zX!t(_X!u'zX!u(_X!v'zX!v(_X!x'zX!x(_X!{(_X#a'zX#b'zX%e'zX%l'zX%o(_X%v(_X&m'zX&r'zX&s'zX(x'zX(x(_X)Z(_X)](_X)^(_X~Ob!TOm$qOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO!O!_O!r!aO!s!aO!t!aO!u!aO!v!aO!x!cO#a#VO#b#TO%e#UO%l#SO&m!RO&r#WO&s!TO(x$pO~Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!O!_O!r!aO!s!aO!t!aO!u!aO!v!aO!x!cO&r#WO&s$yO])hXe)hXm)hX!V)hX!{)hX%v)hX(x)hX)Z)hX)])hX)^)hX~O)`$xO~P:qOPmO]eOe!POs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!VfO!X!XO!Y!WO!i!YO!{!dO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO)ZaO)]|O)^{O)a!ZO)cXO)ocO)pdO~Ob%SOm;UO!|%TO(x$zO~P<oO)Z%UO~Ob!]Om$aO|#RO#a#VO#b#TO%e#UO%l#SO&m!RO&r#WO&s!TO(x;XO~P<oOPmO]$gOb%SOm;UO!V$hO!W%aO!X!XO!Y!WO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)Z$mO)^%_O)a!ZO)cXO)ocO)pdO)q%^O~O]%jOe!POm%dO!V%mO!{!dO%v$oO(x;YO)Z%fO)]%kO)^%kO~O(|%oO~O)`#lO~O(x%pO](zX!V(zX!X(zX!Y(zX![(zX!^(zX!_(zX!a(zX!b(zX!e(zX!f(zX!h(zX({(zX(}(zX)O(zX)Z(zX)[(zX)](zX)^(zX)_(zX)`(zX)a(zX!g(zX)q(zX[(zX!W(zX(|(zX!U(zXQ(zX!d(zX~OP%qO(vQO~PCTO]%jOe!POs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!V%mO!r!aO!s!aO!t!aO!u!aO!v!aO!x!cO!{!dO%o!|O%v!}O)Z;jO)]|O)^|O~Om%tO!o%yO(x$zO~PEbO!TxO#v!eO(|%{O)q&OO])lX!V)lX~O]%jOe!POm%tO!V%mO!{!dO%v!}O(x$zO)Z;jO)]|O)^|O~O!TxO#v!eO)`&RO)q&SO~O!U&VO~P!QO]&[O!TxO!V&YO)Z&XO)]&]O)^&]O~Oq&WO~PHuO]&eO!V&dO~OPmO]eOe!PO!VfO!X!XO!Y!WO!i!YO!{!dO#V#QO%_#ZO%`#[O%a#YO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO)ZaO)]|O)^{O)a!ZO)cXO)ocO)pdO~Ob%SOm;UO%v$oO(x$zO~PIjO]%jOe!POm;fO!V%mO!{!dO%v$oO(x$zO)Z;jO)]|O)^|O~Oq&hO](zX])lX!V(zX!V)lX!X(zX!Y(zX![(zX!^(zX!_(zX!a(zX!b(zX!e(zX!f(zX!h(zX({(zX(}(zX)O(zX)Z(zX)[(zX)](zX)^(zX)_(zX)`(zX)a(zX[(zX[)lX!U(zX~O!g$[O)q$[O~PL`O!g(zX)q(zX~PL`O](zX!V(zX!X(zX!Y(zX![(zX!^(zX!_(zX!a(zX!b(zX!e(zX!f(zX!h(zX({(zX(}(zX)O(zX)Z(zX)[(zX)](zX)^(zX)_(zX)`(zX)a(zX!g(zX)q(zX[(zX!U(zX~O])lX!V)lX[)lX~PNnOb&jO&m!RO]&lXe&lXm&lXs&lXt&lXu&lXv&lXw&lXx&lXy&lXz&lX!O&lX!V&lX!r&lX!s&lX!t&lX!u&lX!v&lX!x&lX!{&lX%v&lX&r&lX&s&lX(x&lX)Z&lX)]&lX)^&lX)`&lX[&lX!T&lX!X&lX!Y&lX![&lX!^&lX!_&lX!a&lX!b&lX!e&lX!f&lX!h&lX({&lX(}&lX)O&lX)[&lX)_&lX)a&lX!g&lX)q&lX!W&lXQ&lX!d&lX(|&lX!U&lX#v&lX~Oq&hOm)TX[)TXQ)TX!d)TX!h)TX)a)TX)q)TX~P.^O!g$[O)q$[O](zX!V(zX!X(zX!Y(zX![(zX!^(zX!_(zX!a(zX!b(zX!e(zX!f(zX!h(zX({(zX(}(zX)O(zX)Z(zX)[(zX)](zX)^(zX)_(zX)`(zX)a(zX[(zX!W(zX(|(zX!U(zXQ(zX!d(zX~OPmO]$gOb%SOm;UO!V$hO!X!XO!Y!WO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)Z$mO)^$mO)a!ZO)cXO)ocO)pdO~O])TXe)TXm)TXs)TXt)TXu)TXv)TXw)TXx)TXy)TXz)TX!O)TX!V)TX!r)TX!s)TX!t)TX!u)TX!v)TX!x)TX!{)TX%v)TX&r)TX&s)TX(x)TX)Z)TX)])TX)^)TX)`)TX[)TXQ)TX!d)TX!h)TX)a)TX)q)TX~O]$PO~P!*tO]&nO~O])iXb)iXe)iXm)iXs)iXt)iXu)iXv)iXw)iXx)iXy)iXz)iX|)iX!O)iX!V)iX!o)iX!r)iX!s)iX!t)iX!u)iX!v)iX!x)iX!{)iX#a)iX#b)iX%e)iX%l)iX%o)iX%v)iX&m)iX&r)iX&s)iX(x)iX)Z)iX)])iX)^)iX~O(vQO~P!-^O%U&pO~P!-^O]&qO~O]$PO~O!TxO~O$W&yO(x%pO(|&xO~O]&zOx&|O~O]&zO~OPmO]$gOb%SOm;UO!TxO!V$hO!X!XO!Y!WO!i!YO#V#QO#p!xO#v!eO$Y!vO$Z!wO$`!iO$e!jO$g!kO$h!lO$k!mO$m!nO$o!oO$q!pO$s!qO$u!rO$w!sO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x:wO)WYO)Z$mO)^$mO)`iO)a!ZO)cXO)ocO)pdO~O]'RO~O!T$YO)`'TO~P!(}O)`'VO~O)`'WO~O(x'XO~O)`'[O~P!(}Om;hO%U'aO%e'aO(x;ZO~Ob!TOm$qOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO#a#VO#b#TO%e#UO%l#SO&m!RO&r#WO&s!TO(x$pO~O(|'eO~O)`'gO~P!(}O!TxO(x%pO)q'iO~O(x%pO~O]'lO~O]'mOe%nXm%nX!V%nX!{%nX%v%nX(x%nX)Z%nX)]%nX)^%nX~O]'qO!V'rO!X'oO!g'oO%Z'oO%['oO%]'oO%^'oO%_'sO%`'sO%a'oO)O'pO)q'oO*P'tO~P8}O]%jOb!TOe!POs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO!O!_O!V%mO!r!aO!s!aO!t!aO!u!aO!v!aO!x!cO!{!dO#a#VO#b#TO%e#UO%l#SO&m!RO&r#WO&s!TO)Z;jO)]|O)^|O~Om;iOq&WO%v$oO(x;[O~P!8mO(x%pO(|'yO)`'zO~O]&eO!T'|O~Om$qO!O!_O!T(TO!l(YO(x$pO(|(SO)WYO~Om$qO|(aO!T(^O#b(aO(x$pO~Ob!TOm$qO|#RO#a#VO#b#TO%e#UO%l#SO&m!RO&r#WO&s!TO(x$pO~O](cO~OPmOb%SOm;UO!V$hO!X!XO!Y!WO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)Z$mO)^$mO)cXO)ocO)pdO~O](eO)a(fO~P!=XO]$PO~P!<_OPmO]$gOb%SOm;UO!V(lO!X!XO!Y!WO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)Z$mO)^$mO)a!ZO)cXO)ocO)pdO~O(r(mO(s(mO(t(oO~OY(pO(vQO(x%pO~O'f(pO~OS(vO(q#]O*`(uO~O]$PO(p(yO~Q'nXX#eO(u({O(w#eO~Oe)VOm)QO&r#WO(x)PO~O!Y'Sa!['Sa!^'Sa!_'Sa!a'Sa!b'Sa!e'Sa!f'Sa!h'Sa({'Sa)Z'Sa)['Sa)]'Sa)^'Sa)_'Sa)`'Sa)a'Sa!g'Sa)q'Sa['Sa!W'Sa(|'Sa!U'SaQ'Sa!d'Sa~OPmOb%SOm;UO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)cXO)ocO)pdO]'Sa!V'Sa!X'Sa(}'Sa)O'Sa~P!BmO!T$YO[(yP~P!(}O]oX]%WXeoXmnXqoXq%WXsoXtoXuoXvoXwoXxoXyoXzoX!OoX!ToX!VoX!V%WX!X%WX!Y%WX![%WX!^%WX!_%WX!a%WX!b%WX!e%WX!f%WX!gnX!h%WX!roX!soX!toX!uoX!voX!xoX!{oX%voX&roX&soX(xoX({%WX(}%WX)O%WX)ZoX)Z%WX)[%WX)]oX)]%WX)^oX)^%WX)_%WX)`%WX)a%WX)qnX[%WX~O)`oX[oX!U%WX~P!FZO])iO!V)jO!X)gO!g)gO%Z)gO%[)gO%])gO%^)gO%_)kO%`)kO%a)gO)O)hO)q)gO*P)lO~P8}OPmO]$gOb%SOm;UO!X!XO!Y!WO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)Z$mO)^$mO)a!ZO)cXO)ocO)pdO~O!V)qO~P!KVOe)tO%Y)uO)P$QO~O!T$YO!V)wO(})xO!U)yP~P!KVO!T$YO~P!(}O)b*PO~Om*QO]!QX!h!QX)V!QX)a!QX~O]*SO!h*TO)V)XX)a)XX~O)V*WO)a*XO~Oe$TO%Y*YO'[$VO'_$WO)P$QO~Om*ZO~Om*ZO[)TX~P.^Om*ZO!g$[O)q$[O~O)`*[O~P:qOPmO]$gOb!]Om$aOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO!V$hO!X!XO!Y!WO!i!YO#V#QO#a#VO#b#TO%_#ZO%`#[O%a#YO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x;XO)Z$mO)^$mO)a!ZO)cXO)ocO)pdO~Oq&hO~P!&}Oq&hO!W(zX(|(zXQ(zX!d(zX~PNnO]'qO!V'rO!X'oO!g'oO%Z'oO%['oO%]'oO%^'oO%_'sO%`'sO%a'oO)O'pO)q'oO*P'tO~O]jXejXmhXqjXsjXtjXujXvjXwjXxjXyjXzjX!OjX!VjX!rjX!sjX!tjX!ujX!vjX!xjX!{jX%vjX&rjX&sjX(xjX)ZjX)]jX)^jX!TjX!hjX)ajX)qjX[jX~O!ljX(|jX)`jX!XjX!YjX![jX!^jX!_jX!ajX!bjX!ejX!fjX({jX(}jX)OjX)[jX)_jX!gjX!WjXQjX!djX!UjX#vjX#TjX#VjX#pjXbjX|jX!ojX#ajX#bjX#ijX#tjX${jX%cjX%ejX%kjX%ljX%ojX&mjX)WjX~P#&XO)P*`O~Om*aO~O])TXe)TXs)TXt)TXu)TXv)TXw)TXx)TXy)TXz)TX!O)TX!V)TX!r)TX!s)TX!t)TX!u)TX!v)TX!x)TX!{)TX%v)TX&r)TX&s)TX(x)TX)Z)TX)])TX)^)TX)`)TX!T)TX!X)TX!Y)TX![)TX!^)TX!_)TX!a)TX!b)TX!e)TX!f)TX!h)TX({)TX(})TX)O)TX)[)TX)_)TX)a)TX!g)TX)q)TX[)TX!W)TXQ)TX!d)TX(|)TX!U)TX#v)TX~Om*aO~P#+aOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!O!_O!r!aO!s!aO!t!aO!u!aO!v!aO!x!cO])hae)ham)ha!V)ha!{)ha%v)ha(x)ha)Z)ha)])ha)^)haQ)ha!d)ha!h)ha)a)ha)q)ha[)ha!T)ha(|)ha)`)ha~O&r#WO&s$yO~P#/POq&hOm)TX~P#+aO&r)ha~P#/PO]ZXmhXqZXqjX!TjX!VZX!XZX!YZX![ZX!^ZX!_ZX!aZX!bZX!eZX!fZX!gZX!hZX({ZX(}ZX)OZX)ZZX)[ZX)]ZX)^ZX)_ZX)`ZX)aZX)qZX[ZX~O!WZX(|ZX!UZXQZX!dZX~P#1xO]$PO!V#nO!X#}O(}#mO)O#mO~O!Y&xa![&xa!^&xa!_&xa!a&xa!b&xa!e&xa!f&xa!g&xa!h&xa({&xa)Z&xa)[&xa)]&xa)^&xa)_&xa)`&xa)a&xa)q&xa[&xa!W&xa(|&xa!U&xaQ&xa!d&xa~P#4YOm;rO!T$YO~Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O~PKnOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!|%TO~PKnO]&eO!V&dO[#Qa!T#Qa!h#Qa#v#Qa)`#Qa)q#QaQ#Qa!d#Qa(|#Qa~Oq&hO!T$YO~O[*hO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO[*hO~O[*jO]&eO!V&dO~O]&[Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!V&YO&r#WO&s$yO)Z&XO)]&]O)^&]O~O[rXQrX!drX!hrX)arX)`rX~P#:ZO[*mO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h*nO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!W)rX~P#4YO!W*pO!h*qO~O!W*pO!h*qO~P!(}O!W*pO~Oq&hO!g$[O!h*rO)q$[O](zX!V(zX!W(zX!W*WX!X(zX!Y(zX![(zX!^(zX!_(zX!a(zX!b(zX!e(zX!f(zX({(zX(}(zX)O(zX)Z(zX)[(zX)](zX)^(zX)_(zX)a(zX~O!h(zX~P#=iO!W*tO~Oe$TO%Y*YO)P:|O~Om;uO~Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!|%TO~PBXO]*{O!T*vO!V&dO!h*yO#v!eO)q*wO)`)xX~O!h*yO)`)xX~O)`*|O~Oq&hO])lX!T)lX!V)lX!h)lX#v)lX)`)lX)q)lX[)lXQ)lX!d)lX(|)lX~Oq&hO~OP%qO(vQO]%ha!V%ha!X%ha!Y%ha![%ha!^%ha!_%ha!a%ha!b%ha!e%ha!f%ha!h%ha(x%ha({%ha(}%ha)O%ha)Z%ha)[%ha)]%ha)^%ha)_%ha)`%ha)a%ha!g%ha)q%ha[%ha!W%ha(|%ha!U%haQ%ha!d%ha~Oe$TO%Y$UO)P:yO~Om;RO~O!TxO#v!eO)q&OO~Om<fO&r#WO(x;qO~O$Z+YO%`+ZO~O!TxO#v!eO)`+[O)q+]O~OPmO]$gOb%SOm;UO!V$hO!X!XO!Y!WO!i!YO#V#QO$Z+YO%_#ZO%`+_O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)Z$mO)^$mO)a!ZO)cXO)ocO)pdO~O!U+`O~P!QOb!TOm$qOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO!O!_O!r!aO!s!aO!t!aO!u!aO!v!aO!x!cO#a+fO#b+gO#i+hO%e#UO%l#SO&m!RO&r#WO&s!TO(x$pO)WYO~OQ)sP!d)sP~P#GuO]&[Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!V&YO)Z&XO)]&]O)^&]O~O[#kX!T#kX#v#kX)`#kX)q#kXQ#kX!d#kX!h#kX)a#kX!x#kX(|#kX~P#IyOPmO]$gOb%SOm;UOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!V$hO!W+nO!X!XO!Y!WO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)Z+oO)^$mO)a!ZO)cXO)ocO)pdO~O]&eO!V+pO~O]&[O!V&YO)WYO)Z&XO)]&]O)^&]O)a+sO[)kP~P8}O]&[O!V&YO)Z&XO)]&]O)^&]O~O[#nX!T#nX#v#nX)`#nX)q#nXQ#nX!d#nX!h#nX)a#nX!x#nX(|#nX~P#NsO!TxO])uX!V)uX~Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O#T+{O#p+|O)O+yO)]+wO)^+wO~O]#jX!T#jX!V#jX[#jX#v#jX)`#jX)q#jXQ#jX!d#jX!h#jX)a#jX!x#jX(|#jX~P$!WO#V,OO~Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!l,PO#T+{O#V,OO#p+|O)O+yO)],PO)^,PO])mP!T)mP!V)mP#v)mP(|)mP)q)mP[)mP!h)mP)`)mP~O!x)mPQ)mP!d)mP~P$$TOPmO]$gOb%SOm;UOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!V$hO!X!XO!Y!WO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)^$mO)a!ZO)cXO)ocO)pdO~O!W,VO)Z,WO~P$&OO)WYO)a+sO[)kP~P8}O]&eO!V&dO[&Za!T&Za!h&Za#v&Za)`&Za)q&ZaQ&Za!d&Za(|&Za~OPmO]$gOb!]Om;WOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO!V$hO!X!XO!Y!WO!i!YO#V#QO#a#VO#b#TO%_#ZO%`#[O%a#YO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x;]O)Z$mO)^$mO)a!ZO)cXO)ocO)pdO~OQ)QP!d)QP~P$)hO]$PO!V#nO(}#mO)O#mO!X'Pa!Y'Pa!['Pa!^'Pa!_'Pa!a'Pa!b'Pa!e'Pa!f'Pa!h'Pa({'Pa)Z'Pa)['Pa)]'Pa)^'Pa)_'Pa)`'Pa)a'Pa!g'Pa)q'Pa['Pa!W'Pa(|'Pa!U'PaQ'Pa!d'Pa~O]$PO!V#nO!X#}O(}#mO)O#mO~P!BmO!TxO#t!fO)WYO~P8}O!TxO(x%pO)q,aO~O#x,fO~OQ)hX!d)hX!h)hX)a)hX)q)hX[)hX!T)hX(|)hX)`)hX~P:qO(|,jO(},hO)W$UX)`$UX~O(x,kO~O)WYO)`,nO~OPmO]$gOb!]Om;VOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO!O!_O!V$hO!X!XO!Y!WO!i!YO!r!aO!s!aO!t!aO!u!aO!v!aO!x!cO#V#QO#a#VO#b#TO%_#ZO%`#[O%a#YO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO)WYO)Z$mO)^$mO)`iO)a!ZO)cXO)ocO)pdO~O(x;^O~P$0yOPmO]$gOb%SOm;UO!TxO!V$hO!X!XO!Y!WO!i!YO#V#QO#v!eO$Y!vO$Z!wO$`!iO$e!jO$g!kO$h!lO$k!mO$m!nO$o!oO$q!pO$s!qO$u!rO$w!sO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x:wO)WYO)Z$mO)^$mO)`iO)a!ZO)cXO)ocO)pdO~O$h,xO~OPmO]$gOb!]Om;VOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO!O!_O!V$hO!X!XO!Y!WO!i!YO!r!aO!s!aO!t!aO!u!aO!v!aO!x!cO#V#QO#a#VO#b#TO$}!uO%_#ZO%`#[O%a#YO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO)WYO)Z$mO)^$mO)a!ZO)cXO)ocO)pdO~O${-OO(x;XO)`,|O~P$7dO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`-QO)a$OO~P#4YO)`-QO~O)`-RO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`-SO)a$OO~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`-TO)a$OO~P#4YO!h-UO)`*QX~Oq&hO)WYO)q-XO~O)`-YO~Om;hO(x;ZO~O]-aO!{!dO&r#WO&s$yO(x-]O)Z-^O~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO(|-dO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!TxO$`!iO$e!jO$g!kO$h!lO$k-iO$m!nO$o!oO$q!pO$s!qO$u!rO$w!sO$}!uO(x:xOe$Xa!o$Xa!{$Xa#i$Xa#p$Xa#t$Xa#v$Xa$R$Xa$T$Xa$Y$Xa$Z$Xa${$Xa%U$Xa%c$Xa%g$Xa%o$Xa%|$Xa(m$Xa)]$Xa!U$Xa$c$Xa~P$0yO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`-jO)a$OO~P#4YOm-lO!TxO)q,aO~O)q-nO~O]&]a!X&]a!Y&]a![&]a!^&]a!_&]a!a&]a!b&]a!e&]a!f&]a!h&]a({&]a(}&]a)O&]a)[&]a)]&]a)^&]a)_&]a)`&]a)a&]a!g&]a)q&]a[&]a!W&]a!T&]a#v&]a(|&]a!U&]aQ&]a!d&]a~O)Z-rO!V&]a~P$DxO[-rO~O!W-rO~O!V-sO)Z&]a~P$DxO])TXe)TXs)TXt)TXu)TXv)TXw)TXx)TXy)TXz)TX!O)TX!V)TX!r)TX!s)TX!t)TX!u)TX!v)TX!x)TX!{)TX%v)TX&r)TX&s)TX(x)TX)Z)TX)])TX)^)TX~Om;xO~P$GhO]&eO!V&dO)`-tO~Om;mO!o-wO#V,OO#i-|O#t!fO${-OO%c!zO%k-{O%o!|O%v!}O(x;aO)WYO~P!8mO!n.QO(x,kO~O)WYO)`.SO~OPmO]$gOb%SOm;UO!T.XO!V$hO!X!XO!Y!WO!i!YO#V.`O#a._O%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)O.WO)Z$mO)^$mO)`.UO)a!ZO)cXO)ocO)pdO~O!U.^O~P$JxO])eXe)eXs)eXt)eXu)eXv)eXw)eXx)eXy)eXz)eX!O)eX!T)eX!V)eX!l)eX!r)eX!s)eX!t)eX!u)eX!v)eX!x)eX!{)eX%v)eX&r)eX&s)eX(x)eX(|)eX)Z)eX)])eX)^)eX)`)eX[)eX!h)eX)a)eX!X)eX!Y)eX![)eX!^)eX!_)eX!a)eX!b)eX!e)eX!f)eX({)eX(})eX)O)eX)[)eX)_)eX!g)eX)q)eX!W)eXQ)eX!d)eX#T)eX#V)eX#p)eX#v)eXb)eX|)eX!o)eX#a)eX#b)eX#i)eX#t)eX${)eX%c)eX%e)eX%k)eX%l)eX%o)eX&m)eX)W)eX!U)eX~Om*aO~P$MSOm$qO!T(TO!l.eO(x$pO(|(SO)WYO~Oq&hOm)eX~P$MSOm$qO!n.jO!o.jO(x$pO)WYO~Om;nO!U.uO!n.wO!o.vO#i-|O${!tO$}!uO%g!{O%k-{O%o!|O%v!}O(x;`O)WYO~P!8mO!T(TO!l.eO(|(SO])UXe)UXm)UXs)UXt)UXu)UXv)UXw)UXx)UXy)UXz)UX!O)UX!V)UX!r)UX!s)UX!t)UX!u)UX!v)UX!x)UX!{)UX%v)UX&r)UX&s)UX(x)UX)Z)UX)])UX)^)UX~O)`)UX[)UX!X)UX!Y)UX![)UX!^)UX!_)UX!a)UX!b)UX!e)UX!f)UX!h)UX({)UX(})UX)O)UX)[)UX)_)UX)a)UX!g)UX)q)UX!W)UXQ)UX!d)UX!U)UX#v)UX~P%%{O!T(TO~O!T(TO(|(SO~O(x%pO!U*YP~O!T(^O(|.|O]&kae&kam&kas&kat&kau&kav&kaw&kax&kay&kaz&ka!O&ka!V&ka!r&ka!s&ka!t&ka!u&ka!v&ka!x&ka!{&ka%v&ka&r&ka&s&ka(x&ka)Z&ka)]&ka)^&ka)`&ka[&ka!X&ka!Y&ka![&ka!^&ka!_&ka!a&ka!b&ka!e&ka!f&ka!h&ka({&ka(}&ka)O&ka)[&ka)_&ka)a&ka!g&ka)q&ka!W&kaQ&ka!d&ka!U&ka#v&ka~Om$qO!T(^O(x$pO~O&r#WO&s$yO]&pae&pam&pas&pat&pau&pav&paw&pax&pay&paz&pa!O&pa!V&pa!r&pa!s&pa!t&pa!u&pa!v&pa!x&pa!{&pa%v&pa(x&pa)Z&pa)]&pa)^&pa)`&pa[&pa!T&pa!X&pa!Y&pa![&pa!^&pa!_&pa!a&pa!b&pa!e&pa!f&pa!h&pa({&pa(}&pa)O&pa)[&pa)_&pa)a&pa!g&pa)q&pa!W&paQ&pa!d&pa(|&pa!U&pa#v&pa~O&s/RO~P!(}O!Y#sO![#tO!f#|O)Z#oO!^'Ua!_'Ua!a'Ua!b'Ua!e'Ua!h'Ua({'Ua)['Ua)]'Ua)^'Ua)_'Ua)`'Ua)a'Ua!g'Ua)q'Ua['Ua!W'Ua(|'Ua!U'UaQ'Ua!d'Ua~P#4YO!V'dX!X'dX!Y'dX!['dX!^'dX!_'dX!a'dX!b'dX!e'dX!f'dX!h'dX({'dX(}'dX)O'dX)Z'dX)['dX)]'dX)^'dX)_'dX)a'dX['dX~O]/TO)`'dX!g'dX)q'dX!W'dX(|'dX!U'dXQ'dX!d'dX~P%3`O!Y#sO![#tO!f#|O)Z#oO!^'Wa!_'Wa!a'Wa!b'Wa!e'Wa!h'Wa({'Wa)['Wa)]'Wa)^'Wa)_'Wa)`'Wa)a'Wa!g'Wa)q'Wa['Wa!W'Wa(|'Wa!U'WaQ'Wa!d'Wa~P#4YO]$PO!T$YO!V/UO&r#WO&s$yO~O!X'Za!Y'Za!['Za!^'Za!_'Za!a'Za!b'Za!e'Za!f'Za!h'Za({'Za(}'Za)O'Za)Z'Za)['Za)]'Za)^'Za)_'Za)`'Za)a'Za!g'Za)q'Za['Za!W'Za(|'Za!U'ZaQ'Za!d'Za~P%7VO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!h'^a)`'^a!g'^a)q'^a['^a!W'^a(|'^a!U'^aQ'^a!d'^a~P#4YOPmO]$gOb%SOm;UO!V$hO!X!XO!Y!WO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)Z$mO)^%_O)a!ZO)cXO)ocO)pdO)q%^O~O!W/XO~P%;VO(r(mO(s(mO(t/ZO~OS(vO]$PO(q#]O*`(uO~OS(vO]/^O'f/]O(q#]O*`(uO~OS/bO(q#]O*`/aO~O]$PO~Q'na!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO(|/dO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO)`#Zi[#Zi~P#4YO]dXmhXqdXqjX!VdX!XdX!YdX![dX!^dX!_dX!adX!bdX!edX!fdX!gdX!hdX({dX(}dX)OdX)ZdX)[dX)]dX)^dX)_dX)`dX)adX)qdX[dX!WdX(|dX!TdX#vdX!UdXQdX!ddX~Oe/fO%Y*YO)P/eO~Om/gO~Om/hO~Oq&hO]ci!Vci!Xci!Yci![ci!^ci!_ci!aci!bci!eci!fci!gci!hci({ci(}ci)Oci)Zci)[ci)]ci)^ci)_ci)`ci)aci)qci[ci!Wci(|ci!UciQci!dci~O!W/jO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO![#tO)Z#oO!Y&zi!^&zi!_&zi!a&zi!b&zi!e&zi!f&zi!h&zi({&zi)[&zi)]&zi)^&zi)_&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y&zi![&zi!^&zi!_&zi!a&zi!b&zi!e&zi!f&zi!h&zi({&zi)Z&zi)[&zi)]&zi)^&zi)_&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O)Z#oO)^#rO)_#jO!h&zi({&zi)[&zi)]&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O)Z#oO)]#pO)^#rO)_#jO!h&zi({&zi)[&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y#sO![#tO!_#xO!a#zO!b#{O!e#{O!f#|O)Z#oO)^#rO)_#jO!^&zi!h&zi({&zi)[&zi)]&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y#sO![#tO!a#zO!b#{O!e#{O!f#|O)Z#oO)^#rO)_#jO!^&zi!_&zi!h&zi({&zi)[&zi)]&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y#sO![#tO!a#zO!b#{O!e#{O!f#|O)Z#oO)_#jO!^&zi!_&zi!h&zi({&zi)[&zi)]&zi)^&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y#sO![#tO!b#{O!e#{O!f#|O)Z#oO)_#jO!^&zi!_&zi!a&zi!h&zi({&zi)[&zi)]&zi)^&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y#sO![#tO!f#|O)Z#oO!^&zi!_&zi!a&zi!b&zi!e&zi!h&zi({&zi)[&zi)]&zi)^&zi)_&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y#sO![#tO)Z#oO!^&zi!_&zi!a&zi!b&zi!e&zi!f&zi!h&zi({&zi)[&zi)]&zi)^&zi)_&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O)Z#oO)[#qO)]#pO)^#rO)_#jO!h&zi({&zi)`&zi)a&zi!g&zi)q&zi[&zi!W&zi(|&zi!U&ziQ&zi!d&zi~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h/kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO[(yX~P#4YO!h/kO[(yX~O[/mO~O]%Xaq%Xa!X%Xa!Y%Xa![%Xa!^%Xa!_%Xa!a%Xa!b%Xa!e%Xa!f%Xa!h%Xa({%Xa(}%Xa)O%Xa)[%Xa)]%Xa)^%Xa)_%Xa)`%Xa)a%Xa!g%Xa)q%Xa[%Xa!W%Xa!T%Xa#v%Xa(|%Xa!U%XaQ%Xa!d%Xa~O)Z/nO!V%Xa~P&-YO[/nO~O!W/nO~O!V/oO)Z%Xa~P&-YO!X'Zi!Y'Zi!['Zi!^'Zi!_'Zi!a'Zi!b'Zi!e'Zi!f'Zi!h'Zi({'Zi(}'Zi)O'Zi)Z'Zi)['Zi)]'Zi)^'Zi)_'Zi)`'Zi)a'Zi!g'Zi)q'Zi['Zi!W'Zi(|'Zi!U'ZiQ'Zi!d'Zi~P%7VO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!h'^i)`'^i!g'^i)q'^i['^i!W'^i(|'^i!U'^iQ'^i!d'^i~P#4YO!W/tO~P%;VO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h/vO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!U)yX~P#4YO(x/yO~O!V/{O(})xO)q/}O~O!h/vO!U)yX~O!U0OO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!h`i({`i)``i!g`i)q`i[`i!W`i(|`i!U`iQ`i!d`i~P#4YO!R0PO~Om*QO]!Qa!h!Qa)V!Qa)a!Qa~OP0XO]0WOm0XO!R0XO!T0UO!V0VO!X0XO!Y0XO![0XO!^0XO!_0XO!a0XO!b0XO!e0XO!f0XO!g0XO!h0XO!i0XO(vQO(|0XO(}0XO)O0XO)Z0RO)[0SO)]0SO)^0TO)_#jO)`0XO)a0XO)cXO~O[0[O~P&7rO!R$^O~O!h*TO)V)Xa)a)Xa~O)V0`O~O])iO!V)jO!X)gO!g)gO%Z)gO%[)gO%])gO%^)gO%_)kO%`)kO%a)gO)O)hO)q)gO*P)lO~Oe)tO%Y*YO)P$QO~O)`0bO~O]oXeoXmnXqoXsoXtoXuoXvoXwoXxoXyoXzoX!OoX!VoX!roX!soX!toX!uoX!voX!xoX!{oX%voX&roX&soX(xoX)ZoX)]oX)^oX!ToX!hoX)aoX[oXQoX!doX~O!loX(|oX)`oX!XoX!YoX![oX!^oX!_oX!aoX!boX!eoX!foX({oX(}oX)OoX)[oX)_oX!goX)qoX!WoX!UoX#voX#ToX#VoX#poXboX|oX!ooX#aoX#boX#ioX#toX${oX%coX%eoX%koX%loX%ooX&moX)WoX~P&;nOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!O!_O!r!aO!s!aO!t!aO!u!aO!v!aO!x!cO~O])hie)him)hi!V)hi!{)hi%v)hi(x)hi)Z)hi)])hi)^)hiQ)hi!d)hi!h)hi)a)hi)q)hi[)hi!T)hi&r)hi(|)hi)`)hi~P&@lO]&eO!V&dO[#Qi!T#Qi!h#Qi#v#Qi)`#Qi)q#QiQ#Qi!d#Qi(|#Qi~O[raQra!dra!hra)ara)`ra~P#:ZO[raQra!dra!hra)ara)`ra~P#IyO]&eO!V+pO[raQra!dra!hra)ara)`ra~O!h*nO!W)ra~O!h*rO!W*Wa~OPmOb!]Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O|#RO!O!_O!X!XO!Y!WO!i!YO!s!aO!t!aO!v!aO!x!cO#V#QO#a#VO#b#TO#v!eO$Y!vO$Z!wO$`!iO$e!jO$g!kO$h!lO$k!mO$m!nO$o!oO$q!pO$s!qO$u!rO$w!sO%_#ZO%`#[O%a#YO%e#UO%l#SO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO)WYO)`iO)a!ZO)cXO)ocO)pdO~O]eOe!POmTO!T*vO!U&VO!V0pO!opO!r!`O!u!bO!{!dO#i#OO#p!xO#t!fO$R!gO$T!hO${!tO$}!uO%U!yO%c!zO%g!{O%o!|O%v!}O%|#PO(xRO(})xO)ZaO)]|O)^{O~P&EnO!h*yO)`)xa~OPmO]$gOb!]Om;WO|#RO!T$YO!V$hO!X!XO!Y!WO!i!YO#V#QO#a#VO#b#TO%_#ZO%`#[O%a#YO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x;_O)WYO)Z$mO)^$mO)a0vO)cXO)ocO)pdO[(yP[)kP~P&@lO!h*rO!W*WX~O]$PO!T$YO~O!h0{O!T*SX#v*SX)q*SX~O)`0}O~O)`1OO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`1QO)a$OO~P#4YO)`1OO~P!?ZO]1[Oe!POm%dO!V1YO!{!dO%v$oO(x$zO)Z1SO)a1VO~O)]1WO)^1WO)q1TOQ#PX!d#PX!h#PX[#PX~P'!]O!h1]OQ)sX!d)sX~OQ1_O!d1_O~O)a1bO)q1aOQ#`X!d#`X!h#`X~P!<_O)a1bO)q1aOQ#`X!d#`X!h#`X~P!;eOq&WO~O[#ka!T#ka#v#ka)`#ka)q#kaQ#ka!d#ka!h#ka)a#ka!x#ka(|#ka~P#IyO]&eO!V+pO[#ka!T#ka#v#ka)`#ka)q#kaQ#ka!d#ka!h#ka)a#ka!x#ka(|#ka~O!W1gO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!W1gO)Z1iO~P$&OO!W1gO~P!(}O]#ja!T#ja!V#ja[#ja#v#ja)`#ja)q#jaQ#ja!d#ja!h#ja)a#ja!x#ja(|#ja~P$!WO[1mO]&eO!V+pO~O!h1nO[)kX~O[1pO~O]&eO!V+pO[#na!T#na#v#na)`#na)q#naQ#na!d#na!h#na)a#na!x#na(|#na~O]1tOs#SXt#SXu#SXv#SXw#SXx#SXy#SXz#SX!T#SX!V#SX#T#SX#p#SX)O#SX)]#SX)^#SX!l#SX!x#SX#V#SX#v#SX(|#SX)q#SX[#SX!h#SX)`#SXQ#SX!d#SX)a#SX~O]1uO~O]1xOm$qO!V$hO#V#QO(x$pO)ocO)pdO~Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!l,PO#T+{O#V,OO#p+|O)O+yO)],PO)^,PO~O])mX!T)mX!V)mX!x)mX#v)mX(|)mX)q)mX[)mX!h)mX)`)mXQ)mX!d)mX~P',vO!x!cO]#Ri!T#Ri!V#Ri#v#Ri(|#Ri)q#Ri[#Ri!h#Ri)`#RiQ#Ri!d#Ri~O!W2QO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!W2QO)Z2SO~P$&OO!W2QO~P!(}O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OOQ*ZX!d*ZX!h*ZX~P#4YO)a2TOQ)RX!d)RX!h)RX~O!h2UOQ)QX!d)QX~OQ2WO!d2WO~O[2XO~O#t$nO)WYO~P8}Om-lO!TxO)q2]O~O[2^O~O#x,fOP#ui]#uib#uie#uim#uis#uit#uiu#uiv#uiw#uix#uiy#uiz#ui|#ui!O#ui!T#ui!V#ui!X#ui!Y#ui!i#ui!o#ui!r#ui!s#ui!t#ui!u#ui!v#ui!x#ui!{#ui#V#ui#a#ui#b#ui#i#ui#p#ui#t#ui#v#ui$R#ui$T#ui$Y#ui$Z#ui$`#ui$e#ui$g#ui$h#ui$k#ui$m#ui$o#ui$q#ui$s#ui$u#ui$w#ui${#ui$}#ui%U#ui%_#ui%`#ui%a#ui%c#ui%e#ui%g#ui%l#ui%o#ui%v#ui%|#ui&m#ui&r#ui&s#ui'Q#ui'R#ui'V#ui'Y#ui'a#ui'b#ui(m#ui(v#ui(x#ui)W#ui)Z#ui)]#ui)^#ui)`#ui)a#ui)c#ui)o#ui)p#ui!U#ui$c#ui!n#ui%k#ui~O]&eO~O]&eO!TxO!V&dO#v!eO~O(|2cO(},hO)W$Ua)`$Ua~O)WYO)`2eO~O[2fO~P,`O[2fO)`#lO~O[2fO~O$c2kOP$_i]$_ib$_ie$_im$_is$_it$_iu$_iv$_iw$_ix$_iy$_iz$_i|$_i!O$_i!T$_i!V$_i!X$_i!Y$_i!i$_i!o$_i!r$_i!s$_i!t$_i!u$_i!v$_i!x$_i!{$_i#V$_i#a$_i#b$_i#i$_i#p$_i#t$_i#v$_i$R$_i$T$_i$Y$_i$Z$_i$`$_i$e$_i$g$_i$h$_i$k$_i$m$_i$o$_i$q$_i$s$_i$u$_i$w$_i${$_i$}$_i%U$_i%_$_i%`$_i%a$_i%c$_i%e$_i%g$_i%l$_i%o$_i%v$_i%|$_i&m$_i&r$_i&s$_i'Q$_i'R$_i'V$_i'Y$_i'a$_i'b$_i(m$_i(v$_i(x$_i)W$_i)Z$_i)]$_i)^$_i)`$_i)a$_i)c$_i)o$_i)p$_i!U$_i~O]1xO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`2nO)a$OO~P#4YOPmO]$gOb!]Om;VO|#RO!V$hO!X!XO!Y!WO!i!YO#V#QO#a#VO#b#TO%_#ZO%`#[O%a#YO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x;XO)Z$mO)^$mO)`2qO)a!ZO)cXO)ocO)pdO~P&@lO)`2nO~O(x-]O~O!h-UO)`*Qa~O)WYO)q2vO~O)`2xO~O]-aOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!{!dO!|%TO(x-]O)Z-^O~O)Z2}O~O]&eO!V3PO!h3QO)`)|X~O]-aO!{!dO(x-]O)Z-^O~O)`3TO~O!TxO$`!iO$e!jO$g!kO$h!lO$k-iO$m!nO$o!oO$q!pO$s!qO$u!rO$w!sO$}!uO(x:xOe$Xi!o$Xi!{$Xi#i$Xi#p$Xi#t$Xi#v$Xi$R$Xi$T$Xi$Y$Xi$Z$Xi${$Xi%U$Xi%c$Xi%g$Xi%o$Xi%|$Xi(m$Xi)]$Xi!U$Xi$c$Xi~P$0yOm;VO(x:xO~P0}O]3XO~O)`2[O~O!u3ZO(x%pO~O[3^O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h3_O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO[3`O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO]&eO!V+pO!T%ui#v%ui)`%ui)q%ui~O!W3aO~Om;TO)`)TX~P$GhOb!TOm$qO|3gO#a#VO#b3fO#t!fO%e#UO%l3hO&m!RO&r#WO&s!TO(x$pO)WYO~P&@lOm;mO!o-wO#i-|O#t!fO${-OO%c!zO%k-{O%o!|O%v!}O(x;aO)WYO~P!8mO]&eO!V&dO)`3jO~O)`3kO~O)WYO)`3kO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`3lO)a$OO~P#4YO)`3lO~O)`3oO~O!U3qO~P$JxOm$qO(x$pO~O]3sO!T'|O~P',bO!T(TO!l3vO(|(SO])Uae)Uam)Uas)Uat)Uau)Uav)Uaw)Uax)Uay)Uaz)Ua!O)Ua!V)Ua!r)Ua!s)Ua!t)Ua!u)Ua!v)Ua!x)Ua!{)Ua%v)Ua&r)Ua&s)Ua(x)Ua)Z)Ua)])Ua)^)Ua)`)Ua[)Ua!X)Ua!Y)Ua![)Ua!^)Ua!_)Ua!a)Ua!b)Ua!e)Ua!f)Ua!h)Ua({)Ua(})Ua)O)Ua)[)Ua)_)Ua)a)Ua!g)Ua)q)Ua!W)UaQ)Ua!d)Ua!U)Ua#v)Ua~Om$qO!n.jO!o.jO(x$pO~O!h3zO)a3|O!T)fX~O!o4OO)WYO~P8}O)`4PO~PGYO]4UOm)QO!T$YO!{!dO%v$oO&r#WO(x)PO(|4YO)Z4RO)]4VO)^4VO~O)`4ZO)q4]O~P('fOm;nO!U4_O!n.wO!o.vO#i-|O${!tO$}!uO%g!{O%k-{O%o!|O%v!}O(x;`O)WYO~P!8mOm;nO%v!}O(x;`O~P!8mO(|4`O~Om$qO!T(TO(x$pO(|(SO)WYO~O!l3vO~P()tO)q4bO!U&oX!h&oX~O!h4cO!U*YX~O!U4eO~Ob4gOm$qO&m!RO(x$pO~O!T(^O]&kie&kim&kis&kit&kiu&kiv&kiw&kix&kiy&kiz&ki!O&ki!V&ki!r&ki!s&ki!t&ki!u&ki!v&ki!x&ki!{&ki%v&ki&r&ki&s&ki(x&ki)Z&ki)]&ki)^&ki)`&ki[&ki!X&ki!Y&ki![&ki!^&ki!_&ki!a&ki!b&ki!e&ki!f&ki!h&ki({&ki(}&ki)O&ki)[&ki)_&ki)a&ki!g&ki)q&ki!W&kiQ&ki!d&ki!U&ki#v&ki~O(|&ki~P(+UO(|.|O~P(+UO[4jO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO[4jO~O[4kO~O]$PO!T$YO!V'Zi!X'Zi!Y'Zi!['Zi!^'Zi!_'Zi!a'Zi!b'Zi!e'Zi!f'Zi!h'Zi({'Zi(}'Zi)O'Zi)Z'Zi)['Zi)]'Zi)^'Zi)_'Zi)`'Zi)a'Zi!g'Zi)q'Zi['Zi!W'Zi(|'Zi!U'ZiQ'Zi!d'Zi~OPmOb%SOm;UO!X!XO!Y!WO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)a!ZO)cXO)ocO)pdO]#]aq#]a!T#]a!V#]a)Z#]a)]#]a)^#]a~O(x%pO)a4pO[*bP~OS(vO'f4rO(q#]O*`(uO~O*`4sO~OmnXqoXq&wX~Oe4uO%Y*YO)P/eO~Oe4uO%Y*YO)P4vO~O!h/kO[(ya~O!W4zO~O]&eO!V+pO!T%uq#v%uq)`%uq)q%uq~O]$PO!T$YO!X'Zq!Y'Zq!['Zq!^'Zq!_'Zq!a'Zq!b'Zq!e'Zq!f'Zq!h'Zq({'Zq(}'Zq)O'Zq)Z'Zq)['Zq)]'Zq)^'Zq)_'Zq)`'Zq)a'Zq!g'Zq)q'Zq['Zq!W'Zq(|'Zq!U'ZqQ'Zq!d'Zq~O!V'Zq~P(6dO!V/UO&r#WO&s$yO~P(6dO!T$YO!V)wO(})xO!U(VX!h(VX~P!KVO!h/vO!U)ya~O!W5SO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h*nO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!U5WO~P&7rO!W5WO~P&7rO[5WO~P&7rO[5]O~P&7rO]5^O!h'va)V'va)a'va~O!h*TO)V)Xi)a)Xi~O]&eO!V&dO[#Qq!T#Qq!h#Qq#v#Qq)`#Qq)q#QqQ#Qq!d#Qq(|#Qq~O[riQri!dri!hri)ari)`ri~P#IyO]&eO!V+pO[riQri!dri!hri)ari)`ri~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!h'Tq)`'Tq!g'Tq)q'Tq['Tq!W'Tq(|'Tq!U'TqQ'Tq!d'Tq~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!W'}a!h'}a~P#4YO!W5cO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h5dO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`#lO)a$OO!U)yX~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!h#{i)`#{i~P#4YO]*{O!T$YO!V&dO)q*wO!h(Wa)`(Wa~O!h1nO[)kX]'dX~P%3`O)a5fO!T%qa!h%qa#v%qa)q%qa~O!h0{O!T*Sa#v*Sa)q*Sa~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`5iO)a$OO~P#4YO]1[Oe!POm;fO!V1YO!{!dO%v$oO(x$zO)Z<SO)]5kO)^5kO~OQ#Pa!d#Pa!h#Pa[#Pa~P(ElO]1[Oe!POs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!V1YO!{!dO!|%TO%v$oO(x$zOQ#kX!d#kX!h#kX[#kX~Om%dO)Z1SO)]<TO)^<TO~P(FnO]&eOQ#Pa!d#Pa!h#Pa[#Pa~O!V&dO)q5oO~P(H]O(x%pOQ#dX!d#dX!h#dX[#dX~O)]<TO)^<TOQ#nX!d#nX!h#nX[#nX~P'!]O!V+pO~P(H]O]1[Ob!TOe!POm;gO|#RO!V1YO!{!dO#a#VO#b#TO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO(x;[O)WYO)Z<SO)]5kO)^5kO)a+sO[)kP~P&@lO!h1]OQ)sa!d)sa~Oq&hO)q5tOQ#`am)TX!d#`a!h#`a)a)TX~P$GhO(x-]OQ#ga!d#ga!h#ga~Oq&hO)q5tOQ#`a])eXe)eXm)eXs)eXt)eXu)eXv)eXw)eXx)eXy)eXz)eX!O)eX!T)eX!V)eX!d#`a!h#`a!l)eX!r)eX!s)eX!t)eX!u)eX!v)eX!x)eX!{)eX%v)eX&r)eX&s)eX(x)eX(|)eX)Z)eX)])eX)^)eX)a)eX~O#a5wO#b5wO~O]&eO!V+pO[#ki!T#ki#v#ki)`#ki)q#kiQ#ki!d#ki!h#ki)a#ki!x#ki(|#ki~O!W5yO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!W5yO~P!(}O!W5yO)Z5{O~P$&OO]#ji!T#ji!V#ji[#ji#v#ji)`#ji)q#jiQ#ji!d#ji!h#ji)a#ji!x#ji(|#ji~P$!WO)WYO)a5}O~P8}O!h1nO[)ka~O&r#WO&s$yO!T#qa!x#qa#v#qa(|#qa)q#qa[#qa!h#qa)`#qaQ#qa!d#qa)a#qa~P#NsO[6SO~P!(}O[)vP~P!4{O)[6YO)]6WO]#Ua!T#Ua!V#Ua)Z#Ua)^#Uas#Uat#Uau#Uav#Uaw#Uax#Uay#Uaz#Ua!l#Ua!x#Ua#T#Ua#V#Ua#p#Ua#v#Ua(|#Ua)O#Ua)q#Uab#Uae#Uam#Ua|#Ua!O#Ua!o#Ua!r#Ua!s#Ua!t#Ua!u#Ua!v#Ua!{#Ua#a#Ua#b#Ua#i#Ua#t#Ua${#Ua%c#Ua%e#Ua%k#Ua%l#Ua%o#Ua%v#Ua&m#Ua&r#Ua&s#Ua(x#Ua)W#Ua)`#Ua[#Ua!h#UaQ#Ua!d#Ua~O!x!cO]#Rq!T#Rq!V#Rq#v#Rq(|#Rq)q#Rq[#Rq!h#Rq)`#RqQ#Rq!d#Rq~O!W6_O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!W6_O~P!(}O!h2UOQ)Qa!d)Qa~O)`6dO~Om-lO!TxO)q6eO~O]*{O!T$YO!V&dO!h*yO)`)xX~O)q6iO~P),eO[6kO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO[6kO~O$c6mOP$_q]$_qb$_qe$_qm$_qs$_qt$_qu$_qv$_qw$_qx$_qy$_qz$_q|$_q!O$_q!T$_q!V$_q!X$_q!Y$_q!i$_q!o$_q!r$_q!s$_q!t$_q!u$_q!v$_q!x$_q!{$_q#V$_q#a$_q#b$_q#i$_q#p$_q#t$_q#v$_q$R$_q$T$_q$Y$_q$Z$_q$`$_q$e$_q$g$_q$h$_q$k$_q$m$_q$o$_q$q$_q$s$_q$u$_q$w$_q${$_q$}$_q%U$_q%_$_q%`$_q%a$_q%c$_q%e$_q%g$_q%l$_q%o$_q%v$_q%|$_q&m$_q&r$_q&s$_q'Q$_q'R$_q'V$_q'Y$_q'a$_q'b$_q(m$_q(v$_q(x$_q)W$_q)Z$_q)]$_q)^$_q)`$_q)a$_q)c$_q)o$_q)p$_q!U$_q~O)`6nO~OPmO]$gOb!]Om;VO|#RO!V$hO!X!XO!Y!WO!i!YO#V#QO#a#VO#b#TO%_#ZO%`#[O%a#YO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x;XO)Z$mO)^$mO)`6pO)a!ZO)cXO)ocO)pdO~P&@lO(|6rO)q*wO~P),eO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`6pO)a$OO~P#4YO[6tO~P!(}O)`6xO~O)`6yO~O]-aOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!{!dO(x-]O)Z-^O~O]&eO!V3PO!h%Oa)`%Oa[%Oa~O!W7PO)Z7QO~P$&OO!h3QO)`)|a~O[7TO]&eO!V3PO~O!TxO$`!iO$e!jO$g!kO$h!lO$k-iO$m!nO$o!oO$q!pO$s!qO$u!rO$w!sO$}!uO(x:xOe$Xq!o$Xq!{$Xq#i$Xq#p$Xq#t$Xq#v$Xq$R$Xq$T$Xq$Y$Xq$Z$Xq${$Xq%U$Xq%c$Xq%g$Xq%o$Xq%|$Xq(m$Xq)]$Xq!U$Xq$c$Xq~P$0yOPmO]$gOb!]Om;VO|#RO!V$hO!X!XO!Y!WO!i!YO#V#QO#a#VO#b#TO%_#ZO%`#[O%a#YO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x;XO)WYO)Z$mO)^$mO)`7VO)a!ZO)cXO)ocO)pdO~P&@lO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`7YO)a$OO~P#4YO)`7ZO~OP7[O(vQO~Om*aO)`)eX~P$GhOq&hOm)TX)`)eX~P$GhO)`7^O~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO)`&Sa~P#4YO!U7`O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO)`7aO~OPmO]$gOb!]Om;WO|#RO!V$hO!X!XO!Y!WO!i!YO#V#QO#a#VO#b#TO%_#ZO%`#[O%a#YO%e#UO%l#SO%v$oO&m!RO&r#WO&s!TO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x;_O)WYO)Z$mO)^$mO)a0vO)cXO)ocO)pdO[)kP~P&@lO!h3zO)a7eO!T)fa~O!h3zO!T)fa~O)`7jO)q7lO~P('fO)`7nO~PGYO]4UOm)QOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!{!dO!|%TO%v$oO&r#WO(x)PO)Z4RO)]4VO)^4VO~O)Z7rO~O]&eO!T*vO!V7tO!h7uO#v!eO(|4YO~O)`7jO)q7wO~P)GyO]4UOm)QO!{!dO%v$oO&r#WO(x)PO)Z4RO)]4VO)^4VO~Oq&hO])jX!T)jX!V)jX!h)jX#v)jX(|)jX)`)jX)q)jX[)jX~O)`7jO~O!T(TO!l7}O(|(SO])Uie)Uim)Uis)Uit)Uiu)Uiv)Uiw)Uix)Uiy)Uiz)Ui!O)Ui!V)Ui!r)Ui!s)Ui!t)Ui!u)Ui!v)Ui!x)Ui!{)Ui%v)Ui&r)Ui&s)Ui(x)Ui)Z)Ui)])Ui)^)Ui)`)Ui[)Ui!X)Ui!Y)Ui![)Ui!^)Ui!_)Ui!a)Ui!b)Ui!e)Ui!f)Ui!h)Ui({)Ui(})Ui)O)Ui)[)Ui)_)Ui)a)Ui!g)Ui)q)Ui!W)UiQ)Ui!d)Ui!U)Ui#v)Ui~O(x%pO!U(hX!h(hX~O!h4cO!U*Ya~Oq&hO]*Xae*Xam*Xas*Xat*Xau*Xav*Xaw*Xax*Xay*Xaz*Xa!O*Xa!T*Xa!V*Xa!r*Xa!s*Xa!t*Xa!u*Xa!v*Xa!x*Xa!{*Xa%v*Xa&r*Xa&s*Xa(x*Xa)Z*Xa)]*Xa)^*Xa)`*Xa[*Xa!X*Xa!Y*Xa![*Xa!^*Xa!_*Xa!a*Xa!b*Xa!e*Xa!f*Xa!h*Xa({*Xa(}*Xa)O*Xa)[*Xa)_*Xa)a*Xa!g*Xa)q*Xa!W*XaQ*Xa!d*Xa(|*Xa!U*Xa#v*Xa~O!T(^O]&kqe&kqm&kqs&kqt&kqu&kqv&kqw&kqx&kqy&kqz&kq!O&kq!V&kq!r&kq!s&kq!t&kq!u&kq!v&kq!x&kq!{&kq%v&kq&r&kq&s&kq(x&kq)Z&kq)]&kq)^&kq)`&kq[&kq!X&kq!Y&kq![&kq!^&kq!_&kq!a&kq!b&kq!e&kq!f&kq!h&kq({&kq(}&kq)O&kq)[&kq)_&kq)a&kq!g&kq)q&kq!W&kqQ&kq!d&kq(|&kq!U&kq#v&kq~OPmOb%SOm;UO!T$YO!i!YO#V#QO%_#ZO%`#[O%a#YO%v$oO'Q!WO'R!WO'V#XO'Y![O'a![O'b![O(vQO(x$zO)cXO)ocO)pdO~O]*^i!V*^i!X*^i!Y*^i![*^i!^*^i!_*^i!a*^i!b*^i!e*^i!f*^i!h*^i({*^i(}*^i)O*^i)Z*^i)[*^i)]*^i)^*^i)_*^i)`*^i)a*^i!g*^i)q*^i[*^i!W*^i(|*^i!U*^iQ*^i!d*^i~P*'YO[8SO~O!W8TO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!h'^q)`'^q!g'^q)q'^q['^q!W'^q(|'^q!U'^qQ'^q!d'^q~P#4YO!h8UO[*bX~O[8WO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!h_y)`_y!g_y)q_y[_y!W_y(|_y!U_yQ_y!d_y~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO[(ja!h(ja~P#4YO]$PO!T$YO!V'Zy!X'Zy!Y'Zy!['Zy!^'Zy!_'Zy!a'Zy!b'Zy!e'Zy!f'Zy!h'Zy({'Zy(}'Zy)O'Zy)Z'Zy)['Zy)]'Zy)^'Zy)_'Zy)`'Zy)a'Zy!g'Zy)q'Zy['Zy!W'Zy(|'Zy!U'ZyQ'Zy!d'Zy~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!h'^y)`'^y!g'^y)q'^y['^y!W'^y(|'^y!U'^yQ'^y!d'^y~P#4YO]&eO!V+pO!T%uy#v%uy)`%uy)q%uy~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!U(Va!h(Va~P#4YO!W5SO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!U#}i!h#}i~P#4YO!U8ZO~P&7rO!W8ZO~P&7rO[8ZO~P&7rO[8]O~P&7rO]&eO!V&dO[#Qy!T#Qy!h#Qy#v#Qy)`#Qy)q#QyQ#Qy!d#Qy(|#Qy~O]&eO!V+pO[rqQrq!drq!hrq)arq)`rq~O]&eOQ#Pi!d#Pi!h#Pi[#Pi~O!V+pO~P*:gOQ#nX!d#nX!h#nX[#nX~P(ElO!V&dO~P*:gOQ(PX](PXe'rXm'rXs(PXt(PXu(PXv(PXw(PXx(PXy(PXz(PX!V(PX!d(PX!h(PX!{'rX%v'rX(x'rX)Z(PX)](PX)^(PX[(PX~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OOQ#_i!d#_i!h#_i[#_i~P#4YO&r#WO&s$yOQ#fi!d#fi!h#fi~O(x-]O)a1bO)q1aOQ#`X!d#`X!h#`X~O!W8bO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!W8bO~P!(}O!T#qi!x#qi#v#qi(|#qi)q#qi[#qi!h#qi)`#qiQ#qi!d#qi)a#qi~O]&eO!V+pO~P*@cO]&[O!V&YO&r#WO&s$yO)Z&XO)]&]O)^&]O~P*@cO[8dO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!h8eO[)vX~O[8gO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OOQ*]X!d*]X!h*]X~P#4YO)a8jOQ*[X!d*[X!h*[X~O)`8lO~O[$bi!h#{a)`#{a~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`8oO)a$OO~P#4YO[8qO~P!(}O[8qO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO[8qO~O]&eO!V&dO(|8wO~O)`8xO~O]&eO!V3PO!h%Oi)`%Oi[%Oi~O!W8{O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!W8{O)Z8}O~P$&OO!W8{O~P!(}O]&eO!V3PO!h(Za)`(Za~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`9OO)a$OO~P#4YO)`2qO~P!(}O)`9OO~OP%qO[9PO(vQO~O[9PO~O)`9QO~P%%{O#T9TO)O.WO)`9RO~O!h3zO!T)fi~O)a9XO!T'xa!h'xa~O)`9ZO)q9]O~P)GyO)`9ZO~O)`9ZO)q9aO~P('fOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O~P)HiO]&eO!V7tO!T!ya!h!ya#v!ya(|!ya)`!ya)q!ya[!ya~O!W9hO)Z9iO~P$&OO!T$YO!h7uO(|4YO)`9ZO)q9aO~O!T$YO~P#EtO[9lO]&eO!V7tO~O]&eO!V7tO!T&aa!h&aa#v&aa(|&aa)`&aa)q&aa[&aa~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO)`&ba~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`9ZO)a$OO~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!U&oi!h&oi~P#4YO!V/UO]']i!T']i!X']i!Y']i![']i!^']i!_']i!a']i!b']i!e']i!f']i!h']i({']i(}']i)O']i)Z']i)[']i)]']i)^']i)_']i)`']i)a']i!g']i)q']i[']i!W']i(|']i!U']iQ']i!d']i~O(x%pO)a9oO~O!h8UO[*ba~O[9qO~P&7rO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO!U(Va)`#Zi~P#4YO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OOQ#_q!d#_q!h#_q[#_q~P#4YO&r#WO&s$yOQ#fq!d#fq!h#fq~O)q5tOQ#`a!d#`a!h#`a~O]&eO!V+pO!T#qq!x#qq#v#qq(|#qq)q#qq[#qq!h#qq)`#qqQ#qq!d#qq)a#qq~O!h8eO[)va~O)]6WO]&Vi!T&Vi!V&Vi)Z&Vi)[&Vi)^&Vis&Vit&Viu&Viv&Viw&Vix&Viy&Viz&Vi!l&Vi!x&Vi#T&Vi#V&Vi#p&Vi#v&Vi(|&Vi)O&Vi)q&Vib&Vie&Vim&Vi|&Vi!O&Vi!o&Vi!r&Vi!s&Vi!t&Vi!u&Vi!v&Vi!{&Vi#a&Vi#b&Vi#i&Vi#t&Vi${&Vi%c&Vi%e&Vi%k&Vi%l&Vi%o&Vi%v&Vi&m&Vi&r&Vi&s&Vi(x&Vi)W&Vi)`&Vi[&Vi!h&ViQ&Vi!d&Vi~O)`9tO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO[$bq!h#{i)`#{i~P#4YO[9vO~P!(}O[9vO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO[9vO~O]&eO!V&dO(|9yO~O[9zO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO[9zO~O]&eO!V3PO!h%Oq)`%Oq[%Oq~O!W:OO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!W:OO~P!(}O)`6pO~P!(}O)`:PO~O)`:QO~O)O.WO)`:QO~O!h3zO!T)fq~O)a:SO!T'xi!h'xi~O!T$YO!h7uO(|4YO)`:TO)q:VO~O)`:TO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`:TO)a$OO~P#4YO)`:TO)q:YO~P)GyO]&eO!V7tO!T!yi!h!yi#v!yi(|!yi)`!yi)q!yi[!yi~O!W:^O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!W:^O)Z:`O~P$&OO!W:^O~P!(}O]&eO!V7tO!T(fa!h(fa(|(fa)`(fa)q(fa~O[:bO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O!h#kO({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO[:bO~O[:gO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO[:gO~O]&eO!V3PO!h%Oy)`%Oy[%Oy~O)`:hO~O)`:iO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`:iO)a$OO~P#4YO!T$YO!h7uO(|4YO)`:iO)q:lO~O]&eO!V7tO!T!yq!h!yq#v!yq(|!yq)`!yq)q!yq[!yq~O!W:nO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO!W:nO~P!(}O[:pO!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)a$OO~P#4YO[:pO~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`:rO)a$OO~P#4YO)`:rO~O]&eO!V7tO!T!yy!h!yy#v!yy(|!yy)`!yy)q!yy[!yy~O!Y#sO![#tO!^#wO!_#xO!a#zO!b#{O!e#{O!f#|O({#hO)Z#oO)[#qO)]#pO)^#rO)_#jO)`:vO)a$OO~P#4YO)`:vO~O]ZXmhXqZXqjX!TjX!VZX!XZX!YZX![ZX!^ZX!_ZX!aZX!bZX!eZX!fZX!gZX!hZX({ZX(|$]X(}ZX)OZX)ZZX)[ZX)]ZX)^ZX)_ZX)`ZX)aZX)qZX~O]%WXmnXqoXq%WX!ToX!V%WX!X%WX!Y%WX![%WX!^%WX!_%WX!a%WX!b%WX!e%WX!f%WX!gnX!h%WX({%WX(}%WX)O%WX)Z%WX)[%WX)]%WX)^%WX)_%WX)a%WX)qnX[%WXQ%WX!d%WX~O)`%WX!W%WX(|%WX!U%WX~P+HoO]oX]%WXeoXmnXqoXq%WXsoXtoXuoXvoXwoXxoXyoXzoX!OoX!VoX!V%WX!roX!soX!toX!uoX!voX!xoX!{oX%voX&roX&soX(xoX)ZoX)]oX)^oX[oX[%WX!hoX)aoX~O)`oX)qoX~P+KPO]%WXmnXqoXq%WX!V%WX!h%WXQ%WX!d%WX[%WX~O!T%WX#v%WX)`%WX)q%WX(|%WX~P+MjOQoXQ%WX!ToX!X%WX!Y%WX![%WX!^%WX!_%WX!a%WX!b%WX!doX!d%WX!e%WX!f%WX!gnX!h%WX({%WX(}%WX)O%WX)Z%WX)[%WX)]%WX)^%WX)_%WX)a%WX)qnX~P+KPO]oX]%WXmnXqoXq%WXsoXtoXuoXvoXwoXxoXyoXzoX!OoX!V%WX!roX!soX!toX!uoX!voX!xoX!{oX%voX&roX&soX(xoX)ZoX)]oX)^oX~O!ToX(|oX)`oX)qoX~P,!bOmnXqoX!h%WX)`%WX~OeoX!VoX)`%WX~P,!bOe)tO%Y)uO)P:yO~Oe)tO%Y)uO)P;OO~Oe)tO%Y)uO)P:zO~Oe$TO%Y*YO'[$VO'_$WO)P:yO~Oe$TO%Y*YO'[$VO'_$WO)P:{O~Oe$TO%Y*YO'[$VO'_$WO)P:}O~O[jX]jXsjXtjXujXvjXwjXxjXyjXzjX!VjX&rjX&sjX)ZjX)]jX)^jXejX!OjX!rjX!sjX!tjX!ujX!vjX!xjX!{jX%vjX(xjX~P#1xO]ZXmhXqZXqjX!VZX!hZX)`ZX)qZX~O!TZX#vZX(|ZX~P,({OmhXqjX!hZX)WjX)`ZX)qjX~O]ZX]jXejXmhXqZXqjXsjXtjXujXvjXwjXxjXyjXzjX!OjX!VZX!VjX!rjX!sjX!tjX!ujX!vjX!xjX!{jX%vjX&rjX&sjX(xjX)ZjX)]jX)^jX[ZX[jX!hjX)ajX)qjX~O)`ZX~P,*YO]ZX]jXmhXqZXqjXsjXtjXujXvjXwjXxjXyjXzjX!TjX!VZX!VjX!XZX!YZX![ZX!^ZX!_ZX!aZX!bZX!eZX!fZX!gZX!hZX!hjX&rjX&sjX({ZX(}ZX)OZX)ZZX)ZjX)[ZX)]ZX)]jX)^ZX)^jX)_ZX)aZX)ajX)qZX~OQZXQjX!dZX!djX~P,,sO]jXejXsjXtjXujXvjXwjXxjXyjXzjX!OjX!VjX!rjX!sjX!tjX!ujX!vjX!xjX!{jX%vjX&rjX&sjX(xjX)ZjX)]jX)^jX~P#1xO[ZX[jXejX!OjX!rjX!sjX!tjX!ujX!vjX!xjX!{jX%vjX(xjX)qjX~P,,sO]ZX]jXmhXqZXqjXsjXtjXujXvjXwjXxjXyjXzjX!OjX!VZX!rjX!sjX!tjX!ujX!vjX!xjX!{jX%vjX&rjX&sjX(xjX)ZjX)]jX)^jX)`jX~O!TjX(|jX)qjX~P,2uOejX!VjX~P,2uOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O~PBXOe$TO%Y*YO)P:yO~Oe$TO%Y*YO)P:zO~Oe$TO%Y*YO)P;PO~Oe$TO%Y*YO)P;QO~O]%jOe!POm%dOs!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O!V%mO!{!dO!|%TO%v$oO(x$zO)Z;kO)];lO)^;lO~O]%jOe!POm%dO!V%mO!{!dO%v$oO(x$zO)Z;kO)];lO)^;lO~Oe$TO%Y$UO)P:zO~Oe$TO%Y$UO)P;OO~Om;TO~Om;SO~O]dXmhXqjX!TdX~Oe)tO%Y*YO)P:yO~Oe)tO%Y*YO)P:zO~Oe)tO%Y*YO)P:{O~Oe)tO%Y*YO)P:|O~Oe)tO%Y*YO)P:}O~Oe)tO%Y*YO)P;PO~Oe)tO%Y*YO)P;QO~Os!^Ot!^Ou!^Ov!^Ow!^Ox!^Oy!^Oz!^O~P,8VO])TXs)TXt)TXu)TXv)TXw)TXx)TXy)TXz)TX!O)TX!r)TX!s)TX!t)TX!u)TX!v)TX!x)TX!{)TX%v)TX&r)TX&s)TX(x)TX)Z)TX)])TX)^)TX)q)TX~Om;SO!T)TX(|)TX)`)TX~P,<UO]&wXmnXqoX!T&wX~Oe4uO%Y*YO)P<OO~Om;fO)Z<SO)]5kO)^5kO~P(FnOe!POm%dO!{!dO%v$oO(x$zO~O]1[O!V1YO)Z1SO)]<TO)^<TOQ#nX!d#nX!h#nX[#nX~P,?QO)Z;dO~Om;rO~Om;sO~Om;tO~Om;vO~Om;wO~Om;xO~Om;vO!T$YOQ)TX!d)TX!h)TX)a)TX[)TX)q)TX~P$GhOm;tO!T$YO~P$GhOm;rO!g$[O)q$[O~Om;tO!g$[O)q$[O~Om;vO!g$[O)q$[O~Om;sO[)TX!h)TX)a)TX)q)TX~P$GhOe/fO%Y*YO)P<OO~Om<PO~O)Z<dO~OV'e'h'i'g(v)c!R(xS(q%Z!Y!['je%[!i'R!f]'f*c'k(}!^!_'l'm'l~",
        goto: "%8g*cPPPPP*d*qP*tPP.jPP5P8Q8Q;[P;[>fP?P?c?wFpMq!&v!-_P!4Y!4}!5rP!6^PPPPPPPP!6wP!8aP!9r!;[P!;bPPPPPP!;eP!;ePP!;ePP!;qPPPPPP!=s!AZP!A^PP!Az!BoPPPPP!BsP?S!DUPP?S!F]!H^!Hl!JR!KrP!K}P!L^!L^# n#$}#&e#)q#,{!H^#-VPP!H^#-^#-d#-V#-V#-gP#-k#.Y#.Y#.Y#.Y!KrP#.s#/U#1kP#2PP#3lP#3p#3x#4m#4x#7W#7`#7`#3pP#3pP#7g#7mP#7wPP#8d#9R#9s#8dP#:e#:qP#8dP#8dPP#8d#8dP#8dP#8dP#8dP#8dP#8dP#8dP#:t#7w#;bP#;wP#<^#<^#<^#<^#<k#3pP#=R#BO#BmPPPPPPPP#CeP#CsP#CsP#DP#G^#;mPP#Cm#GpP#HT#H`#Hf#Hf#Cm#I[P#3p#3p#3p#3p#3pP!L^#Iv#I}#I}#I}#JR# h#J]# h#Ja!Hl!Hl!Hl#Jd#N|!Hl?S?S?S$%u!Bo!Bo!Bo!Bo!Bo!Bo!6w!6w!6w$&YP$'u$(T!6w$(ZPP!6w$*i$*l#C[$*o;[8Q$-u$/p$1a$3P8QPP8Q$4s8QP8Q8QP8QP$7y8QP8QPP8Q$8VPPPPPPPPP*qP$;_$;e$;k$>S$@Y$@`$@v$AQ$A]$Al$Ar$CQ$DP$DW$D_$De$Dm$Dw$D}$EY$E`$Ei$Eq$E|$FS$F^$Fd$Fn$Ft$F{$G[$Gb$GhP$Gn$Gv$G}$H]$Iy$JP$JV$J^$JjPPPPPPPPPPPP$Jp$JtPPPPP%#v$*i%#y%'R%)ZPP%)h%)kPPPPPPPPPP%)w%*z%+Q%+U%,{%.Y%.{%/S%1c%1iPPP%1s%2O%2R%2X%3`%3c%3m%3w%3{%5P%5r%5x#CeP%6c%6i%6y%6|%7^%7j%7n%7t%7z$*i$*l$*l%7}%8QP%8a%8dQ#dPa(s#b(p(q(r(t/]/_4rR#dP'`mO[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pU%qm%r7[Q&o!`Q(p#^d0X*S0U0V0W0Z5X5Y5Z5^8[R7[3_b}Oaewx{!g&U*v&v$k[!W!X!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$g$h$m%_%o&S&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}1T1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pS%bf0p#d%lgnp|#O$i%O%P%U%f%j%k%y&u'w'x(T*_*e*g*y+b,q,{-f-w.O.m.t.v0e1R1S1W1[2g2r5k6q;b;c;d;j;k;l;y;z;{;|<Q<R<S<T<b<c<dS%sm!YS&w!h#PS'^!t'aQ'j!yQ'k!zQ(p#aQ(q#^Q(r#_Q*}%mQ,]&nQ,b&pQ-k'iQ-r'tS.y(^4cQ/n)lQ0m*rQ2Y,aQ2a,hQ2t-UQ3Y-lQ4l/TQ4p/^Q5p1VQ6f2]Q7X3ZQ8k6eQ9o8UR;e1Y$|#iS!]${%S%V%]&l&m'S'Z']'d'f(d(h(k(|(})W)X)Y)Z)[)])^)_)`)a)b)c)d)p)v)}+^+l,T,X,o,z-o-p.T/Q/x0h0j0o0q1P1h2R2i2p3]3m3n4m4n4t4w4}5P5T5U5n5z6R6`6o6s6}7U7{7|8O8^8_8m8p8t8|9_9f9u9{:W:_:d:j:sQ&r!dQ(j#ZQ(x#cQ)o$V[*x%g*]0s2h2o3VQ,c&qQ/V(iQ/](qQ/c(yS/q)n/WQ0z+VS4{/r/sR8Y4|'a![O[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:p'a!VO[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pQ)T#mS+V%{0{Q/z)xk4X.n3}4R4U4V7m7o7p7r7u9c9d:]Q)V#mk4W.n3}4R4U4V7m7o7p7r7u9c9d:]l)U#m.n3}4R4U4V7m7o7p7r7u9c9d:]T+V%{0{[UOwx!g&U*vW$b[e$g(e#l$r_!f!u!}#R#S#T#U#V#Z$U$V$n%W&W&[&e&o'b(Q(S(X(a(j)o)u+a+f+g+y,O,^,p-P-X-v-{._.`.f.g.k.x.|1]1a1n1s1u2v3f3g3h3z4O5t6X6Z7f8e![%eg$i%f%k&u*_*y+b,q,{-f1S1W2g;b;c;d;k;l;y;z;{;|<Q<R<T<b<c<dY%unp%y-w.ml)R#m.n3}4R4U4V7m7o7p7r7u9c9d:]S;o'w.OU;p(T.t.v&|<Vaf{|!W!X!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$h$m%O%P%U%_%j%o&S&Y&d&{'O'Q'l'm'x'|(c(l)q)w*e*g*m*n*q*w+]+_+m+o+p,U,W,s,v-n.W.X.]/U/X/d/k/t/v/{/}0e0p1R1T1Y1i1j1t1x2S2k2q2r3P4Y4]4b4k5d5k5o5{6i6m6p6q6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:p;j<SQ<W1[d<X&z'R'e,|-d-e-h2n3U3XW<Y&h*{2U3s^<Z!t'a'i,a-U2]6eQ<[#OT<g%{0{[VOwx!g&U*vW$c[e$g(eQ$r.|!j$s_!f!u!}#V#Z$U$V$n%W&W&[&e&o'b(j)o)u+a+f+y,^,p-P-X-v.k1]1a1n1s1u2v4O5t8e&^$|af{!W!X!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$h$m%_%o&S&Y&d&{'O'Q'l'm'|(c(l)q)w*m*n*q*w+]+_+m+o+p,U,W,s,v-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2k2q3P4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:p![%eg$i%f%k&u*_*y+b,q,{-f1S1W2g;b;c;d;k;l;y;z;{;|<Q<R<T<b<c<dY%unp%y-w.mQ'u#O|(P#R#S#T#U(Q(S(X(a+g,O._.`.f.g.x3f3g3h3z6X6Z7fl)R#m.n3}4R4U4V7m7o7p7r7u9c9d:]S-u'w.OQ3b-{U;}(T.t.vn<V|%O%P%U%j'x*e*g0e1R2r5k6q;j<S^<Z!t'a'i,a-U2]6eW<]&h*{2U3sd<^&z'R'e,|-d-e-h2n3U3XQ<e1[T<g%{0{!Q!UO[ewx!g$g&U&h&z'R'e(e*v*{,|-d-e-h2U2n3U3X3s!v$v_!f!u!}#O#V#Z$U$V$n%W&W&[&e&o'b'w(T(j)o)u+a+y,^,p-P-X-v.O.k.t.v1[1]1a1n1s1u2v4O5t8e&^%Raf{!W!X!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$h$m%_%o&S&Y&d&{'O'Q'l'm'|(c(l)q)w*m*n*q*w+]+_+m+o+p,U,W,s,v-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2k2q3P4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:p$S%ngnp|#m$i%O%P%U%f%j%k%y%{&u'a'i'x*_*e*g*y+b,a,q,{-U-f-w.m.n0e0{1R1S1W2]2g2r3}4R4U4V5k6e6q7m7o7p7r7u9c9d:];b;c;d;j;k;l;y;z;{;|<Q<R<S<T<b<c<dQ'_!tz(R#R#S#T#U(Q(S(X(a,O._.`.f.g.x3f3g3h3z6X6Z7ff-b'c-[-^-a2z2{2}3Q6{6|8zQ1`+fQ1c+gQ2s-OQ3c-{Q4f.|Q5v1bR8a5w!Q!UO[ewx!g$g&U&h&z'R'e(e*v*{,|-d-e-h2U2n3U3X3s!x$v_!f!u!}#O#V#Z$U$V$n%W&W&[&e&o'b'w(T(j)o)u+a+f+y,^,p-P-X-v.O.k.t.v1[1]1a1n1s1u2v4O5t8e&^%Raf{!W!X!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$h$m%_%o&S&Y&d&{'O'Q'l'm'|(c(l)q)w*m*n*q*w+]+_+m+o+p,U,W,s,v-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2k2q3P4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:p$U%ngnp|!t#m$i%O%P%U%f%j%k%y%{&u'a'i'x*_*e*g*y+b,a,q,{-U-f-w.m.n0e0{1R1S1W2]2g2r3}4R4U4V5k6e6q7m7o7p7r7u9c9d:];b;c;d;j;k;l;y;z;{;|<Q<R<S<T<b<c<d|(R#R#S#T#U(Q(S(X(a+g,O._.`.f.g.x3f3g3h3z6X6Z7fQ3c-{R4f.|[WOwx!g&U*vW$d[e$g(e#l$r_!f!u!}#R#S#T#U#V#Z$U$V$n%W&W&[&e&o'b(Q(S(X(a(j)o)u+a+f+g+y,O,^,p-P-X-v-{._.`.f.g.k.x.|1]1a1n1s1u2v3f3g3h3z4O5t6X6Z7f8e![%eg$i%f%k&u*_*y+b,q,{-f1S1W2g;b;c;d;k;l;y;z;{;|<Q<R<T<b<c<dY%unp%y-w.ml)R#m.n3}4R4U4V7m7o7p7r7u9c9d:]S;o'w.OU;p(T.t.vn<V|%O%P%U%j'x*e*g0e1R2r5k6q;j<SQ<W1[^<Z!t'a'i,a-U2]6eQ<[#O&^<_af{!W!X!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$h$m%_%o&S&Y&d&{'O'Q'l'm'|(c(l)q)w*m*n*q*w+]+_+m+o+p,U,W,s,v-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2k2q3P4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pd<`&z'R'e,|-d-e-h2n3U3XW<a&h*{2U3sT<g%{0{p$RT$a$q%d%t)Q;U;V;W;f;g;h;i;m;n<fo)r$X*Z*a/g;R;S;T;r;s;t;u;v;w;x<Pp$ST$a$q%d%t)Q;U;V;W;f;g;h;i;m;n<fo)s$X*Z*a/g;R;S;T;r;s;t;u;v;w;x<P^&g}!O$k$l%b%l;ed&k!U$v%R%n'_(R1`1c3c4fV/i)T)U4XS%[e$gQ,Y&hQ/S(eQ2w-XQ6T1uQ6a2UQ6w2vR9r8e#}!TO[_ewx!f!g!u!}#O#V#Z$U$V$g$n%W&U&W&[&e&h&o&z'R'b'e'w(T(e(j)o)u*v*{+a+f+y,^,p,|-P-X-d-e-h-v-{.O.k.t.v1[1]1a1n1s1u2U2n2v3U3X3s4O5t8e#[^O[_`wx!f!g!}#O$U$f$n$u$w&U&W&[&e&o&t&z'R'e'w(T)u*b*v*{+a,^,p,|-P-d-e-h-v-{.O.k.t.v1[1]1n2n3U3X3s4O_(X#R#S#T+g3f3g3h#}ZO[wx!g!k#R#S#T%o&U&W&[&e&o&y&z&{'O'Q'R'_'e'w'{(Q(S(T(X*v*{+a+g,^,m,p,v-W-d-e-h-v-{.O.R.f.k.t.x1[1]1n2k2s3U3X3f3g3h3s6m6t8q9v9z:b:g:pQ$_YR0]*TR*V$_e0X*S0U0V0W0Z5X5Y5Z5^8[$f#{S%V%]'S'Z']'d'f(k(|(})W)Z)[)])^)_)`)c)d)p)v)}+^+l,T,X,o,z-o-p.T/Q/x0h0j0o0q1P1h2R2i2p3]3m3n4m4n4t4w4}5P5T5U5n5z6R6`6o6s6}7U7{7|8O8^8_8m8p8t8|9_9f9u9{:W:_:d:j:se0X*S0U0V0W0Z5X5Y5Z5^8['`!YO[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pe0X*S0U0V0W0Z5X5Y5Z5^8[R5_0]^(W#R#S#T+g3f3g3hY.d(Q(U(X(Y7_U3u.b.e.xS7c3v4aR9m7}^(V#R#S#T+g3f3g3h[.c(Q(U(W(X(Y7_W3t.b.d.e.xU7b3u3v4aS9U7c7}R:a9mT.r(T.td]Owx!g&U'w(T*v.O.t!v^[_`!f!}#O$U$f$n$u$w&W&[&e&o&t&z'R'e)u*b*{+a,^,p,|-P-d-e-h-v-{.k.v1[1]1n2n3U3X3s4OQ%vnT1},S2O!jbOaenpwx{|!g#O%O%P%U%j%y&U'w'x(T*e*g*v-w.O.m.t.v0e1R1[2r5k6q;j<Sf-_'c-[-^-a2z2{2}3Q6{6|8zj4S.n3}4R4U4V7m7o7p7r7u9c9d:]r<Ug$i%f%k&u*_*y,q,{-f2g;b;c;d;y;{<Qi<h+b1S1W;k;l;z;|<R<T<b<c<d!O&`y%Z&X&[&]'n)m*i*k+b+j+}/u0f1R1S1W1[1r5k6Q<S<Tz&cz%Q%Y%g&f'v*]*d,g.P0c0d0s1U2h2o3V5a5l6v8sS(O#Q.`n+q&Z*l+k+r+u-q/p0g1Z1f5O5b5j6P8cQ2`,f^3O-`2|3S6z7R8y9}e7s4T7i7q7y7z9`9b9j:[:mS+c&W1]Y+s&[&e*{1[3sR5}1n#w!POaegnpwx{|!g#O$i%O%P%U%f%j%k%y&U&u'w'x(T*_*e*g*v*y+b,q,{-f-w.O.m.t.v0e1R1S1W1[2g2r5k6q;b;c;d;j;k;l;y;z;{;|<Q<R<S<T<b<c<d`oOwx!g&U'w*v.O#U!Paeg{|#O$i%O%P%U%f%j%k&u'x*_*e*g*y+b,q,{-f0e1R1S1W1[2g2r5k6q;b;c;d;j;k;l;y;z;{;|<Q<R<S<T<b<c<dU%xnp-wQ+S%yS.l(T.tT4Q.m.vW+w&`+q+x1kV,P&c,Q7sQ+}&bU,P&c,Q7sQ.O'wT.Z'|.]'`![O[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pX1z,O.`6X6Z'W!VO[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/d/k/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pW1z,O.`6X6ZR2m,x!WjO[wx!g!k%o&U&{'O'Q'e*v,v-d-e-h2k3U6m6t8q9v9z:b:g:pY%Xe$g(e1x3sQ'U!nS)O#k5dQ,r&zQ,}'RS.V'|.]Q2j,sQ6u2qQ7W3XQ8r6pR9w8o'W![O[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/d/k/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pX1z,O.`6X6Z'ayO[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,O,U,W,s,v,|-d-e-h-n.W.X.].`/U/d/k/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b5d5o5{6X6Z6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pQ&byS'w#O-|R1d+hS+c&W1]R5x1dQ1X+bR5q1WR1X+bT+c&W1]z&^%Z&X&[&]'n)m*i*k+b+j/u0f1R1S1W1[1r5k6Q<S<TQ&_yR1v+}!P&^y%Z&X&[&]'n)m*i*k+b+j+}/u0f1R1S1W1[1r5k6Q<S<TQ+z&`S,R&c7sS1l+q+xQ1|,QR5|1k!WkO[wx!g!k%o&U&{'O'Q'e*v,v-d-e-h2k3U6m6t8q9v9z:b:g:pS%|o.lS&Qq-yQ&ayQ&s!eQ'h!yQ*u%gU+Q%x%}4QS+U%z&PQ+v&_Q,_&oS,`&p'jQ,w&}S0a*],gS0w+R+SQ0y+TQ1w+}S2[,b-mQ5`0cQ5e0xQ6V1vQ6d2ZQ6g2`Q7x4TQ9^7iR:Z9`[uOwx!g&U*vQ,_&oQ-}'wQ3d-{R3i.OxlOwx!g!k%o&U&{'Q*v,v2k6m6t8q9v9z:b:g:pU$j['O-eS%|o.lS&Qq-yQ*u%gU+Q%x%}4QS+U%z&PS0a*],gS0w+R+SQ0y+TQ5`0cQ5e0xQ7x4TQ9^7iR:Z9`T,d&s,e]uOwx!g&U*v[uOwx!g&U*vQ,_&oQ,s&zQ,|'RW-g'e-d-h3UQ-}'wQ3d-{Q3i.OR7V3X[%hg$i,q,{-f2gR0t*y^$ZV!U$c$|%R<]<^Q'U!nS)e$P*{S){$Y*vQ*O$[Y*x%g*]0s2o3VQ/V(iS/q)n/WS0i*m4kS0r*w6iQ0z+VQ4[.nQ4x/kS4{/r/sS5Q/v5dQ5V/}Q6j2hU7k3}4T4]Q8Y4|Q8u6rY9[7i7l7m7v7wQ9|8wW:U9Y9]9`9aQ:e9yU:k:V:X:YR:t:lS){$Y*vT5Q/v5dZ)y$Y)z*v/v5dQ&y!hR'{#PS,l&x'yQ2d,jR6h2cxlOwx!g!k%o&U&{'Q*v,v2k6m6t8q9v9z:b:g:pV$j['O-e!XkO[wx!g!k%o&U&{'O'Q'e*v,v-d-e-h2k3U6m6t8q9v9z:b:g:p!WhO[wx!g!k%o&U&{'O'Q'e*v,v-d-e-h2k3U6m6t8q9v9z:b:g:pR'Y!q!WkO[wx!g!k%o&U&{'O'Q'e*v,v-d-e-h2k3U6m6t8q9v9z:b:g:pR,s&zQ&{!iQ&}!jQ'Q!lR,v&|R,t&zxlOwx!g!k%o&U&{'Q*v,v2k6m6t8q9v9z:b:g:pX-g'e-d-h3U[uOwx!g&U*vQ-P'RQ-}'wS.r(T.tR3i.O[uOwx!g&U*vQ-P'RW-g'e-d-h3UT.r(T.tg-b'c-[-^-a2z2{2}3Q6{6|8zylOwx!g!k%o&U&{'Q*v,v2k6m6t8q9v9z:b:g:pb!OOaewx{!g&U*v&|$l[f!W!X!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$g$h$m%_%o&S&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:p#d%lgnp|#O$i%O%P%U%f%j%k%y&u'w'x(T*_*e*g*y+b,q,{-f-w.O.m.t.v0e1R1S1W1[2g2r5k6q;b;c;d;j;k;l;y;z;{;|<Q<R<S<T<b<c<dS'^!t'aQ-k'iQ2Y,aQ2t-UQ6f2]R8k6ej$TT$a%d%t;U;V;W;f;g;h;i;m;ni)t$X*Z;R;S;T;r;s;t;u;v;w;xj$TT$a%d%t;U;V;W;f;g;h;i;m;nh)t$X*Z;R;S;T;r;s;t;u;v;w;xS/f)Q<fV4u/g/h<P[uOwx!g&U*vQ-}'wR3i.O[uOwx!g&U*vT.r(T.t'`!YO[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pR7]3_[uOwx!g&U*vQ-}'wS.r(T.tR3i.O[pOwx!g&U*vQ%ynS-w'w.OT.m(T.tS%}o.lS+R%x4QR0x+SQ+W%{R5g0{S%|o.lS&Qq-yU+Q%x%}4QS+U%z&PS0w+R+SQ0y+TQ5e0xQ7x4TQ9^7iR:Z9``qOwx!g&U(T*v.tS%zn-wU&Pp.m.vQ+T%yT-y'w.OS'}#Q.`R.a(OT.Y'|.]S.Z'|.]Q9S7`R:R9TT6X1y8iR6Z1y#d!Pgnp|#O$i%O%P%U%f%j%k%y&u'w'x(T*_*e*g*y+b,q,{-f-w.O.m.t.v0e1R1S1W1[2g2r5k6q;b;c;d;j;k;l;y;z;{;|<Q<R<S<T<b<c<db!QOaewx{!g&U*v&}![[f!W!X!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$g$h$m%_%o&S&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:p#d!Pgnp|#O$i%O%P%U%f%j%k%y&u'w'x(T*_*e*g*y+b,q,{-f-w.O.m.t.v0e1R1S1W1[2g2r5k6q;b;c;d;j;k;l;y;z;{;|<Q<R<S<T<b<c<db!QOaewx{!g&U*v&|![[f!W!X!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|#}$P$W$Y$[$g$h$m%_%o&S&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b4k5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pk4W.n3}4R4U4V7m7o7p7r7u9c9d:]Q4[.nS7k3}4TU9[7i7m7vS:U9Y9`R:k:X#|!TO[_ewx!f!g!u!}#O#V#Z$U$V$g$n%W&U&W&[&e&h&o&z'R'b'e'w(T(e(j)o)u*v*{+a+f+y,^,p,|-P-X-d-e-h-v-{.O.k.t.v1[1]1a1n1s1u2U2n2v3U3X3s4O5t8eR4g.|Q(`#US.}(_(aS4h/O/PR8R4iQ.z(^R8P4c#|!TO[_ewx!f!g!u!}#O#V#Z$U$V$g$n%W&U&W&[&e&h&o&z'R'b'e'w(T(e(j)o)u*v*{+a+f+y,^,p,|-P-X-d-e-h-v-{.O.k.t.v1[1]1a1n1s1u2U2n2v3U3X3s4O5t8ep$y`$f$u%Z&t'c(b(i)n*i-[/s1r5u6Q8`q)S#m%{.n0{3}4R4U4V7m7o7p7r7u9c9d:]R,Z&hR6b2U'X!VO[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/d/k/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:p$q#tS%V%]'S'Z']'d'f(d(h(k(|(})W)X)Z)[)])^)_)`)a)b)c)d)p)v)}+^+l,T,X,o,z-o-p.T/Q/x0h0j0o0q1P1h2R2i2p3]3m3n4m4n4t4w4}5P5T5U5n5z6R6`6o6s6}7U7{7|8O8^8_8m8p8t8|9_9f9u9{:W:_:d:j:s$]#uS%V%]'S'Z']'d'f(k(|(})W)[)c)d)p)v)}+^+l,T,X,o,z-o-p.T/Q/x0h0j0o0q1P1h2R2i2p3]3m3n4m4n4t4w4}5P5T5U5n5z6R6`6o6s6}7U7{7|8O8^8_8m8p8t8|9_9f9u9{:W:_:d:j:s$Z#vS%V%]'S'Z']'d'f(k(|(})W)c)d)p)v)}+^+l,T,X,o,z-o-p.T/Q/x0h0j0o0q1P1h2R2i2p3]3m3n4m4n4t4w4}5P5T5U5n5z6R6`6o6s6}7U7{7|8O8^8_8m8p8t8|9_9f9u9{:W:_:d:j:s$c#yS%V%]'S'Z']'d'f(k(|(})W)Z)[)])^)c)d)p)v)}+^+l,T,X,o,z-o-p.T/Q/x0h0j0o0q1P1h2R2i2p3]3m3n4m4n4t4w4}5P5T5U5n5z6R6`6o6s6}7U7{7|8O8^8_8m8p8t8|9_9f9u9{:W:_:d:j:s'X![O[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/d/k/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pQ/W(iQ/r)nQ4|/sR9n8T']![O[aefwx{!W!X!g!k!n!r!s!v!x#X#Y#[#h#k#n#s#t#u#v#w#x#y#z#{#|$P$W$Y$[$g$h$m%_%o&S&U&Y&d&h&z&{'O'Q'R'e'l'm'|(c(e(l)q)w*m*n*q*v*w*{+]+_+m+o+p,U,W,s,v,|-d-e-h-n.W.X.]/U/X/d/k/t/v/{/}0p1T1Y1i1j1t1x2S2U2k2n2q3P3U3X3s4Y4]4b5d5o5{6i6m6p6r6t7O7Q7V7l7t7w8o8q8w8}9O9]9a9g9i9v9y9z:V:Y:`:b:g:l:pQ(n#]R/Y(nQ#fQR(z#fU%Oa;j<Sb%We$g&h(e-X1u2U2v8eQ'b!u!Q*c%O%W'b*e*k+m,U0e0f1j2z6{7O7o8z9c9g:];b;y;z<Q<R<bS*e%P%UQ*k%ZS+m&Y1YQ,U&dQ0e*gQ0f*iQ1j+pQ2z-^S6{2{2}Q7O3PQ7o4RQ8z6|S9c7p7rQ9g7tQ:]9dQ;b%fS;y;c;dS;z<c<dQ<Q;{Q<R;|T<b1S;k[[Owx!g&U*vl$e['O(Q+a,^,m,p-W-e-v.R.f.k.xl'O!k%o&{'Q,v2k6m6t8q9v9z:b:g:p^(Q#R#S#T+g3f3g3h`+a&W&[&e*{1[1]1n3sS,^&o-{Q,m&yU,p&z'R3XS-W'_2sW-e'e-d-h3US-v'w.OQ.R'{Q.f(SS.k(T.tR.x(XQ*R$^R0Q*RQ0Z*SQ5X0UQ5Y0VQ5Z0WY5[0Z5X5Y5Z8[R8[5^Q*U$_S0^*U0_R0_*VS.g(S.fS3x.g7fR7f3zQ3{.hS7d3y3|U7h3{7d9VR9V7eQ.t(TR4^.t!|_O[wx!f!g!}#O$U$n&U&W&[&e&o&z'R'e'w(T)u*v*{+a,^,p,|-P-d-e-h-v-{.O.k.t.v1[1]1n2n3U3X3s4OU$t_$w*bU$w`$f&tR*b$uU%Pa;j<Sd*f%P*g2{6|7p9d;c;{;|<cQ*g%UQ2{-^Q6|2}Q7p4RQ9d7rQ;c%fQ;{;dQ;|<dT<c1S;kS,Q&c7sR1{,QS*o%]/xR0k*oQ1^+dR5s1^U+j&X1S<SR1e+jQ+x&`Q1k+qT1q+x1kQ8f6TR9s8fQwOS&Tw&UT&Ux*vQ,e&sR2_,eW)z$Y*v/v5dR/|)zU/w)v){0oR5R/w[*z%g%h*]2h2o3VR0u*zQ,i&wR2b,iQ-h'eQ3U-dT3W-h3UQ3R-`R7S3RQ-m'jQ2Z,bT3[-m2ZQ-V'^R2u-VS%rm7[R+P%rdnOwx!g&U'w(T*v.O.tR%wnQ0|+WR5h0|Q.]'|R3p.]Q2O,SR6[2OU*s%b*};eR0n*sS1o+s0vR6O1oQ7v4TQ9Y7iU9k7v9Y:XR:X9`$O!SO[_ewx!f!g!u!}#O#V#Z$U$V$g$n%W&U&W&[&e&h&o&z'R'b'e'w(T(e(j)o)u*v*{+a+f+y,^,p,|-P-X-d-e-h-v-{.O.k.t.v.|1[1]1a1n1s1u2U2n2v3U3X3s4O5t8eR&i!SQ4d.zR8Q4dQ2V,ZR6c2VS/l)d)eR4y/l^(t#b(p(q(r/]/_4rR/`(tQ8V4pR9p8VT)f$P*{!USO[wx!g!k%o&U&{'O'Q'e,v-d-e-h2k3U6m6t8q9v9z:b:g:pj${a{$m%_+o,W1i2S5{7Q8}9i:`Y%Ve$g(e1x3sY%]f$h(l)q*qQ&l!WQ&m!XQ'S!nQ'Z!rQ']!sQ'd!vQ'f!xQ(d#XQ(h#YS(k#[+_Q(|#hQ(}#kQ)W#nQ)X#sQ)Y#tQ)Z#uQ)[#vQ)]#wQ)^#xQ)_#yQ)`#zQ)a#{Q)b#|Q)c#}S)d$P*{Q)p$WQ)v$YQ)}$[Q+^&SS+l&Y1YQ,T&dQ,X&hQ,o&zQ,z'RQ-o'lQ-p'mS.T'|.]Q/Q(cS/x)w0pS0h*m4kQ0j*nQ0o*vQ0q*wQ1P+]S1h+m+pQ2R,UQ2i,sS2p,|7VQ3]-nQ3m.WQ3n.XQ4m/UQ4n/XQ4t/dQ4w/kQ4}/tQ5P/vQ5T/{Q5U/}Q5n1TQ5z1jQ6R1tQ6`2US6o2n9OQ6s2qQ6}3PQ7U3XQ7{4YQ7|4]Q8O4bQ8^5dQ8_5oQ8m6iQ8p6pQ8t6rQ8|7OS9_7l7wQ9f7tQ9u8oQ9{8wS:W9]9aQ:_9gQ:d9yS:j:V:YR:s:lR,[&hd]Owx!g&U'w(T*v.O.t!v^[_`!f!}#O$U$f$n$u$w&W&[&e&o&t&z'R'e)u*b*{+a,^,p,|-P-d-e-h-v-{.k.v1[1]1n2n3U3X3s4O#r$}ae!u$g%O%P%U%W%Z%f&Y&d&h'b(e*e*g*i*k+m+p,U-X-^0e0f1Y1j1u2U2v2z2{2}3P4R6{6|7O7o7p7r7t8e8z9c9d9g:];b;c;d;j;k;y;z;{;|<Q<R<b<c<dQ%vnS+i&X+jW+w&`+q+x1kU,P&c,Q7sQ1s+yT5m1S<S``Owx!g&U'w*v.OS$f[-vQ$u_b%Ze$g&h(e-X1u2U2v8e!h&t!f!}#O$U$n&W&[&e&o&z'R'e(T)u*{+a,^,p,|-P-d-e-h-{.k.t.v1[1]1n2n3U3X3s4OQ'c!uS(b#V+fQ(i#ZS)n$V(jQ*i%WQ-['bQ/s)oQ1r+yQ5u1aQ6Q1sR8`5tS(Z#R3gS([#S3hV(]#T+g3fR$`Ye0Y*S0U0V0W0Z5X5Y5Z5^8[W(U#R#S#T+gQ(_#US.b(Q(XS.h(S.fQ/P(aW1z,O.`6X6ZQ3e-{Q3r._Q3y.gQ4a.xU7_3f3g3hQ7g3zR9W7fQ.i(SR3w.fT.s(T.tdgOwx!g&U&o'w*v-{.OU$i[,^-vQ&u!fQ'n!}Q'x#OQ)m$UQ*_$n`+b&W&[&e*{1[1]1n3sQ,q&zQ,{'RY-f'e-d-h3U3XS.n(T.tQ/u)uQ1R+aS2g,p-eS2r,|-PS3}.k.vQ6q2nR7m4Od]Owx!g&U'w(T*v.O.t!v^[_`!f!}#O$U$f$n$u$w&W&[&e&o&t&z'R'e)u*b*{+a,^,p,|-P-d-e-h-v-{.k.v1[1]1n2n3U3X3s4OR%vnQ4T.nQ7i3}Q7q4RQ7y4UQ7z4VQ9`7mU9b7o7p7rQ9j7uS:[9c9dR:m:]Z+t&[&e*{1[3spzOnpwx!g%y&U'w(T*v-w.O.m.t.v[%Qa%f1S;j;k<SU%Ye%j1[Q%gg^&f{|%k1W5k;l<TQ'v#OQ*]$ib*d%O%P%U;b;c;d<b<c<dQ,g&uQ.P'xQ0c*_[0d*e*g;y;z;{;|Q0s*yQ1U+bQ2h,qQ2o,{S3V-f2gU5a0e<Q<RQ5l1RQ6v2rR8s6qQ,S&cR9e7sS1y,O.`Q8h6XR8i6Z[%`f$h(l)q)w0pR0l*qR+e&WQ+d&WR5r1]S&Zy+}Q*l%ZU+k&X1S<SS+r&[1[W+u&]1W5k<TQ-q'nQ/p)mS0g*i*kQ1Z+bQ1f+jQ5O/uQ5b0fQ5j1RQ6P1rR8c6QR6U1uYvOwx&U*vR&v!gW%ig,q,{-fT*^$i2gT)|$Y*v[uOwx!g&U*vQ'P!kQ+O%oQ,u&{Q,y'QQ2l,vQ6l2kQ8n6mQ8v6tQ9x8qQ:c9vQ:f9zQ:o:bQ:q:gR:u:pxlOwx!g!k%o&U&{'Q*v,v2k6m6t8q9v9z:b:g:pU$j['O-eX-g'e-d-h3UQ-c'cR2y-[S-`'c-[Q2|-^Q3S-aU6z2z2{2}Q7R3QS8y6{6|R9}8zQ'`!tR-Z'a[rOwx!g&U*vS-x'w.OT.o(T.tR+X%{[sOwx!g&U*vS-z'w.OT.p(T.t[tOwx!g&U*vT.q(T.tT.['|.]X%cf%m0p1YQ/O(_R4i/PR.{(^R(g#XQ(w#bU/[(p(q(rS4o/]/_R8X4rR/_(rR4q/^",
        nodeNames: `⚠ RawString > MacroName LineComment BlockComment PreprocDirective #include String EscapeSequence SystemLibString Identifier ) ( ArgumentList ConditionalExpression AssignmentExpression CallExpression PrimitiveType FieldExpression FieldIdentifier DestructorName TemplateMethod ScopedFieldIdentifier NamespaceIdentifier TemplateType TypeIdentifier ScopedTypeIdentifier ScopedNamespaceIdentifier :: NamespaceIdentifier TypeIdentifier TemplateArgumentList < TypeDescriptor const volatile restrict _Atomic mutable constexpr constinit consteval StructSpecifier struct MsDeclspecModifier __declspec Attribute AttributeName Identifier AttributeArgs { } [ ] UpdateOp ArithOp ArithOp ArithOp LogicOp BitOp BitOp BitOp CompareOp CompareOp CompareOp > CompareOp BitOp UpdateOp , Number CharLiteral AttributeArgs VirtualSpecifier BaseClassClause Access virtual FieldDeclarationList FieldDeclaration extern static register inline thread_local AttributeSpecifier __attribute__ PointerDeclarator MsBasedModifier __based MsPointerModifier FunctionDeclarator ParameterList ParameterDeclaration PointerDeclarator FunctionDeclarator Noexcept noexcept RequiresClause requires True False ParenthesizedExpression CommaExpression LambdaExpression LambdaCaptureSpecifier TemplateParameterList OptionalParameterDeclaration TypeParameterDeclaration typename class VariadicParameterDeclaration VariadicDeclarator ReferenceDeclarator OptionalTypeParameterDeclaration VariadicTypeParameterDeclaration TemplateTemplateParameterDeclaration template AbstractFunctionDeclarator AbstractPointerDeclarator AbstractArrayDeclarator AbstractParenthesizedDeclarator AbstractReferenceDeclarator ThrowSpecifier throw TrailingReturnType CompoundStatement FunctionDefinition MsCallModifier TryStatement try CatchClause catch LinkageSpecification Declaration InitDeclarator InitializerList InitializerPair SubscriptDesignator FieldDesignator ExportDeclaration export ImportDeclaration import ModuleName PartitionName HeaderName CaseStatement case default LabeledStatement StatementIdentifier ExpressionStatement IfStatement if ConditionClause Declaration else SwitchStatement switch DoStatement do while WhileStatement ForStatement for ReturnStatement return BreakStatement break ContinueStatement continue GotoStatement goto CoReturnStatement co_return CoYieldStatement co_yield AttributeStatement ForRangeLoop AliasDeclaration using TypeDefinition typedef PointerDeclarator FunctionDeclarator ArrayDeclarator ParenthesizedDeclarator ThrowStatement NamespaceDefinition namespace ScopedIdentifier Identifier OperatorName operator ArithOp BitOp CompareOp LogicOp new delete co_await ConceptDefinition concept UsingDeclaration enum StaticAssertDeclaration static_assert ConcatenatedString TemplateDeclaration FriendDeclaration friend union FunctionDefinition ExplicitFunctionSpecifier explicit FieldInitializerList FieldInitializer DefaultMethodClause DeleteMethodClause FunctionDefinition OperatorCast operator TemplateInstantiation FunctionDefinition FunctionDefinition Declaration ModuleDeclaration module RequiresExpression RequirementList SimpleRequirement TypeRequirement CompoundRequirement ReturnTypeRequirement ConstraintConjuction LogicOp ConstraintDisjunction LogicOp ArrayDeclarator ParenthesizedDeclarator ReferenceDeclarator TemplateFunction OperatorName StructuredBindingDeclarator ArrayDeclarator ParenthesizedDeclarator ReferenceDeclarator BitfieldClause FunctionDefinition FunctionDefinition Declaration FunctionDefinition Declaration AccessSpecifier UnionSpecifier ClassSpecifier EnumSpecifier SizedTypeSpecifier TypeSize EnumeratorList Enumerator DependentType Decltype decltype auto PlaceholderTypeSpecifier ParameterPackExpansion ParameterPackExpansion FieldIdentifier PointerExpression SubscriptExpression BinaryExpression ArithOp LogicOp LogicOp BitOp UnaryExpression LogicOp BitOp UpdateExpression CastExpression SizeofExpression sizeof CoAwaitExpression CompoundLiteralExpression NULL NewExpression new NewDeclarator DeleteExpression delete ParameterPackExpansion nullptr this UserDefinedLiteral ParamPack #define PreprocArg #if #ifdef #ifndef #else #endif #elif PreprocDirectiveName Macro Program`,
        maxTerm: 433,
        nodeProps: [
            [`group`, -35, 1, 8, 11, 15, 16, 17, 19, 71, 72, 100, 101, 102, 104, 191, 208, 229, 242, 243, 270, 271, 272, 277, 280, 281, 282, 284, 285, 286, 287, 290, 292, 293, 294, 295, 296, `Expression`, -13, 18, 25, 26, 27, 43, 255, 256, 257, 258, 262, 263, 265, 266, `Type`, -19, 126, 129, 147, 150, 152, 153, 158, 160, 163, 164, 166, 168, 170, 172, 174, 176, 178, 179, 188, `Statement`],
            [`isolate`, -4, 4, 5, 8, 10, ``],
            [`openedBy`, 12, `(`, 52, `{`, 54, `[`],
            [`closedBy`, 13, `)`, 51, `}`, 53, `]`]
        ],
        propSources: [bx],
        skippedNodes: [0, 3, 4, 5, 6, 7, 10, 297, 298, 299, 300, 301, 302, 303, 304, 305, 306, 308, 349, 350],
        repeatNodeCount: 43,
        tokenData: "&AbMfR!UOX$eXY/]YZ5gZ]$e]^1g^p$epq/]qr5}rs8Zst:Ttu$euv!AWvw!Cbwx!Eqxy!Flyz!Gmz{!Hn{|!Iw|}!LX}!O!MY!O!P# m!P!Q#8a!Q!R#@T!R![$'k![!]$@f!]!^$Bn!^!_$Co!_!`%C`!`!a%Dg!a!b%HP!b!c$e!c!n%IQ!n!o%Jl!o!w%IQ!w!x%Jl!x!}%IQ!}#O%Mx#O#P& }#P#Q&3[#Q#R&5a#R#S%IQ#S#T$e#T#i%IQ#i#j&6j#j#o%IQ#o#p&8[#p#q&9]#q#r&;o#r#s&<p#s;'S$e;'S;=`/V<%lO$e,j$n[)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$e,f%kY)d`'f,UOY%dZw%dwx&Zx!P%d!P!Q(z!Q#O%d#O#P'b#P;'S%d;'S;=`*g<%lO%d,U&`W'f,UOY&ZZ!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&Z,U&{TOz&Z{!P&Z!Q;'S&Z;'S;=`'[<%lO&Z,U'_P;=`<%l&Z,U'gZ'f,UOY&ZYZ&ZZ]&Z]^(Y^!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&Z,U(_X'f,UOY&ZYZ&ZZ!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&Z,f)P])d`OY%dYZ&ZZw%dwx&Zxz%dz{)x{!P%d!P!Q)x!Q#O%d#O#P&Z#P;'S%d;'S;=`*g<%lO%d`)}U)d`OY)xZw)xx#O)x#P;'S)x;'S;=`*a<%lO)x`*dP;=`<%l)x,f*jP;=`<%l%d,Y*tY(wS'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q#O*m#O#P'b#P;'S*m;'S;=`-P<%lO*m,Y+i](wSOY*mYZ&ZZr*mrs&Zsz*mz{,b{!P*m!P!Q,b!Q#O*m#O#P&Z#P;'S*m;'S;=`-P<%lO*mS,gU(wSOY,bZr,bs#O,b#P;'S,b;'S;=`,y<%lO,bS,|P;=`<%l,b,Y-SP;=`<%l*m,j-^_)d`(wSOY$eYZ&ZZr$ers%dsw$ewx*mxz$ez{.]{!P$e!P!Q.]!Q#O$e#O#P&Z#P;'S$e;'S;=`/V<%lO$ed.dX)d`(wSOY.]Zr.]rs)xsw.]wx,bx#O.]#P;'S.];'S;=`/P<%lO.]d/SP;=`<%l.],j/YP;=`<%l$eMf/jb)d`(wS(p<`'f,U*c1pOX$eXY/]YZ0rZ]$e]^1g^p$epq/]qr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P2z#P;'S$e;'S;=`/V<%lO$e<`0wT(p<`XY0rYZ0r]^0rpq0r#O#P1W<`1ZQYZ0r]^1a<`1dPYZ0rGz1rb)d`(wS(p<`'f,UOX$eXY1gYZ0rZ]$e]^1g^p$epq1gqr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P2z#P;'S$e;'S;=`/V<%lO$eGf3PZ'f,UOY&ZYZ3rZ]&Z]^4u^!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&ZGf3y^(p<`'f,UOX&ZXY3rYZ0rZ]&Z]^3r^p&Zpq3rq!P&Z!P!Q&x!Q#O&Z#O#P2z#P;'S&Z;'S;=`'[<%lO&ZGf4zX'f,UOY&ZYZ3rZ!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&ZMQ5nT*`1p(p<`XY0rYZ0r]^0rpq0r#O#P1WF`6[^%^#t'QQ)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!_$e!_!`7W!`#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`7e[%]#t!a8O)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eKz8f[)d`(uS(v=j'f,UOY%dZr%drs9[sw%dwx&Zx!P%d!P!Q(z!Q#O%d#O#P'b#P;'S%d;'S;=`*g<%lO%d/[9eY*P#t)d`'f,UOY%dZw%dwx&Zx!P%d!P!Q(z!Q#O%d#O#P'b#P;'S%d;'S;=`*g<%lO%dGz:^h)d`(wS'f,UOX$eXY:TZp$epq:Tqr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!c$e!c!};x!}#O$e#O#P'b#P#T$e#T#W;x#W#X=`#X#YFz#Y#];x#]#^!)O#^#o;x#o;'S$e;'S;=`/V<%lO$eGz<Tc)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#o;x#o;'S$e;'S;=`/V<%lO$eGz=ke)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#X;x#X#Y>|#Y#o;x#o;'S$e;'S;=`/V<%lO$eGz?Xe)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#Y;x#Y#Z@j#Z#o;x#o;'S$e;'S;=`/V<%lO$eGz@ue)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#];x#]#^BW#^#o;x#o;'S$e;'S;=`/V<%lO$eGzBce)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#b;x#b#cCt#c#o;x#o;'S$e;'S;=`/V<%lO$eGzDPe)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#X;x#X#YEb#Y#o;x#o;'S$e;'S;=`/V<%lO$eGzEoc)d`(wS'e<`'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#o;x#o;'S$e;'S;=`/V<%lO$eGzGVg)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#`;x#`#aHn#a#b;x#b#c!!n#c#o;x#o;'S$e;'S;=`/V<%lO$eGzHyg)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#];x#]#^Jb#^#g;x#g#hMh#h#o;x#o;'S$e;'S;=`/V<%lO$eGzJme)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#Y;x#Y#ZLO#Z#o;x#o;'S$e;'S;=`/V<%lO$eGzL]c)d`(wS'f,U'l<`'m<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#o;x#o;'S$e;'S;=`/V<%lO$eGzMse)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#X;x#X#Y! U#Y#o;x#o;'S$e;'S;=`/V<%lO$eGz! cc)d`(wS'j<`'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#o;x#o;'S$e;'S;=`/V<%lO$eGz!!ye)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#W;x#W#X!$[#X#o;x#o;'S$e;'S;=`/V<%lO$eGz!$ge)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#];x#]#^!%x#^#o;x#o;'S$e;'S;=`/V<%lO$eGz!&Te)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#Y;x#Y#Z!'f#Z#o;x#o;'S$e;'S;=`/V<%lO$eGz!'sc)d`(wS'f,U'k<`'m<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#o;x#o;'S$e;'S;=`/V<%lO$eGz!)Zg)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#Y;x#Y#Z!*r#Z#b;x#b#c!7l#c#o;x#o;'S$e;'S;=`/V<%lO$eGz!+Pg)d`(wS'g<`'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#W;x#W#X!,h#X#b;x#b#c!1[#c#o;x#o;'S$e;'S;=`/V<%lO$eGz!,se)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#X;x#X#Y!.U#Y#o;x#o;'S$e;'S;=`/V<%lO$eGz!.ae)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#Y;x#Y#Z!/r#Z#o;x#o;'S$e;'S;=`/V<%lO$eGz!0Pc)d`(wS'h<`'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#o;x#o;'S$e;'S;=`/V<%lO$eGz!1ge)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#W;x#W#X!2x#X#o;x#o;'S$e;'S;=`/V<%lO$eGz!3Te)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#X;x#X#Y!4f#Y#o;x#o;'S$e;'S;=`/V<%lO$eGz!4qe)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#Y;x#Y#Z!6S#Z#o;x#o;'S$e;'S;=`/V<%lO$eGz!6ac)d`(wS'i<`'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#o;x#o;'S$e;'S;=`/V<%lO$eGz!7we)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#V;x#V#W!9Y#W#o;x#o;'S$e;'S;=`/V<%lO$eGz!9ee)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#`;x#`#a!:v#a#o;x#o;'S$e;'S;=`/V<%lO$eGz!;Re)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#i;x#i#j!<d#j#o;x#o;'S$e;'S;=`/V<%lO$eGz!<oe)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#W;x#W#X!>Q#X#o;x#o;'S$e;'S;=`/V<%lO$eGz!>]e)d`(wS'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#X;x#X#Y!?n#Y#o;x#o;'S$e;'S;=`/V<%lO$eGz!?{c)d`(wSV<`'f,U'm<`OY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![;x![!c$e!c!};x!}#O$e#O#P'b#P#R$e#R#S;x#S#T$e#T#o;x#o;'S$e;'S;=`/V<%lO$eF`!Ae^)d`(wS%Z#t![8O'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!_$e!_!`!Ba!`#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`!Bl[!g:t)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`!Co_)^8O)d`(wS%[#t'f,UOY$eZr$ers%dsv$evw!Dnwx*mx!P$e!P!Q-V!Q!_$e!_!`!Ba!`#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`!D{[)]8O%^#t)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eCb!E|Y)bW(wS)c8O'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q#O*m#O#P'b#P;'S*m;'S;=`-P<%lO*mLS!Fw[)d`(wS]Kn'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$e-^!Gx[[r)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`!H{^)Z8O)d`(wS%Z#t'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!_$e!_!`!Ba!`#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`!JU`)d`(wS%Z#t!Y8O'f,UOY$eZr$ers%dsw$ewx*mx{$e{|!KW|!P$e!P!Q-V!Q!_$e!_!`!Ba!`#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`!Kc[)d`!X:t(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eCr!Ld[!h8W)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`!Mga)d`(wS%Z#t!Y8O'f,UOY$eZr$ers%dsw$ewx*mx}$e}!O!KW!O!P$e!P!Q-V!Q!_$e!_!`!Ba!`!a!Nl!a#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`!Nw[)O:t)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eCr# x^)d`(wS'f,U(}8OOY$eZr$ers%dsw$ewx*mx!O$e!O!P#!t!P!Q-V!Q![#$w![#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eCr#!}])d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!O$e!O!P##v!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eCr#$R[)a8W)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eCj#%So)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx#'Tx!P$e!P!Q-V!Q![#$w![!g$e!g!h#1O!h!i#6j!i!n$e!n!o#6j!o!r$e!r!s#1O!s!w$e!w!x#6j!x#O$e#O#P'b#P#X$e#X#Y#1O#Y#Z#6j#Z#`$e#`#a#6j#a#d$e#d#e#1O#e#i$e#i#j#6j#j;'S$e;'S;=`/V<%lO$eCY#'[Z(wS'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q![#'}![#O*m#O#P'b#P;'S*m;'S;=`-P<%lO*mCY#(Wo(wS!i8O'f,UOY*mZr*mrs&Zsw*mwx#'Tx!P*m!P!Q+d!Q![#'}![!g*m!g!h#*X!h!i#/a!i!n*m!n!o#/a!o!r*m!r!s#*X!s!w*m!w!x#/a!x#O*m#O#P'b#P#X*m#X#Y#*X#Y#Z#/a#Z#`*m#`#a#/a#a#d*m#d#e#*X#e#i*m#i#j#/a#j;'S*m;'S;=`-P<%lO*mCY#*bm(wS!i8O'f,UOY*mZr*mrs&Zs{*m{|#,]|}*m}!O#,]!O!P*m!P!Q+d!Q![#-c![!c*m!c!h#-c!h!i#-c!i!n*m!n!o#/a!o!w*m!w!x#/a!x#O*m#O#P'b#P#T*m#T#Y#-c#Y#Z#-c#Z#`*m#`#a#/a#a#i*m#i#j#/a#j;'S*m;'S;=`-P<%lO*mCY#,d_(wS'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q![#-c![!c*m!c!i#-c!i#O*m#O#P'b#P#T*m#T#Z#-c#Z;'S*m;'S;=`-P<%lO*mCY#-lk(wS!i8O'f,UOY*mZr*mrs&Zsw*mwx#,]x!P*m!P!Q+d!Q![#-c![!c*m!c!h#-c!h!i#-c!i!n*m!n!o#/a!o!w*m!w!x#/a!x#O*m#O#P'b#P#T*m#T#Y#-c#Y#Z#-c#Z#`*m#`#a#/a#a#i*m#i#j#/a#j;'S*m;'S;=`-P<%lO*mCY#/jf(wS!i8O'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q!h*m!h!i#/a!i!n*m!n!o#/a!o!w*m!w!x#/a!x#O*m#O#P'b#P#Y*m#Y#Z#/a#Z#`*m#`#a#/a#a#i*m#i#j#/a#j;'S*m;'S;=`-P<%lO*mCj#1Zo)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx*mx{$e{|#3[|}$e}!O#3[!O!P$e!P!Q-V!Q![#4j![!c$e!c!h#4j!h!i#4j!i!n$e!n!o#6j!o!w$e!w!x#6j!x#O$e#O#P'b#P#T$e#T#Y#4j#Y#Z#4j#Z#`$e#`#a#6j#a#i$e#i#j#6j#j;'S$e;'S;=`/V<%lO$eCj#3ea)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![#4j![!c$e!c!i#4j!i#O$e#O#P'b#P#T$e#T#Z#4j#Z;'S$e;'S;=`/V<%lO$eCj#4uk)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx#,]x!P$e!P!Q-V!Q![#4j![!c$e!c!h#4j!h!i#4j!i!n$e!n!o#6j!o!w$e!w!x#6j!x#O$e#O#P'b#P#T$e#T#Y#4j#Y#Z#4j#Z#`$e#`#a#6j#a#i$e#i#j#6j#j;'S$e;'S;=`/V<%lO$eCj#6uh)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!h$e!h!i#6j!i!n$e!n!o#6j!o!w$e!w!x#6j!x#O$e#O#P'b#P#Y$e#Y#Z#6j#Z#`$e#`#a#6j#a#i$e#i#j#6j#j;'S$e;'S;=`/V<%lO$eMf#8la)d`(wS%Z#t![8OOY$eYZ&ZZr$ers%dsw$ewx*mxz$ez{#9q{!P$e!P!Q#:g!Q!_$e!_!`!Ba!`#O$e#O#P&Z#P;'S$e;'S;=`/V<%lO$eMf#9zX)d`(wS(qMQOY.]Zr.]rs)xsw.]wx,bx#O.]#P;'S.];'S;=`/P<%lO.]Mf#:pY)d`(wSSMQOY#:gZr#:grs#;`sw#:gwx#?Wx#O#:g#O#P#<h#P;'S#:g;'S;=`#?}<%lO#:gMb#;gW)d`SMQOY#;`Zw#;`wx#<Px#O#;`#O#P#<h#P;'S#;`;'S;=`#?Q<%lO#;`MQ#<UUSMQOY#<PZ#O#<P#O#P#<h#P;'S#<P;'S;=`#>z<%lO#<PMQ#<mUSMQOY#<PZ#O#<P#O#P#=P#P;'S#<P;'S;=`#>z<%lO#<PMQ#=UYSMQOY#<PZ#O#<P#O#P#=P#P#b#<P#b#c#<P#c#f#<P#f#g#=t#g;'S#<P;'S;=`#>z<%lO#<PMQ#=yUSMQOY#<PZ#O#<P#O#P#>]#P;'S#<P;'S;=`#>z<%lO#<PMQ#>bWSMQOY#<PZ#O#<P#O#P#=P#P#b#<P#b#c#<P#c;'S#<P;'S;=`#>z<%lO#<PMQ#>}P;=`<%l#<PMb#?TP;=`<%l#;`MU#?_W(wSSMQOY#?WZr#?Wrs#<Ps#O#?W#O#P#<h#P;'S#?W;'S;=`#?w<%lO#?WMU#?zP;=`<%l#?WMf#@QP;=`<%l#:gCj#@`t)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx#Bpx!O$e!O!P#NV!P!Q-V!Q![$'k![!g$e!g!h#1O!h!i#6j!i!n$e!n!o#6j!o!r$e!r!s#1O!s!w$e!w!x#6j!x#O$e#O#P'b#P#U$e#U#V$)z#V#X$e#X#Y#1O#Y#Z#6j#Z#`$e#`#a#6j#a#d$e#d#e#1O#e#i$e#i#j#6j#j#l$e#l#m$<_#m;'S$e;'S;=`/V<%lO$eCY#BwZ(wS'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q![#Cj![#O*m#O#P'b#P;'S*m;'S;=`-P<%lO*mCY#Csp(wS!i8O'f,UOY*mZr*mrs&Zsw*mwx#Bpx!O*m!O!P#Ew!P!Q+d!Q![#Cj![!g*m!g!h#*X!h!i#/a!i!n*m!n!o#/a!o!r*m!r!s#*X!s!w*m!w!x#/a!x#O*m#O#P'b#P#X*m#X#Y#*X#Y#Z#/a#Z#`*m#`#a#/a#a#d*m#d#e#*X#e#i*m#i#j#/a#j;'S*m;'S;=`-P<%lO*mCY#FQo(wS!i8O'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q![#HR![!c*m!c!g#HR!g!h#Ki!h!i#HR!i!n*m!n!o#/a!o!r*m!r!s#*X!s!w*m!w!x#/a!x#O*m#O#P'b#P#T*m#T#X#HR#X#Y#Ki#Y#Z#HR#Z#`*m#`#a#/a#a#d*m#d#e#*X#e#i*m#i#j#/a#j;'S*m;'S;=`-P<%lO*mCY#H[q(wS!i8O'f,UOY*mZr*mrs&Zsw*mwx#Jcx!P*m!P!Q+d!Q![#HR![!c*m!c!g#HR!g!h#Ki!h!i#HR!i!n*m!n!o#/a!o!r*m!r!s#*X!s!w*m!w!x#/a!x#O*m#O#P'b#P#T*m#T#X#HR#X#Y#Ki#Y#Z#HR#Z#`*m#`#a#/a#a#d*m#d#e#*X#e#i*m#i#j#/a#j;'S*m;'S;=`-P<%lO*mCY#Jj_(wS'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q![#HR![!c*m!c!i#HR!i#O*m#O#P'b#P#T*m#T#Z#HR#Z;'S*m;'S;=`-P<%lO*mCY#Kru(wS!i8O'f,UOY*mZr*mrs&Zsw*mwx#Jcx{*m{|#,]|}*m}!O#,]!O!P*m!P!Q+d!Q![#HR![!c*m!c!g#HR!g!h#Ki!h!i#HR!i!n*m!n!o#/a!o!r*m!r!s#*X!s!w*m!w!x#/a!x#O*m#O#P'b#P#T*m#T#X#HR#X#Y#Ki#Y#Z#HR#Z#`*m#`#a#/a#a#d*m#d#e#*X#e#i*m#i#j#/a#j;'S*m;'S;=`-P<%lO*mCj#Nbq)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![$!i![!c$e!c!g$!i!g!h$${!h!i$!i!i!n$e!n!o#6j!o!r$e!r!s#1O!s!w$e!w!x#6j!x#O$e#O#P'b#P#T$e#T#X$!i#X#Y$${#Y#Z$!i#Z#`$e#`#a#6j#a#d$e#d#e#1O#e#i$e#i#j#6j#j;'S$e;'S;=`/V<%lO$eCj$!tq)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx#Jcx!P$e!P!Q-V!Q![$!i![!c$e!c!g$!i!g!h$${!h!i$!i!i!n$e!n!o#6j!o!r$e!r!s#1O!s!w$e!w!x#6j!x#O$e#O#P'b#P#T$e#T#X$!i#X#Y$${#Y#Z$!i#Z#`$e#`#a#6j#a#d$e#d#e#1O#e#i$e#i#j#6j#j;'S$e;'S;=`/V<%lO$eCj$%Wu)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx#Jcx{$e{|#3[|}$e}!O#3[!O!P$e!P!Q-V!Q![$!i![!c$e!c!g$!i!g!h$${!h!i$!i!i!n$e!n!o#6j!o!r$e!r!s#1O!s!w$e!w!x#6j!x#O$e#O#P'b#P#T$e#T#X$!i#X#Y$${#Y#Z$!i#Z#`$e#`#a#6j#a#d$e#d#e#1O#e#i$e#i#j#6j#j;'S$e;'S;=`/V<%lO$eCj$'vp)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx#Bpx!O$e!O!P#NV!P!Q-V!Q![$'k![!g$e!g!h#1O!h!i#6j!i!n$e!n!o#6j!o!r$e!r!s#1O!s!w$e!w!x#6j!x#O$e#O#P'b#P#X$e#X#Y#1O#Y#Z#6j#Z#`$e#`#a#6j#a#d$e#d#e#1O#e#i$e#i#j#6j#j;'S$e;'S;=`/V<%lO$eCj$*T_)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!O$e!O!P$+S!P!Q-V!Q!R$,U!R![$'k![#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eCj$+]])d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![#$w![#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eCj$,at)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx#Bpx!O$e!O!P#NV!P!Q-V!Q![$'k![!g$e!g!h#1O!h!i#6j!i!n$e!n!o#6j!o!r$e!r!s#1O!s!w$e!w!x#6j!x#O$e#O#P'b#P#U$e#U#V$.q#V#X$e#X#Y#1O#Y#Z#6j#Z#`$e#`#a#6j#a#d$e#d#e#1O#e#i$e#i#j#6j#j#l$e#l#m$/s#m;'S$e;'S;=`/V<%lO$eCj$.z])d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![$'k![#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eCj$/|a)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![$1R![!c$e!c!i$1R!i#O$e#O#P'b#P#T$e#T#Z$1R#Z;'S$e;'S;=`/V<%lO$eCj$1^r)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx$3hx!O$e!O!P#NV!P!Q-V!Q![$1R![!c$e!c!g$1R!g!h$9o!h!i$1R!i!n$e!n!o#6j!o!r$e!r!s#1O!s!w$e!w!x#6j!x#O$e#O#P'b#P#T$e#T#X$1R#X#Y$9o#Y#Z$1R#Z#`$e#`#a#6j#a#d$e#d#e#1O#e#i$e#i#j#6j#j;'S$e;'S;=`/V<%lO$eCY$3o_(wS'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q![$4n![!c*m!c!i$4n!i#O*m#O#P'b#P#T*m#T#Z$4n#Z;'S*m;'S;=`-P<%lO*mCY$4wr(wS!i8O'f,UOY*mZr*mrs&Zsw*mwx$3hx!O*m!O!P#Ew!P!Q+d!Q![$4n![!c*m!c!g$4n!g!h$7R!h!i$4n!i!n*m!n!o#/a!o!r*m!r!s#*X!s!w*m!w!x#/a!x#O*m#O#P'b#P#T*m#T#X$4n#X#Y$7R#Y#Z$4n#Z#`*m#`#a#/a#a#d*m#d#e#*X#e#i*m#i#j#/a#j;'S*m;'S;=`-P<%lO*mCY$7[u(wS!i8O'f,UOY*mZr*mrs&Zsw*mwx$3hx{*m{|#,]|}*m}!O#,]!O!P#Ew!P!Q+d!Q![$4n![!c*m!c!g$4n!g!h$7R!h!i$4n!i!n*m!n!o#/a!o!r*m!r!s#*X!s!w*m!w!x#/a!x#O*m#O#P'b#P#T*m#T#X$4n#X#Y$7R#Y#Z$4n#Z#`*m#`#a#/a#a#d*m#d#e#*X#e#i*m#i#j#/a#j;'S*m;'S;=`-P<%lO*mCj$9zu)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx$3hx{$e{|#3[|}$e}!O#3[!O!P#NV!P!Q-V!Q![$1R![!c$e!c!g$1R!g!h$9o!h!i$1R!i!n$e!n!o#6j!o!r$e!r!s#1O!s!w$e!w!x#6j!x#O$e#O#P'b#P#T$e#T#X$1R#X#Y$9o#Y#Z$1R#Z#`$e#`#a#6j#a#d$e#d#e#1O#e#i$e#i#j#6j#j;'S$e;'S;=`/V<%lO$eCj$<hc)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!O$e!O!P$+S!P!Q-V!Q!R$=s!R![$1R![!c$e!c!i$1R!i#O$e#O#P'b#P#T$e#T#Z$1R#Z;'S$e;'S;=`/V<%lO$eCj$>Ov)d`(wS!i8O'f,UOY$eZr$ers%dsw$ewx$3hx!O$e!O!P#NV!P!Q-V!Q![$1R![!c$e!c!g$1R!g!h$9o!h!i$1R!i!n$e!n!o#6j!o!r$e!r!s#1O!s!w$e!w!x#6j!x#O$e#O#P'b#P#T$e#T#U$1R#U#V$1R#V#X$1R#X#Y$9o#Y#Z$1R#Z#`$e#`#a#6j#a#d$e#d#e#1O#e#i$e#i#j#6j#j#l$e#l#m$/s#m;'S$e;'S;=`/V<%lO$eGz$@q^(|9b)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![$e![!]$Am!]#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eFh$Ax[m:|)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eCj$By[)`8O)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eM^$C|aq8O%]#t)d`(wS'f,UOY$ERYZ$FZZr$ERrs$Fxsw$ERwx%4^x!P$ER!P!Q%8|!Q!^$ER!^!_%=a!_!`%?z!`!a%B_!a#O$ER#O#P%.w#P;'S$ER;'S;=`%=Z<%lO$ER3h$E[_)d`(wS'f,UOY$ERYZ$FZZr$ERrs$Fxsw$ERwx%4^x!P$ER!P!Q%8|!Q!`$ER!`!a%<W!a#O$ER#O#P%.w#P;'S$ER;'S;=`%=Z<%lO$ER!b$F^TO!`$FZ!`!a$Fm!a;'S$FZ;'S;=`$Fr<%lO$FZ!b$FrO$W!b!b$FuP;=`<%l$FZ3d$GP])d`'f,UOY$FxYZ$FZZw$Fxwx$Gxx!P$Fx!P!Q%0n!Q!`$Fx!`!a%3]!a#O$Fx#O#P%.w#P;'S$Fx;'S;=`%4W<%lO$Fx3S$G}Z'f,UOY$GxYZ$FZZ!P$Gx!P!Q$Hp!Q!`$Gx!`!a%$S!a#O$Gx#O#P%.w#P;'S$Gx;'S;=`%0h<%lO$Gx3S$Hs]OY$GxYZ$IlZz$Gxz{$Mo{!P$Gx!P!Q$Mo!Q!`$Gx!`!a%$S!a#O$Gx#O#P%$u#P;'S$Gx;'S;=`%0h<%lO$Gx-h$IqZ'f,UOY$IlYZ$FZZ!P$Il!P!Q$Jd!Q!`$Il!`!a$KS!a#O$Il#O#P$Ky#P;'S$Il;'S;=`$Ks<%lO$Il-h$JgXOz$Ilz{$FZ{!P$Il!P!Q$FZ!Q!`$Il!`!a$KS!a;'S$Il;'S;=`$Ks<%lO$Il-h$KZW$W!b'f,UOY&ZZ!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&Z-h$KvP;=`<%l$Il-h$LO]'f,UOY$IlYZ$IlZ]$Il]^$Lw^!P$Il!P!Q$Jd!Q!`$Il!`!a$KS!a#O$Il#O#P$Ky#P;'S$Il;'S;=`$Ks<%lO$Il-h$L|Z'f,UOY$IlYZ$IlZ!P$Il!P!Q$Jd!Q!`$Il!`!a$KS!a#O$Il#O#P$Ky#P;'S$Il;'S;=`$Ks<%lO$Il'|$MrXOY$MoYZ$FZZ!`$Mo!`!a$N_!a#O$Mo#O#P$Nf#P;'S$Mo;'S;=`%#|<%lO$Mo'|$NfO$W!bY&j'|$NiUO!`$Mo!`!a$N{!a;'S$Mo;'S;=`%#^;=`<%l% j<%lO$Mo'|% QW$W!bOY% jZ!`% j!`!a%!V!a#O% j#O#P%![#P;'S% j;'S;=`%#W<%lO% j&j% mWOY% jZ!`% j!`!a%!V!a#O% j#O#P%![#P;'S% j;'S;=`%#W<%lO% j&j%![OY&j&j%!_RO;'S% j;'S;=`%!h;=`O% j&j%!kXOY% jZ!`% j!`!a%!V!a#O% j#O#P%![#P;'S% j;'S;=`%#W;=`<%l% j<%lO% j&j%#ZP;=`<%l% j'|%#aXOY% jZ!`% j!`!a%!V!a#O% j#O#P%![#P;'S% j;'S;=`%#W;=`<%l$Mo<%lO% j'|%$PP;=`<%l$Mo3S%$]W$W!bY&j'f,UOY&ZZ!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&Z3S%$z['f,UOY$GxYZ$MoZ!P$Gx!P!Q$Hp!Q!`$Gx!`!a%%p!a#O$Gx#O#P%-R#P;'S$Gx;'S;=`%/x;=`<%l% j<%lO$Gx3S%%wY$W!b'f,UOY%&gZ!P%&g!P!Q%'[!Q!`%&g!`!a%(W!a#O%&g#O#P%+b#P;'S%&g;'S;=`%,{<%lO%&g1p%&lY'f,UOY%&gZ!P%&g!P!Q%'[!Q!`%&g!`!a%(W!a#O%&g#O#P%+b#P;'S%&g;'S;=`%,{<%lO%&g1p%'_]OY%&gYZ&ZZz%&gz{% j{!P%&g!P!Q% j!Q!`%&g!`!a%(W!a#O%&g#O#P%(w#P;'S%&g;'S;=`%,{<%lO%&g1p%(_WY&j'f,UOY&ZZ!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&Z1p%(|Y'f,UOY%&gYZ% jZ!P%&g!P!Q%'[!Q#O%&g#O#P%)l#P;'S%&g;'S;=`%,];=`<%l% j<%lO%&g1p%)q]'f,UOY%&gYZ&ZZ]%&g]^%*j^!P%&g!P!Q%'[!Q!`%&g!`!a%(W!a#O%&g#O#P%+b#P;'S%&g;'S;=`%,{<%lO%&g1p%*oZ'f,UOY%&gYZ&ZZ!P%&g!P!Q%'[!Q!`%&g!`!a%(W!a#O%&g#O#P%+b#P;'S%&g;'S;=`%,{<%lO%&g1p%+g['f,UOY%&gYZ%&gZ]%&g]^%*j^!P%&g!P!Q%'[!Q#O%&g#O#P%)l#P;'S%&g;'S;=`%,];=`<%l% j<%lO%&g1p%,`XOY% jZ!`% j!`!a%!V!a#O% j#O#P%![#P;'S% j;'S;=`%#W;=`<%l%&g<%lO% j1p%-OP;=`<%l%&g3S%-W]'f,UOY$GxYZ$IlZ]$Gx]^%.P^!P$Gx!P!Q$Hp!Q!`$Gx!`!a%$S!a#O$Gx#O#P%.w#P;'S$Gx;'S;=`%0h<%lO$Gx3S%.UZ'f,UOY$GxYZ$IlZ!P$Gx!P!Q$Hp!Q!`$Gx!`!a%$S!a#O$Gx#O#P%.w#P;'S$Gx;'S;=`%0h<%lO$Gx3S%.|^'f,UOY$GxYZ$GxZ]$Gx]^%.P^!P$Gx!P!Q$Hp!Q!`$Gx!`!a%%p!a#O$Gx#O#P%-R#P;'S$Gx;'S;=`%/x;=`<%l% j<%lO$Gx3S%/{XOY% jZ!`% j!`!a%!V!a#O% j#O#P%![#P;'S% j;'S;=`%#W;=`<%l$Gx<%lO% j3S%0kP;=`<%l$Gx3d%0s_)d`OY$FxYZ$IlZw$Fxwx$Gxxz$Fxz{%1r{!P$Fx!P!Q%1r!Q!`$Fx!`!a%3]!a#O$Fx#O#P%$u#P;'S$Fx;'S;=`%4W<%lO$Fx(^%1wZ)d`OY%1rYZ$FZZw%1rwx$Mox!`%1r!`!a%2j!a#O%1r#O#P$Nf#P;'S%1r;'S;=`%3V<%lO%1r(^%2sU$W!bY&j)d`OY)xZw)xx#O)x#P;'S)x;'S;=`*a<%lO)x(^%3YP;=`<%l%1r3d%3hY$W!bY&j)d`'f,UOY%dZw%dwx&Zx!P%d!P!Q(z!Q#O%d#O#P'b#P;'S%d;'S;=`*g<%lO%d3d%4ZP;=`<%l$Fx3W%4e](wS'f,UOY%4^YZ$FZZr%4^rs$Gxs!P%4^!P!Q%5^!Q!`%4^!`!a%7{!a#O%4^#O#P%.w#P;'S%4^;'S;=`%8v<%lO%4^3W%5c_(wSOY%4^YZ$IlZr%4^rs$Gxsz%4^z{%6b{!P%4^!P!Q%6b!Q!`%4^!`!a%7{!a#O%4^#O#P%$u#P;'S%4^;'S;=`%8v<%lO%4^(Q%6gZ(wSOY%6bYZ$FZZr%6brs$Mos!`%6b!`!a%7Y!a#O%6b#O#P$Nf#P;'S%6b;'S;=`%7u<%lO%6b(Q%7cU$W!bY&j(wSOY,bZr,bs#O,b#P;'S,b;'S;=`,y<%lO,b(Q%7xP;=`<%l%6b3W%8WY$W!bY&j(wS'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q#O*m#O#P'b#P;'S*m;'S;=`-P<%lO*m3W%8yP;=`<%l%4^3h%9Ta)d`(wSOY$ERYZ$IlZr$ERrs$Fxsw$ERwx%4^xz$ERz{%:Y{!P$ER!P!Q%:Y!Q!`$ER!`!a%<W!a#O$ER#O#P%$u#P;'S$ER;'S;=`%=Z<%lO$ER(b%:a])d`(wSOY%:YYZ$FZZr%:Yrs%1rsw%:Ywx%6bx!`%:Y!`!a%;Y!a#O%:Y#O#P$Nf#P;'S%:Y;'S;=`%<Q<%lO%:Y(b%;eX$W!bY&j)d`(wSOY.]Zr.]rs)xsw.]wx,bx#O.]#P;'S.];'S;=`/P<%lO.](b%<TP;=`<%l%:Y3h%<e[$W!bY&j)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$e3h%=^P;=`<%l$ERM^%=n`)d`(wS%[#t!f8O'f,UOY$ERYZ$FZZr$ERrs$Fxsw$ERwx%4^x!P$ER!P!Q%8|!Q!_$ER!_!`%>p!`!a%<W!a#O$ER#O#P%.w#P;'S$ER;'S;=`%=Z<%lO$ERM^%>{_!g:t)d`(wS'f,UOY$ERYZ$FZZr$ERrs$Fxsw$ERwx%4^x!P$ER!P!Q%8|!Q!`$ER!`!a%<W!a#O$ER#O#P%.w#P;'S$ER;'S;=`%=Z<%lO$ERM^%@X_%]#t!b8O)d`(wS'f,UOY$ERYZ$FZZr$ERrs$Fxsw$ERwx%4^x!P$ER!P!Q%8|!Q!`$ER!`!a%AW!a#O$ER#O#P%.w#P;'S$ER;'S;=`%=Z<%lO$ERM^%Ai[%]#t!b8O$W!bY&j)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$e2U%Bj[Y&j)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`%Ck^)q#v)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!_$e!_!`7W!`#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`%Dt_%]#t)d`(wS!d8O'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!_$e!_!`%Es!`!a%Fv!a#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`%FQ[%]#t!b8O)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`%GT^)d`(wS%[#t!f8O'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!_$e!_!`!Ba!`#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$e,l%H[[({Q)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eMf%Iac)d`)PW(wS!R7|(x*t'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![%IQ![!c$e!c!}%IQ!}#O$e#O#P'b#P#R$e#R#S%IQ#S#T$e#T#o%IQ#o;'S$e;'S;=`/V<%lO$eMf%J{c)d`)PW(wS!R7|(x*t'f,UOY$eZr$ers%LWsw$ewx%MPx!P$e!P!Q-V!Q![%IQ![!c$e!c!}%IQ!}#O$e#O#P'b#P#R$e#R#S%IQ#S#T$e#T#o%IQ#o;'S$e;'S;=`/V<%lO$eIQ%LaY)d`(v=j'f,UOY%dZw%dwx&Zx!P%d!P!Q(z!Q#O%d#O#P'b#P;'S%d;'S;=`*g<%lO%dCY%MYY(wS)c8O'f,UOY*mZr*mrs&Zs!P*m!P!Q+d!Q#O*m#O#P'b#P;'S*m;'S;=`-P<%lO*mF`%NT]!V:t)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!}$e!}#O%N|#O#P'b#P;'S$e;'S;=`/V<%lO$e,l& X[)WQ)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eGz&!Sb'f,UOY&#[YZ&#{Z]&#[]^&%Q^!P&#[!P!Q&%t!Q![&&Y![!w&#[!w!x&'p!x#O&#[#O#P&/`#P#i&#[#i#j&+h#j#l&#[#l#m&0Y#m;'S&#[;'S;=`&3U<%lO&#[,j&#cWXd'f,UOY&ZZ!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&ZGz&$U^Xd(p<`'f,UOX&ZXY3rYZ0rZ]&Z]^3r^p&Zpq3rq!P&Z!P!Q&x!Q#O&Z#O#P2z#P;'S&Z;'S;=`'[<%lO&ZGz&%XXXd'f,UOY&ZYZ3rZ!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&Z,j&%yTXdOz&Z{!P&Z!Q;'S&Z;'S;=`'[<%lO&Z,j&&aXXd'f,UOY&ZZ!P&Z!P!Q&x!Q![&&|![#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&Z,j&'TXXd'f,UOY&ZZ!P&Z!P!Q&x!Q![&#[![#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&Z,j&'u]'f,UOY&ZZ!P&Z!P!Q&x!Q![&(n![!c&Z!c!i&(n!i#O&Z#O#P'b#P#T&Z#T#Z&(n#Z;'S&Z;'S;=`'[<%lO&Z,j&(s]'f,UOY&ZZ!P&Z!P!Q&x!Q![&)l![!c&Z!c!i&)l!i#O&Z#O#P'b#P#T&Z#T#Z&)l#Z;'S&Z;'S;=`'[<%lO&Z,j&)q]'f,UOY&ZZ!P&Z!P!Q&x!Q![&*j![!c&Z!c!i&*j!i#O&Z#O#P'b#P#T&Z#T#Z&*j#Z;'S&Z;'S;=`'[<%lO&Z,j&*o]'f,UOY&ZZ!P&Z!P!Q&x!Q![&+h![!c&Z!c!i&+h!i#O&Z#O#P'b#P#T&Z#T#Z&+h#Z;'S&Z;'S;=`'[<%lO&Z,j&+m]'f,UOY&ZZ!P&Z!P!Q&x!Q![&,f![!c&Z!c!i&,f!i#O&Z#O#P'b#P#T&Z#T#Z&,f#Z;'S&Z;'S;=`'[<%lO&Z,j&,k]'f,UOY&ZZ!P&Z!P!Q&x!Q![&-d![!c&Z!c!i&-d!i#O&Z#O#P'b#P#T&Z#T#Z&-d#Z;'S&Z;'S;=`'[<%lO&Z,j&-i]'f,UOY&ZZ!P&Z!P!Q&x!Q![&.b![!c&Z!c!i&.b!i#O&Z#O#P'b#P#T&Z#T#Z&.b#Z;'S&Z;'S;=`'[<%lO&Z,j&.g]'f,UOY&ZZ!P&Z!P!Q&x!Q![&#[![!c&Z!c!i&#[!i#O&Z#O#P'b#P#T&Z#T#Z&#[#Z;'S&Z;'S;=`'[<%lO&Z,j&/gZXd'f,UOY&ZYZ&ZZ]&Z]^(Y^!P&Z!P!Q&x!Q#O&Z#O#P'b#P;'S&Z;'S;=`'[<%lO&Z,j&0_]'f,UOY&ZZ!P&Z!P!Q&x!Q![&1W![!c&Z!c!i&1W!i#O&Z#O#P'b#P#T&Z#T#Z&1W#Z;'S&Z;'S;=`'[<%lO&Z,j&1]]'f,UOY&ZZ!P&Z!P!Q&x!Q![&2U![!c&Z!c!i&2U!i#O&Z#O#P'b#P#T&Z#T#Z&2U#Z;'S&Z;'S;=`'[<%lO&Z,j&2]]Xd'f,UOY&ZZ!P&Z!P!Q&x!Q![&2U![!c&Z!c!i&2U!i#O&Z#O#P'b#P#T&Z#T#Z&2U#Z;'S&Z;'S;=`'[<%lO&Z,j&3XP;=`<%l&#[Cr&3g]!W7^)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P#Q&4`#Q;'S$e;'S;=`/V<%lO$e-d&4k[)Vx)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`&5n^)d`(wS%[#t'f,U!_8OOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!_$e!_!`!Ba!`#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eMf&6ye)d`)PW(wS!R7|(x*t'f,UOY$eZr$ers%LWsw$ewx%MPx!P$e!P!Q-V!Q!Y%IQ!Y!Z%Jl!Z![%IQ![!c$e!c!}%IQ!}#O$e#O#P'b#P#R$e#R#S%IQ#S#T$e#T#o%IQ#o;'S$e;'S;=`/V<%lO$eCj&8g[!T8O)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$eF`&9j`)d`(wS%[#t'f,U!^8OOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!_$e!_!`!Ba!`#O$e#O#P'b#P#p$e#p#q&:l#q;'S$e;'S;=`/V<%lO$eF`&:y[)[8O%^#t)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$e-^&;z[!Ur)d`(wS'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q#O$e#O#P'b#P;'S$e;'S;=`/V<%lO$e/j&<}e)d`(wS%[#t'RQ'f,UOX$eXY&>`Zp$epq&>`qr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!c$e!c!}&?z!}#O$e#O#P'b#P#R$e#R#S&?z#S#T$e#T#o&?z#o;'S$e;'S;=`/V<%lO$e,t&>ie)d`(wS'f,UOX$eXY&>`Zp$epq&>`qr$ers%dsw$ewx*mx!P$e!P!Q-V!Q!c$e!c!}&?z!}#O$e#O#P'b#P#R$e#R#S&?z#S#T$e#T#o&?z#o;'S$e;'S;=`/V<%lO$e,t&@Vc)d`(wSeY'f,UOY$eZr$ers%dsw$ewx*mx!P$e!P!Q-V!Q![&?z![!c$e!c!}&?z!}#O$e#O#P'b#P#R$e#R#S&?z#S#T$e#T#o&?z#o;'S$e;'S;=`/V<%lO$e",
        tokenizers: [vx, yx, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, new _(`j~RQYZXz{^~^O(s~~aP!P!Qd~iO(t~~`, 25, 356)],
        topRules: {
            Program: [0, 307]
        },
        dynamicPrecedences: {
            17: 1,
            65: 1,
            87: 1,
            94: 1,
            119: 1,
            184: 1,
            187: -10,
            240: -10,
            241: 1,
            244: -1,
            246: -10,
            247: 1,
            262: -1,
            267: 2,
            268: 2,
            306: -10,
            371: 3,
            425: 1,
            426: 3,
            427: 1,
            428: 1
        },
        specialized: [{
            term: 362,
            get: e => xx[e] || -1
        }, {
            term: 33,
            get: e => Sx[e] || -1
        }, {
            term: 66,
            get: e => Cx[e] || -1
        }, {
            term: 369,
            get: e => wx[e] || -1
        }],
        tokenPrec: 24852
    }),
    Ex = r_.define({
        name: `cpp`,
        parser: Tx.configure({
            props: [b_.add({
                IfStatement: i1({
                    except: /^\s*({|else\b)/
                }),
                TryStatement: i1({
                    except: /^\s*({|catch)\b/
                }),
                LabeledStatement: r1,
                CaseStatement: e => e.baseIndent + e.unit,
                BlockComment: () => null,
                CompoundStatement: t1({
                    closing: `}`
                }),
                Statement: i1({
                    except: /^{/
                })
            }), s1.add({
                "DeclarationList CompoundStatement EnumeratorList FieldDeclarationList InitializerList": c1,
                BlockComment(e) {
                    return {
                        from: e.from + 2,
                        to: e.to - 2
                    }
                }
            })]
        }),
        languageData: {
            commentTokens: {
                line: `//`,
                block: {
                    open: `/*`,
                    close: `*/`
                }
            },
            indentOnInput: /^\s*(?:case |default:|\{|\})$/,
            closeBrackets: {
                stringPrefixes: [`L`, `u`, `U`, `u8`, `LR`, `UR`, `uR`, `u8R`, `R`]
            }
        }
    }),
    e5 = r_.define({
        name: `java`,
        parser: f.configure({
            props: [b_.add({
                IfStatement: i1({
                    except: /^\s*({|else\b)/
                }),
                TryStatement: i1({
                    except: /^\s*({|catch|finally)\b/
                }),
                LabeledStatement: r1,
                SwitchBlock: e => {
                    let t = e.textAfter,
                        n = /^\s*\}/.test(t),
                        r = /^\s*(case|default)\b/.test(t);
                    return e.baseIndent + (n ? 0 : r ? 1 : 2) * e.unit
                },
                Block: t1({
                    closing: `}`
                }),
                BlockComment: () => null,
                Statement: i1({
                    except: /^{/
                })
            }), s1.add({
                "Block SwitchBlock ClassBody ElementValueArrayInitializer ModuleBody EnumBody ConstructorBody RecordBody InterfaceBody ArrayInitializer": c1,
                BlockComment(e) {
                    return {
                        from: e.from + 2,
                        to: e.to - 2
                    }
                }
            })]
        }),
        languageData: {
            commentTokens: {
                line: `//`,
                block: {
                    open: `/*`,
                    close: `*/`
                }
            },
            indentOnInput: /^\s*(?:case |default:|\{|\})$/
        }
    }),
    t5 = t({
        default: () => s5
    }),
    n5 = y(),
    r5 = l1.define([{
        tag: [p.tagName, p.angleBracket],
        color: `#F472B6`
    }, {
        tag: [p.attributeName, p.propertyName],
        color: `#67E8F9`
    }, {
        tag: p.attributeValue,
        color: `#4ADE80`
    }, {
        tag: [p.keyword, p.modifier, p.controlKeyword],
        color: `#C084FC`,
        fontWeight: `600`
    }, {
        tag: [p.typeName, p.className, p.standard(p.name)],
        color: `#38BDF8`
    }, {
        tag: [p.function(p.variableName), p.function(p.propertyName), p.definition(p.propertyName)],
        color: `#FDE047`
    }, {
        tag: [p.number, p.bool, p.null],
        color: `#FB923C`
    }, {
        tag: [p.string, p.character],
        color: `#4ADE80`
    }, {
        tag: [p.comment],
        color: `#7C859C`,
        fontStyle: `italic`
    }, {
        tag: [p.punctuation, p.operator],
        color: `#CBD5E1`
    }]),
    i5 = O.define(),
    a5 = mt.define({
        create: () => I.none,
        update(e, t) {
            for (let e of t.effects)
                if (e.is(i5)) return e.value ? I.set([I.line({
                    class: `executed`
                }).range(t.state.doc.line(e.value).from)]) : I.none;
            return t.docChanged ? I.none : e
        },
        provide: e => G.decorations.from(e)
    }),
    o5 = new yt;

function cvBuildTokenMarks(doc, lang) {
    if (!lang || (lang !== `python` && lang !== `javascript` && lang !== `html` && lang !== `css`)) return I.none;
    let specs = [];
    let kwSet = lang === `python`
        ? /^(?:def|class|return|if|elif|else|for|while|in|not|and|or|is|import|from|as|try|except|finally|with|pass|break|continue|lambda|yield|raise|global|nonlocal|assert|del|async|await)$/
        : lang === `javascript`
        ? /^(?:const|let|var|function|return|if|else|for|while|do|switch|case|default|break|continue|try|catch|finally|throw|new|class|extends|super|this|import|export|from|of|in|typeof|instanceof|async|await|void|delete)$/
        : null;
    let boolSet = /^(?:true|false|True|False|null|None|undefined|NaN|Infinity)$/;
    let text = doc.toString();
    let push = (from, to, cls) => {
        if (to > from) specs.push(I.mark({ class: cls }).range(from, to));
    };
    let rx = lang === `python`
        ? /#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*(?=\s*\()|\b[A-Za-z_]\w*\b|[+\-*/%=<>!&|^~]+/g
        : lang === `javascript`
        ? /\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*(?=\s*\()|\b[A-Za-z_$][\w$]*\b|[+\-*/%=<>!&|^~?:]+/g
        : lang === `html`
        ? /<!--[\s\S]*?-->|<\/?[A-Za-z][\w\-]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b[A-Za-z\-]+(?=\s*=)|\/?>/g
        : /\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[0-9a-fA-F]{3,8}\b|[A-Za-z\-]+(?=\s*:)|\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms|deg)?\b|[.:][A-Za-z\-][\w\-]*/g;
    let m;
    while ((m = rx.exec(text)) !== null) {
        let tok = m[0], s = m.index, e = s + tok.length;
        if (lang === `python`) {
            if (tok[0] === `#`) push(s, e, `tok-com`);
            else if (tok[0] === `"` || tok[0] === `'`) push(s, e, `tok-str`);
            else if (/^\d/.test(tok) || boolSet.test(tok)) push(s, e, `tok-num`);
            else if (kwSet.test(tok)) push(s, e, `tok-kw`);
            else if (/^[A-Z]\w*$/.test(tok)) push(s, e, `tok-type`);
            else if (/^[A-Za-z_]\w*$/.test(tok) && text[e] === `(`) push(s, e, `tok-fn`);
            else if (/^[+\-*/%=<>!&|^~]/.test(tok)) push(s, e, `tok-op`);
        } else if (lang === `javascript`) {
            if (tok.startsWith(`//`) || tok.startsWith(`/*`)) push(s, e, `tok-com`);
            else if (tok[0] === `"` || tok[0] === `'` || tok[0] === "`") push(s, e, `tok-str`);
            else if (/^\d/.test(tok) || boolSet.test(tok)) push(s, e, `tok-num`);
            else if (kwSet.test(tok)) push(s, e, `tok-kw`);
            else if (/^[A-Z]\w*$/.test(tok)) push(s, e, `tok-type`);
            else if (/^[A-Za-z_$][\w$]*$/.test(tok) && text[e] === `(`) push(s, e, `tok-fn`);
            else if (/^[+\-*/%=<>!&|^~?:]/.test(tok)) push(s, e, `tok-op`);
        } else if (lang === `html`) {
            if (tok.startsWith(`<!--`)) push(s, e, `tok-com`);
            else if (tok[0] === `<` || tok === `>` || tok === `/>`) push(s, e, `tok-tag`);
            else if (tok[0] === `"` || tok[0] === `'`) push(s, e, `tok-str`);
            else push(s, e, `tok-attr`);
        } else {
            if (tok.startsWith(`/*`)) push(s, e, `tok-com`);
            else if (tok[0] === `"` || tok[0] === `'`) push(s, e, `tok-str`);
            else if (tok[0] === `#` || /^\d/.test(tok)) push(s, e, `tok-num`);
            else if (tok[0] === `.` || tok[0] === `:`) push(s, e, `tok-tag`);
            else push(s, e, `tok-attr`);
        }
        if (specs.length > 1200) break;
    }
    return I.set(specs, !0);
}

function cvColorizer(lang) {
    return mt.define({
        create: s => cvBuildTokenMarks(s.doc, lang),
        update: (v, tr) => tr.docChanged ? cvBuildTokenMarks(tr.state.doc, lang) : v,
        provide: f => G.decorations.from(f)
    });
}

function s5({
    language: e,
    source: t,
    onChange: r,
    line: i,
    busy: a,
    onJump: o,
    fontSize: s
}) {
    let c = b.useRef(),
        l = b.useRef(),
        u = b.useRef();
    return u.current = {
        onChange: r,
        onJump: o
    }, b.useLayoutEffect(() => {
        let r = new yt,
            i = new G({
                parent: c.current,
                state: A.create({
                    doc: t,
                    extensions: [xg({
                        domEventHandlers: {
                            mousedown(e, t) {
                                return u.current.onJump(i.state.doc.lineAt(t.from).number), !0
                            }
                        }
                    }), c4(), r.of(n[e].web || e === `python` ? [cvColorizer(e)] : e === `java` ? new p_(e5) : new p_(Ex)), _2({ ...n[e].web ? {} : {
                            override: [E8(e)]
                        },
                        activateOnTypingDelay: 100,
                        maxRenderedOptions: 24,
                        interactionDelay: 40
                    }), o1(), T1(), [o2, t2], dh(), Sm(), G.lineWrapping, wg, h_.of(`    `), a5, p1(r5), G.theme({}, {
                        dark: !0
                    }), o5.of(A.readOnly.of(!1)), G.contentAttributes.of({
                        "aria-label": n[e].name + ` source code`,
                        spellcheck: `false`
                    }), am.of([{
                        key: `Tab`,
                        run: Tv
                    }, ...s2, ...f8, ...E4, p8]), G.updateListener.of(t => {
                        if (!t.docChanged) return;
                        let r = !1;
                        n[e].web && t.startState.doc.length && t.changes.iterChangedRanges((e, n) => {
                            e === 0 && n === t.startState.doc.length && (r = !0)
                        }), u.current.onChange(t.state.doc.toString(), r)
                    })]
                })
            });
        l.current = i;
        let a = {
            python: () => g(() =>
                import (`./lang/python.js`), __vite__mapDeps([0, 1, 2])),
            html: () => g(() =>
                import (`./lang/html.js`), __vite__mapDeps([3, 1, 2, 4, 5])),
            css: () => g(() =>
                import (`./lang/css.js`), __vite__mapDeps([4, 1, 2])),
            javascript: () => g(() =>
                import (`./lang/javascript.js`), __vite__mapDeps([5, 1, 2]))
        };
        return a[e] && a[e]().then(t => {
            l.current === i && t[e]().length && i.dispatch({
                effects: r.reconfigure(t[e]())
            })
        }).catch(() => {}), () => {
            l.current = null, i.destroy()
        }
    }, []), b.useLayoutEffect(() => {
        let e = l.current;
        a && ey(e);
        let t = i > 0 && i <= e.state.doc.lines,
            n = [i5.of(t ? i : 0), o5.reconfigure(A.readOnly.of(a))];
        t && n.push(G.scrollIntoView(e.state.doc.line(i).from, {
            y: `nearest`,
            yMargin: 40
        })), e.dispatch({
            effects: n
        })
    }, [i, a]), n5.jsx(`div`, {
        className: `code`,
        ref: c,
        style: {
            "--font": s + `px`
        }
    })
}
export {
    G as _, r_ as a, i1 as c, r1 as d, s5 as
    default, c1 as f, K as g, e_ as h, Cy as i, Eg as l, b_ as m, h0 as n, p_ as o, s1 as p, g0 as r, E1 as s, t5 as t, t1 as u, E as v
};