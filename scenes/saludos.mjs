// Scenes for the "saludos" group: greetings and courtesy.
// Helpers at the top build on src/kit.mjs; every scene is (k) => ({ bg, subj }).

const H = (k) => {
  const { PAL } = k, h = {};
  const S = PAL.skin, HC = PAL.hair;
  h.S = S; h.HC = HC;
  h.u = (o) => (o.s || 1) * (o.age === "kid" ? .8 : 1);
  h.hy = (o) => o.y - 124 * h.u(o);
  h.hr = (o) => (o.age === "kid" ? 25 : 22) * h.u(o);
  // where a kit arm keyword puts the hand
  const ENDS = { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [-6, 112], front: [40, 80], point: [64, 108], head: [-14, 140] };
  h.hand = (o, side, a) => { const u = h.u(o), sg = side ? 1 : -1, [ex, ey] = ENDS[a]; return [o.x + sg * ex * u, o.y - ey * u]; };
  // person whose arms can be a kit keyword, null (no arm) or [X, Y] / [X, Y, [qx, qy]] absolute hand points.
  // o.mid is drawn after the body but before custom arms (for things held in the hands).
  h.P = (o) => {
    const u = h.u(o), arms = [], custom = [];
    (o.arms || ["down", "down"]).forEach((a, i) => { if (Array.isArray(a)) custom.push([i, a]); else if (a) arms[i] = a; });
    let g = k.person({ ...o, arms });
    if (o.apron) g += k.R(o.x - 17 * u, o.y - 82 * u, 34 * u, 40 * u, PAL.white, 4);
    if (o.tie) g += k.P(`M${o.x},${o.y - 98 * u} l${-5 * u},${6 * u} l${5 * u},${24 * u} l${5 * u},${-24 * u}Z`, o.tie);
    if (o.bow) g += k.P(`M${o.x},${o.y - 96 * u} l${-9 * u},${-5 * u} v${10 * u}Z M${o.x},${o.y - 96 * u} l${9 * u},${-5 * u} v${10 * u}Z`, o.bow);
    if (o.stripes) g += k.line(`M${o.x - 20 * u},${o.y - 84 * u} h${40 * u} M${o.x - 20 * u},${o.y - 70 * u} h${40 * u} M${o.x - 20 * u},${o.y - 56 * u} h${40 * u}`, "#ffffffaa", 3 * u);
    if (o.tag) g += k.R(o.x + 3 * u, o.y - 90 * u, 18 * u, 11 * u, PAL.white, 2) + k.D(`<rect x="${o.x + 5 * u}" y="${o.y - 88 * u}" width="${14 * u}" height="${3 * u}" fill="${PAL.red2}"/>`);
    if (o.mid) g += o.mid;
    const skin = o.skin || S[0], top = o.top || PAL.blue;
    for (const [i, [X, Y, q]] of custom) {
      const sg = i ? 1 : -1, sx = o.x + sg * 21 * u, sy = o.y - 92 * u;
      g += k.L(q ? `M${sx},${sy} Q${q[0]},${q[1]} ${X},${Y}` : `M${sx},${sy} L${X},${Y}`, top, 11 * u) + k.C(X, Y, 6 * u, skin);
    }
    if (o.after) g += o.after;
    return g;
  };
  // motion marks
  h.waveM = (x, y, s = 1) => k.line(`M${x - 13 * s},${y - 9 * s} q${-7 * s},${9 * s} 0,${18 * s} M${x - 20 * s},${y - 14 * s} q${-9 * s},${14 * s} 0,${28 * s} M${x + 13 * s},${y - 9 * s} q${7 * s},${9 * s} 0,${18 * s} M${x + 20 * s},${y - 14 * s} q${9 * s},${14 * s} 0,${28 * s}`, PAL.ink, 2.2);
  h.nod = (x, y, s = 1) => k.line(`M${x},${y - 14 * s} v${28 * s} M${x - 5 * s},${y - 9 * s} l${5 * s},${-6 * s} l${5 * s},${6 * s} M${x - 5 * s},${y + 9 * s} l${5 * s},${6 * s} l${5 * s},${-6 * s}`, PAL.ink, 2.4);
  h.shake = (x, y, s = 1) => k.line(`M${x - 16 * s},${y} q${16 * s},${-8 * s} ${32 * s},0 M${x - 11 * s},${y - 6 * s} l${-5 * s},${6 * s} l${7 * s},${2 * s} M${x + 11 * s},${y - 6 * s} l${5 * s},${6 * s} l${-7 * s},${2 * s}`, PAL.ink, 2.4);
  h.badge = (x, y, ok, s = 1) => k.C(x, y, 14 * s, ok ? PAL.teal : PAL.red2) + k.line(ok ? `M${x - 6 * s},${y} l${4 * s},${5 * s} l${8 * s},${-10 * s}` : `M${x - 5 * s},${y - 5 * s} l${10 * s},${10 * s} M${x + 5 * s},${y - 5 * s} l${-10 * s},${10 * s}`, PAL.white, 3.6 * s);
  h.heart = (x, y, s = 1, c = PAL.red2) => k.P(`M${x},${y + 10 * s} C${x - 18 * s},${y - 1 * s} ${x - 12 * s},${y - 14 * s} ${x},${y - 5 * s} C${x + 12 * s},${y - 14 * s} ${x + 18 * s},${y - 1 * s} ${x},${y + 10 * s}Z`, c);
  h.drops = (x, y, s = 1) => k.D(`<path d="M${x},${y} q${-4 * s},${7 * s} 0,${9 * s} q${4 * s},${-2 * s} 0,${-9 * s}Z M${x + 9 * s},${y + 8 * s} q${-3 * s},${5 * s} 0,${7 * s} q${3 * s},${-2 * s} 0,${-7 * s}Z" fill="${PAL.blue2}"/>`);
  h.qmark = (x, y, s = 1) => k.C(x, y, 15 * s, PAL.white) + k.text(x, y + 7 * s, "?", 20 * s, PAL.blue);
  h.thumb = (x, y, skin = S[0], s = 1) => k.R(x - 9 * s, y - 6 * s, 18 * s, 17 * s, skin, 7 * s) + k.R(x - 5 * s, y - 22 * s, 8 * s, 19 * s, skin, 4 * s) + k.line(`M${x - 5 * s},${y + 1 * s} h${11 * s} M${x - 5 * s},${y + 6 * s} h${11 * s}`, "#0003", 1.4);
  h.palm = (x, y, skin = S[0], s = 1) => k.R(x - 9 * s, y - 14 * s, 18 * s, 22 * s, skin, 8 * s) + k.E(x - 12 * s, y, 4 * s, 7 * s, skin, -30) + k.line(`M${x - 4 * s},${y - 13 * s} v7 M${x + 1 * s},${y - 14 * s} v7 M${x + 6 * s},${y - 13 * s} v7`, "#0003", 1.3);
  // things
  h.gift = (x, y, w = 44, hh = 34, c = PAL.teal, rib = PAL.gold) => k.R(x - w / 2, y - hh, w, hh, c, 3) + k.R(x - w / 2 - 3, y - hh - 9, w + 6, 11, c, 3) + k.R(x - 4, y - hh - 9, 8, hh + 9, rib, 1) + k.E(x - 9, y - hh - 13, 9, 5, rib, -25) + k.E(x + 9, y - hh - 13, 9, 5, rib, 25);
  h.cake = (x, y, w = 90, n = 0) => {
    let g = k.E(x, y, w / 2 + 10, 7, PAL.white) + k.R(x - w / 2, y - 46, w, 44, PAL.rose, 8) + k.P(`M${x - w / 2},${y - 40} q0,-8 8,-8 h${w - 16} q8,0 8,8 v6 q-6,8 -12,0 q-6,10 -14,0 q-8,10 -16,0 q-8,10 -16,0 q-8,10 -16,0 q-6,8 -12,0Z`, PAL.cream);
    g += k.D(`<path d="M${x - w / 2 + 6},${y - 16} h${w - 12}" stroke="${PAL.red2}" stroke-width="4" stroke-dasharray="3 6" stroke-linecap="round"/>`);
    for (let i = 0; i < n; i++) { const cx = x - (n - 1) * 5.5 + i * 11; g += k.R(cx - 2.5, y - 66, 5, 18, [PAL.blue2, PAL.gold, PAL.teal, PAL.lilac][i % 4], 2) + k.E(cx, y - 72, 3.2, 5, PAL.orange); }
    return g;
  };
  h.slice = (x, y, s = 1) => k.P(`M${x - 18 * s},${y} h${36 * s} l${-18 * s},${-30 * s}Z`, PAL.rose) + k.P(`M${x - 18 * s},${y} l${18 * s},${-30 * s} l${4 * s},${3 * s} l${-17 * s},${29 * s}Z`, PAL.cream) + k.line(`M${x - 10 * s},${y - 9 * s} h${22 * s}`, PAL.red2, 3 * s);
  h.suitcase = (x, y, c = PAL.teal, s = 1) => k.L(`M${x - 9 * s},${y - 50 * s} v${-9 * s} h${18 * s} v${9 * s}`, PAL.dark, 4 * s) + k.R(x - 25 * s, y - 52 * s, 50 * s, 48 * s, c, 7 * s) + k.line(`M${x - 12 * s},${y - 50 * s} v${44 * s} M${x + 12 * s},${y - 50 * s} v${44 * s}`, "#0003", 3 * s) + k.C(x - 17 * s, y - 2 * s, 4 * s, PAL.dark) + k.C(x + 17 * s, y - 2 * s, 4 * s, PAL.dark);
  h.boat = (x, y, s = 1) => k.R(x + 8 * s, y - 92 * s, 16 * s, 24 * s, PAL.navy, 2) + k.R(x - 44 * s, y - 70 * s, 84 * s, 36 * s, PAL.paper, 5) + k.D([-30, -12, 6, 24].map(d => `<circle cx="${x + d * s}" cy="${y - 52 * s}" r="${5 * s}" fill="${PAL.blue2}"/>`).join("")) + k.P(`M${x - 84 * s},${y - 36 * s} h${168 * s} l${-22 * s},${36 * s} h${-124 * s}Z`, PAL.red2) + k.D(`<path d="M${x - 78 * s},${y - 24 * s} h${156 * s}" stroke="${PAL.white}" stroke-width="${4 * s}"/>`);
  h.shards = (x, y, c = PAL.red) => k.P(`M${x - 30},${y} l6,-16 l10,4 l2,12Z`, c) + k.P(`M${x - 6},${y} l4,-20 l12,6 l-2,14Z`, c) + k.P(`M${x + 16},${y} l10,-10 l8,10Z`, c) + k.L(`M${x + 30},${y - 4} q12,-4 10,-14`, c, 5) + k.D(`<path d="M${x - 40},${y - 30} l-6,-6 M${x},${y - 34} v-8 M${x + 34},${y - 28} l6,-6" stroke="${PAL.ink}" stroke-width="2" stroke-linecap="round"/>`);
  h.clock = (x, y, r, hr, mn) => {
    const ha = (hr % 12 + mn / 60) * Math.PI / 6, ma = mn * Math.PI / 30;
    return k.C(x, y, r, PAL.paper) + k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${PAL.dark}" stroke-width="${Math.max(2, r * .14)}"/>` + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${x + Math.sin(a) * r * .78}" cy="${y - Math.cos(a) * r * .78}" r="${Math.max(1, r * .06)}" fill="${PAL.dark}"/>`; }).join("")
      + `<path d="M${x},${y} L${x + Math.sin(ha) * r * .5},${y - Math.cos(ha) * r * .5} M${x},${y} L${x + Math.sin(ma) * r * .75},${y - Math.cos(ma) * r * .75}" stroke="${PAL.dark}" stroke-width="${Math.max(2, r * .12)}" stroke-linecap="round"/>`);
  };
  h.poleClock = (x, y, hr, mn) => k.R(x - 4, y - 150, 8, 150, PAL.dark, 2) + k.E(x, y, 16, 5, PAL.dark) + h.clock(x, y - 166, 22, hr, mn);
  h.desk = (x, y, w = 130) => k.R(x + 10, y - 66, 12, 66, PAL.wood, 2) + k.R(x + w - 22, y - 66, 12, 66, PAL.wood, 2) + k.R(x, y - 76, w, 12, PAL.woodL, 3);
  h.screen = (x, y) => k.R(x - 4, y - 14, 8, 14, PAL.dark, 1) + k.R(x - 16, y - 3, 32, 5, PAL.dark, 2) + k.R(x - 30, y - 50, 60, 38, PAL.dark, 4) + k.D(`<rect x="${x - 25}" y="${y - 45}" width="50" height="28" fill="${PAL.blueL}"/><path d="M${x - 20},${y - 38} h26 M${x - 20},${y - 31} h36 M${x - 20},${y - 24} h18" stroke="${PAL.blue}" stroke-width="2.5"/>`);
  h.counter = (x, y, w, hh = 76, c = PAL.woodL) => k.R(x, y - hh, w, hh, c, 3) + k.R(x - 6, y - hh - 8, w + 12, 10, PAL.woodLL, 3) + k.D(`<path d="M${x + 12},${y - hh + 16} V${y - 10} M${x + w - 12},${y - hh + 16} V${y - 10}" stroke="#0002" stroke-width="3"/>`);
  h.baguette = (x, y, s = 1, rot = -20) => k.E(x, y, 34 * s, 9 * s, "#d9a066", rot) + k.D(`<g transform="rotate(${rot} ${x} ${y})"><path d="M${x - 20 * s},${y - 3 * s} l6,6 M${x - 6 * s},${y - 3 * s} l6,6 M${x + 8 * s},${y - 3 * s} l6,6 M${x + 22 * s},${y - 3 * s} l5,5" stroke="#a8692e" stroke-width="${2.4 * s}" stroke-linecap="round"/></g>`);
  h.bag = (x, y, c = PAL.tan, bread = false) => (bread ? h.baguette(x + 4, y - 44, .8, -70) : "") + k.P(`M${x - 18},${y} l-3,-42 h42 l-3,42Z`, c) + k.D(`<path d="M${x - 21},${y - 36} h42" stroke="#0002" stroke-width="2"/>`);
  h.shaker = (x, y, s = 1) => k.P(`M${x - 9 * s},${y} l${-3 * s},${-26 * s} h${24 * s} l${-3 * s},${26 * s}Z`, PAL.white) + k.R(x - 12 * s, y - 34 * s, 24 * s, 9 * s, PAL.gray, 4 * s) + k.D(`<circle cx="${x - 4 * s}" cy="${y - 30 * s}" r="${1.4 * s}" fill="${PAL.ink}"/><circle cx="${x + 4 * s}" cy="${y - 30 * s}" r="${1.4 * s}" fill="${PAL.ink}"/><text x="${x}" y="${y - 8 * s}" font-size="${11 * s}" font-weight="800" text-anchor="middle" fill="${PAL.grayD}" font-family="-apple-system,Helvetica,Arial,sans-serif">S</text>`);
  h.sheet = (x, y, w, hh, txt, rot = 0, tc = PAL.red2) => k.g(`rotate(${rot} ${x + w / 2} ${y + hh / 2})`, k.R(x, y, w, hh, PAL.white, 2) + k.line(`M${x + 6},${y + 8} h${w - 12} M${x + 6},${y + 15} h${w - 18}`, PAL.grayL, 2) + (txt ? k.text(x + w / 2, y + hh - 7, txt, hh * .42, tc) : ""));
  h.straps = (o, c = PAL.orange) => { const u = h.u(o); return k.R(o.x - 30 * u, o.y - 98 * u, 10 * u, 44 * u, c, 4) + k.R(o.x + 20 * u, o.y - 98 * u, 10 * u, 44 * u, c, 4); };
  h.packBehind = (o, c = PAL.orange) => { const u = h.u(o); return k.R(o.x - 30 * u, o.y - 102 * u, 60 * u, 58 * u, c, 12 * u); };
  h.notes = (x, y, s = 1, c = PAL.purple) => k.C(x, y, 5 * s, c) + k.R(x + 3 * s, y - 22 * s, 3 * s, 22 * s, c, 1) + k.P(`M${x + 6 * s},${y - 22 * s} q${8 * s},${4 * s} ${6 * s},${12 * s} q${-1 * s},${-6 * s} ${-6 * s},${-7 * s}Z`, c);
  h.cookies = (x, y) => k.plate(x, y, 64) + [[-14, -6], [4, -8], [-4, -16], [16, -4]].map(([dx, dy]) => k.E(x + dx, y + dy, 10, 5, PAL.tan) + k.D(`<circle cx="${x + dx - 3}" cy="${y + dy - 1}" r="1.5" fill="${PAL.brownD}"/><circle cx="${x + dx + 3}" cy="${y + dy + 1}" r="1.5" fill="${PAL.brownD}"/>`)).join("");
  h.bouquet = (x, y) => k.P(`M${x - 6},${y} l6,22 l6,-22Z`, PAL.leaf) + [[-8, -4, PAL.rose], [8, -4, PAL.pink], [0, -12, PAL.gold], [0, 2, PAL.white]].map(([dx, dy, c]) => k.C(x + dx, y + dy, 7, c)).join("");
  h.nightWin = (x, y, w = 70, hh = 60) => k.window(x, y, w, hh, "#26304f") + k.D(`<circle cx="${x + w * .7}" cy="${y + hh * .3}" r="7" fill="#f4f1de"/><circle cx="${x + w * .7 + 4}" cy="${y + hh * .3 - 3}" r="6" fill="#26304f"/><circle cx="${x + 16}" cy="${y + 16}" r="1.6" fill="#fff"/><circle cx="${x + 24}" cy="${y + hh - 16}" r="1.6" fill="#fff"/>`);
  h.cloud = (x, y, s = 1, c = PAL.gray) => k.E(x, y, 36 * s, 14 * s, c) + k.C(x - 12 * s, y - 10 * s, 16 * s, c) + k.C(x + 12 * s, y - 14 * s, 20 * s, c);
  h.rain = (x, y, w) => k.D([...Array(Math.round(w / 14))].map((_, i) => `<path d="M${x + i * 14},${y + (i % 2) * 8} l-4,12" stroke="${PAL.blue2}" stroke-width="2.6" stroke-linecap="round"/>`).join(""));
  h.thought = (x, y, w, hh, tx, ty, inner = "") => k.C(tx, ty, 4, PAL.white) + k.C((tx * 2 + x) / 3, (ty * 2 + y + hh / 2) / 3, 6, PAL.white) + k.E(x, y, w / 2, hh / 2, PAL.white) + inner;
  h.bench = (x, y, w = 150) => k.R(x + 10, y - 40, 10, 40, PAL.dark, 2) + k.R(x + w - 20, y - 40, 10, 40, PAL.dark, 2) + k.R(x, y - 50, w, 12, PAL.woodL, 3) + k.R(x, y - 90, w, 10, PAL.woodL, 3) + k.R(x, y - 72, w, 10, PAL.woodL, 3) + k.R(x + 10, y - 92, 8, 44, PAL.dark, 2) + k.R(x + w - 18, y - 92, 8, 44, PAL.dark, 2);
  h.house = (x, y, w, hh, c = PAL.yellow) => k.R(x, y - hh, w, hh, c, 2) + k.P(`M${x - 12},${y - hh} L${x + w / 2},${y - hh - 50} L${x + w + 12},${y - hh}Z`, PAL.red);
  h.bunting = (y, cols = [PAL.red2, PAL.gold, PAL.teal, PAL.blue2, PAL.pink]) => k.flat(`<path d="M0,${y} Q150,${y + 52} 300,${y}" stroke="${PAL.dark}" stroke-width="1.5" fill="none"/>`) + [...Array(9)].map((_, i) => { const x = 18 + i * 33, t = x / 300, yy = y + 52 * 2 * t * (1 - t); return k.flat(`<path d="M${x - 9},${yy} h18 l-9,16Z" fill="${cols[i % cols.length]}"/>`); }).join("");
  h.balloon = (x, y, c) => k.flat(`<path d="M${x},${y + 26} q-6,20 4,40" stroke="${PAL.dark}" stroke-width="1.4" fill="none"/>`) + k.E(x, y, 16, 20, c) + k.P(`M${x - 3},${y + 22} h6 l-3,-4Z`, c);
  h.chefHat = (x, hy, r) => k.R(x - r * .8, hy - r * 1.25, r * 1.6, r * .5, PAL.white, 3) + k.C(x - r * .5, hy - r * 1.4, r * .5, PAL.white) + k.C(x + r * .5, hy - r * 1.4, r * .5, PAL.white) + k.C(x, hy - r * 1.7, r * .6, PAL.white);
  h.tray = (x, y) => k.E(x, y, 30, 5, PAL.grayL);
  h.mic = (x, y) => k.R(x - 3, y, 6, 22, PAL.dark, 2) + k.C(x, y - 2, 7, PAL.grayD);
  h.crowd = (y, n = 11) => [...Array(n)].map((_, i) => { const x = 14 + i * (272 / (n - 1)), c = [PAL.red2, PAL.blue2, PAL.gold, PAL.teal, PAL.purple][i % 5]; return k.R(x - 13, y - 18, 26, 30, c, 10) + k.C(x, y - 26, 10, S[i % 5]); }).join("");
  h.zebra = (y) => k.flat([...Array(7)].map((_, i) => `<rect x="${20 + i * 40}" y="${y + 6}" width="24" height="52" fill="#fff" opacity=".85"/>`).join(""));
  h.cane = (x, y) => k.L(`M${x},${y} V${y - 74} q0,-10 -10,-10 q-8,0 -8,8`, PAL.brownD, 5);
  h.busStop = (x, y) => k.R(x - 3, y - 150, 6, 150, PAL.grayD, 2) + k.C(x, y - 162, 18, PAL.blue) + k.R(x - 9, y - 168, 18, 12, PAL.white, 3) + k.D(`<circle cx="${x - 5}" cy="${y - 155}" r="2" fill="${PAL.white}"/><circle cx="${x + 5}" cy="${y - 155}" r="2" fill="${PAL.white}"/>`);
  h.knock = (x, y) => k.line(`M${x - 10},${y - 14} l-8,-6 M${x - 12},${y} h-10 M${x - 10},${y + 14} l-8,6`, PAL.ink, 2.4);
  h.stairs = (x, y, n = 4, sw = 34, sh = 22) => [...Array(n)].map((_, i) => k.R(x + i * sw, y - (i + 1) * sh, 300, sh + 2, i % 2 ? PAL.grayL : PAL.tile, 0)).join("");
  h.goal = (x, y, w = 90, hh = 56) => k.L(`M${x},${y} V${y - hh} H${x + w} V${y}`, PAL.white, 6) + k.D(`<path d="M${x + 6},${y - hh + 6} L${x + w - 6},${y - 6} M${x + w - 6},${y - hh + 6} L${x + 6},${y - 6} M${x + w / 2},${y - hh} V${y}" stroke="#ffffff88" stroke-width="1.5"/>`);
  h.mat = (x, y, w = 80, txt = "") => k.E(x, y, w / 2, 9, PAL.red) + (txt ? k.text(x, y + 4, txt, 10, PAL.paper) : "");
  h.sofaSmall = (x, y, w = 120, c = PAL.blue2) => k.sofa(x, y, w, c);
  h.lampOn = (x, y) => k.flat(`<path d="M${x - 26},${y - 110} L${x - 70},${y} H${x + 70} L${x + 26},${y - 110}Z" fill="${PAL.sun}" opacity=".45"/>`) + k.lamp(x, y);
  h.watch = (x, y) => k.R(x - 6, y - 5, 12, 10, PAL.dark, 3) + k.C(x, y, 3.5, PAL.white);
  h.coffeeMachine = (x, y) => k.R(x - 26, y - 62, 52, 62, PAL.dark, 6) + k.R(x - 20, y - 56, 40, 14, PAL.grayD, 3) + k.R(x - 6, y - 40, 12, 10, PAL.gray, 2) + k.C(x + 14, y - 49, 3, PAL.red2);
  h.bowl = (x, y, c = PAL.blue2) => k.P(`M${x - 26},${y - 18} h52 q0,20 -26,20 q-26,0 -26,-20Z`, c) + k.E(x, y - 18, 26, 5, PAL.cream);
  h.sink = (x, y, w = 120) => h.counter(x, y, w, 80, PAL.white) + k.D(`<rect x="${x + 20}" y="${y - 86}" width="${w - 40}" height="10" rx="4" fill="${PAL.grayL}"/>`) + k.L(`M${x + w / 2},${y - 88} v-22 h16 v8`, PAL.gray, 6);
  h.plates = (x, y, n = 4) => [...Array(n)].map((_, i) => k.E(x, y - i * 7, 26, 6, i % 2 ? PAL.white : PAL.cream) + k.D(`<circle cx="${x - 8 + i * 5}" cy="${y - i * 7 - 1}" r="2.2" fill="${PAL.brown}"/>`)).join("");
  h.bubbles = (pts) => k.D(pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffffcc" stroke="${PAL.blueL}" stroke-width="1.5"/>`).join(""));
  h.board = (x, y, w, hh) => k.R(x, y, w, hh, PAL.woodL, 4) + k.flat(`<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" fill="#3f6b55"/>`);
  h.confetti = (x, y, w, hh) => k.D([...Array(14)].map((_, i) => `<rect x="${x + (i * 37) % w}" y="${y + (i * 23) % hh}" width="6" height="3" fill="${[PAL.gold, PAL.red2, PAL.teal, PAL.blue2, PAL.pink][i % 5]}" transform="rotate(${i * 40} ${x + (i * 37) % w} ${y + (i * 23) % hh})"/>`).join(""));
  h.star = (x, y, r = 8, c = PAL.gold) => k.P([...Array(10)].map((_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * .45 : r; return `${i ? "L" : "M"}${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`; }).join("") + "Z", c);
  h.flowers = (x, y, n = 3) => [...Array(n)].map((_, i) => k.L(`M${x + i * 16},${y} v-18`, PAL.leafD, 3) + k.C(x + i * 16, y - 22, 6, [PAL.pink, PAL.gold, PAL.lilac][i % 3])).join("");
  h.cart = (x, y) => k.L(`M${x - 34},${y - 96} h10 l8,62 h56`, PAL.grayD, 4) + k.P(`M${x - 26},${y - 90} h66 l-8,44 h-50Z`, PAL.grayL) + k.D(`<path d="M${x - 18},${y - 80} h50 M${x - 16},${y - 66} h46 M${x - 2},${y - 90} v44 M${x + 16},${y - 90} v44" stroke="${PAL.gray}" stroke-width="2"/>`) + k.R(x - 16, y - 112, 14, 24, PAL.orange, 3) + k.R(x + 4, y - 104, 26, 16, PAL.red2, 3) + k.C(x - 16, y - 6, 6, PAL.dark) + k.C(x + 30, y - 6, 6, PAL.dark);
  h.basket = (x, y) => k.L(`M${x - 22},${y - 26} q22,-30 44,0`, PAL.brownD, 5) + k.P(`M${x - 28},${y - 28} h56 l-6,28 h-44Z`, PAL.tan) + k.D(`<path d="M${x - 26},${y - 18} h52 M${x - 24},${y - 8} h48" stroke="${PAL.brown}" stroke-width="2"/>`) + k.R(x - 26, y - 34, 52, 8, PAL.red2, 3);
  return h;
};

