scene 960x540 fps 30 duration 58
background #060912
view x -1.6..1.6 y -1..1

script {
  return (function () {
    var W = hs.width || 960, H = hs.height || 540;
    var PX = function (x) { return (x + 1.6) / 3.2 * W; };
    var PY = function (y) { return (1 - y) / 2 * H; };
    var C = function (h) { return String.fromCharCode(35) + h; };

    const BLUE = C("7ad7ff"), GOLD = C("ffd479"), RED = C("ff7272"), PUR = C("c58cff");
    const GRN = C("72ffa8"), DIM = C("2a3550"), GH = C("1e2a45"), WH = C("ffffff");
    const TXT = C("cfd8f0"), LNK = C("9fb0d8");
    const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
    const lx = (r) => r / 3.2 * W;

    const out = [];
    const box = (x0,y0,x1,y1,c) => {
      const xa=PX(x0), xb=PX(x1), ya=PY(y0), yb=PY(y1);
      out.push(hs.rect(Math.min(xa,xb), Math.min(ya,yb), Math.abs(xb-xa), Math.abs(yb-ya), {fill:c}));
    };
    const dot = (x,y,r,c) => out.push(hs.circle(PX(x), PY(y), lx(r), {fill:c}));
    const seg = (x0,y0,x1,y1,c,w) => out.push(hs.line(PX(x0), PY(y0), PX(x1), PY(y1), {stroke:c, width: w}));
    const txt = (x,y,s,c,sz) => out.push(hs.text(String(s), PX(x), PY(y), {fill:c||TXT, size: (sz||14)}));
    const ring = (x,y,r,c,w) => {
      let q=null;
      for (let k=0;k<=24;k++) {
        const a=k*Math.PI/12, X=x+r*Math.cos(a), Y=y+r*Math.sin(a);
        if (q) seg(q[0],q[1],X,Y,c,w);
        q=[X,Y];
      }
    };
    const lerpCol = (a, b, t) => {
      const pa = parseInt(a.slice(1),16), pb = parseInt(b.slice(1),16);
      const ra=(pa>>16)&255, ga=(pa>>8)&255, ba=pa&255;
      const rb=(pb>>16)&255, gb=(pb>>8)&255, bb=pb&255;
      const r = Math.round(ra+(rb-ra)*t), g = Math.round(ga+(gb-ga)*t), bl = Math.round(ba+(bb-ba)*t);
      return C(("000000" + ((r<<16)|(g<<8)|bl).toString(16)).slice(-6));
    };

    /* ---------- data ---------- */
    const PR = {
      31: { p:31, N:30, n:2, a:1, b:0, T:3, rat:[2,4,23], ghosts:[], l:2, j1728:23, j1728ss:true,  j0ss:false },
      37: { p:37, N:36, n:3, a:0, b:0, T:3, rat:[8],      ghosts:["3+s","3-s"], l:2, j1728:26, j1728ss:false, j0ss:false },
      41: { p:41, N:40, n:3, a:0, b:1, T:4, rat:[0,3,28,32], ghosts:[], l:2, j1728:6,  j1728ss:false, j0ss:true }
    };

    /* ---------- timeline ---------- */
    const SEG = [
      {k:"intro",   d:6},
      {k:"arith31", d:3},
      {k:"beads31", d:3},
      {k:"verd31",  d:2},
      {k:"add37",   d:3},
      {k:"arith37", d:3},
      {k:"beads37", d:3},
      {k:"sq37",    d:3},
      {k:"graph37", d:3},
      {k:"verd37",  d:2},
      {k:"add41",   d:3},
      {k:"arith41", d:3},
      {k:"beads41", d:3},
      {k:"graph41", d:3},
      {k:"verd41",  d:2},
      {k:"summary", d:7},
      {k:"closing", d:6}
    ];

    let s0 = 0, cur = null;
    for (let i=0;i<SEG.length;i++) {
      if (hs.t < s0 + SEG[i].d) { cur = SEG[i]; break; }
      s0 += SEG[i].d;
    }
    if (!cur) { cur = SEG[SEG.length-1]; s0 -= cur.d; }
    const lt = hs.t - s0;
    const gt = hs.t;
    const T_ADD37 = 14, T_ADD41 = 31;

    /* ---------- header ---------- */
    const titleFor = (s) => {
      switch(s.k) {
        case "intro":   return "The p = 37 detour:  31 -> 37 -> 41";
        case "arith31": return "p = 31:  decompose p-1 = 12n + 6a + 4b";
        case "beads31": return "p = 31:  find the supersingular j in F_31";
        case "verd31":  return "p = 31:  3/3 vertices in F_31";
        case "add37":   return "31 -> 37:  remove the gold 6-brick, add a full blue row";
        case "arith37": return "p = 37:  decompose p-1 = 12n + 6a + 4b";
        case "beads37": return "p = 37:  only j = 8 is in F_37";
        case "sq37":    return "p = 37:  why 15 is not a square mod 37";
        case "graph37": return "p = 37:  the two ghost vertices live in F_37^2";
        case "verd37":  return "p = 37:  1/3 in F_37";
        case "add41":   return "37 -> 41:  add the red 4-brick (j=0 is supersingular mod 41)";
        case "arith41": return "p = 41:  decompose p-1 = 12n + 6a + 4b";
        case "beads41": return "p = 41:  all 4 supersingular j in F_41";
        case "graph41": return "p = 41:  4/4 vertices in F_41";
        case "verd41":  return "p = 41:  4/4 in F_41";
        case "summary": return "Summary: 31 OK -> 37 detour -> 41 OK";
        case "closing": return "The detour costs exactly the units that cannot stay in F_p";
      }
      return "";
    };
    txt(-1.55, 0.93, titleFor(cur), TXT, 13);

    /* progress bar */
    const totalD = SEG.reduce((a,b)=>a+b.d,0);
    const prog = clamp(gt/totalD, 0, 1);
    box(-1.55, -0.995, -1.55+3.1*prog, -0.975, BLUE);

    /* ---------- main stack ---------- */
    const cellW = 0.065, cellP = 0.072, rowP = 0.18, cellH = 0.14;
    const CX = -0.9;
    const cellX = (k) => CX - (12*cellP)/2 + cellP*(k+0.5);
    const rowY = (r) => -0.25 + rowP * r;
    const drawCell = (k, r, colour, sx, sy) => {
      const x = cellX(k), y = rowY(r);
      const w = cellW*(sx===undefined?1:sx), h = cellH*(sy===undefined?1:sy);
      if (w <= 0.001 || h <= 0.001) return;
      box(x-w/2, y-h/2, x+w/2, y+h/2, colour);
    };

    const drawMainStack = () => {
      if (cur.k === "summary" || cur.k === "closing") return;
      if (gt < T_ADD37) {
        for (let r=0;r<2;r++) for (let k=0;k<12;k++) drawCell(k,r,BLUE);
        for (let k=0;k<6;k++) drawCell(k,2,GOLD);
        txt(CX, -0.55, "p = 31:  30 units", TXT, 12);
      } else if (gt < T_ADD37 + 3) {
        const tau = gt - T_ADD37;
        for (let r=0;r<2;r++) for (let k=0;k<12;k++) drawCell(k,r,BLUE);
        const tb = clamp(tau/1.2, 0, 1);
        const col = lerpCol(GOLD, BLUE, tb);
        for (let k=0;k<6;k++) drawCell(k,2,col);
        for (let k=6;k<12;k++) {
          const tk = 1.2 + (k-6)/6 * 1.8;
          if (tau > tk) {
            const s = clamp((tau-tk)/0.3, 0, 1);
            drawCell(k,2,BLUE,s,s);
          }
        }
        txt(CX, -0.55, "31 -> 37:  -6 gold, +12 blue", GOLD, 11);
      } else if (gt < T_ADD41) {
        for (let r=0;r<3;r++) for (let k=0;k<12;k++) drawCell(k,r,BLUE);
        txt(CX, -0.55, "p = 37:  36 units", TXT, 12);
      } else if (gt < T_ADD41 + 3) {
        const tau = gt - T_ADD41;
        for (let r=0;r<3;r++) for (let k=0;k<12;k++) drawCell(k,r,BLUE);
        for (let k=0;k<4;k++) {
          const tk = k/4 * 2.5;
          if (tau > tk) {
            const s = clamp((tau-tk)/0.3, 0, 1);
            drawCell(k,3,RED,s,s);
          }
        }
        txt(CX, -0.55, "37 -> 41:  +4 red", RED, 11);
      } else {
        for (let r=0;r<3;r++) for (let k=0;k<12;k++) drawCell(k,r,BLUE);
        for (let k=0;k<4;k++) drawCell(k,3,RED);
        txt(CX, -0.55, "p = 41:  40 units", TXT, 12);
      }
    };
    drawMainStack();

    /* ---------- right-panel views ---------- */
    const drawArith = (key, t) => {
      const q = PR[key];
      const lines = [
        "p = " + q.p + ",   p-1 = " + q.N,
        q.N + " = 12*" + q.n + " + 6*" + q.a + " + 4*" + q.b,
        "mod 4:  " + q.N + " = " + (q.N%4) + "  ->  a = " + q.a,
        "mod 3:  " + q.N + " = " + (q.N%3) + "  ->  b = " + q.b,
        "T = n + a + b = " + q.n + " + " + q.a + " + " + q.b + " = " + q.T,
      ];
      const rev = Math.floor(t / 0.4);
      lines.forEach((s,i) => {
        if (i <= rev) txt(-0.1, 0.72 - 0.14*i, s, i===4?WH:TXT, 13);
      });
      if (rev >= 5) {
        const s1 = "1728 mod " + q.p + " = " + q.j1728 + (q.j1728ss ? "  (SS -> gold allowed)" : "  (not SS -> no gold)");
        txt(-0.1, 0.02, s1, q.j1728ss?GOLD:LNK, 11);
      }
      if (rev >= 6) {
        const s2 = q.p + " mod 3 = " + (q.p%3) + (q.j0ss ? "  ->  j=0 is SS (red allowed)" : "  ->  j=0 not SS (no red)");
        txt(-0.1, -0.10, s2, q.j0ss?RED:LNK, 11);
      }
    };

    const drawBeadsInfo = (key) => {
      const q = PR[key];
      txt(-0.1, 0.6, "found in F_"+q.p+": "+q.rat.length+" / "+q.T, q.rat.length===q.T?GRN:RED, 14);
      q.rat.forEach((j,k) => {
        const c = (j===0)?RED:(j===q.j1728&&q.j1728ss?GOLD:BLUE);
        txt(-0.1, 0.42 - 0.13*k, "j = "+j, c, 12);
      });
      if (q.ghosts.length) {
        txt(-0.1, -0.15, "not in F_"+q.p+":", PUR, 12);
        q.ghosts.forEach((s,k) => {
          txt(-0.1, -0.27 - 0.13*k, "j = "+s, PUR, 12);
        });
        txt(-0.1, -0.55, "hollow = outside F_"+q.p, LNK, 10);
      }
    };

    const drawBeadRow = (key, t) => {
      const q = PR[key];
      const p = q.p;
      const x0 = -1.5, x1 = 1.5, y = -0.75;
      const pitch = (x1-x0)/p;
      const r = Math.min(0.018, pitch*0.42);
      for (let j=0;j<p;j++) dot(x0+(j+0.5)*pitch, y, r, DIM);
      for (let j=0;j<p;j+=5) txt(x0+(j+0.5)*pitch-0.01, y-0.13, String(j), TXT, 9);
      txt(x1-0.05, y-0.13, String(p-1), TXT, 9);
      const rev = Math.floor(clamp(t/0.5, 0, q.rat.length+1));
      q.rat.forEach((j,k) => {
        if (k >= rev) return;
        const c = (j===0)?RED:(j===q.j1728&&q.j1728ss?GOLD:BLUE);
        dot(x0+(j+0.5)*pitch, y, r*1.4, c);
        txt(x0+(j+0.5)*pitch-0.02, y+0.10, "j="+j, c, 10);
      });
    };

    const drawSquares = (t) => {
      const p = 37;
      const x0 = -1.5, pitch = 3.0/37, y = -0.75;
      const sq = {};
      const maxX = Math.floor(clamp(t/2.5, 0, 1)*36);
      for (let x=0;x<=maxX;x++) sq[(x*x)%p] = x;
      for (let k=0;k<p;k++) {
        const c = (sq[k]!==undefined) ? GRN : DIM;
        box(x0+k*pitch+0.008, y-0.045, x0+(k+1)*pitch-0.008, y+0.045, c);
        if (k%5===0 || k===36) txt(x0+k*pitch+0.02, y-0.13, String(k), TXT, 9);
      }
      box(x0+15*pitch+0.004, y-0.05, x0+16*pitch-0.004, y+0.05, RED);
      txt(x0+15*pitch, y+0.12, "15", RED, 12);
    };

    const drawSquaresInfo = (t) => {
      const maxX = Math.floor(clamp(t/2.5, 0, 1)*36);
      const cnt = new Set();
      for (let x=0;x<=maxX;x++) cnt.add((x*x)%37);
      txt(-0.1, 0.6, "x -> x^2 mod 37", TXT, 14);
      txt(-0.1, 0.45, "squares lit: "+cnt.size+" / 19", TXT, 12);
      txt(-0.1, 0.30, "15 is never lit", RED, 12);
      txt(-0.1, 0.15, "x^2 = 15 mod 37 has no solution", LNK, 11);
      txt(-0.1, 0.0, "so sqrt(15) is not in F_37", LNK, 11);
      txt(-0.1, -0.15, "j = 3 +/- sqrt(15) lives in F_37^2", PUR, 12);
      txt(-0.1, -0.30, "these are the two ghost vertices", PUR, 11);
    };

    const drawGraph37 = () => {
      const cx = 0.65, cy = 0.1, R = 0.25;
      const nodes = [
        {id:"8",   label:"j=8",   th: Math.PI/2,                    hollow:false, colour:BLUE},
        {id:"3+s", label:"j=3+s", th: Math.PI/2 + 2*Math.PI/3,      hollow:true,  colour:PUR},
        {id:"3-s", label:"j=3-s", th: Math.PI/2 - 2*Math.PI/3,      hollow:true,  colour:PUR}
      ];
      const pos = {};
      nodes.forEach(nd => { pos[nd.id] = [cx + R*Math.cos(nd.th), cy + R*Math.sin(nd.th)]; });
      const A = pos["3+s"], B = pos["3-s"], C = pos["8"];
      const dx = B[0]-A[0], dy = B[1]-A[1], len = Math.hypot(dx,dy);
      const nx = -dy/len, ny = dx/len;
      for (let z=0;z<2;z++) {
        const off = (z-0.5)*0.025;
        seg(A[0]+nx*off, A[1]+ny*off, B[0]+nx*off, B[1]+ny*off, LNK, 2);
      }
      seg(A[0],A[1],C[0],C[1],LNK,2);
      seg(B[0],B[1],C[0],C[1],LNK,2);
      ring(C[0], C[1]+0.10, 0.055, LNK, 2);
      nodes.forEach(nd => {
        const P = pos[nd.id];
        if (nd.hollow) ring(P[0],P[1],0.05,nd.colour,3);
        else dot(P[0],P[1],0.05,nd.colour);
      });
      txt(C[0]+0.07, C[1]+0.02, "j=8", BLUE, 10);
      txt(A[0]-0.20, A[1]-0.10, "j=3+s", PUR, 10);
      txt(B[0]+0.05, B[1]-0.10, "j=3-s", PUR, 10);
      txt(-0.1, 0.65, "l=2 isogeny graph", TXT, 12);
      txt(-0.1, 0.52, "3 edges per vertex", LNK, 10);
      txt(-0.1, -0.15, "solid = in F_37", BLUE, 10);
      txt(-0.1, -0.27, "hollow = in F_37^2 \\ F_37", PUR, 10);
      txt(1.0, 0.65, "1 / 3", RED, 16);
      txt(1.0, 0.52, "in F_37", RED, 10);
    };

    const drawGraph41 = () => {
      const cx = 0.65, cy = 0.1, R = 0.25;
      const nodes = [
        {id:"0",  label:"j=0",  th: Math.PI/4,   colour:RED},
        {id:"3",  label:"j=3",  th: 3*Math.PI/4, colour:BLUE},
        {id:"28", label:"j=28", th: 5*Math.PI/4, colour:BLUE},
        {id:"32", label:"j=32", th: 7*Math.PI/4, colour:BLUE}
      ];
      const pos = {};
      nodes.forEach(nd => { pos[nd.id] = [cx + R*Math.cos(nd.th), cy + R*Math.sin(nd.th)]; });
      seg(pos["0"][0],pos["0"][1],pos["3"][0],pos["3"][1],LNK,2);
      seg(pos["3"][0],pos["3"][1],pos["32"][0],pos["32"][1],LNK,2);
      seg(pos["32"][0],pos["32"][1],pos["28"][0],pos["28"][1],LNK,2);
      ring(pos["28"][0],pos["28"][1]-0.09,0.05,LNK,2);
      nodes.forEach(nd => {
        const P = pos[nd.id];
        dot(P[0],P[1],0.05,nd.colour);
      });
      txt(pos["0"][0]+0.07,  pos["0"][1]+0.02,  "j=0",  RED, 10);
      txt(pos["3"][0]-0.15,  pos["3"][1]+0.02,  "j=3",  BLUE, 10);
      txt(pos["28"][0]-0.18, pos["28"][1]+0.02, "j=28", BLUE, 10);
      txt(pos["32"][0]+0.07, pos["32"][1]+0.02, "j=32", BLUE, 10);
      txt(-0.1, 0.65, "l=2 isogeny graph", TXT, 12);
      txt(-0.1, 0.52, "4 vertices, all in F_41", GRN, 10);
      txt(1.0, 0.65, "4 / 4", GRN, 16);
      txt(1.0, 0.52, "in F_41", GRN, 10);
    };

    const drawVerdict = (key) => {
      const q = PR[key];
      const ok = q.rat.length === q.T;
      txt(-0.1, 0.5, ok ? "Monster prime" : "detour", ok?GRN:RED, 18);
      if (ok) txt(0.75, 0.5, "OK", GRN, 18);
      else    txt(0.55, 0.5, "X", RED, 20);
      txt(-0.1, 0.3, q.rat.length+" / "+q.T+" vertices in F_"+q.p, TXT, 13);
      if (!ok) {
        txt(-0.1, 0.1, "2 vertices escape to F_"+q.p+"^2", PUR, 12);
        txt(-0.1, -0.05, "X_0(37)+ has genus 1 (Ogg)", LNK, 11);
      }
    };

    const drawAddLedger = (from, tau) => {
      const lines = from===31 ? [
        ["p = 31:   30 = 12*2 + 6*1", TXT],
        ["- 6*1    gold brick removed", GOLD],
        ["         (1728 = 26 mod 37, not SS)", LNK],
        ["+ 12*1   full blue row added", BLUE],
        ["p = 37:   36 = 12*3", GRN]
      ] : [
        ["p = 37:   36 = 12*3", TXT],
        ["+ 4*1    red brick added", RED],
        ["         (41 = 2 mod 3, j=0 is SS)", LNK],
        ["p = 41:   40 = 12*3 + 4", GRN]
      ];
      const rev = Math.floor(clamp(tau/0.6, 0, lines.length+1));
      lines.forEach((z,i) => {
        if (i < rev) txt(-0.1, 0.6 - 0.14*i, z[0], z[1], 12);
      });
    };

    /* ---------- dispatch ---------- */
    if (cur.k === "intro") {
      const rev = Math.floor(clamp(lt/1.5, 0, 3));
      const y = 0.4;
      const xs = [-0.1, 0.65, 1.4];
      const labs = ["p=31", "p=37", "p=41"];
      xs.forEach((x,i) => {
        if (i > rev) return;
        box(x-0.18, y-0.1, x+0.18, y+0.1, GH);
        txt(x-0.12, y-0.03, labs[i], TXT, 12);
      });
      if (rev >= 1) { seg(xs[0]+0.18, y, xs[1]-0.18, y, LNK, 2); txt((xs[0]+xs[1])/2-0.05, y+0.08, "+6", GOLD, 11); }
      if (rev >= 2) { seg(xs[1]+0.18, y, xs[2]-0.18, y, LNK, 2); txt((xs[1]+xs[2])/2-0.03, y+0.08, "+4", RED, 11); }
      if (rev >= 3) {
        txt(-0.1, 0.0, "p-1 = 12n + 6a + 4b", WH, 14);
        txt(-0.1, -0.15, "T = n + a + b vertices", TXT, 12);
        txt(-0.1, -0.28, "Monster test: every supersingular j must lie in F_p", LNK, 11);
      }
    } else if (cur.k === "arith31") {
      drawArith(31, lt);
    } else if (cur.k === "beads31") {
      drawBeadsInfo(31);
      drawBeadRow(31, lt);
    } else if (cur.k === "verd31") {
      drawVerdict(31);
    } else if (cur.k === "add37") {
      drawAddLedger(31, lt);
    } else if (cur.k === "arith37") {
      drawArith(37, lt);
    } else if (cur.k === "beads37") {
      drawBeadsInfo(37);
      drawBeadRow(37, lt);
    } else if (cur.k === "sq37") {
      drawSquaresInfo(lt);
      drawSquares(lt);
    } else if (cur.k === "graph37") {
      drawGraph37();
    } else if (cur.k === "verd37") {
      drawVerdict(37);
    } else if (cur.k === "add41") {
      drawAddLedger(37, lt);
    } else if (cur.k === "arith41") {
      drawArith(41, lt);
    } else if (cur.k === "beads41") {
      drawBeadsInfo(41);
      drawBeadRow(41, lt);
    } else if (cur.k === "graph41") {
      drawGraph41();
    } else if (cur.k === "verd41") {
      drawVerdict(41);
    }

    /* ---------- summary ---------- */
    if (cur.k === "summary") {
      const cols = [-1.45, -1.15, -0.75, -0.15, 0.15, 0.55, 1.0, 1.35];
      const header = ["p", "p-1", "12n+6a+4b", "T", "in F_p", "realised", "verdict"];
      const y0 = 0.6, dy = 0.22;
      const rev = Math.floor(clamp(lt/0.7, 0, 4));
      header.forEach((s,i) => txt(cols[i], y0, s, LNK, 11));
      const rows = [
        {p:31, N:30, dec:"12*2+6",   T:3, found:"3/3", units:"30/30", ok:true},
        {p:37, N:36, dec:"12*3",     T:3, found:"1/3", units:"12/36", ok:false},
        {p:41, N:40, dec:"12*3+4",   T:4, found:"4/4", units:"40/40", ok:true}
      ];
      rows.forEach((row,i) => {
        if (i >= rev) return;
        const y = y0 - dy*(i+1);
        const c = row.ok ? GRN : RED;
        txt(cols[0], y, String(row.p), c, 13);
        txt(cols[1], y, String(row.N), TXT, 13);
        txt(cols[2], y, row.dec, TXT, 13);
        txt(cols[3], y, String(row.T), TXT, 13);
        txt(cols[4], y, row.found, c, 13);
        txt(cols[5], y, row.units, c, 13);
        txt(cols[6], y, row.ok?"OK":"X", c, 14);
      });
      if (rev >= 3) {
        const y = -0.75;
        const xs = [-1.0, 0, 1.0];
        const labs = ["31 OK", "37 X", "41 OK"];
        const cs = [GRN, RED, GRN];
        xs.forEach((x,i) => {
          dot(x, y, 0.08, cs[i]);
          txt(x-0.06, y-0.02, String([31,37,41][i]), WH, 14);
          txt(x-0.10, y-0.16, labs[i], cs[i], 11);
        });
        seg(xs[0]+0.10, y, xs[1]-0.10, y, LNK, 2);
        seg(xs[1]+0.10, y, xs[2]-0.10, y, LNK, 2);
        txt((xs[0]+xs[1])/2-0.05, y+0.08, "-6+12", LNK, 10);
        txt((xs[1]+xs[2])/2-0.03, y+0.08, "+4", LNK, 10);
      }
      if (rev >= 4) {
        txt(-1.45, -0.25, "31 and 41: every constructed vertex is F_p-rational.", GRN, 11);
        txt(-1.45, -0.38, "37: 3 constructed, but only j = 8 is in F_37; the pair j = 3 +/- sqrt(15) lives in F_37^2.", RED, 11);
        txt(-1.45, -0.51, "24 of the 36 units at 37 are not realised in F_37.", LNK, 11);
      }
    }

    /* ---------- closing ---------- */
    if (cur.k === "closing") {
      const rev = Math.floor(clamp(lt/0.8, 0, 7));
      const lines = [
        ["p-1 = 12n + 6a + 4b,   T = n + a + b", WH],
        ["every supersingular j must lie in F_p  (Monster criterion)", TXT],
        ["31:  30 = 12*2 + 6     T=3,  3/3 in F_31   OK", GRN],
        ["37:  36 = 12*3         T=3,  1/3 in F_37   X", RED],
        ["41:  40 = 12*3 + 4     T=4,  4/4 in F_41   OK", GRN],
        ["the 6 gold units at 31 cannot stay gold at 37 (1728 = 26 is not SS)", LNK],
        ["the 4 red units at 41 appear because 41 = 2 mod 3 (j=0 is SS)", LNK]
      ];
      lines.forEach((z,i) => {
        if (i < rev) txt(-1.5, 0.6 - 0.16*i, z[0], z[1], i===0?15:12);
      });
    }

    return out;
  })();
}
