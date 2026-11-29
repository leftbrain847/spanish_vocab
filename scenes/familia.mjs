// Scenes for the "familia" group. Helpers first (people presets, props), then one function per sentence.
// Every size and colour comes from the kit's PAL or the constants below, so the cast can be retuned in one place.

const FLOOR = 236;
const ENDS = { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [6, 112], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70, 1], head: [14, 140] };

// ---------- the cast: one look per family member, reused everywhere ----------
const cast = (P) => {
  const H = P.hair;
  return {
    dad: { hair: "short", hc: H.brown, top: P.blue, bottom: P.dark, skin: P.skin[1] },
    mom: { hair: "long", hc: H.brown, top: P.red, bottom: P.navy, skin: P.skin[1] },
    gpa: { hair: "bald", hc: H.white, glasses: true, must: true, top: P.tan, bottom: P.grayD, skin: P.skin[0] },
    gma: { hair: "bun", hc: H.gray, glasses: true, top: P.lilac, dress: true, bottom: P.purple, skin: P.skin[0] },
    boy: { age: "kid", hair: "short", hc: H.black, top: P.teal, bottom: P.blue, skin: P.skin[2] },
    girl: { age: "kid", hair: "pony", hc: H.brown, top: P.pink, bottom: P.purple, skin: P.skin[2] },
    uncle: { hair: "short", hc: H.black, beard: true, top: P.green, bottom: P.navy, skin: P.skin[3] },
    aunt: { hair: "long", hc: H.red, top: P.orange, dress: true, bottom: P.brownD, skin: P.skin[0] },
    teen: { hair: "short", hc: H.brown, top: P.orange, bottom: P.blue, skin: P.skin[2], s: .92 },
    bride: { hair: "bun", hc: H.brown, top: P.white, dress: true, bottom: P.white, skin: P.skin[0], shoes: P.grayL },
    groom: { hair: "short", hc: H.black, top: P.navy, bottom: P.navy, skin: P.skin[2] },
  };
};

const unit = (o) => (o.s || 1) * (o.age === "kid" ? .8 : 1);
const headOf = (o) => { const u = unit(o); return { x: o.x, y: o.y - 124 * u, r: (o.age === "kid" ? 25 : 22) * u, u }; };
const handOf = (o, i, a) => { const u = unit(o), sg = i ? 1 : -1; if (typeof a !== "string") return { x: a.x, y: a.y }; const [ex, ey] = ENDS[a] || ENDS.down; return { x: o.x + sg * (a === "mouth" || a === "head" ? -ex : ex) * u, y: o.y - ey * u }; };

// arm: a kit pose name, "none", or an absolute hand point {x, y[, ex, ey]} (ex/ey = elbow control)
function arm(k, o, i, a) {
  if (a === "none") return "";
  const u = unit(o), sg = i ? 1 : -1, sx = o.x + sg * 21 * u, sy = o.y - 92 * u, top = o.top || k.PAL.blue, skin = o.skin || k.PAL.skin[0];
  let mid = "L";
  if (typeof a === "string") { const b = (ENDS[a] || ENDS.down)[2]; mid = a === "mouth" ? `Q${o.x + sg * 38 * u},${o.y - 74 * u} ` : b ? `L${o.x + sg * 40 * u},${o.y - 78 * u} ` : "L"; }
  else if (a.ex != null) mid = `Q${a.ex},${a.ey} `;
  const h = handOf(o, i, a);
  if (mid === "L" && Math.abs(h.y - sy) < 6) mid = `Q${(sx + h.x) / 2},${(sy + h.y) / 2 + 6} `; // a flat arm would lose its shadow box
  return k.L(`M${sx},${sy} ${mid}${h.x},${h.y}`, top, 11 * u) + k.C(h.x, h.y, 6 * u, skin);
}
// a person: kit body and head, then `mid` (things held against the body), then the arms, then `post`
function fig(k, base, o) {
  const p = { ...base, ...o }, arms = p.arms || ["down", "down"];
  let pre = p.pre || "";
  if (p.veil) { const h = headOf(p); pre += k.P(`M${h.x - h.r * .9},${h.y - h.r * .7} Q${h.x - h.r * 2},${h.y + h.r * 2} ${h.x - h.r * 1.5},${h.y + h.r * 3.6} L${h.x + h.r * 1.5},${h.y + h.r * 3.6} Q${h.x + h.r * 2},${h.y + h.r * 2} ${h.x + h.r * .9},${h.y - h.r * .7}Z`, k.PAL.cloud); }
  if (p.longer) { const h = headOf(p); pre += k.R(h.x - h.r * 1.2, h.y - h.r * .3, h.r * 2.4, h.r * 3.8, p.hc, 12); }
  if (p.pack) { const u = unit(p); pre += k.R(p.x - 29 * u, p.y - 106 * u, 58 * u, 46 * u, p.pack, 10 * u); }
  let post = p.post || "";
  if (p.bow) { const u = unit(p), y = p.y - 99 * u; post += k.P(`M${p.x},${y} l${-9 * u},${-5 * u} v${10 * u}Z M${p.x},${y} l${9 * u},${-5 * u} v${10 * u}Z`, k.PAL.ink); }
  if (p.apron) { const u = unit(p); post += k.P(`M${p.x - 14 * u},${p.y - 92 * u} h${28 * u} l${4 * u},${50 * u} h${-36 * u}Z`, p.apron); }
  if (p.pack) { const u = unit(p); post += k.L(`M${p.x - 13 * u},${p.y - 100 * u} v${40 * u} M${p.x + 13 * u},${p.y - 100 * u} v${40 * u}`, k.PAL.brownD, 4 * u); }
  if (p.bigGlasses) { const h = headOf(p), ex = h.r * .36, ey = h.y + h.r * .12, gr = h.r * .3; post += k.line(`M${h.x - ex - gr},${ey} a${gr},${gr} 0 1 0 ${2 * gr},0 a${gr},${gr} 0 1 0 ${-2 * gr},0 M${h.x + ex - gr},${ey} a${gr},${gr} 0 1 0 ${2 * gr},0 a${gr},${gr} 0 1 0 ${-2 * gr},0 M${h.x - ex + gr},${ey} H${h.x + ex - gr} M${h.x - ex - gr},${ey} l${-h.r * .25},${-h.r * .1} M${h.x + ex + gr},${ey} l${h.r * .25},${-h.r * .1}`, p.bigGlasses, Math.max(2.4, h.r * .13)); }
  return pre + k.person({ ...p, arms: [] }) + (p.mid || "") + arms.map((a, i) => arm(k, p, i, a)).join("") + post;
}
const tilt = (k, deg, x, y, s) => k.g(`rotate(${deg} ${x} ${y})`, s);

