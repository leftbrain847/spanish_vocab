// Scenes for the "escuela_trabajo" group (school and work). Helpers first, then one scene per sentence.
// Conventions: a green chalkboard means school; a blue-grey wall with a filing cabinet means an office;
// grades show as big numbers (10 = good, 3 = bad); seated people sit behind a desk drawn in front of them.

const H = (k) => {
  const P = k.PAL, h = {}, r1 = (v) => Math.round(v * 10) / 10;
  const CHALK = "#f4f7fa", BOARD = "#3f6b55";

  // ---------- people extras ----------
  h.hp = (o) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return { x: o.x, y: o.y, u, hy: o.y - 124 * u, r: (o.age === "kid" ? 25 : 22) * u }; };
  h.hat = (o, type) => {
    const { x, hy, r } = h.hp(o);
    if (type === "chef") return k.C(x - r * .55, hy - r * 1.45, r * .5, P.white) + k.C(x + r * .55, hy - r * 1.45, r * .5, P.white) + k.C(x, hy - r * 1.7, r * .6, P.white) + k.R(x - r * .8, hy - r * 1.35, r * 1.6, r * .7, P.white, 3) + k.line(`M${x - r * .7},${hy - r * .85} H${x + r * .7}`, P.grayL, 1.6);
    if (type === "police") return k.P(`M${x - r * 1.02},${hy - r * .45} Q${x - r * 1.1},${hy - r * 1.45} ${x},${hy - r * 1.42} Q${x + r * 1.2},${hy - r * 1.45} ${x + r * 1.02},${hy - r * .45}Z`, P.navy) + k.E(x, hy - r * .45, r * 1.15, r * .2, P.ink) + k.C(x, hy - r * .9, r * .2, P.gold);
    if (type === "fire") return k.P(`M${x - r * 1.08},${hy - r * .3} A${r * 1.08},${r * 1.1} 0 0 1 ${x + r * 1.08},${hy - r * .3}Z`, P.red2) + k.E(x, hy - r * .3, r * 1.4, r * .22, P.redD) + k.C(x, hy - r * .82, r * .24, P.gold);
    if (type === "grad") return k.R(x - r * .8, hy - r * 1.08, r * 1.6, r * .45, P.ink, 3) + k.P(`M${x - r * 1.45},${hy - r * 1.08} L${x},${hy - r * 1.55} L${x + r * 1.45},${hy - r * 1.08} L${x},${hy - r * .7}Z`, P.ink) + k.L(`M${x},${hy - r * 1.1} L${x + r * 1.15},${hy - r * .95} V${hy - r * .4}`, P.gold, 2.2) + k.C(x + r * 1.15, hy - r * .35, r * .12, P.gold);
    if (type === "baker") return k.R(x - r * .85, hy - r * 1.5, r * 1.7, r * .8, P.white, r * .3) + k.line(`M${x - r * .4},${hy - r * 1.4} v${r * .6} M${x + r * .4},${hy - r * 1.4} v${r * .6}`, P.grayL, 1.6);
    return "";
  };
  // details drawn on the torso: lab coat + stethoscope, tie, badge, apron, lanyard, backpack straps
  h.coat = (o, steth = true) => {
    const { x, y, u } = h.hp(o);
    return k.line(`M${x - 9 * u},${y - 100 * u} L${x - 2 * u},${y - 72 * u} M${x + 9 * u},${y - 100 * u} L${x + 2 * u},${y - 72 * u} M${x},${y - 72 * u} V${y - 46 * u}`, P.grayL, 2) + k.line(`M${x + 8 * u},${y - 60 * u} h${10 * u}`, P.grayD, 2)
      + (steth ? k.L(`M${x - 13 * u},${y - 99 * u} Q${x - 16 * u},${y - 74 * u} ${x - 6 * u},${y - 68 * u} M${x + 13 * u},${y - 99 * u} Q${x + 16 * u},${y - 80 * u} ${x + 10 * u},${y - 74 * u}`, P.dark, 2.6 * u) + k.C(x - 5 * u, y - 66 * u, 4.5 * u, P.gray) : "");
  };
  h.tie = (o, c = P.red2) => { const { x, y, u } = h.hp(o); return k.P(`M${x - 3.5 * u},${y - 99 * u} h${7 * u} l${3 * u},${26 * u} l${-6.5 * u},${7 * u} l${-6.5 * u},${-7 * u}Z`, c) + k.D(`<path d="M${x - 10 * u},${y - 100 * u} L${x - 3 * u},${y - 88 * u} M${x + 10 * u},${y - 100 * u} L${x + 3 * u},${y - 88 * u}" stroke="${P.white}" stroke-width="${3 * u}"/>`); };
  h.badge = (o) => { const { x, y, u } = h.hp(o); return k.P(star(x + 11 * u, y - 82 * u, 6 * u, 2.6 * u), P.gold); };
  h.apron = (o, c = P.white) => { const { x, y, u } = h.hp(o); return k.P(`M${x - 13 * u},${y - 94 * u} h${26 * u} v${10 * u} l${6 * u},${48 * u} h${-38 * u} l${6 * u},${-48 * u}Z`, c) + k.line(`M${x - 8 * u},${y - 68 * u} h${16 * u} v${12 * u} h${-16 * u}Z`, P.grayL, 1.6); };
  h.lanyard = (o, c = P.teal) => { const { x, y, u } = h.hp(o); return k.line(`M${x - 8 * u},${y - 100 * u} L${x},${y - 80 * u} L${x + 8 * u},${y - 100 * u}`, c, 2) + k.R(x - 6 * u, y - 80 * u, 12 * u, 15 * u, P.white, 2) + k.D(`<rect x="${x - 4 * u}" y="${y - 77 * u}" width="${8 * u}" height="${5 * u}" fill="${P.blue2}"/>`); };
  h.straps = (o, c = P.blue) => { const { x, y, u } = h.hp(o); return k.L(`M${x - 15 * u},${y - 99 * u} Q${x - 19 * u},${y - 76 * u} ${x - 15 * u},${y - 54 * u} M${x + 15 * u},${y - 99 * u} Q${x + 19 * u},${y - 76 * u} ${x + 15 * u},${y - 54 * u}`, c, 5 * u); };
  h.stripes = (o) => { const { x, y, u } = h.hp(o); return k.D(`<path d="M${x - 23 * u},${y - 62 * u} h${46 * u}" stroke="${P.gold}" stroke-width="${5 * u}"/><path d="M${x - 15 * u},${y - 20 * u} h${12 * u} M${x + 3 * u},${y - 20 * u} h${12 * u}" stroke="${P.gold}" stroke-width="${4 * u}"/>`); };
  h.headset = (o) => { const { x, hy, r } = h.hp(o); return k.L(`M${x - r * 1.02},${hy} A${r * 1.05},${r * 1.1} 0 0 1 ${x + r * 1.02},${hy}`, P.dark, 3) + k.E(x - r * 1.02, hy + r * .1, r * .2, r * .32, P.dark) + k.E(x + r * 1.02, hy + r * .1, r * .2, r * .32, P.dark) + k.line(`M${x - r * 1.02},${hy + r * .3} Q${x - r * .9},${hy + r * .85} ${x - r * .35},${hy + r * .75}`, P.dark, 2) + k.D(`<circle cx="${x - r * .35}" cy="${hy + r * .75}" r="${r * .1}" fill="${P.dark}"/>`); };
  const star = (cx, cy, R, rr) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? rr : R; d += `${i ? "L" : "M"}${r1(cx + Math.cos(a) * q)},${r1(cy + Math.sin(a) * q)} `; } return d + "Z"; };
  h.star = (x, y, R, c = P.gold) => k.P(star(x, y, R, R * .45), c);
  h.drop = (x, y, s = 1) => k.D(`<path d="M${x},${y} q${-5 * s},${8 * s} 0,${11 * s} q${5 * s},${-3 * s} 0,${-11 * s}Z" fill="${P.blue2}"/>`);
  h.heart = (x, y, s = 1, c = P.red2) => k.P(`M${x},${y + 8 * s} C${x - 14 * s},${y - 2 * s} ${x - 8 * s},${y - 14 * s} ${x},${y - 6 * s} C${x + 8 * s},${y - 14 * s} ${x + 14 * s},${y - 2 * s} ${x},${y + 8 * s}Z`, c);
  h.check = (x, y, s = 1, c = P.green) => k.line(`M${x - 8 * s},${y} l${6 * s},${7 * s} l${12 * s},${-14 * s}`, c, 3.4 * s);
  h.cross = (x, y, s = 1, c = P.red2) => k.line(`M${x - 6 * s},${y - 6 * s} l${12 * s},${12 * s} M${x + 6 * s},${y - 6 * s} l${-12 * s},${12 * s}`, c, 3.2 * s);
  h.bubble = (x, y, w, hh, txt, tx, ty, size = 17) => k.P(`M${x + w * .35},${y + hh - 2} L${tx},${ty} L${x + w * .6},${y + hh - 2}Z`, P.white) + k.R(x, y, w, hh, P.white, hh / 2.4) + k.text(x + w / 2, y + hh / 2 + size * .36, txt, size, P.ink);
  h.motion = (x, y, n = 3, len = 22, gap = 9) => k.line([...Array(n)].map((_, i) => `M${x},${y + i * gap} h${-len + i * 4}`).join(" "), P.white, 3);
  h.confetti = (pts) => k.D(pts.map(([x, y, c, a], i) => `<rect x="${x}" y="${y}" width="7" height="4" fill="${c}" transform="rotate(${a ?? i * 37} ${x} ${y})"/>`).join(""));
  // close-up hand coming in from the bottom edge, sleeve colour c
  h.hand = (x, y, fromX, fromY, c = P.blue2, skin = P.skin[0]) => k.L(`M${fromX},${fromY} L${x},${y}`, c, 30) + k.C(x, y, 17, skin);

  // ---------- school things ----------
  // pencil from its eraser end (x,y) at angle a (degrees, 0 = pointing right)
  h.pencil = (x, y, len, a, c = P.gold, w = 10) => k.g(`rotate(${a} ${x} ${y})`, k.R(x, y - w / 2, w * .9, w, P.rose, 2) + k.R(x + w * .8, y - w / 2, w * .5, w, P.grayL, 1) + k.R(x + w * 1.25, y - w / 2, len - w * 3.2, w, c, 1)
    + k.P(`M${x + len - w * 2},${y - w / 2} L${x + len},${y} L${x + len - w * 2},${y + w / 2}Z`, P.woodLL) + k.D(`<path d="M${x + len - w * .7},${y - w * .18} L${x + len},${y} L${x + len - w * .7},${y + w * .18}Z" fill="${c === P.gold ? P.ink : c}"/><path d="M${x + w * 1.3},${y} h${len - w * 3.4}" stroke="#0002" stroke-width="${w * .25}"/>`));
  h.pen = (x, y, len, a, c = P.blue, w = 9) => k.g(`rotate(${a} ${x} ${y})`, k.R(x, y - w / 2, len * .78, w, c, w / 2) + k.R(x + len * .1, y - w * .7, len * .3, w * .3, c, 2) + k.P(`M${x + len * .76},${y - w / 2} L${x + len},${y} L${x + len * .76},${y + w / 2}Z`, P.grayL) + k.D(`<path d="M${x + len * .3},${y} h${len * .4}" stroke="#fff6" stroke-width="2"/>`));
  h.paper = (x, y, w, hh, o = {}) => {
    let d = "";
    const top = o.title ? 26 : 12;
    if (o.lines !== false) for (let ly = y + top + 4; ly < y + hh - 8; ly += o.gap || 11) d += `<path d="M${x + 8},${ly} H${x + w - 8 - ((ly * 7) % 18)}" stroke="${o.lc || P.grayL}" stroke-width="2.2" stroke-linecap="round"/>`;
    const body = k.R(x, y, w, hh, o.c || P.white, 2) + k.D(d) + (o.title ? k.text(x + w / 2, y + 18, o.title, o.ts || 12, P.ink) : "");
    return o.rot ? k.g(`rotate(${o.rot} ${x + w / 2} ${y + hh / 2})`, body) : body;
  };
  // open spiral notebook, flat, centred at x, top y
  h.noteOpen = (x, y, w, hh, o = {}) => {
    let d = "";
    for (const sx of [x - w / 2 + 8, x + 8]) for (let ly = y + 12; ly < y + hh - 6; ly += o.gap || 9) d += `<path d="M${sx},${ly} h${w / 2 - 18}" stroke="${P.blueL}" stroke-width="1.6"/>`;
    for (let ry = y + 6; ry < y + hh - 4; ry += 9) d += `<ellipse cx="${x}" cy="${ry}" rx="4" ry="2.2" fill="none" stroke="${P.grayD}" stroke-width="1.6"/>`;
    return k.R(x - w / 2 - 3, y - 3, w + 6, hh + 6, o.c || P.red2, 4) + k.R(x - w / 2, y, w / 2 - 1, hh, P.white, 2) + k.R(x + 1, y, w / 2 - 1, hh, P.white, 2) + k.D(d);
  };
  h.noteClosed = (x, y, w, hh, c = P.teal) => k.R(x, y, w, hh, c, 3) + k.R(x + w * .2, y + hh * .2, w * .6, hh * .22, P.white, 2) + k.D([...Array(Math.floor(hh / 9))].map((_, i) => `<circle cx="${x + 5}" cy="${y + 6 + i * 9}" r="2.4" fill="none" stroke="${P.grayL}" stroke-width="1.6"/>`).join(""));
  // open book seen from the front/above: pages curve up at the spine
  h.bookOpen = (x, y, w, hh, c = P.blue, o = {}) => {
    const L = x - w / 2, R = x + w / 2;
    let g = k.P(`M${L - 4},${y + 6} Q${x - w / 4},${y + 2} ${x},${y + 10} Q${x + w / 4},${y + 2} ${R + 4},${y + 6} V${y + hh + 6} Q${x + w / 4},${y + hh + 2} ${x},${y + hh + 10} Q${x - w / 4},${y + hh + 2} ${L - 4},${y + hh + 6}Z`, c);
    g += k.P(`M${L},${y} Q${x - w / 4},${y - 5} ${x - 1},${y + 4} V${y + hh + 4} Q${x - w / 4},${y + hh - 2} ${L},${y + hh}Z`, P.paper) + k.P(`M${R},${y} Q${x + w / 4},${y - 5} ${x + 1},${y + 4} V${y + hh + 4} Q${x + w / 4},${y + hh - 2} ${R},${y + hh}Z`, P.paper);
    if (o.lines !== false) { let d = ""; for (let ly = y + (o.top || 10); ly < y + hh - (o.bottom || 8); ly += o.gap || 9) d += `<path d="M${L + 8},${ly} H${x - 8} M${x + 8},${ly} H${R - 8 - (ly % 14)}" stroke="${P.grayL}" stroke-width="2" stroke-linecap="round"/>`; g += k.D(d); }
    return g + k.line(`M${x},${y + 4} V${y + hh + 4}`, "#0002", 2);
  };
  h.spines = (x, y, w, hh, seed = 0) => { // a row of book spines standing on y
    const cols = [P.red2, P.blue, P.gold, P.teal, P.purple, P.orange, P.green, P.pink, P.navy, P.brown]; let g = "", cx = x, i = seed;
    while (cx < x + w - 10) { const bw = 10 + ((i * 7) % 9), bh = hh - ((i * 13) % 16); if (cx + bw > x + w) break; g += k.R(cx, y - bh, bw, bh, cols[i % cols.length], 2) + k.D(`<path d="M${cx + 2},${y - bh + 8} h${bw - 4} M${cx + 2},${y - 10} h${bw - 4}" stroke="#fff8" stroke-width="2"/>`); cx += bw + 2; i++; }
    return g;
  };
  h.shelf = (x, y, w, hh, rows = 4, seed = 0) => { let g = k.R(x, y, w, hh, P.wood, 4) + k.R(x + 8, y + 8, w - 16, hh - 16, P.brownD, 2); const rh = (hh - 16) / rows; for (let i = 0; i < rows; i++) { const by = y + 8 + (i + 1) * rh; g += h.spines(x + 12, by - 4, w - 24, rh - 12, seed + i * 5) + k.R(x + 4, by - 4, w - 8, 6, P.woodL, 2); } return g; };
  h.backpack = (x, y, s = 1, c = P.blue2, open = false) => {
    let g = k.L(`M${x - 16 * s},${y - 78 * s} Q${x},${y - 98 * s} ${x + 16 * s},${y - 78 * s}`, P.dark, 5 * s) + k.R(x - 32 * s, y - 80 * s, 64 * s, 80 * s, c, 18 * s);
    g += open ? k.E(x, y - 78 * s, 26 * s, 6 * s, P.ink) : k.P(`M${x - 32 * s},${y - 56 * s} Q${x - 32 * s},${y - 82 * s} ${x},${y - 82 * s} Q${x + 32 * s},${y - 82 * s} ${x + 32 * s},${y - 56 * s}Z`, P.blue);
    return g + k.R(x - 22 * s, y - 38 * s, 44 * s, 30 * s, P.blue, 8 * s) + k.D(`<path d="M${x - 18 * s},${y - 32 * s} h${36 * s}" stroke="${P.gold}" stroke-width="${2.4 * s}"/><circle cx="${x}" cy="${y - 32 * s}" r="${2.6 * s}" fill="${P.gold}"/>`);
  };
  h.eraser = (x, y, s = 1, c = P.rose) => k.P(`M${x - 30 * s},${y - 20 * s} L${x - 18 * s},${y - 32 * s} H${x + 38 * s} L${x + 26 * s},${y - 20 * s}Z`, "#fbc8d5") + k.P(`M${x + 26 * s},${y - 20 * s} L${x + 38 * s},${y - 32 * s} V${y - 12 * s} L${x + 26 * s},${y}Z`, P.pink) + k.R(x - 30 * s, y - 20 * s, 56 * s, 20 * s, c, 2) + k.R(x - 2 * s, y - 20 * s, 28 * s, 20 * s, P.blue2, 2);
  h.ruler = (x, y, len, a = 0, nums = false) => {
    let d = ""; const n = Math.floor(len / 8);
    for (let i = 0; i <= n; i++) d += `<path d="M${x + 6 + i * (len - 12) / n},${y} v${i % 5 ? 6 : 11}" stroke="${P.ink}" stroke-width="1.4"/>`;
    let g = k.R(x, y, len, 26, P.gold, 3) + k.D(d);
    if (nums) [0, 10, 20, 30].forEach((v, i) => g += k.text(x + 6 + i * (len - 12) / 3, y + 23, String(v), 9, P.ink, 700));
    return a ? k.g(`rotate(${a} ${x} ${y})`, g) : g;
  };
  h.board = (x, y, w, hh, inner = "") => k.R(x, y, w, hh, P.woodL, 4) + k.R(x + 6, y + 6, w - 12, hh - 12, BOARD, 2) + inner + k.R(x + 10, y + hh - 2, w - 20, 6, P.wood, 2) + k.R(x + w - 40, y + hh - 6, 16, 5, CHALK, 2);
  h.chalk = (x, y, s, size = 18) => k.text(x, y, s, size, CHALK, 700);
  h.chalkLine = (d, w = 3) => k.D(`<path d="${d}" fill="none" stroke="${CHALK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
  // school desk seen from the front: top surface, front edge, metal legs
  h.desk = (x, top, w, c = P.woodLL) => k.R(x + 8, top + 22, 8, 236 - top - 22, P.grayD, 2) + k.R(x + w - 16, top + 22, 8, 236 - top - 22, P.grayD, 2) + k.P(`M${x + 8},${top} H${x + w - 8} L${x + w},${top + 20} H${x}Z`, c) + k.R(x, top + 18, w, 8, P.woodL, 2);
  h.officeDesk = (x, top, w) => k.R(x + 6, top + 22, w * .32, 236 - top - 22, P.grayL, 2) + k.D(`<path d="M${x + 12},${top + 50} h${w * .32 - 12} M${x + 12},${top + 80} h${w * .32 - 12}" stroke="${P.gray}" stroke-width="2"/>`) + k.R(x + w - 14, top + 22, 8, 236 - top - 22, P.grayD, 2) + k.P(`M${x + 6},${top} H${x + w - 6} L${x + w},${top + 18} H${x}Z`, P.paper) + k.R(x, top + 16, w, 8, P.gray, 2);
  h.officeChair = (x, y, c = P.dark) => k.R(x - 26, y - 110, 52, 62, c, 14) + k.R(x - 4, y - 50, 8, 34, P.grayD, 2) + k.R(x - 30, y - 56, 60, 12, c, 5) + k.L(`M${x - 24},${y - 2} L${x},${y - 14} L${x + 24},${y - 2}`, P.grayD, 5);
  h.monitor = (x, y, w = 50, on = true) => k.R(x - 4, y - 14, 8, 14, P.grayD, 2) + k.R(x - 14, y - 4, 28, 5, P.grayD, 2) + k.R(x - w / 2, y - 14 - w * .7, w, w * .7, P.dark, 4) + k.R(x - w / 2 + 4, y - 10 - w * .7, w - 8, w * .7 - 8, on ? P.blueL : "#26304f", 2)
    + (on ? k.D(`<path d="M${x - w / 2 + 9},${y - w * .7 + 2} h${w * .5} M${x - w / 2 + 9},${y - w * .7 + 10} h${w * .35} M${x - w / 2 + 9},${y - w * .7 + 18} h${w * .45}" stroke="${P.blue}" stroke-width="2.5"/>`) : "");
  h.laptop = (x, y, w, screen = "") => k.R(x - w / 2, y - w * .62, w, w * .62, P.grayD, 5) + k.R(x - w / 2 + 5, y - w * .62 + 5, w - 10, w * .62 - 10, P.blueL, 2) + screen + k.P(`M${x - w / 2 - 8},${y} H${x + w / 2 + 8} L${x + w / 2 + 2},${y + 8} H${x - w / 2 - 2}Z`, P.gray);
  h.mug = (x, y, c = P.red) => k.L(`M${x + 9},${y - 16} q8,0 7,7 q-1,6 -8,5`, c, 4) + k.R(x - 10, y - 22, 20, 22, c, 4);
  h.plantPot = (x, y, s = 1) => k.plant(x, y, s);
  h.lamp = (x, y, c = P.gold) => k.E(x, y - 3, 16, 5, P.dark) + k.L(`M${x},${y - 4} L${x - 10},${y - 40} L${x + 10},${y - 64}`, P.dark, 4) + k.P(`M${x - 4},${y - 70} l30,12 l-10,16 Z`, c);
  h.clock = (x, y, r, hh, mm = 0) => {
    let d = "";
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, q = i % 3 === 0; d += `<path d="M${r1(x + Math.sin(a) * r * .86)},${r1(y - Math.cos(a) * r * .86)} L${r1(x + Math.sin(a) * r * (q ? .68 : .77))},${r1(y - Math.cos(a) * r * (q ? .68 : .77))}" stroke="${P.dark}" stroke-width="${q ? 3 : 1.6}" stroke-linecap="round"/>`; }
    const ha = ((hh % 12) + mm / 60) * Math.PI / 6, ma = mm * Math.PI / 30;
    d += `<path d="M${x},${y} L${r1(x + Math.sin(ha) * r * .5)},${r1(y - Math.cos(ha) * r * .5)}" stroke="${P.ink}" stroke-width="${r * .13}" stroke-linecap="round"/><path d="M${x},${y} L${r1(x + Math.sin(ma) * r * .75)},${r1(y - Math.cos(ma) * r * .75)}" stroke="${P.ink}" stroke-width="${r * .08}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r * .1}" fill="${P.red2}"/>`;
    return k.C(x, y, r + 4, P.wood) + k.C(x, y, r, P.paper) + k.D(d);
  };
  h.calendar = (x, y, w, hh, o = {}) => {
    const hd = 26, cw = (w - 12) / 7, rows = 4, ch = (hh - hd - 12) / rows; let d = "";
    for (let i = 0; i < rows * 7; i++) { const cx = x + 6 + (i % 7) * cw, cy = y + hd + 6 + Math.floor(i / 7) * ch; d += `<rect x="${cx + 1}" y="${cy + 1}" width="${cw - 2}" height="${ch - 2}" fill="${P.cream}"/>`; if (o.nums) d += `<text x="${cx + cw / 2}" y="${cy + ch * .66}" font-size="${ch * .42}" text-anchor="middle" fill="${P.grayD}" font-family="-apple-system,Helvetica,Arial,sans-serif">${i + 1}</text>`; if (o.ticks && o.ticks.includes(i)) d += `<path d="M${cx + cw * .22},${cy + ch * .5} l${cw * .2},${ch * .25} l${cw * .4},${-ch * .5}" fill="none" stroke="${P.green}" stroke-width="3" stroke-linecap="round"/>`; }
    let g = k.R(x, y, w, hh, P.white, 4) + k.R(x, y, w, hd, o.col || P.red2, 4) + k.D(d) + k.C(x + w * .25, y + 2, 4, P.dark) + k.C(x + w * .75, y + 2, 4, P.dark);
    if (o.head) g += k.text(x + w / 2, y + 19, o.head, 15, P.white);
    if (o.ring !== undefined) { const i = o.ring, cx = x + 6 + (i % 7) * cw + cw / 2, cy = y + hd + 6 + Math.floor(i / 7) * ch + ch / 2; g += k.D(`<ellipse cx="${cx}" cy="${cy}" rx="${cw * .62}" ry="${ch * .62}" fill="none" stroke="${P.red2}" stroke-width="3.4"/>`); }
    return g;
  };
  h.clipboard = (x, y, w = 40, hh = 52) => k.R(x - w / 2, y, w, hh, P.wood, 3) + k.R(x - w / 2 + 4, y + 6, w - 8, hh - 10, P.white, 1) + k.R(x - 9, y - 3, 18, 8, P.grayD, 2) + k.D([0, 1, 2, 3].map(i => `<path d="M${x - w / 2 + 9},${y + 16 + i * 8} h${w - 22}" stroke="${P.grayL}" stroke-width="2"/>`).join(""));
  h.easel = (x, y, art = "") => k.L(`M${x - 34},${y} L${x},${y - 140} L${x + 34},${y} M${x},${y - 140} V${y}`, P.wood, 6) + k.R(x - 40, y - 132, 80, 70, P.white, 2) + art + k.R(x - 44, y - 64, 88, 7, P.woodL, 2);
  h.puzzle = (x, y, cols, rows, cell, colsFn, gapless = true) => {
    let g = "";
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const px = x + i * cell, py = y + j * cell, c = colsFn(i, j);
      g += k.R(px, py, cell - (gapless ? 0 : 3), cell - (gapless ? 0 : 3), c, 2);
      if (i < cols - 1) g += k.C(px + cell, py + cell / 2, cell * .16, c);
      if (j < rows - 1) g += k.C(px + cell / 2, py + cell, cell * .16, c);
    }
    return g;
  };
  h.piece = (x, y, s, c, a = 0) => k.g(`rotate(${a} ${x} ${y})`, k.R(x - s / 2, y - s / 2, s, s, c, 2) + k.C(x + s / 2, y, s * .2, c) + k.C(x, y - s / 2, s * .2, c));
  h.bulb = (x, y, s = 1) => k.line(`M${x - 26 * s},${y - 4 * s} h${-9 * s} M${x + 26 * s},${y - 4 * s} h${9 * s} M${x},${y - 30 * s} v${-9 * s} M${x - 19 * s},${y - 22 * s} l${-7 * s},${-7 * s} M${x + 19 * s},${y - 22 * s} l${7 * s},${-7 * s}`, P.gold, 3) + k.C(x, y - 4 * s, 17 * s, "#fff2a8") + k.R(x - 8 * s, y + 10 * s, 16 * s, 12 * s, P.gray, 3) + k.line(`M${x - 5 * s},${y - 2 * s} q${5 * s},${-8 * s} ${10 * s},0`, P.orange, 2);
  // ---------- work things ----------
  h.coin = (x, y, r = 9) => k.C(x, y, r, P.gold) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .68}" fill="none" stroke="#d9a520" stroke-width="1.6"/>`);
  h.coinStack = (x, y, n, w = 30) => [...Array(n)].map((_, i) => k.E(x, y - i * 7, w / 2, 5, i % 2 ? P.gold : "#e8b830")).join("") + k.E(x, y - (n - 1) * 7 - 2, w / 2, 5, P.gold);
  h.bill = (x, y, w = 50, a = 0) => k.g(`rotate(${a} ${x} ${y})`, k.R(x - w / 2, y - w * .25, w, w * .5, "#8fc29a", 3) + k.D(`<rect x="${x - w / 2 + 3}" y="${y - w * .25 + 3}" width="${w - 6}" height="${w * .5 - 6}" fill="none" stroke="#5f9a6c" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${w * .14}" fill="#5f9a6c"/>`) + k.text(x, y + w * .07, "€", w * .2, "#e6f2e8"));
  h.moneyBag = (x, y, s = 1) => k.P(`M${x - 10 * s},${y - 62 * s} Q${x - 46 * s},${y - 34 * s} ${x - 38 * s},${y - 6 * s} Q${x - 34 * s},${y} ${x},${y} Q${x + 34 * s},${y} ${x + 38 * s},${y - 6 * s} Q${x + 46 * s},${y - 34 * s} ${x + 10 * s},${y - 62 * s}Z`, P.tan) + k.P(`M${x - 14 * s},${y - 62 * s} l${-6 * s},${-12 * s} h${40 * s} l${-6 * s},${12 * s}Z`, P.tan) + k.L(`M${x - 13 * s},${y - 62 * s} h${26 * s}`, P.brownD, 3 * s) + k.text(x, y - 18 * s, "€", 28 * s, P.brownD);
  h.wallet = (x, y, w = 64, empty = true) => k.R(x - w / 2, y, w, w * .55, P.brown, 4) + k.R(x - w / 2 + 5, y + 5, w - 10, w * .55 - 10, P.brownD, 3) + k.R(x - w / 2, y - w * .2, w, w * .22, P.brown, 4) + (empty ? "" : h.bill(x, y + 4, w * .7));
  h.piggy = (x, y, s = 1) => k.E(x - 22 * s, y - 6 * s, 7 * s, 10 * s, P.pink) + k.E(x + 18 * s, y - 6 * s, 7 * s, 10 * s, P.pink) + k.E(x, y - 34 * s, 46 * s, 32 * s, P.rose) + k.P(`M${x - 22 * s},${y - 60 * s} l${-4 * s},${-16 * s} l${14 * s},${8 * s}Z`, P.pink) + k.E(x - 48 * s, y - 34 * s, 10 * s, 12 * s, P.pink)
    + k.D(`<circle cx="${x - 51 * s}" cy="${y - 36 * s}" r="${1.8 * s}" fill="${P.redD}"/><circle cx="${x - 45 * s}" cy="${y - 36 * s}" r="${1.8 * s}" fill="${P.redD}"/><circle cx="${x - 30 * s}" cy="${y - 46 * s}" r="${2.8 * s}" fill="${P.ink}"/><rect x="${x - 6 * s}" y="${y - 66 * s}" width="${22 * s}" height="${4 * s}" rx="2" fill="${P.redD}"/><path d="M${x + 46 * s},${y - 38 * s} q${10 * s},${-4 * s} ${6 * s},${6 * s} q${-4 * s},${6 * s} ${4 * s},${4 * s}" stroke="${P.pink}" stroke-width="${3 * s}" fill="none"/>`);
  h.stove = (x, y, w = 110) => k.R(x, y - 76, w, 76, P.grayL, 4) + k.R(x + 10, y - 56, w - 20, 44, P.gray, 4) + k.R(x + 18, y - 48, w - 36, 22, P.dark, 3) + k.R(x - 2, y - 80, w + 4, 8, P.grayD, 3) + k.D([0, 1, 2, 3].map(i => `<circle cx="${x + 14 + i * (w - 28) / 3}" cy="${y - 64}" r="3.4" fill="${P.dark}"/>`).join(""));
  h.pot = (x, y, w = 70, c = P.grayD, steam = true) => k.R(x - w / 2 - 10, y - w * .5, 12, 7, c, 3) + k.R(x + w / 2 - 2, y - w * .5, 12, 7, c, 3) + k.R(x - w / 2, y - w * .62, w, w * .62, c, 6) + k.E(x, y - w * .62, w / 2 + 2, 6, P.dark) + (steam ? k.line(`M${x - 14},${y - w * .7} q-7,-10 0,-20 q7,-10 0,-20 M${x + 8},${y - w * .7} q-7,-10 0,-20 q7,-10 0,-20`, "#ffffffcc", 3.4) : "");
  h.pizza = (x, y, rx = 50) => k.E(x, y, rx, rx * .3, "#d9a066") + k.E(x, y - 1, rx * .86, rx * .24, P.red) + k.D(`<ellipse cx="${x}" cy="${y - 1}" rx="${rx * .7}" ry="${rx * .19}" fill="#f4d35e" opacity=".8"/>` + [[-.4, -.05], [.1, .08], [.45, -.06], [-.1, -.12], [-.55, .07], [.3, .12]].map(([a, b]) => `<ellipse cx="${x + a * rx}" cy="${y + b * rx}" rx="${rx * .09}" ry="${rx * .04}" fill="${P.redD}"/>`).join("") + [[-.25, .02], [.25, -.12], [.55, .05]].map(([a, b]) => `<ellipse cx="${x + a * rx}" cy="${y + b * rx}" rx="${rx * .05}" ry="${rx * .025}" fill="${P.leafD}"/>`).join(""));
  h.school = (x, y, w = 140, hh = 120, sign = true) => {
    let g = k.R(x + w - 8, y - hh - 70, 4, 70, P.grayD, 1) + k.P(`M${x + w - 4},${y - hh - 68} h26 l-6,8 l6,8 h-26Z`, P.gold);
    g += k.R(x, y - hh, w, hh, P.red, 3) + k.P(`M${x - 10},${y - hh + 2} L${x + w / 2},${y - hh - 42} L${x + w + 10},${y - hh + 2}Z`, P.redD);
    g += h.clock(x + w / 2, y - hh - 12, 11, 9, 0);
    for (const [wx, wy] of [[x + 12, y - hh + 18], [x + w - 42, y - hh + 18], [x + 12, y - 62], [x + w - 42, y - 62]]) g += k.R(wx, wy, 30, 26, P.paper, 2) + k.D(`<rect x="${wx + 3}" y="${wy + 3}" width="24" height="20" fill="${P.blueL}"/><path d="M${wx + 15},${wy + 3} v20" stroke="${P.paper}" stroke-width="2.4"/>`);
    g += k.R(x + w / 2 - 17, y - 50, 34, 50, P.wood, 3) + k.D(`<path d="M${x + w / 2},${y - 50} V${y}" stroke="${P.brownD}" stroke-width="2"/>`);
    if (sign) g += k.R(x + w / 2 - 36, y - hh + 52 - 12, 72, 18, P.paper, 3) + k.text(x + w / 2, y - hh + 52 + 1, "ESCUELA", 11.5, P.redD);
    return g;
  };
  h.uni = (x, y, w = 220, hh = 130) => {
    let g = k.R(x - 8, y - 14, w + 16, 14, P.grayL, 2) + k.R(x, y - 24, w, 12, P.grayL, 2) + k.R(x + 6, y - hh, w - 12, hh - 22, P.cream, 2);
    for (let i = 0; i < 6; i++) g += k.R(x + 14 + i * (w - 40) / 5, y - hh + 8, 12, hh - 32, P.white, 2);
    g += k.R(x - 4, y - hh - 8, w + 8, 12, P.grayL, 2) + k.P(`M${x - 6},${y - hh - 8} L${x + w / 2},${y - hh - 46} L${x + w + 6},${y - hh - 8}Z`, P.wall3) + k.D(`<circle cx="${x + w / 2}" cy="${y - hh - 24}" r="8" fill="${P.gold}"/>`);
    return g;
  };
  h.house = (x, y, w = 110, hh = 90, c = P.yellow) => k.R(x, y - hh, w, hh, c, 2) + k.P(`M${x - 10},${y - hh + 2} L${x + w / 2},${y - hh - 44} L${x + w + 10},${y - hh + 2}Z`, P.brown) + k.R(x + w * .58, y - 48, 28, 48, P.wood, 2) + k.R(x + 12, y - hh + 18, 32, 28, P.paper, 2) + k.D(`<rect x="${x + 15}" y="${y - hh + 21}" width="26" height="22" fill="${P.dark}"/>`);
  h.flame = (x, y, s = 1) => k.P(`M${x},${y} C${x - 26 * s},${y} ${x - 24 * s},${y - 30 * s} ${x - 10 * s},${y - 44 * s} C${x - 8 * s},${y - 30 * s} ${x - 2 * s},${y - 28 * s} ${x},${y - 34 * s} C${x + 2 * s},${y - 46 * s} ${x + 8 * s},${y - 54 * s} ${x + 6 * s},${y - 66 * s} C${x + 26 * s},${y - 44 * s} ${x + 26 * s},${y} ${x},${y}Z`, P.orange) + k.P(`M${x},${y} C${x - 12 * s},${y} ${x - 12 * s},${y - 16 * s} ${x - 4 * s},${y - 26 * s} C${x},${y - 18 * s} ${x + 4 * s},${y - 22 * s} ${x + 5 * s},${y - 30 * s} C${x + 14 * s},${y - 18 * s} ${x + 12 * s},${y} ${x},${y}Z`, P.gold);
  h.truck = (x, y, w = 250) => {
    let g = k.R(x + 60, y - 92, w - 64, 70, P.red2, 6) + k.P(`M${x},${y - 22} V${y - 76} Q${x},${y - 94} ${x + 18},${y - 96} H${x + 66} V${y - 22}Z`, P.red2);
    g += k.R(x + 10, y - 86, 46, 30, P.blueL, 4) + k.R(x + 76, y - 80, 60, 40, P.grayL, 4) + k.D([0, 1, 2].map(i => `<circle cx="${x + 92 + i * 14}" cy="${y - 60}" r="5" fill="none" stroke="${P.grayD}" stroke-width="3"/>`).join(""));
    g += k.R(x + 146, y - 82, w - 156, 50, P.redD, 4) + k.D([0, 1, 2].map(i => `<path d="M${x + 150},${y - 72 + i * 16} h${w - 164}" stroke="${P.gold}" stroke-width="3"/>`).join(""));
    g += k.L(`M${x + 70},${y - 104} H${x + w - 6}`, P.grayL, 6) + k.L(`M${x + 70},${y - 112} H${x + w - 6}`, P.grayL, 6) + k.line([...Array(9)].map((_, i) => `M${x + 80 + i * (w - 90) / 8},${y - 112} v8`).join(" "), P.grayD, 3);
    g += k.R(x + 22, y - 104, 22, 10, P.blue2, 3) + k.R(x, y - 34, w + 4, 12, P.grayD, 4);
    g += [x + 36, x + w - 60, x + w - 22].map(cx => k.C(cx, y - 16, 16, P.dark) + k.D(`<circle cx="${cx}" cy="${y - 16}" r="6" fill="${P.grayL}"/>`)).join("");
    return g;
  };
  h.guitar = (x, y, s = 1, a = -35) => k.g(`rotate(${a} ${x} ${y})`, k.R(x + 22 * s, y - 6 * s, 90 * s, 12 * s, P.brownD, 3) + k.R(x + 108 * s, y - 10 * s, 22 * s, 20 * s, P.brownD, 4) + k.C(x - 20 * s, y, 28 * s, P.orange) + k.C(x + 16 * s, y, 21 * s, P.orange) + k.D(`<circle cx="${x + 4 * s}" cy="${y}" r="${8 * s}" fill="${P.brownD}"/><path d="M${x - 38 * s},${y - 6 * s} v${12 * s}" stroke="${P.brownD}" stroke-width="${4 * s}"/><path d="M${x - 36 * s},${y - 3 * s} H${x + 124 * s} M${x - 36 * s},${y + 3 * s} H${x + 124 * s}" stroke="${P.paper}" stroke-width="1"/>`));
  h.note = (x, y, s = 1, c = P.ink) => k.D(`<ellipse cx="${x}" cy="${y}" rx="${6 * s}" ry="${4.5 * s}" fill="${c}" transform="rotate(-20 ${x} ${y})"/><path d="M${x + 5 * s},${y - 2 * s} v${-22 * s} q${8 * s},${4 * s} ${10 * s},${12 * s}" stroke="${c}" stroke-width="${2.4 * s}" fill="none"/>`);
  h.tortoise = (x, y, s = 1) => k.E(x - 34 * s, y - 6 * s, 9 * s, 7 * s, P.leafD) + k.E(x + 26 * s, y - 6 * s, 9 * s, 7 * s, P.leafD) + k.E(x + 52 * s, y - 26 * s, 16 * s, 13 * s, "#8bb07a") + k.P(`M${x - 50 * s},${y - 12 * s} Q${x - 46 * s},${y - 70 * s} ${x},${y - 72 * s} Q${x + 46 * s},${y - 70 * s} ${x + 48 * s},${y - 12 * s}Z`, P.leaf)
    + k.D(`<path d="M${x - 24 * s},${y - 14 * s} L${x - 14 * s},${y - 44 * s} H${x + 14 * s} L${x + 24 * s},${y - 14 * s} M${x - 14 * s},${y - 44 * s} L${x - 26 * s},${y - 58 * s} M${x + 14 * s},${y - 44 * s} L${x + 26 * s},${y - 58 * s}" stroke="${P.leafD}" stroke-width="${3 * s}" fill="none"/><circle cx="${x + 58 * s}" cy="${y - 30 * s}" r="${2.6 * s}" fill="${P.ink}"/><path d="M${x + 54 * s},${y - 20 * s} q${5 * s},${3 * s} ${10 * s},0" stroke="${P.ink}" stroke-width="${1.8 * s}" fill="none"/>`) + k.R(x - 52 * s, y - 16 * s, 102 * s, 8 * s, P.leafD, 4 * s);
  h.rabbit = (x, y, s = 1, c = P.cloud) => k.E(x - 8 * s, y - 64 * s, 6 * s, 20 * s, c, -30) + k.E(x + 6 * s, y - 66 * s, 6 * s, 20 * s, c, -10) + k.E(x - 28 * s, y - 20 * s, 10 * s, 6 * s, c) + k.E(x + 20 * s, y - 6 * s, 14 * s, 6 * s, c) + k.E(x - 4 * s, y - 22 * s, 30 * s, 18 * s, c, -15) + k.C(x + 16 * s, y - 40 * s, 14 * s, c) + k.C(x - 34 * s, y - 26 * s, 7 * s, P.white) + k.D(`<circle cx="${x + 21 * s}" cy="${y - 43 * s}" r="${2.2 * s}" fill="${P.ink}"/><circle cx="${x + 29 * s}" cy="${y - 38 * s}" r="${2 * s}" fill="${P.pink}"/>`);
  h.bee = (x, y, s = 1) => k.E(x - 3 * s, y - 9 * s, 7 * s, 9 * s, "#ffffffcc", -20) + k.E(x + 5 * s, y - 9 * s, 7 * s, 9 * s, "#ffffffcc", 20) + k.E(x, y, 13 * s, 9 * s, P.gold) + k.D(`<path d="M${x - 4 * s},${y - 8 * s} v${16 * s} M${x + 3 * s},${y - 8.5 * s} v${17 * s}" stroke="${P.ink}" stroke-width="${3 * s}"/><circle cx="${x + 9 * s}" cy="${y - 2 * s}" r="${1.5 * s}" fill="${P.ink}"/>`);
  h.hive = (x, y, s = 1) => [0, 1, 2, 3].map(i => k.E(x, y - 14 * s - i * 18 * s, (34 - Math.abs(i - 1.2) * 7) * s, 12 * s, i % 2 ? P.gold : P.yellow)).join("") + k.E(x, y - 30 * s, 8 * s, 6 * s, P.brownD);
  h.flower = (x, y, c = P.pink, s = 1) => k.L(`M${x},${y} V${y - 40 * s}`, P.leafD, 4 * s) + [0, 72, 144, 216, 288].map(a => k.E(x + Math.cos(a * Math.PI / 180) * 9 * s, y - 40 * s + Math.sin(a * Math.PI / 180) * 9 * s, 7 * s, 7 * s, c)).join("") + k.C(x, y - 40 * s, 6 * s, P.gold);
  h.crib = (x, y, w = 120) => { let g = k.R(x, y - 90, 10, 90, P.woodL, 3) + k.R(x + w - 10, y - 90, 10, 90, P.woodL, 3) + k.R(x + 6, y - 44, w - 12, 18, P.white, 6); return g; };
  h.cribBars = (x, y, w = 120) => k.R(x, y - 80, w, 8, P.woodL, 3) + k.R(x, y - 30, w, 8, P.woodL, 3) + [...Array(7)].map((_, i) => k.R(x + 14 + i * (w - 28) / 6 - 2, y - 76, 5, 48, P.woodLL, 2)).join("");
  h.cake = (x, y, s = 1) => k.E(x, y, 46 * s, 8 * s, P.white) + k.R(x - 36 * s, y - 34 * s, 72 * s, 32 * s, P.rose, 6) + k.R(x - 36 * s, y - 38 * s, 72 * s, 10 * s, P.white, 5) + [-18, 0, 18].map(dx => k.R(x + dx * s - 2.5 * s, y - 56 * s, 5 * s, 18 * s, P.blue2, 1) + k.E(x + dx * s, y - 62 * s, 3.4 * s, 5.4 * s, P.gold)).join("") + k.D(`<path d="M${x - 30 * s},${y - 18 * s} q${10 * s},${6 * s} ${20 * s},0 t${20 * s},0 t${20 * s},0" stroke="${P.white}" stroke-width="${3 * s}" fill="none"/>`);
  h.goal = (x, y, w = 130, hh = 80) => { let d = ""; for (let i = 1; i < 8; i++) d += `<path d="M${x + i * w / 8},${y - hh} v${hh}" stroke="#fff9" stroke-width="1.4"/>`; for (let j = 1; j < 5; j++) d += `<path d="M${x},${y - hh + j * hh / 5} h${w}" stroke="#fff9" stroke-width="1.4"/>`; return k.D(d) + k.L(`M${x},${y} V${y - hh} H${x + w} V${y}`, P.white, 6); };
  h.cone = (x, y, s = 1) => k.P(`M${x - 10 * s},${y} L${x - 3 * s},${y - 26 * s} h${6 * s} L${x + 10 * s},${y}Z`, P.orange) + k.R(x - 13 * s, y - 3, 26 * s, 5, P.orange, 2) + k.D(`<path d="M${x - 6 * s},${y - 12 * s} h${12 * s}" stroke="#fff" stroke-width="${3 * s}"/>`);
  h.tent = (x, y, w = 110, c = P.orange) => k.P(`M${x - w / 2},${y} L${x},${y - w * .8} L${x + w / 2},${y}Z`, c) + k.P(`M${x - w * .14},${y} L${x},${y - w * .52} L${x + w * .14},${y}Z`, P.brownD);
  h.campfire = (x, y, s = 1) => k.L(`M${x - 20 * s},${y} L${x + 20 * s},${y - 8 * s} M${x + 20 * s},${y} L${x - 20 * s},${y - 8 * s}`, P.wood, 7 * s) + h.flame(x, y - 6 * s, .55 * s);
  h.box = (x, y, w, hh) => k.R(x, y - hh, w, hh, P.tan, 2) + k.D(`<path d="M${x + w / 2},${y - hh} v${hh * .35} M${x},${y - hh * .62} h${w}" stroke="#c8925a" stroke-width="3"/>`) + k.R(x + w / 2 - 6, y - hh, 12, hh * .35, P.cream, 1);
  h.tray = (x, y, food = "apple") => k.R(x - 32, y - 6, 64, 8, P.grayL, 3) + k.plate(x - 8, y - 8, 40) + (food === "apple" ? k.food.apple(x + 20, y - 20, .32) : k.food.banana(x + 18, y - 10, .4));
  h.oven = (x, y, w = 100, hh = 130) => k.P(`M${x},${y} V${y - hh * .6} Q${x},${y - hh} ${x + w / 2},${y - hh} Q${x + w},${y - hh} ${x + w},${y - hh * .6} V${y}Z`, P.red) + k.D([0, 1, 2, 3, 4].map(i => `<path d="M${x},${y - 10 - i * 22} h${w}" stroke="${P.redD}" stroke-width="1.6" opacity=".6"/>`).join("")) + k.P(`M${x + w * .2},${y - 30} V${y - hh * .45} Q${x + w * .2},${y - hh * .7} ${x + w / 2},${y - hh * .7} Q${x + w * .8},${y - hh * .7} ${x + w * .8},${y - hh * .45} V${y - 30}Z`, P.ink) + h.flame(x + w / 2, y - 32, .55) + k.R(x - 4, y - 32, w + 8, 10, P.grayD, 2);
  h.car = (x, y, c = P.blue2, s = 1) => k.car(x, y, c, s);
  h.lplate = (x, y) => k.R(x - 9, y - 9, 18, 18, P.white, 2) + k.text(x, y + 6, "L", 15, P.red2);
  h.sofaBack = (x, y, w = 220, c = P.blue2) => k.sofa(x, y, w, c);
  h.speech = (x, y, w, hh, txt, size) => h.bubble(x, y, w, hh, txt, x + w / 2, y + hh + 12, size);
  h.scribble = (x, y, w, c = P.ink, sw = 2.6) => k.line(`M${x},${y} q6,-10 10,0 q4,10 8,-4 q3,-8 8,2 q6,10 9,-6 q4,-6 9,4 q4,8 8,-2 q4,-6 ${w - 52},2`, c, sw);
  h.mapWorld = (x, y, w, hh) => k.R(x, y, w, hh, P.woodL, 3) + k.R(x + 5, y + 5, w - 10, hh - 10, P.blueL, 2)
    + k.P(`M${x + w * .1},${y + hh * .25} q${w * .1},${-hh * .12} ${w * .22},${-hh * .02} q${w * .02},${hh * .22} ${-w * .08},${hh * .3} q${-w * .02},${hh * .2} ${-w * .05},${hh * .3} q${-w * .08},${-hh * .25} ${-w * .09},${-hh * .58}Z`, P.green)
    + k.P(`M${x + w * .45},${y + hh * .2} q${w * .08},${-hh * .08} ${w * .14},0 q${-w * .02},${hh * .14} ${w * .02},${hh * .24} q${w * .02},${hh * .24} ${-w * .06},${hh * .36} q${-w * .1},${-hh * .2} ${-w * .1},${-hh * .6}Z`, P.yellow)
    + k.P(`M${x + w * .62},${y + hh * .18} q${w * .2},${-hh * .08} ${w * .3},${hh * .1} q${-w * .02},${hh * .2} ${-w * .12},${hh * .26} q${-w * .1},${-hh * .02} ${-w * .18},${-hh * .36}Z`, P.orange)
    + k.P(`M${x + w * .78},${y + hh * .66} q${w * .08},${-hh * .04} ${w * .12},${hh * .06} q${-w * .02},${hh * .1} ${-w * .1},${hh * .08}Z`, P.red);

  // ---------- backgrounds ----------
  h.cls = (o = {}) => {
    let g = `<rect width="300" height="300" fill="${PAL_wall(o)}"/>` + k.flat(`<rect y="236" width="300" height="64" fill="${P.floor}"/><rect y="228" width="300" height="8" fill="${P.paper}" opacity=".8"/>`);
    if (o.board !== false) { const [bx, by, bw, bh] = o.board || [26, 30, 170, 90]; g += h.board(bx, by, bw, bh, o.chalk || ""); }
    if (o.window !== false) g += k.window(o.wx ?? 222, o.wy ?? 36, 58, 62);
    if (o.alpha) g += k.flat([..."ABCDEFG"].map((c, i) => `<rect x="${8 + i * 42}" y="6" width="34" height="18" rx="3" fill="${[P.red, P.gold, P.teal, P.blue2, P.orange, P.pink, P.leaf][i]}"/><text x="${25 + i * 42}" y="20" font-size="13" font-weight="800" text-anchor="middle" fill="#fff" font-family="-apple-system,Helvetica,Arial,sans-serif">${c}</text>`).join(""));
    return g;
  };
  const PAL_wall = (o) => o.wall || P.wall3;
  h.office = (o = {}) => {
    let g = `<rect width="300" height="300" fill="${o.wall || P.wallBlue}"/>` + k.flat(`<rect y="236" width="300" height="64" fill="${P.grayL}"/><rect y="230" width="300" height="6" fill="${P.white}" opacity=".7"/>`);
    if (o.window !== false) { const wx = o.wx ?? 190, wy = o.wy ?? 28, ww = o.ww ?? 90, wh = o.wh ?? 70, night = o.night; g += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="3" fill="${P.white}"/>` + `<rect x="${wx + 5}" y="${wy + 5}" width="${ww - 10}" height="${wh - 10}" fill="${night ? "#26304f" : P.sky}"/>` + [[.08, .45], [.3, .25], [.52, .4], [.72, .2]].map(([a, b], i) => `<rect x="${wx + 5 + a * (ww - 10)}" y="${wy + 5 + b * (wh - 10)}" width="${(ww - 10) * .18}" height="${(wh - 10) * (1 - b)}" fill="${night ? "#3c4664" : [P.grayL, P.lilac, P.blueL, P.grayL][i]}"/>`).join("") + (night ? `<circle cx="${wx + ww - 20}" cy="${wy + 18}" r="7" fill="#f4f1de"/>` + [[.15, .6], [.35, .4], [.6, .55]].map(([a, b]) => `<rect x="${wx + 5 + a * (ww - 10)}" y="${wy + 5 + b * (wh - 10)}" width="4" height="4" fill="${P.gold}"/>`).join("") : "") + `<path d="M${wx + ww / 2},${wy + 5} v${wh - 10}" stroke="${P.white}" stroke-width="3"/>`; }
    if (o.cabinet !== false) g += k.R(o.cx ?? 14, 150, 44, 86, P.gray, 3) + k.D([0, 1, 2].map(i => `<rect x="${(o.cx ?? 14) + 4}" y="${154 + i * 27}" width="36" height="24" rx="2" fill="${P.grayL}"/><rect x="${(o.cx ?? 14) + 16}" y="${164 + i * 27}" width="12" height="4" rx="2" fill="${P.grayD}"/>`).join(""));
    return g;
  };
  h.clinic = (o = {}) => `<rect width="300" height="300" fill="${P.wallBlue}"/>` + k.flat(`<rect y="236" width="300" height="64" fill="${P.tile}"/><rect y="150" width="300" height="6" fill="${P.white}" opacity=".7"/>`)
    + k.R(o.crossX ?? 236, 30, 46, 46, P.white, 6) + k.R((o.crossX ?? 236) + 17, 38, 12, 30, P.red2, 2) + k.R((o.crossX ?? 236) + 8, 47, 30, 12, P.red2, 2)
    + (o.chart === false ? "" : k.R(o.chartX ?? 20, 26, 40, 58, P.white, 2) + k.text((o.chartX ?? 20) + 20, 46, "E", 15) + k.text((o.chartX ?? 20) + 20, 62, "F P", 9) + k.text((o.chartX ?? 20) + 20, 74, "T O Z", 6));
  h.tableTop = (o = {}) => `<rect width="300" height="300" fill="${o.wall || P.wall}"/>` + (o.window === false ? "" : k.window(196, 14, 74, 60)) + k.flat(`<rect y="${o.ty ?? 96}" width="300" height="${300 - (o.ty ?? 96)}" fill="${o.wood || P.woodLL}"/><path d="M0,${(o.ty ?? 96) + 40} C80,${(o.ty ?? 96) + 34} 160,${(o.ty ?? 96) + 48} 300,${(o.ty ?? 96) + 38} M0,${(o.ty ?? 96) + 110} C90,${(o.ty ?? 96) + 104} 200,${(o.ty ?? 96) + 118} 300,${(o.ty ?? 96) + 106} M0,${(o.ty ?? 96) + 170} C100,${(o.ty ?? 96) + 164} 200,${(o.ty ?? 96) + 176} 300,${(o.ty ?? 96) + 168}" stroke="${P.woodL}" stroke-width="2" fill="none" opacity=".5"/>`) + k.R(0, (o.ty ?? 96) - 6, 300, 8, P.woodL, 0);
  h.nightWin = (x, y, w, hh) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#26304f"/><circle cx="${x + w * .7}" cy="${y + hh * .35}" r="${hh * .18}" fill="#f4f1de"/><circle cx="${x + w * .2}" cy="${y + hh * .25}" r="1.6" fill="#fff"/><circle cx="${x + w * .4}" cy="${y + hh * .7}" r="1.4" fill="#fff"/>`;
  h.kid = (o) => k.person({ age: "kid", ...o });
  return h;
};

