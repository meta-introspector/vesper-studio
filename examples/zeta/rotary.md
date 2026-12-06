# Rotary dial to Earth zoning

Paste the block into the playbook pane at https://vesper.cicada71.net/, replacing what is there.
One `script` block, 54 seconds, four stages. Not run in the studio (I can only read the site); it uses only `hs.line`, `hs.rect`, `hs.circle` and `hs.text`, as your own scripts did.

| stage | seconds | what it shows |
|-------|---------|---------------|
| 1 dial | 0-16 | a rotary dial sends a 6-digit number; digit d sends d pulses (0 sends 10). The side chart counts the beats: bars per digit and the running sum |
| 2 switch bank | 16-28 | a step-by-step (Strowger-type) switch: each digit lights one of ten contacts in its level, so a number is a path through a 10-branch tree |
| 3 zoning | 28-42 | the same digits zoom into the Earth: odd digits cut longitude into ten strips, even digits cut latitude into ten strips |
| 4 compare | 42-54 | six cities as 6-digit decimal-zone numbers next to their real ITU E.164 calling codes and world zones |

What is real and what is a design:
- **Real:** a dial pulse count (digit d = d pulses, 0 = 10), Strowger's step-by-step switch (patented 1891), and the E.164 world zones in stage 4 (1 North America, 2 mostly Africa, 3 and 4 Europe, 5 South America, 6 Southeast Asia and Oceania, 7 Russia and Kazakhstan, 8 East Asia, 9 West, Central and South Asia).
- **A design, not a standard:** the decimal zoning in stages 1 to 3, where the digits interleave longitude and latitude. Its relatives are geohash, the Maidenhead locator and Open Location Codes. It is metric (a fixed grid), while E.164 zones are political, which is exactly the contrast stage 4 shows.
- **No coastlines:** the playbook has no map data, so the Earth is a lat/lon graticule with six reference cities as anchors.

