// Scenes for the "ciudad" group (La ciudad / Around town).
// Each scene: (k) => ({ bg, subj }). subj is the sticker for sentence 1.
// City helpers live at the top; everything is drawn from the kit primitives and k.PAL.

// ---------- settings ----------
const ROAD = { walk: 236, walkH: 18, road: 254 };          // sidewalk top, sidewalk height, road top

const sky = (k, o = {}) => {
  const P = k.PAL;
  return `<rect width="300" height="300" fill="${o.c || P.sky}"/>`
    + (o.sun === false ? "" : k.C(o.sunX ?? 252, 46, 20, P.sun))
    + (o.clouds === false ? "" : k.E(66, 46, 30, 10, P.cloud) + k.E(82, 38, 16, 10, P.cloud) + k.E(180, 70, 22, 7, P.cloud));
};
// far, flat skyline silhouettes (never in a sticker)
const skyline = (k, y = 236, c = k.PAL.blueL) => k.flat([[0, 120, 40], [36, 90, 30], [62, 140, 46], [104, 100, 26], [128, 70, 34], [160, 130, 40], [196, 86, 30], [222, 118, 44], [262, 96, 38]]
  .map(([x, h, w]) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}"/>`).join(""));
// sky + optional skyline + sidewalk + road with dashes
const street = (k, o = {}) => {
  const P = k.PAL;
  return sky(k, o) + (o.skyline === false ? "" : skyline(k, ROAD.walk, o.skyC))
    + `<rect y="${ROAD.walk}" width="300" height="${ROAD.walkH}" fill="${P.grayL}"/><rect y="${ROAD.road}" width="300" height="${300 - ROAD.road}" fill="${P.grayD}"/>`
    + `<path d="M0,${ROAD.road} H300" stroke="${P.gray}" stroke-width="3"/>`
    + (o.dash === false ? "" : `<path d="M0,280 H300" stroke="${P.white}" stroke-width="4" stroke-dasharray="20 16"/>`);
};
// a plaza: sky, far buildings, paving
const plazaBg = (k, o = {}) => {
  const P = k.PAL;
  return sky(k, o) + skyline(k, 200, P.blueL)
    + k.flat(`<rect x="0" y="120" width="70" height="80" fill="${P.wall2}"/><rect x="230" y="110" width="70" height="90" fill="${P.wall}"/>`
      + [0, 1, 2].map(i => `<rect x="${10 + i * 20}" y="135" width="10" height="16" fill="${P.paper}"/><rect x="${240 + i * 20}" y="126" width="10" height="16" fill="${P.paper}"/>`).join(""))
    + `<rect y="200" width="300" height="100" fill="${P.tile}"/>`
    + `<path d="M0,230 H300 M0,262 H300 M60,200 L30,300 M150,200 V300 M240,200 L270,300" stroke="${P.grayL}" stroke-width="2"/>`;
};
const parkBg = (k, o = {}) => k.bg.park(o);

// ---------- buildings ----------
// generic facade: x,base = bottom-left; o: rows, cols, win, door, doorC, roof ("flat" | "gable"), sign, signC, signTc
const bldg = (k, x, base, w, h, c, o = {}) => {
  const P = k.PAL, rows = o.rows ?? 3, cols = o.cols ?? 3, doorH = o.door === false ? 0 : (o.doorH ?? 40);
  let g = k.R(x, base - h, w, h, c, 2);
  if (o.roof === "gable") g += k.P(`M${x - 8},${base - h + 2} L${x + w / 2},${base - h - (o.roofH ?? 34)} L${x + w + 8},${base - h + 2}Z`, o.roofC || P.redD);
  else if (o.roof !== "none") g += k.R(x - 4, base - h - 6, w + 8, 9, o.roofC || P.grayD, 2);
  const top = base - h + (o.winTop ?? 14), bottom = base - doorH - (o.sign ? 34 : 12);
  const ww = o.winW ?? 16, wh = o.winH ?? 20;
  if (rows > 0) {
    const gx = (w - cols * ww) / (cols + 1), gy = rows > 1 ? (bottom - top - rows * wh) / (rows - 1) : 0;
    for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
      const wx = x + gx + q * (ww + gx), wy = top + r * (wh + Math.max(gy, 4));
      if (wy + wh > bottom + 2) continue;
      g += k.R(wx, wy, ww, wh, (o.lit && (r + q) % 3 !== 1) ? P.gold : (o.win || P.blueL), 2) + k.line(`M${wx + ww / 2},${wy} V${wy + wh}`, P.white, 1.6);
    }
  }
  if (doorH) {
    const dw = o.doorW ?? 26;
    g += k.R(x + w / 2 - dw / 2, base - doorH, dw, doorH, o.doorC || P.wood, 2) + k.D(`<circle cx="${x + w / 2 + dw / 2 - 6}" cy="${base - doorH / 2}" r="2.4" fill="${P.gold}"/>`);
  }
  if (o.sign) g += signBoard(k, x + w / 2, base - doorH - 30, o.sign, { w: Math.min(w - 8, o.sign.length * 10 + 16), c: o.signC, tc: o.signTc, size: o.signSize });
  return g;
};
const signBoard = (k, cx, y, txt, o = {}) => {
  const P = k.PAL, w = o.w ?? txt.length * 10 + 16, h = o.h ?? 22, size = o.size ?? 14;
  return k.R(cx - w / 2, y, w, h, o.c || P.navy, 4) + k.text(cx, y + h / 2 + size * .36, txt, size, o.tc || P.white);
};
// striped awning with scalloped edge
const awning = (k, x, y, w, c1, c2 = k.PAL.white, n = 6) => {
  const sw = w / n; let g = k.R(x, y, w, 20, c1, 2);
  for (let i = 1; i < n; i += 2) g += k.D(`<rect x="${x + i * sw}" y="${y}" width="${sw}" height="20" fill="${c2}"/>`);
  for (let i = 0; i < n; i++) g += k.C(x + sw / 2 + i * sw, y + 20, sw / 2, i % 2 ? c2 : c1);
  return g;
};
const shopWindow = (k, x, y, w, h, inside = "") => k.R(x, y, w, h, k.PAL.paper, 3) + k.R(x + 4, y + 4, w - 8, h - 8, k.PAL.blueL, 2) + inside;
const plus = (k, cx, cy, s, c) => k.R(cx - s * .3, cy - s, s * .6, s * 2, c, 2) + k.R(cx - s, cy - s * .3, s * 2, s * .6, c, 2);
const church = (k, cx, base, s = 1, o = {}) => {
  const P = k.PAL, c = o.c || P.cream, X = v => cx + v * s, Y = v => base - v * s;
  let g = k.R(X(-70), Y(100), 110 * s, 100 * s, c, 2) + k.P(`M${X(-78)},${Y(98)} L${X(-15)},${Y(140)} L${X(48)},${Y(98)}Z`, o.roof || P.redD);
  g += k.R(X(34), Y(170), 40 * s, 170 * s, c, 2) + k.P(`M${X(30)},${Y(168)} L${X(54)},${Y(222)} L${X(78)},${Y(168)}Z`, o.roof || P.redD);
  g += k.R(X(52), Y(240), 4 * s, 22 * s, P.dark, 1) + k.R(X(46), Y(234), 16 * s, 4 * s, P.dark, 1);
  g += k.P(`M${X(42)},${Y(120)} v${-18 * s} a${12 * s},${12 * s} 0 0 1 ${24 * s},0 v${18 * s}Z`, P.dark) + k.D(`<path d="M${X(54)},${Y(130)} l${-6 * s},${10 * s} h${12 * s}Z" fill="${P.gold}"/>`);
  g += k.C(X(-15), Y(74), 12 * s, P.blue2) + k.line(`M${X(-27)},${Y(74)} H${X(-3)} M${X(-15)},${Y(86)} V${Y(62)}`, P.white, 1.6 * s);
  g += k.P(`M${X(-30)},${Y(0)} v${-34 * s} a${15 * s},${15 * s} 0 0 1 ${30 * s},0 v${34 * s}Z`, P.wood);
  if (o.old) g += k.line(`M${X(-60)},${Y(60)} l${8 * s},${10 * s} l${-4 * s},${8 * s} l${6 * s},${8 * s} M${X(60)},${Y(30)} l${-6 * s},${12 * s} l${5 * s},${7 * s} M${X(10)},${Y(20)} l${8 * s},${-8 * s}`, P.brownD, 1.8)
    + [[-66, 20], [-58, 34], [-50, 18], [70, 60], [66, 76], [-68, 46]].map(([dx, dy]) => k.E(X(dx), Y(dy), 6 * s, 4 * s, P.leafD, 30)).join("");
  return g;
};
const columnsFront = (k, cx, base, w, h, c, sign) => {
  const P = k.PAL, x = cx - w / 2, n = 4;
  let g = k.R(x, base - 12, w, 12, c, 1) + k.R(x + 8, base - h, w - 16, h - 12, P.wall3, 1);
  for (let i = 0; i < n; i++) g += k.R(x + 14 + i * ((w - 40) / (n - 1)), base - h + 6, 12, h - 18, c, 2);
  g += k.R(x - 4, base - h - 4, w + 8, 12, c, 2) + k.P(`M${x - 6},${base - h - 4} L${cx},${base - h - 40} L${x + w + 6},${base - h - 4}Z`, c);
  g += k.R(cx - 14, base - 50, 28, 38, P.wood, 2);
  if (sign) g += k.text(cx, base - h - 12, sign, 13, P.navy);
  return g;
};