// ---------- small props ----------
const heart = (k, x, y, s = 1, c = k.PAL.red2) => k.P(`M${x},${y + 9 * s} C${x - 16 * s},${y - 1 * s} ${x - 11 * s},${y - 17 * s} ${x},${y - 8 * s} C${x + 11 * s},${y - 17 * s} ${x + 16 * s},${y - 1 * s} ${x},${y + 9 * s}Z`, c);
const zzz = (k, x, y, c = k.PAL.blue) => [[0, 0, 8], [12, -16, 11], [28, -36, 14]].map(([dx, dy, z]) => k.line(`M${x + dx},${y + dy} h${z} l${-z},${z} h${z}`, c, 3)).join("");
const note = (k, x, y, c = k.PAL.navy) => k.E(x, y, 6, 4.5, c, -20) + k.L(`M${x + 5},${y - 1} V${y - 20} l9,5`, c, 2.6);
const sparkle = (k, x, y, s = 1, c = k.PAL.gold) => k.line(`M${x},${y - 9 * s} V${y + 9 * s} M${x - 9 * s},${y} H${x + 9 * s} M${x - 5 * s},${y - 5 * s} l${10 * s},${10 * s} M${x + 5 * s},${y - 5 * s} l${-10 * s},${10 * s}`, c, 2.4 * s);
const ring = (k, x, y, r = 8) => k.L(`M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0`, k.PAL.gold, r * .42) + k.C(x, y - r * 1.05, r * .42, k.PAL.blueL);
const baby = (k, x, y, s = 1, c = k.PAL.blueL, o = {}) => k.E(x, y, 27 * s, 15 * s, c, o.rot || 0) + k.head({ x: x + (o.flip ? 22 : -22) * s, y: y - 5 * s, r: 13 * s, skin: o.skin || k.PAL.skin[0], hair: "none", mood: o.mood || "happy" }) + k.line(`M${x + (o.flip ? 20 : -24) * s},${y - 17 * s} q${3 * s},${-5 * s} ${6 * s},0`, k.PAL.hair.brown, 2.2 * s) + k.line(`M${x - 4 * s},${y - 12 * s} q${10 * s},${12 * s} ${4 * s},${26 * s}`, k.PAL.white, 2);
const cake = (k, x, y, n = 0, w = 86, c = k.PAL.rose) => {
  let g = k.E(x, y, w / 2 + 12, 7, k.PAL.white) + k.R(x - w / 2, y - 40, w, 38, c, 6) + k.R(x - w / 2 - 3, y - 46, w + 6, 13, k.PAL.paper, 6);
  g += [.15, .35, .6, .85].map(f => k.E(x - w / 2 + f * w, y - 33, 4, 7, k.PAL.paper)).join("") + k.D([.2, .5, .8].map(f => `<circle cx="${x - w / 2 + f * w}" cy="${y - 16}" r="3" fill="${k.PAL.red2}"/>`).join(""));
  const cols = [k.PAL.blue2, k.PAL.gold, k.PAL.teal, k.PAL.purple, k.PAL.orange];
  for (let i = 0; i < n; i++) { const cx = x - w / 2 + (i + .5) * w / n; g += k.R(cx - 3, y - 70, 6, 25, cols[i % 5], 2) + k.E(cx, y - 77, 4, 7, k.PAL.orange) + k.D(`<ellipse cx="${cx}" cy="${y - 75}" rx="2" ry="3.5" fill="${k.PAL.gold}"/>`); }
  return g;
};
const gift = (k, x, y, w = 40, h = 34, c = k.PAL.red2, rc = k.PAL.gold) => k.R(x - w / 2, y - h, w, h, c, 3) + k.R(x - w / 2 - 3, y - h - 9, w + 6, 11, c, 3) + k.R(x - 4, y - h - 9, 8, h + 9, rc, 1) + k.E(x - 9, y - h - 14, 9, 6, rc, -25) + k.E(x + 9, y - h - 14, 9, 6, rc, 25);
const tv = (k, x, y) => k.R(x - 30, y - 30, 60, 30, k.PAL.wood, 3) + k.R(x - 44, y - 92, 88, 58, k.PAL.dark, 5) + k.R(x - 38, y - 86, 76, 46, k.PAL.blueL, 2) + k.D(`<circle cx="${x + 18}" cy="${y - 74}" r="8" fill="${k.PAL.sun}"/><path d="M${x - 38},${y - 44} l20,-18 l14,10 l18,-16 l24,24Z" fill="${k.PAL.green}"/>`) + k.R(x - 6, y - 36, 12, 6, k.PAL.dark, 1);
const stove = (k, x, y) => k.R(x - 42, y - 92, 84, 92, k.PAL.grayL, 4) + k.R(x - 46, y - 98, 92, 8, k.PAL.dark, 2) + k.R(x - 32, y - 66, 64, 50, k.PAL.grayD, 4) + k.D(`<rect x="${x - 24}" y="${y - 58}" width="48" height="30" rx="3" fill="#0003"/>` + [-24, -8, 8, 24].map(d => `<circle cx="${x + d}" cy="${y - 80}" r="4" fill="${k.PAL.dark}"/>`).join("")) + k.R(x - 20, y - 70, 40, 4, k.PAL.dark, 2);
const pot = (k, x, y, c = k.PAL.red2, steam = true) => k.R(x - 38, y - 26, 12, 6, k.PAL.dark, 3) + k.R(x + 26, y - 26, 12, 6, k.PAL.dark, 3) + k.R(x - 28, y - 32, 56, 32, c, 6) + k.R(x - 31, y - 36, 62, 8, k.PAL.redD, 4) + (steam ? k.line(`M${x - 12},${y - 44} q-6,-8 0,-16 q6,-8 0,-16 M${x + 10},${y - 44} q-6,-8 0,-16 q6,-8 0,-16`, "#ffffffdd", 3) : "");
const spoon = (k, x1, y1, x2, y2) => k.L(`M${x1},${y1} L${x2},${y2}`, k.PAL.woodL, 5) + k.E(x2, y2, 6, 4, k.PAL.woodL);
const guitar = (k, x, y, rot = -25) => tilt(k, rot, x, y, k.R(x + 16, y - 6, 74, 12, k.PAL.wood, 3) + k.R(x + 86, y - 9, 18, 18, k.PAL.brownD, 3) + k.C(x - 14, y, 27, k.PAL.orange) + k.C(x + 12, y, 21, k.PAL.orange) + k.D(`<circle cx="${x + 4}" cy="${y}" r="8" fill="${k.PAL.brownD}"/><path d="M${x - 26},${y - 3} H${x + 98} M${x - 26},${y + 3} H${x + 98}" stroke="${k.PAL.paper}" stroke-width="1"/>`) + k.R(x - 30, y - 7, 6, 14, k.PAL.brownD, 2));
const flowers = (k, x, y, s = 1) => k.L(`M${x},${y} L${x - 14 * s},${y - 38 * s} M${x},${y} L${x},${y - 46 * s} M${x},${y} L${x + 14 * s},${y - 38 * s} M${x},${y} L${x - 4 * s},${y - 28 * s}`, k.PAL.leafD, 3 * s)
  + [[-14, -40, k.PAL.red2], [0, -48, k.PAL.gold], [14, -40, k.PAL.rose], [-4, -30, k.PAL.purple], [9, -28, k.PAL.white]].map(([dx, dy, c]) => k.C(x + dx * s, y + dy * s, 8 * s, c) + k.D(`<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${3 * s}" fill="${k.PAL.orange}"/>`)).join("")
  + k.P(`M${x - 15 * s},${y - 20 * s} L${x + 15 * s},${y - 20 * s} L${x + 4 * s},${y + 14 * s} L${x - 4 * s},${y + 14 * s}Z`, k.PAL.paper);
const church = (k, x, y, s = 1) => k.R(x - 16 * s, y - 196 * s, 32 * s, 80 * s, k.PAL.paper, 2) + k.P(`M${x - 22 * s},${y - 194 * s} L${x},${y - 226 * s} L${x + 22 * s},${y - 194 * s}Z`, k.PAL.redD) + k.L(`M${x},${y - 226 * s} V${y - 250 * s} M${x - 8 * s},${y - 241 * s} H${x + 8 * s}`, k.PAL.gold, 4 * s)
  + k.R(x - 64 * s, y - 112 * s, 128 * s, 112 * s, k.PAL.paper, 2) + k.P(`M${x - 74 * s},${y - 110 * s} L${x},${y - 158 * s} L${x + 74 * s},${y - 110 * s}Z`, k.PAL.red) + k.C(x, y - 128 * s, 11 * s, k.PAL.blueL)
  + k.P(`M${x - 20 * s},${y} V${y - 50 * s} a${20 * s},${20 * s} 0 0 1 ${40 * s},0 V${y}Z`, k.PAL.wood) + k.D(`<path d="M${x},${y} V${y - 68 * s}" stroke="${k.PAL.brownD}" stroke-width="2"/><circle cx="${x}" cy="${y - 166 * s}" r="${9 * s}" fill="${k.PAL.gold}"/>`)
  + [-44, 44].map(d => k.P(`M${x + d * s - 9 * s},${y - 54 * s} V${y - 80 * s} a${9 * s},${9 * s} 0 0 1 ${18 * s},0 V${y - 54 * s}Z`, k.PAL.blueL)).join("");
