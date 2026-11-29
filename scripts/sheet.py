#!/usr/bin/env python3
"""Contact sheet for review: every scene of a group with its sentence, as one PNG (sheets/<group>.png, not committed).
   node scripts/build.mjs --group <id> && python3 scripts/sheet.py <id> [--chrome /path/to/chrome]"""
import json, sys, pathlib, html
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parent.parent
gid = sys.argv[1]
chrome = sys.argv[sys.argv.index("--chrome") + 1] if "--chrome" in sys.argv else None
data = json.loads((root / "dist/data.json").read_text())
g = next(x for x in data["groups"] if x["id"] == gid)
cells = []
for w in g["words"]:
    for i, s in enumerate(w["s"], 1):
        svg = (root / f"dist/svg/{w['id']}_{i}.svg").read_text()
        cells.append(f'<div class="c">{svg}<p><b>{html.escape(w["id"])}_{i}</b> {html.escape(s["es"])}</p></div>')
page = f"""<html><body style="margin:0;background:#fff;font:13px -apple-system,Helvetica,Arial">
<div style="display:grid;grid-template-columns:repeat(6,240px);gap:6px;padding:6px">{''.join(cells)}</div>
<style>.c svg{{width:240px;height:240px;display:block}}.c p{{margin:2px 0 6px;height:32px;overflow:hidden}}</style></body></html>"""
out = root / "sheets"; out.mkdir(exist_ok=True)
PER = 24   # scenes per sheet image, so each stays readable
with sync_playwright() as p:
    b = p.chromium.launch(**({"executable_path": chrome} if chrome else {}))
    pg = b.new_page(viewport={"width": 1500, "height": 800})
    for n in range(0, len(cells), PER):
        f = out / f"{gid}_{n // PER + 1}.html"
        f.write_text(page.replace("".join(cells), "".join(cells[n:n + PER])))
        pg.goto(f.as_uri()); pg.wait_for_timeout(300)
        pg.screenshot(path=str(f.with_suffix(".png")), full_page=True)
        print(f.with_suffix(".png"))
    b.close()
