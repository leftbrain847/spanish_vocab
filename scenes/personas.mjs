// Scenes for the "personas" group (pronouns, possessives and people).
// Helpers first (people with extra arm poses, props, settings), then one scene per sentence.

// ---------- people ----------
// Arm poses: [hand dx (outward, + = away from body), hand height above feet, elbow kind]
// elbow kinds: undefined straight, "b" bent out, "q" curves across the body, "e" elbow out to the ear.
const ARMS = {
  down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], front: [40, 80], back: [44, 64],
  point: [66, 104], hip: [30, 70, "b"], self: [-2, 86, "q"], you: [40, 104], give: [60, 88], ear: [24, 122, "e"],
  mouth: [-6, 112, "q"], low: [52, 72], tray: [44, 96, "b"], reach: [64, 80], handshake: [52, 82],
};
const hand = (o, i) => {
  const u = (o.s || 1) * (o.age === "kid" ? .8 : 1), sg = i ? 1 : -1, a = o.arms?.[i] ?? "down";
  const [ex, ey] = Array.isArray(a) ? a : (ARMS[a] || ARMS.down);
  return [o.x + sg * ex * u, o.y - ey * u];
};
function fig(k, o) {
  const { PAL } = k;
  const { x, y, s = 1, skin = PAL.skin[0], hair = "short", hc = PAL.hair.brown, top = PAL.blue, bottom = PAL.dark, shoes = PAL.ink,
    arms = ["down", "down"], mood = "happy", glasses = false, must = false, dress = false, legs = "stand", beard = false, age = "adult", hat = null, face = "front", finger = [false, false], apron = null, bow = false } = o;
  const u = s * (age === "kid" ? .8 : 1); let g = "";
  if (legs === "run") g += k.L(`M${x - 4 * u},${y - 50 * u} L${x - 24 * u},${y - 24 * u} L${x - 38 * u},${y - 6 * u}`, bottom, 12 * u) + k.L(`M${x + 4 * u},${y - 50 * u} L${x + 22 * u},${y - 26 * u} L${x + 44 * u},${y - 30 * u}`, bottom, 12 * u) + k.E(x - 42 * u, y - 4 * u, 10 * u, 5 * u, shoes) + k.E(x + 48 * u, y - 30 * u, 10 * u, 5 * u, shoes, -20);
  else if (legs === "walk") g += k.L(`M${x - 5 * u},${y - 50 * u} L${x - 18 * u},${y - 2 * u}`, bottom, 12 * u) + k.L(`M${x + 5 * u},${y - 50 * u} L${x + 18 * u},${y - 2 * u}`, bottom, 12 * u) + k.E(x - 22 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.E(x + 22 * u, y - 2 * u, 10 * u, 5 * u, shoes);
  else if (legs === "kick") g += k.R(x - 15 * u, y - 50 * u, 12 * u, 48 * u, bottom, 5 * u) + k.E(x - 10 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.L(`M${x + 8 * u},${y - 48 * u} L${x + 34 * u},${y - 22 * u}`, bottom, 12 * u) + k.E(x + 40 * u, y - 20 * u, 10 * u, 5 * u, shoes, -30);
  else if (legs === "sit") g += k.R(x - 16 * u, y - 52 * u, 34 * u, 14 * u, bottom, 6 * u) + k.R(x - 16 * u, y - 44 * u, 12 * u, 44 * u, bottom, 5 * u) + k.R(x + 6 * u, y - 44 * u, 12 * u, 44 * u, bottom, 5 * u) + k.E(x - 10 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.E(x + 12 * u, y - 2 * u, 10 * u, 5 * u, shoes);
  else if (legs !== "none") g += k.R(x - 15 * u, y - 50 * u, 12 * u, 48 * u, bottom, 5 * u) + k.R(x + 3 * u, y - 50 * u, 12 * u, 48 * u, bottom, 5 * u) + k.E(x - 10 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.E(x + 10 * u, y - 2 * u, 10 * u, 5 * u, shoes);
  g += dress ? k.P(`M${x - 22 * u},${y - 100 * u} h${44 * u} l${12 * u},${60 * u} h${-68 * u}Z`, top) : k.R(x - 23 * u, y - 100 * u, 46 * u, 56 * u, top, 16 * u);
  if (apron) g += k.R(x - 16 * u, y - 84 * u, 32 * u, 44 * u, apron, 6 * u);
  g += k.D(`<path d="M${x - 8 * u},${y - 100 * u} l${8 * u},${9 * u} l${8 * u},${-9 * u}" fill="none" stroke="#0002" stroke-width="${2 * u}"/>`);
  if (bow) g += k.D(`<path d="M${x},${y - 94 * u} l${-8 * u},${-5 * u} v${10 * u}Z M${x},${y - 94 * u} l${8 * u},${-5 * u} v${10 * u}Z" fill="${PAL.ink}"/>`);
  arms.forEach((a, i) => {
    const sg = i ? 1 : -1, [ex, ey, kind] = Array.isArray(a) ? a : (ARMS[a] || ARMS.down), sx = x + sg * 21 * u, sy = y - 92 * u;
    const X = x + sg * ex * u, Y = y - ey * u;
    const mid = kind === "q" ? `Q${x + sg * 38 * u},${y - 72 * u} ` : kind === "b" ? `L${x + sg * 40 * u},${y - 78 * u} ` : kind === "e" ? `L${x + sg * 40 * u},${y - 84 * u} ` : "L";
    g += k.L(`M${sx},${sy} ${mid}${X},${Y}`, top, 11 * u) + k.C(X, Y, 6 * u, skin);
    if (finger[i] === true) g += k.E(X + sg * 8 * u, Y - 1 * u, 6 * u, 2.6 * u, skin);
    if (finger[i] === "in") g += k.E(X - sg * 6 * u, Y - 2 * u, 6 * u, 2.6 * u, skin, sg * 20);
    if (finger[i] === "up") g += k.E(X, Y - 8 * u, 2.6 * u, 6 * u, skin);
    if (finger[i] === "you") g += k.L(`M${sx},${sy} L${X},${Y}`, top, 15 * u) + k.R(X - 15 * u, Y - 12 * u, 30 * u, 24 * u, skin, 10 * u) + k.E(X - sg * 13 * u, Y - 4 * u, 6 * u, 10 * u, skin, sg * 20) + k.C(X, Y + 8 * u, 7.5 * u, skin)
      + k.D(`<path d="M${X - 8 * u},${Y - 12 * u} v8 M${X},${Y - 12 * u} v8 M${X + 8 * u},${Y - 12 * u} v8" stroke="${PAL.skin[2]}" stroke-width="${1.6 * u}" stroke-linecap="round"/><ellipse cx="${X}" cy="${Y + 9 * u}" rx="${3.6 * u}" ry="${3 * u}" fill="${PAL.rose}" opacity=".9"/><path d="M${X - 26 * u},${Y - 16 * u} l-8,-6 M${X + 26 * u},${Y - 16 * u} l8,-6 M${X - 28 * u},${Y + 6 * u} h-9 M${X + 28 * u},${Y + 6 * u} h9" stroke="${PAL.ink}" stroke-width="2.2" stroke-linecap="round"/>`);
  });
  const hy = y - 124 * u, r = (age === "kid" ? 25 : 22) * u;
  g += k.head({ x, y: hy, r, skin, hair, hc, mood, glasses, must, beard, hat, face });
  if (hat === "chef") g += k.R(x - r * .8, hy - r * 1.35, r * 1.6, r * .55, PAL.white, 3) + k.C(x - r * .4, hy - r * 1.5, r * .45, PAL.white) + k.C(x + r * .4, hy - r * 1.5, r * .45, PAL.white) + k.C(x, hy - r * 1.7, r * .5, PAL.white);
  return g;
}
// two people side by side hugging: draws both, then each arm over the other's back
function hug(k, a, b) {
  const ua = a.s || 1, ub = b.s || 1;
  let g = fig(k, { ...a, arms: ["down", "hold"] }) + fig(k, { ...b, arms: ["hold", "down"] });
  g += k.L(`M${a.x + 21 * ua},${a.y - 92 * ua} Q${(a.x + b.x) / 2 + 6},${a.y - 98 * ua} ${b.x + 18 * ub},${b.y - 80 * ub}`, a.top, 11 * ua) + k.C(b.x + 18 * ub, b.y - 80 * ub, 6 * ua, a.skin);
  g += k.L(`M${b.x - 21 * ub},${b.y - 88 * ub} Q${(a.x + b.x) / 2 - 6},${b.y - 76 * ub} ${a.x - 16 * ua},${a.y - 70 * ua}`, b.top, 11 * ub) + k.C(a.x - 16 * ua, a.y - 70 * ua, 6 * ub, b.skin);
  return g;
}
function baby(k, x, y, s = 1, mood = "happy", wrap) {
  const { PAL } = k;
  return k.E(x + 18 * s, y + 6 * s, 30 * s, 16 * s, wrap || PAL.blueL) + k.head({ x: x - 12 * s, y, r: 16 * s, skin: PAL.skin[0], hair: "bald", hc: PAL.hair.blond, mood })
    + k.D(`<path d="M${x - 14 * s},${y - 16 * s} q${4 * s},${-6 * s} ${6 * s},${0}" stroke="${PAL.hair.blond}" stroke-width="${2.4 * s}" fill="none"/>`);
}

// ---------- props ----------
const ring = (cx, cy, r) => `M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0`;
function house(k, x, y, w = 130, h = 100, c, roof, opts = {}) {
  const { PAL } = k; c = c || PAL.cream; roof = roof || PAL.red2;
  let g = k.R(x, y - h, w, h, c, 2) + k.P(`M${x - 12},${y - h + 2} L${x + w / 2},${y - h - h * .55} L${x + w + 12},${y - h + 2}Z`, roof);
  g += k.R(x + w / 2 - 15, y - 54, 30, 54, PAL.wood, 3) + k.C(x + w / 2 + 8, y - 28, 2.6, PAL.gold);
  [[x + 12, y - h + 16], [x + w - 42, y - h + 16]].forEach(([wx, wy]) => g += k.R(wx, wy, 30, 26, PAL.paper, 2) + k.D(`<rect x="${wx + 3}" y="${wy + 3}" width="24" height="20" fill="${PAL.blueL}"/><path d="M${wx + 15},${wy + 3} v20 M${wx + 3},${wy + 13} h24" stroke="${PAL.paper}" stroke-width="2.4"/>`));
  if (opts.chimney !== false) g += k.R(x + w * .72, y - h - h * .42, 14, 26, PAL.brownD, 2);
  return g;
}
function bike(k, x, y, c) {
  const { PAL } = k; c = c || PAL.teal;
  const rw = [x - 36, y - 24], fw = [x + 38, y - 24], seat = [x - 10, y - 66], bar = [x + 24, y - 72], crank = [x, y - 26];
  return k.L(ring(...rw, 22), PAL.dark, 5) + k.L(ring(...fw, 22), PAL.dark, 5)
    + k.L(`M${rw[0]},${rw[1]} L${seat[0]},${seat[1]} L${crank[0]},${crank[1]}Z M${seat[0] + 4},${seat[1] + 8} L${bar[0] - 4},${bar[1] + 14} L${crank[0]},${crank[1]} M${bar[0]},${bar[1]} L${fw[0]},${fw[1]}`, c, 5)
    + k.E(seat[0] - 2, seat[1] - 4, 12, 4, PAL.dark) + k.L(`M${bar[0] - 6},${bar[1] - 2} h14`, PAL.dark, 5) + k.C(crank[0], crank[1], 5, PAL.dark)
    + k.D(`<circle cx="${rw[0]}" cy="${rw[1]}" r="3" fill="${PAL.grayD}"/><circle cx="${fw[0]}" cy="${fw[1]}" r="3" fill="${PAL.grayD}"/>`);
}
const guitar = (k, x, y, rot = -35) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 4, y - 84, 8, 64, k.PAL.brownD, 2) + k.R(x - 7, y - 96, 14, 16, k.PAL.dark, 3) + k.C(x, y - 10, 22, k.PAL.orange) + k.C(x, y - 34, 16, k.PAL.orange) + k.D(`<circle cx="${x}" cy="${y - 18}" r="6" fill="${k.PAL.brownD}"/><path d="M${x - 2},${y - 84} V${y} M${x + 2},${y - 84} V${y}" stroke="${k.PAL.paper}" stroke-width=".8"/>`) + k.R(x - 9, y - 2, 18, 4, k.PAL.brownD, 1));
const phone = (k, x, y, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 7, y - 13, 14, 26, k.PAL.dark, 3) + k.D(`<rect x="${x - 5}" y="${y - 10}" width="10" height="18" fill="${k.PAL.blueL}"/>`));
function gift(k, x, y, w = 56, c, open = false) {
  const { PAL } = k; c = c || PAL.red2;
  let g = k.R(x - w / 2, y - w * .8, w, w * .8, c, 2) + k.R(x - 5, y - w * .8, 10, w * .8, PAL.gold, 0);
  if (open) g += k.g(`rotate(-28 ${x - w / 2} ${y - w * .8})`, k.R(x - w / 2 - 4, y - w * .8 - 30, w + 8, 14, c, 2) + k.R(x - 5, y - w * .8 - 30, 10, 14, PAL.gold, 0)) + k.D(`<path d="M${x - 14},${y - w * .8 - 6} l-6,-12 M${x},${y - w * .8 - 8} v-14 M${x + 14},${y - w * .8 - 6} l6,-12" stroke="${PAL.gold}" stroke-width="3" stroke-linecap="round"/>`);
  else g += k.R(x - w / 2 - 4, y - w * .8 - 12, w + 8, 14, c, 2) + k.R(x - 5, y - w * .8 - 12, 10, 14, PAL.gold, 0) + k.E(x - 10, y - w * .8 - 18, 10, 6, PAL.gold, 20) + k.E(x + 10, y - w * .8 - 18, 10, 6, PAL.gold, -20);
  return g;
}
const letter = (k, x, y, w = 50, h = 40, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - w / 2, y - h, w, h, k.PAL.white, 2) + k.line(`M${x - w / 2 + 7},${y - h + 9} h${w - 14} M${x - w / 2 + 7},${y - h + 17} h${w - 14} M${x - w / 2 + 7},${y - h + 25} h${w - 20} M${x - w / 2 + 7},${y - h + 33} h${w - 28}`, k.PAL.blue2, 2));
const envelope = (k, x, y, w = 44) => k.R(x - w / 2, y - w * .62, w, w * .62, k.PAL.cream, 2) + k.line(`M${x - w / 2 + 2},${y - w * .62 + 2} L${x},${y - w * .3} L${x + w / 2 - 2},${y - w * .62 + 2}`, k.PAL.tan, 2);
function cake(k, x, y, s = 1) {
  const { PAL } = k;
  return k.E(x, y, 44 * s, 7 * s, PAL.white) + k.R(x - 34 * s, y - 50 * s, 68 * s, 46 * s, PAL.rose, 6 * s) + k.R(x - 34 * s, y - 30 * s, 68 * s, 8 * s, PAL.cream, 2)
    + k.P(`M${x - 36 * s},${y - 52 * s} h${72 * s} v${10 * s} q${-6 * s},${10 * s} ${-12 * s},0 q${-6 * s},${10 * s} ${-12 * s},0 q${-6 * s},${10 * s} ${-12 * s},0 q${-6 * s},${10 * s} ${-12 * s},0 q${-6 * s},${10 * s} ${-12 * s},0 q${-6 * s},${10 * s} ${-12 * s},0Z`, PAL.white)
    + k.C(x, y - 60 * s, 8 * s, PAL.red2) + k.L(`M${x},${y - 66 * s} q${3 * s},${-8 * s} ${8 * s},${-10 * s}`, PAL.leafD, 2 * s);
}
function crib(k, x, y, w = 150) {
  const { PAL } = k; let g = k.R(x, y - 110, 10, 110, PAL.woodL, 3) + k.R(x + w - 10, y - 110, 10, 110, PAL.woodL, 3) + k.R(x, y - 40, w, 12, PAL.woodL, 3);
  return { back: g + k.R(x + 10, y - 58, w - 20, 20, PAL.white, 6), front: [...Array(9)].map((_, i) => k.R(x + 16 + i * ((w - 36) / 8), y - 74, 5, 36, PAL.woodLL, 2)).join("") + k.R(x, y - 78, w, 9, PAL.woodL, 3) };
}
const note = (k, x, y, c) => k.C(x, y, 6, c || k.PAL.navy) + k.L(`M${x + 5},${y} V${y - 26} q8,4 10,12`, c || k.PAL.navy, 3);
const heart = (k, x, y, s = 1, c) => k.P(`M${x},${y + 14 * s} C${x - 26 * s},${y - 4 * s} ${x - 16 * s},${y - 24 * s} ${x},${y - 10 * s} C${x + 16 * s},${y - 24 * s} ${x + 26 * s},${y - 4 * s} ${x},${y + 14 * s}Z`, c || k.PAL.red2);
const newspaper = (k, x, y, w = 70, h = 56) => k.R(x - w / 2, y - h, w, h, k.PAL.paper, 2) + k.D(`<rect x="${x - w / 2 + 6}" y="${y - h + 6}" width="${w - 12}" height="9" fill="${k.PAL.dark}"/><rect x="${x - w / 2 + 6}" y="${y - h + 20}" width="${w / 2 - 10}" height="18" fill="${k.PAL.grayL}"/><path d="M${x + 3},${y - h + 22} h${w / 2 - 9} M${x + 3},${y - h + 28} h${w / 2 - 9} M${x + 3},${y - h + 34} h${w / 2 - 9} M${x - w / 2 + 6},${y - h + 44} h${w - 12} M${x - w / 2 + 6},${y - h + 50} h${w - 12}" stroke="${k.PAL.gray}" stroke-width="2"/><path d="M${x},${y - h} V${y}" stroke="${k.PAL.grayL}" stroke-width="1.5"/>`);
const suitcase = (k, x, y, c) => k.L(`M${x - 10},${y - 64} v-10 h20 v10`, k.PAL.dark, 4) + k.R(x - 26, y - 64, 52, 58, c || k.PAL.teal, 6) + k.D(`<path d="M${x - 12},${y - 60} v50 M${x + 12},${y - 60} v50" stroke="#0003" stroke-width="3"/>`) + k.C(x - 18, y - 3, 4, k.PAL.dark) + k.C(x + 18, y - 3, 4, k.PAL.dark);
const flower = (k, x, y, c, s = 1) => k.L(`M${x},${y} V${y - 40 * s}`, k.PAL.leafD, 3 * s) + k.E(x + 8 * s, y - 18 * s, 8 * s, 4 * s, k.PAL.leaf, -30) + [0, 72, 144, 216, 288].map(a => k.C(x + Math.sin(a * Math.PI / 180) * 8 * s, y - 44 * s - Math.cos(a * Math.PI / 180) * 8 * s, 6.5 * s, c || k.PAL.pink)).join("") + k.C(x, y - 44 * s, 5 * s, k.PAL.gold);
const wateringCan = (k, x, y) => k.L(`M${x + 20},${y - 20} L${x + 48},${y - 44}`, k.PAL.teal, 6) + k.E(x + 50, y - 46, 7, 4, k.PAL.teal, -40) + k.L(`M${x - 20},${y - 30} q-14,-18 6,-26`, k.PAL.teal, 5) + k.R(x - 24, y - 42, 48, 38, k.PAL.teal, 8) + k.D([0, 1, 2, 3].map(i => `<ellipse cx="${x + 56 + i * 4}" cy="${y - 34 + i * 12}" rx="2" ry="3.4" fill="${k.PAL.blue2}"/>`).join(""));
const fence = (k, x0, x1, y, h = 50) => { let g = k.R(x0, y - h * .75, x1 - x0, 7, k.PAL.paper, 2) + k.R(x0, y - h * .3, x1 - x0, 7, k.PAL.paper, 2); for (let x = x0 + 2; x < x1 - 6; x += 18) g += k.P(`M${x},${y} v${-h + 6} l5,-6 l5,6 v${h - 6}Z`, k.PAL.paper); return g; };
const umbrella = (k, x, y, c) => k.P(`M${x - 50},${y} A50,42 0 0 1 ${x + 50},${y} q-8.3,-7 -16.6,0 q-8.3,-7 -16.6,0 q-8.3,-7 -16.6,0 q-8.3,-7 -16.6,0 q-8.3,-7 -16.6,0 q-8.3,-7 -16.6,0Z`, c || k.PAL.red2) + k.C(x, y - 43, 4, k.PAL.dark);
const beachUmbrella = (k, x, y) => k.L(`M${x},${y} L${x + 10},${y - 120}`, k.PAL.paper, 5) + k.P(`M${x - 56},${y - 108} Q${x + 10},${y - 170} ${x + 76},${y - 132} Z`, k.PAL.red2) + k.D(`<path d="M${x - 20},${y - 128} L${x + 10},${y - 120} L${x + 36},${y - 140} L${x + 6},${y - 151}Z" fill="${k.PAL.white}"/>`);
const headphones = (k, x, hy, r) => k.L(`M${x - r * 1.05},${hy} A${r * 1.1},${r * 1.15} 0 0 1 ${x + r * 1.05},${hy}`, k.PAL.dark, 6) + k.R(x - r * 1.25, hy - r * .2, r * .5, r * .75, k.PAL.red2, 5) + k.R(x + r * .75, hy - r * .2, r * .5, r * .75, k.PAL.red2, 5);
const desk = (k, x, y, w = 70) => k.R(x + 6, y - 50, 5, 50, k.PAL.grayD, 2) + k.R(x + w - 11, y - 50, 5, 50, k.PAL.grayD, 2) + k.R(x, y - 58, w, 10, k.PAL.woodL, 3) + k.R(x + 8, y - 48, w - 16, 12, k.PAL.grayL, 2);
const stool = (k, x, y, c) => k.R(x - 3 - 14, y - 44, 5, 44, k.PAL.grayD, 2) + k.R(x + 12, y - 44, 5, 44, k.PAL.grayD, 2) + k.R(x - 20, y - 50, 40, 9, c || k.PAL.blue2, 3) + k.R(x - 18, y - 92, 36, 22, c || k.PAL.blue2, 5) + k.R(x - 3, y - 72, 6, 22, k.PAL.grayD, 2);
const bench = (k, x, y, w = 120) => k.R(x + 10, y - 40, 8, 40, k.PAL.dark, 2) + k.R(x + w - 18, y - 40, 8, 40, k.PAL.dark, 2) + k.R(x, y - 80, w, 10, k.PAL.woodL, 3) + k.R(x, y - 64, w, 10, k.PAL.woodL, 3) + k.R(x - 4, y - 46, w + 8, 12, k.PAL.woodL, 3);
const nameTag = (k, x, y, txt) => k.R(x - 22, y - 16, 44, 26, k.PAL.white, 3) + k.D(`<rect x="${x - 22}" y="${y - 16}" width="44" height="8" rx="3" fill="${k.PAL.red2}"/>`) + k.text(x, y + 7, txt, 13);
const pot = (k, x, y, steam = true) => k.L(`M${x - 44},${y - 30} h-10 M${x + 44},${y - 30} h10`, k.PAL.dark, 6) + k.R(x - 44, y - 46, 88, 46, k.PAL.grayD, 8) + k.R(x - 48, y - 50, 96, 9, k.PAL.gray, 4) + (steam ? k.line(`M${x - 20},${y - 58} q-8,-10 0,-20 q8,-10 0,-20 M${x},${y - 60} q-8,-10 0,-20 q8,-10 0,-20 M${x + 20},${y - 58} q-8,-10 0,-20 q8,-10 0,-20`, k.PAL.white, 3) : "");
const stove = (k, x, y, w = 110) => k.R(x, y - 90, w, 90, k.PAL.white, 4) + k.R(x, y - 96, w, 10, k.PAL.grayL, 3) + k.D(`<rect x="${x + 14}" y="${y - 70}" width="${w - 28}" height="50" rx="4" fill="${k.PAL.dark}" opacity=".85"/><circle cx="${x + 20}" cy="${y - 80}" r="4" fill="${k.PAL.grayD}"/><circle cx="${x + 36}" cy="${y - 80}" r="4" fill="${k.PAL.grayD}"/>`);
const counter = (k, x, y, w = 160, h = 80, c) => k.R(x, y - h, w, h, c || k.PAL.woodL, 3) + k.R(x - 6, y - h - 8, w + 12, 12, k.PAL.woodLL, 4) + k.D(`<path d="M${x + w / 3},${y - h + 10} v${h - 20} M${x + 2 * w / 3},${y - h + 10} v${h - 20}" stroke="#0002" stroke-width="2.5"/>`);
const cane = (k, x, y, top) => k.L(`M${x},${y} V${top} q0,-12 -12,-12 q-10,0 -10,8`, k.PAL.brownD, 5);
const handbag = (k, x, y, c) => k.L(`M${x - 14},${y - 30} q14,-26 28,0`, c || k.PAL.red2, 4) + k.P(`M${x - 24},${y - 32} h48 l4,32 h-56Z`, c || k.PAL.red2) + k.D(`<rect x="${x - 5}" y="${y - 26}" width="10" height="7" rx="2" fill="${k.PAL.gold}"/>`);
const balloon = (k, x, y, c) => k.line(`M${x},${y + 24} q-6,22 4,44`, k.PAL.grayD, 1.6) + k.E(x, y, 17, 22, c) + k.P(`M${x - 4},${y + 24} h8 l-4,-5Z`, c);
const bottle = (k, x, y, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 9, y - 30, 18, 30, k.PAL.white, 5) + k.R(x - 10, y - 36, 20, 7, k.PAL.blue2, 2) + k.E(x, y - 41, 5, 7, k.PAL.tan) + k.D(`<rect x="${x - 6}" y="${y - 22}" width="12" height="18" rx="3" fill="${k.PAL.cream}"/>`));
const cafeTable = (k, x, y, w = 80) => k.R(x - 4, y - 72, 8, 66, k.PAL.dark, 2) + k.E(x, y - 3, 24, 5, k.PAL.dark) + k.E(x, y - 74, w / 2, 7, k.PAL.white);
const menu = (k, x, y, c) => k.R(x - 15, y - 40, 30, 40, c || k.PAL.redD, 3) + k.D(`<rect x="${x - 10}" y="${y - 34}" width="20" height="5" fill="${k.PAL.gold}"/>`);
const smallCup = (k, x, y, c, s = .6, st = false) => k.g(`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`, k.cup(x, y, c, st));
const tray = (k, x, y) => k.E(x, y, 30, 5, k.PAL.grayL);
const glassWater = (k, x, y, s = 1) => k.food.water(x, y, s);
const book = (k, x, y, w = 60, c) => k.P(`M${x},${y - 4} q${-w / 4},-8 ${-w / 2},-2 v-34 q${w / 4},-6 ${w / 2},2Z`, k.PAL.white) + k.P(`M${x},${y - 4} q${w / 4},-8 ${w / 2},-2 v-34 q${-w / 4},-6 ${-w / 2},2Z`, k.PAL.paper) + k.P(`M${x - w / 2 - 3},${y - 2} q${w / 4 + 1},-8 ${w / 2 + 3},0 q${w / 4 + 1},-8 ${w / 2 + 3},0 v4 h${-w - 6}Z`, c || k.PAL.blue) + k.line(`M${x - w / 2 + 6},${y - 28} h${w / 2 - 12} M${x - w / 2 + 6},${y - 20} h${w / 2 - 12} M${x + 6},${y - 28} h${w / 2 - 12} M${x + 6},${y - 20} h${w / 2 - 12}`, k.PAL.grayL, 2);
const backpack = (k, x, y, c) => k.R(x - 12, y - 30, 24, 32, c || k.PAL.orange, 7) + k.R(x - 8, y - 12, 16, 10, k.PAL.gold, 3);
const dogBowl = (k, x, y, txt) => k.P(`M${x - 30},${y - 20} h60 l-8,20 h-44Z`, k.PAL.blue2) + (txt ? k.text(x, y - 5, txt, 12, k.PAL.white) : "");
const leash = (k, x1, y1, x2, y2) => k.line(`M${x1},${y1} Q${(x1 + x2) / 2},${Math.max(y1, y2) + 24} ${x2},${y2}`, k.PAL.red2, 3);
const sandcastle = (k, x, y) => k.R(x - 30, y - 26, 60, 26, k.PAL.tan, 3) + k.R(x - 30, y - 44, 16, 20, k.PAL.tan, 2) + k.R(x + 14, y - 44, 16, 20, k.PAL.tan, 2) + k.R(x - 9, y - 50, 18, 26, k.PAL.tan, 2) + k.L(`M${x},${y - 50} v-14`, k.PAL.dark, 2) + k.P(`M${x},${y - 64} l12,4 l-12,4Z`, k.PAL.red2);
const bucket = (k, x, y, c) => k.L(`M${x - 12},${y - 22} q12,-16 24,0`, k.PAL.dark, 2.5) + k.P(`M${x - 14},${y - 24} h28 l-4,24 h-20Z`, c || k.PAL.blue2);
const towel = (k, x, y, w = 90) => k.P(`M${x - w / 2},${y} l14,-22 h${w} l-14,22Z`, k.PAL.teal) + k.D(`<path d="M${x - w / 2 + 18},${y - 6} h${w - 12} M${x - w / 2 + 24},${y - 14} h${w - 12}" stroke="${k.PAL.paper}" stroke-width="3"/>`);
const bus = (k, x, y, w = 150) => k.R(x, y - 90, w, 80, k.PAL.gold, 10) + k.D([0, 1, 2, 3].map(i => `<rect x="${x + 10 + i * (w - 20) / 4}" y="${y - 80}" width="${(w - 20) / 4 - 6}" height="28" rx="3" fill="${k.PAL.blueL}"/>`).join("") + `<rect x="${x}" y="${y - 40}" width="${w}" height="6" fill="${k.PAL.orange}"/>`) + k.C(x + 30, y - 10, 13, k.PAL.dark) + k.C(x + w - 30, y - 10, 13, k.PAL.dark);
const busStop = (k, x, y) => k.R(x - 3, y - 160, 6, 160, k.PAL.grayD, 2) + k.C(x, y - 166, 20, k.PAL.blue2) + k.D(`<rect x="${x - 11}" y="${y - 176}" width="22" height="16" rx="3" fill="${k.PAL.white}"/><circle cx="${x - 6}" cy="${y - 158}" r="3" fill="${k.PAL.white}"/><circle cx="${x + 6}" cy="${y - 158}" r="3" fill="${k.PAL.white}"/><rect x="${x - 8}" y="${y - 173}" width="16" height="6" fill="${k.PAL.blue2}"/>`);
const microphone = (k, x, y) => k.R(x - 3, y, 6, 22, k.PAL.dark, 2) + k.C(x, y - 4, 7, k.PAL.grayD);
const pan = (k, x, y) => k.L(`M${x + 30},${y - 6} h40`, k.PAL.dark, 6) + k.E(x, y - 6, 34, 9, k.PAL.dark) + k.E(x, y - 10, 28, 5, k.PAL.grayD) + k.E(x - 6, y - 12, 9, 4, k.PAL.gold);
const register = (k, x, y) => k.R(x - 26, y - 30, 52, 30, k.PAL.grayD, 4) + k.R(x - 18, y - 46, 36, 18, k.PAL.dark, 3) + k.D(`<rect x="${x - 14}" y="${y - 42}" width="28" height="9" fill="${k.PAL.teal}"/>`);
const zzz = (k, x, y) => k.line(`M${x},${y} h10 l-10,12 h10 M${x + 16},${y - 20} h8 l-8,10 h8 M${x + 30},${y - 36} h6 l-6,8 h6`, k.PAL.blue, 2.6);
const steam = (k, x, y) => k.line(`M${x - 6},${y} q-5,-7 0,-14 q5,-7 0,-14 M${x + 6},${y} q-5,-7 0,-14 q5,-7 0,-14`, k.PAL.white, 2.6);
const rain = (k) => k.D([...Array(26)].map((_, i) => `<path d="M${(i * 47) % 300 + 6},${(i * 71) % 220 + 8} l-5,13" stroke="${k.PAL.blue2}" stroke-width="2.4" stroke-linecap="round"/>`).join(""));
const hearts = (k, pts) => pts.map(([x, y, s]) => heart(k, x, y, s || .5, k.PAL.pink)).join("");
const plateFood = (k, x, y, c) => k.plate(x, y, 50) + k.E(x, y - 4, 14, 6, c || k.PAL.orange);

