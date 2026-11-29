// Scenes for the "descripcion" group (describing things). One function per sentence: <wordId>_<n>.
// Adjectives show both sides in one scene; degree adverbs show a three-step scale with the right step highlighted.
// Every repeated object has one helper in kit(k) below.
import { PAL } from "../src/kit.mjs";

const SET = {
  glow: PAL.gold, glowOp: 0.38,          // soft halo behind "this one"
  pick: PAL.gold,                         // arrow / frame for the highlighted step of a scale
  stink: "#8fb36a", mud: "#7a5636", stain: "#b5835a",
  hand: { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [6, 112], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70], head: [14, 140] },};

// ---------- local drawing frame (feet at y=0, facing right), as in animales ----------
const F = (k, x, y, s = 1, flip = false) => {
  const f = flip ? -1 : 1;
  const X = (v) => +(x + f * v * s).toFixed(1), Y = (v) => +(y + v * s).toFixed(1);
  const tp = (d) => { let i = 0; return d.replace(/-?\d*\.?\d+/g, (n) => String(i++ % 2 === 0 ? X(+n) : Y(+n))); };
  return {
    P: (d, c) => k.P(tp(d), c),
    C: (a, b, r, c) => k.C(X(a), Y(b), +(r * s).toFixed(1), c),
    E: (a, b, rx, ry, c, rot = 0) => k.E(X(a), Y(b), +(rx * s).toFixed(1), +(ry * s).toFixed(1), c, rot * f),
    R: (a, b, w, h, c, r = 4) => k.R(flip ? X(a + w) : X(a), Y(b), +(w * s).toFixed(1), +(h * s).toFixed(1), c, r * s),
    L: (d, c, w) => k.L(tp(d), c, w * s),
    line: (d, c = PAL.ink, w = 2.4) => k.line(tp(d), c, w * s),
    dot: (a, b, r, c = PAL.ink) => k.D(`<circle cx="${X(a)}" cy="${Y(b)}" r="${+(r * s).toFixed(1)}" fill="${c}"/>`),
  };};