// ---------- street furniture ----------
const tlight = (k, x, base, on = "red", s = 1) => {
  const P = k.PAL, off = P.grayD;
  return k.R(x - 3 * s, base - 150 * s, 6 * s, 150 * s, P.dark, 2) + k.R(x - 15 * s, base - 196 * s, 30 * s, 76 * s, P.dark, 6)
    + k.C(x, base - 182 * s, 9 * s, on === "red" ? P.red2 : off) + k.C(x, base - 158 * s, 9 * s, on === "amber" ? P.gold : off) + k.C(x, base - 134 * s, 9 * s, on === "green" ? P.green : off)
    + (on === "red" ? k.D(`<circle cx="${x}" cy="${base - 182 * s}" r="${14 * s}" fill="${P.red2}" opacity=".25"/>`) : "")
    + (on === "green" ? k.D(`<circle cx="${x}" cy="${base - 134 * s}" r="${14 * s}" fill="${P.green}" opacity=".3"/>`) : "");
};
// pedestrian light: little standing (red) or walking (green) figure
const pedLight = (k, x, base, on = "green", s = 1) => {
  const P = k.PAL, c = on === "green" ? P.green : P.red2, Y = base - 130 * s;
  const fig = on === "green"
    ? `<circle cx="${x + 1 * s}" cy="${Y - 14 * s}" r="${3.6 * s}" fill="${c}"/><path d="M${x},${Y - 9 * s} l${-2 * s},${10 * s} l${-6 * s},${9 * s} M${x - 2 * s},${Y + 1 * s} l${6 * s},${8 * s} M${x},${Y - 7 * s} l${-7 * s},${5 * s} M${x},${Y - 7 * s} l${7 * s},${4 * s}" stroke="${c}" stroke-width="${3 * s}" stroke-linecap="round" fill="none"/>`
    : `<circle cx="${x}" cy="${Y - 14 * s}" r="${3.6 * s}" fill="${c}"/><path d="M${x},${Y - 9 * s} v${10 * s} M${x - 3 * s},${Y + 1 * s} v${9 * s} M${x + 3 * s},${Y + 1 * s} v${9 * s} M${x - 6 * s},${Y - 7 * s} v${8 * s} M${x + 6 * s},${Y - 7 * s} v${8 * s}" stroke="${c}" stroke-width="${3 * s}" stroke-linecap="round"/>`;
  return k.R(x - 3 * s, base - 110 * s, 6 * s, 110 * s, P.dark, 2) + k.R(x - 15 * s, base - 154 * s, 30 * s, 46 * s, P.dark, 5) + k.D(`<rect x="${x - 11 * s}" y="${base - 150 * s}" width="${22 * s}" height="${38 * s}" rx="3" fill="#111"/>` + fig);
};
const zebra = (k, x, y, w, h, n = 5) => [...Array(n)].map((_, i) => k.R(x + i * (w / n) + 3, y, w / n - 8, h, k.PAL.white, 2)).join("");
const lamppost = (k, x, base, on = false) => k.R(x - 3, base - 130, 6, 130, k.PAL.dark, 2) + k.L(`M${x},${base - 128} q0,-14 16,-14`, k.PAL.dark, 5) + k.P(`M${x + 8},${base - 142} h18 l-4,10 h-10Z`, k.PAL.dark) + (on ? k.D(`<path d="M${x + 12},${base - 132} l-16,40 h48 l-16,-40Z" fill="${k.PAL.gold}" opacity=".35"/>`) : "") + k.C(x + 17, base - 131, 4, on ? k.PAL.gold : k.PAL.paper);
const bench = (k, x, base, c = k.PAL.woodL) => k.R(x, base - 50, 90, 10, c, 3) + k.R(x, base - 36, 90, 10, c, 3) + k.R(x - 2, base - 24, 94, 8, c, 3) + k.R(x + 8, base - 18, 7, 18, k.PAL.dark, 2) + k.R(x + 75, base - 18, 7, 18, k.PAL.dark, 2);
const bus = (k, x, base, c = k.PAL.gold, s = 1) => {
  const P = k.PAL, X = v => x + v * s, Y = v => base - v * s;
  return k.R(X(-90), Y(96), 180 * s, 80 * s, c, 12) + [0, 1, 2, 3].map(i => k.R(X(-78 + i * 34), Y(86), 26 * s, 26 * s, P.blueL, 3)).join("")
    + k.R(X(56), Y(86), 28 * s, 60 * s, P.blueL, 3) + k.R(X(-90), Y(48), 180 * s, 8 * s, P.white, 2) + k.R(X(80), Y(30), 10 * s, 8 * s, P.paper, 2)
    + k.C(X(-56), Y(16), 15 * s, P.dark) + k.C(X(54), Y(16), 15 * s, P.dark) + k.D(`<circle cx="${X(-56)}" cy="${Y(16)}" r="${5 * s}" fill="${P.grayL}"/><circle cx="${X(54)}" cy="${Y(16)}" r="${5 * s}" fill="${P.grayL}"/>`);
};
const busStop = (k, x, base) => {
  const P = k.PAL;
  return k.R(x - 3, base - 150, 6, 150, P.grayD, 2) + k.C(x, base - 156, 18, P.blue) + k.D(`<circle cx="${x}" cy="${base - 156}" r="14" fill="none" stroke="${P.white}" stroke-width="2"/>`) + k.text(x, base - 151, "BUS", 11, P.white)
    + k.R(x + 12, base - 120, 76, 8, P.blue, 2) + k.R(x + 16, base - 112, 4, 112, P.grayD, 1) + k.R(x + 80, base - 112, 4, 112, P.grayD, 1) + k.R(x + 22, base - 106, 54, 70, P.blueL, 2) + k.R(x + 20, base - 34, 60, 7, P.woodL, 2);
};
const bike = (k, x, base, c = k.PAL.teal) => {
  const P = k.PAL, r = 22, y = base - r;
  return k.C(x - 34, y, r, P.dark) + k.C(x + 34, y, r, P.dark) + k.C(x - 34, y, r - 5, P.grayL) + k.C(x + 34, y, r - 5, P.grayL)
    + k.L(`M${x - 34},${y} L${x - 8},${y - 34} L${x + 22},${y - 34} L${x + 34},${y} M${x - 34},${y} L${x},${y} L${x + 22},${y - 34} M${x},${y} L${x - 12},${y - 40} M${x + 22},${y - 34} L${x + 18},${y - 48}`, c, 5)
    + k.R(x - 22, y - 46, 22, 7, P.dark, 3) + k.L(`M${x + 10},${y - 48} h16`, P.dark, 5);
};
const camera = (k, x, y, s = 1) => k.R(x - 16 * s, y - 11 * s, 32 * s, 22 * s, k.PAL.dark, 4) + k.R(x - 6 * s, y - 15 * s, 12 * s, 6 * s, k.PAL.dark, 2) + k.C(x, y, 7 * s, k.PAL.grayD) + k.D(`<circle cx="${x}" cy="${y}" r="${4 * s}" fill="${k.PAL.blue2}"/>`);
const flash = (k, x, y, r = 14) => k.D(`<path d="M${x},${y - r} L${x + r * .25},${y - r * .25} L${x + r},${y} L${x + r * .25},${y + r * .25} L${x},${y + r} L${x - r * .25},${y + r * .25} L${x - r},${y} L${x - r * .25},${y - r * .25}Z" fill="${k.PAL.gold}"/>`);
// paper map: streets, a river, a park, a red pin
const mapPaper = (k, x, y, w, h, pin = true) => {
  const P = k.PAL;
  return k.R(x, y, w, h, P.paper, 3) + k.D(`<rect x="${x + w * .55}" y="${y + h * .12}" width="${w * .3}" height="${h * .3}" fill="${P.grass}"/><path d="M${x + 4},${y + h * .72} C${x + w * .3},${y + h * .55} ${x + w * .6},${y + h * .95} ${x + w - 4},${y + h * .7}" stroke="${P.blue2}" stroke-width="${h * .08}" fill="none"/><path d="M${x + w * .2},${y + 4} V${y + h - 4} M${x + w * .45},${y + 4} V${y + h - 4} M${x + 4},${y + h * .3} H${x + w - 4} M${x + 4},${y + h * .5} H${x + w - 4} M${x + w * .7},${y + h * .45} L${x + w - 4},${y + h - 4}" stroke="${P.gray}" stroke-width="2.2"/>`)
    + (pin ? k.P(`M${x + w * .45},${y + h * .5} l-6,-11 a7,7 0 1 1 12,0Z`, P.red2) : "");
};
const suitcase = (k, x, base, c = k.PAL.teal) => k.L(`M${x - 8},${base - 46} v-8 h16 v8`, k.PAL.dark, 4) + k.R(x - 18, base - 46, 36, 44, c, 5) + k.R(x - 18, base - 30, 36, 4, k.PAL.dark, 1) + k.C(x - 10, base, 3, k.PAL.dark) + k.C(x + 10, base, 3, k.PAL.dark);
const coin = (k, x, y, r = 9) => k.C(x, y, r, k.PAL.gold) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .62}" fill="none" stroke="${k.PAL.orange}" stroke-width="1.6"/>`);
const sparkle = (k, x, y, r = 8, c = k.PAL.gold) => k.D(`<path d="M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r}Z" fill="${c}"/>`);
const bag = (k, x, base, c = k.PAL.tan) => k.L(`M${x - 8},${base - 34} q8,-14 16,0`, k.PAL.brownD, 3) + k.P(`M${x - 15},${base - 34} h30 l3,34 h-36Z`, c);
const fountain = (k, cx, base, s = 1) => {
  const P = k.PAL, X = v => cx + v * s, Y = v => base - v * s;
  return k.L(`M${X(0)},${Y(118)} q${-28 * s},${-6 * s} ${-40 * s},${48 * s} M${X(0)},${Y(118)} q${28 * s},${-6 * s} ${40 * s},${48 * s} M${X(0)},${Y(118)} v${-14 * s}`, P.blue2, 5 * s)
    + k.R(X(-80), Y(46), 160 * s, 46 * s, P.grayL, 8) + k.R(X(-74), Y(40), 148 * s, 10 * s, P.blue2, 4) + k.R(X(-7), Y(100), 14 * s, 60 * s, P.grayL, 3) + k.E(X(0), Y(100), 36 * s, 9 * s, P.grayL)
    + k.D(`<path d="M${X(-60)},${Y(34)} q8,-5 16,0 t16,0 M${X(10)},${Y(34)} q8,-5 16,0 t16,0" stroke="${P.white}" stroke-width="2" fill="none"/><circle cx="${X(-40)}" cy="${Y(64)}" r="${3 * s}" fill="${P.blueL}"/><circle cx="${X(40)}" cy="${Y(60)}" r="${3 * s}" fill="${P.blueL}"/>`);
};
// stone statue: grey person on a pedestal
const statue = (k, x, base, s = .8, arms = ["down", "point"]) => {
  const P = k.PAL;
  return k.R(x - 34, base - 60, 68, 60, P.grayL, 3) + k.R(x - 40, base - 66, 80, 10, P.gray, 3)
    + k.person({ x, y: base - 66, s, skin: P.gray, hc: P.grayD, top: P.gray, bottom: P.grayD, shoes: P.grayD, arms, hair: "short", mood: "happy" });
};
const clockFace = (k, x, y, r, hr = 3, mn = 0) => {
  const P = k.PAL, a = (hr % 12 + mn / 60) * Math.PI / 6, b = mn * Math.PI / 30;
  return k.C(x, y, r, P.paper) + k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.dark}" stroke-width="3"/>` + [...Array(12)].map((_, i) => { const t = i * Math.PI / 6; return `<circle cx="${x + Math.sin(t) * r * .78}" cy="${y - Math.cos(t) * r * .78}" r="1.5" fill="${P.dark}"/>`; }).join("")
    + `<path d="M${x},${y} L${x + Math.sin(a) * r * .5},${y - Math.cos(a) * r * .5} M${x},${y} L${x + Math.sin(b) * r * .74},${y - Math.cos(b) * r * .74}" stroke="${P.dark}" stroke-width="3" stroke-linecap="round"/>`);
};
// road sign with a white arrow: dir = "right" | "left" | "up"
const arrowSign = (k, x, base, dir = "right", c = k.PAL.blue) => {
  const P = k.PAL, cy = base - 140;
  const d = dir === "up" ? `M${x},${cy + 18} V${cy - 14} M${x - 12},${cy - 4} L${x},${cy - 16} L${x + 12},${cy - 4}`
    : dir === "left" ? `M${x + 18},${cy} H${x - 14} M${x - 4},${cy - 12} L${x - 16},${cy} L${x - 4},${cy + 12}`
      : `M${x - 18},${cy} H${x + 14} M${x + 4},${cy - 12} L${x + 16},${cy} L${x + 4},${cy + 12}`;
  return k.R(x - 3, base - 120, 6, 120, P.grayD, 2) + k.C(x, cy, 26, c) + k.line(d, P.white, 6);
};
// big bold arrow on the ground or in the air
const bigArrow = (k, x, y, dir = "right", c = k.PAL.gold, len = 70) => {
  const d = dir === "left" ? `M${x},${y - 12} h${-len + 26} v-14 l-26,26 l26,26 v-14 h${len - 26}Z`
    : dir === "up" ? `M${x - 12},${y} v${-len + 26} h-14 l26,-26 l26,26 h-14 v${len - 26}Z`
      : `M${x},${y - 12} h${len - 26} v-14 l26,26 l-26,26 v-14 h${-len + 26}Z`;
  return k.P(d, c);
};
const signPost = (k, x, base, txt, dir = "right", c = k.PAL.green) => {
  const P = k.PAL, w = Math.max(70, txt.length * 8.4 + 26), y = base - 130;
  const board = dir === "right" ? `M${x - 10},${y} h${w} l14,14 l-14,14 h${-w}Z` : `M${x + 10},${y} h${-w} l-14,14 l14,14 h${w}Z`;
  const tx = dir === "right" ? x - 10 + w / 2 : x + 10 - w / 2;
  return k.R(x - 4, base - 140, 8, 140, P.wood, 2) + k.P(board, c) + k.text(tx, y + 19, txt, 13, P.white);
};
const pSign = (k, x, base, no = false) => {
  const P = k.PAL;
  return k.R(x - 3, base - 110, 6, 110, P.grayD, 2) + (no
    ? k.C(x, base - 136, 28, P.red2) + k.C(x, base - 136, 21, P.blue) + k.text(x, base - 127, "P", 26, P.white) + k.L(`M${x - 15},${base - 151} L${x + 15},${base - 121}`, P.red2, 7)
    : k.R(x - 24, base - 160, 48, 48, P.blue, 6) + k.text(x, base - 124, "P", 34, P.white));
};
const flipX = (k, cx, s) => k.g(`translate(${2 * cx},0) scale(-1,1)`, s);
const noise = (k, x, y, s = 1, c = k.PAL.red2) => k.line(`M${x},${y - 12 * s} q${8 * s},${12 * s} 0,${24 * s} M${x + 9 * s},${y - 20 * s} q${12 * s},${20 * s} 0,${40 * s}`, c, 3);
const notes = (k, x, y, c = k.PAL.purple) => k.D(`<path d="M${x},${y} v-22 l14,-4 v22" stroke="${c}" stroke-width="3" fill="none"/><ellipse cx="${x - 4}" cy="${y}" rx="5" ry="4" fill="${c}"/><ellipse cx="${x + 10}" cy="${y - 4}" rx="5" ry="4" fill="${c}"/>`);
const smell = (k, x, y, c = k.PAL.tan) => k.line(`M${x},${y} q-8,-10 0,-20 q8,-10 0,-20 M${x + 14},${y + 4} q-8,-10 0,-20 q8,-10 0,-20 M${x + 28},${y} q-8,-10 0,-20 q8,-10 0,-20`, c, 3);
const baguette = (k, x, y, len = 70, rot = -30) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - len / 2, y - 8, len, 16, k.PAL.tan, 8) + k.line(`M${x - len * .3},${y - 5} l8,10 M${x - len * .05},${y - 5} l8,10 M${x + len * .2},${y - 5} l8,10`, k.PAL.brown, 2.4));
const croissant = (k, x, y, s = 1) => k.P(`M${x - 22 * s},${y + 4 * s} Q${x - 18 * s},${y - 16 * s} ${x},${y - 16 * s} Q${x + 18 * s},${y - 16 * s} ${x + 22 * s},${y + 4 * s} Q${x + 10 * s},${y - 4 * s} ${x},${y - 4 * s} Q${x - 10 * s},${y - 4 * s} ${x - 22 * s},${y + 4 * s}Z`, k.PAL.orange) + k.line(`M${x - 9 * s},${y - 14 * s} l3,9 M${x},${y - 16 * s} v10 M${x + 9 * s},${y - 14 * s} l-3,9`, k.PAL.brownD, 1.6);
const fruitPile = (k, x, y) => k.food.apple(x - 26, y - 14, .42) + k.food.apple(x, y - 14, .42, k.PAL.orange) + k.food.apple(x + 26, y - 14, .42) + k.food.banana(x - 14, y - 26, .5) + k.food.apple(x + 14, y - 30, .42, k.PAL.gold);
// market stall: table with goods, awning on two poles
const stall = (k, x, base, w, c, goods = "") => k.R(x + 4, base - 150, 6, 150, k.PAL.wood, 2) + k.R(x + w - 10, base - 150, 6, 150, k.PAL.wood, 2) + awning(k, x - 6, base - 160, w + 12, c, k.PAL.white, 6)
  + goods + k.R(x, base - 60, w, 16, k.PAL.woodL, 3) + k.R(x + 6, base - 44, w - 12, 44, k.PAL.woodLL, 3);
const milk = (k, x, base, s = 1) => k.P(`M${x - 12 * s},${base} v${-44 * s} l${6 * s},${-10 * s} h${12 * s} l${6 * s},${10 * s} v${44 * s}Z`, k.PAL.white) + k.R(x - 12 * s, base - 30 * s, 24 * s, 14 * s, k.PAL.blue2, 2) + k.R(x - 6 * s, base - 62 * s, 12 * s, 8 * s, k.PAL.blue, 2);
const cart = (k, x, base, c = k.PAL.grayD) => k.L(`M${x - 50},${base - 92} h12 l12,62 h64`, c, 5) + k.P(`M${x - 36},${base - 84} h88 l-10,46 h-68Z`, k.PAL.grayL) + k.D(`<path d="M${x - 28},${base - 72} h76 M${x - 24},${base - 58} h68 M${x - 10},${base - 84} v46 M${x + 10},${base - 84} v46 M${x + 30},${base - 84} v46" stroke="${c}" stroke-width="2"/>`) + k.C(x - 22, base - 10, 8, k.PAL.dark) + k.C(x + 34, base - 10, 8, k.PAL.dark);
const envelope = (k, x, y, w, h) => k.R(x, y, w, h, k.PAL.paper, 3) + k.line(`M${x + 2},${y + 2} L${x + w / 2},${y + h * .45} L${x + w - 2},${y + 2}`, k.PAL.grayL, 2) + k.R(x + w - 30, y + 8, 22, 26, k.PAL.red, 2);
const boat = (k, x, y, c = k.PAL.red) => k.P(`M${x - 70},${y - 30} h140 l-22,30 h-96Z`, c) + k.R(x - 70, y - 34, 140, 6, k.PAL.white, 2);
const river = (k, y = 200, h = 60) => k.flat(`<rect y="${y}" width="300" height="${h}" fill="${k.PAL.blue2}"/><path d="M10,${y + 16} q12,-5 24,0 M120,${y + 34} q12,-5 24,0 M220,${y + 18} q12,-5 24,0 M60,${y + 46} q12,-5 24,0" stroke="${k.PAL.white}" stroke-width="2.5" fill="none" opacity=".7"/>`);
const house = (k, x, base, w, c, roofC) => k.R(x, base - w * .8, w, w * .8, c, 2) + k.P(`M${x - 6},${base - w * .8 + 2} L${x + w / 2},${base - w * 1.25} L${x + w + 6},${base - w * .8 + 2}Z`, roofC || k.PAL.redD) + k.R(x + w * .38, base - w * .4, w * .24, w * .4, k.PAL.wood, 2) + k.R(x + w * .1, base - w * .62, w * .2, w * .18, k.PAL.blueL, 2) + k.R(x + w * .7, base - w * .62, w * .2, w * .18, k.PAL.blueL, 2);
const mountain = (k, x, base, w, h, c = k.PAL.grayD, snow = true) => k.P(`M${x - w / 2},${base} L${x},${base - h} L${x + w / 2},${base}Z`, c) + (snow ? k.P(`M${x - w * .12},${base - h * .76} L${x},${base - h} L${x + w * .12},${base - h * .76} l${-w * .05},${h * .06} l${-w * .07},${-h * .05} l${-w * .07},${h * .05}Z`, k.PAL.white) : "");
const pigeon = (k, x, y, s = 1) => k.bird(x, y, s, k.PAL.gray);
const car = (k, x, base, c, s = 1, left = false) => left ? flipX(k, x, k.car(x, base, c, s)) : k.car(x, base, c, s);
const dog = (k, x, base, s = 1, c, ear) => k.dog(x, base, s, c || k.PAL.brown, ear || k.PAL.brownD);
const sleepDog = (k, x, base, c = k.PAL.tan) => k.E(x, base - 16, 46, 17, c) + k.C(x - 42, base - 20, 17, c) + k.E(x - 52, base - 22, 8, 14, k.PAL.brown, 30) + k.L(`M${x + 44},${base - 12} q14,4 18,-6`, c, 7) + k.C(x - 56, base - 14, 4, k.PAL.ink)
  + k.line(`M${x - 46},${base - 24} q3,3 6,0`, k.PAL.ink, 2) + k.text(x - 26, base - 50, "z", 14, k.PAL.blue) + k.text(x - 14, base - 64, "z", 18, k.PAL.blue);
