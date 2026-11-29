// Scenes for the "comida" (food) group. One function per sentence: (k) => ({ bg, subj }).
// Food helpers live here (the kit's food set is small); every colour comes from k.PAL.

const cache = new WeakMap();
const kit = (k) => { if (!cache.has(k)) cache.set(k, helpers(k)); return cache.get(k); };
const S = (fn) => (k) => fn(k, kit(k), k.PAL);

export function helpers(k) {
  const P = k.PAL, h = {};
  const GLASS = P.cloud;
  h.FLOOR = 236;

  // ---------- small effects ----------
  h.steam = (x, y, s = 1, n = 3) => k.line([...Array(n)].map((_, i) => { const X = x + (i - (n - 1) / 2) * 12 * s, Y = y - (i % 2) * 4 * s; return `M${X},${Y} q${-6 * s},${-8 * s} 0,${-16 * s} q${6 * s},${-8 * s} 0,${-16 * s}`; }).join(" "), P.white, 3.2 * s);
  h.steamD = (x, y, s = 1, n = 3) => k.line([...Array(n)].map((_, i) => { const X = x + (i - (n - 1) / 2) * 12 * s, Y = y - (i % 2) * 4 * s; return `M${X},${Y} q${-6 * s},${-8 * s} 0,${-16 * s} q${6 * s},${-8 * s} 0,${-16 * s}`; }).join(" "), P.grayD, 2.6 * s);
  h.drop = (x, y, s = 1, c = P.blue2) => k.P(`M${x},${y - 9 * s} q${7 * s},${9 * s} ${5 * s},${13 * s} q${-5 * s},${5 * s} ${-10 * s},0 q${-2 * s},${-4 * s} ${5 * s},${-13 * s}Z`, c);
  h.tears = (x, y, s = 1) => h.drop(x, y, s * .8) + h.drop(x + 3 * s, y + 16 * s, s * .7);
  h.sparkle = (x, y, s = 1, c = P.gold) => k.P(`M${x},${y - 10 * s} L${x + 3 * s},${y - 3 * s} L${x + 10 * s},${y} L${x + 3 * s},${y + 3 * s} L${x},${y + 10 * s} L${x - 3 * s},${y + 3 * s} L${x - 10 * s},${y} L${x - 3 * s},${y - 3 * s}Z`, c);
  h.heart = (x, y, s = 1, c = P.red2) => k.P(`M${x},${y + 8 * s} C${x - 14 * s},${y - 2 * s} ${x - 10 * s},${y - 14 * s} ${x},${y - 6 * s} C${x + 10 * s},${y - 14 * s} ${x + 14 * s},${y - 2 * s} ${x},${y + 8 * s}Z`, c);
  h.flame = (x, y, s = 1) => k.P(`M${x},${y} q${-12 * s},${-4 * s} ${-8 * s},${-18 * s} q${3 * s},${6 * s} ${6 * s},${4 * s} q${-2 * s},${-10 * s} ${6 * s},${-18 * s} q${0},${10 * s} ${7 * s},${14 * s} q${2 * s},${-4 * s} ${0},${-8 * s} q${8 * s},${10 * s} ${1 * s},${26 * s}Z`, P.orange) + k.P(`M${x + 1 * s},${y - 2 * s} q${-6 * s},${-2 * s} ${-3 * s},${-10 * s} q${2 * s},${3 * s} ${4 * s},${2 * s} q${0},${-5 * s} ${4 * s},${-9 * s} q${2 * s},${9 * s} ${-5 * s},${17 * s}Z`, P.gold);
  h.thought = (x, y, w = 90, hh = 62, inner = "") => k.E(x - w * .58, y + hh * .62, 5, 5, P.white) + k.E(x - w * .45, y + hh * .48, 8, 7, P.white)
    + k.P(`M${x - w * .42},${y + hh * .15} q${-w * .14},${-hh * .5} ${w * .12},${-hh * .5} q${w * .1},${-hh * .3} ${w * .3},${-hh * .12} q${w * .2},${-hh * .28} ${w * .34},${hh * .05} q${w * .24},${hh * .05} ${w * .14},${hh * .4} q${w * .08},${hh * .4} ${-w * .26},${hh * .4} q${-w * .2},${hh * .25} ${-w * .4},${hh * .05} q${-w * .2},${hh * .05} ${-w * .14},${-hh * .25}Z`, P.white) + inner;
  h.ring = (x, y, r, c = P.gold) => k.line(`M${x - r},${y} a${r},${r} 0 1 1 0,0.1`, c, 2);
  h.cross = (x, y, s = 1) => k.L(`M${x - 12 * s},${y - 12 * s} L${x + 12 * s},${y + 12 * s} M${x + 12 * s},${y - 12 * s} L${x - 12 * s},${y + 12 * s}`, P.red2, 6 * s);
  h.zz = (x, y, s = 1) => k.text(x, y, "z", 16 * s, P.blue) + k.text(x + 12 * s, y - 14 * s, "z", 20 * s, P.blue) + k.text(x + 26 * s, y - 32 * s, "Z", 24 * s, P.blue);
  h.rumble = (x, y) => k.line(`M${x},${y} q4,-4 8,0 q4,4 8,0 q4,-4 8,0 M${x + 2},${y + 10} q4,-4 8,0 q4,4 8,0`, P.grayD, 2.4);
  h.motion = (x, y, s = 1) => k.line(`M${x},${y} h${-16 * s} M${x - 2 * s},${y + 8 * s} h${-22 * s} M${x},${y + 16 * s} h${-14 * s}`, P.grayD, 2.4);

  // a clock showing a time (hours 0-12, minutes)
  h.clockAt = (x, y, r = 24, hr = 3, mn = 0) => {
    const ah = ((hr % 12) + mn / 60) * Math.PI / 6, am = mn * Math.PI / 30;
    return k.C(x, y, r + 3, P.woodL) + k.C(x, y, r, P.paper) + k.D([...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${x + Math.sin(a) * r * .8}" cy="${y - Math.cos(a) * r * .8}" r="${i % 3 ? 1.3 : 2.2}" fill="${P.dark}"/>`; }).join("")
      + `<path d="M${x},${y} L${x + Math.sin(ah) * r * .5},${y - Math.cos(ah) * r * .5}" stroke="${P.dark}" stroke-width="3.6" stroke-linecap="round"/><path d="M${x},${y} L${x + Math.sin(am) * r * .75},${y - Math.cos(am) * r * .75}" stroke="${P.dark}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="2.6" fill="${P.red2}"/>`);
  };

  // ---------- kitchen furniture ----------
  h.counter = (x, w, o = {}) => { const top = o.top ?? 168, c = o.c || P.woodLL; let g = k.R(x, top + 6, w, 236 - top - 6, c, 2) + k.R(x - 4, top, w + 8, 10, o.topC || P.grayL, 3); const n = Math.max(1, Math.round(w / 56)), dw = w / n; for (let i = 0; i < n; i++) g += k.D(`<rect x="${x + i * dw + 5}" y="${top + 16}" width="${dw - 10}" height="${236 - top - 24}" rx="3" fill="none" stroke="${P.wood}" stroke-width="2" opacity=".6"/><rect x="${x + i * dw + dw / 2 - 6}" y="${top + 22}" width="12" height="4" rx="2" fill="${P.wood}"/>`); return g; };
  h.stove = (x, w = 100, o = {}) => k.R(x, 150, w, 86, P.white, 3) + k.R(x - 3, 144, w + 6, 10, P.grayD, 3) + k.R(x + 10, 172, w - 20, 52, P.dark, 6) + k.D(`<rect x="${x + 16}" y="${178}" width="${w - 32}" height="${40}" rx="4" fill="${o.glow ? P.orange : P.dark}"/>`) + (o.inside || "") + k.D(`<path d="M${x + 14},${165} h${w - 28}" stroke="${P.grayL}" stroke-width="4" stroke-linecap="round"/>` + [0.25, 0.5, 0.75].map(f => `<circle cx="${x + w * f}" cy="${158}" r="3.5" fill="${P.grayD}"/>`).join(""));
  h.oven = h.stove;
  h.fridge = (x, w = 92, hh = 176, o = {}) => {
    const y = 236 - hh; let g = "";
    if (!o.open) return k.R(x, y, w, hh, P.white, 8) + k.D(`<path d="M${x + 3},${y + hh * .36} h${w - 6}" stroke="${P.grayL}" stroke-width="3"/><rect x="${x + 10}" y="${y + 14}" width="6" height="${hh * .18}" rx="3" fill="${P.grayD}"/><rect x="${x + 10}" y="${y + hh * .42}" width="6" height="${hh * .22}" rx="3" fill="${P.grayD}"/>`) + (o.on || "");
    g += k.R(x, y, w, hh, P.white, 8) + k.R(x + 6, y + 6, w - 12, hh - 12, P.cloud, 5);
    g += k.D(`<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" rx="5" fill="${P.white}" opacity=".25"/>` + [0.3, 0.56, 0.8].map(f => `<rect x="${x + 6}" y="${y + hh * f}" width="${w - 12}" height="4" fill="${P.grayL}"/>`).join(""));
    g += (o.inside || "");
    const dx = o.doorLeft ? x - 34 : x + w;
    g += k.P(o.doorLeft ? `M${x},${y} L${dx},${y + 12} L${dx},${y + hh - 12} L${x},${y + hh}Z` : `M${x + w},${y} L${dx + 34},${y + 12} L${dx + 34},${y + hh - 12} L${x + w},${y + hh}Z`, P.grayL);
    return g;
  };
  h.shelfY = (o, i, hh = 176) => 236 - hh + hh * [0.3, 0.56, 0.8, 0.94][i];
  h.board = (x, y, w = 110, hh = 16) => k.R(x, y - hh, w, hh, P.woodLL, 7) + k.R(x + w - 2, y - hh + 4, 18, 8, P.woodLL, 4) + k.D(`<circle cx="${x + w + 10}" cy="${y - hh / 2}" r="2.5" fill="${P.wood}"/><path d="M${x + 8},${y - 4} h${w - 16}" stroke="${P.woodL}" stroke-width="2"/>`);
  h.knife = (x, y, s = 1, flip = false) => { const f = flip ? -1 : 1; return k.P(`M${x},${y} L${x + f * 52 * s},${y} Q${x + f * 62 * s},${y - 2 * s} ${x + f * 66 * s},${y - 12 * s} L${x},${y - 12 * s}Z`, P.grayL) + k.R(flip ? x : x - 34 * s, y - 13 * s, 34 * s, 14 * s, P.ink, 4) + k.D(`<circle cx="${x - f * 10 * s}" cy="${y - 6 * s}" r="${1.8 * s}" fill="${P.grayL}"/><circle cx="${x - f * 22 * s}" cy="${y - 6 * s}" r="${1.8 * s}" fill="${P.grayL}"/>`); };
  h.spoon = (x, y, s = 1, ang = 0, c = P.grayL) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 2.5 * s, y, 5 * s, 44 * s, c, 2) + k.E(x, y - 4 * s, 8 * s, 11 * s, c));
  h.fork = (x, y, s = 1, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 2.5 * s, y, 5 * s, 40 * s, P.grayL, 2) + k.R(x - 8 * s, y - 6 * s, 16 * s, 8 * s, P.grayL, 3) + [-6, -2, 2, 6].map(d => k.R(x + d * s - 1.2 * s, y - 20 * s, 2.4 * s, 16 * s, P.grayL, 1)).join(""));
  // table with a cloth; top at y, floor at 236
  h.dtable = (x, y, w, cloth = P.white, o = {}) => {
    const leg = 236 - y - 12; let g = k.R(x + 14, y + 10, 11, leg, P.wood, 2) + k.R(x + w - 25, y + 10, 11, leg, P.wood, 2);
    g += k.P(`M${x - 4},${y} H${x + w + 4} V${y + 26} ` + [...Array(8)].map((_, i) => `l${-(w + 8) / 16},6 l${-(w + 8) / 16},-6`).join(" ") + "Z", cloth);
    if (o.check) g += k.D(`<path d="${[...Array(Math.floor(w / 18))].map((_, i) => `M${x + 6 + i * 18},${y + 2} v22`).join(" ")}" stroke="${o.check}" stroke-width="7" opacity=".5"/>`);
    return g;
  };
  h.chairBack = (x, y, c = P.woodL) => k.R(x - 24, y, 8, 80, c, 3) + k.R(x + 16, y, 8, 80, c, 3) + k.R(x - 26, y - 4, 52, 12, c, 4) + k.R(x - 20, y + 18, 40, 6, c, 2);
  h.basket = (x, y, w = 90, inner = "") => k.L(`M${x - w * .38},${y - w * .32} Q${x},${y - w * 1.05} ${x + w * .38},${y - w * .32}`, P.brown, 6) + inner + k.P(`M${x - w / 2},${y - w * .36} H${x + w / 2} L${x + w * .4},${y} H${x - w * .4}Z`, P.tan) + k.D(`<path d="M${x - w * .46},${y - w * .24} H${x + w * .46} M${x - w * .43},${y - w * .12} H${x + w * .43} ${[...Array(7)].map((_, i) => `M${x - w * .36 + i * w * .12},${y - w * .36} v${w * .36}`).join(" ")}" stroke="${P.brown}" stroke-width="2" opacity=".7"/>`) + k.R(x - w / 2 - 3, y - w * .4, w + 6, 8, P.brown, 4);
  h.stall = (x, w = 220, c = P.red2) => {
    let g = k.R(x + 6, 70, 8, 166, P.wood, 2) + k.R(x + w - 14, 70, 8, 166, P.wood, 2);
    g += k.P(`M${x - 6},${80} L${x + 10},${52} H${x + w - 10} L${x + w + 6},${80}Z`, c) + k.D([...Array(6)].map((_, i) => `<path d="M${x + 10 + i * (w - 20) / 6 + (w - 20) / 24},52 L${x - 6 + i * (w + 12) / 6 + (w + 12) / 24},80 h${(w + 12) / 12} L${x + 10 + i * (w - 20) / 6 + (w - 20) / 8},52Z" fill="${P.white}" opacity=".85"/>`).join(""));
    g += k.P(`M${x - 6},80 ` + [...Array(6)].map(() => `q${(w + 12) / 12},14 ${(w + 12) / 6},0`).join(" ") + "Z", c);
    g += k.R(x - 4, 176, w + 8, 60, P.woodL, 3) + k.D(`<path d="M${x},196 H${x + w} M${x},216 H${x + w}" stroke="${P.wood}" stroke-width="2"/>`);
    return g;
  };
  h.crate = (x, y, w = 70, hh = 30, inner = "") => inner + k.R(x, y - hh, w, hh, P.woodLL, 3) + k.D(`<path d="M${x + 4},${y - hh / 2} H${x + w - 4}" stroke="${P.woodL}" stroke-width="3"/>`);
  h.priceTag = (x, y, t) => k.R(x - 20, y - 14, 40, 22, P.paper, 3) + k.text(x, y + 2, t, 13);

  // ---------- dishes ----------
  h.plate = (x, y, w = 90) => k.E(x, y, w / 2, w * .13, P.white) + k.D(`<ellipse cx="${x}" cy="${y - 1}" rx="${w / 2 - 9}" ry="${w * .13 - 4}" fill="none" stroke="${P.tile}" stroke-width="2"/>`);
  // bowl: y = bottom; fill = colour of what's inside (shown as a surface), mound = draw a mound above the rim
  h.bowl = (x, y, w = 80, c = P.blue2, fill = null, extra = "") => {
    const ry = w * .12, top = y - w * .38;
    return k.E(x, top, w / 2, ry, c) + (fill ? k.D(`<ellipse cx="${x}" cy="${top + 1}" rx="${w / 2 - 5}" ry="${ry - 3}" fill="${fill}"/>`) : k.D(`<ellipse cx="${x}" cy="${top + 1}" rx="${w / 2 - 5}" ry="${ry - 3}" fill="${P.ink}" fill-opacity=".13"/>`)) + extra
      + k.P(`M${x - w / 2},${top} Q${x - w / 2},${y} ${x},${y} Q${x + w / 2},${y} ${x + w / 2},${top} Q${x},${top + ry * 1.4} ${x - w / 2},${top}Z`, c) + k.D(`<path d="M${x - w * .3},${top + w * .12} q${w * .3},${w * .12} ${w * .6},0" fill="none" stroke="${P.white}" stroke-width="3" opacity=".4"/>`);
  };
  h.glass = (x, y, s = 1, liq = P.blueL, lvl = .75, o = {}) => {
    const w1 = 17 * s, w2 = 13 * s, H = 54 * s, ly = y - H * lvl, wl = w2 + (w1 - w2) * lvl;
    let g = k.P(`M${x - w1},${y - H} L${x + w1},${y - H} L${x + w2},${y} L${x - w2},${y}Z`, GLASS);
    g += k.D(`<path d="M${x - wl + 2.5},${ly} L${x + wl - 2.5},${ly} L${x + w2 - 2.5},${y - 3} L${x - w2 + 2.5},${y - 3}Z" fill="${liq}"/>`);
    if (o.ice) g += k.D(`<rect x="${x - 10 * s}" y="${ly - 2 * s}" width="${11 * s}" height="${10 * s}" rx="2" fill="${P.white}" opacity=".85" transform="rotate(-12 ${x} ${ly})"/><rect x="${x + 1 * s}" y="${ly + 6 * s}" width="${10 * s}" height="${10 * s}" rx="2" fill="${P.white}" opacity=".75" transform="rotate(14 ${x} ${ly})"/>`);
    if (o.straw) g += k.L(`M${x + 4 * s},${y - 10 * s} L${x + 10 * s},${y - H - 14 * s} l${10 * s},${-4 * s}`, o.straw, 3.2 * s);
    if (o.lemon) g += k.C(x + w1 - 2, y - H + 2, 9 * s, P.gold) + k.D(`<circle cx="${x + w1 - 2}" cy="${y - H + 2}" r="${6 * s}" fill="${P.sun}"/>`);
    g += k.D(`<path d="M${x - w1 + 5 * s},${y - H + 6 * s} L${x - w2 + 4 * s},${y - 8 * s}" stroke="${P.white}" stroke-width="${2.6 * s}" opacity=".9" stroke-linecap="round"/>`);
    return g;
  };
  h.mug = (x, y, c = P.red, inside = P.brownD, s = 1) => k.L(`M${x + 18 * s},${y - 28 * s} q${15 * s},0 ${13 * s},${12 * s} q${-2 * s},${10 * s} ${-15 * s},${8 * s}`, c, 6 * s) + k.P(`M${x - 20 * s},${y - 36 * s} h${40 * s} v${22 * s} q0,${14 * s} ${-14 * s},${14 * s} h${-12 * s} q${-14 * s},0 ${-14 * s},${-14 * s}Z`, c) + k.D(`<ellipse cx="${x}" cy="${y - 36 * s}" rx="${18 * s}" ry="${4 * s}" fill="${inside}"/>`);
  h.pot = (x, y, w = 100, c = P.grayD, o = {}) => {
    const hh = w * .55, top = y - hh;
    let g = k.L(`M${x - w / 2},${top + 12} h-14 M${x + w / 2},${top + 12} h14`, P.dark, 8);
    g += k.R(x - w / 2, top, w, hh, c, 8);
    if (o.lid) g += k.E(x, top, w / 2 + 4, 8, c) + k.R(x - 9, top - 14, 18, 9, P.dark, 4);
    else g += k.E(x, top, w / 2 + 3, 9, P.dark) + k.D(`<ellipse cx="${x}" cy="${top + 1}" rx="${w / 2 - 3}" ry="6" fill="${o.inside || P.navy}"/>`) + (o.over || "");
    g += k.D(`<path d="M${x - w / 2 + 8},${top + 16} V${y - 10}" stroke="${P.white}" stroke-width="4" opacity=".25" stroke-linecap="round"/>`);
    return g;
  };
  h.pan = (x, y, w = 100, flip = false) => k.L(flip ? `M${x - w / 2 + 4},${y} l-56,-6` : `M${x + w / 2 - 4},${y} l56,-6`, P.ink, 9) + k.E(x, y, w / 2, w * .17, P.dark) + k.D(`<ellipse cx="${x}" cy="${y - 2}" rx="${w / 2 - 6}" ry="${w * .17 - 4}" fill="${P.grayD}"/>`);
  h.burner = (x, y, w = 110) => k.R(x - w / 2, y, w, 10, P.grayD, 3) + k.D(`<path d="M${x - 30},${y - 2} h60" stroke="${P.ink}" stroke-width="3"/>`);
  h.lunchbox = (x, y, c = P.teal) => k.L(`M${x - 18},${y - 52} q18,-22 36,0`, P.dark, 6) + k.R(x - 44, y - 54, 88, 54, c, 9) + k.R(x - 44, y - 54, 88, 14, P.blue, 7) + k.D(`<rect x="${x - 8}" y="${y - 44}" width="16" height="8" rx="2" fill="${P.gold}"/>`);
  h.bottle = (x, y, s = 1, liq = P.gold, cap = P.redD) => k.P(`M${x - 16 * s},${y} V${y - 52 * s} Q${x - 16 * s},${y - 64 * s} ${x - 6 * s},${y - 70 * s} V${y - 86 * s} H${x + 6 * s} V${y - 70 * s} Q${x + 16 * s},${y - 64 * s} ${x + 16 * s},${y - 52 * s} V${y}Z`, GLASS) + k.D(`<path d="M${x - 13 * s},${y - 3 * s} V${y - 50 * s} Q${x - 13 * s},${y - 60 * s} ${x - 5 * s},${y - 64 * s} H${x + 5 * s} Q${x + 13 * s},${y - 60 * s} ${x + 13 * s},${y - 50 * s} V${y - 3 * s}Z" fill="${liq}"/><path d="M${x - 9 * s},${y - 52 * s} V${y - 10 * s}" stroke="${P.white}" stroke-width="${3 * s}" opacity=".6" stroke-linecap="round"/>`) + k.R(x - 8 * s, y - 94 * s, 16 * s, 10 * s, cap, 3);
  h.babyBottle = (x, y, s = 1) => k.P(`M${x - 5 * s},${y - 62 * s} q${5 * s},${-12 * s} ${10 * s},0Z`, P.gold) + k.R(x - 10 * s, y - 62 * s, 20 * s, 8 * s, P.blue2, 3) + k.R(x - 11 * s, y - 54 * s, 22 * s, 54 * s, GLASS, 7) + k.D(`<rect x="${x - 8 * s}" y="${y - 38 * s}" width="${16 * s}" height="${35 * s}" rx="${5 * s}" fill="${P.white}"/>`);

  // ---------- food ----------
  h.loaf = (x, y, s = 1) => k.food.bread(x, y, s);
  h.baguette = (x, y, s = 1, ang = -12) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 60 * s, y - 14 * s, 120 * s, 26 * s, P.tan, 13 * s) + k.line(`M${x - 40 * s},${y - 8 * s} l${12 * s},${10 * s} M${x - 14 * s},${y - 8 * s} l${12 * s},${10 * s} M${x + 12 * s},${y - 8 * s} l${12 * s},${10 * s} M${x + 36 * s},${y - 8 * s} l${12 * s},${10 * s}`, P.brown, 3 * s));
  h.toast = (x, y, s = 1, top = null) => k.P(`M${x - 22 * s},${y} V${y - 30 * s} q${-8 * s},${-14 * s} ${6 * s},${-18 * s} q${16 * s},${-6 * s} ${32 * s},0 q${14 * s},${4 * s} ${6 * s},${18 * s} V${y}Z`, P.woodLL) + k.D(`<path d="M${x - 17 * s},${y - 4 * s} V${y - 30 * s} q${-5 * s},${-10 * s} ${5 * s},${-13 * s} q${12 * s},${-5 * s} ${24 * s},0 q${9 * s},${3 * s} ${5 * s},${13 * s} V${y - 4 * s}Z" fill="${top || P.yellow}"/>`);
  h.egg = (x, y, s = 1, c = P.white) => k.P(`M${x},${y - 30 * s} C${x + 16 * s},${y - 30 * s} ${x + 22 * s},${y - 8 * s} ${x + 20 * s},${y + 2 * s} C${x + 18 * s},${y + 12 * s} ${x - 18 * s},${y + 12 * s} ${x - 20 * s},${y + 2 * s} C${x - 22 * s},${y - 8 * s} ${x - 16 * s},${y - 30 * s} ${x},${y - 30 * s}Z`, c) + k.D(`<ellipse cx="${x - 8 * s}" cy="${y - 14 * s}" rx="${3.5 * s}" ry="${7 * s}" fill="${P.white}" opacity=".7"/>`);
  h.friedEgg = (x, y, s = 1) => k.P(`M${x - 34 * s},${y} q${-4 * s},${-18 * s} ${14 * s},${-20 * s} q${10 * s},${-12 * s} ${26 * s},${-4 * s} q${22 * s},${-2 * s} ${24 * s},${14 * s} q${6 * s},${14 * s} ${-14 * s},${16 * s} q${-16 * s},${8 * s} ${-30 * s},${2 * s} q${-18 * s},${2 * s} ${-20 * s},${-8 * s}Z`, P.white) + k.C(x + 2 * s, y - 4 * s, 12 * s, P.gold) + k.D(`<circle cx="${x - 2 * s}" cy="${y - 8 * s}" r="${3.5 * s}" fill="${P.white}" opacity=".7"/>`);
  h.rawEgg = (x, y, s = 1) => k.D(`<ellipse cx="${x}" cy="${y}" rx="${26 * s}" ry="${8 * s}" fill="${P.white}" opacity=".75"/>`) + k.C(x, y - 2 * s, 10 * s, P.gold);
  h.carton = (x, y, s = 1, c = P.blue2) => k.R(x - 18 * s, y - 56 * s, 36 * s, 56 * s, P.white, 2) + k.P(`M${x - 18 * s},${y - 56 * s} L${x - 12 * s},${y - 70 * s} H${x + 12 * s} L${x + 18 * s},${y - 56 * s}Z`, P.white) + k.R(x - 12 * s, y - 76 * s, 24 * s, 7 * s, P.white, 1)
    + k.D(`<rect x="${x - 18 * s}" y="${y - 42 * s}" width="${36 * s}" height="${26 * s}" fill="${c}"/><path d="M${x},${y - 38 * s} q${8 * s},${9 * s} ${6 * s},${13 * s} q${-6 * s},${5 * s} ${-12 * s},0 q${-2 * s},${-4 * s} ${6 * s},${-13 * s}Z" fill="${P.white}"/><path d="M${x - 12 * s},${y - 70 * s} L${x},${y - 60 * s} L${x + 12 * s},${y - 70 * s}" fill="none" stroke="${P.grayL}" stroke-width="${1.6 * s}"/>`);
  h.eggBox = (x, y, n = 12, s = 1) => { const cols = n / 2, w = cols * 22 * s + 14 * s; let g = k.P(`M${x - w / 2},${y - 70 * s} L${x + w / 2},${y - 70 * s} L${x + w / 2 - 6 * s},${y - 96 * s} H${x - w / 2 + 6 * s}Z`, P.grayL); for (let r = 0; r < 2; r++) for (let c = 0; c < cols; c++) g += h.egg(x - w / 2 + 18 * s + c * 22 * s, y - 34 * s + r * 18 * s - 18 * s, .48 * s, P.cream); g += k.R(x - w / 2, y - 30 * s, w, 30 * s, P.grayL, 5); g += k.D([...Array(cols)].map((_, c) => `<path d="M${x - w / 2 + 8 * s + c * 22 * s},${y - 30 * s} q${10 * s},${12 * s} ${20 * s},0" fill="none" stroke="${P.gray}" stroke-width="${2 * s}"/>`).join("")); return g; };
  h.cheese = (x, y, s = 1) => k.P(`M${x - 40 * s},${y} L${x + 40 * s},${y} L${x + 40 * s},${y - 28 * s} L${x - 40 * s},${y - 46 * s}Z`, P.gold) + k.P(`M${x - 40 * s},${y - 46 * s} L${x + 40 * s},${y - 28 * s} L${x + 26 * s},${y - 40 * s} Z`, P.gold) + k.D(`<circle cx="${x - 18 * s}" cy="${y - 20 * s}" r="${6 * s}" fill="${P.tan}"/><circle cx="${x + 12 * s}" cy="${y - 12 * s}" r="${4.5 * s}" fill="${P.tan}"/><circle cx="${x + 28 * s}" cy="${y - 20 * s}" r="${3 * s}" fill="${P.tan}"/><circle cx="${x - 4 * s}" cy="${y - 28 * s}" r="${3 * s}" fill="${P.tan}"/>`);
  h.steak = (x, y, s = 1, raw = true) => k.P(`M${x - 40 * s},${y} C${x - 46 * s},${y - 26 * s} ${x - 14 * s},${y - 34 * s} ${x + 8 * s},${y - 28 * s} C${x + 36 * s},${y - 34 * s} ${x + 48 * s},${y - 10 * s} ${x + 36 * s},${y + 8 * s} C${x + 20 * s},${y + 20 * s} ${x - 34 * s},${y + 18 * s} ${x - 40 * s},${y}Z`, raw ? P.red2 : P.brown)
    + k.D(`<path d="M${x - 36 * s},${y + 4 * s} C${x - 40 * s},${y - 22 * s} ${x - 14 * s},${y - 28 * s} ${x + 8 * s},${y - 23 * s} C${x + 32 * s},${y - 28 * s} ${x + 42 * s},${y - 10 * s} ${x + 32 * s},${y + 6 * s}" fill="none" stroke="${raw ? P.cream : P.tan}" stroke-width="${4 * s}" opacity=".9"/>`
      + (raw ? `<path d="M${x - 20 * s},${y - 8 * s} q${10 * s},${-6 * s} ${18 * s},${2 * s} M${x + 6 * s},${y + 2 * s} q${8 * s},${-8 * s} ${18 * s},${-4 * s}" fill="none" stroke="${P.rose}" stroke-width="${2.4 * s}"/>` : `<path d="M${x - 24 * s},${y + 6 * s} l${18 * s},${-24 * s} M${x - 6 * s},${y + 10 * s} l${18 * s},${-26 * s} M${x + 12 * s},${y + 10 * s} l${16 * s},${-24 * s}" stroke="${P.brownD}" stroke-width="${4 * s}" stroke-linecap="round"/>`));
  h.drumstick = (x, y, s = 1, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x + 18 * s, y - 4 * s, 22 * s, 8 * s, P.cream, 4) + k.C(x + 42 * s, y - 5 * s, 5 * s, P.cream) + k.C(x + 42 * s, y + 4 * s, 5 * s, P.cream) + k.E(x, y, 24 * s, 16 * s, P.orange) + k.D(`<ellipse cx="${x - 6 * s}" cy="${y - 6 * s}" rx="${9 * s}" ry="${4 * s}" fill="${P.white}" opacity=".3"/>`));
  h.roastChicken = (x, y, s = 1) => h.drumstick(x - 40 * s, y - 14 * s, s * .9, -150) + h.drumstick(x + 40 * s, y - 14 * s, s * .9, -30) + k.P(`M${x - 46 * s},${y - 6 * s} C${x - 52 * s},${y - 50 * s} ${x + 52 * s},${y - 50 * s} ${x + 46 * s},${y - 6 * s} C${x + 40 * s},${y + 6 * s} ${x - 40 * s},${y + 6 * s} ${x - 46 * s},${y - 6 * s}Z`, P.orange) + k.D(`<path d="M${x - 24 * s},${y - 30 * s} q${20 * s},${-10 * s} ${40 * s},${-2 * s}" stroke="${P.white}" stroke-width="${5 * s}" fill="none" opacity=".35" stroke-linecap="round"/>`);
  h.cookedFish = (x, y, s = 1) => k.P(`M${x - 44 * s},${y} Q${x - 4 * s},${y - 28 * s} ${x + 40 * s},${y} Q${x - 4 * s},${y + 24 * s} ${x - 44 * s},${y}Z`, P.tan) + k.P(`M${x - 40 * s},${y} l${-22 * s},${-16 * s} v${32 * s}Z`, P.tan) + k.D(`<circle cx="${x + 24 * s}" cy="${y - 4 * s}" r="${3 * s}" fill="${P.ink}"/><path d="M${x + 12 * s},${y - 14 * s} q${-6 * s},${14 * s} 0,${28 * s}" stroke="${P.brown}" stroke-width="${2 * s}" fill="none"/><path d="M${x - 24 * s},${y - 10 * s} l${10 * s},${20 * s} M${x - 8 * s},${y - 14 * s} l${10 * s},${24 * s}" stroke="${P.brown}" stroke-width="${3.5 * s}" stroke-linecap="round" opacity=".8"/>`);
  h.fish = (x, y, s = 1, c = P.blue2) => k.P(`M${x - 44 * s},${y} Q${x - 4 * s},${y - 28 * s} ${x + 40 * s},${y} Q${x - 4 * s},${y + 24 * s} ${x - 44 * s},${y}Z`, c) + k.P(`M${x - 40 * s},${y} l${-22 * s},${-16 * s} v${32 * s}Z`, c) + k.D(`<path d="M${x - 30 * s},${y + 4 * s} Q${x},${y + 14 * s} ${x + 30 * s},${y + 4 * s}" stroke="${P.white}" stroke-width="${4 * s}" fill="none" opacity=".5"/><circle cx="${x + 24 * s}" cy="${y - 4 * s}" r="${3.4 * s}" fill="${P.white}"/><circle cx="${x + 24 * s}" cy="${y - 4 * s}" r="${1.8 * s}" fill="${P.ink}"/><path d="M${x + 12 * s},${y - 14 * s} q${-6 * s},${14 * s} 0,${28 * s}" stroke="${P.ink}" stroke-opacity=".2" stroke-width="${2 * s}" fill="none"/>`);
  h.lemonSlice = (x, y, s = 1) => k.C(x, y, 11 * s, P.gold) + k.D(`<circle cx="${x}" cy="${y}" r="${8 * s}" fill="${P.sun}"/><path d="M${x - 8 * s},${y} h${16 * s} M${x},${y - 8 * s} v${16 * s} M${x - 5.6 * s},${y - 5.6 * s} l${11.2 * s},${11.2 * s} M${x + 5.6 * s},${y - 5.6 * s} l${-11.2 * s},${11.2 * s}" stroke="${P.gold}" stroke-width="${1.4 * s}"/>`);
  h.lemon = (x, y, s = 1) => k.P(`M${x - 34 * s},${y} Q${x - 30 * s},${y - 26 * s} ${x},${y - 26 * s} Q${x + 30 * s},${y - 26 * s} ${x + 34 * s},${y} Q${x + 30 * s},${y + 26 * s} ${x},${y + 26 * s} Q${x - 30 * s},${y + 26 * s} ${x - 34 * s},${y}Z`, P.gold) + k.E(x - 34 * s, y, 5 * s, 4 * s, P.gold) + k.E(x + 34 * s, y, 5 * s, 4 * s, P.gold) + k.D(`<ellipse cx="${x - 10 * s}" cy="${y - 10 * s}" rx="${10 * s}" ry="${5 * s}" fill="${P.white}" opacity=".45"/>`);
  h.riceMound = (x, y, w = 60) => k.D(`<path d="M${x - w / 2},${y} Q${x - w / 2},${y - w * .45} ${x},${y - w * .45} Q${x + w / 2},${y - w * .45} ${x + w / 2},${y}Z" fill="${P.white}"/>` + [...Array(16)].map((_, i) => `<ellipse cx="${x - w * .35 + (i * 37 % 100) / 100 * w * .7}" cy="${y - 4 - (i * 53 % 100) / 100 * w * .34}" rx="3.2" ry="1.6" fill="${P.cream}" transform="rotate(${i * 47} ${x} ${y})"/>`).join(""));
  h.orange = (x, y, r = 22) => k.C(x, y, r, P.orange) + k.E(x + r * .3, y - r * .98, r * .32, r * .14, P.leaf, -20) + k.D(`<circle cx="${x - 1}" cy="${y - r * .92}" r="${r * .09}" fill="${P.brownD}"/><ellipse cx="${x - r * .4}" cy="${y - r * .4}" rx="${r * .22}" ry="${r * .12}" fill="${P.white}" opacity=".45" transform="rotate(-35 ${x - r * .4} ${y - r * .4})"/>` + [[.4, .2], [.1, .5], [-.4, .35], [.55, -.2], [-.1, .1], [.2, -.5]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .05}" fill="${P.brown}"/>`).join(""));
  h.orangeHalf = (x, y, r = 20) => k.C(x, y, r, P.orange) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .84}" fill="${P.sun}"/>` + [...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<path d="M${x},${y} L${x + Math.cos(a) * r * .8},${y + Math.sin(a) * r * .8}" stroke="${P.orange}" stroke-width="1.6"/>`; }).join("") + `<circle cx="${x}" cy="${y}" r="${r * .12}" fill="${P.white}"/>`);
  h.tomato = (x, y, r = 24, c = P.red2) => k.P(`M${x},${y - r * .78} C${x + r * .7},${y - r * 1.02} ${x + r * 1.08},${y - r * .5} ${x + r * 1.06},${y} C${x + r * 1.04},${y + r * .7} ${x + r * .5},${y + r * .92} ${x},${y + r * .92} C${x - r * .5},${y + r * .92} ${x - r * 1.04},${y + r * .7} ${x - r * 1.06},${y} C${x - r * 1.08},${y - r * .5} ${x - r * .7},${y - r * 1.02} ${x},${y - r * .78}Z`, c) + k.P(`M${x},${y - r * .7} l${-r * .5},${-r * .08} l${r * .3},${-r * .16} l${-r * .12},${-r * .3} l${r * .32},${r * .18} l${r * .32},${-r * .18} l${-r * .12},${r * .3} l${r * .3},${r * .16}Z`, P.leafD) + k.D(`<path d="M${x},${y - r * .9} v${-r * .22}" stroke="${P.leafD}" stroke-width="${r * .1}" stroke-linecap="round"/><ellipse cx="${x - r * .45}" cy="${y - r * .3}" rx="${r * .2}" ry="${r * .12}" fill="${P.white}" opacity=".45" transform="rotate(-30 ${x - r * .45} ${y - r * .3})"/>`);
  h.tomatoSlice = (x, y, r = 14) => k.C(x, y, r, P.red2) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .78}" fill="${P.pink}"/>` + [0, 1, 2].map(i => { const a = i * 2.1 + .5; return `<ellipse cx="${x + Math.cos(a) * r * .42}" cy="${y + Math.sin(a) * r * .42}" rx="${r * .2}" ry="${r * .28}" fill="${P.red2}" transform="rotate(${a * 57} ${x + Math.cos(a) * r * .42} ${y + Math.sin(a) * r * .42})"/>`; }).join(""));
  h.lettuce = (x, y, s = 1) => [[-22, 0, P.leaf], [22, 0, P.leaf], [-10, -10, P.grass], [12, -10, P.grass], [0, -16, P.wallGreen]].map(([dx, dy, c]) => k.E(x + dx * s, y + dy * s, 24 * s, 20 * s, c)).join("") + k.line(`M${x},${y + 6 * s} v${-28 * s} M${x - 22 * s},${y + 6 * s} l${8 * s},${-18 * s} M${x + 22 * s},${y + 6 * s} l${-8 * s},${-18 * s}`, P.wallGreen, 2.4 * s);
  h.onion = (x, y, s = 1, c = P.tan) => k.P(`M${x},${y - 46 * s} Q${x + 6 * s},${y - 36 * s} ${x + 22 * s},${y - 26 * s} Q${x + 36 * s},${y - 12 * s} ${x + 28 * s},${y} Q${x + 18 * s},${y + 12 * s} ${x},${y + 12 * s} Q${x - 18 * s},${y + 12 * s} ${x - 28 * s},${y} Q${x - 36 * s},${y - 12 * s} ${x - 22 * s},${y - 26 * s} Q${x - 6 * s},${y - 36 * s} ${x},${y - 46 * s}Z`, c) + k.line(`M${x},${y - 40 * s} Q${x - 22 * s},${y - 16 * s} ${x - 8 * s},${y + 10 * s} M${x},${y - 40 * s} Q${x + 22 * s},${y - 16 * s} ${x + 8 * s},${y + 10 * s} M${x},${y - 40 * s} V${y + 11 * s} M${x - 4 * s},${y + 12 * s} l${-3 * s},${6 * s} M${x},${y + 12 * s} v${7 * s} M${x + 4 * s},${y + 12 * s} l${3 * s},${6 * s}`, P.brown, 1.8 * s);
  h.onionHalf = (x, y, s = 1) => k.E(x, y, 26 * s, 20 * s, P.cream) + k.D([20, 14, 8].map(r => `<ellipse cx="${x}" cy="${y + 2 * s}" rx="${r * s}" ry="${r * .72 * s}" fill="none" stroke="${P.lilac}" stroke-width="${2 * s}"/>`).join(""));
  h.potato = (x, y, s = 1) => k.P(`M${x - 30 * s},${y} C${x - 34 * s},${y - 22 * s} ${x - 8 * s},${y - 26 * s} ${x + 8 * s},${y - 22 * s} C${x + 30 * s},${y - 22 * s} ${x + 36 * s},${y - 4 * s} ${x + 28 * s},${y + 8 * s} C${x + 18 * s},${y + 18 * s} ${x - 26 * s},${y + 16 * s} ${x - 30 * s},${y}Z`, P.tan) + k.D([[-14, -8], [6, -12], [16, 2], [-4, 4]].map(([a, b]) => `<ellipse cx="${x + a * s}" cy="${y + b * s}" rx="${2.4 * s}" ry="${1.6 * s}" fill="${P.brownD}" opacity=".7"/>`).join(""));
  h.fries = (x, y, s = 1) => [-16, -8, 0, 8, 16, -12, 4, 12].map((d, i) => k.R(x + d * s - 4 * s, y - (58 + (i % 3) * 8) * s, 8 * s, 40 * s, P.gold, 2)).join("") + k.P(`M${x - 28 * s},${y - 34 * s} H${x + 28 * s} L${x + 20 * s},${y} H${x - 20 * s}Z`, P.red2) + k.D(`<path d="M${x - 26 * s},${y - 34 * s} q${26 * s},${12 * s} ${52 * s},0" fill="${P.redD}"/><circle cx="${x}" cy="${y - 16 * s}" r="${7 * s}" fill="${P.gold}"/>`);
  h.friesPile = (x, y, s = 1) => [[-24, -8, -20], [-12, -14, 15], [0, -10, -8], [12, -16, 30], [22, -8, -25], [-6, -20, 60], [8, -6, 75], [-18, -4, 40]].map(([dx, dy, a]) => k.g(`rotate(${a} ${x + dx * s} ${y + dy * s})`, k.R(x + dx * s - 20 * s, y + dy * s - 4 * s, 40 * s, 8 * s, P.gold, 2))).join("");
  h.carrot = (x, y, s = 1, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.E(x - 6 * s, y - 50 * s, 4 * s, 12 * s, P.leaf, -25) + k.E(x, y - 54 * s, 4 * s, 13 * s, P.leafD) + k.E(x + 6 * s, y - 50 * s, 4 * s, 12 * s, P.leaf, 25) + k.P(`M${x - 11 * s},${y - 42 * s} Q${x},${y - 46 * s} ${x + 11 * s},${y - 42 * s} L${x + 2 * s},${y + 12 * s} Q${x},${y + 15 * s} ${x - 2 * s},${y + 12 * s}Z`, P.orange) + k.line(`M${x - 8 * s},${y - 28 * s} l${5 * s},${1 * s} M${x + 7 * s},${y - 16 * s} l${-5 * s},${1 * s} M${x - 5 * s},${y - 4 * s} l${4 * s},${1 * s}`, P.brown, 2 * s));
  h.grapes = (x, y, s = 1, c = P.purple) => k.L(`M${x},${y - 44 * s} q${2 * s},${-10 * s} ${8 * s},${-14 * s}`, P.brown, 3.5 * s) + k.E(x + 14 * s, y - 52 * s, 12 * s, 7 * s, P.leaf, -20) + [[-18, -34], [-6, -36], [6, -36], [18, -34], [-12, -22], [0, -24], [12, -22], [-6, -10], [6, -10], [0, 2]].map(([a, b]) => k.C(x + a * s, y + b * s, 8 * s, c)).join("") + k.D([[-18, -34], [-6, -36], [6, -36], [18, -34], [-12, -22], [0, -24], [12, -22], [-6, -10], [6, -10], [0, 2]].map(([a, b]) => `<circle cx="${x + (a - 3) * s}" cy="${y + (b - 3) * s}" r="${2 * s}" fill="${P.white}" opacity=".4"/>`).join(""));
  h.strawberry = (x, y, s = 1) => k.P(`M${x - 18 * s},${y - 22 * s} Q${x - 20 * s},${y + 4 * s} ${x},${y + 16 * s} Q${x + 20 * s},${y + 4 * s} ${x + 18 * s},${y - 22 * s} Q${x},${y - 30 * s} ${x - 18 * s},${y - 22 * s}Z`, P.red2) + k.P(`M${x - 14 * s},${y - 24 * s} l${6 * s},${6 * s} l${4 * s},${-6 * s} l${4 * s},${7 * s} l${4 * s},${-7 * s} l${4 * s},${6 * s} l${6 * s},${-6 * s} q${-14 * s},${-8 * s} ${-28 * s},0Z`, P.leafD) + k.D([[-8, -12], [4, -14], [10, -4], [-2, -2], [-10, 0], [4, 6], [-4, 10]].map(([a, b]) => `<ellipse cx="${x + a * s}" cy="${y + b * s}" rx="${1.4 * s}" ry="${2 * s}" fill="${P.gold}"/>`).join(""));
  h.melonSlice = (x, y, s = 1) => k.P(`M${x - 50 * s},${y} A${50 * s},${50 * s} 0 0 0 ${x + 50 * s},${y}Z`, P.leafD) + k.P(`M${x - 44 * s},${y} A${44 * s},${44 * s} 0 0 0 ${x + 44 * s},${y}Z`, P.wallGreen) + k.P(`M${x - 40 * s},${y} A${40 * s},${40 * s} 0 0 0 ${x + 40 * s},${y}Z`, P.pink) + k.D([[-20, 10], [0, 16], [20, 10], [-10, 26], [10, 26]].map(([a, b]) => `<ellipse cx="${x + a * s}" cy="${y + b * s}" rx="${2 * s}" ry="${3.4 * s}" fill="${P.ink}"/>`).join(""));
  h.watermelon = (x, y, s = 1) => k.E(x, y - 34 * s, 56 * s, 36 * s, P.leafD) + k.D([-36, -18, 0, 18, 36].map(d => `<path d="M${x + d * s},${y - 68 * s} q${-8 * s},${34 * s} 0,${68 * s}" stroke="${P.leaf}" stroke-width="${5 * s}" fill="none"/>`).join(""));
  h.chili = (x, y, s = 1, c = P.red2, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.P(`M${x - 30 * s},${y - 6 * s} Q${x - 10 * s},${y - 16 * s} ${x + 20 * s},${y - 6 * s} Q${x + 36 * s},${y + 2 * s} ${x + 40 * s},${y + 18 * s} Q${x + 24 * s},${y + 6 * s} ${x - 30 * s},${y + 8 * s}Z`, c) + k.R(x - 40 * s, y - 6 * s, 14 * s, 10 * s, P.leafD, 4) + k.L(`M${x - 40 * s},${y - 1 * s} q${-8 * s},0 ${-10 * s},${-8 * s}`, P.leafD, 3 * s) + k.D(`<path d="M${x - 20 * s},${y - 6 * s} Q${x},${y - 10 * s} ${x + 16 * s},${y - 3 * s}" stroke="${P.white}" stroke-width="${2.4 * s}" fill="none" opacity=".5"/>`));
  h.salt = (x, y, s = 1, ang = 0) => k.g(`rotate(${ang} ${x} ${y - 30 * s})`, k.R(x - 14 * s, y - 46 * s, 28 * s, 46 * s, GLASS, 6) + k.D(`<rect x="${x - 11 * s}" y="${y - 30 * s}" width="${22 * s}" height="${27 * s}" rx="4" fill="${P.white}"/>`) + k.P(`M${x - 14 * s},${y - 44 * s} Q${x - 14 * s},${y - 62 * s} ${x},${y - 62 * s} Q${x + 14 * s},${y - 62 * s} ${x + 14 * s},${y - 44 * s}Z`, P.grayL) + k.D(`<circle cx="${x - 5 * s}" cy="${y - 52 * s}" r="${1.8 * s}" fill="${P.grayD}"/><circle cx="${x + 5 * s}" cy="${y - 52 * s}" r="${1.8 * s}" fill="${P.grayD}"/><circle cx="${x}" cy="${y - 57 * s}" r="${1.8 * s}" fill="${P.grayD}"/>`));
  h.grains = (x, y, w = 30, hh = 30, c = P.white, n = 14) => k.D([...Array(n)].map((_, i) => `<rect x="${x - w / 2 + (i * 37 % 100) / 100 * w}" y="${y + (i * 61 % 100) / 100 * hh}" width="3" height="3" fill="${c}" stroke="${P.grayL}" stroke-width=".6"/>`).join(""));
  h.cube = (x, y, s = 1) => k.R(x - 9 * s, y - 18 * s, 18 * s, 18 * s, P.white, 3) + k.D(`<path d="M${x - 9 * s},${y - 13 * s} l${5 * s},${-5 * s} h${13 * s} M${x + 9 * s},${y - 18 * s} v${18 * s}" stroke="${P.grayL}" stroke-width="1.4" fill="none"/>`);
  h.sugarBowl = (x, y, s = 1) => k.P(`M${x - 30 * s},${y - 34 * s} Q${x - 30 * s},${y} ${x},${y} Q${x + 30 * s},${y} ${x + 30 * s},${y - 34 * s}Z`, P.blueL) + h.cube(x - 10 * s, y - 32 * s, s) + h.cube(x + 10 * s, y - 34 * s, s) + h.cube(x, y - 46 * s, s) + k.E(x, y - 34 * s, 30 * s, 5 * s, P.blueL) + k.D(`<path d="M${x - 22 * s},${y - 22 * s} q${22 * s},${10 * s} ${44 * s},0" stroke="${P.white}" stroke-width="${2.4 * s}" fill="none" opacity=".6"/>`);
  h.oilBottle = (x, y, s = 1) => h.bottle(x, y, s, P.green, P.leafD) + k.R(x - 14 * s, y - 44 * s, 28 * s, 22 * s, P.paper, 2) + k.D(`<ellipse cx="${x - 3 * s}" cy="${y - 33 * s}" rx="${4 * s}" ry="${6 * s}" fill="${P.leafD}"/><ellipse cx="${x + 5 * s}" cy="${y - 32 * s}" rx="${4 * s}" ry="${6 * s}" fill="${P.leaf}"/>`);
  h.olive = (x, y, s = 1, c = P.leaf) => k.E(x, y, 9 * s, 7 * s, c) + k.D(`<ellipse cx="${x - 3 * s}" cy="${y - 2 * s}" rx="${3 * s}" ry="${2 * s}" fill="${P.white}" opacity=".4"/>`);
  h.chocBar = (x, y, s = 1, bite = false) => k.R(x - 34 * s, y - 64 * s, 68 * s, 40 * s, P.brownD, 3) + k.D([0, 1, 2].map(c => [0, 1].map(r => `<rect x="${x - 30 * s + c * 21 * s}" y="${y - 60 * s + r * 17 * s}" width="${18 * s}" height="${14 * s}" rx="2" fill="${P.brown}"/>`).join("")).join("")) + k.R(x - 36 * s, y - 34 * s, 72 * s, 42 * s, P.red2, 3) + k.D(`<path d="M${x - 36 * s},${y - 34 * s} l${6 * s},${-5 * s} l${6 * s},${5 * s} l${6 * s},${-5 * s} l${6 * s},${5 * s} l${6 * s},${-5 * s} l${6 * s},${5 * s} l${6 * s},${-5 * s} l${6 * s},${5 * s} l${6 * s},${-5 * s} l${6 * s},${5 * s} l${6 * s},${-5 * s} l${6 * s},${5 * s}" fill="${P.grayL}"/><rect x="${x - 36 * s}" y="${y - 18 * s}" width="${72 * s}" height="${10 * s}" fill="${P.gold}"/>`);
  h.cake = (x, y, s = 1, o = {}) => {
    const w = 90 * s, top = y - 56 * s, c = o.c || P.rose, base = o.base || P.cream;
    let g = h.plate(x, y + 2 * s, w + 30 * s);
    g += k.R(x - w / 2, top, w, 54 * s, base, 8) + k.D(`<rect x="${x - w / 2}" y="${top + 24 * s}" width="${w}" height="${6 * s}" fill="${c}"/>`);
    g += k.P(`M${x - w / 2},${top + 8 * s} Q${x - w / 2},${top - 6 * s} ${x},${top - 6 * s} Q${x + w / 2},${top - 6 * s} ${x + w / 2},${top + 8 * s} V${top + 14 * s} ` + [...Array(6)].map((_, i) => `q${-w / 24},${(i % 2 ? 8 : 14) * s} ${-w / 12},0 q${-w / 24},${-4 * s} ${-w / 12},0`).join(" ") + "Z", c);
    if (o.candles) g += [-24, 0, 24].map(d => k.R(x + d * s - 4 * s, top - 32 * s, 8 * s, 28 * s, [P.blue2, P.gold, P.teal][(d / 24 + 1)], 2) + k.D(`<path d="M${x + d * s},${top - 36 * s} q${-6 * s},${-6 * s} 0,${-14 * s} q${6 * s},${8 * s} 0,${14 * s}Z" fill="${P.orange}"/>`)).join("");
    if (o.berries) g += [-30, -10, 10, 30].map(d => h.strawberry(x + d * s, top - 6 * s, .55 * s)).join("");
    if (o.cut) g += k.D(`<path d="M${x + 10 * s},${top - 4 * s} L${x + w / 2},${top + 4 * s} V${y} H${x + 10 * s}Z" fill="${o.cut}"/>`);
    return g;
  };
  h.cakeSlice = (x, y, s = 1, c = P.rose) => k.P(`M${x - 40 * s},${y} V${y - 40 * s} L${x + 40 * s},${y - 26 * s} V${y}Z`, P.cream) + k.P(`M${x - 40 * s},${y - 40 * s} L${x + 40 * s},${y - 26 * s} L${x + 22 * s},${y - 54 * s} Q${x - 30 * s},${y - 56 * s} ${x - 40 * s},${y - 40 * s}Z`, c) + k.D(`<path d="M${x - 40 * s},${y - 20 * s} L${x + 40 * s},${y - 13 * s}" stroke="${c}" stroke-width="${6 * s}"/><path d="M${x - 40 * s},${y - 40 * s} L${x + 40 * s},${y - 26 * s} v${6 * s} l${-10 * s},${4 * s} l${-10 * s},${-4 * s} l${-14 * s},${6 * s} l${-14 * s},${-6 * s} l${-14 * s},${6 * s} l${-18 * s},${-8 * s}Z" fill="${c}"/>`) + h.strawberry(x - 2 * s, y - 52 * s, .6 * s);
  h.cone = (x, y, s = 1, scoops = [P.rose], ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.P(`M${x - 18 * s},${y - 50 * s} H${x + 18 * s} L${x},${y}Z`, P.tan) + k.line(`M${x - 12 * s},${y - 50 * s} L${x + 6 * s},${y - 16 * s} M${x},${y - 50 * s} L${x + 10 * s},${y - 30 * s} M${x + 12 * s},${y - 50 * s} L${x - 6 * s},${y - 16 * s} M${x},${y - 50 * s} L${x - 10 * s},${y - 30 * s}`, P.brown, 1.6 * s) + scoops.map((c, i) => k.C(x, y - 60 * s - i * 22 * s, 20 * s, c) + k.P(`M${x - 20 * s},${y - 56 * s - i * 22 * s} q${5 * s},${8 * s} ${10 * s},0 q${5 * s},${8 * s} ${10 * s},0 q${5 * s},${8 * s} ${10 * s},0 q${5 * s},${8 * s} ${10 * s},0 V${y - 62 * s - i * 22 * s} H${x - 20 * s}Z`, c)).join(""));
  h.flan = (x, y, s = 1) => h.plate(x, y, 110 * s) + k.P(`M${x - 36 * s},${y - 2 * s} L${x - 26 * s},${y - 48 * s} H${x + 26 * s} L${x + 36 * s},${y - 2 * s}Z`, P.gold) + k.P(`M${x - 26 * s},${y - 48 * s} H${x + 26 * s} L${x + 28 * s},${y - 40 * s} q${-4 * s},${8 * s} ${-8 * s},${2 * s} q${-6 * s},${10 * s} ${-12 * s},0 q${-6 * s},${8 * s} ${-12 * s},0 q${-6 * s},${10 * s} ${-12 * s},0 q${-6 * s},${6 * s} ${-10 * s},${-2 * s}Z`, P.brown) + k.D(`<ellipse cx="${x}" cy="${y + 1 * s}" rx="${40 * s}" ry="${6 * s}" fill="${P.brown}" opacity=".7"/>`);
  h.sandwich = (x, y, s = 1) => k.R(x - 60 * s, y - 16 * s, 120 * s, 16 * s, P.tan, 8) + k.P(`M${x - 58 * s},${y - 16 * s} ` + [...Array(10)].map(() => `q${6 * s},${-10 * s} ${11.6 * s},0`).join(" ") + "Z", P.leaf) + k.R(x - 56 * s, y - 24 * s, 112 * s, 8 * s, P.gold, 2) + [-36, -12, 12, 36].map(d => k.E(x + d * s, y - 26 * s, 12 * s, 4 * s, P.red2)).join("") + k.P(`M${x - 60 * s},${y - 28 * s} Q${x - 62 * s},${y - 52 * s} ${x - 30 * s},${y - 54 * s} H${x + 30 * s} Q${x + 62 * s},${y - 52 * s} ${x + 60 * s},${y - 28 * s}Z`, P.tan) + k.line(`M${x - 34 * s},${y - 46 * s} l${10 * s},${8 * s} M${x - 6 * s},${y - 48 * s} l${10 * s},${8 * s} M${x + 22 * s},${y - 46 * s} l${10 * s},${8 * s}`, P.brown, 2.6 * s);
  h.pizza = (x, y, r = 56, o = {}) => {
    let g = k.E(x, y, r, r * .55, P.tan) + k.D(`<ellipse cx="${x}" cy="${y - 1}" rx="${r - 7}" ry="${r * .55 - 5}" fill="${P.red2}"/>`);
    g += k.D([[-.5, -.2], [.1, -.4], [.5, .05], [-.2, .3], [.3, .4], [-.55, .25], [0, 0]].map(([a, b], i) => `<ellipse cx="${x + a * r * .8}" cy="${y + b * r * .45}" rx="${r * .2}" ry="${r * .1}" fill="${P.gold}" transform="rotate(${i * 30} ${x + a * r * .8} ${y + b * r * .45})"/>`).join("") + [[-.3, -.1], [.35, -.15], [.05, .25], [-.5, .3], [.5, .35], [-.05, -.45]].map(([a, b]) => `<ellipse cx="${x + a * r * .8}" cy="${y + b * r * .45}" rx="${r * .1}" ry="${r * .06}" fill="${P.redD}"/>`).join("") + [[.25, 0], [-.15, .1]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r * .5}" r="${r * .04}" fill="${P.leafD}"/>`).join(""));
    if (o.cuts) g += k.D(`<path d="M${x - r + 6},${y} H${x + r - 6} M${x - r * .6},${y - r * .42} L${x + r * .6},${y + r * .42} M${x + r * .6},${y - r * .42} L${x - r * .6},${y + r * .42}" stroke="${P.brown}" stroke-width="2"/>`);
    if (o.missing) g += k.D(`<path d="M${x},${y} L${x + r - 2},${y} A${r},${r * .55} 0 0 1 ${x + r * .6},${y + r * .45}Z" fill="${o.missing}"/>`);
    return g;
  };
  h.pizzaSlice = (x, y, s = 1, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.P(`M${x},${y} L${x - 28 * s},${y - 64 * s} Q${x},${y - 74 * s} ${x + 28 * s},${y - 64 * s}Z`, P.gold) + k.P(`M${x - 30 * s},${y - 62 * s} Q${x},${y - 74 * s} ${x + 30 * s},${y - 62 * s} L${x + 28 * s},${y - 70 * s} Q${x},${y - 82 * s} ${x - 28 * s},${y - 70 * s}Z`, P.tan) + k.D(`<circle cx="${x - 8 * s}" cy="${y - 48 * s}" r="${6 * s}" fill="${P.redD}"/><circle cx="${x + 8 * s}" cy="${y - 34 * s}" r="${5 * s}" fill="${P.redD}"/><circle cx="${x + 2 * s}" cy="${y - 58 * s}" r="${4 * s}" fill="${P.redD}"/><path d="M${x - 14 * s},${y - 40 * s} q${4 * s},${8 * s} ${2 * s},${14 * s}" stroke="${P.gold}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`));
  h.paella = (x, y, r = 80) => k.L(`M${x - r},${y} h-18 M${x + r},${y} h18`, P.dark, 9) + k.E(x, y, r, r * .42, P.dark) + k.D(`<ellipse cx="${x}" cy="${y - 2}" rx="${r - 7}" ry="${r * .42 - 5}" fill="${P.gold}"/>` + [...Array(14)].map((_, i) => `<circle cx="${x + Math.cos(i * 2.4) * r * .6 * ((i % 3 + 1) / 3)}" cy="${y + Math.sin(i * 2.4) * r * .24 * ((i % 3 + 1) / 3)}" r="3.4" fill="${P.leaf}"/>`).join(""))
    + [[-.45, -.08, -20], [.05, -.18, 10], [.45, .02, 40], [-.1, .14, -60]].map(([a, b, ang]) => k.g(`rotate(${ang} ${x + a * r} ${y + b * r})`, k.L(`M${x + a * r - 10},${y + b * r} a10,9 0 1 1 10,9`, P.orange, 7))).join("")
    + k.D(`<path d="M${x + r * .25},${y + r * .22} l14,-12 a18,18 0 0 1 -14,12Z" fill="${P.gold}"/>`) + k.P(`M${x + r * .42},${y - r * .12} l18,-6 a18,18 0 0 1 -4,16Z`, P.gold);
  h.cookie = (x, y, r = 16) => k.C(x, y, r, P.tan) + k.D([[-.4, -.3], [.3, -.4], [.1, .2], [-.3, .4], [.5, .2]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .13}" fill="${P.brownD}"/>`).join(""));
  h.honey = (x, y, s = 1) => k.P(`M${x - 34 * s},${y - 60 * s} Q${x - 40 * s},${y - 30 * s} ${x - 32 * s},${y - 4 * s} Q${x},${y + 4 * s} ${x + 32 * s},${y - 4 * s} Q${x + 40 * s},${y - 30 * s} ${x + 34 * s},${y - 60 * s}Z`, P.orange) + k.R(x - 36 * s, y - 72 * s, 72 * s, 14 * s, P.brown, 5) + k.D(`<path d="M${x - 34 * s},${y - 58 * s} q${8 * s},${16 * s} ${16 * s},0 q${8 * s},${20 * s} ${16 * s},0 q${8 * s},${12 * s} ${16 * s},0 q${8 * s},${18 * s} ${18 * s},0" fill="${P.gold}"/><ellipse cx="${x - 18 * s}" cy="${y - 32 * s}" rx="${5 * s}" ry="${14 * s}" fill="${P.white}" opacity=".35"/>`) + k.R(x - 22 * s, y - 42 * s, 44 * s, 20 * s, P.paper, 3) + k.D(`<path d="M${x - 8 * s},${y - 32 * s} l${4 * s},${-6 * s} h${8 * s} l${4 * s},${6 * s} l${-4 * s},${6 * s} h${-8 * s}Z" fill="${P.gold}"/>`);
  h.dipper = (x, y, s = 1, ang = 30) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 3 * s, y - 70 * s, 6 * s, 56 * s, P.woodL, 3) + k.E(x, y - 10 * s, 11 * s, 14 * s, P.woodL) + k.D(`<path d="M${x - 11 * s},${y - 14 * s} h${22 * s} M${x - 11 * s},${y - 6 * s} h${22 * s}" stroke="${P.wood}" stroke-width="${2 * s}"/>`) + k.P(`M${x - 6 * s},${y + 2 * s} q${6 * s},${18 * s} 0,${24 * s} q${-4 * s},${-4 * s} 0,${-24 * s}Z`, P.orange));
  h.candy = (x, y, s = 1, c = P.pink, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.P(`M${x - 14 * s},${y} l${-14 * s},${-10 * s} v${20 * s}Z M${x + 14 * s},${y} l${14 * s},${-10 * s} v${20 * s}Z`, c) + k.C(x, y, 14 * s, c) + k.D(`<path d="M${x - 8 * s},${y - 8 * s} l${16 * s},${16 * s} M${x - 1 * s},${y - 13 * s} l${12 * s},${12 * s} M${x - 13 * s},${y - 1 * s} l${12 * s},${12 * s}" stroke="${P.white}" stroke-width="${2.4 * s}" opacity=".7"/>`));
  h.lolly = (x, y, s = 1, c = P.red2) => k.R(x - 2.5 * s, y - 40 * s, 5 * s, 44 * s, P.white, 2) + k.C(x, y - 54 * s, 20 * s, c) + k.D(`<path d="M${x},${y - 54 * s} m${-14 * s},0 a${14 * s},${14 * s} 0 1 1 ${14 * s},${14 * s} a${9 * s},${9 * s} 0 1 1 ${-9 * s},${-9 * s} a${4 * s},${4 * s} 0 1 1 ${4 * s},${4 * s}" stroke="${P.white}" stroke-width="${3.5 * s}" fill="none"/>`);
  h.jar = (x, y, w = 80, hh = 100, inner = "") => k.R(x - w / 2, y - hh, w, hh, GLASS, 14) + inner + k.R(x - w / 2 + 6, y - hh - 12, w - 12, 16, P.red2, 5) + k.D(`<path d="M${x - w / 2 + 10},${y - hh + 16} V${y - 16}" stroke="${P.white}" stroke-width="5" stroke-linecap="round" opacity=".8"/>`);
  h.sauce = (x, y, s = 1) => k.bowlS ? "" : h.bowl(x, y, 70 * s, P.white, P.red2);
  h.peel = (x, y, s = 1) => k.L(`M${x},${y} q${10 * s},${14 * s} ${-2 * s},${24 * s} q${-14 * s},${10 * s} ${-2 * s},${24 * s} q${12 * s},${10 * s} ${0},${22 * s}`, P.orange, 6 * s);
  h.flower = (x, y, c = P.rose) => k.L(`M${x},${y} v-24`, P.leafD, 3) + [0, 72, 144, 216, 288].map(a => k.C(x + Math.cos(a * Math.PI / 180) * 6, y - 30 + Math.sin(a * Math.PI / 180) * 6, 5, c)).join("") + k.C(x, y - 30, 4, P.gold);

  // ---------- plants & garden ----------
  h.soil = (x, w, y = 236, hh = 40) => k.R(x, y - 6, w, hh, P.brownD, 10) + k.D(`<path d="M${x + 10},${y + 6} h${w - 20} M${x + 20},${y + 18} h${w - 40}" stroke="${P.brown}" stroke-width="3" stroke-dasharray="10 8"/>`);
  h.tomatoPlant = (x, y, s = 1, fruit = P.red2) => k.R(x - 3 * s, y - 150 * s, 6 * s, 150 * s, P.woodL, 2) + k.L(`M${x},${y} q${-16 * s},${-50 * s} ${4 * s},${-90 * s} q${14 * s},${-26 * s} ${-4 * s},${-56 * s}`, P.leafD, 5 * s) + [[-30, -70, -30], [26, -96, 30], [-24, -124, -40], [24, -50, 35], [16, -140, 20]].map(([dx, dy, a]) => k.E(x + dx * s, y + dy * s, 20 * s, 9 * s, P.leaf, a)).join("") + [[-14, -48], [10, -78], [-12, -100], [16, -116]].map(([dx, dy]) => h.tomato(x + dx * s, y + dy * s, 12 * s, fruit)).join("");
  h.wilted = (x, y, s = 1) => k.P(`M${x - 24 * s},${y - 40 * s} h${48 * s} l${-6 * s},${40 * s} h${-36 * s}Z`, P.red) + k.L(`M${x},${y - 40 * s} q${2 * s},${-30 * s} ${18 * s},${-36 * s} q${12 * s},${4 * s} ${14 * s},${22 * s}`, P.brown, 4 * s) + k.E(x + 30 * s, y - 50 * s, 6 * s, 14 * s, P.tan, 10) + k.E(x - 12 * s, y - 50 * s, 6 * s, 14 * s, P.tan, -40) + k.L(`M${x},${y - 40 * s} q${-6 * s},${-10 * s} ${-12 * s},${-10 * s}`, P.brown, 3 * s);
  h.wateringCan = (x, y, s = 1) => k.L(`M${x - 22 * s},${y - 54 * s} q${-18 * s},${0} ${-18 * s},${20 * s}`, P.teal, 6 * s) + k.L(`M${x + 20 * s},${y - 26 * s} L${x + 52 * s},${y - 56 * s}`, P.teal, 8 * s) + k.R(x - 24 * s, y - 50 * s, 48 * s, 50 * s, P.teal, 8) + k.E(x + 56 * s, y - 60 * s, 8 * s, 5 * s, P.teal, -40);
  h.grill = (x, w = 140) => k.R(x + 16, 186, 8, 50, P.dark, 2) + k.R(x + w - 24, 186, 8, 50, P.dark, 2) + k.R(x + w / 2 - 4, 186, 8, 50, P.dark, 2) + k.P(`M${x},150 H${x + w} Q${x + w - 6},192 ${x + w / 2},192 Q${x + 6},192 ${x},150Z`, P.dark) + k.D(`<path d="M${x + 6},${150} h${w - 12}" stroke="${P.grayL}" stroke-width="3"/>` + [...Array(9)].map((_, i) => `<path d="M${x + 12 + i * (w - 24) / 8},146 v6" stroke="${P.grayL}" stroke-width="2"/>`).join("")) + h.flameRow(x + 20, 156, w - 40);
  h.flameRow = (x, y, w) => k.D([...Array(5)].map((_, i) => `<path d="M${x + i * w / 4 - 6},${y} q6,-14 6,-4 q6,-12 6,4Z" fill="${P.orange}"/>`).join(""));
  h.vine = (x, w) => k.R(x, 60, 10, 176, P.wood, 2) + k.R(x + w - 10, 60, 10, 176, P.wood, 2) + k.R(x - 6, 54, w + 12, 12, P.woodL, 3) + [...Array(Math.round(w / 26))].map((_, i) => k.E(x + 10 + i * 26, 70 + (i % 2) * 6, 18, 11, i % 2 ? P.leaf : P.leafD, i * 30)).join("");

  // ---------- creatures ----------
  h.mouse = (x, y, s = 1, c = P.gray) => k.L(`M${x + 26 * s},${y - 6 * s} q${30 * s},${4 * s} ${36 * s},${-20 * s}`, P.rose, 3 * s) + k.P(`M${x - 34 * s},${y - 14 * s} Q${x - 10 * s},${y - 46 * s} ${x + 22 * s},${y - 24 * s} Q${x + 34 * s},${y - 10 * s} ${x + 24 * s},${y} H${x - 20 * s} Q${x - 32 * s},${y - 4 * s} ${x - 34 * s},${y - 14 * s}Z`, c) + k.C(x - 14 * s, y - 34 * s, 11 * s, c) + k.D(`<circle cx="${x - 14 * s}" cy="${y - 34 * s}" r="${6.5 * s}" fill="${P.rose}"/>`) + k.D(`<circle cx="${x - 26 * s}" cy="${y - 22 * s}" r="${2.6 * s}" fill="${P.ink}"/><circle cx="${x - 37 * s}" cy="${y - 14 * s}" r="${3 * s}" fill="${P.pink}"/><path d="M${x - 36 * s},${y - 12 * s} l${-12 * s},${-4 * s} M${x - 36 * s},${y - 10 * s} l${-12 * s},${3 * s}" stroke="${P.ink}" stroke-width="${.9 * s}" opacity=".6"/>`) + k.E(x - 10 * s, y - 1 * s, 6 * s, 3 * s, P.rose) + k.E(x + 12 * s, y - 1 * s, 6 * s, 3 * s, P.rose);
  h.hen = (x, y, s = 1) => k.P(`M${x + 30 * s},${y - 40 * s} q${16 * s},${-26 * s} ${22 * s},${-34 * s} q${4 * s},${16 * s} ${-2 * s},${30 * s} q${10 * s},${-10 * s} ${14 * s},${-14 * s} q${0},${20 * s} ${-14 * s},${34 * s}Z`, P.cream) + k.E(x, y - 30 * s, 40 * s, 30 * s, P.white) + k.C(x - 30 * s, y - 66 * s, 17 * s, P.white) + k.P(`M${x - 40 * s},${y - 80 * s} q${2 * s},${-12 * s} ${8 * s},${-6 * s} q${4 * s},${-10 * s} ${9 * s},${-2 * s} q${6 * s},${-8 * s} ${8 * s},${4 * s} q${-12 * s},${2 * s} ${-25 * s},${4 * s}Z`, P.red2) + k.P(`M${x - 46 * s},${y - 66 * s} l${-14 * s},${4 * s} l${14 * s},${5 * s}Z`, P.gold) + k.E(x - 42 * s, y - 52 * s, 4 * s, 6 * s, P.red2) + k.D(`<circle cx="${x - 34 * s}" cy="${y - 70 * s}" r="${2.6 * s}" fill="${P.ink}"/><path d="M${x - 10 * s},${y - 36 * s} q${20 * s},${18 * s} ${36 * s},${-4 * s}" stroke="${P.grayL}" stroke-width="${3 * s}" fill="none"/>`);
  h.nest = (x, y, w = 110) => k.P(`M${x - w / 2},${y - 20} Q${x},${y + 10} ${x + w / 2},${y - 20} L${x + w / 2 - 8},${y} H${x - w / 2 + 8}Z`, P.tan) + k.D([...Array(7)].map((_, i) => `<path d="M${x - w / 2 + 6 + i * w / 7},${y - 16} l${w / 8},${12} M${x - w / 2 + 14 + i * w / 7},${y - 4} l${w / 9},${-12}" stroke="${P.brown}" stroke-width="2"/>`).join(""));
  h.monkey = (x, y, s = 1) => k.L(`M${x + 24 * s},${y - 14 * s} q${34 * s},${-4 * s} ${30 * s},${-34 * s} q${-4 * s},${-16 * s} ${-14 * s},${-8 * s}`, P.brown, 6 * s)
    + k.P(`M${x - 28 * s},${y} Q${x - 32 * s},${y - 60 * s} ${x},${y - 62 * s} Q${x + 32 * s},${y - 60 * s} ${x + 28 * s},${y}Z`, P.brown) + k.E(x, y - 28 * s, 17 * s, 22 * s, P.tan)
    + k.C(x - 30 * s, y - 92 * s, 11 * s, P.brown) + k.C(x + 30 * s, y - 92 * s, 11 * s, P.brown) + k.D(`<circle cx="${x - 30 * s}" cy="${y - 92 * s}" r="${6 * s}" fill="${P.tan}"/><circle cx="${x + 30 * s}" cy="${y - 92 * s}" r="${6 * s}" fill="${P.tan}"/>`)
    + k.C(x, y - 90 * s, 28 * s, P.brown) + k.P(`M${x - 20 * s},${y - 92 * s} q${0},${-14 * s} ${10 * s},${-12 * s} q${10 * s},${4 * s} ${10 * s},${2 * s} q${0},${-6 * s} ${10 * s},${-2 * s} q${10 * s},${-2 * s} ${10 * s},${12 * s} q${6 * s},${26 * s} ${-20 * s},${28 * s} q${-26 * s},${-2 * s} ${-20 * s},${-28 * s}Z`, P.tan)
    + k.D(`<circle cx="${x - 8 * s}" cy="${y - 94 * s}" r="${3 * s}" fill="${P.ink}"/><circle cx="${x + 8 * s}" cy="${y - 94 * s}" r="${3 * s}" fill="${P.ink}"/><path d="M${x - 9 * s},${y - 78 * s} q${9 * s},${7 * s} ${18 * s},0" stroke="${P.ink}" stroke-width="${2.2 * s}" fill="none"/>`);
  h.rabbit = (x, y, s = 1, c = P.white) => k.E(x - 10 * s, y - 104 * s, 8 * s, 26 * s, c, -10) + k.E(x + 10 * s, y - 104 * s, 8 * s, 26 * s, c, 10) + k.D(`<ellipse cx="${x - 10 * s}" cy="${y - 104 * s}" rx="${4 * s}" ry="${18 * s}" fill="${P.rose}" transform="rotate(-10 ${x - 10 * s} ${y - 104 * s})"/><ellipse cx="${x + 10 * s}" cy="${y - 104 * s}" rx="${4 * s}" ry="${18 * s}" fill="${P.rose}" transform="rotate(10 ${x + 10 * s} ${y - 104 * s})"/>`)
    + k.C(x + 34 * s, y - 20 * s, 10 * s, c) + k.E(x, y - 30 * s, 34 * s, 30 * s, c) + k.C(x, y - 70 * s, 24 * s, c) + k.E(x - 16 * s, y - 2 * s, 12 * s, 6 * s, c) + k.E(x + 16 * s, y - 2 * s, 12 * s, 6 * s, c)
    + k.D(`<circle cx="${x - 9 * s}" cy="${y - 74 * s}" r="${3 * s}" fill="${P.ink}"/><circle cx="${x + 9 * s}" cy="${y - 74 * s}" r="${3 * s}" fill="${P.ink}"/><path d="M${x - 3 * s},${y - 64 * s} h${6 * s} l${-3 * s},${3 * s}Z" fill="${P.pink}"/><rect x="${x - 4 * s}" y="${y - 58 * s}" width="${8 * s}" height="${6 * s}" fill="${P.white}" stroke="${P.grayL}"/>`);
  h.fly = (x, y, s = 1) => k.E(x - 6 * s, y - 8 * s, 8 * s, 5 * s, P.cloud, -30) + k.E(x + 6 * s, y - 8 * s, 8 * s, 5 * s, P.cloud, 30) + k.E(x, y, 7 * s, 9 * s, P.ink) + k.D(`<circle cx="${x - 3 * s}" cy="${y - 7 * s}" r="${2.4 * s}" fill="${P.red2}"/><circle cx="${x + 3 * s}" cy="${y - 7 * s}" r="${2.4 * s}" fill="${P.red2}"/>`);
  h.bee = (x, y, s = 1) => k.E(x - 4 * s, y - 12 * s, 8 * s, 10 * s, P.cloud, -20) + k.E(x + 6 * s, y - 12 * s, 8 * s, 10 * s, P.cloud, 20) + k.E(x, y, 15 * s, 10 * s, P.gold) + k.D(`<path d="M${x - 5 * s},${y - 9 * s} v${18 * s} M${x + 3 * s},${y - 10 * s} v${20 * s}" stroke="${P.ink}" stroke-width="${3 * s}"/><circle cx="${x + 11 * s}" cy="${y - 2 * s}" r="${1.8 * s}" fill="${P.ink}"/>`);
  h.dogBowl = (x, y, c = P.red2, fill = null) => k.P(`M${x - 34},${y - 18} H${x + 34} L${x + 28},${y} H${x - 28}Z`, c) + k.E(x, y - 18, 34, 6, c) + k.D(`<ellipse cx="${x}" cy="${y - 18}" rx="28" ry="4" fill="${fill || P.grayD}"/>`);
  h.kibble = (x, y) => k.D([...Array(9)].map((_, i) => `<circle cx="${x - 20 + i * 5}" cy="${y - 20 - (i % 3) * 3}" r="4" fill="${P.brown}"/>`).join(""));
  h.saucer = (x, y, fill = P.white) => k.E(x, y, 34, 8, P.blue2) + k.D(`<ellipse cx="${x}" cy="${y - 2}" rx="26" ry="5" fill="${fill}"/>`);

  // ---------- people helpers ----------
  const ENDS = { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [6, 112], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70], head: [14, 140] };
  // where a person's hand ends up: side 0 = left (viewer's left), 1 = right
  h.hand = (o, side) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1), a = (o.arms || ["down", "down"])[side], sg = side ? 1 : -1, [ex, ey] = ENDS[a] || ENDS.down; return [o.x + sg * (a === "mouth" || a === "head" ? -ex : ex) * u, o.y - ey * u]; };
  h.headPos = (o) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return [o.x, o.y - 124 * u, (o.age === "kid" ? 25 : 22) * u]; };
  h.person = (o) => k.person(o);
  // a person with something held in a hand (drawn after the person)
  h.holding = (o, side, fn) => { const [hx, hy] = h.hand(o, side); return k.person(o) + fn(hx, hy); };
  h.blush = (o) => { const [x, y, r] = h.headPos(o); return k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="${P.red2}" opacity=".35"/>`); };
  h.sweat = (o) => { const [x, y, r] = h.headPos(o); return h.drop(x - r * 1.25, y - r * .2, .9, P.blue2) + h.drop(x + r * 1.3, y - r * .5, .8, P.blue2); };
  h.chefHat = (o) => { const [x, y, r] = h.headPos(o); return k.R(x - r * .8, y - r * 1.15, r * 1.6, r * .5, P.white, 3) + k.C(x - r * .5, y - r * 1.35, r * .42, P.white) + k.C(x + r * .5, y - r * 1.35, r * .42, P.white) + k.C(x, y - r * 1.55, r * .5, P.white); };
  h.apron = (o, c = P.white) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1), x = o.x, y = o.y; return k.P(`M${x - 13 * u},${y - 96 * u} h${26 * u} v${18 * u} l${6 * u},${4 * u} v${36 * u} h${-38 * u} v${-36 * u} l${6 * u},${-4 * u}Z`, c); };
  h.bowtie = (o) => { const u = o.s || 1, x = o.x, y = o.y - 98 * u; return k.P(`M${x},${y} l${-10 * u},${-6 * u} v${12 * u}Z M${x},${y} l${10 * u},${-6 * u} v${12 * u}Z`, P.ink) + k.C(x, y, 3 * u, P.ink); };
  h.backpack = (o, c = P.red2) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return k.R(o.x - 34 * u, o.y - 96 * u, 16 * u, 44 * u, c, 6); };
  // food at the side of the mouth (never over the face): fn(mx, my, r)
  h.eater = (o, fn) => { const [x, y, r] = h.headPos(o); return k.person(o) + fn(x + r * 1.15, y + r * .55, r); };
  h.flipX = (x, s) => k.g(`translate(${2 * x},0) scale(-1,1)`, s);
  h.moonWindow = (x = 200, y = 30, w = 70, hh = 56) => k.flat(`<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" fill="${P.navy}"/><circle cx="${x + w * .62}" cy="${y + hh * .4}" r="9" fill="${P.cream}"/><circle cx="${x + w * .66}" cy="${y + hh * .36}" r="7.5" fill="${P.navy}"/><circle cx="${x + 16}" cy="${y + 16}" r="1.6" fill="${P.white}"/><circle cx="${x + 26}" cy="${y + 36}" r="1.4" fill="${P.white}"/><path d="M${x + w / 2},${y + 6} V${y + hh - 6} M${x + 6},${y + hh / 2} H${x + w - 6}" stroke="${P.paper}" stroke-width="4"/>`);
  h.sunWindow = (x = 200, y = 30, w = 70, hh = 56) => k.flat(`<circle cx="${x + w * .3}" cy="${y + hh * .7}" r="12" fill="${P.gold}"/><path d="M${x + w / 2},${y + 6} V${y + hh - 6} M${x + 6},${y + hh / 2} H${x + w - 6}" stroke="${P.paper}" stroke-width="4"/>`);
  h.snowWindow = (x = 200, y = 30, w = 70, hh = 56) => k.flat(`<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" fill="${P.blue}"/>` + [[.2, .3], [.45, .2], [.7, .35], [.3, .65], [.6, .7], [.85, .6], [.15, .85]].map(([a, b]) => `<circle cx="${x + a * w}" cy="${y + b * hh}" r="2.4" fill="${P.white}"/>`).join("") + `<rect x="${x + 6}" y="${y + hh - 14}" width="${w - 12}" height="8" fill="${P.white}"/><path d="M${x + w / 2},${y + 6} V${y + hh - 6} M${x + 6},${y + hh / 2} H${x + w - 6}" stroke="${P.paper}" stroke-width="4"/>`);
  h.highchair = (x, y = 236) => k.R(x - 36, y - 108, 72, 10, P.woodLL, 4) + k.R(x - 32, y - 150, 10, 60, P.woodL, 3) + k.R(x + 22, y - 150, 10, 60, P.woodL, 3) + k.L(`M${x - 28},${y - 98} L${x - 40},${y} M${x + 28},${y - 98} L${x + 40},${y}`, P.woodL, 8) + k.L(`M${x - 34},${y - 40} H${x + 34}`, P.woodL, 6);
  h.baby = (x, y, s = 1, o = {}) => { const r = 24 * s; let g = k.R(x - 22 * s, y - 40 * s, 44 * s, 44 * s, o.top || P.lilac, 16 * s); g += (o.arms || ""); g += k.head({ x, y: y - 40 * s - r * .8, r, hair: "bald", hc: P.hair.blond, mood: o.mood || "happy", skin: o.skin || P.skin[1] }); g += k.C(x, y - 40 * s - r * 1.8, 4 * s, P.hair.blond); return g; };
  h.teapot = (x, y, s = 1, c = P.teal) => k.L(`M${x + 30 * s},${y - 20 * s} q${20 * s},${-6 * s} ${26 * s},${-26 * s}`, c, 7 * s) + k.L(`M${x - 30 * s},${y - 34 * s} q${-22 * s},${0} ${-18 * s},${20 * s}`, c, 6 * s) + k.P(`M${x - 34 * s},${y - 6 * s} Q${x - 40 * s},${y - 48 * s} ${x},${y - 48 * s} Q${x + 40 * s},${y - 48 * s} ${x + 34 * s},${y - 6 * s} Q${x},${y + 4 * s} ${x - 34 * s},${y - 6 * s}Z`, c) + k.E(x, y - 48 * s, 18 * s, 5 * s, c) + k.C(x, y - 56 * s, 5 * s, c) + k.D(`<path d="M${x - 24 * s},${y - 24 * s} h${48 * s}" stroke="${P.white}" stroke-width="${3 * s}" opacity=".5"/>`);
  h.mitt = (x, y, s = 1, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.P(`M${x - 12 * s},${y} V${y - 24 * s} Q${x - 12 * s},${y - 36 * s} ${x},${y - 36 * s} Q${x + 12 * s},${y - 36 * s} ${x + 12 * s},${y - 24 * s} V${y}Z`, P.red2) + k.E(x - 15 * s, y - 16 * s, 6 * s, 10 * s, P.red2, -20) + k.R(x - 13 * s, y - 4 * s, 26 * s, 8 * s, P.white, 3));
  h.bananaBunch = (x, y, s = 1, c = P.gold) => [-28, -10, 8, 26].map((a, i) => k.g(`rotate(${a} ${x} ${y - 46 * s})`, k.P(`M${x - 4 * s},${y - 46 * s} Q${x - 18 * s},${y - 6 * s} ${x + 4 * s},${y + 14 * s} Q${x + 10 * s},${y + 12 * s} ${x + 6 * s},${y + 6 * s} Q${x - 4 * s},${y - 14 * s} ${x + 6 * s},${y - 46 * s}Z`, c))).join("") + k.R(x - 6 * s, y - 60 * s, 12 * s, 16 * s, P.brownD, 3);
  h.banana = (x, y, s = 1, c = P.gold, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.P(`M${x - 40 * s},${y - 14 * s} Q${x},${y + 30 * s} ${x + 40 * s},${y - 14 * s} Q${x + 42 * s},${y - 4 * s} ${x + 36 * s},${y + 2 * s} Q${x},${y + 34 * s} ${x - 38 * s},${y - 2 * s} Q${x - 44 * s},${y - 8 * s} ${x - 40 * s},${y - 14 * s}Z`, c) + k.R(x + 34 * s, y - 22 * s, 8 * s, 10 * s, P.brownD, 2) + k.D(`<path d="M${x - 30 * s},${y - 4 * s} Q${x},${y + 22 * s} ${x + 30 * s},${y - 4 * s}" stroke="${P.white}" stroke-width="${2.4 * s}" fill="none" opacity=".45"/><circle cx="${x - 40 * s}" cy="${y - 8 * s}" r="${2.4 * s}" fill="${P.brownD}"/>`));
  h.spatula = (x, y, s = 1, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 3 * s, y, 6 * s, 50 * s, P.ink, 3) + k.R(x - 12 * s, y - 24 * s, 24 * s, 28 * s, P.grayL, 4));
  h.ladle = (x, y, s = 1, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 3 * s, y - 70 * s, 6 * s, 70 * s, P.woodL, 3) + k.E(x, y, 14 * s, 8 * s, P.woodL));
  h.whisk = (x, y, s = 1, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 4 * s, y - 60 * s, 8 * s, 26 * s, P.red2, 3) + k.line(`M${x},${y - 36 * s} q${-14 * s},${20 * s} 0,${36 * s} q${14 * s},${-16 * s} 0,${-36 * s} M${x},${y - 36 * s} q${-26 * s},${26 * s} 0,${36 * s} q${26 * s},${-10 * s} 0,${-36 * s}`, P.gray, 2.2));
  h.peeler = (x, y, s = 1, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 4 * s, y, 8 * s, 30 * s, P.teal, 3) + k.R(x - 9 * s, y - 16 * s, 18 * s, 18 * s, P.grayL, 4) + k.D(`<path d="M${x - 5 * s},${y - 8 * s} h${10 * s}" stroke="${P.grayD}" stroke-width="${1.6 * s}"/>`));
  h.peels = (x, y) => k.D([[-12, 0, 20], [6, -4, -30], [16, 2, 50], [-2, 4, -70]].map(([a, b, r]) => `<path d="M${x + a},${y + b} q8,-6 16,0" stroke="${P.tan}" stroke-width="5" fill="none" stroke-linecap="round" transform="rotate(${r} ${x + a} ${y + b})"/>`).join(""));
  h.stink = (x, y, s = 1) => k.line(`M${x - 12 * s},${y} q${-8 * s},${-10 * s} 0,${-20 * s} q${8 * s},${-10 * s} 0,${-20 * s} M${x + 4 * s},${y - 4 * s} q${-8 * s},${-10 * s} 0,${-20 * s} q${8 * s},${-10 * s} 0,${-20 * s} M${x + 20 * s},${y} q${-8 * s},${-10 * s} 0,${-20 * s} q${8 * s},${-10 * s} 0,${-20 * s}`, P.green, 3.4 * s);
  h.heat = (x, y, s = 1) => k.line(`M${x - 20 * s},${y} q${-6 * s},${-8 * s} 0,${-16 * s} q${6 * s},${-8 * s} 0,${-16 * s} M${x},${y} q${-6 * s},${-8 * s} 0,${-16 * s} q${6 * s},${-8 * s} 0,${-16 * s} M${x + 20 * s},${y} q${-6 * s},${-8 * s} 0,${-16 * s} q${6 * s},${-8 * s} 0,${-16 * s}`, P.red2, 3.4 * s);
  h.snowflake = (x, y, s = 1) => k.line(`M${x - 9 * s},${y} h${18 * s} M${x - 4.5 * s},${y - 8 * s} l${9 * s},${16 * s} M${x + 4.5 * s},${y - 8 * s} l${-9 * s},${16 * s}`, P.white, 2.6 * s);
  h.balloon = (x, y, c) => k.line(`M${x},${y + 26} q-6,20 4,40`, P.grayD, 1.6) + k.E(x, y, 20, 25, c) + k.P(`M${x - 4},${y + 28} h8 l-4,-6Z`, c);
  h.bunting = (y = 22) => k.flat(`<path d="M0,${y} Q150,${y + 26} 300,${y}" stroke="${P.grayD}" stroke-width="1.6" fill="none"/>`) + [...Array(9)].map((_, i) => { const x = 14 + i * 34, yy = y + Math.sin(i / 8 * Math.PI) * 16; return k.P(`M${x - 10},${yy} h20 l-10,18Z`, [P.red2, P.gold, P.teal, P.blue2, P.pink][i % 5]); }).join("");
  h.umbrella = (x, y) => k.R(x - 2, y - 150, 4, 150, P.grayD, 2) + k.P(`M${x - 70},${y - 130} Q${x},${y - 200} ${x + 70},${y - 130} Q${x + 52},${y - 140} ${x + 35},${y - 130} Q${x + 18},${y - 140} ${x},${y - 130} Q${x - 18},${y - 140} ${x - 35},${y - 130} Q${x - 52},${y - 140} ${x - 70},${y - 130}Z`, P.red2) + k.D(`<path d="M${x - 35},${y - 130} Q${x - 20},${y - 180} ${x},${y - 166} Q${x + 20},${y - 180} ${x + 35},${y - 130}" fill="${P.white}" opacity=".85"/>`);
  h.lights = (y = 40) => k.flat(`<path d="M0,${y} Q75,${y + 24} 150,${y} T300,${y}" stroke="${P.dark}" stroke-width="1.6" fill="none"/>`) + [...Array(10)].map((_, i) => { const x = 15 + i * 30, yy = y + Math.abs(Math.sin((i * 30 + 15) / 150 * Math.PI)) * 12 + 2; return k.D(`<circle cx="${x}" cy="${yy + 4}" r="9" fill="${P.gold}" opacity=".35"/>`) + k.C(x, yy + 4, 4.5, P.gold); }).join("");
  h.school = (x, w = 150) => k.R(x, 110, w, 126, P.red, 2) + k.P(`M${x - 8},112 L${x + w / 2},70 L${x + w + 8},112Z`, P.redD) + k.R(x + w / 2 - 20, 176, 40, 60, P.wood, 3) + [0, 1, 2, 3].map(i => k.R(x + 12 + (i % 2) * (w - 54) + (i > 1 ? 0 : 0), 124 + (i > 1 ? 0 : 0), 30, 26, P.blueL, 2)).join("") + h.clockAt(x + w / 2, 98, 11, 8, 0) + k.R(x + w - 14, 30, 4, 50, P.grayD, 1) + k.P(`M${x + w - 10},32 h30 l-6,9 l6,9 h-30Z`, P.gold);
  h.bench = (x, w = 120) => k.R(x, 186, w, 10, P.woodL, 3) + k.R(x, 160, w, 10, P.woodL, 3) + k.R(x + 10, 170, 8, 66, P.wood, 2) + k.R(x + w - 18, 170, 8, 66, P.wood, 2);
  h.blanket = (x, y, w = 220, c = P.red2) => k.P(`M${x + 20},${y - 30} H${x + w - 20} L${x + w},${y} H${x}Z`, c) + k.D([...Array(6)].map((_, i) => `<path d="M${x + 20 + i * (w - 40) / 5},${y - 30} L${x + i * w / 5},${y}" stroke="${P.white}" stroke-width="6" opacity=".5"/>`).join("") + `<path d="M${x + 10},${y - 15} H${x + w - 10}" stroke="${P.white}" stroke-width="6" opacity=".5"/>`);
  h.frameArt = (x, y) => k.frame(x, y);
  h.restaurant = () => k.flat(`<rect width="300" height="300" fill="${P.wall2}"/><rect y="150" width="300" height="86" fill="${P.wood}"/><path d="M0,150 H300" stroke="${P.woodLL}" stroke-width="6"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 30 + 15},156 V236" stroke="${P.woodL}" stroke-width="2"/>`).join("") + `<rect y="236" width="300" height="64" fill="${P.floor2}"/>`) + k.frame(30, 40, 60, 46) + k.frame(210, 40, 60, 46) + k.D(`<circle cx="150" cy="40" r="16" fill="${P.gold}" opacity=".5"/><path d="M150,0 V26" stroke="${P.dark}" stroke-width="2"/>`) + k.P(`M134,38 h32 l-6,-14 h-20Z`, P.dark);
  h.bakery = () => k.bg.store();
  h.cloud = (x, y, s = 1) => k.E(x, y, 34 * s, 12 * s, P.cloud) + k.E(x + 16 * s, y - 8 * s, 20 * s, 12 * s, P.cloud);
  h.stars = (x, y, s = 1) => h.sparkle(x, y, s) + h.sparkle(x + 22 * s, y + 16 * s, s * .6);
  return h;
}

