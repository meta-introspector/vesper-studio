scene 960x540 fps 30 duration 40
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
      var BLUE = C("7ad7ff"), GREEN = C("72ffa8"), PINK = C("ff9ec4"), GOLD = C("ffd479"), RED = C("ff7272"), PUR = C("c58cff"), LIME = C("d4ff72");
      var DIM = C("2a3350"), GREY = C("6b7390"), WH = C("ffffff"), TXT = C("cfd8f0"), FR = C("3a4a70"), INK = C("06120a"), CUR = C("8a97c0"), FILL = C("152a45");
      var out = [];
      var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
      var estW = function (s, sz) { return String(s).length * sz * 0.64; };
      var sm = function (a) { a = clamp(a, 0, 1); return a * a * (3 - 2 * a); };
      var frac = function (x) { return x - Math.floor(x); };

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
          var n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 0.08));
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
      var bx = function (x, y, w, h, c, wd) {
        out.push(hs.line(x, y, x + w, y, { stroke: c, width: wd }));
        out.push(hs.line(x + w, y, x + w, y + h, { stroke: c, width: wd }));
        out.push(hs.line(x + w, y + h, x, y + h, { stroke: c, width: wd }));
        out.push(hs.line(x, y + h, x, y, { stroke: c, width: wd }));
      };
      if (DEBUG) { bx(2, 2, 956, 536, RED, 4); }
      bx(8, 58, 944, 466, FR, 3);

      /* ---- complex numbers as [re, im], and the j-invariant j(tau) = E4^3 / Delta ---- */
      var cm = function (a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; };
      var cdv = function (a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
      var jfun = function (tau) {
        var mg = Math.exp(-2 * Math.PI * tau[1]), ag = 2 * Math.PI * tau[0], q = [mg * Math.cos(ag), mg * Math.sin(ag)];
        var E4 = [1, 0], qn = [1, 0], n, d, s3, f, f2, f4, f8, f16, f24;
        for (n = 1; n <= 40; n++) {
          qn = cm(qn, q); s3 = 0;
          for (d = 1; d <= n; d++) { if (n % d === 0) { s3 += d * d * d; } }
          E4 = [E4[0] + 240 * s3 * qn[0], E4[1] + 240 * s3 * qn[1]];
        }
        var qk = [1, 0], prod = [1, 0];
        for (n = 1; n <= 40; n++) {
          qk = cm(qk, q); f = [1 - qk[0], -qk[1]];
          f2 = cm(f, f); f4 = cm(f2, f2); f8 = cm(f4, f4); f16 = cm(f8, f8); f24 = cm(f16, f8);
          prod = cm(prod, f24);
        }
        var Delta = cm(q, prod);
        return cdv(cm(cm(E4, E4), E4), Delta);
      };
      var nfmt = function (v) {
        var a = Math.abs(v);
        if (a < 1e-9) { return "0"; }
        if (a >= 1e6 || a < 1e-3) { return v.toExponential(3); }
        return v.toFixed(a >= 100 ? 1 : 3);
      };
      var cfmt = function (z) { return nfmt(z[0]) + (z[1] < 0 ? " - " : " + ") + nfmt(Math.abs(z[1])) + "i"; };

      var t = hs.t;
      out.push(hs.text("3. Symmetry -> weights -> 12n + 6a + 4b = p - 1", 24, 28, { fill: TXT, size: 18 }));
      out.push(hs.rect(20, 530, 920, 4, { fill: DIM }));
      out.push(hs.rect(20, 530, 920 * clamp(t / 40, 0, 1), 4, { fill: GREEN }));
      var LP = panel(20, 70, 500, 450, 8), RP = panel(532, 70, 408, 450, 8);
      bx(LP.x, LP.y, LP.w, LP.h, FR, 2); bx(RP.x, RP.y, RP.w, RP.h, FR, 2);
      out.push(hs.text(t < 24 ? "rotate each lattice: how many rotations map it onto itself?" : "each curve counts with weight 1/|Aut|;  the weights add up to (p-1)/24", 30, 48, { fill: GREY, size: 12 }));

      /* ---- lattice symmetry ---- */
      var TAUS = [[0, 1], [-0.5, Math.sqrt(3) / 2], [0.35, 1.35]];
      var NAMEL = ["square  tau = i", "hexagonal  tau = rho", "generic  tau = 0.35+1.35i"];
      var matchFrac = function (tau, ang) {
        var a, b, tot = 0, ok = 0, px, py, qx, qy, b2, a2, ca = Math.cos(ang), sa = Math.sin(ang);
        for (a = -6; a <= 6; a++) {
          for (b = -5; b <= 5; b++) {
            px = a + b * tau[0]; py = b * tau[1];
            if (px * px + py * py <= 9) {
              tot++; qx = px * ca - py * sa; qy = px * sa + py * ca;
              b2 = qy / tau[1]; a2 = qx - b2 * tau[0];
              if (Math.abs(b2 - Math.round(b2)) < 1e-6 && Math.abs(a2 - Math.round(a2)) < 1e-6) { ok++; }
            }
          }
        }
        return ok / tot;
      };
      var autN = function (tau) { var d, n = 0; for (d = 0; d < 360; d++) { if (matchFrac(tau, d * Math.PI / 180) > 0.9999) { n++; } } return n; };
      var ang = t < 3 ? 0 : (t < 23 ? 2 * Math.PI * (t - 3) / 20 : 0);
      var cc, ua = 24, aa, bb;
      for (cc = 0; cc < 3; cc++) {
        var tau = TAUS[cc], cx = 82 + cc * 160, cy = 130, mf = matchFrac(tau, ang);
        LP.rect(cx - 74, 20, 148, 220, mf > 0.9999 && t >= 3 && t < 23 ? GREEN : FR, mf > 0.9999 && t >= 3 && t < 23 ? 2.5 : 1);
        for (aa = -6; aa <= 6; aa++) {
          for (bb = -5; bb <= 5; bb++) {
            var px0 = aa + bb * tau[0], py0 = bb * tau[1];
            if (px0 * px0 + py0 * py0 <= 5.2) {
              LP.dot(cx + ua * px0, cy - ua * py0, 3, C("2a5a8a"));
              var rx = px0 * Math.cos(ang) - py0 * Math.sin(ang), ry = px0 * Math.sin(ang) + py0 * Math.cos(ang);
              LP.dot(cx + ua * rx, cy - ua * ry, 1.7, GOLD);
            }
          }
        }
        LP.txt(NAMEL[cc], cx, 14, TXT, 10, true);
        LP.txt("match " + Math.round(100 * mf) + "%", cx, 226, mf > 0.9999 ? GREEN : GREY, 11, true);
        if (t >= 23) {
          var an = autN(tau);
          LP.txt("|Aut| = " + an, cx, 266, WH, 15, true);
          LP.txt("weight 1/" + an, cx, 288, GOLD, 13, true);
          LP.txt("24 x weight = " + (24 / an), cx, 308, GREEN, 12, true);
        } else if (t >= 3) {
          LP.txt("rotation " + Math.round(ang * 180 / Math.PI) + " deg", cx, 266, GREY, 11, true);
        }
      }
      LP.txt("gold = rotated copy,  blue = original lattice points", 0, LP.ih - 40, GREY, 11);
      LP.txt("a rotation counts only if every gold dot lands on a blue dot", 0, LP.ih - 24, GREY, 11);
      LP.txt("Aut includes -1 (rotation by 180 deg): every curve has at least 2", 0, LP.ih - 8, GREY, 11);

      /* ---- the mass formula, prime by prime ---- */
      var PS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 59, 71];
      var MON = { 2: 1, 3: 1, 5: 1, 7: 1, 11: 1, 13: 1, 17: 1, 19: 1, 23: 1, 29: 1, 31: 1, 41: 1, 47: 1, 59: 1, 71: 1 };
      var KNOWN = { 5: 1, 7: 1, 11: 2, 13: 1, 17: 2, 19: 2, 23: 3, 29: 3, 31: 3, 37: 3, 41: 4, 43: 4, 47: 5, 59: 6, 71: 7 };
      var ip = t < 4 ? -1 : Math.min(PS.length - 1, Math.floor((t - 4) / 1.8));
      var running = 0, k2, pk, ak, bk, nk;
      var ssOf = function (p) { if (p < 5) { return 1; } var a = p % 4 === 3 ? 1 : 0, b = p % 3 === 2 ? 1 : 0; return (p - 1 - 6 * a - 4 * b) / 12 + a + b; };
      for (k2 = 0; k2 <= ip; k2++) { if (MON[PS[k2]]) { running += ssOf(PS[k2]); } }
      RP.txt("vertices of the supersingular graph, prime by prime", 0, 14, GREY, 11);
      if (ip >= 0) {
        pk = PS[ip];
        if (pk < 5) {
          RP.txt("p = " + pk, 0, 50, WH, 20);
          RP.txt("p = 2, 3: j = 0 and j = 1728 coincide: one vertex, special case", 0, 84, TXT, 12);
        } else {
          ak = pk % 4 === 3 ? 1 : 0; bk = pk % 3 === 2 ? 1 : 0; nk = (pk - 1 - 6 * ak - 4 * bk) / 12;
          RP.txt("p = " + pk, 0, 50, WH, 20);
          var sc = 5, x0 = 0, k3;
          for (k3 = 0; k3 < nk; k3++) { RP.box(x0 + k3 * 12 * sc, 66, 12 * sc - 2, 28, BLUE); }
          x0 += nk * 12 * sc;
          if (ak) { RP.box(x0, 66, 6 * sc - 2, 28, GOLD); x0 += 6 * sc; }
          if (bk) { RP.box(x0, 66, 4 * sc - 2, 28, RED); }
          RP.txt("n generic blocks of 12 (weight 1/2 each)", 0, 112, BLUE, 11);
          RP.txt(ak ? "a = 1: j = 1728 is supersingular (p mod 4 = " + (pk % 4) + ", so -1 is a non-square): block of 6" : "a = 0: p mod 4 = " + (pk % 4) + ", -1 is a square: no j = 1728", 0, 128, ak ? GOLD : GREY, 10);
          RP.txt(bk ? "b = 1: j = 0 is supersingular (p mod 3 = " + (pk % 3) + ", so -3 is a non-square): block of 4" : "b = 0: p mod 3 = " + (pk % 3) + ", -3 is a square: no j = 0", 0, 144, bk ? RED : GREY, 10);
          RP.txt("12*" + nk + " + 6*" + ak + " + 4*" + bk + " = " + (12 * nk + 6 * ak + 4 * bk) + " = p - 1", 0, 176, TXT, 14);
          var wsum = nk / 2 + ak / 4 + bk / 6;
          RP.txt("weights: " + nk + "/2 + " + ak + "/4 + " + bk + "/6 = " + wsum.toFixed(4) + " = " + (pk - 1) + "/24", 0, 198, GREEN, 12);
          var cnt = nk + ak + bk;
          RP.txt("supersingular j-values: n + a + b = " + cnt + (KNOWN[pk] !== undefined ? (KNOWN[pk] === cnt ? "   (matches the known count)" : "   (MISMATCH)") : ""), 0, 220, KNOWN[pk] === cnt ? GREEN : RED, 11);
          if (!MON[pk]) { RP.txt("not a Monster prime: some of these j live in F_p^2, not F_p", 0, 240, PINK, 10); }
        }
        RP.txt("running total over Monster primes: " + running + " / 42", 0, 280, WH, 14);
        var tb = 8, kk4;
        for (kk4 = 0; kk4 < running; kk4++) { RP.box(kk4 * 8.4, 296, 7.2, 14, BLUE); }
        for (kk4 = running; kk4 < 42; kk4++) { RP.box(kk4 * 8.4, 296, 7.2, 14, DIM); }
      }
      if (t >= 36) {
        RP.txt("42 = the vertex count of the first scene.", 0, 350, GOLD, 13);
        RP.txt("12n + 6a + 4b = p - 1 is the mass formula 24 * sum(1/|Aut|) = p - 1:", 0, 374, TXT, 12);
        RP.txt("weights 1/2, 1/4, 1/6 come from the lattice symmetries on the left.", 0, 392, TXT, 12);
      }

      return out;
    })(hs);
}
