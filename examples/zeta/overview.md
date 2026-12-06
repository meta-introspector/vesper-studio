# Hesper playbooks: j, ζ, lattices and moonshine

Paste one block at a time into the playbook pane at https://vesper.cicada71.net/, replacing what is there.
None of these has been run in the studio, so each section says what to check first.

| # | Playbook | Risk |
|---|----------|------|
| 1 | Phase of j on the fundamental domain | `i` as imaginary unit, label y direction |
| 2 | Lattice symmetry and mass formula (patch to your script) | low |
| 3 | Moonshine coefficients | low |
| 4 | ζ domain colouring | shader syntax, camera keys |
| 5 | Euler product truncation | low (plain script) |
| 6 | Hecke structure of Δ | low (plain script) |
| 7 | ℍ and its reflection, with φ(τ) = 2τ | truncation noise near the real axis |
| 8 | Twist and pinch | low |

Notes on conventions: in a `script` block I avoid the character `#` by using `String.fromCharCode(35)`, as your own script does, because `#` starts a comment.
If `i*z` fails to parse in complex mode, write `(0+1i)*z`.

---

## 1. Phase of j on the fundamental domain

j = E4³/Δ from truncated q-series (good for y ≥ 0.4). The colour is arg j. j has a triple zero at ρ and ρ+1, so the colours cycle three times around each.

```
scene 960x540 fps 30 duration 12
background #060912
view x -1.42..1.42 y 0.4..2
complex on
param a from 0 to 1 over 0..4 ease inOut
param b from 0 to 1 over 4..8 ease inOut
function q(z) = exp(2*pi*i*z)
function E4(z) = 1+240*(q(z)+9*q(z)^2+28*q(z)^3+73*q(z)^4)
function D(z) = q(z)*(1-q(z))^24*(1-q(z)^2)^24*(1-q(z)^3)^24
heat arg(E4(x+i*y)^3/D(x+i*y)) palette aurora res 300
parametric -0.5, u u 0.866..2 color #ffffff width 2
parametric 0.5, u u 0.866..2 color #ffffff width 2
parametric cos(u), sin(u) u 1.0472..2.0944 color #ffffff width 2
parametric 1+cos(u), sin(u) u 2.0944..3.1416 color #8a97c0 width 1
parametric -1+cos(u), sin(u) u 0..1.0472 color #8a97c0 width 1
parametric 0.03*cos(u), 1+0.03*sin(u) u 0..tau color #ffd479 width 3
parametric -0.5+0.03*cos(u), 0.866+0.03*sin(u) u 0..tau color #ff7272 width 3
parametric 0.5+0.03*cos(u), 0.866+0.03*sin(u) u 0..tau color #ff7272 width 3
parametric cos(1.0472+0.5236*a)+0.025*cos(u), sin(1.0472+0.5236*a)+0.025*sin(u) u 0..tau color #72ffa8 width 4
parametric 0.025*cos(u), 1+b+0.025*sin(u) u 0..tau color #c58cff width 4
label "i: j = 1728 (square, Aut = 4)" at 0.52 0.38
label "rho+1: j = 0 (hexagon, Aut = 6)" at 0.69 0.27
label "rho: j = 0" at 0.12 0.27
label "j is real and negative on this edge" at 0.70 0.75
label "j real, 0 to 1728 on the arc" at 0.38 0.2
label "phase of j = rainbow. j = 0 is a triple zero: 3 color cycles around rho and rho+1" at 0.03 0.94
label "j = 1728 is not a zero: no vortex at i" at 0.03 0.89
caption "green: walk the arc from rho+1 to i, j climbs from 0 to 1728" from 0 to 4
caption "purple: climb the imaginary axis from i, j runs from 1728 to infinity" from 4 to 8
caption "white edges bound one fundamental domain: j takes every value once across it" from 8 to 12
title "phase of j(tau)" subtitle "upper half-plane near the fundamental domain" from 0 to 2
```

Check first: if labels sit upside down, replace each label y with 1 − y.