// ---------- settings ----------
const BG = {
  stage: (k) => `<rect width="300" height="300" fill="${k.PAL.navy}"/><circle cx="150" cy="130" r="110" fill="${k.PAL.blue}" opacity=".7"/>` + k.flat(`<path d="M0,0 h70 q-10,120 10,236 h-80Z" fill="${k.PAL.redD}"/><path d="M300,0 h-70 q10,120 -10,236 h80Z" fill="${k.PAL.redD}"/><rect width="300" height="22" fill="${k.PAL.red2}"/>`) + k.R(0, 236, 300, 64, k.PAL.wood, 0) + `<ellipse cx="150" cy="240" rx="110" ry="14" fill="${k.PAL.sun}" opacity=".45"/>`,
  restaurant: (k) => k.bg.room({ wall: k.PAL.wall2, window: false }) + k.frame(30, 40, 50, 40, k.PAL.sun) + k.frame(220, 40, 50, 40, k.PAL.blueL) + [100, 200].map(x => `<path d="M${x},0 V40" stroke="${k.PAL.dark}" stroke-width="2"/>` + k.P(`M${x - 18},56 q18,-28 36,0Z`, k.PAL.gold)).join(""),
  school: (k) => k.bg.outdoor({ trees: false }) + house(k, 150, 236, 140, 110, k.PAL.wall2, k.PAL.blue, { chimney: false }) + k.clock(220, 108, 14) + k.R(274, 70, 3, 60, k.PAL.grayD, 1) + k.P(`M277,70 h20 v12 h-20Z`, k.PAL.red2),
  garden: (k) => k.bg.outdoor({ trees: false }),
};

