// ¿Dónde está?: 30 words, 60 scenes. Helpers first (kit primitives only, so stickers get a clean border).

const H = (k) => {
  const P = k.PAL, D = k.D, h = {};

  // ---------- marks ----------
  h.arrow = (x1, y1, x2, y2, c = P.white, w = 6) => {
    const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return k.L(`M${x1},${y1} L${x2},${y2}`, c, w) + k.g(`rotate(${a} ${x2} ${y2})`, k.P(`M${x2 + 14},${y2} L${x2 - 4},${y2 - 12} L${x2 - 4},${y2 + 12}Z`, c));
  };
  h.dots = (d, c = P.white, w = 4) => D(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="1 11"/>`);
  h.motion = (x, y, n = 3, len = 26, c = P.ink) => k.line([...Array(n)].map((_, i) => `M${x},${y + i * 10} h${-len + i * 6}`).join(" "), c, 2.4);
  h.glow = (x, y, r, c = P.sun, o = .55) => D(`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`);
  h.zzz = (x, y, c = P.navy) => k.text(x, y, "z", 14, c) + k.text(x + 12, y - 14, "z", 18, c) + k.text(x + 26, y - 31, "Z", 24, c);
  // "no" sign over a dashed ghost of the missing thing
  h.no = (x, y, r = 34) => D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.red2}" stroke-width="6"/><path d="M${x - r * .7},${y - r * .7} L${x + r * .7},${y + r * .7}" stroke="${P.red2}" stroke-width="6" stroke-linecap="round"/>`);
  h.ghost = (d) => D(`<path d="${d}" fill="#ffffff55" stroke="${P.grayD}" stroke-width="2.6" stroke-dasharray="6 5" stroke-linejoin="round"/>`);
  h.heart = (x, y, s = 1, c = P.pink) => k.P(`M${x},${y + 10 * s} C${x - 16 * s},${y - 2 * s} ${x - 10 * s},${y - 16 * s} ${x},${y - 7 * s} C${x + 10 * s},${y - 16 * s} ${x + 16 * s},${y - 2 * s} ${x},${y + 10 * s}Z`, c);
  h.drop = (x, y, s = 1, c = P.blue2) => k.P(`M${x},${y - 9 * s} Q${x + 7 * s},${y} ${x},${y + 4 * s} Q${x - 7 * s},${y} ${x},${y - 9 * s}Z`, c);
  h.rain = (x0, x1, y0, y1) => { let g = ""; for (let x = x0, i = 0; x < x1; x += 22, i++) for (let y = y0 + (i % 2) * 18; y < y1; y += 40) g += h.drop(x, y, .9); return g; };

  // ---------- things ----------
  h.box = (x, base, w, hh, o = {}) => {
    const c = o.c || P.tan, t = base - hh;
    let g = "";
    if (o.open) g += k.P(`M${x + 4},${t} L${x + 16},${t - 10} H${x + w - 16} L${x + w - 4},${t}Z`, P.brown)
      + k.P(`M${x},${t} L${x - w * .2},${t - hh * .28} L${x + w * .2},${t - hh * .3} L${x + w * .28},${t}Z`, P.yellow)
      + k.P(`M${x + w},${t} L${x + w * 1.2},${t - hh * .28} L${x + w * .8},${t - hh * .3} L${x + w * .72},${t}Z`, P.yellow);
    if (o.inside) g += o.inside;
    g += k.R(x, t, w, hh, c, 3) + D(`<path d="M${x + w * .5 - 8},${t} v${hh * .32} h16 v${-hh * .32}" fill="${P.cream}" opacity=".7"/><path d="M${x + 8},${base - 12} h${w * .22}" stroke="${P.brown}" stroke-width="2.4" stroke-linecap="round"/>`);
    if (!o.open) g += k.R(x - 3, t - 6, w + 6, 10, P.yellow, 3) + D(`<rect x="${x + w * .5 - 8}" y="${t - 6}" width="16" height="10" fill="${P.cream}" opacity=".8"/>`);
    return g;
  };
  h.milk = (x, base, s = 1) => k.R(x - 14 * s, base - 46 * s, 28 * s, 46 * s, P.white, 2) + k.P(`M${x - 14 * s},${base - 46 * s} L${x - 8 * s},${base - 60 * s} H${x + 8 * s} L${x + 14 * s},${base - 46 * s}Z`, P.blueL) + k.R(x - 10 * s, base - 34 * s, 20 * s, 16 * s, P.blue2, 2) + D(`<circle cx="${x}" cy="${base - 26 * s}" r="${4 * s}" fill="${P.white}"/>`);
  h.fridge = (x, base, o = {}) => {
    const w = 104, hh = 196, t = base - hh;
    let g = k.R(x, t, w, hh, P.grayL, 8) + k.R(x + 6, t + 6, w - 12, hh - 12, P.cream, 4) + k.R(x + 6, t + 66, w - 12, 4, P.gray, 1) + k.R(x + 6, t + 124, w - 12, 4, P.gray, 1);
    g += (o.inside || "");
    g += k.P(`M${x + w},${t} L${x + w + 46},${t + 14} V${base - 10} L${x + w},${base}Z`, P.white) + k.R(x + w + 36, t + 60, 5, 46, P.gray, 2);
    return g;
  };
  h.vase = (x, base, c = P.blue2) => {
    let g = [[-26, -78, P.red2], [0, -96, P.gold], [24, -80, P.pink], [-12, -88, P.lilac], [12, -92, P.orange]].map(([dx, dy]) => k.L(`M${x},${base - 50} Q${x + dx * .4},${base - 70} ${x + dx},${base + dy}`, P.leafD, 3.4)).join("");
    g += [[-26, -78, P.red2], [0, -96, P.gold], [24, -80, P.pink], [-12, -88, P.lilac], [12, -92, P.orange]].map(([dx, dy, c2]) => h.flower(x + dx, base + dy, .8, c2)).join("");
    g += k.E(x - 14, base - 66, 6, 12, P.leaf, -40) + k.E(x + 16, base - 64, 6, 12, P.leaf, 40);
    return g + k.P(`M${x - 14},${base - 58} h28 q-2,10 8,22 q8,14 2,30 q-4,6 -12,6 h-24 q-8,0 -12,-6 q-6,-16 2,-30 q10,-12 8,-22Z`, c) + D(`<path d="M${x - 15},${base - 26} h30" stroke="${P.white}" stroke-width="3" opacity=".6"/>`);
  };
  h.flower = (x, y, s = 1, c = P.pink) => [0, 72, 144, 216, 288].map(a => { const r = a * Math.PI / 180; return k.C(x + Math.cos(r) * 7 * s, y + Math.sin(r) * 7 * s, 6 * s, c); }).join("") + k.C(x, y, 5 * s, P.gold);
  h.bush = (x, base, s = 1, c = P.pink) => k.C(x - 12 * s, base - 12 * s, 14 * s, P.leafD) + k.C(x + 12 * s, base - 12 * s, 14 * s, P.leafD) + k.C(x, base - 22 * s, 15 * s, P.leaf) + h.flower(x - 9 * s, base - 22 * s, .6 * s, c) + h.flower(x + 10 * s, base - 14 * s, .6 * s, c);
  h.wardrobe = (x, base, w = 110, hh = 170, c = P.woodL) => k.R(x, base - hh, w, hh, c, 4) + k.R(x - 4, base - hh - 8, w + 8, 10, P.wood, 3) + k.R(x + 6, base - hh + 8, w / 2 - 9, hh - 24, P.woodLL, 3) + k.R(x + w / 2 + 3, base - hh + 8, w / 2 - 9, hh - 24, P.woodLL, 3) + k.C(x + w / 2 - 8, base - hh / 2, 4, P.gold) + k.C(x + w / 2 + 8, base - hh / 2, 4, P.gold) + k.R(x + 6, base - 10, 10, 10, P.wood, 2) + k.R(x + w - 16, base - 10, 10, 10, P.wood, 2);
  h.house = (x, base, w = 150, hh = 110, c = P.wall2, roof = P.red2) => k.R(x, base - hh, w, hh, c, 3) + k.P(`M${x - 14},${base - hh + 4} L${x + w / 2},${base - hh - w * .42} L${x + w + 14},${base - hh + 4}Z`, roof) + k.R(x + w * .66, base - hh - w * .34, 18, 34, P.brownD, 2)
    + k.R(x + w * .4, base - 62, w * .22, 62, P.wood, 3) + k.C(x + w * .58, base - 32, 3, P.gold) + h.pane(x + w * .1, base - hh + 18, w * .22, 30) + h.pane(x + w * .68, base - hh + 18, w * .22, 30);
  h.pane = (x, y, w, hh, view = P.blueL, inside = "") => k.R(x, y, w, hh, P.paper, 2) + k.R(x + 4, y + 4, w - 8, hh - 8, view, 1) + inside + k.R(x + w / 2 - 1.5, y + 4, 3, hh - 8, P.paper, 1) + k.R(x + 4, y + hh / 2 - 1.5, w - 8, 3, P.paper, 1);
  h.cage = (x, base, c = P.gold) => {
    const w = 96, hh = 120, t = base - hh;
    let g = k.P(`M${x - w / 2},${t + 40} Q${x - w / 2},${t} ${x},${t} Q${x + w / 2},${t} ${x + w / 2},${t + 40}Z`, "#ffffff44");
    g += k.R(x - w / 2 - 6, base - 12, w + 12, 14, P.wood, 4) + k.C(x, t - 10, 9, "none") ;
    return g;
  };
  h.cageBars = (x, base, c = P.gold) => {
    const w = 96, hh = 120, t = base - hh;
    return k.L(`M${x},${t - 2} v-12`, c, 3) + k.D(`<circle cx="${x}" cy="${t - 20}" r="7" fill="none" stroke="${c}" stroke-width="3.5"/>`)
      + k.L([...Array(7)].map((_, i) => { const xx = x - w / 2 + i * w / 6; const top = t + 40 - Math.sqrt(Math.max(0, 1 - ((xx - x) / (w / 2)) ** 2)) * 40; return `M${xx},${base - 12} V${top}`; }).join(" ") + ` M${x - w / 2},${t + 40} Q${x - w / 2},${t} ${x},${t} Q${x + w / 2},${t} ${x + w / 2},${t + 40}`, c, 3)
      + k.L(`M${x - w / 2},${base - 50} H${x + w / 2}`, c, 3) + k.R(x - w / 2 - 6, base - 12, w + 12, 14, P.wood, 4);
  };
  h.bowl = (x, base, c = P.red2, water = true) => k.P(`M${x - 30},${base - 20} h60 l-8,20 h-44Z`, c) + (water ? k.E(x, base - 20, 28, 5, P.blueL) : "") + D(`<path d="M${x - 24},${base - 9} h48" stroke="${P.white}" stroke-width="2.4" opacity=".6"/>`);
  h.fishbowl = (x, base, water = true) => k.P(`M${x - 22},${base - 92} h44 q-2,6 6,14 q24,22 18,50 q-6,28 -46,28 q-40,0 -46,-28 q-6,-28 18,-50 q8,-8 6,-14Z`, "#e3f2fa") + (water ? k.P(`M${x - 42},${base - 52} q42,-8 84,0 q2,22 -8,34 q-12,18 -34,18 q-22,0 -34,-18 q-10,-12 -8,-34Z`, P.blueL) : "") + D(`<path d="M${x - 30},${base - 64} q-8,16 -4,32" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`);
  h.gift = (x, base, s = 1, c = P.red2, rib = P.gold) => k.R(x - 26 * s, base - 44 * s, 52 * s, 44 * s, c, 3) + k.R(x - 30 * s, base - 54 * s, 60 * s, 14 * s, c, 3) + k.R(x - 5 * s, base - 54 * s, 10 * s, 54 * s, rib, 1) + k.E(x - 11 * s, base - 60 * s, 11 * s, 7 * s, rib, -25) + k.E(x + 11 * s, base - 60 * s, 11 * s, 7 * s, rib, 25) + k.C(x, base - 58 * s, 5 * s, rib);
  h.bike = (x, base, c = P.teal, s = 1) => {
    const r = 26 * s, bx = x - 44 * s, fx = x + 44 * s, wy = base - r;
    const wheel = (cx) => k.D(`<circle cx="${cx}" cy="${wy}" r="${r}" fill="none" stroke="${P.dark}" stroke-width="${6 * s}"/><circle cx="${cx}" cy="${wy}" r="${4 * s}" fill="${P.grayD}"/><path d="M${cx - r},${wy} h${2 * r} M${cx},${wy - r} v${2 * r}" stroke="${P.grayL}" stroke-width="1.4"/>`) + (k.sil ? k.C(cx, wy, r, "#fff") : "");
    return wheel(bx) + wheel(fx) + k.L(`M${bx},${wy} L${x - 6 * s},${wy} L${x + 26 * s},${wy - 40 * s} L${x - 14 * s},${wy - 40 * s} Z M${x - 6 * s},${wy} L${x - 18 * s},${wy - 50 * s} M${fx},${wy} L${x + 30 * s},${wy - 56 * s}`, c, 6 * s)
      + k.R(x - 30 * s, wy - 56 * s, 26 * s, 8 * s, P.dark, 4) + k.L(`M${x + 30 * s},${wy - 56 * s} l${-6 * s},${-8 * s} h${14 * s}`, P.dark, 5 * s);
  };
  h.ladder = (x1, y1, x2, y2, c = P.woodLL, n = 7) => {
    const dx = 26; let g = k.L(`M${x1},${y1} L${x2},${y2}`, c, 7) + k.L(`M${x1 + dx},${y1} L${x2 + dx},${y2}`, c, 7);
    for (let i = 1; i < n; i++) { const t = i / n, xa = x1 + (x2 - x1) * t, ya = y1 + (y2 - y1) * t; g += k.L(`M${xa},${ya} h${dx}`, c, 5); }
    return g;
  };
  h.bone = (x, y, s = 1, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 18 * s, y - 4 * s, 36 * s, 8 * s, P.paper, 3) + k.C(x - 19 * s, y - 5 * s, 6 * s, P.paper) + k.C(x - 19 * s, y + 5 * s, 6 * s, P.paper) + k.C(x + 19 * s, y - 5 * s, 6 * s, P.paper) + k.C(x + 19 * s, y + 5 * s, 6 * s, P.paper));
  h.boat = (x, y, c = P.red2, s = 1) => k.P(`M${x - 46 * s},${y - 16 * s} h${92 * s} l${-16 * s},${20 * s} h${-60 * s}Z`, c) + k.R(x - 2 * s, y - 80 * s, 4 * s, 64 * s, P.wood, 1) + k.P(`M${x + 3 * s},${y - 78 * s} L${x + 40 * s},${y - 22 * s} H${x + 3 * s}Z`, P.white) + k.P(`M${x - 3 * s},${y - 66 * s} L${x - 30 * s},${y - 22 * s} H${x - 3 * s}Z`, P.cream);
  h.island = (x, y, s = 1) => k.E(x, y, 44 * s, 12 * s, "#f0d9a8") + k.L(`M${x - 4 * s},${y - 6 * s} Q${x - 8 * s},${y - 40 * s} ${x + 6 * s},${y - 66 * s}`, P.trunk, 7 * s) + [-60, -20, 20, 60, 160].map(a => k.E(x + 6 * s + Math.cos(a * Math.PI / 180) * 18 * s, y - 66 * s + Math.sin(a * Math.PI / 180) * 6 * s, 22 * s, 6 * s, P.leaf, a / 2)).join("");
  h.rock = (x, base, w = 90, hh = 60) => k.P(`M${x - w / 2},${base} Q${x - w / 2 + 6},${base - hh * .7} ${x - w * .2},${base - hh} Q${x + w * .1},${base - hh - 8} ${x + w * .35},${base - hh * .75} Q${x + w / 2},${base - hh * .4} ${x + w / 2},${base}Z`, P.gray) + D(`<path d="M${x - w * .2},${base - hh * .7} q10,-6 22,0" stroke="${P.grayL}" stroke-width="3" fill="none"/>`);
  h.balloon = (x, y, c = P.red2) => k.line(`M${x},${y + 30} q-8,20 4,40 q8,16 -2,30`, P.grayD, 1.6) + k.E(x, y, 22, 28, c) + k.P(`M${x - 5},${y + 32} h10 l-5,-6Z`, c) + D(`<ellipse cx="${x - 8}" cy="${y - 10}" rx="5" ry="9" fill="#fff" opacity=".45"/>`);
  h.plane = (x, y, s = 1, c = P.white) => k.P(`M${x - 50 * s},${y} q0,-10 12,-10 h64 q18,0 26,10 q-8,8 -26,8 h-64 q-12,0 -12,-8Z`, c) + k.P(`M${x - 4 * s},${y - 2 * s} l${-22 * s},${30 * s} h${14 * s} l${30 * s},${-28 * s}Z`, P.blue2) + k.P(`M${x - 40 * s},${y - 8 * s} l${-10 * s},${-22 * s} h${12 * s} l${14 * s},${20 * s}Z`, P.red2) + D([0, 1, 2, 3].map(i => `<circle cx="${x + (2 + i * 12) * s}" cy="${y - 3 * s}" r="${2.6 * s}" fill="${P.blue2}"/>`).join(""));
  h.goal = (x, base, w = 80, hh = 64) => k.L(`M${x},${base} V${base - hh} H${x + w} V${base}`, P.white, 6) + D(`<path d="${[...Array(6)].map((_, i) => `M${x + i * w / 5},${base - hh} v${hh}`).join(" ")} ${[...Array(5)].map((_, i) => `M${x},${base - hh + i * hh / 4} h${w}`).join(" ")}" stroke="#ffffffaa" stroke-width="1.4"/>`);
  h.dogBed = (x, base, w = 120) => k.E(x, base - 12, w / 2, 18, P.red2) + k.E(x, base - 16, w / 2 - 12, 10, P.rose);
  h.umbrella = (x, y, r = 46) => `M${x - r},${y} A${r},${r * .8} 0 0 1 ${x + r},${y} q${-r / 6},-8 ${-r / 3},0 q${-r / 6},-8 ${-r / 3},0 q${-r / 6},-8 ${-r / 3},0 q${-r / 6},-8 ${-r / 3},0 q${-r / 6},-8 ${-r / 3},0 q${-r / 6},-8 ${-r / 3},0 Z M${x},${y} v${r * .9} q0,10 -10,10`;
  h.sugarBowl = (x, base) => `M${x - 26},${base - 34} h52 q0,34 -26,34 q-26,0 -26,-34Z M${x - 20},${base - 34} q20,-16 40,0 M${x - 4},${base - 44} h8 v-6 h-8Z`;
  h.cupS = (x, y, c = P.paper, fill = P.brown) => k.P(`M${x - 24},${y - 44} h48 v26 q0,20 -20,20 h-8 q-20,0 -20,-20Z`, c) + k.L(`M${x + 22},${y - 34} q16,0 14,13 q-2,11 -16,9`, c, 6) + k.E(x, y - 44, 22, 4, fill) + k.E(x, y + 1, 34, 6, P.white);
  h.glass = (x, base, s = 1) => k.P(`M${x - 20 * s},${base - 70 * s} h${40 * s} l${-5 * s},${70 * s} h${-30 * s}Z`, "#e8f4fa") + k.P(`M${x - 17 * s},${base - 52 * s} h${34 * s} l${-3.8 * s},${50 * s} h${-26.4 * s}Z`, P.blue2) + D(`<path d="M${x - 11 * s},${base - 46 * s} v${34 * s}" stroke="#fff" stroke-width="${3 * s}" opacity=".6" stroke-linecap="round"/>`);
  h.jug = (x, base, rot = 0) => k.g(`rotate(${rot} ${x} ${base - 30})`, k.P(`M${x - 18},${base - 56} h30 l8,-6 v10 l-4,4 v48 h-34Z`, P.white) + k.L(`M${x - 18},${base - 44} q-14,4 -12,16 q2,10 12,8`, P.white, 5));
  h.counter = (x, y, w, hh = 300 - y, c = P.woodL) => k.R(x, y, w, 12, c, 3) + k.R(x + 6, y + 12, w - 12, hh, P.wood, 2);
  h.shelf = (x, y, w) => k.R(x, y, w, 8, P.woodL, 2) + k.R(x + 10, y + 8, 6, 12, P.wood, 1) + k.R(x + w - 16, y + 8, 6, 12, P.wood, 1);
  h.books = (x, base, list) => { let g = "", xx = x; for (const [w, hh, c] of list) { g += k.book(xx, base, w, hh, c); xx += w + 2; } return g; };
  h.rug = (x, y, w, c = P.lilac) => k.flat(`<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="12" fill="${c}" opacity=".9"/>`);
  h.bigTree = (x, base, s = 1) => k.R(x - 28 * s, base - 150 * s, 56 * s, 150 * s, P.trunk, 10) + k.C(x, base - 180 * s, 60 * s, P.leaf) + k.C(x - 52 * s, base - 150 * s, 40 * s, P.leafD) + k.C(x + 54 * s, base - 152 * s, 42 * s, P.leaf) + k.C(x + 10 * s, base - 222 * s, 38 * s, P.leafD);
  h.finish = (x, base) => k.R(x - 4, base - 120, 8, 120, P.white, 2) + k.R(x - 4, base - 150, 8, 40, P.white, 2) + D([...Array(4)].map((_, r) => [...Array(4)].map((_, c) => (r + c) % 2 ? "" : `<rect x="${x + 4 + c * 10}" y="${base - 150 + r * 10}" width="10" height="10" fill="${P.ink}"/>`).join("")).join("")) + k.R(x + 4, base - 150, 40, 40, "#ffffff00", 0) + D(`<rect x="${x + 4}" y="${base - 150}" width="40" height="40" fill="none" stroke="${P.ink}" stroke-width="2"/>`);
  h.flag = (x, base) => k.R(x - 3, base - 130, 6, 130, P.grayD, 2) + k.P(`M${x + 3},${base - 130} h44 v32 h-44Z`, P.white) + D([...Array(3)].map((_, r) => [...Array(4)].map((_, c) => (r + c) % 2 ? "" : `<rect x="${x + 3 + c * 11}" y="${base - 130 + r * 10.7}" width="11" height="10.7" fill="${P.ink}"/>`).join("")).join(""));
  h.backpack = (x, y, c = P.red) => k.R(x - 12, y - 18, 24, 34, c, 8) + k.R(x - 8, y - 4, 16, 12, P.redD, 4);
  h.sideHead = (x, y, r, o = {}) => k.head({ x, y, r, ...o });
  h.leash = (x1, y1, x2, y2) => k.line(`M${x1},${y1} Q${(x1 + x2) / 2},${Math.max(y1, y2) + 24} ${x2},${y2}`, P.red2, 3);
  h.board = (x, y, w, hh) => k.R(x, y, w, hh, P.woodL, 4) + k.R(x + 6, y + 6, w - 12, hh - 12, "#3f6b55", 2);
  h.queuePerson = (x, o) => k.person({ x, y: 236, s: .72, ...o });
  return h;
};