```
scene 960x540 fps 30 duration 54
background #060912
view x -2.6..2.6 y -2..2

script {
  return (function (hs) {
    var S = (hs.width && hs.width > 0) ? hs.width / 960 : 1;
    var HC = String.fromCharCode(35);
    var C = function (h) { return HC + h; };
    var BLUE = C("7ad7ff"), GOLD = C("ffd479"), GREEN = C("72ffa8"), RED = C("ff7272"), TXT = C("cfd8f0");
    var GREY = C("6b7390"), FR = C("3a4a70"), WH = C("ffffff"), DIM = C("2a3350"), PUR = C("c58cff"), TINT = C("152a45");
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
    var rc = function (x, y, w, h, col) { if (w > 0 && h > 0) { out.push(hs.rect((OX + x) * S, (OY + y) * S, w * S, h * S, { fill: col })); } };
    var bx = function (x, y, w, h, col, wd) { ln(x, y, x + w, y, col, wd); ln(x + w, y, x + w, y + h, col, wd); ln(x + w, y + h, x, y + h, col, wd); ln(x, y + h, x, y, col, wd); };
    var ring = function (cx, cy, r, col, w) {
      var k, a1, a2;
      for (k = 0; k < 48; k++) {
        a1 = k * 2 * PI / 48; a2 = (k + 1) * 2 * PI / 48;
        ln(cx + r * Math.cos(a1), cy + r * Math.sin(a1), cx + r * Math.cos(a2), cy + r * Math.sin(a2), col, w);
      }
    };
    var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var sm = function (a) { a = clamp(a, 0, 1); return a * a * (3 - 2 * a); };
    var lerp = function (a, b, f) { return a + (b - a) * f; };

    /* ---- the zoning scheme: odd digits cut longitude into 10, even digits cut latitude into 10 ---- */
    var geoDigits = function (lon, lat, n) {
      var x = (lon + 180) / 360, y = (lat + 90) / 180, ds = [], k, v;
      for (k = 0; k < n; k++) {
        if (k % 2 === 0) { x *= 10; v = Math.min(9, Math.floor(x)); x -= v; } else { y *= 10; v = Math.min(9, Math.floor(y)); y -= v; }
        ds.push(v);
      }
      return ds;
    };
    var region = function (ds, k) {
      var r = { lon0: -180, lon1: 180, lat0: -90, lat1: 90 }, i, w;
      for (i = 0; i < k; i++) {
        if (i % 2 === 0) { w = (r.lon1 - r.lon0) / 10; r.lon0 += ds[i] * w; r.lon1 = r.lon0 + w; }
        else { w = (r.lat1 - r.lat0) / 10; r.lat0 += ds[i] * w; r.lat1 = r.lat0 + w; }
      }
      return r;
    };
    var CITIES = [
      ["New York", 40.7128, -74.006, "1", "North American plan"],
      ["London", 51.5074, -0.1278, "44", "Europe"],
      ["Tokyo", 35.6762, 139.6503, "81", "East Asia"],
      ["Sydney", -33.8688, 151.2093, "61", "SE Asia and Oceania"],
      ["Cape Town", -33.9249, 18.4241, "27", "mostly Africa"],
      ["Sao Paulo", -23.5505, -46.6333, "55", "South America"]
    ];
    var LON = CITIES[1][2], LAT = CITIES[1][1], DS = geoDigits(LON, LAT, 6);

    var ST = [0, 16, 28, 42, 54];
    var stg = t < ST[1] ? 0 : (t < ST[2] ? 1 : (t < ST[3] ? 2 : 3));
    var tl = t - ST[stg], u = tl / (ST[stg + 1] - ST[stg]);
    var NAMES = ["1  the dial counts beats", "2  the switch bank: a number is a path", "3  the digits zoom into the Earth", "4  metric zones against political zones"];
    var CAPS = [
      "digit d sends d pulses (0 sends 10); the chart counts every beat and the running sum",
      "each digit lights one of ten contacts in its level: ten branches per level, six levels",
      "odd digits cut longitude into ten strips, even digits cut latitude into ten strips",
      "decimal zoning is a metric grid (a design); E.164 calling codes are political zones (real)"
    ];
    var i, j;
    out.push(hs.text(NAMES[stg], 24 * S, 34 * S, { fill: TXT, size: Math.max(6, 20 * S) }));
    out.push(hs.text(CAPS[stg], 24 * S, 58 * S, { fill: GREY, size: Math.max(6, 13 * S) }));
    out.push(hs.rect(20 * S, 530 * S, 920 * S, 4 * S, { fill: DIM }));
    out.push(hs.rect(20 * S, 530 * S, 920 * S * clamp(t / 54, 0, 1), 4 * S, { fill: GREEN }));
    bx(-10, -10, W + 20, HH + 20, FR, 2);

    var dp = function (d) { return d === 0 ? 10 : d; };

    if (stg === 0) {
      var OUT = 0.7, PG = 0.18, GAP = 0.5, tt = tl - 0.5, start = [], k0, acc = 0;
      for (k0 = 0; k0 < DS.length; k0++) { start.push(acc); acc += OUT + dp(DS[k0]) * PG + GAP; }
      var cur = -1, rot = 0, pulsesSoFar = 0, lit = false, doneDigits = 0, curPulses = 0;
      for (k0 = 0; k0 < DS.length; k0++) {
        var n0 = dp(DS[k0]), s0 = start[k0], tRet = s0 + OUT, tEnd = tRet + n0 * PG, kk;
        if (tt >= tEnd) { pulsesSoFar += n0; doneDigits++; }
        else if (tt >= s0) {
          cur = k0;
          if (tt < tRet) { rot = 30 * n0 * sm((tt - s0) / OUT); }
          else {
            rot = 30 * n0 * (1 - (tt - tRet) / (n0 * PG));
            for (kk = 1; kk <= n0; kk++) {
              if (tRet + kk * PG <= tt) { curPulses++; }
              if (tt - (tRet + kk * PG) >= 0 && tt - (tRet + kk * PG) < 0.07) { lit = true; }
            }
            pulsesSoFar += curPulses;
          }
        }
      }
      var total = 0; for (k0 = 0; k0 < DS.length; k0++) { total += dp(DS[k0]); }
      var cx = 170, cy = 205, R = 150, rr = rot * PI / 180;
      ring(cx, cy, R, GREY, 2); ring(cx, cy, 52, GREY, 1.5);
      for (j = 1; j <= 10; j++) {
        var A = (60 - 30 * j) * PI / 180;
        tx(String(j % 10), cx + 118 * Math.cos(A), cy + 118 * Math.sin(A) + 6, DIM, 18, "c");
        var A2 = A + rr;
        ring(cx + 118 * Math.cos(A2), cy + 118 * Math.sin(A2), 17, j === (cur >= 0 ? dp(DS[cur]) : -1) ? GOLD : BLUE, 2);
      }
      var fs = 60 * PI / 180;
      ln(cx + 132 * Math.cos(fs), cy + 132 * Math.sin(fs), cx + 172 * Math.cos(fs), cy + 172 * Math.sin(fs), WH, 4);
      dot(cx + 190 * Math.cos(fs - 0.5), cy + 190 * Math.sin(fs - 0.5), 8, lit ? GREEN : DIM);
      tx("pulse", cx + 190 * Math.cos(fs - 0.5) + 14, cy + 190 * Math.sin(fs - 0.5) + 5, lit ? GREEN : GREY, 13);
      var shown = ""; for (k0 = 0; k0 < doneDigits; k0++) { shown += DS[k0] + " "; }
      if (cur >= 0) { shown += DS[cur]; }
      tx("dialled for London: " + shown, 20, 392, WH, 16);
      tx("target: " + DS.join(" "), 20, 414, GREY, 13);
      var cxb = 600, cwb = 280;
      bx(cxb - 20, 0, cwb + 40, 410, FR, 1);
      tx("pulses per digit", cxb + cwb / 2, 16, TXT, 14, "c");
      for (k0 = 0; k0 < DS.length; k0++) {
        var barv = k0 < doneDigits ? dp(DS[k0]) : (k0 === cur ? curPulses : 0), bxx = cxb + k0 * 46 + 10;
        rc(bxx, 160 - barv * 12, 32, barv * 12, k0 === cur ? GOLD : BLUE);
        tx(String(DS[k0]), bxx + 16, 178, GREY, 13, "c");
      }
      ln(cxb, 160, cxb + cwb, 160, GREY, 1);
      tx("running sum of beats", cxb + cwb / 2, 214, TXT, 14, "c");
      bx(cxb, 228, cwb, 150, GREY, 1);
      tx(String(total), cxb - 6, 236, GREY, 11, "r"); tx("0", cxb - 6, 378, GREY, 11, "r");
      var sx = cxb, sy = 378, run = 0;
      for (k0 = 0; k0 < DS.length; k0++) {
        var nn = dp(DS[k0]), got = k0 < doneDigits ? nn : (k0 === cur ? curPulses : 0), nx = cxb + cwb * (k0 + 1) / DS.length;
        var ny = 378 - 150 * (run + got) / total;
        if (got > 0 || k0 < doneDigits) { ln(sx, sy, nx, ny, GREEN, 2.5); sx = nx; sy = ny; }
        run += k0 < doneDigits ? nn : 0;
      }
      tx("beats so far " + pulsesSoFar + " of " + total, cxb + cwb / 2, 400, WH, 14, "c");
    } else if (stg === 1) {
      var lev = Math.min(6, Math.floor(u * 7) + 1), px0 = null, py0 = null;
      for (i = 0; i < 6; i++) {
        var ry = 30 + i * 58;
        tx("level " + (i + 1), 20, ry + 6, GREY, 14);
        for (j = 0; j < 10; j++) {
          var cx2 = 150 + j * 68, on = i < lev && DS[i] === j;
          dot(cx2, ry, on ? 9 : 5, on ? GOLD : (i < lev ? BLUE : DIM));
          tx(String(j), cx2, ry + 26, i < lev ? GREY : DIM, 11, "c");
        }
        if (i < lev) {
          var nx2 = 150 + DS[i] * 68;
          if (px0 !== null) { ln(px0, py0, nx2, ry, GOLD, 2.5); }
          px0 = nx2; py0 = ry;
          tx("digit " + DS[i] + (DS[i] === 0 ? " = 10 pulses" : " = " + DS[i] + " pulses"), 780, ry + 5, GOLD, 14);
        }
      }
      tx("a Strowger-type switch steps the selector up d rungs, then the next digit works the next level", 20, 396, GREY, 13);
      tx("6 levels of 10 contacts: 10^6 = 1,000,000 distinct paths, one per cell of the decimal zoning", 20, 414, GREY, 13);
    } else if (stg === 2) {
      var kz = Math.min(5, Math.floor(u * 6)), f = u * 6 - kz, r0 = region(DS, kz), r1 = region(DS, kz + 1);
      var g = f < 0.4 ? 0 : sm((f - 0.4) / 0.6), w0 = lerp(r0.lon0, r1.lon0, g), w1 = lerp(r0.lon1, r1.lon1, g), l0 = lerp(r0.lat0, r1.lat0, g), l1 = lerp(r0.lat1, r1.lat1, g);
      var PL = 20, PT = 40, PW = 860, PH = 310;
      var mx = function (lo) { return PL + (lo - w0) / (w1 - w0) * PW; }, my = function (la) { return PT + PH - (la - l0) / (l1 - l0) * PH; };
      var cl = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
      var lonSplit = (kz % 2 === 0), step, ch = DS[kz];
      if (lonSplit) {
        step = (r0.lon1 - r0.lon0) / 10;
        rc(cl(mx(r0.lon0 + ch * step), PL, PL + PW), PT, cl(mx(r0.lon0 + (ch + 1) * step), PL, PL + PW) - cl(mx(r0.lon0 + ch * step), PL, PL + PW), PH, f > 0.2 ? TINT : C("060912"));
        for (j = 0; j <= 10; j++) { var xv = mx(r0.lon0 + j * step); if (xv >= PL && xv <= PL + PW) { ln(xv, PT, xv, PT + PH, j % 10 === 0 ? GREY : FR, 1); } }
        for (j = 0; j < 10; j++) { var xc = mx(r0.lon0 + (j + 0.5) * step); if (xc > PL + 6 && xc < PL + PW - 6) { tx(String(j), xc, PT + 20, j === ch ? GOLD : GREY, 16, "c"); } }
      } else {
        step = (r0.lat1 - r0.lat0) / 10;
        var ya = cl(my(r0.lat0 + (ch + 1) * step), PT, PT + PH), yb = cl(my(r0.lat0 + ch * step), PT, PT + PH);
        rc(PL, ya, PW, yb - ya, f > 0.2 ? TINT : C("060912"));
        for (j = 0; j <= 10; j++) { var yv = my(r0.lat0 + j * step); if (yv >= PT && yv <= PT + PH) { ln(PL, yv, PL + PW, yv, j % 10 === 0 ? GREY : FR, 1); } }
        for (j = 0; j < 10; j++) { var yc = my(r0.lat0 + (j + 0.5) * step); if (yc > PT + 8 && yc < PT + PH - 8) { tx(String(j), PL + 14, yc + 6, j === ch ? GOLD : GREY, 16, "c"); } }
      }
      bx(PL, PT, PW, PH, WH, 1.5);
      var dx = mx(LON), dy = my(LAT);
      if (dx > PL && dx < PL + PW && dy > PT && dy < PT + PH) { dot(dx, dy, 6, RED); tx("London", dx + 10, dy + 5, RED, 14); }
      var got = ""; for (i = 0; i <= kz && i < 6; i++) { got += DS[i] + " "; }
      tx("digits chosen so far: " + got, 20, 28, WH, 16);
      var wdeg = r1.lon1 - r1.lon0, hdeg = r1.lat1 - r1.lat0;
      tx("after digit " + (kz + 1) + ": cell is " + (wdeg >= 1 ? wdeg.toFixed(0) : wdeg.toFixed(2)) + " deg of longitude by " + (hdeg >= 1 ? hdeg.toFixed(0) : hdeg.toFixed(2)) + " deg of latitude (about " + Math.round(hdeg * 111) + " km tall)", 20, 380, GREEN, 14);
      tx("digit " + (kz + 1) + " cuts " + (lonSplit ? "longitude" : "latitude") + " into ten strips and keeps strip " + ch, 20, 402, GREY, 13);
    } else {
      var rows = Math.min(6, Math.floor(u * 8) + 1);
      tx("city", 20, 24, GREY, 14); tx("decimal zone (6 digits)", 190, 24, BLUE, 14); tx("E.164 code", 420, 24, GOLD, 14); tx("world zone", 560, 24, GOLD, 14);
      for (i = 0; i < rows; i++) {
        var c3 = CITIES[i], d6 = geoDigits(c3[2], c3[1], 6), yy = 62 + i * 46;
        tx(c3[0], 20, yy, WH, 17);
        tx(d6.join(" "), 190, yy, BLUE, 17);
        tx("+" + c3[3], 420, yy, GOLD, 17);
        tx("zone " + c3[3].charAt(0) + ": " + c3[4], 560, yy, GOLD, 15);
      }
      tx("the decimal numbers are just the coordinates in digit form: nearby points share a prefix", 20, 360, TXT, 14);
      tx("E.164 zones follow history, not a grid: Europe takes two zones (3 and 4), all of North America takes one", 20, 384, GREY, 13);
      tx("decimal zoning is a design here, not a standard; geohash and Open Location Codes are its real relatives", 20, 406, GREY, 13);
    }
    return out;
  })(hs);
}
```
