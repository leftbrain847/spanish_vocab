// Scenes for the "ocio" group: free time, sport, music, shows and games.
// Helpers first (people with free arms, instruments, sport kit, settings), then one scene per sentence.
// Everyone stays fully clothed; no logos, crests or brands.
import { PAL } from "../src/kit.mjs";

// ---------- settings ----------
const CFG = {
  floor: 236,
  stage: "#3c3150", curtain: PAL.red2, curtainD: PAL.redD, boards: PAL.woodL,
  court: "#4f8fa6", courtLine: PAL.white, fence: "#5e8f6a",
  water: PAL.blue2, waterL: PAL.blueL, ice: "#e4f1f7", snow: PAL.white,
  night: "#26304f", screen: "#1d2233", chalk: "#3f6b55", brick: "#c77b5e",
  ball: PAL.gold, home: PAL.red2, away: PAL.blue2,
};
const F = CFG.floor;
const P = PAL;

// ---------- generic helpers ----------
const flip = (k, x, s) => k.g(`translate(${2 * x},0) scale(-1,1)`, s);
const rot = (k, a, x, y, s) => k.g(`rotate(${a} ${x} ${y})`, s);
const scale = (k, x, y, s, g) => k.g(`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`, g);
const stick = (k, x, y1, y2, c, w) => k.R(x - w / 2, Math.min(y1, y2), w, Math.abs(y2 - y1), c, w / 2);
const speed = (k, x, y, dir = 1, n = 3, len = 26, gap = 11, c = P.grayD) =>
  k.line([...Array(n)].map((_, i) => `M${x - dir * (i % 2) * 8},${y + i * gap} h${-dir * (len - (i % 2) * 8)}`).join(" "), c, 3.2);
const sparkle = (k, x, y, r = 8, c = P.gold) => k.P(`M${x},${y - r} L${x + r * .28},${y - r * .28} L${x + r},${y} L${x + r * .28},${y + r * .28} L${x},${y + r} L${x - r * .28},${y + r * .28} L${x - r},${y} L${x - r * .28},${y - r * .28}Z`, c);
const heart = (k, x, y, s = 1, c = P.pink) => k.P(`M${x},${y + 10 * s} C${x - 16 * s},${y - 2 * s} ${x - 10 * s},${y - 14 * s} ${x},${y - 6 * s} C${x + 10 * s},${y - 14 * s} ${x + 16 * s},${y - 2 * s} ${x},${y + 10 * s}Z`, c);
const sweat = (k, x, y, c = P.blueL) => k.D(`<path d="M${x},${y} q-5,8 0,11 q5,-3 0,-11Z" fill="${c}"/>`);
const shake = (k, x, y, c = P.grayD) => k.line(`M${x},${y} q-6,-6 0,-12 M${x + 8},${y + 2} q-6,-6 0,-12`, c, 2.4);
const zzz = (k, x, y) => k.text(x, y, "z", 14, P.blue) + k.text(x + 12, y - 12, "z", 18, P.blue) + k.text(x + 26, y - 28, "Z", 22, P.blue);
const confetti = (k, x0, y0, x1, y1, n = 18) => { let s = "", seed = 7; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="6" height="3" fill="${[P.red2, P.gold, P.teal, P.purple, P.blue2][i % 5]}" transform="rotate(${(r() * 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return k.D(s); };
const rainLines = (k, x0, y0, x1, y1, n = 30, c = P.blue) => { let s = "", seed = 11; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); s += `M${x.toFixed(1)},${y.toFixed(1)} l-4,13 `; } return k.line(s, c, 2.6); };
const snowDots = (k, n = 26) => { let s = "", seed = 5; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); for (let i = 0; i < n; i++) s += `<circle cx="${(r() * 300).toFixed(1)}" cy="${(r() * 220).toFixed(1)}" r="${(2 + r() * 2.5).toFixed(1)}" fill="#fff"/>`; return k.D(s); };

// ---------- music ----------
const note = (k, x, y, s = 1, c = P.ink) => k.E(x, y, 7 * s, 5.2 * s, c, -22) + k.R(x + 4.5 * s, y - 26 * s, 3 * s, 26 * s, c, 1)
  + k.P(`M${x + 7.5 * s},${y - 26 * s} q${11 * s},${5 * s} ${7 * s},${17 * s} q${-1 * s},${-8 * s} ${-7 * s},${-10 * s}Z`, c);
const notes = (k, pts, c) => pts.map(([x, y, s = 1], i) => note(k, x, y, s, c || [P.purple, P.red2, P.teal, P.blue][i % 4])).join("");
const waves = (k, x, y, dir = 1, n = 3, c = P.grayD) => k.line([...Array(n)].map((_, i) => `M${x + dir * i * 12},${y - 12 - i * 8} q${dir * (8 + i * 3)},${12 + i * 8} 0,${24 + i * 16}`).join(" "), c, 3);

// ---------- people ----------
// k.person with free arms: arms are kit names or [hx, hy, elbowX, elbowY] in absolute coordinates.
const ENDS = { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70], cheer: [46, 152], clap: [4, 104], ear: [25, 120], chest: [14, 90] };
const ELB = { hip: [40, 78], clap: [34, 84], ear: [40, 100], chest: [36, 74] };
const fig = (k, o) => {
  const { x, y, s = 1, age, top = P.blue, skin = P.skin[0], arms = ["down", "down"], sleeve } = o, u = s * (age === "kid" ? .8 : 1);
  let g = k.person({ ...o, arms: [] });
  arms.forEach((a, i) => {
    if (a == null) return;
    const sg = i ? 1 : -1, sx = x + sg * 21 * u, sy = y - 92 * u;
    let hx, hy, el = null;
    if (Array.isArray(a)) { [hx, hy] = a; if (a.length > 2) el = [a[2], a[3]]; }
    else { const [ex, ey] = ENDS[a] || ENDS.down; hx = x + sg * ex * u; hy = y - ey * u; if (ELB[a]) el = [x + sg * ELB[a][0] * u, y - ELB[a][1] * u]; }
    g += k.L(el ? `M${sx},${sy} L${el[0]},${el[1]} L${hx},${hy}` : `M${sx},${sy} L${hx},${hy}`, sleeve || top, 11 * u) + k.C(hx, hy, 6 * u, skin);
  });
  return g;
};
// where the head is: [x, y, r]
const headOf = (o) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return [o.x, o.y - 124 * u, (o.age === "kid" ? 25 : 22) * u]; };
const handOf = (o, i) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1), sg = i ? 1 : -1, [ex, ey] = ENDS[o.arms?.[i]] || ENDS.down; return [o.x + sg * ex * u, o.y - ey * u]; };
// someone seen from behind: shoulders and the back of the head (draw seat backs after)
const backView = (k, x, y, o = {}) => {
  const { r = 20, top = P.blue, hair = "short", hc = P.hair.brown, skin = P.skin[0], arms = null } = o;
  let g = k.R(x - r * 1.3, y + r * .7, r * 2.6, r * 2.4, top, r * .8) + k.head({ x, y, r, skin, hair, hc, face: "back" });
  if (arms) arms.forEach(([hx, hy], i) => { const sx = x + (i ? 1 : -1) * r * 1.1; g += k.L(`M${sx},${y + r * 1.2} L${hx},${hy}`, top, r * .5) + k.C(hx, hy, r * .3, skin); });
  return g;
};
const hatCone = (k, h, c = P.purple) => { const [x, y, r] = h; return k.P(`M${x - r * .7},${y - r * .72} L${x + r * .1},${y - r * 2.1} L${x + r * .75},${y - r * .6}Z`, c) + k.C(x + r * .1, y - r * 2.1, r * .2, P.gold) + k.D(`<path d="M${x - r * .4},${y - r * 1.05} l${r * .9},${r * .2}" stroke="${P.gold}" stroke-width="${r * .14}"/>`); };
const crown = (k, h) => { const [x, y, r] = h; return k.P(`M${x - r * .9},${y - r * .55} L${x - r},${y - r * 1.5} L${x - r * .5},${y - r * 1.05} L${x},${y - r * 1.7} L${x + r * .5},${y - r * 1.05} L${x + r},${y - r * 1.5} L${x + r * .9},${y - r * .55}Z`, P.gold) + k.D(`<circle cx="${x}" cy="${y - r * .85}" r="${r * .16}" fill="${P.red2}"/><circle cx="${x - r * .55}" cy="${y - r * .8}" r="${r * .11}" fill="${P.teal}"/><circle cx="${x + r * .55}" cy="${y - r * .8}" r="${r * .11}" fill="${P.teal}"/>`); };
const beret = (k, h, c = P.red2) => { const [x, y, r] = h; return k.E(x - r * .15, y - r * .78, r * 1.05, r * .38, c, -8) + k.C(x - r * .1, y - r * 1.18, r * .14, c); };
const shades = (k, h) => { const [x, y, r] = h; return k.D(`<rect x="${x - r * .66}" y="${y - r * .04}" width="${r * .56}" height="${r * .34}" rx="${r * .12}" fill="${P.ink}"/><rect x="${x + r * .1}" y="${y - r * .04}" width="${r * .56}" height="${r * .34}" rx="${r * .12}" fill="${P.ink}"/><path d="M${x - r * .1},${y + r * .06} h${r * .2}" stroke="${P.ink}" stroke-width="2"/>`); };
const headphones = (k, h, c = P.red2) => { const [x, y, r] = h; return k.L(`M${x - r * 1.02},${y} A${r * 1.08},${r * 1.12} 0 0 1 ${x + r * 1.02},${y}`, P.dark, r * .2) + k.R(x - r * 1.25, y - r * .35, r * .42, r * .8, c, r * .15) + k.R(x + r * .83, y - r * .35, r * .42, r * .8, c, r * .15); };
const scarf = (k, o, c = CFG.home) => { const [x, y, r] = headOf(o); return k.R(x - r * 1.05, y + r * .9, r * 2.1, r * .42, c, r * .2) + k.R(x + r * .2, y + r * 1.1, r * .4, r * 1.4, c, 3) + k.D(`<path d="M${x + r * .2},${y + r * 2.2} h${r * .4}" stroke="${P.white}" stroke-width="3"/>`); };
const numberOn = (k, o, n, c = P.white) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return k.text(o.x, o.y - 62 * u, n, 24 * u, c, 900); };

// ---------- instruments and media ----------
const guitar = (k, x, y, a = -25, s = 1, c = P.orange) => rot(k, a, x, y, k.R(x + 16 * s, y - 6 * s, 74 * s, 12 * s, P.wood, 3) + k.R(x + 86 * s, y - 9 * s, 20 * s, 18 * s, P.brownD, 3)
  + k.C(x - 16 * s, y, 28 * s, c) + k.C(x + 12 * s, y, 21 * s, c) + k.D(`<circle cx="${x + 4 * s}" cy="${y}" r="${8 * s}" fill="${P.brownD}"/><path d="M${x - 30 * s},${y - 3 * s} H${x + 100 * s} M${x - 30 * s},${y} H${x + 100 * s} M${x - 30 * s},${y + 3 * s} H${x + 100 * s}" stroke="${P.paper}" stroke-width="${.9 * s}"/>`) + k.R(x - 32 * s, y - 8 * s, 6 * s, 16 * s, P.brownD, 2)
  + k.D([0, 1, 2, 3].map(i => `<path d="M${x + (34 + i * 14) * s},${y - 6 * s} v${12 * s}" stroke="${P.gold}" stroke-width="1.4"/>`).join("")));
const keys = (k, x, y, w, h = 20) => k.R(x, y, w, h, P.white, 2) + k.D([...Array(Math.floor(w / 9))].map((_, i) => `<path d="M${x + i * 9},${y} v${h}" stroke="${P.grayL}" stroke-width="1"/>` + ([0, 1, 3, 4, 5].includes(i % 7) && i * 9 + 9 < w ? `<rect x="${x + i * 9 + 6}" y="${y}" width="6" height="${h * .6}" fill="${P.ink}"/>` : "")).join(""));
const piano = (k, x, base, w = 170) => k.R(x - w / 2, base - 150, w, 110, P.brownD, 6) + k.R(x - w / 2 - 6, base - 158, w + 12, 12, P.wood, 4)
  + k.R(x - w / 2 + 6, base - 88, w - 12, 16, P.wood, 3) + keys(k, x - w / 2 + 8, base - 74, w - 16, 18) + k.R(x - w / 2 + 6, base - 56, w - 12, 10, P.wood, 3)
  + k.R(x - w / 2 + 8, base - 46, 14, 46, P.brownD, 3) + k.R(x + w / 2 - 22, base - 46, 14, 46, P.brownD, 3)
  + k.R(x - 30, base - 136, 60, 40, P.paper, 2) + k.line(`M${x - 22},${base - 124} h44 M${x - 22},${base - 114} h44 M${x - 22},${base - 104} h44`, P.grayD, 1.4) + k.D(note(k, x - 8, base - 112, .5) + note(k, x + 12, base - 120, .5));
const mic = (k, x, y, a = 0) => rot(k, a, x, y, k.R(x - 3.5, y, 7, 26, P.dark, 3) + k.C(x, y - 4, 8, P.grayD) + k.D(`<path d="M${x - 6},${y - 6} h12 M${x - 6},${y - 2} h12" stroke="${P.dark}" stroke-width="1"/>`));
const micStand = (k, x, base, top = 150) => stick(k, x, base - top, base, P.dark, 4) + k.E(x, base, 22, 5, P.dark) + mic(k, x, base - top - 26);
const speaker = (k, x, base, w = 70, h = 120) => k.R(x - w / 2, base - h, w, h, P.dark, 6) + k.C(x, base - h * .3, w * .32, P.grayD) + k.C(x, base - h * .3, w * .14, P.ink) + k.C(x, base - h * .75, w * .2, P.grayD) + k.C(x, base - h * .75, w * .08, P.ink);
const radio = (k, x, base) => k.L(`M${x + 20},${base - 44} l22,-32`, P.grayD, 3) + k.R(x - 40, base - 46, 80, 46, P.red2, 8) + k.R(x - 32, base - 38, 30, 30, P.paper, 15) + k.D(`<circle cx="${x - 17}" cy="${base - 23}" r="11" fill="none" stroke="${P.grayD}" stroke-width="2"/><circle cx="${x - 17}" cy="${base - 23}" r="4" fill="${P.grayD}"/>`) + k.R(x + 6, base - 38, 26, 12, P.cream, 2) + k.C(x + 12, base - 14, 5, P.dark) + k.C(x + 26, base - 14, 5, P.dark);
const drum = (k, x, base, r = 30) => k.R(x - r, base - r * 1.2, r * 2, r * 1.2, P.red2, 4) + k.E(x, base - r * 1.2, r, r * .3, P.paper) + k.line(`M${x - r},${base - r} L${x - r / 2},${base - 4} L${x},${base - r} L${x + r / 2},${base - 4} L${x + r},${base - r}`, P.gold, 2);
const tv = (k, x, base, screen = "", w = 124, h = 84) => k.R(x - 64, base - 36, 128, 36, P.woodL, 4) + k.D(`<path d="M${x},${base - 32} v28" stroke="${P.wood}" stroke-width="2"/><circle cx="${x - 8}" cy="${base - 18}" r="2" fill="${P.wood}"/><circle cx="${x + 8}" cy="${base - 18}" r="2" fill="${P.wood}"/>`)
  + k.R(x - 8, base - 44, 16, 8, P.dark, 2) + k.R(x - w / 2, base - 44 - h, w, h, P.dark, 6) + k.flat(`<rect x="${x - w / 2 + 6}" y="${base - 38 - h}" width="${w - 12}" height="${h - 12}" fill="${CFG.screen}"/>`) + k.D(screen);
const scr = (x, base, w = 124, h = 84) => [x - w / 2 + 6, base - 38 - h, w - 12, h - 12];   // screen rect of tv()
// a football pitch on a screen, drawn as raw svg inside rect [sx, sy, w, h]
const pitchScreen = (sx, sy, w, h) => `<rect x="${sx}" y="${sy}" width="${w}" height="${h}" fill="${P.grass2}"/><path d="M${sx + w / 2},${sy} v${h}" stroke="#fff" stroke-width="1.6"/><circle cx="${sx + w / 2}" cy="${sy + h / 2}" r="${h * .2}" fill="none" stroke="#fff" stroke-width="1.6"/><rect x="${sx}" y="${sy + h * .3}" width="${w * .1}" height="${h * .4}" fill="none" stroke="#fff" stroke-width="1.6"/>`
  + [[.3, .4, P.red2], [.38, .66, P.red2], [.62, .45, P.blue2], [.7, .7, P.blue2], [.55, .25, P.blue2]].map(([a, b, c]) => `<rect x="${sx + w * a - 3}" y="${sy + h * b - 4}" width="6" height="9" rx="2" fill="${c}"/><circle cx="${sx + w * a}" cy="${sy + h * b - 7}" r="3" fill="${P.skin[1]}"/>`).join("") + `<circle cx="${sx + w * .47}" cy="${sy + h * .55}" r="3" fill="#fff"/>`;
const phone = (k, x, y, w = 16, h = 28, screen = P.blueL) => k.R(x - w / 2, y - h / 2, w, h, P.dark, 4) + k.D(`<rect x="${x - w / 2 + 2}" y="${y - h / 2 + 3}" width="${w - 4}" height="${h - 7}" fill="${screen}"/>`);
const camera = (k, x, y, s = 1) => k.R(x - 20 * s, y - 13 * s, 40 * s, 26 * s, P.dark, 4) + k.R(x - 16 * s, y - 18 * s, 12 * s, 6 * s, P.dark, 2) + k.C(x + 2 * s, y, 9 * s, P.grayD) + k.D(`<circle cx="${x + 2 * s}" cy="${y}" r="${5 * s}" fill="${P.blue2}"/><rect x="${x + 10 * s}" y="${y - 10 * s}" width="${6 * s}" height="${4 * s}" fill="${P.paper}"/>`);
const flash = (k, x, y) => k.line(`M${x},${y - 14} v-10 M${x + 12},${y - 10} l8,-8 M${x + 16},${y} h10 M${x + 12},${y + 10} l8,8`, P.gold, 3);
const laptop = (k, x, base) => k.R(x - 34, base - 48, 68, 44, P.grayD, 4) + k.flat(`<rect x="${x - 29}" y="${base - 43}" width="58" height="34" fill="${P.blueL}"/>`) + k.R(x - 44, base - 6, 88, 6, P.gray, 2);

