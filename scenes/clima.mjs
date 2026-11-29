// Scenes for the "clima" group: weather and nature.
// Helpers first (weather, landscape and props the kit lacks), then one scene per sentence.
import { PAL } from "../src/kit.mjs";

// ---------- settings ----------
const CFG = {
  floor: 236,
  sky: { day: PAL.sky, deep: PAL.blue2, grey: PAL.grayL, storm: PAL.gray, night: PAL.navy, dawn: PAL.yellow },
  snow: PAL.white, water: PAL.blue2, waterL: PAL.blueL, sand: PAL.cream, sandD: PAL.tan,
  rainbow: [PAL.red2, PAL.orange, PAL.gold, PAL.leaf, PAL.blue2, PAL.purple],
};
const F = CFG.floor;
const rad = (d) => d * Math.PI / 180;
// A perfectly vertical or horizontal k.L has a zero-width bounding box, so its shadow filter hides it. Straight sticks are rects.
const stick = (k, x, y1, y2, c, w) => k.R(x - w / 2, Math.min(y1, y2), w, Math.abs(y2 - y1), c, w / 2);
const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// ---------- backgrounds ----------
const sky = (k, o = {}) => {
  const c = o.sky || CFG.sky.day, g1 = o.g1 || PAL.grass, g2 = o.g2 || PAL.grass2;
  const y = o.y ?? 206;
  return `<rect width="300" height="300" fill="${c}"/>`
    + (o.hills === false ? "" : k.P(`M0,${y} C80,${y - 20} 170,${y + 14} 300,${y - 10} V300 H0Z`, g1) + k.P(`M0,${F + 4} C100,${F - 10} 200,${F + 20} 300,${F} V300 H0Z`, g2));
};
const night = (k, o = {}) => {
  const r = rng(o.seed || 7);
  let s = `<rect width="300" height="300" fill="${CFG.sky.night}"/>`;
  if (o.dots !== false) for (let i = 0; i < 18; i++) s += `<circle cx="${(r() * 300).toFixed(1)}" cy="${(r() * 150).toFixed(1)}" r="${(1 + r() * 1.4).toFixed(1)}" fill="${PAL.paper}" opacity=".8"/>`;
  if (o.ground !== false) s += `<path d="M0,${F - 20} C90,${F - 40} 190,${F - 6} 300,${F - 24} V300 H0Z" fill="${PAL.leafD}"/><path d="M0,${F + 6} C100,${F - 6} 200,${F + 16} 300,${F} V300 H0Z" fill="${PAL.dark}" opacity=".55"/>`;
  return s;
};
const snowy = (k, o = {}) => `<rect width="300" height="300" fill="${o.sky || CFG.sky.grey}"/>`
  + k.E(70, 214, 150, 30, PAL.white) + k.E(250, 210, 120, 26, PAL.paper) + k.R(-10, 222, 320, 90, PAL.white, 0);
const beach = (k, o = {}) => `<rect width="300" height="300" fill="${o.sky || CFG.sky.day}"/>`
  + (o.sun === false ? "" : k.C(o.sunX ?? 246, 54, 22, PAL.sun))
  + k.R(-5, 160, 310, 70, CFG.water, 0) + k.line("M0,182 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0", "#ffffffaa", 3)
  + k.P(`M0,${F - 14} C100,${F - 24} 200,${F - 6} 300,${F - 18} V300 H0Z`, CFG.sand);
const city = (k, o = {}) => `<rect width="300" height="300" fill="${o.sky || CFG.sky.day}"/>`
  + [[0, 100, 64, o.c1 || PAL.red], [64, 130, 56, PAL.yellow], [190, 110, 56, PAL.blue2], [246, 140, 54, PAL.lilac], [120, 150, 70, PAL.wall2]].map(([x, y, w, c]) =>
    k.R(x, y, w, F - y, c, 0) + [0, 1].map(j => `<rect x="${x + 8 + j * (w / 2)}" y="${y + 16}" width="${w / 2 - 16}" height="18" fill="${PAL.paper}" opacity=".8"/><rect x="${x + 8 + j * (w / 2)}" y="${y + 46}" width="${w / 2 - 16}" height="18" fill="${PAL.paper}" opacity=".8"/>`).join("")).join("")
  + k.R(-5, F, 310, 70, PAL.grayD, 0) + k.flat(`<rect y="${F}" width="300" height="10" fill="${PAL.grayL}"/>`);
const room = (k, o = {}) => k.bg.room({ window: false, ...o });

// ---------- weather ----------
const sun = (k, x, y, r = 26, rays = true) => (rays ? [...Array(10)].map((_, i) => {
  const a = rad(i * 36), c = Math.cos(a), s = Math.sin(a);
  return k.L(`M${x + c * (r + 6)},${y + s * (r + 6)} L${x + c * (r + 18)},${y + s * (r + 18)}`, PAL.gold, 5);
}).join("") : "") + k.C(x, y, r, PAL.gold) + k.C(x, y, r * .72, PAL.sun);
const cloud = (k, x, y, s = 1, c = PAL.cloud) => k.R(x - 44 * s, y - 4 * s, 88 * s, 22 * s, c, 11 * s) + k.C(x - 24 * s, y, 18 * s, c) + k.C(x + 2 * s, y - 12 * s, 25 * s, c) + k.C(x + 28 * s, y + 1 * s, 17 * s, c);
const darkCloud = (k, x, y, s = 1) => cloud(k, x, y, s, PAL.grayD);
const drop = (k, x, y, s = 1, c = PAL.blue2) => k.P(`M${x},${y - 9 * s} C${x + 2 * s},${y - 4 * s} ${x + 6 * s},${y} ${x + 6 * s},${y + 3 * s} A${6 * s},${6 * s} 0 0 1 ${x - 6 * s},${y + 3 * s} C${x - 6 * s},${y} ${x - 2 * s},${y - 4 * s} ${x},${y - 9 * s}Z`, c);
// rain streaks in a box; skip = [x0,y0,x1,y1] area kept clear (e.g. under an umbrella)
const rain = (k, x0, y0, x1, y1, o = {}) => {
  const n = o.n || 28, r = rng(o.seed || 3), c = o.c || PAL.blue, len = o.len || 14, sk = o.skip; let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0);
    if (sk && x > sk[0] && x < sk[2] && y > sk[1] && y < sk[3]) continue;
    s += k.L(`M${x.toFixed(1)},${y.toFixed(1)} l${-len * .3},${len}`, c, o.w || 3);
  }
  return s;
};
const flakes = (k, x0, y0, x1, y1, o = {}) => {
  const n = o.n || 24, r = rng(o.seed || 5); let s = "";
  for (let i = 0; i < n; i++) s += k.C((x0 + r() * (x1 - x0)).toFixed(1), (y0 + r() * (y1 - y0)).toFixed(1), (o.r || 3.4) + r() * 2, PAL.white);
  return s;
};
const flake = (k, x, y, r = 10, c = PAL.white) => k.C(x, y, r * .25, c) + k.line([90, 30, 150].map(a => { const dx = Math.cos(rad(a)) * r, dy = Math.sin(rad(a)) * r; return `M${(x - dx).toFixed(1)},${(y - dy).toFixed(1)} L${(x + dx).toFixed(1)},${(y + dy).toFixed(1)}`; }).join(" "), c, 3.2);
const wind = (k, x, y, w = 80, c = PAL.white) => k.L(`M${x},${y} h${w} q16,0 16,-12 q0,-10 -10,-10 q-8,0 -8,8`, c, 4) + k.L(`M${x + 14},${y + 18} h${w * .7} q12,0 12,10 q0,8 -8,8`, c, 4);
const bolt = (k, x, y, s = 1) => k.P(`M${x},${y} l${-14 * s},${36 * s} h${12 * s} l${-10 * s},${34 * s} l${30 * s},${-44 * s} h${-13 * s} l${11 * s},${-26 * s}Z`, PAL.gold);
const rainbow = (k, cx, cy, r, w = 9) => CFG.rainbow.map((c, i) => k.L(`M${cx - (r - i * w)},${cy} A${r - i * w},${r - i * w} 0 0 1 ${cx + (r - i * w)},${cy}`, c, w + .5)).join("");
const moon = (k, x, y, r = 30, full = true, bgc = CFG.sky.night) => full
  ? k.C(x, y, r, PAL.cream) + k.D(`<circle cx="${x - r * .3}" cy="${y - r * .2}" r="${r * .16}" fill="${PAL.yellow}" opacity=".6"/><circle cx="${x + r * .3}" cy="${y + r * .3}" r="${r * .12}" fill="${PAL.yellow}" opacity=".6"/><circle cx="${x + r * .2}" cy="${y - r * .4}" r="${r * .08}" fill="${PAL.yellow}" opacity=".6"/>`)
  : k.P(`M${x},${y - r} A${r},${r} 0 1 0 ${x},${y + r} A${r * .75},${r} 0 1 1 ${x},${y - r}Z`, PAL.cream);
const glow = (k, x, y, r, c = PAL.cream) => k.D(`<circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="${c}" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r * 1.45}" fill="${c}" opacity=".18"/>`);
const star = (k, x, y, r = 8, c = PAL.gold) => k.P([...Array(10)].map((_, i) => { const a = rad(-90 + i * 36), rr = i % 2 ? r * .45 : r; return `${i ? "L" : "M"}${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`; }).join(" ") + "Z", c);
const sparkle = (k, x, y, r = 6, c = PAL.white) => k.L(`M${x - r},${y} H${x + r} M${x},${y - r} V${y + r}`, c, 2.6);
const heat = (k, x, y, n = 3, c = PAL.orange) => [...Array(n)].map((_, i) => k.line(`M${x + i * 16},${y} q-6,-8 0,-16 q6,-8 0,-16`, c, 3)).join("");
const sweat = (k, x, y, s = 1) => drop(k, x, y, s * .9, PAL.blueL) + drop(k, x + 10 * s, y + 12 * s, s * .7, PAL.blueL);
const breath = (k, x, y, dir = 1) => k.C(x + dir * 12, y, 6, PAL.white) + k.C(x + dir * 24, y - 4, 8, PAL.white) + k.C(x + dir * 38, y - 2, 6, PAL.white);
const shiver = (k, x, y, w = 30) => k.line(`M${x - w},${y} l-6,4 l6,4 l-6,4 M${x + w},${y} l6,4 l-6,4 l6,4`, PAL.blue, 2.4);
const puddle = (k, x, y, w = 60) => k.E(x, y, w / 2, w / 9, PAL.blueL) + k.line(`M${x - w / 4},${y} h${w / 2}`, PAL.white, 2);
const splash = (k, x, y, s = 1) => k.E(x, y, 30 * s, 7 * s, PAL.blueL) + drop(k, x - 16 * s, y - 16 * s, .8 * s, PAL.blueL) + drop(k, x, y - 24 * s, .9 * s, PAL.blueL) + drop(k, x + 16 * s, y - 16 * s, .8 * s, PAL.blueL) + k.line(`M${x - 22 * s},${y} a22,5 0 0 0 44,0`, PAL.white, 2);

