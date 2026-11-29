// Scenes for the "restaurante" group: drinks and eating out.
// The kit has no glasses, bottles, cutlery, waiters or dining rooms, so the helpers below build them once.
// Every helper takes the kit first; y is the base (where the thing stands) unless noted.

const FL = 236;                 // floor line
const TOP = 164;                // default dining-table top
const LOOK = {                  // tunable sizes and colours for this group, kept in one place
  tableW: 120, clothDrop: 34, chalk: "#3d3a3f",
};

// ---------- settings ----------
const restBg = (k, o = {}) => {
  const P = k.PAL;
  let s = `<rect width="300" height="300" fill="${o.wall || P.wall}"/>`;
  s += `<rect y="170" width="300" height="66" fill="${o.panel || P.wall2}"/>` + [8, 82, 156, 230].map((x) => `<rect x="${x}" y="180" width="62" height="46" rx="3" fill="none" stroke="${P.woodLL}" stroke-width="2.5"/>`).join("");
  s += k.R(0, 165, 300, 7, P.woodL, 2);
  s += `<rect y="236" width="300" height="64" fill="${P.floor}"/>` + [...Array(10)].map((_, i) => [0, 1, 2].map((j) => (i + j) % 2 ? `<rect x="${i * 30}" y="${236 + j * 22}" width="30" height="22" fill="${P.floor2}"/>` : "").join("")).join("");
  if (o.night) s += k.window(o.wx ?? 206, 40, 70, 64, P.navy) + `<circle cx="${(o.wx ?? 206) + 50}" cy="58" r="6" fill="${P.paper}"/>`;
  else if (o.window) s += k.window(o.wx ?? 206, 40, 70, 64);
  if (o.board !== false) {
    const bx = o.bx ?? 24, by = o.by ?? 36;
    s += k.R(bx, by, 96, 68, P.wood, 4) + `<rect x="${bx + 6}" y="${by + 6}" width="84" height="56" fill="${LOOK.chalk}"/>` + k.text(bx + 48, by + 24, "MENÚ", 13, P.paper)
      + `<path d="M${bx + 14},${by + 36} h48 M${bx + 14},${by + 46} h56 M${bx + 14},${by + 56} h40" stroke="${P.paper}" stroke-width="2" opacity=".7"/><path d="M${bx + 72},${by + 36} h8 M${bx + 76},${by + 46} h6 M${bx + 66},${by + 56} h10" stroke="${P.gold}" stroke-width="2"/>`;
  }
  (o.lamps ?? [160]).forEach((x) => { s += `<path d="M${x},0 V26" stroke="${P.dark}" stroke-width="2"/>` + k.P(`M${x - 18},44 h36 l-8,-18 h-20Z`, P.gold) + `<ellipse cx="${x}" cy="46" rx="9" ry="4" fill="${P.paper}"/>`; });
  return s;
};
// a bar or café: shelves of bottles and a back counter
const barBg = (k, o = {}) => {
  const P = k.PAL;
  let s = `<rect width="300" height="300" fill="${o.wall || P.wall3}"/>`;
  [64, 120].forEach((y, r) => {
    s += k.R(10, y, 280, 7, P.woodL, 2);
    [...Array(11)].forEach((_, i) => { const x = 24 + i * 25, c = [P.leafD, P.redD, P.brownD, P.gold, P.blue][(i + r * 2) % 5]; s += bottle(k, x, y, .42, c); });
  });
  s += `<rect y="236" width="300" height="64" fill="${P.floor}"/>`;
  if (o.counter !== false) s += counter(k, 0, o.cy ?? 176, 300);
  return s;
};
const counter = (k, x, y, w) => { const P = k.PAL; return k.R(x, y, w, 12, P.woodLL, 3) + k.R(x + 4, y + 12, w - 8, FL - y - 12, P.wood, 2) + k.D([...Array(Math.floor(w / 50))].map((_, i) => `<rect x="${x + 14 + i * 50}" y="${y + 22}" width="36" height="${FL - y - 34}" rx="3" fill="none" stroke="${P.woodL}" stroke-width="2.5"/>`).join("")); };
// a pavement terrace in front of coloured houses
const terraceBg = (k, o = {}) => { const P = k.PAL; return k.bg.street() + `<rect y="236" width="300" height="64" fill="${P.grayL}"/>` + [...Array(7)].map((_, i) => `<path d="M${i * 50},236 V300" stroke="${P.gray}" stroke-width="2"/>`).join("") + (o.plants === false ? "" : k.plant(24, 236, .7) + k.plant(276, 236, .7)); };
// a restaurant front: wall, striped awning, sign, door and window
const facade = (k, x, w, o = {}) => {
  const P = k.PAL, y0 = o.y0 ?? 60, cols = o.stripes || [P.red2, P.white];
  let s = k.R(x, y0, w, FL - y0, o.wall || P.cream, 2);
  s += k.R(x - 6, y0 - 30, w + 12, 30, P.wood, 3) + k.text(x + w / 2, y0 - 10, o.sign || "RESTAURANTE", o.signSize || 15, P.paper);
  const n = 8, sw = (w + 12) / n;
  s += [...Array(n)].map((_, i) => k.P(`M${x - 6 + i * sw},${y0} h${sw} v24 q${-sw / 2},10 ${-sw},0Z`, cols[i % cols.length])).join("");
  s += k.door(x + w - 74, FL, 54, 112, P.woodL);
  s += k.R(x + 14, y0 + 44, w - 104, 74, P.paper, 3) + `<rect x="${x + 20}" y="${y0 + 50}" width="${w - 116}" height="62" fill="${P.sun}"/>`;
  return s;
};

// ---------- furniture ----------
const tbl = (k, x, w = LOOK.tableW, y = TOP, cloth = k.PAL.white, check = null) => {
  const P = k.PAL, d = LOOK.clothDrop;
  let s = k.R(x + w / 2 - 6, y + d - 4, 12, FL - y - d, P.wood, 2) + k.E(x + w / 2, FL - 2, 28, 5, P.wood);
  s += k.R(x - 4, y, w + 8, d, cloth, 4);
  if (check) s += k.D([...Array(Math.floor(w / 16) + 1)].map((_, i) => `<rect x="${x + i * 16}" y="${y}" width="8" height="${d}" fill="${check}" opacity=".45"/>`).join("") + `<rect x="${x - 4}" y="${y + 9}" width="${w + 8}" height="8" fill="${check}" opacity=".3"/><rect x="${x - 4}" y="${y + 25}" width="${w + 8}" height="8" fill="${check}" opacity=".3"/>`);
  return s;
};
// plain wooden table (home)
const woodTable = (k, x, w = 130, y = TOP) => k.table(x, y, w, FL - y - 20);
// a person sitting on a chair; the chair stands behind them
const diner = (k, o) => { const flip = o.flip; return k.chair(flip ? o.x + 30 : o.x - 30, FL, o.chairC || k.PAL.woodL, flip) + k.person({ legs: "sit", ...o, y: FL }); };
const emptyChair = (k, x, flip = false, c) => k.chair(x, FL, c || k.PAL.woodL, flip);
// a waiter: black shirt and trousers, long white apron, red bow tie
const waiter = (k, o) => {
  const P = k.PAL, u = o.s || 1, x = o.x, y = o.y ?? FL;
  let g = k.person({ hair: "short", hc: P.hair.black, top: P.ink, bottom: P.ink, shoes: P.dark, ...o, y });
  if (o.legs !== "run") g += k.R(x - 20 * u, y - 56 * u, 40 * u, 44 * u, P.white, 4 * u) + k.D(`<path d="M${x - 20 * u},${y - 50 * u} h${40 * u}" stroke="${P.grayL}" stroke-width="${2 * u}"/>`);
  g += k.P(`M${x - 10 * u},${y - 100 * u} l${10 * u},${10 * u} l${10 * u},${-10 * u}Z`, P.white);
  g += k.P(`M${x - 10 * u},${y - 101 * u} l${10 * u},${4 * u} l${10 * u},${-4 * u} v${10 * u} l${-10 * u},${-4 * u} l${-10 * u},${4 * u}Z`, P.red2);
  return g;
};
// a cook: white jacket, toque, red neckerchief
const chef = (k, o) => {
  const P = k.PAL, u = o.s || 1, x = o.x, y = o.y ?? FL, hy = y - 124 * u, r = 22 * u;
  let g = k.person({ hair: "short", top: P.white, bottom: P.grayD, ...o, y });
  g += k.R(x - 15 * u, hy - r - 14 * u, 30 * u, 20 * u, P.white, 3) + k.C(x - 12 * u, hy - r - 20 * u, 11 * u, P.white) + k.C(x, hy - r - 26 * u, 13 * u, P.white) + k.C(x + 12 * u, hy - r - 20 * u, 11 * u, P.white);
  g += k.P(`M${x - 11 * u},${y - 101 * u} l${11 * u},${11 * u} l${11 * u},${-11 * u}Z`, P.red2);
  g += k.D([-1, 1].map((sg) => `<circle cx="${x + sg * 7 * u}" cy="${y - 80 * u}" r="${2 * u}" fill="${P.grayL}"/><circle cx="${x + sg * 7 * u}" cy="${y - 66 * u}" r="${2 * u}" fill="${P.grayL}"/>`).join(""));
  return g;
};

