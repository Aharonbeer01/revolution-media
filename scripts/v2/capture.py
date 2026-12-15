"""Render mockup views in headless Chrome and save each page's server HTML.
usage: capture.py mockup.html outdir key [key...]"""
import sys, os, re, json, html, subprocess
src, out, keys = sys.argv[1], sys.argv[2], sys.argv[3:]
os.makedirs(out, exist_ok=True)
base = open(src).read()
CAP = r"""<script>
setTimeout(function(){
  var v = document.querySelector(".view:not([hidden])");
  var b = document.body.cloneNode(true);
  [].forEach.call(b.querySelectorAll("main.view"), function(m){ if (m.dataset.view !== v.dataset.view) m.remove(); else m.removeAttribute("hidden"); });
  [].forEach.call(b.querySelectorAll("script, .toast.show"), function(s){ if (s.tagName==="SCRIPT") s.remove(); });
  [].forEach.call(b.querySelectorAll(".rv,.in,.play"), function(e){ e.classList.remove("rv","in","play"); });
  var mv = b.querySelector("main.view");
  var top = "", mid = mv.outerHTML, bot = "", seen = false;
  [].forEach.call(b.childNodes, function(n){ var s = n.nodeType===1 ? n.outerHTML : (n.nodeType===3 ? n.textContent : ""); if (n===mv) { seen = true; return; } if (seen) bot += s; else top += s; });
  var r = JSON.stringify({view: v.dataset.view, top: top, main: mid, bot: bot, title: document.title});
  document.documentElement.innerHTML = "<body><pre id='out'></pre></body>";
  document.getElementById("out").textContent = r;
}, 2500);
</script>"""
page = base.replace("\n</body>", "\n" + CAP + "\n</body>") if "\n</body>" in base else base + CAP
tmp = os.path.join(out, "_cap.html"); open(tmp, "w").write(page)
chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for k in keys:
    r = subprocess.run([chrome, "--headless=new", "--disable-gpu", "--user-data-dir=" + os.path.abspath("prof"), "--window-size=1440,900",
                        "--virtual-time-budget=6000", "--dump-dom", "file://" + os.path.abspath(tmp) + "#" + k], capture_output=True, text=True)
    m = re.search(r"<pre id=\"out\">(.*?)</pre>", r.stdout, re.S)
    if not m: print("FAIL", k); continue
    d = json.loads(html.unescape(m.group(1)))
    json.dump(d, open(os.path.join(out, k + ".json"), "w"))
    print(k, d["view"], len(d["top"]), len(d["main"]), len(d["bot"]))
os.remove(tmp)