const kit = (k) => {
  const P = PAL, h = {};
  const range = (n) => [...Array(n).keys()];
  h.range = range;
  h.T = (x, y, s, inner, rot = 0) => k.g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, inner);
  h.S = (x, y, sx, sy, inner) => k.g(`translate(${x} ${y}) scale(${sx} ${sy}) translate(${-x} ${-y})`, inner);   // stretch around a point
  h.flip = (x, inner) => k.g(`translate(${2 * x} 0) scale(-1 1)`, inner);
  h.det = (d, c = P.ink, w = 2, op = 1, fill = "none") => k.D(`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`);
  h.dots = (pts, r, c, op = 1) => k.D(pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${op}"/>`).join(""));
  h.dash = (d, c = P.ink, w = 2) => k.D(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="6 5" stroke-linecap="round"/>`);
  h.handAt = (o, i) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1), a = (o.arms || ["down", "down"])[i], [ex, ey] = SET.hand[a] || SET.hand.down, sg = i ? 1 : -1; return [o.x + sg * (a === "mouth" || a === "head" ? -ex : ex) * u, o.y - ey * u]; };
  h.headAt = (o) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return [o.x, o.y - 124 * u, (o.age === "kid" ? 25 : 22) * u]; };
  h.who = (o) => k.person(o);

  // ---------- highlight language ----------
  h.glow = (x, y, rx, ry = rx) => k.D(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${SET.glow}" opacity="${SET.glowOp}"/>`);
  h.arrow = (x, y, s = 1) => k.P(`M${x - 11 * s},${y - 26 * s} h${22 * s} v${12 * s} h${9 * s} l${-20 * s},${18 * s} l${-20 * s},${-18 * s} h${9 * s}Z`, SET.pick);   // points down at (x,y)
  h.frameHL = (x, y, w, hh) => k.D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="12" fill="${SET.glow}" opacity=".3" stroke="${SET.pick}" stroke-width="4"/>`);
  h.dim = (x, y, w, hh) => k.D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="10" fill="#ffffff" opacity=".35"/>`);
  h.sparkle = (x, y, r = 7, c = P.white) => k.D(`<path d="M${x},${y - r} Q${x + r * .2},${y - r * .2} ${x + r},${y} Q${x + r * .2},${y + r * .2} ${x},${y + r} Q${x - r * .2},${y + r * .2} ${x - r},${y} Q${x - r * .2},${y - r * .2} ${x},${y - r}Z" fill="${c}"/>`);
  h.sparkles = (pts, c) => pts.map(([x, y, r]) => h.sparkle(x, y, r || 7, c)).join("");
  h.stink = (x, y, n = 3, c = SET.stink) => h.det(range(n).map(i => `M${x + (i - (n - 1) / 2) * 14},${y} q-7,-9 0,-18 q7,-9 0,-18`).join(" "), c, 3.4);
  h.steam = (x, y, n, hgt = 30) => h.det(range(n).map(i => `M${x + (i - (n - 1) / 2) * 11},${y} q-6,${-hgt / 4} 0,${-hgt / 2} q6,${-hgt / 4} 0,${-hgt / 2}`).join(" "), "#ffffff", 3.2, .95);
  h.sweat = (x, y) => k.D(`<path d="M${x},${y} q-5,8 0,11 q5,-3 0,-11Z M${x + 10},${y - 12} q-4,6 0,9 q4,-3 0,-9Z" fill="${P.blue2}"/>`);
  h.notes = (x, y, c = P.ink, jag = false) => k.D([[0, 0], [22, -16], [44, -4]].map(([dx, dy], i) => { const X = x + dx, Y = y + dy + (jag && i === 1 ? 10 : 0), r = jag ? 20 * (i % 2 ? 1 : -1) : 0; return `<g transform="rotate(${r} ${X} ${Y})"><ellipse cx="${X}" cy="${Y}" rx="6" ry="4.5" fill="${c}"/><path d="M${X + 5.5},${Y} V${Y - 20} l8,4" stroke="${c}" stroke-width="2.4" fill="none"/></g>`; }).join(""));
  h.stains = (pts, c = SET.stain) => k.D(pts.map(([x, y, r]) => `<path d="M${x - r},${y} q${r * .2},${-r} ${r},${-r * .9} q${r * .9},${-r * .1} ${r},${r * .7} q${-r * .1},${r * .9} ${-r},${r * .5} q${-r},${r * .1} ${-r},${-r * .3}Z" fill="${c}"/>`).join(""));
  h.cross = (x, y, r = 10) => h.det(`M${x - r},${y - r} L${x + r},${y + r} M${x + r},${y - r} L${x - r},${y + r}`, P.red2, 4);
  h.tick = (x, y, r = 10) => h.det(`M${x - r},${y} l${r * .7},${r * .7} l${r * 1.3},${-r * 1.4}`, P.teal, 4.5);
  h.zz = (x, y) => k.text(x, y, "z", 14, P.blue) + k.text(x + 12, y - 12, "z", 18, P.blue) + k.text(x + 26, y - 28, "Z", 22, P.blue);
  h.drop = (x, y, s = 1, c = P.blue2) => k.D(`<path d="M${x},${y - 7 * s} q-5,${7 * s} 0,${10 * s} q5,${-3 * s} 0,${-10 * s}Z" fill="${c}"/>`);
  h.rain = (x0, x1, y0, y1) => range(24).map(i => h.drop(x0 + ((i * 37) % (x1 - x0)), y0 + ((i * 53) % (y1 - y0)), 1.2)).join("");
  h.heart = (x, y, s = 1, c = P.red2) => k.P(`M${x},${y + 10 * s} C${x - 22 * s},${y - 4 * s} ${x - 12 * s},${y - 22 * s} ${x},${y - 10 * s} C${x + 12 * s},${y - 22 * s} ${x + 22 * s},${y - 4 * s} ${x},${y + 10 * s}Z`, c);
  h.star = (x, y, r, c = P.gold) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? "L" : "M") + (x + Math.cos(a) * rr).toFixed(1) + "," + (y + Math.sin(a) * rr).toFixed(1); } return k.P(d + "Z", c); };
  h.thought = (x, y, w, hh, from) => k.E(x, y, w / 2, hh / 2, P.white) + k.C(x - w * .35, y - hh * .3, hh * .3, P.white) + k.C(x + w * .3, y - hh * .32, hh * .32, P.white)
    + (from ? k.C(from[0] + (x - from[0]) * .35, from[1] + (y + hh / 2 - from[1]) * .35, 5, P.white) + k.C(from[0] + (x - from[0]) * .62, from[1] + (y + hh / 2 - from[1]) * .62, 8, P.white) : "");

  // ---------- room props ----------
  h.shelf = (x, y, w) => k.R(x, y, w, 8, P.woodL, 2) + k.R(x + 8, y + 8, 6, 12, P.wood, 2) + k.R(x + w - 14, y + 8, 6, 12, P.wood, 2);
  h.rug = (x, y, w, c = P.rose) => k.E(x, y, w / 2, 9, c) + k.D(`<ellipse cx="${x}" cy="${y}" rx="${w / 2 - 10}" ry="5" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>`);
  h.counter = (x, y, w, hh = 300 - y) => k.R(x, y, w, 10, P.grayL, 2) + k.R(x + 4, y + 10, w - 8, hh, P.woodLL, 2) + k.D(range(Math.floor((w - 8) / 60)).map(i => `<rect x="${x + 12 + i * 60}" y="${y + 20}" width="48" height="${Math.min(hh - 30, 50)}" rx="3" fill="none" stroke="${P.wood}" stroke-width="2" opacity=".5"/>`).join(""));
  h.pot = (x, y, s = 1, c = P.grayD) => k.R(x - 46 * s, y - 50 * s, 92 * s, 50 * s, c, 8 * s) + k.R(x - 52 * s, y - 56 * s, 104 * s, 10 * s, c, 4) + k.R(x - 66 * s, y - 48 * s, 18 * s, 9 * s, P.dark, 4) + k.R(x + 48 * s, y - 48 * s, 18 * s, 9 * s, P.dark, 4)
    + k.D(`<ellipse cx="${x}" cy="${y - 52 * s}" rx="${44 * s}" ry="${4 * s}" fill="${P.orange}"/>`);
  h.box = (x, y, w, hh, c = P.tan) => k.R(x, y - hh, w, hh, c, 3) + k.P(`M${x},${y - hh} l${w * .12},${-hh * .14} h${w * .76} l${w * .12},${hh * .14}Z`, P.yellow)
    + k.D(`<rect x="${x + w / 2 - 6}" y="${y - hh}" width="12" height="${hh}" fill="${P.yellow}" opacity=".8"/><path d="M${x + 6},${y - hh + 10} h${w * .25}" stroke="${P.brownD}" stroke-width="2" opacity=".5"/>`);
  h.glass = (x, y, level = 0, hgt = 70, w = 40, liq = P.blue2) => {
    const top = y - hgt, wl = y - 4 - (hgt - 8) * level, inset = (yy) => 5 * (yy - top) / hgt;
    return k.P(`M${x - w / 2},${top} H${x + w / 2} L${x + w / 2 - 5},${y} H${x - w / 2 + 5}Z`, P.cloud)
      + (level > 0 ? k.D(`<path d="M${x - w / 2 + 2 + inset(wl)},${wl} H${x + w / 2 - 2 - inset(wl)} L${x + w / 2 - 6},${y - 3} H${x - w / 2 + 6}Z" fill="${liq}" opacity=".85"/>`) : "")
      + h.det(`M${x - w / 2},${top} L${x - w / 2 + 5},${y} H${x + w / 2 - 5} L${x + w / 2},${top}`, P.grayD, 1.6) + k.D(`<path d="M${x - w / 2 + 6},${top + 6} v${hgt * .5}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`);
  };
  h.mug = (x, y, c = P.red, s = 1, pattern = null) => h.T(x, y, s, k.L("M18,-26 q14,0 12,12 q-2,10 -14,8", c, 6) + k.P("M-20,-34 h40 v20 q0,16 -16,16 h-8 q-16,0 -16,-16Z", c)
    + (pattern === "dots" ? h.dots([[-10, -24], [2, -18], [10, -28], [-4, -10]], 3, P.white) : pattern === "stripe" ? k.D(`<rect x="-20" y="-24" width="40" height="6" fill="${P.white}"/>`) : pattern === "heart" ? k.D(`<path d="M0,-12 c-9,-6 -6,-14 0,-10 c6,-4 9,4 0,10Z" fill="${P.white}"/>`) : ""));
  h.coffee = (x, y, s = 1, c = P.white) => h.T(x, y, s, k.E(0, 0, 30, 6, P.white) + k.L("M20,-24 q12,0 10,10 q-2,8 -12,6", c, 5) + k.P("M-20,-30 h40 v16 q0,14 -14,14 h-12 q-14,0 -14,-14Z", c) + k.D(`<ellipse cx="0" cy="-30" rx="19" ry="4" fill="${P.brownD}"/>`));
  h.bowl = (x, y, c = P.blue2, w = 60) => k.P(`M${x - w / 2},${y - w * .35} H${x + w / 2} Q${x + w / 2},${y} ${x},${y} Q${x - w / 2},${y} ${x - w / 2},${y - w * .35}Z`, c) + k.E(x, y - w * .35, w / 2, w * .08, c) + k.D(`<ellipse cx="${x}" cy="${y - w * .35}" rx="${w / 2 - 4}" ry="${w * .06}" fill="${P.blueL}"/>`);
  h.pillow = (x, y, w = 90, hh = 46, c = P.white, squish = 0) => k.P(`M${x - w / 2},${y - hh / 2} Q${x},${y - hh / 2 + squish * 18} ${x + w / 2},${y - hh / 2} Q${x + w / 2 + 8},${y} ${x + w / 2},${y + hh / 2} Q${x},${y + hh / 2 - squish * 6} ${x - w / 2},${y + hh / 2} Q${x - w / 2 - 8},${y} ${x - w / 2},${y - hh / 2}Z`, c)
    + h.det(`M${x - w / 2 + 10},${y - hh / 2 + 6} q${w * .2},6 ${w * .4},2`, P.grayL, 2);
  h.wallClock = (x, y, r, square = false) => square ? k.R(x - r, y - r, 2 * r, 2 * r, P.paper, 4) + k.D(`<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="4" fill="none" stroke="${P.teal}" stroke-width="4"/>` + [0, 1, 2, 3].map(i => { const a = i * Math.PI / 2; return `<circle cx="${x + Math.sin(a) * r * .75}" cy="${y - Math.cos(a) * r * .75}" r="2" fill="${P.dark}"/>`; }).join("") + `<path d="M${x},${y} V${y - r * .6} M${x},${y} L${x + r * .45},${y + r * .1}" stroke="${P.dark}" stroke-width="3" stroke-linecap="round"/>`) : k.clock(x, y, r);
  h.sink = (x, y, w = 110) => k.R(x - w / 2, y, w, 30, P.grayL, 6) + k.D(`<rect x="${x - w / 2 + 8}" y="${y + 4}" width="${w - 16}" height="20" rx="6" fill="${P.gray}"/>`) + k.L(`M${x + w / 2 - 20},${y} V${y - 30} q0,-10 -12,-10 h-10`, P.gray, 6);
  h.board = (x, y, w, hh) => k.R(x, y, w, hh, P.woodL, 4) + k.flat(`<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" fill="#3f6b55"/>`);
  h.paper = (x, y, w, hh, rot = 0, inner = "") => k.g(`rotate(${rot} ${x + w / 2} ${y + hh / 2})`, k.R(x, y, w, hh, P.white, 2) + h.det(range(Math.floor((hh - 30) / 10)).map(i => `M${x + 8},${y + 30 + i * 10} h${w - 16}`).join(" "), P.blueL, 1.4) + inner);
  h.grade = (x, y, txt, good, rot = 0) => h.paper(x, y, 64, 82, rot, k.text(x + 32, y + 28, txt, 26, good ? P.teal : P.red2, 900) + k.D(`<circle cx="${x + 32}" cy="${y + 19}" r="18" fill="none" stroke="${good ? P.teal : P.red2}" stroke-width="2.6"/>`));
  h.tag = (x, y, txt, c = P.gold, w = 56) => k.P(`M${x},${y} l12,-12 h${w} v24 h${-w}Z`, c) + k.D(`<circle cx="${x + 10}" cy="${y}" r="3" fill="${P.paper}"/>`) + k.text(x + 12 + w / 2, y + 6, txt, 15, P.ink, 900);
  h.string = (x1, y1, x2, y2) => h.det(`M${x1},${y1} Q${(x1 + x2) / 2},${Math.max(y1, y2) + 8} ${x2},${y2}`, P.grayD, 1.4);
  h.sign = (x, y, txt, w = 60, c = P.paper) => k.R(x - w / 2, y - 16, w, 28, c, 4) + k.text(x, y + 5, txt, 15, P.ink, 900);

  // ---------- things ----------
  h.house = (x, base, w, hh, c = P.yellow, roof = P.red2, o = {}) => k.R(x - w / 2, base - hh, w, hh, c, 2) + k.P(`M${x - w / 2 - 12},${base - hh + 2} L${x},${base - hh - w * .42} L${x + w / 2 + 12},${base - hh + 2}Z`, roof)
    + k.R(x - w * .1, base - Math.min(hh * .55, 56), w * .2, Math.min(hh * .55, 56), P.wood, 2) + k.D(`<circle cx="${x + w * .06}" cy="${base - Math.min(hh * .27, 28)}" r="2.2" fill="${P.gold}"/>`)
    + range(o.cols || 2).map(i => { const cols = o.cols || 2, wx = x - w / 2 + (w / cols) * (i + .5); return range(o.rows || 1).map(j => { const wy = base - hh + 14 + j * 46; return (Math.abs(wx - x) < w * .14 && j === (o.rows || 1) - 1) ? "" : k.R(wx - 12, wy, 24, 22, P.paper, 2) + k.D(`<rect x="${wx - 9}" y="${wy + 3}" width="18" height="16" fill="${P.blueL}"/><path d="M${wx},${wy + 3} v16 M${wx - 9},${wy + 11} h18" stroke="${P.paper}" stroke-width="2"/>`); }).join(""); }).join("");
  h.tower = (x, base, w, hh, c = P.blue2) => k.R(x - w / 2, base - hh, w, hh, c, 3) + k.R(x - w / 2 - 4, base - hh - 8, w + 8, 10, P.grayD, 2)
    + k.D(range(Math.floor((hh - 30) / 22)).map(j => range(2).map(i => `<rect x="${x - w / 2 + 7 + i * (w / 2)}" y="${base - hh + 12 + j * 22}" width="${w / 2 - 14}" height="12" fill="${P.paper}" opacity=".85"/>`).join("")).join("")) + k.R(x - 8, base - 22, 16, 22, P.dark, 2);
  h.pencil = (x, y, len, c = P.red2, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x, y - 7, len, 14, c, 2) + k.R(x - 14, y - 7, 16, 14, P.rose, 4) + k.R(x - 4, y - 7, 6, 14, P.grayL, 1) + k.P(`M${x + len},${y - 7} L${x + len + 20},${y} L${x + len},${y + 7}Z`, P.woodLL) + k.D(`<path d="M${x + len + 13},${y - 2.5} L${x + len + 20},${y} L${x + len + 13},${y + 2.5}Z" fill="${P.ink}"/><path d="M${x + 4},${y} h${len - 8}" stroke="#0002" stroke-width="2"/>`));
  h.rope = (x1, y1, x2, y2, c = P.blue2, sag = 14) => k.L(`M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + sag} ${x2},${y2}`, c, 6) + k.D(`<path d="M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + sag} ${x2},${y2}" fill="none" stroke="#fff6" stroke-width="2" stroke-dasharray="3 5"/>`);
  h.collar = (x, y, s = 1) => k.R(x - 20 * s, y - 4 * s, 40 * s, 8 * s, P.red2, 4) + k.C(x, y + 6 * s, 4 * s, P.gold);
  h.shirt = (x, y, c = P.blue2, s = 1) => h.T(x, y, s, k.P("M-30,-2 Q0,12 30,-2 L58,22 L46,44 L32,34 V100 Q32,104 28,104 H-28 Q-32,104 -32,100 V34 L-46,44 L-58,22Z", c) + h.det("M-15,0 Q0,12 15,0", "#0004", 3));
  h.hanger = (x, y, s = 1) => h.T(x, y, s, k.L("M0,-14 Q0,-24 7,-24 Q13,-24 12,-18", P.grayD, 3) + k.L("M0,-14 L-34,2 H34Z", P.woodL, 4));
  h.shoe = (x, y, c = P.red2, s = 1, flip = false) => h.T(x, y, s, (flip ? (g) => k.g("scale(-1 1)", g) : (g) => g)(k.P("M-36,0 Q-38,-16 -22,-20 L-6,-24 L4,-38 H30 Q35,-20 34,0Z", c) + k.R(-38, -6, 74, 8, P.ink, 3) + h.det("M-4,-26 l8,4 M0,-31 l8,4 M4,-36 l8,4", P.white, 2.4)));
  h.suitcase = (x, base, w, hh, c = P.teal) => k.L(`M${x - w * .2},${base - hh} v-14 h${w * .4} v14`, P.dark, 6) + k.R(x - w / 2, base - hh, w, hh - 6, c, 8) + k.D(`<path d="M${x - w * .25},${base - hh + 6} V${base - 12} M${x + w * .25},${base - hh + 6} V${base - 12}" stroke="#0003" stroke-width="4"/>`) + k.C(x - w * .32, base - 4, 5, P.dark) + k.C(x + w * .32, base - 4, 5, P.dark);
  h.backpack = (x, y, s = 1, c = P.red) => h.T(x, y, s, k.L("M-12,-44 Q0,-58 12,-44", P.dark, 5) + k.R(-22, -46, 44, 56, c, 12) + k.R(-16, -6, 32, 16, c, 6) + h.det("M-14,-4 h28", "#0003", 2));
  h.feather = (x, y, s = 1, rot = -30) => h.T(x, y, s, k.P("M0,-34 Q16,-14 2,28 Q-14,-6 0,-34Z", P.rose) + h.det("M0,-30 Q4,0 0,34", P.grayD, 1.6) + h.det("M1,-14 l8,-6 M2,-2 l9,-6 M1,10 l8,-5 M0,-8 l-7,-6 M0,4 l-8,-5", P.grayL, 1.4), rot);
  h.rock = (x, y, s = 1) => k.P(`M${x - 30 * s},${y} Q${x - 34 * s},${y - 24 * s} ${x - 12 * s},${y - 32 * s} Q${x + 14 * s},${y - 38 * s} ${x + 28 * s},${y - 18 * s} Q${x + 36 * s},${y - 4 * s} ${x + 26 * s},${y}Z`, P.gray) + h.det(`M${x - 14 * s},${y - 20 * s} q8,-6 16,-2`, P.grayL, 2.4);
  h.balance = (x, base, tilt, left, right) => {   // tilt > 0: left side down
    const ly = base - 120 + tilt, ry = base - 120 - tilt;
    return k.R(x - 4, base - 124, 8, 122, P.grayD, 2) + k.E(x, base - 2, 34, 6, P.grayD) + k.L(`M${x - 80},${ly} L${x + 80},${ry}`, P.dark, 6) + k.C(x, base - 124, 7, P.gold)
      + k.line(`M${x - 80},${ly} L${x - 100},${ly + 40} M${x - 80},${ly} L${x - 60},${ly + 40} M${x + 80},${ry} L${x + 60},${ry + 40} M${x + 80},${ry} L${x + 100},${ry + 40}`, P.grayD, 1.6)
      + k.P(`M${x - 108},${ly + 40} h56 q-4,12 -28,12 q-24,0 -28,-12Z`, P.gold) + k.P(`M${x + 52},${ry + 40} h56 q-4,12 -28,12 q-24,0 -28,-12Z`, P.gold) + left(x - 80, ly + 40) + right(x + 80, ry + 40);
  };
  h.bathScale = (x, base, txt) => k.R(x - 40, base - 12, 80, 12, P.grayL, 5) + k.R(x - 16, base - 10, 32, 8, P.dark, 2) + k.D(`<text x="${x}" y="${base - 3.5}" font-size="7" font-weight="800" fill="${P.gold}" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">${txt}</text>`);
  h.shopScale = (x, base, txt, w = 90) => k.R(x - w / 2, base - 30, w, 30, P.grayL, 5) + k.R(x - 24, base - 24, 48, 18, P.dark, 3) + k.text(x, base - 10, txt, 13, P.gold, 900) + k.R(x - w / 2 - 6, base - 40, w + 12, 8, P.gray, 4);
  h.milk = (x, base, s = 1, c = P.blue2) => h.T(x, base, s, k.R(-18, -60, 36, 60, P.white, 2) + k.P("M-18,-60 L-10,-74 H10 L18,-60Z", P.cloud) + k.R(-6, -82, 12, 9, c, 2) + k.R(-18, -42, 36, 22, c, 1) + k.D(`<path d="M-8,-36 q8,-6 16,0 q-8,8 -16,0Z" fill="${P.white}"/>`));
  h.umbrella = (x, y, c = P.red2, broken = false) => broken
    ? k.L(`M${x},${y} V${y + 70} q0,10 -10,10`, P.dark, 4) + k.P(`M${x - 46},${y - 30} L${x - 10},${y + 2} L${x},${y - 8} L${x + 12},${y + 2} L${x + 50},${y - 34} L${x + 30},${y + 4} L${x},${y + 10} L${x - 30},${y + 6}Z`, c) + h.det(`M${x},${y - 8} L${x},${y} M${x - 10},${y + 2} L${x - 38},${y - 20} M${x + 12},${y + 2} L${x + 40},${y - 24}`, P.dark, 2)
    : k.L(`M${x},${y - 46} V${y + 40} q0,10 -10,10`, P.dark, 4) + k.P(`M${x - 56},${y} Q${x - 52},${y - 50} ${x},${y - 50} Q${x + 52},${y - 50} ${x + 56},${y} q-14,-10 -28,0 q-14,-10 -28,0 q-14,-10 -28,0 q-14,-10 -28,0Z`, c) + h.det(`M${x},${y - 50} Q${x - 18},${y - 30} ${x - 28},${y} M${x},${y - 50} Q${x + 18},${y - 30} ${x + 28},${y} M${x},${y - 50} V${y}`, "#0003", 1.6);
  h.apple = (x, y, s = 1, rotten = false) => rotten ? k.food.apple(x, y, s, P.brown) + h.dots([[x - 12 * s, y + 4 * s], [x + 10 * s, y - 6 * s], [x + 4 * s, y + 16 * s], [x - 2 * s, y - 2 * s]], 6 * s, P.brownD, .7) : k.food.apple(x, y, s, P.red2);
  h.fly = (x, y) => k.C(x, y, 4, P.ink) + k.D(`<ellipse cx="${x - 4}" cy="${y - 5}" rx="4" ry="2.5" fill="#fff" opacity=".8"/><ellipse cx="${x + 4}" cy="${y - 5}" rx="4" ry="2.5" fill="#fff" opacity=".8"/>`) + h.dash(`M${x - 10},${y + 4} q-10,8 -20,0`, P.grayD, 1.2);
  h.cake = (x, base, s = 1, flop = false) => flop
    ? h.T(x, base, s, k.P("M-50,0 Q-52,-20 -30,-24 Q-10,-14 0,-30 Q14,-16 30,-26 Q54,-22 50,0Z", P.rose) + k.P("M-40,-20 Q-20,-10 0,-26 Q20,-14 42,-22 Q40,-8 22,-10 Q0,-4 -40,-20Z", P.white) + k.E(0, 2, 58, 7, P.white))
    : h.T(x, base, s, k.E(0, 2, 64, 8, P.white) + k.R(-50, -60, 100, 60, P.rose, 6) + k.R(-50, -60, 100, 16, P.white, 6) + h.dots([[-40, -42], [-26, -40], [-12, -42], [2, -40], [16, -42], [30, -40], [42, -42]], 4, P.white) + k.R(-50, -30, 100, 8, P.red2, 2) + k.C(0, -70, 9, P.red2) + k.L("M0,-78 q4,-8 10,-8", P.leaf, 3) + h.dots([[-30, -64], [30, -64]], 5, P.red2));
  h.pizza = (x, y, rx, ry = rx * .42) => k.E(x, y, rx, ry, P.tan) + k.E(x, y - 2, rx * .86, ry * .82, P.red) + h.dots(range(Math.round(rx / 6)).map(i => [x + Math.cos(i * 2.4) * rx * (.25 + (i % 3) * .2), y - 2 + Math.sin(i * 2.4) * ry * (.25 + (i % 3) * .2)]), Math.max(3, rx * .07), P.redD) + h.dots(range(Math.round(rx / 8)).map(i => [x + Math.cos(i * 1.7 + 1) * rx * .5, y + Math.sin(i * 1.7 + 1) * ry * .45]), Math.max(2.5, rx * .05), P.cream);
  h.bread = (x, y, s = 1, stale = false) => k.food.bread(x, y, s) + (stale ? h.det(`M${x - 30 * s},${y - 6 * s} l10,-8 l6,6 l8,-10 M${x + 10 * s},${y - 8 * s} l8,-6 l6,8`, P.brownD, 2) : h.det(`M${x - 34 * s},${y - 22 * s} q30,-18 64,-6`, "#f6d3a8", 3, .8));
  h.slice = (x, y, w, hh, c = "#f4d35e", rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - w / 2, y - hh, w, hh, c, 2) + h.dots([[x - w * .2, y - hh * .5], [x + w * .2, y - hh * .3]], Math.min(w, hh) * .13, "#e0b83f"));
  h.knife = (x, y, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 40, y - 5, 30, 10, P.dark, 4) + k.P(`M${x - 10},${y - 6} H${x + 46} Q${x + 50},${y + 4} ${x + 40},${y + 6} H${x - 10}Z`, P.grayL));
  h.cheeseBoard = (x, y, w) => k.R(x - w / 2, y - 10, w, 12, P.woodLL, 4) + k.R(x + w / 2 - 2, y - 7, 22, 6, P.woodLL, 3);
  h.fatCat = (x, base, s = 1, col = PAL.orange) => { const c = col; return k.L(`M${x + 40 * s},${base - 6 * s} C${x + 66 * s},${base - 4 * s} ${x + 68 * s},${base - 30 * s} ${x + 56 * s},${base - 36 * s}`, c, 8 * s) + k.E(x, base - 26 * s, 46 * s, 28 * s, c) + k.E(x - 26 * s, base - 2 * s, 9 * s, 4 * s, c) + k.E(x + 26 * s, base - 2 * s, 9 * s, 4 * s, c)
    + k.P(`M${x - 16 * s},${base - 58 * s} L${x - 13 * s},${base - 80 * s} L${x - 2 * s},${base - 68 * s}Z`, c) + k.P(`M${x + 16 * s},${base - 58 * s} L${x + 13 * s},${base - 80 * s} L${x + 2 * s},${base - 68 * s}Z`, c) + k.C(x, base - 56 * s, 19 * s, c)
    + k.D(`<ellipse cx="${x}" cy="${base - 20 * s}" rx="${28 * s}" ry="${16 * s}" fill="#fff" opacity=".25"/>`) + k.line(`M${x - 10 * s},${base - 58 * s} q4,3 8,0 M${x + 2 * s},${base - 58 * s} q4,3 8,0`, P.ink, 2) + k.D(`<path d="M${x - 2.5 * s},${base - 51 * s} h${5 * s} l${-2.5 * s},${3 * s}Z" fill="${P.pink}"/>`); };
  h.thinCat = (x, base, s = 1, col = P.gray) => h.S(x, base, .72, 1.05, k.cat(x, base, s, col));
  h.book = (x, base, w, thick, c = P.blue) => k.R(x - w / 2, base - thick, w, thick, c, 3) + k.R(x - w / 2 + 6, base - thick + 3, w - 9, thick - 6, P.paper, 1) + h.det(range(Math.max(1, Math.floor((thick - 8) / 5))).map(i => `M${x - w / 2 + 8},${base - thick + 6 + i * 5} h${w - 14}`).join(" "), P.grayL, 1.2) + k.R(x - w / 2, base - thick, 8, thick, c, 2);
  h.uglyFish = (x, y, s = 1) => h.T(x, y, s, k.P("M-44,0 Q-40,-38 6,-40 Q42,-38 46,-6 Q44,30 4,34 Q-36,32 -44,0Z", "#7d8a6a") + k.P("M-44,0 l-24,-20 v40Z", "#6b7a5a") + k.L("M10,-40 Q20,-70 40,-62", "#6b7a5a", 3) + k.C(40, -62, 6, P.gold)
    + h.dots([[-20, -18], [-8, 14], [-28, 10], [14, 18]], 5, "#5d6a4e") + k.D(`<circle cx="18" cy="-12" r="8" fill="#fff"/><circle cx="20" cy="-11" r="4" fill="${P.ink}"/><path d="M14,12 Q30,4 46,6 Q30,24 14,12Z" fill="${P.ink}"/><path d="M20,10 l3,6 l3,-6 M30,8 l3,7 l3,-7 M40,7 l2,6 l3,-6" fill="#fff"/>`));
  h.prettyFish = (x, y, s = 1) => k.fish(x, y, s, P.orange) + h.det(`M${x - 6 * s},${y - 12 * s} v24 M${x + 4 * s},${y - 13 * s} v26`, P.white, 3 * s);
  h.tank = (x, y, w, hh) => k.R(x, y, w, hh, P.blueL, 6) + k.flat(`<rect x="${x + 6}" y="${y + 14}" width="${w - 12}" height="${hh - 20}" fill="${P.blue2}" opacity=".35"/>`) + k.D(`<path d="M${x + 6},${y + hh - 14} q20,-10 40,0 t40,0 t40,0 t40,0 t40,0" fill="${P.tan}" opacity=".7"/>`) + h.det(`M${x + 20},${y + hh - 10} q-6,-20 4,-40 M${x + w - 24},${y + hh - 10} q8,-24 -2,-46`, P.leaf, 5) + k.R(x - 4, y + hh - 6, w + 8, 10, P.dark, 3);
  h.painting = (x, y, w, hh, ugly = false) => k.R(x, y, w, hh, ugly ? P.brownD : P.gold, 3) + k.flat(`<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" fill="${ugly ? "#a59a7c" : P.sky}"/>`)
    + (ugly ? h.det(`M${x + 12},${y + 20} l14,30 l10,-24 l18,28 l8,-30 M${x + 20},${y + hh - 16} q20,-30 40,6`, "#5d6a4e", 5) + h.dots([[x + w * .7, y + hh * .3], [x + w * .3, y + hh * .7]], 8, "#7a5636") : k.D(`<circle cx="${x + w * .75}" cy="${y + hh * .3}" r="${hh * .12}" fill="${P.sun}"/><path d="M${x + 6},${y + hh - 6} L${x + w * .35},${y + hh * .4} L${x + w * .6},${y + hh - 6}Z" fill="${P.leaf}"/><path d="M${x + w * .4},${y + hh - 6} L${x + w * .7},${y + hh * .5} L${x + w - 6},${y + hh - 6}Z" fill="${P.leafD}"/>`));
  h.watch = (x, y, s = 1, c = P.gold) => h.T(x, y, s, k.R(-11, -46, 22, 92, P.brownD, 6) + k.C(0, 0, 22, c) + k.C(0, 0, 17, P.paper) + h.det("M0,0 V-11 M0,0 L8,3", P.dark, 2.4) + h.dots([[0, -14], [14, 0], [0, 14], [-14, 0]], 1.6, P.dark));
  h.stand = (x, base, w = 70) => k.R(x - w / 2, base - 14, w, 14, P.paper, 3) + k.R(x - w / 2 - 4, base - 18, w + 8, 6, P.grayL, 3);
  h.crate = (x, base, w, fruit) => k.R(x - w / 2, base - 40, w, 40, P.woodL, 3) + h.det(`M${x - w / 2},${base - 20} h${w}`, P.wood, 2) + fruit(x, base - 40);
  h.cherries = (x, y) => [[-10, 0], [6, 3], [-2, -6]].map(([dx, dy]) => k.C(x + dx, y + dy, 7, P.redD)).join("") + h.det(`M${x - 10},${y - 6} Q${x - 4},${y - 22} ${x},${y - 24} M${x + 6},${y - 3} Q${x + 2},${y - 18} ${x},${y - 24}`, P.leafD, 1.8);
  h.door = (x, base, w, hh, c = P.woodL) => k.R(x - w / 2, base - hh, w, hh, c, 3) + k.R(x - w / 2 + 8, base - hh + 10, w - 16, hh * .4, P.woodLL, 3) + k.C(x + w / 2 - 10, base - hh / 2, 4, P.gold);
  h.garage = (x, base, w, hh, c = P.grayL) => k.R(x - w / 2, base - hh, w, hh, c, 3) + h.det(range(Math.floor(hh / 18) - 1).map(i => `M${x - w / 2 + 4},${base - hh + 18 * (i + 1)} h${w - 8}`).join(" "), P.gray, 2.4) + k.R(x - 14, base - 20, 28, 6, P.grayD, 3);
  h.bed = (x, base, w, c = P.purple) => k.R(x - w / 2, base - 110, w, 50, P.wood, 8) + k.R(x - w / 2 + 4, base - 64, w - 8, 40, P.white, 8) + k.R(x - w / 2, base - 40, w, 30, c, 6) + k.R(x - w / 2 + 2, base - 14, 10, 14, P.wood, 2) + k.R(x + w / 2 - 12, base - 14, 10, 14, P.wood, 2);
  h.bridgePlank = (x1, x2, y) => k.R(x1, y, x2 - x1, 8, P.woodL, 2) + k.R(x1, y + 8, x2 - x1, 4, P.wood, 2);
  h.chairBroken = (x, y) => k.g(`rotate(14 ${x + 30} ${y})`, k.R(x + 6, y - 54, 8, 54, P.wood, 2) + k.R(x, y - 120, 10, 70, P.woodL, 3) + k.R(x, y - 120, 46, 12, P.woodL, 4) + k.R(x, y - 98, 40, 6, P.woodL, 2) + k.R(x - 2, y - 58, 64, 12, P.woodL, 4) + k.R(x + 2, y - 48, 10, 48, P.woodL, 2) + k.R(x + 50, y - 48, 10, 18, P.woodL, 2)) + k.g(`rotate(80 ${x + 70} ${y - 4})`, k.R(x + 70, y - 10, 10, 30, P.woodL, 2));
  h.shards = (x, y) => k.P(`M${x - 30},${y} l8,-14 l6,14Z`, P.cloud) + k.P(`M${x - 6},${y} l4,-20 l10,20Z`, P.cloud) + k.P(`M${x + 16},${y} l10,-10 l4,10Z`, P.cloud) + k.P(`M${x + 34},${y} l3,-6 l6,6Z`, P.cloud) + h.det(`M${x - 30},${y} l8,-14 l6,14 M${x - 6},${y} l4,-20 l10,20 M${x + 16},${y} l10,-10 l4,10`, P.grayD, 1.2) + h.det(`M${x - 50},${y - 10} l-8,-6 M${x + 54},${y - 12} l8,-6 M${x + 6},${y - 30} v-8`, P.grayD, 2);
  h.window = (x, y, w, hh, broken = false) => k.R(x, y, w, hh, P.paper, 3) + k.flat(`<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" fill="${P.sky}"/>`)
    + (broken ? k.D(`<path d="M${x + w * .55},${y + hh * .45} l-${w * .3},-${hh * .3} M${x + w * .55},${y + hh * .45} l${w * .3},-${hh * .25} M${x + w * .55},${y + hh * .45} l-${w * .25},${hh * .35} M${x + w * .55},${y + hh * .45} l${w * .3},${hh * .35} M${x + w * .55},${y + hh * .45} l-${w * .4},${hh * .05}" stroke="${P.white}" stroke-width="3"/><circle cx="${x + w * .55}" cy="${y + hh * .45}" r="12" fill="${P.dark}" opacity=".55"/>`) : k.D(`<path d="M${x + w / 2},${y + 6} V${y + hh - 6} M${x + 6},${y + hh / 2} H${x + w - 6}" stroke="${P.paper}" stroke-width="4"/>`));
  h.porthole = (x, y, r) => k.C(x, y, r, P.paper) + k.flat(`<circle cx="${x}" cy="${y}" r="${r - 7}" fill="${P.sky}"/>`) + h.det(`M${x - r + 7},${y} H${x + r - 7}`, P.paper, 4);
  h.cookie = (x, y, r = 14, square = false) => (square ? k.R(x - r, y - r, 2 * r, 2 * r, P.tan, 4) : k.C(x, y, r, P.tan)) + h.dots([[-.4, -.3], [.35, -.35], [.1, .3], [-.35, .4], [.5, .25]].map(([a, b]) => [x + a * r, y + b * r]), r * .13, P.brownD);
  h.tray = (x, y, w) => k.R(x - w / 2, y, w, 10, P.grayL, 4) + k.R(x - w / 2 - 8, y + 2, 10, 6, P.grayD, 3) + k.R(x + w / 2 - 2, y + 2, 10, 6, P.grayD, 3);
  h.frame = (x, y, w, hh, inner) => k.R(x, y, w, hh, P.woodL, 3) + k.flat(`<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" fill="${P.sky}"/>`) + inner;
  h.tie = (x, y, c = P.red2) => k.P(`M${x - 6},${y} h12 l-3,8 h-6Z`, c) + k.P(`M${x - 3},${y + 8} h6 l6,36 l-9,10 l-9,-10Z`, c);
  h.veil = (x, y, r) => k.P(`M${x - r * 1.1},${y - r * .3} Q${x},${y - r * 1.6} ${x + r * 1.1},${y - r * .3} L${x + r * 1.7},${y + r * 3.4} L${x + r * 1.05},${y + r * 3.4} L${x + r * .95},${y}Z`, "#ffffffcc");
  h.bouquet = (x, y) => k.P(`M${x - 8},${y} L${x},${y + 26} L${x + 8},${y}Z`, P.leaf) + [[-10, -6, P.rose], [8, -8, P.pink], [0, -16, P.white], [-4, 2, P.red2], [10, 2, P.rose]].map(([dx, dy, c]) => k.C(x + dx, y + dy, 8, c)).join("");
  h.oddFruit = (x, y, s = 1) => h.T(x, y, s, k.E(0, 0, 30, 36, P.purple) + range(8).map(i => { const a = i * Math.PI / 4; return k.P(`M${Math.cos(a) * 24},${Math.sin(a) * 30} L${Math.cos(a) * 44},${Math.sin(a) * 50} L${Math.cos(a + .3) * 26},${Math.sin(a + .3) * 32}Z`, P.teal); }).join("") + h.dots([[-10, -10], [8, -4], [-4, 12], [12, 14], [0, -22]], 4, P.gold) + k.P("M-6,-36 q6,-14 12,-2Z", P.leaf));
  h.pool = (x, y, w, hh) => k.R(x, y, w, 14, P.white, 3) + k.flat(`<path d="M${x + 4},${y + 14} H${x + w - 4} V${y + hh} L${x + w * .5},${y + hh} L${x + w * .35},${y + 56} H${x + 4}Z" fill="${P.blue2}"/><path d="M${x + 4},${y + 14} H${x + w - 4} V${y + 22} H${x + 4}Z" fill="${P.blueL}"/>`);
  h.hole = (x, y, w, depth) => k.flat(`<path d="M${x - w / 2},${y} Q${x - w / 2 + 6},${y + depth} ${x},${y + depth} Q${x + w / 2 - 6},${y + depth} ${x + w / 2},${y}Z" fill="#4a3424"/>`) + k.E(x, y, w / 2, 6, "#5a3d2b");
  h.dirtPile = (x, y, s = 1) => k.P(`M${x - 30 * s},${y} Q${x - 20 * s},${y - 26 * s} ${x},${y - 28 * s} Q${x + 22 * s},${y - 24 * s} ${x + 32 * s},${y}Z`, "#7a5636") + h.dots([[x - 40, y - 30], [x - 52, y - 20], [x - 30, y - 44]], 3.4, "#7a5636");
  h.branch = (x1, y1, x2, y2, w) => k.L(`M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 - 6} ${x2},${y2}`, P.trunk, w);
  h.ruler = (x, y, len, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x, y - 8, len, 16, P.gold, 2) + h.det(range(Math.floor(len / 10)).map(i => `M${x + 6 + i * 10},${y - 8} v${i % 5 ? 5 : 9}`).join(" "), P.ink, 1.4));
  h.tapeBox = (x, y) => k.R(x - 16, y - 16, 32, 32, P.yellow, 10) + k.C(x, y, 7, P.grayD);
  h.heightChart = (x, top, base) => k.R(x - 14, top, 28, base - top, P.paper, 2) + h.det(range(Math.floor((base - top) / 12)).map(i => `M${x - 14},${base - 12 * (i + 1)} h${i % 5 === 4 ? 16 : 8}`).join(" "), P.ink, 1.6) + k.D(range(Math.floor((base - top) / 60)).map(i => `<rect x="${x + 2}" y="${base - 60 * (i + 1) - 4}" width="10" height="8" fill="${[P.red2, P.gold, P.teal, P.blue2][i % 4]}"/>`).join(""));
  h.sign3 = (x, y, r, inner) => k.P(`M${x},${y - r} L${x + r * .95},${y + r * .65} L${x - r * .95},${y + r * .65}Z`, P.red2) + k.P(`M${x},${y - r * .65} L${x + r * .65},${y + r * .45} L${x - r * .65},${y + r * .45}Z`, P.white) + inner;
  h.triangleInst = (x, y, s = 1) => h.T(x, y, s, k.L("M0,-40 L-30,14 H26", P.grayD, 5) + k.L("M0,-40 L28,8", P.grayD, 5) + h.det("M0,-40 V-60", P.ink, 1.6));
  h.phone = (x, y, s = 1, inner = "") => h.T(x, y, s, k.R(-18, -32, 36, 64, P.dark, 6) + k.flat(`<rect x="-14" y="-26" width="28" height="50" rx="2" fill="${P.sky}"/>`) + inner);
  h.cloud = (x, y, s = 1) => h.T(x, y, s, k.E(0, 0, 40, 16, P.cloud) + k.C(-16, -10, 16, P.cloud) + k.C(12, -14, 20, P.cloud));
  h.heartCloud = (x, y, s = 1) => h.T(x, y, s, k.P("M0,34 C-30,14 -60,-6 -46,-28 C-34,-46 -10,-40 0,-22 C10,-40 34,-46 46,-28 C60,-6 30,14 0,34Z", P.cloud) + k.C(-40, -20, 14, P.cloud) + k.C(40, -20, 14, P.cloud) + k.C(-22, 10, 14, P.cloud) + k.C(22, 10, 14, P.cloud));
  h.easel = (x, base, w, hh, inner = "") => k.L(`M${x - w / 2 + 6},${base} L${x - w / 4},${base - hh - 30} M${x + w / 2 - 6},${base} L${x + w / 4},${base - hh - 30} M${x},${base - hh - 30} V${base - 20}`, P.wood, 6) + k.R(x - w / 2, base - hh - 50, w, hh, P.white, 2) + k.R(x - w / 2 - 4, base - 52, w + 8, 8, P.wood, 2) + inner;
  h.carOld = (x, y, s = 1) => k.car(x, y, P.brown, s) + h.dots([[x - 40 * s, y - 30 * s], [x + 10 * s, y - 24 * s], [x + 48 * s, y - 34 * s], [x - 12 * s, y - 34 * s]], 6 * s, P.brownD, .8) + k.R(x + 24 * s, y - 32 * s, 16 * s, 6 * s, P.grayD, 2) + h.det(`M${x - 66 * s},${y - 20 * s} q-10,-10 -20,-4 q-10,-14 -24,-6`, P.gray, 4, .8);
  h.mansion = (x, base) => k.R(x - 110, base - 120, 220, 120, P.cream, 3) + k.P(`M${x - 124},${base - 118} L${x},${base - 170} L${x + 124},${base - 118}Z`, P.blue) + range(4).map(i => k.R(x - 96 + i * 52, base - 108, 32, 30, P.blueL, 2) + (i % 3 ? "" : k.R(x - 96 + i * 52, base - 62, 32, 30, P.blueL, 2))).join("") + k.R(x - 22, base - 58, 44, 58, P.wood, 3) + k.R(x - 34, base - 6, 68, 6, P.grayL, 2);
  h.mouse = (x, y, s = 1, flip = false) => { const a = F(k, x, y, s, flip), c = P.gray; return a.L("M-20,-8 C-40,-2 -48,-22 -62,-12", P.rose, 3) + a.E(-8, -1, 6, 3, P.rose) + a.E(12, -1, 6, 3, P.rose) + a.E(0, -15, 22, 14, c) + a.P("M12,-26 Q30,-26 40,-12 Q30,-4 12,-6 Z", c) + a.C(16, -28, 10, c) + a.dot(16, -28, 6, P.rose) + a.dot(40, -12, 3, P.pink) + a.dot(27, -16, 2.2); };
  h.elephant = (x, y, s = 1, flip = false) => { const a = F(k, x, y, s, flip), c = P.gray, d = P.grayD; let g = a.L("M-58,-82 C-68,-70 -68,-56 -64,-46", c, 4) + a.E(-64, -44, 4, 6, d); for (const lx of [-40, 22]) g += a.R(lx, -64, 20, 64, d, 6); g += a.E(-4, -84, 58, 42, c); for (const lx of [-52, 8]) g += a.R(lx, -64, 21, 64, c, 6); g += a.C(50, -98, 30, c) + a.L("M70,-86 C88,-90 98,-118 86,-138 C80,-146 72,-140 76,-134", c, 14) + a.P("M62,-78 Q70,-62 84,-62 Q74,-70 70,-82 Z", P.cream) + a.E(32, -96, 20, 28, d) + a.dot(60, -106, 3); return g; };
  h.fence = (x0, x1, y) => k.R(x0, y - 30, x1 - x0, 6, P.paper, 2) + range(Math.floor((x1 - x0) / 20)).map(i => k.R(x0 + 4 + i * 20, y - 44, 10, 44, P.paper, 2)).join("");
  h.mud = (x, y, w) => k.E(x, y, w / 2, 8, SET.mud);
  h.tub = (x, base, w) => k.R(x - w / 2, base - 54, w, 48, P.white, 18) + k.R(x - w / 2 + 12, base - 8, 12, 8, P.grayD, 2) + k.R(x + w / 2 - 24, base - 8, 12, 8, P.grayD, 2) + k.D(range(6).map(i => `<circle cx="${x - w / 2 + 14 + i * (w - 28) / 5}" cy="${base - 56}" r="9" fill="#fff"/>`).join(""));
  h.clothesline = (x0, x1, y) => k.L(`M${x0},${y} Q${(x0 + x1) / 2},${y + 12} ${x1},${y}`, P.grayD, 2.4) + k.R(x0 - 4, y - 4, 8, 240 - y, P.wood, 2) + k.R(x1 - 4, y - 4, 8, 240 - y, P.wood, 2);
  h.spot = (x, y, w) => k.D(`<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 8}" fill="#000" opacity=".12"/>`);
  h.plateFace = (x, y, r, dirty = false) => k.C(x, y, r, P.white) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .7}" fill="none" stroke="#e3ddd2" stroke-width="2"/>`) + (dirty ? h.stains([[x - r * .3, y - r * .2, r * .22], [x + r * .25, y + r * .25, r * .18], [x + r * .2, y - r * .4, r * .12]], SET.stain) + h.dots([[x - r * .5, y + r * .3], [x + r * .5, y - r * .1]], r * .07, P.leafD) : "");
  h.awning = (x0, x1, y, c1 = P.red2, c2 = P.white) => range(Math.ceil((x1 - x0) / 30)).map(i => k.P(`M${x0 + i * 30},${y} h30 v26 q-15,10 -30,0Z`, i % 2 ? c2 : c1)).join("");
  h.counterGlass = (x, y, w, hh) => k.R(x, y, w, hh, P.blueL, 4) + k.D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#fff" opacity=".25"/><path d="M${x + 10},${y + 8} l20,${hh - 16}" stroke="#fff" stroke-width="4" opacity=".6"/>`) + k.R(x - 4, y - 6, w + 8, 8, P.grayL, 3);
  h.stove = (x, base, w = 120) => k.R(x - w / 2, base - 80, w, 80, P.white, 4) + k.R(x - w / 2, base - 84, w, 8, P.dark, 3) + k.R(x - w / 2 + 12, base - 62, w - 24, 46, P.dark, 4) + k.D(`<rect x="${x - w / 2 + 18}" y="${base - 56}" width="${w - 36}" height="34" rx="3" fill="${P.grayD}"/>`);
  h.basket = (x, base, w = 70) => k.P(`M${x - w / 2},${base - 40} H${x + w / 2} L${x + w / 2 - 6},${base} H${x - w / 2 + 6}Z`, P.woodLL) + h.det(`M${x - w / 2 + 4},${base - 26} H${x + w / 2 - 4} M${x - w / 2 + 6},${base - 12} H${x + w / 2 - 6}`, P.wood, 2) + k.E(x - 10, base - 42, 18, 7, P.blue2) + k.E(x + 12, base - 44, 14, 6, P.pink);
  h.teddy = (x, y, s = 1) => h.T(x, y, s, k.C(-18, -30, 9, P.tan) + k.C(18, -30, 9, P.tan) + k.E(0, 4, 24, 22, P.tan) + k.C(0, -20, 19, P.tan) + k.E(-20, 22, 9, 7, P.tan) + k.E(20, 22, 9, 7, P.tan) + k.E(0, -14, 8, 6, P.cream) + h.dots([[-7, -24], [7, -24]], 2.2, P.ink) + h.dots([[0, -16]], 2.4, P.brownD) + h.dots([[-18, -30], [18, -30]], 4, P.rose) + k.E(0, 6, 12, 10, P.cream));
  h.panel = (i, pick, inner, y = 40, hh = 216) => { const x = 8 + i * 96; return (i === pick ? h.frameHL(x, y, 92, hh) + h.arrow(x + 46, y - 2, .8) : "") + inner(x + 46); };
  h.scale3 = (pick, inner, y, hh) => [0, 1, 2].map(i => h.panel(i, pick, (cx) => inner(i, cx), y, hh)).join("");
  h.doubleArrow = (x, y1, y2, c = P.ink) => h.det(`M${x},${y1} V${y2} M${x - 6},${y1 + 8} L${x},${y1} L${x + 6},${y1 + 8} M${x - 6},${y2 - 8} L${x},${y2} L${x + 6},${y2 - 8}`, c, 3);
  h.oldHouse = (x, base) => k.R(x - 70, base - 120, 140, 120, "#a59a7c", 2) + k.P(`M${x - 86},${base - 116} L${x - 6},${base - 184} L${x + 84},${base - 126}Z`, P.dark) + k.R(x - 16, base - 60, 34, 60, P.brownD, 2)
    + k.R(x - 54, base - 104, 32, 30, P.dark, 2) + k.R(x + 24, base - 104, 32, 30, P.dark, 2) + h.det(`M${x - 54},${base - 104} l32,30 M${x + 24},${base - 74} l14,-18 l6,8 l12,-20`, "#a59a7c", 3) + k.R(x + 22, base - 78, 36, 6, P.wood, 2)
    + h.det(`M${x - 66},${base - 40} l10,8 l-4,10 l8,6 M${x + 46},${base - 20} l8,-10 l-6,-8`, P.ink, 2) + h.det(`M${x - 70},${base - 120} l18,18 M${x - 70},${base - 102} q10,-4 18,-18 M${x - 70},${base - 110} q6,0 9,-9`, "#fff", 1.4, .8) + k.R(x + 40, base - 170, 16, 36, P.brownD, 2);
  return h;
};