// ---------- landscape ----------
const mountain = (k, x, base, w, h, c = PAL.blue, cap = PAL.white, capH = .3) => {
  const px = x, py = base - h, l = x - w / 2, r = x + w / 2;
  let s = k.P(`M${l},${base} L${px - 8},${py + 6} Q${px},${py - 4} ${px + 8},${py + 6} L${r},${base}Z`, c);
  if (cap) {
    const t = capH, lx = px - (px - l) * t, rx = px + (r - px) * t, cy = py + h * t;
    s += k.P(`M${px - 8},${py + 6} Q${px},${py - 4} ${px + 8},${py + 6} L${rx},${cy} l${-(rx - px) * .35},${-10} l${-(rx - px) * .3},${12} l${-(rx - px) * .35},${-12} l${-(px - lx) * .35},${12} l${-(px - lx) * .3},${-12} L${lx},${cy}Z`, cap);
  }
  return s;
};
const pine = (k, x, base, s = 1, c = PAL.leafD) => k.R(x - 5 * s, base - 22 * s, 10 * s, 22 * s, PAL.trunk, 2) + k.P(`M${x - 30 * s},${base - 20 * s} L${x},${base - 64 * s} L${x + 30 * s},${base - 20 * s}Z`, c) + k.P(`M${x - 24 * s},${base - 46 * s} L${x},${base - 86 * s} L${x + 24 * s},${base - 46 * s}Z`, c) + k.P(`M${x - 17 * s},${base - 70 * s} L${x},${base - 104 * s} L${x + 17 * s},${base - 70 * s}Z`, c);
const snowPine = (k, x, base, s = 1) => pine(k, x, base, s) + k.P(`M${x - 8 * s},${base - 92 * s} L${x},${base - 104 * s} L${x + 8 * s},${base - 92 * s} q-4,4 -8,0 q-4,4 -8,0Z`, PAL.white) + k.P(`M${x - 12 * s},${base - 68 * s} L${x},${base - 86 * s} L${x + 12 * s},${base - 68 * s} q-6,5 -12,0 q-6,5 -12,0Z`, PAL.white);
// tree by season: green, blossom, autumn, bare, snow
const tree = (k, x, base, s = 1, kind = "green", lean = 0) => {
  const t = k.P(`M${x - 9 * s},${base} L${x - 6 * s},${base - 80 * s} L${x + 6 * s},${base - 80 * s} L${x + 9 * s},${base}Z`, PAL.trunk);
  const br = k.L(`M${x},${base - 70 * s} l${-26 * s},${-30 * s} M${x},${base - 60 * s} l${28 * s},${-34 * s} M${x - 14 * s},${base - 86 * s} l${-6 * s},${-24 * s} M${x + 14 * s},${base - 78 * s} l${10 * s},${-30 * s} M${x},${base - 78 * s} l${0},${-40 * s}`, PAL.trunk, 6 * s);
  const cols = { green: [PAL.leaf, PAL.leafD, PAL.leaf], blossom: [PAL.rose, PAL.pink, PAL.rose], autumn: [PAL.orange, PAL.red, PAL.gold] }[kind];
  const g = (body) => lean ? k.g(`rotate(${lean} ${x} ${base})`, body) : body;
  if (kind === "bare") return g(t + br);
  if (kind === "snow") return g(t + br + k.P(`M${x - 34 * s},${base - 98 * s} q8,-6 14,0 q-6,4 -14,0Z M${x + 22 * s},${base - 100 * s} q8,-7 14,0 q-6,4 -14,0Z M${x - 8 * s},${base - 118 * s} q8,-6 16,0 q-8,4 -16,0Z`, PAL.white));
  let c = t + k.C(x, base - 110 * s, 34 * s, cols[0]) + k.C(x - 30 * s, base - 88 * s, 26 * s, cols[1]) + k.C(x + 30 * s, base - 90 * s, 28 * s, cols[2]) + k.C(x + 4 * s, base - 80 * s, 24 * s, cols[1]);
  if (kind === "blossom") c += [[-20, -110], [10, -120], [26, -96], [-34, -86], [0, -88], [-10, -128]].map(([dx, dy]) => k.D(`<circle cx="${x + dx * s}" cy="${base + dy * s}" r="${4 * s}" fill="${PAL.white}"/>`)).join("");
  return g(c);
};
const leaf = (k, x, y, s = 1, rot = 0, c = PAL.orange) => k.g(`rotate(${rot} ${x} ${y})`, k.P(`M${x},${y - 14 * s} C${x + 12 * s},${y - 8 * s} ${x + 10 * s},${y + 8 * s} ${x},${y + 14 * s} C${x - 10 * s},${y + 8 * s} ${x - 12 * s},${y - 8 * s} ${x},${y - 14 * s}Z`, c) + k.line(`M${x},${y - 12 * s} V${y + 18 * s}`, PAL.brownD, 1.6 * s));
const bigLeaf = (k, x, y, s = 1, rot = 0, c = PAL.leaf) => k.g(`rotate(${rot} ${x} ${y})`, stick(k, x, y + 40 * s, y + 62 * s, PAL.leafD, 5 * s) + k.P(`M${x},${y - 50 * s} C${x + 40 * s},${y - 30 * s} ${x + 42 * s},${y + 22 * s} ${x},${y + 44 * s} C${x - 42 * s},${y + 22 * s} ${x - 40 * s},${y - 30 * s} ${x},${y - 50 * s}Z`, c) + k.line(`M${x},${y - 44 * s} V${y + 40 * s} M${x},${y - 20 * s} l${18 * s},${-12 * s} M${x},${y - 20 * s} l${-18 * s},${-12 * s} M${x},${y} l${22 * s},${-12 * s} M${x},${y} l${-22 * s},${-12 * s} M${x},${y + 20 * s} l${18 * s},${-10 * s} M${x},${y + 20 * s} l${-18 * s},${-10 * s}`, PAL.leafD, 2 * s));
const flower = (k, x, base, s = 1, c = PAL.red2, h = 50) => {
  const y = base - h * s;
  return stick(k, x, base, y, PAL.leafD, 4 * s) + k.E(x - 10 * s, base - h * .4 * s, 10 * s, 4.5 * s, PAL.leaf, -30) + k.E(x + 10 * s, base - h * .6 * s, 10 * s, 4.5 * s, PAL.leaf, 30)
    + [...Array(6)].map((_, i) => { const a = rad(i * 60); return k.E(x + Math.cos(a) * 10 * s, y + Math.sin(a) * 10 * s, 9 * s, 6 * s, c, i * 60); }).join("") + k.C(x, y, 7 * s, PAL.gold);
};
const tulip = (k, x, base, s = 1, c = PAL.pink) => stick(k, x, base, base - 36 * s, PAL.leafD, 3.5 * s) + k.E(x - 7 * s, base - 14 * s, 8 * s, 3.5 * s, PAL.leaf, -40) + k.P(`M${x - 9 * s},${base - 46 * s} l${4 * s},${6 * s} l${5 * s},${-8 * s} l${5 * s},${8 * s} l${4 * s},${-6 * s} v${10 * s} q0,${10 * s} ${-9 * s},${10 * s} q${-9 * s},0 ${-9 * s},${-10 * s}Z`, c);
const grassTuft = (k, x, base, s = 1, c = PAL.leaf) => k.P(`M${x - 14 * s},${base} L${x - 10 * s},${base - 22 * s} L${x - 5 * s},${base - 6 * s} L${x},${base - 28 * s} L${x + 5 * s},${base - 6 * s} L${x + 11 * s},${base - 20 * s} L${x + 14 * s},${base}Z`, c);
const rock = (k, x, base, s = 1, c = PAL.gray) => k.P(`M${x - 40 * s},${base} Q${x - 46 * s},${base - 30 * s} ${x - 20 * s},${base - 44 * s} Q${x + 4 * s},${base - 56 * s} ${x + 26 * s},${base - 40 * s} Q${x + 46 * s},${base - 24 * s} ${x + 40 * s},${base}Z`, c) + k.P(`M${x - 18 * s},${base - 36 * s} Q${x},${base - 46 * s} ${x + 14 * s},${base - 38 * s} Q${x},${base - 40 * s} ${x - 18 * s},${base - 36 * s}Z`, PAL.grayL);
const pebble = (k, x, y, r = 7, c = PAL.grayD) => k.E(x, y, r, r * .78, c, -10) + k.D(`<ellipse cx="${x - r * .3}" cy="${y - r * .3}" rx="${r * .3}" ry="${r * .18}" fill="${PAL.grayL}"/>`);
const house = (k, x, base, w = 70, c = PAL.red, roof = PAL.brownD, o = {}) => {
  const h = w * .8;
  return k.R(x - w / 2, base - h, w, h, c, 2) + k.P(`M${x - w / 2 - 8},${base - h + 2} L${x},${base - h - w * .5} L${x + w / 2 + 8},${base - h + 2}Z`, roof)
    + (o.snow ? k.P(`M${x - w / 2 - 10},${base - h + 2} L${x},${base - h - w * .5 - 4} L${x + w / 2 + 10},${base - h + 2} q-10,8 -20,0 q-10,8 -20,0 q-10,8 -20,0 q-10,8 -20,0Z`, PAL.white) : "")
    + k.R(x - w * .12, base - h * .48, w * .24, h * .48, PAL.wood, 2) + k.R(x - w * .4, base - h * .78, w * .2, w * .2, o.lit ? PAL.gold : PAL.blueL, 2) + k.R(x + w * .2, base - h * .78, w * .2, w * .2, o.lit ? PAL.gold : PAL.blueL, 2);
};
const river = (k, d, w = 34) => k.L(d, CFG.water, w) + k.line(d, PAL.blueL, 4);
const lake = (k, x, y, rx, ry) => k.E(x, y, rx, ry, CFG.water) + k.line(`M${x - rx * .5},${y - ry * .2} h${rx * .3} M${x + rx * .1},${y + ry * .3} h${rx * .35}`, PAL.blueL, 3);
const sea = (k, y0 = 150, y1 = 226, calm = true) => k.R(-5, y0, 310, y1 - y0, CFG.water, 0) + (calm ? k.line(`M30,${y0 + 22} h40 M170,${y0 + 18} h50 M90,${y0 + 46} h60 M220,${y0 + 52} h40`, PAL.blueL, 3) : "");
const bigWave = (k, x, y, s = 1) => k.P(`M${x - 50 * s},${y} Q${x - 30 * s},${y - 60 * s} ${x + 10 * s},${y - 56 * s} Q${x + 40 * s},${y - 52 * s} ${x + 30 * s},${y - 30 * s} Q${x + 14 * s},${y - 42 * s} ${x},${y - 30 * s} Q${x + 10 * s},${y - 10 * s} ${x + 50 * s},${y}Z`, PAL.blue) + k.line(`M${x - 20 * s},${y - 40 * s} Q${x},${y - 56 * s} ${x + 26 * s},${y - 46 * s}`, PAL.blueL, 3 * s);
const cracks = (k, x, y, w) => k.line(`M${x - w / 2},${y + 10} l20,6 l10,-8 l24,10 l16,-6 l22,8 M${x - w / 3},${y + 30} l14,-10 l20,4 l12,14 l26,-6 l18,10 M${x - w / 2 + 10},${y + 50} l30,-8 l16,6 l30,-4 M${x + 10},${y + 6} l6,20 l-8,22`, PAL.brownD, 2.4);

// ---------- creatures ----------
const sleepCat = (k, x, base, s = 1, col = PAL.orange) => k.E(x, base - 16 * s, 40 * s, 18 * s, col) + k.L(`M${x + 36 * s},${base - 8 * s} q${10 * s},${10 * s} ${-14 * s},${10 * s} h${-30 * s}`, col, 8 * s)
  + k.C(x - 34 * s, base - 22 * s, 17 * s, col) + k.P(`M${x - 46 * s},${base - 32 * s} l${2 * s},${-18 * s} l${10 * s},${10 * s}Z M${x - 30 * s},${base - 38 * s} l${8 * s},${-14 * s} l${6 * s},${14 * s}Z`, col)
  + k.line(`M${x - 44 * s},${base - 22 * s} q4,3 8,0 M${x - 32 * s},${base - 22 * s} q4,3 8,0`, PAL.ink, 1.8 * s) + k.line(`M${x - 10 * s},${base - 30 * s} q8,-4 16,0 M${x + 10 * s},${base - 28 * s} q8,-4 16,0`, PAL.brownD, 2 * s);
const backCat = (k, x, base, s = 1, col = PAL.dark) => k.P(`M${x - 22 * s},${base} C${x - 25 * s},${base - 30 * s} ${x - 14 * s},${base - 46 * s} ${x},${base - 46 * s} C${x + 14 * s},${base - 46 * s} ${x + 25 * s},${base - 30 * s} ${x + 22 * s},${base}Z`, col)
  + k.L(`M${x + 18 * s},${base - 2 * s} C${x + 46 * s},${base} ${x + 48 * s},${base - 20 * s} ${x + 40 * s},${base - 30 * s}`, col, 6 * s) + k.C(x, base - 56 * s, 16 * s, col)
  + k.P(`M${x - 15 * s},${base - 60 * s} L${x - 12 * s},${base - 82 * s} L${x - 1 * s},${base - 70 * s}Z M${x + 15 * s},${base - 60 * s} L${x + 12 * s},${base - 82 * s} L${x + 1 * s},${base - 70 * s}Z`, col);
// side-view dog, facing left; head down when drinking
const sideDog = (k, x, base, s = 1, col = PAL.brown, down = false) => {
  const hx = x - 46 * s, hy = down ? base - 30 * s : base - 72 * s;
  return k.L(`M${x + 34 * s},${base - 50 * s} q${18 * s},${-10 * s} ${16 * s},${-30 * s}`, col, 7 * s)
    + [-24, -10, 18, 30].map(d => k.R(x + d * s - 5 * s, base - 30 * s, 10 * s, 30 * s, col, 3)).join("")
    + k.E(x, base - 46 * s, 40 * s, 20 * s, col) + k.L(`M${x - 30 * s},${base - 54 * s} L${hx + 6 * s},${hy + 4 * s}`, col, 18 * s)
    + k.E(hx, hy, 18 * s, 15 * s, col) + k.E(hx - 16 * s, hy + 4 * s, 10 * s, 8 * s, PAL.tan) + k.C(hx - 24 * s, hy + 1 * s, 4 * s, PAL.ink)
    + k.E(hx + 8 * s, hy - 2 * s, 7 * s, 15 * s, PAL.brownD, 15) + k.D(`<circle cx="${hx - 4 * s}" cy="${hy - 5 * s}" r="${2.6 * s}" fill="${PAL.ink}"/>`);
};
const duck = (k, x, y, s = 1, c = PAL.white) => k.P(`M${x - 22 * s},${y - 10 * s} Q${x - 26 * s},${y + 10 * s} ${x},${y + 10 * s} Q${x + 22 * s},${y + 10 * s} ${x + 20 * s},${y - 6 * s} Q${x},${y - 2 * s} ${x - 22 * s},${y - 10 * s}Z`, c) + k.C(x + 16 * s, y - 16 * s, 9 * s, PAL.leafD) + k.P(`M${x + 23 * s},${y - 18 * s} l${10 * s},${3 * s} l${-10 * s},${3 * s}Z`, PAL.orange) + k.D(`<circle cx="${x + 18 * s}" cy="${y - 18 * s}" r="${1.6 * s}" fill="${PAL.ink}"/><path d="M${x - 10 * s},${y - 2 * s} q${10 * s},${6 * s} ${20 * s},0" stroke="${PAL.grayL}" stroke-width="${2 * s}" fill="none"/>`);
const cow = (k, x, base, s = 1) => {
  const leg = (d) => k.R(x + d * s - 6 * s, base - 36 * s, 12 * s, 36 * s, PAL.white, 3) + k.R(x + d * s - 6 * s, base - 6 * s, 12 * s, 6 * s, PAL.dark, 2);
  return [-34, -18, 22, 36].map(leg).join("") + k.L(`M${x + 50 * s},${base - 70 * s} q${10 * s},${20 * s} ${4 * s},${40 * s}`, PAL.white, 4 * s)
    + k.R(x - 50 * s, base - 84 * s, 100 * s, 54 * s, PAL.white, 18 * s) + k.D(`<ellipse cx="${x - 12 * s}" cy="${base - 66 * s}" rx="${14 * s}" ry="${10 * s}" fill="${PAL.dark}"/><ellipse cx="${x + 24 * s}" cy="${base - 52 * s}" rx="${12 * s}" ry="${9 * s}" fill="${PAL.dark}"/><ellipse cx="${x + 36 * s}" cy="${base - 74 * s}" rx="${8 * s}" ry="${6 * s}" fill="${PAL.dark}"/>`)
    + k.E(x + 6 * s, base - 30 * s, 10 * s, 6 * s, PAL.rose)
    + k.L(`M${x - 44 * s},${base - 70 * s} L${x - 62 * s},${base - 30 * s}`, PAL.white, 20 * s)
    + k.E(x - 66 * s, base - 22 * s, 16 * s, 20 * s, PAL.white, 20) + k.E(x - 72 * s, base - 8 * s, 12 * s, 9 * s, PAL.rose, 20)
    + k.E(x - 56 * s, base - 40 * s, 10 * s, 5 * s, PAL.dark, -30) + k.P(`M${x - 60 * s},${base - 40 * s} l${-8 * s},${-12 * s} l${6 * s},${2 * s}Z`, PAL.cream)
    + k.D(`<circle cx="${x - 70 * s}" cy="${base - 26 * s}" r="${2.4 * s}" fill="${PAL.ink}"/>`);
};
const caterpillar = (k, x, y, s = 1) => [0, 1, 2, 3, 4].map(i => k.C(x + i * 13 * s, y - (i % 2) * 4 * s, 9 * s, i % 2 ? PAL.leafD : PAL.green)).join("") + k.C(x - 12 * s, y - 6 * s, 11 * s, PAL.gold)
  + k.D(`<circle cx="${x - 16 * s}" cy="${y - 9 * s}" r="${2 * s}" fill="${PAL.ink}"/><path d="M${x - 14 * s},${y - 16 * s} l${-4 * s},${-8 * s} M${x - 8 * s},${y - 16 * s} l${2 * s},${-8 * s}" stroke="${PAL.ink}" stroke-width="${1.6 * s}"/>`);