---

## 2. Lattice symmetry and mass formula

Your script stays as it is. Insert these three lines inside the `for (cc = 0; cc < 3; cc++)` loop, right after the `if (t >= 23) { ... } else if (t >= 3) { ... }` block.
They show j(τ) from your own E4³/Δ code and the φ(τ) = 2τ relabeling.

```js
        var jv = jfun(tau);
        LP.txt("j(tau) = " + cfmt(jv), cx, 330, BLUE, 10, true);
        LP.txt("2*tau = " + cfmt([2 * tau[0], 2 * tau[1]]), cx, 350, PUR, 10, true);
```

Expected: j = 1728.0 for the square, 0 for the hexagon, a generic value for the third.

---

## 3. Moonshine coefficients

Points: log10 of the coefficients of j − 744 for n = 1..8 (OEIS A000521). Curve: the asymptotic e^(4π√n) / (√2 · n^(3/4)).
Decompositions into Monster irrep dimensions (196883, 21296876, 842609326):

- 196884 = 196883 + 1
- 21493760 = 21296876 + 196883 + 1
- 864299970 = 842609326 + 21296876 + 2·196883 + 2·1

(An earlier message in our chat gave the last line sloppily. This is the correct form, and the sum checks out: 842609326 + 21296876 + 393766 + 2 = 864299970.)

```
scene 960x540 fps 30 duration 10
background #060912
view x 0..9 y 4..16
axes on
grid on
plot (4*pi*sqrt(x))/ln(10) - log10(sqrt(2)*x^0.75) color #7ad7ff width 3
parametric 1+0.07*cos(u), 5.2942+0.14*sin(u) u 0..tau color #ffd479 width 3
parametric 2+0.07*cos(u), 7.3323+0.14*sin(u) u 0..tau color #ffd479 width 3
parametric 3+0.07*cos(u), 8.9367+0.14*sin(u) u 0..tau color #ffd479 width 3
parametric 4+0.07*cos(u), 10.3063+0.14*sin(u) u 0..tau color #ffd479 width 3
parametric 5+0.07*cos(u), 11.5227+0.14*sin(u) u 0..tau color #ffd479 width 3
parametric 6+0.07*cos(u), 12.6286+0.14*sin(u) u 0..tau color #ffd479 width 3
parametric 7+0.07*cos(u), 13.6499+0.14*sin(u) u 0..tau color #ffd479 width 3
parametric 8+0.07*cos(u), 14.6037+0.14*sin(u) u 0..tau color #ffd479 width 3
label "gold: log10 of the coefficient of q^n in j - 744" at 0.03 0.94
label "blue: asymptotic exp(4 pi sqrt n) / (sqrt 2 n^(3/4))" at 0.03 0.89
label "n = 1: 196884 = 196883 + 1" at 0.03 0.84
label "n = 2: 21493760 = 21296876 + 196883 + 1" at 0.03 0.79
label "n = 3: 864299970 = 842609326 + 21296876 + 2*196883 + 2*1" at 0.03 0.74
label "the Monster irrep dimensions 1, 196883, 21296876, 842609326 are the building blocks" at 0.03 0.69
caption "the coefficients grow like exp(4 pi sqrt n)" from 0 to 5
caption "each one splits into Monster irreducible dimensions" from 5 to 10
title "monstrous moonshine" subtitle "j - 744 = q^-1 + 196884 q + 21493760 q^2 + ..." from 0 to 2.5
```

---

## 4. ζ domain colouring

ζ from Euler–Maclaurin: sum to N = 20, plus the integral term and two corrections. Hue is arg ζ and the banding is log |ζ|.
The camera starts near the real axis (pole at 1, trivial zeros at −2 and −4) and climbs to the first zero at 1/2 + 14.1347i.

