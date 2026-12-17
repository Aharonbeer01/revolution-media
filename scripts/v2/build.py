"""Turn the approved mockup into the files the Next.js site serves.
usage: build.py mockup.html capdir icon.png repo_out_dir
Writes public/v2/{site.css,site.js,arts.json,rma-icon-gold.png} and src/v2/fragments/*.html"""
import sys, os, re, json, shutil
src, cap, icon, out = sys.argv[1:5]
s = open(src).read()
pub = os.path.join(out, "public/v2"); frag = os.path.join(out, "src/v2/fragments")
os.makedirs(pub, exist_ok=True); os.makedirs(frag, exist_ok=True)
from PIL import Image
_im = Image.open(icon).convert("RGBA"); _im.thumbnail((96, 96), Image.LANCZOS); _im.save(os.path.join(pub, "rma-icon-gold.png"), optimize=True)

def one(hay, a, b, n=1):
    c = hay.count(a)
    if c != n: raise SystemExit("expected %d of %r, found %d" % (n, a[:70], c))
    return hay.replace(a, b)

# ---------- data the routes need ----------
arts = json.loads(re.search(r"var ARTS = (\{.*?\});\n", s, re.S).group(1))
POSTURL = {k: v["src"].rstrip("/").split("/")[-1] for k, v in arts.items()}
RT = {k: max(1, round(v["w"] / 230)) for k, v in arts.items()}
json.dump(arts, open(os.path.join(pub, "arts.json"), "w"), separators=(",", ":"))
data = json.loads(re.search(r"var DATA = (\{.*?\});\n", s, re.S).group(1))
SVC = [x["slug"] for x in data["services"]]
CASES = sorted(set(re.findall(r'"slug": "(case-[a-z0-9-]+)"', s)))
PAGES = {"home": "/", "services": "/services", "packages": "/packages", "case-studies": "/case-studies", "about": "/about",
         "contact": "/contact", "blog": "/blog", "ota-calculator": "/tools/ota-commission-calculator", "sample-report": "/sample-report"}
def path_for(k):
    if k in PAGES: return PAGES[k]
    if k in SVC: return "/services/" + k
    if k in CASES: return "/case-studies/" + k[len("case-"):]
    if k in POSTURL: return "/blog/" + POSTURL[k]
    return None
ROUTES = dict((k, path_for(k)) for k in list(PAGES) + SVC + CASES + list(POSTURL))
json.dump(ROUTES, open(os.path.join(out, "src/v2/routes.json"), "w"), indent=1)

# ---------- CSS ----------
styles = re.findall(r"<style>(.*?)</style>", s, re.S)
css = max(styles, key=len)
css = re.sub(r"\.curtain[^{]*\{[^}]*\}\n?", "", css)
css = re.sub(r"\.cur(\.on|\.big)? \{[^}]*\}\n?", "", css)
css = re.sub(r"@keyframes lift[^\n]*\n", "", css)
css = re.sub(r"\.view\.play[^{]*\{[^}]*\}\n?", "", css)   # page-change motion goes; a plain fade replaces it
css = css.replace('"DM Sans"', 'var(--font-dm-sans, "DM Sans"), "DM Sans"').replace("'DM Sans'", 'var(--font-dm-sans, "DM Sans"), "DM Sans"')
css = css.replace("assets/brand/rma-icon-gold.png", "/v2/rma-icon-gold.png")
css = ("[hidden]:not([hidden=until-found i]){display:none!important}img{max-width:100%}\n" + css +
       "\n/* production: a plain fade when a page opens */\n@keyframes v2in{from{opacity:0}}\n.view.play>*:not(:first-child){animation:v2in .45s ease both}\n"
       "@media (prefers-reduced-motion: reduce){.view.play>*{animation:none}}\n")