const arch = (k, cx, base, w = 150, h = 190) => {
  const r = w / 2, top = base - h + r;
  let g = k.L(`M${cx - r},${base} V${top} A${r},${r} 0 0 1 ${cx + r},${top} V${base}`, k.PAL.leaf, 9);
  const pts = [];
  for (let i = 0; i <= 8; i++) { const a = Math.PI - i * Math.PI / 8; pts.push([cx + r * Math.cos(a), top - r * Math.sin(a)]); }
  for (let yy = top + 26; yy < base - 10; yy += 34) pts.push([cx - r, yy], [cx + r, yy]);
  const cols = [k.PAL.rose, k.PAL.white, k.PAL.gold, k.PAL.pink];
  return g + pts.map(([x, y], i) => k.C(x, y, 8, cols[i % 4]) + k.D(`<circle cx="${x}" cy="${y}" r="3" fill="${k.PAL.orange}"/>`)).join("");
};
const photo = (k, x, y, w, h, content, sc, inner = k.PAL.paper) => k.R(x, y, w, h, k.PAL.woodL, 3) + k.R(x + 5, y + 5, w - 10, h - 10, inner, 1) + k.g(`translate(${x + 5},${y + 5}) scale(${sc})`, content);
const wedPhoto = (k, x, y, w = 70, h = 56) => { const C = cast(k.PAL), sc = (h - 10) / 160; return photo(k, x, y, w, h, fig(k, C.groom, { x: 100, y: 156, bow: true }) + fig(k, C.bride, { x: 160, y: 156, veil: true }) + heart(k, 130, 26, 1.3), sc * .95, k.PAL.wall3).replace(`translate(${x + 5},${y + 5})`, `translate(${x + 5 + (w - 10 - 260 * sc * .95) / 2 - 10},${y + 7})`); };
const famPhoto = (k, x, y, w, h, n = 3) => { const C = cast(k.PAL), sc = (h - 10) / 160; let s = fig(k, C.dad, { x: 70, y: 156 }) + fig(k, C.mom, { x: 190, y: 156 }); s += fig(k, C.boy, { x: 130, y: 156 }); if (n > 3) s += fig(k, C.girl, { x: 250, y: 156 }); return photo(k, x, y, w, h, s, sc, k.PAL.wallBlue); };
const comb = (k, x, y, rot = 0) => tilt(k, rot, x, y, k.R(x - 20, y - 6, 40, 8, k.PAL.teal, 3) + k.L([...Array(9)].map((_, i) => `M${x - 17 + i * 4.2},${y + 1} v9`).join(" "), k.PAL.teal, 2.2));
const can = (k, x, y, c = k.PAL.green, pour = true, d = 1) => k.L(`M${x + 18 * d},${y - 26} L${x + 46 * d},${y - 48}`, c, 6) + k.E(x + 49 * d, y - 50, 6, 4, c, -40 * d) + k.L(`M${x - 18 * d},${y - 30} q${-14 * d},-16 ${4 * d},-24 q${16 * d},-4 ${18 * d},8`, c, 4) + k.R(x - 22, y - 36, 44, 36, c, 6) + (pour ? k.line(`M${x + 50 * d},${y - 44} q2,10 -2,22 M${x + 56 * d},${y - 46} q4,12 2,24 M${x + 44 * d},${y - 42} q-2,10 -6,20`, k.PAL.blue2, 2.4) : "");
const shovel = (k, x, y) => k.L(`M${x},${y - 104} V${y - 24}`, k.PAL.wood, 5) + k.R(x - 9, y - 110, 18, 6, k.PAL.wood, 3) + k.P(`M${x - 11},${y - 26} h22 v14 q0,12 -11,16 q-11,-4 -11,-16Z`, k.PAL.gray);
const bottle = (k, x, y, rot = 0) => tilt(k, rot, x, y, k.R(x - 8, y - 14, 16, 30, k.PAL.white, 5) + k.R(x - 9, y - 20, 18, 7, k.PAL.blue2, 2) + k.E(x, y - 25, 4.5, 6, k.PAL.tan) + k.D(`<rect x="${x - 6}" y="${y - 2}" width="12" height="16" rx="3" fill="${k.PAL.cream}"/>`));
const mic = (k, x, y, rot = 20) => tilt(k, rot, x, y, k.R(x - 4, y, 8, 28, k.PAL.dark, 3) + k.C(x, y - 4, 9, k.PAL.grayD) + k.D(`<path d="M${x - 6},${y - 6} h12 M${x - 6},${y - 2} h12" stroke="${k.PAL.grayL}" stroke-width="1.2"/>`));
const balloon = (k, x, y, c) => k.line(`M${x},${y + 22} q-6,20 2,44`, k.PAL.grayD, 1.5) + k.E(x, y, 16, 20, c) + k.P(`M${x - 3},${y + 19} h6 l-3,5Z`, c) + k.D(`<ellipse cx="${x - 6}" cy="${y - 7}" rx="3" ry="6" fill="#fff" opacity=".5"/>`);
const bunting = (k, y = 30) => k.flat(`<path d="M0,${y} Q150,${y + 26} 300,${y}" stroke="${k.PAL.brownD}" stroke-width="1.5" fill="none"/>`) + [...Array(10)].map((_, i) => { const x = 15 + i * 30, yy = y + 26 * 4 * (x / 300) * (1 - x / 300) * .5; return `<path d="M${x - 10},${yy} h20 l-10,18Z" fill="${[k.PAL.red2, k.PAL.gold, k.PAL.teal, k.PAL.purple][i % 4]}"/>`; }).join("");
const house = (k, x, y, w = 110, h = 80, c = k.PAL.cream, roof = k.PAL.red) => k.R(x - w / 2, y - h, w, h, c, 2) + k.P(`M${x - w / 2 - 10},${y - h + 2} L${x},${y - h - 48} L${x + w / 2 + 10},${y - h + 2}Z`, roof) + k.R(x - 13, y - 44, 26, 44, k.PAL.wood, 2) + k.R(x - w / 2 + 10, y - h + 16, 24, 22, k.PAL.blueL, 2) + k.R(x + w / 2 - 34, y - h + 16, 24, 22, k.PAL.blueL, 2) + k.D(`<path d="M${x - w / 2 + 22},${y - h + 16} v22 M${x + w / 2 - 22},${y - h + 16} v22" stroke="${k.PAL.paper}" stroke-width="2"/>`);
const palm = (k, x, y, s = 1) => k.L(`M${x},${y} Q${x - 6 * s},${y - 60 * s} ${x + 10 * s},${y - 120 * s}`, k.PAL.trunk, 10 * s) + [-150, -110, -60, -20, 20].map(a => k.E(x + 10 * s + Math.cos(a * Math.PI / 180) * 26 * s, y - 120 * s + Math.sin(a * Math.PI / 180) * 18 * s, 30 * s, 8 * s, k.PAL.leaf, a)).join("") + k.C(x + 10 * s, y - 118 * s, 6 * s, k.PAL.brownD);
const fence = (k, x0, x1, y) => k.R(x0, y - 34, x1 - x0, 6, k.PAL.woodLL, 2) + k.R(x0, y - 18, x1 - x0, 6, k.PAL.woodLL, 2) + [...Array(Math.floor((x1 - x0) / 22) + 1)].map((_, i) => k.P(`M${x0 + i * 22},${y} v-40 l5,-6 l5,6 v40Z`, k.PAL.woodLL)).join("");
const chart = (k, x, y0, y1) => k.R(x, y0, 26, y1 - y0, k.PAL.paper, 2) + k.D([...Array(Math.floor((y1 - y0) / 10))].map((_, i) => `<path d="M${x},${y1 - i * 10} h${i % 5 ? 8 : 16}" stroke="${k.PAL.red2}" stroke-width="2"/>`).join(""));
const cane = (k, x, y, h = 84) => k.L(`M${x},${y} V${y - h} q0,-12 12,-12 q8,0 8,8`, k.PAL.wood, 5);
const cupcake = (k, x, y, n = 3) => k.P(`M${x - 18},${y - 24} h36 l-5,24 h-26Z`, k.PAL.blue2) + k.E(x, y - 28, 21, 10, k.PAL.rose) + k.C(x, y - 34, 11, k.PAL.rose) + [...Array(n)].map((_, i) => { const cx = x - 8 + i * 8; return k.R(cx - 2, y - 56, 4, 16, k.PAL.gold, 1) + k.E(cx, y - 61, 3, 5, k.PAL.orange); }).join("");
const arrowDown = (k, x, y, c = k.PAL.red2) => k.P(`M${x - 8},${y - 34} h16 v18 h10 l-18,18 l-18,-18 h10Z`, c);
const crossSign = (k, x, y) => k.R(x - 22, y - 22, 44, 44, k.PAL.white, 6) + k.R(x - 6, y - 16, 12, 32, k.PAL.red2, 2) + k.R(x - 16, y - 6, 32, 12, k.PAL.red2, 2);
const hen = (k, x, y, s = 1) => k.P(`M${x - 36 * s},${y - 30 * s} l-16,-22 l22,8Z`, k.PAL.cream) + k.E(x - 6 * s, y - 26 * s, 38 * s, 26 * s, k.PAL.white) + k.C(x + 28 * s, y - 52 * s, 15 * s, k.PAL.white) + k.P(`M${x + 22 * s},${y - 66 * s} q3,-10 7,-2 q4,-10 7,0 q4,-6 5,4Z`, k.PAL.red2) + k.P(`M${x + 42 * s},${y - 54 * s} l10,4 l-10,4Z`, k.PAL.gold) + k.E(x + 38 * s, y - 42 * s, 4 * s, 6 * s, k.PAL.red2) + k.L(`M${x - 10 * s},${y} v-8 M${x + 6 * s},${y} v-8`, k.PAL.gold, 3) + k.D(`<circle cx="${x + 32 * s}" cy="${y - 55 * s}" r="${2.2 * s}" fill="${k.PAL.ink}"/><path d="M${x - 24 * s},${y - 28 * s} q16,16 34,0" stroke="${k.PAL.grayL}" stroke-width="3" fill="none"/>`);
const shellCup = (k, x, y, s = 1) => { let d = `M${x - 22 * s},${y - 14 * s} Q${x - 24 * s},${y + 14 * s} ${x},${y + 14 * s} Q${x + 24 * s},${y + 14 * s} ${x + 22 * s},${y - 14 * s}`; for (let i = 1; i <= 6; i++) d += ` L${x + 22 * s - i * 44 * s / 6},${y - 14 * s + (i % 2 ? -9 : 0) * s}`; return k.P(d + "Z", k.PAL.paper); };
const chick = (k, x, y, s = 1) => k.E(x, y - 12 * s, 16 * s, 14 * s, k.PAL.gold) + k.C(x + 2 * s, y - 30 * s, 11 * s, k.PAL.gold) + k.P(`M${x + 11 * s},${y - 31 * s} l8,3 l-8,3Z`, k.PAL.orange) + k.D(`<circle cx="${x + 5 * s}" cy="${y - 33 * s}" r="${1.8 * s}" fill="${k.PAL.ink}"/><path d="M${x - 10 * s},${y - 14 * s} q6,-8 12,0" stroke="${k.PAL.orange}" stroke-width="2" fill="none"/>`) + shellCup(k, x, y, s * .85);
const blocks = (k, x, y) => [[0, 0, k.PAL.red2], [24, 0, k.PAL.blue2], [12, -24, k.PAL.gold]].map(([dx, dy, c]) => k.R(x + dx, y + dy - 22, 22, 22, c, 3)).join("");
const openBook = (k, x, y, c = k.PAL.red2) => k.P(`M${x},${y - 30} q-16,-6 -32,0 v34 q16,-6 32,0Z`, c) + k.P(`M${x},${y - 30} q16,-6 32,0 v34 q-16,-6 -32,0Z`, c) + k.P(`M${x},${y - 27} q-14,-5 -28,0 v28 q14,-5 28,0Z M${x},${y - 27} q14,-5 28,0 v28 q-14,-5 -28,0Z`, k.PAL.paper) + k.line(`M${x - 22},${y - 18} h16 M${x - 22},${y - 11} h16 M${x + 6},${y - 18} h16 M${x + 6},${y - 11} h16`, k.PAL.grayL, 1.6);
const dogDog = (k, x, y, s, col, ear, old = false) => k.dog(x, y, s, col, ear) + (old ? k.D(`<path d="M${x - 16 * s},${y - 102 * s} q4,3 8,0 M${x + 8 * s},${y - 102 * s} q4,3 8,0" stroke="${k.PAL.ink}" stroke-width="${2.4 * s}" fill="none"/>`) : "");
const oldEyes = (k, x, y, s, col) => k.D(`<circle cx="${x - 12 * s}" cy="${y - 102 * s}" r="${4.4 * s}" fill="${col}"/><circle cx="${x + 12 * s}" cy="${y - 102 * s}" r="${4.4 * s}" fill="${col}"/>`);
const bigHand = (k, x, y, s, skin) => k.R(x - 13 * s, y - 14 * s, 26 * s, 26 * s, skin, 8 * s) + [-9, -3, 3, 9].map((d, i) => k.R(x + d * s - 3 * s, y - (34 - Math.abs(i - 1.5) * 3) * s, 6.5 * s, 24 * s, skin, 3 * s)).join("") + k.R(x + 12 * s, y - 10 * s, 7 * s, 16 * s, skin, 3 * s);

