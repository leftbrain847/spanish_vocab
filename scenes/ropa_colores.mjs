// Ropa y colores: clothes, colours and dressing verbs.
// Garment helpers draw in local coordinates (centre x, top y) and are placed with translate/scale,
// so every piece of clothing looks the same wherever it appears.
import { PAL } from "../src/kit.mjs";

const SET = {
  snowSky: "#dfe8ef", rainSky: "#b9c3cc", nightRoom: "#26304f",
  hand: { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [6, 112], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70], head: [14, 140] },
};

// ---------- small utilities ----------
const T = (k, x, y, s, inner, rot = 0) => k.g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, inner);
const det = (k, d, fill = "none", stroke = PAL.ink, w = 2, op = 1) => k.D(`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`);
const dots = (k, pts, r, c, op = 1) => k.D(pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${op}"/>`).join(""));
const U = (o) => (o.s || 1) * (o.age === "kid" ? .8 : 1);
const handAt = (o, i) => { const u = U(o), a = (o.arms || ["down", "down"])[i], [ex, ey] = SET.hand[a] || SET.hand.down, sg = i ? 1 : -1; return [o.x + sg * (a === "mouth" || a === "head" ? -ex : ex) * u, o.y - ey * u]; };
const headAt = (o) => { const u = U(o); return [o.x, o.y - 124 * u, (o.age === "kid" ? 25 : 22) * u]; };

// ---------- garments (local coords: x centred, y=0 at top) ----------
const G = {
  shirt: (k, c, collar = PAL.white, btn = PAL.white) => k.P("M-32,0 L-13,-7 H13 L32,0 L58,36 L44,46 L30,30 V100 Q30,104 26,104 H-26 Q-30,104 -30,100 V30 L-44,46 L-58,36Z", c)
    + k.D(`<path d="M-13,-7 L0,8 L-5,17 L-18,-1Z M13,-7 L0,8 L5,17 L18,-1Z" fill="${collar}" stroke="#0003" stroke-width="1"/>`)
    + det(k, "M0,10 V102", "none", "#0003", 2) + dots(k, [[0, 28], [0, 48], [0, 68], [0, 88]], 2.8, btn) + det(k, "M10,30 h14 v14 h-14z", "none", "#0003", 1.6),
  tee: (k, c) => k.P("M-30,-2 Q0,12 30,-2 L58,22 L46,44 L32,34 V100 Q32,104 28,104 H-28 Q-32,104 -32,100 V34 L-46,44 L-58,22Z", c)
    + det(k, "M-15,0 Q0,12 15,0", "none", "#0004", 3) + det(k, "M-40,32 L-32,26 M40,32 L32,26", "none", "#0003", 2),
  stripes: (k, ys, c, x0 = -31, x1 = 31) => k.D(ys.map(y => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="8" fill="${c}"/>`).join("")),
  pants: (k, c) => k.P("M-32,0 H32 L36,112 H6 L0,34 L-6,112 H-36Z", c)
    + k.D(`<rect x="-32" y="0" width="64" height="9" fill="#0002"/>`) + det(k, "M0,9 V32 M-30,12 Q-20,22 -14,10 M30,12 Q20,22 14,10", "none", "#0003", 2) + det(k, "M-20,40 L-21,108 M20,40 L21,108", "none", "#0002", 1.6),
  skirt: (k, c) => k.P("M-26,0 H26 L50,70 Q0,78 -50,70Z", c) + k.D(`<rect x="-26" y="0" width="52" height="8" fill="#0002"/>`) + det(k, "M-12,10 L-22,72 M0,10 V74 M12,10 L22,72", "none", "#0002", 2),
  dress: (k, c, band = "#0002") => k.L("M-15,2 L-12,-16 M15,2 L12,-16", c, 5) + k.P("M-21,0 Q0,10 21,0 L23,44 L58,118 Q0,128 -58,118 L-23,44Z", c)
    + k.D(`<path d="M-23,40 H23 V48 H-23Z" fill="${band}"/>`) + det(k, "M-14,54 L-30,116 M0,54 V122 M14,54 L30,116", "none", "#0002", 2),
  coat: (k, c, btn = PAL.brownD) => k.P("M-34,0 L-14,-8 H14 L34,0 L56,100 L42,104 L32,44 V136 Q32,140 28,140 H-28 Q-32,140 -32,136 V44 L-42,104 L-56,100Z", c)
    + k.D(`<path d="M-14,-8 L0,30 L-6,40 L-20,2Z M14,-8 L0,30 L6,40 L20,2Z" fill="#0002"/>`) + det(k, "M0,30 V138", "none", "#0003", 2) + dots(k, [[-8, 56], [-8, 80], [-8, 104], [8, 56], [8, 80], [8, 104]], 3.4, btn)
    + det(k, "M-26,92 h14 M12,92 h14", "none", "#0004", 2.4),
  jacket: (k, c, pocket = true) => k.P("M-34,0 L-14,-8 H14 L34,0 L56,82 L42,86 L32,40 V96 Q32,100 28,100 H-28 Q-32,100 -32,96 V40 L-42,86 L-56,82Z", c)
    + k.D(`<path d="M-14,-8 L-4,10 L-20,6Z M14,-8 L4,10 L20,6Z" fill="#0002"/><rect x="-32" y="88" width="64" height="10" fill="#0002"/>`) + det(k, "M0,6 V98", "none", PAL.grayL, 2.6)
    + (pocket ? det(k, "M-26,62 h16 v16 h-16z M10,62 h16 v16 h-16z", "#0001", "#0004", 2) : ""),
  hat: (k, c, band = PAL.ink) => k.E(0, 0, 58, 13, c) + k.P("M-30,2 Q-34,-46 0,-48 Q34,-46 30,2Z", c) + k.D(`<path d="M-31,-14 Q0,-8 31,-14 L30,-4 Q0,2 -30,-4Z" fill="${band}"/>`),
  cap: (k, c, back = false) => k.P(back ? "M-24,-6 Q-56,-10 -60,0 Q-40,4 -24,2Z" : "M24,-6 Q56,-10 60,0 Q40,4 24,2Z", c) + k.P("M-30,0 A30,30 0 0 1 30,0Z", c) + k.D(`<circle cx="0" cy="-30" r="3.5" fill="#0003"/><path d="M0,-30 V0 M-16,-25 Q-8,-12 -10,0 M16,-25 Q8,-12 10,0" fill="none" stroke="#0002" stroke-width="1.6"/>`),
  bag: (k, c, strap = PAL.brownD) => k.L("M-22,-48 Q0,-90 22,-48", strap, 6) + k.R(-38, -52, 76, 52, c, 10) + k.D(`<path d="M-38,-44 Q-38,-52 -30,-52 H30 Q38,-52 38,-44 V-30 L0,-20 L-38,-30Z" fill="#0002"/><circle cx="0" cy="-22" r="5" fill="${PAL.gold}"/>`),
  sock: (k, c, cuff = PAL.white) => k.P("M-12,0 H12 V54 Q12,60 22,62 H34 Q46,64 46,75 Q46,86 33,86 H4 Q-12,86 -12,70Z", c)
    + k.D(`<rect x="-12" y="0" width="24" height="10" fill="${cuff}"/><path d="M30,63 Q46,64 46,75 Q46,86 33,86 Q38,74 30,63Z" fill="${cuff}" opacity=".9"/>`),
  scarf: (k, c, stripe = PAL.white) => k.P("M-70,-10 Q0,-24 70,-10 V10 Q0,-4 -70,10Z", c) + k.D(`<path d="M-40,-17 V3 M-16,-21 V0 M16,-21 V0 M40,-17 V3" stroke="${stripe}" stroke-width="7" opacity=".85"/>`)
    + det(k, "M-70,-8 l-10,-4 M-70,-2 l-12,0 M-70,4 l-10,4 M70,-8 l10,-4 M70,-2 l12,0 M70,4 l10,4", "none", c, 3),
  glove: (k, c) => k.R(-18, -50, 36, 44, c, 10) + [0, 1, 2, 3].map(i => k.R(-18 + i * 9.5, -78 + Math.abs(i - 1.5) * 4, 8.5, 34, c, 4)).join("") + k.E(-23, -26, 7, 15, c, -35) + k.R(-17, -10, 34, 12, c, 3) + k.D(`<rect x="-17" y="-10" width="34" height="12" fill="#0002"/>`),
  belt: (k, c, len = 160) => k.R(-len / 2, -7, len, 14, c, 6) + k.R(-34, -14, 28, 28, PAL.gold, 5) + k.D(`<rect x="-28" y="-8" width="16" height="16" rx="2" fill="${c}"/><path d="M-20,0 H-4" stroke="${PAL.grayL}" stroke-width="3"/>` + [20, 34, 48].map(x => `<circle cx="${x}" cy="0" r="2.4" fill="#0006"/>`).join("")),
  tie: (k, c, stripe = PAL.gold) => k.P("M-10,0 H10 L6,14 H-6Z", c) + k.P("M-6,14 H6 L15,82 L0,98 L-15,82Z", c) + k.D(`<path d="M-7,28 L8,20 M-9,46 L11,36 M-12,64 L13,54 M-13,82 L10,74" stroke="${stripe}" stroke-width="3.5"/>`),
  shoe: (k, c, sole = PAL.ink, lace = PAL.white) => k.P("M-36,0 Q-38,-16 -22,-20 L-6,-24 L4,-38 H30 Q35,-20 34,0Z", c) + k.R(-38, -6, 74, 8, sole, 3) + det(k, "M-4,-26 l8,4 M0,-31 l8,4 M4,-36 l8,4", "none", lace, 2.4),
  boot: (k, c, sole = PAL.brownD) => k.P("M-36,0 Q-38,-16 -22,-20 L-2,-24 V-80 H30 Q32,-40 34,0Z", c) + k.R(-38, -6, 74, 8, sole, 3) + k.D(`<rect x="-4" y="-82" width="36" height="10" rx="3" fill="#0002"/>`) + det(k, "M2,-60 h22 M2,-46 h22 M2,-32 h20", "none", "#0003", 2),
  slipper: (k, c) => k.E(0, -10, 40, 14, c) + k.E(-10, -18, 26, 13, c) + dots(k, [[-22, -24], [-8, -28], [4, -22], [-16, -14]], 3, PAL.white, .7),
};
const place = (k, kind, x, y, s, ...a) => T(k, x, y, s, G[kind](k, ...a));
const pair = (k, kind, x, y, s, gap, ...a) => place(k, kind, x - gap / 2, y, s, ...a) + place(k, kind, x + gap / 2, y, s, ...a);

// ---------- props ----------
const hanger = (k, x, y, s = 1) => T(k, x, y, s, k.L("M0,-14 Q0,-24 7,-24 Q13,-24 12,-18", PAL.grayD, 3) + k.L("M0,-14 L-34,2 H34Z", PAL.woodL, 4));
const hung = (k, kind, x, y, s, ...a) => hanger(k, x, y, s) + place(k, kind, x, y + 4 * s, s, ...a);
const rail = (k, x, y, w) => k.R(x, y - 3, w, 6, PAL.grayD, 3);
const wardrobe = (k, x, y, w, hh) => k.R(x - 10, y, w + 20, hh, PAL.wood, 6) + k.flat(`<rect x="${x}" y="${y + 10}" width="${w}" height="${hh - 20}" fill="#5a3d2b"/>`)
  + k.R(x - 46, y + 4, 36, hh - 8, PAL.woodL, 4) + k.R(x + w + 10, y + 4, 36, hh - 8, PAL.woodL, 4) + k.D(`<circle cx="${x - 16}" cy="${y + hh / 2}" r="3" fill="${PAL.gold}"/><circle cx="${x + w + 16}" cy="${y + hh / 2}" r="3" fill="${PAL.gold}"/>`);
const mirror = (k, x, y, w = 70, hh = 130) => k.R(x - 6, y - 6, w + 12, hh + 12, PAL.woodL, 30) + k.flat(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="26" fill="${PAL.blueL}"/><path d="M${x + 14},${y + 30} l18,-18 M${x + 14},${y + 50} l30,-30" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>`);
const flower = (k, x, y, c = PAL.pink, s = 1) => k.L(`M${x},${y} V${y - 30 * s}`, PAL.leafD, 3 * s) + k.E(x + 6 * s, y - 12 * s, 7 * s, 3.5 * s, PAL.leaf, -30) + [0, 72, 144, 216, 288].map(a => { const r = a * Math.PI / 180; return k.C(x + Math.cos(r) * 7 * s, y - 30 * s + Math.sin(r) * 7 * s, 6 * s, c); }).join("") + k.C(x, y - 30 * s, 4.5 * s, PAL.gold);
const flowerPrint = (k, x, y, c = PAL.white, r = 4) => k.D([0, 72, 144, 216, 288].map(a => { const q = a * Math.PI / 180; return `<circle cx="${x + Math.cos(q) * r}" cy="${y + Math.sin(q) * r}" r="${r * .8}" fill="${c}"/>`; }).join("") + `<circle cx="${x}" cy="${y}" r="${r * .6}" fill="${PAL.gold}"/>`);
const star = (k, x, y, r, c = PAL.gold, det_ = true) => { const p = [...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return `${(x + Math.cos(a) * q).toFixed(1)},${(y + Math.sin(a) * q).toFixed(1)}`; }).join(" L"); return det_ ? k.D(`<path d="M${p}Z" fill="${c}"/>`) : k.P(`M${p}Z`, c); };
const sparkle = (k, x, y, r = 8, c = PAL.gold) => k.D(`<path d="M${x},${y - r} Q${x + r * .2},${y - r * .2} ${x + r},${y} Q${x + r * .2},${y + r * .2} ${x},${y + r} Q${x - r * .2},${y + r * .2} ${x - r},${y} Q${x - r * .2},${y - r * .2} ${x},${y - r}Z" fill="${c}"/>`);
const tag = (k, x, y, txt, c = PAL.paper) => k.line(`M${x},${y - 30} V${y - 14}`, PAL.ink, 1.4) + k.R(x - 20, y - 14, 40, 22, c, 4) + k.text(x, y + 3, txt, 12, PAL.ink, 800);
const keys = (k, x, y, s = 1) => T(k, x, y, s, k.L("M0,0 A9,9 0 1 1 0.1,0", PAL.grayD, 3) + k.C(-4, 16, 6, PAL.gold) + k.R(-6, 20, 4, 24, PAL.gold, 1) + k.R(-2, 36, 6, 3, PAL.gold, 1) + k.C(10, 14, 6, PAL.grayL) + k.R(8, 18, 4, 22, PAL.grayL, 1) + k.R(12, 32, 5, 3, PAL.grayL, 1));
const snowman = (k, x, y, s = 1) => T(k, x, y, s, k.C(0, -30, 32, PAL.white) + k.C(0, -82, 24, PAL.white) + k.C(0, -120, 17, PAL.white) + k.P("M0,-118 l20,4 l-20,4Z", PAL.orange) + dots(k, [[-6, -124], [6, -124], [0, -92], [0, -80], [0, -68]], 2.6, PAL.ink) + k.L("M-22,-86 L-50,-104 M22,-86 L50,-104", PAL.trunk, 3) + k.R(-14, -152, 28, 22, PAL.dark, 2) + k.R(-20, -134, 40, 5, PAL.dark, 2));
const umbrella = (k, x, y, c = PAL.red2, s = 1) => T(k, x, y, s, k.P("M-56,0 Q-54,-50 0,-54 Q54,-50 56,0 Q47,-8 37,0 Q28,-8 19,0 Q10,-8 0,0 Q-10,-8 -19,0 Q-28,-8 -37,0 Q-47,-8 -56,0Z", c) + k.L("M0,-54 V70 q0,10 -10,10 q-8,0 -8,-8", PAL.ink, 3.5) + det(k, "M0,-54 Q-12,-30 -19,0 M0,-54 Q12,-30 19,0", "none", "#0003", 2));
const cloud = (k, x, y, s = 1, c = PAL.grayD) => T(k, x, y, s, k.E(0, 0, 50, 20, c) + k.C(-20, -12, 22, c) + k.C(12, -18, 26, c) + k.C(36, -4, 16, c));
const snowFlakes = (k) => dots(k, [[20, 30], [60, 70], [110, 24], [150, 60], [200, 30], [250, 90], [280, 40], [40, 130], [90, 110], [230, 140], [170, 120], [130, 160], [270, 180], [16, 190], [60, 170]], 3, PAL.white, .95);
const rainLines = (k) => k.D([...Array(26)].map((_, i) => { const x = (i * 37) % 300, y = 20 + (i * 53) % 200; return `<path d="M${x},${y} l-6,14" stroke="${PAL.blue2}" stroke-width="2.4" stroke-linecap="round"/>`; }).join(""));
const ironingBoard = (k, x, y, w = 170) => k.L(`M${x - w * .3},${y} L${x + w * .25},${y - 86} M${x + w * .25},${y} L${x - w * .3},${y - 86}`, PAL.grayD, 4) + k.P(`M${x - w / 2},${y - 92} H${x + w * .35} Q${x + w / 2 + 6},${y - 86} ${x + w * .35},${y - 80} H${x - w / 2}Z`, PAL.blueL) + dots(k, [[x - w * .35, y - 86], [x - w * .1, y - 86], [x + w * .15, y - 86]], 2, PAL.white, .8);
const iron = (k, x, y, s = 1) => T(k, x, y, s, k.P("M-28,0 L-24,-14 Q-10,-24 18,-24 Q26,-20 28,0Z", PAL.teal) + k.L("M-12,-22 Q-6,-40 16,-38 Q22,-36 18,-24", PAL.dark, 5) + k.R(-30, -4, 60, 6, PAL.grayL, 3));
const basket = (k, x, y, s = 1) => T(k, x, y, s, k.P("M-46,-44 H46 L38,0 H-38Z", PAL.tan) + det(k, "M-42,-30 H42 M-40,-16 H40 M-20,-44 L-18,0 M0,-44 V0 M20,-44 L18,0", "none", PAL.brown, 2));
const pile = (k, x, y, cols, w = 70) => cols.map((c, i) => k.R(x - w / 2 + (i % 2 ? 4 : 0), y - (i + 1) * 13, w - 4, 12, c, 4) + k.D(`<path d="M${x - w / 2 + 10},${y - i * 13 - 7} h${w - 24}" stroke="#0002" stroke-width="2"/>`)).join("");
const clothesline = (k, x0, x1, y) => k.R(x0 - 4, y - 6, 8, 236 - y + 6, PAL.wood, 2) + k.R(x1 - 4, y - 6, 8, 236 - y + 6, PAL.wood, 2) + k.line(`M${x0},${y} Q${(x0 + x1) / 2},${y + 10} ${x1},${y}`, PAL.paper, 2.4);
const peg = (k, x, y) => k.R(x - 2.5, y - 6, 5, 14, PAL.red, 1);
const dresser = (k, x, y, w = 150, open = true) => k.R(x, y - 110, w, 110, PAL.woodL, 5) + [0, 1, 2].map(i => k.D(`<rect x="${x + 8}" y="${y - 102 + i * 34}" width="${w - 16}" height="28" rx="3" fill="${PAL.woodLL}"/><circle cx="${x + w / 2}" cy="${y - 88 + i * 34}" r="3.5" fill="${PAL.brownD}"/>`)).join("") + k.R(x + 6, y - 6, 10, 8, PAL.wood, 2) + k.R(x + w - 16, y - 6, 10, 8, PAL.wood, 2);
const box = (k, x, y, w, hh, c = PAL.tan) => k.R(x - w / 2, y - hh, w, hh, c, 3) + k.D(`<rect x="${x - w / 2}" y="${y - hh}" width="${w}" height="8" fill="#0002"/>`);
const bowl = (k, x, y, w = 110, c = PAL.blue2) => k.P(`M${x - w / 2},${y - 30} H${x + w / 2} Q${x + w / 2 - 6},${y} ${x},${y} Q${x - w / 2 + 6},${y} ${x - w / 2},${y - 30}Z`, c) + k.D(`<path d="M${x - w / 2 + 8},${y - 20} H${x + w / 2 - 8}" stroke="#fff" stroke-width="3" opacity=".5"/>`);
const grapes = (k, x, y, s = 1, c = PAL.purple) => T(k, x, y, s, k.L("M0,-8 q2,-14 10,-18", PAL.brownD, 4) + k.E(14, -18, 12, 6, PAL.leaf, -20) + [[-18, 6], [0, 6], [18, 6], [-27, 22], [-9, 22], [9, 22], [27, 22], [-18, 38], [0, 38], [18, 38], [-9, 54], [9, 54], [0, 69]].map(([a, b]) => k.C(a, b, 10.5, c)).join("") + dots(k, [[-21, 3], [-3, 3], [15, 3], [-12, 19], [6, 19], [-3, 35]], 2.6, PAL.white, .5));
const bananas = (k, x, y, s = 1) => T(k, x, y, s, [-14, 0, 14].map((d, i) => k.g(`rotate(${d * 1.2})`, k.P("M-46,-26 Q-8,34 50,-12 Q44,-16 40,-12 Q-6,18 -38,-30Z", i === 1 ? PAL.gold : "#f2d36b"))).join("") + k.R(-50, -36, 10, 14, PAL.brownD, 3));
const easelPaper = (k, x, y, w, hh) => k.R(x, y, w, hh, PAL.white, 2);
const rainbow = (k, x, y, R, bands) => bands.map((c, i) => k.P(`M${x - R + i * 14},${y} A${R - i * 14},${R - i * 14} 0 0 1 ${x + R - i * 14},${y} H${x + R - (i + 1) * 14} A${R - (i + 1) * 14},${R - (i + 1) * 14} 0 0 0 ${x - R + (i + 1) * 14},${y}Z`, c)).join("");
const crayon = (k, x, y, c, rot = 0) => T(k, x, y, 1, k.R(-4, -26, 8, 26, c, 1) + k.P("M-4,-26 L0,-36 L4,-26Z", c) + k.D(`<rect x="-4" y="-18" width="8" height="5" fill="#fff" opacity=".6"/>`), rot);
const paintCan = (k, x, y, c) => k.R(x - 16, y - 34, 32, 34, PAL.grayL, 3) + k.R(x - 16, y - 38, 32, 10, c, 3) + k.D(`<rect x="${x - 12}" y="${y - 24}" width="24" height="14" fill="${c}"/>`);
const suitcase = (k, x, y, w = 190) => k.R(x - w / 2, y - 26, w, 26, PAL.teal, 6) + k.P(`M${x - w / 2},${y - 24} L${x - w / 2 + 10},${y - 110} H${x + w / 2 - 10} L${x + w / 2},${y - 24}Z`, PAL.teal) + k.flat(`<path d="M${x - w / 2 + 10},${y - 34} L${x - w / 2 + 18},${y - 100} H${x + w / 2 - 18} L${x + w / 2 - 10},${y - 34}Z" fill="#1f7a70"/>`) + k.R(x - 20, y - 6, 40, 6, PAL.dark, 2);
const shelf = (k, x, y, w) => k.R(x, y, w, 8, PAL.woodL, 2);
const yarn = (k, x, y, c = PAL.red2, r = 14) => k.C(x, y, r, c) + det(k, `M${x - r * .8},${y - r * .3} Q${x},${y - r * .9} ${x + r * .8},${y - r * .2} M${x - r * .8},${y + r * .2} Q${x},${y - r * .4} ${x + r * .9},${y + r * .3} M${x - r * .6},${y + r * .6} Q${x},${y + r * .1} ${x + r * .6},${y + r * .7}`, "none", "#0003", 1.6);
const tableTop = (k, x, y, w) => k.table(x, y, w, 236 - y - 22);
const sweat = (k, x, y) => k.D(`<path d="M${x},${y} q-5,8 0,11 q5,-3 0,-11Z" fill="${PAL.blue2}"/>`);
const shiver = (k, x, y) => det(k, `M${x - 6},${y} l4,-6 l4,6 l4,-6 M${x - 6},${y + 10} l4,-6 l4,6 l4,-6`, "none", PAL.blue2, 2.4);
const qmark = (k, x, y, size = 40, c = PAL.ink) => k.C(x, y - size * .36, size * .5, PAL.white) + k.text(x, y, "?", size, c, 900);
const fence = (k, y = 236) => k.flat([...Array(11)].map((_, i) => `<rect x="${i * 28 + 2}" y="${y - 44}" width="16" height="44" rx="4" fill="${PAL.paper}"/>`).join("") + `<rect x="0" y="${y - 32}" width="300" height="6" fill="${PAL.cream}"/>`);
const butterfly = (k, x, y, c = PAL.purple) => k.E(x - 8, y - 5, 9, 7, c, -30) + k.E(x + 8, y - 5, 9, 7, c, 30) + k.E(x - 6, y + 5, 6, 5, c, 20) + k.E(x + 6, y + 5, 6, 5, c, -20) + k.R(x - 1.5, y - 9, 3, 18, PAL.ink, 1.5);
const bench = (k, x, y, w = 70) => k.R(x - w / 2, y - 48, w, 10, PAL.woodL, 3) + k.R(x - w / 2 + 6, y - 40, 8, 40, PAL.wood, 2) + k.R(x + w / 2 - 14, y - 40, 8, 40, PAL.wood, 2);
const mat = (k, x, y, w = 90, c = PAL.red) => k.flat(`<ellipse cx="${x}" cy="${y + 10}" rx="${w / 2}" ry="9" fill="${c}"/>`);
const hooks = (k, x, y, n, gap = 40) => k.R(x - 10, y - 8, (n - 1) * gap + 20, 12, PAL.woodL, 3) + [...Array(n)].map((_, i) => k.L(`M${x + i * gap},${y} v10 q0,6 6,4`, PAL.grayD, 3)).join("");
const ball = (k, x, y, r, c, lines = PAL.ink) => k.C(x, y, r, c) + det(k, `M${x - r},${y} H${x + r} M${x},${y - r} V${y + r} M${x - r * .7},${y - r * .7} Q${x - r * .2},${y} ${x - r * .7},${y + r * .7} M${x + r * .7},${y - r * .7} Q${x + r * .2},${y} ${x + r * .7},${y + r * .7}`, "none", lines, 2);

const bone = (k, x, y) => k.R(x - 20, y - 5, 40, 10, PAL.white, 5) + [[-20, -5], [-20, 5], [20, -5], [20, 5]].map(([a, b]) => k.C(x + a, y + b, 6, PAL.white)).join("");

// ---------- backgrounds ----------
const BG = {
  snow: (k) => `<rect width="300" height="300" fill="${SET.snowSky}"/>` + k.flat(`<path d="M0,196 C80,180 170,206 300,190 V300 H0Z" fill="${PAL.white}"/><path d="M0,240 C100,228 200,250 300,236 V300 H0Z" fill="#eef3f7"/>`) + k.tree(34, 200, .6) + k.tree(270, 196, .5) + k.flat(`<ellipse cx="34" cy="128" rx="26" ry="10" fill="#fff"/><ellipse cx="270" cy="140" rx="22" ry="8" fill="#fff"/>`) + snowFlakes(k),
  rain: (k) => `<rect width="300" height="300" fill="${SET.rainSky}"/>` + cloud(k, 70, 50, 1, PAL.gray) + cloud(k, 220, 40, .9, PAL.gray) + k.flat(`<rect y="236" width="300" height="64" fill="#8d8f94"/><ellipse cx="70" cy="262" rx="40" ry="8" fill="${PAL.blueL}"/><ellipse cx="236" cy="274" rx="34" ry="7" fill="${PAL.blueL}"/>`) + rainLines(k),
  shop: (k, rack = true) => `<rect width="300" height="300" fill="${PAL.wall3}"/><rect y="236" width="300" height="64" fill="${PAL.tile}"/>` + (rack ? rail(k, 14, 44, 272) + [[34, PAL.red2], [74, PAL.teal], [114, PAL.gold], [186, PAL.lilac], [226, PAL.blue2], [266, PAL.orange]].map(([x, c], i) => hung(k, i % 2 ? "tee" : "shirt", x, 52, .42, c)).join("") : ""),
  hall: (k, door = true) => k.bg.room({ wall: PAL.wall, window: false }) + (door ? k.door(200, 236, 76, 150, PAL.woodL) : "") + mat(k, 238, 236, 100),
  office: (k) => `<rect width="300" height="300" fill="${PAL.wallBlue}"/><rect y="236" width="300" height="64" fill="${PAL.grayD}"/>` + k.window(200, 30, 76, 70) + k.R(24, 40, 60, 46, PAL.paper, 3) + k.D(`<path d="M34,76 L46,62 L56,70 L74,50" stroke="${PAL.teal}" stroke-width="3" fill="none"/><path d="M34,50 h20" stroke="${PAL.grayD}" stroke-width="3"/>`) + k.plant(268, 236, .8),
  nightRoom: (k) => k.bg.room({ wall: PAL.blue, floor: PAL.navy, window: false }) + k.window(206, 36, 70, 60, SET.nightRoom) + k.flat(`<circle cx="254" cy="56" r="9" fill="#f4f1de"/><circle cx="222" cy="80" r="1.8" fill="#fff"/><circle cx="232" cy="52" r="1.5" fill="#fff"/>`),
  sunny: (k) => k.bg.outdoor({ sun: false }) + k.C(250, 50, 34, PAL.gold) + k.D([...Array(10)].map((_, i) => { const a = i * Math.PI / 5; return `<path d="M${250 + Math.cos(a) * 42},${50 + Math.sin(a) * 42} L${250 + Math.cos(a) * 54},${50 + Math.sin(a) * 54}" stroke="${PAL.gold}" stroke-width="4" stroke-linecap="round"/>`; }).join("")),
  sea: (k) => `<rect width="300" height="300" fill="${PAL.sky}"/>` + k.C(246, 56, 22, PAL.sun) + k.flat(`<path d="M0,228 C100,220 200,236 300,224 V300 H0Z" fill="#f0d9a8"/>`),
};

// ---------- dressed person: k.person plus clothing overlays ----------
// wear: { shirt, tee, coat, jacket, skirt, dress, hat, cap, scarf, scarfLong, tie, tieBig, belt, gloves, boots, pj, stripes, bag, bigShoes, socks, barefoot, longPants, veil, bouquet }
const dp = (k, o) => {
  const w = o.wear || {}, u = U(o), { x, y } = o, skin = o.skin || PAL.skin[0];
  const [hx, hy, r] = headAt(o);
  let pre = "", g = "";
  const po = { ...o };
  if (w.coat) po.top = w.coat; if (w.jacket) po.top = w.jacket; if (w.shirt) po.top = w.shirt; if (w.tee) po.top = w.tee; if (w.pj) { po.top = w.pj; po.bottom = w.pj; }
  if (w.dress) { po.top = w.dress; po.dress = true; po.bottom = o.bottom || skin; }
  if (w.skirt) po.bottom = o.bottom || skin;
  if (w.socks) po.shoes = w.socks; if (w.barefoot) po.shoes = skin;
  if (w.veil) pre += k.P(`M${hx - r * 1.1},${hy - r * .6} Q${hx},${hy - r * 1.6} ${hx + r * 1.1},${hy - r * .6} L${hx + r * 1.7},${y - 70 * u} H${hx - r * 1.7}Z`, PAL.cream);
  g += pre + k.person(po);
  if (w.coat) g += k.P(`M${x - 24 * u},${y - 48 * u} H${x + 24 * u} L${x + 30 * u},${y - 18 * u} H${x - 30 * u}Z`, w.coat) + k.D(`<path d="M${x - 10 * u},${y - 100 * u} L${x},${y - 76 * u} L${x + 10 * u},${y - 100 * u}" fill="none" stroke="#0003" stroke-width="${3 * u}"/><path d="M${x},${y - 76 * u} V${y - 18 * u}" stroke="#0003" stroke-width="${2 * u}"/>`) + dots(k, [[x - 6 * u, y - 68 * u], [x - 6 * u, y - 52 * u], [x - 6 * u, y - 36 * u]], 2.8 * u, PAL.brownD);
  if (w.jacket) g += k.D(`<path d="M${x},${y - 98 * u} V${y - 44 * u}" stroke="${PAL.grayL}" stroke-width="${2.4 * u}"/><path d="M${x - 12 * u},${y - 100 * u} L${x - 4 * u},${y - 88 * u} L${x - 18 * u},${y - 90 * u}Z M${x + 12 * u},${y - 100 * u} L${x + 4 * u},${y - 88 * u} L${x + 18 * u},${y - 90 * u}Z" fill="#0002"/><rect x="${x - 23 * u}" y="${y - 52 * u}" width="${46 * u}" height="${8 * u}" fill="#0002"/>`);
  if (w.shirt) g += k.D(`<path d="M${x - 11 * u},${y - 101 * u} L${x},${y - 90 * u} L${x - 4 * u},${y - 84 * u} L${x - 14 * u},${y - 96 * u}Z M${x + 11 * u},${y - 101 * u} L${x},${y - 90 * u} L${x + 4 * u},${y - 84 * u} L${x + 14 * u},${y - 96 * u}Z" fill="${w.collar || PAL.white}" stroke="#0004" stroke-width="1"/><path d="M${x},${y - 88 * u} V${y - 46 * u}" stroke="#0003" stroke-width="${1.6 * u}"/>`) + dots(k, [[x, y - 80 * u], [x, y - 68 * u], [x, y - 56 * u]], 2 * u, w.btn || PAL.grayD);
  if (w.tee) g += k.D(`<path d="M${x - 10 * u},${y - 100 * u} Q${x},${y - 90 * u} ${x + 10 * u},${y - 100 * u}" fill="none" stroke="#0004" stroke-width="${2.6 * u}"/>`);
  if (w.stripes) g += k.D([0, 1, 2, 3].map(i => `<rect x="${x - 21 * u}" y="${y - (90 - i * 12) * u}" width="${42 * u}" height="${5.5 * u}" fill="${w.stripes}"/>`).join(""));
  if (w.dog) g += T(k, x, y - 56 * u, .26 * u, k.C(0, -96, 30, PAL.brown) + k.E(-28, -96, 11, 22, PAL.brownD, 15) + k.E(28, -96, 11, 22, PAL.brownD, -15) + k.E(0, -80, 16, 12, PAL.tan) + k.C(0, -88, 6, PAL.ink)) + dots(k, [[x - 3 * u, y - 82.5 * u], [x + 3 * u, y - 82.5 * u]], 1.1 * u, PAL.ink);
  if (w.pj) g += (w.pjStars ? [[-12, -88], [10, -76], [-6, -60], [12, -56], [-10, -36], [9, -20], [-9, -12]].map(([a, b]) => star(k, x + a * u, y + b * u, 5.5 * u, PAL.gold)).join("") : dots(k, [[-12, -88], [10, -80], [-4, -66], [12, -58], [-12, -52], [-9, -30], [9, -36], [-8, -14], [10, -12]], 2.6 * u, PAL.white, .8));
  if (w.skirt) g += k.P(`M${x - 24 * u},${y - 54 * u} H${x + 24 * u} L${x + 38 * u},${y - (w.longSkirt ? 8 : 24) * u} Q${x},${y - (w.longSkirt ? 2 : 18) * u} ${x - 38 * u},${y - (w.longSkirt ? 8 : 24) * u}Z`, w.skirt) + det(k, `M${x - 8 * u},${y - 46 * u} L${x - 16 * u},${y - 22 * u} M${x + 8 * u},${y - 46 * u} L${x + 16 * u},${y - 22 * u}`, "none", "#0002", 2 * u);
  if (w.belt) g += k.R(x - 23 * u, y - 54 * u, 46 * u, 8 * u, w.belt, 2) + k.R(x - 7 * u, y - 57 * u, 14 * u, 14 * u, PAL.gold, 3 * u) + k.D(`<rect x="${x - 3.5 * u}" y="${y - 53.5 * u}" width="${7 * u}" height="${7 * u}" fill="${w.belt}"/>`);
  if (w.tie) { const L = w.tieBig ? 92 : 40, W = w.tieBig ? 13 : 7; g += k.P(`M${x - 6 * u},${y - 100 * u} H${x + 6 * u} L${x + 4 * u},${y - 92 * u} H${x - 4 * u}Z`, w.tie) + k.P(`M${x - 4 * u},${y - 92 * u} H${x + 4 * u} L${x + W * u},${y - (92 - L) * u} L${x},${y - (92 - L - 10) * u} L${x - W * u},${y - (92 - L) * u}Z`, w.tie) + k.D(`<path d="M${x - 3 * u},${y - 82 * u} L${x + 4 * u},${y - 86 * u} M${x - 5 * u},${y - 70 * u} L${x + 6 * u},${y - 75 * u}` + (w.tieBig ? ` M${x - 8 * u},${y - 54 * u} L${x + 9 * u},${y - 60 * u} M${x - 10 * u},${y - 36 * u} L${x + 11 * u},${y - 44 * u} M${x - 11 * u},${y - 18 * u} L${x + 11 * u},${y - 26 * u}` : "") + `" stroke="${PAL.gold}" stroke-width="${2.6 * u}"/>`); }
  if (w.scarf) g += k.R(x - 19 * u, y - 108 * u, 38 * u, 13 * u, w.scarf, 6 * u) + k.P(`M${x + 6 * u},${y - 100 * u} h${12 * u} L${x + 16 * u},${y - (w.scarfLong ? 2 : 60) * u} h${-12 * u}Z`, w.scarf) + k.D(`<path d="M${x + 5 * u},${y - (w.scarfLong ? 30 : 74) * u} h${12 * u} M${x + 5 * u},${y - (w.scarfLong ? 60 : 66) * u} h${12 * u}` + (w.scarfLong ? ` M${x + 5 * u},${y - 90 * u} h${12 * u}` : "") + `" stroke="${w.scarfStripe || PAL.white}" stroke-width="${4 * u}"/>`) + det(k, `M${x + 6 * u},${y - (w.scarfLong ? 2 : 60) * u} v${5 * u} M${x + 11 * u},${y - (w.scarfLong ? 2 : 60) * u} v${5 * u} M${x + 16 * u},${y - (w.scarfLong ? 2 : 60) * u} v${5 * u}`, "none", w.scarf, 2.4 * u);
  if (w.boots) [-1, 1].forEach(sg => { g += k.R(x + (sg < 0 ? -17 : 1) * u, y - 30 * u, 16 * u, 28 * u, w.boots, 3) + k.E(x + sg * 11 * u, y - 3 * u, 12 * u, 6 * u, w.boots); });
  if (w.bigShoes) { const b = w.bigShoes * u; g += k.g(`translate(${x - 20 * u} ${y + 2}) scale(${b})`, G.shoe(k, w.shoeC || PAL.ink)) + k.g(`translate(${x + 20 * u} ${y + 2}) scale(${-b} ${b})`, G.shoe(k, w.shoeC || PAL.ink)); }
  if (w.longPants) [-1, 1].forEach(sg => { const fx = x + sg * 12 * u; g += k.P(`M${fx - 8 * u},${y - 22 * u} h${16 * u} q${12 * u},${10 * u} ${18 * u},${24 * u} q${-26 * u},${6 * u} ${-52 * u},0 q${6 * u},${-14 * u} ${18 * u},${-24 * u}Z`, o.bottom) + det(k, `M${fx - 14 * u},${y - 6 * u} q${8 * u},${-5 * u} ${16 * u},0 M${fx - 4 * u},${y - 14 * u} q${8 * u},${-5 * u} ${14 * u},${2 * u}`, "none", "#0003", 2); });
  if (w.gloves) [0, 1].forEach(i => { const [gx, gy] = handAt(o, i); g += T(k, gx, gy + 12 * u, .42 * u, G.glove(k, w.gloves), i ? 20 : -20); });
  if (w.hat) g += T(k, hx, hy - r * (.2 + .45 * (w.hatScale || 1)), r / 30 * (w.hatScale || 1), G.hat(k, w.hat, w.hatBand || PAL.ink) + (w.hatFlowers ? flowerPrint(k, -16, -10, PAL.pink, 5) + flowerPrint(k, 2, -12, PAL.white, 5) + flowerPrint(k, 18, -10, PAL.gold, 5) : ""));
  if (w.cap) g += T(k, hx, hy - r * .3, r / 30 * 1.05, G.cap(k, w.cap));
  if (w.bag) { const [bx, by] = handAt(o, w.bagHand ?? 1); g += place(k, "bag", bx, by + 60 * (w.bagScale || .6) * u + 4, (w.bagScale || .6) * u, w.bag); }
  if (w.bouquet) { const [bx, by] = [o.x, o.y - 80 * u]; g += k.P(`M${bx - 8 * u},${by} L${bx},${by + 26 * u} L${bx + 8 * u},${by}Z`, PAL.leaf) + [[-10, -4, PAL.rose], [0, -10, PAL.white], [10, -4, PAL.pink], [-4, 2, PAL.gold], [6, 2, PAL.rose]].map(([a, b, c]) => k.C(bx + a * u, by + b * u, 6.5 * u, c)).join(""); }
  return g;
};
const P = (k, o) => dp(k, { mood: "happy", ...o });

// ---------- scenes ----------
export default {
  // la ropa
  ropa_1: (k) => ({ bg: k.bg.bedroom({ window: false }) + k.lamp(262, 236), subj: suitcase(k, 150, 236, 200) + k.R(66, 190, 168, 22, PAL.dark, 6)
    + place(k, "tee", 96, 166, .5, PAL.red2) + T(k, 150, 172, .55, G.pants(k, PAL.blue), -80) + place(k, "shirt", 206, 164, .5, PAL.gold) + T(k, 128, 196, .42, G.sock(k, PAL.lilac), -60) + T(k, 182, 182, .42, G.skirt(k, PAL.pink), 10) }),
  ropa_2: (k) => ({ bg: k.bg.bedroom(), subj: k.bed(50, 236, 210, PAL.purple) + place(k, "tee", 104, 128, .62, PAL.red2) + T(k, 172, 118, .55, G.pants(k, PAL.blue), 70) + T(k, 214, 142, .5, G.skirt(k, PAL.gold), -20) + place(k, "shirt", 148, 140, .5, PAL.teal) + T(k, 236, 116, .4, G.sock(k, PAL.pink), 40) + T(k, 80, 160, .38, G.sock(k, PAL.orange), -30) }),
  // el color
  color_1: (k) => ({ bg: k.bg.outdoor({ sun: false, trees: false }), subj: rainbow(k, 150, 206, 140, [PAL.red2, PAL.orange, PAL.gold, PAL.leaf, PAL.blue2, PAL.purple]) + P(k, { x: 150, y: 250, age: "kid", top: PAL.teal, arms: ["down", "point"], hair: "curly", hc: PAL.hair.black, skin: PAL.skin[3] }) }),
  color_2: (k) => ({ bg: k.bg.classroom() + k.flat([PAL.red2, PAL.gold, PAL.blue2].map((c, i) => `<circle cx="${70 + i * 40}" cy="${70 + (i % 2) * 20}" r="12" fill="${c}"/>`).join("")),
    subj: P(k, { x: 150, y: 236, age: "kid", top: PAL.gold, arms: ["front", "front"], mood: "laugh", hair: "short", hc: PAL.hair.red }) + tableTop(k, 40, 176, 220) + k.R(90, 164, 120, 16, PAL.white, 2) + det(k, "M100,172 q10,-8 20,0 t20,0", "none", PAL.red2, 4) + det(k, "M146,170 q10,6 20,0 t20,0", "none", PAL.blue2, 4) + det(k, "M180,168 l10,6", "none", PAL.leaf, 4)
      + [PAL.red2, PAL.orange, PAL.gold, PAL.leaf, PAL.blue2, PAL.purple].map((c, i) => crayon(k, 58 + i * 12, 176, c, -70 + i * 4)).join("") }),
  // la camisa
  camisa_1: (k) => ({ bg: k.bg.living({ wall: PAL.wall2 }), subj: P(k, { x: 130, y: 236, s: 1.1, wear: { shirt: PAL.white, collar: PAL.white }, bottom: PAL.navy, beard: true, hc: PAL.hair.black, skin: PAL.skin[2] }) + P(k, { x: 222, y: 236, age: "kid", top: PAL.gold, arms: ["point", "down"], hc: PAL.hair.black, skin: PAL.skin[2] }) }),
  camisa_2: (k) => ({ bg: k.bg.bedroom() + k.plant(262, 236, .9), subj: k.chair(110, 236, PAL.woodL) + place(k, "shirt", 138, 110, .82, PAL.blue2) }),
  // la camiseta
  camiseta_1: (k) => ({ bg: k.bg.park(), subj: P(k, { x: 140, y: 236, age: "kid", s: 1.2, wear: { tee: PAL.red2 }, bottom: PAL.blue, arms: ["down", "wave"], hair: "kid", hc: PAL.hair.brown }) + k.ball(212, 222, 16, PAL.white) }),
  camiseta_2: (k) => ({ bg: k.bg.bedroom({ window: false }) + k.R(40, 50, 220, 8, PAL.wood, 3), subj: hanger(k, 150, 70, 1.5) + place(k, "tee", 150, 76, 1.5, PAL.gold) + T(k, 150, 216, .55, k.C(0, -96, 30, PAL.brown) + k.E(-28, -96, 11, 22, PAL.brownD, 15) + k.E(28, -96, 11, 22, PAL.brownD, -15) + k.E(0, -80, 16, 12, PAL.tan) + k.C(0, -88, 6, PAL.ink) + dots(k, [[-12, -102], [12, -102]], 3.4, PAL.ink)) }),
  // los pantalones
  pantalones_1: (k) => ({ bg: k.bg.room({ frame: true }) + mirror(k, 226, 96), subj: P(k, { x: 140, y: 236, s: 1.1, top: PAL.gold, bottom: PAL.blue, arms: ["out", "out"], mood: "wow", hair: "long", hc: PAL.hair.blond, wear: { longPants: true } }) }),
  pantalones_2: (k) => ({ bg: k.bg.park(), subj: bench(k, 220, 236, 80) + P(k, { x: 130, y: 236, s: 1.1, top: PAL.cream, bottom: PAL.brown, hair: "bald", hc: PAL.hair.gray, must: true, glasses: true, arms: ["down", "hold"] }) + k.L("M171,154 V236", PAL.brownD, 5) + k.L("M171,156 q0,-12 -12,-12", PAL.brownD, 5) }),
  // la falda
  falda_1: (k) => ({ bg: k.bg.street(), subj: P(k, { x: 150, y: 236, s: 1.15, age: "kid", top: PAL.white, wear: { skirt: PAL.leaf }, hair: "pony", hc: PAL.hair.black, skin: PAL.skin[1], arms: ["hip", "wave"], shoes: PAL.red2 }) }),
  falda_2: (k) => ({ bg: BG.shop(k, false) + k.R(0, 236, 300, 1, PAL.tile) + mirror(k, 236, 90, 50, 120), subj: rail(k, 40, 60, 160) + hanger(k, 120, 70, 1.6) + place(k, "skirt", 120, 78, 1.6, PAL.blue2) + [[96, 104], [130, 96], [114, 134], [146, 128], [86, 150], [160, 160], [126, 176], [98, 186], [150, 190]].map(([a, b], i) => flowerPrint(k, a, b, [PAL.white, PAL.gold, PAL.rose][i % 3], 5)).join("") }),
  // el vestido
  vestido_1: (k) => ({ bg: k.bg.outdoor() + k.flat(`<path d="M40,236 V110 Q40,40 150,40 Q260,40 260,110 V236" fill="none" stroke="${PAL.leaf}" stroke-width="14"/>`) + [[44, 100], [70, 58], [120, 40], [180, 40], [232, 60], [256, 104]].map(([a, b], i) => k.C(a, b, 8, [PAL.rose, PAL.white, PAL.pink][i % 3])).join(""),
    subj: P(k, { x: 116, y: 236, s: 1.1, wear: { dress: PAL.white, veil: true, bouquet: true }, arms: ["front", "front"], hair: "bun", hc: PAL.hair.brown }) + P(k, { x: 196, y: 236, s: 1.1, wear: { shirt: PAL.navy, tie: PAL.red2 }, bottom: PAL.navy, hair: "short", hc: PAL.hair.black, skin: PAL.skin[2] }) }),
  vestido_2: (k) => ({ bg: BG.shop(k), subj: P(k, { x: 120, y: 236, s: 1.05, top: PAL.rose, bottom: PAL.dark, arms: ["down", "point"], hair: "long", hc: PAL.hair.red, mood: "laugh" }) + hanger(k, 204, 110, .9) + place(k, "dress", 204, 116, .9, PAL.blue2) + tag(k, 240, 156, "30 €") }),
  // los zapatos
  zapatos_1: (k) => ({ bg: `<rect width="300" height="300" fill="${PAL.wall3}"/><rect y="236" width="300" height="64" fill="${PAL.tile}"/>` + k.R(10, 40, 280, 196, PAL.wood, 4), subj: [80, 140, 200].map(y => shelf(k, 18, y, 264)).join("") + [[PAL.red2, PAL.ink, PAL.blue2], [PAL.brown, PAL.white, PAL.gold], [PAL.teal, PAL.pink, PAL.dark]].map((row, r) => row.map((c, i) => pair(k, "shoe", 62 + i * 88, 80 + r * 60, .52, 34, c, PAL.ink, c === PAL.white ? PAL.grayD : PAL.white)).join("")).join("") }),
  zapatos_2: (k) => ({ bg: k.bg.living(), subj: P(k, { x: 150, y: 226, s: 1.25, age: "kid", top: PAL.teal, bottom: PAL.blue, arms: ["out", "out"], mood: "laugh", hair: "kid", hc: PAL.hair.brown, wear: { bigShoes: 1.1, shoeC: PAL.brownD } }) }),
  // el abrigo
  abrigo_1: (k) => ({ bg: BG.snow(k) + snowman(k, 250, 244, .6), subj: P(k, { x: 140, y: 240, s: 1.15, wear: { coat: PAL.red2 }, bottom: PAL.dark, hair: "long", hc: PAL.hair.black, skin: PAL.skin[1], arms: ["down", "down"] }) }),
  abrigo_2: (k) => ({ bg: k.bg.living({ frame: true }) + k.lamp(272, 236), subj: k.sofa(46, 236, 200, PAL.blue2) + T(k, 160, 170, .78, G.coat(k, PAL.orange), -78) }),
  // el sombrero
  sombrero_1: (k) => ({ bg: k.bg.street(), subj: P(k, { x: 150, y: 246, s: 1.05, top: PAL.teal, bottom: PAL.dark, arms: ["head", "head"], mood: "laugh", hair: "short", hc: PAL.hair.brown, wear: { hat: PAL.tan, hatScale: 1.9, hatBand: PAL.red2 } }) }),
  sombrero_2: (k) => ({ bg: k.bg.beach() + umbrella(k, 252, 160, PAL.red, .7) + ball(k, 54, 236, 14, PAL.gold, PAL.red2), subj: P(k, { x: 146, y: 240, s: 1.1, top: PAL.pink, bottom: PAL.pink, shoes: PAL.skin[1], skin: PAL.skin[1], hair: "long", hc: PAL.hair.brown, arms: ["head", "down"], wear: { hat: PAL.tan, hatScale: 1.4, hatBand: PAL.blue2 } }) }),
  // el bolso
  bolso_1: (k) => ({ bg: k.bg.street(), subj: P(k, { x: 120, y: 236, s: 1.05, top: PAL.purple, bottom: PAL.dark, arms: ["down", "out"], mood: "wow", hair: "bun", hc: PAL.hair.black, skin: PAL.skin[3], wear: { bag: PAL.red2, bagScale: 1.35 } }) }),
  bolso_2: (k) => ({ bg: k.bg.kitchen(), subj: tableTop(k, 40, 182, 220) + place(k, "bag", 150, 182, 1.25, PAL.lilac) + keys(k, 164, 100, 1.3) + k.R(102, 118, 96, 14, PAL.lilac, 4) + det(k, "M106,125 H194", "none", "#0003", 2) }),
  // la chaqueta
  chaqueta_1: (k) => ({ bg: k.bg.bedroom({ window: false }) + hooks(k, 110, 50, 3, 40), subj: hanger(k, 150, 66, 1.45) + place(k, "jacket", 150, 72, 1.45, PAL.leaf, false) + k.R(108, 152, 26, 26, PAL.leafD, 4) + k.R(166, 152, 26, 26, PAL.leafD, 4) + k.R(106, 148, 30, 9, PAL.leafD, 3) + k.R(164, 148, 30, 9, PAL.leafD, 3) + k.C(121, 152, 3, PAL.gold) + k.C(179, 152, 3, PAL.gold) }),
  chaqueta_2: (k) => ({ bg: k.bg.street(), subj: P(k, { x: 150, y: 240, s: 1.15, wear: { jacket: PAL.leaf }, bottom: PAL.blue, legs: "walk", hair: "short", hc: PAL.hair.black, skin: PAL.skin[2], arms: ["back", "front"] }) }),
  // los calcetines
  calcetines_1: (k) => ({ bg: k.bg.bedroom() + k.lamp(266, 236), subj: dresser(k, 60, 236, 160) + k.P("M68,160 H212 L232,178 H48Z", PAL.brownD) + [[74, PAL.red2], [104, PAL.blue2], [134, PAL.gold], [164, PAL.leaf], [194, PAL.purple]].map(([a, c]) => k.E(a + 6, 174, 14, 11, c) + det(k, `M${a - 4},171 q10,7 20,0`, "none", "#0003", 2)).join("") + k.R(44, 178, 192, 38, PAL.woodLL, 4) + k.D(`<circle cx="140" cy="197" r="4.5" fill="${PAL.brownD}"/>`) + T(k, 222, 176, .45, G.sock(k, PAL.pink), -10) }),
  calcetines_2: (k) => ({ bg: k.bg.living(), subj: k.dog(140, 236, 1.05, PAL.tan, PAL.brown) + T(k, 140, 140, .5, G.sock(k, PAL.red2), 70) + P(k, { x: 236, y: 236, s: .9, top: PAL.blue2, bottom: PAL.dark, arms: ["hip", "point"].reverse(), mood: "angry", hair: "short", hc: PAL.hair.brown, wear: { socks: PAL.red2 } }) }),
  // la bufanda
  bufanda_1: (k) => ({ bg: BG.snow(k), subj: P(k, { x: 136, y: 244, s: 1.3, age: "kid", top: PAL.blue, bottom: PAL.dark, mood: "laugh", hair: "kid", hc: PAL.hair.brown, wear: { scarf: PAL.red2, scarfLong: true } }) + k.P("M150,240 q20,4 40,-2 l2,6 q-22,6 -44,2Z", PAL.red2) }),
  bufanda_2: (k) => ({ bg: k.bg.living(), subj: k.sofa(40, 236, 200, PAL.teal) + P(k, { x: 140, y: 236, legs: "sit", top: PAL.lilac, bottom: PAL.purple, arms: ["front", "front"], hair: "bun", hc: PAL.hair.gray, glasses: true }) + k.L("M110,166 L136,140 M170,166 L144,140", PAL.grayD, 3) + k.P("M118,160 H162 L158,226 H122Z", PAL.red2) + k.D(`<path d="M122,180 H160 M121,200 H159" stroke="${PAL.white}" stroke-width="5"/>`) + yarn(k, 244, 224, PAL.red2) + det(k, "M162,160 Q210,170 236,214", "none", PAL.red2, 2) }),
  // los guantes
  guantes_1: (k) => ({ bg: BG.snow(k), subj: P(k, { x: 150, y: 240, s: 1.15, wear: { coat: PAL.blue2, gloves: PAL.red2 }, bottom: PAL.dark, arms: ["wave", "wave"], hair: "short", hc: PAL.hair.blond }) }),
  guantes_2: (k) => ({ bg: BG.hall(k) + hooks(k, 60, 70, 2, 50), subj: tableTop(k, 30, 176, 170) + T(k, 88, 172, .9, G.glove(k, PAL.purple), -14) + T(k, 140, 172, .9, G.glove(k, PAL.purple), 14) + keys(k, 170, 150, .8) }),
  // la gorra
  gorra_1: (k) => ({ bg: k.bg.park(), subj: P(k, { x: 140, y: 236, s: 1.2, age: "kid", top: PAL.white, bottom: PAL.blue, hair: "kid", hc: PAL.hair.black, skin: PAL.skin[3], arms: ["down", "wave"], wear: { cap: PAL.red2 } }) + k.ball(216, 220, 16, PAL.white) }),
  gorra_2: (k) => ({ bg: k.bg.park(), subj: k.dog(116, 236, 1, PAL.white, PAL.grayL) + T(k, 116, 116, 1, G.cap(k, PAL.blue2)) + P(k, { x: 224, y: 236, s: .9, age: "kid", top: PAL.gold, bottom: PAL.dark, arms: ["point", "mouth"].reverse(), mood: "laugh", hair: "kid", hc: PAL.hair.brown }) }),
  // las botas
  botas_1: (k) => ({ bg: BG.rain(k), subj: P(k, { x: 150, y: 250, s: 1.1, top: PAL.gold, bottom: PAL.blue, arms: ["down", "up"], hair: "long", hc: PAL.hair.brown, wear: { boots: PAL.red2 } }) + umbrella(k, 194, 104, PAL.teal, .9) + det(k, "M120,252 l-10,-10 M180,252 l10,-10 M128,256 l-14,-2 M172,256 l14,-2", "none", PAL.blue2, 3) }),
  botas_2: (k) => ({ bg: BG.hall(k, false), subj: k.door(150, 236, 80, 156, PAL.woodL) + T(k, 76, 238, .9, G.boot(k, PAL.gold)) + T(k, 120, 238, .9, G.boot(k, PAL.gold)) }),
  // el cinturón
  cinturon_1: (k) => ({ bg: k.bg.room(), subj: P(k, { x: 150, y: 250, s: 1.35, wear: { shirt: PAL.blueL, belt: PAL.ink }, bottom: PAL.tan, arms: ["hip", "hip"], beard: true, hc: PAL.hair.brown }) }),
  cinturon_2: (k) => ({ bg: k.bg.living({ frame: true }), subj: tableTop(k, 40, 170, 220) + place(k, "belt", 150, 162, 1.2, PAL.brownD, 160) + k.plant(222, 170, .55) }),
  // la corbata
  corbata_1: (k) => ({ bg: BG.office(k), subj: P(k, { x: 140, y: 236, s: 1.15, wear: { shirt: PAL.white, tie: PAL.red2 }, bottom: PAL.navy, glasses: true, hair: "short", hc: PAL.hair.gray, arms: ["down", "hold"] }) + k.R(162, 150, 36, 46, PAL.dark, 4) + k.D(`<rect x="166" y="154" width="28" height="38" fill="${PAL.white}"/>`) }),
  corbata_2: (k) => ({ bg: k.bg.living(), subj: P(k, { x: 150, y: 240, s: 1.25, age: "kid", wear: { shirt: PAL.white, tie: PAL.blue, tieBig: true }, bottom: PAL.dark, mood: "wow", hair: "kid", hc: PAL.hair.blond, arms: ["out", "out"] }) }),
  // el pijama
  pijama_1: (k) => ({ bg: BG.nightRoom(k), subj: k.bed(40, 236, 150, PAL.lilac) + P(k, { x: 222, y: 236, s: 1.05, wear: { pj: PAL.blue2 }, shoes: PAL.skin[0], mood: "tired", arms: ["mouth", "down"], hair: "long", hc: PAL.hair.brown }) }),
  pijama_2: (k) => ({ bg: k.bg.bedroom() + k.bed(10, 236, 110, PAL.gold), subj: P(k, { x: 170, y: 240, s: 1.3, age: "kid", wear: { pj: PAL.navy, pjStars: true }, shoes: PAL.skin[2], skin: PAL.skin[2], hair: "curly", hc: PAL.hair.black, arms: ["down", "wave"] }) }),
  // llevar
  llevar_1: (k) => ({ bg: k.bg.park() + flower(k, 40, 250, PAL.pink) + flower(k, 262, 252, PAL.purple), subj: P(k, { x: 150, y: 240, s: 1.15, wear: { dress: PAL.gold }, hair: "long", hc: PAL.hair.brown, skin: PAL.skin[1], arms: ["hip", "wave"], shoes: PAL.red2 }) }),
  llevar_2: (k) => ({ bg: k.bg.living({ frame: true }), subj: P(k, { x: 150, y: 250, s: 1.3, top: PAL.brown, bottom: PAL.dark, hair: "bald", hc: PAL.hair.gray, must: true, arms: ["down", "down"] }) + (() => { const [hx, hy, r] = headAt({ x: 150, y: 250, s: 1.3 }); const ex = r * .36, ey = hy + r * .12; return k.D(`<circle cx="${hx - ex}" cy="${ey}" r="${r * .3}" fill="${PAL.blueL}" opacity=".5" stroke="${PAL.ink}" stroke-width="3.5"/><circle cx="${hx + ex}" cy="${ey}" r="${r * .3}" fill="${PAL.blueL}" opacity=".5" stroke="${PAL.ink}" stroke-width="3.5"/><path d="M${hx - ex + r * .3},${ey} h${2 * ex - r * .6} M${hx - ex - r * .3},${ey} l${-r * .3},${-r * .1} M${hx + ex + r * .3},${ey} l${r * .3},${-r * .1}" stroke="${PAL.ink}" stroke-width="3.5"/>`); })() }),
  // ponerse
  ponerse_1: (k) => ({ bg: k.bg.room({ window: false }) + mirror(k, 214, 70, 64, 150) + hooks(k, 40, 64, 2, 50), subj: P(k, { x: 136, y: 236, s: 1.15, wear: { coat: PAL.dark }, bottom: PAL.dark, arms: ["head", "head"], hair: "short", hc: PAL.hair.brown }) + (() => { const [hx, hy, r] = headAt({ x: 136, y: 236, s: 1.15 }); return T(k, hx, hy - r * 1.7, r / 30 * 1.05, G.hat(k, PAL.brown, PAL.ink)); })() + det(k, "M112,64 l-8,-8 M160,64 l8,-8 M136,58 v-10", "none", PAL.ink, 2.4) }),
  ponerse_2: (k) => ({ bg: k.bg.bedroom(), subj: bench(k, 140, 236, 80) + P(k, { x: 140, y: 236, age: "kid", s: 1.15, legs: "sit", top: PAL.rose, bottom: PAL.purple, hair: "pony", hc: PAL.hair.blond, arms: ["down", "down"], shoes: PAL.red2 }) + k.E(152, 234, 10, 5, PAL.white) + T(k, 186, 226, .75, G.shoe(k, PAL.red2), -15) }),
  // quitarse
  quitarse_1: (k) => ({ bg: BG.sunny(k), subj: P(k, { x: 134, y: 240, s: 1.15, wear: { tee: PAL.white }, bottom: PAL.blue, arms: ["down", "out"], mood: "tired", hair: "short", hc: PAL.hair.black, skin: PAL.skin[2] }) + T(k, 214, 140, .6, G.jacket(k, PAL.orange), 8) + sweat(k, 108, 92) + sweat(k, 160, 88) }),
  quitarse_2: (k) => ({ bg: BG.hall(k), subj: P(k, { x: 120, y: 236, s: 1.1, top: PAL.teal, bottom: PAL.dark, hair: "long", hc: PAL.hair.red, arms: ["down", "point"], wear: { socks: PAL.white } }) + pair(k, "shoe", 196, 252, .6, 46, PAL.red2) }),
  // planchar
  planchar_1: (k) => ({ bg: k.bg.living(), subj: P(k, { x: 150, y: 236, s: 1.1, top: PAL.teal, bottom: PAL.dark, arms: ["down", "front"], beard: true, hc: PAL.hair.black, skin: PAL.skin[3] }) + ironingBoard(k, 150, 236, 200) + T(k, 70, 150, .55, G.shirt(k, PAL.red2), -90) + iron(k, 186, 144, .9) + det(k, "M210,124 q-4,-8 0,-16 M220,124 q-4,-8 0,-16", "none", PAL.white, 3) }),
  planchar_2: (k) => ({ bg: k.bg.room({ frame: true }), subj: P(k, { x: 140, y: 236, s: 1.05, top: PAL.pink, bottom: PAL.dark, arms: ["down", "front"], mood: "sad", hair: "bun", hc: PAL.hair.brown }) + ironingBoard(k, 140, 236, 180) + iron(k, 170, 144, .85) + basket(k, 244, 236, 1) + pile(k, 244, 192, [PAL.gold, PAL.blue2, PAL.red2, PAL.leaf, PAL.lilac], 80) }),
  // doblar
  doblar_1: (k) => ({ bg: k.bg.bedroom(), subj: P(k, { x: 160, y: 236, s: 1.05, top: PAL.gold, bottom: PAL.dark, arms: ["front", "front"], hair: "short", hc: PAL.hair.brown, skin: PAL.skin[1] }) + k.bed(30, 250, 240, PAL.purple) + k.R(114, 132, 92, 34, PAL.red2, 5) + det(k, "M160,132 V166", "none", "#0003", 2.4) + pile(k, 70, 174, [PAL.blue2, PAL.leaf, PAL.red2, PAL.gold], 64) + pile(k, 240, 174, [PAL.white, PAL.teal, PAL.pink], 58) }),
  doblar_2: (k) => ({ bg: BG.shop(k), subj: P(k, { x: 150, y: 236, s: 1, top: PAL.dark, bottom: PAL.dark, arms: ["front", "front"], hair: "pony", hc: PAL.hair.black, skin: PAL.skin[2] }) + tableTop(k, 30, 170, 240) + place(k, "tee", 150, 132, .5, PAL.teal) + det(k, "M138,134 V182 M162,134 V182", "none", "#0004", 2.4) + pile(k, 70, 170, [PAL.red2, PAL.red2, PAL.red2, PAL.red2], 60) + pile(k, 232, 170, [PAL.gold, PAL.gold, PAL.gold], 60) }),
  // colgar
  colgar_1: (k) => ({ bg: k.bg.bedroom({ window: false }), subj: wardrobe(k, 60, 40, 150, 196) + rail(k, 60, 66, 150) + hung(k, "shirt", 90, 74, .55, PAL.red2) + hung(k, "dress", 122, 74, .55, PAL.gold) + P(k, { x: 236, y: 236, s: 1.05, top: PAL.teal, bottom: PAL.dark, arms: ["down", "up"].reverse(), hair: "short", hc: PAL.hair.black }) + hung(k, "shirt", 180, 74, .6, PAL.blue2) }),
  colgar_2: (k) => ({ bg: k.bg.outdoor({ trees: false }), subj: clothesline(k, 24, 276, 80) + place(k, "tee", 66, 84, .5, PAL.red2) + peg(k, 54, 84) + peg(k, 78, 84) + place(k, "pants", 120, 87, .45, PAL.blue) + peg(k, 108, 87) + peg(k, 132, 87) + T(k, 166, 88, .4, G.sock(k, PAL.gold)) + peg(k, 164, 88) + P(k, { x: 226, y: 236, s: 1, top: PAL.purple, bottom: PAL.dark, arms: ["out", "up"], hair: "long", hc: PAL.hair.brown, skin: PAL.skin[1] }) + place(k, "tee", 260, 74, .4, PAL.leaf) + basket(k, 140, 236, .8) }),
  // rojo
  rojo_1: (k) => ({ bg: k.bg.street(), subj: k.car(150, 244, PAL.red2, 1.7) }),
  rojo_2: (k) => ({ bg: k.bg.kitchen(), subj: tableTop(k, 30, 186, 240) + k.food.apple(118, 140, .8, PAL.red2) + k.food.apple(182, 140, .8, PAL.red2) + k.food.apple(150, 116, .8, PAL.red2) + bowl(k, 150, 186, 150, PAL.white) }),
  // azul
  azul_1: (k) => ({ bg: BG.sea(k), subj: k.P("M0,150 Q40,140 75,150 T150,150 T225,150 T300,150 V232 Q200,224 100,236 Q50,240 0,232Z", PAL.blue) + det(k, "M10,180 q15,-6 30,0 M80,200 q15,-6 30,0 M170,184 q15,-6 30,0 M230,206 q15,-6 30,0", "none", PAL.blueL, 3) + k.P("M150,96 V146 H190Z", PAL.white) + k.P("M146,104 V146 H118Z", PAL.paper) + k.P("M110,150 H200 L188,168 H122Z", PAL.red2) }),
  azul_2: (k) => ({ bg: k.bg.bedroom({ window: false }) + mirror(k, 214, 80, 64, 140), subj: P(k, { x: 136, y: 240, s: 1.2, wear: { tee: PAL.white }, bottom: PAL.blue2, arms: ["hip", "hip"], hair: "short", hc: PAL.hair.red }) + det(k, "M124,190 V236 M148,190 V236", "none", PAL.white, 1.4, .6) }),
  // verde
  verde_1: (k) => ({ bg: k.bg.outdoor({ trees: false }), subj: k.tree(150, 236, 1.65) + k.bird(206, 104, .8, PAL.gold) }),
  verde_2: (k) => ({ bg: k.bg.park(), subj: P(k, { x: 150, y: 248, s: 1.05, top: PAL.cream, bottom: PAL.brown, hair: "long", hc: PAL.hair.black, skin: PAL.skin[3], arms: ["head", "down"], wear: { hat: PAL.leaf, hatScale: 1.3, hatBand: PAL.leafD } }) }),
  // amarillo
  amarillo_1: (k) => ({ bg: k.bg.outdoor({ sun: false }), subj: k.C(150, 110, 52, PAL.gold) + k.D([...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M${150 + Math.cos(a) * 62},${110 + Math.sin(a) * 62} L${150 + Math.cos(a) * 82},${110 + Math.sin(a) * 82}" stroke="${PAL.gold}" stroke-width="7" stroke-linecap="round"/>`; }).join("")) + k.D(`<circle cx="132" cy="102" r="5" fill="${PAL.ink}"/><circle cx="168" cy="102" r="5" fill="${PAL.ink}"/><path d="M130,122 q20,18 40,0" stroke="${PAL.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`) }),
  amarillo_2: (k) => ({ bg: k.bg.kitchen(), subj: tableTop(k, 30, 190, 240) + k.plate(150, 186, 180) + bananas(k, 150, 160, 1.3) }),
  // negro
  negro_1: (k) => ({ bg: k.bg.living({ wall: PAL.wall }), subj: k.flat(`<ellipse cx="150" cy="240" rx="100" ry="12" fill="${PAL.red}"/>`) + k.cat(150, 238, 1.6, PAL.dark, PAL.gold) }),
  negro_2: (k) => ({ bg: k.bg.bedroom({ frame: true }) + k.bed(170, 236, 130, PAL.blue2), subj: T(k, 92, 230, 1.4, G.shoe(k, PAL.ink, PAL.dark, PAL.grayL)) + T(k, 140, 236, 1.4, G.shoe(k, PAL.ink, PAL.dark, PAL.grayL)) + sparkle(k, 122, 182, 7, PAL.white) + sparkle(k, 70, 196, 5, PAL.white) }),
  // blanco
  blanco_1: (k) => ({ bg: BG.snow(k), subj: snowman(k, 150, 246, 1.05) + k.E(150, 244, 80, 10, PAL.white) }),
  blanco_2: (k) => ({ bg: k.bg.park(), subj: k.dog(140, 236, 1.2, PAL.white, PAL.grayL) + k.ball(226, 224, 14, PAL.red2) }),
  // gris
  gris_1: (k) => ({ bg: `<rect width="300" height="300" fill="${PAL.grayL}"/>` + k.flat(`<rect y="236" width="300" height="64" fill="#8d8f94"/>`) + k.bg.street().replace(/<rect width="300" height="300" fill="[^"]*"\/>/, "").replace(/<circle cx="250"[^>]*\/>/, "") + rainLines(k), subj: cloud(k, 80, 60, 1.2, PAL.gray) + cloud(k, 210, 70, 1.3, PAL.grayD) + P(k, { x: 150, y: 240, s: 1, top: PAL.gold, bottom: PAL.blue, mood: "sad", arms: ["down", "up"], hair: "short", hc: PAL.hair.brown }) + umbrella(k, 190, 110, PAL.dark, .8) }),
  gris_2: (k) => ({ bg: k.bg.living({ frame: true, wall: PAL.blue2 }), subj: P(k, { x: 150, y: 270, s: 1.5, top: PAL.gold, bottom: PAL.dark, hair: "short", hc: PAL.hair.gray, must: true, beard: true, arms: ["down", "head"] }) }),
  // marrón
  marron_1: (k) => ({ bg: k.bg.park(), subj: k.dog(150, 236, 1.25) + bone(k, 236, 228) }),
  marron_2: (k) => ({ bg: BG.hall(k), subj: T(k, 106, 244, 1.25, G.boot(k, PAL.brown)) + T(k, 160, 244, 1.25, G.boot(k, PAL.brown)) }),
  // rosa
  rosa_1: (k) => ({ bg: k.bg.park() + k.L("M210,90 V170", PAL.ink, 1.5) + k.E(210, 70, 20, 24, PAL.gold), subj: P(k, { x: 150, y: 240, s: 1.2, age: "kid", wear: { dress: PAL.rose }, hair: "bun", hc: PAL.hair.brown, skin: PAL.skin[2], arms: ["down", "up"], shoes: PAL.white }) }),
  rosa_2: (k) => ({ bg: k.bg.kitchen(), subj: tableTop(k, 40, 190, 220) + T(k, 150, 190, 2, G_cup(k, PAL.rose)) + flowerPrint(k, 142, 166, PAL.white, 5) + det(k, "M130,124 q-8,-10 0,-20 q8,-10 0,-20 M158,124 q-8,-10 0,-20 q8,-10 0,-20", "none", PAL.white, 4) }),
  // naranja
  naranja_color_1: (k) => ({ bg: k.bg.living(), subj: k.E(150, 234, 90, 18, PAL.blue2) + k.cat(150, 232, 1.6, PAL.orange) + k.D(`<path d="M130,170 l10,4 M126,190 l12,0 M170,170 l-10,4 M174,190 l-12,0" stroke="${PAL.redD}" stroke-width="4" opacity=".4"/>`) }),
  naranja_color_2: (k) => ({ bg: k.bg.park(), subj: ball(k, 150, 150, 54, PAL.orange) + P(k, { x: 236, y: 240, s: .85, age: "kid", top: PAL.blue2, bottom: PAL.dark, arms: ["point", "down"], hair: "kid", hc: PAL.hair.black, skin: PAL.skin[4] }) }),
  // morado
  morado_1: (k) => ({ bg: k.bg.kitchen(), subj: tableTop(k, 30, 196, 240) + k.plate(150, 194, 190) + grapes(k, 150, 106, 1.25) }),
  morado_2: (k) => ({ bg: k.bg.street(), subj: P(k, { x: 150, y: 240, s: 1.2, top: PAL.gray, bottom: PAL.dark, hair: "long", hc: PAL.hair.blond, arms: ["down", "down"], wear: { scarf: PAL.purple, scarfStripe: PAL.lilac } }) }),
  // nuevo
  nuevo_1: (k) => ({ bg: k.bg.bedroom() + k.plant(266, 236, .8), subj: T(k, 66, 236, 1, k.R(0, -40, 150, 14, PAL.white, 3), -36) + k.R(70, 170, 170, 66, PAL.white, 4) + k.flat(`<rect x="78" y="170" width="154" height="14" fill="${PAL.grayL}"/>`) + k.P("M74,176 L104,150 L132,174 L160,148 L190,174 L216,150 L236,176Z", PAL.rose) + T(k, 124, 186, .95, G.shoe(k, PAL.red2)) + T(k, 190, 186, .95, G.shoe(k, PAL.red2)) + k.text(155, 214, "NUEVO", 16, PAL.grayD, 800) + sparkle(k, 92, 118) + sparkle(k, 214, 108, 10) + sparkle(k, 160, 98, 6) + sparkle(k, 250, 150, 6) }),
  nuevo_2: (k) => ({ bg: BG.shop(k), subj: P(k, { x: 116, y: 236, s: 1.05, top: PAL.leaf, bottom: PAL.dark, arms: ["down", "out"], mood: "laugh", hair: "short", hc: PAL.hair.black, skin: PAL.skin[3] }) + hanger(k, 200, 116, .85) + place(k, "shirt", 200, 120, .85, PAL.white) + tag(k, 232, 168, "20 €") + sparkle(k, 236, 100) + sparkle(k, 172, 108, 6) }),
  // bonito
  bonito_1: (k) => ({ bg: k.bg.outdoor({ trees: false }) + fence(k, 206), subj: [[30, PAL.pink], [62, PAL.gold], [94, PAL.purple], [126, PAL.red2], [158, PAL.white], [190, PAL.pink], [222, PAL.gold], [254, PAL.purple], [46, PAL.red2], [110, PAL.rose], [174, PAL.orange], [238, PAL.rose]].map(([x, c], i) => flower(k, x, i < 8 ? 250 : 222, c, i < 8 ? 1.5 : 1.25)).join("") + butterfly(k, 150, 110, PAL.purple) + butterfly(k, 220, 140, PAL.orange) }),
  bonito_2: (k) => ({ bg: k.bg.street(), subj: P(k, { x: 84, y: 240, s: 1.05, top: PAL.blue2, bottom: PAL.dark, hair: "short", hc: PAL.hair.brown, arms: ["down", "point"], mood: "laugh" }) + P(k, { x: 214, y: 240, s: 1.05, top: PAL.white, bottom: PAL.dark, hair: "long", hc: PAL.hair.black, skin: PAL.skin[2], wear: { hat: PAL.lilac, hatScale: 1.3, hatBand: PAL.rose, hatFlowers: true } }) }),
  // oscuro
  oscuro_1: (k) => ({ bg: BG.nightRoom(k) + k.bed(200, 236, 100, PAL.purple) + k.flat(`<rect width="300" height="300" fill="#0b0f20" opacity=".55"/>`), subj: k.flat(`<path d="M168,160 L300,110 V250 Z" fill="${PAL.sun}" opacity=".45"/>`) + P(k, { x: 130, y: 240, s: 1.1, age: "kid", wear: { pj: PAL.blue2 }, shoes: PAL.skin[0], mood: "wow", arms: ["down", "out"], hair: "kid", hc: PAL.hair.brown }) + k.R(160, 150, 18, 12, PAL.gold, 3) }),
  oscuro_2: (k) => ({ bg: k.bg.street(), subj: P(k, { x: 150, y: 240, s: 1.2, wear: { coat: PAL.navy }, bottom: PAL.navy, hair: "short", hc: PAL.hair.brown, arms: ["down", "down"], beard: true }) }),
  // cómodo
  comodo_1: (k) => ({ bg: k.bg.living({ frame: true }) + k.lamp(270, 236), subj: k.sofa(40, 236, 210, PAL.orange) + P(k, { x: 140, y: 230, s: 1, legs: "sit", top: PAL.teal, bottom: PAL.dark, arms: ["head", "down"], mood: "sleep", hair: "short", hc: PAL.hair.brown }) + k.R(184, 148, 40, 34, PAL.gold, 12) + k.cat(216, 190, .5, PAL.gray) + det(k, "M168,90 h8 l-8,8 h8 M180,76 h6 l-6,6 h6", "none", PAL.ink, 2) }),
  comodo_2: (k) => ({ bg: k.bg.living(), subj: P(k, { x: 150, y: 224, s: 1.05, wear: { pj: PAL.lilac }, shoes: PAL.lilac, mood: "happy", arms: ["front", "front"], hair: "bun", hc: PAL.hair.red }) + k.cup(150, 162, PAL.white, true) + T(k, 118, 240, 1.1, G.slipper(k, PAL.pink)) + T(k, 182, 240, 1.1, `<g transform="scale(-1 1)">${G.slipper(k, PAL.pink)}</g>`) }),
  // a rayas
  a_rayas_1: (k) => ({ bg: k.bg.beach() + k.D(`<path d="M220,172 h50 l-8,14 h-34Z" fill="${PAL.red2}"/><path d="M244,172 V138 L266,166Z" fill="${PAL.white}"/>`), subj: P(k, { x: 140, y: 240, s: 1.2, wear: { tee: PAL.white, stripes: PAL.navy }, bottom: PAL.red2, shoes: PAL.skin[1], skin: PAL.skin[1], arms: ["down", "wave"], hair: "short", hc: PAL.hair.black }) }),
  a_rayas_2: (k) => ({ bg: k.bg.bedroom() + k.bed(-40, 236, 140, PAL.gold), subj: [110, 176].map(x => T(k, x, 92, 1.3, G.sock(k, PAL.white, PAL.red2) + G.stripes(k, [16, 32, 48], PAL.red2, -12, 12) + k.D(`<path d="M-12,64 Q4,72 14,70 V84 H4 Q-12,84 -12,70Z" fill="${PAL.red2}"/>`))).join("") }),
  // quedar bien
  quedar_bien_1: (k) => ({ bg: BG.shop(k) + mirror(k, 30, 80, 62, 156), subj: P(k, { x: 140, y: 236, s: 1.1, wear: { shirt: PAL.teal }, bottom: PAL.dark, arms: ["hip", "hip"], mood: "happy", hair: "short", hc: PAL.hair.brown, skin: PAL.skin[1] }) + P(k, { x: 234, y: 236, s: 1, top: PAL.rose, bottom: PAL.dark, arms: ["point", "down"], mood: "laugh", hair: "long", hc: PAL.hair.black }) + star(k, 186, 92, 10, PAL.gold) }),
  quedar_bien_2: (k) => ({ bg: `<rect width="300" height="300" fill="${PAL.wall3}"/><rect y="236" width="300" height="64" fill="${PAL.tile}"/>` + shelf(k, 10, 90, 280) + [40, 120, 200].map((x, i) => pair(k, "shoe", x + 30, 90, .4, 28, [PAL.red2, PAL.teal, PAL.brown][i])).join(""), subj: P(k, { x: 150, y: 228, s: 1.1, top: PAL.gold, bottom: PAL.blue, arms: ["hip", "hip"], mood: "sad", hair: "short", hc: PAL.hair.black, skin: PAL.skin[2], wear: { bigShoes: 1.05, shoeC: PAL.red2 } }) }),
  // ¿de qué color?
  de_que_color_1: (k) => ({ bg: BG.shop(k), subj: P(k, { x: 96, y: 236, s: 1, top: PAL.dark, bottom: PAL.dark, arms: ["out", "out"], hair: "pony", hc: PAL.hair.brown }) + place(k, "tee", 40, 128, .5, PAL.red2) + place(k, "tee", 152, 128, .5, PAL.blue2) + P(k, { x: 236, y: 236, s: 1, top: PAL.gold, bottom: PAL.blue, arms: ["head", "down"].reverse(), hair: "short", hc: PAL.hair.black, skin: PAL.skin[3] }) + qmark(k, 240, 72, 40) }),
  de_que_color_2: (k) => ({ bg: k.bg.room({ window: false, wall: PAL.cream }), subj: k.R(26, 40, 46, 46, PAL.red2, 2) + k.R(80, 40, 46, 46, PAL.gold, 2) + k.R(134, 40, 46, 46, PAL.blue2, 2) + P(k, { x: 200, y: 236, s: 1.05, top: PAL.white, bottom: PAL.blue, arms: ["down", "head"].reverse(), hair: "short", hc: PAL.hair.brown, cap: true }) + k.L("M224,150 L240,110", PAL.woodL, 5) + k.R(232, 96, 26, 16, PAL.grayL, 4) + paintCan(k, 60, 236, PAL.red2) + paintCan(k, 100, 236, PAL.gold) + paintCan(k, 140, 236, PAL.blue2) + qmark(k, 254, 64, 40) }),
  // ni... ni
  ni_1: (k) => ({ bg: BG.snow(k), subj: P(k, { x: 150, y: 244, s: 1.2, wear: { tee: PAL.gold }, bottom: PAL.dark, mood: "sad", arms: ["front", "front"], hair: "short", hc: PAL.hair.black, skin: PAL.skin[1] }) + shiver(k, 100, 120) + shiver(k, 210, 120) }),
  ni_2: (k) => ({ bg: k.bg.park(), subj: P(k, { x: 130, y: 236, s: 1.2, age: "kid", top: PAL.red2, bottom: PAL.blue, mood: "laugh", arms: ["up", "up"], hair: "kid", hc: PAL.hair.blond, wear: { barefoot: true } }) + pair(k, "shoe", 230, 240, .5, 38, PAL.blue2) + T(k, 222, 196, .36, G.sock(k, PAL.white, PAL.red2), 80) + T(k, 250, 206, .36, G.sock(k, PAL.white, PAL.red2), 100) }),
  // al revés
  al_reves_1: (k) => ({ bg: k.bg.living({ frame: false }), subj: k.R(110, 34, 160, 116, PAL.woodL, 4) + k.flat(`<rect x="118" y="42" width="144" height="100" fill="${PAL.sky}"/>`) + k.g("rotate(180 190 92)", k.flat(`<rect x="118" y="114" width="144" height="28" fill="${PAL.grass}"/>`) + k.R(150, 84, 46, 32, PAL.paper, 1) + k.P("M144,86 L173,58 L202,86Z", PAL.red2) + k.R(166, 98, 12, 18, PAL.wood, 1) + k.tree(232, 116, .38) + k.C(136, 62, 10, PAL.gold)) + P(k, { x: 70, y: 240, s: 1.05, top: PAL.gold, bottom: PAL.dark, mood: "wow", arms: ["head", "point"], hair: "long", hc: PAL.hair.brown }) }),
  al_reves_2: (k) => ({ bg: k.bg.room({ wall: PAL.wall2 }) + k.clock(60, 70, 22), subj: tableTop(k, 50, 170, 200) + k.g("rotate(180 110 120)", k.chair(80, 170, PAL.red)) + k.g("rotate(180 190 120)", k.chair(160, 170, PAL.red, true)) }),
};

// a cup drawn at the origin (bottom centre), so it can be scaled up for close-ups
function G_cup(k, c) { return k.L("M18,-26 q14,0 12,12 q-2,10 -14,8", c, 6) + k.P("M-20,-34 h40 v20 q0,16 -16,16 h-8 q-16,0 -16,-16Z", c); }