css += ".skip{position:absolute;left:-9999px;top:0}.skip:focus{left:16px;top:16px;z-index:200;background:var(--gold);color:var(--black);padding:10px 16px;font-weight:600}\n"
# blog topic links and the Google preferred-source slot, new in the rebuild
css += """
.cat-links { display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px 22px; margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--g200); }
.cat-links .k { flex-basis: 100%; margin: 0 0 4px; }
.cat-links a { color: var(--black); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
.cat-links a:hover { text-decoration-thickness: 2px; }
.cat-intro a, #poMeta a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
.po-src { margin-top: 40px; padding-top: 24px; border-top: 1px solid var(--g200); }
.po-src p { margin: 0 0 12px; font-size: 15px; color: var(--g600); }
.po-src [google-add-preferred-source-btn] { min-height: 60px; }
.prose figure img { width: 100%; height: auto; border-radius: 12px; }
.prose figcaption { margin-top: 8px; font-size: 14px; color: var(--g600); }
"""
css += "\n.vh { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }\n"
css += "\n.resv input:not(.vh) { height: 48px; width: 100%; border: 1px solid var(--g200); border-radius: 4px; background: var(--white); color: var(--black); padding: 0 12px; font: inherit; font-size: 16px; }\n.resv input:focus { border-color: var(--black); outline: none; box-shadow: 0 0 0 1px var(--black); }\n.resv input[aria-invalid=\"true\"] { border-color: #B3261E; box-shadow: 0 0 0 1px #B3261E; }\n.resv .err { font-size: 13px; color: #B3261E; margin: 0; min-height: 0; }\n.resv .err:empty { display: none; }\n.resv .opt { font-weight: 400; text-transform: none; letter-spacing: 0; color: var(--g600); }\n"
css += "\na.addr { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }\n.wa-line { margin: 12px 0 0; }\n.wa-line a { color: inherit; text-decoration: underline; text-underline-offset: 3px; font-weight: 600; }\n.opts button:disabled { opacity: .4; cursor: not-allowed; }\n"
open(os.path.join(out, "src/v2/site.css"), "w").write(css)

# ---------- JS ----------
js = max(re.findall(r"<script>(.*?)</script>", s, re.S), key=len)
js = one(js, 'var $ = function (id) { return document.getElementById(id); };',
  'var $ = function (id) { return document.getElementById(id) || document.createElement(id === "cv" ? "canvas" : "div"); };\n'
  '  var ROUTES = ' + json.dumps(ROUTES, separators=(",", ":")) + ';\n'
  '  var RT = ' + json.dumps(RT, separators=(",", ":")) + ';\n'
  '  var pathFor = function (k) { return ROUTES[k] || "#" + k; };\n'
  '  var PAGE = (document.querySelector("main.view") || {}).dataset || {};\n'
  '  var fixLinks = function (root) { [].forEach.call((root || document).querySelectorAll("a[href^=\'#\']"), function (a) { var k = a.getAttribute("href").slice(1); if (ROUTES[k]) a.setAttribute("href", ROUTES[k]); }); };\n'
  '  if (window.MutationObserver) new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) { if (n.matches("a[href^=\'#\']")) fixLinks(n.parentNode); else fixLinks(n); } }); }); }).observe(document.documentElement, { childList: true, subtree: true });')
js = re.sub(r"""document\.querySelector\(("[^"]*"|'[^']*')\)\.(?=[a-zA-Z])""", r"Q(\1).", js)
js = js.replace('  var ROUTES = ', '  var Q = function (q) { return document.querySelector(q) || document.createElement("div"); };\n  var ROUTES = ', 1)
js = re.sub(r"var ARTS = \{.*?\};\n", "var ARTS = {};\n", js, count=1, flags=re.S)
js = one(js, 'function rtOf(sl) { var a = typeof ARTS !== "undefined" && ARTS && ARTS[sl]; return a ? Math.max(1, Math.round(a.w / 230)) : 0; }',
            'function rtOf(sl) { return RT[sl] || 0; }')
for fn in ["function resize() {", "function draw(t) {", "function paintKept(v) {"]:
    js = one(js, fn, fn + " if (!cv.isConnected) return;")
