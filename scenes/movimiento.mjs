// Scenes for the "movimiento" group: movement verbs and words about moving.
// Helpers first (walkers, runners, side-view animals, vehicles, props), then one scene per sentence.
// Every motion scene shows a direction: legs mid-stride, motion lines and/or an arrow.
import { PAL } from "../src/kit.mjs";

// ---------- settings ----------
const CFG = {
  floor: 236,
  arrow: PAL.red2, arrowW: 6, head: 15,
  motion: PAL.grayD,
  ghost: 0.28,
  track: "#c8664f", water: PAL.blue2, waterL: PAL.blueL, snow: PAL.white, road: "#8d8f94", sand: "#f0d9a8",
  evening: "#f4b98a", night: PAL.navy,
};
const F = CFG.floor;
const P = PAL;

// ---------- generic helpers ----------
// arrow along any path; head points from (fx,fy) to the tip (ex,ey)
const arrowPath = (k, d, ex, ey, fx, fy, c = CFG.arrow, w = CFG.arrowW) => {
  const a = Math.atan2(ey - fy, ex - fx), hd = CFG.head * (w / 6), s = (t) => [Math.cos(a + t), Math.sin(a + t)];
  const [c1, s1] = s(Math.PI * .82), [c2, s2] = s(-Math.PI * .82);
  return k.L(d, c, w) + k.P(`M${ex + Math.cos(a) * 3},${ey + Math.sin(a) * 3} L${ex + c1 * hd},${ey + s1 * hd} L${ex + c2 * hd},${ey + s2 * hd}Z`, c);
};
const arr = (k, x1, y1, x2, y2, c, w) => arrowPath(k, `M${x1},${y1} L${x2},${y2}`, x2, y2, x1, y1, c, w);
const arc = (k, x1, y1, cx, cy, x2, y2, c, w) => arrowPath(k, `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`, x2, y2, cx, cy, c, w);
// motion lines trailing behind something moving in direction dir (1 = right, -1 = left)
const speed = (k, x, y, dir = 1, n = 3, len = 28, gap = 11, c = CFG.motion) =>
  k.line([...Array(n)].map((_, i) => `M${x - dir * (i % 2) * 8},${y + i * gap} h${-dir * (len - (i % 2) * 8)}`).join(" "), c, 3.2);