// ---------- tableware ----------
const glass = (k, x, y, s = 1, liq, level = .72) => {
  const P = k.PAL, h = 46 * s, t = 15 * s, b = 11 * s;
  liq = liq || P.blueL;
  let g = k.P(`M${x - t},${y - h} L${x + t},${y - h} L${x + b},${y} L${x - b},${y}Z`, P.cloud);
  if (level > 0) { const lw = b + (t - b) * level - 2 * s; g += k.P(`M${x - lw},${y - h * level} L${x + lw},${y - h * level} L${x + b - 2 * s},${y - 3 * s} L${x - b + 2 * s},${y - 3 * s}Z`, liq); }
  return g + k.D(`<path d="M${x - t + 4 * s},${y - h + 6 * s} L${x - b + 4 * s},${y - 8 * s}" stroke="#fff" stroke-width="${3 * s}" stroke-linecap="round" opacity=".9"/><path d="M${x - t},${y - h} H${x + t}" stroke="${P.grayL}" stroke-width="${1.5 * s}"/>`);
};
const wineGlass = (k, x, y, s = 1, liq, level = .55) => {
  const P = k.PAL; liq = liq || P.redD;
  let g = k.R(x - 2 * s, y - 34 * s, 4 * s, 32 * s, P.cloud, 1) + k.E(x, y - 2 * s, 13 * s, 3.5 * s, P.cloud);
  g += k.P(`M${x - 17 * s},${y - 72 * s} Q${x - 19 * s},${y - 36 * s} ${x},${y - 34 * s} Q${x + 19 * s},${y - 36 * s} ${x + 17 * s},${y - 72 * s}Z`, P.cloud);
  if (level > 0) { const top = y - 36 * s - 34 * s * level; g += k.P(`M${x - 17 * s},${top} Q${x - 17 * s},${y - 37 * s} ${x},${y - 36 * s} Q${x + 17 * s},${y - 37 * s} ${x + 17 * s},${top}Z`, liq); }
  return g + k.D(`<path d="M${x - 11 * s},${y - 66 * s} q-2,${16 * s} ${2 * s},${24 * s}" stroke="#fff" stroke-width="${2.6 * s}" fill="none" stroke-linecap="round"/>`);
};
const beerMug = (k, x, y, s = 1, frost = false) => {
  const P = k.PAL;
  let g = k.L(`M${x + 15 * s},${y - 42 * s} h${10 * s} q${6 * s},0 ${6 * s},${6 * s} v${18 * s} q0,${6 * s} ${-6 * s},${6 * s} h${-10 * s}`, P.cloud, 6 * s);
  g += k.R(x - 17 * s, y - 52 * s, 34 * s, 52 * s, P.gold, 4 * s);
  g += k.R(x - 19 * s, y - 60 * s, 38 * s, 12 * s, P.white, 6 * s) + k.C(x - 9 * s, y - 60 * s, 8 * s, P.white) + k.C(x + 6 * s, y - 62 * s, 9 * s, P.white);
  g += k.D(`<path d="M${x - 9 * s},${y - 40 * s} V${y - 8 * s} M${x + 3 * s},${y - 40 * s} V${y - 8 * s}" stroke="${P.yellow}" stroke-width="${3 * s}" stroke-linecap="round"/><circle cx="${x + 9 * s}" cy="${y - 20 * s}" r="${1.6 * s}" fill="${P.paper}"/><circle cx="${x - 3 * s}" cy="${y - 30 * s}" r="${1.3 * s}" fill="${P.paper}"/>`);
  if (frost) g += k.D([[-14, -36], [13, -28], [-12, -14], [12, -10]].map(([dx, dy]) => `<path d="M${x + dx * s},${y + dy * s} q${-2 * s},${4 * s} 0,${6 * s} q${2 * s},${-2 * s} 0,${-6 * s}Z" fill="${P.blueL}"/>`).join(""));
  return g;
};
const bottle = (k, x, y, s = 1, c, label, cap) => {
  const P = k.PAL; c = c || P.leafD;
  let g = k.R(x - 13 * s, y - 60 * s, 26 * s, 60 * s, c, 6 * s) + k.P(`M${x - 13 * s},${y - 56 * s} Q${x - 13 * s},${y - 74 * s} ${x - 5 * s},${y - 78 * s} h${10 * s} Q${x + 13 * s},${y - 74 * s} ${x + 13 * s},${y - 56 * s}Z`, c);
  g += k.R(x - 5 * s, y - 96 * s, 10 * s, 22 * s, c, 2 * s) + k.R(x - 6 * s, y - 100 * s, 12 * s, 8 * s, cap || P.gold, 2 * s);
  if (label !== false) g += k.R(x - 11 * s, y - 46 * s, 22 * s, 24 * s, label || P.cream, 2 * s);
  return g + k.D(`<path d="M${x - 8 * s},${y - 56 * s} V${y - 6 * s}" stroke="#fff" stroke-width="${2.4 * s}" opacity=".35" stroke-linecap="round"/>`);
};
const waterBottle = (k, x, y, s = 1, level = .8) => {
  const P = k.PAL;
  let g = k.R(x - 15 * s, y - 70 * s, 30 * s, 70 * s, P.cloud, 7 * s) + k.P(`M${x - 15 * s},${y - 64 * s} Q${x - 15 * s},${y - 84 * s} ${x - 6 * s},${y - 88 * s} h${12 * s} Q${x + 15 * s},${y - 84 * s} ${x + 15 * s},${y - 64 * s}Z`, P.cloud) + k.R(x - 7 * s, y - 98 * s, 14 * s, 12 * s, P.blue, 2 * s);
  if (level > 0) g += k.R(x - 12 * s, y - 66 * s * level, 24 * s, 66 * s * level - 3 * s, P.blueL, 5 * s);
  return g + k.R(x - 15 * s, y - 46 * s, 30 * s, 16 * s, P.blue2, 1) + k.D(`<path d="M${x - 8 * s},${y - 38 * s} q4,-5 8,0 t8,0" stroke="#fff" stroke-width="${2 * s}" fill="none"/>`);
};
const can = (k, x, y, s = 1, c) => { const P = k.PAL; c = c || P.red2; return k.R(x - 11 * s, y - 40 * s, 22 * s, 40 * s, c, 4 * s) + k.R(x - 10 * s, y - 43 * s, 20 * s, 5 * s, P.grayL, 2 * s) + k.D(`<path d="M${x - 11 * s},${y - 24 * s} q${11 * s},${-8 * s} ${22 * s},0" stroke="${P.white}" stroke-width="${3 * s}" fill="none"/><path d="M${x - 6 * s},${y - 36 * s} V${y - 6 * s}" stroke="#fff" stroke-width="${2 * s}" opacity=".35"/>`); };
const straw = (k, x, y, len = 40, c) => k.L(`M${x},${y} l${len * .28},${-len}`, c || k.PAL.red2, 4);
const mug = (k, x, y, s = 1, c, drink, saucer = true) => {
  const P = k.PAL; c = c || P.white;
  let g = saucer ? k.E(x, y - 2 * s, 32 * s, 6 * s, P.white) + k.D(`<ellipse cx="${x}" cy="${y - 3 * s}" rx="${22 * s}" ry="${3 * s}" fill="none" stroke="${P.grayL}" stroke-width="1.5"/>`) : "";
  g += k.L(`M${x + 16 * s},${y - 34 * s} q${14 * s},0 ${12 * s},${12 * s} q${-2 * s},${10 * s} ${-14 * s},${8 * s}`, c, 6 * s);
  g += k.P(`M${x - 20 * s},${y - 40 * s} h${40 * s} v${18 * s} q0,${16 * s} ${-16 * s},${16 * s} h${-8 * s} q${-16 * s},0 ${-16 * s},${-16 * s}Z`, c);
  if (drink) g += k.E(x, y - 40 * s, 19 * s, 4 * s, drink);
  return g;
};
const steam = (k, x, y, s = 1, c = "#ffffffcc") => k.line(`M${x - 8 * s},${y} q${-6 * s},${-8 * s} 0,${-16 * s} q${6 * s},${-8 * s} 0,${-16 * s} M${x + 7 * s},${y} q${-6 * s},${-8 * s} 0,${-16 * s} q${6 * s},${-8 * s} 0,${-16 * s}`, c, 3 * s);
const teapot = (k, x, y, s = 1, c) => { const P = k.PAL; c = c || P.teal; return k.L(`M${x + 24 * s},${y - 26 * s} q${16 * s},${-4 * s} ${20 * s},${-20 * s}`, c, 7 * s) + k.L(`M${x - 26 * s},${y - 34 * s} q${-16 * s},0 ${-14 * s},${14 * s} q${2 * s},${8 * s} ${12 * s},${8 * s}`, c, 5 * s) + k.E(x, y - 22 * s, 28 * s, 22 * s, c) + k.E(x, y - 44 * s, 15 * s, 4 * s, c) + k.C(x, y - 50 * s, 4 * s, P.gold) + k.D(`<path d="M${x - 18 * s},${y - 24 * s} h${36 * s}" stroke="${P.white}" stroke-width="${3 * s}" opacity=".6"/>`); };
const teaTag = (k, x, y) => k.D(`<path d="M${x},${y} q6,10 2,22" stroke="${k.PAL.ink}" stroke-width="1" fill="none"/>`) + k.R(x - 3, y + 20, 11, 12, k.PAL.gold, 1);
const lemon = (k, x, y, r = 9) => k.C(x, y, r, k.PAL.gold) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .72}" fill="#fbe7a0"/><path d="M${x - r * .7},${y} H${x + r * .7} M${x},${y - r * .7} V${y + r * .7} M${x - r * .5},${y - r * .5} L${x + r * .5},${y + r * .5} M${x + r * .5},${y - r * .5} L${x - r * .5},${y + r * .5}" stroke="${k.PAL.gold}" stroke-width="1.2"/>`);
const orange = (k, x, y, r = 14, half = false) => half ? k.C(x, y, r, k.PAL.orange) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .78}" fill="${k.PAL.yellow}"/>` + [0, 1, 2, 3, 4, 5].map((i) => { const a = i * Math.PI / 3; return `<path d="M${x},${y} L${x + Math.cos(a) * r * .74},${y + Math.sin(a) * r * .74}" stroke="${k.PAL.orange}" stroke-width="1.4"/>`; }).join("")) : k.C(x, y, r, k.PAL.orange) + k.E(x + 3, y - r + 1, 5, 3, k.PAL.leaf, -20) + k.D(`<circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .2}" fill="#fff" opacity=".4"/>`);

// cutlery: drawn upright, y = top, rot in degrees about the middle
const fork = (k, x, y, s = 1, rot = 0, c) => { const P = k.PAL; c = c || P.gray; const L = 72 * s; return k.g(`rotate(${rot} ${x} ${y + L / 2})`, [-6, -2, 2, 6].map((d) => k.R(x + d * s - 1.3 * s, y, 2.6 * s, 18 * s, c, 1)).join("") + k.R(x - 8 * s, y + 15 * s, 16 * s, 9 * s, c, 4 * s) + k.R(x - 3 * s, y + 22 * s, 6 * s, 50 * s, c, 3 * s)); };
const knife = (k, x, y, s = 1, rot = 0) => { const P = k.PAL, L = 72 * s; return k.g(`rotate(${rot} ${x} ${y + L / 2})`, k.P(`M${x - 4 * s},${y + 40 * s} L${x - 4 * s},${y + 2 * s} Q${x + 7 * s},${y + 6 * s} ${x + 5 * s},${y + 40 * s}Z`, P.grayL) + k.R(x - 4.5 * s, y + 38 * s, 9 * s, 34 * s, P.dark, 3 * s)); };
const bigKnife = (k, x, y, s = 1, rot = 0) => { const P = k.PAL; return k.g(`rotate(${rot} ${x} ${y})`, k.P(`M${x - 8 * s},${y} V${y - 70 * s} Q${x + 12 * s},${y - 60 * s} ${x + 12 * s},${y}Z`, P.grayL) + k.R(x - 8 * s, y, 18 * s, 40 * s, P.brownD, 4 * s) + k.D(`<circle cx="${x + 1 * s}" cy="${y + 12 * s}" r="${2 * s}" fill="${P.grayL}"/><circle cx="${x + 1 * s}" cy="${y + 28 * s}" r="${2 * s}" fill="${P.grayL}"/>`)); };
const spoon = (k, x, y, s = 1, rot = 0, c) => { const P = k.PAL; c = c || P.gray; return k.g(`rotate(${rot} ${x} ${y + 36 * s})`, k.E(x, y + 12 * s, 9 * s, 13 * s, c) + k.R(x - 2.5 * s, y + 22 * s, 5 * s, 50 * s, c, 2.5 * s)); };

// a plate seen from the side, with food on it
const dish = (k, x, y, w = 90, food = "pasta") => {
  const P = k.PAL, q = w / 90;
  let f = "";
  if (food === "pasta") f = k.E(x, y - 12 * q, 30 * q, 15 * q, P.yellow) + k.line(`M${x - 22 * q},${y - 12 * q} q6,-10 12,0 t12,0 t12,0 M${x - 16 * q},${y - 20 * q} q6,-8 12,0 t12,0 M${x - 26 * q},${y - 6 * q} q8,-6 16,0 t16,0 t16,0`, P.tan, 2.2 * q) + k.E(x + 2 * q, y - 24 * q, 13 * q, 7 * q, P.red2) + k.E(x + 8 * q, y - 30 * q, 5 * q, 3 * q, P.leaf, -20);
  if (food === "steak") f = k.E(x - 8 * q, y - 9 * q, 26 * q, 11 * q, P.brownD) + k.line(`M${x - 24 * q},${y - 12 * q} l10,-6 M${x - 12 * q},${y - 10 * q} l10,-6 M${x},${y - 9 * q} l8,-5`, P.ink, 2) + [0, 1, 2, 3].map((i) => k.R(x + 18 * q + i * 5 * q, y - 22 * q + (i % 2) * 4, 4 * q, 18 * q, P.gold, 1)).join("") + k.C(x - 26 * q, y - 14 * q, 5 * q, P.leaf);
  if (food === "salad") f = [[-20, -10, -30], [-8, -16, 10], [6, -12, -10], [18, -10, 30], [0, -6, 0]].map(([dx, dy, a]) => k.E(x + dx * q, y + dy * q, 13 * q, 8 * q, dx % 2 ? P.leafD : P.leaf, a)).join("") + k.C(x - 10 * q, y - 16 * q, 5 * q, P.red2) + k.C(x + 12 * q, y - 18 * q, 5 * q, P.red2) + k.C(x + 2 * q, y - 22 * q, 4 * q, P.gold);
  if (food === "cake") f = k.P(`M${x - 22 * q},${y - 4 * q} L${x + 18 * q},${y - 4 * q} L${x + 18 * q},${y - 30 * q} L${x - 22 * q},${y - 22 * q}Z`, P.brownD) + k.R(x - 22 * q, y - 16 * q, 40 * q, 4 * q, P.cream, 1) + k.P(`M${x - 22 * q},${y - 22 * q} L${x + 18 * q},${y - 30 * q} L${x + 14 * q},${y - 34 * q} L${x - 22 * q},${y - 26 * q}Z`, P.brown) + k.C(x + 10 * q, y - 36 * q, 5 * q, P.red2);
  if (food === "crumbs") f = k.line(`M${x - 18 * q},${y - 3 * q} h6 M${x + 4 * q},${y - 4 * q} h5 M${x + 16 * q},${y - 3 * q} h4`, P.brown, 2.4);
  return f + k.E(x, y, w / 2, w / 9, P.white) + k.D(`<ellipse cx="${x}" cy="${y - 1}" rx="${w / 2 - 8}" ry="${w / 9 - 3}" fill="none" stroke="#e3ddd2" stroke-width="2"/>`);
};
// plate seen from above (place settings, close-ups)
const plateTop = (k, x, y, r = 50, food = null) => { const P = k.PAL; let g = k.C(x, y, r, P.white) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .72}" fill="none" stroke="#e3ddd2" stroke-width="2.5"/>`); if (food === "steak") g += k.E(x - 6, y + 2, r * .42, r * .3, P.brownD, -10) + k.line(`M${x - 22},${y - 4} l12,10 M${x - 10},${y - 10} l12,10`, P.ink, 2); return g; };
const bowl = (k, x, y, s = 1, soup) => { const P = k.PAL; soup = soup || P.orange; return k.P(`M${x - 32 * s},${y - 26 * s} h${64 * s} q0,${26 * s} ${-32 * s},${26 * s} q${-32 * s},0 ${-32 * s},${-26 * s}Z`, P.white) + k.E(x, y - 26 * s, 30 * s, 6 * s, soup) + k.D(`<path d="M${x - 24 * s},${y - 14 * s} h${48 * s}" stroke="${P.blue2}" stroke-width="${3 * s}"/><circle cx="${x - 8 * s}" cy="${y - 27 * s}" r="${2 * s}" fill="${P.leaf}"/><circle cx="${x + 9 * s}" cy="${y - 25 * s}" r="${2 * s}" fill="${P.leaf}"/>`); };
const paella = (k, x, y, s = 1) => { const P = k.PAL; return k.R(x - 64 * s, y - 14 * s, 18 * s, 7 * s, P.dark, 3) + k.R(x + 46 * s, y - 14 * s, 18 * s, 7 * s, P.dark, 3) + k.E(x, y - 8 * s, 52 * s, 16 * s, P.dark) + k.E(x, y - 11 * s, 46 * s, 12 * s, P.gold) + [[-26, -12], [-4, -16], [20, -10], [6, -6], [-16, -5]].map(([dx, dy]) => k.P(`M${x + dx * s},${y + dy * s} q${6 * s},${-8 * s} ${12 * s},0 q${-6 * s},${2 * s} ${-12 * s},0Z`, P.red)).join("") + k.D([[-34, -10], [-10, -8], [14, -15], [30, -12], [0, -12], [-22, -15]].map(([dx, dy]) => `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${2.6 * s}" fill="${P.leaf}"/>`).join("")) + k.P(`M${x + 30 * s},${y - 18 * s} l${12 * s},${4 * s} l${-8 * s},${6 * s}Z`, P.yellow); };
const cakeWhole = (k, x, y, s = 1) => { const P = k.PAL; return k.E(x, y, 46 * s, 7 * s, P.white) + k.R(x - 4 * s, y - 2 * s, 8 * s, 4 * s, P.white) + k.R(x - 36 * s, y - 50 * s, 72 * s, 46 * s, P.brownD, 8 * s) + k.R(x - 36 * s, y - 34 * s, 72 * s, 6 * s, P.cream, 2) + k.P(`M${x - 38 * s},${y - 52 * s} h${76 * s} v${8 * s} q${-6 * s},${8 * s} ${-10 * s},0 q${-8 * s},${10 * s} ${-14 * s},0 q${-8 * s},${10 * s} ${-14 * s},0 q${-8 * s},${10 * s} ${-14 * s},0 q${-8 * s},${10 * s} ${-14 * s},0 q${-6 * s},${8 * s} ${-10 * s},0Z`, P.brown) + [-20, 0, 20].map((d) => k.C(x + d * s, y - 58 * s, 6 * s, P.red2)).join(""); };
const pizza = (k, x, y, r = 40) => { const P = k.PAL; return k.E(x, y, r, r * .36, P.tan) + k.E(x, y - 1, r * .84, r * .28, P.red) + k.D([[-.4, -.05], [.3, .08], [0, -.12], [.5, -.1], [-.15, .12]].map(([a, b]) => `<ellipse cx="${x + a * r}" cy="${y + b * r}" rx="${r * .12}" ry="${r * .06}" fill="${P.redD}"/>`).join("") + [[-.2, 0], [.15, -.04], [-.55, .02], [.35, .14]].map(([a, b]) => `<ellipse cx="${x + a * r}" cy="${y + b * r}" rx="${r * .1}" ry="${r * .05}" fill="${P.cream}"/>`).join("")); };
const pizzaBox = (k, x, y, w = 70) => { const P = k.PAL; return k.R(x - w / 2, y - 16, w, 16, P.tan, 2) + k.D(`<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="4" fill="${P.brown}" opacity=".4"/>`) + k.text(x, y - 3, "PIZZA", 10, P.red2); };
const flan = (k, x, y, s = 1) => { const P = k.PAL; return k.E(x, y, 22 * s, 5 * s, P.white) + k.P(`M${x - 16 * s},${y - 2 * s} L${x - 11 * s},${y - 22 * s} h${22 * s} L${x + 16 * s},${y - 2 * s}Z`, P.yellow) + k.E(x, y - 22 * s, 11 * s, 3 * s, P.brown); };
const iceCream = (k, x, y, s = 1) => { const P = k.PAL; return k.P(`M${x - 14 * s},${y - 20 * s} h${28 * s} l${-6 * s},${16 * s} h${-16 * s}Z`, P.cloud) + k.R(x - 2 * s, y - 6 * s, 4 * s, 6 * s, P.cloud) + k.E(x, y - 1 * s, 10 * s, 3 * s, P.cloud) + k.C(x - 7 * s, y - 24 * s, 9 * s, P.rose) + k.C(x + 7 * s, y - 24 * s, 9 * s, P.cream) + k.C(x, y - 33 * s, 9 * s, P.brown); };
const tray = (k, x, y, w = 70) => k.E(x, y, w / 2, 6, k.PAL.grayL) + k.D(`<ellipse cx="${x}" cy="${y - 1}" rx="${w / 2 - 5}" ry="3" fill="none" stroke="${k.PAL.gray}" stroke-width="1.5"/>`);
const candle = (k, x, y) => { const P = k.PAL; return k.R(x - 8, y - 4, 16, 4, P.gold, 2) + k.R(x - 4, y - 30, 8, 26, P.cream, 2) + k.P(`M${x},${y - 44} q6,8 0,12 q-6,-4 0,-12Z`, P.orange) + k.D(`<circle cx="${x}" cy="${y - 36}" r="12" fill="${P.sun}" opacity=".35"/>`); };
const flowers = (k, x, y) => { const P = k.PAL; return k.L(`M${x - 6},${y - 20} l-6,-18 M${x},${y - 20} v-24 M${x + 6},${y - 20} l6,-18`, P.leafD, 2.4) + k.C(x - 12, y - 40, 6, P.rose) + k.C(x, y - 46, 6, P.gold) + k.C(x + 12, y - 40, 6, P.red2) + k.R(x - 8, y - 22, 16, 22, P.blueL, 4); };
const umbrella = (k, x, top, poleTo = FL) => { const P = k.PAL; return k.R(x - 3, top, 6, poleTo - top, P.grayD, 2) + k.P(`M${x - 80},${top + 24} Q${x},${top - 30} ${x + 80},${top + 24}Z`, P.red2) + k.D([-1, 0, 1].map((d) => `<path d="M${x + d * 54 - 12},${top + 20} q12,12 24,0" fill="${P.white}"/>`).join("")); };

