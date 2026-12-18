/* Revolution Media hero film v6: twelve scenes timed to the voiceover, driven by the
   visitor's own figures, ending as the live calculator.
   mountFilm6(root, {state, audio}) */
(function () {
  var T = 72.6;
  var SCENES = [ // start, end (seconds), timed to the 18 Dec recording
    [0, 2.3], [2.3, 5.6], [5.6, 11.85], [11.85, 17.0], [17.0, 20.0], [20.0, 28.45],
    [28.45, 33.95], [33.95, 45.95], [45.95, 53.35], [53.35, 58.15], [58.15, 62.8], [62.8, T]
  ];
  var CAPS = [ // measured from the recording
    [0.0, 2.05, "Tonight, your rooms are filling up."],
    [2.5, 5.3, "Every booking is money, flowing to your property."],
    [5.85, 7.75, "But most of it comes through an OTA."],
    [8.1, 11.55, "And they take a cut. Fifteen to twenty-five percent."],
    [12.05, 14.65, "One night doesn't look like much. But it adds up."],
    [15.0, 16.8, "Every month. Every year."],
    [17.2, 19.7, "Revenue you earned, paid to a middleman."],
    [20.25, 22.7, "Revolution Media wins those guests back."],
    [23.1, 28.2, "We work only with hospitality, so we know how your guests search, compare and book."],
    [28.6, 33.7, "Google, social media and paid ads, all pointing guests to your own booking engine."],
    [34.2, 36.9, "And we connect the tracking to your booking engine itself."],
    [37.3, 41.85, "So every booking is matched to the search, the ad or the post that brought it in."],
    [42.4, 45.75, "You see exactly where your money is coming from, and where it's going."],
    [46.15, 47.45, "Nothing is guesswork."],
    [48.0, 53.15, "Every month, you get a clear report: your bookings, your revenue, and what each one cost."],
    [53.6, 57.9, "The result? An average return on ad spend of eight and a half times."],
    [58.35, 62.5, "One safari lodge went from ten percent direct bookings to more than eighty."],
    [63.0, 66.25, "So, what could your property keep? Drag to find out."],
    [66.65, 72.0, "Then fill in a short form at revolutionmedia.agency, and we'll set up your discovery call."]
  ];
  var CREAM = [245, 230, 200], COOL = [176, 188, 202], GOLD = [220, 148, 39];

  function clamp(x, a, b) { a = a == null ? 0 : a; b = b == null ? 1 : b; return x < a ? a : x > b ? b : x; }
  function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function eout(x) { x = clamp(x); return 1 - Math.pow(1 - x, 3); }
  function seg(t, a, d) { return ease((t - a) / d); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function rgba(c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  function mix(c1, c2, k) { return [Math.round(lerp(c1[0], c2[0], k)), Math.round(lerp(c1[1], c2[1], k)), Math.round(lerp(c1[2], c2[2], k))]; }

  window.mountFilm6 = function (root, opt) {
    opt = opt || {};
    var S = opt.state, FONT = opt.font || "'DM Sans', sans-serif";
    var cv = root.querySelector("canvas"), ctx = cv.getContext("2d"), frameEl = root.querySelector(".frame");
    var says = root.querySelectorAll(".say"), cap = root.querySelector(".cap");
    var slider = root.querySelector(".end input[type=range]"), moveOut = root.querySelector(".end output");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var money = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
    function usd(x) { return "$" + money.format(Math.round(x)); }
    function usd100(x) { return "$" + money.format(Math.round(x / 100) * 100); }

    var W = 1, H = 1, U = 1, wide = true, VB = null, GA = 1, seed = 1;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var stars = [], lodge = [], winOrder = [];

    function nums() {
      var rooms = Math.max(1, S.rooms), occ = S.occ / 100, ota = S.ota / 100, c = S.comm / 100, m = S.move / 100;
      var sold = Math.round(rooms * occ), viaOta = Math.round(sold * ota), back = Math.round(viaOta * m);
      var rev = rooms * S.rate * occ * 365, comm = rev * ota * c;
      return { rooms: rooms, sold: sold, ota: viaOta, dir: sold - viaOta, back: back, per: S.rate * c, c: c, m: m, oshare: ota,
        tonight: viaOta * S.rate * c, month: comm / 12, rev: rev, comm: comm };
    }

    function build() {
      seed = 31;
      stars = []; for (var i = 0; i < 90; i++) stars.push([rnd(), rnd(), .1 + rnd() * .32, .3 + rnd() * .9]);
      lodge = []; for (i = 0; i < 100; i++) lodge.push(rnd());
      var order = []; for (i = 0; i < 100; i++) order.push(i);
      order.sort(function (a, b) { return lodge[a] - lodge[b]; });
      lodge = order; // order in which the lodge's rooms turn direct
      winOrder = []; for (i = 0; i < 48; i++) winOrder.push(rnd());
    }
    function resize() {
      var b = frameEl.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, b.width); H = Math.max(1, b.height);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wide = W / H > 1.15; root.classList.toggle("tall", !wide);
      U = Math.min(W, H * 1.6) / 100;
      VB = wide ? { x: W * .06, y: H * .3, w: W * .88, h: H * .56 } : { x: W * .07, y: H * .35, w: W * .86, h: H * .5 };
    }

    /* ---------- drawing helpers ---------- */
    function band(P, wf, col, a, glow) { // polygon ribbon along points P with width function wf(i)
      if (P.length < 2) return;
      var A = [], B = [];
      for (var i = 0; i < P.length; i++) {
        var q = P[Math.min(P.length - 1, i + 1)], o = P[Math.max(0, i - 1)];
        var dx = q[0] - o[0], dy = q[1] - o[1], d = Math.hypot(dx, dy) || 1, w = wf(i) / 2;
        A.push([P[i][0] - dy / d * w, P[i][1] + dx / d * w]); B.push([P[i][0] + dy / d * w, P[i][1] - dx / d * w]);
      }
      ctx.beginPath(); ctx.moveTo(A[0][0], A[0][1]);
      for (i = 1; i < A.length; i++) ctx.lineTo(A[i][0], A[i][1]);
      for (i = B.length - 1; i >= 0; i--) ctx.lineTo(B[i][0], B[i][1]);
      ctx.closePath();
      if (glow) { ctx.save(); ctx.shadowColor = rgba(col, .4 * a); ctx.shadowBlur = glow; }
      ctx.fillStyle = rgba(col, a); ctx.fill();
      if (glow) ctx.restore();
    }
    function bez(p0, p1, p2, p3, n) {
      var out = [];
      for (var i = 0; i <= n; i++) {
        var t = i / n, q = 1 - t;
        out.push([q * q * q * p0[0] + 3 * q * q * t * p1[0] + 3 * q * t * t * p2[0] + t * t * t * p3[0],
          q * q * q * p0[1] + 3 * q * q * t * p1[1] + 3 * q * t * t * p2[1] + t * t * t * p3[1]]);
      }
      return out;
    }
    function plen(P) { var L = [0]; for (var i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return L; }
    function stroke(P) { ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) ctx.lineTo(P[i][0], P[i][1]); ctx.stroke(); }
    function grow(P, g) { // the first g (0..1) of a path, by length, ending exactly on the curve
      if (g >= 1) return P; if (g <= 0) return [];
      var L = plen(P), tot = L[L.length - 1] * g, out = [P[0]];
      for (var i = 1; i < P.length; i++) {
        if (L[i] >= tot) { var k = (tot - L[i - 1]) / ((L[i] - L[i - 1]) || 1); out.push([lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]); break; }
        out.push(P[i]);
      }
      return out;
    }
    function sub(P, f0, f1) { // part of a path between two fractions of its length
      var L = plen(P), tot = L[L.length - 1], a = f0 * tot, b = f1 * tot, out = [];
      for (var i = 1; i < P.length; i++) {
        if (L[i] < a || L[i - 1] > b) continue;
        var s0 = Math.max(a, L[i - 1]), s1 = Math.min(b, L[i]), d = (L[i] - L[i - 1]) || 1;
        if (!out.length) out.push([lerp(P[i - 1][0], P[i][0], (s0 - L[i - 1]) / d), lerp(P[i - 1][1], P[i][1], (s0 - L[i - 1]) / d)]);
        out.push([lerp(P[i - 1][0], P[i][0], (s1 - L[i - 1]) / d), lerp(P[i - 1][1], P[i][1], (s1 - L[i - 1]) / d)]);
      }
      return out;
    }
    /* a ribbon of even width: soft glow, a sheen down its middle, light running along it */
    function ribbon(P, w, col, a, o) {
      if (!P || P.length < 2) return; o = o || {};
      ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = o.cap || "butt";
      if (o.glow !== 0) { ctx.shadowColor = rgba(col, .45 * a); ctx.shadowBlur = o.glow || Math.max(6, w * 2.2); }
      ctx.strokeStyle = rgba(col, a); ctx.lineWidth = w; stroke(P);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = rgba([255, 252, 246], .32 * a); ctx.lineWidth = Math.max(1, w * .28); stroke(P);
      ctx.restore();
      if (o.light) glints(P, o.light[0], o.light[1], o.light[2] || 0, w, o.light[3] || 3, a);
    }
    function glints(P, t, speed, ph, w, count, a) { // short bright streaks travelling along a path
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (var k = 0; k < count; k++) {
        var f = ((t * speed + ph + k / count) % 1 + 1) % 1, q = sub(P, Math.max(0, f - .07), f);
        if (q.length < 2) continue;
        ctx.shadowColor = "rgba(255,248,230," + .8 * a + ")"; ctx.shadowBlur = w * 2;
        ctx.strokeStyle = "rgba(255,252,246," + .7 * a * Math.sin(Math.PI * f) + ")"; ctx.lineWidth = Math.max(1.2, w * .5); stroke(q);
      }
      ctx.restore();
    }
    function engineBox(c, a, glowK) { // the booking engine: dark core, gold edge
      var bw = wide ? U * 6 : U * 8.4, bh = wide ? U * 8.4 : U * 6;
      ctx.save(); ctx.globalAlpha = GA * a;
      ctx.shadowColor = rgba(GOLD, .55 * glowK); ctx.shadowBlur = 26 * glowK;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(c[0] - bw / 2, c[1] - bh / 2, bw, bh, U) : ctx.rect(c[0] - bw / 2, c[1] - bh / 2, bw, bh);
      ctx.fillStyle = "#0b0906"; ctx.fill(); ctx.shadowBlur = 0;
      var gr = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], Math.max(bw, bh) * .6);
      gr.addColorStop(0, rgba(GOLD, .22 * glowK)); gr.addColorStop(1, rgba(GOLD, 0)); ctx.fillStyle = gr; ctx.fill();
      ctx.strokeStyle = rgba(GOLD, .55 + .4 * glowK); ctx.lineWidth = 2; ctx.stroke();
      ctx.restore(); ctx.globalAlpha = GA;
      return { bw: bw, bh: bh };
    }
    /* shared layout for the way back and the tracking: channels, engine, property.
       Worked out along the flow (u) and across it (v), then mapped to the screen. */
    function flowLayout() {
      var Lw = {};
      Lw.M = function (u, v) { return wide ? [u, v] : [v, u]; };
      Lw.pills = [0, 1, 2].map(function (i) { return wide ? [VB.x + VB.w * .1, VB.y + VB.h * (.12 + .38 * i)] : [VB.y + VB.h * .04, VB.x + VB.w * (.18 + .32 * i)]; });
      Lw.eng = wide ? [VB.x + VB.w * .48, VB.y + VB.h * .5] : [VB.y + VB.h * .42, VB.x + VB.w * .5];
      Lw.half = wide ? U * 3 : U * 3; // half the engine's depth along the flow
      Lw.fac = wide ? { x: VB.x + VB.w * .74, y: VB.y + VB.h * .02, w: VB.w * .26, h: VB.h * .96 } : { x: VB.x + VB.w * .12, y: VB.y + VB.h * .66, w: VB.w * .76, h: VB.h * .34 };
      Lw.facU = wide ? Lw.fac.x : Lw.fac.y;
      Lw.wc = U * 1.35; // one channel's width; the trunk is all three side by side
      Lw.chan = function (i, n) { // channel i, from its pill to its own slot on the engine's near edge
        var p = Lw.pills[i], u1 = Lw.eng[0] - Lw.half, v1 = Lw.eng[1] + (i - 1) * Lw.wc, du = u1 - p[0];
        return bez(Lw.M(p[0], p[1]), Lw.M(p[0] + du * .55, p[1]), Lw.M(u1 - du * .45, v1), Lw.M(u1, v1), n || 48);
      };
      Lw.trunk = function () { var u0 = Lw.eng[0] + Lw.half; return [Lw.M(u0, Lw.eng[1]), Lw.M(lerp(u0, Lw.facU, .5), Lw.eng[1]), Lw.M(Lw.facU, Lw.eng[1])]; };
      return Lw;
    }
    function dots(P, t, speed, ph, r, col, a, count) {
      count = count || 3;
      for (var k = 0; k < count; k++) {
        var f = ((t * speed + ph + k / count) % 1 + 1) % 1, p = P[Math.floor(f * (P.length - 1))];
        ctx.fillStyle = rgba(col, a); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill();
      }
    }
    function label(x, y, text, o) {
      o = o || {};
      var fs = o.size || 13;
      ctx.font = (o.weight || 500) + " " + fs + "px " + FONT;
      ctx.textAlign = o.align || "left"; ctx.textBaseline = o.base || "middle";
      ctx.globalAlpha = GA * (o.alpha == null ? 1 : o.alpha);
      if (o.bg) { var tw = ctx.measureText(text).width, bx = ctx.textAlign === "right" ? x - tw : ctx.textAlign === "center" ? x - tw / 2 : x; ctx.fillStyle = "rgba(0,0,0,.75)"; ctx.fillRect(bx - 6, y - fs * .75, tw + 12, fs * 1.5); }
      ctx.fillStyle = o.color || "rgba(242,242,242,.8)"; ctx.fillText(text, x, y);
      ctx.globalAlpha = GA;
    }
    function pill(x, y, text, a, lit) {
      var fs = Math.max(12, U * 1.25); ctx.font = "500 " + fs + "px " + FONT;
      var tw = ctx.measureText(text).width + fs * 1.8, th = fs * 2.3;
      ctx.globalAlpha = GA * a;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - tw / 2, y - th / 2, tw, th, th / 2) : ctx.rect(x - tw / 2, y - th / 2, tw, th);
      if (lit > 0) { ctx.save(); ctx.shadowColor = rgba(CREAM, .5 * lit); ctx.shadowBlur = 18 * lit; }
      ctx.fillStyle = "#0d0d0d"; ctx.fill(); if (lit > 0) ctx.restore();
      ctx.strokeStyle = rgba(lit > 0 ? CREAM : [242, 242, 242], .3 + .5 * lit); ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "#F2F2F2"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(text, x, y + .5);
      ctx.globalAlpha = GA;
      return tw;
    }
    function gridFit(n, bw, bh, aspect) {
      var best = null;
      for (var cols = 1; cols <= n; cols++) {
        var rows = Math.ceil(n / cols), cell = Math.min(bw / cols, bh / (rows * aspect));
        if (!best || cell > best.cell + .01) best = { cell: cell, cols: cols, rows: rows };
      }
      return best;
    }
    /* a facade with n rooms; state(i) -> {lit 0..1, direct 0..1} */
    function facade(x, y, w, h, n, state) {
      var g = gridFit(n, w * .86, h * .8, 1.25), cw = g.cell, chh = g.cell * 1.25;
      var gw = g.cols * cw, gh = g.rows * chh, gx = x + (w - gw) / 2, gy = y + (h - gh) / 2;
      ctx.fillStyle = "#0a0a0a"; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "rgba(242,242,242,.18)"; ctx.fillRect(x - 3, y - 3, w + 6, 2);
      for (var i = 0; i < n; i++) {
        var c = i % g.cols, r = Math.floor(i / g.cols), ww = cw * .58, wh = chh * .62;
        var wx = gx + c * cw + (cw - ww) / 2, wy = gy + r * chh + (chh - wh) / 2, st = state(i, c, r, g);
        ctx.fillStyle = "#141414"; ctx.fillRect(wx, wy, ww, wh);
        if (st.lit > 0) {
          if (st.direct < 1) { ctx.fillStyle = rgba(COOL, .55 * st.lit * (1 - st.direct)); ctx.fillRect(wx, wy, ww, wh); }
          if (st.direct > 0) { ctx.save(); ctx.shadowColor = rgba(CREAM, .5 * st.direct * st.lit); ctx.shadowBlur = ww; ctx.fillStyle = rgba(CREAM, .93 * st.direct * st.lit); ctx.fillRect(wx, wy, ww, wh); ctx.restore(); }
        }
        ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(wx + ww / 2 - .5, wy, 1, wh);
      }
    }
    /* which displayed rooms are sold, and which of those through an OTA */
    function roomPlan(n, disp) {
      var k = disp / n.rooms, sold = Math.round(n.sold * k), ota = Math.round(sold * n.oshare);
      var idx = []; for (var i = 0; i < disp; i++) idx.push(i);
      idx.sort(function (a, b) { return winOrder[a % 48] - winOrder[b % 48] || a - b; });
      var plan = []; for (i = 0; i < disp; i++) plan.push(0);
      for (i = 0; i < sold; i++) plan[idx[i]] = i < ota ? 1 : 2; // 1 OTA, 2 direct
      return { plan: plan, sold: sold, ota: ota, order: idx };
    }

    /* ---------- the scenes (lt: seconds into the scene, d: its length) ---------- */
    function s1(lt, d, n) { // tonight: the property lights up
      var disp = Math.min(48, n.rooms), rp = roomPlan(n, disp), k = lt / d;
      var fw = wide ? VB.w * .36 : VB.w * .8, fh = wide ? VB.h * 1.05 : VB.h * .82;
      var fx = wide ? VB.x + VB.w * .58 : VB.x + (VB.w - fw) / 2, fy = wide ? VB.y - VB.h * .08 : VB.y + VB.h * .06;
      var cx = fx + fw / 2, cy = fy + fh / 2, sc = 1 + .1 * k;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-cx, -cy + k * U * 1.5);
      var glow = ctx.createRadialGradient(cx, fy + fh, 0, cx, fy + fh, fw * 1.3);
      glow.addColorStop(0, rgba(CREAM, .12)); glow.addColorStop(1, rgba(CREAM, 0));
      ctx.fillStyle = glow; ctx.fillRect(fx - fw, fy - fh * .3, fw * 3, fh * 1.3);
      facade(fx, fy, fw, fh, disp, function (i, c, r, g) {
        var p = rp.plan[i]; if (!p) return { lit: 0, direct: 0 };
        var at = .25 + (c + r) / (g.cols + g.rows) * 2.4;
        return { lit: seg(lt, at, .35), direct: p === 2 ? 1 : 0 };
      });
      ctx.fillStyle = "rgba(242,242,242,.14)"; ctx.fillRect(fx - fw, fy + fh, fw * 3, 1);
      ctx.restore();
    }


    function s2(lt, d, n) { // every booking is money: ribbons stream in, side by side
      var cnt = clamp(n.sold, 1, 22), w = clamp(VB.h / cnt * .4, 3, U * 2.4), gap = w * 1.35;
      for (var i = 0; i < cnt; i++) {
        var y0 = VB.y + VB.h * (i + .5) / cnt, y1 = VB.y + VB.h * .5 + (i - (cnt - 1) / 2) * gap;
        var P = [], front = eout((lt - i * .05) / 1.5) * (W + 40);
        for (var x = -20; x <= front; x += 12) {
          var k = clamp((x + 20) / (W + 40));
          P.push([x, lerp(y0, y1, ease(k)) + Math.sin(x * .006 + lt * 1.3) * U * 1.4 * (1 - k * .5)]); // one shared wave, so they stay parallel
        }
        ribbon(P, w, CREAM, .86, { light: [lt, .32, i * .137, 2] });
      }
    }

    function s3(lt, d, n) { // the cut, in close-up
      var cy = wide ? VB.y + VB.h * .58 : VB.y + VB.h * .5, hh = wide ? VB.h * .34 : VB.h * .26;
      var zoom = 1 + .06 * lt / d, gx = wide ? W * .46 : W * .4;
      ctx.save(); ctx.translate(gx, cy); ctx.scale(zoom, zoom); ctx.translate(-gx, -cy);
      var gate = lerp(W + 40, gx, eout((lt - .3) / 1.4));
      var peel = seg(lt, 2.5, 2), cut = hh * n.c, top = cy - hh / 2;
      var wave = function (x) { return Math.sin(x * .004 + lt * 1.2) * U * .8; };
      /* left of the gate: whole */
      var P = []; for (var x = -40; x <= gate; x += 12) P.push([x, cy + wave(x)]);
      band(P, function () { return hh; }, CREAM, .9, 10);
      /* right of the gate: the commission removed from the top */
      var Q = []; for (x = gate; x <= W + 60; x += 12) Q.push([x, cy + wave(x) + cut / 2 * peel]);
      if (Q.length > 1) band(Q, function () { return hh - cut * peel; }, CREAM, .9, 10);
      /* the strip, peeling up and away */
      if (gate < W) {
        var R = [];
        for (x = gate; x <= W + 80; x += 10) {
          var s = (x - gate) / Math.max(1, W - gate);
          R.push([x + s * s * U * 6 * peel, top + cut / 2 + wave(x) - s * s * H * .55 * peel]);
        }
        var steps = 5;
        for (var k = 0; k < steps; k++) {
          var sub = R.slice(Math.floor(k * R.length / steps), Math.floor((k + 1) * R.length / steps) + 1);
          band(sub, function () { return cut; }, mix(CREAM, COOL, peel * (k + .5) / steps), .9 - .12 * k * peel, 0);
        }
        if (peel > .3) label(gate + U * 4, top - U * 2.5, Math.round(n.c * 100) + "% commission", { size: Math.max(13, U * 1.5), weight: 600, color: rgba(GOLD, .95), alpha: seg(lt, 3.85, .6), base: "bottom" });
      }
      /* motion stripes across the ribbon */
      ctx.globalAlpha = GA * .25; ctx.fillStyle = "#fff";
      for (var sx = ((lt * U * 22) % (U * 9)) - U * 9; sx < W + 20; sx += U * 9) {
        var inGate = sx > gate, t2 = top + (inGate ? cut * peel : 0) + wave(sx);
        ctx.fillRect(sx, t2 + 2, 1.5, hh - (inGate ? cut * peel : 0) - 4);
      }
      ctx.globalAlpha = GA;
      /* the gate */
      ctx.fillStyle = rgba(GOLD, .9); ctx.fillRect(gate - 1, top - U * 4, 2, hh + U * 8);
      label(gate, top - U * 5.5, "OTA", { size: Math.max(12, U * 1.2), weight: 600, align: "center", base: "bottom", color: "rgba(242,242,242,.85)" });
      ctx.restore();
    }

    function s4(lt, d, n) { // it adds up: tonight, a month, a year
      var o = Math.max(1, n.ota), cx = wide ? VB.x + VB.w * .66 : VB.x + VB.w / 2, base = VB.y + VB.h * .92;
      var phB = seg(lt, 2.95, .8), phC = seg(lt, 4.0, .8);
      /* column geometry shrinks as we zoom out to the month */
      var colW = lerp(U * 12, VB.w * (wide ? .55 : .9) / 30 * .72, phB), stripH = lerp(Math.min(U * 2.4, VB.h * .8 / o), VB.h * .55 / o, phB);
      var gap = Math.max(1, stripH * .25);
      var span = wide ? VB.w * .55 : VB.w * .9, step = span / 30;
      var yearA = phC;
      for (var c = 0; c < 30; c++) {
        var off = c - 15, appear = c === 15 ? 1 : seg(lt, 3.0 + Math.abs(off) * .03, .4) * phB;
        if (appear <= 0) continue;
        var colX = cx + off * step * phB - colW / 2;
        /* in the year phase the month squeezes into one twelfth of the bar */
        for (var s = 0; s < o; s++) {
          var drop = c === 15 ? eout((lt - .2 - s * Math.min(.3, 2.4 / o)) / .5) : 1;
          if (drop <= 0) continue;
          var y = base - (s + 1) * (stripH + gap);
          y = lerp(VB.y - U * 10, y, drop);
          ctx.globalAlpha = GA * appear * (1 - yearA);
          ctx.fillStyle = rgba(mix(CREAM, COOL, .55), .85); ctx.fillRect(colX, y, colW, stripH);
        }
      }
      ctx.globalAlpha = GA;
      if (yearA > 0) { // twelve months, sliding in from the right
        var bw = wide ? VB.w * .6 : VB.w * .92, bx = wide ? cx - bw / 2 : VB.x + (VB.w - bw) / 2, mh = VB.h * .55, mw = bw / 12;
        for (var m = 0; m < 12; m++) {
          var inn = m === 0 ? 1 : seg(lt, 4.0 + m * .06, .45);
          var x = bx + m * mw + (1 - inn) * W * .5;
          ctx.globalAlpha = GA * yearA * inn;
          ctx.fillStyle = rgba(mix(CREAM, COOL, .55), .85); ctx.fillRect(x + 2, base - mh, mw - 4, mh);
          label(x + mw / 2, base + U * 2, "JFMAMJJASOND"[m], { size: Math.max(10, U * 1.05), align: "center", color: "rgba(242,242,242,.5)", alpha: yearA * inn });
        }
        ctx.globalAlpha = GA;
      }
      ctx.fillStyle = "rgba(242,242,242,.14)"; ctx.fillRect(VB.x, base, VB.w, 1);
    }


    function s5(lt, d, n) { // paid to a middleman: the money drains away, strands in order
      var cnt = 16, sx = wide ? VB.x + VB.w * .3 : VB.x + VB.w * .02, w = U * .6;
      for (var i = 0; i < cnt; i++) {
        var y0 = VB.y + VB.h * (.22 + .72 * i / (cnt - 1));
        var P = bez([sx, y0], [sx + VB.w * .34, y0], [W - VB.w * .14 + i * U * 1.1, VB.y + VB.h * .12 + i * U * .7], [W + U * 6 + i * U * 1.3, -U * 6 + i * U * .5], 48);
        var g = eout((lt - i * .045) / 1.6);
        ribbon(grow(P, g), w, mix(CREAM, COOL, .35 + .65 * (i / cnt)), .72, { glow: 0, light: [lt, .5, i * .171, 1] });
      }
      label(W - U * 4, U * 4, "OTAs", { size: Math.max(12, U * 1.3), weight: 600, align: "right", base: "top", color: "rgba(242,242,242,.6)", alpha: seg(lt, .8, .6) });
    }


    function s6(lt, d, n) { // the way back: three channels merge into one ribbon, seamlessly
      var names = ["Google", "Social media", "Paid ads"], Lw = flowLayout(), wc = Lw.wc;
      var drift = -U * 2 * lt / d;
      ctx.save(); if (wide) ctx.translate(drift, 0); else ctx.translate(0, drift);
      [0, 1, 2].forEach(function (i) {
        var g = eout((lt - .55 - i * .6) / 1.3);
        ribbon(grow(Lw.chan(i), g), wc - 2, CREAM, .88, { light: [lt, .45, i * .31, 2] });
      });
      var g2 = eout((lt - 2.9) / 1.1);
      ribbon(grow(Lw.trunk(), g2), wc * 3 - 2, CREAM, .93, { glow: 18, light: [lt, .5, .1, 3] });
      engineBox(Lw.M(Lw.eng[0], Lw.eng[1]), 1, seg(lt, 2, .6) * (.7 + .3 * Math.sin(lt * 4)));
      var ec = Lw.M(Lw.eng[0], Lw.eng[1]);
      label(ec[0] + (wide ? 0 : U * 6), ec[1] + (wide ? U * 6.2 : 0), "Your booking engine", { size: Math.max(12, U * 1.2), weight: 600, align: wide ? "center" : "left", base: wide ? "top" : "middle", color: "rgba(242,242,242,.85)" });
      var fac = Lw.fac, disp = Math.min(48, n.rooms), rp = roomPlan(n, disp);
      facade(fac.x, fac.y, fac.w, fac.h, disp, function (i) {
        var p = rp.plan[i]; if (!p) return { lit: 0, direct: 0 };
        var rank = rp.order.indexOf(i);
        if (p === 2) return { lit: 1, direct: 1 };
        var flipAt = 3.8 + rank * .12, willFlip = rank >= rp.ota - Math.round(rp.ota * n.m);
        return { lit: 1, direct: willFlip ? seg(lt, flipAt, .4) : 0 };
      });
      Lw.pills.forEach(function (p, i) { var q = Lw.M(p[0], p[1]); pill(q[0], q[1], names[i], seg(lt, .2 + i * .6, .5), seg(lt, .25 + i * .6, .5) * (1 - seg(lt, 1.6 + i * .6, 1)) + .15); });
      ctx.restore();
    }


    function s7(lt, d, n) { // 8.5x return on ad spend: one ribbon, widening smoothly after the gold point
      var cy = wide ? VB.y + VB.h * .55 : VB.y + VB.h * .5, nx = wide ? VB.x + VB.w * .46 : VB.x + VB.w * .36;
      var thin = U * .9, wideW = Math.max(thin, thin * 8.5 * seg(lt, 2.3, 1.5)), taper = VB.w * .16;
      var g = eout(lt / 1.6), P = [];
      for (var x = -20; x <= nx; x += 10) P.push([x, cy + Math.sin(x * .008 + lt * 1.4) * U * .5 * clamp((nx - x) / (VB.w * .25))]); // the wave settles before the point
      P.push([nx, cy]);
      ribbon(grow(P, g), thin, CREAM, .92, { light: [lt, .5, 0, 2] });
      if (lt > 1.4) {
        var end = W + 40, gg = eout((lt - 1.4) / 1.4), head = nx + (end - nx) * gg;
        var Q = []; for (x = nx; x <= head; x += 6) Q.push([x, cy]);
        if (Q.length > 1) {
          var wf = function (i) { return lerp(thin, wideW, ease(clamp((Q[i][0] - nx) / taper))); };
          band(Q, wf, CREAM, .92, 22);
          ctx.save(); ctx.globalAlpha = GA * .35; // a soft highlight along the top edge
          var hl = ctx.createLinearGradient(0, cy - wideW / 2, 0, cy + wideW / 2);
          hl.addColorStop(0, "rgba(255,252,246,.9)"); hl.addColorStop(.35, "rgba(255,252,246,0)"); hl.addColorStop(1, "rgba(120,100,70,.25)");
          band(Q, wf, [255, 252, 246], 0, 0); ctx.fillStyle = hl; ctx.fill(); ctx.restore(); ctx.globalAlpha = GA;
          for (var k = 0; k < 3; k++) { // light sweeping down the return
            var f = ((lt * .28 + k / 3) % 1), sx = nx + (head - nx) * f, ww = lerp(thin, wideW, ease(clamp((sx - nx) / taper)));
            var lg = ctx.createLinearGradient(sx - U * 9, 0, sx + U * 9, 0), pk = .3 * Math.sin(Math.PI * f);
            lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(.5, "rgba(255,255,255," + pk + ")"); lg.addColorStop(1, "rgba(255,255,255,0)");
            ctx.save(); band(Q, wf, CREAM, 0, 0); ctx.clip(); ctx.fillStyle = lg; ctx.fillRect(sx - U * 9, cy - ww, U * 18, ww * 2); ctx.restore();
          }
        }
      }
      var pr = U * (.7 + .15 * Math.sin(lt * 5));
      ctx.save(); ctx.shadowColor = rgba(GOLD, .8); ctx.shadowBlur = 16; ctx.fillStyle = rgba(GOLD, .95); ctx.beginPath(); ctx.arc(nx, cy, pr, 0, 7); ctx.fill(); ctx.restore();
      label(VB.x + U, cy - U * 3, "Ad spend", { size: Math.max(12, U * 1.2), color: "rgba(242,242,242,.7)", alpha: seg(lt, .4, .5) });
      label(W - VB.x - U, cy - wideW / 2 - U * 2.4, "Return", { size: Math.max(12, U * 1.2), align: "right", color: "rgba(242,242,242,.7)", alpha: seg(lt, 2.6, .5) });
    }

    function s8(lt, d, n) { // the safari lodge: 10% to 80%+
      var gw = wide ? VB.w * .4 : VB.w * .86, gh = wide ? VB.h * 1.02 : VB.h * .78;
      var gx = wide ? VB.x + VB.w * .56 : VB.x + (VB.w - gw) / 2, gy = wide ? VB.y - VB.h * .06 : VB.y + VB.h * .14;
      var cols = 10, cell = Math.min(gw / cols, gh / 10), pad = cell * .2, rot = (lt / d) * .03;
      var target = 82, now = lerp(10, target, seg(lt, 1.6, 2.2));
      ctx.save(); ctx.translate(gx + gw / 2, gy + gh / 2); ctx.rotate(-rot); ctx.translate(-gx - gw / 2, -gy - gh / 2);
      for (var i = 0; i < 100; i++) {
        var c = i % cols, r = Math.floor(i / cols), rank = lodge.indexOf(i);
        var on = rank < 10 ? 1 : clamp(now - rank, 0, 1);
        var pop = rank >= 10 ? Math.sin(Math.PI * clamp(now - rank, 0, 1)) * .25 : 0;
        var x = gx + c * cell + pad / 2, y = gy + r * cell + pad / 2, s = cell - pad, e = s * pop / 2;
        ctx.fillStyle = rgba(COOL, .32 * (1 - on)); ctx.fillRect(x - e, y - e, s + e * 2, s + e * 2);
        if (on > 0) { ctx.save(); ctx.shadowColor = rgba(CREAM, .45 * on); ctx.shadowBlur = s * .8; ctx.fillStyle = rgba(CREAM, .93 * on); ctx.fillRect(x - e, y - e, s + e * 2, s + e * 2); ctx.restore(); }
      }
      ctx.restore();
    }


    function sHosp(lt, d, n) { // winning guests back, then search, compare, book
      /* the grey streams come back in and warm up */
      var back = 1 - seg(lt, 3, .8);
      if (back > 0) for (var i = 0; i < 14; i++) {
        var tx = VB.x + VB.w * (wide ? .32 : .12), ty = VB.y + VB.h * (.2 + .62 * i / 13);
        var P = bez([W + U * 6 + i * U * 1.3, -U * 6 + i * U * .5], [W - VB.w * .14 + i * U * 1.1, VB.y + VB.h * .1 + i * U * .7], [tx + VB.w * .34, ty], [tx, ty], 48);
        var g = eout((lt - i * .05) / 1.8);
        ctx.globalAlpha = GA * back;
        ribbon(grow(P, g), U * .65, mix(COOL, CREAM, eout((lt - .6) / 1.6)), .8, { light: [lt, .55, i * .19, 1] });
      }
      ctx.globalAlpha = GA;
      /* one guest's journey through search, compare and book */
      var on = seg(lt, 3.1, .7); if (on <= 0) return;
      var names = ["Search", "Compare", "Book"], hits = [5.9, 6.7, 7.4];
      var cy = wide ? VB.y + VB.h * .6 : VB.y + VB.h * .5, x0 = -20, x1 = W + 20;
      var rings = names.map(function (nm, i) { return wide ? VB.x + VB.w * (.42 + .2 * i) : VB.x + VB.w * (.16 + .34 * i); });
      var head = lerp(x0, x1, ease((lt - 3.1) / 4.9));
      ctx.globalAlpha = GA * on;
      var P2 = []; for (var x = x0; x <= head; x += 10) P2.push([x, cy + Math.sin(x * .008 + lt * 1.4) * U * 1.2]);
      ribbon(P2, U * 1.4, CREAM, .92, { light: [lt, .45, 0, 2] });
      rings.forEach(function (rx, i) {
        var hit = seg(lt, hits[i], .35), r = U * (4.2 + hit * .8);
        ctx.save(); if (hit > 0) { ctx.shadowColor = rgba(GOLD, .6 * hit); ctx.shadowBlur = 20 * hit; }
        ctx.strokeStyle = hit > 0 ? rgba(GOLD, .4 + .55 * hit) : "rgba(242,242,242,.35)"; ctx.lineWidth = 1.5 + hit;
        ctx.beginPath(); ctx.arc(rx, cy, r, 0, 7); ctx.stroke(); ctx.restore();
        label(rx, cy + r + U * 2.2, names[i], { size: Math.max(12, U * 1.3), weight: 600, align: "center", base: "top", color: "rgba(242,242,242," + (.55 + .4 * hit) + ")", alpha: on });
      });
      ctx.globalAlpha = GA;
    }


    function sTrack(lt, d, n) { // tracking connected to the booking engine
      var names = ["Google", "Social media", "Paid ads"], kinds = ["Google search", "Social post", "Paid ad"];
      var Lw = flowLayout(), M = Lw.M, wc = Lw.wc, fac = Lw.fac;
      var disp = Math.min(48, n.rooms), rp = roomPlan(n, disp);
      var g = gridFit(disp, fac.w * .86, fac.h * .8, 1.25), cw = g.cell, chh = g.cell * 1.25;
      var gx = fac.x + (fac.w - g.cols * cw) / 2, gy = fac.y + (fac.h - g.rows * chh) / 2;
      var flipN = Math.round(rp.ota * n.m), direct = [];
      /* the channels from the way back stay on, dimmed, so the traces have something to follow */
      var dim = .28 + .12 * (1 - seg(lt, 3, 1));
      [0, 1, 2].forEach(function (i) { ribbon(Lw.chan(i), wc - 2, CREAM, dim, { glow: 0 }); });
      ribbon(Lw.trunk(), wc * 3 - 2, CREAM, dim, { glow: 0 });
      facade(fac.x, fac.y, fac.w, fac.h, disp, function (i) {
        var p = rp.plan[i]; if (!p) return { lit: 0, direct: 0 };
        var rank = rp.order.indexOf(i), isDir = p === 2 || rank >= rp.ota - flipN;
        if (isDir) direct.push(i);
        return { lit: 1, direct: isDir ? 1 : 0 };
      });
      function cell(i) { return [i % g.cols, Math.floor(i / g.cols)]; }
      function winC(i) { var c = cell(i); return [gx + c[0] * cw + cw / 2, gy + c[1] * chh + chh / 2]; }
      /* one traced room per channel: rooms in different rows (columns on phone), nearest the engine, in channel order */
      var across = function (i) { return wide ? cell(i)[1] : cell(i)[0]; }, along = function (i) { return wide ? cell(i)[0] : cell(i)[1]; };
      var best = {}; direct.forEach(function (i) { var a = across(i); if (best[a] == null || along(i) < along(best[a])) best[a] = i; });
      var picks = Object.keys(best).map(Number).sort(function (a, b) { return a - b; }).map(function (k) { return best[k]; });
      if (picks.length > 3) picks = [picks[0], picks[Math.floor(picks.length / 2)], picks[picks.length - 1]];
      while (picks.length < 3 && direct.length) picks.push(direct[picks.length % direct.length]);
      /* the connection itself */
      var conn = seg(lt, .4, 1), ring = (lt * .7) % 1, ec = M(Lw.eng[0], Lw.eng[1]);
      ctx.save(); ctx.strokeStyle = rgba(GOLD, .6 * (1 - ring) * conn); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(ec[0], ec[1], U * (5 + ring * 7), 0, 7); ctx.stroke(); ctx.restore();
      ribbon(grow(Lw.trunk(), conn), U * .35, GOLD, .95, { glow: 12, cap: "round" });
      /* each traced booking: room to engine to channel, drawn as light travelling back to its source */
      var hl = [5.25, 6.15, 6.85];             // "the search", "the ad", "the post"
      var srcFor = [0, 2, 1];               // search -> Google, ad -> Paid ads, post -> Social media
      var u0 = Lw.eng[0] + Lw.half, lit = [0, 0, 0];
      srcFor.forEach(function (src, k) {
        var wi = picks[src]; if (wi == null) return;
        var w = winC(wi), wu = wide ? w[0] : w[1], wv = wide ? w[1] : w[0];
        var ve = Lw.eng[1] + (src - 1) * wc, du = Lw.facU - u0;
        /* into the property along the gap above the room's row (beside its column on phone), then down into the room */
        var acrossHalf = (wide ? chh : cw) * .5, vg = wv - acrossHalf, enter = wv - acrossHalf * .76, r = Math.min(U * 1.2, acrossHalf * .5);
        var out = bez(M(u0, ve), M(u0 + du * .5, ve), M(Lw.facU - du * .45, vg), M(Lw.facU, vg), 40);
        out.push(M(wu - r, vg)); out = out.concat(bez(M(wu - r, vg), M(wu, vg), M(wu, vg), M(wu, vg + r), 8)); out.push(M(wu, enter));
        var inn = Lw.chan(src).slice().reverse();
        var path = out.slice().reverse().concat([M(Lw.eng[0] + Lw.half, ve), M(Lw.eng[0] - Lw.half, ve)]).concat(inn);
        var start = hl[k] - 1.1, tr = seg(lt, start, 1.1), fade = 1 - seg(lt, 8.3, .8) * .55;
        if (tr <= 0) return;
        ribbon(grow(path, tr), U * .3, GOLD, .95 * fade, { glow: 10, cap: "round" });
        if (tr < 1) { var hp = grow(path, tr); var h = hp[hp.length - 1]; ctx.save(); ctx.shadowColor = rgba(GOLD, .9); ctx.shadowBlur = 18; ctx.fillStyle = "rgba(255,236,200,.95)"; ctx.beginPath(); ctx.arc(h[0], h[1], U * .45, 0, 7); ctx.fill(); ctx.restore(); }
        lit[src] = Math.max(lit[src], seg(lt, hl[k] - .1, .3) * (1 - seg(lt, hl[k] + 1.4, .6)));
        ctx.save(); ctx.shadowColor = rgba(GOLD, .8 * tr); ctx.shadowBlur = 14 * tr; ctx.strokeStyle = rgba(GOLD, .95 * tr); ctx.lineWidth = 2;
        ctx.strokeRect(w[0] - cw * .36, w[1] - chh * .38, cw * .72, chh * .76); ctx.restore();
        var ta = seg(lt, hl[k], .4) * (1 - seg(lt, 8.45, .6));
        var tx = wide ? Lw.facU - U * 1.2 : vg, ty = wide ? vg - U * 1.5 : Lw.facU - U * 2.2 - (src % 2) * Math.max(18, U * 3.2);
        label(tx, ty, kinds[src] + " · " + usd(S.rate), { size: Math.max(11, U * 1.15), weight: 600, align: wide ? "right" : "center", base: "middle", color: "#F2F2F2", alpha: ta, bg: true });
      });
      /* every other direct room gets its outline too: all of them are matched */
      var all = seg(lt, 7.4, 1);
      if (all > 0) direct.forEach(function (wi) { if (picks.indexOf(wi) >= 0) return; var w = winC(wi); ctx.strokeStyle = rgba(GOLD, .55 * all); ctx.lineWidth = 1.2; ctx.strokeRect(w[0] - cw * .34, w[1] - chh * .36, cw * .68, chh * .72); });
      engineBox(ec, 1, .5 + .5 * conn);
      label(ec[0] + (wide ? 0 : U * 6), ec[1] + (wide ? U * 6.2 : 0), "Your booking engine", { size: Math.max(12, U * 1.2), weight: 600, align: wide ? "center" : "left", base: wide ? "top" : "middle", color: "rgba(242,242,242,.85)" });
      label(ec[0], ec[1] - (wide ? U * 6.2 : U * 5), "Tracking connected", { size: Math.max(11, U * 1.1), weight: 600, align: "center", base: "bottom", color: rgba(GOLD, .95), alpha: seg(lt, 1.2, .6) * (1 - seg(lt, 3.4, .6)) });
      /* and where it is going: what still leaks to the OTAs leaves from the far side of the property */
      var cf = seg(lt, 8.45, 1);
      if (cf > 0 && rp.ota - flipN > 0) {
        var o0 = wide ? [fac.x + fac.w * .5, fac.y] : [fac.x + fac.w, fac.y + fac.h * .35];
        var Q = wide ? bez(o0, [o0[0], o0[1] - VB.h * .22], [W - U * 2, VB.y - VB.h * .2], [W + U * 8, VB.y - VB.h * .22], 40)
          : bez(o0, [o0[0] + U * 3, o0[1]], [W - U, o0[1] - U * 4], [W + U * 6, o0[1] - U * 8], 30);
        ribbon(grow(Q, cf), U * .75, COOL, .75, { glow: 0, light: [lt, .5, .2, 2] });
        ctx.save(); ctx.fillStyle = rgba(COOL, .9 * cf); ctx.beginPath(); ctx.arc(o0[0], o0[1], U * .5, 0, 7); ctx.fill(); ctx.restore();
        label(wide ? o0[0] - U * 1.4 : W - U * 2, wide ? o0[1] - VB.h * .12 : o0[1] - U * 12, "Still going to OTAs", { size: Math.max(11, U * 1.15), weight: 600, align: "right", base: "middle", color: "rgba(242,242,242,.7)", alpha: seg(lt, 10.0, .6), bg: !wide });
      }
      Lw.pills.forEach(function (p, i) { var q = M(p[0], p[1]); pill(q[0], q[1], names[i], 1, Math.max(lit[i], cf * .5)); });
    }

    function sReport(lt, d, n) { // the monthly report
      var cw = wide ? VB.w * .44 : VB.w, ch = wide ? VB.h * 1.05 : VB.h * .95;
      var cx = wide ? VB.x + VB.w * .54 : VB.x, cy = wide ? VB.y - VB.h * .08 : VB.y;
      var up = eout((lt - .1) / .9), y = cy + (1 - up) * U * 14;
      ctx.globalAlpha = GA * up;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(cx, y, cw, ch, 10) : ctx.rect(cx, y, cw, ch);
      ctx.fillStyle = "#0e0e0e"; ctx.fill(); ctx.strokeStyle = "rgba(242,242,242,.22)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.globalAlpha = GA;
      var pad = U * 2.6, fs = Math.max(12, U * 1.3);
      label(cx + pad, y + pad, "Monthly report", { size: fs * 1.25, weight: 600, base: "top", color: "#F2F2F2", alpha: up });
      label(cx + cw - pad, y + pad + 2, "This month", { size: fs * .9, align: "right", base: "top", color: "rgba(242,242,242,.55)", alpha: up });
      ctx.fillStyle = "rgba(242,242,242,.14)"; ctx.fillRect(cx + pad, y + pad + fs * 2.4, cw - pad * 2, 1);
      var dirNight = n.dir + n.back, bookings = dirNight * 30, revenue = bookings * S.rate;
      var rows = [["Direct bookings", money.format(bookings), 4.25], ["Direct revenue", usd100(revenue), 4.95], ["What each one cost", "", 5.9]];
      var ry = y + pad + fs * 3.6, rh = (ch - pad * 2 - fs * 3.6) / 3;
      rows.forEach(function (r, i) {
        var a = eout((lt - r[2]) / .5), yy = ry + i * rh + (1 - a) * U * 2;
        label(cx + pad, yy + U * .6, r[0], { size: fs, base: "top", color: "rgba(242,242,242,.6)", alpha: a });
        if (r[1]) label(cx + pad, yy + U * .6 + fs * 1.5, r[1], { size: fs * 2.1, weight: 600, base: "top", color: "#F2F2F2", alpha: a });
        else ["Google", "Social", "Paid ads"].forEach(function (nm, k) { // cost per booking, by channel, drawn as bars only
          var bw = (cw - pad * 2) * [.42, .3, .55][k] * eout((lt - r[2] - .2 - k * .15) / .6), by = yy + U * .6 + fs * 1.6 + k * fs * 1.5;
          ctx.globalAlpha = GA * a; ctx.fillStyle = rgba(CREAM, .85); ctx.fillRect(cx + pad + fs * 4.6, by, bw, fs * .7); ctx.globalAlpha = GA;
          label(cx + pad, by + fs * .35, nm, { size: fs * .85, color: "rgba(242,242,242,.6)", alpha: a });
        });
        /* a sparkline under the first two rows so the card is alive */
        if (i < 2 && a > 0) {
          var sx = cx + cw * .55, sw = cw * .45 - pad, sy = yy + fs * 2.6, P = [];
          for (var k = 0; k <= 24; k++) { var q = k / 24; P.push([sx + q * sw * eout((lt - r[2]) / 1), sy - (q * .6 + .25 * Math.sin(q * 9 + i * 2 + lt * 1.5)) * fs * 1.4]); }
          ctx.globalAlpha = GA * a; ctx.strokeStyle = rgba(GOLD, .85); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]);
          for (k = 1; k < P.length; k++) ctx.lineTo(P[k][0], P[k][1]); ctx.stroke(); ctx.globalAlpha = GA;
        }
      });
    }

    /* the year: the last frame is the calculator */
    var userMoved = false;
    function barRect() { return wide ? { x: W * .07, y: H * .5, w: W * .86, h: H * .11 } : { x: W * .08, y: H * .36, w: W * .84, h: H * .07 }; }
    function moveAt(lt) { return userMoved || lt >= 4.1 ? S.move / 100 : S.move / 100 * seg(lt, 2.4, 1.6); }
    function s9(lt, d, n) {
      var r = barRect(), grow = seg(lt, .1, 1.4), m = moveAt(lt), o = n.oshare, peel = seg(lt, 1.2, .8) * 10;
      var dW = r.w * (1 - o) * grow, mW = r.w * o * m * grow, oW = r.w * o * (1 - m) * grow, cH = r.h * n.c;
      ctx.save(); ctx.shadowColor = rgba(CREAM, .35); ctx.shadowBlur = 14;
      ctx.fillStyle = rgba(CREAM, .92); ctx.fillRect(r.x, r.y, dW + mW, r.h); ctx.restore();
      if (mW > 1) { ctx.fillStyle = rgba(GOLD, .9); ctx.fillRect(r.x + dW, r.y + r.h - 3, mW, 3); }
      ctx.fillStyle = rgba(COOL, .42); ctx.fillRect(r.x + dW + mW, r.y + cH, oW, r.h - cH);
      ctx.fillStyle = rgba(COOL, .62); ctx.fillRect(r.x + dW + mW, r.y - peel, oW, cH);
      /* a slow shimmer so the frame is never still */
      var sh = ((lt * .25) % 1) * (dW + mW);
      var gr = ctx.createLinearGradient(r.x + sh - 60, 0, r.x + sh + 60, 0);
      gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(.5, "rgba(255,255,255,.25)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gr; ctx.fillRect(r.x, r.y, dW + mW, r.h);
      var la = seg(lt, .8, .8);
      label(r.x, r.y + r.h + 18, "Direct", { size: 12, color: "rgba(242,242,242,.7)", alpha: la, base: "top" });
      if (oW > 60) label(r.x + dW + mW + oW, r.y + r.h + 18, "Through OTAs", { size: 12, color: "rgba(242,242,242,.7)", alpha: la, align: "right", base: "top" });
      if (oW > 1) label(r.x + dW + mW + oW, r.y - peel - 10, "OTA commission a year " + usd100(n.comm * (1 - m)), { size: 13, weight: 600, color: "rgba(242,242,242,.85)", alpha: seg(lt, 1.4, .8), align: "right", base: "bottom" });
      if (wide) label(r.x, r.y - peel - 10, "Room revenue a year " + usd100(n.rev), { size: 13, color: "rgba(242,242,242,.6)", alpha: la, base: "bottom" });
      else label(r.x, r.y + r.h + 40, "Room revenue a year " + usd100(n.rev), { size: 12, color: "rgba(242,242,242,.55)", alpha: la, base: "top" });
      root.querySelector(".rf-kept").textContent = usd100(n.comm * m);
      root.querySelector(".rf-was").textContent = "OTA commission falls from " + usd100(n.comm) + " to " + usd100(n.comm * (1 - m)) + ".";
      if (!userMoved && slider) slider.value = Math.round(m * 100);
      if (moveOut && slider) moveOut.textContent = slider.value + "%";
    }
    var DRAW = [s1, s2, s3, s4, s5, sHosp, s6, sTrack, sReport, s7, s8, s9];

    function draw(t) {
      var n = nums();
      ctx.globalAlpha = 1; ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      /* stars drift the whole time */
      for (var s = 0; s < stars.length; s++) {
        var st = stars[s], x = ((st[0] * W - t * U * .5 * st[3]) % W + W) % W;
        ctx.fillStyle = "rgba(242,242,242," + st[2] * (reduce ? 1 : .6 + .4 * Math.sin(t * 1.1 + s * 1.9)) + ")";
        ctx.fillRect(x, st[1] * H, 1.2, 1.2);
      }
      for (var i = 0; i < SCENES.length; i++) {
        var a = SCENES[i][0], b = SCENES[i][1];
        if (t < a - .15 || t > b + .1) continue;
        var inP = i === 0 ? 1 : eout((t - a + .15) / .6), outP = i === SCENES.length - 1 ? 1 : 1 - ease((t - b + .45) / .52);
        var alpha = Math.min(inP, outP); if (alpha <= 0) continue;
        var push = i === SCENES.length - 1 ? 0 : .03 * clamp((t - a) / (b - a)); // a slow camera push inside every scene
        var dx = (1 - inP) * W * .05 - (1 - outP) * W * .05, sc = 1 + push + (1 - inP) * .03 + (1 - outP) * .06;
        ctx.save(); ctx.translate(W / 2 + dx, H / 2); ctx.scale(sc, sc); ctx.translate(-W / 2, -H / 2);
        GA = alpha; ctx.globalAlpha = GA;
        DRAW[i](Math.max(0, t - a), b - a, n);
        ctx.restore(); ctx.globalAlpha = 1; GA = 1;
      }
      var vg = ctx.createRadialGradient(W / 2, H * .55, Math.min(W, H) * .35, W / 2, H * .55, Math.max(W, H) * .78);
      vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.55)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
      if (!wide) { var tf = ctx.createLinearGradient(0, 0, 0, H * .34); tf.addColorStop(0, "rgba(0,0,0,.9)"); tf.addColorStop(.75, "rgba(0,0,0,.6)"); tf.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = tf; ctx.fillRect(0, 0, W, H * .34); }
      var fadeIn = 1 - clamp(t / .4); if (fadeIn > 0) { ctx.fillStyle = "rgba(0,0,0," + fadeIn + ")"; ctx.fillRect(0, 0, W, H); }
    }

    function text(t) {
      var n = nums();
      var fill = { sold: n.sold, rooms: n.rooms, ota: n.ota, per: usd(n.per), comm: Math.round(n.c * 100) + "%",
        tonight: usd(n.tonight), month: usd100(n.month), year: usd100(n.comm) };
      root.querySelectorAll("[data-f]").forEach(function (el) { var v = String(fill[el.getAttribute("data-f")]); if (el.textContent !== v) el.textContent = v; });
      for (var i = 0; i < says.length; i++) {
        var a = +says[i].getAttribute("data-a"), b = +says[i].getAttribute("data-b");
        var v = seg(t, a, .5) * (b >= T ? 1 : 1 - seg(t, b - .4, .4));
        says[i].style.opacity = v.toFixed(3);
        says[i].style.transform = "translateY(" + ((1 - eout((t - a) / .7)) * 16).toFixed(1) + "px)";
        says[i].style.visibility = v > .001 ? "visible" : "hidden";
        var rows = says[i].querySelectorAll("[data-at]");
        for (var r = 0; r < rows.length; r++) {
          var at = +rows[r].getAttribute("data-at"), rv = eout((t - at) / .5);
          rows[r].style.opacity = rv.toFixed(3); rows[r].style.transform = "translateY(" + ((1 - rv) * 10).toFixed(1) + "px)";
        }
      }
      root.classList.toggle("ended", t >= T - .05);
      var c = ""; for (i = 0; i < CAPS.length; i++) if (t >= CAPS[i][0] && t < CAPS[i][1]) { c = CAPS[i][2]; break; }
      if (t >= SCENES[11][0] + 3.85) c = ""; // the calculator speaks for itself on screen
      if (cap.textContent !== c) cap.textContent = c;
      cap.style.visibility = c ? "visible" : "hidden";
    }

    /* clock: plays once, then rests on the calculator. With sound on, it follows the recording. */
    var audio = opt.audio ? new Audio(opt.audio) : null, sound = false;
    if (audio) { audio.preload = "auto"; audio.addEventListener("ended", function () { base = audio.duration; t0 = performance.now(); }); }
    var t0 = performance.now(), base = 0, playing = !reduce, onScreen = true, raf = 0, endT0 = 0;
    var api = { onTick: null, length: T };
    function now() {
      if (sound && audio && !audio.paused && !audio.ended) return Math.min(T, audio.currentTime);
      return playing ? Math.min(T, base + (performance.now() - t0) / 1000) : base;
    }
    function frame(ts) {
      raf = 0;
      var t = now();
      if (playing && t >= T) { playing = false; base = T; }
      if (t >= T) shimmerTick(ts); else draw(t);
      text(t); if (api.onTick) api.onTick(t, T, playing, sound);
      if ((playing || t >= T) && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
    }
    function shimmerTick(ts) { // after the end, keep the last scene alive
      if (!endT0) endT0 = ts;
      var extra = (ts - endT0) / 1000, lt = T - SCENES[11][0] + extra;
      GA = 1; ctx.globalAlpha = 1; ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      for (var s = 0; s < stars.length; s++) {
        var st = stars[s], x = ((st[0] * W - (T + extra) * U * .5 * st[3]) % W + W) % W;
        ctx.fillStyle = "rgba(242,242,242," + st[2] + ")"; ctx.fillRect(x, st[1] * H, 1.2, 1.2);
      }
      s9(lt, 99, nums());
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    api.play = function () {
      if (playing) return;
      if (base >= T) { base = 0; userMoved = false; endT0 = 0; }
      t0 = performance.now(); playing = true;
      if (sound && audio && (isNaN(audio.duration) || base < audio.duration)) { // duration is unknown until the file has loaded
        try { audio.currentTime = base; } catch (e) {}
        var pr = audio.play(); if (pr && pr.catch) pr.catch(function () { // the browser refused sound: carry on silently
          if (!sound) return; base = now(); t0 = performance.now(); sound = false; if (opt.onBlocked) opt.onBlocked();
        });
      }
      kick();
    };
    api.pause = function () { if (!playing) return; base = now(); playing = false; if (audio) audio.pause(); kick(); };
    api.seek = function (t) {
      base = clamp(t, 0, T); t0 = performance.now(); endT0 = 0;
      if (audio && sound) { audio.currentTime = Math.min(base, audio.duration || base); if (playing && base < (audio.duration || 0)) audio.play(); }
      if (base < SCENES[11][0] + 4) userMoved = false; kick();
    };
    api.replay = function () { userMoved = false; endT0 = 0; base = 0; playing = false; if (audio) audio.pause(); api.play(); };
    api.sound = function (on, keep) { // keep: carry on from the current moment instead of restarting
      if (!audio) return false;
      var at = keep ? now() : 0;
      if (at >= T - .05) at = 0;
      sound = on == null ? !sound : on;
      if (sound) { if (!at) { userMoved = false; endT0 = 0; } base = at; playing = false; try { audio.currentTime = at; } catch (e) {} audio.muted = false; api.play(); }
      else { base = now(); t0 = performance.now(); audio.pause(); }
      return sound;
    };
    api.hasAudio = !!audio;
    api.soundOn = function () { return sound; };
    api.playing = function () { return playing; };
    api.refresh = function () { kick(); };

    if (slider) slider.addEventListener("input", function () {
      userMoved = true; S.move = +slider.value;
      var t = now(), min = SCENES[11][0] + 4;
      if (t < min) { playing = false; base = Math.max(t, min); }
      kick();
    });
    window.addEventListener("resize", function () { resize(); kick(); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { if (playing) { base = now(); t0 = performance.now(); } }
      else { t0 = performance.now(); kick(); }
    });
    if (window.IntersectionObserver) new IntersectionObserver(function (es) {
      var was = onScreen; onScreen = es[0].isIntersecting;
      if (!onScreen && was && playing) { base = now(); t0 = performance.now(); }
      if (onScreen && !was) { t0 = performance.now(); kick(); }
    }).observe(root);
    build(); resize();
    if (reduce) base = T;
    (document.fonts && document.fonts.load ? document.fonts.ready : Promise.resolve()).then(kick, kick);
    return api;
  };
})();