export default {
  // ---------- el pan ----------
  pan_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 34) + k.plant(268, 236, .8),
    subj: h.dtable(30, 168, 230, P.white, { check: P.blueL }) + h.board(40, 168, 140, 14) + h.loaf(104, 154, 1.2) + h.knife(150, 152, .55) + h.baguette(222, 150, .62, -18) + h.toast(240, 166, .62),
  })),
  pan_2: S((k, h, P) => {
    const g = { x: 96, y: 236, hair: "bun", hc: P.hair.gray, glasses: true, top: P.purple, dress: true, arms: ["front", "front"], skin: P.skin[1], mood: "happy" };
    return {
      bg: k.bg.kitchen() + h.counter(250, 50),
      subj: h.stove(176, 100, { glow: true }) + k.person(g) + h.apron(g) + k.R(40, 164, 120, 8, P.grayD, 3) + h.loaf(72, 164, .6) + h.loaf(128, 164, .6) + h.mitt(56, 178, .7, -10) + h.mitt(136, 178, .7, 10) + h.steam(100, 112, .8),
    };
  }),
  // ---------- el agua ----------
  agua_1: S((k, h, P) => {
    const o = { x: 140, y: 236, hair: "short", hc: P.hair.black, top: P.teal, arms: ["hip", "mouth"], skin: P.skin[2], mood: "eat" };
    const [hx, hy] = h.hand(o, 1);
    return {
      bg: k.bg.kitchen() + h.counter(196, 104) + h.bottle(250, 168, .7, P.blueL, P.blue),
      subj: h.eater(o, (mx, my) => k.g(`rotate(-35 ${mx} ${my})`, h.glass(mx + 14, my + 40, .8, P.blue2, .6))),
    };
  }),
  agua_2: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wallGreen }) + k.plant(40, 236, .9) + k.door(250, 236, 50, 150),
    subj: k.dog(150, 222, .85, P.tan, P.brown) + h.dogBowl(150, 248, P.blue2, P.blue2) + k.E(150, 160, 6, 9, P.pink) + h.drop(122, 216, .8, P.blue2) + h.drop(180, 214, .7, P.blue2),
  })),
  // ---------- la leche ----------
  leche_1: S((k, h, P) => {
    const o = { x: 110, y: 236, hair: "long", hc: P.hair.red, top: P.gold, arms: ["front", "mouth"], legs: "sit", skin: P.skin[0], mood: "eat" };
    const [hx, hy] = h.hand(o, 1);
    return {
      bg: k.bg.kitchen() + h.sunWindow(),
      subj: h.eater(o, (mx, my) => k.g(`rotate(-35 ${mx} ${my})`, h.glass(mx + 14, my + 40, .75, P.white, .6))) + h.dtable(20, 168, 260, P.white, { check: P.rose }) + h.carton(214, 166, .9) + h.bowl(160, 166, 60, P.gold, P.white, k.D(`<circle cx="152" cy="141" r="4" fill="${P.tan}"/><circle cx="164" cy="140" r="4" fill="${P.tan}"/><circle cx="158" cy="144" r="4" fill="${P.tan}"/>`)),
    };
  }),
  leche_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 70) + h.carton(40, 168, .8),
    subj: k.cat(160, 224, 1.05, P.grayL) + h.saucer(150, 236, P.white) + k.E(160, 170, 4, 6, P.pink) + h.carton(242, 236, .9) + k.D(`<path d="M232,236 q-20,4 -46,0" stroke="${P.white}" stroke-width="5" fill="none" stroke-linecap="round"/>`),
  })),
  // ---------- el huevo ----------
  huevo_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 200 }),
    subj: h.plate(150, 196, 200) + h.friedEgg(140, 196, 1.9) + h.toast(232, 194, .7) + h.fork(46, 160, .9, -70),
  })),
  huevo_2: S((k, h, P) => ({
    bg: k.bg.outdoor() + k.R(214, 120, 76, 116, P.red, 3) + k.P("M206,124 L252,90 L298,124Z", P.redD) + k.R(236, 180, 30, 56, P.wood, 2),
    subj: h.hen(140, 214, 1.05) + h.nest(140, 238, 170) + h.egg(196, 228, .8, P.cream) + h.egg(84, 230, .65, P.cream),
  })),
  // ---------- el queso ----------
  queso_1: S((k, h, P) => {
    const o = { x: 150, y: 236, hair: "curly", hc: P.hair.black, top: P.red2, arms: ["hold", "hold"], skin: P.skin[3], mood: "laugh" };
    return {
      bg: k.bg.kitchen() + h.counter(0, 60) + h.counter(240, 60),
      subj: k.person(o) + h.cheese(150, 198, .95) + h.heart(96, 60, 1.2) + h.heart(208, 70, .9),
    };
  }),
  queso_2: S((k, h, P) => ({
    bg: k.bg.room({ window: false, frame: true }) + k.flat(`<path d="M220,236 V200 a24,24 0 0 1 48,0 V236Z" fill="${P.ink}"/>`),
    subj: h.flipX(96, h.mouse(96, 234, 1.25)) + h.cheese(196, 234, 1.15) + k.D(`<path d="M156,206 a7,7 0 0 0 0,14 a7,7 0 0 0 0,14 V206Z" fill="${P.wall}"/>`) + h.grains(150, 238, 20, 2, P.gold, 5),
  })),
  // ---------- la carne ----------
  carne_1: S((k, h, P) => {
    const o = { x: 236, y: 236, hair: "short", hc: P.hair.brown, top: P.blue, arms: ["front", "down"], beard: true, skin: P.skin[1] };
    return {
      bg: k.bg.outdoor({ trees: false }) + k.tree(40, 200, .6),
      subj: h.grill(30, 160) + h.steak(80, 146, .5, false) + h.steak(142, 144, .5, false) + h.steamD(110, 120, .8) + k.person(o) + k.L(`M${196},${156} L170,138`, P.grayD, 4),
    };
  }),
  carne_2: S((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: h.dtable(140, 168, 150, P.white, { check: P.red }) + h.plate(214, 166, 100) + h.steak(214, 156, .7, false) + k.dog(76, 236, .78, P.brown, P.brownD) + h.drop(80, 184, .7, P.blueL) + h.heart(118, 92, .8) + k.line("M104,150 q40,-20 80,0", P.grayD, 2),
  })),
  // ---------- el pollo ----------
  pollo_1: S((k, h, P) => {
    const a = { x: 64, y: 236, legs: "sit", hair: "long", hc: P.hair.brown, top: P.pink, arms: ["front", "front"], mood: "happy", skin: P.skin[0] };
    const b = { x: 236, y: 236, legs: "sit", hair: "short", hc: P.hair.black, top: P.teal, arms: ["front", "front"], mood: "laugh", skin: P.skin[2] };
    return {
      bg: k.bg.living() + h.sunWindow(206, 36),
      subj: k.person(a) + k.person(b) + h.dtable(14, 168, 272, P.white, { check: P.gold }) + h.plate(150, 166, 140) + h.roastChicken(150, 160, .95) + h.steam(150, 100, .8),
    };
  }),
  pollo_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 52) + h.counter(248, 52),
    subj: k.R(56, 120, 188, 116, P.white, 5) + k.R(52, 114, 196, 12, P.grayD, 4) + k.R(70, 140, 160, 86, P.dark, 8) + k.D(`<rect x="78" y="148" width="144" height="70" rx="5" fill="${P.orange}" opacity=".85"/><path d="M84,206 h132" stroke="${P.grayD}" stroke-width="3"/>`) + h.roastChicken(150, 202, .85) + k.D(`<path d="M82,132 h136" stroke="${P.grayL}" stroke-width="5" stroke-linecap="round"/>`) + h.mitt(272, 166, .9, 0),
  })),
  // ---------- el pescado ----------
  pescado_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 200 }),
    subj: h.plate(150, 196, 220) + h.cookedFish(150, 184, 1.4) + h.lemonSlice(214, 196, 1) + h.lemonSlice(236, 190, .9) + h.fork(30, 150, .9, -70),
  })),
  pescado_2: S((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: h.counter(140, 160, { top: 168 }) + h.plate(220, 166, 120) + h.cookedFish(220, 152, .9) + k.cat(76, 236, 1.1, P.orange) + k.line("M96,170 Q150,120 190,146", P.grayD, 2.4) + k.D(`<path d="M190,146 l-12,-2 l6,-8Z" fill="${P.grayD}"/>`),
  })),
  // ---------- el arroz ----------
  arroz_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 66),
    subj: h.stove(96, 140) + h.pot(166, 144, 116, P.red2, { inside: P.white, over: h.riceMound(166, 82, 96) }) + h.steam(166, 66, 1) + h.ladle(232, 92, .8, 30),
  })),
  arroz_2: S((k, h, P) => {
    const o = { x: 186, y: 236, legs: "sit", age: "kid", hair: "pony", hc: P.hair.black, top: P.rose, arms: ["front", "mouth"], mood: "eat", skin: P.skin[1] };
    return {
      bg: k.bg.kitchen(),
      subj: h.eater(o, (mx, my) => h.spoon(mx + 4, my + 4, .75, 120) + h.riceMound(mx - 2, my + 2, 12)) + h.dtable(20, 176, 260, P.white, { check: P.blueL }) + h.bowl(96, 176, 96, P.blue2, P.white, h.riceMound(96, 140, 78)) + h.glass(252, 174, .7, P.blueL, .7),
    };
  }),
  // ---------- la fruta ----------
  fruta_1: S((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: h.dtable(20, 186, 260, P.white, { check: P.leaf }) + h.bowl(150, 184, 190, P.teal, null, h.banana(150, 104, .95, P.gold, -10) + h.grapes(208, 120, .85) + h.orange(108, 108, 24) + k.food.apple(152, 116, .85) + h.orange(196, 116, 18)),
  })),
  fruta_2: S((k, h, P) => {
    const o = { x: 110, y: 236, age: "kid", hair: "kid", hc: P.hair.brown, top: P.gold, legs: "walk", arms: ["wave", "front"], skin: P.skin[2] };
    const [hx, hy] = h.hand(o, 1);
    return {
      bg: k.bg.park(),
      subj: k.person(o) + h.basket(hx + 22, hy + 52, 88, h.orange(hx + 2, hy + 14, 16) + k.food.apple(hx + 30, hy + 16, .5) + h.banana(hx + 18, hy + 6, .5, P.gold, -20) + h.grapes(hx + 44, hy + 22, .5)),
    };
  }),
  // ---------- la manzana ----------
  manzana_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: k.food.apple(150, 150, 2.2) + h.sparkle(232, 78, 1.2),
  })),
  manzana_2: S((k, h, P) => {
    const o = { x: 176, y: 236, age: "kid", hair: "long", hc: P.hair.blond, top: P.leaf, dress: true, arms: ["down", "mouth"], mood: "eat", skin: P.skin[0] };
    const [hx, hy] = h.hand(o, 1);
    return {
      bg: k.bg.outdoor({ trees: false }) + k.tree(70, 220, 1.3) + [[40, 90], [80, 70], [100, 118], [50, 140], [92, 160]].map(([x, y]) => k.C(x, y, 7, P.red2)).join(""),
      subj: h.eater(o, (mx, my) => k.food.apple(mx + 6, my, .42)) + k.food.apple(250, 232, .4),
    };
  }),
  // ---------- el plátano ----------
  platano_1: S((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(40, 210, 1) + k.tree(262, 206, 1.1),
    subj: h.monkey(150, 236, 1.15) + h.banana(196, 132, .7, P.gold, -60) + k.L("M172,200 Q196,180 192,150", P.brown, 10) + k.C(192, 150, 8, P.tan) + h.banana(96, 228, .5, P.gold, 10),
  })),
  platano_2: S((k, h, P) => {
    const o = { x: 232, y: 236, hair: "short", hc: P.hair.black, top: P.blue2, arms: ["front", "down"], skin: P.skin[3] };
    return {
      bg: k.bg.street(),
      subj: h.stall(20, 180, P.leafD) + h.bananaBunch(70, 170, .9) + h.bananaBunch(140, 170, .9) + h.priceTag(110, 110, "1 €") + k.person(o) + h.bananaBunch(196, 168, .55),
    };
  }),
  // ---------- la naranja ----------
  naranja_1: S((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: h.dtable(20, 186, 260, P.white, { check: P.orange }) + h.orange(80, 160, 28) + h.orange(150, 160, 28) + h.orange(220, 160, 28),
  })),
  naranja_2: S((k, h, P) => {
    const o = { x: 110, y: 236, hair: "pony", hc: P.hair.brown, top: P.blue2, arms: ["front", "front"], skin: P.skin[1] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.counter(0, 300) + k.E(150, 164, 30, 7, P.white) + k.P("M134,164 L150,140 L166,164Z", P.white) + h.orangeHalf(150, 140, 16) + h.glass(220, 166, 1.1, P.orange, .75) + h.orange(266, 148, 18) + h.orangeHalf(66, 156, 14),
    };
  }),
  // ---------- la verdura ----------
  verdura_1: S((k, h, P) => {
    const o = { x: 236, y: 236, hair: "bun", hc: P.hair.gray, top: P.teal, dress: true, arms: ["front", "down"], skin: P.skin[2], hat: "sun" };
    return {
      bg: k.bg.outdoor({ trees: false }) + k.R(0, 150, 300, 8, P.woodL, 2) + [10, 50, 90, 130, 170].map(x => k.R(x, 130, 8, 40, P.woodL, 2)).join(""),
      subj: h.soil(10, 180, 222, 30) + h.carrot(34, 238, .9) + h.carrot(62, 238, .9) + h.lettuce(110, 218, .8) + h.lettuce(160, 220, .8) + h.tomatoPlant(92, 214, .55) + k.person(o) + h.basket(184, 236, 70, h.carrot(176, 214, .5, -30) + h.lettuce(196, 206, .4)),
    };
  }),
  verdura_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.stove(200, 100) + h.pot(250, 144, 80, P.red2, { inside: P.orange }) + h.steam(250, 110, .7),
    subj: h.counter(0, 196, { top: 180 }) + h.board(10, 180, 170, 16) + h.carrot(46, 162, .8, 90) + k.D([0, 1, 2, 3].map(i => `<ellipse cx="${100 + i * 12}" cy="${158}" rx="5" ry="8" fill="${P.orange}"/>`).join("")) + h.lettuce(150, 150, .5) + h.tomatoSlice(124, 146, 9) + h.onionHalf(160, 168, .5) + h.knife(96, 140, .8),
  })),
  // ---------- el tomate ----------
  tomate_1: S((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }) + k.R(0, 160, 300, 8, P.woodL, 2) + [20, 70, 230, 280].map(x => k.R(x, 140, 8, 40, P.woodL, 2)).join(""),
    subj: h.soil(60, 180, 236, 30) + h.tomatoPlant(150, 236, 1.45),
  })),
  tomate_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 200 }),
    subj: h.board(30, 200, 220, 16) + h.toast(90, 186, 1.4) + h.tomatoSlice(78, 150, 13) + h.tomatoSlice(104, 158, 13) + h.tomatoSlice(84, 172, 12) + h.tomato(196, 160, 26) + h.tomatoSlice(240, 176, 12) + h.knife(170, 124, .6),
  })),
  // ---------- la sal ----------
  sal_1: S((k, h, P) => {
    const a = { x: 70, y: 236, legs: "sit", hair: "short", hc: P.hair.brown, top: P.blue2, arms: ["front", "out"], skin: P.skin[0] };
    const b = { x: 230, y: 236, legs: "sit", hair: "long", hc: P.hair.black, top: P.pink, arms: ["out", "front"], skin: P.skin[2] };
    const [hx, hy] = h.hand(a, 1);
    return {
      bg: k.bg.kitchen(),
      subj: k.person(b) + k.person(a) + h.salt(hx + 6, hy + 22, .8) + k.C(hx, hy, 6, P.skin[0]) + h.dtable(10, 176, 280, P.white, { check: P.gold }) + h.plate(80, 174, 70) + h.friedEgg(80, 170, .5) + h.plate(220, 174, 70) + h.drumstick(214, 168, .5, 10),
    };
  }),
  sal_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.plate(130, 210, 190) + h.friedEgg(124, 208, 1.6) + h.salt(196, 150, 1.2, 150) + h.grains(150, 150, 30, 36, P.white, 16),
  })),
  // ---------- el azúcar ----------
  azucar_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 210 }),
    subj: h.sugarBowl(70, 208, 1.2) + h.mug(170, 208, P.blue2, P.brownD, 1.5) + h.spoon(196, 96, .9, 40) + h.cube(176, 136, 1) + h.steam(160, 140, .7) + h.cube(248, 208, 1) + h.cube(270, 208, 1),
  })),
  azucar_2: S((k, h, P) => {
    const o = { x: 80, y: 236, hair: "bun", hc: P.hair.gray, glasses: true, top: P.lilac, arms: ["front", "out"], skin: P.skin[0] };
    const [hx, hy] = h.hand(o, 1);
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + k.g(`rotate(60 ${hx} ${hy})`, k.P(`M${hx - 16},${hy + 30} L${hx - 12},${hy - 20} H${hx + 12} L${hx + 16},${hy + 30}Z`, P.white) + k.R(hx - 15, hy - 2, 30, 14, P.blue2, 2)) + k.C(hx, hy, 6, P.skin[0]) + k.L(`M${hx + 30},${hy + 4} Q${hx + 46},${hy + 20} ${hx + 50},${hy + 40}`, P.white, 6) + h.counter(0, 300, { top: 210 }) + h.bowl(206, 210, 130, P.white, P.red2, [-40, -16, 8, 32, -28, -4, 20].map((d, i) => h.strawberry(206 + d, 160 - (i > 3 ? 12 : 0), .75)).join("") + h.grains(200, 136, 44, 20, P.white, 16)),
    };
  }),
  // ---------- el desayuno ----------
  desayuno_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.sunWindow(),
    subj: h.dtable(10, 180, 280, P.white, { check: P.gold }) + h.plate(80, 178, 100) + h.friedEgg(70, 174, .7) + h.toast(106, 172, .6) + h.mug(160, 178, P.red, P.brownD, .9) + h.steam(158, 140, .6) + h.glass(214, 178, .9, P.orange, .75) + h.toast(262, 178, .7),
  })),
  desayuno_2: S((k, h, P) => {
    const o = { x: 110, y: 236, legs: "sit", hair: "short", hc: P.hair.blond, top: P.gold, arms: ["front", "mouth"], mood: "eat", skin: P.skin[0] };
    return {
      bg: k.bg.kitchen() + h.sunWindow(),
      subj: h.clockAt(236, 120, 26, 8, 0) + h.eater(o, (mx, my) => h.toast(mx + 8, my + 14, .45)) + h.dtable(20, 180, 260, P.white, { check: P.gold }) + h.plate(170, 178, 80) + h.friedEgg(166, 174, .55) + h.mug(240, 178, P.teal, P.brownD, .8),
    };
  }),
  // ---------- la comida ----------
  comida_1: S((k, h, P) => ({
    bg: k.bg.living(),
    subj: h.chairBack(50, 130) + h.chairBack(250, 130) + h.dtable(10, 176, 280, P.white, { check: P.red }) + h.plate(70, 174, 90) + h.roastChicken(70, 168, .5) + h.bowl(150, 174, 70, P.teal, P.leaf, h.lettuce(150, 140, .45) + h.tomato(140, 138, 7) + h.tomato(160, 138, 7)) + h.loaf(222, 172, .55) + h.bowl(262, 176, 46, P.gold, P.white, h.riceMound(262, 160, 34)) + h.glass(110, 174, .55, P.orange) + h.glass(196, 174, .55, P.blueL),
  })),
  comida_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(220, 80),
    subj: h.fridge(60, 120, 196, {
      open: true, inside:
        h.carton(84, 99, .5) + h.cheese(118, 99, .4) + h.bottle(146, 99, .4, P.orange) + h.bottle(164, 99, .4, P.blueL, P.blue)
        + h.plate(98, 150, 54) + h.roastChicken(98, 146, .3) + k.food.apple(140, 138, .35) + h.orange(162, 142, 9)
        + h.lettuce(92, 188, .35) + h.carrot(124, 196, .4, 80) + h.tomato(150, 186, 9) + h.egg(168, 190, .3, P.cream)
        + h.bowl(100, 224, 36, P.red2, P.white) + h.grapes(136, 224, .4) + h.lemon(166, 214, .3),
    }) + h.sparkle(250, 120, 1),
  })),
  // ---------- la cena ----------
  cena_1: S((k, h, P) => {
    const o = { x: 110, y: 236, hair: "pony", hc: P.hair.brown, top: P.red2, arms: ["front", "out"], skin: P.skin[1] };
    return {
      bg: k.bg.kitchen() + h.moonWindow(),
      subj: k.person(o) + h.apron(o) + h.stove(130, 120) + h.pot(190, 144, 90, P.blue, { inside: P.orange }) + h.steam(190, 112, .8) + h.ladle(214, 104, .8, 30),
    };
  }),
  cena_2: S((k, h, P) => {
    const o = { x: 120, y: 236, legs: "sit", hair: "bald", hc: P.hair.white, top: P.brown, mood: "sleep", must: true, arms: ["front", "front"], skin: P.skin[0] };
    return {
      bg: k.bg.living({ window: false }) + k.window(206, 36) + h.moonWindow(206, 36),
      subj: k.person(o) + h.zz(160, 80) + h.dtable(30, 180, 240, P.white, { check: P.blueL }) + h.plate(90, 178, 70) + h.plate(170, 178, 70) + k.D(`<path d="M80,175 l8,-2 M168,175 l10,-1" stroke="${P.brown}" stroke-width="3"/>`) + h.glass(236, 178, .6, P.redD, .3) + k.R(256, 140, 8, 38, P.paper, 2) + h.flame(260, 140, .5),
    };
  }),
  // ---------- el almuerzo ----------
  almuerzo_1: S((k, h, P) => {
    const o = { x: 110, y: 236, hair: "short", hc: P.hair.black, top: P.blue, legs: "walk", arms: ["down", "down"], skin: P.skin[3] };
    const [hx, hy] = h.hand(o, 1);
    return {
      bg: k.bg.street(),
      subj: k.person(o) + k.L(`M${hx - 16},${hy + 14} q${16},${-26} ${32},0`, P.dark, 5) + h.sandwich(hx - 8, hy + 18, .26) + k.food.apple(hx + 20, hy + 8, .36) + h.banana(hx - 20, hy + 8, .28, P.gold, -20) + k.R(hx - 40, hy + 14, 80, 44, P.teal, 8) + k.R(hx - 40, hy + 14, 80, 10, P.blue, 5) + k.C(hx, hy, 6, P.skin[3]),
    };
  }),
  almuerzo_2: S((k, h, P) => {
    const a = { x: 80, y: 236, legs: "sit", hair: "long", hc: P.hair.red, top: P.gold, arms: ["down", "mouth"], mood: "eat", skin: P.skin[0] };
    const b = { x: 220, y: 236, legs: "sit", hair: "short", hc: P.hair.black, top: P.blue2, arms: ["front", "down"], mood: "happy", skin: P.skin[3] };
    return {
      bg: k.bg.park(),
      subj: h.blanket(10, 262, 280) + h.eater(a, (mx, my) => h.sandwich(mx + 10, my + 12, .25)) + k.person(b) + h.basket(150, 250, 70, h.baguette(150, 210, .35, -30)) + h.sandwich(196, 168, .3) + k.food.apple(116, 250, .35),
    };
  }),
  // ---------- la sopa ----------
  sopa_1: S((k, h, P) => {
    const o = { x: 90, y: 236, hair: "bun", hc: P.hair.gray, glasses: true, top: P.purple, dress: true, arms: ["front", "out"], skin: P.skin[1] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.apron(o) + h.stove(120, 150) + h.pot(195, 144, 120, P.red2, { inside: P.orange, over: k.D(`<circle cx="180" cy="79" r="4" fill="${P.leaf}"/><circle cx="208" cy="80" r="4" fill="${P.orange}"/>`) }) + h.ladle(168, 90, .9, -30) + h.steam(200, 66, 1),
    };
  }),
  sopa_2: S((k, h, P) => {
    const o = { x: 196, y: 236, legs: "sit", hair: "curly", hc: P.hair.brown, top: P.teal, arms: ["front", "mouth"], mood: "eat", skin: P.skin[2] };
    return {
      bg: k.bg.kitchen(),
      subj: h.eater(o, (mx, my) => h.spoon(mx + 8, my + 8, .9, 110) + k.E(mx - 2, my + 4, 6, 4, P.orange)) + h.dtable(20, 180, 260, P.white, { check: P.red }) + h.plate(90, 182, 110) + h.bowl(90, 178, 96, P.white, P.orange, k.D(`<circle cx="78" cy="141" r="4" fill="${P.leaf}"/><circle cx="98" cy="143" r="4" fill="${P.red2}"/>`)) + h.steam(90, 128, .7) + h.loaf(262, 178, .4),
    };
  }),
  // ---------- la ensalada ----------
  ensalada_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 210 }),
    subj: h.bowl(140, 206, 190, P.white, P.leaf, h.lettuce(110, 120, .8) + h.lettuce(170, 122, .8) + h.tomatoSlice(100, 124, 14) + h.tomatoSlice(140, 114, 14) + h.tomatoSlice(184, 126, 14) + h.tomatoSlice(150, 134, 12)) + h.tomato(268, 186, 22) + h.lettuce(40, 196, .6),
  })),
  ensalada_2: S((k, h, P) => {
    const o = { x: 160, y: 236, legs: "sit", hair: "long", hc: P.hair.blond, top: P.lilac, arms: ["front", "mouth"], mood: "eat", skin: P.skin[0] };
    return {
      bg: k.bg.kitchen(),
      subj: h.eater(o, (mx, my) => h.fork(mx + 10, my + 6, .7, 120) + k.E(mx + 2, my - 2, 6, 5, P.leaf)) + h.dtable(20, 180, 260, P.white, { check: P.leaf }) + h.bowl(90, 178, 100, P.teal, P.leaf, h.lettuce(90, 136, .55) + h.tomatoSlice(76, 136, 9) + h.tomatoSlice(104, 138, 9)) + h.glass(236, 178, .65, P.blueL),
    };
  }),
  // ---------- la patata ----------
  patata_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 210 }),
    subj: h.plate(140, 206, 200) + h.friesPile(130, 196, 1.6) + h.bowl(240, 206, 60, P.white, P.red2) + h.fork(40, 170, .9, -70),
  })),
  patata_2: S((k, h, P) => ({
    bg: k.flat(`<rect width="300" height="300" fill="${P.sky}"/><circle cx="246" cy="44" r="22" fill="${P.sun}"/><rect y="118" width="300" height="12" fill="${P.grass2}"/><rect y="128" width="300" height="172" fill="${P.brownD}"/>` + [[30, 160], [250, 180], [60, 270], [270, 260], [150, 284]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${P.brown}"/>`).join("")),
    subj: [[-30, -40, -20], [0, -54, 0], [30, -40, 20], [-16, -62, -10], [18, -62, 10]].map(([dx, dy, a]) => k.E(150 + dx, 118 + dy, 14, 26, P.leaf, a)).join("") + k.L("M150,120 V150 M150,150 Q110,170 100,200 M150,150 Q196,166 206,196 M150,150 V230", P.tan, 3) + h.potato(100, 206, 1) + h.potato(206, 202, .9) + h.potato(152, 238, 1.1),
  })),
  // ---------- la cebolla ----------
  cebolla_1: S((k, h, P) => {
    const o = { x: 150, y: 236, hair: "short", hc: P.hair.brown, top: P.blue2, arms: ["front", "front"], mood: "sad", skin: P.skin[1] };
    const [x, y, r] = h.headPos(o);
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.tears(x - r * .4, y + r * .45, 1) + h.drop(x - r * 1.2, y + r * .6, .7) + h.counter(0, 300, { top: 196 }) + h.board(40, 196, 220, 14) + h.onionHalf(96, 172, .9) + h.onion(212, 178, .8) + h.knife(140, 192, .6),
    };
  }),
  cebolla_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.basket(150, 212, 170, h.onion(150, 140, 1.4)),
  })),
  // ---------- la zanahoria ----------
  zanahoria_1: S((k, h, P) => ({
    bg: k.bg.outdoor(),
    subj: h.rabbit(140, 236, 1.2) + h.carrot(168, 170, .9, 90) + k.C(170, 178, 9, P.white) + k.C(188, 180, 9, P.white) + h.carrot(260, 238, .6, 80),
  })),
  zanahoria_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 210 }),
    subj: h.board(30, 210, 220, 18) + h.carrot(90, 182, 1.1, 85) + h.carrot(150, 196, 1.1, 85) + h.carrot(124, 168, 1, 80) + h.knife(210, 150, .6),
  })),
  // ---------- la uva ----------
  uva_1: S((k, h, P) => {
    const o = { x: 150, y: 236, hair: "curly", hc: P.hair.red, top: P.leaf, arms: ["hold", "hold"], mood: "laugh", skin: P.skin[0] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.grapes(150, 218, 1.1) + h.heart(96, 70, 1.1) + h.heart(208, 64, .9),
    };
  }),
  uva_2: S((k, h, P) => {
    const o = { x: 210, y: 236, hair: "bald", hc: P.hair.gray, must: true, glasses: true, top: P.blue, arms: ["point", "down"], skin: P.skin[2] };
    return {
      bg: k.bg.outdoor({ trees: false }),
      subj: h.vine(14, 150) + h.grapes(48, 120, .7) + h.grapes(92, 128, .8) + h.grapes(134, 118, .7) + k.person({ ...o, arms: ["up", "down"] }),
    };
  }),
  // ---------- la fresa ----------
  fresa_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.bowl(150, 212, 170, P.white, P.red2, [-50, -24, 2, 28, 52, -36, -10, 16, 40].map((d, i) => h.strawberry(150 + d, 128 - (i > 4 ? 14 : 0), 1)).join("")) + h.strawberry(40, 206, 1.1) + h.strawberry(262, 206, 1.1),
  })),
  fresa_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.cake(150, 208, 1.5, { berries: true, c: P.white, base: P.rose }) + h.strawberry(256, 206, .9) + h.strawberry(40, 206, .9),
  })),
  // ---------- el limón ----------
  limon_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 210 }),
    subj: h.board(20, 210, 230, 16) + h.lemon(110, 150, 1.6) + k.C(210, 176, 22, P.gold) + k.D(`<circle cx="210" cy="176" r="18" fill="${P.sun}"/>` + [...Array(8)].map((_, i) => `<path d="M210,176 l${Math.cos(i * .785) * 16},${Math.sin(i * .785) * 16}" stroke="${P.gold}" stroke-width="1.6"/>`).join("")) + h.lemonSlice(250, 186, 1),
  })),
  limon_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 210 }),
    subj: h.teapot(70, 208, 1) + h.mug(170, 208, P.white, P.tan, 1.5) + h.lemonSlice(164, 150, 1.3) + h.steam(170, 140, .7) + h.lemon(262, 196, .5),
  })),
  // ---------- el aceite ----------
  aceite_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 200 }),
    subj: h.burner(150, 200, 160) + h.pan(130, 190, 150) + k.g("rotate(120 196 96)", h.oilBottle(196, 120, .9)) + k.L("M154,108 Q146,140 138,182", P.green, 5) + k.D(`<ellipse cx="128" cy="186" rx="34" ry="8" fill="${P.yellow}" opacity=".8"/>`),
  })),
  aceite_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 210 }),
    subj: h.oilBottle(90, 208, 1.6) + h.bowl(200, 208, 80, P.white, P.leaf) + k.L("M170,140 Q210,116 270,130", P.wood, 3) + [[190, 130, -30], [220, 122, 20], [250, 132, -20]].map(([x, y, a]) => k.E(x, y - 10, 5, 14, P.leafD, a)).join("") + h.olive(200, 144, 1.2, P.leaf) + h.olive(236, 140, 1.2, P.leafD) + h.olive(264, 150, 1.2, P.leaf),
  })),
  // ---------- el chocolate ----------
  chocolate_1: S((k, h, P) => {
    const o = { x: 140, y: 236, age: "kid", hair: "kid", hc: P.hair.black, top: P.blue2, arms: ["down", "front"], mood: "laugh", skin: P.skin[2] };
    const [x, y, r] = h.headPos(o);
    return {
      bg: k.bg.living(),
      subj: k.person(o) + h.chocBar(176, 196, .9) + k.D(`<ellipse cx="${x - 6}" cy="${y + r * .75}" rx="7" ry="4" fill="${P.brownD}"/>`) + h.heart(84, 108, 1) + h.heart(206, 96, .8),
    };
  }),
  chocolate_2: S((k, h, P) => {
    const o = { x: 100, y: 236, hair: "long", hc: P.hair.brown, top: P.red2, arms: ["hold", "hold"], mood: "happy", skin: P.skin[1] };
    return {
      bg: k.bg.living({ window: false }) + k.window(206, 36) + h.snowWindow(206, 36),
      subj: k.sofa(186, 236, 92, P.blue2) + k.person(o) + h.mug(100, 202, P.white, P.brownD, 1.1) + h.steam(98, 158, .55),
    };
  }),
  // ---------- el pastel ----------
  pastel_1: S((k, h, P) => ({
    bg: k.bg.living() + h.bunting(18) + h.balloon(40, 80, P.red2) + h.balloon(262, 110, P.gold),
    subj: h.dtable(30, 186, 240, P.white, { check: P.rose }) + h.cake(150, 180, 1.25, { candles: true }) + h.sparkle(70, 120, .8) + h.sparkle(232, 140, .8),
  })),
  pastel_2: S((k, h, P) => {
    const o = { x: 80, y: 236, hair: "long", hc: P.hair.black, top: P.teal, arms: ["front", "out"], skin: P.skin[2] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.apron(o, P.rose) + h.counter(0, 300, { top: 186 }) + h.bowl(160, 186, 84, P.blueL, P.cream) + h.whisk(156, 150, .8, 20) + h.egg(222, 184, .5) + h.egg(246, 184, .5) + h.strawberry(270, 182, .8),
    };
  }),
  // ---------- el helado ----------
  helado_1: S((k, h, P) => {
    const o = { x: 140, y: 240, age: "kid", hair: "kid", hc: P.hair.blond, top: P.gold, arms: ["down", "mouth"], mood: "happy", skin: P.skin[0] };
    return {
      bg: k.bg.beach() + h.umbrella(250, 240),
      subj: h.eater(o, (mx, my) => h.cone(mx + 10, my + 50, .6, [P.rose, P.white], 10)) + k.E(60, 246, 30, 8, P.red2),
    };
  }),
  helado_2: S((k, h, P) => {
    const o = { x: 120, y: 236, age: "kid", hair: "pony", hc: P.hair.brown, top: P.blue2, arms: ["down", "out"], mood: "sad", skin: P.skin[1] };
    const [hx, hy] = h.hand(o, 1);
    return {
      bg: k.bg.park(),
      subj: k.person(o) + h.cone(hx + 6, hy + 30, .7, [], 15) + k.C(hx, hy, 5, P.skin[1]) + k.C(hx + 30, hy + 48, 15, P.rose) + h.motion(hx + 26, hy + 20, .8) + k.line(`M${hx + 30},${hy + 28} v-14 M${hx + 20},${hy + 30} l-6,-10 M${hx + 40},${hy + 30} l6,-10`, P.grayD, 2.4),
    };
  }),
  // ---------- el postre ----------
  postre_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.flan(140, 206, 1.7) + h.spoon(258, 150, 1, 20),
  })),
  postre_2: S((k, h, P) => {
    const a = { x: 66, y: 236, legs: "sit", hair: "short", hc: P.hair.brown, top: P.blue, arms: ["front", "front"], skin: P.skin[1], mood: "laugh" };
    const b = { x: 234, y: 236, legs: "sit", hair: "bun", hc: P.hair.black, top: P.rose, arms: ["front", "front"], skin: P.skin[3] };
    return {
      bg: k.bg.living({ window: false }) + k.window(206, 36) + h.moonWindow(206, 36),
      subj: k.person(a) + k.person(b) + h.dtable(10, 180, 280, P.white, { check: P.lilac }) + h.plate(150, 178, 60) + h.plate(150, 172, 60) + h.plate(150, 166, 60) + h.cakeSlice(80, 176, .45) + h.cone(220, 176, .4, [P.white, P.rose]),
    };
  }),
  // ---------- el bocadillo ----------
  bocadillo_1: S((k, h, P) => {
    const o = { x: 100, y: 236, age: "kid", hair: "kid", hc: P.hair.black, top: P.red2, arms: ["down", "front"], legs: "walk", skin: P.skin[3] };
    const [hx, hy] = h.hand(o, 1);
    return {
      bg: k.bg.outdoor({ trees: false }) + h.school(160, 130),
      subj: h.backpack(o, P.blue) + k.person(o) + h.sandwich(hx + 16, hy + 2, .42),
    };
  }),
  bocadillo_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 210 }),
    subj: h.board(10, 214, 260, 16) + h.sandwich(140, 196, 1.4) + h.cheese(48, 160, .45) + h.tomato(250, 120, 20),
  })),
  // ---------- la docena ----------
  docena_1: S((k, h, P) => {
    const o = { x: 230, y: 236, hair: "long", hc: P.hair.red, top: P.leaf, arms: ["front", "down"], skin: P.skin[0] };
    return {
      bg: k.bg.store(),
      subj: k.person(o) + k.R(0, 190, 210, 46, P.woodL, 3) + h.eggBox(110, 190, 12, 1.15),
    };
  }),
  docena_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 220 }),
    subj: k.R(30, 104, 240, 112, P.grayD, 8) + k.R(38, 112, 224, 96, P.gray, 6) + [...Array(12)].map((_, i) => h.cookie(66 + (i % 4) * 56, 132 + Math.floor(i / 4) * 30, 13)).join(""),
  })),
  // ---------- el trozo ----------
  trozo_1: S((k, h, P) => {
    const o = { x: 70, y: 236, age: "kid", hair: "long", hc: P.hair.brown, top: P.lilac, arms: ["down", "point"], mood: "happy", skin: P.skin[1] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.dtable(110, 186, 180, P.white, { check: P.rose }) + h.cake(240, 180, .6, { c: P.rose, cut: P.wallBlue }) + h.plate(160, 184, 80) + h.cakeSlice(160, 180, .6) + h.fork(196, 176, .5, 60),
    };
  }),
  trozo_2: S((k, h, P) => {
    const o = { x: 80, y: 236, age: "kid", hair: "kid", hc: P.hair.red, top: P.teal, arms: ["down", "mouth"], mood: "eat", legs: "sit", skin: P.skin[0] };
    return {
      bg: k.bg.kitchen(),
      subj: h.eater(o, (mx, my) => h.pizzaSlice(mx + 8, my + 34, .55, -30)) + h.dtable(10, 190, 280, P.white, { check: P.red }) + h.pizza(206, 186, 66, { cuts: true, missing: P.wallBlue }),
    };
  }),
  // ---------- comer ----------
  comer_1: S((k, h, P) => {
    const a = { x: 60, y: 236, legs: "sit", hair: "long", hc: P.hair.blond, top: P.pink, arms: ["front", "mouth"], mood: "eat", skin: P.skin[0] };
    const b = { x: 150, y: 236, legs: "sit", age: "kid", hair: "kid", hc: P.hair.brown, top: P.gold, arms: ["front", "mouth"], mood: "eat", skin: P.skin[0] };
    const c = { x: 240, y: 236, legs: "sit", hair: "short", hc: P.hair.brown, top: P.blue, arms: ["mouth", "front"], mood: "eat", beard: true, skin: P.skin[1] };
    return {
      bg: k.bg.kitchen(),
      subj: h.eater(a, (mx, my) => h.fork(mx + 6, my + 6, .5, 120)) + h.eater(b, (mx, my) => h.spoon(mx + 6, my + 6, .5, 120)) + k.person(c) + h.fork(216, 120, .5, -120) + h.dtable(10, 180, 280, P.white, { check: P.blueL }) + h.plate(60, 178, 60) + h.drumstick(54, 172, .4) + h.bowl(150, 178, 50, P.red2, P.orange) + h.plate(240, 178, 60) + h.friesPile(240, 172, .5),
    };
  }),
  comer_2: S((k, h, P) => ({
    bg: k.bg.park() + h.bench(170, 120),
    subj: k.bird(80, 214, 1.4, P.blue2) + k.bird(200, 226, 1.3, P.gray) + h.flipX(140, k.bird(140, 232, 1.1, P.brown)) + h.toast(150, 250, .4) + k.D([[100, 228], [120, 236], [176, 240], [220, 244], [62, 236]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="5" rx="1" fill="${P.woodLL}"/>`).join("")),
  })),
  // ---------- cocinar ----------
  cocinar_1: S((k, h, P) => {
    const o = { x: 100, y: 236, hair: "short", hc: P.hair.black, top: P.blue, arms: ["front", "out"], beard: true, skin: P.skin[3] };
    return {
      bg: k.bg.kitchen() + h.moonWindow(),
      subj: k.person(o) + h.chefHat(o) + h.apron(o) + h.stove(130, 140) + h.pan(196, 140, 100) + h.steak(196, 130, .45, false) + h.steam(196, 110, .7) + h.spatula(166, 140, .7, -50),
    };
  }),
  cocinar_2: S((k, h, P) => {
    const a = { x: 80, y: 236, hair: "bun", hc: P.hair.gray, glasses: true, top: P.purple, arms: ["down", "front"], skin: P.skin[1] };
    const b = { x: 210, y: 236, age: "kid", hair: "kid", hc: P.hair.brown, top: P.gold, arms: ["front", "down"], mood: "laugh", skin: P.skin[1] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(a) + h.chefHat(a) + h.apron(a) + k.person(b) + h.chefHat(b) + h.counter(0, 300, { top: 190 }) + h.bowl(150, 196, 76, P.white, P.cream) + h.whisk(150, 166, .7, -10) + h.egg(46, 188, .45) + h.egg(264, 188, .45),
    };
  }),
  // ---------- beber ----------
  beber_1: S((k, h, P) => {
    const o = { x: 140, y: 236, hair: "short", hc: P.hair.brown, top: P.red2, arms: ["hip", "mouth"], mood: "eat", skin: P.skin[1], hat: "cap" };
    return {
      bg: k.bg.outdoor({ sunX: 60 }) + k.flat(`<circle cx="60" cy="58" r="34" fill="${P.gold}" opacity=".35"/>`),
      subj: h.sweat(o) + h.eater(o, (mx, my) => k.g(`rotate(-125 ${mx - 10} ${my + 2})`, h.bottle(mx - 10, my + 58, .6, P.blueL, P.blue))),
    };
  }),
  beber_2: S((k, h, P) => ({
    bg: k.bg.bedroom(),
    subj: h.highchair(150) + h.baby(150, 132, 1.3, { arms: "" }) + k.g("rotate(-40 172 110)", h.babyBottle(178, 142, .8)) + k.C(166, 120, 7, P.skin[1]),
  })),
  // ---------- cortar ----------
  cortar_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.board(20, 214, 240, 18) + h.baguette(110, 186, 1, 0) + [0, 1, 2].map(i => k.E(196 + i * 24, 186, 9, 14, P.tan) + k.D(`<ellipse cx="${196 + i * 24}" cy="186" rx="6" ry="10" fill="${P.cream}"/>`)).join("") + h.knife(176, 176, .9) + k.C(150, 168, 10, P.skin[0]),
  })),
  cortar_2: S((k, h, P) => {
    const o = { x: 80, y: 236, hair: "short", hc: P.hair.black, top: P.leaf, arms: ["front", "front"], beard: true, skin: P.skin[2] };
    return {
      bg: k.bg.outdoor(),
      subj: k.person(o) + h.dtable(40, 176, 230, P.white, { check: P.leaf }) + h.watermelon(150, 174, .6) + h.melonSlice(220, 160, .45) + h.melonSlice(250, 164, .35) + h.knife(136, 134, .7),
    };
  }),
  // ---------- freír ----------
  freir_1: S((k, h, P) => {
    const o = { x: 90, y: 236, hair: "short", hc: P.hair.brown, top: P.blue2, arms: ["front", "out"], skin: P.skin[0] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.apron(o) + h.stove(120, 160) + h.pan(196, 140, 120) + h.friedEgg(196, 140, .9) + h.spatula(152, 140, .7, -60) + k.line("M150,118 l-8,-8 M240,118 l8,-8 M196,104 v-10 M170,108 l-4,-10 M222,108 l4,-10", P.grayD, 2.4),
    };
  }),
  freir_2: S((k, h, P) => {
    const o = { x: 90, y: 236, hair: "bun", hc: P.hair.white, glasses: true, top: P.red2, dress: true, arms: ["front", "out"], skin: P.skin[2] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.apron(o) + h.stove(120, 160) + h.pan(196, 140, 130) + h.cookedFish(178, 136, .45) + h.cookedFish(222, 138, .45) + h.oilBottle(270, 144, .5) + k.line("M150,118 l-8,-8 M244,118 l8,-8 M196,108 v-12", P.grayD, 2.4),
    };
  }),
  // ---------- probar ----------
  probar_1: S((k, h, P) => {
    const o = { x: 100, y: 236, hair: "long", hc: P.hair.brown, top: P.pink, arms: ["front", "mouth"], mood: "eat", skin: P.skin[1] };
    return {
      bg: k.bg.kitchen(),
      subj: h.eater(o, (mx, my) => h.spoon(mx + 10, my + 8, .85, 110)) + h.stove(150, 130) + h.pot(214, 144, 100, P.red2, { inside: P.orange }) + h.steam(214, 110, .8),
    };
  }),
  probar_2: S((k, h, P) => {
    const a = { x: 80, y: 236, age: "kid", hair: "pony", hc: P.hair.black, top: P.rose, arms: ["down", "out"], skin: P.skin[2] };
    const b = { x: 220, y: 236, age: "kid", hair: "kid", hc: P.hair.blond, top: P.blue2, arms: ["down", "down"], mood: "wow", skin: P.skin[0] };
    const [hx, hy] = h.hand(a, 1);
    return {
      bg: k.bg.park(),
      subj: k.person(a) + k.person(b) + h.cone(hx + 8, hy + 36, .65, [P.rose, P.white]) + k.C(hx, hy + 6, 6, P.skin[2]),
    };
  }),
  // ---------- cenar ----------
  cenar_1: S((k, h, P) => {
    const a = { x: 60, y: 236, legs: "sit", hair: "long", hc: P.hair.black, top: P.teal, arms: ["front", "front"], skin: P.skin[2] };
    const b = { x: 160, y: 236, legs: "sit", hair: "short", hc: P.hair.black, top: P.red2, arms: ["front", "front"], skin: P.skin[2], mood: "laugh" };
    return {
      bg: k.bg.living({ window: false }) + k.window(206, 30) + h.moonWindow(206, 30),
      subj: h.clockAt(244, 128, 26, 9, 0) + k.person(a) + k.person(b) + h.dtable(10, 184, 210, P.white, { check: P.blueL }) + h.plate(60, 182, 60) + h.cookedFish(60, 176, .35) + h.plate(160, 182, 60) + h.bowl(160, 182, 40, P.gold, P.white, h.riceMound(160, 166, 30)) + k.R(106, 148, 8, 34, P.paper, 2) + h.flame(110, 148, .5),
    };
  }),
  cenar_2: S((k, h, P) => {
    const a = { x: 70, y: 236, legs: "sit", hair: "curly", hc: P.hair.brown, top: P.gold, arms: ["front", "front"], skin: P.skin[1], mood: "laugh" };
    const b = { x: 230, y: 236, legs: "sit", hair: "pony", hc: P.hair.red, top: P.blue2, arms: ["front", "front"], skin: P.skin[0] };
    return {
      bg: k.bg.outdoor({ sky: P.blue, sun: false, trees: false }) + k.tree(30, 210, .7) + k.tree(276, 206, .6) + h.lights(40),
      subj: k.person(a) + k.person(b) + h.dtable(10, 184, 280, P.white, { check: P.red }) + h.plate(150, 182, 90) + h.roastChicken(150, 176, .45) + h.plate(70, 182, 50) + h.plate(230, 182, 50) + h.glass(110, 182, .5, P.redD, .5) + h.glass(190, 182, .5, P.redD, .5),
    };
  }),
  // ---------- pelar ----------
  pelar_1: S((k, h, P) => {
    const o = { x: 150, y: 236, hair: "short", hc: P.hair.blond, top: P.leaf, arms: ["hold", "hold"], skin: P.skin[0] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.counter(0, 300, { top: 210 }) + h.orange(150, 168, 24) + k.D(`<path d="M128,166 q-4,-14 10,-22 l10,6 q-10,6 -8,18Z" fill="${P.sun}"/>`) + h.peel(150, 190, 1.2) + h.plate(220, 210, 70) + h.orangeHalf(220, 196, 12),
    };
  }),
  pelar_2: S((k, h, P) => {
    const o = { x: 120, y: 236, hair: "pony", hc: P.hair.black, top: P.teal, arms: ["front", "front"], skin: P.skin[3] };
    return {
      bg: k.bg.kitchen() + h.moonWindow(),
      subj: k.person(o) + h.counter(0, 300, { top: 190 }) + h.potato(84, 158, .7) + h.peeler(158, 160, .9, 60) + h.bowl(230, 190, 80, P.blue2, null, h.potato(214, 150, .5) + h.potato(244, 148, .5)) + h.peels(110, 184) + h.pot(40, 190, 60, P.grayD, { lid: true }),
    };
  }),
  // ---------- tener hambre ----------
  tener_hambre_1: S((k, h, P) => {
    const o = { x: 110, y: 236, age: "kid", hair: "kid", hc: P.hair.brown, top: P.gold, arms: ["hold", "hold"], mood: "sad", skin: P.skin[1] };
    const m = { x: 236, y: 236, hair: "long", hc: P.hair.brown, top: P.red2, arms: ["front", "down"], skin: P.skin[1] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(m) + h.stove(200, 90) + h.pot(245, 144, 70, P.blue, { lid: true }) + k.person(o) + h.rumble(94, 168) + h.thought(110, 30, 110, 66, h.drumstick(88, 52, .6, -20) + h.toast(132, 66, .45)),
    };
  }),
  tener_hambre_2: S((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: k.dog(110, 236, .85, P.tan, P.brown) + h.dogBowl(200, 240, P.red2) + h.thought(160, 20, 110, 62, h.steak(150, 48, .5, false)),
  })),
  // ---------- tener sed ----------
  tener_sed_1: S((k, h, P) => {
    const o = { x: 120, y: 236, hair: "pony", hc: P.hair.black, top: P.red2, bottom: P.navy, arms: ["hip", "hip"], mood: "tired", skin: P.skin[2] };
    return {
      bg: k.bg.park(),
      subj: k.person(o) + h.sweat(o) + h.thought(196, 20, 100, 70, h.glass(196, 84, .8, P.blueL, .75, { ice: true })),
    };
  }),
  tener_sed_2: S((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }) + k.flat(`<circle cx="246" cy="58" r="40" fill="${P.gold}" opacity=".3"/>`),
    subj: h.wilted(60, 236, 1.2) + h.wilted(150, 236, 1.2) + h.wateringCan(240, 236, .9) + k.D(`<path d="M30,236 l10,-10 M90,236 l-10,-10" stroke="${P.brown}" stroke-width="2"/>`),
  })),
  // ---------- ¡buen provecho! ----------
  buen_provecho_1: S((k, h, P) => {
    const host = { x: 150, y: 236, hair: "bun", hc: P.hair.brown, top: P.red2, arms: ["out", "out"], mood: "laugh", skin: P.skin[1] };
    const a = { x: 50, y: 236, legs: "sit", hair: "short", hc: P.hair.black, top: P.blue2, arms: ["down", "front"], skin: P.skin[3] };
    const b = { x: 250, y: 236, legs: "sit", age: "kid", hair: "pony", hc: P.hair.blond, top: P.gold, arms: ["front", "down"], skin: P.skin[0] };
    return {
      bg: k.bg.living(),
      subj: k.person(host) + h.apron(host) + k.person(a) + k.person(b) + h.dtable(10, 186, 280, P.white, { check: P.gold }) + h.plate(150, 184, 110) + h.roastChicken(150, 178, .6) + h.plate(56, 184, 50) + h.plate(244, 184, 50) + h.steam(150, 140, .6),
    };
  }),
  buen_provecho_2: S((k, h, P) => {
    const w = { x: 196, y: 236, hair: "short", hc: P.hair.black, top: P.white, bottom: P.ink, arms: ["down", "out"], must: true, mood: "laugh", skin: P.skin[1] };
    const c = { x: 70, y: 236, legs: "sit", hair: "long", hc: P.hair.red, top: P.teal, arms: ["front", "front"], mood: "happy", skin: P.skin[0] };
    const [hx, hy] = h.hand(w, 1);
    return {
      bg: h.restaurant(),
      subj: k.person(c) + k.person(w) + h.bowtie(w) + k.R(hx - 2, hy + 4, 14, 30, P.white, 2) + h.dtable(14, 186, 160, P.white) + h.plate(90, 184, 80) + h.cookedFish(90, 176, .45) + h.glass(146, 184, .55, P.redD, .5) + h.plate(hx - 2, hy - 2, 64) + h.steak(hx - 2, hy - 8, .35, false),
    };
  }),
  // ---------- ¡qué asco! ----------
  que_asco_1: S((k, h, P) => {
    const o = { x: 140, y: 236, hair: "short", hc: P.hair.brown, top: P.blue2, arms: ["down", "front"], mood: "sick", skin: P.skin[0] };
    const [hx, hy] = h.hand(o, 1);
    return {
      bg: k.bg.kitchen() + h.fridge(214, 80, 170, { open: false }),
      subj: k.person(o) + h.carton(hx + 6, hy + 30, .75) + h.stink(hx + 4, hy - 30, .8) + k.C(hx - 4, hy + 6, 6, P.skin[0]) + h.flipX(250, h.stink(250, 60, 0)),
    };
  }),
  que_asco_2: S((k, h, P) => {
    const o = { x: 210, y: 236, legs: "sit", hair: "long", hc: P.hair.black, top: P.lilac, arms: ["out", "head"], mood: "sick", skin: P.skin[2] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.dtable(10, 180, 280, P.white, { check: P.red }) + h.plate(100, 182, 130) + h.bowl(100, 178, 116, P.white, P.orange) + h.fly(100, 120, 1.6) + h.stink(100, 106, .6),
    };
  }),
  // ---------- rico ----------
  rico_1: S((k, h, P) => {
    const o = { x: 110, y: 236, legs: "sit", hair: "curly", hc: P.hair.black, top: P.gold, arms: ["front", "mouth"], mood: "happy", skin: P.skin[3] };
    return {
      bg: k.bg.living(),
      subj: h.eater(o, (mx, my) => h.fork(mx + 6, my + 8, .6, 120) + k.R(mx - 6, my - 6, 12, 10, P.rose, 2)) + h.heart(178, 70, 1) + h.sparkle(60, 70, .9) + h.dtable(20, 186, 260, P.white, { check: P.rose }) + h.plate(200, 184, 100) + h.cakeSlice(200, 178, .8),
    };
  }),
  rico_2: S((k, h, P) => {
    const a = { x: 50, y: 236, legs: "sit", hair: "short", hc: P.hair.brown, top: P.blue, arms: ["front", "front"], mood: "laugh", skin: P.skin[1] };
    const b = { x: 250, y: 236, legs: "sit", hair: "long", hc: P.hair.black, top: P.red2, arms: ["front", "front"], mood: "laugh", skin: P.skin[2] };
    return {
      bg: k.bg.living(),
      subj: k.person(a) + k.person(b) + h.dtable(10, 190, 280, P.white, { check: P.gold }) + h.paella(150, 172, 80) + h.steam(150, 140, .8) + h.heart(96, 80, .9) + h.heart(204, 80, .9),
    };
  }),
  // ---------- dulce ----------
  dulce_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.honey(120, 212, 1.5) + h.dipper(200, 150, 1, 30) + h.toast(230, 212, .8, P.gold) + h.bee(240, 80, 1.5) + k.line("M228,88 q-20,10 -30,-6 q-10,-14 -24,0", P.grayD, 2),
  })),
  dulce_2: S((k, h, P) => {
    const o = { x: 220, y: 236, age: "kid", hair: "pony", hc: P.hair.red, top: P.leaf, arms: ["down", "down"], mood: "laugh", skin: P.skin[0] };
    return {
      bg: k.bg.store(),
      subj: k.R(0, 196, 300, 40, P.woodL, 3) + h.jar(100, 196, 110, 120, [[70, 170, P.pink], [100, 176, P.gold], [128, 170, P.teal], [80, 140, P.red2], [112, 146, P.lilac], [96, 116, P.orange], [126, 120, P.pink]].map(([x, y, c], i) => h.candy(x, y, .7, c, i * 25)).join("")) + k.person(o) + h.lolly(196, 196, .9, P.red2) + h.candy(250, 210, .8, P.gold, 20),
    };
  }),
  // ---------- caliente ----------
  caliente_1: S((k, h, P) => {
    const o = { x: 200, y: 236, legs: "sit", hair: "long", hc: P.hair.brown, top: P.teal, arms: ["front", "mouth"], mood: "wow", skin: P.skin[1] };
    return {
      bg: k.bg.kitchen(),
      subj: h.eater(o, (mx, my) => h.spoon(mx + 12, my + 6, .7, 110) + h.steam(mx - 4, my - 14, .5, 2)) + h.dtable(10, 186, 280, P.white, { check: P.red }) + h.bowl(96, 184, 110, P.red2, P.orange) + h.steam(96, 136, 1.3) + h.heat(96, 88, .7),
    };
  }),
  caliente_2: S((k, h, P) => {
    const o = { x: 220, y: 236, age: "kid", hair: "kid", hc: P.hair.black, top: P.blue2, arms: ["down", "out"], mood: "wow", skin: P.skin[2] };
    return {
      bg: k.bg.kitchen(),
      subj: h.stove(30, 140) + h.pot(100, 144, 110, P.grayD, { lid: true }) + h.heat(100, 70, 1) + k.D(`<ellipse cx="100" cy="147" rx="58" ry="6" fill="${P.orange}" opacity=".9"/>`) + h.flipX(220, k.person({ ...o, x: 220, arms: ["out", "down"] })) + h.cross(176, 110, 1),
    };
  }),
  // ---------- frío ----------
  frio_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 220 }),
    subj: h.glass(150, 216, 2.4, P.orange, .78, { ice: true, straw: P.red2 }) + h.snowflake(70, 90, 1.6) + h.snowflake(232, 70, 1.3) + h.snowflake(246, 150, 1) + h.snowflake(56, 170, 1) + h.orangeHalf(250, 206, 14),
  })),
  frio_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 50),
    subj: h.fridge(80, 120, 196, {
      open: true, doorLeft: false, inside:
        h.bottle(104, 99, .5, P.orange) + h.bottle(126, 99, .5, P.leaf) + h.bottle(148, 99, .5, P.blueL, P.blue) + h.bottle(170, 99, .5, P.red2)
        + h.carton(108, 150, .5) + h.glass(140, 150, .5, P.orange) + h.glass(168, 150, .5, P.rose)
        + h.bottle(116, 196, .5, P.blueL, P.blue) + h.bottle(140, 196, .5, P.blueL, P.blue) + h.bottle(164, 196, .5, P.blueL, P.blue),
    }) + h.snowflake(108, 54, 1) + h.snowflake(170, 54, 1) + h.snowflake(140, 212, 1) + h.snowflake(250, 60, 1.4),
  })),
  // ---------- salado ----------
  salado_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.fries(130, 212, 1.6) + h.salt(220, 120, 1.2, 150) + h.grains(140, 70, 70, 30, P.white, 30),
  })),
  salado_2: S((k, h, P) => {
    const o = { x: 130, y: 250, age: "kid", hair: "kid", hc: P.hair.brown, top: P.red2, arms: ["out", "out"], mood: "sick", skin: P.skin[1] };
    const [x, y, r] = h.headPos(o);
    return {
      bg: k.bg.beach(),
      subj: k.person(o) + k.P(`M60,186 q10,-8 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 V262 H60Z`, P.blue2) + k.D(`<path d="M66,212 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 M70,236 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0" stroke="${P.white}" stroke-width="3" fill="none" opacity=".6"/>`) + k.D(`<path d="M${x + r * .3},${y + r * .6} q26,-26 48,-8 M${x + r * .3},${y + r * .6} q32,-4 44,14" stroke="${P.blueL}" stroke-width="4" fill="none" stroke-linecap="round"/>`) + h.drop(x + 64, y, .8, P.blueL) + h.drop(x + 58, y + 26, .7, P.blueL) + h.salt(244, 262, .9) + h.grains(244, 262, 30, 8, P.white, 8),
    };
  }),
  // ---------- picante ----------
  picante_1: S((k, h, P) => {
    const o = { x: 170, y: 236, legs: "sit", hair: "short", hc: P.hair.black, top: P.gold, arms: ["front", "head"], mood: "wow", skin: P.skin[1] };
    const [x, y, r] = h.headPos(o);
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.blush(o) + h.sweat(o) + k.g(`rotate(-90 ${x - r * .2} ${y + r * .65})`, h.flame(x - r * .2, y + r * .65, 1.3)) + h.dtable(10, 186, 280, P.white, { check: P.red }) + h.bowl(70, 184, 80, P.white, P.redD) + h.chili(76, 140, .6, P.red2, -20) + h.glass(236, 184, .7, P.blueL),
    };
  }),
  picante_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.board(20, 214, 250, 16) + h.chili(130, 186, 1.6, P.red2, -6) + h.chili(170, 160, 1.2, P.redD, 10) + h.chili(110, 150, 1, P.red2, -20) + h.flame(70, 90, 1.4) + h.flame(150, 70, 1.6) + h.flame(230, 92, 1.4),
  })),
  // ---------- fresco ----------
  fresco_1: S((k, h, P) => ({
    bg: k.bg.street(),
    subj: h.stall(20, 260, P.blue2) + k.R(30, 150, 240, 30, P.white, 6) + k.D([...Array(12)].map((_, i) => `<rect x="${36 + i * 20}" y="${152 + (i % 2) * 6}" width="12" height="10" rx="2" fill="${P.blueL}"/>`).join("")) + h.fish(90, 146, .9, P.blue2) + h.fish(196, 140, 1, P.gray) + h.sparkle(140, 106, 1.1) + h.sparkle(250, 112, .9) + h.lemonSlice(146, 164, .8),
  })),
  fresco_2: S((k, h, P) => {
    const o = { x: 210, y: 236, hair: "short", hc: P.hair.white, top: P.white, arms: ["front", "down"], skin: P.skin[1] };
    const [hx, hy] = h.hand(o, 0);
    return {
      bg: k.bg.store(),
      subj: k.R(0, 186, 160, 50, P.woodL, 3) + h.loaf(46, 184, .7) + h.loaf(118, 184, .7) + h.steam(46, 150, .6) + h.steam(118, 150, .6) + k.person(o) + h.chefHat(o) + h.baguette(hx, hy - 10, .6, -60) + k.C(hx, hy, 6, P.skin[1]),
    };
  }),
  // ---------- crudo ----------
  crudo_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.board(20, 214, 250, 18) + h.steak(140, 180, 1.8, true) + h.knife(236, 140, .8, true),
  })),
  crudo_2: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.bowl(130, 212, 170, P.blue2, P.paper, h.rawEgg(130, 152, 1.6)) + k.P("M226,212 l8,-20 l6,10 l8,-14 l6,10 l10,-10 l4,24Z", P.cream) + k.P("M240,182 l8,-8 l6,10 l8,-12 l4,24 l-24,0Z", P.cream),
  })),
  // ---------- maduro ----------
  maduro_1: S((k, h, P) => ({
    bg: k.bg.kitchen() + h.counter(0, 300, { top: 214 }),
    subj: h.banana(84, 180, 1.1, P.leaf, -20) + h.banana(206, 176, 1.25, P.gold, -20) + h.sparkle(246, 110, 1.2) + h.heart(170, 110, 1),
  })),
  maduro_2: S((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }) + k.R(0, 160, 300, 8, P.woodL, 2) + [20, 280].map(x => k.R(x, 140, 8, 40, P.woodL, 2)).join(""),
    subj: h.soil(40, 220, 236, 30) + h.tomatoPlant(110, 236, 1.2, P.green) + h.tomatoPlant(210, 236, 1, P.leaf),
  })),
  // ---------- delicioso ----------
  delicioso_1: S((k, h, P) => {
    const o = { x: 100, y: 236, legs: "sit", hair: "long", hc: P.hair.brown, top: P.blue2, arms: ["front", "mouth"], mood: "eat", skin: P.skin[1] };
    return {
      bg: k.bg.living(),
      subj: h.eater(o, (mx, my) => h.pizzaSlice(mx + 10, my + 34, .5, -40)) + h.heart(170, 80, 1.1) + h.sparkle(140, 50, .8) + h.dtable(20, 190, 260, P.white, { check: P.red }) + h.pizza(196, 184, 60, { cuts: true, missing: P.wall }),
    };
  }),
  delicioso_2: S((k, h, P) => {
    const g = { x: 210, y: 236, hair: "bun", hc: P.hair.gray, glasses: true, top: P.purple, dress: true, arms: ["front", "down"], skin: P.skin[0] };
    const c = { x: 80, y: 236, age: "kid", hair: "kid", hc: P.hair.brown, top: P.gold, arms: ["down", "mouth"], mood: "eat", skin: P.skin[0] };
    const [hx, hy] = h.hand(g, 0);
    return {
      bg: k.bg.kitchen(),
      subj: k.person(g) + h.apron(g) + k.R(hx - 50, hy - 4, 100, 10, P.grayD, 3) + [-36, -12, 12, 36].map(d => h.cookie(hx + d, hy - 8, 11)).join("") + h.eater(c, (mx, my) => h.cookie(mx + 4, my + 2, 12)) + h.heart(70, 70, 1) + h.sparkle(120, 60, .8),
    };
  }),
  // ---------- ya ----------
  ya_1: S((k, h, P) => {
    const o = { x: 210, y: 236, hair: "short", hc: P.hair.black, top: P.red2, arms: ["out", "out"], mood: "laugh", skin: P.skin[3] };
    return {
      bg: k.bg.kitchen(),
      subj: k.R(20, 120, 110, 116, P.white, 5) + k.R(16, 114, 118, 12, P.grayD, 4) + k.R(30, 140, 90, 86, P.dark, 6) + k.D(`<rect x="36" y="146" width="78" height="74" rx="4" fill="${P.orange}" opacity=".7"/>`) + k.person(o) + k.R(146, 172, 128, 8, P.grayD, 3) + h.pizza(210, 168, 54) + h.mitt(150, 162, .8, -20) + h.mitt(270, 162, .8, 20) + h.steam(176, 148, .6, 2) + h.steam(244, 148, .6, 2) + h.clockAt(80, 70, 20, 6, 0) + h.sparkle(110, 44, .8),
    };
  }),
  ya_2: S((k, h, P) => {
    const m = { x: 240, y: 236, hair: "long", hc: P.hair.brown, top: P.teal, arms: ["front", "front"], mood: "laugh", skin: P.skin[1] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(m) + h.highchair(110) + h.baby(110, 132, 1.3, { mood: "eat" }) + h.bowl(84, 130, 40, P.red2, P.orange) + h.spoon(140, 102, .7, 160) + k.C(140, 114, 7, P.skin[1]) + h.sparkle(60, 60, .9) + h.stars(170, 40, .8),
    };
  }),
  // ---------- todavía ----------
  todavia_1: S((k, h, P) => {
    const o = { x: 230, y: 236, age: "kid", hair: "pony", hc: P.hair.blond, top: P.rose, arms: ["hip", "hip"], mood: "sad", skin: P.skin[0] };
    return {
      bg: k.bg.kitchen(),
      subj: k.R(20, 110, 150, 126, P.white, 5) + k.R(16, 104, 158, 12, P.grayD, 4) + k.R(32, 130, 126, 96, P.dark, 6) + k.D(`<rect x="38" y="136" width="114" height="84" rx="4" fill="${P.orange}" opacity=".75"/>`) + h.cake(95, 206, .55, { c: P.rose }) + k.person(o) + h.clockAt(230, 60, 20, 4, 30) + k.line("M196,100 q-6,-10 0,-18 M266,100 q6,-10 0,-18", P.grayD, 2),
    };
  }),
  todavia_2: S((k, h, P) => {
    const o = { x: 150, y: 236, legs: "sit", hair: "short", hc: P.hair.brown, top: P.blue, arms: ["front", "front"], mood: "sad", skin: P.skin[2] };
    return {
      bg: k.bg.kitchen(),
      subj: k.person(o) + h.rumble(134, 160) + h.thought(220, 18, 110, 62, h.roastChicken(214, 58, .42)) + h.dtable(10, 186, 280, P.white, { check: P.blueL }) + h.plate(150, 184, 110) + h.plate(150, 178, 100) + h.plate(150, 172, 90) + h.fork(70, 140, .7, -80),
    };
  }),
};
