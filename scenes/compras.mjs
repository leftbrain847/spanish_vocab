// Scenes for the "compras" group: shopping and money.
// The kit has no counters, tills, money, tags, clothes or shop fronts, so the helpers below build them once.
// Every helper takes the kit first; y is the base (where the thing stands) unless noted.
import { PAL } from "../src/kit.mjs";

// ---------- settings ----------
const FL = 236;                       // floor line
const LOOK = {
  cy: 176,                            // default counter top
  staff: PAL.teal, badge: PAL.white,  // shop staff uniform
  tag: PAL.white, tagText: PAL.red2,
  notes: { 5: PAL.grayL, 10: PAL.red, 20: PAL.blue2, 50: PAL.orange, 100: PAL.leaf },
  coin: PAL.gold, coinRing: PAL.orange, coinMid: PAL.grayL,
  bag: PAL.tan, bagD: PAL.brown,
};
const SK = PAL.skin, HC = PAL.hair;
// recurring people
const ANA = { skin: SK[1], hair: "long", hc: HC.brown, top: PAL.purple, bottom: PAL.navy };
const LUIS = { skin: SK[2], hair: "short", hc: HC.black, top: PAL.blue2, bottom: PAL.dark };
const PAPA = { skin: SK[0], hair: "short", hc: HC.gray, must: true, top: PAL.green, bottom: PAL.brownD };
const ABU = { skin: SK[0], hair: "bun", hc: HC.gray, glasses: true, top: PAL.rose, bottom: PAL.grayD, dress: true };
const NINO = { skin: SK[1], hair: "kid", hc: HC.brown, top: PAL.orange, bottom: PAL.blue, age: "kid" };
const SOFI = { skin: SK[3], hair: "pony", hc: HC.black, top: PAL.gold, bottom: PAL.blue };

// hand positions, matching the kit's arm ends
const END = { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [-6, 112], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70], head: [-14, 140] };
const hand = (o, side) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1), a = (o.arms || ["down", "down"])[side], sg = side ? 1 : -1, [ex, ey] = END[a] || END.down; return [o.x + sg * ex * u, o.y - ey * u]; };
const headOf = (o) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return [o.x, o.y - 124 * u, (o.age === "kid" ? 25 : 22) * u]; };
// straight sticks as rects (a perfectly straight k.L loses its shadow)
const stick = (k, x, y1, y2, c, w) => k.R(x - w / 2, Math.min(y1, y2), w, Math.abs(y2 - y1), c, w / 2);

// ---------- people ----------
const who = (k, o) => k.person({ y: FL, ...o });
const staff = (k, o) => { const u = o.s || 1, x = o.x, y = o.y ?? FL; return k.person({ top: LOOK.staff, bottom: PAL.navy, ...o, y }) + k.R(x + 5 * u, y - 90 * u, 13 * u, 8 * u, LOOK.badge, 2); };
const baker = (k, o) => { const x = o.x, y = o.y ?? FL, [hx, hy, r] = headOf({ ...o, y }); return k.person({ top: PAL.white, bottom: PAL.grayD, ...o, y }) + k.R(x - r * .8, hy - r * 1.7, r * 1.6, r * .9, PAL.white, 6) + k.C(x - r * .5, hy - r * 1.7, r * .45, PAL.white) + k.C(x, hy - r * 1.85, r * .5, PAL.white) + k.C(x + r * .5, hy - r * 1.7, r * .45, PAL.white); };
const motion = (k, d, c = PAL.ink) => k.line(d, c, 2.6);
const arrowBack = (k, x1, y1, x2, y2, c = PAL.red2) => { const a = Math.atan2(y2 - y1, x2 - x1), mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 30; return k.L(`M${x1},${y1} Q${mx},${my} ${x2},${y2}`, c, 5) + k.P(`M${x2 + Math.cos(a + 2.6) * 0},${y2} l${Math.cos(a + 2.5) * 16},${Math.sin(a + 2.5) * 16} l${Math.cos(a - 2.5) * 16 - Math.cos(a + 2.5) * 16},${Math.sin(a - 2.5) * 16 - Math.sin(a + 2.5) * 16}Z`, c); };

// ---------- money ----------
const coin = (k, x, y, r = 9, val = "") => k.C(x, y, r, LOOK.coin) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .66}" fill="none" stroke="${LOOK.coinRing}" stroke-width="${Math.max(1.4, r * .12)}"/>`) + (val ? k.text(x, y + r * .32, val, r * .9, PAL.brownD) : "");
const coin2 = (k, x, y, r = 12, val = "2") => k.C(x, y, r, LOOK.coin) + k.C(x, y, r * .68, LOOK.coinMid) + k.text(x, y + r * .26, val, r * .78, PAL.dark);
const bill = (k, x, y, val = "10", o = {}) => {
  const w = o.w || 46, h = w * .54, c = LOOK.notes[val] || PAL.leaf;
  const body = k.R(x - w / 2, y - h / 2, w, h, c, 3) + k.D(`<rect x="${x - w / 2 + 3}" y="${y - h / 2 + 3}" width="${w - 6}" height="${h - 6}" rx="2" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/><circle cx="${x - w * .26}" cy="${y}" r="${h * .26}" fill="#fff" opacity=".45"/>`) + k.text(x + w * .14, y + h * .2, `${val}€`, h * .5, PAL.ink);
  return o.rot ? k.g(`rotate(${o.rot} ${x} ${y})`, body) : body;
};
const card = (k, x, y, o = {}) => {
  const w = o.w || 48, h = w * .63, c = o.c || PAL.blue;
  const body = k.R(x - w / 2, y - h / 2, w, h, c, 4) + k.D(`<rect x="${x - w * .38}" y="${y - h * .2}" width="${w * .2}" height="${h * .3}" rx="2" fill="${PAL.gold}"/><path d="M${x - w * .38},${y + h * .28} h${w * .7}" stroke="#fff" stroke-opacity=".8" stroke-width="${h * .08}" stroke-dasharray="${w * .1} ${w * .04}"/>`);
  return o.rot ? k.g(`rotate(${o.rot} ${x} ${y})`, body) : body;
};
// wallet: closed, or open flat (two halves); notes peek out of the top when given
const wallet = (k, x, y, o = {}) => {
  const c = o.c || PAL.brownD, cL = PAL.brown;
  if (!o.open) return (o.notes || []).map(([v, dx, rot]) => bill(k, x + dx, y - 22, v, { w: 40, rot })).join("") + k.R(x - 30, y - 22, 60, 42, c, 6) + k.D(`<path d="M${x - 30},${y - 6} h60" stroke="${cL}" stroke-width="2"/><rect x="${x - 26}" y="${y - 18}" width="52" height="34" rx="4" fill="none" stroke="${cL}" stroke-width="1.4" stroke-dasharray="3 3"/>`);
  const w = o.w || 56, h = w * .72;
  return (o.notes || []).map(([v, dx, rot]) => bill(k, x + dx, y - h / 2 + 2, v, { w: w * .74, rot })).join("")
    + k.R(x - w, y - h / 2, w, h, c, 6) + k.R(x, y - h / 2, w, h, c, 6)
    + k.R(x - w + 6, y - h / 2 + 8, w - 12, h * .3, cL, 3) + k.R(x - w + 6, y + 2, w - 12, h * .3, cL, 3) + k.R(x + 6, y - h / 2 + 10, w - 12, h - 20, cL, 4)
    + k.D(`<path d="M${x},${y - h / 2 + 4} V${y + h / 2 - 4}" stroke="${PAL.ink}" stroke-opacity=".35" stroke-width="2"/>`);
};
const piggy = (k, x, base, s = 1, c = PAL.rose) => {
  const X = (v) => x + v * s, Y = (v) => base - v * s;
  return k.R(X(-24), Y(16), 10 * s, 16 * s, c, 3) + k.R(X(12), Y(16), 10 * s, 16 * s, c, 3)
    + k.L(`M${X(-36)},${Y(30)} q${-10 * s},${-4 * s} ${-6 * s},${-12 * s}`, c, 3 * s)
    + k.E(X(0), Y(34), 38 * s, 26 * s, c) + k.P(`M${X(-14)},${Y(54)} l${-4 * s},${-16 * s} l${14 * s},${8 * s}Z`, c) + k.P(`M${X(10)},${Y(56)} l${2 * s},${-16 * s} l${10 * s},${12 * s}Z`, c)
    + k.E(X(36), Y(32), 9 * s, 11 * s, PAL.pink)
    + k.D(`<circle cx="${X(20)}" cy="${Y(42)}" r="${2.6 * s}" fill="${PAL.ink}"/><circle cx="${X(34)}" cy="${Y(32)}" r="${1.8 * s}" fill="${PAL.redD}"/><circle cx="${X(39)}" cy="${Y(32)}" r="${1.8 * s}" fill="${PAL.redD}"/><rect x="${X(-10)}" y="${Y(61)}" width="${20 * s}" height="${4 * s}" rx="2" fill="${PAL.ink}"/>`);
};