const tableCafe = (k, x, base, c = k.PAL.white) => k.E(x, base - 64, 34, 7, c) + k.R(x - 3, base - 62, 6, 60, k.PAL.dark, 2) + k.E(x, base - 2, 18, 4, k.PAL.dark);
const coffee = (k, x, y) => k.E(x, y, 12, 3, k.PAL.white) + k.P(`M${x - 8},${y - 14} h16 v8 q0,8 -8,8 q-8,0 -8,-8Z`, k.PAL.white) + k.L(`M${x + 8},${y - 10} q6,0 5,5 q-1,4 -6,4`, k.PAL.white, 2.5) + k.line(`M${x - 3},${y - 18} q-3,-5 0,-10 M${x + 3},${y - 18} q-3,-5 0,-10`, k.PAL.grayL, 2);
const crane = (k, x, base) => {
  const P = k.PAL;
  return k.R(x - 6, base - 240, 12, 240, P.gold, 1) + k.line(`M${x - 6},${base - 30} L${x + 6},${base - 60} L${x - 6},${base - 90} L${x + 6},${base - 120} L${x - 6},${base - 150} L${x + 6},${base - 180} L${x - 6},${base - 210}`, P.orange, 2)
    + k.R(x - 50, base - 250, 170, 10, P.gold, 1) + k.R(x - 54, base - 246, 18, 16, P.dark, 2) + k.L(`M${x + 100},${base - 240} V${base - 170}`, P.dark, 2) + k.R(x + 88, base - 170, 24, 12, P.redD, 2);
};
const dino = (k, x, base, s = 1) => {
  const P = k.PAL, c = P.cream, X = v => x + v * s, Y = v => base - v * s;
  return k.L(`M${X(-110)},${Y(110)} Q${X(-60)},${Y(118)} ${X(-30)},${Y(110)}`, c, 8 * s)            // tail
    + k.E(X(0), Y(110), 40 * s, 26 * s, c) + k.L(`M${X(30)},${Y(120)} Q${X(50)},${Y(170)} ${X(66)},${Y(190)}`, c, 12 * s)
    + k.P(`M${X(56)},${Y(186)} q${12 * s},${-22 * s} ${40 * s},${-10 * s} l${6 * s},${16 * s} l${-30 * s},${6 * s}Z`, c)
    + k.L(`M${X(-20)},${Y(96)} L${X(-30)},${Y(50)} L${X(-24)},${Y(0)} M${X(20)},${Y(96)} L${X(28)},${Y(50)} L${X(22)},${Y(0)} M${X(36)},${Y(130)} L${X(54)},${Y(110)} M${X(42)},${Y(146)} L${X(60)},${Y(130)}`, c, 7 * s)
    + k.D(`<path d="M${X(-28)},${Y(130)} V${Y(92)} M${X(-14)},${Y(134)} V${Y(88)} M${X(0)},${Y(136)} V${Y(86)} M${X(14)},${Y(134)} V${Y(88)} M${X(28)},${Y(128)} V${Y(94)}" stroke="${P.wall3}" stroke-width="3"/><circle cx="${X(80)}" cy="${Y(186)}" r="${3 * s}" fill="${P.ink}"/>`)
    + k.R(X(-60), Y(4), 140 * s, 8 * s, P.grayD, 2);
};
const castle = (k, cx, base) => {
  const P = k.PAL, c = P.grayL, crenel = (x, y, w) => [...Array(Math.floor(w / 14))].map((_, i) => k.R(x + i * 14 + 2, y - 10, 9, 12, c, 1)).join("");
  return k.R(cx - 70, base - 110, 140, 110, c, 2) + crenel(cx - 70, base - 110, 140) + k.R(cx - 110, base - 160, 44, 160, c, 2) + crenel(cx - 110, base - 160, 44) + k.R(cx + 66, base - 160, 44, 160, c, 2) + crenel(cx + 66, base - 160, 44)
    + k.P(`M${cx - 22},${base} v-44 a22,22 0 0 1 44,0 v44Z`, P.wood) + k.D(`<path d="M${cx - 16},${base - 40} h32 M${cx - 16},${base - 26} h32 M${cx - 8},${base - 62} v62 M${cx + 8},${base - 62} v62" stroke="${P.brownD}" stroke-width="2"/>`)
    + k.R(cx - 94, base - 130, 12, 20, P.dark, 6) + k.R(cx + 82, base - 130, 12, 20, P.dark, 6) + k.R(cx - 40, base - 84, 12, 18, P.dark, 6) + k.R(cx + 28, base - 84, 12, 18, P.dark, 6)
    + k.R(cx + 86, base - 210, 3, 50, P.dark, 1) + k.P(`M${cx + 89},${base - 210} l26,8 l-26,8Z`, P.red2);
};
const phoneOld = (k, x, base) => k.R(x - 26, base - 30, 52, 30, k.PAL.redD, 8) + k.R(x - 32, base - 42, 64, 14, k.PAL.redD, 7) + k.C(x, base - 14, 10, k.PAL.paper) + k.D(`<circle cx="${x}" cy="${base - 14}" r="4" fill="${k.PAL.redD}"/>`);
const smartphone = (k, x, y, s = 1) => k.R(x - 13 * s, y - 24 * s, 26 * s, 48 * s, k.PAL.dark, 5) + k.R(x - 10 * s, y - 19 * s, 20 * s, 36 * s, k.PAL.blue2, 2) + k.D([0, 1, 2].map(r => [0, 1].map(q => `<rect x="${x - 7 * s + q * 8 * s}" y="${y - 15 * s + r * 10 * s}" width="${6 * s}" height="${6 * s}" rx="1.5" fill="${[k.PAL.gold, k.PAL.pink, k.PAL.green][r]}"/>`).join("")).join(""));
const oldCar = (k, x, base, c = k.PAL.teal) => {
  const P = k.PAL;
  return k.P(`M${x - 74},${base - 18} v-24 q0,-8 10,-10 l26,-4 q6,-28 30,-30 h30 q20,2 26,30 l20,4 q10,2 10,12 v22Z`, c)
    + k.P(`M${x - 30},${base - 58} q6,-18 20,-20 h12 v20Z M${x + 8},${base - 78} h12 q14,2 18,20 h-30Z`, P.blueL)
    + k.L(`M${x - 74},${base - 22} q-6,10 4,16 M${x + 76},${base - 22} q6,10 -4,16`, P.grayL, 4) + k.C(x + 64, base - 42, 6, P.paper)
    + k.C(x - 44, base - 14, 16, P.dark) + k.C(x + 46, base - 14, 16, P.dark) + k.D(`<circle cx="${x - 44}" cy="${base - 14}" r="9" fill="${P.white}"/><circle cx="${x + 46}" cy="${base - 14}" r="9" fill="${P.white}"/><circle cx="${x - 44}" cy="${base - 14}" r="4" fill="${P.grayD}"/><circle cx="${x + 46}" cy="${base - 14}" r="4" fill="${P.grayD}"/>`);
};
const modernTower = (k, x, base, w, h) => {
  const P = k.PAL;
  let g = k.P(`M${x},${base} V${base - h + 30} Q${x + w / 2},${base - h - 20} ${x + w},${base - h} V${base}Z`, P.blue2);
  for (let r = 0; r < 9; r++) g += k.D(`<path d="M${x + 4},${base - 20 - r * (h - 40) / 9} H${x + w - 4}" stroke="${P.blueL}" stroke-width="2"/>`);
  g += k.D(`<path d="M${x + w * .33},${base - h + 10} V${base - 4} M${x + w * .66},${base - h + 2} V${base - 4}" stroke="${P.blueL}" stroke-width="2"/><path d="M${x + 8},${base - h + 40} l20,-20 M${x + 8},${base - h + 70} l40,-40" stroke="${P.white}" stroke-width="3" opacity=".6"/>`);
  return g + k.R(x + w / 2 - 16, base - 32, 32, 32, P.navy, 2);
};
const drum = (k, x, base) => k.R(x - 24, base - 34, 48, 34, k.PAL.red2, 6) + k.E(x, base - 34, 24, 7, k.PAL.paper) + k.L(`M${x - 30},${base - 70} l20,30 M${x + 30},${base - 70} l-20,30`, k.PAL.woodL, 4);
const radio = (k, x, base) => k.R(x - 30, base - 36, 60, 36, k.PAL.dark, 6) + k.C(x - 14, base - 18, 10, k.PAL.grayD) + k.C(x + 14, base - 18, 10, k.PAL.grayD) + k.L(`M${x + 18},${base - 36} l14,-24`, k.PAL.dark, 3);
const window2 = (k, x, y, w, h, view = "") => k.R(x, y, w, h, k.PAL.paper, 4) + k.flat(`<rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" fill="${k.PAL.sky}"/>`) + view + k.D(`<path d="M${x + w / 2},${y + 8} V${y + h - 8}" stroke="${k.PAL.paper}" stroke-width="6"/>`);
const pool = (k, x, y, w, h) => k.R(x, y, w, h, k.PAL.white, 8) + k.R(x + 6, y + 6, w - 12, h - 12, k.PAL.blue2, 6) + k.D(`<path d="M${x + 16},${y + h / 2} q10,-6 20,0 t20,0 t20,0 t20,0 M${x + 30},${y + h / 2 + 12} q10,-6 20,0 t20,0 t20,0" stroke="${k.PAL.blueL}" stroke-width="2.5" fill="none"/>`);
const ladder = (k, x, base, h) => k.L(`M${x},${base} V${base - h} M${x + 16},${base} V${base - h}`, k.PAL.grayL, 4) + k.line(`M${x},${base - 10} h16 M${x},${base - 22} h16 M${x},${base - 34} h16`, k.PAL.grayL, 3);
const umbrellaShade = (k, x, base, c = k.PAL.red) => k.R(x - 2, base - 110, 4, 110, k.PAL.grayD, 1) + k.P(`M${x - 46},${base - 104} Q${x},${base - 150} ${x + 46},${base - 104}Z`, c) + k.D(`<path d="M${x - 16},${base - 104} Q${x - 10},${base - 134} ${x},${base - 140} M${x + 16},${base - 104} Q${x + 10},${base - 134} ${x},${base - 140}" stroke="${k.PAL.white}" stroke-width="3" fill="none"/>`);
const fence = (k, x0, x1, base, h = 50, c = k.PAL.paper) => { let g = k.R(x0, base - h * .7, x1 - x0, 8, c, 2); for (let x = x0; x < x1; x += 18) g += k.P(`M${x},${base} v${-h} l6,-8 l6,8 v${h}Z`, c); return g; };
const shelves = (k, x, y, w, rows = 3, rh = 44) => {
  const P = k.PAL, cols = [P.red, P.blue, P.gold, P.teal, P.purple, P.orange, P.green, P.pink, P.navy];
  let g = k.R(x, y, w, rows * rh + 10, P.wood, 3);
  for (let r = 0; r < rows; r++) { let bx = x + 6; for (let i = 0; bx < x + w - 14; i++) { const bw = 8 + ((i * 7 + r * 3) % 4) * 2, bh = rh - 14 - ((i + r) % 3) * 4; g += k.R(bx, y + 4 + (r + 1) * rh - bh, bw, bh, cols[(i + r * 2) % cols.length], 1); bx += bw + 2; } g += k.R(x, y + 4 + (r + 1) * rh, w, 5, P.woodL, 1); }
  return g;
};
const painting = (k, x, y, w, h, kind = 0) => {
  const P = k.PAL;
  const art = kind === 0 ? `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" fill="${P.sky}"/><circle cx="${x + w * .7}" cy="${y + h * .35}" r="${h * .14}" fill="${P.sun}"/><path d="M${x + 6},${y + h - 6} L${x + w * .35},${y + h * .4} L${x + w * .6},${y + h - 6}Z" fill="${P.leaf}"/>`
    : kind === 1 ? `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" fill="${P.wallGreen}"/><circle cx="${x + w / 2}" cy="${y + h * .42}" r="${h * .2}" fill="${P.skin[1]}"/><path d="M${x + w * .26},${y + h - 6} q${w * .24},${-h * .4} ${w * .48},0Z" fill="${P.blue}"/>`
      : `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" fill="${P.cream}"/><rect x="${x + w * .2}" y="${y + h * .22}" width="${w * .3}" height="${h * .3}" fill="${P.red2}"/><circle cx="${x + w * .64}" cy="${y + h * .6}" r="${h * .18}" fill="${P.blue2}"/>`;
  return k.R(x, y, w, h, P.gold, 2) + k.D(art);
};

// people shortcut: defaults so every person is complete
const pp = (k, o) => k.person({ skin: k.PAL.skin[1], ...o });