```
scene 960x540 fps 30 duration 12
background #060912
view x -4..5 y -2.5..2.5
shader {
  float sg = p.x; float tt = p.y;
  float sr = 0.; float si = 0.;
  for (float nn = 1.; nn < 20.; nn++) {
    float lg = log(nn); float mm = exp(-sg*lg);
    sr += mm*cos(tt*lg); si -= mm*sin(tt*lg);
  }
  float l20 = log(20.); float m20 = exp(-sg*l20);
  float Ar = m20*cos(tt*l20); float Br = -m20*sin(tt*l20);
  float uu = sg-1.; float dd = uu*uu+tt*tt;
  float xr = 20.*Ar; float xi = 20.*Br;
  sr += (xr*uu + xi*tt)/dd; si += (xi*uu - xr*tt)/dd;
  sr += Ar/2.; si += Br/2.;
  sr += (sg*Ar - tt*Br)/240.; si += (sg*Br + tt*Ar)/240.;
  float qr = (sg*sg+sg-tt*tt)*(sg+2.) - (2.*sg*tt+tt)*tt;
  float qi = (sg*sg+sg-tt*tt)*tt + (2.*sg*tt+tt)*(sg+2.);
  sr -= (qr*Ar - qi*Br)/5760000.; si -= (qr*Br + qi*Ar)/5760000.;
  float hh = atan2(si, sr)/6.2832 + .5;
  float br = .45 + .55*fract(1.5*log(length(vec2(sr, si)) + 1e-9));
  o = (vec3(.5) + .5*cos(6.2832*(hh + vec3(0., .3333, .6667))))*br;
} res 240
key 0 camy 0
key 4 camy 0
key 11 camy 14.1347 ease inOut
parametric 0.5, u u -40..40 color #ffffff width 2
parametric 1+0.08*cos(u), 0.08*sin(u) u 0..tau color #ff7272 width 3
parametric -2+0.08*cos(u), 0.08*sin(u) u 0..tau color #72ffa8 width 3
parametric -4+0.08*cos(u), 0.08*sin(u) u 0..tau color #72ffa8 width 3
parametric 0.5+0.08*cos(u), 14.1347+0.08*sin(u) u 0..tau color #ffd479 width 3
parametric 0.5+0.08*cos(u), 21.022+0.08*sin(u) u 0..tau color #ffd479 width 3
label "red: pole at s = 1" at 0.03 0.94
label "green: trivial zeros at -2, -4" at 0.03 0.89
label "gold: first nontrivial zeros on Re s = 1/2 (white line)" at 0.03 0.84
caption "zeta(s) over the plane: hue is the phase, bands are the size" from 0 to 4
caption "climb the critical line to the first zero at 1/2 + 14.1347 i" from 4 to 12
title "domain colouring of zeta" subtitle "Euler-Maclaurin, N = 20" from 0 to 2.5
```

Check first: if the shader fails, shorten it to the `for` loop alone (Dirichlet sum, valid for Re s > 1). If the picture does not follow the camera, drop the two `key` lines and set `view x -4..5 y 11.6..16.7` for the zero.

---

## 5. Euler product truncation

Partial products over primes p ≤ X for ζ(2) = π²/6 and ζ(3) = 1.2020569…, with relative error on a log10 scale.
The grey line is the prime tail estimate 1/(X ln X).

