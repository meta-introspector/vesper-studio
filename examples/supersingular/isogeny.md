
# Growing Isogeny Graph: every intermediate n = 2..72

Your original graph stepped through 16 primes. This version steps through **every n from 2 to 72**, so the 51 composites and the 5 primes the original skipped (43, 53, 61, 67, plus the hollow 37) now appear as their own layers between the primes you already had.

## Modelling choices (mine, please check)

Your original data only defines layers for primes. These are the rules I used for everything else, so change them if you have real structure for composites:

- **Supersingular primes (2, 3, 5, ..., 71):** exactly your original layers, unchanged. They still feed the `/ 42` counter.
- **p = 37:** your original hollow layer, still not counted.
- **Other non-supersingular primes (43, 53, 61, 67):** a hollow, red copy of the previous supersingular prime's layer (outside F_p). Not counted.
- **Composites and prime powers:** the node set is the union of the prime factors' node sets. Edge multiplicities are summed, each multiplied by the prime's exponent and capped at 4. When a composite has two or more distinct primes, a white cross-link joins each factor's first vertex to the next factor's first vertex, so you can see the primes interacting. Composites add no new vertices, so the 42 total is unchanged.
- **Readout:** the graph panel shows `n`, its factorization and its sqrt, cube root and 4th root.

## What changed visually

- **Timing:** primes get 1.7 s and composites 0.6 s, so the whole run takes about 66 s (`duration 70`).
- **History:** faint edges are now the union of all past layers (one curve per vertex pair, slightly brighter the more often it was used) instead of one stacked copy per prime.
- **Log column:** a scrolling window of the latest 26 steps, newest on top.
- **Right column:** a 12 x 6 grid of all n (big square = prime, small square = composite, white outline = current n, coloured by smallest prime), above the same 42-vertex stacked counter.
- **Layout safety:** the panel clipping and static borders from last time are kept. The scale shim now falls back to 1 if `hs.width` is missing. If your original rendered correctly with no shim, set `S0 = 1`.

## Full script