// ---------- sport kit ----------
const tball = (k, x, y, r = 9) => k.C(x, y, r, CFG.ball) + k.D(`<path d="M${x - r * .8},${y - r * .5} q${r * .8},${r * .5} 0,${r * 1.1} M${x + r * .8},${y - r * .5} q${-r * .8},${r * .5} 0,${r * 1.1}" stroke="#fff" stroke-width="1.6" fill="none"/>`);
const football = (k, x, y, r = 14) => k.C(x, y, r, P.white) + k.D(`<path d="M${x},${y - r * .35} l${r * .33},${r * .24} l${-r * .13},${r * .4} h${-r * .4} l${-r * .13},${-r * .4}Z" fill="${P.ink}"/><path d="M${x},${y - r * .35} V${y - r} M${x + r * .33},${y - r * .11} L${x + r * .92},${y - r * .3} M${x + r * .2},${y + r * .29} L${x + r * .55},${y + r * .8} M${x - r * .2},${y + r * .29} L${x - r * .55},${y + r * .8} M${x - r * .33},${y - r * .11} L${x - r * .92},${y - r * .3}" stroke="${P.ink}" stroke-width="1.4"/>`);
const bball = (k, x, y, r = 14) => k.C(x, y, r, P.orange) + k.D(`<path d="M${x - r},${y} H${x + r} M${x},${y - r} V${y + r} M${x - r * .7},${y - r * .7} q${r * .5},${r * .7} 0,${r * 1.4} M${x + r * .7},${y - r * .7} q${-r * .5},${r * .7} 0,${r * 1.4}" stroke="${P.brownD}" stroke-width="1.5" fill="none"/>`);
const racket = (k, x, y, a = 0, s = 1, c = P.red2) => rot(k, a, x, y, k.R(x - 3.5 * s, y, 7 * s, 40 * s, P.dark, 3) + k.L(`M${x - 4 * s},${y} L${x},${y - 12 * s} L${x + 4 * s},${y}`, c, 3 * s)
  + k.E(x, y - 36 * s, 20 * s, 26 * s, c) + k.flat(`<ellipse cx="${x}" cy="${y - 36 * s}" rx="${15 * s}" ry="${21 * s}" fill="${P.paper}"/>`)
  + k.D([...Array(5)].map((_, i) => `<path d="M${x - 12 * s + i * 6 * s},${y - 54 * s} v${36 * s}" stroke="${P.grayD}" stroke-width=".9"/><path d="M${x - 14 * s},${y - 50 * s + i * 7 * s} h${28 * s}" stroke="${P.grayD}" stroke-width=".9"/>`).join("")));
const goal = (k, x, base, w = 120, h = 78) => k.D(`<g stroke="${P.white}" stroke-width="1.4" opacity=".75">` + [...Array(9)].map((_, i) => `<path d="M${x + i * w / 8},${base - h} V${base}"/>`).join("") + [...Array(6)].map((_, i) => `<path d="M${x},${base - h + i * h / 5} H${x + w}"/>`).join("") + `</g>`)
  + stick(k, x, base - h, base, P.white, 7) + stick(k, x + w, base - h, base, P.white, 7) + k.R(x - 3, base - h - 3, w + 6, 7, P.white, 3);
const hoop = (k, x, base, top = 110) => stick(k, x, top, base, P.grayD, 9) + k.R(x - 4, top - 6, 40, 8, P.grayD, 2) + k.R(x + 24, top - 66, 76, 58, P.white, 3)
  + k.D(`<rect x="${x + 48}" y="${top - 46}" width="28" height="22" fill="none" stroke="${P.red2}" stroke-width="3"/>`) + k.R(x + 40, top - 14, 44, 5, P.orange, 2)
  + k.D(`<path d="M${x + 42},${top - 9} l6,26 l8,-26 l8,26 l8,-26 l8,26 l4,-26" stroke="#fff" stroke-width="1.6" fill="none"/>`);
const cone = (k, x, base, s = 1) => k.P(`M${x - 12 * s},${base - 2} L${x},${base - 34 * s} L${x + 12 * s},${base - 2}Z`, P.orange) + k.R(x - 16 * s, base - 4, 32 * s, 5, P.orange, 2) + k.D(`<path d="M${x - 6 * s},${base - 18 * s} h${12 * s}" stroke="#fff" stroke-width="3"/>`);
const trophy = (k, x, y, s = 1) => k.P(`M${x - 22 * s},${y - 60 * s} h${44 * s} q0,${34 * s} ${-22 * s},${40 * s} q${-22 * s},${-6 * s} ${-22 * s},${-40 * s}Z`, P.gold)
  + k.L(`M${x - 21 * s},${y - 54 * s} q${-16 * s},${2 * s} ${-12 * s},${16 * s} q${2 * s},${6 * s} ${12 * s},${6 * s} M${x + 21 * s},${y - 54 * s} q${16 * s},${2 * s} ${12 * s},${16 * s} q${-2 * s},${6 * s} ${-12 * s},${6 * s}`, P.gold, 4 * s)
  + k.R(x - 4 * s, y - 22 * s, 8 * s, 12 * s, P.gold, 2) + k.R(x - 16 * s, y - 12 * s, 32 * s, 12 * s, P.brownD, 3) + k.D(`<ellipse cx="${x - 9 * s}" cy="${y - 46 * s}" rx="${4 * s}" ry="${9 * s}" fill="#fff" opacity=".5"/>`);
const scoreboard = (k, x, y, txt, w = 170, h = 74) => stick(k, x - w / 2 + 20, y, F, P.grayD, 8) + stick(k, x + w / 2 - 20, y, F, P.grayD, 8) + k.R(x - w / 2, y - h, w, h, P.ink, 6)
  + k.R(x - w / 2 + 12, y - h + 10, 24, 14, CFG.home, 2) + k.R(x + w / 2 - 36, y - h + 10, 24, 14, CFG.away, 2) + k.text(x, y - 16, txt, 38, P.gold, 900);
const whistle = (k, x, y) => k.R(x - 7, y - 5, 14, 10, P.grayL, 4) + k.C(x - 8, y + 2, 6, P.grayL);
const dumbbell = (k, x, y, a = 0) => rot(k, a, x, y, k.R(x - 16, y - 3, 32, 6, P.grayD, 2) + k.R(x - 22, y - 10, 9, 20, P.dark, 3) + k.R(x + 13, y - 10, 9, 20, P.dark, 3));
const barbell = (k, x, y, w = 150) => k.R(x - w / 2, y - 4, w, 8, P.grayD, 3) + [-1, 1].map(sg => k.R(x + sg * (w / 2 - 14) - 8, y - 28, 16, 56, P.dark, 4) + k.R(x + sg * (w / 2 - 32) - 6, y - 20, 12, 40, P.red2, 3)).join("");
const backpack = (k, x, y, s = 1, c = P.teal, cd = P.blue) => k.R(x - 30 * s, y - 80 * s, 60 * s, 80 * s, c, 18 * s) + k.R(x - 22 * s, y - 38 * s, 44 * s, 30 * s, cd, 8 * s)
  + k.P(`M${x - 30 * s},${y - 58 * s} Q${x - 30 * s},${y - 82 * s} ${x},${y - 82 * s} Q${x + 30 * s},${y - 82 * s} ${x + 30 * s},${y - 58 * s} Q${x},${y - 50 * s} ${x - 30 * s},${y - 58 * s}Z`, cd) + k.L(`M${x - 9 * s},${y - 84 * s} q${9 * s},${-12 * s} ${18 * s},0`, P.ink, 3.5 * s);
const pack = (k, o, c = P.orange) => { const u = o.s || 1; return k.R(o.x - 30 * u, o.y - 108 * u, 60 * u, 54 * u, c, 10 * u); };
const straps = (k, o, c = P.orange) => { const u = o.s || 1; return k.line(`M${o.x - 13 * u},${o.y - 98 * u} v${40 * u} M${o.x + 13 * u},${o.y - 98 * u} v${40 * u}`, c, 4.5 * u); };
const bike = (k, x, base, c = P.teal) => k.C(x - 40, base - 25, 25, P.dark) + k.C(x + 40, base - 25, 25, P.dark)
  + k.D(`<circle cx="${x - 40}" cy="${base - 25}" r="18" fill="${P.grayL}"/><circle cx="${x + 40}" cy="${base - 25}" r="18" fill="${P.grayL}"/><path d="M${x - 40},${base - 43} v36 M${x - 58},${base - 25} h36 M${x + 40},${base - 43} v36 M${x + 22},${base - 25} h36" stroke="${P.gray}" stroke-width="1.2"/>`)
  + k.L(`M${x - 40},${base - 25} L${x - 6},${base - 25} L${x + 22},${base - 62} L${x - 14},${base - 62} L${x - 6},${base - 25} M${x + 40},${base - 25} L${x + 22},${base - 62} L${x + 18},${base - 76} M${x - 14},${base - 62} L${x - 18},${base - 72}`, c, 5)
  + k.L(`M${x + 8},${base - 78} h18`, P.dark, 5) + k.R(x - 30, base - 76, 24, 7, P.dark, 3);
const cyclist = (k, x, base, o = {}) => {
  const { top = P.red2, bottom = P.navy, skin = P.skin[1], mood = "tired" } = o;
  return k.L(`M${x - 16},${base - 78} L${x + 8},${base - 52} L${x - 4},${base - 27}`, bottom, 11) + bike(k, x, base)
    + k.L(`M${x - 16},${base - 78} L${x + 2},${base - 52} L${x + 14},${base - 36}`, bottom, 11)
    + k.P(`M${x - 28},${base - 74} L${x - 6},${base - 126} L${x + 14},${base - 118} L${x - 4},${base - 72}Z`, top)
    + k.L(`M${x + 4},${base - 116} L${x + 24},${base - 82}`, top, 10) + k.C(x + 24, base - 80, 6, skin)
    + k.head({ x: x + 6, y: base - 144, r: 20, skin, hair: "short", hc: P.hair.black, mood })
    + k.P(`M${x - 16},${base - 152} A22,22 0 0 1 ${x + 28},${base - 152} Q${x + 6},${base - 160} ${x - 16},${base - 152}Z`, P.gold);
};
const skates = (k, o) => { const u = o.s || 1; return k.line(`M${o.x - 22 * u},${o.y + 4} h${24 * u} M${o.x}, ${o.y + 4} h${22 * u}`, P.grayD, 3) + k.line(`M${o.x - 16 * u},${o.y} v4 M${o.x + 16 * u},${o.y} v4`, P.grayD, 2); };

// ---------- games ----------
const dice = (k, x, y, n = 5, s = 22, a = 0) => {
  const pip = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[n];
  return rot(k, a, x, y, k.R(x - s / 2, y - s / 2, s, s, P.white, s * .2) + k.D(pip.map(([a1, b1]) => `<circle cx="${x + a1 * s * .27}" cy="${y + b1 * s * .27}" r="${s * .09}" fill="${n === 1 ? P.red2 : P.ink}"/>`).join("")));
};
// a board seen at an angle on a table top (top edge y0, front edge y1)
const gameBoard = (k, x, y0, y1, w0, w1) => {
  let g = k.P(`M${x - w0 / 2},${y0} H${x + w0 / 2} L${x + w1 / 2},${y1} H${x - w1 / 2}Z`, P.cream);
  const cols = [P.red2, P.gold, P.teal, P.blue2, P.purple, P.leaf];
  let sq = "";
  for (let i = 0; i < 8; i++) for (const t of [0, 1]) {
    const f = t ? .86 : .14, yy = y0 + (y1 - y0) * f, ww = w0 + (w1 - w0) * f, xx = x - ww / 2 + ww * (i + .5) / 8;
    sq += `<rect x="${xx - ww / 20}" y="${yy - 5}" width="${ww / 10}" height="10" fill="${cols[(i + t * 3) % 6]}"/>`;
  }
  for (const t of [.35, .62]) { const yy = y0 + (y1 - y0) * t, ww = w0 + (w1 - w0) * t; sq += `<rect x="${x - ww / 2 + ww / 32}" y="${yy - 5}" width="${ww / 10}" height="10" fill="${cols[t > .5 ? 4 : 2]}"/><rect x="${x + ww / 2 - ww / 32 - ww / 10}" y="${yy - 5}" width="${ww / 10}" height="10" fill="${cols[t > .5 ? 0 : 5]}"/>`; }
  return g + k.D(sq);
};
const pawn = (k, x, base, c, s = 1) => k.P(`M${x - 7 * s},${base} L${x - 3 * s},${base - 16 * s} h${6 * s} L${x + 7 * s},${base}Z`, c) + k.C(x, base - 19 * s, 5 * s, c);
const chessBoard = (k, x, y0, y1, w0, w1, n = 8) => {
  let g = k.P(`M${x - w0 / 2 - 6},${y0 - 4} H${x + w0 / 2 + 6} L${x + w1 / 2 + 8},${y1 + 6} H${x - w1 / 2 - 8}Z`, P.wood), d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const t0 = r / n, t1 = (r + 1) / n, ya = y0 + (y1 - y0) * t0, yb = y0 + (y1 - y0) * t1, wa = w0 + (w1 - w0) * t0, wb = w0 + (w1 - w0) * t1;
    const xa0 = x - wa / 2 + wa * c / n, xa1 = x - wa / 2 + wa * (c + 1) / n, xb0 = x - wb / 2 + wb * c / n, xb1 = x - wb / 2 + wb * (c + 1) / n;
    d += `<path d="M${xa0},${ya} H${xa1} L${xb1},${yb} H${xb0}Z" fill="${(r + c) % 2 ? P.brownD : P.cream}"/>`;
  }
  return g + k.flat(d);
};
const chessPiece = (k, x, base, type, c, s = 1) => {
  const ol = c === P.white ? P.grayD : P.ink;
  let g = k.R(x - 14 * s, base - 8 * s, 28 * s, 8 * s, c, 3) + k.P(`M${x - 10 * s},${base - 8 * s} L${x - 6 * s},${base - 34 * s} h${12 * s} L${x + 10 * s},${base - 8 * s}Z`, c);
  if (type === "pawn") g += k.C(x, base - 40 * s, 9 * s, c);
  if (type === "rook") g += k.R(x - 10 * s, base - 50 * s, 20 * s, 18 * s, c, 2) + k.R(x - 12 * s, base - 58 * s, 7 * s, 10 * s, c, 1) + k.R(x - 3.5 * s, base - 58 * s, 7 * s, 10 * s, c, 1) + k.R(x + 5 * s, base - 58 * s, 7 * s, 10 * s, c, 1);
  if (type === "king") g += k.E(x, base - 44 * s, 12 * s, 11 * s, c) + k.R(x - 2.5 * s, base - 70 * s, 5 * s, 18 * s, c, 1) + k.R(x - 8 * s, base - 65 * s, 16 * s, 5 * s, c, 1);
  if (type === "queen") g += k.E(x, base - 44 * s, 12 * s, 11 * s, c) + [-8, 0, 8].map(d => k.C(x + d * s, base - 58 * s, 3.5 * s, c)).join("") + k.P(`M${x - 11 * s},${base - 50 * s} L${x - 8 * s},${base - 58 * s} L${x},${base - 52 * s} L${x + 8 * s},${base - 58 * s} L${x + 11 * s},${base - 50 * s}Z`, c);
  if (type === "knight") g += k.P(`M${x - 9 * s},${base - 34 * s} q${-2 * s},${-20 * s} ${8 * s},${-30 * s} q${10 * s},${4 * s} ${14 * s},${16 * s} l${-8 * s},${2 * s} q${-2 * s},${6 * s} ${-2 * s},${12 * s}Z`, c);
  return g + k.D(`<path d="M${x - 6 * s},${base - 20 * s} h${12 * s}" stroke="${ol}" stroke-width="1.2" opacity=".5"/>`);
};
const suit = (x, y, t, s = 1) => {
  const red = t === "h" || t === "d", c = red ? P.red2 : P.ink;
  if (t === "h") return `<path d="M${x},${y + 7 * s} C${x - 11 * s},${y - 1 * s} ${x - 7 * s},${y - 10 * s} ${x},${y - 4 * s} C${x + 7 * s},${y - 10 * s} ${x + 11 * s},${y - 1 * s} ${x},${y + 7 * s}Z" fill="${c}"/>`;
  if (t === "d") return `<path d="M${x},${y - 9 * s} L${x + 7 * s},${y} L${x},${y + 9 * s} L${x - 7 * s},${y}Z" fill="${c}"/>`;
  if (t === "s") return `<path d="M${x},${y - 9 * s} C${x - 11 * s},${y - 1 * s} ${x - 7 * s},${y + 8 * s} ${x},${y + 3 * s} C${x + 7 * s},${y + 8 * s} ${x + 11 * s},${y - 1 * s} ${x},${y - 9 * s}Z M${x},${y + 2 * s} l${-4 * s},${7 * s} h${8 * s}Z" fill="${c}"/>`;
  return `<circle cx="${x}" cy="${y - 4 * s}" r="${4 * s}" fill="${c}"/><circle cx="${x - 4.5 * s}" cy="${y + 2 * s}" r="${4 * s}" fill="${c}"/><circle cx="${x + 4.5 * s}" cy="${y + 2 * s}" r="${4 * s}" fill="${c}"/><path d="M${x},${y} l${-3 * s},${8 * s} h${6 * s}Z" fill="${c}"/>`;
};
const card = (k, x, y, a = 0, t = "h", lab = "A", s = 1, back = false) => rot(k, a, x, y + 30 * s, k.R(x - 20 * s, y - 28 * s, 40 * s, 56 * s, back ? P.blue : P.white, 4 * s)
  + (back ? k.D(`<rect x="${x - 15 * s}" y="${y - 23 * s}" width="${30 * s}" height="${46 * s}" rx="3" fill="none" stroke="#fff" stroke-width="2"/><path d="M${x - 15 * s},${y - 23 * s} L${x + 15 * s},${y + 23 * s} M${x + 15 * s},${y - 23 * s} L${x - 15 * s},${y + 23 * s}" stroke="#fff8" stroke-width="1.5"/>`)
    : k.D(suit(x, y + 4 * s, t, 1.4 * s)) + k.text(x - 11 * s, y - 13 * s, lab, 12 * s, t === "h" || t === "d" ? P.red2 : P.ink, 900)));
const ticket = (k, x, y, txt = "CINE", c = P.gold, a = 0, s = 1) => rot(k, a, x, y, k.R(x - 38 * s, y - 20 * s, 76 * s, 40 * s, c, 4) + k.D(`<path d="M${x + 18 * s},${y - 18 * s} v${36 * s}" stroke="${P.brownD}" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="${x - 38 * s}" cy="${y}" r="${5 * s}" fill="${P.paper}"/><circle cx="${x + 38 * s}" cy="${y}" r="${5 * s}" fill="${P.paper}"/>`) + k.text(x - 10 * s, y + 5 * s, txt, 13 * s, P.brownD, 900));
const calendar = (k, x, y, marks = [], icon = null, w = 120, h = 104) => {
  let g = k.R(x - w / 2, y, w, h, P.white, 4) + k.R(x - w / 2, y, w, 18, P.red2, 4) + k.D(`<circle cx="${x - w / 4}" cy="${y + 2}" r="3" fill="${P.ink}"/><circle cx="${x + w / 4}" cy="${y + 2}" r="3" fill="${P.ink}"/>`);
  const cw = (w - 8) / 7, ch = (h - 26) / 4; let d = "";
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const cx = x - w / 2 + 4 + c * cw, cy = y + 22 + r * ch; d += `<rect x="${cx + 1}" y="${cy + 1}" width="${cw - 2}" height="${ch - 2}" fill="${P.cream}"/>`; }
  g += k.flat(d);
  marks.forEach(([r, c]) => { const cx = x - w / 2 + 4 + c * cw + cw / 2, cy = y + 22 + r * ch + ch / 2; g += icon ? icon(cx, cy) : k.D(`<circle cx="${cx}" cy="${cy}" r="${cw * .32}" fill="${P.teal}"/>`); });
  return g;
};