const butterfly = (k, x, y, s = 1, c = PAL.purple) => k.E(x - 9 * s, y - 6 * s, 9 * s, 7 * s, c, -30) + k.E(x + 9 * s, y - 6 * s, 9 * s, 7 * s, c, 30) + k.E(x - 7 * s, y + 6 * s, 6 * s, 5 * s, PAL.lilac) + k.E(x + 7 * s, y + 6 * s, 6 * s, 5 * s, PAL.lilac) + k.E(x, y, 2.5 * s, 9 * s, PAL.ink);
const note = (k, x, y, c = PAL.ink) => k.D(`<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="${c}" transform="rotate(-20 ${x} ${y})"/><path d="M${x + 4.5},${y - 1} V${y - 20} q6,3 8,8" stroke="${c}" stroke-width="2" fill="none"/>`);
const heart = (k, x, y, s = 1, c = PAL.red2) => k.P(`M${x},${y + 10 * s} C${x - 22 * s},${y - 4 * s} ${x - 12 * s},${y - 20 * s} ${x},${y - 8 * s} C${x + 12 * s},${y - 20 * s} ${x + 22 * s},${y - 4 * s} ${x},${y + 10 * s}Z`, c);

// ---------- people helpers ----------
const END = { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [-6, 112], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70], head: [-14, 140] };
const hand = (o, side) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1), a = (o.arms || ["down", "down"])[side], sg = side ? 1 : -1, [ex, ey] = END[a]; return [o.x + sg * ex * u, o.y - ey * u]; };
const headPos = (o) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return [o.x, o.y - 124 * u, (o.age === "kid" ? 25 : 22) * u]; };
const scarf = (k, o, c = PAL.red2) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return k.R(o.x - 20 * u, o.y - 104 * u, 40 * u, 11 * u, c, 5 * u) + k.R(o.x + 4 * u, o.y - 100 * u, 10 * u, 30 * u, c, 3 * u); };
const beanie = (k, o, c = PAL.teal) => { const [x, y, r] = headPos(o); return k.P(`M${x - r * 1.05},${y - r * .2} A${r * 1.05},${r * 1.1} 0 0 1 ${x + r * 1.05},${y - r * .2}Z`, c) + k.R(x - r * 1.1, y - r * .4, r * 2.2, r * .36, PAL.white, 4) + k.C(x, y - r * 1.18, r * .26, PAL.white); };
const sunglasses = (k, o) => { const [x, y, r] = headPos(o); return k.D(`<rect x="${x - r * .66}" y="${y - r * .04}" width="${r * .56}" height="${r * .36}" rx="${r * .14}" fill="${PAL.ink}"/><rect x="${x + r * .1}" y="${y - r * .04}" width="${r * .56}" height="${r * .36}" rx="${r * .14}" fill="${PAL.ink}"/><path d="M${x - r * .1},${y + r * .05} h${r * .2}" stroke="${PAL.ink}" stroke-width="2"/>`); };
const coatButtons = (k, o) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return k.D([0, 1, 2].map(i => `<circle cx="${o.x}" cy="${o.y - (88 - i * 14) * u}" r="${2.2 * u}" fill="${PAL.ink}" opacity=".6"/>`).join("")); };
const backpack = (k, o, c = PAL.orange) => { const u = o.s || 1; return k.R(o.x + 16 * u, o.y - 102 * u, 18 * u, 44 * u, c, 6 * u); };
// person sitting on the ground, legs crossed. y = ground. hands: optional [[x,y],[x,y]]
const sitter = (k, o) => {
  const { x, y, s: u = 1, top = PAL.blue, bottom = PAL.dark, skin = PAL.skin[0], shoes = PAL.ink } = o;
  const hs = o.hands || [[x - 36 * u, y - 22 * u], [x + 36 * u, y - 22 * u]];
  return k.P(`M${x - 48 * u},${y} Q${x - 46 * u},${y - 26 * u} ${x - 20 * u},${y - 28 * u} H${x + 20 * u} Q${x + 46 * u},${y - 26 * u} ${x + 48 * u},${y}Z`, bottom)
    + k.E(x - 46 * u, y - 4 * u, 10 * u, 5 * u, shoes) + k.E(x + 46 * u, y - 4 * u, 10 * u, 5 * u, shoes)
    + k.R(x - 23 * u, y - 82 * u, 46 * u, 58 * u, top, 16 * u)
    + hs.map(([hx, hy], i) => k.L(`M${x + (i ? 1 : -1) * 21 * u},${y - 74 * u} L${hx},${hy}`, top, 11 * u) + k.C(hx, hy, 6 * u, skin)).join("")
    + k.head({ x, y: y - 106 * u, r: 22 * u, skin, hair: o.hair || "short", hc: o.hc || PAL.hair.brown, mood: o.mood || "happy", glasses: o.glasses, beard: o.beard, hat: o.hat, face: o.face || "front" });
};

// ---------- props ----------
// open umbrella: canopy centre (cx,cy), handle end at (hx,hy)
const umbrella = (k, cx, cy, hx, hy, s = 1, c = PAL.red2) => {
  const dx = hx - cx, dy = hy - cy, L = Math.hypot(dx, dy), th = Math.atan2(-dx, dy) * 180 / Math.PI, R = 50 * s;
  const body = k.L(`M${cx},${cy - 4} V${cy + L - 6} q0,10 -8,10 q-7,0 -7,-7`, PAL.dark, 3.6 * s)
    + k.P(`M${cx - R},${cy} A${R},${R * .8} 0 0 1 ${cx + R},${cy} q${-R / 6},${-8 * s} ${-R / 3},0 q${-R / 6},${-8 * s} ${-R / 3},0 q${-R / 6},${-8 * s} ${-R / 3},0 q${-R / 6},${-8 * s} ${-R / 3},0 q${-R / 6},${-8 * s} ${-R / 3},0 q${-R / 6},${-8 * s} ${-R / 3},0Z`, c)
    + k.line(`M${cx},${cy - R * .8} Q${cx - R * .3},${cy - R * .4} ${cx - R / 3},${cy} M${cx},${cy - R * .8} Q${cx + R * .3},${cy - R * .4} ${cx + R / 3},${cy}`, "#0003", 2) + k.C(cx, cy - R * .8 - 2, 3 * s, PAL.dark);
  return k.g(`rotate(${th.toFixed(1)} ${cx} ${cy})`, body);
};
const closedUmbrella = (k, x, y, s = 1, c = PAL.red2, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.L(`M${x},${y} V${y + 86 * s} q0,12 -10,12 q-9,0 -9,-9`, PAL.dark, 4 * s) + k.P(`M${x},${y + 2 * s} L${x + 11 * s},${y + 64 * s} Q${x},${y + 70 * s} ${x - 11 * s},${y + 64 * s}Z`, c) + k.line(`M${x},${y + 6 * s} L${x + 3 * s},${y + 64 * s}`, "#0003", 2));
const parasol = (k, x, base, s = 1) => stick(k, x, base, base - 130 * s, PAL.grayD, 5 * s) + k.P(`M${x - 64 * s},${base - 118 * s} Q${x},${base - 170 * s} ${x + 64 * s},${base - 118 * s}Z`, PAL.red2) + k.P(`M${x - 22 * s},${base - 118 * s} Q${x},${base - 168 * s} ${x + 22 * s},${base - 118 * s}Z`, PAL.paper);
const towel = (k, x, y, w = 90, c = PAL.teal) => k.R(x, y, w, 20, c, 3) + k.D(`<path d="M${x + 10},${y + 2} v16 M${x + w - 10},${y + 2} v16" stroke="${PAL.white}" stroke-width="4"/>`);
const hat = (k, x, y, s = 1, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.E(x, y, 30 * s, 8 * s, PAL.yellow) + k.P(`M${x - 17 * s},${y} Q${x - 16 * s},${y - 26 * s} ${x},${y - 26 * s} Q${x + 16 * s},${y - 26 * s} ${x + 17 * s},${y}Z`, PAL.yellow) + k.R(x - 17 * s, y - 8 * s, 34 * s, 6 * s, PAL.red2, 2));
const kite = (k, x, y, s = 1, hx, hy) => k.line(`M${x},${y + 34 * s} Q${(x + hx) / 2 + 20},${(y + hy) / 2} ${hx},${hy}`, PAL.ink, 1.6) + k.L(`M${x},${y + 34 * s} q-10,14 4,24 q14,10 0,24`, PAL.red2, 3) + k.P(`M${x},${y - 34 * s} L${x + 26 * s},${y} L${x},${y + 34 * s} L${x - 26 * s},${y}Z`, PAL.gold) + k.P(`M${x},${y - 34 * s} L${x + 26 * s},${y} L${x},${y}Z M${x},${y + 34 * s} L${x - 26 * s},${y} L${x},${y}Z`, PAL.red2);
const thermo = (k, x, y, h = 120, lvl = .8, c = PAL.red2) => k.R(x - 12, y - h, 24, h, PAL.white, 12) + k.C(x, y + 6, 18, c) + k.R(x - 6, y - (h - 12) * lvl, 12, (h - 12) * lvl + 6, c, 6)
  + k.D([...Array(6)].map((_, i) => `<path d="M${x + 12},${y - 14 - i * (h - 20) / 6} h8" stroke="${PAL.grayD}" stroke-width="2"/>`).join(""));
const icecream = (k, x, y, s = 1) => k.P(`M${x - 12 * s},${y - 24 * s} L${x},${y + 10 * s} L${x + 12 * s},${y - 24 * s}Z`, PAL.tan) + k.line(`M${x - 8 * s},${y - 16 * s} l${12 * s},${8 * s} M${x - 4 * s},${y - 22 * s} l${12 * s},${8 * s}`, PAL.brown, 1.4 * s) + k.C(x - 5 * s, y - 28 * s, 10 * s, PAL.rose) + k.C(x + 6 * s, y - 30 * s, 10 * s, PAL.cream) + k.C(x, y - 42 * s, 9 * s, PAL.brown);
const glass = (k, x, y, s = 1) => k.P(`M${x - 11 * s},${y - 36 * s} h${22 * s} l${-3 * s},${36 * s} h${-16 * s}Z`, PAL.white) + k.R(x - 9 * s, y - 26 * s, 18 * s, 24 * s, PAL.blueL, 2) + k.D(`<rect x="${x - 6 * s}" y="${y - 24 * s}" width="${7 * s}" height="${7 * s}" fill="${PAL.white}" opacity=".8" transform="rotate(15 ${x} ${y - 20 * s})"/>`);
const fan = (k, x, base, s = 1) => k.E(x, base - 3 * s, 22 * s, 6 * s, PAL.grayD) + k.R(x - 3 * s, base - 50 * s, 6 * s, 48 * s, PAL.grayD, 2) + k.C(x, base - 74 * s, 28 * s, PAL.grayL) + [0, 120, 240].map(a => k.E(x + Math.cos(rad(a)) * 13 * s, base - 74 * s + Math.sin(rad(a)) * 13 * s, 12 * s, 6 * s, PAL.blue2, a)).join("") + k.C(x, base - 74 * s, 5 * s, PAL.dark) + k.D(`<circle cx="${x}" cy="${base - 74 * s}" r="${28 * s}" fill="none" stroke="${PAL.grayD}" stroke-width="2"/>`);
const desk = (k, x, base, w = 150) => k.R(x, base - 80, w, 12, PAL.woodL, 3) + k.R(x + 6, base - 68, 10, 68, PAL.wood, 2) + k.R(x + w - 16, base - 68, 10, 68, PAL.wood, 2);
const laptop = (k, x, y) => k.R(x - 26, y - 34, 52, 32, PAL.dark, 3) + k.R(x - 22, y - 30, 44, 24, PAL.blueL, 2) + k.R(x - 32, y - 4, 64, 5, PAL.grayD, 2);
const bowl = (k, x, y, s = 1, steam = true, c = PAL.blue2) => (steam ? k.line(`M${x - 10 * s},${y - 18 * s} q-6,-8 0,-16 q6,-8 0,-16 M${x + 8 * s},${y - 18 * s} q-6,-8 0,-16 q6,-8 0,-16`, PAL.white, 3) : "") + k.E(x, y - 12 * s, 30 * s, 7 * s, PAL.orange) + k.P(`M${x - 32 * s},${y - 14 * s} h${64 * s} q0,${26 * s} ${-32 * s},${26 * s} q${-32 * s},0 ${-32 * s},${-26 * s}Z`, c);
const spoon = (k, x, y) => k.L(`M${x},${y} l18,-26`, PAL.grayD, 3) + k.E(x + 20, y - 30, 5, 7, PAL.grayD, 35);
const phone = (k, x, y, w = 56, h = 96) => k.R(x - w / 2, y - h / 2, w, h, PAL.ink, 9) + k.R(x - w / 2 + 5, y - h / 2 + 10, w - 10, h - 20, PAL.sky, 3);
const sailboat = (k, x, y, s = 1) => k.P(`M${x - 40 * s},${y - 14 * s} h${80 * s} l${-14 * s},${18 * s} h${-52 * s}Z`, PAL.red2) + k.R(x - 2 * s, y - 86 * s, 4 * s, 72 * s, PAL.wood, 1) + k.P(`M${x + 4 * s},${y - 84 * s} L${x + 40 * s},${y - 20 * s} H${x + 4 * s}Z`, PAL.white) + k.P(`M${x - 4 * s},${y - 70 * s} L${x - 30 * s},${y - 20 * s} H${x - 4 * s}Z`, PAL.paper);
const rowboat = (k, x, y, s = 1, c = PAL.woodL) => k.P(`M${x - 64 * s},${y - 22 * s} h${128 * s} q${-8 * s},${26 * s} ${-30 * s},${28 * s} h${-68 * s} q${-22 * s},${-2 * s} ${-30 * s},${-28 * s}Z`, c) + k.line(`M${x - 56 * s},${y - 12 * s} h${112 * s}`, PAL.wood, 2.4);
const bench = (k, x, base, w = 100) => k.R(x, base - 52, w, 8, PAL.woodL, 2) + k.R(x, base - 40, w, 8, PAL.woodL, 2) + k.R(x - 4, base - 28, w + 8, 8, PAL.woodL, 2) + k.R(x + 8, base - 22, 6, 22, PAL.dark, 1) + k.R(x + w - 14, base - 22, 6, 22, PAL.dark, 1);
const bin = (k, x, base) => k.P(`M${x - 22},${base - 56} h44 l-4,56 h-36Z`, PAL.green) + k.R(x - 26, base - 64, 52, 10, PAL.leafD, 3) + k.D(`<path d="M${x - 8},${base - 44} v34 M${x + 8},${base - 44} v34" stroke="${PAL.leafD}" stroke-width="3"/>`);
const bottle = (k, x, y, s = 1, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 8 * s, y - 30 * s, 16 * s, 30 * s, PAL.teal, 4) + k.R(x - 4 * s, y - 40 * s, 8 * s, 12 * s, PAL.teal, 2) + k.R(x - 5 * s, y - 44 * s, 10 * s, 5 * s, PAL.red2, 1));
const castle = (k, x, base, s = 1) => k.R(x - 40 * s, base - 40 * s, 80 * s, 40 * s, PAL.tan, 2) + k.R(x - 50 * s, base - 64 * s, 26 * s, 64 * s, PAL.tan, 2) + k.R(x + 24 * s, base - 64 * s, 26 * s, 64 * s, PAL.tan, 2) + k.R(x - 14 * s, base - 76 * s, 28 * s, 76 * s, PAL.yellow, 2)
  + [-50, -36, 24, 38].map(d => k.R(x + d * s, base - 72 * s, 10 * s, 9 * s, PAL.tan, 1)).join("") + [-14, 4].map(d => k.R(x + d * s, base - 84 * s, 10 * s, 9 * s, PAL.yellow, 1)).join("") + k.R(x - 7 * s, base - 22 * s, 14 * s, 22 * s, PAL.brown, 7 * s) + stick(k, x, base - 84 * s, base - 106 * s, PAL.dark, 2.4) + k.P(`M${x},${base - 106 * s} l${16 * s},${5 * s} l${-16 * s},${5 * s}Z`, PAL.red2);