// small curved "bounce" or "effort" ticks
const ticks = (k, x, y, c = CFG.motion) => k.line(`M${x - 14},${y} q-6,-6 -12,-2 M${x},${y + 4} v-10 M${x + 14},${y} q6,-6 12,-2`, c, 2.6);
const ghost = (k, s) => k.D(`<g opacity="${CFG.ghost}">${s}</g>`);
const flip = (k, x, s) => k.g(`translate(${2 * x},0) scale(-1,1)`, s);
const rot = (k, a, x, y, s) => k.g(`rotate(${a} ${x} ${y})`, s);
const dashes = (k, d, c = P.ink, w = 2.6) => k.D(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="6 7" stroke-linecap="round" opacity=".55"/>`);
const stick = (k, x, y1, y2, c, w) => k.R(x - w / 2, Math.min(y1, y2), w, Math.abs(y2 - y1), c, w / 2);

// ---------- people in motion ----------
// The kit person stands front-on; these draw their own stepping legs and reuse the kit body with hidden legs.
// dir 1 walks to the right, -1 to the left. y = ground.
const body = (k, o) => k.person({ ...o, legs: "stand", bottom: "none", shoes: "none" });
const walker = (k, o) => {
  const { x, y, s = 1, age, dir = 1, bottom = P.dark, shoes = P.ink, lean = 0 } = o, u = s * (age === "kid" ? .8 : 1);
  const legs = k.L(`M${x - 4 * u},${y - 50 * u} L${x - 12 * u},${y - 26 * u} L${x - 22 * u},${y - 7 * u}`, bottom, 12 * u)
    + k.E(x - 25 * u, y - 5 * u, 10 * u, 5 * u, shoes, -18)
    + k.L(`M${x + 4 * u},${y - 50 * u} Q${x + 15 * u},${y - 28 * u} ${x + 18 * u},${y - 6 * u}`, bottom, 12 * u)
    + k.E(x + 25 * u, y - 4 * u, 11 * u, 5 * u, shoes);
  const g = rot(k, lean, x, y, legs + body(k, o));
  return dir < 0 ? flip(k, x, g) : g;
};
const runner = (k, o) => {
  const { x, y, s = 1, age, dir = 1, bottom = P.dark, shoes = P.ink, lean = 8 } = o, u = s * (age === "kid" ? .8 : 1), Y = y + 6 * u;
  const legs = k.L(`M${x - 4 * u},${Y - 50 * u} L${x - 16 * u},${Y - 28 * u} L${x - 38 * u},${Y - 24 * u}`, bottom, 12 * u)
    + k.E(x - 42 * u, Y - 22 * u, 10 * u, 5 * u, shoes, -40)
    + k.L(`M${x + 4 * u},${Y - 50 * u} L${x + 26 * u},${Y - 36 * u} L${x + 20 * u},${Y - 12 * u}`, bottom, 12 * u)
    + k.E(x + 26 * u, Y - 10 * u, 10 * u, 5 * u, shoes);
  const g = rot(k, lean, x, y, legs + body(k, { arms: ["back", "front"], ...o, y: Y }));
  return dir < 0 ? flip(k, x, g) : g;
};

// ---------- side-view animals (face right; dir -1 flips) ----------
const dogSide = (k, x, y, s = 1, o = {}) => {
  const { dir = 1, col = P.brown, ear = P.brownD, run = false, ball = null, sit = false } = o;
  let g = k.L(`M${x - 28 * s},${y - 40 * s} q${-16 * s},${-8 * s} ${-14 * s},${-28 * s}`, col, 7 * s);
  const legs = run ? [[-22, -30, -46, -14], [-14, -30, -30, -6], [18, -30, 40, -14], [26, -30, 46, -22]]
    : sit ? [[16, -30, 18, 0], [26, -30, 28, 0]] : [[-24, -30, -26, 0], [-12, -30, -12, 0], [14, -30, 14, 0], [26, -30, 28, 0]];
  legs.forEach(([a, b, c, d]) => { g += k.L(`M${x + a * s},${y + b * s} L${x + c * s},${y + d * s}`, col, 8 * s) + k.E(x + (c + 3) * s, y + d * s, 6 * s, 3.5 * s, col); });
  if (sit) g += k.E(x - 16 * s, y - 14 * s, 22 * s, 14 * s, col) + k.E(x - 6 * s, y - 2 * s, 12 * s, 4 * s, col);
  g += sit ? k.E(x, y - 32 * s, 22 * s, 20 * s, col, -50) : k.E(x, y - 38 * s, 34 * s, 15 * s, col);
  const hx = x + (sit ? 22 : 34) * s, hy = y - (sit ? 64 : 58) * s;
  g += k.C(hx, hy, 14 * s, col) + k.E(hx + 13 * s, hy + 5 * s, 10 * s, 7 * s, P.tan) + k.C(hx + 22 * s, hy + 2 * s, 3.5 * s, P.ink)
    + k.E(hx - 6 * s, hy + 4 * s, 6 * s, 12 * s, ear, 20) + k.D(`<circle cx="${hx + 3 * s}" cy="${hy - 4 * s}" r="${2.4 * s}" fill="${P.ink}"/>`)
    + k.R(hx - 13 * s, hy + 9 * s, 8 * s, 5 * s, P.red2, 2);
  if (ball) g += k.ball(hx + 22 * s, hy + 12 * s, 8 * s, ball);
  return dir < 0 ? flip(k, x, g) : g;
};
const catSide = (k, x, y, s = 1, o = {}) => {
  const { dir = 1, col = P.orange, leap = false } = o;
  let g = k.L(leap ? `M${x - 26 * s},${y - 30 * s} q${-26 * s},${4 * s} ${-36 * s},${-14 * s}` : `M${x - 26 * s},${y - 30 * s} q${-22 * s},${-4 * s} ${-20 * s},${-34 * s}`, col, 6 * s);
  const legs = leap ? [[-18, -24, -40, -10], [-10, -24, -30, -6], [16, -24, 40, -30], [22, -26, 44, -22]] : [[-20, -24, -22, 0], [-10, -24, -10, 0], [12, -24, 12, 0], [22, -24, 24, 0]];
  legs.forEach(([a, b, c, d]) => { g += k.L(`M${x + a * s},${y + b * s} L${x + c * s},${y + d * s}`, col, 6 * s); });
  g += k.E(x, y - 30 * s, 28 * s, 12 * s, col);
  const hx = x + 30 * s, hy = y - 46 * s;
  g += k.P(`M${hx - 9 * s},${hy - 8 * s} l${2 * s},${-14 * s} l${8 * s},${10 * s}Z`, col) + k.P(`M${hx + 2 * s},${hy - 9 * s} l${6 * s},${-13 * s} l${4 * s},${14 * s}Z`, col)
    + k.C(hx, hy, 12 * s, col) + k.D(`<circle cx="${hx + 5 * s}" cy="${hy - 2 * s}" r="${2.2 * s}" fill="${P.ink}"/><path d="M${hx + 10 * s},${hy + 3 * s} l${3 * s},${1 * s} M${hx + 8 * s},${hy + 5 * s} l${12 * s},${2 * s}" stroke="${P.ink}" stroke-width="${.8 * s}" opacity=".5"/>`);
  return dir < 0 ? flip(k, x, g) : g;
};
const tortoise = (k, x, y, s = 1) => k.E(x + 40 * s, y - 14 * s, 14 * s, 9 * s, P.leaf) + k.D(`<circle cx="${x + 46 * s}" cy="${y - 17 * s}" r="${2 * s}" fill="${P.ink}"/>`)
  + [[-24, 0], [-6, 0], [14, 0]].map(([a]) => k.E(x + a * s, y - 3 * s, 7 * s, 5 * s, P.leaf)).join("")
  + k.P(`M${x - 34 * s},${y - 6 * s} Q${x - 30 * s},${y - 46 * s} ${x},${y - 46 * s} Q${x + 30 * s},${y - 46 * s} ${x + 34 * s},${y - 6 * s}Z`, P.green)
  + k.line(`M${x - 16 * s},${y - 8 * s} l${6 * s},${-30 * s} M${x + 16 * s},${y - 8 * s} l${-6 * s},${-30 * s} M${x - 30 * s},${y - 22 * s} h${60 * s}`, P.leafD, 2.4 * s);

// ---------- places and props ----------
const house = (k, x, base, w = 120, h = 100, o = {}) => {
  const { wall = P.cream, roof = P.red, open = 0, door = P.woodL } = o;
  return k.R(x, base - h, w, h, wall, 2) + k.P(`M${x - 12},${base - h + 2} L${x + w / 2},${base - h - 56} L${x + w + 12},${base - h + 2}Z`, roof)
    + k.door(x + w / 2 - 22, base, 44, 76, door, open) + k.R(x + 10, base - h + 18, 22, 22, P.blueL, 2) + k.R(x + w - 32, base - h + 18, 22, 22, P.blueL, 2);
};
const box = (k, x, y, w = 60, h = 44) => k.R(x, y, w, h, P.tan, 3) + k.R(x + w / 2 - 6, y, 12, h, P.yellow, 0) + k.D(`<path d="M${x + 6},${y + 10} h${w / 2 - 14}" stroke="${P.brown}" stroke-width="2" opacity=".5"/>`);
const suitcase = (k, x, y, c = P.teal) => k.L(`M${x + 14},${y - 52} v-12 h22 v12`, P.dark, 4) + k.R(x, y - 52, 50, 52, c, 6) + k.D(`<path d="M${x + 12},${y - 46} v40 M${x + 38},${y - 46} v40" stroke="#0003" stroke-width="3"/>`);
const briefcase = (k, x, y, c = P.brownD) => k.L(`M${x - 8},${y - 28} v-6 h16 v6`, P.dark, 3) + k.R(x - 18, y - 28, 36, 26, c, 4);
const bench = (k, x, base, w = 150) => k.R(x, base - 84, w, 12, P.woodL, 3) + k.R(x, base - 66, w, 12, P.woodL, 3) + k.R(x - 4, base - 48, w + 8, 12, P.woodL, 3)
  + k.R(x + 10, base - 40, 8, 40, P.dark, 2) + k.R(x + w - 18, base - 40, 8, 40, P.dark, 2);
const bin = (k, x, base, c = P.teal, w = 48, h = 62) => k.P(`M${x - w / 2},${base - h} h${w} l-5,${h} h${-w + 10}Z`, c) + k.R(x - w / 2 - 4, base - h - 8, w + 8, 10, c, 3) + k.D(`<path d="M${x - 10},${base - h + 14} v${h - 24} M${x + 10},${base - h + 14} v${h - 24}" stroke="#0002" stroke-width="3"/>`);
const paperBall = (k, x, y, r = 10) => k.C(x, y, r, P.white) + k.line(`M${x - r * .6},${y - 2} l${r * .5},${r * .4} l${r * .4},${-r * .6} M${x},${y + r * .5} l${r * .5},${-r * .2}`, P.grayL, 1.8);
const basket = (k, x, base, w = 70, apples = 4) => [...Array(apples)].map((_, i) => k.C(x - w / 2 + 14 + i * ((w - 28) / Math.max(1, apples - 1)), base - 34 - (i % 2) * 4, 10, P.red2)).join("")
  + k.L(`M${x - w / 2 + 6},${base - 32} Q${x},${base - 84} ${x + w / 2 - 6},${base - 32}`, P.brown, 4)
  + k.P(`M${x - w / 2},${base - 34} h${w} l-8,34 h${-w + 16}Z`, P.tan) + k.D(`<path d="M${x - w / 2 + 6},${base - 22} h${w - 12} M${x - w / 2 + 9},${base - 10} h${w - 18}" stroke="${P.brown}" stroke-width="2" opacity=".6"/>`);
const smallApple = (k, x, y, r = 9) => k.C(x, y, r, P.red2) + k.line(`M${x},${y - r} q1,-5 4,-7`, P.wood, 2) + k.D(`<circle cx="${x - r * .35}" cy="${y - r * .3}" r="${r * .22}" fill="#fff" opacity=".5"/>`);
const appleTree = (k, x, base, s = 1, apples = [[-30, -96], [10, -120], [34, -86], [-6, -78], [-40, -66]]) =>
  k.R(x - 10 * s, base - 90 * s, 20 * s, 90 * s, P.trunk, 4) + k.C(x, base - 110 * s, 54 * s, P.leaf) + k.C(x - 38 * s, base - 82 * s, 34 * s, P.leafD) + k.C(x + 40 * s, base - 84 * s, 36 * s, P.leaf)
  + apples.map(([a, b]) => smallApple(k, x + a * s, base + b * s, 8 * s)).join("");
const glass = (k, x, y, full = .6) => k.P(`M${x - 14},${y - 44} h28 l-4,44 h-20Z`, "#e6f2f8") + k.P(`M${x - 13 + 4 * (1 - full)},${y - 44 * full} h${26 - 8 * (1 - full)} l-3,${44 * full - 2} h-18Z`, P.blueL);
const stroller = (k, x, base, c = P.purple) => k.C(x - 26, base - 12, 12, P.dark) + k.C(x + 28, base - 12, 12, P.dark)
  + k.L(`M${x - 26},${base - 12} L${x + 2},${base - 40} L${x + 28},${base - 12}`, P.grayD, 4)
  + k.P(`M${x - 40},${base - 40} h80 q0,30 -30,30 h-20 q-30,0 -30,-30Z`, c)
  + k.head({ x: x + 6, y: base - 50, r: 13, hair: "kid", hc: P.hair.blond, mood: "happy" })
  + k.P(`M${x - 40},${base - 40} Q${x - 40},${base - 90} ${x + 6},${base - 86} L${x - 6},${base - 40}Z`, c) + k.L(`M${x - 40},${base - 44} L${x - 66},${base - 80}`, P.dark, 5);
const bus = (k, x, base, c = P.gold, o = {}) => {
  const w = o.w || 230, h = 96, open = o.open;
  return k.R(x, base - h - 10, w, h, c, 14) + [0, 1, 2, 3].map(i => k.R(x + 14 + i * 44, base - h + 4, 36, 30, P.blueL, 4)).join("")
    + (open ? k.R(x + w - 46, base - h + 2, 34, 82, "#3a3a3a", 3) + k.R(x + w - 58, base - h + 2, 12, 82, P.blueL, 2) : k.R(x + w - 46, base - h + 2, 34, 82, P.blueL, 3) + k.line(`M${x + w - 29},${base - h + 4} v78`, P.grayD, 2))
    + k.R(x + w - 10, base - 40, 10, 12, P.white, 3) + k.R(x, base - 34, w, 8, P.orange, 0)
    + k.C(x + 44, base - 10, 16, P.dark) + k.C(x + w - 70, base - 10, 16, P.dark) + k.D(`<circle cx="${x + 44}" cy="${base - 10}" r="6" fill="${P.grayL}"/><circle cx="${x + w - 70}" cy="${base - 10}" r="6" fill="${P.grayL}"/>`);
};
const train = (k, x, base, s = 1) => {
  let g = "";
  [0, 1].forEach(i => { const cx = x + i * 96 * s; g += k.R(cx, base - 64 * s, 88 * s, 52 * s, i ? P.blue2 : P.red2, 8) + k.R(cx + 10 * s, base - 54 * s, 30 * s, 20 * s, P.blueL, 3) + k.R(cx + 48 * s, base - 54 * s, 30 * s, 20 * s, P.blueL, 3) + k.C(cx + 20 * s, base - 10 * s, 9 * s, P.dark) + k.C(cx + 68 * s, base - 10 * s, 9 * s, P.dark); });
  const ex = x + 192 * s;
  g += k.R(ex, base - 64 * s, 70 * s, 52 * s, P.red2, 8) + k.P(`M${ex + 70 * s},${base - 64 * s} q${28 * s},${4 * s} ${30 * s},${52 * s} h${-30 * s}Z`, P.redD) + k.R(ex + 8 * s, base - 84 * s, 34 * s, 22 * s, P.dark, 4) + k.R(ex + 46 * s, base - 54 * s, 18 * s, 18 * s, P.blueL, 3)
    + k.C(ex + 20 * s, base - 10 * s, 9 * s, P.dark) + k.C(ex + 56 * s, base - 10 * s, 9 * s, P.dark);
  return g;
};
const plane = (k, x, y, s = 1) => k.P(`M${x - 10 * s},${y - 4 * s} L${x - 40 * s},${y - 50 * s} h${18 * s} L${x + 26 * s},${y - 4 * s}Z`, P.blue2)
  + k.P(`M${x - 80 * s},${y - 10 * s} Q${x - 84 * s},${y - 22 * s} ${x - 70 * s},${y - 22 * s} H${x + 60 * s} Q${x + 88 * s},${y - 18 * s} ${x + 86 * s},${y - 6 * s} Q${x + 80 * s},${y + 2 * s} ${x + 60 * s},${y + 2 * s} H${x - 70 * s}Z`, P.white)
  + k.P(`M${x - 72 * s},${y - 16 * s} L${x - 86 * s},${y - 46 * s} h${14 * s} L${x - 50 * s},${y - 16 * s}Z`, P.red2)
  + [0, 1, 2, 3, 4, 5].map(i => k.D(`<circle cx="${x - 40 * s + i * 16 * s}" cy="${y - 11 * s}" r="${3 * s}" fill="${P.blue2}"/>`)).join("")
  + k.P(`M${x - 6 * s},${y - 2 * s} L${x - 36 * s},${y + 40 * s} h${18 * s} L${x + 24 * s},${y - 2 * s}Z`, P.blue);
const carTop = (k, x, y, c = P.red2, a = 0) => rot(k, a, x, y, k.R(x - 20, y - 34, 40, 68, c, 12) + k.R(x - 15, y - 22, 30, 14, P.blueL, 3) + k.R(x - 15, y + 12, 30, 10, P.blueL, 3)
  + k.R(x - 24, y - 26, 5, 14, P.dark, 2) + k.R(x + 19, y - 26, 5, 14, P.dark, 2) + k.R(x - 24, y + 12, 5, 14, P.dark, 2) + k.R(x + 19, y + 12, 5, 14, P.dark, 2));
const waves = (k, y, c = "#ffffffaa") => k.line(`M0,${y} q20,-7 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0`, c, 3);
const splash = (k, x, y) => [[-14, -6, 5], [-6, -14, 4], [8, -12, 5], [16, -4, 4], [0, -20, 3]].map(([a, b, r]) => k.C(x + a, y + b, r, P.white)).join("");
const swimmer = (k, x, y, o = {}) => {
  const { cap = P.red2, skin = P.skin[1], dir = 1, hair = "short", hc = P.hair.brown, s = 1 } = o;
  const g = k.L(`M${x - 6},${y + 4} Q${x + 18},${y - 52} ${x + 52},${y - 6}`, skin, 11) + k.C(x + 52, y - 6, 6, skin)
    + k.head({ x, y: y - 4, r: 20, skin, hair: cap ? "short" : hair, hc: cap || hc, mood: "happy" })
    + splash(k, x + 56, y + 4) + splash(k, x - 40, y + 2) + k.L(`M${x - 22},${y + 6} l-30,2`, skin, 10);
  const g2 = k.g(`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`, g);
  return dir < 0 ? flip(k, x, g2) : g2;
};
const stairsUp = (k, x0, base, n = 6, sw = 34, sh = 26, c1 = P.woodLL, c2 = P.woodL) => {
  let g = "";
  for (let i = 0; i < n; i++) g += k.R(x0 + i * sw, base - (i + 1) * sh, sw * (n - i), sh, i % 2 ? c2 : c1, 2);
  g += [...Array(n)].map((_, i) => stick(k, x0 + i * sw + sw / 2, base - (i + 1) * sh - 64, base - (i + 1) * sh, P.wood, 4)).join("");
  return g + k.L(`M${x0 + sw / 2},${base - sh - 64} L${x0 + (n - .5) * sw},${base - n * sh - 64}`, P.wood, 7);
};
const mountain = (k, x, base, w, h, c = P.grayD, cap = true) => k.P(`M${x - w / 2},${base} L${x},${base - h} L${x + w / 2},${base}Z`, c)
  + (cap ? k.P(`M${x - w * .14},${base - h * .72} L${x},${base - h} L${x + w * .14},${base - h * .72} l-10,8 l-10,-8 l-10,10Z`, P.white) : "");
// backpack: the pack peeks out behind the shoulders (draw before the person), straps over the chest (after)
const pack = (k, x, y, s = 1, c = P.orange) => k.R(x - 30 * s, y - 108 * s, 60 * s, 52 * s, c, 10 * s);
const straps = (k, x, y, s = 1, c = P.orange) => k.line(`M${x - 13 * s},${y - 98 * s} v${40 * s} M${x + 13 * s},${y - 98 * s} v${40 * s}`, c, 4.5 * s);
const signpost = (k, x, base, dir = 1, c = P.woodL) => stick(k, x, base - 110, base, P.wood, 8) + k.P(dir > 0 ? `M${x - 30},${base - 108} h56 l14,14 l-14,14 h-56Z` : `M${x + 30},${base - 108} h-56 l-14,14 l14,14 h56Z`, c);
const flag = (k, x, base, h = 120, c = P.red2) => stick(k, x, base - h, base, P.grayD, 5) + k.P(`M${x + 2},${base - h} l44,12 l-44,14Z`, c);
const checker = (k, x, y, w = 44, h = 30) => k.R(x, y, w, h, P.white, 1) + k.D([...Array(12)].map((_, i) => { const cx = i % 4, cy = Math.floor(i / 4); return (cx + cy) % 2 ? "" : `<rect x="${x + cx * w / 4}" y="${y + cy * h / 3}" width="${w / 4}" height="${h / 3}" fill="${P.ink}"/>`; }).join(""));
const footprints = (k, pts, c = P.brownD, r = 1) => k.D(pts.map(([x, y, a = 0], i) => `<ellipse cx="${x}" cy="${y}" rx="${7 * r}" ry="${4 * r}" fill="${c}" opacity=".5" transform="rotate(${a} ${x} ${y})"/>`).join(""));
const raindrops = (k, x0, y0, x1, y1, n = 26, c = P.blue) => { let s = "", seed = 9; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); s += `M${x.toFixed(1)},${y.toFixed(1)} l-4,13 `; } return k.line(s, c, 2.6); };
const desk = (k, x, base, w = 70) => k.R(x, base - 56, w, 10, P.woodL, 3) + k.R(x + 6, base - 46, 8, 46, P.wood, 2) + k.R(x + w - 14, base - 46, 8, 46, P.wood, 2);
const teddy = (k, x, base, s = 1) => k.C(x - 12 * s, base - 50 * s, 7 * s, P.brown) + k.C(x + 12 * s, base - 50 * s, 7 * s, P.brown) + k.E(x, base - 18 * s, 16 * s, 18 * s, P.brown) + k.C(x, base - 40 * s, 14 * s, P.brown)
  + k.E(x, base - 35 * s, 6 * s, 4 * s, P.tan) + k.D(`<circle cx="${x - 5 * s}" cy="${base - 43 * s}" r="${1.8 * s}" fill="${P.ink}"/><circle cx="${x + 5 * s}" cy="${base - 43 * s}" r="${1.8 * s}" fill="${P.ink}"/>`);
const block = (k, x, base, c, sz = 26) => k.R(x, base - sz, sz, sz, c, 3) + k.D(`<rect x="${x + 5}" y="${base - sz + 5}" width="${sz - 10}" height="${sz - 10}" fill="none" stroke="#fff8" stroke-width="2.4"/>`);
const tray = (k, x, y) => k.E(x, y, 34, 6, P.grayL) + k.plate(x, y - 6, 52) + k.E(x - 6, y - 14, 14, 8, P.orange) + k.E(x + 10, y - 12, 10, 6, P.leaf);
const goal = (k, x, base, w = 110, h = 74) => k.D(`<g stroke="${P.white}" stroke-width="1.4" opacity=".7">` + [...Array(8)].map((_, i) => `<path d="M${x + i * w / 7},${base - h} V${base}"/>`).join("") + [...Array(5)].map((_, i) => `<path d="M${x},${base - h + i * h / 4} H${x + w}"/>`).join("") + `</g>`)
  + stick(k, x, base - h, base, P.white, 7) + stick(k, x + w, base - h, base, P.white, 7) + k.R(x - 3, base - h - 3, w + 6, 7, P.white, 3);
const camera = (k, x, base) => k.L(`M${x},${base - 70} L${x - 18},${base} M${x},${base - 70} L${x + 18},${base} M${x},${base - 70} L${x},${base}`, P.dark, 3)
  + k.R(x - 22, base - 96, 44, 28, P.dark, 4) + k.C(x + 22, base - 82, 9, P.grayD) + k.R(x - 14, base - 102, 12, 7, P.dark, 2);
const bike = (k, x, base, c = P.teal) => k.C(x - 38, base - 24, 24, P.dark) + k.C(x + 38, base - 24, 24, P.dark)
  + k.D(`<circle cx="${x - 38}" cy="${base - 24}" r="17" fill="${P.sky}"/><circle cx="${x + 38}" cy="${base - 24}" r="17" fill="${P.sky}"/>`)
  + k.L(`M${x - 38},${base - 24} L${x - 6},${base - 24} L${x + 20},${base - 60} L${x - 14},${base - 60} L${x - 6},${base - 24} M${x + 38},${base - 24} L${x + 20},${base - 60} L${x + 16},${base - 74} M${x - 14},${base - 60} L${x - 18},${base - 70}`, c, 5)
  + k.L(`M${x + 8},${base - 76} h16`, P.dark, 5) + k.R(x - 28, base - 74, 22, 7, P.dark, 3);
const cyclist = (k, x, base, o = {}) => {
  const { top = P.red2, bottom = P.navy, hair = "short", hc = P.hair.brown, skin = P.skin[1] } = o;
  return k.L(`M${x - 16},${base - 76} L${x + 8},${base - 50} L${x - 4},${base - 26}`, bottom, 11) + bike(k, x, base)
    + k.L(`M${x - 16},${base - 76} L${x + 2},${base - 50} L${x + 14},${base - 34}`, bottom, 11)
    + k.P(`M${x - 28},${base - 74} L${x - 12},${base - 128} L${x + 10},${base - 122} L${x - 4},${base - 72}Z`, top)
    + k.L(`M${x - 2},${base - 120} L${x + 22},${base - 80}`, top, 10) + k.C(x + 22, base - 78, 6, skin)
    + k.head({ x: x - 2, y: base - 146, r: 20, skin, hair, hc, mood: "laugh" });
};
const trafficLight = (k, x, base) => stick(k, x, base - 130, base, P.dark, 7) + k.R(x - 16, base - 190, 32, 64, P.dark, 6)
  + k.C(x, base - 172, 10, P.grayD) + k.C(x, base - 144, 10, P.leaf) + k.D(`<circle cx="${x}" cy="${base - 151}" r="3" fill="#fff"/><path d="M${x},${base - 147} v8 l-3,6 M${x},${base - 139} l3,6 M${x - 4},${base - 144} h8" stroke="#fff" stroke-width="2" fill="none"/>`);
const busStop = (k, x, base) => stick(k, x, base - 150, base, P.grayD, 6) + k.C(x, base - 160, 22, P.blue) + k.text(x, base - 154, "BUS", 14, P.white);
const wetSign = (k, x, base) => k.P(`M${x - 28},${base} L${x - 10},${base - 96} h20 L${x + 28},${base}Z`, P.gold) + k.P(`M${x - 12},${base - 70} l12,-20 l12,20Z`, P.ink) + k.text(x, base - 73, "!", 14, P.gold)
  + k.line(`M${x - 4},${base - 50} l-6,10 l-6,0 M${x - 6},${base - 46} l8,10 M${x - 12},${base - 32} q10,6 24,0`, P.ink, 2.4) + k.D(`<circle cx="${x - 2}" cy="${base - 56}" r="3.5" fill="${P.ink}"/>`);
const puddle = (k, x, y, w = 80, c = CFG.waterL) => k.E(x, y, w / 2, w / 9, c);
const roomBg = (k, o = {}) => k.bg.room({ window: false, ...o });
const sky = (k, c = P.sky) => `<rect width="300" height="300" fill="${c}"/>`;
const cloud = (k, x, y, s = 1) => k.R(x - 40 * s, y - 4 * s, 80 * s, 20 * s, P.cloud, 10 * s) + k.C(x - 20 * s, y, 16 * s, P.cloud) + k.C(x + 4 * s, y - 10 * s, 22 * s, P.cloud) + k.C(x + 26 * s, y + 1 * s, 15 * s, P.cloud);
const trackBg = (k) => k.bg.outdoor({ trees: false }) + k.flat(`<rect y="200" width="300" height="100" fill="${CFG.track}"/><path d="M0,226 H300 M0,256 H300 M0,286 H300" stroke="#fff" stroke-width="3" opacity=".8"/>`) + k.flat(`<rect y="140" width="300" height="60" fill="${P.grayL}"/>` + [...Array(14)].map((_, i) => `<circle cx="${12 + i * 21}" cy="${156 + (i % 2) * 14}" r="8" fill="${[P.red2, P.blue2, P.gold, P.teal, P.purple][i % 5]}"/>`).join(""));
const poolBg = (k) => `<rect width="300" height="300" fill="${P.wallBlue}"/>` + k.flat([...Array(10)].map((_, i) => `<path d="M${i * 30},0 V140" stroke="#fff" stroke-width="1.5" opacity=".6"/>`).join("") + `<path d="M0,40 H300 M0,80 H300 M0,120 H300" stroke="#fff" stroke-width="1.5" opacity=".6"/>`)
  + `<rect y="140" width="300" height="16" fill="${P.tile}"/><rect y="156" width="300" height="144" fill="${CFG.water}"/>` + k.flat([196, 250].map(y => `<path d="M0,${y} H300" stroke="${P.red2}" stroke-width="5" stroke-dasharray="10 8"/>`).join("")) + waves(k, 176);
const fieldBg = (k) => sky(k) + k.flat(`<rect y="120" width="300" height="50" fill="${P.grayL}"/>` + [...Array(16)].map((_, i) => `<circle cx="${10 + i * 19}" cy="${136 + (i % 2) * 14}" r="8" fill="${[P.red2, P.blue2, P.gold, P.white][i % 4]}"/>`).join("") + `<rect y="170" width="300" height="130" fill="${P.grass2}"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${i * 60}" y="170" width="30" height="130" fill="${P.grass}" opacity=".6"/>`).join("") + `<path d="M0,250 H300" stroke="#fff" stroke-width="3" opacity=".8"/>`);
const restaurantBg = (k) => `<rect width="300" height="300" fill="${P.wall2}"/>` + k.flat(`<rect y="150" width="300" height="86" fill="${P.wall}"/><path d="M0,150 H300" stroke="${P.woodL}" stroke-width="6"/>`) + k.frame(30, 50, 60, 44) + `<rect y="236" width="300" height="64" fill="${P.floor}"/>`;
const busInsideBg = (k) => `<rect width="300" height="300" fill="${P.grayL}"/>` + k.flat([20, 120, 220].map(x => `<rect x="${x}" y="40" width="74" height="70" rx="8" fill="${P.sky}"/>`).join("") + `<rect y="236" width="300" height="64" fill="${P.grayD}"/>`)
  + k.flat(`<rect x="0" y="16" width="300" height="8" fill="${P.gray}"/>`);
const topDownBg = (k) => `<rect width="300" height="300" fill="${P.grass}"/>` + k.flat(`<rect x="110" y="0" width="80" height="300" fill="${CFG.road}"/><rect x="0" y="80" width="300" height="80" fill="${CFG.road}"/><path d="M150,0 V70 M150,170 V300 M0,120 H100 M200,120 H300" stroke="#fff" stroke-width="4" stroke-dasharray="14 12"/>`)
  + [[40, 40], [260, 40], [50, 230], [250, 220]].map(([x, y]) => k.C(x, y, 26, P.leaf) + k.C(x + 12, y - 8, 14, P.leafD)).join("");
const eveningBg = (k) => sky(k, CFG.evening) + `<circle cx="70" cy="80" r="26" fill="${P.gold}"/>` + k.flat(`<path d="M0,170 L60,110 L120,160 L190,90 L300,170 V300 H0Z" fill="${P.lilac}"/>`);
const snowBg = (k) => sky(k, P.grayL) + k.flat([[30, 30], [80, 60], [140, 24], [200, 50], [260, 34], [110, 100], [240, 96], [40, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff"/>`).join("")) + k.E(80, 200, 160, 30, P.white) + k.R(-10, 200, 320, 100, P.white, 0);
const riverBg = (k, y = 214) => k.bg.outdoor({ trees: false }) + k.flat(`<path d="M0,${y - 20} C100,${y - 34} 200,${y - 6} 300,${y - 24} V${y + 40} C200,${y + 56} 100,${y + 30} 0,${y + 44}Z" fill="${CFG.water}"/>`) + waves(k, y + 8);

// ---------- scenes ----------
export default {
  // venir: a friend walks toward my house with a gift
  venir_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<rect y="236" width="300" height="64" fill="${P.tan}"/>`),
    subj: house(k, 172, 236, 116, 104, { open: .4, roof: P.redD }) + k.person({ x: 230, y: 236, s: .62, hair: "long", hc: P.hair.black, top: P.teal, arms: ["wave", "down"], skin: P.skin[2] })
      + walker(k, { x: 76, y: 248, s: .95, top: P.red2, bottom: P.navy, hair: "short", hc: P.hair.brown, arms: ["down", "front"] }) + box(k, 98, 140, 34, 30)
      + speed(k, 40, 150, 1) + arr(k, 120, 90, 166, 90),
  }),
  // venir: the dog runs toward the boy who calls it
  venir_2: (k) => ({
    bg: k.bg.park(),
    subj: k.person({ x: 226, y: 250, top: P.gold, bottom: P.blue, hair: "kid", hc: P.hair.black, age: "kid", arms: ["mouth", "out"], mood: "wow", skin: P.skin[3] })
      + k.line("M178,134 q-10,8 0,16 M170,128 q-16,14 0,28", P.ink, 2.6)
      + dogSide(k, 92, 262, 1.15, { run: true }) + speed(k, 30, 214, 1) + arr(k, 60, 170, 130, 170),
  }),
  // andar: walking on the beach, footprints in the sand
  andar_1: (k) => ({
    bg: k.bg.beach(),
    subj: footprints(k, [[30, 278, -10], [54, 270, -10], [76, 280, -10], [98, 271, -10], [118, 279, -10]], P.brown) + walker(k, { x: 176, y: 274, top: P.white, bottom: P.blue2, hair: "long", hc: P.hair.red, hat: "sun", arms: ["down", "hold"], dress: true })
      + arr(k, 220, 160, 270, 160) + k.R(244, 200, 6, 74, P.woodL, 2) + k.P("M200,206 Q247,160 294,206Z", P.red2),
  }),
  // andar: walking in the forest with a stick
  andar_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(30, 230, .9) + k.tree(270, 226, .95) + k.tree(220, 196, .6) + k.tree(84, 196, .55) + k.flat(`<path d="M100,300 C120,260 160,240 180,206" stroke="${P.tan}" stroke-width="30" fill="none"/>`),
    subj: pack(k, 150, 270, 1, P.orange) + walker(k, { x: 150, y: 270, top: P.leafD, bottom: P.brownD, hair: "short", hc: P.hair.black, beard: true, arms: ["down", "front"] }) + straps(k, 150, 270, 1, P.orange)
      + k.L("M192,190 L206,272", P.wood, 6) + speed(k, 98, 190, 1),
  }),
  // caminar: walking to work with a briefcase
  caminar_1: (k) => ({
    bg: k.bg.street() + k.flat(`<rect x="236" y="40" width="64" height="196" fill="${P.blue}"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="246" y="${52 + i * 34}" width="44" height="20" fill="${P.blueL}"/>`).join("")),
    subj: walker(k, { x: 130, y: 262, top: P.navy, bottom: P.navy, hair: "short", hc: P.hair.brown, arms: ["down", "down"], glasses: true }) + briefcase(k, 166, 218)
      + speed(k, 76, 170, 1) + arr(k, 182, 110, 228, 110),
  }),
  // caminar: grandma walks the dog on a leash
  caminar_2: (k) => ({
    bg: k.bg.park(),
    subj: walker(k, { x: 106, y: 262, top: P.purple, bottom: P.lilac, hair: "bun", hc: P.hair.gray, glasses: true, arms: ["down", "out"], dress: true })
      + k.line("M168,168 Q196,200 222,210", P.red2, 2.6) + dogSide(k, 220, 262, .9) + arr(k, 160, 104, 210, 104),
  }),
  // correr: the boy runs after the ball
  correr_1: (k) => ({
    bg: k.bg.park(),
    subj: runner(k, { x: 110, y: 256, top: P.red2, bottom: P.blue, hair: "kid", hc: P.hair.brown, age: "kid", mood: "laugh" })
      + speed(k, 52, 170, 1, 4) + k.ball(232, 244, 18, P.gold) + speed(k, 206, 236, 1, 2, 22),
  }),
  // correr: jogging in the park in the morning
  correr_2: (k) => ({
    bg: k.bg.park({ sunX: 60 }),
    subj: runner(k, { x: 168, y: 262, dir: -1, top: P.teal, bottom: P.dark, hair: "pony", hc: P.hair.blond, mood: "happy", shoes: P.red2 })
      + speed(k, 236, 160, -1, 4),
  }),
  // saltar: the cat jumps from the floor onto the table
  saltar_1: (k) => ({
    bg: k.bg.kitchen(),
    subj: k.table(150, 150, 134, 72) + k.cup(256, 150, P.blue2) + ghost(k, catSide(k, 60, 236, .9)) + rot(k, -24, 150, 120, catSide(k, 150, 120, .95, { leap: true }))
      + arc(k, 66, 196, 110, 60, 190, 136),
  }),
  // saltar: the girl jumps on the bed
  saltar_2: (k) => ({
    bg: k.bg.bedroom(),
    subj: k.bed(40, 250, 230, P.purple) + k.person({ x: 160, y: 150, s: .85, age: "kid", hair: "pony", hc: P.hair.brown, top: P.pink, bottom: P.navy, arms: ["up", "up"], mood: "laugh" })
      + k.line("M138,166 q12,8 24,0 M160,170 q12,8 24,0", P.ink, 2.6) + arr(k, 236, 110, 236, 44, P.red2) + arr(k, 236, 70, 236, 136, P.red2) + rot(k, -20, 90, 100, k.E(90, 100, 22, 11, P.paper)),
  }),
  // nadar: swimming in the sea in summer
  nadar_1: (k) => ({
    bg: k.bg.beach(),
    subj: k.R(-5, 190, 310, 40, P.blue2, 0) + swimmer(k, 140, 208, { s: 1.5, cap: null, hair: "short", hc: P.hair.black, skin: P.skin[2] }) + waves(k, 222) + speed(k, 60, 196, 1) + arr(k, 200, 120, 260, 120),
  }),
  // nadar: my sister swims in the pool
  nadar_2: (k) => ({
    bg: poolBg(k),
    subj: swimmer(k, 120, 230, { s: 1.5, cap: P.red2, dir: 1 }) + k.D(`<rect x="130" y="230" width="120" height="30" fill="${CFG.water}" opacity=".0"/>`) + speed(k, 50, 218, 1) + arr(k, 200, 116, 260, 116, P.red2),
  }),
  // subir: carrying a suitcase up the stairs
  subir_1: (k) => ({
    bg: roomBg(k, { wall: P.wall3, frame: false }),
    subj: stairsUp(k, 60, 236, 6, 36, 26) + walker(k, { x: 150, y: 184, s: .9, top: P.red2, bottom: P.navy, hair: "long", hc: P.hair.black, skin: P.skin[2], arms: ["hold", "down"], lean: -6 })
      + suitcase(k, 96, 196) + arr(k, 40, 140, 100, 90, P.teal),
  }),
  // subir: the cat climbs up the tree
  subir_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: k.R(130, 70, 40, 170, P.trunk, 6) + k.C(150, 66, 70, P.leaf) + k.C(96, 96, 40, P.leafD) + k.C(206, 92, 44, P.leaf) + k.R(166, 120, 50, 10, P.trunk, 4)
      + rot(k, -80, 150, 200, catSide(k, 150, 200, .85, { col: P.gray })) + arr(k, 196, 230, 196, 160) + dogSide(k, 70, 262, .8, { sit: true }),
  }),
  // bajar: the boy goes down the slide
  bajar_1: (k) => ({
    bg: k.bg.park(),
    subj: k.R(40, 90, 8, 156, P.grayD, 3) + k.R(72, 90, 8, 156, P.grayD, 3) + [0, 1, 2, 3, 4].map(i => k.R(42, 110 + i * 28, 36, 5, P.grayD, 2)).join("") + k.R(36, 86, 50, 12, P.red2, 3)
      + k.P("M80,88 L250,232 L280,232 L280,246 L246,246 L74,104Z", P.gold) + rot(k, -12, 180, 208, k.person({ x: 180, y: 208, s: .8, age: "kid", legs: "sit", hair: "kid", hc: P.hair.red, top: P.teal, bottom: P.blue, arms: ["up", "up"], mood: "laugh" }))
      + arr(k, 116, 80, 176, 130, P.red2),
  }),
  // bajar: walking down the mountain in the evening
  bajar_2: (k) => ({
    bg: eveningBg(k),
    subj: k.P("M0,96 L60,80 L300,250 V300 H0Z", P.leafD) + k.P("M0,120 L60,104 L300,272 V300 H0Z", P.leaf)
      + rot(k, 16, 110, 160, pack(k, 110, 160, .7, P.gold)) + walker(k, { x: 110, y: 160, s: .7, lean: 16, top: P.red2, bottom: P.navy, hair: "short", hc: P.hair.brown }) + rot(k, 16, 110, 160, straps(k, 110, 160, .7, P.gold))
      + rot(k, 16, 186, 214, pack(k, 186, 214, .7, P.orange)) + walker(k, { x: 186, y: 214, s: .7, lean: 16, top: P.blue2, bottom: P.dark, hair: "pony", hc: P.hair.black, skin: P.skin[3] }) + rot(k, 16, 186, 214, straps(k, 186, 214, .7, P.orange))
      + arr(k, 196, 110, 262, 158, P.red2),
  }),
  // entrar: the teacher comes into the classroom
  entrar_1: (k) => ({
    bg: k.bg.classroom() + k.text(115, 92, "a b c", 22, P.white, 600),
    subj: k.door(16, 236, 70, 150, P.woodL, .35) + walker(k, { x: 112, y: 244, s: .9, top: P.purple, bottom: P.dark, hair: "short", hc: P.hair.gray, glasses: true, must: true, arms: ["down", "hold"] }) + k.book(124, 170, 26, 34, P.red2)
      + arr(k, 150, 116, 196, 116) + desk(k, 190, 268, 90) + k.head({ x: 214, y: 196, r: 16, hair: "pony", hc: P.hair.brown, face: "back" }) + k.head({ x: 258, y: 196, r: 16, hair: "kid", hc: P.hair.black, face: "back" }),
  }),
  // entrar: the dog goes into the house through the open door
  entrar_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<rect y="236" width="300" height="64" fill="${P.grass2}"/>`),
    subj: house(k, 140, 236, 140, 116, { open: .5, wall: P.wall2 }) + dogSide(k, 150, 238, .8, { run: true }) + speed(k, 100, 196, 1, 3, 24) + arr(k, 20, 150, 90, 150) + footprints(k, [[30, 270], [50, 262], [70, 270], [90, 262]], P.brownD, .7),
  }),
  // pasar: a car goes along my street; someone watches from the window
  pasar_1: (k) => ({
    bg: k.bg.street(),
    subj: k.car(168, 270, P.red2, 1.2) + speed(k, 80, 210, 1, 4, 34) + arr(k, 214, 150, 268, 150),
  }),
  // pasar: the train goes over the bridge
  pasar_2: (k) => ({
    bg: riverBg(k, 250),
    subj: k.R(0, 170, 300, 16, P.grayD, 2) + k.P("M30,186 h70 Q65,220 30,260Z", P.gray) + k.P("M200,186 h70 Q235,220 200,260Z", P.gray) + k.R(140, 186, 20, 70, P.gray, 2)
      + train(k, 10, 170, .9) + speed(k, 6, 120, 1, 3, 20) + k.C(220, 76, 10, P.grayL) + k.C(206, 66, 13, P.grayL) + k.C(188, 60, 15, P.grayL),
  }),
  // quedarse: I stay at home, it rains outside
  quedarse_1: (k) => ({
    bg: k.bg.living({ wx: 200, wy: 40 }) + k.D(`<rect x="206" y="46" width="58" height="48" fill="${P.gray}"/>`) + raindrops(k, 210, 48, 262, 90, 10, P.blue),
    subj: k.sofa(60, 236, 180, P.teal) + k.person({ x: 150, y: 228, legs: "sit", top: P.red2, bottom: P.navy, hair: "short", hc: P.hair.brown, arms: ["hold", "hold"], mood: "happy" })
      + k.R(104, 176, 92, 46, P.gold, 10) + k.cup(150, 190, P.white) + k.cat(252, 236, .5, P.gray),
  }),
  // quedarse: the kids stay with grandma while the parents drive off
  quedarse_2: (k) => ({
    bg: k.bg.street(),
    subj: k.person({ x: 70, y: 250, s: .9, hair: "bun", hc: P.hair.gray, glasses: true, top: P.purple, dress: true, arms: ["down", "down"] })
      + k.person({ x: 118, y: 256, s: .75, age: "kid", hair: "kid", hc: P.hair.brown, top: P.red2, arms: ["down", "wave"] }) + k.person({ x: 156, y: 256, s: .75, age: "kid", hair: "pony", hc: P.hair.black, top: P.gold, arms: ["wave", "down"] })
      + k.car(248, 264, P.blue2, .75) + speed(k, 196, 240, 1, 3, 20) + arr(k, 222, 176, 280, 176),
  }),
  // sentarse: I sit down on the sofa (standing ghost, then seated)
  sentarse_1: (k) => ({
    bg: k.bg.living(),
    subj: k.sofa(60, 236, 190, P.blue2) + ghost(k, k.person({ x: 110, y: 236, top: P.red2, bottom: P.dark, hair: "long", hc: P.hair.red })) + k.person({ x: 200, y: 228, legs: "sit", top: P.red2, bottom: P.dark, hair: "long", hc: P.hair.red, arms: ["down", "down"] })
      + arc(k, 134, 80, 190, 50, 196, 92),
  }),
  // sentarse: grandma sits down on the park bench
  sentarse_2: (k) => ({
    bg: k.bg.park(),
    subj: ghost(k, k.person({ x: 60, y: 250, hair: "bun", hc: P.hair.gray, top: P.purple, dress: true })) + bench(k, 100, 250, 160) + k.person({ x: 180, y: 236, legs: "sit", hair: "bun", hc: P.hair.gray, glasses: true, top: P.purple, bottom: P.lilac, arms: ["hold", "down"] })
      + k.L("M224,150 L240,248", P.wood, 5) + arc(k, 84, 90, 140, 56, 160, 100),
  }),
  // levantar: one student raises a hand in class
  levantar_1: (k) => ({
    bg: k.bg.classroom(),
    subj: k.person({ x: 90, y: 236, s: .8, age: "kid", legs: "sit", hair: "kid", hc: P.hair.brown, top: P.teal, arms: ["down", "down"] }) + desk(k, 52, 260, 76)
      + k.person({ x: 206, y: 236, s: .8, age: "kid", legs: "sit", hair: "pony", hc: P.hair.black, top: P.red2, skin: P.skin[2], arms: ["down", "up"], mood: "laugh" }) + desk(k, 168, 260, 76)
      + arr(k, 270, 120, 270, 60, P.gold),
  }),
  // levantar: dad lifts a box above his head
  levantar_2: (k) => ({
    bg: roomBg(k, { wall: P.wall3 }),
    subj: box(k, 112, 40, 76, 54) + k.person({ x: 150, y: 236, top: P.blue2, bottom: P.navy, hair: "short", hc: P.hair.black, beard: true, arms: ["up", "up"], mood: "happy" })
      + arr(k, 66, 160, 66, 90) + arr(k, 234, 160, 234, 90) + box(k, 14, 192, 52, 44) + box(k, 236, 200, 52, 36),
  }),
  // traer: the waiter brings the food to the table
  traer_1: (k) => ({
    bg: restaurantBg(k),
    subj: k.table(16, 170, 110, 46, P.white)
      + k.person({ x: 40, y: 228, s: .85, legs: "sit", hair: "long", hc: P.hair.blond, top: P.teal, arms: ["front", "front"] }) + k.table(16, 170, 110, 46, P.white)
      + walker(k, { x: 214, y: 250, dir: -1, top: P.white, bottom: P.ink, hair: "short", hc: P.hair.black, must: true, arms: ["wave", "down"] }) + tray(k, 168, 116)
      + arr(k, 160, 150, 120, 150),
  }),
  // traer: the dog brings me the ball
  traer_2: (k) => ({
    bg: k.bg.park(),
    subj: dogSide(k, 104, 258, 1.05, { run: true, ball: P.red2 }) + speed(k, 40, 206, 1) + k.person({ x: 232, y: 254, top: P.gold, bottom: P.blue, hair: "short", hc: P.hair.brown, arms: ["out", "down"], mood: "laugh" })
      + arr(k, 110, 130, 168, 130),
  }),
  // empujar: the mother pushes the pram
  empujar_1: (k) => ({
    bg: k.bg.park(),
    subj: walker(k, { x: 90, y: 262, top: P.red2, bottom: P.navy, hair: "long", hc: P.hair.brown, arms: ["down", "front"], lean: 6 }) + stroller(k, 196, 262, P.purple) + arr(k, 166, 140, 230, 140),
  }),
  // empujar: two people push the car
  empujar_2: (k) => ({
    bg: k.bg.street(),
    subj: k.car(220, 262, P.teal, 1.2) + rot(k, 18, 108, 262, k.person({ x: 108, y: 262, top: P.red2, bottom: P.dark, hair: "short", hc: P.hair.brown, arms: ["front", "front"], mood: "angry" }))
      + rot(k, 18, 40, 262, k.person({ x: 40, y: 262, s: .9, top: P.gold, bottom: P.navy, hair: "pony", hc: P.hair.black, arms: ["front", "front"], mood: "angry" })) + arr(k, 180, 110, 250, 110) + ticks(k, 80, 80),
  }),
  // tirar: the boy throws the ball to the dog
  tirar_1: (k) => ({
    bg: k.bg.park(),
    subj: k.person({ x: 76, y: 256, s: .9, age: "kid", top: P.blue2, bottom: P.navy, hair: "kid", hc: P.hair.blond, arms: ["down", "up"], mood: "laugh" }) + dashes(k, "M96,120 Q170,40 222,140")
      + k.ball(222, 150, 13, P.red2) + dogSide(k, 222, 262, .95, { run: true, dir: -1 }),
  }),
  // tirar: I throw the paper ball into the bin
  tirar_2: (k) => ({
    bg: roomBg(k, { wall: P.wallBlue, window: true }) + k.R(20, 40, 90, 60, P.tan, 3) + k.R(30, 50, 26, 20, P.paper, 1) + k.R(64, 56, 34, 26, P.yellow, 1),
    subj: k.person({ x: 80, y: 236, top: P.teal, bottom: P.dark, hair: "short", hc: P.hair.black, skin: P.skin[2], arms: ["down", "out"] })
      + dashes(k, "M146,140 Q200,60 236,158") + paperBall(k, 226, 126, 11) + bin(k, 240, 236, P.green, 56, 72) + paperBall(k, 260, 228, 8),
  }),
  // caer: the apple falls from the tree
  caer_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: appleTree(k, 110, 246, 1.05) + ghost(k, smallApple(k, 196, 140, 10)) + smallApple(k, 200, 196, 11) + k.line("M186,160 v18 M200,152 v20 M214,160 v18", CFG.motion, 3) + arr(k, 240, 130, 240, 200)
      + basket(k, 200, 268, 64, 3),
  }),
  // caer: the glass falls off the table
  caer_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: k.table(20, 140, 180, 76) + k.cat(90, 140, .7, P.orange) + rot(k, 50, 220, 176, glass(k, 220, 176, .6)) + k.D(`<g fill="${P.blue2}"><circle cx="238" cy="196" r="4"/><circle cx="250" cy="208" r="5"/><circle cx="232" cy="214" r="3"/></g>`)
      + arr(k, 270, 150, 270, 220) + puddle(k, 236, 250, 60),
  }),
  // volar: the bird flies over the sea
  volar_1: (k) => ({
    bg: k.bg.beach(),
    subj: k.E(150, 110, 34, 20, P.white) + k.C(180, 96, 15, P.white) + k.P("M194,96 l18,4 l-18,6Z", P.gold) + k.D(`<circle cx="184" cy="92" r="3" fill="${P.ink}"/>`)
      + k.P("M140,104 Q110,40 80,48 Q118,72 150,112Z", P.grayL) + k.P("M150,104 Q170,36 200,40 Q170,70 160,112Z", P.white) + k.P("M118,112 l-24,-8 l6,16Z", P.white)
      + speed(k, 80, 118, 1, 3, 26) + dashes(k, "M20,160 Q60,120 100,120"),
  }),
  // volar: the plane flies very high above the clouds
  volar_2: (k) => ({
    bg: sky(k, P.blue2) + k.flat(`<rect y="200" width="300" height="100" fill="${P.sky}"/>`) + cloud(k, 60, 210, 1.2) + cloud(k, 220, 224, 1.4) + cloud(k, 150, 250, 1.1)
      + k.flat(`<path d="M0,290 L30,262 L60,290 L100,256 L140,290Z" fill="${P.grayD}" opacity=".6"/>`),
    subj: plane(k, 170, 100, 1.1) + k.line("M70,94 H10 M74,104 H20", P.white, 5) + arr(k, 270, 170, 270, 60, P.gold),
  }),
  // girar: top-down crossroads, the car turns left
  girar_1: (k) => ({
    bg: topDownBg(k),
    subj: carTop(k, 172, 210, P.red2, -10) + arrowPath(k, "M172,166 Q172,104 96,104", 96, 104, 140, 104, P.gold, 8),
  }),
  // girar: the girl spins with her arms open
  girar_2: (k) => ({
    bg: k.bg.park(),
    subj: k.D(`<ellipse cx="150" cy="232" rx="90" ry="18" fill="none" stroke="${P.white}" stroke-width="4" opacity=".7"/>`)
      + k.person({ x: 150, y: 236, age: "kid", hair: "long", hc: P.hair.black, top: P.pink, dress: true, arms: ["out", "out"], mood: "laugh", skin: P.skin[2] })
      + arrowPath(k, "M52,136 Q150,90 248,136", 248, 136, 200, 106, P.red2),
  }),
  // moverse: the leaves move in the wind
  moverse_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: rot(k, 10, 110, 246, k.tree(110, 246, 1.3)) + [[190, 90, 30], [220, 130, -20], [250, 80, 50], [210, 180, 10], [270, 150, -40]].map(([x, y, a], i) => k.E(x, y, 10, 5, i % 2 ? P.orange : P.leaf, a)).join("")
      + k.line("M20,80 q40,-20 80,0 t60,0 M10,130 q40,-16 80,0 M30,170 q30,-14 60,0", P.white, 4),
  }),
  // moverse: the baby wriggles in bed
  moverse_2: (k) => ({
    bg: k.bg.bedroom(),
    subj: k.bed(30, 250, 240, P.blue2) + k.head({ x: 74, y: 150, r: 20, hair: "kid", hc: P.hair.blond, mood: "laugh" }) + k.C(110, 170, 7, P.skin[0]) + k.C(214, 164, 7, P.skin[0])
      + k.line("M98,150 q-8,-8 -2,-16 M118,156 q8,-10 2,-18 M206,146 q-6,-10 2,-16 M226,146 q6,-10 -2,-16 M150,138 q10,-8 20,0", CFG.motion, 3),
  }),
  // parar: the bus stops at the bus stop
  parar_1: (k) => ({
    bg: k.bg.street(),
    subj: bus(k, 14, 262, P.gold, { open: true, w: 210 }) + busStop(k, 256, 262)
      + k.R(10, 120, 0, 0, P.white),
  }),
  // parar: the boy stops the ball with his foot
  parar_2: (k) => ({
    bg: fieldBg(k),
    subj: goal(k, 10, 200, 90, 60) + k.person({ x: 170, y: 256, age: "kid", top: P.red2, bottom: P.white, hair: "kid", hc: P.hair.black, skin: P.skin[3], arms: ["out", "down"], mood: "happy" })
      + k.ball(196, 246, 13, P.white) + dashes(k, "M290,240 Q250,236 214,244") + k.line("M184,226 l-6,-8 M196,224 v-10 M208,226 l6,-8", P.ink, 2.6),
  }),
  // cruzar: crossing the street on the zebra crossing
  cruzar_1: (k) => ({
    bg: k.bg.street(),
    subj: k.flat([0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${30 + i * 32}" y="240" width="20" height="58" fill="#fff" opacity=".9"/>`).join("")) + trafficLight(k, 276, 232) + walker(k, { x: 102, y: 274, top: P.teal, bottom: P.navy, hair: "long", hc: P.hair.black, arms: ["down", "hold"] })
      + walker(k, { x: 166, y: 274, age: "kid", s: .9, top: P.red2, bottom: P.blue, hair: "kid", hc: P.hair.black, arms: ["hold", "down"] }) + arr(k, 196, 170, 250, 170),
  }),
  // cruzar: crossing the river on stepping stones
  cruzar_2: (k) => ({
    bg: riverBg(k, 230),
    subj: [[40, 250], [96, 240], [152, 250], [208, 240], [262, 250]].map(([x, y]) => k.E(x, y, 26, 10, P.gray)).join("")
      + walker(k, { x: 96, y: 238, s: .75, age: "kid", top: P.gold, bottom: P.navy, hair: "kid", hc: P.hair.red, arms: ["out", "out"] })
      + walker(k, { x: 200, y: 238, s: .75, age: "kid", top: P.purple, bottom: P.navy, hair: "pony", hc: P.hair.brown, arms: ["out", "out"], skin: P.skin[2] }) + arr(k, 120, 100, 180, 100),
  }),
  // seguir: the dog follows the boy
  seguir_1: (k) => ({
    bg: k.bg.park(),
    subj: walker(k, { x: 204, y: 262, top: P.red2, bottom: P.blue, hair: "kid", hc: P.hair.brown, age: "kid" }) + dogSide(k, 90, 264, .9) + dashes(k, "M136,226 H170")
      + arr(k, 30, 120, 80, 120),
  }),
  // seguir: a line of children follows the teacher
  seguir_2: (k) => ({
    bg: k.bg.street(),
    subj: walker(k, { x: 238, y: 270, s: .9, top: P.purple, bottom: P.dark, hair: "bun", hc: P.hair.brown, arms: ["down", "up"] }) + k.P("M262,110 l32,8 l-32,10Z", P.gold)
      + [[166, P.red2, "kid"], [114, P.teal, "pony"], [62, P.gold, "kid"], [14, P.blue2, "pony"]].map(([x, c, h], i) => walker(k, { x, y: 270, s: .62, age: "kid", top: c, bottom: P.navy, hair: h, hc: [P.hair.black, P.hair.brown, P.hair.red, P.hair.blond][i] })).join(""),
  }),
  // recoger: picking up toys from the floor into a box
  recoger_1: (k) => ({
    bg: k.bg.bedroom(),
    subj: box(k, 186, 186, 90, 54) + teddy(k, 70, 270, .8) + block(k, 118, 274, P.red2) + block(k, 140, 260, P.blue2, 22) + k.ball(36, 262, 12, P.gold)
      + k.person({ x: 150, y: 236, age: "kid", top: P.teal, bottom: P.navy, hair: "kid", hc: P.hair.brown, arms: ["down", "out"], mood: "happy" }) + block(k, 196, 166, P.gold, 22)
      + arr(k, 206, 140, 228, 176, P.red2, 5),
  }),
  // recoger: the woman picks up apples into a basket
  recoger_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: appleTree(k, 70, 236, .9) + [[40, 262], [150, 268], [270, 266]].map(([x, y]) => smallApple(k, x, y, 9)).join("")
      + k.person({ x: 190, y: 250, top: P.leafD, bottom: P.brownD, hair: "long", hc: P.hair.red, arms: ["out", "down"], mood: "happy" }) + basket(k, 248, 254, 62, 3) + smallApple(k, 252, 154, 9),
  }),
  // el paso: the baby takes first steps toward a parent
  paso_1: (k) => ({
    bg: k.bg.living(),
    subj: walker(k, { x: 106, y: 248, s: .6, age: "kid", top: P.gold, bottom: P.white, hair: "kid", hc: P.hair.blond, arms: ["out", "out"], mood: "wow" }) + footprints(k, [[40, 256], [58, 248], [76, 256]], P.brownD, .6)
      + k.person({ x: 236, y: 248, top: P.teal, bottom: P.navy, hair: "long", hc: P.hair.brown, arms: ["out", "front"], mood: "laugh" }) + arr(k, 136, 200, 172, 200),
  }),
  // el paso: footprints in the snow leading to a house
  paso_2: (k) => ({
    bg: snowBg(k) + house(k, 200, 210, 90, 70, { wall: P.wall2 }) + k.P("M30,190 l26,-70 l26,70Z", P.leafD) + k.P("M120,196 l18,-50 l18,50Z", P.leafD),
    subj: k.person({ x: 54, y: 290, s: .8, top: P.red2, bottom: P.navy, hair: "kid", hc: P.hair.black, arms: ["down", "point"], mood: "wow" }) + footprints(k, [[110, 290, -30], [128, 280, -30], [146, 270, -30], [164, 260, -30], [180, 250, -30], [196, 242, -30], [212, 234, -30], [228, 226, -30]].map(([x, y, a], i) => [x + (i % 2 ? 6 : -6), y, a]), P.grayD, 1.3) + k.R(20, 240, 0, 0, P.white),
  }),
  // el camino: the path goes to the river
  camino_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<path d="M0,190 C100,176 200,196 300,182 V206 C200,220 100,200 0,214Z" fill="${CFG.water}"/>`),
    subj: k.P("M90,300 C110,262 170,250 150,224 C140,212 160,204 176,200 L196,202 C178,210 170,214 178,228 C200,262 150,272 170,300Z", P.tan) + signpost(k, 230, 270, -1, P.woodL)
      + k.tree(40, 270, .7) + k.tree(270, 290, .5),
  }),
  // el camino: a long path to the far mountain
  camino_2: (k) => ({
    bg: sky(k) + k.flat(`<path d="M0,180 C80,170 220,190 300,176 V300 H0Z" fill="${P.grass}"/>`),
    subj: mountain(k, 200, 186, 180, 140, P.grayD) + k.P("M70,300 C80,260 160,250 130,220 C110,200 190,200 196,186 L204,186 C200,204 130,206 148,224 C176,254 120,266 140,300Z", P.tan)
      + pack(k, 108, 292, .5, P.gold) + walker(k, { x: 108, y: 292, s: .5, top: P.red2, bottom: P.navy, hair: "short", hc: P.hair.brown }) + straps(k, 108, 292, .5, P.gold),
  }),
  // la carrera: my brother wins the race, breaking the tape
  carrera_1: (k) => ({
    bg: trackBg(k),
    subj: stick(k, 226, 150, 270, P.white, 6) + stick(k, 60, 150, 270, P.white, 6)
      + runner(k, { x: 140, y: 274, top: P.blue2, bottom: P.navy, hair: "kid", hc: P.hair.black, age: "kid", s: 1.05, arms: ["up", "up"], mood: "laugh" })
      + k.L("M60,170 Q120,186 150,200 M160,200 Q200,190 226,170", P.red2, 3) + runner(k, { x: 30, y: 286, s: .6, top: P.gold, bottom: P.dark, hair: "kid", hc: P.hair.brown, age: "kid" }),
  }),
  // la carrera: a car race with a chequered flag
  carrera_2: (k) => ({
    bg: trackBg(k).replace(CFG.track, CFG.road),
    subj: k.car(190, 280, P.red2, 1) + speed(k, 120, 240, 1, 3, 24) + k.car(70, 246, P.blue2, .8) + speed(k, 14, 216, 1, 3, 18)
      + stick(k, 270, 80, 200, P.grayD, 5) + checker(k, 228, 80, 42, 30) + k.D(`<circle cx="190" cy="248" r="10" fill="#fff"/><circle cx="70" cy="220" r="8" fill="#fff"/>`) + k.text(190, 253, "1", 13) + k.text(70, 224, "2", 11),
  }),
  // el salto: the dog makes a high jump over a fence
  salto_1: (k) => ({
    bg: k.bg.park(),
    subj: [0, 1, 2].map(i => k.R(124 + i * 22, 180, 10, 80, P.white, 2)).join("") + k.R(116, 190, 72, 8, P.white, 2) + k.R(116, 220, 72, 8, P.white, 2)
      + rot(k, -10, 156, 140, dogSide(k, 156, 140, .85, { run: true })) + dashes(k, "M60,250 Q150,40 250,250"),
  }),
  // el salto: the girl's long jump into the sand
  salto_2: (k) => ({
    bg: trackBg(k),
    subj: k.R(170, 250, 130, 40, CFG.sand, 4) + k.R(40, 254, 20, 8, P.white, 1) + k.line("M200,248 v-8 M230,248 v-8 M260,248 v-8", P.white, 3)
      + runner(k, { x: 150, y: 196, top: P.purple, bottom: P.navy, hair: "pony", hc: P.hair.black, skin: P.skin[2], arms: ["up", "up"], lean: 0 }) + dashes(k, "M50,250 Q140,60 240,250"),
  }),
  // despacio: the tortoise walks slowly
  despacio_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: tortoise(k, 150, 250, 1.8) + k.D(`<path d="M30,250 h40" stroke="${P.grayD}" stroke-width="3" stroke-dasharray="4 8"/>`)
      + k.P("M250,214 q10,-30 30,0 q-14,10 -30,0Z", P.leaf) + k.P("M262,214 q10,-24 24,0Z", P.leafD),
  }),
  // despacio: grandpa goes up the stairs slowly with a cane
  despacio_2: (k) => ({
    bg: roomBg(k, { wall: P.wallGreen, frame: true }),
    subj: stairsUp(k, 70, 236, 6, 36, 26) + walker(k, { x: 150, y: 210, s: .9, top: P.brown, bottom: P.dark, hair: "bald", hc: P.hair.gray, glasses: true, must: true, arms: ["out", "down"], lean: -4 })
      + k.L("M100,136 L96,212", P.wood, 5),
  }),
  // deprisa: running fast because I'm late
  deprisa_1: (k) => ({
    bg: k.bg.street() + k.clock(150, 60, 26),
    subj: runner(k, { x: 150, y: 262, top: P.red2, bottom: P.navy, hair: "short", hc: P.hair.brown, mood: "wow", arms: ["back", "front"] }) + speed(k, 80, 160, 1, 4, 40),
  }),
  // deprisa: walking quickly in the rain
  deprisa_2: (k) => ({
    bg: k.bg.street() + k.flat(`<rect width="300" height="300" fill="${P.navy}" opacity=".25"/>`) + raindrops(k, 0, 0, 300, 230, 40, P.blueL),
    subj: walker(k, { x: 104, y: 262, top: P.gold, bottom: P.navy, hair: "short", hc: P.hair.black, arms: ["up", "up"], mood: "wow", lean: 8 }) + k.R(70, 108, 70, 14, P.red2, 6)
      + walker(k, { x: 200, y: 262, top: P.teal, bottom: P.dark, hair: "long", hc: P.hair.brown, arms: ["up", "up"], mood: "wow", lean: 8 }) + k.R(166, 108, 70, 14, P.blue2, 6) + speed(k, 50, 190, 1, 3, 30),
  }),
  // quieto: the dog sits still and waits for the treat
  quieto_1: (k) => ({
    bg: k.bg.kitchen(),
    subj: dogSide(k, 100, 256, 1.2, { sit: true }) + k.E(196, 250, 30, 9, P.red2) + k.E(196, 244, 22, 5, P.brown)
      + k.person({ x: 236, y: 236, top: P.blue2, bottom: P.navy, hair: "short", hc: P.hair.brown, arms: ["point", "down"], mood: "happy" }),
  }),
  // quieto: the kids stay still for the photo
  quieto_2: (k) => ({
    bg: k.bg.park(),
    subj: camera(k, 250, 262) + k.person({ x: 70, y: 252, s: .8, age: "kid", top: P.red2, hair: "kid", hc: P.hair.brown, arms: ["down", "down"] })
      + k.person({ x: 124, y: 252, s: .8, age: "kid", top: P.gold, hair: "pony", hc: P.hair.black, skin: P.skin[2], arms: ["down", "down"] })
      + k.person({ x: 178, y: 252, s: .8, age: "kid", top: P.teal, hair: "kid", hc: P.hair.red, arms: ["down", "down"] }) + k.line("M236,144 l-12,-8 M236,156 h-14 M236,168 l-12,8", P.gold, 3),
  }),
  // ¡vamos!: mum at the door calls the kid, it's late
  vamos_1: (k) => ({
    bg: roomBg(k, { wall: P.wall2 }) + k.clock(150, 62, 26),
    subj: k.door(206, 236, 74, 150, P.woodL, .4) + k.person({ x: 226, y: 236, hair: "long", hc: P.hair.black, top: P.red2, bottom: P.navy, skin: P.skin[2], arms: ["wave", "point"].reverse(), mood: "wow" })
      + runner(k, { x: 96, y: 256, age: "kid", top: P.gold, bottom: P.blue, hair: "kid", hc: P.hair.black, skin: P.skin[2] }) + speed(k, 38, 180, 1),
  }),
  // ¡vamos!: fans cheer for the team
  vamos_2: (k) => ({
    bg: fieldBg(k),
    subj: goal(k, 100, 250, 120, 80) + k.ball(182, 236, 12, P.white) + k.person({ x: 60, y: 300, top: P.red2, bottom: P.navy, hair: "short", hc: P.hair.brown, arms: ["up", "up"], mood: "laugh" })
      + k.person({ x: 240, y: 300, top: P.red2, bottom: P.navy, hair: "long", hc: P.hair.blond, arms: ["up", "wave"], mood: "laugh" }),
  }),
  // ¡cuidado!: wet floor sign, a person stepping carefully
  cuidado_1: (k) => ({
    bg: k.bg.store(),
    subj: puddle(k, 150, 262, 130) + wetSign(k, 70, 262) + rot(k, -12, 200, 262, k.person({ x: 200, y: 262, top: P.blue2, bottom: P.dark, hair: "short", hc: P.hair.brown, arms: ["up", "out"], mood: "wow" })),
  }),
  // ¡cuidado!: an adult stops the child, a car is coming
  cuidado_2: (k) => ({
    bg: k.bg.street(),
    subj: k.person({ x: 60, y: 236, top: P.purple, bottom: P.navy, hair: "long", hc: P.hair.brown, arms: ["down", "out"], mood: "wow" }) + k.person({ x: 118, y: 236, s: .8, age: "kid", top: P.gold, bottom: P.blue, hair: "kid", hc: P.hair.black, mood: "wow" })
      + k.car(236, 290, P.red2, .9) + arr(k, 290, 200, 196, 200),
  }),
  // a pie: going to school on foot
  a_pie_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<rect x="184" y="80" width="116" height="156" fill="${P.wall2}"/><path d="M178,84 L242,40 L306,84Z" fill="${P.red}"/>` + [0, 1].map(i => `<rect x="${196 + i * 54}" y="100" width="36" height="30" fill="${P.blueL}"/>`).join("") + `<rect x="222" y="170" width="40" height="66" fill="${P.wood}"/>`) + k.clock(242, 66, 14) + k.flat(`<rect y="236" width="300" height="64" fill="${P.grayL}"/>`),
    subj: pack(k, 116, 270, .64, P.teal) + walker(k, { x: 116, y: 270, age: "kid", top: P.red2, bottom: P.navy, hair: "pony", hc: P.hair.brown, arms: ["down", "down"] }) + straps(k, 116, 270, .64, P.teal) + footprints(k, [[30, 280], [52, 272], [74, 280]], P.grayD, .8)
      + arr(k, 150, 150, 196, 150),
  }),
  // a pie: dad walks to work and leaves the car parked
  a_pie_2: (k) => ({
    bg: k.bg.street(),
    subj: k.car(80, 272, P.blue2, .9) + walker(k, { x: 206, y: 272, top: P.navy, bottom: P.navy, hair: "short", hc: P.hair.black, beard: true, arms: ["down", "down"] }) + briefcase(k, 242, 228) + arr(k, 240, 110, 290, 110),
  }),
  // de pie: standing on the bus holding the rail, others sit
  de_pie_1: (k) => ({
    bg: busInsideBg(k),
    subj: k.R(0, 30, 300, 6, P.grayD, 3) + k.person({ x: 150, y: 262, top: P.red2, bottom: P.navy, hair: "long", hc: P.hair.brown, arms: ["down", "up"] }) + k.L("M190,36 L190,104", P.grayD, 4) + k.D(`<circle cx="190" cy="112" r="9" fill="none" stroke="${P.dark}" stroke-width="4"/>`)
      + k.R(10, 190, 80, 50, P.blue, 8) + k.person({ x: 50, y: 236, s: .8, legs: "sit", top: P.gold, hair: "short", hc: P.hair.black, arms: ["hold", "hold"] })
      + k.R(212, 190, 80, 50, P.blue, 8) + k.person({ x: 252, y: 236, s: .8, legs: "sit", top: P.teal, hair: "bun", hc: P.hair.gray, glasses: true, arms: ["hold", "hold"] }),
  }),
  // de pie: grandma sits, I stand
  de_pie_2: (k) => ({
    bg: k.bg.living(),
    subj: k.chair(70, 236, P.woodL) + k.person({ x: 100, y: 230, legs: "sit", top: P.purple, bottom: P.lilac, hair: "bun", hc: P.hair.gray, glasses: true, arms: ["hold", "hold"] })
      + k.person({ x: 210, y: 236, top: P.teal, bottom: P.navy, hair: "kid", hc: P.hair.brown, arms: ["point", "down"], mood: "happy" }),
  }),
  // dar una vuelta: a walk around the park pond
  dar_una_vuelta_1: (k) => ({
    bg: k.bg.outdoor(),
    subj: k.E(150, 250, 70, 18, CFG.water) + arrowPath(k, "M60,250 Q60,210 150,210 Q240,210 240,248", 240, 248, 240, 220, P.gold, 5)
      + walker(k, { x: 100, y: 222, s: .7, top: P.red2, bottom: P.navy, hair: "long", hc: P.hair.black }) + walker(k, { x: 140, y: 222, s: .7, top: P.blue2, bottom: P.dark, hair: "short", hc: P.hair.brown }),
  }),
  // dar una vuelta: a bike ride
  dar_una_vuelta_2: (k) => ({
    bg: k.bg.park(),
    subj: cyclist(k, 150, 262, { top: P.red2 }) + speed(k, 80, 190, 1, 4, 34) + arr(k, 204, 110, 256, 110),
  }),
};