// ---------- the scenes ----------
export default {
  // YO: a man points to himself; his dog sits at his side
  yo_1: (k) => ({
    bg: k.bg.park(),
    subj: fig(k, { x: 120, y: 236, s: 1.15, top: k.PAL.orange, arms: ["self", "down"], finger: ["in", false], hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[2] })
      + k.dog(210, 236, .8, k.PAL.tan, k.PAL.brown) + leash(k, 150, 176, 196, 164),
  }),
  // YO: a girl at a bakery counter points at herself, the cake on the counter
  yo_2: (k) => ({
    bg: k.bg.store() + fig(k, { x: 262, y: 156, s: .7, top: k.PAL.white, hat: "chef", legs: "none", arms: ["down", "down"] }),
    subj: counter(k, 150, 236, 140, 82, k.PAL.woodL) + cake(k, 196, 146, .8) + fig(k, { x: 86, y: 236, s: 1.1, age: "kid", top: k.PAL.pink, hair: "pony", hc: k.PAL.hair.red, arms: ["self", "point"], finger: ["in", true], mood: "wow" }),
  }),
  // TÚ: a boy points straight at the viewer, ball at his feet
  tu_1: (k) => ({
    bg: k.bg.park() + bench(k, 30, 236, 70),
    subj: fig(k, { x: 150, y: 240, s: 1.35, age: "kid", top: k.PAL.teal, hair: "short", hc: k.PAL.hair.blond, arms: ["down", "you"], finger: [false, "you"], mood: "laugh" }) + k.ball(222, 224, 16, k.PAL.red2),
  }),
  // TÚ: a woman holds a glass of water out to the viewer
  tu_2: (k) => ({
    bg: k.bg.kitchen() + k.table(214, 190, 80, 34) + k.plant(254, 190, .55),
    subj: fig(k, { x: 130, y: 240, s: 1.3, top: k.PAL.purple, hair: "bun", hc: k.PAL.hair.brown, arms: ["you", [44, 96]], finger: ["you", false] }) + glassWater(k, 192, 140, .8) + k.C(186, 126, 7.8, k.PAL.skin[0]),
  }),
  // ÉL: a woman points at the man beside her
  el_pron_1: (k) => ({
    bg: k.bg.living(),
    subj: fig(k, { x: 96, y: 236, s: 1, top: k.PAL.red, hair: "long", hc: k.PAL.hair.black, skin: k.PAL.skin[1], arms: ["down", "point"], finger: [false, true] })
      + fig(k, { x: 200, y: 236, s: 1.12, top: k.PAL.blue, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[1], arms: ["down", "hip"] }),
  }),
  // ÉL: a man in an apron at a shop counter
  el_pron_2: (k) => ({
    bg: k.bg.store(),
    subj: fig(k, { x: 150, y: 210, s: 1, top: k.PAL.blue2, apron: k.PAL.green, legs: "none", hair: "short", hc: k.PAL.hair.brown, must: true, arms: ["hold", "hold"] })
      + counter(k, 40, 236, 220, 76, k.PAL.wood) + register(k, 220, 152) + k.food.apple(70, 146, .5) + k.food.apple(96, 148, .5, k.PAL.green),
  }),
  // ELLA: a boy points at a girl in the park
  ella_1: (k) => ({
    bg: k.bg.park(),
    subj: fig(k, { x: 90, y: 236, s: 1.05, age: "kid", top: k.PAL.blue2, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "point"], finger: [false, true] })
      + fig(k, { x: 200, y: 236, s: 1.05, age: "kid", top: k.PAL.pink, dress: true, hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: ["wave", "down"] }),
  }),
  // ELLA: a woman sings on a stage with a microphone
  ella_2: (k) => ({
    bg: BG.stage(k),
    subj: fig(k, { x: 150, y: 236, s: 1.25, top: k.PAL.gold, dress: true, hair: "long", hc: k.PAL.hair.red, mood: "wow", arms: [[-12, 120, "q"], "up"] }) + microphone(k, 138, 122)
      + note(k, 214, 90, k.PAL.sun) + note(k, 240, 60, k.PAL.sun) + note(k, 72, 74, k.PAL.sun),
  }),
  // NOSOTROS: a family of four eat together at the table
  nosotros_1: (k) => ({
    bg: k.bg.room({ frame: true }),
    subj: fig(k, { x: 60, y: 236, s: 1, legs: "none", top: k.PAL.blue, must: true, hc: k.PAL.hair.black, arms: ["down", "front"] })
      + fig(k, { x: 122, y: 236, s: 1, age: "kid", legs: "none", top: k.PAL.orange, hair: "short", hc: k.PAL.hair.black, mood: "laugh" })
      + fig(k, { x: 180, y: 236, s: 1, age: "kid", legs: "none", top: k.PAL.pink, hair: "pony", hc: k.PAL.hair.black, mood: "eat" })
      + fig(k, { x: 240, y: 236, s: 1, legs: "none", top: k.PAL.teal, hair: "long", hc: k.PAL.hair.black, arms: ["front", "down"] })
      + k.R(10, 170, 280, 14, k.PAL.woodL) + k.R(20, 184, 260, 52, k.PAL.wood, 2) + plateFood(k, 60, 168, k.PAL.orange) + plateFood(k, 122, 168, k.PAL.gold) + plateFood(k, 182, 168, k.PAL.red) + plateFood(k, 240, 168, k.PAL.leaf),
  }),
  // NOSOTROS: three kids play together on the beach
  nosotros_2: (k) => ({
    bg: k.bg.beach() + beachUmbrella(k, 40, 250),
    subj: fig(k, { x: 90, y: 250, s: 1, age: "kid", top: k.PAL.red2, bottom: k.PAL.blue, hair: "curly", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: ["up", "hold"], mood: "laugh" })
      + fig(k, { x: 150, y: 250, s: 1, age: "kid", top: k.PAL.gold, bottom: k.PAL.teal, hair: "pony", hc: k.PAL.hair.blond, arms: ["hold", "hold"], mood: "laugh" })
      + fig(k, { x: 210, y: 250, s: 1, age: "kid", top: k.PAL.teal, bottom: k.PAL.navy, hair: "short", hc: k.PAL.hair.brown, arms: ["hold", "up"], mood: "laugh" })
      + k.ball(150, 106, 15, k.PAL.blue2) + sandcastle(k, 252, 272) + bucket(k, 60, 276),
  }),
  // ELLOS: a man on a bench points at two boys playing football
  ellos_1: (k) => ({
    bg: k.bg.park({ trees: false }) + k.tree(270, 200, .6),
    subj: bench(k, 14, 236, 86) + fig(k, { x: 56, y: 236, s: .95, legs: "sit", top: k.PAL.purple, hair: "bald", hc: k.PAL.hair.gray, glasses: true, arms: ["down", "point"], finger: [false, true] })
      + fig(k, { x: 168, y: 226, s: .85, age: "kid", top: k.PAL.red2, legs: "kick", hair: "short", hc: k.PAL.hair.black, arms: ["out", "out"] })
      + fig(k, { x: 252, y: 230, s: .85, age: "kid", top: k.PAL.blue2, legs: "run", hair: "curly", hc: k.PAL.hair.brown, skin: k.PAL.skin[2], arms: ["out", "up"] }) + k.ball(208, 214, 11, k.PAL.white),
  }),
  // ELLOS: two men in chef hats cook dinner at the stove
  ellos_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: stove(k, 95, 236, 110) + pot(k, 128, 140, true)
      + fig(k, { x: 60, y: 236, s: 1, top: k.PAL.white, apron: k.PAL.red2, hat: "chef", must: true, hc: k.PAL.hair.black, arms: ["down", [56, 110]] }) + k.L(`M116,126 L138,90`, k.PAL.woodL, 5)
      + fig(k, { x: 240, y: 236, s: 1, top: k.PAL.white, apron: k.PAL.blue2, hat: "chef", hair: "short", hc: k.PAL.hair.blond, skin: k.PAL.skin[2], arms: [[20, 100], "down"] }) + pan(k, 190, 148),
  }),
  // USTED: a waiter offers coffee to an older gentleman
  usted_1: (k) => ({
    bg: BG.restaurant(k),
    subj: cafeTable(k, 120, 236, 90) + fig(k, { x: 60, y: 236, s: .95, legs: "sit", top: k.PAL.brown, hair: "bald", hc: k.PAL.hair.white, must: true, glasses: true, arms: ["down", "front"] })
      + fig(k, { x: 210, y: 236, s: 1.1, top: k.PAL.white, bottom: k.PAL.ink, bow: true, hair: "short", hc: k.PAL.hair.black, arms: ["tray", "down"], skin: k.PAL.skin[2] })
      + tray(k, 162, 130) + smallCup(k, 162, 128, k.PAL.blue2, .55, true),
  }),
  // USTED: a young man at the door asks an older lady something
  usted_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + fence(k, 0, 70, 236),
    subj: house(k, 110, 236, 180, 130, k.PAL.wall2, k.PAL.red2) + fig(k, { x: 200, y: 236, s: .95, top: k.PAL.lilac, dress: true, hair: "bun", hc: k.PAL.hair.gray, glasses: true, arms: ["hip", "down"] })
      + fig(k, { x: 90, y: 236, s: 1.05, top: k.PAL.green, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "give"], mood: "happy" }),
  }),
  // USTEDES: a waiter hands menus to a table of three
  ustedes_1: (k) => ({
    bg: BG.restaurant(k),
    subj: fig(k, { x: 46, y: 236, s: .9, legs: "none", top: k.PAL.red, hair: "long", hc: k.PAL.hair.black })
      + fig(k, { x: 104, y: 236, s: .9, legs: "none", top: k.PAL.teal, hair: "short", hc: k.PAL.hair.blond })
      + fig(k, { x: 162, y: 236, s: .9, legs: "none", top: k.PAL.gold, hair: "curly", hc: k.PAL.hair.brown, skin: k.PAL.skin[3] })
      + k.R(10, 176, 190, 12, k.PAL.white) + k.R(18, 188, 174, 48, k.PAL.cream, 2)
      + fig(k, { x: 248, y: 236, s: 1.05, top: k.PAL.white, bottom: k.PAL.ink, bow: true, hair: "short", hc: k.PAL.hair.black, arms: ["give", "down"], finger: [false, false] })
      + menu(k, 184, 160) + menu(k, 196, 148, k.PAL.blue),
  }),
  // USTEDES: a teacher holds the classroom door open for the kids
  ustedes_2: (k) => ({
    bg: k.bg.classroom(),
    subj: k.door(196, 236, 70, 150, k.PAL.woodL, .45) + fig(k, { x: 250, y: 236, s: 1, top: k.PAL.red2, hair: "bun", hc: k.PAL.hair.brown, arms: ["point", "down"], finger: [true, false] })
      + backpack(k, 84, 196, k.PAL.gold) + fig(k, { x: 60, y: 236, s: .9, age: "kid", legs: "walk", top: k.PAL.teal, hair: "short", hc: k.PAL.hair.black })
      + backpack(k, 164, 196, k.PAL.blue2) + fig(k, { x: 140, y: 236, s: .9, age: "kid", legs: "walk", top: k.PAL.gold, hair: "pony", hc: k.PAL.hair.red }),
  }),
  // ME: a girl gives a boy a flower; he points at himself
  me_1: (k) => ({
    bg: k.bg.park(),
    subj: fig(k, { x: 96, y: 236, s: 1.05, top: k.PAL.blue2, hair: "short", hc: k.PAL.hair.black, arms: ["self", "front"], finger: ["in", false], mood: "wow" })
      + fig(k, { x: 204, y: 236, s: 1.05, top: k.PAL.pink, dress: true, hair: "long", hc: k.PAL.hair.blond, arms: ["give", "down"] }) + flower(k, 138, 172, k.PAL.red2, 1),
  }),
  // ME: a dad walks his son to school, holding his hand
  me_2: (k) => ({
    bg: BG.school(k),
    subj: fig(k, { x: 90, y: 246, s: 1.1, legs: "walk", top: k.PAL.navy, hair: "short", hc: k.PAL.hair.brown, beard: true, arms: ["down", [40, 66]] })
      + backpack(k, 176, 206, k.PAL.blue2) + fig(k, { x: 150, y: 246, s: 1.1, age: "kid", legs: "walk", top: k.PAL.orange, hair: "short", hc: k.PAL.hair.brown, arms: [[18, 81], "down"] }),
  }),
  // TE: a child gives grandma a heart card
  te_1: (k) => ({
    bg: k.bg.living(),
    subj: fig(k, { x: 200, y: 236, s: 1.05, top: k.PAL.lilac, dress: true, hair: "bun", hc: k.PAL.hair.white, glasses: true, arms: ["front", "down"], mood: "laugh" })
      + fig(k, { x: 96, y: 236, s: 1.05, age: "kid", top: k.PAL.gold, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "give"] })
      + k.R(128, 140, 40, 34, k.PAL.white, 3) + heart(k, 148, 156, .55, k.PAL.red2) + hearts(k, [[110, 70], [150, 54, .4], [190, 74, .45]]),
  }),
  // TE: a man offers to carry a woman's heavy suitcase
  te_2: (k) => ({
    bg: k.bg.street(),
    subj: fig(k, { x: 214, y: 236, s: 1.05, top: k.PAL.purple, hair: "long", hc: k.PAL.hair.brown, arms: ["low", "down"], mood: "tired" }) + suitcase(k, 154, 236, k.PAL.red2)
      + fig(k, { x: 78, y: 236, s: 1.1, top: k.PAL.teal, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: ["down", [62, 72]] }),
  }),
  // LO: a girl opens a present
  lo_pron_1: (k) => ({
    bg: k.bg.living() + balloon(k, 250, 150, k.PAL.blue2),
    subj: fig(k, { x: 120, y: 236, s: 1.1, age: "kid", top: k.PAL.teal, hair: "curly", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: ["down", [56, 100]], mood: "wow" })
      + gift(k, 190, 236, 66, k.PAL.red2, true),
  }),
  // LO: a woman waves to her neighbour over the fence
  lo_pron_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + house(k, -40, 210, 120, 90, k.PAL.wall, k.PAL.blue) + house(k, 220, 210, 120, 90, k.PAL.wallGreen, k.PAL.red2),
    subj: fig(k, { x: 80, y: 240, s: 1.05, top: k.PAL.red, hair: "pony", hc: k.PAL.hair.brown, arms: ["down", "wave"] }) + fence(k, 140, 160, 240, 64)
      + fig(k, { x: 220, y: 240, s: 1.05, top: k.PAL.green, hair: "short", hc: k.PAL.hair.gray, must: true, arms: ["wave", "down"] }),
  }),
  // LA: a woman sits and reads a letter
  la_pron_1: (k) => ({
    bg: k.bg.living(),
    subj: k.chair(120, 236, k.PAL.woodL) + fig(k, { x: 150, y: 236, s: 1.05, legs: "sit", top: k.PAL.red2, hair: "long", hc: k.PAL.hair.black, arms: [[28, 80], [28, 80]] }) + letter(k, 150, 178, 56, 42)
      + k.table(210, 186, 70, 30) + envelope(k, 246, 186, 40),
  }),
  // LA: two friends hug in the park
  la_pron_2: (k) => ({
    bg: k.bg.park(),
    subj: hug(k, { x: 124, y: 236, s: 1.1, top: k.PAL.teal, hair: "long", hc: k.PAL.hair.brown, skin: k.PAL.skin[0], mood: "laugh" }, { x: 176, y: 236, s: 1.1, top: k.PAL.orange, hair: "curly", hc: k.PAL.hair.black, skin: k.PAL.skin[3], mood: "laugh" })
      + hearts(k, [[150, 60, .6]]),
  }),
  // MI: a girl points at herself next to her bike
  mi_1: (k) => ({
    bg: k.bg.street(),
    subj: fig(k, { x: 86, y: 240, s: 1.1, top: k.PAL.gold, hair: "pony", hc: k.PAL.hair.black, arms: ["self", "down"], finger: ["in", false] }) + bike(k, 196, 240, k.PAL.red2),
  }),
  // MI: a woman holds her black cat
  mi_2: (k) => ({
    bg: k.bg.bedroom() + k.lamp(262, 236),
    subj: fig(k, { x: 140, y: 240, s: 1.25, top: k.PAL.gold, hair: "long", hc: k.PAL.hair.red, arms: ["hold", "hold"] }) + k.cat(140, 196, .72, k.PAL.dark, k.PAL.gold),
  }),
  // TU (posesivo): a man asks a woman with a dog on a leash
  tu_pos_1: (k) => ({
    bg: k.bg.park(),
    subj: fig(k, { x: 72, y: 236, s: 1.05, top: k.PAL.blue2, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "point"], finger: [false, true], mood: "wow" })
      + fig(k, { x: 236, y: 236, s: 1.05, top: k.PAL.red, hair: "bun", hc: k.PAL.hair.black, skin: k.PAL.skin[2], arms: ["low", "down"] })
      + k.dog(160, 236, .65, k.PAL.woodLL, k.PAL.brown) + leash(k, 184, 164, 194, 200),
  }),
  // TU (posesivo): a man points to the coffee cup waiting on the table for her
  tu_pos_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: k.table(100, 168, 120, 48) + k.cup(160, 168, k.PAL.red2, true) + k.plate(196, 168, 40)
      + fig(k, { x: 62, y: 236, s: 1.05, top: k.PAL.navy, hair: "short", hc: k.PAL.hair.black, arms: ["down", [64, 92]], finger: [false, true] })
      + fig(k, { x: 254, y: 236, s: 1, top: k.PAL.pink, hair: "long", hc: k.PAL.hair.brown, arms: ["down", "down"], mood: "happy" }),
  }),
  // SU: a woman walks in the rain with her umbrella
  su_1: (k) => ({
    bg: k.bg.street() + rain(k),
    subj: fig(k, { x: 150, y: 240, s: 1.15, legs: "walk", top: k.PAL.teal, hair: "long", hc: k.PAL.hair.black, arms: ["down", [36, 104]] }) + k.L(`M191,120 V54`, k.PAL.dark, 4) + umbrella(k, 191, 58, k.PAL.red2),
  }),
  // SU: a boy pets his dog
  su_2: (k) => ({
    bg: k.bg.park() + dogBowl(k, 260, 250),
    subj: fig(k, { x: 100, y: 240, s: 1.15, age: "kid", top: k.PAL.red2, hair: "short", hc: k.PAL.hair.blond, arms: ["down", [62, 108]], mood: "laugh" }) + k.dog(196, 240, .9, k.PAL.gold, k.PAL.brown),
  }),
  // NUESTRO: a family stands with their very big dog
  nuestro_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + house(k, 170, 200, 120, 80, k.PAL.cream, k.PAL.blue),
    subj: fig(k, { x: 52, y: 240, s: 1, top: k.PAL.blue, hair: "short", hc: k.PAL.hair.brown, beard: true, arms: ["down", "low"] })
      + fig(k, { x: 112, y: 240, s: 1, top: k.PAL.red, hair: "long", hc: k.PAL.hair.blond, arms: ["low", "down"] })
      + k.dog(210, 240, 1.25, k.PAL.brownD, k.PAL.dark),
  }),
  // NUESTRO: a couple show off their new house
  nuestro_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(275, 200, .6),
    subj: house(k, 80, 210, 140, 110, k.PAL.wall, k.PAL.red2) + fig(k, { x: 60, y: 240, s: .95, top: k.PAL.teal, hair: "short", hc: k.PAL.hair.black, arms: ["down", "point"], finger: [false, true], skin: k.PAL.skin[1], mood: "laugh" })
      + fig(k, { x: 240, y: 240, s: .95, top: k.PAL.purple, hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[1], arms: ["point", "down"], finger: [true, false], mood: "laugh" }),
  }),
  // HOMBRE: a man reads the newspaper on the sofa
  hombre_1: (k) => ({
    bg: k.bg.living({ frame: true }) + k.lamp(262, 236),
    subj: k.sofa(60, 236, 170, k.PAL.blue2) + fig(k, { x: 145, y: 236, s: 1.1, legs: "sit", top: k.PAL.red, hair: "short", hc: k.PAL.hair.brown, beard: true, arms: [[34, 78], [34, 78]] }) + newspaper(k, 145, 182, 84, 56),
  }),
  // HOMBRE: a tall man waits at the bus stop, the bus coming
  hombre_2: (k) => ({
    bg: k.bg.street() + bus(k, -70, 250, 150),
    subj: busStop(k, 240, 236) + fig(k, { x: 170, y: 240, s: 1.3, top: k.PAL.navy, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[4], arms: ["down", "down"] }) + k.L(`M201,170 v-8 h14 v8`, k.PAL.dark, 3) + k.R(192, 170, 34, 26, k.PAL.brownD, 3),
  }),
  // MUJER: a woman drinks coffee at the kitchen table
  mujer_1: (k) => ({
    bg: k.bg.kitchen(),
    subj: fig(k, { x: 140, y: 236, s: 1.15, legs: "none", top: k.PAL.orange, hair: "long", hc: k.PAL.hair.brown, skin: k.PAL.skin[1], arms: ["down", [30, 98]], mood: "happy" }) + smallCup(k, 174, 126, k.PAL.blue2, .6, true)
      + k.table(40, 180, 220, 44) + k.plate(210, 180, 56) + k.food.bread(210, 176, .4),
  }),
  // MUJER: a woman runs in the park
  mujer_2: (k) => ({
    bg: k.bg.park(),
    subj: fig(k, { x: 150, y: 236, s: 1.2, legs: "run", top: k.PAL.pink, bottom: k.PAL.navy, hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[2], arms: ["front", "back"] }),
  }),
  // NIÑO: a boy kicks a ball
  nino_1: (k) => ({
    bg: k.bg.park(),
    subj: fig(k, { x: 130, y: 236, s: 1.2, age: "kid", legs: "kick", top: k.PAL.red2, bottom: k.PAL.blue, hair: "short", hc: k.PAL.hair.brown, arms: ["out", "up"], mood: "laugh" }) + k.ball(210, 208, 18, k.PAL.white),
  }),
  // NIÑO: a boy sleeps in his bed
  nino_2: (k) => ({
    bg: k.bg.night() + k.window(30, 60, 70, 60, "#26304f") + k.lamp(270, 236, k.PAL.gold),
    subj: k.bed(50, 236, 200, k.PAL.blue2) + k.head({ x: 92, y: 150, r: 22, hair: "short", hc: k.PAL.hair.brown, mood: "sleep" }) + zzz(k, 120, 120),
  }),
  // NIÑA: a girl eats an apple in the kitchen
  nina_1: (k) => ({
    bg: k.bg.kitchen() + k.table(196, 190, 110, 36) + k.food.apple(230, 178, .45) + k.food.banana(268, 184, .4),
    subj: fig(k, { x: 140, y: 240, s: 1.3, age: "kid", top: k.PAL.purple, hair: "pony", hc: k.PAL.hair.brown, arms: ["down", [24, 100]], mood: "eat" }) + k.food.apple(172, 130, .42, k.PAL.red2),
  }),
  // NIÑA: a girl reads a book at her desk
  nina_2: (k) => ({
    bg: k.bg.bedroom({ frame: true }) + k.plant(268, 236, .8),
    subj: fig(k, { x: 150, y: 236, s: 1.25, age: "kid", legs: "none", top: k.PAL.red2, hair: "long", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: [[32, 94], [32, 94]] }) + book(k, 150, 172, 80, k.PAL.blue)
      + k.R(40, 172, 220, 12, k.PAL.woodL) + k.R(56, 184, 12, 52, k.PAL.wood, 2) + k.R(232, 184, 12, 52, k.PAL.wood, 2),
  }),
  // PERSONA: someone stands in the open doorway
  persona_1: (k) => ({
    bg: k.bg.living({ window: false }) + k.lamp(260, 236),
    subj: k.R(100, 82, 100, 154, k.PAL.sky, 3) + k.flat(`<rect x="100" y="200" width="100" height="36" fill="${k.PAL.grass}"/>`) + fig(k, { x: 150, y: 236, s: 1, top: k.PAL.gray, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "wave"] })
      + k.R(92, 76, 10, 160, k.PAL.woodL, 2) + k.R(198, 76, 10, 160, k.PAL.woodL, 2) + k.R(92, 72, 116, 12, k.PAL.woodL, 2) + k.P(`M208,82 L238,92 L238,232 L208,236Z`, k.PAL.woodLL),
  }),
  // PERSONA: three people at a table, each with a book
  persona_2: (k) => ({
    bg: k.bg.classroom(),
    subj: [60, 150, 240].map((x, i) => fig(k, { x, y: 236, s: .95, legs: "none", top: [k.PAL.red2, k.PAL.teal, k.PAL.gold][i], hair: ["long", "short", "curly"][i], hc: [k.PAL.hair.brown, k.PAL.hair.black, k.PAL.hair.red][i], skin: k.PAL.skin[i * 2], arms: [[28, 92], [28, 92]] }) + k.book(x - 20, 196, 40, 44, [k.PAL.blue, k.PAL.purple, k.PAL.green][i])).join("")
      + k.R(10, 196, 280, 12, k.PAL.woodL) + k.R(20, 208, 260, 28, k.PAL.wood, 2),
  }),
  // GENTE: a crowd walks down the street
  gente_1: (k) => ({
    bg: k.bg.street(),
    subj: [[40, 222, .7, 1], [92, 226, .75, 3], [146, 220, .7, 0], [200, 226, .75, 4], [256, 222, .7, 2], [66, 262, .85, 2], [124, 266, .9, 4], [182, 262, .85, 1], [242, 266, .9, 0]].map(([x, y, s, n], i) => fig(k, { x, y, s, legs: "walk", skin: k.PAL.skin[n], top: [k.PAL.red2, k.PAL.blue2, k.PAL.gold, k.PAL.teal, k.PAL.purple, k.PAL.orange, k.PAL.pink, k.PAL.green, k.PAL.navy][i], hair: ["short", "long", "bun", "short", "curly", "pony", "short", "long", "bald"][i], hc: [k.PAL.hair.brown, k.PAL.hair.black, k.PAL.hair.gray, k.PAL.hair.blond, k.PAL.hair.black, k.PAL.hair.red, k.PAL.hair.black, k.PAL.hair.brown, k.PAL.hair.gray][i], arms: i % 3 ? ["down", "down"] : ["down", "hold"] })).join(""),
  }),
  // GENTE: people dance at a party with balloons
  gente_2: (k) => ({
    bg: k.bg.room({ wall: k.PAL.lilac, window: false }) + k.flat(`<path d="M0,20 Q75,60 150,20 T300,20" fill="none" stroke="${k.PAL.paper}" stroke-width="2"/>`) + [[20, 26, k.PAL.red2], [60, 40, k.PAL.gold], [100, 42, k.PAL.teal], [200, 42, k.PAL.pink], [240, 40, k.PAL.blue2], [280, 26, k.PAL.orange]].map(([x, y, c]) => k.P(`M${x - 8},${y} h16 l-8,16Z`, c)).join("") + balloon(k, 36, 96, k.PAL.red2) + balloon(k, 266, 90, k.PAL.gold),
    subj: fig(k, { x: 70, y: 240, s: 1, top: k.PAL.red2, dress: true, hair: "long", hc: k.PAL.hair.black, arms: ["up", "out"], mood: "laugh" })
      + fig(k, { x: 150, y: 240, s: 1.05, top: k.PAL.teal, hair: "short", hc: k.PAL.hair.brown, skin: k.PAL.skin[3], legs: "walk", arms: ["hip", "up"], mood: "laugh" })
      + fig(k, { x: 230, y: 240, s: 1, top: k.PAL.gold, hair: "curly", hc: k.PAL.hair.red, legs: "walk", arms: ["up", "up"], mood: "laugh" })
      + note(k, 112, 66, k.PAL.navy) + note(k, 190, 58, k.PAL.navy),
  }),
  // AMIGO: two friends walk together in the park, arm over shoulder
  amigo_1: (k) => ({
    bg: k.bg.park(),
    subj: fig(k, { x: 118, y: 240, s: 1.1, legs: "walk", top: k.PAL.orange, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[2], arms: ["down", "down"], mood: "laugh" })
      + fig(k, { x: 182, y: 240, s: 1.1, legs: "walk", top: k.PAL.blue2, hair: "curly", hc: k.PAL.hair.brown, arms: ["down", "wave"], mood: "laugh" })
      + k.L(`M141,139 Q160,128 172,142`, k.PAL.orange, 12) + k.C(172, 142, 6.6, k.PAL.skin[2]),
  }),
  // AMIGO: two friends have coffee at a café table
  amigo_2: (k) => ({
    bg: BG.restaurant(k),
    subj: k.chair(50, 236, k.PAL.wood) + k.chair(250, 236, k.PAL.wood, true) + fig(k, { x: 76, y: 236, s: 1, legs: "sit", top: k.PAL.teal, hair: "long", hc: k.PAL.hair.brown, arms: ["down", "front"], mood: "laugh" })
      + fig(k, { x: 224, y: 236, s: 1, legs: "sit", top: k.PAL.red, hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: ["front", "down"], mood: "laugh" })
      + cafeTable(k, 150, 236, 110) + smallCup(k, 130, 160, k.PAL.blue2, .6, true) + smallCup(k, 172, 160, k.PAL.gold, .6, true),
  }),
  // VECINO: the neighbour next door with his big dog
  vecino_1: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + house(k, -50, 200, 120, 90, k.PAL.wall, k.PAL.blue) + house(k, 180, 200, 140, 100, k.PAL.wallGreen, k.PAL.red2),
    subj: fence(k, 0, 300, 244, 46) + fig(k, { x: 166, y: 244, s: 1.05, top: k.PAL.gold, hair: "short", hc: k.PAL.hair.black, must: true, skin: k.PAL.skin[2], arms: ["wave", "low"] })
      + k.dog(244, 244, 1, k.PAL.grayD, k.PAL.dark) + leash(k, 196, 168, 236, 160),
  }),
  // VECINO: the woman next door waters her flowers
  vecino_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + house(k, 160, 200, 150, 100, k.PAL.wall2, k.PAL.blue),
    subj: fig(k, { x: 90, y: 240, s: 1.1, top: k.PAL.leaf, dress: true, hair: "bun", hc: k.PAL.hair.brown, arms: ["down", "give"] }) + wateringCan(k, 150, 166)
      + flower(k, 196, 244, k.PAL.red2, 1.1) + flower(k, 226, 244, k.PAL.gold, 1) + flower(k, 254, 244, k.PAL.purple, 1.15) + flower(k, 282, 244, k.PAL.pink, .9),
  }),
  // SEÑOR: an old gentleman with white hair and a cane
  senor_1: (k) => ({
    bg: k.bg.park() + bench(k, 200, 236, 90),
    subj: fig(k, { x: 140, y: 240, s: 1.25, top: k.PAL.brown, bottom: k.PAL.grayD, hair: "short", hc: k.PAL.hair.white, must: true, glasses: true, arms: ["down", [40, 90]] }) + cane(k, 192, 240, 128),
  }),
  // SEÑOR: an old gentleman buys bread from the baker
  senor_2: (k) => ({
    bg: k.bg.store() + fig(k, { x: 220, y: 160, s: .85, top: k.PAL.white, hat: "chef", legs: "none", arms: ["front", "down"] }),
    subj: counter(k, 140, 240, 150, 80) + k.food.bread(214, 156, .7) + fig(k, { x: 82, y: 240, s: 1.1, top: k.PAL.navy, hair: "bald", hc: k.PAL.hair.white, must: true, arms: ["down", "give"] }),
  }),
  // SEÑORA: an older lady with a red handbag on the street
  senora_1: (k) => ({
    bg: k.bg.street(),
    subj: fig(k, { x: 140, y: 240, s: 1.25, top: k.PAL.purple, dress: true, hair: "bun", hc: k.PAL.hair.gray, glasses: true, arms: ["down", [40, 90]] }) + handbag(k, 192, 160, k.PAL.red2),
  }),
  // SEÑORA: an older lady stirs soup at the stove
  senora_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: stove(k, 150, 236, 120) + pot(k, 210, 140) + fig(k, { x: 100, y: 236, s: 1.15, top: k.PAL.teal, apron: k.PAL.white, dress: true, hair: "bun", hc: k.PAL.hair.white, glasses: true, arms: ["down", [74, 100]] })
      + k.L(`M186,124 L204,150`, k.PAL.woodL, 5) + k.C(185, 121, 6.9, k.PAL.skin[0]),
  }),
  // BEBÉ: a baby sleeps in the cot
  bebe_1: (k) => {
    const c = crib(k, 70, 236, 160);
    return {
      bg: k.bg.bedroom({ wall: k.PAL.wallBlue }) + k.lamp(272, 236),
      subj: c.back + baby(k, 130, 162, 1.4, "sleep", k.PAL.rose) + c.front + zzz(k, 168, 112) + k.line(`M150,20 V60`, k.PAL.grayD, 1.5) + k.L(`M110,64 h80`, k.PAL.grayD, 3) + k.C(110, 78, 7, k.PAL.gold) + k.C(150, 82, 7, k.PAL.pink) + k.C(190, 78, 7, k.PAL.teal),
    };
  },
  // BEBÉ: a mother gives her baby a bottle of milk
  bebe_2: (k) => ({
    bg: k.bg.living(),
    subj: k.sofa(70, 236, 160, k.PAL.teal) + fig(k, { x: 150, y: 236, s: 1.1, legs: "sit", top: k.PAL.red, hair: "long", hc: k.PAL.hair.black, arms: ["hold", [-6, 100, "q"]] }) + baby(k, 138, 140, 1.15, "happy", k.PAL.gold) + bottle(k, 160, 132, -115),
  }),
  // CHICO: a young man rides a bike
  chico_1: (k) => ({
    bg: k.bg.park(),
    subj: fig(k, { x: 144, y: 218, s: 1, legs: "walk", top: k.PAL.red2, bottom: k.PAL.navy, hair: "short", hc: k.PAL.hair.black, hat: "cap", arms: ["front", "front"] }) + bike(k, 150, 244, k.PAL.blue2),
  }),
  // CHICO: a young man listens to music with headphones
  chico_2: (k) => ({
    bg: k.bg.bedroom({ frame: true }) + k.bed(170, 236, 120, k.PAL.purple),
    subj: fig(k, { x: 130, y: 240, s: 1.25, top: k.PAL.gold, hair: "short", hc: k.PAL.hair.brown, skin: k.PAL.skin[2], arms: ["down", [24, 96]], mood: "sleep" }) + headphones(k, 130, 85, 27.5) + phone(k, 160, 120) + note(k, 196, 70) + note(k, 70, 60, k.PAL.red2),
  }),
  // CHICA: a young woman plays the guitar
  chica_1: (k) => ({
    bg: k.bg.living(),
    subj: k.chair(120, 236, k.PAL.woodL) + fig(k, { x: 150, y: 236, s: 1.1, legs: "sit", top: k.PAL.teal, hair: "long", hc: k.PAL.hair.red, arms: [[-24, 106, "q"], [20, 78]], mood: "happy" }) + guitar(k, 166, 170, -55) + note(k, 230, 90, k.PAL.navy) + note(k, 254, 120, k.PAL.navy),
  }),
  // CHICA: a young woman talks on her phone in the street
  chica_2: (k) => ({
    bg: k.bg.street(),
    subj: fig(k, { x: 150, y: 240, s: 1.3, top: k.PAL.red, hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[1], arms: ["down", "ear"], mood: "laugh" }) + phone(k, 183, 82, 10) + handbag(k, 111, 206, k.PAL.tan),
  }),
  // ALGUIEN: someone knocks; a man inside looks at the door
  alguien_1: (k) => ({
    bg: k.bg.living({ window: false }),
    subj: k.door(160, 236, 90, 170, k.PAL.woodL) + k.line(`M144,104 q-8,8 0,16 M134,98 q-14,14 0,28 M266,104 q8,8 0,16 M276,98 q14,14 0,28`, k.PAL.ink, 3)
      + fig(k, { x: 80, y: 236, s: 1.05, top: k.PAL.blue2, hair: "short", hc: k.PAL.hair.brown, arms: ["down", "point"], finger: [false, true], mood: "wow" }),
  }),
  // ALGUIEN: someone peeks out from behind a tree
  alguien_2: (k) => ({
    bg: k.bg.outdoor({ trees: false }) + k.plant(40, 236, .8),
    subj: fig(k, { x: 162, y: 236, s: .85, top: k.PAL.red2, hair: "short", hc: k.PAL.hair.black, arms: ["hold", "down"], mood: "wink" })
      + k.R(96, 76, 52, 162, k.PAL.trunk, 8) + k.C(122, 42, 56, k.PAL.leaf) + k.C(72, 72, 32, k.PAL.leafD) + k.C(178, 40, 34, k.PAL.leafD) + k.C(150, 172, 5.5, k.PAL.skin[0]),
  }),
  // NADIE: an empty classroom
  nadie_1: (k) => ({
    bg: k.bg.classroom() + k.clock(250, 140, 16),
    subj: desk(k, 30, 236, 70) + desk(k, 115, 236, 70) + desk(k, 200, 236, 70) + stool(k, 65, 262, k.PAL.blue2) + stool(k, 150, 262, k.PAL.red2) + stool(k, 235, 262, k.PAL.gold),
  }),
  // NADIE: an empty beach, just a towel and an umbrella
  nadie_2: (k) => ({
    bg: k.bg.beach(),
    subj: beachUmbrella(k, 120, 262) + towel(k, 160, 268, 100) + bucket(k, 70, 268, k.PAL.red2) + k.ball(232, 250, 14, k.PAL.gold),
  }),
  // LLAMARSE: a woman with a name tag "ANA" introduces herself
  llamarse_1: (k) => ({
    bg: k.bg.classroom(),
    subj: fig(k, { x: 140, y: 240, s: 1.35, top: k.PAL.teal, hair: "long", hc: k.PAL.hair.brown, arms: ["self", "wave"], finger: ["in", false], mood: "laugh" }) + nameTag(k, 166, 132, "ANA"),
  }),
  // LLAMARSE: a girl points at her dog; his bowl says TOBY
  llamarse_2: (k) => ({
    bg: k.bg.kitchen(),
    subj: fig(k, { x: 80, y: 240, s: 1.1, age: "kid", top: k.PAL.orange, hair: "pony", hc: k.PAL.hair.blond, arms: ["down", "point"], finger: [false, true] })
      + k.dog(182, 240, .85, k.PAL.woodLL, k.PAL.brown) + dogBowl(k, 250, 244, "TOBY"),
  }),
  // SIMPÁTICO: a smiling waiter serves a plate to a happy customer
  simpatico_1: (k) => ({
    bg: BG.restaurant(k),
    subj: k.chair(14, 236, k.PAL.wood) + cafeTable(k, 90, 236, 90) + fig(k, { x: 40, y: 236, s: .9, legs: "sit", top: k.PAL.pink, hair: "long", hc: k.PAL.hair.black, mood: "laugh" })
      + fig(k, { x: 200, y: 236, s: 1.15, top: k.PAL.white, bottom: k.PAL.ink, bow: true, hair: "curly", hc: k.PAL.hair.brown, arms: ["tray", "wave"], mood: "wink" }) + plateFood(k, 150, 124, k.PAL.orange),
  }),
  // SIMPÁTICA: a smiling teacher gives a high five to a pupil
  simpatico_2: (k) => ({
    bg: k.bg.classroom(),
    subj: fig(k, { x: 110, y: 236, s: 1.1, top: k.PAL.red2, hair: "curly", hc: k.PAL.hair.black, skin: k.PAL.skin[3], arms: ["down", [46, 100]], mood: "laugh" })
      + fig(k, { x: 200, y: 236, s: 1, age: "kid", top: k.PAL.gold, hair: "short", hc: k.PAL.hair.blond, arms: [[50, 134], "down"], mood: "laugh" }) + desk(k, 222, 236, 70) + hearts(k, [[150, 60, .5]]),
  }),
};
