var Lw = Object.defineProperty;
var $h = (e) => {
  throw TypeError(e);
};
var Mw = (e, t, r) => t in e ? Lw(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var yt = (e, t, r) => Mw(e, typeof t != "symbol" ? t + "" : t, r), wh = (e, t, r) => t.has(e) || $h("Cannot " + r);
var ke = (e, t, r) => (wh(e, t, "read from private field"), r ? r.call(e) : t.get(e)), es = (e, t, r) => t.has(e) ? $h("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), ts = (e, t, r, n) => (wh(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r);
import Cr, { ipcMain as jt, dialog as Uw, shell as Eh, app as Cn, BrowserWindow as Sh } from "electron";
import pn from "fs";
import xw from "constants";
import to from "stream";
import Ja from "util";
import Xy from "assert";
import we from "path";
import ro, { spawn as bh } from "child_process";
import Qy from "events";
import no from "crypto";
import Zy from "tty";
import Xa from "os";
import Mi from "url";
import qw from "string_decoder";
import eg from "zlib";
import Bw from "http";
import { fileURLToPath as Vw } from "node:url";
import ee from "node:path";
import Le from "node:process";
import { promisify as at, isDeepStrictEqual as Hw } from "node:util";
import ye from "node:fs";
import Dn from "node:crypto";
import Gw from "node:assert";
import Ta from "node:os";
import "node:events";
import "node:stream";
import { setTimeout as zw } from "node:timers/promises";
import Kw from "dgram";
var $t = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Qa(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var rr = {}, Jn = {}, be = {};
be.fromCallback = function(e) {
  return Object.defineProperty(function(...t) {
    if (typeof t[t.length - 1] == "function") e.apply(this, t);
    else
      return new Promise((r, n) => {
        t.push((i, s) => i != null ? n(i) : r(s)), e.apply(this, t);
      });
  }, "name", { value: e.name });
};
be.fromPromise = function(e) {
  return Object.defineProperty(function(...t) {
    const r = t[t.length - 1];
    if (typeof r != "function") return e.apply(this, t);
    t.pop(), e.apply(this, t).then((n) => r(null, n), r);
  }, "name", { value: e.name });
};
var xr = xw, Ww = process.cwd, fa = null, Yw = process.env.GRACEFUL_FS_PLATFORM || process.platform;
process.cwd = function() {
  return fa || (fa = Ww.call(process)), fa;
};
try {
  process.cwd();
} catch {
}
if (typeof process.chdir == "function") {
  var Ph = process.chdir;
  process.chdir = function(e) {
    fa = null, Ph.call(process, e);
  }, Object.setPrototypeOf && Object.setPrototypeOf(process.chdir, Ph);
}
var Jw = Xw;
function Xw(e) {
  xr.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./) && t(e), e.lutimes || r(e), e.chown = s(e.chown), e.fchown = s(e.fchown), e.lchown = s(e.lchown), e.chmod = n(e.chmod), e.fchmod = n(e.fchmod), e.lchmod = n(e.lchmod), e.chownSync = o(e.chownSync), e.fchownSync = o(e.fchownSync), e.lchownSync = o(e.lchownSync), e.chmodSync = i(e.chmodSync), e.fchmodSync = i(e.fchmodSync), e.lchmodSync = i(e.lchmodSync), e.stat = a(e.stat), e.fstat = a(e.fstat), e.lstat = a(e.lstat), e.statSync = c(e.statSync), e.fstatSync = c(e.fstatSync), e.lstatSync = c(e.lstatSync), e.chmod && !e.lchmod && (e.lchmod = function(l, f, h) {
    h && process.nextTick(h);
  }, e.lchmodSync = function() {
  }), e.chown && !e.lchown && (e.lchown = function(l, f, h, p) {
    p && process.nextTick(p);
  }, e.lchownSync = function() {
  }), Yw === "win32" && (e.rename = typeof e.rename != "function" ? e.rename : function(l) {
    function f(h, p, y) {
      var _ = Date.now(), v = 0;
      l(h, p, function m(w) {
        if (w && (w.code === "EACCES" || w.code === "EPERM" || w.code === "EBUSY") && Date.now() - _ < 6e4) {
          setTimeout(function() {
            e.stat(p, function(P, C) {
              P && P.code === "ENOENT" ? l(h, p, m) : y(w);
            });
          }, v), v < 100 && (v += 10);
          return;
        }
        y && y(w);
      });
    }
    return Object.setPrototypeOf && Object.setPrototypeOf(f, l), f;
  }(e.rename)), e.read = typeof e.read != "function" ? e.read : function(l) {
    function f(h, p, y, _, v, m) {
      var w;
      if (m && typeof m == "function") {
        var P = 0;
        w = function(C, L, W) {
          if (C && C.code === "EAGAIN" && P < 10)
            return P++, l.call(e, h, p, y, _, v, w);
          m.apply(this, arguments);
        };
      }
      return l.call(e, h, p, y, _, v, w);
    }
    return Object.setPrototypeOf && Object.setPrototypeOf(f, l), f;
  }(e.read), e.readSync = typeof e.readSync != "function" ? e.readSync : /* @__PURE__ */ function(l) {
    return function(f, h, p, y, _) {
      for (var v = 0; ; )
        try {
          return l.call(e, f, h, p, y, _);
        } catch (m) {
          if (m.code === "EAGAIN" && v < 10) {
            v++;
            continue;
          }
          throw m;
        }
    };
  }(e.readSync);
  function t(l) {
    l.lchmod = function(f, h, p) {
      l.open(
        f,
        xr.O_WRONLY | xr.O_SYMLINK,
        h,
        function(y, _) {
          if (y) {
            p && p(y);
            return;
          }
          l.fchmod(_, h, function(v) {
            l.close(_, function(m) {
              p && p(v || m);
            });
          });
        }
      );
    }, l.lchmodSync = function(f, h) {
      var p = l.openSync(f, xr.O_WRONLY | xr.O_SYMLINK, h), y = !0, _;
      try {
        _ = l.fchmodSync(p, h), y = !1;
      } finally {
        if (y)
          try {
            l.closeSync(p);
          } catch {
          }
        else
          l.closeSync(p);
      }
      return _;
    };
  }
  function r(l) {
    xr.hasOwnProperty("O_SYMLINK") && l.futimes ? (l.lutimes = function(f, h, p, y) {
      l.open(f, xr.O_SYMLINK, function(_, v) {
        if (_) {
          y && y(_);
          return;
        }
        l.futimes(v, h, p, function(m) {
          l.close(v, function(w) {
            y && y(m || w);
          });
        });
      });
    }, l.lutimesSync = function(f, h, p) {
      var y = l.openSync(f, xr.O_SYMLINK), _, v = !0;
      try {
        _ = l.futimesSync(y, h, p), v = !1;
      } finally {
        if (v)
          try {
            l.closeSync(y);
          } catch {
          }
        else
          l.closeSync(y);
      }
      return _;
    }) : l.futimes && (l.lutimes = function(f, h, p, y) {
      y && process.nextTick(y);
    }, l.lutimesSync = function() {
    });
  }
  function n(l) {
    return l && function(f, h, p) {
      return l.call(e, f, h, function(y) {
        u(y) && (y = null), p && p.apply(this, arguments);
      });
    };
  }
  function i(l) {
    return l && function(f, h) {
      try {
        return l.call(e, f, h);
      } catch (p) {
        if (!u(p)) throw p;
      }
    };
  }
  function s(l) {
    return l && function(f, h, p, y) {
      return l.call(e, f, h, p, function(_) {
        u(_) && (_ = null), y && y.apply(this, arguments);
      });
    };
  }
  function o(l) {
    return l && function(f, h, p) {
      try {
        return l.call(e, f, h, p);
      } catch (y) {
        if (!u(y)) throw y;
      }
    };
  }
  function a(l) {
    return l && function(f, h, p) {
      typeof h == "function" && (p = h, h = null);
      function y(_, v) {
        v && (v.uid < 0 && (v.uid += 4294967296), v.gid < 0 && (v.gid += 4294967296)), p && p.apply(this, arguments);
      }
      return h ? l.call(e, f, h, y) : l.call(e, f, y);
    };
  }
  function c(l) {
    return l && function(f, h) {
      var p = h ? l.call(e, f, h) : l.call(e, f);
      return p && (p.uid < 0 && (p.uid += 4294967296), p.gid < 0 && (p.gid += 4294967296)), p;
    };
  }
  function u(l) {
    if (!l || l.code === "ENOSYS")
      return !0;
    var f = !process.getuid || process.getuid() !== 0;
    return !!(f && (l.code === "EINVAL" || l.code === "EPERM"));
  }
}
var Th = to.Stream, Qw = Zw;
function Zw(e) {
  return {
    ReadStream: t,
    WriteStream: r
  };
  function t(n, i) {
    if (!(this instanceof t)) return new t(n, i);
    Th.call(this);
    var s = this;
    this.path = n, this.fd = null, this.readable = !0, this.paused = !1, this.flags = "r", this.mode = 438, this.bufferSize = 64 * 1024, i = i || {};
    for (var o = Object.keys(i), a = 0, c = o.length; a < c; a++) {
      var u = o[a];
      this[u] = i[u];
    }
    if (this.encoding && this.setEncoding(this.encoding), this.start !== void 0) {
      if (typeof this.start != "number")
        throw TypeError("start must be a Number");
      if (this.end === void 0)
        this.end = 1 / 0;
      else if (typeof this.end != "number")
        throw TypeError("end must be a Number");
      if (this.start > this.end)
        throw new Error("start must be <= end");
      this.pos = this.start;
    }
    if (this.fd !== null) {
      process.nextTick(function() {
        s._read();
      });
      return;
    }
    e.open(this.path, this.flags, this.mode, function(l, f) {
      if (l) {
        s.emit("error", l), s.readable = !1;
        return;
      }
      s.fd = f, s.emit("open", f), s._read();
    });
  }
  function r(n, i) {
    if (!(this instanceof r)) return new r(n, i);
    Th.call(this), this.path = n, this.fd = null, this.writable = !0, this.flags = "w", this.encoding = "binary", this.mode = 438, this.bytesWritten = 0, i = i || {};
    for (var s = Object.keys(i), o = 0, a = s.length; o < a; o++) {
      var c = s[o];
      this[c] = i[c];
    }
    if (this.start !== void 0) {
      if (typeof this.start != "number")
        throw TypeError("start must be a Number");
      if (this.start < 0)
        throw new Error("start must be >= zero");
      this.pos = this.start;
    }
    this.busy = !1, this._queue = [], this.fd === null && (this._open = e.open, this._queue.push([this._open, this.path, this.flags, this.mode, void 0]), this.flush());
  }
}
var eE = rE, tE = Object.getPrototypeOf || function(e) {
  return e.__proto__;
};
function rE(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Object)
    var t = { __proto__: tE(e) };
  else
    var t = /* @__PURE__ */ Object.create(null);
  return Object.getOwnPropertyNames(e).forEach(function(r) {
    Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r));
  }), t;
}
var je = pn, nE = Jw, iE = Qw, sE = eE, Oo = Ja, it, Aa;
typeof Symbol == "function" && typeof Symbol.for == "function" ? (it = Symbol.for("graceful-fs.queue"), Aa = Symbol.for("graceful-fs.previous")) : (it = "___graceful-fs.queue", Aa = "___graceful-fs.previous");
function oE() {
}
function tg(e, t) {
  Object.defineProperty(e, it, {
    get: function() {
      return t;
    }
  });
}
var Vn = oE;
Oo.debuglog ? Vn = Oo.debuglog("gfs4") : /\bgfs4\b/i.test(process.env.NODE_DEBUG || "") && (Vn = function() {
  var e = Oo.format.apply(Oo, arguments);
  e = "GFS4: " + e.split(/\n/).join(`
GFS4: `), console.error(e);
});
if (!je[it]) {
  var aE = $t[it] || [];
  tg(je, aE), je.close = function(e) {
    function t(r, n) {
      return e.call(je, r, function(i) {
        i || Ah(), typeof n == "function" && n.apply(this, arguments);
      });
    }
    return Object.defineProperty(t, Aa, {
      value: e
    }), t;
  }(je.close), je.closeSync = function(e) {
    function t(r) {
      e.apply(je, arguments), Ah();
    }
    return Object.defineProperty(t, Aa, {
      value: e
    }), t;
  }(je.closeSync), /\bgfs4\b/i.test(process.env.NODE_DEBUG || "") && process.on("exit", function() {
    Vn(je[it]), Xy.equal(je[it].length, 0);
  });
}
$t[it] || tg($t, je[it]);
var ze = Su(sE(je));
process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH && !je.__patched && (ze = Su(je), je.__patched = !0);
function Su(e) {
  nE(e), e.gracefulify = Su, e.createReadStream = L, e.createWriteStream = W;
  var t = e.readFile;
  e.readFile = r;
  function r(R, ne, B) {
    return typeof ne == "function" && (B = ne, ne = null), G(R, ne, B);
    function G(Q, M, U, K) {
      return t(Q, M, function(q) {
        q && (q.code === "EMFILE" || q.code === "ENFILE") ? ti([G, [Q, M, U], q, K || Date.now(), Date.now()]) : typeof U == "function" && U.apply(this, arguments);
      });
    }
  }
  var n = e.writeFile;
  e.writeFile = i;
  function i(R, ne, B, G) {
    return typeof B == "function" && (G = B, B = null), Q(R, ne, B, G);
    function Q(M, U, K, q, J) {
      return n(M, U, K, function(z) {
        z && (z.code === "EMFILE" || z.code === "ENFILE") ? ti([Q, [M, U, K, q], z, J || Date.now(), Date.now()]) : typeof q == "function" && q.apply(this, arguments);
      });
    }
  }
  var s = e.appendFile;
  s && (e.appendFile = o);
  function o(R, ne, B, G) {
    return typeof B == "function" && (G = B, B = null), Q(R, ne, B, G);
    function Q(M, U, K, q, J) {
      return s(M, U, K, function(z) {
        z && (z.code === "EMFILE" || z.code === "ENFILE") ? ti([Q, [M, U, K, q], z, J || Date.now(), Date.now()]) : typeof q == "function" && q.apply(this, arguments);
      });
    }
  }
  var a = e.copyFile;
  a && (e.copyFile = c);
  function c(R, ne, B, G) {
    return typeof B == "function" && (G = B, B = 0), Q(R, ne, B, G);
    function Q(M, U, K, q, J) {
      return a(M, U, K, function(z) {
        z && (z.code === "EMFILE" || z.code === "ENFILE") ? ti([Q, [M, U, K, q], z, J || Date.now(), Date.now()]) : typeof q == "function" && q.apply(this, arguments);
      });
    }
  }
  var u = e.readdir;
  e.readdir = f;
  var l = /^v[0-5]\./;
  function f(R, ne, B) {
    typeof ne == "function" && (B = ne, ne = null);
    var G = l.test(process.version) ? function(U, K, q, J) {
      return u(U, Q(
        U,
        K,
        q,
        J
      ));
    } : function(U, K, q, J) {
      return u(U, K, Q(
        U,
        K,
        q,
        J
      ));
    };
    return G(R, ne, B);
    function Q(M, U, K, q) {
      return function(J, z) {
        J && (J.code === "EMFILE" || J.code === "ENFILE") ? ti([
          G,
          [M, U, K],
          J,
          q || Date.now(),
          Date.now()
        ]) : (z && z.sort && z.sort(), typeof K == "function" && K.call(this, J, z));
      };
    }
  }
  if (process.version.substr(0, 4) === "v0.8") {
    var h = iE(e);
    m = h.ReadStream, P = h.WriteStream;
  }
  var p = e.ReadStream;
  p && (m.prototype = Object.create(p.prototype), m.prototype.open = w);
  var y = e.WriteStream;
  y && (P.prototype = Object.create(y.prototype), P.prototype.open = C), Object.defineProperty(e, "ReadStream", {
    get: function() {
      return m;
    },
    set: function(R) {
      m = R;
    },
    enumerable: !0,
    configurable: !0
  }), Object.defineProperty(e, "WriteStream", {
    get: function() {
      return P;
    },
    set: function(R) {
      P = R;
    },
    enumerable: !0,
    configurable: !0
  });
  var _ = m;
  Object.defineProperty(e, "FileReadStream", {
    get: function() {
      return _;
    },
    set: function(R) {
      _ = R;
    },
    enumerable: !0,
    configurable: !0
  });
  var v = P;
  Object.defineProperty(e, "FileWriteStream", {
    get: function() {
      return v;
    },
    set: function(R) {
      v = R;
    },
    enumerable: !0,
    configurable: !0
  });
  function m(R, ne) {
    return this instanceof m ? (p.apply(this, arguments), this) : m.apply(Object.create(m.prototype), arguments);
  }
  function w() {
    var R = this;
    ue(R.path, R.flags, R.mode, function(ne, B) {
      ne ? (R.autoClose && R.destroy(), R.emit("error", ne)) : (R.fd = B, R.emit("open", B), R.read());
    });
  }
  function P(R, ne) {
    return this instanceof P ? (y.apply(this, arguments), this) : P.apply(Object.create(P.prototype), arguments);
  }
  function C() {
    var R = this;
    ue(R.path, R.flags, R.mode, function(ne, B) {
      ne ? (R.destroy(), R.emit("error", ne)) : (R.fd = B, R.emit("open", B));
    });
  }
  function L(R, ne) {
    return new e.ReadStream(R, ne);
  }
  function W(R, ne) {
    return new e.WriteStream(R, ne);
  }
  var Y = e.open;
  e.open = ue;
  function ue(R, ne, B, G) {
    return typeof B == "function" && (G = B, B = null), Q(R, ne, B, G);
    function Q(M, U, K, q, J) {
      return Y(M, U, K, function(z, k) {
        z && (z.code === "EMFILE" || z.code === "ENFILE") ? ti([Q, [M, U, K, q], z, J || Date.now(), Date.now()]) : typeof q == "function" && q.apply(this, arguments);
      });
    }
  }
  return e;
}
function ti(e) {
  Vn("ENQUEUE", e[0].name, e[1]), je[it].push(e), bu();
}
var Ro;
function Ah() {
  for (var e = Date.now(), t = 0; t < je[it].length; ++t)
    je[it][t].length > 2 && (je[it][t][3] = e, je[it][t][4] = e);
  bu();
}
function bu() {
  if (clearTimeout(Ro), Ro = void 0, je[it].length !== 0) {
    var e = je[it].shift(), t = e[0], r = e[1], n = e[2], i = e[3], s = e[4];
    if (i === void 0)
      Vn("RETRY", t.name, r), t.apply(null, r);
    else if (Date.now() - i >= 6e4) {
      Vn("TIMEOUT", t.name, r);
      var o = r.pop();
      typeof o == "function" && o.call(null, n);
    } else {
      var a = Date.now() - s, c = Math.max(s - i, 1), u = Math.min(c * 1.2, 100);
      a >= u ? (Vn("RETRY", t.name, r), t.apply(null, r.concat([i]))) : je[it].push(e);
    }
    Ro === void 0 && (Ro = setTimeout(bu, 0));
  }
}
(function(e) {
  const t = be.fromCallback, r = ze, n = [
    "access",
    "appendFile",
    "chmod",
    "chown",
    "close",
    "copyFile",
    "fchmod",
    "fchown",
    "fdatasync",
    "fstat",
    "fsync",
    "ftruncate",
    "futimes",
    "lchmod",
    "lchown",
    "link",
    "lstat",
    "mkdir",
    "mkdtemp",
    "open",
    "opendir",
    "readdir",
    "readFile",
    "readlink",
    "realpath",
    "rename",
    "rm",
    "rmdir",
    "stat",
    "symlink",
    "truncate",
    "unlink",
    "utimes",
    "writeFile"
  ].filter((i) => typeof r[i] == "function");
  Object.assign(e, r), n.forEach((i) => {
    e[i] = t(r[i]);
  }), e.exists = function(i, s) {
    return typeof s == "function" ? r.exists(i, s) : new Promise((o) => r.exists(i, o));
  }, e.read = function(i, s, o, a, c, u) {
    return typeof u == "function" ? r.read(i, s, o, a, c, u) : new Promise((l, f) => {
      r.read(i, s, o, a, c, (h, p, y) => {
        if (h) return f(h);
        l({ bytesRead: p, buffer: y });
      });
    });
  }, e.write = function(i, s, ...o) {
    return typeof o[o.length - 1] == "function" ? r.write(i, s, ...o) : new Promise((a, c) => {
      r.write(i, s, ...o, (u, l, f) => {
        if (u) return c(u);
        a({ bytesWritten: l, buffer: f });
      });
    });
  }, typeof r.writev == "function" && (e.writev = function(i, s, ...o) {
    return typeof o[o.length - 1] == "function" ? r.writev(i, s, ...o) : new Promise((a, c) => {
      r.writev(i, s, ...o, (u, l, f) => {
        if (u) return c(u);
        a({ bytesWritten: l, buffers: f });
      });
    });
  }), typeof r.realpath.native == "function" ? e.realpath.native = t(r.realpath.native) : process.emitWarning(
    "fs.realpath.native is not a function. Is fs being monkey-patched?",
    "Warning",
    "fs-extra-WARN0003"
  );
})(Jn);
var Pu = {}, rg = {};
const cE = we;
rg.checkPath = function(t) {
  if (process.platform === "win32" && /[<>:"|?*]/.test(t.replace(cE.parse(t).root, ""))) {
    const n = new Error(`Path contains invalid characters: ${t}`);
    throw n.code = "EINVAL", n;
  }
};
const ng = Jn, { checkPath: ig } = rg, sg = (e) => {
  const t = { mode: 511 };
  return typeof e == "number" ? e : { ...t, ...e }.mode;
};
Pu.makeDir = async (e, t) => (ig(e), ng.mkdir(e, {
  mode: sg(t),
  recursive: !0
}));
Pu.makeDirSync = (e, t) => (ig(e), ng.mkdirSync(e, {
  mode: sg(t),
  recursive: !0
}));
const lE = be.fromPromise, { makeDir: uE, makeDirSync: zc } = Pu, Kc = lE(uE);
var hr = {
  mkdirs: Kc,
  mkdirsSync: zc,
  // alias
  mkdirp: Kc,
  mkdirpSync: zc,
  ensureDir: Kc,
  ensureDirSync: zc
};
const fE = be.fromPromise, og = Jn;
function dE(e) {
  return og.access(e).then(() => !0).catch(() => !1);
}
var Xn = {
  pathExists: fE(dE),
  pathExistsSync: og.existsSync
};
const Si = ze;
function hE(e, t, r, n) {
  Si.open(e, "r+", (i, s) => {
    if (i) return n(i);
    Si.futimes(s, t, r, (o) => {
      Si.close(s, (a) => {
        n && n(o || a);
      });
    });
  });
}
function pE(e, t, r) {
  const n = Si.openSync(e, "r+");
  return Si.futimesSync(n, t, r), Si.closeSync(n);
}
var ag = {
  utimesMillis: hE,
  utimesMillisSync: pE
};
const Ri = Jn, Je = we, mE = Ja;
function yE(e, t, r) {
  const n = r.dereference ? (i) => Ri.stat(i, { bigint: !0 }) : (i) => Ri.lstat(i, { bigint: !0 });
  return Promise.all([
    n(e),
    n(t).catch((i) => {
      if (i.code === "ENOENT") return null;
      throw i;
    })
  ]).then(([i, s]) => ({ srcStat: i, destStat: s }));
}
function gE(e, t, r) {
  let n;
  const i = r.dereference ? (o) => Ri.statSync(o, { bigint: !0 }) : (o) => Ri.lstatSync(o, { bigint: !0 }), s = i(e);
  try {
    n = i(t);
  } catch (o) {
    if (o.code === "ENOENT") return { srcStat: s, destStat: null };
    throw o;
  }
  return { srcStat: s, destStat: n };
}
function vE(e, t, r, n, i) {
  mE.callbackify(yE)(e, t, n, (s, o) => {
    if (s) return i(s);
    const { srcStat: a, destStat: c } = o;
    if (c) {
      if (io(a, c)) {
        const u = Je.basename(e), l = Je.basename(t);
        return r === "move" && u !== l && u.toLowerCase() === l.toLowerCase() ? i(null, { srcStat: a, destStat: c, isChangingCase: !0 }) : i(new Error("Source and destination must not be the same."));
      }
      if (a.isDirectory() && !c.isDirectory())
        return i(new Error(`Cannot overwrite non-directory '${t}' with directory '${e}'.`));
      if (!a.isDirectory() && c.isDirectory())
        return i(new Error(`Cannot overwrite directory '${t}' with non-directory '${e}'.`));
    }
    return a.isDirectory() && Tu(e, t) ? i(new Error(Za(e, t, r))) : i(null, { srcStat: a, destStat: c });
  });
}
function _E(e, t, r, n) {
  const { srcStat: i, destStat: s } = gE(e, t, n);
  if (s) {
    if (io(i, s)) {
      const o = Je.basename(e), a = Je.basename(t);
      if (r === "move" && o !== a && o.toLowerCase() === a.toLowerCase())
        return { srcStat: i, destStat: s, isChangingCase: !0 };
      throw new Error("Source and destination must not be the same.");
    }
    if (i.isDirectory() && !s.isDirectory())
      throw new Error(`Cannot overwrite non-directory '${t}' with directory '${e}'.`);
    if (!i.isDirectory() && s.isDirectory())
      throw new Error(`Cannot overwrite directory '${t}' with non-directory '${e}'.`);
  }
  if (i.isDirectory() && Tu(e, t))
    throw new Error(Za(e, t, r));
  return { srcStat: i, destStat: s };
}
function cg(e, t, r, n, i) {
  const s = Je.resolve(Je.dirname(e)), o = Je.resolve(Je.dirname(r));
  if (o === s || o === Je.parse(o).root) return i();
  Ri.stat(o, { bigint: !0 }, (a, c) => a ? a.code === "ENOENT" ? i() : i(a) : io(t, c) ? i(new Error(Za(e, r, n))) : cg(e, t, o, n, i));
}
function lg(e, t, r, n) {
  const i = Je.resolve(Je.dirname(e)), s = Je.resolve(Je.dirname(r));
  if (s === i || s === Je.parse(s).root) return;
  let o;
  try {
    o = Ri.statSync(s, { bigint: !0 });
  } catch (a) {
    if (a.code === "ENOENT") return;
    throw a;
  }
  if (io(t, o))
    throw new Error(Za(e, r, n));
  return lg(e, t, s, n);
}
function io(e, t) {
  return t.ino && t.dev && t.ino === e.ino && t.dev === e.dev;
}
function Tu(e, t) {
  const r = Je.resolve(e).split(Je.sep).filter((i) => i), n = Je.resolve(t).split(Je.sep).filter((i) => i);
  return r.reduce((i, s, o) => i && n[o] === s, !0);
}
function Za(e, t, r) {
  return `Cannot ${r} '${e}' to a subdirectory of itself, '${t}'.`;
}
var Ui = {
  checkPaths: vE,
  checkPathsSync: _E,
  checkParentPaths: cg,
  checkParentPathsSync: lg,
  isSrcSubdir: Tu,
  areIdentical: io
};
const It = ze, ks = we, $E = hr.mkdirs, wE = Xn.pathExists, EE = ag.utimesMillis, Ds = Ui;
function SE(e, t, r, n) {
  typeof r == "function" && !n ? (n = r, r = {}) : typeof r == "function" && (r = { filter: r }), n = n || function() {
  }, r = r || {}, r.clobber = "clobber" in r ? !!r.clobber : !0, r.overwrite = "overwrite" in r ? !!r.overwrite : r.clobber, r.preserveTimestamps && process.arch === "ia32" && process.emitWarning(
    `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
    "Warning",
    "fs-extra-WARN0001"
  ), Ds.checkPaths(e, t, "copy", r, (i, s) => {
    if (i) return n(i);
    const { srcStat: o, destStat: a } = s;
    Ds.checkParentPaths(e, o, t, "copy", (c) => c ? n(c) : r.filter ? ug(Nh, a, e, t, r, n) : Nh(a, e, t, r, n));
  });
}
function Nh(e, t, r, n, i) {
  const s = ks.dirname(r);
  wE(s, (o, a) => {
    if (o) return i(o);
    if (a) return Na(e, t, r, n, i);
    $E(s, (c) => c ? i(c) : Na(e, t, r, n, i));
  });
}
function ug(e, t, r, n, i, s) {
  Promise.resolve(i.filter(r, n)).then((o) => o ? e(t, r, n, i, s) : s(), (o) => s(o));
}
function bE(e, t, r, n, i) {
  return n.filter ? ug(Na, e, t, r, n, i) : Na(e, t, r, n, i);
}
function Na(e, t, r, n, i) {
  (n.dereference ? It.stat : It.lstat)(t, (o, a) => o ? i(o) : a.isDirectory() ? CE(a, e, t, r, n, i) : a.isFile() || a.isCharacterDevice() || a.isBlockDevice() ? PE(a, e, t, r, n, i) : a.isSymbolicLink() ? DE(e, t, r, n, i) : a.isSocket() ? i(new Error(`Cannot copy a socket file: ${t}`)) : a.isFIFO() ? i(new Error(`Cannot copy a FIFO pipe: ${t}`)) : i(new Error(`Unknown file: ${t}`)));
}
function PE(e, t, r, n, i, s) {
  return t ? TE(e, r, n, i, s) : fg(e, r, n, i, s);
}
function TE(e, t, r, n, i) {
  if (n.overwrite)
    It.unlink(r, (s) => s ? i(s) : fg(e, t, r, n, i));
  else return n.errorOnExist ? i(new Error(`'${r}' already exists`)) : i();
}
function fg(e, t, r, n, i) {
  It.copyFile(t, r, (s) => s ? i(s) : n.preserveTimestamps ? AE(e.mode, t, r, i) : ec(r, e.mode, i));
}
function AE(e, t, r, n) {
  return NE(e) ? OE(r, e, (i) => i ? n(i) : Oh(e, t, r, n)) : Oh(e, t, r, n);
}
function NE(e) {
  return (e & 128) === 0;
}
function OE(e, t, r) {
  return ec(e, t | 128, r);
}
function Oh(e, t, r, n) {
  RE(t, r, (i) => i ? n(i) : ec(r, e, n));
}
function ec(e, t, r) {
  return It.chmod(e, t, r);
}
function RE(e, t, r) {
  It.stat(e, (n, i) => n ? r(n) : EE(t, i.atime, i.mtime, r));
}
function CE(e, t, r, n, i, s) {
  return t ? dg(r, n, i, s) : IE(e.mode, r, n, i, s);
}
function IE(e, t, r, n, i) {
  It.mkdir(r, (s) => {
    if (s) return i(s);
    dg(t, r, n, (o) => o ? i(o) : ec(r, e, i));
  });
}
function dg(e, t, r, n) {
  It.readdir(e, (i, s) => i ? n(i) : hg(s, e, t, r, n));
}
function hg(e, t, r, n, i) {
  const s = e.pop();
  return s ? kE(e, s, t, r, n, i) : i();
}
function kE(e, t, r, n, i, s) {
  const o = ks.join(r, t), a = ks.join(n, t);
  Ds.checkPaths(o, a, "copy", i, (c, u) => {
    if (c) return s(c);
    const { destStat: l } = u;
    bE(l, o, a, i, (f) => f ? s(f) : hg(e, r, n, i, s));
  });
}
function DE(e, t, r, n, i) {
  It.readlink(t, (s, o) => {
    if (s) return i(s);
    if (n.dereference && (o = ks.resolve(process.cwd(), o)), e)
      It.readlink(r, (a, c) => a ? a.code === "EINVAL" || a.code === "UNKNOWN" ? It.symlink(o, r, i) : i(a) : (n.dereference && (c = ks.resolve(process.cwd(), c)), Ds.isSrcSubdir(o, c) ? i(new Error(`Cannot copy '${o}' to a subdirectory of itself, '${c}'.`)) : e.isDirectory() && Ds.isSrcSubdir(c, o) ? i(new Error(`Cannot overwrite '${c}' with '${o}'.`)) : FE(o, r, i)));
    else
      return It.symlink(o, r, i);
  });
}
function FE(e, t, r) {
  It.unlink(t, (n) => n ? r(n) : It.symlink(e, t, r));
}
var jE = SE;
const ht = ze, Fs = we, LE = hr.mkdirsSync, ME = ag.utimesMillisSync, js = Ui;
function UE(e, t, r) {
  typeof r == "function" && (r = { filter: r }), r = r || {}, r.clobber = "clobber" in r ? !!r.clobber : !0, r.overwrite = "overwrite" in r ? !!r.overwrite : r.clobber, r.preserveTimestamps && process.arch === "ia32" && process.emitWarning(
    `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
    "Warning",
    "fs-extra-WARN0002"
  );
  const { srcStat: n, destStat: i } = js.checkPathsSync(e, t, "copy", r);
  return js.checkParentPathsSync(e, n, t, "copy"), xE(i, e, t, r);
}
function xE(e, t, r, n) {
  if (n.filter && !n.filter(t, r)) return;
  const i = Fs.dirname(r);
  return ht.existsSync(i) || LE(i), pg(e, t, r, n);
}
function qE(e, t, r, n) {
  if (!(n.filter && !n.filter(t, r)))
    return pg(e, t, r, n);
}
function pg(e, t, r, n) {
  const s = (n.dereference ? ht.statSync : ht.lstatSync)(t);
  if (s.isDirectory()) return WE(s, e, t, r, n);
  if (s.isFile() || s.isCharacterDevice() || s.isBlockDevice()) return BE(s, e, t, r, n);
  if (s.isSymbolicLink()) return XE(e, t, r, n);
  throw s.isSocket() ? new Error(`Cannot copy a socket file: ${t}`) : s.isFIFO() ? new Error(`Cannot copy a FIFO pipe: ${t}`) : new Error(`Unknown file: ${t}`);
}
function BE(e, t, r, n, i) {
  return t ? VE(e, r, n, i) : mg(e, r, n, i);
}
function VE(e, t, r, n) {
  if (n.overwrite)
    return ht.unlinkSync(r), mg(e, t, r, n);
  if (n.errorOnExist)
    throw new Error(`'${r}' already exists`);
}
function mg(e, t, r, n) {
  return ht.copyFileSync(t, r), n.preserveTimestamps && HE(e.mode, t, r), Au(r, e.mode);
}
function HE(e, t, r) {
  return GE(e) && zE(r, e), KE(t, r);
}
function GE(e) {
  return (e & 128) === 0;
}
function zE(e, t) {
  return Au(e, t | 128);
}
function Au(e, t) {
  return ht.chmodSync(e, t);
}
function KE(e, t) {
  const r = ht.statSync(e);
  return ME(t, r.atime, r.mtime);
}
function WE(e, t, r, n, i) {
  return t ? yg(r, n, i) : YE(e.mode, r, n, i);
}
function YE(e, t, r, n) {
  return ht.mkdirSync(r), yg(t, r, n), Au(r, e);
}
function yg(e, t, r) {
  ht.readdirSync(e).forEach((n) => JE(n, e, t, r));
}
function JE(e, t, r, n) {
  const i = Fs.join(t, e), s = Fs.join(r, e), { destStat: o } = js.checkPathsSync(i, s, "copy", n);
  return qE(o, i, s, n);
}
function XE(e, t, r, n) {
  let i = ht.readlinkSync(t);
  if (n.dereference && (i = Fs.resolve(process.cwd(), i)), e) {
    let s;
    try {
      s = ht.readlinkSync(r);
    } catch (o) {
      if (o.code === "EINVAL" || o.code === "UNKNOWN") return ht.symlinkSync(i, r);
      throw o;
    }
    if (n.dereference && (s = Fs.resolve(process.cwd(), s)), js.isSrcSubdir(i, s))
      throw new Error(`Cannot copy '${i}' to a subdirectory of itself, '${s}'.`);
    if (ht.statSync(r).isDirectory() && js.isSrcSubdir(s, i))
      throw new Error(`Cannot overwrite '${s}' with '${i}'.`);
    return QE(i, r);
  } else
    return ht.symlinkSync(i, r);
}
function QE(e, t) {
  return ht.unlinkSync(t), ht.symlinkSync(e, t);
}
var ZE = UE;
const eS = be.fromCallback;
var Nu = {
  copy: eS(jE),
  copySync: ZE
};
const Rh = ze, gg = we, Oe = Xy, Ls = process.platform === "win32";
function vg(e) {
  [
    "unlink",
    "chmod",
    "stat",
    "lstat",
    "rmdir",
    "readdir"
  ].forEach((r) => {
    e[r] = e[r] || Rh[r], r = r + "Sync", e[r] = e[r] || Rh[r];
  }), e.maxBusyTries = e.maxBusyTries || 3;
}
function Ou(e, t, r) {
  let n = 0;
  typeof t == "function" && (r = t, t = {}), Oe(e, "rimraf: missing path"), Oe.strictEqual(typeof e, "string", "rimraf: path should be a string"), Oe.strictEqual(typeof r, "function", "rimraf: callback function required"), Oe(t, "rimraf: invalid options argument provided"), Oe.strictEqual(typeof t, "object", "rimraf: options should be object"), vg(t), Ch(e, t, function i(s) {
    if (s) {
      if ((s.code === "EBUSY" || s.code === "ENOTEMPTY" || s.code === "EPERM") && n < t.maxBusyTries) {
        n++;
        const o = n * 100;
        return setTimeout(() => Ch(e, t, i), o);
      }
      s.code === "ENOENT" && (s = null);
    }
    r(s);
  });
}
function Ch(e, t, r) {
  Oe(e), Oe(t), Oe(typeof r == "function"), t.lstat(e, (n, i) => {
    if (n && n.code === "ENOENT")
      return r(null);
    if (n && n.code === "EPERM" && Ls)
      return Ih(e, t, n, r);
    if (i && i.isDirectory())
      return da(e, t, n, r);
    t.unlink(e, (s) => {
      if (s) {
        if (s.code === "ENOENT")
          return r(null);
        if (s.code === "EPERM")
          return Ls ? Ih(e, t, s, r) : da(e, t, s, r);
        if (s.code === "EISDIR")
          return da(e, t, s, r);
      }
      return r(s);
    });
  });
}
function Ih(e, t, r, n) {
  Oe(e), Oe(t), Oe(typeof n == "function"), t.chmod(e, 438, (i) => {
    i ? n(i.code === "ENOENT" ? null : r) : t.stat(e, (s, o) => {
      s ? n(s.code === "ENOENT" ? null : r) : o.isDirectory() ? da(e, t, r, n) : t.unlink(e, n);
    });
  });
}
function kh(e, t, r) {
  let n;
  Oe(e), Oe(t);
  try {
    t.chmodSync(e, 438);
  } catch (i) {
    if (i.code === "ENOENT")
      return;
    throw r;
  }
  try {
    n = t.statSync(e);
  } catch (i) {
    if (i.code === "ENOENT")
      return;
    throw r;
  }
  n.isDirectory() ? ha(e, t, r) : t.unlinkSync(e);
}
function da(e, t, r, n) {
  Oe(e), Oe(t), Oe(typeof n == "function"), t.rmdir(e, (i) => {
    i && (i.code === "ENOTEMPTY" || i.code === "EEXIST" || i.code === "EPERM") ? tS(e, t, n) : i && i.code === "ENOTDIR" ? n(r) : n(i);
  });
}
function tS(e, t, r) {
  Oe(e), Oe(t), Oe(typeof r == "function"), t.readdir(e, (n, i) => {
    if (n) return r(n);
    let s = i.length, o;
    if (s === 0) return t.rmdir(e, r);
    i.forEach((a) => {
      Ou(gg.join(e, a), t, (c) => {
        if (!o) {
          if (c) return r(o = c);
          --s === 0 && t.rmdir(e, r);
        }
      });
    });
  });
}
function _g(e, t) {
  let r;
  t = t || {}, vg(t), Oe(e, "rimraf: missing path"), Oe.strictEqual(typeof e, "string", "rimraf: path should be a string"), Oe(t, "rimraf: missing options"), Oe.strictEqual(typeof t, "object", "rimraf: options should be object");
  try {
    r = t.lstatSync(e);
  } catch (n) {
    if (n.code === "ENOENT")
      return;
    n.code === "EPERM" && Ls && kh(e, t, n);
  }
  try {
    r && r.isDirectory() ? ha(e, t, null) : t.unlinkSync(e);
  } catch (n) {
    if (n.code === "ENOENT")
      return;
    if (n.code === "EPERM")
      return Ls ? kh(e, t, n) : ha(e, t, n);
    if (n.code !== "EISDIR")
      throw n;
    ha(e, t, n);
  }
}
function ha(e, t, r) {
  Oe(e), Oe(t);
  try {
    t.rmdirSync(e);
  } catch (n) {
    if (n.code === "ENOTDIR")
      throw r;
    if (n.code === "ENOTEMPTY" || n.code === "EEXIST" || n.code === "EPERM")
      rS(e, t);
    else if (n.code !== "ENOENT")
      throw n;
  }
}
function rS(e, t) {
  if (Oe(e), Oe(t), t.readdirSync(e).forEach((r) => _g(gg.join(e, r), t)), Ls) {
    const r = Date.now();
    do
      try {
        return t.rmdirSync(e, t);
      } catch {
      }
    while (Date.now() - r < 500);
  } else
    return t.rmdirSync(e, t);
}
var nS = Ou;
Ou.sync = _g;
const Oa = ze, iS = be.fromCallback, $g = nS;
function sS(e, t) {
  if (Oa.rm) return Oa.rm(e, { recursive: !0, force: !0 }, t);
  $g(e, t);
}
function oS(e) {
  if (Oa.rmSync) return Oa.rmSync(e, { recursive: !0, force: !0 });
  $g.sync(e);
}
var tc = {
  remove: iS(sS),
  removeSync: oS
};
const aS = be.fromPromise, wg = Jn, Eg = we, Sg = hr, bg = tc, Dh = aS(async function(t) {
  let r;
  try {
    r = await wg.readdir(t);
  } catch {
    return Sg.mkdirs(t);
  }
  return Promise.all(r.map((n) => bg.remove(Eg.join(t, n))));
});
function Fh(e) {
  let t;
  try {
    t = wg.readdirSync(e);
  } catch {
    return Sg.mkdirsSync(e);
  }
  t.forEach((r) => {
    r = Eg.join(e, r), bg.removeSync(r);
  });
}
var cS = {
  emptyDirSync: Fh,
  emptydirSync: Fh,
  emptyDir: Dh,
  emptydir: Dh
};
const lS = be.fromCallback, Pg = we, en = ze, Tg = hr;
function uS(e, t) {
  function r() {
    en.writeFile(e, "", (n) => {
      if (n) return t(n);
      t();
    });
  }
  en.stat(e, (n, i) => {
    if (!n && i.isFile()) return t();
    const s = Pg.dirname(e);
    en.stat(s, (o, a) => {
      if (o)
        return o.code === "ENOENT" ? Tg.mkdirs(s, (c) => {
          if (c) return t(c);
          r();
        }) : t(o);
      a.isDirectory() ? r() : en.readdir(s, (c) => {
        if (c) return t(c);
      });
    });
  });
}
function fS(e) {
  let t;
  try {
    t = en.statSync(e);
  } catch {
  }
  if (t && t.isFile()) return;
  const r = Pg.dirname(e);
  try {
    en.statSync(r).isDirectory() || en.readdirSync(r);
  } catch (n) {
    if (n && n.code === "ENOENT") Tg.mkdirsSync(r);
    else throw n;
  }
  en.writeFileSync(e, "");
}
var dS = {
  createFile: lS(uS),
  createFileSync: fS
};
const hS = be.fromCallback, Ag = we, Jr = ze, Ng = hr, pS = Xn.pathExists, { areIdentical: Og } = Ui;
function mS(e, t, r) {
  function n(i, s) {
    Jr.link(i, s, (o) => {
      if (o) return r(o);
      r(null);
    });
  }
  Jr.lstat(t, (i, s) => {
    Jr.lstat(e, (o, a) => {
      if (o)
        return o.message = o.message.replace("lstat", "ensureLink"), r(o);
      if (s && Og(a, s)) return r(null);
      const c = Ag.dirname(t);
      pS(c, (u, l) => {
        if (u) return r(u);
        if (l) return n(e, t);
        Ng.mkdirs(c, (f) => {
          if (f) return r(f);
          n(e, t);
        });
      });
    });
  });
}
function yS(e, t) {
  let r;
  try {
    r = Jr.lstatSync(t);
  } catch {
  }
  try {
    const s = Jr.lstatSync(e);
    if (r && Og(s, r)) return;
  } catch (s) {
    throw s.message = s.message.replace("lstat", "ensureLink"), s;
  }
  const n = Ag.dirname(t);
  return Jr.existsSync(n) || Ng.mkdirsSync(n), Jr.linkSync(e, t);
}
var gS = {
  createLink: hS(mS),
  createLinkSync: yS
};
const tn = we, vs = ze, vS = Xn.pathExists;
function _S(e, t, r) {
  if (tn.isAbsolute(e))
    return vs.lstat(e, (n) => n ? (n.message = n.message.replace("lstat", "ensureSymlink"), r(n)) : r(null, {
      toCwd: e,
      toDst: e
    }));
  {
    const n = tn.dirname(t), i = tn.join(n, e);
    return vS(i, (s, o) => s ? r(s) : o ? r(null, {
      toCwd: i,
      toDst: e
    }) : vs.lstat(e, (a) => a ? (a.message = a.message.replace("lstat", "ensureSymlink"), r(a)) : r(null, {
      toCwd: e,
      toDst: tn.relative(n, e)
    })));
  }
}
function $S(e, t) {
  let r;
  if (tn.isAbsolute(e)) {
    if (r = vs.existsSync(e), !r) throw new Error("absolute srcpath does not exist");
    return {
      toCwd: e,
      toDst: e
    };
  } else {
    const n = tn.dirname(t), i = tn.join(n, e);
    if (r = vs.existsSync(i), r)
      return {
        toCwd: i,
        toDst: e
      };
    if (r = vs.existsSync(e), !r) throw new Error("relative srcpath does not exist");
    return {
      toCwd: e,
      toDst: tn.relative(n, e)
    };
  }
}
var wS = {
  symlinkPaths: _S,
  symlinkPathsSync: $S
};
const Rg = ze;
function ES(e, t, r) {
  if (r = typeof t == "function" ? t : r, t = typeof t == "function" ? !1 : t, t) return r(null, t);
  Rg.lstat(e, (n, i) => {
    if (n) return r(null, "file");
    t = i && i.isDirectory() ? "dir" : "file", r(null, t);
  });
}
function SS(e, t) {
  let r;
  if (t) return t;
  try {
    r = Rg.lstatSync(e);
  } catch {
    return "file";
  }
  return r && r.isDirectory() ? "dir" : "file";
}
var bS = {
  symlinkType: ES,
  symlinkTypeSync: SS
};
const PS = be.fromCallback, Cg = we, Qt = Jn, Ig = hr, TS = Ig.mkdirs, AS = Ig.mkdirsSync, kg = wS, NS = kg.symlinkPaths, OS = kg.symlinkPathsSync, Dg = bS, RS = Dg.symlinkType, CS = Dg.symlinkTypeSync, IS = Xn.pathExists, { areIdentical: Fg } = Ui;
function kS(e, t, r, n) {
  n = typeof r == "function" ? r : n, r = typeof r == "function" ? !1 : r, Qt.lstat(t, (i, s) => {
    !i && s.isSymbolicLink() ? Promise.all([
      Qt.stat(e),
      Qt.stat(t)
    ]).then(([o, a]) => {
      if (Fg(o, a)) return n(null);
      jh(e, t, r, n);
    }) : jh(e, t, r, n);
  });
}
function jh(e, t, r, n) {
  NS(e, t, (i, s) => {
    if (i) return n(i);
    e = s.toDst, RS(s.toCwd, r, (o, a) => {
      if (o) return n(o);
      const c = Cg.dirname(t);
      IS(c, (u, l) => {
        if (u) return n(u);
        if (l) return Qt.symlink(e, t, a, n);
        TS(c, (f) => {
          if (f) return n(f);
          Qt.symlink(e, t, a, n);
        });
      });
    });
  });
}
function DS(e, t, r) {
  let n;
  try {
    n = Qt.lstatSync(t);
  } catch {
  }
  if (n && n.isSymbolicLink()) {
    const a = Qt.statSync(e), c = Qt.statSync(t);
    if (Fg(a, c)) return;
  }
  const i = OS(e, t);
  e = i.toDst, r = CS(i.toCwd, r);
  const s = Cg.dirname(t);
  return Qt.existsSync(s) || AS(s), Qt.symlinkSync(e, t, r);
}
var FS = {
  createSymlink: PS(kS),
  createSymlinkSync: DS
};
const { createFile: Lh, createFileSync: Mh } = dS, { createLink: Uh, createLinkSync: xh } = gS, { createSymlink: qh, createSymlinkSync: Bh } = FS;
var jS = {
  // file
  createFile: Lh,
  createFileSync: Mh,
  ensureFile: Lh,
  ensureFileSync: Mh,
  // link
  createLink: Uh,
  createLinkSync: xh,
  ensureLink: Uh,
  ensureLinkSync: xh,
  // symlink
  createSymlink: qh,
  createSymlinkSync: Bh,
  ensureSymlink: qh,
  ensureSymlinkSync: Bh
};
function LS(e, { EOL: t = `
`, finalEOL: r = !0, replacer: n = null, spaces: i } = {}) {
  const s = r ? t : "";
  return JSON.stringify(e, n, i).replace(/\n/g, t) + s;
}
function MS(e) {
  return Buffer.isBuffer(e) && (e = e.toString("utf8")), e.replace(/^\uFEFF/, "");
}
var so = { stringify: LS, stripBom: MS };
let Ci;
try {
  Ci = ze;
} catch {
  Ci = pn;
}
const rc = be, { stringify: jg, stripBom: Lg } = so;
async function US(e, t = {}) {
  typeof t == "string" && (t = { encoding: t });
  const r = t.fs || Ci, n = "throws" in t ? t.throws : !0;
  let i = await rc.fromCallback(r.readFile)(e, t);
  i = Lg(i);
  let s;
  try {
    s = JSON.parse(i, t ? t.reviver : null);
  } catch (o) {
    if (n)
      throw o.message = `${e}: ${o.message}`, o;
    return null;
  }
  return s;
}
const xS = rc.fromPromise(US);
function qS(e, t = {}) {
  typeof t == "string" && (t = { encoding: t });
  const r = t.fs || Ci, n = "throws" in t ? t.throws : !0;
  try {
    let i = r.readFileSync(e, t);
    return i = Lg(i), JSON.parse(i, t.reviver);
  } catch (i) {
    if (n)
      throw i.message = `${e}: ${i.message}`, i;
    return null;
  }
}
async function BS(e, t, r = {}) {
  const n = r.fs || Ci, i = jg(t, r);
  await rc.fromCallback(n.writeFile)(e, i, r);
}
const VS = rc.fromPromise(BS);
function HS(e, t, r = {}) {
  const n = r.fs || Ci, i = jg(t, r);
  return n.writeFileSync(e, i, r);
}
var Mg = {
  readFile: xS,
  readFileSync: qS,
  writeFile: VS,
  writeFileSync: HS
};
const Co = Mg;
var GS = {
  // jsonfile exports
  readJson: Co.readFile,
  readJsonSync: Co.readFileSync,
  writeJson: Co.writeFile,
  writeJsonSync: Co.writeFileSync
};
const zS = be.fromCallback, _s = ze, Ug = we, xg = hr, KS = Xn.pathExists;
function WS(e, t, r, n) {
  typeof r == "function" && (n = r, r = "utf8");
  const i = Ug.dirname(e);
  KS(i, (s, o) => {
    if (s) return n(s);
    if (o) return _s.writeFile(e, t, r, n);
    xg.mkdirs(i, (a) => {
      if (a) return n(a);
      _s.writeFile(e, t, r, n);
    });
  });
}
function YS(e, ...t) {
  const r = Ug.dirname(e);
  if (_s.existsSync(r))
    return _s.writeFileSync(e, ...t);
  xg.mkdirsSync(r), _s.writeFileSync(e, ...t);
}
var Ru = {
  outputFile: zS(WS),
  outputFileSync: YS
};
const { stringify: JS } = so, { outputFile: XS } = Ru;
async function QS(e, t, r = {}) {
  const n = JS(t, r);
  await XS(e, n, r);
}
var ZS = QS;
const { stringify: eb } = so, { outputFileSync: tb } = Ru;
function rb(e, t, r) {
  const n = eb(t, r);
  tb(e, n, r);
}
var nb = rb;
const ib = be.fromPromise, St = GS;
St.outputJson = ib(ZS);
St.outputJsonSync = nb;
St.outputJSON = St.outputJson;
St.outputJSONSync = St.outputJsonSync;
St.writeJSON = St.writeJson;
St.writeJSONSync = St.writeJsonSync;
St.readJSON = St.readJson;
St.readJSONSync = St.readJsonSync;
var sb = St;
const ob = ze, ql = we, ab = Nu.copy, qg = tc.remove, cb = hr.mkdirp, lb = Xn.pathExists, Vh = Ui;
function ub(e, t, r, n) {
  typeof r == "function" && (n = r, r = {}), r = r || {};
  const i = r.overwrite || r.clobber || !1;
  Vh.checkPaths(e, t, "move", r, (s, o) => {
    if (s) return n(s);
    const { srcStat: a, isChangingCase: c = !1 } = o;
    Vh.checkParentPaths(e, a, t, "move", (u) => {
      if (u) return n(u);
      if (fb(t)) return Hh(e, t, i, c, n);
      cb(ql.dirname(t), (l) => l ? n(l) : Hh(e, t, i, c, n));
    });
  });
}
function fb(e) {
  const t = ql.dirname(e);
  return ql.parse(t).root === t;
}
function Hh(e, t, r, n, i) {
  if (n) return Wc(e, t, r, i);
  if (r)
    return qg(t, (s) => s ? i(s) : Wc(e, t, r, i));
  lb(t, (s, o) => s ? i(s) : o ? i(new Error("dest already exists.")) : Wc(e, t, r, i));
}
function Wc(e, t, r, n) {
  ob.rename(e, t, (i) => i ? i.code !== "EXDEV" ? n(i) : db(e, t, r, n) : n());
}
function db(e, t, r, n) {
  ab(e, t, {
    overwrite: r,
    errorOnExist: !0
  }, (s) => s ? n(s) : qg(e, n));
}
var hb = ub;
const Bg = ze, Bl = we, pb = Nu.copySync, Vg = tc.removeSync, mb = hr.mkdirpSync, Gh = Ui;
function yb(e, t, r) {
  r = r || {};
  const n = r.overwrite || r.clobber || !1, { srcStat: i, isChangingCase: s = !1 } = Gh.checkPathsSync(e, t, "move", r);
  return Gh.checkParentPathsSync(e, i, t, "move"), gb(t) || mb(Bl.dirname(t)), vb(e, t, n, s);
}
function gb(e) {
  const t = Bl.dirname(e);
  return Bl.parse(t).root === t;
}
function vb(e, t, r, n) {
  if (n) return Yc(e, t, r);
  if (r)
    return Vg(t), Yc(e, t, r);
  if (Bg.existsSync(t)) throw new Error("dest already exists.");
  return Yc(e, t, r);
}
function Yc(e, t, r) {
  try {
    Bg.renameSync(e, t);
  } catch (n) {
    if (n.code !== "EXDEV") throw n;
    return _b(e, t, r);
  }
}
function _b(e, t, r) {
  return pb(e, t, {
    overwrite: r,
    errorOnExist: !0
  }), Vg(e);
}
var $b = yb;
const wb = be.fromCallback;
var Eb = {
  move: wb(hb),
  moveSync: $b
}, mn = {
  // Export promiseified graceful-fs:
  ...Jn,
  // Export extra methods:
  ...Nu,
  ...cS,
  ...jS,
  ...sb,
  ...hr,
  ...Eb,
  ...Ru,
  ...Xn,
  ...tc
}, Fr = {}, ln = {}, Qe = {}, un = {};
Object.defineProperty(un, "__esModule", { value: !0 });
un.CancellationError = un.CancellationToken = void 0;
const Sb = Qy;
class bb extends Sb.EventEmitter {
  get cancelled() {
    return this._cancelled || this._parent != null && this._parent.cancelled;
  }
  set parent(t) {
    this.removeParentCancelHandler(), this._parent = t, this.parentCancelHandler = () => this.cancel(), this._parent.onCancel(this.parentCancelHandler);
  }
  // babel cannot compile ... correctly for super calls
  constructor(t) {
    super(), this.parentCancelHandler = null, this._parent = null, this._cancelled = !1, t != null && (this.parent = t);
  }
  cancel() {
    this._cancelled = !0, this.emit("cancel");
  }
  onCancel(t) {
    this.cancelled ? t() : this.once("cancel", t);
  }
  createPromise(t) {
    if (this.cancelled)
      return Promise.reject(new Vl());
    const r = () => {
      if (n != null)
        try {
          this.removeListener("cancel", n), n = null;
        } catch {
        }
    };
    let n = null;
    return new Promise((i, s) => {
      let o = null;
      if (n = () => {
        try {
          o != null && (o(), o = null);
        } finally {
          s(new Vl());
        }
      }, this.cancelled) {
        n();
        return;
      }
      this.onCancel(n), t(i, s, (a) => {
        o = a;
      });
    }).then((i) => (r(), i)).catch((i) => {
      throw r(), i;
    });
  }
  removeParentCancelHandler() {
    const t = this._parent;
    t != null && this.parentCancelHandler != null && (t.removeListener("cancel", this.parentCancelHandler), this.parentCancelHandler = null);
  }
  dispose() {
    try {
      this.removeParentCancelHandler();
    } finally {
      this.removeAllListeners(), this._parent = null;
    }
  }
}
un.CancellationToken = bb;
class Vl extends Error {
  constructor() {
    super("cancelled");
  }
}
un.CancellationError = Vl;
var xi = {};
Object.defineProperty(xi, "__esModule", { value: !0 });
xi.newError = Pb;
function Pb(e, t) {
  const r = new Error(e);
  return r.code = t, r;
}
var Et = {}, Hl = { exports: {} }, Io = { exports: {} }, Jc, zh;
function Tb() {
  if (zh) return Jc;
  zh = 1;
  var e = 1e3, t = e * 60, r = t * 60, n = r * 24, i = n * 7, s = n * 365.25;
  Jc = function(l, f) {
    f = f || {};
    var h = typeof l;
    if (h === "string" && l.length > 0)
      return o(l);
    if (h === "number" && isFinite(l))
      return f.long ? c(l) : a(l);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(l)
    );
  };
  function o(l) {
    if (l = String(l), !(l.length > 100)) {
      var f = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        l
      );
      if (f) {
        var h = parseFloat(f[1]), p = (f[2] || "ms").toLowerCase();
        switch (p) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return h * s;
          case "weeks":
          case "week":
          case "w":
            return h * i;
          case "days":
          case "day":
          case "d":
            return h * n;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return h * r;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return h * t;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return h * e;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return h;
          default:
            return;
        }
      }
    }
  }
  function a(l) {
    var f = Math.abs(l);
    return f >= n ? Math.round(l / n) + "d" : f >= r ? Math.round(l / r) + "h" : f >= t ? Math.round(l / t) + "m" : f >= e ? Math.round(l / e) + "s" : l + "ms";
  }
  function c(l) {
    var f = Math.abs(l);
    return f >= n ? u(l, f, n, "day") : f >= r ? u(l, f, r, "hour") : f >= t ? u(l, f, t, "minute") : f >= e ? u(l, f, e, "second") : l + " ms";
  }
  function u(l, f, h, p) {
    var y = f >= h * 1.5;
    return Math.round(l / h) + " " + p + (y ? "s" : "");
  }
  return Jc;
}
var Xc, Kh;
function Hg() {
  if (Kh) return Xc;
  Kh = 1;
  function e(t) {
    n.debug = n, n.default = n, n.coerce = u, n.disable = a, n.enable = s, n.enabled = c, n.humanize = Tb(), n.destroy = l, Object.keys(t).forEach((f) => {
      n[f] = t[f];
    }), n.names = [], n.skips = [], n.formatters = {};
    function r(f) {
      let h = 0;
      for (let p = 0; p < f.length; p++)
        h = (h << 5) - h + f.charCodeAt(p), h |= 0;
      return n.colors[Math.abs(h) % n.colors.length];
    }
    n.selectColor = r;
    function n(f) {
      let h, p = null, y, _;
      function v(...m) {
        if (!v.enabled)
          return;
        const w = v, P = Number(/* @__PURE__ */ new Date()), C = P - (h || P);
        w.diff = C, w.prev = h, w.curr = P, h = P, m[0] = n.coerce(m[0]), typeof m[0] != "string" && m.unshift("%O");
        let L = 0;
        m[0] = m[0].replace(/%([a-zA-Z%])/g, (Y, ue) => {
          if (Y === "%%")
            return "%";
          L++;
          const R = n.formatters[ue];
          if (typeof R == "function") {
            const ne = m[L];
            Y = R.call(w, ne), m.splice(L, 1), L--;
          }
          return Y;
        }), n.formatArgs.call(w, m), (w.log || n.log).apply(w, m);
      }
      return v.namespace = f, v.useColors = n.useColors(), v.color = n.selectColor(f), v.extend = i, v.destroy = n.destroy, Object.defineProperty(v, "enabled", {
        enumerable: !0,
        configurable: !1,
        get: () => p !== null ? p : (y !== n.namespaces && (y = n.namespaces, _ = n.enabled(f)), _),
        set: (m) => {
          p = m;
        }
      }), typeof n.init == "function" && n.init(v), v;
    }
    function i(f, h) {
      const p = n(this.namespace + (typeof h > "u" ? ":" : h) + f);
      return p.log = this.log, p;
    }
    function s(f) {
      n.save(f), n.namespaces = f, n.names = [], n.skips = [];
      const h = (typeof f == "string" ? f : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
      for (const p of h)
        p[0] === "-" ? n.skips.push(p.slice(1)) : n.names.push(p);
    }
    function o(f, h) {
      let p = 0, y = 0, _ = -1, v = 0;
      for (; p < f.length; )
        if (y < h.length && (h[y] === f[p] || h[y] === "*"))
          h[y] === "*" ? (_ = y, v = p, y++) : (p++, y++);
        else if (_ !== -1)
          y = _ + 1, v++, p = v;
        else
          return !1;
      for (; y < h.length && h[y] === "*"; )
        y++;
      return y === h.length;
    }
    function a() {
      const f = [
        ...n.names,
        ...n.skips.map((h) => "-" + h)
      ].join(",");
      return n.enable(""), f;
    }
    function c(f) {
      for (const h of n.skips)
        if (o(f, h))
          return !1;
      for (const h of n.names)
        if (o(f, h))
          return !0;
      return !1;
    }
    function u(f) {
      return f instanceof Error ? f.stack || f.message : f;
    }
    function l() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }
    return n.enable(n.load()), n;
  }
  return Xc = e, Xc;
}
var Wh;
function Ab() {
  return Wh || (Wh = 1, function(e, t) {
    t.formatArgs = n, t.save = i, t.load = s, t.useColors = r, t.storage = o(), t.destroy = /* @__PURE__ */ (() => {
      let c = !1;
      return () => {
        c || (c = !0, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
      };
    })(), t.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function r() {
      if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs))
        return !0;
      if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))
        return !1;
      let c;
      return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && (c = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(c[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function n(c) {
      if (c[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + c[0] + (this.useColors ? "%c " : " ") + "+" + e.exports.humanize(this.diff), !this.useColors)
        return;
      const u = "color: " + this.color;
      c.splice(1, 0, u, "color: inherit");
      let l = 0, f = 0;
      c[0].replace(/%[a-zA-Z%]/g, (h) => {
        h !== "%%" && (l++, h === "%c" && (f = l));
      }), c.splice(f, 0, u);
    }
    t.log = console.debug || console.log || (() => {
    });
    function i(c) {
      try {
        c ? t.storage.setItem("debug", c) : t.storage.removeItem("debug");
      } catch {
      }
    }
    function s() {
      let c;
      try {
        c = t.storage.getItem("debug") || t.storage.getItem("DEBUG");
      } catch {
      }
      return !c && typeof process < "u" && "env" in process && (c = process.env.DEBUG), c;
    }
    function o() {
      try {
        return localStorage;
      } catch {
      }
    }
    e.exports = Hg()(t);
    const { formatters: a } = e.exports;
    a.j = function(c) {
      try {
        return JSON.stringify(c);
      } catch (u) {
        return "[UnexpectedJSONParseError]: " + u.message;
      }
    };
  }(Io, Io.exports)), Io.exports;
}
var ko = { exports: {} }, Qc, Yh;
function Nb() {
  return Yh || (Yh = 1, Qc = (e, t = process.argv) => {
    const r = e.startsWith("-") ? "" : e.length === 1 ? "-" : "--", n = t.indexOf(r + e), i = t.indexOf("--");
    return n !== -1 && (i === -1 || n < i);
  }), Qc;
}
var Zc, Jh;
function Ob() {
  if (Jh) return Zc;
  Jh = 1;
  const e = Xa, t = Zy, r = Nb(), { env: n } = process;
  let i;
  r("no-color") || r("no-colors") || r("color=false") || r("color=never") ? i = 0 : (r("color") || r("colors") || r("color=true") || r("color=always")) && (i = 1), "FORCE_COLOR" in n && (n.FORCE_COLOR === "true" ? i = 1 : n.FORCE_COLOR === "false" ? i = 0 : i = n.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(n.FORCE_COLOR, 10), 3));
  function s(c) {
    return c === 0 ? !1 : {
      level: c,
      hasBasic: !0,
      has256: c >= 2,
      has16m: c >= 3
    };
  }
  function o(c, u) {
    if (i === 0)
      return 0;
    if (r("color=16m") || r("color=full") || r("color=truecolor"))
      return 3;
    if (r("color=256"))
      return 2;
    if (c && !u && i === void 0)
      return 0;
    const l = i || 0;
    if (n.TERM === "dumb")
      return l;
    if (process.platform === "win32") {
      const f = e.release().split(".");
      return Number(f[0]) >= 10 && Number(f[2]) >= 10586 ? Number(f[2]) >= 14931 ? 3 : 2 : 1;
    }
    if ("CI" in n)
      return ["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((f) => f in n) || n.CI_NAME === "codeship" ? 1 : l;
    if ("TEAMCITY_VERSION" in n)
      return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(n.TEAMCITY_VERSION) ? 1 : 0;
    if (n.COLORTERM === "truecolor")
      return 3;
    if ("TERM_PROGRAM" in n) {
      const f = parseInt((n.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
      switch (n.TERM_PROGRAM) {
        case "iTerm.app":
          return f >= 3 ? 3 : 2;
        case "Apple_Terminal":
          return 2;
      }
    }
    return /-256(color)?$/i.test(n.TERM) ? 2 : /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(n.TERM) || "COLORTERM" in n ? 1 : l;
  }
  function a(c) {
    const u = o(c, c && c.isTTY);
    return s(u);
  }
  return Zc = {
    supportsColor: a,
    stdout: s(o(!0, t.isatty(1))),
    stderr: s(o(!0, t.isatty(2)))
  }, Zc;
}
var Xh;
function Rb() {
  return Xh || (Xh = 1, function(e, t) {
    const r = Zy, n = Ja;
    t.init = l, t.log = a, t.formatArgs = s, t.save = c, t.load = u, t.useColors = i, t.destroy = n.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    ), t.colors = [6, 2, 3, 4, 5, 1];
    try {
      const h = Ob();
      h && (h.stderr || h).level >= 2 && (t.colors = [
        20,
        21,
        26,
        27,
        32,
        33,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        56,
        57,
        62,
        63,
        68,
        69,
        74,
        75,
        76,
        77,
        78,
        79,
        80,
        81,
        92,
        93,
        98,
        99,
        112,
        113,
        128,
        129,
        134,
        135,
        148,
        149,
        160,
        161,
        162,
        163,
        164,
        165,
        166,
        167,
        168,
        169,
        170,
        171,
        172,
        173,
        178,
        179,
        184,
        185,
        196,
        197,
        198,
        199,
        200,
        201,
        202,
        203,
        204,
        205,
        206,
        207,
        208,
        209,
        214,
        215,
        220,
        221
      ]);
    } catch {
    }
    t.inspectOpts = Object.keys(process.env).filter((h) => /^debug_/i.test(h)).reduce((h, p) => {
      const y = p.substring(6).toLowerCase().replace(/_([a-z])/g, (v, m) => m.toUpperCase());
      let _ = process.env[p];
      return /^(yes|on|true|enabled)$/i.test(_) ? _ = !0 : /^(no|off|false|disabled)$/i.test(_) ? _ = !1 : _ === "null" ? _ = null : _ = Number(_), h[y] = _, h;
    }, {});
    function i() {
      return "colors" in t.inspectOpts ? !!t.inspectOpts.colors : r.isatty(process.stderr.fd);
    }
    function s(h) {
      const { namespace: p, useColors: y } = this;
      if (y) {
        const _ = this.color, v = "\x1B[3" + (_ < 8 ? _ : "8;5;" + _), m = `  ${v};1m${p} \x1B[0m`;
        h[0] = m + h[0].split(`
`).join(`
` + m), h.push(v + "m+" + e.exports.humanize(this.diff) + "\x1B[0m");
      } else
        h[0] = o() + p + " " + h[0];
    }
    function o() {
      return t.inspectOpts.hideDate ? "" : (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function a(...h) {
      return process.stderr.write(n.formatWithOptions(t.inspectOpts, ...h) + `
`);
    }
    function c(h) {
      h ? process.env.DEBUG = h : delete process.env.DEBUG;
    }
    function u() {
      return process.env.DEBUG;
    }
    function l(h) {
      h.inspectOpts = {};
      const p = Object.keys(t.inspectOpts);
      for (let y = 0; y < p.length; y++)
        h.inspectOpts[p[y]] = t.inspectOpts[p[y]];
    }
    e.exports = Hg()(t);
    const { formatters: f } = e.exports;
    f.o = function(h) {
      return this.inspectOpts.colors = this.useColors, n.inspect(h, this.inspectOpts).split(`
`).map((p) => p.trim()).join(" ");
    }, f.O = function(h) {
      return this.inspectOpts.colors = this.useColors, n.inspect(h, this.inspectOpts);
    };
  }(ko, ko.exports)), ko.exports;
}
typeof process > "u" || process.type === "renderer" || process.browser === !0 || process.__nwjs ? Hl.exports = Ab() : Hl.exports = Rb();
var Cb = Hl.exports, oo = {};
Object.defineProperty(oo, "__esModule", { value: !0 });
oo.ProgressCallbackTransform = void 0;
const Ib = to;
class kb extends Ib.Transform {
  constructor(t, r, n) {
    super(), this.total = t, this.cancellationToken = r, this.onProgress = n, this.start = Date.now(), this.transferred = 0, this.delta = 0, this.nextUpdate = this.start + 1e3;
  }
  _transform(t, r, n) {
    if (this.cancellationToken.cancelled) {
      n(new Error("cancelled"), null);
      return;
    }
    this.transferred += t.length, this.delta += t.length;
    const i = Date.now();
    i >= this.nextUpdate && this.transferred !== this.total && (this.nextUpdate = i + 1e3, this.onProgress({
      total: this.total,
      delta: this.delta,
      transferred: this.transferred,
      percent: this.transferred / this.total * 100,
      bytesPerSecond: Math.round(this.transferred / ((i - this.start) / 1e3))
    }), this.delta = 0), n(null, t);
  }
  _flush(t) {
    if (this.cancellationToken.cancelled) {
      t(new Error("cancelled"));
      return;
    }
    this.onProgress({
      total: this.total,
      delta: this.delta,
      transferred: this.total,
      percent: 100,
      bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
    }), this.delta = 0, t(null);
  }
}
oo.ProgressCallbackTransform = kb;
Object.defineProperty(Et, "__esModule", { value: !0 });
Et.DigestTransform = Et.HttpExecutor = Et.HttpError = void 0;
Et.createHttpError = Gl;
Et.parseJson = qb;
Et.configureRequestOptionsFromUrl = zg;
Et.configureRequestUrl = Iu;
Et.safeGetHeader = bi;
Et.configureRequestOptions = Ca;
Et.safeStringifyJson = Ia;
const Db = no, Fb = Cb, jb = pn, Lb = to, Gg = Mi, Mb = un, Qh = xi, Ub = oo, rs = (0, Fb.default)("electron-builder");
function Gl(e, t = null) {
  return new Cu(e.statusCode || -1, `${e.statusCode} ${e.statusMessage}` + (t == null ? "" : `
` + JSON.stringify(t, null, "  ")) + `
Headers: ` + Ia(e.headers), t);
}
const xb = /* @__PURE__ */ new Map([
  [429, "Too many requests"],
  [400, "Bad request"],
  [403, "Forbidden"],
  [404, "Not found"],
  [405, "Method not allowed"],
  [406, "Not acceptable"],
  [408, "Request timeout"],
  [413, "Request entity too large"],
  [500, "Internal server error"],
  [502, "Bad gateway"],
  [503, "Service unavailable"],
  [504, "Gateway timeout"],
  [505, "HTTP version not supported"]
]);
class Cu extends Error {
  constructor(t, r = `HTTP error: ${xb.get(t) || t}`, n = null) {
    super(r), this.statusCode = t, this.description = n, this.name = "HttpError", this.code = `HTTP_ERROR_${t}`;
  }
  isServerError() {
    return this.statusCode >= 500 && this.statusCode <= 599;
  }
}
Et.HttpError = Cu;
function qb(e) {
  return e.then((t) => t == null || t.length === 0 ? null : JSON.parse(t));
}
class Ra {
  constructor() {
    this.maxRedirects = 10;
  }
  request(t, r = new Mb.CancellationToken(), n) {
    Ca(t);
    const i = n == null ? void 0 : JSON.stringify(n), s = i ? Buffer.from(i) : void 0;
    if (s != null) {
      rs(i);
      const { headers: o, ...a } = t;
      t = {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": s.length,
          ...o
        },
        ...a
      };
    }
    return this.doApiRequest(t, r, (o) => o.end(s));
  }
  doApiRequest(t, r, n, i = 0) {
    return rs.enabled && rs(`Request: ${Ia(t)}`), r.createPromise((s, o, a) => {
      const c = this.createRequest(t, (u) => {
        try {
          this.handleResponse(u, t, r, s, o, i, n);
        } catch (l) {
          o(l);
        }
      });
      this.addErrorAndTimeoutHandlers(c, o, t.timeout), this.addRedirectHandlers(c, t, o, i, (u) => {
        this.doApiRequest(u, r, n, i).then(s).catch(o);
      }), n(c, o), a(() => c.abort());
    });
  }
  // noinspection JSUnusedLocalSymbols
  // eslint-disable-next-line
  addRedirectHandlers(t, r, n, i, s) {
  }
  addErrorAndTimeoutHandlers(t, r, n = 60 * 1e3) {
    this.addTimeOutHandler(t, r, n), t.on("error", r), t.on("aborted", () => {
      r(new Error("Request has been aborted by the server"));
    });
  }
  handleResponse(t, r, n, i, s, o, a) {
    var c;
    if (rs.enabled && rs(`Response: ${t.statusCode} ${t.statusMessage}, request options: ${Ia(r)}`), t.statusCode === 404) {
      s(Gl(t, `method: ${r.method || "GET"} url: ${r.protocol || "https:"}//${r.hostname}${r.port ? `:${r.port}` : ""}${r.path}

Please double check that your authentication token is correct. Due to security reasons, actual status maybe not reported, but 404.
`));
      return;
    } else if (t.statusCode === 204) {
      i();
      return;
    }
    const u = (c = t.statusCode) !== null && c !== void 0 ? c : 0, l = u >= 300 && u < 400, f = bi(t, "location");
    if (l && f != null) {
      if (o > this.maxRedirects) {
        s(this.createMaxRedirectError());
        return;
      }
      this.doApiRequest(Ra.prepareRedirectUrlOptions(f, r), n, a, o).then(i).catch(s);
      return;
    }
    t.setEncoding("utf8");
    let h = "";
    t.on("error", s), t.on("data", (p) => h += p), t.on("end", () => {
      try {
        if (t.statusCode != null && t.statusCode >= 400) {
          const p = bi(t, "content-type"), y = p != null && (Array.isArray(p) ? p.find((_) => _.includes("json")) != null : p.includes("json"));
          s(Gl(t, `method: ${r.method || "GET"} url: ${r.protocol || "https:"}//${r.hostname}${r.port ? `:${r.port}` : ""}${r.path}

          Data:
          ${y ? JSON.stringify(JSON.parse(h)) : h}
          `));
        } else
          i(h.length === 0 ? null : h);
      } catch (p) {
        s(p);
      }
    });
  }
  async downloadToBuffer(t, r) {
    return await r.cancellationToken.createPromise((n, i, s) => {
      const o = [], a = {
        headers: r.headers || void 0,
        // because PrivateGitHubProvider requires HttpExecutor.prepareRedirectUrlOptions logic, so, we need to redirect manually
        redirect: "manual"
      };
      Iu(t, a), Ca(a), this.doDownload(a, {
        destination: null,
        options: r,
        onCancel: s,
        callback: (c) => {
          c == null ? n(Buffer.concat(o)) : i(c);
        },
        responseHandler: (c, u) => {
          let l = 0;
          c.on("data", (f) => {
            if (l += f.length, l > 524288e3) {
              u(new Error("Maximum allowed size is 500 MB"));
              return;
            }
            o.push(f);
          }), c.on("end", () => {
            u(null);
          });
        }
      }, 0);
    });
  }
  doDownload(t, r, n) {
    const i = this.createRequest(t, (s) => {
      if (s.statusCode >= 400) {
        r.callback(new Error(`Cannot download "${t.protocol || "https:"}//${t.hostname}${t.path}", status ${s.statusCode}: ${s.statusMessage}`));
        return;
      }
      s.on("error", r.callback);
      const o = bi(s, "location");
      if (o != null) {
        n < this.maxRedirects ? this.doDownload(Ra.prepareRedirectUrlOptions(o, t), r, n++) : r.callback(this.createMaxRedirectError());
        return;
      }
      r.responseHandler == null ? Vb(r, s) : r.responseHandler(s, r.callback);
    });
    this.addErrorAndTimeoutHandlers(i, r.callback, t.timeout), this.addRedirectHandlers(i, t, r.callback, n, (s) => {
      this.doDownload(s, r, n++);
    }), i.end();
  }
  createMaxRedirectError() {
    return new Error(`Too many redirects (> ${this.maxRedirects})`);
  }
  addTimeOutHandler(t, r, n) {
    t.on("socket", (i) => {
      i.setTimeout(n, () => {
        t.abort(), r(new Error("Request timed out"));
      });
    });
  }
  static prepareRedirectUrlOptions(t, r) {
    const n = zg(t, { ...r }), i = n.headers;
    if (i != null && i.authorization) {
      const s = new Gg.URL(t);
      (s.hostname.endsWith(".amazonaws.com") || s.searchParams.has("X-Amz-Credential")) && delete i.authorization;
    }
    return n;
  }
  static retryOnServerError(t, r = 3) {
    for (let n = 0; ; n++)
      try {
        return t();
      } catch (i) {
        if (n < r && (i instanceof Cu && i.isServerError() || i.code === "EPIPE"))
          continue;
        throw i;
      }
  }
}
Et.HttpExecutor = Ra;
function zg(e, t) {
  const r = Ca(t);
  return Iu(new Gg.URL(e), r), r;
}
function Iu(e, t) {
  t.protocol = e.protocol, t.hostname = e.hostname, e.port ? t.port = e.port : t.port && delete t.port, t.path = e.pathname + e.search;
}
class zl extends Lb.Transform {
  // noinspection JSUnusedGlobalSymbols
  get actual() {
    return this._actual;
  }
  constructor(t, r = "sha512", n = "base64") {
    super(), this.expected = t, this.algorithm = r, this.encoding = n, this._actual = null, this.isValidateOnEnd = !0, this.digester = (0, Db.createHash)(r);
  }
  // noinspection JSUnusedGlobalSymbols
  _transform(t, r, n) {
    this.digester.update(t), n(null, t);
  }
  // noinspection JSUnusedGlobalSymbols
  _flush(t) {
    if (this._actual = this.digester.digest(this.encoding), this.isValidateOnEnd)
      try {
        this.validate();
      } catch (r) {
        t(r);
        return;
      }
    t(null);
  }
  validate() {
    if (this._actual == null)
      throw (0, Qh.newError)("Not finished yet", "ERR_STREAM_NOT_FINISHED");
    if (this._actual !== this.expected)
      throw (0, Qh.newError)(`${this.algorithm} checksum mismatch, expected ${this.expected}, got ${this._actual}`, "ERR_CHECKSUM_MISMATCH");
    return null;
  }
}
Et.DigestTransform = zl;
function Bb(e, t, r) {
  return e != null && t != null && e !== t ? (r(new Error(`checksum mismatch: expected ${t} but got ${e} (X-Checksum-Sha2 header)`)), !1) : !0;
}
function bi(e, t) {
  const r = e.headers[t];
  return r == null ? null : Array.isArray(r) ? r.length === 0 ? null : r[r.length - 1] : r;
}
function Vb(e, t) {
  if (!Bb(bi(t, "X-Checksum-Sha2"), e.options.sha2, e.callback))
    return;
  const r = [];
  if (e.options.onProgress != null) {
    const o = bi(t, "content-length");
    o != null && r.push(new Ub.ProgressCallbackTransform(parseInt(o, 10), e.options.cancellationToken, e.options.onProgress));
  }
  const n = e.options.sha512;
  n != null ? r.push(new zl(n, "sha512", n.length === 128 && !n.includes("+") && !n.includes("Z") && !n.includes("=") ? "hex" : "base64")) : e.options.sha2 != null && r.push(new zl(e.options.sha2, "sha256", "hex"));
  const i = (0, jb.createWriteStream)(e.destination);
  r.push(i);
  let s = t;
  for (const o of r)
    o.on("error", (a) => {
      i.close(), e.options.cancellationToken.cancelled || e.callback(a);
    }), s = s.pipe(o);
  i.on("finish", () => {
    i.close(e.callback);
  });
}
function Ca(e, t, r) {
  r != null && (e.method = r), e.headers = { ...e.headers };
  const n = e.headers;
  return t != null && (n.authorization = t.startsWith("Basic") || t.startsWith("Bearer") ? t : `token ${t}`), n["User-Agent"] == null && (n["User-Agent"] = "electron-builder"), (r == null || r === "GET" || n["Cache-Control"] == null) && (n["Cache-Control"] = "no-cache"), e.protocol == null && process.versions.electron != null && (e.protocol = "https:"), e;
}
function Ia(e, t) {
  return JSON.stringify(e, (r, n) => r.endsWith("Authorization") || r.endsWith("authorization") || r.endsWith("Password") || r.endsWith("PASSWORD") || r.endsWith("Token") || r.includes("password") || r.includes("token") || t != null && t.has(r) ? "<stripped sensitive data>" : n, 2);
}
var nc = {};
Object.defineProperty(nc, "__esModule", { value: !0 });
nc.MemoLazy = void 0;
class Hb {
  constructor(t, r) {
    this.selector = t, this.creator = r, this.selected = void 0, this._value = void 0;
  }
  get hasValue() {
    return this._value !== void 0;
  }
  get value() {
    const t = this.selector();
    if (this._value !== void 0 && Kg(this.selected, t))
      return this._value;
    this.selected = t;
    const r = this.creator(t);
    return this.value = r, r;
  }
  set value(t) {
    this._value = t;
  }
}
nc.MemoLazy = Hb;
function Kg(e, t) {
  if (typeof e == "object" && e !== null && (typeof t == "object" && t !== null)) {
    const i = Object.keys(e), s = Object.keys(t);
    return i.length === s.length && i.every((o) => Kg(e[o], t[o]));
  }
  return e === t;
}
var ic = {};
Object.defineProperty(ic, "__esModule", { value: !0 });
ic.githubUrl = Gb;
ic.getS3LikeProviderBaseUrl = zb;
function Gb(e, t = "github.com") {
  return `${e.protocol || "https"}://${e.host || t}`;
}
function zb(e) {
  const t = e.provider;
  if (t === "s3")
    return Kb(e);
  if (t === "spaces")
    return Wb(e);
  throw new Error(`Not supported provider: ${t}`);
}
function Kb(e) {
  let t;
  if (e.accelerate == !0)
    t = `https://${e.bucket}.s3-accelerate.amazonaws.com`;
  else if (e.endpoint != null)
    t = `${e.endpoint}/${e.bucket}`;
  else if (e.bucket.includes(".")) {
    if (e.region == null)
      throw new Error(`Bucket name "${e.bucket}" includes a dot, but S3 region is missing`);
    e.region === "us-east-1" ? t = `https://s3.amazonaws.com/${e.bucket}` : t = `https://s3-${e.region}.amazonaws.com/${e.bucket}`;
  } else e.region === "cn-north-1" ? t = `https://${e.bucket}.s3.${e.region}.amazonaws.com.cn` : t = `https://${e.bucket}.s3.amazonaws.com`;
  return Wg(t, e.path);
}
function Wg(e, t) {
  return t != null && t.length > 0 && (t.startsWith("/") || (e += "/"), e += t), e;
}
function Wb(e) {
  if (e.name == null)
    throw new Error("name is missing");
  if (e.region == null)
    throw new Error("region is missing");
  return Wg(`https://${e.name}.${e.region}.digitaloceanspaces.com`, e.path);
}
var ku = {};
Object.defineProperty(ku, "__esModule", { value: !0 });
ku.retry = Yg;
const Yb = un;
async function Yg(e, t, r, n = 0, i = 0, s) {
  var o;
  const a = new Yb.CancellationToken();
  try {
    return await e();
  } catch (c) {
    if ((!((o = s == null ? void 0 : s(c)) !== null && o !== void 0) || o) && t > 0 && !a.cancelled)
      return await new Promise((u) => setTimeout(u, r + n * i)), await Yg(e, t - 1, r, n, i + 1, s);
    throw c;
  }
}
var Du = {};
Object.defineProperty(Du, "__esModule", { value: !0 });
Du.parseDn = Jb;
function Jb(e) {
  let t = !1, r = null, n = "", i = 0;
  e = e.trim();
  const s = /* @__PURE__ */ new Map();
  for (let o = 0; o <= e.length; o++) {
    if (o === e.length) {
      r !== null && s.set(r, n);
      break;
    }
    const a = e[o];
    if (t) {
      if (a === '"') {
        t = !1;
        continue;
      }
    } else {
      if (a === '"') {
        t = !0;
        continue;
      }
      if (a === "\\") {
        o++;
        const c = parseInt(e.slice(o, o + 2), 16);
        Number.isNaN(c) ? n += e[o] : (o++, n += String.fromCharCode(c));
        continue;
      }
      if (r === null && a === "=") {
        r = n, n = "";
        continue;
      }
      if (a === "," || a === ";" || a === "+") {
        r !== null && s.set(r, n), r = null, n = "";
        continue;
      }
    }
    if (a === " " && !t) {
      if (n.length === 0)
        continue;
      if (o > i) {
        let c = o;
        for (; e[c] === " "; )
          c++;
        i = c;
      }
      if (i >= e.length || e[i] === "," || e[i] === ";" || r === null && e[i] === "=" || r !== null && e[i] === "+") {
        o = i - 1;
        continue;
      }
    }
    n += a;
  }
  return s;
}
var Ii = {};
Object.defineProperty(Ii, "__esModule", { value: !0 });
Ii.nil = Ii.UUID = void 0;
const Jg = no, Xg = xi, Xb = "options.name must be either a string or a Buffer", Zh = (0, Jg.randomBytes)(16);
Zh[0] = Zh[0] | 1;
const pa = {}, Ee = [];
for (let e = 0; e < 256; e++) {
  const t = (e + 256).toString(16).substr(1);
  pa[t] = e, Ee[e] = t;
}
class Gn {
  constructor(t) {
    this.ascii = null, this.binary = null;
    const r = Gn.check(t);
    if (!r)
      throw new Error("not a UUID");
    this.version = r.version, r.format === "ascii" ? this.ascii = t : this.binary = t;
  }
  static v5(t, r) {
    return Qb(t, "sha1", 80, r);
  }
  toString() {
    return this.ascii == null && (this.ascii = Zb(this.binary)), this.ascii;
  }
  inspect() {
    return `UUID v${this.version} ${this.toString()}`;
  }
  static check(t, r = 0) {
    if (typeof t == "string")
      return t = t.toLowerCase(), /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-([a-f0-9]{12})$/.test(t) ? t === "00000000-0000-0000-0000-000000000000" ? { version: void 0, variant: "nil", format: "ascii" } : {
        version: (pa[t[14] + t[15]] & 240) >> 4,
        variant: ep((pa[t[19] + t[20]] & 224) >> 5),
        format: "ascii"
      } : !1;
    if (Buffer.isBuffer(t)) {
      if (t.length < r + 16)
        return !1;
      let n = 0;
      for (; n < 16 && t[r + n] === 0; n++)
        ;
      return n === 16 ? { version: void 0, variant: "nil", format: "binary" } : {
        version: (t[r + 6] & 240) >> 4,
        variant: ep((t[r + 8] & 224) >> 5),
        format: "binary"
      };
    }
    throw (0, Xg.newError)("Unknown type of uuid", "ERR_UNKNOWN_UUID_TYPE");
  }
  // read stringified uuid into a Buffer
  static parse(t) {
    const r = Buffer.allocUnsafe(16);
    let n = 0;
    for (let i = 0; i < 16; i++)
      r[i] = pa[t[n++] + t[n++]], (i === 3 || i === 5 || i === 7 || i === 9) && (n += 1);
    return r;
  }
}
Ii.UUID = Gn;
Gn.OID = Gn.parse("6ba7b812-9dad-11d1-80b4-00c04fd430c8");
function ep(e) {
  switch (e) {
    case 0:
    case 1:
    case 3:
      return "ncs";
    case 4:
    case 5:
      return "rfc4122";
    case 6:
      return "microsoft";
    default:
      return "future";
  }
}
var $s;
(function(e) {
  e[e.ASCII = 0] = "ASCII", e[e.BINARY = 1] = "BINARY", e[e.OBJECT = 2] = "OBJECT";
})($s || ($s = {}));
function Qb(e, t, r, n, i = $s.ASCII) {
  const s = (0, Jg.createHash)(t);
  if (typeof e != "string" && !Buffer.isBuffer(e))
    throw (0, Xg.newError)(Xb, "ERR_INVALID_UUID_NAME");
  s.update(n), s.update(e);
  const a = s.digest();
  let c;
  switch (i) {
    case $s.BINARY:
      a[6] = a[6] & 15 | r, a[8] = a[8] & 63 | 128, c = a;
      break;
    case $s.OBJECT:
      a[6] = a[6] & 15 | r, a[8] = a[8] & 63 | 128, c = new Gn(a);
      break;
    default:
      c = Ee[a[0]] + Ee[a[1]] + Ee[a[2]] + Ee[a[3]] + "-" + Ee[a[4]] + Ee[a[5]] + "-" + Ee[a[6] & 15 | r] + Ee[a[7]] + "-" + Ee[a[8] & 63 | 128] + Ee[a[9]] + "-" + Ee[a[10]] + Ee[a[11]] + Ee[a[12]] + Ee[a[13]] + Ee[a[14]] + Ee[a[15]];
      break;
  }
  return c;
}
function Zb(e) {
  return Ee[e[0]] + Ee[e[1]] + Ee[e[2]] + Ee[e[3]] + "-" + Ee[e[4]] + Ee[e[5]] + "-" + Ee[e[6]] + Ee[e[7]] + "-" + Ee[e[8]] + Ee[e[9]] + "-" + Ee[e[10]] + Ee[e[11]] + Ee[e[12]] + Ee[e[13]] + Ee[e[14]] + Ee[e[15]];
}
Ii.nil = new Gn("00000000-0000-0000-0000-000000000000");
var ao = {}, Qg = {};
(function(e) {
  (function(t) {
    t.parser = function(E, g) {
      return new n(E, g);
    }, t.SAXParser = n, t.SAXStream = l, t.createStream = u, t.MAX_BUFFER_LENGTH = 64 * 1024;
    var r = [
      "comment",
      "sgmlDecl",
      "textNode",
      "tagName",
      "doctype",
      "procInstName",
      "procInstBody",
      "entity",
      "attribName",
      "attribValue",
      "cdata",
      "script"
    ];
    t.EVENTS = [
      "text",
      "processinginstruction",
      "sgmldeclaration",
      "doctype",
      "comment",
      "opentagstart",
      "attribute",
      "opentag",
      "closetag",
      "opencdata",
      "cdata",
      "closecdata",
      "error",
      "end",
      "ready",
      "script",
      "opennamespace",
      "closenamespace"
    ];
    function n(E, g) {
      if (!(this instanceof n))
        return new n(E, g);
      var j = this;
      s(j), j.q = j.c = "", j.bufferCheckPosition = t.MAX_BUFFER_LENGTH, j.opt = g || {}, j.opt.lowercase = j.opt.lowercase || j.opt.lowercasetags, j.looseCase = j.opt.lowercase ? "toLowerCase" : "toUpperCase", j.tags = [], j.closed = j.closedRoot = j.sawRoot = !1, j.tag = j.error = null, j.strict = !!E, j.noscript = !!(E || j.opt.noscript), j.state = R.BEGIN, j.strictEntities = j.opt.strictEntities, j.ENTITIES = j.strictEntities ? Object.create(t.XML_ENTITIES) : Object.create(t.ENTITIES), j.attribList = [], j.opt.xmlns && (j.ns = Object.create(_)), j.opt.unquotedAttributeValues === void 0 && (j.opt.unquotedAttributeValues = !E), j.trackPosition = j.opt.position !== !1, j.trackPosition && (j.position = j.line = j.column = 0), B(j, "onready");
    }
    Object.create || (Object.create = function(E) {
      function g() {
      }
      g.prototype = E;
      var j = new g();
      return j;
    }), Object.keys || (Object.keys = function(E) {
      var g = [];
      for (var j in E) E.hasOwnProperty(j) && g.push(j);
      return g;
    });
    function i(E) {
      for (var g = Math.max(t.MAX_BUFFER_LENGTH, 10), j = 0, O = 0, I = r.length; O < I; O++) {
        var D = E[r[O]].length;
        if (D > g)
          switch (r[O]) {
            case "textNode":
              Q(E);
              break;
            case "cdata":
              G(E, "oncdata", E.cdata), E.cdata = "";
              break;
            case "script":
              G(E, "onscript", E.script), E.script = "";
              break;
            default:
              U(E, "Max buffer length exceeded: " + r[O]);
          }
        j = Math.max(j, D);
      }
      var x = t.MAX_BUFFER_LENGTH - j;
      E.bufferCheckPosition = x + E.position;
    }
    function s(E) {
      for (var g = 0, j = r.length; g < j; g++)
        E[r[g]] = "";
    }
    function o(E) {
      Q(E), E.cdata !== "" && (G(E, "oncdata", E.cdata), E.cdata = ""), E.script !== "" && (G(E, "onscript", E.script), E.script = "");
    }
    n.prototype = {
      end: function() {
        K(this);
      },
      write: A,
      resume: function() {
        return this.error = null, this;
      },
      close: function() {
        return this.write(null);
      },
      flush: function() {
        o(this);
      }
    };
    var a;
    try {
      a = require("stream").Stream;
    } catch {
      a = function() {
      };
    }
    a || (a = function() {
    });
    var c = t.EVENTS.filter(function(E) {
      return E !== "error" && E !== "end";
    });
    function u(E, g) {
      return new l(E, g);
    }
    function l(E, g) {
      if (!(this instanceof l))
        return new l(E, g);
      a.apply(this), this._parser = new n(E, g), this.writable = !0, this.readable = !0;
      var j = this;
      this._parser.onend = function() {
        j.emit("end");
      }, this._parser.onerror = function(O) {
        j.emit("error", O), j._parser.error = null;
      }, this._decoder = null, c.forEach(function(O) {
        Object.defineProperty(j, "on" + O, {
          get: function() {
            return j._parser["on" + O];
          },
          set: function(I) {
            if (!I)
              return j.removeAllListeners(O), j._parser["on" + O] = I, I;
            j.on(O, I);
          },
          enumerable: !0,
          configurable: !1
        });
      });
    }
    l.prototype = Object.create(a.prototype, {
      constructor: {
        value: l
      }
    }), l.prototype.write = function(E) {
      if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(E)) {
        if (!this._decoder) {
          var g = qw.StringDecoder;
          this._decoder = new g("utf8");
        }
        E = this._decoder.write(E);
      }
      return this._parser.write(E.toString()), this.emit("data", E), !0;
    }, l.prototype.end = function(E) {
      return E && E.length && this.write(E), this._parser.end(), !0;
    }, l.prototype.on = function(E, g) {
      var j = this;
      return !j._parser["on" + E] && c.indexOf(E) !== -1 && (j._parser["on" + E] = function() {
        var O = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
        O.splice(0, 0, E), j.emit.apply(j, O);
      }), a.prototype.on.call(j, E, g);
    };
    var f = "[CDATA[", h = "DOCTYPE", p = "http://www.w3.org/XML/1998/namespace", y = "http://www.w3.org/2000/xmlns/", _ = { xml: p, xmlns: y }, v = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, m = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, w = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, P = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
    function C(E) {
      return E === " " || E === `
` || E === "\r" || E === "	";
    }
    function L(E) {
      return E === '"' || E === "'";
    }
    function W(E) {
      return E === ">" || C(E);
    }
    function Y(E, g) {
      return E.test(g);
    }
    function ue(E, g) {
      return !Y(E, g);
    }
    var R = 0;
    t.STATE = {
      BEGIN: R++,
      // leading byte order mark or whitespace
      BEGIN_WHITESPACE: R++,
      // leading whitespace
      TEXT: R++,
      // general stuff
      TEXT_ENTITY: R++,
      // &amp and such.
      OPEN_WAKA: R++,
      // <
      SGML_DECL: R++,
      // <!BLARG
      SGML_DECL_QUOTED: R++,
      // <!BLARG foo "bar
      DOCTYPE: R++,
      // <!DOCTYPE
      DOCTYPE_QUOTED: R++,
      // <!DOCTYPE "//blah
      DOCTYPE_DTD: R++,
      // <!DOCTYPE "//blah" [ ...
      DOCTYPE_DTD_QUOTED: R++,
      // <!DOCTYPE "//blah" [ "foo
      COMMENT_STARTING: R++,
      // <!-
      COMMENT: R++,
      // <!--
      COMMENT_ENDING: R++,
      // <!-- blah -
      COMMENT_ENDED: R++,
      // <!-- blah --
      CDATA: R++,
      // <![CDATA[ something
      CDATA_ENDING: R++,
      // ]
      CDATA_ENDING_2: R++,
      // ]]
      PROC_INST: R++,
      // <?hi
      PROC_INST_BODY: R++,
      // <?hi there
      PROC_INST_ENDING: R++,
      // <?hi "there" ?
      OPEN_TAG: R++,
      // <strong
      OPEN_TAG_SLASH: R++,
      // <strong /
      ATTRIB: R++,
      // <a
      ATTRIB_NAME: R++,
      // <a foo
      ATTRIB_NAME_SAW_WHITE: R++,
      // <a foo _
      ATTRIB_VALUE: R++,
      // <a foo=
      ATTRIB_VALUE_QUOTED: R++,
      // <a foo="bar
      ATTRIB_VALUE_CLOSED: R++,
      // <a foo="bar"
      ATTRIB_VALUE_UNQUOTED: R++,
      // <a foo=bar
      ATTRIB_VALUE_ENTITY_Q: R++,
      // <foo bar="&quot;"
      ATTRIB_VALUE_ENTITY_U: R++,
      // <foo bar=&quot
      CLOSE_TAG: R++,
      // </a
      CLOSE_TAG_SAW_WHITE: R++,
      // </a   >
      SCRIPT: R++,
      // <script> ...
      SCRIPT_ENDING: R++
      // <script> ... <
    }, t.XML_ENTITIES = {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    }, t.ENTITIES = {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'",
      AElig: 198,
      Aacute: 193,
      Acirc: 194,
      Agrave: 192,
      Aring: 197,
      Atilde: 195,
      Auml: 196,
      Ccedil: 199,
      ETH: 208,
      Eacute: 201,
      Ecirc: 202,
      Egrave: 200,
      Euml: 203,
      Iacute: 205,
      Icirc: 206,
      Igrave: 204,
      Iuml: 207,
      Ntilde: 209,
      Oacute: 211,
      Ocirc: 212,
      Ograve: 210,
      Oslash: 216,
      Otilde: 213,
      Ouml: 214,
      THORN: 222,
      Uacute: 218,
      Ucirc: 219,
      Ugrave: 217,
      Uuml: 220,
      Yacute: 221,
      aacute: 225,
      acirc: 226,
      aelig: 230,
      agrave: 224,
      aring: 229,
      atilde: 227,
      auml: 228,
      ccedil: 231,
      eacute: 233,
      ecirc: 234,
      egrave: 232,
      eth: 240,
      euml: 235,
      iacute: 237,
      icirc: 238,
      igrave: 236,
      iuml: 239,
      ntilde: 241,
      oacute: 243,
      ocirc: 244,
      ograve: 242,
      oslash: 248,
      otilde: 245,
      ouml: 246,
      szlig: 223,
      thorn: 254,
      uacute: 250,
      ucirc: 251,
      ugrave: 249,
      uuml: 252,
      yacute: 253,
      yuml: 255,
      copy: 169,
      reg: 174,
      nbsp: 160,
      iexcl: 161,
      cent: 162,
      pound: 163,
      curren: 164,
      yen: 165,
      brvbar: 166,
      sect: 167,
      uml: 168,
      ordf: 170,
      laquo: 171,
      not: 172,
      shy: 173,
      macr: 175,
      deg: 176,
      plusmn: 177,
      sup1: 185,
      sup2: 178,
      sup3: 179,
      acute: 180,
      micro: 181,
      para: 182,
      middot: 183,
      cedil: 184,
      ordm: 186,
      raquo: 187,
      frac14: 188,
      frac12: 189,
      frac34: 190,
      iquest: 191,
      times: 215,
      divide: 247,
      OElig: 338,
      oelig: 339,
      Scaron: 352,
      scaron: 353,
      Yuml: 376,
      fnof: 402,
      circ: 710,
      tilde: 732,
      Alpha: 913,
      Beta: 914,
      Gamma: 915,
      Delta: 916,
      Epsilon: 917,
      Zeta: 918,
      Eta: 919,
      Theta: 920,
      Iota: 921,
      Kappa: 922,
      Lambda: 923,
      Mu: 924,
      Nu: 925,
      Xi: 926,
      Omicron: 927,
      Pi: 928,
      Rho: 929,
      Sigma: 931,
      Tau: 932,
      Upsilon: 933,
      Phi: 934,
      Chi: 935,
      Psi: 936,
      Omega: 937,
      alpha: 945,
      beta: 946,
      gamma: 947,
      delta: 948,
      epsilon: 949,
      zeta: 950,
      eta: 951,
      theta: 952,
      iota: 953,
      kappa: 954,
      lambda: 955,
      mu: 956,
      nu: 957,
      xi: 958,
      omicron: 959,
      pi: 960,
      rho: 961,
      sigmaf: 962,
      sigma: 963,
      tau: 964,
      upsilon: 965,
      phi: 966,
      chi: 967,
      psi: 968,
      omega: 969,
      thetasym: 977,
      upsih: 978,
      piv: 982,
      ensp: 8194,
      emsp: 8195,
      thinsp: 8201,
      zwnj: 8204,
      zwj: 8205,
      lrm: 8206,
      rlm: 8207,
      ndash: 8211,
      mdash: 8212,
      lsquo: 8216,
      rsquo: 8217,
      sbquo: 8218,
      ldquo: 8220,
      rdquo: 8221,
      bdquo: 8222,
      dagger: 8224,
      Dagger: 8225,
      bull: 8226,
      hellip: 8230,
      permil: 8240,
      prime: 8242,
      Prime: 8243,
      lsaquo: 8249,
      rsaquo: 8250,
      oline: 8254,
      frasl: 8260,
      euro: 8364,
      image: 8465,
      weierp: 8472,
      real: 8476,
      trade: 8482,
      alefsym: 8501,
      larr: 8592,
      uarr: 8593,
      rarr: 8594,
      darr: 8595,
      harr: 8596,
      crarr: 8629,
      lArr: 8656,
      uArr: 8657,
      rArr: 8658,
      dArr: 8659,
      hArr: 8660,
      forall: 8704,
      part: 8706,
      exist: 8707,
      empty: 8709,
      nabla: 8711,
      isin: 8712,
      notin: 8713,
      ni: 8715,
      prod: 8719,
      sum: 8721,
      minus: 8722,
      lowast: 8727,
      radic: 8730,
      prop: 8733,
      infin: 8734,
      ang: 8736,
      and: 8743,
      or: 8744,
      cap: 8745,
      cup: 8746,
      int: 8747,
      there4: 8756,
      sim: 8764,
      cong: 8773,
      asymp: 8776,
      ne: 8800,
      equiv: 8801,
      le: 8804,
      ge: 8805,
      sub: 8834,
      sup: 8835,
      nsub: 8836,
      sube: 8838,
      supe: 8839,
      oplus: 8853,
      otimes: 8855,
      perp: 8869,
      sdot: 8901,
      lceil: 8968,
      rceil: 8969,
      lfloor: 8970,
      rfloor: 8971,
      lang: 9001,
      rang: 9002,
      loz: 9674,
      spades: 9824,
      clubs: 9827,
      hearts: 9829,
      diams: 9830
    }, Object.keys(t.ENTITIES).forEach(function(E) {
      var g = t.ENTITIES[E], j = typeof g == "number" ? String.fromCharCode(g) : g;
      t.ENTITIES[E] = j;
    });
    for (var ne in t.STATE)
      t.STATE[t.STATE[ne]] = ne;
    R = t.STATE;
    function B(E, g, j) {
      E[g] && E[g](j);
    }
    function G(E, g, j) {
      E.textNode && Q(E), B(E, g, j);
    }
    function Q(E) {
      E.textNode = M(E.opt, E.textNode), E.textNode && B(E, "ontext", E.textNode), E.textNode = "";
    }
    function M(E, g) {
      return E.trim && (g = g.trim()), E.normalize && (g = g.replace(/\s+/g, " ")), g;
    }
    function U(E, g) {
      return Q(E), E.trackPosition && (g += `
Line: ` + E.line + `
Column: ` + E.column + `
Char: ` + E.c), g = new Error(g), E.error = g, B(E, "onerror", g), E;
    }
    function K(E) {
      return E.sawRoot && !E.closedRoot && q(E, "Unclosed root tag"), E.state !== R.BEGIN && E.state !== R.BEGIN_WHITESPACE && E.state !== R.TEXT && U(E, "Unexpected end"), Q(E), E.c = "", E.closed = !0, B(E, "onend"), n.call(E, E.strict, E.opt), E;
    }
    function q(E, g) {
      if (typeof E != "object" || !(E instanceof n))
        throw new Error("bad call to strictFail");
      E.strict && U(E, g);
    }
    function J(E) {
      E.strict || (E.tagName = E.tagName[E.looseCase]());
      var g = E.tags[E.tags.length - 1] || E, j = E.tag = { name: E.tagName, attributes: {} };
      E.opt.xmlns && (j.ns = g.ns), E.attribList.length = 0, G(E, "onopentagstart", j);
    }
    function z(E, g) {
      var j = E.indexOf(":"), O = j < 0 ? ["", E] : E.split(":"), I = O[0], D = O[1];
      return g && E === "xmlns" && (I = "xmlns", D = ""), { prefix: I, local: D };
    }
    function k(E) {
      if (E.strict || (E.attribName = E.attribName[E.looseCase]()), E.attribList.indexOf(E.attribName) !== -1 || E.tag.attributes.hasOwnProperty(E.attribName)) {
        E.attribName = E.attribValue = "";
        return;
      }
      if (E.opt.xmlns) {
        var g = z(E.attribName, !0), j = g.prefix, O = g.local;
        if (j === "xmlns")
          if (O === "xml" && E.attribValue !== p)
            q(
              E,
              "xml: prefix must be bound to " + p + `
Actual: ` + E.attribValue
            );
          else if (O === "xmlns" && E.attribValue !== y)
            q(
              E,
              "xmlns: prefix must be bound to " + y + `
Actual: ` + E.attribValue
            );
          else {
            var I = E.tag, D = E.tags[E.tags.length - 1] || E;
            I.ns === D.ns && (I.ns = Object.create(D.ns)), I.ns[O] = E.attribValue;
          }
        E.attribList.push([E.attribName, E.attribValue]);
      } else
        E.tag.attributes[E.attribName] = E.attribValue, G(E, "onattribute", {
          name: E.attribName,
          value: E.attribValue
        });
      E.attribName = E.attribValue = "";
    }
    function S(E, g) {
      if (E.opt.xmlns) {
        var j = E.tag, O = z(E.tagName);
        j.prefix = O.prefix, j.local = O.local, j.uri = j.ns[O.prefix] || "", j.prefix && !j.uri && (q(
          E,
          "Unbound namespace prefix: " + JSON.stringify(E.tagName)
        ), j.uri = O.prefix);
        var I = E.tags[E.tags.length - 1] || E;
        j.ns && I.ns !== j.ns && Object.keys(j.ns).forEach(function(mt) {
          G(E, "onopennamespace", {
            prefix: mt,
            uri: j.ns[mt]
          });
        });
        for (var D = 0, x = E.attribList.length; D < x; D++) {
          var H = E.attribList[D], X = H[0], ae = H[1], fe = z(X, !0), Pe = fe.prefix, Me = fe.local, De = Pe === "" ? "" : j.ns[Pe] || "", Te = {
            name: X,
            value: ae,
            prefix: Pe,
            local: Me,
            uri: De
          };
          Pe && Pe !== "xmlns" && !De && (q(
            E,
            "Unbound namespace prefix: " + JSON.stringify(Pe)
          ), Te.uri = Pe), E.tag.attributes[X] = Te, G(E, "onattribute", Te);
        }
        E.attribList.length = 0;
      }
      E.tag.isSelfClosing = !!g, E.sawRoot = !0, E.tags.push(E.tag), G(E, "onopentag", E.tag), g || (!E.noscript && E.tagName.toLowerCase() === "script" ? E.state = R.SCRIPT : E.state = R.TEXT, E.tag = null, E.tagName = ""), E.attribName = E.attribValue = "", E.attribList.length = 0;
    }
    function N(E) {
      if (!E.tagName) {
        q(E, "Weird empty close tag."), E.textNode += "</>", E.state = R.TEXT;
        return;
      }
      if (E.script) {
        if (E.tagName !== "script") {
          E.script += "</" + E.tagName + ">", E.tagName = "", E.state = R.SCRIPT;
          return;
        }
        G(E, "onscript", E.script), E.script = "";
      }
      var g = E.tags.length, j = E.tagName;
      E.strict || (j = j[E.looseCase]());
      for (var O = j; g--; ) {
        var I = E.tags[g];
        if (I.name !== O)
          q(E, "Unexpected close tag");
        else
          break;
      }
      if (g < 0) {
        q(E, "Unmatched closing tag: " + E.tagName), E.textNode += "</" + E.tagName + ">", E.state = R.TEXT;
        return;
      }
      E.tagName = j;
      for (var D = E.tags.length; D-- > g; ) {
        var x = E.tag = E.tags.pop();
        E.tagName = E.tag.name, G(E, "onclosetag", E.tagName);
        var H = {};
        for (var X in x.ns)
          H[X] = x.ns[X];
        var ae = E.tags[E.tags.length - 1] || E;
        E.opt.xmlns && x.ns !== ae.ns && Object.keys(x.ns).forEach(function(fe) {
          var Pe = x.ns[fe];
          G(E, "onclosenamespace", { prefix: fe, uri: Pe });
        });
      }
      g === 0 && (E.closedRoot = !0), E.tagName = E.attribValue = E.attribName = "", E.attribList.length = 0, E.state = R.TEXT;
    }
    function b(E) {
      var g = E.entity, j = g.toLowerCase(), O, I = "";
      return E.ENTITIES[g] ? E.ENTITIES[g] : E.ENTITIES[j] ? E.ENTITIES[j] : (g = j, g.charAt(0) === "#" && (g.charAt(1) === "x" ? (g = g.slice(2), O = parseInt(g, 16), I = O.toString(16)) : (g = g.slice(1), O = parseInt(g, 10), I = O.toString(10))), g = g.replace(/^0+/, ""), isNaN(O) || I.toLowerCase() !== g || O < 0 || O > 1114111 ? (q(E, "Invalid character entity"), "&" + E.entity + ";") : String.fromCodePoint(O));
    }
    function d(E, g) {
      g === "<" ? (E.state = R.OPEN_WAKA, E.startTagPosition = E.position) : C(g) || (q(E, "Non-whitespace before first tag."), E.textNode = g, E.state = R.TEXT);
    }
    function $(E, g) {
      var j = "";
      return g < E.length && (j = E.charAt(g)), j;
    }
    function A(E) {
      var g = this;
      if (this.error)
        throw this.error;
      if (g.closed)
        return U(
          g,
          "Cannot write after close. Assign an onready handler."
        );
      if (E === null)
        return K(g);
      typeof E == "object" && (E = E.toString());
      for (var j = 0, O = ""; O = $(E, j++), g.c = O, !!O; )
        switch (g.trackPosition && (g.position++, O === `
` ? (g.line++, g.column = 0) : g.column++), g.state) {
          case R.BEGIN:
            if (g.state = R.BEGIN_WHITESPACE, O === "\uFEFF")
              continue;
            d(g, O);
            continue;
          case R.BEGIN_WHITESPACE:
            d(g, O);
            continue;
          case R.TEXT:
            if (g.sawRoot && !g.closedRoot) {
              for (var D = j - 1; O && O !== "<" && O !== "&"; )
                O = $(E, j++), O && g.trackPosition && (g.position++, O === `
` ? (g.line++, g.column = 0) : g.column++);
              g.textNode += E.substring(D, j - 1);
            }
            O === "<" && !(g.sawRoot && g.closedRoot && !g.strict) ? (g.state = R.OPEN_WAKA, g.startTagPosition = g.position) : (!C(O) && (!g.sawRoot || g.closedRoot) && q(g, "Text data outside of root node."), O === "&" ? g.state = R.TEXT_ENTITY : g.textNode += O);
            continue;
          case R.SCRIPT:
            O === "<" ? g.state = R.SCRIPT_ENDING : g.script += O;
            continue;
          case R.SCRIPT_ENDING:
            O === "/" ? g.state = R.CLOSE_TAG : (g.script += "<" + O, g.state = R.SCRIPT);
            continue;
          case R.OPEN_WAKA:
            if (O === "!")
              g.state = R.SGML_DECL, g.sgmlDecl = "";
            else if (!C(O)) if (Y(v, O))
              g.state = R.OPEN_TAG, g.tagName = O;
            else if (O === "/")
              g.state = R.CLOSE_TAG, g.tagName = "";
            else if (O === "?")
              g.state = R.PROC_INST, g.procInstName = g.procInstBody = "";
            else {
              if (q(g, "Unencoded <"), g.startTagPosition + 1 < g.position) {
                var I = g.position - g.startTagPosition;
                O = new Array(I).join(" ") + O;
              }
              g.textNode += "<" + O, g.state = R.TEXT;
            }
            continue;
          case R.SGML_DECL:
            if (g.sgmlDecl + O === "--") {
              g.state = R.COMMENT, g.comment = "", g.sgmlDecl = "";
              continue;
            }
            g.doctype && g.doctype !== !0 && g.sgmlDecl ? (g.state = R.DOCTYPE_DTD, g.doctype += "<!" + g.sgmlDecl + O, g.sgmlDecl = "") : (g.sgmlDecl + O).toUpperCase() === f ? (G(g, "onopencdata"), g.state = R.CDATA, g.sgmlDecl = "", g.cdata = "") : (g.sgmlDecl + O).toUpperCase() === h ? (g.state = R.DOCTYPE, (g.doctype || g.sawRoot) && q(
              g,
              "Inappropriately located doctype declaration"
            ), g.doctype = "", g.sgmlDecl = "") : O === ">" ? (G(g, "onsgmldeclaration", g.sgmlDecl), g.sgmlDecl = "", g.state = R.TEXT) : (L(O) && (g.state = R.SGML_DECL_QUOTED), g.sgmlDecl += O);
            continue;
          case R.SGML_DECL_QUOTED:
            O === g.q && (g.state = R.SGML_DECL, g.q = ""), g.sgmlDecl += O;
            continue;
          case R.DOCTYPE:
            O === ">" ? (g.state = R.TEXT, G(g, "ondoctype", g.doctype), g.doctype = !0) : (g.doctype += O, O === "[" ? g.state = R.DOCTYPE_DTD : L(O) && (g.state = R.DOCTYPE_QUOTED, g.q = O));
            continue;
          case R.DOCTYPE_QUOTED:
            g.doctype += O, O === g.q && (g.q = "", g.state = R.DOCTYPE);
            continue;
          case R.DOCTYPE_DTD:
            O === "]" ? (g.doctype += O, g.state = R.DOCTYPE) : O === "<" ? (g.state = R.OPEN_WAKA, g.startTagPosition = g.position) : L(O) ? (g.doctype += O, g.state = R.DOCTYPE_DTD_QUOTED, g.q = O) : g.doctype += O;
            continue;
          case R.DOCTYPE_DTD_QUOTED:
            g.doctype += O, O === g.q && (g.state = R.DOCTYPE_DTD, g.q = "");
            continue;
          case R.COMMENT:
            O === "-" ? g.state = R.COMMENT_ENDING : g.comment += O;
            continue;
          case R.COMMENT_ENDING:
            O === "-" ? (g.state = R.COMMENT_ENDED, g.comment = M(g.opt, g.comment), g.comment && G(g, "oncomment", g.comment), g.comment = "") : (g.comment += "-" + O, g.state = R.COMMENT);
            continue;
          case R.COMMENT_ENDED:
            O !== ">" ? (q(g, "Malformed comment"), g.comment += "--" + O, g.state = R.COMMENT) : g.doctype && g.doctype !== !0 ? g.state = R.DOCTYPE_DTD : g.state = R.TEXT;
            continue;
          case R.CDATA:
            for (var D = j - 1; O && O !== "]"; )
              O = $(E, j++), O && g.trackPosition && (g.position++, O === `
` ? (g.line++, g.column = 0) : g.column++);
            g.cdata += E.substring(D, j - 1), O === "]" && (g.state = R.CDATA_ENDING);
            continue;
          case R.CDATA_ENDING:
            O === "]" ? g.state = R.CDATA_ENDING_2 : (g.cdata += "]" + O, g.state = R.CDATA);
            continue;
          case R.CDATA_ENDING_2:
            O === ">" ? (g.cdata && G(g, "oncdata", g.cdata), G(g, "onclosecdata"), g.cdata = "", g.state = R.TEXT) : O === "]" ? g.cdata += "]" : (g.cdata += "]]" + O, g.state = R.CDATA);
            continue;
          case R.PROC_INST:
            O === "?" ? g.state = R.PROC_INST_ENDING : C(O) ? g.state = R.PROC_INST_BODY : g.procInstName += O;
            continue;
          case R.PROC_INST_BODY:
            if (!g.procInstBody && C(O))
              continue;
            O === "?" ? g.state = R.PROC_INST_ENDING : g.procInstBody += O;
            continue;
          case R.PROC_INST_ENDING:
            O === ">" ? (G(g, "onprocessinginstruction", {
              name: g.procInstName,
              body: g.procInstBody
            }), g.procInstName = g.procInstBody = "", g.state = R.TEXT) : (g.procInstBody += "?" + O, g.state = R.PROC_INST_BODY);
            continue;
          case R.OPEN_TAG:
            Y(m, O) ? g.tagName += O : (J(g), O === ">" ? S(g) : O === "/" ? g.state = R.OPEN_TAG_SLASH : (C(O) || q(g, "Invalid character in tag name"), g.state = R.ATTRIB));
            continue;
          case R.OPEN_TAG_SLASH:
            O === ">" ? (S(g, !0), N(g)) : (q(
              g,
              "Forward-slash in opening tag not followed by >"
            ), g.state = R.ATTRIB);
            continue;
          case R.ATTRIB:
            if (C(O))
              continue;
            O === ">" ? S(g) : O === "/" ? g.state = R.OPEN_TAG_SLASH : Y(v, O) ? (g.attribName = O, g.attribValue = "", g.state = R.ATTRIB_NAME) : q(g, "Invalid attribute name");
            continue;
          case R.ATTRIB_NAME:
            O === "=" ? g.state = R.ATTRIB_VALUE : O === ">" ? (q(g, "Attribute without value"), g.attribValue = g.attribName, k(g), S(g)) : C(O) ? g.state = R.ATTRIB_NAME_SAW_WHITE : Y(m, O) ? g.attribName += O : q(g, "Invalid attribute name");
            continue;
          case R.ATTRIB_NAME_SAW_WHITE:
            if (O === "=")
              g.state = R.ATTRIB_VALUE;
            else {
              if (C(O))
                continue;
              q(g, "Attribute without value"), g.tag.attributes[g.attribName] = "", g.attribValue = "", G(g, "onattribute", {
                name: g.attribName,
                value: ""
              }), g.attribName = "", O === ">" ? S(g) : Y(v, O) ? (g.attribName = O, g.state = R.ATTRIB_NAME) : (q(g, "Invalid attribute name"), g.state = R.ATTRIB);
            }
            continue;
          case R.ATTRIB_VALUE:
            if (C(O))
              continue;
            L(O) ? (g.q = O, g.state = R.ATTRIB_VALUE_QUOTED) : (g.opt.unquotedAttributeValues || U(g, "Unquoted attribute value"), g.state = R.ATTRIB_VALUE_UNQUOTED, g.attribValue = O);
            continue;
          case R.ATTRIB_VALUE_QUOTED:
            if (O !== g.q) {
              O === "&" ? g.state = R.ATTRIB_VALUE_ENTITY_Q : g.attribValue += O;
              continue;
            }
            k(g), g.q = "", g.state = R.ATTRIB_VALUE_CLOSED;
            continue;
          case R.ATTRIB_VALUE_CLOSED:
            C(O) ? g.state = R.ATTRIB : O === ">" ? S(g) : O === "/" ? g.state = R.OPEN_TAG_SLASH : Y(v, O) ? (q(g, "No whitespace between attributes"), g.attribName = O, g.attribValue = "", g.state = R.ATTRIB_NAME) : q(g, "Invalid attribute name");
            continue;
          case R.ATTRIB_VALUE_UNQUOTED:
            if (!W(O)) {
              O === "&" ? g.state = R.ATTRIB_VALUE_ENTITY_U : g.attribValue += O;
              continue;
            }
            k(g), O === ">" ? S(g) : g.state = R.ATTRIB;
            continue;
          case R.CLOSE_TAG:
            if (g.tagName)
              O === ">" ? N(g) : Y(m, O) ? g.tagName += O : g.script ? (g.script += "</" + g.tagName, g.tagName = "", g.state = R.SCRIPT) : (C(O) || q(g, "Invalid tagname in closing tag"), g.state = R.CLOSE_TAG_SAW_WHITE);
            else {
              if (C(O))
                continue;
              ue(v, O) ? g.script ? (g.script += "</" + O, g.state = R.SCRIPT) : q(g, "Invalid tagname in closing tag.") : g.tagName = O;
            }
            continue;
          case R.CLOSE_TAG_SAW_WHITE:
            if (C(O))
              continue;
            O === ">" ? N(g) : q(g, "Invalid characters in closing tag");
            continue;
          case R.TEXT_ENTITY:
          case R.ATTRIB_VALUE_ENTITY_Q:
          case R.ATTRIB_VALUE_ENTITY_U:
            var x, H;
            switch (g.state) {
              case R.TEXT_ENTITY:
                x = R.TEXT, H = "textNode";
                break;
              case R.ATTRIB_VALUE_ENTITY_Q:
                x = R.ATTRIB_VALUE_QUOTED, H = "attribValue";
                break;
              case R.ATTRIB_VALUE_ENTITY_U:
                x = R.ATTRIB_VALUE_UNQUOTED, H = "attribValue";
                break;
            }
            if (O === ";") {
              var X = b(g);
              g.opt.unparsedEntities && !Object.values(t.XML_ENTITIES).includes(X) ? (g.entity = "", g.state = x, g.write(X)) : (g[H] += X, g.entity = "", g.state = x);
            } else Y(g.entity.length ? P : w, O) ? g.entity += O : (q(g, "Invalid character in entity name"), g[H] += "&" + g.entity + O, g.entity = "", g.state = x);
            continue;
          default:
            throw new Error(g, "Unknown state: " + g.state);
        }
      return g.position >= g.bufferCheckPosition && i(g), g;
    }
    /*! http://mths.be/fromcodepoint v0.1.0 by @mathias */
    String.fromCodePoint || function() {
      var E = String.fromCharCode, g = Math.floor, j = function() {
        var O = 16384, I = [], D, x, H = -1, X = arguments.length;
        if (!X)
          return "";
        for (var ae = ""; ++H < X; ) {
          var fe = Number(arguments[H]);
          if (!isFinite(fe) || // `NaN`, `+Infinity`, or `-Infinity`
          fe < 0 || // not a valid Unicode code point
          fe > 1114111 || // not a valid Unicode code point
          g(fe) !== fe)
            throw RangeError("Invalid code point: " + fe);
          fe <= 65535 ? I.push(fe) : (fe -= 65536, D = (fe >> 10) + 55296, x = fe % 1024 + 56320, I.push(D, x)), (H + 1 === X || I.length > O) && (ae += E.apply(null, I), I.length = 0);
        }
        return ae;
      };
      Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
        value: j,
        configurable: !0,
        writable: !0
      }) : String.fromCodePoint = j;
    }();
  })(e);
})(Qg);
Object.defineProperty(ao, "__esModule", { value: !0 });
ao.XElement = void 0;
ao.parseXml = nP;
const eP = Qg, Do = xi;
class Zg {
  constructor(t) {
    if (this.name = t, this.value = "", this.attributes = null, this.isCData = !1, this.elements = null, !t)
      throw (0, Do.newError)("Element name cannot be empty", "ERR_XML_ELEMENT_NAME_EMPTY");
    if (!rP(t))
      throw (0, Do.newError)(`Invalid element name: ${t}`, "ERR_XML_ELEMENT_INVALID_NAME");
  }
  attribute(t) {
    const r = this.attributes === null ? null : this.attributes[t];
    if (r == null)
      throw (0, Do.newError)(`No attribute "${t}"`, "ERR_XML_MISSED_ATTRIBUTE");
    return r;
  }
  removeAttribute(t) {
    this.attributes !== null && delete this.attributes[t];
  }
  element(t, r = !1, n = null) {
    const i = this.elementOrNull(t, r);
    if (i === null)
      throw (0, Do.newError)(n || `No element "${t}"`, "ERR_XML_MISSED_ELEMENT");
    return i;
  }
  elementOrNull(t, r = !1) {
    if (this.elements === null)
      return null;
    for (const n of this.elements)
      if (tp(n, t, r))
        return n;
    return null;
  }
  getElements(t, r = !1) {
    return this.elements === null ? [] : this.elements.filter((n) => tp(n, t, r));
  }
  elementValueOrEmpty(t, r = !1) {
    const n = this.elementOrNull(t, r);
    return n === null ? "" : n.value;
  }
}
ao.XElement = Zg;
const tP = new RegExp(/^[A-Za-z_][:A-Za-z0-9_-]*$/i);
function rP(e) {
  return tP.test(e);
}
function tp(e, t, r) {
  const n = e.name;
  return n === t || r === !0 && n.length === t.length && n.toLowerCase() === t.toLowerCase();
}
function nP(e) {
  let t = null;
  const r = eP.parser(!0, {}), n = [];
  return r.onopentag = (i) => {
    const s = new Zg(i.name);
    if (s.attributes = i.attributes, t === null)
      t = s;
    else {
      const o = n[n.length - 1];
      o.elements == null && (o.elements = []), o.elements.push(s);
    }
    n.push(s);
  }, r.onclosetag = () => {
    n.pop();
  }, r.ontext = (i) => {
    n.length > 0 && (n[n.length - 1].value = i);
  }, r.oncdata = (i) => {
    const s = n[n.length - 1];
    s.value = i, s.isCData = !0;
  }, r.onerror = (i) => {
    throw i;
  }, r.write(e), t;
}
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.CURRENT_APP_PACKAGE_FILE_NAME = e.CURRENT_APP_INSTALLER_FILE_NAME = e.XElement = e.parseXml = e.UUID = e.parseDn = e.retry = e.githubUrl = e.getS3LikeProviderBaseUrl = e.ProgressCallbackTransform = e.MemoLazy = e.safeStringifyJson = e.safeGetHeader = e.parseJson = e.HttpExecutor = e.HttpError = e.DigestTransform = e.createHttpError = e.configureRequestUrl = e.configureRequestOptionsFromUrl = e.configureRequestOptions = e.newError = e.CancellationToken = e.CancellationError = void 0, e.asArray = f;
  var t = un;
  Object.defineProperty(e, "CancellationError", { enumerable: !0, get: function() {
    return t.CancellationError;
  } }), Object.defineProperty(e, "CancellationToken", { enumerable: !0, get: function() {
    return t.CancellationToken;
  } });
  var r = xi;
  Object.defineProperty(e, "newError", { enumerable: !0, get: function() {
    return r.newError;
  } });
  var n = Et;
  Object.defineProperty(e, "configureRequestOptions", { enumerable: !0, get: function() {
    return n.configureRequestOptions;
  } }), Object.defineProperty(e, "configureRequestOptionsFromUrl", { enumerable: !0, get: function() {
    return n.configureRequestOptionsFromUrl;
  } }), Object.defineProperty(e, "configureRequestUrl", { enumerable: !0, get: function() {
    return n.configureRequestUrl;
  } }), Object.defineProperty(e, "createHttpError", { enumerable: !0, get: function() {
    return n.createHttpError;
  } }), Object.defineProperty(e, "DigestTransform", { enumerable: !0, get: function() {
    return n.DigestTransform;
  } }), Object.defineProperty(e, "HttpError", { enumerable: !0, get: function() {
    return n.HttpError;
  } }), Object.defineProperty(e, "HttpExecutor", { enumerable: !0, get: function() {
    return n.HttpExecutor;
  } }), Object.defineProperty(e, "parseJson", { enumerable: !0, get: function() {
    return n.parseJson;
  } }), Object.defineProperty(e, "safeGetHeader", { enumerable: !0, get: function() {
    return n.safeGetHeader;
  } }), Object.defineProperty(e, "safeStringifyJson", { enumerable: !0, get: function() {
    return n.safeStringifyJson;
  } });
  var i = nc;
  Object.defineProperty(e, "MemoLazy", { enumerable: !0, get: function() {
    return i.MemoLazy;
  } });
  var s = oo;
  Object.defineProperty(e, "ProgressCallbackTransform", { enumerable: !0, get: function() {
    return s.ProgressCallbackTransform;
  } });
  var o = ic;
  Object.defineProperty(e, "getS3LikeProviderBaseUrl", { enumerable: !0, get: function() {
    return o.getS3LikeProviderBaseUrl;
  } }), Object.defineProperty(e, "githubUrl", { enumerable: !0, get: function() {
    return o.githubUrl;
  } });
  var a = ku;
  Object.defineProperty(e, "retry", { enumerable: !0, get: function() {
    return a.retry;
  } });
  var c = Du;
  Object.defineProperty(e, "parseDn", { enumerable: !0, get: function() {
    return c.parseDn;
  } });
  var u = Ii;
  Object.defineProperty(e, "UUID", { enumerable: !0, get: function() {
    return u.UUID;
  } });
  var l = ao;
  Object.defineProperty(e, "parseXml", { enumerable: !0, get: function() {
    return l.parseXml;
  } }), Object.defineProperty(e, "XElement", { enumerable: !0, get: function() {
    return l.XElement;
  } }), e.CURRENT_APP_INSTALLER_FILE_NAME = "installer.exe", e.CURRENT_APP_PACKAGE_FILE_NAME = "package.7z";
  function f(h) {
    return h == null ? [] : Array.isArray(h) ? h : [h];
  }
})(Qe);
var st = {}, Fu = {}, nr = {};
function e0(e) {
  return typeof e > "u" || e === null;
}
function iP(e) {
  return typeof e == "object" && e !== null;
}
function sP(e) {
  return Array.isArray(e) ? e : e0(e) ? [] : [e];
}
function oP(e, t) {
  var r, n, i, s;
  if (t)
    for (s = Object.keys(t), r = 0, n = s.length; r < n; r += 1)
      i = s[r], e[i] = t[i];
  return e;
}
function aP(e, t) {
  var r = "", n;
  for (n = 0; n < t; n += 1)
    r += e;
  return r;
}
function cP(e) {
  return e === 0 && Number.NEGATIVE_INFINITY === 1 / e;
}
nr.isNothing = e0;
nr.isObject = iP;
nr.toArray = sP;
nr.repeat = aP;
nr.isNegativeZero = cP;
nr.extend = oP;
function t0(e, t) {
  var r = "", n = e.reason || "(unknown reason)";
  return e.mark ? (e.mark.name && (r += 'in "' + e.mark.name + '" '), r += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")", !t && e.mark.snippet && (r += `

` + e.mark.snippet), n + " " + r) : n;
}
function Ms(e, t) {
  Error.call(this), this.name = "YAMLException", this.reason = e, this.mark = t, this.message = t0(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
}
Ms.prototype = Object.create(Error.prototype);
Ms.prototype.constructor = Ms;
Ms.prototype.toString = function(t) {
  return this.name + ": " + t0(this, t);
};
var co = Ms, ds = nr;
function el(e, t, r, n, i) {
  var s = "", o = "", a = Math.floor(i / 2) - 1;
  return n - t > a && (s = " ... ", t = n - a + s.length), r - n > a && (o = " ...", r = n + a - o.length), {
    str: s + e.slice(t, r).replace(/\t/g, "→") + o,
    pos: n - t + s.length
    // relative position
  };
}
function tl(e, t) {
  return ds.repeat(" ", t - e.length) + e;
}
function lP(e, t) {
  if (t = Object.create(t || null), !e.buffer) return null;
  t.maxLength || (t.maxLength = 79), typeof t.indent != "number" && (t.indent = 1), typeof t.linesBefore != "number" && (t.linesBefore = 3), typeof t.linesAfter != "number" && (t.linesAfter = 2);
  for (var r = /\r?\n|\r|\0/g, n = [0], i = [], s, o = -1; s = r.exec(e.buffer); )
    i.push(s.index), n.push(s.index + s[0].length), e.position <= s.index && o < 0 && (o = n.length - 2);
  o < 0 && (o = n.length - 1);
  var a = "", c, u, l = Math.min(e.line + t.linesAfter, i.length).toString().length, f = t.maxLength - (t.indent + l + 3);
  for (c = 1; c <= t.linesBefore && !(o - c < 0); c++)
    u = el(
      e.buffer,
      n[o - c],
      i[o - c],
      e.position - (n[o] - n[o - c]),
      f
    ), a = ds.repeat(" ", t.indent) + tl((e.line - c + 1).toString(), l) + " | " + u.str + `
` + a;
  for (u = el(e.buffer, n[o], i[o], e.position, f), a += ds.repeat(" ", t.indent) + tl((e.line + 1).toString(), l) + " | " + u.str + `
`, a += ds.repeat("-", t.indent + l + 3 + u.pos) + `^
`, c = 1; c <= t.linesAfter && !(o + c >= i.length); c++)
    u = el(
      e.buffer,
      n[o + c],
      i[o + c],
      e.position - (n[o] - n[o + c]),
      f
    ), a += ds.repeat(" ", t.indent) + tl((e.line + c + 1).toString(), l) + " | " + u.str + `
`;
  return a.replace(/\n$/, "");
}
var uP = lP, rp = co, fP = [
  "kind",
  "multi",
  "resolve",
  "construct",
  "instanceOf",
  "predicate",
  "represent",
  "representName",
  "defaultStyle",
  "styleAliases"
], dP = [
  "scalar",
  "sequence",
  "mapping"
];
function hP(e) {
  var t = {};
  return e !== null && Object.keys(e).forEach(function(r) {
    e[r].forEach(function(n) {
      t[String(n)] = r;
    });
  }), t;
}
function pP(e, t) {
  if (t = t || {}, Object.keys(t).forEach(function(r) {
    if (fP.indexOf(r) === -1)
      throw new rp('Unknown option "' + r + '" is met in definition of "' + e + '" YAML type.');
  }), this.options = t, this.tag = e, this.kind = t.kind || null, this.resolve = t.resolve || function() {
    return !0;
  }, this.construct = t.construct || function(r) {
    return r;
  }, this.instanceOf = t.instanceOf || null, this.predicate = t.predicate || null, this.represent = t.represent || null, this.representName = t.representName || null, this.defaultStyle = t.defaultStyle || null, this.multi = t.multi || !1, this.styleAliases = hP(t.styleAliases || null), dP.indexOf(this.kind) === -1)
    throw new rp('Unknown kind "' + this.kind + '" is specified for "' + e + '" YAML type.');
}
var Pt = pP, ns = co, rl = Pt;
function np(e, t) {
  var r = [];
  return e[t].forEach(function(n) {
    var i = r.length;
    r.forEach(function(s, o) {
      s.tag === n.tag && s.kind === n.kind && s.multi === n.multi && (i = o);
    }), r[i] = n;
  }), r;
}
function mP() {
  var e = {
    scalar: {},
    sequence: {},
    mapping: {},
    fallback: {},
    multi: {
      scalar: [],
      sequence: [],
      mapping: [],
      fallback: []
    }
  }, t, r;
  function n(i) {
    i.multi ? (e.multi[i.kind].push(i), e.multi.fallback.push(i)) : e[i.kind][i.tag] = e.fallback[i.tag] = i;
  }
  for (t = 0, r = arguments.length; t < r; t += 1)
    arguments[t].forEach(n);
  return e;
}
function Kl(e) {
  return this.extend(e);
}
Kl.prototype.extend = function(t) {
  var r = [], n = [];
  if (t instanceof rl)
    n.push(t);
  else if (Array.isArray(t))
    n = n.concat(t);
  else if (t && (Array.isArray(t.implicit) || Array.isArray(t.explicit)))
    t.implicit && (r = r.concat(t.implicit)), t.explicit && (n = n.concat(t.explicit));
  else
    throw new ns("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
  r.forEach(function(s) {
    if (!(s instanceof rl))
      throw new ns("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    if (s.loadKind && s.loadKind !== "scalar")
      throw new ns("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
    if (s.multi)
      throw new ns("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
  }), n.forEach(function(s) {
    if (!(s instanceof rl))
      throw new ns("Specified list of YAML types (or a single Type object) contains a non-Type object.");
  });
  var i = Object.create(Kl.prototype);
  return i.implicit = (this.implicit || []).concat(r), i.explicit = (this.explicit || []).concat(n), i.compiledImplicit = np(i, "implicit"), i.compiledExplicit = np(i, "explicit"), i.compiledTypeMap = mP(i.compiledImplicit, i.compiledExplicit), i;
};
var r0 = Kl, yP = Pt, n0 = new yP("tag:yaml.org,2002:str", {
  kind: "scalar",
  construct: function(e) {
    return e !== null ? e : "";
  }
}), gP = Pt, i0 = new gP("tag:yaml.org,2002:seq", {
  kind: "sequence",
  construct: function(e) {
    return e !== null ? e : [];
  }
}), vP = Pt, s0 = new vP("tag:yaml.org,2002:map", {
  kind: "mapping",
  construct: function(e) {
    return e !== null ? e : {};
  }
}), _P = r0, o0 = new _P({
  explicit: [
    n0,
    i0,
    s0
  ]
}), $P = Pt;
function wP(e) {
  if (e === null) return !0;
  var t = e.length;
  return t === 1 && e === "~" || t === 4 && (e === "null" || e === "Null" || e === "NULL");
}
function EP() {
  return null;
}
function SP(e) {
  return e === null;
}
var a0 = new $P("tag:yaml.org,2002:null", {
  kind: "scalar",
  resolve: wP,
  construct: EP,
  predicate: SP,
  represent: {
    canonical: function() {
      return "~";
    },
    lowercase: function() {
      return "null";
    },
    uppercase: function() {
      return "NULL";
    },
    camelcase: function() {
      return "Null";
    },
    empty: function() {
      return "";
    }
  },
  defaultStyle: "lowercase"
}), bP = Pt;
function PP(e) {
  if (e === null) return !1;
  var t = e.length;
  return t === 4 && (e === "true" || e === "True" || e === "TRUE") || t === 5 && (e === "false" || e === "False" || e === "FALSE");
}
function TP(e) {
  return e === "true" || e === "True" || e === "TRUE";
}
function AP(e) {
  return Object.prototype.toString.call(e) === "[object Boolean]";
}
var c0 = new bP("tag:yaml.org,2002:bool", {
  kind: "scalar",
  resolve: PP,
  construct: TP,
  predicate: AP,
  represent: {
    lowercase: function(e) {
      return e ? "true" : "false";
    },
    uppercase: function(e) {
      return e ? "TRUE" : "FALSE";
    },
    camelcase: function(e) {
      return e ? "True" : "False";
    }
  },
  defaultStyle: "lowercase"
}), NP = nr, OP = Pt;
function RP(e) {
  return 48 <= e && e <= 57 || 65 <= e && e <= 70 || 97 <= e && e <= 102;
}
function CP(e) {
  return 48 <= e && e <= 55;
}
function IP(e) {
  return 48 <= e && e <= 57;
}
function kP(e) {
  if (e === null) return !1;
  var t = e.length, r = 0, n = !1, i;
  if (!t) return !1;
  if (i = e[r], (i === "-" || i === "+") && (i = e[++r]), i === "0") {
    if (r + 1 === t) return !0;
    if (i = e[++r], i === "b") {
      for (r++; r < t; r++)
        if (i = e[r], i !== "_") {
          if (i !== "0" && i !== "1") return !1;
          n = !0;
        }
      return n && i !== "_";
    }
    if (i === "x") {
      for (r++; r < t; r++)
        if (i = e[r], i !== "_") {
          if (!RP(e.charCodeAt(r))) return !1;
          n = !0;
        }
      return n && i !== "_";
    }
    if (i === "o") {
      for (r++; r < t; r++)
        if (i = e[r], i !== "_") {
          if (!CP(e.charCodeAt(r))) return !1;
          n = !0;
        }
      return n && i !== "_";
    }
  }
  if (i === "_") return !1;
  for (; r < t; r++)
    if (i = e[r], i !== "_") {
      if (!IP(e.charCodeAt(r)))
        return !1;
      n = !0;
    }
  return !(!n || i === "_");
}
function DP(e) {
  var t = e, r = 1, n;
  if (t.indexOf("_") !== -1 && (t = t.replace(/_/g, "")), n = t[0], (n === "-" || n === "+") && (n === "-" && (r = -1), t = t.slice(1), n = t[0]), t === "0") return 0;
  if (n === "0") {
    if (t[1] === "b") return r * parseInt(t.slice(2), 2);
    if (t[1] === "x") return r * parseInt(t.slice(2), 16);
    if (t[1] === "o") return r * parseInt(t.slice(2), 8);
  }
  return r * parseInt(t, 10);
}
function FP(e) {
  return Object.prototype.toString.call(e) === "[object Number]" && e % 1 === 0 && !NP.isNegativeZero(e);
}
var l0 = new OP("tag:yaml.org,2002:int", {
  kind: "scalar",
  resolve: kP,
  construct: DP,
  predicate: FP,
  represent: {
    binary: function(e) {
      return e >= 0 ? "0b" + e.toString(2) : "-0b" + e.toString(2).slice(1);
    },
    octal: function(e) {
      return e >= 0 ? "0o" + e.toString(8) : "-0o" + e.toString(8).slice(1);
    },
    decimal: function(e) {
      return e.toString(10);
    },
    /* eslint-disable max-len */
    hexadecimal: function(e) {
      return e >= 0 ? "0x" + e.toString(16).toUpperCase() : "-0x" + e.toString(16).toUpperCase().slice(1);
    }
  },
  defaultStyle: "decimal",
  styleAliases: {
    binary: [2, "bin"],
    octal: [8, "oct"],
    decimal: [10, "dec"],
    hexadecimal: [16, "hex"]
  }
}), u0 = nr, jP = Pt, LP = new RegExp(
  // 2.5e4, 2.5 and integers
  "^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
);
function MP(e) {
  return !(e === null || !LP.test(e) || // Quick hack to not allow integers end with `_`
  // Probably should update regexp & check speed
  e[e.length - 1] === "_");
}
function UP(e) {
  var t, r;
  return t = e.replace(/_/g, "").toLowerCase(), r = t[0] === "-" ? -1 : 1, "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)), t === ".inf" ? r === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : t === ".nan" ? NaN : r * parseFloat(t, 10);
}
var xP = /^[-+]?[0-9]+e/;
function qP(e, t) {
  var r;
  if (isNaN(e))
    switch (t) {
      case "lowercase":
        return ".nan";
      case "uppercase":
        return ".NAN";
      case "camelcase":
        return ".NaN";
    }
  else if (Number.POSITIVE_INFINITY === e)
    switch (t) {
      case "lowercase":
        return ".inf";
      case "uppercase":
        return ".INF";
      case "camelcase":
        return ".Inf";
    }
  else if (Number.NEGATIVE_INFINITY === e)
    switch (t) {
      case "lowercase":
        return "-.inf";
      case "uppercase":
        return "-.INF";
      case "camelcase":
        return "-.Inf";
    }
  else if (u0.isNegativeZero(e))
    return "-0.0";
  return r = e.toString(10), xP.test(r) ? r.replace("e", ".e") : r;
}
function BP(e) {
  return Object.prototype.toString.call(e) === "[object Number]" && (e % 1 !== 0 || u0.isNegativeZero(e));
}
var f0 = new jP("tag:yaml.org,2002:float", {
  kind: "scalar",
  resolve: MP,
  construct: UP,
  predicate: BP,
  represent: qP,
  defaultStyle: "lowercase"
}), d0 = o0.extend({
  implicit: [
    a0,
    c0,
    l0,
    f0
  ]
}), h0 = d0, VP = Pt, p0 = new RegExp(
  "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
), m0 = new RegExp(
  "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
);
function HP(e) {
  return e === null ? !1 : p0.exec(e) !== null || m0.exec(e) !== null;
}
function GP(e) {
  var t, r, n, i, s, o, a, c = 0, u = null, l, f, h;
  if (t = p0.exec(e), t === null && (t = m0.exec(e)), t === null) throw new Error("Date resolve error");
  if (r = +t[1], n = +t[2] - 1, i = +t[3], !t[4])
    return new Date(Date.UTC(r, n, i));
  if (s = +t[4], o = +t[5], a = +t[6], t[7]) {
    for (c = t[7].slice(0, 3); c.length < 3; )
      c += "0";
    c = +c;
  }
  return t[9] && (l = +t[10], f = +(t[11] || 0), u = (l * 60 + f) * 6e4, t[9] === "-" && (u = -u)), h = new Date(Date.UTC(r, n, i, s, o, a, c)), u && h.setTime(h.getTime() - u), h;
}
function zP(e) {
  return e.toISOString();
}
var y0 = new VP("tag:yaml.org,2002:timestamp", {
  kind: "scalar",
  resolve: HP,
  construct: GP,
  instanceOf: Date,
  represent: zP
}), KP = Pt;
function WP(e) {
  return e === "<<" || e === null;
}
var g0 = new KP("tag:yaml.org,2002:merge", {
  kind: "scalar",
  resolve: WP
}), YP = Pt, ju = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
function JP(e) {
  if (e === null) return !1;
  var t, r, n = 0, i = e.length, s = ju;
  for (r = 0; r < i; r++)
    if (t = s.indexOf(e.charAt(r)), !(t > 64)) {
      if (t < 0) return !1;
      n += 6;
    }
  return n % 8 === 0;
}
function XP(e) {
  var t, r, n = e.replace(/[\r\n=]/g, ""), i = n.length, s = ju, o = 0, a = [];
  for (t = 0; t < i; t++)
    t % 4 === 0 && t && (a.push(o >> 16 & 255), a.push(o >> 8 & 255), a.push(o & 255)), o = o << 6 | s.indexOf(n.charAt(t));
  return r = i % 4 * 6, r === 0 ? (a.push(o >> 16 & 255), a.push(o >> 8 & 255), a.push(o & 255)) : r === 18 ? (a.push(o >> 10 & 255), a.push(o >> 2 & 255)) : r === 12 && a.push(o >> 4 & 255), new Uint8Array(a);
}
function QP(e) {
  var t = "", r = 0, n, i, s = e.length, o = ju;
  for (n = 0; n < s; n++)
    n % 3 === 0 && n && (t += o[r >> 18 & 63], t += o[r >> 12 & 63], t += o[r >> 6 & 63], t += o[r & 63]), r = (r << 8) + e[n];
  return i = s % 3, i === 0 ? (t += o[r >> 18 & 63], t += o[r >> 12 & 63], t += o[r >> 6 & 63], t += o[r & 63]) : i === 2 ? (t += o[r >> 10 & 63], t += o[r >> 4 & 63], t += o[r << 2 & 63], t += o[64]) : i === 1 && (t += o[r >> 2 & 63], t += o[r << 4 & 63], t += o[64], t += o[64]), t;
}
function ZP(e) {
  return Object.prototype.toString.call(e) === "[object Uint8Array]";
}
var v0 = new YP("tag:yaml.org,2002:binary", {
  kind: "scalar",
  resolve: JP,
  construct: XP,
  predicate: ZP,
  represent: QP
}), eT = Pt, tT = Object.prototype.hasOwnProperty, rT = Object.prototype.toString;
function nT(e) {
  if (e === null) return !0;
  var t = [], r, n, i, s, o, a = e;
  for (r = 0, n = a.length; r < n; r += 1) {
    if (i = a[r], o = !1, rT.call(i) !== "[object Object]") return !1;
    for (s in i)
      if (tT.call(i, s))
        if (!o) o = !0;
        else return !1;
    if (!o) return !1;
    if (t.indexOf(s) === -1) t.push(s);
    else return !1;
  }
  return !0;
}
function iT(e) {
  return e !== null ? e : [];
}
var _0 = new eT("tag:yaml.org,2002:omap", {
  kind: "sequence",
  resolve: nT,
  construct: iT
}), sT = Pt, oT = Object.prototype.toString;
function aT(e) {
  if (e === null) return !0;
  var t, r, n, i, s, o = e;
  for (s = new Array(o.length), t = 0, r = o.length; t < r; t += 1) {
    if (n = o[t], oT.call(n) !== "[object Object]" || (i = Object.keys(n), i.length !== 1)) return !1;
    s[t] = [i[0], n[i[0]]];
  }
  return !0;
}
function cT(e) {
  if (e === null) return [];
  var t, r, n, i, s, o = e;
  for (s = new Array(o.length), t = 0, r = o.length; t < r; t += 1)
    n = o[t], i = Object.keys(n), s[t] = [i[0], n[i[0]]];
  return s;
}
var $0 = new sT("tag:yaml.org,2002:pairs", {
  kind: "sequence",
  resolve: aT,
  construct: cT
}), lT = Pt, uT = Object.prototype.hasOwnProperty;
function fT(e) {
  if (e === null) return !0;
  var t, r = e;
  for (t in r)
    if (uT.call(r, t) && r[t] !== null)
      return !1;
  return !0;
}
function dT(e) {
  return e !== null ? e : {};
}
var w0 = new lT("tag:yaml.org,2002:set", {
  kind: "mapping",
  resolve: fT,
  construct: dT
}), Lu = h0.extend({
  implicit: [
    y0,
    g0
  ],
  explicit: [
    v0,
    _0,
    $0,
    w0
  ]
}), Fn = nr, E0 = co, hT = uP, pT = Lu, fn = Object.prototype.hasOwnProperty, ka = 1, S0 = 2, b0 = 3, Da = 4, nl = 1, mT = 2, ip = 3, yT = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, gT = /[\x85\u2028\u2029]/, vT = /[,\[\]\{\}]/, P0 = /^(?:!|!!|![a-z\-]+!)$/i, T0 = /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;
function sp(e) {
  return Object.prototype.toString.call(e);
}
function dr(e) {
  return e === 10 || e === 13;
}
function Hn(e) {
  return e === 9 || e === 32;
}
function kt(e) {
  return e === 9 || e === 32 || e === 10 || e === 13;
}
function mi(e) {
  return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
function _T(e) {
  var t;
  return 48 <= e && e <= 57 ? e - 48 : (t = e | 32, 97 <= t && t <= 102 ? t - 97 + 10 : -1);
}
function $T(e) {
  return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
function wT(e) {
  return 48 <= e && e <= 57 ? e - 48 : -1;
}
function op(e) {
  return e === 48 ? "\0" : e === 97 ? "\x07" : e === 98 ? "\b" : e === 116 || e === 9 ? "	" : e === 110 ? `
` : e === 118 ? "\v" : e === 102 ? "\f" : e === 114 ? "\r" : e === 101 ? "\x1B" : e === 32 ? " " : e === 34 ? '"' : e === 47 ? "/" : e === 92 ? "\\" : e === 78 ? "" : e === 95 ? " " : e === 76 ? "\u2028" : e === 80 ? "\u2029" : "";
}
function ET(e) {
  return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode(
    (e - 65536 >> 10) + 55296,
    (e - 65536 & 1023) + 56320
  );
}
function A0(e, t, r) {
  t === "__proto__" ? Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    value: r
  }) : e[t] = r;
}
var N0 = new Array(256), O0 = new Array(256);
for (var ri = 0; ri < 256; ri++)
  N0[ri] = op(ri) ? 1 : 0, O0[ri] = op(ri);
function ST(e, t) {
  this.input = e, this.filename = t.filename || null, this.schema = t.schema || pT, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.firstTabInLine = -1, this.documents = [];
}
function R0(e, t) {
  var r = {
    name: e.filename,
    buffer: e.input.slice(0, -1),
    // omit trailing \0
    position: e.position,
    line: e.line,
    column: e.position - e.lineStart
  };
  return r.snippet = hT(r), new E0(t, r);
}
function oe(e, t) {
  throw R0(e, t);
}
function Fa(e, t) {
  e.onWarning && e.onWarning.call(null, R0(e, t));
}
var ap = {
  YAML: function(t, r, n) {
    var i, s, o;
    t.version !== null && oe(t, "duplication of %YAML directive"), n.length !== 1 && oe(t, "YAML directive accepts exactly one argument"), i = /^([0-9]+)\.([0-9]+)$/.exec(n[0]), i === null && oe(t, "ill-formed argument of the YAML directive"), s = parseInt(i[1], 10), o = parseInt(i[2], 10), s !== 1 && oe(t, "unacceptable YAML version of the document"), t.version = n[0], t.checkLineBreaks = o < 2, o !== 1 && o !== 2 && Fa(t, "unsupported YAML version of the document");
  },
  TAG: function(t, r, n) {
    var i, s;
    n.length !== 2 && oe(t, "TAG directive accepts exactly two arguments"), i = n[0], s = n[1], P0.test(i) || oe(t, "ill-formed tag handle (first argument) of the TAG directive"), fn.call(t.tagMap, i) && oe(t, 'there is a previously declared suffix for "' + i + '" tag handle'), T0.test(s) || oe(t, "ill-formed tag prefix (second argument) of the TAG directive");
    try {
      s = decodeURIComponent(s);
    } catch {
      oe(t, "tag prefix is malformed: " + s);
    }
    t.tagMap[i] = s;
  }
};
function on(e, t, r, n) {
  var i, s, o, a;
  if (t < r) {
    if (a = e.input.slice(t, r), n)
      for (i = 0, s = a.length; i < s; i += 1)
        o = a.charCodeAt(i), o === 9 || 32 <= o && o <= 1114111 || oe(e, "expected valid JSON character");
    else yT.test(a) && oe(e, "the stream contains non-printable characters");
    e.result += a;
  }
}
function cp(e, t, r, n) {
  var i, s, o, a;
  for (Fn.isObject(r) || oe(e, "cannot merge mappings; the provided source object is unacceptable"), i = Object.keys(r), o = 0, a = i.length; o < a; o += 1)
    s = i[o], fn.call(t, s) || (A0(t, s, r[s]), n[s] = !0);
}
function yi(e, t, r, n, i, s, o, a, c) {
  var u, l;
  if (Array.isArray(i))
    for (i = Array.prototype.slice.call(i), u = 0, l = i.length; u < l; u += 1)
      Array.isArray(i[u]) && oe(e, "nested arrays are not supported inside keys"), typeof i == "object" && sp(i[u]) === "[object Object]" && (i[u] = "[object Object]");
  if (typeof i == "object" && sp(i) === "[object Object]" && (i = "[object Object]"), i = String(i), t === null && (t = {}), n === "tag:yaml.org,2002:merge")
    if (Array.isArray(s))
      for (u = 0, l = s.length; u < l; u += 1)
        cp(e, t, s[u], r);
    else
      cp(e, t, s, r);
  else
    !e.json && !fn.call(r, i) && fn.call(t, i) && (e.line = o || e.line, e.lineStart = a || e.lineStart, e.position = c || e.position, oe(e, "duplicated mapping key")), A0(t, i, s), delete r[i];
  return t;
}
function Mu(e) {
  var t;
  t = e.input.charCodeAt(e.position), t === 10 ? e.position++ : t === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : oe(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
}
function Ve(e, t, r) {
  for (var n = 0, i = e.input.charCodeAt(e.position); i !== 0; ) {
    for (; Hn(i); )
      i === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), i = e.input.charCodeAt(++e.position);
    if (t && i === 35)
      do
        i = e.input.charCodeAt(++e.position);
      while (i !== 10 && i !== 13 && i !== 0);
    if (dr(i))
      for (Mu(e), i = e.input.charCodeAt(e.position), n++, e.lineIndent = 0; i === 32; )
        e.lineIndent++, i = e.input.charCodeAt(++e.position);
    else
      break;
  }
  return r !== -1 && n !== 0 && e.lineIndent < r && Fa(e, "deficient indentation"), n;
}
function sc(e) {
  var t = e.position, r;
  return r = e.input.charCodeAt(t), !!((r === 45 || r === 46) && r === e.input.charCodeAt(t + 1) && r === e.input.charCodeAt(t + 2) && (t += 3, r = e.input.charCodeAt(t), r === 0 || kt(r)));
}
function Uu(e, t) {
  t === 1 ? e.result += " " : t > 1 && (e.result += Fn.repeat(`
`, t - 1));
}
function bT(e, t, r) {
  var n, i, s, o, a, c, u, l, f = e.kind, h = e.result, p;
  if (p = e.input.charCodeAt(e.position), kt(p) || mi(p) || p === 35 || p === 38 || p === 42 || p === 33 || p === 124 || p === 62 || p === 39 || p === 34 || p === 37 || p === 64 || p === 96 || (p === 63 || p === 45) && (i = e.input.charCodeAt(e.position + 1), kt(i) || r && mi(i)))
    return !1;
  for (e.kind = "scalar", e.result = "", s = o = e.position, a = !1; p !== 0; ) {
    if (p === 58) {
      if (i = e.input.charCodeAt(e.position + 1), kt(i) || r && mi(i))
        break;
    } else if (p === 35) {
      if (n = e.input.charCodeAt(e.position - 1), kt(n))
        break;
    } else {
      if (e.position === e.lineStart && sc(e) || r && mi(p))
        break;
      if (dr(p))
        if (c = e.line, u = e.lineStart, l = e.lineIndent, Ve(e, !1, -1), e.lineIndent >= t) {
          a = !0, p = e.input.charCodeAt(e.position);
          continue;
        } else {
          e.position = o, e.line = c, e.lineStart = u, e.lineIndent = l;
          break;
        }
    }
    a && (on(e, s, o, !1), Uu(e, e.line - c), s = o = e.position, a = !1), Hn(p) || (o = e.position + 1), p = e.input.charCodeAt(++e.position);
  }
  return on(e, s, o, !1), e.result ? !0 : (e.kind = f, e.result = h, !1);
}
function PT(e, t) {
  var r, n, i;
  if (r = e.input.charCodeAt(e.position), r !== 39)
    return !1;
  for (e.kind = "scalar", e.result = "", e.position++, n = i = e.position; (r = e.input.charCodeAt(e.position)) !== 0; )
    if (r === 39)
      if (on(e, n, e.position, !0), r = e.input.charCodeAt(++e.position), r === 39)
        n = e.position, e.position++, i = e.position;
      else
        return !0;
    else dr(r) ? (on(e, n, i, !0), Uu(e, Ve(e, !1, t)), n = i = e.position) : e.position === e.lineStart && sc(e) ? oe(e, "unexpected end of the document within a single quoted scalar") : (e.position++, i = e.position);
  oe(e, "unexpected end of the stream within a single quoted scalar");
}
function TT(e, t) {
  var r, n, i, s, o, a;
  if (a = e.input.charCodeAt(e.position), a !== 34)
    return !1;
  for (e.kind = "scalar", e.result = "", e.position++, r = n = e.position; (a = e.input.charCodeAt(e.position)) !== 0; ) {
    if (a === 34)
      return on(e, r, e.position, !0), e.position++, !0;
    if (a === 92) {
      if (on(e, r, e.position, !0), a = e.input.charCodeAt(++e.position), dr(a))
        Ve(e, !1, t);
      else if (a < 256 && N0[a])
        e.result += O0[a], e.position++;
      else if ((o = $T(a)) > 0) {
        for (i = o, s = 0; i > 0; i--)
          a = e.input.charCodeAt(++e.position), (o = _T(a)) >= 0 ? s = (s << 4) + o : oe(e, "expected hexadecimal character");
        e.result += ET(s), e.position++;
      } else
        oe(e, "unknown escape sequence");
      r = n = e.position;
    } else dr(a) ? (on(e, r, n, !0), Uu(e, Ve(e, !1, t)), r = n = e.position) : e.position === e.lineStart && sc(e) ? oe(e, "unexpected end of the document within a double quoted scalar") : (e.position++, n = e.position);
  }
  oe(e, "unexpected end of the stream within a double quoted scalar");
}
function AT(e, t) {
  var r = !0, n, i, s, o = e.tag, a, c = e.anchor, u, l, f, h, p, y = /* @__PURE__ */ Object.create(null), _, v, m, w;
  if (w = e.input.charCodeAt(e.position), w === 91)
    l = 93, p = !1, a = [];
  else if (w === 123)
    l = 125, p = !0, a = {};
  else
    return !1;
  for (e.anchor !== null && (e.anchorMap[e.anchor] = a), w = e.input.charCodeAt(++e.position); w !== 0; ) {
    if (Ve(e, !0, t), w = e.input.charCodeAt(e.position), w === l)
      return e.position++, e.tag = o, e.anchor = c, e.kind = p ? "mapping" : "sequence", e.result = a, !0;
    r ? w === 44 && oe(e, "expected the node content, but found ','") : oe(e, "missed comma between flow collection entries"), v = _ = m = null, f = h = !1, w === 63 && (u = e.input.charCodeAt(e.position + 1), kt(u) && (f = h = !0, e.position++, Ve(e, !0, t))), n = e.line, i = e.lineStart, s = e.position, ki(e, t, ka, !1, !0), v = e.tag, _ = e.result, Ve(e, !0, t), w = e.input.charCodeAt(e.position), (h || e.line === n) && w === 58 && (f = !0, w = e.input.charCodeAt(++e.position), Ve(e, !0, t), ki(e, t, ka, !1, !0), m = e.result), p ? yi(e, a, y, v, _, m, n, i, s) : f ? a.push(yi(e, null, y, v, _, m, n, i, s)) : a.push(_), Ve(e, !0, t), w = e.input.charCodeAt(e.position), w === 44 ? (r = !0, w = e.input.charCodeAt(++e.position)) : r = !1;
  }
  oe(e, "unexpected end of the stream within a flow collection");
}
function NT(e, t) {
  var r, n, i = nl, s = !1, o = !1, a = t, c = 0, u = !1, l, f;
  if (f = e.input.charCodeAt(e.position), f === 124)
    n = !1;
  else if (f === 62)
    n = !0;
  else
    return !1;
  for (e.kind = "scalar", e.result = ""; f !== 0; )
    if (f = e.input.charCodeAt(++e.position), f === 43 || f === 45)
      nl === i ? i = f === 43 ? ip : mT : oe(e, "repeat of a chomping mode identifier");
    else if ((l = wT(f)) >= 0)
      l === 0 ? oe(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : o ? oe(e, "repeat of an indentation width identifier") : (a = t + l - 1, o = !0);
    else
      break;
  if (Hn(f)) {
    do
      f = e.input.charCodeAt(++e.position);
    while (Hn(f));
    if (f === 35)
      do
        f = e.input.charCodeAt(++e.position);
      while (!dr(f) && f !== 0);
  }
  for (; f !== 0; ) {
    for (Mu(e), e.lineIndent = 0, f = e.input.charCodeAt(e.position); (!o || e.lineIndent < a) && f === 32; )
      e.lineIndent++, f = e.input.charCodeAt(++e.position);
    if (!o && e.lineIndent > a && (a = e.lineIndent), dr(f)) {
      c++;
      continue;
    }
    if (e.lineIndent < a) {
      i === ip ? e.result += Fn.repeat(`
`, s ? 1 + c : c) : i === nl && s && (e.result += `
`);
      break;
    }
    for (n ? Hn(f) ? (u = !0, e.result += Fn.repeat(`
`, s ? 1 + c : c)) : u ? (u = !1, e.result += Fn.repeat(`
`, c + 1)) : c === 0 ? s && (e.result += " ") : e.result += Fn.repeat(`
`, c) : e.result += Fn.repeat(`
`, s ? 1 + c : c), s = !0, o = !0, c = 0, r = e.position; !dr(f) && f !== 0; )
      f = e.input.charCodeAt(++e.position);
    on(e, r, e.position, !1);
  }
  return !0;
}
function lp(e, t) {
  var r, n = e.tag, i = e.anchor, s = [], o, a = !1, c;
  if (e.firstTabInLine !== -1) return !1;
  for (e.anchor !== null && (e.anchorMap[e.anchor] = s), c = e.input.charCodeAt(e.position); c !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, oe(e, "tab characters must not be used in indentation")), !(c !== 45 || (o = e.input.charCodeAt(e.position + 1), !kt(o)))); ) {
    if (a = !0, e.position++, Ve(e, !0, -1) && e.lineIndent <= t) {
      s.push(null), c = e.input.charCodeAt(e.position);
      continue;
    }
    if (r = e.line, ki(e, t, b0, !1, !0), s.push(e.result), Ve(e, !0, -1), c = e.input.charCodeAt(e.position), (e.line === r || e.lineIndent > t) && c !== 0)
      oe(e, "bad indentation of a sequence entry");
    else if (e.lineIndent < t)
      break;
  }
  return a ? (e.tag = n, e.anchor = i, e.kind = "sequence", e.result = s, !0) : !1;
}
function OT(e, t, r) {
  var n, i, s, o, a, c, u = e.tag, l = e.anchor, f = {}, h = /* @__PURE__ */ Object.create(null), p = null, y = null, _ = null, v = !1, m = !1, w;
  if (e.firstTabInLine !== -1) return !1;
  for (e.anchor !== null && (e.anchorMap[e.anchor] = f), w = e.input.charCodeAt(e.position); w !== 0; ) {
    if (!v && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, oe(e, "tab characters must not be used in indentation")), n = e.input.charCodeAt(e.position + 1), s = e.line, (w === 63 || w === 58) && kt(n))
      w === 63 ? (v && (yi(e, f, h, p, y, null, o, a, c), p = y = _ = null), m = !0, v = !0, i = !0) : v ? (v = !1, i = !0) : oe(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, w = n;
    else {
      if (o = e.line, a = e.lineStart, c = e.position, !ki(e, r, S0, !1, !0))
        break;
      if (e.line === s) {
        for (w = e.input.charCodeAt(e.position); Hn(w); )
          w = e.input.charCodeAt(++e.position);
        if (w === 58)
          w = e.input.charCodeAt(++e.position), kt(w) || oe(e, "a whitespace character is expected after the key-value separator within a block mapping"), v && (yi(e, f, h, p, y, null, o, a, c), p = y = _ = null), m = !0, v = !1, i = !1, p = e.tag, y = e.result;
        else if (m)
          oe(e, "can not read an implicit mapping pair; a colon is missed");
        else
          return e.tag = u, e.anchor = l, !0;
      } else if (m)
        oe(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
      else
        return e.tag = u, e.anchor = l, !0;
    }
    if ((e.line === s || e.lineIndent > t) && (v && (o = e.line, a = e.lineStart, c = e.position), ki(e, t, Da, !0, i) && (v ? y = e.result : _ = e.result), v || (yi(e, f, h, p, y, _, o, a, c), p = y = _ = null), Ve(e, !0, -1), w = e.input.charCodeAt(e.position)), (e.line === s || e.lineIndent > t) && w !== 0)
      oe(e, "bad indentation of a mapping entry");
    else if (e.lineIndent < t)
      break;
  }
  return v && yi(e, f, h, p, y, null, o, a, c), m && (e.tag = u, e.anchor = l, e.kind = "mapping", e.result = f), m;
}
function RT(e) {
  var t, r = !1, n = !1, i, s, o;
  if (o = e.input.charCodeAt(e.position), o !== 33) return !1;
  if (e.tag !== null && oe(e, "duplication of a tag property"), o = e.input.charCodeAt(++e.position), o === 60 ? (r = !0, o = e.input.charCodeAt(++e.position)) : o === 33 ? (n = !0, i = "!!", o = e.input.charCodeAt(++e.position)) : i = "!", t = e.position, r) {
    do
      o = e.input.charCodeAt(++e.position);
    while (o !== 0 && o !== 62);
    e.position < e.length ? (s = e.input.slice(t, e.position), o = e.input.charCodeAt(++e.position)) : oe(e, "unexpected end of the stream within a verbatim tag");
  } else {
    for (; o !== 0 && !kt(o); )
      o === 33 && (n ? oe(e, "tag suffix cannot contain exclamation marks") : (i = e.input.slice(t - 1, e.position + 1), P0.test(i) || oe(e, "named tag handle cannot contain such characters"), n = !0, t = e.position + 1)), o = e.input.charCodeAt(++e.position);
    s = e.input.slice(t, e.position), vT.test(s) && oe(e, "tag suffix cannot contain flow indicator characters");
  }
  s && !T0.test(s) && oe(e, "tag name cannot contain such characters: " + s);
  try {
    s = decodeURIComponent(s);
  } catch {
    oe(e, "tag name is malformed: " + s);
  }
  return r ? e.tag = s : fn.call(e.tagMap, i) ? e.tag = e.tagMap[i] + s : i === "!" ? e.tag = "!" + s : i === "!!" ? e.tag = "tag:yaml.org,2002:" + s : oe(e, 'undeclared tag handle "' + i + '"'), !0;
}
function CT(e) {
  var t, r;
  if (r = e.input.charCodeAt(e.position), r !== 38) return !1;
  for (e.anchor !== null && oe(e, "duplication of an anchor property"), r = e.input.charCodeAt(++e.position), t = e.position; r !== 0 && !kt(r) && !mi(r); )
    r = e.input.charCodeAt(++e.position);
  return e.position === t && oe(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(t, e.position), !0;
}
function IT(e) {
  var t, r, n;
  if (n = e.input.charCodeAt(e.position), n !== 42) return !1;
  for (n = e.input.charCodeAt(++e.position), t = e.position; n !== 0 && !kt(n) && !mi(n); )
    n = e.input.charCodeAt(++e.position);
  return e.position === t && oe(e, "name of an alias node must contain at least one character"), r = e.input.slice(t, e.position), fn.call(e.anchorMap, r) || oe(e, 'unidentified alias "' + r + '"'), e.result = e.anchorMap[r], Ve(e, !0, -1), !0;
}
function ki(e, t, r, n, i) {
  var s, o, a, c = 1, u = !1, l = !1, f, h, p, y, _, v;
  if (e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null, s = o = a = Da === r || b0 === r, n && Ve(e, !0, -1) && (u = !0, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)), c === 1)
    for (; RT(e) || CT(e); )
      Ve(e, !0, -1) ? (u = !0, a = s, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)) : a = !1;
  if (a && (a = u || i), (c === 1 || Da === r) && (ka === r || S0 === r ? _ = t : _ = t + 1, v = e.position - e.lineStart, c === 1 ? a && (lp(e, v) || OT(e, v, _)) || AT(e, _) ? l = !0 : (o && NT(e, _) || PT(e, _) || TT(e, _) ? l = !0 : IT(e) ? (l = !0, (e.tag !== null || e.anchor !== null) && oe(e, "alias node should not have any properties")) : bT(e, _, ka === r) && (l = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && (e.anchorMap[e.anchor] = e.result)) : c === 0 && (l = a && lp(e, v))), e.tag === null)
    e.anchor !== null && (e.anchorMap[e.anchor] = e.result);
  else if (e.tag === "?") {
    for (e.result !== null && e.kind !== "scalar" && oe(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"'), f = 0, h = e.implicitTypes.length; f < h; f += 1)
      if (y = e.implicitTypes[f], y.resolve(e.result)) {
        e.result = y.construct(e.result), e.tag = y.tag, e.anchor !== null && (e.anchorMap[e.anchor] = e.result);
        break;
      }
  } else if (e.tag !== "!") {
    if (fn.call(e.typeMap[e.kind || "fallback"], e.tag))
      y = e.typeMap[e.kind || "fallback"][e.tag];
    else
      for (y = null, p = e.typeMap.multi[e.kind || "fallback"], f = 0, h = p.length; f < h; f += 1)
        if (e.tag.slice(0, p[f].tag.length) === p[f].tag) {
          y = p[f];
          break;
        }
    y || oe(e, "unknown tag !<" + e.tag + ">"), e.result !== null && y.kind !== e.kind && oe(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + y.kind + '", not "' + e.kind + '"'), y.resolve(e.result, e.tag) ? (e.result = y.construct(e.result, e.tag), e.anchor !== null && (e.anchorMap[e.anchor] = e.result)) : oe(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
  }
  return e.listener !== null && e.listener("close", e), e.tag !== null || e.anchor !== null || l;
}
function kT(e) {
  var t = e.position, r, n, i, s = !1, o;
  for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (o = e.input.charCodeAt(e.position)) !== 0 && (Ve(e, !0, -1), o = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || o !== 37)); ) {
    for (s = !0, o = e.input.charCodeAt(++e.position), r = e.position; o !== 0 && !kt(o); )
      o = e.input.charCodeAt(++e.position);
    for (n = e.input.slice(r, e.position), i = [], n.length < 1 && oe(e, "directive name must not be less than one character in length"); o !== 0; ) {
      for (; Hn(o); )
        o = e.input.charCodeAt(++e.position);
      if (o === 35) {
        do
          o = e.input.charCodeAt(++e.position);
        while (o !== 0 && !dr(o));
        break;
      }
      if (dr(o)) break;
      for (r = e.position; o !== 0 && !kt(o); )
        o = e.input.charCodeAt(++e.position);
      i.push(e.input.slice(r, e.position));
    }
    o !== 0 && Mu(e), fn.call(ap, n) ? ap[n](e, n, i) : Fa(e, 'unknown document directive "' + n + '"');
  }
  if (Ve(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, Ve(e, !0, -1)) : s && oe(e, "directives end mark is expected"), ki(e, e.lineIndent - 1, Da, !1, !0), Ve(e, !0, -1), e.checkLineBreaks && gT.test(e.input.slice(t, e.position)) && Fa(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && sc(e)) {
    e.input.charCodeAt(e.position) === 46 && (e.position += 3, Ve(e, !0, -1));
    return;
  }
  if (e.position < e.length - 1)
    oe(e, "end of the stream or a document separator is expected");
  else
    return;
}
function C0(e, t) {
  e = String(e), t = t || {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += `
`), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
  var r = new ST(e, t), n = e.indexOf("\0");
  for (n !== -1 && (r.position = n, oe(r, "null byte is not allowed in input")), r.input += "\0"; r.input.charCodeAt(r.position) === 32; )
    r.lineIndent += 1, r.position += 1;
  for (; r.position < r.length - 1; )
    kT(r);
  return r.documents;
}
function DT(e, t, r) {
  t !== null && typeof t == "object" && typeof r > "u" && (r = t, t = null);
  var n = C0(e, r);
  if (typeof t != "function")
    return n;
  for (var i = 0, s = n.length; i < s; i += 1)
    t(n[i]);
}
function FT(e, t) {
  var r = C0(e, t);
  if (r.length !== 0) {
    if (r.length === 1)
      return r[0];
    throw new E0("expected a single document in the stream, but found more");
  }
}
Fu.loadAll = DT;
Fu.load = FT;
var I0 = {}, oc = nr, lo = co, jT = Lu, k0 = Object.prototype.toString, D0 = Object.prototype.hasOwnProperty, xu = 65279, LT = 9, Us = 10, MT = 13, UT = 32, xT = 33, qT = 34, Wl = 35, BT = 37, VT = 38, HT = 39, GT = 42, F0 = 44, zT = 45, ja = 58, KT = 61, WT = 62, YT = 63, JT = 64, j0 = 91, L0 = 93, XT = 96, M0 = 123, QT = 124, U0 = 125, pt = {};
pt[0] = "\\0";
pt[7] = "\\a";
pt[8] = "\\b";
pt[9] = "\\t";
pt[10] = "\\n";
pt[11] = "\\v";
pt[12] = "\\f";
pt[13] = "\\r";
pt[27] = "\\e";
pt[34] = '\\"';
pt[92] = "\\\\";
pt[133] = "\\N";
pt[160] = "\\_";
pt[8232] = "\\L";
pt[8233] = "\\P";
var ZT = [
  "y",
  "Y",
  "yes",
  "Yes",
  "YES",
  "on",
  "On",
  "ON",
  "n",
  "N",
  "no",
  "No",
  "NO",
  "off",
  "Off",
  "OFF"
], e1 = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
function t1(e, t) {
  var r, n, i, s, o, a, c;
  if (t === null) return {};
  for (r = {}, n = Object.keys(t), i = 0, s = n.length; i < s; i += 1)
    o = n[i], a = String(t[o]), o.slice(0, 2) === "!!" && (o = "tag:yaml.org,2002:" + o.slice(2)), c = e.compiledTypeMap.fallback[o], c && D0.call(c.styleAliases, a) && (a = c.styleAliases[a]), r[o] = a;
  return r;
}
function r1(e) {
  var t, r, n;
  if (t = e.toString(16).toUpperCase(), e <= 255)
    r = "x", n = 2;
  else if (e <= 65535)
    r = "u", n = 4;
  else if (e <= 4294967295)
    r = "U", n = 8;
  else
    throw new lo("code point within a string may not be greater than 0xFFFFFFFF");
  return "\\" + r + oc.repeat("0", n - t.length) + t;
}
var n1 = 1, xs = 2;
function i1(e) {
  this.schema = e.schema || jT, this.indent = Math.max(1, e.indent || 2), this.noArrayIndent = e.noArrayIndent || !1, this.skipInvalid = e.skipInvalid || !1, this.flowLevel = oc.isNothing(e.flowLevel) ? -1 : e.flowLevel, this.styleMap = t1(this.schema, e.styles || null), this.sortKeys = e.sortKeys || !1, this.lineWidth = e.lineWidth || 80, this.noRefs = e.noRefs || !1, this.noCompatMode = e.noCompatMode || !1, this.condenseFlow = e.condenseFlow || !1, this.quotingType = e.quotingType === '"' ? xs : n1, this.forceQuotes = e.forceQuotes || !1, this.replacer = typeof e.replacer == "function" ? e.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
}
function up(e, t) {
  for (var r = oc.repeat(" ", t), n = 0, i = -1, s = "", o, a = e.length; n < a; )
    i = e.indexOf(`
`, n), i === -1 ? (o = e.slice(n), n = a) : (o = e.slice(n, i + 1), n = i + 1), o.length && o !== `
` && (s += r), s += o;
  return s;
}
function Yl(e, t) {
  return `
` + oc.repeat(" ", e.indent * t);
}
function s1(e, t) {
  var r, n, i;
  for (r = 0, n = e.implicitTypes.length; r < n; r += 1)
    if (i = e.implicitTypes[r], i.resolve(t))
      return !0;
  return !1;
}
function La(e) {
  return e === UT || e === LT;
}
function qs(e) {
  return 32 <= e && e <= 126 || 161 <= e && e <= 55295 && e !== 8232 && e !== 8233 || 57344 <= e && e <= 65533 && e !== xu || 65536 <= e && e <= 1114111;
}
function fp(e) {
  return qs(e) && e !== xu && e !== MT && e !== Us;
}
function dp(e, t, r) {
  var n = fp(e), i = n && !La(e);
  return (
    // ns-plain-safe
    (r ? (
      // c = flow-in
      n
    ) : n && e !== F0 && e !== j0 && e !== L0 && e !== M0 && e !== U0) && e !== Wl && !(t === ja && !i) || fp(t) && !La(t) && e === Wl || t === ja && i
  );
}
function o1(e) {
  return qs(e) && e !== xu && !La(e) && e !== zT && e !== YT && e !== ja && e !== F0 && e !== j0 && e !== L0 && e !== M0 && e !== U0 && e !== Wl && e !== VT && e !== GT && e !== xT && e !== QT && e !== KT && e !== WT && e !== HT && e !== qT && e !== BT && e !== JT && e !== XT;
}
function a1(e) {
  return !La(e) && e !== ja;
}
function hs(e, t) {
  var r = e.charCodeAt(t), n;
  return r >= 55296 && r <= 56319 && t + 1 < e.length && (n = e.charCodeAt(t + 1), n >= 56320 && n <= 57343) ? (r - 55296) * 1024 + n - 56320 + 65536 : r;
}
function x0(e) {
  var t = /^\n* /;
  return t.test(e);
}
var q0 = 1, Jl = 2, B0 = 3, V0 = 4, di = 5;
function c1(e, t, r, n, i, s, o, a) {
  var c, u = 0, l = null, f = !1, h = !1, p = n !== -1, y = -1, _ = o1(hs(e, 0)) && a1(hs(e, e.length - 1));
  if (t || o)
    for (c = 0; c < e.length; u >= 65536 ? c += 2 : c++) {
      if (u = hs(e, c), !qs(u))
        return di;
      _ = _ && dp(u, l, a), l = u;
    }
  else {
    for (c = 0; c < e.length; u >= 65536 ? c += 2 : c++) {
      if (u = hs(e, c), u === Us)
        f = !0, p && (h = h || // Foldable line = too long, and not more-indented.
        c - y - 1 > n && e[y + 1] !== " ", y = c);
      else if (!qs(u))
        return di;
      _ = _ && dp(u, l, a), l = u;
    }
    h = h || p && c - y - 1 > n && e[y + 1] !== " ";
  }
  return !f && !h ? _ && !o && !i(e) ? q0 : s === xs ? di : Jl : r > 9 && x0(e) ? di : o ? s === xs ? di : Jl : h ? V0 : B0;
}
function l1(e, t, r, n, i) {
  e.dump = function() {
    if (t.length === 0)
      return e.quotingType === xs ? '""' : "''";
    if (!e.noCompatMode && (ZT.indexOf(t) !== -1 || e1.test(t)))
      return e.quotingType === xs ? '"' + t + '"' : "'" + t + "'";
    var s = e.indent * Math.max(1, r), o = e.lineWidth === -1 ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - s), a = n || e.flowLevel > -1 && r >= e.flowLevel;
    function c(u) {
      return s1(e, u);
    }
    switch (c1(
      t,
      a,
      e.indent,
      o,
      c,
      e.quotingType,
      e.forceQuotes && !n,
      i
    )) {
      case q0:
        return t;
      case Jl:
        return "'" + t.replace(/'/g, "''") + "'";
      case B0:
        return "|" + hp(t, e.indent) + pp(up(t, s));
      case V0:
        return ">" + hp(t, e.indent) + pp(up(u1(t, o), s));
      case di:
        return '"' + f1(t) + '"';
      default:
        throw new lo("impossible error: invalid scalar style");
    }
  }();
}
function hp(e, t) {
  var r = x0(e) ? String(t) : "", n = e[e.length - 1] === `
`, i = n && (e[e.length - 2] === `
` || e === `
`), s = i ? "+" : n ? "" : "-";
  return r + s + `
`;
}
function pp(e) {
  return e[e.length - 1] === `
` ? e.slice(0, -1) : e;
}
function u1(e, t) {
  for (var r = /(\n+)([^\n]*)/g, n = function() {
    var u = e.indexOf(`
`);
    return u = u !== -1 ? u : e.length, r.lastIndex = u, mp(e.slice(0, u), t);
  }(), i = e[0] === `
` || e[0] === " ", s, o; o = r.exec(e); ) {
    var a = o[1], c = o[2];
    s = c[0] === " ", n += a + (!i && !s && c !== "" ? `
` : "") + mp(c, t), i = s;
  }
  return n;
}
function mp(e, t) {
  if (e === "" || e[0] === " ") return e;
  for (var r = / [^ ]/g, n, i = 0, s, o = 0, a = 0, c = ""; n = r.exec(e); )
    a = n.index, a - i > t && (s = o > i ? o : a, c += `
` + e.slice(i, s), i = s + 1), o = a;
  return c += `
`, e.length - i > t && o > i ? c += e.slice(i, o) + `
` + e.slice(o + 1) : c += e.slice(i), c.slice(1);
}
function f1(e) {
  for (var t = "", r = 0, n, i = 0; i < e.length; r >= 65536 ? i += 2 : i++)
    r = hs(e, i), n = pt[r], !n && qs(r) ? (t += e[i], r >= 65536 && (t += e[i + 1])) : t += n || r1(r);
  return t;
}
function d1(e, t, r) {
  var n = "", i = e.tag, s, o, a;
  for (s = 0, o = r.length; s < o; s += 1)
    a = r[s], e.replacer && (a = e.replacer.call(r, String(s), a)), (Ir(e, t, a, !1, !1) || typeof a > "u" && Ir(e, t, null, !1, !1)) && (n !== "" && (n += "," + (e.condenseFlow ? "" : " ")), n += e.dump);
  e.tag = i, e.dump = "[" + n + "]";
}
function yp(e, t, r, n) {
  var i = "", s = e.tag, o, a, c;
  for (o = 0, a = r.length; o < a; o += 1)
    c = r[o], e.replacer && (c = e.replacer.call(r, String(o), c)), (Ir(e, t + 1, c, !0, !0, !1, !0) || typeof c > "u" && Ir(e, t + 1, null, !0, !0, !1, !0)) && ((!n || i !== "") && (i += Yl(e, t)), e.dump && Us === e.dump.charCodeAt(0) ? i += "-" : i += "- ", i += e.dump);
  e.tag = s, e.dump = i || "[]";
}
function h1(e, t, r) {
  var n = "", i = e.tag, s = Object.keys(r), o, a, c, u, l;
  for (o = 0, a = s.length; o < a; o += 1)
    l = "", n !== "" && (l += ", "), e.condenseFlow && (l += '"'), c = s[o], u = r[c], e.replacer && (u = e.replacer.call(r, c, u)), Ir(e, t, c, !1, !1) && (e.dump.length > 1024 && (l += "? "), l += e.dump + (e.condenseFlow ? '"' : "") + ":" + (e.condenseFlow ? "" : " "), Ir(e, t, u, !1, !1) && (l += e.dump, n += l));
  e.tag = i, e.dump = "{" + n + "}";
}
function p1(e, t, r, n) {
  var i = "", s = e.tag, o = Object.keys(r), a, c, u, l, f, h;
  if (e.sortKeys === !0)
    o.sort();
  else if (typeof e.sortKeys == "function")
    o.sort(e.sortKeys);
  else if (e.sortKeys)
    throw new lo("sortKeys must be a boolean or a function");
  for (a = 0, c = o.length; a < c; a += 1)
    h = "", (!n || i !== "") && (h += Yl(e, t)), u = o[a], l = r[u], e.replacer && (l = e.replacer.call(r, u, l)), Ir(e, t + 1, u, !0, !0, !0) && (f = e.tag !== null && e.tag !== "?" || e.dump && e.dump.length > 1024, f && (e.dump && Us === e.dump.charCodeAt(0) ? h += "?" : h += "? "), h += e.dump, f && (h += Yl(e, t)), Ir(e, t + 1, l, !0, f) && (e.dump && Us === e.dump.charCodeAt(0) ? h += ":" : h += ": ", h += e.dump, i += h));
  e.tag = s, e.dump = i || "{}";
}
function gp(e, t, r) {
  var n, i, s, o, a, c;
  for (i = r ? e.explicitTypes : e.implicitTypes, s = 0, o = i.length; s < o; s += 1)
    if (a = i[s], (a.instanceOf || a.predicate) && (!a.instanceOf || typeof t == "object" && t instanceof a.instanceOf) && (!a.predicate || a.predicate(t))) {
      if (r ? a.multi && a.representName ? e.tag = a.representName(t) : e.tag = a.tag : e.tag = "?", a.represent) {
        if (c = e.styleMap[a.tag] || a.defaultStyle, k0.call(a.represent) === "[object Function]")
          n = a.represent(t, c);
        else if (D0.call(a.represent, c))
          n = a.represent[c](t, c);
        else
          throw new lo("!<" + a.tag + '> tag resolver accepts not "' + c + '" style');
        e.dump = n;
      }
      return !0;
    }
  return !1;
}
function Ir(e, t, r, n, i, s, o) {
  e.tag = null, e.dump = r, gp(e, r, !1) || gp(e, r, !0);
  var a = k0.call(e.dump), c = n, u;
  n && (n = e.flowLevel < 0 || e.flowLevel > t);
  var l = a === "[object Object]" || a === "[object Array]", f, h;
  if (l && (f = e.duplicates.indexOf(r), h = f !== -1), (e.tag !== null && e.tag !== "?" || h || e.indent !== 2 && t > 0) && (i = !1), h && e.usedDuplicates[f])
    e.dump = "*ref_" + f;
  else {
    if (l && h && !e.usedDuplicates[f] && (e.usedDuplicates[f] = !0), a === "[object Object]")
      n && Object.keys(e.dump).length !== 0 ? (p1(e, t, e.dump, i), h && (e.dump = "&ref_" + f + e.dump)) : (h1(e, t, e.dump), h && (e.dump = "&ref_" + f + " " + e.dump));
    else if (a === "[object Array]")
      n && e.dump.length !== 0 ? (e.noArrayIndent && !o && t > 0 ? yp(e, t - 1, e.dump, i) : yp(e, t, e.dump, i), h && (e.dump = "&ref_" + f + e.dump)) : (d1(e, t, e.dump), h && (e.dump = "&ref_" + f + " " + e.dump));
    else if (a === "[object String]")
      e.tag !== "?" && l1(e, e.dump, t, s, c);
    else {
      if (a === "[object Undefined]")
        return !1;
      if (e.skipInvalid) return !1;
      throw new lo("unacceptable kind of an object to dump " + a);
    }
    e.tag !== null && e.tag !== "?" && (u = encodeURI(
      e.tag[0] === "!" ? e.tag.slice(1) : e.tag
    ).replace(/!/g, "%21"), e.tag[0] === "!" ? u = "!" + u : u.slice(0, 18) === "tag:yaml.org,2002:" ? u = "!!" + u.slice(18) : u = "!<" + u + ">", e.dump = u + " " + e.dump);
  }
  return !0;
}
function m1(e, t) {
  var r = [], n = [], i, s;
  for (Xl(e, r, n), i = 0, s = n.length; i < s; i += 1)
    t.duplicates.push(r[n[i]]);
  t.usedDuplicates = new Array(s);
}
function Xl(e, t, r) {
  var n, i, s;
  if (e !== null && typeof e == "object")
    if (i = t.indexOf(e), i !== -1)
      r.indexOf(i) === -1 && r.push(i);
    else if (t.push(e), Array.isArray(e))
      for (i = 0, s = e.length; i < s; i += 1)
        Xl(e[i], t, r);
    else
      for (n = Object.keys(e), i = 0, s = n.length; i < s; i += 1)
        Xl(e[n[i]], t, r);
}
function y1(e, t) {
  t = t || {};
  var r = new i1(t);
  r.noRefs || m1(e, r);
  var n = e;
  return r.replacer && (n = r.replacer.call({ "": n }, "", n)), Ir(r, 0, n, !0, !0) ? r.dump + `
` : "";
}
I0.dump = y1;
var H0 = Fu, g1 = I0;
function qu(e, t) {
  return function() {
    throw new Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
  };
}
st.Type = Pt;
st.Schema = r0;
st.FAILSAFE_SCHEMA = o0;
st.JSON_SCHEMA = d0;
st.CORE_SCHEMA = h0;
st.DEFAULT_SCHEMA = Lu;
st.load = H0.load;
st.loadAll = H0.loadAll;
st.dump = g1.dump;
st.YAMLException = co;
st.types = {
  binary: v0,
  float: f0,
  map: s0,
  null: a0,
  pairs: $0,
  set: w0,
  timestamp: y0,
  bool: c0,
  int: l0,
  merge: g0,
  omap: _0,
  seq: i0,
  str: n0
};
st.safeLoad = qu("safeLoad", "load");
st.safeLoadAll = qu("safeLoadAll", "loadAll");
st.safeDump = qu("safeDump", "dump");
var ac = {};
Object.defineProperty(ac, "__esModule", { value: !0 });
ac.Lazy = void 0;
class v1 {
  constructor(t) {
    this._value = null, this.creator = t;
  }
  get hasValue() {
    return this.creator == null;
  }
  get value() {
    if (this.creator == null)
      return this._value;
    const t = this.creator();
    return this.value = t, t;
  }
  set value(t) {
    this._value = t, this.creator = null;
  }
}
ac.Lazy = v1;
var Ql = { exports: {} };
const _1 = "2.0.0", G0 = 256, $1 = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
9007199254740991, w1 = 16, E1 = G0 - 6, S1 = [
  "major",
  "premajor",
  "minor",
  "preminor",
  "patch",
  "prepatch",
  "prerelease"
];
var cc = {
  MAX_LENGTH: G0,
  MAX_SAFE_COMPONENT_LENGTH: w1,
  MAX_SAFE_BUILD_LENGTH: E1,
  MAX_SAFE_INTEGER: $1,
  RELEASE_TYPES: S1,
  SEMVER_SPEC_VERSION: _1,
  FLAG_INCLUDE_PRERELEASE: 1,
  FLAG_LOOSE: 2
};
const b1 = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...e) => console.error("SEMVER", ...e) : () => {
};
var lc = b1;
(function(e, t) {
  const {
    MAX_SAFE_COMPONENT_LENGTH: r,
    MAX_SAFE_BUILD_LENGTH: n,
    MAX_LENGTH: i
  } = cc, s = lc;
  t = e.exports = {};
  const o = t.re = [], a = t.safeRe = [], c = t.src = [], u = t.safeSrc = [], l = t.t = {};
  let f = 0;
  const h = "[a-zA-Z0-9-]", p = [
    ["\\s", 1],
    ["\\d", i],
    [h, n]
  ], y = (v) => {
    for (const [m, w] of p)
      v = v.split(`${m}*`).join(`${m}{0,${w}}`).split(`${m}+`).join(`${m}{1,${w}}`);
    return v;
  }, _ = (v, m, w) => {
    const P = y(m), C = f++;
    s(v, C, m), l[v] = C, c[C] = m, u[C] = P, o[C] = new RegExp(m, w ? "g" : void 0), a[C] = new RegExp(P, w ? "g" : void 0);
  };
  _("NUMERICIDENTIFIER", "0|[1-9]\\d*"), _("NUMERICIDENTIFIERLOOSE", "\\d+"), _("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${h}*`), _("MAINVERSION", `(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})`), _("MAINVERSIONLOOSE", `(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})`), _("PRERELEASEIDENTIFIER", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIER]})`), _("PRERELEASEIDENTIFIERLOOSE", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIERLOOSE]})`), _("PRERELEASE", `(?:-(${c[l.PRERELEASEIDENTIFIER]}(?:\\.${c[l.PRERELEASEIDENTIFIER]})*))`), _("PRERELEASELOOSE", `(?:-?(${c[l.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[l.PRERELEASEIDENTIFIERLOOSE]})*))`), _("BUILDIDENTIFIER", `${h}+`), _("BUILD", `(?:\\+(${c[l.BUILDIDENTIFIER]}(?:\\.${c[l.BUILDIDENTIFIER]})*))`), _("FULLPLAIN", `v?${c[l.MAINVERSION]}${c[l.PRERELEASE]}?${c[l.BUILD]}?`), _("FULL", `^${c[l.FULLPLAIN]}$`), _("LOOSEPLAIN", `[v=\\s]*${c[l.MAINVERSIONLOOSE]}${c[l.PRERELEASELOOSE]}?${c[l.BUILD]}?`), _("LOOSE", `^${c[l.LOOSEPLAIN]}$`), _("GTLT", "((?:<|>)?=?)"), _("XRANGEIDENTIFIERLOOSE", `${c[l.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`), _("XRANGEIDENTIFIER", `${c[l.NUMERICIDENTIFIER]}|x|X|\\*`), _("XRANGEPLAIN", `[v=\\s]*(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:${c[l.PRERELEASE]})?${c[l.BUILD]}?)?)?`), _("XRANGEPLAINLOOSE", `[v=\\s]*(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:${c[l.PRERELEASELOOSE]})?${c[l.BUILD]}?)?)?`), _("XRANGE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAIN]}$`), _("XRANGELOOSE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAINLOOSE]}$`), _("COERCEPLAIN", `(^|[^\\d])(\\d{1,${r}})(?:\\.(\\d{1,${r}}))?(?:\\.(\\d{1,${r}}))?`), _("COERCE", `${c[l.COERCEPLAIN]}(?:$|[^\\d])`), _("COERCEFULL", c[l.COERCEPLAIN] + `(?:${c[l.PRERELEASE]})?(?:${c[l.BUILD]})?(?:$|[^\\d])`), _("COERCERTL", c[l.COERCE], !0), _("COERCERTLFULL", c[l.COERCEFULL], !0), _("LONETILDE", "(?:~>?)"), _("TILDETRIM", `(\\s*)${c[l.LONETILDE]}\\s+`, !0), t.tildeTrimReplace = "$1~", _("TILDE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAIN]}$`), _("TILDELOOSE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAINLOOSE]}$`), _("LONECARET", "(?:\\^)"), _("CARETTRIM", `(\\s*)${c[l.LONECARET]}\\s+`, !0), t.caretTrimReplace = "$1^", _("CARET", `^${c[l.LONECARET]}${c[l.XRANGEPLAIN]}$`), _("CARETLOOSE", `^${c[l.LONECARET]}${c[l.XRANGEPLAINLOOSE]}$`), _("COMPARATORLOOSE", `^${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]})$|^$`), _("COMPARATOR", `^${c[l.GTLT]}\\s*(${c[l.FULLPLAIN]})$|^$`), _("COMPARATORTRIM", `(\\s*)${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]}|${c[l.XRANGEPLAIN]})`, !0), t.comparatorTrimReplace = "$1$2$3", _("HYPHENRANGE", `^\\s*(${c[l.XRANGEPLAIN]})\\s+-\\s+(${c[l.XRANGEPLAIN]})\\s*$`), _("HYPHENRANGELOOSE", `^\\s*(${c[l.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[l.XRANGEPLAINLOOSE]})\\s*$`), _("STAR", "(<|>)?=?\\s*\\*"), _("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$"), _("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
})(Ql, Ql.exports);
var uo = Ql.exports;
const P1 = Object.freeze({ loose: !0 }), T1 = Object.freeze({}), A1 = (e) => e ? typeof e != "object" ? P1 : e : T1;
var Bu = A1;
const vp = /^[0-9]+$/, z0 = (e, t) => {
  if (typeof e == "number" && typeof t == "number")
    return e === t ? 0 : e < t ? -1 : 1;
  const r = vp.test(e), n = vp.test(t);
  return r && n && (e = +e, t = +t), e === t ? 0 : r && !n ? -1 : n && !r ? 1 : e < t ? -1 : 1;
}, N1 = (e, t) => z0(t, e);
var K0 = {
  compareIdentifiers: z0,
  rcompareIdentifiers: N1
};
const Fo = lc, { MAX_LENGTH: _p, MAX_SAFE_INTEGER: jo } = cc, { safeRe: Lo, t: Mo } = uo, O1 = Bu, { compareIdentifiers: il } = K0;
let R1 = class ar {
  constructor(t, r) {
    if (r = O1(r), t instanceof ar) {
      if (t.loose === !!r.loose && t.includePrerelease === !!r.includePrerelease)
        return t;
      t = t.version;
    } else if (typeof t != "string")
      throw new TypeError(`Invalid version. Must be a string. Got type "${typeof t}".`);
    if (t.length > _p)
      throw new TypeError(
        `version is longer than ${_p} characters`
      );
    Fo("SemVer", t, r), this.options = r, this.loose = !!r.loose, this.includePrerelease = !!r.includePrerelease;
    const n = t.trim().match(r.loose ? Lo[Mo.LOOSE] : Lo[Mo.FULL]);
    if (!n)
      throw new TypeError(`Invalid Version: ${t}`);
    if (this.raw = t, this.major = +n[1], this.minor = +n[2], this.patch = +n[3], this.major > jo || this.major < 0)
      throw new TypeError("Invalid major version");
    if (this.minor > jo || this.minor < 0)
      throw new TypeError("Invalid minor version");
    if (this.patch > jo || this.patch < 0)
      throw new TypeError("Invalid patch version");
    n[4] ? this.prerelease = n[4].split(".").map((i) => {
      if (/^[0-9]+$/.test(i)) {
        const s = +i;
        if (s >= 0 && s < jo)
          return s;
      }
      return i;
    }) : this.prerelease = [], this.build = n[5] ? n[5].split(".") : [], this.format();
  }
  format() {
    return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
  }
  toString() {
    return this.version;
  }
  compare(t) {
    if (Fo("SemVer.compare", this.version, this.options, t), !(t instanceof ar)) {
      if (typeof t == "string" && t === this.version)
        return 0;
      t = new ar(t, this.options);
    }
    return t.version === this.version ? 0 : this.compareMain(t) || this.comparePre(t);
  }
  compareMain(t) {
    return t instanceof ar || (t = new ar(t, this.options)), this.major < t.major ? -1 : this.major > t.major ? 1 : this.minor < t.minor ? -1 : this.minor > t.minor ? 1 : this.patch < t.patch ? -1 : this.patch > t.patch ? 1 : 0;
  }
  comparePre(t) {
    if (t instanceof ar || (t = new ar(t, this.options)), this.prerelease.length && !t.prerelease.length)
      return -1;
    if (!this.prerelease.length && t.prerelease.length)
      return 1;
    if (!this.prerelease.length && !t.prerelease.length)
      return 0;
    let r = 0;
    do {
      const n = this.prerelease[r], i = t.prerelease[r];
      if (Fo("prerelease compare", r, n, i), n === void 0 && i === void 0)
        return 0;
      if (i === void 0)
        return 1;
      if (n === void 0)
        return -1;
      if (n === i)
        continue;
      return il(n, i);
    } while (++r);
  }
  compareBuild(t) {
    t instanceof ar || (t = new ar(t, this.options));
    let r = 0;
    do {
      const n = this.build[r], i = t.build[r];
      if (Fo("build compare", r, n, i), n === void 0 && i === void 0)
        return 0;
      if (i === void 0)
        return 1;
      if (n === void 0)
        return -1;
      if (n === i)
        continue;
      return il(n, i);
    } while (++r);
  }
  // preminor will bump the version up to the next minor release, and immediately
  // down to pre-release. premajor and prepatch work the same way.
  inc(t, r, n) {
    if (t.startsWith("pre")) {
      if (!r && n === !1)
        throw new Error("invalid increment argument: identifier is empty");
      if (r) {
        const i = `-${r}`.match(this.options.loose ? Lo[Mo.PRERELEASELOOSE] : Lo[Mo.PRERELEASE]);
        if (!i || i[1] !== r)
          throw new Error(`invalid identifier: ${r}`);
      }
    }
    switch (t) {
      case "premajor":
        this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", r, n);
        break;
      case "preminor":
        this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", r, n);
        break;
      case "prepatch":
        this.prerelease.length = 0, this.inc("patch", r, n), this.inc("pre", r, n);
        break;
      case "prerelease":
        this.prerelease.length === 0 && this.inc("patch", r, n), this.inc("pre", r, n);
        break;
      case "release":
        if (this.prerelease.length === 0)
          throw new Error(`version ${this.raw} is not a prerelease`);
        this.prerelease.length = 0;
        break;
      case "major":
        (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
        break;
      case "minor":
        (this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
        break;
      case "patch":
        this.prerelease.length === 0 && this.patch++, this.prerelease = [];
        break;
      case "pre": {
        const i = Number(n) ? 1 : 0;
        if (this.prerelease.length === 0)
          this.prerelease = [i];
        else {
          let s = this.prerelease.length;
          for (; --s >= 0; )
            typeof this.prerelease[s] == "number" && (this.prerelease[s]++, s = -2);
          if (s === -1) {
            if (r === this.prerelease.join(".") && n === !1)
              throw new Error("invalid increment argument: identifier already exists");
            this.prerelease.push(i);
          }
        }
        if (r) {
          let s = [r, i];
          n === !1 && (s = [r]), il(this.prerelease[0], r) === 0 ? isNaN(this.prerelease[1]) && (this.prerelease = s) : this.prerelease = s;
        }
        break;
      }
      default:
        throw new Error(`invalid increment argument: ${t}`);
    }
    return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
  }
};
var Tt = R1;
const $p = Tt, C1 = (e, t, r = !1) => {
  if (e instanceof $p)
    return e;
  try {
    return new $p(e, t);
  } catch (n) {
    if (!r)
      return null;
    throw n;
  }
};
var qi = C1;
const I1 = qi, k1 = (e, t) => {
  const r = I1(e, t);
  return r ? r.version : null;
};
var D1 = k1;
const F1 = qi, j1 = (e, t) => {
  const r = F1(e.trim().replace(/^[=v]+/, ""), t);
  return r ? r.version : null;
};
var L1 = j1;
const wp = Tt, M1 = (e, t, r, n, i) => {
  typeof r == "string" && (i = n, n = r, r = void 0);
  try {
    return new wp(
      e instanceof wp ? e.version : e,
      r
    ).inc(t, n, i).version;
  } catch {
    return null;
  }
};
var U1 = M1;
const Ep = qi, x1 = (e, t) => {
  const r = Ep(e, null, !0), n = Ep(t, null, !0), i = r.compare(n);
  if (i === 0)
    return null;
  const s = i > 0, o = s ? r : n, a = s ? n : r, c = !!o.prerelease.length;
  if (!!a.prerelease.length && !c) {
    if (!a.patch && !a.minor)
      return "major";
    if (a.compareMain(o) === 0)
      return a.minor && !a.patch ? "minor" : "patch";
  }
  const l = c ? "pre" : "";
  return r.major !== n.major ? l + "major" : r.minor !== n.minor ? l + "minor" : r.patch !== n.patch ? l + "patch" : "prerelease";
};
var q1 = x1;
const B1 = Tt, V1 = (e, t) => new B1(e, t).major;
var H1 = V1;
const G1 = Tt, z1 = (e, t) => new G1(e, t).minor;
var K1 = z1;
const W1 = Tt, Y1 = (e, t) => new W1(e, t).patch;
var J1 = Y1;
const X1 = qi, Q1 = (e, t) => {
  const r = X1(e, t);
  return r && r.prerelease.length ? r.prerelease : null;
};
var Z1 = Q1;
const Sp = Tt, eA = (e, t, r) => new Sp(e, r).compare(new Sp(t, r));
var ir = eA;
const tA = ir, rA = (e, t, r) => tA(t, e, r);
var nA = rA;
const iA = ir, sA = (e, t) => iA(e, t, !0);
var oA = sA;
const bp = Tt, aA = (e, t, r) => {
  const n = new bp(e, r), i = new bp(t, r);
  return n.compare(i) || n.compareBuild(i);
};
var Vu = aA;
const cA = Vu, lA = (e, t) => e.sort((r, n) => cA(r, n, t));
var uA = lA;
const fA = Vu, dA = (e, t) => e.sort((r, n) => fA(n, r, t));
var hA = dA;
const pA = ir, mA = (e, t, r) => pA(e, t, r) > 0;
var uc = mA;
const yA = ir, gA = (e, t, r) => yA(e, t, r) < 0;
var Hu = gA;
const vA = ir, _A = (e, t, r) => vA(e, t, r) === 0;
var W0 = _A;
const $A = ir, wA = (e, t, r) => $A(e, t, r) !== 0;
var Y0 = wA;
const EA = ir, SA = (e, t, r) => EA(e, t, r) >= 0;
var Gu = SA;
const bA = ir, PA = (e, t, r) => bA(e, t, r) <= 0;
var zu = PA;
const TA = W0, AA = Y0, NA = uc, OA = Gu, RA = Hu, CA = zu, IA = (e, t, r, n) => {
  switch (t) {
    case "===":
      return typeof e == "object" && (e = e.version), typeof r == "object" && (r = r.version), e === r;
    case "!==":
      return typeof e == "object" && (e = e.version), typeof r == "object" && (r = r.version), e !== r;
    case "":
    case "=":
    case "==":
      return TA(e, r, n);
    case "!=":
      return AA(e, r, n);
    case ">":
      return NA(e, r, n);
    case ">=":
      return OA(e, r, n);
    case "<":
      return RA(e, r, n);
    case "<=":
      return CA(e, r, n);
    default:
      throw new TypeError(`Invalid operator: ${t}`);
  }
};
var J0 = IA;
const kA = Tt, DA = qi, { safeRe: Uo, t: xo } = uo, FA = (e, t) => {
  if (e instanceof kA)
    return e;
  if (typeof e == "number" && (e = String(e)), typeof e != "string")
    return null;
  t = t || {};
  let r = null;
  if (!t.rtl)
    r = e.match(t.includePrerelease ? Uo[xo.COERCEFULL] : Uo[xo.COERCE]);
  else {
    const c = t.includePrerelease ? Uo[xo.COERCERTLFULL] : Uo[xo.COERCERTL];
    let u;
    for (; (u = c.exec(e)) && (!r || r.index + r[0].length !== e.length); )
      (!r || u.index + u[0].length !== r.index + r[0].length) && (r = u), c.lastIndex = u.index + u[1].length + u[2].length;
    c.lastIndex = -1;
  }
  if (r === null)
    return null;
  const n = r[2], i = r[3] || "0", s = r[4] || "0", o = t.includePrerelease && r[5] ? `-${r[5]}` : "", a = t.includePrerelease && r[6] ? `+${r[6]}` : "";
  return DA(`${n}.${i}.${s}${o}${a}`, t);
};
var jA = FA;
class LA {
  constructor() {
    this.max = 1e3, this.map = /* @__PURE__ */ new Map();
  }
  get(t) {
    const r = this.map.get(t);
    if (r !== void 0)
      return this.map.delete(t), this.map.set(t, r), r;
  }
  delete(t) {
    return this.map.delete(t);
  }
  set(t, r) {
    if (!this.delete(t) && r !== void 0) {
      if (this.map.size >= this.max) {
        const i = this.map.keys().next().value;
        this.delete(i);
      }
      this.map.set(t, r);
    }
    return this;
  }
}
var MA = LA, sl, Pp;
function sr() {
  if (Pp) return sl;
  Pp = 1;
  const e = /\s+/g;
  class t {
    constructor(U, K) {
      if (K = i(K), U instanceof t)
        return U.loose === !!K.loose && U.includePrerelease === !!K.includePrerelease ? U : new t(U.raw, K);
      if (U instanceof s)
        return this.raw = U.value, this.set = [[U]], this.formatted = void 0, this;
      if (this.options = K, this.loose = !!K.loose, this.includePrerelease = !!K.includePrerelease, this.raw = U.trim().replace(e, " "), this.set = this.raw.split("||").map((q) => this.parseRange(q.trim())).filter((q) => q.length), !this.set.length)
        throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
      if (this.set.length > 1) {
        const q = this.set[0];
        if (this.set = this.set.filter((J) => !_(J[0])), this.set.length === 0)
          this.set = [q];
        else if (this.set.length > 1) {
          for (const J of this.set)
            if (J.length === 1 && v(J[0])) {
              this.set = [J];
              break;
            }
        }
      }
      this.formatted = void 0;
    }
    get range() {
      if (this.formatted === void 0) {
        this.formatted = "";
        for (let U = 0; U < this.set.length; U++) {
          U > 0 && (this.formatted += "||");
          const K = this.set[U];
          for (let q = 0; q < K.length; q++)
            q > 0 && (this.formatted += " "), this.formatted += K[q].toString().trim();
        }
      }
      return this.formatted;
    }
    format() {
      return this.range;
    }
    toString() {
      return this.range;
    }
    parseRange(U) {
      const q = ((this.options.includePrerelease && p) | (this.options.loose && y)) + ":" + U, J = n.get(q);
      if (J)
        return J;
      const z = this.options.loose, k = z ? c[u.HYPHENRANGELOOSE] : c[u.HYPHENRANGE];
      U = U.replace(k, G(this.options.includePrerelease)), o("hyphen replace", U), U = U.replace(c[u.COMPARATORTRIM], l), o("comparator trim", U), U = U.replace(c[u.TILDETRIM], f), o("tilde trim", U), U = U.replace(c[u.CARETTRIM], h), o("caret trim", U);
      let S = U.split(" ").map(($) => w($, this.options)).join(" ").split(/\s+/).map(($) => B($, this.options));
      z && (S = S.filter(($) => (o("loose invalid filter", $, this.options), !!$.match(c[u.COMPARATORLOOSE])))), o("range list", S);
      const N = /* @__PURE__ */ new Map(), b = S.map(($) => new s($, this.options));
      for (const $ of b) {
        if (_($))
          return [$];
        N.set($.value, $);
      }
      N.size > 1 && N.has("") && N.delete("");
      const d = [...N.values()];
      return n.set(q, d), d;
    }
    intersects(U, K) {
      if (!(U instanceof t))
        throw new TypeError("a Range is required");
      return this.set.some((q) => m(q, K) && U.set.some((J) => m(J, K) && q.every((z) => J.every((k) => z.intersects(k, K)))));
    }
    // if ANY of the sets match ALL of its comparators, then pass
    test(U) {
      if (!U)
        return !1;
      if (typeof U == "string")
        try {
          U = new a(U, this.options);
        } catch {
          return !1;
        }
      for (let K = 0; K < this.set.length; K++)
        if (Q(this.set[K], U, this.options))
          return !0;
      return !1;
    }
  }
  sl = t;
  const r = MA, n = new r(), i = Bu, s = fc(), o = lc, a = Tt, {
    safeRe: c,
    t: u,
    comparatorTrimReplace: l,
    tildeTrimReplace: f,
    caretTrimReplace: h
  } = uo, { FLAG_INCLUDE_PRERELEASE: p, FLAG_LOOSE: y } = cc, _ = (M) => M.value === "<0.0.0-0", v = (M) => M.value === "", m = (M, U) => {
    let K = !0;
    const q = M.slice();
    let J = q.pop();
    for (; K && q.length; )
      K = q.every((z) => J.intersects(z, U)), J = q.pop();
    return K;
  }, w = (M, U) => (M = M.replace(c[u.BUILD], ""), o("comp", M, U), M = W(M, U), o("caret", M), M = C(M, U), o("tildes", M), M = ue(M, U), o("xrange", M), M = ne(M, U), o("stars", M), M), P = (M) => !M || M.toLowerCase() === "x" || M === "*", C = (M, U) => M.trim().split(/\s+/).map((K) => L(K, U)).join(" "), L = (M, U) => {
    const K = U.loose ? c[u.TILDELOOSE] : c[u.TILDE];
    return M.replace(K, (q, J, z, k, S) => {
      o("tilde", M, q, J, z, k, S);
      let N;
      return P(J) ? N = "" : P(z) ? N = `>=${J}.0.0 <${+J + 1}.0.0-0` : P(k) ? N = `>=${J}.${z}.0 <${J}.${+z + 1}.0-0` : S ? (o("replaceTilde pr", S), N = `>=${J}.${z}.${k}-${S} <${J}.${+z + 1}.0-0`) : N = `>=${J}.${z}.${k} <${J}.${+z + 1}.0-0`, o("tilde return", N), N;
    });
  }, W = (M, U) => M.trim().split(/\s+/).map((K) => Y(K, U)).join(" "), Y = (M, U) => {
    o("caret", M, U);
    const K = U.loose ? c[u.CARETLOOSE] : c[u.CARET], q = U.includePrerelease ? "-0" : "";
    return M.replace(K, (J, z, k, S, N) => {
      o("caret", M, J, z, k, S, N);
      let b;
      return P(z) ? b = "" : P(k) ? b = `>=${z}.0.0${q} <${+z + 1}.0.0-0` : P(S) ? z === "0" ? b = `>=${z}.${k}.0${q} <${z}.${+k + 1}.0-0` : b = `>=${z}.${k}.0${q} <${+z + 1}.0.0-0` : N ? (o("replaceCaret pr", N), z === "0" ? k === "0" ? b = `>=${z}.${k}.${S}-${N} <${z}.${k}.${+S + 1}-0` : b = `>=${z}.${k}.${S}-${N} <${z}.${+k + 1}.0-0` : b = `>=${z}.${k}.${S}-${N} <${+z + 1}.0.0-0`) : (o("no pr"), z === "0" ? k === "0" ? b = `>=${z}.${k}.${S}${q} <${z}.${k}.${+S + 1}-0` : b = `>=${z}.${k}.${S}${q} <${z}.${+k + 1}.0-0` : b = `>=${z}.${k}.${S} <${+z + 1}.0.0-0`), o("caret return", b), b;
    });
  }, ue = (M, U) => (o("replaceXRanges", M, U), M.split(/\s+/).map((K) => R(K, U)).join(" ")), R = (M, U) => {
    M = M.trim();
    const K = U.loose ? c[u.XRANGELOOSE] : c[u.XRANGE];
    return M.replace(K, (q, J, z, k, S, N) => {
      o("xRange", M, q, J, z, k, S, N);
      const b = P(z), d = b || P(k), $ = d || P(S), A = $;
      return J === "=" && A && (J = ""), N = U.includePrerelease ? "-0" : "", b ? J === ">" || J === "<" ? q = "<0.0.0-0" : q = "*" : J && A ? (d && (k = 0), S = 0, J === ">" ? (J = ">=", d ? (z = +z + 1, k = 0, S = 0) : (k = +k + 1, S = 0)) : J === "<=" && (J = "<", d ? z = +z + 1 : k = +k + 1), J === "<" && (N = "-0"), q = `${J + z}.${k}.${S}${N}`) : d ? q = `>=${z}.0.0${N} <${+z + 1}.0.0-0` : $ && (q = `>=${z}.${k}.0${N} <${z}.${+k + 1}.0-0`), o("xRange return", q), q;
    });
  }, ne = (M, U) => (o("replaceStars", M, U), M.trim().replace(c[u.STAR], "")), B = (M, U) => (o("replaceGTE0", M, U), M.trim().replace(c[U.includePrerelease ? u.GTE0PRE : u.GTE0], "")), G = (M) => (U, K, q, J, z, k, S, N, b, d, $, A) => (P(q) ? K = "" : P(J) ? K = `>=${q}.0.0${M ? "-0" : ""}` : P(z) ? K = `>=${q}.${J}.0${M ? "-0" : ""}` : k ? K = `>=${K}` : K = `>=${K}${M ? "-0" : ""}`, P(b) ? N = "" : P(d) ? N = `<${+b + 1}.0.0-0` : P($) ? N = `<${b}.${+d + 1}.0-0` : A ? N = `<=${b}.${d}.${$}-${A}` : M ? N = `<${b}.${d}.${+$ + 1}-0` : N = `<=${N}`, `${K} ${N}`.trim()), Q = (M, U, K) => {
    for (let q = 0; q < M.length; q++)
      if (!M[q].test(U))
        return !1;
    if (U.prerelease.length && !K.includePrerelease) {
      for (let q = 0; q < M.length; q++)
        if (o(M[q].semver), M[q].semver !== s.ANY && M[q].semver.prerelease.length > 0) {
          const J = M[q].semver;
          if (J.major === U.major && J.minor === U.minor && J.patch === U.patch)
            return !0;
        }
      return !1;
    }
    return !0;
  };
  return sl;
}
var ol, Tp;
function fc() {
  if (Tp) return ol;
  Tp = 1;
  const e = Symbol("SemVer ANY");
  class t {
    static get ANY() {
      return e;
    }
    constructor(l, f) {
      if (f = r(f), l instanceof t) {
        if (l.loose === !!f.loose)
          return l;
        l = l.value;
      }
      l = l.trim().split(/\s+/).join(" "), o("comparator", l, f), this.options = f, this.loose = !!f.loose, this.parse(l), this.semver === e ? this.value = "" : this.value = this.operator + this.semver.version, o("comp", this);
    }
    parse(l) {
      const f = this.options.loose ? n[i.COMPARATORLOOSE] : n[i.COMPARATOR], h = l.match(f);
      if (!h)
        throw new TypeError(`Invalid comparator: ${l}`);
      this.operator = h[1] !== void 0 ? h[1] : "", this.operator === "=" && (this.operator = ""), h[2] ? this.semver = new a(h[2], this.options.loose) : this.semver = e;
    }
    toString() {
      return this.value;
    }
    test(l) {
      if (o("Comparator.test", l, this.options.loose), this.semver === e || l === e)
        return !0;
      if (typeof l == "string")
        try {
          l = new a(l, this.options);
        } catch {
          return !1;
        }
      return s(l, this.operator, this.semver, this.options);
    }
    intersects(l, f) {
      if (!(l instanceof t))
        throw new TypeError("a Comparator is required");
      return this.operator === "" ? this.value === "" ? !0 : new c(l.value, f).test(this.value) : l.operator === "" ? l.value === "" ? !0 : new c(this.value, f).test(l.semver) : (f = r(f), f.includePrerelease && (this.value === "<0.0.0-0" || l.value === "<0.0.0-0") || !f.includePrerelease && (this.value.startsWith("<0.0.0") || l.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && l.operator.startsWith(">") || this.operator.startsWith("<") && l.operator.startsWith("<") || this.semver.version === l.semver.version && this.operator.includes("=") && l.operator.includes("=") || s(this.semver, "<", l.semver, f) && this.operator.startsWith(">") && l.operator.startsWith("<") || s(this.semver, ">", l.semver, f) && this.operator.startsWith("<") && l.operator.startsWith(">")));
    }
  }
  ol = t;
  const r = Bu, { safeRe: n, t: i } = uo, s = J0, o = lc, a = Tt, c = sr();
  return ol;
}
const UA = sr(), xA = (e, t, r) => {
  try {
    t = new UA(t, r);
  } catch {
    return !1;
  }
  return t.test(e);
};
var dc = xA;
const qA = sr(), BA = (e, t) => new qA(e, t).set.map((r) => r.map((n) => n.value).join(" ").trim().split(" "));
var VA = BA;
const HA = Tt, GA = sr(), zA = (e, t, r) => {
  let n = null, i = null, s = null;
  try {
    s = new GA(t, r);
  } catch {
    return null;
  }
  return e.forEach((o) => {
    s.test(o) && (!n || i.compare(o) === -1) && (n = o, i = new HA(n, r));
  }), n;
};
var KA = zA;
const WA = Tt, YA = sr(), JA = (e, t, r) => {
  let n = null, i = null, s = null;
  try {
    s = new YA(t, r);
  } catch {
    return null;
  }
  return e.forEach((o) => {
    s.test(o) && (!n || i.compare(o) === 1) && (n = o, i = new WA(n, r));
  }), n;
};
var XA = JA;
const al = Tt, QA = sr(), Ap = uc, ZA = (e, t) => {
  e = new QA(e, t);
  let r = new al("0.0.0");
  if (e.test(r) || (r = new al("0.0.0-0"), e.test(r)))
    return r;
  r = null;
  for (let n = 0; n < e.set.length; ++n) {
    const i = e.set[n];
    let s = null;
    i.forEach((o) => {
      const a = new al(o.semver.version);
      switch (o.operator) {
        case ">":
          a.prerelease.length === 0 ? a.patch++ : a.prerelease.push(0), a.raw = a.format();
        case "":
        case ">=":
          (!s || Ap(a, s)) && (s = a);
          break;
        case "<":
        case "<=":
          break;
        default:
          throw new Error(`Unexpected operation: ${o.operator}`);
      }
    }), s && (!r || Ap(r, s)) && (r = s);
  }
  return r && e.test(r) ? r : null;
};
var eN = ZA;
const tN = sr(), rN = (e, t) => {
  try {
    return new tN(e, t).range || "*";
  } catch {
    return null;
  }
};
var nN = rN;
const iN = Tt, X0 = fc(), { ANY: sN } = X0, oN = sr(), aN = dc, Np = uc, Op = Hu, cN = zu, lN = Gu, uN = (e, t, r, n) => {
  e = new iN(e, n), t = new oN(t, n);
  let i, s, o, a, c;
  switch (r) {
    case ">":
      i = Np, s = cN, o = Op, a = ">", c = ">=";
      break;
    case "<":
      i = Op, s = lN, o = Np, a = "<", c = "<=";
      break;
    default:
      throw new TypeError('Must provide a hilo val of "<" or ">"');
  }
  if (aN(e, t, n))
    return !1;
  for (let u = 0; u < t.set.length; ++u) {
    const l = t.set[u];
    let f = null, h = null;
    if (l.forEach((p) => {
      p.semver === sN && (p = new X0(">=0.0.0")), f = f || p, h = h || p, i(p.semver, f.semver, n) ? f = p : o(p.semver, h.semver, n) && (h = p);
    }), f.operator === a || f.operator === c || (!h.operator || h.operator === a) && s(e, h.semver))
      return !1;
    if (h.operator === c && o(e, h.semver))
      return !1;
  }
  return !0;
};
var Ku = uN;
const fN = Ku, dN = (e, t, r) => fN(e, t, ">", r);
var hN = dN;
const pN = Ku, mN = (e, t, r) => pN(e, t, "<", r);
var yN = mN;
const Rp = sr(), gN = (e, t, r) => (e = new Rp(e, r), t = new Rp(t, r), e.intersects(t, r));
var vN = gN;
const _N = dc, $N = ir;
var wN = (e, t, r) => {
  const n = [];
  let i = null, s = null;
  const o = e.sort((l, f) => $N(l, f, r));
  for (const l of o)
    _N(l, t, r) ? (s = l, i || (i = l)) : (s && n.push([i, s]), s = null, i = null);
  i && n.push([i, null]);
  const a = [];
  for (const [l, f] of n)
    l === f ? a.push(l) : !f && l === o[0] ? a.push("*") : f ? l === o[0] ? a.push(`<=${f}`) : a.push(`${l} - ${f}`) : a.push(`>=${l}`);
  const c = a.join(" || "), u = typeof t.raw == "string" ? t.raw : String(t);
  return c.length < u.length ? c : t;
};
const Cp = sr(), Wu = fc(), { ANY: cl } = Wu, is = dc, Yu = ir, EN = (e, t, r = {}) => {
  if (e === t)
    return !0;
  e = new Cp(e, r), t = new Cp(t, r);
  let n = !1;
  e: for (const i of e.set) {
    for (const s of t.set) {
      const o = bN(i, s, r);
      if (n = n || o !== null, o)
        continue e;
    }
    if (n)
      return !1;
  }
  return !0;
}, SN = [new Wu(">=0.0.0-0")], Ip = [new Wu(">=0.0.0")], bN = (e, t, r) => {
  if (e === t)
    return !0;
  if (e.length === 1 && e[0].semver === cl) {
    if (t.length === 1 && t[0].semver === cl)
      return !0;
    r.includePrerelease ? e = SN : e = Ip;
  }
  if (t.length === 1 && t[0].semver === cl) {
    if (r.includePrerelease)
      return !0;
    t = Ip;
  }
  const n = /* @__PURE__ */ new Set();
  let i, s;
  for (const p of e)
    p.operator === ">" || p.operator === ">=" ? i = kp(i, p, r) : p.operator === "<" || p.operator === "<=" ? s = Dp(s, p, r) : n.add(p.semver);
  if (n.size > 1)
    return null;
  let o;
  if (i && s) {
    if (o = Yu(i.semver, s.semver, r), o > 0)
      return null;
    if (o === 0 && (i.operator !== ">=" || s.operator !== "<="))
      return null;
  }
  for (const p of n) {
    if (i && !is(p, String(i), r) || s && !is(p, String(s), r))
      return null;
    for (const y of t)
      if (!is(p, String(y), r))
        return !1;
    return !0;
  }
  let a, c, u, l, f = s && !r.includePrerelease && s.semver.prerelease.length ? s.semver : !1, h = i && !r.includePrerelease && i.semver.prerelease.length ? i.semver : !1;
  f && f.prerelease.length === 1 && s.operator === "<" && f.prerelease[0] === 0 && (f = !1);
  for (const p of t) {
    if (l = l || p.operator === ">" || p.operator === ">=", u = u || p.operator === "<" || p.operator === "<=", i) {
      if (h && p.semver.prerelease && p.semver.prerelease.length && p.semver.major === h.major && p.semver.minor === h.minor && p.semver.patch === h.patch && (h = !1), p.operator === ">" || p.operator === ">=") {
        if (a = kp(i, p, r), a === p && a !== i)
          return !1;
      } else if (i.operator === ">=" && !is(i.semver, String(p), r))
        return !1;
    }
    if (s) {
      if (f && p.semver.prerelease && p.semver.prerelease.length && p.semver.major === f.major && p.semver.minor === f.minor && p.semver.patch === f.patch && (f = !1), p.operator === "<" || p.operator === "<=") {
        if (c = Dp(s, p, r), c === p && c !== s)
          return !1;
      } else if (s.operator === "<=" && !is(s.semver, String(p), r))
        return !1;
    }
    if (!p.operator && (s || i) && o !== 0)
      return !1;
  }
  return !(i && u && !s && o !== 0 || s && l && !i && o !== 0 || h || f);
}, kp = (e, t, r) => {
  if (!e)
    return t;
  const n = Yu(e.semver, t.semver, r);
  return n > 0 ? e : n < 0 || t.operator === ">" && e.operator === ">=" ? t : e;
}, Dp = (e, t, r) => {
  if (!e)
    return t;
  const n = Yu(e.semver, t.semver, r);
  return n < 0 ? e : n > 0 || t.operator === "<" && e.operator === "<=" ? t : e;
};
var PN = EN;
const ll = uo, Fp = cc, TN = Tt, jp = K0, AN = qi, NN = D1, ON = L1, RN = U1, CN = q1, IN = H1, kN = K1, DN = J1, FN = Z1, jN = ir, LN = nA, MN = oA, UN = Vu, xN = uA, qN = hA, BN = uc, VN = Hu, HN = W0, GN = Y0, zN = Gu, KN = zu, WN = J0, YN = jA, JN = fc(), XN = sr(), QN = dc, ZN = VA, eO = KA, tO = XA, rO = eN, nO = nN, iO = Ku, sO = hN, oO = yN, aO = vN, cO = wN, lO = PN;
var Ju = {
  parse: AN,
  valid: NN,
  clean: ON,
  inc: RN,
  diff: CN,
  major: IN,
  minor: kN,
  patch: DN,
  prerelease: FN,
  compare: jN,
  rcompare: LN,
  compareLoose: MN,
  compareBuild: UN,
  sort: xN,
  rsort: qN,
  gt: BN,
  lt: VN,
  eq: HN,
  neq: GN,
  gte: zN,
  lte: KN,
  cmp: WN,
  coerce: YN,
  Comparator: JN,
  Range: XN,
  satisfies: QN,
  toComparators: ZN,
  maxSatisfying: eO,
  minSatisfying: tO,
  minVersion: rO,
  validRange: nO,
  outside: iO,
  gtr: sO,
  ltr: oO,
  intersects: aO,
  simplifyRange: cO,
  subset: lO,
  SemVer: TN,
  re: ll.re,
  src: ll.src,
  tokens: ll.t,
  SEMVER_SPEC_VERSION: Fp.SEMVER_SPEC_VERSION,
  RELEASE_TYPES: Fp.RELEASE_TYPES,
  compareIdentifiers: jp.compareIdentifiers,
  rcompareIdentifiers: jp.rcompareIdentifiers
};
const ni = /* @__PURE__ */ Qa(Ju);
var fo = {}, Ma = { exports: {} };
Ma.exports;
(function(e, t) {
  var r = 200, n = "__lodash_hash_undefined__", i = 1, s = 2, o = 9007199254740991, a = "[object Arguments]", c = "[object Array]", u = "[object AsyncFunction]", l = "[object Boolean]", f = "[object Date]", h = "[object Error]", p = "[object Function]", y = "[object GeneratorFunction]", _ = "[object Map]", v = "[object Number]", m = "[object Null]", w = "[object Object]", P = "[object Promise]", C = "[object Proxy]", L = "[object RegExp]", W = "[object Set]", Y = "[object String]", ue = "[object Symbol]", R = "[object Undefined]", ne = "[object WeakMap]", B = "[object ArrayBuffer]", G = "[object DataView]", Q = "[object Float32Array]", M = "[object Float64Array]", U = "[object Int8Array]", K = "[object Int16Array]", q = "[object Int32Array]", J = "[object Uint8Array]", z = "[object Uint8ClampedArray]", k = "[object Uint16Array]", S = "[object Uint32Array]", N = /[\\^$.*+?()[\]{}|]/g, b = /^\[object .+?Constructor\]$/, d = /^(?:0|[1-9]\d*)$/, $ = {};
  $[Q] = $[M] = $[U] = $[K] = $[q] = $[J] = $[z] = $[k] = $[S] = !0, $[a] = $[c] = $[B] = $[l] = $[G] = $[f] = $[h] = $[p] = $[_] = $[v] = $[w] = $[L] = $[W] = $[Y] = $[ne] = !1;
  var A = typeof $t == "object" && $t && $t.Object === Object && $t, E = typeof self == "object" && self && self.Object === Object && self, g = A || E || Function("return this")(), j = t && !t.nodeType && t, O = j && !0 && e && !e.nodeType && e, I = O && O.exports === j, D = I && A.process, x = function() {
    try {
      return D && D.binding && D.binding("util");
    } catch {
    }
  }(), H = x && x.isTypedArray;
  function X(T, F) {
    for (var V = -1, re = T == null ? 0 : T.length, Re = 0, de = []; ++V < re; ) {
      var Ue = T[V];
      F(Ue, V, T) && (de[Re++] = Ue);
    }
    return de;
  }
  function ae(T, F) {
    for (var V = -1, re = F.length, Re = T.length; ++V < re; )
      T[Re + V] = F[V];
    return T;
  }
  function fe(T, F) {
    for (var V = -1, re = T == null ? 0 : T.length; ++V < re; )
      if (F(T[V], V, T))
        return !0;
    return !1;
  }
  function Pe(T, F) {
    for (var V = -1, re = Array(T); ++V < T; )
      re[V] = F(V);
    return re;
  }
  function Me(T) {
    return function(F) {
      return T(F);
    };
  }
  function De(T, F) {
    return T.has(F);
  }
  function Te(T, F) {
    return T == null ? void 0 : T[F];
  }
  function mt(T) {
    var F = -1, V = Array(T.size);
    return T.forEach(function(re, Re) {
      V[++F] = [Re, re];
    }), V;
  }
  function We(T, F) {
    return function(V) {
      return T(F(V));
    };
  }
  function yr(T) {
    var F = -1, V = Array(T.size);
    return T.forEach(function(re) {
      V[++F] = re;
    }), V;
  }
  var gr = Array.prototype, Dt = Function.prototype, xt = Object.prototype, vr = g["__core-js_shared__"], jr = Dt.toString, Nt = xt.hasOwnProperty, nh = function() {
    var T = /[^.]+$/.exec(vr && vr.keys && vr.keys.IE_PROTO || "");
    return T ? "Symbol(src)_1." + T : "";
  }(), ih = xt.toString, U$ = RegExp(
    "^" + jr.call(Nt).replace(N, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), sh = I ? g.Buffer : void 0, Eo = g.Symbol, oh = g.Uint8Array, ah = xt.propertyIsEnumerable, x$ = gr.splice, En = Eo ? Eo.toStringTag : void 0, ch = Object.getOwnPropertySymbols, q$ = sh ? sh.isBuffer : void 0, B$ = We(Object.keys, Object), xc = ei(g, "DataView"), Ji = ei(g, "Map"), qc = ei(g, "Promise"), Bc = ei(g, "Set"), Vc = ei(g, "WeakMap"), Xi = ei(Object, "create"), V$ = Pn(xc), H$ = Pn(Ji), G$ = Pn(qc), z$ = Pn(Bc), K$ = Pn(Vc), lh = Eo ? Eo.prototype : void 0, Hc = lh ? lh.valueOf : void 0;
  function Sn(T) {
    var F = -1, V = T == null ? 0 : T.length;
    for (this.clear(); ++F < V; ) {
      var re = T[F];
      this.set(re[0], re[1]);
    }
  }
  function W$() {
    this.__data__ = Xi ? Xi(null) : {}, this.size = 0;
  }
  function Y$(T) {
    var F = this.has(T) && delete this.__data__[T];
    return this.size -= F ? 1 : 0, F;
  }
  function J$(T) {
    var F = this.__data__;
    if (Xi) {
      var V = F[T];
      return V === n ? void 0 : V;
    }
    return Nt.call(F, T) ? F[T] : void 0;
  }
  function X$(T) {
    var F = this.__data__;
    return Xi ? F[T] !== void 0 : Nt.call(F, T);
  }
  function Q$(T, F) {
    var V = this.__data__;
    return this.size += this.has(T) ? 0 : 1, V[T] = Xi && F === void 0 ? n : F, this;
  }
  Sn.prototype.clear = W$, Sn.prototype.delete = Y$, Sn.prototype.get = J$, Sn.prototype.has = X$, Sn.prototype.set = Q$;
  function _r(T) {
    var F = -1, V = T == null ? 0 : T.length;
    for (this.clear(); ++F < V; ) {
      var re = T[F];
      this.set(re[0], re[1]);
    }
  }
  function Z$() {
    this.__data__ = [], this.size = 0;
  }
  function ew(T) {
    var F = this.__data__, V = bo(F, T);
    if (V < 0)
      return !1;
    var re = F.length - 1;
    return V == re ? F.pop() : x$.call(F, V, 1), --this.size, !0;
  }
  function tw(T) {
    var F = this.__data__, V = bo(F, T);
    return V < 0 ? void 0 : F[V][1];
  }
  function rw(T) {
    return bo(this.__data__, T) > -1;
  }
  function nw(T, F) {
    var V = this.__data__, re = bo(V, T);
    return re < 0 ? (++this.size, V.push([T, F])) : V[re][1] = F, this;
  }
  _r.prototype.clear = Z$, _r.prototype.delete = ew, _r.prototype.get = tw, _r.prototype.has = rw, _r.prototype.set = nw;
  function bn(T) {
    var F = -1, V = T == null ? 0 : T.length;
    for (this.clear(); ++F < V; ) {
      var re = T[F];
      this.set(re[0], re[1]);
    }
  }
  function iw() {
    this.size = 0, this.__data__ = {
      hash: new Sn(),
      map: new (Ji || _r)(),
      string: new Sn()
    };
  }
  function sw(T) {
    var F = Po(this, T).delete(T);
    return this.size -= F ? 1 : 0, F;
  }
  function ow(T) {
    return Po(this, T).get(T);
  }
  function aw(T) {
    return Po(this, T).has(T);
  }
  function cw(T, F) {
    var V = Po(this, T), re = V.size;
    return V.set(T, F), this.size += V.size == re ? 0 : 1, this;
  }
  bn.prototype.clear = iw, bn.prototype.delete = sw, bn.prototype.get = ow, bn.prototype.has = aw, bn.prototype.set = cw;
  function So(T) {
    var F = -1, V = T == null ? 0 : T.length;
    for (this.__data__ = new bn(); ++F < V; )
      this.add(T[F]);
  }
  function lw(T) {
    return this.__data__.set(T, n), this;
  }
  function uw(T) {
    return this.__data__.has(T);
  }
  So.prototype.add = So.prototype.push = lw, So.prototype.has = uw;
  function Lr(T) {
    var F = this.__data__ = new _r(T);
    this.size = F.size;
  }
  function fw() {
    this.__data__ = new _r(), this.size = 0;
  }
  function dw(T) {
    var F = this.__data__, V = F.delete(T);
    return this.size = F.size, V;
  }
  function hw(T) {
    return this.__data__.get(T);
  }
  function pw(T) {
    return this.__data__.has(T);
  }
  function mw(T, F) {
    var V = this.__data__;
    if (V instanceof _r) {
      var re = V.__data__;
      if (!Ji || re.length < r - 1)
        return re.push([T, F]), this.size = ++V.size, this;
      V = this.__data__ = new bn(re);
    }
    return V.set(T, F), this.size = V.size, this;
  }
  Lr.prototype.clear = fw, Lr.prototype.delete = dw, Lr.prototype.get = hw, Lr.prototype.has = pw, Lr.prototype.set = mw;
  function yw(T, F) {
    var V = To(T), re = !V && Cw(T), Re = !V && !re && Gc(T), de = !V && !re && !Re && vh(T), Ue = V || re || Re || de, Ye = Ue ? Pe(T.length, String) : [], Ze = Ye.length;
    for (var Fe in T)
      Nt.call(T, Fe) && !(Ue && // Safari 9 has enumerable `arguments.length` in strict mode.
      (Fe == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      Re && (Fe == "offset" || Fe == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      de && (Fe == "buffer" || Fe == "byteLength" || Fe == "byteOffset") || // Skip index properties.
      Tw(Fe, Ze))) && Ye.push(Fe);
    return Ye;
  }
  function bo(T, F) {
    for (var V = T.length; V--; )
      if (ph(T[V][0], F))
        return V;
    return -1;
  }
  function gw(T, F, V) {
    var re = F(T);
    return To(T) ? re : ae(re, V(T));
  }
  function Qi(T) {
    return T == null ? T === void 0 ? R : m : En && En in Object(T) ? bw(T) : Rw(T);
  }
  function uh(T) {
    return Zi(T) && Qi(T) == a;
  }
  function fh(T, F, V, re, Re) {
    return T === F ? !0 : T == null || F == null || !Zi(T) && !Zi(F) ? T !== T && F !== F : vw(T, F, V, re, fh, Re);
  }
  function vw(T, F, V, re, Re, de) {
    var Ue = To(T), Ye = To(F), Ze = Ue ? c : Mr(T), Fe = Ye ? c : Mr(F);
    Ze = Ze == a ? w : Ze, Fe = Fe == a ? w : Fe;
    var Ft = Ze == w, zt = Fe == w, ot = Ze == Fe;
    if (ot && Gc(T)) {
      if (!Gc(F))
        return !1;
      Ue = !0, Ft = !1;
    }
    if (ot && !Ft)
      return de || (de = new Lr()), Ue || vh(T) ? dh(T, F, V, re, Re, de) : Ew(T, F, Ze, V, re, Re, de);
    if (!(V & i)) {
      var qt = Ft && Nt.call(T, "__wrapped__"), Bt = zt && Nt.call(F, "__wrapped__");
      if (qt || Bt) {
        var Ur = qt ? T.value() : T, $r = Bt ? F.value() : F;
        return de || (de = new Lr()), Re(Ur, $r, V, re, de);
      }
    }
    return ot ? (de || (de = new Lr()), Sw(T, F, V, re, Re, de)) : !1;
  }
  function _w(T) {
    if (!gh(T) || Nw(T))
      return !1;
    var F = mh(T) ? U$ : b;
    return F.test(Pn(T));
  }
  function $w(T) {
    return Zi(T) && yh(T.length) && !!$[Qi(T)];
  }
  function ww(T) {
    if (!Ow(T))
      return B$(T);
    var F = [];
    for (var V in Object(T))
      Nt.call(T, V) && V != "constructor" && F.push(V);
    return F;
  }
  function dh(T, F, V, re, Re, de) {
    var Ue = V & i, Ye = T.length, Ze = F.length;
    if (Ye != Ze && !(Ue && Ze > Ye))
      return !1;
    var Fe = de.get(T);
    if (Fe && de.get(F))
      return Fe == F;
    var Ft = -1, zt = !0, ot = V & s ? new So() : void 0;
    for (de.set(T, F), de.set(F, T); ++Ft < Ye; ) {
      var qt = T[Ft], Bt = F[Ft];
      if (re)
        var Ur = Ue ? re(Bt, qt, Ft, F, T, de) : re(qt, Bt, Ft, T, F, de);
      if (Ur !== void 0) {
        if (Ur)
          continue;
        zt = !1;
        break;
      }
      if (ot) {
        if (!fe(F, function($r, Tn) {
          if (!De(ot, Tn) && (qt === $r || Re(qt, $r, V, re, de)))
            return ot.push(Tn);
        })) {
          zt = !1;
          break;
        }
      } else if (!(qt === Bt || Re(qt, Bt, V, re, de))) {
        zt = !1;
        break;
      }
    }
    return de.delete(T), de.delete(F), zt;
  }
  function Ew(T, F, V, re, Re, de, Ue) {
    switch (V) {
      case G:
        if (T.byteLength != F.byteLength || T.byteOffset != F.byteOffset)
          return !1;
        T = T.buffer, F = F.buffer;
      case B:
        return !(T.byteLength != F.byteLength || !de(new oh(T), new oh(F)));
      case l:
      case f:
      case v:
        return ph(+T, +F);
      case h:
        return T.name == F.name && T.message == F.message;
      case L:
      case Y:
        return T == F + "";
      case _:
        var Ye = mt;
      case W:
        var Ze = re & i;
        if (Ye || (Ye = yr), T.size != F.size && !Ze)
          return !1;
        var Fe = Ue.get(T);
        if (Fe)
          return Fe == F;
        re |= s, Ue.set(T, F);
        var Ft = dh(Ye(T), Ye(F), re, Re, de, Ue);
        return Ue.delete(T), Ft;
      case ue:
        if (Hc)
          return Hc.call(T) == Hc.call(F);
    }
    return !1;
  }
  function Sw(T, F, V, re, Re, de) {
    var Ue = V & i, Ye = hh(T), Ze = Ye.length, Fe = hh(F), Ft = Fe.length;
    if (Ze != Ft && !Ue)
      return !1;
    for (var zt = Ze; zt--; ) {
      var ot = Ye[zt];
      if (!(Ue ? ot in F : Nt.call(F, ot)))
        return !1;
    }
    var qt = de.get(T);
    if (qt && de.get(F))
      return qt == F;
    var Bt = !0;
    de.set(T, F), de.set(F, T);
    for (var Ur = Ue; ++zt < Ze; ) {
      ot = Ye[zt];
      var $r = T[ot], Tn = F[ot];
      if (re)
        var _h = Ue ? re(Tn, $r, ot, F, T, de) : re($r, Tn, ot, T, F, de);
      if (!(_h === void 0 ? $r === Tn || Re($r, Tn, V, re, de) : _h)) {
        Bt = !1;
        break;
      }
      Ur || (Ur = ot == "constructor");
    }
    if (Bt && !Ur) {
      var Ao = T.constructor, No = F.constructor;
      Ao != No && "constructor" in T && "constructor" in F && !(typeof Ao == "function" && Ao instanceof Ao && typeof No == "function" && No instanceof No) && (Bt = !1);
    }
    return de.delete(T), de.delete(F), Bt;
  }
  function hh(T) {
    return gw(T, Dw, Pw);
  }
  function Po(T, F) {
    var V = T.__data__;
    return Aw(F) ? V[typeof F == "string" ? "string" : "hash"] : V.map;
  }
  function ei(T, F) {
    var V = Te(T, F);
    return _w(V) ? V : void 0;
  }
  function bw(T) {
    var F = Nt.call(T, En), V = T[En];
    try {
      T[En] = void 0;
      var re = !0;
    } catch {
    }
    var Re = ih.call(T);
    return re && (F ? T[En] = V : delete T[En]), Re;
  }
  var Pw = ch ? function(T) {
    return T == null ? [] : (T = Object(T), X(ch(T), function(F) {
      return ah.call(T, F);
    }));
  } : Fw, Mr = Qi;
  (xc && Mr(new xc(new ArrayBuffer(1))) != G || Ji && Mr(new Ji()) != _ || qc && Mr(qc.resolve()) != P || Bc && Mr(new Bc()) != W || Vc && Mr(new Vc()) != ne) && (Mr = function(T) {
    var F = Qi(T), V = F == w ? T.constructor : void 0, re = V ? Pn(V) : "";
    if (re)
      switch (re) {
        case V$:
          return G;
        case H$:
          return _;
        case G$:
          return P;
        case z$:
          return W;
        case K$:
          return ne;
      }
    return F;
  });
  function Tw(T, F) {
    return F = F ?? o, !!F && (typeof T == "number" || d.test(T)) && T > -1 && T % 1 == 0 && T < F;
  }
  function Aw(T) {
    var F = typeof T;
    return F == "string" || F == "number" || F == "symbol" || F == "boolean" ? T !== "__proto__" : T === null;
  }
  function Nw(T) {
    return !!nh && nh in T;
  }
  function Ow(T) {
    var F = T && T.constructor, V = typeof F == "function" && F.prototype || xt;
    return T === V;
  }
  function Rw(T) {
    return ih.call(T);
  }
  function Pn(T) {
    if (T != null) {
      try {
        return jr.call(T);
      } catch {
      }
      try {
        return T + "";
      } catch {
      }
    }
    return "";
  }
  function ph(T, F) {
    return T === F || T !== T && F !== F;
  }
  var Cw = uh(/* @__PURE__ */ function() {
    return arguments;
  }()) ? uh : function(T) {
    return Zi(T) && Nt.call(T, "callee") && !ah.call(T, "callee");
  }, To = Array.isArray;
  function Iw(T) {
    return T != null && yh(T.length) && !mh(T);
  }
  var Gc = q$ || jw;
  function kw(T, F) {
    return fh(T, F);
  }
  function mh(T) {
    if (!gh(T))
      return !1;
    var F = Qi(T);
    return F == p || F == y || F == u || F == C;
  }
  function yh(T) {
    return typeof T == "number" && T > -1 && T % 1 == 0 && T <= o;
  }
  function gh(T) {
    var F = typeof T;
    return T != null && (F == "object" || F == "function");
  }
  function Zi(T) {
    return T != null && typeof T == "object";
  }
  var vh = H ? Me(H) : $w;
  function Dw(T) {
    return Iw(T) ? yw(T) : ww(T);
  }
  function Fw() {
    return [];
  }
  function jw() {
    return !1;
  }
  e.exports = kw;
})(Ma, Ma.exports);
var uO = Ma.exports;
Object.defineProperty(fo, "__esModule", { value: !0 });
fo.DownloadedUpdateHelper = void 0;
fo.createTempUpdateFile = mO;
const fO = no, dO = pn, Lp = uO, In = mn, ws = we;
class hO {
  constructor(t) {
    this.cacheDir = t, this._file = null, this._packageFile = null, this.versionInfo = null, this.fileInfo = null, this._downloadedFileInfo = null;
  }
  get downloadedFileInfo() {
    return this._downloadedFileInfo;
  }
  get file() {
    return this._file;
  }
  get packageFile() {
    return this._packageFile;
  }
  get cacheDirForPendingUpdate() {
    return ws.join(this.cacheDir, "pending");
  }
  async validateDownloadedPath(t, r, n, i) {
    if (this.versionInfo != null && this.file === t && this.fileInfo != null)
      return Lp(this.versionInfo, r) && Lp(this.fileInfo.info, n.info) && await (0, In.pathExists)(t) ? t : null;
    const s = await this.getValidCachedUpdateFile(n, i);
    return s === null ? null : (i.info(`Update has already been downloaded to ${t}).`), this._file = s, s);
  }
  async setDownloadedFile(t, r, n, i, s, o) {
    this._file = t, this._packageFile = r, this.versionInfo = n, this.fileInfo = i, this._downloadedFileInfo = {
      fileName: s,
      sha512: i.info.sha512,
      isAdminRightsRequired: i.info.isAdminRightsRequired === !0
    }, o && await (0, In.outputJson)(this.getUpdateInfoFile(), this._downloadedFileInfo);
  }
  async clear() {
    this._file = null, this._packageFile = null, this.versionInfo = null, this.fileInfo = null, await this.cleanCacheDirForPendingUpdate();
  }
  async cleanCacheDirForPendingUpdate() {
    try {
      await (0, In.emptyDir)(this.cacheDirForPendingUpdate);
    } catch {
    }
  }
  /**
   * Returns "update-info.json" which is created in the update cache directory's "pending" subfolder after the first update is downloaded.  If the update file does not exist then the cache is cleared and recreated.  If the update file exists then its properties are validated.
   * @param fileInfo
   * @param logger
   */
  async getValidCachedUpdateFile(t, r) {
    const n = this.getUpdateInfoFile();
    if (!await (0, In.pathExists)(n))
      return null;
    let s;
    try {
      s = await (0, In.readJson)(n);
    } catch (u) {
      let l = "No cached update info available";
      return u.code !== "ENOENT" && (await this.cleanCacheDirForPendingUpdate(), l += ` (error on read: ${u.message})`), r.info(l), null;
    }
    if (!((s == null ? void 0 : s.fileName) !== null))
      return r.warn("Cached update info is corrupted: no fileName, directory for cached update will be cleaned"), await this.cleanCacheDirForPendingUpdate(), null;
    if (t.info.sha512 !== s.sha512)
      return r.info(`Cached update sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached: ${s.sha512}, expected: ${t.info.sha512}. Directory for cached update will be cleaned`), await this.cleanCacheDirForPendingUpdate(), null;
    const a = ws.join(this.cacheDirForPendingUpdate, s.fileName);
    if (!await (0, In.pathExists)(a))
      return r.info("Cached update file doesn't exist"), null;
    const c = await pO(a);
    return t.info.sha512 !== c ? (r.warn(`Sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached: ${c}, expected: ${t.info.sha512}`), await this.cleanCacheDirForPendingUpdate(), null) : (this._downloadedFileInfo = s, a);
  }
  getUpdateInfoFile() {
    return ws.join(this.cacheDirForPendingUpdate, "update-info.json");
  }
}
fo.DownloadedUpdateHelper = hO;
function pO(e, t = "sha512", r = "base64", n) {
  return new Promise((i, s) => {
    const o = (0, fO.createHash)(t);
    o.on("error", s).setEncoding(r), (0, dO.createReadStream)(e, {
      ...n,
      highWaterMark: 1024 * 1024
      /* better to use more memory but hash faster */
    }).on("error", s).on("end", () => {
      o.end(), i(o.read());
    }).pipe(o, { end: !1 });
  });
}
async function mO(e, t, r) {
  let n = 0, i = ws.join(t, e);
  for (let s = 0; s < 3; s++)
    try {
      return await (0, In.unlink)(i), i;
    } catch (o) {
      if (o.code === "ENOENT")
        return i;
      r.warn(`Error on remove temp update file: ${o}`), i = ws.join(t, `${n++}-${e}`);
    }
  return i;
}
var hc = {}, Xu = {};
Object.defineProperty(Xu, "__esModule", { value: !0 });
Xu.getAppCacheDir = gO;
const ul = we, yO = Xa;
function gO() {
  const e = (0, yO.homedir)();
  let t;
  return process.platform === "win32" ? t = process.env.LOCALAPPDATA || ul.join(e, "AppData", "Local") : process.platform === "darwin" ? t = ul.join(e, "Library", "Caches") : t = process.env.XDG_CACHE_HOME || ul.join(e, ".cache"), t;
}
Object.defineProperty(hc, "__esModule", { value: !0 });
hc.ElectronAppAdapter = void 0;
const Mp = we, vO = Xu;
class _O {
  constructor(t = Cr.app) {
    this.app = t;
  }
  whenReady() {
    return this.app.whenReady();
  }
  get version() {
    return this.app.getVersion();
  }
  get name() {
    return this.app.getName();
  }
  get isPackaged() {
    return this.app.isPackaged === !0;
  }
  get appUpdateConfigPath() {
    return this.isPackaged ? Mp.join(process.resourcesPath, "app-update.yml") : Mp.join(this.app.getAppPath(), "dev-app-update.yml");
  }
  get userDataPath() {
    return this.app.getPath("userData");
  }
  get baseCachePath() {
    return (0, vO.getAppCacheDir)();
  }
  quit() {
    this.app.quit();
  }
  relaunch() {
    this.app.relaunch();
  }
  onQuit(t) {
    this.app.once("quit", (r, n) => t(n));
  }
}
hc.ElectronAppAdapter = _O;
var Q0 = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.ElectronHttpExecutor = e.NET_SESSION_NAME = void 0, e.getNetSession = r;
  const t = Qe;
  e.NET_SESSION_NAME = "electron-updater";
  function r() {
    return Cr.session.fromPartition(e.NET_SESSION_NAME, {
      cache: !1
    });
  }
  class n extends t.HttpExecutor {
    constructor(s) {
      super(), this.proxyLoginCallback = s, this.cachedSession = null;
    }
    async download(s, o, a) {
      return await a.cancellationToken.createPromise((c, u, l) => {
        const f = {
          headers: a.headers || void 0,
          redirect: "manual"
        };
        (0, t.configureRequestUrl)(s, f), (0, t.configureRequestOptions)(f), this.doDownload(f, {
          destination: o,
          options: a,
          onCancel: l,
          callback: (h) => {
            h == null ? c(o) : u(h);
          },
          responseHandler: null
        }, 0);
      });
    }
    createRequest(s, o) {
      s.headers && s.headers.Host && (s.host = s.headers.Host, delete s.headers.Host), this.cachedSession == null && (this.cachedSession = r());
      const a = Cr.net.request({
        ...s,
        session: this.cachedSession
      });
      return a.on("response", o), this.proxyLoginCallback != null && a.on("login", this.proxyLoginCallback), a;
    }
    addRedirectHandlers(s, o, a, c, u) {
      s.on("redirect", (l, f, h) => {
        s.abort(), c > this.maxRedirects ? a(this.createMaxRedirectError()) : u(t.HttpExecutor.prepareRedirectUrlOptions(h, o));
      });
    }
  }
  e.ElectronHttpExecutor = n;
})(Q0);
var ho = {}, Gt = {}, $O = "[object Symbol]", Z0 = /[\\^$.*+?()[\]{}|]/g, wO = RegExp(Z0.source), EO = typeof $t == "object" && $t && $t.Object === Object && $t, SO = typeof self == "object" && self && self.Object === Object && self, bO = EO || SO || Function("return this")(), PO = Object.prototype, TO = PO.toString, Up = bO.Symbol, xp = Up ? Up.prototype : void 0, qp = xp ? xp.toString : void 0;
function AO(e) {
  if (typeof e == "string")
    return e;
  if (OO(e))
    return qp ? qp.call(e) : "";
  var t = e + "";
  return t == "0" && 1 / e == -1 / 0 ? "-0" : t;
}
function NO(e) {
  return !!e && typeof e == "object";
}
function OO(e) {
  return typeof e == "symbol" || NO(e) && TO.call(e) == $O;
}
function RO(e) {
  return e == null ? "" : AO(e);
}
function CO(e) {
  return e = RO(e), e && wO.test(e) ? e.replace(Z0, "\\$&") : e;
}
var IO = CO;
Object.defineProperty(Gt, "__esModule", { value: !0 });
Gt.newBaseUrl = DO;
Gt.newUrlFromBase = Zl;
Gt.getChannelFilename = FO;
Gt.blockmapFiles = jO;
const ev = Mi, kO = IO;
function DO(e) {
  const t = new ev.URL(e);
  return t.pathname.endsWith("/") || (t.pathname += "/"), t;
}
function Zl(e, t, r = !1) {
  const n = new ev.URL(e, t), i = t.search;
  return i != null && i.length !== 0 ? n.search = i : r && (n.search = `noCache=${Date.now().toString(32)}`), n;
}
function FO(e) {
  return `${e}.yml`;
}
function jO(e, t, r) {
  const n = Zl(`${e.pathname}.blockmap`, e);
  return [Zl(`${e.pathname.replace(new RegExp(kO(r), "g"), t)}.blockmap`, e), n];
}
var Ke = {};
Object.defineProperty(Ke, "__esModule", { value: !0 });
Ke.Provider = void 0;
Ke.findFile = UO;
Ke.parseUpdateInfo = xO;
Ke.getFileList = tv;
Ke.resolveFiles = qO;
const dn = Qe, LO = st, Bp = Gt;
class MO {
  constructor(t) {
    this.runtimeOptions = t, this.requestHeaders = null, this.executor = t.executor;
  }
  get isUseMultipleRangeRequest() {
    return this.runtimeOptions.isUseMultipleRangeRequest !== !1;
  }
  getChannelFilePrefix() {
    if (this.runtimeOptions.platform === "linux") {
      const t = process.env.TEST_UPDATER_ARCH || process.arch;
      return "-linux" + (t === "x64" ? "" : `-${t}`);
    } else
      return this.runtimeOptions.platform === "darwin" ? "-mac" : "";
  }
  // due to historical reasons for windows we use channel name without platform specifier
  getDefaultChannelName() {
    return this.getCustomChannelName("latest");
  }
  getCustomChannelName(t) {
    return `${t}${this.getChannelFilePrefix()}`;
  }
  get fileExtraDownloadHeaders() {
    return null;
  }
  setRequestHeaders(t) {
    this.requestHeaders = t;
  }
  /**
   * Method to perform API request only to resolve update info, but not to download update.
   */
  httpRequest(t, r, n) {
    return this.executor.request(this.createRequestOptions(t, r), n);
  }
  createRequestOptions(t, r) {
    const n = {};
    return this.requestHeaders == null ? r != null && (n.headers = r) : n.headers = r == null ? this.requestHeaders : { ...this.requestHeaders, ...r }, (0, dn.configureRequestUrl)(t, n), n;
  }
}
Ke.Provider = MO;
function UO(e, t, r) {
  if (e.length === 0)
    throw (0, dn.newError)("No files provided", "ERR_UPDATER_NO_FILES_PROVIDED");
  const n = e.find((i) => i.url.pathname.toLowerCase().endsWith(`.${t}`));
  return n ?? (r == null ? e[0] : e.find((i) => !r.some((s) => i.url.pathname.toLowerCase().endsWith(`.${s}`))));
}
function xO(e, t, r) {
  if (e == null)
    throw (0, dn.newError)(`Cannot parse update info from ${t} in the latest release artifacts (${r}): rawData: null`, "ERR_UPDATER_INVALID_UPDATE_INFO");
  let n;
  try {
    n = (0, LO.load)(e);
  } catch (i) {
    throw (0, dn.newError)(`Cannot parse update info from ${t} in the latest release artifacts (${r}): ${i.stack || i.message}, rawData: ${e}`, "ERR_UPDATER_INVALID_UPDATE_INFO");
  }
  return n;
}
function tv(e) {
  const t = e.files;
  if (t != null && t.length > 0)
    return t;
  if (e.path != null)
    return [
      {
        url: e.path,
        sha2: e.sha2,
        sha512: e.sha512
      }
    ];
  throw (0, dn.newError)(`No files provided: ${(0, dn.safeStringifyJson)(e)}`, "ERR_UPDATER_NO_FILES_PROVIDED");
}
function qO(e, t, r = (n) => n) {
  const i = tv(e).map((a) => {
    if (a.sha2 == null && a.sha512 == null)
      throw (0, dn.newError)(`Update info doesn't contain nor sha256 neither sha512 checksum: ${(0, dn.safeStringifyJson)(a)}`, "ERR_UPDATER_NO_CHECKSUM");
    return {
      url: (0, Bp.newUrlFromBase)(r(a.url), t),
      info: a
    };
  }), s = e.packages, o = s == null ? null : s[process.arch] || s.ia32;
  return o != null && (i[0].packageInfo = {
    ...o,
    path: (0, Bp.newUrlFromBase)(r(o.path), t).href
  }), i;
}
Object.defineProperty(ho, "__esModule", { value: !0 });
ho.GenericProvider = void 0;
const Vp = Qe, fl = Gt, dl = Ke;
class BO extends dl.Provider {
  constructor(t, r, n) {
    super(n), this.configuration = t, this.updater = r, this.baseUrl = (0, fl.newBaseUrl)(this.configuration.url);
  }
  get channel() {
    const t = this.updater.channel || this.configuration.channel;
    return t == null ? this.getDefaultChannelName() : this.getCustomChannelName(t);
  }
  async getLatestVersion() {
    const t = (0, fl.getChannelFilename)(this.channel), r = (0, fl.newUrlFromBase)(t, this.baseUrl, this.updater.isAddNoCacheQuery);
    for (let n = 0; ; n++)
      try {
        return (0, dl.parseUpdateInfo)(await this.httpRequest(r), t, r);
      } catch (i) {
        if (i instanceof Vp.HttpError && i.statusCode === 404)
          throw (0, Vp.newError)(`Cannot find channel "${t}" update info: ${i.stack || i.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
        if (i.code === "ECONNREFUSED" && n < 3) {
          await new Promise((s, o) => {
            try {
              setTimeout(s, 1e3 * n);
            } catch (a) {
              o(a);
            }
          });
          continue;
        }
        throw i;
      }
  }
  resolveFiles(t) {
    return (0, dl.resolveFiles)(t, this.baseUrl);
  }
}
ho.GenericProvider = BO;
var pc = {}, mc = {};
Object.defineProperty(mc, "__esModule", { value: !0 });
mc.BitbucketProvider = void 0;
const Hp = Qe, hl = Gt, pl = Ke;
class VO extends pl.Provider {
  constructor(t, r, n) {
    super({
      ...n,
      isUseMultipleRangeRequest: !1
    }), this.configuration = t, this.updater = r;
    const { owner: i, slug: s } = t;
    this.baseUrl = (0, hl.newBaseUrl)(`https://api.bitbucket.org/2.0/repositories/${i}/${s}/downloads`);
  }
  get channel() {
    return this.updater.channel || this.configuration.channel || "latest";
  }
  async getLatestVersion() {
    const t = new Hp.CancellationToken(), r = (0, hl.getChannelFilename)(this.getCustomChannelName(this.channel)), n = (0, hl.newUrlFromBase)(r, this.baseUrl, this.updater.isAddNoCacheQuery);
    try {
      const i = await this.httpRequest(n, void 0, t);
      return (0, pl.parseUpdateInfo)(i, r, n);
    } catch (i) {
      throw (0, Hp.newError)(`Unable to find latest version on ${this.toString()}, please ensure release exists: ${i.stack || i.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  resolveFiles(t) {
    return (0, pl.resolveFiles)(t, this.baseUrl);
  }
  toString() {
    const { owner: t, slug: r } = this.configuration;
    return `Bitbucket (owner: ${t}, slug: ${r}, channel: ${this.channel})`;
  }
}
mc.BitbucketProvider = VO;
var hn = {};
Object.defineProperty(hn, "__esModule", { value: !0 });
hn.GitHubProvider = hn.BaseGitHubProvider = void 0;
hn.computeReleaseNotes = nv;
const Pr = Qe, gi = Ju, HO = Mi, vi = Gt, eu = Ke, ml = /\/tag\/([^/]+)$/;
class rv extends eu.Provider {
  constructor(t, r, n) {
    super({
      ...n,
      /* because GitHib uses S3 */
      isUseMultipleRangeRequest: !1
    }), this.options = t, this.baseUrl = (0, vi.newBaseUrl)((0, Pr.githubUrl)(t, r));
    const i = r === "github.com" ? "api.github.com" : r;
    this.baseApiUrl = (0, vi.newBaseUrl)((0, Pr.githubUrl)(t, i));
  }
  computeGithubBasePath(t) {
    const r = this.options.host;
    return r && !["github.com", "api.github.com"].includes(r) ? `/api/v3${t}` : t;
  }
}
hn.BaseGitHubProvider = rv;
class GO extends rv {
  constructor(t, r, n) {
    super(t, "github.com", n), this.options = t, this.updater = r;
  }
  get channel() {
    const t = this.updater.channel || this.options.channel;
    return t == null ? this.getDefaultChannelName() : this.getCustomChannelName(t);
  }
  async getLatestVersion() {
    var t, r, n, i, s;
    const o = new Pr.CancellationToken(), a = await this.httpRequest((0, vi.newUrlFromBase)(`${this.basePath}.atom`, this.baseUrl), {
      accept: "application/xml, application/atom+xml, text/xml, */*"
    }, o), c = (0, Pr.parseXml)(a);
    let u = c.element("entry", !1, "No published versions on GitHub"), l = null;
    try {
      if (this.updater.allowPrerelease) {
        const v = ((t = this.updater) === null || t === void 0 ? void 0 : t.channel) || ((r = gi.prerelease(this.updater.currentVersion)) === null || r === void 0 ? void 0 : r[0]) || null;
        if (v === null)
          l = ml.exec(u.element("link").attribute("href"))[1];
        else
          for (const m of c.getElements("entry")) {
            const w = ml.exec(m.element("link").attribute("href"));
            if (w === null)
              continue;
            const P = w[1], C = ((n = gi.prerelease(P)) === null || n === void 0 ? void 0 : n[0]) || null, L = !v || ["alpha", "beta"].includes(v), W = C !== null && !["alpha", "beta"].includes(String(C));
            if (L && !W && !(v === "beta" && C === "alpha")) {
              l = P;
              break;
            }
            if (C && C === v) {
              l = P;
              break;
            }
          }
      } else {
        l = await this.getLatestTagName(o);
        for (const v of c.getElements("entry"))
          if (ml.exec(v.element("link").attribute("href"))[1] === l) {
            u = v;
            break;
          }
      }
    } catch (v) {
      throw (0, Pr.newError)(`Cannot parse releases feed: ${v.stack || v.message},
XML:
${a}`, "ERR_UPDATER_INVALID_RELEASE_FEED");
    }
    if (l == null)
      throw (0, Pr.newError)("No published versions on GitHub", "ERR_UPDATER_NO_PUBLISHED_VERSIONS");
    let f, h = "", p = "";
    const y = async (v) => {
      h = (0, vi.getChannelFilename)(v), p = (0, vi.newUrlFromBase)(this.getBaseDownloadPath(String(l), h), this.baseUrl);
      const m = this.createRequestOptions(p);
      try {
        return await this.executor.request(m, o);
      } catch (w) {
        throw w instanceof Pr.HttpError && w.statusCode === 404 ? (0, Pr.newError)(`Cannot find ${h} in the latest release artifacts (${p}): ${w.stack || w.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : w;
      }
    };
    try {
      let v = this.channel;
      this.updater.allowPrerelease && (!((i = gi.prerelease(l)) === null || i === void 0) && i[0]) && (v = this.getCustomChannelName(String((s = gi.prerelease(l)) === null || s === void 0 ? void 0 : s[0]))), f = await y(v);
    } catch (v) {
      if (this.updater.allowPrerelease)
        f = await y(this.getDefaultChannelName());
      else
        throw v;
    }
    const _ = (0, eu.parseUpdateInfo)(f, h, p);
    return _.releaseName == null && (_.releaseName = u.elementValueOrEmpty("title")), _.releaseNotes == null && (_.releaseNotes = nv(this.updater.currentVersion, this.updater.fullChangelog, c, u)), {
      tag: l,
      ..._
    };
  }
  async getLatestTagName(t) {
    const r = this.options, n = r.host == null || r.host === "github.com" ? (0, vi.newUrlFromBase)(`${this.basePath}/latest`, this.baseUrl) : new HO.URL(`${this.computeGithubBasePath(`/repos/${r.owner}/${r.repo}/releases`)}/latest`, this.baseApiUrl);
    try {
      const i = await this.httpRequest(n, { Accept: "application/json" }, t);
      return i == null ? null : JSON.parse(i).tag_name;
    } catch (i) {
      throw (0, Pr.newError)(`Unable to find latest version on GitHub (${n}), please ensure a production release exists: ${i.stack || i.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  get basePath() {
    return `/${this.options.owner}/${this.options.repo}/releases`;
  }
  resolveFiles(t) {
    return (0, eu.resolveFiles)(t, this.baseUrl, (r) => this.getBaseDownloadPath(t.tag, r.replace(/ /g, "-")));
  }
  getBaseDownloadPath(t, r) {
    return `${this.basePath}/download/${t}/${r}`;
  }
}
hn.GitHubProvider = GO;
function Gp(e) {
  const t = e.elementValueOrEmpty("content");
  return t === "No content." ? "" : t;
}
function nv(e, t, r, n) {
  if (!t)
    return Gp(n);
  const i = [];
  for (const s of r.getElements("entry")) {
    const o = /\/tag\/v?([^/]+)$/.exec(s.element("link").attribute("href"))[1];
    gi.lt(e, o) && i.push({
      version: o,
      note: Gp(s)
    });
  }
  return i.sort((s, o) => gi.rcompare(s.version, o.version));
}
var yc = {};
Object.defineProperty(yc, "__esModule", { value: !0 });
yc.KeygenProvider = void 0;
const zp = Qe, yl = Gt, gl = Ke;
class zO extends gl.Provider {
  constructor(t, r, n) {
    super({
      ...n,
      isUseMultipleRangeRequest: !1
    }), this.configuration = t, this.updater = r, this.defaultHostname = "api.keygen.sh";
    const i = this.configuration.host || this.defaultHostname;
    this.baseUrl = (0, yl.newBaseUrl)(`https://${i}/v1/accounts/${this.configuration.account}/artifacts?product=${this.configuration.product}`);
  }
  get channel() {
    return this.updater.channel || this.configuration.channel || "stable";
  }
  async getLatestVersion() {
    const t = new zp.CancellationToken(), r = (0, yl.getChannelFilename)(this.getCustomChannelName(this.channel)), n = (0, yl.newUrlFromBase)(r, this.baseUrl, this.updater.isAddNoCacheQuery);
    try {
      const i = await this.httpRequest(n, {
        Accept: "application/vnd.api+json",
        "Keygen-Version": "1.1"
      }, t);
      return (0, gl.parseUpdateInfo)(i, r, n);
    } catch (i) {
      throw (0, zp.newError)(`Unable to find latest version on ${this.toString()}, please ensure release exists: ${i.stack || i.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  resolveFiles(t) {
    return (0, gl.resolveFiles)(t, this.baseUrl);
  }
  toString() {
    const { account: t, product: r, platform: n } = this.configuration;
    return `Keygen (account: ${t}, product: ${r}, platform: ${n}, channel: ${this.channel})`;
  }
}
yc.KeygenProvider = zO;
var gc = {};
Object.defineProperty(gc, "__esModule", { value: !0 });
gc.PrivateGitHubProvider = void 0;
const ii = Qe, KO = st, WO = we, Kp = Mi, Wp = Gt, YO = hn, JO = Ke;
class XO extends YO.BaseGitHubProvider {
  constructor(t, r, n, i) {
    super(t, "api.github.com", i), this.updater = r, this.token = n;
  }
  createRequestOptions(t, r) {
    const n = super.createRequestOptions(t, r);
    return n.redirect = "manual", n;
  }
  async getLatestVersion() {
    const t = new ii.CancellationToken(), r = (0, Wp.getChannelFilename)(this.getDefaultChannelName()), n = await this.getLatestVersionInfo(t), i = n.assets.find((a) => a.name === r);
    if (i == null)
      throw (0, ii.newError)(`Cannot find ${r} in the release ${n.html_url || n.name}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
    const s = new Kp.URL(i.url);
    let o;
    try {
      o = (0, KO.load)(await this.httpRequest(s, this.configureHeaders("application/octet-stream"), t));
    } catch (a) {
      throw a instanceof ii.HttpError && a.statusCode === 404 ? (0, ii.newError)(`Cannot find ${r} in the latest release artifacts (${s}): ${a.stack || a.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : a;
    }
    return o.assets = n.assets, o;
  }
  get fileExtraDownloadHeaders() {
    return this.configureHeaders("application/octet-stream");
  }
  configureHeaders(t) {
    return {
      accept: t,
      authorization: `token ${this.token}`
    };
  }
  async getLatestVersionInfo(t) {
    const r = this.updater.allowPrerelease;
    let n = this.basePath;
    r || (n = `${n}/latest`);
    const i = (0, Wp.newUrlFromBase)(n, this.baseUrl);
    try {
      const s = JSON.parse(await this.httpRequest(i, this.configureHeaders("application/vnd.github.v3+json"), t));
      return r ? s.find((o) => o.prerelease) || s[0] : s;
    } catch (s) {
      throw (0, ii.newError)(`Unable to find latest version on GitHub (${i}), please ensure a production release exists: ${s.stack || s.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  get basePath() {
    return this.computeGithubBasePath(`/repos/${this.options.owner}/${this.options.repo}/releases`);
  }
  resolveFiles(t) {
    return (0, JO.getFileList)(t).map((r) => {
      const n = WO.posix.basename(r.url).replace(/ /g, "-"), i = t.assets.find((s) => s != null && s.name === n);
      if (i == null)
        throw (0, ii.newError)(`Cannot find asset "${n}" in: ${JSON.stringify(t.assets, null, 2)}`, "ERR_UPDATER_ASSET_NOT_FOUND");
      return {
        url: new Kp.URL(i.url),
        info: r
      };
    });
  }
}
gc.PrivateGitHubProvider = XO;
Object.defineProperty(pc, "__esModule", { value: !0 });
pc.isUrlProbablySupportMultiRangeRequests = iv;
pc.createClient = rR;
const qo = Qe, QO = mc, Yp = ho, ZO = hn, eR = yc, tR = gc;
function iv(e) {
  return !e.includes("s3.amazonaws.com");
}
function rR(e, t, r) {
  if (typeof e == "string")
    throw (0, qo.newError)("Please pass PublishConfiguration object", "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION");
  const n = e.provider;
  switch (n) {
    case "github": {
      const i = e, s = (i.private ? process.env.GH_TOKEN || process.env.GITHUB_TOKEN : null) || i.token;
      return s == null ? new ZO.GitHubProvider(i, t, r) : new tR.PrivateGitHubProvider(i, t, s, r);
    }
    case "bitbucket":
      return new QO.BitbucketProvider(e, t, r);
    case "keygen":
      return new eR.KeygenProvider(e, t, r);
    case "s3":
    case "spaces":
      return new Yp.GenericProvider({
        provider: "generic",
        url: (0, qo.getS3LikeProviderBaseUrl)(e),
        channel: e.channel || null
      }, t, {
        ...r,
        // https://github.com/minio/minio/issues/5285#issuecomment-350428955
        isUseMultipleRangeRequest: !1
      });
    case "generic": {
      const i = e;
      return new Yp.GenericProvider(i, t, {
        ...r,
        isUseMultipleRangeRequest: i.useMultipleRangeRequest !== !1 && iv(i.url)
      });
    }
    case "custom": {
      const i = e, s = i.updateProvider;
      if (!s)
        throw (0, qo.newError)("Custom provider not specified", "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION");
      return new s(i, t, r);
    }
    default:
      throw (0, qo.newError)(`Unsupported provider: ${n}`, "ERR_UPDATER_UNSUPPORTED_PROVIDER");
  }
}
var vc = {}, po = {}, Bi = {}, Qn = {};
Object.defineProperty(Qn, "__esModule", { value: !0 });
Qn.OperationKind = void 0;
Qn.computeOperations = nR;
var Bn;
(function(e) {
  e[e.COPY = 0] = "COPY", e[e.DOWNLOAD = 1] = "DOWNLOAD";
})(Bn || (Qn.OperationKind = Bn = {}));
function nR(e, t, r) {
  const n = Xp(e.files), i = Xp(t.files);
  let s = null;
  const o = t.files[0], a = [], c = o.name, u = n.get(c);
  if (u == null)
    throw new Error(`no file ${c} in old blockmap`);
  const l = i.get(c);
  let f = 0;
  const { checksumToOffset: h, checksumToOldSize: p } = sR(n.get(c), u.offset, r);
  let y = o.offset;
  for (let _ = 0; _ < l.checksums.length; y += l.sizes[_], _++) {
    const v = l.sizes[_], m = l.checksums[_];
    let w = h.get(m);
    w != null && p.get(m) !== v && (r.warn(`Checksum ("${m}") matches, but size differs (old: ${p.get(m)}, new: ${v})`), w = void 0), w === void 0 ? (f++, s != null && s.kind === Bn.DOWNLOAD && s.end === y ? s.end += v : (s = {
      kind: Bn.DOWNLOAD,
      start: y,
      end: y + v
      // oldBlocks: null,
    }, Jp(s, a, m, _))) : s != null && s.kind === Bn.COPY && s.end === w ? s.end += v : (s = {
      kind: Bn.COPY,
      start: w,
      end: w + v
      // oldBlocks: [checksum]
    }, Jp(s, a, m, _));
  }
  return f > 0 && r.info(`File${o.name === "file" ? "" : " " + o.name} has ${f} changed blocks`), a;
}
const iR = process.env.DIFFERENTIAL_DOWNLOAD_PLAN_BUILDER_VALIDATE_RANGES === "true";
function Jp(e, t, r, n) {
  if (iR && t.length !== 0) {
    const i = t[t.length - 1];
    if (i.kind === e.kind && e.start < i.end && e.start > i.start) {
      const s = [i.start, i.end, e.start, e.end].reduce((o, a) => o < a ? o : a);
      throw new Error(`operation (block index: ${n}, checksum: ${r}, kind: ${Bn[e.kind]}) overlaps previous operation (checksum: ${r}):
abs: ${i.start} until ${i.end} and ${e.start} until ${e.end}
rel: ${i.start - s} until ${i.end - s} and ${e.start - s} until ${e.end - s}`);
    }
  }
  t.push(e);
}
function sR(e, t, r) {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  let s = t;
  for (let o = 0; o < e.checksums.length; o++) {
    const a = e.checksums[o], c = e.sizes[o], u = i.get(a);
    if (u === void 0)
      n.set(a, s), i.set(a, c);
    else if (r.debug != null) {
      const l = u === c ? "(same size)" : `(size: ${u}, this size: ${c})`;
      r.debug(`${a} duplicated in blockmap ${l}, it doesn't lead to broken differential downloader, just corresponding block will be skipped)`);
    }
    s += c;
  }
  return { checksumToOffset: n, checksumToOldSize: i };
}
function Xp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.set(r.name, r);
  return t;
}
Object.defineProperty(Bi, "__esModule", { value: !0 });
Bi.DataSplitter = void 0;
Bi.copyData = sv;
const Bo = Qe, oR = pn, aR = to, cR = Qn, Qp = Buffer.from(`\r
\r
`);
var Yr;
(function(e) {
  e[e.INIT = 0] = "INIT", e[e.HEADER = 1] = "HEADER", e[e.BODY = 2] = "BODY";
})(Yr || (Yr = {}));
function sv(e, t, r, n, i) {
  const s = (0, oR.createReadStream)("", {
    fd: r,
    autoClose: !1,
    start: e.start,
    // end is inclusive
    end: e.end - 1
  });
  s.on("error", n), s.once("end", i), s.pipe(t, {
    end: !1
  });
}
class lR extends aR.Writable {
  constructor(t, r, n, i, s, o) {
    super(), this.out = t, this.options = r, this.partIndexToTaskIndex = n, this.partIndexToLength = s, this.finishHandler = o, this.partIndex = -1, this.headerListBuffer = null, this.readState = Yr.INIT, this.ignoreByteCount = 0, this.remainingPartDataCount = 0, this.actualPartLength = 0, this.boundaryLength = i.length + 4, this.ignoreByteCount = this.boundaryLength - 2;
  }
  get isFinished() {
    return this.partIndex === this.partIndexToLength.length;
  }
  // noinspection JSUnusedGlobalSymbols
  _write(t, r, n) {
    if (this.isFinished) {
      console.error(`Trailing ignored data: ${t.length} bytes`);
      return;
    }
    this.handleData(t).then(n).catch(n);
  }
  async handleData(t) {
    let r = 0;
    if (this.ignoreByteCount !== 0 && this.remainingPartDataCount !== 0)
      throw (0, Bo.newError)("Internal error", "ERR_DATA_SPLITTER_BYTE_COUNT_MISMATCH");
    if (this.ignoreByteCount > 0) {
      const n = Math.min(this.ignoreByteCount, t.length);
      this.ignoreByteCount -= n, r = n;
    } else if (this.remainingPartDataCount > 0) {
      const n = Math.min(this.remainingPartDataCount, t.length);
      this.remainingPartDataCount -= n, await this.processPartData(t, 0, n), r = n;
    }
    if (r !== t.length) {
      if (this.readState === Yr.HEADER) {
        const n = this.searchHeaderListEnd(t, r);
        if (n === -1)
          return;
        r = n, this.readState = Yr.BODY, this.headerListBuffer = null;
      }
      for (; ; ) {
        if (this.readState === Yr.BODY)
          this.readState = Yr.INIT;
        else {
          this.partIndex++;
          let o = this.partIndexToTaskIndex.get(this.partIndex);
          if (o == null)
            if (this.isFinished)
              o = this.options.end;
            else
              throw (0, Bo.newError)("taskIndex is null", "ERR_DATA_SPLITTER_TASK_INDEX_IS_NULL");
          const a = this.partIndex === 0 ? this.options.start : this.partIndexToTaskIndex.get(this.partIndex - 1) + 1;
          if (a < o)
            await this.copyExistingData(a, o);
          else if (a > o)
            throw (0, Bo.newError)("prevTaskIndex must be < taskIndex", "ERR_DATA_SPLITTER_TASK_INDEX_ASSERT_FAILED");
          if (this.isFinished) {
            this.onPartEnd(), this.finishHandler();
            return;
          }
          if (r = this.searchHeaderListEnd(t, r), r === -1) {
            this.readState = Yr.HEADER;
            return;
          }
        }
        const n = this.partIndexToLength[this.partIndex], i = r + n, s = Math.min(i, t.length);
        if (await this.processPartStarted(t, r, s), this.remainingPartDataCount = n - (s - r), this.remainingPartDataCount > 0)
          return;
        if (r = i + this.boundaryLength, r >= t.length) {
          this.ignoreByteCount = this.boundaryLength - (t.length - i);
          return;
        }
      }
    }
  }
  copyExistingData(t, r) {
    return new Promise((n, i) => {
      const s = () => {
        if (t === r) {
          n();
          return;
        }
        const o = this.options.tasks[t];
        if (o.kind !== cR.OperationKind.COPY) {
          i(new Error("Task kind must be COPY"));
          return;
        }
        sv(o, this.out, this.options.oldFileFd, i, () => {
          t++, s();
        });
      };
      s();
    });
  }
  searchHeaderListEnd(t, r) {
    const n = t.indexOf(Qp, r);
    if (n !== -1)
      return n + Qp.length;
    const i = r === 0 ? t : t.slice(r);
    return this.headerListBuffer == null ? this.headerListBuffer = i : this.headerListBuffer = Buffer.concat([this.headerListBuffer, i]), -1;
  }
  onPartEnd() {
    const t = this.partIndexToLength[this.partIndex - 1];
    if (this.actualPartLength !== t)
      throw (0, Bo.newError)(`Expected length: ${t} differs from actual: ${this.actualPartLength}`, "ERR_DATA_SPLITTER_LENGTH_MISMATCH");
    this.actualPartLength = 0;
  }
  processPartStarted(t, r, n) {
    return this.partIndex !== 0 && this.onPartEnd(), this.processPartData(t, r, n);
  }
  processPartData(t, r, n) {
    this.actualPartLength += n - r;
    const i = this.out;
    return i.write(r === 0 && t.length === n ? t : t.slice(r, n)) ? Promise.resolve() : new Promise((s, o) => {
      i.on("error", o), i.once("drain", () => {
        i.removeListener("error", o), s();
      });
    });
  }
}
Bi.DataSplitter = lR;
var _c = {};
Object.defineProperty(_c, "__esModule", { value: !0 });
_c.executeTasksUsingMultipleRangeRequests = uR;
_c.checkIsRangesSupported = ru;
const tu = Qe, Zp = Bi, em = Qn;
function uR(e, t, r, n, i) {
  const s = (o) => {
    if (o >= t.length) {
      e.fileMetadataBuffer != null && r.write(e.fileMetadataBuffer), r.end();
      return;
    }
    const a = o + 1e3;
    fR(e, {
      tasks: t,
      start: o,
      end: Math.min(t.length, a),
      oldFileFd: n
    }, r, () => s(a), i);
  };
  return s;
}
function fR(e, t, r, n, i) {
  let s = "bytes=", o = 0;
  const a = /* @__PURE__ */ new Map(), c = [];
  for (let f = t.start; f < t.end; f++) {
    const h = t.tasks[f];
    h.kind === em.OperationKind.DOWNLOAD && (s += `${h.start}-${h.end - 1}, `, a.set(o, f), o++, c.push(h.end - h.start));
  }
  if (o <= 1) {
    const f = (h) => {
      if (h >= t.end) {
        n();
        return;
      }
      const p = t.tasks[h++];
      if (p.kind === em.OperationKind.COPY)
        (0, Zp.copyData)(p, r, t.oldFileFd, i, () => f(h));
      else {
        const y = e.createRequestOptions();
        y.headers.Range = `bytes=${p.start}-${p.end - 1}`;
        const _ = e.httpExecutor.createRequest(y, (v) => {
          ru(v, i) && (v.pipe(r, {
            end: !1
          }), v.once("end", () => f(h)));
        });
        e.httpExecutor.addErrorAndTimeoutHandlers(_, i), _.end();
      }
    };
    f(t.start);
    return;
  }
  const u = e.createRequestOptions();
  u.headers.Range = s.substring(0, s.length - 2);
  const l = e.httpExecutor.createRequest(u, (f) => {
    if (!ru(f, i))
      return;
    const h = (0, tu.safeGetHeader)(f, "content-type"), p = /^multipart\/.+?(?:; boundary=(?:(?:"(.+)")|(?:([^\s]+))))$/i.exec(h);
    if (p == null) {
      i(new Error(`Content-Type "multipart/byteranges" is expected, but got "${h}"`));
      return;
    }
    const y = new Zp.DataSplitter(r, t, a, p[1] || p[2], c, n);
    y.on("error", i), f.pipe(y), f.on("end", () => {
      setTimeout(() => {
        l.abort(), i(new Error("Response ends without calling any handlers"));
      }, 1e4);
    });
  });
  e.httpExecutor.addErrorAndTimeoutHandlers(l, i), l.end();
}
function ru(e, t) {
  if (e.statusCode >= 400)
    return t((0, tu.createHttpError)(e)), !1;
  if (e.statusCode !== 206) {
    const r = (0, tu.safeGetHeader)(e, "accept-ranges");
    if (r == null || r === "none")
      return t(new Error(`Server doesn't support Accept-Ranges (response code ${e.statusCode})`)), !1;
  }
  return !0;
}
var $c = {};
Object.defineProperty($c, "__esModule", { value: !0 });
$c.ProgressDifferentialDownloadCallbackTransform = void 0;
const dR = to;
var _i;
(function(e) {
  e[e.COPY = 0] = "COPY", e[e.DOWNLOAD = 1] = "DOWNLOAD";
})(_i || (_i = {}));
class hR extends dR.Transform {
  constructor(t, r, n) {
    super(), this.progressDifferentialDownloadInfo = t, this.cancellationToken = r, this.onProgress = n, this.start = Date.now(), this.transferred = 0, this.delta = 0, this.expectedBytes = 0, this.index = 0, this.operationType = _i.COPY, this.nextUpdate = this.start + 1e3;
  }
  _transform(t, r, n) {
    if (this.cancellationToken.cancelled) {
      n(new Error("cancelled"), null);
      return;
    }
    if (this.operationType == _i.COPY) {
      n(null, t);
      return;
    }
    this.transferred += t.length, this.delta += t.length;
    const i = Date.now();
    i >= this.nextUpdate && this.transferred !== this.expectedBytes && this.transferred !== this.progressDifferentialDownloadInfo.grandTotal && (this.nextUpdate = i + 1e3, this.onProgress({
      total: this.progressDifferentialDownloadInfo.grandTotal,
      delta: this.delta,
      transferred: this.transferred,
      percent: this.transferred / this.progressDifferentialDownloadInfo.grandTotal * 100,
      bytesPerSecond: Math.round(this.transferred / ((i - this.start) / 1e3))
    }), this.delta = 0), n(null, t);
  }
  beginFileCopy() {
    this.operationType = _i.COPY;
  }
  beginRangeDownload() {
    this.operationType = _i.DOWNLOAD, this.expectedBytes += this.progressDifferentialDownloadInfo.expectedByteCounts[this.index++];
  }
  endRangeDownload() {
    this.transferred !== this.progressDifferentialDownloadInfo.grandTotal && this.onProgress({
      total: this.progressDifferentialDownloadInfo.grandTotal,
      delta: this.delta,
      transferred: this.transferred,
      percent: this.transferred / this.progressDifferentialDownloadInfo.grandTotal * 100,
      bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
    });
  }
  // Called when we are 100% done with the connection/download
  _flush(t) {
    if (this.cancellationToken.cancelled) {
      t(new Error("cancelled"));
      return;
    }
    this.onProgress({
      total: this.progressDifferentialDownloadInfo.grandTotal,
      delta: this.delta,
      transferred: this.transferred,
      percent: 100,
      bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
    }), this.delta = 0, this.transferred = 0, t(null);
  }
}
$c.ProgressDifferentialDownloadCallbackTransform = hR;
Object.defineProperty(po, "__esModule", { value: !0 });
po.DifferentialDownloader = void 0;
const ss = Qe, vl = mn, pR = pn, mR = Bi, yR = Mi, Vo = Qn, tm = _c, gR = $c;
class vR {
  // noinspection TypeScriptAbstractClassConstructorCanBeMadeProtected
  constructor(t, r, n) {
    this.blockAwareFileInfo = t, this.httpExecutor = r, this.options = n, this.fileMetadataBuffer = null, this.logger = n.logger;
  }
  createRequestOptions() {
    const t = {
      headers: {
        ...this.options.requestHeaders,
        accept: "*/*"
      }
    };
    return (0, ss.configureRequestUrl)(this.options.newUrl, t), (0, ss.configureRequestOptions)(t), t;
  }
  doDownload(t, r) {
    if (t.version !== r.version)
      throw new Error(`version is different (${t.version} - ${r.version}), full download is required`);
    const n = this.logger, i = (0, Vo.computeOperations)(t, r, n);
    n.debug != null && n.debug(JSON.stringify(i, null, 2));
    let s = 0, o = 0;
    for (const c of i) {
      const u = c.end - c.start;
      c.kind === Vo.OperationKind.DOWNLOAD ? s += u : o += u;
    }
    const a = this.blockAwareFileInfo.size;
    if (s + o + (this.fileMetadataBuffer == null ? 0 : this.fileMetadataBuffer.length) !== a)
      throw new Error(`Internal error, size mismatch: downloadSize: ${s}, copySize: ${o}, newSize: ${a}`);
    return n.info(`Full: ${rm(a)}, To download: ${rm(s)} (${Math.round(s / (a / 100))}%)`), this.downloadFile(i);
  }
  downloadFile(t) {
    const r = [], n = () => Promise.all(r.map((i) => (0, vl.close)(i.descriptor).catch((s) => {
      this.logger.error(`cannot close file "${i.path}": ${s}`);
    })));
    return this.doDownloadFile(t, r).then(n).catch((i) => n().catch((s) => {
      try {
        this.logger.error(`cannot close files: ${s}`);
      } catch (o) {
        try {
          console.error(o);
        } catch {
        }
      }
      throw i;
    }).then(() => {
      throw i;
    }));
  }
  async doDownloadFile(t, r) {
    const n = await (0, vl.open)(this.options.oldFile, "r");
    r.push({ descriptor: n, path: this.options.oldFile });
    const i = await (0, vl.open)(this.options.newFile, "w");
    r.push({ descriptor: i, path: this.options.newFile });
    const s = (0, pR.createWriteStream)(this.options.newFile, { fd: i });
    await new Promise((o, a) => {
      const c = [];
      let u;
      if (!this.options.isUseMultipleRangeRequest && this.options.onProgress) {
        const m = [];
        let w = 0;
        for (const C of t)
          C.kind === Vo.OperationKind.DOWNLOAD && (m.push(C.end - C.start), w += C.end - C.start);
        const P = {
          expectedByteCounts: m,
          grandTotal: w
        };
        u = new gR.ProgressDifferentialDownloadCallbackTransform(P, this.options.cancellationToken, this.options.onProgress), c.push(u);
      }
      const l = new ss.DigestTransform(this.blockAwareFileInfo.sha512);
      l.isValidateOnEnd = !1, c.push(l), s.on("finish", () => {
        s.close(() => {
          r.splice(1, 1);
          try {
            l.validate();
          } catch (m) {
            a(m);
            return;
          }
          o(void 0);
        });
      }), c.push(s);
      let f = null;
      for (const m of c)
        m.on("error", a), f == null ? f = m : f = f.pipe(m);
      const h = c[0];
      let p;
      if (this.options.isUseMultipleRangeRequest) {
        p = (0, tm.executeTasksUsingMultipleRangeRequests)(this, t, h, n, a), p(0);
        return;
      }
      let y = 0, _ = null;
      this.logger.info(`Differential download: ${this.options.newUrl}`);
      const v = this.createRequestOptions();
      v.redirect = "manual", p = (m) => {
        var w, P;
        if (m >= t.length) {
          this.fileMetadataBuffer != null && h.write(this.fileMetadataBuffer), h.end();
          return;
        }
        const C = t[m++];
        if (C.kind === Vo.OperationKind.COPY) {
          u && u.beginFileCopy(), (0, mR.copyData)(C, h, n, a, () => p(m));
          return;
        }
        const L = `bytes=${C.start}-${C.end - 1}`;
        v.headers.range = L, (P = (w = this.logger) === null || w === void 0 ? void 0 : w.debug) === null || P === void 0 || P.call(w, `download range: ${L}`), u && u.beginRangeDownload();
        const W = this.httpExecutor.createRequest(v, (Y) => {
          Y.on("error", a), Y.on("aborted", () => {
            a(new Error("response has been aborted by the server"));
          }), Y.statusCode >= 400 && a((0, ss.createHttpError)(Y)), Y.pipe(h, {
            end: !1
          }), Y.once("end", () => {
            u && u.endRangeDownload(), ++y === 100 ? (y = 0, setTimeout(() => p(m), 1e3)) : p(m);
          });
        });
        W.on("redirect", (Y, ue, R) => {
          this.logger.info(`Redirect to ${_R(R)}`), _ = R, (0, ss.configureRequestUrl)(new yR.URL(_), v), W.followRedirect();
        }), this.httpExecutor.addErrorAndTimeoutHandlers(W, a), W.end();
      }, p(0);
    });
  }
  async readRemoteBytes(t, r) {
    const n = Buffer.allocUnsafe(r + 1 - t), i = this.createRequestOptions();
    i.headers.range = `bytes=${t}-${r}`;
    let s = 0;
    if (await this.request(i, (o) => {
      o.copy(n, s), s += o.length;
    }), s !== n.length)
      throw new Error(`Received data length ${s} is not equal to expected ${n.length}`);
    return n;
  }
  request(t, r) {
    return new Promise((n, i) => {
      const s = this.httpExecutor.createRequest(t, (o) => {
        (0, tm.checkIsRangesSupported)(o, i) && (o.on("error", i), o.on("aborted", () => {
          i(new Error("response has been aborted by the server"));
        }), o.on("data", r), o.on("end", () => n()));
      });
      this.httpExecutor.addErrorAndTimeoutHandlers(s, i), s.end();
    });
  }
}
po.DifferentialDownloader = vR;
function rm(e, t = " KB") {
  return new Intl.NumberFormat("en").format((e / 1024).toFixed(2)) + t;
}
function _R(e) {
  const t = e.indexOf("?");
  return t < 0 ? e : e.substring(0, t);
}
Object.defineProperty(vc, "__esModule", { value: !0 });
vc.GenericDifferentialDownloader = void 0;
const $R = po;
class wR extends $R.DifferentialDownloader {
  download(t, r) {
    return this.doDownload(t, r);
  }
}
vc.GenericDifferentialDownloader = wR;
var yn = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.UpdaterSignal = e.UPDATE_DOWNLOADED = e.DOWNLOAD_PROGRESS = e.CancellationToken = void 0, e.addHandler = n;
  const t = Qe;
  Object.defineProperty(e, "CancellationToken", { enumerable: !0, get: function() {
    return t.CancellationToken;
  } }), e.DOWNLOAD_PROGRESS = "download-progress", e.UPDATE_DOWNLOADED = "update-downloaded";
  class r {
    constructor(s) {
      this.emitter = s;
    }
    /**
     * Emitted when an authenticating proxy is [asking for user credentials](https://github.com/electron/electron/blob/master/docs/api/client-request.md#event-login).
     */
    login(s) {
      n(this.emitter, "login", s);
    }
    progress(s) {
      n(this.emitter, e.DOWNLOAD_PROGRESS, s);
    }
    updateDownloaded(s) {
      n(this.emitter, e.UPDATE_DOWNLOADED, s);
    }
    updateCancelled(s) {
      n(this.emitter, "update-cancelled", s);
    }
  }
  e.UpdaterSignal = r;
  function n(i, s, o) {
    i.on(s, o);
  }
})(yn);
Object.defineProperty(ln, "__esModule", { value: !0 });
ln.NoOpLogger = ln.AppUpdater = void 0;
const gt = Qe, ER = no, SR = Xa, bR = Qy, si = mn, PR = st, _l = ac, An = we, kn = Ju, nm = fo, TR = hc, im = Q0, AR = ho, $l = pc, NR = eg, OR = Gt, RR = vc, oi = yn;
class Qu extends bR.EventEmitter {
  /**
   * Get the update channel. Doesn't return `channel` from the update configuration, only if was previously set.
   */
  get channel() {
    return this._channel;
  }
  /**
   * Set the update channel. Overrides `channel` in the update configuration.
   *
   * `allowDowngrade` will be automatically set to `true`. If this behavior is not suitable for you, simple set `allowDowngrade` explicitly after.
   */
  set channel(t) {
    if (this._channel != null) {
      if (typeof t != "string")
        throw (0, gt.newError)(`Channel must be a string, but got: ${t}`, "ERR_UPDATER_INVALID_CHANNEL");
      if (t.length === 0)
        throw (0, gt.newError)("Channel must be not an empty string", "ERR_UPDATER_INVALID_CHANNEL");
    }
    this._channel = t, this.allowDowngrade = !0;
  }
  /**
   *  Shortcut for explicitly adding auth tokens to request headers
   */
  addAuthHeader(t) {
    this.requestHeaders = Object.assign({}, this.requestHeaders, {
      authorization: t
    });
  }
  // noinspection JSMethodCanBeStatic,JSUnusedGlobalSymbols
  get netSession() {
    return (0, im.getNetSession)();
  }
  /**
   * The logger. You can pass [electron-log](https://github.com/megahertz/electron-log), [winston](https://github.com/winstonjs/winston) or another logger with the following interface: `{ info(), warn(), error() }`.
   * Set it to `null` if you would like to disable a logging feature.
   */
  get logger() {
    return this._logger;
  }
  set logger(t) {
    this._logger = t ?? new ov();
  }
  // noinspection JSUnusedGlobalSymbols
  /**
   * test only
   * @private
   */
  set updateConfigPath(t) {
    this.clientPromise = null, this._appUpdateConfigPath = t, this.configOnDisk = new _l.Lazy(() => this.loadUpdateConfig());
  }
  /**
   * Allows developer to override default logic for determining if an update is supported.
   * The default logic compares the `UpdateInfo` minimum system version against the `os.release()` with `semver` package
   */
  get isUpdateSupported() {
    return this._isUpdateSupported;
  }
  set isUpdateSupported(t) {
    t && (this._isUpdateSupported = t);
  }
  constructor(t, r) {
    super(), this.autoDownload = !0, this.autoInstallOnAppQuit = !0, this.autoRunAppAfterInstall = !0, this.allowPrerelease = !1, this.fullChangelog = !1, this.allowDowngrade = !1, this.disableWebInstaller = !1, this.disableDifferentialDownload = !1, this.forceDevUpdateConfig = !1, this._channel = null, this.downloadedUpdateHelper = null, this.requestHeaders = null, this._logger = console, this.signals = new oi.UpdaterSignal(this), this._appUpdateConfigPath = null, this._isUpdateSupported = (s) => this.checkIfUpdateSupported(s), this.clientPromise = null, this.stagingUserIdPromise = new _l.Lazy(() => this.getOrCreateStagingUserId()), this.configOnDisk = new _l.Lazy(() => this.loadUpdateConfig()), this.checkForUpdatesPromise = null, this.downloadPromise = null, this.updateInfoAndProvider = null, this._testOnlyOptions = null, this.on("error", (s) => {
      this._logger.error(`Error: ${s.stack || s.message}`);
    }), r == null ? (this.app = new TR.ElectronAppAdapter(), this.httpExecutor = new im.ElectronHttpExecutor((s, o) => this.emit("login", s, o))) : (this.app = r, this.httpExecutor = null);
    const n = this.app.version, i = (0, kn.parse)(n);
    if (i == null)
      throw (0, gt.newError)(`App version is not a valid semver version: "${n}"`, "ERR_UPDATER_INVALID_VERSION");
    this.currentVersion = i, this.allowPrerelease = CR(i), t != null && (this.setFeedURL(t), typeof t != "string" && t.requestHeaders && (this.requestHeaders = t.requestHeaders));
  }
  //noinspection JSMethodCanBeStatic,JSUnusedGlobalSymbols
  getFeedURL() {
    return "Deprecated. Do not use it.";
  }
  /**
   * Configure update provider. If value is `string`, [GenericServerOptions](./publish.md#genericserveroptions) will be set with value as `url`.
   * @param options If you want to override configuration in the `app-update.yml`.
   */
  setFeedURL(t) {
    const r = this.createProviderRuntimeOptions();
    let n;
    typeof t == "string" ? n = new AR.GenericProvider({ provider: "generic", url: t }, this, {
      ...r,
      isUseMultipleRangeRequest: (0, $l.isUrlProbablySupportMultiRangeRequests)(t)
    }) : n = (0, $l.createClient)(t, this, r), this.clientPromise = Promise.resolve(n);
  }
  /**
   * Asks the server whether there is an update.
   * @returns null if the updater is disabled, otherwise info about the latest version
   */
  checkForUpdates() {
    if (!this.isUpdaterActive())
      return Promise.resolve(null);
    let t = this.checkForUpdatesPromise;
    if (t != null)
      return this._logger.info("Checking for update (already in progress)"), t;
    const r = () => this.checkForUpdatesPromise = null;
    return this._logger.info("Checking for update"), t = this.doCheckForUpdates().then((n) => (r(), n)).catch((n) => {
      throw r(), this.emit("error", n, `Cannot check for updates: ${(n.stack || n).toString()}`), n;
    }), this.checkForUpdatesPromise = t, t;
  }
  isUpdaterActive() {
    return this.app.isPackaged || this.forceDevUpdateConfig ? !0 : (this._logger.info("Skip checkForUpdates because application is not packed and dev update config is not forced"), !1);
  }
  // noinspection JSUnusedGlobalSymbols
  checkForUpdatesAndNotify(t) {
    return this.checkForUpdates().then((r) => r != null && r.downloadPromise ? (r.downloadPromise.then(() => {
      const n = Qu.formatDownloadNotification(r.updateInfo.version, this.app.name, t);
      new Cr.Notification(n).show();
    }), r) : (this._logger.debug != null && this._logger.debug("checkForUpdatesAndNotify called, downloadPromise is null"), r));
  }
  static formatDownloadNotification(t, r, n) {
    return n == null && (n = {
      title: "A new update is ready to install",
      body: "{appName} version {version} has been downloaded and will be automatically installed on exit"
    }), n = {
      title: n.title.replace("{appName}", r).replace("{version}", t),
      body: n.body.replace("{appName}", r).replace("{version}", t)
    }, n;
  }
  async isStagingMatch(t) {
    const r = t.stagingPercentage;
    let n = r;
    if (n == null)
      return !0;
    if (n = parseInt(n, 10), isNaN(n))
      return this._logger.warn(`Staging percentage is NaN: ${r}`), !0;
    n = n / 100;
    const i = await this.stagingUserIdPromise.value, o = gt.UUID.parse(i).readUInt32BE(12) / 4294967295;
    return this._logger.info(`Staging percentage: ${n}, percentage: ${o}, user id: ${i}`), o < n;
  }
  computeFinalHeaders(t) {
    return this.requestHeaders != null && Object.assign(t, this.requestHeaders), t;
  }
  async isUpdateAvailable(t) {
    const r = (0, kn.parse)(t.version);
    if (r == null)
      throw (0, gt.newError)(`This file could not be downloaded, or the latest version (from update server) does not have a valid semver version: "${t.version}"`, "ERR_UPDATER_INVALID_VERSION");
    const n = this.currentVersion;
    if ((0, kn.eq)(r, n) || !await Promise.resolve(this.isUpdateSupported(t)) || !await this.isStagingMatch(t))
      return !1;
    const s = (0, kn.gt)(r, n), o = (0, kn.lt)(r, n);
    return s ? !0 : this.allowDowngrade && o;
  }
  checkIfUpdateSupported(t) {
    const r = t == null ? void 0 : t.minimumSystemVersion, n = (0, SR.release)();
    if (r)
      try {
        if ((0, kn.lt)(n, r))
          return this._logger.info(`Current OS version ${n} is less than the minimum OS version required ${r} for version ${n}`), !1;
      } catch (i) {
        this._logger.warn(`Failed to compare current OS version(${n}) with minimum OS version(${r}): ${(i.message || i).toString()}`);
      }
    return !0;
  }
  async getUpdateInfoAndProvider() {
    await this.app.whenReady(), this.clientPromise == null && (this.clientPromise = this.configOnDisk.value.then((n) => (0, $l.createClient)(n, this, this.createProviderRuntimeOptions())));
    const t = await this.clientPromise, r = await this.stagingUserIdPromise.value;
    return t.setRequestHeaders(this.computeFinalHeaders({ "x-user-staging-id": r })), {
      info: await t.getLatestVersion(),
      provider: t
    };
  }
  createProviderRuntimeOptions() {
    return {
      isUseMultipleRangeRequest: !0,
      platform: this._testOnlyOptions == null ? process.platform : this._testOnlyOptions.platform,
      executor: this.httpExecutor
    };
  }
  async doCheckForUpdates() {
    this.emit("checking-for-update");
    const t = await this.getUpdateInfoAndProvider(), r = t.info;
    if (!await this.isUpdateAvailable(r))
      return this._logger.info(`Update for version ${this.currentVersion.format()} is not available (latest version: ${r.version}, downgrade is ${this.allowDowngrade ? "allowed" : "disallowed"}).`), this.emit("update-not-available", r), {
        isUpdateAvailable: !1,
        versionInfo: r,
        updateInfo: r
      };
    this.updateInfoAndProvider = t, this.onUpdateAvailable(r);
    const n = new gt.CancellationToken();
    return {
      isUpdateAvailable: !0,
      versionInfo: r,
      updateInfo: r,
      cancellationToken: n,
      downloadPromise: this.autoDownload ? this.downloadUpdate(n) : null
    };
  }
  onUpdateAvailable(t) {
    this._logger.info(`Found version ${t.version} (url: ${(0, gt.asArray)(t.files).map((r) => r.url).join(", ")})`), this.emit("update-available", t);
  }
  /**
   * Start downloading update manually. You can use this method if `autoDownload` option is set to `false`.
   * @returns {Promise<Array<string>>} Paths to downloaded files.
   */
  downloadUpdate(t = new gt.CancellationToken()) {
    const r = this.updateInfoAndProvider;
    if (r == null) {
      const i = new Error("Please check update first");
      return this.dispatchError(i), Promise.reject(i);
    }
    if (this.downloadPromise != null)
      return this._logger.info("Downloading update (already in progress)"), this.downloadPromise;
    this._logger.info(`Downloading update from ${(0, gt.asArray)(r.info.files).map((i) => i.url).join(", ")}`);
    const n = (i) => {
      if (!(i instanceof gt.CancellationError))
        try {
          this.dispatchError(i);
        } catch (s) {
          this._logger.warn(`Cannot dispatch error event: ${s.stack || s}`);
        }
      return i;
    };
    return this.downloadPromise = this.doDownloadUpdate({
      updateInfoAndProvider: r,
      requestHeaders: this.computeRequestHeaders(r.provider),
      cancellationToken: t,
      disableWebInstaller: this.disableWebInstaller,
      disableDifferentialDownload: this.disableDifferentialDownload
    }).catch((i) => {
      throw n(i);
    }).finally(() => {
      this.downloadPromise = null;
    }), this.downloadPromise;
  }
  dispatchError(t) {
    this.emit("error", t, (t.stack || t).toString());
  }
  dispatchUpdateDownloaded(t) {
    this.emit(oi.UPDATE_DOWNLOADED, t);
  }
  async loadUpdateConfig() {
    return this._appUpdateConfigPath == null && (this._appUpdateConfigPath = this.app.appUpdateConfigPath), (0, PR.load)(await (0, si.readFile)(this._appUpdateConfigPath, "utf-8"));
  }
  computeRequestHeaders(t) {
    const r = t.fileExtraDownloadHeaders;
    if (r != null) {
      const n = this.requestHeaders;
      return n == null ? r : {
        ...r,
        ...n
      };
    }
    return this.computeFinalHeaders({ accept: "*/*" });
  }
  async getOrCreateStagingUserId() {
    const t = An.join(this.app.userDataPath, ".updaterId");
    try {
      const n = await (0, si.readFile)(t, "utf-8");
      if (gt.UUID.check(n))
        return n;
      this._logger.warn(`Staging user id file exists, but content was invalid: ${n}`);
    } catch (n) {
      n.code !== "ENOENT" && this._logger.warn(`Couldn't read staging user ID, creating a blank one: ${n}`);
    }
    const r = gt.UUID.v5((0, ER.randomBytes)(4096), gt.UUID.OID);
    this._logger.info(`Generated new staging user ID: ${r}`);
    try {
      await (0, si.outputFile)(t, r);
    } catch (n) {
      this._logger.warn(`Couldn't write out staging user ID: ${n}`);
    }
    return r;
  }
  /** @internal */
  get isAddNoCacheQuery() {
    const t = this.requestHeaders;
    if (t == null)
      return !0;
    for (const r of Object.keys(t)) {
      const n = r.toLowerCase();
      if (n === "authorization" || n === "private-token")
        return !1;
    }
    return !0;
  }
  async getOrCreateDownloadHelper() {
    let t = this.downloadedUpdateHelper;
    if (t == null) {
      const r = (await this.configOnDisk.value).updaterCacheDirName, n = this._logger;
      r == null && n.error("updaterCacheDirName is not specified in app-update.yml Was app build using at least electron-builder 20.34.0?");
      const i = An.join(this.app.baseCachePath, r || this.app.name);
      n.debug != null && n.debug(`updater cache dir: ${i}`), t = new nm.DownloadedUpdateHelper(i), this.downloadedUpdateHelper = t;
    }
    return t;
  }
  async executeDownload(t) {
    const r = t.fileInfo, n = {
      headers: t.downloadUpdateOptions.requestHeaders,
      cancellationToken: t.downloadUpdateOptions.cancellationToken,
      sha2: r.info.sha2,
      sha512: r.info.sha512
    };
    this.listenerCount(oi.DOWNLOAD_PROGRESS) > 0 && (n.onProgress = (w) => this.emit(oi.DOWNLOAD_PROGRESS, w));
    const i = t.downloadUpdateOptions.updateInfoAndProvider.info, s = i.version, o = r.packageInfo;
    function a() {
      const w = decodeURIComponent(t.fileInfo.url.pathname);
      return w.endsWith(`.${t.fileExtension}`) ? An.basename(w) : t.fileInfo.info.url;
    }
    const c = await this.getOrCreateDownloadHelper(), u = c.cacheDirForPendingUpdate;
    await (0, si.mkdir)(u, { recursive: !0 });
    const l = a();
    let f = An.join(u, l);
    const h = o == null ? null : An.join(u, `package-${s}${An.extname(o.path) || ".7z"}`), p = async (w) => (await c.setDownloadedFile(f, h, i, r, l, w), await t.done({
      ...i,
      downloadedFile: f
    }), h == null ? [f] : [f, h]), y = this._logger, _ = await c.validateDownloadedPath(f, i, r, y);
    if (_ != null)
      return f = _, await p(!1);
    const v = async () => (await c.clear().catch(() => {
    }), await (0, si.unlink)(f).catch(() => {
    })), m = await (0, nm.createTempUpdateFile)(`temp-${l}`, u, y);
    try {
      await t.task(m, n, h, v), await (0, gt.retry)(() => (0, si.rename)(m, f), 60, 500, 0, 0, (w) => w instanceof Error && /^EBUSY:/.test(w.message));
    } catch (w) {
      throw await v(), w instanceof gt.CancellationError && (y.info("cancelled"), this.emit("update-cancelled", i)), w;
    }
    return y.info(`New version ${s} has been downloaded to ${f}`), await p(!0);
  }
  async differentialDownloadInstaller(t, r, n, i, s) {
    try {
      if (this._testOnlyOptions != null && !this._testOnlyOptions.isUseDifferentialDownload)
        return !0;
      const o = (0, OR.blockmapFiles)(t.url, this.app.version, r.updateInfoAndProvider.info.version);
      this._logger.info(`Download block maps (old: "${o[0]}", new: ${o[1]})`);
      const a = async (l) => {
        const f = await this.httpExecutor.downloadToBuffer(l, {
          headers: r.requestHeaders,
          cancellationToken: r.cancellationToken
        });
        if (f == null || f.length === 0)
          throw new Error(`Blockmap "${l.href}" is empty`);
        try {
          return JSON.parse((0, NR.gunzipSync)(f).toString());
        } catch (h) {
          throw new Error(`Cannot parse blockmap "${l.href}", error: ${h}`);
        }
      }, c = {
        newUrl: t.url,
        oldFile: An.join(this.downloadedUpdateHelper.cacheDir, s),
        logger: this._logger,
        newFile: n,
        isUseMultipleRangeRequest: i.isUseMultipleRangeRequest,
        requestHeaders: r.requestHeaders,
        cancellationToken: r.cancellationToken
      };
      this.listenerCount(oi.DOWNLOAD_PROGRESS) > 0 && (c.onProgress = (l) => this.emit(oi.DOWNLOAD_PROGRESS, l));
      const u = await Promise.all(o.map((l) => a(l)));
      return await new RR.GenericDifferentialDownloader(t.info, this.httpExecutor, c).download(u[0], u[1]), !1;
    } catch (o) {
      if (this._logger.error(`Cannot download differentially, fallback to full download: ${o.stack || o}`), this._testOnlyOptions != null)
        throw o;
      return !0;
    }
  }
}
ln.AppUpdater = Qu;
function CR(e) {
  const t = (0, kn.prerelease)(e);
  return t != null && t.length > 0;
}
class ov {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  info(t) {
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  warn(t) {
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  error(t) {
  }
}
ln.NoOpLogger = ov;
Object.defineProperty(Fr, "__esModule", { value: !0 });
Fr.BaseUpdater = void 0;
const sm = ro, IR = ln;
class kR extends IR.AppUpdater {
  constructor(t, r) {
    super(t, r), this.quitAndInstallCalled = !1, this.quitHandlerAdded = !1;
  }
  quitAndInstall(t = !1, r = !1) {
    this._logger.info("Install on explicit quitAndInstall"), this.install(t, t ? r : this.autoRunAppAfterInstall) ? setImmediate(() => {
      Cr.autoUpdater.emit("before-quit-for-update"), this.app.quit();
    }) : this.quitAndInstallCalled = !1;
  }
  executeDownload(t) {
    return super.executeDownload({
      ...t,
      done: (r) => (this.dispatchUpdateDownloaded(r), this.addQuitHandler(), Promise.resolve())
    });
  }
  get installerPath() {
    return this.downloadedUpdateHelper == null ? null : this.downloadedUpdateHelper.file;
  }
  // must be sync (because quit even handler is not async)
  install(t = !1, r = !1) {
    if (this.quitAndInstallCalled)
      return this._logger.warn("install call ignored: quitAndInstallCalled is set to true"), !1;
    const n = this.downloadedUpdateHelper, i = this.installerPath, s = n == null ? null : n.downloadedFileInfo;
    if (i == null || s == null)
      return this.dispatchError(new Error("No valid update available, can't quit and install")), !1;
    this.quitAndInstallCalled = !0;
    try {
      return this._logger.info(`Install: isSilent: ${t}, isForceRunAfter: ${r}`), this.doInstall({
        isSilent: t,
        isForceRunAfter: r,
        isAdminRightsRequired: s.isAdminRightsRequired
      });
    } catch (o) {
      return this.dispatchError(o), !1;
    }
  }
  addQuitHandler() {
    this.quitHandlerAdded || !this.autoInstallOnAppQuit || (this.quitHandlerAdded = !0, this.app.onQuit((t) => {
      if (this.quitAndInstallCalled) {
        this._logger.info("Update installer has already been triggered. Quitting application.");
        return;
      }
      if (!this.autoInstallOnAppQuit) {
        this._logger.info("Update will not be installed on quit because autoInstallOnAppQuit is set to false.");
        return;
      }
      if (t !== 0) {
        this._logger.info(`Update will be not installed on quit because application is quitting with exit code ${t}`);
        return;
      }
      this._logger.info("Auto install update on quit"), this.install(!0, !1);
    }));
  }
  wrapSudo() {
    const { name: t } = this.app, r = `"${t} would like to update"`, n = this.spawnSyncLog("which gksudo || which kdesudo || which pkexec || which beesu"), i = [n];
    return /kdesudo/i.test(n) ? (i.push("--comment", r), i.push("-c")) : /gksudo/i.test(n) ? i.push("--message", r) : /pkexec/i.test(n) && i.push("--disable-internal-agent"), i.join(" ");
  }
  spawnSyncLog(t, r = [], n = {}) {
    this._logger.info(`Executing: ${t} with args: ${r}`);
    const i = (0, sm.spawnSync)(t, r, {
      env: { ...process.env, ...n },
      encoding: "utf-8",
      shell: !0
    }), { error: s, status: o, stdout: a, stderr: c } = i;
    if (s != null)
      throw this._logger.error(c), s;
    if (o != null && o !== 0)
      throw this._logger.error(c), new Error(`Command ${t} exited with code ${o}`);
    return a.trim();
  }
  /**
   * This handles both node 8 and node 10 way of emitting error when spawning a process
   *   - node 8: Throws the error
   *   - node 10: Emit the error(Need to listen with on)
   */
  // https://github.com/electron-userland/electron-builder/issues/1129
  // Node 8 sends errors: https://nodejs.org/dist/latest-v8.x/docs/api/errors.html#errors_common_system_errors
  async spawnLog(t, r = [], n = void 0, i = "ignore") {
    return this._logger.info(`Executing: ${t} with args: ${r}`), new Promise((s, o) => {
      try {
        const a = { stdio: i, env: n, detached: !0 }, c = (0, sm.spawn)(t, r, a);
        c.on("error", (u) => {
          o(u);
        }), c.unref(), c.pid !== void 0 && s(!0);
      } catch (a) {
        o(a);
      }
    });
  }
}
Fr.BaseUpdater = kR;
var Bs = {}, mo = {};
Object.defineProperty(mo, "__esModule", { value: !0 });
mo.FileWithEmbeddedBlockMapDifferentialDownloader = void 0;
const ai = mn, DR = po, FR = eg;
class jR extends DR.DifferentialDownloader {
  async download() {
    const t = this.blockAwareFileInfo, r = t.size, n = r - (t.blockMapSize + 4);
    this.fileMetadataBuffer = await this.readRemoteBytes(n, r - 1);
    const i = av(this.fileMetadataBuffer.slice(0, this.fileMetadataBuffer.length - 4));
    await this.doDownload(await LR(this.options.oldFile), i);
  }
}
mo.FileWithEmbeddedBlockMapDifferentialDownloader = jR;
function av(e) {
  return JSON.parse((0, FR.inflateRawSync)(e).toString());
}
async function LR(e) {
  const t = await (0, ai.open)(e, "r");
  try {
    const r = (await (0, ai.fstat)(t)).size, n = Buffer.allocUnsafe(4);
    await (0, ai.read)(t, n, 0, n.length, r - n.length);
    const i = Buffer.allocUnsafe(n.readUInt32BE(0));
    return await (0, ai.read)(t, i, 0, i.length, r - n.length - i.length), await (0, ai.close)(t), av(i);
  } catch (r) {
    throw await (0, ai.close)(t), r;
  }
}
Object.defineProperty(Bs, "__esModule", { value: !0 });
Bs.AppImageUpdater = void 0;
const om = Qe, am = ro, MR = mn, UR = pn, os = we, xR = Fr, qR = mo, BR = Ke, cm = yn;
class VR extends xR.BaseUpdater {
  constructor(t, r) {
    super(t, r);
  }
  isUpdaterActive() {
    return process.env.APPIMAGE == null ? (process.env.SNAP == null ? this._logger.warn("APPIMAGE env is not defined, current application is not an AppImage") : this._logger.info("SNAP env is defined, updater is disabled"), !1) : super.isUpdaterActive();
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, BR.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "AppImage", ["rpm", "deb", "pacman"]);
    return this.executeDownload({
      fileExtension: "AppImage",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        const o = process.env.APPIMAGE;
        if (o == null)
          throw (0, om.newError)("APPIMAGE env is not defined", "ERR_UPDATER_OLD_FILE_NOT_FOUND");
        (t.disableDifferentialDownload || await this.downloadDifferential(n, o, i, r, t)) && await this.httpExecutor.download(n.url, i, s), await (0, MR.chmod)(i, 493);
      }
    });
  }
  async downloadDifferential(t, r, n, i, s) {
    try {
      const o = {
        newUrl: t.url,
        oldFile: r,
        logger: this._logger,
        newFile: n,
        isUseMultipleRangeRequest: i.isUseMultipleRangeRequest,
        requestHeaders: s.requestHeaders,
        cancellationToken: s.cancellationToken
      };
      return this.listenerCount(cm.DOWNLOAD_PROGRESS) > 0 && (o.onProgress = (a) => this.emit(cm.DOWNLOAD_PROGRESS, a)), await new qR.FileWithEmbeddedBlockMapDifferentialDownloader(t.info, this.httpExecutor, o).download(), !1;
    } catch (o) {
      return this._logger.error(`Cannot download differentially, fallback to full download: ${o.stack || o}`), process.platform === "linux";
    }
  }
  doInstall(t) {
    const r = process.env.APPIMAGE;
    if (r == null)
      throw (0, om.newError)("APPIMAGE env is not defined", "ERR_UPDATER_OLD_FILE_NOT_FOUND");
    (0, UR.unlinkSync)(r);
    let n;
    const i = os.basename(r), s = this.installerPath;
    if (s == null)
      return this.dispatchError(new Error("No valid update available, can't quit and install")), !1;
    os.basename(s) === i || !/\d+\.\d+\.\d+/.test(i) ? n = r : n = os.join(os.dirname(r), os.basename(s)), (0, am.execFileSync)("mv", ["-f", s, n]), n !== r && this.emit("appimage-filename-updated", n);
    const o = {
      ...process.env,
      APPIMAGE_SILENT_INSTALL: "true"
    };
    return t.isForceRunAfter ? this.spawnLog(n, [], o) : (o.APPIMAGE_EXIT_AFTER_INSTALL = "true", (0, am.execFileSync)(n, [], { env: o })), !0;
  }
}
Bs.AppImageUpdater = VR;
var Vs = {};
Object.defineProperty(Vs, "__esModule", { value: !0 });
Vs.DebUpdater = void 0;
const HR = Fr, GR = Ke, lm = yn;
class zR extends HR.BaseUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, GR.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "deb", ["AppImage", "rpm", "pacman"]);
    return this.executeDownload({
      fileExtension: "deb",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        this.listenerCount(lm.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(lm.DOWNLOAD_PROGRESS, o)), await this.httpExecutor.download(n.url, i, s);
      }
    });
  }
  get installerPath() {
    var t, r;
    return (r = (t = super.installerPath) === null || t === void 0 ? void 0 : t.replace(/ /g, "\\ ")) !== null && r !== void 0 ? r : null;
  }
  doInstall(t) {
    const r = this.wrapSudo(), n = /pkexec/i.test(r) ? "" : '"', i = this.installerPath;
    if (i == null)
      return this.dispatchError(new Error("No valid update available, can't quit and install")), !1;
    const s = ["dpkg", "-i", i, "||", "apt-get", "install", "-f", "-y"];
    return this.spawnSyncLog(r, [`${n}/bin/bash`, "-c", `'${s.join(" ")}'${n}`]), t.isForceRunAfter && this.app.relaunch(), !0;
  }
}
Vs.DebUpdater = zR;
var Hs = {};
Object.defineProperty(Hs, "__esModule", { value: !0 });
Hs.PacmanUpdater = void 0;
const KR = Fr, um = yn, WR = Ke;
class YR extends KR.BaseUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, WR.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "pacman", ["AppImage", "deb", "rpm"]);
    return this.executeDownload({
      fileExtension: "pacman",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        this.listenerCount(um.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(um.DOWNLOAD_PROGRESS, o)), await this.httpExecutor.download(n.url, i, s);
      }
    });
  }
  get installerPath() {
    var t, r;
    return (r = (t = super.installerPath) === null || t === void 0 ? void 0 : t.replace(/ /g, "\\ ")) !== null && r !== void 0 ? r : null;
  }
  doInstall(t) {
    const r = this.wrapSudo(), n = /pkexec/i.test(r) ? "" : '"', i = this.installerPath;
    if (i == null)
      return this.dispatchError(new Error("No valid update available, can't quit and install")), !1;
    const s = ["pacman", "-U", "--noconfirm", i];
    return this.spawnSyncLog(r, [`${n}/bin/bash`, "-c", `'${s.join(" ")}'${n}`]), t.isForceRunAfter && this.app.relaunch(), !0;
  }
}
Hs.PacmanUpdater = YR;
var Gs = {};
Object.defineProperty(Gs, "__esModule", { value: !0 });
Gs.RpmUpdater = void 0;
const JR = Fr, fm = yn, XR = Ke;
class QR extends JR.BaseUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, XR.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "rpm", ["AppImage", "deb", "pacman"]);
    return this.executeDownload({
      fileExtension: "rpm",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        this.listenerCount(fm.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(fm.DOWNLOAD_PROGRESS, o)), await this.httpExecutor.download(n.url, i, s);
      }
    });
  }
  get installerPath() {
    var t, r;
    return (r = (t = super.installerPath) === null || t === void 0 ? void 0 : t.replace(/ /g, "\\ ")) !== null && r !== void 0 ? r : null;
  }
  doInstall(t) {
    const r = this.wrapSudo(), n = /pkexec/i.test(r) ? "" : '"', i = this.spawnSyncLog("which zypper"), s = this.installerPath;
    if (s == null)
      return this.dispatchError(new Error("No valid update available, can't quit and install")), !1;
    let o;
    return i ? o = [i, "--no-refresh", "install", "--allow-unsigned-rpm", "-y", "-f", s] : o = [this.spawnSyncLog("which dnf || which yum"), "-y", "install", s], this.spawnSyncLog(r, [`${n}/bin/bash`, "-c", `'${o.join(" ")}'${n}`]), t.isForceRunAfter && this.app.relaunch(), !0;
  }
}
Gs.RpmUpdater = QR;
var zs = {};
Object.defineProperty(zs, "__esModule", { value: !0 });
zs.MacUpdater = void 0;
const dm = Qe, wl = mn, ZR = pn, hm = we, eC = Bw, tC = ln, rC = Ke, pm = ro, mm = no;
class nC extends tC.AppUpdater {
  constructor(t, r) {
    super(t, r), this.nativeUpdater = Cr.autoUpdater, this.squirrelDownloadedUpdate = !1, this.nativeUpdater.on("error", (n) => {
      this._logger.warn(n), this.emit("error", n);
    }), this.nativeUpdater.on("update-downloaded", () => {
      this.squirrelDownloadedUpdate = !0, this.debug("nativeUpdater.update-downloaded");
    });
  }
  debug(t) {
    this._logger.debug != null && this._logger.debug(t);
  }
  closeServerIfExists() {
    this.server && (this.debug("Closing proxy server"), this.server.close((t) => {
      t && this.debug("proxy server wasn't already open, probably attempted closing again as a safety check before quit");
    }));
  }
  async doDownloadUpdate(t) {
    let r = t.updateInfoAndProvider.provider.resolveFiles(t.updateInfoAndProvider.info);
    const n = this._logger, i = "sysctl.proc_translated";
    let s = !1;
    try {
      this.debug("Checking for macOS Rosetta environment"), s = (0, pm.execFileSync)("sysctl", [i], { encoding: "utf8" }).includes(`${i}: 1`), n.info(`Checked for macOS Rosetta environment (isRosetta=${s})`);
    } catch (f) {
      n.warn(`sysctl shell command to check for macOS Rosetta environment failed: ${f}`);
    }
    let o = !1;
    try {
      this.debug("Checking for arm64 in uname");
      const h = (0, pm.execFileSync)("uname", ["-a"], { encoding: "utf8" }).includes("ARM");
      n.info(`Checked 'uname -a': arm64=${h}`), o = o || h;
    } catch (f) {
      n.warn(`uname shell command to check for arm64 failed: ${f}`);
    }
    o = o || process.arch === "arm64" || s;
    const a = (f) => {
      var h;
      return f.url.pathname.includes("arm64") || ((h = f.info.url) === null || h === void 0 ? void 0 : h.includes("arm64"));
    };
    o && r.some(a) ? r = r.filter((f) => o === a(f)) : r = r.filter((f) => !a(f));
    const c = (0, rC.findFile)(r, "zip", ["pkg", "dmg"]);
    if (c == null)
      throw (0, dm.newError)(`ZIP file not provided: ${(0, dm.safeStringifyJson)(r)}`, "ERR_UPDATER_ZIP_FILE_NOT_FOUND");
    const u = t.updateInfoAndProvider.provider, l = "update.zip";
    return this.executeDownload({
      fileExtension: "zip",
      fileInfo: c,
      downloadUpdateOptions: t,
      task: async (f, h) => {
        const p = hm.join(this.downloadedUpdateHelper.cacheDir, l), y = () => (0, wl.pathExistsSync)(p) ? !t.disableDifferentialDownload : (n.info("Unable to locate previous update.zip for differential download (is this first install?), falling back to full download"), !1);
        let _ = !0;
        y() && (_ = await this.differentialDownloadInstaller(c, t, f, u, l)), _ && await this.httpExecutor.download(c.url, f, h);
      },
      done: async (f) => {
        if (!t.disableDifferentialDownload)
          try {
            const h = hm.join(this.downloadedUpdateHelper.cacheDir, l);
            await (0, wl.copyFile)(f.downloadedFile, h);
          } catch (h) {
            this._logger.warn(`Unable to copy file for caching for future differential downloads: ${h.message}`);
          }
        return this.updateDownloaded(c, f);
      }
    });
  }
  async updateDownloaded(t, r) {
    var n;
    const i = r.downloadedFile, s = (n = t.info.size) !== null && n !== void 0 ? n : (await (0, wl.stat)(i)).size, o = this._logger, a = `fileToProxy=${t.url.href}`;
    this.closeServerIfExists(), this.debug(`Creating proxy server for native Squirrel.Mac (${a})`), this.server = (0, eC.createServer)(), this.debug(`Proxy server for native Squirrel.Mac is created (${a})`), this.server.on("close", () => {
      o.info(`Proxy server for native Squirrel.Mac is closed (${a})`);
    });
    const c = (u) => {
      const l = u.address();
      return typeof l == "string" ? l : `http://127.0.0.1:${l == null ? void 0 : l.port}`;
    };
    return await new Promise((u, l) => {
      const f = (0, mm.randomBytes)(64).toString("base64").replace(/\//g, "_").replace(/\+/g, "-"), h = Buffer.from(`autoupdater:${f}`, "ascii"), p = `/${(0, mm.randomBytes)(64).toString("hex")}.zip`;
      this.server.on("request", (y, _) => {
        const v = y.url;
        if (o.info(`${v} requested`), v === "/") {
          if (!y.headers.authorization || y.headers.authorization.indexOf("Basic ") === -1) {
            _.statusCode = 401, _.statusMessage = "Invalid Authentication Credentials", _.end(), o.warn("No authenthication info");
            return;
          }
          const P = y.headers.authorization.split(" ")[1], C = Buffer.from(P, "base64").toString("ascii"), [L, W] = C.split(":");
          if (L !== "autoupdater" || W !== f) {
            _.statusCode = 401, _.statusMessage = "Invalid Authentication Credentials", _.end(), o.warn("Invalid authenthication credentials");
            return;
          }
          const Y = Buffer.from(`{ "url": "${c(this.server)}${p}" }`);
          _.writeHead(200, { "Content-Type": "application/json", "Content-Length": Y.length }), _.end(Y);
          return;
        }
        if (!v.startsWith(p)) {
          o.warn(`${v} requested, but not supported`), _.writeHead(404), _.end();
          return;
        }
        o.info(`${p} requested by Squirrel.Mac, pipe ${i}`);
        let m = !1;
        _.on("finish", () => {
          m || (this.nativeUpdater.removeListener("error", l), u([]));
        });
        const w = (0, ZR.createReadStream)(i);
        w.on("error", (P) => {
          try {
            _.end();
          } catch (C) {
            o.warn(`cannot end response: ${C}`);
          }
          m = !0, this.nativeUpdater.removeListener("error", l), l(new Error(`Cannot pipe "${i}": ${P}`));
        }), _.writeHead(200, {
          "Content-Type": "application/zip",
          "Content-Length": s
        }), w.pipe(_);
      }), this.debug(`Proxy server for native Squirrel.Mac is starting to listen (${a})`), this.server.listen(0, "127.0.0.1", () => {
        this.debug(`Proxy server for native Squirrel.Mac is listening (address=${c(this.server)}, ${a})`), this.nativeUpdater.setFeedURL({
          url: c(this.server),
          headers: {
            "Cache-Control": "no-cache",
            Authorization: `Basic ${h.toString("base64")}`
          }
        }), this.dispatchUpdateDownloaded(r), this.autoInstallOnAppQuit ? (this.nativeUpdater.once("error", l), this.nativeUpdater.checkForUpdates()) : u([]);
      });
    });
  }
  handleUpdateDownloaded() {
    this.autoRunAppAfterInstall ? this.nativeUpdater.quitAndInstall() : this.app.quit(), this.closeServerIfExists();
  }
  quitAndInstall() {
    this.squirrelDownloadedUpdate ? this.handleUpdateDownloaded() : (this.nativeUpdater.on("update-downloaded", () => this.handleUpdateDownloaded()), this.autoInstallOnAppQuit || this.nativeUpdater.checkForUpdates());
  }
}
zs.MacUpdater = nC;
var Ks = {}, Zu = {};
Object.defineProperty(Zu, "__esModule", { value: !0 });
Zu.verifySignature = sC;
const ym = Qe, cv = ro, iC = Xa, gm = we;
function sC(e, t, r) {
  return new Promise((n, i) => {
    const s = t.replace(/'/g, "''");
    r.info(`Verifying signature ${s}`), (0, cv.execFile)('set "PSModulePath=" & chcp 65001 >NUL & powershell.exe', ["-NoProfile", "-NonInteractive", "-InputFormat", "None", "-Command", `"Get-AuthenticodeSignature -LiteralPath '${s}' | ConvertTo-Json -Compress"`], {
      shell: !0,
      timeout: 20 * 1e3
    }, (o, a, c) => {
      var u;
      try {
        if (o != null || c) {
          El(r, o, c, i), n(null);
          return;
        }
        const l = oC(a);
        if (l.Status === 0) {
          try {
            const y = gm.normalize(l.Path), _ = gm.normalize(t);
            if (r.info(`LiteralPath: ${y}. Update Path: ${_}`), y !== _) {
              El(r, new Error(`LiteralPath of ${y} is different than ${_}`), c, i), n(null);
              return;
            }
          } catch (y) {
            r.warn(`Unable to verify LiteralPath of update asset due to missing data.Path. Skipping this step of validation. Message: ${(u = y.message) !== null && u !== void 0 ? u : y.stack}`);
          }
          const h = (0, ym.parseDn)(l.SignerCertificate.Subject);
          let p = !1;
          for (const y of e) {
            const _ = (0, ym.parseDn)(y);
            if (_.size ? p = Array.from(_.keys()).every((m) => _.get(m) === h.get(m)) : y === h.get("CN") && (r.warn(`Signature validated using only CN ${y}. Please add your full Distinguished Name (DN) to publisherNames configuration`), p = !0), p) {
              n(null);
              return;
            }
          }
        }
        const f = `publisherNames: ${e.join(" | ")}, raw info: ` + JSON.stringify(l, (h, p) => h === "RawData" ? void 0 : p, 2);
        r.warn(`Sign verification failed, installer signed with incorrect certificate: ${f}`), n(f);
      } catch (l) {
        El(r, l, null, i), n(null);
        return;
      }
    });
  });
}
function oC(e) {
  const t = JSON.parse(e);
  delete t.PrivateKey, delete t.IsOSBinary, delete t.SignatureType;
  const r = t.SignerCertificate;
  return r != null && (delete r.Archived, delete r.Extensions, delete r.Handle, delete r.HasPrivateKey, delete r.SubjectName), t;
}
function El(e, t, r, n) {
  if (aC()) {
    e.warn(`Cannot execute Get-AuthenticodeSignature: ${t || r}. Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.`);
    return;
  }
  try {
    (0, cv.execFileSync)("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", "ConvertTo-Json test"], { timeout: 10 * 1e3 });
  } catch (i) {
    e.warn(`Cannot execute ConvertTo-Json: ${i.message}. Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.`);
    return;
  }
  t != null && n(t), r && n(new Error(`Cannot execute Get-AuthenticodeSignature, stderr: ${r}. Failing signature validation due to unknown stderr.`));
}
function aC() {
  const e = iC.release();
  return e.startsWith("6.") && !e.startsWith("6.3");
}
Object.defineProperty(Ks, "__esModule", { value: !0 });
Ks.NsisUpdater = void 0;
const Ho = Qe, vm = we, cC = Fr, lC = mo, _m = yn, uC = Ke, fC = mn, dC = Zu, $m = Mi;
class hC extends cC.BaseUpdater {
  constructor(t, r) {
    super(t, r), this._verifyUpdateCodeSignature = (n, i) => (0, dC.verifySignature)(n, i, this._logger);
  }
  /**
   * The verifyUpdateCodeSignature. You can pass [win-verify-signature](https://github.com/beyondkmp/win-verify-trust) or another custom verify function: ` (publisherName: string[], path: string) => Promise<string | null>`.
   * The default verify function uses [windowsExecutableCodeSignatureVerifier](https://github.com/electron-userland/electron-builder/blob/master/packages/electron-updater/src/windowsExecutableCodeSignatureVerifier.ts)
   */
  get verifyUpdateCodeSignature() {
    return this._verifyUpdateCodeSignature;
  }
  set verifyUpdateCodeSignature(t) {
    t && (this._verifyUpdateCodeSignature = t);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, uC.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "exe");
    return this.executeDownload({
      fileExtension: "exe",
      downloadUpdateOptions: t,
      fileInfo: n,
      task: async (i, s, o, a) => {
        const c = n.packageInfo, u = c != null && o != null;
        if (u && t.disableWebInstaller)
          throw (0, Ho.newError)(`Unable to download new version ${t.updateInfoAndProvider.info.version}. Web Installers are disabled`, "ERR_UPDATER_WEB_INSTALLER_DISABLED");
        !u && !t.disableWebInstaller && this._logger.warn("disableWebInstaller is set to false, you should set it to true if you do not plan on using a web installer. This will default to true in a future version."), (u || t.disableDifferentialDownload || await this.differentialDownloadInstaller(n, t, i, r, Ho.CURRENT_APP_INSTALLER_FILE_NAME)) && await this.httpExecutor.download(n.url, i, s);
        const l = await this.verifySignature(i);
        if (l != null)
          throw await a(), (0, Ho.newError)(`New version ${t.updateInfoAndProvider.info.version} is not signed by the application owner: ${l}`, "ERR_UPDATER_INVALID_SIGNATURE");
        if (u && await this.differentialDownloadWebPackage(t, c, o, r))
          try {
            await this.httpExecutor.download(new $m.URL(c.path), o, {
              headers: t.requestHeaders,
              cancellationToken: t.cancellationToken,
              sha512: c.sha512
            });
          } catch (f) {
            try {
              await (0, fC.unlink)(o);
            } catch {
            }
            throw f;
          }
      }
    });
  }
  // $certificateInfo = (Get-AuthenticodeSignature 'xxx\yyy.exe'
  // | where {$_.Status.Equals([System.Management.Automation.SignatureStatus]::Valid) -and $_.SignerCertificate.Subject.Contains("CN=siemens.com")})
  // | Out-String ; if ($certificateInfo) { exit 0 } else { exit 1 }
  async verifySignature(t) {
    let r;
    try {
      if (r = (await this.configOnDisk.value).publisherName, r == null)
        return null;
    } catch (n) {
      if (n.code === "ENOENT")
        return null;
      throw n;
    }
    return await this._verifyUpdateCodeSignature(Array.isArray(r) ? r : [r], t);
  }
  doInstall(t) {
    const r = this.installerPath;
    if (r == null)
      return this.dispatchError(new Error("No valid update available, can't quit and install")), !1;
    const n = ["--updated"];
    t.isSilent && n.push("/S"), t.isForceRunAfter && n.push("--force-run"), this.installDirectory && n.push(`/D=${this.installDirectory}`);
    const i = this.downloadedUpdateHelper == null ? null : this.downloadedUpdateHelper.packageFile;
    i != null && n.push(`--package-file=${i}`);
    const s = () => {
      this.spawnLog(vm.join(process.resourcesPath, "elevate.exe"), [r].concat(n)).catch((o) => this.dispatchError(o));
    };
    return t.isAdminRightsRequired ? (this._logger.info("isAdminRightsRequired is set to true, run installer using elevate.exe"), s(), !0) : (this.spawnLog(r, n).catch((o) => {
      const a = o.code;
      this._logger.info(`Cannot run installer: error code: ${a}, error message: "${o.message}", will be executed again using elevate if EACCES, and will try to use electron.shell.openItem if ENOENT`), a === "UNKNOWN" || a === "EACCES" ? s() : a === "ENOENT" ? Cr.shell.openPath(r).catch((c) => this.dispatchError(c)) : this.dispatchError(o);
    }), !0);
  }
  async differentialDownloadWebPackage(t, r, n, i) {
    if (r.blockMapSize == null)
      return !0;
    try {
      const s = {
        newUrl: new $m.URL(r.path),
        oldFile: vm.join(this.downloadedUpdateHelper.cacheDir, Ho.CURRENT_APP_PACKAGE_FILE_NAME),
        logger: this._logger,
        newFile: n,
        requestHeaders: this.requestHeaders,
        isUseMultipleRangeRequest: i.isUseMultipleRangeRequest,
        cancellationToken: t.cancellationToken
      };
      this.listenerCount(_m.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(_m.DOWNLOAD_PROGRESS, o)), await new lC.FileWithEmbeddedBlockMapDifferentialDownloader(r, this.httpExecutor, s).download();
    } catch (s) {
      return this._logger.error(`Cannot download differentially, fallback to full download: ${s.stack || s}`), process.platform === "win32";
    }
    return !1;
  }
}
Ks.NsisUpdater = hC;
(function(e) {
  var t = $t && $t.__createBinding || (Object.create ? function(v, m, w, P) {
    P === void 0 && (P = w);
    var C = Object.getOwnPropertyDescriptor(m, w);
    (!C || ("get" in C ? !m.__esModule : C.writable || C.configurable)) && (C = { enumerable: !0, get: function() {
      return m[w];
    } }), Object.defineProperty(v, P, C);
  } : function(v, m, w, P) {
    P === void 0 && (P = w), v[P] = m[w];
  }), r = $t && $t.__exportStar || function(v, m) {
    for (var w in v) w !== "default" && !Object.prototype.hasOwnProperty.call(m, w) && t(m, v, w);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), e.NsisUpdater = e.MacUpdater = e.RpmUpdater = e.PacmanUpdater = e.DebUpdater = e.AppImageUpdater = e.Provider = e.NoOpLogger = e.AppUpdater = e.BaseUpdater = void 0;
  const n = mn, i = we;
  var s = Fr;
  Object.defineProperty(e, "BaseUpdater", { enumerable: !0, get: function() {
    return s.BaseUpdater;
  } });
  var o = ln;
  Object.defineProperty(e, "AppUpdater", { enumerable: !0, get: function() {
    return o.AppUpdater;
  } }), Object.defineProperty(e, "NoOpLogger", { enumerable: !0, get: function() {
    return o.NoOpLogger;
  } });
  var a = Ke;
  Object.defineProperty(e, "Provider", { enumerable: !0, get: function() {
    return a.Provider;
  } });
  var c = Bs;
  Object.defineProperty(e, "AppImageUpdater", { enumerable: !0, get: function() {
    return c.AppImageUpdater;
  } });
  var u = Vs;
  Object.defineProperty(e, "DebUpdater", { enumerable: !0, get: function() {
    return u.DebUpdater;
  } });
  var l = Hs;
  Object.defineProperty(e, "PacmanUpdater", { enumerable: !0, get: function() {
    return l.PacmanUpdater;
  } });
  var f = Gs;
  Object.defineProperty(e, "RpmUpdater", { enumerable: !0, get: function() {
    return f.RpmUpdater;
  } });
  var h = zs;
  Object.defineProperty(e, "MacUpdater", { enumerable: !0, get: function() {
    return h.MacUpdater;
  } });
  var p = Ks;
  Object.defineProperty(e, "NsisUpdater", { enumerable: !0, get: function() {
    return p.NsisUpdater;
  } }), r(yn, e);
  let y;
  function _() {
    if (process.platform === "win32")
      y = new Ks.NsisUpdater();
    else if (process.platform === "darwin")
      y = new zs.MacUpdater();
    else {
      y = new Bs.AppImageUpdater();
      try {
        const v = i.join(process.resourcesPath, "package-type");
        if (!(0, n.existsSync)(v))
          return y;
        console.info("Checking for beta autoupdate feature for deb/rpm distributions");
        const m = (0, n.readFileSync)(v).toString().trim();
        switch (console.info("Found package-type:", m), m) {
          case "deb":
            y = new Vs.DebUpdater();
            break;
          case "rpm":
            y = new Gs.RpmUpdater();
            break;
          case "pacman":
            y = new Hs.PacmanUpdater();
            break;
          default:
            break;
        }
      } catch (v) {
        console.warn("Unable to detect 'package-type' for autoUpdater (beta rpm/deb support). If you'd like to expand support, please consider contributing to electron-builder", v.message);
      }
    }
    return y;
  }
  Object.defineProperty(e, "autoUpdater", {
    enumerable: !0,
    get: () => y || _()
  });
})(rr);
var At = {};
(function(e) {
  const t = be.fromCallback, r = ze, n = [
    "access",
    "appendFile",
    "chmod",
    "chown",
    "close",
    "copyFile",
    "cp",
    "fchmod",
    "fchown",
    "fdatasync",
    "fstat",
    "fsync",
    "ftruncate",
    "futimes",
    "glob",
    "lchmod",
    "lchown",
    "lutimes",
    "link",
    "lstat",
    "mkdir",
    "mkdtemp",
    "open",
    "opendir",
    "readdir",
    "readFile",
    "readlink",
    "realpath",
    "rename",
    "rm",
    "rmdir",
    "stat",
    "statfs",
    "symlink",
    "truncate",
    "unlink",
    "utimes",
    "writeFile"
  ].filter((i) => typeof r[i] == "function");
  Object.assign(e, r), n.forEach((i) => {
    e[i] = t(r[i]);
  }), e.exists = function(i, s) {
    return typeof s == "function" ? r.exists(i, s) : new Promise((o) => r.exists(i, o));
  }, e.read = function(i, s, o, a, c, u) {
    return typeof u == "function" ? r.read(i, s, o, a, c, u) : new Promise((l, f) => {
      r.read(i, s, o, a, c, (h, p, y) => {
        if (h) return f(h);
        l({ bytesRead: p, buffer: y });
      });
    });
  }, e.write = function(i, s, ...o) {
    return typeof o[o.length - 1] == "function" ? r.write(i, s, ...o) : new Promise((a, c) => {
      r.write(i, s, ...o, (u, l, f) => {
        if (u) return c(u);
        a({ bytesWritten: l, buffer: f });
      });
    });
  }, e.readv = function(i, s, ...o) {
    return typeof o[o.length - 1] == "function" ? r.readv(i, s, ...o) : new Promise((a, c) => {
      r.readv(i, s, ...o, (u, l, f) => {
        if (u) return c(u);
        a({ bytesRead: l, buffers: f });
      });
    });
  }, e.writev = function(i, s, ...o) {
    return typeof o[o.length - 1] == "function" ? r.writev(i, s, ...o) : new Promise((a, c) => {
      r.writev(i, s, ...o, (u, l, f) => {
        if (u) return c(u);
        a({ bytesWritten: l, buffers: f });
      });
    });
  }, typeof r.realpath.native == "function" ? e.realpath.native = t(r.realpath.native) : process.emitWarning(
    "fs.realpath.native is not a function. Is fs being monkey-patched?",
    "Warning",
    "fs-extra-WARN0003"
  );
})(At);
var ef = {}, lv = {};
const pC = we;
lv.checkPath = function(t) {
  if (process.platform === "win32" && /[<>:"|?*]/.test(t.replace(pC.parse(t).root, ""))) {
    const n = new Error(`Path contains invalid characters: ${t}`);
    throw n.code = "EINVAL", n;
  }
};
const uv = At, { checkPath: fv } = lv, dv = (e) => {
  const t = { mode: 511 };
  return typeof e == "number" ? e : { ...t, ...e }.mode;
};
ef.makeDir = async (e, t) => (fv(e), uv.mkdir(e, {
  mode: dv(t),
  recursive: !0
}));
ef.makeDirSync = (e, t) => (fv(e), uv.mkdirSync(e, {
  mode: dv(t),
  recursive: !0
}));
const mC = be.fromPromise, { makeDir: yC, makeDirSync: Sl } = ef, bl = mC(yC);
var pr = {
  mkdirs: bl,
  mkdirsSync: Sl,
  // alias
  mkdirp: bl,
  mkdirpSync: Sl,
  ensureDir: bl,
  ensureDirSync: Sl
};
const gC = be.fromPromise, hv = At;
function vC(e) {
  return hv.access(e).then(() => !0).catch(() => !1);
}
var Zn = {
  pathExists: gC(vC),
  pathExistsSync: hv.existsSync
};
const Pi = At, _C = be.fromPromise;
async function $C(e, t, r) {
  const n = await Pi.open(e, "r+");
  let i = null;
  try {
    await Pi.futimes(n, t, r);
  } finally {
    try {
      await Pi.close(n);
    } catch (s) {
      i = s;
    }
  }
  if (i)
    throw i;
}
function wC(e, t, r) {
  const n = Pi.openSync(e, "r+");
  return Pi.futimesSync(n, t, r), Pi.closeSync(n);
}
var pv = {
  utimesMillis: _C($C),
  utimesMillisSync: wC
};
const Di = At, Xe = we, wm = be.fromPromise;
function EC(e, t, r) {
  const n = r.dereference ? (i) => Di.stat(i, { bigint: !0 }) : (i) => Di.lstat(i, { bigint: !0 });
  return Promise.all([
    n(e),
    n(t).catch((i) => {
      if (i.code === "ENOENT") return null;
      throw i;
    })
  ]).then(([i, s]) => ({ srcStat: i, destStat: s }));
}
function SC(e, t, r) {
  let n;
  const i = r.dereference ? (o) => Di.statSync(o, { bigint: !0 }) : (o) => Di.lstatSync(o, { bigint: !0 }), s = i(e);
  try {
    n = i(t);
  } catch (o) {
    if (o.code === "ENOENT") return { srcStat: s, destStat: null };
    throw o;
  }
  return { srcStat: s, destStat: n };
}
async function bC(e, t, r, n) {
  const { srcStat: i, destStat: s } = await EC(e, t, n);
  if (s) {
    if (yo(i, s)) {
      const o = Xe.basename(e), a = Xe.basename(t);
      if (r === "move" && o !== a && o.toLowerCase() === a.toLowerCase())
        return { srcStat: i, destStat: s, isChangingCase: !0 };
      throw new Error("Source and destination must not be the same.");
    }
    if (i.isDirectory() && !s.isDirectory())
      throw new Error(`Cannot overwrite non-directory '${t}' with directory '${e}'.`);
    if (!i.isDirectory() && s.isDirectory())
      throw new Error(`Cannot overwrite directory '${t}' with non-directory '${e}'.`);
  }
  if (i.isDirectory() && tf(e, t))
    throw new Error(wc(e, t, r));
  return { srcStat: i, destStat: s };
}
function PC(e, t, r, n) {
  const { srcStat: i, destStat: s } = SC(e, t, n);
  if (s) {
    if (yo(i, s)) {
      const o = Xe.basename(e), a = Xe.basename(t);
      if (r === "move" && o !== a && o.toLowerCase() === a.toLowerCase())
        return { srcStat: i, destStat: s, isChangingCase: !0 };
      throw new Error("Source and destination must not be the same.");
    }
    if (i.isDirectory() && !s.isDirectory())
      throw new Error(`Cannot overwrite non-directory '${t}' with directory '${e}'.`);
    if (!i.isDirectory() && s.isDirectory())
      throw new Error(`Cannot overwrite directory '${t}' with non-directory '${e}'.`);
  }
  if (i.isDirectory() && tf(e, t))
    throw new Error(wc(e, t, r));
  return { srcStat: i, destStat: s };
}
async function mv(e, t, r, n) {
  const i = Xe.resolve(Xe.dirname(e)), s = Xe.resolve(Xe.dirname(r));
  if (s === i || s === Xe.parse(s).root) return;
  let o;
  try {
    o = await Di.stat(s, { bigint: !0 });
  } catch (a) {
    if (a.code === "ENOENT") return;
    throw a;
  }
  if (yo(t, o))
    throw new Error(wc(e, r, n));
  return mv(e, t, s, n);
}
function yv(e, t, r, n) {
  const i = Xe.resolve(Xe.dirname(e)), s = Xe.resolve(Xe.dirname(r));
  if (s === i || s === Xe.parse(s).root) return;
  let o;
  try {
    o = Di.statSync(s, { bigint: !0 });
  } catch (a) {
    if (a.code === "ENOENT") return;
    throw a;
  }
  if (yo(t, o))
    throw new Error(wc(e, r, n));
  return yv(e, t, s, n);
}
function yo(e, t) {
  return t.ino !== void 0 && t.dev !== void 0 && t.ino === e.ino && t.dev === e.dev;
}
function tf(e, t) {
  const r = Xe.resolve(e).split(Xe.sep).filter((i) => i), n = Xe.resolve(t).split(Xe.sep).filter((i) => i);
  return r.every((i, s) => n[s] === i);
}
function wc(e, t, r) {
  return `Cannot ${r} '${e}' to a subdirectory of itself, '${t}'.`;
}
var Vi = {
  // checkPaths
  checkPaths: wm(bC),
  checkPathsSync: PC,
  // checkParent
  checkParentPaths: wm(mv),
  checkParentPathsSync: yv,
  // Misc
  isSrcSubdir: tf,
  areIdentical: yo
};
async function TC(e, t) {
  const r = [];
  for await (const n of e)
    r.push(
      t(n).then(
        () => null,
        (i) => i ?? new Error("unknown error")
      )
    );
  await Promise.all(
    r.map(
      (n) => n.then((i) => {
        if (i !== null) throw i;
      })
    )
  );
}
var AC = {
  asyncIteratorConcurrentProcess: TC
};
const dt = At, Ws = we, { mkdirs: NC } = pr, { pathExists: OC } = Zn, { utimesMillis: RC } = pv, Ys = Vi, { asyncIteratorConcurrentProcess: CC } = AC;
async function IC(e, t, r = {}) {
  typeof r == "function" && (r = { filter: r }), r.clobber = "clobber" in r ? !!r.clobber : !0, r.overwrite = "overwrite" in r ? !!r.overwrite : r.clobber, r.preserveTimestamps && process.arch === "ia32" && process.emitWarning(
    `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
    "Warning",
    "fs-extra-WARN0001"
  );
  const { srcStat: n, destStat: i } = await Ys.checkPaths(e, t, "copy", r);
  if (await Ys.checkParentPaths(e, n, t, "copy"), !await gv(e, t, r)) return;
  const o = Ws.dirname(t);
  await OC(o) || await NC(o), await vv(i, e, t, r);
}
async function gv(e, t, r) {
  return r.filter ? r.filter(e, t) : !0;
}
async function vv(e, t, r, n) {
  const s = await (n.dereference ? dt.stat : dt.lstat)(t);
  if (s.isDirectory()) return jC(s, e, t, r, n);
  if (s.isFile() || s.isCharacterDevice() || s.isBlockDevice()) return kC(s, e, t, r, n);
  if (s.isSymbolicLink()) return LC(e, t, r, n);
  throw s.isSocket() ? new Error(`Cannot copy a socket file: ${t}`) : s.isFIFO() ? new Error(`Cannot copy a FIFO pipe: ${t}`) : new Error(`Unknown file: ${t}`);
}
async function kC(e, t, r, n, i) {
  if (!t) return Em(e, r, n, i);
  if (i.overwrite)
    return await dt.unlink(n), Em(e, r, n, i);
  if (i.errorOnExist)
    throw new Error(`'${n}' already exists`);
}
async function Em(e, t, r, n) {
  if (await dt.copyFile(t, r), n.preserveTimestamps) {
    DC(e.mode) && await FC(r, e.mode);
    const i = await dt.stat(t);
    await RC(r, i.atime, i.mtime);
  }
  return dt.chmod(r, e.mode);
}
function DC(e) {
  return (e & 128) === 0;
}
function FC(e, t) {
  return dt.chmod(e, t | 128);
}
async function jC(e, t, r, n, i) {
  t || await dt.mkdir(n), await CC(await dt.opendir(r), async (s) => {
    const o = Ws.join(r, s.name), a = Ws.join(n, s.name);
    if (await gv(o, a, i)) {
      const { destStat: u } = await Ys.checkPaths(o, a, "copy", i);
      await vv(u, o, a, i);
    }
  }), t || await dt.chmod(n, e.mode);
}
async function LC(e, t, r, n) {
  let i = await dt.readlink(t);
  if (n.dereference && (i = Ws.resolve(process.cwd(), i)), !e)
    return dt.symlink(i, r);
  let s = null;
  try {
    s = await dt.readlink(r);
  } catch (o) {
    if (o.code === "EINVAL" || o.code === "UNKNOWN") return dt.symlink(i, r);
    throw o;
  }
  if (n.dereference && (s = Ws.resolve(process.cwd(), s)), Ys.isSrcSubdir(i, s))
    throw new Error(`Cannot copy '${i}' to a subdirectory of itself, '${s}'.`);
  if (Ys.isSrcSubdir(s, i))
    throw new Error(`Cannot overwrite '${s}' with '${i}'.`);
  return await dt.unlink(r), dt.symlink(i, r);
}
var MC = IC;
const wt = ze, Js = we, UC = pr.mkdirsSync, xC = pv.utimesMillisSync, Xs = Vi;
function qC(e, t, r) {
  typeof r == "function" && (r = { filter: r }), r = r || {}, r.clobber = "clobber" in r ? !!r.clobber : !0, r.overwrite = "overwrite" in r ? !!r.overwrite : r.clobber, r.preserveTimestamps && process.arch === "ia32" && process.emitWarning(
    `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
    "Warning",
    "fs-extra-WARN0002"
  );
  const { srcStat: n, destStat: i } = Xs.checkPathsSync(e, t, "copy", r);
  if (Xs.checkParentPathsSync(e, n, t, "copy"), r.filter && !r.filter(e, t)) return;
  const s = Js.dirname(t);
  return wt.existsSync(s) || UC(s), _v(i, e, t, r);
}
function _v(e, t, r, n) {
  const s = (n.dereference ? wt.statSync : wt.lstatSync)(t);
  if (s.isDirectory()) return WC(s, e, t, r, n);
  if (s.isFile() || s.isCharacterDevice() || s.isBlockDevice()) return BC(s, e, t, r, n);
  if (s.isSymbolicLink()) return XC(e, t, r, n);
  throw s.isSocket() ? new Error(`Cannot copy a socket file: ${t}`) : s.isFIFO() ? new Error(`Cannot copy a FIFO pipe: ${t}`) : new Error(`Unknown file: ${t}`);
}
function BC(e, t, r, n, i) {
  return t ? VC(e, r, n, i) : $v(e, r, n, i);
}
function VC(e, t, r, n) {
  if (n.overwrite)
    return wt.unlinkSync(r), $v(e, t, r, n);
  if (n.errorOnExist)
    throw new Error(`'${r}' already exists`);
}
function $v(e, t, r, n) {
  return wt.copyFileSync(t, r), n.preserveTimestamps && HC(e.mode, t, r), rf(r, e.mode);
}
function HC(e, t, r) {
  return GC(e) && zC(r, e), KC(t, r);
}
function GC(e) {
  return (e & 128) === 0;
}
function zC(e, t) {
  return rf(e, t | 128);
}
function rf(e, t) {
  return wt.chmodSync(e, t);
}
function KC(e, t) {
  const r = wt.statSync(e);
  return xC(t, r.atime, r.mtime);
}
function WC(e, t, r, n, i) {
  return t ? wv(r, n, i) : YC(e.mode, r, n, i);
}
function YC(e, t, r, n) {
  return wt.mkdirSync(r), wv(t, r, n), rf(r, e);
}
function wv(e, t, r) {
  const n = wt.opendirSync(e);
  try {
    let i;
    for (; (i = n.readSync()) !== null; )
      JC(i.name, e, t, r);
  } finally {
    n.closeSync();
  }
}
function JC(e, t, r, n) {
  const i = Js.join(t, e), s = Js.join(r, e);
  if (n.filter && !n.filter(i, s)) return;
  const { destStat: o } = Xs.checkPathsSync(i, s, "copy", n);
  return _v(o, i, s, n);
}
function XC(e, t, r, n) {
  let i = wt.readlinkSync(t);
  if (n.dereference && (i = Js.resolve(process.cwd(), i)), e) {
    let s;
    try {
      s = wt.readlinkSync(r);
    } catch (o) {
      if (o.code === "EINVAL" || o.code === "UNKNOWN") return wt.symlinkSync(i, r);
      throw o;
    }
    if (n.dereference && (s = Js.resolve(process.cwd(), s)), Xs.isSrcSubdir(i, s))
      throw new Error(`Cannot copy '${i}' to a subdirectory of itself, '${s}'.`);
    if (Xs.isSrcSubdir(s, i))
      throw new Error(`Cannot overwrite '${s}' with '${i}'.`);
    return QC(i, r);
  } else
    return wt.symlinkSync(i, r);
}
function QC(e, t) {
  return wt.unlinkSync(t), wt.symlinkSync(e, t);
}
var ZC = qC;
const eI = be.fromPromise;
var nf = {
  copy: eI(MC),
  copySync: ZC
};
const Ev = ze, tI = be.fromCallback;
function rI(e, t) {
  Ev.rm(e, { recursive: !0, force: !0 }, t);
}
function nI(e) {
  Ev.rmSync(e, { recursive: !0, force: !0 });
}
var Ec = {
  remove: tI(rI),
  removeSync: nI
};
const iI = be.fromPromise, Sv = At, bv = we, Pv = pr, Tv = Ec, Sm = iI(async function(t) {
  let r;
  try {
    r = await Sv.readdir(t);
  } catch {
    return Pv.mkdirs(t);
  }
  return Promise.all(r.map((n) => Tv.remove(bv.join(t, n))));
});
function bm(e) {
  let t;
  try {
    t = Sv.readdirSync(e);
  } catch {
    return Pv.mkdirsSync(e);
  }
  t.forEach((r) => {
    r = bv.join(e, r), Tv.removeSync(r);
  });
}
var sI = {
  emptyDirSync: bm,
  emptydirSync: bm,
  emptyDir: Sm,
  emptydir: Sm
};
const oI = be.fromPromise, Av = we, Nr = At, Nv = pr;
async function aI(e) {
  let t;
  try {
    t = await Nr.stat(e);
  } catch {
  }
  if (t && t.isFile()) return;
  const r = Av.dirname(e);
  let n = null;
  try {
    n = await Nr.stat(r);
  } catch (i) {
    if (i.code === "ENOENT") {
      await Nv.mkdirs(r), await Nr.writeFile(e, "");
      return;
    } else
      throw i;
  }
  n.isDirectory() ? await Nr.writeFile(e, "") : await Nr.readdir(r);
}
function cI(e) {
  let t;
  try {
    t = Nr.statSync(e);
  } catch {
  }
  if (t && t.isFile()) return;
  const r = Av.dirname(e);
  try {
    Nr.statSync(r).isDirectory() || Nr.readdirSync(r);
  } catch (n) {
    if (n && n.code === "ENOENT") Nv.mkdirsSync(r);
    else throw n;
  }
  Nr.writeFileSync(e, "");
}
var lI = {
  createFile: oI(aI),
  createFileSync: cI
};
const uI = be.fromPromise, Ov = we, Xr = At, Rv = pr, { pathExists: fI } = Zn, { areIdentical: Cv } = Vi;
async function dI(e, t) {
  let r;
  try {
    r = await Xr.lstat(t);
  } catch {
  }
  let n;
  try {
    n = await Xr.lstat(e);
  } catch (o) {
    throw o.message = o.message.replace("lstat", "ensureLink"), o;
  }
  if (r && Cv(n, r)) return;
  const i = Ov.dirname(t);
  await fI(i) || await Rv.mkdirs(i), await Xr.link(e, t);
}
function hI(e, t) {
  let r;
  try {
    r = Xr.lstatSync(t);
  } catch {
  }
  try {
    const s = Xr.lstatSync(e);
    if (r && Cv(s, r)) return;
  } catch (s) {
    throw s.message = s.message.replace("lstat", "ensureLink"), s;
  }
  const n = Ov.dirname(t);
  return Xr.existsSync(n) || Rv.mkdirsSync(n), Xr.linkSync(e, t);
}
var pI = {
  createLink: uI(dI),
  createLinkSync: hI
};
const rn = we, Es = At, { pathExists: mI } = Zn, yI = be.fromPromise;
async function gI(e, t) {
  if (rn.isAbsolute(e)) {
    try {
      await Es.lstat(e);
    } catch (s) {
      throw s.message = s.message.replace("lstat", "ensureSymlink"), s;
    }
    return {
      toCwd: e,
      toDst: e
    };
  }
  const r = rn.dirname(t), n = rn.join(r, e);
  if (await mI(n))
    return {
      toCwd: n,
      toDst: e
    };
  try {
    await Es.lstat(e);
  } catch (s) {
    throw s.message = s.message.replace("lstat", "ensureSymlink"), s;
  }
  return {
    toCwd: e,
    toDst: rn.relative(r, e)
  };
}
function vI(e, t) {
  if (rn.isAbsolute(e)) {
    if (!Es.existsSync(e)) throw new Error("absolute srcpath does not exist");
    return {
      toCwd: e,
      toDst: e
    };
  }
  const r = rn.dirname(t), n = rn.join(r, e);
  if (Es.existsSync(n))
    return {
      toCwd: n,
      toDst: e
    };
  if (!Es.existsSync(e)) throw new Error("relative srcpath does not exist");
  return {
    toCwd: e,
    toDst: rn.relative(r, e)
  };
}
var _I = {
  symlinkPaths: yI(gI),
  symlinkPathsSync: vI
};
const Iv = At, $I = be.fromPromise;
async function wI(e, t) {
  if (t) return t;
  let r;
  try {
    r = await Iv.lstat(e);
  } catch {
    return "file";
  }
  return r && r.isDirectory() ? "dir" : "file";
}
function EI(e, t) {
  if (t) return t;
  let r;
  try {
    r = Iv.lstatSync(e);
  } catch {
    return "file";
  }
  return r && r.isDirectory() ? "dir" : "file";
}
var SI = {
  symlinkType: $I(wI),
  symlinkTypeSync: EI
};
const bI = be.fromPromise, kv = we, cr = At, { mkdirs: PI, mkdirsSync: TI } = pr, { symlinkPaths: AI, symlinkPathsSync: NI } = _I, { symlinkType: OI, symlinkTypeSync: RI } = SI, { pathExists: CI } = Zn, { areIdentical: Dv } = Vi;
async function II(e, t, r) {
  let n;
  try {
    n = await cr.lstat(t);
  } catch {
  }
  if (n && n.isSymbolicLink()) {
    const [a, c] = await Promise.all([
      cr.stat(e),
      cr.stat(t)
    ]);
    if (Dv(a, c)) return;
  }
  const i = await AI(e, t);
  e = i.toDst;
  const s = await OI(i.toCwd, r), o = kv.dirname(t);
  return await CI(o) || await PI(o), cr.symlink(e, t, s);
}
function kI(e, t, r) {
  let n;
  try {
    n = cr.lstatSync(t);
  } catch {
  }
  if (n && n.isSymbolicLink()) {
    const a = cr.statSync(e), c = cr.statSync(t);
    if (Dv(a, c)) return;
  }
  const i = NI(e, t);
  e = i.toDst, r = RI(i.toCwd, r);
  const s = kv.dirname(t);
  return cr.existsSync(s) || TI(s), cr.symlinkSync(e, t, r);
}
var DI = {
  createSymlink: bI(II),
  createSymlinkSync: kI
};
const { createFile: Pm, createFileSync: Tm } = lI, { createLink: Am, createLinkSync: Nm } = pI, { createSymlink: Om, createSymlinkSync: Rm } = DI;
var FI = {
  // file
  createFile: Pm,
  createFileSync: Tm,
  ensureFile: Pm,
  ensureFileSync: Tm,
  // link
  createLink: Am,
  createLinkSync: Nm,
  ensureLink: Am,
  ensureLinkSync: Nm,
  // symlink
  createSymlink: Om,
  createSymlinkSync: Rm,
  ensureSymlink: Om,
  ensureSymlinkSync: Rm
};
const Go = Mg;
var jI = {
  // jsonfile exports
  readJson: Go.readFile,
  readJsonSync: Go.readFileSync,
  writeJson: Go.writeFile,
  writeJsonSync: Go.writeFileSync
};
const LI = be.fromPromise, nu = At, Fv = we, jv = pr, MI = Zn.pathExists;
async function UI(e, t, r = "utf-8") {
  const n = Fv.dirname(e);
  return await MI(n) || await jv.mkdirs(n), nu.writeFile(e, t, r);
}
function xI(e, ...t) {
  const r = Fv.dirname(e);
  nu.existsSync(r) || jv.mkdirsSync(r), nu.writeFileSync(e, ...t);
}
var sf = {
  outputFile: LI(UI),
  outputFileSync: xI
};
const { stringify: qI } = so, { outputFile: BI } = sf;
async function VI(e, t, r = {}) {
  const n = qI(t, r);
  await BI(e, n, r);
}
var HI = VI;
const { stringify: GI } = so, { outputFileSync: zI } = sf;
function KI(e, t, r) {
  const n = GI(t, r);
  zI(e, n, r);
}
var WI = KI;
const YI = be.fromPromise, bt = jI;
bt.outputJson = YI(HI);
bt.outputJsonSync = WI;
bt.outputJSON = bt.outputJson;
bt.outputJSONSync = bt.outputJsonSync;
bt.writeJSON = bt.writeJson;
bt.writeJSONSync = bt.writeJsonSync;
bt.readJSON = bt.readJson;
bt.readJSONSync = bt.readJsonSync;
var JI = bt;
const XI = At, Cm = we, { copy: QI } = nf, { remove: Lv } = Ec, { mkdirp: ZI } = pr, { pathExists: ek } = Zn, Im = Vi;
async function tk(e, t, r = {}) {
  const n = r.overwrite || r.clobber || !1, { srcStat: i, isChangingCase: s = !1 } = await Im.checkPaths(e, t, "move", r);
  await Im.checkParentPaths(e, i, t, "move");
  const o = Cm.dirname(t);
  return Cm.parse(o).root !== o && await ZI(o), rk(e, t, n, s);
}
async function rk(e, t, r, n) {
  if (!n) {
    if (r)
      await Lv(t);
    else if (await ek(t))
      throw new Error("dest already exists.");
  }
  try {
    await XI.rename(e, t);
  } catch (i) {
    if (i.code !== "EXDEV")
      throw i;
    await nk(e, t, r);
  }
}
async function nk(e, t, r) {
  return await QI(e, t, {
    overwrite: r,
    errorOnExist: !0,
    preserveTimestamps: !0
  }), Lv(e);
}
var ik = tk;
const Mv = ze, iu = we, sk = nf.copySync, Uv = Ec.removeSync, ok = pr.mkdirpSync, km = Vi;
function ak(e, t, r) {
  r = r || {};
  const n = r.overwrite || r.clobber || !1, { srcStat: i, isChangingCase: s = !1 } = km.checkPathsSync(e, t, "move", r);
  return km.checkParentPathsSync(e, i, t, "move"), ck(t) || ok(iu.dirname(t)), lk(e, t, n, s);
}
function ck(e) {
  const t = iu.dirname(e);
  return iu.parse(t).root === t;
}
function lk(e, t, r, n) {
  if (n) return Pl(e, t, r);
  if (r)
    return Uv(t), Pl(e, t, r);
  if (Mv.existsSync(t)) throw new Error("dest already exists.");
  return Pl(e, t, r);
}
function Pl(e, t, r) {
  try {
    Mv.renameSync(e, t);
  } catch (n) {
    if (n.code !== "EXDEV") throw n;
    return uk(e, t, r);
  }
}
function uk(e, t, r) {
  return sk(e, t, {
    overwrite: r,
    errorOnExist: !0,
    preserveTimestamps: !0
  }), Uv(e);
}
var fk = ak;
const dk = be.fromPromise;
var hk = {
  move: dk(ik),
  moveSync: fk
}, pk = {
  // Export promiseified graceful-fs:
  ...At,
  // Export extra methods:
  ...nf,
  ...sI,
  ...FI,
  ...JI,
  ...pr,
  ...hk,
  ...sf,
  ...Zn,
  ...Ec
};
const ie = /* @__PURE__ */ Qa(pk), zn = (e) => {
  const t = typeof e;
  return e !== null && (t === "object" || t === "function");
}, Tl = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), mk = new Set("0123456789");
function Sc(e) {
  const t = [];
  let r = "", n = "start", i = !1;
  for (const s of e)
    switch (s) {
      case "\\": {
        if (n === "index")
          throw new Error("Invalid character in an index");
        if (n === "indexEnd")
          throw new Error("Invalid character after an index");
        i && (r += s), n = "property", i = !i;
        break;
      }
      case ".": {
        if (n === "index")
          throw new Error("Invalid character in an index");
        if (n === "indexEnd") {
          n = "property";
          break;
        }
        if (i) {
          i = !1, r += s;
          break;
        }
        if (Tl.has(r))
          return [];
        t.push(r), r = "", n = "property";
        break;
      }
      case "[": {
        if (n === "index")
          throw new Error("Invalid character in an index");
        if (n === "indexEnd") {
          n = "index";
          break;
        }
        if (i) {
          i = !1, r += s;
          break;
        }
        if (n === "property") {
          if (Tl.has(r))
            return [];
          t.push(r), r = "";
        }
        n = "index";
        break;
      }
      case "]": {
        if (n === "index") {
          t.push(Number.parseInt(r, 10)), r = "", n = "indexEnd";
          break;
        }
        if (n === "indexEnd")
          throw new Error("Invalid character after an index");
      }
      default: {
        if (n === "index" && !mk.has(s))
          throw new Error("Invalid character in an index");
        if (n === "indexEnd")
          throw new Error("Invalid character after an index");
        n === "start" && (n = "property"), i && (i = !1, r += "\\"), r += s;
      }
    }
  switch (i && (r += "\\"), n) {
    case "property": {
      if (Tl.has(r))
        return [];
      t.push(r);
      break;
    }
    case "index":
      throw new Error("Index was not closed");
    case "start": {
      t.push("");
      break;
    }
  }
  return t;
}
function of(e, t) {
  if (typeof t != "number" && Array.isArray(e)) {
    const r = Number.parseInt(t, 10);
    return Number.isInteger(r) && e[r] === e[t];
  }
  return !1;
}
function xv(e, t) {
  if (of(e, t))
    throw new Error("Cannot use string index");
}
function yk(e, t, r) {
  if (!zn(e) || typeof t != "string")
    return r === void 0 ? e : r;
  const n = Sc(t);
  if (n.length === 0)
    return r;
  for (let i = 0; i < n.length; i++) {
    const s = n[i];
    if (of(e, s) ? e = i === n.length - 1 ? void 0 : null : e = e[s], e == null) {
      if (i !== n.length - 1)
        return r;
      break;
    }
  }
  return e === void 0 ? r : e;
}
function Dm(e, t, r) {
  if (!zn(e) || typeof t != "string")
    return e;
  const n = e, i = Sc(t);
  for (let s = 0; s < i.length; s++) {
    const o = i[s];
    xv(e, o), s === i.length - 1 ? e[o] = r : zn(e[o]) || (e[o] = typeof i[s + 1] == "number" ? [] : {}), e = e[o];
  }
  return n;
}
function gk(e, t) {
  if (!zn(e) || typeof t != "string")
    return !1;
  const r = Sc(t);
  for (let n = 0; n < r.length; n++) {
    const i = r[n];
    if (xv(e, i), n === r.length - 1)
      return delete e[i], !0;
    if (e = e[i], !zn(e))
      return !1;
  }
}
function vk(e, t) {
  if (!zn(e) || typeof t != "string")
    return !1;
  const r = Sc(t);
  if (r.length === 0)
    return !1;
  for (const n of r) {
    if (!zn(e) || !(n in e) || of(e, n))
      return !1;
    e = e[n];
  }
  return !0;
}
const Qr = Ta.homedir(), af = Ta.tmpdir(), { env: $i } = Le, _k = (e) => {
  const t = ee.join(Qr, "Library");
  return {
    data: ee.join(t, "Application Support", e),
    config: ee.join(t, "Preferences", e),
    cache: ee.join(t, "Caches", e),
    log: ee.join(t, "Logs", e),
    temp: ee.join(af, e)
  };
}, $k = (e) => {
  const t = $i.APPDATA || ee.join(Qr, "AppData", "Roaming"), r = $i.LOCALAPPDATA || ee.join(Qr, "AppData", "Local");
  return {
    // Data/config/cache/log are invented by me as Windows isn't opinionated about this
    data: ee.join(r, e, "Data"),
    config: ee.join(t, e, "Config"),
    cache: ee.join(r, e, "Cache"),
    log: ee.join(r, e, "Log"),
    temp: ee.join(af, e)
  };
}, wk = (e) => {
  const t = ee.basename(Qr);
  return {
    data: ee.join($i.XDG_DATA_HOME || ee.join(Qr, ".local", "share"), e),
    config: ee.join($i.XDG_CONFIG_HOME || ee.join(Qr, ".config"), e),
    cache: ee.join($i.XDG_CACHE_HOME || ee.join(Qr, ".cache"), e),
    // https://wiki.debian.org/XDGBaseDirectorySpecification#state
    log: ee.join($i.XDG_STATE_HOME || ee.join(Qr, ".local", "state"), e),
    temp: ee.join(af, t, e)
  };
};
function Ek(e, { suffix: t = "nodejs" } = {}) {
  if (typeof e != "string")
    throw new TypeError(`Expected a string, got ${typeof e}`);
  return t && (e += `-${t}`), Le.platform === "darwin" ? _k(e) : Le.platform === "win32" ? $k(e) : wk(e);
}
const qr = (e, t) => {
  const { onError: r } = t;
  return function(...i) {
    return e.apply(void 0, i).catch(r);
  };
}, wr = (e, t) => {
  const { onError: r } = t;
  return function(...i) {
    try {
      return e.apply(void 0, i);
    } catch (s) {
      return r(s);
    }
  };
}, Sk = 250, Br = (e, t) => {
  const { isRetriable: r } = t;
  return function(i) {
    const { timeout: s } = i, o = i.interval ?? Sk, a = Date.now() + s;
    return function c(...u) {
      return e.apply(void 0, u).catch((l) => {
        if (!r(l) || Date.now() >= a)
          throw l;
        const f = Math.round(o * Math.random());
        return f > 0 ? new Promise((p) => setTimeout(p, f)).then(() => c.apply(void 0, u)) : c.apply(void 0, u);
      });
    };
  };
}, Vr = (e, t) => {
  const { isRetriable: r } = t;
  return function(i) {
    const { timeout: s } = i, o = Date.now() + s;
    return function(...c) {
      for (; ; )
        try {
          return e.apply(void 0, c);
        } catch (u) {
          if (!r(u) || Date.now() >= o)
            throw u;
          continue;
        }
    };
  };
}, wi = {
  /* API */
  isChangeErrorOk: (e) => {
    if (!wi.isNodeError(e))
      return !1;
    const { code: t } = e;
    return t === "ENOSYS" || !bk && (t === "EINVAL" || t === "EPERM");
  },
  isNodeError: (e) => e instanceof Error,
  isRetriableError: (e) => {
    if (!wi.isNodeError(e))
      return !1;
    const { code: t } = e;
    return t === "EMFILE" || t === "ENFILE" || t === "EAGAIN" || t === "EBUSY" || t === "EACCESS" || t === "EACCES" || t === "EACCS" || t === "EPERM";
  },
  onChangeError: (e) => {
    if (!wi.isNodeError(e))
      throw e;
    if (!wi.isChangeErrorOk(e))
      throw e;
  }
}, zo = {
  onError: wi.onChangeError
}, Lt = {
  onError: () => {
  }
}, bk = Le.getuid ? !Le.getuid() : !1, ct = {
  isRetriable: wi.isRetriableError
}, ut = {
  attempt: {
    /* ASYNC */
    chmod: qr(at(ye.chmod), zo),
    chown: qr(at(ye.chown), zo),
    close: qr(at(ye.close), Lt),
    fsync: qr(at(ye.fsync), Lt),
    mkdir: qr(at(ye.mkdir), Lt),
    realpath: qr(at(ye.realpath), Lt),
    stat: qr(at(ye.stat), Lt),
    unlink: qr(at(ye.unlink), Lt),
    /* SYNC */
    chmodSync: wr(ye.chmodSync, zo),
    chownSync: wr(ye.chownSync, zo),
    closeSync: wr(ye.closeSync, Lt),
    existsSync: wr(ye.existsSync, Lt),
    fsyncSync: wr(ye.fsync, Lt),
    mkdirSync: wr(ye.mkdirSync, Lt),
    realpathSync: wr(ye.realpathSync, Lt),
    statSync: wr(ye.statSync, Lt),
    unlinkSync: wr(ye.unlinkSync, Lt)
  },
  retry: {
    /* ASYNC */
    close: Br(at(ye.close), ct),
    fsync: Br(at(ye.fsync), ct),
    open: Br(at(ye.open), ct),
    readFile: Br(at(ye.readFile), ct),
    rename: Br(at(ye.rename), ct),
    stat: Br(at(ye.stat), ct),
    write: Br(at(ye.write), ct),
    writeFile: Br(at(ye.writeFile), ct),
    /* SYNC */
    closeSync: Vr(ye.closeSync, ct),
    fsyncSync: Vr(ye.fsyncSync, ct),
    openSync: Vr(ye.openSync, ct),
    readFileSync: Vr(ye.readFileSync, ct),
    renameSync: Vr(ye.renameSync, ct),
    statSync: Vr(ye.statSync, ct),
    writeSync: Vr(ye.writeSync, ct),
    writeFileSync: Vr(ye.writeFileSync, ct)
  }
}, Pk = "utf8", Fm = 438, Tk = 511, Ak = {}, Nk = Le.geteuid ? Le.geteuid() : -1, Ok = Le.getegid ? Le.getegid() : -1, Rk = 1e3, Ck = !!Le.getuid;
Le.getuid && Le.getuid();
const jm = 128, Ik = (e) => e instanceof Error && "code" in e, Lm = (e) => typeof e == "string", Al = (e) => e === void 0, kk = Le.platform === "linux", qv = Le.platform === "win32", cf = ["SIGHUP", "SIGINT", "SIGTERM"];
qv || cf.push("SIGALRM", "SIGABRT", "SIGVTALRM", "SIGXCPU", "SIGXFSZ", "SIGUSR2", "SIGTRAP", "SIGSYS", "SIGQUIT", "SIGIOT");
kk && cf.push("SIGIO", "SIGPOLL", "SIGPWR", "SIGSTKFLT");
class Dk {
  /* CONSTRUCTOR */
  constructor() {
    this.callbacks = /* @__PURE__ */ new Set(), this.exited = !1, this.exit = (t) => {
      if (!this.exited) {
        this.exited = !0;
        for (const r of this.callbacks)
          r();
        t && (qv && t !== "SIGINT" && t !== "SIGTERM" && t !== "SIGKILL" ? Le.kill(Le.pid, "SIGTERM") : Le.kill(Le.pid, t));
      }
    }, this.hook = () => {
      Le.once("exit", () => this.exit());
      for (const t of cf)
        try {
          Le.once(t, () => this.exit(t));
        } catch {
        }
    }, this.register = (t) => (this.callbacks.add(t), () => {
      this.callbacks.delete(t);
    }), this.hook();
  }
}
const Fk = new Dk(), jk = Fk.register, ft = {
  /* VARIABLES */
  store: {},
  // filePath => purge
  /* API */
  create: (e) => {
    const t = `000000${Math.floor(Math.random() * 16777215).toString(16)}`.slice(-6), i = `.tmp-${Date.now().toString().slice(-10)}${t}`;
    return `${e}${i}`;
  },
  get: (e, t, r = !0) => {
    const n = ft.truncate(t(e));
    return n in ft.store ? ft.get(e, t, r) : (ft.store[n] = r, [n, () => delete ft.store[n]]);
  },
  purge: (e) => {
    ft.store[e] && (delete ft.store[e], ut.attempt.unlink(e));
  },
  purgeSync: (e) => {
    ft.store[e] && (delete ft.store[e], ut.attempt.unlinkSync(e));
  },
  purgeSyncAll: () => {
    for (const e in ft.store)
      ft.purgeSync(e);
  },
  truncate: (e) => {
    const t = ee.basename(e);
    if (t.length <= jm)
      return e;
    const r = /^(\.?)(.*?)((?:\.[^.]+)?(?:\.tmp-\d{10}[a-f0-9]{6})?)$/.exec(t);
    if (!r)
      return e;
    const n = t.length - jm;
    return `${e.slice(0, -t.length)}${r[1]}${r[2].slice(0, -n)}${r[3]}`;
  }
};
jk(ft.purgeSyncAll);
function Bv(e, t, r = Ak) {
  if (Lm(r))
    return Bv(e, t, { encoding: r });
  const i = { timeout: r.timeout ?? Rk };
  let s = null, o = null, a = null;
  try {
    const c = ut.attempt.realpathSync(e), u = !!c;
    e = c || e, [o, s] = ft.get(e, r.tmpCreate || ft.create, r.tmpPurge !== !1);
    const l = Ck && Al(r.chown), f = Al(r.mode);
    if (u && (l || f)) {
      const h = ut.attempt.statSync(e);
      h && (r = { ...r }, l && (r.chown = { uid: h.uid, gid: h.gid }), f && (r.mode = h.mode));
    }
    if (!u) {
      const h = ee.dirname(e);
      ut.attempt.mkdirSync(h, {
        mode: Tk,
        recursive: !0
      });
    }
    a = ut.retry.openSync(i)(o, "w", r.mode || Fm), r.tmpCreated && r.tmpCreated(o), Lm(t) ? ut.retry.writeSync(i)(a, t, 0, r.encoding || Pk) : Al(t) || ut.retry.writeSync(i)(a, t, 0, t.length, 0), r.fsync !== !1 && (r.fsyncWait !== !1 ? ut.retry.fsyncSync(i)(a) : ut.attempt.fsync(a)), ut.retry.closeSync(i)(a), a = null, r.chown && (r.chown.uid !== Nk || r.chown.gid !== Ok) && ut.attempt.chownSync(o, r.chown.uid, r.chown.gid), r.mode && r.mode !== Fm && ut.attempt.chmodSync(o, r.mode);
    try {
      ut.retry.renameSync(i)(o, e);
    } catch (h) {
      if (!Ik(h) || h.code !== "ENAMETOOLONG")
        throw h;
      ut.retry.renameSync(i)(o, ft.truncate(e));
    }
    s(), o = null;
  } finally {
    a && ut.attempt.closeSync(a), o && ft.purge(o);
  }
}
var su = { exports: {} }, Vv = {}, Er = {}, Nn = {}, go = {}, Nl = {}, Qs = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.regexpCode = e.getEsmExportName = e.getProperty = e.safeStringify = e.stringify = e.strConcat = e.addCodeArg = e.str = e._ = e.nil = e._Code = e.Name = e.IDENTIFIER = e._CodeOrName = void 0;
  class t {
  }
  e._CodeOrName = t, e.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
  class r extends t {
    constructor(w) {
      if (super(), !e.IDENTIFIER.test(w))
        throw new Error("CodeGen: name must be a valid identifier");
      this.str = w;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      return !1;
    }
    get names() {
      return { [this.str]: 1 };
    }
  }
  e.Name = r;
  class n extends t {
    constructor(w) {
      super(), this._items = typeof w == "string" ? [w] : w;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      if (this._items.length > 1)
        return !1;
      const w = this._items[0];
      return w === "" || w === '""';
    }
    get str() {
      var w;
      return (w = this._str) !== null && w !== void 0 ? w : this._str = this._items.reduce((P, C) => `${P}${C}`, "");
    }
    get names() {
      var w;
      return (w = this._names) !== null && w !== void 0 ? w : this._names = this._items.reduce((P, C) => (C instanceof r && (P[C.str] = (P[C.str] || 0) + 1), P), {});
    }
  }
  e._Code = n, e.nil = new n("");
  function i(m, ...w) {
    const P = [m[0]];
    let C = 0;
    for (; C < w.length; )
      a(P, w[C]), P.push(m[++C]);
    return new n(P);
  }
  e._ = i;
  const s = new n("+");
  function o(m, ...w) {
    const P = [p(m[0])];
    let C = 0;
    for (; C < w.length; )
      P.push(s), a(P, w[C]), P.push(s, p(m[++C]));
    return c(P), new n(P);
  }
  e.str = o;
  function a(m, w) {
    w instanceof n ? m.push(...w._items) : w instanceof r ? m.push(w) : m.push(f(w));
  }
  e.addCodeArg = a;
  function c(m) {
    let w = 1;
    for (; w < m.length - 1; ) {
      if (m[w] === s) {
        const P = u(m[w - 1], m[w + 1]);
        if (P !== void 0) {
          m.splice(w - 1, 3, P);
          continue;
        }
        m[w++] = "+";
      }
      w++;
    }
  }
  function u(m, w) {
    if (w === '""')
      return m;
    if (m === '""')
      return w;
    if (typeof m == "string")
      return w instanceof r || m[m.length - 1] !== '"' ? void 0 : typeof w != "string" ? `${m.slice(0, -1)}${w}"` : w[0] === '"' ? m.slice(0, -1) + w.slice(1) : void 0;
    if (typeof w == "string" && w[0] === '"' && !(m instanceof r))
      return `"${m}${w.slice(1)}`;
  }
  function l(m, w) {
    return w.emptyStr() ? m : m.emptyStr() ? w : o`${m}${w}`;
  }
  e.strConcat = l;
  function f(m) {
    return typeof m == "number" || typeof m == "boolean" || m === null ? m : p(Array.isArray(m) ? m.join(",") : m);
  }
  function h(m) {
    return new n(p(m));
  }
  e.stringify = h;
  function p(m) {
    return JSON.stringify(m).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  }
  e.safeStringify = p;
  function y(m) {
    return typeof m == "string" && e.IDENTIFIER.test(m) ? new n(`.${m}`) : i`[${m}]`;
  }
  e.getProperty = y;
  function _(m) {
    if (typeof m == "string" && e.IDENTIFIER.test(m))
      return new n(`${m}`);
    throw new Error(`CodeGen: invalid export name: ${m}, use explicit $id name mapping`);
  }
  e.getEsmExportName = _;
  function v(m) {
    return new n(m.toString());
  }
  e.regexpCode = v;
})(Qs);
var Ol = {}, Mm;
function Um() {
  return Mm || (Mm = 1, function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.ValueScope = e.ValueScopeName = e.Scope = e.varKinds = e.UsedValueState = void 0;
    const t = Qs;
    class r extends Error {
      constructor(u) {
        super(`CodeGen: "code" for ${u} not defined`), this.value = u.value;
      }
    }
    var n;
    (function(c) {
      c[c.Started = 0] = "Started", c[c.Completed = 1] = "Completed";
    })(n || (e.UsedValueState = n = {})), e.varKinds = {
      const: new t.Name("const"),
      let: new t.Name("let"),
      var: new t.Name("var")
    };
    class i {
      constructor({ prefixes: u, parent: l } = {}) {
        this._names = {}, this._prefixes = u, this._parent = l;
      }
      toName(u) {
        return u instanceof t.Name ? u : this.name(u);
      }
      name(u) {
        return new t.Name(this._newName(u));
      }
      _newName(u) {
        const l = this._names[u] || this._nameGroup(u);
        return `${u}${l.index++}`;
      }
      _nameGroup(u) {
        var l, f;
        if (!((f = (l = this._parent) === null || l === void 0 ? void 0 : l._prefixes) === null || f === void 0) && f.has(u) || this._prefixes && !this._prefixes.has(u))
          throw new Error(`CodeGen: prefix "${u}" is not allowed in this scope`);
        return this._names[u] = { prefix: u, index: 0 };
      }
    }
    e.Scope = i;
    class s extends t.Name {
      constructor(u, l) {
        super(l), this.prefix = u;
      }
      setValue(u, { property: l, itemIndex: f }) {
        this.value = u, this.scopePath = (0, t._)`.${new t.Name(l)}[${f}]`;
      }
    }
    e.ValueScopeName = s;
    const o = (0, t._)`\n`;
    class a extends i {
      constructor(u) {
        super(u), this._values = {}, this._scope = u.scope, this.opts = { ...u, _n: u.lines ? o : t.nil };
      }
      get() {
        return this._scope;
      }
      name(u) {
        return new s(u, this._newName(u));
      }
      value(u, l) {
        var f;
        if (l.ref === void 0)
          throw new Error("CodeGen: ref must be passed in value");
        const h = this.toName(u), { prefix: p } = h, y = (f = l.key) !== null && f !== void 0 ? f : l.ref;
        let _ = this._values[p];
        if (_) {
          const w = _.get(y);
          if (w)
            return w;
        } else
          _ = this._values[p] = /* @__PURE__ */ new Map();
        _.set(y, h);
        const v = this._scope[p] || (this._scope[p] = []), m = v.length;
        return v[m] = l.ref, h.setValue(l, { property: p, itemIndex: m }), h;
      }
      getValue(u, l) {
        const f = this._values[u];
        if (f)
          return f.get(l);
      }
      scopeRefs(u, l = this._values) {
        return this._reduceValues(l, (f) => {
          if (f.scopePath === void 0)
            throw new Error(`CodeGen: name "${f}" has no value`);
          return (0, t._)`${u}${f.scopePath}`;
        });
      }
      scopeCode(u = this._values, l, f) {
        return this._reduceValues(u, (h) => {
          if (h.value === void 0)
            throw new Error(`CodeGen: name "${h}" has no value`);
          return h.value.code;
        }, l, f);
      }
      _reduceValues(u, l, f = {}, h) {
        let p = t.nil;
        for (const y in u) {
          const _ = u[y];
          if (!_)
            continue;
          const v = f[y] = f[y] || /* @__PURE__ */ new Map();
          _.forEach((m) => {
            if (v.has(m))
              return;
            v.set(m, n.Started);
            let w = l(m);
            if (w) {
              const P = this.opts.es5 ? e.varKinds.var : e.varKinds.const;
              p = (0, t._)`${p}${P} ${m} = ${w};${this.opts._n}`;
            } else if (w = h == null ? void 0 : h(m))
              p = (0, t._)`${p}${w}${this.opts._n}`;
            else
              throw new r(m);
            v.set(m, n.Completed);
          });
        }
        return p;
      }
    }
    e.ValueScope = a;
  }(Ol)), Ol;
}
var xm;
function me() {
  return xm || (xm = 1, function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.or = e.and = e.not = e.CodeGen = e.operators = e.varKinds = e.ValueScopeName = e.ValueScope = e.Scope = e.Name = e.regexpCode = e.stringify = e.getProperty = e.nil = e.strConcat = e.str = e._ = void 0;
    const t = Qs, r = Um();
    var n = Qs;
    Object.defineProperty(e, "_", { enumerable: !0, get: function() {
      return n._;
    } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
      return n.str;
    } }), Object.defineProperty(e, "strConcat", { enumerable: !0, get: function() {
      return n.strConcat;
    } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
      return n.nil;
    } }), Object.defineProperty(e, "getProperty", { enumerable: !0, get: function() {
      return n.getProperty;
    } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
      return n.stringify;
    } }), Object.defineProperty(e, "regexpCode", { enumerable: !0, get: function() {
      return n.regexpCode;
    } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
      return n.Name;
    } });
    var i = Um();
    Object.defineProperty(e, "Scope", { enumerable: !0, get: function() {
      return i.Scope;
    } }), Object.defineProperty(e, "ValueScope", { enumerable: !0, get: function() {
      return i.ValueScope;
    } }), Object.defineProperty(e, "ValueScopeName", { enumerable: !0, get: function() {
      return i.ValueScopeName;
    } }), Object.defineProperty(e, "varKinds", { enumerable: !0, get: function() {
      return i.varKinds;
    } }), e.operators = {
      GT: new t._Code(">"),
      GTE: new t._Code(">="),
      LT: new t._Code("<"),
      LTE: new t._Code("<="),
      EQ: new t._Code("==="),
      NEQ: new t._Code("!=="),
      NOT: new t._Code("!"),
      OR: new t._Code("||"),
      AND: new t._Code("&&"),
      ADD: new t._Code("+")
    };
    class s {
      optimizeNodes() {
        return this;
      }
      optimizeNames(d, $) {
        return this;
      }
    }
    class o extends s {
      constructor(d, $, A) {
        super(), this.varKind = d, this.name = $, this.rhs = A;
      }
      render({ es5: d, _n: $ }) {
        const A = d ? r.varKinds.var : this.varKind, E = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
        return `${A} ${this.name}${E};` + $;
      }
      optimizeNames(d, $) {
        if (d[this.name.str])
          return this.rhs && (this.rhs = M(this.rhs, d, $)), this;
      }
      get names() {
        return this.rhs instanceof t._CodeOrName ? this.rhs.names : {};
      }
    }
    class a extends s {
      constructor(d, $, A) {
        super(), this.lhs = d, this.rhs = $, this.sideEffects = A;
      }
      render({ _n: d }) {
        return `${this.lhs} = ${this.rhs};` + d;
      }
      optimizeNames(d, $) {
        if (!(this.lhs instanceof t.Name && !d[this.lhs.str] && !this.sideEffects))
          return this.rhs = M(this.rhs, d, $), this;
      }
      get names() {
        const d = this.lhs instanceof t.Name ? {} : { ...this.lhs.names };
        return Q(d, this.rhs);
      }
    }
    class c extends a {
      constructor(d, $, A, E) {
        super(d, A, E), this.op = $;
      }
      render({ _n: d }) {
        return `${this.lhs} ${this.op}= ${this.rhs};` + d;
      }
    }
    class u extends s {
      constructor(d) {
        super(), this.label = d, this.names = {};
      }
      render({ _n: d }) {
        return `${this.label}:` + d;
      }
    }
    class l extends s {
      constructor(d) {
        super(), this.label = d, this.names = {};
      }
      render({ _n: d }) {
        return `break${this.label ? ` ${this.label}` : ""};` + d;
      }
    }
    class f extends s {
      constructor(d) {
        super(), this.error = d;
      }
      render({ _n: d }) {
        return `throw ${this.error};` + d;
      }
      get names() {
        return this.error.names;
      }
    }
    class h extends s {
      constructor(d) {
        super(), this.code = d;
      }
      render({ _n: d }) {
        return `${this.code};` + d;
      }
      optimizeNodes() {
        return `${this.code}` ? this : void 0;
      }
      optimizeNames(d, $) {
        return this.code = M(this.code, d, $), this;
      }
      get names() {
        return this.code instanceof t._CodeOrName ? this.code.names : {};
      }
    }
    class p extends s {
      constructor(d = []) {
        super(), this.nodes = d;
      }
      render(d) {
        return this.nodes.reduce(($, A) => $ + A.render(d), "");
      }
      optimizeNodes() {
        const { nodes: d } = this;
        let $ = d.length;
        for (; $--; ) {
          const A = d[$].optimizeNodes();
          Array.isArray(A) ? d.splice($, 1, ...A) : A ? d[$] = A : d.splice($, 1);
        }
        return d.length > 0 ? this : void 0;
      }
      optimizeNames(d, $) {
        const { nodes: A } = this;
        let E = A.length;
        for (; E--; ) {
          const g = A[E];
          g.optimizeNames(d, $) || (U(d, g.names), A.splice(E, 1));
        }
        return A.length > 0 ? this : void 0;
      }
      get names() {
        return this.nodes.reduce((d, $) => G(d, $.names), {});
      }
    }
    class y extends p {
      render(d) {
        return "{" + d._n + super.render(d) + "}" + d._n;
      }
    }
    class _ extends p {
    }
    class v extends y {
    }
    v.kind = "else";
    class m extends y {
      constructor(d, $) {
        super($), this.condition = d;
      }
      render(d) {
        let $ = `if(${this.condition})` + super.render(d);
        return this.else && ($ += "else " + this.else.render(d)), $;
      }
      optimizeNodes() {
        super.optimizeNodes();
        const d = this.condition;
        if (d === !0)
          return this.nodes;
        let $ = this.else;
        if ($) {
          const A = $.optimizeNodes();
          $ = this.else = Array.isArray(A) ? new v(A) : A;
        }
        if ($)
          return d === !1 ? $ instanceof m ? $ : $.nodes : this.nodes.length ? this : new m(K(d), $ instanceof m ? [$] : $.nodes);
        if (!(d === !1 || !this.nodes.length))
          return this;
      }
      optimizeNames(d, $) {
        var A;
        if (this.else = (A = this.else) === null || A === void 0 ? void 0 : A.optimizeNames(d, $), !!(super.optimizeNames(d, $) || this.else))
          return this.condition = M(this.condition, d, $), this;
      }
      get names() {
        const d = super.names;
        return Q(d, this.condition), this.else && G(d, this.else.names), d;
      }
    }
    m.kind = "if";
    class w extends y {
    }
    w.kind = "for";
    class P extends w {
      constructor(d) {
        super(), this.iteration = d;
      }
      render(d) {
        return `for(${this.iteration})` + super.render(d);
      }
      optimizeNames(d, $) {
        if (super.optimizeNames(d, $))
          return this.iteration = M(this.iteration, d, $), this;
      }
      get names() {
        return G(super.names, this.iteration.names);
      }
    }
    class C extends w {
      constructor(d, $, A, E) {
        super(), this.varKind = d, this.name = $, this.from = A, this.to = E;
      }
      render(d) {
        const $ = d.es5 ? r.varKinds.var : this.varKind, { name: A, from: E, to: g } = this;
        return `for(${$} ${A}=${E}; ${A}<${g}; ${A}++)` + super.render(d);
      }
      get names() {
        const d = Q(super.names, this.from);
        return Q(d, this.to);
      }
    }
    class L extends w {
      constructor(d, $, A, E) {
        super(), this.loop = d, this.varKind = $, this.name = A, this.iterable = E;
      }
      render(d) {
        return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(d);
      }
      optimizeNames(d, $) {
        if (super.optimizeNames(d, $))
          return this.iterable = M(this.iterable, d, $), this;
      }
      get names() {
        return G(super.names, this.iterable.names);
      }
    }
    class W extends y {
      constructor(d, $, A) {
        super(), this.name = d, this.args = $, this.async = A;
      }
      render(d) {
        return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(d);
      }
    }
    W.kind = "func";
    class Y extends p {
      render(d) {
        return "return " + super.render(d);
      }
    }
    Y.kind = "return";
    class ue extends y {
      render(d) {
        let $ = "try" + super.render(d);
        return this.catch && ($ += this.catch.render(d)), this.finally && ($ += this.finally.render(d)), $;
      }
      optimizeNodes() {
        var d, $;
        return super.optimizeNodes(), (d = this.catch) === null || d === void 0 || d.optimizeNodes(), ($ = this.finally) === null || $ === void 0 || $.optimizeNodes(), this;
      }
      optimizeNames(d, $) {
        var A, E;
        return super.optimizeNames(d, $), (A = this.catch) === null || A === void 0 || A.optimizeNames(d, $), (E = this.finally) === null || E === void 0 || E.optimizeNames(d, $), this;
      }
      get names() {
        const d = super.names;
        return this.catch && G(d, this.catch.names), this.finally && G(d, this.finally.names), d;
      }
    }
    class R extends y {
      constructor(d) {
        super(), this.error = d;
      }
      render(d) {
        return `catch(${this.error})` + super.render(d);
      }
    }
    R.kind = "catch";
    class ne extends y {
      render(d) {
        return "finally" + super.render(d);
      }
    }
    ne.kind = "finally";
    class B {
      constructor(d, $ = {}) {
        this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = { ...$, _n: $.lines ? `
` : "" }, this._extScope = d, this._scope = new r.Scope({ parent: d }), this._nodes = [new _()];
      }
      toString() {
        return this._root.render(this.opts);
      }
      // returns unique name in the internal scope
      name(d) {
        return this._scope.name(d);
      }
      // reserves unique name in the external scope
      scopeName(d) {
        return this._extScope.name(d);
      }
      // reserves unique name in the external scope and assigns value to it
      scopeValue(d, $) {
        const A = this._extScope.value(d, $);
        return (this._values[A.prefix] || (this._values[A.prefix] = /* @__PURE__ */ new Set())).add(A), A;
      }
      getScopeValue(d, $) {
        return this._extScope.getValue(d, $);
      }
      // return code that assigns values in the external scope to the names that are used internally
      // (same names that were returned by gen.scopeName or gen.scopeValue)
      scopeRefs(d) {
        return this._extScope.scopeRefs(d, this._values);
      }
      scopeCode() {
        return this._extScope.scopeCode(this._values);
      }
      _def(d, $, A, E) {
        const g = this._scope.toName($);
        return A !== void 0 && E && (this._constants[g.str] = A), this._leafNode(new o(d, g, A)), g;
      }
      // `const` declaration (`var` in es5 mode)
      const(d, $, A) {
        return this._def(r.varKinds.const, d, $, A);
      }
      // `let` declaration with optional assignment (`var` in es5 mode)
      let(d, $, A) {
        return this._def(r.varKinds.let, d, $, A);
      }
      // `var` declaration with optional assignment
      var(d, $, A) {
        return this._def(r.varKinds.var, d, $, A);
      }
      // assignment code
      assign(d, $, A) {
        return this._leafNode(new a(d, $, A));
      }
      // `+=` code
      add(d, $) {
        return this._leafNode(new c(d, e.operators.ADD, $));
      }
      // appends passed SafeExpr to code or executes Block
      code(d) {
        return typeof d == "function" ? d() : d !== t.nil && this._leafNode(new h(d)), this;
      }
      // returns code for object literal for the passed argument list of key-value pairs
      object(...d) {
        const $ = ["{"];
        for (const [A, E] of d)
          $.length > 1 && $.push(","), $.push(A), (A !== E || this.opts.es5) && ($.push(":"), (0, t.addCodeArg)($, E));
        return $.push("}"), new t._Code($);
      }
      // `if` clause (or statement if `thenBody` and, optionally, `elseBody` are passed)
      if(d, $, A) {
        if (this._blockNode(new m(d)), $ && A)
          this.code($).else().code(A).endIf();
        else if ($)
          this.code($).endIf();
        else if (A)
          throw new Error('CodeGen: "else" body without "then" body');
        return this;
      }
      // `else if` clause - invalid without `if` or after `else` clauses
      elseIf(d) {
        return this._elseNode(new m(d));
      }
      // `else` clause - only valid after `if` or `else if` clauses
      else() {
        return this._elseNode(new v());
      }
      // end `if` statement (needed if gen.if was used only with condition)
      endIf() {
        return this._endBlockNode(m, v);
      }
      _for(d, $) {
        return this._blockNode(d), $ && this.code($).endFor(), this;
      }
      // a generic `for` clause (or statement if `forBody` is passed)
      for(d, $) {
        return this._for(new P(d), $);
      }
      // `for` statement for a range of values
      forRange(d, $, A, E, g = this.opts.es5 ? r.varKinds.var : r.varKinds.let) {
        const j = this._scope.toName(d);
        return this._for(new C(g, j, $, A), () => E(j));
      }
      // `for-of` statement (in es5 mode replace with a normal for loop)
      forOf(d, $, A, E = r.varKinds.const) {
        const g = this._scope.toName(d);
        if (this.opts.es5) {
          const j = $ instanceof t.Name ? $ : this.var("_arr", $);
          return this.forRange("_i", 0, (0, t._)`${j}.length`, (O) => {
            this.var(g, (0, t._)`${j}[${O}]`), A(g);
          });
        }
        return this._for(new L("of", E, g, $), () => A(g));
      }
      // `for-in` statement.
      // With option `ownProperties` replaced with a `for-of` loop for object keys
      forIn(d, $, A, E = this.opts.es5 ? r.varKinds.var : r.varKinds.const) {
        if (this.opts.ownProperties)
          return this.forOf(d, (0, t._)`Object.keys(${$})`, A);
        const g = this._scope.toName(d);
        return this._for(new L("in", E, g, $), () => A(g));
      }
      // end `for` loop
      endFor() {
        return this._endBlockNode(w);
      }
      // `label` statement
      label(d) {
        return this._leafNode(new u(d));
      }
      // `break` statement
      break(d) {
        return this._leafNode(new l(d));
      }
      // `return` statement
      return(d) {
        const $ = new Y();
        if (this._blockNode($), this.code(d), $.nodes.length !== 1)
          throw new Error('CodeGen: "return" should have one node');
        return this._endBlockNode(Y);
      }
      // `try` statement
      try(d, $, A) {
        if (!$ && !A)
          throw new Error('CodeGen: "try" without "catch" and "finally"');
        const E = new ue();
        if (this._blockNode(E), this.code(d), $) {
          const g = this.name("e");
          this._currNode = E.catch = new R(g), $(g);
        }
        return A && (this._currNode = E.finally = new ne(), this.code(A)), this._endBlockNode(R, ne);
      }
      // `throw` statement
      throw(d) {
        return this._leafNode(new f(d));
      }
      // start self-balancing block
      block(d, $) {
        return this._blockStarts.push(this._nodes.length), d && this.code(d).endBlock($), this;
      }
      // end the current self-balancing block
      endBlock(d) {
        const $ = this._blockStarts.pop();
        if ($ === void 0)
          throw new Error("CodeGen: not in self-balancing block");
        const A = this._nodes.length - $;
        if (A < 0 || d !== void 0 && A !== d)
          throw new Error(`CodeGen: wrong number of nodes: ${A} vs ${d} expected`);
        return this._nodes.length = $, this;
      }
      // `function` heading (or definition if funcBody is passed)
      func(d, $ = t.nil, A, E) {
        return this._blockNode(new W(d, $, A)), E && this.code(E).endFunc(), this;
      }
      // end function definition
      endFunc() {
        return this._endBlockNode(W);
      }
      optimize(d = 1) {
        for (; d-- > 0; )
          this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants);
      }
      _leafNode(d) {
        return this._currNode.nodes.push(d), this;
      }
      _blockNode(d) {
        this._currNode.nodes.push(d), this._nodes.push(d);
      }
      _endBlockNode(d, $) {
        const A = this._currNode;
        if (A instanceof d || $ && A instanceof $)
          return this._nodes.pop(), this;
        throw new Error(`CodeGen: not in block "${$ ? `${d.kind}/${$.kind}` : d.kind}"`);
      }
      _elseNode(d) {
        const $ = this._currNode;
        if (!($ instanceof m))
          throw new Error('CodeGen: "else" without "if"');
        return this._currNode = $.else = d, this;
      }
      get _root() {
        return this._nodes[0];
      }
      get _currNode() {
        const d = this._nodes;
        return d[d.length - 1];
      }
      set _currNode(d) {
        const $ = this._nodes;
        $[$.length - 1] = d;
      }
    }
    e.CodeGen = B;
    function G(b, d) {
      for (const $ in d)
        b[$] = (b[$] || 0) + (d[$] || 0);
      return b;
    }
    function Q(b, d) {
      return d instanceof t._CodeOrName ? G(b, d.names) : b;
    }
    function M(b, d, $) {
      if (b instanceof t.Name)
        return A(b);
      if (!E(b))
        return b;
      return new t._Code(b._items.reduce((g, j) => (j instanceof t.Name && (j = A(j)), j instanceof t._Code ? g.push(...j._items) : g.push(j), g), []));
      function A(g) {
        const j = $[g.str];
        return j === void 0 || d[g.str] !== 1 ? g : (delete d[g.str], j);
      }
      function E(g) {
        return g instanceof t._Code && g._items.some((j) => j instanceof t.Name && d[j.str] === 1 && $[j.str] !== void 0);
      }
    }
    function U(b, d) {
      for (const $ in d)
        b[$] = (b[$] || 0) - (d[$] || 0);
    }
    function K(b) {
      return typeof b == "boolean" || typeof b == "number" || b === null ? !b : (0, t._)`!${N(b)}`;
    }
    e.not = K;
    const q = S(e.operators.AND);
    function J(...b) {
      return b.reduce(q);
    }
    e.and = J;
    const z = S(e.operators.OR);
    function k(...b) {
      return b.reduce(z);
    }
    e.or = k;
    function S(b) {
      return (d, $) => d === t.nil ? $ : $ === t.nil ? d : (0, t._)`${N(d)} ${b} ${N($)}`;
    }
    function N(b) {
      return b instanceof t.Name ? b : (0, t._)`(${b})`;
    }
  }(Nl)), Nl;
}
var Z = {};
Object.defineProperty(Z, "__esModule", { value: !0 });
Z.checkStrictMode = Z.getErrorPath = Z.Type = Z.useFunc = Z.setEvaluated = Z.evaluatedPropsToName = Z.mergeEvaluated = Z.eachItem = Z.unescapeJsonPointer = Z.escapeJsonPointer = Z.escapeFragment = Z.unescapeFragment = Z.schemaRefOrVal = Z.schemaHasRulesButRef = Z.schemaHasRules = Z.checkUnknownRules = Z.alwaysValidSchema = Z.toHash = void 0;
const Ae = me(), Lk = Qs;
function Mk(e) {
  const t = {};
  for (const r of e)
    t[r] = !0;
  return t;
}
Z.toHash = Mk;
function Uk(e, t) {
  return typeof t == "boolean" ? t : Object.keys(t).length === 0 ? !0 : (Hv(e, t), !Gv(t, e.self.RULES.all));
}
Z.alwaysValidSchema = Uk;
function Hv(e, t = e.schema) {
  const { opts: r, self: n } = e;
  if (!r.strictSchema || typeof t == "boolean")
    return;
  const i = n.RULES.keywords;
  for (const s in t)
    i[s] || Wv(e, `unknown keyword: "${s}"`);
}
Z.checkUnknownRules = Hv;
function Gv(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (t[r])
      return !0;
  return !1;
}
Z.schemaHasRules = Gv;
function xk(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (r !== "$ref" && t.all[r])
      return !0;
  return !1;
}
Z.schemaHasRulesButRef = xk;
function qk({ topSchemaRef: e, schemaPath: t }, r, n, i) {
  if (!i) {
    if (typeof r == "number" || typeof r == "boolean")
      return r;
    if (typeof r == "string")
      return (0, Ae._)`${r}`;
  }
  return (0, Ae._)`${e}${t}${(0, Ae.getProperty)(n)}`;
}
Z.schemaRefOrVal = qk;
function Bk(e) {
  return zv(decodeURIComponent(e));
}
Z.unescapeFragment = Bk;
function Vk(e) {
  return encodeURIComponent(lf(e));
}
Z.escapeFragment = Vk;
function lf(e) {
  return typeof e == "number" ? `${e}` : e.replace(/~/g, "~0").replace(/\//g, "~1");
}
Z.escapeJsonPointer = lf;
function zv(e) {
  return e.replace(/~1/g, "/").replace(/~0/g, "~");
}
Z.unescapeJsonPointer = zv;
function Hk(e, t) {
  if (Array.isArray(e))
    for (const r of e)
      t(r);
  else
    t(e);
}
Z.eachItem = Hk;
function qm({ mergeNames: e, mergeToName: t, mergeValues: r, resultToName: n }) {
  return (i, s, o, a) => {
    const c = o === void 0 ? s : o instanceof Ae.Name ? (s instanceof Ae.Name ? e(i, s, o) : t(i, s, o), o) : s instanceof Ae.Name ? (t(i, o, s), s) : r(s, o);
    return a === Ae.Name && !(c instanceof Ae.Name) ? n(i, c) : c;
  };
}
Z.mergeEvaluated = {
  props: qm({
    mergeNames: (e, t, r) => e.if((0, Ae._)`${r} !== true && ${t} !== undefined`, () => {
      e.if((0, Ae._)`${t} === true`, () => e.assign(r, !0), () => e.assign(r, (0, Ae._)`${r} || {}`).code((0, Ae._)`Object.assign(${r}, ${t})`));
    }),
    mergeToName: (e, t, r) => e.if((0, Ae._)`${r} !== true`, () => {
      t === !0 ? e.assign(r, !0) : (e.assign(r, (0, Ae._)`${r} || {}`), uf(e, r, t));
    }),
    mergeValues: (e, t) => e === !0 ? !0 : { ...e, ...t },
    resultToName: Kv
  }),
  items: qm({
    mergeNames: (e, t, r) => e.if((0, Ae._)`${r} !== true && ${t} !== undefined`, () => e.assign(r, (0, Ae._)`${t} === true ? true : ${r} > ${t} ? ${r} : ${t}`)),
    mergeToName: (e, t, r) => e.if((0, Ae._)`${r} !== true`, () => e.assign(r, t === !0 ? !0 : (0, Ae._)`${r} > ${t} ? ${r} : ${t}`)),
    mergeValues: (e, t) => e === !0 ? !0 : Math.max(e, t),
    resultToName: (e, t) => e.var("items", t)
  })
};
function Kv(e, t) {
  if (t === !0)
    return e.var("props", !0);
  const r = e.var("props", (0, Ae._)`{}`);
  return t !== void 0 && uf(e, r, t), r;
}
Z.evaluatedPropsToName = Kv;
function uf(e, t, r) {
  Object.keys(r).forEach((n) => e.assign((0, Ae._)`${t}${(0, Ae.getProperty)(n)}`, !0));
}
Z.setEvaluated = uf;
const Bm = {};
function Gk(e, t) {
  return e.scopeValue("func", {
    ref: t,
    code: Bm[t.code] || (Bm[t.code] = new Lk._Code(t.code))
  });
}
Z.useFunc = Gk;
var ou;
(function(e) {
  e[e.Num = 0] = "Num", e[e.Str = 1] = "Str";
})(ou || (Z.Type = ou = {}));
function zk(e, t, r) {
  if (e instanceof Ae.Name) {
    const n = t === ou.Num;
    return r ? n ? (0, Ae._)`"[" + ${e} + "]"` : (0, Ae._)`"['" + ${e} + "']"` : n ? (0, Ae._)`"/" + ${e}` : (0, Ae._)`"/" + ${e}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
  }
  return r ? (0, Ae.getProperty)(e).toString() : "/" + lf(e);
}
Z.getErrorPath = zk;
function Wv(e, t, r = e.opts.strictSchema) {
  if (r) {
    if (t = `strict mode: ${t}`, r === !0)
      throw new Error(t);
    e.self.logger.warn(t);
  }
}
Z.checkStrictMode = Wv;
var Ko = {}, Vm;
function or() {
  if (Vm) return Ko;
  Vm = 1, Object.defineProperty(Ko, "__esModule", { value: !0 });
  const e = me(), t = {
    // validation function arguments
    data: new e.Name("data"),
    // data passed to validation function
    // args passed from referencing schema
    valCxt: new e.Name("valCxt"),
    // validation/data context - should not be used directly, it is destructured to the names below
    instancePath: new e.Name("instancePath"),
    parentData: new e.Name("parentData"),
    parentDataProperty: new e.Name("parentDataProperty"),
    rootData: new e.Name("rootData"),
    // root data - same as the data passed to the first/top validation function
    dynamicAnchors: new e.Name("dynamicAnchors"),
    // used to support recursiveRef and dynamicRef
    // function scoped variables
    vErrors: new e.Name("vErrors"),
    // null or array of validation errors
    errors: new e.Name("errors"),
    // counter of validation errors
    this: new e.Name("this"),
    // "globals"
    self: new e.Name("self"),
    scope: new e.Name("scope"),
    // JTD serialize/parse name for JSON string and position
    json: new e.Name("json"),
    jsonPos: new e.Name("jsonPos"),
    jsonLen: new e.Name("jsonLen"),
    jsonPart: new e.Name("jsonPart")
  };
  return Ko.default = t, Ko;
}
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.extendErrors = e.resetErrorsCount = e.reportExtraError = e.reportError = e.keyword$DataError = e.keywordError = void 0;
  const t = me(), r = Z, n = or();
  e.keywordError = {
    message: ({ keyword: v }) => (0, t.str)`must pass "${v}" keyword validation`
  }, e.keyword$DataError = {
    message: ({ keyword: v, schemaType: m }) => m ? (0, t.str)`"${v}" keyword must be ${m} ($data)` : (0, t.str)`"${v}" keyword is invalid ($data)`
  };
  function i(v, m = e.keywordError, w, P) {
    const { it: C } = v, { gen: L, compositeRule: W, allErrors: Y } = C, ue = f(v, m, w);
    P ?? (W || Y) ? c(L, ue) : u(C, (0, t._)`[${ue}]`);
  }
  e.reportError = i;
  function s(v, m = e.keywordError, w) {
    const { it: P } = v, { gen: C, compositeRule: L, allErrors: W } = P, Y = f(v, m, w);
    c(C, Y), L || W || u(P, n.default.vErrors);
  }
  e.reportExtraError = s;
  function o(v, m) {
    v.assign(n.default.errors, m), v.if((0, t._)`${n.default.vErrors} !== null`, () => v.if(m, () => v.assign((0, t._)`${n.default.vErrors}.length`, m), () => v.assign(n.default.vErrors, null)));
  }
  e.resetErrorsCount = o;
  function a({ gen: v, keyword: m, schemaValue: w, data: P, errsCount: C, it: L }) {
    if (C === void 0)
      throw new Error("ajv implementation error");
    const W = v.name("err");
    v.forRange("i", C, n.default.errors, (Y) => {
      v.const(W, (0, t._)`${n.default.vErrors}[${Y}]`), v.if((0, t._)`${W}.instancePath === undefined`, () => v.assign((0, t._)`${W}.instancePath`, (0, t.strConcat)(n.default.instancePath, L.errorPath))), v.assign((0, t._)`${W}.schemaPath`, (0, t.str)`${L.errSchemaPath}/${m}`), L.opts.verbose && (v.assign((0, t._)`${W}.schema`, w), v.assign((0, t._)`${W}.data`, P));
    });
  }
  e.extendErrors = a;
  function c(v, m) {
    const w = v.const("err", m);
    v.if((0, t._)`${n.default.vErrors} === null`, () => v.assign(n.default.vErrors, (0, t._)`[${w}]`), (0, t._)`${n.default.vErrors}.push(${w})`), v.code((0, t._)`${n.default.errors}++`);
  }
  function u(v, m) {
    const { gen: w, validateName: P, schemaEnv: C } = v;
    C.$async ? w.throw((0, t._)`new ${v.ValidationError}(${m})`) : (w.assign((0, t._)`${P}.errors`, m), w.return(!1));
  }
  const l = {
    keyword: new t.Name("keyword"),
    schemaPath: new t.Name("schemaPath"),
    // also used in JTD errors
    params: new t.Name("params"),
    propertyName: new t.Name("propertyName"),
    message: new t.Name("message"),
    schema: new t.Name("schema"),
    parentSchema: new t.Name("parentSchema")
  };
  function f(v, m, w) {
    const { createErrors: P } = v.it;
    return P === !1 ? (0, t._)`{}` : h(v, m, w);
  }
  function h(v, m, w = {}) {
    const { gen: P, it: C } = v, L = [
      p(C, w),
      y(v, w)
    ];
    return _(v, m, L), P.object(...L);
  }
  function p({ errorPath: v }, { instancePath: m }) {
    const w = m ? (0, t.str)`${v}${(0, r.getErrorPath)(m, r.Type.Str)}` : v;
    return [n.default.instancePath, (0, t.strConcat)(n.default.instancePath, w)];
  }
  function y({ keyword: v, it: { errSchemaPath: m } }, { schemaPath: w, parentSchema: P }) {
    let C = P ? m : (0, t.str)`${m}/${v}`;
    return w && (C = (0, t.str)`${C}${(0, r.getErrorPath)(w, r.Type.Str)}`), [l.schemaPath, C];
  }
  function _(v, { params: m, message: w }, P) {
    const { keyword: C, data: L, schemaValue: W, it: Y } = v, { opts: ue, propertyName: R, topSchemaRef: ne, schemaPath: B } = Y;
    P.push([l.keyword, C], [l.params, typeof m == "function" ? m(v) : m || (0, t._)`{}`]), ue.messages && P.push([l.message, typeof w == "function" ? w(v) : w]), ue.verbose && P.push([l.schema, W], [l.parentSchema, (0, t._)`${ne}${B}`], [n.default.data, L]), R && P.push([l.propertyName, R]);
  }
})(go);
var Hm;
function Kk() {
  if (Hm) return Nn;
  Hm = 1, Object.defineProperty(Nn, "__esModule", { value: !0 }), Nn.boolOrEmptySchema = Nn.topBoolOrEmptySchema = void 0;
  const e = go, t = me(), r = or(), n = {
    message: "boolean schema is false"
  };
  function i(a) {
    const { gen: c, schema: u, validateName: l } = a;
    u === !1 ? o(a, !1) : typeof u == "object" && u.$async === !0 ? c.return(r.default.data) : (c.assign((0, t._)`${l}.errors`, null), c.return(!0));
  }
  Nn.topBoolOrEmptySchema = i;
  function s(a, c) {
    const { gen: u, schema: l } = a;
    l === !1 ? (u.var(c, !1), o(a)) : u.var(c, !0);
  }
  Nn.boolOrEmptySchema = s;
  function o(a, c) {
    const { gen: u, data: l } = a, f = {
      gen: u,
      keyword: "false schema",
      data: l,
      schema: !1,
      schemaCode: !1,
      schemaValue: !1,
      params: {},
      it: a
    };
    (0, e.reportError)(f, n, void 0, c);
  }
  return Nn;
}
var He = {}, Kn = {};
Object.defineProperty(Kn, "__esModule", { value: !0 });
Kn.getRules = Kn.isJSONType = void 0;
const Wk = ["string", "number", "integer", "boolean", "null", "object", "array"], Yk = new Set(Wk);
function Jk(e) {
  return typeof e == "string" && Yk.has(e);
}
Kn.isJSONType = Jk;
function Xk() {
  const e = {
    number: { type: "number", rules: [] },
    string: { type: "string", rules: [] },
    array: { type: "array", rules: [] },
    object: { type: "object", rules: [] }
  };
  return {
    types: { ...e, integer: !0, boolean: !0, null: !0 },
    rules: [{ rules: [] }, e.number, e.string, e.array, e.object],
    post: { rules: [] },
    all: {},
    keywords: {}
  };
}
Kn.getRules = Xk;
var Sr = {}, Gm;
function Yv() {
  if (Gm) return Sr;
  Gm = 1, Object.defineProperty(Sr, "__esModule", { value: !0 }), Sr.shouldUseRule = Sr.shouldUseGroup = Sr.schemaHasRulesForType = void 0;
  function e({ schema: n, self: i }, s) {
    const o = i.RULES.types[s];
    return o && o !== !0 && t(n, o);
  }
  Sr.schemaHasRulesForType = e;
  function t(n, i) {
    return i.rules.some((s) => r(n, s));
  }
  Sr.shouldUseGroup = t;
  function r(n, i) {
    var s;
    return n[i.keyword] !== void 0 || ((s = i.definition.implements) === null || s === void 0 ? void 0 : s.some((o) => n[o] !== void 0));
  }
  return Sr.shouldUseRule = r, Sr;
}
Object.defineProperty(He, "__esModule", { value: !0 });
He.reportTypeError = He.checkDataTypes = He.checkDataType = He.coerceAndCheckDataType = He.getJSONTypes = He.getSchemaTypes = He.DataType = void 0;
const Qk = Kn, Zk = Yv(), eD = go, he = me(), Jv = Z;
var Ti;
(function(e) {
  e[e.Correct = 0] = "Correct", e[e.Wrong = 1] = "Wrong";
})(Ti || (He.DataType = Ti = {}));
function tD(e) {
  const t = Xv(e.type);
  if (t.includes("null")) {
    if (e.nullable === !1)
      throw new Error("type: null contradicts nullable: false");
  } else {
    if (!t.length && e.nullable !== void 0)
      throw new Error('"nullable" cannot be used without "type"');
    e.nullable === !0 && t.push("null");
  }
  return t;
}
He.getSchemaTypes = tD;
function Xv(e) {
  const t = Array.isArray(e) ? e : e ? [e] : [];
  if (t.every(Qk.isJSONType))
    return t;
  throw new Error("type must be JSONType or JSONType[]: " + t.join(","));
}
He.getJSONTypes = Xv;
function rD(e, t) {
  const { gen: r, data: n, opts: i } = e, s = nD(t, i.coerceTypes), o = t.length > 0 && !(s.length === 0 && t.length === 1 && (0, Zk.schemaHasRulesForType)(e, t[0]));
  if (o) {
    const a = ff(t, n, i.strictNumbers, Ti.Wrong);
    r.if(a, () => {
      s.length ? iD(e, t, s) : df(e);
    });
  }
  return o;
}
He.coerceAndCheckDataType = rD;
const Qv = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean", "null"]);
function nD(e, t) {
  return t ? e.filter((r) => Qv.has(r) || t === "array" && r === "array") : [];
}
function iD(e, t, r) {
  const { gen: n, data: i, opts: s } = e, o = n.let("dataType", (0, he._)`typeof ${i}`), a = n.let("coerced", (0, he._)`undefined`);
  s.coerceTypes === "array" && n.if((0, he._)`${o} == 'object' && Array.isArray(${i}) && ${i}.length == 1`, () => n.assign(i, (0, he._)`${i}[0]`).assign(o, (0, he._)`typeof ${i}`).if(ff(t, i, s.strictNumbers), () => n.assign(a, i))), n.if((0, he._)`${a} !== undefined`);
  for (const u of r)
    (Qv.has(u) || u === "array" && s.coerceTypes === "array") && c(u);
  n.else(), df(e), n.endIf(), n.if((0, he._)`${a} !== undefined`, () => {
    n.assign(i, a), sD(e, a);
  });
  function c(u) {
    switch (u) {
      case "string":
        n.elseIf((0, he._)`${o} == "number" || ${o} == "boolean"`).assign(a, (0, he._)`"" + ${i}`).elseIf((0, he._)`${i} === null`).assign(a, (0, he._)`""`);
        return;
      case "number":
        n.elseIf((0, he._)`${o} == "boolean" || ${i} === null
              || (${o} == "string" && ${i} && ${i} == +${i})`).assign(a, (0, he._)`+${i}`);
        return;
      case "integer":
        n.elseIf((0, he._)`${o} === "boolean" || ${i} === null
              || (${o} === "string" && ${i} && ${i} == +${i} && !(${i} % 1))`).assign(a, (0, he._)`+${i}`);
        return;
      case "boolean":
        n.elseIf((0, he._)`${i} === "false" || ${i} === 0 || ${i} === null`).assign(a, !1).elseIf((0, he._)`${i} === "true" || ${i} === 1`).assign(a, !0);
        return;
      case "null":
        n.elseIf((0, he._)`${i} === "" || ${i} === 0 || ${i} === false`), n.assign(a, null);
        return;
      case "array":
        n.elseIf((0, he._)`${o} === "string" || ${o} === "number"
              || ${o} === "boolean" || ${i} === null`).assign(a, (0, he._)`[${i}]`);
    }
  }
}
function sD({ gen: e, parentData: t, parentDataProperty: r }, n) {
  e.if((0, he._)`${t} !== undefined`, () => e.assign((0, he._)`${t}[${r}]`, n));
}
function au(e, t, r, n = Ti.Correct) {
  const i = n === Ti.Correct ? he.operators.EQ : he.operators.NEQ;
  let s;
  switch (e) {
    case "null":
      return (0, he._)`${t} ${i} null`;
    case "array":
      s = (0, he._)`Array.isArray(${t})`;
      break;
    case "object":
      s = (0, he._)`${t} && typeof ${t} == "object" && !Array.isArray(${t})`;
      break;
    case "integer":
      s = o((0, he._)`!(${t} % 1) && !isNaN(${t})`);
      break;
    case "number":
      s = o();
      break;
    default:
      return (0, he._)`typeof ${t} ${i} ${e}`;
  }
  return n === Ti.Correct ? s : (0, he.not)(s);
  function o(a = he.nil) {
    return (0, he.and)((0, he._)`typeof ${t} == "number"`, a, r ? (0, he._)`isFinite(${t})` : he.nil);
  }
}
He.checkDataType = au;
function ff(e, t, r, n) {
  if (e.length === 1)
    return au(e[0], t, r, n);
  let i;
  const s = (0, Jv.toHash)(e);
  if (s.array && s.object) {
    const o = (0, he._)`typeof ${t} != "object"`;
    i = s.null ? o : (0, he._)`!${t} || ${o}`, delete s.null, delete s.array, delete s.object;
  } else
    i = he.nil;
  s.number && delete s.integer;
  for (const o in s)
    i = (0, he.and)(i, au(o, t, r, n));
  return i;
}
He.checkDataTypes = ff;
const oD = {
  message: ({ schema: e }) => `must be ${e}`,
  params: ({ schema: e, schemaValue: t }) => typeof e == "string" ? (0, he._)`{type: ${e}}` : (0, he._)`{type: ${t}}`
};
function df(e) {
  const t = aD(e);
  (0, eD.reportError)(t, oD);
}
He.reportTypeError = df;
function aD(e) {
  const { gen: t, data: r, schema: n } = e, i = (0, Jv.schemaRefOrVal)(e, n, "type");
  return {
    gen: t,
    keyword: "type",
    data: r,
    schema: n.type,
    schemaCode: i,
    schemaValue: i,
    parentSchema: n,
    params: {},
    it: e
  };
}
var as = {}, zm;
function cD() {
  if (zm) return as;
  zm = 1, Object.defineProperty(as, "__esModule", { value: !0 }), as.assignDefaults = void 0;
  const e = me(), t = Z;
  function r(i, s) {
    const { properties: o, items: a } = i.schema;
    if (s === "object" && o)
      for (const c in o)
        n(i, c, o[c].default);
    else s === "array" && Array.isArray(a) && a.forEach((c, u) => n(i, u, c.default));
  }
  as.assignDefaults = r;
  function n(i, s, o) {
    const { gen: a, compositeRule: c, data: u, opts: l } = i;
    if (o === void 0)
      return;
    const f = (0, e._)`${u}${(0, e.getProperty)(s)}`;
    if (c) {
      (0, t.checkStrictMode)(i, `default is ignored for: ${f}`);
      return;
    }
    let h = (0, e._)`${f} === undefined`;
    l.useDefaults === "empty" && (h = (0, e._)`${h} || ${f} === null || ${f} === ""`), a.if(h, (0, e._)`${f} = ${(0, e.stringify)(o)}`);
  }
  return as;
}
var Kt = {}, ve = {};
Object.defineProperty(ve, "__esModule", { value: !0 });
ve.validateUnion = ve.validateArray = ve.usePattern = ve.callValidateCode = ve.schemaProperties = ve.allSchemaProperties = ve.noPropertyInData = ve.propertyInData = ve.isOwnProperty = ve.hasPropFunc = ve.reportMissingProp = ve.checkMissingProp = ve.checkReportMissingProp = void 0;
const Ce = me(), hf = Z, Hr = or(), lD = Z;
function uD(e, t) {
  const { gen: r, data: n, it: i } = e;
  r.if(mf(r, n, t, i.opts.ownProperties), () => {
    e.setParams({ missingProperty: (0, Ce._)`${t}` }, !0), e.error();
  });
}
ve.checkReportMissingProp = uD;
function fD({ gen: e, data: t, it: { opts: r } }, n, i) {
  return (0, Ce.or)(...n.map((s) => (0, Ce.and)(mf(e, t, s, r.ownProperties), (0, Ce._)`${i} = ${s}`)));
}
ve.checkMissingProp = fD;
function dD(e, t) {
  e.setParams({ missingProperty: t }, !0), e.error();
}
ve.reportMissingProp = dD;
function Zv(e) {
  return e.scopeValue("func", {
    // eslint-disable-next-line @typescript-eslint/unbound-method
    ref: Object.prototype.hasOwnProperty,
    code: (0, Ce._)`Object.prototype.hasOwnProperty`
  });
}
ve.hasPropFunc = Zv;
function pf(e, t, r) {
  return (0, Ce._)`${Zv(e)}.call(${t}, ${r})`;
}
ve.isOwnProperty = pf;
function hD(e, t, r, n) {
  const i = (0, Ce._)`${t}${(0, Ce.getProperty)(r)} !== undefined`;
  return n ? (0, Ce._)`${i} && ${pf(e, t, r)}` : i;
}
ve.propertyInData = hD;
function mf(e, t, r, n) {
  const i = (0, Ce._)`${t}${(0, Ce.getProperty)(r)} === undefined`;
  return n ? (0, Ce.or)(i, (0, Ce.not)(pf(e, t, r))) : i;
}
ve.noPropertyInData = mf;
function e_(e) {
  return e ? Object.keys(e).filter((t) => t !== "__proto__") : [];
}
ve.allSchemaProperties = e_;
function pD(e, t) {
  return e_(t).filter((r) => !(0, hf.alwaysValidSchema)(e, t[r]));
}
ve.schemaProperties = pD;
function mD({ schemaCode: e, data: t, it: { gen: r, topSchemaRef: n, schemaPath: i, errorPath: s }, it: o }, a, c, u) {
  const l = u ? (0, Ce._)`${e}, ${t}, ${n}${i}` : t, f = [
    [Hr.default.instancePath, (0, Ce.strConcat)(Hr.default.instancePath, s)],
    [Hr.default.parentData, o.parentData],
    [Hr.default.parentDataProperty, o.parentDataProperty],
    [Hr.default.rootData, Hr.default.rootData]
  ];
  o.opts.dynamicRef && f.push([Hr.default.dynamicAnchors, Hr.default.dynamicAnchors]);
  const h = (0, Ce._)`${l}, ${r.object(...f)}`;
  return c !== Ce.nil ? (0, Ce._)`${a}.call(${c}, ${h})` : (0, Ce._)`${a}(${h})`;
}
ve.callValidateCode = mD;
const yD = (0, Ce._)`new RegExp`;
function gD({ gen: e, it: { opts: t } }, r) {
  const n = t.unicodeRegExp ? "u" : "", { regExp: i } = t.code, s = i(r, n);
  return e.scopeValue("pattern", {
    key: s.toString(),
    ref: s,
    code: (0, Ce._)`${i.code === "new RegExp" ? yD : (0, lD.useFunc)(e, i)}(${r}, ${n})`
  });
}
ve.usePattern = gD;
function vD(e) {
  const { gen: t, data: r, keyword: n, it: i } = e, s = t.name("valid");
  if (i.allErrors) {
    const a = t.let("valid", !0);
    return o(() => t.assign(a, !1)), a;
  }
  return t.var(s, !0), o(() => t.break()), s;
  function o(a) {
    const c = t.const("len", (0, Ce._)`${r}.length`);
    t.forRange("i", 0, c, (u) => {
      e.subschema({
        keyword: n,
        dataProp: u,
        dataPropType: hf.Type.Num
      }, s), t.if((0, Ce.not)(s), a);
    });
  }
}
ve.validateArray = vD;
function _D(e) {
  const { gen: t, schema: r, keyword: n, it: i } = e;
  if (!Array.isArray(r))
    throw new Error("ajv implementation error");
  if (r.some((c) => (0, hf.alwaysValidSchema)(i, c)) && !i.opts.unevaluated)
    return;
  const o = t.let("valid", !1), a = t.name("_valid");
  t.block(() => r.forEach((c, u) => {
    const l = e.subschema({
      keyword: n,
      schemaProp: u,
      compositeRule: !0
    }, a);
    t.assign(o, (0, Ce._)`${o} || ${a}`), e.mergeValidEvaluated(l, a) || t.if((0, Ce.not)(o));
  })), e.result(o, () => e.reset(), () => e.error(!0));
}
ve.validateUnion = _D;
var Km;
function $D() {
  if (Km) return Kt;
  Km = 1, Object.defineProperty(Kt, "__esModule", { value: !0 }), Kt.validateKeywordUsage = Kt.validSchemaType = Kt.funcKeywordCode = Kt.macroKeywordCode = void 0;
  const e = me(), t = or(), r = ve, n = go;
  function i(h, p) {
    const { gen: y, keyword: _, schema: v, parentSchema: m, it: w } = h, P = p.macro.call(w.self, v, m, w), C = u(y, _, P);
    w.opts.validateSchema !== !1 && w.self.validateSchema(P, !0);
    const L = y.name("valid");
    h.subschema({
      schema: P,
      schemaPath: e.nil,
      errSchemaPath: `${w.errSchemaPath}/${_}`,
      topSchemaRef: C,
      compositeRule: !0
    }, L), h.pass(L, () => h.error(!0));
  }
  Kt.macroKeywordCode = i;
  function s(h, p) {
    var y;
    const { gen: _, keyword: v, schema: m, parentSchema: w, $data: P, it: C } = h;
    c(C, p);
    const L = !P && p.compile ? p.compile.call(C.self, m, w, C) : p.validate, W = u(_, v, L), Y = _.let("valid");
    h.block$data(Y, ue), h.ok((y = p.valid) !== null && y !== void 0 ? y : Y);
    function ue() {
      if (p.errors === !1)
        B(), p.modifying && o(h), G(() => h.error());
      else {
        const Q = p.async ? R() : ne();
        p.modifying && o(h), G(() => a(h, Q));
      }
    }
    function R() {
      const Q = _.let("ruleErrs", null);
      return _.try(() => B((0, e._)`await `), (M) => _.assign(Y, !1).if((0, e._)`${M} instanceof ${C.ValidationError}`, () => _.assign(Q, (0, e._)`${M}.errors`), () => _.throw(M))), Q;
    }
    function ne() {
      const Q = (0, e._)`${W}.errors`;
      return _.assign(Q, null), B(e.nil), Q;
    }
    function B(Q = p.async ? (0, e._)`await ` : e.nil) {
      const M = C.opts.passContext ? t.default.this : t.default.self, U = !("compile" in p && !P || p.schema === !1);
      _.assign(Y, (0, e._)`${Q}${(0, r.callValidateCode)(h, W, M, U)}`, p.modifying);
    }
    function G(Q) {
      var M;
      _.if((0, e.not)((M = p.valid) !== null && M !== void 0 ? M : Y), Q);
    }
  }
  Kt.funcKeywordCode = s;
  function o(h) {
    const { gen: p, data: y, it: _ } = h;
    p.if(_.parentData, () => p.assign(y, (0, e._)`${_.parentData}[${_.parentDataProperty}]`));
  }
  function a(h, p) {
    const { gen: y } = h;
    y.if((0, e._)`Array.isArray(${p})`, () => {
      y.assign(t.default.vErrors, (0, e._)`${t.default.vErrors} === null ? ${p} : ${t.default.vErrors}.concat(${p})`).assign(t.default.errors, (0, e._)`${t.default.vErrors}.length`), (0, n.extendErrors)(h);
    }, () => h.error());
  }
  function c({ schemaEnv: h }, p) {
    if (p.async && !h.$async)
      throw new Error("async keyword in sync schema");
  }
  function u(h, p, y) {
    if (y === void 0)
      throw new Error(`keyword "${p}" failed to compile`);
    return h.scopeValue("keyword", typeof y == "function" ? { ref: y } : { ref: y, code: (0, e.stringify)(y) });
  }
  function l(h, p, y = !1) {
    return !p.length || p.some((_) => _ === "array" ? Array.isArray(h) : _ === "object" ? h && typeof h == "object" && !Array.isArray(h) : typeof h == _ || y && typeof h > "u");
  }
  Kt.validSchemaType = l;
  function f({ schema: h, opts: p, self: y, errSchemaPath: _ }, v, m) {
    if (Array.isArray(v.keyword) ? !v.keyword.includes(m) : v.keyword !== m)
      throw new Error("ajv implementation error");
    const w = v.dependencies;
    if (w != null && w.some((P) => !Object.prototype.hasOwnProperty.call(h, P)))
      throw new Error(`parent schema must have dependencies of ${m}: ${w.join(",")}`);
    if (v.validateSchema && !v.validateSchema(h[m])) {
      const C = `keyword "${m}" value is invalid at path "${_}": ` + y.errorsText(v.validateSchema.errors);
      if (p.validateSchema === "log")
        y.logger.error(C);
      else
        throw new Error(C);
    }
  }
  return Kt.validateKeywordUsage = f, Kt;
}
var br = {}, Wm;
function wD() {
  if (Wm) return br;
  Wm = 1, Object.defineProperty(br, "__esModule", { value: !0 }), br.extendSubschemaMode = br.extendSubschemaData = br.getSubschema = void 0;
  const e = me(), t = Z;
  function r(s, { keyword: o, schemaProp: a, schema: c, schemaPath: u, errSchemaPath: l, topSchemaRef: f }) {
    if (o !== void 0 && c !== void 0)
      throw new Error('both "keyword" and "schema" passed, only one allowed');
    if (o !== void 0) {
      const h = s.schema[o];
      return a === void 0 ? {
        schema: h,
        schemaPath: (0, e._)`${s.schemaPath}${(0, e.getProperty)(o)}`,
        errSchemaPath: `${s.errSchemaPath}/${o}`
      } : {
        schema: h[a],
        schemaPath: (0, e._)`${s.schemaPath}${(0, e.getProperty)(o)}${(0, e.getProperty)(a)}`,
        errSchemaPath: `${s.errSchemaPath}/${o}/${(0, t.escapeFragment)(a)}`
      };
    }
    if (c !== void 0) {
      if (u === void 0 || l === void 0 || f === void 0)
        throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
      return {
        schema: c,
        schemaPath: u,
        topSchemaRef: f,
        errSchemaPath: l
      };
    }
    throw new Error('either "keyword" or "schema" must be passed');
  }
  br.getSubschema = r;
  function n(s, o, { dataProp: a, dataPropType: c, data: u, dataTypes: l, propertyName: f }) {
    if (u !== void 0 && a !== void 0)
      throw new Error('both "data" and "dataProp" passed, only one allowed');
    const { gen: h } = o;
    if (a !== void 0) {
      const { errorPath: y, dataPathArr: _, opts: v } = o, m = h.let("data", (0, e._)`${o.data}${(0, e.getProperty)(a)}`, !0);
      p(m), s.errorPath = (0, e.str)`${y}${(0, t.getErrorPath)(a, c, v.jsPropertySyntax)}`, s.parentDataProperty = (0, e._)`${a}`, s.dataPathArr = [..._, s.parentDataProperty];
    }
    if (u !== void 0) {
      const y = u instanceof e.Name ? u : h.let("data", u, !0);
      p(y), f !== void 0 && (s.propertyName = f);
    }
    l && (s.dataTypes = l);
    function p(y) {
      s.data = y, s.dataLevel = o.dataLevel + 1, s.dataTypes = [], o.definedProperties = /* @__PURE__ */ new Set(), s.parentData = o.data, s.dataNames = [...o.dataNames, y];
    }
  }
  br.extendSubschemaData = n;
  function i(s, { jtdDiscriminator: o, jtdMetadata: a, compositeRule: c, createErrors: u, allErrors: l }) {
    c !== void 0 && (s.compositeRule = c), u !== void 0 && (s.createErrors = u), l !== void 0 && (s.allErrors = l), s.jtdDiscriminator = o, s.jtdMetadata = a;
  }
  return br.extendSubschemaMode = i, br;
}
var rt = {}, bc = function e(t, r) {
  if (t === r) return !0;
  if (t && r && typeof t == "object" && typeof r == "object") {
    if (t.constructor !== r.constructor) return !1;
    var n, i, s;
    if (Array.isArray(t)) {
      if (n = t.length, n != r.length) return !1;
      for (i = n; i-- !== 0; )
        if (!e(t[i], r[i])) return !1;
      return !0;
    }
    if (t.constructor === RegExp) return t.source === r.source && t.flags === r.flags;
    if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === r.valueOf();
    if (t.toString !== Object.prototype.toString) return t.toString() === r.toString();
    if (s = Object.keys(t), n = s.length, n !== Object.keys(r).length) return !1;
    for (i = n; i-- !== 0; )
      if (!Object.prototype.hasOwnProperty.call(r, s[i])) return !1;
    for (i = n; i-- !== 0; ) {
      var o = s[i];
      if (!e(t[o], r[o])) return !1;
    }
    return !0;
  }
  return t !== t && r !== r;
}, t_ = { exports: {} }, nn = t_.exports = function(e, t, r) {
  typeof t == "function" && (r = t, t = {}), r = t.cb || r;
  var n = typeof r == "function" ? r : r.pre || function() {
  }, i = r.post || function() {
  };
  ma(t, n, i, e, "", e);
};
nn.keywords = {
  additionalItems: !0,
  items: !0,
  contains: !0,
  additionalProperties: !0,
  propertyNames: !0,
  not: !0,
  if: !0,
  then: !0,
  else: !0
};
nn.arrayKeywords = {
  items: !0,
  allOf: !0,
  anyOf: !0,
  oneOf: !0
};
nn.propsKeywords = {
  $defs: !0,
  definitions: !0,
  properties: !0,
  patternProperties: !0,
  dependencies: !0
};
nn.skipKeywords = {
  default: !0,
  enum: !0,
  const: !0,
  required: !0,
  maximum: !0,
  minimum: !0,
  exclusiveMaximum: !0,
  exclusiveMinimum: !0,
  multipleOf: !0,
  maxLength: !0,
  minLength: !0,
  pattern: !0,
  format: !0,
  maxItems: !0,
  minItems: !0,
  uniqueItems: !0,
  maxProperties: !0,
  minProperties: !0
};
function ma(e, t, r, n, i, s, o, a, c, u) {
  if (n && typeof n == "object" && !Array.isArray(n)) {
    t(n, i, s, o, a, c, u);
    for (var l in n) {
      var f = n[l];
      if (Array.isArray(f)) {
        if (l in nn.arrayKeywords)
          for (var h = 0; h < f.length; h++)
            ma(e, t, r, f[h], i + "/" + l + "/" + h, s, i, l, n, h);
      } else if (l in nn.propsKeywords) {
        if (f && typeof f == "object")
          for (var p in f)
            ma(e, t, r, f[p], i + "/" + l + "/" + ED(p), s, i, l, n, p);
      } else (l in nn.keywords || e.allKeys && !(l in nn.skipKeywords)) && ma(e, t, r, f, i + "/" + l, s, i, l, n);
    }
    r(n, i, s, o, a, c, u);
  }
}
function ED(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
var SD = t_.exports;
Object.defineProperty(rt, "__esModule", { value: !0 });
rt.getSchemaRefs = rt.resolveUrl = rt.normalizeId = rt._getFullPath = rt.getFullPath = rt.inlineRef = void 0;
const bD = Z, PD = bc, TD = SD, AD = /* @__PURE__ */ new Set([
  "type",
  "format",
  "pattern",
  "maxLength",
  "minLength",
  "maxProperties",
  "minProperties",
  "maxItems",
  "minItems",
  "maximum",
  "minimum",
  "uniqueItems",
  "multipleOf",
  "required",
  "enum",
  "const"
]);
function ND(e, t = !0) {
  return typeof e == "boolean" ? !0 : t === !0 ? !cu(e) : t ? r_(e) <= t : !1;
}
rt.inlineRef = ND;
const OD = /* @__PURE__ */ new Set([
  "$ref",
  "$recursiveRef",
  "$recursiveAnchor",
  "$dynamicRef",
  "$dynamicAnchor"
]);
function cu(e) {
  for (const t in e) {
    if (OD.has(t))
      return !0;
    const r = e[t];
    if (Array.isArray(r) && r.some(cu) || typeof r == "object" && cu(r))
      return !0;
  }
  return !1;
}
function r_(e) {
  let t = 0;
  for (const r in e) {
    if (r === "$ref")
      return 1 / 0;
    if (t++, !AD.has(r) && (typeof e[r] == "object" && (0, bD.eachItem)(e[r], (n) => t += r_(n)), t === 1 / 0))
      return 1 / 0;
  }
  return t;
}
function n_(e, t = "", r) {
  r !== !1 && (t = Ai(t));
  const n = e.parse(t);
  return i_(e, n);
}
rt.getFullPath = n_;
function i_(e, t) {
  return e.serialize(t).split("#")[0] + "#";
}
rt._getFullPath = i_;
const RD = /#\/?$/;
function Ai(e) {
  return e ? e.replace(RD, "") : "";
}
rt.normalizeId = Ai;
function CD(e, t, r) {
  return r = Ai(r), e.resolve(t, r);
}
rt.resolveUrl = CD;
const ID = /^[a-z_][-a-z0-9._]*$/i;
function kD(e, t) {
  if (typeof e == "boolean")
    return {};
  const { schemaId: r, uriResolver: n } = this.opts, i = Ai(e[r] || t), s = { "": i }, o = n_(n, i, !1), a = {}, c = /* @__PURE__ */ new Set();
  return TD(e, { allKeys: !0 }, (f, h, p, y) => {
    if (y === void 0)
      return;
    const _ = o + h;
    let v = s[y];
    typeof f[r] == "string" && (v = m.call(this, f[r])), w.call(this, f.$anchor), w.call(this, f.$dynamicAnchor), s[h] = v;
    function m(P) {
      const C = this.opts.uriResolver.resolve;
      if (P = Ai(v ? C(v, P) : P), c.has(P))
        throw l(P);
      c.add(P);
      let L = this.refs[P];
      return typeof L == "string" && (L = this.refs[L]), typeof L == "object" ? u(f, L.schema, P) : P !== Ai(_) && (P[0] === "#" ? (u(f, a[P], P), a[P] = f) : this.refs[P] = _), P;
    }
    function w(P) {
      if (typeof P == "string") {
        if (!ID.test(P))
          throw new Error(`invalid anchor "${P}"`);
        m.call(this, `#${P}`);
      }
    }
  }), a;
  function u(f, h, p) {
    if (h !== void 0 && !PD(f, h))
      throw l(p);
  }
  function l(f) {
    return new Error(`reference "${f}" resolves to more than one schema`);
  }
}
rt.getSchemaRefs = kD;
var Ym;
function Pc() {
  if (Ym) return Er;
  Ym = 1, Object.defineProperty(Er, "__esModule", { value: !0 }), Er.getData = Er.KeywordCxt = Er.validateFunctionCode = void 0;
  const e = Kk(), t = He, r = Yv(), n = He, i = cD(), s = $D(), o = wD(), a = me(), c = or(), u = rt, l = Z, f = go;
  function h(I) {
    if (L(I) && (Y(I), C(I))) {
      v(I);
      return;
    }
    p(I, () => (0, e.topBoolOrEmptySchema)(I));
  }
  Er.validateFunctionCode = h;
  function p({ gen: I, validateName: D, schema: x, schemaEnv: H, opts: X }, ae) {
    X.code.es5 ? I.func(D, (0, a._)`${c.default.data}, ${c.default.valCxt}`, H.$async, () => {
      I.code((0, a._)`"use strict"; ${w(x, X)}`), _(I, X), I.code(ae);
    }) : I.func(D, (0, a._)`${c.default.data}, ${y(X)}`, H.$async, () => I.code(w(x, X)).code(ae));
  }
  function y(I) {
    return (0, a._)`{${c.default.instancePath}="", ${c.default.parentData}, ${c.default.parentDataProperty}, ${c.default.rootData}=${c.default.data}${I.dynamicRef ? (0, a._)`, ${c.default.dynamicAnchors}={}` : a.nil}}={}`;
  }
  function _(I, D) {
    I.if(c.default.valCxt, () => {
      I.var(c.default.instancePath, (0, a._)`${c.default.valCxt}.${c.default.instancePath}`), I.var(c.default.parentData, (0, a._)`${c.default.valCxt}.${c.default.parentData}`), I.var(c.default.parentDataProperty, (0, a._)`${c.default.valCxt}.${c.default.parentDataProperty}`), I.var(c.default.rootData, (0, a._)`${c.default.valCxt}.${c.default.rootData}`), D.dynamicRef && I.var(c.default.dynamicAnchors, (0, a._)`${c.default.valCxt}.${c.default.dynamicAnchors}`);
    }, () => {
      I.var(c.default.instancePath, (0, a._)`""`), I.var(c.default.parentData, (0, a._)`undefined`), I.var(c.default.parentDataProperty, (0, a._)`undefined`), I.var(c.default.rootData, c.default.data), D.dynamicRef && I.var(c.default.dynamicAnchors, (0, a._)`{}`);
    });
  }
  function v(I) {
    const { schema: D, opts: x, gen: H } = I;
    p(I, () => {
      x.$comment && D.$comment && Q(I), ne(I), H.let(c.default.vErrors, null), H.let(c.default.errors, 0), x.unevaluated && m(I), ue(I), M(I);
    });
  }
  function m(I) {
    const { gen: D, validateName: x } = I;
    I.evaluated = D.const("evaluated", (0, a._)`${x}.evaluated`), D.if((0, a._)`${I.evaluated}.dynamicProps`, () => D.assign((0, a._)`${I.evaluated}.props`, (0, a._)`undefined`)), D.if((0, a._)`${I.evaluated}.dynamicItems`, () => D.assign((0, a._)`${I.evaluated}.items`, (0, a._)`undefined`));
  }
  function w(I, D) {
    const x = typeof I == "object" && I[D.schemaId];
    return x && (D.code.source || D.code.process) ? (0, a._)`/*# sourceURL=${x} */` : a.nil;
  }
  function P(I, D) {
    if (L(I) && (Y(I), C(I))) {
      W(I, D);
      return;
    }
    (0, e.boolOrEmptySchema)(I, D);
  }
  function C({ schema: I, self: D }) {
    if (typeof I == "boolean")
      return !I;
    for (const x in I)
      if (D.RULES.all[x])
        return !0;
    return !1;
  }
  function L(I) {
    return typeof I.schema != "boolean";
  }
  function W(I, D) {
    const { schema: x, gen: H, opts: X } = I;
    X.$comment && x.$comment && Q(I), B(I), G(I);
    const ae = H.const("_errs", c.default.errors);
    ue(I, ae), H.var(D, (0, a._)`${ae} === ${c.default.errors}`);
  }
  function Y(I) {
    (0, l.checkUnknownRules)(I), R(I);
  }
  function ue(I, D) {
    if (I.opts.jtd)
      return K(I, [], !1, D);
    const x = (0, t.getSchemaTypes)(I.schema), H = (0, t.coerceAndCheckDataType)(I, x);
    K(I, x, !H, D);
  }
  function R(I) {
    const { schema: D, errSchemaPath: x, opts: H, self: X } = I;
    D.$ref && H.ignoreKeywordsWithRef && (0, l.schemaHasRulesButRef)(D, X.RULES) && X.logger.warn(`$ref: keywords ignored in schema at path "${x}"`);
  }
  function ne(I) {
    const { schema: D, opts: x } = I;
    D.default !== void 0 && x.useDefaults && x.strictSchema && (0, l.checkStrictMode)(I, "default is ignored in the schema root");
  }
  function B(I) {
    const D = I.schema[I.opts.schemaId];
    D && (I.baseId = (0, u.resolveUrl)(I.opts.uriResolver, I.baseId, D));
  }
  function G(I) {
    if (I.schema.$async && !I.schemaEnv.$async)
      throw new Error("async schema in sync schema");
  }
  function Q({ gen: I, schemaEnv: D, schema: x, errSchemaPath: H, opts: X }) {
    const ae = x.$comment;
    if (X.$comment === !0)
      I.code((0, a._)`${c.default.self}.logger.log(${ae})`);
    else if (typeof X.$comment == "function") {
      const fe = (0, a.str)`${H}/$comment`, Pe = I.scopeValue("root", { ref: D.root });
      I.code((0, a._)`${c.default.self}.opts.$comment(${ae}, ${fe}, ${Pe}.schema)`);
    }
  }
  function M(I) {
    const { gen: D, schemaEnv: x, validateName: H, ValidationError: X, opts: ae } = I;
    x.$async ? D.if((0, a._)`${c.default.errors} === 0`, () => D.return(c.default.data), () => D.throw((0, a._)`new ${X}(${c.default.vErrors})`)) : (D.assign((0, a._)`${H}.errors`, c.default.vErrors), ae.unevaluated && U(I), D.return((0, a._)`${c.default.errors} === 0`));
  }
  function U({ gen: I, evaluated: D, props: x, items: H }) {
    x instanceof a.Name && I.assign((0, a._)`${D}.props`, x), H instanceof a.Name && I.assign((0, a._)`${D}.items`, H);
  }
  function K(I, D, x, H) {
    const { gen: X, schema: ae, data: fe, allErrors: Pe, opts: Me, self: De } = I, { RULES: Te } = De;
    if (ae.$ref && (Me.ignoreKeywordsWithRef || !(0, l.schemaHasRulesButRef)(ae, Te))) {
      X.block(() => E(I, "$ref", Te.all.$ref.definition));
      return;
    }
    Me.jtd || J(I, D), X.block(() => {
      for (const We of Te.rules)
        mt(We);
      mt(Te.post);
    });
    function mt(We) {
      (0, r.shouldUseGroup)(ae, We) && (We.type ? (X.if((0, n.checkDataType)(We.type, fe, Me.strictNumbers)), q(I, We), D.length === 1 && D[0] === We.type && x && (X.else(), (0, n.reportTypeError)(I)), X.endIf()) : q(I, We), Pe || X.if((0, a._)`${c.default.errors} === ${H || 0}`));
    }
  }
  function q(I, D) {
    const { gen: x, schema: H, opts: { useDefaults: X } } = I;
    X && (0, i.assignDefaults)(I, D.type), x.block(() => {
      for (const ae of D.rules)
        (0, r.shouldUseRule)(H, ae) && E(I, ae.keyword, ae.definition, D.type);
    });
  }
  function J(I, D) {
    I.schemaEnv.meta || !I.opts.strictTypes || (z(I, D), I.opts.allowUnionTypes || k(I, D), S(I, I.dataTypes));
  }
  function z(I, D) {
    if (D.length) {
      if (!I.dataTypes.length) {
        I.dataTypes = D;
        return;
      }
      D.forEach((x) => {
        b(I.dataTypes, x) || $(I, `type "${x}" not allowed by context "${I.dataTypes.join(",")}"`);
      }), d(I, D);
    }
  }
  function k(I, D) {
    D.length > 1 && !(D.length === 2 && D.includes("null")) && $(I, "use allowUnionTypes to allow union type keyword");
  }
  function S(I, D) {
    const x = I.self.RULES.all;
    for (const H in x) {
      const X = x[H];
      if (typeof X == "object" && (0, r.shouldUseRule)(I.schema, X)) {
        const { type: ae } = X.definition;
        ae.length && !ae.some((fe) => N(D, fe)) && $(I, `missing type "${ae.join(",")}" for keyword "${H}"`);
      }
    }
  }
  function N(I, D) {
    return I.includes(D) || D === "number" && I.includes("integer");
  }
  function b(I, D) {
    return I.includes(D) || D === "integer" && I.includes("number");
  }
  function d(I, D) {
    const x = [];
    for (const H of I.dataTypes)
      b(D, H) ? x.push(H) : D.includes("integer") && H === "number" && x.push("integer");
    I.dataTypes = x;
  }
  function $(I, D) {
    const x = I.schemaEnv.baseId + I.errSchemaPath;
    D += ` at "${x}" (strictTypes)`, (0, l.checkStrictMode)(I, D, I.opts.strictTypes);
  }
  class A {
    constructor(D, x, H) {
      if ((0, s.validateKeywordUsage)(D, x, H), this.gen = D.gen, this.allErrors = D.allErrors, this.keyword = H, this.data = D.data, this.schema = D.schema[H], this.$data = x.$data && D.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, l.schemaRefOrVal)(D, this.schema, H, this.$data), this.schemaType = x.schemaType, this.parentSchema = D.schema, this.params = {}, this.it = D, this.def = x, this.$data)
        this.schemaCode = D.gen.const("vSchema", O(this.$data, D));
      else if (this.schemaCode = this.schemaValue, !(0, s.validSchemaType)(this.schema, x.schemaType, x.allowUndefined))
        throw new Error(`${H} value must be ${JSON.stringify(x.schemaType)}`);
      ("code" in x ? x.trackErrors : x.errors !== !1) && (this.errsCount = D.gen.const("_errs", c.default.errors));
    }
    result(D, x, H) {
      this.failResult((0, a.not)(D), x, H);
    }
    failResult(D, x, H) {
      this.gen.if(D), H ? H() : this.error(), x ? (this.gen.else(), x(), this.allErrors && this.gen.endIf()) : this.allErrors ? this.gen.endIf() : this.gen.else();
    }
    pass(D, x) {
      this.failResult((0, a.not)(D), void 0, x);
    }
    fail(D) {
      if (D === void 0) {
        this.error(), this.allErrors || this.gen.if(!1);
        return;
      }
      this.gen.if(D), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else();
    }
    fail$data(D) {
      if (!this.$data)
        return this.fail(D);
      const { schemaCode: x } = this;
      this.fail((0, a._)`${x} !== undefined && (${(0, a.or)(this.invalid$data(), D)})`);
    }
    error(D, x, H) {
      if (x) {
        this.setParams(x), this._error(D, H), this.setParams({});
        return;
      }
      this._error(D, H);
    }
    _error(D, x) {
      (D ? f.reportExtraError : f.reportError)(this, this.def.error, x);
    }
    $dataError() {
      (0, f.reportError)(this, this.def.$dataError || f.keyword$DataError);
    }
    reset() {
      if (this.errsCount === void 0)
        throw new Error('add "trackErrors" to keyword definition');
      (0, f.resetErrorsCount)(this.gen, this.errsCount);
    }
    ok(D) {
      this.allErrors || this.gen.if(D);
    }
    setParams(D, x) {
      x ? Object.assign(this.params, D) : this.params = D;
    }
    block$data(D, x, H = a.nil) {
      this.gen.block(() => {
        this.check$data(D, H), x();
      });
    }
    check$data(D = a.nil, x = a.nil) {
      if (!this.$data)
        return;
      const { gen: H, schemaCode: X, schemaType: ae, def: fe } = this;
      H.if((0, a.or)((0, a._)`${X} === undefined`, x)), D !== a.nil && H.assign(D, !0), (ae.length || fe.validateSchema) && (H.elseIf(this.invalid$data()), this.$dataError(), D !== a.nil && H.assign(D, !1)), H.else();
    }
    invalid$data() {
      const { gen: D, schemaCode: x, schemaType: H, def: X, it: ae } = this;
      return (0, a.or)(fe(), Pe());
      function fe() {
        if (H.length) {
          if (!(x instanceof a.Name))
            throw new Error("ajv implementation error");
          const Me = Array.isArray(H) ? H : [H];
          return (0, a._)`${(0, n.checkDataTypes)(Me, x, ae.opts.strictNumbers, n.DataType.Wrong)}`;
        }
        return a.nil;
      }
      function Pe() {
        if (X.validateSchema) {
          const Me = D.scopeValue("validate$data", { ref: X.validateSchema });
          return (0, a._)`!${Me}(${x})`;
        }
        return a.nil;
      }
    }
    subschema(D, x) {
      const H = (0, o.getSubschema)(this.it, D);
      (0, o.extendSubschemaData)(H, this.it, D), (0, o.extendSubschemaMode)(H, D);
      const X = { ...this.it, ...H, items: void 0, props: void 0 };
      return P(X, x), X;
    }
    mergeEvaluated(D, x) {
      const { it: H, gen: X } = this;
      H.opts.unevaluated && (H.props !== !0 && D.props !== void 0 && (H.props = l.mergeEvaluated.props(X, D.props, H.props, x)), H.items !== !0 && D.items !== void 0 && (H.items = l.mergeEvaluated.items(X, D.items, H.items, x)));
    }
    mergeValidEvaluated(D, x) {
      const { it: H, gen: X } = this;
      if (H.opts.unevaluated && (H.props !== !0 || H.items !== !0))
        return X.if(x, () => this.mergeEvaluated(D, a.Name)), !0;
    }
  }
  Er.KeywordCxt = A;
  function E(I, D, x, H) {
    const X = new A(I, x, D);
    "code" in x ? x.code(X, H) : X.$data && x.validate ? (0, s.funcKeywordCode)(X, x) : "macro" in x ? (0, s.macroKeywordCode)(X, x) : (x.compile || x.validate) && (0, s.funcKeywordCode)(X, x);
  }
  const g = /^\/(?:[^~]|~0|~1)*$/, j = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
  function O(I, { dataLevel: D, dataNames: x, dataPathArr: H }) {
    let X, ae;
    if (I === "")
      return c.default.rootData;
    if (I[0] === "/") {
      if (!g.test(I))
        throw new Error(`Invalid JSON-pointer: ${I}`);
      X = I, ae = c.default.rootData;
    } else {
      const De = j.exec(I);
      if (!De)
        throw new Error(`Invalid JSON-pointer: ${I}`);
      const Te = +De[1];
      if (X = De[2], X === "#") {
        if (Te >= D)
          throw new Error(Me("property/index", Te));
        return H[D - Te];
      }
      if (Te > D)
        throw new Error(Me("data", Te));
      if (ae = x[D - Te], !X)
        return ae;
    }
    let fe = ae;
    const Pe = X.split("/");
    for (const De of Pe)
      De && (ae = (0, a._)`${ae}${(0, a.getProperty)((0, l.unescapeJsonPointer)(De))}`, fe = (0, a._)`${fe} && ${ae}`);
    return fe;
    function Me(De, Te) {
      return `Cannot access ${De} ${Te} levels up, current level is ${D}`;
    }
  }
  return Er.getData = O, Er;
}
var Wo = {}, Jm;
function yf() {
  if (Jm) return Wo;
  Jm = 1, Object.defineProperty(Wo, "__esModule", { value: !0 });
  class e extends Error {
    constructor(r) {
      super("validation failed"), this.errors = r, this.ajv = this.validation = !0;
    }
  }
  return Wo.default = e, Wo;
}
var Yo = {}, Xm;
function Tc() {
  if (Xm) return Yo;
  Xm = 1, Object.defineProperty(Yo, "__esModule", { value: !0 });
  const e = rt;
  class t extends Error {
    constructor(n, i, s, o) {
      super(o || `can't resolve reference ${s} from id ${i}`), this.missingRef = (0, e.resolveUrl)(n, i, s), this.missingSchema = (0, e.normalizeId)((0, e.getFullPath)(n, this.missingRef));
    }
  }
  return Yo.default = t, Yo;
}
var _t = {};
Object.defineProperty(_t, "__esModule", { value: !0 });
_t.resolveSchema = _t.getCompilingSchema = _t.resolveRef = _t.compileSchema = _t.SchemaEnv = void 0;
const Wt = me(), DD = yf(), On = or(), Zt = rt, Qm = Z, FD = Pc();
let Ac = class {
  constructor(t) {
    var r;
    this.refs = {}, this.dynamicAnchors = {};
    let n;
    typeof t.schema == "object" && (n = t.schema), this.schema = t.schema, this.schemaId = t.schemaId, this.root = t.root || this, this.baseId = (r = t.baseId) !== null && r !== void 0 ? r : (0, Zt.normalizeId)(n == null ? void 0 : n[t.schemaId || "$id"]), this.schemaPath = t.schemaPath, this.localRefs = t.localRefs, this.meta = t.meta, this.$async = n == null ? void 0 : n.$async, this.refs = {};
  }
};
_t.SchemaEnv = Ac;
function gf(e) {
  const t = s_.call(this, e);
  if (t)
    return t;
  const r = (0, Zt.getFullPath)(this.opts.uriResolver, e.root.baseId), { es5: n, lines: i } = this.opts.code, { ownProperties: s } = this.opts, o = new Wt.CodeGen(this.scope, { es5: n, lines: i, ownProperties: s });
  let a;
  e.$async && (a = o.scopeValue("Error", {
    ref: DD.default,
    code: (0, Wt._)`require("ajv/dist/runtime/validation_error").default`
  }));
  const c = o.scopeName("validate");
  e.validateName = c;
  const u = {
    gen: o,
    allErrors: this.opts.allErrors,
    data: On.default.data,
    parentData: On.default.parentData,
    parentDataProperty: On.default.parentDataProperty,
    dataNames: [On.default.data],
    dataPathArr: [Wt.nil],
    // TODO can its length be used as dataLevel if nil is removed?
    dataLevel: 0,
    dataTypes: [],
    definedProperties: /* @__PURE__ */ new Set(),
    topSchemaRef: o.scopeValue("schema", this.opts.code.source === !0 ? { ref: e.schema, code: (0, Wt.stringify)(e.schema) } : { ref: e.schema }),
    validateName: c,
    ValidationError: a,
    schema: e.schema,
    schemaEnv: e,
    rootId: r,
    baseId: e.baseId || r,
    schemaPath: Wt.nil,
    errSchemaPath: e.schemaPath || (this.opts.jtd ? "" : "#"),
    errorPath: (0, Wt._)`""`,
    opts: this.opts,
    self: this
  };
  let l;
  try {
    this._compilations.add(e), (0, FD.validateFunctionCode)(u), o.optimize(this.opts.code.optimize);
    const f = o.toString();
    l = `${o.scopeRefs(On.default.scope)}return ${f}`, this.opts.code.process && (l = this.opts.code.process(l, e));
    const p = new Function(`${On.default.self}`, `${On.default.scope}`, l)(this, this.scope.get());
    if (this.scope.value(c, { ref: p }), p.errors = null, p.schema = e.schema, p.schemaEnv = e, e.$async && (p.$async = !0), this.opts.code.source === !0 && (p.source = { validateName: c, validateCode: f, scopeValues: o._values }), this.opts.unevaluated) {
      const { props: y, items: _ } = u;
      p.evaluated = {
        props: y instanceof Wt.Name ? void 0 : y,
        items: _ instanceof Wt.Name ? void 0 : _,
        dynamicProps: y instanceof Wt.Name,
        dynamicItems: _ instanceof Wt.Name
      }, p.source && (p.source.evaluated = (0, Wt.stringify)(p.evaluated));
    }
    return e.validate = p, e;
  } catch (f) {
    throw delete e.validate, delete e.validateName, l && this.logger.error("Error compiling schema, function code:", l), f;
  } finally {
    this._compilations.delete(e);
  }
}
_t.compileSchema = gf;
function jD(e, t, r) {
  var n;
  r = (0, Zt.resolveUrl)(this.opts.uriResolver, t, r);
  const i = e.refs[r];
  if (i)
    return i;
  let s = UD.call(this, e, r);
  if (s === void 0) {
    const o = (n = e.localRefs) === null || n === void 0 ? void 0 : n[r], { schemaId: a } = this.opts;
    o && (s = new Ac({ schema: o, schemaId: a, root: e, baseId: t }));
  }
  if (s !== void 0)
    return e.refs[r] = LD.call(this, s);
}
_t.resolveRef = jD;
function LD(e) {
  return (0, Zt.inlineRef)(e.schema, this.opts.inlineRefs) ? e.schema : e.validate ? e : gf.call(this, e);
}
function s_(e) {
  for (const t of this._compilations)
    if (MD(t, e))
      return t;
}
_t.getCompilingSchema = s_;
function MD(e, t) {
  return e.schema === t.schema && e.root === t.root && e.baseId === t.baseId;
}
function UD(e, t) {
  let r;
  for (; typeof (r = this.refs[t]) == "string"; )
    t = r;
  return r || this.schemas[t] || Nc.call(this, e, t);
}
function Nc(e, t) {
  const r = this.opts.uriResolver.parse(t), n = (0, Zt._getFullPath)(this.opts.uriResolver, r);
  let i = (0, Zt.getFullPath)(this.opts.uriResolver, e.baseId, void 0);
  if (Object.keys(e.schema).length > 0 && n === i)
    return Rl.call(this, r, e);
  const s = (0, Zt.normalizeId)(n), o = this.refs[s] || this.schemas[s];
  if (typeof o == "string") {
    const a = Nc.call(this, e, o);
    return typeof (a == null ? void 0 : a.schema) != "object" ? void 0 : Rl.call(this, r, a);
  }
  if (typeof (o == null ? void 0 : o.schema) == "object") {
    if (o.validate || gf.call(this, o), s === (0, Zt.normalizeId)(t)) {
      const { schema: a } = o, { schemaId: c } = this.opts, u = a[c];
      return u && (i = (0, Zt.resolveUrl)(this.opts.uriResolver, i, u)), new Ac({ schema: a, schemaId: c, root: e, baseId: i });
    }
    return Rl.call(this, r, o);
  }
}
_t.resolveSchema = Nc;
const xD = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "enum",
  "dependencies",
  "definitions"
]);
function Rl(e, { baseId: t, schema: r, root: n }) {
  var i;
  if (((i = e.fragment) === null || i === void 0 ? void 0 : i[0]) !== "/")
    return;
  for (const a of e.fragment.slice(1).split("/")) {
    if (typeof r == "boolean")
      return;
    const c = r[(0, Qm.unescapeFragment)(a)];
    if (c === void 0)
      return;
    r = c;
    const u = typeof r == "object" && r[this.opts.schemaId];
    !xD.has(a) && u && (t = (0, Zt.resolveUrl)(this.opts.uriResolver, t, u));
  }
  let s;
  if (typeof r != "boolean" && r.$ref && !(0, Qm.schemaHasRulesButRef)(r, this.RULES)) {
    const a = (0, Zt.resolveUrl)(this.opts.uriResolver, t, r.$ref);
    s = Nc.call(this, n, a);
  }
  const { schemaId: o } = this.opts;
  if (s = s || new Ac({ schema: r, schemaId: o, root: n, baseId: t }), s.schema !== s.root.schema)
    return s;
}
const qD = "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#", BD = "Meta-schema for $data reference (JSON AnySchema extension proposal)", VD = "object", HD = [
  "$data"
], GD = {
  $data: {
    type: "string",
    anyOf: [
      {
        format: "relative-json-pointer"
      },
      {
        format: "json-pointer"
      }
    ]
  }
}, zD = !1, KD = {
  $id: qD,
  description: BD,
  type: VD,
  required: HD,
  properties: GD,
  additionalProperties: zD
};
var vf = {}, Oc = { exports: {} };
const WD = RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu), o_ = RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u);
function a_(e) {
  let t = "", r = 0, n = 0;
  for (n = 0; n < e.length; n++)
    if (r = e[n].charCodeAt(0), r !== 48) {
      if (!(r >= 48 && r <= 57 || r >= 65 && r <= 70 || r >= 97 && r <= 102))
        return "";
      t += e[n];
      break;
    }
  for (n += 1; n < e.length; n++) {
    if (r = e[n].charCodeAt(0), !(r >= 48 && r <= 57 || r >= 65 && r <= 70 || r >= 97 && r <= 102))
      return "";
    t += e[n];
  }
  return t;
}
const YD = RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);
function Zm(e) {
  return e.length = 0, !0;
}
function JD(e, t, r) {
  if (e.length) {
    const n = a_(e);
    if (n !== "")
      t.push(n);
    else
      return r.error = !0, !1;
    e.length = 0;
  }
  return !0;
}
function XD(e) {
  let t = 0;
  const r = { error: !1, address: "", zone: "" }, n = [], i = [];
  let s = !1, o = !1, a = JD;
  for (let c = 0; c < e.length; c++) {
    const u = e[c];
    if (!(u === "[" || u === "]"))
      if (u === ":") {
        if (s === !0 && (o = !0), !a(i, n, r))
          break;
        if (++t > 7) {
          r.error = !0;
          break;
        }
        c > 0 && e[c - 1] === ":" && (s = !0), n.push(":");
        continue;
      } else if (u === "%") {
        if (!a(i, n, r))
          break;
        a = Zm;
      } else {
        i.push(u);
        continue;
      }
  }
  return i.length && (a === Zm ? r.zone = i.join("") : o ? n.push(i.join("")) : n.push(a_(i))), r.address = n.join(""), r;
}
function c_(e) {
  if (QD(e, ":") < 2)
    return { host: e, isIPV6: !1 };
  const t = XD(e);
  if (t.error)
    return { host: e, isIPV6: !1 };
  {
    let r = t.address, n = t.address;
    return t.zone && (r += "%" + t.zone, n += "%25" + t.zone), { host: r, isIPV6: !0, escapedHost: n };
  }
}
function QD(e, t) {
  let r = 0;
  for (let n = 0; n < e.length; n++)
    e[n] === t && r++;
  return r;
}
function ZD(e) {
  let t = e;
  const r = [];
  let n = -1, i = 0;
  for (; i = t.length; ) {
    if (i === 1) {
      if (t === ".")
        break;
      if (t === "/") {
        r.push("/");
        break;
      } else {
        r.push(t);
        break;
      }
    } else if (i === 2) {
      if (t[0] === ".") {
        if (t[1] === ".")
          break;
        if (t[1] === "/") {
          t = t.slice(2);
          continue;
        }
      } else if (t[0] === "/" && (t[1] === "." || t[1] === "/")) {
        r.push("/");
        break;
      }
    } else if (i === 3 && t === "/..") {
      r.length !== 0 && r.pop(), r.push("/");
      break;
    }
    if (t[0] === ".") {
      if (t[1] === ".") {
        if (t[2] === "/") {
          t = t.slice(3);
          continue;
        }
      } else if (t[1] === "/") {
        t = t.slice(2);
        continue;
      }
    } else if (t[0] === "/" && t[1] === ".") {
      if (t[2] === "/") {
        t = t.slice(2);
        continue;
      } else if (t[2] === "." && t[3] === "/") {
        t = t.slice(3), r.length !== 0 && r.pop();
        continue;
      }
    }
    if ((n = t.indexOf("/", 1)) === -1) {
      r.push(t);
      break;
    } else
      r.push(t.slice(0, n)), t = t.slice(n);
  }
  return r.join("");
}
function eF(e, t) {
  const r = t !== !0 ? escape : unescape;
  return e.scheme !== void 0 && (e.scheme = r(e.scheme)), e.userinfo !== void 0 && (e.userinfo = r(e.userinfo)), e.host !== void 0 && (e.host = r(e.host)), e.path !== void 0 && (e.path = r(e.path)), e.query !== void 0 && (e.query = r(e.query)), e.fragment !== void 0 && (e.fragment = r(e.fragment)), e;
}
function tF(e) {
  const t = [];
  if (e.userinfo !== void 0 && (t.push(e.userinfo), t.push("@")), e.host !== void 0) {
    let r = unescape(e.host);
    if (!o_(r)) {
      const n = c_(r);
      n.isIPV6 === !0 ? r = `[${n.escapedHost}]` : r = e.host;
    }
    t.push(r);
  }
  return (typeof e.port == "number" || typeof e.port == "string") && (t.push(":"), t.push(String(e.port))), t.length ? t.join("") : void 0;
}
var l_ = {
  nonSimpleDomain: YD,
  recomposeAuthority: tF,
  normalizeComponentEncoding: eF,
  removeDotSegments: ZD,
  isIPv4: o_,
  isUUID: WD,
  normalizeIPv6: c_
};
const { isUUID: rF } = l_, nF = /([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-.:;=@]|%[\da-f]{2})+)/iu;
function u_(e) {
  return e.secure === !0 ? !0 : e.secure === !1 ? !1 : e.scheme ? e.scheme.length === 3 && (e.scheme[0] === "w" || e.scheme[0] === "W") && (e.scheme[1] === "s" || e.scheme[1] === "S") && (e.scheme[2] === "s" || e.scheme[2] === "S") : !1;
}
function f_(e) {
  return e.host || (e.error = e.error || "HTTP URIs must have a host."), e;
}
function d_(e) {
  const t = String(e.scheme).toLowerCase() === "https";
  return (e.port === (t ? 443 : 80) || e.port === "") && (e.port = void 0), e.path || (e.path = "/"), e;
}
function iF(e) {
  return e.secure = u_(e), e.resourceName = (e.path || "/") + (e.query ? "?" + e.query : ""), e.path = void 0, e.query = void 0, e;
}
function sF(e) {
  if ((e.port === (u_(e) ? 443 : 80) || e.port === "") && (e.port = void 0), typeof e.secure == "boolean" && (e.scheme = e.secure ? "wss" : "ws", e.secure = void 0), e.resourceName) {
    const [t, r] = e.resourceName.split("?");
    e.path = t && t !== "/" ? t : void 0, e.query = r, e.resourceName = void 0;
  }
  return e.fragment = void 0, e;
}
function oF(e, t) {
  if (!e.path)
    return e.error = "URN can not be parsed", e;
  const r = e.path.match(nF);
  if (r) {
    const n = t.scheme || e.scheme || "urn";
    e.nid = r[1].toLowerCase(), e.nss = r[2];
    const i = `${n}:${t.nid || e.nid}`, s = _f(i);
    e.path = void 0, s && (e = s.parse(e, t));
  } else
    e.error = e.error || "URN can not be parsed.";
  return e;
}
function aF(e, t) {
  if (e.nid === void 0)
    throw new Error("URN without nid cannot be serialized");
  const r = t.scheme || e.scheme || "urn", n = e.nid.toLowerCase(), i = `${r}:${t.nid || n}`, s = _f(i);
  s && (e = s.serialize(e, t));
  const o = e, a = e.nss;
  return o.path = `${n || t.nid}:${a}`, t.skipEscape = !0, o;
}
function cF(e, t) {
  const r = e;
  return r.uuid = r.nss, r.nss = void 0, !t.tolerant && (!r.uuid || !rF(r.uuid)) && (r.error = r.error || "UUID is not valid."), r;
}
function lF(e) {
  const t = e;
  return t.nss = (e.uuid || "").toLowerCase(), t;
}
const h_ = (
  /** @type {SchemeHandler} */
  {
    scheme: "http",
    domainHost: !0,
    parse: f_,
    serialize: d_
  }
), uF = (
  /** @type {SchemeHandler} */
  {
    scheme: "https",
    domainHost: h_.domainHost,
    parse: f_,
    serialize: d_
  }
), ya = (
  /** @type {SchemeHandler} */
  {
    scheme: "ws",
    domainHost: !0,
    parse: iF,
    serialize: sF
  }
), fF = (
  /** @type {SchemeHandler} */
  {
    scheme: "wss",
    domainHost: ya.domainHost,
    parse: ya.parse,
    serialize: ya.serialize
  }
), dF = (
  /** @type {SchemeHandler} */
  {
    scheme: "urn",
    parse: oF,
    serialize: aF,
    skipNormalize: !0
  }
), hF = (
  /** @type {SchemeHandler} */
  {
    scheme: "urn:uuid",
    parse: cF,
    serialize: lF,
    skipNormalize: !0
  }
), Ua = (
  /** @type {Record<SchemeName, SchemeHandler>} */
  {
    http: h_,
    https: uF,
    ws: ya,
    wss: fF,
    urn: dF,
    "urn:uuid": hF
  }
);
Object.setPrototypeOf(Ua, null);
function _f(e) {
  return e && (Ua[
    /** @type {SchemeName} */
    e
  ] || Ua[
    /** @type {SchemeName} */
    e.toLowerCase()
  ]) || void 0;
}
var pF = {
  SCHEMES: Ua,
  getSchemeHandler: _f
};
const { normalizeIPv6: mF, removeDotSegments: ps, recomposeAuthority: yF, normalizeComponentEncoding: Jo, isIPv4: gF, nonSimpleDomain: vF } = l_, { SCHEMES: _F, getSchemeHandler: p_ } = pF;
function $F(e, t) {
  return typeof e == "string" ? e = /** @type {T} */
  ur(kr(e, t), t) : typeof e == "object" && (e = /** @type {T} */
  kr(ur(e, t), t)), e;
}
function wF(e, t, r) {
  const n = r ? Object.assign({ scheme: "null" }, r) : { scheme: "null" }, i = m_(kr(e, n), kr(t, n), n, !0);
  return n.skipEscape = !0, ur(i, n);
}
function m_(e, t, r, n) {
  const i = {};
  return n || (e = kr(ur(e, r), r), t = kr(ur(t, r), r)), r = r || {}, !r.tolerant && t.scheme ? (i.scheme = t.scheme, i.userinfo = t.userinfo, i.host = t.host, i.port = t.port, i.path = ps(t.path || ""), i.query = t.query) : (t.userinfo !== void 0 || t.host !== void 0 || t.port !== void 0 ? (i.userinfo = t.userinfo, i.host = t.host, i.port = t.port, i.path = ps(t.path || ""), i.query = t.query) : (t.path ? (t.path[0] === "/" ? i.path = ps(t.path) : ((e.userinfo !== void 0 || e.host !== void 0 || e.port !== void 0) && !e.path ? i.path = "/" + t.path : e.path ? i.path = e.path.slice(0, e.path.lastIndexOf("/") + 1) + t.path : i.path = t.path, i.path = ps(i.path)), i.query = t.query) : (i.path = e.path, t.query !== void 0 ? i.query = t.query : i.query = e.query), i.userinfo = e.userinfo, i.host = e.host, i.port = e.port), i.scheme = e.scheme), i.fragment = t.fragment, i;
}
function EF(e, t, r) {
  return typeof e == "string" ? (e = unescape(e), e = ur(Jo(kr(e, r), !0), { ...r, skipEscape: !0 })) : typeof e == "object" && (e = ur(Jo(e, !0), { ...r, skipEscape: !0 })), typeof t == "string" ? (t = unescape(t), t = ur(Jo(kr(t, r), !0), { ...r, skipEscape: !0 })) : typeof t == "object" && (t = ur(Jo(t, !0), { ...r, skipEscape: !0 })), e.toLowerCase() === t.toLowerCase();
}
function ur(e, t) {
  const r = {
    host: e.host,
    scheme: e.scheme,
    userinfo: e.userinfo,
    port: e.port,
    path: e.path,
    query: e.query,
    nid: e.nid,
    nss: e.nss,
    uuid: e.uuid,
    fragment: e.fragment,
    reference: e.reference,
    resourceName: e.resourceName,
    secure: e.secure,
    error: ""
  }, n = Object.assign({}, t), i = [], s = p_(n.scheme || r.scheme);
  s && s.serialize && s.serialize(r, n), r.path !== void 0 && (n.skipEscape ? r.path = unescape(r.path) : (r.path = escape(r.path), r.scheme !== void 0 && (r.path = r.path.split("%3A").join(":")))), n.reference !== "suffix" && r.scheme && i.push(r.scheme, ":");
  const o = yF(r);
  if (o !== void 0 && (n.reference !== "suffix" && i.push("//"), i.push(o), r.path && r.path[0] !== "/" && i.push("/")), r.path !== void 0) {
    let a = r.path;
    !n.absolutePath && (!s || !s.absolutePath) && (a = ps(a)), o === void 0 && a[0] === "/" && a[1] === "/" && (a = "/%2F" + a.slice(2)), i.push(a);
  }
  return r.query !== void 0 && i.push("?", r.query), r.fragment !== void 0 && i.push("#", r.fragment), i.join("");
}
const SF = /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u;
function kr(e, t) {
  const r = Object.assign({}, t), n = {
    scheme: void 0,
    userinfo: void 0,
    host: "",
    port: void 0,
    path: "",
    query: void 0,
    fragment: void 0
  };
  let i = !1;
  r.reference === "suffix" && (r.scheme ? e = r.scheme + ":" + e : e = "//" + e);
  const s = e.match(SF);
  if (s) {
    if (n.scheme = s[1], n.userinfo = s[3], n.host = s[4], n.port = parseInt(s[5], 10), n.path = s[6] || "", n.query = s[7], n.fragment = s[8], isNaN(n.port) && (n.port = s[5]), n.host)
      if (gF(n.host) === !1) {
        const c = mF(n.host);
        n.host = c.host.toLowerCase(), i = c.isIPV6;
      } else
        i = !0;
    n.scheme === void 0 && n.userinfo === void 0 && n.host === void 0 && n.port === void 0 && n.query === void 0 && !n.path ? n.reference = "same-document" : n.scheme === void 0 ? n.reference = "relative" : n.fragment === void 0 ? n.reference = "absolute" : n.reference = "uri", r.reference && r.reference !== "suffix" && r.reference !== n.reference && (n.error = n.error || "URI is not a " + r.reference + " reference.");
    const o = p_(r.scheme || n.scheme);
    if (!r.unicodeSupport && (!o || !o.unicodeSupport) && n.host && (r.domainHost || o && o.domainHost) && i === !1 && vF(n.host))
      try {
        n.host = URL.domainToASCII(n.host.toLowerCase());
      } catch (a) {
        n.error = n.error || "Host's domain name can not be converted to ASCII: " + a;
      }
    (!o || o && !o.skipNormalize) && (e.indexOf("%") !== -1 && (n.scheme !== void 0 && (n.scheme = unescape(n.scheme)), n.host !== void 0 && (n.host = unescape(n.host))), n.path && (n.path = escape(unescape(n.path))), n.fragment && (n.fragment = encodeURI(decodeURIComponent(n.fragment)))), o && o.parse && o.parse(n, r);
  } else
    n.error = n.error || "URI can not be parsed.";
  return n;
}
const $f = {
  SCHEMES: _F,
  normalize: $F,
  resolve: wF,
  resolveComponent: m_,
  equal: EF,
  serialize: ur,
  parse: kr
};
Oc.exports = $f;
Oc.exports.default = $f;
Oc.exports.fastUri = $f;
var y_ = Oc.exports;
Object.defineProperty(vf, "__esModule", { value: !0 });
const g_ = y_;
g_.code = 'require("ajv/dist/runtime/uri").default';
vf.default = g_;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.CodeGen = e.Name = e.nil = e.stringify = e.str = e._ = e.KeywordCxt = void 0;
  var t = Pc();
  Object.defineProperty(e, "KeywordCxt", { enumerable: !0, get: function() {
    return t.KeywordCxt;
  } });
  var r = me();
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return r._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return r.str;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return r.stringify;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return r.nil;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return r.Name;
  } }), Object.defineProperty(e, "CodeGen", { enumerable: !0, get: function() {
    return r.CodeGen;
  } });
  const n = yf(), i = Tc(), s = Kn, o = _t, a = me(), c = rt, u = He, l = Z, f = KD, h = vf, p = (k, S) => new RegExp(k, S);
  p.code = "new RegExp";
  const y = ["removeAdditional", "useDefaults", "coerceTypes"], _ = /* @__PURE__ */ new Set([
    "validate",
    "serialize",
    "parse",
    "wrapper",
    "root",
    "schema",
    "keyword",
    "pattern",
    "formats",
    "validate$data",
    "func",
    "obj",
    "Error"
  ]), v = {
    errorDataPath: "",
    format: "`validateFormats: false` can be used instead.",
    nullable: '"nullable" keyword is supported by default.',
    jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
    extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
    missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
    processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
    sourceCode: "Use option `code: {source: true}`",
    strictDefaults: "It is default now, see option `strict`.",
    strictKeywords: "It is default now, see option `strict`.",
    uniqueItems: '"uniqueItems" keyword is always validated.',
    unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
    cache: "Map is used as cache, schema object as key.",
    serialize: "Map is used as cache, schema object as key.",
    ajvErrors: "It is default now."
  }, m = {
    ignoreKeywordsWithRef: "",
    jsPropertySyntax: "",
    unicode: '"minLength"/"maxLength" account for unicode characters by default.'
  }, w = 200;
  function P(k) {
    var S, N, b, d, $, A, E, g, j, O, I, D, x, H, X, ae, fe, Pe, Me, De, Te, mt, We, yr, gr;
    const Dt = k.strict, xt = (S = k.code) === null || S === void 0 ? void 0 : S.optimize, vr = xt === !0 || xt === void 0 ? 1 : xt || 0, jr = (b = (N = k.code) === null || N === void 0 ? void 0 : N.regExp) !== null && b !== void 0 ? b : p, Nt = (d = k.uriResolver) !== null && d !== void 0 ? d : h.default;
    return {
      strictSchema: (A = ($ = k.strictSchema) !== null && $ !== void 0 ? $ : Dt) !== null && A !== void 0 ? A : !0,
      strictNumbers: (g = (E = k.strictNumbers) !== null && E !== void 0 ? E : Dt) !== null && g !== void 0 ? g : !0,
      strictTypes: (O = (j = k.strictTypes) !== null && j !== void 0 ? j : Dt) !== null && O !== void 0 ? O : "log",
      strictTuples: (D = (I = k.strictTuples) !== null && I !== void 0 ? I : Dt) !== null && D !== void 0 ? D : "log",
      strictRequired: (H = (x = k.strictRequired) !== null && x !== void 0 ? x : Dt) !== null && H !== void 0 ? H : !1,
      code: k.code ? { ...k.code, optimize: vr, regExp: jr } : { optimize: vr, regExp: jr },
      loopRequired: (X = k.loopRequired) !== null && X !== void 0 ? X : w,
      loopEnum: (ae = k.loopEnum) !== null && ae !== void 0 ? ae : w,
      meta: (fe = k.meta) !== null && fe !== void 0 ? fe : !0,
      messages: (Pe = k.messages) !== null && Pe !== void 0 ? Pe : !0,
      inlineRefs: (Me = k.inlineRefs) !== null && Me !== void 0 ? Me : !0,
      schemaId: (De = k.schemaId) !== null && De !== void 0 ? De : "$id",
      addUsedSchema: (Te = k.addUsedSchema) !== null && Te !== void 0 ? Te : !0,
      validateSchema: (mt = k.validateSchema) !== null && mt !== void 0 ? mt : !0,
      validateFormats: (We = k.validateFormats) !== null && We !== void 0 ? We : !0,
      unicodeRegExp: (yr = k.unicodeRegExp) !== null && yr !== void 0 ? yr : !0,
      int32range: (gr = k.int32range) !== null && gr !== void 0 ? gr : !0,
      uriResolver: Nt
    };
  }
  class C {
    constructor(S = {}) {
      this.schemas = {}, this.refs = {}, this.formats = {}, this._compilations = /* @__PURE__ */ new Set(), this._loading = {}, this._cache = /* @__PURE__ */ new Map(), S = this.opts = { ...S, ...P(S) };
      const { es5: N, lines: b } = this.opts.code;
      this.scope = new a.ValueScope({ scope: {}, prefixes: _, es5: N, lines: b }), this.logger = G(S.logger);
      const d = S.validateFormats;
      S.validateFormats = !1, this.RULES = (0, s.getRules)(), L.call(this, v, S, "NOT SUPPORTED"), L.call(this, m, S, "DEPRECATED", "warn"), this._metaOpts = ne.call(this), S.formats && ue.call(this), this._addVocabularies(), this._addDefaultMetaSchema(), S.keywords && R.call(this, S.keywords), typeof S.meta == "object" && this.addMetaSchema(S.meta), Y.call(this), S.validateFormats = d;
    }
    _addVocabularies() {
      this.addKeyword("$async");
    }
    _addDefaultMetaSchema() {
      const { $data: S, meta: N, schemaId: b } = this.opts;
      let d = f;
      b === "id" && (d = { ...f }, d.id = d.$id, delete d.$id), N && S && this.addMetaSchema(d, d[b], !1);
    }
    defaultMeta() {
      const { meta: S, schemaId: N } = this.opts;
      return this.opts.defaultMeta = typeof S == "object" ? S[N] || S : void 0;
    }
    validate(S, N) {
      let b;
      if (typeof S == "string") {
        if (b = this.getSchema(S), !b)
          throw new Error(`no schema with key or ref "${S}"`);
      } else
        b = this.compile(S);
      const d = b(N);
      return "$async" in b || (this.errors = b.errors), d;
    }
    compile(S, N) {
      const b = this._addSchema(S, N);
      return b.validate || this._compileSchemaEnv(b);
    }
    compileAsync(S, N) {
      if (typeof this.opts.loadSchema != "function")
        throw new Error("options.loadSchema should be a function");
      const { loadSchema: b } = this.opts;
      return d.call(this, S, N);
      async function d(O, I) {
        await $.call(this, O.$schema);
        const D = this._addSchema(O, I);
        return D.validate || A.call(this, D);
      }
      async function $(O) {
        O && !this.getSchema(O) && await d.call(this, { $ref: O }, !0);
      }
      async function A(O) {
        try {
          return this._compileSchemaEnv(O);
        } catch (I) {
          if (!(I instanceof i.default))
            throw I;
          return E.call(this, I), await g.call(this, I.missingSchema), A.call(this, O);
        }
      }
      function E({ missingSchema: O, missingRef: I }) {
        if (this.refs[O])
          throw new Error(`AnySchema ${O} is loaded but ${I} cannot be resolved`);
      }
      async function g(O) {
        const I = await j.call(this, O);
        this.refs[O] || await $.call(this, I.$schema), this.refs[O] || this.addSchema(I, O, N);
      }
      async function j(O) {
        const I = this._loading[O];
        if (I)
          return I;
        try {
          return await (this._loading[O] = b(O));
        } finally {
          delete this._loading[O];
        }
      }
    }
    // Adds schema to the instance
    addSchema(S, N, b, d = this.opts.validateSchema) {
      if (Array.isArray(S)) {
        for (const A of S)
          this.addSchema(A, void 0, b, d);
        return this;
      }
      let $;
      if (typeof S == "object") {
        const { schemaId: A } = this.opts;
        if ($ = S[A], $ !== void 0 && typeof $ != "string")
          throw new Error(`schema ${A} must be string`);
      }
      return N = (0, c.normalizeId)(N || $), this._checkUnique(N), this.schemas[N] = this._addSchema(S, b, N, d, !0), this;
    }
    // Add schema that will be used to validate other schemas
    // options in META_IGNORE_OPTIONS are alway set to false
    addMetaSchema(S, N, b = this.opts.validateSchema) {
      return this.addSchema(S, N, !0, b), this;
    }
    //  Validate schema against its meta-schema
    validateSchema(S, N) {
      if (typeof S == "boolean")
        return !0;
      let b;
      if (b = S.$schema, b !== void 0 && typeof b != "string")
        throw new Error("$schema must be a string");
      if (b = b || this.opts.defaultMeta || this.defaultMeta(), !b)
        return this.logger.warn("meta-schema not available"), this.errors = null, !0;
      const d = this.validate(b, S);
      if (!d && N) {
        const $ = "schema is invalid: " + this.errorsText();
        if (this.opts.validateSchema === "log")
          this.logger.error($);
        else
          throw new Error($);
      }
      return d;
    }
    // Get compiled schema by `key` or `ref`.
    // (`key` that was passed to `addSchema` or full schema reference - `schema.$id` or resolved id)
    getSchema(S) {
      let N;
      for (; typeof (N = W.call(this, S)) == "string"; )
        S = N;
      if (N === void 0) {
        const { schemaId: b } = this.opts, d = new o.SchemaEnv({ schema: {}, schemaId: b });
        if (N = o.resolveSchema.call(this, d, S), !N)
          return;
        this.refs[S] = N;
      }
      return N.validate || this._compileSchemaEnv(N);
    }
    // Remove cached schema(s).
    // If no parameter is passed all schemas but meta-schemas are removed.
    // If RegExp is passed all schemas with key/id matching pattern but meta-schemas are removed.
    // Even if schema is referenced by other schemas it still can be removed as other schemas have local references.
    removeSchema(S) {
      if (S instanceof RegExp)
        return this._removeAllSchemas(this.schemas, S), this._removeAllSchemas(this.refs, S), this;
      switch (typeof S) {
        case "undefined":
          return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
        case "string": {
          const N = W.call(this, S);
          return typeof N == "object" && this._cache.delete(N.schema), delete this.schemas[S], delete this.refs[S], this;
        }
        case "object": {
          const N = S;
          this._cache.delete(N);
          let b = S[this.opts.schemaId];
          return b && (b = (0, c.normalizeId)(b), delete this.schemas[b], delete this.refs[b]), this;
        }
        default:
          throw new Error("ajv.removeSchema: invalid parameter");
      }
    }
    // add "vocabulary" - a collection of keywords
    addVocabulary(S) {
      for (const N of S)
        this.addKeyword(N);
      return this;
    }
    addKeyword(S, N) {
      let b;
      if (typeof S == "string")
        b = S, typeof N == "object" && (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), N.keyword = b);
      else if (typeof S == "object" && N === void 0) {
        if (N = S, b = N.keyword, Array.isArray(b) && !b.length)
          throw new Error("addKeywords: keyword must be string or non-empty array");
      } else
        throw new Error("invalid addKeywords parameters");
      if (M.call(this, b, N), !N)
        return (0, l.eachItem)(b, ($) => U.call(this, $)), this;
      q.call(this, N);
      const d = {
        ...N,
        type: (0, u.getJSONTypes)(N.type),
        schemaType: (0, u.getJSONTypes)(N.schemaType)
      };
      return (0, l.eachItem)(b, d.type.length === 0 ? ($) => U.call(this, $, d) : ($) => d.type.forEach((A) => U.call(this, $, d, A))), this;
    }
    getKeyword(S) {
      const N = this.RULES.all[S];
      return typeof N == "object" ? N.definition : !!N;
    }
    // Remove keyword
    removeKeyword(S) {
      const { RULES: N } = this;
      delete N.keywords[S], delete N.all[S];
      for (const b of N.rules) {
        const d = b.rules.findIndex(($) => $.keyword === S);
        d >= 0 && b.rules.splice(d, 1);
      }
      return this;
    }
    // Add format
    addFormat(S, N) {
      return typeof N == "string" && (N = new RegExp(N)), this.formats[S] = N, this;
    }
    errorsText(S = this.errors, { separator: N = ", ", dataVar: b = "data" } = {}) {
      return !S || S.length === 0 ? "No errors" : S.map((d) => `${b}${d.instancePath} ${d.message}`).reduce((d, $) => d + N + $);
    }
    $dataMetaSchema(S, N) {
      const b = this.RULES.all;
      S = JSON.parse(JSON.stringify(S));
      for (const d of N) {
        const $ = d.split("/").slice(1);
        let A = S;
        for (const E of $)
          A = A[E];
        for (const E in b) {
          const g = b[E];
          if (typeof g != "object")
            continue;
          const { $data: j } = g.definition, O = A[E];
          j && O && (A[E] = z(O));
        }
      }
      return S;
    }
    _removeAllSchemas(S, N) {
      for (const b in S) {
        const d = S[b];
        (!N || N.test(b)) && (typeof d == "string" ? delete S[b] : d && !d.meta && (this._cache.delete(d.schema), delete S[b]));
      }
    }
    _addSchema(S, N, b, d = this.opts.validateSchema, $ = this.opts.addUsedSchema) {
      let A;
      const { schemaId: E } = this.opts;
      if (typeof S == "object")
        A = S[E];
      else {
        if (this.opts.jtd)
          throw new Error("schema must be object");
        if (typeof S != "boolean")
          throw new Error("schema must be object or boolean");
      }
      let g = this._cache.get(S);
      if (g !== void 0)
        return g;
      b = (0, c.normalizeId)(A || b);
      const j = c.getSchemaRefs.call(this, S, b);
      return g = new o.SchemaEnv({ schema: S, schemaId: E, meta: N, baseId: b, localRefs: j }), this._cache.set(g.schema, g), $ && !b.startsWith("#") && (b && this._checkUnique(b), this.refs[b] = g), d && this.validateSchema(S, !0), g;
    }
    _checkUnique(S) {
      if (this.schemas[S] || this.refs[S])
        throw new Error(`schema with key or id "${S}" already exists`);
    }
    _compileSchemaEnv(S) {
      if (S.meta ? this._compileMetaSchema(S) : o.compileSchema.call(this, S), !S.validate)
        throw new Error("ajv implementation error");
      return S.validate;
    }
    _compileMetaSchema(S) {
      const N = this.opts;
      this.opts = this._metaOpts;
      try {
        o.compileSchema.call(this, S);
      } finally {
        this.opts = N;
      }
    }
  }
  C.ValidationError = n.default, C.MissingRefError = i.default, e.default = C;
  function L(k, S, N, b = "error") {
    for (const d in k) {
      const $ = d;
      $ in S && this.logger[b](`${N}: option ${d}. ${k[$]}`);
    }
  }
  function W(k) {
    return k = (0, c.normalizeId)(k), this.schemas[k] || this.refs[k];
  }
  function Y() {
    const k = this.opts.schemas;
    if (k)
      if (Array.isArray(k))
        this.addSchema(k);
      else
        for (const S in k)
          this.addSchema(k[S], S);
  }
  function ue() {
    for (const k in this.opts.formats) {
      const S = this.opts.formats[k];
      S && this.addFormat(k, S);
    }
  }
  function R(k) {
    if (Array.isArray(k)) {
      this.addVocabulary(k);
      return;
    }
    this.logger.warn("keywords option as map is deprecated, pass array");
    for (const S in k) {
      const N = k[S];
      N.keyword || (N.keyword = S), this.addKeyword(N);
    }
  }
  function ne() {
    const k = { ...this.opts };
    for (const S of y)
      delete k[S];
    return k;
  }
  const B = { log() {
  }, warn() {
  }, error() {
  } };
  function G(k) {
    if (k === !1)
      return B;
    if (k === void 0)
      return console;
    if (k.log && k.warn && k.error)
      return k;
    throw new Error("logger must implement log, warn and error methods");
  }
  const Q = /^[a-z_$][a-z0-9_$:-]*$/i;
  function M(k, S) {
    const { RULES: N } = this;
    if ((0, l.eachItem)(k, (b) => {
      if (N.keywords[b])
        throw new Error(`Keyword ${b} is already defined`);
      if (!Q.test(b))
        throw new Error(`Keyword ${b} has invalid name`);
    }), !!S && S.$data && !("code" in S || "validate" in S))
      throw new Error('$data keyword must have "code" or "validate" function');
  }
  function U(k, S, N) {
    var b;
    const d = S == null ? void 0 : S.post;
    if (N && d)
      throw new Error('keyword with "post" flag cannot have "type"');
    const { RULES: $ } = this;
    let A = d ? $.post : $.rules.find(({ type: g }) => g === N);
    if (A || (A = { type: N, rules: [] }, $.rules.push(A)), $.keywords[k] = !0, !S)
      return;
    const E = {
      keyword: k,
      definition: {
        ...S,
        type: (0, u.getJSONTypes)(S.type),
        schemaType: (0, u.getJSONTypes)(S.schemaType)
      }
    };
    S.before ? K.call(this, A, E, S.before) : A.rules.push(E), $.all[k] = E, (b = S.implements) === null || b === void 0 || b.forEach((g) => this.addKeyword(g));
  }
  function K(k, S, N) {
    const b = k.rules.findIndex((d) => d.keyword === N);
    b >= 0 ? k.rules.splice(b, 0, S) : (k.rules.push(S), this.logger.warn(`rule ${N} is not defined`));
  }
  function q(k) {
    let { metaSchema: S } = k;
    S !== void 0 && (k.$data && this.opts.$data && (S = z(S)), k.validateSchema = this.compile(S, !0));
  }
  const J = {
    $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
  };
  function z(k) {
    return { anyOf: [k, J] };
  }
})(Vv);
var wf = {}, Ef = {}, Sf = {};
Object.defineProperty(Sf, "__esModule", { value: !0 });
const bF = {
  keyword: "id",
  code() {
    throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
  }
};
Sf.default = bF;
var Dr = {};
Object.defineProperty(Dr, "__esModule", { value: !0 });
Dr.callRef = Dr.getValidate = void 0;
const PF = Tc(), ey = ve, Ot = me(), ci = or(), ty = _t, Xo = Z, TF = {
  keyword: "$ref",
  schemaType: "string",
  code(e) {
    const { gen: t, schema: r, it: n } = e, { baseId: i, schemaEnv: s, validateName: o, opts: a, self: c } = n, { root: u } = s;
    if ((r === "#" || r === "#/") && i === u.baseId)
      return f();
    const l = ty.resolveRef.call(c, u, i, r);
    if (l === void 0)
      throw new PF.default(n.opts.uriResolver, i, r);
    if (l instanceof ty.SchemaEnv)
      return h(l);
    return p(l);
    function f() {
      if (s === u)
        return ga(e, o, s, s.$async);
      const y = t.scopeValue("root", { ref: u });
      return ga(e, (0, Ot._)`${y}.validate`, u, u.$async);
    }
    function h(y) {
      const _ = v_(e, y);
      ga(e, _, y, y.$async);
    }
    function p(y) {
      const _ = t.scopeValue("schema", a.code.source === !0 ? { ref: y, code: (0, Ot.stringify)(y) } : { ref: y }), v = t.name("valid"), m = e.subschema({
        schema: y,
        dataTypes: [],
        schemaPath: Ot.nil,
        topSchemaRef: _,
        errSchemaPath: r
      }, v);
      e.mergeEvaluated(m), e.ok(v);
    }
  }
};
function v_(e, t) {
  const { gen: r } = e;
  return t.validate ? r.scopeValue("validate", { ref: t.validate }) : (0, Ot._)`${r.scopeValue("wrapper", { ref: t })}.validate`;
}
Dr.getValidate = v_;
function ga(e, t, r, n) {
  const { gen: i, it: s } = e, { allErrors: o, schemaEnv: a, opts: c } = s, u = c.passContext ? ci.default.this : Ot.nil;
  n ? l() : f();
  function l() {
    if (!a.$async)
      throw new Error("async schema referenced by sync schema");
    const y = i.let("valid");
    i.try(() => {
      i.code((0, Ot._)`await ${(0, ey.callValidateCode)(e, t, u)}`), p(t), o || i.assign(y, !0);
    }, (_) => {
      i.if((0, Ot._)`!(${_} instanceof ${s.ValidationError})`, () => i.throw(_)), h(_), o || i.assign(y, !1);
    }), e.ok(y);
  }
  function f() {
    e.result((0, ey.callValidateCode)(e, t, u), () => p(t), () => h(t));
  }
  function h(y) {
    const _ = (0, Ot._)`${y}.errors`;
    i.assign(ci.default.vErrors, (0, Ot._)`${ci.default.vErrors} === null ? ${_} : ${ci.default.vErrors}.concat(${_})`), i.assign(ci.default.errors, (0, Ot._)`${ci.default.vErrors}.length`);
  }
  function p(y) {
    var _;
    if (!s.opts.unevaluated)
      return;
    const v = (_ = r == null ? void 0 : r.validate) === null || _ === void 0 ? void 0 : _.evaluated;
    if (s.props !== !0)
      if (v && !v.dynamicProps)
        v.props !== void 0 && (s.props = Xo.mergeEvaluated.props(i, v.props, s.props));
      else {
        const m = i.var("props", (0, Ot._)`${y}.evaluated.props`);
        s.props = Xo.mergeEvaluated.props(i, m, s.props, Ot.Name);
      }
    if (s.items !== !0)
      if (v && !v.dynamicItems)
        v.items !== void 0 && (s.items = Xo.mergeEvaluated.items(i, v.items, s.items));
      else {
        const m = i.var("items", (0, Ot._)`${y}.evaluated.items`);
        s.items = Xo.mergeEvaluated.items(i, m, s.items, Ot.Name);
      }
  }
}
Dr.callRef = ga;
Dr.default = TF;
Object.defineProperty(Ef, "__esModule", { value: !0 });
const AF = Sf, NF = Dr, OF = [
  "$schema",
  "$id",
  "$defs",
  "$vocabulary",
  { keyword: "$comment" },
  "definitions",
  AF.default,
  NF.default
];
Ef.default = OF;
var bf = {}, Pf = {};
Object.defineProperty(Pf, "__esModule", { value: !0 });
const xa = me(), Gr = xa.operators, qa = {
  maximum: { okStr: "<=", ok: Gr.LTE, fail: Gr.GT },
  minimum: { okStr: ">=", ok: Gr.GTE, fail: Gr.LT },
  exclusiveMaximum: { okStr: "<", ok: Gr.LT, fail: Gr.GTE },
  exclusiveMinimum: { okStr: ">", ok: Gr.GT, fail: Gr.LTE }
}, RF = {
  message: ({ keyword: e, schemaCode: t }) => (0, xa.str)`must be ${qa[e].okStr} ${t}`,
  params: ({ keyword: e, schemaCode: t }) => (0, xa._)`{comparison: ${qa[e].okStr}, limit: ${t}}`
}, CF = {
  keyword: Object.keys(qa),
  type: "number",
  schemaType: "number",
  $data: !0,
  error: RF,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e;
    e.fail$data((0, xa._)`${r} ${qa[t].fail} ${n} || isNaN(${r})`);
  }
};
Pf.default = CF;
var Tf = {};
Object.defineProperty(Tf, "__esModule", { value: !0 });
const Ss = me(), IF = {
  message: ({ schemaCode: e }) => (0, Ss.str)`must be multiple of ${e}`,
  params: ({ schemaCode: e }) => (0, Ss._)`{multipleOf: ${e}}`
}, kF = {
  keyword: "multipleOf",
  type: "number",
  schemaType: "number",
  $data: !0,
  error: IF,
  code(e) {
    const { gen: t, data: r, schemaCode: n, it: i } = e, s = i.opts.multipleOfPrecision, o = t.let("res"), a = s ? (0, Ss._)`Math.abs(Math.round(${o}) - ${o}) > 1e-${s}` : (0, Ss._)`${o} !== parseInt(${o})`;
    e.fail$data((0, Ss._)`(${n} === 0 || (${o} = ${r}/${n}, ${a}))`);
  }
};
Tf.default = kF;
var Af = {}, Nf = {};
Object.defineProperty(Nf, "__esModule", { value: !0 });
function __(e) {
  const t = e.length;
  let r = 0, n = 0, i;
  for (; n < t; )
    r++, i = e.charCodeAt(n++), i >= 55296 && i <= 56319 && n < t && (i = e.charCodeAt(n), (i & 64512) === 56320 && n++);
  return r;
}
Nf.default = __;
__.code = 'require("ajv/dist/runtime/ucs2length").default';
Object.defineProperty(Af, "__esModule", { value: !0 });
const jn = me(), DF = Z, FF = Nf, jF = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxLength" ? "more" : "fewer";
    return (0, jn.str)`must NOT have ${r} than ${t} characters`;
  },
  params: ({ schemaCode: e }) => (0, jn._)`{limit: ${e}}`
}, LF = {
  keyword: ["maxLength", "minLength"],
  type: "string",
  schemaType: "number",
  $data: !0,
  error: jF,
  code(e) {
    const { keyword: t, data: r, schemaCode: n, it: i } = e, s = t === "maxLength" ? jn.operators.GT : jn.operators.LT, o = i.opts.unicode === !1 ? (0, jn._)`${r}.length` : (0, jn._)`${(0, DF.useFunc)(e.gen, FF.default)}(${r})`;
    e.fail$data((0, jn._)`${o} ${s} ${n}`);
  }
};
Af.default = LF;
var Of = {};
Object.defineProperty(Of, "__esModule", { value: !0 });
const MF = ve, Ba = me(), UF = {
  message: ({ schemaCode: e }) => (0, Ba.str)`must match pattern "${e}"`,
  params: ({ schemaCode: e }) => (0, Ba._)`{pattern: ${e}}`
}, xF = {
  keyword: "pattern",
  type: "string",
  schemaType: "string",
  $data: !0,
  error: UF,
  code(e) {
    const { data: t, $data: r, schema: n, schemaCode: i, it: s } = e, o = s.opts.unicodeRegExp ? "u" : "", a = r ? (0, Ba._)`(new RegExp(${i}, ${o}))` : (0, MF.usePattern)(e, n);
    e.fail$data((0, Ba._)`!${a}.test(${t})`);
  }
};
Of.default = xF;
var Rf = {};
Object.defineProperty(Rf, "__esModule", { value: !0 });
const bs = me(), qF = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxProperties" ? "more" : "fewer";
    return (0, bs.str)`must NOT have ${r} than ${t} properties`;
  },
  params: ({ schemaCode: e }) => (0, bs._)`{limit: ${e}}`
}, BF = {
  keyword: ["maxProperties", "minProperties"],
  type: "object",
  schemaType: "number",
  $data: !0,
  error: qF,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxProperties" ? bs.operators.GT : bs.operators.LT;
    e.fail$data((0, bs._)`Object.keys(${r}).length ${i} ${n}`);
  }
};
Rf.default = BF;
var Cf = {};
Object.defineProperty(Cf, "__esModule", { value: !0 });
const cs = ve, Ps = me(), VF = Z, HF = {
  message: ({ params: { missingProperty: e } }) => (0, Ps.str)`must have required property '${e}'`,
  params: ({ params: { missingProperty: e } }) => (0, Ps._)`{missingProperty: ${e}}`
}, GF = {
  keyword: "required",
  type: "object",
  schemaType: "array",
  $data: !0,
  error: HF,
  code(e) {
    const { gen: t, schema: r, schemaCode: n, data: i, $data: s, it: o } = e, { opts: a } = o;
    if (!s && r.length === 0)
      return;
    const c = r.length >= a.loopRequired;
    if (o.allErrors ? u() : l(), a.strictRequired) {
      const p = e.parentSchema.properties, { definedProperties: y } = e.it;
      for (const _ of r)
        if ((p == null ? void 0 : p[_]) === void 0 && !y.has(_)) {
          const v = o.schemaEnv.baseId + o.errSchemaPath, m = `required property "${_}" is not defined at "${v}" (strictRequired)`;
          (0, VF.checkStrictMode)(o, m, o.opts.strictRequired);
        }
    }
    function u() {
      if (c || s)
        e.block$data(Ps.nil, f);
      else
        for (const p of r)
          (0, cs.checkReportMissingProp)(e, p);
    }
    function l() {
      const p = t.let("missing");
      if (c || s) {
        const y = t.let("valid", !0);
        e.block$data(y, () => h(p, y)), e.ok(y);
      } else
        t.if((0, cs.checkMissingProp)(e, r, p)), (0, cs.reportMissingProp)(e, p), t.else();
    }
    function f() {
      t.forOf("prop", n, (p) => {
        e.setParams({ missingProperty: p }), t.if((0, cs.noPropertyInData)(t, i, p, a.ownProperties), () => e.error());
      });
    }
    function h(p, y) {
      e.setParams({ missingProperty: p }), t.forOf(p, n, () => {
        t.assign(y, (0, cs.propertyInData)(t, i, p, a.ownProperties)), t.if((0, Ps.not)(y), () => {
          e.error(), t.break();
        });
      }, Ps.nil);
    }
  }
};
Cf.default = GF;
var If = {};
Object.defineProperty(If, "__esModule", { value: !0 });
const Ts = me(), zF = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxItems" ? "more" : "fewer";
    return (0, Ts.str)`must NOT have ${r} than ${t} items`;
  },
  params: ({ schemaCode: e }) => (0, Ts._)`{limit: ${e}}`
}, KF = {
  keyword: ["maxItems", "minItems"],
  type: "array",
  schemaType: "number",
  $data: !0,
  error: zF,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxItems" ? Ts.operators.GT : Ts.operators.LT;
    e.fail$data((0, Ts._)`${r}.length ${i} ${n}`);
  }
};
If.default = KF;
var kf = {}, vo = {};
Object.defineProperty(vo, "__esModule", { value: !0 });
const $_ = bc;
$_.code = 'require("ajv/dist/runtime/equal").default';
vo.default = $_;
Object.defineProperty(kf, "__esModule", { value: !0 });
const Cl = He, et = me(), WF = Z, YF = vo, JF = {
  message: ({ params: { i: e, j: t } }) => (0, et.str)`must NOT have duplicate items (items ## ${t} and ${e} are identical)`,
  params: ({ params: { i: e, j: t } }) => (0, et._)`{i: ${e}, j: ${t}}`
}, XF = {
  keyword: "uniqueItems",
  type: "array",
  schemaType: "boolean",
  $data: !0,
  error: JF,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, parentSchema: s, schemaCode: o, it: a } = e;
    if (!n && !i)
      return;
    const c = t.let("valid"), u = s.items ? (0, Cl.getSchemaTypes)(s.items) : [];
    e.block$data(c, l, (0, et._)`${o} === false`), e.ok(c);
    function l() {
      const y = t.let("i", (0, et._)`${r}.length`), _ = t.let("j");
      e.setParams({ i: y, j: _ }), t.assign(c, !0), t.if((0, et._)`${y} > 1`, () => (f() ? h : p)(y, _));
    }
    function f() {
      return u.length > 0 && !u.some((y) => y === "object" || y === "array");
    }
    function h(y, _) {
      const v = t.name("item"), m = (0, Cl.checkDataTypes)(u, v, a.opts.strictNumbers, Cl.DataType.Wrong), w = t.const("indices", (0, et._)`{}`);
      t.for((0, et._)`;${y}--;`, () => {
        t.let(v, (0, et._)`${r}[${y}]`), t.if(m, (0, et._)`continue`), u.length > 1 && t.if((0, et._)`typeof ${v} == "string"`, (0, et._)`${v} += "_"`), t.if((0, et._)`typeof ${w}[${v}] == "number"`, () => {
          t.assign(_, (0, et._)`${w}[${v}]`), e.error(), t.assign(c, !1).break();
        }).code((0, et._)`${w}[${v}] = ${y}`);
      });
    }
    function p(y, _) {
      const v = (0, WF.useFunc)(t, YF.default), m = t.name("outer");
      t.label(m).for((0, et._)`;${y}--;`, () => t.for((0, et._)`${_} = ${y}; ${_}--;`, () => t.if((0, et._)`${v}(${r}[${y}], ${r}[${_}])`, () => {
        e.error(), t.assign(c, !1).break(m);
      })));
    }
  }
};
kf.default = XF;
var Df = {};
Object.defineProperty(Df, "__esModule", { value: !0 });
const lu = me(), QF = Z, ZF = vo, ej = {
  message: "must be equal to constant",
  params: ({ schemaCode: e }) => (0, lu._)`{allowedValue: ${e}}`
}, tj = {
  keyword: "const",
  $data: !0,
  error: ej,
  code(e) {
    const { gen: t, data: r, $data: n, schemaCode: i, schema: s } = e;
    n || s && typeof s == "object" ? e.fail$data((0, lu._)`!${(0, QF.useFunc)(t, ZF.default)}(${r}, ${i})`) : e.fail((0, lu._)`${s} !== ${r}`);
  }
};
Df.default = tj;
var Ff = {};
Object.defineProperty(Ff, "__esModule", { value: !0 });
const ms = me(), rj = Z, nj = vo, ij = {
  message: "must be equal to one of the allowed values",
  params: ({ schemaCode: e }) => (0, ms._)`{allowedValues: ${e}}`
}, sj = {
  keyword: "enum",
  schemaType: "array",
  $data: !0,
  error: ij,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, schemaCode: s, it: o } = e;
    if (!n && i.length === 0)
      throw new Error("enum must have non-empty array");
    const a = i.length >= o.opts.loopEnum;
    let c;
    const u = () => c ?? (c = (0, rj.useFunc)(t, nj.default));
    let l;
    if (a || n)
      l = t.let("valid"), e.block$data(l, f);
    else {
      if (!Array.isArray(i))
        throw new Error("ajv implementation error");
      const p = t.const("vSchema", s);
      l = (0, ms.or)(...i.map((y, _) => h(p, _)));
    }
    e.pass(l);
    function f() {
      t.assign(l, !1), t.forOf("v", s, (p) => t.if((0, ms._)`${u()}(${r}, ${p})`, () => t.assign(l, !0).break()));
    }
    function h(p, y) {
      const _ = i[y];
      return typeof _ == "object" && _ !== null ? (0, ms._)`${u()}(${r}, ${p}[${y}])` : (0, ms._)`${r} === ${_}`;
    }
  }
};
Ff.default = sj;
Object.defineProperty(bf, "__esModule", { value: !0 });
const oj = Pf, aj = Tf, cj = Af, lj = Of, uj = Rf, fj = Cf, dj = If, hj = kf, pj = Df, mj = Ff, yj = [
  // number
  oj.default,
  aj.default,
  // string
  cj.default,
  lj.default,
  // object
  uj.default,
  fj.default,
  // array
  dj.default,
  hj.default,
  // any
  { keyword: "type", schemaType: ["string", "array"] },
  { keyword: "nullable", schemaType: "boolean" },
  pj.default,
  mj.default
];
bf.default = yj;
var jf = {}, Hi = {};
Object.defineProperty(Hi, "__esModule", { value: !0 });
Hi.validateAdditionalItems = void 0;
const Ln = me(), uu = Z, gj = {
  message: ({ params: { len: e } }) => (0, Ln.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, Ln._)`{limit: ${e}}`
}, vj = {
  keyword: "additionalItems",
  type: "array",
  schemaType: ["boolean", "object"],
  before: "uniqueItems",
  error: gj,
  code(e) {
    const { parentSchema: t, it: r } = e, { items: n } = t;
    if (!Array.isArray(n)) {
      (0, uu.checkStrictMode)(r, '"additionalItems" is ignored when "items" is not an array of schemas');
      return;
    }
    w_(e, n);
  }
};
function w_(e, t) {
  const { gen: r, schema: n, data: i, keyword: s, it: o } = e;
  o.items = !0;
  const a = r.const("len", (0, Ln._)`${i}.length`);
  if (n === !1)
    e.setParams({ len: t.length }), e.pass((0, Ln._)`${a} <= ${t.length}`);
  else if (typeof n == "object" && !(0, uu.alwaysValidSchema)(o, n)) {
    const u = r.var("valid", (0, Ln._)`${a} <= ${t.length}`);
    r.if((0, Ln.not)(u), () => c(u)), e.ok(u);
  }
  function c(u) {
    r.forRange("i", t.length, a, (l) => {
      e.subschema({ keyword: s, dataProp: l, dataPropType: uu.Type.Num }, u), o.allErrors || r.if((0, Ln.not)(u), () => r.break());
    });
  }
}
Hi.validateAdditionalItems = w_;
Hi.default = vj;
var Lf = {}, Gi = {};
Object.defineProperty(Gi, "__esModule", { value: !0 });
Gi.validateTuple = void 0;
const ry = me(), va = Z, _j = ve, $j = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "array", "boolean"],
  before: "uniqueItems",
  code(e) {
    const { schema: t, it: r } = e;
    if (Array.isArray(t))
      return E_(e, "additionalItems", t);
    r.items = !0, !(0, va.alwaysValidSchema)(r, t) && e.ok((0, _j.validateArray)(e));
  }
};
function E_(e, t, r = e.schema) {
  const { gen: n, parentSchema: i, data: s, keyword: o, it: a } = e;
  l(i), a.opts.unevaluated && r.length && a.items !== !0 && (a.items = va.mergeEvaluated.items(n, r.length, a.items));
  const c = n.name("valid"), u = n.const("len", (0, ry._)`${s}.length`);
  r.forEach((f, h) => {
    (0, va.alwaysValidSchema)(a, f) || (n.if((0, ry._)`${u} > ${h}`, () => e.subschema({
      keyword: o,
      schemaProp: h,
      dataProp: h
    }, c)), e.ok(c));
  });
  function l(f) {
    const { opts: h, errSchemaPath: p } = a, y = r.length, _ = y === f.minItems && (y === f.maxItems || f[t] === !1);
    if (h.strictTuples && !_) {
      const v = `"${o}" is ${y}-tuple, but minItems or maxItems/${t} are not specified or different at path "${p}"`;
      (0, va.checkStrictMode)(a, v, h.strictTuples);
    }
  }
}
Gi.validateTuple = E_;
Gi.default = $j;
Object.defineProperty(Lf, "__esModule", { value: !0 });
const wj = Gi, Ej = {
  keyword: "prefixItems",
  type: "array",
  schemaType: ["array"],
  before: "uniqueItems",
  code: (e) => (0, wj.validateTuple)(e, "items")
};
Lf.default = Ej;
var Mf = {};
Object.defineProperty(Mf, "__esModule", { value: !0 });
const ny = me(), Sj = Z, bj = ve, Pj = Hi, Tj = {
  message: ({ params: { len: e } }) => (0, ny.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, ny._)`{limit: ${e}}`
}, Aj = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  error: Tj,
  code(e) {
    const { schema: t, parentSchema: r, it: n } = e, { prefixItems: i } = r;
    n.items = !0, !(0, Sj.alwaysValidSchema)(n, t) && (i ? (0, Pj.validateAdditionalItems)(e, i) : e.ok((0, bj.validateArray)(e)));
  }
};
Mf.default = Aj;
var Uf = {};
Object.defineProperty(Uf, "__esModule", { value: !0 });
const Vt = me(), Qo = Z, Nj = {
  message: ({ params: { min: e, max: t } }) => t === void 0 ? (0, Vt.str)`must contain at least ${e} valid item(s)` : (0, Vt.str)`must contain at least ${e} and no more than ${t} valid item(s)`,
  params: ({ params: { min: e, max: t } }) => t === void 0 ? (0, Vt._)`{minContains: ${e}}` : (0, Vt._)`{minContains: ${e}, maxContains: ${t}}`
}, Oj = {
  keyword: "contains",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  trackErrors: !0,
  error: Nj,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    let o, a;
    const { minContains: c, maxContains: u } = n;
    s.opts.next ? (o = c === void 0 ? 1 : c, a = u) : o = 1;
    const l = t.const("len", (0, Vt._)`${i}.length`);
    if (e.setParams({ min: o, max: a }), a === void 0 && o === 0) {
      (0, Qo.checkStrictMode)(s, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
      return;
    }
    if (a !== void 0 && o > a) {
      (0, Qo.checkStrictMode)(s, '"minContains" > "maxContains" is always invalid'), e.fail();
      return;
    }
    if ((0, Qo.alwaysValidSchema)(s, r)) {
      let _ = (0, Vt._)`${l} >= ${o}`;
      a !== void 0 && (_ = (0, Vt._)`${_} && ${l} <= ${a}`), e.pass(_);
      return;
    }
    s.items = !0;
    const f = t.name("valid");
    a === void 0 && o === 1 ? p(f, () => t.if(f, () => t.break())) : o === 0 ? (t.let(f, !0), a !== void 0 && t.if((0, Vt._)`${i}.length > 0`, h)) : (t.let(f, !1), h()), e.result(f, () => e.reset());
    function h() {
      const _ = t.name("_valid"), v = t.let("count", 0);
      p(_, () => t.if(_, () => y(v)));
    }
    function p(_, v) {
      t.forRange("i", 0, l, (m) => {
        e.subschema({
          keyword: "contains",
          dataProp: m,
          dataPropType: Qo.Type.Num,
          compositeRule: !0
        }, _), v();
      });
    }
    function y(_) {
      t.code((0, Vt._)`${_}++`), a === void 0 ? t.if((0, Vt._)`${_} >= ${o}`, () => t.assign(f, !0).break()) : (t.if((0, Vt._)`${_} > ${a}`, () => t.assign(f, !1).break()), o === 1 ? t.assign(f, !0) : t.if((0, Vt._)`${_} >= ${o}`, () => t.assign(f, !0)));
    }
  }
};
Uf.default = Oj;
var Rc = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.validateSchemaDeps = e.validatePropertyDeps = e.error = void 0;
  const t = me(), r = Z, n = ve;
  e.error = {
    message: ({ params: { property: c, depsCount: u, deps: l } }) => {
      const f = u === 1 ? "property" : "properties";
      return (0, t.str)`must have ${f} ${l} when property ${c} is present`;
    },
    params: ({ params: { property: c, depsCount: u, deps: l, missingProperty: f } }) => (0, t._)`{property: ${c},
    missingProperty: ${f},
    depsCount: ${u},
    deps: ${l}}`
    // TODO change to reference
  };
  const i = {
    keyword: "dependencies",
    type: "object",
    schemaType: "object",
    error: e.error,
    code(c) {
      const [u, l] = s(c);
      o(c, u), a(c, l);
    }
  };
  function s({ schema: c }) {
    const u = {}, l = {};
    for (const f in c) {
      if (f === "__proto__")
        continue;
      const h = Array.isArray(c[f]) ? u : l;
      h[f] = c[f];
    }
    return [u, l];
  }
  function o(c, u = c.schema) {
    const { gen: l, data: f, it: h } = c;
    if (Object.keys(u).length === 0)
      return;
    const p = l.let("missing");
    for (const y in u) {
      const _ = u[y];
      if (_.length === 0)
        continue;
      const v = (0, n.propertyInData)(l, f, y, h.opts.ownProperties);
      c.setParams({
        property: y,
        depsCount: _.length,
        deps: _.join(", ")
      }), h.allErrors ? l.if(v, () => {
        for (const m of _)
          (0, n.checkReportMissingProp)(c, m);
      }) : (l.if((0, t._)`${v} && (${(0, n.checkMissingProp)(c, _, p)})`), (0, n.reportMissingProp)(c, p), l.else());
    }
  }
  e.validatePropertyDeps = o;
  function a(c, u = c.schema) {
    const { gen: l, data: f, keyword: h, it: p } = c, y = l.name("valid");
    for (const _ in u)
      (0, r.alwaysValidSchema)(p, u[_]) || (l.if(
        (0, n.propertyInData)(l, f, _, p.opts.ownProperties),
        () => {
          const v = c.subschema({ keyword: h, schemaProp: _ }, y);
          c.mergeValidEvaluated(v, y);
        },
        () => l.var(y, !0)
        // TODO var
      ), c.ok(y));
  }
  e.validateSchemaDeps = a, e.default = i;
})(Rc);
var xf = {};
Object.defineProperty(xf, "__esModule", { value: !0 });
const S_ = me(), Rj = Z, Cj = {
  message: "property name must be valid",
  params: ({ params: e }) => (0, S_._)`{propertyName: ${e.propertyName}}`
}, Ij = {
  keyword: "propertyNames",
  type: "object",
  schemaType: ["object", "boolean"],
  error: Cj,
  code(e) {
    const { gen: t, schema: r, data: n, it: i } = e;
    if ((0, Rj.alwaysValidSchema)(i, r))
      return;
    const s = t.name("valid");
    t.forIn("key", n, (o) => {
      e.setParams({ propertyName: o }), e.subschema({
        keyword: "propertyNames",
        data: o,
        dataTypes: ["string"],
        propertyName: o,
        compositeRule: !0
      }, s), t.if((0, S_.not)(s), () => {
        e.error(!0), i.allErrors || t.break();
      });
    }), e.ok(s);
  }
};
xf.default = Ij;
var Cc = {};
Object.defineProperty(Cc, "__esModule", { value: !0 });
const Zo = ve, Jt = me(), kj = or(), ea = Z, Dj = {
  message: "must NOT have additional properties",
  params: ({ params: e }) => (0, Jt._)`{additionalProperty: ${e.additionalProperty}}`
}, Fj = {
  keyword: "additionalProperties",
  type: ["object"],
  schemaType: ["boolean", "object"],
  allowUndefined: !0,
  trackErrors: !0,
  error: Dj,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, errsCount: s, it: o } = e;
    if (!s)
      throw new Error("ajv implementation error");
    const { allErrors: a, opts: c } = o;
    if (o.props = !0, c.removeAdditional !== "all" && (0, ea.alwaysValidSchema)(o, r))
      return;
    const u = (0, Zo.allSchemaProperties)(n.properties), l = (0, Zo.allSchemaProperties)(n.patternProperties);
    f(), e.ok((0, Jt._)`${s} === ${kj.default.errors}`);
    function f() {
      t.forIn("key", i, (v) => {
        !u.length && !l.length ? y(v) : t.if(h(v), () => y(v));
      });
    }
    function h(v) {
      let m;
      if (u.length > 8) {
        const w = (0, ea.schemaRefOrVal)(o, n.properties, "properties");
        m = (0, Zo.isOwnProperty)(t, w, v);
      } else u.length ? m = (0, Jt.or)(...u.map((w) => (0, Jt._)`${v} === ${w}`)) : m = Jt.nil;
      return l.length && (m = (0, Jt.or)(m, ...l.map((w) => (0, Jt._)`${(0, Zo.usePattern)(e, w)}.test(${v})`))), (0, Jt.not)(m);
    }
    function p(v) {
      t.code((0, Jt._)`delete ${i}[${v}]`);
    }
    function y(v) {
      if (c.removeAdditional === "all" || c.removeAdditional && r === !1) {
        p(v);
        return;
      }
      if (r === !1) {
        e.setParams({ additionalProperty: v }), e.error(), a || t.break();
        return;
      }
      if (typeof r == "object" && !(0, ea.alwaysValidSchema)(o, r)) {
        const m = t.name("valid");
        c.removeAdditional === "failing" ? (_(v, m, !1), t.if((0, Jt.not)(m), () => {
          e.reset(), p(v);
        })) : (_(v, m), a || t.if((0, Jt.not)(m), () => t.break()));
      }
    }
    function _(v, m, w) {
      const P = {
        keyword: "additionalProperties",
        dataProp: v,
        dataPropType: ea.Type.Str
      };
      w === !1 && Object.assign(P, {
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }), e.subschema(P, m);
    }
  }
};
Cc.default = Fj;
var qf = {};
Object.defineProperty(qf, "__esModule", { value: !0 });
const jj = Pc(), iy = ve, Il = Z, sy = Cc, Lj = {
  keyword: "properties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    s.opts.removeAdditional === "all" && n.additionalProperties === void 0 && sy.default.code(new jj.KeywordCxt(s, sy.default, "additionalProperties"));
    const o = (0, iy.allSchemaProperties)(r);
    for (const f of o)
      s.definedProperties.add(f);
    s.opts.unevaluated && o.length && s.props !== !0 && (s.props = Il.mergeEvaluated.props(t, (0, Il.toHash)(o), s.props));
    const a = o.filter((f) => !(0, Il.alwaysValidSchema)(s, r[f]));
    if (a.length === 0)
      return;
    const c = t.name("valid");
    for (const f of a)
      u(f) ? l(f) : (t.if((0, iy.propertyInData)(t, i, f, s.opts.ownProperties)), l(f), s.allErrors || t.else().var(c, !0), t.endIf()), e.it.definedProperties.add(f), e.ok(c);
    function u(f) {
      return s.opts.useDefaults && !s.compositeRule && r[f].default !== void 0;
    }
    function l(f) {
      e.subschema({
        keyword: "properties",
        schemaProp: f,
        dataProp: f
      }, c);
    }
  }
};
qf.default = Lj;
var Bf = {};
Object.defineProperty(Bf, "__esModule", { value: !0 });
const oy = ve, ta = me(), ay = Z, cy = Z, Mj = {
  keyword: "patternProperties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, data: n, parentSchema: i, it: s } = e, { opts: o } = s, a = (0, oy.allSchemaProperties)(r), c = a.filter((_) => (0, ay.alwaysValidSchema)(s, r[_]));
    if (a.length === 0 || c.length === a.length && (!s.opts.unevaluated || s.props === !0))
      return;
    const u = o.strictSchema && !o.allowMatchingProperties && i.properties, l = t.name("valid");
    s.props !== !0 && !(s.props instanceof ta.Name) && (s.props = (0, cy.evaluatedPropsToName)(t, s.props));
    const { props: f } = s;
    h();
    function h() {
      for (const _ of a)
        u && p(_), s.allErrors ? y(_) : (t.var(l, !0), y(_), t.if(l));
    }
    function p(_) {
      for (const v in u)
        new RegExp(_).test(v) && (0, ay.checkStrictMode)(s, `property ${v} matches pattern ${_} (use allowMatchingProperties)`);
    }
    function y(_) {
      t.forIn("key", n, (v) => {
        t.if((0, ta._)`${(0, oy.usePattern)(e, _)}.test(${v})`, () => {
          const m = c.includes(_);
          m || e.subschema({
            keyword: "patternProperties",
            schemaProp: _,
            dataProp: v,
            dataPropType: cy.Type.Str
          }, l), s.opts.unevaluated && f !== !0 ? t.assign((0, ta._)`${f}[${v}]`, !0) : !m && !s.allErrors && t.if((0, ta.not)(l), () => t.break());
        });
      });
    }
  }
};
Bf.default = Mj;
var Vf = {};
Object.defineProperty(Vf, "__esModule", { value: !0 });
const Uj = Z, xj = {
  keyword: "not",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if ((0, Uj.alwaysValidSchema)(n, r)) {
      e.fail();
      return;
    }
    const i = t.name("valid");
    e.subschema({
      keyword: "not",
      compositeRule: !0,
      createErrors: !1,
      allErrors: !1
    }, i), e.failResult(i, () => e.reset(), () => e.error());
  },
  error: { message: "must NOT be valid" }
};
Vf.default = xj;
var Hf = {};
Object.defineProperty(Hf, "__esModule", { value: !0 });
const qj = ve, Bj = {
  keyword: "anyOf",
  schemaType: "array",
  trackErrors: !0,
  code: qj.validateUnion,
  error: { message: "must match a schema in anyOf" }
};
Hf.default = Bj;
var Gf = {};
Object.defineProperty(Gf, "__esModule", { value: !0 });
const _a = me(), Vj = Z, Hj = {
  message: "must match exactly one schema in oneOf",
  params: ({ params: e }) => (0, _a._)`{passingSchemas: ${e.passing}}`
}, Gj = {
  keyword: "oneOf",
  schemaType: "array",
  trackErrors: !0,
  error: Hj,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, it: i } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    if (i.opts.discriminator && n.discriminator)
      return;
    const s = r, o = t.let("valid", !1), a = t.let("passing", null), c = t.name("_valid");
    e.setParams({ passing: a }), t.block(u), e.result(o, () => e.reset(), () => e.error(!0));
    function u() {
      s.forEach((l, f) => {
        let h;
        (0, Vj.alwaysValidSchema)(i, l) ? t.var(c, !0) : h = e.subschema({
          keyword: "oneOf",
          schemaProp: f,
          compositeRule: !0
        }, c), f > 0 && t.if((0, _a._)`${c} && ${o}`).assign(o, !1).assign(a, (0, _a._)`[${a}, ${f}]`).else(), t.if(c, () => {
          t.assign(o, !0), t.assign(a, f), h && e.mergeEvaluated(h, _a.Name);
        });
      });
    }
  }
};
Gf.default = Gj;
var zf = {};
Object.defineProperty(zf, "__esModule", { value: !0 });
const zj = Z, Kj = {
  keyword: "allOf",
  schemaType: "array",
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    const i = t.name("valid");
    r.forEach((s, o) => {
      if ((0, zj.alwaysValidSchema)(n, s))
        return;
      const a = e.subschema({ keyword: "allOf", schemaProp: o }, i);
      e.ok(i), e.mergeEvaluated(a);
    });
  }
};
zf.default = Kj;
var Kf = {};
Object.defineProperty(Kf, "__esModule", { value: !0 });
const Va = me(), b_ = Z, Wj = {
  message: ({ params: e }) => (0, Va.str)`must match "${e.ifClause}" schema`,
  params: ({ params: e }) => (0, Va._)`{failingKeyword: ${e.ifClause}}`
}, Yj = {
  keyword: "if",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  error: Wj,
  code(e) {
    const { gen: t, parentSchema: r, it: n } = e;
    r.then === void 0 && r.else === void 0 && (0, b_.checkStrictMode)(n, '"if" without "then" and "else" is ignored');
    const i = ly(n, "then"), s = ly(n, "else");
    if (!i && !s)
      return;
    const o = t.let("valid", !0), a = t.name("_valid");
    if (c(), e.reset(), i && s) {
      const l = t.let("ifClause");
      e.setParams({ ifClause: l }), t.if(a, u("then", l), u("else", l));
    } else i ? t.if(a, u("then")) : t.if((0, Va.not)(a), u("else"));
    e.pass(o, () => e.error(!0));
    function c() {
      const l = e.subschema({
        keyword: "if",
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }, a);
      e.mergeEvaluated(l);
    }
    function u(l, f) {
      return () => {
        const h = e.subschema({ keyword: l }, a);
        t.assign(o, a), e.mergeValidEvaluated(h, o), f ? t.assign(f, (0, Va._)`${l}`) : e.setParams({ ifClause: l });
      };
    }
  }
};
function ly(e, t) {
  const r = e.schema[t];
  return r !== void 0 && !(0, b_.alwaysValidSchema)(e, r);
}
Kf.default = Yj;
var Wf = {};
Object.defineProperty(Wf, "__esModule", { value: !0 });
const Jj = Z, Xj = {
  keyword: ["then", "else"],
  schemaType: ["object", "boolean"],
  code({ keyword: e, parentSchema: t, it: r }) {
    t.if === void 0 && (0, Jj.checkStrictMode)(r, `"${e}" without "if" is ignored`);
  }
};
Wf.default = Xj;
Object.defineProperty(jf, "__esModule", { value: !0 });
const Qj = Hi, Zj = Lf, eL = Gi, tL = Mf, rL = Uf, nL = Rc, iL = xf, sL = Cc, oL = qf, aL = Bf, cL = Vf, lL = Hf, uL = Gf, fL = zf, dL = Kf, hL = Wf;
function pL(e = !1) {
  const t = [
    // any
    cL.default,
    lL.default,
    uL.default,
    fL.default,
    dL.default,
    hL.default,
    // object
    iL.default,
    sL.default,
    nL.default,
    oL.default,
    aL.default
  ];
  return e ? t.push(Zj.default, tL.default) : t.push(Qj.default, eL.default), t.push(rL.default), t;
}
jf.default = pL;
var Yf = {}, zi = {};
Object.defineProperty(zi, "__esModule", { value: !0 });
zi.dynamicAnchor = void 0;
const kl = me(), mL = or(), uy = _t, yL = Dr, gL = {
  keyword: "$dynamicAnchor",
  schemaType: "string",
  code: (e) => P_(e, e.schema)
};
function P_(e, t) {
  const { gen: r, it: n } = e;
  n.schemaEnv.root.dynamicAnchors[t] = !0;
  const i = (0, kl._)`${mL.default.dynamicAnchors}${(0, kl.getProperty)(t)}`, s = n.errSchemaPath === "#" ? n.validateName : vL(e);
  r.if((0, kl._)`!${i}`, () => r.assign(i, s));
}
zi.dynamicAnchor = P_;
function vL(e) {
  const { schemaEnv: t, schema: r, self: n } = e.it, { root: i, baseId: s, localRefs: o, meta: a } = t.root, { schemaId: c } = n.opts, u = new uy.SchemaEnv({ schema: r, schemaId: c, root: i, baseId: s, localRefs: o, meta: a });
  return uy.compileSchema.call(n, u), (0, yL.getValidate)(e, u);
}
zi.default = gL;
var Ki = {};
Object.defineProperty(Ki, "__esModule", { value: !0 });
Ki.dynamicRef = void 0;
const fy = me(), _L = or(), dy = Dr, $L = {
  keyword: "$dynamicRef",
  schemaType: "string",
  code: (e) => T_(e, e.schema)
};
function T_(e, t) {
  const { gen: r, keyword: n, it: i } = e;
  if (t[0] !== "#")
    throw new Error(`"${n}" only supports hash fragment reference`);
  const s = t.slice(1);
  if (i.allErrors)
    o();
  else {
    const c = r.let("valid", !1);
    o(c), e.ok(c);
  }
  function o(c) {
    if (i.schemaEnv.root.dynamicAnchors[s]) {
      const u = r.let("_v", (0, fy._)`${_L.default.dynamicAnchors}${(0, fy.getProperty)(s)}`);
      r.if(u, a(u, c), a(i.validateName, c));
    } else
      a(i.validateName, c)();
  }
  function a(c, u) {
    return u ? () => r.block(() => {
      (0, dy.callRef)(e, c), r.let(u, !0);
    }) : () => (0, dy.callRef)(e, c);
  }
}
Ki.dynamicRef = T_;
Ki.default = $L;
var Jf = {};
Object.defineProperty(Jf, "__esModule", { value: !0 });
const wL = zi, EL = Z, SL = {
  keyword: "$recursiveAnchor",
  schemaType: "boolean",
  code(e) {
    e.schema ? (0, wL.dynamicAnchor)(e, "") : (0, EL.checkStrictMode)(e.it, "$recursiveAnchor: false is ignored");
  }
};
Jf.default = SL;
var Xf = {};
Object.defineProperty(Xf, "__esModule", { value: !0 });
const bL = Ki, PL = {
  keyword: "$recursiveRef",
  schemaType: "string",
  code: (e) => (0, bL.dynamicRef)(e, e.schema)
};
Xf.default = PL;
Object.defineProperty(Yf, "__esModule", { value: !0 });
const TL = zi, AL = Ki, NL = Jf, OL = Xf, RL = [TL.default, AL.default, NL.default, OL.default];
Yf.default = RL;
var Qf = {}, Zf = {};
Object.defineProperty(Zf, "__esModule", { value: !0 });
const hy = Rc, CL = {
  keyword: "dependentRequired",
  type: "object",
  schemaType: "object",
  error: hy.error,
  code: (e) => (0, hy.validatePropertyDeps)(e)
};
Zf.default = CL;
var ed = {};
Object.defineProperty(ed, "__esModule", { value: !0 });
const IL = Rc, kL = {
  keyword: "dependentSchemas",
  type: "object",
  schemaType: "object",
  code: (e) => (0, IL.validateSchemaDeps)(e)
};
ed.default = kL;
var td = {};
Object.defineProperty(td, "__esModule", { value: !0 });
const DL = Z, FL = {
  keyword: ["maxContains", "minContains"],
  type: "array",
  schemaType: "number",
  code({ keyword: e, parentSchema: t, it: r }) {
    t.contains === void 0 && (0, DL.checkStrictMode)(r, `"${e}" without "contains" is ignored`);
  }
};
td.default = FL;
Object.defineProperty(Qf, "__esModule", { value: !0 });
const jL = Zf, LL = ed, ML = td, UL = [jL.default, LL.default, ML.default];
Qf.default = UL;
var rd = {}, nd = {};
Object.defineProperty(nd, "__esModule", { value: !0 });
const Wr = me(), py = Z, xL = or(), qL = {
  message: "must NOT have unevaluated properties",
  params: ({ params: e }) => (0, Wr._)`{unevaluatedProperty: ${e.unevaluatedProperty}}`
}, BL = {
  keyword: "unevaluatedProperties",
  type: "object",
  schemaType: ["boolean", "object"],
  trackErrors: !0,
  error: qL,
  code(e) {
    const { gen: t, schema: r, data: n, errsCount: i, it: s } = e;
    if (!i)
      throw new Error("ajv implementation error");
    const { allErrors: o, props: a } = s;
    a instanceof Wr.Name ? t.if((0, Wr._)`${a} !== true`, () => t.forIn("key", n, (f) => t.if(u(a, f), () => c(f)))) : a !== !0 && t.forIn("key", n, (f) => a === void 0 ? c(f) : t.if(l(a, f), () => c(f))), s.props = !0, e.ok((0, Wr._)`${i} === ${xL.default.errors}`);
    function c(f) {
      if (r === !1) {
        e.setParams({ unevaluatedProperty: f }), e.error(), o || t.break();
        return;
      }
      if (!(0, py.alwaysValidSchema)(s, r)) {
        const h = t.name("valid");
        e.subschema({
          keyword: "unevaluatedProperties",
          dataProp: f,
          dataPropType: py.Type.Str
        }, h), o || t.if((0, Wr.not)(h), () => t.break());
      }
    }
    function u(f, h) {
      return (0, Wr._)`!${f} || !${f}[${h}]`;
    }
    function l(f, h) {
      const p = [];
      for (const y in f)
        f[y] === !0 && p.push((0, Wr._)`${h} !== ${y}`);
      return (0, Wr.and)(...p);
    }
  }
};
nd.default = BL;
var id = {};
Object.defineProperty(id, "__esModule", { value: !0 });
const Mn = me(), my = Z, VL = {
  message: ({ params: { len: e } }) => (0, Mn.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, Mn._)`{limit: ${e}}`
}, HL = {
  keyword: "unevaluatedItems",
  type: "array",
  schemaType: ["boolean", "object"],
  error: VL,
  code(e) {
    const { gen: t, schema: r, data: n, it: i } = e, s = i.items || 0;
    if (s === !0)
      return;
    const o = t.const("len", (0, Mn._)`${n}.length`);
    if (r === !1)
      e.setParams({ len: s }), e.fail((0, Mn._)`${o} > ${s}`);
    else if (typeof r == "object" && !(0, my.alwaysValidSchema)(i, r)) {
      const c = t.var("valid", (0, Mn._)`${o} <= ${s}`);
      t.if((0, Mn.not)(c), () => a(c, s)), e.ok(c);
    }
    i.items = !0;
    function a(c, u) {
      t.forRange("i", u, o, (l) => {
        e.subschema({ keyword: "unevaluatedItems", dataProp: l, dataPropType: my.Type.Num }, c), i.allErrors || t.if((0, Mn.not)(c), () => t.break());
      });
    }
  }
};
id.default = HL;
Object.defineProperty(rd, "__esModule", { value: !0 });
const GL = nd, zL = id, KL = [GL.default, zL.default];
rd.default = KL;
var sd = {}, od = {};
Object.defineProperty(od, "__esModule", { value: !0 });
const qe = me(), WL = {
  message: ({ schemaCode: e }) => (0, qe.str)`must match format "${e}"`,
  params: ({ schemaCode: e }) => (0, qe._)`{format: ${e}}`
}, YL = {
  keyword: "format",
  type: ["number", "string"],
  schemaType: "string",
  $data: !0,
  error: WL,
  code(e, t) {
    const { gen: r, data: n, $data: i, schema: s, schemaCode: o, it: a } = e, { opts: c, errSchemaPath: u, schemaEnv: l, self: f } = a;
    if (!c.validateFormats)
      return;
    i ? h() : p();
    function h() {
      const y = r.scopeValue("formats", {
        ref: f.formats,
        code: c.code.formats
      }), _ = r.const("fDef", (0, qe._)`${y}[${o}]`), v = r.let("fType"), m = r.let("format");
      r.if((0, qe._)`typeof ${_} == "object" && !(${_} instanceof RegExp)`, () => r.assign(v, (0, qe._)`${_}.type || "string"`).assign(m, (0, qe._)`${_}.validate`), () => r.assign(v, (0, qe._)`"string"`).assign(m, _)), e.fail$data((0, qe.or)(w(), P()));
      function w() {
        return c.strictSchema === !1 ? qe.nil : (0, qe._)`${o} && !${m}`;
      }
      function P() {
        const C = l.$async ? (0, qe._)`(${_}.async ? await ${m}(${n}) : ${m}(${n}))` : (0, qe._)`${m}(${n})`, L = (0, qe._)`(typeof ${m} == "function" ? ${C} : ${m}.test(${n}))`;
        return (0, qe._)`${m} && ${m} !== true && ${v} === ${t} && !${L}`;
      }
    }
    function p() {
      const y = f.formats[s];
      if (!y) {
        w();
        return;
      }
      if (y === !0)
        return;
      const [_, v, m] = P(y);
      _ === t && e.pass(C());
      function w() {
        if (c.strictSchema === !1) {
          f.logger.warn(L());
          return;
        }
        throw new Error(L());
        function L() {
          return `unknown format "${s}" ignored in schema at path "${u}"`;
        }
      }
      function P(L) {
        const W = L instanceof RegExp ? (0, qe.regexpCode)(L) : c.code.formats ? (0, qe._)`${c.code.formats}${(0, qe.getProperty)(s)}` : void 0, Y = r.scopeValue("formats", { key: s, ref: L, code: W });
        return typeof L == "object" && !(L instanceof RegExp) ? [L.type || "string", L.validate, (0, qe._)`${Y}.validate`] : ["string", L, Y];
      }
      function C() {
        if (typeof y == "object" && !(y instanceof RegExp) && y.async) {
          if (!l.$async)
            throw new Error("async format in sync schema");
          return (0, qe._)`await ${m}(${n})`;
        }
        return typeof v == "function" ? (0, qe._)`${m}(${n})` : (0, qe._)`${m}.test(${n})`;
      }
    }
  }
};
od.default = YL;
Object.defineProperty(sd, "__esModule", { value: !0 });
const JL = od, XL = [JL.default];
sd.default = XL;
var Fi = {};
Object.defineProperty(Fi, "__esModule", { value: !0 });
Fi.contentVocabulary = Fi.metadataVocabulary = void 0;
Fi.metadataVocabulary = [
  "title",
  "description",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
  "examples"
];
Fi.contentVocabulary = [
  "contentMediaType",
  "contentEncoding",
  "contentSchema"
];
Object.defineProperty(wf, "__esModule", { value: !0 });
const QL = Ef, ZL = bf, e2 = jf, t2 = Yf, r2 = Qf, n2 = rd, i2 = sd, yy = Fi, s2 = [
  t2.default,
  QL.default,
  ZL.default,
  (0, e2.default)(!0),
  i2.default,
  yy.metadataVocabulary,
  yy.contentVocabulary,
  r2.default,
  n2.default
];
wf.default = s2;
var ad = {}, Ic = {};
Object.defineProperty(Ic, "__esModule", { value: !0 });
Ic.DiscrError = void 0;
var gy;
(function(e) {
  e.Tag = "tag", e.Mapping = "mapping";
})(gy || (Ic.DiscrError = gy = {}));
Object.defineProperty(ad, "__esModule", { value: !0 });
const hi = me(), fu = Ic, vy = _t, o2 = Tc(), a2 = Z, c2 = {
  message: ({ params: { discrError: e, tagName: t } }) => e === fu.DiscrError.Tag ? `tag "${t}" must be string` : `value of tag "${t}" must be in oneOf`,
  params: ({ params: { discrError: e, tag: t, tagName: r } }) => (0, hi._)`{error: ${e}, tag: ${r}, tagValue: ${t}}`
}, l2 = {
  keyword: "discriminator",
  type: "object",
  schemaType: "object",
  error: c2,
  code(e) {
    const { gen: t, data: r, schema: n, parentSchema: i, it: s } = e, { oneOf: o } = i;
    if (!s.opts.discriminator)
      throw new Error("discriminator: requires discriminator option");
    const a = n.propertyName;
    if (typeof a != "string")
      throw new Error("discriminator: requires propertyName");
    if (n.mapping)
      throw new Error("discriminator: mapping is not supported");
    if (!o)
      throw new Error("discriminator: requires oneOf keyword");
    const c = t.let("valid", !1), u = t.const("tag", (0, hi._)`${r}${(0, hi.getProperty)(a)}`);
    t.if((0, hi._)`typeof ${u} == "string"`, () => l(), () => e.error(!1, { discrError: fu.DiscrError.Tag, tag: u, tagName: a })), e.ok(c);
    function l() {
      const p = h();
      t.if(!1);
      for (const y in p)
        t.elseIf((0, hi._)`${u} === ${y}`), t.assign(c, f(p[y]));
      t.else(), e.error(!1, { discrError: fu.DiscrError.Mapping, tag: u, tagName: a }), t.endIf();
    }
    function f(p) {
      const y = t.name("valid"), _ = e.subschema({ keyword: "oneOf", schemaProp: p }, y);
      return e.mergeEvaluated(_, hi.Name), y;
    }
    function h() {
      var p;
      const y = {}, _ = m(i);
      let v = !0;
      for (let C = 0; C < o.length; C++) {
        let L = o[C];
        if (L != null && L.$ref && !(0, a2.schemaHasRulesButRef)(L, s.self.RULES)) {
          const Y = L.$ref;
          if (L = vy.resolveRef.call(s.self, s.schemaEnv.root, s.baseId, Y), L instanceof vy.SchemaEnv && (L = L.schema), L === void 0)
            throw new o2.default(s.opts.uriResolver, s.baseId, Y);
        }
        const W = (p = L == null ? void 0 : L.properties) === null || p === void 0 ? void 0 : p[a];
        if (typeof W != "object")
          throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${a}"`);
        v = v && (_ || m(L)), w(W, C);
      }
      if (!v)
        throw new Error(`discriminator: "${a}" must be required`);
      return y;
      function m({ required: C }) {
        return Array.isArray(C) && C.includes(a);
      }
      function w(C, L) {
        if (C.const)
          P(C.const, L);
        else if (C.enum)
          for (const W of C.enum)
            P(W, L);
        else
          throw new Error(`discriminator: "properties/${a}" must have "const" or "enum"`);
      }
      function P(C, L) {
        if (typeof C != "string" || C in y)
          throw new Error(`discriminator: "${a}" values must be unique strings`);
        y[C] = L;
      }
    }
  }
};
ad.default = l2;
var cd = {};
const u2 = "https://json-schema.org/draft/2020-12/schema", f2 = "https://json-schema.org/draft/2020-12/schema", d2 = {
  "https://json-schema.org/draft/2020-12/vocab/core": !0,
  "https://json-schema.org/draft/2020-12/vocab/applicator": !0,
  "https://json-schema.org/draft/2020-12/vocab/unevaluated": !0,
  "https://json-schema.org/draft/2020-12/vocab/validation": !0,
  "https://json-schema.org/draft/2020-12/vocab/meta-data": !0,
  "https://json-schema.org/draft/2020-12/vocab/format-annotation": !0,
  "https://json-schema.org/draft/2020-12/vocab/content": !0
}, h2 = "meta", p2 = "Core and Validation specifications meta-schema", m2 = [
  {
    $ref: "meta/core"
  },
  {
    $ref: "meta/applicator"
  },
  {
    $ref: "meta/unevaluated"
  },
  {
    $ref: "meta/validation"
  },
  {
    $ref: "meta/meta-data"
  },
  {
    $ref: "meta/format-annotation"
  },
  {
    $ref: "meta/content"
  }
], y2 = [
  "object",
  "boolean"
], g2 = "This meta-schema also defines keywords that have appeared in previous drafts in order to prevent incompatible extensions as they remain in common use.", v2 = {
  definitions: {
    $comment: '"definitions" has been replaced by "$defs".',
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    deprecated: !0,
    default: {}
  },
  dependencies: {
    $comment: '"dependencies" has been split and replaced by "dependentSchemas" and "dependentRequired" in order to serve their differing semantics.',
    type: "object",
    additionalProperties: {
      anyOf: [
        {
          $dynamicRef: "#meta"
        },
        {
          $ref: "meta/validation#/$defs/stringArray"
        }
      ]
    },
    deprecated: !0,
    default: {}
  },
  $recursiveAnchor: {
    $comment: '"$recursiveAnchor" has been replaced by "$dynamicAnchor".',
    $ref: "meta/core#/$defs/anchorString",
    deprecated: !0
  },
  $recursiveRef: {
    $comment: '"$recursiveRef" has been replaced by "$dynamicRef".',
    $ref: "meta/core#/$defs/uriReferenceString",
    deprecated: !0
  }
}, _2 = {
  $schema: u2,
  $id: f2,
  $vocabulary: d2,
  $dynamicAnchor: h2,
  title: p2,
  allOf: m2,
  type: y2,
  $comment: g2,
  properties: v2
}, $2 = "https://json-schema.org/draft/2020-12/schema", w2 = "https://json-schema.org/draft/2020-12/meta/applicator", E2 = {
  "https://json-schema.org/draft/2020-12/vocab/applicator": !0
}, S2 = "meta", b2 = "Applicator vocabulary meta-schema", P2 = [
  "object",
  "boolean"
], T2 = {
  prefixItems: {
    $ref: "#/$defs/schemaArray"
  },
  items: {
    $dynamicRef: "#meta"
  },
  contains: {
    $dynamicRef: "#meta"
  },
  additionalProperties: {
    $dynamicRef: "#meta"
  },
  properties: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    default: {}
  },
  patternProperties: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    propertyNames: {
      format: "regex"
    },
    default: {}
  },
  dependentSchemas: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    default: {}
  },
  propertyNames: {
    $dynamicRef: "#meta"
  },
  if: {
    $dynamicRef: "#meta"
  },
  then: {
    $dynamicRef: "#meta"
  },
  else: {
    $dynamicRef: "#meta"
  },
  allOf: {
    $ref: "#/$defs/schemaArray"
  },
  anyOf: {
    $ref: "#/$defs/schemaArray"
  },
  oneOf: {
    $ref: "#/$defs/schemaArray"
  },
  not: {
    $dynamicRef: "#meta"
  }
}, A2 = {
  schemaArray: {
    type: "array",
    minItems: 1,
    items: {
      $dynamicRef: "#meta"
    }
  }
}, N2 = {
  $schema: $2,
  $id: w2,
  $vocabulary: E2,
  $dynamicAnchor: S2,
  title: b2,
  type: P2,
  properties: T2,
  $defs: A2
}, O2 = "https://json-schema.org/draft/2020-12/schema", R2 = "https://json-schema.org/draft/2020-12/meta/unevaluated", C2 = {
  "https://json-schema.org/draft/2020-12/vocab/unevaluated": !0
}, I2 = "meta", k2 = "Unevaluated applicator vocabulary meta-schema", D2 = [
  "object",
  "boolean"
], F2 = {
  unevaluatedItems: {
    $dynamicRef: "#meta"
  },
  unevaluatedProperties: {
    $dynamicRef: "#meta"
  }
}, j2 = {
  $schema: O2,
  $id: R2,
  $vocabulary: C2,
  $dynamicAnchor: I2,
  title: k2,
  type: D2,
  properties: F2
}, L2 = "https://json-schema.org/draft/2020-12/schema", M2 = "https://json-schema.org/draft/2020-12/meta/content", U2 = {
  "https://json-schema.org/draft/2020-12/vocab/content": !0
}, x2 = "meta", q2 = "Content vocabulary meta-schema", B2 = [
  "object",
  "boolean"
], V2 = {
  contentEncoding: {
    type: "string"
  },
  contentMediaType: {
    type: "string"
  },
  contentSchema: {
    $dynamicRef: "#meta"
  }
}, H2 = {
  $schema: L2,
  $id: M2,
  $vocabulary: U2,
  $dynamicAnchor: x2,
  title: q2,
  type: B2,
  properties: V2
}, G2 = "https://json-schema.org/draft/2020-12/schema", z2 = "https://json-schema.org/draft/2020-12/meta/core", K2 = {
  "https://json-schema.org/draft/2020-12/vocab/core": !0
}, W2 = "meta", Y2 = "Core vocabulary meta-schema", J2 = [
  "object",
  "boolean"
], X2 = {
  $id: {
    $ref: "#/$defs/uriReferenceString",
    $comment: "Non-empty fragments not allowed.",
    pattern: "^[^#]*#?$"
  },
  $schema: {
    $ref: "#/$defs/uriString"
  },
  $ref: {
    $ref: "#/$defs/uriReferenceString"
  },
  $anchor: {
    $ref: "#/$defs/anchorString"
  },
  $dynamicRef: {
    $ref: "#/$defs/uriReferenceString"
  },
  $dynamicAnchor: {
    $ref: "#/$defs/anchorString"
  },
  $vocabulary: {
    type: "object",
    propertyNames: {
      $ref: "#/$defs/uriString"
    },
    additionalProperties: {
      type: "boolean"
    }
  },
  $comment: {
    type: "string"
  },
  $defs: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    }
  }
}, Q2 = {
  anchorString: {
    type: "string",
    pattern: "^[A-Za-z_][-A-Za-z0-9._]*$"
  },
  uriString: {
    type: "string",
    format: "uri"
  },
  uriReferenceString: {
    type: "string",
    format: "uri-reference"
  }
}, Z2 = {
  $schema: G2,
  $id: z2,
  $vocabulary: K2,
  $dynamicAnchor: W2,
  title: Y2,
  type: J2,
  properties: X2,
  $defs: Q2
}, eM = "https://json-schema.org/draft/2020-12/schema", tM = "https://json-schema.org/draft/2020-12/meta/format-annotation", rM = {
  "https://json-schema.org/draft/2020-12/vocab/format-annotation": !0
}, nM = "meta", iM = "Format vocabulary meta-schema for annotation results", sM = [
  "object",
  "boolean"
], oM = {
  format: {
    type: "string"
  }
}, aM = {
  $schema: eM,
  $id: tM,
  $vocabulary: rM,
  $dynamicAnchor: nM,
  title: iM,
  type: sM,
  properties: oM
}, cM = "https://json-schema.org/draft/2020-12/schema", lM = "https://json-schema.org/draft/2020-12/meta/meta-data", uM = {
  "https://json-schema.org/draft/2020-12/vocab/meta-data": !0
}, fM = "meta", dM = "Meta-data vocabulary meta-schema", hM = [
  "object",
  "boolean"
], pM = {
  title: {
    type: "string"
  },
  description: {
    type: "string"
  },
  default: !0,
  deprecated: {
    type: "boolean",
    default: !1
  },
  readOnly: {
    type: "boolean",
    default: !1
  },
  writeOnly: {
    type: "boolean",
    default: !1
  },
  examples: {
    type: "array",
    items: !0
  }
}, mM = {
  $schema: cM,
  $id: lM,
  $vocabulary: uM,
  $dynamicAnchor: fM,
  title: dM,
  type: hM,
  properties: pM
}, yM = "https://json-schema.org/draft/2020-12/schema", gM = "https://json-schema.org/draft/2020-12/meta/validation", vM = {
  "https://json-schema.org/draft/2020-12/vocab/validation": !0
}, _M = "meta", $M = "Validation vocabulary meta-schema", wM = [
  "object",
  "boolean"
], EM = {
  type: {
    anyOf: [
      {
        $ref: "#/$defs/simpleTypes"
      },
      {
        type: "array",
        items: {
          $ref: "#/$defs/simpleTypes"
        },
        minItems: 1,
        uniqueItems: !0
      }
    ]
  },
  const: !0,
  enum: {
    type: "array",
    items: !0
  },
  multipleOf: {
    type: "number",
    exclusiveMinimum: 0
  },
  maximum: {
    type: "number"
  },
  exclusiveMaximum: {
    type: "number"
  },
  minimum: {
    type: "number"
  },
  exclusiveMinimum: {
    type: "number"
  },
  maxLength: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minLength: {
    $ref: "#/$defs/nonNegativeIntegerDefault0"
  },
  pattern: {
    type: "string",
    format: "regex"
  },
  maxItems: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minItems: {
    $ref: "#/$defs/nonNegativeIntegerDefault0"
  },
  uniqueItems: {
    type: "boolean",
    default: !1
  },
  maxContains: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minContains: {
    $ref: "#/$defs/nonNegativeInteger",
    default: 1
  },
  maxProperties: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minProperties: {
    $ref: "#/$defs/nonNegativeIntegerDefault0"
  },
  required: {
    $ref: "#/$defs/stringArray"
  },
  dependentRequired: {
    type: "object",
    additionalProperties: {
      $ref: "#/$defs/stringArray"
    }
  }
}, SM = {
  nonNegativeInteger: {
    type: "integer",
    minimum: 0
  },
  nonNegativeIntegerDefault0: {
    $ref: "#/$defs/nonNegativeInteger",
    default: 0
  },
  simpleTypes: {
    enum: [
      "array",
      "boolean",
      "integer",
      "null",
      "number",
      "object",
      "string"
    ]
  },
  stringArray: {
    type: "array",
    items: {
      type: "string"
    },
    uniqueItems: !0,
    default: []
  }
}, bM = {
  $schema: yM,
  $id: gM,
  $vocabulary: vM,
  $dynamicAnchor: _M,
  title: $M,
  type: wM,
  properties: EM,
  $defs: SM
};
Object.defineProperty(cd, "__esModule", { value: !0 });
const PM = _2, TM = N2, AM = j2, NM = H2, OM = Z2, RM = aM, CM = mM, IM = bM, kM = ["/properties"];
function DM(e) {
  return [
    PM,
    TM,
    AM,
    NM,
    OM,
    t(this, RM),
    CM,
    t(this, IM)
  ].forEach((r) => this.addMetaSchema(r, void 0, !1)), this;
  function t(r, n) {
    return e ? r.$dataMetaSchema(n, kM) : n;
  }
}
cd.default = DM;
(function(e, t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.MissingRefError = t.ValidationError = t.CodeGen = t.Name = t.nil = t.stringify = t.str = t._ = t.KeywordCxt = t.Ajv2020 = void 0;
  const r = Vv, n = wf, i = ad, s = cd, o = "https://json-schema.org/draft/2020-12/schema";
  class a extends r.default {
    constructor(p = {}) {
      super({
        ...p,
        dynamicRef: !0,
        next: !0,
        unevaluated: !0
      });
    }
    _addVocabularies() {
      super._addVocabularies(), n.default.forEach((p) => this.addVocabulary(p)), this.opts.discriminator && this.addKeyword(i.default);
    }
    _addDefaultMetaSchema() {
      super._addDefaultMetaSchema();
      const { $data: p, meta: y } = this.opts;
      y && (s.default.call(this, p), this.refs["http://json-schema.org/schema"] = o);
    }
    defaultMeta() {
      return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(o) ? o : void 0);
    }
  }
  t.Ajv2020 = a, e.exports = t = a, e.exports.Ajv2020 = a, Object.defineProperty(t, "__esModule", { value: !0 }), t.default = a;
  var c = Pc();
  Object.defineProperty(t, "KeywordCxt", { enumerable: !0, get: function() {
    return c.KeywordCxt;
  } });
  var u = me();
  Object.defineProperty(t, "_", { enumerable: !0, get: function() {
    return u._;
  } }), Object.defineProperty(t, "str", { enumerable: !0, get: function() {
    return u.str;
  } }), Object.defineProperty(t, "stringify", { enumerable: !0, get: function() {
    return u.stringify;
  } }), Object.defineProperty(t, "nil", { enumerable: !0, get: function() {
    return u.nil;
  } }), Object.defineProperty(t, "Name", { enumerable: !0, get: function() {
    return u.Name;
  } }), Object.defineProperty(t, "CodeGen", { enumerable: !0, get: function() {
    return u.CodeGen;
  } });
  var l = yf();
  Object.defineProperty(t, "ValidationError", { enumerable: !0, get: function() {
    return l.default;
  } });
  var f = Tc();
  Object.defineProperty(t, "MissingRefError", { enumerable: !0, get: function() {
    return f.default;
  } });
})(su, su.exports);
var FM = su.exports, du = { exports: {} }, A_ = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.formatNames = e.fastFormats = e.fullFormats = void 0;
  function t(B, G) {
    return { validate: B, compare: G };
  }
  e.fullFormats = {
    // date: http://tools.ietf.org/html/rfc3339#section-5.6
    date: t(s, o),
    // date-time: http://tools.ietf.org/html/rfc3339#section-5.6
    time: t(c(!0), u),
    "date-time": t(h(!0), p),
    "iso-time": t(c(), l),
    "iso-date-time": t(h(), y),
    // duration: https://tools.ietf.org/html/rfc3339#appendix-A
    duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
    uri: m,
    "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
    // uri-template: https://tools.ietf.org/html/rfc6570
    "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
    // For the source: https://gist.github.com/dperini/729294
    // For test cases: https://mathiasbynens.be/demo/url-regex
    url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
    email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
    hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
    // optimized https://www.safaribooksonline.com/library/view/regular-expressions-cookbook/9780596802837/ch07s16.html
    ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
    ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
    regex: ne,
    // uuid: http://tools.ietf.org/html/rfc4122
    uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
    // JSON-pointer: https://tools.ietf.org/html/rfc6901
    // uri fragment: https://tools.ietf.org/html/rfc3986#appendix-A
    "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
    "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
    // relative JSON-pointer: http://tools.ietf.org/html/draft-luff-relative-json-pointer-00
    "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
    // the following formats are used by the openapi specification: https://spec.openapis.org/oas/v3.0.0#data-types
    // byte: https://github.com/miguelmota/is-base64
    byte: P,
    // signed 32 bit integer
    int32: { type: "number", validate: W },
    // signed 64 bit integer
    int64: { type: "number", validate: Y },
    // C-type float
    float: { type: "number", validate: ue },
    // C-type double
    double: { type: "number", validate: ue },
    // hint to the UI to hide input strings
    password: !0,
    // unchecked string payload
    binary: !0
  }, e.fastFormats = {
    ...e.fullFormats,
    date: t(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, o),
    time: t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, u),
    "date-time": t(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, p),
    "iso-time": t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, l),
    "iso-date-time": t(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, y),
    // uri: https://github.com/mafintosh/is-my-json-valid/blob/master/formats.js
    uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
    "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
    // email (sources from jsen validator):
    // http://stackoverflow.com/questions/201323/using-a-regular-expression-to-validate-an-email-address#answer-8829363
    // http://www.w3.org/TR/html5/forms.html#valid-e-mail-address (search for 'wilful violation')
    email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i
  }, e.formatNames = Object.keys(e.fullFormats);
  function r(B) {
    return B % 4 === 0 && (B % 100 !== 0 || B % 400 === 0);
  }
  const n = /^(\d\d\d\d)-(\d\d)-(\d\d)$/, i = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function s(B) {
    const G = n.exec(B);
    if (!G)
      return !1;
    const Q = +G[1], M = +G[2], U = +G[3];
    return M >= 1 && M <= 12 && U >= 1 && U <= (M === 2 && r(Q) ? 29 : i[M]);
  }
  function o(B, G) {
    if (B && G)
      return B > G ? 1 : B < G ? -1 : 0;
  }
  const a = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
  function c(B) {
    return function(Q) {
      const M = a.exec(Q);
      if (!M)
        return !1;
      const U = +M[1], K = +M[2], q = +M[3], J = M[4], z = M[5] === "-" ? -1 : 1, k = +(M[6] || 0), S = +(M[7] || 0);
      if (k > 23 || S > 59 || B && !J)
        return !1;
      if (U <= 23 && K <= 59 && q < 60)
        return !0;
      const N = K - S * z, b = U - k * z - (N < 0 ? 1 : 0);
      return (b === 23 || b === -1) && (N === 59 || N === -1) && q < 61;
    };
  }
  function u(B, G) {
    if (!(B && G))
      return;
    const Q = (/* @__PURE__ */ new Date("2020-01-01T" + B)).valueOf(), M = (/* @__PURE__ */ new Date("2020-01-01T" + G)).valueOf();
    if (Q && M)
      return Q - M;
  }
  function l(B, G) {
    if (!(B && G))
      return;
    const Q = a.exec(B), M = a.exec(G);
    if (Q && M)
      return B = Q[1] + Q[2] + Q[3], G = M[1] + M[2] + M[3], B > G ? 1 : B < G ? -1 : 0;
  }
  const f = /t|\s/i;
  function h(B) {
    const G = c(B);
    return function(M) {
      const U = M.split(f);
      return U.length === 2 && s(U[0]) && G(U[1]);
    };
  }
  function p(B, G) {
    if (!(B && G))
      return;
    const Q = new Date(B).valueOf(), M = new Date(G).valueOf();
    if (Q && M)
      return Q - M;
  }
  function y(B, G) {
    if (!(B && G))
      return;
    const [Q, M] = B.split(f), [U, K] = G.split(f), q = o(Q, U);
    if (q !== void 0)
      return q || u(M, K);
  }
  const _ = /\/|:/, v = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
  function m(B) {
    return _.test(B) && v.test(B);
  }
  const w = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
  function P(B) {
    return w.lastIndex = 0, w.test(B);
  }
  const C = -2147483648, L = 2 ** 31 - 1;
  function W(B) {
    return Number.isInteger(B) && B <= L && B >= C;
  }
  function Y(B) {
    return Number.isInteger(B);
  }
  function ue() {
    return !0;
  }
  const R = /[^\\]\\Z/;
  function ne(B) {
    if (R.test(B))
      return !1;
    try {
      return new RegExp(B), !0;
    } catch {
      return !1;
    }
  }
})(A_);
var N_ = {}, hu = { exports: {} }, O_ = {}, tr = {}, ji = {}, _o = {}, ge = {}, Zs = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.regexpCode = e.getEsmExportName = e.getProperty = e.safeStringify = e.stringify = e.strConcat = e.addCodeArg = e.str = e._ = e.nil = e._Code = e.Name = e.IDENTIFIER = e._CodeOrName = void 0;
  class t {
  }
  e._CodeOrName = t, e.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
  class r extends t {
    constructor(w) {
      if (super(), !e.IDENTIFIER.test(w))
        throw new Error("CodeGen: name must be a valid identifier");
      this.str = w;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      return !1;
    }
    get names() {
      return { [this.str]: 1 };
    }
  }
  e.Name = r;
  class n extends t {
    constructor(w) {
      super(), this._items = typeof w == "string" ? [w] : w;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      if (this._items.length > 1)
        return !1;
      const w = this._items[0];
      return w === "" || w === '""';
    }
    get str() {
      var w;
      return (w = this._str) !== null && w !== void 0 ? w : this._str = this._items.reduce((P, C) => `${P}${C}`, "");
    }
    get names() {
      var w;
      return (w = this._names) !== null && w !== void 0 ? w : this._names = this._items.reduce((P, C) => (C instanceof r && (P[C.str] = (P[C.str] || 0) + 1), P), {});
    }
  }
  e._Code = n, e.nil = new n("");
  function i(m, ...w) {
    const P = [m[0]];
    let C = 0;
    for (; C < w.length; )
      a(P, w[C]), P.push(m[++C]);
    return new n(P);
  }
  e._ = i;
  const s = new n("+");
  function o(m, ...w) {
    const P = [p(m[0])];
    let C = 0;
    for (; C < w.length; )
      P.push(s), a(P, w[C]), P.push(s, p(m[++C]));
    return c(P), new n(P);
  }
  e.str = o;
  function a(m, w) {
    w instanceof n ? m.push(...w._items) : w instanceof r ? m.push(w) : m.push(f(w));
  }
  e.addCodeArg = a;
  function c(m) {
    let w = 1;
    for (; w < m.length - 1; ) {
      if (m[w] === s) {
        const P = u(m[w - 1], m[w + 1]);
        if (P !== void 0) {
          m.splice(w - 1, 3, P);
          continue;
        }
        m[w++] = "+";
      }
      w++;
    }
  }
  function u(m, w) {
    if (w === '""')
      return m;
    if (m === '""')
      return w;
    if (typeof m == "string")
      return w instanceof r || m[m.length - 1] !== '"' ? void 0 : typeof w != "string" ? `${m.slice(0, -1)}${w}"` : w[0] === '"' ? m.slice(0, -1) + w.slice(1) : void 0;
    if (typeof w == "string" && w[0] === '"' && !(m instanceof r))
      return `"${m}${w.slice(1)}`;
  }
  function l(m, w) {
    return w.emptyStr() ? m : m.emptyStr() ? w : o`${m}${w}`;
  }
  e.strConcat = l;
  function f(m) {
    return typeof m == "number" || typeof m == "boolean" || m === null ? m : p(Array.isArray(m) ? m.join(",") : m);
  }
  function h(m) {
    return new n(p(m));
  }
  e.stringify = h;
  function p(m) {
    return JSON.stringify(m).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  }
  e.safeStringify = p;
  function y(m) {
    return typeof m == "string" && e.IDENTIFIER.test(m) ? new n(`.${m}`) : i`[${m}]`;
  }
  e.getProperty = y;
  function _(m) {
    if (typeof m == "string" && e.IDENTIFIER.test(m))
      return new n(`${m}`);
    throw new Error(`CodeGen: invalid export name: ${m}, use explicit $id name mapping`);
  }
  e.getEsmExportName = _;
  function v(m) {
    return new n(m.toString());
  }
  e.regexpCode = v;
})(Zs);
var pu = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.ValueScope = e.ValueScopeName = e.Scope = e.varKinds = e.UsedValueState = void 0;
  const t = Zs;
  class r extends Error {
    constructor(u) {
      super(`CodeGen: "code" for ${u} not defined`), this.value = u.value;
    }
  }
  var n;
  (function(c) {
    c[c.Started = 0] = "Started", c[c.Completed = 1] = "Completed";
  })(n || (e.UsedValueState = n = {})), e.varKinds = {
    const: new t.Name("const"),
    let: new t.Name("let"),
    var: new t.Name("var")
  };
  class i {
    constructor({ prefixes: u, parent: l } = {}) {
      this._names = {}, this._prefixes = u, this._parent = l;
    }
    toName(u) {
      return u instanceof t.Name ? u : this.name(u);
    }
    name(u) {
      return new t.Name(this._newName(u));
    }
    _newName(u) {
      const l = this._names[u] || this._nameGroup(u);
      return `${u}${l.index++}`;
    }
    _nameGroup(u) {
      var l, f;
      if (!((f = (l = this._parent) === null || l === void 0 ? void 0 : l._prefixes) === null || f === void 0) && f.has(u) || this._prefixes && !this._prefixes.has(u))
        throw new Error(`CodeGen: prefix "${u}" is not allowed in this scope`);
      return this._names[u] = { prefix: u, index: 0 };
    }
  }
  e.Scope = i;
  class s extends t.Name {
    constructor(u, l) {
      super(l), this.prefix = u;
    }
    setValue(u, { property: l, itemIndex: f }) {
      this.value = u, this.scopePath = (0, t._)`.${new t.Name(l)}[${f}]`;
    }
  }
  e.ValueScopeName = s;
  const o = (0, t._)`\n`;
  class a extends i {
    constructor(u) {
      super(u), this._values = {}, this._scope = u.scope, this.opts = { ...u, _n: u.lines ? o : t.nil };
    }
    get() {
      return this._scope;
    }
    name(u) {
      return new s(u, this._newName(u));
    }
    value(u, l) {
      var f;
      if (l.ref === void 0)
        throw new Error("CodeGen: ref must be passed in value");
      const h = this.toName(u), { prefix: p } = h, y = (f = l.key) !== null && f !== void 0 ? f : l.ref;
      let _ = this._values[p];
      if (_) {
        const w = _.get(y);
        if (w)
          return w;
      } else
        _ = this._values[p] = /* @__PURE__ */ new Map();
      _.set(y, h);
      const v = this._scope[p] || (this._scope[p] = []), m = v.length;
      return v[m] = l.ref, h.setValue(l, { property: p, itemIndex: m }), h;
    }
    getValue(u, l) {
      const f = this._values[u];
      if (f)
        return f.get(l);
    }
    scopeRefs(u, l = this._values) {
      return this._reduceValues(l, (f) => {
        if (f.scopePath === void 0)
          throw new Error(`CodeGen: name "${f}" has no value`);
        return (0, t._)`${u}${f.scopePath}`;
      });
    }
    scopeCode(u = this._values, l, f) {
      return this._reduceValues(u, (h) => {
        if (h.value === void 0)
          throw new Error(`CodeGen: name "${h}" has no value`);
        return h.value.code;
      }, l, f);
    }
    _reduceValues(u, l, f = {}, h) {
      let p = t.nil;
      for (const y in u) {
        const _ = u[y];
        if (!_)
          continue;
        const v = f[y] = f[y] || /* @__PURE__ */ new Map();
        _.forEach((m) => {
          if (v.has(m))
            return;
          v.set(m, n.Started);
          let w = l(m);
          if (w) {
            const P = this.opts.es5 ? e.varKinds.var : e.varKinds.const;
            p = (0, t._)`${p}${P} ${m} = ${w};${this.opts._n}`;
          } else if (w = h == null ? void 0 : h(m))
            p = (0, t._)`${p}${w}${this.opts._n}`;
          else
            throw new r(m);
          v.set(m, n.Completed);
        });
      }
      return p;
    }
  }
  e.ValueScope = a;
})(pu);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.or = e.and = e.not = e.CodeGen = e.operators = e.varKinds = e.ValueScopeName = e.ValueScope = e.Scope = e.Name = e.regexpCode = e.stringify = e.getProperty = e.nil = e.strConcat = e.str = e._ = void 0;
  const t = Zs, r = pu;
  var n = Zs;
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return n._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return n.str;
  } }), Object.defineProperty(e, "strConcat", { enumerable: !0, get: function() {
    return n.strConcat;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return n.nil;
  } }), Object.defineProperty(e, "getProperty", { enumerable: !0, get: function() {
    return n.getProperty;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return n.stringify;
  } }), Object.defineProperty(e, "regexpCode", { enumerable: !0, get: function() {
    return n.regexpCode;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return n.Name;
  } });
  var i = pu;
  Object.defineProperty(e, "Scope", { enumerable: !0, get: function() {
    return i.Scope;
  } }), Object.defineProperty(e, "ValueScope", { enumerable: !0, get: function() {
    return i.ValueScope;
  } }), Object.defineProperty(e, "ValueScopeName", { enumerable: !0, get: function() {
    return i.ValueScopeName;
  } }), Object.defineProperty(e, "varKinds", { enumerable: !0, get: function() {
    return i.varKinds;
  } }), e.operators = {
    GT: new t._Code(">"),
    GTE: new t._Code(">="),
    LT: new t._Code("<"),
    LTE: new t._Code("<="),
    EQ: new t._Code("==="),
    NEQ: new t._Code("!=="),
    NOT: new t._Code("!"),
    OR: new t._Code("||"),
    AND: new t._Code("&&"),
    ADD: new t._Code("+")
  };
  class s {
    optimizeNodes() {
      return this;
    }
    optimizeNames(d, $) {
      return this;
    }
  }
  class o extends s {
    constructor(d, $, A) {
      super(), this.varKind = d, this.name = $, this.rhs = A;
    }
    render({ es5: d, _n: $ }) {
      const A = d ? r.varKinds.var : this.varKind, E = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
      return `${A} ${this.name}${E};` + $;
    }
    optimizeNames(d, $) {
      if (d[this.name.str])
        return this.rhs && (this.rhs = M(this.rhs, d, $)), this;
    }
    get names() {
      return this.rhs instanceof t._CodeOrName ? this.rhs.names : {};
    }
  }
  class a extends s {
    constructor(d, $, A) {
      super(), this.lhs = d, this.rhs = $, this.sideEffects = A;
    }
    render({ _n: d }) {
      return `${this.lhs} = ${this.rhs};` + d;
    }
    optimizeNames(d, $) {
      if (!(this.lhs instanceof t.Name && !d[this.lhs.str] && !this.sideEffects))
        return this.rhs = M(this.rhs, d, $), this;
    }
    get names() {
      const d = this.lhs instanceof t.Name ? {} : { ...this.lhs.names };
      return Q(d, this.rhs);
    }
  }
  class c extends a {
    constructor(d, $, A, E) {
      super(d, A, E), this.op = $;
    }
    render({ _n: d }) {
      return `${this.lhs} ${this.op}= ${this.rhs};` + d;
    }
  }
  class u extends s {
    constructor(d) {
      super(), this.label = d, this.names = {};
    }
    render({ _n: d }) {
      return `${this.label}:` + d;
    }
  }
  class l extends s {
    constructor(d) {
      super(), this.label = d, this.names = {};
    }
    render({ _n: d }) {
      return `break${this.label ? ` ${this.label}` : ""};` + d;
    }
  }
  class f extends s {
    constructor(d) {
      super(), this.error = d;
    }
    render({ _n: d }) {
      return `throw ${this.error};` + d;
    }
    get names() {
      return this.error.names;
    }
  }
  class h extends s {
    constructor(d) {
      super(), this.code = d;
    }
    render({ _n: d }) {
      return `${this.code};` + d;
    }
    optimizeNodes() {
      return `${this.code}` ? this : void 0;
    }
    optimizeNames(d, $) {
      return this.code = M(this.code, d, $), this;
    }
    get names() {
      return this.code instanceof t._CodeOrName ? this.code.names : {};
    }
  }
  class p extends s {
    constructor(d = []) {
      super(), this.nodes = d;
    }
    render(d) {
      return this.nodes.reduce(($, A) => $ + A.render(d), "");
    }
    optimizeNodes() {
      const { nodes: d } = this;
      let $ = d.length;
      for (; $--; ) {
        const A = d[$].optimizeNodes();
        Array.isArray(A) ? d.splice($, 1, ...A) : A ? d[$] = A : d.splice($, 1);
      }
      return d.length > 0 ? this : void 0;
    }
    optimizeNames(d, $) {
      const { nodes: A } = this;
      let E = A.length;
      for (; E--; ) {
        const g = A[E];
        g.optimizeNames(d, $) || (U(d, g.names), A.splice(E, 1));
      }
      return A.length > 0 ? this : void 0;
    }
    get names() {
      return this.nodes.reduce((d, $) => G(d, $.names), {});
    }
  }
  class y extends p {
    render(d) {
      return "{" + d._n + super.render(d) + "}" + d._n;
    }
  }
  class _ extends p {
  }
  class v extends y {
  }
  v.kind = "else";
  class m extends y {
    constructor(d, $) {
      super($), this.condition = d;
    }
    render(d) {
      let $ = `if(${this.condition})` + super.render(d);
      return this.else && ($ += "else " + this.else.render(d)), $;
    }
    optimizeNodes() {
      super.optimizeNodes();
      const d = this.condition;
      if (d === !0)
        return this.nodes;
      let $ = this.else;
      if ($) {
        const A = $.optimizeNodes();
        $ = this.else = Array.isArray(A) ? new v(A) : A;
      }
      if ($)
        return d === !1 ? $ instanceof m ? $ : $.nodes : this.nodes.length ? this : new m(K(d), $ instanceof m ? [$] : $.nodes);
      if (!(d === !1 || !this.nodes.length))
        return this;
    }
    optimizeNames(d, $) {
      var A;
      if (this.else = (A = this.else) === null || A === void 0 ? void 0 : A.optimizeNames(d, $), !!(super.optimizeNames(d, $) || this.else))
        return this.condition = M(this.condition, d, $), this;
    }
    get names() {
      const d = super.names;
      return Q(d, this.condition), this.else && G(d, this.else.names), d;
    }
  }
  m.kind = "if";
  class w extends y {
  }
  w.kind = "for";
  class P extends w {
    constructor(d) {
      super(), this.iteration = d;
    }
    render(d) {
      return `for(${this.iteration})` + super.render(d);
    }
    optimizeNames(d, $) {
      if (super.optimizeNames(d, $))
        return this.iteration = M(this.iteration, d, $), this;
    }
    get names() {
      return G(super.names, this.iteration.names);
    }
  }
  class C extends w {
    constructor(d, $, A, E) {
      super(), this.varKind = d, this.name = $, this.from = A, this.to = E;
    }
    render(d) {
      const $ = d.es5 ? r.varKinds.var : this.varKind, { name: A, from: E, to: g } = this;
      return `for(${$} ${A}=${E}; ${A}<${g}; ${A}++)` + super.render(d);
    }
    get names() {
      const d = Q(super.names, this.from);
      return Q(d, this.to);
    }
  }
  class L extends w {
    constructor(d, $, A, E) {
      super(), this.loop = d, this.varKind = $, this.name = A, this.iterable = E;
    }
    render(d) {
      return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(d);
    }
    optimizeNames(d, $) {
      if (super.optimizeNames(d, $))
        return this.iterable = M(this.iterable, d, $), this;
    }
    get names() {
      return G(super.names, this.iterable.names);
    }
  }
  class W extends y {
    constructor(d, $, A) {
      super(), this.name = d, this.args = $, this.async = A;
    }
    render(d) {
      return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(d);
    }
  }
  W.kind = "func";
  class Y extends p {
    render(d) {
      return "return " + super.render(d);
    }
  }
  Y.kind = "return";
  class ue extends y {
    render(d) {
      let $ = "try" + super.render(d);
      return this.catch && ($ += this.catch.render(d)), this.finally && ($ += this.finally.render(d)), $;
    }
    optimizeNodes() {
      var d, $;
      return super.optimizeNodes(), (d = this.catch) === null || d === void 0 || d.optimizeNodes(), ($ = this.finally) === null || $ === void 0 || $.optimizeNodes(), this;
    }
    optimizeNames(d, $) {
      var A, E;
      return super.optimizeNames(d, $), (A = this.catch) === null || A === void 0 || A.optimizeNames(d, $), (E = this.finally) === null || E === void 0 || E.optimizeNames(d, $), this;
    }
    get names() {
      const d = super.names;
      return this.catch && G(d, this.catch.names), this.finally && G(d, this.finally.names), d;
    }
  }
  class R extends y {
    constructor(d) {
      super(), this.error = d;
    }
    render(d) {
      return `catch(${this.error})` + super.render(d);
    }
  }
  R.kind = "catch";
  class ne extends y {
    render(d) {
      return "finally" + super.render(d);
    }
  }
  ne.kind = "finally";
  class B {
    constructor(d, $ = {}) {
      this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = { ...$, _n: $.lines ? `
` : "" }, this._extScope = d, this._scope = new r.Scope({ parent: d }), this._nodes = [new _()];
    }
    toString() {
      return this._root.render(this.opts);
    }
    // returns unique name in the internal scope
    name(d) {
      return this._scope.name(d);
    }
    // reserves unique name in the external scope
    scopeName(d) {
      return this._extScope.name(d);
    }
    // reserves unique name in the external scope and assigns value to it
    scopeValue(d, $) {
      const A = this._extScope.value(d, $);
      return (this._values[A.prefix] || (this._values[A.prefix] = /* @__PURE__ */ new Set())).add(A), A;
    }
    getScopeValue(d, $) {
      return this._extScope.getValue(d, $);
    }
    // return code that assigns values in the external scope to the names that are used internally
    // (same names that were returned by gen.scopeName or gen.scopeValue)
    scopeRefs(d) {
      return this._extScope.scopeRefs(d, this._values);
    }
    scopeCode() {
      return this._extScope.scopeCode(this._values);
    }
    _def(d, $, A, E) {
      const g = this._scope.toName($);
      return A !== void 0 && E && (this._constants[g.str] = A), this._leafNode(new o(d, g, A)), g;
    }
    // `const` declaration (`var` in es5 mode)
    const(d, $, A) {
      return this._def(r.varKinds.const, d, $, A);
    }
    // `let` declaration with optional assignment (`var` in es5 mode)
    let(d, $, A) {
      return this._def(r.varKinds.let, d, $, A);
    }
    // `var` declaration with optional assignment
    var(d, $, A) {
      return this._def(r.varKinds.var, d, $, A);
    }
    // assignment code
    assign(d, $, A) {
      return this._leafNode(new a(d, $, A));
    }
    // `+=` code
    add(d, $) {
      return this._leafNode(new c(d, e.operators.ADD, $));
    }
    // appends passed SafeExpr to code or executes Block
    code(d) {
      return typeof d == "function" ? d() : d !== t.nil && this._leafNode(new h(d)), this;
    }
    // returns code for object literal for the passed argument list of key-value pairs
    object(...d) {
      const $ = ["{"];
      for (const [A, E] of d)
        $.length > 1 && $.push(","), $.push(A), (A !== E || this.opts.es5) && ($.push(":"), (0, t.addCodeArg)($, E));
      return $.push("}"), new t._Code($);
    }
    // `if` clause (or statement if `thenBody` and, optionally, `elseBody` are passed)
    if(d, $, A) {
      if (this._blockNode(new m(d)), $ && A)
        this.code($).else().code(A).endIf();
      else if ($)
        this.code($).endIf();
      else if (A)
        throw new Error('CodeGen: "else" body without "then" body');
      return this;
    }
    // `else if` clause - invalid without `if` or after `else` clauses
    elseIf(d) {
      return this._elseNode(new m(d));
    }
    // `else` clause - only valid after `if` or `else if` clauses
    else() {
      return this._elseNode(new v());
    }
    // end `if` statement (needed if gen.if was used only with condition)
    endIf() {
      return this._endBlockNode(m, v);
    }
    _for(d, $) {
      return this._blockNode(d), $ && this.code($).endFor(), this;
    }
    // a generic `for` clause (or statement if `forBody` is passed)
    for(d, $) {
      return this._for(new P(d), $);
    }
    // `for` statement for a range of values
    forRange(d, $, A, E, g = this.opts.es5 ? r.varKinds.var : r.varKinds.let) {
      const j = this._scope.toName(d);
      return this._for(new C(g, j, $, A), () => E(j));
    }
    // `for-of` statement (in es5 mode replace with a normal for loop)
    forOf(d, $, A, E = r.varKinds.const) {
      const g = this._scope.toName(d);
      if (this.opts.es5) {
        const j = $ instanceof t.Name ? $ : this.var("_arr", $);
        return this.forRange("_i", 0, (0, t._)`${j}.length`, (O) => {
          this.var(g, (0, t._)`${j}[${O}]`), A(g);
        });
      }
      return this._for(new L("of", E, g, $), () => A(g));
    }
    // `for-in` statement.
    // With option `ownProperties` replaced with a `for-of` loop for object keys
    forIn(d, $, A, E = this.opts.es5 ? r.varKinds.var : r.varKinds.const) {
      if (this.opts.ownProperties)
        return this.forOf(d, (0, t._)`Object.keys(${$})`, A);
      const g = this._scope.toName(d);
      return this._for(new L("in", E, g, $), () => A(g));
    }
    // end `for` loop
    endFor() {
      return this._endBlockNode(w);
    }
    // `label` statement
    label(d) {
      return this._leafNode(new u(d));
    }
    // `break` statement
    break(d) {
      return this._leafNode(new l(d));
    }
    // `return` statement
    return(d) {
      const $ = new Y();
      if (this._blockNode($), this.code(d), $.nodes.length !== 1)
        throw new Error('CodeGen: "return" should have one node');
      return this._endBlockNode(Y);
    }
    // `try` statement
    try(d, $, A) {
      if (!$ && !A)
        throw new Error('CodeGen: "try" without "catch" and "finally"');
      const E = new ue();
      if (this._blockNode(E), this.code(d), $) {
        const g = this.name("e");
        this._currNode = E.catch = new R(g), $(g);
      }
      return A && (this._currNode = E.finally = new ne(), this.code(A)), this._endBlockNode(R, ne);
    }
    // `throw` statement
    throw(d) {
      return this._leafNode(new f(d));
    }
    // start self-balancing block
    block(d, $) {
      return this._blockStarts.push(this._nodes.length), d && this.code(d).endBlock($), this;
    }
    // end the current self-balancing block
    endBlock(d) {
      const $ = this._blockStarts.pop();
      if ($ === void 0)
        throw new Error("CodeGen: not in self-balancing block");
      const A = this._nodes.length - $;
      if (A < 0 || d !== void 0 && A !== d)
        throw new Error(`CodeGen: wrong number of nodes: ${A} vs ${d} expected`);
      return this._nodes.length = $, this;
    }
    // `function` heading (or definition if funcBody is passed)
    func(d, $ = t.nil, A, E) {
      return this._blockNode(new W(d, $, A)), E && this.code(E).endFunc(), this;
    }
    // end function definition
    endFunc() {
      return this._endBlockNode(W);
    }
    optimize(d = 1) {
      for (; d-- > 0; )
        this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants);
    }
    _leafNode(d) {
      return this._currNode.nodes.push(d), this;
    }
    _blockNode(d) {
      this._currNode.nodes.push(d), this._nodes.push(d);
    }
    _endBlockNode(d, $) {
      const A = this._currNode;
      if (A instanceof d || $ && A instanceof $)
        return this._nodes.pop(), this;
      throw new Error(`CodeGen: not in block "${$ ? `${d.kind}/${$.kind}` : d.kind}"`);
    }
    _elseNode(d) {
      const $ = this._currNode;
      if (!($ instanceof m))
        throw new Error('CodeGen: "else" without "if"');
      return this._currNode = $.else = d, this;
    }
    get _root() {
      return this._nodes[0];
    }
    get _currNode() {
      const d = this._nodes;
      return d[d.length - 1];
    }
    set _currNode(d) {
      const $ = this._nodes;
      $[$.length - 1] = d;
    }
  }
  e.CodeGen = B;
  function G(b, d) {
    for (const $ in d)
      b[$] = (b[$] || 0) + (d[$] || 0);
    return b;
  }
  function Q(b, d) {
    return d instanceof t._CodeOrName ? G(b, d.names) : b;
  }
  function M(b, d, $) {
    if (b instanceof t.Name)
      return A(b);
    if (!E(b))
      return b;
    return new t._Code(b._items.reduce((g, j) => (j instanceof t.Name && (j = A(j)), j instanceof t._Code ? g.push(...j._items) : g.push(j), g), []));
    function A(g) {
      const j = $[g.str];
      return j === void 0 || d[g.str] !== 1 ? g : (delete d[g.str], j);
    }
    function E(g) {
      return g instanceof t._Code && g._items.some((j) => j instanceof t.Name && d[j.str] === 1 && $[j.str] !== void 0);
    }
  }
  function U(b, d) {
    for (const $ in d)
      b[$] = (b[$] || 0) - (d[$] || 0);
  }
  function K(b) {
    return typeof b == "boolean" || typeof b == "number" || b === null ? !b : (0, t._)`!${N(b)}`;
  }
  e.not = K;
  const q = S(e.operators.AND);
  function J(...b) {
    return b.reduce(q);
  }
  e.and = J;
  const z = S(e.operators.OR);
  function k(...b) {
    return b.reduce(z);
  }
  e.or = k;
  function S(b) {
    return (d, $) => d === t.nil ? $ : $ === t.nil ? d : (0, t._)`${N(d)} ${b} ${N($)}`;
  }
  function N(b) {
    return b instanceof t.Name ? b : (0, t._)`(${b})`;
  }
})(ge);
var te = {};
Object.defineProperty(te, "__esModule", { value: !0 });
te.checkStrictMode = te.getErrorPath = te.Type = te.useFunc = te.setEvaluated = te.evaluatedPropsToName = te.mergeEvaluated = te.eachItem = te.unescapeJsonPointer = te.escapeJsonPointer = te.escapeFragment = te.unescapeFragment = te.schemaRefOrVal = te.schemaHasRulesButRef = te.schemaHasRules = te.checkUnknownRules = te.alwaysValidSchema = te.toHash = void 0;
const Ne = ge, jM = Zs;
function LM(e) {
  const t = {};
  for (const r of e)
    t[r] = !0;
  return t;
}
te.toHash = LM;
function MM(e, t) {
  return typeof t == "boolean" ? t : Object.keys(t).length === 0 ? !0 : (R_(e, t), !C_(t, e.self.RULES.all));
}
te.alwaysValidSchema = MM;
function R_(e, t = e.schema) {
  const { opts: r, self: n } = e;
  if (!r.strictSchema || typeof t == "boolean")
    return;
  const i = n.RULES.keywords;
  for (const s in t)
    i[s] || D_(e, `unknown keyword: "${s}"`);
}
te.checkUnknownRules = R_;
function C_(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (t[r])
      return !0;
  return !1;
}
te.schemaHasRules = C_;
function UM(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (r !== "$ref" && t.all[r])
      return !0;
  return !1;
}
te.schemaHasRulesButRef = UM;
function xM({ topSchemaRef: e, schemaPath: t }, r, n, i) {
  if (!i) {
    if (typeof r == "number" || typeof r == "boolean")
      return r;
    if (typeof r == "string")
      return (0, Ne._)`${r}`;
  }
  return (0, Ne._)`${e}${t}${(0, Ne.getProperty)(n)}`;
}
te.schemaRefOrVal = xM;
function qM(e) {
  return I_(decodeURIComponent(e));
}
te.unescapeFragment = qM;
function BM(e) {
  return encodeURIComponent(ld(e));
}
te.escapeFragment = BM;
function ld(e) {
  return typeof e == "number" ? `${e}` : e.replace(/~/g, "~0").replace(/\//g, "~1");
}
te.escapeJsonPointer = ld;
function I_(e) {
  return e.replace(/~1/g, "/").replace(/~0/g, "~");
}
te.unescapeJsonPointer = I_;
function VM(e, t) {
  if (Array.isArray(e))
    for (const r of e)
      t(r);
  else
    t(e);
}
te.eachItem = VM;
function _y({ mergeNames: e, mergeToName: t, mergeValues: r, resultToName: n }) {
  return (i, s, o, a) => {
    const c = o === void 0 ? s : o instanceof Ne.Name ? (s instanceof Ne.Name ? e(i, s, o) : t(i, s, o), o) : s instanceof Ne.Name ? (t(i, o, s), s) : r(s, o);
    return a === Ne.Name && !(c instanceof Ne.Name) ? n(i, c) : c;
  };
}
te.mergeEvaluated = {
  props: _y({
    mergeNames: (e, t, r) => e.if((0, Ne._)`${r} !== true && ${t} !== undefined`, () => {
      e.if((0, Ne._)`${t} === true`, () => e.assign(r, !0), () => e.assign(r, (0, Ne._)`${r} || {}`).code((0, Ne._)`Object.assign(${r}, ${t})`));
    }),
    mergeToName: (e, t, r) => e.if((0, Ne._)`${r} !== true`, () => {
      t === !0 ? e.assign(r, !0) : (e.assign(r, (0, Ne._)`${r} || {}`), ud(e, r, t));
    }),
    mergeValues: (e, t) => e === !0 ? !0 : { ...e, ...t },
    resultToName: k_
  }),
  items: _y({
    mergeNames: (e, t, r) => e.if((0, Ne._)`${r} !== true && ${t} !== undefined`, () => e.assign(r, (0, Ne._)`${t} === true ? true : ${r} > ${t} ? ${r} : ${t}`)),
    mergeToName: (e, t, r) => e.if((0, Ne._)`${r} !== true`, () => e.assign(r, t === !0 ? !0 : (0, Ne._)`${r} > ${t} ? ${r} : ${t}`)),
    mergeValues: (e, t) => e === !0 ? !0 : Math.max(e, t),
    resultToName: (e, t) => e.var("items", t)
  })
};
function k_(e, t) {
  if (t === !0)
    return e.var("props", !0);
  const r = e.var("props", (0, Ne._)`{}`);
  return t !== void 0 && ud(e, r, t), r;
}
te.evaluatedPropsToName = k_;
function ud(e, t, r) {
  Object.keys(r).forEach((n) => e.assign((0, Ne._)`${t}${(0, Ne.getProperty)(n)}`, !0));
}
te.setEvaluated = ud;
const $y = {};
function HM(e, t) {
  return e.scopeValue("func", {
    ref: t,
    code: $y[t.code] || ($y[t.code] = new jM._Code(t.code))
  });
}
te.useFunc = HM;
var mu;
(function(e) {
  e[e.Num = 0] = "Num", e[e.Str = 1] = "Str";
})(mu || (te.Type = mu = {}));
function GM(e, t, r) {
  if (e instanceof Ne.Name) {
    const n = t === mu.Num;
    return r ? n ? (0, Ne._)`"[" + ${e} + "]"` : (0, Ne._)`"['" + ${e} + "']"` : n ? (0, Ne._)`"/" + ${e}` : (0, Ne._)`"/" + ${e}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
  }
  return r ? (0, Ne.getProperty)(e).toString() : "/" + ld(e);
}
te.getErrorPath = GM;
function D_(e, t, r = e.opts.strictSchema) {
  if (r) {
    if (t = `strict mode: ${t}`, r === !0)
      throw new Error(t);
    e.self.logger.warn(t);
  }
}
te.checkStrictMode = D_;
var mr = {};
Object.defineProperty(mr, "__esModule", { value: !0 });
const lt = ge, zM = {
  // validation function arguments
  data: new lt.Name("data"),
  // data passed to validation function
  // args passed from referencing schema
  valCxt: new lt.Name("valCxt"),
  // validation/data context - should not be used directly, it is destructured to the names below
  instancePath: new lt.Name("instancePath"),
  parentData: new lt.Name("parentData"),
  parentDataProperty: new lt.Name("parentDataProperty"),
  rootData: new lt.Name("rootData"),
  // root data - same as the data passed to the first/top validation function
  dynamicAnchors: new lt.Name("dynamicAnchors"),
  // used to support recursiveRef and dynamicRef
  // function scoped variables
  vErrors: new lt.Name("vErrors"),
  // null or array of validation errors
  errors: new lt.Name("errors"),
  // counter of validation errors
  this: new lt.Name("this"),
  // "globals"
  self: new lt.Name("self"),
  scope: new lt.Name("scope"),
  // JTD serialize/parse name for JSON string and position
  json: new lt.Name("json"),
  jsonPos: new lt.Name("jsonPos"),
  jsonLen: new lt.Name("jsonLen"),
  jsonPart: new lt.Name("jsonPart")
};
mr.default = zM;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.extendErrors = e.resetErrorsCount = e.reportExtraError = e.reportError = e.keyword$DataError = e.keywordError = void 0;
  const t = ge, r = te, n = mr;
  e.keywordError = {
    message: ({ keyword: v }) => (0, t.str)`must pass "${v}" keyword validation`
  }, e.keyword$DataError = {
    message: ({ keyword: v, schemaType: m }) => m ? (0, t.str)`"${v}" keyword must be ${m} ($data)` : (0, t.str)`"${v}" keyword is invalid ($data)`
  };
  function i(v, m = e.keywordError, w, P) {
    const { it: C } = v, { gen: L, compositeRule: W, allErrors: Y } = C, ue = f(v, m, w);
    P ?? (W || Y) ? c(L, ue) : u(C, (0, t._)`[${ue}]`);
  }
  e.reportError = i;
  function s(v, m = e.keywordError, w) {
    const { it: P } = v, { gen: C, compositeRule: L, allErrors: W } = P, Y = f(v, m, w);
    c(C, Y), L || W || u(P, n.default.vErrors);
  }
  e.reportExtraError = s;
  function o(v, m) {
    v.assign(n.default.errors, m), v.if((0, t._)`${n.default.vErrors} !== null`, () => v.if(m, () => v.assign((0, t._)`${n.default.vErrors}.length`, m), () => v.assign(n.default.vErrors, null)));
  }
  e.resetErrorsCount = o;
  function a({ gen: v, keyword: m, schemaValue: w, data: P, errsCount: C, it: L }) {
    if (C === void 0)
      throw new Error("ajv implementation error");
    const W = v.name("err");
    v.forRange("i", C, n.default.errors, (Y) => {
      v.const(W, (0, t._)`${n.default.vErrors}[${Y}]`), v.if((0, t._)`${W}.instancePath === undefined`, () => v.assign((0, t._)`${W}.instancePath`, (0, t.strConcat)(n.default.instancePath, L.errorPath))), v.assign((0, t._)`${W}.schemaPath`, (0, t.str)`${L.errSchemaPath}/${m}`), L.opts.verbose && (v.assign((0, t._)`${W}.schema`, w), v.assign((0, t._)`${W}.data`, P));
    });
  }
  e.extendErrors = a;
  function c(v, m) {
    const w = v.const("err", m);
    v.if((0, t._)`${n.default.vErrors} === null`, () => v.assign(n.default.vErrors, (0, t._)`[${w}]`), (0, t._)`${n.default.vErrors}.push(${w})`), v.code((0, t._)`${n.default.errors}++`);
  }
  function u(v, m) {
    const { gen: w, validateName: P, schemaEnv: C } = v;
    C.$async ? w.throw((0, t._)`new ${v.ValidationError}(${m})`) : (w.assign((0, t._)`${P}.errors`, m), w.return(!1));
  }
  const l = {
    keyword: new t.Name("keyword"),
    schemaPath: new t.Name("schemaPath"),
    // also used in JTD errors
    params: new t.Name("params"),
    propertyName: new t.Name("propertyName"),
    message: new t.Name("message"),
    schema: new t.Name("schema"),
    parentSchema: new t.Name("parentSchema")
  };
  function f(v, m, w) {
    const { createErrors: P } = v.it;
    return P === !1 ? (0, t._)`{}` : h(v, m, w);
  }
  function h(v, m, w = {}) {
    const { gen: P, it: C } = v, L = [
      p(C, w),
      y(v, w)
    ];
    return _(v, m, L), P.object(...L);
  }
  function p({ errorPath: v }, { instancePath: m }) {
    const w = m ? (0, t.str)`${v}${(0, r.getErrorPath)(m, r.Type.Str)}` : v;
    return [n.default.instancePath, (0, t.strConcat)(n.default.instancePath, w)];
  }
  function y({ keyword: v, it: { errSchemaPath: m } }, { schemaPath: w, parentSchema: P }) {
    let C = P ? m : (0, t.str)`${m}/${v}`;
    return w && (C = (0, t.str)`${C}${(0, r.getErrorPath)(w, r.Type.Str)}`), [l.schemaPath, C];
  }
  function _(v, { params: m, message: w }, P) {
    const { keyword: C, data: L, schemaValue: W, it: Y } = v, { opts: ue, propertyName: R, topSchemaRef: ne, schemaPath: B } = Y;
    P.push([l.keyword, C], [l.params, typeof m == "function" ? m(v) : m || (0, t._)`{}`]), ue.messages && P.push([l.message, typeof w == "function" ? w(v) : w]), ue.verbose && P.push([l.schema, W], [l.parentSchema, (0, t._)`${ne}${B}`], [n.default.data, L]), R && P.push([l.propertyName, R]);
  }
})(_o);
Object.defineProperty(ji, "__esModule", { value: !0 });
ji.boolOrEmptySchema = ji.topBoolOrEmptySchema = void 0;
const KM = _o, WM = ge, YM = mr, JM = {
  message: "boolean schema is false"
};
function XM(e) {
  const { gen: t, schema: r, validateName: n } = e;
  r === !1 ? F_(e, !1) : typeof r == "object" && r.$async === !0 ? t.return(YM.default.data) : (t.assign((0, WM._)`${n}.errors`, null), t.return(!0));
}
ji.topBoolOrEmptySchema = XM;
function QM(e, t) {
  const { gen: r, schema: n } = e;
  n === !1 ? (r.var(t, !1), F_(e)) : r.var(t, !0);
}
ji.boolOrEmptySchema = QM;
function F_(e, t) {
  const { gen: r, data: n } = e, i = {
    gen: r,
    keyword: "false schema",
    data: n,
    schema: !1,
    schemaCode: !1,
    schemaValue: !1,
    params: {},
    it: e
  };
  (0, KM.reportError)(i, JM, void 0, t);
}
var Ge = {}, Wn = {};
Object.defineProperty(Wn, "__esModule", { value: !0 });
Wn.getRules = Wn.isJSONType = void 0;
const ZM = ["string", "number", "integer", "boolean", "null", "object", "array"], eU = new Set(ZM);
function tU(e) {
  return typeof e == "string" && eU.has(e);
}
Wn.isJSONType = tU;
function rU() {
  const e = {
    number: { type: "number", rules: [] },
    string: { type: "string", rules: [] },
    array: { type: "array", rules: [] },
    object: { type: "object", rules: [] }
  };
  return {
    types: { ...e, integer: !0, boolean: !0, null: !0 },
    rules: [{ rules: [] }, e.number, e.string, e.array, e.object],
    post: { rules: [] },
    all: {},
    keywords: {}
  };
}
Wn.getRules = rU;
var Or = {};
Object.defineProperty(Or, "__esModule", { value: !0 });
Or.shouldUseRule = Or.shouldUseGroup = Or.schemaHasRulesForType = void 0;
function nU({ schema: e, self: t }, r) {
  const n = t.RULES.types[r];
  return n && n !== !0 && j_(e, n);
}
Or.schemaHasRulesForType = nU;
function j_(e, t) {
  return t.rules.some((r) => L_(e, r));
}
Or.shouldUseGroup = j_;
function L_(e, t) {
  var r;
  return e[t.keyword] !== void 0 || ((r = t.definition.implements) === null || r === void 0 ? void 0 : r.some((n) => e[n] !== void 0));
}
Or.shouldUseRule = L_;
Object.defineProperty(Ge, "__esModule", { value: !0 });
Ge.reportTypeError = Ge.checkDataTypes = Ge.checkDataType = Ge.coerceAndCheckDataType = Ge.getJSONTypes = Ge.getSchemaTypes = Ge.DataType = void 0;
const iU = Wn, sU = Or, oU = _o, pe = ge, M_ = te;
var Ni;
(function(e) {
  e[e.Correct = 0] = "Correct", e[e.Wrong = 1] = "Wrong";
})(Ni || (Ge.DataType = Ni = {}));
function aU(e) {
  const t = U_(e.type);
  if (t.includes("null")) {
    if (e.nullable === !1)
      throw new Error("type: null contradicts nullable: false");
  } else {
    if (!t.length && e.nullable !== void 0)
      throw new Error('"nullable" cannot be used without "type"');
    e.nullable === !0 && t.push("null");
  }
  return t;
}
Ge.getSchemaTypes = aU;
function U_(e) {
  const t = Array.isArray(e) ? e : e ? [e] : [];
  if (t.every(iU.isJSONType))
    return t;
  throw new Error("type must be JSONType or JSONType[]: " + t.join(","));
}
Ge.getJSONTypes = U_;
function cU(e, t) {
  const { gen: r, data: n, opts: i } = e, s = lU(t, i.coerceTypes), o = t.length > 0 && !(s.length === 0 && t.length === 1 && (0, sU.schemaHasRulesForType)(e, t[0]));
  if (o) {
    const a = fd(t, n, i.strictNumbers, Ni.Wrong);
    r.if(a, () => {
      s.length ? uU(e, t, s) : dd(e);
    });
  }
  return o;
}
Ge.coerceAndCheckDataType = cU;
const x_ = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean", "null"]);
function lU(e, t) {
  return t ? e.filter((r) => x_.has(r) || t === "array" && r === "array") : [];
}
function uU(e, t, r) {
  const { gen: n, data: i, opts: s } = e, o = n.let("dataType", (0, pe._)`typeof ${i}`), a = n.let("coerced", (0, pe._)`undefined`);
  s.coerceTypes === "array" && n.if((0, pe._)`${o} == 'object' && Array.isArray(${i}) && ${i}.length == 1`, () => n.assign(i, (0, pe._)`${i}[0]`).assign(o, (0, pe._)`typeof ${i}`).if(fd(t, i, s.strictNumbers), () => n.assign(a, i))), n.if((0, pe._)`${a} !== undefined`);
  for (const u of r)
    (x_.has(u) || u === "array" && s.coerceTypes === "array") && c(u);
  n.else(), dd(e), n.endIf(), n.if((0, pe._)`${a} !== undefined`, () => {
    n.assign(i, a), fU(e, a);
  });
  function c(u) {
    switch (u) {
      case "string":
        n.elseIf((0, pe._)`${o} == "number" || ${o} == "boolean"`).assign(a, (0, pe._)`"" + ${i}`).elseIf((0, pe._)`${i} === null`).assign(a, (0, pe._)`""`);
        return;
      case "number":
        n.elseIf((0, pe._)`${o} == "boolean" || ${i} === null
              || (${o} == "string" && ${i} && ${i} == +${i})`).assign(a, (0, pe._)`+${i}`);
        return;
      case "integer":
        n.elseIf((0, pe._)`${o} === "boolean" || ${i} === null
              || (${o} === "string" && ${i} && ${i} == +${i} && !(${i} % 1))`).assign(a, (0, pe._)`+${i}`);
        return;
      case "boolean":
        n.elseIf((0, pe._)`${i} === "false" || ${i} === 0 || ${i} === null`).assign(a, !1).elseIf((0, pe._)`${i} === "true" || ${i} === 1`).assign(a, !0);
        return;
      case "null":
        n.elseIf((0, pe._)`${i} === "" || ${i} === 0 || ${i} === false`), n.assign(a, null);
        return;
      case "array":
        n.elseIf((0, pe._)`${o} === "string" || ${o} === "number"
              || ${o} === "boolean" || ${i} === null`).assign(a, (0, pe._)`[${i}]`);
    }
  }
}
function fU({ gen: e, parentData: t, parentDataProperty: r }, n) {
  e.if((0, pe._)`${t} !== undefined`, () => e.assign((0, pe._)`${t}[${r}]`, n));
}
function yu(e, t, r, n = Ni.Correct) {
  const i = n === Ni.Correct ? pe.operators.EQ : pe.operators.NEQ;
  let s;
  switch (e) {
    case "null":
      return (0, pe._)`${t} ${i} null`;
    case "array":
      s = (0, pe._)`Array.isArray(${t})`;
      break;
    case "object":
      s = (0, pe._)`${t} && typeof ${t} == "object" && !Array.isArray(${t})`;
      break;
    case "integer":
      s = o((0, pe._)`!(${t} % 1) && !isNaN(${t})`);
      break;
    case "number":
      s = o();
      break;
    default:
      return (0, pe._)`typeof ${t} ${i} ${e}`;
  }
  return n === Ni.Correct ? s : (0, pe.not)(s);
  function o(a = pe.nil) {
    return (0, pe.and)((0, pe._)`typeof ${t} == "number"`, a, r ? (0, pe._)`isFinite(${t})` : pe.nil);
  }
}
Ge.checkDataType = yu;
function fd(e, t, r, n) {
  if (e.length === 1)
    return yu(e[0], t, r, n);
  let i;
  const s = (0, M_.toHash)(e);
  if (s.array && s.object) {
    const o = (0, pe._)`typeof ${t} != "object"`;
    i = s.null ? o : (0, pe._)`!${t} || ${o}`, delete s.null, delete s.array, delete s.object;
  } else
    i = pe.nil;
  s.number && delete s.integer;
  for (const o in s)
    i = (0, pe.and)(i, yu(o, t, r, n));
  return i;
}
Ge.checkDataTypes = fd;
const dU = {
  message: ({ schema: e }) => `must be ${e}`,
  params: ({ schema: e, schemaValue: t }) => typeof e == "string" ? (0, pe._)`{type: ${e}}` : (0, pe._)`{type: ${t}}`
};
function dd(e) {
  const t = hU(e);
  (0, oU.reportError)(t, dU);
}
Ge.reportTypeError = dd;
function hU(e) {
  const { gen: t, data: r, schema: n } = e, i = (0, M_.schemaRefOrVal)(e, n, "type");
  return {
    gen: t,
    keyword: "type",
    data: r,
    schema: n.type,
    schemaCode: i,
    schemaValue: i,
    parentSchema: n,
    params: {},
    it: e
  };
}
var kc = {};
Object.defineProperty(kc, "__esModule", { value: !0 });
kc.assignDefaults = void 0;
const li = ge, pU = te;
function mU(e, t) {
  const { properties: r, items: n } = e.schema;
  if (t === "object" && r)
    for (const i in r)
      wy(e, i, r[i].default);
  else t === "array" && Array.isArray(n) && n.forEach((i, s) => wy(e, s, i.default));
}
kc.assignDefaults = mU;
function wy(e, t, r) {
  const { gen: n, compositeRule: i, data: s, opts: o } = e;
  if (r === void 0)
    return;
  const a = (0, li._)`${s}${(0, li.getProperty)(t)}`;
  if (i) {
    (0, pU.checkStrictMode)(e, `default is ignored for: ${a}`);
    return;
  }
  let c = (0, li._)`${a} === undefined`;
  o.useDefaults === "empty" && (c = (0, li._)`${c} || ${a} === null || ${a} === ""`), n.if(c, (0, li._)`${a} = ${(0, li.stringify)(r)}`);
}
var fr = {}, _e = {};
Object.defineProperty(_e, "__esModule", { value: !0 });
_e.validateUnion = _e.validateArray = _e.usePattern = _e.callValidateCode = _e.schemaProperties = _e.allSchemaProperties = _e.noPropertyInData = _e.propertyInData = _e.isOwnProperty = _e.hasPropFunc = _e.reportMissingProp = _e.checkMissingProp = _e.checkReportMissingProp = void 0;
const Ie = ge, hd = te, zr = mr, yU = te;
function gU(e, t) {
  const { gen: r, data: n, it: i } = e;
  r.if(md(r, n, t, i.opts.ownProperties), () => {
    e.setParams({ missingProperty: (0, Ie._)`${t}` }, !0), e.error();
  });
}
_e.checkReportMissingProp = gU;
function vU({ gen: e, data: t, it: { opts: r } }, n, i) {
  return (0, Ie.or)(...n.map((s) => (0, Ie.and)(md(e, t, s, r.ownProperties), (0, Ie._)`${i} = ${s}`)));
}
_e.checkMissingProp = vU;
function _U(e, t) {
  e.setParams({ missingProperty: t }, !0), e.error();
}
_e.reportMissingProp = _U;
function q_(e) {
  return e.scopeValue("func", {
    // eslint-disable-next-line @typescript-eslint/unbound-method
    ref: Object.prototype.hasOwnProperty,
    code: (0, Ie._)`Object.prototype.hasOwnProperty`
  });
}
_e.hasPropFunc = q_;
function pd(e, t, r) {
  return (0, Ie._)`${q_(e)}.call(${t}, ${r})`;
}
_e.isOwnProperty = pd;
function $U(e, t, r, n) {
  const i = (0, Ie._)`${t}${(0, Ie.getProperty)(r)} !== undefined`;
  return n ? (0, Ie._)`${i} && ${pd(e, t, r)}` : i;
}
_e.propertyInData = $U;
function md(e, t, r, n) {
  const i = (0, Ie._)`${t}${(0, Ie.getProperty)(r)} === undefined`;
  return n ? (0, Ie.or)(i, (0, Ie.not)(pd(e, t, r))) : i;
}
_e.noPropertyInData = md;
function B_(e) {
  return e ? Object.keys(e).filter((t) => t !== "__proto__") : [];
}
_e.allSchemaProperties = B_;
function wU(e, t) {
  return B_(t).filter((r) => !(0, hd.alwaysValidSchema)(e, t[r]));
}
_e.schemaProperties = wU;
function EU({ schemaCode: e, data: t, it: { gen: r, topSchemaRef: n, schemaPath: i, errorPath: s }, it: o }, a, c, u) {
  const l = u ? (0, Ie._)`${e}, ${t}, ${n}${i}` : t, f = [
    [zr.default.instancePath, (0, Ie.strConcat)(zr.default.instancePath, s)],
    [zr.default.parentData, o.parentData],
    [zr.default.parentDataProperty, o.parentDataProperty],
    [zr.default.rootData, zr.default.rootData]
  ];
  o.opts.dynamicRef && f.push([zr.default.dynamicAnchors, zr.default.dynamicAnchors]);
  const h = (0, Ie._)`${l}, ${r.object(...f)}`;
  return c !== Ie.nil ? (0, Ie._)`${a}.call(${c}, ${h})` : (0, Ie._)`${a}(${h})`;
}
_e.callValidateCode = EU;
const SU = (0, Ie._)`new RegExp`;
function bU({ gen: e, it: { opts: t } }, r) {
  const n = t.unicodeRegExp ? "u" : "", { regExp: i } = t.code, s = i(r, n);
  return e.scopeValue("pattern", {
    key: s.toString(),
    ref: s,
    code: (0, Ie._)`${i.code === "new RegExp" ? SU : (0, yU.useFunc)(e, i)}(${r}, ${n})`
  });
}
_e.usePattern = bU;
function PU(e) {
  const { gen: t, data: r, keyword: n, it: i } = e, s = t.name("valid");
  if (i.allErrors) {
    const a = t.let("valid", !0);
    return o(() => t.assign(a, !1)), a;
  }
  return t.var(s, !0), o(() => t.break()), s;
  function o(a) {
    const c = t.const("len", (0, Ie._)`${r}.length`);
    t.forRange("i", 0, c, (u) => {
      e.subschema({
        keyword: n,
        dataProp: u,
        dataPropType: hd.Type.Num
      }, s), t.if((0, Ie.not)(s), a);
    });
  }
}
_e.validateArray = PU;
function TU(e) {
  const { gen: t, schema: r, keyword: n, it: i } = e;
  if (!Array.isArray(r))
    throw new Error("ajv implementation error");
  if (r.some((c) => (0, hd.alwaysValidSchema)(i, c)) && !i.opts.unevaluated)
    return;
  const o = t.let("valid", !1), a = t.name("_valid");
  t.block(() => r.forEach((c, u) => {
    const l = e.subschema({
      keyword: n,
      schemaProp: u,
      compositeRule: !0
    }, a);
    t.assign(o, (0, Ie._)`${o} || ${a}`), e.mergeValidEvaluated(l, a) || t.if((0, Ie.not)(o));
  })), e.result(o, () => e.reset(), () => e.error(!0));
}
_e.validateUnion = TU;
Object.defineProperty(fr, "__esModule", { value: !0 });
fr.validateKeywordUsage = fr.validSchemaType = fr.funcKeywordCode = fr.macroKeywordCode = void 0;
const vt = ge, Un = mr, AU = _e, NU = _o;
function OU(e, t) {
  const { gen: r, keyword: n, schema: i, parentSchema: s, it: o } = e, a = t.macro.call(o.self, i, s, o), c = V_(r, n, a);
  o.opts.validateSchema !== !1 && o.self.validateSchema(a, !0);
  const u = r.name("valid");
  e.subschema({
    schema: a,
    schemaPath: vt.nil,
    errSchemaPath: `${o.errSchemaPath}/${n}`,
    topSchemaRef: c,
    compositeRule: !0
  }, u), e.pass(u, () => e.error(!0));
}
fr.macroKeywordCode = OU;
function RU(e, t) {
  var r;
  const { gen: n, keyword: i, schema: s, parentSchema: o, $data: a, it: c } = e;
  IU(c, t);
  const u = !a && t.compile ? t.compile.call(c.self, s, o, c) : t.validate, l = V_(n, i, u), f = n.let("valid");
  e.block$data(f, h), e.ok((r = t.valid) !== null && r !== void 0 ? r : f);
  function h() {
    if (t.errors === !1)
      _(), t.modifying && Ey(e), v(() => e.error());
    else {
      const m = t.async ? p() : y();
      t.modifying && Ey(e), v(() => CU(e, m));
    }
  }
  function p() {
    const m = n.let("ruleErrs", null);
    return n.try(() => _((0, vt._)`await `), (w) => n.assign(f, !1).if((0, vt._)`${w} instanceof ${c.ValidationError}`, () => n.assign(m, (0, vt._)`${w}.errors`), () => n.throw(w))), m;
  }
  function y() {
    const m = (0, vt._)`${l}.errors`;
    return n.assign(m, null), _(vt.nil), m;
  }
  function _(m = t.async ? (0, vt._)`await ` : vt.nil) {
    const w = c.opts.passContext ? Un.default.this : Un.default.self, P = !("compile" in t && !a || t.schema === !1);
    n.assign(f, (0, vt._)`${m}${(0, AU.callValidateCode)(e, l, w, P)}`, t.modifying);
  }
  function v(m) {
    var w;
    n.if((0, vt.not)((w = t.valid) !== null && w !== void 0 ? w : f), m);
  }
}
fr.funcKeywordCode = RU;
function Ey(e) {
  const { gen: t, data: r, it: n } = e;
  t.if(n.parentData, () => t.assign(r, (0, vt._)`${n.parentData}[${n.parentDataProperty}]`));
}
function CU(e, t) {
  const { gen: r } = e;
  r.if((0, vt._)`Array.isArray(${t})`, () => {
    r.assign(Un.default.vErrors, (0, vt._)`${Un.default.vErrors} === null ? ${t} : ${Un.default.vErrors}.concat(${t})`).assign(Un.default.errors, (0, vt._)`${Un.default.vErrors}.length`), (0, NU.extendErrors)(e);
  }, () => e.error());
}
function IU({ schemaEnv: e }, t) {
  if (t.async && !e.$async)
    throw new Error("async keyword in sync schema");
}
function V_(e, t, r) {
  if (r === void 0)
    throw new Error(`keyword "${t}" failed to compile`);
  return e.scopeValue("keyword", typeof r == "function" ? { ref: r } : { ref: r, code: (0, vt.stringify)(r) });
}
function kU(e, t, r = !1) {
  return !t.length || t.some((n) => n === "array" ? Array.isArray(e) : n === "object" ? e && typeof e == "object" && !Array.isArray(e) : typeof e == n || r && typeof e > "u");
}
fr.validSchemaType = kU;
function DU({ schema: e, opts: t, self: r, errSchemaPath: n }, i, s) {
  if (Array.isArray(i.keyword) ? !i.keyword.includes(s) : i.keyword !== s)
    throw new Error("ajv implementation error");
  const o = i.dependencies;
  if (o != null && o.some((a) => !Object.prototype.hasOwnProperty.call(e, a)))
    throw new Error(`parent schema must have dependencies of ${s}: ${o.join(",")}`);
  if (i.validateSchema && !i.validateSchema(e[s])) {
    const c = `keyword "${s}" value is invalid at path "${n}": ` + r.errorsText(i.validateSchema.errors);
    if (t.validateSchema === "log")
      r.logger.error(c);
    else
      throw new Error(c);
  }
}
fr.validateKeywordUsage = DU;
var an = {};
Object.defineProperty(an, "__esModule", { value: !0 });
an.extendSubschemaMode = an.extendSubschemaData = an.getSubschema = void 0;
const lr = ge, H_ = te;
function FU(e, { keyword: t, schemaProp: r, schema: n, schemaPath: i, errSchemaPath: s, topSchemaRef: o }) {
  if (t !== void 0 && n !== void 0)
    throw new Error('both "keyword" and "schema" passed, only one allowed');
  if (t !== void 0) {
    const a = e.schema[t];
    return r === void 0 ? {
      schema: a,
      schemaPath: (0, lr._)`${e.schemaPath}${(0, lr.getProperty)(t)}`,
      errSchemaPath: `${e.errSchemaPath}/${t}`
    } : {
      schema: a[r],
      schemaPath: (0, lr._)`${e.schemaPath}${(0, lr.getProperty)(t)}${(0, lr.getProperty)(r)}`,
      errSchemaPath: `${e.errSchemaPath}/${t}/${(0, H_.escapeFragment)(r)}`
    };
  }
  if (n !== void 0) {
    if (i === void 0 || s === void 0 || o === void 0)
      throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
    return {
      schema: n,
      schemaPath: i,
      topSchemaRef: o,
      errSchemaPath: s
    };
  }
  throw new Error('either "keyword" or "schema" must be passed');
}
an.getSubschema = FU;
function jU(e, t, { dataProp: r, dataPropType: n, data: i, dataTypes: s, propertyName: o }) {
  if (i !== void 0 && r !== void 0)
    throw new Error('both "data" and "dataProp" passed, only one allowed');
  const { gen: a } = t;
  if (r !== void 0) {
    const { errorPath: u, dataPathArr: l, opts: f } = t, h = a.let("data", (0, lr._)`${t.data}${(0, lr.getProperty)(r)}`, !0);
    c(h), e.errorPath = (0, lr.str)`${u}${(0, H_.getErrorPath)(r, n, f.jsPropertySyntax)}`, e.parentDataProperty = (0, lr._)`${r}`, e.dataPathArr = [...l, e.parentDataProperty];
  }
  if (i !== void 0) {
    const u = i instanceof lr.Name ? i : a.let("data", i, !0);
    c(u), o !== void 0 && (e.propertyName = o);
  }
  s && (e.dataTypes = s);
  function c(u) {
    e.data = u, e.dataLevel = t.dataLevel + 1, e.dataTypes = [], t.definedProperties = /* @__PURE__ */ new Set(), e.parentData = t.data, e.dataNames = [...t.dataNames, u];
  }
}
an.extendSubschemaData = jU;
function LU(e, { jtdDiscriminator: t, jtdMetadata: r, compositeRule: n, createErrors: i, allErrors: s }) {
  n !== void 0 && (e.compositeRule = n), i !== void 0 && (e.createErrors = i), s !== void 0 && (e.allErrors = s), e.jtdDiscriminator = t, e.jtdMetadata = r;
}
an.extendSubschemaMode = LU;
var nt = {}, G_ = { exports: {} }, sn = G_.exports = function(e, t, r) {
  typeof t == "function" && (r = t, t = {}), r = t.cb || r;
  var n = typeof r == "function" ? r : r.pre || function() {
  }, i = r.post || function() {
  };
  $a(t, n, i, e, "", e);
};
sn.keywords = {
  additionalItems: !0,
  items: !0,
  contains: !0,
  additionalProperties: !0,
  propertyNames: !0,
  not: !0,
  if: !0,
  then: !0,
  else: !0
};
sn.arrayKeywords = {
  items: !0,
  allOf: !0,
  anyOf: !0,
  oneOf: !0
};
sn.propsKeywords = {
  $defs: !0,
  definitions: !0,
  properties: !0,
  patternProperties: !0,
  dependencies: !0
};
sn.skipKeywords = {
  default: !0,
  enum: !0,
  const: !0,
  required: !0,
  maximum: !0,
  minimum: !0,
  exclusiveMaximum: !0,
  exclusiveMinimum: !0,
  multipleOf: !0,
  maxLength: !0,
  minLength: !0,
  pattern: !0,
  format: !0,
  maxItems: !0,
  minItems: !0,
  uniqueItems: !0,
  maxProperties: !0,
  minProperties: !0
};
function $a(e, t, r, n, i, s, o, a, c, u) {
  if (n && typeof n == "object" && !Array.isArray(n)) {
    t(n, i, s, o, a, c, u);
    for (var l in n) {
      var f = n[l];
      if (Array.isArray(f)) {
        if (l in sn.arrayKeywords)
          for (var h = 0; h < f.length; h++)
            $a(e, t, r, f[h], i + "/" + l + "/" + h, s, i, l, n, h);
      } else if (l in sn.propsKeywords) {
        if (f && typeof f == "object")
          for (var p in f)
            $a(e, t, r, f[p], i + "/" + l + "/" + MU(p), s, i, l, n, p);
      } else (l in sn.keywords || e.allKeys && !(l in sn.skipKeywords)) && $a(e, t, r, f, i + "/" + l, s, i, l, n);
    }
    r(n, i, s, o, a, c, u);
  }
}
function MU(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
var UU = G_.exports;
Object.defineProperty(nt, "__esModule", { value: !0 });
nt.getSchemaRefs = nt.resolveUrl = nt.normalizeId = nt._getFullPath = nt.getFullPath = nt.inlineRef = void 0;
const xU = te, qU = bc, BU = UU, VU = /* @__PURE__ */ new Set([
  "type",
  "format",
  "pattern",
  "maxLength",
  "minLength",
  "maxProperties",
  "minProperties",
  "maxItems",
  "minItems",
  "maximum",
  "minimum",
  "uniqueItems",
  "multipleOf",
  "required",
  "enum",
  "const"
]);
function HU(e, t = !0) {
  return typeof e == "boolean" ? !0 : t === !0 ? !gu(e) : t ? z_(e) <= t : !1;
}
nt.inlineRef = HU;
const GU = /* @__PURE__ */ new Set([
  "$ref",
  "$recursiveRef",
  "$recursiveAnchor",
  "$dynamicRef",
  "$dynamicAnchor"
]);
function gu(e) {
  for (const t in e) {
    if (GU.has(t))
      return !0;
    const r = e[t];
    if (Array.isArray(r) && r.some(gu) || typeof r == "object" && gu(r))
      return !0;
  }
  return !1;
}
function z_(e) {
  let t = 0;
  for (const r in e) {
    if (r === "$ref")
      return 1 / 0;
    if (t++, !VU.has(r) && (typeof e[r] == "object" && (0, xU.eachItem)(e[r], (n) => t += z_(n)), t === 1 / 0))
      return 1 / 0;
  }
  return t;
}
function K_(e, t = "", r) {
  r !== !1 && (t = Oi(t));
  const n = e.parse(t);
  return W_(e, n);
}
nt.getFullPath = K_;
function W_(e, t) {
  return e.serialize(t).split("#")[0] + "#";
}
nt._getFullPath = W_;
const zU = /#\/?$/;
function Oi(e) {
  return e ? e.replace(zU, "") : "";
}
nt.normalizeId = Oi;
function KU(e, t, r) {
  return r = Oi(r), e.resolve(t, r);
}
nt.resolveUrl = KU;
const WU = /^[a-z_][-a-z0-9._]*$/i;
function YU(e, t) {
  if (typeof e == "boolean")
    return {};
  const { schemaId: r, uriResolver: n } = this.opts, i = Oi(e[r] || t), s = { "": i }, o = K_(n, i, !1), a = {}, c = /* @__PURE__ */ new Set();
  return BU(e, { allKeys: !0 }, (f, h, p, y) => {
    if (y === void 0)
      return;
    const _ = o + h;
    let v = s[y];
    typeof f[r] == "string" && (v = m.call(this, f[r])), w.call(this, f.$anchor), w.call(this, f.$dynamicAnchor), s[h] = v;
    function m(P) {
      const C = this.opts.uriResolver.resolve;
      if (P = Oi(v ? C(v, P) : P), c.has(P))
        throw l(P);
      c.add(P);
      let L = this.refs[P];
      return typeof L == "string" && (L = this.refs[L]), typeof L == "object" ? u(f, L.schema, P) : P !== Oi(_) && (P[0] === "#" ? (u(f, a[P], P), a[P] = f) : this.refs[P] = _), P;
    }
    function w(P) {
      if (typeof P == "string") {
        if (!WU.test(P))
          throw new Error(`invalid anchor "${P}"`);
        m.call(this, `#${P}`);
      }
    }
  }), a;
  function u(f, h, p) {
    if (h !== void 0 && !qU(f, h))
      throw l(p);
  }
  function l(f) {
    return new Error(`reference "${f}" resolves to more than one schema`);
  }
}
nt.getSchemaRefs = YU;
Object.defineProperty(tr, "__esModule", { value: !0 });
tr.getData = tr.KeywordCxt = tr.validateFunctionCode = void 0;
const Y_ = ji, Sy = Ge, yd = Or, Ha = Ge, JU = kc, As = fr, Dl = an, se = ge, le = mr, XU = nt, Rr = te, ls = _o;
function QU(e) {
  if (Q_(e) && (Z_(e), X_(e))) {
    tx(e);
    return;
  }
  J_(e, () => (0, Y_.topBoolOrEmptySchema)(e));
}
tr.validateFunctionCode = QU;
function J_({ gen: e, validateName: t, schema: r, schemaEnv: n, opts: i }, s) {
  i.code.es5 ? e.func(t, (0, se._)`${le.default.data}, ${le.default.valCxt}`, n.$async, () => {
    e.code((0, se._)`"use strict"; ${by(r, i)}`), ex(e, i), e.code(s);
  }) : e.func(t, (0, se._)`${le.default.data}, ${ZU(i)}`, n.$async, () => e.code(by(r, i)).code(s));
}
function ZU(e) {
  return (0, se._)`{${le.default.instancePath}="", ${le.default.parentData}, ${le.default.parentDataProperty}, ${le.default.rootData}=${le.default.data}${e.dynamicRef ? (0, se._)`, ${le.default.dynamicAnchors}={}` : se.nil}}={}`;
}
function ex(e, t) {
  e.if(le.default.valCxt, () => {
    e.var(le.default.instancePath, (0, se._)`${le.default.valCxt}.${le.default.instancePath}`), e.var(le.default.parentData, (0, se._)`${le.default.valCxt}.${le.default.parentData}`), e.var(le.default.parentDataProperty, (0, se._)`${le.default.valCxt}.${le.default.parentDataProperty}`), e.var(le.default.rootData, (0, se._)`${le.default.valCxt}.${le.default.rootData}`), t.dynamicRef && e.var(le.default.dynamicAnchors, (0, se._)`${le.default.valCxt}.${le.default.dynamicAnchors}`);
  }, () => {
    e.var(le.default.instancePath, (0, se._)`""`), e.var(le.default.parentData, (0, se._)`undefined`), e.var(le.default.parentDataProperty, (0, se._)`undefined`), e.var(le.default.rootData, le.default.data), t.dynamicRef && e.var(le.default.dynamicAnchors, (0, se._)`{}`);
  });
}
function tx(e) {
  const { schema: t, opts: r, gen: n } = e;
  J_(e, () => {
    r.$comment && t.$comment && t$(e), ox(e), n.let(le.default.vErrors, null), n.let(le.default.errors, 0), r.unevaluated && rx(e), e$(e), lx(e);
  });
}
function rx(e) {
  const { gen: t, validateName: r } = e;
  e.evaluated = t.const("evaluated", (0, se._)`${r}.evaluated`), t.if((0, se._)`${e.evaluated}.dynamicProps`, () => t.assign((0, se._)`${e.evaluated}.props`, (0, se._)`undefined`)), t.if((0, se._)`${e.evaluated}.dynamicItems`, () => t.assign((0, se._)`${e.evaluated}.items`, (0, se._)`undefined`));
}
function by(e, t) {
  const r = typeof e == "object" && e[t.schemaId];
  return r && (t.code.source || t.code.process) ? (0, se._)`/*# sourceURL=${r} */` : se.nil;
}
function nx(e, t) {
  if (Q_(e) && (Z_(e), X_(e))) {
    ix(e, t);
    return;
  }
  (0, Y_.boolOrEmptySchema)(e, t);
}
function X_({ schema: e, self: t }) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (t.RULES.all[r])
      return !0;
  return !1;
}
function Q_(e) {
  return typeof e.schema != "boolean";
}
function ix(e, t) {
  const { schema: r, gen: n, opts: i } = e;
  i.$comment && r.$comment && t$(e), ax(e), cx(e);
  const s = n.const("_errs", le.default.errors);
  e$(e, s), n.var(t, (0, se._)`${s} === ${le.default.errors}`);
}
function Z_(e) {
  (0, Rr.checkUnknownRules)(e), sx(e);
}
function e$(e, t) {
  if (e.opts.jtd)
    return Py(e, [], !1, t);
  const r = (0, Sy.getSchemaTypes)(e.schema), n = (0, Sy.coerceAndCheckDataType)(e, r);
  Py(e, r, !n, t);
}
function sx(e) {
  const { schema: t, errSchemaPath: r, opts: n, self: i } = e;
  t.$ref && n.ignoreKeywordsWithRef && (0, Rr.schemaHasRulesButRef)(t, i.RULES) && i.logger.warn(`$ref: keywords ignored in schema at path "${r}"`);
}
function ox(e) {
  const { schema: t, opts: r } = e;
  t.default !== void 0 && r.useDefaults && r.strictSchema && (0, Rr.checkStrictMode)(e, "default is ignored in the schema root");
}
function ax(e) {
  const t = e.schema[e.opts.schemaId];
  t && (e.baseId = (0, XU.resolveUrl)(e.opts.uriResolver, e.baseId, t));
}
function cx(e) {
  if (e.schema.$async && !e.schemaEnv.$async)
    throw new Error("async schema in sync schema");
}
function t$({ gen: e, schemaEnv: t, schema: r, errSchemaPath: n, opts: i }) {
  const s = r.$comment;
  if (i.$comment === !0)
    e.code((0, se._)`${le.default.self}.logger.log(${s})`);
  else if (typeof i.$comment == "function") {
    const o = (0, se.str)`${n}/$comment`, a = e.scopeValue("root", { ref: t.root });
    e.code((0, se._)`${le.default.self}.opts.$comment(${s}, ${o}, ${a}.schema)`);
  }
}
function lx(e) {
  const { gen: t, schemaEnv: r, validateName: n, ValidationError: i, opts: s } = e;
  r.$async ? t.if((0, se._)`${le.default.errors} === 0`, () => t.return(le.default.data), () => t.throw((0, se._)`new ${i}(${le.default.vErrors})`)) : (t.assign((0, se._)`${n}.errors`, le.default.vErrors), s.unevaluated && ux(e), t.return((0, se._)`${le.default.errors} === 0`));
}
function ux({ gen: e, evaluated: t, props: r, items: n }) {
  r instanceof se.Name && e.assign((0, se._)`${t}.props`, r), n instanceof se.Name && e.assign((0, se._)`${t}.items`, n);
}
function Py(e, t, r, n) {
  const { gen: i, schema: s, data: o, allErrors: a, opts: c, self: u } = e, { RULES: l } = u;
  if (s.$ref && (c.ignoreKeywordsWithRef || !(0, Rr.schemaHasRulesButRef)(s, l))) {
    i.block(() => i$(e, "$ref", l.all.$ref.definition));
    return;
  }
  c.jtd || fx(e, t), i.block(() => {
    for (const h of l.rules)
      f(h);
    f(l.post);
  });
  function f(h) {
    (0, yd.shouldUseGroup)(s, h) && (h.type ? (i.if((0, Ha.checkDataType)(h.type, o, c.strictNumbers)), Ty(e, h), t.length === 1 && t[0] === h.type && r && (i.else(), (0, Ha.reportTypeError)(e)), i.endIf()) : Ty(e, h), a || i.if((0, se._)`${le.default.errors} === ${n || 0}`));
  }
}
function Ty(e, t) {
  const { gen: r, schema: n, opts: { useDefaults: i } } = e;
  i && (0, JU.assignDefaults)(e, t.type), r.block(() => {
    for (const s of t.rules)
      (0, yd.shouldUseRule)(n, s) && i$(e, s.keyword, s.definition, t.type);
  });
}
function fx(e, t) {
  e.schemaEnv.meta || !e.opts.strictTypes || (dx(e, t), e.opts.allowUnionTypes || hx(e, t), px(e, e.dataTypes));
}
function dx(e, t) {
  if (t.length) {
    if (!e.dataTypes.length) {
      e.dataTypes = t;
      return;
    }
    t.forEach((r) => {
      r$(e.dataTypes, r) || gd(e, `type "${r}" not allowed by context "${e.dataTypes.join(",")}"`);
    }), yx(e, t);
  }
}
function hx(e, t) {
  t.length > 1 && !(t.length === 2 && t.includes("null")) && gd(e, "use allowUnionTypes to allow union type keyword");
}
function px(e, t) {
  const r = e.self.RULES.all;
  for (const n in r) {
    const i = r[n];
    if (typeof i == "object" && (0, yd.shouldUseRule)(e.schema, i)) {
      const { type: s } = i.definition;
      s.length && !s.some((o) => mx(t, o)) && gd(e, `missing type "${s.join(",")}" for keyword "${n}"`);
    }
  }
}
function mx(e, t) {
  return e.includes(t) || t === "number" && e.includes("integer");
}
function r$(e, t) {
  return e.includes(t) || t === "integer" && e.includes("number");
}
function yx(e, t) {
  const r = [];
  for (const n of e.dataTypes)
    r$(t, n) ? r.push(n) : t.includes("integer") && n === "number" && r.push("integer");
  e.dataTypes = r;
}
function gd(e, t) {
  const r = e.schemaEnv.baseId + e.errSchemaPath;
  t += ` at "${r}" (strictTypes)`, (0, Rr.checkStrictMode)(e, t, e.opts.strictTypes);
}
class n$ {
  constructor(t, r, n) {
    if ((0, As.validateKeywordUsage)(t, r, n), this.gen = t.gen, this.allErrors = t.allErrors, this.keyword = n, this.data = t.data, this.schema = t.schema[n], this.$data = r.$data && t.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, Rr.schemaRefOrVal)(t, this.schema, n, this.$data), this.schemaType = r.schemaType, this.parentSchema = t.schema, this.params = {}, this.it = t, this.def = r, this.$data)
      this.schemaCode = t.gen.const("vSchema", s$(this.$data, t));
    else if (this.schemaCode = this.schemaValue, !(0, As.validSchemaType)(this.schema, r.schemaType, r.allowUndefined))
      throw new Error(`${n} value must be ${JSON.stringify(r.schemaType)}`);
    ("code" in r ? r.trackErrors : r.errors !== !1) && (this.errsCount = t.gen.const("_errs", le.default.errors));
  }
  result(t, r, n) {
    this.failResult((0, se.not)(t), r, n);
  }
  failResult(t, r, n) {
    this.gen.if(t), n ? n() : this.error(), r ? (this.gen.else(), r(), this.allErrors && this.gen.endIf()) : this.allErrors ? this.gen.endIf() : this.gen.else();
  }
  pass(t, r) {
    this.failResult((0, se.not)(t), void 0, r);
  }
  fail(t) {
    if (t === void 0) {
      this.error(), this.allErrors || this.gen.if(!1);
      return;
    }
    this.gen.if(t), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else();
  }
  fail$data(t) {
    if (!this.$data)
      return this.fail(t);
    const { schemaCode: r } = this;
    this.fail((0, se._)`${r} !== undefined && (${(0, se.or)(this.invalid$data(), t)})`);
  }
  error(t, r, n) {
    if (r) {
      this.setParams(r), this._error(t, n), this.setParams({});
      return;
    }
    this._error(t, n);
  }
  _error(t, r) {
    (t ? ls.reportExtraError : ls.reportError)(this, this.def.error, r);
  }
  $dataError() {
    (0, ls.reportError)(this, this.def.$dataError || ls.keyword$DataError);
  }
  reset() {
    if (this.errsCount === void 0)
      throw new Error('add "trackErrors" to keyword definition');
    (0, ls.resetErrorsCount)(this.gen, this.errsCount);
  }
  ok(t) {
    this.allErrors || this.gen.if(t);
  }
  setParams(t, r) {
    r ? Object.assign(this.params, t) : this.params = t;
  }
  block$data(t, r, n = se.nil) {
    this.gen.block(() => {
      this.check$data(t, n), r();
    });
  }
  check$data(t = se.nil, r = se.nil) {
    if (!this.$data)
      return;
    const { gen: n, schemaCode: i, schemaType: s, def: o } = this;
    n.if((0, se.or)((0, se._)`${i} === undefined`, r)), t !== se.nil && n.assign(t, !0), (s.length || o.validateSchema) && (n.elseIf(this.invalid$data()), this.$dataError(), t !== se.nil && n.assign(t, !1)), n.else();
  }
  invalid$data() {
    const { gen: t, schemaCode: r, schemaType: n, def: i, it: s } = this;
    return (0, se.or)(o(), a());
    function o() {
      if (n.length) {
        if (!(r instanceof se.Name))
          throw new Error("ajv implementation error");
        const c = Array.isArray(n) ? n : [n];
        return (0, se._)`${(0, Ha.checkDataTypes)(c, r, s.opts.strictNumbers, Ha.DataType.Wrong)}`;
      }
      return se.nil;
    }
    function a() {
      if (i.validateSchema) {
        const c = t.scopeValue("validate$data", { ref: i.validateSchema });
        return (0, se._)`!${c}(${r})`;
      }
      return se.nil;
    }
  }
  subschema(t, r) {
    const n = (0, Dl.getSubschema)(this.it, t);
    (0, Dl.extendSubschemaData)(n, this.it, t), (0, Dl.extendSubschemaMode)(n, t);
    const i = { ...this.it, ...n, items: void 0, props: void 0 };
    return nx(i, r), i;
  }
  mergeEvaluated(t, r) {
    const { it: n, gen: i } = this;
    n.opts.unevaluated && (n.props !== !0 && t.props !== void 0 && (n.props = Rr.mergeEvaluated.props(i, t.props, n.props, r)), n.items !== !0 && t.items !== void 0 && (n.items = Rr.mergeEvaluated.items(i, t.items, n.items, r)));
  }
  mergeValidEvaluated(t, r) {
    const { it: n, gen: i } = this;
    if (n.opts.unevaluated && (n.props !== !0 || n.items !== !0))
      return i.if(r, () => this.mergeEvaluated(t, se.Name)), !0;
  }
}
tr.KeywordCxt = n$;
function i$(e, t, r, n) {
  const i = new n$(e, r, t);
  "code" in r ? r.code(i, n) : i.$data && r.validate ? (0, As.funcKeywordCode)(i, r) : "macro" in r ? (0, As.macroKeywordCode)(i, r) : (r.compile || r.validate) && (0, As.funcKeywordCode)(i, r);
}
const gx = /^\/(?:[^~]|~0|~1)*$/, vx = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
function s$(e, { dataLevel: t, dataNames: r, dataPathArr: n }) {
  let i, s;
  if (e === "")
    return le.default.rootData;
  if (e[0] === "/") {
    if (!gx.test(e))
      throw new Error(`Invalid JSON-pointer: ${e}`);
    i = e, s = le.default.rootData;
  } else {
    const u = vx.exec(e);
    if (!u)
      throw new Error(`Invalid JSON-pointer: ${e}`);
    const l = +u[1];
    if (i = u[2], i === "#") {
      if (l >= t)
        throw new Error(c("property/index", l));
      return n[t - l];
    }
    if (l > t)
      throw new Error(c("data", l));
    if (s = r[t - l], !i)
      return s;
  }
  let o = s;
  const a = i.split("/");
  for (const u of a)
    u && (s = (0, se._)`${s}${(0, se.getProperty)((0, Rr.unescapeJsonPointer)(u))}`, o = (0, se._)`${o} && ${s}`);
  return o;
  function c(u, l) {
    return `Cannot access ${u} ${l} levels up, current level is ${t}`;
  }
}
tr.getData = s$;
var ra = {}, Ay;
function vd() {
  if (Ay) return ra;
  Ay = 1, Object.defineProperty(ra, "__esModule", { value: !0 });
  class e extends Error {
    constructor(r) {
      super("validation failed"), this.errors = r, this.ajv = this.validation = !0;
    }
  }
  return ra.default = e, ra;
}
var na = {}, Ny;
function Dc() {
  if (Ny) return na;
  Ny = 1, Object.defineProperty(na, "__esModule", { value: !0 });
  const e = nt;
  class t extends Error {
    constructor(n, i, s, o) {
      super(o || `can't resolve reference ${s} from id ${i}`), this.missingRef = (0, e.resolveUrl)(n, i, s), this.missingSchema = (0, e.normalizeId)((0, e.getFullPath)(n, this.missingRef));
    }
  }
  return na.default = t, na;
}
var Ct = {};
Object.defineProperty(Ct, "__esModule", { value: !0 });
Ct.resolveSchema = Ct.getCompilingSchema = Ct.resolveRef = Ct.compileSchema = Ct.SchemaEnv = void 0;
const Yt = ge, _x = vd(), Rn = mr, er = nt, Oy = te, $x = tr;
class Fc {
  constructor(t) {
    var r;
    this.refs = {}, this.dynamicAnchors = {};
    let n;
    typeof t.schema == "object" && (n = t.schema), this.schema = t.schema, this.schemaId = t.schemaId, this.root = t.root || this, this.baseId = (r = t.baseId) !== null && r !== void 0 ? r : (0, er.normalizeId)(n == null ? void 0 : n[t.schemaId || "$id"]), this.schemaPath = t.schemaPath, this.localRefs = t.localRefs, this.meta = t.meta, this.$async = n == null ? void 0 : n.$async, this.refs = {};
  }
}
Ct.SchemaEnv = Fc;
function _d(e) {
  const t = o$.call(this, e);
  if (t)
    return t;
  const r = (0, er.getFullPath)(this.opts.uriResolver, e.root.baseId), { es5: n, lines: i } = this.opts.code, { ownProperties: s } = this.opts, o = new Yt.CodeGen(this.scope, { es5: n, lines: i, ownProperties: s });
  let a;
  e.$async && (a = o.scopeValue("Error", {
    ref: _x.default,
    code: (0, Yt._)`require("ajv/dist/runtime/validation_error").default`
  }));
  const c = o.scopeName("validate");
  e.validateName = c;
  const u = {
    gen: o,
    allErrors: this.opts.allErrors,
    data: Rn.default.data,
    parentData: Rn.default.parentData,
    parentDataProperty: Rn.default.parentDataProperty,
    dataNames: [Rn.default.data],
    dataPathArr: [Yt.nil],
    // TODO can its length be used as dataLevel if nil is removed?
    dataLevel: 0,
    dataTypes: [],
    definedProperties: /* @__PURE__ */ new Set(),
    topSchemaRef: o.scopeValue("schema", this.opts.code.source === !0 ? { ref: e.schema, code: (0, Yt.stringify)(e.schema) } : { ref: e.schema }),
    validateName: c,
    ValidationError: a,
    schema: e.schema,
    schemaEnv: e,
    rootId: r,
    baseId: e.baseId || r,
    schemaPath: Yt.nil,
    errSchemaPath: e.schemaPath || (this.opts.jtd ? "" : "#"),
    errorPath: (0, Yt._)`""`,
    opts: this.opts,
    self: this
  };
  let l;
  try {
    this._compilations.add(e), (0, $x.validateFunctionCode)(u), o.optimize(this.opts.code.optimize);
    const f = o.toString();
    l = `${o.scopeRefs(Rn.default.scope)}return ${f}`, this.opts.code.process && (l = this.opts.code.process(l, e));
    const p = new Function(`${Rn.default.self}`, `${Rn.default.scope}`, l)(this, this.scope.get());
    if (this.scope.value(c, { ref: p }), p.errors = null, p.schema = e.schema, p.schemaEnv = e, e.$async && (p.$async = !0), this.opts.code.source === !0 && (p.source = { validateName: c, validateCode: f, scopeValues: o._values }), this.opts.unevaluated) {
      const { props: y, items: _ } = u;
      p.evaluated = {
        props: y instanceof Yt.Name ? void 0 : y,
        items: _ instanceof Yt.Name ? void 0 : _,
        dynamicProps: y instanceof Yt.Name,
        dynamicItems: _ instanceof Yt.Name
      }, p.source && (p.source.evaluated = (0, Yt.stringify)(p.evaluated));
    }
    return e.validate = p, e;
  } catch (f) {
    throw delete e.validate, delete e.validateName, l && this.logger.error("Error compiling schema, function code:", l), f;
  } finally {
    this._compilations.delete(e);
  }
}
Ct.compileSchema = _d;
function wx(e, t, r) {
  var n;
  r = (0, er.resolveUrl)(this.opts.uriResolver, t, r);
  const i = e.refs[r];
  if (i)
    return i;
  let s = bx.call(this, e, r);
  if (s === void 0) {
    const o = (n = e.localRefs) === null || n === void 0 ? void 0 : n[r], { schemaId: a } = this.opts;
    o && (s = new Fc({ schema: o, schemaId: a, root: e, baseId: t }));
  }
  if (s !== void 0)
    return e.refs[r] = Ex.call(this, s);
}
Ct.resolveRef = wx;
function Ex(e) {
  return (0, er.inlineRef)(e.schema, this.opts.inlineRefs) ? e.schema : e.validate ? e : _d.call(this, e);
}
function o$(e) {
  for (const t of this._compilations)
    if (Sx(t, e))
      return t;
}
Ct.getCompilingSchema = o$;
function Sx(e, t) {
  return e.schema === t.schema && e.root === t.root && e.baseId === t.baseId;
}
function bx(e, t) {
  let r;
  for (; typeof (r = this.refs[t]) == "string"; )
    t = r;
  return r || this.schemas[t] || jc.call(this, e, t);
}
function jc(e, t) {
  const r = this.opts.uriResolver.parse(t), n = (0, er._getFullPath)(this.opts.uriResolver, r);
  let i = (0, er.getFullPath)(this.opts.uriResolver, e.baseId, void 0);
  if (Object.keys(e.schema).length > 0 && n === i)
    return Fl.call(this, r, e);
  const s = (0, er.normalizeId)(n), o = this.refs[s] || this.schemas[s];
  if (typeof o == "string") {
    const a = jc.call(this, e, o);
    return typeof (a == null ? void 0 : a.schema) != "object" ? void 0 : Fl.call(this, r, a);
  }
  if (typeof (o == null ? void 0 : o.schema) == "object") {
    if (o.validate || _d.call(this, o), s === (0, er.normalizeId)(t)) {
      const { schema: a } = o, { schemaId: c } = this.opts, u = a[c];
      return u && (i = (0, er.resolveUrl)(this.opts.uriResolver, i, u)), new Fc({ schema: a, schemaId: c, root: e, baseId: i });
    }
    return Fl.call(this, r, o);
  }
}
Ct.resolveSchema = jc;
const Px = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "enum",
  "dependencies",
  "definitions"
]);
function Fl(e, { baseId: t, schema: r, root: n }) {
  var i;
  if (((i = e.fragment) === null || i === void 0 ? void 0 : i[0]) !== "/")
    return;
  for (const a of e.fragment.slice(1).split("/")) {
    if (typeof r == "boolean")
      return;
    const c = r[(0, Oy.unescapeFragment)(a)];
    if (c === void 0)
      return;
    r = c;
    const u = typeof r == "object" && r[this.opts.schemaId];
    !Px.has(a) && u && (t = (0, er.resolveUrl)(this.opts.uriResolver, t, u));
  }
  let s;
  if (typeof r != "boolean" && r.$ref && !(0, Oy.schemaHasRulesButRef)(r, this.RULES)) {
    const a = (0, er.resolveUrl)(this.opts.uriResolver, t, r.$ref);
    s = jc.call(this, n, a);
  }
  const { schemaId: o } = this.opts;
  if (s = s || new Fc({ schema: r, schemaId: o, root: n, baseId: t }), s.schema !== s.root.schema)
    return s;
}
const Tx = "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#", Ax = "Meta-schema for $data reference (JSON AnySchema extension proposal)", Nx = "object", Ox = [
  "$data"
], Rx = {
  $data: {
    type: "string",
    anyOf: [
      {
        format: "relative-json-pointer"
      },
      {
        format: "json-pointer"
      }
    ]
  }
}, Cx = !1, Ix = {
  $id: Tx,
  description: Ax,
  type: Nx,
  required: Ox,
  properties: Rx,
  additionalProperties: Cx
};
var $d = {};
Object.defineProperty($d, "__esModule", { value: !0 });
const a$ = y_;
a$.code = 'require("ajv/dist/runtime/uri").default';
$d.default = a$;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.CodeGen = e.Name = e.nil = e.stringify = e.str = e._ = e.KeywordCxt = void 0;
  var t = tr;
  Object.defineProperty(e, "KeywordCxt", { enumerable: !0, get: function() {
    return t.KeywordCxt;
  } });
  var r = ge;
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return r._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return r.str;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return r.stringify;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return r.nil;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return r.Name;
  } }), Object.defineProperty(e, "CodeGen", { enumerable: !0, get: function() {
    return r.CodeGen;
  } });
  const n = vd(), i = Dc(), s = Wn, o = Ct, a = ge, c = nt, u = Ge, l = te, f = Ix, h = $d, p = (k, S) => new RegExp(k, S);
  p.code = "new RegExp";
  const y = ["removeAdditional", "useDefaults", "coerceTypes"], _ = /* @__PURE__ */ new Set([
    "validate",
    "serialize",
    "parse",
    "wrapper",
    "root",
    "schema",
    "keyword",
    "pattern",
    "formats",
    "validate$data",
    "func",
    "obj",
    "Error"
  ]), v = {
    errorDataPath: "",
    format: "`validateFormats: false` can be used instead.",
    nullable: '"nullable" keyword is supported by default.',
    jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
    extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
    missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
    processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
    sourceCode: "Use option `code: {source: true}`",
    strictDefaults: "It is default now, see option `strict`.",
    strictKeywords: "It is default now, see option `strict`.",
    uniqueItems: '"uniqueItems" keyword is always validated.',
    unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
    cache: "Map is used as cache, schema object as key.",
    serialize: "Map is used as cache, schema object as key.",
    ajvErrors: "It is default now."
  }, m = {
    ignoreKeywordsWithRef: "",
    jsPropertySyntax: "",
    unicode: '"minLength"/"maxLength" account for unicode characters by default.'
  }, w = 200;
  function P(k) {
    var S, N, b, d, $, A, E, g, j, O, I, D, x, H, X, ae, fe, Pe, Me, De, Te, mt, We, yr, gr;
    const Dt = k.strict, xt = (S = k.code) === null || S === void 0 ? void 0 : S.optimize, vr = xt === !0 || xt === void 0 ? 1 : xt || 0, jr = (b = (N = k.code) === null || N === void 0 ? void 0 : N.regExp) !== null && b !== void 0 ? b : p, Nt = (d = k.uriResolver) !== null && d !== void 0 ? d : h.default;
    return {
      strictSchema: (A = ($ = k.strictSchema) !== null && $ !== void 0 ? $ : Dt) !== null && A !== void 0 ? A : !0,
      strictNumbers: (g = (E = k.strictNumbers) !== null && E !== void 0 ? E : Dt) !== null && g !== void 0 ? g : !0,
      strictTypes: (O = (j = k.strictTypes) !== null && j !== void 0 ? j : Dt) !== null && O !== void 0 ? O : "log",
      strictTuples: (D = (I = k.strictTuples) !== null && I !== void 0 ? I : Dt) !== null && D !== void 0 ? D : "log",
      strictRequired: (H = (x = k.strictRequired) !== null && x !== void 0 ? x : Dt) !== null && H !== void 0 ? H : !1,
      code: k.code ? { ...k.code, optimize: vr, regExp: jr } : { optimize: vr, regExp: jr },
      loopRequired: (X = k.loopRequired) !== null && X !== void 0 ? X : w,
      loopEnum: (ae = k.loopEnum) !== null && ae !== void 0 ? ae : w,
      meta: (fe = k.meta) !== null && fe !== void 0 ? fe : !0,
      messages: (Pe = k.messages) !== null && Pe !== void 0 ? Pe : !0,
      inlineRefs: (Me = k.inlineRefs) !== null && Me !== void 0 ? Me : !0,
      schemaId: (De = k.schemaId) !== null && De !== void 0 ? De : "$id",
      addUsedSchema: (Te = k.addUsedSchema) !== null && Te !== void 0 ? Te : !0,
      validateSchema: (mt = k.validateSchema) !== null && mt !== void 0 ? mt : !0,
      validateFormats: (We = k.validateFormats) !== null && We !== void 0 ? We : !0,
      unicodeRegExp: (yr = k.unicodeRegExp) !== null && yr !== void 0 ? yr : !0,
      int32range: (gr = k.int32range) !== null && gr !== void 0 ? gr : !0,
      uriResolver: Nt
    };
  }
  class C {
    constructor(S = {}) {
      this.schemas = {}, this.refs = {}, this.formats = {}, this._compilations = /* @__PURE__ */ new Set(), this._loading = {}, this._cache = /* @__PURE__ */ new Map(), S = this.opts = { ...S, ...P(S) };
      const { es5: N, lines: b } = this.opts.code;
      this.scope = new a.ValueScope({ scope: {}, prefixes: _, es5: N, lines: b }), this.logger = G(S.logger);
      const d = S.validateFormats;
      S.validateFormats = !1, this.RULES = (0, s.getRules)(), L.call(this, v, S, "NOT SUPPORTED"), L.call(this, m, S, "DEPRECATED", "warn"), this._metaOpts = ne.call(this), S.formats && ue.call(this), this._addVocabularies(), this._addDefaultMetaSchema(), S.keywords && R.call(this, S.keywords), typeof S.meta == "object" && this.addMetaSchema(S.meta), Y.call(this), S.validateFormats = d;
    }
    _addVocabularies() {
      this.addKeyword("$async");
    }
    _addDefaultMetaSchema() {
      const { $data: S, meta: N, schemaId: b } = this.opts;
      let d = f;
      b === "id" && (d = { ...f }, d.id = d.$id, delete d.$id), N && S && this.addMetaSchema(d, d[b], !1);
    }
    defaultMeta() {
      const { meta: S, schemaId: N } = this.opts;
      return this.opts.defaultMeta = typeof S == "object" ? S[N] || S : void 0;
    }
    validate(S, N) {
      let b;
      if (typeof S == "string") {
        if (b = this.getSchema(S), !b)
          throw new Error(`no schema with key or ref "${S}"`);
      } else
        b = this.compile(S);
      const d = b(N);
      return "$async" in b || (this.errors = b.errors), d;
    }
    compile(S, N) {
      const b = this._addSchema(S, N);
      return b.validate || this._compileSchemaEnv(b);
    }
    compileAsync(S, N) {
      if (typeof this.opts.loadSchema != "function")
        throw new Error("options.loadSchema should be a function");
      const { loadSchema: b } = this.opts;
      return d.call(this, S, N);
      async function d(O, I) {
        await $.call(this, O.$schema);
        const D = this._addSchema(O, I);
        return D.validate || A.call(this, D);
      }
      async function $(O) {
        O && !this.getSchema(O) && await d.call(this, { $ref: O }, !0);
      }
      async function A(O) {
        try {
          return this._compileSchemaEnv(O);
        } catch (I) {
          if (!(I instanceof i.default))
            throw I;
          return E.call(this, I), await g.call(this, I.missingSchema), A.call(this, O);
        }
      }
      function E({ missingSchema: O, missingRef: I }) {
        if (this.refs[O])
          throw new Error(`AnySchema ${O} is loaded but ${I} cannot be resolved`);
      }
      async function g(O) {
        const I = await j.call(this, O);
        this.refs[O] || await $.call(this, I.$schema), this.refs[O] || this.addSchema(I, O, N);
      }
      async function j(O) {
        const I = this._loading[O];
        if (I)
          return I;
        try {
          return await (this._loading[O] = b(O));
        } finally {
          delete this._loading[O];
        }
      }
    }
    // Adds schema to the instance
    addSchema(S, N, b, d = this.opts.validateSchema) {
      if (Array.isArray(S)) {
        for (const A of S)
          this.addSchema(A, void 0, b, d);
        return this;
      }
      let $;
      if (typeof S == "object") {
        const { schemaId: A } = this.opts;
        if ($ = S[A], $ !== void 0 && typeof $ != "string")
          throw new Error(`schema ${A} must be string`);
      }
      return N = (0, c.normalizeId)(N || $), this._checkUnique(N), this.schemas[N] = this._addSchema(S, b, N, d, !0), this;
    }
    // Add schema that will be used to validate other schemas
    // options in META_IGNORE_OPTIONS are alway set to false
    addMetaSchema(S, N, b = this.opts.validateSchema) {
      return this.addSchema(S, N, !0, b), this;
    }
    //  Validate schema against its meta-schema
    validateSchema(S, N) {
      if (typeof S == "boolean")
        return !0;
      let b;
      if (b = S.$schema, b !== void 0 && typeof b != "string")
        throw new Error("$schema must be a string");
      if (b = b || this.opts.defaultMeta || this.defaultMeta(), !b)
        return this.logger.warn("meta-schema not available"), this.errors = null, !0;
      const d = this.validate(b, S);
      if (!d && N) {
        const $ = "schema is invalid: " + this.errorsText();
        if (this.opts.validateSchema === "log")
          this.logger.error($);
        else
          throw new Error($);
      }
      return d;
    }
    // Get compiled schema by `key` or `ref`.
    // (`key` that was passed to `addSchema` or full schema reference - `schema.$id` or resolved id)
    getSchema(S) {
      let N;
      for (; typeof (N = W.call(this, S)) == "string"; )
        S = N;
      if (N === void 0) {
        const { schemaId: b } = this.opts, d = new o.SchemaEnv({ schema: {}, schemaId: b });
        if (N = o.resolveSchema.call(this, d, S), !N)
          return;
        this.refs[S] = N;
      }
      return N.validate || this._compileSchemaEnv(N);
    }
    // Remove cached schema(s).
    // If no parameter is passed all schemas but meta-schemas are removed.
    // If RegExp is passed all schemas with key/id matching pattern but meta-schemas are removed.
    // Even if schema is referenced by other schemas it still can be removed as other schemas have local references.
    removeSchema(S) {
      if (S instanceof RegExp)
        return this._removeAllSchemas(this.schemas, S), this._removeAllSchemas(this.refs, S), this;
      switch (typeof S) {
        case "undefined":
          return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
        case "string": {
          const N = W.call(this, S);
          return typeof N == "object" && this._cache.delete(N.schema), delete this.schemas[S], delete this.refs[S], this;
        }
        case "object": {
          const N = S;
          this._cache.delete(N);
          let b = S[this.opts.schemaId];
          return b && (b = (0, c.normalizeId)(b), delete this.schemas[b], delete this.refs[b]), this;
        }
        default:
          throw new Error("ajv.removeSchema: invalid parameter");
      }
    }
    // add "vocabulary" - a collection of keywords
    addVocabulary(S) {
      for (const N of S)
        this.addKeyword(N);
      return this;
    }
    addKeyword(S, N) {
      let b;
      if (typeof S == "string")
        b = S, typeof N == "object" && (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), N.keyword = b);
      else if (typeof S == "object" && N === void 0) {
        if (N = S, b = N.keyword, Array.isArray(b) && !b.length)
          throw new Error("addKeywords: keyword must be string or non-empty array");
      } else
        throw new Error("invalid addKeywords parameters");
      if (M.call(this, b, N), !N)
        return (0, l.eachItem)(b, ($) => U.call(this, $)), this;
      q.call(this, N);
      const d = {
        ...N,
        type: (0, u.getJSONTypes)(N.type),
        schemaType: (0, u.getJSONTypes)(N.schemaType)
      };
      return (0, l.eachItem)(b, d.type.length === 0 ? ($) => U.call(this, $, d) : ($) => d.type.forEach((A) => U.call(this, $, d, A))), this;
    }
    getKeyword(S) {
      const N = this.RULES.all[S];
      return typeof N == "object" ? N.definition : !!N;
    }
    // Remove keyword
    removeKeyword(S) {
      const { RULES: N } = this;
      delete N.keywords[S], delete N.all[S];
      for (const b of N.rules) {
        const d = b.rules.findIndex(($) => $.keyword === S);
        d >= 0 && b.rules.splice(d, 1);
      }
      return this;
    }
    // Add format
    addFormat(S, N) {
      return typeof N == "string" && (N = new RegExp(N)), this.formats[S] = N, this;
    }
    errorsText(S = this.errors, { separator: N = ", ", dataVar: b = "data" } = {}) {
      return !S || S.length === 0 ? "No errors" : S.map((d) => `${b}${d.instancePath} ${d.message}`).reduce((d, $) => d + N + $);
    }
    $dataMetaSchema(S, N) {
      const b = this.RULES.all;
      S = JSON.parse(JSON.stringify(S));
      for (const d of N) {
        const $ = d.split("/").slice(1);
        let A = S;
        for (const E of $)
          A = A[E];
        for (const E in b) {
          const g = b[E];
          if (typeof g != "object")
            continue;
          const { $data: j } = g.definition, O = A[E];
          j && O && (A[E] = z(O));
        }
      }
      return S;
    }
    _removeAllSchemas(S, N) {
      for (const b in S) {
        const d = S[b];
        (!N || N.test(b)) && (typeof d == "string" ? delete S[b] : d && !d.meta && (this._cache.delete(d.schema), delete S[b]));
      }
    }
    _addSchema(S, N, b, d = this.opts.validateSchema, $ = this.opts.addUsedSchema) {
      let A;
      const { schemaId: E } = this.opts;
      if (typeof S == "object")
        A = S[E];
      else {
        if (this.opts.jtd)
          throw new Error("schema must be object");
        if (typeof S != "boolean")
          throw new Error("schema must be object or boolean");
      }
      let g = this._cache.get(S);
      if (g !== void 0)
        return g;
      b = (0, c.normalizeId)(A || b);
      const j = c.getSchemaRefs.call(this, S, b);
      return g = new o.SchemaEnv({ schema: S, schemaId: E, meta: N, baseId: b, localRefs: j }), this._cache.set(g.schema, g), $ && !b.startsWith("#") && (b && this._checkUnique(b), this.refs[b] = g), d && this.validateSchema(S, !0), g;
    }
    _checkUnique(S) {
      if (this.schemas[S] || this.refs[S])
        throw new Error(`schema with key or id "${S}" already exists`);
    }
    _compileSchemaEnv(S) {
      if (S.meta ? this._compileMetaSchema(S) : o.compileSchema.call(this, S), !S.validate)
        throw new Error("ajv implementation error");
      return S.validate;
    }
    _compileMetaSchema(S) {
      const N = this.opts;
      this.opts = this._metaOpts;
      try {
        o.compileSchema.call(this, S);
      } finally {
        this.opts = N;
      }
    }
  }
  C.ValidationError = n.default, C.MissingRefError = i.default, e.default = C;
  function L(k, S, N, b = "error") {
    for (const d in k) {
      const $ = d;
      $ in S && this.logger[b](`${N}: option ${d}. ${k[$]}`);
    }
  }
  function W(k) {
    return k = (0, c.normalizeId)(k), this.schemas[k] || this.refs[k];
  }
  function Y() {
    const k = this.opts.schemas;
    if (k)
      if (Array.isArray(k))
        this.addSchema(k);
      else
        for (const S in k)
          this.addSchema(k[S], S);
  }
  function ue() {
    for (const k in this.opts.formats) {
      const S = this.opts.formats[k];
      S && this.addFormat(k, S);
    }
  }
  function R(k) {
    if (Array.isArray(k)) {
      this.addVocabulary(k);
      return;
    }
    this.logger.warn("keywords option as map is deprecated, pass array");
    for (const S in k) {
      const N = k[S];
      N.keyword || (N.keyword = S), this.addKeyword(N);
    }
  }
  function ne() {
    const k = { ...this.opts };
    for (const S of y)
      delete k[S];
    return k;
  }
  const B = { log() {
  }, warn() {
  }, error() {
  } };
  function G(k) {
    if (k === !1)
      return B;
    if (k === void 0)
      return console;
    if (k.log && k.warn && k.error)
      return k;
    throw new Error("logger must implement log, warn and error methods");
  }
  const Q = /^[a-z_$][a-z0-9_$:-]*$/i;
  function M(k, S) {
    const { RULES: N } = this;
    if ((0, l.eachItem)(k, (b) => {
      if (N.keywords[b])
        throw new Error(`Keyword ${b} is already defined`);
      if (!Q.test(b))
        throw new Error(`Keyword ${b} has invalid name`);
    }), !!S && S.$data && !("code" in S || "validate" in S))
      throw new Error('$data keyword must have "code" or "validate" function');
  }
  function U(k, S, N) {
    var b;
    const d = S == null ? void 0 : S.post;
    if (N && d)
      throw new Error('keyword with "post" flag cannot have "type"');
    const { RULES: $ } = this;
    let A = d ? $.post : $.rules.find(({ type: g }) => g === N);
    if (A || (A = { type: N, rules: [] }, $.rules.push(A)), $.keywords[k] = !0, !S)
      return;
    const E = {
      keyword: k,
      definition: {
        ...S,
        type: (0, u.getJSONTypes)(S.type),
        schemaType: (0, u.getJSONTypes)(S.schemaType)
      }
    };
    S.before ? K.call(this, A, E, S.before) : A.rules.push(E), $.all[k] = E, (b = S.implements) === null || b === void 0 || b.forEach((g) => this.addKeyword(g));
  }
  function K(k, S, N) {
    const b = k.rules.findIndex((d) => d.keyword === N);
    b >= 0 ? k.rules.splice(b, 0, S) : (k.rules.push(S), this.logger.warn(`rule ${N} is not defined`));
  }
  function q(k) {
    let { metaSchema: S } = k;
    S !== void 0 && (k.$data && this.opts.$data && (S = z(S)), k.validateSchema = this.compile(S, !0));
  }
  const J = {
    $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
  };
  function z(k) {
    return { anyOf: [k, J] };
  }
})(O_);
var wd = {}, Ed = {}, Sd = {};
Object.defineProperty(Sd, "__esModule", { value: !0 });
const kx = {
  keyword: "id",
  code() {
    throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
  }
};
Sd.default = kx;
var Yn = {};
Object.defineProperty(Yn, "__esModule", { value: !0 });
Yn.callRef = Yn.getValidate = void 0;
const Dx = Dc(), Ry = _e, Rt = ge, ui = mr, Cy = Ct, ia = te, Fx = {
  keyword: "$ref",
  schemaType: "string",
  code(e) {
    const { gen: t, schema: r, it: n } = e, { baseId: i, schemaEnv: s, validateName: o, opts: a, self: c } = n, { root: u } = s;
    if ((r === "#" || r === "#/") && i === u.baseId)
      return f();
    const l = Cy.resolveRef.call(c, u, i, r);
    if (l === void 0)
      throw new Dx.default(n.opts.uriResolver, i, r);
    if (l instanceof Cy.SchemaEnv)
      return h(l);
    return p(l);
    function f() {
      if (s === u)
        return wa(e, o, s, s.$async);
      const y = t.scopeValue("root", { ref: u });
      return wa(e, (0, Rt._)`${y}.validate`, u, u.$async);
    }
    function h(y) {
      const _ = c$(e, y);
      wa(e, _, y, y.$async);
    }
    function p(y) {
      const _ = t.scopeValue("schema", a.code.source === !0 ? { ref: y, code: (0, Rt.stringify)(y) } : { ref: y }), v = t.name("valid"), m = e.subschema({
        schema: y,
        dataTypes: [],
        schemaPath: Rt.nil,
        topSchemaRef: _,
        errSchemaPath: r
      }, v);
      e.mergeEvaluated(m), e.ok(v);
    }
  }
};
function c$(e, t) {
  const { gen: r } = e;
  return t.validate ? r.scopeValue("validate", { ref: t.validate }) : (0, Rt._)`${r.scopeValue("wrapper", { ref: t })}.validate`;
}
Yn.getValidate = c$;
function wa(e, t, r, n) {
  const { gen: i, it: s } = e, { allErrors: o, schemaEnv: a, opts: c } = s, u = c.passContext ? ui.default.this : Rt.nil;
  n ? l() : f();
  function l() {
    if (!a.$async)
      throw new Error("async schema referenced by sync schema");
    const y = i.let("valid");
    i.try(() => {
      i.code((0, Rt._)`await ${(0, Ry.callValidateCode)(e, t, u)}`), p(t), o || i.assign(y, !0);
    }, (_) => {
      i.if((0, Rt._)`!(${_} instanceof ${s.ValidationError})`, () => i.throw(_)), h(_), o || i.assign(y, !1);
    }), e.ok(y);
  }
  function f() {
    e.result((0, Ry.callValidateCode)(e, t, u), () => p(t), () => h(t));
  }
  function h(y) {
    const _ = (0, Rt._)`${y}.errors`;
    i.assign(ui.default.vErrors, (0, Rt._)`${ui.default.vErrors} === null ? ${_} : ${ui.default.vErrors}.concat(${_})`), i.assign(ui.default.errors, (0, Rt._)`${ui.default.vErrors}.length`);
  }
  function p(y) {
    var _;
    if (!s.opts.unevaluated)
      return;
    const v = (_ = r == null ? void 0 : r.validate) === null || _ === void 0 ? void 0 : _.evaluated;
    if (s.props !== !0)
      if (v && !v.dynamicProps)
        v.props !== void 0 && (s.props = ia.mergeEvaluated.props(i, v.props, s.props));
      else {
        const m = i.var("props", (0, Rt._)`${y}.evaluated.props`);
        s.props = ia.mergeEvaluated.props(i, m, s.props, Rt.Name);
      }
    if (s.items !== !0)
      if (v && !v.dynamicItems)
        v.items !== void 0 && (s.items = ia.mergeEvaluated.items(i, v.items, s.items));
      else {
        const m = i.var("items", (0, Rt._)`${y}.evaluated.items`);
        s.items = ia.mergeEvaluated.items(i, m, s.items, Rt.Name);
      }
  }
}
Yn.callRef = wa;
Yn.default = Fx;
Object.defineProperty(Ed, "__esModule", { value: !0 });
const jx = Sd, Lx = Yn, Mx = [
  "$schema",
  "$id",
  "$defs",
  "$vocabulary",
  { keyword: "$comment" },
  "definitions",
  jx.default,
  Lx.default
];
Ed.default = Mx;
var bd = {}, Pd = {};
Object.defineProperty(Pd, "__esModule", { value: !0 });
const Ga = ge, Kr = Ga.operators, za = {
  maximum: { okStr: "<=", ok: Kr.LTE, fail: Kr.GT },
  minimum: { okStr: ">=", ok: Kr.GTE, fail: Kr.LT },
  exclusiveMaximum: { okStr: "<", ok: Kr.LT, fail: Kr.GTE },
  exclusiveMinimum: { okStr: ">", ok: Kr.GT, fail: Kr.LTE }
}, Ux = {
  message: ({ keyword: e, schemaCode: t }) => (0, Ga.str)`must be ${za[e].okStr} ${t}`,
  params: ({ keyword: e, schemaCode: t }) => (0, Ga._)`{comparison: ${za[e].okStr}, limit: ${t}}`
}, xx = {
  keyword: Object.keys(za),
  type: "number",
  schemaType: "number",
  $data: !0,
  error: Ux,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e;
    e.fail$data((0, Ga._)`${r} ${za[t].fail} ${n} || isNaN(${r})`);
  }
};
Pd.default = xx;
var Td = {};
Object.defineProperty(Td, "__esModule", { value: !0 });
const Ns = ge, qx = {
  message: ({ schemaCode: e }) => (0, Ns.str)`must be multiple of ${e}`,
  params: ({ schemaCode: e }) => (0, Ns._)`{multipleOf: ${e}}`
}, Bx = {
  keyword: "multipleOf",
  type: "number",
  schemaType: "number",
  $data: !0,
  error: qx,
  code(e) {
    const { gen: t, data: r, schemaCode: n, it: i } = e, s = i.opts.multipleOfPrecision, o = t.let("res"), a = s ? (0, Ns._)`Math.abs(Math.round(${o}) - ${o}) > 1e-${s}` : (0, Ns._)`${o} !== parseInt(${o})`;
    e.fail$data((0, Ns._)`(${n} === 0 || (${o} = ${r}/${n}, ${a}))`);
  }
};
Td.default = Bx;
var Ad = {}, Nd = {};
Object.defineProperty(Nd, "__esModule", { value: !0 });
function l$(e) {
  const t = e.length;
  let r = 0, n = 0, i;
  for (; n < t; )
    r++, i = e.charCodeAt(n++), i >= 55296 && i <= 56319 && n < t && (i = e.charCodeAt(n), (i & 64512) === 56320 && n++);
  return r;
}
Nd.default = l$;
l$.code = 'require("ajv/dist/runtime/ucs2length").default';
Object.defineProperty(Ad, "__esModule", { value: !0 });
const xn = ge, Vx = te, Hx = Nd, Gx = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxLength" ? "more" : "fewer";
    return (0, xn.str)`must NOT have ${r} than ${t} characters`;
  },
  params: ({ schemaCode: e }) => (0, xn._)`{limit: ${e}}`
}, zx = {
  keyword: ["maxLength", "minLength"],
  type: "string",
  schemaType: "number",
  $data: !0,
  error: Gx,
  code(e) {
    const { keyword: t, data: r, schemaCode: n, it: i } = e, s = t === "maxLength" ? xn.operators.GT : xn.operators.LT, o = i.opts.unicode === !1 ? (0, xn._)`${r}.length` : (0, xn._)`${(0, Vx.useFunc)(e.gen, Hx.default)}(${r})`;
    e.fail$data((0, xn._)`${o} ${s} ${n}`);
  }
};
Ad.default = zx;
var Od = {};
Object.defineProperty(Od, "__esModule", { value: !0 });
const Kx = _e, Ka = ge, Wx = {
  message: ({ schemaCode: e }) => (0, Ka.str)`must match pattern "${e}"`,
  params: ({ schemaCode: e }) => (0, Ka._)`{pattern: ${e}}`
}, Yx = {
  keyword: "pattern",
  type: "string",
  schemaType: "string",
  $data: !0,
  error: Wx,
  code(e) {
    const { data: t, $data: r, schema: n, schemaCode: i, it: s } = e, o = s.opts.unicodeRegExp ? "u" : "", a = r ? (0, Ka._)`(new RegExp(${i}, ${o}))` : (0, Kx.usePattern)(e, n);
    e.fail$data((0, Ka._)`!${a}.test(${t})`);
  }
};
Od.default = Yx;
var Rd = {};
Object.defineProperty(Rd, "__esModule", { value: !0 });
const Os = ge, Jx = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxProperties" ? "more" : "fewer";
    return (0, Os.str)`must NOT have ${r} than ${t} properties`;
  },
  params: ({ schemaCode: e }) => (0, Os._)`{limit: ${e}}`
}, Xx = {
  keyword: ["maxProperties", "minProperties"],
  type: "object",
  schemaType: "number",
  $data: !0,
  error: Jx,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxProperties" ? Os.operators.GT : Os.operators.LT;
    e.fail$data((0, Os._)`Object.keys(${r}).length ${i} ${n}`);
  }
};
Rd.default = Xx;
var Cd = {};
Object.defineProperty(Cd, "__esModule", { value: !0 });
const us = _e, Rs = ge, Qx = te, Zx = {
  message: ({ params: { missingProperty: e } }) => (0, Rs.str)`must have required property '${e}'`,
  params: ({ params: { missingProperty: e } }) => (0, Rs._)`{missingProperty: ${e}}`
}, e3 = {
  keyword: "required",
  type: "object",
  schemaType: "array",
  $data: !0,
  error: Zx,
  code(e) {
    const { gen: t, schema: r, schemaCode: n, data: i, $data: s, it: o } = e, { opts: a } = o;
    if (!s && r.length === 0)
      return;
    const c = r.length >= a.loopRequired;
    if (o.allErrors ? u() : l(), a.strictRequired) {
      const p = e.parentSchema.properties, { definedProperties: y } = e.it;
      for (const _ of r)
        if ((p == null ? void 0 : p[_]) === void 0 && !y.has(_)) {
          const v = o.schemaEnv.baseId + o.errSchemaPath, m = `required property "${_}" is not defined at "${v}" (strictRequired)`;
          (0, Qx.checkStrictMode)(o, m, o.opts.strictRequired);
        }
    }
    function u() {
      if (c || s)
        e.block$data(Rs.nil, f);
      else
        for (const p of r)
          (0, us.checkReportMissingProp)(e, p);
    }
    function l() {
      const p = t.let("missing");
      if (c || s) {
        const y = t.let("valid", !0);
        e.block$data(y, () => h(p, y)), e.ok(y);
      } else
        t.if((0, us.checkMissingProp)(e, r, p)), (0, us.reportMissingProp)(e, p), t.else();
    }
    function f() {
      t.forOf("prop", n, (p) => {
        e.setParams({ missingProperty: p }), t.if((0, us.noPropertyInData)(t, i, p, a.ownProperties), () => e.error());
      });
    }
    function h(p, y) {
      e.setParams({ missingProperty: p }), t.forOf(p, n, () => {
        t.assign(y, (0, us.propertyInData)(t, i, p, a.ownProperties)), t.if((0, Rs.not)(y), () => {
          e.error(), t.break();
        });
      }, Rs.nil);
    }
  }
};
Cd.default = e3;
var Id = {};
Object.defineProperty(Id, "__esModule", { value: !0 });
const Cs = ge, t3 = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxItems" ? "more" : "fewer";
    return (0, Cs.str)`must NOT have ${r} than ${t} items`;
  },
  params: ({ schemaCode: e }) => (0, Cs._)`{limit: ${e}}`
}, r3 = {
  keyword: ["maxItems", "minItems"],
  type: "array",
  schemaType: "number",
  $data: !0,
  error: t3,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxItems" ? Cs.operators.GT : Cs.operators.LT;
    e.fail$data((0, Cs._)`${r}.length ${i} ${n}`);
  }
};
Id.default = r3;
var kd = {}, $o = {};
Object.defineProperty($o, "__esModule", { value: !0 });
const u$ = bc;
u$.code = 'require("ajv/dist/runtime/equal").default';
$o.default = u$;
Object.defineProperty(kd, "__esModule", { value: !0 });
const jl = Ge, tt = ge, n3 = te, i3 = $o, s3 = {
  message: ({ params: { i: e, j: t } }) => (0, tt.str)`must NOT have duplicate items (items ## ${t} and ${e} are identical)`,
  params: ({ params: { i: e, j: t } }) => (0, tt._)`{i: ${e}, j: ${t}}`
}, o3 = {
  keyword: "uniqueItems",
  type: "array",
  schemaType: "boolean",
  $data: !0,
  error: s3,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, parentSchema: s, schemaCode: o, it: a } = e;
    if (!n && !i)
      return;
    const c = t.let("valid"), u = s.items ? (0, jl.getSchemaTypes)(s.items) : [];
    e.block$data(c, l, (0, tt._)`${o} === false`), e.ok(c);
    function l() {
      const y = t.let("i", (0, tt._)`${r}.length`), _ = t.let("j");
      e.setParams({ i: y, j: _ }), t.assign(c, !0), t.if((0, tt._)`${y} > 1`, () => (f() ? h : p)(y, _));
    }
    function f() {
      return u.length > 0 && !u.some((y) => y === "object" || y === "array");
    }
    function h(y, _) {
      const v = t.name("item"), m = (0, jl.checkDataTypes)(u, v, a.opts.strictNumbers, jl.DataType.Wrong), w = t.const("indices", (0, tt._)`{}`);
      t.for((0, tt._)`;${y}--;`, () => {
        t.let(v, (0, tt._)`${r}[${y}]`), t.if(m, (0, tt._)`continue`), u.length > 1 && t.if((0, tt._)`typeof ${v} == "string"`, (0, tt._)`${v} += "_"`), t.if((0, tt._)`typeof ${w}[${v}] == "number"`, () => {
          t.assign(_, (0, tt._)`${w}[${v}]`), e.error(), t.assign(c, !1).break();
        }).code((0, tt._)`${w}[${v}] = ${y}`);
      });
    }
    function p(y, _) {
      const v = (0, n3.useFunc)(t, i3.default), m = t.name("outer");
      t.label(m).for((0, tt._)`;${y}--;`, () => t.for((0, tt._)`${_} = ${y}; ${_}--;`, () => t.if((0, tt._)`${v}(${r}[${y}], ${r}[${_}])`, () => {
        e.error(), t.assign(c, !1).break(m);
      })));
    }
  }
};
kd.default = o3;
var Dd = {};
Object.defineProperty(Dd, "__esModule", { value: !0 });
const vu = ge, a3 = te, c3 = $o, l3 = {
  message: "must be equal to constant",
  params: ({ schemaCode: e }) => (0, vu._)`{allowedValue: ${e}}`
}, u3 = {
  keyword: "const",
  $data: !0,
  error: l3,
  code(e) {
    const { gen: t, data: r, $data: n, schemaCode: i, schema: s } = e;
    n || s && typeof s == "object" ? e.fail$data((0, vu._)`!${(0, a3.useFunc)(t, c3.default)}(${r}, ${i})`) : e.fail((0, vu._)`${s} !== ${r}`);
  }
};
Dd.default = u3;
var Fd = {};
Object.defineProperty(Fd, "__esModule", { value: !0 });
const ys = ge, f3 = te, d3 = $o, h3 = {
  message: "must be equal to one of the allowed values",
  params: ({ schemaCode: e }) => (0, ys._)`{allowedValues: ${e}}`
}, p3 = {
  keyword: "enum",
  schemaType: "array",
  $data: !0,
  error: h3,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, schemaCode: s, it: o } = e;
    if (!n && i.length === 0)
      throw new Error("enum must have non-empty array");
    const a = i.length >= o.opts.loopEnum;
    let c;
    const u = () => c ?? (c = (0, f3.useFunc)(t, d3.default));
    let l;
    if (a || n)
      l = t.let("valid"), e.block$data(l, f);
    else {
      if (!Array.isArray(i))
        throw new Error("ajv implementation error");
      const p = t.const("vSchema", s);
      l = (0, ys.or)(...i.map((y, _) => h(p, _)));
    }
    e.pass(l);
    function f() {
      t.assign(l, !1), t.forOf("v", s, (p) => t.if((0, ys._)`${u()}(${r}, ${p})`, () => t.assign(l, !0).break()));
    }
    function h(p, y) {
      const _ = i[y];
      return typeof _ == "object" && _ !== null ? (0, ys._)`${u()}(${r}, ${p}[${y}])` : (0, ys._)`${r} === ${_}`;
    }
  }
};
Fd.default = p3;
Object.defineProperty(bd, "__esModule", { value: !0 });
const m3 = Pd, y3 = Td, g3 = Ad, v3 = Od, _3 = Rd, $3 = Cd, w3 = Id, E3 = kd, S3 = Dd, b3 = Fd, P3 = [
  // number
  m3.default,
  y3.default,
  // string
  g3.default,
  v3.default,
  // object
  _3.default,
  $3.default,
  // array
  w3.default,
  E3.default,
  // any
  { keyword: "type", schemaType: ["string", "array"] },
  { keyword: "nullable", schemaType: "boolean" },
  S3.default,
  b3.default
];
bd.default = P3;
var jd = {}, Wi = {};
Object.defineProperty(Wi, "__esModule", { value: !0 });
Wi.validateAdditionalItems = void 0;
const qn = ge, _u = te, T3 = {
  message: ({ params: { len: e } }) => (0, qn.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, qn._)`{limit: ${e}}`
}, A3 = {
  keyword: "additionalItems",
  type: "array",
  schemaType: ["boolean", "object"],
  before: "uniqueItems",
  error: T3,
  code(e) {
    const { parentSchema: t, it: r } = e, { items: n } = t;
    if (!Array.isArray(n)) {
      (0, _u.checkStrictMode)(r, '"additionalItems" is ignored when "items" is not an array of schemas');
      return;
    }
    f$(e, n);
  }
};
function f$(e, t) {
  const { gen: r, schema: n, data: i, keyword: s, it: o } = e;
  o.items = !0;
  const a = r.const("len", (0, qn._)`${i}.length`);
  if (n === !1)
    e.setParams({ len: t.length }), e.pass((0, qn._)`${a} <= ${t.length}`);
  else if (typeof n == "object" && !(0, _u.alwaysValidSchema)(o, n)) {
    const u = r.var("valid", (0, qn._)`${a} <= ${t.length}`);
    r.if((0, qn.not)(u), () => c(u)), e.ok(u);
  }
  function c(u) {
    r.forRange("i", t.length, a, (l) => {
      e.subschema({ keyword: s, dataProp: l, dataPropType: _u.Type.Num }, u), o.allErrors || r.if((0, qn.not)(u), () => r.break());
    });
  }
}
Wi.validateAdditionalItems = f$;
Wi.default = A3;
var Ld = {}, Yi = {};
Object.defineProperty(Yi, "__esModule", { value: !0 });
Yi.validateTuple = void 0;
const Iy = ge, Ea = te, N3 = _e, O3 = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "array", "boolean"],
  before: "uniqueItems",
  code(e) {
    const { schema: t, it: r } = e;
    if (Array.isArray(t))
      return d$(e, "additionalItems", t);
    r.items = !0, !(0, Ea.alwaysValidSchema)(r, t) && e.ok((0, N3.validateArray)(e));
  }
};
function d$(e, t, r = e.schema) {
  const { gen: n, parentSchema: i, data: s, keyword: o, it: a } = e;
  l(i), a.opts.unevaluated && r.length && a.items !== !0 && (a.items = Ea.mergeEvaluated.items(n, r.length, a.items));
  const c = n.name("valid"), u = n.const("len", (0, Iy._)`${s}.length`);
  r.forEach((f, h) => {
    (0, Ea.alwaysValidSchema)(a, f) || (n.if((0, Iy._)`${u} > ${h}`, () => e.subschema({
      keyword: o,
      schemaProp: h,
      dataProp: h
    }, c)), e.ok(c));
  });
  function l(f) {
    const { opts: h, errSchemaPath: p } = a, y = r.length, _ = y === f.minItems && (y === f.maxItems || f[t] === !1);
    if (h.strictTuples && !_) {
      const v = `"${o}" is ${y}-tuple, but minItems or maxItems/${t} are not specified or different at path "${p}"`;
      (0, Ea.checkStrictMode)(a, v, h.strictTuples);
    }
  }
}
Yi.validateTuple = d$;
Yi.default = O3;
Object.defineProperty(Ld, "__esModule", { value: !0 });
const R3 = Yi, C3 = {
  keyword: "prefixItems",
  type: "array",
  schemaType: ["array"],
  before: "uniqueItems",
  code: (e) => (0, R3.validateTuple)(e, "items")
};
Ld.default = C3;
var Md = {};
Object.defineProperty(Md, "__esModule", { value: !0 });
const ky = ge, I3 = te, k3 = _e, D3 = Wi, F3 = {
  message: ({ params: { len: e } }) => (0, ky.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, ky._)`{limit: ${e}}`
}, j3 = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  error: F3,
  code(e) {
    const { schema: t, parentSchema: r, it: n } = e, { prefixItems: i } = r;
    n.items = !0, !(0, I3.alwaysValidSchema)(n, t) && (i ? (0, D3.validateAdditionalItems)(e, i) : e.ok((0, k3.validateArray)(e)));
  }
};
Md.default = j3;
var Ud = {};
Object.defineProperty(Ud, "__esModule", { value: !0 });
const Ht = ge, sa = te, L3 = {
  message: ({ params: { min: e, max: t } }) => t === void 0 ? (0, Ht.str)`must contain at least ${e} valid item(s)` : (0, Ht.str)`must contain at least ${e} and no more than ${t} valid item(s)`,
  params: ({ params: { min: e, max: t } }) => t === void 0 ? (0, Ht._)`{minContains: ${e}}` : (0, Ht._)`{minContains: ${e}, maxContains: ${t}}`
}, M3 = {
  keyword: "contains",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  trackErrors: !0,
  error: L3,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    let o, a;
    const { minContains: c, maxContains: u } = n;
    s.opts.next ? (o = c === void 0 ? 1 : c, a = u) : o = 1;
    const l = t.const("len", (0, Ht._)`${i}.length`);
    if (e.setParams({ min: o, max: a }), a === void 0 && o === 0) {
      (0, sa.checkStrictMode)(s, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
      return;
    }
    if (a !== void 0 && o > a) {
      (0, sa.checkStrictMode)(s, '"minContains" > "maxContains" is always invalid'), e.fail();
      return;
    }
    if ((0, sa.alwaysValidSchema)(s, r)) {
      let _ = (0, Ht._)`${l} >= ${o}`;
      a !== void 0 && (_ = (0, Ht._)`${_} && ${l} <= ${a}`), e.pass(_);
      return;
    }
    s.items = !0;
    const f = t.name("valid");
    a === void 0 && o === 1 ? p(f, () => t.if(f, () => t.break())) : o === 0 ? (t.let(f, !0), a !== void 0 && t.if((0, Ht._)`${i}.length > 0`, h)) : (t.let(f, !1), h()), e.result(f, () => e.reset());
    function h() {
      const _ = t.name("_valid"), v = t.let("count", 0);
      p(_, () => t.if(_, () => y(v)));
    }
    function p(_, v) {
      t.forRange("i", 0, l, (m) => {
        e.subschema({
          keyword: "contains",
          dataProp: m,
          dataPropType: sa.Type.Num,
          compositeRule: !0
        }, _), v();
      });
    }
    function y(_) {
      t.code((0, Ht._)`${_}++`), a === void 0 ? t.if((0, Ht._)`${_} >= ${o}`, () => t.assign(f, !0).break()) : (t.if((0, Ht._)`${_} > ${a}`, () => t.assign(f, !1).break()), o === 1 ? t.assign(f, !0) : t.if((0, Ht._)`${_} >= ${o}`, () => t.assign(f, !0)));
    }
  }
};
Ud.default = M3;
var h$ = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.validateSchemaDeps = e.validatePropertyDeps = e.error = void 0;
  const t = ge, r = te, n = _e;
  e.error = {
    message: ({ params: { property: c, depsCount: u, deps: l } }) => {
      const f = u === 1 ? "property" : "properties";
      return (0, t.str)`must have ${f} ${l} when property ${c} is present`;
    },
    params: ({ params: { property: c, depsCount: u, deps: l, missingProperty: f } }) => (0, t._)`{property: ${c},
    missingProperty: ${f},
    depsCount: ${u},
    deps: ${l}}`
    // TODO change to reference
  };
  const i = {
    keyword: "dependencies",
    type: "object",
    schemaType: "object",
    error: e.error,
    code(c) {
      const [u, l] = s(c);
      o(c, u), a(c, l);
    }
  };
  function s({ schema: c }) {
    const u = {}, l = {};
    for (const f in c) {
      if (f === "__proto__")
        continue;
      const h = Array.isArray(c[f]) ? u : l;
      h[f] = c[f];
    }
    return [u, l];
  }
  function o(c, u = c.schema) {
    const { gen: l, data: f, it: h } = c;
    if (Object.keys(u).length === 0)
      return;
    const p = l.let("missing");
    for (const y in u) {
      const _ = u[y];
      if (_.length === 0)
        continue;
      const v = (0, n.propertyInData)(l, f, y, h.opts.ownProperties);
      c.setParams({
        property: y,
        depsCount: _.length,
        deps: _.join(", ")
      }), h.allErrors ? l.if(v, () => {
        for (const m of _)
          (0, n.checkReportMissingProp)(c, m);
      }) : (l.if((0, t._)`${v} && (${(0, n.checkMissingProp)(c, _, p)})`), (0, n.reportMissingProp)(c, p), l.else());
    }
  }
  e.validatePropertyDeps = o;
  function a(c, u = c.schema) {
    const { gen: l, data: f, keyword: h, it: p } = c, y = l.name("valid");
    for (const _ in u)
      (0, r.alwaysValidSchema)(p, u[_]) || (l.if(
        (0, n.propertyInData)(l, f, _, p.opts.ownProperties),
        () => {
          const v = c.subschema({ keyword: h, schemaProp: _ }, y);
          c.mergeValidEvaluated(v, y);
        },
        () => l.var(y, !0)
        // TODO var
      ), c.ok(y));
  }
  e.validateSchemaDeps = a, e.default = i;
})(h$);
var xd = {};
Object.defineProperty(xd, "__esModule", { value: !0 });
const p$ = ge, U3 = te, x3 = {
  message: "property name must be valid",
  params: ({ params: e }) => (0, p$._)`{propertyName: ${e.propertyName}}`
}, q3 = {
  keyword: "propertyNames",
  type: "object",
  schemaType: ["object", "boolean"],
  error: x3,
  code(e) {
    const { gen: t, schema: r, data: n, it: i } = e;
    if ((0, U3.alwaysValidSchema)(i, r))
      return;
    const s = t.name("valid");
    t.forIn("key", n, (o) => {
      e.setParams({ propertyName: o }), e.subschema({
        keyword: "propertyNames",
        data: o,
        dataTypes: ["string"],
        propertyName: o,
        compositeRule: !0
      }, s), t.if((0, p$.not)(s), () => {
        e.error(!0), i.allErrors || t.break();
      });
    }), e.ok(s);
  }
};
xd.default = q3;
var Lc = {};
Object.defineProperty(Lc, "__esModule", { value: !0 });
const oa = _e, Xt = ge, B3 = mr, aa = te, V3 = {
  message: "must NOT have additional properties",
  params: ({ params: e }) => (0, Xt._)`{additionalProperty: ${e.additionalProperty}}`
}, H3 = {
  keyword: "additionalProperties",
  type: ["object"],
  schemaType: ["boolean", "object"],
  allowUndefined: !0,
  trackErrors: !0,
  error: V3,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, errsCount: s, it: o } = e;
    if (!s)
      throw new Error("ajv implementation error");
    const { allErrors: a, opts: c } = o;
    if (o.props = !0, c.removeAdditional !== "all" && (0, aa.alwaysValidSchema)(o, r))
      return;
    const u = (0, oa.allSchemaProperties)(n.properties), l = (0, oa.allSchemaProperties)(n.patternProperties);
    f(), e.ok((0, Xt._)`${s} === ${B3.default.errors}`);
    function f() {
      t.forIn("key", i, (v) => {
        !u.length && !l.length ? y(v) : t.if(h(v), () => y(v));
      });
    }
    function h(v) {
      let m;
      if (u.length > 8) {
        const w = (0, aa.schemaRefOrVal)(o, n.properties, "properties");
        m = (0, oa.isOwnProperty)(t, w, v);
      } else u.length ? m = (0, Xt.or)(...u.map((w) => (0, Xt._)`${v} === ${w}`)) : m = Xt.nil;
      return l.length && (m = (0, Xt.or)(m, ...l.map((w) => (0, Xt._)`${(0, oa.usePattern)(e, w)}.test(${v})`))), (0, Xt.not)(m);
    }
    function p(v) {
      t.code((0, Xt._)`delete ${i}[${v}]`);
    }
    function y(v) {
      if (c.removeAdditional === "all" || c.removeAdditional && r === !1) {
        p(v);
        return;
      }
      if (r === !1) {
        e.setParams({ additionalProperty: v }), e.error(), a || t.break();
        return;
      }
      if (typeof r == "object" && !(0, aa.alwaysValidSchema)(o, r)) {
        const m = t.name("valid");
        c.removeAdditional === "failing" ? (_(v, m, !1), t.if((0, Xt.not)(m), () => {
          e.reset(), p(v);
        })) : (_(v, m), a || t.if((0, Xt.not)(m), () => t.break()));
      }
    }
    function _(v, m, w) {
      const P = {
        keyword: "additionalProperties",
        dataProp: v,
        dataPropType: aa.Type.Str
      };
      w === !1 && Object.assign(P, {
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }), e.subschema(P, m);
    }
  }
};
Lc.default = H3;
var qd = {};
Object.defineProperty(qd, "__esModule", { value: !0 });
const G3 = tr, Dy = _e, Ll = te, Fy = Lc, z3 = {
  keyword: "properties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    s.opts.removeAdditional === "all" && n.additionalProperties === void 0 && Fy.default.code(new G3.KeywordCxt(s, Fy.default, "additionalProperties"));
    const o = (0, Dy.allSchemaProperties)(r);
    for (const f of o)
      s.definedProperties.add(f);
    s.opts.unevaluated && o.length && s.props !== !0 && (s.props = Ll.mergeEvaluated.props(t, (0, Ll.toHash)(o), s.props));
    const a = o.filter((f) => !(0, Ll.alwaysValidSchema)(s, r[f]));
    if (a.length === 0)
      return;
    const c = t.name("valid");
    for (const f of a)
      u(f) ? l(f) : (t.if((0, Dy.propertyInData)(t, i, f, s.opts.ownProperties)), l(f), s.allErrors || t.else().var(c, !0), t.endIf()), e.it.definedProperties.add(f), e.ok(c);
    function u(f) {
      return s.opts.useDefaults && !s.compositeRule && r[f].default !== void 0;
    }
    function l(f) {
      e.subschema({
        keyword: "properties",
        schemaProp: f,
        dataProp: f
      }, c);
    }
  }
};
qd.default = z3;
var Bd = {};
Object.defineProperty(Bd, "__esModule", { value: !0 });
const jy = _e, ca = ge, Ly = te, My = te, K3 = {
  keyword: "patternProperties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, data: n, parentSchema: i, it: s } = e, { opts: o } = s, a = (0, jy.allSchemaProperties)(r), c = a.filter((_) => (0, Ly.alwaysValidSchema)(s, r[_]));
    if (a.length === 0 || c.length === a.length && (!s.opts.unevaluated || s.props === !0))
      return;
    const u = o.strictSchema && !o.allowMatchingProperties && i.properties, l = t.name("valid");
    s.props !== !0 && !(s.props instanceof ca.Name) && (s.props = (0, My.evaluatedPropsToName)(t, s.props));
    const { props: f } = s;
    h();
    function h() {
      for (const _ of a)
        u && p(_), s.allErrors ? y(_) : (t.var(l, !0), y(_), t.if(l));
    }
    function p(_) {
      for (const v in u)
        new RegExp(_).test(v) && (0, Ly.checkStrictMode)(s, `property ${v} matches pattern ${_} (use allowMatchingProperties)`);
    }
    function y(_) {
      t.forIn("key", n, (v) => {
        t.if((0, ca._)`${(0, jy.usePattern)(e, _)}.test(${v})`, () => {
          const m = c.includes(_);
          m || e.subschema({
            keyword: "patternProperties",
            schemaProp: _,
            dataProp: v,
            dataPropType: My.Type.Str
          }, l), s.opts.unevaluated && f !== !0 ? t.assign((0, ca._)`${f}[${v}]`, !0) : !m && !s.allErrors && t.if((0, ca.not)(l), () => t.break());
        });
      });
    }
  }
};
Bd.default = K3;
var Vd = {};
Object.defineProperty(Vd, "__esModule", { value: !0 });
const W3 = te, Y3 = {
  keyword: "not",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if ((0, W3.alwaysValidSchema)(n, r)) {
      e.fail();
      return;
    }
    const i = t.name("valid");
    e.subschema({
      keyword: "not",
      compositeRule: !0,
      createErrors: !1,
      allErrors: !1
    }, i), e.failResult(i, () => e.reset(), () => e.error());
  },
  error: { message: "must NOT be valid" }
};
Vd.default = Y3;
var Hd = {};
Object.defineProperty(Hd, "__esModule", { value: !0 });
const J3 = _e, X3 = {
  keyword: "anyOf",
  schemaType: "array",
  trackErrors: !0,
  code: J3.validateUnion,
  error: { message: "must match a schema in anyOf" }
};
Hd.default = X3;
var Gd = {};
Object.defineProperty(Gd, "__esModule", { value: !0 });
const Sa = ge, Q3 = te, Z3 = {
  message: "must match exactly one schema in oneOf",
  params: ({ params: e }) => (0, Sa._)`{passingSchemas: ${e.passing}}`
}, eq = {
  keyword: "oneOf",
  schemaType: "array",
  trackErrors: !0,
  error: Z3,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, it: i } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    if (i.opts.discriminator && n.discriminator)
      return;
    const s = r, o = t.let("valid", !1), a = t.let("passing", null), c = t.name("_valid");
    e.setParams({ passing: a }), t.block(u), e.result(o, () => e.reset(), () => e.error(!0));
    function u() {
      s.forEach((l, f) => {
        let h;
        (0, Q3.alwaysValidSchema)(i, l) ? t.var(c, !0) : h = e.subschema({
          keyword: "oneOf",
          schemaProp: f,
          compositeRule: !0
        }, c), f > 0 && t.if((0, Sa._)`${c} && ${o}`).assign(o, !1).assign(a, (0, Sa._)`[${a}, ${f}]`).else(), t.if(c, () => {
          t.assign(o, !0), t.assign(a, f), h && e.mergeEvaluated(h, Sa.Name);
        });
      });
    }
  }
};
Gd.default = eq;
var zd = {};
Object.defineProperty(zd, "__esModule", { value: !0 });
const tq = te, rq = {
  keyword: "allOf",
  schemaType: "array",
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    const i = t.name("valid");
    r.forEach((s, o) => {
      if ((0, tq.alwaysValidSchema)(n, s))
        return;
      const a = e.subschema({ keyword: "allOf", schemaProp: o }, i);
      e.ok(i), e.mergeEvaluated(a);
    });
  }
};
zd.default = rq;
var Kd = {};
Object.defineProperty(Kd, "__esModule", { value: !0 });
const Wa = ge, m$ = te, nq = {
  message: ({ params: e }) => (0, Wa.str)`must match "${e.ifClause}" schema`,
  params: ({ params: e }) => (0, Wa._)`{failingKeyword: ${e.ifClause}}`
}, iq = {
  keyword: "if",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  error: nq,
  code(e) {
    const { gen: t, parentSchema: r, it: n } = e;
    r.then === void 0 && r.else === void 0 && (0, m$.checkStrictMode)(n, '"if" without "then" and "else" is ignored');
    const i = Uy(n, "then"), s = Uy(n, "else");
    if (!i && !s)
      return;
    const o = t.let("valid", !0), a = t.name("_valid");
    if (c(), e.reset(), i && s) {
      const l = t.let("ifClause");
      e.setParams({ ifClause: l }), t.if(a, u("then", l), u("else", l));
    } else i ? t.if(a, u("then")) : t.if((0, Wa.not)(a), u("else"));
    e.pass(o, () => e.error(!0));
    function c() {
      const l = e.subschema({
        keyword: "if",
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }, a);
      e.mergeEvaluated(l);
    }
    function u(l, f) {
      return () => {
        const h = e.subschema({ keyword: l }, a);
        t.assign(o, a), e.mergeValidEvaluated(h, o), f ? t.assign(f, (0, Wa._)`${l}`) : e.setParams({ ifClause: l });
      };
    }
  }
};
function Uy(e, t) {
  const r = e.schema[t];
  return r !== void 0 && !(0, m$.alwaysValidSchema)(e, r);
}
Kd.default = iq;
var Wd = {};
Object.defineProperty(Wd, "__esModule", { value: !0 });
const sq = te, oq = {
  keyword: ["then", "else"],
  schemaType: ["object", "boolean"],
  code({ keyword: e, parentSchema: t, it: r }) {
    t.if === void 0 && (0, sq.checkStrictMode)(r, `"${e}" without "if" is ignored`);
  }
};
Wd.default = oq;
Object.defineProperty(jd, "__esModule", { value: !0 });
const aq = Wi, cq = Ld, lq = Yi, uq = Md, fq = Ud, dq = h$, hq = xd, pq = Lc, mq = qd, yq = Bd, gq = Vd, vq = Hd, _q = Gd, $q = zd, wq = Kd, Eq = Wd;
function Sq(e = !1) {
  const t = [
    // any
    gq.default,
    vq.default,
    _q.default,
    $q.default,
    wq.default,
    Eq.default,
    // object
    hq.default,
    pq.default,
    dq.default,
    mq.default,
    yq.default
  ];
  return e ? t.push(cq.default, uq.default) : t.push(aq.default, lq.default), t.push(fq.default), t;
}
jd.default = Sq;
var Yd = {}, Jd = {};
Object.defineProperty(Jd, "__esModule", { value: !0 });
const Be = ge, bq = {
  message: ({ schemaCode: e }) => (0, Be.str)`must match format "${e}"`,
  params: ({ schemaCode: e }) => (0, Be._)`{format: ${e}}`
}, Pq = {
  keyword: "format",
  type: ["number", "string"],
  schemaType: "string",
  $data: !0,
  error: bq,
  code(e, t) {
    const { gen: r, data: n, $data: i, schema: s, schemaCode: o, it: a } = e, { opts: c, errSchemaPath: u, schemaEnv: l, self: f } = a;
    if (!c.validateFormats)
      return;
    i ? h() : p();
    function h() {
      const y = r.scopeValue("formats", {
        ref: f.formats,
        code: c.code.formats
      }), _ = r.const("fDef", (0, Be._)`${y}[${o}]`), v = r.let("fType"), m = r.let("format");
      r.if((0, Be._)`typeof ${_} == "object" && !(${_} instanceof RegExp)`, () => r.assign(v, (0, Be._)`${_}.type || "string"`).assign(m, (0, Be._)`${_}.validate`), () => r.assign(v, (0, Be._)`"string"`).assign(m, _)), e.fail$data((0, Be.or)(w(), P()));
      function w() {
        return c.strictSchema === !1 ? Be.nil : (0, Be._)`${o} && !${m}`;
      }
      function P() {
        const C = l.$async ? (0, Be._)`(${_}.async ? await ${m}(${n}) : ${m}(${n}))` : (0, Be._)`${m}(${n})`, L = (0, Be._)`(typeof ${m} == "function" ? ${C} : ${m}.test(${n}))`;
        return (0, Be._)`${m} && ${m} !== true && ${v} === ${t} && !${L}`;
      }
    }
    function p() {
      const y = f.formats[s];
      if (!y) {
        w();
        return;
      }
      if (y === !0)
        return;
      const [_, v, m] = P(y);
      _ === t && e.pass(C());
      function w() {
        if (c.strictSchema === !1) {
          f.logger.warn(L());
          return;
        }
        throw new Error(L());
        function L() {
          return `unknown format "${s}" ignored in schema at path "${u}"`;
        }
      }
      function P(L) {
        const W = L instanceof RegExp ? (0, Be.regexpCode)(L) : c.code.formats ? (0, Be._)`${c.code.formats}${(0, Be.getProperty)(s)}` : void 0, Y = r.scopeValue("formats", { key: s, ref: L, code: W });
        return typeof L == "object" && !(L instanceof RegExp) ? [L.type || "string", L.validate, (0, Be._)`${Y}.validate`] : ["string", L, Y];
      }
      function C() {
        if (typeof y == "object" && !(y instanceof RegExp) && y.async) {
          if (!l.$async)
            throw new Error("async format in sync schema");
          return (0, Be._)`await ${m}(${n})`;
        }
        return typeof v == "function" ? (0, Be._)`${m}(${n})` : (0, Be._)`${m}.test(${n})`;
      }
    }
  }
};
Jd.default = Pq;
Object.defineProperty(Yd, "__esModule", { value: !0 });
const Tq = Jd, Aq = [Tq.default];
Yd.default = Aq;
var Li = {};
Object.defineProperty(Li, "__esModule", { value: !0 });
Li.contentVocabulary = Li.metadataVocabulary = void 0;
Li.metadataVocabulary = [
  "title",
  "description",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
  "examples"
];
Li.contentVocabulary = [
  "contentMediaType",
  "contentEncoding",
  "contentSchema"
];
Object.defineProperty(wd, "__esModule", { value: !0 });
const Nq = Ed, Oq = bd, Rq = jd, Cq = Yd, xy = Li, Iq = [
  Nq.default,
  Oq.default,
  (0, Rq.default)(),
  Cq.default,
  xy.metadataVocabulary,
  xy.contentVocabulary
];
wd.default = Iq;
var Xd = {}, Mc = {};
Object.defineProperty(Mc, "__esModule", { value: !0 });
Mc.DiscrError = void 0;
var qy;
(function(e) {
  e.Tag = "tag", e.Mapping = "mapping";
})(qy || (Mc.DiscrError = qy = {}));
Object.defineProperty(Xd, "__esModule", { value: !0 });
const pi = ge, $u = Mc, By = Ct, kq = Dc(), Dq = te, Fq = {
  message: ({ params: { discrError: e, tagName: t } }) => e === $u.DiscrError.Tag ? `tag "${t}" must be string` : `value of tag "${t}" must be in oneOf`,
  params: ({ params: { discrError: e, tag: t, tagName: r } }) => (0, pi._)`{error: ${e}, tag: ${r}, tagValue: ${t}}`
}, jq = {
  keyword: "discriminator",
  type: "object",
  schemaType: "object",
  error: Fq,
  code(e) {
    const { gen: t, data: r, schema: n, parentSchema: i, it: s } = e, { oneOf: o } = i;
    if (!s.opts.discriminator)
      throw new Error("discriminator: requires discriminator option");
    const a = n.propertyName;
    if (typeof a != "string")
      throw new Error("discriminator: requires propertyName");
    if (n.mapping)
      throw new Error("discriminator: mapping is not supported");
    if (!o)
      throw new Error("discriminator: requires oneOf keyword");
    const c = t.let("valid", !1), u = t.const("tag", (0, pi._)`${r}${(0, pi.getProperty)(a)}`);
    t.if((0, pi._)`typeof ${u} == "string"`, () => l(), () => e.error(!1, { discrError: $u.DiscrError.Tag, tag: u, tagName: a })), e.ok(c);
    function l() {
      const p = h();
      t.if(!1);
      for (const y in p)
        t.elseIf((0, pi._)`${u} === ${y}`), t.assign(c, f(p[y]));
      t.else(), e.error(!1, { discrError: $u.DiscrError.Mapping, tag: u, tagName: a }), t.endIf();
    }
    function f(p) {
      const y = t.name("valid"), _ = e.subschema({ keyword: "oneOf", schemaProp: p }, y);
      return e.mergeEvaluated(_, pi.Name), y;
    }
    function h() {
      var p;
      const y = {}, _ = m(i);
      let v = !0;
      for (let C = 0; C < o.length; C++) {
        let L = o[C];
        if (L != null && L.$ref && !(0, Dq.schemaHasRulesButRef)(L, s.self.RULES)) {
          const Y = L.$ref;
          if (L = By.resolveRef.call(s.self, s.schemaEnv.root, s.baseId, Y), L instanceof By.SchemaEnv && (L = L.schema), L === void 0)
            throw new kq.default(s.opts.uriResolver, s.baseId, Y);
        }
        const W = (p = L == null ? void 0 : L.properties) === null || p === void 0 ? void 0 : p[a];
        if (typeof W != "object")
          throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${a}"`);
        v = v && (_ || m(L)), w(W, C);
      }
      if (!v)
        throw new Error(`discriminator: "${a}" must be required`);
      return y;
      function m({ required: C }) {
        return Array.isArray(C) && C.includes(a);
      }
      function w(C, L) {
        if (C.const)
          P(C.const, L);
        else if (C.enum)
          for (const W of C.enum)
            P(W, L);
        else
          throw new Error(`discriminator: "properties/${a}" must have "const" or "enum"`);
      }
      function P(C, L) {
        if (typeof C != "string" || C in y)
          throw new Error(`discriminator: "${a}" values must be unique strings`);
        y[C] = L;
      }
    }
  }
};
Xd.default = jq;
const Lq = "http://json-schema.org/draft-07/schema#", Mq = "http://json-schema.org/draft-07/schema#", Uq = "Core schema meta-schema", xq = {
  schemaArray: {
    type: "array",
    minItems: 1,
    items: {
      $ref: "#"
    }
  },
  nonNegativeInteger: {
    type: "integer",
    minimum: 0
  },
  nonNegativeIntegerDefault0: {
    allOf: [
      {
        $ref: "#/definitions/nonNegativeInteger"
      },
      {
        default: 0
      }
    ]
  },
  simpleTypes: {
    enum: [
      "array",
      "boolean",
      "integer",
      "null",
      "number",
      "object",
      "string"
    ]
  },
  stringArray: {
    type: "array",
    items: {
      type: "string"
    },
    uniqueItems: !0,
    default: []
  }
}, qq = [
  "object",
  "boolean"
], Bq = {
  $id: {
    type: "string",
    format: "uri-reference"
  },
  $schema: {
    type: "string",
    format: "uri"
  },
  $ref: {
    type: "string",
    format: "uri-reference"
  },
  $comment: {
    type: "string"
  },
  title: {
    type: "string"
  },
  description: {
    type: "string"
  },
  default: !0,
  readOnly: {
    type: "boolean",
    default: !1
  },
  examples: {
    type: "array",
    items: !0
  },
  multipleOf: {
    type: "number",
    exclusiveMinimum: 0
  },
  maximum: {
    type: "number"
  },
  exclusiveMaximum: {
    type: "number"
  },
  minimum: {
    type: "number"
  },
  exclusiveMinimum: {
    type: "number"
  },
  maxLength: {
    $ref: "#/definitions/nonNegativeInteger"
  },
  minLength: {
    $ref: "#/definitions/nonNegativeIntegerDefault0"
  },
  pattern: {
    type: "string",
    format: "regex"
  },
  additionalItems: {
    $ref: "#"
  },
  items: {
    anyOf: [
      {
        $ref: "#"
      },
      {
        $ref: "#/definitions/schemaArray"
      }
    ],
    default: !0
  },
  maxItems: {
    $ref: "#/definitions/nonNegativeInteger"
  },
  minItems: {
    $ref: "#/definitions/nonNegativeIntegerDefault0"
  },
  uniqueItems: {
    type: "boolean",
    default: !1
  },
  contains: {
    $ref: "#"
  },
  maxProperties: {
    $ref: "#/definitions/nonNegativeInteger"
  },
  minProperties: {
    $ref: "#/definitions/nonNegativeIntegerDefault0"
  },
  required: {
    $ref: "#/definitions/stringArray"
  },
  additionalProperties: {
    $ref: "#"
  },
  definitions: {
    type: "object",
    additionalProperties: {
      $ref: "#"
    },
    default: {}
  },
  properties: {
    type: "object",
    additionalProperties: {
      $ref: "#"
    },
    default: {}
  },
  patternProperties: {
    type: "object",
    additionalProperties: {
      $ref: "#"
    },
    propertyNames: {
      format: "regex"
    },
    default: {}
  },
  dependencies: {
    type: "object",
    additionalProperties: {
      anyOf: [
        {
          $ref: "#"
        },
        {
          $ref: "#/definitions/stringArray"
        }
      ]
    }
  },
  propertyNames: {
    $ref: "#"
  },
  const: !0,
  enum: {
    type: "array",
    items: !0,
    minItems: 1,
    uniqueItems: !0
  },
  type: {
    anyOf: [
      {
        $ref: "#/definitions/simpleTypes"
      },
      {
        type: "array",
        items: {
          $ref: "#/definitions/simpleTypes"
        },
        minItems: 1,
        uniqueItems: !0
      }
    ]
  },
  format: {
    type: "string"
  },
  contentMediaType: {
    type: "string"
  },
  contentEncoding: {
    type: "string"
  },
  if: {
    $ref: "#"
  },
  then: {
    $ref: "#"
  },
  else: {
    $ref: "#"
  },
  allOf: {
    $ref: "#/definitions/schemaArray"
  },
  anyOf: {
    $ref: "#/definitions/schemaArray"
  },
  oneOf: {
    $ref: "#/definitions/schemaArray"
  },
  not: {
    $ref: "#"
  }
}, Vq = {
  $schema: Lq,
  $id: Mq,
  title: Uq,
  definitions: xq,
  type: qq,
  properties: Bq,
  default: !0
};
(function(e, t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.MissingRefError = t.ValidationError = t.CodeGen = t.Name = t.nil = t.stringify = t.str = t._ = t.KeywordCxt = t.Ajv = void 0;
  const r = O_, n = wd, i = Xd, s = Vq, o = ["/properties"], a = "http://json-schema.org/draft-07/schema";
  class c extends r.default {
    _addVocabularies() {
      super._addVocabularies(), n.default.forEach((y) => this.addVocabulary(y)), this.opts.discriminator && this.addKeyword(i.default);
    }
    _addDefaultMetaSchema() {
      if (super._addDefaultMetaSchema(), !this.opts.meta)
        return;
      const y = this.opts.$data ? this.$dataMetaSchema(s, o) : s;
      this.addMetaSchema(y, a, !1), this.refs["http://json-schema.org/schema"] = a;
    }
    defaultMeta() {
      return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(a) ? a : void 0);
    }
  }
  t.Ajv = c, e.exports = t = c, e.exports.Ajv = c, Object.defineProperty(t, "__esModule", { value: !0 }), t.default = c;
  var u = tr;
  Object.defineProperty(t, "KeywordCxt", { enumerable: !0, get: function() {
    return u.KeywordCxt;
  } });
  var l = ge;
  Object.defineProperty(t, "_", { enumerable: !0, get: function() {
    return l._;
  } }), Object.defineProperty(t, "str", { enumerable: !0, get: function() {
    return l.str;
  } }), Object.defineProperty(t, "stringify", { enumerable: !0, get: function() {
    return l.stringify;
  } }), Object.defineProperty(t, "nil", { enumerable: !0, get: function() {
    return l.nil;
  } }), Object.defineProperty(t, "Name", { enumerable: !0, get: function() {
    return l.Name;
  } }), Object.defineProperty(t, "CodeGen", { enumerable: !0, get: function() {
    return l.CodeGen;
  } });
  var f = vd();
  Object.defineProperty(t, "ValidationError", { enumerable: !0, get: function() {
    return f.default;
  } });
  var h = Dc();
  Object.defineProperty(t, "MissingRefError", { enumerable: !0, get: function() {
    return h.default;
  } });
})(hu, hu.exports);
var Hq = hu.exports;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.formatLimitDefinition = void 0;
  const t = Hq, r = ge, n = r.operators, i = {
    formatMaximum: { okStr: "<=", ok: n.LTE, fail: n.GT },
    formatMinimum: { okStr: ">=", ok: n.GTE, fail: n.LT },
    formatExclusiveMaximum: { okStr: "<", ok: n.LT, fail: n.GTE },
    formatExclusiveMinimum: { okStr: ">", ok: n.GT, fail: n.LTE }
  }, s = {
    message: ({ keyword: a, schemaCode: c }) => (0, r.str)`should be ${i[a].okStr} ${c}`,
    params: ({ keyword: a, schemaCode: c }) => (0, r._)`{comparison: ${i[a].okStr}, limit: ${c}}`
  };
  e.formatLimitDefinition = {
    keyword: Object.keys(i),
    type: "string",
    schemaType: "string",
    $data: !0,
    error: s,
    code(a) {
      const { gen: c, data: u, schemaCode: l, keyword: f, it: h } = a, { opts: p, self: y } = h;
      if (!p.validateFormats)
        return;
      const _ = new t.KeywordCxt(h, y.RULES.all.format.definition, "format");
      _.$data ? v() : m();
      function v() {
        const P = c.scopeValue("formats", {
          ref: y.formats,
          code: p.code.formats
        }), C = c.const("fmt", (0, r._)`${P}[${_.schemaCode}]`);
        a.fail$data((0, r.or)((0, r._)`typeof ${C} != "object"`, (0, r._)`${C} instanceof RegExp`, (0, r._)`typeof ${C}.compare != "function"`, w(C)));
      }
      function m() {
        const P = _.schema, C = y.formats[P];
        if (!C || C === !0)
          return;
        if (typeof C != "object" || C instanceof RegExp || typeof C.compare != "function")
          throw new Error(`"${f}": format "${P}" does not define "compare" function`);
        const L = c.scopeValue("formats", {
          key: P,
          ref: C,
          code: p.code.formats ? (0, r._)`${p.code.formats}${(0, r.getProperty)(P)}` : void 0
        });
        a.fail$data(w(L));
      }
      function w(P) {
        return (0, r._)`${P}.compare(${u}, ${l}) ${i[f].fail} 0`;
      }
    },
    dependencies: ["format"]
  };
  const o = (a) => (a.addKeyword(e.formatLimitDefinition), a);
  e.default = o;
})(N_);
(function(e, t) {
  Object.defineProperty(t, "__esModule", { value: !0 });
  const r = A_, n = N_, i = ge, s = new i.Name("fullFormats"), o = new i.Name("fastFormats"), a = (u, l = { keywords: !0 }) => {
    if (Array.isArray(l))
      return c(u, l, r.fullFormats, s), u;
    const [f, h] = l.mode === "fast" ? [r.fastFormats, o] : [r.fullFormats, s], p = l.formats || r.formatNames;
    return c(u, p, f, h), l.keywords && (0, n.default)(u), u;
  };
  a.get = (u, l = "full") => {
    const h = (l === "fast" ? r.fastFormats : r.fullFormats)[u];
    if (!h)
      throw new Error(`Unknown format "${u}"`);
    return h;
  };
  function c(u, l, f, h) {
    var p, y;
    (p = (y = u.opts.code).formats) !== null && p !== void 0 || (y.formats = (0, i._)`require("ajv-formats/dist/formats").${h}`);
    for (const _ of l)
      u.addFormat(_, f[_]);
  }
  e.exports = t = a, Object.defineProperty(t, "__esModule", { value: !0 }), t.default = a;
})(du, du.exports);
var Gq = du.exports;
const zq = /* @__PURE__ */ Qa(Gq), Kq = (e, t, r, n) => {
  if (r === "length" || r === "prototype" || r === "arguments" || r === "caller")
    return;
  const i = Object.getOwnPropertyDescriptor(e, r), s = Object.getOwnPropertyDescriptor(t, r);
  !Wq(i, s) && n || Object.defineProperty(e, r, s);
}, Wq = function(e, t) {
  return e === void 0 || e.configurable || e.writable === t.writable && e.enumerable === t.enumerable && e.configurable === t.configurable && (e.writable || e.value === t.value);
}, Yq = (e, t) => {
  const r = Object.getPrototypeOf(t);
  r !== Object.getPrototypeOf(e) && Object.setPrototypeOf(e, r);
}, Jq = (e, t) => `/* Wrapped ${e}*/
${t}`, Xq = Object.getOwnPropertyDescriptor(Function.prototype, "toString"), Qq = Object.getOwnPropertyDescriptor(Function.prototype.toString, "name"), Zq = (e, t, r) => {
  const n = r === "" ? "" : `with ${r.trim()}() `, i = Jq.bind(null, n, t.toString());
  Object.defineProperty(i, "name", Qq);
  const { writable: s, enumerable: o, configurable: a } = Xq;
  Object.defineProperty(e, "toString", { value: i, writable: s, enumerable: o, configurable: a });
};
function e9(e, t, { ignoreNonConfigurable: r = !1 } = {}) {
  const { name: n } = e;
  for (const i of Reflect.ownKeys(t))
    Kq(e, t, i, r);
  return Yq(e, t), Zq(e, t, n), e;
}
const Vy = (e, t = {}) => {
  if (typeof e != "function")
    throw new TypeError(`Expected the first argument to be a function, got \`${typeof e}\``);
  const {
    wait: r = 0,
    maxWait: n = Number.POSITIVE_INFINITY,
    before: i = !1,
    after: s = !0
  } = t;
  if (r < 0 || n < 0)
    throw new RangeError("`wait` and `maxWait` must not be negative.");
  if (!i && !s)
    throw new Error("Both `before` and `after` are false, function wouldn't be called.");
  let o, a, c;
  const u = function(...l) {
    const f = this, h = () => {
      o = void 0, a && (clearTimeout(a), a = void 0), s && (c = e.apply(f, l));
    }, p = () => {
      a = void 0, o && (clearTimeout(o), o = void 0), s && (c = e.apply(f, l));
    }, y = i && !o;
    return clearTimeout(o), o = setTimeout(h, r), n > 0 && n !== Number.POSITIVE_INFINITY && !a && (a = setTimeout(p, n)), y && (c = e.apply(f, l)), c;
  };
  return e9(u, e), u.cancel = () => {
    o && (clearTimeout(o), o = void 0), a && (clearTimeout(a), a = void 0);
  }, u;
}, t9 = Object.prototype.toString, r9 = "[object Uint8Array]", n9 = "[object ArrayBuffer]";
function y$(e, t, r) {
  return e ? e.constructor === t ? !0 : t9.call(e) === r : !1;
}
function g$(e) {
  return y$(e, Uint8Array, r9);
}
function i9(e) {
  return y$(e, ArrayBuffer, n9);
}
function s9(e) {
  return g$(e) || i9(e);
}
function o9(e) {
  if (!g$(e))
    throw new TypeError(`Expected \`Uint8Array\`, got \`${typeof e}\``);
}
function a9(e) {
  if (!s9(e))
    throw new TypeError(`Expected \`Uint8Array\` or \`ArrayBuffer\`, got \`${typeof e}\``);
}
function Hy(e, t) {
  if (e.length === 0)
    return new Uint8Array(0);
  t ?? (t = e.reduce((i, s) => i + s.length, 0));
  const r = new Uint8Array(t);
  let n = 0;
  for (const i of e)
    o9(i), r.set(i, n), n += i.length;
  return r;
}
const la = {
  utf8: new globalThis.TextDecoder("utf8")
};
function Gy(e, t = "utf8") {
  return a9(e), la[t] ?? (la[t] = new globalThis.TextDecoder(t)), la[t].decode(e);
}
function c9(e) {
  if (typeof e != "string")
    throw new TypeError(`Expected \`string\`, got \`${typeof e}\``);
}
const l9 = new globalThis.TextEncoder();
function Ml(e) {
  return c9(e), l9.encode(e);
}
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
const u9 = zq.default, zy = "aes-256-cbc", fi = () => /* @__PURE__ */ Object.create(null), f9 = (e) => e != null, d9 = (e, t) => {
  const r = /* @__PURE__ */ new Set([
    "undefined",
    "symbol",
    "function"
  ]), n = typeof t;
  if (r.has(n))
    throw new TypeError(`Setting a value of type \`${n}\` for key \`${e}\` is not allowed as it's not supported by JSON`);
}, ba = "__internal__", Ul = `${ba}.migrations.version`;
var Zr, Tr, Ut, Ar;
class h9 {
  constructor(t = {}) {
    yt(this, "path");
    yt(this, "events");
    es(this, Zr);
    es(this, Tr);
    es(this, Ut);
    es(this, Ar, {});
    yt(this, "_deserialize", (t) => JSON.parse(t));
    yt(this, "_serialize", (t) => JSON.stringify(t, void 0, "	"));
    const r = {
      configName: "config",
      fileExtension: "json",
      projectSuffix: "nodejs",
      clearInvalidConfig: !1,
      accessPropertiesByDotNotation: !0,
      configFileMode: 438,
      ...t
    };
    if (!r.cwd) {
      if (!r.projectName)
        throw new Error("Please specify the `projectName` option.");
      r.cwd = Ek(r.projectName, { suffix: r.projectSuffix }).config;
    }
    if (ts(this, Ut, r), r.schema ?? r.ajvOptions ?? r.rootSchema) {
      if (r.schema && typeof r.schema != "object")
        throw new TypeError("The `schema` option must be an object.");
      const o = new FM.Ajv2020({
        allErrors: !0,
        useDefaults: !0,
        ...r.ajvOptions
      });
      u9(o);
      const a = {
        ...r.rootSchema,
        type: "object",
        properties: r.schema
      };
      ts(this, Zr, o.compile(a));
      for (const [c, u] of Object.entries(r.schema ?? {}))
        u != null && u.default && (ke(this, Ar)[c] = u.default);
    }
    r.defaults && ts(this, Ar, {
      ...ke(this, Ar),
      ...r.defaults
    }), r.serialize && (this._serialize = r.serialize), r.deserialize && (this._deserialize = r.deserialize), this.events = new EventTarget(), ts(this, Tr, r.encryptionKey);
    const n = r.fileExtension ? `.${r.fileExtension}` : "";
    this.path = ee.resolve(r.cwd, `${r.configName ?? "config"}${n}`);
    const i = this.store, s = Object.assign(fi(), r.defaults, i);
    if (r.migrations) {
      if (!r.projectVersion)
        throw new Error("Please specify the `projectVersion` option.");
      this._migrate(r.migrations, r.projectVersion, r.beforeEachMigration);
    }
    this._validate(s);
    try {
      Gw.deepEqual(i, s);
    } catch {
      this.store = s;
    }
    r.watch && this._watch();
  }
  get(t, r) {
    if (ke(this, Ut).accessPropertiesByDotNotation)
      return this._get(t, r);
    const { store: n } = this;
    return t in n ? n[t] : r;
  }
  set(t, r) {
    if (typeof t != "string" && typeof t != "object")
      throw new TypeError(`Expected \`key\` to be of type \`string\` or \`object\`, got ${typeof t}`);
    if (typeof t != "object" && r === void 0)
      throw new TypeError("Use `delete()` to clear values");
    if (this._containsReservedKey(t))
      throw new TypeError(`Please don't use the ${ba} key, as it's used to manage this module internal operations.`);
    const { store: n } = this, i = (s, o) => {
      d9(s, o), ke(this, Ut).accessPropertiesByDotNotation ? Dm(n, s, o) : n[s] = o;
    };
    if (typeof t == "object") {
      const s = t;
      for (const [o, a] of Object.entries(s))
        i(o, a);
    } else
      i(t, r);
    this.store = n;
  }
  has(t) {
    return ke(this, Ut).accessPropertiesByDotNotation ? vk(this.store, t) : t in this.store;
  }
  /**
      Reset items to their default values, as defined by the `defaults` or `schema` option.
  
      @see `clear()` to reset all items.
  
      @param keys - The keys of the items to reset.
      */
  reset(...t) {
    for (const r of t)
      f9(ke(this, Ar)[r]) && this.set(r, ke(this, Ar)[r]);
  }
  delete(t) {
    const { store: r } = this;
    ke(this, Ut).accessPropertiesByDotNotation ? gk(r, t) : delete r[t], this.store = r;
  }
  /**
      Delete all items.
  
      This resets known items to their default values, if defined by the `defaults` or `schema` option.
      */
  clear() {
    this.store = fi();
    for (const t of Object.keys(ke(this, Ar)))
      this.reset(t);
  }
  onDidChange(t, r) {
    if (typeof t != "string")
      throw new TypeError(`Expected \`key\` to be of type \`string\`, got ${typeof t}`);
    if (typeof r != "function")
      throw new TypeError(`Expected \`callback\` to be of type \`function\`, got ${typeof r}`);
    return this._handleChange(() => this.get(t), r);
  }
  /**
      Watches the whole config object, calling `callback` on any changes.
  
      @param callback - A callback function that is called on any changes. When a `key` is first set `oldValue` will be `undefined`, and when a key is deleted `newValue` will be `undefined`.
      @returns A function, that when called, will unsubscribe.
      */
  onDidAnyChange(t) {
    if (typeof t != "function")
      throw new TypeError(`Expected \`callback\` to be of type \`function\`, got ${typeof t}`);
    return this._handleChange(() => this.store, t);
  }
  get size() {
    return Object.keys(this.store).length;
  }
  /**
      Get all the config as an object or replace the current config with an object.
  
      @example
      ```
      console.log(config.store);
      //=> {name: 'John', age: 30}
      ```
  
      @example
      ```
      config.store = {
          hello: 'world'
      };
      ```
      */
  get store() {
    try {
      const t = ye.readFileSync(this.path, ke(this, Tr) ? null : "utf8"), r = this._encryptData(t), n = this._deserialize(r);
      return this._validate(n), Object.assign(fi(), n);
    } catch (t) {
      if ((t == null ? void 0 : t.code) === "ENOENT")
        return this._ensureDirectory(), fi();
      if (ke(this, Ut).clearInvalidConfig && t.name === "SyntaxError")
        return fi();
      throw t;
    }
  }
  set store(t) {
    this._ensureDirectory(), this._validate(t), this._write(t), this.events.dispatchEvent(new Event("change"));
  }
  *[Symbol.iterator]() {
    for (const [t, r] of Object.entries(this.store))
      yield [t, r];
  }
  _encryptData(t) {
    if (!ke(this, Tr))
      return typeof t == "string" ? t : Gy(t);
    try {
      const r = t.slice(0, 16), n = Dn.pbkdf2Sync(ke(this, Tr), r.toString(), 1e4, 32, "sha512"), i = Dn.createDecipheriv(zy, n, r), s = t.slice(17), o = typeof s == "string" ? Ml(s) : s;
      return Gy(Hy([i.update(o), i.final()]));
    } catch {
    }
    return t.toString();
  }
  _handleChange(t, r) {
    let n = t();
    const i = () => {
      const s = n, o = t();
      Hw(o, s) || (n = o, r.call(this, o, s));
    };
    return this.events.addEventListener("change", i), () => {
      this.events.removeEventListener("change", i);
    };
  }
  _validate(t) {
    if (!ke(this, Zr) || ke(this, Zr).call(this, t) || !ke(this, Zr).errors)
      return;
    const n = ke(this, Zr).errors.map(({ instancePath: i, message: s = "" }) => `\`${i.slice(1)}\` ${s}`);
    throw new Error("Config schema violation: " + n.join("; "));
  }
  _ensureDirectory() {
    ye.mkdirSync(ee.dirname(this.path), { recursive: !0 });
  }
  _write(t) {
    let r = this._serialize(t);
    if (ke(this, Tr)) {
      const n = Dn.randomBytes(16), i = Dn.pbkdf2Sync(ke(this, Tr), n.toString(), 1e4, 32, "sha512"), s = Dn.createCipheriv(zy, i, n);
      r = Hy([n, Ml(":"), s.update(Ml(r)), s.final()]);
    }
    if (Le.env.SNAP)
      ye.writeFileSync(this.path, r, { mode: ke(this, Ut).configFileMode });
    else
      try {
        Bv(this.path, r, { mode: ke(this, Ut).configFileMode });
      } catch (n) {
        if ((n == null ? void 0 : n.code) === "EXDEV") {
          ye.writeFileSync(this.path, r, { mode: ke(this, Ut).configFileMode });
          return;
        }
        throw n;
      }
  }
  _watch() {
    this._ensureDirectory(), ye.existsSync(this.path) || this._write(fi()), Le.platform === "win32" ? ye.watch(this.path, { persistent: !1 }, Vy(() => {
      this.events.dispatchEvent(new Event("change"));
    }, { wait: 100 })) : ye.watchFile(this.path, { persistent: !1 }, Vy(() => {
      this.events.dispatchEvent(new Event("change"));
    }, { wait: 5e3 }));
  }
  _migrate(t, r, n) {
    let i = this._get(Ul, "0.0.0");
    const s = Object.keys(t).filter((a) => this._shouldPerformMigration(a, i, r));
    let o = { ...this.store };
    for (const a of s)
      try {
        n && n(this, {
          fromVersion: i,
          toVersion: a,
          finalVersion: r,
          versions: s
        });
        const c = t[a];
        c == null || c(this), this._set(Ul, a), i = a, o = { ...this.store };
      } catch (c) {
        throw this.store = o, new Error(`Something went wrong during the migration! Changes applied to the store until this failed migration will be restored. ${c}`);
      }
    (this._isVersionInRangeFormat(i) || !ni.eq(i, r)) && this._set(Ul, r);
  }
  _containsReservedKey(t) {
    return typeof t == "object" && Object.keys(t)[0] === ba ? !0 : typeof t != "string" ? !1 : ke(this, Ut).accessPropertiesByDotNotation ? !!t.startsWith(`${ba}.`) : !1;
  }
  _isVersionInRangeFormat(t) {
    return ni.clean(t) === null;
  }
  _shouldPerformMigration(t, r, n) {
    return this._isVersionInRangeFormat(t) ? r !== "0.0.0" && ni.satisfies(r, t) ? !1 : ni.satisfies(n, t) : !(ni.lte(t, r) || ni.gt(t, n));
  }
  _get(t, r) {
    return yk(this.store, t, r);
  }
  _set(t, r) {
    const { store: n } = this;
    Dm(n, t, r), this.store = n;
  }
}
Zr = new WeakMap(), Tr = new WeakMap(), Ut = new WeakMap(), Ar = new WeakMap();
const { app: Pa, ipcMain: wu, shell: p9 } = Cr;
let Ky = !1;
const Wy = () => {
  if (!wu || !Pa)
    throw new Error("Electron Store: You need to call `.initRenderer()` from the main process.");
  const e = {
    defaultCwd: Pa.getPath("userData"),
    appVersion: Pa.getVersion()
  };
  return Ky || (wu.on("electron-store-get-data", (t) => {
    t.returnValue = e;
  }), Ky = !0), e;
};
class m9 extends h9 {
  constructor(t) {
    let r, n;
    if (Le.type === "renderer") {
      const i = Cr.ipcRenderer.sendSync("electron-store-get-data");
      if (!i)
        throw new Error("Electron Store: You need to call `.initRenderer()` from the main process.");
      ({ defaultCwd: r, appVersion: n } = i);
    } else wu && Pa && ({ defaultCwd: r, appVersion: n } = Wy());
    t = {
      name: "config",
      ...t
    }, t.projectVersion || (t.projectVersion = n), t.cwd ? t.cwd = ee.isAbsolute(t.cwd) ? t.cwd : ee.join(r, t.cwd) : t.cwd = r, t.configName = t.name, delete t.name, super(t);
  }
  static initRenderer() {
    Wy();
  }
  async openInEditor() {
    const t = await p9.openPath(this.path);
    if (t)
      throw new Error(t);
  }
}
var Qd = Ja, y9 = we, gn = ro.spawn, Zd = "HKLM", v$ = "HKCU", _$ = "HKCR", $$ = "HKU", w$ = "HKCC", E$ = [Zd, v$, _$, $$, w$], S$ = "REG_SZ", b$ = "REG_MULTI_SZ", P$ = "REG_EXPAND_SZ", T$ = "REG_DWORD", A$ = "REG_QWORD", N$ = "REG_BINARY", O$ = "REG_NONE", R$ = [S$, b$, P$, T$, A$, N$, O$], g9 = "", v9 = /(\\[a-zA-Z0-9_\s]+)*/, _9 = /^(HKEY_LOCAL_MACHINE|HKEY_CURRENT_USER|HKEY_CLASSES_ROOT|HKEY_USERS|HKEY_CURRENT_CONFIG)(.*)$/, C$ = /^(.*)\s(REG_SZ|REG_MULTI_SZ|REG_EXPAND_SZ|REG_DWORD|REG_QWORD|REG_BINARY|REG_NONE)\s+([^\s].*)$/;
function Ei(e, t) {
  if (!(this instanceof Ei))
    return new Ei(e, t);
  Error.captureStackTrace(this, Ei), this.__defineGetter__("name", function() {
    return Ei.name;
  }), this.__defineGetter__("message", function() {
    return e;
  }), this.__defineGetter__("code", function() {
    return t;
  });
}
Qd.inherits(Ei, Error);
function vn(e) {
  var t = { stdout: "", stderr: "" };
  return e.stdout.on("data", function(r) {
    t.stdout += r.toString();
  }), e.stderr.on("data", function(r) {
    t.stderr += r.toString();
  }), t;
}
function _n(e, t, r) {
  var n = r.stdout.trim(), i = r.stderr.trim(), s = Qd.format(`%s command exited with code %d:
%s
%s`, e, t, n, i);
  return new Ei(s, t);
}
function $9(e) {
  if (e == "x64")
    return "64";
  if (e == "x86")
    return "32";
  throw new Error("illegal architecture: " + e + " (use x86 or x64)");
}
function $n(e, t) {
  t && e.push("/reg:" + $9(t));
}
function wn() {
  return process.platform === "win32" ? y9.join(process.env.windir, "system32", "reg.exe") : "REG";
}
function eo(e, t, r, n, i, s, o) {
  if (!(this instanceof eo))
    return new eo(e, t, r, n, i, s, o);
  var a = e, c = t, u = r, l = n, f = i, h = s, p = o;
  this.__defineGetter__("host", function() {
    return a;
  }), this.__defineGetter__("hive", function() {
    return c;
  }), this.__defineGetter__("key", function() {
    return u;
  }), this.__defineGetter__("name", function() {
    return l;
  }), this.__defineGetter__("type", function() {
    return f;
  }), this.__defineGetter__("value", function() {
    return h;
  }), this.__defineGetter__("arch", function() {
    return p;
  });
}
Qd.inherits(eo, Object);
function Se(e) {
  if (!(this instanceof Se))
    return new Se(e);
  var t = e || {}, r = "" + (t.host || ""), n = "" + (t.hive || Zd), i = "" + (t.key || ""), s = t.arch || null;
  if (this.__defineGetter__("host", function() {
    return r;
  }), this.__defineGetter__("hive", function() {
    return n;
  }), this.__defineGetter__("key", function() {
    return i;
  }), this.__defineGetter__("path", function() {
    return '"' + (r.length == 0 ? "" : "\\\\" + r + "\\") + n + i + '"';
  }), this.__defineGetter__("arch", function() {
    return s;
  }), this.__defineGetter__("parent", function() {
    var o = i.lastIndexOf("\\");
    return new Se({
      host: this.host,
      hive: this.hive,
      key: o == -1 ? "" : i.substring(0, o),
      arch: this.arch
    });
  }), E$.indexOf(n) == -1)
    throw new Error("illegal hive specified.");
  if (!v9.test(i))
    throw new Error("illegal key specified.");
  if (s && s != "x64" && s != "x86")
    throw new Error("illegal architecture specified (use x86 or x64)");
}
Se.HKLM = Zd;
Se.HKCU = v$;
Se.HKCR = _$;
Se.HKU = $$;
Se.HKCC = w$;
Se.HIVES = E$;
Se.REG_SZ = S$;
Se.REG_MULTI_SZ = b$;
Se.REG_EXPAND_SZ = P$;
Se.REG_DWORD = T$;
Se.REG_QWORD = A$;
Se.REG_BINARY = N$;
Se.REG_NONE = O$;
Se.REG_TYPES = R$;
Se.DEFAULT_VALUE = g9;
Se.prototype.values = function(t) {
  if (typeof t != "function")
    throw new TypeError("must specify a callback");
  var r = ["QUERY", this.path];
  $n(r, this.arch);
  var n = gn(wn(), r, {
    cwd: void 0,
    env: process.env,
    shell: !0,
    windowsHide: !0,
    stdio: ["ignore", "pipe", "pipe"]
  }), i = "", s = this, o = null, a = vn(n);
  return n.on("close", function(c) {
    if (!o)
      if (c !== 0)
        t(_n("QUERY", c, a), null);
      else {
        for (var u = [], l = [], f = i.split(`
`), h = 0, p = 0, y = f.length; p < y; p++) {
          var _ = f[p].trim();
          _.length > 0 && (h != 0 && u.push(_), ++h);
        }
        for (var p = 0, y = u.length; p < y; p++) {
          var v = C$.exec(u[p]), m, w, P;
          v && (m = v[1].trim(), w = v[2].trim(), P = v[3], l.push(new eo(s.host, s.hive, s.key, m, w, P, s.arch)));
        }
        t(null, l);
      }
  }), n.stdout.on("data", function(c) {
    i += c.toString();
  }), n.on("error", function(c) {
    o = c, t(c);
  }), this;
};
Se.prototype.keys = function(t) {
  if (typeof t != "function")
    throw new TypeError("must specify a callback");
  var r = ["QUERY", this.path];
  $n(r, this.arch);
  var n = gn(wn(), r, {
    cwd: void 0,
    env: process.env,
    shell: !0,
    windowsHide: !0,
    stdio: ["ignore", "pipe", "pipe"]
  }), i = "", s = this, o = null, a = vn(n);
  return n.on("close", function(c) {
    o || c !== 0 && t(_n("QUERY", c, a), null);
  }), n.stdout.on("data", function(c) {
    i += c.toString();
  }), n.stdout.on("end", function() {
    for (var c = [], u = [], l = i.split(`
`), f = 0, h = l.length; f < h; f++) {
      var p = l[f].trim();
      p.length > 0 && c.push(p);
    }
    for (var f = 0, h = c.length; f < h; f++) {
      var y = _9.exec(c[f]), _;
      y && (y[1], _ = y[2], _ && _ !== s.key && u.push(new Se({
        host: s.host,
        hive: s.hive,
        key: _,
        arch: s.arch
      })));
    }
    t(null, u);
  }), n.on("error", function(c) {
    o = c, t(c);
  }), this;
};
Se.prototype.get = function(t, r) {
  if (typeof r != "function")
    throw new TypeError("must specify a callback");
  var n = ["QUERY", this.path];
  t == "" ? n.push("/ve") : n = n.concat(["/v", t]), $n(n, this.arch);
  var i = gn(wn(), n, {
    cwd: void 0,
    env: process.env,
    shell: !0,
    windowsHide: !0,
    stdio: ["ignore", "pipe", "pipe"]
  }), s = "", o = this, a = null, c = vn(i);
  return i.on("close", function(u) {
    if (!a)
      if (u !== 0)
        r(_n("QUERY", u, c), null);
      else {
        for (var l = [], f = null, h = s.split(`
`), p = 0, y = 0, _ = h.length; y < _; y++) {
          var v = h[y].trim();
          v.length > 0 && (p != 0 && l.push(v), ++p);
        }
        var m = l[l.length - 1] || "", w = C$.exec(m), P, C, L;
        w && (P = w[1].trim(), C = w[2].trim(), L = w[3], f = new eo(o.host, o.hive, o.key, P, C, L, o.arch)), r(null, f);
      }
  }), i.stdout.on("data", function(u) {
    s += u.toString();
  }), i.on("error", function(u) {
    a = u, r(u);
  }), this;
};
Se.prototype.set = function(t, r, n, i) {
  if (typeof i != "function")
    throw new TypeError("must specify a callback");
  if (R$.indexOf(r) == -1)
    throw Error("illegal type specified.");
  var s = ["ADD", this.path];
  t == "" ? s.push("/ve") : s = s.concat(["/v", t]), s = s.concat(["/t", r, "/d", n, "/f"]), $n(s, this.arch);
  var o = gn(wn(), s, {
    cwd: void 0,
    env: process.env,
    shell: !0,
    windowsHide: !0,
    stdio: ["ignore", "pipe", "pipe"]
  }), a = null, c = vn(o);
  return o.on("close", function(u) {
    a || i(u !== 0 ? _n("ADD", u, c) : null);
  }), o.stdout.on("data", function(u) {
  }), o.on("error", function(u) {
    a = u, i(u);
  }), this;
};
Se.prototype.remove = function(t, r) {
  if (typeof r != "function")
    throw new TypeError("must specify a callback");
  var n = t ? ["DELETE", this.path, "/f", "/v", t] : ["DELETE", this.path, "/f", "/ve"];
  $n(n, this.arch);
  var i = gn(wn(), n, {
    cwd: void 0,
    env: process.env,
    shell: !0,
    windowsHide: !0,
    stdio: ["ignore", "pipe", "pipe"]
  }), s = null, o = vn(i);
  return i.on("close", function(a) {
    s || (a !== 0 ? r(_n("DELETE", a, o), null) : r(null));
  }), i.stdout.on("data", function(a) {
  }), i.on("error", function(a) {
    s = a, r(a);
  }), this;
};
Se.prototype.clear = function(t) {
  if (typeof t != "function")
    throw new TypeError("must specify a callback");
  var r = ["DELETE", this.path, "/f", "/va"];
  $n(r, this.arch);
  var n = gn(wn(), r, {
    cwd: void 0,
    env: process.env,
    shell: !0,
    windowsHide: !0,
    stdio: ["ignore", "pipe", "pipe"]
  }), i = null, s = vn(n);
  return n.on("close", function(o) {
    i || (o !== 0 ? t(_n("DELETE", o, s), null) : t(null));
  }), n.stdout.on("data", function(o) {
  }), n.on("error", function(o) {
    i = o, t(o);
  }), this;
};
Se.prototype.erase = Se.prototype.clear;
Se.prototype.destroy = function(t) {
  if (typeof t != "function")
    throw new TypeError("must specify a callback");
  var r = ["DELETE", this.path, "/f"];
  $n(r, this.arch);
  var n = gn(wn(), r, {
    cwd: void 0,
    env: process.env,
    shell: !0,
    windowsHide: !0,
    stdio: ["ignore", "pipe", "pipe"]
  }), i = null, s = vn(n);
  return n.on("close", function(o) {
    i || (o !== 0 ? t(_n("DELETE", o, s), null) : t(null));
  }), n.stdout.on("data", function(o) {
  }), n.on("error", function(o) {
    i = o, t(o);
  }), this;
};
Se.prototype.create = function(t) {
  if (typeof t != "function")
    throw new TypeError("must specify a callback");
  var r = ["ADD", this.path, "/f"];
  $n(r, this.arch);
  var n = gn(wn(), r, {
    cwd: void 0,
    env: process.env,
    shell: !0,
    windowsHide: !0,
    stdio: ["ignore", "pipe", "pipe"]
  }), i = null, s = vn(n);
  return n.on("close", function(o) {
    i || (o !== 0 ? t(_n("ADD", o, s), null) : t(null));
  }), n.stdout.on("data", function(o) {
  }), n.on("error", function(o) {
    i = o, t(o);
  }), this;
};
Se.prototype.keyExists = function(t) {
  return this.values(function(r, n) {
    if (r)
      return r.code == 1 ? t(null, !1) : t(r);
    t(null, !0);
  }), this;
};
Se.prototype.valueExists = function(t, r) {
  return this.get(t, function(n, i) {
    if (n)
      return n.code == 1 ? r(null, !1) : r(n);
    r(null, !0);
  }), this;
};
var w9 = Se;
const Yy = /* @__PURE__ */ Qa(w9), E9 = "1.0.5", S9 = {
  version: E9
}, $e = {
  // 🎮 Informations du launcher et serveur
  launcher: {
    name: "Unreallife launcher",
    version: S9.version
  },
  servers: [
    {
      id: "1",
      name: "UnrealLife",
      ip: "91.134.62.7",
      port: 2302,
      queryPort: 2303,
      maxSlots: 64,
      password: "btrteam",
      isDefault: !0
    }
  ],
  mods: {
    folderName: "@A3URL",
    urlMods: "https://downloads.unreallife.fr/mods",
    urlRessources: "https://downloads.unreallife.fr/ressources",
    manifestUrl: "https://downloads.unreallife.fr/mods/manifest.json"
  },
  // 📰 Configuration des nouvelles (JSON moderne)
  news: {
    url: "https://downloads.unreallife.fr/news/news.json",
    refreshInterval: 3e5
    // 5 minutes
  },
  // 🔗 Liens utiles
  links: {
    principal: [
      {
        title: "Site Web Officiel",
        description: "Accédez au site web du serveur",
        url: "https://unreallife.fr/",
        icon: "🌐"
      },
      {
        title: "Intranet",
        description: "Gérer votre compte et vos informations",
        url: "https://intranet.unreallife.fr/",
        icon: "🌐"
      }
    ],
    communaute: [
      {
        title: "Discord",
        description: "Rejoignez notre serveur Discord",
        url: "https://discord.gg/SRMgZRPrqg",
        icon: "💬"
      }
    ],
    communication: [
      {
        title: "TeamSpeak 3",
        description: "Serveur vocal pour la communication en jeu",
        url: "ts3server://ts3.unreallife.fr",
        icon: "🎤"
      },
      {
        title: "Guide TFAR",
        description: "Guide d'utilisation de Task Force Arrowhead Radio",
        url: "https://discord.com/channels/791056321596227595/1410997569877839956",
        icon: "📡"
      }
    ],
    information: [
      {
        title: "Règlement",
        description: "Règles et conditions d'utilisation du serveur",
        url: "https://discord.com/channels/791056321596227595/1427012155504464054",
        icon: "📋"
      }
    ],
    support: [
      {
        title: "Ticket Support",
        description: "Créer un ticket de support",
        url: "https://discord.com/channels/791056321596227595/1299421761644793917",
        icon: "🎫"
      },
      {
        title: "FAQ",
        description: "Questions fréquemment posées",
        url: "https://discord.com/channels/791056321596227595/791361882870513674",
        icon: "❓"
      }
    ]
  },
  // 🔧 Mode maintenance
  maintenance: !1,
  // ⚡ Optimisations
  performance: {
    chunkSize: 1024 * 1024,
    // 1MB chunks pour téléchargement
    concurrentDownloads: 3,
    // 3 téléchargements simultanés
    quickCheckSampleSize: 20
    // Vérifier seulement 20 fichiers au démarrage
  },
  // 🎨 Personnalisation UI
  ui: {
    primaryColor: "#ff6b35",
    // Orange Arma 3
    secondaryColor: "#dc2626",
    // Rouge Arma 3
    accentColor: "#10b981",
    // Vert succès
    particleCount: 30,
    animationDuration: 300
  }
};
function eh(e) {
  return e.length > 0 && e !== "." && e !== ".." && !/[<>:"/\\|?*]/.test(e) && !Array.from(e).some((t) => t.charCodeAt(0) < 32) && !/[. ]$/.test(e) && !/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(e);
}
function I$(e) {
  return typeof e == "string" && /^[a-f0-9]{64}$/i.test(e);
}
async function th(e, t = {}) {
  const r = new URL(e);
  if (r.protocol !== "https:" || r.username || r.password)
    throw new Error("Une URL HTTPS authentifiée est requise");
  return fetch(r.toString(), { ...t, redirect: "error" });
}
async function k$(e) {
  const t = new URL(e.endsWith("/") ? e : `${e}/`), r = await th(new URL("index.json", t).toString(), {
    signal: AbortSignal.timeout(3e4)
  });
  if (!r.ok) throw new Error(`Index des ressources indisponible (HTTP ${r.status})`);
  const n = await r.json();
  if (!Array.isArray(n)) throw new Error("Index des ressources invalide");
  const i = /* @__PURE__ */ new Set();
  return n.map((s) => {
    if (!s || typeof s != "object" || !("name" in s) || !("hash" in s) || !("size" in s) || typeof s.name != "string" || !s.name.split("/").every(eh) || !/\.(dll|ts3_plugin)$/i.test(s.name) || !I$(s.hash) || typeof s.size != "number" || !Number.isSafeInteger(s.size) || s.size < 0)
      throw new Error("Entrée invalide dans l'index des ressources");
    const o = s.name.split("/").pop().toLowerCase();
    if (i.has(o)) throw new Error("Noms de ressources en conflit");
    return i.add(o), { name: s.name, hash: s.hash, size: s.size };
  });
}
function b9(e, t) {
  const r = new URL(e.endsWith("/") ? e : `${e}/`);
  if (!t.split("/").every(eh)) throw new Error("Chemin de ressource invalide");
  return new URL(t.split("/").map(encodeURIComponent).join("/"), r).toString();
}
async function Ya(e) {
  return new Promise((t, r) => {
    const n = Dn.createHash("sha256"), i = ie.createReadStream(e);
    i.on("data", (s) => n.update(s)), i.on("end", () => t(n.digest("hex"))), i.on("error", r);
  });
}
async function D$(e, t, r, n, i = 3) {
  var c;
  const s = `${t}.partial`;
  if (await ie.ensureDir(ee.dirname(t)), n && await ie.pathExists(t))
    try {
      if ((await Ya(t)).toLowerCase() === n.toLowerCase()) {
        const l = ee.basename(t);
        console.log(`✅ ${l} déjà à jour, téléchargement ignoré`), await ie.pathExists(s) && await ie.remove(s);
        return;
      }
    } catch {
    }
  let o = 0, a = !1;
  for (; ; )
    try {
      const u = await ie.pathExists(s) ? (await ie.stat(s)).size : 0, l = {};
      u > 0 && !a && (l.Range = `bytes=${u}-`);
      const f = new AbortController(), h = setTimeout(() => f.abort(), 6e4);
      let p;
      try {
        p = await th(e, {
          headers: l,
          signal: f.signal
        }), clearTimeout(h);
      } catch (P) {
        throw clearTimeout(h), P instanceof Error && P.name === "AbortError" ? new Error("Timeout de connexion (60s)") : P;
      }
      if (p.status === 416) {
        const P = ee.basename(t);
        throw console.warn(`⚠️ Erreur 416 pour ${P} - Le fichier partiel est invalide, redémarrage...`), await ie.pathExists(s) && await ie.remove(s), a = !0, new Error("HTTP 416 - Fichier partiel invalide");
      }
      if (!p.ok && p.status !== 206)
        throw new Error(`HTTP ${p.status}`);
      const y = p.status === 206, _ = p.headers.get("content-length") || "0", v = parseInt(_, 10) || 0, m = y ? u + v : v, w = await ie.open(s, y ? "a" : "w");
      try {
        const P = (c = p.body) == null ? void 0 : c.getReader();
        if (!P) throw new Error("No readable stream from response.body");
        let C = u;
        for (; ; ) {
          const { done: L, value: W } = await P.read();
          if (L) break;
          W && (await ie.write(w, Buffer.from(W)), C += W.length, r && m > 0 && r({
            downloadedBytes: C,
            totalBytes: m,
            percent: Math.max(0, Math.min(100, C / m * 100))
          }));
        }
      } finally {
        await ie.fsync(w), await ie.close(w);
      }
      if (n) {
        const P = await Ya(s);
        if (P.toLowerCase() !== n.toLowerCase()) {
          const C = ee.basename(t);
          throw console.error(`❌ SHA256 mismatch pour ${C}`), console.error(`   Attendu: ${n}`), console.error(`   Reçu:    ${P}`), console.error(`   Tentative ${o + 1}/${i}`), await ie.remove(s), new Error(`SHA256 mismatch: ${C} (fichier corrompu, tentative ${o + 1}/${i})`);
        }
      }
      await ie.move(s, t, { overwrite: !0 });
      return;
    } catch (u) {
      o += 1;
      const l = ee.basename(t);
      if (o >= i)
        throw console.error(`❌ Échec définitif après ${i} tentatives pour ${l}`), await ie.pathExists(s) && await ie.remove(s), u;
      (u instanceof Error && u.message.includes("SHA256 mismatch") || u instanceof Error && u.message.includes("HTTP 416") || u instanceof Error && u.message.includes("HTTP 404") || u instanceof Error && u.message.includes("HTTP 500")) && await ie.pathExists(s) && (console.log(`🔄 Suppression du fichier partiel pour ${l}, redémarrage complet...`), await ie.remove(s), a = !0), console.log(`⏳ Retry ${o}/${i} pour ${l} dans ${500 * o}ms...`), await zw(500 * o);
    }
}
function Jy(e) {
  if (!e || typeof e != "object" || !("files" in e) || !Array.isArray(e.files) || !("version" in e) || typeof e.version != "string" || !("timestamp" in e) || typeof e.timestamp != "number" || !Number.isFinite(e.timestamp) || !("totalSize" in e) || typeof e.totalSize != "number" || !Number.isSafeInteger(e.totalSize) || e.totalSize < 0 || !("deltaSupport" in e) || typeof e.deltaSupport != "boolean")
    throw new Error("Manifest invalide");
  const t = /* @__PURE__ */ new Set();
  for (const r of e.files) {
    if (!r || typeof r != "object" || typeof r.name != "string" || !eh(r.name) || !/\.(pbo|bisign)$/i.test(r.name) || !I$(r.hash) || !Number.isSafeInteger(r.size) || r.size < 0 || typeof r.lastModified != "number" || !Number.isFinite(r.lastModified))
      throw new Error("Fichier invalide dans le manifest");
    const n = r.name.toLowerCase();
    if (t.has(n)) throw new Error("Noms de fichiers en conflit dans le manifest");
    t.add(n);
  }
  return e;
}
class F$ {
  constructor(t, r) {
    yt(this, "manifestUrl");
    yt(this, "localManifestPath");
    this.manifestUrl = t, this.localManifestPath = ee.join(r, "manifest.json");
  }
  /**
   * Télécharge le manifest serveur (très rapide, ~1-5KB)
   */
  async fetchServerManifest() {
    var t;
    try {
      console.log(`🔍 Récupération manifest depuis: ${this.manifestUrl}`);
      const r = await th(this.manifestUrl, {
        signal: AbortSignal.timeout(3e4)
        // 30 secondes timeout
      });
      if (!r.ok)
        return console.error(`❌ Erreur HTTP ${r.status}: ${r.statusText} pour ${this.manifestUrl}`), null;
      const n = Jy(await r.json());
      return console.log(`✅ Manifest récupéré: ${((t = n.files) == null ? void 0 : t.length) || 0} fichiers`), n;
    } catch (r) {
      return r instanceof Error ? console.error(`❌ Erreur fetch manifest (${this.manifestUrl}):`, r.message) : console.error("❌ Erreur fetch manifest:", r), null;
    }
  }
  /**
   * Lit le manifest local s'il existe
   */
  async getLocalManifest() {
    try {
      if (await ie.pathExists(this.localManifestPath))
        return Jy(await ie.readJson(this.localManifestPath));
    } catch (t) {
      throw new Error(`Erreur lecture manifest local: ${t instanceof Error ? t.message : String(t)}`);
    }
    return null;
  }
  /**
   * Sauvegarde le manifest local
   */
  async saveLocalManifest(t) {
    await ie.ensureDir(ee.dirname(this.localManifestPath)), await ie.writeJson(this.localManifestPath, t, { spaces: 2 });
  }
  /**
   * Compare les manifests et retourne seulement les fichiers à télécharger
   * TRÈS RAPIDE - Compare seulement hash + size + lastModified
   */
  async calculateDelta(t, r = !1) {
    const n = await this.fetchServerManifest(), i = await this.getLocalManifest();
    if (!n)
      throw new Error(
        `Impossible de récupérer le manifest serveur depuis ${this.manifestUrl}. Vérifiez votre connexion Internet et que le serveur est accessible.`
      );
    const s = [], o = [];
    let a = 0;
    const c = !i;
    c && console.log("🔍 Première utilisation : scan du dossier local...");
    for (const u of n.files) {
      const l = i == null ? void 0 : i.files.find((_) => _.name === u.name), f = ee.join(t, u.name), h = await ie.pathExists(f);
      let p = !1, y = "";
      if (!h)
        p = !0, y = l ? "fichier manquant" : "nouveau";
      else if (!l && c)
        console.log(`   🔍 Vérification de ${u.name}...`), (await ie.stat(f)).size !== u.size ? (p = !0, y = "taille différente") : await this.calculateFileHash(f) !== u.hash ? (p = !0, y = "hash différent") : console.log(`   ✅ ${u.name} - déjà à jour`);
      else if (l) {
        const _ = l.hash !== u.hash, v = l.lastModified !== u.lastModified;
        _ || v ? (p = !0, y = _ ? "hash différent" : "modifié") : r && ((await ie.stat(f)).size !== u.size || await this.calculateFileHash(f) !== u.hash) && (p = !0, y = "fichier corrompu");
      } else
        p = !0, y = "absent du manifest local";
      p && (console.log(`   📥 ${u.name} - ${y}`), s.push(u), a += u.size);
    }
    if (i)
      for (const u of i.files)
        n.files.find((f) => f.name === u.name) || (console.log(`   🗑️ ${u.name} - supprimé du serveur`), o.push(u.name));
    else
      try {
        if (await ie.pathExists(t)) {
          const u = await ie.readdir(t);
          for (const l of u) {
            if (l.startsWith(".") || l === "manifest.json") continue;
            const f = ee.join(t, l);
            (await ie.stat(f)).isFile() && (n.files.find((y) => y.name === l) || (console.log(`   🗑️ ${l} - fichier orphelin (pas dans le manifest serveur)`), o.push(l)));
          }
        }
      } catch (u) {
        console.error("Erreur lors du scan des fichiers orphelins:", u);
      }
    return console.log(`📊 Résultat: ${s.length} à télécharger, ${o.length} à supprimer`), { toDownload: s, toDelete: o, totalDownloadSize: a, serverManifest: n };
  }
  /**
   * Vérification rapide par sampling (vérifie seulement quelques fichiers)
   * Utile pour un check rapide au démarrage
   */
  async quickIntegrityCheck(t, r = 5) {
    const n = await this.getLocalManifest();
    if (!n) return !1;
    const i = n.files.sort(() => 0.5 - Math.random()).slice(0, Math.min(r, n.files.length));
    for (const s of i) {
      const o = ee.join(t, s.name);
      if (!await ie.pathExists(o) || (await ie.stat(o)).size !== s.size || await this.calculateFileHash(o) !== s.hash) return !1;
    }
    return !0;
  }
  /**
   * Hash rapide avec streaming pour les gros fichiers
   */
  async calculateFileHash(t) {
    return new Promise((r, n) => {
      const i = Dn.createHash("sha256"), s = ie.createReadStream(t, { highWaterMark: 1024 * 1024 });
      s.on("data", (o) => i.update(o)), s.on("end", () => r(i.digest("hex"))), s.on("error", n);
    });
  }
}
function Is(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function P9(e) {
  if (!Is(e) || typeof e.id != "string" || typeof e.title != "string" || typeof e.content != "string" || typeof e.author != "string")
    throw new Error("Format d'actualité invalide");
  const t = e.type, r = e.priority, n = e.tags ?? [], i = e.publishedAt ?? e.timestamp ?? Date.now();
  if (!Array.isArray(n) || !n.every((o) => typeof o == "string") || typeof i != "number" || !Number.isFinite(i))
    throw new Error("Format d'actualité invalide");
  const s = {
    id: e.id,
    title: e.title,
    content: e.content,
    author: e.author,
    type: t === "update" || t === "event" || t === "warning" || t === "maintenance" ? t : "info",
    priority: r === "critical" || r === "high" || r === "low" ? r : "medium",
    publishedAt: i,
    tags: n
  };
  return typeof e.expiresAt == "number" && (s.expiresAt = e.expiresAt), typeof e.imageUrl == "string" && (s.imageUrl = e.imageUrl), Is(e.actionButton) && typeof e.actionButton.text == "string" && typeof e.actionButton.url == "string" && (s.actionButton = { text: e.actionButton.text, url: e.actionButton.url }), s;
}
class T9 {
  constructor(t, r) {
    yt(this, "newsUrl");
    yt(this, "localNewsPath");
    this.newsUrl = t, this.localNewsPath = ee.join(r, "news.json");
  }
  /**
  * Récupérer les actualités depuis le serveur
  */
  async fetchNews() {
    if (!this.newsUrl || this.newsUrl.trim() === "")
      return null;
    try {
      const t = await fetch(this.newsUrl, { signal: AbortSignal.timeout(15e3) });
      if (!t.ok)
        return console.error(`Erreur HTTP ${t.status} lors du chargement des actualités`), null;
      const r = t.headers.get("content-type");
      if (!r || !r.includes("application/json"))
        return console.log("URL news ne retourne pas du JSON, actualités désactivées"), null;
      const n = await t.json();
      let i;
      if (Array.isArray(n))
        i = n;
      else if (Is(n) && Array.isArray(n.items))
        i = n.items;
      else
        return console.error("Format de données news non reconnu"), null;
      const s = i.map(P9), o = Date.now(), a = s.filter(
        (c) => !c.expiresAt || c.expiresAt > o
      );
      return {
        version: Is(n) && typeof n.version == "string" ? n.version : "1.0.0",
        lastUpdated: Is(n) && typeof n.lastUpdated == "number" ? n.lastUpdated : Date.now(),
        items: a
      };
    } catch (t) {
      return console.error("Erreur fetch news:", t), null;
    }
  }
  /**
   * Sauvegarder les actualités localement
   */
  async saveLocalNews(t) {
    await ie.ensureDir(ee.dirname(this.localNewsPath)), await ie.writeJson(this.localNewsPath, t, { spaces: 2 });
  }
  /**
   * Lire les actualités locales
   */
  async getLocalNews() {
    try {
      if (await ie.pathExists(this.localNewsPath))
        return await ie.readJson(this.localNewsPath);
    } catch (t) {
      console.error("Erreur lecture news locales:", t);
    }
    return null;
  }
  /**
   * Obtenir les actualités avec fallback local
   */
  async getNews() {
    const t = await this.fetchNews();
    if (t) {
      try {
        await this.saveLocalNews(t);
      } catch (n) {
        console.error("Erreur sauvegarde des actualités locales:", n);
      }
      return { items: this.sortNewsByPriority(t.items), cached: !1 };
    }
    const r = await this.getLocalNews();
    if (r)
      return console.warn("Actualités serveur indisponibles, utilisation du cache local"), { items: this.sortNewsByPriority(r.items.filter((n) => !n.expiresAt || n.expiresAt > Date.now())), cached: !0 };
    throw new Error("Impossible de charger les actualités et aucun cache local n'est disponible");
  }
  /**
   * Trier les actualités par priorité et date
   */
  sortNewsByPriority(t) {
    const r = { critical: 4, high: 3, medium: 2, low: 1 };
    return t.sort((n, i) => {
      const s = (r[i.priority] || 1) - (r[n.priority] || 1);
      return s !== 0 ? s : i.publishedAt - n.publishedAt;
    });
  }
  /**
   * Obtenir les actualités critiques (maintenance, urgence)
   */
  async getCriticalNews() {
    return (await this.getNews()).items.filter((r) => r.priority === "critical");
  }
}
var gs = {}, Uc = {}, wo = {};
Object.defineProperty(wo, "__esModule", { value: !0 });
wo.PromiseSocket = void 0;
const A9 = Kw;
class N9 {
  constructor(t, r) {
    if (this._attempts = t, this._timeout = r, Array.isArray(this._timeout) && this._attempts !== this._timeout.length)
      throw new Error(`Number of attempts (${this._attempts}) does not match the length of the timeout array (${this._timeout.length})`);
    this._socket = (0, A9.createSocket)("udp4");
  }
  async send(t, r, n) {
    return new Promise(async (i, s) => {
      for (let o = 0; o < this._attempts; o++) {
        let a;
        Array.isArray(this._timeout) ? a = this._timeout[o] : a = this._timeout;
        try {
          const c = await this._socketSend(t, r, n, a);
          return i(c);
        } catch (c) {
          if (o === this._attempts - 1)
            return s(c);
        }
      }
    });
  }
  closeSocket() {
    this._socket.close();
  }
  _socketSend(t, r, n, i) {
    return new Promise((s, o) => {
      this._socket.send(t, n, r, (a) => {
        if (a)
          return o(typeof a == "string" ? new Error(a) : a);
        const c = (f) => (this._socket.removeListener("message", c), this._socket.removeListener("error", u), clearTimeout(l), s(f)), u = (f) => (clearTimeout(l), o(f)), l = setTimeout(() => (this._socket.removeListener("message", c), this._socket.removeListener("error", u), o("Timeout reached. Possible reasons: You are being rate limited; Timeout too short; Wrong server host configured;")), i);
        this._socket.on("message", c), this._socket.on("error", u);
      });
    });
  }
}
wo.PromiseSocket = N9;
Object.defineProperty(Uc, "__esModule", { value: !0 });
Uc.queryMasterServer = void 0;
const O9 = wo, xl = "0.0.0.0:0", R9 = Buffer.from([255, 255, 255, 255, 102, 10]);
async function C9(e, t, r = {}, n = 1e3, i) {
  const s = e.split(":"), o = s[0], a = parseInt(s[1]);
  return await new I9(o, a, t, r, n, i).fetchServers();
}
Uc.queryMasterServer = C9;
class I9 {
  constructor(t, r, n, i, s, o) {
    this._host = t, this._port = r, this._region = n, this._filters = i, this._maxHosts = o, this._seedId = xl, this._hosts = [], this._promiseSocket = new O9.PromiseSocket(1, s);
  }
  async fetchServers() {
    do {
      let t;
      try {
        t = await this._promiseSocket.send(this._buildPacket(), this._host, this._port);
      } catch (n) {
        throw this._promiseSocket.closeSocket(), new Error(n);
      }
      const r = this._parseBuffer(t);
      if (this._seedId = r[r.length - 1], this._hosts.push(...r), this._maxHosts && this._hosts.length >= this._maxHosts && this._hosts[this._maxHosts - 1] !== xl)
        return this._promiseSocket.closeSocket(), this._hosts.slice(0, this._maxHosts);
    } while (this._seedId !== xl);
    return this._promiseSocket.closeSocket(), this._hosts.pop(), this._hosts;
  }
  _buildPacket() {
    return Buffer.concat([
      Buffer.from([49]),
      Buffer.from([this._region]),
      Buffer.from(this._seedId, "ascii"),
      Buffer.from([0]),
      Buffer.from(this.formatFilters(), "ascii")
    ]);
  }
  formatFilters() {
    let t = "";
    for (const r of Object.keys(this._filters)) {
      let n = this._filters[r];
      t += "\\" + r + "\\", r === "nor" || r === "nand" ? t += Object.keys(n).length + this._slashifyObject(n) : Array.isArray(n) ? t += n.join(",") : t += n;
    }
    return t += "\0", t;
  }
  _slashifyObject(t) {
    let r = "";
    for (const n of Object.keys(t)) {
      let i = t[n];
      r += "\\" + n + "\\" + i;
    }
    return r;
  }
  _parseBuffer(t) {
    const r = [];
    t.compare(R9, 0, 6, 0, 6) === 0 && (t = t.slice(6));
    let n = 0;
    for (; n < t.length; ) {
      const i = this._numberToIp(t.readInt32BE(n)), s = t[n + 4] << 8 | t[n + 5];
      r.push(`${i}:${s}`), n += 6;
    }
    return r;
  }
  _numberToIp(t) {
    var r = new ArrayBuffer(4), n = new DataView(r);
    n.setUint32(0, t);
    for (var i = new Array(), s = 0; s < 4; s++)
      i[s] = n.getUint8(s);
    return i.join(".");
  }
}
var j$ = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.REGIONS = void 0, function(t) {
    t[t.US_EAST_COAST = 0] = "US_EAST_COAST", t[t.US_WEST_COAST = 1] = "US_WEST_COAST", t[t.SOUTH_AMERICA = 2] = "SOUTH_AMERICA", t[t.EUROPE = 3] = "EUROPE", t[t.ASIA = 4] = "ASIA", t[t.AUSTRALIA = 5] = "AUSTRALIA", t[t.MIDDLE_EAST = 6] = "MIDDLE_EAST", t[t.AFRICA = 7] = "AFRICA", t[t.ALL = 255] = "ALL";
  }(e.REGIONS || (e.REGIONS = {}));
})(j$);
var cn = {};
Object.defineProperty(cn, "__esModule", { value: !0 });
cn.queryGameServerRules = cn.queryGameServerPlayer = cn.queryGameServerInfo = void 0;
const k9 = wo;
async function D9(e, t = 1, r = 1e3) {
  const n = e.split(":"), i = n[0], s = parseInt(n[1]);
  return await new rh(i, s, t, r).info();
}
cn.queryGameServerInfo = D9;
async function F9(e, t = 1, r = 1e3) {
  const n = e.split(":"), i = n[0], s = parseInt(n[1]);
  return await new rh(i, s, t, r).player();
}
cn.queryGameServerPlayer = F9;
async function j9(e, t = 1, r = 1e3) {
  const n = e.split(":"), i = n[0], s = parseInt(n[1]);
  return await new rh(i, s, t, r).rules();
}
cn.queryGameServerRules = j9;
class rh {
  constructor(t, r, n, i) {
    this._host = t, this._port = r, this._promiseSocket = new k9.PromiseSocket(n, i);
  }
  async info() {
    let t;
    try {
      t = await this._promiseSocket.send(this._buildInfoPacket(), this._host, this._port);
    } catch (n) {
      throw this._promiseSocket.closeSocket(), new Error(n);
    }
    if (this._isChallengeResponse(t)) {
      t = t.slice(5);
      const n = t;
      try {
        t = await this._promiseSocket.send(this._buildInfoPacket(n), this._host, this._port);
      } catch (i) {
        throw this._promiseSocket.closeSocket(), new Error(i);
      }
    }
    return this._promiseSocket.closeSocket(), this._parseInfoBuffer(t);
  }
  async player() {
    let t, r = !1, n = 0;
    do {
      let s;
      try {
        s = await this._promiseSocket.send(this._buildPacket(Buffer.from([85])), this._host, this._port);
      } catch (a) {
        throw this._promiseSocket.closeSocket(), new Error(a);
      }
      const o = s.slice(5);
      try {
        t = await this._promiseSocket.send(this._buildPacket(Buffer.from([85]), o), this._host, this._port);
      } catch (a) {
        throw this._promiseSocket.closeSocket(), new Error(a);
      }
      this._isChallengeResponse(t) || (r = !0), n++;
    } while (!r && n < 5);
    if (this._promiseSocket.closeSocket(), this._isChallengeResponse(t))
      throw new Error("Server kept sending challenge responses.");
    return this._parsePlayerBuffer(t);
  }
  async rules() {
    let t;
    try {
      t = await this._promiseSocket.send(this._buildPacket(Buffer.from([86])), this._host, this._port);
    } catch (s) {
      throw this._promiseSocket.closeSocket(), new Error(s);
    }
    const r = t.slice(5);
    let n;
    try {
      n = await this._promiseSocket.send(this._buildPacket(Buffer.from([86]), r), this._host, this._port);
    } catch (s) {
      throw this._promiseSocket.closeSocket(), new Error(s);
    }
    return this._promiseSocket.closeSocket(), this._parseRulesBuffer(n);
  }
  _buildInfoPacket(t) {
    let r = Buffer.concat([
      Buffer.from([255, 255, 255, 255]),
      Buffer.from([84]),
      Buffer.from("Source Engine Query", "ascii"),
      Buffer.from([0])
    ]);
    return t && (r = Buffer.concat([
      r,
      t
    ])), r;
  }
  _buildPacket(t, r) {
    let n = Buffer.concat([
      Buffer.from([255, 255, 255, 255]),
      t
    ]);
    return r ? n = Buffer.concat([
      n,
      r
    ]) : n = Buffer.concat([
      n,
      Buffer.from([255, 255, 255, 255])
    ]), n;
  }
  _isChallengeResponse(t) {
    return t.compare(Buffer.from([255, 255, 255, 255, 65]), 0, 5, 0, 5) === 0;
  }
  _parseInfoBuffer(t) {
    const r = {};
    if (t = t.slice(5), [r.protocol, t] = this._readUInt8(t), [r.name, t] = this._readString(t), [r.map, t] = this._readString(t), [r.folder, t] = this._readString(t), [r.game, t] = this._readString(t), [r.appId, t] = this._readInt16LE(t), [r.players, t] = this._readUInt8(t), [r.maxPlayers, t] = this._readUInt8(t), [r.bots, t] = this._readUInt8(t), r.serverType = t.subarray(0, 1).toString("utf-8"), t = t.slice(1), r.environment = t.subarray(0, 1).toString("utf-8"), t = t.slice(1), [r.visibility, t] = this._readUInt8(t), [r.vac, t] = this._readUInt8(t), [r.version, t] = this._readString(t), t.length > 1) {
      let n;
      [n, t] = this._readUInt8(t), n & 128 && ([r.port, t] = this._readInt16LE(t)), n & 16 && (t = t.slice(8)), n & 64 && ([r.spectatorPort, t] = this._readUInt8(t), [r.spectatorName, t] = this._readString(t)), n & 32 && ([r.keywords, t] = this._readString(t)), n & 1 && (r.gameId = t.readBigInt64LE(), t = t.slice(8));
    }
    return r;
  }
  _parsePlayerBuffer(t) {
    const r = {};
    t = t.slice(5), [r.playerCount, t] = this._readUInt8(t), r.players = [];
    for (let n = 0; n < r.playerCount; n++) {
      let i;
      [i, t] = this._readPlayer(t), r.players.push(i);
    }
    return r;
  }
  _parseRulesBuffer(t) {
    const r = {};
    t = t.slice(5), [r.ruleCount, t] = this._readInt16LE(t), r.rules = [];
    for (let n = 0; n < r.ruleCount; n++) {
      let i;
      [i, t] = this._readRule(t), r.rules.push(i);
    }
    return r;
  }
  _readString(t) {
    const r = t.indexOf(0), n = t.subarray(0, r), i = t.slice(r + 1);
    return [n.toString("utf-8"), i];
  }
  _readUInt8(t) {
    return [t.readUInt8(), t.slice(1)];
  }
  _readInt16LE(t) {
    return [t.readInt16LE(), t.slice(2)];
  }
  _readPlayer(t) {
    let r = {};
    return [r.index, t] = this._readUInt8(t), [r.name, t] = this._readString(t), r.score = t.readInt32LE(), t = t.slice(4), r.duration = t.readFloatLE(), t = t.slice(4), [r, t];
  }
  _readRule(t) {
    let r = {};
    return [r.name, t] = this._readString(t), [r.value, t] = this._readString(t), [r, t];
  }
}
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.queryGameServerRules = e.queryGameServerPlayer = e.queryGameServerInfo = e.REGIONS = e.queryMasterServer = void 0;
  var t = Uc;
  Object.defineProperty(e, "queryMasterServer", { enumerable: !0, get: function() {
    return t.queryMasterServer;
  } });
  var r = j$;
  Object.defineProperty(e, "REGIONS", { enumerable: !0, get: function() {
    return r.REGIONS;
  } });
  var n = cn;
  Object.defineProperty(e, "queryGameServerInfo", { enumerable: !0, get: function() {
    return n.queryGameServerInfo;
  } }), Object.defineProperty(e, "queryGameServerPlayer", { enumerable: !0, get: function() {
    return n.queryGameServerPlayer;
  } }), Object.defineProperty(e, "queryGameServerRules", { enumerable: !0, get: function() {
    return n.queryGameServerRules;
  } });
})(gs);
class L9 {
  constructor() {
    yt(this, "lastServerInfo", null);
    yt(this, "lastQueryTime", 0);
    yt(this, "CACHE_DURATION", 1e4);
    // 10 secondes de cache
    yt(this, "consecutiveErrors", 0);
    yt(this, "lastErrorLogTime", 0);
    yt(this, "ERROR_LOG_INTERVAL", 6e4);
  }
  // Logger les erreurs max 1 fois par minute
  /**
   * Implémentation native du protocole Steam Query A2S_INFO
   * Aucun mot de passe requis - informations publiques
   */
  async getPublicServerInfo() {
    const t = Date.now();
    if (this.lastServerInfo && t - this.lastQueryTime < this.CACHE_DURATION)
      return this.lastServerInfo;
    try {
      const r = Date.now(), n = $e.servers[0].queryPort || $e.servers[0].port, i = `${$e.servers[0].ip}:${n}`;
      this.consecutiveErrors === 0 && console.log(`🔍 Steam Query vers ${i}...`);
      const s = await gs.queryGameServerInfo(
        i,
        1,
        15e3
        // Augmenté à 15 secondes
      );
      let o = [];
      try {
        const l = await gs.queryGameServerPlayer(
          i,
          1,
          15e3
        );
        o = Array.isArray(l) ? l.map((f) => f == null ? void 0 : f.name).filter(Boolean) : [];
      } catch {
      }
      const a = Date.now() - r, c = {
        playerCount: (s == null ? void 0 : s.players) ?? 0,
        maxPlayers: (s == null ? void 0 : s.maxPlayers) ?? $e.servers[0].maxSlots,
        serverName: (s == null ? void 0 : s.name) ?? $e.servers[0].name,
        map: (s == null ? void 0 : s.map) ?? "",
        gameMode: (s == null ? void 0 : s.game) ?? "",
        ping: a,
        isOnline: !0,
        version: (s == null ? void 0 : s.version) ?? "Unknown",
        playerList: o
      };
      this.lastServerInfo = c, this.lastQueryTime = t;
      const u = this.consecutiveErrors > 0;
      return this.consecutiveErrors = 0, u && console.log(`✅ Steam Query reconnecté: ${c.playerCount}/${c.maxPlayers} joueurs, ${a}ms`), c;
    } catch {
      this.consecutiveErrors++, t - this.lastErrorLogTime > this.ERROR_LOG_INTERVAL && (console.warn(`⚠️ Steam Query indisponible (${this.consecutiveErrors} échecs) - Le serveur est peut-être hors ligne ou le port ${$e.servers[0].queryPort} n'est pas ouvert`), this.lastErrorLogTime = t);
      const i = {
        playerCount: 0,
        maxPlayers: 0,
        serverName: "",
        map: "",
        gameMode: "",
        ping: 0,
        isOnline: !1,
        version: "",
        playerList: []
      };
      return this.lastServerInfo = i, this.lastQueryTime = t, i;
    }
  }
  // Les implémentations UDP natives sont remplacées par la librairie steam-server-query
  /**
   * Ping simple du serveur
   */
  async pingServer() {
    try {
      const t = Date.now(), r = $e.servers[0].queryPort || $e.servers[0].port, n = `${$e.servers[0].ip}:${r}`;
      return await gs.queryGameServerInfo(
        n,
        1,
        15e3
      ), { online: !0, ping: Date.now() - t };
    } catch {
      return { online: !1, ping: 0 };
    }
  }
  /**
   * Vérifier si le serveur est en ligne
   */
  async isServerOnline() {
    return (await this.pingServer()).online;
  }
  /**
   * Obtenir seulement le nombre de joueurs (requête très rapide)
   */
  async getPlayerCount() {
    try {
      const t = $e.servers[0].queryPort || $e.servers[0].port, r = `${$e.servers[0].ip}:${t}`, n = await gs.queryGameServerInfo(
        r,
        1,
        15e3
      );
      return {
        count: (n == null ? void 0 : n.players) ?? 0,
        max: (n == null ? void 0 : n.maxPlayers) ?? $e.servers[0].maxSlots
      };
    } catch {
      return { count: 0, max: $e.servers[0].maxSlots };
    }
  }
}
const Mt = new m9({
  name: "userData",
  cwd: "arma3-data",
  fileExtension: "json"
});
let fs = null, ua = null;
async function M9() {
  return new Promise((e) => {
    new Yy({
      hive: Yy.HKLM,
      key: "\\SOFTWARE\\WOW6432Node\\Bohemia Interactive\\Arma 3"
    }).get("main", (r, n) => {
      e(r || !n ? null : n.value);
    });
  });
}
function U9(e) {
  return ie.existsSync(`${e}\\${$e.mods.folderName}`);
}
async function x9(e) {
  return await ie.pathExists(`${e}\\arma3.exe`);
}
function ce(e, t, r, n, i, s, o) {
  e == null || e.webContents.send("main-process-message", {
    message: t,
    success: r,
    error: n,
    data: i,
    fileProgress: s,
    timeRemaining: o
  });
}
function q9(e) {
  let t = Promise.resolve(), r = !1;
  const n = (a) => (t = t.then(a).catch((c) => {
    console.error("Erreur lors de l'opération sur les mods:", c), ce(e, "mods-check-error", void 0, c instanceof Error ? c.message : "Erreur de synchronisation");
  }), t), i = async (a = !1) => {
    const c = await B9(e);
    r = c === "integrity", a && (c === "outdated" || c === "integrity") && await o(r);
  };
  ua = new L9(), console.log(`✅ Steam Query activé pour ${$e.servers[0].ip}:${$e.servers[0].queryPort}`), setInterval(async () => {
    try {
      const a = await ua.getPublicServerInfo();
      a.isOnline ? ce(e, "server-info-update", JSON.stringify({
        playerCount: a.playerCount,
        maxPlayers: a.maxPlayers,
        serverName: a.serverName,
        map: a.map,
        gameMode: a.gameMode,
        ping: a.ping,
        isOnline: !0,
        fps: 0,
        // Pas disponible via Steam Query
        uptime: "0:00:00",
        // Pas disponible via Steam Query
        playerList: a.playerList
      })) : ce(e, "server-info-update", JSON.stringify({
        isOnline: !1
      }));
    } catch {
      ce(e, "server-info-update", JSON.stringify({
        isOnline: !1
      }));
    }
  }, 3e4);
  const s = ee.join(process.env.APPDATA || process.env.HOME || "", "arma3-data");
  fs = new T9($e.news.url, s), e.webContents.on("did-finish-load", async () => {
    let a = Mt.get("arma3Path");
    const c = Mt.get("firstLaunch");
    if ((!a || a === "null") && (a = await M9(), a && Mt.set("arma3Path", a)), a && a !== "null") {
      const u = U9(a);
      ce(
        e,
        u ? "arma3Path-mod-loaded" : "arma3Path-mod-not-loaded",
        void 0,
        u ? void 0 : `Mod ${$e.mods.folderName} non installé`
      ), c && (ce(
        e,
        "firstLaunch-done",
        "Nous vous avons trouvé Arma 3 automatiquement"
      ), Mt.set("firstLaunch", !1)), await V9(e);
    } else
      Mt.set("arma3Path", null), ce(e, "arma3Path-not-loaded");
    await n(() => i());
  }), jt.on("locate-arma3", async () => {
    try {
      const a = await Uw.showOpenDialog({
        properties: ["openDirectory"],
        title: "Sélectionner le dossier d'installation d'Arma 3",
        defaultPath: "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Arma 3"
      });
      if (!a.canceled && a.filePaths.length > 0) {
        const c = a.filePaths[0];
        await x9(c) ? (Mt.set("arma3Path", c), ce(e, "arma3Path-ready", "Arma 3 trouvé"), await n(() => i())) : ce(
          e,
          "arma3Path-invalid",
          void 0,
          "Le dossier sélectionné ne contient pas Arma 3"
        );
      }
    } catch (a) {
      console.error("Erreur lors de la sélection du dossier Arma 3:", a), ce(
        e,
        "arma3Path-error",
        void 0,
        a instanceof Error ? a.message : "Erreur inconnue"
      );
    }
  }), jt.on("check-mods", async (a, c = !1) => {
    console.log("🔄 Vérification manuelle des mods demandée"), await n(() => i(c));
  });
  async function o(a = !1) {
    const c = Mt.get("arma3Path");
    if (!c) {
      ce(e, "download-error", void 0, "Chemin Arma 3 non trouvé");
      return;
    }
    const u = `${c}\\${$e.mods.folderName}`, l = `${u}\\addons`;
    try {
      await ie.ensureDir(l), ce(e, "download-start");
      const f = new F$($e.mods.manifestUrl, u), h = await f.calculateDelta(l, a);
      if (h.toDelete.length > 0) {
        console.log(`🗑️ Suppression de ${h.toDelete.length} fichier(s) orphelin(s)...`), ce(e, "cleanup-start", `Nettoyage de ${h.toDelete.length} fichier(s) obsolète(s)...`);
        let m = 0;
        for (const w of h.toDelete) {
          const P = ee.join(l, w);
          try {
            await ie.pathExists(P) && (await ie.remove(P), m++, console.log(`   ✅ Supprimé: ${w}`));
          } catch (C) {
            throw console.error(`   ❌ Erreur suppression ${w}:`, C), C;
          }
        }
        m > 0 && ce(e, "cleanup-complete", `${m} fichier(s) supprimé(s) avec succès`);
      }
      if (h.toDownload.length === 0) {
        await f.saveLocalManifest(h.serverManifest), ce(e, "download-complete", "Mods déjà à jour");
        return;
      }
      const p = h.totalDownloadSize;
      let y = 0;
      const _ = Date.now();
      let v = 0;
      for (const m of h.toDownload) {
        const w = ee.join(l, m.name);
        let P = 0;
        await D$(
          `${$e.mods.urlMods}/${encodeURIComponent(m.name)}`,
          w,
          (C) => {
            const L = Math.floor((m.size || 0) * (C.percent / 100)), W = Math.max(0, L - P);
            P = L, y = Math.min(p, y + W);
            const Y = (Date.now() - _) / 1e3, ue = y / Math.max(Y, 1e-3), R = Math.max(0, p - y), ne = Math.round(R / Math.max(ue, 1)), B = Math.floor(ne / 60), G = Math.round(ne % 60), Q = `${B}m ${G}s`, M = p > 0 ? Math.round(y / p * 100) : 0, U = Math.round(C.percent);
            Date.now() - v > 1e3 && (ce(
              e,
              "download-progress",
              M.toString(),
              void 0,
              m.name,
              U.toString(),
              Q
            ), v = Date.now());
          },
          m.hash
        );
      }
      await f.saveLocalManifest(h.serverManifest), ce(e, "download-complete", "Mods synchronisés avec succès"), ce(e, "arma3Path-mod-loaded", "Jeu prêt à être lancé");
    } catch (f) {
      console.error("Erreur lors de la synchronisation des mods:", f);
      let h = "Erreur inconnue";
      f instanceof Error && (f.message.includes("SHA256 mismatch") ? h = "Fichier corrompu - Réessayez la synchronisation. Si le problème persiste, contactez l'administrateur." : f.message.includes("HTTP") ? h = "Erreur réseau - Vérifiez votre connexion et réessayez" : h = f.message), ce(
        e,
        "download-error",
        void 0,
        h
      );
    }
  }
  jt.on("download-mods", async () => {
    await n(() => o(r));
  }), jt.handle("get-arma3-path", async () => {
    const a = Mt.get("arma3Path");
    return a || null;
  }), jt.handle("launch-game", async () => {
    const a = Mt.get("arma3Path");
    if (!a) return;
    const c = ee.join(a, "arma3battleye.exe"), u = ee.join(a, "arma3_x64.exe"), l = ee.join(Ta.homedir(), "Documents", "Arma 3", "arma3.cfg");
    if (!ie.existsSync(u)) {
      ce(e, "launch-game-error", void 0, "Impossible de trouver arma3_x64.exe");
      return;
    }
    if (!ie.existsSync(c)) {
      ce(e, "launch-game-error", void 0, "Impossible de trouver arma3battleye.exe");
      return;
    }
    const f = [
      "2",
      "1",
      "0",
      "-exe",
      u,
      "-malloc=jemalloc_bi_x64",
      "-enableHT",
      `-mod=${$e.mods.folderName}`,
      "-world=empty",
      "-nosplash",
      "-noPause",
      "-noPauseAudio",
      "-skipIntro",
      "-BEservice"
    ];
    ie.existsSync(l) && f.push(`-cfg=${l}`), console.log(`🎮 Lancement d'Arma 3 via BattlEye: ${c}`), console.log(`📦 Paramètres: ${f.join(" ")}`);
    try {
      bh(c, f, {
        cwd: a,
        detached: !0,
        stdio: "ignore",
        windowsHide: !0
      }).unref(), ce(e, "launch-game-success", "Jeu lancé avec succès"), setTimeout(() => {
        e.close();
      }, 2e3);
    } catch (h) {
      console.error("Erreur lancement Arma 3:", h), ce(e, "launch-game-error", void 0, h instanceof Error ? h.message : "Erreur de lancement");
    }
  }), jt.handle("connect-server", async () => {
    const a = Mt.get("arma3Path");
    if (!a) return;
    const c = ee.join(a, "arma3battleye.exe"), u = ee.join(a, "arma3_x64.exe"), l = ee.join(Ta.homedir(), "Documents", "Arma 3", "arma3.cfg");
    if (!ie.existsSync(u)) {
      ce(e, "launch-game-error", void 0, "Impossible de trouver arma3_x64.exe");
      return;
    }
    if (!ie.existsSync(c)) {
      ce(e, "launch-game-error", void 0, "Impossible de trouver arma3battleye.exe");
      return;
    }
    const f = [
      "2",
      "1",
      "0",
      "-exe",
      u,
      "-malloc=jemalloc_bi_x64",
      "-enableHT",
      `-mod=${$e.mods.folderName}`,
      "-world=empty",
      "-nosplash",
      "-noPause",
      "-noPauseAudio",
      "-skipIntro",
      `-connect=${$e.servers[0].ip}`,
      `-port=${$e.servers[0].port}`,
      `-password=${$e.servers[0].password}`,
      "-BEservice"
    ];
    ie.existsSync(l) && f.push(`-cfg=${l}`), console.log(`🎮 Connexion au serveur via BattlEye: ${c}`), console.log(`📦 Paramètres: ${f.join(" ")}`);
    try {
      bh(c, f, {
        cwd: a,
        detached: !0,
        stdio: "ignore",
        windowsHide: !0
      }).unref(), ce(e, "launch-game-success", "Jeu lancé — connexion au serveur en cours"), setTimeout(() => {
        e.close();
      }, 2e3);
    } catch (h) {
      console.error("Erreur connexion serveur:", h), ce(e, "launch-game-error", void 0, h instanceof Error ? h.message : "Erreur de connexion");
    }
  }), jt.handle("get-news", async () => {
    if (!fs) throw new Error("Service d'actualités non initialisé");
    try {
      return await fs.getNews();
    } catch (a) {
      throw console.error("Erreur récupération actualités:", a), a;
    }
  }), jt.handle("get-critical-news", async () => {
    if (!fs) return [];
    try {
      return await fs.getCriticalNews();
    } catch (a) {
      return console.error("Erreur récupération actualités critiques:", a), [];
    }
  }), jt.handle("get-server-info", async () => {
    if (ua)
      try {
        const a = await ua.getPublicServerInfo();
        return {
          playerCount: a.playerCount,
          maxPlayers: a.maxPlayers,
          serverName: a.serverName,
          map: a.map,
          gameMode: a.gameMode,
          ping: a.ping,
          isOnline: a.isOnline,
          fps: 0,
          // Pas disponible via Steam Query
          uptime: "0:00:00",
          // Pas disponible via Steam Query
          playerList: a.playerList
        };
      } catch (a) {
        console.error("Erreur Steam Query:", a);
      }
    return null;
  }), jt.handle("install-tfar", async () => {
    const a = Mt.get("arma3Path");
    if (!a)
      return ce(e, "tfar-install-error", void 0, "Chemin Arma 3 non trouvé"), { ok: !1 };
    try {
      ce(e, "tfar-install-start", "Installation du plugin TFAR...");
      const c = await k$($e.mods.urlRessources), u = [
        ee.join(a, $e.mods.folderName, "task_force_radio")
      ], l = [
        ee.join(a, $e.mods.folderName, "task_force_radio")
      ];
      for (const v of l)
        if (await ie.pathExists(v)) {
          const w = (await ie.readdir(v)).find((P) => P.toLowerCase().endsWith(".ts3_plugin") && c.some((C) => {
            var L;
            return ((L = C.name.split("/").pop()) == null ? void 0 : L.toLowerCase()) === P.toLowerCase();
          }));
          if (w) {
            const P = ee.join(v, w), C = c.find((W) => {
              var Y;
              return ((Y = W.name.split("/").pop()) == null ? void 0 : Y.toLowerCase()) === w.toLowerCase();
            });
            if ((await Ya(P)).toLowerCase() !== C.hash.toLowerCase())
              throw new Error("Le plugin TFAR local ne correspond pas à la version vérifiée du serveur");
            const L = await Eh.openPath(P);
            return L ? (ce(e, "tfar-install-error", void 0, L), { ok: !1 }) : (ce(e, "tfar-install-success", "TFAR installé via le paquet .ts3_plugin"), { ok: !0 });
          }
        }
      let f = null;
      for (const v of u)
        if (await ie.pathExists(v)) {
          f = v;
          break;
        }
      if (!f)
        return ce(e, "tfar-install-error", void 0, "Fichiers TFAR introuvables (teamspeak/plugins)"), { ok: !1 };
      const h = process.env.APPDATA || null;
      if (!h)
        return ce(e, "tfar-install-error", void 0, "Variable APPDATA introuvable"), { ok: !1 };
      const p = ee.join(h, "TS3Client", "plugins");
      await ie.ensureDir(p);
      const _ = (await ie.readdir(f)).filter((v) => /\.dll$/i.test(v));
      if (_.length === 0)
        return ce(e, "tfar-install-error", void 0, "Aucun fichier plugin .dll trouvé pour TFAR"), { ok: !1 };
      for (const v of _) {
        const m = c.find((w) => {
          var P;
          return ((P = w.name.split("/").pop()) == null ? void 0 : P.toLowerCase()) === v.toLowerCase();
        });
        if (!m || (await Ya(ee.join(f, v))).toLowerCase() !== m.hash.toLowerCase())
          throw new Error(`Plugin TFAR non vérifié : ${v}`);
        await ie.copy(ee.join(f, v), ee.join(p, v), { overwrite: !0 });
      }
      return ce(e, "tfar-install-success", "Plugin TFAR installé dans TeamSpeak"), { ok: !0 };
    } catch (c) {
      return console.error("Erreur installation TFAR:", c), ce(
        e,
        "tfar-install-error",
        void 0,
        c instanceof Error ? c.message : "Erreur inconnue"
      ), { ok: !1 };
    }
  }), jt.handle("open-url", async (a, c) => {
    Eh.openExternal(c);
  }), jt.on("close-app", () => {
    e.close();
  }), jt.on("minimize-app", () => {
    e.minimize();
  });
}
async function B9(e) {
  const t = Mt.get("arma3Path");
  if (!t)
    return ce(e, "mods-check-error", void 0, "Sélectionnez le dossier Arma 3 dans Config"), "error";
  const r = `${t}\\${$e.mods.folderName}`, n = `${r}\\addons`;
  try {
    await ie.ensureDir(n);
    const i = new F$($e.mods.manifestUrl, r), s = await i.calculateDelta(n);
    if (s.toDelete.length > 0) {
      console.log(`🗑️ Suppression de ${s.toDelete.length} fichier(s) orphelin(s)...`), ce(e, "cleanup-start", `Nettoyage de ${s.toDelete.length} fichier(s) obsolète(s)...`);
      let c = 0;
      for (const u of s.toDelete) {
        const l = ee.join(n, u);
        try {
          await ie.pathExists(l) && (await ie.remove(l), c++, console.log(`   ✅ Supprimé: ${u}`));
        } catch (f) {
          throw console.error(`   ❌ Erreur suppression ${u}:`, f), f;
        }
      }
      c > 0 && ce(e, "cleanup-complete", `${c} fichier(s) supprimé(s) avec succès`);
    }
    const o = s.serverManifest;
    if (o.files.length === 0 && s.toDownload.length === 0) {
      const c = ee.join(r, "manifest.json");
      return await ie.pathExists(c) && await ie.remove(c), ce(e, "mods-check-complete", "Aucun mod requis - synchronisé"), "synced";
    }
    if (s.toDownload.length === 0) {
      if (s.toDelete.length > 0)
        return await i.saveLocalManifest(o), ce(e, "mods-check-complete", "Mods à jour"), "synced";
      if (await i.quickIntegrityCheck(
        n,
        $e.performance.quickCheckSampleSize
      ))
        return ce(e, "mods-check-complete", "Mods à jour"), "synced";
      if (console.log("⚠️ Quick check failed, forcing re-sync - will re-download suspicious files"), !$e.maintenance)
        return ce(e, "updateMod-needed", "Vérification d'intégrité des mods requise"), "integrity";
    }
    if (!$e.maintenance) {
      if (s.toDownload.length > 0) {
        const c = (s.totalDownloadSize / 1024 / 1024 / 1024).toFixed(2);
        return ce(
          e,
          "updateMod-needed",
          `${s.toDownload.length} fichier(s) à synchroniser (${c} GB)`
        ), "outdated";
      }
    }
    return "error";
  } catch (i) {
    return console.error("Erreur lors de la vérification des mods:", i), ce(e, "mods-check-error", void 0, i instanceof Error ? i.message : "Erreur de vérification"), "error";
  }
}
async function V9(e) {
  console.log("Synchronisation des ressources serveur");
  const t = Mt.get("arma3Path");
  if (!t) return;
  console.log(t);
  const r = $e.mods.urlRessources;
  if (r.trim() !== "") {
    console.log(r);
    try {
      const n = await k$(r), i = ee.join(t, $e.mods.folderName), s = ee.join(i, "task_force_radio");
      await ie.ensureDir(i), await ie.ensureDir(s);
      for (const o of n) {
        const { name: a, hash: c } = o, u = a.toLowerCase(), l = a.split("/").pop(), f = b9(r, a);
        let h = null;
        if (u.endsWith(".dll"))
          h = ee.join(i, l);
        else if (u.endsWith(".ts3_plugin"))
          h = ee.join(s, l);
        else
          continue;
        await D$(f, h, void 0, c);
      }
      ce(e, "resources-sync-complete", "Ressources synchronisées");
    } catch (n) {
      console.error("Erreur synchronisation ressources:", n), ce(e, "resources-sync-error", void 0, n instanceof Error ? n.message : "Erreur de synchronisation des ressources");
    }
  }
}
const L$ = ee.dirname(Vw(import.meta.url));
process.env.APP_ROOT = ee.join(L$, "..");
const Eu = process.env.VITE_DEV_SERVER_URL, wB = ee.join(process.env.APP_ROOT, "dist-electron"), M$ = ee.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = Eu ? ee.join(process.env.APP_ROOT, "public") : M$;
let xe;
rr.autoUpdater.autoDownload = !0;
rr.autoUpdater.autoInstallOnAppQuit = !0;
rr.autoUpdater.on("update-available", () => {
  xe && xe.webContents.send("update-available");
});
rr.autoUpdater.on("update-downloaded", () => {
  xe && (xe.webContents.send("update-ready"), setTimeout(() => {
    rr.autoUpdater.quitAndInstall(!1, !0);
  }, 5e3));
});
rr.autoUpdater.on("error", (e) => {
  xe && xe.webContents.send("update-error", e.message);
});
rr.autoUpdater.on("checking-for-update", () => {
  xe && xe.webContents.send("checking-update");
});
rr.autoUpdater.on("update-not-available", () => {
  xe && xe.webContents.send("update-not-available");
});
rr.autoUpdater.on("download-progress", (e) => {
  xe && xe.webContents.send("update-progress", {
    percent: e.percent,
    transferred: e.transferred,
    total: e.total,
    bytesPerSecond: e.bytesPerSecond
  });
});
const H9 = Cn.requestSingleInstanceLock();
if (!H9)
  Cn.quit();
else {
  let e = function() {
    xe = new Sh({
      icon: ee.join(process.env.VITE_PUBLIC, "electron-vite.svg"),
      autoHideMenuBar: !0,
      height: 550,
      width: 900,
      frame: !1,
      maximizable: !1,
      minimizable: !1,
      resizable: !1,
      center: !0,
      webPreferences: {
        preload: ee.join(L$, "preload.mjs")
      }
    }), q9(xe), rr.autoUpdater.checkForUpdates().catch(console.error), Eu ? (xe.loadURL(Eu), xe.webContents.openDevTools({
      mode: "detach"
    })) : xe.loadFile(ee.join(M$, "index.html"));
  };
  Cn.on("second-instance", () => {
    xe && (xe.isMinimized() && xe.restore(), xe.focus());
  }), Cn.on("window-all-closed", () => {
    process.platform !== "darwin" && (Cn.quit(), xe = null);
  }), Cn.on("activate", () => {
    Sh.getAllWindows().length === 0 && e();
  }), Cn.whenReady().then(() => {
    e();
  });
}
export {
  wB as MAIN_DIST,
  M$ as RENDERER_DIST,
  Eu as VITE_DEV_SERVER_URL
};
