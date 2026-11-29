// Transporte y viajes: vehicles, travel things and travel verbs.
// Helpers first (vehicles, travel props, settings), then one scene per sentence.
import { PAL as P } from "../src/kit.mjs";

// ---------------------------------------------------------------- basics
const ring = (k, x, y, r, c, w) => k.L(`M${x - r},${y} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0`, c, w);
const dring = (x, y, r, c, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const tyre = (k, x, y, r) => k.C(x, y, r, P.dark) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .5}" fill="${P.grayL}"/><circle cx="${x}" cy="${y}" r="${r * .18}" fill="${P.grayD}"/>`);
const speed = (k, x, y, n = 3, len = 40, c = P.white, gap = 12) => [...Array(n)].map((_, i) => k.line(`M${x},${y + i * gap} h${-len + (i % 2) * 12}`, c, 3.5)).join("");
const cloud = (k, x, y, s = 1, c = P.cloud) => k.E(x, y, 34 * s, 13 * s, c) + k.E(x - 14 * s, y - 8 * s, 16 * s, 12 * s, c) + k.E(x + 10 * s, y - 12 * s, 18 * s, 14 * s, c);
const drops = (k, pts, c = P.blue2) => pts.map(([x, y]) => k.D(`<path d="M${x},${y} q-4,7 0,9 q4,-2 0,-9Z" fill="${c}"/>`)).join("");
const sweat = (k, x, y) => drops(k, [[x, y], [x + 8, y + 10]], P.blueL);
const qmark = (k, x, y, size = 34, c = P.red2) => k.D(`<circle cx="${x}" cy="${y - size * .35}" r="${size * .62}" fill="${P.white}" opacity=".9"/>`) + k.text(x, y, "?", size, c, 900);
// a clock that can show any time
const clockT = (k, x, y, r, h, m = 0, rim = P.dark) => {
  const am = m / 60 * 2 * Math.PI, ah = ((h % 12) + m / 60) / 12 * 2 * Math.PI;
  return k.C(x, y, r, P.paper) + k.D(dring(x, y, r, rim, r * .14) + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${x + Math.sin(a) * r * .76}" cy="${y - Math.cos(a) * r * .76}" r="${r * .06}" fill="${P.dark}"/>`; }).join("")
    + `<path d="M${x},${y} L${x + Math.sin(ah) * r * .48},${y - Math.cos(ah) * r * .48}" stroke="${P.ink}" stroke-width="${r * .13}" stroke-linecap="round"/><path d="M${x},${y} L${x + Math.sin(am) * r * .7},${y - Math.cos(am) * r * .7}" stroke="${P.ink}" stroke-width="${r * .08}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r * .08}" fill="${P.red2}"/>`);
};
const hangClock = (k, x, y, r, h, m = 0) => k.R(x - 2, 0, 4, y - r, P.grayD, 1) + clockT(k, x, y, r, h, m);
// a peaked uniform cap drawn over a k.person head (hy = head centre, r = head radius)
const ucap = (k, x, hy, r, c = P.navy) => k.P(`M${x - r * .98},${hy - r * .42} Q${x - r * .9},${hy - r * 1.25} ${x},${hy - r * 1.22} Q${x + r * .9},${hy - r * 1.25} ${x + r * .98},${hy - r * .42}Z`, c) + k.E(x, hy - r * .44, r * 1.08, r * .2, P.ink) + k.D(`<circle cx="${x}" cy="${hy - r * .8}" r="${r * .16}" fill="${P.gold}"/>`);
const helmet = (k, x, hy, r, c = P.red2) => k.P(`M${x - r * 1.12},${hy + r * .1} Q${x - r * 1.15},${hy - r * 1.3} ${x},${hy - r * 1.3} Q${x + r * 1.15},${hy - r * 1.3} ${x + r * 1.12},${hy + r * .1} L${x + r * .9},${hy + r * .1} Q${x + r * .8},${hy - r * .5} ${x},${hy - r * .55} Q${x - r * .8},${hy - r * .5} ${x - r * .9},${hy + r * .1}Z`, c) + k.D(`<path d="M${x - r * .5},${hy - r * 1.05} q${r * .5},${-r * .2} ${r},0" stroke="#fff8" stroke-width="${r * .12}" fill="none" stroke-linecap="round"/>`);
// head + shoulders, for faces seen in vehicle windows
const bust = (k, x, y, r, o = {}) => k.R(x - r * 1.15, y + r * .8, r * 2.3, r * 1.3, o.top || P.blue, r * .5) + k.head({ x, y, r, ...o });
// head centre of a standing k.person
const hy = (y, s = 1, kid = false) => y - 124 * s * (kid ? .8 : 1);

// a shape with a hole cut out (evenodd), e.g. a hillside with a tunnel mouth
const holed = (k, d, c) => k.sil ? `<path d="${d}" fill-rule="evenodd" fill="#fff" stroke="#fff" stroke-width="18" stroke-linejoin="round"/>` : `<path d="${d}" fill-rule="evenodd" fill="${c}"/>`;

// ---------------------------------------------------------------- vehicles
// car seen from the side, facing right (flip faces left). x = centre, y = ground. front/back: head options for people inside.
const car = (k, x, y, o = {}) => {
  const { c = P.red2, s = 1, front = null, back = null, noFront = false, flip = false, wheel = !!front } = o, u = s;
  const X = (v) => x + (flip ? -v : v) * u, Y = (v) => y - v * u;
  let g = k.P(`M${X(-84)},${Y(18)} V${Y(50)} Q${X(-84)},${Y(60)} ${X(-72)},${Y(61)} L${X(-46)},${Y(64)} L${X(-24)},${Y(100)} H${X(38)} L${X(62)},${Y(64)} L${X(84)},${Y(59)} Q${X(94)},${Y(56)} ${X(94)},${Y(46)} V${Y(18)}Z`, c);
  g += k.P(`M${X(-40)},${Y(66)} L${X(-21)},${Y(94)} H${X(6)} V${Y(66)}Z M${X(12)},${Y(66)} V${Y(94)} H${X(34)} L${X(54)},${Y(66)}Z`, P.blueL);
  if (back) g += k.head({ x: X(-10), y: Y(78), r: 11 * u, ...back });
  if (front) g += k.head({ x: X(24), y: Y(78), r: 11 * u, ...front });
  if (wheel) g += k.line(`M${X(40)},${Y(84)} L${X(46)},${Y(68)}`, P.ink, 3.4 * u);
  g += k.line(`M${X(9)},${Y(64)} V${Y(24)} M${X(-46)},${Y(64)} V${Y(28)}`, "#0003", 2 * u) + k.line(`M${X(14)},${Y(54)} h${(flip ? -10 : 10) * u} M${X(-38)},${Y(54)} h${(flip ? -10 : 10) * u}`, "#0005", 3 * u);
  g += k.E(X(90), Y(44), 5 * u, 7 * u, P.gold) + k.R(Math.min(X(-86), X(-80)), Y(44), 6 * u, 10 * u, P.redD, 2);
  g += k.R(Math.min(X(-90), X(-70)), Y(24), 20 * u, 7 * u, P.grayD, 3) + k.R(Math.min(X(80), X(100)), Y(24), 20 * u, 7 * u, P.grayD, 3);
  g += tyre(k, X(-50), Y(18), 17 * u);
  g += noFront ? k.C(X(58), Y(18), 9 * u, P.grayD) + k.D([0, 1, 2, 3, 4].map(i => `<circle cx="${X(58) + Math.cos(i * 1.256) * 5 * u}" cy="${Y(18) + Math.sin(i * 1.256) * 5 * u}" r="${1.3 * u}" fill="${P.grayL}"/>`).join("")) : tyre(k, X(58), Y(18), 17 * u);
  return g;
};
const taxi = (k, x, y, o = {}) => {
  const u = o.s || 1, X = (v) => x + (o.flip ? -v : v) * u, Y = (v) => y - v * u, libre = o.libre;
  return k.R(X(4) - 20 * u, Y(114), 40 * u, 14 * u, libre ? P.leafD : P.white, 4) + k.text(X(4), Y(103.5), libre ? "LIBRE" : "TAXI", 10.5 * u, libre ? P.white : P.ink, 900)
    + car(k, x, y, { c: P.gold, ...o }) + k.D(`<rect x="${Math.min(X(-84), X(94))}" y="${Y(42)}" width="${178 * u}" height="${7 * u}" fill="${P.ink}" opacity=".85"/>` + [...Array(11)].map((_, i) => `<rect x="${Math.min(X(-84), X(94)) + i * 16 * u}" y="${Y(42)}" width="${8 * u}" height="${3.5 * u}" fill="#fff"/><rect x="${Math.min(X(-84), X(94)) + i * 16 * u + 8 * u}" y="${Y(38.5)}" width="${8 * u}" height="${3.5 * u}" fill="#fff"/>`).join(""))
    + (libre ? k.C(X(30), Y(120), 5 * u, "#5fd068") : "");
};
// bus seen from the side, facing right. x = left end, y = ground. faces: 4 window heads (or null), driver: head options.
const bus = (k, x, y, o = {}) => {
  const { c = P.gold, s = 1, faces = [], driver = null, door = "shut", route = null, stripe = P.white } = o, u = s;
  const X = (v) => x + v * u, Y = (v) => y - v * u;
  let g = k.R(X(0), Y(116), 238 * u, 98 * u, c, 14 * u);
  g += k.R(X(0), Y(52), 238 * u, 8 * u, stripe, 2) + k.R(X(0), Y(26), 238 * u, 8 * u, P.grayD, 3);
  for (let i = 0; i < 4; i++) {
    const wx = X(10 + i * 37); g += k.R(wx, Y(102), 31 * u, 36 * u, P.blueL, 4 * u);
    const f = faces[i]; if (f) g += bust(k, wx + 15.5 * u, Y(83), 10 * u, f);
  }
  g += door === "open" ? k.R(X(160), Y(104), 28 * u, 80 * u, "#4a4f5c", 3) + k.R(X(160), Y(34), 28 * u, 6 * u, P.grayL, 2) + k.R(X(154), Y(104), 6 * u, 80 * u, P.blueL, 2)
    : k.R(X(160), Y(104), 28 * u, 80 * u, P.blueL, 3) + k.line(`M${X(174)},${Y(102)} V${Y(26)}`, P.grayD, 2.4 * u);
  g += k.R(X(200), Y(108), 34 * u, 56 * u, P.blueL, 6 * u);
  if (driver) g += bust(k, X(214), Y(86), 11 * u, driver) + k.line(`M${X(222)},${Y(66)} l${8 * u},${-14 * u}`, P.ink, 3.4 * u);
  if (route) g += k.R(X(202), Y(122), 30 * u, 13 * u, P.ink, 3) + k.text(X(217), Y(112), route, 11 * u, P.gold, 900);
  g += k.E(X(234), Y(38), 4 * u, 6 * u, P.white) + tyre(k, X(48), Y(18), 18 * u) + tyre(k, X(206), Y(18), 18 * u);
  return g;
};
// modern train, facing right. x = left end, y = ground (rail).
const train = (k, x, y, o = {}) => {
  const { c = P.white, s = 1, len = 270, accent = P.red2, faces = [], nose = true } = o, u = s, X = (v) => x + v * u, Y = (v) => y - v * u;
  let g = k.P(`M${X(0)},${Y(14)} V${Y(98)} Q${X(0)},${Y(108)} ${X(10)},${Y(108)} H${X(len - (nose ? 64 : 10))} ${nose ? `Q${X(len - 12)},${Y(106)} ${X(len)},${Y(40)}` : `Q${X(len)},${Y(108)} ${X(len)},${Y(98)}`} V${Y(14)}Z`, c);
  g += k.R(X(0), Y(48), (len - (nose ? 4 : 0)) * u, 10 * u, accent, 2);
  if (nose) g += k.P(`M${X(len - 54)},${Y(100)} Q${X(len - 22)},${Y(98)} ${X(len - 10)},${Y(68)} H${X(len - 54)}Z`, P.navy) + k.E(X(len - 8), Y(30), 4 * u, 5 * u, P.gold);
  const n = Math.floor((len - (nose ? 70 : 16)) / 38);
  for (let i = 0; i < n; i++) {
    const wx = X(10 + i * 38); g += k.R(wx, Y(94), 28 * u, 30 * u, P.blueL, 4 * u);
    const f = faces[i]; if (f) g += bust(k, wx + 14 * u, Y(80), 9 * u, f);
  }
  g += k.R(X(14), Y(18), len * u - 28 * u, 8 * u, P.dark, 3);
  for (const wx of [30, 58, len - 74, len - 46]) g += k.C(X(wx), Y(9), 9 * u, P.ink) + k.D(`<circle cx="${X(wx)}" cy="${Y(9)}" r="${3 * u}" fill="${P.gray}"/>`);
  return g;
};
const rails = (k, x1, x2, y) => k.flat(`<rect x="${x1}" y="${y}" width="${x2 - x1}" height="5" fill="${P.grayD}"/>` + [...Array(Math.ceil((x2 - x1) / 20))].map((_, i) => `<rect x="${x1 + i * 20}" y="${y + 5}" width="10" height="5" fill="${P.brownD}"/>`).join(""));
// plane in side view, facing right, around (cx, cy). Use flip for left.
const plane = (k, cx, cy, s = 1, o = {}) => {
  const { c = P.white, tail = P.red2, flip = false, door = false } = o;
  const g = k.P("M-98,-16 L-120,-64 H-96 L-64,-18Z", tail) + k.P("M-4,-12 L-34,-38 H-20 L22,-12Z", P.grayD)
    + k.P("M-112,-8 Q-112,-21 -92,-21 H78 Q117,-19 123,2 Q117,19 80,21 H-78 Q-104,19 -112,-8Z", c)
    + k.line("M-104,8 H104", tail, 3.5) + k.D([...Array(10)].map((_, i) => `<circle cx="${-72 + i * 15}" cy="-6" r="3.6" fill="${P.blue}"/>`).join(""))
    + k.P("M93,-15 Q110,-13 116,-4 H96Z", P.navy) + (door ? k.R(66, -14, 13, 28, P.grayD, 3) : "")
    + k.P("M-104,-2 L-126,10 H-104 L-88,0Z", tail) + k.P("M-16,6 L-58,48 H-36 L30,6Z", P.grayL) + k.R(-34, 24, 34, 14, P.grayD, 7);
  return k.g(`translate(${cx} ${cy}) scale(${flip ? -s : s} ${s})`, g);
};
// big ship with a strip of water at the waterline (cx, y)
const ship = (k, cx, y, s = 1, o = {}) => {
  const { c = P.red2, deck = [], flip = false, water = true } = o;
  let g = k.R(6, -122, 20, 44, c, 4) + k.D(`<rect x="6" y="-112" width="20" height="7" fill="${P.ink}"/>`);
  g += k.R(-54, -64, 104, 40, P.white, 6) + k.R(-34, -88, 64, 28, P.white, 6) + k.D(`<rect x="-28" y="-82" width="52" height="10" rx="3" fill="${P.blue}"/>` + [-40, -18, 4, 26].map(x => `<circle cx="${x + 6}" cy="-44" r="5" fill="${P.blue2}"/>`).join(""));
  deck.forEach((f, i) => { if (f) g += bust(k, -40 + i * 26, -64 - 12, 9, f); });
  if (deck.length) g += k.line("M-56,-64 H52 M-56,-56 H52 " + [...Array(10)].map((_, i) => `M${-54 + i * 12},-64 v8`).join(" "), P.grayD, 2);
  g += k.P("M-104,-28 H108 L84,18 H-80Z", P.navy) + k.R(-104, -28, 212, 9, c, 2) + k.D([-70, -46, -22, 2, 26, 50].map(x => `<circle cx="${x}" cy="-4" r="3.4" fill="${P.gold}"/>`).join(""));
  if (water) g += k.P("M-124,10 q14,-8 28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 V26 H-124Z", P.blue2);
  return k.g(`translate(${cx} ${y}) scale(${flip ? -s : s} ${s})`, g);
};
const rowboat = (k, cx, y, s = 1, c = P.woodL) => k.g(`translate(${cx} ${y}) scale(${s})`, k.P("M-74,-20 H74 Q66,10 42,16 H-42 Q-66,10 -74,-20Z", c) + k.line("M-66,-6 H66 M-54,6 H54", P.wood, 2.5) + k.R(-76, -24, 152, 7, P.wood, 3));
// bicycle, x = centre, y = ground
const bike = (k, x, y, s = 1, c = P.teal) => {
  const g = ring(k, -40, -28, 26, P.ink, 5) + ring(k, 40, -28, 26, P.ink, 5)
    + k.D(`<g stroke="${P.grayD}" stroke-width="1.4">` + [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 6, dx = Math.cos(a) * 24, dy = Math.sin(a) * 24; return `<path d="M${-40 - dx},${-28 - dy} L${-40 + dx},${-28 + dy} M${40 - dx},${-28 - dy} L${40 + dx},${-28 + dy}"/>`; }).join("") + "</g>")
    + k.L("M-40,-28 L-4,-28 L-16,-72 Z M-14,-64 L28,-66 L-4,-28 M28,-66 L40,-28 M28,-66 L24,-82", c, 6)
    + k.L("M18,-86 L32,-84 L36,-78", P.ink, 4.5) + k.E(-18, -76, 13, 4.5, P.ink) + k.C(-4, -28, 6, P.grayD) + k.L("M-4,-28 l8,10", P.grayD, 3) + k.C(-40, -28, 4, P.grayD) + k.C(40, -28, 4, P.grayD);
  return k.g(`translate(${x} ${y}) scale(${s})`, g);
};
// someone riding (front-facing torso over a side-view frame). base = ground under the bike; seat = saddle height above ground.
const rider = (k, x, base, seat, o = {}) => k.person({ legs: "sit", arms: ["hip", "down"], ...o, x, y: base - (seat - 52 * (o.s || 1)) });
const moto = (k, x, y, s = 1, c = P.red2, flip = false) => {
  const g = k.L("M-8,-24 L-52,-20", P.grayL, 6) + tyre(k, -46, -22, 22) + tyre(k, 48, -22, 22)
    + k.P("M-68,-38 Q-62,-50 -42,-48 L-30,-40 H-50Z", c) + k.R(-18, -44, 32, 22, P.grayD, 5) + k.L("M30,-68 L48,-22", P.grayD, 6)
    + k.P("M-48,-52 Q-42,-62 -20,-60 H-2 Q10,-76 30,-72 Q42,-68 38,-54 L22,-40 H-32 Q-46,-40 -48,-52Z", c) + k.P("M-50,-54 Q-46,-64 -24,-62 H-2 L-6,-54 H-48Z", P.ink)
    + k.L("M26,-74 L34,-88 L46,-86", P.ink, 4.5) + k.C(42, -64, 7, P.gold) + k.P("M30,-40 Q48,-52 66,-40 L62,-36 Q48,-46 34,-36Z", c);
  return k.g(`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`, g);
};
// truck facing right, x = centre, y = ground. load: "box" | "fruit"
const truck = (k, x, y, s = 1, o = {}) => {
  const { c = P.blue2, load = "box" } = o;
  let g = k.R(-126, -30, 226, 12, P.dark, 3);
  if (load === "fruit") {
    const fruit = [[-108, -74, P.red2], [-88, -80, P.orange], [-66, -76, P.red2], [-44, -82, P.orange], [-22, -76, P.red2], [-100, -94, P.orange], [-76, -98, P.red2], [-52, -100, P.leaf], [-28, -96, P.orange], [-6, -80, P.leaf], [-62, -116, P.red2], [-38, -114, P.orange], [-86, -112, P.leaf]];
    g += fruit.map(([fx, fy, fc]) => k.C(fx, fy, 12, fc) + k.D(`<path d="M${fx},${fy - 11} q2,-6 6,-7" stroke="${P.brownD}" stroke-width="2" fill="none"/><ellipse cx="${fx - 4}" cy="${fy - 4}" rx="3" ry="5" fill="#fff" opacity=".45"/>`)).join("");
    g += k.P("M-40,-104 q14,18 34,-4 q-3,-2 -6,0 q-12,12 -24,0Z", P.gold) + k.P("M-104,-118 q14,18 34,-4 q-3,-2 -6,0 q-12,12 -24,0Z", P.gold);
    g += k.R(-126, -78, 154, 50, P.woodL, 4) + k.line("M-126,-62 H28 M-126,-46 H28", P.wood, 2.4) + k.line("M-90,-78 V-30 M-50,-78 V-30 M-10,-78 V-30", P.wood, 2.4);
  } else g += k.R(-126, -128, 154, 100, P.cream, 6) + k.D(`<rect x="-112" y="-108" width="126" height="16" rx="4" fill="${c}"/><rect x="-112" y="-84" width="80" height="8" rx="3" fill="${c}" opacity=".6"/>`);
  g += k.P("M34,-30 V-90 Q34,-100 44,-100 H70 Q84,-100 92,-84 L100,-64 V-30Z", c) + k.P("M48,-92 H70 Q78,-92 84,-80 L90,-66 H48Z", P.blueL)
    + k.line("M56,-58 h10", "#0005", 3) + k.E(98, -46, 4, 6, P.gold) + k.R(92, -36, 14, 8, P.grayD, 3)
    + tyre(k, -96, -16, 17) + tyre(k, -58, -16, 17) + tyre(k, 70, -16, 17);
  return k.g(`translate(${x} ${y}) scale(${s})`, g);
};
const scooter = (k, x, y, s = 1, c = P.teal) => k.g(`translate(${x} ${y}) scale(${s})`, k.R(-44, -20, 80, 9, c, 4) + k.L("M34,-16 L28,-96", P.grayD, 6) + k.R(14, -101, 28, 6, P.ink, 3) + tyre(k, -38, -9, 10) + tyre(k, 36, -9, 10));

