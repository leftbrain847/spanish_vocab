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
# scene keys in either style builders use: "  word_1: ..." inside the object, or "S.word_1 = ..." assignments
KEYS = [re.compile(r"^  ([a-z0-9_]+?)_([12])\s*:"), re.compile(r"^[A-Za-z_$][\w$]*\.([a-z0-9_]+?)_([12])\s*=")]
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
    if dry: continue
    if drop:
        d["words"] = [w for w in d["words"] if w["id"] not in drop]
        p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n")
    keep = {w["id"] for w in d["words"]}   # also prunes scenes whose word is gone (orphans)
    sp = root / "scenes" / f"{g['id']}.mjs"; out, skip, cut, assign = [], False, 0, False
    for line in sp.read_text().split("\n"):
        hit = [(i, r.match(line)) for i, r in enumerate(KEYS) if r.match(line)]
        if hit:
            assign = hit[0][0] == 1; skip = hit[0][1].group(1) not in keep; cut += skip
        elif skip and (line.startswith("export") or (not assign and line.startswith("}"))):
            skip = False
        if not skip: out.append(line)
    if cut: sp.write_text("\n".join(out)); print(f"{g['id']}: removed {cut} orphan scenes")
