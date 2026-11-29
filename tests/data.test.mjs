// Every group file is valid, every sentence has its scene, and no word is taught twice.
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadGroups, loadScenes, readJSON, sceneId } from "../scripts/build.mjs";
import { renderScene, renderSticker } from "../src/kit.mjs";

const cfg = readJSON("config/app.json");
const plan = readJSON("config/groups.json").groups;
const groups = loadGroups();
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^(el|la|los|las|un|una) /, "").trim();

test("every group in data/ is in the plan", () => {
  for (const g of groups) assert.ok(plan.find((p) => p.id === g.id), g.id);
});

test("word entries are complete", () => {
  for (const g of groups) for (const w of g.words) {
    const at = `${g.id}/${w.id}`;
    assert.match(w.id, /^[a-z0-9_]+$/, `${at}: id must be lowercase_with_underscores`);
    assert.ok(w.w && w.en, `${at}: needs w and en`);
    assert.ok(cfg.pos[w.pos], `${at}: unknown pos ${w.pos}`);
    assert.ok(cfg.levels.includes(w.level), `${at}: level must be A1 or A2`);
    assert.equal(w.s.length, cfg.sentencesPerWord, `${at}: needs ${cfg.sentencesPerWord} sentences`);
    for (const s of w.s) {
      assert.ok(s.es && s.en && s.key, `${at}: sentence needs es, en, key`);
      assert.ok(s.es.includes(s.key), `${at}: key "${s.key}" not found in "${s.es}"`);
    }
    assert.notEqual(w.s[0].es, w.s[1].es, `${at}: the two sentences must differ`);
  }
});

test("no word id or headword appears twice across groups", () => {
  const ids = new Map(), heads = new Map();
  for (const g of groups) for (const w of g.words) {
    assert.ok(!ids.has(w.id), `id ${w.id} in ${g.id} and ${ids.get(w.id)}`); ids.set(w.id, g.id);
    const h = norm(w.w) + "|" + w.pos;
    assert.ok(!heads.has(h), `"${w.w}" (${w.pos}) in ${g.id} and ${heads.get(h)}`); heads.set(h, g.id);
  }
});

test("every sentence has a scene that renders, and every word a sticker", async () => {
  for (const g of groups) {
    const S = await loadScenes(g.id);
    const used = new Set();
    for (const w of g.words) w.s.forEach((_, i) => {
      const id = sceneId(w.id, i + 1); used.add(id);
      assert.equal(typeof S[id], "function", `${g.id}: missing scene ${id}`);
      const svg = renderScene(S[id], "t");
      assert.ok(svg.length > 600, `${id}: scene looks empty`);
      assert.doesNotMatch(svg, /NaN|undefined|\[object/, `${id}: bad value in SVG`);
    });
    for (const w of g.words) assert.doesNotMatch(renderSticker(S[sceneId(w.id, 1)], "t"), /NaN|undefined/, `${w.id}: bad sticker`);
    for (const id of Object.keys(S)) assert.ok(used.has(id), `${g.id}: scene ${id} has no sentence`);
  }
});
