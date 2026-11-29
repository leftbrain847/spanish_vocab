// Scenes for the "comunicacion" group: speaking and thinking.
// Base helpers (H) are shared with the saludos scenes; X adds this group's props. Every scene is (k) => ({ bg, subj }).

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

// ---------- this group's props ----------
const X = (k) => {
  const h = H(k), P = k.PAL;
  h.k = k; h.PAL = P;
  // head centre, radius and mouth of a person spec
  h.head = (o) => { const r = h.hr(o), hy = h.hy(o); return { x: o.x, y: hy, r, my: hy + r * .62 }; };
  // speech bubble: rounded white bubble with a tail pointing at (tx, ty)
  h.say = (x, y, w, hh, tx, ty, inner = "", c = P.white) => {
    const dx = tx - x, dy = ty - y, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, bx = x + dx / d * Math.min(w, hh) * .3, by = y + dy / d * Math.min(w, hh) * .3;
    return k.P(`M${bx + nx * 9},${by + ny * 9} L${tx},${ty} L${bx - nx * 9},${by - ny * 9}Z`, c) + k.R(x - w / 2, y - hh / 2, w, hh, c, Math.min(w, hh) * .45) + inner;
  };
  // thought bubble (cloud with trailing dots toward the thinker's head)
  h.think = (x, y, w, hh, tx, ty, inner = "") => {
    const m1x = tx + (x - tx) * .25, m1y = ty + (y + hh / 2 - ty) * .25, m2x = tx + (x - tx) * .55, m2y = ty + (y + hh / 2 - ty) * .55;
    let g = k.C(tx + (x - tx) * .05, ty + (y - ty) * .05, 3.5, P.white) + k.C(m1x, m1y, 5.5, P.white) + k.C(m2x, m2y, 8, P.white);
    g += k.E(x, y, w / 2, hh / 2, P.white);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g += k.C(x + Math.cos(a) * w * .42, y + Math.sin(a) * hh * .42, Math.min(w, hh) * .2, P.white); }
    return g + inner;
  };
  h.dots = (x, y, c = P.grayD) => k.D([-10, 0, 10].map(d => `<circle cx="${x + d}" cy="${y}" r="3.2" fill="${c}"/>`).join(""));
  h.bulb = (x, y, s = 1) => k.line([0, 1, 2, 3, 4, 5, 6].map(i => { const a = Math.PI * (1.0 + i / 6); return `M${x + Math.cos(a) * 21 * s},${y + Math.sin(a) * 21 * s} L${x + Math.cos(a) * 29 * s},${y + Math.sin(a) * 29 * s}`; }).join(" "), P.gold, 3.4 * s)
    + k.C(x, y, 15 * s, P.gold) + k.R(x - 7 * s, y + 11 * s, 14 * s, 6 * s, P.yellow, 2) + k.R(x - 6 * s, y + 16 * s, 12 * s, 9 * s, P.grayD, 3)
    + k.line(`M${x - 6 * s},${y + 20 * s} h${12 * s}`, P.gray, 1.6) + k.D(`<path d="M${x - 4 * s},${y + 9 * s} l${2 * s},${-10 * s} l${2 * s},${4 * s} l${2 * s},${-4 * s} l${2 * s},${10 * s}" fill="none" stroke="${P.orange}" stroke-width="${1.8 * s}"/><ellipse cx="${x - 6 * s}" cy="${y - 5 * s}" rx="${3 * s}" ry="${5 * s}" fill="#fff" opacity=".6"/>`);
  h.phone = (x, y, s = 1, rot = 0, c = P.dark) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 8 * s, y - 15 * s, 16 * s, 30 * s, c, 4 * s) + k.D(`<rect x="${x - 5.5 * s}" y="${y - 11 * s}" width="${11 * s}" height="${20 * s}" rx="1.5" fill="${P.blueL}"/>`));
  h.ringM = (x, y, s = 1) => k.line(`M${x - 14 * s},${y - 10 * s} q${-6 * s},${10 * s} 0,${20 * s} M${x + 14 * s},${y - 10 * s} q${6 * s},${10 * s} 0,${20 * s} M${x - 20 * s},${y - 15 * s} q${-9 * s},${15 * s} 0,${30 * s} M${x + 20 * s},${y - 15 * s} q${9 * s},${15 * s} 0,${30 * s}`, P.red2, 2.4);
  h.sound = (x, y, s = 1, dir = 1, c = P.ink) => k.line([0, 1, 2].map(i => `M${x + dir * i * 8 * s},${y - (8 + i * 6) * s} q${dir * 7 * s},${(8 + i * 6) * s} 0,${(16 + i * 12) * s}`).join(" "), c, 2.4);
  // red "no" sign over something
  h.nope = (x, y, r = 22) => k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.red2}" stroke-width="5"/><path d="M${x - r * .7},${y - r * .7} L${x + r * .7},${y + r * .7}" stroke="${P.red2}" stroke-width="5" stroke-linecap="round"/>`);
  h.cross = (x, y, r = 14) => k.D(`<path d="M${x - r},${y - r} L${x + r},${y + r} M${x + r},${y - r} L${x - r},${y + r}" stroke="${P.red2}" stroke-width="5" stroke-linecap="round"/>`);
  h.umbrella = (x, y, s = 1, c = P.red2, open = true) => open
    ? k.L(`M${x},${y - 64 * s} V${y - 8 * s} q0,${8 * s} ${-7 * s},${8 * s} q${-6 * s},0 ${-6 * s},${-6 * s}`, P.dark, 3.4 * s) + k.P(`M${x - 46 * s},${y - 60 * s} Q${x - 44 * s},${y - 104 * s} ${x},${y - 106 * s} Q${x + 44 * s},${y - 104 * s} ${x + 46 * s},${y - 60 * s} q${-8 * s},${-8 * s} ${-15 * s},0 q${-8 * s},${-8 * s} ${-16 * s},0 q${-7 * s},${-8 * s} ${-15 * s},0 q${-8 * s},${-8 * s} ${-16 * s},0 q${-7 * s},${-8 * s} ${-15 * s},0 q${-8 * s},${-8 * s} ${-15 * s},0Z`, c) + k.line(`M${x},${y - 106 * s} v${-6 * s} M${x},${y - 104 * s} Q${x - 10 * s},${y - 80 * s} ${x - 15 * s},${y - 62 * s} M${x},${y - 104 * s} Q${x + 10 * s},${y - 80 * s} ${x + 15 * s},${y - 62 * s}`, "#0003", 1.6)
    : k.L(`M${x},${y - 70 * s} V${y - 6 * s} q0,${7 * s} ${-6 * s},${7 * s}`, P.dark, 3.4 * s) + k.P(`M${x},${y - 68 * s} l${-7 * s},${44 * s} q${7 * s},${4 * s} ${14 * s},0Z`, c);
  h.flag = (x, y, w, hh, cols, vert = false) => k.R(x, y, w, hh, cols[0], 2) + k.D(cols.map((c, i) => vert ? `<rect x="${x + i * w / cols.length}" y="${y}" width="${w / cols.length}" height="${hh}" fill="${c}"/>` : `<rect x="${x}" y="${y + i * hh / cols.length}" width="${w}" height="${hh / cols.length}" fill="${c}"/>`).join(""));
  h.esFlag = (x, y, w = 36, hh = 24) => k.R(x, y, w, hh, P.red2, 2) + k.D(`<rect x="${x}" y="${y + hh * .25}" width="${w}" height="${hh * .5}" fill="${P.gold}"/>`);
  h.ukFlag = (x, y, w = 36, hh = 24) => k.R(x, y, w, hh, P.blue, 2) + k.D(`<path d="M${x},${y} L${x + w},${y + hh} M${x + w},${y} L${x},${y + hh}" stroke="#fff" stroke-width="${hh * .2}"/><path d="M${x + w / 2},${y} V${y + hh} M${x},${y + hh / 2} H${x + w}" stroke="#fff" stroke-width="${hh * .34}"/><path d="M${x + w / 2},${y} V${y + hh} M${x},${y + hh / 2} H${x + w}" stroke="${P.red2}" stroke-width="${hh * .18}"/>`);
  h.map = (x, y, w, hh) => k.R(x, y, w, hh, P.cream, 2) + k.D(`<path d="M${x + w / 3},${y} v${hh} M${x + 2 * w / 3},${y} v${hh}" stroke="#0001" stroke-width="2"/><path d="M${x + 4},${y + hh * .7} q${w * .3},${-hh * .3} ${w * .5},${-hh * .05} t${w * .45},${-hh * .4}" stroke="${P.blue2}" stroke-width="${Math.max(3, w * .05)}" fill="none"/><ellipse cx="${x + w * .28}" cy="${y + hh * .3}" rx="${w * .14}" ry="${hh * .13}" fill="${P.grass}"/><ellipse cx="${x + w * .74}" cy="${y + hh * .76}" rx="${w * .12}" ry="${hh * .1}" fill="${P.grass}"/><path d="M${x + w * .2},${y + hh * .85} L${x + w * .5},${y + hh * .5} L${x + w * .72},${y + hh * .3}" stroke="${P.red2}" stroke-width="2.4" stroke-dasharray="4 4" fill="none"/><circle cx="${x + w * .72}" cy="${y + hh * .26}" r="${Math.max(3, w * .05)}" fill="${P.red2}"/>`);
  h.museum = (x, y, s = 1) => k.R(x - 34 * s, y - 8 * s, 68 * s, 8 * s, P.grayL, 1) + [-24, -8, 8, 24].map(d => k.R(x + d * s - 4 * s, y - 38 * s, 8 * s, 30 * s, P.white, 1)).join("") + k.R(x - 32 * s, y - 44 * s, 64 * s, 7 * s, P.grayL, 1) + k.P(`M${x - 36 * s},${y - 44 * s} L${x},${y - 62 * s} L${x + 36 * s},${y - 44 * s}Z`, P.grayL);
  h.rainCloud = (x, y, s = 1) => h.cloud(x, y, s, P.gray) + k.D([-22, -8, 6, 20].map((d, i) => `<path d="M${x + d * s},${y + (16 + (i % 2) * 6) * s} l${-4 * s},${11 * s}" stroke="${P.blue2}" stroke-width="${3 * s}" stroke-linecap="round"/>`).join(""));
  h.key = (x, y, s = 1, c = P.gold) => k.L(`M${x + 8 * s},${y} h${30 * s} M${x + 30 * s},${y} v${8 * s} M${x + 22 * s},${y} v${6 * s}`, c, 5 * s) + k.C(x, y, 11 * s, c) + k.D(`<circle cx="${x}" cy="${y}" r="${4 * s}" fill="${P.white}"/>`);
  h.eiffel = (x, y, s = 1, c = P.grayD) => k.P(`M${x - 30 * s},${y} Q${x - 10 * s},${y - 40 * s} ${x - 5 * s},${y - 92 * s} L${x - 2 * s},${y - 110 * s} h${4 * s} L${x + 5 * s},${y - 92 * s} Q${x + 10 * s},${y - 40 * s} ${x + 30 * s},${y} h${-12 * s} Q${x},${y - 26 * s} ${x - 18 * s},${y}Z`, c) + k.R(x - 16 * s, y - 40 * s, 32 * s, 5 * s, c, 1) + k.R(x - 9 * s, y - 72 * s, 18 * s, 4 * s, c, 1);
  h.xmasTree = (x, y, s = 1) => k.R(x - 7 * s, y - 16 * s, 14 * s, 16 * s, P.trunk, 2) + k.P(`M${x - 44 * s},${y - 14 * s} L${x},${y - 64 * s} L${x + 44 * s},${y - 14 * s}Z`, P.leafD) + k.P(`M${x - 36 * s},${y - 48 * s} L${x},${y - 96 * s} L${x + 36 * s},${y - 48 * s}Z`, P.leaf) + k.P(`M${x - 26 * s},${y - 80 * s} L${x},${y - 122 * s} L${x + 26 * s},${y - 80 * s}Z`, P.leafD) + h.star(x, y - 124 * s, 10 * s) + [[-20, -24, P.red2], [16, -30, P.gold], [-8, -56, P.blue2], [14, -62, P.red2], [-6, -90, P.gold]].map(([dx, dy, c]) => k.C(x + dx * s, y + dy * s, 4.5 * s, c)).join("");
  h.santa = (x, y, r) => k.head({ x, y, r, skin: h.S[0], hair: "bald", hc: P.hair.white, beard: true, mood: "laugh" }) + k.P(`M${x - r * 1.05},${y - r * .45} Q${x - r * .2},${y - r * 2.1} ${x + r * 1.3},${y - r * 1.2} L${x + r * 1.05},${y - r * .45}Z`, P.red2) + k.R(x - r * 1.1, y - r * .62, r * 2.2, r * .38, P.white, r * .18) + k.C(x + r * 1.35, y - r * 1.2, r * .26, P.white);
  h.snowman = (x, y, s = 1) => k.C(x, y - 30 * s, 30 * s, P.white) + k.C(x, y - 78 * s, 21 * s, P.white) + k.R(x - 15 * s, y - 112 * s, 30 * s, 16 * s, P.dark, 2) + k.R(x - 22 * s, y - 98 * s, 44 * s, 5 * s, P.dark, 2) + k.P(`M${x},${y - 76 * s} l${16 * s},${3 * s} l${-16 * s},${3 * s}Z`, P.orange) + k.L(`M${x - 28 * s},${y - 50 * s} l${-22 * s},${-18 * s} M${x + 28 * s},${y - 50 * s} l${22 * s},${-18 * s}`, P.trunk, 3.4 * s) + k.D(`<circle cx="${x - 7 * s}" cy="${y - 84 * s}" r="${2.4 * s}" fill="${P.ink}"/><circle cx="${x + 7 * s}" cy="${y - 84 * s}" r="${2.4 * s}" fill="${P.ink}"/><circle cx="${x}" cy="${y - 40 * s}" r="${2.6 * s}" fill="${P.ink}"/><circle cx="${x}" cy="${y - 26 * s}" r="${2.6 * s}" fill="${P.ink}"/>`) + k.R(x - 20 * s, y - 62 * s, 40 * s, 7 * s, P.red2, 3);
  h.flake = (x, y, s = 1) => k.D(`<path d="M${x - 6 * s},${y} h${12 * s} M${x - 3 * s},${y - 5 * s} l${6 * s},${10 * s} M${x + 3 * s},${y - 5 * s} l${-6 * s},${10 * s}" stroke="#fff" stroke-width="${1.8 * s}" stroke-linecap="round"/>`);
  h.cafeTable = (x, y, w = 80) => k.E(x, y - 4, 24, 6, P.dark) + k.R(x - 4, y - 70, 8, 66, P.dark, 2) + k.E(x, y - 72, w / 2, 8, P.woodLL);
  h.teaCup = (x, y, c = P.white) => k.E(x, y + 1, 22, 5, c) + k.L(`M${x + 14},${y - 20} q11,0 9,9 q-2,7 -11,6`, c, 5) + k.P(`M${x - 16},${y - 26} h32 v12 q0,14 -14,14 h-4 q-14,0 -14,-14Z`, c) + k.line(`M${x + 4},${y - 26} q2,10 8,16`, P.grayD, 1.2) + k.R(x + 9, y - 12, 7, 8, P.gold, 1);
  h.coffee = (x, y, c = P.brownD) => k.E(x, y + 1, 22, 5, P.white) + k.L(`M${x + 14},${y - 20} q11,0 9,9 q-2,7 -11,6`, P.white, 5) + k.P(`M${x - 16},${y - 26} h32 v12 q0,14 -14,14 h-4 q-14,0 -14,-14Z`, P.white) + k.D(`<ellipse cx="${x}" cy="${y - 25}" rx="14" ry="3.4" fill="${c}"/>`) + k.line(`M${x - 5},${y - 32} q-5,-7 0,-14 M${x + 5},${y - 32} q-5,-7 0,-14`, "#ffffffcc", 2.4);
  h.dress = (x, y, c, s = 1) => k.L(`M${x},${y} v${-6 * s} q0,${-6 * s} ${5 * s},${-6 * s}`, P.grayD, 2.4) + k.L(`M${x - 16 * s},${y + 8 * s} L${x},${y} L${x + 16 * s},${y + 8 * s}`, P.grayD, 2.6) + k.P(`M${x - 11 * s},${y + 6 * s} h${22 * s} l${-2 * s},${20 * s} l${16 * s},${44 * s} h${-50 * s} l${16 * s},${-44 * s}Z`, c) + k.R(x - 10 * s, y + 24 * s, 20 * s, 5 * s, "#0002", 2);
  h.icon = {
    mountain: (x, y, s = 1) => k.P(`M${x - 18 * s},${y + 10 * s} L${x - 4 * s},${y - 12 * s} L${x + 4 * s},${y - 2 * s} L${x + 9 * s},${y - 8 * s} L${x + 20 * s},${y + 10 * s}Z`, P.grayD) + k.P(`M${x - 8 * s},${y - 6 * s} L${x - 4 * s},${y - 12 * s} L${x},${y - 6 * s}Z`, P.white),
    beach: (x, y, s = 1) => k.C(x + 8 * s, y - 6 * s, 7 * s, P.gold) + k.R(x - 18 * s, y + 2 * s, 36 * s, 6 * s, P.blue2, 2) + k.R(x - 18 * s, y + 8 * s, 36 * s, 5 * s, P.tan, 2),
    cookie: (x, y, s = 1) => k.C(x, y, 11 * s, P.tan) + k.D(`<circle cx="${x - 4 * s}" cy="${y - 3 * s}" r="${1.8 * s}" fill="${P.brownD}"/><circle cx="${x + 4 * s}" cy="${y + 2 * s}" r="${1.8 * s}" fill="${P.brownD}"/><circle cx="${x - 1 * s}" cy="${y + 5 * s}" r="${1.6 * s}" fill="${P.brownD}"/>`),
  };
  h.signpost = (x, y, left, right) => k.R(x - 5, y - 150, 10, 150, P.wood, 2) + k.P(`M${x - 8},${y - 140} h-58 l-12,16 l12,16 h58Z`, P.woodLL) + k.P(`M${x + 8},${y - 104} h58 l12,16 l-12,16 h-58Z`, P.woodLL) + left(x - 40, y - 124) + right(x + 40, y - 88);
  h.jar = (x, y, s = 1, empty = true) => k.R(x - 22 * s, y - 50 * s, 44 * s, 50 * s, P.cloud, 10 * s) + k.R(x - 16 * s, y - 56 * s, 32 * s, 8 * s, P.cloud, 3) + (empty ? h.crumbs(x, y - 8 * s) : [[-8, -12], [8, -14], [0, -28], [-9, -38], [8, -36]].map(([dx, dy]) => h.icon.cookie(x + dx * s, y + dy * s, .7 * s)).join(""));
  h.cone = (x, y, s = 1) => k.P(`M${x - 13 * s},${y - 34 * s} h${26 * s} l${-13 * s},${40 * s}Z`, P.tan) + k.line(`M${x - 8 * s},${y - 28 * s} l${12 * s},${14 * s} M${x + 2 * s},${y - 32 * s} l${8 * s},${10 * s} M${x + 8 * s},${y - 28 * s} l${-12 * s},${14 * s}`, P.brown, 1.4) + k.C(x, y - 40 * s, 14 * s, P.rose) + k.C(x, y - 60 * s, 12 * s, P.cream) + k.C(x + 4 * s, y - 72 * s, 4 * s, P.red2);
  h.pineapple = (x, y, s = 1) => [-12, 0, 12].map(d => k.E(x + d * .6 * s, y - 40 * s, 5 * s, 16 * s, P.leaf, d * 2)).join("") + k.E(x, y - 14 * s, 16 * s, 22 * s, P.gold) + k.D(`<path d="M${x - 12 * s},${y - 26 * s} l${24 * s},${24 * s} M${x - 15 * s},${y - 12 * s} l${14 * s},${14 * s} M${x - 4 * s},${y - 34 * s} l${18 * s},${18 * s} M${x + 12 * s},${y - 26 * s} l${-24 * s},${24 * s} M${x + 15 * s},${y - 12 * s} l${-14 * s},${14 * s} M${x + 4 * s},${y - 34 * s} l${-18 * s},${18 * s}" stroke="${P.orange}" stroke-width="${1.6 * s}"/>`);
  h.ringBox = (x, y, s = 1) => k.R(x - 13 * s, y - 12 * s, 26 * s, 14 * s, P.red2, 3) + k.P(`M${x - 13 * s},${y - 12 * s} l${3 * s},${-14 * s} h${20 * s} l${3 * s},${14 * s}Z`, P.redD) + k.D(`<circle cx="${x}" cy="${y - 13 * s}" r="${6 * s}" fill="none" stroke="${P.gold}" stroke-width="${2.6 * s}"/>`) + k.P(`M${x - 4 * s},${y - 19 * s} l${4 * s},${-5 * s} l${4 * s},${5 * s} l${-4 * s},${4 * s}Z`, P.blueL);
  h.bucket = (x, y, s = 1) => k.L(`M${x - 18 * s},${y - 28 * s} q${18 * s},${-22 * s} ${36 * s},0`, P.grayD, 2.4) + k.P(`M${x - 20 * s},${y - 30 * s} h${40 * s} l${-5 * s},${30 * s} h${-30 * s}Z`, P.blue2);
  h.rod = (x, y, tx, ty) => k.L(`M${x},${y} L${tx},${ty}`, P.brownD, 3.4) + k.line(`M${tx},${ty} q10,30 6,70`, P.grayD, 1.2);
  h.window2 = (x, y, w, hh, view = P.sky, broken = false) => k.window(x, y, w, hh, view) + (broken ? k.D(`<path d="M${x + w * .3},${y + hh * .3} l8,-6 m-8,6 l10,8 m-10,-8 l-8,10 m8,-10 l-2,-12 m2,12 l14,-2" stroke="${P.ink}" stroke-width="1.6" fill="none"/><circle cx="${x + w * .3}" cy="${y + hh * .3}" r="6" fill="${P.ink}" opacity=".35"/>`) : "");
  h.parrot = (x, y, s = 1) => k.P(`M${x - 4 * s},${y + 22 * s} l${-6 * s},${40 * s} l${12 * s},0Z`, P.blue) + k.E(x, y, 17 * s, 26 * s, P.leaf) + k.C(x + 2 * s, y - 28 * s, 14 * s, P.red2) + k.P(`M${x + 12 * s},${y - 32 * s} q${12 * s},${2 * s} ${8 * s},${16 * s} q${-6 * s},${-6 * s} ${-10 * s},${-6 * s}Z`, P.gold) + k.E(x - 8 * s, y + 2 * s, 9 * s, 20 * s, P.leafD, 12) + k.D(`<circle cx="${x + 6 * s}" cy="${y - 32 * s}" r="${3 * s}" fill="#fff"/><circle cx="${x + 6.6 * s}" cy="${y - 32 * s}" r="${1.6 * s}" fill="${P.ink}"/>`);
  h.perch = (x, y) => k.R(x - 3, y, 6, 236 - y, P.dark, 2) + k.E(x, 236, 20, 5, P.dark) + k.R(x - 30, y - 4, 60, 8, P.woodL, 4);
  h.repeat = (x, y, r = 12, c = P.teal) => k.D(`<path d="M${x + r},${y} A${r},${r} 0 1 1 ${x + r * .3},${y - r * .95}" fill="none" stroke="${c}" stroke-width="4.4" stroke-linecap="round"/><path d="M${x + r * .1},${y - r * 1.5} l${r * .6},${r * .5} l${-r * .55},${r * .5}Z" fill="${c}"/>`);
  h.box = (x, y, w = 70, hh = 50) => k.R(x - w / 2, y - hh, w, hh, P.tan, 2) + k.P(`M${x - w / 2},${y - hh} l${-12},${-14} h${w * .45} l${10},${14}Z`, P.yellow) + k.P(`M${x + w / 2},${y - hh} l${12},${-14} h${-w * .45} l${-10},${14}Z`, P.yellow) + k.line(`M${x - w / 2 + 8},${y - hh + 10} h${w - 16}`, P.brown, 2);
  h.catBed = (x, y, w = 80) => k.E(x, y - 12, w / 2, 14, P.purple) + k.E(x, y - 16, w / 2 - 10, 8, P.lilac);
  h.bowlDog = (x, y) => k.P(`M${x - 22},${y} l4,-14 h36 l4,14Z`, P.red2) + k.E(x, y - 14, 18, 3.5, P.blueL);
  h.jug = (x, y, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.L(`M${x + 14},${y - 34} q14,2 12,16 q-2,10 -12,10`, P.blue2, 5) + k.P(`M${x - 14},${y} v-38 l-6,-8 h34 v46 q0,4 -4,4 h-20 q-4,0 -4,-4Z`, P.blue2));
  h.pour = (x1, y1, x2, y2) => k.D(`<path d="M${x1},${y1} Q${x1 + 6},${(y1 + y2) / 2} ${x2},${y2}" stroke="${P.blue2}" stroke-width="6" fill="none" opacity=".8" stroke-linecap="round"/>`);
  h.shelf = (x, y, w, hh, rows = 3) => k.R(x, y, w, hh, P.wood, 3) + [...Array(rows)].map((_, r) => { const ry = y + 6 + r * (hh - 6) / rows, rh = (hh - 6) / rows - 6; return [...Array(Math.floor((w - 10) / 11))].map((_, i) => k.flat(`<rect x="${x + 6 + i * 11}" y="${ry + (i % 3) * 3}" width="9" height="${rh - (i % 3) * 3}" fill="${[P.red2, P.gold, P.teal, P.blue2, P.purple, P.orange, P.leaf][(i + r * 2) % 7]}"/>`)).join(""); }).join("");
  h.photo = (x, y, w, hh, inner = "", rot = 0) => k.g(`rotate(${rot} ${x + w / 2} ${y + hh / 2})`, k.R(x, y, w, hh, P.woodL, 3) + k.R(x + 4, y + 4, w - 8, hh - 8, P.cream, 1) + inner);
  h.couple = (x, y, s = 1) => k.P(`M${x - 22 * s},${y - 26 * s} q${-6 * s},${-30 * s} ${-2 * s},${-40 * s} l${-14 * s},${40 * s}Z`, P.white) + k.P(`M${x - 24 * s},${y - 34 * s} h${14 * s} l${8 * s},${34 * s} h${-30 * s}Z`, P.white) + k.C(x - 17 * s, y - 42 * s, 8 * s, h.S[0]) + k.P(`M${x - 25 * s},${y - 44 * s} a${8 * s},${8 * s} 0 0 1 ${16 * s},0Z`, P.hair.brown)
    + k.R(x + 6 * s, y - 34 * s, 18 * s, 34 * s, P.navy, 4) + k.P(`M${x + 15 * s},${y - 34 * s} l${-3 * s},${5 * s} l${3 * s},${6 * s} l${3 * s},${-6 * s}Z`, P.white) + k.C(x + 15 * s, y - 42 * s, 8 * s, h.S[1]) + k.P(`M${x + 7 * s},${y - 44 * s} a${8 * s},${8 * s} 0 0 1 ${16 * s},0Z`, P.hair.black) + h.heart(x - 1 * s, y - 60 * s, .6 * s);
  h.dino = (x, y, s = 1) => k.L(`M${x - 70 * s},${y - 78 * s} Q${x - 30 * s},${y - 96 * s} ${x},${y - 86 * s} Q${x + 34 * s},${y - 76 * s} ${x + 50 * s},${y - 110 * s} L${x + 56 * s},${y - 134 * s}`, P.cream, 6 * s) + [-50, -38, -26, -14, -2, 10, 22].map((d, i) => k.L(`M${x + d * s},${y - (86 + Math.sin(i) * 4) * s} q${2 * s},${20 * s} ${-4 * s},${32 * s}`, P.cream, 4 * s)).join("") + k.L(`M${x - 36 * s},${y - 80 * s} l${-6 * s},${40 * s} l${-2 * s},${38 * s} M${x + 14 * s},${y - 78 * s} l${8 * s},${40 * s} l${-4 * s},${38 * s}`, P.cream, 6 * s) + k.P(`M${x + 40 * s},${y - 142 * s} q${20 * s},${-10 * s} ${40 * s},${2 * s} l${-2 * s},${14 * s} h${-30 * s} l${-12 * s},${6 * s}Z`, P.cream) + k.D(`<circle cx="${x + 58 * s}" cy="${y - 136 * s}" r="${3 * s}" fill="${P.ink}"/><path d="M${x + 52 * s},${y - 127 * s} l3,4 l3,-4 l3,4 l3,-4 l3,4 l3,-4" stroke="${P.ink}" stroke-width="1.4" fill="none"/>`);
  h.rope = (x1, x2, y) => k.R(x1 - 3, y, 6, 236 - y, P.gold, 2) + k.R(x2 - 3, y, 6, 236 - y, P.gold, 2) + k.L(`M${x1},${y + 4} Q${(x1 + x2) / 2},${y + 22} ${x2},${y + 4}`, P.red2, 4);
  h.plank = (x, y, w, hh, rot, c = P.woodLL) => k.g(`rotate(${rot} ${x + w / 2} ${y + hh / 2})`, k.R(x, y, w, hh, c, 2) + k.D(`<circle cx="${x + 6}" cy="${y + hh / 2}" r="1.8" fill="${P.brownD}"/><circle cx="${x + w - 6}" cy="${y + hh / 2}" r="1.8" fill="${P.brownD}"/>`));
  h.screw = (x, y) => k.C(x, y, 3, P.grayD);
  h.leaflet = (x, y, w, hh, rot = 0) => k.g(`rotate(${rot} ${x + w / 2} ${y + hh / 2})`, k.R(x, y, w, hh, P.white, 2) + k.D(`<rect x="${x + 5}" y="${y + 6}" width="${w * .4}" height="${hh * .3}" fill="none" stroke="${P.grayD}" stroke-width="1.6"/><path d="M${x + w * .55},${y + hh * .2} l6,4 l-6,4 M${x + 5},${y + hh * .55} h${w - 10} M${x + 5},${y + hh * .7} h${w - 16} M${x + 5},${y + hh * .85} h${w - 12}" stroke="${P.grayD}" stroke-width="1.6" fill="none"/>`));
  h.chess = (x, y, w = 70, hh = 40) => k.R(x, y, w, hh, P.cream, 2) + k.D([...Array(32)].map((_, i) => { const c = i % 8, r = Math.floor(i / 8); return (c + r) % 2 ? `<rect x="${x + c * w / 8}" y="${y + r * hh / 4}" width="${w / 8}" height="${hh / 4}" fill="${P.brownD}"/>` : ""; }).join(""));
  h.pawn = (x, y, c = P.white, s = 1) => k.P(`M${x - 7 * s},${y} h${14 * s} l${-3 * s},${-12 * s} h${-8 * s}Z`, c) + k.C(x, y - 15 * s, 5 * s, c);
  h.counterTop = (x, y, w, c = P.woodL) => k.R(x, y - 80, w, 80, c, 3) + k.R(x - 4, y - 86, w + 8, 8, P.woodLL, 3);
  h.stove = (x, y) => k.R(x - 40, y - 84, 80, 84, P.white, 4) + k.R(x - 44, y - 90, 88, 8, P.grayD, 3) + k.R(x - 28, y - 64, 56, 40, P.grayL, 4) + k.D(`<circle cx="${x - 24}" cy="${y - 76}" r="3" fill="${P.ink}"/><circle cx="${x - 12}" cy="${y - 76}" r="3" fill="${P.ink}"/>`);
  h.paella = (x, y, s = 1) => k.L(`M${x - 62 * s},${y - 4 * s} h${-14 * s} M${x + 62 * s},${y - 4 * s} h${14 * s}`, P.dark, 6 * s) + k.E(x, y, 62 * s, 16 * s, P.dark) + k.E(x, y - 3 * s, 56 * s, 12 * s, P.gold) + k.D([[-34, -4, P.red2], [-14, -9, P.leaf], [6, -2, P.red2], [24, -8, P.orange], [40, -2, P.leaf], [-24, 2, P.orange], [14, 4, P.gold]].map(([dx, dy, c]) => `<ellipse cx="${x + dx * s}" cy="${y + dy * s}" rx="${6 * s}" ry="${3.4 * s}" fill="${c}"/>`).join("") + `<path d="M${x - 4 * s},${y - 4 * s} q${6 * s},${-6 * s} ${12 * s},0 M${x - 40 * s},${y - 2 * s} q${5 * s},${-5 * s} ${10 * s},0" stroke="${P.orange}" stroke-width="${3 * s}" fill="none"/>`);
  h.steam = (x, y, s = 1) => k.line(`M${x - 12 * s},${y} q-6,-8 0,-16 q6,-8 0,-16 M${x + 2 * s},${y - 4 * s} q-6,-8 0,-16 q6,-8 0,-16 M${x + 16 * s},${y} q-6,-8 0,-16 q6,-8 0,-16`, "#ffffffcc", 3);
  h.swim = (x, y, s = 1, o = {}) => k.L(`M${x + 14 * s},${y - 4 * s} q${18 * s},${-34 * s} ${40 * s},${-14 * s}`, o.top || P.red2, 9 * s) + k.C(x + 54 * s, y - 18 * s, 6 * s, o.skin || h.S[2]) + k.head({ x, y: y - 10 * s, r: 18 * s, skin: o.skin || h.S[2], hair: "short", hc: o.hc || P.hair.black, mood: "happy" }) + k.D(`<path d="M${x - 50 * s},${y + 6 * s} q12,-8 24,0 t24,0 t24,0 t24,0 t24,0" stroke="#fff" stroke-width="3" fill="none"/>`) + h.bubbles([[x - 30 * s, y - 4 * s, 4], [x - 40 * s, y - 10 * s, 3], [x + 62 * s, y - 2 * s, 3.4]]);
  h.floatRing = (x, y) => k.E(x, y, 26, 10, P.red2) + k.D(`<ellipse cx="${x}" cy="${y - 1}" rx="12" ry="4" fill="#f0d9a8"/><path d="M${x - 20},${y - 6} l6,10 M${x + 20},${y - 6} l-6,10" stroke="#fff" stroke-width="5"/>`);
  h.crumbs = (x, y) => k.D([[-4, 0], [3, 2], [0, 5], [6, -1]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="1.6" fill="${P.brown}"/>`).join(""));
  h.bigFish = (x, y, s = 1, c = P.teal) => k.P(`M${x - 50 * s},${y} Q${x - 4 * s},${y - 34 * s} ${x + 46 * s},${y - 2 * s} Q${x - 4 * s},${y + 30 * s} ${x - 50 * s},${y}Z`, c) + k.P(`M${x - 46 * s},${y} l${-26 * s},${-22 * s} v${44 * s}Z`, c) + k.D(`<circle cx="${x + 28 * s}" cy="${y - 6 * s}" r="${3.4 * s}" fill="${P.ink}"/><path d="M${x + 14 * s},${y - 14 * s} q${-6 * s},${14 * s} 0,${26 * s}" stroke="#0003" stroke-width="2" fill="none"/><path d="M${x - 20 * s},${y - 6 * s} q4,-4 8,0 M${x - 6 * s},${y + 2 * s} q4,-4 8,0 M${x - 30 * s},${y + 6 * s} q4,-4 8,0" stroke="#fff6" stroke-width="2" fill="none"/>`);
  h.lake = (y = 200) => k.flat(`<path d="M0,${y} C80,${y - 10} 200,${y + 10} 300,${y - 4} V236 H0Z" fill="${P.blue2}"/><path d="M20,${y + 14} q10,-4 20,0 M200,${y + 20} q10,-4 20,0 M120,${y + 26} q10,-4 20,0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>`);
  h.pier = (x, y, w) => k.R(x, y - 8, w, 10, P.woodL, 2) + k.R(x + 10, y, 8, 30, P.wood, 2) + k.R(x + w - 18, y, 8, 30, P.wood, 2);
  h.baby = (x, y, s = 1, o = {}) => k.E(x, y + 20 * s, 22 * s, 18 * s, o.top || P.yellow) + k.head({ x, y, r: 15 * s, skin: o.skin || h.S[0], hair: o.hair || "kid", hc: o.hc || P.hair.brown, mood: o.mood || "happy" });
  h.swaddle = (x, y, s = 1, c = P.blueL) => k.E(x, y, 34 * s, 14 * s, c, -10) + k.head({ x: x - 26 * s, y: y - 6 * s, r: 12 * s, skin: h.S[0], hair: "kid", hc: P.hair.brown, mood: "sleep" });
  h.blob = (x, y, s = 1) => k.D(`<path d="M${x - 12 * s},${y} q${4 * s},${-10 * s} ${8 * s},0 t${8 * s},0 t${8 * s},0" stroke="${P.ink}" stroke-width="2" fill="none"/>`);
  h.rug = (x, y, w, c = P.red) => k.flat(`<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 9}" fill="${c}" opacity=".85"/>`);
  h.shopFront = (x, y, w, hh, c = P.teal) => k.R(x, y - hh, w, hh, c, 2) + k.P(`M${x - 6},${y - hh} h${w + 12} l-8,24 h${-w + 4}Z`, P.white) + k.D([0, 1, 2, 3, 4].map(i => `<path d="M${x - 6 + i * (w + 12) / 5 + 4},${y - hh} l-2,24 h${(w + 12) / 10}" fill="${P.red2}"/>`).join(""));
  h.mug = (x, y, c, s = .6) => k.g(`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`, k.cup(x, y, c));
  return h;
};

export default {
  // ---------- decir ----------
  decir_1: (k) => {
    const h = X(k), P = k.PAL, g = { x: 86, y: 236, s: 1, age: "kid", hair: "pony", hc: h.HC.brown, top: P.pink, bottom: P.blue, mood: "sad", arms: ["down", [94, 182]] };
    return {
      bg: k.bg.kitchen() + h.stove(262, 236) + h.bowl(250, 146, P.red2),
      subj: h.P({ x: 196, y: 236, hair: "bun", hc: h.HC.black, skin: h.S[2], top: P.teal, bottom: P.navy, apron: true, arms: ["hip", "hip"] })
        + h.P(g) + h.say(84, 58, 100, 70, 98, 114, k.plate(84, 74, 70) + k.food.bread(84, 68, .62) + k.line("M126,50 v26 M122,50 v8 M130,50 v8 M122,58 h8", P.grayD, 2.4)),
    };
  },
  decir_2: (k) => {
    const h = X(k), P = k.PAL, d = { x: 100, y: 236, hair: "short", hc: h.HC.black, skin: h.S[1], top: P.orange, bottom: P.blue, beard: true, arms: ["down", "up"] };
    return {
      bg: k.bg.outdoor({ sun: false, trees: false }) + h.cloud(230, 52, .9) + h.cloud(170, 34, .6) + k.tree(266, 214, .7) + h.flowers(20, 246, 3),
      subj: h.P(d) + h.say(86, 46, 100, 66, 104, 88, h.rainCloud(86, 36, .85))
        + h.P({ x: 206, y: 236, age: "kid", hair: "short", hc: h.HC.brown, top: P.gold, bottom: P.navy, arms: ["down", "hold"] }) + h.umbrella(218, 232, .9, P.red2, false),
    };
  },
  // ---------- hablar ----------
  hablar_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall3, window: false }) + k.window(112, 26, 76, 56) + h.counter(214, 236, 86, 70, P.woodL) + h.coffeeMachine(258, 158),
      subj: k.chair(40, 236, P.teal) + k.chair(260, 236, P.teal, true)
        + h.P({ x: 70, y: 236, legs: "sit", hair: "pony", hc: h.HC.brown, top: P.red2, bottom: P.navy, mood: "laugh", arms: ["down", [116, 160]] })
        + h.P({ x: 230, y: 236, legs: "sit", hair: "bun", hc: h.HC.black, skin: h.S[3], top: P.gold, bottom: P.dark, mood: "happy", arms: [[184, 160], "down"] })
        + h.cafeTable(150, 236) + h.mug(130, 162, P.white) + h.mug(170, 162, P.blue2)
        + h.say(70, 52, 70, 44, 76, 92, h.dots(70, 52)) + h.say(232, 46, 70, 44, 228, 88, h.dots(232, 46)),
    };
  },
  hablar_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living() + k.lamp(272, 236),
      subj: k.sofa(70, 236, 160, P.red) + h.P({ x: 150, y: 236, legs: "sit", hair: "bald", hc: h.HC.gray, glasses: true, must: true, top: P.green, bottom: P.brownD, mood: "laugh", arms: ["down", [178, 110]] })
        + h.phone(184, 108, 1, 12) + h.sound(200, 106, 1, 1) + h.say(98, 52, 76, 46, 132, 92, h.dots(98, 52)),
    };
  },
  // ---------- preguntar ----------
  preguntar_1: (k) => {
    const h = X(k), P = k.PAL, t = { x: 96, y: 236, hair: "short", hc: h.HC.blond, top: P.gold, bottom: P.teal, hat: "sun", arms: ["out", "down"] };
    return {
      bg: k.bg.street(),
      subj: h.P(t) + k.R(86, 140, 20, 14, P.dark, 3) + k.D(`<circle cx="96" cy="147" r="4" fill="${P.grayL}"/>`) + h.map(8, 120, 44, 34)
        + h.P({ x: 214, y: 236, hair: "pony", hc: h.HC.black, skin: h.S[3], top: P.red2, bottom: P.navy, arms: ["down", "down"] })
        + h.say(112, 46, 112, 66, 106, 86, h.museum(98, 68, .8) + h.qmark(146, 44, .85)),
    };
  },
  preguntar_2: (k) => {
    const h = X(k), P = k.PAL, g = { x: 86, y: 236, age: "kid", hair: "pony", hc: h.HC.red, top: P.purple, bottom: P.blue, arms: ["down", "point"] };
    return {
      bg: k.bg.room({ window: false, frame: false }) + k.window(150, 34, 110, 86, P.grayL) + h.rain(166, 50, 84) + h.cloud(196, 46, .5, P.gray) + k.plant(30, 236, .7),
      subj: h.P(g) + h.say(80, 58, 96, 66, 88, 112, h.rainCloud(66, 50, .55) + h.qmark(110, 52, .8))
        + h.P({ x: 228, y: 236, hair: "bun", hc: h.HC.brown, top: P.teal, bottom: P.dark, arms: ["down", "hip"] }),
    };
  },
  // ---------- contestar ----------
  contestar_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.classroom() + k.text(115, 96, "3 + 2 = ?", 30, P.white, 700) + k.plant(282, 236, .6),
      subj: h.P({ x: 246, y: 236, hair: "short", hc: h.HC.gray, glasses: true, beard: true, top: P.brownD, bottom: P.dark, arms: ["point", "down"] })
        + h.P({ x: 130, y: 268, s: 1.05, age: "kid", hair: "pony", hc: h.HC.black, skin: h.S[2], top: P.red2, bottom: P.navy, mood: "laugh", arms: ["down", "up"] })
        + h.say(58, 176, 60, 52, 108, 170, k.text(58, 189, "5", 36, P.blue)),
    };
  },
  contestar_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living() + k.lamp(272, 236),
      subj: k.table(176, 180, 70, 36) + h.P({ x: 130, y: 236, hair: "pony", hc: h.HC.blond, top: P.teal, bottom: P.navy, mood: "wow", arms: ["down", [200, 150]] })
        + h.phone(208, 146, 1.1, 20) + h.ringM(210, 146, 1.1) + k.book(216, 180, 26, 10, P.red2),
    };
  },
  // ---------- llamar ----------
  llamar_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: `<rect width="150" height="300" fill="${P.wallBlue}"/><rect x="150" width="150" height="300" fill="${P.wall2}"/><rect y="236" width="300" height="64" fill="${P.floor}"/>` + k.flat(`<rect x="147" width="6" height="300" fill="${P.paper}"/>`) + k.plant(26, 236, .6) + k.frame(230, 150, 50, 36),
      subj: h.P({ x: 74, y: 236, hair: "short", hc: h.HC.black, skin: h.S[2], top: P.blue2, bottom: P.dark, arms: ["down", [100, 112]] }) + h.phone(104, 110, 1, 12)
        + h.P({ x: 224, y: 236, hair: "bun", hc: h.HC.gray, top: P.red2, bottom: P.brownD, glasses: true, arms: [[198, 112], "down"] }) + h.phone(196, 110, 1, -12)
        + k.D(`<path d="M108,86 Q150,30 192,86" stroke="${P.ink}" stroke-width="2.6" stroke-dasharray="5 6" fill="none"/>`) + h.heart(150, 52, .8),
    };
  },
  llamar_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall3, window: false }) + k.frame(200, 40) + k.plant(276, 236, .7) + h.mat(100, 240, 90),
      subj: k.door(56, 236, 86, 160) + h.P({ x: 206, y: 236, hair: "short", hc: h.HC.brown, skin: h.S[1], top: P.green, bottom: P.navy, must: true, arms: [[150, 138], "hold"], mid: h.cookies(218, 160) })
        + h.knock(150, 138),
    };
  },
  // ---------- explicar ----------
  explicar_1: (k) => {
    const h = X(k), P = k.PAL, back = (x, c, hc, hair) => k.R(x - 28, 250, 56, 60, c, 18) + k.head({ x, y: 236, r: 24, hair, hc, face: "back" });
    return {
      bg: k.bg.classroom(),
      subj: h.map(40, 42, 150, 84) + h.P({ x: 244, y: 236, hair: "pony", hc: h.HC.red, glasses: true, top: P.purple, bottom: P.dark, mood: "laugh", arms: [[202, 128], "down"] })
        + k.L("M202,128 L150,82", P.brownD, 3.4) + back(70, P.gold, h.HC.black, "short") + back(150, P.teal, h.HC.blond, "long"),
    };
  },
  explicar_2: (k) => {
    const h = X(k), P = k.PAL;
    // checkerboard seen from above at an angle
    let board = k.P("M96,176 L204,176 L190,150 L110,150Z", P.cream);
    let sq = "";
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) if ((r + c) % 2) {
      const q = (t, v) => [96 + 108 * t + (14 - 28 * t) * v * 1, 176 - 26 * v]; // t across, v depth
      const L = (t, v) => { const x0 = 96 + 14 * v, x1 = 204 - 14 * v; return [x0 + (x1 - x0) * t, 176 - 26 * v]; };
      const a = L(c / 6, r / 3), b = L((c + 1) / 6, r / 3), cc = L((c + 1) / 6, (r + 1) / 3), d = L(c / 6, (r + 1) / 3);
      sq += `<path d="M${a} L${b} L${cc} L${d}Z" fill="${P.brownD}"/>`;
    }
    board += k.D(sq);
    return {
      bg: k.bg.living({ frame: false }) + k.frame(120, 36),
      subj: k.table(88, 176, 124, 40) + board + h.pawn(124, 166, P.white) + h.pawn(170, 160, P.dark) + h.pawn(150, 170, P.red2)
        + h.P({ x: 50, y: 236, hair: "short", hc: h.HC.black, beard: true, skin: h.S[2], top: P.blue, bottom: P.dark, mood: "laugh", arms: ["down", [128, 142]] })
        + h.P({ x: 254, y: 236, age: "kid", hair: "kid", hc: h.HC.black, skin: h.S[2], top: P.red2, bottom: P.blue, arms: [[220, 172], "down"] }) + h.qmark(224, 104, .8),
    };
  },
  // ---------- pensar ----------
  pensar_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wallBlue, window: false }) + h.shelf(14, 150, 60, 86, 3) + k.plant(276, 236, .7),
      subj: h.P({ x: 120, y: 236, legs: "sit", hair: "short", hc: h.HC.brown, glasses: true, top: P.gray, bottom: P.dark, arms: ["down", [130, 140]] })
        + h.desk(70, 236, 160) + h.screen(196, 160) + h.mug(92, 160, P.red)
        + h.think(206, 64, 120, 86, 140, 88, k.dog(208, 100, .34, P.tan, P.brown)),
    };
  },
  pensar_2: (k) => {
    const h = X(k), P = k.PAL;
    const cal = k.R(18, 40, 70, 64, P.white, 3) + k.R(18, 40, 70, 14, P.red2, 3) + k.D([...Array(12)].map((_, i) => `<rect x="${24 + (i % 4) * 15}" y="${60 + Math.floor(i / 4) * 14}" width="10" height="9" fill="${P.grayL}"/>`).join("") + `<circle cx="${29 + 2 * 15}" cy="${78}" r="9" fill="none" stroke="${P.red2}" stroke-width="2.6"/>`);
    return {
      bg: k.bg.bedroom({ frame: false }) + cal + k.bed(170, 236, 130, P.blue2),
      subj: h.P({ x: 86, y: 236, s: 1.1, age: "kid", hair: "kid", hc: h.HC.blond, top: P.green, bottom: P.navy, arms: ["down", [96, 156]] })
        + h.think(196, 80, 128, 100, 112, 112, h.cake(184, 116, 60, 4) + h.gift(236, 116, 26, 22, P.teal)),
    };
  },
  // ---------- creer ----------
  creer_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.blue, floor: P.floor2, window: false }) + h.nightWin(24, 34, 70, 60) + h.xmasTree(250, 236, .9) + k.table(10, 200, 70, 16) + h.cookies(44, 198),
      subj: h.P({ x: 92, y: 236, age: "kid", hair: "kid", hc: h.HC.brown, top: P.blueL, bottom: P.blueL, mood: "wow", arms: ["front", "front"] })
        + h.P({ x: 160, y: 236, age: "kid", hair: "pony", hc: h.HC.black, skin: h.S[2], top: P.rose, bottom: P.rose, mood: "laugh", arms: ["front", "front"] })
        + h.think(160, 62, 110, 80, 126, 104, h.santa(160, 66, 22)),
    };
  },
  creer_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.street(),
      subj: h.shopFront(30, 236, 160, 130, P.teal) + k.R(44, 140, 70, 60, P.grayD, 2) + k.R(124, 140, 52, 96, P.navy, 2)
        + k.line("M140,150 l10,-8 l10,8", P.gold, 1.6) + k.R(122, 150, 56, 20, P.white, 3) + k.text(150, 164, "CERRADO", 8.5, P.red2)
        + h.P({ x: 240, y: 236, hair: "pony", hc: h.HC.brown, skin: h.S[1], top: P.orange, bottom: P.navy, arms: ["down", [250, 136]], mid: h.bag(210, 230, P.tan, true) })
        + h.qmark(268, 84, .9),
    };
  },
  // ---------- saber ----------
  saber_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.beach() + h.floatRing(60, 262) + h.bucket(250, 266, .8),
      subj: h.swim(144, 196, 1.15, { top: h.S[2], skin: h.S[2], hc: h.HC.black }) + h.badge(150, 140, true, 1.1),
    };
  },
  saber_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.kitchen() + k.plant(30, 236, .6),
      subj: h.stove(206, 236) + h.paella(206, 140, .72) + h.steam(204, 126, .9)
        + h.P({ x: 96, y: 236, hair: "bun", hc: h.HC.gray, glasses: true, top: P.purple, bottom: P.dark, apron: true, mood: "laugh", arms: ["down", [170, 136]] })
        + k.L("M170,136 L196,124", P.woodL, 4),
    };
  },
  // ---------- conocer ----------
  conocer_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall, window: false }) + h.bunting(12) + h.balloon(28, 120, P.red2) + h.balloon(272, 110, P.teal) + h.confetti(30, 70, 240, 40),
      subj: h.P({ x: 98, y: 236, hair: "pony", hc: h.HC.red, top: P.gold, bottom: P.navy, dress: true, arms: ["down", [150, 154]] })
        + h.P({ x: 202, y: 236, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.blue2, bottom: P.dark, arms: [[150, 154], "down"] }),
    };
  },
  conocer_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.street(),
      subj: k.L("M46,100 V36", P.dark, 3) + k.P("M46,36 l30,10 l-30,10Z", P.red2)
        + h.P({ x: 86, y: 236, hair: "bun", hc: h.HC.black, skin: h.S[1], top: P.red2, bottom: P.dark, mood: "laugh", arms: [[46, 98], "point"] })
        + h.P({ x: 196, y: 236, s: .85, hair: "short", hc: h.HC.blond, top: P.teal, bottom: P.navy, hat: "sun", arms: ["front", "down"] })
        + h.P({ x: 256, y: 236, s: .85, hair: "pony", hc: h.HC.brown, top: P.purple, bottom: P.blue, arms: ["down", "down"] })
        + k.R(184, 160, 22, 14, P.dark, 3) + k.D(`<circle cx="195" cy="167" r="4" fill="${P.grayL}"/>`),
    };
  },
  // ---------- entender ----------
  entender_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: false }) + k.frame(120, 40),
      subj: h.P({ x: 96, y: 236, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.orange, bottom: P.navy, mood: "sad", arms: [[80, 166], [116, 166]] })
        + h.leaflet(72, 140, 50, 46, -6) + h.qmark(60, 80, .9) + h.qmark(134, 70, .7)
        + h.plank(160, 214, 110, 14, -6) + h.plank(176, 226, 100, 14, 3) + h.plank(150, 180, 16, 56, 12, P.woodL) + h.plank(250, 170, 16, 64, -8, P.woodL)
        + h.screw(196, 240) + h.screw(206, 244) + h.screw(220, 240),
    };
  },
  entender_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.park() + h.flowers(20, 250, 3),
      subj: h.P({ x: 96, y: 236, hair: "bun", hc: h.HC.brown, top: P.red2, bottom: P.navy, mood: "laugh", arms: ["down", [150, 176]] }) + k.L("M150,176 v14", h.S[0], 5)
        + h.say(96, 52, 60, 50, 100, 92, k.L("M96,36 v26", P.teal, 6) + k.P("M84,60 h24 l-12,12Z", P.teal))
        + k.dog(212, 240, .9, P.brown, P.brownD) + h.badge(212, 106, true, 1.1),
    };
  },
  // ---------- recordar ----------
  recordar_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: false }) + k.lamp(272, 236),
      subj: k.sofa(96, 236, 110, P.purple) + h.P({ x: 150, y: 236, legs: "sit", hair: "bald", hc: h.HC.white, glasses: true, top: P.brown, bottom: P.dark, arms: [[130, 162], [170, 162]],
        mid: "", after: h.photo(126, 140, 48, 40, h.couple(150, 176, .42)) })
        + h.think(76, 66, 120, 92, 124, 98, h.couple(76, 104, .95)),
    };
  },
  recordar_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.bedroom({ frame: false, window: false }) + k.window(24, 36) + h.suitcase(258, 236, P.red2, 1) + k.plant(36, 236, .6),
      subj: h.P({ x: 104, y: 236, hair: "pony", hc: h.HC.black, skin: h.S[1], top: P.teal, bottom: P.navy, arms: ["down", [116, 138]] })
        + h.think(206, 80, 116, 112, 128, 100, h.eiffel(206, 124, .72) + h.heart(244, 52, .7)),
    };
  },
  // ---------- olvidar ----------
  olvidar_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.R(0, 70, 170, 170, P.yellow, 0) + k.P("M-10,74 L85,20 L180,74Z", P.red) + k.window(16, 96, 40, 40) + h.mat(108, 240, 70),
      subj: k.door(74, 236, 68, 140, P.blue) + h.P({ x: 214, y: 236, hair: "short", hc: h.HC.brown, skin: h.S[1], top: P.red2, bottom: P.navy, mood: "sad", arms: ["hip", "hip"] })
        + h.think(196, 44, 90, 62, 222, 90, h.key(180, 44, .9) + h.nope(196, 44, 26)),
    };
  },
  olvidar_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.street() + `<rect width="300" height="236" fill="${P.grayD}" opacity=".25"/>` + h.cloud(60, 30, 1) + h.cloud(220, 24, 1.1) + [60, 100, 140, 180, 220].map((y, i) => h.rain(8 + (i % 2) * 7, y, 290)).join(""),
      subj: h.P({ x: 112, y: 236, hair: "short", hc: h.HC.black, skin: h.S[2], top: P.gold, bottom: P.blue, mood: "sad", arms: ["head", "head"] })
        + h.drops(76, 140) + h.drops(140, 170) + h.drops(96, 200)
        + h.think(226, 74, 100, 84, 150, 104, h.umbrella(226, 118, .62, P.red2) + h.nope(226, 78, 34)),
    };
  },
  // ---------- decidir ----------
  decidir_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.store(),
      subj: h.P({ x: 150, y: 236, hair: "bun", hc: h.HC.red, top: P.white, bottom: P.navy, mood: "wow", arms: ["out", "out"] })
        + h.dress(88, 140, P.red2) + h.dress(212, 140, P.blue2) + h.qmark(150, 64, 1),
    };
  },
  decidir_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.tree(30, 210, .6),
      subj: h.signpost(84, 236, (x, y) => h.icon.mountain(x, y, 1), (x, y) => h.icon.beach(x, y, 1))
        + h.P({ x: 230, y: 236, s: .88, hair: "pony", hc: h.HC.blond, top: P.red2, bottom: P.blue, hat: "sun", arms: ["point", "down"] })
        + h.P({ x: 278, y: 236, s: .8, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.teal, bottom: P.navy, arms: ["point", "down"] }),
    };
  },
  // ---------- ayudar ----------
  ayudar_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.street(),
      subj: h.P({ x: 84, y: 236, hair: "bun", hc: h.HC.gray, glasses: true, top: P.purple, bottom: P.dark, dress: true, mood: "laugh", arms: ["down", "hold"] }) + h.cane(100, 236)
        + h.P({ x: 194, y: 236, hair: "short", hc: h.HC.black, skin: h.S[2], top: P.teal, bottom: P.navy, arms: ["down", "down"] })
        + h.bag(164, 228, P.tan, true) + h.bag(224, 228, P.yellow, false) + k.food.apple(224, 182, .3),
    };
  },
  ayudar_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.kitchen(),
      subj: h.P({ x: 100, y: 236, hair: "short", hc: h.HC.brown, beard: true, top: P.blue, bottom: P.dark, apron: true, arms: [[84, 164], [118, 164]] })
        + k.R(20, 176, 170, 60, P.woodL, 3) + k.R(14, 170, 182, 9, P.white, 3) + k.L("M100,170 v-30 h16 v8", P.gray, 6) + h.bubbles([[78, 160, 6], [94, 154, 4], [110, 162, 6], [124, 152, 3], [86, 146, 3]]) + h.plates(164, 166, 3)
        + h.P({ x: 236, y: 236, age: "kid", hair: "kid", hc: h.HC.brown, top: P.red2, bottom: P.blue, mood: "laugh", arms: ["front", "front"] })
        + k.plate(236, 172, 40) + k.R(212, 170, 18, 24, P.teal, 3),
    };
  },
  // ---------- gustar ----------
  gustar_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.park() + h.bench(190, 236, 100),
      subj: h.P({ x: 120, y: 236, s: 1.1, age: "kid", hair: "pony", hc: h.HC.brown, top: P.gold, bottom: P.blue, mood: "laugh", arms: ["down", [164, 168]] })
        + h.cone(168, 174, 1) + h.heart(210, 80, 1.3) + h.heart(240, 110, .8),
    };
  },
  gustar_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: k.dog(130, 240, 1.05, P.tan, P.brown) + k.ball(212, 224, 18, P.red2) + h.heart(196, 110, 1.3) + h.heart(230, 86, .9)
        + k.line("M200,58 q-6,-4 -12,0 M214,60 q4,-6 10,-4", P.ink, 0),
    };
  },
  // ---------- encantar ----------
  encantar_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.lilac, window: false }) + h.bunting(10) + h.balloon(36, 120, P.gold) + h.balloon(266, 120, P.red2),
      subj: h.P({ x: 150, y: 236, hair: "pony", hc: h.HC.black, skin: h.S[3], top: P.red2, bottom: P.navy, dress: true, mood: "laugh", legs: "walk", arms: ["up", "up"] })
        + h.notes(80, 120, 1.1, P.purple) + h.notes(214, 150, 1, P.teal) + h.heart(70, 70, 1.1) + h.heart(232, 76, 1.3) + h.heart(246, 116, .8),
    };
  },
  encantar_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.blueL}"/>` + `<path d="M0,190 C90,170 190,200 300,180 V300 H0Z" fill="${P.white}"/>` + k.tree(270, 190, .5) + [[30, 40], [80, 90], [140, 30], [200, 70], [260, 40], [110, 150], [40, 150]].map(([x, y]) => h.flake(x, y, 1.3)).join(""),
      subj: h.snowman(228, 244, .95)
        + h.P({ x: 70, y: 246, age: "kid", hair: "kid", hc: h.HC.brown, top: P.red2, bottom: P.blue, mood: "laugh", arms: ["up", "up"], hat: "cap" })
        + h.P({ x: 142, y: 246, age: "kid", hair: "pony", hc: h.HC.blond, top: P.teal, bottom: P.navy, mood: "laugh", arms: ["up", "up"] })
        + h.heart(106, 76, 1.2) + h.heart(180, 60, .9),
    };
  },
  // ---------- preferir ----------
  preferir_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.kitchen(),
      subj: h.P({ x: 150, y: 236, legs: "sit", hair: "pony", hc: h.HC.brown, top: P.purple, bottom: P.dark, mood: "laugh", arms: ["down", [190, 146]] })
        + k.table(60, 170, 180, 46) + h.teaCup(198, 150) + h.coffee(96, 168) + h.cross(96, 118, 12) + h.heart(198, 96, 1),
    };
  },
  preferir_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: false }) + k.frame(120, 40),
      subj: h.catBed(80, 236, 90) + h.badge(80, 180, false) + k.cat(206, 222, .95, P.orange) + h.box(206, 240, 96, 52) + h.badge(262, 110, true),
    };
  },
  // ---------- repetir ----------
  repetir_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.store(),
      subj: h.P({ x: 236, y: 236, hair: "short", hc: h.HC.black, skin: h.S[2], top: P.red2, bottom: P.dark, apron: true, mood: "laugh" }) + h.counter(176, 236, 120, 70)
        + h.P({ x: 86, y: 236, hair: "bun", hc: h.HC.blond, top: P.green, bottom: P.navy, mood: "wow", arms: ["down", [112, 112]] })
        + h.say(80, 46, 90, 58, 92, 86, h.repeat(66, 50, 13) + h.qmark(104, 46, .8)) + h.say(234, 54, 64, 40, 232, 86, h.dots(234, 54)),
    };
  },
  repetir_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: false }) + k.window(130, 30, 50, 44),
      subj: h.P({ x: 76, y: 236, hair: "short", hc: h.HC.brown, glasses: true, top: P.blue2, bottom: P.dark, mood: "laugh", arms: ["down", "out"] })
        + h.perch(222, 172) + h.parrot(222, 138, 1)
        + h.say(70, 52, 80, 58, 80, 88, k.food.apple(70, 54, .52)) + h.say(236, 52, 80, 58, 232, 98, k.food.apple(236, 54, .52)),
    };
  },
  // ---------- mentir ----------
  mentir_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.kitchen() + h.counter(0, 236, 90, 80) + h.jar(44, 152, 1, true) + k.E(76, 150, 14, 4, P.cloud),
      subj: h.P({ x: 140, y: 236, age: "kid", hair: "kid", hc: h.HC.red, top: P.gold, bottom: P.blue, arms: ["back", "back"] }) + h.crumbs(140, 152) + h.shake(140, 100)
        + h.say(80, 76, 60, 50, 120, 120, h.icon.cookie(80, 76, 1.2) + h.cross(80, 76, 14))
        + h.P({ x: 242, y: 236, hair: "bun", hc: h.HC.brown, top: P.teal, bottom: P.navy, mood: "angry", arms: ["hip", "hip"] }),
    };
  },
  mentir_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + h.lake(196) + k.tree(270, 196, .6),
      subj: h.P({ x: 130, y: 236, hair: "short", hc: h.HC.gray, beard: true, top: P.green, bottom: P.brownD, hat: "sun", mood: "laugh", arms: ["out", "out"] })
        + h.bucket(220, 236, 1) + k.fish(222, 206, .45, P.orange)
        + h.say(130, 46, 150, 66, 136, 92, h.bigFish(132, 48, .9)),
    };
  },
  // ---------- la idea ----------
  la_idea_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wallBlue }) + h.desk(170, 236, 120) + h.screen(230, 160) + h.sheet(180, 144, 26, 18, "", -8),
      subj: h.P({ x: 120, y: 236, hair: "pony", hc: h.HC.brown, skin: h.S[1], top: P.red2, bottom: P.navy, mood: "laugh", arms: ["hip", "up"] }) + h.bulb(120, 52, 1.3),
    };
  },
  la_idea_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.park() + h.flowers(250, 250, 3),
      subj: h.P({ x: 76, y: 236, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.gold, bottom: P.blue, mood: "laugh", arms: ["down", "up"] }) + h.bulb(70, 62, .85)
        + h.P({ x: 226, y: 236, hair: "pony", hc: h.HC.red, top: P.teal, bottom: P.navy, arms: ["down", "down"] })
        + h.say(176, 56, 104, 70, 106, 108, k.flat(`<path d="M134,84 h82 l-10,-16 h-62Z" fill="${P.red2}"/>`) + k.D(`<path d="M150,68 l-4,16 M166,68 v16 M182,68 l4,16 M140,76 h72" stroke="#fff" stroke-width="2"/>`) + h.basket(176, 78) + k.food.apple(150, 50, .2)),
    };
  },
  // ---------- la pregunta ----------
  la_pregunta_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.classroom() + k.text(88, 92, "A B C", 28, P.white, 700),
      subj: h.P({ x: 74, y: 236, hair: "bun", hc: h.HC.gray, glasses: true, top: P.purple, bottom: P.dark, arms: ["down", "hip"] })
        + h.P({ x: 214, y: 236, hair: "short", hc: h.HC.brown, skin: h.S[1], top: P.teal, bottom: P.navy, arms: ["down", "up"] })
        + h.say(176, 54, 56, 54, 196, 92, k.text(176, 70, "?", 44, P.red2)),
    };
  },
  la_pregunta_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.classroom() + h.clock(166, 74, 22, 10, 50),
      subj: h.desk(150, 236, 130) + h.P({ x: 96, y: 236, age: "kid", s: 1.15, hair: "kid", hc: h.HC.black, top: P.gold, bottom: P.blue, mood: "sad", arms: ["down", [150, 150]] })
        + h.sheet(146, 100, 76, 84, "?", 6, P.red2) + h.drops(56, 100, 1.2) + h.drops(134, 92),
    };
  },
  // ---------- la respuesta ----------
  la_respuesta_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.classroom() + k.text(92, 96, "5 × 2 =", 28, P.white, 700),
      subj: k.text(160, 96, "10", 30, P.gold, 800)
        + h.P({ x: 186, y: 250, age: "kid", s: 1.05, hair: "pony", hc: h.HC.brown, top: P.red2, bottom: P.navy, arms: ["down", [176, 108]] })
        + h.P({ x: 262, y: 236, hair: "short", hc: h.HC.black, glasses: true, top: P.blue, bottom: P.dark, mood: "laugh" }) + h.badge(262, 72, true),
    };
  },
  la_respuesta_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: h.P({ x: 92, y: 236, hair: "short", hc: h.HC.black, skin: h.S[2], top: P.navy, bottom: P.navy, tie: P.red2, arms: ["down", "out"] }) + h.ringBox(160, 146, 1.2)
        + h.P({ x: 222, y: 236, hair: "pony", hc: h.HC.brown, top: P.rose, bottom: P.rose, dress: true, mood: "laugh", arms: ["up", "up"] })
        + h.say(206, 50, 70, 50, 214, 86, h.heart(194, 50, 1) + h.badge(222, 50, true, .8)) + h.heart(150, 96, .8) + h.heart(130, 70, .6),
    };
  },
  // ---------- la palabra ----------
  la_palabra_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living() + h.rug(150, 246, 180),
      subj: h.P({ x: 62, y: 236, hair: "pony", hc: h.HC.blond, top: P.teal, bottom: P.navy, mood: "wow", arms: ["up", "front"] })
        + h.P({ x: 246, y: 236, hair: "short", hc: h.HC.brown, beard: true, top: P.orange, bottom: P.dark, mood: "wow", arms: ["front", "up"] })
        + h.baby(152, 200, 1.5, { top: P.yellow, mood: "laugh" })
        + h.say(152, 92, 104, 52, 152, 160, k.text(152, 102, "¡mamá!", 26, P.red2)),
    };
  },
  la_palabra_2: (k) => {
    const h = X(k), P = k.PAL;
    const book = k.P("M90,170 L150,166 L150,128 L94,131Z", P.white) + k.P("M150,166 L210,170 L206,131 L150,128Z", P.white) + k.R(86, 166, 128, 8, P.red2, 3)
      + k.line("M102,140 h40 M102,150 h40 M102,160 h36 M158,140 h40 M158,160 h36", P.grayL, 3)
      + k.D(`<rect x="156" y="145" width="40" height="10" rx="3" fill="${P.gold}"/>`);
    return {
      bg: k.bg.room({ wall: P.wall3, window: false }) + h.shelf(10, 60, 90, 120, 4) + h.shelf(210, 60, 80, 120, 4),
      subj: h.P({ x: 150, y: 236, s: 1.15, legs: "sit", hair: "short", hc: h.HC.brown, glasses: true, top: P.blue2, bottom: P.dark, mood: "happy", arms: ["down", [210, 156]] })
        + h.desk(60, 236, 180) + book
        + k.L("M210,156 L196,154", P.dark, 5) + k.D(`<circle cx="182" cy="150" r="14" fill="#ffffff55" stroke="${P.dark}" stroke-width="4"/>`),
    };
  },
  // ---------- la verdad ----------
  la_verdad_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: false }) + k.table(200, 170, 90, 46),
      subj: h.P({ x: 100, y: 236, age: "kid", s: 1.05, hair: "kid", hc: h.HC.black, skin: h.S[2], top: P.green, bottom: P.blue, mood: "sad", arms: [[100, 176], "up"] })
        + h.shards(170, 236, P.blue2) + k.ball(52, 222, 14, P.red2)
        + h.P({ x: 236, y: 236, hair: "bun", hc: h.HC.black, skin: h.S[2], top: P.red2, bottom: P.dark, mood: "happy", arms: ["hip", "down"] }) + h.heart(236, 72, 1)
        + h.say(126, 60, 76, 56, 112, 104, k.ball(110, 60, 11, P.red2) + k.P("M136,72 h18 l-4,-26 h-10Z", P.blue2)),
    };
  },
  la_verdad_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + h.lake(196) + h.pier(200, 210, 100),
      subj: h.P({ x: 100, y: 236, hair: "short", hc: h.HC.gray, beard: true, top: P.green, bottom: P.brownD, hat: "sun", mood: "laugh", arms: [[50, 166], [150, 166]] })
        + h.bigFish(100, 170, 1.25)
        + h.P({ x: 240, y: 236, s: .9, hair: "pony", hc: h.HC.brown, top: P.orange, bottom: P.navy, mood: "wow", arms: ["up", "up"] }) + h.badge(240, 70, true, 1.1),
    };
  },
  // ---------- la mentira ----------
  la_mentira_1: (k) => {
    const h = X(k), P = k.PAL, o = { x: 110, y: 236, age: "kid", s: 1.1, skin: P.woodLL, hair: "kid", hc: P.brownD, top: P.red2, bottom: P.gold, arms: ["down", "hip"] };
    const { x, y, r } = h.head(o);
    return {
      bg: k.bg.room({ wall: P.wall3 }) + h.shelf(200, 150, 90, 86, 3) + h.plank(20, 210, 70, 12, -10) + h.plank(30, 222, 60, 12, 4),
      subj: h.P(o) + k.P(`M${x - r * .9},${y - r * .5} Q${x},${y - r * 2.2} ${x + r * .9},${y - r * .5}Z`, P.gold)
        + k.P(`M${x + 2},${y - 2} L${x + 128},${y + 2} L${x + 2},${y + 8}Z`, P.woodLL) + k.E(x + 104, y - 6, 8, 4, P.leaf, -30) + k.L(`M${x + 100},${y + 1} l2,-6`, P.leafD, 2),
    };
  },
  la_mentira_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.R(0, 60, 300, 176, P.wall2, 0) + h.window2(40, 80, 90, 70, P.blueL, true) + h.window2(190, 80, 90, 70, P.blueL),
      subj: k.ball(78, 190, 14, P.red2) + h.P({ x: 100, y: 236, age: "kid", hair: "kid", hc: h.HC.blond, top: P.blue2, bottom: P.navy, arms: ["back", "point"] })
        + k.dog(232, 236, .72, P.gray, P.grayD) + h.qmark(232, 120, .8)
        + h.say(96, 46, 70, 46, 104, 106, k.dog(96, 66, .26, P.gray, P.grayD)),
    };
  },
  // ---------- el idioma ----------
  el_idioma_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: false, wx: 120 }) + k.lamp(272, 236),
      subj: h.P({ x: 84, y: 236, hair: "pony", hc: h.HC.black, skin: h.S[1], top: P.purple, bottom: P.navy, mood: "laugh", arms: ["down", "hold"] })
        + h.say(200, 48, 66, 46, 108, 112, h.esFlag(182, 36)) + h.say(232, 116, 66, 46, 110, 126, h.flag(214, 104, 36, 24, [P.blue, P.white, P.red2], true))
        + h.say(200, 186, 66, 46, 108, 136, h.flag(182, 174, 36, 24, [P.ink, P.red2, P.gold])),
    };
  },
  el_idioma_2: (k) => {
    const h = X(k), P = k.PAL;
    const glyph = (x, y) => k.D(`<path d="M${x},${y} q4,-6 8,0 q-4,4 0,6 M${x + 12},${y - 4} v8 h6 M${x + 22},${y} l4,-5 l4,5 l-4,4Z" stroke="${P.ink}" stroke-width="1.6" fill="none"/>`);
    return {
      bg: k.bg.living() + k.lamp(272, 236),
      subj: k.sofa(70, 236, 160, P.teal) + h.P({ x: 150, y: 236, legs: "sit", hair: "short", hc: h.HC.red, top: P.gold, bottom: P.navy, mood: "sad", arms: [[110, 166], [190, 166]] })
        + k.P("M108,186 L150,180 L150,134 L110,138Z", P.white) + k.P("M150,180 L192,186 L190,138 L150,134Z", P.white)
        + [146, 158, 170].map(y => glyph(114, y) + glyph(156, y)).join("") + h.qmark(110, 72, .9) + h.qmark(192, 64, .7),
    };
  },
  // ---------- el secreto ----------
  el_secreto_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.park() + h.bench(30, 236, 240),
      subj: h.P({ x: 120, y: 236, hair: "pony", hc: h.HC.brown, top: P.red2, bottom: P.navy, arms: ["down", [142, 132]] }) + h.palm(146, 124, h.S[0], .8)
        + h.P({ x: 186, y: 236, hair: "pony", hc: h.HC.black, skin: h.S[3], top: P.gold, bottom: P.blue, mood: "wow", arms: ["down", "down"] })
        + h.say(150, 60, 56, 40, 146, 104, h.heart(140, 60, .7) + k.D(`<circle cx="160" cy="60" r="2.4" fill="${P.ink}"/><circle cx="168" cy="60" r="2.4" fill="${P.ink}"/>`)) + h.sound(156, 116, .6, 1),
    };
  },
  el_secreto_2: (k) => {
    const h = X(k), P = k.PAL, hd = (x, c, hc, hair, skin) => k.head({ x, y: 118, r: 20, skin, hair, hc, mood: "laugh" }) + k.R(x - 3, 126, 6, 18, skin, 3);
    return {
      bg: k.bg.living({ frame: false, window: false }) + h.bunting(14) + h.balloon(40, 84, P.gold) + h.balloon(170, 80, P.teal),
      subj: hd(46, 0, h.HC.black, "short", h.S[2]) + hd(100, 0, h.HC.blond, "pony", h.S[0]) + hd(150, 0, h.HC.brown, "bun", h.S[3]) + k.R(97, 118, 6, 18, h.S[0], 3) + k.sofa(24, 236, 150, P.blue2)
        + k.door(204, 236, 74, 156, P.woodL, .25) + h.P({ x: 248, y: 236, s: .95, hair: "short", hc: h.HC.brown, beard: true, top: P.orange, bottom: P.dark, arms: ["down", "down"] })
        + h.gift(184, 236, 30, 26, P.red2),
    };
  },
  // ---------- seguro ----------
  seguro_1: (k) => {
    const h = X(k), P = k.PAL, jar = (x, y) => k.P(`M${x - 18},${y + 20} l-4,-50 h44 l-4,50Z`, P.white) + k.R(x - 20, y - 42, 40, 14, P.grayL, 5) + k.D(`<circle cx="${x - 6}" cy="${y - 35}" r="2" fill="${P.ink}"/><circle cx="${x + 6}" cy="${y - 35}" r="2" fill="${P.ink}"/>`);
    return {
      bg: k.bg.kitchen() + h.counter(220, 236, 80, 80) + h.bowl(258, 150, P.blue2),
      subj: h.P({ x: 150, y: 236, hair: "short", hc: h.HC.brown, skin: h.S[1], top: P.teal, bottom: P.navy, apron: true, mood: "wow", arms: ["out", "out"] })
        + jar(88, 160) + jar(212, 160) + h.qmark(150, 64, 1),
    };
  },
  seguro_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.bedroom() + k.bed(170, 236, 130, P.lilac),
      subj: h.P({ x: 120, y: 236, hair: "pony", hc: h.HC.brown, skin: h.S[1], top: P.rose, bottom: P.navy, mood: "happy", arms: [[96, 166], [146, 166]] })
        + h.swaddle(124, 164, 1.1, P.blueL) + h.heart(170, 80, 1) + h.heart(190, 104, .7),
    };
  },
  // ---------- interesante ----------
  interesante_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living() + k.lamp(272, 236),
      subj: k.sofa(70, 236, 160, P.red) + h.P({ x: 150, y: 236, legs: "sit", hair: "bun", hc: h.HC.red, glasses: true, top: P.gold, bottom: P.navy, mood: "wow", arms: [[126, 170], [174, 170]] })
        + k.R(122, 140, 56, 50, P.navy, 3) + k.C(150, 164, 12, P.orange) + k.E(150, 164, 22, 5, P.gold, -15) + k.D(`<circle cx="130" cy="150" r="1.6" fill="#fff"/><circle cx="170" cy="180" r="1.6" fill="#fff"/>`)
        + h.star(106, 84, 9) + h.star(196, 76, 11) + h.star(214, 112, 7),
    };
  },
  interesante_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall3, window: false }) + k.frame(20, 40, 50, 40) + k.frame(236, 40, 50, 40),
      subj: k.R(70, 226, 160, 12, P.grayL, 2) + h.dino(146, 226, 1) + h.P({ x: 50, y: 250, age: "kid", hair: "pony", hc: h.HC.black, top: P.teal, bottom: P.navy, mood: "wow", arms: ["down", "point"] })
        + h.P({ x: 256, y: 250, age: "kid", hair: "kid", hc: h.HC.blond, top: P.red2, bottom: P.blue, mood: "wow", arms: ["up", "down"] }),
    };
  },
  // ---------- quizás ----------
  quizas_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ sun: false }) + k.C(80, 64, 26, P.sun) + h.rainCloud(214, 60, 1.1),
      subj: h.P({ x: 150, y: 236, hair: "pony", hc: h.HC.blond, top: P.green, bottom: P.navy, mood: "happy", arms: ["out", "out"] }) + h.umbrella(212, 186, .7, P.purple, false) + h.qmark(150, 70, 1),
    };
  },
  quizas_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.bedroom({ frame: false, window: false }) + k.window(30, 30),
      subj: k.bed(120, 236, 170, P.blue2) + k.D(`<rect x="130" y="222" width="150" height="12" fill="${P.ink}" opacity=".35"/>`)
        + h.P({ x: 62, y: 236, hair: "short", hc: h.HC.black, skin: h.S[2], top: P.orange, bottom: P.dark, arms: ["down", [74, 138]] })
        + h.think(192, 72, 110, 80, 92, 98, k.cat(178, 104, .5, P.orange) + h.qmark(222, 70, .8)),
    };
  },
  // ---------- le ----------
  le_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living(),
      subj: h.P({ x: 100, y: 236, age: "kid", hair: "pony", hc: h.HC.brown, top: P.gold, bottom: P.blue, mood: "laugh", arms: ["down", [148, 176]] })
        + h.P({ x: 216, y: 236, hair: "bun", hc: h.HC.brown, top: P.teal, bottom: P.navy, mood: "laugh", arms: [[170, 172], "down"] })
        + h.gift(158, 196, 40, 30, P.red2, P.gold) + h.heart(158, 70, 1.2),
    };
  },
  le_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.kitchen(),
      subj: h.P({ x: 230, y: 236, hair: "short", hc: h.HC.brown, top: P.purple, bottom: P.dark, arms: [[178, 156], "down"] })
        + h.jug(166, 160, -45) + h.pour(146, 150, 140, 220) + h.drops(126, 200) + h.bowlDog(140, 236) + k.dog(64, 236, .65, P.tan, P.brown),
    };
  },
  // ---------- ¡oye! ----------
  oye_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.street(),
      subj: h.P({ x: 70, y: 236, hair: "short", hc: h.HC.black, skin: h.S[2], top: P.green, bottom: P.navy, mood: "wow", arms: ["mouth", "point"] }) + h.sound(108, 112, 1.1)
        + k.L("M150,214 q12,-20 24,0", P.redD, 3) + k.P("M140,236 l6,-24 h32 l6,24Z", P.red2)
        + h.P({ x: 246, y: 236, hair: "pony", hc: h.HC.brown, top: P.purple, bottom: P.dark, dress: true, face: "back", legs: "walk", arms: ["down", "down"] }),
    };
  },
  oye_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: h.P({ x: 76, y: 236, age: "kid", hair: "kid", hc: h.HC.red, top: P.red2, bottom: P.blue, mood: "wow", arms: ["mouth", "hold"] }) + k.ball(92, 186, 16, P.gold) + h.sound(108, 136, 1)
        + h.bench(170, 236, 110) + h.P({ x: 226, y: 236, age: "kid", legs: "sit", hair: "pony", hc: h.HC.black, skin: h.S[3], top: P.teal, bottom: P.navy, arms: ["down", "down"] }),

    };
  },
  // ---------- ¿cómo se dice? ----------
  como_se_dice_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: false }) + h.rug(220, 246, 120),
      subj: h.P({ x: 86, y: 236, hair: "pony", hc: h.HC.blond, top: P.blue2, bottom: P.navy, arms: ["down", "point"] }) + k.cat(220, 240, 1, P.orange)
        + h.say(150, 48, 180, 56, 100, 96, k.text(100, 58, "gato", 24, P.ink) + k.text(140, 58, "=", 22, P.grayD) + h.ukFlag(156, 38) + k.text(214, 60, "?", 28, P.red2)),
    };
  },
  como_se_dice_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.street() + h.shopFront(150, 236, 150, 150, P.gold),
      subj: h.counter(170, 236, 120, 60) + h.P({ x: 240, y: 196, s: .8, hair: "short", hc: h.HC.black, skin: h.S[3], top: P.green, bottom: P.dark, apron: true, mood: "happy" })
        + k.R(170, 166, 120, 10, P.woodLL, 3) + k.food.apple(196, 160, .3) + k.food.apple(216, 160, .3, P.leaf) + h.basket(268, 168)
        + h.P({ x: 84, y: 236, hair: "short", hc: h.HC.blond, top: P.red2, bottom: P.teal, hat: "sun", arms: ["up", "down"] }) + h.pineapple(124, 108, 1)
        + h.say(80, 40, 96, 50, 88, 82, h.esFlag(46, 28) + k.text(110, 51, "?", 30, P.red2)),
    };
  },
  // ---------- estar de acuerdo ----------
  estar_de_acuerdo_1: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall3 }) + k.R(110, 40, 80, 60, P.white, 3) + k.D(`<rect x="124" y="70" width="12" height="22" fill="${P.teal}"/><rect x="144" y="60" width="12" height="32" fill="${P.blue2}"/><rect x="164" y="50" width="12" height="42" fill="${P.red2}"/>`),
      subj: h.P({ x: 90, y: 236, hair: "bun", hc: h.HC.black, skin: h.S[2], top: P.red2, bottom: P.navy, mood: "laugh", arms: ["down", [128, 150]] }) + h.thumb(128, 146, h.S[2], 1.1) + h.nod(54, 104)
        + h.P({ x: 210, y: 236, hair: "short", hc: h.HC.brown, top: P.blue, bottom: P.dark, tie: P.gold, mood: "laugh", arms: [[172, 150], "down"] }) + h.thumb(172, 146, h.S[0], 1.1) + h.nod(246, 104)
        + h.badge(150, 192, true, 1.1),
    };
  },
  estar_de_acuerdo_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.living(),
      subj: h.P({ x: 86, y: 236, hair: "pony", hc: h.HC.brown, top: P.teal, bottom: P.navy, mood: "angry", arms: ["hip", "point"] })
        + h.P({ x: 214, y: 236, hair: "short", hc: h.HC.black, beard: true, skin: h.S[2], top: P.orange, bottom: P.dark, mood: "angry", arms: ["point", "hip"] })
        + h.say(70, 52, 76, 54, 82, 92, h.icon.beach(70, 54, 1.3)) + h.say(230, 52, 76, 54, 218, 92, h.icon.mountain(230, 54, 1.3)) + h.badge(150, 64, false, 1),
    };
  },
  // ---------- en voz alta ----------
  en_voz_alta_1: (k) => {
    const h = X(k), P = k.PAL, castle = (x, y) => k.R(x - 22, y - 16, 44, 28, P.grayL, 2) + k.R(x - 26, y - 30, 14, 42, P.gray, 2) + k.R(x + 12, y - 30, 14, 42, P.gray, 2) + k.P(`M${x - 28},${y - 30} l9,-12 l9,12Z M${x + 10},${y - 30} l9,-12 l9,12Z`, P.red2) + k.R(x - 6, y - 2, 12, 14, P.brownD, 5);
    return {
      bg: k.bg.bedroom({ frame: false }) + k.lamp(26, 236),
      subj: k.bed(130, 236, 160, P.purple) + k.head({ x: 166, y: 146, r: 17, hair: "kid", hc: h.HC.blond, mood: "happy" }) + k.R(170, 154, 116, 34, P.purple, 12)
        + h.P({ x: 86, y: 236, legs: "sit", hair: "bun", hc: h.HC.brown, skin: h.S[1], top: P.teal, bottom: P.navy, mood: "laugh", arms: [[74, 162], [100, 162]] })
        + k.R(66, 146, 42, 30, P.red2, 3) + h.sound(112, 118, 1)
        + h.say(156, 60, 90, 64, 112, 104, castle(156, 66)),
    };
  },
  en_voz_alta_2: (k) => {
    const h = X(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall3, window: false }) + h.shelf(10, 24, 280, 100, 3) + k.plant(276, 236, .6),
      subj: h.P({ x: 96, y: 236, age: "kid", s: 1.1, hair: "kid", hc: h.HC.brown, top: P.gold, bottom: P.blue, mood: "laugh", arms: ["mouth", "down"] }) + h.sound(124, 132, 1.8, 1, P.red2) + h.badge(146, 70, false, 1.1)
        + h.P({ x: 222, y: 236, hair: "bun", hc: h.HC.gray, glasses: true, top: P.purple, bottom: P.dark, mood: "angry", arms: ["down", [228, 134]] }) + k.R(219, 121, 6, 16, h.S[0], 3),
    };
  },
};
