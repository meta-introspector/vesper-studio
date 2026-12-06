# Petals to Monster: every diagram as a flower around i

Paste the block into the playbook pane at https://vesper.cicada71.net/, replacing what is there.
One `script` block, 72 seconds, nine stages of 8 seconds. Not run in the studio (I can only read the site); it uses only `hs.line`, `hs.rect`, `hs.circle` and `hs.text`, as your own script did.

The encodings are a visual legend I chose, not new theorems. Each stage says what a petal means:

| stage | what the flower encodes |
|-------|--------------------------|
| 1 | petal count = number of rotations a lattice has (4, 6, 2); a gold copy turns and locks on at the symmetry angles. A side chart counts each lock-on as a beat: one trace per lattice and the running sum (12 per turn) |
| 2 | tau walks i, rho, a generic point; petal length = size of j(tau) (caps at 1728), petal turn = arg j; the flower vanishes at rho |
| 3 | three petals for E4^3, two for E6^2, one for 1728 Delta: lengths are magnitudes, directions are phases |
| 4 | k = 12n + 6a + 4b: n big petals, a medium, b small, petal length by sqrt of the block weight |
| 5 | per prime: n + a + b petals = the supersingular j-values; a ring is drawn only for Monster primes |
| 6 | blue petal = tau(n) mod 691 as an angle, gold petal = sigma11(n) mod 691 as an angle; coinciding petals are the congruence |
| 7 | eight petals, length = log10 of the moonshine coefficient, with the exp(4 pi sqrt n) spiral through the tips |
| 8 | blue petal = dimension 1 mass, gold petal = dimension 2 mass (formula from memory, verify) |
| 9 | the p + 1 index-p neighbours of tau = i as p + 1 petals; for p = 2 the j-values are 287496, 287496 and 1728 |