```
scene 960x540 fps 30 duration 12
background #060912

script {
  return (function (hs) {
    var S = (hs.width > 0) ? hs.width / 960 : 1, H = String.fromCharCode(35);
    var out = [], t = hs.t;
    function L(a, b, c, d, col, w) { out.push(hs.line(a * S, b * S, c * S, d * S, { stroke: col, width: Math.max(1, w * S) })); }
    function T(s, x, y, col, sz) { out.push(hs.text(s, x * S, y * S, { fill: col, size: Math.max(6, sz * S) })); }
    function D(x, y, r, col) { out.push(hs.circle(x * S, y * S, r * S, { fill: col })); }
    var BLUE = H + "7ad7ff", GOLD = H + "ffd479", GREY = H + "6b7390", TXT = H + "cfd8f0", FR = H + "3a4a70", GREEN = H + "72ffa8";
    var P = [], n, k, m, N = 300, sv = [];
    for (n = 2; n <= N; n++) { sv[n] = true; }
    for (n = 2; n <= N; n++) { if (sv[n]) { P.push(n); for (m = n * n; m <= N; m += n) { sv[m] = false; } } }
    var Z2 = Math.PI * Math.PI / 6, Z3 = 1.2020569031595942;
    var p2 = 1, p3 = 1, e2 = [], e3 = [], tl = [];
    for (k = 0; k < P.length; k++) {
      p2 /= (1 - Math.pow(P[k], -2)); p3 /= (1 - Math.pow(P[k], -3));
      e2.push(Math.log(Math.abs(p2 - Z2) / Z2) / Math.LN10);
      e3.push(Math.log(Math.abs(p3 - Z3) / Z3) / Math.LN10);
      tl.push(Math.log(1 / (P[k] * Math.log(P[k])) / Z2) / Math.LN10);
    }
    var X0 = 80, X1 = 900, Y0 = 110, Y1 = 470, ymin = -7, ymax = 0;
    var px = function (i) { return X0 + (X1 - X0) * i / (P.length - 1); };
    var py = function (v) { return Y1 - (Y1 - Y0) * (v - ymin) / (ymax - ymin); };
    T("Euler product: product over p <= X of 1/(1 - p^-s), error against the true value", 30, 36, TXT, 17);
    L(X0, Y0, X0, Y1, FR, 2); L(X0, Y1, X1, Y1, FR, 2);
    for (k = ymin; k <= ymax; k++) { L(X0, py(k), X1, py(k), FR, 1); T("1e" + k, 36, py(k) + 4, GREY, 11); }
    T("number of primes used (X grows to 293)", 380, 495, GREY, 12);
    var shown = Math.floor(Math.min(1, Math.max(0, (t - 1) / 9)) * (P.length - 1));
    for (k = 1; k <= shown; k++) {
      L(px(k - 1), py(tl[k - 1]), px(k), py(tl[k]), GREY, 1);
      L(px(k - 1), py(e2[k - 1]), px(k), py(e2[k]), BLUE, 2.5);
      L(px(k - 1), py(Math.max(e3[k - 1], ymin)), px(k), py(Math.max(e3[k], ymin)), GOLD, 2.5);
    }
    D(px(shown), py(e2[shown]), 5, BLUE); D(px(shown), py(Math.max(e3[shown], ymin)), 5, GOLD);
    T("blue: s = 2 (target pi^2/6)", 560, 140, BLUE, 13);
    T("gold: s = 3 (target 1.20206)", 560, 160, GOLD, 13);
    T("grey: tail estimate 1/(X ln X)", 560, 180, GREY, 13);
    T("largest prime so far: " + P[shown], 560, 210, TXT, 13);
    T("rel. error at s = 2: " + Math.pow(10, e2[shown]).toExponential(2), 560, 230, TXT, 13);
    return out;
  })(hs);
}
```

---

## 6. Hecke structure of Δ

τ(n) is computed live from q∏(1−qⁿ)²⁴. Bars show τ(p)/p^(11/2) for primes p ≤ 63 against the Deligne bound ±2.
The check lines test the Hecke relations T₂Δ = τ(2)Δ and multiplicativity τ(6) = τ(2)τ(3).