// ---------- shop furniture ----------
const counter = (k, x, w, o = {}) => { const y = o.y ?? LOOK.cy, P = PAL; return k.R(x, y, w, 12, o.top || P.woodLL, 3) + k.R(x + 4, y + 12, w - 8, FL - y - 12, o.c || P.wood, 2) + k.D([...Array(Math.max(1, Math.floor((w - 8) / 52)))].map((_, i) => `<rect x="${x + 14 + i * 52}" y="${y + 22}" width="38" height="${FL - y - 34}" rx="3" fill="none" stroke="${P.woodL}" stroke-width="2.5"/>`).join("")); };
// cash register standing on y (a counter top); txt shows on its screen
const register = (k, x, y, txt = "", o = {}) => {
  let g = k.R(x - 5, y - 48, 10, 16, PAL.dark, 2) + k.R(x - 28, y - 70, 56, 24, PAL.dark, 4) + (txt ? k.text(x, y - 52, txt, 13, PAL.gold) : "");
  g += k.P(`M${x - 36},${y} L${x - 30},${y - 34} H${x + 30} L${x + 36},${y}Z`, PAL.grayD) + k.D([0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${x - 22 + c * 12}" y="${y - 28 + r * 8}" width="8" height="5" rx="1.5" fill="${PAL.grayL}"/>`).join("")).join(""));
  if (o.drawer) g += k.R(x - 44, y - 2, 88, 22, PAL.gray, 3) + k.D([0, 1, 2, 3].map((i) => `<rect x="${x - 40 + i * 21}" y="${y + 2}" width="18" height="14" rx="2" fill="${PAL.grayD}"/>`).join(""));
  return g;
};
const terminal = (k, x, y, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 14, y - 46, 28, 46, PAL.dark, 5) + k.R(x - 10, y - 42, 20, 13, PAL.blueL, 2) + k.D([0, 1, 2].map((r) => [0, 1, 2].map((c) => `<circle cx="${x - 7 + c * 7}" cy="${y - 22 + r * 7}" r="2" fill="${PAL.grayL}"/>`).join("")).join("")));
// price tag with a notch and a hole; o.str = [x, y] it hangs from
const tag = (k, x, y, txt, o = {}) => {
  const s = o.size || 14, w = Math.max(30, txt.length * s * .62 + 18), h = s * 1.75, l = x - w / 2;
  const body = k.P(`M${l + 10},${y - h / 2} H${l + w} V${y + h / 2} H${l + 10} L${l},${y}Z`, o.c || LOOK.tag) + k.D(`<circle cx="${l + 8}" cy="${y}" r="2.4" fill="${PAL.grayD}"/>`) + k.text(x + 5, y + s * .36, txt, s, o.tc || LOOK.tagText);
  return (o.str ? k.line(`M${l + 8},${y} L${o.str[0]},${o.str[1]}`, PAL.grayD, 1.4) : "") + (o.rot ? k.g(`rotate(${o.rot} ${x} ${y})`, body) : body);
};
// reduced price: old price struck through, new price big
const saleTag = (k, x, y, old, neu, o = {}) => {
  const s = o.s || 1, w = 74 * s, h = 52 * s, l = x - w / 2;
  const body = k.P(`M${l + 12 * s},${y - h / 2} H${l + w} V${y + h / 2} H${l + 12 * s} L${l},${y}Z`, LOOK.tag) + k.D(`<circle cx="${l + 9 * s}" cy="${y}" r="${2.6 * s}" fill="${PAL.grayD}"/>`)
    + k.text(x + 6 * s, y - 6 * s, old, 14 * s, PAL.grayD) + k.line(`M${x - 18 * s},${y - 9 * s} L${x + 30 * s},${y - 15 * s}`, PAL.ink, 2.6 * s) + k.text(x + 6 * s, y + 18 * s, neu, 20 * s, PAL.red2);
  return (o.str ? k.line(`M${l + 9 * s},${y} L${o.str[0]},${o.str[1]}`, PAL.grayD, 1.4) : "") + (o.rot ? k.g(`rotate(${o.rot} ${x} ${y})`, body) : body);
};
const sign = (k, x, y, w, h, txt, o = {}) => k.R(x - w / 2, y, w, h, o.c || PAL.red2, o.r ?? 4) + k.text(x, y + h / 2 + (o.size || 14) * .36, txt, o.size || 14, o.tc || PAL.white);
// a plate hanging from a nail (door signs)
const plate = (k, x, y, txt, c = PAL.leafD, size = 12) => { const w = Math.max(56, txt.length * size * .7 + 14); return k.line(`M${x - w / 2 + 8},${y} L${x},${y - 14} L${x + w / 2 - 8},${y}`, PAL.dark, 1.6) + k.C(x, y - 14, 2.4, PAL.dark) + sign(k, x, y, w, size * 1.9, txt, { c, size }); };
const star = (k, x, y, r, c, txt, size = 16, tc = PAL.white) => k.P([...Array(24)].map((_, i) => { const a = i * Math.PI / 12, rr = i % 2 ? r * .8 : r; return `${i ? "L" : "M"}${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`; }).join(" ") + "Z", c) + k.text(x, y + size * .36, txt, size, tc);
const receipt = (k, x, y, len, w = 30) => { const zig = [...Array(6)].map((_, i) => `l${-w / 6 / 2},4 l${-w / 6 / 2},-4`).join(" "); return k.P(`M${x - w / 2},${y} H${x + w / 2} V${y + len} ${zig}Z`, PAL.white) + k.D([...Array(Math.floor((len - 10) / 9))].map((_, i) => `<path d="M${x - w / 2 + 5},${y + 8 + i * 9} h${i % 3 === 2 ? w * .4 : w - 16} M${x + w / 2 - 9},${y + 8 + i * 9} h4" stroke="${PAL.gray}" stroke-width="2"/>`).join("")); };
const clockAt = (k, x, y, r, h, m = 0) => { const ah = ((h % 12) + m / 60) * Math.PI / 6, am = m * Math.PI / 30; return k.C(x, y, r, PAL.paper) + k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${PAL.dark}" stroke-width="3"/>` + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${(x + Math.sin(a) * r * .78).toFixed(1)}" cy="${(y - Math.cos(a) * r * .78).toFixed(1)}" r="1.5" fill="${PAL.dark}"/>`; }).join("") + `<path d="M${x},${y} L${(x + Math.sin(am) * r * .7).toFixed(1)},${(y - Math.cos(am) * r * .7).toFixed(1)}" stroke="${PAL.dark}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x},${y} L${(x + Math.sin(ah) * r * .46).toFixed(1)},${(y - Math.cos(ah) * r * .46).toFixed(1)}" stroke="${PAL.dark}" stroke-width="3.4" stroke-linecap="round"/>`); };
const calendarPage = (k, x, y, w, head, o = {}) => k.R(x, y, w, w * 1.05, PAL.white, 3) + k.R(x, y, w, w * .3, o.c || PAL.red2, 3) + k.text(x + w / 2, y + w * .22, head, w * .17, PAL.white) + k.D([...Array(4)].map((_, r) => [...Array(5)].map((_, c) => `<rect x="${x + 5 + c * (w - 10) / 5}" y="${y + w * .38 + r * w * .16}" width="${(w - 10) / 5 - 3}" height="${w * .12}" fill="${(o.cross || 0) > r * 5 + c ? PAL.red2 : PAL.grayL}" opacity="${(o.cross || 0) > r * 5 + c ? .8 : 1}"/>`).join("")).join(""));

// ---------- clothes ----------
const tshirt = (k, x, y, w, c) => k.P(`M${x - w * .2},${y} L${x - w * .5},${y + w * .2} L${x - w * .38},${y + w * .4} L${x - w * .3},${y + w * .34} V${y + w * .98} H${x + w * .3} V${y + w * .34} L${x + w * .38},${y + w * .4} L${x + w * .5},${y + w * .2} L${x + w * .2},${y} Q${x},${y + w * .16} ${x - w * .2},${y}Z`, c);
const coat = (k, x, y, w, c) => k.P(`M${x - w * .2},${y} L${x - w * .48},${y + w * .14} L${x - w * .56},${y + w * .92} H${x - w * .4} L${x - w * .34},${y + w * .42} V${y + w * 1.34} H${x + w * .34} V${y + w * .42} L${x + w * .4},${y + w * .92} H${x + w * .56} L${x + w * .48},${y + w * .14} L${x + w * .2},${y} L${x},${y + w * .36}Z`, c)
  + k.D(`<path d="M${x},${y + w * .36} V${y + w * 1.34}" stroke="#0003" stroke-width="2"/>` + [0, 1, 2].map((i) => `<circle cx="${x + w * .07}" cy="${y + w * (.5 + i * .25)}" r="${w * .035}" fill="${PAL.ink}" opacity=".6"/>`).join(""));
const dress = (k, x, y, w, c) => k.P(`M${x - w * .18},${y} L${x - w * .28},${y + w * .1} L${x - w * .2},${y + w * .5} L${x - w * .5},${y + w * 1.3} H${x + w * .5} L${x + w * .2},${y + w * .5} L${x + w * .28},${y + w * .1} L${x + w * .18},${y} Q${x},${y + w * .16} ${x - w * .18},${y}Z`, c) + k.D(`<path d="M${x - w * .2},${y + w * .5} H${x + w * .2}" stroke="#fff" stroke-opacity=".6" stroke-width="${w * .06}"/>`);
const hanger = (k, x, y, w) => k.L(`M${x},${y - 3} V${y - 9} q0,-6 5,-6 q5,0 5,5`, PAL.grayD, 2.2) + k.L(`M${x},${y - 5} L${x - w * .42},${y + w * .06} M${x},${y - 5} L${x + w * .42},${y + w * .06}`, PAL.grayD, 2.4);
const onHanger = (k, kind, x, y, w, c) => hanger(k, x, y, w) + ({ shirt: tshirt, coat, dress }[kind])(k, x, y, w, c);
const rail = (k, x0, x1, y) => k.R(x0, y - 3, x1 - x0, 6, PAL.grayD, 3) + stick(k, x0 + 4, y, FL, PAL.grayD, 5) + stick(k, x1 - 4, y, FL, PAL.grayD, 5) + k.R(x0 - 10, FL - 5, 28, 5, PAL.dark, 2) + k.R(x1 - 18, FL - 5, 28, 5, PAL.dark, 2);
const shoe = (k, x, base, c = PAL.red2, s = 1, flip = false) => { const g = k.P(`M${x - 22 * s},${base} V${base - 14 * s} Q${x - 22 * s},${base - 26 * s} ${x - 10 * s},${base - 26 * s} H${x + 2 * s} Q${x + 6 * s},${base - 14 * s} ${x + 16 * s},${base - 12 * s} Q${x + 24 * s},${base - 10 * s} ${x + 24 * s},${base}Z`, c) + k.R(x - 22 * s, base - 4 * s, 46 * s, 5 * s, PAL.ink, 2) + k.D(`<path d="M${x - 6 * s},${base - 22 * s} l6,4 M${x - 2 * s},${base - 18 * s} l6,4" stroke="#fff" stroke-width="${1.6 * s}"/>`); return flip ? k.g(`translate(${2 * x},0) scale(-1,1)`, g) : g; };
const shoeBox = (k, x, base, w = 70, c = PAL.orange, open = false) => k.R(x - w / 2, base - w * .42, w, w * .42, c, 3) + (open ? k.R(x - w / 2 - 4, base - w * .42 - 6, w + 8, 8, PAL.white, 3) : k.R(x - w / 2 - 4, base - w * .5, w + 8, w * .14, c, 3) + k.D(`<rect x="${x - w * .2}" y="${base - w * .32}" width="${w * .4}" height="${w * .16}" rx="2" fill="#fff" opacity=".7"/>`));
const handbag = (k, x, y, c = PAL.red2) => k.L(`M${x - 14},${y - 2} q14,-26 28,0`, PAL.brownD, 4) + k.P(`M${x - 24},${y} H${x + 24} L${x + 20},${y + 30} H${x - 20}Z`, c) + k.D(`<path d="M${x - 24},${y + 8} H${x + 24}" stroke="#0003" stroke-width="2"/><rect x="${x - 4}" y="${y + 5}" width="8" height="7" rx="2" fill="${PAL.gold}"/>`);
const mirror = (k, x, y, w, h) => k.R(x, y, w, h, PAL.woodL, Math.min(w, h) * .2) + k.R(x + 6, y + 6, w - 12, h - 12, PAL.blueL, Math.min(w, h) * .16) + k.D(`<path d="M${x + 14},${y + 30} l16,-16 M${x + 14},${y + 50} l28,-28" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/>`);

// ---------- goods ----------
const milk = (k, x, base, s = 1) => k.P(`M${x - 12 * s},${base} v${-44 * s} l${6 * s},${-10 * s} h${12 * s} l${6 * s},${10 * s} v${44 * s}Z`, PAL.white) + k.R(x - 12 * s, base - 30 * s, 24 * s, 14 * s, PAL.blue2, 2) + k.R(x - 6 * s, base - 62 * s, 12 * s, 8 * s, PAL.blue, 2);
const baguette = (k, x, y, len = 70, rot = -30) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - len / 2, y - 8, len, 16, PAL.tan, 8) + k.line(`M${x - len * .3},${y - 5} l8,10 M${x - len * .05},${y - 5} l8,10 M${x + len * .2},${y - 5} l8,10`, PAL.brown, 2.4));
const bottle = (k, x, base, s = 1, c = PAL.leafD, label = PAL.paper) => k.R(x - 10 * s, base - 44 * s, 20 * s, 44 * s, c, 6 * s) + k.R(x - 4 * s, base - 60 * s, 8 * s, 18 * s, c, 2) + k.R(x - 5 * s, base - 64 * s, 10 * s, 6 * s, PAL.red2, 2) + k.R(x - 10 * s, base - 30 * s, 20 * s, 14 * s, label, 1);
const orange = (k, x, y, r = 12) => k.C(x, y, r, PAL.orange) + k.D(`<circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .2}" fill="#fff" opacity=".4"/><circle cx="${x}" cy="${y - r * .82}" r="${r * .14}" fill="${PAL.leafD}"/>`);
const tomato = (k, x, y, r = 11) => k.C(x, y, r, PAL.red2) + k.P(`M${x - r * .5},${y - r * .8} L${x},${y - r * .6} L${x + r * .5},${y - r * .8} L${x + r * .2},${y - r * .5} L${x},${y - r * 1.1} L${x - r * .2},${y - r * .5}Z`, PAL.leaf);
const apple = (k, x, y, s = .4, c = PAL.red2) => k.food.apple(x, y, s, c);
const crate = (k, x, y, w, fill, h = 26) => fill + k.R(x, y - h, w, h, PAL.woodLL, 3) + k.D(`<path d="M${x + 4},${y - h / 2} H${x + w - 4}" stroke="${PAL.woodL}" stroke-width="2.4"/>`);
const pile = (k, x, y, w, fn, r) => { let g = ""; const n = Math.floor(w / (r * 1.9)); for (let i = 0; i < n; i++) g += fn(k, x + r + i * r * 1.9, y - r * .6, r); for (let i = 0; i < n - 1; i++) g += fn(k, x + r * 1.95 + i * r * 1.9, y - r * 2, r); return g; };
const cheeseW = (k, x, y, s = 1) => k.food.cheese(x, y, s);
const bouquet = (k, x, y, s = 1) => { const fl = [[-14, -40, PAL.red2], [0, -48, PAL.gold], [14, -40, PAL.pink], [-7, -30, PAL.lilac], [8, -30, PAL.red]]; return fl.map(([dx, dy]) => k.L(`M${x},${y} L${x + dx * s * .6},${y + dy * s + 10}`, PAL.leafD, 2.6 * s)).join("") + fl.map(([dx, dy, c]) => k.C(x + dx * s, y + dy * s, 8 * s, c) + k.D(`<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${3 * s}" fill="${PAL.gold}"/>`)).join("") + k.P(`M${x - 12 * s},${y - 20 * s} L${x + 12 * s},${y - 20 * s} L${x + 4 * s},${y + 8 * s} H${x - 4 * s}Z`, PAL.paper); };
const bucket = (k, x, base, s = 1) => bouquet(k, x, base - 34, s) + k.P(`M${x - 18},${base - 36} H${x + 18} L${x + 14},${base} H${x - 14}Z`, PAL.gray) + k.D(`<path d="M${x - 17},${base - 28} H${x + 17}" stroke="${PAL.grayL}" stroke-width="2"/>`);
const cone = (k, x, y, c = PAL.rose, s = 1) => k.C(x, y - 4 * s, 13 * s, c) + k.P(`M${x - 12 * s},${y} H${x + 12 * s} L${x},${y + 34 * s}Z`, PAL.tan) + k.D(`<path d="M${x - 8 * s},${y + 4 * s} l14,14 M${x + 8 * s},${y + 4 * s} l-14,14" stroke="${PAL.brown}" stroke-width="1.4"/>`);
const jar = (k, x, base, cols) => k.R(x - 20, base - 52, 40, 52, PAL.blueL, 10) + k.R(x - 14, base - 60, 28, 10, PAL.red2, 3) + k.D(cols.map((c, i) => `<circle cx="${x - 10 + (i % 3) * 10}" cy="${base - 10 - Math.floor(i / 3) * 10}" r="5" fill="${c}"/>`).join(""));
const lolly = (k, x, y, c = PAL.pink) => stick(k, x, y, y + 34, PAL.white, 3) + k.C(x, y, 11, c) + k.D(`<path d="M${x - 6},${y} a6,6 0 1 1 6,6 a3,3 0 1 1 -3,-3" fill="none" stroke="#fff" stroke-width="2"/>`);
const balloon = (k, x, y, c, sx, sy) => k.line(`M${x},${y + 22} q-6,20 ${sx - x},${sy - y - 22}`, PAL.grayD, 1.4) + k.E(x, y, 17, 21, c) + k.P(`M${x - 4},${y + 24} h8 l-4,-5Z`, c) + k.D(`<ellipse cx="${x - 6}" cy="${y - 8}" rx="4" ry="7" fill="#fff" opacity=".45"/>`);
const bear = (k, x, base, s = 1, c = PAL.brown) => k.E(x, base - 22 * s, 20 * s, 22 * s, c) + k.C(x - 15 * s, base - 64 * s, 8 * s, c) + k.C(x + 15 * s, base - 64 * s, 8 * s, c) + k.C(x, base - 52 * s, 18 * s, c) + k.E(x, base - 46 * s, 8 * s, 6 * s, PAL.tan) + k.E(x - 20 * s, base - 30 * s, 7 * s, 10 * s, c, 30) + k.E(x + 20 * s, base - 30 * s, 7 * s, 10 * s, c, -30) + k.D(`<circle cx="${x - 6 * s}" cy="${base - 56 * s}" r="${2.2 * s}" fill="${PAL.ink}"/><circle cx="${x + 6 * s}" cy="${base - 56 * s}" r="${2.2 * s}" fill="${PAL.ink}"/><circle cx="${x}" cy="${base - 48 * s}" r="${2.4 * s}" fill="${PAL.ink}"/>`);
const phone = (k, x, base, s = 1) => k.R(x - 16 * s, base - 62 * s, 32 * s, 58 * s, PAL.dark, 6 * s) + k.R(x - 12 * s, base - 56 * s, 24 * s, 44 * s, PAL.blueL, 3) + k.D(`<circle cx="${x}" cy="${base - 8 * s}" r="${2 * s}" fill="${PAL.grayL}"/><rect x="${x - 8 * s}" y="${base - 50 * s}" width="${7 * s}" height="${7 * s}" rx="1.5" fill="${PAL.gold}"/><rect x="${x + 1 * s}" y="${base - 50 * s}" width="${7 * s}" height="${7 * s}" rx="1.5" fill="${PAL.pink}"/><rect x="${x - 8 * s}" y="${base - 40 * s}" width="${7 * s}" height="${7 * s}" rx="1.5" fill="${PAL.teal}"/><rect x="${x + 1 * s}" y="${base - 40 * s}" width="${7 * s}" height="${7 * s}" rx="1.5" fill="${PAL.purple}"/>`) + k.R(x - 20 * s, base - 4 * s, 40 * s, 5 * s, PAL.grayD, 2);
const watch = (k, x, y, c = PAL.brown, face = PAL.white) => k.R(x - 5, y - 16, 10, 32, c, 3) + k.C(x, y, 9, PAL.gold) + k.C(x, y, 6.5, face) + k.line(`M${x},${y} v-4 M${x},${y} l3,1`, PAL.ink, 1.2);
const scale = (k, x, base, txt) => k.R(x - 36, base - 30, 72, 30, PAL.white, 6) + k.R(x - 24, base - 24, 48, 16, PAL.dark, 3) + k.text(x, base - 11, txt, 12, PAL.gold) + k.R(x - 5, base - 38, 10, 9, PAL.grayD, 2) + k.E(x, base - 40, 42, 7, PAL.grayL);
const bike = (k, x, base, s = 1, c = PAL.teal) => { const r = 26 * s, ry = base - r, wl = (cx) => k.L(`M${cx - r},${ry} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0`, PAL.dark, 5 * s); const rx = x - 40 * s, fx = x + 40 * s, cx = x - 4 * s, sx = x - 14 * s, sy = base - 72 * s, hx = x + 28 * s, hy = base - 76 * s;
  return wl(rx) + wl(fx) + k.L(`M${rx},${ry} L${cx},${ry} L${sx},${sy} L${rx},${ry} M${cx},${ry} L${hx - 4 * s},${hy + 12 * s} L${sx},${sy} M${hx - 4 * s},${hy + 12 * s} L${fx},${ry}`, c, 5 * s) + k.L(`M${hx - 4 * s},${hy + 12 * s} L${hx},${hy} l${10 * s},${-4 * s}`, PAL.dark, 4 * s) + k.E(sx - 2 * s, sy - 4 * s, 12 * s, 4 * s, PAL.dark) + k.C(cx, ry, 5 * s, PAL.grayD); };
// supermarket trolley; items are drawn first so the basket hides their bottoms; handle on the left
const cart = (k, x, base, items = "", s = 1) => {
  const X = (v) => x + v * s, Y = (v) => base - v * s, P = PAL;
  return items + k.L(`M${X(-40)},${Y(40)} L${X(-30)},${Y(14)} L${X(36)},${Y(14.5)} L${X(42)},${Y(40)}`, P.grayD, 3.4 * s)
    + k.P(`M${X(-50)},${Y(92)} H${X(54)} L${X(44)},${Y(40)} H${X(-40)}Z`, P.grayL)
    + k.D(`<path d="${[1, 2, 3, 4, 5, 6, 7].map((i) => `M${X(-50 + i * 13)},${Y(92)} L${X(-48 + i * 12)},${Y(40)}`).join(" ")} M${X(-46)},${Y(74)} H${X(50)} M${X(-43)},${Y(56)} H${X(47)}" stroke="${P.gray}" stroke-width="2"/>`)
    + k.L(`M${X(-50)},${Y(92)} L${X(-62)},${Y(100)}`, P.grayD, 4 * s) + k.R(X(-72), Y(105), 16 * s, 9 * s, P.red2, 3)
    + k.C(X(-30), Y(7), 7 * s, P.dark) + k.C(X(34), Y(7), 7 * s, P.dark);
};
const handle = (x, base, s = 1) => [x - 64 * s, base - 102 * s];   // where a pushing hand goes
const shopBag = (k, x, base, o = {}) => {
  const w = o.w || 46, h = o.h || 50, c = o.c || LOOK.bag;
  return (o.items || "") + k.L(`M${x - w * .24},${base - h} C${x - w * .24},${base - h - 20} ${x + w * .24},${base - h - 20} ${x + w * .24},${base - h}`, o.hc || LOOK.bagD, 3)
    + k.P(`M${x - w / 2},${base} L${x - w / 2 + 3},${base - h} H${x + w / 2 - 3} L${x + w / 2},${base}Z`, c) + k.D(`<path d="M${x - w / 2 + 3},${base - h + 8} H${x + w / 2 - 3}" stroke="#0002" stroke-width="2"/>`) + (o.logo ? k.text(x, base - h * .4, o.logo, 11, PAL.white) : "");
};
// a bag hanging from a hand at (hx, hy)
const bagAt = (k, hx, hy, o = {}) => shopBag(k, hx, hy + 14 + (o.h || 44), { h: 44, w: 40, ...o });

// ---------- settings ----------
const wall = (c) => `<rect width="300" height="300" fill="${c}"/>`;
const floorTiles = (c = PAL.tile) => `<rect y="${FL}" width="300" height="${300 - FL}" fill="${c}"/>` + [...Array(7)].map((_, i) => `<path d="M${i * 50},${FL} V300" stroke="#fff" stroke-width="2" opacity=".6"/>`).join("");
const store = (k) => k.bg.store();
// a clothes shop: folded shirts on wall shelves
const clothesBg = (k, o = {}) => {
  const cols = [PAL.red2, PAL.blue2, PAL.gold, PAL.teal, PAL.pink, PAL.lilac, PAL.leaf, PAL.navy];
  let s = wall(o.wall || PAL.wallBlue);
  [70, 128].forEach((y, r) => { s += `<rect x="10" y="${y}" width="280" height="7" fill="${PAL.woodL}"/>`; for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) s += `<rect x="${18 + i * 39}" y="${y - 9 - j * 9}" width="30" height="8" rx="2" fill="${cols[(i + j + r * 3) % 8]}" stroke="#0001"/>`; });
  return s + floorTiles(PAL.floor);
};
const bakeryBg = (k) => { let s = wall(PAL.cream) + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M0,${150 + i * 14} H300" stroke="${PAL.tile}" stroke-width="2"/>`).join(""); [70, 124].forEach((y) => { s += `<rect x="12" y="${y}" width="276" height="7" fill="${PAL.woodL}"/>`; s += [0, 1, 2, 3, 4].map((i) => k.food.bread(48 + i * 52, y, .45)).join(""); }); return s + floorTiles(PAL.floor); };
const shelfBg = (k, items, o = {}) => { let s = wall(o.wall || PAL.wall3); [72, 136].forEach((y, r) => { s += `<rect x="10" y="${y}" width="280" height="8" fill="${PAL.woodL}"/>` + items(y, r); }); return s + floorTiles(o.floor || PAL.floor); };
const streetBg = (k) => k.bg.street();
const marketBg = (k) => k.bg.street() + `<rect y="${FL}" width="300" height="64" fill="${PAL.grayL}"/>` + [...Array(7)].map((_, i) => `<path d="M${i * 50},${FL} V300" stroke="${PAL.gray}" stroke-width="2"/>`).join("");
// market stall: two poles, a striped awning, goods on a table; vendor drawn before it stands behind
const stall = (k, x, w, goods = "", c = PAL.red2, o = {}) => {
  const top = o.top ?? 70, ty = FL - 66, n = 7, sw = (w + 12) / n;
  return stick(k, x + 6, top, FL, PAL.wood, 6) + stick(k, x + w - 6, top, FL, PAL.wood, 6)
    + k.R(x - 6, top - 24, w + 12, 26, c, 3) + k.D([...Array(n)].map((_, i) => i % 2 ? `<rect x="${x - 6 + i * sw}" y="${top - 24}" width="${sw}" height="26" fill="${PAL.white}"/>` : "").join(""))
    + [...Array(n)].map((_, i) => k.P(`M${x - 6 + i * sw},${top + 2} h${sw} q${-sw / 2},12 ${-sw},0Z`, i % 2 ? PAL.white : c)).join("")
    + goods + k.R(x, ty, w, 12, PAL.woodL, 3) + k.R(x + 6, ty + 12, w - 12, FL - ty - 12, PAL.woodLL, 3);
};
// shop front with a sign board, optional awning, a window and a door; returns { s, win:[x,y,w,h], door:[x,w] }
const front = (k, x, w, o = {}) => {
  const y0 = o.y0 ?? 76, P = PAL;
  let s = k.R(x, y0, w, FL - y0, o.wall || P.cream, 2) + k.R(x - 6, y0 - 32, w + 12, 32, o.board || P.wood, 3) + k.text(x + w / 2, y0 - 10, o.sign || "TIENDA", o.signSize || 17, o.signC || P.paper);
  if (o.awning !== false) { const n = 8, sw = (w + 12) / n, cols = o.stripes || [P.red2, P.white]; s += [...Array(n)].map((_, i) => k.P(`M${x - 6 + i * sw},${y0} h${sw} v18 q${-sw / 2},10 ${-sw},0Z`, cols[i % 2])).join(""); }
  const dw = o.dw ?? 58, dx = o.doorLeft ? x + 14 : x + w - dw - 14, dh = o.dh ?? 118;
  const wx = o.doorLeft ? dx + dw + 14 : x + 14, ww = w - dw - 42, wy = y0 + 36, wh = FL - wy - 22;
  if (o.window !== false) s += k.R(wx, wy, ww, wh, P.paper, 3) + k.D(`<rect x="${wx + 5}" y="${wy + 5}" width="${ww - 10}" height="${wh - 10}" fill="${o.glass || P.sun}"/>`);
  if (o.shutter) s += k.R(dx - 2, FL - dh - 4, dw + 4, dh + 4, P.gray, 2) + k.D([...Array(Math.floor(dh / 9))].map((_, i) => `<path d="M${dx},${FL - dh + i * 9 + 4} h${dw}" stroke="${P.grayD}" stroke-width="2"/>`).join(""));
  else s += k.door(dx, FL, dw, dh, o.doorC || P.woodL, o.open || 0);
  return { s, win: [wx, wy, ww, wh], door: [dx, dw, dh] };
};
const snow = (k, n = 14) => k.D([...Array(n)].map((_, i) => `<circle cx="${(i * 67) % 290 + 6}" cy="${(i * 41) % 200 + 10}" r="${2 + (i % 3)}" fill="#fff"/>`).join(""));

export default {
  comprar_1: (k) => ({
    bg: clothesBg(k),
    subj: staff(k, { x: 222, arms: ["out", "down"], skin: SK[3], hair: "short", hc: HC.black }) + counter(k, 150, 150) + register(k, 276, LOOK.cy, "12 €")
      + who(k, { x: 92, arms: ["down", "out"], mood: "laugh", ...ANA }) + onHanger(k, "shirt", 156, 150, 50, PAL.blue2) + tag(k, 178, 206, "12 €", { size: 11, str: [170, 190] }),
  }),
  comprar_2: (k) => ({
    bg: marketBg(k),
    subj: who(k, { x: 214, arms: ["out", "down"], skin: SK[2], hair: "short", hc: HC.black, top: PAL.red2, hat: "cap" })
      + stall(k, 150, 146, crate(k, 158, FL - 66, 62, pile(k, 160, FL - 72, 58, orange, 10)) + crate(k, 226, FL - 66, 64, pile(k, 228, FL - 72, 60, (k, x, y, r) => apple(k, x, y, r / 34), 10)), PAL.leaf)
      + who(k, { x: 76, arms: ["down", "out"], mood: "happy", ...PAPA }) + coin(k, 140, 140, 8)
      + bagAt(k, 46, 184, { items: orange(k, 38, 202, 11) + apple(k, 56, 200, .32) }),
  }),
  vender_1: (k) => ({
    bg: streetBg(k),
    subj: k.R(150, 176, 130, 12, PAL.woodL, 3) + k.R(156, 188, 118, 30, PAL.woodLL, 3) + k.C(170, 224, 12, PAL.dark) + k.C(260, 224, 12, PAL.dark)
      + bucket(k, 176, 176) + bucket(k, 214, 176) + bucket(k, 252, 176) + tag(k, 214, 206, "3 €", { size: 13 })
      + who(k, { x: 106, arms: ["down", "out"], mood: "happy", ...PAPA, top: PAL.leafD, hat: "cap", hair: "short", hc: HC.brown, must: false, beard: true })
      + bouquet(k, 168, 150, 1.1) + who(k, { x: 40, s: .9, arms: ["down", "out"], mood: "laugh", ...SOFI }),
  }),
  vender_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(270, 206, .7),
    subj: bike(k, 186, FL, 1.25, PAL.teal) + k.line("M150,128 L162,112 L174,128", PAL.dark, 1.6) + k.R(122, 128, 80, 46, PAL.white, 4) + k.text(162, 146, "SE VENDE", 12, PAL.red2) + k.text(162, 166, "50 €", 15, PAL.ink)
      + who(k, { x: 70, arms: ["down", "point"], mood: "happy", ...LUIS }),
  }),
  precio_1: (k) => ({
    bg: clothesBg(k, { wall: PAL.wallGreen }),
    subj: rail(k, 136, 286, 120) + onHanger(k, "coat", 160, 124, 38, PAL.leaf) + onHanger(k, "coat", 256, 124, 38, PAL.navy)
      + onHanger(k, "coat", 208, 124, 50, PAL.red2) + tag(k, 228, 206, "15 €", { size: 20, str: [230, 170], rot: -8 })
      + who(k, { x: 70, arms: ["down", "point"], mood: "wow", ...ANA, top: PAL.gold }),
  }),
  precio_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + `<rect y="${FL - 20}" width="300" height="84" fill="${PAL.gray}"/>`,
    subj: stick(k, 222, 120, FL, PAL.grayD, 12) + k.R(170, 40, 110, 90, PAL.dark, 6) + k.R(174, 44, 102, 22, PAL.red2, 3) + k.text(225, 60, "GASOLINA", 13, PAL.white)
      + k.text(214, 104, "1,90 €", 24, PAL.gold) + k.P("M262,112 V86 h-8 l12,-14 l12,14 h-8 V112Z", PAL.red2)
      + k.R(40, 150, 46, 86, PAL.red2, 6) + k.R(48, 160, 30, 20, PAL.paper, 3) + k.L("M86,180 q22,10 14,40", PAL.dark, 4)
      + who(k, { x: 138, arms: ["head", "head"], mood: "wow", ...PAPA, top: PAL.blue }),
  }),
  euro_1: (k) => ({
    bg: bakeryBg(k),
    subj: baker(k, { x: 214, arms: ["out", "down"], mood: "happy", skin: SK[0], hair: "short", hc: HC.brown }) + counter(k, 120, 180, { top: PAL.white })
      + k.food.bread(196, LOOK.cy, .8) + tag(k, 216, 202, "1 €", { size: 20, str: [210, LOOK.cy - 2] })
      + who(k, { x: 72, arms: ["down", "out"], mood: "happy", ...SOFI }) + coin(k, 136, 140, 12, "1"),
  }),
  euro_2: (k) => ({
    bg: k.bg.living({ window: false }),
    subj: who(k, { x: 226, arms: ["out", "down"], mood: "happy", ...LUIS, top: PAL.leaf }) + k.table(20, 200, 170, 16) + bill(k, 62, 194, "10", { w: 52, rot: -8 }) + bill(k, 140, 194, "20", { w: 52, rot: 6 })
      + bill(k, 104, 126, "5", { w: 116 }) + k.C(164, 142, 7, SK[2]),
  }),
  tarjeta_1: (k) => ({
    bg: store(k),
    subj: staff(k, { x: 246, arms: ["down", "hip"], skin: SK[0], hair: "bun", hc: HC.red }) + counter(k, 126, 174) + terminal(k, 172, LOOK.cy, -6)
      + who(k, { x: 84, arms: ["down", "out"], mood: "happy", ...ANA }) + card(k, 152, 128, { rot: -24, c: PAL.blue })
      + k.line("M184,112 q8,8 0,16 M192,106 q12,14 0,28", PAL.teal, 2.6),
  }),
  tarjeta_2: (k) => ({
    bg: streetBg(k),
    subj: who(k, { x: 150, arms: ["hold", "hold"], mood: "happy", ...SOFI, top: PAL.red2 }) + k.L("M128,180 q22,-26 44,0", PAL.brownD, 5) + card(k, 160, 164, { rot: -18, c: PAL.gold, w: 44 })
      + k.P("M114,178 H186 L180,222 H120Z", PAL.purple) + k.D(`<rect x="144" y="184" width="12" height="9" rx="2" fill="${PAL.gold}"/>`)
      + k.C(166, 152, 7, SK[3]) + motion(k, "M182,142 l6,-10 M192,150 l9,-6"),
  }),
  efectivo_1: (k) => ({
    bg: store(k),
    subj: staff(k, { x: 222, arms: ["out", "down"], skin: SK[1], hair: "short", hc: HC.brown, glasses: true }) + counter(k, 130, 170) + register(k, 284, LOOK.cy, "30 €")
      + coin(k, 186, 172, 7) + coin(k, 200, 172, 7)
      + who(k, { x: 76, arms: ["down", "out"], mood: "happy", ...PAPA }) + bill(k, 146, 122, "20", { w: 52, rot: -10 }) + bill(k, 162, 148, "10", { w: 52, rot: 6 }) + k.C(140, 142, 6, SK[0]),
  }),
  efectivo_2: (k) => ({
    bg: marketBg(k),
    subj: who(k, { x: 86, arms: ["down", "out"], mood: "happy", skin: SK[3], hair: "long", hc: HC.black, top: PAL.leafD, bottom: PAL.navy })
      + stall(k, 24, 252, crate(k, 34, FL - 66, 70, pile(k, 36, FL - 72, 66, tomato, 10)) + crate(k, 112, FL - 66, 66, pile(k, 114, FL - 72, 62, orange, 10)), PAL.blue2, { top: 60 })
      + k.R(150, 82, 120, 56, PAL.white, 4) + k.text(210, 104, "SOLO", 15, PAL.red2) + k.text(210, 126, "EFECTIVO", 15, PAL.red2)
      + card(k, 228, 160, { w: 42, rot: -8 }) + k.line("M210,146 L246,176 M246,146 L210,176", PAL.red2, 4) + bill(k, 160, 140, "10", { w: 44, rot: 12 }),
  }),
  cambio_1: (k) => ({
    bg: store(k),
    subj: staff(k, { x: 204, arms: ["out", "down"], skin: SK[1], hair: "long", hc: HC.blond }) + counter(k, 112, 188) + register(k, 270, LOOK.cy, "8 €")
      + who(k, { x: 62, arms: ["down", "out"], mood: "laugh", ...LUIS }) + coin(k, 132, 124, 8) + coin(k, 120, 136, 8) + bill(k, 126, 152, "5", { w: 40, rot: -6 })
      + motion(k, "M146,112 l-6,6 M150,124 l-8,4"),
  }),
  cambio_2: (k) => ({
    bg: streetBg(k),
    subj: k.R(136, 92, 150, 144, PAL.leaf, 4) + k.P("M126,96 L150,60 H272 L296,96Z", PAL.leafD) + k.R(152, 104, 118, 66, PAL.dark, 3)
      + k.R(176, 142, 70, 28, PAL.grayD, 0) + k.head({ x: 211, y: 126, r: 20, skin: SK[2], hair: "bald", hc: HC.gray, mood: "wow", glasses: true })
      + k.R(146, 170, 130, 8, PAL.woodL, 2) + [0, 1, 2, 3, 4].map((i) => k.R(150 + i * 25, 184, 20, 28, [PAL.red2, PAL.gold, PAL.blue2, PAL.pink, PAL.paper][i], 2)).join("")
      + who(k, { x: 66, arms: ["down", "out"], mood: "happy", ...ANA, top: PAL.teal }) + bill(k, 132, 128, "50", { w: 62, rot: -6 }) + k.C(126, 142, 7, SK[1]),
  }),
  rebajas_1: (k) => { const f = front(k, 34, 236, { sign: "MODA", glass: PAL.blueL, stripes: [PAL.red2, PAL.white] }); const [wx, wy, ww] = f.win;
    return { bg: streetBg(k) + snow(k),
      subj: f.s + k.R(wx + 8, wy + 10, ww - 16, 30, PAL.red2, 3) + k.text(wx + ww / 2, wy + 31, "REBAJAS", 17, PAL.white) + star(k, wx + ww / 2, wy + 74, 26, PAL.gold, "-50%", 13, PAL.red2)
        + calendarPage(k, f.door[0] + 6, 128, 46, "ENERO", { c: PAL.blue }) + snow(k, 8) }; },
  rebajas_2: (k) => ({
    bg: clothesBg(k) + `<rect x="60" y="8" width="180" height="30" rx="4" fill="${PAL.red2}"/>` + k.text(150, 30, "REBAJAS", 18, PAL.white),
    subj: who(k, { x: 116, s: .9, arms: ["out", "up"], mood: "laugh", ...SOFI }) + who(k, { x: 190, s: .9, arms: ["out", "out"], mood: "wow", ...PAPA })
      + k.R(70, 188, 166, 14, PAL.woodL, 3) + k.R(80, 202, 146, 34, PAL.wood, 3) + [0, 1, 2, 3].map((i) => tshirt(k, 98 + i * 36, 150, 38, [PAL.red2, PAL.blue2, PAL.gold, PAL.pink][i])).join("")
      + who(k, { x: 40, arms: ["down", "out"], mood: "happy", ...ANA }) + bagAt(k, 10, 184, { c: PAL.red2 })
      + who(k, { x: 262, arms: ["out", "down"], mood: "laugh", ...LUIS }) + bagAt(k, 292, 184, { c: PAL.gold }),
  }),
  talla_1: (k) => ({
    bg: clothesBg(k),
    subj: staff(k, { x: 236, arms: ["out", "down"], skin: SK[0], hair: "pony", hc: HC.blond }) + onHanger(k, "shirt", 172, 136, 66, PAL.blue2) + k.text(172, 186, "XL", 18, PAL.white)
      + who(k, { x: 96, arms: ["hold", "hold"], mood: "sad", ...LUIS, top: PAL.gold }) + tshirt(k, 96, 138, 34, PAL.blue2) + k.text(96, 164, "S", 13, PAL.white) + k.C(84, 160, 6, SK[2]) + k.C(108, 160, 6, SK[2]),
  }),
  talla_2: (k) => ({
    bg: clothesBg(k, { wall: PAL.wallGreen }),
    subj: rail(k, 112, 292, 104) + k.C(204, 138, 36, PAL.sun) + onHanger(k, "shirt", 142, 108, 40, PAL.pink) + onHanger(k, "shirt", 204, 108, 52, PAL.pink) + onHanger(k, "shirt", 264, 108, 62, PAL.pink)
      + k.text(142, 140, "S", 16, PAL.white) + k.text(204, 148, "M", 22, PAL.white) + k.text(264, 152, "L", 20, PAL.white)
      + who(k, { x: 62, arms: ["down", "point"], mood: "laugh", ...ANA }),
  }),
  probarse_1: (k) => ({
    bg: shelfBg(k, (y, r) => [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 40 + i * 38, c = [PAL.red2, PAL.yellow, PAL.navy, PAL.leaf, PAL.pink, PAL.tan, PAL.lilac][(i + r * 3) % 7]; return `<ellipse cx="${x}" cy="${y - 2}" rx="17" ry="4" fill="${c}"/><path d="M${x - 10},${y - 2} q10,-26 20,0Z" fill="${c}"/>`; }).join("")),
    subj: mirror(k, 176, 52, 96, 184) + k.R(198, 150, 52, 40, SOFI.top, 12) + k.head({ x: 224, y: 128, r: 20, skin: SOFI.skin, hair: "pony", hc: SOFI.hc, hat: "sun", mood: "laugh" })
      + who(k, { x: 108, arms: ["head", "down"], mood: "laugh", ...SOFI, hat: "sun" }),
  }),
  probarse_2: (k) => ({
    bg: shelfBg(k, (y, r) => [0, 1, 2, 3, 4, 5].map((i) => shoe(k, 44 + i * 44, y, [PAL.red2, PAL.navy, PAL.brown, PAL.teal, PAL.gold, PAL.pink][(i + r * 2) % 6], .7)).join("")),
    subj: k.R(46, 184, 140, 12, PAL.woodL, 4) + stick(k, 60, 196, FL, PAL.wood, 8) + stick(k, 172, 196, FL, PAL.wood, 8)
      + who(k, { x: 112, legs: "sit", arms: ["down", "front"], mood: "laugh", ...LUIS, shoes: PAL.red2 }) + shoe(k, 156, 166, PAL.red2, .8)
      + shoeBox(k, 236, FL, 76, PAL.orange, true) + k.P("M200,206 l10,-20 l12,16 l12,-18 l12,16 l12,-14 l8,20Z", PAL.paper) + shoe(k, 236, 196, PAL.red2, .8, true),
  }),
  bolsa_1: (k) => ({
    bg: store(k),
    subj: staff(k, { x: 214, arms: ["out", "down"], skin: SK[2], hair: "short", hc: HC.black }) + counter(k, 112, 188)
      + milk(k, 270, LOOK.cy, .9) + apple(k, 246, 162, .3) + shopBag(k, 152, 198, { w: 50, h: 52 }) + k.C(152, 140, 6, SK[2])
      + who(k, { x: 62, arms: ["down", "front"], mood: "happy", ...ABU }),
  }),
  bolsa_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: k.table(50, 196, 200, 20) + shopBag(k, 150, 196, { w: 92, h: 78, items: baguette(k, 126, 108, 100, -64) + milk(k, 172, 150, 1.2) }) + apple(k, 222, 182, .32) + apple(k, 82, 182, .32, PAL.leaf),
  }),
  cliente_1: (k) => ({
    bg: clothesBg(k),
    subj: rail(k, 118, 292, 108) + onHanger(k, "coat", 160, 112, 42, PAL.navy) + onHanger(k, "coat", 254, 112, 42, PAL.red2) + onHanger(k, "coat", 207, 112, 42, PAL.leaf)
      + who(k, { x: 76, arms: ["down", "out"], mood: "happy", ...LUIS, glasses: true, top: PAL.gold }),
  }),
  cliente_2: (k) => { const f = front(k, 74, 216, { sign: "TIENDA", open: .55, glass: PAL.sun });
    return { bg: streetBg(k),
      subj: stick(k, 34, 100, FL, PAL.dark, 8) + k.R(22, FL - 6, 24, 6, PAL.dark, 2) + clockAt(k, 34, 80, 24, 9) + f.s
        + staff(k, { x: 140, arms: ["wave", "down"], skin: SK[0], hair: "bun", hc: HC.brown }) + who(k, { x: 252, legs: "walk", arms: ["down", "down"], mood: "happy", ...ABU }) }; },
  cajero_1: (k) => ({
    bg: store(k),
    subj: staff(k, { x: 214, arms: ["out", "down"], mood: "laugh", skin: SK[1], hair: "short", hc: HC.brown, must: true }) + counter(k, 120, 180) + register(k, 276, LOOK.cy, "")
      + lolly(k, 150, 132, PAL.pink) + k.C(152, 144, 6, SK[1])
      + who(k, { x: 66, arms: ["down", "down"], mood: "happy", ...ANA }) + who(k, { x: 116, ...NINO, arms: ["down", "up"], mood: "laugh" }),
  }),
  cajero_2: (k) => ({
    bg: streetBg(k),
    subj: k.R(150, 60, 120, 176, PAL.grayL, 4) + k.R(162, 74, 96, 136, PAL.gray, 6) + k.R(174, 84, 72, 46, PAL.blue2, 3) + k.text(210, 114, "€", 22, PAL.white)
      + k.D([0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${186 + c * 18}" y="${140 + r * 12}" width="12" height="8" rx="2" fill="${PAL.grayL}"/>`).join("")).join("")) + k.R(176, 182, 68, 8, PAL.dark, 3)
      + bill(k, 196, 194, "20", { w: 40, rot: 6 }) + bill(k, 222, 194, "20", { w: 40, rot: -4 })
      + who(k, { x: 96, arms: ["down", "out"], mood: "laugh", ...PAPA, top: PAL.purple }) + bill(k, 164, 140, "20", { w: 42, rot: -14 }) + k.C(158, 142, 6, SK[0]),
  }),
  caja_1: (k) => ({
    bg: store(k) + stick(k, 150, 0, 20, PAL.dark, 3) + `<rect x="100" y="20" width="100" height="32" rx="4" fill="${PAL.red2}"/>` + k.text(150, 43, "CAJA", 20, PAL.white),
    subj: staff(k, { x: 250, arms: ["out", "down"], skin: SK[3], hair: "long", hc: HC.black }) + counter(k, 158, 142) + terminal(k, 204, LOOK.cy, -4)
      + cart(k, 88, FL, milk(k, 70, 160, .9) + baguette(k, 100, 140, 64, -40) + apple(k, 120, 150, .3), .85)
      + who(k, { x: 136, arms: ["down", "out"], mood: "happy", ...LUIS }) + card(k, 196, 132, { rot: -14, w: 36 }) + k.line("M212,112 q6,6 0,12 M218,106 q10,12 0,24", PAL.teal, 2.4) + who(k, { x: 30, arms: ["down", "out"], mood: "laugh", ...ANA }),
  }),
  caja_2: (k) => ({
    bg: store(k),
    subj: staff(k, { x: 150, arms: ["hip", "hip"], mood: "laugh", skin: SK[2], hair: "short", hc: HC.black }) + counter(k, 30, 240, { y: 160 })
      + k.R(70, 172, 160, 44, PAL.gray, 4) + [0, 1, 2, 3].map((i) => k.R(76 + i * 38, 178, 34, 32, PAL.grayD, 3) + [0, 1, 2].map((j) => coin(k, 87 + i * 38 + (j % 2) * 12, 204 - j * 9, 8)).join("")).join("")
      + k.R(60, 150, 180, 16, PAL.grayD, 3) + coin(k, 252, 150, 9) + coin(k, 266, 156, 9),
  }),
  carrito_1: (k) => ({
    bg: store(k),
    subj: cart(k, 186, FL, milk(k, 146, 148, 1.1) + bottle(k, 236, 146, 1.2, PAL.red2) + baguette(k, 190, 108, 96, -62) + k.food.banana(212, 128, .7) + apple(k, 168, 132, .42) + apple(k, 206, 136, .42, PAL.leaf) + k.food.cheese(170, 146, .7) + orange(k, 124, 134, 13) + orange(k, 252, 134, 12), 1.1)
      + who(k, { x: 42, arms: ["down", "point"], mood: "happy", ...SOFI }),
  }),
  carrito_2: (k) => ({
    bg: store(k),
    subj: cart(k, 186, FL, who(k, { x: 150, y: 184, ...NINO, arms: ["wave", "wave"], mood: "laugh" }) + bottle(k, 236, 146, 1, PAL.leafD) + milk(k, 214, 146, .9), 1.1)
      + who(k, { x: 42, arms: ["down", "point"], mood: "happy", ...PAPA }),
  }),
  moneda_1: (k) => ({
    bg: k.bg.halo(PAL.blueL, PAL.sky, PAL.wallBlue),
    subj: k.R(104, 214, 96, 86, PAL.blue, 10) + [0, 1, 2, 3].map((i) => k.R(102 + i * 26, 60 + Math.abs(i - 1.5) * 14, 22, 100, SK[1], 11)).join("") + k.E(86, 172, 16, 38, SK[1], -40)
      + k.E(152, 176, 56, 50, SK[1]) + coin(k, 126, 168, 16, "1") + coin(k, 166, 160, 16, "1") + coin(k, 148, 196, 16, "1"),
  }),
  moneda_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: k.table(30, 214, 240, 6) + coin2(k, 150, 140, 62, "2") + k.text(150, 186, "EURO", 13, PAL.dark) + coin(k, 66, 206, 12, "1") + coin(k, 236, 206, 9) + coin(k, 256, 208, 8),
  }),
  cartera_1: (k) => ({
    bg: k.bg.living(),
    subj: who(k, { x: 150, arms: ["hold", "up"], mood: "happy", ...ANA, top: PAL.teal }) + wallet(k, 118, 176, { open: true, w: 48, notes: [["20", -24, -6], ["10", 20, 4]] })
      + bill(k, 196, 92, "20", { w: 56, rot: 12 }) + k.C(190, 96, 7, SK[1]) + motion(k, "M222,120 l8,8 M212,126 l4,10"),
  }),
  cartera_2: (k) => ({
    bg: k.bg.bedroom(),
    subj: who(k, { x: 150, arms: ["out", "out"], mood: "sad", ...LUIS }) + wallet(k, 150, 158, { open: true, w: 64 })
      + k.E(212, 92, 10, 7, PAL.grayL, -20) + k.E(224, 88, 10, 7, PAL.grayL, 20) + k.C(218, 94, 4, PAL.grayD) + k.line("M176,134 q16,-20 34,-34", PAL.grayL, 2),
  }),
  probador_1: (k) => ({
    bg: clothesBg(k),
    subj: stick(k, 170, 50, 60, PAL.grayD, 4) + k.R(150, 56, 130, 6, PAL.grayD, 3) + k.R(156, 62, 120, 174, PAL.wall3, 2) + k.R(170, 30, 90, 22, PAL.white, 4) + k.text(215, 46, "PROBADOR", 14, PAL.ink)
      + k.P("M200,62 H278 V218 q-8,8 -16,0 q-8,8 -16,0 q-8,8 -16,0 q-8,8 -16,0 q-8,8 -14,0Z", PAL.red2) + k.D(`<path d="M214,66 V214 M230,66 V214 M246,66 V214 M262,66 V214" stroke="${PAL.redD}" stroke-width="2"/>`)
      + who(k, { x: 112, legs: "walk", arms: ["down", "point"], mood: "happy", ...ANA }) + onHanger(k, "dress", 176, 128, 40, PAL.gold),
  }),
  probador_2: (k) => ({
    bg: wall(PAL.wall3) + floorTiles(PAL.floor) + k.R(0, 20, 300, 6, PAL.grayD, 2),
    subj: k.P("M6,26 H58 V236 H6Z", PAL.red2) + k.D(`<path d="M20,30 V232 M36,30 V232 M50,30 V232" stroke="${PAL.redD}" stroke-width="2"/>`)
      + mirror(k, 120, 34, 120, 202) + k.R(156, 108, 48, 70, PAL.gold, 14) + k.head({ x: 180, y: 86, r: 18, skin: SK[2], hair: "short", hc: HC.black, mood: "happy" })
      + k.R(266, 60, 20, 6, PAL.woodL, 2) + onHanger(k, "shirt", 276, 76, 34, PAL.blue2)
      + who(k, { x: 84, s: .9, arms: ["down", "point"], mood: "laugh", ...LUIS, top: PAL.gold }) + k.R(252, 200, 40, 10, PAL.woodL, 3) + stick(k, 258, 210, FL, PAL.wood, 5) + stick(k, 286, 210, FL, PAL.wood, 5),
  }),
  escaparate_1: (k) => { const f = front(k, 20, 266, { sign: "ZAPATOS", glass: PAL.cream, stripes: [PAL.navy, PAL.white] }); const [wx, wy, ww, wh] = f.win;
    return { bg: streetBg(k),
      subj: f.s + [0, 1, 2].map((i) => k.R(wx + 16 + i * 52, wy + wh - 30 - (i % 2) * 22, 40, 30 + (i % 2) * 22, PAL.white, 2) + shoe(k, wx + 36 + i * 52, wy + wh - 30 - (i % 2) * 22, [PAL.red2, PAL.teal, PAL.gold][i], .85)
        + tag(k, wx + 40 + i * 52, wy + 18 + (i % 2) * 10, ["40 €", "55 €", "35 €"][i], { size: 10 })).join("")
        + who(k, { x: 244, face: "back", arms: ["down", "down"], ...SOFI, top: PAL.red2 }) }; },
  escaparate_2: (k) => { const f = front(k, 20, 266, { sign: "MODA", glass: PAL.lilac, stripes: [PAL.purple, PAL.white] }); const [wx, wy, ww, wh] = f.win;
    const mx = wx + ww / 2;
    return { bg: streetBg(k),
      subj: f.s + k.D(`<path d="M${mx - 40},${wy + 4} L${mx},${wy + 50} M${mx + 40},${wy + 4} L${mx},${wy + 50}" stroke="${PAL.sun}" stroke-width="10" opacity=".5"/>`) + stick(k, mx, wy + 90, wy + wh - 6, PAL.dark, 4) + k.E(mx, wy + wh - 6, 18, 4, PAL.dark)
        + k.C(mx, wy + 18, 8, PAL.grayL) + dress(k, mx, wy + 24, 46, PAL.red2)
        + who(k, { x: 236, arms: ["point", "down"], mood: "wow", ...ANA, top: PAL.teal }) }; },
  recibo_1: (k) => ({
    bg: store(k),
    subj: staff(k, { x: 226, arms: ["out", "down"], mood: "laugh", skin: SK[0], hair: "short", hc: HC.red }) + counter(k, 120, 180) + register(k, 280, LOOK.cy, "")
      + k.P("M150,140 H176 V236 H150Z", PAL.white) + receipt(k, 163, 140, 96, 26) + k.P("M150,236 q-30,0 -40,-14 q-6,-10 8,-8 q10,2 8,12 Z", PAL.white)
      + k.D(`<path d="M120,226 q14,4 28,8" stroke="${PAL.gray}" stroke-width="2"/>`)
      + who(k, { x: 62, arms: ["down", "head"], mood: "wow", ...LUIS }),
  }),
  recibo_2: (k) => ({
    bg: store(k) + `<rect x="70" y="12" width="160" height="28" rx="4" fill="${PAL.blue}"/>` + k.text(150, 32, "DEVOLUCIONES", 15, PAL.white),
    subj: staff(k, { x: 226, arms: ["point", "down"], skin: SK[2], hair: "bun", hc: HC.black, glasses: true }) + counter(k, 130, 170)
      + tshirt(k, 196, 156, 40, PAL.leaf) + k.D(`<rect x="182" y="170" width="28" height="20" fill="${PAL.leaf}"/>`)
      + who(k, { x: 72, arms: ["down", "up"], mood: "happy", ...SOFI }) + receipt(k, 112, 52, 50, 30) + k.C(112, 96, 6, SK[3]),
  }),
  oferta_1: (k) => ({
    bg: marketBg(k),
    subj: stall(k, 20, 260, who(k, { x: 150, arms: ["out", "down"], mood: "happy", skin: SK[1], hair: "short", hc: HC.brown, top: PAL.orange, bottom: PAL.navy }) + crate(k, 30, FL - 66, 110, pile(k, 32, FL - 72, 106, orange, 13)) + crate(k, 160, FL - 66, 110, pile(k, 162, FL - 72, 106, (k, x, y, r) => apple(k, x, y, r / 34), 13)), PAL.orange)
      + star(k, 80, 104, 42, PAL.gold, "OFERTA", 13, PAL.red2) + k.text(80, 124, "1 €/kg", 12, PAL.ink) + tag(k, 228, 116, "3 €/kg", { size: 12 }),
  }),
  oferta_2: (k) => ({
    bg: store(k),
    subj: k.R(110, 164, 180, 12, PAL.woodL, 3) + k.R(116, 176, 168, 60, PAL.wood, 3)
      + bottle(k, 166, 164, 1.6, PAL.orange) + bottle(k, 204, 164, 1.6, PAL.orange) + k.R(150, 112, 72, 12, PAL.red2, 3) + star(k, 252, 110, 34, PAL.red2, "2x1", 18, PAL.white)
      + who(k, { x: 66, arms: ["down", "point"], mood: "wow", ...ANA, top: PAL.leaf }),
  }),
  costar_1: (k) => ({
    bg: shelfBg(k, (y, r) => [...Array(13)].map((_, i) => `<rect x="${16 + i * 21}" y="${y - 30 + ((i * 7 + r) % 3) * 4}" width="17" height="${30 - ((i * 7 + r) % 3) * 4}" rx="2" fill="${[PAL.red2, PAL.blue, PAL.gold, PAL.leaf, PAL.purple, PAL.teal, PAL.orange][(i + r * 2) % 7]}"/>`).join(""), { wall: PAL.wall }),
    subj: k.table(150, 178, 136, 38) + k.book(170, 178, 34, 40, PAL.leaf) + k.book(206, 178, 34, 36, PAL.purple) + k.book(244, 178, 34, 44, PAL.blue2)
      + who(k, { x: 92, arms: ["down", "out"], mood: "happy", ...PAPA, top: PAL.blue }) + k.book(150, 168, 54, 68, PAL.red2) + k.C(152, 142, 7, SK[0]) + tag(k, 164, 186, "10 €", { size: 18, str: [168, 168] }),
  }),
  costar_2: (k) => { const f = front(k, 24, 256, { sign: "CINE", awning: false, doorLeft: true, glass: PAL.navy, board: PAL.red2 });
    const [wx, wy, ww, wh] = f.win;
    return { bg: streetBg(k),
      subj: f.s + k.R(wx + 10, wy + 8, 54, 74, PAL.gold, 3) + k.C(wx + 37, wy + 34, 12, PAL.red2) + k.R(wx + 18, wy + 54, 38, 6, PAL.paper, 2)
        + k.R(wx + 76, wy + 8, ww - 86, 46, PAL.white, 4) + k.text(wx + 76 + (ww - 86) / 2, wy + 26, "ENTRADA", 11, PAL.ink) + k.text(wx + 76 + (ww - 86) / 2, wy + 46, "8 €", 18, PAL.red2)
        + who(k, { x: 142, arms: ["down", "up"], mood: "laugh", ...SOFI, top: PAL.purple }) + k.g("rotate(-14 186 84)", k.R(170, 72, 36, 22, PAL.gold, 3) + k.R(174, 68, 36, 22, PAL.pink, 3) + k.text(192, 84, "CINE", 9, PAL.ink)) }; },
  gastar_1: (k) => ({
    bg: clothesBg(k),
    subj: who(k, { x: 150, arms: ["out", "out"], mood: "laugh", ...ANA, top: PAL.pink }) + bagAt(k, 88, 142, { c: PAL.red2, items: tshirt(k, 84, 146, 30, PAL.blue2) }) + bagAt(k, 212, 142, { c: PAL.teal, items: tshirt(k, 216, 146, 30, PAL.gold) })
      + shopBag(k, 50, FL, { c: PAL.gold, w: 44, h: 50 }) + shopBag(k, 250, FL, { c: PAL.purple, w: 44, h: 50 }) + shopBag(k, 96, FL, { c: PAL.blue2, w: 36, h: 40 })
      + bill(k, 92, 70, "50", { w: 44, rot: -20 }) + bill(k, 210, 64, "20", { w: 44, rot: 16 }) + bill(k, 252, 100, "50", { w: 40, rot: 30 }) + motion(k, "M108,90 l8,-8 M228,84 l8,8"),
  }),
  gastar_2: (k) => ({
    bg: wall(PAL.rose) + floorTiles(PAL.floor) + k.flat(`<rect x="10" y="80" width="280" height="7" fill="${PAL.woodL}"/>`) + [40, 100, 160, 220, 270].map((x, i) => jar(k, x, 80, [PAL.red2, PAL.gold, PAL.teal, PAL.purple, PAL.leaf, PAL.pink].slice(i % 2))).join(""),
    subj: staff(k, { x: 226, arms: ["out", "down"], skin: SK[0], hair: "long", hc: HC.blond }) + counter(k, 110, 190) + jar(k, 266, LOOK.cy, [PAL.red2, PAL.gold, PAL.teal, PAL.pink, PAL.leaf, PAL.purple])
      + lolly(k, 166, 128, PAL.leaf) + who(k, { x: 94, ...NINO, arms: ["down", "out"], mood: "laugh" }) + coin(k, 144, 158, 9) + coin(k, 152, 148, 9),
  }),
  ahorrar_1: (k) => ({
    bg: k.bg.bedroom({ frame: false }) + calendarPage(k, 30, 40, 76, "MAYO", { cross: 13 }),
    subj: k.table(120, 176, 160, 40) + piggy(k, 200, 176, 1.2) + coin(k, 200, 90, 12, "1") + motion(k, "M200,104 v10 M192,106 l-3,8 M208,106 l3,8")
      + who(k, { x: 90, arms: ["down", "out"], mood: "happy", ...LUIS, top: PAL.red2 }),
  }),
  ahorrar_2: (k) => ({
    bg: k.bg.living({ frame: false, window: false }) + k.R(196, 30, 84, 60, PAL.white, 3) + `<rect x="202" y="36" width="72" height="48" fill="${PAL.sky}"/><rect x="202" y="68" width="72" height="16" fill="${PAL.cream}"/><circle cx="258" cy="48" r="7" fill="${PAL.sun}"/>` + k.line("M220,70 V52 M220,52 q-8,-2 -12,4 M220,52 q8,-2 12,4", PAL.leafD, 2.4),
    subj: k.table(80, 186, 140, 30) + k.R(122, 120, 56, 66, PAL.blueL, 10) + k.R(126, 112, 48, 10, PAL.woodL, 3) + coin(k, 136, 170, 9) + coin(k, 158, 172, 9) + bill(k, 148, 152, "20", { w: 36, rot: 10 }) + bill(k, 150, 134, "10", { w: 36, rot: -8 })
      + k.R(128, 92, 44, 16, PAL.white, 3) + k.text(150, 105, "VIAJE", 10, PAL.ink)
      + who(k, { x: 58, arms: ["down", "out"], mood: "laugh", ...ANA }) + who(k, { x: 248, arms: ["out", "down"], mood: "laugh", ...LUIS }) + bill(k, 196, 110, "5", { w: 34, rot: 20 }),
  }),
  devolver_1: (k) => ({
    bg: shelfBg(k, (y, r) => [0, 1, 2, 3, 4, 5].map((i) => shoe(k, 44 + i * 44, y, [PAL.red2, PAL.navy, PAL.brown, PAL.teal, PAL.gold, PAL.pink][(i + r * 2) % 6], .7)).join("")),
    subj: staff(k, { x: 236, arms: ["out", "down"], skin: SK[3], hair: "short", hc: HC.black }) + counter(k, 140, 160)
      + shoeBox(k, 190, LOOK.cy, 70, PAL.orange, true) + shoe(k, 180, 166, PAL.navy, .7) + shoe(k, 204, 166, PAL.navy, .7, true)
      + who(k, { x: 76, arms: ["down", "out"], mood: "sad", ...ANA, top: PAL.gold }) + arrowBack(k, 120, 140, 190, 120, PAL.red2),
  }),
  devolver_2: (k) => ({
    bg: k.bg.living(),
    subj: who(k, { x: 84, arms: ["down", "out"], mood: "happy", ...LUIS }) + who(k, { x: 220, arms: ["out", "down"], mood: "laugh", ...SOFI })
      + k.book(126, 168, 46, 58, PAL.red2) + k.C(146, 142, 6, SK[2]) + arrowBack(k, 120, 110, 182, 110, PAL.teal),
  }),
  elegir_1: (k) => ({
    bg: clothesBg(k),
    subj: who(k, { x: 150, arms: ["out", "out"], mood: "wow", ...SOFI, top: PAL.teal }) + onHanger(k, "dress", 82, 146, 54, PAL.red2) + onHanger(k, "dress", 218, 146, 54, PAL.blue2)
      + k.text(150, 70, "?", 30, PAL.red2) + k.text(120, 80, "?", 20, PAL.navy) + k.text(182, 80, "?", 20, PAL.navy),
  }),
  elegir_2: (k) => ({
    bg: shelfBg(k, (y, r) => r ? bear(k, 60, y, .5, PAL.tan) + k.ball(130, y - 14, 14, PAL.blue2) + k.car(220, y, PAL.gold, .4) : k.car(60, y, PAL.red2, .4) + bear(k, 150, y, .5, PAL.brown) + k.ball(240, y - 14, 14, PAL.leaf), { wall: PAL.wallGreen }),
    subj: k.R(160, 180, 130, 56, PAL.woodL, 4) + bear(k, 196, 180, 1, PAL.brown) + k.car(258, 180, PAL.red2, .4) + k.ball(166, 166, 12, PAL.gold)
      + who(k, { x: 112, ...NINO, arms: ["down", "point"], mood: "laugh" }) + who(k, { x: 46, arms: ["down", "down"], mood: "happy", ...ANA }),
  }),
  abierto_1: (k) => { const f = front(k, 24, 252, { sign: "TIENDA", open: .6, glass: PAL.sun, stripes: [PAL.leaf, PAL.white] });
    return { bg: streetBg(k),
      subj: f.s + plate(k, f.door[0] + 29, 128, "ABIERTO", PAL.leafD, 11) + staff(k, { x: 104, arms: ["wave", "down"], mood: "laugh", skin: SK[2], hair: "short", hc: HC.black }) }; },
  abierto_2: (k) => { const f = front(k, 24, 252, { sign: "FARMACIA", awning: false, open: .5, glass: PAL.sun, board: PAL.leafD, signSize: 16 });
    return { bg: k.bg.night(),
      subj: f.s + k.R(68, 132, 16, 52, PAL.leaf, 3) + k.R(50, 150, 52, 16, PAL.leaf, 3) + k.R(110, 140, 44, 50, PAL.white, 3) + k.R(116, 146, 32, 8, PAL.teal, 2)
        + plate(k, f.door[0] + 29, 128, "ABIERTO", PAL.leafD, 11) + k.text(128, 210, "24 H", 18, PAL.leafD)
        + who(k, { x: 172, s: .85, legs: "walk", arms: ["down", "point"], mood: "happy", ...PAPA, top: PAL.navy }) }; },
  cerrado_1: (k) => { const f = front(k, 24, 252, { sign: "TIENDA", shutter: true, stripes: [PAL.grayD, PAL.white] }); const [wx, wy, ww, wh] = f.win;
    return { bg: streetBg(k),
      subj: f.s + k.R(wx - 2, wy - 2, ww + 4, wh + 4, PAL.gray, 2) + k.D([...Array(Math.floor(wh / 9))].map((_, i) => `<path d="M${wx},${wy + 4 + i * 9} h${ww}" stroke="${PAL.grayD}" stroke-width="2"/>`).join(""))
        + plate(k, f.door[0] + 29, 150, "CERRADO", PAL.red2, 11) + who(k, { x: 100, arms: ["down", "hip"], mood: "sad", ...ANA }) + bagAt(k, 70, 184, { c: PAL.paper }) }; },
  cerrado_2: (k) => ({
    bg: streetBg(k),
    subj: k.R(30, 84, 240, 152, PAL.grayL, 2) + k.P("M20,88 L150,30 L280,88Z", PAL.paper) + k.R(20, 84, 260, 10, PAL.gray, 2) + k.text(150, 76, "BANCO", 17, PAL.navy)
      + [48, 92, 196, 240].map((x) => k.R(x - 9, 98, 18, 138, PAL.paper, 3)).join("") + k.R(118, 120, 64, 116, PAL.navy, 3) + k.R(124, 126, 24, 110, PAL.blueL, 2) + k.R(152, 126, 24, 110, PAL.blueL, 2)
      + k.R(104, 150, 92, 46, PAL.white, 4) + k.text(150, 168, "DOMINGO", 13, PAL.ink) + k.text(150, 188, "CERRADO", 14, PAL.red2)
      + who(k, { x: 262, s: .8, arms: ["hip", "head"], mood: "sad", ...LUIS, top: PAL.red2 }),
  }),
  gratis_1: (k) => ({
    bg: streetBg(k),
    subj: stick(k, 200, 150, FL, PAL.wood, 6) + k.R(160, 160, 80, 34, PAL.white, 4) + k.text(200, 184, "GRATIS", 17, PAL.red2)
      + balloon(k, 176, 62, PAL.red2, 200, 150) + balloon(k, 214, 54, PAL.gold, 200, 150) + balloon(k, 246, 80, PAL.teal, 200, 150) + balloon(k, 196, 100, PAL.purple, 200, 150)
      + balloon(k, 100, 40, PAL.pink, 128, 138) + who(k, { x: 96, ...NINO, arms: ["down", "up"], mood: "laugh" }) + staff(k, { x: 262, arms: ["out", "down"], skin: SK[0], hair: "short", hc: HC.red }),
  }),
  gratis_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: k.R(20, 210, 260, 26, PAL.grayL, 2) + k.R(34, 198, 232, 14, PAL.paper, 2) + k.R(34, 96, 232, 104, PAL.cream, 2) + k.P("M24,98 L150,40 L276,98Z", PAL.paper) + k.text(150, 88, "MUSEO", 16, PAL.navy)
      + [54, 96, 204, 246].map((x) => k.R(x - 10, 100, 20, 98, PAL.white, 3)).join("") + k.R(124, 126, 52, 72, PAL.dark, 3)
      + k.R(70, 104, 160, 22, PAL.red2, 3) + k.text(150, 120, "ENTRADA GRATIS", 13, PAL.white)
      + who(k, { x: 60, s: .8, arms: ["down", "wave"], mood: "laugh", ...SOFI }) + who(k, { x: 150, s: .6, face: "back", ...LUIS }) + who(k, { x: 240, s: .8, ...NINO, arms: ["up", "down"], mood: "laugh" }),
  }),
  rebajado_1: (k) => ({
    bg: clothesBg(k),
    subj: stick(k, 170, 70, FL, PAL.grayD, 6) + k.R(146, FL - 6, 48, 6, PAL.dark, 2) + k.R(150, 66, 40, 6, PAL.grayD, 3) + onHanger(k, "coat", 170, 82, 76, PAL.leafD)
      + saleTag(k, 248, 126, "80 €", "40 €", { str: [204, 104], s: 1.1 }) + who(k, { x: 60, arms: ["down", "point"], mood: "wow", ...ANA, top: PAL.gold }),
  }),
  rebajado_2: (k) => ({
    bg: k.bg.room({ wall: PAL.wall3, window: false }) + k.lamp(40, FL, PAL.teal) + k.lamp(270, FL, PAL.lilac),
    subj: k.lamp(156, FL, PAL.gold) + saleTag(k, 214, 140, "30 €", "15 €", { str: [176, 116] })
      + who(k, { x: 84, arms: ["down", "out"], mood: "laugh", ...LUIS, top: PAL.red2 }) + card(k, 150, 150, { w: 34, rot: -10 }),
  }),
  doscientos_1: (k) => ({
    bg: store(k),
    subj: k.R(110, 170, 180, 12, PAL.white, 3) + k.R(116, 182, 168, 54, PAL.grayL, 3) + phone(k, 140, 170, .7) + phone(k, 262, 170, .7)
      + phone(k, 200, 170, 1.4) + tag(k, 204, 204, "200 €", { size: 20, c: PAL.white })
      + who(k, { x: 60, arms: ["down", "point"], mood: "wow", ...PAPA, top: PAL.blue }),
  }),
  doscientos_2: (k) => ({
    bg: wall(PAL.cream) + floorTiles(PAL.floor) + k.flat(`<rect x="10" y="74" width="280" height="7" fill="${PAL.woodL}"/>`) + [0, 1, 2, 3, 4].map((i) => cheeseW(k, 40 + i * 56, 74, .6)).join(""),
    subj: staff(k, { x: 232, arms: ["down", "hip"], skin: SK[1], hair: "short", hc: HC.brown, must: true }) + counter(k, 112, 188, { top: PAL.white })
      + scale(k, 168, LOOK.cy, "200 g") + cheeseW(k, 168, 132, 1)
      + who(k, { x: 60, arms: ["down", "point"], mood: "happy", ...SOFI }),
  }),
  cuanto_cuesta_1: (k) => ({
    bg: shelfBg(k, (y, r) => [0, 1, 2, 3, 4].map((i) => handbag(k, 40 + i * 56, y - 32, [PAL.red2, PAL.navy, PAL.gold, PAL.teal, PAL.pink][(i + r * 2) % 5])).join(""), { wall: PAL.wall }),
    subj: staff(k, { x: 244, arms: ["hip", "down"], skin: SK[2], hair: "bun", hc: HC.black }) + counter(k, 190, 110)
      + who(k, { x: 92, arms: ["down", "out"], mood: "wow", ...ANA, top: PAL.gold }) + handbag(k, 160, 148, PAL.red2) + tag(k, 182, 200, "? €", { size: 18, str: [176, 176] }),
  }),
  cuanto_cuesta_2: (k) => ({
    bg: bakeryBg(k),
    subj: baker(k, { x: 222, arms: ["hip", "down"], mood: "happy", skin: SK[3], hair: "short", hc: HC.black }) + counter(k, 130, 170, { top: PAL.white })
      + k.food.bread(196, LOOK.cy, .8) + baguette(k, 260, 166, 70, -6) + tag(k, 200, 204, "? €", { size: 18, str: [198, LOOK.cy - 2] })
      + who(k, { x: 72, arms: ["down", "point"], mood: "happy", ...PAPA }),
  }),
  ir_de_compras_1: (k) => ({
    bg: streetBg(k),
    subj: who(k, { x: 66, legs: "walk", arms: ["down", "down"], mood: "laugh", ...PAPA }) + bagAt(k, 36, 184, { c: PAL.red2 })
      + who(k, { x: 150, legs: "walk", ...NINO, arms: ["down", "down"], mood: "laugh" }) + bagAt(k, 126, 194, { c: PAL.gold, w: 30, h: 32 })
      + who(k, { x: 232, legs: "walk", arms: ["down", "down"], mood: "happy", ...ANA }) + bagAt(k, 262, 184, { c: PAL.teal }) + bagAt(k, 202, 184, { c: PAL.purple }),
  }),
  ir_de_compras_2: (k) => { const f = front(k, 10, 280, { sign: "MODA", glass: PAL.lilac, stripes: [PAL.purple, PAL.white] }); const [wx, wy] = f.win;
    return { bg: streetBg(k) + f.s + dress(k, wx + 50, wy + 14, 40, PAL.gold) + dress(k, wx + 120, wy + 14, 40, PAL.red2),
      subj: who(k, { x: 100, arms: ["down", "down"], mood: "laugh", ...SOFI }) + bagAt(k, 70, 184, { c: PAL.red2 }) + who(k, { x: 190, arms: ["down", "down"], mood: "laugh", ...ANA, top: PAL.teal }) + bagAt(k, 220, 184, { c: PAL.gold })
        + k.L("M122,146 Q146,160 168,146", SOFI.top, 10) }; },
  algo_mas_1: (k) => ({
    bg: wall(PAL.white) + floorTiles(PAL.tile) + k.R(130, 26, 14, 40, PAL.leaf, 2) + k.R(117, 39, 40, 14, PAL.leaf, 2) + k.flat([80, 128].map((y) => `<rect x="10" y="${y}" width="280" height="6" fill="${PAL.grayL}"/>` + [...Array(10)].map((_, i) => `<rect x="${18 + i * 28}" y="${y - 20}" width="22" height="20" rx="2" fill="${[PAL.blueL, PAL.white, PAL.rose, PAL.wallGreen][i % 4]}" stroke="${PAL.grayL}"/>`).join("")).join("")),
    subj: who(k, { x: 214, arms: ["out", "down"], mood: "happy", skin: SK[0], hair: "short", hc: HC.brown, glasses: true, top: PAL.white, bottom: PAL.grayD }) + counter(k, 110, 190, { top: PAL.white, c: PAL.leaf })
      + k.R(236, 152, 40, 24, PAL.white, 2) + k.R(236, 160, 40, 6, PAL.red2, 1) + k.R(256, 156, 26, 20, PAL.blueL, 2)
      + who(k, { x: 66, arms: ["down", "down"], mood: "happy", ...ABU }) + bagAt(k, 36, 184, { c: PAL.leaf, w: 36 }),
  }),
  algo_mas_2: (k) => ({
    bg: marketBg(k),
    subj: stall(k, 110, 180, who(k, { x: 220, arms: ["out", "down"], mood: "happy", skin: SK[2], hair: "short", hc: HC.black, top: PAL.red2, hat: "cap" }) + crate(k, 210, FL - 66, 76, pile(k, 212, FL - 72, 72, tomato, 11)) + scale(k, 150, FL - 66, "1 kg") + pile(k, 122, FL - 108, 54, tomato, 10), PAL.red2)
      + who(k, { x: 58, arms: ["down", "point"], mood: "happy", ...ANA }),
  }),
  solo_estoy_mirando_1: (k) => ({
    bg: clothesBg(k),
    subj: rail(k, 150, 292, 106) + onHanger(k, "shirt", 180, 110, 42, PAL.red2) + onHanger(k, "shirt", 226, 110, 42, PAL.gold) + onHanger(k, "shirt", 268, 110, 42, PAL.blue2)
      + staff(k, { x: 56, arms: ["down", "out"], mood: "happy", skin: SK[0], hair: "pony", hc: HC.red }) + who(k, { x: 172, arms: ["out", "down"], mood: "laugh", ...LUIS }),
  }),
  solo_estoy_mirando_2: (k) => ({
    bg: store(k),
    subj: k.R(84, 150, 132, 86, PAL.wood, 4) + k.R(84, 150, 132, 32, PAL.blueL, 3) + [0, 1, 2, 3, 4].map((i) => watch(k, 100 + i * 25, 166, [PAL.brown, PAL.navy, PAL.red2, PAL.dark, PAL.teal][i])).join("") + k.D(`<path d="M90,154 l16,-0 M94,158 l30,0" stroke="#fff" stroke-width="2" opacity=".7"/>`)
      + who(k, { x: 46, arms: ["down", "point"], mood: "happy", ...LUIS }) + who(k, { x: 254, arms: ["point", "down"], mood: "laugh", ...SOFI }),
  }),
  aqui_tiene_1: (k) => ({
    bg: store(k),
    subj: staff(k, { x: 226, arms: ["out", "down"], mood: "happy", skin: SK[3], hair: "long", hc: HC.black }) + counter(k, 130, 170) + register(k, 286, LOOK.cy, "10 €")
      + who(k, { x: 76, arms: ["down", "out"], mood: "happy", ...PAPA }) + bill(k, 152, 140, "10", { w: 50, rot: -4 }) + k.C(138, 142, 6, SK[0]),
  }),
  aqui_tiene_2: (k) => ({
    bg: wall(PAL.wallBlue) + floorTiles(PAL.tile) + k.R(60, 14, 180, 30, PAL.pink, 4) + k.text(150, 36, "HELADOS", 17, PAL.white),
    subj: staff(k, { x: 216, arms: ["out", "down"], mood: "laugh", skin: SK[0], hair: "short", hc: HC.blond, top: PAL.pink })
      + k.R(116, 180, 184, 12, PAL.white, 3) + k.R(122, 192, 172, 44, PAL.blueL, 3) + [0, 1, 2, 3].map((i) => k.R(132 + i * 40, 168, 34, 16, PAL.grayL, 3) + k.E(149 + i * 40, 170, 15, 6, [PAL.rose, PAL.paper, PAL.brown, PAL.leaf][i])).join("")
      + cone(k, 154, 120, PAL.rose) + k.C(154, 142, 6, SK[0]) + who(k, { x: 84, ...NINO, arms: ["down", "out"], mood: "laugh" }),
  }),
};