js = one(js, "if (!rv || root._armed) return;", "if (!rv || !root || root._armed) return;")
# Each page loads on its own now, so nothing carries over from the homepage
# calculator: the calculator page starts from its own defaults, and other
# pages leave the commission line off the call agenda.
js = one(js, 'function ocSync() { if (ocTouched) return;', 'function ocSync() { if (ocTouched) return; if (!document.getElementById("rooms")) { ocCalc(); return; }')
js = one(js, 'var f = flagged(), out = ["<li>$" + fmt.format(r100(state.commission || 0)) + " a year in OTA commission, from the homepage calculator</li>"];',
             'var f = flagged(), out = document.getElementById("rooms") ? ["<li>$" + fmt.format(r100(state.commission || 0)) + " a year in OTA commission, from the calculator above</li>"] : [];')
js = one(js, "resize(); update(true); route();", "resize(); update(true); route(); refreshAgenda();")
# routing: the page says which view it is
js = js.replace('var h = (location.hash || "").replace("#", ""), view =', 'var h = PAGE.key || PAGE.view || "home", view =')
js = js.replace('var h = (location.hash || "").replace("#", "");\n    if (!(SV[h]', 'var h = PAGE.key || PAGE.view || "home";\n    if (!(SV[h]')
js = one(js, 'window.addEventListener("hashchange", route);',
  'window.addEventListener("hashchange", function () { var k = (location.hash || "").slice(1); if (ROUTES[k]) location.replace(ROUTES[k]); });')
js = js.replace('getAttribute("href") === "#" + navFor', 'getAttribute("href") === pathFor(navFor)')
js = one(js, '$("nextp").setAttribute("href", "#" + nx[0]);', '$("nextp").setAttribute("href", pathFor(nx[0]));')
js = one(js, 'location.hash = r.o.h.slice(1);', 'location.href = pathFor(r.o.h.slice(1));')
# search reads article bodies only once it is opened
js = one(js, '    document.documentElement.style.overflow = "hidden"; runSearch(); sQ.focus(); sQ.select();\n  }',
  '    document.documentElement.style.overflow = "hidden"; runSearch(); sQ.focus(); sQ.select();\n'
  '    if (!ARTS._loaded) { ARTS._loaded = 1; fetch("/v2/arts.json").then(function (r) { return r.json(); }).then(function (a) { for (var k in a) ARTS[k] = a[k]; sIdx = null; if (!srch.hidden) runSearch(); }).catch(function () {}); }\n  }')
# the live ticker is gone
js = one(js, 'setInterval(tick, reduce ? 1000 : 100); tick();', '')
# real destinations instead of mockup toasts
js = one(js, 'if (b) { var t = $("toast"); t.textContent = "Mockup. On the live site this opens " + b.dataset.mock + ".";',
  'if (b && /WhatsApp/.test(b.dataset.mock)) { window.open("https://wa.me/27688161597?text=" + encodeURIComponent("Hi Revolution Media, I would like to chat about marketing for my property."), "_blank", "noopener"); return; }\n'
  '    if (b && /referral/.test(b.dataset.mock)) { location.href = "/referral-program"; return; }\n'
  '    if (b) { var t = $("toast"); t.textContent = "Opens " + b.dataset.mock + ".";')
js = js.replace("assets/brand/rma-icon-gold.png", "/v2/rma-icon-gold.png")
js = js.replace("Mockup. On the live site this sends your request. Nothing was sent.", "Preview. Requests are connected before launch, so nothing was sent.")

# ---- Phase 3: the blog comes from Sanity, rendered on the server ----
# The reading paths and the "put this to work" links are design content, so the
# server renders them from the same data site.js uses.
def js_literal(name):
    m = re.search(r"var " + name + r" = (\[.*?\n  \]|\{.*?\n  \});", js, re.S)
    assert m, name
    return json.loads(re.sub(r",(\s*[\]}])", r"\1", m.group(1)))
json.dump({"paths": js_literal("PATHS"), "cta": js_literal("PO_CTA")},
          open(os.path.join(out, "src/v2/blog-data.json"), "w"), indent=1)
# The page lists the live posts as JSON; site.js uses them instead of the
# mockup's fixed list, so new posts appear in search, the blog and the home page.
js = one(js, "DATA.posts.forEach(function (x) { PO[x.slug] = x; });",
  '(function () { var el = document.getElementById("rma-posts"); if (!el) return; try { var P = JSON.parse(el.textContent); if (!P.length) return; DATA.posts = P; P.forEach(function (x) { ROUTES[x.slug] = x.path; RT[x.slug] = x.rt; }); } catch (e) {} })();\n'
  '  DATA.posts.forEach(function (x) { PO[x.slug] = x; });')