// ---------------------------------------------------------------- travel things
const suitcase = (k, x, y, w = 60, h = 80, c = P.teal, o = {}) => {
  let g = o.trolley ? k.L(`M${x + w * .3},${y - h} V${y - h - 40} H${x + w * .7} V${y - h}`, P.grayD, 5) : k.L(`M${x + w * .32},${y - h - 2} V${y - h - 14} H${x + w * .68} V${y - h - 2}`, P.ink, 5);
  g += k.C(x + 10, y - 3, 5, P.ink) + k.C(x + w - 10, y - 3, 5, P.ink) + k.R(x, y - h - 6, w, h, c, 9);
  g += k.D(`<path d="M${x + w * .3},${y - h} V${y - 12} M${x + w * .7},${y - h} V${y - 12}" stroke="#0002" stroke-width="5"/>`);
  if (o.tag) g += k.R(x + w - 14, y - h + 6, 14, 10, P.gold, 2);
  return g;
};
const openSuitcase = (k, x, y, w = 120, c = P.teal) => k.R(x, y - 120, w, 74, c, 9) + k.R(x + 8, y - 112, w - 16, 58, P.blueL, 6)
  + k.R(x, y - 54, w, 54, c, 9) + k.R(x + 8, y - 54, w - 16, 14, P.navy, 2);
const tshirt = (k, x, y, s = 1, c = P.red) => k.P(`M${x - 18 * s},${y - 34 * s} l${-14 * s},${10 * s} l${6 * s},${10 * s} l${8 * s},${-4 * s} v${18 * s} h${36 * s} v${-18 * s} l${8 * s},${4 * s} l${6 * s},${-10 * s} l${-14 * s},${-10 * s} q${-18 * s},${8 * s} ${-36 * s},0Z`, c);
const folded = (k, x, y, w, h, c, stripe) => k.R(x, y - h, w, h, c, 3) + k.D(`<path d="M${x + 3},${y - h * .45} h${w - 6}" stroke="${stripe || "#0002"}" stroke-width="2.5"/>`);
const passport = (k, x, y, w = 44, h = 60, o = {}) => {
  if (o.open) return k.R(x, y, w * 2, h, P.redD, 4) + k.R(x + 3, y + 3, w * 2 - 6, h - 6, P.paper, 3) + k.D(`<rect x="${x + 8}" y="${y + 10}" width="${w * .55}" height="${h * .5}" fill="${P.blueL}"/><circle cx="${x + 8 + w * .275}" cy="${y + 10 + h * .2}" r="${w * .12}" fill="${P.skin[1]}"/><path d="M${x + w},${y + 4} V${y + h - 4}" stroke="${P.grayL}" stroke-width="2"/>` + [0, 1, 2, 3].map(i => `<path d="M${x + w + 8},${y + 14 + i * h * .18} h${w - 16}" stroke="${P.gray}" stroke-width="2.5"/>`).join("") + `<circle cx="${x + w * 1.55}" cy="${y + h * .74}" r="${h * .14}" fill="none" stroke="${P.red2}" stroke-width="2.4"/>`);
  return k.R(x, y, w, h, P.redD, 4) + k.D(`<circle cx="${x + w / 2}" cy="${y + h * .45}" r="${w * .22}" fill="none" stroke="${P.gold}" stroke-width="2.2"/><path d="M${x + w * .28},${y + h * .45} h${w * .44} M${x + w / 2},${y + h * .45 - w * .22} q${-w * .14},${w * .22} 0,${w * .44} q${w * .14},${-w * .22} 0,${-w * .44}" stroke="${P.gold}" stroke-width="1.6" fill="none"/>`) + k.text(x + w / 2, y + h * .2, "PASAPORTE", w * .15, P.gold, 800);
};
const ticket = (k, x, y, w = 70, h = 34, label = "TREN", c = P.gold, rot = 0) => k.g(`rotate(${rot} ${x + w / 2} ${y + h / 2})`, k.P(`M${x},${y} h${w} v${h * .35} a${h * .15},${h * .15} 0 0,0 0,${h * .3} v${h * .35} h${-w} v${-h * .35} a${h * .15},${h * .15} 0 0,0 0,${-h * .3}Z`, c)
  + k.D(`<path d="M${x + w * .72},${y + 3} V${y + h - 3}" stroke="${P.ink}" stroke-width="1.6" stroke-dasharray="3 3"/>`) + k.text(x + w * .36, y + h * .62, label, h * .36, P.ink, 900) + k.line(`M${x + w * .8},${y + h * .35} h${w * .12} M${x + w * .8},${y + h * .62} h${w * .12}`, P.ink, 2));
