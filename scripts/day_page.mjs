#!/usr/bin/env node
// One self-contained page for the sprint day snapshot: the app with its data and every picture inlined (no audio).
//   node scripts/build.mjs && node scripts/day_page.mjs [dist] > page.html
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const dist = process.argv[2] || "dist";
const img = {};
for (const d of ["svg", "sticker"]) for (const f of readdirSync(join(dist, d))) img[`${d}/${f}`] = "data:image/svg+xml;base64," + Buffer.from(readFileSync(join(dist, d, f))).toString("base64");
const data = JSON.parse(readFileSync(join(dist, "data.json"), "utf8"));
const inline = JSON.stringify({ data, img }).replace(/</g, "\\u003c");
process.stdout.write(readFileSync(join(dist, "index.html"), "utf8").replace("<script>\n{", `<script>window.INLINE=${inline};</script>\n<script>\n{`));
