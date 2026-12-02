scene 960x540 fps 30 duration 72
background #060912
view x -2.6..2.6 y -2..2

script {
    return (function (hs0) {
      var DEBUG = false;   /* true draws a red canvas-edge box */

      /* scale shim: layout is authored at 960x540; falls back to 1 if width is unavailable */
      var S0 = (hs0.width && hs0.width > 0) ? hs0.width / 960 : 1;
      var hs = {
        t: hs0.t,
        rect:   function (x, y, w, h, o) { return hs0.rect(x * S0, y * S0, w * S0, h * S0, o); },
        circle: function (x, y, r, o)    { return hs0.circle(x * S0, y * S0, r * S0, o); },
        line:   function (a, b, c, d, o) { return hs0.line(a * S0, b * S0, c * S0, d * S0, { stroke: o.stroke, width: Math.max(1, o.width * S0) }); },
        text:   function (s, x, y, o)    { return hs0.text(s, x * S0, y * S0, { fill: o.fill, size: Math.max(6, o.size * S0) }); }
      };

      var C = function (h) { return String.fromCharCode(35) + h; };
      var BLUE = C("7ad7ff"), GREEN = C("72ffa8"), PINK = C("ff9ec4"), GOLD = C("ffd479"), RED = C("ff7272");
      var DIM = C("2a3350"), GREY = C("6b7390"), WH = C("ffffff"), TXT = C("cfd8f0"), FR = C("3a4a70");
      var EDGE = C("0a1626"), GRID = C("0d2a40");
      var CB = { f: C("3b8fc0"), t: C("8fe0ff"), r: C("2a6a90") };       /* cube: blue */
      var CG = { f: C("ffd479"), t: C("ffeebb"), r: C("c9a14c") };       /* rod: gold */
      var CE = { f: C("48d98c"), t: C("b5ffd6"), r: C("2f9a64") };       /* brick: green */
      var CK = { f: C("ff9ec4"), t: C("ffd6e6"), r: C("c06f90") };       /* slab: pink */
      var out = [];
      var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
      var estW = function (s, sz) { return String(s).length * sz * 0.64; };
      var sqTab = function (p) { var s = {}, x; for (x = 1; x < p; x++) { s[(x * x) % p] = true; } return s; };

      /* ---- panel: bounding rect with clipped, local-coordinate drawing ---- */
      var panel = function (x, y, w, h, pad) {
        var P = { x: x, y: y, w: w, h: h };
        var L = x + pad, T = y + pad, iw = w - 2 * pad, ih = h - 2 * pad;
        P.iw = iw; P.ih = ih;
        var clip = function (x1, y1, x2, y2) {
          var t0 = 0, t1 = 1, dx = x2 - x1, dy = y2 - y1;
          var p = [-dx, dx, -dy, dy], q = [x1 - L, L + iw - x1, y1 - T, T + ih - y1];
          for (var i = 0; i < 4; i++) {
            if (p[i] === 0) { if (q[i] < 0) { return null; } }
            else {
              var r = q[i] / p[i];
              if (p[i] < 0) { if (r > t1) { return null; } if (r > t0) { t0 = r; } }
              else { if (r < t0) { return null; } if (r < t1) { t1 = r; } }
            }
          }
          return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
        };
        P.seg = function (x1, y1, x2, y2, c, wd) {
          var s = clip(L + x1, T + y1, L + x2, T + y2);
          if (s) { out.push(hs.line(s[0], s[1], s[2], s[3], { stroke: c, width: wd })); }
        };
        P.box = function (bx0, by0, bw, bh, c) {
          var x0 = Math.max(bx0, 0), y0 = Math.max(by0, 0), x1 = Math.min(bx0 + bw, iw), y1 = Math.min(by0 + bh, ih);
          if (x1 > x0 && y1 > y0) { out.push(hs.rect(L + x0, T + y0, x1 - x0, y1 - y0, { fill: c })); }
        };
        P.rect = function (rx, ry, rw, rh, c, wd) {
          P.seg(rx, ry, rx + rw, ry, c, wd); P.seg(rx + rw, ry, rx + rw, ry + rh, c, wd);
          P.seg(rx + rw, ry + rh, rx, ry + rh, c, wd); P.seg(rx, ry + rh, rx, ry, c, wd);
        };
        P.txt = function (s, tx, ty, c, sz, center) {
          s = String(s); sz = sz || 12;
          var maxW = center ? 2 * Math.min(tx, iw - tx) : iw - tx;
          if (maxW <= 0 || ty < sz * 0.8 || ty > ih) { return; }
          while (estW(s, sz) > maxW && sz > 8) { sz -= 1; }
          if (estW(s, sz) > maxW) { s = s.substring(0, Math.max(1, Math.floor(maxW / (sz * 0.64)) - 1)) + "~"; }
          var ox = center ? tx - estW(s, sz) / 2 : tx;
          out.push(hs.text(s, L + ox, T + ty, { fill: c || TXT, size: sz }));
        };
        return P;
      };

      /* ---- cabinet projection: front face is a true rectangle, depth runs up and to the right ---- */
      var KX = 0.45, KY = 0.30;
      var drawBox = function (P, g, bx, by, bz, w, d, h, col, o) {
        o = o || {};
        if (w <= 0 || d <= 0 || h <= 0) { return; }
        var dx = o.dx || 0, u = g.u;
        var X = function (x, y) { return g.ox + dx + (x + y * KX) * u; };
        var Y = function (z, y) { return g.oy - (z + y * KY) * u; };
        var dR = o.dRight === undefined ? d : Math.min(d, o.dRight);
        var n, i, t, sw, sh, top = bz + h;
        n = Math.max(2, Math.ceil(dR * KX * u / 1.2)); sw = dR * KX * u / n;
        for (i = 0; i < n; i++) { t = (i + 0.5) * dR / n; P.box(X(bx + w, by + t) - sw / 2 - 0.3, Y(top, by + t), sw + 0.7, h * u, col.r); }
        n = Math.max(2, Math.ceil(d * KY * u / 1.2)); sh = d * KY * u / n;
        for (i = 0; i < n; i++) { t = (i + 0.5) * d / n; P.box(X(bx, by + t), Y(top, by + t) - sh / 2 - 0.3, w * u, sh + 0.7, col.t); }
        P.box(X(bx, by), Y(top, by), w * u, h * u, col.f);
        if (o.grid) {
          for (i = 1; i < w; i++) { P.seg(X(bx + i, by), Y(top, by), X(bx + i, by), Y(bz, by), GRID, 1); P.seg(X(bx + i, by), Y(top, by), X(bx + i, by + d), Y(top, by + d), GRID, 1); }
          for (i = 1; i < h; i++) { P.seg(X(bx, by), Y(bz + i, by), X(bx + w, by), Y(bz + i, by), GRID, 1); P.seg(X(bx + w, by), Y(bz + i, by), X(bx + w, by + dR), Y(bz + i, by + dR), GRID, 1); }
          for (i = 1; i < d; i++) { P.seg(X(bx, by + i), Y(top, by + i), X(bx + w, by + i), Y(top, by + i), GRID, 1); }
          for (i = 1; i < dR; i++) { P.seg(X(bx + w, by + i), Y(top, by + i), X(bx + w, by + i), Y(bz, by + i), GRID, 1); }
        }
        /* edges */
        P.seg(X(bx, by), Y(top, by), X(bx + w, by), Y(top, by), EDGE, 1.2);
        P.seg(X(bx, by), Y(bz, by), X(bx + w, by), Y(bz, by), EDGE, 1.2);
        P.seg(X(bx, by), Y(top, by), X(bx, by), Y(bz, by), EDGE, 1.2);
        P.seg(X(bx + w, by), Y(top, by), X(bx + w, by), Y(bz, by), EDGE, 1.2);
        P.seg(X(bx, by), Y(top, by), X(bx, by + d), Y(top, by + d), EDGE, 1.2);
        P.seg(X(bx, by + d), Y(top, by + d), X(bx + w, by + d), Y(top, by + d), EDGE, 1.2);
        P.seg(X(bx + w, by), Y(top, by), X(bx + w, by + d), Y(top, by + d), EDGE, 1.2);
        P.seg(X(bx + w, by), Y(bz, by), X(bx + w, by + dR), Y(bz, by + dR), EDGE, 1.2);
        P.seg(X(bx + w, by + dR), Y(top, by + dR), X(bx + w, by + dR), Y(bz, by + dR), EDGE, 1.2);
      };
      /* the cube with its element (a 1x1xx rod on the front-right edge) cut out; the rod is drawn pulled out by pullDx pixels */
      var cutCube = function (P, g, xv, pullDx, grid, noRod) {
        if (xv < 1) { return; }
        drawBox(P, g, 0, 0, 0, xv - 1, xv, xv, CB, { dRight: 1, grid: grid });          /* body */
        drawBox(P, g, xv - 1, 1, 0, 1, xv - 1, xv, CB, { grid: grid });                 /* back strip */
        if (!noRod) { drawBox(P, g, xv - 1, 0, 0, 1, 1, xv, CG, { dx: pullDx, grid: grid }); }   /* the element */
      };

      /* ---- STATIC BORDERS (literal numbers) ---- */
      var bx = function (x, y, w, h, c, wd) {
        out.push(hs.line(x, y, x + w, y, { stroke: c, width: wd }));
        out.push(hs.line(x + w, y, x + w, y + h, { stroke: c, width: wd }));
        out.push(hs.line(x + w, y + h, x, y + h, { stroke: c, width: wd }));
        out.push(hs.line(x, y + h, x, y, { stroke: c, width: wd }));
      };
      if (DEBUG) { bx(2, 2, 956, 536, RED, 4); }
      bx(8, 58, 944, 466, FR, 3);

      /* ---- timeline ---- */
      var T_INTRO = 6, T_P1 = 6, P1N = 5, P1S = 4, T_P2 = T_P1 + P1N * P1S, PS = 20, PSW = 15;
      var P2 = [31, 29], T_OUT = T_P2 + P2.length * PS;
      var t = hs.t;
      var mode = t < T_INTRO ? "intro" : (t < T_P2 ? "int" : (t < T_OUT ? "mod" : "outro"));
      out.push(hs.text("A cube minus an element is a square:   y\u00b2 = x\u00b3 - x", 24, 28, { fill: TXT, size: 18 }));
      out.push(hs.rect(20, 530, 920, 4, { fill: DIM }));
      out.push(hs.rect(20, 530, 920 * clamp(t / 72, 0, 1), 4, { fill: GREEN }));

      /* ---------------------------------------------------------------- INTRO */
      if (mode === "intro") {
        var IP = panel(20, 70, 920, 450, 10);
        bx(IP.x, IP.y, IP.w, IP.h, FR, 2);
        out.push(hs.text("the equation as a picture: volumes of voxels", 30, 48, { fill: GREY, size: 12 }));
        var L1 = ["a cube of side x has x\u00b3 unit voxels", "the element x is a rod of x voxels (1 x 1 x x)",
                  "cut the rod out of the cube: x\u00b3 - x voxels remain", "square test: can they form a y x y slab, 1 voxel thick ?",
                  "that is exactly  y\u00b2 = x\u00b3 - x", "over integers, then folded mod p"];
        var nl = Math.min(L1.length, Math.floor(t / 0.9) + 1);
        for (var li = 0; li < nl; li++) { IP.txt(L1[li], 8, 50 + li * 44, li === 4 ? GOLD : TXT, 15); }
        var xi = 4, ui = 30, gi = { ox: 470, oy: 300, u: ui };
        cutCube(IP, gi, xi, clamp((t - 2) / 1.5, 0, 1) * (70 + ui), true, false);
        IP.txt("x = 4:   64 - 4 = 60 voxels left", 470, 345, WH, 13);
      }

      /* ---------------------------------------------------------------- INTEGERS */
      if (mode === "int") {
        var l1 = t - T_P1, k1 = Math.min(P1N - 1, Math.floor(l1 / P1S)), lt = l1 - k1 * P1S, xv = 2 + k1;
        var LP = panel(20, 70, 540, 450, 8), RP = panel(572, 70, 368, 450, 8);
        bx(LP.x, LP.y, LP.w, LP.h, FR, 2); bx(RP.x, RP.y, RP.w, RP.h, FR, 2);
        out.push(hs.text("integers: cube - element, re-cut into a brick, tested against a square slab", 30, 48, { fill: GREY, size: 12 }));
        var u = 112 / xv, V = xv * xv * xv - xv, m = Math.floor(Math.sqrt(V)), rr = V - m * m;
        var g1 = { ox: 12, oy: 235, u: u };
        var pull = clamp((lt - 1) / 0.9, 0, 1) * (66 + u);
        cutCube(LP, g1, xv, pull, true, false);
        LP.txt("cube minus the element", 12, 262, GREY, 11);
        if (lt >= 2) {
          var hf = clamp((lt - 2) / 0.8, 0.02, 1);
          drawBox(LP, { ox: 300, oy: 235, u: u }, 0, 0, 0, xv - 1, xv, (xv + 1) * hf, CE, { grid: hf >= 1 });
          LP.txt("re-cut: (x-1) x (x+1)", 300, 262, GREY, 11);
        }
        if (lt >= 3) {
          var g4 = { ox: 12, oy: 380, u: u };
          drawBox(LP, g4, 0, 0, 0, m, m, 1, CK, { grid: true });
          drawBox(LP, g4, 0, -1, 0, rr, 1, 1, CG, { grid: true });
          LP.txt(m + " x " + m + " slab  +  " + rr + " left over in front", 12, 426, GREY, 11);
        }
        RP.txt("x = " + xv, 0, 22, WH, 18);
        RP.txt("cube:  x\u00b3 = " + (xv * xv * xv) + " voxels", 0, 52, TXT, 13);
        if (lt >= 1) { RP.txt("element:  x = " + xv + " voxels (the gold rod)", 0, 78, GOLD, 13); }
        if (lt >= 2) {
          RP.txt("left: x\u00b3 - x = " + V, 0, 112, GREEN, 14);
          RP.txt((xv - 1) + "\u00b7" + xv + "\u00b7" + (xv + 1) + " = " + V + "   (same voxels, re-cut)", 0, 134, GREEN, 12);
        }
        if (lt >= 3) {
          RP.txt("sqrt(" + V + ") = " + Math.sqrt(V).toFixed(3), 0, 172, TXT, 13);
          RP.txt(m + "\u00b2 = " + (m * m) + ",   remainder r = " + rr, 0, 194, PINK, 13);
          RP.txt(rr === 0 ? "a perfect square!" : "r > 0: NOT a square slab", 0, 218, rr === 0 ? GREEN : PINK, 15);
        }
        RP.txt("integers only:", 0, 290, GREY, 11);
        RP.txt("(x-1)\u00b7x\u00b7(x+1) is never a perfect square for x >= 2", 0, 308, GREY, 11);
        RP.txt("(Erdos-Selfridge: no product of consecutive", 0, 326, GREY, 11);
        RP.txt("integers is a perfect power; cited, not proved here)", 0, 342, GREY, 11);
        RP.txt("so square points need the clock: fold mod p", 0, 394, GOLD, 12);
      }

      /* ---------------------------------------------------------------- MOD p */
      if (mode === "mod") {
        var si = Math.min(P2.length - 1, Math.floor((t - T_P2) / PS)), lm = t - T_P2 - si * PS, p = P2[si];
        var xc = lm < PSW ? clamp(Math.floor(lm / (PSW / p)), 0, p - 1) : p - 1;
        var sq = sqTab(p);
        var LM = panel(20, 70, 540, 450, 8), RM = panel(572, 70, 368, 450, 8);
        bx(LM.x, LM.y, LM.w, LM.h, FR, 2); bx(RM.x, RM.y, RM.w, RM.h, FR, 2);
        out.push(hs.text("mod p = " + p + ":  the leftover voxels, folded into rows of p, must match a square slab's leftover", 30, 48, { fill: GREY, size: 12 }));
        var Vx = xc * xc * xc - xc, q = Math.floor(Vx / p), r = Vx % p, isSq = r !== 0 && sq[r], isZero = r === 0;
        var y = 0, yy;
        if (isSq) { for (yy = 1; yy <= (p - 1) / 2; yy++) { if ((yy * yy) % p === r) { y = yy; break; } } }
        var Y2 = y * y, qm = Math.floor(Y2 / p);
        var tL = 0, tU = 0, tZ = 0, xx;
        for (xx = 0; xx <= xc; xx++) { var vv = (xx * xx * xx - xx) % p; if (vv === 0) { tZ++; } else if (sq[vv]) { tL++; } else { tU++; } }
        /* left: the solids */
        var um = 112 / Math.max(xc, 1), gm = { ox: 12, oy: 235, u: um };
        if (xc >= 1) { cutCube(LM, gm, xc, 66 + um, xc <= 10, false); }
        LM.txt("x = " + xc + ":  cube " + (xc * xc * xc) + " - element " + xc + " = " + Vx + " voxels", 12, 262, TXT, 12);
        if (isSq) {
          var us = Math.min(um, 200 / (1.45 * y)), g5 = { ox: 12, oy: 405, u: us };
          drawBox(LM, g5, 0, 0, 0, y, y, 1, CK, { grid: y <= 12 && us > 6 });
          LM.txt("a " + y + " x " + y + " slab has " + Y2 + " voxels", 12, 430, PINK, 12);
        } else if (isZero) {
          LM.txt("remainder 0: f(x) = 0, one point", 12, 360, GOLD, 13);
        } else {
          LM.txt("no slab: no y has y\u00b2 with this remainder", 12, 360, PINK, 13);
        }
        /* right: fold into rows of p */
        var cw = RM.iw / p, kk;
        RM.txt("fold into rows of p = " + p, 0, 16, WH, 13);
        RM.txt("V = " + Vx + " = " + q + "\u00b7" + p + " + " + r, 0, 44, BLUE, 12);
        for (kk = 0; kk < p; kk++) { RM.box(kk * cw + 0.5, 52, cw - 1, 16, kk < r ? BLUE : DIM); }
        RM.txt("remainder r = " + r + " of " + p + " cells", 0, 84, GREY, 11);
        if (isSq) {
          RM.txt("y = " + y + ":  y\u00b2 = " + Y2 + " = " + qm + "\u00b7" + p + " + " + (Y2 % p), 0, 112, PINK, 12);
          for (kk = 0; kk < p; kk++) { RM.box(kk * cw + 0.5, 120, cw - 1, 16, kk < (Y2 % p) ? PINK : DIM); }
          RM.txt("same remainder  =>  V is a square mod " + p, 0, 152, GREEN, 12);
        } else if (isZero) {
          RM.txt("V is a multiple of p: zero", 0, 112, GOLD, 12);
        } else {
          RM.txt("no square slab leaves r = " + r, 0, 112, PINK, 12);
          RM.txt("V is a non-square mod " + p, 0, 152, PINK, 12);
        }
        /* tally */
        RM.txt("tally so far:   square " + tL + "    non-square " + tU + "    zero " + tZ, 0, 206, TXT, 12);
        var sc = (RM.iw - 130) / p;
        RM.txt("square", 0, 232, GREEN, 11); RM.box(70, 220, tL * sc, 14, GREEN);
        RM.txt("non-square", 0, 256, PINK, 11); RM.box(70, 244, tU * sc, 14, PINK);
        for (kk = 0; kk < p; kk++) {
          var vq = (kk * kk * kk - kk) % p, dn = kk <= xc;
          RM.box(kk * cw + 0.5, 280, cw - 1, 14, dn ? (vq === 0 ? GOLD : (sq[vq] ? GREEN : PINK)) : DIM);
        }
        RM.rect(xc * cw, 278, cw, 18, WH, 1.4);
        RM.txt("f(x) = x\u00b3 - x for x = 0.." + (p - 1) + ":  green square, pink not", 0, 314, GREY, 11);
        if (lm >= PSW) {
          var bal = tL === tU;
          RM.txt(bal ? "L = U = " + tL + ":  BALANCED" : "L - U = " + (tL - tU) + ":  UNBALANCED", 0, 350, bal ? GREEN : PINK, 15);
          RM.txt(bal ? "#E = p + 1  =>  supersingular" : "ordinary,  |a_p| = " + Math.abs(tL - tU), 0, 376, bal ? GREEN : PINK, 14);
          RM.txt("p mod 4 = " + (p % 4) + ":  -1 is a " + (p % 4 === 3 ? "non-square" : "square"), 0, 410, GOLD, 12);
        }
      }

      /* ---------------------------------------------------------------- OUTRO */
      if (mode === "outro") {
        var UP = panel(20, 70, 920, 450, 10);
        bx(UP.x, UP.y, UP.w, UP.h, FR, 2);
        var lu = t - T_OUT, Lc = {}, ci;
        for (ci = 0; ci < P2.length; ci++) {
          var pp = P2[ci], sqq = sqTab(pp), a = 0, b = 0, z;
          for (z = 0; z < pp; z++) { var w2 = (z * z * z - z) % pp; if (w2 !== 0) { if (sqq[w2]) { a++; } else { b++; } } }
          Lc[pp] = [a, b];
        }
        out.push(hs.text("what the voxels say", 30, 48, { fill: GREY, size: 12 }));
        var L2 = [["y\u00b2 = x\u00b3 - x :  a cube minus an element should be a square slab", GOLD],
                  ["integers: (x-1)\u00b7x\u00b7(x+1) is never a perfect square for x >= 2  (cited)", TXT],
                  ["mod p: fold the voxels into rows of p; only the remainder matters", TXT],
                  ["p = 31:  square " + Lc[31][0] + ", non-square " + Lc[31][1] + "   balanced, supersingular", GREEN],
                  ["p = 29:  square " + Lc[29][0] + ", non-square " + Lc[29][1] + "   unbalanced, ordinary", PINK],
                  ["twin: y\u00b2 = x\u00b3 + 1 is a cube PLUS one voxel (j = 0)", GREY]];
        var nl2 = Math.min(L2.length, Math.floor(lu / 0.8) + 1);
        for (var oi = 0; oi < nl2; oi++) { UP.txt(L2[oi][0], 8, 60 + oi * 50, L2[oi][1], 16); }
      }

      return out;
    })(hs);
}