# A post's content is already on the page: only wire the contents list,
# progress and the active heading.
RENDER_POST = (
  '  function renderPost(slug) {\n'
  '    var body = $("poBody");\n'
  '    poWords = +(body.dataset.words || 0);\n'
  '    poHeads = [].slice.call(body.querySelectorAll("h2[id]"));\n'
  '    var links = document.querySelectorAll("#poToc a");\n'
  '    if (poIO) poIO.disconnect();\n'
  '    if (window.IntersectionObserver) {\n'
  '      poIO = new IntersectionObserver(function (es) { es.forEach(function (en) { if (!en.isIntersecting) return; for (var k = 0; k < links.length; k++) links[k].classList.toggle("on", links[k].dataset.to === en.target.id); }); }, { rootMargin: "-20% 0px -70% 0px" });\n'
  '      poHeads.forEach(function (h) { poIO.observe(h); });\n'
  '    }\n'
  '    if (links[0]) links[0].classList.add("on");\n'
  '    setTimeout(poProgress, 0);\n'
  '  }\n')
m = re.search(r"  function renderPost\(slug\) \{.*?setTimeout\(poProgress, 0\);\n  \}\n", js, re.S)
js = js[:m.start()] + RENDER_POST + js[m.end():]
# a reading path never points at a post that is no longer published
js = one(js, "  function renderPaths(anim) {", '  PATHS.forEach(function (p) { p[2] = p[2].filter(function (x) { return PO[x[0]]; }); });\n  function renderPaths(anim) {')
# category pages are a view of their own, under Blog in the menu
js = one(js, 'var VIEWS = ["home", "services", "packages", "case-studies", "about", "contact", "blog", ', 'var VIEWS = ["home", "services", "packages", "case-studies", "about", "contact", "blog", "blog-category", ')
js = one(js, 'view === "post" ? "blog" : view === "case"', '(view === "post" || view === "blog-category") ? "blog" : view === "case"')
js = one(js, 'blog: ["contact", "Contact"],', 'blog: ["contact", "Contact"], "blog-category": ["blog", "All articles"],')
# Phase 4: "Learn more" links say where they go, for screen readers and search
js = one(js, '"\\">Learn more</a></li>"; }).join("");', '"\\">Learn more<span class=\\"vh\\"> about " + s[0] + "</span></a></li>"; }).join("");')
# ---- Phase 4: both forms send to the agency inbox (info@) ----
SEND_FAIL = "That did not send. Please email info@revolutionmedia.agency and we will reply from there."
# discovery call: who is asking, then post it
js = one(js, '''  $("resvForm").addEventListener("submit", function (e) {
    e.preventDefault();''', '''  $("resvForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!this._ok) {
      var form = this, nm = $("rvName").value.trim(), em = $("rvEmail").value.trim(), btn = form.querySelector("button[type=submit]");
      $("rvErr").textContent = ""; $("rvEmail").removeAttribute("aria-invalid"); $("rvName").removeAttribute("aria-invalid");
      if (!nm) { $("rvName").setAttribute("aria-invalid", "true"); $("rvErr").textContent = "Add your name so we know who to expect."; $("rvName").focus(); return; }
      if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(em)) { $("rvEmail").setAttribute("aria-invalid", "true"); $("rvErr").textContent = em ? "That email address looks incomplete." : "Add an email so we can confirm the time."; $("rvEmail").focus(); return; }
      var dd = DAYS[+$("days").querySelector("[aria-pressed=true]").dataset.v], tt = $("times").querySelector("[aria-pressed=true]").dataset.v;
      var label = btn.textContent; btn.disabled = true; btn.textContent = "Sending";
      fetch("/api/discovery-call", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ day: longFmt.format(dd).replace(",", ""), time: tt, timezone: TZ || "", propertyType: $("ptype").value, propertyName: $("rvProp").value.trim(), name: nm, email: em, problems: flagged(), page: location.pathname, company_site: $("rvHp").value }) })
        .then(function (r) { if (!r.ok) throw 0; btn.disabled = false; btn.textContent = label; form._ok = 1; form.dispatchEvent(new Event("submit", { cancelable: true })); })
        .catch(function () { btn.disabled = false; btn.textContent = label; $("rvErr").textContent = "''' + SEND_FAIL + '''"; });
      return;
    }
    this._ok = 0;''')