export default {
  // ---------- hola ----------
  hola_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall3, window: false }) + k.frame(124, 40) + k.plant(126, 236, .8) + k.R(250, 214, 40, 22, P.tan, 2) + k.R(254, 194, 34, 20, P.tan, 2),
      subj: k.door(24, 236, 74, 150, P.woodL, .35)
        + h.P({ x: 64, y: 236, s: .92, skin: h.S[1], hair: "long", hc: h.HC.black, top: P.teal, mood: "happy", arms: ["down", "front"] })
        + h.P({ x: 196, y: 236, skin: h.S[2], hair: "short", top: P.orange, bottom: P.blue, arms: ["wave", "hold"],
          mid: k.R(170, 136, 52, 40, P.tan, 3) + k.D(`<path d="M170,150 h52" stroke="${P.brown}" stroke-width="4"/>`) })
        + h.waveM(148, 102),
    };
  },
  hola_2: (k) => {
    const h = H(k), P = k.PAL, o = { x: 104, y: 250, s: 1.1, age: "kid", hair: "pony", hc: h.HC.red, top: P.pink, bottom: P.blue, arms: ["down", "wave"], mood: "laugh" };
    const [hx, hy] = h.hand(o, 1, "wave");
    return {
      bg: k.bg.park() + h.flowers(250, 246, 3),
      subj: h.P(o) + h.waveM(hx, hy, .9) + k.dog(214, 250, .85, P.tan, P.brown) + k.ball(160, 262, 13, P.red2),
    };
  },
  // ---------- adiós ----------
  adios_1: (k) => {
    const h = H(k), P = k.PAL, o = { x: 64, y: 292, s: .9, hair: "bun", hc: h.HC.brown, top: P.red2, bottom: P.navy, arms: ["down", "up"] };
    const [hx, hy] = h.hand(o, 1, "up");
    return {
      bg: k.bg.beach() + k.bird(120, 70, .8, P.white) + k.bird(160, 92, .6, P.white),
      subj: h.P({ x: 168, y: 176, s: .42, hair: "short", top: P.gold, arms: ["down", "wave"] }) + h.P({ x: 212, y: 176, s: .42, hair: "long", hc: h.HC.blond, top: P.teal, arms: ["wave", "down"] })
        + h.boat(190, 206, .82) + k.line("M260,216 q14,-4 28,0 M268,226 q10,-3 22,0", P.white, 3)
        + h.P(o) + h.waveM(hx, hy, .85),
    };
  },
  adios_2: (k) => {
    const h = H(k), P = k.PAL, o = { x: 50, y: 250, s: .95, hair: "curly", hc: h.HC.black, skin: h.S[3], top: P.purple, bottom: P.navy, arms: ["down", "wave"] };
    const [hx, hy] = h.hand(o, 1, "wave");
    return {
      bg: k.bg.street() + k.tree(278, 236, .55),
      subj: k.car(180, 270, P.blue2, 1.3) + k.head({ x: 214, y: 186, r: 13, skin: h.S[0], hair: "short", hc: h.HC.blond })
        + k.L("M226,194 L256,146", P.gold, 9) + k.C(256, 146, 6, h.S[0]) + h.waveM(256, 146, .7)
        + h.P(o) + h.waveM(hx, hy, .8),
    };
  },
  // ---------- gracias ----------
  gracias_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.living() + k.sofa(150, 236, 130, P.lilac),
      subj: h.P({ x: 210, y: 240, hair: "bun", hc: h.HC.gray, glasses: true, top: P.purple, dress: true, arms: ["front", "hip"], mood: "happy" })
        + h.P({ x: 104, y: 244, s: 1.15, age: "kid", hair: "kid", hc: h.HC.brown, skin: h.S[1], top: P.gold, bottom: P.blue, mood: "laugh", arms: [[82, 188], [126, 188]],
          mid: h.gift(104, 206, 46, 34, P.teal, P.red2) })
        + h.heart(150, 96, 1, P.red2) + h.heart(166, 74, .6, P.pink)
        + k.D(`<path d="M40,250 q10,-8 20,0 t20,0" stroke="${P.red2}" stroke-width="4" fill="none"/>`),
    };
  },
  gracias_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wallBlue, frame: true }) + k.plant(270, 236, .8),
      subj: k.chair(52, 236, P.woodL)
        + h.P({ x: 84, y: 236, legs: "sit", hair: "short", hc: h.HC.black, skin: h.S[2], top: P.teal, bottom: P.navy, arms: [null, [92, 152]], mood: "happy" })
        + k.table(96, 170, 120, 46) + k.cup(142, 170, P.white, true)
        + h.P({ x: 232, y: 236, hair: "short", top: P.navy, bottom: P.dark, bow: P.red2, apron: true, arms: [[178, 160, [200, 168]], "down"] })
        + h.heart(60, 104, .8, P.red2),
    };
  },
  // ---------- por favor ----------
  por_favor_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall2, window: false }) + k.R(150, 34, 120, 70, P.dark, 4) + k.D(`<path d="M164,58 h50 M164,74 h70 M164,90 h40" stroke="${P.paper}" stroke-width="4"/>`) + k.cup(246, 70, P.paper),
      subj: h.P({ x: 214, y: 236, hair: "pony", hc: h.HC.brown, top: P.teal, apron: true, arms: ["down", "down"] })
        + h.counter(150, 236, 150, 62) + h.coffeeMachine(272, 166) + k.cup(164, 166, P.white, true)
        + h.P({ x: 84, y: 236, hair: "short", hc: h.HC.brown, glasses: true, top: P.red2, bottom: P.navy, arms: [[80, 140, [60, 152]], [88, 140, [108, 152]]] }),
    };
  },
  por_favor_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.kitchen(),
      subj: h.P({ x: 80, y: 236, s: .95, hair: "long", hc: h.HC.black, skin: h.S[2], top: P.gold, arms: ["down", [146, 158, [120, 158]]] })
        + h.P({ x: 224, y: 236, s: .95, hair: "short", hc: h.HC.brown, beard: true, top: P.blue, arms: [[200, 162], "down"] })
        + k.table(24, 172, 252, 44, P.woodL) + k.plate(80, 172, 70) + k.food.egg(80, 166, .5) + k.plate(224, 172, 70) + k.food.bread(224, 170, .45)
        + h.shaker(186, 170, 1.15) + h.palm(146, 158, h.S[2], 1.1),
    };
  },
  // ---------- sí ----------
  si_1: (k) => {
    const h = H(k), P = k.PAL, o = { x: 96, y: 236, s: 1.15, age: "kid", hair: "kid", hc: h.HC.blond, top: P.green, bottom: P.blue, mood: "laugh", arms: ["down", "front"] };
    return {
      bg: k.bg.kitchen() + h.counter(236, 236, 64, 70) + h.cake(268, 158, 50, 0),
      subj: h.P(o) + h.nod(54, h.hy(o)) + h.badge(96, h.hy(o) - 44, true)
        + h.P({ x: 192, y: 236, hair: "bun", hc: h.HC.brown, skin: h.S[1], top: P.rose, dress: true, arms: [[144, 152, [164, 162]], "down"],
          after: k.plate(142, 150, 50) + h.slice(142, 148, 1) }),
    };
  },
  si_2: (k) => {
    const h = H(k), P = k.PAL, o = { x: 196, y: 244, s: 1.1, age: "kid", hair: "curly", hc: h.HC.black, skin: h.S[3], top: P.gold, bottom: P.navy, mood: "laugh", arms: ["down", "down"] };
    return {
      bg: k.bg.park() + h.bench(8, 236, 80),
      subj: h.P({ x: 104, y: 244, s: 1.1, age: "kid", hair: "kid", top: P.blue2, bottom: P.dark, arms: ["down", [148, 168]] }) + k.ball(150, 160, 15, P.red2)
        + h.P(o) + h.nod(236, h.hy(o)) + h.badge(196, h.hy(o) - 44, true),
    };
  },
  // ---------- no ----------
  no_1: (k) => {
    const h = H(k), P = k.PAL, o = { x: 96, y: 236, legs: "sit", hair: "short", hc: h.HC.gray, must: true, glasses: true, top: P.navy, bottom: P.dark, arms: ["down", [136, 128]] };
    return {
      bg: k.bg.living({ frame: false }) + k.frame(120, 34),
      subj: k.sofa(40, 236, 120, P.red) + h.P(o) + h.palm(136, 126, h.S[0], 1.2) + h.shake(96, h.hy(o) - 34) + h.badge(50, h.hy(o) - 30, false)
        + h.P({ x: 222, y: 236, hair: "long", hc: h.HC.brown, skin: h.S[1], top: P.teal, arms: ["down", [176, 150, [196, 160]]], after: k.cup(176, 156, P.gold, true) }),
    };
  },
  no_2: (k) => {
    const h = H(k), P = k.PAL, o = { x: 150, y: 236, s: 1.2, age: "kid", hair: "kid", hc: h.HC.red, top: P.blue2, bottom: P.navy, mood: "angry", arms: [[166, 156], [134, 160]] };
    return {
      bg: k.bg.kitchen(),
      subj: h.P(o) + h.shake(150, h.hy(o) - 36) + h.badge(206, h.hy(o) - 20, false)
        + k.table(40, 200, 220, 16) + k.plate(150, 200, 100) + [122, 150, 178].map((x) => k.g(`rotate(-90 ${x} 194)`, k.food.carrot(x, 206, .55))).join(""),
    };
  },
  // ---------- perdón ----------
  perdon_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.street(),
      subj: h.P({ x: 92, y: 250, hair: "long", hc: h.HC.blond, top: P.red2, bottom: P.navy, mood: "sad", arms: [[96, 150], "down"] })
        + h.P({ x: 206, y: 250, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.teal, bottom: P.dark, mood: "wow", arms: ["out", "up"] })
        + h.sheet(130, 70, 28, 34, "", -20) + h.sheet(160, 50, 28, 34, "", 18) + h.sheet(150, 100, 28, 34, "", 40)
        + k.line("M146,150 l-10,-6 M150,140 l-4,-10 M154,150 l10,-6", P.ink, 2.4),
    };
  },
  perdon_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park() + h.bench(214, 230, 80),
      subj: h.P({ x: 94, y: 246, hair: "bun", hc: h.HC.brown, skin: h.S[1], top: P.purple, bottom: P.dark, arms: ["down", "wave"] }) + h.qmark(66, 92)
        + h.P({ x: 204, y: 246, hair: "short", hc: h.HC.gray, must: true, top: P.orange, bottom: P.navy, arms: [[178, 150, [170, 172]], "down"],
          after: h.watch(184, 152) }) + h.thought(150, 66, 50, 50, 186, 104) + h.clock(150, 66, 18, 4, 0),
    };
  },
  // ---------- de nada ----------
  de_nada_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.street(),
      subj: k.R(20, 100, 120, 136, P.cream, 2) + k.door(40, 236, 74, 130, P.blue, .75)
        + h.P({ x: 70, y: 244, hair: "short", hc: h.HC.brown, beard: true, top: P.green, bottom: P.dark, arms: [[44, 150], "front"] })
        + h.P({ x: 196, y: 244, hair: "long", hc: h.HC.black, skin: h.S[2], top: P.red2, bottom: P.navy, arms: [[158, 186], [234, 186]],
          after: h.bag(158, 214, P.tan, true) + h.bag(234, 214, P.tan) }) + h.heart(130, 100, .8),
    };
  },
  de_nada_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.classroom() + k.D(`<path d="M50,60 h40 M50,80 h60" stroke="#fff" stroke-width="3"/>`),
      subj: h.P({ x: 92, y: 244, s: 1.1, age: "kid", hair: "kid", hc: h.HC.black, top: P.orange, bottom: P.navy, arms: ["down", [148, 162]] })
        + h.P({ x: 208, y: 244, s: 1.1, age: "kid", hair: "pony", hc: h.HC.brown, skin: h.S[2], top: P.teal, bottom: P.dark, mood: "laugh", arms: [[156, 162], "down"] })
        + k.book(132, 180, 36, 46, P.red2) + h.heart(152, 104, .7, P.pink),
    };
  },
  // ---------- buenos días ----------
  buenos_dias_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.wallBlue}"/><rect y="236" width="300" height="64" fill="${P.tile}"/>` + k.window(196, 26, 82, 64, P.sun) + k.D(`<path d="M204,84 a18,18 0 0 1 36,0Z" fill="${P.orange}"/>`) + h.clock(60, 60, 20, 7, 0),
      subj: h.P({ x: 90, y: 240, s: 1.15, age: "kid", hair: "curly", hc: h.HC.brown, top: P.lilac, bottom: P.lilac, stripes: true, mood: "happy", arms: ["down", "wave"] })
        + h.waveM(134, 133, .8)
        + h.P({ x: 240, y: 236, hair: "long", hc: h.HC.brown, skin: h.S[1], top: P.red, arms: ["wave", "down"] })
        + k.table(130, 184, 160, 32) + k.cup(196, 184, P.white, true) + k.plate(158, 184, 50) + k.food.bread(158, 180, .4),
    };
  },
  buenos_dias_2: (k) => {
    const h = H(k), P = k.PAL, b = { x: 200, y: 236, hair: "short", must: true, top: P.white, bottom: P.dark, arms: ["down", "wave"] };
    return {
      bg: `<rect width="300" height="300" fill="${P.wall}"/>` + [56, 104].map(y => k.R(130, y, 160, 8, P.woodL, 2) + h.baguette(170, y - 8, .55, 0) + h.baguette(240, y - 8, .55, 0)).join("") + k.window(14, 30, 80, 60, P.sun) + `<rect y="236" width="300" height="64" fill="${P.tile}"/>`,
      subj: h.P(b) + h.chefHat(200, h.hy(b), 22) + h.waveM(248, 102, .8)
        + h.counter(130, 236, 166, 70, P.woodL) + k.food.bread(170, 166, .6) + k.food.bread(240, 166, .6)
        + h.P({ x: 76, y: 240, hair: "bun", hc: h.HC.black, skin: h.S[3], top: P.teal, bottom: P.navy, arms: ["down", "wave"] }) + h.waveM(124, 106, .8) + h.basket(40, 236),
    };
  },
  // ---------- buenas tardes ----------
  buenas_tardes_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.yellow}"/><circle cx="60" cy="150" r="26" fill="${P.orange}"/>` + [[90, 120, 70, P.wall2], [190, 100, 60, P.blue2]].map(([x, y, w, c]) => k.R(x, y, w, 236 - y, c, 0)).join("") + `<rect y="236" width="300" height="64" fill="#8d8f94"/>`,
      subj: h.poleClock(262, 236, 5, 0)
        + h.P({ x: 92, y: 250, hair: "short", hc: h.HC.brown, top: P.navy, bottom: P.dark, tie: P.red2, hat: "cap", arms: ["down", [104, 104]] })
        + h.P({ x: 196, y: 250, hair: "bun", hc: h.HC.gray, glasses: true, top: P.purple, dress: true, arms: [[160, 190], "down"], after: k.R(146, 186, 26, 30, P.red2, 5) + k.L("M150,190 q9,-16 18,0", P.redD, 3) }),
    };
  },
  buenas_tardes_2: (k) => {
    const h = H(k), P = k.PAL;
    const kid = (x, c, hc) => h.P({ x, y: 244, s: .95, age: "kid", hair: "kid", hc, top: c, bottom: P.navy, arms: ["down", "wave"] }) + h.waveM(x + 36, 144, .6);
    return {
      bg: k.bg.classroom() + k.D(`<path d="M50,60 h80 M50,84 h50" stroke="#fff" stroke-width="3"/>`) + h.clock(262, 140, 16, 4, 0),
      subj: h.P({ x: 44, y: 236, hair: "short", hc: h.HC.gray, glasses: true, top: P.brown, bottom: P.dark, arms: ["down", "wave"] })
        + kid(126, P.red2, h.HC.black) + kid(196, P.teal, h.HC.blond) + k.R(100, 196, 186, 12, P.woodL, 3) + k.R(110, 208, 10, 40, P.wood, 2) + k.R(266, 208, 10, 40, P.wood, 2),
    };
  },
  // ---------- buenas noches ----------
  buenas_noches_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.lilac, window: false, floor: P.floor2 }) + h.nightWin(30, 36, 70, 60) + `<rect width="300" height="300" fill="#26304f" opacity=".18"/>`,
      subj: k.bed(40, 236, 170, P.blue2) + k.head({ x: 74, y: 140, r: 18, hair: "kid", hc: h.HC.brown, mood: "sleep" }) + k.R(110, 154, 110, 36, P.blue2, 12)
        + h.P({ x: 250, y: 236, s: .95, hair: "long", hc: h.HC.black, skin: h.S[2], top: P.teal, arms: [[206, 150], "down"] })
        + k.D(`<text x="104" y="120" font-size="16" font-weight="800" fill="${P.blue}" font-family="-apple-system,Helvetica,Arial">z</text><text x="116" y="102" font-size="20" font-weight="800" fill="${P.blue}" font-family="-apple-system,Helvetica,Arial">z</text>`),
    };
  },
  buenas_noches_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall3, window: false }) + h.nightWin(190, 30, 80, 64) + `<rect width="300" height="300" fill="#26304f" opacity=".3"/>`,
      subj: h.lampOn(70, 236) + k.L("M88,92 v26", P.dark, 2) + k.C(88, 120, 3, P.gold)
        + h.P({ x: 150, y: 240, hair: "bald", hc: h.HC.gray, must: true, glasses: true, top: P.red2, bottom: P.red2, dress: true, arms: [[90, 118], "wave"] })
        + h.waveM(198, 106, .8) + k.R(222, 186, 50, 50, P.woodL, 4) + k.book(232, 186, 30, 20, P.blue),
    };
  },
  // ---------- ¿qué tal? ----------
  que_tal_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park() + h.flowers(236, 250, 3),
      subj: h.P({ x: 92, y: 250, hair: "long", hc: h.HC.red, top: P.gold, bottom: P.navy, arms: ["down", "wave"] }) + h.waveM(140, 116, .8) + h.qmark(52, 96)
        + h.P({ x: 210, y: 250, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.blue2, bottom: P.dark, mood: "laugh", arms: [[172, 140], "down"], after: h.thumb(172, 140, h.S[3], 1.1) }),
    };
  },
  que_tal_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.wall3}"/>` + k.R(196, 40, 90, 196, P.woodL, 3) + k.C(206, 140, 4, P.gold) + k.D(`<rect x="214" y="54" width="62" height="40" fill="${P.blueL}"/>`) + `<rect y="236" width="300" height="64" fill="${P.floor}"/>`,
      subj: h.P({ x: 74, y: 240, hair: "bun", hc: h.HC.brown, skin: h.S[1], top: P.purple, bottom: P.navy, arms: ["down", "front"] }) + h.qmark(40, 96)
        + h.P({ x: 168, y: 244, s: 1.15, age: "kid", hair: "kid", hc: h.HC.blond, top: P.red2, bottom: P.blue, mood: "laugh", arms: ["down", [204, 120]],
          mid: h.straps({ x: 168, y: 244, s: 1.15, age: "kid" }, P.teal), after: h.sheet(196, 64, 56, 62, "10", 8, P.red2) + k.C(204, 120, 6, h.S[0]) })
        + h.star(186, 56, 9) + h.star(262, 52, 7),
    };
  },
  // ---------- bienvenido ----------
  bienvenido_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall, window: false }) + k.frame(210, 40) + k.D(`<path d="M120,30 Q190,60 260,30" stroke="${P.dark}" stroke-width="1.5" fill="none"/>`) + [130, 160, 190, 220, 250].map((x, i) => k.flat(`<path d="M${x - 8},${32 + 14 * Math.sin((x - 120) / 140 * Math.PI)} h16 l-8,14Z" fill="${[P.red2, P.gold, P.teal, P.blue2, P.pink][i]}"/>`)).join(""),
      subj: k.door(20, 236, 80, 160, P.woodL, .3) + h.mat(78, 250, 90, "BIENVENIDO") + h.suitcase(36, 240, P.red2, .8)
        + h.P({ x: 70, y: 236, hair: "short", hc: h.HC.black, skin: h.S[2], beard: true, top: P.navy, bottom: P.dark, arms: ["down", [116, 150]] })
        + h.P({ x: 174, y: 244, s: 1.15, age: "kid", hair: "pony", hc: h.HC.black, skin: h.S[2], top: P.gold, bottom: P.blue, mood: "laugh", legs: "run", arms: ["up", "up"] })
        + h.heart(124, 92, .9),
    };
  },
  bienvenido_2: (k) => {
    const h = H(k), P = k.PAL;
    const kid = (x, c, hc, sk) => h.P({ x, y: 244, s: .85, age: "kid", hair: "kid", hc, skin: sk, top: c, bottom: P.navy, arms: ["down", "wave"] });
    return {
      bg: k.bg.classroom() + k.D(`<path d="M50,60 h80 M50,84 h50" stroke="#fff" stroke-width="3"/>`),
      subj: kid(200, P.red2, h.HC.brown, h.S[0]) + kid(262, P.teal, h.HC.black, h.S[3]) + k.R(170, 196, 126, 12, P.woodL, 3) + k.R(180, 208, 10, 40, P.wood, 2) + k.R(276, 208, 10, 40, P.wood, 2)
        + h.P({ x: 138, y: 240, hair: "bun", hc: h.HC.brown, glasses: true, top: P.green, dress: true, arms: [[78, 136], "hip"] })
        + h.P({ x: 52, y: 248, s: 1, age: "kid", hair: "kid", hc: h.HC.blond, top: P.blue2, bottom: P.dark, arms: ["down", "down"], mid: h.straps({ x: 52, y: 248, age: "kid" }, P.orange) }),
    };
  },
  // ---------- lo siento ----------
  lo_siento_1: (k) => {
    const h = H(k), P = k.PAL, o = { x: 96, y: 236, s: 1.2, age: "kid", hair: "kid", hc: h.HC.brown, top: P.teal, bottom: P.navy, mood: "sad", arms: [[96, 150, [70, 168]], [100, 150, [126, 168]]] };
    return {
      bg: k.bg.kitchen() + h.counter(220, 236, 80, 76),
      subj: h.P(o) + k.g("translate(170 262) scale(1.5) translate(-170 -262)", h.shards(170, 262, P.red))
        + h.P({ x: 236, y: 236, hair: "long", hc: h.HC.blond, top: P.purple, mood: "sad", arms: ["hip", "hip"] }),
    };
  },
  lo_siento_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wallBlue, window: false }) + h.clock(150, 52, 24, 9, 20) + k.D(`<path d="M126,52 a24,24 0 0 1 24,-24" stroke="${P.red2}" stroke-width="4" fill="none"/>`),
      subj: h.P({ x: 64, y: 248, hair: "short", hc: h.HC.black, skin: h.S[2], top: P.orange, bottom: P.navy, mood: "sad", legs: "run", arms: ["back", "head"] }) + h.drops(44, 100)
        + h.P({ x: 196, y: 236, legs: "sit", hair: "bun", hc: h.HC.brown, top: P.blue, arms: ["down", "down"] }) + h.P({ x: 256, y: 236, legs: "sit", hair: "short", hc: h.HC.gray, glasses: true, top: P.green, arms: ["down", "down"] })
        + h.desk(160, 236, 140) + h.sheet(180, 148, 26, 14, "", 0),
    };
  },
  // ---------- vale ----------
  vale_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor() + h.goal(196, 214, 90, 54),
      subj: h.P({ x: 82, y: 250, s: 1.15, age: "kid", hair: "kid", hc: h.HC.black, top: P.red2, bottom: P.navy, arms: ["down", "out"] }) + k.ball(118, 238, 15, P.white) + h.qmark(40, 110)
        + h.P({ x: 206, y: 250, s: 1.15, age: "kid", hair: "pony", hc: h.HC.blond, top: P.blue2, bottom: P.dark, mood: "laugh", arms: [[168, 148], "down"], after: h.thumb(168, 148, h.S[0], 1.2) }),
    };
  },
  vale_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.kitchen(),
      subj: h.sink(130, 236, 160) + h.plates(160, 148, 5) + h.bubbles([[226, 140, 6], [238, 128, 4], [214, 130, 3.5]])
        + h.P({ x: 76, y: 236, hair: "short", hc: h.HC.brown, beard: true, top: P.teal, apron: true, mood: "laugh", arms: ["down", [118, 108]], after: h.thumb(118, 108, h.S[0], 1.2) }),
    };
  },
  // ---------- claro ----------
  claro_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.wall3}"/>` + h.stairs(150, 236, 5, 30, 22) + k.R(0, 236, 300, 64, P.tile, 0) + k.D(`<path d="M150,214 L300,104" stroke="${P.grayD}" stroke-width="4"/>`),
      subj: h.P({ x: 70, y: 244, hair: "bun", hc: h.HC.gray, glasses: true, top: P.rose, dress: true, mood: "happy", arms: ["down", "point"] })
        + h.P({ x: 170, y: 244, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.blue2, bottom: P.navy, mood: "laugh", arms: [[154, 168], [190, 168]] })
        + h.suitcase(172, 200, P.red2, 1) + k.C(154, 168, 6.5, h.S[3]) + k.C(190, 168, 6.5, h.S[3]),
    };
  },
  claro_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park() + h.flowers(20, 250, 2),
      subj: h.bench(70, 236, 160)
        + h.P({ x: 196, y: 236, legs: "sit", hair: "long", hc: h.HC.brown, skin: h.S[1], top: P.red2, bottom: P.navy, mood: "laugh", arms: [[138, 176, [160, 168]], "down"] }) + h.palm(136, 176, h.S[1], 1)
        + h.P({ x: 56, y: 256, hair: "short", hc: h.HC.blond, top: P.green, bottom: P.dark, arms: ["down", "front"], after: k.cup(96, 186, P.white, true) }),
    };
  },
  // ---------- ojalá ----------
  ojala_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ sky: P.grayL, sun: false }) + h.cloud(180, 60, 1.3, P.gray) + h.cloud(80, 90, 1, P.grayD) + h.rain(160, 90, 70),
      subj: h.P({ x: 120, y: 250, hair: "long", hc: h.HC.black, skin: h.S[2], top: P.gold, bottom: P.navy, mood: "sad", arms: [[116, 160, [94, 160]], [124, 160, [146, 160]]] })
        + h.basket(206, 250) + k.R(150, 244, 130, 10, P.red2, 2) + k.D(`<path d="M160,249 h110" stroke="#fff" stroke-width="3" stroke-dasharray="8 8"/>`),
    };
  },
  ojala_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.night() + h.star(60, 50, 6, P.paper),
      subj: h.P({ x: 110, y: 244, s: 1.2, age: "kid", hair: "kid", hc: h.HC.brown, top: P.lilac, bottom: P.lilac, stripes: true, mood: "happy", arms: [[106, 162, [84, 164]], [114, 162, [136, 164]]] })
        + h.thought(214, 150, 110, 90, 150, 116, k.dog(214, 192, .45, P.tan, P.brown) + h.heart(254, 128, .5)) + h.star(130, 40, 8),
    };
  },
  // ---------- felicidades ----------
  felicidades_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall, window: false }) + h.bunting(20) + h.balloon(30, 80, P.red2) + h.balloon(268, 70, P.teal),
      subj: h.P({ x: 76, y: 244, s: 1.15, age: "kid", hair: "pony", hc: h.HC.brown, top: P.pink, bottom: P.blue, mood: "laugh", arms: ["up", "up"],
          after: k.P(`M62,118 L76,80 L90,118Z`, P.gold) + k.C(76, 80, 4, P.red2) })
        + h.P({ x: 254, y: 236, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.green, bottom: P.dark, mood: "laugh", arms: [[226, 150], [232, 150]] })
        + k.table(110, 196, 110, 20) + h.cake(165, 196, 90, 8) + h.confetti(100, 40, 160, 60),
    };
  },
  felicidades_2: (k) => {
    const h = H(k), P = k.PAL, b = { x: 140, y: 246, hair: "long", hc: h.HC.brown, skin: h.S[1], top: P.white, dress: true, arms: [[160, 168], "down"] };
    return {
      bg: k.bg.outdoor() + k.flat(`<path d="M100,236 V100 Q150,40 200,100 V236" stroke="${P.leaf}" stroke-width="14" fill="none"/>`) + h.flowers(110, 120, 1) + h.flowers(180, 120, 1),
      subj: k.P(`M${118},${100} q22,-14 44,0 l20,120 h-84Z`, P.cream) + h.P(b) + h.bouquet(162, 160)
        + h.P({ x: 202, y: 246, hair: "short", hc: h.HC.black, top: P.navy, bottom: P.navy, bow: P.dark, arms: [[170, 172], "down"] })
        + h.P({ x: 52, y: 254, s: .85, hair: "curly", hc: h.HC.black, skin: h.S[4], top: P.red2, bottom: P.dark, mood: "laugh", arms: ["up", "up"] })
        + h.heart(110, 60, .7) + h.heart(240, 70, .6, P.pink) + h.confetti(30, 30, 240, 80),
    };
  },
  // ---------- hasta luego ----------
  hasta_luego_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: false }) + k.sofa(176, 236, 104, P.blue2),
      subj: k.door(92, 236, 74, 150, P.woodL, .3) + k.D(`<rect x="96" y="90" width="64" height="146" fill="${P.sky}"/>`)
        + h.P({ x: 126, y: 240, hair: "short", hc: h.HC.brown, top: P.red2, bottom: P.navy, legs: "walk", arms: [[94, 198], "wave"], after: h.bag(94, 230, P.tan) }) + h.waveM(174, 106, .8)
        + h.thought(64, 66, 70, 44, 96, 98, h.baguette(64, 66, .7, -10)),
    };
  },
  hasta_luego_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.street(),
      subj: h.poleClock(150, 236, 5, 0)
        + h.P({ x: 66, y: 250, hair: "long", hc: h.HC.blond, top: P.teal, bottom: P.navy, legs: "walk", arms: ["down", "wave"] }) + h.waveM(114, 116, .8)
        + h.P({ x: 234, y: 250, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.orange, bottom: P.dark, legs: "walk", arms: ["wave", "down"] }) + h.waveM(186, 116, .8),
    };
  },
  // ---------- hasta mañana ----------
  hasta_manana_1: (k) => {
    const h = H(k), P = k.PAL;
    const kid = (x, c, hc, pc) => { const o = { x, y: 248, s: 1, age: "kid", hair: "kid", hc, top: c, bottom: P.navy, legs: "walk", arms: ["down", "wave"] }; return h.packBehind(o, pc) + h.P(o) + h.waveM(x + 38, 140, .6); };
    return {
      bg: k.bg.classroom() + k.D(`<path d="M50,60 h80 M50,84 h50" stroke="#fff" stroke-width="3"/>`),
      subj: kid(60, P.red2, h.HC.black, P.gold) + kid(140, P.teal, h.HC.blond, P.red)
        + h.P({ x: 236, y: 236, hair: "bun", hc: h.HC.brown, glasses: true, top: P.purple, dress: true, arms: ["wave", "down"] }) + h.waveM(198, 102, .7)
        + h.desk(196, 250, 100),
    };
  },
  hasta_manana_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wallBlue, window: false }) + k.window(200, 30, 80, 60, P.orange) + h.clock(140, 52, 18, 6, 0),
      subj: h.P({ x: 60, y: 248, hair: "short", hc: h.HC.black, skin: h.S[2], top: P.brown, bottom: P.dark, legs: "walk", arms: [[30, 196], "wave"], after: k.R(14, 192, 34, 26, P.brownD, 4) + k.L("M24,192 v-6 h14 v6", P.dark, 3) })
        + h.waveM(108, 114, .8)
        + h.P({ x: 230, y: 236, legs: "sit", hair: "long", hc: h.HC.red, top: P.teal, arms: ["wave", "down"] }) + h.desk(150, 236, 140) + h.screen(184, 160),
    };
  },
  // ---------- mucho gusto ----------
  mucho_gusto_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall3, frame: true }) + k.plant(268, 236, .8),
      subj: h.P({ x: 96, y: 246, hair: "short", hc: h.HC.black, beard: true, top: P.navy, bottom: P.dark, tie: P.red2, arms: ["down", [150, 168]] })
        + k.R(76, 140, 34, 14, P.white, 2) + k.text(93, 151, "CARLOS", 8, P.blue)
        + h.P({ x: 204, y: 246, hair: "long", hc: h.HC.brown, skin: h.S[1], top: P.teal, bottom: P.navy, mood: "laugh", arms: [[152, 168], "down"] })
        + k.C(151, 168, 7, h.S[0]) + k.line("M142,150 l-6,-8 M151,146 v-9 M160,150 l6,-8", P.ink, 2.2),
    };
  },
  mucho_gusto_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: h.P({ x: 44, y: 250, s: .9, hair: "long", hc: h.HC.black, skin: h.S[2], top: P.purple, bottom: P.navy, arms: [[98, 176, [80, 166]], "down"] }) + h.palm(98, 172, h.S[2], .9)
        + h.P({ x: 148, y: 250, s: .9, hair: "long", hc: h.HC.black, skin: h.S[2], top: P.gold, bottom: P.dark, mood: "laugh", arms: ["down", [198, 172]] })
        + h.P({ x: 250, y: 250, hair: "short", hc: h.HC.brown, top: P.green, bottom: P.navy, mood: "laugh", arms: [[202, 172], "down"] }) + k.C(200, 172, 7, h.S[2])
        + k.line("M191,154 l-6,-8 M200,150 v-9 M209,154 l6,-8", P.ink, 2.2),
    };
  },
  // ---------- con permiso ----------
  con_permiso_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.store(),
      subj: k.D(`<path d="M60,262 Q150,290 250,262" stroke="${P.grayD}" stroke-width="3" fill="none" stroke-dasharray="8 7"/><path d="M240,254 l12,8 l-12,8" stroke="${P.grayD}" stroke-width="3" fill="none"/>`)
        + h.P({ x: 176, y: 250, hair: "short", hc: h.HC.gray, must: true, top: P.blue, bottom: P.dark, arms: ["down", [222, 150]] }) + h.cart(240, 250)
        + h.P({ x: 70, y: 250, hair: "bun", hc: h.HC.brown, skin: h.S[1], top: P.teal, bottom: P.navy, mood: "laugh", arms: [[38, 198], [146, 152, [120, 160]]],
          after: h.basket(38, 224) }) + h.qmark(40, 100),
    };
  },
  con_permiso_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall3, window: false }) + k.frame(220, 40),
      subj: h.P({ x: 64, y: 246, hair: "long", hc: h.HC.blond, top: P.red2, bottom: P.navy, arms: ["down", [118, 150]] }) + h.knock(110, 150)
        + k.door(118, 236, 50, 150, P.woodL, .5)
        + h.P({ x: 252, y: 236, legs: "sit", hair: "bald", hc: h.HC.gray, glasses: true, tie: P.blue, top: P.white, bottom: P.dark, arms: ["down", "down"] }) + h.desk(170, 236, 126) + h.screen(204, 160),
    };
  },
  // ---------- bien ----------
  bien_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park() + k.tree(150, 206, .5),
      subj: h.P({ x: 76, y: 250, hair: "bun", hc: h.HC.gray, top: P.purple, bottom: P.navy, arms: ["down", "front"] }) + h.qmark(40, 96)
        + h.P({ x: 206, y: 254, s: 1.05, hair: "pony", hc: h.HC.black, skin: h.S[3], top: P.red2, bottom: P.navy, mood: "laugh", arms: [[164, 136], "hip"], after: h.thumb(164, 136, h.S[3], 1.3) })
        + h.star(150, 80, 8) + h.star(172, 60, 5),
    };
  },
  bien_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.navy}"/><path d="M90,0 L40,236 H260 L210,0Z" fill="${P.sun}" opacity=".35"/><rect y="200" width="300" height="40" fill="${P.wood}"/><rect y="236" width="300" height="64" fill="${P.dark}"/>`,
      subj: h.P({ x: 150, y: 210, s: 1.05, hair: "long", hc: h.HC.brown, skin: h.S[1], top: P.red2, dress: true, mood: "laugh", arms: [[130, 112], "out"], after: h.mic(130, 112) })
        + h.notes(56, 80, 1.1) + h.notes(226, 64, 1.1, P.gold) + h.notes(250, 120, .9, P.teal)
        + [40, 92, 208, 260].map((x, i) => k.C(x, 266, 18, h.HC.black) + k.R(x - 22, 280, 44, 30, [P.blue, P.teal, P.purple, P.green][i], 10)).join("")
        + k.C(40, 238, 5, h.S[0]) + k.C(80, 240, 5, h.S[0]) + k.line("M34,228 l-4,-6 M46,228 l4,-6", P.gold, 2),
    };
  },
  // ---------- amable ----------
  amable_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wallGreen, window: false }) + k.frame(222, 40) + k.plant(260, 236, .7),
      subj: k.door(150, 236, 80, 160, P.woodL, .3)
        + h.P({ x: 190, y: 236, hair: "bun", hc: h.HC.gray, glasses: true, top: P.rose, dress: true, mood: "laugh", arms: [[136, 166, [158, 166]], "down"], after: h.cookies(132, 168) })
        + h.P({ x: 74, y: 244, s: 1.15, age: "kid", hair: "kid", hc: h.HC.brown, skin: h.S[2], top: P.blue2, bottom: P.navy, mood: "laugh", arms: ["down", [116, 172]] })
        + h.heart(160, 70, .9) + h.heart(130, 92, .6, P.pink),
    };
  },
  amable_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.street() + h.zebra(236),
      subj: h.P({ x: 104, y: 270, hair: "bun", hc: h.HC.white, glasses: true, top: P.purple, dress: true, mood: "happy", arms: [[66, 200], [134, 176]] }) + h.cane(66, 274)
        + h.P({ x: 178, y: 270, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.gold, bottom: P.blue, mood: "laugh", arms: [[138, 178], "down"] })
        + h.heart(140, 110, .8),
    };
  },
  // ---------- saludar ----------
  saludar_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor() + h.house(196, 236, 90, 90, P.yellow) + k.door(226, 236, 30, 54, P.woodL) + k.R(204, 162, 18, 18, P.paper, 2),
      subj: h.P({ x: 66, y: 252, s: 1.15, age: "kid", hair: "kid", hc: h.HC.black, top: P.red2, bottom: P.navy, mood: "laugh", legs: "run", arms: ["down", "wave"] }) + h.waveM(110, 145, .8)
        + h.P({ x: 206, y: 260, hair: "bun", hc: h.HC.gray, glasses: true, top: P.teal, dress: true, mood: "laugh", arms: ["wave", [238, 212]], after: h.bag(238, 240, P.red) }) + h.waveM(158, 126, .8),
    };
  },
  saludar_2: (k) => {
    const h = H(k), P = k.PAL;
    const pl = (x, c, num, hair, hc, sk) => h.P({ x, y: 266, hair, hc, skin: sk, top: c, bottom: P.white, arms: ["up", "wave"], mood: "laugh" }) + k.text(x, 216, num, 18, P.white);
    return {
      bg: `<rect width="300" height="300" fill="${P.sky}"/><rect y="0" width="300" height="140" fill="${P.grayD}"/>` + h.crowd(80) + h.crowd(126) + `<rect y="140" width="300" height="160" fill="${P.grass2}"/><path d="M0,220 h300" stroke="#fff" stroke-width="3" opacity=".7"/>`,
      subj: pl(100, P.red2, "9", "short", h.HC.black, h.S[2]) + pl(204, P.red2, "7", "curly", h.HC.black, h.S[4]) + k.ball(150, 262, 13, P.white),
    };
  },
  // ---------- despedirse ----------
  despedirse_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.street() + h.busStop(270, 236),
      subj: h.suitcase(44, 250, P.red2, 1)
        + h.P({ x: 122, y: 250, hair: "long", hc: h.HC.red, top: P.teal, bottom: P.navy, mood: "sad", arms: [[176, 168, [150, 150]], "down"] })
        + h.P({ x: 168, y: 250, hair: "short", hc: h.HC.brown, skin: h.S[2], top: P.gold, bottom: P.dark, mood: "sleep", arms: [[118, 170, [140, 150]], "down"] })
        + h.heart(146, 76, .8),
    };
  },
  despedirse_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall, window: false }) + k.window(200, 30, 80, 60, P.sun) + k.D(`<path d="M208,84 a16,16 0 0 1 32,0Z" fill="${P.orange}"/>`),
      subj: k.door(20, 236, 80, 160, P.woodL, .3)
        + h.P({ x: 96, y: 240, hair: "short", hc: h.HC.black, top: P.navy, bottom: P.dark, tie: P.red2, arms: [[66, 196], [148, 140]], after: k.R(48, 192, 34, 26, P.brownD, 4) + k.L("M58,192 v-6 h14 v6", P.dark, 3) })
        + h.waveM(148, 140, .7) + k.dog(206, 244, .85, P.tan, P.brown) + k.C(260, 248, 14, P.red) + k.D(`<path d="M248,240 h24" stroke="${P.redD}" stroke-width="3"/>`),
    };
  },
  // ---------- el beso ----------
  el_beso_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor() + k.R(196, 120, 100, 116, P.red, 2) + k.R(206, 140, 30, 24, P.paper, 2) + k.R(256, 140, 30, 24, P.paper, 2),
      subj: h.P({ x: 128, y: 240, hair: "long", hc: h.HC.brown, skin: h.S[1], top: P.green, bottom: P.navy, mood: "sleep", arms: ["down", null] })
        + h.packBehind({ x: 174, y: 252, s: 1.15, age: "kid" }, P.gold)
        + h.P({ x: 174, y: 252, s: 1.15, age: "kid", hair: "kid", hc: h.HC.brown, skin: h.S[1], top: P.red2, bottom: P.blue, mood: "laugh", arms: ["down", "down"] })
        + k.L("M149,148 Q166,190 198,176", P.green, 11) + k.C(198, 176, 6, h.S[1]) + h.heart(160, 150, .35, P.pink) + h.heart(152, 84, 1) + h.heart(134, 62, .6, P.pink),
    };
  },
  el_beso_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }),
      subj: h.house(20, 236, 150, 130, P.yellow) + k.door(110, 236, 40, 70, P.woodL) + k.R(40, 130, 60, 60, P.paper, 3) + k.flat(`<rect x="46" y="136" width="48" height="48" fill="${P.blueL}"/>`)
        + k.R(42, 180, 56, 12, P.purple, 4) + k.head({ x: 70, y: 160, r: 19, hair: "bun", hc: h.HC.gray, glasses: true, mood: "sleep" }) + k.L("M92,186 Q100,170 82,170", P.purple, 7) + k.C(82, 170, 5, h.S[0])
        + h.heart(116, 140, .7) + h.heart(150, 124, .9) + h.heart(186, 112, .6, P.pink)
        + h.P({ x: 230, y: 256, s: 1.15, age: "kid", hair: "pony", hc: h.HC.black, top: P.teal, bottom: P.navy, mood: "laugh", arms: ["wave", "down"] }) + h.waveM(186, 130, .7),
    };
  },
};