const backpack = (k, x, y, s = 1, c = P.orange, cd = P.redD) => k.R(x - 26 * s, y - 76 * s, 52 * s, 76 * s, c, 18 * s) + k.R(x - 18 * s, y - 36 * s, 36 * s, 28 * s, cd, 8 * s) + k.P(`M${x - 26 * s},${y - 56 * s} Q${x - 26 * s},${y - 78 * s} ${x},${y - 78 * s} Q${x + 26 * s},${y - 78 * s} ${x + 26 * s},${y - 56 * s} Q${x},${y - 48 * s} ${x - 26 * s},${y - 56 * s}Z`, cd) + k.L(`M${x - 8 * s},${y - 80 * s} q${8 * s},${-12 * s} ${16 * s},0`, P.ink, 3.5 * s);
const mapSheet = (k, x, y, w = 90, h = 64, o = {}) => {
  const pw = w / 3;
  let g = [0, 1, 2].map(i => k.R(x + i * pw, y + (i % 2 ? 3 : 0), pw, h, i % 2 ? P.cream : P.paper, 2)).join("");
  g += k.D(`<path d="M${x + 4},${y + h * .7} C${x + w * .3},${y + h * .5} ${x + w * .5},${y + h * .9} ${x + w - 4},${y + h * .55}" stroke="${P.blue2}" stroke-width="5" fill="none"/><path d="M${x + w * .15},${y + 6} L${x + w * .4},${y + h - 6} M${x + 6},${y + h * .3} H${x + w - 6} M${x + w * .7},${y + 6} L${x + w * .62},${y + h - 6}" stroke="${P.red}" stroke-width="2.6" fill="none" stroke-dasharray="${o.dash ? "5 4" : "none"}"/><rect x="${x + w * .45}" y="${y + h * .12}" width="${w * .14}" height="${h * .14}" fill="${P.grass}"/>`);
  g += k.P(`M${x + w * .68},${y + h * .5} c${-8},${-8} ${-8},${-20} 0,${-20} c8,0 8,12 0,20Z`, P.red2) + k.D(`<circle cx="${x + w * .68}" cy="${y + h * .5 - 13}" r="3" fill="#fff"/>`);
  return g;
};
const worldMap = (k, x, y, w = 160, h = 96) => {
  const T = (d) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (m, a, b) => `${x + a * w},${y + b * h}`);
  const land = [
    ["M.06,.22 C.1,.08 .3,.06 .33,.2 C.34,.3 .26,.34 .24,.46 C.2,.5 .16,.4 .12,.38 C.06,.36 .03,.3 .06,.22Z", P.leaf],
    ["M.24,.52 C.3,.5 .34,.58 .32,.7 C.3,.82 .27,.92 .25,.9 C.22,.8 .2,.62 .24,.52Z", P.leaf],
    ["M.44,.16 C.5,.1 .58,.14 .56,.24 C.52,.3 .46,.28 .44,.16Z", P.tan],
    ["M.44,.36 C.52,.32 .6,.36 .6,.48 C.6,.62 .54,.78 .5,.78 C.46,.7 .42,.5 .44,.36Z", P.tan],
    ["M.58,.14 C.68,.06 .88,.08 .94,.2 C.96,.32 .86,.4 .76,.4 C.68,.42 .62,.34 .58,.14Z", P.leafD],
    ["M.8,.62 C.86,.58 .94,.62 .92,.72 C.86,.78 .8,.74 .8,.62Z", P.tan]];
  return k.R(x - 6, y - 6, w + 12, h + 12, P.woodL, 4) + k.R(x, y, w, h, P.blueL, 2) + land.map(([d, c]) => k.P(T(d), c)).join("")
    + k.D(`<path d="M${x},${y + h * .5} H${x + w}" stroke="#fff" stroke-width="1.2" opacity=".6" stroke-dasharray="4 4"/>`);
};
// a round motorbike helmet (object, not worn)
const helmetObj = (k, x, y, r = 18, c = P.gold) => k.P(`M${x - r},${y} Q${x - r},${y - r * 1.9} ${x + r * .2},${y - r * 1.8} Q${x + r * 1.2},${y - r * 1.6} ${x + r},${y} Z`, c) + k.P(`M${x - r * .1},${y - r * 1.1} Q${x + r * .9},${y - r * 1.1} ${x + r * .95},${y - r * .3} H${x - r * .1}Z`, P.ink) + k.D(`<path d="M${x - r * .7},${y - r * 1.3} q${r * .3},${-r * .3} ${r * .7},${-r * .35}" stroke="#fff8" stroke-width="3" fill="none" stroke-linecap="round"/>`);
// backpack worn by a front-facing k.person: pokes out at the sides and above the shoulders, straps on the chest
const wornPack = (k, x, y, s = 1, c = P.orange) => k.R(x - 34 * s, y - 120 * s, 68 * s, 78 * s, c, 16 * s);
const packStraps = (k, x, y, s = 1, c = P.ink) => k.L(`M${x - 13 * s},${y - 99 * s} l2,${40 * s} M${x + 13 * s},${y - 99 * s} l-2,${40 * s}`, c, 4.5 * s);

const pump = (k, x, y, c = P.red2, price = null) => k.R(x - 30, y - 150, 60, 150, c, 8) + k.R(x - 34, y - 160, 68, 16, P.white, 5)
  + k.R(x - 22, y - 136, 44, 28, P.ink, 4) + k.text(x, y - 116, price || "88.8", price ? 12 : 13, P.gold, 900) + k.R(x - 18, y - 92, 36, 40, P.white, 4) + k.D(`<path d="M${x - 8},${y - 80} h12 v20 h-12Z M${x + 4},${y - 74} l6,4 v10" stroke="${c}" stroke-width="3" fill="none"/>`) + k.R(x - 36, y - 10, 72, 10, P.grayD, 3);
const hose = (k, x1, y1, x2, y2) => k.L(`M${x1},${y1} C${x1 + 50},${y1 + 40} ${x2 - 30},${y2 + 70} ${x2},${y2}`, P.ink, 5) + k.R(x2 - 6, y2 - 8, 22, 12, P.grayD, 3);
const busStop = (k, x, y, label = "BUS", o = {}) => {
  let g = "";
  if (o.shelter) g += k.R(x + 8, y - 132, 104, 10, P.grayD, 3) + k.R(x + 12, y - 124, 4, 124, P.grayD, 1) + k.R(x + 104, y - 124, 4, 124, P.grayD, 1) + k.D(`<rect x="${x + 16}" y="${y - 122}" width="88" height="80" fill="${P.blueL}" opacity=".55"/>`) + k.R(x + 22, y - 48, 76, 8, P.woodL, 3) + k.R(x + 28, y - 40, 5, 40, P.grayD, 1) + k.R(x + 88, y - 40, 5, 40, P.grayD, 1);
  g += k.R(x - 3, y - 170, 6, 170, P.grayD, 2) + k.C(x, y - 172, 22, o.c || P.blue2) + k.D(dring(x, y - 172, 18, "#fff", 2.5)) + k.text(x, y - 167, label, label.length > 3 ? 10 : 14, P.white, 900);
  if (o.sub) g += k.R(x - 20, y - 146, 40, 24, P.white, 3) + k.text(x, y - 129, o.sub, 15, P.ink, 900);
  return g;
};
const board = (k, x, y, w, rows, o = {}) => {
  const rh = o.rh || 20, h = rows.length * rh + 14;
  return k.R(x, y, w, h, P.navy, 6) + rows.map((r, i) => k.D(`<text x="${x + 10}" y="${y + 22 + i * rh}" font-size="${rh * .62}" font-weight="800" fill="${i === 0 && o.head ? P.white : (r.hi ? P.gold : "#9fd3ff")}" font-family="Menlo,Consolas,monospace">${r.t || r}</text>`)).join("");
};
// front-facing vehicle seat; sit a k.person on it with legs:"sit" at the same x, y
const seat = (k, x, y, c = P.blue2, s = 1) => k.R(x - 24 * s, y - 164 * s, 48 * s, 26 * s, c, 10 * s) + k.R(x - 32 * s, y - 140 * s, 64 * s, 96 * s, c, 14 * s) + k.R(x - 36 * s, y - 60 * s, 72 * s, 22 * s, c, 9 * s) + k.R(x - 20 * s, y - 40 * s, 40 * s, 40 * s, P.grayD, 3);
const book = (k, x, y, c = P.red2) => k.P(`M${x - 30},${y - 4} L${x - 28},${y - 40} Q${x - 14},${y - 46} ${x},${y - 38} Q${x + 14},${y - 46} ${x + 28},${y - 40} L${x + 30},${y - 4} Q${x + 14},${y - 10} ${x},${y - 2} Q${x - 14},${y - 10} ${x - 30},${y - 4}Z`, c) + k.D(`<path d="M${x},${y - 37} V${y - 3}" stroke="#0004" stroke-width="2"/>`);
const briefcase = (k, x, y, c = P.brownD) => k.L(`M${x - 8},${y - 34} v-6 h16 v6`, P.ink, 4) + k.R(x - 20, y - 34, 40, 30, c, 4) + k.D(`<rect x="${x - 3}" y="${y - 24}" width="6" height="6" fill="${P.gold}"/>`);
const umbrella = (k, x, y, h = 150) => k.R(x - 3, y - h, 6, h, P.paper, 2) + k.P(`M${x - 76},${y - h + 20} Q${x},${y - h - 70} ${x + 76},${y - h + 20}Z`, P.red2) + k.P(`M${x - 26},${y - h + 20} Q${x},${y - h - 72} ${x + 26},${y - h + 20}Z`, P.white);
const tent = (k, x, y, c = P.orange) => k.P(`M${x - 84},${y} L${x},${y - 104} L${x + 84},${y}Z`, c) + k.P(`M${x - 34},${y} L${x},${y - 66} L${x + 34},${y}Z`, "#3b2f3a") + k.R(x - 1.5, y - 118, 3, 14, P.grayD, 1);
const campfire = (k, x, y) => k.R(x - 24, y - 8, 48, 8, P.wood, 4) + k.P(`M${x - 16},${y - 6} Q${x - 22},${y - 30} ${x - 4},${y - 50} Q${x - 2},${y - 32} ${x + 8},${y - 40} Q${x + 22},${y - 22} ${x + 14},${y - 6}Z`, P.orange) + k.P(`M${x - 8},${y - 6} Q${x - 10},${y - 22} ${x},${y - 32} Q${x + 10},${y - 18} ${x + 6},${y - 6}Z`, P.gold);
const castle = (k, x, y, s = 1) => {
  const cren = (x0, y0, w, n) => [...Array(n)].map((_, i) => k.R(x0 + i * (w / n) + 1, y0 - 12, w / n - 6, 14, P.gray, 1)).join("");
  const g = cren(-70, -104, 140, 7) + k.R(-72, -106, 144, 106, P.grayL, 2) + k.P("M-20,0 V-46 Q-20,-68 0,-68 Q20,-68 20,-46 V0Z", P.brownD)
    + [-1, 1].map(sd => k.R(sd * 92 - 24, -160, 48, 160, P.gray, 3) + k.P(`M${sd * 92 - 30},-160 L${sd * 92},-208 L${sd * 92 + 30},-160Z`, P.red2) + k.R(sd * 92 - 5, -128, 10, 22, P.dark, 5) + k.R(sd * 92 - 5, -78, 10, 22, P.dark, 5)).join("")
    + k.R(-40, -86, 10, 20, P.dark, 5) + k.R(30, -86, 10, 20, P.dark, 5) + k.R(-93.25, -234, 2.5, 26, P.dark, 1) + k.P("M-92,-234 l22,6 l-22,6Z", P.gold);
  return k.g(`translate(${x} ${y}) scale(${s})`, g);
};
const house = (k, x, y, w = 130, h = 120, c = P.wall2, o = {}) => k.R(x, y - h, w, h, c, 2) + k.P(`M${x - 12},${y - h + 4} L${x + w / 2},${y - h - 54} L${x + w + 12},${y - h + 4}Z`, o.roof || P.redD)
  + (o.door === false ? "" : k.door(x + w / 2 - 22, y, 44, 84, P.woodL, o.open || 0)) + (o.windows === false ? "" : k.window(x + 10, y - h + 20, 30, 30) + k.window(x + w - 40, y - h + 20, 30, 30));
const horse = (k, x, y, s = 1, c = P.brown) => k.g(`translate(${x} ${y}) scale(${s})`,
  k.L("M-46,-80 Q-68,-70 -62,-34", P.brownD, 9) + [-36, 30].map(lx => k.R(lx, -64, 10, 62, P.brownD, 4)).join("") + k.E(0, -76, 50, 26, c)
  + [-22, 14].map(lx => k.R(lx, -64, 11, 62, c, 4) + k.R(lx - 1, -8, 13, 8, P.ink, 2)).join("")
  + k.P("M26,-90 L48,-136 L70,-126 L48,-72Z", c) + k.P("M50,-140 Q80,-146 92,-116 Q90,-104 78,-106 Q62,-112 54,-118Z", c) + k.P("M52,-140 L56,-158 L64,-142Z", c)
  + k.L("M32,-98 L52,-140", P.brownD, 8) + k.D(`<circle cx="66" cy="-130" r="3" fill="${P.ink}"/><circle cx="86" cy="-112" r="1.8" fill="${P.ink}"/>`));
const tortoise = (k, x, y, s = 1) => k.g(`translate(${x} ${y}) scale(${s})`,
  k.E(-30, -6, 11, 8, P.grass2) + k.E(26, -6, 11, 8, P.grass2) + k.P("M-46,-12 l-14,4 l12,4Z", P.grass2) + k.C(54, -26, 13, P.grass2) + k.L("M40,-20 L52,-26", P.grass2, 12)
  + k.P("M-46,-10 Q-46,-62 0,-62 Q46,-62 46,-10Z", P.leafD) + k.R(-50, -14, 100, 8, P.tan, 4)
  + k.D(`<path d="M-14,-52 l14,-6 l14,6 v14 l-14,6 l-14,-6Z M-14,-38 l-18,6 M14,-38 l18,6 M0,-32 v20 M-14,-52 l-14,-4 M14,-52 l14,-4" stroke="${P.leaf}" stroke-width="3" fill="none"/><circle cx="59" cy="-29" r="2.6" fill="${P.ink}"/><path d="M58,-20 q4,2 8,-1" stroke="${P.ink}" stroke-width="1.6" fill="none"/>`));
const rabbit = (k, x, y, s = 1, c = P.grayL) => k.g(`translate(${x} ${y}) scale(${s})`,
  k.E(14, -60, 5, 16, c, 20) + k.E(4, -62, 5, 16, c, -10) + k.E(-20, -10, 16, 6, c, -20) + k.E(22, -8, 10, 5, c, 30) + k.E(0, -28, 26, 16, c, -10) + k.C(-26, -32, 6, P.white) + k.C(20, -40, 13, c)
  + k.D(`<circle cx="26" cy="-43" r="2.4" fill="${P.ink}"/><circle cx="32" cy="-38" r="2" fill="${P.pink}"/>`));
const snail = (k, x, y, s = 1) => k.g(`translate(${x} ${y}) scale(${s})`, k.P("M-30,0 H34 Q40,-4 36,-10 H-26Z", P.tan) + k.L("M28,-10 L32,-28 M34,-10 L42,-26", P.tan, 3) + k.C(-4, -22, 20, P.orange) + k.D(`<path d="M-4,-22 m-4,0 a4,4 0 1,1 8,0 a8,8 0 1,1 -16,0 a12,12 0 1,1 24,0" stroke="${P.redD}" stroke-width="2.4" fill="none"/>`));
const noParking = (k, x, y) => k.R(x - 3, y - 150, 6, 150, P.grayD, 2) + k.C(x, y - 156, 28, P.red2) + k.C(x, y - 156, 21, P.blue) + k.L(`M${x - 15},${y - 171} L${x + 15},${y - 141}`, P.red2, 7) + k.D(`<text x="${x - 8}" y="${y - 148}" font-size="20" font-weight="900" fill="#fff" font-family="-apple-system,Helvetica,Arial,sans-serif" opacity=".9">P</text>`);
const roadSign = (k, x, y, lines, c = P.blue) => k.R(x - 3, y - 120, 6, 120, P.grayD, 2) + k.R(x - 50, y - 150, 100, 18 + lines.length * 18, c, 6) + lines.map((t, i) => k.text(x, y - 131 + i * 18, t, 14, P.white, 800)).join("");
const crate = (k, x, y, w, h) => k.R(x, y - h, w, h, P.woodL, 2) + k.line(`M${x},${y - h} L${x + w},${y} M${x + w},${y - h} L${x},${y}`, P.wood, 2);
const container = (k, x, y, w, h, c) => k.R(x, y - h, w, h, c, 2) + k.D([...Array(Math.floor(w / 10))].map((_, i) => `<path d="M${x + 5 + i * 10},${y - h + 4} V${y - 4}" stroke="#0002" stroke-width="3"/>`).join(""));