// ---------- home and party things ----------
const sofaBack = (k, x, y, w = 220, c = P.blue2) => k.R(x - 12, y - 66, 30, 66, c, 12) + k.R(x + w - 18, y - 66, 30, 66, c, 12) + k.R(x, y - 84, w, 84, c, 18) + k.D(`<path d="M${x + w / 2},${y - 78} v70" stroke="#0002" stroke-width="2"/>`);
const armchair = (k, x, y, c = P.teal) => k.R(x - 50, y - 130, 100, 90, c, 22) + k.R(x - 64, y - 76, 28, 64, c, 12) + k.R(x + 36, y - 76, 28, 64, c, 12) + k.R(x - 46, y - 58, 92, 36, c, 10) + k.R(x - 48, y - 14, 10, 14, P.wood, 2) + k.R(x + 38, y - 14, 10, 14, P.wood, 2);
const balloon = (k, x, y, c) => k.line(`M${x},${y + 22} q-6,20 2,44`, P.grayD, 1.5) + k.E(x, y, 16, 20, c) + k.P(`M${x - 3},${y + 19} h6 l-3,5Z`, c) + k.D(`<ellipse cx="${x - 6}" cy="${y - 7}" rx="3" ry="6" fill="#fff" opacity=".5"/>`);
const bunting = (k, y, x0 = 0, x1 = 300) => k.line(`M${x0},${y} Q${(x0 + x1) / 2},${y + 22} ${x1},${y}`, P.grayD, 1.6) + [...Array(9)].map((_, i) => { const t = (i + .5) / 9, x = x0 + (x1 - x0) * t, yy = y + 22 * 4 * t * (1 - t) * .5 * 2 * .5 + 2; return k.D(`<path d="M${x - 9},${yy} h18 l-9,18Z" fill="${[P.red2, P.gold, P.teal, P.purple][i % 4]}"/>`); }).join("");
const gift = (k, x, y, w = 40, h = 34, c = P.red2, rc = P.gold) => k.R(x - w / 2, y - h, w, h, c, 3) + k.R(x - w / 2 - 3, y - h - 9, w + 6, 11, c, 3) + k.R(x - 4, y - h - 9, 8, h + 9, rc, 1) + k.E(x - 9, y - h - 14, 9, 6, rc, -25) + k.E(x + 9, y - h - 14, 9, 6, rc, 25);
const cake = (k, x, base, lit = true) => k.E(x, base, 56, 8, P.white) + k.R(x - 46, base - 40, 92, 40, P.rose, 6) + k.R(x - 46, base - 46, 92, 12, P.white, 6) + k.D(`<path d="M${x - 40},${base - 34} q8,8 16,0 q8,8 16,0 q8,8 16,0 q8,8 16,0 q8,8 16,0" stroke="${P.red2}" stroke-width="2.4" fill="none"/>`)
  + [-26, -9, 9, 26].map((d, i) => k.R(x + d - 3, base - 70, 6, 24, [P.blue2, P.gold, P.teal, P.purple][i], 2) + (lit ? k.E(x + d, base - 77, 4, 7, P.orange) : "")).join("");
const popcorn = (k, x, base, s = 1) => [[-14, -50], [-4, -56], [8, -52], [16, -46], [-18, -42], [2, -46], [12, -40], [-8, -44]].map(([a, b]) => k.C(x + a * s, base + b * s, 8 * s, P.cream)).join("")
  + k.P(`M${x - 24 * s},${base - 44 * s} h${48 * s} l${-6 * s},${44 * s} h${-36 * s}Z`, P.white) + k.D([-16, -4, 8].map(d => `<path d="M${x + d * s},${base - 44 * s} L${x + (d + .6 * 6) * s * .9},${base} h${5 * s} L${x + (d + 7) * s},${base - 44 * s}Z" fill="${P.red2}"/>`).join(""));
const frame = (k, x, y, w, h, inner = "") => k.R(x, y, w, h, P.woodL, 4) + k.flat(`<rect x="${x + 7}" y="${y + 7}" width="${w - 14}" height="${h - 14}" fill="${P.sky}"/>`) + k.D(inner);
// little people inside a picture (raw svg), base on y
const tiny = (x, y, top, skin, hair, h = 1) => `<rect x="${x - 8 * h}" y="${y - 22 * h}" width="${16 * h}" height="${22 * h}" rx="${6 * h}" fill="${top}"/><circle cx="${x}" cy="${y - 30 * h}" r="${8 * h}" fill="${skin}"/><path d="M${x - 8 * h},${y - 31 * h} a${8 * h},${8 * h} 0 0 1 ${16 * h},0 q${-8 * h},${-4 * h} ${-16 * h},0Z" fill="${hair}"/>`;
const crib = (k, x, base) => k.R(x - 60, base - 74, 120, 10, P.woodLL, 3) + k.R(x - 60, base - 24, 120, 10, P.woodLL, 3) + [...Array(9)].map((_, i) => k.R(x - 56 + i * 14, base - 66, 5, 46, P.woodLL, 2)).join("") + k.R(x - 64, base - 96, 10, 96, P.woodL, 3) + k.R(x + 54, base - 96, 10, 96, P.woodL, 3);
const book = (k, x, y, w = 40, h = 52, c = P.blue, star = false) => k.R(x, y - h, w, h, c, 3) + k.R(x, y - h, 6, h, P.ink + "33", 2) + k.D(`<rect x="${x + 9}" y="${y - h + 6}" width="${w - 14}" height="${h - 12}" fill="none" stroke="#fff8" stroke-width="2"/>`) + (star ? sparkle(k, x + w / 2 + 3, y - h / 2, 10, P.gold) : "");
const shelf = (k, x, y, w = 110, books = 7) => k.R(x, y, w, 8, P.woodL, 2) + [...Array(books)].map((_, i) => k.R(x + 6 + i * (w - 12) / books, y - 30 - (i % 3) * 5, (w - 12) / books - 3, 30 + (i % 3) * 5, [P.red2, P.teal, P.gold, P.purple, P.blue2, P.orange, P.leaf][i % 7], 2)).join("");
const lampTable = (k, x, base) => k.R(x - 22, base - 50, 44, 8, P.woodL, 2) + k.R(x - 4, base - 42, 8, 42, P.wood, 2) + k.R(x - 3, base - 84, 6, 34, P.dark, 2) + k.P(`M${x - 20},${base - 80} h40 l-8,-28 h-24Z`, P.gold);
const pizza = (k, x, y, r = 42) => k.C(x, y, r, P.tan) + k.C(x, y, r - 7, P.red) + k.flat(`<circle cx="${x}" cy="${y}" r="${r - 10}" fill="#f4d35e"/>`) + k.D([[-.4, -.35], [.35, -.4], [0, .1], [-.45, .35], [.4, .3], [.05, -.65], [.05, .6]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .11}" fill="${P.red2}"/>`).join("") + `<path d="M${x},${y - r + 7} V${y + r - 7} M${x - r + 7},${y} H${x + r - 7} M${x - r * .64},${y - r * .64} L${x + r * .64},${y + r * .64} M${x + r * .64},${y - r * .64} L${x - r * .64},${y + r * .64}" stroke="${P.tan}" stroke-width="2"/>`);
const slice = (k, x, y, a = 0) => rot(k, a, x, y, k.P(`M${x - 16},${y - 30} q16,-6 32,0 L${x},${y + 16}Z`, "#f4d35e") + k.R(x - 17, y - 34, 34, 7, P.tan, 4) + k.D(`<circle cx="${x - 5}" cy="${y - 16}" r="3.5" fill="${P.red2}"/><circle cx="${x + 5}" cy="${y - 6}" r="3" fill="${P.red2}"/>`));
const mug = (k, x, y, c = P.red2) => k.L(`M${x + 10},${y - 18} q10,0 9,8 q-1,7 -9,6`, c, 4) + k.R(x - 12, y - 24, 24, 24, c, 4);

// ---------- settings ----------
const sky = (c = P.sky) => `<rect width="300" height="300" fill="${c}"/>`;
const cloud = (k, x, y, s = 1) => k.flat(`<ellipse cx="${x}" cy="${y}" rx="${34 * s}" ry="${12 * s}" fill="${P.cloud}"/><ellipse cx="${x + 16 * s}" cy="${y - 8 * s}" rx="${20 * s}" ry="${12 * s}" fill="${P.cloud}"/>`);
const fieldBg = (k) => sky() + k.flat(`<rect y="96" width="300" height="70" fill="${P.grayL}"/>` + [0, 1, 2].map(r => [...Array(16)].map((_, i) => `<circle cx="${8 + i * 19 + (r % 2) * 9}" cy="${110 + r * 20}" r="7" fill="${[P.red2, P.blue2, P.gold, P.white, P.teal][(i + r) % 5]}"/>`).join("")).join("") + `<rect y="166" width="300" height="134" fill="${P.grass2}"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${i * 60}" y="166" width="30" height="134" fill="${P.grass}" opacity=".6"/>`).join("") + `<path d="M0,270 H300" stroke="#fff" stroke-width="3" opacity=".8"/>`);
const parkPitch = (k) => k.bg.outdoor() + k.flat(`<path d="M0,250 C100,240 200,262 300,248" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`);
const courtBg = (k) => sky() + k.flat(`<rect y="70" width="300" height="100" fill="${CFG.fence}"/>` + [...Array(16)].map((_, i) => `<path d="M${i * 20},70 l20,100 M${i * 20 + 20},70 l-20,100" stroke="#ffffff33" stroke-width="1.2"/>`).join("") + `<rect y="170" width="300" height="130" fill="${CFG.court}"/><path d="M30,300 L70,178 H230 L270,300 M50,240 H250 M150,206 V300" stroke="#fff" stroke-width="3" fill="none"/>`);
const net = (k, y = 206) => stick(k, 20, y - 44, y + 4, P.dark, 6) + stick(k, 280, y - 44, y + 4, P.dark, 6) + k.R(20, y - 44, 260, 5, P.white, 2) + k.flat([...Array(26)].map((_, i) => `<path d="M${22 + i * 10},${y - 39} V${y}" stroke="#fff" stroke-width="1" opacity=".7"/>`).join("") + [0, 1, 2, 3].map(j => `<path d="M22,${y - 32 + j * 9} H278" stroke="#fff" stroke-width="1" opacity=".7"/>`).join(""));
const stageBg = (k, o = {}) => `<rect width="300" height="300" fill="${o.wall || CFG.stage}"/>` + (o.spot === false ? "" : k.flat(`<path d="M120,0 L80,236 H220 L180,0Z" fill="#fff" opacity=".08"/>`))
  + k.flat(`<rect y="206" width="300" height="94" fill="${CFG.boards}"/><path d="M0,206 H300" stroke="${P.wood}" stroke-width="4"/>` + [1, 2, 3, 4, 5, 6].map(i => `<path d="M${i * 46},206 l${(i - 3.5) * 14},94" stroke="${P.wood}" stroke-width="1.5" opacity=".6"/>`).join(""))
  + `<path d="M0,0 H58 Q42,110 54,236 H0Z" fill="${CFG.curtain}"/><path d="M300,0 H242 Q258,110 246,236 H300Z" fill="${CFG.curtain}"/>` + k.flat(`<path d="M14,0 Q8,120 18,236 M34,0 Q26,120 36,236 M286,0 Q292,120 282,236 M266,0 Q274,120 264,236" stroke="${CFG.curtainD}" stroke-width="3" fill="none"/>`)
  + `<path d="M0,0 H300 V26 Q275,40 250,26 Q225,40 200,26 Q175,40 150,26 Q125,40 100,26 Q75,40 50,26 Q25,40 0,26Z" fill="${CFG.curtainD}"/>`;
const cinemaBg = (k, screen = "") => `<rect width="300" height="300" fill="${P.navy}"/>` + k.flat(`<rect x="30" y="24" width="240" height="120" fill="${P.white}" opacity=".95"/>` + screen + `<path d="M30,144 L-30,300 H330 L270,144Z" fill="#ffffff10"/>`);
const seatRow = (k, y, xs, c = P.red2) => xs.map(x => k.R(x - 26, y, 52, 70, c, 12)).join("");
const crowd = (k, y, n = 12, x0 = 0, step = 26) => [...Array(n)].map((_, i) => { const x = x0 + i * step + (i % 2) * 4, yy = y + (i % 3) * 5; return k.R(x - 13, yy + 10, 26, 40, [P.red2, P.teal, P.gold, P.blue2, P.purple][i % 5], 10) + k.head({ x, y: yy, r: 11, skin: P.skin[i % 5], hair: ["short", "long", "bald", "pony", "short"][i % 5], hc: [P.hair.brown, P.hair.black, P.hair.blond, P.hair.red, P.hair.black][i % 5], face: "back" }); }).join("");
const riverBg = (k) => k.bg.outdoor() + k.flat(`<path d="M0,214 C80,204 200,228 300,212 V262 C200,276 90,252 0,264Z" fill="${CFG.water}"/><path d="M30,236 q14,-5 28,0 M150,240 q14,-5 28,0 M230,232 q14,-5 28,0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>`);
const seaBg = (k) => sky() + `<circle cx="244" cy="56" r="24" fill="${P.sun}"/>` + cloud(k, 70, 50) + k.flat(`<rect y="150" width="300" height="150" fill="${CFG.water}"/><path d="M0,176 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 M0,262 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6"/>`);
const snowBg = (k) => sky("#d7e9f4") + k.flat(`<path d="M0,190 C90,170 190,200 300,180 V300 H0Z" fill="${CFG.snow}"/><path d="M0,230 C100,216 200,244 300,226" stroke="${P.blueL}" stroke-width="3" fill="none"/>`) + k.flat(`<path d="M20,190 L50,130 L80,190Z M230,184 L262,120 L294,184Z" fill="${P.leafD}"/>`) + snowDots(k);
const rinkBg = (k) => `<rect width="300" height="300" fill="${P.wallBlue}"/>` + k.flat(`<rect y="60" width="300" height="20" fill="${P.blue}"/>` + [...Array(7)].map((_, i) => `<path d="M${i * 50},80 V150" stroke="#fff" stroke-width="2" opacity=".7"/>`).join("") + `<rect y="150" width="300" height="20" fill="${P.white}"/><rect y="150" width="300" height="5" fill="${P.red2}"/><rect y="170" width="300" height="130" fill="${CFG.ice}"/><path d="M30,214 q50,-14 90,4 M170,262 q40,-20 100,-4 M60,280 q30,-8 60,0" stroke="${P.blueL}" stroke-width="3" fill="none"/>`);
const gymBg = (k, wall = P.wall3) => k.bg.room({ wall, floor: P.woodL, window: false }) + k.flat(`<rect x="196" y="40" width="90" height="140" fill="${P.blueL}" opacity=".6"/>`) + k.R(20, 200, 120, 10, P.blue2, 3) + k.R(214, 120, 70, 8, P.grayD, 2) + k.R(214, 160, 70, 8, P.grayD, 2);
const poolBg = (k) => `<rect width="300" height="300" fill="${P.wallBlue}"/>` + k.flat([...Array(10)].map((_, i) => `<path d="M${i * 30},0 V140" stroke="#fff" stroke-width="1.5" opacity=".6"/>`).join("") + `<path d="M0,40 H300 M0,80 H300 M0,120 H300" stroke="#fff" stroke-width="1.5" opacity=".6"/>`)
  + `<rect y="140" width="300" height="16" fill="${P.tile}"/><rect y="156" width="300" height="144" fill="${CFG.water}"/>` + k.flat([196, 252].map(y => `<path d="M0,${y} H300" stroke="${P.red2}" stroke-width="5" stroke-dasharray="10 8"/>`).join("") + `<path d="M0,176 q20,-7 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`);
