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
https://vesper.cicada71.net/#p=zrVptb9u4sv7eX_FcHZxCjmlHkl9j1y1y2-y2QLYNmiy6iyAXkCU5VqxIhkTHdnfz3y9mSMmU7XR3cU6BtjI5M5wZDueNLIIojXDWdza9roPZskDHQbjKfRlnKXrdV1M_WNzn2SoN8S-n75y53qunOFpjg5bX7rfbXruPLX23vVeviiCPlxJ_vALySK7yFPZslQZMy54XDZ4Bnvwc15jQUHsdh3KO169Rfb-F08C73e9TYg8juOMK-eN7THAt8zi9b8_y7PH93M_fZ2Fkd3qNHRQBGcs38EfJ1cf3aGI-xvMO-H8vf73ABO9ta-CHg9nMagj8_OXygxqbzcLu4IzHvl5cfNaA3mzmD2nw60UFN_AGHg3d_HajhoJZOJw5lsHXz18vfldz_emgc-YQ-E9f1UjH7_oDHvn2sSRJf2jkw6df1JDndzo9Brr6VeMFvWGgoG4-fdYruz3P7_bMlbOVxAS3dwL0_7xoS4Evv2GCjiPwhZgaegLfMMGZ4wh8JBa6niNw9QkT_OLLefvq0_hVRS8q5LeakguB4ruhaLVHdtFoJ1F6L-c4QfEdJ3Da_Zr25WafzEZgKxBkCVEU8JPSeEAUJvTPn3_C7Y0Zf0P4m7EGiGew_QSTyQRWYBE7ah4t5rjk8hTeGM-IkiKqoeQvoozxrJfIVrK9XBVzMmEZbaRdSSpgf_kNTWw2DZzgmn7-jia2-tcfmMVJMtKSxd-jkdLro7-x-0Jp57qB54beNkNJSVpTki8wFQg8gVArar3TkclfEqeRrZjyazxNq180F3i1ybBiuJB5tog0y3wmDZ5dAXvNW9F4mfMwkzXW1ebmzDbp2uQ2iPMgKfk9rsP8QJW8qrliHhxZcC0wr9akHV-Ts2Hno7xOnZM8CuQP-Vir_-YvsWMyNN38iCGBdUjLJ6me2aBJs9vd7Jgnq-HyixzZC0BqavMCUA3AnDS1GKf3NbaDjUBQbV3N4gh-IeC7Ar5XnsRZlsNeYAJnjAXeoDscY9Fs7rAA38UEC5zAwwn5mVMG8j2KDws0lV2ZcxVmktoByUrmwPYYZIXtuw1i0Rwu4lQPH0J7x6F5WAlYrve8b9RB4j8ua9p5EqBDafi_6pj4Qn_HqT0VeNoz1-KxfrSJhI-JWoOQHQG3MS7J-jjhv3YHLdaNXyeXRPnyiK-YGZz5aMKeoqVcwozRGf_0BK1WqwU5j_A9S8kCimAePUYjZGGIML6PZYFgJZFk6X0sV2GEOJUZXEcgeorSGogvaxCK9Mlpxel9lH1Q4Ca7SZYKwhVI6wZGh4hmyS6GDrnwTt8hS6ZhX6KJMx51h45AWOhgtxB4eski0wODJMewwL_hcTRgr7DByQSuM8ZTGQZpH8_0ns6SLMvtDW3pBq0Jnqqo8ge2fwNzS5jbErPiIyyUJ3raM8EqtwqLA0ebR_ekQFOXYSGwqGsxx4R8TZY6I7RYVUmWuiOltcSXNHymPt0Rzhw8C8QC65oOY6XDGG-wGCM-1GFc1-Ga9ihv00pogT_UVjlj_QvNCcLiNr7DCdZ6kJxDOUuDO_VoBZdkfanJ-tIk68sjZAl2Us2aZPc0nB8o-P2nm08XlLveashb63O0xu9ZvrAEuk574HpDgdag23acvoDlWgLW5yyXc5w_Rnkc-CmWiZ9ad6KicJmlYZZaAj233XMGXYGW03a9wVDA6naJwMUqz5aRiXOTLbaZJdDptfuDvifgds7a_Z7TEbCGvOiFX0icF7Fvol1vwzTaWgKtTqc97A-HAm7PbXvOGSH2GfH6gtHgpyG-BJGf1km895cRbrJ1qqmced0zAXfY7npdV8DyBkTkMStkssX5jESuceBnuPJXCTHf8jrtXs_pCbS6_Xa_0yEmej1mIlvtVGbdMfrdbh8uv3ASzrtx697dencCl-c3tTH3TuAD7VXlZOzLL58ZTqDfMPLYa0K8JR_bF6D963oCva6xXiEpEEq8wfXNrXuHd6CSxNYDHg24xkCHBjyM0GkY6bdMmEaLIAp5fyewooEEp7DVEPm1ux2Agfv5_Bdld5YL9s1h7CcIslUqC0wjXxakNU_NFetYBnNM_XQxgo909TiNcsQFfCx9OSfITkmFne_3LHtUPpoGL_xcAXWBx0jmcUCRICrg3_txWkgssySWceAnatwyFPX-_Mo8HhYvgBBFlIYFQixXSREVsB094jqNMS8azP1clgJFT1G-ZbHYCmk-X6UqGK0erdKarMgP5koGJPH9XBbI0gjZDDJKEWSp9ANZIE5BQibRU5SMeGqa-2kwjwoso1yNUzK-UZ_Fjv6PIx5RKmQeL4u_inw7yB3tMAriR6VCkot3R2v7Po9D2D7CqIjv08YYF22330XgJwmBBllIm5FH-xsBO4_8pGHtn5ZY4EH9Oqhb2K60NXpdlcl2uvWM9ua3m2O1iufsZfwHxMkY9mj3hnXaVAwfI-52fkCcM3O1vECvoz_OypE99qlu_udkcKKzL4lT9Lo6BTsgrvoBFfnpxm5RIsT_fEMTnqqj1cdPXwU80_GE9TQtNBK0UIVOcizkasJdhkbBlf2RDq1GZP_yK3kypz0QuPqZv9yhwM_nV_zdE5BSeZyW-llIOnQ6S3IE_CDgsF5LlhydLTl4gw_XupKn3xzzFQ2lUz8IGmMm0pwwL02ES_vD9e3CuaM08-pnNImbXcDlRHpFCUnLFci5TnSE9hLX2U9-rgaSmCtIPykigTBLoyprdAQRuFJu5R_yXiUTxEZKsDt2BQoaYOloQEB-jYiJgnKGL7_eCMiLNCR10niT8ElCgcViV6PQXkmJtxMGJnWZojUnSJ2xIU-zeZDi7CgUjskytN4WztgY09BvmCm2JlYp2zYzWDzaBNBiaqckR8NcssyrjAEc0LAp1VJU1DKnsLX0jca4hqp2gfJtd4zFAm-UxIu9nNtgXilzsVDm8mYCyXJUe1xXUU3q1j56g9TGBf7x2Tdw2s6AC2-2L5mvon3q9V97u1dxZUq9w9hPKzkJyCQ1msgq_9bxUvBN0zT3jg8VRe7A4UJ2Ao_SKeoKuj1HICcTof3T9bM7rMyF-1VlQf9VaE_sUZVpzvS8cspt9xq10_WgtvWBdony7YfDQ3VO6XnfQUuZz0PjCCOA3JT9swf8m1ICXau77tCs1s_LYt0Yp3L9vIEm-twgpURUcNdvXOeD-gnnVOfnuwkt55GFvJdWogl3IPDA3temI_hWeWm1PcEqv2uAyirqYXMDecS9ZeX4D81hRk6r7xxRS9necDueydusqHjbTRBvaoIxBi9hDA4xvn0U6FashZnUq545dRoqZFSUdtOKUjU9VM76nY6MHH4r8nJjW3yErJLVF5ahqe5frIUmevuLaUvtVCty8j7P1lQUW9axM7fzvkZMY4zmBOrEoQkL1u7Ykb8pt34fnCxgB0kCU6aeRCEvrUq9ESw0FZbgxKBz5qmdcPs1XUk_v4-kAv9w3X7I4tS2QG1-wuqSio5KHGymbFbkFNb06e3sarqxabrFJDRAE12mp3MU93DDVKrMCS7vHeEQ5ik8VTZxkkgMmYfvHwfhqZ8_cVCrbUx1vDiPGCmSE3a_eGeE_xHIdUy5da9YXJDpdPtkRYa_yQN7utkQ3-SZeM0TuJ5AxxPmz9oyxmFuHHNdVd5A6zdZJy6V8OUG1TXzbJ7yKbNiqFX_1qi13TDqICp0ytJvb0c82omjW6K2X8CjOlct1Tu-lJaLA1BDrdAiN-t1-hU8Ffy5RSXcxrYcy4DqGLKXUOaZ1HskUFDUYuh8lf5nGVy6l8Hdc-JyaExp-pdGlO5siJR6wuDcjT412KgvrwVBi1RKKCRQk7ggLNZjPTMk_ugG4s8_95nUlwHFhvRD3AikW337KOBRJFYqTDdjpcF0a2YuvPKLojv7Vki7x5aEIsPMz9nh1HIdWGRtNMxyHBhcl3wNe7CavRnXa2XJ4tZLliSqtUb7tdboCicYcDBoCCw3ZAvpKkkEltvy-6WmZP-gKcmtz63KZJuIcYLesHaQLS7_WUg71ouSk8y3Kr_Q1tw1jn-VBzmcBx1Lg0qP7KmcDE084AT9oQB3aolX0sHr1xQ94jvW0YOZT6qY7BEfjPMOZxhR6ONv7Zbsks47dZWt4m4tGzeyLD7OnpbM6wvssPl2eqRzKXc_l3qu2a_GOpQ2NaRVUpHE-4UKbej_TNQ2aoNfbhzeXDJ5LTEJWJq8mYxrc9h4Y20N-XZPWt18siommrB3OqakzSIuHW3pFkY8YMJb5VxDYDAsbaFXclWzhf1snzjw6Qo8W99HeUtul1VnrpDRslCtuiiJApnlWC0R0rG9LwRNpDybRhup-1vrLF8Uu0E2VavMHvpH8gBavq87WnR2XafqiI3gOv_XJ9mF4zj0F2FcyDgNJDcIC8F9NIr4QZQk3FCjZmGtY2W9nIQcOfXe3k3hd_PQ9w4Ofb_REJhhAv6BFhbfBXLeZb7isD9cCyy-NwRyd3-QT64Za_gOk4u9rm7cUhU84zSyS67ZafcbAmsiT1dndu7wlQMR1x_3NO_W591y3lXzSQ3flxqfP3jerc-75TzjmwxfXXIhJ3BF7RxKza7oncWQcoIrepTR2WUzBP-42bs-M_pIV5dk9kmGFtZc8ttrV3-f4OrbmC53Hrd1fN_Epy7O1UcqnxMfLSSKSOLq7xNcfawuH8ub0f1r0SQTmMfHLkZpprKDeVy_GtURIkuvl6pAtxffjVslwedIIJhDZerf78wnICWe6Z4IgW-MnOomyjGvoswUMUjsx01pCxTr-PmKjJb08OZSKM1efaNfNwL70HYwL2-vj-CgdYDwA_If6Sy8hdP28E498BnRAx_1HstqvByPzLpcXaBSsK0t-1CuOmalbZ6oqrm6pHi0eSIKFcvqecKTElf9z6ZB1TBV7ZVX1SFEVxL0DuJvxEvFXrDPnv2Apqr26mwGeKs46zOnAd6UjFL6yY2TWrjbBJpfOlaqeg_mu_CpHVhfxzuD5-f9jphpQvrW0TGvHWv5xlbd4tuP29IpHDeNm0qbDYHt9AhSzTwM8JrJkt1sfXIXTKXFP_5LprNl0zFZ2jOdrTKdG9qQrTIdzaMyHWbuqTJs9eO_ZjrbYJ-9F0xny6ZDnA2ZUzadyskND02H-aUotw1UHviPzGdXdvGhvlGbQ6eGs2Wjp8YXAht1AC6_fG4IhFsl0-X5TcP0bOFGWf_r14Sws3z6vVXSqc835hZQHhluiKogKb5efNB1W3X_HHLh6vDCnOV8vdBJTq1npcqqqpuyS7onFH1fv67n3wyueiPxQSelytIKBPOsoGsyLkBUy-M-kyrJoFp1rz1CjKzDiGK7jsJ0Est4Pd_N6DOqIrGZHPkzWbY0VM6vUwficaQSn7hQM7zQ2wlcvONF2zL7Kd5Eoe1QO6I24jWYAAgjmxlXhtOtojU3aM0PaM1_RKu8U7T9KT3lJHIcO_l9riJ8AtdVImDxCOknSaPMEodOVUAaeWs9TzZ1QPeYWv4qBL-DVUnE-XLJk6VQ9m47-fZ2EVGyywNMLZjrzNHxXsoca69VsnXx4wpx2KilfCRREMutltvrmpWbkneXyEaw-_relhTlnmkM1bOtMPQFbBZS57Jbka2KAAZaZ3kSMlF6y9E_AHqhUiUBjxarQWf3niG-Ewj7tccMQYefPQQdfulAGeyW_EXf09Vtt1-rboPOLd1iEe_brT5Og3onK-ybLUbWBYFqXewBW03ezM5t506rZFtVawewrOkKvk2X_eeSLJ7Pmp7o3mm1GYR6Bx0z7osa1Yh63aDuwx9WhVSvCbIsD-PUlxFf_ysDn2X54whp5OfTLZZZTC8Nijnh-Vjm0SzelEeFmNDds5pZKTNQd-2zLEmyNeZxITOqU9NMwuer-xHUex1IfxEVkOusvJ7v8IHoNuhBM5dVtZdBGl7Zjzqyxxq8exZcPR5QrwUwj_Ko5KaQfhr6eTgms5n7xVw96llGKS6zQD3yf1-9JiAvTA8IkEd0rJ-ioqzxnMMCU22HTuezlaTR5wa98h-_ev5_&play=1&loop=1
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