// ---------------------------------------------------------------- settings (backgrounds)
const mountains = (k, y = 200) => `<path d="M-10,${y} L60,${y - 110} L120,${y - 30} L180,${y - 130} L250,${y - 40} L310,${y - 100} V${y + 10} H-10Z" fill="${P.lilac}" opacity=".8"/>`
  + `<path d="M60,${y - 110} L45,${y - 84} L58,${y - 90} L70,${y - 80} L76,${y - 86}Z M180,${y - 130} L162,${y - 98} L176,${y - 104} L190,${y - 94} L198,${y - 104}Z" fill="#fff"/>`;
const bgCountry = (k, o = {}) => k.bg.outdoor({ trees: o.trees ?? true, sun: o.sun }) + (o.mountains ? mountains(k, 200) : "");
const bgRoad = (k, o = {}) => `<rect width="300" height="300" fill="${o.sky || P.sky}"/>` + (o.sun === false ? "" : `<circle cx="250" cy="52" r="22" fill="${P.sun}"/>`) + (o.mountains === false ? "" : mountains(k, 196)) + `<path d="M0,190 C90,176 200,200 300,184 V300 H0Z" fill="${o.grass || P.grass}"/>`
  + (o.trees === false ? "" : k.tree(36, 216, .55) + k.tree(262, 212, .5)) + `<rect y="232" width="300" height="56" fill="#8d8f94"/><path d="M0,260 h300" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/><rect y="288" width="300" height="12" fill="${P.grass2}"/>`;
const bgSea = (k, o = {}) => `<rect width="300" height="300" fill="${o.sky || P.sky}"/>` + (o.sun === false ? "" : `<circle cx="250" cy="56" r="24" fill="${P.sun}"/>`) + `<ellipse cx="70" cy="60" rx="32" ry="11" fill="${P.cloud}"/><ellipse cx="86" cy="52" rx="18" ry="11" fill="${P.cloud}"/>`
  + `<rect y="${o.horizon || 170}" width="300" height="${300 - (o.horizon || 170)}" fill="${P.blue2}"/>` + [0, 1, 2, 3].map(i => `<path d="M${-10 + (i % 2) * 20},${(o.horizon || 170) + 20 + i * 30} q15,-6 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".5"/>`).join("");
const bgStation = (k, o = {}) => `<rect width="300" height="300" fill="${o.wall || P.wall3}"/><rect y="0" width="300" height="22" fill="${P.grayD}"/>` + [40, 150, 260].map(x => `<rect x="${x - 7}" y="22" width="14" height="214" fill="${P.grayL}"/>`).join("")
  + (o.sign === false ? "" : `<rect x="60" y="40" width="74" height="26" rx="4" fill="${P.blue}"/><text x="97" y="58" font-size="13" font-weight="800" fill="#fff" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">ANDÉN 2</text>`)
  + `<rect y="236" width="300" height="64" fill="${P.grayL}"/><rect y="236" width="300" height="7" fill="${P.gold}"/>` + rails(k, 0, 300, 228);
const bgAirport = (k, o = {}) => `<rect width="300" height="300" fill="${P.grayL}"/><rect x="0" y="26" width="300" height="150" fill="${P.sky}"/><circle cx="250" cy="60" r="18" fill="${P.sun}"/><ellipse cx="90" cy="64" rx="30" ry="10" fill="${P.cloud}"/>`
  + `<rect y="146" width="300" height="30" fill="#8d8f94"/><path d="M0,162 h300" stroke="#fff" stroke-width="2.5" stroke-dasharray="14 12"/>` + (o.outsidePlane ? "" : "") + [0, 75, 150, 225, 300].map(x => `<rect x="${x - 4}" y="22" width="8" height="158" fill="${P.white}"/>`).join("")
  + `<rect y="20" width="300" height="10" fill="${P.white}"/><rect y="174" width="300" height="8" fill="${P.white}"/><rect y="236" width="300" height="64" fill="${P.tile}"/>` + `<path d="M0,268 H300" stroke="#d9d0c2" stroke-width="2"/>`;
const bgTarmac = (k) => `<rect width="300" height="300" fill="${P.sky}"/><circle cx="60" cy="50" r="20" fill="${P.sun}"/><ellipse cx="220" cy="50" rx="34" ry="11" fill="${P.cloud}"/>`
  + `<rect x="0" y="150" width="120" height="56" fill="${P.grayL}"/><rect x="6" y="160" width="108" height="18" fill="${P.blue2}" opacity=".6"/><rect x="40" y="96" width="14" height="56" fill="${P.grayD}"/><rect x="28" y="82" width="38" height="18" rx="4" fill="${P.blue}"/>`
  + `<rect y="204" width="300" height="96" fill="#9a9ca0"/><path d="M0,256 h300" stroke="${P.gold}" stroke-width="4" stroke-dasharray="26 16"/>`;
const bgMetro = (k) => `<rect width="300" height="300" fill="${P.cream}"/>` + [...Array(16)].map((_, i) => `<path d="M0,${i * 15} H300" stroke="#e3d6c0" stroke-width="1.5"/>`).join("") + [...Array(15)].map((_, i) => `<path d="M${i * 22},0 V236" stroke="#e3d6c0" stroke-width="1.5"/>`).join("")
  + `<path d="M0,0 H300 V60 Q150,20 0,60Z" fill="${P.navy}"/><rect y="84" width="300" height="10" fill="${P.red2}"/><circle cx="40" cy="58" r="17" fill="${P.red2}"/><text x="40" y="65" font-size="20" font-weight="900" fill="#fff" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">M</text>`
  + `<rect y="236" width="300" height="64" fill="${P.grayD}"/><rect y="236" width="300" height="7" fill="${P.gold}"/>`;
// inside a plane, train or bus: wall with windows that look out at `view`
const bgCabin = (k, o = {}) => {
  const { kind = "plane", view = "sky", wall = P.cream } = o;
  const wins = kind === "plane" ? [[30, 60, 46, 66, 22], [130, 60, 46, 66, 22], [230, 60, 46, 66, 22]] : [[14, 48, 128, 92, 8], [158, 48, 128, 92, 8]];
  const v = (x, y, w, h) => view === "night" ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#26304f"/>` + [[.3, .2], [.7, .35], [.45, .55], [.2, .7], [.75, .8], [.55, .15]].map(([a, b]) => `<circle cx="${x + w * a}" cy="${y + h * b}" r="1.3" fill="#fff"/>`).join("")
    : view === "country" ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${P.sky}"/><path d="M${x},${y + h * .62} q${w * .3},${-h * .2} ${w * .6},0 t${w * .4},${-h * .05} V${y + h} H${x}Z" fill="${P.grass}"/><circle cx="${x + w * .3}" cy="${y + h * .5}" r="${h * .12}" fill="${P.leaf}"/>`
    : view === "city" ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${P.sky}"/><rect x="${x + w * .1}" y="${y + h * .4}" width="${w * .2}" height="${h * .6}" fill="${P.red}"/><rect x="${x + w * .4}" y="${y + h * .25}" width="${w * .22}" height="${h * .75}" fill="${P.blue2}"/><rect x="${x + w * .7}" y="${y + h * .5}" width="${w * .22}" height="${h * .5}" fill="${P.yellow}"/>`
    : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${P.sky}"/><ellipse cx="${x + w * .4}" cy="${y + h * .72}" rx="${w * .5}" ry="${h * .14}" fill="#fff"/><ellipse cx="${x + w * .7}" cy="${y + h * .3}" rx="${w * .22}" ry="${h * .07}" fill="#fff"/>`;
  return `<rect width="300" height="300" fill="${wall}"/>` + (kind === "plane" ? `<path d="M0,0 H300 V30 Q150,6 0,30Z" fill="${P.grayL}"/><rect y="24" width="300" height="10" fill="${P.grayL}"/>` : `<rect y="0" width="300" height="26" fill="${P.grayL}"/><rect y="150" width="300" height="10" fill="${P.grayD}" opacity=".5"/>`)
    + wins.map(([x, y, w, h, r]) => `<rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" rx="${r + 4}" fill="${P.grayL}"/><clipPath id="cw${x}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#cw${x})">${v(x, y, w, h)}</g>`).join("")
    + `<rect y="236" width="300" height="64" fill="${kind === "plane" ? P.blue : P.grayD}"/>` + (kind === "plane" ? `<path d="M0,270 H300" stroke="${P.navy}" stroke-width="3" stroke-dasharray="6 6"/>` : "");
};
const bgHouseFront = (k, o = {}) => k.bg.outdoor({ trees: false, ...o }) + `<rect y="232" width="300" height="68" fill="${P.grayL}"/>`;

// window a person sits next to, for cabins (part of the subject when the window matters)
const cabinWindow = (k, x, y, w, h, r, view = "country") => k.R(x - 6, y - 6, w + 12, h + 12, P.grayL, r + 4) + k.R(x, y, w, h, P.sky, r) + k.D(view === "country" ? `<path d="M${x + 4},${y + h * .64} q${w * .3},${-h * .2} ${w * .6},0 t${w * .36},${-h * .05} V${y + h - 4} H${x + 4}Z" fill="${P.grass}"/><circle cx="${x + w * .3}" cy="${y + h * .52}" r="${h * .1}" fill="${P.leaf}"/>` : `<ellipse cx="${x + w * .45}" cy="${y + h * .72}" rx="${w * .4}" ry="${h * .12}" fill="#fff"/><ellipse cx="${x + w * .7}" cy="${y + h * .32}" rx="${w * .2}" ry="${h * .06}" fill="#fff"/>`);

// ---------------------------------------------------------------- the scenes
const SK = P.skin, HC = P.hair;

