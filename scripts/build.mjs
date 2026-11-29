#!/usr/bin/env node
// Build the static site into dist/: every scene and sticker as an SVG file, data.json for the app, and the app page.
// Audio is added separately (scripts/audio.py, run by the Pages workflow), into dist/audio/<voice>/<word>_<n>.mp3.
//
//   node scripts/build.mjs [--out dist] [--group id ...]
import { mkdirSync, readFileSync, writeFileSync, existsSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { renderScene, renderSticker } from "../src/kit.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const readJSON = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));

// Groups that have data, in learning order (config/groups.json order).
export function loadGroups(only = null) {
  const plan = readJSON("config/groups.json").groups;
  return plan.filter((g) => existsSync(join(ROOT, "data/groups", `${g.id}.json`)) && (!only || only.includes(g.id)))
    .map((g) => ({ ...g, ...readJSON(`data/groups/${g.id}.json`) }));
}

export async function loadScenes(groupId) {
  const p = join(ROOT, "scenes", `${groupId}.mjs`);
  return existsSync(p) ? (await import(pathToFileURL(p).href)).default : {};
}

export const sceneId = (wordId, n) => `${wordId}_${n}`;

export async function build({ out = "dist", only = null } = {}) {
  const dist = join(ROOT, out), cfg = readJSON("config/app.json");
  for (const d of ["", "svg", "sticker"]) mkdirSync(join(dist, d), { recursive: true });
  const groups = loadGroups(only), data = { config: cfg, groups: [] };
  let scenes = 0;
  for (const g of groups) {
    const S = await loadScenes(g.id), words = [];
    for (const w of g.words) {
      w.s.forEach((s, i) => {
        const id = sceneId(w.id, i + 1), fn = S[id];
        if (!fn) throw new Error(`missing scene ${id} in scenes/${g.id}.mjs`);
        writeFileSync(join(dist, "svg", `${id}.svg`), renderScene(fn, "s"));
        scenes++;
      });
      writeFileSync(join(dist, "sticker", `${w.id}.svg`), renderSticker(S[sceneId(w.id, 1)], "k"));
      words.push({ id: w.id, w: w.w, pos: w.pos, level: w.level, en: w.en, s: w.s });
    }
    data.groups.push({ id: g.id, title: g.title, en: g.en, level: g.level, words });
  }
  writeFileSync(join(dist, "data.json"), JSON.stringify(data));
  copyFileSync(join(ROOT, "src/app/index.html"), join(dist, "index.html"));
  writeFileSync(join(dist, ".nojekyll"), "");
  return { groups: groups.length, words: data.groups.reduce((n, g) => n + g.words.length, 0), scenes };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const a = process.argv.slice(2), out = a.includes("--out") ? a[a.indexOf("--out") + 1] : "dist";
  const only = a.includes("--group") ? a.slice(a.indexOf("--group") + 1).filter((x) => !x.startsWith("--")) : null;
  build({ out, only }).then((r) => console.log(`built ${r.groups} groups, ${r.words} words, ${r.scenes} scenes -> ${out}/`));
}