// ---------- paper things ----------
const menuCard = (k, x, y, s = 1, open = false, pic = null) => {
  const P = k.PAL;
  if (!open) return k.R(x - 24 * s, y - 66 * s, 48 * s, 66 * s, P.redD, 4) + k.text(x, y - 40 * s, "MENÚ", 11 * s, P.gold) + k.D(`<path d="M${x - 14 * s},${y - 30 * s} h${28 * s}" stroke="${P.gold}" stroke-width="1.6"/>`);
  let g = k.R(x - 46 * s, y - 60 * s, 92 * s, 60 * s, P.redD, 4) + k.R(x - 42 * s, y - 56 * s, 41 * s, 52 * s, P.paper, 2) + k.R(x + 1 * s, y - 56 * s, 41 * s, 52 * s, P.paper, 2);
  g += k.D([0, 1, 2, 3].map((i) => `<path d="M${x - 36 * s},${y - (44 - i * 11) * s} h${28 * s}" stroke="${P.grayD}" stroke-width="${2 * s}"/>`).join(""));
  if (pic === "salad") g += dish(k, x + 22 * s, y - 20 * s, 32 * s, "salad");
  else g += k.D([0, 1, 2, 3].map((i) => `<path d="M${x + 7 * s},${y - (44 - i * 11) * s} h${28 * s}" stroke="${P.grayD}" stroke-width="${2 * s}"/>`).join(""));
  return g;
};
const billSlip = (k, x, y, s = 1, total = null) => {
  const P = k.PAL, w = 40 * s, h = 58 * s;
  let g = k.P(`M${x - w / 2},${y - h} h${w} v${h} l${-w / 8},${-4 * s} l${-w / 8},${4 * s} l${-w / 8},${-4 * s} l${-w / 8},${4 * s} l${-w / 8},${-4 * s} l${-w / 8},${4 * s} l${-w / 8},${-4 * s} l${-w / 8},${4 * s}Z`, P.white);
  g += k.D([0, 1, 2].map((i) => `<path d="M${x - w / 2 + 6 * s},${y - h + (12 + i * 9) * s} h${w * .45} M${x + w / 2 - 6 * s},${y - h + (12 + i * 9) * s} h${-w * .2}" stroke="${P.gray}" stroke-width="${2 * s}"/>`).join(""));
  if (total) g += k.text(x, y - 10 * s, total, 9 * s, P.ink);
  else g += k.D(`<path d="M${x - w / 2 + 6 * s},${y - 14 * s} h${w - 12 * s}" stroke="${P.ink}" stroke-width="${2.6 * s}"/>`);
  return g;
};
const billFolder = (k, x, y, s = 1) => k.R(x - 20 * s, y - 34 * s, 40 * s, 34 * s, k.PAL.dark, 3) + k.R(x - 14 * s, y - 46 * s, 28 * s, 16 * s, k.PAL.white, 1) + k.D(`<path d="M${x - 9 * s},${y - 40 * s} h18" stroke="${k.PAL.gray}" stroke-width="2"/>`);
const coin = (k, x, y, r = 7) => k.C(x, y, r, k.PAL.gold) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .62}" fill="none" stroke="${k.PAL.orange}" stroke-width="1.4"/>`);
const coinStack = (k, x, y, n = 3) => [...Array(n)].map((_, i) => k.E(x, y - i * 4, 11, 4, k.PAL.gold)).join("") + k.D(`<ellipse cx="${x}" cy="${y - (n - 1) * 4}" rx="6" ry="2" fill="none" stroke="${k.PAL.orange}" stroke-width="1.2"/>`);
const banknote = (k, x, y, s = 1, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 22 * s, y - 12 * s, 44 * s, 24 * s, k.PAL.grass, 2) + k.D(`<rect x="${x - 18 * s}" y="${y - 8 * s}" width="${36 * s}" height="${16 * s}" fill="none" stroke="${k.PAL.leafD}" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="${5 * s}" fill="${k.PAL.leafD}"/>`));
const cardPay = (k, x, y, s = 1, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 20 * s, y - 13 * s, 40 * s, 26 * s, k.PAL.blue2, 4) + k.R(x - 15 * s, y - 6 * s, 9 * s, 7 * s, k.PAL.gold, 1.5) + k.D(`<path d="M${x - 15 * s},${y + 7 * s} h${24 * s}" stroke="#fff" stroke-width="2"/>`));
const terminal = (k, x, y, s = 1) => { const P = k.PAL; return k.R(x - 16 * s, y - 50 * s, 32 * s, 54 * s, P.dark, 6) + k.R(x - 11 * s, y - 44 * s, 22 * s, 14 * s, P.blueL, 2) + k.D([0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${x - 10 * s + c * 8 * s}" y="${y - 24 * s + r * 8 * s}" width="${5 * s}" height="${5 * s}" rx="1" fill="${P.grayL}"/>`).join("")).join("") + `<circle cx="${x + 6 * s}" cy="${y - 37 * s}" r="${3 * s}" fill="${P.leaf}"/>`); };
const notepad = (k, x, y, s = 1) => k.R(x - 10 * s, y - 14 * s, 20 * s, 28 * s, k.PAL.white, 2) + k.D(`<path d="M${x - 6 * s},${y - 6 * s} h${12 * s} M${x - 6 * s},${y} h${12 * s} M${x - 6 * s},${y + 6 * s} h${8 * s}" stroke="${k.PAL.gray}" stroke-width="1.6"/>`) + k.L(`M${x + 14 * s},${y - 16 * s} l${-8 * s},${12 * s}`, k.PAL.blue, 3 * s);
const signBoard = (k, x, y, w, h, txt, c, tc, size = 14) => k.R(x - w / 2, y, w, h, c || k.PAL.white, 4) + k.text(x, y + h / 2 + size * .36, txt, size, tc || k.PAL.ink);
const tent = (k, x, y, txt, c) => k.P(`M${x - 30},${y} L${x - 24},${y - 26} h48 L${x + 30},${y}Z`, c || k.PAL.white) + k.text(x, y - 9, txt, 8.5, k.PAL.redD);
const handset = (k, ax, ay, bx, by) => k.L(`M${ax},${ay} L${bx},${by}`, k.PAL.dark, 7) + k.C(ax, ay, 6, k.PAL.dark) + k.C(bx, by, 6, k.PAL.dark);
const phoneBig = (k, x, y, s = 1, screen) => k.R(x - 14 * s, y - 26 * s, 28 * s, 50 * s, k.PAL.dark, 5) + k.R(x - 11 * s, y - 21 * s, 22 * s, 38 * s, screen || k.PAL.blueL, 2);
const heart = (k, x, y, r = 6, c) => k.P(`M${x},${y + r} C${x - r * 2},${y - r * .4} ${x - r},${y - r * 1.6} ${x},${y - r * .5} C${x + r},${y - r * 1.6} ${x + r * 2},${y - r * .4} ${x},${y + r}Z`, c || k.PAL.red2);
const stars = (k, x, y, n = 5, r = 7) => [...Array(n)].map((_, i) => { const cx = x + (i - (n - 1) / 2) * r * 2.4; return k.P([...Array(10)].map((_, j) => { const a = -Math.PI / 2 + j * Math.PI / 5, rr = j % 2 ? r * .45 : r; return `${j ? "L" : "M"}${(cx + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`; }).join(" ") + "Z", k.PAL.gold); }).join("");
const motion = (k, x, y, n = 3, len = 26) => k.line([...Array(n)].map((_, i) => `M${x},${y + i * 12} h${-len + i * 6}`).join(" "), k.PAL.grayD, 3);
const clockAt = (k, x, y, r, hour, min = 0) => { const P = k.PAL, ha = (hour % 12 + min / 60) * Math.PI / 6, ma = min * Math.PI / 30; return k.C(x, y, r, P.paper) + k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.dark}" stroke-width="4"/>` + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${x + Math.sin(a) * r * .78}" cy="${y - Math.cos(a) * r * .78}" r="1.6" fill="${P.dark}"/>`; }).join("") + `<path d="M${x},${y} L${x + Math.sin(ha) * r * .45},${y - Math.cos(ha) * r * .45} M${x},${y} L${x + Math.sin(ma) * r * .7},${y - Math.cos(ma) * r * .7}" stroke="${P.dark}" stroke-width="3" stroke-linecap="round"/>`); };
const fridge = (k, x, y, w = 96, h = 168) => { const P = k.PAL; return k.R(x, y - h, w, h, P.white, 8) + k.R(x + 6, y - h + 6, w - 12, h - 12, P.wallBlue, 4) + [0.33, 0.62].map((f) => k.R(x + 6, y - h + h * f, w - 12, 5, P.grayL, 1)).join("") + k.P(`M${x + w},${y - h + 4} l34,12 v${h - 24} l-34,8Z`, P.cloud) + k.R(x + w + 22, y - h + 50, 5, 40, P.grayL, 2); };
const sink = (k, x, w = 160, fx = null) => { const P = k.PAL; fx = fx ?? x + w / 2 + 14; return k.R(x, 170, w, 66, P.woodLL, 3) + k.R(x - 4, 164, w + 8, 10, P.grayL, 3) + k.R(x + 24, 168, w - 48, 14, P.gray, 4) + k.L(`M${fx},166 v-34 q0,-10 10,-10 h14`, P.grayD, 6) + k.D([0, 1].map((i) => `<rect x="${x + 12 + i * (w / 2)}" y="190" width="${w / 2 - 24}" height="36" rx="3" fill="none" stroke="${P.wood}" stroke-width="2.5"/>`).join("")); };
const bubbles = (k, pts) => pts.map(([x, y, r]) => k.C(x, y, r, k.PAL.cloud) + k.D(`<circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .25}" fill="#fff"/>`)).join("");
const pot = (k, x, y, s = 1, sauce) => { const P = k.PAL; return k.R(x - 52 * s, y - 44 * s, 104 * s, 44 * s, P.grayD, 6) + k.R(x - 66 * s, y - 38 * s, 16 * s, 8 * s, P.dark, 3) + k.R(x + 50 * s, y - 38 * s, 16 * s, 8 * s, P.dark, 3) + k.E(x, y - 44 * s, 50 * s, 8 * s, sauce || P.red2); };
const stove = (k, x, w = 150) => { const P = k.PAL; return k.R(x, 176, w, 60, P.grayL, 4) + k.R(x - 4, 170, w + 8, 10, P.dark, 3) + k.R(x + 16, 192, w - 32, 32, P.dark, 4) + k.D(`<rect x="${x + 22}" y="198" width="${w - 44}" height="20" rx="2" fill="${P.grayD}"/>`) + [0, 1, 2, 3].map((i) => k.C(x + 20 + i * ((w - 40) / 3), 184, 4, P.dark)).join(""); };
const cupboard = (k, x, y, w = 150, h = 120) => { const P = k.PAL; return k.R(x, y, w, h, P.wood, 4) + k.R(x + 8, y + 8, w - 16, h - 16, P.cream, 2) + k.R(x + 8, y + h / 2 - 3, w - 16, 6, P.woodL, 1) + k.P(`M${x},${y + 4} l-30,10 v${h - 28} l30,10Z`, P.woodL) + k.P(`M${x + w},${y + 4} l30,10 v${h - 28} l-30,10Z`, P.woodL); };
const espresso = (k, x, y) => { const P = k.PAL; return k.R(x - 34, y - 64, 68, 64, P.grayD, 6) + k.R(x - 38, y - 70, 76, 10, P.dark, 3) + k.R(x - 14, y - 40, 28, 10, P.dark, 3) + k.D(`<circle cx="${x - 22}" cy="${y - 52}" r="4" fill="${P.red2}"/><circle cx="${x + 22}" cy="${y - 52}" r="4" fill="${P.gold}"/>`); };
const toGoCup = (k, x, y, s = 1) => { const P = k.PAL; return k.P(`M${x - 22 * s},${y - 76 * s} h${44 * s} l${-7 * s},${76 * s} h${-30 * s}Z`, P.white) + k.R(x - 25 * s, y - 84 * s, 50 * s, 10 * s, P.dark, 4) + k.R(x - 18 * s, y - 90 * s, 36 * s, 8 * s, P.dark, 3) + k.P(`M${x - 20 * s},${y - 54 * s} h${40 * s} l${-2.6 * s},${28 * s} h${-34.8 * s}Z`, P.brown) + k.D(`<path d="M${x - 8 * s},${y - 44 * s} q8,-8 16,0" stroke="${P.cream}" stroke-width="${3 * s}" fill="none"/>`); };
const paperBag = (k, x, y, s = 1) => { const P = k.PAL; return k.R(x - 22 * s, y - 52 * s, 44 * s, 52 * s, P.tan, 2) + k.P(`M${x - 22 * s},${y - 52 * s} l${5 * s},${-6 * s} h${34 * s} l${5 * s},${6 * s}Z`, P.yellow) + k.D(`<path d="M${x - 10 * s},${y - 40 * s} q${10 * s},${10 * s} ${20 * s},0" stroke="${P.brown}" stroke-width="2" fill="none"/>`); };
const giftCard = (k, x, y, s = 1) => { const P = k.PAL; return k.R(x - 30 * s, y - 40 * s, 60 * s, 80 * s, P.paper, 3) + k.R(x - 26 * s, y - 36 * s, 52 * s, 72 * s, P.rose, 2) + k.C(x - 12 * s, y - 18 * s, 9 * s, P.gold) + k.C(x + 10 * s, y - 22 * s, 9 * s, P.blue2) + k.line(`M${x - 12 * s},${y - 9 * s} v${14 * s} M${x + 10 * s},${y - 13 * s} v${18 * s}`, P.ink, 1.4) + k.R(x - 16 * s, y + 10 * s, 32 * s, 18 * s, P.brownD, 3) + k.R(x - 16 * s, y + 10 * s, 32 * s, 5 * s, P.white, 2) + k.R(x - 1.5 * s, y + 2 * s, 3 * s, 8 * s, P.gold, 1); };
const balloon = (k, x, y, c) => k.line(`M${x},${y + 22} q-6,20 4,40`, k.PAL.ink, 1.4) + k.E(x, y, 16, 20, c) + k.P(`M${x - 4},${y + 22} h8 l-4,-4Z`, c);
const sauce = (k, pts) => pts.map(([x, y, r]) => k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="${k.PAL.red2}"/>`)).join("");
const napkinFold = (k, x, y, w = 40, c) => k.P(`M${x - w / 2},${y} L${x + w / 2},${y} L${x},${y - w * .7}Z`, c || k.PAL.red2) + k.D(`<path d="M${x - w / 4},${y} L${x},${y - w * .7}" stroke="#fff" stroke-width="1.4" opacity=".5"/>`);
const napkinFlat = (k, x, y, w, h, c) => k.R(x, y, w, h, c || k.PAL.red2, 3) + k.D(`<path d="M${x + 6},${y + 6} h${w - 12} v${h - 12} h${-(w - 12)}Z" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/>`);

export default {
  // ===== el café =====
  el_cafe_1: (k) => ({
    bg: k.bg.kitchen() + `<rect x="206" y="36" width="58" height="44" fill="${k.PAL.sun}"/><circle cx="250" cy="76" r="14" fill="${k.PAL.orange}"/>` + k.R(196, 166, 100, 70, k.PAL.woodLL, 3) + k.R(192, 160, 108, 10, k.PAL.wood, 3),
    subj: k.person({ x: 110, y: FL, top: k.PAL.blue2, hair: "short", arms: ["down", "front"], mood: "happy" }) + mug(k, 158, 172, 1, k.PAL.red, k.PAL.brownD, false) + steam(k, 156, 128, .9)
      + k.P(`M220,160 l8,-44 h28 l8,44Z`, k.PAL.grayD) + k.P(`M226,116 l6,-22 h20 l6,22Z`, k.PAL.gray) + k.R(234,90,16,6,k.PAL.dark,2) + k.L(`M264,108 q14,12 0,28`, k.PAL.dark, 5),
  }),
  el_cafe_2: (k) => ({
    bg: barBg(k, { cy: 196 }) + k.person({ x: 70, y: 196, top: k.PAL.teal, hair: "long", hc: k.PAL.hair.brown, arms: ["down", "front"], mood: "wow" }),
    subj: mug(k, 168, 194, 1.7, k.PAL.white, k.PAL.brownD) + k.line(`M140,112 q-10,-14 0,-28 q10,-14 0,-28 M168,110 q-10,-14 0,-28 q10,-14 0,-28 M196,112 q-10,-14 0,-28 q10,-14 0,-28`, k.PAL.red, 4) + spoon(k, 236, 132, .8, 20),
  }),
  // ===== el té =====
  el_te_1: (k) => ({
    bg: k.bg.living({ window: true }),
    subj: diner(k, { x: 96, skin: k.PAL.skin[1], hair: "bun", hc: k.PAL.hair.gray, glasses: true, top: k.PAL.purple, bottom: k.PAL.dark, arms: ["down", "front"], dress: false })
      + woodTable(k, 120, 150) + mug(k, 150, 166, .9, k.PAL.white, k.PAL.orange) + teaTag(k, 156, 128) + lemon(k, 160, 129, 7) + teapot(k, 222, 166, 1, k.PAL.teal) + lemon(k, 186, 158, 8),
  }),
  el_te_2: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wallGreen, frame: true }) + k.plant(270, FL, .8),
    subj: k.person({ x: 82, y: FL, top: k.PAL.red, hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[2], arms: ["hold", "out"], mood: "happy" }) + teapot(k, 86, 172, .7, k.PAL.leaf)
      + mug(k, 146, 146, .75, k.PAL.white, k.PAL.leaf)
      + k.person({ x: 218, y: FL, top: k.PAL.blue, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "down"], mood: "happy" }),
  }),
  // ===== el zumo =====
  el_zumo_1: (k) => ({
    bg: k.bg.kitchen(),
    subj: diner(k, { x: 104, age: "kid", hair: "pony", hc: k.PAL.hair.red, top: k.PAL.yellow, bottom: k.PAL.blue, arms: ["down", "front"] })
      + woodTable(k, 120, 150) + glass(k, 162, 166, 1.25, k.PAL.orange, .8) + straw(k, 160, 142, 40) + orange(k, 214, 152, 14) + orange(k, 244, 154, 13, true),
  }),
  el_zumo_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: counter(k, 30, 170, 240) + glass(k, 108, 170, 1.5, k.PAL.yellow, .78) + k.R(150, 82, 46, 88, k.PAL.leaf, 4) + k.P(`M150,82 l10,-18 h26 l10,18Z`, k.PAL.leafD) + k.R(180, 54, 8, 12, k.PAL.white, 2) + k.food.apple(173, 124, .45, k.PAL.red2) + k.food.apple(228, 152, .5, k.PAL.leaf) + k.food.apple(64, 156, .42, k.PAL.red2),
  }),
  // ===== la cerveza =====
  la_cerveza_1: (k) => ({
    bg: barBg(k, { counter: false }) + k.person({ x: 232, y: FL, top: k.PAL.ink, hair: "bald", hc: k.PAL.hair.brown, beard: true, arms: ["down", "down"], s: .95 }) + counter(k, 0, 176, 300),
    subj: beerMug(k, 104, 174, 1.4, true) + beerMug(k, 170, 174, 1.4, true),
  }),
  la_cerveza_2: (k) => ({
    bg: terraceBg(k) + umbrella(k, 160, 30, 164),
    subj: diner(k, { x: 96, top: k.PAL.blue2, bottom: k.PAL.dark, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: ["down", "front"], mood: "laugh" })
      + tbl(k, 120, 100, TOP, k.PAL.white, k.PAL.blue2) + beerMug(k, 146, 164, 1, true) + k.food.cheese(196, 164, .5),
  }),
  // ===== el vino =====
  el_vino_1: (k) => ({
    bg: restBg(k, { board: false, lamps: [60, 240], window: true, wx: 210 }) + k.frame(30, 50, 60, 46),
    subj: waiter(k, { x: 150, arms: ["out", "out"], mood: "happy" }) + bottle(k, 88, 142, .8, k.PAL.redD, k.PAL.cream) + bottle(k, 212, 142, .8, k.PAL.leaf, k.PAL.cream, k.PAL.white)
      + wineGlass(k, 60, 228, .9, k.PAL.redD, .6) + wineGlass(k, 240, 228, .9, k.PAL.yellow, .6),
  }),
  el_vino_2: (k) => ({
    bg: restBg(k, { night: true, board: false, lamps: [150], wx: 116 }),
    subj: diner(k, { x: 62, top: k.PAL.blue, hair: "short", hc: k.PAL.hair.gray, must: true, arms: ["down", "front"] }) + diner(k, { x: 238, flip: true, top: k.PAL.redD, hair: "long", hc: k.PAL.hair.gray, arms: ["front", "down"] })
      + tbl(k, 94, 112) + bottle(k, 150, 164, .75, k.PAL.redD) + wineGlass(k, 116, 164, .7, k.PAL.redD, .6) + wineGlass(k, 184, 164, .7, k.PAL.redD, .6) + candle(k, 136, 164),
  }),
  // ===== la botella =====
  la_botella_1: (k) => ({
    bg: restBg(k, { lamps: [150], window: true }),
    subj: tbl(k, 60, 180) + waterBottle(k, 150, 164, 1.25) + glass(k, 96, 164, .9, k.PAL.blueL, .5) + glass(k, 204, 164, .9, k.PAL.blueL, .5) + dish(k, 236, 168, 50, "salad"),
  }),
  la_botella_2: (k) => ({
    bg: k.bg.kitchen() + k.R(0, 176, 300, 60, k.PAL.woodLL, 3),
    subj: k.person({ x: 104, y: FL, top: k.PAL.green, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "front"], mood: "wow" }) + bottle(k, 156, 170, .95, k.PAL.redD)
      + k.R(150, 54, 13, 14, k.PAL.tan, 3) + k.line(`M140,66 l-10,-10 M157,46 v-14 M172,62 l10,-8`, k.PAL.gold, 3.2) + wineGlass(k, 232, 176, 1, k.PAL.redD, 0),
  }),
  // ===== el vaso =====
  el_vaso_1: (k) => ({
    bg: k.bg.outdoor() + `<circle cx="246" cy="58" r="34" fill="${k.PAL.gold}" opacity=".5"/>`,
    subj: k.person({ x: 100, y: FL, top: k.PAL.orange, hair: "short", hc: k.PAL.hair.blond, arms: ["down", "point"], mood: "tired", hat: "sun" }) + k.D(`<path d="M80,98 q-3,6 0,9 q3,-3 0,-9Z M122,96 q-3,6 0,9 q3,-3 0,-9Z" fill="${k.PAL.blue2}"/>`)
      + k.R(170, 160, 110, 10, k.PAL.woodL, 3) + k.R(214, 170, 12, 66, k.PAL.wood, 2) + glass(k, 212, 160, 1.7, k.PAL.blueL, .8) + k.D(`<rect x="196" y="98" width="12" height="12" rx="2" fill="#fff" opacity=".8"/><rect x="214" y="104" width="12" height="12" rx="2" fill="#fff" opacity=".8"/>`),
  }),
  el_vaso_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: woodTable(k, 20, 150, 150) + k.cat(70, 150, .8, k.PAL.gray) + k.g(`rotate(50 204 196)`, glass(k, 204, 214, 1.2, k.PAL.blueL, .5)) + k.D(`<path d="M222,180 q14,10 10,30 M236,174 q18,14 14,34" stroke="${k.PAL.blueL}" stroke-width="5" fill="none" stroke-linecap="round"/>`) + motion(k, 186, 168, 3, 22) + k.E(232, 236, 30, 4, k.PAL.blueL),
  }),
  // ===== el plato =====
  el_plato_1: (k) => ({
    bg: restBg(k, { lamps: [150], window: true }),
    subj: diner(k, { x: 60, top: k.PAL.teal, hair: "long", hc: k.PAL.hair.black, skin: k.PAL.skin[2], arms: ["down", "front"], mood: "wow" }) + tbl(k, 92, 176, TOP, k.PAL.white, k.PAL.red2)
      + dish(k, 180, 166, 150, "pasta") + fork(k, 108, 118, .6, -10) + wineGlass(k, 264, 164, .6, k.PAL.redD),
  }),
  el_plato_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 140, y: FL, top: k.PAL.yellow, hair: "short", hc: k.PAL.hair.black, beard: true, arms: ["front", "front"], mood: "happy" }) + sink(k, 60, 170, 74)
      + k.E(140, 156, 36, 8, k.PAL.white) + k.D(`<ellipse cx="140" cy="155" rx="26" ry="4" fill="none" stroke="#e3ddd2" stroke-width="2"/>`)
      + [0, 1, 2, 3, 4].map((i) => k.E(254, 160 - i * 8, 30, 6, k.PAL.white)).join("") + bubbles(k, [[100, 160, 8], [182, 158, 7], [116, 150, 5], [168, 148, 5], [198, 164, 5]]),
  }),
  // ===== la cuchara =====
  la_cuchara_1: (k) => ({
    bg: restBg(k, { lamps: [150], board: false, window: true, wx: 210 }) + k.frame(30, 50),
    subj: diner(k, { x: 76, top: k.PAL.red, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "front"], mood: "happy" }) + tbl(k, 104, 150) + bowl(k, 178, 166, 1.3, k.PAL.orange) + spoon(k, 128, 108, 1.2, -50) + k.R(226, 152, 34, 12, k.PAL.tan, 5) + k.line(`M232,156 l6,4 M244,156 l6,4`, k.PAL.brown, 2),
  }),
  la_cuchara_2: (k) => ({
    bg: barBg(k, { cy: 210 }),
    subj: mug(k, 150, 208, 2, k.PAL.blue2, k.PAL.brownD) + spoon(k, 166, 64, 1.3, 22) + [0, 1].map((i) => k.R(222 + i * 18, 194, 14, 14, k.PAL.white, 2)).join(""),
  }),
  // ===== el tenedor =====
  el_tenedor_1: (k) => ({
    bg: restBg(k, { lamps: [70, 230], window: true, wx: 210 }),
    subj: diner(k, { x: 80, top: k.PAL.purple, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "up"], mood: "angry" }) + tbl(k, 100, 150) + dish(k, 200, 166, 84, "steak")
      + fork(k, 124, 50, 1.25, 12) + k.D(`<circle cx="124" cy="66" r="3.4" fill="${k.PAL.brownD}"/><circle cx="131" cy="80" r="3" fill="${k.PAL.leafD}"/><circle cx="127" cy="96" r="2.8" fill="${k.PAL.brownD}"/><circle cx="136" cy="112" r="2.4" fill="${k.PAL.leafD}"/>`) + k.line(`M150,56 q6,-6 0,-12 q-6,-6 0,-12 M162,66 q6,-6 0,-12 q-6,-6 0,-12`, k.PAL.leafD, 2.6),
  }),
  el_tenedor_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: diner(k, { x: 84, age: "kid", hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.pink, bottom: k.PAL.blue, arms: ["down", "front"], mood: "eat" }) + woodTable(k, 104, 170, 166)
      + dish(k, 186, 168, 110, "pasta") + fork(k, 122, 100, 1.1, 20) + k.line(`M118,104 q8,-6 14,0 q-6,6 -14,0 M120,112 q8,-6 14,0`, k.PAL.yellow, 3) + glass(k, 256, 168, .8, k.PAL.white, .7),
  }),
  // ===== el cuchillo =====
  el_cuchillo_1: (k) => ({
    bg: restBg(k, { lamps: [150], window: true, wx: 210 }),
    subj: diner(k, { x: 74, top: k.PAL.blue, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[4], arms: ["down", "front"], mood: "happy" }) + tbl(k, 96, 170) + dish(k, 186, 168, 130, "steak")
      + knife(k, 130, 96, 1.2, 60) + fork(k, 236, 96, 1, -25),
  }),
  el_cuchillo_2: (k) => ({
    bg: k.bg.kitchen() + k.R(0, 176, 300, 60, k.PAL.grayL, 3),
    subj: chef(k, { x: 110, arms: ["hold", "out"], mood: "happy" }) + bigKnife(k, 176, 134, 1, 10) + k.R(150, 166, 120, 14, k.PAL.woodL, 4) + k.food.carrot(196, 162, .8) + [0, 1, 2].map((i) => k.E(232 + i * 12, 164, 5, 4, k.PAL.orange)).join(""),
  }),
  // ===== el camarero =====
  el_camarero_1: (k) => ({
    bg: restBg(k, { lamps: [150], window: true }),
    subj: waiter(k, { x: 96, arms: ["down", "out"], legs: "walk", mood: "happy" }) + tray(k, 158, 140, 76) + dish(k, 146, 138, 44, "steak") + glass(k, 172, 136, .6, k.PAL.redD, .6)
      + diner(k, { x: 252, flip: true, top: k.PAL.orange, hair: "long", hc: k.PAL.hair.blond, arms: ["front", "down"] }) + tbl(k, 178, 50),
  }),
  el_camarero_2: (k) => ({
    bg: restBg(k, { lamps: [70, 230], board: false, window: true, wx: 30 }),
    subj: k.person({ x: 210, y: FL, top: k.PAL.ink, bottom: k.PAL.ink, hair: "pony", hc: k.PAL.hair.red, arms: ["front", "front"], mood: "laugh" }) + k.R(190, 180, 40, 44, k.PAL.white, 4)
      + k.P(`M200,136 l10,10 l10,-10Z`, k.PAL.white) + k.P(`M200,135 l10,4 l10,-4 v10 l-10,-4 l-10,4Z`, k.PAL.red2) + notepad(k, 176, 154, .9)
      + diner(k, { x: 80, top: k.PAL.blue2, hair: "short", arms: ["down", "front"], mood: "laugh" }) + tbl(k, 50, 96) + mug(k, 120, 166, .6, k.PAL.white, k.PAL.brownD),
  }),
  // ===== la cuenta =====
  la_cuenta_1: (k) => ({
    bg: restBg(k, { lamps: [150], window: true }),
    subj: diner(k, { x: 80, top: k.PAL.green, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "up"], mood: "happy" }) + tbl(k, 50, 96) + dish(k, 98, 168, 50, "crumbs")
      + waiter(k, { x: 214, arms: ["front", "down"], mood: "happy" }) + billFolder(k, 172, 162, 1.1),
  }),
  la_cuenta_2: (k) => ({
    bg: `<rect width="300" height="300" fill="${k.PAL.white}"/>` + [...Array(10)].map((_, i) => `<rect x="${i * 32}" y="0" width="16" height="300" fill="${k.PAL.red2}" opacity=".25"/><rect y="${i * 32}" x="0" height="16" width="300" fill="${k.PAL.red2}" opacity=".25"/>`).join("") + plateTop(k, 50, 250, 44) + glass(k, 262, 120, 1, k.PAL.redD, .3),
    subj: billSlip(k, 150, 250, 3.4, "TOTAL 30 €") + k.L(`M222,250 l40,-40`, k.PAL.blue, 7) + coin(k, 60, 70, 12) + coin(k, 84, 84, 10),
  }),
  // ===== el menú =====
  el_menu_1: (k) => ({
    bg: restBg(k, { lamps: [150], board: false, window: true, wx: 116 }),
    subj: waiter(k, { x: 210, arms: ["down", "front"], mood: "happy" }) + diner(k, { x: 70, top: k.PAL.red, hair: "long", hc: k.PAL.hair.brown, arms: ["down", "out"], mood: "happy" })
      + menuCard(k, 152, 168, 1, true) + tbl(k, 92, 96) + glass(k, 112, 164, .6, k.PAL.blueL, .5),
  }),
  el_menu_2: (k) => ({
    bg: k.bg.street() + facade(k, 110, 180, { sign: "RESTAURANTE", signSize: 13 }),
    subj: k.R(56, 110, 8, 126, k.PAL.wood, 2) + k.R(126, 110, 8, 126, k.PAL.wood, 2) + k.R(48, 86, 94, 104, k.PAL.wood, 4) + k.R(54, 92, 82, 92, k.PAL.dark, 2) + k.text(95, 112, "MENÚ", 15, k.PAL.paper)
      + k.line(`M64,128 h40 M64,144 h48 M64,160 h36 M64,174 h44`, k.PAL.paper, 2.2) + k.line(`M118,128 h10 M120,144 h8 M114,160 h14`, k.PAL.gold, 2.2)
      + k.person({ x: 186, y: FL, top: k.PAL.teal, hair: "short", hc: k.PAL.hair.blond, glasses: true, arms: ["point", "hip"], mood: "happy" }),
  }),
  // ===== pedir =====
  pedir_1: (k) => ({
    bg: restBg(k, { lamps: [150], board: false, window: true, wx: 30 }) + k.frame(120, 52),
    subj: diner(k, { x: 80, top: k.PAL.purple, hair: "long", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: ["down", "front"], mood: "happy" }) + tbl(k, 92, 70) + menuCard(k, 134, 160, .95, true, "salad")
      + waiter(k, { x: 226, arms: ["hold", "down"], mood: "happy" }) + notepad(k, 214, 162, 1.1),
  }),
  pedir_2: (k) => ({
    bg: k.bg.living({ window: true }),
    subj: k.sofa(50, FL, 200, k.PAL.blue2) + k.person({ x: 112, y: FL, legs: "sit", top: k.PAL.red, hair: "short", arms: ["hold", "hold"], mood: "happy" }) + k.person({ x: 194, y: FL, legs: "sit", top: k.PAL.gold, hair: "long", hc: k.PAL.hair.blond, arms: ["down", "front"], mood: "laugh" })
      + phoneBig(k, 116, 166, 1.45) + pizza(k, 116, 160, 13) + k.R(104, 174, 24, 7, k.PAL.leaf, 3),
  }),
  // ===== pagar =====
  pagar_1: (k) => ({
    bg: barBg(k, { cy: 190 }),
    subj: k.person({ x: 76, y: FL, top: k.PAL.red2, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "out"], mood: "happy" }) + cardPay(k, 146, 140, 1.1, -10)
      + waiter(k, { x: 228, arms: ["out", "down"], mood: "happy" }) + terminal(k, 172, 162, 1.1) + k.D(`<path d="M150,112 q10,-8 20,0 M144,104 q16,-14 32,0" stroke="${k.PAL.leaf}" stroke-width="3" fill="none"/>`),
  }),
  pagar_2: (k) => ({
    bg: restBg(k, { night: true, board: false, wx: 30 }),
    subj: diner(k, { x: 90, top: k.PAL.navy, hair: "short", hc: k.PAL.hair.gray, glasses: true, arms: ["down", "out"], mood: "happy" }) + tbl(k, 110, 70) + billFolder(k, 140, 164, .9)
      + banknote(k, 158, 140, 1, -10) + banknote(k, 166, 132, 1, 8) + waiter(k, { x: 226, arms: ["out", "down"], mood: "happy" }),
  }),
  // ===== la propina =====
  la_propina_1: (k) => ({
    bg: restBg(k, { lamps: [150], board: false, window: true, wx: 30 }) + k.door(220, FL, 60, 130, k.PAL.woodL, .5),
    subj: tbl(k, 40, 150) + dish(k, 70, 168, 54, "crumbs") + billSlip(k, 112, 166, 1) + banknote(k, 158, 152, 1.1, -6) + coinStack(k, 146, 164, 3) + coinStack(k, 172, 166, 4) + coin(k, 186, 158, 7)
      + k.person({ x: 232, y: FL, s: .9, top: k.PAL.blue, hair: "short", legs: "walk", arms: ["wave", "down"], mood: "happy" }),
  }),
  la_propina_2: (k) => ({
    bg: barBg(k, { cy: 196 }) + k.R(240, 160, 36, 36, k.PAL.cloud, 6) + coinStack(k, 258, 194, 4) + k.text(258, 176, "€", 13, k.PAL.grayD),
    subj: k.person({ x: 210, y: FL, top: k.PAL.ink, bottom: k.PAL.ink, hair: "bun", hc: k.PAL.hair.black, skin: k.PAL.skin[2], arms: ["front", "down"], mood: "laugh" }) + k.R(190, 180, 40, 44, k.PAL.white, 4) + k.P(`M200,135 l10,4 l10,-4 v10 l-10,-4 l-10,4Z`, k.PAL.red2)
      + k.person({ x: 80, y: FL, top: k.PAL.green, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "out"], mood: "happy" }) + banknote(k, 152, 148, 1.3, -6) + heart(k, 210, 64, 7) + heart(k, 232, 74, 5),
  }),
  // ===== reservar =====
  reservar_1: (k) => ({
    bg: k.bg.living() + k.R(130, 40, 66, 70, k.PAL.white, 3) + k.R(130, 40, 66, 16, k.PAL.red2, 3) + k.D([0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => `<rect x="${136 + c * 12}" y="${62 + r * 11}" width="8" height="7" fill="${k.PAL.grayL}"/>`).join("")).join("") + `<circle cx="164" cy="87" r="8" fill="none" stroke="${k.PAL.red2}" stroke-width="2.4"/>`),
    subj: k.person({ x: 96, y: FL, top: k.PAL.teal, hair: "long", hc: k.PAL.hair.brown, arms: ["down", "wave"], mood: "happy" }) + handset(k, 118, 110, 140, 100)
      + k.R(170, 176, 90, 10, k.PAL.woodL, 3) + k.R(180, 186, 70, 50, k.PAL.wood, 3) + k.R(186, 160, 46, 18, k.PAL.dark, 5) + k.D(`<path d="M138,104 q22,40 52,58" stroke="${k.PAL.dark}" stroke-width="2" fill="none"/>`)
     ,
  }),
  reservar_2: (k) => ({
    bg: restBg(k, { lamps: [70, 230], window: true, wx: 210 }),
    subj: emptyChair(k, 44, false) + emptyChair(k, 256, true) + tbl(k, 80, 140) + k.P(`M100,164 L112,116 h76 L200,164Z`, k.PAL.white) + k.text(150, 146, "RESERVADO", 13, k.PAL.redD)
      + wineGlass(k, 92, 164, .55, k.PAL.redD, 0) + wineGlass(k, 208, 164, .55, k.PAL.redD, 0),
  }),
  // ===== lleno =====
  lleno_1: (k) => ({
    bg: restBg(k, { lamps: [80, 220], board: false }) + k.door(230, FL, 60, 130, k.PAL.woodL),
    subj: [[30, k.PAL.red], [84, k.PAL.blue2], [138, k.PAL.gold], [192, k.PAL.teal]].map(([x, c], i) => k.person({ x, y: 200, s: .62, legs: "sit", top: c, hair: ["short", "long", "bun", "short"][i], hc: [k.PAL.hair.black, k.PAL.hair.blond, k.PAL.hair.brown, k.PAL.hair.red][i], skin: k.PAL.skin[i], mood: "laugh" })).join("")
      + [[16, 80], [124, 80]].map(([x, w]) => tbl(k, x, w, 168)).join("") + [40, 98, 150, 208].map((x) => glass(k, x, 168, .5, k.PAL.redD, .6)).join("")
      + [214, 244, 272].map((x, i) => k.person({ x, y: FL, s: .6, top: [k.PAL.purple, k.PAL.green, k.PAL.orange][i], hair: "short", mood: "sad" })).join("") + signBoard(k, 150, 42, 120, 26, "COMPLETO", k.PAL.red2, k.PAL.white, 14),
  }),
  lleno_2: (k) => ({
    bg: restBg(k, { lamps: [150], board: false, window: true, wx: 30 }) + k.frame(120, 52),
    subj: diner(k, { x: 80, top: k.PAL.red, hair: "short", hc: k.PAL.hair.brown, beard: true, arms: ["hold", "hold"], mood: "happy" }) + k.E(80, 170, 26, 14, k.PAL.red) + tbl(k, 102, 66) + dish(k, 126, 166, 52, "crumbs")
      + waiter(k, { x: 228, arms: ["out", "down"], mood: "happy" }) + dish(k, 168, 132, 50, "cake") + k.line(`M60,82 h-10 M58,72 l-8,-6`, k.PAL.grayD, 3),
  }),
  // ===== vacío =====
  vacio_1: (k) => ({
    bg: k.bg.kitchen() + k.R(0, 190, 300, 46, k.PAL.woodLL, 3),
    subj: k.person({ x: 96, y: FL, top: k.PAL.orange, hair: "short", hc: k.PAL.hair.black, arms: ["down", "out"], mood: "sad" }) + k.g(`rotate(160 162 140)`, waterBottle(k, 162, 180, .9, 0))
      + glass(k, 172, 190, 1.1, k.PAL.blueL, 0) + k.D(`<path d="M168,84 q-3,6 0,9 q3,-3 0,-9Z" fill="${k.PAL.blueL}"/>`),
  }),
  vacio_2: (k) => ({
    bg: restBg(k, { lamps: [70, 230], board: false, window: true, wx: 116 }) + k.clock(260, 70, 18),
    subj: [[24, 100], [176, 100]].map(([x, w]) => emptyChair(k, x - 6) + emptyChair(k, x + w + 6, true) + tbl(k, x + 20, w - 40) + napkinFold(k, x + w / 2, 164, 26)).join("")
      + waiter(k, { x: 150, s: .9, arms: ["hip", "hip"], mood: "tired" }),
  }),
  // ===== el restaurante =====
  el_restaurante_1: (k) => ({
    bg: k.bg.street(),
    subj: facade(k, 40, 220, { stripes: [k.PAL.green, k.PAL.white, k.PAL.red2] }) + k.person({ x: 70, y: 280, s: .7, top: k.PAL.blue, hair: "short", legs: "walk", arms: ["down", "front"] }) + k.person({ x: 104, y: 280, s: .7, top: k.PAL.gold, hair: "long", hc: k.PAL.hair.red, legs: "walk", arms: ["front", "down"] })
      + pizza(k, 92, 160, 22),
  }),
  el_restaurante_2: (k) => ({
    bg: k.bg.street(),
    subj: facade(k, 40, 220, { stripes: [k.PAL.blue, k.PAL.white] }) + signBoard(k, 215, 140, 46, 22, "8:00", k.PAL.white, k.PAL.red2, 12)
      + clockAt(k, 100, 98, 30, 8, 0),
  }),
  // ===== la taza =====
  la_taza_1: (k) => ({
    bg: k.bg.living({ window: true }) + `<rect x="212" y="42" width="58" height="52" fill="${k.PAL.grayL}"/>` + [[222, 54], [244, 70], [258, 50], [230, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join(""),
    subj: k.sofa(60, FL, 180, k.PAL.red) + k.person({ x: 130, y: FL, legs: "sit", top: k.PAL.teal, hair: "long", hc: k.PAL.hair.brown, arms: ["down", "front"], mood: "happy" }) + mug(k, 176, 172, 1.05, k.PAL.blue2, k.PAL.brownD, false)
      + k.C(170, 130, 8, k.PAL.white) + k.C(182, 128, 7, k.PAL.white) + k.C(176, 122, 7, k.PAL.white) + steam(k, 200, 124, .7),
  }),
  la_taza_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: cupboard(k, 75, 90, 150, 140) + [k.PAL.red, k.PAL.blue2, k.PAL.gold].map((c, i) => mug(k, 110 + i * 42, 157, .55, c, null, false)).join("") + [k.PAL.teal, k.PAL.pink, k.PAL.white].map((c, i) => mug(k, 110 + i * 42, 222, .55, c, null, false)).join(""),
  }),
  // ===== la servilleta =====
  la_servilleta_1: (k) => ({
    bg: k.bg.kitchen(),
    subj: diner(k, { x: 96, age: "kid", hair: "short", hc: k.PAL.hair.blond, top: k.PAL.white, bottom: k.PAL.blue, arms: ["down", "up"], mood: "wow" }) + sauce(k, [[80, 138, 3], [112, 134, 2.6], [90, 164, 5], [104, 176, 4], [86, 186, 3]])
      + woodTable(k, 120, 150, 172) + dish(k, 150, 174, 60, "pasta") + k.person({ x: 236, y: FL, top: k.PAL.purple, hair: "long", hc: k.PAL.hair.blond, arms: ["out", "down"], mood: "happy" }) + napkinFlat(k, 162, 128, 30, 30, k.PAL.white),
  }),
  la_servilleta_2: (k) => ({
    bg: `<rect width="300" height="300" fill="${k.PAL.wood}"/>` + [...Array(6)].map((_, i) => `<path d="M0,${i * 50 + 20} H300" stroke="${k.PAL.brownD}" stroke-width="2" opacity=".4"/>`).join("") + glass(k, 250, 100, 1, k.PAL.blueL, .7),
    subj: plateTop(k, 160, 160, 74) + napkinFlat(k, 30, 92, 56, 130, k.PAL.red2) + fork(k, 58, 120, 1.1, 0) + knife(k, 262, 120, 1.1, 0),
  }),
  // ===== la copa =====
  la_copa_1: (k) => ({
    bg: restBg(k, { night: true, board: false, wx: 30, lamps: [150] }) + k.frame(210, 52),
    subj: diner(k, { x: 104, top: k.PAL.redD, hair: "long", hc: k.PAL.hair.black, skin: k.PAL.skin[1], arms: ["down", "front"], mood: "happy" }) + wineGlass(k, 156, 160, 1.15, k.PAL.redD, .55) + tbl(k, 130, 130, 166) + bottle(k, 236, 166, .8, k.PAL.redD) + candle(k, 196, 166),
  }),
  la_copa_2: (k) => ({
    bg: restBg(k, { lamps: [150], window: true, wx: 210 }),
    subj: waiter(k, { x: 78, arms: ["down", "wave"], mood: "happy" }) + k.g(`rotate(100 198 108)`, bottle(k, 198, 208, .8, k.PAL.redD))
      + tbl(k, 150, 120) + wineGlass(k, 202, 164, .7, k.PAL.redD, .35) + wineGlass(k, 250, 164, .7, k.PAL.redD, .6) + k.line(`M200,110 q3,10 1,30`, k.PAL.redD, 4),
  }),
  // ===== el refresco =====
  el_refresco_1: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wallBlue }) + balloon(k, 40, 60, k.PAL.red2) + balloon(k, 70, 48, k.PAL.gold) + `<path d="M100,30 Q150,60 200,30" stroke="${k.PAL.pink}" stroke-width="3" fill="none"/>` + [110, 130, 150, 170, 190].map((x, i) => `<path d="M${x},${36 + (i % 4 ? 8 : 0)} l8,0 l-4,10Z" fill="${[k.PAL.teal, k.PAL.gold, k.PAL.red2][i % 3]}"/>`).join(""),
    subj: k.person({ x: 90, y: FL, age: "kid", top: k.PAL.gold, hair: "short", hc: k.PAL.hair.black, arms: ["down", "front"], mood: "laugh" }) + can(k, 128, 172, 1.1, k.PAL.red2) + straw(k, 128, 126, 22)
      + k.person({ x: 206, y: FL, age: "kid", top: k.PAL.teal, hair: "pony", hc: k.PAL.hair.blond, arms: ["front", "down"], mood: "happy" }) + can(k, 172, 172, 1.1, k.PAL.leaf) + straw(k, 172, 126, 22, k.PAL.blue2),
  }),
  el_refresco_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: fridge(k, 60, FL, 120, 190) + [0, 1, 2, 3].map((i) => can(k, 84 + i * 24, 107, .8, [k.PAL.red2, k.PAL.leaf, k.PAL.orange, k.PAL.blue2][i])).join("") + [0, 1, 2, 3].map((i) => can(k, 84 + i * 24, 162, .8, [k.PAL.orange, k.PAL.red2, k.PAL.blue2, k.PAL.leaf][i])).join("")
      + bottle(k, 96, 226, .55, k.PAL.orange) + k.food.cheese(146, 224, .5) + k.person({ x: 254, y: FL, s: .8, top: k.PAL.red, hair: "short", arms: ["down", "down"], mood: "wow" }),
  }),
  // ===== servir =====
  servir_1: (k) => ({
    bg: restBg(k, { lamps: [150], window: true, wx: 210 }),
    subj: waiter(k, { x: 80, arms: ["down", "out"], mood: "happy" }) + tbl(k, 120, 150) + bowl(k, 196, 166, 1.1, k.PAL.orange)
      + k.R(222, 128, 46, 36, k.PAL.white, 10) + k.E(245, 128, 25, 6, k.PAL.white) + k.C(245, 120, 5, k.PAL.white) + k.L(`M216,140 h-6 M274,140 h6`, k.PAL.white, 5)
      + k.L(`M142,142 L184,112`, k.PAL.gray, 4) + k.P(`M180,110 q14,22 28,0Z`, k.PAL.gray) + k.E(194, 111, 13, 3, k.PAL.orange) + k.line(`M200,122 q2,6 0,14`, k.PAL.orange, 4),
  }),
  servir_2: (k) => ({
    bg: k.bg.living({ window: true }),
    subj: k.person({ x: 150, y: FL, top: k.PAL.red, hair: "long", hc: k.PAL.hair.brown, arms: ["front", "front"], mood: "happy" })
      + diner(k, { x: 56, age: "kid", top: k.PAL.gold, hair: "short", arms: ["down", "front"] }) + diner(k, { x: 248, flip: true, age: "kid", top: k.PAL.green, hair: "pony", hc: k.PAL.hair.blond, arms: ["front", "down"] })
      + woodTable(k, 82, 136, 170) + glass(k, 110, 170, .8, k.PAL.blueL, .7) + glass(k, 190, 170, .8, k.PAL.blueL, .2) + k.P(`M176,108 h30 l-4,40 h-22Z`, k.PAL.cloud) + k.R(180,124,22,22,k.PAL.blueL,2) + k.L(`M206,112 q10,0 8,14`, k.PAL.cloud, 5) + k.line(`M178,110 q4,14 12,40`, k.PAL.blueL, 4),
  }),
  // ===== probar =====
  probar_1: (k) => ({
    bg: barBg(k, { counter: false }) + k.R(0, 160, 300, 4, k.PAL.woodL, 1),
    subj: diner(k, { x: 62, top: k.PAL.pink, hair: "pony", hc: k.PAL.hair.brown, arms: ["down", "out"], mood: "happy" }) + diner(k, { x: 238, flip: true, top: k.PAL.blue2, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: ["down", "down"], mood: "wow" })
      + tbl(k, 94, 112) + dish(k, 130, 166, 56, "cake") + spoon(k, 132, 106, .7, 60) + k.P(`M150,116 l8,-2 l2,6 l-8,2Z`, k.PAL.brownD) + mug(k, 186, 166, .6, k.PAL.white, k.PAL.brownD),
  }),
  probar_2: (k) => ({
    bg: k.bg.kitchen() + k.R(0, 176, 300, 60, k.PAL.grayL, 3),
    subj: stove(k, 130, 160) + pot(k, 210, 172, .9, k.PAL.red2) + steam(k, 210, 124, 1) + chef(k, { x: 100, arms: ["down", "out"], mood: "eat" }) + k.L(`M162,142 L136,118`, k.PAL.woodL, 5) + k.E(132, 114, 9, 6, k.PAL.woodL, -40) + k.E(132, 114, 5, 3, k.PAL.red2, -40),
  }),
  // ===== recomendar =====
  recomendar_1: (k) => ({
    bg: restBg(k, { lamps: [260], board: false, window: false }),
    subj: k.R(26, 30, 150, 104, k.PAL.wood, 4) + k.R(32, 36, 138, 92, k.PAL.dark, 2) + paella(k, 100, 92, .9) + stars(k, 100, 114, 5, 6) + k.text(100, 56, "HOY", 12, k.PAL.paper)
      + waiter(k, { x: 214, arms: ["point", "down"], mood: "happy" }) + diner(k, { x: 80, s: .8, top: k.PAL.teal, hair: "long", hc: k.PAL.hair.blond, arms: ["down", "front"], mood: "wow" }) + tbl(k, 96, 50, 180),
  }),
  recomendar_2: (k) => ({
    bg: k.bg.street(),
    subj: facade(k, 130, 160, { sign: "RESTAURANTE", signSize: 12, stripes: [k.PAL.teal, k.PAL.white] }) + stars(k, 186, 160, 5, 7)
      + k.person({ x: 50, y: FL, s: .9, top: k.PAL.red, hair: "long", hc: k.PAL.hair.black, arms: ["down", "point"], mood: "laugh" }) + k.person({ x: 112, y: FL, s: .85, top: k.PAL.blue2, hair: "short", arms: ["down", "down"], mood: "happy" }),
  }),
  // ===== invitar =====
  invitar_1: (k) => ({
    bg: restBg(k, { lamps: [150], board: false, night: true, wx: 116 }),
    subj: diner(k, { x: 62, top: k.PAL.green, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "up"], mood: "laugh" }) + billFolder(k, 102, 96, 1)
      + diner(k, { x: 238, flip: true, top: k.PAL.gold, hair: "long", hc: k.PAL.hair.red, arms: ["out", "down"], mood: "wow" }) + tbl(k, 94, 112) + dish(k, 122, 166, 44, "crumbs") + dish(k, 178, 166, 44, "crumbs") + candle(k, 150, 164),
  }),
  invitar_2: (k) => ({
    bg: k.bg.living({ window: true }) + balloon(k, 250, 130, k.PAL.blue2),
    subj: k.person({ x: 96, y: FL, top: k.PAL.blue, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[2], arms: ["down", "front"], mood: "laugh" }) + giftCard(k, 160, 150, 1.1)
      + k.R(200, 196, 50, 40, k.PAL.purple, 4) + k.R(221, 196, 8, 40, k.PAL.gold, 1) + k.E(216, 192, 10, 6, k.PAL.gold, -20) + k.E(234, 192, 10, 6, k.PAL.gold, 20),
  }),
  // ===== delicioso =====
  delicioso_1: (k) => ({
    bg: terraceBg(k) + umbrella(k, 150, 30, 160),
    subj: diner(k, { x: 66, top: k.PAL.orange, hair: "short", hc: k.PAL.hair.black, arms: ["down", "front"], mood: "laugh" }) + diner(k, { x: 236, flip: true, top: k.PAL.teal, hair: "long", hc: k.PAL.hair.brown, arms: ["front", "down"], mood: "laugh" }) + tbl(k, 90, 120)
      + paella(k, 150, 172, 1) + heart(k, 40, 70, 8) + heart(k, 92, 60, 6) + heart(k, 214, 62, 7) + heart(k, 262, 72, 6),
  }),
  delicioso_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: woodTable(k, 92, 190, 170) + k.R(140, 160, 80, 6, k.PAL.white, 2) + k.R(176, 152, 8, 10, k.PAL.white) + cakeWhole(k, 180, 152, 1.15)
      + k.person({ x: 60, y: FL, age: "kid", top: k.PAL.red, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "up"], mood: "laugh" }) + heart(k, 92, 60, 8) + heart(k, 30, 72, 6) + dish(k, 252, 172, 50, "cake"),
  }),
  // ===== libre =====
  libre_1: (k) => ({
    bg: restBg(k, { lamps: [70, 230], board: false, window: true, wx: 210 }) + k.person({ x: 36, y: FL, s: .7, legs: "sit", top: k.PAL.red, hair: "long", hc: k.PAL.hair.black }) + k.person({ x: 104, y: FL, s: .7, legs: "sit", top: k.PAL.blue2, hair: "short" }) + tbl(k, 44, 52, 180),
    subj: emptyChair(k, 144, false) + emptyChair(k, 262, true) + tbl(k, 180, 70, 172) + napkinFold(k, 200, 172, 22) + napkinFold(k, 230, 172, 22, k.PAL.blue2)
      + k.person({ x: 120, y: FL, s: .95, top: k.PAL.purple, hair: "pony", hc: k.PAL.hair.brown, arms: ["down", "point"], mood: "happy" }),
  }),
  libre_2: (k) => ({
    bg: restBg(k, { lamps: [150], board: false, window: false }) + k.frame(30, 60),
    subj: k.door(110, FL, 80, 156, k.PAL.woodL) + signBoard(k, 150, 98, 60, 22, "LIBRE", k.PAL.leaf, k.PAL.white, 13) + k.R(138, 128, 24, 24, k.PAL.white, 3) + k.C(150, 134, 3.4, k.PAL.blue) + k.R(146, 139, 8, 10, k.PAL.blue, 2)
      + k.person({ x: 240, y: FL, s: .9, top: k.PAL.gold, hair: "short", hc: k.PAL.hair.black, arms: ["down", "down"], mood: "happy", legs: "walk" }),
  }),
  // ===== enseguida =====
  enseguida_1: (k) => ({
    bg: restBg(k, { lamps: [150], board: false, window: true, wx: 210 }),
    subj: waiter(k, { x: 110, arms: ["back", "out"], legs: "run", mood: "happy" }) + motion(k, 60, 140, 3, 30) + billFolder(k, 172, 148, 1)
      + diner(k, { x: 250, flip: true, s: .85, top: k.PAL.teal, hair: "long", hc: k.PAL.hair.blond, arms: ["up", "down"], mood: "happy" }),
  }),
  enseguida_2: (k) => ({
    bg: restBg(k, { lamps: [100], board: false, window: false }) + k.clock(180, 60, 20),
    subj: diner(k, { x: 70, top: k.PAL.blue, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "front"], mood: "happy" }) + tbl(k, 94, 100) + emptyChair(k, 196, true) + glass(k, 120, 164, .7, k.PAL.blueL, .6) + glass(k, 170, 164, .7, k.PAL.blueL, 0)
      + k.person({ x: 254, y: FL, s: .8, top: k.PAL.red, hair: "short", hc: k.PAL.hair.black, legs: "run", arms: ["wave", "back"], mood: "laugh" }) + motion(k, 224, 150, 3, 20),
  }),
  // ===== ¡Salud! =====
  salud_1: (k) => ({
    bg: restBg(k, { lamps: [60, 240], board: false, night: true, wx: 116 }),
    subj: k.person({ x: 60, y: FL, top: k.PAL.blue, hair: "short", arms: ["down", "up"], mood: "laugh" }) + k.person({ x: 150, y: FL, top: k.PAL.red2, hair: "long", hc: k.PAL.hair.red, arms: ["down", "up"], mood: "laugh" }) + k.person({ x: 240, y: FL, top: k.PAL.teal, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: ["up", "down"], mood: "laugh" })
      + k.g(`rotate(14 104 112)`, wineGlass(k, 104, 112, .7, k.PAL.redD)) + k.g(`rotate(-10 186 112)`, wineGlass(k, 186, 112, .7, k.PAL.yellow)) + k.g(`rotate(-22 206 112)`, wineGlass(k, 204, 112, .7, k.PAL.redD))
      + k.line(`M134,46 l-10,-12 M150,40 v-16 M166,46 l10,-12 M190,40 l-4,-14 M212,42 l8,-12`, k.PAL.gold, 3.4),
  }),
  salud_2: (k) => ({
    bg: k.bg.living({ window: true }),
    subj: k.person({ x: 96, y: FL, top: k.PAL.green, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "down"], mood: "sleep" }) + k.D([[128, 108], [136, 116], [134, 100], [144, 108], [140, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${k.PAL.blue2}"/>`).join("")) + k.line(`M124,104 l14,-8 M126,114 l16,0`, k.PAL.grayD, 2.6)
      + k.person({ x: 214, y: FL, top: k.PAL.gold, hair: "long", hc: k.PAL.hair.black, arms: ["point", "down"], mood: "happy" }),
  }),
  // ===== ¡Buen provecho! =====
  buen_provecho_1: (k) => ({
    bg: restBg(k, { lamps: [150], window: true, wx: 210 }),
    subj: waiter(k, { x: 150, s: .9, arms: ["out", "out"], mood: "laugh" }) + diner(k, { x: 46, s: .85, top: k.PAL.red, hair: "long", hc: k.PAL.hair.brown, arms: ["down", "front"] }) + diner(k, { x: 254, flip: true, s: .85, top: k.PAL.blue2, hair: "short", arms: ["front", "down"] })
      + tbl(k, 70, 160, 172) + dish(k, 110, 174, 64, "pasta") + dish(k, 190, 174, 64, "steak"),
  }),
  buen_provecho_2: (k) => ({
    bg: k.bg.living({ window: true }),
    subj: k.person({ x: 150, y: FL, top: k.PAL.orange, hair: "bun", hc: k.PAL.hair.brown, arms: ["up", "up"], mood: "laugh" }) + diner(k, { x: 52, age: "kid", top: k.PAL.teal, hair: "short", arms: ["down", "front"], mood: "laugh" }) + diner(k, { x: 250, flip: true, top: k.PAL.blue, hair: "short", hc: k.PAL.hair.black, beard: true, arms: ["front", "down"], mood: "laugh" })
      + woodTable(k, 76, 148, 170) + paella(k, 150, 182, .9) + glass(k, 96, 170, .6, k.PAL.redD, .5) + glass(k, 206, 170, .6, k.PAL.blueL, .6),
  }),
  // ===== para llevar =====
  para_llevar_1: (k) => ({
    bg: barBg(k, { cy: 186 }) + espresso(k, 238, 186),
    subj: k.person({ x: 76, y: FL, top: k.PAL.red, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "front"], mood: "happy" }) + toGoCup(k, 140, 186, 1.2) + paperBag(k, 196, 186, .9),
  }),
  para_llevar_2: (k) => ({
    bg: k.bg.street(),
    subj: facade(k, 20, 150, { sign: "PIZZERÍA", signSize: 14, stripes: [k.PAL.green, k.PAL.white, k.PAL.red2] }) + k.person({ x: 220, y: FL, top: k.PAL.purple, hair: "long", hc: k.PAL.hair.blond, arms: ["front", "down"], legs: "walk", mood: "laugh" })
      + pizzaBox(k, 190, 164, 70) + pizzaBox(k, 190, 148, 66),
  }),
  // ===== una mesa para dos =====
  una_mesa_para_dos_1: (k) => ({
    bg: restBg(k, { lamps: [150], board: false, window: true, wx: 116 }),
    subj: k.person({ x: 40, y: FL, s: .85, top: k.PAL.red, hair: "long", hc: k.PAL.hair.brown, arms: ["down", "down"], mood: "happy" }) + k.person({ x: 86, y: FL, s: .85, top: k.PAL.blue, hair: "short", arms: ["down", "down"], mood: "happy" })
      + waiter(k, { x: 150, s: .9, arms: ["down", "out"], mood: "happy" }) + emptyChair(k, 196, false) + emptyChair(k, 300, true) + tbl(k, 226, 48, 172) + napkinFold(k, 240, 172, 18) + napkinFold(k, 264, 172, 18, k.PAL.blue2),
  }),
  una_mesa_para_dos_2: (k) => ({
    bg: terraceBg(k, { plants: false }) + flowers(k, 28, FL) + flowers(k, 272, FL),
    subj: umbrella(k, 150, 40, 170) + emptyChair(k, 64, false) + emptyChair(k, 236, true) + tbl(k, 96, 108, 170, k.PAL.white, k.PAL.blue2) + napkinFold(k, 120, 170, 24) + napkinFold(k, 180, 170, 24) + wineGlass(k, 136, 170, .5, k.PAL.redD, 0) + wineGlass(k, 164, 170, .5, k.PAL.redD, 0),
  }),
  // ===== ¿Qué va a tomar? =====
  que_va_a_tomar_1: (k) => ({
    bg: barBg(k, { counter: false }),
    subj: waiter(k, { x: 196, arms: ["hold", "front"], mood: "happy" }) + notepad(k, 232, 160, 1.1) + counter(k, 110, 190, 190) + k.person({ x: 66, y: FL, top: k.PAL.teal, hair: "long", hc: k.PAL.hair.black, arms: ["down", "down"], mood: "happy" })
      + mug(k, 130, 188, .55, k.PAL.white, k.PAL.brownD) + beerMug(k, 166, 188, .6) + glass(k, 200, 188, .65, k.PAL.orange) + signBoard(k, 150, 26, 36, 32, "?", k.PAL.white, k.PAL.redD, 24),
  }),
  que_va_a_tomar_2: (k) => ({
    bg: restBg(k, { lamps: [150], window: true, wx: 210 }),
    subj: diner(k, { x: 66, top: k.PAL.gold, hair: "short", hc: k.PAL.hair.black, arms: ["down", "front"], mood: "wow" }) + tbl(k, 90, 70) + dish(k, 120, 166, 44, "crumbs")
      + waiter(k, { x: 222, arms: ["out", "down"], mood: "happy" }) + tray(k, 162, 142, 96) + flan(k, 134, 140, .8) + iceCream(k, 162, 140, .8) + dish(k, 192, 142, 34, "cake"),
  }),
};
