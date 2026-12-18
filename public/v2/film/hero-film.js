/* Homepage hero film. A "Watch the film" button on the hero scene opens a full-screen
   viewer that plays the voiced film with the visitor's own calculator figures, and hands
   any change to the dial back to the hero when it closes. Loaded on the homepage only. */
(function () {
  var scene = document.getElementById("scene"); if (!scene) return;
  var VO = "/v2/film/vo.mp3?v=20cd7a4005";
  var LAYER = "<canvas role=\"img\" aria-label=\"Each booking at your property drawn as a ribbon of light. OTA bookings pass a gate that cuts the commission off; direct bookings arrive whole.\"></canvas>\n      <div class=\"layer\">\n        <div class=\"say\" data-a=\"0.1\" data-b=\"2.2\"><div class=\"eb\">Tonight, at your property</div><h2><span data-f=\"sold\"></span> of your <span data-f=\"rooms\"></span> rooms are booked.</h2></div>\n        <div class=\"say\" data-a=\"2.5\" data-b=\"5.5\"><h2>Every booking is money.</h2><p>One ribbon per room, flowing to your property.</p></div>\n        <div class=\"say\" data-a=\"5.85\" data-b=\"11.75\"><div class=\"eb\">Through an OTA</div><h2><span data-f=\"per\"></span> off every booking.</h2><p><span data-f=\"comm\"></span> commission, at your rate.</p></div>\n        <div class=\"say\" data-a=\"12.0\" data-b=\"16.9\"><div class=\"eb\">It adds up</div>\n          <ul class=\"proof tally\">\n            <li data-at=\"12.1\"><b data-f=\"tonight\"></b><span>Tonight</span></li>\n            <li data-at=\"15.0\"><b data-f=\"month\"></b><span>This month</span></li>\n            <li data-at=\"16.0\"><b data-f=\"year\"></b><span>This year</span></li>\n          </ul>\n        </div>\n        <div class=\"say\" data-a=\"17.2\" data-b=\"19.9\"><h2>Revenue you earned.<br>Paid to a middleman.</h2></div>\n        <div class=\"say\" data-a=\"20.25\" data-b=\"23.05\"><h2>We win those guests back.</h2></div>\n        <div class=\"say\" data-a=\"23.1\" data-b=\"28.4\"><div class=\"eb\">Hospitality only</div><h2>We know how your guests search, compare and book.</h2></div>\n        <div class=\"say\" data-a=\"28.6\" data-b=\"33.9\"><h2>Google, social media and paid ads.</h2><p>All pointing guests to your own booking engine.</p></div>\n        <div class=\"say\" data-a=\"34.2\" data-b=\"42.3\"><div class=\"eb\">Tracking</div><h2>Every booking, matched to its source.</h2><p>Tracking connected to your booking engine itself, so each booking is tied to the search, ad or post that brought it in.</p></div>\n        <div class=\"say\" data-a=\"42.4\" data-b=\"45.9\"><h2>See where your money comes from, and where it goes.</h2></div>\n        <div class=\"say\" data-a=\"46.15\" data-b=\"53.3\"><h2>Nothing is guesswork.</h2><p>Every month: your bookings, your revenue, and what each one cost.</p></div>\n        <div class=\"say\" data-a=\"53.6\" data-b=\"58.1\"><ul class=\"proof\"><li><b>8.5x</b><span>Average return on ad spend</span></li></ul></div>\n        <div class=\"say\" data-a=\"58.35\" data-b=\"62.75\"><ul class=\"proof\"><li><b>10% <span class=\"arr\">&rarr;</span> <em data-at=\"61.25\">80%+</em></b><span>Direct bookings at a safari lodge</span></li></ul></div>\n        <div class=\"say end\" data-a=\"63.0\" data-b=\"99\">\n          <div class=\"readout\" data-at=\"65.3\"><div class=\"eb\">Your property, every year</div><div class=\"big rf-kept\">$0</div><div class=\"capx\">stays with your property each year.</div><div class=\"was rf-was\"></div></div>\n          <div class=\"act\" data-at=\"66.7\"><h3>More guests.<br>Fewer commissions.</h3><p class=\"form-note\">Fill in a short form and we'll be in touch to set up your discovery call.</p><div class=\"row\"><button type=\"button\" class=\"btn ghost\" data-rf-replay>Replay</button><a class=\"btn\" href=\"#book\" data-scroll=\"book\" data-rf-cta>Request a discovery call</a></div></div>\n          <div class=\"dial\" data-at=\"64.3\"><div class=\"dial-head\"><label for=\"rfMove\">Drag to move OTA bookings direct</label><output for=\"rfMove\">0%</output></div><input id=\"rfMove\" type=\"range\" min=\"0\" max=\"80\" step=\"1\" value=\"0\"></div>\n          <div class=\"fine\" data-at=\"67.2\">An estimate from your figures, before the cost of winning direct bookings.</div>\n        </div>\n        <div class=\"cap\" aria-hidden=\"true\"></div>\n      </div>\n    </div>";
  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "rf-open"; btn.setAttribute("data-track", "hero_film_open");
  btn.innerHTML = '<span class="pl" aria-hidden="true"></span>Watch the 70-second film';
  scene.appendChild(btn);

  var modal, film, f, lastFocus, state, moved = false;
  function num(id, lo, hi, d) { var el = document.getElementById(id), v = el ? parseFloat(el.value) : NaN; return isNaN(v) ? d : Math.max(lo, Math.min(hi, v)); }
  function fmt(t) { t = Math.floor(t); return Math.floor(t / 60) + ":" + ("0" + t % 60).slice(-2); }
  function phone() { return window.innerWidth < 760 || window.innerWidth / window.innerHeight < .9; }

  function build() {
    modal = document.createElement("div");
    modal.className = "rf"; modal.hidden = true;
    modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true"); modal.setAttribute("aria-label", "Revolution Media film");
    modal.innerHTML = '<div class="film"><button type="button" class="rf-close" aria-label="Close the film"><span aria-hidden="true">&times;</span></button>' +
      '<div class="frame">' + LAYER + '</div>' +
      '<div class="ctl"><button type="button" data-rf-pp>Pause</button>' +
      '<input type="range" data-rf-scrub min="0" max="72.6" step="0.1" value="0" aria-label="Position in the film">' +
      '<output data-rf-time>0:00</output>' +
      '<button type="button" data-rf-cc aria-pressed="true">Captions on</button>' +
      '<button type="button" data-rf-snd>Sound off</button></div></div>';
    document.body.appendChild(modal);
    film = modal.querySelector(".film");
    modal.querySelector(".rf-close").addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    modal.querySelector("[data-rf-cta]").addEventListener("click", function () { close(); });
    modal.querySelector("[data-rf-replay]").addEventListener("click", function () { f.replay(); });
    modal.querySelector("#rfMove").addEventListener("input", function () { moved = true; });
    var pp = modal.querySelector("[data-rf-pp]"), scrub = modal.querySelector("[data-rf-scrub]"), out = modal.querySelector("[data-rf-time]");
    var cc = modal.querySelector("[data-rf-cc]"), snd = modal.querySelector("[data-rf-snd]"), drag = false;
    pp.addEventListener("click", function () { f.playing() ? f.pause() : f.play(); });
    scrub.addEventListener("input", function () { drag = true; f.seek(+scrub.value); });
    scrub.addEventListener("change", function () { drag = false; });
    cc.addEventListener("click", function () { var on = cc.getAttribute("aria-pressed") !== "true"; cc.setAttribute("aria-pressed", on); cc.textContent = on ? "Captions on" : "Captions off"; film.classList.toggle("nocc", !on); });
    snd.addEventListener("click", function () { var on = f.sound(null, true); snd.textContent = on ? "Sound off" : "Sound on"; });
    modal.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      var els = [].slice.call(modal.querySelectorAll("button, a[href], input")).filter(function (x) { return x.offsetParent !== null; });
      var a = els[0], z = els[els.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
    film.classList.toggle("phone", phone());
    f = window.mountFilm6(film, { state: state, audio: VO, font: getComputedStyle(document.body).fontFamily });
    f.onTick = function (t, T, playing) {
      if (!drag) scrub.value = t.toFixed(1);
      out.textContent = fmt(t) + " / " + fmt(T);
      pp.textContent = playing ? "Pause" : (t >= T - .05 ? "Replay" : "Play");
    };
    window.addEventListener("resize", function () { if (!modal.hidden) { film.classList.toggle("phone", phone()); } });
  }

  function open() {
    if (!window.mountFilm6) return;
    lastFocus = document.activeElement;
    state = state || {};
    state.rooms = num("rooms", 1, 999, 15); state.rate = num("rate", 1, 9999, 220); state.occ = num("occ", 0, 100, 65);
    state.ota = num("ota", 0, 100, 70); state.comm = num("comm", 0, 40, 18); state.move = num("move", 0, 80, 30);
    moved = false;
    if (!modal) build();
    modal.hidden = false; document.body.classList.add("rf-lock");
    film.classList.toggle("phone", phone());
    window.dispatchEvent(new Event("resize"));
    requestAnimationFrame(function () { modal.classList.add("on"); });
    f.sound(true); // started by the visitor's click, so the voiceover may play
    modal.querySelector("[data-rf-snd]").textContent = "Sound off";
    modal.querySelector(".rf-close").focus({ preventScroll: true });
  }

  function close() {
    if (!modal || modal.hidden) return;
    f.sound(false); f.pause();
    modal.classList.remove("on"); modal.hidden = true; document.body.classList.remove("rf-lock");
    if (moved) { // carry the visitor's dial setting back to the hero calculator
      var hm = document.getElementById("move");
      if (hm) { hm.value = Math.round(state.move); hm.dispatchEvent(new Event("input", { bubbles: true })); }
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  btn.addEventListener("click", function () { stopInline(true); open(); });

  /* ---------- autoplay inside the hero panel, with the voice where the browser allows it, looping, on every visit ---------- */
  var inl, fi, inlState, lead = document.querySelector(".hero .lead"), ended = 0, origH = "";
  function overlaps(a, b) { var r = a.getBoundingClientRect(), s = b.getBoundingClientRect(); return r.bottom > s.top && r.top < s.bottom && r.right > s.left && r.left < s.right; }
  function tallPanel() { return scene.getBoundingClientRect().width < 520; }
  function fitInline() {
    if (!inl) return;
    var tall = tallPanel(), w = scene.getBoundingClientRect().width;
    inl.classList.toggle("rf-in-tall", tall);
    inl.querySelector(".film").classList.toggle("phone", tall);
    scene.style.height = tall ? Math.round(w * 16 / 9 + 64) + "px" : origH;
  }
  function startInline() {
    if (inl || !window.mountFilm6) return;
    inl = document.createElement("div");
    inl.className = "rf rf-in";
    inl.innerHTML = '<div class="film"><div class="frame">' + LAYER.replace(/rfMove/g, "rfMoveIn") + '</div></div>' +
      '<div class="rf-in-bar"><button type="button" class="rf-in-snd" data-track="hero_film_sound" aria-pressed="true"><span class="pl" aria-hidden="true"></span><span class="lb">Sound off</span></button>' +
      '<button type="button" class="rf-in-full" data-track="hero_film_full">Full screen</button>' +
      '<button type="button" class="rf-in-skip">Skip film</button></div>';
    inl.querySelector(".end").style.display = "none"; // the hero's own calculator sits beside it
    scene.appendChild(inl);
    origH = scene.style.height;
    scene.style.transition = "height .5s cubic-bezier(.16,.84,.24,1)";
    fitInline();
    btn.hidden = true;
    if (lead && overlaps(lead, scene)) lead.classList.add("rf-hide");
    inlState = {
      rooms: num("rooms", 1, 999, 15), rate: num("rate", 1, 9999, 220), occ: num("occ", 0, 100, 65),
      ota: num("ota", 0, 100, 70), comm: num("comm", 0, 40, 18), move: num("move", 0, 80, 30)
    };
    var sb = inl.querySelector(".rf-in-snd");
    function sndLabel(on) { sb.setAttribute("aria-pressed", on); sb.querySelector(".lb").textContent = on ? "Sound off" : "Sound on"; sb.classList.toggle("off", !on); }
    fi = window.mountFilm6(inl.querySelector(".film"), { state: inlState, audio: VO, font: getComputedStyle(document.body).fontFamily, onBlocked: function () { sndLabel(false); } });
    fi.onTick = function (t, T) {
      if (ended) return;
      if (fi.soundOn()) { // with the voice on, play to the end, then keep looping silently
        if (t >= T - .05) ended = setTimeout(function () { ended = 0; if (!inl) return; fi.sound(false); sndLabel(false); fi.replay(); }, 600);
      } else if (t >= 62.6) ended = setTimeout(function () { ended = 0; if (inl) fi.replay(); }, 300); // silent: loop after the safari lodge
    };
    fi.sound(true); // try to start with the voice; browsers that block it fall back to silent
    sndLabel(fi.soundOn());
    sb.addEventListener("click", function () { var on = fi.sound(null, true); sndLabel(on); });
    inl.querySelector(".rf-in-full").addEventListener("click", function () { stopInline(true); open(); });
    inl.querySelector(".rf-in-skip").addEventListener("click", function () { stopInline(false); });
    requestAnimationFrame(function () { inl.classList.add("on"); });
    window.addEventListener("resize", fitInline);
  }
  function stopInline(now) {
    if (!inl) return;
    var el = inl; inl = null; clearTimeout(ended);
    window.removeEventListener("resize", fitInline);
    if (fi) { fi.sound(false); fi.pause(); }
    el.classList.remove("on");
    scene.style.height = origH;
    if (lead) lead.classList.remove("rf-hide");
    btn.hidden = false;
    setTimeout(function () { el.remove(); window.dispatchEvent(new Event("resize")); }, now ? 0 : 450);
  }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && window.mountFilm6) setTimeout(startInline, 700); // every visit
})();