export default {
  // el coche
  el_coche_1: (k) => ({
    bg: bgHouseFront(k) + house(k, 10, 232, 120, 110, P.wall2, { door: true }) + k.plant(270, 236, .8),
    subj: car(k, 150, 262, { c: P.red2, s: 1.05 }) + k.D([[120, 170, 7], [136, 162, 5], [150, 174, 6], [170, 168, 4], [92, 196, 6]].map(([x, y, r]) => dring(x, y, r, "#fff", 2.4)).join(""))
      + k.person({ x: 254, y: 268, s: .9, arms: ["out", "down"], top: P.teal, bottom: P.blue, hair: "short", hc: HC.black, skin: SK[2], must: true }) + k.R(184, 132, 22, 14, P.gold, 5)
      + k.R(268, 236, 30, 32, P.blue2, 4) + k.L("M268,238 q15,-18 30,0", P.grayD, 2.5) + k.D(dring(276, 232, 5, "#fff", 2) + dring(288, 228, 4, "#fff", 2)),
  }),
  el_coche_2: (k) => ({
    bg: k.bg.street() + k.tree(20, 236, .6) + k.lamp(276, 236, P.white),
    subj: car(k, 148, 284, { c: P.blue2, s: 1.15 }),
  }),

  // el autobús
  el_autobus_1: (k) => ({
    bg: k.bg.street() + busStop(k, 280, 236),
    subj: bus(k, 22, 288, { c: P.gold, route: "12", driver: { skin: SK[1], hc: HC.black, mood: "happy" }, faces: [
      { skin: SK[0], hair: "long", hc: HC.blond, top: P.red2 }, { skin: SK[3], hair: "short", hc: HC.black, top: P.teal, mood: "laugh" },
      { skin: SK[1], hair: "bun", hc: HC.brown, top: P.purple, glasses: true }, { skin: SK[4], hair: "short", hc: HC.black, top: P.orange }] })
      + k.D([0, 1, 2, 3].map(i => `<circle cx="${22 + 10 + i * 37 + 26}" cy="${288 - 96}" r="6" fill="${[P.skin[2], P.skin[0], P.skin[4], P.skin[1]][i]}"/>`).join("")),
  }),
  el_autobus_2: (k) => ({
    bg: bgCountry(k, { trees: false }) + `<rect x="190" y="110" width="104" height="126" fill="${P.red}"/><path d="M184,112 L242,74 L300,112Z" fill="${P.redD}"/><rect x="200" y="124" width="26" height="24" fill="${P.paper}"/><rect x="258" y="124" width="26" height="24" fill="${P.paper}"/><rect x="226" y="180" width="32" height="56" fill="${P.woodL}"/><circle cx="242" cy="94" r="8" fill="${P.gold}"/>` + k.text(242, 170, "ESCUELA", 12, P.white),
    subj: bus(k, 6, 268, { c: P.gold, s: .78, door: "open", route: "ES", faces: [{ skin: SK[0], hair: "kid", age: "kid", hc: HC.red, top: P.green }, null, { skin: SK[3], hair: "pony", hc: HC.black, top: P.pink }, null] })
      + wornPack(k, 160, 270, .64, P.blue2) + k.person({ x: 160, y: 270, s: .8, age: "kid", arms: ["wave", "down"], hair: "kid", hc: HC.brown, skin: SK[1], top: P.red2, bottom: P.blue }) + packStraps(k, 160, 270, .64, P.blue),
  }),

  // el tren
  el_tren_1: (k) => ({
    bg: bgCountry(k, { trees: false, mountains: true }) + k.tree(40, 196, .45) + k.tree(250, 192, .4) + [[60, 270], [120, 280], [210, 276], [260, 284]].map(([x, y]) => k.C(x, y, 5, P.rose) + k.C(x, y, 2, P.gold)).join(""),
    subj: rails(k, 0, 300, 236) + train(k, 10, 236, { c: P.white, len: 280, accent: P.red2, faces: [null, { skin: SK[1], hc: HC.brown }, null, { skin: SK[0], hair: "long", hc: HC.blond }, null] }) + speed(k, 8, 150, 3, 0) + k.D(`<path d="M8,150 h-10 M8,162 h-14 M8,174 h-10" stroke="#fff" stroke-width="3"/>`),
  }),
  el_tren_2: (k) => ({
    bg: bgCountry(k, { trees: false }) + k.tree(30, 212, .5),
    subj: k.P("M176,236 V170 Q176,118 224,118 Q272,118 272,170 V236Z", "#2c2730") + rails(k, 0, 300, 236) + train(k, 20, 236, { c: P.white, len: 200, accent: P.teal, faces: [null, { skin: SK[2], hc: HC.black }, null] })
      + k.P("M180,236 V170 Q180,122 224,122 Q268,122 268,170 V236Z", "#2c2730")
      + holed(k, "M150,236 V170 Q150,70 230,60 Q300,56 310,120 V236Z M176,236 V170 Q176,118 224,118 Q272,118 272,170 V236Z", P.gray)
      + k.D(`<path d="M164,124 l10,8 M200,82 l4,12 M250,76 l-2,12 M288,104 l-10,6 M160,180 h10 M284,200 h10" stroke="${P.grayD}" stroke-width="3"/>`) + k.R(142, 233, 170, 5, P.grayD, 2),
  }),

  // el avión
  el_avion_1: (k) => ({
    bg: `<rect width="300" height="300" fill="${P.blueL}"/><rect width="300" height="120" fill="${P.sky}"/><circle cx="252" cy="52" r="22" fill="${P.sun}"/>`,
    subj: plane(k, 150, 118, 1.05) + cloud(k, 60, 226, 1.4) + cloud(k, 170, 244, 1.6) + cloud(k, 262, 220, 1.2) + cloud(k, 116, 276, 1.3),
  }),
  el_avion_2: (k) => ({
    bg: bgAirport(k) + k.R(20, 210, 70, 26, P.blue, 6) + k.R(210, 210, 70, 26, P.blue, 6),
    subj: plane(k, 96, 132, .5, { tail: P.teal }) + plane(k, 226, 70, .36, { tail: P.red2 }) + k.D(`<path d="M150,58 l-14,6 M166,48 l-14,6" stroke="#fff" stroke-width="2"/>`)
      + k.person({ x: 150, y: 290, s: 1, face: "back", hair: "short", hc: HC.brown, top: P.red, bottom: P.navy, arms: ["down", "down"] }),
  }),

  // el barco
  el_barco_1: (k) => ({
    bg: bgSea(k) + k.bird(60, 100, .8, P.white) + k.bird(250, 120, .6, P.white),
    subj: ship(k, 150, 220, 1.15, { c: P.red2 }),
  }),
  el_barco_2: (k) => ({
    bg: bgSea(k, { horizon: 150 }) + ship(k, 250, 150, .25, { water: false }),
    subj: k.L("M196,140 L278,70", P.wood, 4) + k.line("M278,70 V214", P.ink, 1.5) + k.fish(272, 234, .7, P.orange)
      + k.person({ x: 150, y: 256, s: .9, legs: "sit", arms: ["down", "point"], hat: "sun", hc: HC.gray, skin: SK[2], top: P.green, bottom: P.blue, beard: true }) + rowboat(k, 150, 246, 1)
      + k.D(`<path d="M50,262 q15,-6 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`),
  }),

  // la bicicleta
  la_bicicleta_1: (k) => ({
    bg: k.bg.park() + k.R(200, 196, 70, 8, P.woodL, 3) + k.R(206, 204, 6, 20, P.wood, 1) + k.R(258, 204, 6, 20, P.wood, 1),
    subj: bike(k, 140, 262, 1.2, P.pink) + rider(k, 130, 262, 88 * 1.2, { s: .95, hair: "pony", hc: HC.brown, skin: SK[1], top: P.gold, bottom: P.blue, arms: ["hip", "down"] }) + helmet(k, 130, hy(262 - (88 * 1.2 - 52 * .95), .95), 22 * .95, P.teal),
  }),
  la_bicicleta_2: (k) => ({
    bg: k.bg.park({ trees: false }) + k.plant(40, 236, .8),
    subj: k.tree(206, 240, 1.3) + bike(k, 120, 246, 1.25, P.blue2),
  }),

  // el metro
  el_metro_1: (k) => ({
    bg: bgMetro(k),
    subj: train(k, -20, 232, { c: P.blue2, len: 220, accent: P.white, nose: true, faces: [null, { skin: SK[0], hc: HC.blond, hair: "long" }, { skin: SK[3], hc: HC.black }] }) + k.R(146, 132, 30, 24, P.red2, 4) + k.text(161, 150, "M", 18, P.white, 900)
      + k.person({ x: 236, y: 286, s: .95, arms: ["down", "down"], top: P.navy, bottom: P.dark, hair: "short", hc: HC.black, skin: SK[1] }) + briefcase(k, 270, 286, P.brownD),
  }),
  el_metro_2: (k) => ({
    bg: k.bg.street() + `<rect y="236" width="300" height="64" fill="${P.grayL}"/>`,
    subj: k.R(62, 250, 160, 42, "#2c2730", 4) + [0, 1, 2, 3].map(i => k.flat(`<rect x="${66 + i * 6}" y="${254 + i * 9}" width="${152 - i * 12}" height="5" fill="${P.grayD}"/>`)).join("")
      + k.L("M60,290 V246 H224 V290", P.grayD, 5) + k.R(36, 100, 8, 150, P.grayD, 2) + k.R(14, 66, 52, 44, P.red2, 8) + k.text(40, 100, "M", 34, P.white, 900) + k.R(18, 116, 44, 16, P.white, 3) + k.text(40, 128, "METRO", 11, P.red2, 900)
      + k.person({ x: 250, y: 290, s: .85, arms: ["down", "point"], hair: "bun", hc: HC.black, skin: SK[2], top: P.purple, bottom: P.dark, mood: "happy" }),
  }),

  // el taxi
  el_taxi_1: (k) => ({
    bg: k.bg.street(),
    subj: taxi(k, 196, 290, { s: 1, flip: true, front: { skin: SK[1], hc: HC.black, must: true } }) + k.person({ x: 56, y: 280, s: 1, arms: ["down", "up"], hair: "long", hc: HC.red, skin: SK[0], top: P.teal, bottom: P.navy, mood: "happy" }) + suitcase(k, 6, 282, 30, 44, P.purple),
  }),
  el_taxi_2: (k) => ({
    bg: bgRoad(k, { mountains: false, trees: false }) + `<rect x="170" y="128" width="130" height="64" fill="${P.grayL}"/><rect x="176" y="140" width="118" height="20" fill="${P.blue2}" opacity=".6"/><rect x="200" y="78" width="12" height="52" fill="${P.grayD}"/><rect x="190" y="64" width="32" height="18" rx="4" fill="${P.blue}"/>` + plane(k, 90, 76, .42, { tail: P.teal }),
    subj: taxi(k, 140, 284, { s: 1.15, front: { skin: SK[2], hc: HC.black, must: true }, back: { skin: SK[0], hair: "long", hc: HC.blond } }),
  }),

  // el aeropuerto
  el_aeropuerto_1: (k) => ({
    bg: bgAirport(k) + plane(k, 150, 110, .42, { tail: P.teal }) + board(k, 206, 36, 86, [{ t: "SALIDAS" }, { t: "MAD 10:15", hi: 1 }, { t: "LIM 11:40" }], { rh: 15, head: true }),
    subj: k.person({ x: 40, y: 232, s: .7, hair: "long", hc: HC.black, skin: SK[3], top: P.pink, bottom: P.navy }) + k.person({ x: 140, y: 228, s: .7, hair: "short", hc: HC.blond, skin: SK[0], top: P.green, bottom: P.dark, glasses: true }) + k.person({ x: 250, y: 232, s: .7, hair: "bun", hc: HC.gray, skin: SK[1], top: P.lilac, bottom: P.dark })
      + suitcase(k, 60, 280, 34, 50, P.red2, { trolley: true }) + k.person({ x: 96, y: 290, s: .86, hair: "short", hc: HC.black, skin: SK[2], top: P.blue2, bottom: P.navy, arms: ["down", "down"] })
      + k.person({ x: 196, y: 292, s: .86, hair: "pony", hc: HC.red, skin: SK[0], top: P.gold, bottom: P.blue, arms: ["down", "down"] }) + suitcase(k, 222, 292, 38, 54, P.teal, { trolley: true }) + backpack(k, 282, 290, .55, P.green, P.leafD),
  }),
  el_aeropuerto_2: (k) => ({
    bg: bgTarmac(k),
    subj: plane(k, 168, 140, 1.02, { tail: P.teal }) + k.person({ x: 120, y: 290, s: .95, arms: ["up", "up"], hair: "pony", hc: HC.brown, skin: SK[2], top: P.orange, bottom: P.navy, mood: "happy" })
      + k.D(`<path d="M98,212 h44 M98,228 h44" stroke="#fff" stroke-width="4"/>`) + k.R(98, 169, 44, 4, P.ink, 2) + k.C(98, 172, 7, P.ink) + k.C(142, 172, 7, P.ink)
      + [[82, 155], [158, 155]].map(([x, y]) => k.R(x - 2, y - 26, 4, 26, P.grayD, 1) + k.C(x, y - 34, 11, P.red2)).join(""),
  }),

  // la estación de tren
  estacion_de_tren_1: (k) => ({
    bg: k.bg.street() + `<rect y="236" width="300" height="64" fill="${P.grayL}"/>`,
    subj: k.R(20, 96, 260, 146, P.cream, 3) + k.P("M10,100 L150,46 L290,100Z", P.redD) + k.R(10, 96, 280, 10, P.woodLL, 2) + clockT(k, 150, 78, 16, 10, 10)
      + k.R(60, 112, 180, 22, P.blue, 4) + k.text(150, 128, "ESTACIÓN", 15, P.white)
      + [40, 210].map(x => k.P(`M${x},242 V176 Q${x},150 ${x + 25},150 Q${x + 50},150 ${x + 50},176 V242Z`, P.blueL)).join("") + k.P("M110,242 V172 Q110,140 150,140 Q190,140 190,172 V242Z", "#4a3a33")
      + k.person({ x: 150, y: 292, s: .8, arms: ["down", "down"], hair: "short", hc: HC.brown, skin: SK[1], top: P.teal, bottom: P.navy }) + suitcase(k, 172, 292, 32, 44, P.red2, { trolley: true })
      + k.person({ x: 56, y: 292, s: .74, arms: ["down", "wave"], hair: "long", hc: HC.black, skin: SK[3], top: P.gold, bottom: P.dark }),
  }),
  estacion_de_tren_2: (k) => ({
    bg: bgStation(k) + hangClock(k, 210, 66, 18, 8, 20),
    subj: train(k, -20, 228, { c: P.white, len: 330, accent: P.blue2 })
      + [[30, P.red, "long", HC.brown, SK[0]], [84, P.teal, "short", HC.black, SK[3]], [138, P.gold, "bun", HC.gray, SK[1]], [192, P.purple, "short", HC.blond, SK[0]], [246, P.green, "pony", HC.black, SK[2]]]
        .map(([x, c, h, hc, sk], i) => k.person({ x, y: 290 - (i % 2) * 8, s: .72, arms: i % 2 ? ["down", "wave"] : ["down", "down"], hair: h, hc, skin: sk, top: c, bottom: P.navy })).join("")
      + suitcase(k, 100, 294, 30, 40, P.purple) + suitcase(k, 262, 296, 30, 40, P.red2),
  }),

  // el billete
  el_billete_1: (k) => ({
    bg: bgStation(k, { sign: false }) + hangClock(k, 260, 70, 18, 10, 10),
    subj: k.R(20, 92, 140, 144, P.woodL, 4) + k.R(14, 80, 152, 22, P.blue, 4) + k.text(90, 96, "BILLETES", 14, P.white) + k.R(36, 112, 108, 64, P.blueL, 4) + bust(k, 90, 140, 15, { skin: SK[1], hc: HC.black, top: P.navy, glasses: true })
      + k.R(26, 172, 128, 10, P.woodLL, 3) + k.person({ x: 220, y: 286, s: 1, arms: ["out", "down"], hair: "short", hc: HC.brown, skin: SK[0], top: P.green, bottom: P.navy }) + ticket(k, 138, 172, 62, 30, "TREN", P.gold, -8),
  }),
  el_billete_2: (k) => ({
    bg: bgCabin(k, { kind: "train", view: "country" }),
    subj: seat(k, 90, 270, P.red) + k.person({ x: 90, y: 270, s: .9, legs: "sit", arms: ["down", "out"], hair: "long", hc: HC.black, skin: SK[3], top: P.gold, bottom: P.blue })
      + k.person({ x: 222, y: 290, s: 1, arms: ["hold", "down"], hair: "short", hc: HC.gray, skin: SK[0], top: P.navy, bottom: P.navy, must: true }) + ucap(k, 222, hy(290), 22) + ticket(k, 140, 160, 54, 26, "TREN", P.gold, 10),
  }),

  // la maleta
  la_maleta_1: (k) => ({
    bg: k.bg.bedroom({ wx: 200 }) + k.lamp(272, 236, P.gold),
    subj: k.bed(26, 236, 200, P.purple) + openSuitcase(k, 70, 172, 120, P.teal) + folded(k, 84, 156, 40, 14, P.red) + folded(k, 130, 156, 46, 12, P.gold, P.orange) + tshirt(k, 108, 118, .9, P.blue2)
      + k.person({ x: 240, y: 280, s: .95, arms: ["out", "down"], hair: "bun", hc: HC.brown, skin: SK[1], top: P.green, bottom: P.navy }) + tshirt(k, 186, 172, .7, P.pink),
  }),
  la_maleta_2: (k) => ({
    bg: bgAirport(k) + k.R(200, 214, 90, 22, P.grayD, 3),
    subj: k.person({ x: 90, y: 288, s: 1, arms: ["down", "down"], mood: "tired", hair: "short", hc: HC.black, skin: SK[2], top: P.red, bottom: P.navy }) + sweat(k, 112, 150) + sweat(k, 62, 156)
      + k.R(118, 246, 130, 46, P.grayD, 4) + k.R(150, 258, 66, 22, P.ink, 4) + k.text(183, 274, "35 kg", 15, P.red2) + suitcase(k, 128, 248, 110, 120, P.purple) + k.L("M128,186 H238 M128,214 H238", P.brownD, 5)
      + k.line("M120,200 l-8,-2 M120,214 l-10,0 M246,198 l8,-2 M246,212 l10,0", P.ink, 2.4),
  }),

  // el pasaporte
  el_pasaporte_1: (k) => ({
    bg: bgAirport(k) + plane(k, 150, 100, .4, { tail: P.red2 }),
    subj: suitcase(k, 30, 290, 54, 76, P.teal, { trolley: true }) + k.person({ x: 150, y: 290, s: 1.02, arms: ["down", "wave"], hair: "long", hc: HC.brown, skin: SK[1], top: P.blue2, bottom: P.navy, mood: "happy" }) + passport(k, 186, 112, 50, 68),
  }),
  el_pasaporte_2: (k) => ({
    bg: bgAirport(k),
    subj: k.person({ x: 206, y: 250, s: .95, arms: ["down", "down"], hair: "short", hc: HC.black, skin: SK[2], top: P.navy, bottom: P.navy }) + ucap(k, 206, hy(250, .95), 22 * .95) + k.R(150, 196, 140, 70, P.woodL, 4) + k.R(144, 188, 152, 12, P.woodLL, 3)
      + passport(k, 150, 154, 36, 36, { open: true }) + k.C(160, 192, 6, SK[2]) + k.C(214, 192, 6, SK[2])
      + k.person({ x: 70, y: 290, s: 1, arms: ["down", "down"], hair: "long", hc: HC.blond, skin: SK[0], top: P.pink, bottom: P.blue }) + backpack(k, 26, 290, .6, P.orange),
  }),

  // el viaje
  el_viaje_1: (k) => ({
    bg: `<rect width="300" height="300" fill="${P.sky}"/><circle cx="250" cy="50" r="22" fill="${P.sun}"/>` + mountains(k, 150) + `<rect y="140" width="300" height="160" fill="${P.grass}"/>`,
    subj: k.P("M136,140 L164,140 C220,180 40,200 120,236 L300,280 V300 H70 C-60,240 170,190 136,140Z", "#8d8f94") + k.D(`<path d="M150,142 C190,176 20,200 110,240 L300,292" stroke="#fff" stroke-width="3" stroke-dasharray="10 9" fill="none"/>`)
      + roadSign(k, 248, 236, ["MADRID", "620 km"]) + car(k, 120, 290, { c: P.red2, s: .82, front: { skin: SK[1], hc: HC.black, mood: "tired" }, back: { skin: SK[0], hair: "kid", hc: HC.blond, mood: "tired" } }),
  }),
  el_viaje_2: (k) => ({
    bg: bgSea(k, { horizon: 160 }) + `<path d="M0,160 L40,130 L80,160Z" fill="${P.grass2}"/>` + k.bird(240, 96, .7, P.white),
    subj: ship(k, 150, 236, 1.18, { c: P.teal, deck: [{ skin: SK[0], hc: HC.brown, top: P.red2 }, { skin: SK[0], hair: "kid", hc: HC.blond, top: P.gold, mood: "laugh" }, { skin: SK[1], hair: "long", hc: HC.brown, top: P.purple }, null] }),
  }),

  // las vacaciones
  las_vacaciones_1: (k) => ({
    bg: k.bg.beach() + k.ball(270, 270, 14, P.red2),
    subj: umbrella(k, 80, 270) + k.R(30, 268, 110, 16, P.pink, 4) + k.D(`<path d="M42,270 v12 M66,270 v12 M90,270 v12 M114,270 v12" stroke="#fff" stroke-width="4"/>`)
      + k.person({ x: 170, y: 288, s: .95, arms: ["down", "wave"], hair: "short", hc: HC.brown, skin: SK[1], top: P.orange, bottom: P.blue2, hat: "sun" }) + k.person({ x: 236, y: 288, s: .95, age: "kid", arms: ["down", "down"], hair: "pony", hc: HC.black, skin: SK[1], top: P.teal, bottom: P.pink })
      + k.P("M252,262 h20 l-3,24 h-14Z", P.red2) + k.L("M252,262 q10,-12 20,0", P.ink, 2),
  }),
  las_vacaciones_2: (k) => ({
    bg: k.bg.night() + `<path d="M-10,236 L60,150 L120,236Z M90,236 L180,130 L270,236Z M220,236 L290,170 L330,236Z" fill="#323c5e"/>` + k.tree(26, 240, .5),
    subj: tent(k, 140, 250, P.orange) + k.R(98, 236, 84, 14, P.purple, 6) + k.head({ x: 124, y: 228, r: 13, hair: "short", hc: HC.brown, mood: "sleep" }) + k.head({ x: 156, y: 228, r: 13, hair: "long", hc: HC.black, skin: SK[2], mood: "sleep" })
      + k.text(186, 172, "z", 18, P.white) + k.text(200, 156, "z", 22, P.white) + campfire(k, 250, 262),
  }),

  // la moto
  la_moto_1: (k) => ({
    bg: k.bg.street(),
    subj: moto(k, 108, 288, 1.25, P.red2) + k.D(`<path d="M50,186 l4,-10 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4Z M168,170 l3,-7 l3,7 l7,3 l-7,3 l-3,7 l-3,-7 l-7,-3Z" fill="#fff"/>`)
      + k.person({ x: 236, y: 290, s: 1, arms: ["down", "hold"], hair: "short", hc: HC.black, skin: SK[3], top: P.dark, bottom: P.blue, mood: "laugh" }) + helmetObj(k, 250, 226, 18, P.gold) + k.C(248, 216, 6, SK[3]),
  }),
  la_moto_2: (k) => ({
    bg: k.bg.street(),
    subj: moto(k, 82, 232, .66, P.teal) + moto(k, 218, 232, .66, P.gold) + moto(k, 82, 296, .66, P.red2) + moto(k, 218, 296, .66, P.purple),
  }),

  // el camión
  el_camion_1: (k) => ({
    bg: bgRoad(k),
    subj: truck(k, 160, 286, 1.15, { c: P.green, load: "fruit" }),
  }),
  el_camion_2: (k) => ({
    bg: bgRoad(k),
    subj: truck(k, 122, 284, .92, { c: P.red2 }) + car(k, 258, 290, { c: P.blue2, s: .44 }),
  }),

  // la carretera
  la_carretera_1: (k) => ({
    bg: `<rect width="300" height="300" fill="${P.sky}"/><circle cx="60" cy="50" r="20" fill="${P.sun}"/>`,
    subj: k.P("M-10,170 L60,40 L140,150 L210,60 L310,190 V300 H-10Z", P.leafD) + k.P("M60,40 L44,74 L60,66 L74,78Z M210,60 L194,90 L210,82 L226,94Z", P.white) + k.P("M-10,210 C60,170 120,190 170,170 S260,150 310,160 V300 H-10Z", P.grass)
      + k.P("M300,166 C230,170 200,186 200,200 C200,226 60,222 40,250 C26,270 70,290 120,300 H40 C0,284 -6,260 20,238 C60,206 168,214 172,196 C176,180 220,162 300,156Z", "#8d8f94")
      + k.D(`<path d="M300,161 C230,166 186,180 186,198 C186,220 60,216 30,244 C16,264 50,286 80,300" stroke="#fff" stroke-width="2.5" stroke-dasharray="8 8" fill="none"/>`) + car(k, 214, 186, { c: P.red2, s: .3 }),
  }),
  la_carretera_2: (k) => ({
    bg: `<rect width="300" height="300" fill="${P.grayL}"/><path d="M0,190 C90,176 200,200 300,184 V300 H0Z" fill="${P.grass2}"/>` + k.tree(40, 210, .5) + k.tree(262, 206, .45),
    subj: cloud(k, 90, 60, 1.6, P.gray) + cloud(k, 210, 54, 1.4, P.gray) + k.R(0, 228, 300, 60, "#7a7c82", 2) + k.D(`<path d="M0,258 h300" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/><ellipse cx="70" cy="276" rx="34" ry="5" fill="${P.blueL}" opacity=".9"/><ellipse cx="226" cy="246" rx="28" ry="4" fill="${P.blueL}" opacity=".9"/>`)
      + k.D([...Array(34)].map((_, i) => `<path d="M${8 + (i * 89) % 292},${84 + (i * 47 + (i * i * 7)) % 150} l-6,14" stroke="${P.blue}" stroke-width="2.6" stroke-linecap="round"/>`).join("")) + car(k, 150, 270, { c: P.red2, s: .8 }) + k.D(`<path d="M228,232 l40,-10 v24Z" fill="${P.sun}" opacity=".7"/>`),
  }),

  // la parada
  la_parada_1: (k) => ({
    bg: k.bg.park({ trees: false }) + k.tree(220, 200, .75) + k.tree(280, 196, .6) + `<path d="M0,214 H300" stroke="${P.woodL}" stroke-width="4"/>` + [...Array(16)].map((_, i) => `<rect x="${i * 20}" y="196" width="5" height="30" fill="${P.woodL}"/>`).join(""),
    subj: busStop(k, 60, 280, "BUS", { shelter: true, sub: "7" }) + k.person({ x: 140, y: 284, s: .85, legs: "sit", arms: ["down", "down"], hair: "bun", hc: HC.gray, skin: SK[0], top: P.lilac, bottom: P.dark, glasses: true }),
  }),
  la_parada_2: (k) => ({
    bg: k.bg.street() + `<rect y="236" width="300" height="64" fill="${P.tile}"/><path d="M0,256 H300 M0,278 H300" stroke="#d9d0c2" stroke-width="2"/>` + `<ellipse cx="248" cy="232" rx="40" ry="8" fill="${P.grayL}"/><rect x="242" y="196" width="12" height="36" fill="${P.grayL}"/><path d="M248,196 q-14,-10 -24,4 M248,196 q14,-10 24,4" stroke="${P.blue2}" stroke-width="4" fill="none"/>`,
    subj: k.R(27, 70, 6, 210, P.grayD, 2) + k.R(4, 60, 52, 26, P.gold, 4) + k.text(30, 79, "TAXI", 15, P.ink, 900) + taxi(k, 120, 286, { s: .62 }) + taxi(k, 224, 286, { s: .62 }),
  }),

  // el asiento
  el_asiento_1: (k) => ({
    bg: bgCabin(k, { kind: "train", view: "city" }),
    subj: cabinWindow(k, 14, 48, 128, 92, 8) + seat(k, 200, 280, P.red2) + k.person({ x: 200, y: 280, s: .9, legs: "sit", arms: ["point", "down"], hair: "short", hc: HC.brown, skin: SK[1], top: P.teal, bottom: P.navy }),
  }),
  el_asiento_2: (k) => ({
    bg: bgCabin(k, { kind: "bus", view: "city" }),
    subj: seat(k, 60, 280, P.blue2, .8) + k.person({ x: 60, y: 280, s: .75, legs: "sit", hair: "long", hc: HC.black, skin: SK[3], top: P.gold, bottom: P.navy }) + seat(k, 150, 280, P.blue2, .8)
      + seat(k, 240, 280, P.blue2, .8) + k.person({ x: 240, y: 280, s: .75, legs: "sit", hair: "short", hc: HC.gray, skin: SK[0], top: P.red, bottom: P.dark, glasses: true }),
  }),

  // el conductor
  el_conductor_1: (k) => ({
    bg: k.bg.street(),
    subj: bus(k, 4, 266, { c: P.red2, s: .9, door: "open", route: "4", driver: { skin: SK[2], hc: HC.black, must: true, top: P.navy } }) + ucap(k, 4 + 214 * .9, 266 - 86 * .9, 11 * .9) + k.C(4 + 230 * .9, 266 - 104 * .9, 6, SK[2])
      + k.person({ x: 254, y: 292, s: .7, age: "kid", arms: ["wave", "down"], hair: "kid", hc: HC.blond, skin: SK[0], top: P.gold, bottom: P.blue }) + k.person({ x: 210, y: 294, s: .66, age: "kid", arms: ["down", "wave"], hair: "pony", hc: HC.black, skin: SK[3], top: P.teal, bottom: P.pink }),
  }),
  el_conductor_2: (k) => ({
    bg: k.bg.street(),
    subj: taxi(k, 150, 284, { s: 1.55, front: { skin: SK[1], hair: "bald", hc: HC.black, must: true, mood: "laugh" } }),
  }),

  // el pasajero
  el_pasajero_1: (k) => ({
    bg: bgTarmac(k),
    subj: plane(k, 140, 120, 1.25, { tail: P.red2, door: true }) + k.P("M234,130 L120,250 H160 L250,152Z", P.grayL) + k.D([...Array(8)].map((_, i) => `<path d="M${226 - i * 13},${140 + i * 13.5} h24" stroke="${P.grayD}" stroke-width="2.5"/>`).join("")) + k.R(120, 250, 150, 20, P.grayD, 4) + k.C(140, 274, 8, P.ink) + k.C(250, 274, 8, P.ink)
      + k.person({ x: 222, y: 154, s: .45, arms: ["down", "down"], hair: "long", hc: HC.black, skin: SK[3], top: P.pink, bottom: P.navy }) + k.person({ x: 192, y: 186, s: .45, arms: ["down", "wave"], hair: "short", hc: HC.brown, skin: SK[0], top: P.teal, bottom: P.dark }) + k.person({ x: 162, y: 218, s: .45, arms: ["down", "down"], hair: "bun", hc: HC.gray, skin: SK[1], top: P.gold, bottom: P.dark }),
  }),
  el_pasajero_2: (k) => ({
    bg: k.bg.street(),
    subj: bus(k, 30, 280, { c: P.teal, s: 1, faces: [{ skin: SK[0], hair: "long", hc: HC.red, top: P.gold }, null, { skin: SK[3], hc: HC.black, top: P.red2 }, { skin: SK[1], hair: "bun", hc: HC.gray, top: P.purple, glasses: true }] }),
  }),

  // el mapa
  el_mapa_1: (k) => ({
    bg: k.bg.street() + k.tree(150, 236, .55),
    subj: k.person({ x: 62, y: 290, s: 1, arms: ["down", "out"], hair: "short", hc: HC.black, skin: SK[2], top: P.red, bottom: P.navy }) + k.person({ x: 238, y: 290, s: 1, arms: ["out", "down"], hair: "long", hc: HC.blond, skin: SK[0], top: P.teal, bottom: P.blue }) + mapSheet(k, 108, 166, 84, 64),
  }),
  el_mapa_2: (k) => ({
    bg: k.bg.classroom(),
    subj: worldMap(k, 70, 44, 170, 100) + k.person({ x: 60, y: 284, s: .95, arms: ["down", "point"], hair: "bun", hc: HC.brown, skin: SK[1], top: P.purple, bottom: P.dark, glasses: true }) + k.L("M120,182 L176,110", P.wood, 4),
  }),

  // la gasolina
  la_gasolina_1: (k) => ({
    bg: `<rect width="300" height="300" fill="${P.sky}"/><rect y="0" width="300" height="34" fill="${P.red2}"/><rect y="34" width="300" height="8" fill="${P.white}"/><rect x="250" y="42" width="14" height="194" fill="${P.grayL}"/><rect y="236" width="300" height="64" fill="${P.grayL}"/><path d="M0,190 H300 V236 H0Z" fill="${P.grass}"/>`,
    subj: pump(k, 46, 280) + car(k, 196, 290, { c: P.blue2, s: .92 }) + hose(k, 76, 200, 116, 238),
  }),
  la_gasolina_2: (k) => ({
    bg: `<rect width="300" height="300" fill="${P.sky}"/><rect y="0" width="300" height="34" fill="${P.red2}"/><rect y="34" width="300" height="8" fill="${P.white}"/><rect y="236" width="300" height="64" fill="${P.grayL}"/><path d="M0,190 H300 V236 H0Z" fill="${P.grass}"/>`,
    subj: pump(k, 90, 280, P.red2, "2,50 €") + k.R(28, 120, 4, 160, P.grayD, 1) + k.R(4, 76, 52, 50, P.white, 5) + k.text(30, 96, "LITRO", 10, P.ink) + k.text(30, 116, "2,50€", 14, P.red2, 900)
      + k.person({ x: 210, y: 290, s: 1, arms: ["head", "head"], mood: "wow", hair: "short", hc: HC.brown, skin: SK[0], top: P.green, bottom: P.navy }) + sweat(k, 240, 150),
  }),

  // el vuelo
  el_vuelo_1: (k) => ({
    bg: bgAirport(k),
    subj: board(k, 26, 36, 248, [{ t: "VUELO   DESTINO  HORA" }, { t: "IB 305  LIMA     10:15" }, { t: "UX 112  ROMA     11:40", hi: 1 }, { t: "AV 027  QUITO    12:05" }], { rh: 22, head: true }) + k.L("M60,26 V36 M240,26 V36", P.grayD, 3)
      + suitcase(k, 40, 290, 50, 70, P.red2, { trolley: true }) + k.person({ x: 150, y: 292, s: .95, face: "back", arms: ["down", "up"], hair: "long", hc: HC.brown, top: P.teal, bottom: P.navy }),
  }),
  el_vuelo_2: (k) => ({
    bg: bgCabin(k, { kind: "plane", view: "night", wall: P.grayL }),
    subj: seat(k, 150, 280, P.navy) + k.R(112, 216, 76, 30, P.purple, 8) + k.person({ x: 150, y: 280, s: .95, legs: "sit", mood: "sleep", hair: "short", hc: HC.black, skin: SK[2], top: P.red, bottom: P.blue })
      + k.P(`M${150 - 26},${hy(280, .95) + 18} Q150,${hy(280, .95) + 40} ${150 + 26},${hy(280, .95) + 18} L${150 + 20},${hy(280, .95) + 30} Q150,${hy(280, .95) + 46} ${150 - 20},${hy(280, .95) + 30}Z`, P.gold) + k.R(112, 216, 76, 30, P.purple, 8)
      + k.text(196, 112, "z", 18, P.ink) + k.text(212, 96, "z", 24, P.ink) + k.R(222, 154, 64, 44, P.ink, 5) + k.D(`<path d="M232,186 Q254,156 276,176" stroke="${P.gold}" stroke-width="2" stroke-dasharray="4 3" fill="none"/>`) + k.text(254, 194, "12 h", 10, "#fff"),
  }),

  // la rueda
  la_rueda_1: (k) => ({
    bg: k.bg.park(),
    subj: bike(k, 150, 268, 1.6, P.red2) + ring(k, 150 - 40 * 1.6, 268 - 28 * 1.6, 26 * 1.6, P.gold, 4) + ring(k, 150 + 40 * 1.6, 268 - 28 * 1.6, 26 * 1.6, P.gold, 4),
  }),
  la_rueda_2: (k) => ({
    bg: bgRoad(k),
    subj: car(k, 120, 280, { c: P.red2, s: 1, noFront: true }) + k.R(170, 246, 18, 16, P.grayD, 2) + k.person({ x: 250, y: 290, s: .95, arms: ["hold", "down"], hair: "short", hc: HC.brown, skin: SK[1], top: P.blue, bottom: P.navy }) + tyre(k, 222, 226, 19) + k.L("M282,240 l10,10", P.grayD, 5),
  }),

  // la mochila
  la_mochila_1: (k) => ({
    bg: bgCountry(k, { mountains: true }) + `<path d="M140,300 C150,260 140,230 160,206" stroke="${P.tan}" stroke-width="30" fill="none"/>`,
    subj: k.person({ x: 150, y: 286, s: 1.1, face: "back", arms: ["down", "down"], hair: "short", hc: HC.brown, top: P.blue2, bottom: P.navy }) + k.L(`M128,${286 - 104 * 1.1} v32 M172,${286 - 104 * 1.1} v32`, P.ink, 5) + backpack(k, 150, 286 - 50 * 1.1, 1.05, P.orange, P.redD)
      + k.R(118, 286 - 66 * 1.1, 64, 14, P.purple, 7),
  }),
  la_mochila_2: (k) => ({
    bg: k.bg.living(),
    subj: k.R(84, 160, 76, 76, P.green, 20) + k.E(122, 162, 34, 9, P.leafD) + k.R(96, 196, 52, 32, P.leafD, 8)
      + k.g("rotate(-12 154 160)", mapSheet(k, 118, 130, 66, 46)) + k.person({ x: 236, y: 290, s: 1, arms: ["point", "down"], hair: "pony", hc: HC.black, skin: SK[2], top: P.gold, bottom: P.navy }),
  }),

  // el puerto
  el_puerto_1: (k) => ({
    bg: bgSea(k, { horizon: 140 }) + `<rect x="250" y="70" width="22" height="80" fill="${P.white}"/><rect x="250" y="88" width="22" height="12" fill="${P.red2}"/><rect x="250" y="118" width="22" height="12" fill="${P.red2}"/><rect x="246" y="58" width="30" height="14" fill="${P.gold}"/><path d="M244,58 L261,44 L278,58Z" fill="${P.red2}"/>`,
    subj: k.R(0, 236, 300, 64, P.woodL, 2) + k.D([...Array(10)].map((_, i) => `<path d="M${i * 30 + 15},236 V300" stroke="${P.wood}" stroke-width="2"/>`).join("")) + [40, 260].map(x => k.R(x, 222, 16, 18, P.dark, 4)).join("")
      + ship(k, 140, 224, .9, { c: P.blue2, water: false }) + crate(k, 220, 290, 40, 36) + crate(k, 250, 290, 40, 36) + crate(k, 234, 254, 40, 30),
  }),
  el_puerto_2: (k) => ({
    bg: bgSea(k, { horizon: 140 }) + ship(k, 70, 150, .35, { water: false }),
    subj: k.R(0, 220, 300, 80, P.grayL, 2) + k.L("M210,220 V40 M210,44 H120 M130,44 V96 M190,44 L210,64", P.gold, 7) + k.R(116, 96, 28, 14, P.dark, 2) + container(k, 162, 220, 88, 40, P.red2) + container(k, 162, 180, 88, 36, P.blue2) + container(k, 250, 220, 50, 40, P.green)
      + k.person({ x: 76, y: 284, s: 1, arms: ["down", "point"], hair: "bald", hc: HC.gray, skin: SK[1], top: P.orange, bottom: P.navy, beard: true }) + helmet(k, 76, hy(284), 22, P.gold),
  }),

  // conducir
  conducir_1: (k) => ({
    bg: bgRoad(k),
    subj: car(k, 150, 280, { c: P.teal, s: 1.5, front: { skin: SK[1], hair: "long", hc: HC.brown, mood: "happy" } }),
  }),
  conducir_2: (k) => ({
    bg: k.bg.street(),
    subj: bus(k, -60, 286, { c: P.green, s: 1.35, route: "21", driver: { skin: SK[3], hair: "pony", hc: HC.black, top: P.navy } }),
  }),

  // viajar
  viajar_1: (k) => ({
    bg: bgCabin(k, { kind: "plane", view: "sky" }),
    subj: seat(k, 190, 280, P.red2) + k.person({ x: 190, y: 280, s: .95, legs: "sit", arms: ["point", "down"], mood: "laugh", hair: "long", hc: HC.red, skin: SK[0], top: P.gold, bottom: P.navy }) + k.R(52, 220, 60, 8, P.grayD, 2) + k.R(56, 228, 4, 50, P.grayD, 1) + k.cup(80, 220, P.white),
  }),
  viajar_2: (k) => ({
    bg: bgRoad(k, { trees: false }) + roadSign(k, 40, 232, ["PERÚ →"], P.leafD),
    subj: wornPack(k, 110, 286, 1, P.orange) + k.person({ x: 110, y: 286, s: 1, legs: "walk", arms: ["down", "down"], hair: "short", hc: HC.brown, skin: SK[1], top: P.teal, bottom: P.navy, hat: "cap" }) + packStraps(k, 110, 286, 1, P.redD)
      + wornPack(k, 216, 286, 1, P.purple) + k.person({ x: 216, y: 286, s: 1, legs: "walk", arms: ["down", "down"], hair: "pony", hc: HC.black, skin: SK[3], top: P.red2, bottom: P.blue }) + packStraps(k, 216, 286, 1, P.navy),
  }),

  // llegar
  llegar_1: (k) => ({
    bg: bgStation(k) + hangClock(k, 210, 64, 20, 4, 0),
    subj: train(k, -6, 230, { c: P.white, len: 220, accent: P.blue2 }) + speed(k, 0, 160, 0) + k.person({ x: 260, y: 290, s: .9, arms: ["down", "wave"], hair: "bun", hc: HC.brown, skin: SK[2], top: P.purple, bottom: P.dark }),
  }),
  llegar_2: (k) => ({
    bg: k.bg.night() + `<rect x="0" y="80" width="300" height="156" fill="#4b4a6b"/><path d="M-10,84 L150,10 L310,84Z" fill="#3a3352"/>` + k.window(30, 110, 50, 50, "#26304f") + k.window(220, 110, 50, 50, "#26304f"),
    subj: k.door(110, 236, 80, 140, P.woodL) + k.C(206, 110, 8, P.gold) + clockT(k, 250, 196, 22, 11, 55)
      + k.person({ x: 148, y: 288, s: 1, arms: ["down", "out"], mood: "tired", hair: "short", hc: HC.black, skin: SK[1], top: P.blue2, bottom: P.navy }) + k.R(206, 190, 10, 6, P.gold, 2),
  }),

  // salir
  salir_1: (k) => ({
    bg: bgHouseFront(k),
    subj: k.R(60, 90, 180, 146, P.wall2, 2) + k.P("M48,94 L150,40 L252,94Z", P.redD) + k.door(120, 236, 60, 110, P.woodL, .4) + clockT(k, 150, 106, 14, 8, 0)
      + k.person({ x: 70, y: 290, s: .92, legs: "walk", arms: ["down", "wave"], hair: "short", hc: HC.brown, skin: SK[1], top: P.blue2, bottom: P.navy }) + k.person({ x: 150, y: 292, s: .8, age: "kid", legs: "walk", hair: "kid", hc: HC.brown, skin: SK[1], top: P.gold, bottom: P.blue })
      + k.person({ x: 232, y: 290, s: .92, legs: "walk", arms: ["down", "down"], hair: "long", hc: HC.black, skin: SK[2], top: P.red, bottom: P.dark }) + briefcase(k, 262, 248),
  }),
  salir_2: (k) => ({
    bg: bgStation(k, { sign: false }),
    subj: train(k, 80, 230, { c: P.white, len: 250, accent: P.red2 }) + speed(k, 70, 150, 0) + k.D(`<path d="M74,140 h-30 M74,160 h-40 M74,180 h-30" stroke="${P.grayD}" stroke-width="3.5" stroke-linecap="round"/>`) + hangClock(k, 60, 70, 26, 9, 0)
      + board(k, 140, 34, 130, [{ t: "9:00 SALE", hi: 1 }], { rh: 22 }),
  }),

  // perder
  perder_1: (k) => ({
    bg: k.bg.street() + busStop(k, 26, 236),
    subj: bus(k, 92, 284, { c: P.gold, s: .86, route: "3" }) + k.D(`<path d="M86,170 h-24 M86,190 h-34 M86,210 h-24" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`) + k.person({ x: 58, y: 288, s: .9, legs: "run", arms: ["down", "wave"], mood: "sad", hair: "long", hc: HC.brown, skin: SK[0], top: P.red2, bottom: P.navy }),
  }),
  perder_2: (k) => ({
    bg: bgStation(k, { sign: true }),
    subj: k.person({ x: 140, y: 290, s: 1.05, arms: ["out", "out"], mood: "sad", hair: "short", hc: HC.black, skin: SK[3], top: P.green, bottom: P.navy }) + qmark(k, 140, 112, 32)
      + ticket(k, 214, 262, 50, 24, "TREN", P.gold, 20),
  }),

  // esperar
  esperar_1: (k) => ({
    bg: bgStation(k),
    subj: hangClock(k, 210, 80, 28, 10, 30) + k.person({ x: 130, y: 290, s: 1.02, arms: ["front", "down"], mood: "tired", hair: "long", hc: HC.blond, skin: SK[0], top: P.purple, bottom: P.navy }) + k.R(82, 182, 14, 8, P.ink, 3)
      + suitcase(k, 176, 290, 40, 54, P.teal),
  }),
  esperar_2: (k) => ({
    bg: bgAirport(k) + plane(k, 170, 86, .4, { tail: P.teal }),
    subj: k.R(20, 238, 260, 10, P.grayD, 3) + [60, 150, 240].map(x => k.R(x - 32, 176, 64, 66, P.blue, 10) + k.R(x - 4, 248, 8, 36, P.grayD, 1)).join("")
      + k.person({ x: 60, y: 284, s: .8, legs: "sit", arms: ["down", "down"], hair: "short", hc: HC.brown, skin: SK[1], top: P.red, bottom: P.navy }) + k.person({ x: 150, y: 284, s: .8, legs: "sit", arms: ["down", "down"], hair: "long", hc: HC.black, skin: SK[2], top: P.gold, bottom: P.navy })
      + k.person({ x: 240, y: 284, s: .8, legs: "sit", age: "kid", mood: "tired", hair: "kid", hc: HC.brown, skin: SK[1], top: P.green, bottom: P.blue }),
  }),

  // aparcar
  aparcar_1: (k) => ({
    bg: bgHouseFront(k) + k.tree(280, 236, .55),
    subj: house(k, 30, 228, 200, 120, P.wall2, { door: true }) + `` + car(k, 140, 280, { c: P.red2, s: 1, front: { skin: SK[2], hc: HC.black } }) + k.L("M262,260 Q266,214 234,208", P.gold, 6) + k.P("M226,200 l14,0 l-6,16Z", P.gold),
  }),
  aparcar_2: (k) => ({
    bg: k.bg.street(),
    subj: noParking(k, 46, 280) + car(k, 170, 290, { c: P.blue2, s: .9 }) + k.person({ x: 270, y: 290, s: .9, arms: ["point", "hip"], mood: "angry", hair: "short", hc: HC.black, skin: SK[1], top: P.navy, bottom: P.navy }) + ucap(k, 270, hy(290, .9), 22 * .9),
  }),

  // parar
  parar_1: (k) => ({
    bg: k.bg.street(),
    subj: busStop(k, 270, 284, "BUS") + bus(k, 4, 284, { c: P.blue2, s: .95, door: "open", route: "5", driver: { skin: SK[0], hc: HC.brown } }) + k.person({ x: 222, y: 292, s: .78, arms: ["down", "down"], hair: "bun", hc: HC.gray, skin: SK[1], top: P.red, bottom: P.dark }),
  }),
  parar_2: (k) => ({
    bg: k.bg.street(),
    subj: car(k, 64, 290, { c: P.red2, s: .7 }) + car(k, 236, 290, { c: P.gold, s: .7, flip: true }) + k.person({ x: 150, y: 290, s: 1.05, arms: ["up", "out"], hair: "short", hc: HC.brown, skin: SK[2], top: P.navy, bottom: P.navy, mood: "angry" }) + ucap(k, 150, hy(290, 1.05), 22 * 1.05)
      + k.R(128, 196, 44, 10, P.gold, 2),
  }),

  // visitar
  visitar_1: (k) => ({
    bg: bgCountry(k, { trees: false }),
    subj: castle(k, 150, 230, .85) + k.person({ x: 56, y: 292, s: .82, arms: ["down", "hold"], hair: "short", hc: HC.black, skin: SK[3], top: P.red2, bottom: P.blue, hat: "sun" }) + k.R(52, 214, 30, 20, P.ink, 4) + k.R(58, 209, 10, 6, P.ink, 2) + k.D(dring(67, 224, 6, P.grayL, 3))
      + k.person({ x: 248, y: 292, s: .82, arms: ["point", "down"], hair: "long", hc: HC.blond, skin: SK[0], top: P.teal, bottom: P.navy }),
  }),
  visitar_2: (k) => ({
    bg: bgHouseFront(k, { sun: true }) + house(k, 200, 232, 110, 90, P.cream, { roof: P.red }),
    subj: house(k, 20, 236, 150, 120, P.wall2, { roof: P.red, open: .5 }) + k.person({ x: 95, y: 290, s: .9, arms: ["out", "out"], hair: "bun", hc: HC.white, skin: SK[0], top: P.lilac, bottom: P.dark, glasses: true, dress: true })
      + k.person({ x: 224, y: 290, s: .95, arms: ["out", "down"], hair: "long", hc: HC.brown, skin: SK[1], top: P.teal, bottom: P.navy }) + suitcase(k, 248, 290, 40, 56, P.red2, { trolley: true }),
  }),

  // montar
  montar_1: (k) => ({
    bg: bgCountry(k) + `<path d="M0,220 H300 M0,240 H300" stroke="${P.woodL}" stroke-width="4"/>` + [...Array(8)].map((_, i) => `<rect x="${i * 40 + 10}" y="210" width="6" height="40" fill="${P.woodL}"/>`).join(""),
    subj: horse(k, 136, 286, 1.2, P.brown) + k.R(118, 166, 44, 14, P.red2, 5) + rider(k, 140, 286, 1.2 * 100, { s: .8, age: "kid", hair: "pony", hc: HC.blond, skin: SK[0], top: P.pink, bottom: P.blue, arms: ["front", "front"] }) + helmet(k, 140, hy(286 - (120 - 52 * .8), .8, true), 25 * .8, P.navy),
  }),
  montar_2: (k) => ({
    bg: k.bg.street() + k.tree(270, 236, .55),
    subj: scooter(k, 150, 288, 1.2, P.teal) + k.person({ x: 146, y: 266, s: .85, age: "kid", arms: ["out", "out"], hair: "kid", hc: HC.black, skin: SK[2], top: P.red2, bottom: P.blue, mood: "laugh" }) + helmet(k, 146, hy(266, .85, true), 25 * .85, P.gold) + speed(k, 70, 200, 3, 40, P.white),
  }),

  // rápido
  rapido_1: (k) => ({
    bg: bgSea(k, { horizon: 190 }),
    subj: plane(k, 170, 90, .82, { tail: P.red2 }) + speed(k, 62, 76, 3, 50, P.white, 14) + ship(k, 150, 250, .62, { c: P.teal }),
  }),
  rapido_2: (k) => ({
    bg: k.bg.street(),
    subj: moto(k, 170, 290, 1.25, P.red2) + rider(k, 158, 290, 60 * 1.25, { s: .85, hair: "short", hc: HC.black, skin: SK[1], top: P.dark, bottom: P.navy, arms: ["front", "front"], mood: "laugh" }) + helmet(k, 158, hy(290 - (75 - 52 * .85), .85), 22 * .85, P.red2) + speed(k, 70, 200, 4, 54, P.white, 14),
  }),

  // lento
  lento_1: (k) => ({
    bg: k.bg.street(),
    subj: car(k, 58, 290, { c: P.red2, s: .62, front: { skin: SK[1], hc: HC.black, mood: "angry" } }) + car(k, 166, 290, { c: P.gold, s: .62, front: { skin: SK[0], hair: "long", hc: HC.blond, mood: "tired" } }) + car(k, 268, 290, { c: P.teal, s: .62, front: { skin: SK[3], hc: HC.black, mood: "sad" } })
      + snail(k, 150, 236, 1.1),
  }),
  lento_2: (k) => ({
    bg: k.bg.park() + `<rect x="270" y="150" width="4" height="80" fill="${P.grayD}"/><path d="M274,150 h20 v14 h-20Z" fill="${P.red2}"/>`,
    subj: tortoise(k, 90, 282, 1.4) + rabbit(k, 236, 238, 1.1) + speed(k, 200, 196, 3, 40, P.white),
  }),

  // libre
  libre_1: (k) => ({
    bg: k.bg.street(),
    subj: taxi(k, 150, 284, { s: 1.4, libre: true }),
  }),
  libre_2: (k) => ({
    bg: k.bg.room({ wall: P.wall, wx: 120 }),
    subj: k.table(144, 166, 84, 56) + k.P("M168,150 h18 v10 q0,6 -6,6 h-6 q-6,0 -6,-6Z", P.red2) + k.L("M186,153 q6,0 5,5 q-1,4 -5,3", P.red2, 2.5) + k.E(206, 165, 12, 2.5, P.white) + k.E(206, 161, 6, 4, P.tan) + k.chair(290, 236, P.woodL, true) + k.person({ x: 258, y: 236, s: .85, legs: "sit", hair: "long", hc: HC.black, skin: SK[2], top: P.pink, bottom: P.navy })
      + k.chair(84, 236, P.teal, false) + k.person({ x: 40, y: 290, s: .95, arms: ["down", "point"], mood: "happy", hair: "short", hc: HC.brown, skin: SK[0], top: P.gold, bottom: P.dark }) + qmark(k, 40, 64, 26, P.blue),
  }),

  // próximo
  proximo_1: (k) => ({
    bg: bgStation(k) + hangClock(k, 250, 60, 18, 10, 25),
    subj: board(k, 30, 44, 160, [{ t: "PRÓXIMO TREN", hi: 1 }, { t: "5 min" }], { rh: 24, head: false }) + k.L("M60,0 V44 M160,0 V44", P.grayD, 3)
      + k.person({ x: 90, y: 290, s: .9, arms: ["down", "down"], hair: "short", hc: HC.brown, skin: SK[1], top: P.red, bottom: P.navy }) + k.person({ x: 190, y: 290, s: .9, arms: ["front", "down"], hair: "long", hc: HC.black, skin: SK[3], top: P.gold, bottom: P.dark }),
  }),
  proximo_2: (k) => ({
    bg: k.bg.street(),
    subj: busStop(k, 250, 284, "BUS", { sub: "7" }) + bus(k, -30, 284, { c: P.red2, s: .95, route: "7", driver: { skin: SK[2], hc: HC.black } }),
  }),

  // despacio
  despacio_1: (k) => ({
    bg: bgRoad(k),
    subj: car(k, 134, 280, { c: P.lilac, s: 1.35, front: { skin: SK[0], hair: "bald", hc: HC.gray, glasses: true, must: true } }) + snail(k, 250, 286, .9),
  }),
  despacio_2: (k) => ({
    bg: k.bg.park() + snail(k, 250, 270, .8),
    subj: k.person({ x: 140, y: 286, s: 1.05, legs: "walk", arms: ["down", "out"], hair: "bun", hc: HC.white, skin: SK[1], top: P.purple, bottom: P.dark, glasses: true }) + k.L("M206,190 V288 M206,190 q0,-12 -12,-10", P.brownD, 6),
  }),

  // a pie
  a_pie_1: (k) => ({
    bg: k.bg.street() + `<rect y="236" width="300" height="64" fill="${P.grayL}"/>`,
    subj: k.D([30, 60, 90].map((x, i) => `<ellipse cx="${x}" cy="${280 - (i % 2) * 10}" rx="9" ry="5" fill="${P.grayD}" opacity=".5"/>`).join("")) + k.person({ x: 170, y: 286, s: 1.05, legs: "walk", arms: ["down", "down"], hair: "short", hc: HC.brown, skin: SK[2], top: P.navy, bottom: P.dark }) + briefcase(k, 202, 236 + 0),
  }),
  a_pie_2: (k) => ({
    bg: bgCountry(k, { trees: false }) + `<rect x="196" y="110" width="104" height="126" fill="${P.red}"/><path d="M190,112 L248,74 L306,112Z" fill="${P.redD}"/><rect x="232" y="180" width="32" height="56" fill="${P.woodL}"/>` + k.text(248, 160, "ESCUELA", 12, P.white) + `<path d="M0,250 C60,240 120,250 200,236" stroke="${P.tan}" stroke-width="26" fill="none"/>`,
    subj: wornPack(k, 72, 286, .72, P.blue2) + k.person({ x: 72, y: 286, s: .9, age: "kid", legs: "walk", arms: ["down", "out"], hair: "kid", hc: HC.black, skin: SK[3], top: P.gold, bottom: P.blue })
      + packStraps(k, 72, 286, .72, P.blue) + wornPack(k, 150, 286, .72, P.pink) + k.person({ x: 150, y: 286, s: .9, age: "kid", legs: "walk", arms: ["out", "down"], hair: "pony", hc: HC.brown, skin: SK[0], top: P.teal, bottom: P.pink }) + packStraps(k, 150, 286, .72, P.redD),
  }),

  // ¡buen viaje!
  buen_viaje_1: (k) => ({
    bg: bgStation(k),
    subj: train(k, -60, 228, { c: P.white, len: 240, s: 1.2, accent: P.red2, faces: [null, null, { skin: SK[0], hair: "bun", hc: HC.white, glasses: true, top: P.lilac }, null] }) + k.C(-60 + (10 + 2 * 38 + 30) * 1.2, 228 - 92 * 1.2, 6, SK[0])
      + k.person({ x: 250, y: 290, s: .9, age: "kid", arms: ["down", "wave"], mood: "laugh", hair: "kid", hc: HC.brown, skin: SK[0], top: P.gold, bottom: P.blue }),
  }),
  buen_viaje_2: (k) => ({
    bg: bgAirport(k) + plane(k, 160, 100, .4, { tail: P.red2 }),
    subj: suitcase(k, 30, 290, 46, 64, P.teal, { trolley: true }) + k.person({ x: 100, y: 290, s: .95, arms: ["wave", "down"], hair: "short", hc: HC.brown, skin: SK[1], top: P.blue2, bottom: P.navy, mood: "happy" })
      + k.person({ x: 196, y: 290, s: .9, arms: ["down", "wave"], mood: "laugh", hair: "long", hc: HC.black, skin: SK[3], top: P.pink, bottom: P.dark }) + k.person({ x: 258, y: 290, s: .9, arms: ["down", "wave"], mood: "laugh", hair: "short", hc: HC.red, skin: SK[0], top: P.gold, bottom: P.navy, beard: true }),
  }),

  // ¿a qué hora?
  a_que_hora_1: (k) => ({
    bg: bgStation(k, { sign: false }) + train(k, 150, 228, { len: 200, accent: P.blue2 }),
    subj: hangClock(k, 80, 70, 30, 9, 15) + k.person({ x: 110, y: 290, s: 1, arms: ["down", "up"], hair: "long", hc: HC.red, skin: SK[0], top: P.teal, bottom: P.navy }) + qmark(k, 156, 112, 36) + suitcase(k, 30, 290, 40, 54, P.purple),
  }),
  a_que_hora_2: (k) => ({
    bg: bgAirport(k),
    subj: plane(k, 150, 90, .55, { tail: P.teal }) + k.D(`<path d="M50,110 L100,100" stroke="#fff" stroke-width="0"/>`) + k.person({ x: 150, y: 290, s: 1.02, arms: ["down", "front"], hair: "short", hc: HC.black, skin: SK[2], top: P.red, bottom: P.navy }) + k.R(184, 202, 14, 9, P.ink, 3) + qmark(k, 214, 172, 36),
  }),

  // mientras
  mientras_1: (k) => ({
    bg: bgCabin(k, { kind: "train", view: "country" }),
    subj: seat(k, 150, 282, P.teal) + k.person({ x: 150, y: 282, s: .95, legs: "sit", arms: ["hold", "hold"], hair: "long", hc: HC.brown, skin: SK[1], top: P.red, bottom: P.navy }) + book(k, 150, 244, P.blue2),
  }),
  mientras_2: (k) => ({
    bg: bgRoad(k),
    subj: car(k, 150, 280, { c: P.blue2, s: 1.55, front: { skin: SK[2], hc: HC.black, mood: "happy" }, back: { skin: SK[2], hair: "kid", hc: HC.black, mood: "sleep" } }) + k.text(118, 112, "z", 16, P.ink) + k.text(130, 98, "z", 20, P.ink),
  }),
};