```
scene 960x540 fps 30 duration 12
background #060912

script {
  return (function (hs) {
    var S = (hs.width > 0) ? hs.width / 960 : 1, H = String.fromCharCode(35);
    var out = [], t = hs.t;
    function L(a, b, c, d, col, w) { out.push(hs.line(a * S, b * S, c * S, d * S, { stroke: col, width: Math.max(1, w * S) })); }
    function T(s, x, y, col, sz) { out.push(hs.text(s, x * S, y * S, { fill: col, size: Math.max(6, sz * S) })); }
    function R(x, y, w, h, col) { out.push(hs.rect(x * S, y * S, w * S, h * S, { fill: col })); }
    var BLUE = H + "7ad7ff", GOLD = H + "ffd479", GREY = H + "6b7390", TXT = H + "cfd8f0", FR = H + "3a4a70", GREEN = H + "72ffa8", RED = H + "ff7272";
    var NM = 64, c = [], i, j, n, m;
    for (i = 0; i < NM; i++) { c[i] = 0; } c[0] = 1;
    for (n = 1; n < NM; n++) { for (j = 0; j < 24; j++) { for (m = NM - 1; m >= n; m--) { c[m] -= c[m - n]; } } }
    var tau = function (k) { return c[k - 1]; };
    var P = [], sv = [];
    for (n = 2; n <= NM - 1; n++) { sv[n] = true; }
    for (n = 2; n <= NM - 1; n++) { if (sv[n]) { P.push(n); for (m = n * n; m <= NM - 1; m += n) { sv[m] = false; } } }
    var X0 = 80, X1 = 900, Y0 = 110, Y1 = 400, ym = 2.4;
    var py = function (v) { return (Y0 + Y1) / 2 - (Y1 - Y0) / 2 * v / ym; };
    T("Delta = q * prod (1 - q^n)^24:  Hecke eigenform, tau(n) = coefficient of q^n", 30, 36, TXT, 17);
    L(X0, py(2), X1, py(2), RED, 1.5); L(X0, py(-2), X1, py(-2), RED, 1.5); L(X0, py(0), X1, py(0), FR, 1);
    T("+2  Deligne bound", 90, py(2) - 6, RED, 11); T("-2", 90, py(-2) + 14, RED, 11);
    var shown = Math.floor(Math.min(1, Math.max(0, (t - 1) / 8)) * P.length), k;
    for (k = 0; k < shown; k++) {
      var v = tau(P[k]) / Math.pow(P[k], 5.5), x = X0 + 14 + k * (X1 - X0 - 28) / (P.length - 1);
      R(x - 7, Math.min(py(v), py(0)), 14, Math.abs(py(v) - py(0)), Math.abs(v) > 2 ? RED : BLUE);
      T(String(P[k]), x - 7, Y1 + 18, GREY, 10);
    }
    T("bars: tau(p) / p^(11/2) for primes p", 30, 430, BLUE, 12);
    var t2 = tau(2), t3 = tau(3), t4 = tau(4), t6 = tau(6);
    T("tau(2) = " + t2 + ",  tau(3) = " + t3 + ",  tau(6) = " + t6 + ",  tau(2)*tau(3) = " + (t2 * t3) + (t2 * t3 === t6 ? "   multiplicative" : "   MISMATCH"), 30, 456, GREEN, 12);
    T("T2 on coefficient 2:  tau(4) + 2^11 tau(1) = " + t4 + " + 2048 = " + (t4 + 2048) + ",  tau(2)^2 = " + (t2 * t2) + ((t4 + 2048) === t2 * t2 ? "   eigenvalue relation holds" : "   MISMATCH"), 30, 476, GOLD, 12);
    T("L(Delta, s) = sum tau(n) n^-s = prod 1 / (1 - tau(p) p^-s + p^(11-2s))", 30, 500, TXT, 12);
    return out;
  })(hs);
}
```

---

## 7. ℍ and its reflection, with φ(τ) = 2τ

The upper half-plane shows j. The lower half-plane shows the reflected function conj(j(conj z)). The real axis is the natural boundary of j, and truncating the series near it makes noise.
The noise is an artefact of the truncation, but the boundary is real. The gold arrow is the coordinate map φ(τ) = 2τ.

