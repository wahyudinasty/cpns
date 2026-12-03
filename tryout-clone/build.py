"""Build a self-contained clone of https://rekrutmencpns.id/tryout.

- Inlines Poppins (latin subset) and a subset of Bootstrap Icons as base64 data URIs,
  so the page works offline / inside sandboxed previews.
- Fixes broken nav markup and the wrong active menu item from the original.
- Replaces the Cloudflare email-obfuscation link with a plain mailto.
"""
import base64, io, re, urllib.request
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent
REF = ROOT.parent / "ref"
html = (REF / "tryout.html").read_text(encoding="utf-8")

# ---------- 1. Fix markup issues ----------
nav_old = re.search(r'<ul class="links">.*?</ul></span></a></li>\s*</ul>', html, re.S).group(0)
nav_new = '''<ul class="links">
          <li><a href="https://rekrutmencpns.id/#jadwal">Jadwal</a></li>
          <li><a href="https://rekrutmencpns.id/#paket">Paket</a></li>
          <li><a href="https://rekrutmencpns.id/tryout" class="on" aria-current="page">Try Out</a></li>
          <li><a href="https://rekrutmencpns.id/materi">Materi</a></li>
          <li><a href="https://rekrutmencpns.id/formasi">Formasi</a></li>
          <li><a href="https://rekrutmencpns.id/cpns">CPNS 2026<span class="new">Baru</span></a></li>
        </ul>'''
html = html.replace(nav_old, nav_new)

html = re.sub(
    r'<span><a href="/cdn-cgi/l/email-protection"[^>]*>.*?</a></span>',
    '<span><a href="mailto:admin@rekrutmencpns.id">admin@rekrutmencpns.id</a></span>',
    html, flags=re.S)
html = re.sub(r'<script data-cfasync="false" src="/cdn-cgi/[^"]+"></script>', '', html)

# ---------- 2. Remove external font/icon links ----------
html = re.sub(r'\s*<link rel="preconnect"[^>]*/>', '', html)
html = re.sub(r'\s*<link href="https://fonts.googleapis.com[^>]*/>', '', html)
html = re.sub(r'\s*<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons[^>]*/>', '', html)

def b64(data: bytes) -> str:
    return base64.b64encode(data).decode()

# ---------- 3. Poppins (latin only) ----------
pcss = (REF / "assets" / "poppins.css").read_text()
font_css = []
for block in re.findall(r'/\* latin \*/\s*(@font-face \{.*?\})', pcss, re.S):
    url = re.search(r'url\((.*?)\)', block).group(1)
    data = urllib.request.urlopen(url).read()
    font_css.append(block.replace(url, "data:font/woff2;base64," + b64(data)))

# ---------- 4. Bootstrap Icons subset ----------
bicss = (REF / "assets" / "bi.css").read_text()
used = set(re.findall(r'\bbi-([a-z0-9-]+)', html))
glyph_map = dict(re.findall(r'\.bi-([a-z0-9-]+)::before \{ content: "\\([0-9a-f]+)"; \}', bicss))
used = {u for u in used if u in glyph_map}
codepoints = [int(glyph_map[u], 16) for u in used]

font = TTFont(REF / "assets" / "bi.woff2")
opts = subset.Options(); opts.flavor = "woff2"; opts.layout_features = []
sub = subset.Subsetter(opts); sub.populate(unicodes=codepoints); sub.subset(font)
buf = io.BytesIO(); font.flavor = "woff2"; font.save(buf)

icon_css = ['@font-face { font-display: block; font-family: "bootstrap-icons"; '
            'src: url("data:font/woff2;base64,' + b64(buf.getvalue()) + '") format("woff2"); }',
            '.bi::before, [class^="bi-"]::before, [class*=" bi-"]::before { display: inline-block; '
            'font-family: bootstrap-icons !important; font-style: normal; font-weight: normal !important; '
            'font-variant: normal; text-transform: none; line-height: 1; vertical-align: -.125em; '
            '-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }']
icon_css += [f'.bi-{u}::before {{ content: "\\{glyph_map[u]}"; }}' for u in sorted(used)]

embedded = "\n  <style>\n    /* Embedded fonts: Poppins + Bootstrap Icons (subset) */\n    " + \
           "\n    ".join(font_css + icon_css) + "\n  </style>\n"
html = html.replace("\n  <style>", embedded + "\n  <style>", 1)

out = ROOT / "index.html"
out.write_text(html, encoding="utf-8")
print(f"icons: {len(used)}  ->  {out} ({out.stat().st_size/1024:.0f} KB)")
