scene 960x540 fps 30 duration 96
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
      var DIM = C("2a3350"), GREY = C("6b7390"), WH = C("ffffff"), TXT = C("cfd8f0"), FR = C("3a4a70"), INK = C("06120a");
      var SQG = C("2f8f5f"), SQP = C("a05577"), OLDG = C("1c5a3c"), OLDP = C("6a3050"), OLDY = C("7a6a30");
      var out = [];
      var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
      var estW = function (s, sz) { return String(s).length * sz * 0.64; };

      /* ---- the mathematics: quadratic character and point counts ---- */
      var sqTab = function (p) { var s = {}, x; for (x = 1; x < p; x++) { s[(x * x) % p] = true; } return s; };
      var chi = function (v, p, sq) { v = ((v % p) + p) % p; return v === 0 ? 0 : (sq[v] ? 1 : -1); };
      var curveF = function (p, a, b) {
        var f = [], x;
        for (x = 0; x < p; x++) { f.push(((((x * x) % p) * x) + a * x + b) % p); }
        return f;
      };
      var sgn = function (v) { return v > 0 ? "+1" : (v < 0 ? "-1" : "0"); };
      /* class-number-one CM discriminants: [D, coef, base, label]  with j = coef * base^3 */
      var CM = [[-3, 0, 1, "j=0"], [-4, 1, 12, "j=12\u00b3"], [-7, -1, 15, "j=-15\u00b3"], [-8, 1, 20, "j=20\u00b3"],
                [-11, -1, 32, "j=-32\u00b3"], [-12, 2, 30, "j=2\u00b730\u00b3"], [-16, 1, 66, "j=66\u00b3"], [-19, -1, 96, "j=-96\u00b3"],
                [-27, -3, 160, "j=-3\u00b7160\u00b3"], [-28, 1, 255, "j=255\u00b3"], [-43, -1, 960, "j=-960\u00b3"],
                [-67, -1, 5280, "j=-5280\u00b3"], [-163, -1, 640320, "j=-640320\u00b3"]];
      var TP = [13, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71];
      var jmod = function (p, row) {
        var c = ((row[1] % p) + p) % p, b = row[2] % p, b3 = ((b * b) % p) * b % p;
        return (c * b3) % p;
      };
      /* trace-sum  sum chi(f(x))  of a curve with the given j over F_p (p >= 5); 0 means supersingular */
      var chiSum = function (p, jm, sq) {
        var a, b, d, f, s = 0, x, j1728 = 1728 % p;
        if (jm === 0) { a = 0; b = 1; }
        else if (jm === j1728) { a = p - 1; b = 0; }
        else { d = ((j1728 - jm) % p + p) % p; a = ((3 * jm) % p) * d % p; b = ((2 * jm) % p) * ((d * d) % p) % p; }
        f = curveF(p, a, b);
        for (x = 0; x < p; x++) { s += chi(f[x], p, sq); }
        return s;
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
        P.arc = function (cx, cy, r, a0, a1, c, wd) {
          var n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 0.1));
          var px = cx + r * Math.cos(a0), py = cy + r * Math.sin(a0);
          for (var s = 1; s <= n; s++) {
            var a = a0 + (a1 - a0) * s / n, qx = cx + r * Math.cos(a), qy = cy + r * Math.sin(a);
            P.seg(px, py, qx, qy, c, wd); px = qx; py = qy;
          }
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
      var T_INTRO = 6, TS = 14, TSW = 9, T_TAB = 26;
      var SEC = [{ c: "A", p: 31 }, { c: "A", p: 29 }, { c: "B", p: 29 }, { c: "B", p: 31 }];
      var T_S0 = T_INTRO, T_TAB0 = T_INTRO + SEC.length * TS, T_OUT0 = T_TAB0 + T_TAB;
      var t = hs.t;
      var mode = t < T_INTRO ? "intro" : (t < T_TAB0 ? "curve" : (t < T_OUT0 ? "table" : "outro"));
      out.push(hs.text("Supersingular = a balanced clock", 24, 28, { fill: TXT, size: 18 }));
      out.push(hs.rect(20, 530, 920, 4, { fill: DIM }));
      out.push(hs.rect(20, 530, 920 * clamp(t / 96, 0, 1), 4, { fill: GREEN }));

      /* ---- clock for a curve: outer ring = x, inner ring = position g(x); colour = chi ---- */
      var drawCurveClock = function (P, cx, cy, RO, RI, p, pos, chv, innerChi, cnt, mirror, big) {
        var sq = sqTab(p), tw = 2 * Math.PI / p, nL = 0, nU = 0, nZ = 0, x, k, A, B;
        var outer = function (kk, R) { var a = tw * kk, rr = R === undefined ? RO : R; return [cx + rr * Math.sin(a), cy - rr * Math.cos(a)]; };
        var inner = function (kk) { var a = tw * kk; return [cx + RI * Math.sin(a), cy - RI * Math.cos(a)]; };
        P.ring(cx, cy, RO, DIM, 1, 60); P.ring(cx, cy, RI, DIM, 1, 48);
        for (x = 0; x < cnt; x++) {
          if (chv[x] === 1) { nL++; } else if (chv[x] === -1) { nU++; } else { nZ++; }
          if (x < cnt - 1) { A = outer(x); B = inner(pos[x]); P.seg(A[0], A[1], B[0], B[1], chv[x] === 1 ? OLDG : (chv[x] === -1 ? OLDP : OLDY), 1); }
        }
        for (k = 0; k < p; k++) {
          A = outer(k); B = inner(k);
          var done = k < cnt, ic = innerChi(k);
          P.dot(A[0], A[1], done ? 3.2 : 2, done ? (chv[k] === 1 ? GREEN : (chv[k] === -1 ? PINK : GOLD)) : GREY);
          P.dot(B[0], B[1], 2.8, ic === 1 ? SQG : (ic === -1 ? SQP : GREY));
          if (k % 5 === 0) { var Lb = outer(k, RO + 12); P.txt(k, Lb[0], Lb[1] + 3, GREY, 9, true); }
        }
        if (cnt >= 1) {
          x = cnt - 1; A = outer(x); B = inner(pos[x]);
          var cc = chv[x] === 1 ? GREEN : (chv[x] === -1 ? PINK : GOLD);
          if (mirror && x > 0) {
            var A2 = outer(p - x), O = outer(0);
            var d = Math.sqrt((A[0] - O[0]) * (A[0] - O[0]) + (A[1] - O[1]) * (A[1] - O[1]));
            var a0 = Math.atan2(A[1] - O[1], A[0] - O[0]), a1 = Math.atan2(A2[1] - O[1], A2[0] - O[0]);
            P.seg(A[0], A[1], A2[0], A2[1], WH, 1.2);
            P.arc(O[0], O[1], d, Math.min(a0, a1), Math.max(a0, a1), GREY, 1.2);
            P.ring(A2[0], A2[1], 7, WH, 1.6);
          }
          P.seg(A[0], A[1], B[0], B[1], cc, 2.4);
          P.ring(A[0], A[1], 7, cc, 2); P.ring(B[0], B[1], 9, cc, 2.4);
        }
        P.txt("lit " + nL + "   unlit " + nU, cx, cy + 2, WH, big ? 18 : 13, true);
        P.txt(nZ + " zero", cx, cy + (big ? 22 : 18), GREY, 10, true);
        return { L: nL, U: nU, Z: nZ };
      };

      /* data for one curve section */
      var build = function (c, p) {
        var sq = sqTab(p), pos = [], chv = [], x, f, u;
        if (c === "A") {
          f = curveF(p, p - 1, 0);
          for (x = 0; x < p; x++) { pos.push(f[x]); chv.push(chi(f[x], p, sq)); }
          return { pos: pos, chv: chv, innerChi: function (k) { return chi(k, p, sq); }, sq: sq };
        }
        for (x = 0; x < p; x++) { u = (((x * x) % p) * x) % p; pos.push(u); chv.push(chi(u + 1, p, sq)); }
        return { pos: pos, chv: chv, innerChi: function (k) { return chi(k + 1, p, sq); }, sq: sq };
      };

      /* ---------------------------------------------------------------- INTRO */
      if (mode === "intro") {
        var IP = panel(20, 70, 920, 450, 10);
        bx(IP.x, IP.y, IP.w, IP.h, FR, 2);
        out.push(hs.text("count the points of y\u00b2 = f(x) over F_p with the squares clock", 30, 48, { fill: GREY, size: 12 }));
        var L1 = ["each x gives 1 + chi(f(x)) points:", "square: 2 points    non-square: 0    zero: 1",
                  "#E = p + 1 + (L - U)    L = lit, U = unlit", "supersingular (p>=5)  <=>  #E = p + 1  <=>  L = U",
                  "test 1:  y\u00b2 = x\u00b3 - x      (j = 1728)", "test 2:  y\u00b2 = x\u00b3 + 1      (j = 0)",
                  "then: 13 CM curves at 12 primes, from the definition"];
        var nl = Math.min(L1.length, Math.floor(t / 0.75) + 1);
        for (var li = 0; li < nl; li++) { IP.txt(L1[li], 8, 44 + li * 38, li === 3 ? GOLD : TXT, 14); }
        var bi = build("A", 31);
        drawCurveClock(IP, 690, 215, 150, 95, 31, bi.pos, bi.chv, bi.innerChi, clamp(1 + Math.floor(t / 6 * 30), 1, 31), true, true);
      }

      /* ---------------------------------------------------------------- CURVE */
      if (mode === "curve") {
        var si = Math.min(SEC.length - 1, Math.floor((t - T_S0) / TS)), lt = t - T_S0 - si * TS;
        var cv = SEC[si].c, p = SEC[si].p;
        var CL = panel(20, 70, 430, 312, 8), CC = panel(20, 388, 430, 132, 8);
        var RT = panel(462, 70, 478, 232, 8), RB = panel(462, 312, 478, 208, 8);
        bx(CL.x, CL.y, CL.w, CL.h, FR, 2); bx(CC.x, CC.y, CC.w, CC.h, FR, 2);
        bx(RT.x, RT.y, RT.w, RT.h, FR, 2); bx(RB.x, RB.y, RB.w, RB.h, FR, 2);
        out.push(hs.text(cv === "A" ? "y\u00b2 = x\u00b3 - x   (j = 1728)   over F_" + p + "     p mod 4 = " + (p % 4)
                                    : "y\u00b2 = x\u00b3 + 1   (j = 0)   over F_" + p + "     p mod 3 = " + (p % 3), 30, 48, { fill: GREY, size: 12 }));
        var dat = build(cv, p);
        var cnt = lt < TSW ? clamp(Math.floor(lt / (TSW / p)) + 1, 1, p) : p;

        CL.txt(cv === "A" ? "outer: x    inner: f(x) mod p   (dot colour: square or not)" : "outer: x    inner: u = x\u00b3 mod p   (dot colour: is u+1 a square)", 0, 14, GREY, 11);
        var tl = drawCurveClock(CL, CL.iw / 2, 150, 108, 68, p, dat.pos, dat.chv, dat.innerChi, cnt, cv === "A", false);
        var sum = tl.L - tl.U, pts = 1 + 2 * tl.L + tl.Z;
        var seen = {}, dist = 0, xq;
        for (xq = 0; xq < p; xq++) { var uu = (((xq * xq) % p) * xq) % p; if (!seen[uu]) { seen[uu] = true; dist++; } }
        var x0 = cnt - 1;
        if (cv === "A") { CL.txt("x = " + x0 + "   mirror p-x = " + (x0 > 0 ? p - x0 : "-") + "   (compass about 0, chord = straightedge)", 0, CL.ih - 6, TXT, 11); }
        else { CL.txt("x = " + x0 + "   x\u00b3 mod p = " + dat.pos[x0] + "   spokes into each inner point: see the count", 0, CL.ih - 6, TXT, 11); }

        /* strip */
        var cw = CC.iw / p, kk;
        CC.txt("chi(f(x)) for x = 0.." + (p - 1) + ":  green square, pink non-square, gold zero", 0, 14, WH, 11);
        for (kk = 0; kk < p; kk++) {
          var dn = kk < cnt;
          CC.box(kk * cw + 0.5, 24, cw - 1, 26, dn ? (dat.chv[kk] === 1 ? GREEN : (dat.chv[kk] === -1 ? PINK : GOLD)) : DIM);
          if (kk % 5 === 0) { CC.txt(kk, kk * cw + cw / 2, 62, GREY, 8, true); }
        }
        CC.rect(x0 * cw, 22, cw, 30, WH, 1.6);
        if (cv === "A" && x0 > 0) {
          var xm = p - x0, c1 = dat.chv[x0], c2 = dat.chv[xm];
          CC.rect(xm * cw, 22, cw, 30, PINK, 1.6);
          var ya = 74, xa = x0 * cw + cw / 2, xb = xm * cw + cw / 2;
          CC.seg(xa, ya, xb, ya, WH, 1.2); CC.seg(xa, ya - 5, xa, ya + 1, WH, 1.2); CC.seg(xb, ya - 5, xb, ya + 1, WH, 1.2);
          CC.txt("x = " + x0 + ": chi = " + sgn(c1) + "        p - x = " + xm + ": chi = " + sgn(c2), 0, 96, TXT, 11);
          CC.txt(c1 + c2 === 0 ? "opposite: this pair cancels" : "same: this pair adds up", 0, 112, c1 + c2 === 0 ? GREEN : PINK, 11);
        } else if (cv === "B") {
          CC.txt("x\u00b3 mod p over all x: " + dist + " distinct values out of " + p, 0, 96, TXT, 11);
          CC.txt(p % 3 === 2 ? "cubing is a bijection: every inner point is hit once" : "cubing hits only " + dist + " points, 3 spokes each", 0, 112, p % 3 === 2 ? GREEN : PINK, 11);
        }

        /* tally */
        var bw = RT.iw - 190, scale = bw / p;
        RT.txt("point count:  #E = 1 (infinity) + sum over x", 0, 14, WH, 12);
        RT.txt("square    (2 points)", 0, 40, GREEN, 11); RT.box(150, 28, tl.L * scale, 14, GREEN); RT.txt("L = " + tl.L, 150 + tl.L * scale + 6, 40, GREEN, 11);
        RT.txt("non-square (0 points)", 0, 66, PINK, 11); RT.box(150, 54, tl.U * scale, 14, PINK); RT.txt("U = " + tl.U, 150 + tl.U * scale + 6, 66, PINK, 11);
        RT.txt("f(x) = 0   (1 point)", 0, 92, GOLD, 11); RT.box(150, 80, tl.Z * scale, 14, GOLD); RT.txt("Z = " + tl.Z, 150 + tl.Z * scale + 6, 92, GOLD, 11);
        RT.txt("points so far = 1 + 2L + Z = " + pts, 0, 126, TXT, 12);
        RT.txt("target  p + 1 = " + (p + 1), 0, 146, TXT, 12);
        RT.txt("L - U = " + sum, 0, 170, sum === 0 ? GREEN : PINK, 15);
        if (lt >= TSW) {
          RT.txt(sum === 0 ? "BALANCED  =>  #E = p + 1  =>  SUPERSINGULAR" : "UNBALANCED  =>  ordinary,   |a_p| = " + Math.abs(sum), 0, 198, sum === 0 ? GREEN : PINK, 14);
        }

        /* proof lines */
        var PL = [];
        if (cv === "A") {
          PL.push(["f(x) = x\u00b3 - x   so   f(-x) = -f(x)   (odd function)", TXT]);
          PL.push([p % 4 === 3 ? "p mod 4 = 3: -1 is a non-square, so chi(f(-x)) = -chi(f(x))" : "p mod 4 = 1: -1 is a square, so chi(f(-x)) = +chi(f(x))", p % 4 === 3 ? GREEN : PINK]);
          PL.push([p % 4 === 3 ? "each mirror pair {x, p-x} cancels  ->  L = U" : "each mirror pair agrees  ->  no cancellation", p % 4 === 3 ? GREEN : PINK]);
        } else {
          PL.push(["f(x) = x\u00b3 + 1:  put u = x\u00b3, then f = u + 1", TXT]);
          PL.push([p % 3 === 2 ? "p mod 3 = 2: x -> x\u00b3 is a bijection of F_p (" + dist + " of " + p + " values)" : "p mod 3 = 1: x -> x\u00b3 reaches only " + dist + " of " + p + " values", p % 3 === 2 ? GREEN : PINK]);
          PL.push([p % 3 === 2 ? "sum chi(x\u00b3+1) = sum chi(u+1) over all u = 0  ->  L = U" : "the cubes cluster: nothing forces a cancellation", p % 3 === 2 ? GREEN : PINK]);
        }
        PL.push([sum === 0 ? "#E = p + 1 = " + (p + 1) + "   supersingular" : "#E = " + (p + 1 + sum) + "  vs  p + 1 = " + (p + 1) + ":   ordinary", sum === 0 ? GREEN : PINK]);
        var RTm = [0.4, 3.0, 6.0, TSW + 0.3];
        RB.txt("why " + (cv === "A" ? "j = 1728" : "j = 0") + " is supersingular at p = " + p + " ?", 0, 14, WH, 12);
        for (var pl = 0; pl < PL.length; pl++) {
          if (lt >= RTm[pl]) { RB.txt(PL[pl][0], 0, 44 + pl * 34, PL[pl][1], pl === 3 ? 14 : 12); }
        }
        if (lt >= TSW + 1.5) {
          RB.txt(cv === "A" ? "same as: j = 1728 supersingular  <=>  -1 non-square mod p" : "same as: j = 0 supersingular  <=>  -3 non-square mod p  <=>  p mod 3 = 2", 0, 190, GOLD, 11);
        }
      }

      /* ---------------------------------------------------------------- TABLE */
      if (mode === "table") {
        var OP = panel(20, 70, 920, 450, 10);
        bx(OP.x, OP.y, OP.w, OP.h, FR, 2);
        var lo = t - T_TAB0;
        var nc = clamp(Math.floor(lo / 1.6) + 1, 1, TP.length);
        out.push(hs.text("13 class-number-one CM curves j(D), 12 primes: supersingular by point count vs the rule  D is a non-square mod p", 30, 48, { fill: GREY, size: 12 }));
        var X0 = 196, CWT = 56, agree = 0, total = 0, ci, ri;
        OP.txt("D   and   j(D)", 0, 22, TXT, 11);
        for (ci = 0; ci < TP.length; ci++) { OP.txt(TP[ci], X0 + ci * CWT + 18, 22, ci < nc ? WH : GREY, 12); }
        for (ri = 0; ri < CM.length; ri++) {
          var top = 36 + ri * 28;
          OP.txt("D=" + CM[ri][0] + "  " + CM[ri][3], 0, top + 16, TXT, 10);
          for (ci = 0; ci < nc; ci++) {
            var pp = TP[ci], sqp = sqTab(pp), jm = jmod(pp, CM[ri]), dm = ((CM[ri][0] % pp) + pp) % pp;
            var sumc = chiSum(pp, jm, sqp), isSS = sumc === 0;
            var ram = dm === 0, pred = ram || chi(dm, pp, sqp) === -1;
            total++; if (pred === isSS) { agree++; }
            var fillc = !isSS ? DIM : (ram ? GOLD : GREEN);
            OP.box(X0 + ci * CWT, top, CWT - 6, 23, fillc);
            OP.txt(Math.abs(sumc), X0 + ci * CWT + (CWT - 6) / 2, top + 16, isSS ? INK : TXT, 11, true);
            if (pred !== isSS) { OP.rect(X0 + ci * CWT, top, CWT - 6, 23, RED, 2); }
          }
        }
        OP.txt("agree: " + agree + " / " + total + "   (cell = |a_p| computed by counting points;  0 = supersingular)", 0, 412, agree === total ? GREEN : RED, 12);
        OP.txt("green: supersingular    grey: ordinary    gold: p divides D (ramified, also supersingular)", 0, 428, GREY, 11);
      }

      /* ---------------------------------------------------------------- OUTRO */
      if (mode === "outro") {
        var UP = panel(20, 70, 920, 450, 10);
        bx(UP.x, UP.y, UP.w, UP.h, FR, 2);
        var lu = t - T_OUT0;
        out.push(hs.text("what the clock proved, and what is cited", 30, 48, { fill: GREY, size: 12 }));
        var L2 = [["supersingular  <=>  #E = p + 1  <=>  the clock tally is balanced (L = U)", GOLD],
                  ["j = 1728:  the mirror x <-> p - x pairs opposite colours when -1 is a non-square", GREEN],
                  ["j = 0:  cubing permutes the clock when p mod 3 = 2, so the tally sums over every u", GREEN],
                  ["CM curve of discriminant D is supersingular  <=>  p does not split: D non-square or p | D", GREEN],
                  ["checked from the point-count definition: 156 of 156 table cells agree", TXT],
                  ["cited, not proved here: the general CM statement (Deuring) and the mass formula (p-1)/24", GREY],
                  ["next: weights 2, 4, 6 and the isogeny graph on these vertices", GREY]];
        var nl2 = Math.min(L2.length, Math.floor(lu / 0.9) + 1);
        for (var oi = 0; oi < nl2; oi++) { UP.txt(L2[oi][0], 8, 50 + oi * 44, L2[oi][1], 15); }
      }

      return out;
    })(hs);
}
