// Paper-cut scene kit. Every scene is code: shared shapes with one look.
// mode "scene": coloured paper pieces, each with a soft drop shadow.
// mode "sil":   the white die-cut border drawn behind a sticker (details are skipped).
// Every colour lives in PAL and every size in STYLE, so the look can be retuned in one place.

export const PAL = {
  sky: "#bfe0f2", sun: "#fde6a8", cloud: "#f4f7fa",
  wall: "#f9dcc4", wall2: "#f4c3a5", wall3: "#e8d5c0", wallBlue: "#d6e6ee", wallGreen: "#dcebd5",
  floor: "#c99b74", floor2: "#b88a64", tile: "#e9e2d6",
  grass: "#98c1a3", grass2: "#7fae8c", leaf: "#6a9f6a", leafD: "#4f8a5a", trunk: "#7a5230",
  wood: "#8d5a3a", woodL: "#a86f47", woodLL: "#c58f62",
  paper: "#fdf6ea", white: "#ffffff", cream: "#f6ead6",
  red: "#e07a5f", red2: "#d1495b", redD: "#a8323e", pink: "#e56b6f", rose: "#f7a9c0",
  blue: "#3d5a80", blue2: "#5b9fc7", blueL: "#a9d6e5", navy: "#2b2d42",
  yellow: "#f2cc8f", gold: "#f6c945", orange: "#e9893d", tan: "#e3b27a", brown: "#9a6a45", brownD: "#6e4a30",
  green: "#6a9f6a", teal: "#2a9d8f", purple: "#8e6bbf", lilac: "#b9a3dd",
  gray: "#9aa3ad", grayL: "#cfd6dd", grayD: "#6b7280", dark: "#3d3a3f", ink: "#2b2220",
  skin: ["#f3c7a2", "#e8b48f", "#c98d63", "#a8714c", "#7b4e33"],
  hair: { brown: "#5a3a2a", black: "#2b1d14", blond: "#d9b26a", red: "#a8502e", gray: "#ecebe6", white: "#f7f7f5" },
};
export const STYLE = { shadow: { dy: 2.5, blur: 1.8, opacity: 0.32 }, silWidth: 18, sticker: { dy: 6, blur: 6, opacity: 0.25 } };