// a two-floor house cut open: bedroom upstairs, kitchen downstairs, stairs between
const cutaway = (k, h, lit) => {
  const P = k.PAL;
  const up = lit === "up" ? P.wall : P.wall3, dn = lit === "down" ? P.wallBlue : P.wall3;
  let g = k.P(`M24,72 L150,12 L276,72Z`, P.red2) + k.R(30, 70, 240, 170, P.wall2, 3) + k.R(38, 78, 224, 72, up, 2) + k.R(38, 158, 224, 74, dn, 2) + k.R(30, 150, 240, 8, P.wood, 2);
  // stairs (right side)
  g += [...Array(5)].map((_, i) => k.R(196 + i * 13, 218 - i * 15, 66 - i * 13, 14, P.woodL, 1)).join("");
  // bedroom: bed, lamp glow
  g += k.R(52, 104, 10, 46, P.wood, 3) + k.R(56, 124, 96, 18, P.woodL, 4) + k.R(56, 116, 96, 12, P.white, 5) + k.R(86, 112, 66, 16, P.purple, 6) + k.E(72, 112, 13, 7, P.paper) + k.R(58, 140, 6, 10, P.wood, 1) + k.R(144, 140, 6, 10, P.wood, 1);
  g += k.D(`<rect x="170" y="90" width="26" height="22" fill="${P.blueL}" stroke="${P.paper}" stroke-width="3"/>`);
  // kitchen: counter, stove, pot
  g += k.R(48, 196, 90, 36, P.woodLL, 3) + k.R(48, 192, 90, 6, P.grayL, 2) + k.R(86, 182, 26, 12, P.grayD, 3) + k.R(84, 180, 30, 4, P.dark, 2) + k.R(150, 172, 26, 30, P.white, 3) + k.D(`<path d="M155,180 h16" stroke="${P.grayL}" stroke-width="2"/>`);
  return g;
};