const bucket = (k, x, base, s = 1, c = PAL.red2) => k.P(`M${x - 16 * s},${base - 30 * s} h${32 * s} l${-4 * s},${30 * s} h${-24 * s}Z`, c) + k.line(`M${x - 16 * s},${base - 30 * s} q${16 * s},${-20 * s} ${32 * s},0`, PAL.dark, 2);
const shovel = (k, x, y, s = 1, rot = 0, c = PAL.blue2) => k.g(`rotate(${rot} ${x} ${y})`, stick(k, x, y, y + 60 * s, PAL.wood, 5 * s) + k.P(`M${x - 12 * s},${y + 58 * s} h${24 * s} v${16 * s} q0,${12 * s} ${-12 * s},${16 * s} q${-12 * s},${-4 * s} ${-12 * s},${-16 * s}Z`, c));
const rake = (k, x1, y1, x2, y2) => k.L(`M${x1},${y1} L${x2},${y2}`, PAL.wood, 5) + k.R(x2 - 26, y2, 52, 7, PAL.grayD, 2) + k.D([...Array(7)].map((_, i) => `<path d="M${x2 - 24 + i * 8},${y2 + 6} v10" stroke="${PAL.grayD}" stroke-width="3"/>`).join(""));
const wateringCan = (k, x, y, s = 1, dir = 1) => dir < 0 ? k.g(`translate(${2 * x} 0) scale(-1 1)`, wateringCan(k, x, y, s)) : k.R(x - 20 * s, y - 30 * s, 40 * s, 30 * s, PAL.teal, 6) + k.L(`M${x + 18 * s},${y - 10 * s} L${x + 40 * s},${y - 34 * s}`, PAL.teal, 6 * s) + k.L(`M${x - 14 * s},${y - 30 * s} q${14 * s},${-18 * s} ${28 * s},0`, PAL.teal, 4 * s);
const pot = (k, x, base, s = 1, c = PAL.red) => k.P(`M${x - 22 * s},${base - 34 * s} h${44 * s} l${-6 * s},${34 * s} h${-32 * s}Z`, c) + k.R(x - 25 * s, base - 38 * s, 50 * s, 9 * s, c, 2);
const blanket = (k, x, y, w = 170, c = PAL.red2) => k.P(`M${x},${y} L${x + w},${y} L${x + w + 20},${y + 34} L${x - 20},${y + 34}Z`, c) + k.D([1, 2, 3].map(i => `<path d="M${x + i * w / 4},${y} l${(i - 2) * 10},34" stroke="${PAL.white}" stroke-width="4" opacity=".7"/>`).join(""));
const basket = (k, x, base) => k.L(`M${x - 18},${base - 26} q18,-30 36,0`, PAL.brown, 4) + k.P(`M${x - 26},${base - 28} h52 l-6,28 h-40Z`, PAL.tan) + k.line(`M${x - 22},${base - 18} h44 M${x - 20},${base - 9} h40`, PAL.brown, 2);
const cake = (k, x, base) => k.R(x - 46, base - 40, 92, 40, PAL.rose, 6) + k.R(x - 46, base - 46, 92, 12, PAL.white, 6) + k.E(x, base, 56, 8, PAL.white) + [-26, -9, 9, 26].map(d => k.R(x + d - 3, base - 70, 6, 24, [PAL.blue2, PAL.gold, PAL.teal, PAL.purple][(d + 26) % 4], 2)).join("");
const flame = (k, x, y, s = 1) => k.P(`M${x},${y - 12 * s} q${7 * s},${8 * s} 0,${12 * s} q${-7 * s},${-4 * s} 0,${-12 * s}Z`, PAL.orange);
const easel = (k, x, base) => k.L(`M${x - 40},${base} L${x - 10},${base - 170} M${x + 40},${base} L${x + 10},${base - 170} M${x},${base - 150} L${x},${base}`, PAL.wood, 6) + k.R(x - 54, base - 160, 108, 84, PAL.white, 2) + k.R(x - 58, base - 80, 116, 8, PAL.woodL, 2);
const shirt = (k, x, y, c = PAL.blue2) => k.P(`M${x - 14},${y} l-14,10 l6,10 l8,-4 v28 h40 v-28 l8,4 l6,-10 l-14,-10 q-6,6 -18,6 q-12,0 -18,-6Z`, c);
const clothesline = (k, x1, x2, y) => k.R(x1 - 4, y, 8, F - y, PAL.wood, 2) + k.R(x2 - 4, y, 8, F - y, PAL.wood, 2) + k.line(`M${x1},${y + 4} Q${(x1 + x2) / 2},${y + 14} ${x2},${y + 4}`, PAL.dark, 2);
const peg = (k, x, y) => k.R(x - 2, y - 6, 4, 10, PAL.woodL, 1);
const shoe = (k, x, y, rot = 0, c = PAL.blue) => k.g(`rotate(${rot} ${x} ${y})`, k.P(`M${x - 18},${y} v-16 h12 q4,8 14,8 q10,2 10,8Z`, c) + k.R(x - 20, y - 2, 40, 5, PAL.white, 2));
const skis = (k, x, y, w = 110) => k.L(`M${x - w / 2},${y} H${x + w / 2} q8,0 10,-8`, PAL.red2, 6) + k.L(`M${x - w / 2 + 10},${y + 8} H${x + w / 2 + 10} q8,0 10,-8`, PAL.red2, 6);
const pole = (k, x1, y1, x2, y2) => k.L(`M${x1},${y1} L${x2},${y2}`, PAL.dark, 3) + k.C(x2, y2 - 3, 4, PAL.dark);
const snowman = (k, x, base, s = 1) => k.C(x, base - 30 * s, 32 * s, PAL.white) + k.C(x, base - 82 * s, 24 * s, PAL.white) + k.R(x - 20 * s, base - 116 * s, 40 * s, 8 * s, PAL.ink, 2) + k.R(x - 13 * s, base - 140 * s, 26 * s, 26 * s, PAL.ink, 3)
  + k.P(`M${x},${base - 84 * s} l${18 * s},${4 * s} l${-18 * s},${3 * s}Z`, PAL.orange) + k.R(x - 22 * s, base - 64 * s, 44 * s, 9 * s, PAL.red2, 4) + k.L(`M${x - 24 * s},${base - 60 * s} l${-30 * s},${-24 * s} M${x + 24 * s},${base - 60 * s} l${30 * s},${-26 * s}`, PAL.trunk, 4 * s)
  + k.D(`<circle cx="${x - 8 * s}" cy="${base - 90 * s}" r="${2.6 * s}" fill="${PAL.ink}"/><circle cx="${x + 8 * s}" cy="${base - 90 * s}" r="${2.6 * s}" fill="${PAL.ink}"/>` + [0, 1, 2].map(i => `<circle cx="${x}" cy="${base - (44 - i * 14) * s}" r="${3 * s}" fill="${PAL.ink}"/>`).join(""));
const bigWindow = (k, x, y, w, h, inner, view = CFG.sky.grey) => k.R(x - 8, y - 8, w + 16, h + 16, PAL.paper, 4) + k.R(x, y, w, h, view, 0) + inner + k.D(`<path d="M${x + w / 2},${y} V${y + h} M${x},${y + h / 2} H${x + w}" stroke="${PAL.paper}" stroke-width="6"/>`) + k.R(x - 14, y + h + 4, w + 28, 10, PAL.woodL, 3);
const doorMat = (k, x, y) => k.R(x - 40, y - 4, 80, 10, PAL.brown, 3);
const arrowDown = (k, x, y, c = PAL.blue) => k.P(`M${x - 8},${y - 34} h16 v20 h10 l-18,22 l-18,-22 h10Z`, c);
const fence = (k, x0, x1, base, c = PAL.paper) => { let s = k.R(x0, base - 36, x1 - x0, 7, c, 2) + k.R(x0, base - 20, x1 - x0, 7, c, 2); for (let x = x0 + 4; x < x1; x += 26) s += k.R(x, base - 46, 10, 46, c, 2); return s; };
const sofa = (k, x, y, w) => k.sofa(x, y, w, PAL.teal);
const board = (k, x, y) => k.R(x - 30, y - 6, 60, 8, PAL.paper, 2) + k.D(`<rect x="${x - 26}" y="${y - 5}" width="52" height="5" fill="${PAL.red2}" opacity=".6"/>`);