# the confirmation lists what was sent: the property type and the ticked problems
js = one(js, '$("doneList").innerHTML = "<li>" + $("ptype").value + "</li>" + agendaItems().replace(/<li class="empty">.*?<\\/li>/, "");',
             '$("doneList").innerHTML = "<li>" + $("ptype").value + "</li>" + (flagged().length ? "<li>" + flagged().join(". ") + "</li>" : "");')
# package request: post it, then show the summary
js = one(js, '''    var sum = $("sumBtn").parentNode; if (!sumIdle) sumIdle = sum.innerHTML;''', '''    if (!this._ok) {
      var form = this, btn = form.querySelector("button[type=submit]"), label = btn.textContent, pick = function (sel) { return Array.prototype.map.call(document.querySelectorAll(sel), function (b) { return b.textContent; }); };
      btn.disabled = true; btn.textContent = "Sending"; $("b3Err").textContent = "";
      fetch("/api/packages/builder", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ foundations: pick("#founds button[aria-pressed=true] .t"), addOns: pick("#addGroups button[aria-pressed=true]"), propertyName: $("b3Name").value.trim(), propertyType: $("b3Type").value, rooms: $("b3Rooms").value.trim(), country: $("b3Where").value.trim(), goal: chosen("b3Goal"), start: chosen("b3When"), email: em, company_site: $("b3Hp").value }) })
        .then(function (r) { if (!r.ok) throw 0; btn.disabled = false; btn.textContent = label; form._ok = 1; form.dispatchEvent(new Event("submit", { cancelable: true })); })
        .catch(function () { btn.disabled = false; btn.textContent = label; $("b3Err").textContent = "''' + SEND_FAIL + '''"; });
      return;
    }
    this._ok = 0;
    var sum = $("sumBtn").parentNode; if (!sumIdle) sumIdle = sum.innerHTML;''')
js = one(js, "<p class='fine'>Preview. Requests are connected before launch, so nothing was sent.</p>", "<p class='fine'>Sent to our team. We reply by email.</p>")
js = one(js, "<span class='sent-k'>Proposal request ready</span>", "<span class='sent-k'>Proposal request sent</span>")
# ---- Fixes phase 1 (live site brief): calculator figure in requests, real links ----
# What the visitor worked out on this page's calculator, sent with a request.
CALC_FIG = '''  function calcFigure() {
    if (document.getElementById("rooms")) return { from: "Homepage calculator", commission: "$" + fmt.format(r100(state.commission || 0)) + " a year", rooms: String(num("rooms", 1, 999)), rate: "$" + num("rate", 0, 9999), occupancy: num("occ", 0, 100) + "%", otaShare: num("ota", 0, 100) + "%" };
    if (document.getElementById("ocRooms")) return { from: "OTA commission calculator", commission: $("ocBig").textContent + " a year", rooms: $("ocRooms").value, rate: $("ocCur").value + $("ocRate").value, occupancy: $("ocOcc").value + "%", otaShare: $("ocShare").value + "%", platforms: PLAT.filter(function (p, j) { return ocOn[j]; }).map(function (p) { return p[0]; }).join(", ") };
    return null;
  }
'''
js = one(js, "  /* ---------- header, views and reveal ---------- */", CALC_FIG + "  /* ---------- header, views and reveal ---------- */")
js = one(js, "problems: flagged(), page: location.pathname,", "problems: flagged(), calculator: calcFigure(), page: location.pathname,")
js = one(js, 'goal: chosen("b3Goal"), start: chosen("b3When"), email: em,', 'goal: chosen("b3Goal"), start: chosen("b3When"), calculator: calcFigure(), email: em,')
# the confirmation lists what was sent, now including the calculator line on the homepage
js = one(js, '$("doneList").innerHTML = "<li>" + $("ptype").value + "</li>" + (flagged().length ? "<li>" + flagged().join(". ") + "</li>" : "");',
             '$("doneList").innerHTML = "<li>" + $("ptype").value + "</li>" + agendaItems().replace(/<li class="empty">.*?<\\/li>/, "");')
