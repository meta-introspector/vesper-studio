scene 960x540 fps 30 duration 126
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
      var BLUE = C("7ad7ff"), GREEN = C("72ffa8"), PINK = C("ff9ec4"), LIME = C("d4ff72");
      var GOLD = C("ffd479"), RED = C("ff7272"), PUR = C("c58cff");
      var DIM = C("2a3350"), GREY = C("6b7390"), WH = C("ffffff"), TXT = C("cfd8f0"), FR = C("3a4a70"), BLUE2 = C("4aa8d0");
      var ROWC = [BLUE, GREEN, PINK, LIME];
      var out = [];
      var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
      var estW = function (s, sz) { return String(s).length * sz * 0.64; };

      /* ---- the mathematics ---- */
      var PR = [29, 31, 37, 41, 43];
      var NAMES = ["-1", "2", "3", "-3"];
      var info = function (p) {
        var tab = {}, rows = [], x, r, i;
        for (x = 1; x <= (p - 1) / 2; x++) { r = (x * x) % p; if (tab[r] === undefined) { tab[r] = x; } }
        var As = [p - 1, 2, 3, p - 3];
        var rules = [p % 4 === 1, (p % 8 === 1 || p % 8 === 7), (p % 12 === 1 || p % 12 === 11), p % 3 === 1];
        var rtxt = ["p mod 4 = " + (p % 4) + "   square iff 1", "p mod 8 = " + (p % 8) + "   square iff 1 or 7",
                    "p mod 12 = " + (p % 12) + "   square iff 1 or 11", "p mod 3 = " + (p % 3) + "   square iff 1"];
        for (i = 0; i < 4; i++) {
          rows.push({ a: As[i], name: NAMES[i], w: tab[As[i]] === undefined ? null : tab[As[i]], rule: rules[i], rtxt: rtxt[i], col: ROWC[i] });
        }
        return rows;
      };
      var wtxt = function (row, p) {
        if (row.w === null) { return "no x: x\u00b2 never lands on " + row.a; }
        var sq = row.w * row.w, q = Math.floor(sq / p);
        return row.w + "\u00b2 = " + sq + (q ? " = " + q + "\u00b7" + p + " + " + row.a : "") + "   (x = " + row.w + " or " + (p - row.w) + ")";
      };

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
        P.dot = function (cx, cy, r, c) {
          if (cx - r < 0 || cx + r > iw || cy - r < 0 || cy + r > ih) { return; }
          out.push(hs.circle(L + cx, T + cy, r, { fill: c }));
        };
        P.ring = function (cx, cy, r, c, wd, n) {
          n = n || 12;
          for (var s = 0; s < n; s++) {
            var a1 = s * 2 * Math.PI / n, a2 = (s + 1) * 2 * Math.PI / n;
            P.seg(cx + r * Math.cos(a1), cy + r * Math.sin(a1), cx + r * Math.cos(a2), cy + r * Math.sin(a2), c, wd);
          }
        };
        /* arc from angle a0 to a1 (screen angles, y down), centre (cx,cy), radius r */
        P.arc = function (cx, cy, r, a0, a1, c, wd) {
          var n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 0.1));
          var px = cx + r * Math.cos(a0), py = cy + r * Math.sin(a0);
          for (var s = 1; s <= n; s++) {
            var a = a0 + (a1 - a0) * s / n, qx = cx + r * Math.cos(a), qy = cy + r * Math.sin(a);
            P.seg(px, py, qx, qy, c, wd); px = qx; py = qy;
          }
        };
        P.tick = function (cx, cy, r, c, wd) { P.seg(cx - r, cy, cx - r / 3, cy + r * 0.7, c, wd); P.seg(cx - r / 3, cy + r * 0.7, cx + r, cy - r * 0.7, c, wd); };
        P.cross = function (cx, cy, r, c, wd) { P.seg(cx - r, cy - r, cx + r, cy + r, c, wd); P.seg(cx - r, cy + r, cx + r, cy - r, c, wd); };
        P.rect = function (rx, ry, rw, rh, c, wd) {
          P.seg(rx, ry, rx + rw, ry, c, wd); P.seg(rx + rw, ry, rx + rw, ry + rh, c, wd);
          P.seg(rx + rw, ry + rh, rx, ry + rh, c, wd); P.seg(rx, ry + rh, rx, ry, c, wd);
        };
        /* text: shrinks (min 8px), then truncates, so it never leaves the panel; center=true centres on tx */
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
      var T_INTRO = 6, TP = 22, TA = 10, TROW = 2.5;
      var T_END_P = T_INTRO + PR.length * TP;
      var t = hs.t;
      var mode = t < T_INTRO ? "intro" : (t < T_END_P ? "prime" : "outro");
      var pi = mode === "prime" ? Math.min(PR.length - 1, Math.floor((t - T_INTRO) / TP)) : -1;
      var lt = mode === "prime" ? t - T_INTRO - pi * TP : 0;
      var p = pi >= 0 ? PR[pi] : 0;

      /* ---- header, prime chips, progress ---- */
      out.push(hs.text("Squares mod p, by ruler and compass" + (p ? ":  p = " + p : ""), 24, 28, { fill: TXT, size: 18 }));
      for (var ci = 0; ci < PR.length; ci++) {
        var chipCol = (mode === "prime" && ci === pi) ? WH : ((mode === "outro" || (mode === "prime" && ci < pi)) ? GREEN : GREY);
        out.push(hs.text(String(PR[ci]), 680 + ci * 54, 28, { fill: chipCol, size: 15 }));
      }
      for (var pg = 0; pg < PR.length; pg++) {
        var frac = clamp((t - T_INTRO - pg * TP) / TP, 0, 1);
        out.push(hs.rect(20 + pg * 184, 530, 176, 4, { fill: DIM }));
        if (frac > 0) { out.push(hs.rect(20 + pg * 184, 530, 176 * frac, 4, { fill: GREEN })); }
      }

      /* ---- clock: outer ring = x (the ruler wrapped), inner ring = x^2 mod p ---- */
      var drawClock = function (P, cx, cy, RO, RI, p, xcur, marks, big) {
        var half = (p - 1) / 2, tw = 2 * Math.PI / p;
        var outer = function (k, R) { var a = tw * k, rr = R === undefined ? RO : R; return [cx + rr * Math.sin(a), cy - rr * Math.cos(a)]; };
        var inner = function (k) { var a = tw * k; return [cx + RI * Math.sin(a), cy - RI * Math.cos(a)]; };
        var hit = {}, cnt = 0, x, r, A, B, k;
        for (x = 1; x <= xcur; x++) { r = (x * x) % p; if (hit[r] === undefined) { hit[r] = x; cnt++; } }
        P.ring(cx, cy, RO, DIM, 1, 60); P.ring(cx, cy, RI, DIM, 1, 48);
        for (x = 1; x < xcur; x++) { A = outer(x); B = inner((x * x) % p); P.seg(A[0], A[1], B[0], B[1], FR, 1); }
        for (k = 0; k < p; k++) {
          A = outer(k); B = inner(k);
          var vis = k >= 1 && k <= xcur, lit = hit[k] !== undefined;
          P.dot(A[0], A[1], vis ? 3.2 : 2, vis ? (k <= half ? BLUE : PUR) : GREY);
          P.dot(B[0], B[1], lit ? 3.6 : 2, lit ? GREEN : DIM);
          if (k % 5 === 0) { var Lb = outer(k, RO + 12); P.txt(k, Lb[0], Lb[1] + 3, GREY, 9, true); }
        }
        var mi, m, T2;
        for (mi = 0; mi < marks.length; mi++) {
          m = marks[mi]; T2 = inner(m.a);
          var aa = tw * m.a, lx = cx + (RI - 17) * Math.sin(aa), ly = cy - (RI - 17) * Math.cos(aa);
          if (m.active && m.ok) {
            A = outer(m.w); B = outer(p - m.w);
            P.seg(A[0], A[1], T2[0], T2[1], m.col, 2.4); P.seg(B[0], B[1], T2[0], T2[1], m.col, 2.4);
            P.ring(A[0], A[1], 7, m.col, 2); P.ring(B[0], B[1], 7, m.col, 2);
          }
          P.ring(T2[0], T2[1], m.active ? 10 : 7, m.ok ? m.col : PINK, m.active ? 2.6 : 1.6);
          if (!m.ok) { P.cross(T2[0], T2[1], m.active ? 6 : 4, PINK, 2); }
          P.txt(m.name, lx, ly + 3, m.col, 10, true);
        }
        if (xcur >= 1 && marks.length === 0) {
          r = (xcur * xcur) % p; A = outer(xcur); B = inner(r);
          var A2 = outer(p - xcur), O = outer(0);
          var d = Math.sqrt((A[0] - O[0]) * (A[0] - O[0]) + (A[1] - O[1]) * (A[1] - O[1]));
          var a0 = Math.atan2(A[1] - O[1], A[0] - O[0]), a1 = Math.atan2(A2[1] - O[1], A2[0] - O[0]);
          P.seg(A[0], A[1], A2[0], A2[1], PINK, 1.4);                 /* straightedge: the mirror chord */
          P.seg(O[0], O[1], A[0], A[1], GREY, 1);                      /* compass legs */
          P.seg(O[0], O[1], A2[0], A2[1], GREY, 1);
          P.arc(O[0], O[1], d, Math.min(a0, a1), Math.max(a0, a1), PINK, 1.6);   /* compass arc about 0 */
          P.seg(A[0], A[1], B[0], B[1], GOLD, 2.2);
          P.seg(A2[0], A2[1], B[0], B[1], PINK, 1.4);
          P.ring(A[0], A[1], 7, WH, 2); P.ring(A2[0], A2[1], 7, PINK, 2); P.ring(B[0], B[1], 9, GOLD, 2.4);
        }
        P.txt("lit " + cnt + " / " + half, cx, cy + 4, WH, big ? 20 : 14, true);
        P.txt("x\u00b2 mod p", cx, cy + (big ? 24 : 20), GREY, 10, true);
        return { cnt: cnt, hit: hit };
      };

      /* ---------------------------------------------------------------- INTRO */
      if (mode === "intro") {
        var IP = panel(20, 70, 920, 450, 10);
        bx(IP.x, IP.y, IP.w, IP.h, FR, 2);
        out.push(hs.text("a square mod p is a number a with some x where x\u00b2 = a (mod p)", 30, 48, { fill: GREY, size: 12 }));
        var L1 = ["square mod p:  some x gives x\u00b2 = a  (mod p)", "wrap the ruler 0..p into a clock (outer ring)",
                  "x\u00b2 mod p lands on the inner ring", "compass at 0, opening |0x|, also reaches p-x",
                  "so x and p-x share one square:", "exactly (p-1)/2 non-zero squares",
                  "then: which of i, \u221a2, \u221a3, \u221a-3 exist mod p?", "primes:  29   31   37   41   43"];
        var nl = Math.min(L1.length, Math.floor(t / 0.7) + 1);
        for (var li = 0; li < nl; li++) { IP.txt(L1[li], 8, 44 + li * 36, li === L1.length - 1 ? GOLD : (li === 5 ? GREEN : TXT), 14); }
        drawClock(IP, 690, 215, 150, 95, 29, clamp(1 + Math.floor(t / 6 * 27), 1, 28), [], true);
      }

      /* ---------------------------------------------------------------- PRIME */
      if (mode === "prime") {
        var half = (p - 1) / 2, rows = info(p);
        var CL = panel(20, 70, 430, 312, 8), CC = panel(20, 388, 430, 132, 8);
        var RT = panel(462, 70, 478, 232, 8), RB = panel(462, 312, 478, 208, 8);
        bx(CL.x, CL.y, CL.w, CL.h, FR, 2); bx(CC.x, CC.y, CC.w, CC.h, FR, 2);
        bx(RT.x, RT.y, RT.w, RT.h, FR, 2); bx(RB.x, RB.y, RB.w, RB.h, FR, 2);

        var inA = lt < TA;
        var xcur = inA ? clamp(1 + Math.floor(lt / (9.2 / (p - 1))), 1, p - 1) : p - 1;
        var act = (!inA && lt < TA + 4 * TROW) ? Math.floor((lt - TA) / TROW) : -1;
        var revealed = function (i) { return !inA && lt >= TA + i * TROW; };
        out.push(hs.text(inA ? "x \u2192 x\u00b2 mod p : x and p-x always land on the same square, so (p-1)/2 squares" : "four numbers a compass can build: does \u221aa exist mod p ?  p mod 24 = " + (p % 24), 30, 48, { fill: GREY, size: 12 }));

        /* marks for the clock and strip */
        var marks = [];
        for (var mi2 = 0; mi2 < 4; mi2++) {
          if (revealed(mi2)) { marks.push({ a: rows[mi2].a, ok: rows[mi2].w !== null, w: rows[mi2].w, col: rows[mi2].col, active: mi2 === act, name: rows[mi2].name }); }
        }

        /* clock panel */
        CL.txt("outer: x (ruler wrapped)    inner: x\u00b2 mod p", 0, 14, GREY, 11);
        var ck = drawClock(CL, CL.iw / 2, 150, 108, 68, p, xcur, marks, false);
        if (inA) {
          CL.txt("x=" + xcur + "  p-x=" + (p - xcur) + "  compass opening 2sin(\u03c0x/p) = " + (2 * Math.sin(Math.PI * xcur / p)).toFixed(3), 0, CL.ih - 6, TXT, 11);
        } else {
          CL.txt("lit inner points = squares: " + ck.cnt + " of " + (p - 1) + " non-zero residues", 0, CL.ih - 6, TXT, 11);
        }

        /* construction panel: the four compass constructions */
        var UC = 32, cwid = CC.iw / 4, ci2, c0x, col2, rev2, ok2, a2;
        var CAP = ["i = \u221a-1 (quarter turn)", "\u221a2 (diagonal)", "\u221a3 (altitude)", "\u221a-3 (hexagon)"];
        for (ci2 = 0; ci2 < 4; ci2++) {
          c0x = ci2 * cwid; col2 = ROWC[ci2]; rev2 = revealed(ci2); ok2 = rows[ci2].w !== null; a2 = ci2 === act;
          CC.rect(c0x + 2, 2, cwid - 4, CC.ih - 4, a2 ? WH : (rev2 ? (ok2 ? GREEN : PINK) : FR), a2 ? 2 : 1);
          if (ci2 === 0) {
            var o0 = c0x + 24;
            CC.seg(o0 - 6, 76, o0 + 66, 76, FR, 1); CC.seg(o0, 82, o0, 14, FR, 1);
            CC.arc(o0, 76, UC, -Math.PI / 2, 0, col2, 2);
            CC.dot(o0 + UC, 76, 3, GOLD); CC.dot(o0, 76 - UC, 3, GOLD);
            CC.txt("1", o0 + UC - 2, 88, GREY, 9); CC.txt("i", o0 - 10, 76 - UC + 4, GREY, 9);
          } else if (ci2 === 1) {
            var o1 = c0x + 16, dg = UC * Math.SQRT2;
            CC.seg(o1, 76, o1 + UC, 76, GREY, 1.2); CC.seg(o1 + UC, 76, o1 + UC, 76 - UC, GREY, 1.2);
            CC.seg(o1 + UC, 76 - UC, o1, 76 - UC, GREY, 1.2); CC.seg(o1, 76 - UC, o1, 76, GREY, 1.2);
            CC.seg(o1, 76, o1 + UC, 76 - UC, GOLD, 2);
            CC.arc(o1, 76, dg, -Math.PI / 4, 0, col2, 2);
            CC.dot(o1 + dg, 76, 3, GOLD);
          } else if (ci2 === 2) {
            var ax = c0x + 14, bxx = ax + 2 * UC, cxx = ax + UC, cyy = 76 - Math.sqrt(3) * UC;
            CC.seg(ax, 76, bxx, 76, GREY, 1.2); CC.seg(ax, 76, cxx, cyy, GREY, 1.2); CC.seg(bxx, 76, cxx, cyy, GREY, 1.2);
            CC.arc(ax, 76, 2 * UC, -Math.PI / 3, 0, col2, 1.6);
            CC.arc(bxx, 76, 2 * UC, Math.PI, 4 * Math.PI / 3, col2, 1.6);
            CC.seg(cxx, cyy, cxx, 76, GOLD, 2); CC.dot(cxx, cyy, 3, GOLD); CC.dot(cxx, 76, 3, GOLD);
          } else {
            var hx = c0x + cwid / 2, hy = 50, k2, v0, v1;
            CC.ring(hx, hy, UC, FR, 1, 24);
            for (k2 = 0; k2 < 6; k2++) {
              v0 = -Math.PI / 2 + k2 * Math.PI / 3; v1 = -Math.PI / 2 + (k2 + 1) * Math.PI / 3;
              CC.seg(hx + UC * Math.cos(v0), hy + UC * Math.sin(v0), hx + UC * Math.cos(v1), hy + UC * Math.sin(v1), GREY, 1);
            }
            for (k2 = 0; k2 < 3; k2++) {
              v0 = -Math.PI / 2 + k2 * 2 * Math.PI / 3; v1 = -Math.PI / 2 + (k2 + 1) * 2 * Math.PI / 3;
              CC.seg(hx + UC * Math.cos(v0), hy + UC * Math.sin(v0), hx + UC * Math.cos(v1), hy + UC * Math.sin(v1), col2, 2);
              CC.dot(hx + UC * Math.cos(v0), hy + UC * Math.sin(v0), 3, GOLD);
            }
          }
          CC.txt(CAP[ci2], c0x + 6, 99, col2, 9);
          CC.txt(rev2 ? (ok2 ? "yes: x = " + rows[ci2].w : "no root in F_p") : "?", c0x + 6, 111, rev2 ? (ok2 ? GREEN : PINK) : GREY, 10);
        }

        /* strip + stack panel */
        var cw = RT.iw / p, hitR = {}, cntR = 0, xx, rr2, kk;
        for (xx = 1; xx <= xcur; xx++) { rr2 = (xx * xx) % p; if (hitR[rr2] === undefined) { hitR[rr2] = xx; cntR++; } }
        RT.txt("x\u00b2 = q\u00b7p + r :  x\u00b2 cells wrapped in rows of p", 0, 14, WH, 12);
        for (kk = 0; kk < p; kk++) {
          RT.box(kk * cw + 0.5, 24, cw - 1, 14, hitR[kk] !== undefined ? GREEN : (kk === 0 ? GREY : DIM));
          if (kk % 5 === 0) { RT.txt(kk, kk * cw + cw / 2, 50, GREY, 8, true); }
        }
        for (var mk = 0; mk < marks.length; mk++) {
          RT.box(marks[mk].a * cw + 0.5, 40, cw - 1, 4, marks[mk].ok ? marks[mk].col : PINK);
          RT.txt(marks[mk].name, marks[mk].a * cw + cw / 2, 62, marks[mk].ok ? marks[mk].col : PINK, 9, true);
        }
        var xs = null, line2 = "", line2c = TXT;
        if (inA) {
          xs = xcur; rr2 = (xs * xs) % p;
          if (hitR[rr2] === xs) { line2 = "new square " + rr2 + "   (" + cntR + " of " + half + ")"; line2c = GREEN; }
          else { line2 = "r = " + rr2 + " already hit by x = " + hitR[rr2] + " = p - x   (mirror)"; line2c = PINK; }
        } else if (act >= 0 || lt >= TA + 4 * TROW) {
          var ra = rows[act >= 0 ? act : 3];
          xs = ra.w;
          if (xs !== null) { line2 = "a = " + ra.name + " is the square r = " + ra.a + " (found at x = " + xs + ")"; line2c = ra.col; }
          else { line2 = "no x gives r = " + ra.a + ":  \u221a(" + ra.name + ") needs F_p\u00b2"; line2c = PINK; }
        }
        if (xs !== null) {
          var sq = xs * xs, qq = Math.floor(sq / p), rem = sq % p;
          RT.txt(xs + "\u00b2 = " + sq + " = " + qq + "\u00b7" + p + " + " + rem, 0, 80, WH, 12);
          RT.txt(line2, 0, 96, line2c, 11);
          var base = 208, RS = 100 / p;
          for (var ri = 0; ri < qq; ri++) { RT.box(0, base - (ri + 1) * RS, RT.iw, RS - 0.8, ri % 2 ? BLUE : BLUE2); }
          if (rem > 0) { RT.box(0, base - (qq + 1) * RS, rem * cw, RS - 0.8, GOLD); }
        } else if (line2) {
          RT.txt(line2, 0, 96, line2c, 11);
          RT.txt("no square stack: nothing to lay out", RT.iw / 2, 150, PINK, 13, true);
        }

        /* property rows */
        RB.txt("which small numbers are squares mod " + p + " ?", 0, 14, WH, 12);
        for (var ri2 = 0; ri2 < 4; ri2++) {
          var y0 = 40 + ri2 * 38, rw = rows[ri2];
          RB.txt("a = " + rw.name, 0, y0, rw.col, 15);
          RB.txt("r = " + rw.a, 0, y0 + 14, GREY, 10);
          if (revealed(ri2)) {
            if (rw.w !== null) { RB.tick(74, y0 - 5, 8, GREEN, 2.4); } else { RB.cross(74, y0 - 5, 7, PINK, 2.4); }
            RB.txt(wtxt(rw, p), 96, y0 - 2, rw.w !== null ? TXT : PINK, 12);
            RB.txt(rw.rtxt, 96, y0 + 14, GREY, 10);
          } else {
            RB.txt("?", 70, y0, GREY, 15);
          }
        }
        if (lt >= TA + 4 * TROW) {
          RB.txt("p = " + p + ":  " + half + " non-zero squares = (p-1)/2,  " + half + " non-squares", 0, RB.ih - 4, WH, 11);
        }
      }

      /* ---------------------------------------------------------------- OUTRO */
      if (mode === "outro") {
        var OP = panel(20, 70, 920, 450, 10);
        bx(OP.x, OP.y, OP.w, OP.h, FR, 2);
        var lo = t - T_END_P;
        out.push(hs.text("the compass numbers i, \u221a2, \u221a3, \u221a-3 exist mod p exactly when p lies in the right class", 30, 48, { fill: GREY, size: 12 }));
        var CX = [0, 70, 150, 290, 360, 430, 500, 620, 760];
        var HD = ["p", "p mod 24", "squares", "a = -1", "a = 2", "a = 3", "a = -3", "j=1728 SS", "j=0 SS"];
        for (var hi = 0; hi < HD.length; hi++) { OP.txt(HD[hi], CX[hi], 26, TXT, 12); }
        var nrows = Math.min(PR.length, Math.floor(lo / 0.8) + 1), allok = true;
        for (var oi = 0; oi < nrows; oi++) {
          var pp = PR[oi], rws = info(pp), yy = 70 + oi * 44;
          OP.txt(pp, CX[0], yy, WH, 17);
          OP.txt(pp % 24, CX[1] + 6, yy, TXT, 15);
          OP.txt(((pp - 1) / 2) + " / " + (pp - 1), CX[2], yy, TXT, 14);
          for (var cj = 0; cj < 4; cj++) {
            var okk = rws[cj].w !== null;
            if (okk !== rws[cj].rule) { allok = false; }
            if (okk) { OP.tick(CX[3 + cj] + 16, yy - 5, 9, GREEN, 2.6); } else { OP.cross(CX[3 + cj] + 16, yy - 5, 8, PINK, 2.6); }
          }
          if (rws[0].w === null) { OP.tick(CX[7] + 20, yy - 5, 9, GOLD, 2.6); } else { OP.cross(CX[7] + 20, yy - 5, 8, GREY, 2); }
          if (rws[3].w === null) { OP.tick(CX[8] + 20, yy - 5, 9, GOLD, 2.6); } else { OP.cross(CX[8] + 20, yy - 5, 8, GREY, 2); }
        }
        if (lo >= 4.4) {
          var RU = ["", "", "p is in:", "1 mod 4", "+-1 mod 8", "+-1 mod 12", "1 mod 3", "3 mod 4", "2 mod 3"];
          for (var ru = 2; ru < RU.length; ru++) { OP.txt(RU[ru], CX[ru], 70 + 5 * 44 - 8, GREY, 10); }
        }
        if (lo >= 5.2) {
          OP.txt("a = -1 is a non-square  <=>  j = 1728 is supersingular  (y\u00b2 = x\u00b3 - x)", 0, 344, GOLD, 14);
          OP.txt("a = -3 is a non-square  <=>  j = 0 is supersingular  (y\u00b2 = x\u00b3 + 1)", 0, 368, GOLD, 14);
        }
        if (lo >= 6.4) {
          OP.txt("every prime above has exactly (p-1)/2 non-zero squares: the clock pairs x with p-x", 0, 400, GREEN, 14);
          if (!allok) { OP.txt("warning: a witness disagrees with the rule", 0, 424, RED, 12); }
        }
      }

      return out;
    })(hs);
}