export default {
  // ---------- la ciudad ----------
  ciudad_1: (k) => ({
    bg: sky(k) + `<rect y="236" width="300" height="64" fill="${k.PAL.grayD}"/>`,
    subj: bldg(k, 8, 240, 56, 150, k.PAL.wall2, { rows: 6, cols: 2, door: false }) + bldg(k, 58, 240, 66, 214, k.PAL.blue2, { rows: 9, cols: 3, door: false, winW: 12, winH: 14 })
      + bldg(k, 120, 240, 60, 120, k.PAL.yellow, { rows: 4, cols: 2, door: false }) + bldg(k, 176, 240, 64, 196, k.PAL.lilac, { rows: 8, cols: 3, door: false, winW: 12, winH: 14 })
      + bldg(k, 236, 240, 56, 140, k.PAL.red, { rows: 5, cols: 2, door: false }) + k.R(88, 6, 6, 22, k.PAL.dark, 1),
  }),
  ciudad_2: (k) => ({
    bg: k.bg.night() + k.flat(`<rect y="236" width="300" height="64" fill="${k.PAL.navy}"/><path d="M0,268 H300" stroke="${k.PAL.gold}" stroke-width="3" stroke-dasharray="16 14" opacity=".7"/>`),
    subj: bldg(k, 8, 240, 56, 150, k.PAL.navy, { rows: 6, cols: 2, door: false, lit: true, win: k.PAL.grayD }) + bldg(k, 58, 240, 66, 200, k.PAL.blue, { rows: 9, cols: 3, door: false, winW: 12, winH: 14, lit: true, win: k.PAL.grayD })
      + bldg(k, 120, 240, 60, 120, k.PAL.dark, { rows: 4, cols: 2, door: false, lit: true, win: k.PAL.grayD }) + bldg(k, 176, 240, 64, 180, k.PAL.purple, { rows: 8, cols: 3, door: false, winW: 12, winH: 14, lit: true, win: k.PAL.grayD })
      + bldg(k, 236, 240, 56, 120, k.PAL.navy, { rows: 5, cols: 2, door: false, lit: true, win: k.PAL.grayD }),
  }),

  // ---------- el pueblo ----------
  pueblo_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + mountain(k, 230, 206, 200, 110, k.PAL.gray),
    subj: house(k, 20, 214, 62, k.PAL.cream) + church(k, 150, 214, .52) + house(k, 196, 214, 58, k.PAL.wall2, k.PAL.brown) + k.tree(262, 214, .5)
      + pp(k, { x: 126, y: 262, s: .78, hair: "bun", hc: k.PAL.hair.gray, top: k.PAL.purple, bottom: k.PAL.lilac, dress: true, glasses: true, arms: ["down", "wave"] }),
  }),
  pueblo_2: (k) => ({
    bg: sky(k) + mountain(k, 80, 260, 300, 200, k.PAL.grayD) + mountain(k, 250, 260, 260, 170, k.PAL.gray),
    subj: k.P(`M30,260 Q80,150 150,138 Q220,150 270,260Z`, k.PAL.grass2) + house(k, 96, 182, 34, k.PAL.cream) + house(k, 134, 168, 36, k.PAL.wall2, k.PAL.brown) + house(k, 172, 186, 34, k.PAL.paper)
      + house(k, 110, 230, 38, k.PAL.wall, k.PAL.brown) + house(k, 156, 226, 40, k.PAL.cream) + k.tree(72, 240, .4) + k.tree(226, 240, .4),
  }),

  // ---------- la calle ----------
  calle_1: (k) => ({
    bg: street(k, { dash: false }) + bldg(k, 0, 236, 90, 150, k.PAL.wall2, { rows: 4, cols: 3 }) + bldg(k, 96, 236, 100, 120, k.PAL.yellow, { rows: 3, cols: 3 }) + bldg(k, 204, 236, 96, 160, k.PAL.blue2, { rows: 4, cols: 3 }),
    subj: k.R(-10, 256, 320, 44, k.PAL.grayD, 0) + k.line(`M0,280 H300`, k.PAL.white, 4) + car(k, 50, 278, k.PAL.red2, .66) + car(k, 152, 278, k.PAL.gold, .66) + car(k, 254, 278, k.PAL.teal, .66)
      + car(k, 100, 298, k.PAL.blue, .6, true) + car(k, 210, 298, k.PAL.purple, .6, true),
  }),
  calle_2: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 100, 150, k.PAL.wall, { rows: 3, cols: 3 }) + bldg(k, 104, 236, 90, 120, k.PAL.wallGreen, { rows: 2, cols: 3 }) + bldg(k, 200, 236, 100, 160, k.PAL.lilac, { rows: 3, cols: 3 }) + lamppost(k, 280, 250),
    subj: pp(k, { x: 76, y: 290, s: .85, age: "kid", hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[3], top: k.PAL.red2, bottom: k.PAL.blue, legs: "run", arms: ["out", "out"] })
      + k.ball(150, 278, 13, k.PAL.white) + k.D(`<path d="M143,272 l7,-3 l7,3 l-2,8 h-10Z" fill="${k.PAL.ink}"/>`)
      + pp(k, { x: 220, y: 290, s: .85, age: "kid", hair: "pony", hc: k.PAL.hair.red, top: k.PAL.gold, bottom: k.PAL.teal, arms: ["up", "up"], mood: "laugh" }),
  }),

  // ---------- la plaza ----------
  plaza_1: (k) => ({
    bg: plazaBg(k) + lamppost(k, 20, 210),
    subj: fountain(k, 150, 214, .7) + pp(k, { x: 62, y: 290, s: .72, legs: "walk", hair: "long", hc: k.PAL.hair.blond, top: k.PAL.red, bottom: k.PAL.navy })
      + pp(k, { x: 238, y: 290, s: .72, legs: "walk", hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[3], top: k.PAL.teal, bottom: k.PAL.dark })
      + pp(k, { x: 270, y: 290, s: .5, age: "kid", legs: "walk", hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.gold }) + pigeon(k, 120, 270, .7) + pigeon(k, 170, 280, .7),
  }),
  plaza_2: (k) => ({
    bg: plazaBg(k) + church(k, 150, 200, .45) + umbrellaShade(k, 150, 240, k.PAL.red),
    subj: tableCafe(k, 150, 280) + coffee(k, 136, 214) + coffee(k, 166, 214)
      + k.chair(60, 284, k.PAL.woodL) + pp(k, { x: 88, y: 284, s: .8, legs: "sit", hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.teal, arms: ["down", "front"] })
      + k.chair(240, 284, k.PAL.woodL, true) + pp(k, { x: 212, y: 284, s: .8, legs: "sit", hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[2], top: k.PAL.orange, arms: ["front", "down"], beard: true }),
  }),

  // ---------- el parque ----------
  parque_1: (k) => ({
    bg: parkBg(k) + bench(k, 196, 222) + k.tree(250, 214, .8),
    subj: dog(k, 150, 262, .75, k.PAL.tan, k.PAL.brown) + k.line(`M206,240 h34 M212,226 h30 M206,212 h26`, k.PAL.white, 4) + k.ball(70, 272, 12),
  }),
  parque_2: (k) => ({
    bg: parkBg(k) + k.tree(60, 210, .9) + k.tree(250, 206, .7) + k.D(`<circle cx="210" cy="250" r="5" fill="${k.PAL.gold}"/><circle cx="226" cy="262" r="5" fill="${k.PAL.rose}"/><circle cx="90" cy="264" r="5" fill="${k.PAL.gold}"/>`),
    subj: bench(k, 105, 254, k.PAL.wood) + pp(k, { x: 150, y: 254, s: .88, legs: "sit", hair: "short", hc: k.PAL.hair.brown, glasses: true, top: k.PAL.red2, bottom: k.PAL.blue, arms: ["hold", "hold"] })
      + k.P(`M150,168 l-22,-6 v26 l22,6Z`, k.PAL.blue) + k.P(`M150,168 l22,-6 v26 l-22,6Z`, k.PAL.blue) + k.P(`M150,170 l-19,-5 v22 l19,5Z M150,170 l19,-5 v22 l-19,5Z`, k.PAL.paper),
  }),

  // ---------- la tienda ----------
  tienda_1: (k) => ({
    bg: street(k, { skyline: false }) + bldg(k, 0, 236, 40, 200, k.PAL.wall, { rows: 5, cols: 1, door: false }) + bldg(k, 260, 236, 40, 200, k.PAL.wallGreen, { rows: 5, cols: 1, door: false }),
    subj: k.R(40, 50, 220, 186, k.PAL.lilac, 2) + awning(k, 34, 100, 232, k.PAL.purple, k.PAL.white, 8) + signBoard(k, 150, 62, "TIENDA", { w: 120, c: k.PAL.navy })
      + shopWindow(k, 52, 134, 110, 100, k.P(`M80,160 l14,-8 h24 l14,8 l-8,12 h-6 v40 h-24 v-40 h-6Z`, k.PAL.red2) + k.P(`M122,176 l8,-5 h14 l8,5 l-5,8 h-3 v26 h-14 v-26 h-3Z`, k.PAL.gold))
      + k.R(186, 160, 50, 76, k.PAL.wood, 2)
      + pp(k, { x: 210, y: 290, s: .78, hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[2], top: k.PAL.teal, bottom: k.PAL.navy, arms: ["hold", "down"] }) + bag(k, 196, 246, k.PAL.rose),
  }),
  tienda_2: (k) => ({
    bg: street(k, { skyline: false, sun: false, c: k.PAL.blueL }) + bldg(k, 0, 236, 40, 200, k.PAL.wall, { rows: 5, cols: 1, door: false }) + bldg(k, 260, 236, 40, 200, k.PAL.wallGreen, { rows: 5, cols: 1, door: false }),
    subj: k.R(40, 50, 220, 186, k.PAL.wall2, 2) + awning(k, 34, 100, 232, k.PAL.red2, k.PAL.white, 8) + signBoard(k, 150, 62, "TIENDA", { w: 120, c: k.PAL.navy })
      + shopWindow(k, 52, 134, 110, 100) + k.R(56, 138, 102, 92, k.PAL.grayD, 2)
      + k.R(176, 140, 70, 96, k.PAL.wood, 2) + k.L(`M190,150 L211,134 L232,150`, k.PAL.dark, 2) + k.R(184, 150, 54, 26, k.PAL.white, 3) + k.text(211, 168, "CERRADO", 10, k.PAL.red2)
      + k.L(`M178,206 h66`, k.PAL.grayD, 3) + k.C(211, 206, 6, k.PAL.grayD),
  }),

  // ---------- el mercado ----------
  mercado_1: (k) => ({
    bg: plazaBg(k) + stall(k, 222, 236, 70, k.PAL.blue2, k.food.carrot(240, 168, .6) + k.food.carrot(258, 168, .6) + k.food.carrot(276, 168, .6)),
    subj: stall(k, 30, 236, 150, k.PAL.green, fruitPile(k, 70, 178) + fruitPile(k, 140, 178))
      + pp(k, { x: 246, y: 290, s: .76, hair: "pony", hc: k.PAL.hair.red, top: k.PAL.gold, bottom: k.PAL.navy, arms: ["hold", "down"] }) + k.P(`M226,226 h40 l-6,24 h-28Z`, k.PAL.tan) + k.food.apple(238, 222, .3) + k.food.apple(254, 222, .3, k.PAL.orange),
  }),
  mercado_2: (k) => ({
    bg: plazaBg(k) + stall(k, 210, 236, 80, k.PAL.green, fruitPile(k, 250, 178)),
    subj: pp(k, { x: 109, y: 212, s: .62, hair: "short", hc: k.PAL.hair.black, top: k.PAL.white, bottom: k.PAL.white, beard: true, arms: ["wave", "down"] }) + stall(k, 24, 236, 170, k.PAL.blue, k.R(30, 170, 158, 8, k.PAL.blueL, 2) + k.fish(56, 166, .85, k.PAL.grayL) + k.fish(110, 168, .85, k.PAL.rose) + k.fish(164, 166, .85, k.PAL.blue2)),
  }),

  // ---------- el banco ----------
  banco_1: (k) => ({
    bg: street(k),
    subj: columnsFront(k, 150, 236, 230, 150, k.PAL.cream, "BANCO") + k.R(160, 120, 56, 80, k.PAL.grayD, 4) + k.R(168, 128, 40, 26, k.PAL.blue2, 2) + k.R(172, 164, 32, 4, k.PAL.dark, 1) + k.R(176, 176, 24, 16, k.PAL.green, 1) + k.line(`M180,184 h16`, k.PAL.white, 2)
      + pp(k, { x: 120, y: 280, s: .8, hair: "short", hc: k.PAL.hair.brown, top: k.PAL.blue, bottom: k.PAL.dark, arms: ["down", "point"] }),
  }),
  banco_2: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall3, window: false }) + signBoard(k, 150, 30, "BANCO", { w: 110, c: k.PAL.navy, size: 16, h: 26 }) + k.clock(260, 70, 22),
    subj: pp(k, { x: 150, y: 210, s: .9, hair: "bun", hc: k.PAL.hair.black, skin: k.PAL.skin[2], top: k.PAL.navy, glasses: true, arms: ["front", "front"] })
      + k.R(40, 170, 220, 70, k.PAL.woodL, 4) + k.R(40, 166, 220, 10, k.PAL.wood, 3) + k.R(52, 186, 196, 46, k.PAL.woodLL, 3) + k.text(150, 214, "€", 26, k.PAL.wood)
      + k.R(90, 150, 36, 18, k.PAL.green, 2) + k.R(96, 145, 36, 18, k.PAL.green, 2) + k.text(114, 158, "€", 11, k.PAL.white) + coin(k, 190, 158, 8) + coin(k, 206, 160, 8),
  }),

  // ---------- el hospital ----------
  hospital_1: (k) => ({
    bg: street(k),
    subj: bldg(k, 20, 236, 160, 190, k.PAL.white, { rows: 4, cols: 4, doorW: 40, roofC: k.PAL.grayL }) + k.R(70, 22, 60, 56, k.PAL.white, 4) + plus(k, 100, 50, 20, k.PAL.red2) + signBoard(k, 100, 162, "HOSPITAL", { w: 100, c: k.PAL.red2, size: 12 })
      + k.R(180, 202, 106, 64, k.PAL.white, 6) + k.R(228, 172, 58, 40, k.PAL.white, 6) + k.R(240, 180, 38, 18, k.PAL.blueL, 3) + k.R(180, 226, 106, 8, k.PAL.red2, 1) + plus(k, 206, 214, 8, k.PAL.red2)
      + k.R(220, 164, 18, 9, k.PAL.blue2, 3) + k.C(204, 268, 13, k.PAL.dark) + k.C(262, 268, 13, k.PAL.dark),
  }),
  hospital_2: (k) => ({
    bg: street(k),
    subj: bldg(k, 40, 236, 220, 190, k.PAL.white, { rows: 3, cols: 5, door: false, roofC: k.PAL.grayL }) + k.R(110, 18, 80, 30, k.PAL.white, 4) + plus(k, 150, 33, 11, k.PAL.red2) + k.R(124, 176, 52, 60, k.PAL.blueL, 3) + k.line(`M150,176 V236`, k.PAL.white, 3)
      + pp(k, { x: 90, y: 286, s: .9, hair: "bun", hc: k.PAL.hair.brown, top: k.PAL.teal, bottom: k.PAL.teal, shoes: k.PAL.white, arms: ["down", "wave"] }) + plus(k, 100, 206, 4, k.PAL.red2)
      + pp(k, { x: 220, y: 286, s: .68, age: "kid", hair: "short", hc: k.PAL.hair.brown, top: k.PAL.gold, bottom: k.PAL.blue, arms: ["wave", "down"] }),
  }),

  // ---------- la farmacia ----------
  farmacia_1: (k) => ({
    bg: street(k, { skyline: false }) + bldg(k, 0, 236, 44, 200, k.PAL.wall2, { rows: 5, cols: 1, door: false }) + bldg(k, 256, 236, 44, 200, k.PAL.yellow, { rows: 5, cols: 1, door: false }),
    subj: k.R(44, 40, 212, 196, k.PAL.white, 2) + plus(k, 150, 76, 26, k.PAL.green) + signBoard(k, 150, 112, "FARMACIA", { w: 130, c: k.PAL.green })
      + shopWindow(k, 56, 146, 70, 86, k.R(66, 190, 20, 30, k.PAL.white, 3) + k.R(66, 198, 20, 8, k.PAL.green, 1) + k.R(94, 180, 22, 40, k.PAL.rose, 3) + k.C(105, 172, 7, k.PAL.paper)) + k.R(138, 150, 50, 86, k.PAL.blueL, 3)
      + pp(k, { x: 220, y: 290, s: .8, hair: "short", hc: k.PAL.hair.gray, skin: k.PAL.skin[0], top: k.PAL.red2, bottom: k.PAL.dark, glasses: true, arms: ["down", "hold"] })
      + k.R(226, 204, 30, 22, k.PAL.white, 2) + plus(k, 241, 215, 6, k.PAL.green),
  }),
  farmacia_2: (k) => ({
    bg: k.bg.night() + k.flat(`<rect y="236" width="300" height="64" fill="${k.PAL.navy}"/>`) + bldg(k, 0, 236, 60, 180, k.PAL.dark, { rows: 4, cols: 2, door: false, win: k.PAL.grayD }) + bldg(k, 240, 236, 60, 160, k.PAL.dark, { rows: 4, cols: 2, door: false, win: k.PAL.grayD }),
    subj: k.D(`<circle cx="150" cy="150" r="110" fill="${k.PAL.gold}" opacity=".18"/>`) + k.R(64, 70, 172, 166, k.PAL.white, 2) + plus(k, 150, 100, 22, k.PAL.green) + k.D(`<circle cx="150" cy="100" r="34" fill="${k.PAL.green}" opacity=".25"/>`)
      + signBoard(k, 150, 132, "FARMACIA", { w: 130, c: k.PAL.green }) + k.R(80, 164, 140, 72, k.PAL.gold, 3) + k.R(136, 172, 30, 64, k.PAL.sun, 2) + k.text(108, 206, "24 h", 18, k.PAL.navy),
  }),

  // ---------- la iglesia ----------
  iglesia_1: (k) => ({
    bg: plazaBg(k),
    subj: church(k, 150, 220, .85) + pp(k, { x: 120, y: 290, s: .8, hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.white, bottom: k.PAL.white, dress: true, arms: ["hold", "down"] })
      + k.C(122, 222, 9, k.PAL.rose) + k.C(110, 226, 7, k.PAL.pink) + k.E(118, 232, 6, 3, k.PAL.leaf)
      + pp(k, { x: 186, y: 290, s: .8, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[2], top: k.PAL.navy, bottom: k.PAL.navy, arms: ["down", "down"] }) + k.P(`M180,198 l6,4 l6,-4 v8 l-6,-4 l-6,4Z`, k.PAL.white)
      + k.D(`<circle cx="70" cy="140" r="4" fill="${k.PAL.rose}"/><circle cx="240" cy="160" r="4" fill="${k.PAL.gold}"/><circle cx="90" cy="110" r="3" fill="${k.PAL.pink}"/><circle cx="220" cy="120" r="3" fill="${k.PAL.rose}"/>`),
  }),
  iglesia_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + mountain(k, 70, 200, 180, 90, k.PAL.gray),
    subj: house(k, 18, 236, 56, k.PAL.wall2, k.PAL.brown) + church(k, 150, 236, .7, { c: k.PAL.paper }) + house(k, 224, 236, 56, k.PAL.cream) + k.tree(206, 240, .35),
  }),

  // ---------- el museo ----------
  museo_1: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall3, window: false, floor: k.PAL.woodL }) + signBoard(k, 150, 14, "MUSEO", { w: 90, c: k.PAL.navy }),
    subj: painting(k, 26, 56, 76, 60, 0) + painting(k, 116, 48, 70, 84, 1) + painting(k, 200, 60, 76, 56, 2)
      + pp(k, { x: 100, y: 280, s: .78, face: "back", hair: "pony", hc: k.PAL.hair.red, top: k.PAL.teal, bottom: k.PAL.navy })
      + pp(k, { x: 200, y: 280, s: .78, face: "back", hair: "short", hc: k.PAL.hair.black, top: k.PAL.orange, bottom: k.PAL.dark }) + k.L(`M60,204 h180`, k.PAL.red2, 3),
  }),
  museo_2: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall3, window: false, floor: k.PAL.woodL }) + signBoard(k, 60, 14, "MUSEO", { w: 90, c: k.PAL.navy }) + painting(k, 220, 40, 60, 46, 0),
    subj: dino(k, 150, 236, .95) + pp(k, { x: 250, y: 284, s: .56, age: "kid", hair: "short", hc: k.PAL.hair.blond, top: k.PAL.red2, mood: "wow", arms: ["up", "up"] }),
  }),

  // ---------- la biblioteca ----------
  biblioteca_1: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall, window: false }) + shelves(k, 10, 20, 280, 3, 46) + k.lamp(270, 236),
    subj: pp(k, { x: 150, y: 236, s: .9, hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.blue2, glasses: true, arms: ["front", "front"] })
      + k.table(50, 186, 200, 40) + k.book(78, 186, 30, 40, k.PAL.red2) + k.book(84, 160, 26, 26, k.PAL.teal) + k.P(`M150,186 l-34,-6 v-4 l34,6Z M150,186 l34,-6 v-4 l-34,6Z`, k.PAL.paper) + k.book(204, 186, 32, 18, k.PAL.gold),
  }),
  biblioteca_2: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall, window: false }) + shelves(k, 10, 20, 280, 3, 46),
    subj: pp(k, { x: 150, y: 260, s: 1, hair: "bun", hc: k.PAL.hair.gray, glasses: true, top: k.PAL.purple, bottom: k.PAL.dark, arms: ["mouth", "down"] })
      + k.R(186, 92, 84, 44, k.PAL.white, 14) + k.P(`M196,132 l-16,16 l30,-16Z`, k.PAL.white) + k.text(228, 123, "¡Shh!", 22, k.PAL.navy),
  }),

  // ---------- el hotel ----------
  hotel_1: (k) => ({
    bg: k.bg.night() + k.flat(`<rect y="236" width="300" height="64" fill="${k.PAL.navy}"/>`),
    subj: bldg(k, 50, 240, 200, 196, k.PAL.wall2, { rows: 4, cols: 5, doorW: 40, doorC: k.PAL.navy, lit: true }) + k.R(86, 20, 128, 32, k.PAL.redD, 4) + k.text(150, 44, "HOTEL", 22, k.PAL.gold)
      + k.P(`M110,200 h80 l10,-14 h-100Z`, k.PAL.red2) + pp(k, { x: 256, y: 290, s: .7, hair: "short", hc: k.PAL.hair.brown, top: k.PAL.teal, bottom: k.PAL.navy, arms: ["down", "hold"] }) + suitcase(k, 280, 290, k.PAL.orange)
      + [0, 1].map(i => k.C(16 + i * 2 + 4, 120 + i * 50, 13, k.PAL.sun) + k.C(24 + i * 2 + 4, 114 + i * 50, 11, "#26304f")).join(""),
  }),
  hotel_2: (k) => ({
    bg: sky(k) + `<rect y="200" width="300" height="100" fill="${k.PAL.tile}"/>` + k.tree(30, 206, .6),
    subj: bldg(k, 90, 200, 180, 170, k.PAL.white, { rows: 4, cols: 5, door: false, roofC: k.PAL.blue }) + k.R(140, 14, 80, 24, k.PAL.blue, 4) + k.text(180, 32, "HOTEL", 16, k.PAL.white)
      + pool(k, 40, 224, 220, 60) + ladder(k, 220, 240, 30) + umbrellaShade(k, 46, 214, k.PAL.orange),
  }),

  // ---------- el edificio ----------
  edificio_1: (k) => ({
    bg: street(k) + k.tree(40, 236, .6) + k.tree(262, 236, .6),
    subj: (() => {
      const P = k.PAL; let g = k.R(90, 20, 120, 216, P.wall2, 2) + k.R(86, 14, 128, 9, P.grayD, 2);
      for (let f = 0; f < 10; f++) { const y = 216 - f * 20; g += k.R(98, y - 16 + 6, 16, 12, P.blueL, 1) + k.R(126, y - 16 + 6, 16, 12, P.blueL, 1) + k.R(158, y - 16 + 6, 16, 12, P.blueL, 1) + k.R(186, y - 16 + 6, 16, 12, P.blueL, 1) + k.D(`<path d="M90,${y + 6} H210" stroke="${P.wall}" stroke-width="2"/>`) + k.text(76, y + 2, `${f + 1}`, 11, P.navy); }
      return g + k.R(138, 222, 24, 14, P.wood, 1);
    })(),
  }),
  edificio_2: (k) => ({
    bg: sky(k) + `<rect y="236" width="300" height="64" fill="${k.PAL.tan}"/>` + skyline(k, 236),
    subj: crane(k, 70, 236) + (() => {
      const P = k.PAL; let g = "";
      for (let f = 0; f < 4; f++) { const y = 236 - f * 36; g += k.R(110, y - 6, 150, 8, P.grayL, 1) + [0, 1, 2, 3].map(i => k.R(114 + i * 46, y - 36, 8, 30, P.gray, 1)).join(""); }
      return g + k.R(110, 86, 150, 8, P.grayL, 1) + k.R(120, 248, 40, 14, P.red, 2) + k.R(124, 236, 32, 12, P.red, 2)
        + pp(k, { x: 200, y: 92, s: .48, hair: "short", hat: "cap", top: P.orange, bottom: P.blue, arms: ["down", "hold"] });
    })(),
  }),

  // ---------- la esquina ----------
  esquina_1: (k) => ({
    bg: sky(k) + `<rect y="236" width="300" height="64" fill="${k.PAL.grayD}"/>`,
    subj: k.P(`M20,236 V60 L150,40 V236Z`, k.PAL.wall2) + k.P(`M150,236 V40 L280,60 V236Z`, k.PAL.red)
      + [0, 1, 2].map(r => k.P(`M${40},${90 + r * 44} l30,-4 v24 l-30,4Z M${92},${84 + r * 44} l30,-4 v24 l-30,4Z`, k.PAL.blueL) + k.P(`M${178},${80 + r * 44} l30,4 v24 l-30,-4Z M${230},${86 + r * 44} l30,4 v24 l-30,-4Z`, k.PAL.blueL)).join("")
      + k.P(`M0,300 L0,250 L150,236 L300,250 V300 L190,300 L150,262 L110,300Z`, k.PAL.grayL) + k.R(146, 40, 8, 196, k.PAL.paper, 1)
      + signBoard(k, 150, 54, "C/ SOL", { w: 70, c: k.PAL.blue, size: 12, h: 20 })
      + pp(k, { x: 150, y: 290, s: .72, hair: "short", hc: k.PAL.hair.brown, skin: k.PAL.skin[2], top: k.PAL.teal, bottom: k.PAL.navy, arms: ["down", "front"] }) + k.R(166, 220, 10, 8, k.PAL.gold, 3),
  }),
  esquina_2: (k) => ({
    bg: sky(k) + `<rect y="236" width="300" height="64" fill="${k.PAL.grayD}"/>`,
    subj: k.P(`M20,236 V60 L150,40 V236Z`, k.PAL.cream) + k.P(`M150,236 V40 L280,60 V236Z`, k.PAL.wallGreen) + k.R(146, 40, 8, 196, k.PAL.paper, 1)
      + [0, 1].map(r => k.P(`M${40},${78 + r * 40} l30,-4 v22 l-30,4Z M${92},${72 + r * 40} l30,-4 v22 l-30,4Z`, k.PAL.blueL) + k.P(`M${178},${68 + r * 40} l30,4 v22 l-30,-4Z M${230},${74 + r * 40} l30,4 v22 l-30,-4Z`, k.PAL.blueL)).join("")
      + k.P(`M20,166 L150,150 V170 L20,186Z`, k.PAL.red2) + k.P(`M150,150 L280,166 V186 L150,170Z`, k.PAL.red2) + k.text(84, 176, "CAFÉ", 13, k.PAL.white) + k.text(216, 176, "CAFÉ", 13, k.PAL.white)
      + k.P(`M0,300 L0,250 L150,236 L300,250 V300Z`, k.PAL.grayL) + tableCafe(k, 70, 290, k.PAL.white) + coffee(k, 70, 224) + tableCafe(k, 230, 290, k.PAL.white) + coffee(k, 230, 224),
  }),

  // ---------- el semáforo ----------
  semaforo_1: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 90, 140, k.PAL.wall2, { rows: 3, cols: 3 }) + bldg(k, 210, 236, 90, 150, k.PAL.lilac, { rows: 3, cols: 3 }),
    subj: tlight(k, 150, 250, "red", 1.1) + car(k, 64, 290, k.PAL.blue2, .75) + car(k, 236, 290, k.PAL.gold, .75, true),
  }),
  semaforo_2: (k) => ({
    bg: street(k, { dash: false }) + bldg(k, 0, 236, 100, 150, k.PAL.yellow, { rows: 3, cols: 3 }) + bldg(k, 200, 236, 100, 130, k.PAL.wallGreen, { rows: 3, cols: 3 }),
    subj: zebra(k, 30, 258, 240, 40, 6) + pedLight(k, 258, 250, "green", 1.1)
      + pp(k, { x: 90, y: 292, s: .74, legs: "walk", hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.red2, bottom: k.PAL.navy, arms: ["down", "hold"] })
      + pp(k, { x: 150, y: 292, s: .62, age: "kid", legs: "walk", hair: "short", hc: k.PAL.hair.blond, top: k.PAL.gold, bottom: k.PAL.blue, arms: ["hold", "down"] }),
  }),

  // ---------- cerca / lejos ----------
  cerca_1: (k) => ({
    bg: street(k) + k.tree(270, 236, .55),
    subj: bldg(k, 140, 236, 120, 170, k.PAL.wall2, { rows: 3, cols: 3, doorW: 30, doorC: k.PAL.navy }) + k.R(156, 54, 88, 22, k.PAL.redD, 4) + k.text(200, 70, "HOTEL", 14, k.PAL.gold)
      + pp(k, { x: 90, y: 286, s: .84, hair: "pony", hc: k.PAL.hair.blond, top: k.PAL.teal, bottom: k.PAL.navy, arms: ["down", "point"], mood: "laugh" }) + suitcase(k, 54, 286, k.PAL.orange)
      + signPost(k, 30, 236, "50 m", "right", k.PAL.green),
  }),
  cerca_2: (k) => ({
    bg: k.bg.beach() + house(k, 10, 230, 48, k.PAL.paper),
    subj: pp(k, { x: 110, y: 282, s: .85, legs: "walk", hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[3], top: k.PAL.gold, bottom: k.PAL.blue, hat: "sun", arms: ["down", "point"] })
      + pp(k, { x: 60, y: 282, s: .6, age: "kid", legs: "walk", hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[3], top: k.PAL.pink, arms: ["down", "hold"] }) + k.R(70, 214, 12, 30, k.PAL.red2, 4)
      + umbrellaShade(k, 262, 222, k.PAL.red) + signPost(k, 176, 292, "PLAYA 100 m", "right", k.PAL.blue),
  }),
  lejos_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<path d="M160,300 L196,206 h10 L250,300Z" fill="${k.PAL.tan}"/>`),
    subj: mountain(k, 210, 206, 70, 46, k.PAL.grayD) + pp(k, { x: 90, y: 284, s: 1, hair: "short", hc: k.PAL.hair.brown, top: k.PAL.red2, bottom: k.PAL.navy, hat: "cap", arms: ["down", "head"] })
      + k.D(`<path d="M130,200 Q170,160 200,180" stroke="${k.PAL.navy}" stroke-width="2.5" stroke-dasharray="6 6" fill="none"/>`),
  }),
  lejos_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<rect x="200" y="176" width="22" height="30" fill="${k.PAL.grayD}"/><rect x="226" y="164" width="16" height="42" fill="${k.PAL.gray}"/><rect x="246" y="184" width="18" height="22" fill="${k.PAL.grayD}"/>`) + house(k, 10, 236, 56, k.PAL.cream),
    subj: signPost(k, 150, 250, "OFICINA 40 km", "right", k.PAL.green) + pp(k, { x: 100, y: 286, s: .9, hair: "short", hc: k.PAL.hair.black, top: k.PAL.navy, bottom: k.PAL.dark, mood: "tired", arms: ["down", "hold"] }) + k.R(116, 226, 28, 20, k.PAL.brownD, 3),
  }),

  // ---------- a la derecha / a la izquierda / todo recto ----------
  a_la_derecha_1: (k) => ({
    bg: street(k, { skyline: false }) + bldg(k, 0, 236, 90, 150, k.PAL.wall, { rows: 3, cols: 3 }),
    subj: columnsFront(k, 226, 236, 140, 140, k.PAL.cream, "BANCO") + pp(k, { x: 96, y: 290, s: .9, hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[2], top: k.PAL.red2, bottom: k.PAL.navy, arms: ["down", "point"] })
      + bigArrow(k, 120, 120, "right", k.PAL.gold, 54),
  }),
  a_la_derecha_2: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 90, 140, k.PAL.wall2, { rows: 3, cols: 3 }),
    subj: tlight(k, 130, 250, "green", 1) + car(k, 196, 296, k.PAL.red2, .8) + k.P(`M150,250 h70 q36,0 36,-36 v-12 h-14 l24,-26 l24,26 h-14 v12 q0,62 -56,62 h-70Z`, k.PAL.gold),
  }),
  a_la_izquierda_1: (k) => ({
    bg: street(k, { skyline: false }) + bldg(k, 210, 236, 90, 150, k.PAL.wallGreen, { rows: 3, cols: 3 }),
    subj: k.R(4, 80, 140, 156, k.PAL.white, 2) + plus(k, 74, 110, 18, k.PAL.green) + signBoard(k, 74, 136, "FARMACIA", { w: 116, c: k.PAL.green, size: 13 }) + k.R(54, 172, 40, 64, k.PAL.blueL, 3)
      + pp(k, { x: 204, y: 290, s: .9, hair: "short", hc: k.PAL.hair.brown, beard: true, top: k.PAL.teal, bottom: k.PAL.dark, arms: ["point", "down"] })
      + bigArrow(k, 180, 120, "left", k.PAL.gold, 54),
  }),
  a_la_izquierda_2: (k) => ({
    bg: street(k) + bldg(k, 200, 236, 100, 140, k.PAL.lilac, { rows: 3, cols: 3 }),
    subj: arrowSign(k, 210, 250, "left", k.PAL.blue) + car(k, 110, 296, k.PAL.teal, .8, true) + k.P(`M150,250 h-70 q-36,0 -36,-36 v-12 h14 l-24,-26 l-24,26 h14 v12 q0,62 56,62 h70Z`, k.PAL.gold),
  }),
  todo_recto_1: (k) => ({
    bg: sky(k) + k.flat(`<rect y="130" width="300" height="170" fill="${k.PAL.grass}"/>`) + skyline(k, 130),
    subj: k.P(`M136,130 h28 L280,300 H20Z`, k.PAL.grayD) + k.D(`<path d="M150,140 V300" stroke="${k.PAL.white}" stroke-width="4" stroke-dasharray="14 12"/>`) + k.P(`M130,130 h6 L20,300 h-16Z M164,130 h6 L296,300 h-16Z`, k.PAL.grayL)
      + bigArrow(k, 150, 290, "up", k.PAL.gold, 110) + pp(k, { x: 60, y: 292, s: .7, hair: "short", hc: k.PAL.hair.gray, top: k.PAL.navy, bottom: k.PAL.dark, arms: ["down", "up"], glasses: true }),
  }),
  todo_recto_2: (k) => ({
    bg: sky(k) + k.flat(`<rect y="140" width="300" height="160" fill="${k.PAL.grass}"/>`),
    subj: k.P(`M134,140 h32 L270,300 H30Z`, k.PAL.tan) + columnsFront(k, 150, 142, 90, 64, k.PAL.cream, "MUSEO")
      + pp(k, { x: 220, y: 292, s: .8, hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.orange, bottom: k.PAL.navy, arms: ["up", "down"], face: "back" })
      + bigArrow(k, 150, 290, "up", k.PAL.gold, 100),
  }),

  // ---------- buscar / encontrar ----------
  buscar_1: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 110, 140, k.PAL.wall2, { rows: 3, cols: 3 }) + bldg(k, 190, 236, 110, 150, k.PAL.wallGreen, { rows: 3, cols: 3 }),
    subj: pp(k, { x: 150, y: 288, s: 1, hair: "long", hc: k.PAL.hair.blond, top: k.PAL.purple, bottom: k.PAL.navy, arms: ["down", "head"], mood: "wow" }) + k.text(196, 136, "?", 34, k.PAL.red2) + k.text(104, 120, "?", 26, k.PAL.red2)
      + k.D(`<circle cx="250" cy="90" r="22" fill="${k.PAL.paper}" stroke="${k.PAL.navy}" stroke-width="3"/>`) + k.text(250, 96, "BUS", 12, k.PAL.blue),
  }),
  buscar_2: (k) => ({
    bg: parkBg(k) + k.tree(250, 206, .7),
    subj: k.C(70, 236, 34, k.PAL.leafD) + k.C(104, 226, 30, k.PAL.leaf) + k.C(40, 244, 24, k.PAL.leaf) + k.ball(70, 226, 10) + flipX(k, 196, dog(k, 196, 282, .62, k.PAL.brown, k.PAL.brownD))
      + k.text(150, 160, "?", 34, k.PAL.red2) + k.line(`M150,232 q-8,-4 -14,0 M146,244 q-8,-4 -14,0`, k.PAL.grayD, 2),
  }),
  encontrar_1: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 120, 140, k.PAL.yellow, { rows: 3, cols: 3 }) + bldg(k, 190, 236, 110, 150, k.PAL.blue2, { rows: 3, cols: 3 }),
    subj: pp(k, { x: 130, y: 286, s: 1, hair: "short", hc: k.PAL.hair.brown, skin: k.PAL.skin[0], top: k.PAL.red2, bottom: k.PAL.navy, mood: "wow", arms: ["down", "out"] })
      + coin(k, 204, 188, 17) + sparkle(k, 232, 162, 10) + sparkle(k, 180, 160, 8) + sparkle(k, 230, 214, 7) + k.text(204, 195, "€", 18, k.PAL.orange),
  }),
  encontrar_2: (k) => ({
    bg: street(k) + k.tree(26, 236, .6),
    subj: bldg(k, 140, 236, 150, 196, k.PAL.wall2, { rows: 3, cols: 4, doorW: 34, doorC: k.PAL.navy }) + k.R(160, 18, 110, 30, k.PAL.redD, 4) + k.text(215, 40, "HOTEL", 20, k.PAL.gold)
      + pp(k, { x: 96, y: 290, s: .86, hair: "pony", hc: k.PAL.hair.red, top: k.PAL.teal, bottom: k.PAL.navy, arms: ["up", "up"], mood: "laugh" }) + suitcase(k, 50, 290, k.PAL.orange) + sparkle(k, 140, 160, 10) + sparkle(k, 70, 150, 7),
  }),

  // ---------- el supermercado / la panadería ----------
  supermercado_1: (k) => ({
    bg: k.bg.store() + signBoard(k, 150, 6, "SUPERMERCADO", { w: 170, c: k.PAL.red2, size: 14 }),
    subj: k.R(170, 128, 120, 108, k.PAL.white, 4) + k.R(176, 134, 108, 46, k.PAL.blueL, 3) + milk(k, 196, 180, .8) + milk(k, 222, 180, .8) + milk(k, 248, 180, .8) + milk(k, 274, 180, .7)
      + cart(k, 90, 286) + milk(k, 84, 206, .7)
      + pp(k, { x: 160, y: 290, s: .78, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[3], top: k.PAL.gold, bottom: k.PAL.blue, arms: ["point", "down"] }),
  }),
  supermercado_2: (k) => ({
    bg: street(k),
    subj: k.R(20, 70, 260, 166, k.PAL.white, 2) + k.R(20, 70, 260, 30, k.PAL.red2, 2) + k.text(150, 92, "SUPERMERCADO", 17, k.PAL.white)
      + k.R(40, 156, 140, 80, k.PAL.blueL, 3) + k.line(`M110,156 V236`, k.PAL.white, 3) + clockFace(k, 236, 168, 30, 8, 0) + k.text(236, 222, "8:00", 16, k.PAL.navy)
      + pp(k, { x: 110, y: 290, s: .7, hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.teal, bottom: k.PAL.navy, arms: ["down", "hold"] }),
  }),
  panaderia_1: (k) => ({
    bg: street(k, { skyline: false }) + bldg(k, 0, 236, 40, 200, k.PAL.wall, { rows: 5, cols: 1, door: false }) + bldg(k, 260, 236, 40, 200, k.PAL.wallGreen, { rows: 5, cols: 1, door: false }),
    subj: k.R(40, 50, 220, 186, k.PAL.cream, 2) + awning(k, 34, 98, 232, k.PAL.brown, k.PAL.tan, 8) + signBoard(k, 150, 60, "PANADERÍA", { w: 140, c: k.PAL.brownD })
      + shopWindow(k, 50, 134, 130, 100, k.R(56, 196, 118, 6, k.PAL.woodL, 1) + k.food.bread(90, 196, .5) + k.food.bread(140, 196, .5) + croissant(k, 80, 160, .8) + croissant(k, 120, 160, .8) + croissant(k, 158, 160, .8))
      + pp(k, { x: 224, y: 290, s: .82, hair: "bun", hc: k.PAL.hair.black, skin: k.PAL.skin[2], top: k.PAL.red2, bottom: k.PAL.navy, arms: ["down", "hold"] }) + baguette(k, 240, 212, 76, -60),
  }),
  panaderia_2: (k) => ({
    bg: street(k, { skyline: false }) + bldg(k, 0, 236, 40, 200, k.PAL.wall, { rows: 5, cols: 1, door: false }) + bldg(k, 260, 236, 40, 200, k.PAL.wallGreen, { rows: 5, cols: 1, door: false }),
    subj: k.R(40, 50, 140, 186, k.PAL.cream, 2) + awning(k, 34, 98, 152, k.PAL.brown, k.PAL.tan, 6) + signBoard(k, 110, 60, "PANADERÍA", { w: 124, c: k.PAL.brownD, size: 13 })
      + shopWindow(k, 50, 134, 120, 100, k.food.bread(110, 210, .7) + croissant(k, 80, 168, .8) + croissant(k, 140, 168, .8))
      + smell(k, 176, 130, k.PAL.brown) + pp(k, { x: 232, y: 290, s: .9, hair: "short", hc: k.PAL.hair.brown, top: k.PAL.blue2, bottom: k.PAL.dark, mood: "sleep", arms: ["down", "down"] }) + k.text(250, 140, "mmm", 14, k.PAL.brownD),
  }),

  // ---------- el puente / la fuente ----------
  puente_1: (k) => ({
    bg: sky(k) + k.flat(`<rect y="170" width="300" height="130" fill="${k.PAL.grass}"/>`) + river(k, 200, 100) + skyline(k, 170),
    subj: k.R(0, 150, 300, 16, k.PAL.brown, 2) + k.P(`M30,166 Q150,60 270,166 Z`, k.PAL.redD) + k.P(`M44,166 Q150,82 256,166 Z`, k.PAL.sky)
      + [70, 110, 150, 190, 230].map(x => k.R(x - 2, 96 + Math.abs(150 - x) * .45, 4, 70 - Math.abs(150 - x) * .45, k.PAL.redD, 1)).join("")
      + k.R(10, 166, 30, 130, k.PAL.grayD, 2) + k.R(260, 166, 30, 130, k.PAL.grayD, 2) + car(k, 110, 150, k.PAL.gold, .5) + car(k, 200, 150, k.PAL.blue2, .5, true),
  }),
  puente_2: (k) => ({
    bg: parkBg(k, { trees: false }) + k.flat(`<path d="M0,250 C80,230 200,270 300,240 V280 C200,300 80,270 0,292Z" fill="${k.PAL.blue2}"/>`) + k.tree(30, 210, .7) + k.tree(274, 200, .6),
    subj: k.P(`M40,262 Q150,196 260,262 v12 Q150,212 40,274Z`, k.PAL.woodL) + [60, 90, 120, 150, 180, 210, 240].map(x => k.R(x - 2, 248 - (60 - Math.abs(150 - x) * .55) - 30, 4, 32, k.PAL.wood, 1)).join("")
      + k.L(`M56,220 Q150,160 244,220`, k.PAL.wood, 4)
      + pp(k, { x: 124, y: 230, s: .66, legs: "walk", hair: "pony", hc: k.PAL.hair.black, top: k.PAL.pink, bottom: k.PAL.navy })
      + pp(k, { x: 170, y: 230, s: .66, legs: "walk", hair: "short", hc: k.PAL.hair.brown, skin: k.PAL.skin[3], top: k.PAL.gold, bottom: k.PAL.dark }),
  }),
  fuente_1: (k) => ({
    bg: plazaBg(k) + lamppost(k, 30, 214) + bench(k, 214, 226),
    subj: fountain(k, 150, 270, 1.15) + pigeon(k, 252, 282, .8),
  }),
  fuente_2: (k) => ({
    bg: parkBg(k) + k.tree(250, 206, .7),
    subj: k.R(160, 200, 20, 64, k.PAL.grayL, 3) + k.R(146, 192, 48, 14, k.PAL.grayL, 4) + k.R(150, 262, 40, 8, k.PAL.gray, 2) + k.R(156, 184, 6, 10, k.PAL.grayD, 2)
      + k.L(`M158,184 q-6,-12 -20,6`, k.PAL.blue2, 4) + k.D(`<circle cx="140" cy="196" r="2" fill="${k.PAL.blue2}"/>`)
      + pp(k, { x: 116, y: 270, s: .9, age: "kid", hair: "short", hc: k.PAL.hair.brown, top: k.PAL.red2, bottom: k.PAL.blue, mood: "eat", arms: ["down", "front"] }),
  }),

  // ---------- la acera ----------
  acera_1: (k) => ({
    bg: street(k, { skyline: false }) + bldg(k, 0, 236, 140, 150, k.PAL.wall2, { rows: 3, cols: 4 }) + bldg(k, 150, 236, 150, 130, k.PAL.yellow, { rows: 2, cols: 4 }),
    subj: k.R(-10, 236, 320, 18, k.PAL.grayL, 0) + k.R(-10, 252, 320, 4, k.PAL.gray, 0) + k.D(`<path d="M40,236 v18 M100,236 v18 M160,236 v18 M220,236 v18 M280,236 v18" stroke="${k.PAL.gray}" stroke-width="2"/>`)
      + pp(k, { x: 100, y: 248, s: .76, legs: "walk", hair: "long", hc: k.PAL.hair.blond, top: k.PAL.teal, bottom: k.PAL.navy })
      + pp(k, { x: 150, y: 248, s: .56, age: "kid", legs: "walk", hair: "short", hc: k.PAL.hair.blond, top: k.PAL.red2, bottom: k.PAL.blue }) + car(k, 236, 298, k.PAL.red2, .7, true),
  }),
  acera_2: (k) => ({
    bg: street(k, { skyline: false }) + bldg(k, 0, 236, 150, 160, k.PAL.wallGreen, { rows: 3, cols: 4 }) + bldg(k, 156, 236, 144, 140, k.PAL.wall, { rows: 3, cols: 4 }) + lamppost(k, 40, 252),
    subj: k.R(-10, 236, 320, 18, k.PAL.grayL, 0) + k.R(-10, 252, 320, 4, k.PAL.gray, 0) + sleepDog(k, 170, 250) + k.plate(110, 248, 34),
  }),

  // ---------- el barrio / el centro ----------
  barrio_1: (k) => ({
    bg: sky(k) + `<rect y="236" width="300" height="64" fill="${k.PAL.grass}"/>` + k.flat(`<rect y="236" width="300" height="14" fill="${k.PAL.grayL}"/>`),
    subj: house(k, 14, 236, 70, k.PAL.cream) + house(k, 116, 236, 70, k.PAL.wall2, k.PAL.brown) + house(k, 218, 236, 70, k.PAL.wallGreen) + k.tree(98, 240, .5) + k.tree(202, 240, .5)
      + k.cat(150, 272, .6, k.PAL.orange) + k.bird(60, 120, .8) + fence(k, 0, 300, 296, 30, k.PAL.paper),
  }),
  barrio_2: (k) => ({
    bg: street(k, { skyline: false }),
    subj: k.R(0, 70, 100, 166, k.PAL.wall2, 2) + awning(k, -4, 110, 108, k.PAL.red2, k.PAL.white, 5) + k.text(50, 96, "PIZZA", 16, k.PAL.redD) + k.R(10, 150, 80, 60, k.PAL.blueL, 3)
      + k.R(100, 60, 100, 176, k.PAL.yellow, 2) + awning(k, 96, 110, 108, k.PAL.green, k.PAL.white, 5) + k.text(150, 96, "TAPAS", 16, k.PAL.leafD) + k.R(110, 150, 80, 60, k.PAL.blueL, 3)
      + k.R(200, 76, 100, 160, k.PAL.lilac, 2) + awning(k, 196, 110, 108, k.PAL.blue, k.PAL.white, 5) + k.text(250, 100, "SUSHI", 16, k.PAL.navy) + k.R(210, 150, 80, 60, k.PAL.blueL, 3)
      + tableCafe(k, 50, 290) + tableCafe(k, 150, 290) + tableCafe(k, 250, 290) + k.plate(50, 224, 30) + k.plate(150, 224, 30) + k.plate(250, 224, 30),
  }),
  centro_1: (k) => ({
    bg: sky(k) + k.flat(`<rect y="200" width="300" height="100" fill="${k.PAL.grass}"/>`),
    subj: bldg(k, 150, 200, 40, 120, k.PAL.blue2, { rows: 5, cols: 1, door: false, winW: 14, winH: 12 }) + bldg(k, 186, 200, 46, 170, k.PAL.lilac, { rows: 7, cols: 2, door: false, winW: 12, winH: 12 }) + bldg(k, 228, 200, 40, 136, k.PAL.wall2, { rows: 5, cols: 1, door: false, winW: 14, winH: 12 }) + bldg(k, 262, 200, 34, 100, k.PAL.yellow, { rows: 4, cols: 1, door: false, winW: 12, winH: 12 })
      + k.P(`M0,300 L0,262 L200,200 L230,200 L60,300Z`, k.PAL.grayD) + signPost(k, 70, 260, "CENTRO", "right", k.PAL.blue) + car(k, 110, 284, k.PAL.red2, .5),
  }),
  centro_2: (k) => ({
    bg: plazaBg(k) + church(k, 150, 200, .5),
    subj: [[30, PAL_(k).red, "long", "blond"], [70, PAL_(k).teal, "short", "black"], [110, PAL_(k).gold, "bun", "brown"], [150, PAL_(k).purple, "short", "brown"], [190, PAL_(k).orange, "pony", "red"], [230, PAL_(k).blue2, "short", "gray"], [270, PAL_(k).pink, "long", "black"]]
      .map(([x, c, h, hc], i) => pp(k, { x, y: 248 + (i % 2) * 6, s: .56, hair: h, hc: k.PAL.hair[hc], skin: k.PAL.skin[i % 5], top: c, bottom: k.PAL.navy, arms: i % 3 ? ["down", "down"] : ["down", "wave"] })).join("")
      + [[50, PAL_(k).navy, "short", "brown"], [130, PAL_(k).red2, "long", "brown"], [210, PAL_(k).green, "short", "black"]]
        .map(([x, c, h, hc], i) => pp(k, { x, y: 296, s: .64, hair: h, hc: k.PAL.hair[hc], skin: k.PAL.skin[(i + 2) % 5], top: c, bottom: k.PAL.dark, legs: "walk" })).join(""),
  }),

  // ---------- el mapa / la parada ----------
  mapa_1: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 100, 150, k.PAL.wall2, { rows: 3, cols: 3 }) + bldg(k, 200, 236, 100, 130, k.PAL.wallGreen, { rows: 3, cols: 3 }),
    subj: pp(k, { x: 150, y: 290, s: 1, hair: "short", hc: k.PAL.hair.blond, top: k.PAL.orange, bottom: k.PAL.tan, hat: "sun", glasses: true, arms: ["front", "front"] }) + mapPaper(k, 96, 196, 108, 70),
  }),
  mapa_2: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall3, window: false, floor: k.PAL.tile }) + signBoard(k, 60, 14, "ESTACIÓN", { w: 100, c: k.PAL.navy, size: 12 }) + k.clock(250, 40, 20),
    subj: k.R(30, 50, 240, 150, k.PAL.navy, 6) + mapPaper(k, 40, 60, 220, 130) + k.R(146, 200, 8, 36, k.PAL.grayD, 2)
      + pp(k, { x: 220, y: 290, s: .7, face: "back", hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.red2, bottom: k.PAL.navy, arms: ["down", "up"] }),
  }),
  parada_1: (k) => ({
    bg: street(k) + bldg(k, 190, 236, 110, 150, k.PAL.wall2, { rows: 3, cols: 3 }),
    subj: busStop(k, 60, 252) + pp(k, { x: 112, y: 252, s: .74, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[2], top: k.PAL.teal, bottom: k.PAL.navy, arms: ["down", "hold"] }) + k.R(122, 192, 8, 4, k.PAL.gold, 2),
  }),
  parada_2: (k) => ({
    bg: street(k),
    subj: busStop(k, 230, 252) + bus(k, 120, 290, k.PAL.gold, .92) + k.text(126, 216, "12", 16, k.PAL.navy)
      + k.line(`M14,240 h-10 M18,258 h-14`, k.PAL.white, 3),
  }),

  // ---------- el paso de cebra / la dirección ----------
  paso_de_cebra_1: (k) => ({
    bg: street(k, { dash: false }) + bldg(k, 0, 236, 120, 140, k.PAL.wall, { rows: 3, cols: 3 }) + bldg(k, 180, 236, 120, 160, k.PAL.blue2, { rows: 3, cols: 3 }),
    subj: zebra(k, 20, 256, 260, 44, 7) + pp(k, { x: 150, y: 292, s: .9, legs: "walk", hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.red2, bottom: k.PAL.navy }),
  }),
  paso_de_cebra_2: (k) => ({
    bg: street(k, { dash: false }),
    subj: bldg(k, 40, 236, 220, 160, k.PAL.yellow, { rows: 2, cols: 5, roofC: k.PAL.redD }) + signBoard(k, 150, 150, "COLEGIO", { w: 100, c: k.PAL.blue })
      + zebra(k, 30, 258, 240, 40, 6) + pp(k, { x: 110, y: 294, s: .56, age: "kid", legs: "walk", hair: "pony", hc: k.PAL.hair.black, top: k.PAL.pink, bottom: k.PAL.blue })
      + pp(k, { x: 190, y: 294, s: .56, age: "kid", legs: "walk", hair: "short", hc: k.PAL.hair.brown, skin: k.PAL.skin[3], top: k.PAL.green, bottom: k.PAL.navy }),
  }),
  direccion_1: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wallBlue }) + k.lamp(40, 236),
    subj: k.table(60, 196, 180, 30) + envelope(k, 90, 136, 130, 64) + k.text(140, 168, "Calle Sol, 5", 12, k.PAL.navy, 700) + k.text(132, 186, "Madrid", 12, k.PAL.navy, 700)
      + k.L(`M206,176 l26,-40`, k.PAL.blue, 5) + k.P(`M204,180 l2,-8 l5,3Z`, k.PAL.dark) + k.C(236, 132, 8, k.PAL.skin[1]),
  }),
  direccion_2: (k) => ({
    bg: street(k, { skyline: false }) + k.tree(270, 236, .6),
    subj: k.R(30, 40, 220, 196, k.PAL.wall2, 2) + k.R(70, 110, 80, 126, k.PAL.wood, 3) + k.R(80, 122, 60, 46, k.PAL.woodLL, 2) + k.R(80, 176, 60, 50, k.PAL.woodLL, 2)
      + k.R(176, 120, 40, 40, k.PAL.blue, 6) + k.text(196, 150, "8", 28, k.PAL.white) + k.R(46, 54, 150, 34, k.PAL.blue, 4) + k.text(121, 77, "Calle Mayor", 15, k.PAL.white)
      + k.R(176, 176, 50, 40, k.PAL.blueL, 3),
  }),

  // ---------- la torre / la estatua ----------
  torre_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: k.R(126, 50, 48, 196, k.PAL.cream, 2) + k.P(`M120,52 L150,10 L180,52Z`, k.PAL.redD) + [0, 1, 2, 3].map(i => k.R(142, 70 + i * 40, 16, 22, k.PAL.dark, 8)).join("") + k.R(120, 236, 60, 12, k.PAL.grayL, 2)
      + k.tree(60, 246, .8) + k.tree(240, 246, .8) + pp(k, { x: 200, y: 290, s: .5, hair: "short", hc: k.PAL.hair.brown, top: k.PAL.red2, arms: ["down", "up"] }),
  }),
  torre_2: (k) => ({
    bg: plazaBg(k),
    subj: k.R(110, 70, 80, 196, k.PAL.wall2, 2) + k.P(`M102,72 L150,14 L198,72Z`, k.PAL.blue) + clockFace(k, 150, 112, 26, 10, 10) + k.R(134, 160, 32, 30, k.PAL.dark, 10) + k.R(130, 220, 40, 46, k.PAL.wood, 3)
      + pp(k, { x: 64, y: 290, s: .6, hair: "short", hc: k.PAL.hair.black, top: k.PAL.teal, legs: "walk" }) + pp(k, { x: 244, y: 290, s: .6, hair: "long", hc: k.PAL.hair.blond, top: k.PAL.red, legs: "walk" }) + pigeon(k, 210, 270, .6),
  }),
  estatua_1: (k) => ({
    bg: parkBg(k) + k.tree(60, 206, .9) + k.tree(250, 206, .8),
    subj: statue(k, 150, 270, 1.05, ["down", "up"]) + k.D(`<circle cx="100" cy="270" r="5" fill="${k.PAL.gold}"/><circle cx="200" cy="274" r="5" fill="${k.PAL.rose}"/><circle cx="212" cy="262" r="4" fill="${k.PAL.gold}"/>`),
  }),
  estatua_2: (k) => ({
    bg: plazaBg(k),
    subj: statue(k, 150, 280, 1, ["down", "out"]) + k.bird(150, 44, 1.1, k.PAL.blue2) + k.bird(210, 104, .8, k.PAL.gray),
  }),

  // ---------- el turista / cruzar ----------
  turista_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.R(206, 52, 40, 160, k.PAL.cream, 2) + k.P(`M200,54 L226,14 L252,54Z`, k.PAL.redD) + [0, 1, 2].map(i => k.R(220, 70 + i * 40, 12, 20, k.PAL.dark, 6)).join(""),
    subj: pp(k, { x: 110, y: 282, s: 1.05, hair: "short", hc: k.PAL.hair.blond, top: k.PAL.orange, bottom: k.PAL.tan, hat: "sun", arms: ["front", "front"], mood: "wink" }) + camera(k, 150, 196, 1.2) + flash(k, 178, 176, 14)
      + k.L(`M88,180 q22,30 44,0`, k.PAL.dark, 2) + bag(k, 66, 230, k.PAL.teal),
  }),
  turista_2: (k) => ({
    bg: plazaBg(k) + church(k, 150, 200, .5),
    subj: pp(k, { x: 60, y: 286, s: .72, hair: "short", hc: k.PAL.hair.blond, top: k.PAL.orange, bottom: k.PAL.tan, hat: "sun", arms: ["front", "front"] }) + camera(k, 60, 220)
      + pp(k, { x: 150, y: 286, s: .72, hair: "pony", hc: k.PAL.hair.red, top: k.PAL.teal, bottom: k.PAL.navy, hat: "sun", arms: ["front", "front"] }) + mapPaper(k, 120, 212, 60, 40)
      + pp(k, { x: 240, y: 286, s: .72, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[2], top: k.PAL.red2, bottom: k.PAL.dark, hat: "cap", arms: ["down", "up"] }) + camera(k, 270, 166, .9),
  }),
  cruzar_1: (k) => ({
    bg: street(k, { dash: false }) + bldg(k, 0, 236, 110, 140, k.PAL.wall2, { rows: 3, cols: 3 }) + bldg(k, 190, 236, 110, 150, k.PAL.lilac, { rows: 3, cols: 3 }) + pedLight(k, 270, 252, "green"),
    subj: zebra(k, 30, 258, 230, 40, 6) + pp(k, { x: 140, y: 290, s: .9, legs: "walk", hair: "bun", hc: k.PAL.hair.gray, top: k.PAL.purple, bottom: k.PAL.lilac, dress: true, glasses: true, arms: ["down", "hold"] })
      + k.L(`M164,226 V288 M164,288 h8`, k.PAL.wood, 4) + bigArrow(k, 190, 210, "right", k.PAL.gold, 50),
  }),
  cruzar_2: (k) => ({
    bg: sky(k) + `<rect y="150" width="300" height="150" fill="${k.PAL.grass}"/>` + river(k, 180, 90) + k.tree(40, 180, .5) + k.tree(260, 280, .5),
    subj: boat(k, 150, 240, k.PAL.red) + pp(k, { x: 120, y: 218, s: .6, hair: "short", hc: k.PAL.hair.brown, top: k.PAL.gold, arms: ["down", "wave"] }) + pp(k, { x: 176, y: 218, s: .6, hair: "pony", hc: k.PAL.hair.black, top: k.PAL.teal, arms: ["wave", "down"] })
      + k.line(`M50,230 h-20 M56,214 h-24`, k.PAL.white, 3),
  }),

  // ---------- seguir / visitar ----------
  seguir_1: (k) => ({
    bg: plazaBg(k) + church(k, 220, 200, .45),
    subj: pp(k, { x: 236, y: 290, s: .76, legs: "walk", hair: "short", hc: k.PAL.hair.black, top: k.PAL.red2, bottom: k.PAL.navy, arms: ["down", "up"], hat: "cap" }) + k.R(265, 112, 3, 72, k.PAL.dark, 1) + k.P(`M268,112 l26,8 l-26,8Z`, k.PAL.gold)
      + [[160, PAL_(k).orange, "blond"], [100, PAL_(k).teal, "brown"], [40, PAL_(k).pink, "red"]].map(([x, c, hc], i) => pp(k, { x, y: 290, s: .66, legs: "walk", hair: i === 1 ? "long" : "short", hc: k.PAL.hair[hc], top: c, bottom: k.PAL.tan, hat: "sun" })).join(""),
  }),
  seguir_2: (k) => ({
    bg: parkBg(k) + k.tree(60, 206, .8),
    subj: pp(k, { x: 200, y: 280, s: .9, legs: "walk", hair: "short", hc: k.PAL.hair.brown, beard: true, top: k.PAL.green, bottom: k.PAL.dark }) + dog(k, 100, 282, .5, k.PAL.brown, k.PAL.brownD)
      + k.D(`<ellipse cx="150" cy="290" rx="5" ry="3" fill="${k.PAL.leafD}"/><ellipse cx="168" cy="294" rx="5" ry="3" fill="${k.PAL.leafD}"/>`),
  }),
  visitar_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + house(k, 150, 236, 140, k.PAL.cream),
    subj: pp(k, { x: 236, y: 280, s: .84, hair: "bun", hc: k.PAL.hair.gray, top: k.PAL.purple, bottom: k.PAL.lilac, dress: true, glasses: true, arms: ["out", "out"], mood: "laugh" })
      + pp(k, { x: 100, y: 280, s: .84, hair: "short", hc: k.PAL.hair.brown, top: k.PAL.blue2, bottom: k.PAL.navy, arms: ["down", "front"] })
      + k.C(146, 188, 9, k.PAL.red2) + k.C(156, 180, 8, k.PAL.gold) + k.C(136, 178, 8, k.PAL.rose) + k.L(`M140,200 l6,-14`, k.PAL.leaf, 3),
  }),
  visitar_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: castle(k, 150, 236) + pp(k, { x: 80, y: 290, s: .56, hair: "short", hc: k.PAL.hair.blond, top: k.PAL.orange, hat: "sun", arms: ["down", "point"], legs: "walk" })
      + pp(k, { x: 220, y: 290, s: .56, hair: "pony", hc: k.PAL.hair.black, top: k.PAL.teal, hat: "sun", legs: "walk", arms: ["down", "down"] }),
  }),

  // ---------- aparcar / ruidoso ----------
  aparcar_1: (k) => ({
    bg: street(k, { dash: false }),
    subj: columnsFront(k, 150, 236, 240, 150, k.PAL.cream, "BANCO") + k.D(`<path d="M30,256 v40 M270,256 v40" stroke="${k.PAL.white}" stroke-width="4"/>`) + car(k, 140, 296, k.PAL.red2, 1) + pSign(k, 274, 256, false),
  }),
  aparcar_2: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 120, 140, k.PAL.wall2, { rows: 3, cols: 3 }) + bldg(k, 190, 236, 110, 150, k.PAL.wallGreen, { rows: 3, cols: 3 }),
    subj: pSign(k, 150, 250, true) + k.D(`<path d="M40,262 L260,262" stroke="${k.PAL.gold}" stroke-width="6" stroke-dasharray="14 8"/>`)
      + pp(k, { x: 76, y: 290, s: .7, hair: "short", hc: k.PAL.hair.black, top: k.PAL.navy, bottom: k.PAL.navy, hat: "cap", arms: ["down", "point"] }),
  }),
  ruidoso_1: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 110, 150, k.PAL.wall, { rows: 3, cols: 3 }) + bldg(k, 190, 236, 110, 140, k.PAL.yellow, { rows: 3, cols: 3 }),
    subj: car(k, 70, 292, k.PAL.red2, .7) + car(k, 236, 292, k.PAL.blue2, .7, true) + noise(k, 116, 250) + flipX(k, 190, noise(k, 190, 250)) + k.text(118, 220, "¡PIii!", 13, k.PAL.red2) + k.text(196, 220, "¡MEC!", 13, k.PAL.red2)
      + pp(k, { x: 150, y: 248, s: .8, hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.purple, bottom: k.PAL.navy, arms: ["head", "head"], mood: "angry" }),
  }),
  ruidoso_2: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall, window: false }) + k.flat(`<rect x="146" y="0" width="10" height="236" fill="${k.PAL.wall3}"/><rect x="156" y="0" width="144" height="236" fill="${k.PAL.wallBlue}"/>`),
    subj: pp(k, { x: 70, y: 236, s: .9, hair: "short", hc: k.PAL.hair.brown, top: k.PAL.teal, bottom: k.PAL.navy, arms: ["head", "head"], mood: "angry" })
      + pp(k, { x: 230, y: 236, s: .8, hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[3], top: k.PAL.red2, bottom: k.PAL.dark, arms: ["out", "out"], mood: "laugh" }) + drum(k, 230, 236) + radio(k, 280, 236)
      + notes(k, 194, 80) + notes(k, 260, 60, k.PAL.red2) + noise(k, 160, 110, 1.2) + flipX(k, 142, noise(k, 142, 150, 1)),
  }),

  // ---------- moderno / antiguo ----------
  moderno_1: (k) => ({
    bg: street(k) + bldg(k, 210, 236, 80, 110, k.PAL.wall2, { rows: 2, cols: 2, roof: "gable" }),
    subj: modernTower(k, 60, 236, 130, 210) + k.R(76, 20, 98, 22, k.PAL.navy, 4) + k.text(125, 36, "HOTEL", 14, k.PAL.white) + sparkle(k, 200, 60, 10, k.PAL.white) + sparkle(k, 40, 100, 7, k.PAL.white),
  }),
  moderno_2: (k) => ({
    bg: k.bg.living() + k.table(196, 196, 90, 34) + phoneOld(k, 241, 196),
    subj: pp(k, { x: 130, y: 236, s: 1, hair: "bald", hc: k.PAL.hair.white, beard: true, glasses: true, top: k.PAL.brown, bottom: k.PAL.dark, arms: ["down", "point"], mood: "laugh" }) + smartphone(k, 200, 124, 1.4) + sparkle(k, 232, 92, 8),
  }),
  antiguo_1: (k) => ({
    bg: sky(k) + `<rect y="236" width="300" height="64" fill="${k.PAL.tan}"/>` + modernTower(k, 220, 236, 70, 180),
    subj: church(k, 110, 246, .9, { old: true, c: k.PAL.wall3, roof: k.PAL.brown }),
  }),
  antiguo_2: (k) => ({
    bg: street(k, { skyline: false }) + bldg(k, 0, 236, 150, 150, k.PAL.wall2, { rows: 3, cols: 4 }) + bldg(k, 156, 236, 144, 130, k.PAL.cream, { rows: 3, cols: 4 }),
    subj: oldCar(k, 140, 290, k.PAL.teal) + pp(k, { x: 252, y: 280, s: .78, hair: "short", hc: k.PAL.hair.gray, must: true, top: k.PAL.blue, bottom: k.PAL.dark, arms: ["down", "point"] }),
  }),

  // ---------- famoso ----------
  famoso_1: (k) => ({
    bg: street(k, { skyline: false }) + k.R(70, 20, 160, 216, k.PAL.wall2, 2) + k.R(100, 30, 100, 26, k.PAL.redD, 4) + k.text(150, 49, "HOTEL", 16, k.PAL.gold) + k.R(124, 150, 52, 86, k.PAL.navy, 2) + k.flat(`<rect x="0" y="236" width="300" height="18" fill="${k.PAL.red2}"/>`),
    subj: pp(k, { x: 150, y: 250, s: .9, hair: "long", hc: k.PAL.hair.blond, top: k.PAL.red2, bottom: k.PAL.red2, dress: true, arms: ["wave", "down"], mood: "laugh" }) + k.R(135, 136, 30, 7, k.PAL.ink, 3)
      + pp(k, { x: 46, y: 296, s: .7, hair: "short", hc: k.PAL.hair.black, top: k.PAL.grayD, bottom: k.PAL.dark, arms: ["front", "front"] }) + camera(k, 46, 230) + flash(k, 70, 210, 16)
      + pp(k, { x: 254, y: 296, s: .7, hair: "short", hc: k.PAL.hair.brown, top: k.PAL.navy, bottom: k.PAL.dark, arms: ["front", "front"] }) + camera(k, 254, 230) + flash(k, 228, 210, 16) + sparkle(k, 196, 120, 9),
  }),
  famoso_2: (k) => ({
    bg: street(k, { skyline: false }) + bldg(k, 0, 236, 40, 200, k.PAL.wall, { rows: 5, cols: 1, door: false }) + bldg(k, 260, 236, 40, 200, k.PAL.wallGreen, { rows: 5, cols: 1, door: false }),
    subj: k.R(40, 40, 220, 196, k.PAL.wall2, 2) + awning(k, 34, 96, 232, k.PAL.red2, k.PAL.gold, 8) + signBoard(k, 150, 50, "★ ★ ★", { w: 120, c: k.PAL.navy, tc: k.PAL.gold, size: 16 })
      + k.R(176, 140, 46, 96, k.PAL.wood, 2) + k.R(54, 140, 104, 70, k.PAL.blueL, 3)
      + [0, 1, 2, 3, 4].map(i => pp(k, { x: 150 - i * 34 + 40, y: 290, s: .56, face: "back", hair: i % 2 ? "long" : "short", hc: k.PAL.hair[["black", "brown", "blond", "red", "black"][i]], top: [k.PAL.teal, k.PAL.orange, k.PAL.purple, k.PAL.gold, k.PAL.blue][i], bottom: k.PAL.navy })).join(""),
  }),

  // ---------- enfrente de / junto a ----------
  enfrente_de_1: (k) => ({
    bg: `<rect width="300" height="300" fill="${k.PAL.grass}"/>`,
    subj: k.R(0, 120, 300, 60, k.PAL.grayD, 0) + k.D(`<path d="M0,150 H300" stroke="${k.PAL.white}" stroke-width="3" stroke-dasharray="16 12"/>`) + k.R(0, 108, 300, 12, k.PAL.grayL, 0) + k.R(0, 180, 300, 12, k.PAL.grayL, 0)
      + k.R(80, 18, 140, 90, k.PAL.white, 3) + k.R(140, 96, 20, 12, k.PAL.blueL, 1) + plus(k, 150, 46, 16, k.PAL.green) + k.text(150, 88, "FARMACIA", 13, k.PAL.leafD)
      + k.R(80, 192, 140, 90, k.PAL.cream, 3) + k.R(140, 192, 20, 12, k.PAL.blueL, 1) + k.text(150, 256, "BANCO", 16, k.PAL.navy) + k.text(150, 236, "€", 22, k.PAL.navy)
      + k.D(`<path d="M244,96 V204 M236,108 l8,-12 l8,12 M236,192 l8,12 l8,-12" stroke="${k.PAL.red2}" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  }),
  enfrente_de_2: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall, window: false }) + k.plant(40, 236, .8),
    subj: window2(k, 60, 30, 180, 170, k.flat(`<rect x="68" y="150" width="164" height="42" fill="${k.PAL.grayD}"/>`) + k.R(90, 70, 120, 80, k.PAL.cream, 2) + awning(k, 86, 76, 128, k.PAL.red2, k.PAL.white, 6) + k.text(122, 130, "CAFÉ", 16, k.PAL.redD) + k.R(170, 118, 22, 32, k.PAL.wood, 1))
      + k.R(54, 196, 192, 12, k.PAL.paper, 3) + k.cup(200, 196, k.PAL.blue2, true) + k.cat(92, 196, .55, k.PAL.dark),
  }),
  junto_a_1: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall2, window: false }) + k.frame(210, 50),
    subj: k.door(80, 236, 76, 160, k.PAL.woodL) + sleepDog(k, 214, 236, k.PAL.tan) + k.R(60, 230, 110, 8, k.PAL.red2, 2),
  }),
  junto_a_2: (k) => ({
    bg: parkBg(k, { trees: false }) + k.tree(40, 210, .5),
    subj: k.tree(190, 250, 1.1) + bike(k, 110, 262, k.PAL.red2),
  }),

  // ---------- ahí / algún ----------
  ahi_1: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 90, 150, k.PAL.wall2, { rows: 3, cols: 2 }),
    subj: pp(k, { x: 90, y: 290, s: .86, hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.teal, bottom: k.PAL.navy, arms: ["down", "point"] }) + busStop(k, 210, 252)
      + k.D(`<path d="M156,190 q20,-20 40,-6" stroke="${k.PAL.navy}" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/>`),
  }),
  ahi_2: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall3, window: false, floor: k.PAL.woodL }) + k.door(220, 236, 64, 150),
    subj: k.L(`M${76 + 21 * .92},${236 - 92 * .92} L136,206`, k.PAL.red2, 11 * .92) + k.C(136, 206, 6, k.PAL.skin[2]) + pp(k, { x: 76, y: 236, s: .92, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[2], top: k.PAL.red2, bottom: k.PAL.navy, arms: ["down"] })
      + k.D(`<ellipse cx="160" cy="262" rx="28" ry="7" fill="none" stroke="${k.PAL.red2}" stroke-width="3" stroke-dasharray="6 4"/><path d="M142,214 L156,248" stroke="${k.PAL.red2}" stroke-width="3" stroke-dasharray="5 4"/><path d="M150,246 l7,6 l2,-9" stroke="${k.PAL.red2}" stroke-width="3" fill="none"/>`)
      + pp(k, { x: 236, y: 290, s: .8, hair: "pony", hc: k.PAL.hair.blond, top: k.PAL.blue2, bottom: k.PAL.dark, arms: ["hold", "hold"] }) + bag(k, 236, 252, k.PAL.tan),
  }),
  algun_1: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 90, 140, k.PAL.wall2, { rows: 3, cols: 2 }) + bldg(k, 210, 236, 90, 150, k.PAL.lilac, { rows: 3, cols: 2 }),
    subj: pp(k, { x: 150, y: 290, s: 1, hair: "short", hc: k.PAL.hair.brown, top: k.PAL.orange, bottom: k.PAL.navy, arms: ["down", "head"], mood: "wow" })
      + k.R(176, 50, 110, 70, k.PAL.white, 12) + k.P(`M190,118 l-14,18 l26,-18Z`, k.PAL.white) + k.text(231, 80, "BANCO", 15, k.PAL.navy) + k.text(231, 106, "€ ?", 20, k.PAL.red2),
  }),
  algun_2: (k) => ({
    bg: k.bg.room({ wall: k.PAL.wall3, window: false }) + signBoard(k, 150, 14, "HOTEL", { w: 90, c: k.PAL.redD, tc: k.PAL.gold }) + k.clock(260, 60, 18) + k.R(20, 50, 60, 70, k.PAL.woodL, 3) + [0, 1, 2].map(i => k.C(34 + i * 16, 70, 4, k.PAL.gold)).join(""),
    subj: pp(k, { x: 210, y: 200, s: .8, hair: "bun", hc: k.PAL.hair.black, top: k.PAL.navy, arms: ["front", "front"] }) + k.R(150, 170, 140, 70, k.PAL.wood, 4) + k.R(150, 166, 140, 10, k.PAL.woodL, 3) + mapPaper(k, 160, 142, 50, 34, false)
      + pp(k, { x: 80, y: 290, s: .9, hair: "short", hc: k.PAL.hair.blond, top: k.PAL.orange, bottom: k.PAL.tan, hat: "sun", arms: ["down", "point"] }) + suitcase(k, 34, 290, k.PAL.teal) + k.text(120, 140, "?", 30, k.PAL.red2),
  }),

  // ---------- ¡cuidado! / ¿por dónde se va? ----------
  cuidado_1: (k) => ({
    bg: street(k) + bldg(k, 0, 236, 120, 150, k.PAL.wall, { rows: 3, cols: 3 }) + bldg(k, 190, 236, 110, 140, k.PAL.yellow, { rows: 3, cols: 3 }),
    subj: pp(k, { x: 70, y: 252, s: .86, hair: "pony", hc: k.PAL.hair.red, top: k.PAL.teal, bottom: k.PAL.navy, arms: ["down", "out"], mood: "wow" })
      + pp(k, { x: 132, y: 270, s: .62, age: "kid", hair: "short", hc: k.PAL.hair.red, top: k.PAL.gold, bottom: k.PAL.blue, arms: ["out", "down"], mood: "wow" })
      + car(k, 240, 296, k.PAL.red2, .9, true) + k.line(`M296,252 h-10 M296,268 h-14`, k.PAL.white, 3) + k.R(18, 40, 64, 64, k.PAL.gold, 8) + k.text(50, 92, "!", 52, k.PAL.redD),
  }),
  cuidado_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + house(k, 170, 216, 110, k.PAL.cream),
    subj: fence(k, 0, 300, 280, 70, k.PAL.paper) + k.R(30, 160, 120, 60, k.PAL.gold, 4) + k.text(90, 184, "¡CUIDADO", 14, k.PAL.redD) + k.text(90, 206, "CON EL PERRO!", 12, k.PAL.redD)
      + dog(k, 220, 292, .75, k.PAL.dark, k.PAL.ink) + k.D(`<path d="M206,224 l6,8 l6,-8Z M222,224 l6,8 l6,-8Z" fill="${k.PAL.white}"/>`) + k.text(270, 170, "¡GUAU!", 14, k.PAL.redD),
  }),
  por_donde_se_va_1: (k) => ({
    bg: street(k) + columnsFront(k, 246, 236, 100, 100, k.PAL.cream, "MUSEO") + bldg(k, 0, 236, 70, 140, k.PAL.wall2, { rows: 3, cols: 2 }),
    subj: pp(k, { x: 90, y: 290, s: .86, hair: "short", hc: k.PAL.hair.blond, top: k.PAL.orange, bottom: k.PAL.tan, hat: "sun", arms: ["down", "hold"], mood: "wow" }) + mapPaper(k, 98, 196, 40, 30, false)
      + pp(k, { x: 178, y: 290, s: .86, hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[2], top: k.PAL.red2, bottom: k.PAL.navy, arms: ["down", "point"] }) + k.text(90, 120, "?", 34, k.PAL.red2),
  }),
  por_donde_se_va_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<path d="M0,300 V220 C100,200 180,230 300,214 V300Z" fill="${k.PAL.tan}"/>`),
    subj: pp(k, { x: 90, y: 290, s: .86, hair: "pony", hc: k.PAL.hair.brown, top: k.PAL.pink, bottom: k.PAL.blue, hat: "sun", arms: ["down", "hold"], mood: "wow" }) + k.R(104, 200, 14, 56, k.PAL.teal, 4) + k.R(104, 214, 14, 6, k.PAL.white, 0)
      + k.text(90, 118, "?", 34, k.PAL.red2) + signPost(k, 200, 286, "PLAYA", "right", k.PAL.blue) + signPost(k, 200, 226, "CENTRO", "left", k.PAL.green),
  }),
};

function PAL_(k) { return k.PAL; }