const brickWall = (k, y0 = 20, y1 = 236, c = CFG.brick) => k.flat(`<rect y="${y0}" width="300" height="${y1 - y0}" fill="${c}"/>` + [...Array(Math.ceil((y1 - y0) / 18))].map((_, r) => `<path d="M0,${y0 + r * 18} H300" stroke="#f3e3d3" stroke-width="2"/>` + [...Array(9)].map((_, i) => `<path d="M${i * 36 + (r % 2) * 18},${y0 + r * 18} v18" stroke="#f3e3d3" stroke-width="2"/>`).join("")).join(""));
const nightStreet = (k) => `<rect width="300" height="300" fill="${CFG.night}"/>` + k.flat([[40, 40], [90, 20], [150, 30], [270, 24], [210, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join("") + `<rect y="236" width="300" height="64" fill="#3c4664"/>`);

// ---------- walkers ----------
const walker = (k, o) => {
  const { x, y, s = 1, age, dir = 1, bottom = P.dark, shoes = P.ink } = o, u = s * (age === "kid" ? .8 : 1);
  const legs = k.L(`M${x - 4 * u},${y - 50 * u} L${x - 12 * u},${y - 26 * u} L${x - 22 * u},${y - 7 * u}`, bottom, 12 * u) + k.E(x - 25 * u, y - 5 * u, 10 * u, 5 * u, shoes, -18)
    + k.L(`M${x + 4 * u},${y - 50 * u} Q${x + 15 * u},${y - 28 * u} ${x + 18 * u},${y - 6 * u}`, bottom, 12 * u) + k.E(x + 25 * u, y - 4 * u, 11 * u, 5 * u, shoes);
  const g = legs + fig(k, { ...o, legs: "stand", bottom: "none", shoes: "none" });
  return dir < 0 ? flip(k, x, g) : g;
};
const runner = (k, o) => {
  const { x, y, s = 1, age, dir = 1, bottom = P.dark, shoes = P.ink, lean = 8 } = o, u = s * (age === "kid" ? .8 : 1), Y = y + 6 * u;
  const legs = k.L(`M${x - 4 * u},${Y - 50 * u} L${x - 16 * u},${Y - 28 * u} L${x - 38 * u},${Y - 24 * u}`, bottom, 12 * u) + k.E(x - 42 * u, Y - 22 * u, 10 * u, 5 * u, shoes, -40)
    + k.L(`M${x + 4 * u},${Y - 50 * u} L${x + 26 * u},${Y - 36 * u} L${x + 20 * u},${Y - 12 * u}`, bottom, 12 * u) + k.E(x + 26 * u, Y - 10 * u, 10 * u, 5 * u, shoes);
  const g = rot(k, lean, x, y, legs + fig(k, { arms: ["back", "front"], ...o, y: Y, legs: "stand", bottom: "none", shoes: "none" }));
  return dir < 0 ? flip(k, x, g) : g;
};
const kicker = (k, o) => {   // one leg swung forward to kick, to the right
  const { x, y, s = 1, age, bottom = P.dark, shoes = P.ink } = o, u = s * (age === "kid" ? .8 : 1);
  const legs = k.R(x - 15 * u, y - 50 * u, 12 * u, 48 * u, bottom, 5 * u) + k.E(x - 10 * u, y - 2 * u, 10 * u, 5 * u, shoes)
    + k.L(`M${x + 8 * u},${y - 46 * u} L${x + 30 * u},${y - 24 * u} L${x + 46 * u},${y - 16 * u}`, bottom, 12 * u) + k.E(x + 50 * u, y - 15 * u, 10 * u, 5 * u, shoes, -20);
  return legs + fig(k, { arms: ["out", "back"], ...o, legs: "stand", bottom: "none", shoes: "none" });
};
const dogSide = (k, x, y, s = 1, o = {}) => {
  const { dir = 1, col = P.brown, ear = P.brownD, run = false, ball = false } = o;
  let g = k.L(`M${x - 28 * s},${y - 40 * s} q${-16 * s},${-8 * s} ${-14 * s},${-28 * s}`, col, 7 * s);
  const legs = run ? [[-22, -30, -46, -14], [-14, -30, -30, -6], [18, -30, 40, -14], [26, -30, 46, -22]] : [[-24, -30, -26, 0], [-12, -30, -12, 0], [14, -30, 14, 0], [26, -30, 28, 0]];
  legs.forEach(([a, b, c, d]) => { g += k.L(`M${x + a * s},${y + b * s} L${x + c * s},${y + d * s}`, col, 8 * s) + k.E(x + (c + 3) * s, y + d * s, 6 * s, 3.5 * s, col); });
  g += k.E(x, y - 38 * s, 34 * s, 15 * s, col);
  const hx = x + 34 * s, hy = y - 58 * s;
  g += k.C(hx, hy, 14 * s, col) + k.E(hx + 13 * s, hy + 5 * s, 10 * s, 7 * s, P.tan) + k.C(hx + 22 * s, hy + 2 * s, 3.5 * s, P.ink)
    + k.E(hx - 6 * s, hy + 4 * s, 6 * s, 12 * s, ear, 20) + k.D(`<circle cx="${hx + 3 * s}" cy="${hy - 4 * s}" r="${2.4 * s}" fill="${P.ink}"/>`) + k.R(hx - 13 * s, hy + 9 * s, 8 * s, 5 * s, P.red2, 2);
  if (ball) g += tball(k, hx + 22 * s, hy + 12 * s, 9 * s);
  return dir < 0 ? flip(k, x, g) : g;
};
const leash = (k, x1, y1, x2, y2) => k.line(`M${x1},${y1} Q${(x1 + x2) / 2},${Math.max(y1, y2) + 24} ${x2},${y2}`, P.red2, 2.6);
const clockAt = (k, x, y, r, h, m = 0) => {
  const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
  return k.C(x, y, r, P.paper) + k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.dark}" stroke-width="3.5"/>` + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${x + Math.sin(a) * r * .78}" cy="${y - Math.cos(a) * r * .78}" r="1.6" fill="${P.dark}"/>`; }).join("")
    + `<path d="M${x},${y} L${x + Math.sin(ha) * r * .5},${y - Math.cos(ha) * r * .5} M${x},${y} L${x + Math.sin(ma) * r * .75},${y - Math.cos(ma) * r * .75}" stroke="${P.dark}" stroke-width="3" stroke-linecap="round"/>`);
};

// ---------- scenes ----------
export default {
  // el deporte: the sports shop has balls and rackets
  el_deporte_1: (k) => ({
    bg: `<rect width="300" height="300" fill="${P.wall3}"/><rect y="236" width="300" height="64" fill="${P.tile}"/>` + k.flat(`<rect x="0" y="0" width="300" height="22" fill="${P.teal}"/>`),
    subj: k.R(20, 104, 260, 8, P.woodL, 2) + k.R(20, 176, 260, 8, P.woodL, 2) + k.R(20, 228, 260, 8, P.woodL, 2) + k.R(22, 104, 6, 132, P.wood, 2) + k.R(272, 104, 6, 132, P.wood, 2)
      + football(k, 50, 88, 15) + bball(k, 88, 88, 15) + football(k, 126, 88, 15) + bball(k, 164, 88, 15)
      + racket(k, 200, 100, -10, .9, P.red2) + racket(k, 230, 100, 0, .9, P.blue2) + racket(k, 260, 100, 10, .9, P.teal)
      + [44, 64, 84, 104].map(x => tball(k, x, 168, 8)).join("") + [128, 148].map(x => tball(k, x, 168, 8)).join("") + k.R(180, 152, 80, 24, P.gold, 4) + k.text(220, 170, "OFERTA", 13, P.redD)
      + [50, 110, 170, 230].map((x, i) => k.P(`M${x - 22},${226} v-14 q0,-8 10,-10 l14,-2 q6,8 16,8 h4 v18Z`, [P.red2, P.blue2, P.white, P.purple][i]) + k.R(x - 24, 224, 50, 6, P.paper, 2)).join(""),
  }),
  // el deporte: cycling is a tough sport (uphill, sweating)
  el_deporte_2: (k) => ({
    bg: sky() + `<circle cx="250" cy="52" r="22" fill="${P.sun}"/>` + k.flat(`<path d="M0,150 L70,70 L130,140 L190,60 L300,150 V300 H0Z" fill="${P.grayL}"/><path d="M0,300 L0,250 L300,140 V300Z" fill="${P.grass2}"/><path d="M0,268 L300,158" stroke="#8d8f94" stroke-width="34"/><path d="M0,268 L300,158" stroke="#fff" stroke-width="2" stroke-dasharray="12 10"/>`),
    subj: rot(k, -20, 150, 214, cyclist(k, 150, 214, { top: P.red2 })) + sweat(k, 196, 92) + sweat(k, 206, 106) + sweat(k, 186, 82) + k.line(`M70,250 l-24,8 M76,262 l-28,10`, P.grayD, 3),
  }),
  // el fútbol: kids play football in the park
  el_futbol_1: (k) => ({
    bg: parkPitch(k),
    subj: goal(k, 190, 226, 96, 64) + kicker(k, { x: 90, y: 250, age: "kid", hair: "kid", top: P.red2, bottom: P.navy, skin: P.skin[2], hc: P.hair.black, mood: "laugh" })
      + football(k, 156, 236, 13) + speed(k, 136, 228, 1, 2, 18)
      + fig(k, { x: 236, y: 240, s: .8, age: "kid", hair: "pony", hc: P.hair.brown, top: P.gold, bottom: P.navy, arms: ["out", "out"], mood: "wow" }),
  }),
  // el fútbol: dad watches football on TV
  el_futbol_2: (k) => ({
    bg: k.bg.living({ window: false }) + k.lamp(262, 236),
    subj: tv(k, 150, 170, pitchScreen(...scr(150, 170))) + backView(k, 150, 196, { r: 26, top: CFG.home, hair: "short", hc: P.hair.black })
      + sofaBack(k, 50, 300, 200, P.blue2),
  }),
  // el tenis: she plays tennis with her friend
  el_tenis_1: (k) => ({
    bg: courtBg(k),
    subj: fig(k, { x: 150, y: 196, s: .55, hair: "pony", hc: P.hair.black, top: P.teal, bottom: P.white, dress: true, skin: P.skin[3], arms: ["down", "out"] }) + racket(k, 184, 146, 50, .55, P.blue2)
      + net(k, 206) + tball(k, 112, 132, 7) + speed(k, 128, 128, -1, 2, 16)
      + fig(k, { x: 96, y: 290, s: .95, hair: "long", hc: P.hair.blond, top: P.rose, bottom: P.white, dress: true, arms: ["out", "down"], mood: "laugh" }) + racket(k, 37, 202, -55, .95, P.red2),
  }),
  // el tenis: tennis balls are yellow
  el_tenis_2: (k) => ({
    bg: courtBg(k),
    subj: k.R(40, 200, 220, 14, P.woodL, 3) + k.R(54, 214, 10, 40, P.wood, 2) + k.R(236, 214, 10, 40, P.wood, 2)
      + k.R(70, 120, 56, 80, P.grayL, 8) + k.E(98, 120, 28, 8, P.gray) + k.D(`<rect x="70" y="146" width="56" height="26" fill="${P.red2}"/>`)
      + tball(k, 98, 108, 16) + tball(k, 152, 186, 14) + tball(k, 182, 188, 14) + tball(k, 212, 186, 14)
      + racket(k, 236, 196, 70, 1.1, P.blue2),
  }),
  // la música: I listen to music with headphones
  la_musica_1: (k) => {
    const o = { x: 150, y: 250, hair: "short", hc: P.hair.black, skin: P.skin[2], top: P.purple, bottom: P.navy, legs: "sit", mood: "sleep", arms: [[132, 170, 112, 186], "down"] };
    return {
      bg: k.bg.bedroom({ frame: true }) + k.plant(268, 236, .8),
      subj: k.sofa(60, 250, 180, P.teal) + fig(k, o) + headphones(k, headOf(o), P.red2) + phone(k, 132, 166, 16, 28) + notes(k, [[90, 96], [210, 86, 1.2], [232, 130], [70, 140, .9]]),
    };
  },
  // la música: the music is very loud
  la_musica_2: (k) => {
    const o = { x: 210, y: 236, hair: "bun", hc: P.hair.brown, top: P.gold, bottom: P.blue, mood: "angry", arms: [[188, 116, 168, 100], [232, 116, 252, 100]] };
    return {
      bg: k.bg.living({ frame: false, window: false }),
      subj: speaker(k, 70, 236, 84, 150) + waves(k, 120, 148, 1, 3, P.red2) + notes(k, [[60, 60, 1.4], [120, 54, 1.2], [140, 90, 1.1]], P.ink) + fig(k, o) + shake(k, 252, 82) + shake(k, 164, 82),
    };
  },
  // la canción: mum sings a song to the baby
  la_cancion_1: (k) => ({
    bg: k.bg.bedroom({ window: false }) + k.flat(`<rect x="196" y="34" width="70" height="60" rx="4" fill="${P.paper}"/><rect x="202" y="40" width="58" height="48" fill="${CFG.night}"/><circle cx="236" cy="62" r="11" fill="#f4f1de"/><circle cx="241" cy="58" r="9" fill="${CFG.night}"/>`),
    subj: fig(k, { x: 80, y: 236, hair: "long", hc: P.hair.red, top: P.teal, bottom: P.navy, mood: "wow", arms: ["down", [124, 160, 112, 140]] })
      + k.head({ x: 190, y: 160, r: 18, skin: P.skin[0], hair: "kid", hc: P.hair.red, mood: "sleep" }) + k.R(150, 166, 82, 30, P.rose, 10) + crib(k, 190, 236)
      + notes(k, [[104, 98], [130, 74, 1.1], [158, 100, .9]]),
  }),
  // la canción: this song is playing on the radio
  la_cancion_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: k.R(20, 176, 150, 12, P.woodL, 3) + k.R(26, 188, 138, 48, P.wood, 3) + k.D(`<path d="M95,190 v44" stroke="${P.woodL}" stroke-width="2"/>`) + radio(k, 76, 176) + waves(k, 124, 130, 1, 2, P.grayD)
      + notes(k, [[64, 110], [96, 92, 1.2], [128, 104], [110, 70, .9]])
      + fig(k, { x: 222, y: 236, hair: "pony", hc: P.hair.black, top: P.red2, bottom: P.navy, skin: P.skin[3], mood: "laugh", arms: ["hip", "wave"] }),
  }),
  // cantar: we sing at dad's birthday
  cantar_1: (k) => {
    const a = { x: 60, y: 236, s: .9, hair: "long", hc: P.hair.brown, top: P.teal, bottom: P.navy, mood: "wow", arms: ["down", "out"] };
    const b = { x: 240, y: 236, s: .9, age: "kid", hair: "kid", hc: P.hair.brown, top: P.gold, bottom: P.blue, mood: "wow", arms: ["out", "down"] };
    const d = { x: 150, y: 236, hair: "short", hc: P.hair.black, top: P.blue, bottom: P.dark, mood: "laugh", must: true, legs: "sit", arms: ["front", "front"] };
    return {
      bg: k.bg.room({ window: false, wall: P.wall }) + bunting(k, 26),
      subj: fig(k, a) + fig(k, b) + fig(k, d) + hatCone(k, headOf(d), P.purple) + hatCone(k, headOf(b), P.teal)
        + k.R(70, 176, 160, 12, P.woodL, 3) + k.R(84, 188, 12, 48, P.wood, 2) + k.R(204, 188, 12, 48, P.wood, 2) + cake(k, 150, 172) + notes(k, [[40, 92], [100, 60], [206, 70], [262, 100]]),
    };
  },
  // cantar: the birds sing in the tree
  cantar_2: (k) => ({
    bg: k.bg.park({ trees: false }),
    subj: k.R(136, 120, 28, 116, P.trunk, 6) + k.L(`M150,150 L70,118 M150,140 L238,112`, P.trunk, 9) + k.C(150, 82, 62, P.leaf) + k.C(96, 96, 36, P.leafD) + k.C(206, 92, 40, P.leaf)
      + k.bird(88, 110, 1.1, P.blue2) + flip(k, 214, k.bird(214, 104, 1.1, P.gold)) + k.bird(150, 136, 1, P.red2)
      + k.D(`<path d="M104,98 l8,-2 l-6,6Z M198,92 l-8,-2 l6,6Z" fill="${P.ink}"/>`) + notes(k, [[118, 60], [176, 52, 1.1], [246, 64], [60, 70, .9]]),
  }),
  // bailar: the couple dances in the living room
  bailar_1: (k) => ({
    bg: k.bg.living() + radio(k, 262, 236),
    subj: fig(k, { x: 108, y: 236, hair: "short", hc: P.hair.black, top: P.navy, bottom: P.dark, skin: P.skin[3], mood: "laugh", arms: ["hip", [150, 110, 134, 130]] })
      + fig(k, { x: 190, y: 236, hair: "long", hc: P.hair.brown, top: P.red2, dress: true, bottom: P.skin[1], mood: "laugh", arms: [[154, 106, 168, 126], "wave"] })
      + notes(k, [[150, 70], [70, 90, .9], [236, 150, .9]]) + k.line(`M80,236 q-10,-6 -18,0 M220,236 q10,-6 18,0`, P.grayD, 2.4),
  }),
  // bailar: the girl dances ballet in class
  bailar_2: (k) => ({
    bg: k.bg.room({ wall: P.wallBlue, floor: P.woodL, window: false }) + k.flat(`<rect x="20" y="30" width="260" height="140" fill="#eaf4f8" opacity=".9"/><path d="M20,30 h260 v140 h-260Z" stroke="${P.grayL}" stroke-width="4" fill="none"/>`) + stick(k, 150, 150, 158, P.woodL, 300) + [40, 260].map(x => stick(k, x, 150, 236, P.grayD, 4)).join(""),
    subj: fig(k, { x: 150, y: 236, s: 1.05, age: "kid", hair: "bun", hc: P.hair.brown, top: P.rose, dress: false, bottom: P.rose, mood: "happy", arms: [[106, 92, 112, 120], [176, 96, 186, 112]] })
      + k.E(150, 172, 44, 11, P.rose) + k.E(150, 166, 36, 9, P.pink)
      + fig(k, { x: 60, y: 236, s: .7, age: "kid", hair: "bun", hc: P.hair.black, top: P.lilac, bottom: P.lilac, skin: P.skin[3], arms: ["out", "up"] }) + k.E(60, 191, 26, 7, P.lilac)
      + fig(k, { x: 246, y: 236, s: .7, age: "kid", hair: "bun", hc: P.hair.blond, top: P.lilac, bottom: P.lilac, arms: ["up", "out"] }) + k.E(246, 191, 26, 7, P.lilac),
  }),
  // la guitarra: my uncle plays the guitar
  la_guitarra_1: (k) => ({
    bg: k.bg.living({ window: true }),
    subj: k.chair(120, 236, P.woodL) + fig(k, { x: 150, y: 236, hair: "short", hc: P.hair.brown, beard: true, top: P.leaf, bottom: P.navy, mood: "happy", legs: "sit", arms: [[132, 150, 112, 140], [188, 128, 186, 144]] })
      + guitar(k, 136, 160, -22, 1, P.orange) + notes(k, [[230, 90], [252, 130, .9], [60, 100]]),
  }),
  // la guitarra: the guitar is on the bed
  la_guitarra_2: (k) => ({
    bg: k.bg.bedroom(),
    subj: k.bed(40, 236, 220, P.purple) + guitar(k, 120, 156, -6, 1.15, P.orange) + lampTable(k, 276, 236),
  }),
  // la película: we watch a film at home
  la_pelicula_1: (k) => {
    const [sx, sy, w, h] = scr(150, 166, 150, 96);
    const film = `<rect x="${sx}" y="${sy}" width="${w}" height="${h}" fill="${P.blueL}"/><path d="M${sx},${sy + h} L${sx + 40},${sy + 40} L${sx + 70},${sy + 60} L${sx + 100},${sy + 30} L${sx + w},${sy + h}Z" fill="${P.leaf}"/><circle cx="${sx + 110}" cy="${sy + 20}" r="10" fill="${P.sun}"/>` + tiny(sx + 50, sy + h - 4, P.red2, P.skin[1], P.hair.black, 1.1) + `<path d="M${sx + 30},${sy + h - 30} l20,-6" stroke="${P.gray}" stroke-width="3"/>`;
    return {
      bg: k.bg.living({ frame: false, window: false }) + k.flat(`<rect width="300" height="236" fill="#00000030"/>`),
      subj: tv(k, 150, 166, film, 150, 96) + backView(k, 102, 182, { r: 18, top: P.teal, hair: "long", hc: P.hair.brown }) + backView(k, 150, 190, { r: 15, top: P.gold, hair: "kid", hc: P.hair.black }) + backView(k, 198, 182, { r: 18, top: P.red2, hair: "short", hc: P.hair.black })
        + popcorn(k, 150, 236, .8) + sofaBack(k, 50, 296, 200, P.purple),
    };
  },
  // la película: this film is scary
  la_pelicula_2: (k) => {
    const [sx, sy, w, h] = scr(96, 200, 140, 100);
    const ghost = `<rect x="${sx}" y="${sy}" width="${w}" height="${h}" fill="#2a2240"/><circle cx="${sx + 100}" cy="${sy + 22}" r="12" fill="#f4f1de"/><path d="M${sx + 30},${sy + h - 10} V${sy + 40} a26,26 0 0 1 52,0 V${sy + h - 10} l-9,-8 l-9,8 l-8,-8 l-9,8 l-8,-8Z" fill="#fff"/><circle cx="${sx + 47}" cy="${sy + 44}" r="4" fill="${P.ink}"/><circle cx="${sx + 64}" cy="${sy + 44}" r="4" fill="${P.ink}"/><ellipse cx="${sx + 56}" cy="${sy + 58}" rx="5" ry="7" fill="${P.ink}"/><path d="M${sx + 96},${sy + 50} l8,-6 l4,4 l4,-4 l8,6 l-8,-2 l-4,4 l-4,-4Z" fill="${P.ink}"/>`;
    return {
      bg: k.bg.living({ frame: false, window: false }) + k.flat(`<rect width="300" height="300" fill="#1a1530" opacity=".55"/>`),
      subj: tv(k, 96, 200, ghost, 140, 100) + fig(k, { x: 234, y: 236, hair: "short", hc: P.hair.blond, top: P.gold, bottom: P.blue, mood: "wow", arms: ["up", "up"] }) + shake(k, 182, 104) + shake(k, 270, 104) + sweat(k, 256, 106),
    };
  },
  // el cine: at the cinema we eat popcorn
  el_cine_1: (k) => ({
    bg: cinemaBg(k, `<path d="M30,144 L90,74 L130,104 L180,60 L270,144Z" fill="${P.leaf}"/><circle cx="220" cy="60" r="16" fill="${P.sun}"/>`),
    subj: backView(k, 96, 172, { r: 22, top: P.teal, hair: "pony", hc: P.hair.black, arms: [[136, 196]] }) + backView(k, 204, 172, { r: 22, top: P.gold, hair: "short", hc: P.hair.brown, arms: [[166, 196]] })
      + seatRow(k, 214, [96, 204, 20, 280]) + popcorn(k, 150, 240, 1.3),
  }),
  // el cine: the cinema is next to the bank
  el_cine_2: (k) => ({
    bg: sky() + `<circle cx="256" cy="40" r="18" fill="${P.sun}"/><rect y="236" width="300" height="64" fill="#8d8f94"/><rect y="236" width="300" height="10" fill="${P.grayL}"/>`,
    subj: k.R(14, 70, 136, 166, P.purple, 3) + k.R(24, 82, 116, 34, P.gold, 4) + k.text(82, 109, "CINE", 26, P.redD, 900) + k.R(30, 126, 46, 62, P.paper, 2) + k.R(88, 126, 46, 62, P.paper, 2)
      + k.flat(`<rect x="34" y="130" width="38" height="54" fill="${P.blue2}"/><rect x="92" y="130" width="38" height="54" fill="${P.red}"/><circle cx="53" cy="150" r="9" fill="${P.gold}"/><path d="M96,180 l14,-24 l16,24Z" fill="${P.leaf}"/>`) + k.R(64, 196, 36, 40, P.redD, 2)
      + k.P(`M156,104 L223,72 L290,104Z`, P.white) + k.R(160, 104, 126, 14, P.grayL, 2) + [172, 202, 232, 262].map(x => k.R(x, 118, 12, 100, P.white, 2)).join("") + k.R(156, 218, 134, 18, P.grayL, 2) + k.text(223, 98, "BANCO", 15, P.blue, 900),
  }),
  // el teatro: the theatre has red curtains
  el_teatro_1: (k) => ({
    bg: `<rect width="300" height="300" fill="${CFG.stage}"/>` + k.flat(`<rect y="196" width="300" height="104" fill="${P.navy}"/>`),
    subj: k.R(10, 0, 280, 200, P.woodL, 0) + k.flat(`<rect x="40" y="40" width="220" height="150" fill="${P.ink}"/>`)
      + k.P(`M40,30 H150 Q126,110 146,190 H40Z`, CFG.curtain) + k.P(`M260,30 H150 Q174,110 154,190 H260Z`, CFG.curtain)
      + k.line(`M60,30 Q54,110 64,190 M84,30 Q76,110 88,190 M110,30 Q100,110 114,190 M240,30 Q246,110 236,190 M216,30 Q224,110 212,190 M190,30 Q200,110 186,190`, CFG.curtainD, 3)
      + k.P(`M30,20 H270 V44 Q240,58 210,44 Q180,58 150,44 Q120,58 90,44 Q60,58 30,44Z`, CFG.curtainD) + k.R(30, 186, 240, 14, P.wood, 2)
      + seatRow(k, 222, [40, 100, 160, 220, 280].map(x => x - 10), P.red2) + k.D([30, 90, 150, 210, 270].map((x, i) => `<circle cx="${x}" cy="216" r="11" fill="${[P.hair.brown, P.hair.black, P.hair.blond, P.hair.gray, P.hair.red][i]}"/>`).join("")),
  }),
  // el teatro: the children do theatre at school
  el_teatro_2: (k) => {
    const a = { x: 90, y: 230, age: "kid", hair: "kid", hc: P.hair.black, top: P.purple, bottom: P.purple, dress: true, skin: P.skin[2], mood: "laugh", arms: ["out", "up"] };
    const b = { x: 210, y: 230, age: "kid", hair: "pony", hc: P.hair.brown, top: P.leaf, bottom: P.navy, mood: "wow", arms: ["out", "out"] };
    return {
      bg: k.bg.classroom(),
      subj: k.R(14, 224, 272, 18, P.woodL, 3) + k.R(150, 116, 80, 108, P.grayL, 2) + k.D(`<path d="M150,116 h16 v-14 h16 v14 h16 v-14 h16 v14 h16" fill="${P.grayL}"/><rect x="178" y="180" width="24" height="44" rx="12" fill="${P.dark}"/>`)
        + fig(k, a) + crown(k, headOf(a)) + k.P(`M70,${230 - 104} L50,230 H130 L110,126Z`, P.red2) + fig(k, a)
        + fig(k, b) + k.E(196, headOf(b)[1] - 22, 7, 14, P.leaf, -20) + k.E(224, headOf(b)[1] - 22, 7, 14, P.leaf, 20) + k.C(260, 200, 12, P.gold) + stick(k, 260, 212, 230, P.wood, 4),
    };
  },
  // la fiesta: there is a party at my house
  la_fiesta_1: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wall2 }) + bunting(k, 20),
    subj: balloon(k, 40, 80, P.red2) + balloon(k, 66, 70, P.gold) + balloon(k, 262, 76, P.teal) + balloon(k, 238, 90, P.purple)
      + fig(k, { x: 80, y: 236, s: .95, hair: "long", hc: P.hair.black, top: P.red2, dress: true, bottom: P.skin[2], skin: P.skin[2], mood: "laugh", arms: ["up", "wave"] })
      + fig(k, { x: 150, y: 236, s: .95, hair: "short", hc: P.hair.brown, top: P.teal, bottom: P.navy, mood: "laugh", arms: ["hip", "up"] })
      + fig(k, { x: 222, y: 236, s: .95, hair: "bun", hc: P.hair.blond, top: P.purple, bottom: P.dark, mood: "wow", arms: ["up", "hip"] })
      + hatCone(k, headOf({ x: 150, y: 236, s: .95 }), P.gold) + confetti(k, 20, 30, 280, 120, 22),
  }),
  // la fiesta: I take a present to the party
  la_fiesta_2: (k) => ({
    bg: sky() + k.flat(`<rect y="40" width="300" height="196" fill="${P.wall2}"/><rect y="236" width="300" height="64" fill="${P.grayL}"/>`) + k.window(26, 70, 70, 60),
    subj: k.R(150, 72, 100, 164, "#5a3b5e", 3) + k.flat(`<rect x="156" y="78" width="88" height="158" fill="${P.wall}"/>`) + balloon(k, 176, 110, P.red2) + balloon(k, 214, 100, P.gold) + k.D(`<path d="M156,90 Q200,110 244,90" stroke="${P.grayD}" stroke-width="1.5" fill="none"/><path d="M168,96 h10 l-5,10Z M196,102 h10 l-5,10Z M224,96 h10 l-5,10Z" fill="${P.teal}"/>`)
      + k.P(`M150,72 L130,86 V222 L150,236Z`, P.woodL) + fig(k, { x: 200, y: 236, s: .8, hair: "long", hc: P.hair.brown, top: P.purple, bottom: P.navy, mood: "laugh", arms: ["wave", "down"] })
      + fig(k, { x: 76, y: 236, hair: "short", hc: P.hair.black, top: P.blue, bottom: P.dark, skin: P.skin[3], mood: "happy", arms: [[100, 150, 70, 156], [118, 152, 120, 150]] }) + gift(k, 108, 160, 50, 40, P.teal, P.gold),
  }),
  // el juego: the children play a board game
  el_juego_1: (k) => ({
    bg: k.bg.living({ window: false }),
    subj: fig(k, { x: 70, y: 236, age: "kid", hair: "kid", hc: P.hair.black, top: P.red2, bottom: P.navy, skin: P.skin[3], legs: "sit", mood: "laugh", arms: ["down", [104, 170, 98, 180]] })
      + fig(k, { x: 230, y: 236, age: "kid", hair: "pony", hc: P.hair.red, top: P.teal, bottom: P.navy, legs: "sit", mood: "wow", arms: [[198, 168, 204, 180], "down"] })
      + k.R(60, 176, 180, 12, P.woodL, 3) + k.R(76, 188, 12, 48, P.wood, 2) + k.R(212, 188, 12, 48, P.wood, 2) + gameBoard(k, 150, 136, 180, 140, 176)
      + pawn(k, 104, 174, P.red2, 1.2) + pawn(k, 184, 148, P.blue2, 1.2) + pawn(k, 202, 176, P.gold, 1.2) + dice(k, 146, 158, 4, 20, 12),
  }),
  // el juego: in this game you throw the dice
  el_juego_2: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wallGreen }),
    subj: k.R(20, 196, 260, 14, P.woodL, 3) + k.R(36, 210, 14, 26, P.wood, 2) + k.R(250, 210, 14, 26, P.wood, 2) + gameBoard(k, 150, 170, 200, 200, 240)
      + pawn(k, 80, 196, P.red2, 1.2) + pawn(k, 220, 184, P.blue2, 1.2)
      + k.L(`M300,70 L236,96`, P.blue, 22) + k.C(228, 98, 14, P.skin[1]) + dice(k, 160, 120, 5, 40, 20) + dice(k, 108, 150, 3, 34, -15) + k.line(`M200,110 q-10,-20 -30,-26 M180,140 q-20,0 -36,-14`, P.grayD, 2.4) + k.D(`<path d="M150,180 l-10,6 M120,186 l-4,8" stroke="${P.grayD}" stroke-width="2"/>`),
  }),
  // pintar: the artist paints a picture
  pintar_1: (k) => {
    const o = { x: 76, y: 236, hair: "short", hc: P.hair.black, beard: true, top: P.cream, bottom: P.blue, skin: P.skin[2], mood: "happy", arms: [[40, 160, 40, 176], [126, 130, 110, 150]] };
    return {
      bg: k.bg.room({ wall: P.wall3, frame: true, wx: 210, wy: 30 }),
      subj: k.L(`M150,236 L180,60 M250,236 L220,60 M200,90 V236`, P.wood, 6) + k.R(140, 70, 120, 96, P.white, 2) + k.flat(`<rect x="146" y="76" width="108" height="84" fill="${P.sky}"/><path d="M146,160 L180,112 L200,130 L226,100 L254,160Z" fill="${P.leaf}"/><circle cx="232" cy="92" r="9" fill="${P.sun}"/>`) + k.R(134, 166, 132, 8, P.woodL, 2)
        + fig(k, o) + beret(k, headOf(o), P.red2) + k.E(34, 166, 22, 14, P.woodLL, -10) + k.D(`<circle cx="26" cy="162" r="4" fill="${P.red2}"/><circle cx="38" cy="158" r="4" fill="${P.blue2}"/><circle cx="44" cy="168" r="4" fill="${P.gold}"/>`)
        + k.L(`M126,130 L150,112`, P.woodLL, 4) + k.C(151, 111, 3, P.leaf) + [[262, 236, P.red2], [282, 236, P.blue2]].map(([x, y, c]) => k.R(x - 8, y - 20, 16, 20, c, 3)).join(""),
    };
  },
  // pintar: we paint the wall blue
  pintar_2: (k) => ({
    bg: k.bg.room({ wall: P.wall3, window: false }),
    subj: k.P(`M0,20 H170 L166,60 L172,100 L164,140 L170,180 L166,230 H0Z`, P.blue2)
      + fig(k, { x: 120, y: 236, hair: "short", hc: P.hair.brown, top: P.white, bottom: P.blue, mood: "happy", arms: ["down", [176, 102, 158, 140]] }) + k.L(`M176,102 L176,72`, P.grayD, 4) + k.R(164, 46, 26, 28, P.blue2, 4) + k.R(160, 42, 34, 8, P.gray, 3)
      + fig(k, { x: 236, y: 236, s: .9, hair: "pony", hc: P.hair.black, skin: P.skin[3], top: P.gold, bottom: P.navy, mood: "laugh", arms: [[198, 140, 200, 160], "down"] }) + k.L(`M198,140 L180,128`, P.woodL, 4) + k.R(168, 118, 16, 16, P.blue2, 3)
      + k.R(40, 222, 50, 14, P.gray, 3) + k.flat(`<rect x="44" y="224" width="42" height="6" fill="${P.blue2}"/>`) + k.R(240, 210, 40, 26, P.grayL, 4) + k.flat(`<rect x="240" y="214" width="40" height="8" fill="${P.blue2}"/>`),
  }),
  // dibujar: the boy draws a cat
  dibujar_1: (k) => ({
    bg: k.bg.room({ wall: P.wallGreen, frame: true }),
    subj: fig(k, { x: 110, y: 236, age: "kid", hair: "kid", hc: P.hair.brown, top: P.red2, bottom: P.navy, legs: "sit", mood: "happy", arms: ["down", [136, 170, 140, 180]] })
      + k.R(50, 176, 200, 12, P.woodL, 3) + k.R(64, 188, 12, 48, P.wood, 2) + k.R(224, 188, 12, 48, P.wood, 2)
      + k.R(120, 140, 80, 36, P.white, 2) + k.line(`M150,170 q-10,-14 2,-20 q10,-6 18,4 q10,10 -2,16 Z M154,152 l2,-8 l5,6 M166,152 l4,-6 l2,8 M168,168 q14,4 16,-10`, P.ink, 2) + k.L(`M136,170 L148,156`, P.red2, 4)
      + [[90, P.blue2], [100, P.gold], [210, P.leaf]].map(([x, c]) => k.R(x, 168, 26, 6, c, 3)).join("") + k.cat(246, 176, .7, P.orange),
  }),
  // dibujar: the teacher draws a sun on the board
  dibujar_2: (k) => ({
    bg: k.bg.classroom(),
    subj: k.D(`<circle cx="118" cy="80" r="22" fill="none" stroke="${P.gold}" stroke-width="4"/>` + [...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<path d="M${118 + Math.cos(a) * 30},${80 + Math.sin(a) * 30} L${118 + Math.cos(a) * 42},${80 + Math.sin(a) * 42}" stroke="${P.gold}" stroke-width="4" stroke-linecap="round"/>`; }).join("") + `<path d="M108,76 h0 M128,76 h0" stroke="${P.gold}" stroke-width="5" stroke-linecap="round"/><path d="M108,88 q10,8 20,0" stroke="${P.gold}" stroke-width="3" fill="none"/>`)
      + fig(k, { x: 220, y: 236, hair: "bun", hc: P.hair.gray, glasses: true, top: P.purple, bottom: P.dark, mood: "happy", arms: [[168, 106, 196, 128], "down"] }) + k.R(162, 100, 10, 6, P.white, 2)
      + backView(k, 70, 222, { r: 18, top: P.teal, hair: "kid", hc: P.hair.black }) + backView(k, 130, 226, { r: 17, top: P.red2, hair: "pony", hc: P.hair.brown }),
  }),
  // la foto: my mother takes a photo
  la_foto_1: (k) => ({
    bg: k.bg.park(),
    subj: fig(k, { x: 80, y: 250, hair: "long", hc: P.hair.brown, top: P.teal, bottom: P.navy, mood: "happy", arms: [[100, 168, 70, 180], [124, 166, 120, 186]] }) + camera(k, 114, 166, 1.1) + flash(k, 140, 160)
      + fig(k, { x: 222, y: 240, age: "kid", hair: "pony", hc: P.hair.brown, top: P.gold, bottom: P.red2, mood: "laugh", arms: ["hip", "wave"] }) + k.D(`<path d="M260,128 l-4,-14 M264,128 l4,-14" stroke="${P.skin[0]}" stroke-width="4" stroke-linecap="round"/>`),
  }),
  // la foto: there is a photo of my family on the wall
  la_foto_2: (k) => ({
    bg: k.bg.living({ frame: false, window: false }) + k.lamp(262, 236),
    subj: frame(k, 70, 36, 160, 112, tiny(110, 136, P.blue, P.skin[2], P.hair.black, 1.5) + tiny(150, 136, P.red2, P.skin[0], P.hair.brown, 1.5) + tiny(188, 136, P.gold, P.skin[1], P.hair.brown, 1.1) + tiny(130, 136, P.teal, P.skin[1], P.hair.black, .9) + `<path d="M77,96 H223" stroke="${P.leaf}" stroke-width="0"/>`)
      + k.sofa(50, 236, 200, P.blue2) + k.R(80, 170, 30, 26, P.gold, 8) + k.R(190, 170, 30, 26, P.rose, 8),
  }),
  // el partido: we watch the match at the stadium
  el_partido_1: (k) => ({
    bg: fieldBg(k),
    subj: goal(k, 220, 210, 70, 44) + [[90, 220, CFG.home], [140, 200, CFG.away], [190, 226, CFG.home]].map(([x, y, c]) => fig(k, { x, y, s: .38, top: c, bottom: P.white, hair: "short", hc: P.hair.black, arms: ["out", "back"] })).join("") + football(k, 118, 214, 5)
      + backView(k, 100, 222, { r: 22, top: CFG.home, hair: "short", hc: P.hair.black, arms: [[66, 170], [134, 170]] }) + backView(k, 184, 238, { r: 18, top: P.gold, hair: "kid", hc: P.hair.black }) + k.R(60, 270, 180, 30, P.grayD, 4),
  }),
  // el partido: the match ends two to one
  el_partido_2: (k) => ({
    bg: fieldBg(k),
    subj: scoreboard(k, 150, 116, "2 - 1", 180, 80)
      + fig(k, { x: 80, y: 260, s: .85, top: CFG.home, bottom: P.white, hair: "short", hc: P.hair.black, skin: P.skin[3], mood: "laugh", arms: ["cheer", "cheer"] })
      + fig(k, { x: 222, y: 260, s: .85, top: CFG.away, bottom: P.white, hair: "short", hc: P.hair.brown, mood: "sad", arms: ["down", "down"] }) + football(k, 150, 252, 12),
  }),
  // divertido: the slide is a lot of fun
  divertido_1: (k) => ({
    bg: k.bg.park(),
    subj: stick(k, 74, 80, 236, P.red2, 8) + stick(k, 110, 80, 236, P.red2, 8) + [100, 130, 160, 190, 220].map(y => k.R(72, y, 40, 6, P.gold, 2)).join("") + k.R(66, 74, 54, 10, P.red2, 3)
      + k.P(`M112,78 Q170,100 200,190 Q214,232 270,232 L270,244 Q206,246 188,196 Q160,112 112,92Z`, P.blue2)
      + rot(k, -14, 190, 176, fig(k, { x: 190, y: 184, s: .7, age: "kid", hair: "kid", hc: P.hair.black, skin: P.skin[3], top: P.gold, bottom: P.red2, legs: "sit", mood: "laugh", arms: ["cheer", "cheer"] })) + speed(k, 160, 112, 1, 3, 20)
      + fig(k, { x: 92, y: 120, s: .6, age: "kid", hair: "pony", hc: P.hair.brown, top: P.purple, bottom: P.navy, mood: "laugh", arms: ["up", "up"] }),
  }),
  // divertido: the clown is very funny
  divertido_2: (k) => {
    const o = { x: 110, y: 236, hair: "long", hc: P.orange, top: P.gold, bottom: P.blue2, shoes: P.red2, mood: "laugh", arms: [[66, 116, 72, 140], [154, 116, 148, 140]] };
    const [hx, hy, r] = headOf(o);
    return {
      bg: k.bg.room({ wall: P.wall2, window: false }) + bunting(k, 20),
      subj: fig(k, o) + hatCone(k, [hx, hy, r], P.red2) + k.C(hx, hy + 6, 6, P.red2) + k.D([[-8, -76], [6, -60], [-14, -50], [10, -84]].map(([a, b], i) => `<circle cx="${110 + a}" cy="${236 + b}" r="4" fill="${[P.red2, P.teal, P.purple, P.white][i]}"/>`).join(""))
        + k.E(96, 238, 18, 7, P.red2) + k.E(126, 238, 18, 7, P.red2) + k.C(66, 98, 9, P.red2) + k.C(110, 60, 9, P.teal) + k.C(154, 98, 9, P.purple) + k.line(`M66,84 q44,-50 88,0`, P.grayD, 1.6)
        + fig(k, { x: 220, y: 236, s: .75, age: "kid", hair: "kid", hc: P.hair.black, skin: P.skin[2], top: P.teal, bottom: P.navy, mood: "laugh", arms: ["hip", "hip"] })
        + fig(k, { x: 270, y: 236, s: .7, age: "kid", hair: "pony", hc: P.hair.blond, top: P.rose, bottom: P.navy, mood: "laugh", arms: ["clap", "clap"] }),
    };
  },
  // pasear: I walk my dog in the park
  pasear_1: (k) => ({
    bg: k.bg.park(),
    subj: walker(k, { x: 110, y: 250, hair: "bun", hc: P.hair.black, skin: P.skin[3], top: P.red2, bottom: P.navy, mood: "happy", arms: ["back", [146, 186, 140, 170]] })
      + leash(k, 146, 186, 214, 196) + dogSide(k, 190, 252, .9, { col: P.tan, ear: P.brown }) + k.plant(268, 236, .5),
  }),
  // pasear: the grandparents stroll along the beach
  pasear_2: (k) => ({
    bg: k.bg.beach(),
    subj: walker(k, { x: 104, y: 256, hair: "bald", hc: P.hair.gray, glasses: true, top: P.blue2, bottom: P.cream, mood: "happy", arms: ["back", [146, 172, 140, 160]] })
      + walker(k, { x: 190, y: 256, hair: "bun", hc: P.hair.white, top: P.rose, bottom: P.cream, mood: "happy", arms: [[148, 172, 160, 160], "down"] }) + k.D(`<ellipse cx="70" cy="270" rx="6" ry="3" fill="#d9be86"/><ellipse cx="50" cy="276" rx="6" ry="3" fill="#d9be86"/><ellipse cx="30" cy="268" rx="6" ry="3" fill="#d9be86"/>`)
      + k.E(260, 262, 14, 8, P.rose) + k.D(`<path d="M250,262 l20,0 M254,256 l12,12 M266,256 l-12,12" stroke="#fff" stroke-width="1.5"/>`),
  }),
  // el baloncesto: I play basketball with my friends
  el_baloncesto_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<rect y="200" width="300" height="100" fill="${P.orange}" opacity=".55"/><path d="M0,250 H300 M150,200 V300" stroke="#fff" stroke-width="3" opacity=".8"/>`),
    subj: hoop(k, 196, 236, 106) + fig(k, { x: 110, y: 240, hair: "short", hc: P.hair.black, skin: P.skin[4], top: P.red2, bottom: P.red2, mood: "happy", arms: ["up", "up"] }) + bball(k, 156, 66, 15) + k.line(`M124,92 q14,-20 22,-18`, P.grayD, 2)
      + fig(k, { x: 46, y: 250, s: .85, hair: "pony", hc: P.hair.brown, top: P.teal, bottom: P.teal, mood: "laugh", arms: ["cheer", "out"] })
      + fig(k, { x: 236, y: 262, s: .85, hair: "short", hc: P.hair.blond, top: P.gold, bottom: P.gold, mood: "wow", arms: ["up", "out"] }),
  }),
  // el baloncesto: there is a basketball hoop in the yard
  el_baloncesto_2: (k) => ({
    bg: sky() + `<circle cx="40" cy="44" r="20" fill="${P.sun}"/>` + k.flat(`<rect y="70" width="300" height="166" fill="${P.wall}"/><path d="M-10,74 L150,10 L310,74Z" fill="${P.red}"/><rect y="236" width="300" height="64" fill="${P.grayL}"/>`) + k.window(26, 110, 60, 56) + k.door(220, 236, 60, 120),
    subj: hoop(k, 110, 236, 120) + bball(k, 166, 222, 14) + bike(k, 60, 236, P.red2),
  }),
  // la piscina: the children swim in the pool
  la_piscina_1: (k) => {
    const sw = (x, y, c, cap) => k.L(`M${x - 4},${y + 4} Q${x + 18},${y - 40} ${x + 42},${y - 4}`, P.skin[c], 10) + k.C(x + 42, y - 4, 5, P.skin[c]) + k.head({ x, y: y - 2, r: 18, skin: P.skin[c], hair: "short", hc: cap, mood: "laugh" }) + k.L(`M${x - 20},${y + 6} l-28,2`, P.skin[c], 9) + [[-12, -4, 4], [-4, -12, 3], [10, -10, 4], [50, 2, 4], [56, -6, 3]].map(([a, b, r]) => k.C(x + a, y + b + 10, r, P.white)).join("");
    return {
      bg: poolBg(k),
      subj: sw(80, 214, 1, P.red2) + sw(190, 270, 3, P.gold) + k.L(`M250,140 V200 M276,140 V200`, P.grayL, 5) + k.line(`M250,160 h26 M250,180 h26`, P.grayL, 4) + k.E(232, 192, 22, 8, P.teal) + k.E(232, 188, 22, 8, P.teal) + k.flat(`<ellipse cx="232" cy="188" rx="12" ry="4" fill="${CFG.water}"/>`),
    };
  },
  // la piscina: the hotel has a big pool
  la_piscina_2: (k) => ({
    bg: sky() + `<circle cx="40" cy="40" r="18" fill="${P.sun}"/>` + k.flat(`<rect y="200" width="300" height="100" fill="${P.tile}"/>`),
    subj: k.R(70, 30, 160, 170, P.cream, 3) + k.R(90, 38, 120, 22, P.blue, 3) + k.text(150, 55, "HOTEL", 17, P.white, 900) + [0, 1, 2].map(r => [0, 1, 2, 3].map(c => k.R(84 + c * 36, 70 + r * 40, 24, 26, P.blueL, 2)).join("")).join("")
      + k.R(20, 216, 260, 56, P.white, 8) + k.flat(`<rect x="28" y="222" width="244" height="44" rx="6" fill="${CFG.water}"/><path d="M40,240 q14,-5 28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>`)
      + k.R(36, 130, 8, 86, P.trunk, 3) + [-50, -10, 30, 70].map(a => k.E(40 + Math.cos(a * Math.PI / 180 - 1.57) * 0 + Math.sin(a * Math.PI / 180) * 22, 130 - Math.cos(a * Math.PI / 180) * 10, 26, 7, P.leaf, a - 10)).join("")
      + k.P(`M236,214 L262,196 L292,196 L270,214Z`, P.red2) + k.L(`M240,214 v-6 M286,198 v16`, P.grayD, 3),
  }),
  // el equipo: our team wears red shirts
  el_equipo_1: (k) => ({
    bg: fieldBg(k),
    subj: [[48, P.skin[0], P.hair.brown, "short"], [110, P.skin[3], P.hair.black, "pony"], [190, P.skin[2], P.hair.black, "short"], [252, P.skin[1], P.hair.red, "long"]].map(([x, sk, hc, hair], i) => fig(k, { x, y: 262, s: .9, skin: sk, hc, hair, top: CFG.home, bottom: P.white, shoes: P.ink, mood: "laugh", arms: i === 0 ? ["down", "hip"] : i === 3 ? ["hip", "down"] : ["down", "down"] }) + numberOn(k, { x, y: 262, s: .9 }, String([3, 7, 9, 11][i]))).join("")
      + football(k, 150, 248, 14),
  }),
  // el equipo: my team wins the cup
  el_equipo_2: (k) => ({
    bg: fieldBg(k),
    subj: fig(k, { x: 70, y: 262, s: .9, skin: P.skin[2], hair: "pony", hc: P.hair.black, top: CFG.home, bottom: P.white, mood: "laugh", arms: ["cheer", "down"] })
      + fig(k, { x: 230, y: 262, s: .9, hair: "short", hc: P.hair.blond, top: CFG.home, bottom: P.white, mood: "laugh", arms: ["down", "cheer"] })
      + fig(k, { x: 150, y: 270, hair: "short", hc: P.hair.brown, skin: P.skin[3], top: CFG.home, bottom: P.white, mood: "laugh", arms: [[128, 104, 122, 140], [172, 104, 178, 140]] }) + trophy(k, 150, 110, 1.3) + confetti(k, 20, 20, 280, 120, 26) + sparkle(k, 106, 54) + sparkle(k, 196, 44),
  }),
  // el jugador: the player runs with the ball
  el_jugador_1: (k) => ({
    bg: fieldBg(k),
    subj: runner(k, { x: 140, y: 254, top: CFG.home, bottom: P.white, hair: "short", hc: P.hair.black, skin: P.skin[3], mood: "happy" }) + football(k, 194, 252, 13) + speed(k, 80, 160, 1, 4)
      + fig(k, { x: 252, y: 226, s: .55, top: CFG.away, bottom: P.white, hair: "short", hc: P.hair.brown, arms: ["out", "out"], mood: "wow" }),
  }),
  // el jugador: player number ten is very fast
  el_jugador_2: (k) => ({
    bg: fieldBg(k),
    subj: runner(k, { x: 180, y: 252, s: 1.05, top: CFG.away, bottom: P.white, hair: "pony", hc: P.hair.brown, mood: "laugh" }) + k.text(178, 186, "10", 26, P.white, 900) + speed(k, 112, 140, 1, 4, 34) + speed(k, 120, 206, 1, 2, 30)
      + runner(k, { x: 56, y: 240, s: .6, top: CFG.home, bottom: P.white, hair: "short", hc: P.hair.black, mood: "tired" }),
  }),
  // el gol: the ball goes in and it's a goal
  el_gol_1: (k) => ({
    bg: fieldBg(k),
    subj: goal(k, 50, 250, 200, 120) + football(k, 196, 174, 15) + k.line(`M186,198 q-14,10 -10,26 M210,170 q14,-8 20,4`, P.white, 2) + k.D(`<path d="M196,150 q30,30 0,52" stroke="#fff" stroke-width="2" fill="none" opacity=".9"/>`)
      + rot(k, -40, 110, 230, fig(k, { x: 110, y: 230, s: .9, top: P.gold, bottom: P.dark, hair: "short", hc: P.hair.black, mood: "wow", arms: ["up", "up"] })) + speed(k, 260, 150, -1, 3, 22),
  }),
  // el gol: she celebrates her first goal
  el_gol_2: (k) => ({
    bg: fieldBg(k),
    subj: goal(k, 150, 200, 130, 76) + football(k, 236, 186, 10) + fig(k, { x: 110, y: 262, hair: "pony", hc: P.hair.red, top: CFG.home, bottom: P.white, mood: "laugh", arms: ["cheer", "cheer"] }) + numberOn(k, { x: 110, y: 262 }, "1") + confetti(k, 40, 60, 200, 120, 14) + sparkle(k, 60, 96) + sparkle(k, 164, 86),
  }),
  // la pelota: the dog brings the ball
  la_pelota_1: (k) => ({
    bg: k.bg.park(),
    subj: dogSide(k, 110, 250, 1.2, { col: P.tan, ear: P.brown, run: true, ball: true }) + speed(k, 60, 196, 1, 3)
      + fig(k, { x: 232, y: 244, hair: "kid", age: "kid", hc: P.hair.black, top: P.teal, bottom: P.navy, skin: P.skin[2], mood: "laugh", arms: [[196, 174, 200, 160], "down"] }),
  }),
  // la pelota: the ball is under the car
  la_pelota_2: (k) => ({
    bg: k.bg.street(),
    subj: football(k, 150, 258, 13) + k.car(150, 262, P.teal, 1.6) + fig(k, { x: 266, y: 286, s: .62, age: "kid", hair: "kid", hc: P.hair.brown, top: P.red2, bottom: P.navy, mood: "wow", arms: ["point", "down"] }),
  }),
  // el piano: grandma plays the piano
  el_piano_1: (k) => ({
    bg: k.bg.living({ window: false, frame: false }) + k.frame(30, 36),
    subj: piano(k, 150, 236, 190) + k.R(98, 196, 104, 10, P.brownD, 3) + k.R(106, 206, 8, 30, P.brownD, 2) + k.R(186, 206, 8, 30, P.brownD, 2)
      + backView(k, 150, 142, { r: 20, top: P.lilac, hair: "bun", hc: P.hair.gray, arms: [[122, 168], [178, 168]] }) + notes(k, [[60, 120], [250, 100, 1.1], [240, 150, .9], [80, 70, .9]]),
  }),
  // el piano: the cat sleeps on top of the piano
  el_piano_2: (k) => ({
    bg: k.bg.living({ window: true, frame: false }),
    subj: piano(k, 130, 236, 190) + k.E(130, 72, 40, 14, P.gray) + k.C(98, 66, 14, P.gray) + k.P(`M88,58 l2,-14 l8,10Z M108,58 l-2,-14 l-8,10Z`, P.gray) + k.L(`M168,72 q16,4 12,16`, P.gray, 6) + k.line(`M92,66 q4,3 8,0 M100,66 h0`, P.ink, 1.8) + zzz(k, 122, 44) + k.plant(262, 236, .8),
  }),
  // el concierto: lots of people at the concert
  el_concierto_1: (k) => ({
    bg: stageBg(k),
    subj: fig(k, { x: 100, y: 206, s: .75, hair: "long", hc: P.hair.black, top: P.purple, bottom: P.dark, mood: "laugh", arms: [[118, 120, 96, 130], "out"] }) + micStand(k, 118, 206, 70)
      + fig(k, { x: 200, y: 206, s: .75, hair: "short", hc: P.hair.blond, top: P.teal, bottom: P.dark, mood: "happy", arms: [[192, 150, 176, 140], [226, 130, 222, 150]] }) + guitar(k, 196, 150, -20, .75, P.red2)
      + drum(k, 150, 206, 22) + notes(k, [[150, 70, .9], [240, 60]]) + crowd(k, 240, 12, 10, 26) + crowd(k, 268, 11, 22, 26),
  }),
  // el concierto: the concert starts at nine
  el_concierto_2: (k) => ({
    bg: nightStreet(k),
    subj: k.R(30, 60, 240, 176, P.purple, 3) + k.R(46, 76, 208, 58, P.dark, 4) + k.D([...Array(18)].map((_, i) => `<circle cx="${54 + i * 11.4}" cy="82" r="2.4" fill="${P.sun}"/><circle cx="${54 + i * 11.4}" cy="128" r="2.4" fill="${P.sun}"/>`).join("")) + k.text(150, 104, "CONCIERTO", 24, P.gold, 900) + k.text(150, 124, "21:00", 16, P.white, 800)
      + k.R(110, 150, 80, 86, P.redD, 3) + clockAt(k, 66, 176, 24, 9) + guitar(k, 230, 186, -60, .6, P.red2)
      + walker(k, { x: 140, y: 270, s: .55, hair: "long", hc: P.hair.brown, top: P.teal, bottom: P.navy }) + walker(k, { x: 176, y: 270, s: .55, hair: "short", hc: P.hair.black, top: P.gold, bottom: P.dark }),
  }),
  // el ajedrez: grandpa plays chess with his grandson
  el_ajedrez_1: (k) => ({
    bg: k.bg.living({ window: true }),
    subj: fig(k, { x: 64, y: 236, hair: "bald", hc: P.hair.gray, glasses: true, beard: true, top: P.brown, bottom: P.dark, legs: "sit", mood: "happy", arms: ["down", [104, 160, 98, 170]] })
      + fig(k, { x: 236, y: 236, age: "kid", hair: "kid", hc: P.hair.brown, top: P.blue2, bottom: P.navy, legs: "sit", mood: "wow", arms: [[202, 176, 206, 186], "down"] })
      + k.R(70, 176, 160, 12, P.woodL, 3) + k.R(84, 188, 12, 48, P.wood, 2) + k.R(204, 188, 12, 48, P.wood, 2) + chessBoard(k, 150, 150, 174, 90, 110)
      + chessPiece(k, 120, 166, "king", P.white, .5) + chessPiece(k, 140, 170, "pawn", P.white, .5) + chessPiece(k, 166, 160, "knight", P.ink, .5) + chessPiece(k, 184, 166, "queen", P.ink, .5) + chessPiece(k, 106, 172, "rook", P.white, .5),
  }),
  // el ajedrez: chess pieces are white and black
  el_ajedrez_2: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wall3 }),
    subj: chessBoard(k, 150, 150, 230, 210, 270, 6) + [["rook", 56], ["knight", 100], ["king", 150], ["pawn", 200], ["queen", 244]].map(([t, x], i) => chessPiece(k, x, 168 + (i % 2) * 4, t, P.ink, 1.05)).join("")
      + [["pawn", 60], ["queen", 106], ["king", 154], ["knight", 202], ["rook", 246]].map(([t, x]) => chessPiece(k, x, 226, t, P.white, 1.1)).join(""),
  }),
  // las cartas: we play cards after dinner
  las_cartas_1: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wall }) + k.flat(`<rect x="196" y="34" width="70" height="60" rx="4" fill="${P.paper}"/><rect x="202" y="40" width="58" height="48" fill="${CFG.night}"/><circle cx="244" cy="58" r="8" fill="#f4f1de"/>`) + k.clock(60, 70, 20),
    subj: fig(k, { x: 60, y: 236, hair: "long", hc: P.hair.brown, top: P.teal, bottom: P.navy, legs: "sit", mood: "laugh", arms: [[84, 150, 76, 170], "down"] }) + card(k, 88, 140, -14, "h", "A", .55) + card(k, 98, 140, 6, "s", "K", .55)
      + fig(k, { x: 240, y: 236, hair: "short", hc: P.hair.black, skin: P.skin[3], top: P.gold, bottom: P.dark, legs: "sit", mood: "happy", arms: ["down", [216, 150, 224, 170]] }) + card(k, 204, 140, -6, "d", "7", .55) + card(k, 214, 140, 14, "c", "Q", .55)
      + k.R(60, 176, 180, 12, P.woodL, 3) + k.R(74, 188, 12, 48, P.wood, 2) + k.R(214, 188, 12, 48, P.wood, 2) + k.plate(110, 176, 46) + k.plate(196, 176, 46)
      + card(k, 144, 150, -10, "h", "", .5, true) + card(k, 160, 150, 8, "h", "", .5, true) + card(k, 152, 150, 30, "s", "3", .5),
  }),
  // las cartas: I have four cards in my hand
  las_cartas_2: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wallGreen }) + k.flat(`<rect y="196" width="300" height="104" fill="${P.leafD}"/>`),
    subj: k.L(`M150,300 L150,214`, P.blue, 36) + card(k, 112, 150, -30, "h", "A", 1.5) + card(k, 138, 140, -10, "s", "K", 1.5) + card(k, 164, 140, 10, "d", "7", 1.5) + card(k, 190, 150, 30, "c", "3", 1.5)
      + k.E(150, 200, 26, 20, P.skin[1]) + k.E(128, 188, 7, 13, P.skin[1], -30),
  }),
  // la raqueta: my racket is new
  la_raqueta_1: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wallBlue }) + k.flat(`<rect x="20" y="40" width="80" height="60" rx="4" fill="${P.white}" opacity=".6"/>`),
    subj: fig(k, { x: 110, y: 236, age: "kid", hair: "pony", hc: P.hair.brown, top: P.gold, bottom: P.navy, mood: "laugh", arms: [[146, 150, 140, 170], "down"] }) + racket(k, 150, 148, 20, 1.3, P.teal)
      + sparkle(k, 196, 50, 10) + sparkle(k, 216, 96, 7) + sparkle(k, 140, 40, 7) + k.R(182, 150, 30, 18, P.white, 2) + k.line(`M170,148 L182,156`, P.grayD, 1.5) + k.text(197, 163, "NUEVA", 7, P.red2)
      + k.P(`M224,236 l-6,-50 h52 l-6,50Z`, P.grayD) + rot(k, -10, 246, 200, k.R(242, 190, 7, 30, P.dark, 3) + k.flat(`<ellipse cx="248" cy="170" rx="15" ry="20" fill="none" stroke="${P.brown}" stroke-width="4"/><path d="M236,160 l24,20 M240,182 l16,-24" stroke="${P.grayD}" stroke-width="1.5"/>`)),
  }),
  // la raqueta: the racket is in the backpack
  la_raqueta_2: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wall3, floor: P.tile }) + k.flat([40, 100, 160, 220].map(x => `<rect x="${x}" y="30" width="50" height="160" fill="${P.blue2}"/><circle cx="${x + 42}" cy="110" r="3" fill="${P.grayL}"/>`).join("")),
    subj: k.R(20, 196, 260, 12, P.woodL, 3) + k.R(36, 208, 12, 28, P.wood, 2) + k.R(252, 208, 12, 28, P.wood, 2) + racket(k, 168, 140, 18, 1.2, P.red2) + backpack(k, 150, 196, 1.15, P.teal, P.blue) + tball(k, 236, 186, 10) + k.R(54, 170, 56, 26, P.white, 6),
  }),
  // la entrada: I buy two cinema tickets
  la_entrada_1: (k) => ({
    bg: `<rect width="300" height="300" fill="${P.wall3}"/><rect y="236" width="300" height="64" fill="${P.redD}"/>`,
    subj: k.R(10, 30, 150, 206, P.red2, 4) + k.R(20, 40, 130, 26, P.gold, 3) + k.text(85, 60, "CINE", 20, P.redD, 900) + k.R(24, 76, 122, 76, P.blueL, 3) + k.R(10, 152, 150, 14, P.woodL, 2)
      + fig(k, { x: 84, y: 200, s: .6, hair: "bun", hc: P.hair.black, top: P.navy, bottom: P.navy, mood: "happy", arms: ["down", [132, 150, 124, 140]] })
      + fig(k, { x: 226, y: 236, hair: "short", hc: P.hair.brown, top: P.teal, bottom: P.dark, mood: "happy", arms: [[180, 132, 190, 150], "down"] })
      + ticket(k, 156, 116, "CINE", P.gold, -12, .8) + ticket(k, 164, 136, "CINE", P.gold, 6, .8),
  }),
  // la entrada: the museum ticket costs five euros
  la_entrada_2: (k) => ({
    bg: sky() + k.flat(`<path d="M20,90 L150,40 L280,90Z" fill="${P.white}"/><rect x="30" y="90" width="240" height="12" fill="${P.grayL}"/>` + [46, 96, 146, 196, 246].map(x => `<rect x="${x}" y="102" width="14" height="120" fill="${P.white}"/>`).join("") + `<rect x="20" y="222" width="260" height="14" fill="${P.grayL}"/><rect y="236" width="300" height="64" fill="${P.tile}"/>`) + k.text(150, 84, "MUSEO", 16, P.grayD, 900),
    subj: ticket(k, 150, 172, "", P.white, -6, 2) + k.D(rot(k, -6, 150, 172, `<text x="128" y="166" font-size="22" font-weight="900" fill="${P.blue}" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">MUSEO</text><text x="128" y="198" font-size="30" font-weight="900" fill="${P.red2}" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">5 €</text>`)),
  }),
  // el actor: the actor wears a crown
  el_actor_1: (k) => {
    const o = { x: 150, y: 220, s: 1.05, hair: "short", hc: P.hair.black, beard: true, skin: P.skin[2], top: P.purple, bottom: P.dark, mood: "wow", arms: ["point", "up"] };
    return { bg: stageBg(k), subj: k.P(`M126,${220 - 102} L96,220 H204 L174,${220 - 102}Z`, P.red2) + fig(k, o) + crown(k, headOf(o)) + k.R(118, 128, 6, 70, P.gold, 2) + k.C(121, 122, 7, P.gold) };
  },
  // el actor: that actor is in the film
  el_actor_2: (k) => {
    const [sx, sy, w, h] = scr(110, 196, 170, 110);
    const shot = `<rect x="${sx}" y="${sy}" width="${w}" height="${h}" fill="${P.blueL}"/><rect x="${sx}" y="${sy + h - 20}" width="${w}" height="20" fill="${P.leaf}"/>` + `<rect x="${sx + 58}" y="${sy + 50}" width="42" height="48" rx="14" fill="${P.navy}"/><circle cx="${sx + 79}" cy="${sy + 36}" r="20" fill="${P.skin[2]}"/><path d="M${sx + 59},${sy + 34} a20,20 0 0 1 40,0 q-20,-10 -40,0Z" fill="${P.hair.black}"/><circle cx="${sx + 72}" cy="${sy + 37}" r="2.5" fill="${P.ink}"/><circle cx="${sx + 86}" cy="${sy + 37}" r="2.5" fill="${P.ink}"/><path d="M${sx + 71},${sy + 46} q8,6 16,0" stroke="${P.ink}" stroke-width="2" fill="none"/><path d="M${sx + 64},${sy + 22} q15,-10 30,0" stroke="${P.hair.black}" stroke-width="0"/>`;
    return {
      bg: k.bg.living({ frame: false, window: false }),
      subj: tv(k, 110, 196, shot, 170, 110) + fig(k, { x: 248, y: 236, hair: "long", hc: P.hair.brown, top: P.red2, bottom: P.navy, mood: "wow", arms: ["point", "down"] }),
    };
  },
  // el cantante: the singer sings with a microphone
  el_cantante_1: (k) => ({
    bg: stageBg(k),
    subj: fig(k, { x: 150, y: 220, s: 1.1, hair: "short", hc: P.hair.black, skin: P.skin[4], top: P.gold, bottom: P.dark, mood: "wow", arms: [[110, 120, 100, 150], "cheer"] }) + mic(k, 110, 108, -30)
      + notes(k, [[90, 80, 1.1], [210, 70, 1.2], [230, 130], [74, 140, .9]]) + sparkle(k, 60, 60, 9, P.white) + sparkle(k, 250, 46, 7, P.white),
  }),
  // el cantante: my daughter wants to be a singer (dreams of a stage)
  el_cantante_2: (k) => ({
    bg: k.bg.bedroom({ frame: false }),
    subj: k.C(150, 70, 52, P.white) + k.C(110, 128, 9, P.white) + k.C(98, 146, 6, P.white) + k.flat(`<path d="M110,48 H190 V100 H110Z" fill="${CFG.stage}"/><path d="M110,48 h16 q-4,26 2,52 h-18Z M190,48 h-16 q4,26 -2,52 h18Z" fill="${CFG.curtain}"/><rect x="144" y="70" width="12" height="20" rx="4" fill="${P.gold}"/><circle cx="150" cy="64" r="6" fill="${P.skin[1]}"/>`) + k.D(note(k, 172, 70, .5, P.white))
      + fig(k, { x: 80, y: 236, age: "kid", hair: "long", hc: P.hair.black, skin: P.skin[1], top: P.rose, bottom: P.purple, mood: "wow", arms: [[38, 150, 34, 176], "out"] }) + k.R(34, 150, 9, 26, P.woodL, 4) + k.E(38, 142, 10, 8, P.purple)
      + k.bed(150, 236, 140, P.lilac),
  }),
  // la excursión: we go on a trip to the mountains
  la_excursion_1: (k) => {
    const a = { x: 100, s: .95, y: 250, hair: "short", hc: P.hair.brown, top: P.red2, bottom: P.navy, mood: "happy", arms: ["down", "point"], hat: "cap" };
    const b = { x: 190, s: .85, y: 254, hair: "pony", hc: P.hair.black, skin: P.skin[3], top: P.teal, bottom: P.brownD, mood: "laugh", arms: ["down", "down"] };
    return {
      bg: sky() + k.flat(`<path d="M-20,190 L80,60 L150,150 L220,40 L330,190Z" fill="${P.grayD}"/><path d="M60,86 L80,60 L100,86 l-10,6 l-10,-6 l-10,8Z M200,66 L220,40 L240,66 l-10,6 l-10,-6 l-10,8Z" fill="${P.white}"/><path d="M0,190 C80,170 190,200 300,180 V300 H0Z" fill="${P.grass2}"/><path d="M20,300 C80,260 170,250 260,196" stroke="${P.tan}" stroke-width="22" fill="none"/>`) + k.tree(270, 220, .5) + k.tree(26, 230, .6),
      subj: pack(k, a, P.orange) + walker(k, a) + straps(k, a, P.orange) + pack(k, b, P.gold) + walker(k, b) + straps(k, b, P.gold)
        + stick(k, 250, 150, 250, P.wood, 7) + k.P(`M220,150 h44 l12,10 l-12,10 h-44Z`, P.woodL),
    };
  },
  // la excursión: the boat trip is very nice
  la_excursion_2: (k) => ({
    bg: seaBg(k) + k.flat(`<path d="M200,152 q40,-40 90,0Z" fill="${P.leaf}"/>`),
    subj: k.P(`M30,200 H270 L240,246 H60Z`, P.white) + k.R(30, 196, 240, 10, P.blue, 3) + k.R(70, 140, 150, 60, P.white, 6) + [84, 120, 156, 192].map(x => k.R(x, 150, 24, 20, P.blueL, 3)).join("") + k.R(130, 112, 20, 30, P.red2, 3)
      + k.head({ x: 96, y: 128, r: 13, skin: P.skin[0], hair: "short", hc: P.hair.brown, mood: "laugh" }) + k.L(`M86,140 L74,112`, P.red2, 7) + k.C(73, 110, 4, P.skin[0])
      + k.head({ x: 196, y: 128, r: 13, skin: P.skin[3], hair: "pony", hc: P.hair.black, mood: "laugh" }) + k.L(`M206,140 L218,112`, P.teal, 7) + k.C(219, 110, 4, P.skin[3])
      + k.line(`M60,90 q8,-8 16,0 q8,-8 16,0 M240,100 q6,-6 12,0 q6,-6 12,0`, P.ink, 2.4),
  }),
  // marcar: he scores a goal with his head
  marcar_1: (k) => ({
    bg: fieldBg(k),
    subj: goal(k, 170, 250, 120, 90) + k.D(`<path d="M134,66 Q200,60 226,190" stroke="#fff" stroke-width="3" stroke-dasharray="6 6" fill="none"/>`) + k.D(`<path d="M226,190 l-8,-10 M226,190 l6,-12" stroke="#fff" stroke-width="3"/>`) + football(k, 118, 66, 13) + k.line(`M100,56 l-8,-6 M112,46 l-2,-10 M126,46 l4,-10`, P.gold, 2.6)
      + fig(k, { x: 100, y: 220, hair: "short", hc: P.hair.black, skin: P.skin[3], top: CFG.home, bottom: P.white, mood: "happy", arms: ["out", "out"], legs: "walk" }) + k.line(`M60,252 h-30 M140,252 h30`, P.white, 2) + k.line(`M70,240 v14 M100,240 v18 M130,240 v14`, P.grayD, 2.4),
  }),
  // marcar: I dial my mother's number
  marcar_2: (k) => ({
    bg: k.bg.living({ frame: false, window: false }),
    subj: k.R(90, 30, 120, 210, P.dark, 18) + k.flat(`<rect x="100" y="46" width="100" height="178" rx="6" fill="${P.paper}"/>`) + k.text(150, 70, "MAMÁ", 16, P.blue, 900) + k.text(150, 88, "6 1 2 ...", 12, P.grayD, 700)
      + [0, 1, 2, 3].map(r => [0, 1, 2].map(c => k.C(120 + c * 30, 112 + r * 30, 11, r === 1 && c === 1 ? P.teal : P.grayL)).join("")).join("") + k.D([0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<text x="${120 + c * 30}" y="${117 + r * 30}" font-size="12" font-weight="800" fill="${P.ink}" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"][r * 3 + c]}</text>`).join("")).join(""))
      + k.L(`M300,240 L172,160`, P.red2, 24) + k.C(164, 156, 14, P.skin[1]) + k.L(`M160,150 L152,144`, P.skin[1], 9) + k.line(`M140,132 l-8,-8 M156,128 v-10 M168,134 l8,-8`, P.gold, 2.6),
  }),
  // entrenar: the team trains on the pitch
  entrenar_1: (k) => ({
    bg: fieldBg(k),
    subj: cone(k, 40, 250) + cone(k, 110, 250) + cone(k, 180, 250) + runner(k, { x: 80, y: 250, s: .8, top: CFG.home, bottom: P.white, hair: "short", hc: P.hair.black, skin: P.skin[3] }) + runner(k, { x: 150, y: 246, s: .75, top: CFG.home, bottom: P.white, hair: "pony", hc: P.hair.red })
      + fig(k, { x: 246, y: 260, hair: "bald", hc: P.hair.gray, top: P.dark, bottom: P.dark, mood: "happy", arms: ["point", [278, 186, 278, 166]] }) + k.line(`M236,148 L246,178 L256,148`, P.gray, 1.6) + whistle(k, 248, 182) + k.R(266, 166, 26, 34, P.woodLL, 3),
  }),
  // entrenar: I train at the gym in the afternoon
  entrenar_2: (k) => ({
    bg: gymBg(k) + k.flat(`<rect x="196" y="40" width="90" height="70" fill="${P.orange}" opacity=".5"/><circle cx="240" cy="96" r="14" fill="${P.gold}"/>`) + clockAt(k, 60, 70, 22, 5),
    subj: fig(k, { x: 150, y: 236, hair: "pony", hc: P.hair.black, skin: P.skin[3], top: P.teal, bottom: P.dark, mood: "tired", arms: [[100, 110, 112, 150], [200, 110, 188, 150]] }) + barbell(k, 150, 108, 170) + sweat(k, 176, 104) + sweat(k, 124, 104)
      + dumbbell(k, 50, 228) + dumbbell(k, 250, 228, 10),
  }),
  // aplaudir: the audience claps at the end
  aplaudir_1: (k) => ({
    bg: stageBg(k),
    subj: [[110, P.purple, "long", P.hair.red], [190, P.teal, "short", P.hair.black]].map(([x, c, h, hc]) => rot(k, 0, x, 206, fig(k, { x, y: 206, s: .55, top: c, bottom: P.dark, hair: h, hc, mood: "laugh", arms: ["out", "out"] }))).join("")
      + [50, 120, 190, 260].map((x, i) => backView(k, x, 240, { r: 18, top: [P.red2, P.gold, P.blue2, P.leaf][i], hair: ["short", "bun", "short", "long"][i], hc: [P.hair.black, P.hair.gray, P.hair.blond, P.hair.brown][i], arms: [[x - 24, 206], [x + 24, 206]] })).join("")
      + k.line([50, 120, 190, 260].map(x => `M${x - 30},196 l-6,-8 M${x + 30},196 l6,-8 M${x},200 v-10`).join(" "), P.gold, 2.6),
  }),
  // aplaudir: my parents clap at my match
  aplaudir_2: (k) => ({
    bg: fieldBg(k),
    subj: k.R(0, 150, 300, 14, P.grayD, 2) + fig(k, { x: 90, y: 150, s: .75, hair: "long", hc: P.hair.brown, top: P.teal, bottom: P.navy, mood: "laugh", arms: ["clap", "clap"] }) + fig(k, { x: 160, y: 150, s: .75, hair: "short", hc: P.hair.black, top: P.gold, bottom: P.dark, mood: "laugh", arms: ["clap", "clap"] })
      + k.line(`M70,60 l-8,-6 M110,60 l8,-6 M140,60 l-8,-6 M180,60 l8,-6`, P.gold, 2.6)
      + kicker(k, { x: 120, y: 280, s: .8, age: "kid", hair: "kid", hc: P.hair.brown, top: CFG.home, bottom: P.white, mood: "laugh" }) + football(k, 166, 268, 11),
  }),
  // disfrutar: I enjoy the sun at the beach
  disfrutar_1: (k) => {
    const o = { x: 150, y: 250, hair: "long", hc: P.hair.black, skin: P.skin[2], top: P.red2, bottom: P.teal, legs: "sit", mood: "happy", arms: [[118, 140, 112, 160], [196, 196, 186, 186]] };
    return {
      bg: k.bg.beach(),
      subj: stick(k, 60, 40, 250, P.white, 5) + k.P(`M0,70 Q60,10 124,70Z`, P.gold) + k.D(`<path d="M30,52 Q60,14 92,52" stroke="${P.red2}" stroke-width="10" fill="none"/>`)
        + k.P(`M100,250 L120,130 L194,130 L210,196 L240,250Z`, P.blue2) + k.D(`<path d="M114,170 L200,170 M106,210 L218,210" stroke="${P.white}" stroke-width="10"/>`) + k.L(`M96,250 L126,180 M244,250 L210,190`, P.woodL, 5)
        + fig(k, o) + shades(k, headOf(o)) + k.R(204, 184, 14, 22, P.orange, 3) + k.L(`M214,184 l6,-12`, P.red2, 2) + k.line(`M240,40 l14,-10 M248,70 h18 M226,22 v-14`, P.gold, 3),
    };
  },
  // disfrutar: the children enjoy the snow
  disfrutar_2: (k) => ({
    bg: snowBg(k),
    subj: k.C(150, 206, 32, P.white) + k.C(150, 154, 24, P.white) + k.D(`<circle cx="142" cy="150" r="3" fill="${P.ink}"/><circle cx="158" cy="150" r="3" fill="${P.ink}"/><path d="M150,156 l12,4 l-12,2Z" fill="${P.orange}"/><circle cx="150" cy="196" r="3" fill="${P.ink}"/><circle cx="150" cy="212" r="3" fill="${P.ink}"/>`) + k.R(136, 168, 28, 8, P.red2, 3) + k.L(`M126,196 l-26,-20 M174,196 l26,-20`, P.trunk, 4)
      + fig(k, { x: 62, y: 250, age: "kid", hair: "kid", hc: P.hair.brown, top: P.red2, bottom: P.navy, mood: "laugh", hat: null, arms: ["cheer", "out"] }) + k.C(34, 100, 8, P.white)
      + fig(k, { x: 240, y: 252, age: "kid", hair: "pony", hc: P.hair.black, skin: P.skin[3], top: P.teal, bottom: P.purple, mood: "laugh", arms: ["out", "cheer"] }),
  }),
  // patinar: she skates on the ice
  patinar_1: (k) => {
    const o = { x: 140, y: 240, hair: "pony", hc: P.hair.brown, top: P.purple, dress: true, bottom: P.lilac, shoes: P.white, mood: "laugh", arms: ["out", "up"] };
    return {
      bg: rinkBg(k),
      subj: rot(k, 8, 140, 240, k.R(125, 190, 12, 48, P.lilac, 5) + k.E(130, 238, 12, 5, P.white) + k.line(`M118,246 h26`, P.grayD, 3) + k.L(`M146,196 L186,206`, P.lilac, 12) + k.E(192, 206, 12, 5, P.white, 10) + k.line(`M182,214 l24,4`, P.grayD, 3) + fig(k, { ...o, legs: "none", bottom: "none", shoes: "none" }))
        + k.D(`<path d="M60,262 q60,-24 110,-10" stroke="#fff" stroke-width="3" fill="none"/>`) + speed(k, 80, 150, 1, 3),
    };
  },
  // patinar: the boy skates in the park (skateboard)
  patinar_2: (k) => ({
    bg: k.bg.park(),
    subj: rot(k, -4, 150, 236, fig(k, { x: 150, y: 228, age: "kid", hair: "kid", hc: P.hair.black, skin: P.skin[4], top: P.gold, bottom: P.blue, mood: "laugh", arms: ["out", "out"], hat: "cap" })
      + k.P(`M96,228 H204 q10,0 12,-8 l4,0 q-2,16 -16,16 H100 q-14,0 -16,-16 l4,0 q2,8 8,8Z`, P.red2) + k.C(116, 242, 7, P.dark) + k.C(186, 242, 7, P.dark)) + speed(k, 80, 200, 1, 3),
  }),
  // pescar: grandpa fishes in the river
  pescar_1: (k) => ({
    bg: riverBg(k),
    subj: k.R(56, 206, 40, 10, P.woodL, 3) + k.L(`M62,216 l-6,24 M90,216 l6,24`, P.wood, 4)
      + fig(k, { x: 76, y: 240, hair: "bald", hc: P.hair.gray, beard: true, hat: "sun", top: P.leaf, bottom: P.brownD, legs: "sit", mood: "happy", arms: [[108, 160, 98, 176], [114, 166, 104, 180]] })
      + k.L(`M110,166 L230,80`, P.wood, 4) + k.line(`M230,80 Q236,150 220,232`, P.grayD, 1.4) + k.C(220, 232, 5, P.red2) + k.D(`<path d="M206,240 q14,-6 28,0" stroke="#fff" stroke-width="2" fill="none"/>`)
      + k.R(132, 216, 44, 30, P.grayL, 4) + k.fish(154, 214, .6, P.orange) + k.fish(246, 254, .7, P.gold),
  }),
  // pescar: we catch a big fish from the boat
  pescar_2: (k) => ({
    bg: seaBg(k),
    subj: k.P(`M40,226 h200 q-12,34 -40,36 h-120 q-28,-2 -40,-36Z`, P.woodL) + k.line(`M50,240 h180`, P.wood, 2.4)
      + fig(k, { x: 100, y: 236, s: .8, hair: "short", hc: P.hair.brown, top: P.red2, bottom: P.dark, mood: "wow", arms: [[130, 140, 120, 160], [138, 150, 130, 170]] })
      + fig(k, { x: 186, y: 236, s: .75, age: "kid", hair: "pony", hc: P.hair.black, skin: P.skin[3], top: P.gold, bottom: P.navy, mood: "laugh", arms: ["cheer", "out"] })
      + k.L(`M134,146 Q200,60 250,70`, P.wood, 4) + k.line(`M250,70 V110`, P.grayD, 1.4) + rot(k, 70, 250, 140, k.fish(250, 140, 1.4, P.blue2)) + k.D(`<circle cx="230" cy="180" r="4" fill="#fff"/><circle cx="270" cy="190" r="3" fill="#fff"/>`),
  }),
  // favorito: this is my favourite book
  favorito_1: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wallGreen }) + shelf(k, 20, 90, 110, 7) + shelf(k, 20, 150, 110, 6),
    subj: fig(k, { x: 190, y: 236, age: "kid", hair: "long", hc: P.hair.brown, top: P.teal, bottom: P.navy, mood: "laugh", arms: [[172, 192, 160, 176], [208, 192, 220, 176]] }) + book(k, 162, 222, 56, 62, P.red2, true)
      + heart(k, 130, 60, 1.2) + heart(k, 248, 70, 1) + heart(k, 236, 40, .8, P.red2),
  }),
  // favorito: his favourite food is pizza
  favorito_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: fig(k, { x: 90, y: 236, hair: "short", hc: P.hair.black, skin: P.skin[2], top: P.blue2, bottom: P.dark, mood: "laugh", arms: ["down", [120, 150, 118, 170]] }) + slice(k, 122, 146, 20)
      + k.R(130, 176, 160, 12, P.woodL, 3) + k.R(144, 188, 12, 48, P.wood, 2) + k.R(264, 188, 12, 48, P.wood, 2) + k.E(210, 174, 60, 8, P.white) + scale(k, 210, 170, 1, k.g(`translate(0,0) scale(1,.45) translate(0,${170 / .45 - 170})`, pizza(k, 210, 170, 54)))
      + heart(k, 60, 72, 1.1) + heart(k, 130, 60, 1) + heart(k, 170, 96, .8, P.red2),
  }),
  // emocionante: the match is very exciting
  emocionante_1: (k) => ({
    bg: fieldBg(k),
    subj: [[60, P.skin[0], "short", P.hair.brown, P.red2], [150, P.skin[3], "long", P.hair.black, P.gold], [240, P.skin[2], "short", P.hair.black, P.red2]].map(([x, sk, h, hc, c], i) => fig(k, { x, y: 270, s: .95, skin: sk, hair: h, hc, top: c, bottom: P.navy, mood: "wow", arms: ["cheer", "cheer"] })).join("")
      + confetti(k, 10, 20, 290, 110, 26) + k.line(`M30,80 l-8,-10 M270,80 l8,-10 M150,40 v-12`, P.gold, 3),
  }),
  // emocionante: the roller coaster is exciting
  emocionante_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: [40, 90, 140, 190, 240].map(x => stick(k, x, 236 - (x === 140 ? 150 : x === 90 ? 80 : x === 190 ? 70 : 40), 236, P.grayD, 5)).join("")
      + k.L(`M0,190 C40,190 60,140 90,150 C120,160 120,80 150,80 C180,80 180,170 210,160 C240,150 260,190 300,180`, P.red2, 8) + k.line(`M0,198 C40,198 60,148 90,158 C120,168 120,88 150,88 C180,88 180,178 210,168 C240,158 260,198 300,188`, P.red2, 3)
      + rot(k, 40, 180, 110, k.R(150, 92, 66, 28, P.gold, 8) + k.head({ x: 166, y: 82, r: 12, skin: P.skin[0], hair: "long", hc: P.hair.red, mood: "wow" }) + k.head({ x: 198, y: 82, r: 12, skin: P.skin[3], hair: "short", hc: P.hair.black, mood: "laugh" })
        + k.L(`M160,92 L152,60 M206,92 L214,60`, P.teal, 6) + k.C(152, 58, 4, P.skin[0]) + k.C(214, 58, 4, P.skin[3]) + k.C(162, 120, 8, P.dark) + k.C(204, 120, 8, P.dark)) + speed(k, 140, 70, -1, 3, 20),
  }),
  // a menudo: I often play tennis
  a_menudo_1: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wallBlue }),
    subj: calendar(k, 90, 40, [[0, 0], [0, 2], [0, 4], [1, 1], [1, 3], [1, 5], [2, 0], [2, 2], [2, 4], [3, 1], [3, 3], [3, 6]], (cx, cy) => tball(k, cx, cy, 5), 140, 120)
      + fig(k, { x: 220, y: 236, hair: "pony", hc: P.hair.brown, top: P.white, bottom: P.teal, dress: true, mood: "laugh", arms: ["hip", [262, 120, 260, 140]] }) + racket(k, 262, 124, 16, .9, P.red2) + tball(k, 60, 210, 10) + tball(k, 80, 222, 10),
  }),
  // a menudo: grandma calls me often
  a_menudo_2: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wall }),
    subj: calendar(k, 150, 26, [[0, 1], [0, 3], [0, 5], [1, 0], [1, 2], [1, 4], [1, 6], [2, 1], [2, 3], [2, 5], [3, 0], [3, 2], [3, 4]], (cx, cy) => k.D(`<rect x="${cx - 3}" y="${cy - 5}" width="6" height="10" rx="1.5" fill="${P.teal}"/>`), 130, 100)
      + fig(k, { x: 60, y: 250, hair: "bun", hc: P.hair.white, glasses: true, top: P.lilac, bottom: P.dark, mood: "laugh", arms: ["down", "ear"] }) + phone(k, 85, 128, 12, 22)
      + fig(k, { x: 240, y: 250, age: "kid", hair: "kid", hc: P.hair.brown, top: P.red2, bottom: P.navy, mood: "laugh", arms: ["ear", "down"] }) + phone(k, 218, 148, 12, 22)
      + k.D(`<path d="M100,130 Q150,170 204,150" stroke="${P.grayD}" stroke-width="2.4" fill="none" stroke-dasharray="6 6"/>`),
  }),
  // contra: today we play against the blue team
  contra_1: (k) => ({
    bg: fieldBg(k) + k.flat(`<path d="M150,166 V300" stroke="#fff" stroke-width="3"/><ellipse cx="150" cy="250" rx="50" ry="16" fill="none" stroke="#fff" stroke-width="3"/>`),
    subj: [[34, 262], [96, 250]].map(([x, y], i) => fig(k, { x, y, s: .8, top: CFG.home, bottom: P.white, hair: i ? "pony" : "short", hc: P.hair.black, skin: P.skin[i * 3], mood: "angry", arms: ["hip", "hip"] })).join("")
      + [[204, 250], [266, 262]].map(([x, y], i) => fig(k, { x, y, s: .8, top: CFG.away, bottom: P.white, hair: i ? "short" : "long", hc: P.hair.brown, skin: P.skin[i + 1], mood: "angry", arms: ["hip", "hip"] })).join("")
      + football(k, 150, 250, 12),
  }),
  // contra: the bike is against the wall
  contra_2: (k) => ({
    bg: sky() + brickWall(k, 30, 236) + k.flat(`<rect y="236" width="300" height="64" fill="${P.grayL}"/>`),
    subj: rot(k, -8, 160, 236, bike(k, 160, 236, P.red2)) + k.plant(260, 236, .8),
  }),
  // durante: we don't talk during the film
  durante_1: (k) => ({
    bg: cinemaBg(k, `<rect x="30" y="24" width="240" height="120" fill="${P.blueL}"/><path d="M30,144 L100,90 L150,120 L210,70 L270,144Z" fill="${P.leaf}"/><circle cx="70" cy="56" r="14" fill="${P.sun}"/>`),
    subj: backView(k, 60, 176, { r: 20, top: P.teal, hair: "long", hc: P.hair.brown }) + backView(k, 240, 176, { r: 20, top: P.gold, hair: "short", hc: P.hair.black })
      + fig(k, { x: 150, y: 300, hair: "short", hc: P.hair.black, skin: P.skin[2], top: P.red2, bottom: P.dark, mood: "happy", arms: ["down", [150, 208, 182, 228]] }) + k.R(147, 184, 6, 22, P.skin[2], 3) + k.line(`M114,196 l-12,-4 M114,206 l-12,4 M186,196 l12,-4 M186,206 l12,4`, P.white, 2.4) + seatRow(k, 216, [60, 240, 0, 300]),
  }),
  // durante: it rains during the match
  durante_2: (k) => ({
    bg: fieldBg(k) + k.flat(`<rect width="300" height="300" fill="#2b2d42" opacity=".3"/>`),
    subj: k.C(60, 50, 26, P.grayD) + k.C(96, 40, 32, P.grayD) + k.C(134, 52, 24, P.grayD) + k.C(200, 44, 28, P.gray) + k.C(236, 52, 24, P.gray)
      + kicker(k, { x: 110, y: 262, top: CFG.home, bottom: P.white, hair: "short", hc: P.hair.black, skin: P.skin[3], mood: "tired" }) + football(k, 176, 254, 12)
      + fig(k, { x: 236, y: 252, s: .8, top: CFG.away, bottom: P.white, hair: "pony", hc: P.hair.red, mood: "sad", arms: ["out", "out"] }) + rainLines(k, 10, 80, 290, 270, 40) + k.E(80, 280, 34, 6, P.blueL) + k.E(220, 288, 30, 5, P.blueL),
  }),
  // ¡bravo!: bravo! you sing so well
  bravo_1: (k) => ({
    bg: stageBg(k),
    subj: fig(k, { x: 150, y: 206, s: .75, age: "kid", hair: "long", hc: P.hair.black, skin: P.skin[2], top: P.purple, dress: true, bottom: P.skin[2], mood: "wow", arms: [[140, 126, 128, 140], "out"] }) + mic(k, 140, 116, -10) + notes(k, [[96, 92], [206, 84]])
      + fig(k, { x: 72, y: 312, s: 1, hair: "short", hc: P.hair.brown, top: P.teal, bottom: P.dark, mood: "laugh", arms: ["cheer", "cheer"] }) + fig(k, { x: 236, y: 316, s: 1, hair: "bun", hc: P.hair.blond, top: P.gold, bottom: P.dark, mood: "laugh", arms: ["clap", "clap"] })
      + k.line(`M44,150 l-8,-8 M100,150 l8,-8 M218,190 l-8,-8 M254,190 l8,-8`, P.gold, 3),
  }),
  // ¡bravo!: well done! you won the race
  bravo_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<rect y="200" width="300" height="100" fill="#c8664f"/><path d="M0,226 H300 M0,256 H300 M0,286 H300" stroke="#fff" stroke-width="3" opacity=".8"/>`),
    subj: stick(k, 40, 120, 250, P.grayD, 6) + stick(k, 260, 120, 250, P.grayD, 6) + k.L(`M40,150 Q110,174 130,150 M170,150 Q210,160 260,150`, P.red2, 4)
      + runner(k, { x: 150, y: 250, age: "kid", hair: "kid", hc: P.hair.brown, top: P.gold, bottom: P.blue, mood: "laugh", arms: ["cheer", "cheer"], lean: 0 }) + numberOn(k, { x: 150, y: 256, age: "kid" }, "1", P.red2)
      + fig(k, { x: 254, y: 290, s: .8, hair: "short", hc: P.hair.black, skin: P.skin[3], top: P.teal, bottom: P.dark, mood: "laugh", arms: ["cheer", "cheer"] }) + confetti(k, 30, 30, 270, 110, 18),
  }),
  // hacer deporte: I like doing sport in the morning
  hacer_deporte_1: (k) => ({
    bg: k.bg.park({ sunX: 60 }) + k.flat(`<rect width="300" height="120" fill="${P.sun}" opacity=".35"/>`),
    subj: runner(k, { x: 150, y: 254, hair: "pony", hc: P.hair.black, skin: P.skin[3], top: P.teal, bottom: P.navy, shoes: P.red2, mood: "laugh" }) + speed(k, 92, 160, 1, 4) + k.R(200, 126, 18, 30, P.blueL, 4) + k.R(204, 120, 10, 8, P.blue2, 2)
      + clockAt(k, 250, 60, 22, 7),
  }),
  // hacer deporte: the grandparents exercise in the park
  hacer_deporte_2: (k) => ({
    bg: k.bg.park(),
    subj: fig(k, { x: 96, y: 250, hair: "bald", hc: P.hair.gray, glasses: true, top: P.red2, bottom: P.navy, mood: "happy", arms: [[56, 120, 60, 150], [136, 120, 132, 150]] }) + dumbbell(k, 54, 116, 90) + dumbbell(k, 138, 116, 90)
      + fig(k, { x: 214, y: 250, hair: "bun", hc: P.hair.white, top: P.purple, bottom: P.navy, mood: "laugh", arms: ["cheer", "cheer"] }) + k.R(170, 246, 90, 8, P.teal, 3),
  }),
  // el tiempo libre: in my free time I read books
  el_tiempo_libre_1: (k) => ({
    bg: k.bg.living({ window: true }) + shelf(k, 120, 100, 80, 5),
    subj: armchair(k, 140, 236, P.teal) + fig(k, { x: 140, y: 230, hair: "long", hc: P.hair.red, top: P.gold, bottom: P.navy, legs: "sit", mood: "happy", arms: [[124, 164, 112, 180], [156, 164, 168, 180]] }) + book(k, 116, 178, 48, 36, P.purple)
      + k.R(204, 190, 50, 8, P.woodL, 2) + k.R(224, 198, 10, 38, P.wood, 2) + mug(k, 228, 190, P.red2) + k.line(`M224,160 q-6,-8 0,-16 M232,160 q-6,-8 0,-16`, "#ffffffcc", 3) + k.cat(260, 236, .6, P.gray),
  }),
  // el tiempo libre: my father has no free time
  el_tiempo_libre_2: (k) => ({
    bg: k.bg.room({ window: false, wall: P.wall3 }) + clockAt(k, 250, 60, 24, 11, 50) + calendar(k, 60, 30, [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [3, 6]], (cx, cy) => k.D(`<path d="M${cx - 4},${cy} l3,3 l5,-6" stroke="${P.red2}" stroke-width="2" fill="none"/>`), 90, 76),
    subj: k.R(40, 176, 220, 12, P.woodL, 3) + k.R(54, 188, 12, 48, P.wood, 2) + k.R(234, 188, 12, 48, P.wood, 2)
      + fig(k, { x: 150, y: 236, hair: "short", hc: P.hair.black, top: P.blue, bottom: P.dark, legs: "sit", mood: "tired", must: true, glasses: true, arms: [[176, 118, 196, 120], [120, 170, 110, 160]] }) + phone(k, 176, 120, 14, 26) + sweat(k, 128, 100) + sweat(k, 120, 116)
      + laptop(k, 100, 176) + [0, 1, 2, 3, 4].map(i => k.R(196 + (i % 2) * 3, 168 - i * 7, 50, 7, i % 2 ? P.cream : P.white, 1)).join("") + mug(k, 240, 176, P.teal),
  }),
};