// ---------- custom backgrounds ----------
const bgHospital = (k) => k.bg.room({ wall: k.PAL.wallBlue, floor: k.PAL.tile, wx: 26, wy: 40 }) + crossSign(k, 150, 62) + k.R(236, 66, 50, 36, k.PAL.dark, 4) + k.flat(`<path d="M242,86 h10 l4,-10 l5,18 l4,-8 h18" stroke="#7fe08a" stroke-width="2.2" fill="none"/>`) + k.R(258, 102, 6, 134, k.PAL.grayD, 2);
const bgCinema = (k) => `<rect width="300" height="300" fill="#3c3150"/>` + k.R(20, 20, 260, 216, k.PAL.redD, 0) + k.R(70, 30, 160, 44, k.PAL.gold, 6) + k.text(150, 63, "CINE", 30, k.PAL.redD, 900) + [40, 120, 200].map(x => k.R(x, 92, 60, 86, k.PAL.paper, 3) + k.flat(`<rect x="${x + 6}" y="98" width="48" height="74" fill="${x === 120 ? k.PAL.blue2 : x === 40 ? k.PAL.purple : k.PAL.teal}"/><circle cx="${x + 30}" cy="128" r="12" fill="${k.PAL.gold}"/>`)).join("") + [...Array(12)].map((_, i) => `<circle cx="${30 + i * 22}" cy="24" r="3" fill="${k.PAL.sun}"/>`).join("") + `<rect y="236" width="300" height="64" fill="${k.PAL.redD}" opacity=".7"/>`;
const bgSchool = (k) => k.bg.street() + k.R(150, 70, 140, 166, k.PAL.yellow, 2) + k.R(170, 80, 100, 26, k.PAL.paper, 3) + k.text(220, 99, "ESCUELA", 15, k.PAL.blue, 900) + k.R(204, 176, 32, 60, k.PAL.wood, 2) + k.R(162, 120, 30, 28, k.PAL.blueL, 2) + k.R(248, 120, 30, 28, k.PAL.blueL, 2);
const bgParty = (k, wall) => k.bg.room({ wall: wall || k.PAL.wall, window: false }) + bunting(k, 22);
const bgFarm = (k) => k.bg.outdoor({ trees: false });

