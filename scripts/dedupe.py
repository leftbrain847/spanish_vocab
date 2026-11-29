#!/usr/bin/env python3
"""Keep each word in the earliest planned group that teaches it (config/groups.json order): later copies are removed
from data/groups/<id>.json and their scenes from scenes/<id>.mjs. Same id, or same headword and part of speech, is a copy.
Builders work in parallel, so collisions show up at merge time; run this, then `node --test`.
    python3 scripts/dedupe.py [--dry-run]"""
import json, re, sys, unicodedata, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
dry = "--dry-run" in sys.argv
def norm(s):
    s = unicodedata.normalize("NFD", s.lower()); s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"^(el|la|los|las|un|una) ", "", s).strip()
KEY = re.compile(r"^  ([a-z0-9_]+?)_([12])\s*:")
seen_id, seen_head = {}, {}
for g in json.loads((root / "config/groups.json").read_text())["groups"]:
    p = root / "data/groups" / f"{g['id']}.json"
    if not p.exists(): continue
    d = json.loads(p.read_text()); drop = []
    for w in d["words"]:
        h = norm(w["w"]) + "|" + w["pos"]
        first = seen_id.get(w["id"]) or seen_head.get(h)
        if first: drop.append(w["id"]); print(f"{g['id']}: drop {w['id']} ({w['w']}), already in {first}")
        else: seen_id[w["id"]] = g["id"]; seen_head[h] = g["id"]
    if not drop or dry: continue
    d["words"] = [w for w in d["words"] if w["id"] not in drop]
    p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n")
    sp = root / "scenes" / f"{g['id']}.mjs"; out, skip = [], False
    for line in sp.read_text().split("\n"):
        m = KEY.match(line)
        if m: skip = m.group(1) in drop
        elif line.startswith("}"): skip = False
        if not skip: out.append(line)
    sp.write_text("\n".join(out))