const P = PAL;
const S = (fn) => (k) => fn(k, kit(k));

export default {
  // ---------- grande ----------
  grande_1: S((k, h) => ({
    bg: k.bg.living({ window: true }) + h.rug(150, 246, 240),
    subj: h.glow(146, 170, 84, 84) + k.dog(146, 236, 1.35, P.brown, P.brownD) + k.cat(258, 236, .62, P.orange)
      + h.who({ x: 42, y: 240, s: .8, top: P.teal, mood: "laugh", arms: ["down", "point"], hair: "short", hc: P.hair.black }),
  })),
  grande_2: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + h.fence(0, 300, 246),
    subj: h.glow(118, 170, 104, 84) + h.house(118, 236, 160, 110, P.yellow, P.red2, { cols: 3, rows: 2 }) + h.house(256, 236, 50, 44, P.lilac, P.blue)
      + h.who({ x: 60, y: 284, s: .6, top: P.red, arms: ["down", "hold"], mood: "laugh" }) + h.who({ x: 176, y: 284, s: .6, top: P.teal, arms: ["hold", "down"], hair: "long", hc: P.hair.blond, mood: "laugh", dress: true }),
  })),
  // ---------- pequeño ----------
  pequeno_1: S((k, h) => ({
    bg: k.bg.room({ wall: P.wall3 }) + k.plant(36, 236, .9) + h.rug(160, 246, 200, P.lilac),
    subj: h.box(150, 236, 124, 110, P.tan) + h.glow(84, 210, 48, 34) + h.box(54, 236, 66, 36, P.woodLL) + k.cat(86, 212, .55, P.orange) + k.D(`<rect x="54" y="208" width="66" height="28" rx="3" fill="${P.woodLL}"/><rect x="83" y="208" width="10" height="28" fill="${P.yellow}" opacity=".8"/>`),
  })),
  pequeno_2: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 196, 300),
    subj: h.glass(90, 196, .85, 120, 64) + h.glow(166, 176, 30, 30) + h.glass(166, 196, .85, 48, 28) + h.who({ x: 240, y: 290, s: .9, top: P.purple, arms: ["point", "down"], hair: "long", hc: P.hair.brown, mood: "happy" }),
  })),
  // ---------- largo ----------
  largo_1: S((k, h) => ({
    bg: k.bg.bedroom() + k.plant(272, 236, .8),
    subj: h.glow(92, 150, 64, 94) + k.R(67, 104, 14, 96, P.hair.red, 7) + k.R(103, 104, 14, 96, P.hair.red, 7) + h.who({ x: 92, y: 240, top: P.pink, hair: "long", hc: P.hair.red, mood: "happy", dress: true })
      + h.who({ x: 214, y: 240, s: .9, top: P.teal, hair: "short", hc: P.hair.black, mood: "happy", arms: ["point", "down"] }),
  })),
  largo_2: S((k, h) => ({
    bg: k.bg.classroom() + h.board(30, 34, 170, 96),
    subj: k.R(20, 178, 260, 16, P.woodL, 4) + k.R(36, 194, 12, 42, P.wood, 2) + k.R(252, 194, 12, 42, P.wood, 2) + h.glow(140, 150, 120, 20)
      + h.pencil(40, 150, 190, P.red2) + h.pencil(100, 172, 44, P.blue2) + h.book(250, 178, 40, 12, P.teal),
  })),
  // ---------- corto ----------
  corto_1: S((k, h) => {
    const a = { x: 104, y: 236, top: P.gold, bottom: P.skin[1], skin: P.skin[1], hair: "short", hc: P.hair.brown, mood: "laugh", arms: ["down", "hip"] };
    return {
      bg: k.bg.park(),
      subj: h.glow(104, 160, 62, 92) + h.who(a) + k.P("M81,186 H127 L130,212 H107 L104,198 L101,212 H78Z", P.blue) + h.who({ x: 222, y: 236, s: .9, top: P.navy, bottom: P.dark, hair: "short", hc: P.hair.black, mood: "happy" }),
    };
  }),
  corto_2: S((k, h) => ({
    bg: k.bg.park({ trees: false }),
    subj: k.R(196, 90, 26, 146, P.trunk, 6) + k.C(214, 70, 46, P.leaf) + k.C(250, 92, 30, P.leafD) + h.branch(200, 104, 30, 96, 12)
      + h.rope(150, 102, 150, 226, P.red2, 0) + h.glow(70, 120, 30, 34) + k.L('M70,98 V140', P.blue2, 9)
      + h.who({ x: 98, y: 236, s: .8, age: "kid", top: P.gold, arms: ["up", "down"], mood: "sad", hair: "kid", hc: P.hair.brown }),
  })),  // ---------- bueno / malo ----------
  bueno_1: S((k, h) => ({
    bg: k.bg.living() + h.rug(150, 248, 220, P.teal),
    subj: h.glow(116, 176, 64, 70) + k.dog(116, 236, 1, P.gold, P.brown) + h.heart(116, 92, .9)
      + h.who({ x: 208, y: 240, top: P.red, mood: "laugh", arms: ["hold", "down"], hair: "short", hc: P.hair.brown }) + k.R(180, 160, 18, 8, P.tan, 4)
      + k.dog(266, 236, .38, P.gray, P.grayD) + h.shoe(276, 226, P.blue2, .3) + h.dots([[244, 214], [252, 206], [290, 210]], 3, P.white),
  })),
  bueno_2: S((k, h) => {
    const o = { x: 90, y: 240, top: P.teal, mood: "laugh", arms: ["down", "out"], hair: "long", hc: P.hair.black, dress: true };
    return {
      bg: k.bg.kitchen() + k.R(176, 176, 120, 12, P.woodL, 3) + k.R(186, 188, 10, 48, P.wood, 2) + k.R(276, 188, 10, 48, P.wood, 2),
      subj: h.glow(110, 150, 70, 90) + h.who(o) + h.apple(152, 140, .5) + h.det("M162,128 q4,6 0,12", P.cream, 4)
        + h.apple(220, 160, .5) + h.apple(262, 160, .5, true) + h.fly(272, 124) + h.cross(262, 112, 7),
    };
  }),
  malo_1: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 196, 300),
    subj: h.glow(186, 160, 40, 50) + h.milk(186, 196, 1, P.blue2) + h.stink(186, 120) + h.fly(220, 110) + h.milk(250, 196, .7, P.blue2)
      + h.who({ x: 78, y: 290, s: .95, top: P.gold, mood: "sick", arms: ["mouth", "out"], hair: "short", hc: P.hair.black }),
  })),
  malo_2: S((k, h) => ({
    bg: k.bg.street(),
    subj: h.cloud(110, 54, 1.3) + h.rain(66, 160, 80, 170) + k.D(`<ellipse cx="110" cy="54" rx="60" ry="26" fill="${P.gray}" opacity=".6"/>`)
      + h.who({ x: 110, y: 240, top: P.blue2, mood: "sad", arms: ["down", "down"], hair: "short", hc: P.hair.brown })
      + k.P("M168,232 l10,-28 l10,28Z", P.tan) + k.E(170, 236, 14, 5, P.rose) + k.C(182, 230, 10, P.rose)
      + h.who({ x: 246, y: 240, s: .75, top: P.gold, mood: "laugh", arms: ["wave", "down"], hair: "long", hc: P.hair.blond, dress: true }),
  })),
  // ---------- mejor / peor ----------
  mejor_1: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.glow(84, 130, 64, 70) + h.easel(84, 236, 100, 90, h.house(84, 168, 40, 30, P.yellow, P.red2, { cols: 1 }) + k.C(116, 108, 10, P.gold) + k.R(40, 168, 88, 6, P.leaf, 2)) + h.star(84, 64, 13)
      + h.easel(210, 236, 90, 80, h.det("M180,120 l20,30 l-14,10 l30,-24 l-6,30 l22,-20 M186,150 q20,10 40,-6", P.grayD, 3))
      + h.who({ x: 158, y: 296, s: 1, age: "kid", top: P.red, mood: "happy", arms: ["point", "down"], hair: "kid", hc: P.hair.black }),
  })),
  mejor_2: S((k, h) => ({
    bg: k.bg.street(),
    subj: h.glow(92, 206, 84, 42) + k.car(92, 250, P.red2, .95) + h.sparkles([[40, 186, 8], [140, 180, 9], [96, 166, 6]], P.white)
      + h.carOld(236, 250, .62) + h.tick(92, 140, 12),
  })),
  peor_1: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.glow(90, 160, 60, 92) + h.who({ x: 90, y: 236, top: P.blue2, mood: "sad", arms: ["front", "front"], hair: "short", hc: P.hair.brown }) + h.grade(60, 148, "4", false)
      + h.who({ x: 216, y: 236, s: .95, top: P.pink, mood: "laugh", arms: ["front", "front"], hair: "pony", hc: P.hair.black }) + h.grade(186, 152, "9", true),
  })),
  peor_2: S((k, h) => ({
    bg: k.bg.street() + k.D(`<rect width="300" height="236" fill="${P.navy}" opacity=".25"/>`) + h.rain(0, 300, 20, 230),
    subj: h.glow(84, 150, 62, 96) + h.who({ x: 84, y: 240, top: P.gold, mood: "sad", arms: ["down", "hold"], hair: "short", hc: P.hair.black }) + h.umbrella(96, 82, P.red2, true) + h.drop(70, 104, 1.4) + h.drop(98, 126, 1.4)
      + h.who({ x: 220, y: 240, top: P.teal, mood: "happy", arms: ["hold", "down"], hair: "long", hc: P.hair.brown, dress: true }) + h.umbrella(208, 96, P.blue2),
  })),
  // ---------- feo ----------
  feo_1: S((k, h) => ({
    bg: k.bg.living() + k.R(40, 196, 220, 12, P.woodL, 3) + k.R(54, 208, 12, 28, P.wood, 2) + k.R(234, 208, 12, 28, P.wood, 2),
    subj: h.tank(40, 60, 220, 136) + h.glow(126, 130, 70, 44) + h.uglyFish(126, 136, 1.05) + h.prettyFish(222, 100, .7)
      + h.who({ x: 258, y: 296, s: .6, top: P.red, mood: "wow", arms: ["point", "down"], hair: "short", hc: P.hair.brown }),
  })),
  feo_2: S((k, h) => ({
    bg: k.bg.room({ wall: P.wall3, window: false }) + k.R(20, 222, 8, 14, P.gold, 2) + k.R(272, 222, 8, 14, P.gold, 2) + k.L("M24,214 Q150,236 276,214", P.red2, 3),
    subj: h.glow(96, 84, 62, 54) + h.painting(46, 40, 100, 84, true) + h.painting(188, 50, 80, 64)
      + h.who({ x: 150, y: 300, s: .85, top: P.purple, mood: "angry", arms: ["point", "down"], hair: "bun", hc: P.hair.gray, glasses: true }),
  })),
  // ---------- limpio / sucio ----------
  limpio_1: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(150, 196, 150) + h.sink(222, 196),
    subj: h.glow(96, 130, 54, 54) + h.who({ x: 96, y: 240, top: P.red, mood: "laugh", arms: ["front", "front"], hair: "long", hc: P.hair.brown, dress: true }) + h.plateFace(96, 178, 34) + h.sparkles([[54, 150, 9], [138, 156, 8], [124, 206, 7]], P.gold)
      + h.plateFace(210, 168, 24, true) + h.plateFace(244, 172, 22, true) + h.fly(260, 140),
  })),
  limpio_2: S((k, h) => ({
    bg: k.bg.room({ wall: P.wallBlue, window: false }) + k.R(110, 40, 80, 70, P.blueL, 8) + k.R(116, 46, 68, 58, "#e6f3f8", 6) + h.sink(150, 150, 120) + k.R(130, 180, 40, 56, P.white, 3) + k.R(246, 110, 10, 60, P.grayD, 3) + k.R(236, 120, 30, 60, P.pink, 4),
    subj: h.glow(70, 150, 56, 96) + h.who({ x: 70, y: 240, age: "kid", top: P.gold, mood: "laugh", arms: ["up", "up"], hair: "pony", hc: P.hair.red, dress: true }) + h.sparkles([[30, 112, 8], [112, 112, 8], [70, 90, 6]], P.white)
      + h.who({ x: 222, y: 240, age: "kid", top: P.blue2, mood: "sad", arms: ["front", "front"], hair: "kid", hc: P.hair.black }) + h.stains([[190, 160, 9], [254, 160, 9], [196, 168, 6], [248, 170, 6]], SET.mud),
  })),
  sucio_1: S((k, h) => ({
    bg: k.bg.park() + h.mud(110, 250, 170),
    subj: h.glow(110, 176, 76, 72) + k.dog(110, 244, 1.05, P.cream, P.tan) + h.stains([[80, 200, 12], [130, 210, 10], [96, 150, 8], [140, 170, 9], [100, 230, 10], [70, 236, 8]], SET.mud) + h.collar(110, 168, 1)
      + h.who({ x: 236, y: 240, top: P.lilac, mood: "wow", arms: ["hold", "head"], hair: "bun", hc: P.hair.black, dress: true }) + k.line("M212,170 Q170,200 120,170", P.red2, 2.4),
  })),
  sucio_2: S((k, h) => ({
    bg: k.bg.living() + h.basket(270, 236, 50),
    subj: h.glow(92, 160, 54, 84) + h.who({ x: 92, y: 236, age: "kid", top: P.white, mood: "happy", arms: ["down", "down"], hair: "kid", hc: P.hair.brown }) + h.stains([[82, 170, 9], [104, 184, 8], [88, 200, 7], [104, 160, 5]], SET.mud) + h.mud(92, 238, 80)
      + h.who({ x: 196, y: 240, top: P.teal, mood: "wow", arms: ["point", "hip"], hair: "long", hc: P.hair.black, dress: true }),
  })),
  // ---------- caro / barato ----------
  caro_1: S((k, h) => ({
    bg: k.bg.room({ wall: P.wall3, window: false }) + h.shelf(170, 70, 120) + k.R(190, 40, 24, 30, P.gold, 4) + k.R(230, 46, 30, 24, P.lilac, 4) + h.counterGlass(20, 176, 260, 60),
    subj: h.glow(84, 120, 56, 56) + h.stand(84, 176, 80) + h.watch(84, 128, 1.1, P.gold) + h.sparkles([[50, 96, 7], [116, 104, 8]], P.white) + h.tag(108, 82, "900 €", P.gold, 60) + h.string(84, 100, 110, 82)
      + h.stand(214, 176, 60) + h.watch(214, 138, .7, P.gray) + h.tag(226, 108, "20 €", P.paper, 40),
  })),
  caro_2: S((k, h) => ({
    bg: k.bg.room({ wall: P.wallBlue, floor: P.tile, window: false }) + h.window(20, 30, 110, 70) + h.window(170, 30, 110, 70),
    subj: h.glow(100, 200, 90, 50) + k.E(100, 244, 90, 8, P.grayL) + k.car(100, 242, P.red2, 1) + h.sparkles([[40, 176, 8], [150, 170, 7]], P.white) + h.tag(56, 120, "50.000 €", P.gold, 86)
      + k.car(240, 242, P.gray, .5) + h.tag(214, 186, "5.000 €", P.paper, 60),
  })),
  barato_1: S((k, h) => ({
    bg: k.bg.street() + h.awning(0, 300, 70) + k.R(0, 96, 300, 6, P.woodL, 2),
    subj: k.R(20, 176, 260, 14, P.woodL, 3) + k.R(30, 190, 12, 46, P.wood, 2) + k.R(258, 190, 12, 46, P.wood, 2)
      + h.glow(90, 150, 70, 46) + h.crate(90, 176, 110, (x, y) => [[-36, 0], [-12, 2], [12, 0], [36, 2], [-24, -18], [0, -18], [24, -18], [-12, -34], [12, -34]].map(([dx, dy]) => h.apple(x + dx, y + dy, .32)).join("")) + h.sign(90, 112, "1 €", 54, P.gold)
      + h.crate(220, 176, 90, (x, y) => h.cherries(x - 20, y - 4) + h.cherries(x + 16, y - 6) + h.cherries(x - 2, y - 18)) + h.sign(220, 120, "9 €", 50),
  })),
  barato_2: S((k, h) => ({
    bg: k.bg.store(),
    subj: k.R(186, 90, 100, 6, P.grayD, 3) + k.R(233, 96, 6, 140, P.grayD, 2) + k.E(236, 236, 40, 6, P.grayD) + h.hanger(208, 106, .7) + h.shirt(208, 112, P.purple, .5) + h.hanger(262, 106, .7) + h.shirt(262, 112, P.navy, .5) + h.tag(222, 150, "80 €", P.paper, 40)
      + h.glow(96, 160, 76, 90) + h.who({ x: 70, y: 246, top: P.red, mood: "laugh", arms: ["down", "out"], hair: "long", hc: P.hair.blond, dress: true }) + h.hanger(132, 142, .7) + h.shirt(132, 148, P.gold, .55) + h.tag(146, 196, "5 €", P.gold, 34),
  })),
  // ---------- pesado / ligero ----------
  pesado_1: S((k, h) => ({
    bg: k.bg.room({ wall: P.wall3 }) + h.box(220, 236, 60, 40, P.woodLL) + h.box(250, 196, 40, 30, P.tan),
    subj: h.glow(100, 176, 70, 70) + h.who({ x: 100, y: 240, top: P.blue2, mood: "angry", arms: ["front", "front"], hair: "short", hc: P.hair.brown, legs: "walk" }) + h.box(58, 232, 84, 66, P.tan) + k.text(100, 214, "50 kg", 16, P.brownD) + h.sweat(132, 98) + h.sweat(64, 100),
  })),
  pesado_2: S((k, h) => ({
    bg: k.bg.kitchen() + h.stove(240, 236, 100) + k.E(240, 150, 30, 5, P.dark),
    subj: h.glow(100, 160, 80, 70) + h.who({ x: 100, y: 240, top: P.teal, mood: "angry", arms: ["front", "front"], hair: "bun", hc: P.hair.brown, dress: true }) + h.pot(100, 214, .9) + h.steam(58, 160, 1, 26) + h.steam(142, 160, 1, 26) + h.sweat(128, 98),
  })),
  ligero_1: S((k, h) => ({
    bg: k.bg.room({ wall: P.wallGreen, window: false, frame: true }) + k.R(20, 222, 260, 14, P.woodL, 3),
    subj: h.balance(150, 222, 26, (x, y) => h.rock(x, y - 2, 1), (x, y) => h.glow(x, y - 20, 38, 34) + h.feather(x, y - 20, 1.25, 75)),
  })),
  ligero_2: S((k, h) => ({
    bg: k.bg.street(),
    subj: h.glow(84, 150, 62, 94) + h.who({ x: 84, y: 236, age: "kid", top: P.red, mood: "laugh", arms: ["down", "up"], hair: "pony", hc: P.hair.black, dress: true }) + h.backpack(116, 140, .7, P.gold)
      + h.backpack(214, 150, 2.1, P.teal) + h.who({ x: 214, y: 240, age: "kid", top: P.blue2, mood: "tired", arms: ["hold", "hold"], hair: "kid", hc: P.hair.brown }) + h.sweat(240, 128),
  })),
  // ---------- redondo / cuadrado ----------
  redondo_1: S((k, h) => ({
    bg: k.bg.living() + k.R(250, 150, 30, 86, P.woodL, 3),
    subj: h.glow(110, 190, 56, 54) + k.ball(110, 190, 44, P.red2) + h.box(190, 236, 76, 76, P.blue2) + k.D(`<rect x="223" y="160" width="10" height="76" fill="${P.blueL}" opacity=".8"/>`)
      + h.who({ x: 40, y: 260, s: .65, age: "kid", top: P.gold, mood: "happy", arms: ["down", "point"], hair: "kid", hc: P.hair.black }),
  })),
  redondo_2: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 196, 300) + k.R(30, 164, 40, 32, P.red, 4) + h.mug(250, 196, P.blue2),
    subj: h.glow(150, 84, 52, 52) + h.wallClock(150, 84, 40) + h.who({ x: 120, y: 290, s: .9, top: P.purple, mood: "happy", arms: ["down", "point"], hair: "short", hc: P.hair.black }),
  })),
  cuadrado_1: S((k, h) => ({
    bg: k.bg.bedroom({ window: false, frame: false }) + h.bed(180, 236, 150, P.blue2),
    subj: h.glow(90, 90, 70, 70) + h.window(36, 36, 108, 108) + h.porthole(232, 72, 30)
      + h.who({ x: 60, y: 250, s: .7, age: "kid", top: P.gold, mood: "happy", arms: ["down", "up"], hair: "kid", hc: P.hair.brown }),
  })),
  cuadrado_2: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 196, 300),
    subj: h.tray(120, 186, 200) + h.cookie(52, 168, 17) + h.cookie(92, 168, 17) + h.cookie(170, 168, 17) + h.cookie(210, 168, 17) + h.glow(131, 166, 28, 28) + h.cookie(131, 166, 18, true)
      + h.who({ x: 250, y: 300, s: .9, age: "kid", top: P.teal, mood: "laugh", arms: ["point", "down"], hair: "pony", hc: P.hair.black, dress: true }),
  })),
  // ---------- igual / diferente ----------
  igual_1: S((k, h) => {
    const pic = (x, y) => h.frame(x, y, 90, 74, k.C(x + 66, y + 22, 9, P.gold) + h.house(x + 36, y + 66, 30, 20, P.yellow, P.red2, { cols: 1 }) + k.cat(x + 70, y + 66, .3, P.orange));
    return {
      bg: k.bg.living({ frame: false, window: false }) + k.sofa(60, 236, 180, P.teal),
      subj: h.glow(76, 77, 56, 48) + h.glow(214, 77, 56, 48) + pic(31, 40) + pic(169, 40) + h.det("M136,70 h28 M136,84 h28", P.ink, 5),
    };
  }),
  igual_2: S((k, h) => ({
    bg: k.bg.kitchen() + k.R(90, 196, 120, 12, P.woodL, 3) + k.R(100, 208, 10, 28, P.wood, 2) + k.R(190, 208, 10, 28, P.wood, 2),
    subj: h.glow(150, 172, 60, 30) + h.mug(126, 196, P.red2, 1, "dots") + h.mug(176, 196, P.red2, 1, "dots")
      + h.who({ x: 50, y: 250, top: P.blue2, mood: "laugh", arms: ["down", "point"], hair: "short", hc: P.hair.brown }) + h.who({ x: 252, y: 250, top: P.gold, mood: "laugh", arms: ["point", "down"], hair: "long", hc: P.hair.black, dress: true }),
  })),
  diferente_1: S((k, h) => ({
    bg: k.bg.room({ wall: P.wall2 }) + h.rug(150, 252, 220, P.blue2) + k.plant(260, 236, .9),
    subj: h.glow(150, 222, 70, 26) + h.who({ x: 150, y: 228, s: 1.1, top: P.purple, mood: "laugh", arms: ["hip", "hip"], hair: "short", hc: P.hair.red }) + h.shoe(124, 236, P.red2, .85, true) + h.shoe(178, 236, P.gold, .85),
  })),
  diferente_2: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + h.fence(0, 300, 240),
    subj: h.glow(150, 190, 110, 60) + k.cat(96, 240, 1.15, P.white) + k.D(`<circle cx="86" cy="170" r="8" fill="${P.gray}"/>`) + k.cat(206, 240, .8, P.dark, P.gold),
  })),
  // ---------- ancho / estrecho ----------
  ancho_1: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + k.R(0, 236, 300, 64, P.grayL, 0),
    subj: k.R(14, 100, 272, 136, P.cream, 2) + k.P("M4,104 L150,50 L296,104Z", P.blue) + h.glow(110, 180, 88, 54) + h.garage(110, 236, 160, 110) + h.door(240, 236, 44, 96, P.red2) + k.R(224, 112, 32, 22, P.blueL, 2),
  })),
  ancho_2: S((k, h) => ({
    bg: k.bg.bedroom({ window: false }),
    subj: h.glow(104, 180, 98, 54) + h.bed(104, 236, 180, P.purple) + k.head({ x: 66, y: 162, r: 17, mood: "sleep", hair: "short", hc: P.hair.brown }) + k.head({ x: 130, y: 162, r: 17, mood: "sleep", hair: "long", hc: P.hair.black }) + k.R(14, 196, 180, 30, P.purple, 6)
      + h.bed(250, 236, 64, P.gold) + h.zz(150, 128),
  })),
  estrecho_1: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false, sun: false }),
    subj: k.R(0, 30, 128, 210, P.red, 2) + k.R(172, 20, 128, 220, P.yellow, 2) + h.dots([[30, 70], [80, 70], [30, 130], [80, 130], [210, 60], [260, 60], [210, 120], [260, 120]], 14, P.paper, .9)
      + h.glow(150, 160, 34, 90) + k.flat(`<path d="M128,240 L140,90 H160 L172,240Z" fill="${P.tan}"/>`) + h.who({ x: 150, y: 236, s: .5, top: P.teal, mood: "happy", arms: ["down", "down"], hair: "short", hc: P.hair.black })
      + k.car(70, 286, P.blue2, .7),
  })),
  estrecho_2: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<path d="M0,210 C80,200 220,226 300,206 V250 C200,262 100,244 0,254Z" fill="${P.blue2}"/>`) + k.tree(30, 200, .6),
    subj: h.glow(150, 214, 120, 22) + h.bridgePlank(40, 260, 216) + k.R(30, 212, 14, 30, P.wood, 2) + k.R(256, 212, 14, 30, P.wood, 2)
      + h.who({ x: 150, y: 216, s: .8, top: P.red, mood: "wow", arms: ["out", "out"], hair: "pony", hc: P.hair.blond, dress: true }),
  })),
  // ---------- gordo ----------
  gordo_1: S((k, h) => ({
    bg: k.bg.living() + h.rug(170, 250, 200),
    subj: k.sofa(56, 236, 190, P.blue2) + h.glow(140, 158, 70, 40) + h.fatCat(140, 188, 1, P.orange) + h.zz(176, 124) + h.thinCat(262, 240, .7, P.gray),
  })),
  gordo_2: S((k, h) => ({
    bg: k.bg.classroom() + k.R(20, 196, 260, 14, P.woodL, 3) + k.R(36, 210, 12, 26, P.wood, 2) + k.R(252, 210, 12, 26, P.wood, 2),
    subj: h.glow(110, 150, 74, 54) + h.book(110, 196, 120, 84, P.red2) + k.R(40, 150, 30, 30, P.gold, 3) + k.text(55, 171, "A", 18, P.ink) + h.book(226, 196, 80, 8, P.teal) + k.cup(240, 188, P.gold),
  })),
  // ---------- duro / blando ----------
  duro_1: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 196, 300),
    subj: k.R(40, 182, 140, 14, P.woodLL, 4) + h.glow(110, 160, 60, 34) + h.bread(110, 184, 1.2, true) + k.L("M190,170 L230,120", P.wood, 7) + k.R(218, 98, 34, 18, P.grayD, 3) + h.det("M170,150 l-12,-8 M176,140 l-8,-14 M186,138 v-16", P.ink, 2.4)
      + k.text(150, 110, "¡toc!", 18, P.ink) + h.who({ x: 264, y: 300, s: .8, top: P.gold, mood: "angry", arms: ["down", "down"], hair: "short", hc: P.hair.black }),
  })),
  duro_2: S((k, h) => ({
    bg: k.bg.living({ frame: false }),
    subj: h.glow(80, 150, 60, 96) + k.chair(52, 236, P.woodL) + h.who({ x: 82, y: 236, top: P.blue2, mood: "angry", arms: ["hip", "hip"], legs: "sit", hair: "short", hc: P.hair.brown })
      + k.sofa(166, 236, 110, P.rose) + h.who({ x: 220, y: 236, top: P.teal, mood: "laugh", arms: ["down", "down"], legs: "sit", hair: "long", hc: P.hair.black }),
  })),
  blando_1: S((k, h) => ({
    bg: k.bg.bedroom() + k.lamp(270, 236),
    subj: h.bed(130, 236, 230, P.teal) + h.glow(70, 150, 60, 34) + h.pillow(70, 156, 104, 52, P.white, 1) + k.head({ x: 70, y: 148, r: 20, mood: "sleep", hair: "short", hc: P.hair.brown }) + k.P("M28,148 Q40,166 50,150 L46,170 H32Z", P.white) + k.P("M112,148 Q100,166 90,150 L94,170 H108Z", P.white) + k.R(110, 168, 128, 34, P.teal, 8) + h.zz(110, 112),
  })),
  blando_2: S((k, h) => ({
    bg: k.bg.bedroom() + h.rug(150, 250, 220, P.gold) + h.box(214, 236, 34, 34, P.red2) + h.box(250, 236, 34, 34, P.blue2) + h.box(232, 202, 34, 34, P.gold),
    subj: h.glow(100, 150, 64, 96) + h.who({ x: 100, y: 240, age: "kid", top: P.purple, mood: "laugh", arms: ["front", "front"], hair: "pony", hc: P.hair.brown, dress: true }) + h.teddy(100, 192, .9),
  })),
  // ---------- roto ----------
  roto_1: S((k, h) => ({
    bg: k.bg.kitchen() + k.R(150, 150, 140, 12, P.woodL, 3) + k.R(164, 162, 10, 74, P.wood, 2) + k.R(266, 162, 10, 74, P.wood, 2),
    subj: h.glow(104, 228, 70, 22) + h.shards(104, 238) + k.D(`<ellipse cx="104" cy="240" rx="46" ry="6" fill="${P.blue2}" opacity=".5"/>`)
      + h.glass(250, 150, .6, 54, 30) + k.cat(196, 150, .75, P.orange) + h.det("M172,100 l-8,-6 M220,100 l8,-6", P.ink, 2),
  })),
  roto_2: S((k, h) => ({
    bg: k.bg.room({ wall: P.wall3 }) + h.rug(150, 250, 240),
    subj: h.glow(90, 180, 70, 64) + h.chairBroken(56, 236) + h.cross(90, 96, 10) + k.chair(200, 236, P.woodL) + h.tick(230, 96, 10),
  })),
  // ---------- enorme ----------
  enorme_1: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + h.fence(0, 300, 250),
    subj: h.glow(128, 150, 120, 90) + h.elephant(116, 244, 1.45) + h.mouse(258, 244, .55, true),
  })),
  enorme_2: S((k, h) => ({
    bg: k.bg.room({ wall: P.wall2 }),
    subj: h.who({ x: 40, y: 244, s: .8, top: P.blue2, mood: "wow", arms: ["down", "up"], hair: "short", hc: P.hair.brown }) + h.who({ x: 262, y: 244, s: .8, top: P.gold, mood: "laugh", arms: ["up", "down"], hair: "long", hc: P.hair.black, dress: true })
      + k.R(40, 186, 220, 14, P.woodL, 3) + k.R(56, 200, 12, 40, P.wood, 2) + k.R(232, 200, 12, 40, P.wood, 2) + h.glow(150, 178, 112, 30) + h.pizza(150, 180, 106, 28),
  })),
  // ---------- guapo ----------
  guapo_1: S((k, h) => ({
    bg: k.bg.bedroom() + k.R(240, 70, 50, 140, P.woodL, 6) + k.R(246, 76, 38, 128, "#e6f3f8", 4),
    subj: h.glow(110, 150, 62, 94) + h.who({ x: 110, y: 240, top: P.navy, bottom: P.navy, mood: "happy", arms: ["hip", "down"], hair: "short", hc: P.hair.black }) + h.tie(110, 141, P.red2) + h.sparkles([[62, 92, 9], [156, 100, 8], [150, 150, 6]], P.gold)
      + h.who({ x: 206, y: 240, s: .85, top: P.pink, mood: "laugh", arms: ["wave", "down"], hair: "long", hc: P.hair.black, dress: true }),
  })),
  guapo_2: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + k.L("M30,236 V110 Q150,10 270,110 V236", P.rose, 12) + h.dots([[30, 140], [40, 100], [80, 66], [150, 48], [220, 66], [260, 100], [270, 140]], 9, P.white),
    subj: h.glow(116, 150, 62, 96) + h.veil(116, 116, 22) + h.who({ x: 116, y: 240, top: P.white, mood: "laugh", arms: ["hold", "down"], hair: "bun", hc: P.hair.brown, dress: true }) + h.bouquet(104, 160)
      + h.who({ x: 206, y: 240, top: P.dark, bottom: P.dark, mood: "happy", arms: ["down", "down"], hair: "short", hc: P.hair.black }) + h.tie(206, 141, P.ink),
  })),
  // ---------- parecido ----------
  parecido_1: S((k, h) => ({
    bg: k.bg.street(),
    subj: h.glow(150, 214, 140, 36) + k.car(80, 258, P.red2, .72) + k.car(220, 258, P.red, .72) + h.det("M210,224 h40", P.white, 3) + h.who({ x: 152, y: 250, s: .6, top: P.teal, mood: "laugh", arms: ["out", "out"], hair: "short", hc: P.hair.black }),
  })),
  parecido_2: S((k, h) => ({
    bg: k.bg.park(),
    subj: h.glow(150, 210, 130, 38) + k.dog(100, 246, .55, P.brown, P.brownD) + k.dog(200, 246, .55, P.brown, P.ink)
      + h.who({ x: 46, y: 246, s: .8, top: P.teal, mood: "happy", arms: ["down", "hold"], hair: "short", hc: P.hair.black }) + h.who({ x: 256, y: 246, s: .8, top: P.gold, mood: "laugh", arms: ["hold", "down"], hair: "long", hc: P.hair.red, dress: true })
      + k.line("M56,186 Q80,200 100,186", P.red2, 2) + k.line("M246,186 Q222,200 200,186", P.blue2, 2),
  })),
  // ---------- raro ----------
  raro_1: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 196, 300),
    subj: h.glow(110, 150, 60, 54) + h.oddFruit(110, 150, 1) + h.apple(210, 180, .42) + k.food.banana(254, 194, .6) + k.text(196, 110, "?", 34, P.purple),
  })),
  raro_2: S((k, h) => ({
    bg: k.bg.street(),
    subj: h.glow(110, 140, 64, 104) + h.who({ x: 110, y: 240, top: P.green, mood: "happy", arms: ["hip", "hip"], hair: "bald", hc: P.hair.gray, must: true, hat: null }) + k.fish(110, 92, 1.5, P.blue2) + k.R(92, 96, 36, 6, P.gold, 3)
      + h.who({ x: 232, y: 240, s: .8, age: "kid", top: P.red, mood: "laugh", arms: ["point", "down"], hair: "kid", hc: P.hair.black }),
  })),
  // ---------- perfecto ----------
  perfecto_1: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.glow(76, 82, 38, 38) + h.det("M76,52 a30,30 0 1 1 -0.1,0", P.white, 4) + h.det("M150,56 q30,-8 30,24 q-2,28 -32,26 q-30,2 -24,-26 q6,-30 30,-22", P.white, 4) + h.star(108, 50, 9)
      + h.who({ x: 76, y: 236, s: .9, top: P.pink, mood: "laugh", arms: ["up", "down"], hair: "pony", hc: P.hair.brown, dress: true }) + h.who({ x: 196, y: 236, s: .9, top: P.teal, mood: "sad", arms: ["down", "down"], hair: "short", hc: P.hair.black }),
  })),
  perfecto_2: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 196, 300),
    subj: h.glow(110, 160, 72, 52) + h.cake(110, 196, 1) + h.sparkles([[46, 130, 9], [176, 124, 8], [168, 170, 6]], P.gold)
      + h.who({ x: 236, y: 300, s: .9, top: P.white, mood: "laugh", arms: ["point", "down"], hair: "short", hc: P.hair.brown, hat: null }) + k.R(220, 160, 32, 22, P.white, 8),
  })),
  // ---------- profundo ----------
  profundo_1: S((k, h) => ({
    bg: k.bg.room({ wall: P.wallBlue, floor: P.tile, window: false, floorY: 100 }),
    subj: h.pool(10, 100, 280, 196) + h.sign(70, 70, "1 m", 50) + h.sign(220, 70, "3 m", 50, P.gold)
      + h.who({ x: 64, y: 196, s: .7, age: "kid", top: P.red, mood: "laugh", arms: ["out", "out"], hair: "kid", hc: P.hair.black })
      + k.D(`<rect x="14" y="124" width="98" height="76" fill="${P.blue2}" opacity=".55"/>`) + h.doubleArrow(262, 126, 290, P.white) + h.doubleArrow(118, 126, 154, P.white)
      + k.head({ x: 210, y: 116, r: 15, mood: "happy", hair: "short", hc: P.hair.brown }) + k.L("M186,124 l-12,4 M234,124 l12,4", P.skin[0], 6) + k.D(`<rect x="160" y="122" width="100" height="10" fill="${P.blue2}" opacity=".6"/>`),
  })),
  profundo_2: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<rect y="236" width="300" height="64" fill="#9a6a45"/>`) + k.tree(266, 214, .6),
    subj: h.glow(150, 262, 40, 40) + k.flat(`<rect x="128" y="236" width="44" height="64" fill="#3a2a1c"/>`) + k.E(150, 236, 24, 6, "#3a2a1c") + k.R(138, 278, 26, 8, P.white, 4) + h.dirtPile(220, 236, 1.2)
      + k.dog(86, 240, .62, P.tan, P.brown),
  })),
  // ---------- fino ----------
  fino_1: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 196, 300),
    subj: h.cheeseBoard(150, 196, 220) + k.R(46, 140, 70, 46, "#f4d35e", 3) + h.dots([[66, 160], [96, 170], [80, 152]], 5, "#e0b83f") + h.knife(124, 160, 80)
      + h.glow(210, 170, 64, 26) + [0, 1, 2, 3, 4].map(i => k.R(150 + i * 22, 146 - i * 0, 5, 42, "#f4d35e", 1)).join(""),
  })),
  fino_2: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: k.R(20, 20, 40, 230, P.trunk, 6) + h.branch(56, 120, 150, 110, 22) + h.glow(214, 84, 70, 30) + h.branch(56, 90, 280, 70, 4) + k.E(270, 64, 10, 6, P.leaf, -20) + k.E(150, 98, 10, 6, P.leaf, 30)
      + k.g("translate(0 -6)", k.bird(220, 70, 1, P.red2)),
  })),
  // ---------- degree adverbs: three steps, the right one highlighted ----------
  muy_1: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: h.scale3(2, (i, x) => h.tower(x, 236, 56, [70, 120, 176][i], [P.lilac, P.yellow, P.blue2][i]), 42, 206),
  })),
  muy_2: S((k, h) => ({
    bg: k.bg.park({ trees: false }),
    subj: h.scale3(2, (i, x) => k.dog(x, 236, [.9, .58, .3][i], [P.brown, P.tan, P.gold][i], P.brownD), 100, 148),
  })),
  bastante_1: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 210, 300),
    subj: h.scale3(1, (i, x) => h.glass(x, 204, [.2, .72, .97][i], 90, 50), 84, 132),
  })),
  bastante_2: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: h.scale3(1, (i, x) => k.tree(x, 236, [.55, .95, 1.35][i]), 50, 198),
  })),
  demasiado_1: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 210, 300),
    subj: h.scale3(2, (i, x) => h.coffee(x, 204, 1, P.white) + (i === 0 ? "" : h.steam(x, 168, i === 1 ? 2 : 3, i === 1 ? 28 : 56)) + (i === 2 ? h.det(`M${x - 34},${140} q-6,-10 0,-20 M${x + 34},${140} q6,-10 0,-20`, P.red2, 3) : ""), 92, 128),
  })),
  demasiado_2: S((k, h) => ({
    bg: k.bg.room({ wall: P.wall3, window: false }) + k.R(0, 236, 300, 64, P.floor, 0),
    subj: h.scale3(2, (i, x) => h.who({ x, y: 222, s: .75, age: "kid", top: [P.red, P.teal, P.purple][i], mood: i === 2 ? "sad" : "happy", hair: "kid", hc: P.hair.brown }) + h.shoe(x - [9, 9, 16][i], 236, P.blue2, [.2, .3, .62][i], true) + h.shoe(x + [9, 9, 16][i], 236, P.blue2, [.2, .3, .62][i]), 60, 192),
  })),
  // ---------- tan ----------
  tan_1: S((k, h) => ({
    bg: k.bg.living(),
    subj: h.glow(150, 130, 110, 40) + h.who({ x: 104, y: 240, top: P.brown, mood: "laugh", arms: ["down", "hold"], hair: "bald", hc: P.hair.gray, must: true, glasses: true })
      + h.who({ x: 196, y: 240, top: P.teal, mood: "laugh", arms: ["hold", "down"], hair: "short", hc: P.hair.black }) + h.dash("M60,92 H240", P.red2, 3),
  })),
  tan_2: S((k, h) => ({
    bg: k.bg.living({ window: false }) + h.rug(150, 250, 250),
    subj: h.glow(150, 140, 120, 36) + k.dog(90, 240, 1, P.brown, P.brownD) + k.cat(214, 240, 1.62, P.orange) + h.dash("M40,108 H260", P.red2, 3),
  })),
  // ---------- mal / así ----------
  mal_1: S((k, h) => ({
    bg: k.bg.living({ frame: false }),
    subj: h.glow(96, 150, 60, 96) + h.who({ x: 96, y: 240, top: P.red2, mood: "laugh", arms: ["front", "up"], hair: "short", hc: P.hair.brown }) + k.L("M56,166 L66,148", P.dark, 5) + k.C(67, 144, 7, P.grayD) + h.notes(130, 76, P.ink, true) + h.det("M126,104 l8,-4 l-4,8 l10,-4", P.red2, 2.4)
      + h.who({ x: 230, y: 240, s: .85, top: P.gold, mood: "angry", arms: ["head", "head"], hair: "long", hc: P.hair.black, dress: true }),
  })),
  mal_2: S((k, h) => ({
    bg: k.bg.bedroom({ wall: "#6b7aa6", window: false }) + k.D(`<rect x="200" y="36" width="70" height="60" rx="4" fill="${P.paper}"/><rect x="206" y="42" width="58" height="48" fill="#26304f"/><circle cx="246" cy="58" r="10" fill="#f4f1de"/>`),
    subj: h.bed(130, 236, 200, P.purple) + k.P("M60,180 Q90,150 130,186 Q170,150 220,176 L230,214 H40Z", P.purple)
      + h.glow(84, 150, 44, 40) + k.head({ x: 84, y: 150, r: 22, mood: "tired", hair: "short", hc: P.hair.brown }) + k.D(`<path d="M68,158 q6,4 12,0 M88,158 q6,4 12,0" stroke="#7b6ab0" stroke-width="3" fill="none"/>`)
      + k.R(150, 196, 40, 40, P.woodL, 3) + k.clock(170, 172, 20),
  })),
  asi_1: S((k, h) => ({
    bg: k.bg.beach(),
    subj: h.glow(110, 130, 96, 40) + h.who({ x: 110, y: 240, top: P.gold, mood: "laugh", arms: ["out", "out"], hair: "short", hc: P.hair.brown, hat: "sun" })
      + h.det("M50,168 H170 M50,160 v16 M170,160 v16", P.red2, 3) + k.R(220, 206, 40, 30, P.blue2, 4) + k.fish(240, 202, .45, P.orange),
  })),
  asi_2: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.glow(110, 86, 60, 46) + k.text(110, 118, "ñ", 76, P.white)
      + h.who({ x: 222, y: 240, top: P.purple, mood: "happy", arms: ["point", "down"], hair: "bun", hc: P.hair.brown, glasses: true })
      + h.who({ x: 70, y: 280, s: .7, age: "kid", top: P.red, mood: "happy", arms: ["down", "down"], hair: "kid", hc: P.hair.black, face: "back" }),
  })),
  // ---------- nouns ----------
  el_tamano_1: S((k, h) => ({
    bg: k.bg.room({ wall: P.wall2, window: false }) + h.awning(0, 300, 20) + h.counter(0, 200, 300),
    subj: h.pizza(46, 192, 28, 9) + h.pizza(124, 192, 40, 12) + h.pizza(228, 192, 60, 17) + h.sign(46, 152, "S", 30, P.gold) + h.sign(124, 146, "M", 30, P.gold) + h.sign(228, 136, "L", 30, P.gold),
  })),
  el_tamano_2: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + h.fence(0, 300, 236),
    subj: h.glow(150, 196, 110, 50) + k.C(104, 200, 40, P.red2) + k.P("M88,164 l8,-6 l6,8 l8,-10 l6,10 l10,-4 l-6,8 h-30Z", P.leaf) + k.D(`<ellipse cx="90" cy="186" rx="8" ry="14" fill="#fff" opacity=".35"/>`) + k.ball(196, 200, 40, P.blue2) + h.dash("M56,160 H244", P.ink, 2.4) + h.dash("M56,240 H244", P.ink, 2.4)
      + h.who({ x: 266, y: 270, s: .55, age: "kid", top: P.gold, mood: "wow", arms: ["up", "up"], hair: "kid", hc: P.hair.brown }),
  })),
  la_forma_1: S((k, h) => ({
    bg: k.bg.kitchen() + h.counter(0, 196, 300),
    subj: h.tray(130, 186, 220) + h.glow(130, 160, 110, 30) + [[50, 166], [100, 160], [150, 166], [200, 160]].map(([x, y]) => h.star(x, y, 20, P.tan)).join("") + h.dots([[48, 164], [102, 158], [150, 168], [198, 162]], 3, P.brownD)
      + h.star(260, 140, 20, P.grayL),
  })),
  la_forma_2: S((k, h) => ({
    bg: k.bg.park(),
    subj: h.glow(150, 84, 80, 60) + h.heartCloud(150, 84, 1)
      + h.who({ x: 80, y: 240, s: .85, age: "kid", top: P.red, mood: "laugh", arms: ["down", "up"], hair: "pony", hc: P.hair.brown, dress: true }) + h.who({ x: 220, y: 240, s: .85, age: "kid", top: P.blue2, mood: "wow", arms: ["up", "down"], hair: "kid", hc: P.hair.black }),
  })),
  el_circulo_1: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.easel(110, 236, 120, 110, h.det("M110,96 a38,38 0 1 1 -0.1,0", P.red2, 6))
      + h.who({ x: 222, y: 240, s: .95, age: "kid", top: P.gold, mood: "happy", arms: ["point", "down"], hair: "kid", hc: P.hair.brown }) + k.R(158, 128, 14, 5, P.red2, 2),
  })),
  el_circulo_2: S((k, h) => ({
    bg: k.bg.park({ trees: false }),
    subj: h.glow(150, 210, 120, 40) + k.D(`<ellipse cx="150" cy="214" rx="110" ry="30" fill="none" stroke="${P.paper}" stroke-width="5" stroke-dasharray="14 10"/>`) + k.P("M256,206 l12,10 l-16,4Z", P.paper) + k.P("M44,222 l-12,-10 l16,-4Z", P.paper)
      + h.flip(150, k.dog(150, 232, .62, P.gold, P.brown)) + h.det("M206,226 q8,-6 16,0 M86,206 q-8,-6 -16,0", P.tan, 3),
  })),
  el_triangulo_1: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + k.R(0, 240, 300, 60, "#8d8f94", 0) + k.tree(250, 214, .6),
    subj: k.R(104, 120, 10, 120, P.grayD, 2) + h.glow(109, 92, 56, 52) + h.sign3(109, 92, 52, k.text(109, 116, "!", 40, P.ink)) + k.car(220, 290, P.blue2, .6),
  })),
  el_triangulo_2: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.glow(170, 130, 44, 44) + h.who({ x: 100, y: 240, top: P.teal, mood: "laugh", arms: ["down", "out"], hair: "pony", hc: P.hair.red, dress: true }) + k.line("M170,86 V96", P.ink, 1.6) + h.triangleInst(170, 140, 1) + k.L("M150,150 L180,120", P.grayD, 3) + h.notes(206, 90, P.purple),
  })),
  el_peso_1: S((k, h) => ({
    bg: k.bg.room({ wall: P.wallBlue, window: false, floor: P.tile }) + h.sink(250, 140, 80),
    subj: h.who({ x: 110, y: 228, top: P.red, mood: "wow", arms: ["down", "down"], hair: "short", hc: P.hair.brown }) + h.bathScale(110, 238, "") + h.glow(210, 160, 50, 30)
      + k.R(170, 140, 80, 40, P.dark, 6) + k.text(210, 168, "70 kg", 20, P.gold) + k.L("M170,170 L128,226", P.dark, 3),
  })),
  el_peso_2: S((k, h) => ({
    bg: k.bg.room({ wall: P.wallGreen, window: false }) + h.counter(0, 196, 300),
    subj: h.shopScale(100, 196, "4 kg", 120) + k.E(100, 148, 46, 14, P.blueL) + k.E(100, 136, 30, 14, P.white) + k.head({ x: 66, y: 132, r: 16, mood: "laugh", hair: "kid", hc: P.hair.blond, age: "kid" }) + h.glow(100, 186, 30, 14)
      + h.who({ x: 226, y: 290, s: .95, top: P.white, mood: "happy", arms: ["point", "down"], hair: "short", hc: P.hair.black, glasses: true }) + h.det("M214,150 q12,30 24,0", P.dark, 3),
  })),
  // ---------- verbs ----------
  parecer_1: S((k, h) => ({
    bg: k.bg.living({ frame: true }),
    subj: k.R(56, 140, 120, 60, P.purple, 18) + h.glow(116, 150, 60, 80) + h.who({ x: 116, y: 236, top: P.brown, mood: "tired", arms: ["down", "down"], legs: "sit", hair: "bald", hc: P.hair.white, must: true }) + k.R(44, 168, 24, 68, P.purple, 10) + k.R(164, 168, 24, 68, P.purple, 10) + h.zz(140, 92)
      + k.R(220, 196, 50, 10, P.woodL, 3) + k.R(240, 206, 10, 30, P.wood, 2) + h.mug(245, 196, P.gold, .7, "stripe"),
  })),
  parecer_2: S((k, h) => ({
    bg: k.bg.night() + k.tree(40, 236, .7),
    subj: h.glow(150, 150, 96, 84) + h.oldHouse(150, 236) + k.P("M230,80 q8,-10 16,0 q8,-10 16,0 q-8,4 -16,10 q-8,-6 -16,-10Z", P.dark),
  })),
  medir_1: S((k, h) => ({
    bg: k.bg.bedroom(),
    subj: h.heightChart(150, 60, 236) + h.glow(130, 156, 50, 86) + h.who({ x: 128, y: 240, age: "kid", top: P.red, mood: "happy", arms: ["down", "down"], hair: "kid", hc: P.hair.black }) + k.R(100, 84, 70, 7, P.gold, 2)
      + h.who({ x: 236, y: 240, top: P.teal, mood: "laugh", arms: ["up", "down"], hair: "long", hc: P.hair.brown, dress: true }),
  })),
  medir_2: S((k, h) => ({
    bg: k.bg.living({ frame: false }),
    subj: k.table(30, 170, 200, 54) + h.glow(130, 166, 104, 18) + k.R(36, 156, 184, 12, P.gold, 2) + h.det([...Array(18).keys()].map(i => `M${42 + i * 10},156 v${i % 5 ? 4 : 8}`).join(" "), P.ink, 1.4) + h.tapeBox(228, 160)
      + h.who({ x: 260, y: 300, s: .9, top: P.purple, mood: "happy", arms: ["point", "down"], hair: "short", hc: P.hair.brown }),
  })),
  pesar_1: S((k, h) => ({
    bg: k.bg.room({ wall: P.wall3, window: false, floor: P.tile }) + k.R(0, 40, 300, 40, P.blue, 0) + k.text(150, 68, "✈", 26, P.white),
    subj: h.shopScale(110, 236, "20 kg", 140) + h.glow(110, 150, 60, 60) + h.suitcase(110, 196, 80, 100, P.teal)
      + h.who({ x: 240, y: 240, top: P.gold, mood: "wow", arms: ["point", "down"], hair: "long", hc: P.hair.black, dress: true }),
  })),
  pesar_2: S((k, h) => ({
    bg: k.bg.store() + h.counter(0, 200, 300),
    subj: h.shopScale(96, 200, "1,5 kg", 120) + k.R(46, 152, 100, 10, P.gray, 4) + h.glow(96, 140, 54, 26) + k.fish(96, 140, 1.4, P.blue2)
      + h.who({ x: 226, y: 300, s: .95, top: P.white, mood: "happy", arms: ["point", "down"], hair: "short", hc: P.hair.brown, must: true }),
  })),
  romper_1: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: k.R(110, 30, 190, 206, P.yellow, 2) + h.glow(200, 100, 56, 50) + h.window(150, 56, 100, 90, true) + h.shards(200, 236) + k.ball(166, 96, 13, P.red2)
      + h.dash("M40,150 Q100,80 150,96", P.ink, 2) + h.who({ x: 50, y: 250, s: .75, age: "kid", top: P.blue2, mood: "wow", arms: ["head", "head"], hair: "kid", hc: P.hair.black }),
  })),
  romper_2: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.glow(150, 150, 96, 60) + h.who({ x: 150, y: 240, top: P.purple, mood: "angry", arms: ["out", "out"], hair: "long", hc: P.hair.brown, dress: true })
      + k.g("rotate(-14 70 140)", k.P("M50,110 H92 l-6,10 l6,10 l-6,10 l6,10 l-6,10 H50Z", P.white)) + k.g("rotate(14 230 140)", k.P("M252,110 H214 l-6,10 l6,10 l-6,10 l6,10 l-6,10 H252Z", P.white))
      + h.det("M120,120 l-10,-6 M180,120 l10,-6 M150,40 v0", P.ink, 2.4),
  })),
  // ---------- mismo ----------
  mismo_1: S((k, h) => ({
    bg: k.bg.living() + [40, 70, 250].map((x, i) => k.L(`M${x},120 v-40`, P.grayD, 1) + k.E(x, 66, 14, 18, [P.red2, P.gold, P.teal][i])).join(""),
    subj: h.glow(150, 160, 120, 80) + h.who({ x: 100, y: 240, top: P.teal, mood: "wow", arms: ["down", "point"], hair: "long", hc: P.hair.black, dress: true }) + h.dots([[92, 170], [110, 182], [96, 200], [114, 206]], 4, P.white)
      + h.who({ x: 200, y: 240, top: P.teal, mood: "wow", arms: ["point", "down"], hair: "bun", hc: P.hair.blond, dress: true }) + h.dots([[192, 170], [210, 182], [196, 200], [214, 206]], 4, P.white),
  })),
  mismo_2: S((k, h) => ({
    bg: k.bg.kitchen() + k.R(0, 236, 300, 64, P.tile, 0),
    subj: h.glow(150, 230, 50, 16) + h.bowl(150, 244, P.red2, 64) + k.g("rotate(28 100 240)", k.dog(100, 240, .6, P.brown, P.brownD)) + k.g("rotate(-28 200 240)", k.dog(200, 240, .6, P.gray, P.grayD)),
  })),
  // ---------- phrases ----------
  como_es_1: S((k, h) => ({
    bg: k.bg.park(),
    subj: h.who({ x: 76, y: 240, top: P.red, mood: "happy", arms: ["down", "out"], hair: "short", hc: P.hair.brown }) + k.text(140, 110, "?", 40, P.purple)
      + h.who({ x: 206, y: 240, top: P.teal, mood: "laugh", arms: ["down", "down"], hair: "long", hc: P.hair.black, dress: true }) + h.thought(210, 56, 110, 70, [206, 100]) + h.house(210, 80, 50, 34, P.yellow, P.red2, { cols: 1 }),
  })),
  como_es_2: S((k, h) => ({
    bg: k.bg.living({ frame: false }),
    subj: h.who({ x: 76, y: 240, top: P.gold, mood: "happy", arms: ["down", "out"], hair: "pony", hc: P.hair.red, dress: true }) + k.text(40, 84, "?", 40, P.purple)
      + h.who({ x: 206, y: 240, top: P.blue2, mood: "laugh", arms: ["point", "down"], hair: "short", hc: P.hair.black }) + h.glow(150, 130, 40, 50) + h.phone(150, 132, 1.5, k.dog(0, 20, .3, P.brown, P.brownD)),
  })),
  que_grande_1: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(20, 220, .6) + k.tree(284, 216, .6),
    subj: h.glow(150, 130, 130, 70) + h.mansion(150, 236) + h.who({ x: 236, y: 296, s: .6, top: P.red, mood: "wow", arms: ["up", "up"], hair: "short", hc: P.hair.brown }),
  })),
  que_grande_2: S((k, h) => ({
    bg: k.bg.living(),
    subj: h.glow(186, 140, 60, 100) + h.who({ x: 186, y: 240, s: 1.2, top: P.blue2, mood: "laugh", arms: ["down", "hip"], hair: "short", hc: P.hair.black })
      + h.who({ x: 90, y: 240, s: .8, top: P.purple, mood: "wow", arms: ["up", "up"], hair: "bun", hc: P.hair.white, glasses: true }),
  })),
};