```
scene 960x540 fps 30 duration 10
background #060912
view x -4.2..4.2 y -2.4..2.4
complex on
function q(z) = exp(2*pi*i*z)
function E4(z) = 1+240*(q(z)+9*q(z)^2+28*q(z)^3+73*q(z)^4)
function D(z) = q(z)*(1-q(z))^24*(1-q(z)^2)^24*(1-q(z)^3)^24
heat sign(y)*arg(E4(x+i*sqrt(y*y+0.0001))^3/D(x+i*sqrt(y*y+0.0001))) palette aurora res 300
parametric u, 0 u -4.2..4.2 color #ffffff width 3
parametric 0.05*cos(u), 1+0.05*sin(u) u 0..tau color #ffd479 width 3
parametric 0.05*cos(u), 2+0.05*sin(u) u 0..tau color #ffd479 width 3
parametric 0, 1+0.5*u u 0..1.8 color #ffd479 width 2
label "upper half-plane H: j(tau)" at 0.03 0.94
label "lower half-plane: the reflection conj(j(conj z))" at 0.03 0.06
label "white line: the real axis, a natural boundary of j" at 0.03 0.50
label "gold: tau = i  ->  2 tau = 2i  (the map phi, just a relabeling)" at 0.03 0.88
caption "reflecting H gives a mirror image on the other side, not a continuation of j" from 0 to 5
caption "j cannot be continued across the real axis: every rational point is a cusp" from 5 to 10
title "H and its reflection" subtitle "phi(tau) = 2 tau relabels coordinates, nothing more" from 0 to 2.5
```

Check first: `sign(y)` on a complex heat expression may need parentheses. If the lower half is blank, delete the `sign(y)*` factor and use `arg(...)` only.
The series is truncated at q⁴, so below |y| ≈ 0.4 the picture is truncation noise.

---

## 8. Twist and pinch

Six rose curves, one per ring. Twist rotates each ring by a different amount, and pinch pulls the rings toward the centre.

```
scene 960x540 fps 30 duration 10
background #060912
view x -1.78..1.78 y -1..1
param twist from 0 to 1 over 0..5 ease inOut
param pinch from 0 to 1 over 5..10 ease inOut
parametric (0.9*(6/6)^(1-0.5*pinch))*cos(2*u)*cos(u+twist*0*0.4712), (0.9*(6/6)^(1-0.5*pinch))*cos(2*u)*sin(u+twist*0*0.4712) u 0..tau color #7F77DD width 2
parametric (0.9*(5/6)^(1-0.5*pinch))*cos(2*u)*cos(u+twist*1*0.4712), (0.9*(5/6)^(1-0.5*pinch))*cos(2*u)*sin(u+twist*1*0.4712) u 0..tau color #1D9E75 width 2
parametric (0.9*(4/6)^(1-0.5*pinch))*cos(2*u)*cos(u+twist*2*0.4712), (0.9*(4/6)^(1-0.5*pinch))*cos(2*u)*sin(u+twist*2*0.4712) u 0..tau color #D85A30 width 2
parametric (0.9*(3/6)^(1-0.5*pinch))*cos(2*u)*cos(u+twist*3*0.4712), (0.9*(3/6)^(1-0.5*pinch))*cos(2*u)*sin(u+twist*3*0.4712) u 0..tau color #D4537E width 2
parametric (0.9*(2/6)^(1-0.5*pinch))*cos(2*u)*cos(u+twist*4*0.4712), (0.9*(2/6)^(1-0.5*pinch))*cos(2*u)*sin(u+twist*4*0.4712) u 0..tau color #378ADD width 2
parametric (0.9*(1/6)^(1-0.5*pinch))*cos(2*u)*cos(u+twist*5*0.4712), (0.9*(1/6)^(1-0.5*pinch))*cos(2*u)*sin(u+twist*5*0.4712) u 0..tau color #ffd479 width 2
parametric 0.02*cos(u), 0.02*sin(u) u 0..tau color #ffffff width 3
label "twist = {twist}   pinch = {pinch}" at 0.03 0.94
label "the white dot is i: everything turns around it" at 0.03 0.89
caption "twist: each ring rotates by a different amount" from 0 to 5
caption "pinch: the rings are pulled inward" from 5 to 10
title "mathsalad" subtitle "no claim underneath, just something to look at" from 0 to 2.5
```
