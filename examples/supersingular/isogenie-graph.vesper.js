scene 960x540 fps 30 duration 44
background #060912
view x -2.6..2.6 y -2..2

script {
    return (function () {
      var C = function (h) { return String.fromCharCode(35) + h; };
      var COLS = [C("7ad7ff"), C("72ffa8"), C("ff9ec4"), C("d4ff72"), C("2ec4b6"), C("9aa7ff")];
      var GOLD = C("ffd479"), RED = C("ff7272"), PUR = C("c58cff"), GREEN = C("72ffa8");
      var DIM = C("2a3350"), GREY = C("6b7390"), WH = C("ffffff"), TXT = C("cfd8f0"), FR = C("3a4a70"), CUR = C("8a97c0");
      var colorOf = function (code) { return code < 6 ? COLS[code] : (code === 6 ? GOLD : (code === 7 ? RED : PUR)); };
      var out = [];

      /* ---- drawing helpers ---- */
      var box = function (x, y, w, h, c) { out.push(hs.rect(x, y, w, h, { fill: c })); };
      var dot = function (x, y, r, c) { out.push(hs.circle(x, y, r, { fill: c })); };
      var seg = function (x1, y1, x2, y2, c, w) { out.push(hs.line(x1, y1, x2, y2, { stroke: c, width: w })); };
      var txt = function (s, x, y, c, sz) { out.push(hs.text(String(s), x, y, { fill: c || TXT, size: sz || 13 })); };
      var frame = function (x, y, w, h, c, wd) { seg(x, y, x + w, y, c, wd); seg(x + w, y, x + w, y + h, c, wd); seg(x + w, y + h, x, y + h, c, wd); seg(x, y + h, x, y, c, wd); };
      var ring = function (x, y, r, c, w) {
        for (var s = 0; s < 12; s++) {
          var a1 = s * Math.PI / 6, a2 = (s + 1) * Math.PI / 6;
          seg(x + r * Math.cos(a1), y + r * Math.sin(a1), x + r * Math.cos(a2), y + r * Math.sin(a2), c, w);
        }
      };
      /* curved quadratic-like arc between any two 2D points (x1,y1) and (x2,y2) */
      var curve = function (x1, y1, x2, y2, bend, c, w) {
        var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
        var nx = -dy / len * bend, ny = dx / len * bend;
        var px = x1, py = y1;
        for (var s = 1; s <= 12; s++) {
          var t = s / 12, it = 1 - t;
          var ax = it * it * x1 + 2 * it * t * (mx + nx) + t * t * x2;
          var ay = it * it * y1 + 2 * it * t * (my + ny) + t * t * y2;
          seg(px, py, ax, ay, c, w);
          px = ax; py = ay;
        }
      };
      var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

      /* ---- canonical shared coordinates for each node type (growing from seed code 8) ---- */
      var NODE_POS = {
        8: { x: 245, y: 155, label: "seed (j=0=1728)" },
        7: { x: 155, y: 235, label: "j = 0" },
        6: { x: 335, y: 235, label: "j = 1728" },
        0: { x: 245, y: 280, label: "block 1" },
        1: { x: 135, y: 355, label: "block 2" },
        2: { x: 355, y: 355, label: "block 3" },
        3: { x: 195, y: 430, label: "block 4" },
        4: { x: 295, y: 430, label: "block 5" }
      };

      /* ---- data: one layer per prime ---- */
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
        {p:37,monster:false,nodes:[[0,false],[1,true],[2,true]],edges:[[0,0,1],[0,1,1],[0,2,1],[1,2,2]],info:"hollow block 3 (outside F_37)"},
        {p:41,monster:true,nodes:[[0,false],[1,false],[2,false],[7,false]],edges:[[0,2,2],[0,3,3],[1,1,2],[1,2,1]],info:"solidifies block 3 (pink)"},
        {p:47,monster:true,nodes:[[0,false],[1,false],[2,false],[6,false],[7,false]],edges:[[0,0,2],[0,1,1],[1,1,1],[1,2,1],[2,3,2],[2,4,3],[3,3,1]],info:"5-node mesh active"},
        {p:59,monster:true,nodes:[[0,false],[1,false],[2,false],[3,false],[6,false],[7,false]],edges:[[0,1,1],[0,2,1],[0,5,3],[1,3,2],[2,2,2],[3,4,2],[4,4,1]],info:"spawns block 4 (lime)"},
        {p:71,monster:true,nodes:[[0,false],[1,false],[2,false],[3,false],[4,false],[6,false],[7,false]],edges:[[0,1,1],[0,2,1],[0,5,2],[1,3,1],[1,6,3],[2,4,2],[3,3,1],[3,4,1],[5,5,1]],info:"spawns block 5 (teal) -> 42"}
      ];

      /* ---- time progression ---- */
      var T0 = 1.5, LT = 2.4, NL = G.length;
      var kk = (hs.t - T0) / LT;
      var cur = Math.max(-1, Math.min(NL - 1, Math.floor(kk)));
      var lt = kk >= NL ? LT : (kk - Math.floor(kk)) * LT;
      var shownNodes = function (k) { return k < cur ? G[k].nodes.length : Math.ceil(clamp(lt / 0.8, 0, 1) * G[k].nodes.length - 1e-9); };
      var shownEdges = function (k) { return k < cur ? G[k].edges.length : Math.floor(clamp((lt - 0.8) / 1.0, 0, 1) * G[k].edges.length + 1e-9); };

      txt("Growing Isogeny Graph: Reusing vertices from a single seed (42 total)", 24, 28, TXT, 18);
      frame(20, 48, 920, 472, FR, 2);
      txt("nodes persist at fixed positions as primes p grow; faint edges show past primes, bright edges show active prime p", 30, 66, GREY, 11);
      txt("seed = purple (p=2,3), red = j 0, gold = j 1728, blue/green/pink/lime/teal = new blocks of 12, hollow = outside F_p", 30, 82, GREY, 11);

      /* ---- graph area frame & seed root stem ---- */
      frame(34, 96, 420, 416, FR, 1);
      if (cur >= 0) {
        seg(245, 112, 245, 145, PUR, 2);
        txt("SEED", 229, 108, PUR, 10);
      }

      /* ---- track discovered nodes and draw layered edges ---- */
      var discovered = {}; // code -> { hollow: bool, lastSeen: k }
      for (var k = 0; k <= cur; k++) {
        var L = G[k], isCur = (k === cur);
        var ns = shownNodes(k), es = shownEdges(k);

        /* register nodes visible up to this step */
        for (var v = 0; v < ns; v++) {
          var code = L.nodes[v][0], hol = L.nodes[v][1];
          if (!discovered[code] || (!hol && isCur)) {
            discovered[code] = { hollow: hol, active: isCur };
          }
          if (isCur) { discovered[code].active = true; discovered[code].hollow = hol; }
        }

        /* draw edges: historical edges are dim, current prime edges are bright */
        for (var e = 0; e < es; e++) {
          var ed = L.edges[e], i1 = ed[0], j1 = ed[1], mu = ed[2];
          var c1 = L.nodes[i1][0], c2 = L.nodes[j1][0];
          var p1 = NODE_POS[c1], p2 = NODE_POS[c2];
          var edgeCol = isCur ? (L.monster ? colorOf(c1) : RED) : DIM;
          var edgeW = isCur ? (1.2 + 0.7 * mu) : 1;

          if (c1 === c2) {
            /* self-loops stacked slightly above the node */
            for (var q = 0; q < mu; q++) {
              var spread = (q - (mu - 1) / 2) * 11;
              ring(p1.x + spread, p1.y - 16 - (isCur ? 0 : k * 0.4), 6, edgeCol, isCur ? 1.6 : 0.8);
            }
          } else {
            /* slight bend offset per prime k so stacked edges don't completely hide each other */
            var bend = ((k % 5) - 2) * 14 + (c1 < c2 ? 12 : -12);
            curve(p1.x, p1.y, p2.x, p2.y, bend, edgeCol, edgeW);
          }
        }
      }

      /* ---- draw all discovered shared nodes on top of edges ---- */
      var codes = [8, 7, 6, 0, 1, 2, 3, 4];
      for (var idx = 0; idx < codes.length; idx++) {
        var cd = codes[idx];
        if (!discovered[cd]) { continue; }
        var pos = NODE_POS[cd], st = discovered[cd], col = colorOf(cd);
        /* check if active in current prime */
        var activeNow = false;
        if (cur >= 0) {
          var curNodes = shownNodes(cur);
          for (var cn = 0; cn < curNodes; cn++) {
            if (G[cur].nodes[cn][0] === cd) { activeNow = true; }
          }
        }
        if (activeNow) {
          ring(pos.x, pos.y, 12, WH, 1.2);
        }
        if (st.hollow) {
          ring(pos.x, pos.y, 7, col, 2.2);
        } else {
          dot(pos.x, pos.y, activeNow ? 8 : 6, activeNow ? col : DIM);
          if (!activeNow) { ring(pos.x, pos.y, 6, col, 1.5); }
        }
        txt(pos.label, pos.x - 24, pos.y + 20, activeNow ? TXT : GREY, 10);
      }

      /* ---- middle column: compact prime timeline log ---- */
      frame(466, 96, 202, 416, FR, 1);
      txt("Prime steps", 476, 112, WH, 13);
      var YB = 500, ROWH = 24;
      for (var k3 = 0; k3 <= cur; k3++) {
        var L3 = G[k3], Y3 = YB - ROWH * k3;
        if (k3 === cur) { box(470, Y3 - 13, 194, 20, DIM); }
        txt("p=" + L3.p, 476, Y3, L3.monster ? (k3 === cur ? WH : TXT) : RED, 11);
        txt(L3.info, 514, Y3, L3.monster ? (k3 === cur ? TXT : GREY) : RED, 10);
      }

      /* ---- right column: the stacked 42-vertex counter ---- */
      frame(680, 96, 250, 416, FR, 1);
      var BX = 700, BW = 64, BH = 8, total = 0, prevLabel = 999;
      for (var k2 = 0; k2 <= cur; k2++) {
        var L2 = G[k2];
        if (!L2.monster) { continue; }
        var n2 = shownNodes(k2);
        for (var b = 0; b < n2; b++) { box(BX, YB - BH * (total + b + 1), BW, BH - 1, colorOf(L2.nodes[b][0])); }
        if (n2 > 0) {
          var yc = YB - BH * (total + n2 / 2), yl = Math.min(yc, prevLabel - 12);
          seg(BX + BW + 2, yc, BX + BW + 10, yl, FR, 1);
          txt("p = " + L2.p + "   " + (total + n2), BX + BW + 14, yl + 4, TXT, 11);
          prevLabel = yl;
        }
        total += n2;
      }
      txt("total vertices = " + total + " / 42", 690, 112, WH, 14);
      if (cur >= 0 && !G[cur].monster) { txt("p = " + G[cur].p + " is not counted", 690, 130, RED, 12); }
      if (cur < 0) { txt("starting: waiting for seed p=2", 130, 300, GREY, 14); }
      return out;
    })();
}