export default {
  // ---------- el sol ----------
  sol_1: (k) => ({
    bg: sky(k, { sky: CFG.sky.dawn }) + pine(k, 30, 268, .55) + pine(k, 272, 266, .5),
    subj: sun(k, 150, 116, 38) + mountain(k, 150, 236, 300, 112, PAL.blue, PAL.white, .22) + mountain(k, 56, 236, 140, 70, PAL.purple, false) + mountain(k, 250, 236, 150, 64, PAL.lilac, false),
  }),
  sol_2: (k) => ({
    bg: room(k, { wall: PAL.wall }) + k.plant(268, 236, .8) + k.frame(200, 50),
    subj: bigWindow(k, 30, 40, 100, 90, sun(k, 64, 74, 18) + k.flat(`<rect x="30" y="112" width="100" height="18" fill="${PAL.grass}"/>`), CFG.sky.day)
      + k.D(`<path d="M30,148 L130,148 L250,262 L90,262Z" fill="${PAL.sun}" opacity=".55"/>`) + k.E(170, 240, 76, 14, PAL.red) + sleepCat(k, 176, 240, 1.1),
  }),
  // ---------- la lluvia ----------
  lluvia_1: (k) => ({
    bg: city(k, { sky: CFG.sky.grey }),
    subj: darkCloud(k, 70, 50, 1.1) + darkCloud(k, 200, 40, 1.3) + darkCloud(k, 140, 70, .9) + rain(k, 20, 80, 290, 240, { n: 46, seed: 11 }) + puddle(k, 90, 256, 70) + puddle(k, 220, 266, 60),
  }),
  lluvia_2: (k) => ({
    bg: room(k, { wall: PAL.wall3 }) + k.lamp(262, 236),
    subj: bigWindow(k, 50, 30, 200, 120, darkCloud(k, 100, 56, .7) + darkCloud(k, 200, 50, .8) + rain(k, 60, 70, 245, 148, { n: 34, seed: 4, len: 12 }))
      + k.person({ x: 150, y: 250, s: 1, face: "back", hair: "long", hc: PAL.hair.black, top: PAL.purple, arms: ["hold", "hold"] }) + k.cup(228, 158, PAL.gold),
  }),
  // ---------- llover ----------
  llover_1: (k) => ({
    bg: k.bg.park({ sky: CFG.sky.grey, sun: false, trees: false }),
    subj: darkCloud(k, 80, 50, 1.2) + darkCloud(k, 220, 46, 1.3) + rain(k, 10, 74, 296, 250, { n: 60, seed: 21 }) + tree(k, 54, 222, .8) + bench(k, 130, 230, 110) + puddle(k, 200, 262, 80) + puddle(k, 70, 270, 56),
  }),
  llover_2: (k) => ({
    bg: sky(k) + k.C(60, 60, 22, PAL.sun) + tree(k, 40, 214, .6) + house(k, 262, 214, 56, PAL.yellow),
    subj: darkCloud(k, 200, 54, 1.4) + darkCloud(k, 250, 84, .9) + drop(k, 190, 100, .9) + drop(k, 220, 112, .9)
      + k.person({ x: 120, y: 244, top: PAL.teal, arms: ["down", "point"], mood: "wow", hair: "short" }) + closedUmbrella(k, 92, 178, 1, PAL.blue2, 8),
  }),
  // ---------- la nieve ----------
  nieve_1: (k) => {
    const a = { x: 70, y: 262, age: "kid", top: PAL.red2, arms: ["down", "up"], hair: "kid", hc: PAL.hair.blond }, b = { x: 238, y: 262, age: "kid", top: PAL.blue2, arms: ["out", "down"], hair: "short", hc: PAL.hair.black, skin: PAL.skin[2] };
    return {
      bg: snowy(k) + snowPine(k, 26, 226, .5) + snowPine(k, 284, 220, .45),
      subj: snowman(k, 152, 256, .9) + k.person(a) + scarf(k, a, PAL.gold) + beanie(k, a, PAL.teal) + k.C(...hand(a, 1), 8, PAL.white) + k.person(b) + scarf(k, b) + beanie(k, b, PAL.red2) + k.C(98, 100, 7, PAL.white) + flakes(k, 10, 10, 290, 150, { n: 18 }),
    };
  },
  nieve_2: (k) => ({
    bg: sky(k) + house(k, 54, 240, 56, PAL.red),
    subj: mountain(k, 170, 214, 260, 170, PAL.blue, PAL.white, .5) + mountain(k, 70, 214, 150, 100, PAL.lilac, PAL.white, .4) + flakes(k, 60, 30, 260, 140, { n: 16, seed: 9 }) + pine(k, 214, 232, .5) + pine(k, 246, 234, .6) + pine(k, 120, 232, .45),
  }),
  // ---------- el viento ----------
  viento_1: (k) => ({
    bg: sky(k, { sky: CFG.sky.grey }) + house(k, 262, 214, 50, PAL.yellow),
    subj: tree(k, 90, 236, 1, "green", 16) + tree(k, 190, 236, .8, "green", 18) + wind(k, 10, 70, 70) + wind(k, 120, 120, 60) + wind(k, 30, 170, 50) + leaf(k, 250, 80, .8, 40, PAL.leaf) + leaf(k, 270, 130, .7, 80, PAL.leafD) + leaf(k, 230, 160, .7, 10, PAL.leaf),
  }),
  viento_2: (k) => {
    const o = { x: 120, y: 244, top: PAL.orange, arms: ["down", "up"], mood: "wow", hair: "bald", hc: PAL.hair.brown };
    return { bg: k.bg.park({ sun: false }), subj: k.person(o) + hat(k, 230, 76, 1, 30) + wind(k, 10, 110, 50) + wind(k, 160, 140, 40) + k.line("M180,104 q20,-30 30,-20", PAL.white, 3) };
  },
  // ---------- la nube ----------
  nube_1: (k) => ({
    bg: sky(k, { sky: CFG.sky.deep }) + tree(k, 40, 214, .6) + house(k, 262, 216, 50, PAL.yellow),
    subj: cloud(k, 150, 80, 1.8) + k.person({ x: 150, y: 250, s: .8, top: PAL.red2, arms: ["down", "point"], hair: "pony", hc: PAL.hair.red }),
  }),
  nube_2: (k) => ({
    bg: beach(k, { sun: false }) + parasol(k, 60, 266, .7) + towel(k, 190, 262, 80),
    subj: sun(k, 172, 82, 34) + cloud(k, 132, 102, 1.8),
  }),
  // ---------- el calor ----------
  calor_1: (k) => {
    const o = { x: 140, y: 248, top: PAL.white, arms: ["head", "down"], mood: "tired", hair: "short", hc: PAL.hair.black, skin: PAL.skin[1] };
    return { bg: city(k, { sky: PAL.yellow }), subj: sun(k, 236, 58, 30) + k.person(o) + sweat(k, 168, 112) + sweat(k, 108, 130, .9) + heat(k, 40, 226) + heat(k, 210, 226) };
  },
  calor_2: (k) => ({
    bg: sky(k, { sky: PAL.yellow }) + house(k, 254, 214, 60, PAL.wall2) + fence(k, 0, 200, 222),
    subj: sun(k, 70, 56, 28) + sideDog(k, 170, 244, 1.1, PAL.tan, true) + k.R(80, 226, 56, 18, PAL.blue2, 6) + k.flat(`<ellipse cx="108" cy="228" rx="24" ry="4" fill="${PAL.blueL}"/>`) + k.E(104, 214, 7, 5, PAL.pink) + sweat(k, 150, 150) + heat(k, 200, 140),
  }),
  // ---------- el cielo ----------
  cielo_1: (k) => ({
    bg: sky(k, { sky: CFG.sky.deep }) + tree(k, 40, 214, .6),
    subj: sun(k, 220, 70, 30) + k.bird(80, 70, 1, PAL.white) + k.bird(120, 100, .8, PAL.white) + k.person({ x: 150, y: 250, top: PAL.gold, arms: ["up", "up"], mood: "laugh", hair: "curly", hc: PAL.hair.black, skin: PAL.skin[3] }),
  }),
  cielo_2: (k) => ({
    bg: city(k, { sky: CFG.sky.storm }),
    subj: darkCloud(k, 60, 50, 1.2) + darkCloud(k, 160, 34, 1.4) + darkCloud(k, 250, 60, 1.1) + k.person({ x: 150, y: 256, top: PAL.blue, arms: ["down", "down"], mood: "sad", hair: "short" }),
  }),
  // ---------- el mar ----------
  mar_1: (k) => ({
    bg: beach(k) + k.bird(60, 70, .7, PAL.white) + k.bird(90, 56, .6, PAL.white),
    subj: sea(k, 150, 226) + sailboat(k, 150, 190, 1.1) + k.line("M120,204 h60 M136,212 h28", PAL.blueL, 3),
  }),
  mar_2: (k) => ({
    bg: beach(k) + towel(k, 30, 262, 80, PAL.gold),
    subj: sea(k, 120, 226, false) + k.line("M10,140 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0", PAL.blueL, 3)
      + k.L("M118,176 q-20,-40 10,-56", PAL.skin[2], 11) + k.C(128, 120, 7, PAL.skin[2]) + k.head({ x: 158, y: 172, r: 22, skin: PAL.skin[2], hair: "short", hc: PAL.hair.black, mood: "laugh", hat: "cap" })
      + k.E(158, 194, 40, 8, PAL.blueL) + k.line("M188,182 q10,-6 20,0 M196,192 q10,-6 20,0", PAL.white, 3) + k.C(240, 150, 14, PAL.red2) + k.D(`<path d="M226,150 h28 M240,136 v28" stroke="${PAL.white}" stroke-width="5"/>`),
  }),
  // ---------- el río ----------
  rio_1: (k) => ({
    bg: sky(k) + mountain(k, 150, 206, 220, 80, PAL.lilac, false),
    subj: river(k, "M150,196 C120,216 210,230 160,256 S90,284 120,310", 34) + house(k, 70, 230, 62, PAL.red) + house(k, 240, 226, 58, PAL.yellow, PAL.red2) + house(k, 40, 280, 50, PAL.wall2) + k.R(130, 226, 90, 10, PAL.woodL, 3) + k.L("M136,226 q39,-22 78,0", PAL.wood, 3) + k.D(`<path d="M146,226 v-8 M162,226 v-12 M178,226 v-13 M194,226 v-11 M208,226 v-6" stroke="${PAL.wood}" stroke-width="2"/>`),
  }),
  rio_2: (k) => {
    const o = { x: 92, y: 226, top: PAL.green, arms: ["down", "front"], hair: "bald", hc: PAL.hair.gray, beard: true, glasses: true, mood: "happy" };
    const [hx, hy] = hand(o, 1);
    return {
      bg: sky(k) + tree(k, 30, 206, .6) + pine(k, 270, 196, .5),
      subj: k.R(-5, 238, 310, 70, CFG.water, 0) + k.line("M150,262 h40 M40,280 h50 M220,286 h50", PAL.blueL, 3) + k.person(o) + bucket(k, 40, 232, 1, PAL.blue2) + k.fish(40, 200, .5, PAL.orange)
        + k.L(`M${hx},${hy} L${250},${110}`, PAL.wood, 4) + k.line(`M250,110 Q262,190 236,256`, PAL.ink, 1.4) + k.C(236, 256, 5, PAL.red2) + k.fish(206, 282, .7, PAL.gold),
    };
  },
  // ---------- la montaña ----------
  montana_1: (k) => ({
    bg: sky(k) + sun(k, 260, 46, 20),
    subj: mountain(k, 150, 250, 320, 200, PAL.leafD, PAL.white, .2) + k.line("M70,250 L130,200 L100,160 L150,110 L130,84", PAL.tan, 4) + stick(k, 150, 50, 26, PAL.dark, 3) + k.P("M150,26 l20,6 l-20,6Z", PAL.red2)
      + k.person({ x: 104, y: 166, s: .45, top: PAL.red2, arms: ["down", "up"], legs: "walk" }) + backpack(k, { x: 104, y: 166, s: .45 }) + k.person({ x: 138, y: 210, s: .45, top: PAL.blue2, legs: "walk", hair: "pony" }) + backpack(k, { x: 138, y: 210, s: .45 }, PAL.gold),
  }),
  montana_2: (k) => ({
    bg: sky(k, { y: 216 }) + k.C(60, 60, 20, PAL.sun),
    subj: mountain(k, 170, 222, 300, 180, PAL.blue, PAL.white, .32) + house(k, 110, 244, 80, PAL.red) + tree(k, 220, 246, .55) + k.plant(170, 248, .6),
  }),
  // ---------- la playa ----------
  playa_1: (k) => {
    const a = { x: 110, y: 256, top: PAL.teal, arms: ["down", "hold"], hair: "long", hc: PAL.hair.brown, hat: "sun" }, b = { x: 200, y: 262, age: "kid", top: PAL.gold, arms: ["hold", "down"], hair: "kid", hc: PAL.hair.brown };
    return { bg: beach(k), subj: parasol(k, 54, 258, .7) + k.person(a) + k.person(b) + k.ball(...hand(b, 0).map((v, i) => v - (i ? 10 : 6)), 16, PAL.red2) + bucket(k, 136, 190, .8) };
  },
  playa_2: (k) => ({
    bg: beach(k) + parasol(k, 266, 230, .6),
    subj: castle(k, 160, 250, 1.1) + sitter(k, { x: 62, y: 266, s: .85, top: PAL.red2, hair: "short", hc: PAL.hair.black, skin: PAL.skin[3], hands: [[40, 240], [98, 218]] }) + shovel(k, 98, 218, .7, -40) + bucket(k, 240, 262, 1, PAL.gold),
  }),
  // ---------- el árbol ----------
  arbol_1: (k) => ({
    bg: k.bg.park({ trees: false }),
    subj: tree(k, 150, 250, 1.4) + k.R(150, 132, 70, 7, PAL.trunk, 3) + k.bird(206, 120, 1.3, PAL.red2),
  }),
  arbol_2: (k) => ({
    bg: k.bg.park({ trees: false }),
    subj: tree(k, 110, 246, 1.5) + sitter(k, { x: 196, y: 252, top: PAL.red2, hair: "bun", hc: PAL.hair.brown, glasses: true, hands: [[176, 196], [216, 196]] })
      + k.P("M160,200 L196,206 L232,200 L232,176 L196,182 L160,176Z", PAL.white) + k.D(`<path d="M196,182 V206 M166,184 l22,4 M166,192 l22,4 M226,184 l-22,4 M226,192 l-22,4" stroke="${PAL.grayD}" stroke-width="1.4"/><path d="M160,200 L196,206 L232,200" stroke="${PAL.blue}" stroke-width="4" fill="none"/>`),
  }),
  // ---------- la flor ----------
  flor_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + fence(k, 0, 300, 214),
    subj: pot(k, 150, 252, 1.3) + flower(k, 150, 206, 2.2, PAL.red2, 50) + tulip(k, 50, 260, 1, PAL.gold) + tulip(k, 250, 260, 1, PAL.lilac) + butterfly(k, 232, 86, 1.1),
  }),
  flor_2: (k) => {
    const kid = { x: 96, y: 250, age: "kid", top: PAL.gold, arms: ["down", "out"], hair: "kid", hc: PAL.hair.black, skin: PAL.skin[2] }, mom = { x: 214, y: 250, top: PAL.purple, arms: ["out", "down"], hair: "long", hc: PAL.hair.black, skin: PAL.skin[2], mood: "laugh", dress: true };
    const [hx, hy] = hand(kid, 1);
    return { bg: k.bg.living(), subj: k.person(mom) + k.person(kid) + k.g(`rotate(50 ${hx} ${hy})`, flower(k, hx, hy + 6, .8, PAL.red2, 50)) + heart(k, 156, 66, 1) };
  },
  // ---------- el bosque ----------
  bosque_1: (k) => ({
    bg: sky(k, { sky: CFG.sky.day }),
    subj: pine(k, 40, 210, 1) + tree(k, 100, 206, .9) + pine(k, 160, 204, 1.2) + tree(k, 232, 210, .9, "green") + pine(k, 280, 212, 1) + pine(k, 70, 246, 1.1) + tree(k, 140, 250, .8) + pine(k, 210, 252, 1.2) + pine(k, 262, 256, .9)
      + k.E(30, 262, 9, 6, PAL.red2) + k.R(28, 262, 4, 8, PAL.cream, 1),
  }),
  bosque_2: (k) => ({
    bg: sky(k, { g1: PAL.leafD }) + pine(k, 20, 200, .9) + pine(k, 66, 196, 1) + pine(k, 236, 196, 1) + pine(k, 284, 200, .9) + tree(k, 150, 186, .7),
    subj: k.P("M120,300 C130,270 150,250 160,226 L190,226 C200,250 220,270 240,300Z", PAL.tan) + k.person({ x: 120, y: 250, top: PAL.red2, legs: "walk", arms: ["down", "hold"], hair: "short", hc: PAL.hair.black }) + k.person({ x: 186, y: 250, top: PAL.blue2, legs: "walk", hair: "pony", hc: PAL.hair.blond }) + k.dog(250, 268, .5, PAL.brown) + k.line("M132,176 Q190,240 240,236", PAL.red2, 2) + pine(k, 32, 282, 1) + pine(k, 280, 286, .8),
  }),
  // ---------- la estación ----------
  estacion_1: (k) => {
    const cell = (x, y, skyc, inner, ground = PAL.grass) => k.R(x, y, 128, 128, skyc, 8) + k.flat(`<rect x="${x}" y="${y + 100}" width="128" height="28" rx="0" fill="${ground}"/>`) + inner;
    return {
      bg: `<rect width="300" height="300" fill="${PAL.paper}"/>`,
      subj: cell(16, 16, CFG.sky.day, tree(k, 80, 116, .7, "blossom") + tulip(k, 34, 138, .6, PAL.pink) + tulip(k, 124, 138, .6, PAL.gold))
        + cell(156, 16, PAL.sun, sun(k, 250, 46, 14) + tree(k, 206, 116, .7, "green"))
        + cell(16, 156, PAL.wall2, tree(k, 80, 256, .7, "autumn") + leaf(k, 118, 210, .6, 30) + leaf(k, 40, 230, .6, -40, PAL.red) + leaf(k, 112, 262, .6, 70, PAL.gold), PAL.tan)
        + cell(156, 156, CFG.sky.grey, tree(k, 220, 256, .7, "snow") + flakes(k, 166, 166, 276, 240, { n: 12, r: 2.4 }), PAL.white),
    };
  },
  estacion_2: (k) => {
    const o = { x: 150, y: 250, top: PAL.orange, arms: ["up", "up"], mood: "laugh", hair: "long", hc: PAL.hair.red };
    return {
      bg: sky(k, { g1: PAL.tan, g2: PAL.brown }) + tree(k, 40, 214, .7, "autumn") + tree(k, 266, 214, .6, "autumn"),
      subj: k.person(o) + scarf(k, o, PAL.gold) + leaf(k, 90, 60, 1, 30) + leaf(k, 200, 50, 1.1, -30, PAL.red) + leaf(k, 230, 120, .9, 60, PAL.gold) + leaf(k, 70, 130, .9, -60, PAL.red) + leaf(k, 150, 30, .9, 10, PAL.gold) + heart(k, 236, 186, 1.1) + leaf(k, 90, 248, .9, 80, PAL.orange) + leaf(k, 210, 252, .9, -70, PAL.red),
    };
  },
  // ---------- el verano ----------
  verano_1: (k) => {
    const a = { x: 100, y: 254, age: "kid", top: PAL.teal, arms: ["down", "out"], hair: "kid", hc: PAL.hair.brown, hat: "sun" }, b = { x: 206, y: 254, age: "kid", top: PAL.pink, arms: ["down", "out"], hair: "pony", hc: PAL.hair.black, skin: PAL.skin[3] };
    return { bg: beach(k, { sun: false }) + parasol(k, 270, 250, .55), subj: sun(k, 150, 60, 28) + k.person(a) + icecream(k, hand(a, 1)[0] + 2, hand(a, 1)[1] - 6) + k.person(b) + icecream(k, hand(b, 1)[0] + 2, hand(b, 1)[1] - 6) + sunglasses(k, b) };
  },
  verano_2: (k) => ({
    bg: sky(k) + sun(k, 250, 50, 22) + tree(k, 30, 206, .6) + parasol(k, 270, 236, .6),
    subj: k.R(30, 180, 240, 76, PAL.white, 10) + k.R(40, 188, 220, 60, PAL.blueL, 6) + k.line("M60,206 q15,-6 30,0 t30,0 M160,226 q15,-6 30,0 t30,0", PAL.white, 3)
      + k.head({ x: 110, y: 214, r: 20, skin: PAL.skin[1], hair: "short", hc: PAL.hair.brown, mood: "laugh" }) + k.E(110, 232, 36, 8, PAL.blue2) + k.C(80, 216, 6, PAL.skin[1]) + k.C(140, 216, 6, PAL.skin[1])
      + k.C(200, 214, 18, PAL.red2) + k.C(200, 214, 9, PAL.blueL) + k.head({ x: 200, y: 206, r: 16, skin: PAL.skin[3], hair: "pony", hc: PAL.hair.black, mood: "happy" }) + k.L("M244,180 V140 M262,180 V140 M244,150 H262 M244,164 H262", PAL.grayD, 4),
  }),
  // ---------- el invierno ----------
  invierno_1: (k) => {
    const o = { x: 140, y: 252, top: PAL.blue, arms: ["hip", "wave"], mood: "happy", hair: "short", hc: PAL.hair.brown };
    return { bg: snowy(k) + snowPine(k, 270, 224, .6) + house(k, 40, 226, 54, PAL.red, PAL.brownD, { snow: true }), subj: k.person(o) + coatButtons(k, o) + scarf(k, o, PAL.red2) + beanie(k, o, PAL.red2) + snowman(k, 230, 262, .6) + flakes(k, 10, 10, 290, 170, { n: 22, seed: 3 }) };
  },
  invierno_2: (k) => {
    const o = { x: 150, y: 210, top: PAL.red2, arms: ["front", "front"], mood: "laugh", hair: "short", hc: PAL.hair.blond, legs: "run" };
    return {
      bg: sky(k, { sky: CFG.sky.day, hills: false }) + mountain(k, 70, 170, 200, 130, PAL.lilac, PAL.white, .4) + mountain(k, 240, 170, 220, 110, PAL.blue, PAL.white, .4),
      subj: k.P("M-10,140 L310,250 L310,310 L-10,310Z", PAL.white) + snowPine(k, 40, 196, .6) + snowPine(k, 266, 290, .6) + k.g("rotate(20 150 210)", k.person(o) + beanie(k, o, PAL.gold) + skis(k, 150, 212, 120) + pole(k, 110, 130, 90, 210) + pole(k, 190, 130, 210, 210)),
    };
  },
  // ---------- la primavera ----------
  primavera_1: (k) => {
    const cs = [PAL.red2, PAL.gold, PAL.pink, PAL.purple, PAL.orange, PAL.white];
    let f = ""; [[30, 262], [70, 244], [110, 270], [150, 250], [190, 268], [230, 246], [270, 264], [50, 286], [130, 292], [210, 290], [260, 296]].forEach(([x, y], i) => { f += i % 2 ? tulip(k, x, y, .9, cs[i % 6]) : flower(k, x, y, .7, cs[i % 6], 50); });
    return { bg: sky(k) + sun(k, 250, 50, 20), subj: tree(k, 80, 214, .9, "blossom") + tree(k, 210, 208, .8, "blossom") + f + butterfly(k, 150, 120, 1.1) + butterfly(k, 260, 150, .8, PAL.orange) };
  },
  primavera_2: (k) => ({
    bg: sky(k) + tulip(k, 40, 262, 1, PAL.pink) + tulip(k, 260, 262, 1, PAL.gold) + flower(k, 70, 274, .7, PAL.purple),
    subj: tree(k, 150, 252, 1.4, "blossom") + k.bird(110, 108, 1.1, PAL.blue2) + k.bird(190, 120, 1.1, PAL.gold) + k.bird(150, 70, 1, PAL.red2) + note(k, 88, 76) + note(k, 222, 92) + note(k, 176, 46) + note(k, 120, 38),
  }),
  // ---------- el otoño ----------
  otono_1: (k) => {
    let l = ""; [[80, 140, 30], [210, 120, -40], [60, 196, 70], [240, 186, 10], [180, 220, -60], [120, 200, 40]].forEach(([x, y, r], i) => { l += leaf(k, x, y, 1, r, [PAL.orange, PAL.red, PAL.gold][i % 3]); });
    return { bg: sky(k, { g1: PAL.tan, g2: PAL.woodLL }), subj: tree(k, 150, 236, 1.3, "autumn") + l + k.P("M90,262 q60,-30 120,0Z", PAL.orange) + leaf(k, 120, 254, .9, 80, PAL.red) + leaf(k, 180, 252, .9, -60, PAL.gold) };
  },
  otono_2: (k) => {
    const o = { x: 110, y: 250, top: PAL.green, arms: ["front", "front"], hair: "curly", hc: PAL.hair.brown, skin: PAL.skin[2] };
    return {
      bg: sky(k, { g1: PAL.tan, g2: PAL.woodLL }) + tree(k, 50, 210, .8, "autumn") + tree(k, 268, 210, .7, "autumn") + bench(k, 190, 214, 70),
      subj: k.P("M170,274 q40,-50 90,0Z", PAL.orange) + leaf(k, 196, 252, .9, 30, PAL.red) + leaf(k, 230, 256, .9, -40, PAL.gold) + leaf(k, 212, 236, .9, 80, PAL.red) + k.person(o) + rake(k, 130, 150, 176, 262) + leaf(k, 150, 280, .8, 20, PAL.gold) + leaf(k, 60, 270, .8, -30, PAL.red),
    };
  },
  // ---------- hace buen tiempo ----------
  hace_buen_tiempo_1: (k) => ({
    bg: k.bg.park({ trees: false, sun: false }) + tree(k, 40, 210, .7) + tree(k, 270, 206, .6),
    subj: sun(k, 150, 56, 30) + blanket(k, 60, 226, 180) + sitter(k, { x: 100, y: 252, top: PAL.teal, hair: "long", hc: PAL.hair.blond, mood: "laugh", hands: [[70, 228], [140, 150]] }) + sitter(k, { x: 214, y: 252, top: PAL.gold, hair: "short", hc: PAL.hair.black, skin: PAL.skin[3] }) + basket(k, 156, 258) + k.food.apple(250, 262, .4),
  }),
  hace_buen_tiempo_2: (k) => {
    const a = { x: 110, y: 254, top: PAL.red2, legs: "walk", arms: ["down", "hold"], hair: "short", hc: PAL.hair.brown, mood: "laugh" }, b = { x: 176, y: 254, top: PAL.gold, legs: "walk", arms: ["hold", "down"], hair: "long", hc: PAL.hair.red, dress: true };
    return { bg: k.bg.street(), subj: k.person(a) + sunglasses(k, a) + k.person(b) + sunglasses(k, b) + k.dog(250, 266, .42, PAL.tan) };
  },
  // ---------- hace mal tiempo ----------
  hace_mal_tiempo_1: (k) => ({
    bg: room(k, { wall: PAL.wallBlue }) + k.lamp(276, 236),
    subj: bigWindow(k, 40, 20, 220, 110, darkCloud(k, 100, 46, .7) + darkCloud(k, 200, 44, .8) + bolt(k, 160, 56, .7) + rain(k, 50, 60, 255, 128, { n: 30, seed: 8, len: 10 }), CFG.sky.storm)
      + sofa(k, 40, 252, 220) + k.person({ x: 110, y: 230, s: .8, age: "kid", legs: "sit", top: PAL.red2, mood: "sad", hair: "kid", hc: PAL.hair.brown }) + k.person({ x: 190, y: 230, s: .8, age: "kid", legs: "sit", top: PAL.gold, mood: "sad", hair: "pony", hc: PAL.hair.black, skin: PAL.skin[2] }),
  }),
  hace_mal_tiempo_2: (k) => ({
    bg: `<rect width="300" height="300" fill="${CFG.sky.storm}"/>`,
    subj: darkCloud(k, 70, 40, 1.3) + darkCloud(k, 220, 50, 1.3) + bolt(k, 236, 70, 1) + rain(k, 10, 70, 290, 190, { n: 30, seed: 6 })
      + k.R(-5, 170, 310, 140, PAL.blue, 0) + k.g("rotate(-18 140 196)", sailboat(k, 140, 196, 1)) + bigWave(k, 60, 240, 1.2) + bigWave(k, 240, 250, 1.1) + bigWave(k, 150, 300, 1.2),
  }),
  // ---------- hace calor ----------
  hace_calor_1: (k) => {
    const o = { x: 140, y: 250, top: PAL.pink, arms: ["down", "out"], mood: "happy", hair: "bun", hc: PAL.hair.black, skin: PAL.skin[2] };
    const [hx, hy] = hand(o, 1);
    return { bg: k.bg.park({ sky: PAL.yellow, sun: false }), subj: sun(k, 236, 58, 30) + k.person(o) + glass(k, hx + 2, hy + 14, 1.3) + sweat(k, 118, 116) + heat(k, 40, 196) };
  },
  hace_calor_2: (k) => {
    const o = { x: 110, y: 250, top: PAL.white, arms: ["down", "front"], legs: "sit", mood: "tired", hair: "short", glasses: true, hc: PAL.hair.brown };
    return {
      bg: `<rect width="300" height="300" fill="${PAL.wall3}"/><rect y="236" width="300" height="64" fill="${PAL.tile}"/>` + k.window(206, 30, 74, 60, PAL.yellow) + k.plant(270, 236, .7) + k.frame(30, 40),
      subj: k.chair(80, 250, PAL.dark) + k.person(o) + desk(k, 140, 250, 140) + laptop(k, 230, 170) + fan(k, 172, 170, .7) + sweat(k, 136, 108) + k.cup(268, 170, PAL.red2) + k.D(`<path d="M190,102 q10,-8 20,0 M196,118 q10,-8 20,0" stroke="${PAL.blue2}" stroke-width="2.4" fill="none"/>`),
    };
  },
  // ---------- hace frío ----------
  hace_frio_1: (k) => {
    const o = { x: 150, y: 254, top: PAL.blue, arms: ["hold", "hold"], mood: "sad", hair: "bald", hc: PAL.hair.black, skin: PAL.skin[1] };
    const [x, y] = headPos(o);
    return { bg: city(k, { sky: CFG.sky.grey }), subj: k.person(o) + coatButtons(k, o) + scarf(k, o, PAL.gray) + beanie(k, o, PAL.blue2) + breath(k, x + 18, y + 14) + shiver(k, 150, 150, 40) + flake(k, 60, 70, 12) + flake(k, 250, 60, 10) + flake(k, 230, 120, 8) };
  },
  hace_frio_2: (k) => {
    const o = { x: 110, y: 236, top: PAL.purple, arms: ["down", "front"], legs: "sit", mood: "happy", hair: "long", hc: PAL.hair.brown };
    return {
      bg: room(k, { wall: PAL.wallBlue }) + k.lamp(276, 236),
      subj: bigWindow(k, 170, 26, 100, 80, flakes(k, 176, 32, 264, 100, { n: 12, r: 2.6 }) + k.flat(`<rect x="170" y="90" width="100" height="16" fill="${PAL.white}"/>`), PAL.grayL)
        + k.person(o) + scarf(k, o, PAL.gold) + k.table(40, 196, 220, 40) + bowl(k, 196, 196, 1.1) + spoon(k, 232, 194),
    };
  },
  // ---------- ¿qué tiempo hace? ----------
  que_tiempo_hace_1: (k) => {
    const o = { x: 90, y: 256, top: PAL.teal, arms: ["down", "head"], mood: "wow", hair: "short", hc: PAL.hair.black, skin: PAL.skin[2] };
    return {
      bg: room(k, { wall: PAL.wall }) + k.plant(268, 236, .8),
      subj: k.person(o) + k.C(130, 112, 5, PAL.white) + k.C(142, 96, 8, PAL.white) + k.R(150, 20, 136, 76, PAL.white, 30)
        + sun(k, 180, 50, 11) + cloud(k, 220, 54, .38) + darkCloud(k, 260, 46, .34) + rain(k, 250, 56, 272, 76, { n: 5, len: 8, w: 2.4 }) + k.text(220, 88, "?", 18, PAL.ink) + k.text(160, 200, "?", 40, PAL.blue),
    };
  },
  que_tiempo_hace_2: (k) => {
    const o = { x: 92, y: 256, top: PAL.red2, arms: ["down", "out"], mood: "happy", hair: "bun", hc: PAL.hair.brown };
    const [hx, hy] = hand(o, 1);
    return {
      bg: room(k, { wall: PAL.wall3 }) + k.window(30, 30, 70, 60) + k.lamp(272, 236),
      subj: k.person(o) + phone(k, hx + 50, hy - 20, 70, 120) + sun(k, hx + 38, hy - 50, 14) + cloud(k, hx + 58, hy - 36, .45) + k.text(hx + 50, hy + 12, "24°", 20, PAL.ink) + k.C(hx + 8, hy, 7, PAL.skin[0]),
    };
  },
  // ---------- nevar ----------
  nevar_1: (k) => ({
    bg: snowy(k, { sky: CFG.sky.storm }),
    subj: house(k, 70, 240, 76, PAL.red, PAL.brownD, { snow: true, lit: true }) + house(k, 190, 236, 64, PAL.yellow, PAL.redD, { snow: true, lit: true }) + snowPine(k, 268, 246, .7) + house(k, 130, 280, 54, PAL.blue2, PAL.brownD, { snow: true })
      + flakes(k, 4, 4, 296, 270, { n: 60, seed: 17, r: 3 }),
  }),
  nevar_2: (k) => {
    const o = { x: 150, y: 262, age: "kid", top: PAL.gold, arms: ["out", "out"], mood: "laugh", hair: "kid", hc: PAL.hair.red };
    return {
      bg: k.bg.park({ sky: CFG.sky.grey, sun: false }),
      subj: darkCloud(k, 90, 40, 1) + darkCloud(k, 220, 46, 1.1) + k.person(o) + scarf(k, o, PAL.blue2) + flake(k, 70, 110, 10) + flake(k, 236, 100, 10) + flake(k, 150, 60, 9) + flake(k, 200, 150, 8) + flake(k, 100, 160, 8) + flake(k, 50, 190, 7),
    };
  },
  // ---------- la tormenta ----------
  tormenta_1: (k) => ({
    bg: night(k, { dots: false }) + house(k, 250, 222, 50, PAL.grayD, PAL.dark, { lit: true }),
    subj: darkCloud(k, 70, 50, 1.3) + darkCloud(k, 200, 44, 1.5) + darkCloud(k, 140, 74, 1) + bolt(k, 80, 80, 1.3) + bolt(k, 190, 90, 1.6) + bolt(k, 250, 70, .9) + rain(k, 10, 96, 290, 226, { n: 36, seed: 2, c: PAL.blueL }),
  }),
  tormenta_2: (k) => ({
    bg: room(k, { wall: PAL.wall3 }) + k.window(200, 30, 80, 70, PAL.navy) + k.D(`<path d="M246,38 l-10,24 h9 l-8,22 l20,-28 h-9 l8,-18Z" fill="${PAL.gold}"/>`),
    subj: bigWindow(k, 30, 30, 120, 90, darkCloud(k, 70, 50, .5) + bolt(k, 100, 56, .8) + rain(k, 36, 60, 146, 116, { n: 16, c: PAL.blueL }), PAL.navy)
      + k.table(70, 156, 190, 60) + k.dog(170, 236, .55, PAL.tan) + shiver(k, 170, 180, 40) + sweat(k, 196, 160),
  }),
  // ---------- la luna ----------
  luna_1: (k) => ({
    bg: night(k) + house(k, 60, 222, 50, PAL.blue, PAL.dark, { lit: true }) + pine(k, 250, 222, .6, PAL.dark),
    subj: glow(k, 150, 110, 56) + moon(k, 150, 110, 56) + pine(k, 200, 232, .5, PAL.dark),
  }),
  luna_2: (k) => ({
    bg: night(k, { ground: false }) + k.R(0, 240, 300, 60, PAL.dark, 0),
    subj: moon(k, 220, 70, 36, false) + k.P("M20,300 L20,200 L150,140 L280,200 L280,300Z", PAL.redD) + k.R(60, 170, 26, 50, PAL.brownD, 2) + k.line("M40,230 L150,180 L260,230 M60,260 L150,220 L240,260", PAL.red, 3) + backCat(k, 150, 150, 1.1, PAL.ink) + star(k, 80, 60, 6) + star(k, 150, 40, 5),
  }),
  // ---------- la estrella ----------
  estrella_1: (k) => {
    let s = ""; [[30, 30, 7], [80, 60, 10], [130, 26, 8], [180, 70, 11], [240, 34, 9], [270, 100, 7], [50, 110, 8], [110, 120, 9], [160, 140, 6], [220, 140, 8], [20, 170, 6], [280, 170, 6], [140, 90, 6], [200, 110, 5]].forEach(([x, y, r]) => { s += star(k, x, y, r); });
    return { bg: night(k, { dots: false }), subj: s + k.P("M110,236 L150,180 L190,236Z", PAL.orange) + k.P("M150,180 L140,236 H160Z", PAL.dark) + pine(k, 60, 240, .6, PAL.dark) + pine(k, 250, 236, .7, PAL.dark) };
  },
  estrella_2: (k) => {
    let s = ""; [[40, 40, 8], [100, 70, 10], [160, 30, 9], [220, 60, 11], [270, 30, 7], [130, 110, 7], [60, 120, 6], [250, 110, 7]].forEach(([x, y, r]) => { s += star(k, x, y, r); });
    return {
      bg: night(k, { dots: false }),
      subj: s + blanket(k, 50, 236, 200, PAL.teal) + sitter(k, { x: 110, y: 262, face: "back", top: PAL.red2, hair: "short", hc: PAL.hair.brown, hands: [[80, 236], [160, 120]] }) + sitter(k, { x: 206, y: 262, s: .8, face: "back", top: PAL.gold, hair: "pony", hc: PAL.hair.black }),
    };
  },
  // ---------- el lago ----------
  lago_1: (k) => ({
    bg: sky(k) + mountain(k, 150, 176, 300, 90, PAL.lilac, PAL.white, .25) + pine(k, 30, 200, .6) + pine(k, 270, 200, .6),
    subj: lake(k, 150, 236, 140, 46) + duck(k, 100, 230, 1.2) + duck(k, 166, 246, 1) + duck(k, 214, 222, .9) + k.L("M20,270 v-40 M30,270 v-50 M40,270 v-36", PAL.leafD, 4) + k.E(30, 216, 4, 10, PAL.brown) + k.L("M266,270 v-40 M276,270 v-48", PAL.leafD, 4) + k.E(276, 218, 4, 10, PAL.brown),
  }),
  lago_2: (k) => ({
    bg: sky(k) + mountain(k, 90, 166, 220, 100, PAL.blue, PAL.white, .3) + mountain(k, 230, 166, 200, 80, PAL.lilac, PAL.white, .3) + pine(k, 20, 190, .6),
    subj: lake(k, 150, 236, 160, 66) + k.person({ x: 110, y: 254, s: .8, top: PAL.red2, arms: ["front", "front"], hair: "short", hc: PAL.hair.black }) + k.person({ x: 190, y: 254, s: .8, top: PAL.gold, arms: ["down", "wave"], hair: "long", hc: PAL.hair.blond, mood: "laugh" })
      + rowboat(k, 150, 256, 1.1) + k.L("M78,192 L36,262", PAL.woodL, 5) + k.E(34, 266, 6, 12, PAL.woodL, 30) + k.line("M60,280 h40 M200,282 h50", PAL.blueL, 3),
  }),
  // ---------- la hoja ----------
  hoja_1: (k) => {
    const o = { x: 110, y: 254, age: "kid", top: PAL.red2, arms: ["down", "up"], mood: "laugh", hair: "kid", hc: PAL.hair.black, skin: PAL.skin[3] };
    const [hx, hy] = hand(o, 1);
    return { bg: k.bg.park(), subj: bigLeaf(k, hx + 30, hy - 82, 1.4, 20) + k.person(o) + k.C(hx, hy, 6, PAL.skin[3]) + leaf(k, 230, 250, .5, 30, PAL.leaf) };
  },
  hoja_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + flower(k, 40, 250, .8, PAL.gold) + flower(k, 262, 256, .8, PAL.purple),
    subj: k.L("M150,270 Q140,220 150,190", PAL.leafD, 5) + k.g("rotate(-10 150 140)", k.P("M150,60 C200,80 204,150 150,190 C96,150 100,80 150,60Z", PAL.leaf) + k.line("M150,66 V186 M150,100 l22,-14 M150,100 l-22,-14 M150,130 l28,-14 M150,130 l-28,-14 M150,160 l22,-12 M150,160 l-22,-12", PAL.leafD, 2.4))
      + k.C(184, 108, 10, PAL.sky) + k.C(190, 122, 9, PAL.sky) + caterpillar(k, 172, 136, 1.2),
  }),
  // ---------- la hierba ----------
  hierba_1: (k) => ({
    bg: sky(k) + fence(k, 0, 300, 210) + tree(k, 270, 200, .6) + house(k, 40, 196, 40, PAL.red),
    subj: cow(k, 170, 248, 1.2) + grassTuft(k, 76, 254, 1.4) + grassTuft(k, 100, 260, 1.1, PAL.leafD) + grassTuft(k, 230, 262, 1.2) + grassTuft(k, 40, 266, 1.2, PAL.leafD),
  }),
  hierba_2: (k) => {
    let g = ""; for (let x = 14; x < 300; x += 24) g += grassTuft(k, x, 292 - (x % 3) * 4, 1.2, x % 2 ? PAL.leaf : PAL.leafD);
    return { bg: k.bg.park({ trees: false }) + tree(k, 40, 210, .7) + tree(k, 266, 206, .6), subj: sitter(k, { x: 150, y: 266, top: PAL.blue2, mood: "happy", hair: "curly", hc: PAL.hair.brown, hands: [[104, 262], [196, 262]] }) + grassTuft(k, 80, 274, 1.4) + grassTuft(k, 220, 276, 1.4, PAL.leafD) + g + flower(k, 60, 272, .5, PAL.white) + flower(k, 246, 276, .5, PAL.gold) };
  },
  // ---------- la piedra ----------
  piedra_1: (k) => {
    const o = { x: 70, y: 226, age: "kid", top: PAL.orange, arms: ["down", "up"], mood: "laugh", hair: "kid", hc: PAL.hair.brown };
    const [hx, hy] = hand(o, 1);
    return {
      bg: sky(k) + tree(k, 260, 196, .6),
      subj: river(k, "M130,320 C150,280 260,270 320,250", 70) + k.person(o) + k.line(`M${hx + 10},${hy - 6} Q170,40 200,240`, PAL.grayD, 2).replace(/stroke-linecap/, 'stroke-dasharray="6 6" stroke-linecap') + pebble(k, 176, 120, 9) + splash(k, 206, 274, 1),
    };
  },
  piedra_2: (k) => ({
    bg: sky(k) + pine(k, 260, 204, .6) + tree(k, 40, 206, .6),
    subj: k.P("M80,300 C110,270 150,240 160,206 L190,206 C200,240 230,270 260,300Z", PAL.tan) + rock(k, 176, 262, 1.6) + k.person({ x: 76, y: 258, s: .8, top: PAL.teal, arms: ["down", "head"], mood: "wow", hair: "short", hc: PAL.hair.black }) + backpack(k, { x: 76, y: 258, s: .8 }, PAL.red2) + pebble(k, 250, 284, 6) + pebble(k, 120, 288, 5),
  }),
  // ---------- la arena ----------
  arena_1: (k) => {
    const o = { x: 150, y: 236, top: PAL.teal, arms: ["up", "out"], mood: "wow", hair: "pony", hc: PAL.hair.brown, legs: "run", hat: "sun" };
    return { bg: beach(k, { sun: false }) + parasol(k, 260, 236, .6), subj: sun(k, 70, 56, 26) + k.P("M-10,250 C100,236 200,262 310,244 V310 H-10Z", PAL.tan) + k.person(o) + heat(k, 70, 270, 3, PAL.red2) + heat(k, 200, 272, 3, PAL.red2) + k.D(`<g fill="${PAL.brown}" opacity=".5"><circle cx="40" cy="282" r="2"/><circle cx="120" cy="290" r="2"/><circle cx="250" cy="286" r="2"/><circle cx="180" cy="294" r="2"/></g>`) };
  },
  arena_2: (k) => {
    const o = { x: 120, y: 256, top: PAL.gold, arms: ["down", "up"], mood: "wow", hair: "short", hc: PAL.hair.brown, skin: PAL.skin[1] };
    const [hx, hy] = hand(o, 1);
    let d = ""; for (let i = 0; i < 9; i++) d += k.C(hx + 26 + (i % 3) * 4 - 4, hy + 22 + i * 12, 2.6 + (i % 2), PAL.tan);
    return { bg: beach(k) + towel(k, 210, 252, 80, PAL.red2), subj: k.person(o) + shoe(k, hx + 22, hy + 4, 180, PAL.blue) + d + k.E(hx + 26, 262, 22, 6, PAL.tan) + k.C(hx, hy, 6, PAL.skin[1]) };
  },
  // ---------- el arcoíris ----------
  arcoiris_1: (k) => ({
    bg: sky(k) + house(k, 250, 222, 50, PAL.yellow),
    subj: rainbow(k, 150, 206, 130, 12) + darkCloud(k, 60, 60, .9) + rain(k, 26, 76, 90, 120, { n: 6, len: 10 }) + sun(k, 250, 60, 22) + puddle(k, 90, 262, 70) + puddle(k, 210, 270, 60) + cloud(k, 24, 206, .8) + cloud(k, 278, 206, .8),
  }),
  arcoiris_2: (k) => ({
    bg: k.bg.classroom(),
    subj: easel(k, 180, 250) + rainbow(k, 180, 156, 44, 6) + k.person({ x: 80, y: 262, age: "kid", top: PAL.teal, arms: ["down", "point"], hair: "kid", hc: PAL.hair.blond, mood: "happy" }) + k.L("M132,170 L142,160", PAL.wood, 4) + k.C(143, 159, 3, PAL.red2) + k.E(260, 250, 22, 8, PAL.white) + k.C(250, 248, 4, PAL.red2) + k.C(262, 248, 4, PAL.blue2) + k.C(272, 250, 4, PAL.gold),
  }),
  // ---------- el paraguas ----------
  paraguas_1: (k) => {
    const o = { x: 140, y: 256, top: PAL.blue, arms: ["down", "front"], mood: "happy", hair: "long", hc: PAL.hair.black, skin: PAL.skin[2] };
    const [hx, hy] = hand(o, 1);
    return { bg: city(k, { sky: CFG.sky.grey }), subj: umbrella(k, 146, 108, hx, hy, 1.4, PAL.red2) + k.person(o) + rain(k, 4, 10, 296, 260, { n: 70, seed: 13, skip: [60, 40, 230, 270] }) + puddle(k, 230, 272, 60) + puddle(k, 50, 270, 50) };
  },
  paraguas_2: (k) => ({
    bg: room(k, { wall: PAL.wall2 }) + k.frame(30, 40),
    subj: k.door(150, 236, 90, 170, PAL.woodL) + doorMat(k, 195, 240) + k.R(90, 186, 40, 50, PAL.grayD, 4) + closedUmbrella(k, 120, 150, .9, PAL.blue2, 8) + closedUmbrella(k, 100, 92, 1.4, PAL.red2, -6) + k.R(250, 80, 40, 8, PAL.wood, 2) + k.R(256, 88, 28, 60, PAL.gold, 8),
  }),
  // ---------- la naturaleza ----------
  naturaleza_1: (k) => {
    const o = { x: 110, y: 256, top: PAL.red2, legs: "walk", arms: ["down", "hold"], mood: "happy", hair: "short", hc: PAL.hair.brown, hat: "sun" };
    return {
      bg: sky(k) + mountain(k, 90, 196, 220, 120, PAL.blue, PAL.white, .3) + mountain(k, 240, 196, 200, 90, PAL.lilac, PAL.white, .3) + k.C(240, 50, 20, PAL.sun),
      subj: lake(k, 220, 230, 70, 18) + pine(k, 280, 250, .8) + tree(k, 40, 240, .7) + k.person(o) + backpack(k, o, PAL.gold) + stick(k, hand(o, 1)[0], hand(o, 1)[1] - 40, o.y, PAL.wood, 4) + flower(k, 170, 272, .6, PAL.gold) + flower(k, 200, 280, .5, PAL.pink) + butterfly(k, 180, 150, .9),
    };
  },
  naturaleza_2: (k) => {
    const o = { x: 110, y: 256, top: PAL.green, arms: ["down", "out"], mood: "happy", hair: "pony", hc: PAL.hair.black, age: "kid" };
    const [hx, hy] = hand(o, 1);
    return { bg: k.bg.park({ trees: false }) + tree(k, 40, 214, .7) + tree(k, 270, 206, .7) + flower(k, 230, 270, .6, PAL.red2), subj: bin(k, 190, 256) + k.person(o) + bottle(k, hx + 22, hy + 6, 1, 70) + k.line("M180,168 l0,-14 M190,166 l4,-14 M200,168 l6,-12", PAL.leafD, 2.6) };
  },
  // ---------- la temperatura ----------
  temperatura_1: (k) => ({
    bg: k.bg.street(),
    subj: k.R(90, 40, 120, 210, PAL.paper, 14) + thermo(k, 130, 220, 150, .85, PAL.red2) + k.text(178, 120, "30°", 30, PAL.red2) + sun(k, 178, 180, 18, true),
  }),
  temperatura_2: (k) => ({
    bg: night(k) + house(k, 250, 222, 50, PAL.blue, PAL.dark, { lit: true }),
    subj: moon(k, 70, 60, 28, false) + k.R(100, 40, 110, 210, PAL.paper, 14) + thermo(k, 136, 222, 150, .2, PAL.blue2) + k.text(180, 110, "5°", 30, PAL.blue) + arrowDown(k, 180, 180, PAL.blue) + flake(k, 180, 220, 10, PAL.blue2),
  }),
  // ---------- soleado ----------
  soleado_1: (k) => {
    const o = { x: 150, y: 256, top: PAL.gold, arms: ["wave", "hip"], mood: "laugh", hair: "curly", hc: PAL.hair.black, skin: PAL.skin[4] };
    return { bg: k.bg.park({ sun: false, sky: CFG.sky.deep }), subj: sun(k, 150, 60, 40) + k.person(o) + sunglasses(k, o) + flower(k, 50, 270, .7, PAL.red2) + flower(k, 250, 270, .7, PAL.pink) };
  },
  soleado_2: (k) => ({
    bg: sky(k, { sky: CFG.sky.deep }),
    subj: sun(k, 240, 56, 30) + house(k, 80, 226, 100, PAL.wall2, PAL.redD) + fence(k, 140, 300, 240) + tulip(k, 160, 260, 1, PAL.red2) + tulip(k, 190, 264, 1, PAL.gold) + flower(k, 220, 260, .8, PAL.pink) + flower(k, 256, 266, .8, PAL.white) + k.D(`<path d="M214,82 L150,250 M240,96 L230,250 M226,90 L190,250" stroke="${PAL.gold}" stroke-width="3" opacity=".5"/>`),
  }),
  // ---------- nublado ----------
  nublado_1: (k) => ({
    bg: sky(k, { sky: CFG.sky.grey }) + tree(k, 40, 214, .6) + house(k, 262, 216, 50, PAL.yellow),
    subj: cloud(k, 60, 50, 1.1, PAL.grayL) + darkCloud(k, 170, 40, 1.3) + cloud(k, 260, 60, 1.1, PAL.white) + cloud(k, 110, 110, 1.3, PAL.white) + cloud(k, 220, 120, 1, PAL.gray) + cloud(k, 40, 150, .8, PAL.white),
  }),
  nublado_2: (k) => ({
    bg: beach(k, { sky: CFG.sky.grey, sun: false }),
    subj: cloud(k, 70, 54, 1.2, PAL.gray) + cloud(k, 190, 44, 1.4, PAL.white) + cloud(k, 270, 90, .9, PAL.gray) + cloud(k, 140, 104, 1, PAL.white) + k.person({ x: 150, y: 266, s: .9, top: PAL.blue, arms: ["hip", "hip"], mood: "sad", hair: "short", hc: PAL.hair.brown }) + parasol(k, 250, 262, .6) + towel(k, 30, 254, 70),
  }),
  // ---------- mojado ----------
  mojado_1: (k) => ({
    bg: k.bg.outdoor({ sky: CFG.sky.grey, sun: false }),
    subj: puddle(k, 150, 262, 170) + k.dog(150, 256, .95, PAL.brown) + drop(k, 90, 130, 1.2) + drop(k, 210, 120, 1.2) + drop(k, 80, 190, 1) + drop(k, 220, 190, 1) + drop(k, 150, 50, 1.1) + drop(k, 110, 70, 1) + drop(k, 190, 70, 1) + k.line("M70,150 l-10,-6 M230,150 l10,-6 M76,170 l-12,0 M224,170 l12,0", PAL.blue2, 3),
  }),
  mojado_2: (k) => {
    const o = { x: 150, y: 256, top: PAL.blue, arms: ["out", "out"], mood: "sad", hair: "long", hc: PAL.hair.brown };
    return { bg: city(k, { sky: CFG.sky.grey }), subj: darkCloud(k, 150, 40, 1.3) + rain(k, 20, 60, 280, 230, { n: 50, seed: 5 }) + k.person(o) + drop(k, 120, 220, .9) + drop(k, 180, 222, .9) + drop(k, 90, 172, .8) + drop(k, 210, 172, .8) + puddle(k, 150, 262, 110) };
  },
  // ---------- seco ----------
  seco_1: (k) => ({
    bg: sky(k, { sky: PAL.yellow, g1: PAL.tan, g2: PAL.woodLL }),
    subj: sun(k, 230, 60, 32) + k.P("M-10,226 C100,216 200,232 310,222 V310 H-10Z", PAL.woodLL) + cracks(k, 150, 236, 300) + k.L("M90,230 v-50 q0,-10 -10,-18 M90,200 q10,-6 16,-20", PAL.brown, 4) + leaf(k, 76, 156, .7, -60, PAL.brown) + leaf(k, 108, 176, .7, 50, PAL.tan) + k.L("M210,232 v-30 q-4,-10 -14,-12 M210,214 l12,-10", PAL.brown, 4) + heat(k, 140, 190, 2, PAL.orange),
  }),
  seco_2: (k) => {
    const o = { x: 70, y: 256, top: PAL.purple, arms: ["down", "point"], mood: "happy", hair: "bun", hc: PAL.hair.brown };
    return {
      bg: k.bg.outdoor({ trees: false }) + fence(k, 0, 300, 214),
      subj: sun(k, 240, 50, 24) + clothesline(k, 110, 290, 110) + shirt(k, 140, 120, PAL.blue2) + shirt(k, 200, 122, PAL.red2) + k.R(236, 120, 36, 52, PAL.gold, 4) + peg(k, 150, 120) + peg(k, 214, 124) + peg(k, 244, 120) + peg(k, 264, 120) + k.person(o) + basket(k, 130, 262),
    };
  },
  // ---------- brillar ----------
  brillar_1: (k) => ({
    bg: beach(k, { sun: false }),
    subj: sun(k, 150, 70, 36) + sea(k, 150, 226, false) + k.flat([[150, 160, 34], [150, 176, 28], [150, 192, 22], [150, 208, 16]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="3.5" fill="${PAL.gold}" opacity=".8"/>`).join("")) + sparkle(k, 120, 176, 7) + sparkle(k, 176, 168, 6) + sparkle(k, 150, 204, 8) + sparkle(k, 210, 196, 6) + sparkle(k, 90, 206, 6) + k.bird(60, 100, .6, PAL.white),
  }),
  brillar_2: (k) => ({
    bg: night(k, { ground: false }) + k.R(0, 230, 300, 70, PAL.dark, 0),
    subj: glow(k, 150, 70, 34) + moon(k, 150, 70, 34) + house(k, 50, 244, 60, PAL.blue, PAL.dark, { lit: true }) + house(k, 130, 250, 70, PAL.purple, PAL.dark, { lit: true }) + house(k, 214, 244, 58, PAL.teal, PAL.dark, { lit: true }) + house(k, 274, 252, 50, PAL.blue2, PAL.dark) + sparkle(k, 210, 40, 6, PAL.cream) + sparkle(k, 92, 50, 5, PAL.cream),
  }),
  // ---------- soplar ----------
  soplar_1: (k) => {
    const o = { x: 90, y: 256, age: "kid", top: PAL.teal, arms: ["down", "up"], mood: "laugh", hair: "kid", hc: PAL.hair.blond };
    const [hx, hy] = hand(o, 1);
    return { bg: k.bg.park({ sun: false }), subj: kite(k, 216, 70, 1.1, hx, hy) + k.person(o) + wind(k, 120, 140, 50) + wind(k, 10, 50, 60) + tree(k, 270, 236, .5, "green", 16) };
  },
  soplar_2: (k) => {
    const o = { x: 80, y: 236, age: "kid", top: PAL.red2, arms: ["down", "down"], mood: "wow", hair: "kid", hc: PAL.hair.black, skin: PAL.skin[2] };
    return {
      bg: k.bg.living({ frame: false }) + k.D(`<path d="M20,30 l20,20 l20,-20 l20,20 l20,-20 l20,20 l20,-20 l20,20 l20,-20" stroke="${PAL.red2}" stroke-width="3" fill="none"/>`),
      subj: k.person(o) + k.table(30, 196, 250, 40) + cake(k, 196, 194) + [-26, -9, 9, 26].map(d => k.line(`M${196 + d},${124} q4,-6 0,-12 q-4,-6 0,-12`, PAL.grayD, 2)).join("")
        + k.line("M108,142 q16,-6 36,-2 M108,154 q18,0 40,-6 M108,166 q20,4 42,-8", PAL.blue2, 3),
    };
  },
  // ---------- plantar ----------
  plantar_1: (k) => {
    const a = { x: 80, y: 256, top: PAL.orange, arms: ["down", "front"], hair: "short", hc: PAL.hair.black, mood: "happy" }, b = { x: 236, y: 256, age: "kid", top: PAL.blue2, arms: ["front", "down"], hair: "pony", hc: PAL.hair.red, mood: "laugh" };
    return {
      bg: k.bg.outdoor({ trees: false }) + fence(k, 0, 300, 214),
      subj: k.E(150, 262, 50, 10, PAL.brownD) + k.R(146, 190, 8, 68, PAL.trunk, 3) + k.C(150, 172, 22, PAL.leaf) + k.C(134, 186, 14, PAL.leafD) + k.C(166, 184, 15, PAL.leaf) + k.person(a) + shovel(k, 120, 170, 1, -14) + k.person(b) + wateringCan(k, 206, 226, .9, -1) + drop(k, 166, 222, .6, PAL.blueL) + drop(k, 172, 238, .6, PAL.blueL),
    };
  },
  plantar_2: (k) => {
    const o = { x: 100, y: 256, top: PAL.lilac, arms: ["front", "front"], hair: "bun", hc: PAL.hair.gray, glasses: true, mood: "happy", dress: true };
    return {
      bg: k.bg.outdoor({ trees: false }) + tree(k, 270, 204, .6, "blossom") + fence(k, 0, 300, 214),
      subj: k.R(130, 246, 170, 26, PAL.brownD, 8) + k.person(o) + pot(k, 140, 200, .6, PAL.red) + tulip(k, 140, 180, .8, PAL.pink) + tulip(k, 180, 254, 1, PAL.red2) + tulip(k, 214, 254, 1, PAL.gold) + flower(k, 250, 252, .8, PAL.purple) + flower(k, 284, 254, .7, PAL.white) + shovel(k, 36, 230, .6, 60),
    };
  },
};
