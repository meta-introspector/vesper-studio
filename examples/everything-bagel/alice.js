scene 960x540 fps 30 duration 40
background #060912
view x -2.6..2.6 y -2..2

script {
  return (function (hs) {
    var S = (hs.width && hs.width > 0) ? hs.width / 960 : 1;
    var HC = String.fromCharCode(35);
    var C = function (h) { return HC + h; };
    var TXT = C("cfd8f0"), GOLD = C("ffd479"), BLUE = C("7ad7ff");
    var GREEN = C("72ffa8"), RED = C("ff7272"), GREY = C("78839f");
    var AMBER = C("ffbd66"), PURPLE = C("c5a1ff"), TEAL = C("3ee6e6"), NAVYB = C("7f93ff");
    var DIM = C("202943"), WH = C("ffffff"), BLK = C("000000");
    var out = [], t = hs.t;

    var tx = function (s, x, y, col, z) {
      out.push(hs.text(String(s), x * S, y * S, { fill: col, size: Math.max(6, z * S) }));
    };
    var rc = function (x, y, w, h, col) {
      out.push(hs.rect(x * S, y * S, Math.max(1, w) * S, Math.max(1, h) * S, { fill: col }));
    };

    // ---------- SHA-256 ----------
    var sha256 = function (m) {
      var i, j, ml = m.length * 8, byt = [];
      for (i = 0; i < m.length; i++) byt.push(m.charCodeAt(i) & 0xFF);
      byt.push(0x80);
      while (byt.length % 64 !== 56) byt.push(0);
      var hi = Math.floor(ml / 4294967296), lo = ml >>> 0;
      byt.push((hi>>>24)&255,(hi>>>16)&255,(hi>>>8)&255,hi&255,(lo>>>24)&255,(lo>>>16)&255,(lo>>>8)&255,lo&255);
      var K = [
        0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
        0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
        0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
        0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
        0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
        0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
        0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
        0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
      ];
      var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
      var rr = function (n, c) { return ((n >>> c) | (n << (32 - c))) >>> 0; };
      for (i = 0; i < byt.length; i += 64) {
        var w = new Array(64);
        for (j = 0; j < 16; j++)
          w[j] = ((byt[i+j*4]<<24)|(byt[i+j*4+1]<<16)|(byt[i+j*4+2]<<8)|byt[i+j*4+3]) >>> 0;
        for (j = 16; j < 64; j++) {
          var s0 = (rr(w[j-15],7)^rr(w[j-15],18)^(w[j-15]>>>3)) >>> 0;
          var s1 = (rr(w[j-2],17)^rr(w[j-2],19)^(w[j-2]>>>10)) >>> 0;
          w[j] = (w[j-16] + s0 + w[j-7] + s1) >>> 0;
        }
        var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
        for (j = 0; j < 64; j++) {
          var S1 = (rr(e,6)^rr(e,11)^rr(e,25)) >>> 0;
          var ch = ((e&f)^(~e&g)) >>> 0;
          var t1 = (h+S1+ch+K[j]+w[j]) >>> 0;
          var S0 = (rr(a,2)^rr(a,13)^rr(a,22)) >>> 0;
          var mj = ((a&b)^(a&c)^(b&c)) >>> 0;
          var t2 = (S0+mj) >>> 0;
          h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
        }
        H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
        H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
      }
      var hex = "";
      for (i = 0; i < 8; i++) { var sp = H[i].toString(16); while (sp.length < 8) sp = "0" + sp; hex += sp; }
      return hex;
    };

    // ---------- QR ENCODER: fixed version 16, level M, byte mode ----------
    // 81x81 modules, 453 data codewords, 10 RS blocks: 7 x (73,45) + 3 x (74,46), 28 EC codewords each.
    var QV = 16, QN = 81, QDATA = 453;
    var QBLK = [[73,45],[73,45],[73,45],[73,45],[73,45],[73,45],[73,45],[74,46],[74,46],[74,46]];
    var QALN = [6, 26, 50, 74];
    var QMAXB = QDATA - 3;   // 20 header bits + 4 terminator => max 428 bytes with slack for pad

    var qrEncode = function (str, fmap) {
      var i, j, k;
      var EXP = new Array(512), LOG = new Array(256), x = 1;
      for (i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
      for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
      var gmul = function (a, b) { return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]]; };

      var gen = [1];
      for (i = 0; i < 28; i++) {
        var ng = new Array(gen.length + 1);
        for (j = 0; j < ng.length; j++) ng[j] = 0;
        for (j = 0; j < gen.length; j++) {
          ng[j] ^= gen[j];
          ng[j + 1] ^= gmul(gen[j], EXP[i]);
        }
        gen = ng;
      }
      var rsEC = function (data) {
        var rem = new Array(28);
        for (var z = 0; z < 28; z++) rem[z] = 0;
        for (var di = 0; di < data.length; di++) {
          var fct = data[di] ^ rem[0];
          rem.shift(); rem.push(0);
          for (var ri = 0; ri < 28; ri++) rem[ri] ^= gmul(gen[ri + 1], fct);
        }
        return rem;
      };

      var bytes = [];
      for (i = 0; i < str.length; i++) bytes.push(str.charCodeAt(i) & 255);
      if (bytes.length > QMAXB) return null;

      var bits = [];
      var put = function (v, n) { for (var q = n - 1; q >= 0; q--) bits.push((v >>> q) & 1); };
      put(4, 4); put(bytes.length, 16);
      for (i = 0; i < bytes.length; i++) put(bytes[i], 8);
      var cap = QDATA * 8;
      for (i = 0; i < 4 && bits.length < cap; i++) bits.push(0);
      while (bits.length % 8) bits.push(0);
      var cw = [];
      for (i = 0; i < bits.length; i += 8) {
        var v = 0; for (j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
        cw.push(v);
      }
      for (k = 0; cw.length < QDATA; k++) cw.push(k % 2 === 0 ? 0xEC : 0x11);

      var dblocks = [], eblocks = [], pos = 0;
      for (i = 0; i < QBLK.length; i++) {
        var d = cw.slice(pos, pos + QBLK[i][1]); pos += QBLK[i][1];
        dblocks.push(d); eblocks.push(rsEC(d));
      }
      var fin = [], src = [], bst = [], acc = 0;
      for (i = 0; i < QBLK.length; i++) { bst.push(acc); acc += QBLK[i][1]; }
      for (i = 0; i < 46; i++)
        for (j = 0; j < dblocks.length; j++) if (i < dblocks[j].length) { fin.push(dblocks[j][i]); src.push(bst[j] + i); }
      for (i = 0; i < 28; i++)
        for (j = 0; j < eblocks.length; j++) { fin.push(eblocks[j][i]); src.push(-1); }

      var N = QN, M = [], F = [];
      for (i = 0; i < N; i++) { M.push(new Array(N).fill(0)); F.push(new Array(N).fill(false)); }
      var setF = function (r, c, v) { if (r >= 0 && r < N && c >= 0 && c < N) { M[r][c] = v; F[r][c] = true; } };

      var finder = function (r, c) {
        for (var a = -1; a <= 7; a++) for (var b = -1; b <= 7; b++) {
          var on = (a >= 0 && a <= 6 && (b === 0 || b === 6)) ||
                   (b >= 0 && b <= 6 && (a === 0 || a === 6)) ||
                   (a >= 2 && a <= 4 && b >= 2 && b <= 4);
          setF(r + a, c + b, on ? 1 : 0);
        }
      };
      finder(0, 0); finder(0, N - 7); finder(N - 7, 0);

      for (i = 8; i < N - 8; i++) { setF(6, i, i % 2 === 0 ? 1 : 0); setF(i, 6, i % 2 === 0 ? 1 : 0); }

      for (i = 0; i < QALN.length; i++) for (j = 0; j < QALN.length; j++) {
        var cr = QALN[i], cc = QALN[j];
        if ((cr <= 8 && cc <= 8) || (cr <= 8 && cc >= N - 9) || (cr >= N - 9 && cc <= 8)) continue;
        for (var a = -2; a <= 2; a++) for (var b = -2; b <= 2; b++)
          setF(cr + a, cc + b, (Math.max(Math.abs(a), Math.abs(b)) !== 1) ? 1 : 0);
      }

      // reserve format areas
      for (i = 0; i < 9; i++) { F[8][i] = true; F[i][8] = true; }
      for (i = 0; i < 8; i++) { F[8][N - 1 - i] = true; F[N - 1 - i][8] = true; }
      setF(N - 8, 8, 1);

      // version info (v >= 7)
      var vr = QV << 12, vg = 0x1F25;
      var bl = function (x) { var n = 0; while (x) { n++; x >>>= 1; } return n; };
      var vrem = vr;
      while (bl(vrem) - bl(vg) >= 0) vrem ^= vg << (bl(vrem) - bl(vg));
      var vbits = (QV << 12) | vrem;
      for (i = 0; i < 18; i++) {
        var vm = (vbits >> i) & 1;
        setF(Math.floor(i / 3), i % 3 + N - 11, vm);
        setF(i % 3 + N - 11, Math.floor(i / 3), vm);
      }

      // data placement
      var dbits = [];
      for (i = 0; i < fin.length; i++) for (j = 7; j >= 0; j--) dbits.push((fin[i] >> j) & 1);
      var LST = [[],[],[],[],[],[],[],[],[],[],[]];
      var DM = [], CL = [];
      for (i = 0; i < N; i++) { DM.push(new Array(N).fill(0)); CL.push(new Array(N).fill(0)); }
      var bi = 0, up = true;
      for (var col = N - 1; col > 0; col -= 2) {
        if (col === 6) col = 5;
        for (var n = 0; n < N; n++) {
          var r = up ? N - 1 - n : n;
          for (var cj = 0; cj < 2; cj++) {
            var c2 = col - cj;
            if (!F[r][c2]) {
              DM[r][c2] = bi < dbits.length ? dbits[bi] : 0;
              var kls = 0;
              if (bi < dbits.length) {
                var s = src[bi >> 3];
                if (s < 0) kls = 9;
                else {
                  var ab = s * 8 + (bi & 7);
                  if (ab < 20) kls = 1;
                  else {
                    var pb = (ab - 20) >> 3;
                    kls = pb < bytes.length ? 2 + fmap[pb] : 10;
                  }
                }
              }
              CL[r][c2] = kls;
              if (kls > 0) LST[kls].push(r * N + c2);
              bi++;
            }
          }
        }
        up = !up;
      }

      var maskFn = [
        function (r, c) { return (r + c) % 2 === 0; },
        function (r, c) { return r % 2 === 0; },
        function (r, c) { return c % 3 === 0; },
        function (r, c) { return (r + c) % 3 === 0; },
        function (r, c) { return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; },
        function (r, c) { return (r * c) % 2 + (r * c) % 3 === 0; },
        function (r, c) { return ((r * c) % 2 + (r * c) % 3) % 2 === 0; },
        function (r, c) { return ((r + c) % 2 + (r * c) % 3) % 2 === 0; }
      ];

      var fmtBits = function (mask) {
        var data = (0 << 3) | mask;           // level M = 00
        var rem = data << 10, g = 0x537;
        while (bl(rem) - bl(g) >= 0) rem ^= g << (bl(rem) - bl(g));
        return ((data << 10) | rem) ^ 0x5412;
      };

      var build = function (mask) {
        var G = [];
        for (var r = 0; r < N; r++) {
          var row = new Array(N);
          for (var c = 0; c < N; c++)
            row[c] = F[r][c] ? M[r][c] : (DM[r][c] ^ (maskFn[mask](r, c) ? 1 : 0));
          G.push(row);
        }
        var fb = fmtBits(mask);
        for (var q = 0; q < 15; q++) {
          var m = (fb >> q) & 1;
          if (q < 6) G[q][8] = m; else if (q < 8) G[q + 1][8] = m; else G[N - 15 + q][8] = m;
          if (q < 8) G[8][N - q - 1] = m; else if (q < 9) G[8][15 - q] = m; else G[8][15 - q - 1] = m;
        }
        G[N - 8][8] = 1;
        return G;
      };

      var penalty = function (G) {
        var p = 0, r, c, run, dark = 0;
        for (r = 0; r < N; r++) {
          run = 1;
          for (c = 1; c <= N; c++) {
            if (c < N && G[r][c] === G[r][c - 1]) run++;
            else { if (run >= 5) p += run - 2; run = 1; }
          }
        }
        for (c = 0; c < N; c++) {
          run = 1;
          for (r = 1; r <= N; r++) {
            if (r < N && G[r][c] === G[r - 1][c]) run++;
            else { if (run >= 5) p += run - 2; run = 1; }
          }
        }
        for (r = 0; r < N - 1; r++) for (c = 0; c < N - 1; c++) {
          var v = G[r][c];
          if (v === G[r][c + 1] && v === G[r + 1][c] && v === G[r + 1][c + 1]) p += 3;
        }
        var pat1 = [1,0,1,1,1,0,1,0,0,0,0], pat2 = [0,0,0,0,1,0,1,1,1,0,1];
        for (r = 0; r < N; r++) for (c = 0; c <= N - 11; c++) {
          var m1 = true, m2 = true, m3 = true, m4 = true;
          for (k = 0; k < 11; k++) {
            if (G[r][c + k] !== pat1[k]) m1 = false;
            if (G[r][c + k] !== pat2[k]) m2 = false;
            if (G[c + k][r] !== pat1[k]) m3 = false;
            if (G[c + k][r] !== pat2[k]) m4 = false;
          }
          if (m1) p += 40; if (m2) p += 40; if (m3) p += 40; if (m4) p += 40;
        }
        for (r = 0; r < N; r++) for (c = 0; c < N; c++) dark += G[r][c];
        var pct = dark * 100 / (N * N);
        p += Math.floor(Math.abs(pct - 50) / 5) * 10;
        return p;
      };

      var best = null, bestP = 1e18, bestM = 0;
      for (var mk = 0; mk < 8; mk++) {
        var G = build(mk), pp = penalty(G);
        if (pp < bestP) { bestP = pp; best = G; bestM = mk; }
      }
      var mids = [];
      for (k = 0; k < 11; k++) {
        if (LST[k].length) { var mi = LST[k][Math.floor(LST[k].length / 2)]; mids.push([Math.floor(mi / N), mi % N]); }
        else mids.push(null);
      }

      // read the finished grid back to text (mask removed, EC ignored)
      var rb = [], up2 = true;
      for (var col2 = N - 1; col2 > 0; col2 -= 2) {
        if (col2 === 6) col2 = 5;
        for (var n2 = 0; n2 < N; n2++) {
          var r2 = up2 ? N - 1 - n2 : n2;
          for (var cj2 = 0; cj2 < 2; cj2++) {
            var c3 = col2 - cj2;
            if (!F[r2][c3]) rb.push(best[r2][c3] ^ (maskFn[bestM](r2, c3) ? 1 : 0));
          }
        }
        up2 = !up2;
      }
      var fb2 = [];
      for (i = 0; i < fin.length; i++) { var vv = 0; for (j = 0; j < 8; j++) vv = (vv << 1) | rb[i * 8 + j]; fb2.push(vv); }
      var blks = [], kk2 = 0, allcw = [];
      for (i = 0; i < QBLK.length; i++) blks.push([]);
      for (i = 0; i < 46; i++) for (j = 0; j < QBLK.length; j++) if (i < QBLK[j][1]) blks[j].push(fb2[kk2++]);
      for (i = 0; i < blks.length; i++) allcw = allcw.concat(blks[i]);
      var tb = [];
      for (i = 0; i < allcw.length; i++) for (j = 7; j >= 0; j--) tb.push((allcw[i] >> j) & 1);
      var md = (tb[0] << 3) | (tb[1] << 2) | (tb[2] << 1) | tb[3];
      var ln = 0;
      for (i = 4; i < 20; i++) ln = (ln << 1) | tb[i];
      var rtxt = "";
      if (md === 4) for (i = 0; i < ln; i++) {
        var ch = 0;
        for (j = 0; j < 8; j++) ch = (ch << 1) | tb[20 + i * 8 + j];
        rtxt += String.fromCharCode(ch);
      }
      return { grid: best, mask: bestM, cls: CL, mids: mids, text: rtxt };
    };

    // ---------- SEED ----------
    var SEED =
      "(function(){var f=n=>Math.pow(3,n)," +
      "a=f(1),b=f(2)-a,c=f(3)-a," +
      "d=f(6)-a-b-c,e=a+b+c+d," +
      "o=a+b/2+c/3+d/6,es=a+b+c,os=a+b/2+c/3;" +
      "return[a,e,o,es,os]})()";

    var RES = null, VOID = null;
    try {
      RES = (new Function("return " + SEED))();
      if (!RES || RES.length !== 5) VOID = "seed returned no 5-tuple";
    } catch (err) { VOID = "seed did not run: " + String(err).slice(0, 40); }

    var FP = RES ? RES[0] : -1, EL = RES ? RES[1] : -1, OC = RES ? RES[2] : -1;
    var ES = RES ? RES[3] : -1, OS = RES ? RES[4] : -1;

    // ---------- INDEPENDENT CHECK (Moebius counts of exact Frobenius period) ----------
    var part = 0, PART_OK = false;
    if (RES) {
      var n1 = 3;
      var n2 = 9 - 3;
      var n3 = 27 - 3;
      var n6 = 729 - 27 - 9 + 3;
      part = n1 + n2 + n3 + n6;
      var orbits = n1 + n2 / 2 + n3 / 3 + n6 / 6;
      var shortE = n1 + n2 + n3;
      var shortO = n1 + n2 / 2 + n3 / 3;
      PART_OK = (part === EL) && (orbits === OC) && (shortE === ES) && (shortO === OS);
    }

    var PASS = (VOID === null) && (EL === 729) && (OC === 130) && (ES === 33) && (OS === 14) && PART_OK;
    var STATE = VOID ? "VOID" : (PASS ? "PASS" : "FAIL");

    // ---------- GENERATIONS (2 s each) ----------
    var PERIOD = 2;
    var GEN = Math.floor(t / PERIOD);
    var PH = (t % PERIOD) / PERIOD;
    var SAFE_GEN = PASS ? Math.max(0, GEN - 1) : 0;

    // ---------- GAME OF LIFE: frames computed by this script from S alone ----------
    var LW = 16;
    var lifeSeq = function (seedStr, n) {
      var hx = sha256(seedStr), cells = [], st = [], i, g;
      for (i = 0; i < 64; i++) {
        var nb = parseInt(hx.charAt(i), 16);
        for (var bb = 3; bb >= 0; bb--) cells.push((nb >> bb) & 1);
      }
      st.push(cells);
      for (g = 1; g <= n; g++) {
        var prev = st[g - 1], nxt = new Array(256);
        for (var y = 0; y < LW; y++) for (var x = 0; x < LW; x++) {
          var s = 0;
          for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++)
            if (dx || dy) s += prev[((y + dy + LW) % LW) * LW + ((x + dx + LW) % LW)];
          var me = prev[y * LW + x];
          nxt[y * LW + x] = (s === 3 || (me && s === 2)) ? 1 : 0;
        }
        st.push(nxt);
      }
      return st;
    };
    var lifeHex = function (c) {
      var h = "", i;
      for (i = 0; i < 256; i += 4) h += ((c[i] << 3) | (c[i + 1] << 2) | (c[i + 2] << 1) | c[i + 3]).toString(16);
      return h;
    };
    var mutHash = function (S0, g, L) { return sha256(S0 + "|mutation|" + g + "|" + lifeHex(L[g])); };
    var LIFE = lifeSeq(SEED, GEN + 4);

    var CONSTANT = "PQ2|QEF-GCPED|GF(3^6)|protocol-v1";
    var CONSTANT_HASH = sha256(CONSTANT);
    var QUARANTINE_HASH = sha256("G" + GEN + "|" + mutHash(SEED, GEN, LIFE));
    var SAFE_HASH = sha256("G" + SAFE_GEN + "|" + mutHash(SEED, SAFE_GEN, LIFE));

    var VERDICT = "V2|" + STATE + "|" + FP + "," + EL + "," + OC + "," + ES + "," + OS + "|P" + part;
    var B = sha256(VERDICT);
    var A = SAFE_HASH;

    var pieces = [
      ["PQ2|C=", 0], [CONSTANT_HASH, 1], ["|A=", 0], [A, 2], ["|B=", 0], [B, 3],
      ["|Q=", 0], [QUARANTINE_HASH, 4], ["|G=", 0], [String(GEN), 5], ["|S=", 0], [SEED, 6]
    ];
    var PAYLOAD = "", FMAP = [], FRANGE = [], pk, pj;
    for (pk = 0; pk < 7; pk++) FRANGE.push([-1, -1]);
    for (pk = 0; pk < pieces.length; pk++) {
      var pf = pieces[pk][1];
      if (pf > 0) FRANGE[pf] = [PAYLOAD.length, PAYLOAD.length + pieces[pk][0].length - 1];
      for (pj = 0; pj < pieces[pk][0].length; pj++) FMAP.push(pf);
      PAYLOAD += pieces[pk][0];
    }

    // ---------- REAL QR (cached per payload) ----------
    var QR = null;
    if (hs.__qrKey === PAYLOAD && hs.__qr) QR = hs.__qr;
    else {
      QR = qrEncode(PAYLOAD, FMAP);
      try { hs.__qrKey = PAYLOAD; hs.__qr = QR; } catch (e2) {}
    }

    // ---------- SELF-VERIFY: decode the QR modules, then recompute every field from S ----------
    var selfVerify = function (txt) {
      var res = { ok: false, f: { C: false, A: false, B: false, Q: false, G: false, S: false }, n: 0 };
      try {
        var get = function (tag, last) {
          var k = txt.indexOf("|" + tag + "=");
          if (k < 0) return null;
          k += tag.length + 2;
          if (last) return txt.slice(k);
          var e = txt.indexOf("|", k);
          return txt.slice(k, e < 0 ? txt.length : e);
        };
        var pc = get("C"), pa = get("A"), pb = get("B"), pq = get("Q"), pg = get("G"), ps = get("S", true);
        if (txt.slice(0, 4) !== "PQ2|" || ps === null || pg === null) return res;
        var R2 = (new Function("return " + ps))();
        var tupleOK = !!R2 && R2.length === 5;
        var m1 = 3, m2 = 9 - 3, m3 = 27 - 3, m6 = 729 - 27 - 9 + 3;
        var part2 = m1 + m2 + m3 + m6;
        var pass2 = tupleOK && R2[1] === 729 && R2[2] === 130 && R2[3] === 33 && R2[4] === 14 &&
                    part2 === R2[1] && (m1 + m2 / 2 + m3 / 3 + m6 / 6) === R2[2] &&
                    (m1 + m2 + m3) === R2[3] && (m1 + m2 / 2 + m3 / 3) === R2[4];
        var g = parseInt(pg, 10);
        var L2 = lifeSeq(ps, g);
        var sg = pass2 ? Math.max(0, g - 1) : 0;
        var ver = "V2|" + (pass2 ? "PASS" : "FAIL") + "|" + R2.join(",") + "|P" + part2;
        res.f.S = pass2;
        res.f.B = sha256(ver) === pb;
        res.f.C = sha256(CONSTANT) === pc;
        res.f.Q = sha256("G" + g + "|" + mutHash(ps, g, L2)) === pq;
        res.f.A = sha256("G" + sg + "|" + mutHash(ps, sg, L2)) === pa;
        res.f.G = String(g) === pg;
        for (var key in res.f) if (res.f[key]) res.n++;
        res.ok = res.n === 6;
      } catch (e3) { }
      return res;
    };
    var VER;
    if (hs.__vKey === PAYLOAD && hs.__v) VER = hs.__v;
    else {
      VER = selfVerify(QR ? QR.text : "");
      try { hs.__vKey = PAYLOAD; hs.__v = VER; } catch (e4) {}
    }
    if (hs.dbg) hs.dbg(QR, PAYLOAD, VER);

    // ---------- COLORS ----------
    var KEY_ON = true, OVERLAY_ON = true;
    var REV = [0, 0.45, 0.45, 0.34, 0.40, 0.42, 0.40, 0.45, 0.40, 0.62, 0.62];
    var KCOL = [
      BLK, C("505050"), C("5c5c5c"), C("0b4f9e"), C("0a6b34"), C("a01818"),
      C("8c5a00"), C("6a2cc0"), C("007070"), C("1d2b53"), C("4b3b2a")
    ];
    var KTAG = ["", "H", "T", "C", "A", "B", "Q", "G", "S", "EC", "P"];
    var colOf = function (k) { return (KEY_ON && PH >= REV[k]) ? KCOL[k] : BLK; };

    // ---------- HEADER + QR ----------
    tx("QEF-GCPED PSALMODY v0.6 — SELF-HOSTED LIFE FLOW", 24, 22, TXT, 12);
    tx("every pixel computed by this script from S | generation " + GEN + " | 2 s per generation | t=" +
       t.toFixed(1) + "s", 24, 38, GREY, 8);

    // ---------- TORUS: QR texture + Life + change edges ----------
    var TCX = 235, TCY = 285, TR = 118, Tr = 52, RZ = 3.4, DPHI = 157.63 * Math.PI / 180;
    var tang = t * 0.25, tca = Math.cos(tang), tsa = Math.sin(tang), tt = 0.95, tct = Math.cos(tt), tst = Math.sin(tt);
    var BRIGHT = [WH, C("b0b8d0"), C("b0b8d0"), BLUE, GREEN, RED, GOLD, PURPLE, TEAL, NAVYB, GREY];
    var tpt = function (u, v, sc, rot) {
      var x = (TR + Tr * Math.cos(v)) * Math.cos(u), y = (TR + Tr * Math.cos(v)) * Math.sin(u), z = Tr * Math.sin(v);
      var x2 = x * tca - y * tsa, y2 = x * tsa + y * tca, Y = (y2 * tct - z * tst) * 0.9;
      var cr = Math.cos(rot), sr = Math.sin(rot);
      return [TCX + sc * (x2 * cr - Y * sr), TCY + sc * (x2 * sr + Y * cr)];
    };
    var tvis = function (u, v) {
      var nx = Math.cos(v) * Math.cos(u), ny = Math.cos(v) * Math.sin(u), nz = Math.sin(v);
      return ((nx * tsa + ny * tca) * tst + nz * tct) > 0.02;
    };
    var tseg = function (u0, v0, u1, v1, sc, rot, col, w) {
      if (!tvis((u0 + u1) / 2, (v0 + v1) / 2)) { return; }
      var a = tpt(u0, v0, sc, rot), b = tpt(u1, v1, sc, rot);
      out.push(hs.line(a[0] * S, a[1] * S, b[0] * S, b[1] * S, { stroke: col, width: Math.max(1, w * S) }));
    };
    var tcell = function (x, y, sc, rot, col, w) {
      var TP = 2 * Math.PI, u0 = TP * x / LW, u1 = TP * (x + 1) / LW, v0 = TP * y / LW, v1 = TP * (y + 1) / LW, i, a0, a1;
      for (i = 0; i < 3; i++) {
        a0 = u0 + (u1 - u0) * i / 3; a1 = u0 + (u1 - u0) * (i + 1) / 3;
        tseg(a0, v0, a1, v0, sc, rot, col, w); tseg(a0, v1, a1, v1, sc, rot, col, w);
        a0 = v0 + (v1 - v0) * i / 3; a1 = v0 + (v1 - v0) * (i + 1) / 3;
        tseg(u0, a0, u0, a1, sc, rot, col, w); tseg(u1, a0, u1, a1, sc, rot, col, w);
      }
    };
    for (var tk = 4; tk >= 0; tk--) {
      var tg = GEN - tk;
      if (tg < 0 || tg >= LIFE.length) { continue; }
      var tsc = Math.pow(RZ, -(tk + PH)), trot = (tk + PH) * DPHI;
      if (tsc * (TR + Tr) < 6) { continue; }
      var tcol = tk === 0 ? GOLD : (tk === 1 ? GREEN : NAVYB), ti, tj, TP2 = 2 * Math.PI;
      for (ti = 0; ti < 12; ti++) { for (tj = 0; tj < 24; tj++) { tseg(TP2 * ti / 12, TP2 * tj / 24, TP2 * ti / 12, TP2 * (tj + 1) / 24, tsc, trot, DIM, 1); } }
      for (ti = 0; ti < 6; ti++) { for (tj = 0; tj < 36; tj++) { tseg(TP2 * tj / 36, TP2 * ti / 6, TP2 * (tj + 1) / 36, TP2 * ti / 6, tsc, trot, DIM, 1); } }
      if (tk === 0 && QR) {
        var qs = tsc > 0.6 ? 1 : (tsc > 0.25 ? 3 : 9), qr0, qc0, qrr, qcc, tu, tv, tp2, kc, kcol;
        for (qr0 = 0; qr0 < QN; qr0 += qs) {
          for (qc0 = 0; qc0 < QN; qc0 += qs) {
            qrr = Math.min(QN - 1, qr0 + (qs >> 1)); qcc = Math.min(QN - 1, qc0 + (qs >> 1));
            if (!QR.grid[qrr][qcc]) { continue; }
            tu = TP2 * (qc0 + qs / 2) / QN; tv = TP2 * (qr0 + qs / 2) / QN;
            if (!tvis(tu, tv)) { continue; }
            kc = QR.cls[qrr][qcc]; kcol = (KEY_ON && PH >= REV[kc]) ? BRIGHT[kc] : WH;
            tp2 = tpt(tu, tv, tsc, trot);
            out.push(hs.circle(tp2[0] * S, tp2[1] * S, Math.max(0.7, 2.3 * tsc * qs * 0.7) * S, { fill: kcol }));
          }
        }
      }
      var cur = LIFE[tg], prv = tg > 0 ? LIFE[tg - 1] : cur, lx, ly, s1, p1;
      for (ly = 0; ly < LW; ly++) {
        for (lx = 0; lx < LW; lx++) {
          s1 = cur[ly * LW + lx]; p1 = prv[ly * LW + lx];
          if (s1 && p1) { tcell(lx, ly, tsc, trot, tcol, 1); }
          else if (s1) { tcell(lx, ly, tsc, trot, GREEN, 2); }
          else if (p1) { tcell(lx, ly, tsc, trot, RED, 2); }
        }
      }
    }
    tx("QR on the torus (light-on-dark) | Life wraps on the same surface", 40, 470, TXT, 8);
    tx("green edge = born since previous version, red = died; each inner torus is an older version", 40, 482, GREY, 7);

   return out;
  })(hs);
}