# WhatsApp and referral buttons are real links now; the mockup handler and its toast go
js = one(js, '''    var b = e.target.closest("[data-mock]");
    if (b && /WhatsApp/.test(b.dataset.mock)) { window.open("https://wa.me/27688161597?text=" + encodeURIComponent("Hi Revolution Media, I would like to chat about marketing for my property."), "_blank", "noopener"); return; }
    if (b && /referral/.test(b.dataset.mock)) { location.href = "/referral-program"; return; }
    if (b) { var t = $("toast"); t.textContent = "Opens " + b.dataset.mock + "."; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("show"); }, 2600); }
''', '')
# ---- Fixes phase 2: agenda wording, Friday afternoons, request wording ----
js = one(js, 'Tick problems on the homepage and they are added here', 'The problems you tick on the homepage will appear here.')
js = one(js, '"Shown in your time zone (" + TZ + "). We confirm the exact time by email." : "We confirm the exact time by email, in your time zone."',
             '"This is a request, not a booking. Times are in your time zone (" + TZ + "), and we confirm the exact time by email." : "This is a request, not a booking. We confirm the exact time by email, in your time zone."')
js = one(js, "  function agendaItems() {", '''  /* no Friday afternoons: we are offline from Friday evening */
  function syncTimes() {
    var sel = $("days").querySelector("[aria-pressed=true]"), fri = !!sel && DAYS[+sel.dataset.v].getDay() === 5;
    var aft = $("times").querySelector("[data-v=afternoon]"), mor = $("times").querySelector("[data-v=morning]");
    aft.disabled = fri; aft.title = fri ? "Not available on Fridays" : "";
    if (fri && aft.getAttribute("aria-pressed") === "true") { aft.setAttribute("aria-pressed", "false"); mor.setAttribute("aria-pressed", "true"); }
  }
  $("days").addEventListener("click", syncTimes); syncTimes();
  function agendaItems() {''')
open(os.path.join(pub, "site.js"), "w").write(js)
import hashlib
open(os.path.join(out, "src/v2/version.ts"), "w").write('// Generated. Changes whenever site.js changes, so browsers fetch the new file.\nexport const SITE_JS = "/v2/site.js?v=%s";\n' % hashlib.sha1(js.encode()).hexdigest()[:10])