```
scene 960x540 fps 30 duration 72
background #060912
view x -2.6..2.6 y -2..2

script {
  return (function (hs) {
    var S = (hs.width && hs.width > 0) ? hs.width / 960 : 1;
    var HC = String.fromCharCode(35);
    var C = function (h) { return HC + h; };
    var BLUE = C("7ad7ff"), GOLD = C("ffd479"), GREEN = C("72ffa8"), RED = C("ff7272"), TXT = C("cfd8f0");
    var GREY = C("6b7390"), FR = C("3a4a70"), WH = C("ffffff"), DIM = C("2a3350"), PUR = C("c58cff");
    var out = [], t = hs.t, OX = 30, OY = 82, W = 900, HH = 420, PI = Math.PI;

    var estW = function (s, sz) { return String(s).length * sz * 0.6; };
    var tx = function (s, x, y, col, sz, al) {
      sz = sz || 15; var xx = x;
      if (al === "c") { xx = x - estW(s, sz) / 2; } else if (al === "r") { xx = x - estW(s, sz); }
      out.push(hs.text(String(s), (OX + xx) * S, (OY + y) * S, { fill: col, size: Math.max(6, sz * S) }));
    };
    var ln = function (a, b, c2, d, col, w) {
      out.push(hs.line((OX + a) * S, (OY + b) * S, (OX + c2) * S, (OY + d) * S, { stroke: col, width: Math.max(1, (w || 1) * S) }));
    };
    var dot = function (x, y, r, col) { out.push(hs.circle((OX + x) * S, (OY + y) * S, r * S, { fill: col })); };
    var bx = function (x, y, w, h, col, wd) { ln(x, y, x + w, y, col, wd); ln(x + w, y, x + w, y + h, col, wd); ln(x + w, y + h, x, y + h, col, wd); ln(x, y + h, x, y, col, wd); };
    var ring = function (cx, cy, r, col, w) {
      var k, a1, a2;
      for (k = 0; k < 48; k++) {
        a1 = k * 2 * PI / 48; a2 = (k + 1) * 2 * PI / 48;
        ln(cx + r * Math.cos(a1), cy + r * Math.sin(a1), cx + r * Math.cos(a2), cy + r * Math.sin(a2), col, w);
      }
    };
    var petal = function (cx, cy, ang, len, wid, col, w) {
      var N = 10, ca = Math.cos(ang), sa = Math.sin(ang), i, s, x, y, px, py, qx, qy, sd;
      if (len < 1) { return; }
      for (sd = -1; sd <= 1; sd += 2) {
        px = cx; py = cy;
        for (i = 1; i <= N; i++) {
          s = i / N; x = len * s; y = sd * wid * Math.sin(PI * s);
          qx = cx + x * ca - y * sa; qy = cy + x * sa + y * ca;
          ln(px, py, qx, qy, col, w || 2); px = qx; py = qy;
        }
      }
    };
    var flower = function (n, a, b, cx, cy, sc) {
      var tot = n + a + b, j, L, col, ang;
      for (j = 0; j < tot; j++) {
        if (j < n) { L = 150; col = BLUE; } else if (j < n + a) { L = 106; col = GOLD; } else { L = 87; col = RED; }
        ang = -PI / 2 + 2 * PI * j / tot;
        petal(cx, cy, ang, L * sc, L * sc * 0.28, col, 2.5);
      }
    };

    var cm = function (a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; };
    var cdv = function (a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
    var sg = function (n, k) { var d, s = 0; for (d = 1; d <= n; d++) { if (n % d === 0) { s += Math.pow(d, k); } } return s; };
    var ser = function (tau) {
      var mg = Math.exp(-2 * PI * tau[1]), ag = 2 * PI * tau[0], q = [mg * Math.cos(ag), mg * Math.sin(ag)];
      var E4 = [1, 0], E6 = [1, 0], qn = [1, 0], pr = [1, 0], n, f, f2, f4, f8, f16, f24;
      for (n = 1; n <= 40; n++) {
        qn = cm(qn, q);
        E4 = [E4[0] + 240 * sg(n, 3) * qn[0], E4[1] + 240 * sg(n, 3) * qn[1]];
        E6 = [E6[0] - 504 * sg(n, 5) * qn[0], E6[1] - 504 * sg(n, 5) * qn[1]];
        f = [1 - qn[0], -qn[1]]; f2 = cm(f, f); f4 = cm(f2, f2); f8 = cm(f4, f4); f16 = cm(f8, f8); f24 = cm(f16, f8);
        pr = cm(pr, f24);
      }
      return { E4: E4, E6: E6, D: cm(q, pr) };
    };
    var nf = function (v) { var a = Math.abs(v); if (a < 1e-9) { return "0"; } if (a >= 1e6 || a < 1e-3) { return v.toExponential(3); } return v.toFixed(a >= 100 ? 1 : 3); };
    var cf = function (z) { return nf(z[0]) + (z[1] < 0 ? " - " : " + ") + nf(Math.abs(z[1])) + "i"; };
    var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
    var fr = function (a, b) { var g = gcd(a, b); return (a / g) + "/" + (b / g); };
    var parts = function (p) { var a = p % 4 === 3 ? 1 : 0, b = p % 3 === 2 ? 1 : 0; return { a: a, b: b, n: (p - 1 - 6 * a - 4 * b) / 12 }; };
    var isPrime = function (n) { var d; if (n < 2) { return false; } for (d = 2; d * d <= n; d++) { if (n % d === 0) { return false; } } return true; };
    var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var lg10 = function (v) { return Math.log(v) / Math.LN10; };

    var NAMES = ["1  petals = rotations, and the beats", "2  tau: petal length and turn = j", "3  cube, square and Delta as petals", "4  weights as petals", "5  Monster primes as petals",
      "6  congruences mod 691 as petals", "7  moonshine petals", "8  dimension 2 petals", "9  index-p neighbours: p + 1 petals"];
    var CAPS = [
      "a flower has as many petals as its lattice has rotations; the gold copy locks on at the symmetry angles",
      "length = size of j (caps at 1728), turn = phase of j; the flower vanishes at rho where j = 0",
      "3 petals for E4^3, 2 for E6^2, 1 for 1728 Delta: length = magnitude, direction = phase",
      "k = 12n + 6a + 4b: n big petals, a medium, b small, so the petal count is n + a + b",
      "one petal per supersingular j-value; the ring marks Monster primes (all j-values in F_p)",
      "blue petal = tau(n) mod 691 as an angle, gold = sigma11(n) mod 691: they land on each other",
      "petal length = log10 of the coefficient of q^n in j - 744; the spiral is exp(4 pi sqrt n)",
      "blue petal = dimension 1 mass (p-1)/24, gold = dimension 2 mass (from memory, verify)",
      "tau = i has p + 1 index-p neighbours, drawn as p + 1 petals; one of them loops back to i"
    ];
    var stg = Math.min(8, Math.floor(t / 8)), u = (t - stg * 8) / 8;
    var i, j, a, b;

    out.push(hs.text(NAMES[stg], 24 * S, 34 * S, { fill: TXT, size: Math.max(6, 20 * S) }));
    out.push(hs.text(CAPS[stg], 24 * S, 58 * S, { fill: GREY, size: Math.max(6, 13 * S) }));
    out.push(hs.rect(20 * S, 530 * S, 920 * S, 4 * S, { fill: DIM }));
    out.push(hs.rect(20 * S, 530 * S, 920 * S * clamp(t / 72, 0, 1), 4 * S, { fill: GREEN }));
    bx(-10, -10, W + 20, HH + 20, FR, 2);

    var PTS = [[0, 1], [-0.5, 0.866], [0.3, 1.3], [0, 1]];
    var pathTau = function (v) {
      var s = v * 3, k = Math.min(2, Math.floor(s)), f = s - k;
      return [PTS[k][0] + (PTS[k + 1][0] - PTS[k][0]) * f, PTS[k][1] + (PTS[k + 1][1] - PTS[k][1]) * f];
    };

    if (stg === 0) {
      var NP = [4, 6, 2], TN = ["square, tau = i", "hexagonal, tau = rho", "generic"], TC = [BLUE, GREEN, GOLD];
      var TL = ["square: every 90 deg", "hexagon: every 60 deg", "generic: every 180 deg"];
      var ang = Math.min(1, u / 0.9) * 2 * PI, deg = ang * 180 / PI;
      for (i = 0; i < 3; i++) {
        var n0 = NP[i], cx = 95 + 200 * i, cy = 175, step = 2 * PI / n0, d = ang % step, near = Math.min(d, step - d) < 0.06;
        for (j = 0; j < n0; j++) {
          petal(cx, cy, -PI / 2 + j * step, 70, 22, BLUE, 2.5);
          petal(cx, cy, -PI / 2 + j * step + ang, 60, 15, GOLD, 2);
        }
        if (near) { ring(cx, cy, 95, GREEN, 2); }
        tx(TN[i], cx, 20, TXT, 13, "c");
        tx("petals = " + n0, cx, 290, WH, 15, "c");
        tx("beats " + Math.floor(deg / (360 / n0) + 1e-9) + " of " + n0, cx, 316, TC[i], 15, "c");
      }
      var ev = [], m;
      for (i = 0; i < 3; i++) { for (m = 1; m <= NP[i]; m++) { ev.push([m * 360 / NP[i], i]); } }
      ev.sort(function (p1, q1) { return p1[0] - q1[0]; });
      var CX0 = 640, CW = 240, SY0 = 205, SH = 175;
      var xs = function (dg) { return CX0 + CW * dg / 360; }, ys = function (c3) { return SY0 + SH - SH * c3 / 12; };
      bx(600, 0, 300, 410, FR, 1);
      tx("beats per turn", CX0 + CW / 2, 14, TXT, 14, "c");
      for (i = 0; i < 3; i++) {
        var rt = 30 + i * 52, rb = rt + 40, sd = 360 / NP[i], th, tpx = CX0, tpy = rb, dm, dst, yy;
        ln(CX0, rb, CX0 + CW, rb, DIM, 1);
        tx(TL[i], CX0, rt - 2, TC[i], 11);
        for (th = 3; th <= deg; th += 3) {
          dm = th % sd; dst = Math.min(dm, sd - dm) / (sd / 2); yy = rb - 34 * dst;
          ln(tpx, tpy, xs(th), yy, TC[i], 2); tpx = xs(th); tpy = yy;
        }
      }
      bx(CX0, SY0, CW, SH, GREY, 1);
      for (i = 0; i <= 12; i += 4) { tx(String(i), CX0 - 6, ys(i) + 4, GREY, 11, "r"); if (i > 0) { ln(CX0, ys(i), CX0 + CW, ys(i), DIM, 1); } }
      for (i = 0; i <= 360; i += 90) { tx(String(i), xs(i), SY0 + SH + 14, GREY, 11, "c"); }
      var cum = 0, spx = CX0, spy = ys(0), ex, ny;
      for (i = 0; i < ev.length; i++) {
        if (ev[i][0] <= deg + 1e-9) {
          ex = xs(ev[i][0]);
          dot(ex, 30 + ev[i][1] * 52 + 40, 4, TC[ev[i][1]]);
          ln(spx, spy, ex, spy, GREEN, 2.5);
          cum++; ny = ys(cum);
          ln(ex, spy, ex, ny, GREEN, 2.5);
          spx = ex; spy = ny; dot(ex, ny, 3.5, TC[ev[i][1]]);
        }
      }
      ln(spx, spy, xs(deg), spy, GREEN, 2.5);
      ln(xs(deg), 22, xs(deg), SY0 + SH, WH, 1);
      tx("rotation " + Math.round(deg) + " deg    sum of beats = " + cum + " of 12", CX0 + CW / 2, 400, WH, 14, "c");
      if (Math.abs(deg - 180) < 4 || deg > 356) { tx("all three beat together", CX0 + CW / 2, 418, GREEN, 13, "c"); }
      tx("beats per turn = |Aut| = 4, 6, 2:  the block sizes 12, 6, 4 in 12n + 6a + 4b are 24 / |Aut|", 20, 400, GREY, 13);
      tx("one turn gives 4 + 6 + 2 = 12 beats; the three coincide every 180 degrees (the lcm of 90, 60, 180)", 20, 418, GREY, 13);
    } else if (stg === 1) {
      var tau2 = pathTau(u), f2 = ser(tau2), jv = cdv(cm(cm(f2.E4, f2.E4), f2.E4), f2.D);
      var mag = Math.hypot(jv[0], jv[1]), L = 12 + 158 * Math.min(1, lg10(1 + mag) / lg10(1729)), aj = Math.atan2(jv[1], jv[0]);
      ring(450, 215, 170, DIM, 1);
      for (j = 0; j < 6; j++) { petal(450, 215, aj + j * PI / 3, L, L * 0.3, BLUE, 2.5); }
      dot(450, 215, 4, WH);
      tx("tau = " + nf(tau2[0]) + " + " + nf(tau2[1]) + "i", 20, 30, WH, 17);
      tx("j(tau) = " + cf(jv), 20, 58, BLUE, 17);
      tx("petal turn = arg j = " + Math.round(aj * 180 / PI) + " deg", 20, 86, GREY, 15);
      tx("grey ring = length at |j| = 1728", 20, 112, GREY, 14);
      if (mag < 30) { tx("rho: j = 0, the petals vanish (a triple zero: three turns around it)", 20, 400, RED, 16); }
      else if (Math.abs(tau2[0]) < 0.02 && Math.abs(tau2[1] - 1) < 0.03) { tx("i: j = 1728 is real, so turn = 0 and length is full", 20, 400, GOLD, 16); }
    } else if (stg === 2) {
      var tau3 = pathTau(u), f3 = ser(tau3), e43 = cm(cm(f3.E4, f3.E4), f3.E4), e62 = cm(f3.E6, f3.E6), dd = [1728 * f3.D[0], 1728 * f3.D[1]];
      var vals = [e43, e62, dd], nps = [3, 2, 1], cols = [BLUE, GOLD, GREEN], labs = ["E4^3", "E6^2", "1728 Delta"];
      for (i = 0; i < 3; i++) {
        var cxx = 150 + 300 * i, m3 = Math.hypot(vals[i][0], vals[i][1]), L3 = 8 + 140 * Math.sqrt(Math.min(1, m3 / 9)), ph = Math.atan2(vals[i][1], vals[i][0]);
        for (j = 0; j < nps[i]; j++) { petal(cxx, 190, ph + j * 2 * PI / nps[i], L3, L3 * 0.3, cols[i], 2.5); }
        tx(labs[i], cxx, 24, TXT, 16, "c"); tx("|.| = " + nf(m3), cxx, 360, WH, 16, "c");
      }
      var df = [e43[0] - e62[0], e43[1] - e62[1]], rel = Math.hypot(df[0] - dd[0], df[1] - dd[1]) / Math.hypot(dd[0], dd[1]);
      tx("E4^3 - E6^2 = 1728 Delta,  relative gap " + rel.toExponential(2) + "   (tau = " + nf(tau3[0]) + " + " + nf(tau3[1]) + "i)", W / 2, 400, GREEN, 15, "c");
    } else if (stg === 3) {
      var k = 2 * (1 + Math.floor(u * 35.99)), aa, bb, nn = 0, found = false;
      a = 0; b = 0;
      for (aa = 0; aa < 2 && !found; aa++) {
        for (bb = 0; bb < 3 && !found; bb++) {
          var v = k - 6 * aa - 4 * bb;
          if (v >= 0 && v % 12 === 0) { nn = v / 12; found = true; a = aa; b = bb; }
        }
      }
      tx("k = " + k, 20, 30, WH, 26);
      if (found) {
        flower(nn, a, b, 640, 215, 1);
        tx("12*" + nn + " + 6*" + a + " + 4*" + b + " = " + k, 20, 90, WH, 20);
        tx("petals n + a + b = " + (nn + a + b), 20, 124, TXT, 17);
        tx("n/2 + a/4 + b/6 = " + (nn / 2 + a / 4 + b / 6).toFixed(3) + " = k/24", 20, 158, GREEN, 17);
      } else { tx("k = 2 mod 12 with 14 > k: no valid split (the weight-2 gap)", 20, 90, RED, 17); }
      tx("blue = weight 12, gold = weight 6 (point i), red = weight 4 (point rho)", 20, 400, GREY, 14);
    } else if (stg === 4) {
      var PL = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
      var MON = { 5: 1, 7: 1, 11: 1, 13: 1, 17: 1, 19: 1, 23: 1, 29: 1, 31: 1, 41: 1, 47: 1, 59: 1, 71: 1 };
      var KN = { 5: 1, 7: 1, 11: 2, 13: 1, 17: 2, 19: 2, 23: 3, 29: 3, 31: 3, 37: 3, 41: 4, 43: 4, 47: 5, 59: 6, 71: 7 };
      var ip = Math.min(PL.length - 1, Math.floor(u * PL.length)), p = PL[ip], q4 = parts(p), cnt = q4.n + q4.a + q4.b;
      flower(q4.n, q4.a, q4.b, 660, 215, 1);
      if (MON[p]) { ring(660, 215, 170, BLUE, 2); }
      tx("p = " + p, 20, 40, WH, 28);
      tx("12*" + q4.n + " + 6*" + q4.a + " + 4*" + q4.b + " = " + (12 * q4.n + 6 * q4.a + 4 * q4.b) + " = p - 1", 20, 96, WH, 18);
      tx("petals = supersingular j-values: " + cnt + (KN[p] !== undefined ? (KN[p] === cnt ? "  (matches known)" : "  (MISMATCH)") : ""), 20, 130, KN[p] === cnt ? GREEN : WH, 16);
      tx(MON[p] ? "ring: Monster prime, all " + cnt + " j-values in F_p" : "no ring: some j-values live in F_p^2", 20, 164, MON[p] ? BLUE : RED, 16);
      var run = 0, kk;
      for (kk = 0; kk <= ip; kk++) { if (MON[PL[kk]]) { var qq = parts(PL[kk]); run += qq.n + qq.a + qq.b; } }
      tx("Monster primes from 5 up so far: " + run + " petals of 40 (2 and 3 add one each: 42)", 20, 400, GREY, 14);
    } else if (stg === 5) {
      var mod = function (x, m2) { return ((x % m2) + m2) % m2; };
      var sg11 = function (n) { var d, s = 0, vv, kx; for (d = 1; d <= n; d++) { if (n % d === 0) { vv = 1; for (kx = 0; kx < 11; kx++) { vv = (vv * d) % 691; } s = (s + vv) % 691; } } return s; };
      var NM = 20, c = [], n1, j1, m1;
      for (i = 0; i < NM; i++) { c[i] = 0; } c[0] = 1;
      for (n1 = 1; n1 < NM; n1++) { for (j1 = 0; j1 < 24; j1++) { for (m1 = NM - 1; m1 >= n1; m1--) { c[m1] -= c[m1 - n1]; } } }
      var shown = Math.min(12, Math.floor(u * 16) + 1), same = 0;
      for (i = 1; i <= shown; i++) {
        var tm = mod(c[i - 1], 691), sm = sg11(i), ab = tm / 691 * 2 * PI - PI / 2, ag = sm / 691 * 2 * PI - PI / 2;
        petal(450, 215, ab, 160, 20, BLUE, 2.5); petal(450, 215, ag, 110, 12, GOLD, 2);
        if (tm === sm) { same++; }
      }
      tx("n = 1.." + shown, 20, 30, WH, 18);
      tx("blue petal: tau(n) mod 691 as an angle", 20, 64, BLUE, 15);
      tx("gold petal: sigma11(n) mod 691 as an angle", 20, 90, GOLD, 15);
      tx(same + " of " + shown + " gold petals sit inside their blue petal", 20, 124, same === shown ? GREEN : RED, 16);
      tx("691 divides the numerator of B12, which is why this prime appears", 20, 400, GREY, 14);
    } else if (stg === 6) {
      var MOON = [196884, 21493760, 864299970, 20245856256, 333202640600, 4252023300096, 44656994071935, 401490886656000];
      var Rr = function (v) { return 20 + 170 * (v - 4) / 12; };
      var pts = Math.min(8, Math.floor(u * 10) + 1);
      var pa = 0.8, pr0 = Rr(4 * PI * Math.sqrt(0.8) / Math.LN10 - lg10(Math.sqrt(2) * Math.pow(0.8, 0.75))), pq, rq;
      for (pq = 0.9; pq <= 8.3; pq += 0.1) {
        rq = Rr(4 * PI * Math.sqrt(pq) / Math.LN10 - lg10(Math.sqrt(2) * Math.pow(pq, 0.75)));
        var a1 = -PI / 2 + (pa - 1) * PI / 4, a2 = -PI / 2 + (pq - 1) * PI / 4;
        ln(450 + pr0 * Math.cos(a1), 215 + pr0 * Math.sin(a1), 450 + rq * Math.cos(a2), 215 + rq * Math.sin(a2), BLUE, 2); pa = pq; pr0 = rq;
      }
      for (i = 0; i < pts; i++) { petal(450, 215, -PI / 2 + i * PI / 4, Rr(lg10(MOON[i])), 16, GOLD, 2.5); }
      tx("196884 = 196883 + 1", 20, 30, WH, 16);
      tx("21493760 = 21296876 + 196883 + 1", 20, 56, WH, 16);
      tx("864299970 = 842609326 + 21296876 + 2*196883 + 2*1", 20, 82, WH, 16);
      tx("gold petal n: length = log10 of the coefficient of q^n, turning 45 degrees each step", 20, 400, GREY, 14);
    } else if (stg === 7) {
      var ps = [2, 3, 5, 7], g = clamp(u * 2, 0, 1);
      for (i = 0; i < 4; i++) {
        var pp = ps[i], cxp = 120 + 220 * i, m1v = (pp - 1) / 24, m2v = (pp - 1) * (pp * pp + 1) / 5760;
        var l1 = m1v / 0.26 * 170 * g, l2 = m2v / 0.055 * 170 * g;
        petal(cxp, 300, -PI / 2 - 0.4, l1, l1 * 0.28, BLUE, 2.5);
        petal(cxp, 300, -PI / 2 + 0.4, l2, l2 * 0.28, GOLD, 2.5);
        tx("p = " + pp, cxp, 330, WH, 18, "c");
        tx(fr(pp - 1, 24), cxp - 40, 358, BLUE, 15, "c"); tx(fr((pp - 1) * (pp * pp + 1), 5760), cxp + 40, 358, GOLD, 15, "c");
      }
      tx("blue: (p-1)/24.   gold: (p-1)(p^2+1)/5760. The dimension 2 formula is from memory: verify it.", W / 2, 410, GREY, 14, "c");
    } else {
      var pidx = u < 0.5 ? 2 : 3, g2 = clamp((u < 0.5 ? u * 2 : (u - 0.5) * 2) * 2, 0, 1);
      var npet = pidx + 1, jl = ["j = 287496", "j = 287496", "j = 1728 (back to i)"];
      dot(450, 215, 6, WH);
      for (j = 0; j < npet; j++) {
        var an2 = -PI / 2 + 2 * PI * j / npet, col2 = (pidx === 2 && j === 2) ? GOLD : (pidx === 2 ? BLUE : PUR), Ll = 150 * g2;
        petal(450, 215, an2, Ll, Ll * 0.28, col2, 2.5);
        if (pidx === 2 && g2 > 0.9) { tx(jl[j], 450 + 195 * Math.cos(an2), 215 + 185 * Math.sin(an2), col2, 15, "c"); }
      }
      tx("tau = i,  p = " + pidx, 20, 30, WH, 20);
      tx(npet + " neighbours: tau -> p*tau and (tau + k)/p for k = 0.." + (pidx - 1), 20, 62, TXT, 15);
      if (pidx === 2) { tx("two neighbours are 2i (j = 66^3 = 287496); (1+i)/2 is equivalent to i, so that edge loops back", 20, 400, GREY, 14); }
      else { tx("four neighbours; their j-values are not computed in this playbook", 20, 400, GREY, 14); }
    }
    return out;
  })(hs);
}
```