// shared character looks
const TEACHER_M = { skin: "#e8b48f", hair: "short", hc: "#5a3a2a", top: "#6a9f6a", bottom: "#3d3a3f", glasses: true, beard: true };
const TEACHER_F = { skin: "#f3c7a2", hair: "bun", hc: "#a8502e", top: "#8e6bbf", bottom: "#3d5a80", glasses: true, dress: true };
const BOSS = { skin: "#f3c7a2", hair: "bald", hc: "#ecebe6", top: "#2b2d42", bottom: "#2b2d42", must: true };
const LUIS = { skin: "#c98d63", hair: "short", hc: "#2b1d14", top: "#e9893d", bottom: "#3d5a80" };
const ANA = { skin: "#f3c7a2", hair: "pony", hc: "#5a3a2a", top: "#e56b6f", bottom: "#3d5a80" };

export default {
  escuela_1: (k) => { const h = H(k), P = k.PAL, g = { x: 72, y: 244, legs: "walk", arms: ["wave", "down"], ...ANA };
    return { bg: k.bg.outdoor({ trees: false }) + k.tree(28, 214, .5) + k.flat(`<path d="M150,236 L170,300 H230 L236,236Z" fill="${k.PAL.tan}"/>`),
      subj: h.school(140, 236, 146, 124) + h.backpack(72, 244 - 46, .72, P.blue2) + h.kid(g) + h.straps({ ...g, age: "kid" }) }; },
  escuela_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.outdoor({ trees: false, sunX: 60 }) + k.flat(`<rect y="200" width="300" height="100" fill="${P.tile}"/><path d="M0,200 H300" stroke="${P.grayL}" stroke-width="3"/>`) + k.tree(270, 206, .55),
      subj: h.school(14, 200, 130, 104) + h.kid({ x: 175, y: 262, arms: ["up", "up"], mood: "laugh", ...LUIS, legs: "run" }) + k.ball(222, 220, 15) + h.kid({ x: 262, y: 258, arms: ["out", "down"], mood: "laugh", ...ANA, top: P.teal }) };
  },
  clase_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [14, 28, 150, 84], chalk: h.chalk(88, 78, "Lunes", 24), window: false }) + k.flat(`<rect x="200" y="110" width="90" height="8" fill="${P.woodL}"/>`) + h.spines(204, 110, 80, 22),
      subj: h.clock(240, 62, 32, 9, 0) + k.person({ x: 58, y: 236, arms: ["down", "point"], ...TEACHER_F })
        + h.kid({ x: 158, y: 262, ...LUIS, arms: ["front", "front"] }) + h.desk(118, 200, 82) + h.noteClosed(140, 202, 26, 14, P.red2)
        + h.kid({ x: 248, y: 262, ...ANA, arms: ["front", "front"] }) + h.desk(208, 200, 82) + h.noteClosed(228, 202, 26, 14, P.teal) };
  },
  clase_2: (k) => { const h = H(k), P = k.PAL;
    const art = k.D(`<rect x="114" y="${236 - 128}" width="72" height="62" fill="${P.sky}"/><path d="M114,${236 - 80} q36,-12 72,0 v14 h-72Z" fill="${P.grass2}"/><circle cx="168" cy="${236 - 112}" r="9" fill="${P.gold}"/><path d="M128,${236 - 78} v-16 l12,-10 l12,10 v16Z" fill="${P.red}"/>`);
    return { bg: h.cls({ board: false, window: false }) + k.flat([[16, 30, P.gold], [70, 22, P.teal], [210, 26, P.pink], [262, 34, P.blue2]].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="38" height="30" fill="${P.white}"/><circle cx="${x + 14}" cy="${y + 14}" r="7" fill="${c}"/><path d="M${x + 6},${y + 26} l10,-8 l8,5 l8,-6" stroke="${P.leaf}" stroke-width="2" fill="none"/>`).join("")),
      subj: h.easel(150, 236, art) + h.kid({ x: 70, y: 236, ...ANA, arms: ["down", "front"], mood: "laugh" }) + k.L("M102,172 L118,152", P.wood, 4) + k.C(119, 150, 4, P.red2)
        + h.kid({ x: 236, y: 236, ...LUIS, arms: ["front", "down"], mood: "laugh" }) + k.E(204, 174, 18, 11, P.cream) + k.D(`<circle cx="196" cy="171" r="3.5" fill="${P.red2}"/><circle cx="205" cy="168" r="3.5" fill="${P.blue2}"/><circle cx="214" cy="172" r="3.5" fill="${P.gold}"/>`)
        + k.R(24, 222, 18, 14, P.blue2, 3) + k.R(276, 222, 18, 14, P.gold, 3) };
  },
  profesor_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [14, 26, 120, 80], chalk: h.chalk(74, 74, "Cuento", 18) }) + k.flat(`<rect x="0" y="250" width="300" height="50" fill="${P.red}" opacity=".5"/>`),
      subj: k.chair(118, 236) + k.person({ x: 150, y: 236, legs: "sit", arms: ["hold", "hold"], ...TEACHER_M }) + h.bookOpen(150, 146, 70, 30, P.red2)
        + h.kid({ x: 52, y: 304, face: "back", ...ANA }) + h.kid({ x: 252, y: 304, face: "back", ...LUIS, hair: "kid" }) };
  },
  profesor_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: false, window: false }) + k.flat(`<rect x="196" y="140" width="96" height="8" fill="${P.woodL}"/>`) + h.spines(200, 140, 88, 24, 3),
      subj: h.mapWorld(118, 28, 170, 104) + k.person({ x: 74, y: 236, arms: ["down", "point"], ...TEACHER_M }) + k.L("M138,128 L176,86", P.wood, 4)
        + h.kid({ x: 150, y: 304, face: "back", ...ANA }) + h.kid({ x: 250, y: 304, face: "back", ...LUIS, hair: "kid" }) };
  },
  estudiante_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [66, 24, 170, 80], chalk: h.chalk(151, 72, "Hola", 22) , window: false }),
      subj: k.person({ x: 150, y: 214, s: .85, arms: ["wave", "down"], mood: "wow", ...TEACHER_F })
        + h.kid({ x: 48, y: 304, face: "back", ...ANA }) + h.backpack(48, 300, .5, P.gold) + h.kid({ x: 150, y: 310, face: "back", ...LUIS, hair: "kid" }) + h.kid({ x: 252, y: 304, face: "back", skin: P.skin[1], hair: "long", hc: P.hair.blond, top: P.teal }) };
  },
  estudiante_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: `<rect width="300" height="300" fill="${P.cream}"/>` + k.flat(`<rect y="236" width="300" height="64" fill="${P.tile}"/>`) + k.R(80, 26, 140, 66, P.dark, 4) + h.chalk(150, 50, "MENÚ", 15) + k.D(`<path d="M96,64 h60 M96,78 h80 M190,64 h16 M190,78 h16" stroke="#f4f7fa" stroke-width="2.4"/>`) + h.clock(260, 54, 18, 1, 0),
      subj: h.kid({ x: 68, y: 250, ...ANA, arms: ["front", "front"], mood: "eat" }) + h.kid({ x: 150, y: 250, ...LUIS, arms: ["front", "front"], mood: "laugh" }) + h.kid({ x: 232, y: 250, skin: P.skin[1], hair: "long", hc: P.hair.blond, top: P.teal, arms: ["front", "front"] })
        + k.table(14, 196, 272, 20) + h.tray(68, 196) + h.tray(150, 196, "banana") + h.tray(232, 196) + h.backpack(110, 236, .42, P.red2) + h.backpack(198, 236, .42, P.gold) };
  },
  libro_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.tableTop(),
      subj: h.bookOpen(150, 122, 236, 140, P.blue, { top: 18, bottom: 30, gap: 12 }) + k.text(80, 252, "10", 20, P.ink) + k.text(220, 252, "11", 20, P.ink) + k.D(`<rect x="40" y="134" width="60" height="10" rx="3" fill="${P.red2}"/>`)
        + k.cup(270, 116, P.teal) + h.pencil(10, 290, 90, -12, P.gold, 9) };
  },
  libro_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.room({ wall: P.wall, window: false, frame: false }) + k.flat(`<rect x="230" y="40" width="50" height="40" fill="${P.white}" opacity=".6"/>`),
      subj: h.shelf(26, 36, 176, 200, 4) + k.plant(60, 36, .6) + h.kid({ x: 248, y: 236, ...ANA, arms: ["point", "down"], mood: "laugh" }) };
  },
  cuaderno_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [20, 24, 160, 80], chalk: h.chalk(100, 72, "Escribe", 20) }),
      subj: h.kid({ x: 150, y: 272, s: 1.15, ...LUIS, arms: ["hold", "hold"] }) + h.desk(26, 204, 248) + h.noteOpen(150, 207, 128, 18, { c: P.teal, gap: 6 })
        + h.pencil(186, 186, 40, 120, P.gold, 7) + k.R(46, 186, 18, 20, P.red, 3) + h.pencil(50, 190, 30, -80, P.blue2, 5) + h.pencil(58, 190, 30, -100, P.green, 5) + h.noteClosed(228, 196, 36, 10, P.gold) };
  },
  cuaderno_2: (k) => { const h = H(k), P = k.PAL;
    const T = 116;
    return { bg: h.tableTop({ window: true }),
      subj: h.noteOpen(150, T, 248, 156, { c: P.purple, gap: 13 }) + h.star(70, T + 38, 18) + h.heart(112, T + 86, 1.8) + k.C(72, T + 112, 14, P.gold) + k.line(`M72,${T + 90} v-6 M72,${T + 134} v6 M50,${T + 112} h-6 M94,${T + 112} h6`, P.gold, 3)
        + h.flower(196, T + 70, P.pink, .9) + k.cat(242, T + 74, .55, P.orange) + k.P(`M180,${T + 140} v-30 l18,-16 l18,16 v30Z`, P.red) + k.R(192, T + 122, 12, 18, P.wood, 1) + k.C(252, T + 128, 10, P.blue2) + h.pencil(250, 290, 80, -110, P.red2, 8) };
  },
  lapiz_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.tableTop({ wood: P.woodL, ty: 60 }),
      subj: h.paper(30, 80, 220, 180, { lines: false }) + k.line("M70,220 V160 L120,120 L170,160 V220 Z M100,220 v-30 h30 v30 M60,226 H210", P.grayD, 3.4) + k.line("M184,104 m-12,0 a12,12 0 1,0 24,0 a12,12 0 1,0 -24,0 M184,84 v-6 M184,124 v6 M164,104 h-6 M204,104 h6", P.grayD, 3)
        + h.pencil(258, 266, 112, -135, P.gold, 13) + h.hand(214, 222, 300, 300, P.blue2) };
  },
  lapiz_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.tableTop({ ty: 70 }),
      subj: h.paper(24, 92, 252, 186, { lines: false }) + h.scribble(50, 230, 190, P.red2, 3.5) + h.scribble(50, 250, 180, P.blue, 3.5) + h.scribble(50, 270, 170, P.green, 3.5)
        + h.pencil(46, 120, 200, 4, P.red2, 16) + h.pencil(46, 160, 200, 4, P.blue, 16) + h.pencil(46, 200, 200, 4, P.green, 16) };
  },
  examen_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [24, 22, 180, 92], chalk: h.chalk(114, 56, "EXAMEN", 22) + h.chalk(114, 94, "3 + 4 = ?", 22) }) ,
      subj: h.kid({ x: 82, y: 262, ...ANA, arms: ["hold", "hold"], mood: "tired" }) + h.desk(30, 200, 104) + h.paper(66, 199, 34, 22, { lines: false }) + h.drop(108, 148) + h.pencil(92, 186, 24, 110, P.gold, 5)
        + h.kid({ x: 220, y: 262, ...LUIS, arms: ["hold", "hold"] }) + h.desk(168, 200, 104) + h.paper(204, 199, 34, 22, { lines: false }) + h.pencil(230, 186, 24, 110, P.gold, 5) + h.clock(262, 140, 16, 10, 0) };
  },
  examen_2: (k) => { const h = H(k), P = k.PAL;
    let lines = ""; for (let y = 210; y < 290; y += 10) lines += `M${150 + Math.sin(y / 18) * 10},${y} h36 `;
    return { bg: h.cls({ board: [24, 22, 160, 80], chalk: h.chalk(104, 70, "EXAMEN", 22) }),
      subj: h.kid({ x: 110, y: 262, ...LUIS, arms: ["hold", "hold"], mood: "tired" }) + h.desk(40, 200, 140)
        + k.P("M126,199 H186 C196,240 150,250 170,300 H120 C110,260 140,240 126,199Z", P.white) + k.line("M135,214 h40 M140,228 h36 M138,242 h34 M134,256 h34 M132,270 h36 M134,284 h36", P.grayL, 2.4)
        + h.paper(196, 160, 54, 70, { title: "1" }) + h.paper(206, 150, 54, 70, { title: "2" }) + h.paper(216, 140, 54, 70, { title: "3" }) + h.drop(140, 120) + h.drop(80, 130) };
  },
  trabajo_1: (k) => { const h = H(k), P = k.PAL, o = { x: 150, y: 236, arms: ["hold", "hold"], mood: "laugh", skin: P.skin[2], hair: "short", hc: P.hair.black, top: P.blue2, bottom: P.dark };
    return { bg: `<rect width="300" height="300" fill="${P.wall}"/>` + k.flat(`<rect y="236" width="300" height="64" fill="${P.floor}"/>`) + [70, 130].map(y => k.R(10, y, 280, 8, P.woodL, 2) + k.food.bread(40, y, .55) + k.food.bread(90, y, .55) + k.food.bread(212, y, .55) + k.food.bread(262, y, .55)).join(""),
      subj: k.person(o) + h.apron(o) + h.hat(o, "baker") + k.R(104, 158, 92, 8, P.grayD, 3) + k.food.bread(126, 158, .5) + k.food.bread(172, 158, .5) + h.heart(212, 92, 1.1) + h.heart(232, 116, .8) + k.R(0, 196, 300, 40, P.woodL, 3) + k.R(0, 192, 300, 8, P.wood, 3) };
  },
  trabajo_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.office({ window: false, cabinet: false }) + k.plant(268, 236, .8),
      subj: h.clock(120, 52, 28, 5, 0) + k.door(70, 236, 100, 150, P.woodL, .3) + k.person({ x: 196, y: 238, legs: "walk", arms: ["wave", "down"], mood: "laugh", skin: P.skin[1], top: P.blue, bottom: P.dark, hair: "short", hc: P.hair.brown })
        + h.tie({ x: 196, y: 238 }, P.gold) + k.R(214, 182, 34, 26, P.brownD, 4) + k.L("M224,182 v-6 h14 v6", P.brownD, 3) };
  },
  oficina_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.office({ wx: 100, ww: 110 }),
      subj: k.person({ x: 96, y: 268, ...ANA, top: P.teal, arms: ["front", "front"] }) + h.officeDesk(46, 196, 110) + h.monitor(70, 197, 42) + h.mug(132, 196)
        + k.person({ x: 228, y: 268, ...LUIS, top: P.blue2, arms: ["front", "front"] }) + h.officeDesk(172, 196, 116) + h.monitor(262, 197, 42) + k.R(196, 186, 30, 10, P.white, 1) + k.plant(282, 120, .5) };
  },
  oficina_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.office({ wx: 100, ww: 110, night: true, wall: "#9fb1c2" }),
      subj: h.officeChair(96, 248, P.teal) + h.officeDesk(46, 196, 110) + h.monitor(70, 197, 42, false) + h.mug(132, 196)
        + h.officeChair(228, 248, P.blue2) + h.officeDesk(172, 196, 116) + h.monitor(262, 197, 42, false) + k.R(196, 186, 30, 10, P.white, 1) };
  },
  jefe_1: (k) => { const h = H(k), P = k.PAL, b = { x: 150, y: 270, arms: ["front", "front"], ...BOSS };
    return { bg: h.office({ wx: 10, ww: 280, wy: 18, wh: 110, cabinet: false }),
      subj: k.R(104, 96, 92, 110, P.brownD, 20) + k.person(b) + h.tie(b) + k.R(10, 194, 280, 14, P.wood, 4) + k.R(20, 206, 260, 30, P.woodL, 3) + k.D(`<path d="M150,210 v22" stroke="${P.wood}" stroke-width="3"/>`)
        + k.R(112, 178, 76, 18, P.gold, 3) + k.text(150, 192, "JEFE", 13, P.ink) + k.plant(268, 194, .6) + h.mug(46, 194, P.blue2) + k.R(206, 184, 40, 10, P.white, 1) };
  },
  jefe_2: (k) => { const h = H(k), P = k.PAL, b = { x: 214, y: 236, arms: ["point", "hip"], mood: "angry", ...BOSS };
    return { bg: h.office({ window: false, cx: 244 }),
      subj: h.clock(106, 56, 28, 9, 30) + k.person(b) + h.tie(b) + k.person({ x: 72, y: 236, arms: ["down", "down"], mood: "sad", ...LUIS }) + h.drop(98, 100) + k.R(88, 182, 30, 24, P.brownD, 3) };
  },
  medico_1: (k) => { const h = H(k), P = k.PAL, d = { x: 186, y: 236, arms: ["front", "down"], ...{ skin: P.skin[3], hair: "short", hc: P.hair.black, top: P.white, bottom: P.blue, glasses: true } };
    return { bg: h.clinic(),
      subj: k.R(30, 178, 140, 16, P.teal, 6) + k.R(40, 192, 10, 44, P.grayD, 2) + k.R(150, 192, 10, 44, P.grayD, 2) + k.R(30, 170, 36, 12, P.white, 6)
        + h.kid({ x: 104, y: 222, legs: "sit", ...LUIS, top: P.gold, arms: ["down", "down"], mood: "wow" })
        + k.person(d) + h.coat(d, false) + k.L("M174,140 Q160,176 146,160", P.dark, 3) + k.L("M198,140 Q204,160 196,168", P.dark, 3) + k.C(140, 160, 7, P.gray) + h.heart(124, 96, 1.1) + k.line("M138,94 q5,6 0,12 M146,90 q8,10 0,20", P.red2, 2.4) };
  },
  medico_2: (k) => { const h = H(k), P = k.PAL, d = { x: 180, y: 236, arms: ["hold", "hold"], mood: "laugh", skin: P.skin[1], hair: "pony", hc: P.hair.brown, top: P.white, bottom: P.teal };
    return { bg: h.clinic({ chartX: 236, crossX: 20 }),
      subj: k.person(d) + h.coat(d) + h.clipboard(180, 150, 34, 44) + h.kid({ x: 74, y: 236, arms: ["down", "point"], mood: "laugh", skin: P.skin[1], hair: "kid", hc: P.hair.brown, top: P.red2 }) };
  },
  cocinero_1: (k) => { const h = H(k), P = k.PAL, c = { x: 92, y: 236, arms: ["down", "front"], mood: "happy", skin: P.skin[1], hair: "short", hc: P.hair.black, top: P.white, bottom: P.dark, must: true };
    return { bg: k.bg.kitchen(),
      subj: h.stove(146, 236, 130) + h.pot(212, 156, 84, P.grayD) + k.person(c) + h.hat(c, "chef") + h.apron(c, P.cream) + k.L("M132,156 L190,104", P.grayD, 5) + k.R(124, 150, 14, 12, P.white, 5) };
  },
  cocinero_2: (k) => { const h = H(k), P = k.PAL, c = { x: 110, y: 236, arms: ["front", "front"], mood: "laugh", skin: P.skin[0], hair: "pony", hc: P.hair.red, top: P.white, bottom: P.dark };
    return { bg: `<rect width="300" height="300" fill="${P.wall}"/>` + k.flat(`<rect y="236" width="300" height="64" fill="${P.tile}"/>`) + h.oven(196, 236, 96, 150),
      subj: k.person(c) + h.hat(c, "chef") + h.apron(c, P.cream) + k.table(14, 186, 190, 30) + h.pizza(110, 182, 62) };
  },
  policia_1: (k) => { const h = H(k), P = k.PAL, p = { x: 80, y: 236, arms: ["up", "down"], mood: "happy", skin: P.skin[2], hair: "short", hc: P.hair.black, top: P.navy, bottom: P.navy };
    return { bg: k.bg.street() + k.flat([0, 1, 2, 3, 4].map(i => `<rect x="${112 + i * 18}" y="242" width="10" height="58" fill="#fff"/>`).join("")),
      subj: k.person(p) + h.hat(p, "police") + h.badge(p) + k.C(40, 90, 9, k.PAL.skin[2]) + k.car(236, 266, P.blue2, .9) + h.kid({ x: 152, y: 282, legs: "walk", ...ANA, arms: ["down", "down"] }) };
  },
  policia_2: (k) => { const h = H(k), P = k.PAL, p = { x: 128, y: 236, arms: ["down", "front"], mood: "happy", skin: P.skin[0], hair: "pony", hc: P.hair.blond, top: P.navy, bottom: P.navy };
    return { bg: k.bg.park(),
      subj: k.person(p) + h.hat(p, "police") + h.badge(p) + h.kid({ x: 206, y: 236, mood: "sad", ...ANA, top: P.gold, arms: ["down", "down"] }) };
  },
  dinero_1: (k) => { const h = H(k), P = k.PAL, m = { x: 150, y: 236, arms: ["hold", "hold"], mood: "sad", ...LUIS, top: P.teal };
    return { bg: k.bg.living(),
      subj: k.person(m) + k.R(114, 156, 72, 40, P.brown, 5) + k.R(120, 162, 60, 28, P.brownD, 3) + k.line("M122,176 h56", P.brown, 2)
        + k.E(218, 110, 10, 7, P.grayL, -20) + k.E(228, 104, 10, 7, P.grayL, 20) + k.C(222, 112, 4, P.grayD) + k.line("M190,150 q10,-20 22,-34", P.grayL, 2) + k.text(222, 200, "0 €", 22, P.red2) };
  },
  dinero_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.bedroom(),
      subj: k.table(30, 198, 170, 18) + h.piggy(110, 198, 1.05) + h.coinStack(168, 196, 4, 26) + h.bill(170, 160, 40, -12) + h.coin(126, 116, 10) + k.line("M126,100 v-8 M118,104 l-5,-5 M134,104 l5,-5", P.gold, 2.4)
        + h.kid({ x: 236, y: 236, arms: ["out", "down"], mood: "laugh", ...LUIS }) };
  },
  reunion_1: (k) => { const h = H(k), P = k.PAL;
    const ppl = [[52, ANA, P.teal], [118, LUIS, P.blue2], [184, { skin: P.skin[1], hair: "bald", hc: P.hair.gray, glasses: true }, P.dark], [250, { skin: P.skin[4], hair: "long", hc: P.hair.black }, P.purple]];
    return { bg: h.office({ window: false, cabinet: false }) + k.R(20, 22, 120, 78, P.white, 3) + k.D(`<rect x="34" y="66" width="16" height="24" fill="${P.blue2}"/><rect x="58" y="50" width="16" height="40" fill="${P.teal}"/><rect x="82" y="38" width="16" height="52" fill="${P.gold}"/><rect x="106" y="58" width="16" height="32" fill="${P.red}"/>`),
      subj: h.clock(232, 58, 30, 10, 0) + ppl.map(([x, o, c]) => k.person({ x, y: 260, s: .9, arms: ["front", "front"], ...o, top: c })).join("") + k.R(10, 196, 280, 14, P.woodL, 4) + k.R(26, 208, 248, 28, P.wood, 3)
        + h.mug(70, 196) + h.paper(100, 186, 30, 12, { lines: false }) + h.mug(204, 196, P.blue2) + h.paper(228, 186, 30, 12, { lines: false }) };
  },
  reunion_2: (k) => { const h = H(k), P = k.PAL;
    const tile = (x, y, o, bgc) => k.D(`<rect x="${x}" y="${y}" width="78" height="54" fill="${bgc}"/>`) + k.head({ x: x + 39, y: y + 28, r: 17, ...o }) + k.R(x + 22, y + 46, 34, 8, o.top || P.blue, 4);
    const scr = tile(68, 74, { ...ANA }, P.wallGreen) + tile(150, 74, { ...LUIS }, P.wall2) + tile(68, 132, { skin: P.skin[1], hair: "bald", hc: P.hair.gray, glasses: true }, P.lilac) + tile(150, 132, { skin: P.skin[4], hair: "long", hc: P.hair.black }, P.sun);
    return { bg: k.bg.room({ wall: P.wall2, window: false }) + k.plant(268, 236, .7) + k.R(0, 206, 300, 30, P.woodL, 0),
      subj: h.laptop(150, 202, 176, scr) + h.mug(260, 210, P.teal) + h.noteClosed(24, 196, 34, 14, P.gold) };
  },
  pizarra_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: false, window: false }) + k.plant(280, 236, .7),
      subj: h.board(20, 24, 230, 130, h.chalk(116, 108, "ANA", 52)) + h.kid({ x: 214, y: 236, arms: ["up", "down"], ...ANA }) + k.R(176, 114, 8, 14, P.white, 2) };
  },
  pizarra_2: (k) => { const h = H(k), P = k.PAL;
    const cat = h.chalkLine("M120,130 c-30,0 -34,-40 -10,-50 l-4,-22 l14,12 h20 l14,-12 l-4,22 c24,10 20,50 -10,50Z M126,84 v0 M150,84 v0 M134,96 l4,4 l4,-4 M166,120 c20,0 30,-10 34,-30", 3.4) + k.D(`<circle cx="126" cy="84" r="3" fill="#f4f7fa"/><circle cx="150" cy="84" r="3" fill="#f4f7fa"/>`);
    return { bg: h.cls({ board: false, window: false }),
      subj: h.board(20, 24, 260, 140, cat + h.chalkLine("M236,52 m-14,0 a14,14 0 1,0 28,0 a14,14 0 1,0 -28,0 M236,28 v-0 M214,52 h-6 M258,52 h6 M236,74 v6", 3)) + h.kid({ x: 74, y: 304, face: "back", ...ANA }) + h.kid({ x: 226, y: 304, face: "back", ...LUIS, hair: "kid" }) };
  },
  boligrafo_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.tableTop({ ty: 60 }),
      subj: h.paper(36, 74, 210, 200, { title: "CONTRATO", ts: 15, gap: 14 }) + k.R(48, 210, 180, 50, P.white, 0) + k.line("M60,246 H220", P.grayD, 1.6) + h.scribble(64, 240, 120, P.blue, 3.4)
        + h.pen(262, 286, 110, -128, P.blue, 12) + h.hand(214, 236, 300, 300, P.red) };
  },
  boligrafo_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [40, 24, 200, 80], chalk: h.chalk(140, 74, "Lengua", 22), window: false }),
      subj: h.kid({ x: 90, y: 262, arms: ["down", "out"], ...ANA }) + h.desk(30, 204, 116) + h.kid({ x: 210, y: 262, arms: ["out", "down"], mood: "laugh", ...LUIS }) + h.desk(154, 204, 116) + h.pen(128, 186, 46, 0, P.blue, 9) + h.paper(184, 204, 40, 14, { lines: false }) };
  },
  mochila_1: (k) => { const h = H(k), P = k.PAL, o = { x: 150, y: 240, legs: "walk", arms: ["down", "down"], face: "back", ...LUIS };
    return { bg: k.bg.street(),
      subj: h.kid(o) + k.R(110, 34, 26, 40, P.blue, 2) + k.R(138, 26, 24, 48, P.gold, 2) + k.R(164, 38, 24, 36, P.teal, 2) + k.R(94, 66, 112, 150, P.red2, 26) + k.R(94, 66, 112, 30, P.redD, 20)
        + k.R(116, 168, 68, 40, P.redD, 12) + k.D(`<path d="M120,178 h60" stroke="${P.gold}" stroke-width="3"/>`) + k.head({ x: 150, y: 141, r: 20, face: "back", hair: "short", hc: LUIS.hc, skin: LUIS.skin }) + h.drop(84, 120, 1.3) + h.drop(214, 110, 1.3) + h.drop(222, 140, 1) + k.line("M70,170 q-8,10 0,20 M230,170 q8,10 0,20", P.ink, 2.6) };
  },
  mochila_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.bedroom() + k.bed(206, 236, 100, P.purple),
      subj: h.kid({ x: 84, y: 236, arms: ["down", "out"], ...ANA }) + k.R(118, 146, 50, 11, P.blue, 2) + k.R(120, 135, 46, 11, P.gold, 2) + k.R(116, 157, 54, 11, P.red2, 2)
        + h.backpack(160, 238, .85, P.teal, true) + k.line("M184,152 q14,6 8,26 m-8,-6 l8,6 l4,-9", P.ink, 2.6) };
  },
  goma_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.tableTop(),
      subj: h.eraser(140, 220, 2.2) + h.pencil(40, 270, 200, -4, P.gold, 12) + h.paper(20, 110, 80, 70, { rot: -8 }) + k.D(`<circle cx="230" cy="240" r="3" fill="${P.rose}"/><circle cx="242" cy="232" r="2.4" fill="${P.rose}"/><circle cx="250" cy="244" r="2.6" fill="${P.rose}"/>`) };
  },
  goma_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [20, 24, 150, 70], chalk: h.chalk(95, 68, "¿?", 22), window: true }),
      subj: k.table(40, 150, 190, 66) + h.noteClosed(70, 132, 50, 18, P.teal) + h.pencil(140, 144, 60, 0, P.gold, 7) + h.eraser(134, 232, .7) + h.kid({ x: 262, y: 236, arms: ["point", "down"], mood: "wow", ...ANA }) + k.line("M150,200 l-4,12 M136,204 l2,10 M162,206 l-6,8", P.ink, 2) };
  },
  regla_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.tableTop({ ty: 60 }),
      subj: h.paper(20, 76, 260, 200, { lines: false }) + h.ruler(36, 150, 224, 0) + k.line("M44,150 H186", P.ink, 3) + h.pencil(250, 230, 96, -130, P.gold, 11) + h.hand(198, 176, 300, 290, P.blue2) + h.hand(60, 196, 0, 290, P.blue2) };
  },
  regla_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.tableTop({ ty: 60 }),
      subj: k.text(150, 128, "30 cm", 34, P.ink) + k.line("M30,146 h240 M30,140 v12 M270,140 v12", P.red2, 3) + h.ruler(30, 156, 240, 0, true) + h.noteClosed(30, 200, 240, 30, P.teal) + h.pencil(60, 260, 160, 0, P.blue2, 10) };
  },
  deberes_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.kitchen() + h.nightWin(206, 36, 58, 44) + k.flat(`<path d="M235,36 v44 M206,58 h58" stroke="${P.paper}" stroke-width="4"/>`),
      subj: h.kid({ x: 150, y: 266, ...LUIS, arms: ["hold", "hold"] }) + k.table(30, 200, 240, 16) + h.noteOpen(150, 190, 84, 10, { c: P.teal, gap: 4 }) + h.pencil(166, 180, 26, 110, P.gold, 5) + k.plate(64, 200, 56) + k.D(`<circle cx="58" cy="196" r="2" fill="${P.brown}"/><circle cx="70" cy="197" r="2" fill="${P.brown}"/>`) + k.L("M88,198 l16,-6", P.grayD, 3) + h.noteClosed(220, 182, 40, 18, P.red2) };
  },
  deberes_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.living(),
      subj: k.dog(110, 236, .95) + k.g("rotate(-14 110 160)", k.R(80, 150, 60, 30, P.white, 2) + k.line("M86,160 h44 M86,168 h36", P.blueL, 2)) + k.P("M60,226 l14,-6 l4,12 l-12,4Z", P.white) + k.P("M156,230 l10,-2 l2,8 l-10,2Z", P.white)
        + h.noteOpen(196, 228, 60, 8, { c: P.teal, gap: 4 }) + h.kid({ x: 236, y: 236, arms: ["head", "head"], mood: "wow", ...LUIS }) };
  },
  universidad_1: (k) => { const h = H(k), P = k.PAL, o = { x: 150, y: 256, arms: ["hold", "down"], skin: P.skin[2], hair: "short", hc: P.hair.black, top: P.red2, bottom: P.blue, beard: true };
    return { bg: k.bg.outdoor({ trees: false }),
      subj: h.uni(36, 214, 228, 120) + k.person(o) + h.straps(o, P.dark) + k.R(124, 172, 22, 30, P.blue, 2) + k.R(128, 168, 20, 30, P.gold, 2) + h.kid({ x: 54, y: 246, s: .85, ...ANA, top: P.teal, arms: ["hold", "down"] }) + h.kid({ x: 250, y: 246, s: .85, skin: P.skin[1], hair: "long", hc: P.hair.blond, top: P.purple, arms: ["down", "hold"] }) };
  },
  universidad_2: (k) => { const h = H(k), P = k.PAL, o = { x: 150, y: 236, arms: ["down", "up"], mood: "laugh", skin: P.skin[1], hair: "long", hc: P.hair.brown, top: P.navy, bottom: P.navy, dress: true };
    return { bg: k.bg.park(),
      subj: k.person(o) + h.hat(o, "grad") + k.R(180, 82, 34, 14, P.paper, 6) + k.R(193, 80, 8, 18, P.red2, 2)
        + h.confetti([[60, 60, P.red2], [92, 40, P.gold], [220, 50, P.teal], [250, 90, P.pink], [70, 120, P.blue2], [236, 140, P.gold], [100, 90, P.purple], [200, 30, P.red]]) };
  },
  companero_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.kitchen(),
      subj: h.stove(14, 236, 100) + k.person({ x: 120, y: 236, arms: ["front", "down"], ...LUIS, top: P.red }) + k.E(64, 154, 26, 6, P.dark) + k.L("M88,156 L80,156", P.dark, 5) + k.D(`<circle cx="56" cy="151" r="7" fill="${P.white}"/><circle cx="57" cy="151" r="3" fill="${P.gold}"/><circle cx="72" cy="152" r="5" fill="${P.red}"/>`) + k.line("M56,136 q-5,-8 0,-16 M70,136 q-5,-8 0,-16", "#ffffffcc", 3)
        + k.person({ x: 222, y: 236, arms: ["down", "wave"], mood: "laugh", skin: P.skin[0], hair: "short", hc: P.hair.blond, top: P.teal, bottom: P.blue, beard: true }) };
  },
  companero_2: (k) => { const h = H(k), P = k.PAL;
    const ws = [{ x: 64, ...ANA, top: P.teal, arms: ["wave", "down"] }, { x: 150, ...LUIS, top: P.blue2, arms: ["down", "down"] }, { x: 236, skin: P.skin[4], hair: "long", hc: P.hair.black, top: P.purple, bottom: P.dark, arms: ["down", "wave"] }];
    return { bg: h.office({ wx: 104, ww: 92 }),
      subj: ws.map(o => k.person({ y: 236, mood: "laugh", ...o }) + h.lanyard({ y: 236, ...o })).join("") };
  },
  sueldo_1: (k) => { const h = H(k), P = k.PAL, o = { x: 216, y: 236, arms: ["hold", "hold"], mood: "laugh", ...ANA, top: P.teal };
    return { bg: k.bg.living({ frame: false }),
      subj: h.calendar(24, 30, 140, 130, { head: "MAYO", nums: true, ring: 0 }) + k.person(o) + k.R(186, 166, 60, 38, P.cream, 3) + k.P("M186,166 l30,18 l30,-18Z", P.tan) + h.bill(204, 162, 36, -14) + h.bill(230, 160, 36, 12) };
  },
  sueldo_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.office({ window: false, cx: 250 }),
      subj: k.person({ x: 76, y: 236, arms: ["down", "point"], mood: "wow", ...LUIS }) + k.table(120, 196, 120, 20) + h.coinStack(150, 192, 2, 30) + h.coinStack(206, 192, 12, 30) };
  },
  bombero_1: (k) => { const h = H(k), P = k.PAL, f = { x: 74, y: 236, arms: ["front", "front"], skin: P.skin[1], top: P.dark, bottom: P.dark, hair: "short" };
    return { bg: k.bg.outdoor({ sunX: 40 }),
      subj: h.house(176, 236, 108, 96, P.yellow) + h.flame(206, 154, .8) + h.flame(238, 104, 1) + h.flame(196, 110, .6) + k.E(250, 50, 26, 16, P.grayL) + k.E(226, 40, 18, 12, P.gray)
        + k.person(f) + h.stripes(f) + h.hat(f, "fire") + k.L("M34,156 Q10,200 40,236 H0", P.red2, 8) + k.L("M34,156 L118,150", P.red2, 9) + k.R(112, 144, 16, 12, P.grayD, 3) + k.L("M128,148 Q170,100 204,128", P.blueL, 9) + k.D(`<circle cx="208" cy="136" r="4" fill="${P.blueL}"/><circle cx="198" cy="142" r="3" fill="${P.blueL}"/><circle cx="212" cy="126" r="3" fill="${P.blueL}"/>`) };
  },
  bombero_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.street(),
      subj: h.truck(24, 262, 252) + k.head({ x: 34, y: 172, r: 12, skin: P.skin[1], hair: "short" }) + h.hat({ x: 34, y: 172 + 124 * .55, s: .55 }, "fire") + k.head({ x: 54, y: 174, r: 12, skin: P.skin[3], hair: "short", hc: P.hair.black }) + h.hat({ x: 54, y: 174 + 124 * .55, s: .55 }, "fire") + h.motion(16, 196, 3, 18) };
  },
  aprender_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [70, 22, 160, 70], chalk: h.chalk(150, 70, "A B C", 28), window: false, alpha: false }),
      subj: h.kid({ x: 64, y: 262, ...ANA, arms: ["down", "front"], mood: "laugh" }) + h.kid({ x: 236, y: 262, ...LUIS, arms: ["front", "down"], mood: "wow" }) + h.desk(14, 204, 272)
        + h.bookOpen(150, 138, 120, 64, P.red2, { lines: false }) + k.text(120, 184, "A", 36, P.red2) + k.text(180, 184, "B", 36, P.blue) };
  },
  aprender_2: (k) => { const h = H(k), P = k.PAL, o = { x: 120, y: 236, legs: "sit", arms: ["front", "out"], mood: "happy", skin: P.skin[2], hair: "short", hc: P.hair.black, top: P.gold, bottom: P.blue };
    return { bg: k.bg.living({ frame: true }),
      subj: k.chair(88, 236) + k.person(o) + h.guitar(108, 186, .95, -28) + k.L("M236,236 V150 M222,236 l14,-20 l14,20", P.dark, 4) + k.R(206, 108, 60, 44, P.white, 2) + h.note(222, 140, .7) + h.note(244, 132, .7) + k.line("M212,120 h48 M212,128 h48 M212,136 h48 M212,144 h48", P.grayL, 1) };
  },
  estudiar_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.bedroom({ window: false }) + k.bed(8, 236, 96, P.purple),
      subj: k.person({ x: 190, y: 268, arms: ["hold", "hold"], ...ANA, glasses: true }) + h.desk(110, 198, 180) + h.lamp(270, 198) + k.R(122, 172, 36, 9, P.blue, 2) + k.R(124, 163, 32, 9, P.red2, 2) + k.R(120, 154, 38, 9, P.gold, 2) + h.noteOpen(190, 196, 60, 10, { c: P.teal, gap: 4 }) };
  },
  estudiar_2: (k) => { const h = H(k), P = k.PAL, o = { x: 150, y: 256, arms: ["hold", "hold"], skin: P.skin[0], hair: "bald", hc: P.hair.gray, glasses: true, must: true, top: P.brown };
    return { bg: k.bg.living(),
      subj: k.person(o) + h.bookOpen(150, 160, 92, 36, P.blue, { lines: false }) + k.text(127, 182, "Hello", 12, P.ink) + k.text(173, 182, "cat", 12, P.ink)
        + k.table(30, 198, 240, 18) + k.R(204, 172, 56, 26, P.red2, 3) + k.text(232, 190, "ENGLISH", 10, P.white) + h.mug(60, 198, P.teal) };
  },
  ensenar_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.kitchen(),
      subj: k.person({ x: 80, y: 236, arms: ["down", "front"], mood: "laugh", skin: P.skin[2], hair: "long", hc: P.hair.black, top: P.red, bottom: P.blue }) + h.kid({ x: 188, y: 236, arms: ["front", "down"], mood: "wow", ...ANA, skin: P.skin[2], hc: P.hair.black })
        + k.L("M120,156 L146,176", P.grayD, 4) + k.table(20, 196, 260, 20) + k.P("M112,166 H184 Q182,196 148,196 Q114,196 112,166Z", P.white) + k.E(148, 168, 34, 6, "#f0d9a8") + k.R(206, 188, 70, 8, P.grayD, 2)
        + [214, 236, 258].map(x => k.E(x, 184, 9, 5, "#d9a066") + k.D(`<circle cx="${x - 3}" cy="${183}" r="1.6" fill="${P.brownD}"/><circle cx="${x + 3}" cy="${185}" r="1.6" fill="${P.brownD}"/>`)).join("") };
  },
  ensenar_2: (k) => { const h = H(k), P = k.PAL, t = { x: 236, y: 236, arms: ["point", "down"], mood: "laugh", ...TEACHER_F };
    return { bg: h.cls({ board: false, window: false }),
      subj: h.board(14, 24, 190, 110, h.chalk(108, 92, "2 + 2 = 4", 32)) + k.person(t) + h.kid({ x: 70, y: 304, face: "back", ...LUIS, hair: "kid" }) + h.kid({ x: 150, y: 304, face: "back", ...ANA }) };
  },
  trabajar_1: (k) => { const h = H(k), P = k.PAL, f = { x: 92, y: 236, arms: ["front", "front"], hat: "sun", beard: true, skin: P.skin[1], hair: "short", hc: P.hair.brown, top: P.red, bottom: P.blue };
    return { bg: k.bg.outdoor({ trees: false }) + k.R(206, 120, 80, 86, P.red2, 2) + k.P("M200,122 L246,90 L292,122Z", P.redD) + k.line("M226,206 V160 H266 V206 M226,160 L266,206 M266,160 L226,206", P.white, 3),
      subj: k.person(f) + k.L("M60,150 L150,224", P.wood, 5) + k.P("M140,220 l20,-6 l8,16 l-22,4Z", P.grayD) + k.flat(`<rect x="110" y="236" width="190" height="64" fill="${P.brown}"/>`) + [0, 1, 2, 3, 4, 5].map(i => k.C(140 + i * 28, 240, 10, P.leaf) + k.C(148 + i * 28, 236, 8, P.leafD)).join("") + [0, 1, 2, 3, 4, 5].map(i => k.C(130 + i * 30, 272, 12, P.leaf) + k.C(140 + i * 30, 268, 9, P.leafD)).join("") };
  },
  trabajar_2: (k) => { const h = H(k), P = k.PAL, o = { x: 136, y: 236, legs: "sit", arms: ["hold", "hold"], ...ANA, top: P.purple };
    return { bg: k.bg.living({ frame: true }),
      subj: k.sofa(40, 236, 220, P.blue2) + k.person(o) + h.laptop(136, 178, 50) + k.cat(220, 188, .7, P.gray) + k.R(270, 176, 26, 60, P.woodL, 3) + h.mug(282, 176) };
  },
  ganar_1: (k) => { const h = H(k), P = k.PAL, o = { x: 120, y: 236, arms: ["down", "out"], mood: "laugh", skin: P.skin[0], hair: "short", hc: P.hair.brown, top: P.navy, bottom: P.navy, must: true };
    return { bg: h.office({ wx: 170, ww: 110 }),
      subj: k.person(o) + h.tie(o, P.gold) + h.bill(186, 132, 42, -20) + h.bill(196, 140, 42, 0) + h.bill(204, 150, 42, 20) + h.moneyBag(224, 236, 1) + h.moneyBag(56, 236, .7) + h.coinStack(276, 232, 5, 26) };
  },
  ganar_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.park(),
      subj: h.kid({ x: 120, y: 206, arms: ["down", "down"], mood: "laugh", ...ANA }) + k.R(40, 176, 160, 60, P.white, 3) + k.D([0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${40 + i * 20}" y="176" width="10" height="60" fill="${P.red}" opacity=".8"/>`).join("")) + k.R(36, 170, 168, 10, P.woodL, 2)
        + k.R(50, 80, 140, 34, P.white, 4) + k.text(120, 104, "LIMONADA 1 €", 15, P.redD) + k.R(54, 114, 6, 56, P.woodL, 2) + k.R(180, 114, 6, 56, P.woodL, 2)
        + k.P("M150,170 l4,-36 h22 l4,36Z", "#fff6a8") + k.R(74, 150, 18, 20, "#fff6a8", 3) + k.R(48, 156, 16, 14, P.blueL, 2) + h.coin(56, 150, 6)
        + k.person({ x: 254, y: 236, arms: ["out", "down"], ...LUIS, top: P.teal }) + h.coin(192, 142, 8) };
  },
  aprobar_1: (k) => { const h = H(k), P = k.PAL, o = { x: 140, y: 232, arms: ["up", "up"], mood: "laugh", legs: "run", ...ANA };
    return { bg: h.cls({ board: [20, 24, 120, 70], chalk: h.chalk(80, 68, "¡Bien!", 20), window: true }),
      subj: h.kid(o) + k.R(166, 58, 70, 82, P.white, 2) + k.text(201, 76, "EXAMEN", 10, P.ink) + k.text(201, 108, "10", 26, P.green) + h.check(200, 126, 1.2) + h.confetti([[40, 120, P.red2], [70, 110, P.gold], [240, 160, P.teal], [260, 120, P.pink], [30, 170, P.blue2], [100, 60, P.purple]]) };
  },
  aprobar_2: (k) => { const h = H(k), P = k.PAL, o = { x: 212, y: 236, arms: ["down", "up"], mood: "laugh", skin: P.skin[1], hair: "long", hc: P.hair.red, top: P.teal, bottom: P.blue };
    return { bg: k.bg.street(),
      subj: k.car(90, 262, P.gold, 1) + h.lplate(40, 232) + k.person(o) + k.R(232, 64, 50, 32, P.white, 4) + k.R(236, 70, 14, 18, P.blueL, 2) + k.D(`<path d="M254,74 h22 M254,82 h18 M254,90 h20" stroke="${P.grayD}" stroke-width="2"/>`) + h.check(266, 56, 1, P.green) };
  },
  suspender_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [20, 24, 150, 80], chalk: h.chalk(95, 72, "Historia", 20) }),
      subj: h.kid({ x: 150, y: 240, s: 1.25, arms: ["hold", "hold"], mood: "sad", ...LUIS }) + k.R(110, 152, 80, 72, P.white, 2) + k.text(150, 166, "HISTORIA", 10, P.ink) + k.text(150, 204, "3", 34, P.red2) + h.cross(126, 190, .7) + h.cross(174, 208, .7) + h.cross(174, 180, .7) };
  },
  suspender_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.living(),
      subj: k.sofa(20, 236, 150, P.red) + h.kid({ x: 96, y: 236, legs: "sit", arms: ["hold", "hold"], mood: "laugh", ...LUIS }) + k.R(82, 164, 28, 14, P.dark, 6) + k.D(`<circle cx="88" cy="171" r="2.4" fill="${P.red2}"/><circle cx="104" cy="171" r="2.4" fill="${P.blue2}"/>`)
        + k.R(116, 226, 50, 10, P.blue, 2) + k.R(118, 216, 46, 10, P.gold, 2) + k.R(114, 206, 52, 10, P.teal, 2) + k.line("M122,198 q4,-6 8,0 M150,196 q4,-6 8,0", P.grayL, 2)
        + k.person({ x: 232, y: 236, arms: ["point", "hip"], mood: "angry", skin: P.skin[2], hair: "long", hc: P.hair.black, top: P.purple, bottom: P.dark }) };
  },
  practicar_1: (k) => { const h = H(k), P = k.PAL;
    let keys = ""; for (let i = 0; i < 14; i++) keys += `<rect x="${64 + i * 12}" y="168" width="11" height="22" fill="${P.white}"/>`; for (const i of [0, 1, 3, 4, 5, 7, 8, 10, 11, 12]) keys += `<rect x="${72 + i * 12}" y="168" width="7" height="13" fill="${P.ink}"/>`;
    return { bg: k.bg.living({ frame: false }) + h.calendar(212, 24, 80, 76, { head: "", col: P.teal, ticks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }),
      subj: k.R(50, 92, 196, 144, P.brownD, 6) + k.R(56, 98, 184, 64, P.brown, 4) + k.R(60, 164, 176, 30, P.ink, 2) + k.D(keys) + k.R(50, 192, 196, 10, P.brownD, 3) + k.R(90, 102, 60, 36, P.white, 2) + h.note(105, 124, .6) + h.note(130, 118, .6)
        + h.note(196, 60, 1, P.ink) + h.note(170, 44, .8, P.ink) + h.kid({ x: 148, y: 282, face: "back", ...ANA, arms: ["front", "front"] }) + k.R(100, 236, 96, 14, P.wood, 4) };
  },
  practicar_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.outdoor({ trees: false }) + k.flat(`<path d="M0,240 H300" stroke="#fff" stroke-width="3"/>`) + h.goal(150, 200, 130, 70),
      subj: h.cone(40, 252) + h.cone(110, 262) + h.cone(190, 262) + h.cone(260, 252) + h.kid({ x: 84, y: 240, legs: "run", arms: ["out", "out"], mood: "laugh", ...LUIS, top: P.red2 }) + k.ball(132, 232, 12)
        + h.kid({ x: 228, y: 240, legs: "run", arms: ["out", "out"], ...ANA, top: P.red2 }) + k.person({ x: 162, y: 216, s: .7, arms: ["down", "mouth"], ...TEACHER_M, top: P.blue, glasses: false }) };
  },
  repetir_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [14, 22, 190, 86], chalk: h.chalk(108, 78, "A E I O U", 30), window: false }),
      subj: k.person({ x: 248, y: 236, arms: ["point", "down"], mood: "wow", ...TEACHER_F }) + h.kid({ x: 66, y: 262, mood: "wow", ...ANA, arms: ["front", "front"] }) + h.desk(22, 204, 90) + h.kid({ x: 160, y: 262, mood: "wow", ...LUIS, arms: ["front", "front"] }) + h.desk(116, 204, 90) };
  },
  repetir_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.living({ frame: false }),
      subj: h.kid({ x: 80, y: 236, mood: "wow", ...ANA, arms: ["down", "out"] }) + h.speech(30, 50, 100, 38, "¡Hola!", 20) + k.L("M222,236 V150 M200,150 h44", P.wood, 5) + k.E(222, 236, 24, 6, P.wood)
        + k.E(222, 126, 20, 26, P.green) + k.C(228, 98, 14, P.green) + k.P("M238,96 q12,2 8,14 q-6,-4 -8,-6Z", P.gold) + k.E(212, 130, 10, 20, P.leafD, 10) + k.P("M214,150 l-8,30 l14,-6Z", P.red2) + k.D(`<circle cx="232" cy="96" r="2.6" fill="${P.ink}"/>`) + h.bubble(180, 30, 100, 38, "¡Hola!", 222, 82, 20) };
  },
  borrar_1: (k) => { const h = H(k), P = k.PAL, t = { x: 236, y: 236, arms: ["up", "down"], ...TEACHER_F };
    return { bg: h.cls({ board: false, window: false }),
      subj: h.board(14, 24, 230, 128, h.chalk(70, 74, "2+3=5", 22) + h.chalk(70, 112, "7-1=6", 22) + k.D(`<path d="M138,60 q30,-10 60,4 q-40,10 -60,20 q40,-6 62,8 q-40,12 -60,20" stroke="#f4f7fa" stroke-width="14" fill="none" opacity=".22" stroke-linecap="round"/>`)) + k.person(t) + k.R(178, 82, 30, 16, P.wood, 3) + k.R(178, 94, 30, 6, P.grayL, 2) };
  },
  borrar_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.tableTop({ ty: 60 }),
      subj: h.paper(30, 76, 240, 196, { lines: false }) + k.text(124, 168, "2 + 2 =", 40, P.ink) + k.D(`<text x="230" y="168" font-size="40" font-weight="800" fill="${P.ink}" opacity=".25" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">5</text><circle cx="208" cy="196" r="3" fill="${P.rose}"/><circle cx="222" cy="200" r="2.4" fill="${P.rose}"/><circle cx="244" cy="194" r="2.6" fill="${P.rose}"/>`)
        + k.g("rotate(-20 236 200)", h.eraser(236, 200, 1)) + h.hand(262, 214, 300, 300, P.red) };
  },
  corregir_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [20, 24, 170, 80], chalk: h.chalk(105, 72, "Exámenes", 18) }),
      subj: k.person({ x: 150, y: 268, arms: ["hold", "hold"], ...TEACHER_F }) + h.desk(20, 198, 260) + h.paper(124, 196, 52, 20, { lines: false }) + h.check(140, 206, .6) + h.cross(160, 206, .5)
        + h.pen(174, 192, 28, 120, P.red2, 6) + [0, 1, 2, 3, 4].map(i => k.R(34 + i, 184 - i * 5, 56, 6, P.white, 1)).join("") + k.food.apple(250, 192, .35) };
  },
  corregir_2: (k) => { const h = H(k), P = k.PAL, b = { x: 110, y: 268, arms: ["hold", "hold"], ...BOSS };
    return { bg: h.office({ wx: 120, ww: 80 }),
      subj: k.person(b) + h.tie(b) + h.officeDesk(10, 198, 200) + h.paper(84, 196, 52, 20, { lines: false }) + h.cross(100, 206, .5) + h.cross(118, 206, .5) + h.pen(134, 192, 28, 120, P.red2, 6)
        + k.person({ x: 250, y: 236, arms: ["down", "down"], mood: "sad", ...LUIS }) + h.drop(276, 96) };
  },
  facil_1: (k) => { const h = H(k), P = k.PAL;
    const cf = (i, j) => [[P.sky, P.gold], [P.grass, P.grass2]][j][i];
    return { bg: k.bg.living() ,
      subj: h.kid({ x: 92, y: 236, arms: ["up", "up"], mood: "laugh", ...LUIS }) + h.puzzle(150, 136, 2, 2, 50, cf) + k.R(240, 196, 46, 40, P.red2, 3) + k.text(263, 225, "4", 24, P.white) };
  },
  facil_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [20, 24, 150, 80], chalk: h.chalk(95, 72, "Mates", 22) }),
      subj: h.kid({ x: 150, y: 240, s: 1.25, arms: ["hold", "hold"], mood: "laugh", ...ANA }) + k.R(100, 152, 100, 72, P.white, 2) + k.text(140, 176, "1 + 1 = 2", 13, P.ink) + k.text(140, 198, "2 + 1 = 3", 13, P.ink) + h.check(184, 170, .7) + h.check(184, 192, .7) + k.text(150, 218, "10", 14, P.green) };
  },
  dificil_1: (k) => { const h = H(k), P = k.PAL;
    const cs = [P.red2, P.blue2, P.gold, P.teal, P.purple, P.orange, P.green, P.pink];
    let pcs = ""; for (let i = 0; i < 34; i++) pcs += h.piece(130 + ((i * 47) % 150), 160 + ((i * 29) % 70), 13, cs[i % 8], (i * 53) % 90);
    return { bg: k.bg.living(),
      subj: h.kid({ x: 76, y: 236, arms: ["head", "head"], mood: "angry", ...LUIS }) + pcs + k.R(226, 70, 60, 48, P.blue, 3) + k.text(256, 102, "1000", 18, P.white) + k.text(30, 80, "?", 26, P.red2) + k.text(120, 70, "?", 20, P.red2) };
  },
  dificil_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: false, window: false }),
      subj: h.board(14, 20, 272, 110, h.chalk(150, 62, "x² + 3y − √z =", 24) + h.chalk(150, 100, "(a + b)³ ÷ 7 = ?", 24)) + h.kid({ x: 150, y: 236, arms: ["head", "down"], mood: "sad", ...ANA }) + k.text(196, 168, "?", 28, P.red2) + k.text(100, 160, "?", 22, P.red2) };
  },
  inteligente_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [16, 24, 120, 76], chalk: h.chalk(76, 58, "√144", 18) + h.chalk(76, 86, "= 12", 18), window: true }),
      subj: h.bulb(150, 82, 1.2) + h.kid({ x: 150, y: 236, arms: ["down", "up"], mood: "laugh", ...ANA, glasses: true }) + k.R(220, 196, 50, 10, P.blue, 2) + k.R(222, 186, 46, 10, P.red2, 2) + k.R(218, 176, 52, 10, P.gold, 2) + k.R(216, 206, 56, 30, P.woodL, 3) };
  },
  inteligente_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.living(),
      subj: k.dog(96, 236, 1) + h.hat({ x: 96, y: 236 - 96 + 124 * 1.1, s: 1.1 }, "grad") + h.easel(212, 236, k.R(172, 104, 80, 70, "#3f6b55", 1) + h.chalk(212, 146, "2+2=4", 18)) };
  },
  trabajador_1: (k) => { const h = H(k), P = k.PAL, o = { x: 110, y: 236, arms: ["hold", "hold"], mood: "happy", skin: P.skin[3], hair: "short", hc: P.hair.black, top: P.red, bottom: P.blue, beard: true };
    return { bg: k.bg.street(),
      subj: k.person(o) + h.box(76, 194, 68, 44) + h.box(178, 236, 62, 50) + h.box(244, 236, 50, 44) + h.box(186, 186, 52, 40) + h.drop(144, 96) + h.drop(74, 100) };
  },
  trabajador_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.outdoor({ trees: false }),
      subj: k.R(20, 50, 120, 12, P.trunk, 4) + k.L("M70,60 V70", P.brownD, 3) + h.hive(70, 160, 1.2) + h.flower(190, 236, P.pink, 1.2) + h.flower(240, 236, P.purple, 1) + h.flower(150, 236, P.red2, .9)
        + h.bee(130, 110, 1.2) + h.bee(176, 150, 1.2) + h.bee(220, 120, 1.2) + h.bee(250, 170, 1.1) + h.bee(110, 180, 1) + k.D(`<path d="M138,112 q20,10 30,34 M184,150 q20,-30 30,-28" stroke="${P.ink}" stroke-width="1.6" stroke-dasharray="4 4" fill="none"/>`) };
  },
  importante_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.bedroom({ window: false, frame: false }),
      subj: h.calendar(120, 26, 168, 150, { head: "MAYO", nums: true, ring: 10 }) + k.text(198, 104, "!", 26, P.red2) + k.R(204, 188, 84, 22, P.paper, 3) + k.text(246, 204, "EXAMEN", 14, P.red2)
        + h.kid({ x: 66, y: 236, arms: ["down", "point"], mood: "wow", ...LUIS }) + h.drop(92, 106) };
  },
  importante_2: (k) => { const h = H(k), P = k.PAL, o = { x: 120, y: 236, arms: ["down", "out"], mood: "laugh", legs: "stand", skin: P.skin[2], hair: "short", hc: P.hair.black, top: P.red2, bottom: P.blue };
    return { bg: k.bg.park(),
      subj: k.person(o) + k.R(174, 112, 22, 50, P.blueL, 6) + k.R(178, 104, 14, 10, P.blue, 2) + k.R(176, 128, 18, 32, P.blue2, 4) + h.drop(96, 100) + h.drop(150, 96)
        + k.food.water(240, 236, 1) + k.text(240, 150, "!", 30, P.red2) };
  },
  despacio_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.park(),
      subj: h.tortoise(100, 236, 1.15) + k.line("M10,226 h12 M28,226 h8", P.grayD, 3) + h.rabbit(240, 220, 1) + h.motion(200, 190, 3, 30) };
  },
  despacio_2: (k) => { const h = H(k), P = k.PAL, g = { x: 96, y: 236, legs: "walk", arms: ["down", "down"], mood: "happy", skin: P.skin[0], hair: "bald", hc: P.hair.white, beard: true, glasses: true, top: P.brown, bottom: P.grayD };
    return { bg: k.bg.park(),
      subj: k.person(g) + k.L("M126,184 V236 M126,184 q0,-10 -10,-8", P.wood, 5) + h.kid({ x: 236, y: 236, legs: "run", arms: ["out", "up"], mood: "laugh", ...LUIS }) + h.motion(196, 140, 3, 26) };
  },
  mal_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.tableTop({ ty: 60 }),
      subj: h.noteOpen(150, 80, 260, 190, { c: P.red2, gap: 18 }) + k.text(80, 118, "Hola", 22, P.blue) + k.text(222, 118, "Luis", 22, P.blue) + h.scribble(40, 154, 90, P.ink, 3.4) + h.scribble(40, 190, 96, P.ink, 3.4) + h.scribble(176, 156, 90, P.ink, 3.4) + h.scribble(172, 196, 96, P.ink, 3.4) + k.E(100, 230, 12, 8, P.ink) + k.E(212, 236, 9, 6, P.ink) + h.cross(250, 240, 1.2) };
  },
  mal_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.office({ wx: 190, ww: 90 }),
      subj: k.person({ x: 86, y: 268, arms: ["head", "head"], mood: "angry", ...ANA, top: P.teal }) + h.officeDesk(20, 196, 260) + h.monitor(196, 197, 84) + h.cross(196, 148, 2.2) + k.E(190, 82, 18, 12, P.gray) + k.E(212, 70, 14, 10, P.grayL) + k.E(198, 56, 10, 8, P.grayL) };
  },
  silencio_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [14, 22, 150, 80], window: false }),
      subj: k.person({ x: 236, y: 236, arms: ["mouth", "down"], mood: "happy", ...TEACHER_F }) + h.kid({ x: 60, y: 262, mood: "laugh", ...LUIS, arms: ["up", "down"] }) + h.desk(16, 204, 90) + h.kid({ x: 154, y: 262, mood: "laugh", ...ANA, arms: ["front", "out"] }) + h.desk(110, 204, 90) + h.note(110, 130, .8) + h.note(30, 120, .8) + k.line("M180,140 l8,-8 M184,154 l10,0", P.ink, 2.4) };
  },
  silencio_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.bedroom({ window: false, frame: false }) + `<rect x="30" y="34" width="70" height="60" rx="4" fill="${P.paper}"/>` + h.nightWin(36, 40, 58, 48),
      subj: k.person({ x: 80, y: 236, arms: ["down", "mouth"], ...ANA, top: P.purple }) + h.crib(150, 236, 130) + k.head({ x: 196, y: 180, r: 16, mood: "sleep", hair: "kid", hc: P.hair.blond }) + k.R(204, 176, 70, 18, P.blueL, 8) + h.cribBars(150, 236, 130) + k.text(236, 140, "Z", 22, P.blue) + k.text(256, 116, "z", 16, P.blue) };
  },
  presente_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: false, window: true, wx: 120, wy: 30 }),
      subj: k.person({ x: 236, y: 236, arms: ["hold", "hold"], ...TEACHER_M }) + h.clipboard(236, 152, 34, 44) + h.bubble(194, 30, 86, 34, "¿Luis?", 230, 84, 17)
        + h.kid({ x: 76, y: 262, mood: "laugh", ...LUIS, arms: ["up", "down"] }) + h.desk(22, 204, 110) + h.bubble(16, 60, 118, 36, "¡Presente!", 70, 118, 17) };
  },
  presente_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.outdoor({ trees: false }) + h.tent(270, 206, 90, P.teal) + k.tree(30, 206, .6),
      subj: h.campfire(150, 240, 1) + k.person({ x: 226, y: 240, arms: ["hold", "hold"], hat: "cap", ...TEACHER_M, top: P.green }) + h.clipboard(226, 156, 32, 40)
        + h.kid({ x: 80, y: 244, mood: "laugh", ...LUIS, hat: "cap", arms: ["down", "up"] }) + h.bubble(30, 40, 124, 36, "¡Presente!", 92, 112, 18) };
  },
  levantar_la_mano_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [40, 22, 200, 80], chalk: h.chalk(140, 76, "¿ ? ?", 34), window: false }),
      subj: h.kid({ x: 54, y: 262, ...ANA, top: P.teal, arms: ["front", "front"] }) + h.desk(14, 204, 84) + h.kid({ x: 150, y: 262, mood: "laugh", ...LUIS, arms: ["down", "up"] }) + h.desk(108, 204, 84)
        + h.kid({ x: 246, y: 262, skin: P.skin[1], hair: "long", hc: P.hair.blond, top: P.purple, arms: ["front", "front"] }) + h.desk(202, 204, 84) + k.line("M196,118 l10,-6 M198,130 l12,0", P.ink, 2.4) };
  },
  levantar_la_mano_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.kitchen(),
      subj: k.person({ x: 56, y: 262, arms: ["up", "down"], mood: "laugh", skin: P.skin[2], hair: "long", hc: P.hair.black, top: P.red }) + h.kid({ x: 150, y: 262, arms: ["up", "up"], mood: "laugh", ...ANA }) + k.person({ x: 244, y: 262, arms: ["down", "up"], mood: "laugh", ...LUIS, beard: true, top: P.blue2 })
        + k.table(14, 200, 272, 16) + h.cake(150, 196, .95) };
  },
  tomar_apuntes_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: [16, 20, 268, 96], chalk: h.chalk(150, 58, "E = mc²", 26) + h.chalkLine("M40,90 h90 M160,90 h100", 3), window: false, wall: P.wallBlue }) + k.person({ x: 254, y: 196, s: .6, arms: ["down", "point"], ...TEACHER_M }),
      subj: k.person({ x: 150, y: 270, arms: ["hold", "hold"], skin: P.skin[3], hair: "short", hc: P.hair.black, top: P.gold, bottom: P.blue, glasses: true }) + h.desk(30, 200, 240) + h.noteOpen(150, 200, 100, 14, { c: P.blue, gap: 5 }) + h.pen(170, 188, 30, 120, P.blue, 6) + h.mug(66, 200, P.red) };
  },
  tomar_apuntes_2: (k) => { const h = H(k), P = k.PAL, o = { x: 106, y: 268, arms: ["hold", "hold"], ...ANA, hair: "long", top: P.teal };
    return { bg: k.bg.room({ wall: P.wall2, wx: 20 }) ,
      subj: k.person(o) + h.headset(o) + h.desk(20, 200, 260) + k.R(84, 198, 44, 18, "#fff6a8", 1) + k.line("M90,204 h30 M90,210 h24", P.grayD, 1.6) + h.pen(120, 190, 26, 120, P.blue, 5)
        + h.laptop(220, 202, 80, k.D(`<rect x="185" y="157" width="70" height="40" fill="${P.wallGreen}"/>`) + k.head({ x: 220, y: 176, r: 13, ...LUIS })) };
  },
  sacar_buena_nota_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.living(),
      subj: h.kid({ x: 150, y: 240, s: 1.25, arms: ["hold", "hold"], mood: "laugh", ...ANA }) + k.R(100, 152, 100, 76, P.white, 2) + k.text(150, 168, "NOTAS", 11, P.ink) + [["Mates", "10"], ["Lengua", "9"], ["Inglés", "10"]].map(([s, n], i) => k.text(128, 188 + i * 14, s, 10, P.grayD, 600) + k.text(180, 188 + i * 14, n, 12, P.green)).join("") + h.star(198, 154, 14)
        + h.confetti([[60, 80, P.gold], [240, 90, P.red2], [80, 150, P.teal], [230, 160, P.purple]]) };
  },
  sacar_buena_nota_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.kitchen(),
      subj: k.R(150, 50, 110, 186, P.white, 8) + k.R(150, 112, 110, 4, P.grayL, 0) + k.R(160, 120, 6, 30, P.grayL, 2) + k.R(160, 70, 6, 30, P.grayL, 2)
        + h.paper(176, 120, 70, 84, { title: "INGLÉS" }) + k.text(211, 178, "9", 34, P.green) + h.star(244, 124, 11) + k.C(211, 120, 6, P.red2)
        + h.kid({ x: 86, y: 236, arms: ["down", "point"], mood: "laugh", ...LUIS }) };
  },
  muy_bien_1: (k) => { const h = H(k), P = k.PAL;
    return { bg: h.cls({ board: false, window: false }),
      subj: h.board(14, 20, 180, 96, h.chalk(104, 78, "3 + 4 = 7", 28)) + h.check(176, 38, 1.4, P.gold) + k.person({ x: 240, y: 236, arms: ["front", "up"], mood: "laugh", ...TEACHER_F }) + h.bubble(206, 28, 90, 34, "¡Muy bien!", 246, 86, 15)
        + h.kid({ x: 100, y: 236, arms: ["up", "down"], mood: "laugh", ...ANA }) };
  },
  muy_bien_2: (k) => { const h = H(k), P = k.PAL;
    return { bg: k.bg.outdoor({ trees: false }),
      subj: h.goal(150, 214, 140, 90) + k.ball(212, 186, 14) + h.kid({ x: 80, y: 246, legs: "run", arms: ["up", "up"], mood: "laugh", ...LUIS, top: P.red2 }) + k.person({ x: 250, y: 250, s: .8, arms: ["up", "up"], mood: "laugh", ...TEACHER_M, glasses: false, top: P.blue })
        + h.bubble(150, 24, 110, 34, "¡Muy bien!", 238, 82, 16) };
  },
};