# ---------- HTML fragments ----------
def clean(h):
    h = re.sub(r"<style>.*?</style>|<link[^>]*>|<meta[^>]*>|<title>.*?</title>", "", h, flags=re.S)
    h = h.replace("assets/brand/rma-icon-gold.png", "/v2/rma-icon-gold.png")
    h = h.replace("Mockup. On the live site this sends your request and we confirm by email. Nothing was sent.",
                  "Sent to our team. We confirm the time by email.")
    # the discovery call needs to know who is asking
    h = h.replace('<div class="agenda"><span class="k">On the agenda</span>',
                  '<div class="fld"><label for="rvName">Your name</label><input id="rvName" autocomplete="name"></div>'
                  '<div class="fld"><label for="rvEmail">Work email</label><input id="rvEmail" type="email" autocomplete="email" placeholder="you@yourproperty.com" aria-describedby="rvErr"></div>'
                  '<div class="fld"><label for="rvProp">Property name <span class="opt">(optional)</span></label><input id="rvProp" autocomplete="organization"></div>'
                  '<input class="vh" id="rvHp" name="company_site" tabindex="-1" autocomplete="off" aria-hidden="true">'
                  '<p class="err" id="rvErr" aria-live="polite"></p>'
                  '<div class="agenda"><span class="k">On the agenda</span>')
    h = h.replace('<p class="err" id="b3Err" aria-live="polite"></p></div>',
                  '<p class="err" id="b3Err" aria-live="polite"></p></div><input class="vh" id="b3Hp" name="company_site" tabindex="-1" autocomplete="off" aria-hidden="true">')
    # ---- fixes phase 2: no mockup footer line, real mailto, WhatsApp as text, spaced Next page ----
    h = h.replace('<span>Website mockup for review. Example figures in USD. No package prices.</span>', '')
    h = h.replace('<span class="addr" id="mailAddr">info@revolutionmedia.agency</span>',
                  '<!--email_off--><a class="addr" id="mailAddr" href="mailto:info@revolutionmedia.agency">info@revolutionmedia.agency</a><!--/email_off-->')
    h = h.replace('<span class="fine" style="margin:0">We reply within 24 hours.</span></div>',
                  '<span class="fine" style="margin:0">We reply within 24 hours.</span></div><p class="fine wa-line">Or message us on WhatsApp: <a href="https://wa.me/27688161597" target="_blank" rel="noopener">+27 68 816 1597</a></p>', 1)
    h = h.replace('<span class="k" id="nextK">Next page</span><span class="t">', '<span class="k" id="nextK">Next page</span> <span class="t">')
    h = h.replace('<div class="menu-foot"><span class="addr">info@revolutionmedia.agency</span>', '<div class="menu-foot"><span class="addr"><!--email_off--><a href="mailto:info@revolutionmedia.agency" style="color:inherit">info@revolutionmedia.agency</a><!--/email_off--></span>')
    # ---- fixes phase 1: real WhatsApp and referral links, no mockup controls ----
    WA = "https://wa.me/27688161597?text=Hi%2C%20I%27d%20like%20to%20talk%20about%20direct%20bookings%20for%20my%20property."
    h = h.replace('<button class="btn btn-sec" type="button" data-mock="a WhatsApp chat with Revolution Media">Message us on WhatsApp</button>',
                  '<a class="btn btn-sec" href="%s" target="_blank" rel="noopener">Message us on WhatsApp</a>' % WA)
    h = re.sub(r'<button class="wa" type="button" aria-label="Message us on WhatsApp" data-mock="a WhatsApp chat with Revolution Media">(.*?)</button>',
               lambda m: '<a class="wa" href="%s" target="_blank" rel="noopener" aria-label="Message us on WhatsApp">%s</a>' % (WA, m.group(1)), h, flags=re.S)
    h = h.replace('<button class="btn btn-sec" type="button" data-mock="the referral programme page">Refer a business</button>',
                  '<a class="btn btn-sec" href="/referral-program">Refer a business</a>')
    h = h.replace('<div class="toast" id="toast" role="status" aria-live="polite"></div>', '')
    h = h.replace("Nothing typed here is stored or sent. ", "Nothing typed here is stored. If you book a call, this estimate is sent with your request so we can prepare. ")
    h = re.sub(r'href="#([a-z0-9-]+)"', lambda m: 'href="%s"' % (ROUTES.get(m.group(1)) or "#" + m.group(1)), h)
    h = re.sub(r' aria-current="(true|false)"', "", h)   # site.js marks the current page
    h = re.sub(r'href="#" data-to="([A-Za-z0-9-]+)"', r'href="#\1" data-to="\1"', h)   # chapter links work without script
    h = re.sub(r"\n\s*\n+", "\n", h)
    return h.strip()
def text(h): return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", h)).replace(" ,", ",").replace(" .", ".").strip()
def drop_div(h, i):
    """Remove the <div> that starts at i, with everything inside it."""
    depth, j = 0, i
    for t in re.finditer(r"<div[\s>]|</div>", h[i:]):
        depth += 1 if t.group(0).startswith("<div") else -1
        if depth == 0: return h[:i] + h[i + t.end():]
    raise SystemExit("unbalanced div")