export default {
  // ---------- en ----------
  en_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.kitchen() + h.counter(0, 196, 70),
      subj: h.fridge(100, 236, { inside: h.milk(130, 136, 1.15) + k.food.cheese(178, 136, .7) + k.food.apple(130, 192, .5) + k.food.apple(156, 196, .45, P.leaf) + k.food.carrot(186, 194, .7) + k.food.egg(170, 74, .4) }) + k.person({ x: 266, y: 236, s: .8, top: P.teal, hair: "bun", hc: P.hair.black, arms: ["point", "hip"], skin: P.skin[2] }),
    };
  },
  en_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.living({ window: true }),
      subj: k.table(60, 176, 180, 40) + k.g(`translate(150 176) scale(1.45) translate(-150 -176)`, h.vase(150, 176, P.blue2)) + k.cup(214, 176, P.red2),
    };
  },
  // ---------- sobre ----------
  sobre_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ frame: true }) + k.lamp(260, 236),
      subj: k.table(60, 150, 180, 66) + k.R(80, 136, 120, 14, P.red2, 3) + k.R(84, 128, 112, 10, P.paper, 1) + k.D(`<path d="M88,131 h104 M88,135 h104" stroke="${P.grayL}" stroke-width="1"/>`) + k.R(80, 120, 120, 10, P.red2, 3) + k.R(170, 120, 8, 36, P.gold, 1) + k.R(96, 102, 90, 18, P.blue, 3) + k.R(100, 96, 82, 8, P.paper, 1) + k.R(96, 88, 90, 9, P.blue, 3) + k.chair(20, 236, P.woodLL),
    };
  },
  sobre_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.living() + k.lamp(270, 236),
      subj: k.sofa(60, 236, 180, P.blue2) + k.cat(150, 187, 1.05, P.orange) + h.zzz(184, 108),
    };
  },
  // ---------- encima de ----------
  encima_de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.bedroom({ wx: 30, wy: 60 }) + k.plant(260, 236, .8),
      subj: h.wardrobe(110, 236, 120, 160) + k.cat(170, 68, .8, P.gray) + k.person({ x: 66, y: 236, s: .82, top: P.red, arms: ["down", "up"], mood: "wow", hair: "short" }),
    };
  },
  encima_de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.tree(266, 230, .6),
      subj: h.house(70, 232, 160, 104) + k.bird(150, 50, 1.4, P.blue2) + h.bush(48, 236, 1, P.pink),
    };
  },
  // ---------- debajo de ----------
  debajo_de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.kitchen() + k.chair(250, 236, P.woodLL, true),
      subj: k.table(40, 120, 220, 96) + k.plate(110, 120, 60) + k.cup(196, 120, P.teal) + k.dog(150, 236, .78, P.tan, P.brown),
    };
  },
  debajo_de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.classroom() + k.table(196, 150, 100, 66),
      subj: k.chair(60, 236, P.red) + k.ball(92, 218, 17, P.gold) + k.person({ x: 170, y: 236, s: .72, age: "kid", top: P.teal, arms: ["point", "down"], hair: "kid", hc: P.hair.black, skin: P.skin[3] }),
    };
  },
  // ---------- delante de ----------
  delante_de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.tree(30, 210, .6),
      subj: h.house(60, 210, 180, 120, P.yellow, P.red2) + k.car(150, 254, P.blue2, 1.25),
    };
  },
  delante_de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.classroom() + k.text(115, 76, "a b c", 26, P.white) + k.D(`<path d="M50,104 h120" stroke="#fff" stroke-width="2" opacity=".6"/>`),
      subj: k.person({ x: 115, y: 250, s: .95, age: "kid", top: P.pink, hair: "pony", hc: P.hair.brown, arms: ["wave", "down"], dress: true }),
    };
  },
  // ---------- detrás de ----------
  detras_de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park({ trees: false }),
      subj: k.head({ x: 174, y: 150, r: 19, hair: "kid", hc: P.hair.red, mood: "laugh" }) + k.E(166, 234, 11, 5, P.red2) + h.bigTree(130, 236, .9) + k.C(152, 162, 7, P.skin[0]) + k.C(151, 180, 7, P.skin[0]) + k.ball(60, 222, 14, P.red2),
    };
  },
  detras_de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: true }),
      subj: k.cat(150, 236, 1.7, P.gray) + k.sofa(60, 236, 180, P.red) + k.L(`M242,220 C268,220 274,190 262,176`, P.gray, 10),
    };
  },
  // ---------- al lado de ----------
  al_lado_de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: k.person({ x: 110, y: 236, s: .95, age: "kid", top: P.purple, hair: "long", hc: P.hair.black, dress: true, arms: ["down", "out"], skin: P.skin[1] }) + k.dog(196, 236, .62, P.brown, P.brownD),
    };
  },
  al_lado_de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ frame: true, window: true }),
      subj: k.sofa(40, 236, 150, P.teal) + k.plant(242, 236, 1.5),
    };
  },
  // ---------- entre ----------
  entre_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: k.person({ x: 66, y: 236, s: .95, top: P.blue, hair: "short", beard: true, arms: ["down", "hold"] }) + k.person({ x: 234, y: 236, s: .95, top: P.red2, hair: "long", hc: P.hair.blond, dress: true, arms: ["hold", "down"] }) + k.person({ x: 150, y: 236, s: .92, age: "kid", top: P.gold, hair: "kid", arms: ["out", "out"] }),
    };
  },
  entre_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.living() + h.rug(150, 252, 280),
      subj: k.dog(60, 240, .6, P.brown, P.brownD) + k.dog(240, 240, .6, P.tan, P.brown) + k.cat(150, 240, .8, P.orange) + h.zzz(168, 140),
    };
  },
  // ---------- dentro de ----------
  dentro_de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: true }),
      subj: h.box(90, 240, 120, 90, { open: true, inside: k.cat(150, 196, 1.0, P.orange) }) + k.ball(240, 222, 14, P.red2),
    };
  },
  dentro_de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wallGreen, window: false, frame: true }) + k.window(206, 50),
      subj: k.R(126, 178, 48, 58, P.woodL, 3) + h.cage(150, 182) + k.bird(150, 140, 1.4, P.gold) + h.cageBars(150, 182),
    };
  },
  // ---------- fuera de ----------
  fuera_de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false, sun: false }) + h.rain(10, 300, 10, 200),
      subj: h.house(30, 234, 150, 120, P.wall2, P.blue) + k.cat(54, 166, .3, P.orange) + k.dog(232, 236, .6, P.tan, P.brown),
    };
  },
  fuera_de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.kitchen() + h.counter(0, 196, 300),
      subj: h.fishbowl(92, 196) + k.fish(206, 180, 1.4, P.orange) + h.drop(178, 158, 1.2) + h.drop(232, 152, 1) + h.drop(196, 146, .9) + k.line(`M118,110 Q160,70 190,160`, P.grayD, 2) ,
    };
  },
  // ---------- aquí ----------
  aqui_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: k.person({ x: 90, y: 236, s: 1, top: P.teal, hair: "pony", hc: P.hair.brown, arms: ["down", "point"], mood: "happy", skin: P.skin[1] }) + k.dog(220, 240, .62, P.brown, P.brownD) + h.motion(270, 160, 3, 26),
    };
  },
  aqui_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.wall3}"/>` + k.window(30, 40, 90, 70) + h.counter(0, 236, 300),
      subj: k.person({ x: 150, y: 262, s: 1.1, top: P.navy, hair: "short", hc: P.hair.black, arms: ["front", "front"] }) + k.R(104, 214, 92, 10, P.grayL, 4) + h.cupS(150, 212, P.white, P.brown) + k.C(102, 220, 7, P.skin[0]) + k.C(198, 220, 7, P.skin[0]),
    };
  },
  // ---------- allí ----------
  alli_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }),
      subj: k.person({ x: 70, y: 252, s: 1, top: P.red, hair: "short", arms: ["down", "point"], bottom: P.blue }) + h.house(220, 196, 56, 42, P.yellow, P.red2) + h.dots(`M146,148 Q190,130 214,150`, P.white, 4),
    };
  },
  alli_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ sun: false }),
      subj: k.person({ x: 80, y: 250, s: .92, age: "kid", top: P.gold, hair: "kid", hc: P.hair.black, arms: ["down", "up"], mood: "wow", skin: P.skin[3] }) + h.plane(220, 70, .9) + h.dots(`M132,96 Q150,78 166,74`, P.white, 4),
    };
  },
  // ---------- arriba ----------
  arriba_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }),
      subj: cutaway(k, h, "up") + h.glow(100, 112, 46, P.sun, .5) + k.person({ x: 120, y: 232, s: .48, top: P.teal, hair: "short", arms: ["down", "up"] }) + h.arrow(150, 200, 150, 168, P.red2, 5),
    };
  },
  arriba_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: k.person({ x: 130, y: 248, s: 1, top: P.purple, hair: "long", hc: P.hair.red, dress: true, arms: ["down", "up"], mood: "wow" }) + h.balloon(234, 56, P.red2) + h.arrow(230, 220, 230, 150, P.white, 5),
    };
  },
  // ---------- abajo ----------
  abajo_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }),
      subj: cutaway(k, h, "down") + h.glow(100, 196, 46, P.sun, .5) + k.person({ x: 182, y: 150, s: .48, top: P.red, hair: "bun", hc: P.hair.black }) + h.arrow(150, 126, 150, 164, P.red2, 5),
    };
  },
  abajo_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ window: false }) + [...Array(6)].map((_, i) => k.R(60 + i * 30, 236 - (6 - i) * 24, 300, 24, P.woodL, 2)).join(""),
      subj: k.person({ x: 250, y: 92, s: .6, top: P.teal, hair: "short", arms: ["down", "down"] }) + k.dog(48, 236, .55, P.tan, P.brown) + h.arrow(206, 50, 86, 120, P.red2, 4),
    };
  },
  // ---------- con ----------
  con_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: k.person({ x: 100, y: 240, s: 1, top: P.red, hair: "short", hc: P.hair.black, legs: "walk", arms: ["down", "out"], skin: P.skin[2] }) + k.dog(218, 240, .62, P.brown, P.brownD) + h.leash(162, 148, 210, 172) + h.heart(156, 60, 1.2),
    };
  },
  con_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.wall3}"/>` + k.window(200, 40, 80, 64) + h.counter(0, 214, 300),
      subj: h.cupS(120, 210, P.white, "#c79a6b") + k.R(40, 176, 26, 34, P.gold, 3) + k.D(`<path d="M44,186 h18 M44,196 h18" stroke="${P.white}" stroke-width="2"/>`) + k.g(`rotate(-35 190 150)`, k.P(`M170,120 h40 v64 q0,10 -10,10 h-20 q-10,0 -10,-10Z`, P.white) + k.R(170, 130, 40, 14, P.blue2, 1) + k.L(`M210,140 q18,4 14,22 q-4,14 -14,12`, P.white, 6) + k.P(`M170,120 l-12,-8 h14Z`, P.white)) + k.D(`<path d="M142,138 Q126,146 124,166" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`),
    };
  },
  // ---------- sin ----------
  sin_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.wall3}"/>` + k.window(30, 40, 80, 64) + h.counter(0, 214, 300),
      subj: h.cupS(100, 210, P.white, "#b5702f") + k.D(`<path d="M92,150 q-6,-8 0,-16 q6,-8 0,-16 M108,150 q-6,-8 0,-16 q6,-8 0,-16" stroke="#fff" stroke-width="3" fill="none"/>`) + h.ghost(`M190,206 h48 v-52 q0,-6 -6,-6 h-36 q-6,0 -6,6Z M186,148 h56 v-12 h-56Z`) + k.text(214, 184, "AZÚCAR", 11, P.grayD) + h.no(214, 172, 50) + k.line(`M116,166 q14,6 16,28`, P.white, 1.6) + k.R(128, 192, 10, 12, P.gold, 1),
    };
  },
  sin_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.street() + `<rect width="300" height="300" fill="${P.navy}" opacity=".25"/>` + h.rain(6, 300, 6, 230),
      subj: k.D(`<path d="${h.umbrella(150, 64, 56)}" fill="#ffffff66" stroke="#fff" stroke-width="3.5" stroke-dasharray="7 5"/>`) + h.no(150, 60, 56) + k.person({ x: 150, y: 266, s: .95, top: P.gold, hair: "short", arms: ["head", "head"], mood: "sad" }),
    };
  },
  // ---------- para ----------
  para_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.living() + k.D(`<path d="M20,20 Q80,40 150,22 T290,26" stroke="${P.pink}" stroke-width="3" fill="none"/>`) + [40, 90, 140, 190, 240].map((x, i) => k.P(`M${x},${24 + (i % 2) * 6} l10,22 l10,-22Z`, [P.gold, P.teal, P.red2, P.lilac, P.orange][i])).join(""),
      subj: k.person({ x: 82, y: 240, s: .95, top: P.blue2, hair: "short", arms: ["down", "out"] }) + h.gift(150, 156, .9, P.red2) + k.person({ x: 224, y: 240, s: .95, top: P.pink, hair: "bun", hc: P.hair.black, dress: true, arms: ["out", "down"], mood: "laugh", skin: P.skin[3] }),
    };
  },
  para_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.kitchen(),
      subj: k.person({ x: 70, y: 240, s: .95, top: P.teal, hair: "long", hc: P.hair.brown, dress: true, arms: ["down", "out"] }) + h.bowl(150, 240, P.red2) + h.arrow(138, 170, 176, 196, P.red2, 4) + k.dog(232, 240, .6, P.brown, P.brownD),
    };
  },
  // ---------- por ----------
  por_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ window: false, frame: false }) + k.sofa(30, 236, 120, P.blue2),
      subj: k.R(160, 50, 120, 110, P.paper, 4) + k.R(168, 58, 104, 94, P.sky, 2) + k.D(`<path d="M168,128 Q220,112 272,126 V152 H168Z" fill="${P.grass}"/>`) + k.cat(220, 152, .9, P.orange) + k.R(152, 156, 136, 10, P.woodLL, 2) + h.arrow(200, 186, 120, 212, P.red2, 5),
    };
  },
  por_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.D(`<path d="M-10,300 C40,250 260,250 310,200" stroke="${P.tan}" stroke-width="34" fill="none"/>`) + k.tree(40, 200, .6) + k.tree(250, 190, .5) + h.bush(200, 206, .8),
      subj: k.person({ x: 116, y: 262, s: .82, top: P.red2, hair: "short", legs: "walk", arms: ["down", "hold"] }) + k.person({ x: 176, y: 252, s: .82, top: P.teal, hair: "long", hc: P.hair.blond, dress: true, legs: "walk", arms: ["hold", "down"] }) + h.dots(`M60,290 C110,262 200,252 280,214`, P.white, 4),
    };
  },
  // ---------- de ----------
  de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.kitchen() + h.counter(0, 214, 300),
      subj: h.glass(150, 210, 1.7) + h.drop(222, 110, 1.4) + h.drop(80, 130, 1.1),
    };
  },
  de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.street(),
      subj: h.bike(170, 254, P.red2, 1.05) + k.person({ x: 240, y: 262, s: .92, top: P.blue, hair: "short", hc: P.hair.black, arms: ["front", "hip"], age: "adult" }) + k.person({ x: 62, y: 262, s: .9, age: "kid", top: P.pink, hair: "pony", hc: P.hair.black, arms: ["down", "point"] }),
    };
  },
  // ---------- a ----------
  a_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.beach() + k.D(`<path d="M232,226 v-60" stroke="${P.wood}" stroke-width="4"/><path d="M194,170 q38,-40 76,0Z" fill="${P.red2}"/>`),
      subj: k.person({ x: 90, y: 262, s: .95, top: P.orange, hair: "short", legs: "walk", arms: ["down", "hold"], hat: "sun" }) + h.arrow(140, 216, 196, 206, P.white, 6),
    };
  },
  a_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.tree(40, 216, .5),
      subj: k.R(170, 100, 116, 136, P.red, 3) + k.P(`M160,104 L228,60 L296,104Z`, P.blue) + k.R(212, 186, 32, 50, P.wood, 3) + h.pane(182, 118, 30, 28) + h.pane(244, 118, 30, 28) + k.clock(228, 82, 12) + k.R(196, 156, 64, 20, P.paper, 3) + k.text(228, 171, "ESCUELA", 11, P.ink) + h.backpack(104, 184, P.red2) + k.person({ x: 82, y: 250, s: .9, age: "kid", top: P.gold, hair: "kid", legs: "walk", arms: ["down", "down"] }) + h.arrow(122, 214, 160, 210, P.white, 5),
    };
  },
  // ---------- hacia ----------
  hacia_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: k.dog(100, 240, .62, P.tan, P.brown) + h.motion(36, 150, 3, 24) + h.arrow(160, 200, 214, 200, P.white, 5) + k.ball(250, 222, 18, P.red2),
    };
  },
  hacia_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.sky}"/><circle cx="60" cy="56" r="22" fill="${P.sun}"/><rect y="150" width="300" height="150" fill="${P.blue2}"/>` + k.D(`<path d="M0,190 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 M0,250 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>`),
      subj: h.boat(84, 236, P.red2, 1) + h.dots(`M136,226 Q190,206 220,176`, P.white, 4) + h.island(246, 164, .9),
    };
  },
  // ---------- hasta ----------
  hasta_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.flat(`<rect y="230" width="300" height="40" fill="${P.red}"/><path d="M0,250 H300" stroke="#fff" stroke-width="2"/>`),
      subj: k.person({ x: 90, y: 252, s: .9, top: P.teal, hair: "pony", hc: P.hair.black, legs: "run", arms: ["up", "back"], skin: P.skin[2] }) + h.dots(`M30,262 H200`, P.white, 4) + h.flag(236, 262) + k.R(226, 246, 6, 20, P.white, 1),
    };
  },
  hasta_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.beach(),
      subj: k.person({ x: 150, y: 270, s: 1.05, top: P.red2, hair: "short", bottom: P.blue, arms: ["out", "out"], mood: "wow" }) + k.flat(`<path d="M60,236 q30,-6 60,0 t60,0 t60,0 V276 H60Z" fill="${P.blue2}" opacity=".85"/>`) + k.line(`M206,236 h30`, P.red2, 3) + h.arrow(226, 206, 226, 230, P.red2, 3),
    };
  },
  // ---------- desde ----------
  desde_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.room({ window: false, wall: P.wallBlue }) + k.plant(268, 236, .8),
      subj: k.R(50, 40, 200, 150, P.paper, 4) + k.R(58, 48, 184, 134, P.sky, 2) + k.D(`<rect x="58" y="118" width="184" height="64" fill="${P.blue2}"/><circle cx="200" cy="80" r="16" fill="${P.sun}"/><path d="M60,140 q20,-5 40,0 t40,0 t40,0 t40,0" stroke="#fff" stroke-width="2" fill="none"/>`) + h.boat(120, 140, P.red2, .4) + k.R(150, 48, 4, 134, P.paper, 1) + k.R(42, 186, 216, 10, P.woodLL, 2) + k.person({ x: 150, y: 300, s: 1, top: P.purple, hair: "long", hc: P.hair.brown, face: "back" }),
    };
  },
  desde_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.sky}"/><circle cx="250" cy="50" r="22" fill="${P.sun}"/><rect y="220" width="300" height="80" fill="${P.blue2}"/>` + k.D(`<path d="M0,240 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>`),
      subj: h.rock(70, 240, 140, 110) + k.person({ x: 170, y: 140, s: .72, age: "kid", top: P.red2, hair: "kid", arms: ["up", "up"], mood: "laugh", bottom: P.blue }) + h.dots(`M98,128 Q130,60 160,100`, P.white, 4) + k.D(`<path d="M150,230 q20,-30 40,0 M140,232 q30,-46 60,0" stroke="#fff" stroke-width="3" fill="none"/>`),
    };
  },
  // ---------- alrededor de ----------
  alrededor_de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park({ trees: false }),
      subj: k.flat(`<ellipse cx="150" cy="232" rx="120" ry="26" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="1 11" stroke-linecap="round"/>`) + [[96, 216, P.red2], [204, 216, P.teal]].map(([x, y, c]) => k.person({ x, y, s: .58, age: "kid", top: c, hair: "kid", arms: ["up", "up"], mood: "laugh" })).join("") + k.tree(150, 230, .85) + [[48, 252, P.gold, "long"], [252, 252, P.purple, "pony"], [150, 276, P.orange, "kid"]].map(([x, y, c, hr]) => k.person({ x, y, s: .66, age: "kid", top: c, hair: hr, hc: P.hair.black, arms: ["out", "out"], mood: "laugh" })).join(""),
    };
  },
  alrededor_de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }),
      subj: h.house(84, 226, 132, 100, P.wallBlue, P.red2) + [30, 62, 238, 270].map(x => h.bush(x, 236, .9, P.pink)).join("") + [96, 130, 170, 204].map((x, i) => h.bush(x, 250, .7, [P.gold, P.red2, P.lilac, P.pink][i])).join(""),
    };
  },
  // ---------- contra ----------
  contra_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.R(150, 40, 160, 200, P.wall2, 0) + [...Array(8)].map((_, r) => k.D(`<path d="M150,${60 + r * 24} H300" stroke="${P.wall}" stroke-width="2"/>`)).join(""),
      subj: k.R(146, 40, 10, 196, P.red, 1) + h.ladder(70, 236, 150, 46, P.woodLL, 8) + k.plant(250, 236, .9),
    };
  },
  contra_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.park({ trees: false }) + h.goal(-6, 220, 50, 60) + h.goal(256, 220, 50, 60),
      subj: k.person({ x: 82, y: 250, s: .78, age: "kid", top: P.red2, hair: "kid", legs: "run", arms: ["out", "back"] }) + k.ball(150, 234, 16, P.white) + k.person({ x: 222, y: 250, s: 1, top: P.blue, hair: "short", hc: P.hair.black, beard: true, arms: ["out", "out"], legs: "walk" }),
    };
  },
  // ---------- en medio de ----------
  en_medio_de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.bedroom({ window: true }),
      subj: k.R(18, 150, 16, 86, P.wood, 4) + k.R(266, 166, 16, 70, P.wood, 4) + k.R(24, 196, 252, 26, P.woodL, 6) + k.R(24, 172, 252, 30, P.white, 10) + k.E(66, 172, 26, 11, P.paper) + k.E(234, 172, 26, 11, P.paper) + k.R(40, 176, 220, 30, P.purple, 10) + k.cat(150, 186, 1.0, P.orange) + h.zzz(176, 84) + k.R(30, 220, 10, 16, P.wood, 2) + k.R(260, 220, 10, 16, P.wood, 2),
    };
  },
  en_medio_de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.tree(30, 214, .5) + k.tree(270, 212, .45),
      subj: k.E(150, 236, 136, 44, P.blue2) + k.D(`<path d="M40,240 q14,-4 28,0 M230,250 q14,-4 28,0 M70,262 q14,-4 28,0" stroke="#fff" stroke-width="2.4" fill="none"/>`) + h.island(150, 236, 1.05),
    };
  },
  // ---------- al final de ----------
  al_final_de_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.wall}"/>` + k.flat(`<path d="M0,0 L110,90 V190 L0,300Z" fill="${P.wall2}"/><path d="M300,0 L190,90 V190 L300,300Z" fill="${P.wall2}"/><path d="M0,300 L110,190 H190 L300,300Z" fill="${P.floor}"/><path d="M0,0 L110,90 H190 L300,0Z" fill="${P.paper}"/>`) + k.frame(20, 90, 40, 50) + k.frame(244, 96, 36, 44),
      subj: k.R(126, 108, 48, 82, P.blue2, 3) + k.C(166, 152, 3, P.gold) + k.R(134, 118, 32, 18, P.white, 3) + k.text(150, 132, "WC", 13, P.blue) + k.person({ x: 80, y: 300, s: .9, top: P.red2, hair: "short", arms: ["down", "point"], face: "front" }),
    };
  },
  al_final_de_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.street() + k.R(10, 150, 40, 70, P.gold, 4) + k.text(30, 175, "BUS", 12, P.ink),
      subj: [[70, P.red, "short"], [120, P.teal, "bun"], [170, P.purple, "long"]].map(([x, c, hr]) => h.queuePerson(x, { top: c, hair: hr, hc: P.hair.black, face: "front" })).join("") + h.glow(240, 170, 52, P.sun, .7) + h.queuePerson(240, { top: P.gold, hair: "pony", hc: P.hair.brown, arms: ["hold", "down"], mood: "laugh", skin: P.skin[2] }) + h.arrow(240, 30, 240, 70, P.red2, 5),
    };
  },
  // ---------- la caja ----------
  caja_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.living() + h.shelf(200, 120, 90) + h.books(212, 120, [[12, 30, P.teal], [10, 26, P.gold], [14, 32, P.red]]),
      subj: h.box(110, 240, 120, 80, { open: true, inside: k.book(128, 176, 26, 40, P.red2) + k.book(156, 176, 22, 36, P.blue) + k.book(180, 176, 26, 42, P.gold) }) + k.person({ x: 60, y: 240, s: .88, top: P.teal, hair: "short", arms: ["down", "out"] }) + k.book(108, 154, 30, 22, P.leaf),
    };
  },
  caja_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.R(40, 30, 220, 206, P.wall2, 0) + h.pane(56, 60, 50, 50) + k.flat(`<rect x="0" y="232" width="300" height="14" fill="${P.grayL}"/>`),
      subj: k.R(118, 80, 76, 156, P.paper, 2) + k.R(124, 86, 64, 150, P.woodL, 3) + k.C(178, 162, 4, P.gold) + h.box(150, 246, 100, 64) + k.text(200, 230, "", 10) + k.plant(250, 236, .7),
    };
  },
  // ---------- el rincón ----------
  rincon_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.wall}"/>` + k.flat(`<path d="M150,0 V200 L0,270 V0Z" fill="${P.wall2}"/><path d="M0,270 L150,200 L300,270 V300 H0Z" fill="${P.floor}"/><path d="M150,0 V200" stroke="${P.paper}" stroke-width="2"/>`) + k.frame(40, 80, 50, 40) + k.window(196, 60, 70, 60),
      subj: k.plant(150, 232, 1.6),
    };
  },
  rincon_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="${P.wallGreen}"/>` + k.flat(`<path d="M150,0 V200 L0,270 V0Z" fill="#c9dec0"/><path d="M0,270 L150,200 L300,270 V300 H0Z" fill="${P.floor2}"/><path d="M150,0 V200" stroke="${P.paper}" stroke-width="2"/>`) + k.window(30, 70, 60, 54) + k.lamp(270, 266),
      subj: h.dogBed(150, 238, 140) + k.dog(150, 228, .55, P.brown, P.brownD) + h.zzz(186, 112) + h.bone(96, 236, .8, -15),
    };
  },
  // ---------- esconder ----------
  esconder_1: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.outdoor() + h.bush(250, 210, 1, P.gold),
      subj: k.E(200, 240, 46, 14, P.brownD) + k.E(206, 230, 24, 8, P.brown) + h.bone(204, 244, .9, 10) + k.dog(100, 246, .62, P.tan, P.brown) + k.D(`<circle cx="158" cy="214" r="4" fill="${P.brownD}"/><circle cx="168" cy="200" r="3" fill="${P.brownD}"/><circle cx="150" cy="198" r="3" fill="${P.brownD}"/>`),
    };
  },
  esconder_2: (k) => {
    const h = H(k), P = k.PAL;
    return {
      bg: k.bg.bedroom({ wx: 220, wy: 40 }),
      subj: k.R(110, 76, 120, 160, "#4a3a33", 4) + k.R(116, 100, 108, 6, P.grayD, 1) + k.L(`M140,104 v18 M170,104 v18 M200,104 v18`, P.gray, 2) + k.R(132, 120, 18, 40, P.blue, 3) + k.R(196, 120, 20, 44, P.red, 3) + k.P(`M230,76 L262,86 V228 L230,236Z`, P.woodL) + h.gift(176, 236, .8, P.pink, P.gold) + k.person({ x: 70, y: 240, s: .95, top: P.teal, hair: "short", arms: ["mouth", "out"], mood: "wink" }),
    };
  },
};