export function makeKit(pfx, mode = "scene") {
  const sil = mode === "sil";
  const sh = `filter="url(#${pfx}pf)"`;
  const W = STYLE.silWidth, h = W / 2;
  const k = { PAL, mode, sil };
  // primitives
  k.P = (d, f) => sil ? `<path d="${d}" fill="#fff" stroke="#fff" stroke-width="${W}" stroke-linejoin="round"/>` : `<path d="${d}" fill="${f}" ${sh}/>`;
  k.C = (x, y, r, f) => sil ? `<circle cx="${x}" cy="${y}" r="${r + h}" fill="#fff"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${sh}/>`;
  k.E = (x, y, rx, ry, f, rot = 0) => sil ? `<ellipse cx="${x}" cy="${y}" rx="${rx + h}" ry="${ry + h}" transform="rotate(${rot} ${x} ${y})" fill="#fff"/>` : `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${f}" ${sh}/>`;
  k.R = (x, y, w, hh, f, r = 4) => sil ? `<rect x="${x - h}" y="${y - h}" width="${w + W}" height="${hh + W}" rx="${r + h}" fill="#fff"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${r}" fill="${f}" ${sh}/>`;
  k.L = (d, c, w) => sil ? `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w + W}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${sh}/>`;
  k.D = (s) => sil ? "" : s;                                   // details: never part of the sticker border
  k.line = (d, c = PAL.ink, w = 2.4) => k.D(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
  k.flat = (s) => sil ? "" : s;                                // flat (unshadowed) backdrop pieces
  k.g = (t, s) => `<g transform="${t}">${s}</g>`;
  k.text = (x, y, s, size = 16, c = PAL.ink, weight = 800) => k.D(`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">${s}</text>`);

  // ---------- backgrounds (scene only; never in a sticker) ----------
  const window_ = (x, y, w = 70, hh = 60, view = PAL.sky) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="4" fill="${PAL.paper}" ${sh}/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" fill="${view}"/><path d="M${x + w / 2},${y + 6} V${y + hh - 6} M${x + 6},${y + hh / 2} H${x + w - 6}" stroke="${PAL.paper}" stroke-width="4"/>`;
  const frame = (x, y, w = 54, hh = 40, inner = PAL.wall2) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="3" fill="${PAL.woodL}" ${sh}/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${hh - 10}" fill="${inner}"/><path d="M${x + 8},${y + hh - 8} l${w * .25},${-hh * .4} l${w * .2},${hh * .25} l${w * .15},${-hh * .15} l${w * .2},${hh * .3}" fill="none" stroke="${PAL.leaf}" stroke-width="2.4"/>`;
  k.window = window_; k.frame = frame;
  k.bg = {
    room: (o = {}) => `<rect width="300" height="300" fill="${o.wall || PAL.wall}"/><rect y="${o.floorY || 236}" width="300" height="${300 - (o.floorY || 236)}" fill="${o.floor || PAL.floor}" ${sh}/><rect y="${(o.floorY || 236) - 6}" width="300" height="6" fill="${PAL.paper}" opacity=".8"/>` + (o.window === false ? "" : window_(o.wx ?? 206, o.wy ?? 36)) + (o.frame ? frame(26, 40) : ""),
    living: (o = {}) => k.bg.room({ frame: true, ...o }) + `<rect x="14" y="210" width="34" height="26" rx="4" fill="${PAL.woodL}" ${sh}/><circle cx="31" cy="190" r="16" fill="${PAL.leaf}" ${sh}/><circle cx="22" cy="200" r="10" fill="${PAL.leafD}" ${sh}/>`,
    kitchen: (o = {}) => `<rect width="300" height="300" fill="${o.wall || PAL.wallBlue}"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${i * 30},150 V236" stroke="#fff" stroke-width="1.5" opacity=".6"/>`).join("") + `<path d="M0,150 H300 M0,180 H300 M0,210 H300" stroke="#fff" stroke-width="1.5" opacity=".6"/><rect y="236" width="300" height="64" fill="${PAL.tile}" ${sh}/>` + window_(200, 30, 70, 56) + `<rect x="20" y="40" width="80" height="44" rx="4" fill="${PAL.woodLL}" ${sh}/><path d="M60,40 V84" stroke="${PAL.wood}" stroke-width="2"/><circle cx="55" cy="62" r="2.5" fill="${PAL.wood}"/><circle cx="65" cy="62" r="2.5" fill="${PAL.wood}"/>`,
    bedroom: (o = {}) => k.bg.room({ wall: PAL.wallGreen, frame: true, ...o }),
    outdoor: (o = {}) => `<rect width="300" height="300" fill="${o.sky || PAL.sky}"/>` + (o.sun === false ? "" : `<circle cx="${o.sunX ?? 246}" cy="58" r="24" fill="${PAL.sun}" ${sh}/>`) + `<ellipse cx="70" cy="52" rx="34" ry="12" fill="${PAL.cloud}" ${sh}/><ellipse cx="88" cy="44" rx="20" ry="12" fill="${PAL.cloud}"/><path d="M0,206 C80,186 170,220 300,196 V300 H0Z" fill="${PAL.grass}" ${sh}/><path d="M0,240 C100,226 200,256 300,236 V300 H0Z" fill="${PAL.grass2}" ${sh}/>` + (o.trees === false ? "" : k.tree(30, 206, .7) + k.tree(274, 200, .55)),
    street: (o = {}) => `<rect width="300" height="300" fill="${PAL.sky}"/><circle cx="250" cy="50" r="22" fill="${PAL.sun}" ${sh}/>` + [[0, 90, 70, PAL.red], [70, 120, 60, PAL.yellow], [190, 100, 60, PAL.blue2], [250, 130, 50, PAL.lilac]].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${236 - y}" fill="${c}" ${sh}/>` + [0, 1].map(j => `<rect x="${x + 10 + j * (w / 2)}" y="${y + 18}" width="${w / 2 - 20}" height="20" fill="${PAL.paper}" opacity=".85"/>`).join("")).join("") + `<rect y="236" width="300" height="64" fill="#8d8f94" ${sh}/><path d="M0,268 h300" stroke="#fff" stroke-width="4" stroke-dasharray="20 16"/>`,
    park: (o = {}) => k.bg.outdoor(o) + `<path d="M120,300 C140,260 170,240 220,226" stroke="${PAL.tan}" stroke-width="26" fill="none" ${sh}/>`,
    beach: () => `<rect width="300" height="300" fill="${PAL.sky}"/><circle cx="240" cy="60" r="26" fill="${PAL.sun}" ${sh}/><rect y="170" width="300" height="60" fill="${PAL.blue2}" ${sh}/><path d="M0,190 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><path d="M0,224 C100,214 200,232 300,220 V300 H0Z" fill="#f0d9a8" ${sh}/>`,
    classroom: () => `<rect width="300" height="300" fill="${PAL.wall3}"/><rect x="30" y="34" width="170" height="96" rx="4" fill="${PAL.woodL}" ${sh}/><rect x="36" y="40" width="158" height="84" fill="#3f6b55"/><rect y="236" width="300" height="64" fill="${PAL.floor}" ${sh}/>` + window_(220, 40, 60, 70),
    store: () => `<rect width="300" height="300" fill="${PAL.wall3}"/>` + [60, 110, 160].map(y => `<rect x="10" y="${y}" width="280" height="8" fill="${PAL.woodL}" ${sh}/>` + [...Array(9)].map((_, i) => `<rect x="${18 + i * 30}" y="${y - 22}" width="20" height="22" rx="3" fill="${[PAL.red, PAL.gold, PAL.teal, PAL.blue2, PAL.orange, PAL.pink, PAL.leaf, PAL.lilac, PAL.tan][(i + y) % 9]}"/>`).join("")).join("") + `<rect y="236" width="300" height="64" fill="${PAL.tile}" ${sh}/>`,
    night: () => `<rect width="300" height="300" fill="#26304f"/><circle cx="240" cy="62" r="24" fill="#f4f1de" ${sh}/><circle cx="250" cy="56" r="20" fill="#26304f"/>` + [[40, 40], [90, 70], [150, 30], [190, 90], [60, 120], [270, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`).join("") + `<rect y="236" width="300" height="64" fill="#3c4664" ${sh}/>`,
    halo: (c1 = "#f4b49a", c2 = "#f8c9a8", base = PAL.wall) => `<rect width="300" height="300" fill="${base}"/><circle cx="150" cy="150" r="124" fill="${c1}" ${sh}/><circle cx="150" cy="150" r="98" fill="${c2}" ${sh}/>`,
  };

  // ---------- people ----------
  // Standing, front-facing. y = feet. arms: [left, right] from: down, up, out, hold, wave, mouth, front, back, point, hip, head
  k.person = (o) => {
    const { x, y, s = 1, skin = PAL.skin[0], hair = "short", hc = PAL.hair.brown, top = PAL.blue, bottom = PAL.dark, shoes = PAL.ink,
      arms = ["down", "down"], mood = "happy", glasses = false, must = false, dress = false, legs = "stand", beard = false, age = "adult", hat = null, face = "front" } = o;
    const u = s * (age === "kid" ? .8 : 1); let g = "";
    const kid = age === "kid";
    if (legs === "run") g += k.L(`M${x - 4 * u},${y - 50 * u} L${x - 24 * u},${y - 24 * u} L${x - 38 * u},${y - 6 * u}`, bottom, 12 * u) + k.L(`M${x + 4 * u},${y - 50 * u} L${x + 22 * u},${y - 26 * u} L${x + 44 * u},${y - 30 * u}`, bottom, 12 * u);
    else if (legs === "walk") g += k.L(`M${x - 5 * u},${y - 50 * u} L${x - 18 * u},${y - 2 * u}`, bottom, 12 * u) + k.L(`M${x + 5 * u},${y - 50 * u} L${x + 18 * u},${y - 2 * u}`, bottom, 12 * u) + k.E(x - 22 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.E(x + 22 * u, y - 2 * u, 10 * u, 5 * u, shoes);
    else if (legs === "sit") g += k.R(x - 16 * u, y - 52 * u, 34 * u, 14 * u, bottom, 6 * u) + k.R(x - 16 * u, y - 44 * u, 12 * u, 44 * u, bottom, 5 * u) + k.R(x + 6 * u, y - 44 * u, 12 * u, 44 * u, bottom, 5 * u) + k.E(x - 10 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.E(x + 12 * u, y - 2 * u, 10 * u, 5 * u, shoes);
    else g += k.R(x - 15 * u, y - 50 * u, 12 * u, 48 * u, bottom, 5 * u) + k.R(x + 3 * u, y - 50 * u, 12 * u, 48 * u, bottom, 5 * u) + k.E(x - 10 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.E(x + 10 * u, y - 2 * u, 10 * u, 5 * u, shoes);
    g += dress ? k.P(`M${x - 22 * u},${y - 100 * u} h${44 * u} l${12 * u},${60 * u} h${-68 * u}Z`, top) : k.R(x - 23 * u, y - 100 * u, 46 * u, 56 * u, top, 16 * u);
    g += k.D(`<path d="M${x - 8 * u},${y - 100 * u} l${8 * u},${9 * u} l${8 * u},${-9 * u}" fill="none" stroke="#0002" stroke-width="${2 * u}"/>`);
    const ends = { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [6, 112], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70, 1], head: [14, 140] };
    arms.forEach((a, i) => {
      const sg = i ? 1 : -1, [ex, ey, bent] = ends[a] || ends.down, sx = x + sg * 21 * u, sy = y - 92 * u;
      const X = x + sg * (a === "mouth" || a === "head" ? -ex : ex) * u, Y = y - ey * u;
      const mid = a === "mouth" ? `Q${x + sg * 38 * u},${y - 74 * u} ` : bent ? `L${x + sg * 40 * u},${y - 78 * u} ` : "L";
      g += k.L(`M${sx},${sy} ${mid}${X},${Y}`, top, 11 * u) + k.C(X, Y, 6 * u, skin);
    });
    const hy = y - 124 * u, r = (kid ? 25 : 22) * u;
    g += k.head({ x, y: hy, r, skin, hair, hc, mood, glasses, must, beard, hat, face });
    return g;
  };
  k.head = ({ x, y: hy, r, skin = PAL.skin[0], hair = "short", hc = PAL.hair.brown, mood = "happy", glasses = false, must = false, beard = false, hat = null, face = "front" }) => {
    let g = "";
    if (hair === "bun") g += k.C(x, hy - r * .98, r * .42, hc);
    if (hair === "long") g += k.R(x - r * 1.12, hy - r * .4, r * .62, r * 1.9, hc, 8) + k.R(x + r * .5, hy - r * .4, r * .62, r * 1.9, hc, 8);   // two side panels: a full block read as a beard
    if (hair === "pony") g += k.E(x + r * 1.05, hy + r * .2, r * .3, r * .7, hc, 20);
    if (hair === "curly") g += [-.9, -.45, 0, .45, .9].map(q => k.C(x + q * r, hy - r * .7 + Math.abs(q) * r * .3, r * .38, hc)).join("");
    g += k.C(x - r * .98, hy + r * .1, r * .16, skin) + k.C(x + r * .98, hy + r * .1, r * .16, skin);
    g += k.C(x, hy, r, skin);
    if (["short", "bun", "long", "pony", "kid"].includes(hair)) g += k.P(`M${x - r},${hy - .05 * r} A${r},${r} 0 0 1 ${x + r},${hy - .05 * r} Q${x + r * .3},${hy - .7 * r} ${x - r},${hy - .05 * r}Z`, hc);
    if (hair === "bald") g += k.E(x - r * .92, hy, r * .22, r * .36, hc) + k.E(x + r * .92, hy, r * .22, r * .36, hc);
    if (beard) g += k.P(`M${x - r * .85},${hy + r * .2} Q${x - r * .8},${hy + r * 1.15} ${x},${hy + r * 1.2} Q${x + r * .8},${hy + r * 1.15} ${x + r * .85},${hy + r * .2} Q${x},${hy + r * .75} ${x - r * .85},${hy + r * .2}Z`, hc);
    if (hat === "cap") g += k.P(`M${x - r * 1.02},${hy - r * .2} A${r * 1.02},${r * 1.02} 0 0 1 ${x + r * 1.02},${hy - r * .2}Z`, PAL.red2) + k.R(x, hy - r * .32, r * 1.1, r * .2, PAL.red2, 3);
    if (hat === "sun") g += k.E(x, hy - r * .55, r * 1.6, r * .32, PAL.yellow) + k.P(`M${x - r * .8},${hy - r * .55} Q${x},${hy - r * 1.7} ${x + r * .8},${hy - r * .55}Z`, PAL.yellow);
    const ex = r * .36, ey = hy + r * .12, ink = PAL.ink, w = Math.max(1.6, r * .09);
    if (face === "back") return g + (hair === "bald" ? "" : k.P(`M${x - r},${hy} A${r},${r} 0 0 1 ${x + r},${hy} A${r},${r * .9} 0 0 1 ${x - r},${hy}Z`, hc));
    if (mood === "sleep") g += k.line(`M${x - ex - 4},${ey} q4,3 8,0 M${x + ex - 4},${ey} q4,3 8,0`, ink, w);
    else if (mood === "wink") g += k.D(`<circle cx="${x - ex}" cy="${ey}" r="${r * .12}" fill="${ink}"/>`) + k.line(`M${x + ex - 4},${ey} q4,-3 8,0`, ink, w);
    else g += k.D(`<circle cx="${x - ex}" cy="${ey}" r="${r * .12}" fill="${ink}"/><circle cx="${x + ex}" cy="${ey}" r="${r * .12}" fill="${ink}"/>`);
    g += k.D(`<circle cx="${x - r * .58}" cy="${hy + r * .45}" r="${r * .15}" fill="${PAL.pink}" opacity=".35"/><circle cx="${x + r * .58}" cy="${hy + r * .45}" r="${r * .15}" fill="${PAL.pink}" opacity=".35"/>`);
    if (glasses) g += k.D(`<circle cx="${x - ex}" cy="${ey}" r="${r * .27}" fill="none" stroke="${ink}" stroke-width="${w * .8}"/><circle cx="${x + ex}" cy="${ey}" r="${r * .27}" fill="none" stroke="${ink}" stroke-width="${w * .8}"/><path d="M${x - ex + r * .27},${ey} h${2 * ex - r * .54}" stroke="${ink}" stroke-width="${w * .8}"/>`);
    if (must) g += k.P(`M${x - r * .45},${hy + r * .5} q${r * .22},${-r * .28} ${r * .45},${-r * .1} q${r * .23},${-r * .18} ${r * .45},${r * .1} q${-r * .22},${r * .14} ${-r * .45},0 q${-r * .23},${r * .14} ${-r * .45},0Z`, hc);
    const my = hy + r * .62;
    if (mood === "sad") g += k.line(`M${x - ex - r * .2},${ey - r * .32} l${r * .3},${-r * .12} M${x + ex + r * .2},${ey - r * .32} l${-r * .3},${-r * .12} M${x - r * .22},${my + r * .06} q${r * .22},${-r * .2} ${r * .44},0`, ink, w) + k.D(`<path d="M${x + ex},${ey + r * .25} q${-r * .14},${r * .26} 0,${r * .36} q${r * .14},${-r * .1} 0,${-r * .36}Z" fill="${PAL.blue2}"/>`);
    else if (mood === "angry") g += k.line(`M${x - ex - r * .2},${ey - r * .4} l${r * .32},${r * .14} M${x + ex + r * .2},${ey - r * .4} l${-r * .32},${r * .14} M${x - r * .2},${my + r * .05} h${r * .4}`, ink, w);
    else if (mood === "eat" || mood === "wow") g += k.D(`<ellipse cx="${x}" cy="${my}" rx="${r * .17}" ry="${r * .22}" fill="${ink}"/>`);
    else if (mood === "laugh") g += k.D(`<path d="M${x - r * .3},${my - r * .08} q${r * .3},${r * .45} ${r * .6},0Z" fill="${ink}"/>`);
    else if (mood === "tired") g += k.line(`M${x - r * .18},${my} q${r * .18},${-r * .06} ${r * .36},0`, ink, w) + k.D(`<path d="M${x - ex - r * .18},${ey + r * .1} h${r * .36} M${x + ex - r * .18},${ey + r * .1} h${r * .36}" stroke="${ink}" stroke-width="${w}"/>`);
    else if (mood === "sick") g += k.line(`M${x - r * .2},${my + r * .04} q${r * .1},${-r * .1} ${r * .2},0 q${r * .1},${r * .1} ${r * .2},0`, ink, w) + k.D(`<circle cx="${x}" cy="${hy}" r="${r}" fill="#9fd18b" opacity=".25"/>`);
    else if (mood !== "sleep") g += k.line(`M${x - r * .22},${my} q${r * .22},${r * .18} ${r * .44},0`, ink, w);
    return g;
  };

  // ---------- animals ----------
  k.cat = (x, base, s = 1, col = PAL.orange, eye = PAL.ink) => {
    let g = k.L(`M${x + 20 * s},${base - 4 * s} C${x + 44 * s},${base - 4 * s} ${x + 46 * s},${base - 34 * s} ${x + 34 * s},${base - 40 * s}`, col, 7 * s);
    g += k.P(`M${x - 22 * s},${base} C${x - 25 * s},${base - 30 * s} ${x - 14 * s},${base - 46 * s} ${x},${base - 46 * s} C${x + 14 * s},${base - 46 * s} ${x + 25 * s},${base - 30 * s} ${x + 22 * s},${base}Z`, col);
    g += k.P(`M${x - 15 * s},${base - 62 * s} L${x - 12 * s},${base - 84 * s} L${x - 1 * s},${base - 72 * s}Z`, col) + k.P(`M${x + 15 * s},${base - 62 * s} L${x + 12 * s},${base - 84 * s} L${x + 1 * s},${base - 72 * s}Z`, col);
    g += k.C(x, base - 58 * s, 17 * s, col) + k.E(x - 9 * s, base - 1 * s, 7 * s, 4 * s, col) + k.E(x + 9 * s, base - 1 * s, 7 * s, 4 * s, col);
    return g + k.D(`<circle cx="${x - 6 * s}" cy="${base - 60 * s}" r="${2.6 * s}" fill="${eye}"/><circle cx="${x + 6 * s}" cy="${base - 60 * s}" r="${2.6 * s}" fill="${eye}"/><path d="M${x - 2.5 * s},${base - 53 * s} h${5 * s} l${-2.5 * s},${3 * s}Z" fill="${PAL.pink}"/><path d="M${x - 4 * s},${base - 52 * s} l${-12 * s},${-2 * s} M${x - 4 * s},${base - 50 * s} l${-12 * s},${2 * s} M${x + 4 * s},${base - 52 * s} l${12 * s},${-2 * s} M${x + 4 * s},${base - 50 * s} l${12 * s},${2 * s}" stroke="${PAL.ink}" stroke-width="${.8 * s}" opacity=".5"/>`);
  };
  k.dog = (x, base, s = 1, col = PAL.brown, ear = PAL.brownD) =>
    k.L(`M${x + 38 * s},${base - 26 * s} C${x + 64 * s},${base - 36 * s} ${x + 70 * s},${base - 56 * s} ${x + 60 * s},${base - 66 * s}`, col, 9 * s)
    + k.P(`M${x - 44 * s},${base} C${x - 52 * s},${base - 36 * s} ${x - 36 * s},${base - 68 * s} ${x},${base - 72 * s} C${x + 36 * s},${base - 76 * s} ${x + 50 * s},${base - 36 * s} ${x + 42 * s},${base}Z`, col)
    + k.C(x, base - 96 * s, 30 * s, col) + k.E(x - 28 * s, base - 96 * s, 11 * s, 22 * s, ear, 15) + k.E(x + 28 * s, base - 96 * s, 11 * s, 22 * s, ear, -15)
    + k.E(x, base - 80 * s, 16 * s, 12 * s, PAL.tan) + k.C(x, base - 88 * s, 6 * s, PAL.ink) + k.E(x - 18 * s, base, 14 * s, 8 * s, PAL.tan) + k.E(x + 20 * s, base, 14 * s, 8 * s, PAL.tan)
    + k.D(`<circle cx="${x - 12 * s}" cy="${base - 102 * s}" r="${3.4 * s}" fill="${PAL.ink}"/><circle cx="${x + 12 * s}" cy="${base - 102 * s}" r="${3.4 * s}" fill="${PAL.ink}"/><path d="M${x - 6 * s},${base - 74 * s} q${6 * s},${6 * s} ${12 * s},0" stroke="${PAL.ink}" stroke-width="${2.4 * s}" fill="none"/>`);
  k.bird = (x, y, s = 1, col = PAL.blue2) => k.E(x, y, 16 * s, 12 * s, col) + k.C(x + 12 * s, y - 8 * s, 8 * s, col) + k.P(`M${x + 19 * s},${y - 9 * s} l${8 * s},${2 * s} l${-8 * s},${3 * s}Z`, PAL.gold) + k.P(`M${x - 6 * s},${y - 4 * s} q${-6 * s},${-14 * s} ${-18 * s},${-8 * s} q${8 * s},${10 * s} ${18 * s},${8 * s}Z`, PAL.blue) + k.D(`<circle cx="${x + 14 * s}" cy="${y - 10 * s}" r="${1.6 * s}" fill="${PAL.ink}"/>`);
  k.fish = (x, y, s = 1, col = PAL.orange) => k.P(`M${x - 24 * s},${y} Q${x},${y - 18 * s} ${x + 22 * s},${y} Q${x},${y + 18 * s} ${x - 24 * s},${y}Z`, col) + k.P(`M${x - 22 * s},${y} l${-14 * s},${-12 * s} v${24 * s}Z`, col) + k.D(`<circle cx="${x + 12 * s}" cy="${y - 3 * s}" r="${2 * s}" fill="${PAL.ink}"/>`);

  // ---------- furniture & things ----------
  k.table = (x, y, w, legH = 70, top = PAL.woodL) => k.R(x, y, w, 13, top) + k.R(x + 8, y + 13, w - 16, 9, PAL.wood, 2) + k.R(x + 16, y + 20, 12, legH, PAL.wood, 2) + k.R(x + w - 28, y + 20, 12, legH, PAL.wood, 2);
  // a real chair: back with slats, seat with thickness, four legs (back legs darker)
  k.chair = (x, y, c = PAL.woodL, flip = false) => {
    const f = flip ? -1 : 1, X = v => x + f * v, rx = (a, w) => flip ? x - a - w : x + a;
    return k.R(rx(6, 8), y - 54, 8, 54, PAL.wood, 2) + k.R(rx(46, 8), y - 54, 8, 54, PAL.wood, 2)
      + k.R(rx(0, 10), y - 120, 10, 70, c, 3) + k.R(rx(0, 46), y - 120, 46, 12, c, 4) + k.R(rx(0, 40), y - 98, 40, 6, c, 2) + k.R(rx(0, 40), y - 82, 40, 6, c, 2)
      + k.R(rx(-2, 64), y - 58, 64, 12, c, 4) + k.R(rx(2, 10), y - 48, 10, 48, c, 2) + k.R(rx(50, 10), y - 48, 10, 48, c, 2);
  };
  k.sofa = (x, y, w = 200, c = PAL.blue2) => k.R(x, y - 96, w, 60, c, 18) + k.R(x - 12, y - 66, 30, 60, c, 12) + k.R(x + w - 18, y - 66, 30, 60, c, 12) + k.R(x + 10, y - 50, w - 20, 34, c, 10) + k.R(x + 10, y - 50, (w - 24) / 2, 30, c, 10) + k.R(x + w / 2 + 2, y - 50, (w - 24) / 2, 30, c, 10) + k.R(x + 6, y - 8, 10, 10, PAL.wood, 2) + k.R(x + w - 16, y - 8, 10, 10, PAL.wood, 2);
  k.bed = (x, y, w = 200, c = PAL.purple) => k.R(x - 6, y - 110, 18, 110, PAL.wood, 4) + k.R(x, y - 56, w, 40, PAL.woodL, 6) + k.R(x, y - 76, w, 26, PAL.white, 10) + k.R(x + w * .32, y - 82, w * .7, 34, c, 12) + k.E(x + 34, y - 84, 26, 13, PAL.paper) + k.R(x + 4, y - 16, 10, 16, PAL.wood, 2) + k.R(x + w - 14, y - 16, 10, 16, PAL.wood, 2);
  k.door = (x, y, w = 70, hh = 140, c = PAL.woodL, open = 0) => open ? k.R(x, y - hh, w, hh, "#4a3a33", 3) + k.P(`M${x},${y - hh} L${x + w * open},${y - hh + 14} L${x + w * open},${y - 4} L${x},${y}Z`, c) + k.C(x + w * open - 8, y - hh / 2, 4, PAL.gold) : k.R(x, y - hh, w, hh, c, 3) + k.R(x + 10, y - hh + 12, w - 20, hh * .38, PAL.woodLL, 3) + k.R(x + 10, y - hh * .5, w - 20, hh * .38, PAL.woodLL, 3) + k.C(x + w - 12, y - hh / 2, 4, PAL.gold);
  k.lamp = (x, y, c = PAL.gold) => k.R(x - 3, y - 120, 6, 120, PAL.dark, 2) + k.E(x, y, 22, 6, PAL.dark) + k.P(`M${x - 26},${y - 110} h52 l-10,-38 h-32Z`, c);
  k.plant = (x, y, s = 1) => k.P(`M${x - 18 * s},${y - 36 * s} h${36 * s} l${-5 * s},${36 * s} h${-26 * s}Z`, PAL.red) + [[-16, -54, -30], [0, -64, 0], [16, -54, 30], [-8, -46, -60], [10, -46, 60]].map(([dx, dy, a]) => k.E(x + dx * s, y + dy * s, 7 * s, 18 * s, PAL.leaf, a)).join("");
  k.tree = (x, y, s = 1) => k.R(x - 7 * s, y - 70 * s, 14 * s, 70 * s, PAL.trunk, 4) + k.C(x, y - 90 * s, 34 * s, PAL.leaf) + k.C(x - 22 * s, y - 70 * s, 22 * s, PAL.leafD) + k.C(x + 22 * s, y - 72 * s, 24 * s, PAL.leaf);
  k.clock = (x, y, r = 26) => k.C(x, y, r, PAL.paper) + k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${PAL.dark}" stroke-width="4"/>` + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${x + Math.sin(a) * r * .78}" cy="${y - Math.cos(a) * r * .78}" r="1.6" fill="${PAL.dark}"/>`; }).join("") + `<path d="M${x},${y} V${y - r * .6} M${x},${y} L${x + r * .42},${y + r * .1}" stroke="${PAL.dark}" stroke-width="3" stroke-linecap="round"/>`);
  k.book = (x, y, w = 40, hh = 52, c = PAL.blue) => k.R(x, y - hh, w, hh, c, 3) + k.D(`<rect x="${x + 4}" y="${y - hh + 6}" width="${w - 10}" height="${hh - 12}" fill="none" stroke="#fff6" stroke-width="2"/>`);
  k.cup = (x, y, c = PAL.red, steam = false) => k.L(`M${x + 18},${y - 26} q14,0 12,12 q-2,10 -14,8`, c, 6) + k.P(`M${x - 20},${y - 34} h40 v20 q0,16 -16,16 h-8 q-16,0 -16,-16Z`, c) + (steam ? k.line(`M${x - 8},${y - 42} q-6,-8 0,-16 q6,-8 0,-16 M${x + 6},${y - 42} q-6,-8 0,-16 q6,-8 0,-16`, "#ffffffcc", 3) : "");
  k.plate = (x, y, w = 70) => k.E(x, y, w / 2, w / 9, PAL.white) + k.D(`<ellipse cx="${x}" cy="${y - 1}" rx="${w / 2 - 8}" ry="${w / 9 - 3}" fill="none" stroke="#e3ddd2" stroke-width="2"/>`);
  k.ball = (x, y, r = 16, c = PAL.red2) => k.C(x, y, r, c) + k.D(`<path d="M${x - r},${y} q${r},${-r * .6} ${r * 2},0 M${x},${y - r} q${-r * .6},${r} 0,${r * 2}" stroke="${PAL.paper}" stroke-width="2.5" fill="none"/>`);
  k.car = (x, y, c = PAL.red2, s = 1) => k.P(`M${x - 60 * s},${y - 14 * s} v${-22 * s} q0,${-8 * s} ${8 * s},${-10 * s} l${22 * s},${-4 * s} l${16 * s},${-20 * s} h${44 * s} l${18 * s},${20 * s} l${12 * s},${4 * s} q${8 * s},${2 * s} ${8 * s},${10 * s} v${22 * s}Z`, c) + k.P(`M${x - 10 * s},${y - 52 * s} l${12 * s},${-14 * s} h${14 * s} v${14 * s}Z M${x + 22 * s},${y - 66 * s} h${16 * s} l${12 * s},${14 * s} h${-28 * s}Z`, PAL.blueL) + k.C(x - 34 * s, y - 12 * s, 14 * s, PAL.dark) + k.C(x + 36 * s, y - 12 * s, 14 * s, PAL.dark) + k.D(`<circle cx="${x - 34 * s}" cy="${y - 12 * s}" r="${5 * s}" fill="${PAL.grayL}"/><circle cx="${x + 36 * s}" cy="${y - 12 * s}" r="${5 * s}" fill="${PAL.grayL}"/>`);
  // food
  k.food = {
    apple: (x, y, s = 1, c = PAL.red2) => k.L(`M${x},${y - 26 * s} q${2 * s},${-10 * s} ${7 * s},${-14 * s}`, PAL.wood, 3 * s) + k.P(`M${x + 6 * s},${y - 36 * s} q${12 * s},${-7 * s} ${18 * s},${2 * s} q${-11 * s},${6 * s} ${-18 * s},${-2 * s}Z`, PAL.leaf) + k.P(`M${x},${y - 24 * s} C${x - 15 * s},${y - 34 * s} ${x - 36 * s},${y - 27 * s} ${x - 35 * s},${y - 2 * s} C${x - 34 * s},${y + 23 * s} ${x - 16 * s},${y + 38 * s} ${x},${y + 32 * s} C${x + 16 * s},${y + 38 * s} ${x + 34 * s},${y + 23 * s} ${x + 35 * s},${y - 2 * s} C${x + 36 * s},${y - 27 * s} ${x + 15 * s},${y - 34 * s} ${x},${y - 24 * s}Z`, c) + k.D(`<ellipse cx="${x - 16 * s}" cy="${y - 8 * s}" rx="${5 * s}" ry="${10 * s}" fill="#fff" opacity=".5" transform="rotate(20 ${x - 16 * s} ${y - 8 * s})"/>`),
    bread: (x, y, s = 1) => k.P(`M${x - 42 * s},${y} q${-6 * s},${-30 * s} ${18 * s},${-34 * s} q${24 * s},${-6 * s} ${48 * s},${-2 * s} q${24 * s},${6 * s} ${18 * s},${36 * s}Z`, "#d9a066") + k.line(`M${x - 22 * s},${y - 24 * s} l${8 * s},${10 * s} M${x - 2 * s},${y - 28 * s} l${8 * s},${10 * s} M${x + 18 * s},${y - 26 * s} l${8 * s},${10 * s}`, "#a8692e", 3 * s),
    banana: (x, y, s = 1) => k.P(`M${x - 34 * s},${y - 20 * s} q${34 * s},${44 * s} ${70 * s},${-6 * s} q${-6 * s},${-4 * s} ${-10 * s},${0} q${-26 * s},${32 * s} ${-56 * s},${0}Z`, PAL.gold) + k.L(`M${x + 34 * s},${y - 28 * s} l${4 * s},${-8 * s}`, PAL.brownD, 4 * s),
    egg: (x, y, s = 1) => k.E(x, y, 30 * s, 22 * s, PAL.white) + k.C(x + 2 * s, y, 11 * s, PAL.gold),
    cheese: (x, y, s = 1) => k.P(`M${x - 30 * s},${y} L${x + 30 * s},${y} L${x + 30 * s},${y - 22 * s} L${x - 30 * s},${y - 34 * s}Z`, "#f4d35e") + k.D(`<circle cx="${x - 10 * s}" cy="${y - 14 * s}" r="${4 * s}" fill="#e0b83f"/><circle cx="${x + 12 * s}" cy="${y - 10 * s}" r="${3 * s}" fill="#e0b83f"/>`),
    water: (x, y, s = 1) => k.P(`M${x - 14 * s},${y - 60 * s} h${28 * s} l${-4 * s},${60 * s} h${-20 * s}Z`, "#cfe8f5") + k.R(x - 12 * s, y - 40 * s, 24 * s, 38 * s, PAL.blueL, 2),
    carrot: (x, y, s = 1) => k.P(`M${x - 8 * s},${y - 40 * s} h${16 * s} l${-8 * s},${50 * s}Z`, PAL.orange) + k.E(x - 5 * s, y - 46 * s, 4 * s, 10 * s, PAL.leaf, -20) + k.E(x + 5 * s, y - 46 * s, 4 * s, 10 * s, PAL.leaf, 20),
  };
  return k;
}

export const defs = (p) => `<defs><filter id="${p}pf" filterUnits="userSpaceOnUse" x="-60" y="-60" width="420" height="420"><feDropShadow dx="0" dy="${STYLE.shadow.dy}" stdDeviation="${STYLE.shadow.blur}" flood-opacity="${STYLE.shadow.opacity}"/></filter><filter id="${p}st"><feDropShadow dx="0" dy="${STYLE.sticker.dy}" stdDeviation="${STYLE.sticker.blur}" flood-opacity="${STYLE.sticker.opacity}"/></filter></defs>`;

// A scene is a function (k) => ({ bg, subj }). bg: the setting. subj: what the sticker keeps.
export function renderScene(fn, id) {
  const k = makeKit(id), s = fn(k);
  return `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">${defs(id)}${s.bg || ""}${s.subj}</svg>`;
}
export function renderSticker(fn, id) {
  const sil = fn(makeKit(id, "sil")).subj, art = fn(makeKit(id)).subj;
  return `<svg viewBox="-24 -24 348 348" xmlns="http://www.w3.org/2000/svg">${defs(id)}<g filter="url(#${id}st)">${sil}</g>${art}</svg>`;
}
