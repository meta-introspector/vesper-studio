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
    var DIM = C("202943"), WH = C("ffffff"), BLK = C("000000");
    var AMBER = C("ffbd66"), PURPLE = C("c5a1ff");

    var out = [], t = hs.t;

    var tx = function (s, x, y, col, z) {
      out.push(hs.text(String(s), x * S, y * S, {
        fill: col,
        size: Math.max(6, z * S)
      }));
    };

    var rc = function (x, y, w, h, col) {
      out.push(hs.rect(
        x * S, y * S,
        Math.max(1, w) * S,
        Math.max(1, h) * S,
        { fill: col }
      ));
    };

    // ============================================================
    // SHA-256
    // ============================================================

    var sha256 = function (m) {
      var i, j, ml = m.length * 8, byt = [];

      for (i = 0; i < m.length; i++)
        byt.push(m.charCodeAt(i) & 0xFF);

      byt.push(0x80);
      while (byt.length % 64 !== 56) byt.push(0);

      var hi = Math.floor(ml / 4294967296), lo = ml >>> 0;

      byt.push(
        (hi >>> 24) & 255, (hi >>> 16) & 255,
        (hi >>> 8) & 255, hi & 255,
        (lo >>> 24) & 255, (lo >>> 16) & 255,
        (lo >>> 8) & 255, lo & 255
      );

      var K = [
        0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,
        0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
        0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,
        0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
        0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,
        0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
        0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,
        0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
        0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,
        0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
        0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,
        0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
        0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,
        0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
        0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,
        0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
      ];

      var H = [
        0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,
        0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19
      ];

      var rr = function (n, c) {
        return ((n >>> c) | (n << (32 - c))) >>> 0;
      };

      for (i = 0; i < byt.length; i += 64) {
        var w = new Array(64);

        for (j = 0; j < 16; j++) {
          w[j] = (
            (byt[i+j*4] << 24) |
            (byt[i+j*4+1] << 16) |
            (byt[i+j*4+2] << 8) |
            byt[i+j*4+3]
          ) >>> 0;
        }

        for (j = 16; j < 64; j++) {
          var s0 = (
            rr(w[j-15],7) ^
            rr(w[j-15],18) ^
            (w[j-15] >>> 3)
          ) >>> 0;

          var s1 = (
            rr(w[j-2],17) ^
            rr(w[j-2],19) ^
            (w[j-2] >>> 10)
          ) >>> 0;

          w[j] = (
            w[j-16] + s0 + w[j-7] + s1
          ) >>> 0;
        }

        var a=H[0], b=H[1], c=H[2], d=H[3];
        var e=H[4], f=H[5], g=H[6], h=H[7];

        for (j = 0; j < 64; j++) {
          var S1 = (rr(e,6)^rr(e,11)^rr(e,25)) >>> 0;
          var ch = ((e&f)^(~e&g)) >>> 0;
          var t1 = (h+S1+ch+K[j]+w[j]) >>> 0;

          var S0 = (rr(a,2)^rr(a,13)^rr(a,22)) >>> 0;
          var mj = ((a&b)^(a&c)^(b&c)) >>> 0;
          var t2 = (S0+mj) >>> 0;

          h=g; g=f; f=e; e=(d+t1)>>>0;
          d=c; c=b; b=a; a=(t1+t2)>>>0;
        }

        H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0;
        H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
        H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0;
        H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
      }

      var hex = "";

      for (i = 0; i < 8; i++) {
        var sp = H[i].toString(16);
        while (sp.length < 8) sp = "0" + sp;
        hex += sp;
      }

      return hex;
    };

    // ============================================================
    // SEED: five derived values
    // ============================================================

    var SEED =
      "(function(){var f=n=>Math.pow(3,n)," +
      "a=f(1),b=f(2)-a,c=f(3)-a," +
      "d=f(6)-a-b-c,e=a+b+c+d," +
      "o=a+b/2+c/3+d/6,es=a+b+c,os=a+b/2+c/3;" +
      "return[a,e,o,es,os]})()";

    var RES = null, VOID = null;

    try {
      RES = (new Function(SEED))();
      if (!RES || RES.length !== 5)
        VOID = "seed returned no 5-tuple";
    } catch (err) {
      VOID = "seed did not run: " + String(err).slice(0, 40);
    }

    var FP = RES ? RES[0] : -1;
    var EL = RES ? RES[1] : -1;
    var OC = RES ? RES[2] : -1;
    var ES = RES ? RES[3] : -1;
    var OS = RES ? RES[4] : -1;

    // ============================================================
    // INDEPENDENT PARTITION CHECK
    // ============================================================

    var part = 0;

    if (RES) {
      var n1 = FP;
      var n2 = 3 * 3 - FP;
      var n3 = 3 * 3 * 3 - FP;
      var n6 = EL - n1 - n2 - n3;

      part = n1 * 1 + n2 * 2 + n3 * 3 + n6 * 6;
    }

    var PART_OK = (part === EL) && (EL === 729);

    var PASS =
      (VOID === null) &&
      (EL === 729) &&
      (OC === 130) &&
      (ES === 33) &&
      (OS === 14) &&
      PART_OK;

    var STATE = VOID ? "VOID" : (PASS ? "PASS" : "FAIL");

    // ============================================================
    // GENERATIONAL EVOLUTION
    // ============================================================

    var PERIOD = 5;
    var GEN = Math.floor(t / PERIOD);

    // Generation 0 is the root.
    // A candidate is promoted only at the next boundary
    // if its previous generation passed.
    var SAFE_GEN = PASS ? Math.max(0, GEN - 1) : 0;

    // ============================================================
    // CONSTANT ZONE
    // ============================================================

    var CONSTANT =
      "PQ2|QEF-GCPED|GF(3^6)|protocol-v1";

    var CONSTANT_HASH = sha256(CONSTANT);

    // ============================================================
    // QUARANTINE ZONE
    // ============================================================

    // Deterministic mutation per generation.
    // The seed is retained; the mutation digest evolves.
    var MUTATION = sha256(
      SEED + "|mutation|" + GEN
    );

    var CANDIDATE =
      "G" + GEN + "|" + MUTATION;

    var QUARANTINE_HASH = sha256(CANDIDATE);

    // ============================================================
    // SAFE ZONE
    // ============================================================

    // Accepted predecessor candidate.
    var ACCEPTED_MUTATION = sha256(
      SEED + "|mutation|" + SAFE_GEN
    );

    var ACCEPTED =
      "G" + SAFE_GEN + "|" + ACCEPTED_MUTATION;

    var SAFE_HASH = sha256(ACCEPTED);

    // ============================================================
    // VERDICT AND LINEAGE
    // ============================================================

    var VERDICT =
      "V2|" + STATE + "|" +
      FP + "," + EL + "," + OC + "," + ES + "," + OS +
      "|P" + part;

    var B = sha256(VERDICT);
    var A = SAFE_HASH;

    var PAYLOAD =
      "PQ2" +
      "|C=" + CONSTANT_HASH +
      "|A=" + A +
      "|B=" + B +
      "|Q=" + QUARANTINE_HASH +
      "|G=" + GEN +
      "|S=" + SEED;

    // ============================================================
    // THREE-ZONE SIGN GLYPH
    // Geometry only: not a decoder-compatible QR.
    // ============================================================

    var N = 57, mod = [];

    for (var i = 0; i < N; i++)
      mod.push(new Array(N).fill(0));

    var placeFinder = function (r, c) {
      for (var i = 0; i < 7; i++) {
        for (var j = 0; j < 7; j++) {
          mod[r+i][c+j] =
            (i === 0 || i === 6 ||
             j === 0 || j === 6 ||
             (i >= 2 && i <= 4 &&
              j >= 2 && j <= 4)) ? 1 : 0;
        }
      }
    };

    placeFinder(0, 0);
    placeFinder(0, N - 7);
    placeFinder(N - 7, 0);

    for (var i = 8; i < N - 8; i++) {
      mod[6][i] = i % 2 === 0 ? 1 : 0;
      mod[i][6] = i % 2 === 0 ? 1 : 0;
    }

    var ap = [6, 28, 50];

    for (var ai = 0; ai < 3; ai++) {
      for (var aj = 0; aj < 3; aj++) {
        var cr = ap[ai], cc = ap[aj];

        if (
          (cr < 9 && cc < 9) ||
          (cr < 9 && cc > N - 9) ||
          (cr > N - 9 && cc < 9)
        ) continue;

        for (var i = -2; i <= 2; i++) {
          for (var j = -2; j <= 2; j++) {
            mod[cr+i][cc+j] =
              (Math.abs(i) === 2 ||
               Math.abs(j) === 2 ||
               (i === 0 && j === 0)) ? 1 : 0;
          }
        }
      }
    }

    mod[N - 8][8] = 1;

    var isFunc = function (i, j) {
      if (
        (i < 9 && j < 9) ||
        (i < 9 && j > N - 10) ||
        (i > N - 10 && j < 9)
      ) return true;

      if (i === 6 || j === 6) return true;

      for (var k = 0; k < 3; k++) {
        for (var l = 0; l < 3; l++) {
          var cr = ap[k], cc = ap[l];

          if (
            (cr < 9 && cc < 9) ||
            (cr < 9 && cc > N - 9) ||
            (cr > N - 9 && cc < 9)
          ) continue;

          if (
            Math.abs(i - cr) <= 2 &&
            Math.abs(j - cc) <= 2
          ) return true;
        }
      }

      return false;
    };

    // Separate digest streams for the three regions.
    var streams = [
      CONSTANT_HASH,
      SAFE_HASH,
      QUARANTINE_HASH
    ];

    var zoneBits = streams.map(function (h) {
      var bits = [];

      for (var i = 0; i < h.length; i++) {
        var v = parseInt(h[i], 16);

        for (var j = 3; j >= 0; j--)
          bits.push((v >> j) & 1);
      }

      return bits;
    });

    var counters = [0, 0, 0];

    for (var i = 0; i < N; i++) {
      for (var j = 0; j < N; j++) {
        if (isFunc(i, j)) continue;

        // Three vertical mutation regions.
        var zone = j < 19 ? 0 : (j < 38 ? 1 : 2);
        var bits = zoneBits[zone];

        mod[i][j] = bits[counters[zone] % bits.length];
        counters[zone]++;
      }
    }

    // ============================================================
    // RENDER: QR-LIKE GLYPH
    // ============================================================

    tx(
      "QEF-GCPED PSALMODY v0.3 — QUARANTINED EVOLUTION",
      24, 24, TXT, 12
    );

    tx(
      "root lineage | generation " + GEN +
      " | t=" + t.toFixed(1) + "s",
      24, 44, GREY, 9
    );

    var ms = 5, qx = 40, qy = 76;
    var qsz = N * ms, qz = 4 * ms;

    rc(qx - qz, qy - qz, qsz + 2 * qz, qsz + 2 * qz, WH);

    // Render three regions with separate visual accents.
    for (var i = 0; i < N; i++) {
      for (var j = 0; j < N; j++) {
        if (!mod[i][j]) continue;

        var col = j < 19 ? BLK : (j < 38 ? BLK : BLK);

        rc(
          qx + j * ms,
          qy + i * ms,
          ms, ms, col
        );
      }
    }

    tx(
      "CONSTANT | SAFE | QUARANTINE",
      qx - qz, qy + qsz + qz + 10, TXT, 8
    );

    tx(
      "three hash streams; regenerated glyph; not a decoder-compatible QR",
      qx - qz, qy + qsz + qz + 22, RED, 7
    );

    // ============================================================
    // DERIVED VALUES
    // ============================================================

    var rx = 440;

    tx("DERIVED BY SEED", rx, 78, GOLD, 11);

    var labels = [
      "fixpoints",
      "elements",
      "orbitCount",
      "elementsShortOrbit",
      "orbitsShortOrbit"
    ];

    var vals = [FP, EL, OC, ES, OS];

    for (var i = 0; i < 5; i++) {
      tx(labels[i], rx, 101 + i * 18, GREY, 10);
      tx(
        String(vals[i]),
        rx + 260, 101 + i * 18,
        PASS ? WH : RED, 13
      );
    }

    // ============================================================
    // PARTITION
    // ============================================================

    tx("DERIVATION", rx, 202, GOLD, 10);

    tx(
      "3^1 = 3   3^2-3 = 6   3^3-3 = 24",
      rx, 219, BLUE, 9
    );

    tx(
      "3^6-3-6-24 = 696",
      rx, 233, BLUE, 9
    );

    tx(
      "sum = 729 elements, 130 orbits",
      rx, 247, BLUE, 9
    );

    tx(
      "33 elements have short orbits, in 14 orbits",
      rx, 261, BLUE, 9
    );

    tx(
      "partition = " + part + (PART_OK ? " OK" : " BROKEN"),
      rx, 278, PART_OK ? GREEN : RED, 9
    );

    // ============================================================
    // SEED
    // ============================================================

    tx("SEED (" + SEED.length + " bytes)", rx, 304, GOLD, 10);

    var sl = SEED.match(/.{1,100}/g) || [SEED];

    for (var i = 0; i < Math.min(sl.length, 2); i++)
      tx("  " + sl[i], rx, 319 + i * 11, BLUE, 7);

    // ============================================================
    // PAYLOAD
    // ============================================================

    tx("PAYLOAD (" + PAYLOAD.length + " bytes)", rx, 350, GOLD, 10);

    var pl = PAYLOAD.match(/.{1,86}/g) || [PAYLOAD];

    for (var i = 0; i < Math.min(pl.length, 4); i++)
      tx("  " + pl[i], rx, 364 + i * 10, TXT, 7);

    // ============================================================
    // VERDICT
    // ============================================================

    var pulse = 11 + 2 * Math.sin(t * 4);

    tx(
      "VERDICT  " + STATE,
      rx, 413,
      PASS ? GREEN : (VOID ? GOLD : RED),
      pulse
    );

    if (VOID)
      tx(VOID, rx, 429, RED, 8);

    tx("B = " + B.slice(0, 32), rx, 444, GREY, 8);
    tx("A = " + A.slice(0, 32), rx, 456, GREY, 8);

    // ============================================================
    // EVOLUTION DISPLAY
    // ============================================================

    tx("GENERATION " + GEN, rx, 477, GOLD, 10);

    var zx = rx, zy = 488;

    // Constant
    rc(zx, zy, 145, 5, BLUE);

    // Safe
    rc(zx + 155, zy, 145, 5, GREEN);

    // Quarantine
    rc(zx + 310, zy, 145, 5, GOLD);

    tx("CONSTANT", zx, 484, BLUE, 7);
    tx("SAFE G" + SAFE_GEN, zx + 155, 484, GREEN, 7);
    tx("QUARANTINE G" + GEN, zx + 310, 484, GOLD, 7);

    tx(
      CONSTANT_HASH.slice(0, 12),
      zx, 503, BLUE, 7
    );

    tx(
      SAFE_HASH.slice(0, 12),
      zx + 155, 503, GREEN, 7
    );

    tx(
      QUARANTINE_HASH.slice(0, 12),
      zx + 310, 503, GOLD, 7
    );

    // ============================================================
    // TIMELINE
    // ============================================================

    rc(24, 525, 912, 3, DIM);

    rc(
      24, 525,
      912 * Math.min(1, t / 40),
      3, GREEN
    );

    tx(
      "MUTATE IN QUARANTINE  |  EVALUATE  |  PROMOTE TO SAFE  |  INHERIT",
      24, 538, GREY, 8
    );

    return out;
  })(hs);
}