```
scene 960x540 fps 30 duration 70
background #060912
view x -2.6..2.6 y -2..2

script {
    return (function (hs0) {
      var DEBUG = false;   /* true draws a red canvas-edge box */
      var NMAX = 72;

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
      var COLS = [C("7ad7ff"), C("72ffa8"), C("ff9ec4"), C("d4ff72"), C("2ec4b6"), C("9aa7ff")];
      var GOLD = C("ffd479"), RED = C("ff7272"), PUR = C("c58cff");
      var DIM = C("2a3350"), GREY = C("6b7390"), WH = C("ffffff"), TXT = C("cfd8f0"), FR = C("3a4a70"), CUR = C("8a97c0");
      var colorOf = function (code) { return code < 6 ? COLS[code] : (code === 6 ? GOLD : (code === 7 ? RED : PUR)); };
      var PIDX = { 2: 0, 3: 1, 5: 2, 7: 3, 11: 4, 13: 5 };
      var pColor = function (p) { return PIDX[p] !== undefined ? COLS[PIDX[p]] : GOLD; };
      var out = [];
      var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
      var estW = function (s, sz) { return String(s).length * sz * 0.64; };

      /* ---- number theory helpers ---- */
      var fac = function (n) {
        var f = [], d = 2;
        while (n > 1) {
          if (d * d > n) { f.push([n, 1]); break; }
          var e = 0;
          while (n % d === 0) { n = n / d; e++; }
          if (e) { f.push([d, e]); }
          d++;
        }
        return f;
      };
      var fstr = function (f) {
        var s = [];
        for (var i = 0; i < f.length; i++) { s.push(f[i][1] > 1 ? f[i][0] + "^" + f[i][1] : String(f[i][0])); }
        return s.join("*");
      };

      /* ---- STATIC BORDERS (literal numbers, drawn first so content sits on top) ---- */
      var bx = function (x, y, w, h, c, wd) {
        out.push(hs.line(x, y, x + w, y, { stroke: c, width: wd }));
        out.push(hs.line(x + w, y, x + w, y + h, { stroke: c, width: wd }));
        out.push(hs.line(x + w, y + h, x, y + h, { stroke: c, width: wd }));
        out.push(hs.line(x, y + h, x, y, { stroke: c, width: wd }));
      };
      if (DEBUG) { bx(2, 2, 956, 536, RED, 4); }
      bx(20, 48, 920, 472, FR, 3);
      bx(34, 96, 420, 416, FR, 2);
      bx(466, 96, 202, 416, FR, 2);
      bx(680, 96, 250, 416, FR, 2);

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
        P.ring = function (cx, cy, r, c, wd) {
          for (var s = 0; s < 12; s++) {
            var a1 = s * Math.PI / 6, a2 = (s + 1) * Math.PI / 6;
            P.seg(cx + r * Math.cos(a1), cy + r * Math.sin(a1), cx + r * Math.cos(a2), cy + r * Math.sin(a2), c, wd);
          }
        };
        P.curve = function (x1, y1, x2, y2, bend, c, wd) {
          var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
          var len = Math.sqrt(dx * dx + dy * dy) || 1, nx0 = -dy / len * bend, ny0 = dx / len * bend;
          var px = x1, py = y1;
          for (var s = 1; s <= 12; s++) {
            var t = s / 12, it = 1 - t;
            var ax = it * it * x1 + 2 * it * t * (mx + nx0) + t * t * x2;
            var ay = it * it * y1 + 2 * it * t * (my + ny0) + t * t * y2;
            P.seg(px, py, ax, ay, c, wd); px = ax; py = ay;
          }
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

      var GP = panel(34, 96, 420, 416, 10);   /* graph */
      var LP = panel(466, 96, 202, 416, 8);   /* log */
      var CP = panel(680, 96, 250, 416, 10);  /* grid + counter */
      var GS = clamp(Math.min(GP.iw, GP.ih) / 380, 0.8, 1.3);

      /* ---- fixed node positions as fractions of the graph panel ---- */
      var NODE_UV = {
        8: [0.50, 0.15], 7: [0.18, 0.33], 6: [0.82, 0.33], 0: [0.50, 0.50],
        1: [0.15, 0.67], 2: [0.85, 0.67], 3: [0.30, 0.86], 4: [0.70, 0.86]
      };
      var NODE_LABEL = { 8: "seed (j=0=1728)", 7: "j = 0", 6: "j = 1728", 0: "block 1", 1: "block 2", 2: "block 3", 3: "block 4", 4: "block 5" };
      var nx = function (code) { return NODE_UV[code][0] * GP.iw; };
      var ny = function (code) { return NODE_UV[code][1] * GP.ih; };

      /* ---- original prime data (edges are [nodeIndex, nodeIndex, multiplicity]) ---- */
      var G = [
        {p:2,monster:true,nodes:[[8,false]],edges:[[0,0,4]],info:"seed vertex, l=3: 4 loops"},
        {p:3,monster:true,nodes:[[8,false]],edges:[[0,0,3]],info:"seed reused, l=2: 3 loops"},
        {p:5,monster:true,nodes:[[7,false]],edges:[[0,0,3]],info:"spawns j=0 (red)"},
        {p:7,monster:true,nodes:[[6,false]],edges:[[0,0,3]],info:"spawns j=1728 (gold)"},
        {p:11,monster:true,nodes:[[6,false],[7,false]],edges:[[0,0,1],[0,1,3]],info:"connects gold + red"},
        {p:13,monster:true,nodes:[[0,false]],edges:[[0,0,3]],info:"spawns block 1 (blue)"},
        {p:17,monster:true,nodes:[[0,false],[7,false]],edges:[[0,0,2],[0,1,3]],info:"reuses blue + red"},
        {p:19,monster:true,nodes:[[0,false],[6,false]],edges:[[0,0,2],[0,1,2],[1,1,1]],info:"reuses blue + gold"},
        {p:23,monster:true,nodes:[[0,false],[6,false],[7,false]],edges:[[0,0,1],[0,1,2],[0,2,3],[1,1,1]],info:"triangle: blue, gold, red"},
        {p:29,monster:true,nodes:[[0,false],[1,false],[7,false]],edges:[[0,1,2],[0,2,3],[1,1,1]],info:"spawns block 2 (green)"},
        {p:31,monster:true,nodes:[[0,false],[1,false],[6,false]],edges:[[0,0,1],[0,1,1],[0,2,2],[1,1,2],[2,2,1]],info:"reuses blue, green, gold"},
        {p:37,monster:false,nodes:[[0,false],[1,true],[2,true]],edges:[[0,0,1],[0,1,1],[0,2,1],[1,2,2]],info:"hollow block 3 (not in F_37)"},
        {p:41,monster:true,nodes:[[0,false],[1,false],[2,false],[7,false]],edges:[[0,2,2],[0,3,3],[1,1,2],[1,2,1]],info:"solidifies block 3 (pink)"},
        {p:47,monster:true,nodes:[[0,false],[1,false],[2,false],[6,false],[7,false]],edges:[[0,0,2],[0,1,1],[1,1,1],[1,2,1],[2,3,2],[2,4,3],[3,3,1]],info:"5-node mesh active"},
        {p:59,monster:true,nodes:[[0,false],[1,false],[2,false],[3,false],[6,false],[7,false]],edges:[[0,1,1],[0,2,1],[0,5,3],[1,3,2],[2,2,2],[3,4,2],[4,4,1]],info:"spawns block 4 (lime)"},
        {p:71,monster:true,nodes:[[0,false],[1,false],[2,false],[3,false],[4,false],[6,false],[7,false]],edges:[[0,1,1],[0,2,1],[0,5,2],[1,3,1],[1,6,3],[2,4,2],[3,3,1],[3,4,1],[5,5,1]],info:"spawns block 5 (teal) -> 42"}
      ];

      /* ---- prime layers keyed by p, with edges converted to node CODES ---- */
      var PL = {}, MONP = [];
      for (var gi = 0; gi < G.length; gi++) {
        var g0 = G[gi], es0 = [];
        for (var ei = 0; ei < g0.edges.length; ei++) {
          var e0 = g0.edges[ei];
          es0.push([g0.nodes[e0[0]][0], g0.nodes[e0[1]][0], e0[2]]);
        }
        PL[g0.p] = { nodes: g0.nodes, edges: es0, info: g0.info, monster: g0.monster };
        if (g0.monster) { MONP.push(g0.p); }
      }
      /* primes not in the data (43, 53, 61, 67): hollow copy of the previous supersingular prime */
      var pLayer = function (p) {
        if (PL[p]) { return PL[p]; }
        var base = 2;
        for (var i = 0; i < MONP.length; i++) { if (MONP[i] < p) { base = MONP[i]; } }
        var b = PL[base], nn = [];
        for (var j = 0; j < b.nodes.length; j++) { nn.push([b.nodes[j][0], true]); }
        PL[p] = { nodes: nn, edges: b.edges, info: "outside F_" + p + " (hollow, as p=" + base + ")", monster: false };
        return PL[p];
      };

      /* ---- composite / prime-power layer: merge the prime factors ---- */
      var mergeLayer = function (n, f) {
        var nodes = [], seenN = {}, emap = {}, ekeys = [], anchors = [];
        for (var i = 0; i < f.length; i++) {
          var pl = pLayer(f[i][0]);
          anchors.push(pl.nodes[0][0]);
          for (var a = 0; a < pl.nodes.length; a++) {
            var cd = pl.nodes[a][0], hl = pl.nodes[a][1];
            if (seenN[cd] === undefined) { seenN[cd] = nodes.length; nodes.push([cd, hl]); }
            else if (!hl) { nodes[seenN[cd]][1] = false; }
          }
          for (var b = 0; b < pl.edges.length; b++) {
            var ed = pl.edges[b], key = ed[0] + "-" + ed[1];
            if (emap[key] === undefined) { emap[key] = [ed[0], ed[1], 0]; ekeys.push(key); }
            emap[key][2] += ed[2] * f[i][1];
          }
        }
        var edges = [];
        for (var k = 0; k < ekeys.length; k++) {
          var m = emap[ekeys[k]];
          edges.push([m[0], m[1], Math.min(4, m[2])]);
        }
        for (var c = 0; c < anchors.length - 1; c++) {
          if (anchors[c] !== anchors[c + 1]) { edges.push([anchors[c], anchors[c + 1], 1, true]); }
        }
        return { n: n, f: f, kind: f.length === 1 ? "power" : "comp", monster: false, nodes: nodes, edges: edges,
                 info: fstr(f) + " (" + nodes.length + " nodes)" };
      };

      /* ---- one layer per n = 2..NMAX ---- */
      var LAY = [];
      for (var n = 2; n <= NMAX; n++) {
        var f = fac(n);
        if (f.length === 1 && f[0][1] === 1) {
          var pl0 = pLayer(n);
          LAY.push({ n: n, f: f, kind: "prime", monster: pl0.monster, nodes: pl0.nodes, edges: pl0.edges, info: pl0.info });
        } else {
          LAY.push(mergeLayer(n, f));
        }
      }

      /* ---- time: primes linger, composites flash by ---- */
      var T0 = 1.5, starts = [], durs = [], tt = T0;
      for (var li = 0; li < LAY.length; li++) {
        var d = LAY[li].kind === "prime" ? 1.7 : 0.6;
        starts.push(tt); durs.push(d); tt += d;
      }
      var NL = LAY.length, cur = -1;
      for (var ci = 0; ci < NL; ci++) { if (hs.t >= starts[ci]) { cur = ci; } }
      var u = cur < 0 ? 0 : clamp((hs.t - starts[cur]) / durs[cur], 0, 1);
      var shownNodes = function (k) { return k < cur ? LAY[k].nodes.length : Math.ceil(clamp(u / 0.35, 0, 1) * LAY[k].nodes.length - 1e-9); };
      var shownEdges = function (k) { return k < cur ? LAY[k].edges.length : Math.floor(clamp((u - 0.35) / 0.55, 0, 1) * LAY[k].edges.length + 1e-9); };

      /* ---- header ---- */
      out.push(hs.text("Growing Isogeny Graph: every n = 2.." + NMAX + ", primes and intermediates", 24, 28, { fill: TXT, size: 18 }));
      out.push(hs.text("primes spawn or reuse vertices; composites merge their prime factors' vertices + white cross-links; faint = history", 30, 66, { fill: GREY, size: 11 }));
      out.push(hs.text("seed purple, red j=0, gold j=1728, blue/green/pink/lime/teal = blocks of 12, hollow = outside F_p", 30, 82, { fill: GREY, size: 11 }));

      /* ---- graph panel: edge drawing helper (same curve for history and current) ---- */
      var drawEdge = function (ca, cb, mu, col, w) {
        if (ca === cb) {
          for (var q = 0; q < mu; q++) {
            var sp = (q - (mu - 1) / 2) * 12 * GS;
            GP.ring(nx(ca) + sp, ny(ca) - 17 * GS, 6 * GS, col, w);
          }
        } else {
          var lo = Math.min(ca, cb), hi = Math.max(ca, cb);
          var bend = ((((lo * 3 + hi) % 5) - 2) * 12 + 14) * GS;
          GP.curve(nx(lo), ny(lo), nx(hi), ny(hi), bend, col, w);
        }
      };

      if (cur >= 0) {
        GP.seg(GP.iw * 0.5, 0, GP.iw * 0.5, ny(8) - 22 * GS, PUR, 2);
        GP.txt("SEED", GP.iw * 0.5 + 6, 12, PUR, 10);
      }

      /* faint history: union of all earlier layers, one curve per vertex pair */
      var hist = {}, hkeys = [];
      for (var hk = 0; hk < cur; hk++) {
        var Lh = LAY[hk];
        for (var he = 0; he < Lh.edges.length; he++) {
          var eh = Lh.edges[he];
          var hlo = Math.min(eh[0], eh[1]), hhi = Math.max(eh[0], eh[1]), hkey = hlo + "-" + hhi;
          if (!hist[hkey]) { hist[hkey] = { a: hlo, b: hhi, cnt: 0, mu: 0 }; hkeys.push(hkey); }
          hist[hkey].cnt++;
          if (eh[2] > hist[hkey].mu) { hist[hkey].mu = eh[2]; }
        }
      }
      for (var hi2 = 0; hi2 < hkeys.length; hi2++) {
        var H = hist[hkeys[hi2]];
        drawEdge(H.a, H.b, H.a === H.b ? Math.min(H.mu, 4) : 1, H.cnt >= 6 ? FR : DIM, 0.8 + Math.min(1.2, H.cnt * 0.06));
      }

      /* bright edges of the current layer */
      if (cur >= 0) {
        var Lc = LAY[cur], esc = shownEdges(cur);
        for (var ce = 0; ce < esc; ce++) {
          var ec = Lc.edges[ce];
          var cross = ec.length > 3;
          var ecol = cross ? WH : ((Lc.kind === "prime" && !Lc.monster) ? RED : colorOf(ec[0]));
          drawEdge(ec[0], ec[1], ec[2], ecol, cross ? 1.6 : (1.2 + 0.7 * ec[2]));
        }
      }

      /* discovered vertices: solid wins over hollow once seen; the current layer decides what is hollow now */
      var discovered = {};
      for (var dk = 0; dk <= cur; dk++) {
        var Ld = LAY[dk], nsd = shownNodes(dk);
        for (var dv = 0; dv < nsd; dv++) {
          var dcode = Ld.nodes[dv][0], dhol = Ld.nodes[dv][1];
          if (!discovered[dcode]) { discovered[dcode] = { hollow: dhol }; }
          else if (!dhol) { discovered[dcode].hollow = false; }
          if (dk === cur) { discovered[dcode].hollow = dhol; }
        }
      }
      var activeNow = {};
      if (cur >= 0) {
        var ncur = shownNodes(cur);
        for (var an = 0; an < ncur; an++) { activeNow[LAY[cur].nodes[an][0]] = true; }
      }
      var codes = [8, 7, 6, 0, 1, 2, 3, 4];
      for (var idx = 0; idx < codes.length; idx++) {
        var cd = codes[idx];
        if (!discovered[cd]) { continue; }
        var st = discovered[cd], col = colorOf(cd), act = !!activeNow[cd];
        if (act) { GP.ring(nx(cd), ny(cd), 12 * GS, WH, 1.2); }
        if (st.hollow) { GP.ring(nx(cd), ny(cd), 7 * GS, col, 2.2); }
        else {
          GP.dot(nx(cd), ny(cd), (act ? 8 : 6) * GS, act ? col : DIM);
          if (!act) { GP.ring(nx(cd), ny(cd), 6 * GS, col, 1.5); }
        }
        GP.txt(NODE_LABEL[cd], nx(cd), ny(cd) + 24 * GS, act ? TXT : GREY, 10, true);
      }

      /* readout: n, factorization, roots */
      if (cur >= 0) {
        var Ln = LAY[cur];
        GP.txt("n = " + Ln.n + (Ln.kind === "prime" ? "  (prime)" : " = " + fstr(Ln.f)), 0, 14, WH, 12);
        GP.txt("sqrt " + Math.pow(Ln.n, 1 / 2).toFixed(2) + "  cbrt " + Math.pow(Ln.n, 1 / 3).toFixed(2) + "  4th " + Math.pow(Ln.n, 1 / 4).toFixed(2), 0, 30, GREY, 10);
      } else {
        GP.txt("starting: waiting for n = 2", GP.iw / 2, GP.ih / 2, GREY, 14, true);
      }

      /* ---- log panel: scrolling window, newest on top ---- */
      LP.txt("steps  n = 2.." + NMAX, 0, 14, WH, 12);
      var RH = 14;
      for (var j = 0; cur - j >= 0; j++) {
        var lk = cur - j, ly = 32 + j * RH;
        if (ly > LP.ih - 2) { break; }
        var Ll = LAY[lk];
        var lcol = Ll.kind === "prime" ? (Ll.monster ? (j === 0 ? WH : TXT) : RED) : (j === 0 ? TXT : CUR);
        var icol = Ll.kind === "prime" ? (Ll.monster ? (j === 0 ? TXT : GREY) : RED) : GREY;
        if (j === 0) { LP.box(0, ly - 11, LP.iw, 14, DIM); }
        LP.txt(Ll.n, 2, ly, lcol, 10);
        LP.txt(Ll.info, 28, ly, icol, 10);
      }

      /* ---- counter panel: n grid on top, 42-vertex counter below ---- */
      var gcw = 17, gy0 = 50;
      CP.txt("every n: big = prime, small = composite", 0, 44, GREY, 9);
      for (var gn = 2; gn <= NMAX; gn++) {
        var gidx = gn - 2, gcol = gidx % 12, grow = Math.floor(gidx / 12);
        var gcx = gcol * gcw, gcy = gy0 + grow * gcw;
        if (gidx > cur) { CP.box(gcx + 7, gcy + 7, 3, 3, DIM); continue; }
        var Lg = LAY[gidx];
        if (Lg.kind === "prime") { CP.box(gcx, gcy, gcw - 2, gcw - 2, Lg.monster ? pColor(gn) : RED); }
        else { CP.box(gcx + 4, gcy + 4, gcw - 10, gcw - 10, pColor(Lg.f[0][0])); }
        if (gidx === cur) {
          CP.box(gcx - 1, gcy - 1, gcw, 1, WH); CP.box(gcx - 1, gcy + gcw - 2, gcw, 1, WH);
          CP.box(gcx - 1, gcy - 1, 1, gcw, WH); CP.box(gcx + gcw - 2, gcy - 1, 1, gcw, WH);
        }
      }

      CP.txt("vertices per prime", 0, 166, GREY, 10);
      var BW = 56, BYB = CP.ih - 4, BH = Math.floor((BYB - 172) / 42), total = 0, prevLabel = 9999;
      for (var k2 = 0; k2 <= cur; k2++) {
        var L2 = LAY[k2];
        if (!L2.monster) { continue; }
        var n2 = shownNodes(k2);
        for (var b = 0; b < n2; b++) { CP.box(0, BYB - BH * (total + b + 1), BW, BH - 1, colorOf(L2.nodes[b][0])); }
        if (n2 > 0) {
          var yc = BYB - BH * (total + n2 / 2), yl = Math.min(yc, prevLabel - 12);
          CP.seg(BW + 2, yc, BW + 10, yl, FR, 1);
          CP.txt("p = " + L2.n + "   " + (total + n2), BW + 14, yl + 4, TXT, 11);
          prevLabel = yl;
        }
        total += n2;
      }
      CP.txt("total vertices = " + total + " / 42", 0, 14, WH, 14);
      if (cur >= 0) {
        var Lk = LAY[cur];
        if (Lk.kind === "prime" && !Lk.monster) { CP.txt("p = " + Lk.n + " is not counted", 0, 32, RED, 12); }
        else if (Lk.kind !== "prime") { CP.txt("n = " + Lk.n + " reuses vertices, adds none", 0, 32, GREY, 12); }
        else { CP.txt("p = " + Lk.n + " counted", 0, 32, TXT, 12); }
      }
      return out;
    })(hs);
}
```

## If something looks off

| Symptom | Fix |
|---|---|
| Whole scene cropped to a quarter | Set `DEBUG = true`. If the red box is cut off, the scale shim is needed. If the original rendered fine without it, set `S0 = 1`. |
| Text still clips in a column | Raise the `0.64` in `estW`, or lower the font sizes in that panel. |
| Run feels too fast or slow | Change `1.7` (primes) and `0.6` (composites) in the time section, and keep the `duration` header above T0 + the sum of all layers (about 66 s). |
| Only part of the history shows | `hist` is rebuilt every frame from layers before `cur`. If you want the old stacked look, draw each layer's edges in dim instead. |
| You have real data for composites or non-supersingular primes | Replace `pLayer` and `mergeLayer` outputs with your own `nodes` and `edges` per n. Edges use node codes `[codeA, codeB, multiplicity]`. |