// ---------- the scenes ----------
export default {
  // la madre
  la_madre_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.kitchen() + k.R(0, 168, 70, 68, k.PAL.woodL, 3) + k.R(-4, 162, 78, 8, k.PAL.wood, 2) + k.food.carrot(24, 160, .7) + k.food.bread(50, 160, .45),
    subj: stove(k, 214, FLOOR) + pot(k, 214, 138) + fig(k, C.mom, { x: 132, y: FLOOR, apron: k.PAL.paper, arms: ["hip", { x: 200, y: 118, ex: 184, ey: 150 }] }) + spoon(k, 200, 118, 210, 138),
  }; },
  la_madre_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park() + k.R(212, 186, 70, 8, k.PAL.woodL, 3) + k.R(216, 194, 6, 24, k.PAL.wood, 2) + k.R(272, 194, 6, 24, k.PAL.wood, 2),
    subj: fig(k, C.mom, { x: 140, y: FLOOR, s: 1.08, top: k.PAL.teal, mid: baby(k, 148, 150, 1.15, k.PAL.rose, { mood: "sleep", flip: false }), arms: [{ x: 116, y: 156, ex: 104, ey: 140 }, { x: 170, y: 160, ex: 182, ey: 154 }] }) + heart(k, 194, 98, 1),
  }; },
  // el padre
  el_padre_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park() + k.R(250, 150, 6, 70, k.PAL.white, 2) + k.R(250, 150, 44, 6, k.PAL.white, 2) + k.flat(`<path d="M256,156 l36,0 M256,170 h36 M256,184 h36 M256,198 h36 M266,156 v62 M280,156 v62" stroke="#fff" stroke-width="1.2" opacity=".8"/>`),
    subj: fig(k, C.dad, { x: 92, y: FLOOR, legs: "walk", mood: "laugh", arms: ["out", "point"] }) + fig(k, C.boy, { x: 200, y: FLOOR, legs: "run", mood: "laugh", arms: ["up", "out"] }) + k.ball(146, 216, 18) + k.line(`M114,224 q10,-4 14,-2 M112,212 q8,-4 14,0`, k.PAL.paper, 2),
  }; },
  el_padre_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.night() + k.R(0, 0, 300, 236, k.PAL.wallGreen) + k.window(206, 36, 70, 60, "#26304f") + k.flat(`<circle cx="250" cy="58" r="8" fill="#f4f1de"/>`) + k.lamp(276, FLOOR, k.PAL.gold) + k.R(0, 236, 300, 64, k.PAL.floor),
    subj: k.bed(26, FLOOR, 150, k.PAL.blue2) + k.head({ x: 60, y: 136, r: 18, skin: C.boy.skin, hc: C.boy.hc, hair: "short", mood: "happy" }) + k.R(70, 148, 106, 34, k.PAL.blue2, 12) + fig(k, C.dad, { x: 210, y: FLOOR, legs: "sit", mid: openBook(k, 210, 184, k.PAL.red2), arms: [{ x: 182, y: 174 }, { x: 238, y: 174 }] }),
  }; },
  // los padres
  los_padres_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living({ window: false }) + tv(k, 254, FLOOR),
    subj: k.sofa(46, FLOOR, 150, k.PAL.teal) + fig(k, C.mom, { x: 92, y: FLOOR, legs: "sit", arms: ["hold", { x: 120, y: 140 }] }) + fig(k, C.dad, { x: 158, y: FLOOR, legs: "sit", arms: [{ x: 124, y: 146 }, { x: 196, y: 140, ex: 190, ey: 150 }] }) + k.R(193, 130, 14, 8, k.PAL.dark, 2) + k.E(122, 150, 16, 8, k.PAL.red2) + k.D(`<circle cx="116" cy="144" r="4" fill="${k.PAL.cream}"/><circle cx="124" cy="142" r="4" fill="${k.PAL.cream}"/><circle cx="130" cy="145" r="4" fill="${k.PAL.cream}"/>`),
  }; },
  los_padres_2: (k) => { const C = cast(k.PAL); return {
    bg: bgFarm(k) + fence(k, 0, 300, 222) + k.tree(26, 210, .8),
    subj: house(k, 214, 210, 120, 90) + fig(k, C.mom, { x: 82, y: FLOOR, hc: k.PAL.hair.gray, glasses: true, arms: ["down", { x: 112, y: 168 }] }) + fig(k, C.dad, { x: 140, y: FLOOR, hc: k.PAL.hair.gray, must: true, arms: [{ x: 112, y: 168 }, "wave"] }),
  }; },
  // el hermano
  el_hermano_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.bedroom({ window: false }) + chart(k, 262, 50, 230),
    subj: fig(k, C.teen, { x: 112, y: FLOOR, s: 1.1, arms: ["hip", { x: 190, y: 134 }] }) + fig(k, C.boy, { x: 198, y: FLOOR, s: .85, mood: "wow", arms: ["down", "down"] }),
  }; },
  el_hermano_2: (k) => { const C = cast(k.PAL); const bx = 60, w = 180; return {
    bg: k.bg.bedroom({ window: false }) + k.R(250, 40, 36, 40, k.PAL.paper, 3),
    subj: k.R(bx, 40, 12, 196, k.PAL.wood, 3) + k.R(bx + w - 12, 40, 12, 196, k.PAL.wood, 3)
      + k.R(bx + 6, 112, w - 12, 18, k.PAL.woodL, 4) + k.R(bx + 6, 96, w - 12, 18, k.PAL.white, 8) + k.E(bx + 40, 92, 22, 10, k.PAL.paper) + k.head({ x: bx + 42, y: 82, r: 17, skin: C.boy.skin, hc: k.PAL.hair.brown, mood: "sleep" }) + k.R(bx + 60, 88, w - 72, 24, k.PAL.blue2, 10) + k.R(bx + 6, 70, w - 12, 8, k.PAL.wood, 3)
      + k.R(bx + 6, 206, w - 12, 18, k.PAL.woodL, 4) + k.R(bx + 6, 190, w - 12, 18, k.PAL.white, 8) + k.R(bx + 90, 184, w - 102, 24, k.PAL.red, 10)
      + fig(k, C.boy, { x: bx + 54, y: 224, s: .95, legs: "sit", mood: "happy", arms: ["down", { x: bx + 70, y: 120, ex: bx + 84, ey: 160 }] })
      + zzz(k, bx + 70, 64),
  }; },
  // la hermana
  la_hermana_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.bedroom() + k.plant(30, FLOOR, .8),
    subj: fig(k, C.girl, { x: 116, y: FLOOR, s: 1.12, hair: "long", longer: true, hc: k.PAL.hair.blond, arms: ["down", "hip"] }) + fig(k, C.boy, { x: 210, y: FLOOR, s: .95, arms: [{ x: 156, y: 150 }, "down"] }),
  }; },
  la_hermana_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living() + k.R(110, 182, 80, 12, k.PAL.woodL, 4) + k.R(118, 194, 8, 42, k.PAL.wood, 2) + k.R(174, 194, 8, 42, k.PAL.wood, 2),
    subj: fig(k, C.girl, { x: 150, y: FLOOR, s: 1.15, legs: "sit", hair: "long", mid: guitar(k, 146, 164, -22), arms: [{ x: 146, y: 168, ex: 124, ey: 176 }, { x: 200, y: 130, ex: 196, ey: 150 }] }) + note(k, 220, 92) + note(k, 244, 70, k.PAL.red2) + note(k, 78, 84, k.PAL.purple),
  }; },
  // el hijo
  el_hijo_1: (k) => { const C = cast(k.PAL); return {
    bg: bgParty(k, k.PAL.wallBlue) + balloon(k, 36, 80, k.PAL.red2) + balloon(k, 272, 96, k.PAL.gold),
    subj: fig(k, C.dad, { x: 62, y: FLOOR, arms: ["down", { x: 100, y: 152 }] }) + fig(k, C.boy, { x: 118, y: FLOOR, mood: "laugh", hat: "cap", arms: ["up", { x: 150, y: 166 }] }) + k.table(146, 178, 130, 38) + cake(k, 210, 180, 5, 100),
  }; },
  el_hijo_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.outdoor({ trees: false }) + house(k, 60, 196, 110, 70, k.PAL.wall2) + k.R(0, 216, 300, 84, k.PAL.grayL),
    subj: k.car(150, 238, k.PAL.blue2, 1.15) + [[110, 186], [128, 196], [176, 188], [196, 196], [150, 202]].map(([x, y]) => k.C(x, y, 7, k.PAL.white)).join("")
      + fig(k, C.dad, { x: 52, y: 252, s: .9, arms: ["down", { x: 96, y: 186 }] }) + k.R(88, 180, 18, 12, k.PAL.gold, 3)
      + fig(k, C.boy, { x: 246, y: 252, mood: "laugh", arms: [{ x: 212, y: 196 }, "down"] }) + k.R(202, 190, 16, 12, k.PAL.gold, 3)
      + k.P(`M262,236 h28 l-4,28 h-20Z`, k.PAL.red) + k.C(276, 230, 9, k.PAL.white),
  }; },
  // la hija
  la_hija_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.room() + k.R(22, 200, 40, 36, k.PAL.woodL, 3),
    subj: k.L(`M110,236 L130,80 M190,236 L170,80 M150,80 V236`, k.PAL.wood, 6) + k.R(96, 70, 108, 96, k.PAL.white, 3) + k.D(`<circle cx="150" cy="116" r="20" fill="${k.PAL.gold}"/><path d="${[...Array(10)].map((_, i) => { const a = i * Math.PI / 5; return `M${150 + Math.cos(a) * 26},${116 + Math.sin(a) * 26} L${150 + Math.cos(a) * 38},${116 + Math.sin(a) * 38}`; }).join(" ")}" stroke="${k.PAL.orange}" stroke-width="4" stroke-linecap="round"/><path d="M144,112 v2 M156,112 v2 M142,122 q8,6 16,0" stroke="${k.PAL.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`) + k.R(98, 166, 104, 6, k.PAL.woodL, 2)
      + fig(k, C.girl, { x: 222, y: FLOOR, arms: [{ x: 194, y: 130, ex: 196, ey: 158 }, "down"] }) + k.R(186, 124, 14, 5, k.PAL.red2, 2)
      + fig(k, C.mom, { x: 58, y: FLOOR, arms: ["hip", "hip"], mood: "laugh" }),
  }; },
  la_hija_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.kitchen(),
    subj: fig(k, C.mom, { x: 100, y: 236, legs: "sit", arms: ["down", { x: 136, y: 150 }], post: k.food.apple(138, 144, .34) }) + fig(k, C.girl, { x: 200, y: 236, legs: "sit", mood: "eat", arms: [{ x: 166, y: 168 }, "down"], post: k.food.apple(164, 162, .32) }) + k.table(40, 176, 220, 40) + k.E(150, 172, 34, 10, k.PAL.woodLL) + k.food.apple(140, 168, .3) + k.food.apple(162, 168, .3, k.PAL.green),
  }; },
  // el abuelo
  el_abuelo_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living({ window: false }) + k.clock(240, 70, 24),
    subj: k.sofa(196, FLOOR, 70, k.PAL.red) + fig(k, C.gpa, { x: 130, y: FLOOR, s: 1.12, hair: "short", hc: k.PAL.hair.white, arms: ["down", { x: 172, y: 162 }] }) + cane(k, 174, FLOOR, 74) + fig(k, C.boy, { x: 70, y: FLOOR, s: .8, arms: ["down", { x: 98, y: 168 }] }),
  }; },
  el_abuelo_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park(),
    subj: fig(k, C.gpa, { x: 100, y: FLOOR, legs: "walk", hat: "cap", arms: [{ x: 70, y: 166 }, { x: 132, y: 160 }] }) + cane(k, 70, FLOOR, 66) + k.line(`M132,160 Q180,180 206,178`, k.PAL.red2, 2.6) + dogDog(k, 214, FLOOR, .55, k.PAL.tan, k.PAL.brown),
  }; },
  // la abuela
  la_abuela_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.kitchen() + k.R(0, 176, 300, 60, k.PAL.woodL, 3) + k.R(-4, 170, 308, 8, k.PAL.wood, 2),
    subj: fig(k, C.gma, { x: 110, y: 236, apron: k.PAL.paper, arms: [{ x: 84, y: 160 }, { x: 140, y: 150, ex: 132, ey: 140 }] }) + k.P(`M70,152 h46 q0,26 -23,26 q-23,0 -23,-26Z`, k.PAL.blue2) + k.E(93, 152, 23, 5, k.PAL.cream) + k.L(`M140,150 L104,140`, k.PAL.grayD, 3) + cake(k, 214, 172, 0, 90, k.PAL.brown) + k.D(`<path d="M172,138 q42,-12 84,0" stroke="${k.PAL.paper}" stroke-width="5" fill="none"/>`) + k.food.egg(266, 166, .35),
  }; },
  la_abuela_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living() + k.lamp(272, FLOOR),
    subj: k.sofa(60, FLOOR, 160, k.PAL.blue2) + fig(k, C.gma, { x: 140, y: FLOOR, legs: "sit", mood: "sleep", arms: [{ x: 128, y: 178 }, { x: 156, y: 180 }] }) + k.C(142, 180, 11, k.PAL.red2) + k.line(`M128,166 l26,22 M156,166 l-24,22`, k.PAL.grayD, 2.2) + k.line(`M142,191 q10,30 34,40`, k.PAL.red2, 1.8) + zzz(k, 168, 82) + k.cat(208, FLOOR, .5, k.PAL.gray),
  }; },
  // el tío
  el_tio_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.room({ window: false }) + k.R(28, 76, 104, 160, k.PAL.woodL, 2),
    subj: k.door(36, FLOOR, 88, 156, k.PAL.woodL, .3) + fig(k, C.uncle, { x: 92, y: FLOOR, mood: "laugh", mid: gift(k, 92, 222, 48, 30, k.PAL.red2) + gift(k, 92, 188, 36, 22, k.PAL.blue2, k.PAL.white), arms: [{ x: 66, y: 206 }, { x: 118, y: 206 }] }) + fig(k, C.girl, { x: 206, y: FLOOR, mood: "laugh", arms: ["up", "up"] }) + sparkle(k, 140, 112, .8) + sparkle(k, 250, 100, .7),
  }; },
  el_tio_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.street(),
    subj: k.car(178, 250, k.PAL.red2, 1.4) + fig(k, C.uncle, { x: 62, y: 252, arms: ["hip", { x: 108, y: 186 }] }) + k.R(104, 190, 8, 16, k.PAL.gray, 2) + k.C(108, 188, 5, k.PAL.gold) + sparkle(k, 250, 150, .8, k.PAL.white),
  }; },
  // la tía
  la_tia_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.beach() + palm(k, 270, 232, .9),
    subj: house(k, 74, 226, 100, 70, k.PAL.blueL, k.PAL.orange) + fig(k, C.aunt, { x: 178, y: 246, hat: "sun", arms: ["down", "wave"] }),
  }; },
  la_tia_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living(),
    subj: fig(k, C.aunt, { x: 104, y: FLOOR, arms: ["down", { x: 152, y: 150 }] }) + k.R(150, 112, 40, 52, k.PAL.paper, 3) + k.R(146, 110, 40, 52, k.PAL.blue2, 3) + k.D(`<rect x="152" y="118" width="28" height="7" rx="2" fill="${k.PAL.paper}"/><path d="M152,132 h28 M152,140 h20" stroke="#fff8" stroke-width="2.5"/>`) + k.R(162, 110, 6, 52, k.PAL.gold, 1) + k.E(158, 106, 8, 5, k.PAL.gold, -25) + k.E(172, 106, 8, 5, k.PAL.gold, 25) + fig(k, C.boy, { x: 214, y: FLOOR, mood: "laugh", arms: [{ x: 180, y: 156 }, "down"] }) + sparkle(k, 200, 106, .7),
  }; },
  // el primo
  el_primo_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park() + k.R(16, 146, 6, 72, k.PAL.white, 2) + k.R(16, 146, 50, 6, k.PAL.white, 2) + k.flat(`<path d="M22,152 h44 M22,170 h44 M22,188 h44 M22,206 h44 M36,152 v66 M50,152 v66" stroke="#fff" stroke-width="1.2" opacity=".8"/>`),
    subj: fig(k, C.boy, { x: 110, y: FLOOR, legs: "run", mood: "laugh", arms: ["out", "up"] }) + fig(k, C.boy, { x: 220, y: FLOOR, hc: k.PAL.hair.red, top: k.PAL.gold, legs: "walk", arms: ["out", "out"] }) + k.ball(164, 210, 16),
  }; },
  el_primo_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park(),
    subj: fig(k, C.boy, { x: 82, y: FLOOR, hc: k.PAL.hair.red, top: k.PAL.gold, mood: "laugh", arms: ["down", { x: 134, y: 150 }] }) + k.dog(196, FLOOR, 1.15, k.PAL.brownD, k.PAL.ink) + k.line(`M134,150 Q156,176 176,150`, k.PAL.red2, 2.6),
  }; },
  // la prima
  la_prima_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.room({ wall: k.PAL.wallBlue }) + k.R(20, 120, 60, 116, k.PAL.woodL, 3) + k.book(28, 160, 14, 34, k.PAL.red2) + k.book(44, 160, 14, 30, k.PAL.teal) + k.book(60, 160, 14, 36, k.PAL.gold),
    subj: fig(k, C.girl, { x: 158, y: FLOOR, s: 1.35, hair: "pony", hc: k.PAL.hair.black, top: k.PAL.purple, bigGlasses: k.PAL.red2, arms: [{ x: 110, y: 158 }, "down"], mid: "" }) + k.book(96, 176, 30, 40, k.PAL.blue2),
  }; },
  la_prima_2: (k) => { const C = cast(k.PAL); return {
    bg: bgParty(k, k.PAL.wall2) + balloon(k, 36, 84, k.PAL.teal) + balloon(k, 270, 78, k.PAL.red2),
    subj: fig(k, C.girl, { x: 150, y: FLOOR, s: 1.15, mood: "wow", hair: "pony", hc: k.PAL.hair.black, top: k.PAL.purple, dress: true, arms: [{ x: 184, y: 160 }, "out"], post: mic(k, 182, 150, 30) }) + note(k, 206, 80, k.PAL.red2) + note(k, 230, 106) + fig(k, C.boy, { x: 56, y: FLOOR, s: .75, mood: "laugh", arms: ["up", "up"] }) + fig(k, C.boy, { x: 248, y: FLOOR, s: .75, hc: k.PAL.hair.blond, top: k.PAL.red, mood: "laugh", arms: ["up", "up"] }),
  }; },
  // el esposo
  el_esposo_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.kitchen() + k.R(26, 96, 52, 58, k.PAL.paper, 3) + k.R(26, 96, 52, 14, k.PAL.red2, 3) + k.text(52, 132, "DOM", 13, k.PAL.redD) + k.text(52, 148, "7", 13, k.PAL.ink),
    subj: stove(k, 206, FLOOR) + k.E(206, 136, 34, 7, k.PAL.dark) + k.L(`M240,134 L274,124`, k.PAL.dark, 6) + k.food.egg(198, 132, .45) + fig(k, C.dad, { x: 122, y: FLOOR, apron: k.PAL.red, mood: "laugh", arms: ["hip", { x: 184, y: 130 }] }) + k.L(`M184,130 L206,132`, k.PAL.grayD, 4),
  }; },
  el_esposo_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living({ window: false }) + wedPhoto(k, 190, 40, 80, 62),
    subj: fig(k, C.mom, { x: 112, y: FLOOR, dress: true, top: k.PAL.purple, legs: "walk", mood: "laugh", arms: ["up", { x: 150, y: 150 }] }) + fig(k, C.dad, { x: 188, y: FLOOR, legs: "walk", mood: "laugh", arms: [{ x: 150, y: 150 }, "out"] }) + heart(k, 150, 82, 1.2) + note(k, 60, 70, k.PAL.navy) + note(k, 250, 140, k.PAL.red2),
  }; },
  // la esposa
  la_esposa_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living() + wedPhoto(k, 120, 36, 64, 50),
    subj: fig(k, C.dad, { x: 88, y: FLOOR, arms: ["down", { x: 150, y: 156 }] }) + flowers(k, 160, 160, 1.1) + fig(k, C.mom, { x: 218, y: FLOOR, mood: "laugh", arms: [{ x: 176, y: 158 }, "hip"] }) + heart(k, 152, 92, .9),
  }; },
  la_esposa_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park(),
    subj: fig(k, C.dad, { x: 66, y: FLOOR, arms: ["down", { x: 96, y: 160 }] }) + fig(k, C.boy, { x: 118, y: FLOOR, arms: ["down", { x: 150, y: 166 }] }) + fig(k, C.girl, { x: 180, y: FLOOR, arms: [{ x: 150, y: 166 }, "down"] }) + fig(k, C.mom, { x: 234, y: FLOOR, arms: [{ x: 204, y: 160 }, "down"] }) + heart(k, 150, 70, 1.1),
  }; },
  // el novio
  el_novio_1: (k) => { const C = cast(k.PAL); return {
    bg: bgCinema(k),
    subj: fig(k, C.mom, { x: 108, y: FLOOR, hair: "pony", top: k.PAL.teal, arms: [{ x: 76, y: 156 }, { x: 146, y: 162 }] }) + k.P(`M64,156 h24 l-4,30 h-16Z`, k.PAL.white) + k.D(`<path d="M68,158 l4,26 M76,158 v26 M84,158 l-4,26" stroke="${k.PAL.red2}" stroke-width="3"/>`) + [[68, 150], [76, 146], [84, 150], [72, 152]].map(([x, y]) => k.C(x, y, 5, k.PAL.cream)).join("") + fig(k, C.groom, { x: 186, y: FLOOR, top: k.PAL.blue2, bottom: k.PAL.dark, arms: [{ x: 146, y: 162 }, "down"] }) + heart(k, 146, 100, 1),
  }; },
  el_novio_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park(),
    subj: fig(k, C.mom, { x: 110, y: FLOOR, s: .82, hair: "pony", top: k.PAL.teal, arms: ["down", { x: 148, y: 166 }] }) + fig(k, C.groom, { x: 190, y: FLOOR, s: 1.34, top: k.PAL.blue2, bottom: k.PAL.dark, arms: [{ x: 148, y: 166 }, "hip"] }) + heart(k, 118, 70, .9),
  }; },
  // la novia
  la_novia_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.outdoor({ trees: false }) + church(k, 64, 214, .8) + k.R(0, 214, 300, 22, k.PAL.grayL) ,
    subj: fig(k, C.bride, { x: 160, y: 246, s: 1.2, veil: true, arms: [{ x: 152, y: 162 }, { x: 168, y: 164 }], post: flowers(k, 160, 170, .9) }) + fig(k, C.groom, { x: 250, y: 246, s: .95, bow: true, arms: ["down", "down"] }),
  }; },
  la_novia_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park() + k.tree(220, 200, .7),
    subj: fig(k, C.mom, { x: 168, y: FLOOR, hair: "long", hc: k.PAL.hair.blond, top: k.PAL.rose, dress: true, legs: "walk", arms: [{ x: 132, y: 168 }, "down"] }) + fig(k, C.groom, { x: 96, y: FLOOR, top: k.PAL.green, bottom: k.PAL.dark, legs: "walk", arms: ["down", { x: 132, y: 168 }] }) + heart(k, 132, 78, 1),
  }; },
  // el nieto
  el_nieto_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living() + k.clock(150, 64, 20),
    subj: fig(k, C.gpa, { x: 78, y: FLOOR, legs: "sit", mood: "laugh", arms: ["down", { x: 124, y: 168 }] }) + fig(k, C.boy, { x: 226, y: FLOOR, legs: "sit", mood: "laugh", arms: [{ x: 176, y: 168 }, "down"] }) + k.table(100, 176, 104, 46) + blocks(k, 116, 176) + blocks(k, 158, 176),
  }; },
  el_nieto_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.room({ frame: true }),
    subj: tilt(k, 16, 132, 186, fig(k, C.gma, { x: 132, y: FLOOR, mood: "sleep", arms: ["down", { x: 176, y: 156 }] })) + fig(k, C.boy, { x: 188, y: FLOOR, mood: "laugh", arms: ["down", "down"] }) + heart(k, 172, 112, .6) + heart(k, 224, 84, .9, k.PAL.pink),
  }; },
  // la nieta
  la_nieta_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.bedroom() + k.R(30, 100, 50, 70, k.PAL.woodL, 20) + k.R(36, 106, 38, 58, k.PAL.blueL, 16),
    subj: k.R(92, 196, 50, 10, k.PAL.woodL, 3) + k.R(98, 206, 8, 30, k.PAL.wood, 2) + k.R(128, 206, 8, 30, k.PAL.wood, 2) + fig(k, C.girl, { x: 116, y: 248, hair: "long", longer: true, hc: k.PAL.hair.red, legs: "sit", mood: "laugh", arms: ["down", "down"] }) + fig(k, C.gma, { x: 196, y: FLOOR, arms: [{ x: 138, y: 150, ex: 160, ey: 150 }, "hip"] }) + comb(k, 130, 140, 70),
  }; },
  la_nieta_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.outdoor() + fence(k, 0, 300, 206),
    subj: fig(k, C.gpa, { x: 76, y: FLOOR, hat: "sun", arms: ["down", { x: 110, y: 150 }] }) + shovel(k, 110, 222) + k.E(160, 226, 34, 10, k.PAL.brownD) + k.tree(160, 222, .42) + fig(k, C.girl, { x: 238, y: FLOOR, mood: "laugh", arms: [{ x: 206, y: 176 }, "down"], post: can(k, 196, 200, k.PAL.blue2, true, -1) }),
  }; },
  // la familia
  la_familia_1: (k) => { const C = cast(k.PAL), s = .72, y = 240; return {
    bg: k.bg.park({ trees: false }),
    subj: fig(k, C.gpa, { x: 40, y: y - 40, s }) + fig(k, C.gma, { x: 92, y: y - 40, s }) + fig(k, C.uncle, { x: 208, y: y - 40, s }) + fig(k, C.aunt, { x: 260, y: y - 40, s })
      + fig(k, C.dad, { x: 130, y, s: .78, arms: ["down", "none"] }) + fig(k, C.mom, { x: 172, y, s: .78, mid: baby(k, 172, 146, .7, k.PAL.rose), arms: [{ x: 158, y: 150 }, { x: 186, y: 148 }] })
      + fig(k, C.boy, { x: 50, y: 262, s: .8 }) + fig(k, C.girl, { x: 96, y: 262, s: .8 }) + fig(k, C.boy, { x: 208, y: 262, s: .8, hc: k.PAL.hair.red, top: k.PAL.gold }) + fig(k, C.girl, { x: 256, y: 262, s: .8, hair: "bun", hc: k.PAL.hair.red, top: k.PAL.purple }) + dogDog(k, 150, 268, .34, k.PAL.tan, k.PAL.brown),
  }; },
  la_familia_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.room({ wall: k.PAL.wall2 }) + k.L(`M150,0 V40`, k.PAL.dark, 2) + k.P(`M126,58 h48 l-8,-20 h-32Z`, k.PAL.gold),
    subj: fig(k, C.dad, { x: 54, y: 236, legs: "sit", arms: ["down", "hold"] }) + fig(k, C.girl, { x: 116, y: 230, s: 1.05, legs: "sit", mood: "eat", arms: ["down", "hold"] }) + fig(k, C.boy, { x: 184, y: 230, s: 1.05, legs: "sit", arms: ["down", "down"] }) + fig(k, C.mom, { x: 246, y: 236, legs: "sit", mood: "laugh", arms: ["hold", "down"] })
      + k.table(10, 170, 280, 46) + [54, 116, 184, 246].map((x, i) => k.plate(x, 170, 48) + (i % 2 ? k.food.carrot(x - 6, 168, .35) : k.food.egg(x, 166, .4))).join("") + k.food.bread(150, 170, .42),
  }; },
  // la boda
  la_boda_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.outdoor({ trees: false, sunX: 260 }) + k.tree(26, 210, .7) + k.tree(276, 214, .6),
    subj: church(k, 150, 214, .95) + k.R(60, 214, 180, 16, k.PAL.grayL, 2) + fig(k, C.bride, { x: 124, y: 256, s: .78, veil: true, arms: ["down", { x: 150, y: 196 }], post: flowers(k, 114, 202, .5) }) + fig(k, C.groom, { x: 176, y: 256, s: .8, bow: true, arms: [{ x: 150, y: 196 }, "down"] }) + heart(k, 150, 132, .7),
  }; },
  la_boda_2: (k) => { const C = cast(k.PAL); return {
    bg: bgParty(k, k.PAL.wall3) + k.R(226, 176, 66, 60, k.PAL.paper, 3) + k.R(232, 140, 54, 34, k.PAL.white, 3) + k.R(240, 112, 38, 28, k.PAL.white, 3) + k.R(248, 90, 22, 22, k.PAL.white, 3) + heart(k, 259, 82, .6),
    subj: fig(k, C.bride, { x: 104, y: FLOOR, veil: true, legs: "walk", mood: "laugh", arms: ["up", { x: 136, y: 140 }] }) + fig(k, C.groom, { x: 166, y: FLOOR, bow: true, legs: "walk", mood: "laugh", arms: [{ x: 136, y: 140 }, "up"] }) + fig(k, C.aunt, { x: 36, y: FLOOR, s: .75, legs: "walk", mood: "laugh", arms: ["up", "up"] }) + note(k, 210, 70) + note(k, 60, 60, k.PAL.red2),
  }; },
  // el sobrino
  el_sobrino_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living() + k.R(212, 190, 64, 8, k.PAL.wood, 2) + k.L(`M216,198 v38 M272,198 v38 M216,236 h56`, k.PAL.wood, 4) + k.L(`M226,198 v38 M236,198 v38 M246,198 v38 M256,198 v38`, k.PAL.woodL, 3),
    subj: fig(k, C.uncle, { x: 130, y: FLOOR, s: 1.08, mood: "laugh", mid: baby(k, 138, 152, 1.2, k.PAL.blueL), arms: [{ x: 108, y: 158, ex: 96, ey: 140 }, { x: 160, y: 162, ex: 172, ey: 156 }] }) + heart(k, 186, 92, .8) + bottle(k, 196, 186, 20),
  }; },
  el_sobrino_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living() + k.sofa(170, FLOOR, 110, k.PAL.red),
    subj: fig(k, C.boy, { x: 88, y: FLOOR, s: .85, hc: k.PAL.hair.blond, top: k.PAL.red, mood: "laugh", arms: ["down", "up"] }) + k.ball(132, 92, 14, k.PAL.gold) + k.dog(196, FLOOR, .75, k.PAL.brown, k.PAL.brownD) + k.line(`M100,110 q16,-30 26,-14`, k.PAL.grayD, 2) ,
  }; },
  // casarse
  casarse_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.outdoor() + [40, 66, 234, 260].map(x => k.R(x - 10, 214, 20, 8, k.PAL.paper, 2)).join(""),
    subj: arch(k, 150, FLOOR, 168, 214) + fig(k, C.bride, { x: 120, y: FLOOR, veil: true, arms: ["down", { x: 150, y: 160 }], post: "" }) + fig(k, C.groom, { x: 180, y: FLOOR, bow: true, arms: [{ x: 150, y: 160 }, "down"] }) + heart(k, 150, 62, 1),
  }; },
  casarse_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.beach() + palm(k, 30, 236, .8),
    subj: arch(k, 160, 244, 160, 200) + fig(k, C.bride, { x: 130, y: 248, veil: true, hc: k.PAL.hair.black, skin: k.PAL.skin[2], arms: ["down", { x: 160, y: 172 }], post: flowers(k, 120, 178, .6) }) + fig(k, C.groom, { x: 190, y: 248, top: k.PAL.cream, bottom: k.PAL.tan, bow: true, arms: [{ x: 160, y: 172 }, "down"] }) + heart(k, 160, 92, .9),
  }; },
  // nacer
  nacer_1: (k) => { const C = cast(k.PAL); return {
    bg: bgHospital(k),
    subj: k.R(28, 136, 14, 100, k.PAL.grayD, 3) + k.R(30, 186, 196, 24, k.PAL.grayL, 6) + k.R(40, 210, 8, 26, k.PAL.grayD, 2) + k.R(208, 210, 8, 26, k.PAL.grayD, 2) + k.E(70, 160, 28, 14, k.PAL.white)
      + fig(k, C.mom, { x: 96, y: 236, s: .95, top: k.PAL.blueL, mood: "laugh", mid: k.R(44, 176, 182, 30, k.PAL.white, 10) + baby(k, 108, 150, 1.15, k.PAL.gold, { mood: "sleep", flip: true }), arms: [{ x: 80, y: 166 }, { x: 132, y: 168, ex: 130, ey: 150 }] })
      + fig(k, C.dad, { x: 200, y: 236, s: .92, mood: "laugh", arms: ["down", "wave"] }) + heart(k, 120, 104, .8),
  }; },
  nacer_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.outdoor({ trees: false }) + k.R(200, 100, 100, 136, k.PAL.redD, 0) + k.P(`M190,104 L250,60 L310,104Z`, k.PAL.brownD) + fence(k, 0, 120, 222),
    subj: hen(k, 228, 214, 1.05) + k.E(122, 226, 92, 18, k.PAL.yellow) + k.line(`M40,222 q20,-6 40,0 M90,230 q20,-6 40,0 M150,226 q20,-6 40,0`, k.PAL.orange, 2) + chick(k, 64, 220, 1.2) + chick(k, 120, 222, 1.2) + k.E(170, 210, 16, 20, k.PAL.paper) + k.line(`M160,206 l6,4 l4,-6 l6,6`, k.PAL.brown, 2) + shellCup(k, 96, 236, .6),
  }; },
  // abrazar
  abrazar_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park(),
    subj: fig(k, C.mom, { x: 128, y: FLOOR, mood: "laugh", arms: ["down", "none"] }) + k.L(`M149,144 Q176,150 190,166`, C.mom.top, 11) + fig(k, C.boy, { x: 172, y: FLOOR, mood: "laugh", arms: [{ x: 120, y: 178, ex: 140, ey: 184 }, "down"] }) + k.C(191, 166, 6, C.mom.skin) + heart(k, 150, 66, 1) + heart(k, 184, 50, .7, k.PAL.pink),
  }; },
  abrazar_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living(),
    subj: fig(k, C.girl, { x: 150, y: FLOOR, s: 1.2, top: k.PAL.teal, mood: "laugh", mid: k.cat(146, 216, .82, k.PAL.orange), arms: [{ x: 174, y: 204, ex: 124, ey: 200 }, { x: 122, y: 194, ex: 174, ey: 188 }] }) + heart(k, 206, 92, .9) + heart(k, 94, 104, .7, k.PAL.pink),
  }; },
  // besar
  besar_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.bedroom() + k.R(206, 150, 80, 8, k.PAL.woodL, 3) + k.R(206, 200, 80, 8, k.PAL.woodL, 3) + k.L(`M214,158 v42 M228,158 v42 M242,158 v42 M256,158 v42 M270,158 v42 M206,150 v86 M286,150 v86`, k.PAL.woodL, 4),
    subj: fig(k, C.mom, { x: 116, y: FLOOR, s: 1.1, mood: "sleep", mid: baby(k, 160, 120, 1.05, k.PAL.rose, { rot: -30, mood: "laugh" }), arms: [{ x: 140, y: 140 }, { x: 166, y: 136, ex: 176, ey: 150 }] }) + heart(k, 150, 70, .8) + heart(k, 176, 56, .6, k.PAL.pink),
  }; },
  besar_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.outdoor() + [...Array(14)].map((_, i) => `<rect x="${(i * 53) % 290}" y="${20 + (i * 37) % 150}" width="6" height="6" fill="${[k.PAL.pink, k.PAL.gold, k.PAL.teal][i % 3]}" transform="rotate(${i * 25} ${(i * 53) % 290} ${20 + (i * 37) % 150})"/>`).join(""),
    subj: tilt(k, 13, 110, 186, fig(k, C.bride, { x: 110, y: FLOOR, veil: true, mood: "sleep", arms: ["down", { x: 150, y: 172 }] })) + tilt(k, -13, 190, 186, fig(k, C.groom, { x: 190, y: FLOOR, bow: true, mood: "sleep", arms: [{ x: 150, y: 172 }, "down"] })) + heart(k, 150, 64, 1.2),
  }; },
  // cuidar
  cuidar_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living({ window: false }),
    subj: k.sofa(50, FLOOR, 190, k.PAL.purple) + fig(k, C.girl, { x: 172, y: FLOOR, s: 1.15, legs: "sit", mid: baby(k, 146, 180, 1.1, k.PAL.blueL, { mood: "eat" }), arms: [{ x: 120, y: 188, ex: 140, ey: 196 }, { x: 140, y: 166, ex: 190, ey: 170 }] }) + bottle(k, 148, 166, -125) + heart(k, 224, 90, .8),
  }; },
  cuidar_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.outdoor() + fence(k, 0, 300, 210),
    subj: fig(k, C.dad, { x: 100, y: FLOOR, mood: "laugh", hat: "sun", arms: ["down", { x: 140, y: 168 }] }) + can(k, 158, 196, k.PAL.green) + k.plant(214, FLOOR, 1) + k.plant(268, FLOOR, .8) + k.C(214, 160, 6, k.PAL.rose) + k.C(268, 180, 5, k.PAL.gold),
  }; },
  // parecerse
  parecerse_1: (k) => { const C = cast(k.PAL), look = { hair: "short", hc: k.PAL.hair.red, top: k.PAL.green, bottom: k.PAL.brownD, skin: k.PAL.skin[0], bigGlasses: k.PAL.ink }; return {
    bg: k.bg.room({ wall: k.PAL.wall3 }),
    subj: fig(k, C.dad, { ...look, x: 104, y: FLOOR, s: 1.05, arms: ["down", { x: 150, y: 136 }] }) + fig(k, C.boy, { ...look, x: 196, y: FLOOR, mood: "laugh", arms: [{ x: 166, y: 160 }, "hip"] }),
  }; },
  parecerse_2: (k) => { const C = cast(k.PAL), look = { hair: "pony", hc: k.PAL.hair.black, top: k.PAL.gold, dress: true, s: 1.15 }; return {
    bg: k.bg.park(),
    subj: fig(k, C.girl, { ...look, x: 104, y: FLOOR, mood: "laugh", arms: ["wave", { x: 150, y: 166 }] }) + fig(k, C.girl, { ...look, x: 196, y: FLOOR, mood: "laugh", arms: [{ x: 150, y: 166 }, "wave"] }),
  }; },
  // mayor
  mayor_1: (k) => { const C = cast(k.PAL); return {
    bg: bgParty(k, k.PAL.wallGreen) + k.table(150, 190, 140, 26),
    subj: fig(k, C.teen, { x: 90, y: FLOOR, s: 1.08, mood: "laugh", arms: ["hip", { x: 140, y: 156 }] }) + k.table(150, 190, 140, 26) + cake(k, 222, 192, 0, 96, k.PAL.blue2) + k.R(204, 128, 14, 26, k.PAL.gold, 3) + k.R(226, 128, 14, 26, k.PAL.gold, 3) + k.text(211, 150, "1", 20, k.PAL.redD, 900) + k.text(233, 150, "5", 20, k.PAL.redD, 900) + k.E(211, 120, 4, 7, k.PAL.orange) + k.E(233, 120, 4, 7, k.PAL.orange) + fig(k, C.boy, { x: 150, y: FLOOR, s: .72, mood: "wow", arms: ["down", "up"] }),
  }; },
  mayor_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park(),
    subj: fig(k, C.girl, { x: 120, y: FLOOR, s: 1.3, hair: "long", hc: k.PAL.hair.brown, top: k.PAL.purple, arms: ["down", { x: 168, y: 150 }] }) + fig(k, C.boy, { x: 192, y: FLOOR, s: .72, hc: k.PAL.hair.brown, arms: [{ x: 168, y: 160 }, "down"] }),
  }; },
  // menor
  menor_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living(),
    subj: fig(k, C.teen, { x: 62, y: FLOOR, s: 1, arms: ["down", "hip"] }) + fig(k, C.girl, { x: 262, y: FLOOR, s: 1.15, top: k.PAL.teal, arms: ["hip", "down"] }) + fig(k, C.girl, { x: 140, y: FLOOR, s: .72, hair: "bun", mood: "laugh", top: k.PAL.gold, arms: ["down", { x: 172, y: 190 }] }) + k.R(176, 190, 52, 10, k.PAL.woodL, 3) + k.R(182, 200, 8, 36, k.PAL.wood, 2) + k.R(214, 200, 8, 36, k.PAL.wood, 2) + cupcake(k, 202, 190, 3),
  }; },
  menor_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.room({ window: false }) + chart(k, 266, 40, 230),
    subj: fig(k, C.boy, { x: 66, y: FLOOR, s: 1.35, top: k.PAL.blue, arms: ["down", "down"] }) + fig(k, C.boy, { x: 140, y: FLOOR, s: 1.05, top: k.PAL.orange, arms: ["down", "down"] }) + fig(k, C.boy, { x: 212, y: FLOOR, s: .72, top: k.PAL.red2, mood: "laugh", arms: ["wave", "down"] }) + arrowDown(k, 212, 120),
  }; },
  // joven
  joven_1: (k) => { const C = cast(k.PAL), young = { ...C.gma, glasses: false, hc: k.PAL.hair.brown, hair: "long" }; return {
    bg: k.bg.living({ window: false }),
    subj: photo(k, 150, 40, 120, 150, fig(k, young, { x: 110, y: 196, mood: "laugh", arms: ["down", "wave"] }), .7, k.PAL.blueL) + fig(k, C.gma, { x: 90, y: FLOOR, s: 1.05, mood: "laugh", arms: ["down", { x: 148, y: 140, ex: 132, ey: 150 }] }) + sparkle(k, 140, 92, .7),
  }; },
  joven_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.park(),
    subj: fig(k, C.teen, { x: 176, y: FLOOR, s: 1.15, legs: "run", top: k.PAL.red2, mood: "laugh", arms: ["front", "back"] }) + k.line(`M100,120 h24 M92,140 h30 M100,160 h22`, k.PAL.paper, 3) + fig(k, C.gpa, { x: 54, y: FLOOR, s: .72, mood: "tired", arms: ["down", { x: 76, y: 186 }] }) + cane(k, 76, FLOOR, 50),
  }; },
  // viejo
  viejo_1: (k) => { const C = cast(k.PAL), g = k.PAL.gray; return {
    bg: k.bg.living({ window: false }) + k.frame(200, 40),
    subj: k.E(150, 230, 74, 16, k.PAL.brown) + k.R(76, 214, 148, 20, k.PAL.woodL, 8) + k.dog(150, 228, .9, g, k.PAL.grayD) + oldEyes(k, 150, 228, .9, g) + k.line(`M134,136 q5,4 10,0 M156,136 q5,4 10,0`, k.PAL.ink, 2.4) + zzz(k, 190, 90, k.PAL.grayD) + k.dog(262, FLOOR, .42, k.PAL.tan, k.PAL.orange) + fig(k, C.gpa, { x: 44, y: FLOOR, s: .9, arms: ["down", { x: 96, y: 166 }] }),
  }; },
  viejo_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.street(),
    subj: k.car(140, 252, k.PAL.tan, 1.3) + k.R(96, 206, 22, 14, k.PAL.brown, 3) + k.R(160, 214, 18, 12, k.PAL.brownD, 3) + k.R(76, 190, 14, 10, k.PAL.brown, 3) + k.C(48, 230, 9, k.PAL.grayL) + k.C(30, 220, 12, k.PAL.grayL) + k.C(14, 206, 14, k.PAL.grayL) + k.line(`M150,196 l6,8 l-6,6`, k.PAL.brownD, 2) + fig(k, C.dad, { x: 252, y: 262, s: .9, mood: "sad", arms: ["hip", "down"] }),
  }; },
  // casado
  casado_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living({ window: false }) + wedPhoto(k, 110, 28, 84, 66),
    subj: fig(k, C.dad, { x: 108, y: FLOOR, mood: "laugh", arms: ["down", { x: 150, y: 166 }] }) + fig(k, C.mom, { x: 192, y: FLOOR, mood: "laugh", arms: [{ x: 150, y: 166 }, "down"] }) + ring(k, 150, 156, 5) + sparkle(k, 164, 146, .5),
  }; },
  casado_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living() + wedPhoto(k, 120, 36, 70, 54),
    subj: fig(k, C.uncle, { x: 128, y: FLOOR, mood: "laugh", arms: ["down", { x: 184, y: 120, ex: 190, ey: 156 }] }) + bigHand(k, 184, 118, 1.15, C.uncle.skin) + k.R(178, 98, 10, 6, k.PAL.gold, 3) + sparkle(k, 200, 88, .7) + fig(k, C.aunt, { x: 240, y: FLOOR, s: .95, arms: ["down", "down"] }),
  }; },
  // juntos
  juntos_1: (k) => { const C = cast(k.PAL); return {
    bg: bgSchool(k),
    subj: fig(k, C.boy, { x: 74, y: 256, legs: "walk", pack: k.PAL.red2, arms: ["down", { x: 112, y: 192 }] }) + fig(k, C.girl, { x: 150, y: 256, legs: "walk", pack: k.PAL.purple, arms: [{ x: 112, y: 192 }, "down"] }),
  }; },
  juntos_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.kitchen(),
    subj: stove(k, 150, FLOOR) + pot(k, 150, 138) + fig(k, C.dad, { x: 70, y: FLOOR, apron: k.PAL.paper, mood: "laugh", arms: ["down", { x: 132, y: 116, ex: 116, ey: 140 }] }) + spoon(k, 132, 116, 144, 134) + fig(k, C.mom, { x: 230, y: FLOOR, apron: k.PAL.paper, mood: "laugh", arms: [{ x: 168, y: 118, ex: 184, ey: 140 }, "down"] }) + spoon(k, 168, 118, 158, 134) + heart(k, 150, 54, .8),
  }; },
  // hijo único
  hijo_unico_1: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.living({ window: false }) + famPhoto(k, 200, 36, 80, 56),
    subj: fig(k, C.dad, { x: 82, y: FLOOR, arms: ["down", { x: 132, y: 166 }] }) + fig(k, C.mom, { x: 218, y: FLOOR, arms: [{ x: 168, y: 166 }, "down"] }) + fig(k, C.boy, { x: 150, y: FLOOR, s: .95, mood: "laugh", arms: [{ x: 148, y: 184, ex: 130, ey: 186 }, "down"] }),
  }; },
  hijo_unico_2: (k) => { const C = cast(k.PAL); return {
    bg: k.bg.bedroom({ frame: false }) + famPhoto(k, 30, 40, 80, 56) + k.bed(170, FLOOR, 120, k.PAL.teal),
    subj: fig(k, C.boy, { x: 100, y: FLOOR, s: 1.05, hc: k.PAL.hair.blond, top: k.PAL.red, arms: ["down", { x: 140, y: 180 }] }) + k.dog(168, FLOOR, .62, k.PAL.brown, k.PAL.brownD),
  }; },
};