NEXTP = re.compile(r'<section class="nextp-band">.*?</section>', re.S)
caps = {f[:-5]: json.load(open(os.path.join(cap, f))) for f in sorted(os.listdir(cap)) if f.endswith(".json")}
home = caps["home"]
open(os.path.join(frag, "chrome-top.html"), "w").write(clean(home["top"]))
# The booking band is shared. On every page but home it is compact, and on
# contact its form moves into the page; this tiny script sets that before paint.
bot = NEXTP.sub("", clean(home["bot"])).strip()
fixbook = ('<script>(function(){var v=document.documentElement.getAttribute("data-view"),b=document.getElementById("book");'
           'if(b&&v!=="home"){b.classList.add("compact");if(v==="contact")b.hidden=true;}})()</script>')
bot = bot.replace("</section>", "</section>" + fixbook, 1) if bot.startswith('<section class="band dark close-band" id="book">') else bot
assert fixbook in bot, "booking band not first in footer area"
bot = re.sub(r'<li>\$[0-9,]+ a year in OTA commission, from the homepage calculator</li>', "", bot)
open(os.path.join(frag, "chrome-bottom.html"), "w").write(bot)
PAGES_META = {}
for k, d in caps.items():
    m = clean(d["main"])
    attrs = re.match(r"^<main([^>]*)>", m).group(1)
    m = re.sub(r"^<main[^>]*>|</main>$", "", m).strip()
    if k == "contact":   # the form arrives from the booking band at runtime
        m = drop_div(m, m.index('<div class="resv">', m.index('id="contactSlot"')))
    nx = NEXTP.search(clean(d["bot"]))
    if nx: m += "\n" + nx.group(0)
    m = re.sub(r'(<h3>([^<]+)</h3><p>.*?</p><a class="lnk" href="[^"]+">)Learn more</a>', lambda x: x.group(1) + 'Learn more<span class="vh"> about ' + x.group(2) + "</span></a>", m)
    open(os.path.join(frag, k + ".html"), "w").write(m)
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", m, re.S)
    sub = re.search(r'<p class="(?:sub|hero-sub|lead)[^"]*"[^>]*>(.*?)</p>', m, re.S)
    faqs = [[text(q), text(a)] for q, a in re.findall(r'<button class="acc-btn"[^>]*><span>(.*?)</span>.*?<div class="acc-panel">(.*?)</div></div></div></li>', m, re.S)]
    name = {x["slug"]: x["name"] for x in data["services"]}.get(k, "")
    PAGES_META[k] = {"name": name, "view": d["view"], "path": ROUTES.get(k, "/"), "h1": text(h1.group(1)) if h1 else "", "sub": text(sub.group(1)) if sub else "", "faqs": faqs}
    print("fragment", k, len(m), "faqs", len(faqs))
json.dump(PAGES_META, open(os.path.join(out, "src/v2/pages.json"), "w"), indent=1)
bad = [w for w in ["Mockup", "—"] if w in js + css + open(os.path.join(frag, "chrome-bottom.html")).read()]
print("css", len(css), "js", len(js), "routes", len(ROUTES), "leftover:", bad)

# TypeScript modules so the pages import the HTML at build time (no file reads at runtime)
for f in os.listdir(frag):
    if f.endswith(".html"):
        open(os.path.join(frag, f[:-5] + ".ts"), "w").write("// Generated by scripts/v2/build.py from design/mockup.html. Do not edit by hand.\nconst html: string = " + json.dumps(open(os.path.join(frag, f)).read()) + ";\nexport default html;\n")
        os.remove(os.path.join(frag, f))
keys = sorted(f[:-3] for f in os.listdir(frag) if f.endswith(".ts") and f != "index.ts")
pages = [k for k in keys if not k.startswith("chrome-")]
idx = "// Generated by scripts/v2/build.py. Every rebuilt page's server HTML, by mockup key.\n"
idx += "".join('import p%d from "./%s";\n' % (i, k) for i, k in enumerate(pages))
idx += "\nconst fragments: Record<string, string> = {\n" + "".join('  "%s": p%d,\n' % (k, i) for i, k in enumerate(pages)) + "};\nexport default fragments;\n"
open(os.path.join(frag, "index.ts"), "w").write(idx)
pk = json.loads(re.search(r"var PK = (\[.*?\]);", s, re.S).group(1))
json.dump(pk, open(os.path.join(out, "src/v2/packages.json"), "w"), indent=1)
