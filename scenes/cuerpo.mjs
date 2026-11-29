// Scenes for the "cuerpo" group. Helpers first (people, big faces, highlights, props), then one function per sentence.
// Body parts are framed close: face parts on a big face, and the part is marked with a soft glow and an arrow.
// Every colour comes from the kit's PAL; sizes and looks are in the constants below so they can be retuned in one place.

const FLOOR = 236;
const ENDS = { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [6, 112], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70, 1], head: [14, 140] };
const MARK = { glow: "gold", glowOpacity: 0.28, ring: 4.5, arrow: "red2", arrowW: 6 };

// ---------- the cast ----------
const cast = (P) => {
  const H = P.hair;
  return {
    man: { hair: "short", hc: H.brown, top: P.blue, bottom: P.dark, skin: P.skin[1] },
    woman: { hair: "long", hc: H.brown, top: P.red, bottom: P.navy, skin: P.skin[1] },
    boy: { age: "kid", hair: "short", hc: H.black, top: P.teal, bottom: P.blue, skin: P.skin[2] },
    girl: { age: "kid", hair: "pony", hc: H.brown, top: P.pink, bottom: P.purple, skin: P.skin[0] },
    gpa: { hair: "bald", hc: H.white, glasses: true, must: true, top: P.tan, bottom: P.grayD, skin: P.skin[0] },
    gma: { hair: "bun", hc: H.gray, glasses: true, top: P.lilac, dress: true, bottom: P.purple, skin: P.skin[0] },
    doc: { hair: "short", hc: H.black, top: P.white, bottom: P.blue2, skin: P.skin[3], glasses: true },
  };
};

// ---------- people with free arms ----------
const unit = (o) => (o.s || 1) * (o.age === "kid" ? .8 : 1);
const headOf = (o) => { const u = unit(o); return { x: o.x, y: o.y - 124 * u, r: (o.age === "kid" ? 25 : 22) * u, u }; };
const handOf = (o, i, a) => { const u = unit(o), sg = i ? 1 : -1; if (typeof a !== "string") return { x: a.x, y: a.y }; const [ex, ey] = ENDS[a] || ENDS.down; return { x: o.x + sg * (a === "mouth" || a === "head" ? -ex : ex) * u, y: o.y - ey * u }; };
const armPath = (o, i, a) => {
  const u = unit(o), sg = i ? 1 : -1, sx = o.x + sg * 21 * u, sy = o.y - 92 * u, h = handOf(o, i, a);
  let mid = "L";
  if (typeof a === "string") { const b = (ENDS[a] || ENDS.down)[2]; mid = a === "mouth" ? `Q${o.x + sg * 38 * u},${o.y - 74 * u} ` : b ? `L${o.x + sg * 40 * u},${o.y - 78 * u} ` : "L"; }
  else if (a.ex != null) mid = `Q${a.ex},${a.ey} `;
  if (mid === "L" && Math.abs(h.y - sy) < 6) mid = `Q${(sx + h.x) / 2},${(sy + h.y) / 2 + 6} `;
  return `M${sx},${sy} ${mid}${h.x},${h.y}`;
};
// arm: a kit pose name, "none", or a hand point {x, y[, ex, ey]} (ex/ey = elbow control point)
function arm(k, o, i, a) {
  if (a === "none") return "";
  const u = unit(o), h = handOf(o, i, a);
  return k.L(armPath(o, i, a), o.top || k.PAL.blue, 11 * u) + k.C(h.x, h.y, 6 * u, o.skin || k.PAL.skin[0]);
}
// a person: pre (behind), kit body and head, mid (held against body), arms, post (in front)
function fig(k, base, o = {}) {
  const p = { ...base, ...o }, arms = p.arms || ["down", "down"];
  let pre = p.pre || "", strands = "";
  // long hair: two locks framing the face (the kit's long hair reads as a beard under the chin)
  if (p.hair === "long") { const h = headOf(p), len = p.longer || 2.2; p.hair = "short"; pre += k.C(h.x, h.y - h.r * .1, h.r * 1.08, p.hc); strands = [h.x - h.r * 1.2, h.x + h.r * .76].map(sx => k.R(sx, h.y - h.r * .2, h.r * .44, h.r * len, p.hc, h.r * .22)).join(""); }
  if (p.glowArms) pre += arms.map((a, i) => a === "none" ? "" : glowPath(k, armPath(p, i, a), 11 * unit(p))).join("");
  return pre + k.person({ ...p, arms: [] }) + strands + (p.mid || "") + arms.map((a, i) => arm(k, p, i, a)).join("") + (p.post || "");
}
const tilt = (k, deg, x, y, s) => k.g(`rotate(${deg} ${x} ${y})`, s);
const skinD = (P, skin) => P.skin[Math.min(P.skin.indexOf(skin) + 1, 4)] || P.skin[2];

// ---------- highlights: soft glow ring and an arrow (details only, never in the sticker border) ----------
const glow = (k, x, y, rx, ry = rx, rot = 0) => { const c = k.PAL[MARK.glow]; return k.D(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${c}" opacity="${MARK.glowOpacity}"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${c}" stroke-width="${MARK.ring}"/>`); };
const ring = (k, x, y, rx, ry = rx) => k.D(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${k.PAL[MARK.glow]}" stroke-width="${MARK.ring}"/>`);
const glowPath = (k, d, w) => k.D(`<path d="${d}" fill="none" stroke="${k.PAL[MARK.glow]}" stroke-width="${w + 16}" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`);
const arrow = (k, x1, y1, x2, y2, c) => {
  c = c || k.PAL[MARK.arrow];
  const a = Math.atan2(y2 - y1, x2 - x1), L = 16, Wd = 10, bx = x2 - Math.cos(a) * L, by = y2 - Math.sin(a) * L, px = -Math.sin(a) * Wd, py = Math.cos(a) * Wd;
  const head = `M${x2},${y2} L${bx + px},${by + py} L${bx - px},${by - py}Z`, shaft = `M${x1},${y1} L${bx},${by}`;
  return k.D(`<path d="${shaft}" stroke="${k.PAL.paper}" stroke-width="${MARK.arrowW + 5}" stroke-linecap="round"/><path d="${head}" fill="${k.PAL.paper}" stroke="${k.PAL.paper}" stroke-width="5" stroke-linejoin="round"/><path d="${shaft}" stroke="${c}" stroke-width="${MARK.arrowW}" stroke-linecap="round"/><path d="${head}" fill="${c}"/>`);
};

// ---------- a big face (bust) for face parts ----------
function bigFace(k, o) {
  const P = k.PAL, { x = 150, y = 128, r = 70, skin = P.skin[0], hair = "short", hc = P.hair.brown, eye = P.brownD, top = P.teal, ears = 1, mouth = "smile",
    beard = false, must = false, glasses = false, hat = null, eyes = "open", nose = null, body = true, brows = true, cheeks = true, round = false } = o;
  const hw = round ? .98 : .88;
  let g = "";
  if (body) g += k.R(x - r * 1.45, y + r * .95, r * 2.9, 320, top, r * .55) + k.R(x - r * .27, y + r * .6, r * .54, r * .55, skin, 6) + k.D(`<path d="M${x - r * .3},${y + r * .97} q${r * .3},${r * .35} ${r * .6},0" fill="none" stroke="#0002" stroke-width="${r * .05}"/>`);
  if (hair === "long") g += k.R(x - r * 1.05, y - r * .55, r * 2.1, r * 2.15, hc, r * .45);
  if (hair === "pony") g += k.E(x + r * 1.02, y + r * .15, r * .26, r * .62, hc, 20);
  if (hair === "bun") g += k.C(x, y - r * 1.02, r * .36, hc);
  const er = r * .17 * ears;
  g += [-1, 1].map(sg => k.E(x + sg * (r * (hw - .02) + er * .35), y + r * .08, er, er * 1.55, skin) + k.D(`<ellipse cx="${x + sg * (r * (hw - .02) + er * .4)}" cy="${y + r * .08}" rx="${er * .5}" ry="${er}" fill="#0000001a"/>`)).join("");
  g += k.E(x, y, r * hw, r, skin);
  if (["short", "long", "pony", "bun"].includes(hair)) g += k.P(`M${x - r * .88},${y - r * .02} C${x - r * .95},${y - r * 1.28} ${x + r * .95},${y - r * 1.28} ${x + r * .88},${y - r * .02} Q${x + r * .55},${y - r * .7} ${x - r * .1},${y - r * .62} Q${x - r * .6},${y - r * .55} ${x - r * .88},${y - r * .02}Z`, hc);
  if (hair === "bald") g += k.E(x - r * .82, y - r * .08, r * .16, r * .32, hc) + k.E(x + r * .82, y - r * .08, r * .16, r * .32, hc);
  if (hair === "baby") g += k.line(`M${x - r * .05},${y - r * .98} q${r * .2},${-r * .2} ${r * .12},${-r * .02} q${-r * .06},${r * .1} ${-r * .14},${r * .02}`, hc, r * .06);
  if (beard) g += k.P(`M${x - r * .86},${y + r * .1} Q${x - r * .9},${y + r * 1.5} ${x},${y + r * 1.55} Q${x + r * .9},${y + r * 1.5} ${x + r * .86},${y + r * .1} Q${x + r * .6},${y + r * .5} ${x + r * .3},${y + r * .45} Q${x},${y + r * .78} ${x - r * .3},${y + r * .45} Q${x - r * .6},${y + r * .5} ${x - r * .86},${y + r * .1}Z`, typeof beard === "string" ? beard : hc);
  if (hat === "beanie") g += k.P(`M${x - r * .92},${y - r * .25} C${x - r * .95},${y - r * 1.35} ${x + r * .95},${y - r * 1.35} ${x + r * .92},${y - r * .25}Z`, P.red2) + k.R(x - r * .96, y - r * .42, r * 1.92, r * .26, P.paper, r * .1) + k.C(x, y - r * 1.12, r * .16, P.paper);
  const ex = r * .34, ey = y + r * .02, ink = P.ink, lw = Math.max(2, r * .05);
  if (eyes === "closed") g += k.line(`M${x - ex - r * .12},${ey} q${r * .12},${r * .1} ${r * .24},0 M${x + ex - r * .12},${ey} q${r * .12},${r * .1} ${r * .24},0`, ink, lw);
  else if (eyes === "squint") g += k.line(`M${x - ex - r * .13},${ey} h${r * .26} M${x + ex - r * .13},${ey} h${r * .26}`, ink, lw);
  else g += k.D([-1, 1].map(sg => `<ellipse cx="${x + sg * ex}" cy="${ey}" rx="${r * .15}" ry="${r * .12}" fill="#fff"/><circle cx="${x + sg * ex}" cy="${ey}" r="${r * .095}" fill="${eye}"/><circle cx="${x + sg * ex}" cy="${ey}" r="${r * .048}" fill="${ink}"/><circle cx="${x + sg * ex + r * .03}" cy="${ey - r * .03}" r="${r * .022}" fill="#fff"/>`).join(""));
  if (brows) g += k.line(`M${x - ex - r * .14},${ey - r * .2} q${r * .14},${-r * .09} ${r * .28},0 M${x + ex - r * .14},${ey - r * .2} q${r * .14},${-r * .09} ${r * .28},0`, hair === "bald" || hair === "baby" ? P.hair.brown : hc, lw * 1.1);
  if (glasses) g += k.line(`M${x - ex - r * .2},${ey} a${r * .2},${r * .2} 0 1 0 ${r * .4},0 a${r * .2},${r * .2} 0 1 0 ${-r * .4},0 M${x + ex - r * .2},${ey} a${r * .2},${r * .2} 0 1 0 ${r * .4},0 a${r * .2},${r * .2} 0 1 0 ${-r * .4},0 M${x - ex + r * .2},${ey} H${x + ex - r * .2}`, ink, lw * .8);
  g += nose ? k.C(x, y + r * .3, r * .13, nose) : k.E(x, y + r * .3, r * .11, r * .085, skinD(P, skin));
  if (cheeks) g += k.D(`<circle cx="${x - r * .55}" cy="${y + r * .38}" r="${r * .12}" fill="${P.pink}" opacity=".35"/><circle cx="${x + r * .55}" cy="${y + r * .38}" r="${r * .12}" fill="${P.pink}" opacity=".35"/>`);
  if (must) g += k.P(`M${x - r * .36},${y + r * .5} q${r * .18},${-r * .16} ${r * .36},${-r * .04} q${r * .18},${-r * .12} ${r * .36},${r * .04} q${-r * .18},${r * .12} ${-r * .36},0 q${-r * .18},${r * .12} ${-r * .36},0Z`, typeof must === "string" ? must : hc);
  const my = y + r * .58;
  if (mouth === "smile") g += k.line(`M${x - r * .2},${my} q${r * .2},${r * .16} ${r * .4},0`, ink, lw);
  else if (mouth === "open") g += k.E(x, my + r * .06, r * .16, r * .2, P.redD) + k.D(`<ellipse cx="${x}" cy="${my + r * .17}" rx="${r * .1}" ry="${r * .06}" fill="${P.pink}"/>`);
  else if (mouth === "o") g += k.E(x, my + r * .04, r * .08, r * .1, P.redD);
  else if (mouth === "teeth" || mouth === "gap") {
    g += k.P(`M${x - r * .3},${my - r * .04} Q${x},${my + r * .02} ${x + r * .3},${my - r * .04} Q${x + r * .28},${my + r * .34} ${x},${my + r * .34} Q${x - r * .28},${my + r * .34} ${x - r * .3},${my - r * .04}Z`, P.redD);
    const n = 6, tw = r * .52 / n;
    g += k.D([...Array(n)].map((_, i) => (mouth === "gap" && i === 2) ? "" : `<rect x="${x - r * .26 + i * tw + .8}" y="${my - r * .01}" width="${tw - 1.6}" height="${r * .11}" rx="${tw * .25}" fill="#fff"/>`).join(""));
    if (mouth === "teeth") g += k.D([...Array(n - 2)].map((_, i) => `<rect x="${x - r * .17 + i * tw + .8}" y="${my + r * .21}" width="${tw - 1.6}" height="${r * .09}" rx="${tw * .25}" fill="#fff"/>`).join(""));
    else g += k.D(`<ellipse cx="${x}" cy="${my + r * .22}" rx="${r * .13}" ry="${r * .06}" fill="${P.pink}"/>`);
  }
  else if (mouth === "tongue") g += k.E(x, my + r * .03, r * .17, r * .1, P.redD) + k.P(`M${x - r * .12},${my + r * .04} h${r * .24} v${r * .16} q0,${r * .14} ${-r * .12},${r * .14} q${-r * .12},0 ${-r * .12},${-r * .14}Z`, P.pink) + k.line(`M${x},${my + r * .08} v${r * .14}`, P.red, lw * .6);
  return g;
}

// ---------- props ----------
const heart = (k, x, y, s = 1, c) => k.P(`M${x},${y + 9 * s} C${x - 16 * s},${y - 1 * s} ${x - 11 * s},${y - 17 * s} ${x},${y - 8 * s} C${x + 11 * s},${y - 17 * s} ${x + 16 * s},${y - 1 * s} ${x},${y + 9 * s}Z`, c || k.PAL.red2);
const sparkle = (k, x, y, s = 1, c) => k.line(`M${x},${y - 9 * s} V${y + 9 * s} M${x - 9 * s},${y} H${x + 9 * s} M${x - 5 * s},${y - 5 * s} l${10 * s},${10 * s} M${x + 5 * s},${y - 5 * s} l${-10 * s},${10 * s}`, c || k.PAL.gold, 2.4 * s);
const note = (k, x, y, c) => k.E(x, y, 6, 4.5, c || k.PAL.navy, -20) + k.L(`M${x + 5},${y - 1} V${y - 20} l9,5`, c || k.PAL.navy, 2.6);
const drops = (k, pts, c) => k.D(pts.map(([x, y, s = 1]) => `<path d="M${x},${y - 7 * s} q${5 * s},${7 * s} 0,${11 * s} q${-5 * s},${-4 * s} 0,${-11 * s}Z" fill="${c || k.PAL.blue2}"/>`).join(""));
const snow = (k, pts) => k.D(pts.map(([x, y, r = 3]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join(""));
const waves = (k, x, y, n = 3, dir = 1, c) => k.line([...Array(n)].map((_, i) => { const R = 10 + i * 9; return `M${x + dir * R * .5},${y - R * .87} A${R},${R} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * R * .5},${y + R * .87}`; }).join(" "), c || k.PAL.navy, 3);
const scent = (k, x, y, c) => k.line(`M${x},${y} q8,-8 0,-16 q-8,-8 0,-16 M${x + 12},${y + 2} q8,-8 0,-16 q-8,-8 0,-16`, c || k.PAL.lilac, 3);
const pain = (k, x, y, c) => k.line(`M${x - 14},${y - 14} l-8,-8 M${x + 14},${y - 14} l8,-8 M${x + 18},${y + 4} l10,2 M${x - 18},${y + 4} l-10,2`, c || k.PAL.red2, 3.4);
const hatBrim = (k, x, y, w = 70, c, band) => k.E(x, y, w / 2, w * .1, c || k.PAL.yellow) + k.P(`M${x - w * .3},${y - 2} Q${x - w * .3},${y - w * .45} ${x},${y - w * .46} Q${x + w * .3},${y - w * .45} ${x + w * .3},${y - 2}Z`, c || k.PAL.yellow) + k.R(x - w * .3, y - w * .14, w * .6, w * .1, band || k.PAL.red2, 2);
const mirror = (k, x, y, w = 70, h = 90) => k.R(x, y, w, h, k.PAL.woodL, w * .2) + k.R(x + 6, y + 6, w - 12, h - 12, k.PAL.blueL, w * .16) + k.D(`<path d="M${x + 16},${y + 24} l14,-12 M${x + 16},${y + 40} l26,-24" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/>`);
const sink = (k, x, y, w = 110, water = true) => k.R(x - w / 2, y, w, 18, k.PAL.white, 8) + k.R(x - w * .3, y + 18, w * .6, 46, k.PAL.grayL, 4) + k.R(x - 6, y - 34, 12, 34, k.PAL.gray, 3) + k.R(x - 6, y - 38, 34, 10, k.PAL.gray, 4) + k.C(x - 14, y - 20, 6, k.PAL.blue2) + (water ? k.D(`<path d="M${x + 22},${y - 28} q3,16 -1,30" stroke="${k.PAL.blue2}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/>`) : "");
const toothbrush = (k, x, y, rot = 0, c) => tilt(k, rot, x, y, k.R(x - 4, y - 4, 52, 8, c || k.PAL.teal, 4) + k.R(x - 16, y - 7, 16, 10, k.PAL.white, 2) + k.D(`<path d="M${x - 14},${y - 7} v-6 M${x - 9},${y - 7} v-6 M${x - 4},${y - 7} v-6" stroke="${k.PAL.blueL}" stroke-width="3"/>`));
const hairbrush = (k, x, y, rot = 0) => tilt(k, rot, x, y, k.R(x, y - 5, 46, 10, k.PAL.purple, 5) + k.E(x - 12, y, 18, 13, k.PAL.purple) + k.D(`<ellipse cx="${x - 12}" cy="${y}" rx="13" ry="9" fill="${k.PAL.lilac}"/>` + [-6, 0, 6].map(d => `<circle cx="${x - 18}" cy="${y + d}" r="1.6" fill="${k.PAL.ink}"/><circle cx="${x - 10}" cy="${y + d}" r="1.6" fill="${k.PAL.ink}"/>`).join("")));
const bunny = (k, x, base, s = 1, c) => { c = c || k.PAL.white; return k.E(x - 16 * s, base - 128 * s, 11 * s, 40 * s, c, -10) + k.E(x + 16 * s, base - 128 * s, 11 * s, 40 * s, c, 10) + k.D(`<ellipse cx="${x - 16 * s}" cy="${base - 126 * s}" rx="${5 * s}" ry="${30 * s}" transform="rotate(-10 ${x - 16 * s} ${base - 126 * s})" fill="${k.PAL.rose}"/><ellipse cx="${x + 16 * s}" cy="${base - 126 * s}" rx="${5 * s}" ry="${30 * s}" transform="rotate(10 ${x + 16 * s} ${base - 126 * s})" fill="${k.PAL.rose}"/>`) + k.C(x + 30 * s, base - 20 * s, 10 * s, c) + k.E(x, base - 34 * s, 34 * s, 34 * s, c) + k.C(x, base - 76 * s, 26 * s, c) + k.E(x - 18 * s, base - 4 * s, 13 * s, 6 * s, c) + k.E(x + 18 * s, base - 4 * s, 13 * s, 6 * s, c) + k.D(`<circle cx="${x - 10 * s}" cy="${base - 80 * s}" r="${3.4 * s}" fill="${k.PAL.ink}"/><circle cx="${x + 10 * s}" cy="${base - 80 * s}" r="${3.4 * s}" fill="${k.PAL.ink}"/><path d="M${x - 4 * s},${base - 70 * s} h${8 * s} l${-4 * s},${4 * s}Z" fill="${k.PAL.pink}"/><path d="M${x},${base - 66 * s} v${5 * s} M${x - 6 * s},${base - 70 * s} l${-14 * s},${-3 * s} M${x + 6 * s},${base - 70 * s} l${14 * s},${-3 * s}" stroke="${k.PAL.grayD}" stroke-width="1.2"/>`); };
const giraffe = (k, x, base, s = 1) => {
  const c = k.PAL.gold, sp = k.PAL.orange;
  let g = [-30, -14, 20, 36].map(d => k.R(x + d * s, base - 70 * s, 9 * s, 70 * s, c, 3) + k.R(x + d * s, base - 6 * s, 9 * s, 6 * s, k.PAL.brownD, 2)).join("");
  g += k.E(x, base - 82 * s, 50 * s, 26 * s, c) + k.L(`M${x - 48 * s},${base - 86 * s} q-12,10 -10,26`, c, 4 * s);
  g += k.P(`M${x + 18 * s},${base - 98 * s} L${x + 34 * s},${base - 230 * s} L${x + 50 * s},${base - 228 * s} L${x + 46 * s},${base - 90 * s}Z`, c);
  g += k.E(x + 54 * s, base - 236 * s, 24 * s, 14 * s, c, 15) + k.E(x + 72 * s, base - 230 * s, 10 * s, 8 * s, k.PAL.tan, 15);
  g += k.R(x + 38 * s, base - 262 * s, 4 * s, 16 * s, c, 2) + k.R(x + 50 * s, base - 262 * s, 4 * s, 16 * s, c, 2) + k.C(x + 40 * s, base - 263 * s, 4 * s, k.PAL.brownD) + k.C(x + 52 * s, base - 263 * s, 4 * s, k.PAL.brownD) + k.E(x + 30 * s, base - 244 * s, 8 * s, 4 * s, c, -30);
  g += k.D([[-24, -86, 8], [-2, -76, 7], [20, -88, 6], [-10, -94, 5], [34, -128, 5], [38, -160, 5], [40, -195, 4.5], [30, -110, 4], [44, -144, 4], [36, -178, 4]].map(([dx, dy, r]) => `<circle cx="${x + dx * s}" cy="${base + dy * s}" r="${r * s}" fill="${sp}"/>`).join("") + `<circle cx="${x + 56 * s}" cy="${base - 240 * s}" r="${2.8 * s}" fill="${k.PAL.ink}"/>`)
    + k.L(`M${x + 34 * s},${base - 226 * s} L${x + 18 * s},${base - 100 * s}`, k.PAL.brownD, 3 * s);
  return g;
};
const scarf = (k, x, y, w, c, c2) => k.R(x - w / 2, y - 7, w, 16, c, 7) + k.R(x + w * .12, y + 2, 14, 46, c, 4) + k.D(`<path d="M${x - w / 2 + 6},${y + 1} h${w - 12} M${x + w * .12 + 2},${y + 18} h10 M${x + w * .12 + 2},${y + 30} h10" stroke="${c2 || k.PAL.paper}" stroke-width="3"/><path d="M${x + w * .12 + 2},${y + 48} v6 M${x + w * .12 + 7},${y + 48} v6 M${x + w * .12 + 12},${y + 48} v6" stroke="${c}" stroke-width="2"/>`);
const bag = (k, x, y, c) => k.R(x - 20, y - 26, 40, 30, c || k.PAL.brown, 6) + k.R(x - 20, y - 26, 40, 11, k.PAL.brownD, 5) + k.C(x, y - 15, 3, k.PAL.gold);
const stove = (k, x, y, hot = false) => k.R(x - 42, y - 92, 84, 92, k.PAL.grayL, 4) + k.R(x - 46, y - 98, 92, 8, k.PAL.dark, 2) + k.R(x - 32, y - 66, 64, 50, k.PAL.grayD, 4) + k.D(`<rect x="${x - 24}" y="${y - 58}" width="48" height="30" rx="3" fill="${hot ? k.PAL.orange : "#0003"}" opacity="${hot ? .8 : 1}"/>` + [-24, -8, 8, 24].map(d => `<circle cx="${x + d}" cy="${y - 80}" r="4" fill="${k.PAL.dark}"/>`).join("")) + k.R(x - 20, y - 70, 40, 4, k.PAL.dark, 2);
const heat = (k, x, y) => k.line(`M${x - 16},${y} q-6,-8 0,-16 q6,-8 0,-16 M${x},${y - 4} q-6,-8 0,-16 q6,-8 0,-16 M${x + 16},${y} q-6,-8 0,-16 q6,-8 0,-16`, k.PAL.red, 3);
const flowers = (k, x, y, s = 1) => k.L(`M${x},${y} L${x - 14 * s},${y - 38 * s} M${x},${y} L${x},${y - 46 * s} M${x},${y} L${x + 14 * s},${y - 38 * s}`, k.PAL.leafD, 3 * s)
  + [[-14, -40, k.PAL.red2], [0, -48, k.PAL.gold], [14, -40, k.PAL.rose]].map(([dx, dy, c]) => [0, 72, 144, 216, 288].map(a => k.C(x + dx * s + Math.cos(a * Math.PI / 180) * 6 * s, y + dy * s + Math.sin(a * Math.PI / 180) * 6 * s, 5 * s, c)).join("") + k.C(x + dx * s, y + dy * s, 4 * s, k.PAL.orange)).join("");
const flowerBed = (k, x0, x1, y) => [...Array(Math.floor((x1 - x0) / 34) + 1)].map((_, i) => flowers(k, x0 + i * 34, y, .7)).join("");
const bench = (k, x, y, w = 90) => k.R(x, y - 40, w, 8, k.PAL.woodL, 3) + k.R(x, y - 26, w, 8, k.PAL.woodL, 3) + k.R(x + 8, y - 18, 6, 18, k.PAL.dark, 2) + k.R(x + w - 14, y - 18, 6, 18, k.PAL.dark, 2);
const barbell = (k, x, y, w = 150) => k.R(x - w / 2, y - 4, w, 8, k.PAL.grayD, 3) + [-1, 1].map(sg => k.R(x + sg * w / 2 - (sg > 0 ? 16 : 0) - (sg > 0 ? 0 : 0), y - 28, 16, 56, k.PAL.dark, 4) + k.R(x + sg * (w / 2 - 22) - 6, y - 20, 12, 40, k.PAL.red2, 3)).join("");
const cane = (k, x, y, h = 84) => k.L(`M${x},${y} V${y - h} q0,-12 12,-12 q8,0 8,8`, k.PAL.wood, 5);
const pot = (k, x, y, w = 40, c) => k.P(`M${x - w / 2},${y - w * .8} h${w} l${-w * .14},${w * .8} h${-w * .72}Z`, c || k.PAL.red) + k.R(x - w / 2 - 3, y - w * .9, w + 6, w * .16, c || k.PAL.red, 3);
const plantUp = (k, x, y, h = 60, w = 40) => pot(k, x, y, w) + k.R(x - 2.5, y - w * .8 - h, 5, h, k.PAL.leafD, 2) + [[-1, .3], [1, .5], [-1, .7], [1, .9]].filter(([, f]) => f * h > 12).map(([sg, f]) => k.E(x + sg * 12, y - w * .8 - h * f, 12, 6, k.PAL.leaf, sg * -25)).join("") + k.E(x, y - w * .8 - h - 6, 7, 11, k.PAL.leaf);
const glasses = (k, x, y, s = 1) => k.L(`M${x - 18 * s},${y} a${8 * s},${8 * s} 0 1 0 ${16 * s},0 a${8 * s},${8 * s} 0 1 0 ${-16 * s},0 M${x + 2 * s},${y} a${8 * s},${8 * s} 0 1 0 ${16 * s},0 a${8 * s},${8 * s} 0 1 0 ${-16 * s},0 M${x - 2 * s},${y} h${4 * s} M${x - 18 * s},${y} l${-8 * s},${-4 * s} M${x + 18 * s},${y} l${8 * s},${-4 * s}`, k.PAL.ink, 2.6 * s);
const speaker = (k, x, y) => k.R(x - 22, y - 70, 44, 70, k.PAL.dark, 5) + k.C(x, y - 22, 14, k.PAL.grayD) + k.C(x, y - 52, 8, k.PAL.grayD) + k.D(`<circle cx="${x}" cy="${y - 22}" r="6" fill="${k.PAL.dark}"/>`);
const shelf = (k, x, y, w) => k.R(x, y, w, 8, k.PAL.wood, 2) + k.P(`M${x + 8},${y + 8} v14 l14,-14Z M${x + w - 8},${y + 8} v14 l-14,-14Z`, k.PAL.wood);
const books = (k, x, y, list) => { let cx = x; return list.map(([w, h, c]) => { const s = k.book(cx, y, w, h, c); cx += w + 2; return s; }).join(""); };
const hoop = (k, x, y) => k.R(x - 4, y, 8, 236 - y, k.PAL.grayD, 2) + k.R(x - 4, y - 8, 70, 8, k.PAL.grayD, 2) + k.R(x + 40, y - 70, 70, 54, k.PAL.white, 3) + k.D(`<rect x="${x + 62}" y="${y - 52}" width="26" height="22" fill="none" stroke="${k.PAL.red2}" stroke-width="3"/>`) + k.R(x + 54, y - 18, 42, 5, k.PAL.orange, 2) + k.D(`<path d="M${x + 56},${y - 13} l6,24 l8,-24 l8,24 l8,-24 l8,24 l4,-24" stroke="#fff" stroke-width="1.6" fill="none"/>`);
const bball = (k, x, y, r = 15) => k.C(x, y, r, k.PAL.orange) + k.D(`<path d="M${x - r},${y} h${2 * r} M${x},${y - r} v${2 * r} M${x - r * .7},${y - r * .7} q${r * .5},${r * .7} 0,${r * 1.4} M${x + r * .7},${y - r * .7} q${-r * .5},${r * .7} 0,${r * 1.4}" stroke="${k.PAL.brownD}" stroke-width="1.6" fill="none"/>`);
const umbrellaFlip = (k, x, y) => k.L(`M${x},${y} V${y - 70}`, k.PAL.dark, 4) + k.P(`M${x - 40},${y - 110} Q${x},${y - 60} ${x + 40},${y - 110} L${x + 6},${y - 70} h-12Z`, k.PAL.red2);
const windLines = (k, pts) => k.line(pts.map(([x, y, w]) => `M${x},${y} h${w} q14,0 14,-10 q0,-8 -8,-8`).join(" "), k.PAL.white, 3.5);
const cat = (k, x, y, s = 1, c, sleep = true) => { c = c || k.PAL.orange; return k.E(x, y, 34 * s, 18 * s, c) + k.L(`M${x + 30 * s},${y + 6 * s} q${16 * s},${8 * s} ${-4 * s},${14 * s} q${-26 * s},${4 * s} ${-44 * s},${-4 * s}`, c, 7 * s) + k.C(x - 30 * s, y - 6 * s, 16 * s, c) + k.P(`M${x - 42 * s},${y - 14 * s} l${-2 * s},${-18 * s} l${12 * s},${8 * s}Z M${x - 22 * s},${y - 16 * s} l${4 * s},${-17 * s} l${-14 * s},${6 * s}Z`, c) + k.D(sleep ? `<path d="M${x - 38 * s},${y - 6 * s} q3,3 6,0 M${x - 28 * s},${y - 6 * s} q3,3 6,0" stroke="${k.PAL.ink}" stroke-width="1.8" fill="none"/>` : ""); };
const zzz = (k, x, y, c) => [[0, 0, 7], [11, -14, 10], [25, -32, 12]].map(([dx, dy, z]) => k.line(`M${x + dx},${y + dy} h${z} l${-z},${z} h${z}`, c || k.PAL.blue, 2.6)).join("");
const bigHand = (k, x, y, s = 1, skin, spread = true, n = 5) => {
  let g = k.R(x - 30 * s, y + 20 * s, 60 * s, 80 * s, k.PAL.blue2, 8) + k.R(x - 34 * s, y + 18 * s, 68 * s, 14 * s, k.PAL.blue, 6);
  g += k.R(x - 32 * s, y - 34 * s, 64 * s, 60 * s, skin, 22 * s);
  const fingers = [[-24, -60, -14, 13], [-8, -72, -4, 13], [8, -70, 4, 13], [23, -58, 13, 12]];
  fingers.slice(0, Math.max(0, n - 1)).forEach(([dx, dy, rot, w]) => { g += k.g(`rotate(${spread ? rot : 0} ${x + dx * s} ${y - 20 * s})`, k.R(x + dx * s - w * s / 2, y + dy * s, w * s, 50 * s, skin, w * s / 2)); });
  if (n >= 1) g += k.g(`rotate(${spread ? -50 : -35} ${x - 30 * s} ${y + 6 * s})`, k.R(x - 30 * s - 7 * s, y - 34 * s, 14 * s, 42 * s, skin, 7 * s));
  return g;
};
const tooth = (k, x, y, s = 1) => k.P(`M${x - 8 * s},${y - 10 * s} q${8 * s},${-6 * s} ${16 * s},0 q${2 * s},${10 * s} ${-2 * s},${14 * s} l${-2 * s},${8 * s} l${-3 * s},${-6 * s} l${-3 * s},${6 * s} l${-2 * s},${-8 * s} q${-4 * s},${-4 * s} ${-4 * s},${-14 * s}Z`, k.PAL.white);
const stethoscope = (k, x1, y1, x2, y2) => k.L(`M${x1 - 10},${y1} q-4,30 14,40 q20,8 ${x2 - x1 - 4},${y2 - y1 - 40}`, k.PAL.dark, 3.5) + k.L(`M${x1 + 10},${y1} q4,20 -4,40`, k.PAL.dark, 3.5) + k.C(x2, y2, 8, k.PAL.grayL) + k.D(`<circle cx="${x2}" cy="${y2}" r="4" fill="${k.PAL.gray}"/>`);
const beat = (k, x, y, w = 70, c) => k.line(`M${x},${y} h${w * .3} l${w * .08},${-14} l${w * .1},${26} l${w * .08},${-20} l${w * .06},${8} h${w * .38}`, c || k.PAL.red2, 3);
const towel = (k, x, y, w, h, c) => k.R(x, y, w, h, c || k.PAL.teal, 8) + k.D([...Array(Math.floor(h / 14))].map((_, i) => `<path d="M${x + 4},${y + 10 + i * 14} h${w - 8}" stroke="#fff" stroke-width="1.6" opacity=".35"/>`).join("") + `<rect x="${x}" y="${y + h - 12}" width="${w}" height="6" fill="#fff" opacity=".5"/>`);
const hammer = (k, x, y, rot = 0) => tilt(k, rot, x, y, k.R(x - 4, y, 8, 54, k.PAL.woodL, 3) + k.R(x - 18, y - 10, 36, 14, k.PAL.grayD, 3) + k.P(`M${x + 18},${y - 10} q10,2 10,10 l-10,-2Z`, k.PAL.grayD));
const busBg = (k) => `<rect width="300" height="300" fill="${k.PAL.grayL}"/>` + [10, 110, 210].map(x => k.window(x, 40, 80, 70, k.PAL.sky)).join("") + k.flat(`<rect x="0" y="22" width="300" height="8" fill="${k.PAL.gray}"/>`) + `<rect y="236" width="300" height="64" fill="${k.PAL.grayD}"/>` + [60, 240].map(x => `<rect x="${x - 3}" y="22" width="6" height="214" fill="${k.PAL.gold}"/>`).join("") + [100, 150, 200].map(x => `<path d="M${x},30 v18" stroke="${k.PAL.dark}" stroke-width="2"/><circle cx="${x}" cy="54" r="7" fill="none" stroke="${k.PAL.dark}" stroke-width="3"/>`).join("") + `<rect x="0" y="150" width="300" height="10" fill="${k.PAL.yellow}"/>`;
const dog2 = (k, x, base, s = 1, o = {}) => {
  const P = k.PAL, col = o.col || P.brown, ear = o.ear || P.brownD;
  let g = k.L(o.tail || `M${x + 38 * s},${base - 26 * s} C${x + 64 * s},${base - 36 * s} ${x + 70 * s},${base - 56 * s} ${x + 60 * s},${base - 66 * s}`, col, 9 * s);
  g += k.P(`M${x - 44 * s},${base} C${x - 52 * s},${base - 36 * s} ${x - 36 * s},${base - 68 * s} ${x},${base - 72 * s} C${x + 36 * s},${base - 76 * s} ${x + 50 * s},${base - 36 * s} ${x + 42 * s},${base}Z`, col);
  if (o.earsUp) g += k.P(`M${x - 30 * s},${base - 106 * s} L${x - 34 * s},${base - 150 * s} L${x - 8 * s},${base - 122 * s}Z M${x + 30 * s},${base - 106 * s} L${x + 34 * s},${base - 150 * s} L${x + 8 * s},${base - 122 * s}Z`, ear);
  g += k.C(x, base - 96 * s, 30 * s, col);
  if (!o.earsUp) g += k.E(x - 28 * s, base - 96 * s, 11 * s, 22 * s, ear, 15) + k.E(x + 28 * s, base - 96 * s, 11 * s, 22 * s, ear, -15);
  g += k.E(x, base - 80 * s, 16 * s, 12 * s, P.tan);
  if (o.tongue) g += k.P(`M${x - 8 * s},${base - 74 * s} Q${x - 11 * s},${base - 44 * s} ${x},${base - 42 * s} Q${x + 11 * s},${base - 44 * s} ${x + 8 * s},${base - 74 * s}Z`, P.pink) + k.line(`M${x},${base - 70 * s} v${20 * s}`, P.red, 2 * s);
  g += k.C(x, base - 88 * s, 6 * s, P.ink) + k.E(x - 18 * s, base, 14 * s, 8 * s, P.tan) + k.E(x + 20 * s, base, 14 * s, 8 * s, P.tan);
  g += k.D(`<circle cx="${x - 12 * s}" cy="${base - 102 * s}" r="${3.4 * s}" fill="${P.ink}"/><circle cx="${x + 12 * s}" cy="${base - 102 * s}" r="${3.4 * s}" fill="${P.ink}"/><circle cx="${x - 11 * s}" cy="${base - 103 * s}" r="${1.1 * s}" fill="#fff"/><circle cx="${x + 13 * s}" cy="${base - 103 * s}" r="${1.1 * s}" fill="#fff"/><path d="M${x - 8 * s},${base - 75 * s} q${8 * s},${6 * s} ${16 * s},0" stroke="${P.ink}" stroke-width="${2.4 * s}" fill="none"/>`);
  return g;
};
const miniHand = (k, x, y, n, skin, s = 1) => k.R(x - 11 * s, y - 6 * s, 22 * s, 20 * s, skin, 7 * s) + [...Array(n)].map((_, i) => { const fx = x - 9 * s + i * 6.4 * s; return k.R(fx - 2.6 * s, y - 22 * s, 5.4 * s, 20 * s, skin, 2.6 * s); }).join("") + k.E(x + 10 * s, y + 4 * s, 5 * s, 4 * s, skin, -30) + k.D(`<path d="M${x - 8 * s},${y + 6 * s} h${14 * s}" stroke="#0002" stroke-width="${1.6 * s}"/>`);
const balloon = (k, x, y, c) => k.line(`M${x},${y + 22} q-6,20 2,44`, k.PAL.grayD, 1.5) + k.E(x, y, 16, 20, c) + k.P(`M${x - 3},${y + 19} h6 l-3,5Z`, c) + k.D(`<ellipse cx="${x - 6}" cy="${y - 7}" rx="3" ry="6" fill="#fff" opacity=".5"/>`);
const bunting = (k, y = 30) => k.flat(`<path d="M0,${y} Q150,${y + 26} 300,${y}" stroke="${k.PAL.brownD}" stroke-width="1.5" fill="none"/>` + [...Array(10)].map((_, i) => { const x = 15 + i * 30, yy = y + 26 * 4 * (x / 300) * (1 - x / 300) * .5; return `<path d="M${x - 10},${yy} h20 l-10,18Z" fill="${[k.PAL.red2, k.PAL.gold, k.PAL.teal, k.PAL.purple][i % 4]}"/>`; }).join(""));
const goal = (k, x, y, w = 120, h = 80) => k.L(`M${x},${y} V${y - h} H${x + w} V${y}`, k.PAL.white, 6) + k.D([...Array(7)].map((_, i) => `<path d="M${x + i * w / 6},${y - h} V${y}" stroke="#fff" stroke-width="1" opacity=".6"/>`).join("") + [...Array(5)].map((_, i) => `<path d="M${x},${y - h + i * h / 4} H${x + w}" stroke="#fff" stroke-width="1" opacity=".6"/>`).join(""));
const openBook = (k, x, y, c) => k.P(`M${x},${y - 30} q-16,-6 -32,0 v34 q16,-6 32,0Z`, c || k.PAL.red2) + k.P(`M${x},${y - 30} q16,-6 32,0 v34 q-16,-6 -32,0Z`, c || k.PAL.red2) + k.P(`M${x},${y - 27} q-14,-5 -28,0 v28 q14,-5 28,0Z M${x},${y - 27} q14,-5 28,0 v28 q-14,-5 -28,0Z`, k.PAL.paper);
const handSide = (k, x, y, rot, skin, s = 1) => k.g(`translate(${x},${y}) rotate(${rot}) scale(${s})`, k.R(-26, -18, 40, 36, skin, 14) + [0, 1, 2, 3].map(i => k.R(8, -17 + i * 9, 34 - Math.abs(i - 1.3) * 5, 8.5, skin, 4)).join("") + k.E(-2, -22, 14, 6.5, skin, -35));
const tutu = (k, x, y, c) => k.E(x, y, 36, 9, c || k.PAL.rose) + k.E(x, y - 4, 30, 7, c || k.PAL.rose);
const curtain = (k) => `<rect width="300" height="300" fill="#3c3150"/>` + k.flat([0, 1, 2, 3].map(i => `<path d="M${i * 18},0 q8,120 -4,236 h18 q-6,-116 4,-236Z" fill="${i % 2 ? k.PAL.redD : k.PAL.red2}"/><path d="M${300 - i * 18},0 q-8,120 4,236 h-18 q6,-116 -4,-236Z" fill="${i % 2 ? k.PAL.redD : k.PAL.red2}"/>`).join("")) + `<rect x="0" y="0" width="300" height="20" fill="${k.PAL.redD}"/><ellipse cx="150" cy="150" rx="90" ry="110" fill="${k.PAL.sun}" opacity=".18"/><rect y="236" width="300" height="64" fill="${k.PAL.wood}"/>`;
const bathBg = (k, o = {}) => k.bg.room({ wall: k.PAL.wallBlue, floor: k.PAL.tile, window: false, ...o }) + k.flat([...Array(10)].map((_, i) => `<path d="M${i * 30},120 V230 M0,${120 + (i % 4) * 28} H300" stroke="#fff" stroke-width="1.5" opacity=".6"/>`).join(""));
const clinicBg = (k) => k.bg.room({ wall: k.PAL.wallBlue, floor: k.PAL.tile, wx: 26, wy: 40 }) + k.R(232, 40, 44, 44, k.PAL.white, 6) + k.R(248, 46, 12, 32, k.PAL.red2, 2) + k.R(238, 56, 32, 12, k.PAL.red2, 2);
const snowBg = (k) => k.bg.outdoor({ sky: k.PAL.grayL, sun: false, trees: false }) + k.flat(`<path d="M0,206 C80,186 170,220 300,196 V300 H0Z" fill="#fff"/><path d="M0,240 C100,226 200,256 300,236 V300 H0Z" fill="${k.PAL.cloud}"/>`) + k.tree(36, 210, .6) + k.flat(`<circle cx="36" cy="140" r="22" fill="#fff" opacity=".8"/>`) + k.tree(268, 204, .5);
const flakes = (k) => snow(k, [[30, 40], [80, 90, 2.5], [120, 30], [200, 50, 2.5], [260, 100], [240, 30, 2.5], [60, 160, 2.5], [280, 170], [20, 110], [180, 20]]);
const gymBg = (k) => k.bg.room({ wall: k.PAL.wall3, floor: k.PAL.woodL, window: false }) + k.R(20, 200, 120, 10, k.PAL.blue2, 3) + k.R(214, 120, 70, 8, k.PAL.grayD, 2) + [224, 246, 268].map(x => k.R(x - 6, 102, 12, 18, k.PAL.dark, 3)).join("") + k.R(214, 160, 70, 8, k.PAL.grayD, 2);
const savannaBg = (k) => k.bg.outdoor({ sky: k.PAL.sun, trees: false, sunX: 60 }) + k.flat(`<path d="M0,206 C80,186 170,220 300,196 V300 H0Z" fill="${k.PAL.tan}"/><path d="M0,240 C100,226 200,256 300,236 V300 H0Z" fill="${k.PAL.yellow}"/>`) + k.R(250, 130, 8, 80, k.PAL.trunk, 3) + k.E(254, 128, 44, 14, k.PAL.leafD) + k.E(240, 118, 30, 10, k.PAL.leaf);
const counter = (k, x, y, w) => k.R(x, y, w, 236 - y, k.PAL.woodLL, 3) + k.R(x - 4, y - 6, w + 8, 8, k.PAL.wood, 2);
const deskKid = (k, x, y) => k.R(x - 40, y - 74, 80, 10, k.PAL.woodL, 3) + k.R(x - 34, y - 64, 8, 64, k.PAL.wood, 2) + k.R(x + 26, y - 64, 8, 64, k.PAL.wood, 2);
const chalkBody = (k, x, y, s = 1) => { const c = "#f4f7fa"; return k.D(`<g fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"><circle cx="${x}" cy="${y}" r="${9 * s}"/><path d="M${x},${y + 9 * s} v${26 * s} M${x},${y + 15 * s} l${-15 * s},${12 * s} M${x},${y + 15 * s} l${15 * s},${12 * s} M${x},${y + 35 * s} l${-11 * s},${22 * s} M${x},${y + 35 * s} l${11 * s},${22 * s}"/></g><circle cx="${x + 2 * s}" cy="${y + 18 * s}" r="${3 * s}" fill="${k.PAL.red}"/>`); };

// ---------- the scenes ----------
export default {
  // la cabeza
  la_cabeza_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.woman, x: 150, y: FLOOR, s: 1.3, top: P.teal }, h = headOf(o); return {
    bg: k.bg.park() + bench(k, 214, 226, 80) + flowerBed(k, 20, 90, 236),
    subj: glow(k, h.x, h.y - 8, 54, 46) + fig(k, o, { arms: ["hip", { x: h.x + 34, y: h.y - 16, ex: h.x + 62, ey: h.y + 40 }] }) + hatBrim(k, h.x, h.y - h.r * .5, 96, P.yellow, P.red2) + arrow(k, 40, 40, 92, 66),
  }; },
  la_cabeza_2: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.man, x: 150, y: FLOOR, s: 1.3, mood: "wow" }, h = headOf(o); return {
    bg: k.bg.park() + bench(k, 20, 230, 70) + k.tree(262, 214, .8),
    subj: glow(k, h.x, h.y - 10, 50, 50) + fig(k, o, { arms: ["out", "hip"] }) + k.bird(h.x - 4, h.y - h.r - 10, 1.3, P.blue2) + arrow(k, 250, 30, 196, 56),
  }; },
  // la cara
  la_cara_1: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.75, o = { ...C.man, x: 150, y: 330, s: u, top: P.lilac, mood: "sleep" }, h = headOf(o); return {
    bg: bathBg(k) + mirror(k, 14, 30, 58, 80) + k.R(236, 96, 50, 6, P.gray, 3) + towel(k, 244, 102, 34, 60, P.teal),
    subj: glow(k, h.x, h.y + 2, h.r + 10, h.r + 12) + fig(k, o, { arms: [{ x: h.x - h.r * .98, y: h.y + h.r * .5, ex: h.x - 70, ey: h.y + 70 }, { x: h.x + h.r * .98, y: h.y + h.r * .5, ex: h.x + 70, ey: h.y + 70 }] })
      + drops(k, [[h.x - 58, h.y + 4], [h.x + 60, h.y - 6], [h.x - 50, h.y + 40, .8], [h.x + 54, h.y + 34, .8], [h.x, h.y - h.r - 12, .7]]) + k.R(60, 230, 180, 70, P.grayL, 4) + sink(k, 150, 206, 180),
  }; },
  la_cara_2: (k) => { const P = k.PAL; return {
    bg: k.bg.bedroom() + k.L(`M60,0 V30 M30,30 H90 M30,30 v18 M60,30 v26 M90,30 v18`, P.grayD, 2) + heart(k, 30, 54, .8, P.rose) + k.C(60, 62, 7, P.gold) + k.C(90, 54, 7, P.teal),
    subj: glow(k, 150, 132, 86, 86) + bigFace(k, { x: 150, y: 132, r: 76, round: true, hair: "baby", hc: P.hair.brown, eye: P.blue, top: P.blueL, mouth: "smile", skin: P.skin[0] }),
  }; },
  // el ojo
  el_ojo_1: (k) => { const P = k.PAL, r = 74, x = 150, y = 124, ex = r * .34, ey = y + r * .02; return {
    bg: k.bg.living(),
    subj: bigFace(k, { x, y, r, hair: "long", hc: P.hair.brown, eye: P.blue2, top: P.red, skin: P.skin[1] }) + glow(k, x - ex, ey, 19, 15) + glow(k, x + ex, ey, 19, 15) + arrow(k, 26, 44, x - ex - 16, ey - 14) + arrow(k, 274, 44, x + ex + 16, ey - 14),
  }; },
  el_ojo_2: (k) => { const P = k.PAL, s = 2.3, x = 150, b = 236, ey = b - 60 * s; return {
    bg: k.bg.living() + k.flat(`<ellipse cx="150" cy="246" rx="120" ry="18" fill="${P.lilac}"/>`),
    subj: k.cat(x, b, s, P.grayD) + k.D([-1, 1].map(sg => `<ellipse cx="${x + sg * 6 * s}" cy="${ey}" rx="${4.6 * s}" ry="${4 * s}" fill="${P.green}"/><ellipse cx="${x + sg * 6 * s}" cy="${ey}" rx="${1.2 * s}" ry="${3.4 * s}" fill="${P.ink}"/><circle cx="${x + sg * 6 * s + 2}" cy="${ey - 3}" r="2" fill="#fff"/>`).join("")) + glow(k, x, ey, 30, 16) + arrow(k, 40, 40, x - 30, ey - 12) + arrow(k, 260, 40, x + 30, ey - 12),
  }; },
  // la oreja
  la_oreja_1: (k) => { const P = k.PAL, r = 66, x = 150, y = 132, er = r * .17 * 2, exo = r * .86 + er * .35; return {
    bg: k.bg.bedroom(),
    subj: glow(k, x - exo, y + r * .08, er + 10, er * 1.55 + 10) + glow(k, x + exo, y + r * .08, er + 10, er * 1.55 + 10) + bigFace(k, { x, y, r, ears: 2, hair: "short", hc: P.hair.black, skin: P.skin[2], top: P.teal, eye: P.brownD, mouth: "smile" }) + arrow(k, 22, 30, x - exo - 10, y - 30) + arrow(k, 278, 30, x + exo + 10, y - 30),
  }; },
  la_oreja_2: (k) => { const P = k.PAL, s = 1.2, x = 140, b = 236; return {
    bg: k.bg.outdoor({ trees: false }) + k.tree(266, 210, .6) + k.food.carrot(250, 236, .9) + k.food.carrot(30, 236, .8),
    subj: glow(k, x, b - 128 * s, 50, 58) + bunny(k, x, b, s) + arrow(k, 40, 30, x - 40, b - 160 * s),
  }; },
  // la nariz
  la_nariz_1: (k) => { const P = k.PAL, r = 70, x = 150, y = 132; return {
    bg: k.bg.room({ wall: P.wall, window: false }) + bunting(k, 22) + balloon(k, 40, 90, P.gold) + balloon(k, 262, 100, P.teal),
    subj: bigFace(k, { x, y, r, hair: "short", hc: P.hair.brown, skin: P.skin[1], top: P.gold, nose: P.red2, mouth: "smile", eye: P.brownD }) + glow(k, x, y + r * .3, 22, 20) + k.P(`M${x - 34},${y - r * .82} L${x},${y - r * 1.6} L${x + 34},${y - r * .82}Z`, P.purple) + k.C(x, y - r * 1.6, 8, P.gold) + k.D(`<circle cx="${x - 6}" cy="${y + r * .25}" r="4" fill="#fff" opacity=".6"/>`),
  }; },
  la_nariz_2: (k) => { const P = k.PAL, s = 1.6, x = 150, b = 236; return {
    bg: k.bg.living() + k.sofa(150, 236, 140, P.teal),
    subj: dog2(k, x, b, s, { col: P.tan, ear: P.brown }) + glow(k, x, b - 88 * s, 20, 18) + arrow(k, 40, 50, x - 22, b - 96 * s) ,
  }; },
  // la boca
  la_boca_1: (k) => { const P = k.PAL, r = 66, x = 140, y = 120, my = y + r * .58; return {
    bg: k.bg.kitchen(),
    subj: bigFace(k, { x, y, r, hair: "pony", hc: P.hair.brown, skin: P.skin[0], top: P.pink, mouth: "open", eye: P.brownD }) + glow(k, x, my + 4, 22, 20) + k.L(`M300,232 Q270,214 254,200`, P.blue, 14) + k.C(250, 196, 10, P.skin[1]) + k.L(`M248,194 L${x + 34},${my + 4}`, P.grayL, 5) + k.E(x + 30, my + 4, 12, 8, P.grayL) + k.E(x + 30, my + 1, 9, 4, P.gold),
  }; },
  la_boca_2: (k) => { const P = k.PAL, r = 72, x = 150, y = 124, my = y + r * .58; return {
    bg: k.bg.kitchen(),
    subj: bigFace(k, { x, y, r, round: true, hair: "baby", hc: P.hair.blond, skin: P.skin[0], top: P.gold, mouth: "none", eye: P.blue })
      + k.E(x, my + 6, 16, 11, P.redD) + k.D(`<path d="M${x - 16},${my + 4} q-6,8 -2,14 q4,4 6,-4Z M${x + 14},${my + 2} q8,6 4,14 q-6,2 -6,-8Z M${x - 6},${my + 16} q2,10 6,8 q2,-4 0,-8Z" fill="${P.brownD}"/><circle cx="${x + 34}" cy="${my - 12}" r="5" fill="${P.brownD}"/><circle cx="${x - 36}" cy="${my - 6}" r="3.5" fill="${P.brownD}"/><circle cx="${x + 4}" cy="${y + r * .3}" r="3" fill="${P.brownD}"/>`) + glow(k, x, my + 8, 34, 26)
      + k.R(220, 172, 30, 46, P.brownD, 4) + k.R(218, 198, 34, 24, P.grayL, 3) + k.C(226, 214, 13, P.skin[0]) + k.C(244, 214, 13, P.skin[0]),
  }; },
  // el diente
  el_diente_1: (k) => { const P = k.PAL, r = 78, x = 140, y = 118, my = y + r * .58, tw = r * .52 / 6, gx = x - r * .26 + 2.5 * tw; return {
    bg: bathBg(k) + mirror(k, 226, 30, 60, 80),
    subj: bigFace(k, { x, y, r, hair: "short", hc: P.hair.brown, skin: P.skin[1], top: P.orange, mouth: "gap", eye: P.brownD }) + glow(k, gx, my + 5, 11, 11) + arrow(k, x - 6, my + 60, gx, my + 18)
      + k.L(`M232,300 Q236,230 246,196`, P.orange, 16) + k.C(248, 190, 13, P.skin[1]) + tooth(k, 249, 166, 1.3) + sparkle(k, 270, 150, .8),
  }; },
  el_diente_2: (k) => { const C = cast(k.PAL), P = k.PAL, r = 60, x = 118, y = 150, my = y + r * .58, o = { ...C.doc, x: 236, y: FLOOR, s: 1.25 }; return {
    bg: k.bg.room({ wall: P.wallBlue, floor: P.tile, window: false }) + k.R(20, 26, 56, 64, P.paper, 4) + tooth(k, 48, 66, 1.6) + k.L(`M150,0 V26 L196,40`, P.grayD, 5) + k.E(204, 46, 24, 14, P.gold) + k.flat(`<path d="M190,58 l-30,60 h90 Z" fill="${P.sun}" opacity=".25"/>`),
    subj: fig(k, o, { mid: k.R(o.x - 14, 112, 28, 16, P.blueL, 6), arms: [{ x: x + 40, y: my + 2, ex: 186, ey: 196 }, "hip"] }) + bigFace(k, { x, y, r, hair: "short", hc: P.hair.red, skin: P.skin[0], top: P.blueL, mouth: "teeth", eye: P.green }) + glow(k, x, my + 9, 26, 18) + k.L(`M${x + 40},${my + 2} L${x + 14},${my + 8}`, P.gray, 3) + k.C(x + 12, my + 8, 5, P.grayL),
  }; },
  // el pelo
  el_pelo_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.woman, x: 150, y: FLOOR, s: 1.3, hc: P.hair.brown, top: P.gold }, h = headOf(o); return {
    bg: k.bg.park() + bench(k, 210, 230, 80) + flowerBed(k, 14, 70, 236),
    subj: glow(k, h.x, h.y + 50, 52, 86) + fig(k, o, { pre: k.P(`M${h.x - h.r * 1.1},${h.y - h.r * .3} Q${h.x - h.r * 1.5},${h.y + 90} ${h.x - h.r * 1.4},${h.y + 128} L${h.x + h.r * 1.4},${h.y + 128} Q${h.x + h.r * 1.5},${h.y + 90} ${h.x + h.r * 1.1},${h.y - h.r * .3}Z`, P.hair.brown), arms: ["down", "hip"] }) + arrow(k, 270, 70, h.x + h.r * 1.5, h.y + 70),
  }; },
  el_pelo_2: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.man, x: 180, y: FLOOR, s: 1.35, hair: "bald", hc: P.hair.brown, top: P.green }, h = headOf(o); return {
    bg: k.bg.living() + k.sofa(60, 236, 190, P.blue2),
    subj: glow(k, h.x, h.y - h.r * .5, h.r + 12, h.r * .8) + fig(k, o, { arms: ["down", "hip"], post: k.D(`<ellipse cx="${h.x - h.r * .35}" cy="${h.y - h.r * .6}" rx="${h.r * .22}" ry="${h.r * .12}" fill="#fff" opacity=".7" transform="rotate(-25 ${h.x - h.r * .35} ${h.y - h.r * .6})"/>`) + sparkle(k, h.x + h.r * .5, h.y - h.r * 1.1, 1) })
      + fig(k, { ...C.girl, x: 80, y: FLOOR, s: 1.1, hair: "long", hc: P.hair.brown, longer: 3.2 }, { arms: ["down", { x: 122, y: 120, ex: 110, ey: 150 }] }),
  }; },
  // la mano
  la_mano_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.boy, x: 100, y: FLOOR, s: 1.2, legs: "sit", mood: "laugh" }, hd = handOf(o, 0, "up"); return {
    bg: k.bg.classroom() + k.text(138, 92, "2 + 2 = ?", 26, "#f4f7fa", 700),
    subj: glow(k, hd.x, hd.y - 4, 20, 20) + fig(k, o, { arms: ["up", "down"] }) + deskKid(k, 100, FLOOR) + fig(k, { ...C.girl, x: 220, y: FLOOR, s: 1.1, legs: "sit" }, { arms: ["down", "down"] }) + deskKid(k, 220, FLOOR) + openBook(k, 220, 160) + arrow(k, 20, 20, hd.x - 12, hd.y - 18),
  }; },
  la_mano_2: (k) => { const P = k.PAL, sk = P.skin[1]; return {
    bg: k.bg.kitchen() + k.plate(250, 196, 70) + k.food.bread(250, 194, .45),
    subj: k.R(0, 200, 300, 36, P.woodLL, 0) + k.R(0, 196, 300, 8, P.wood, 2) + k.E(140, 214, 90, 12, P.grayD) + k.R(56, 70, 20, 132, P.gray, 6) + k.R(56, 60, 124, 18, P.gray, 8) + k.R(160, 74, 20, 16, P.grayD, 3) + k.C(66, 112, 9, P.blue2)
      + k.D(`<path d="M170,92 q3,30 -2,56" stroke="${P.blue2}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/>`) + glow(k, 160, 164, 70, 38)
      + k.L(`M20,300 Q60,240 112,184`, P.purple, 30) + k.L(`M300,300 Q258,240 210,184`, P.purple, 30)
      + handSide(k, 128, 170, -28, sk, 1.2) + handSide(k, 194, 170, 208, sk, 1.2)
      + k.D([[148, 150, 7], [176, 144, 6], [160, 186, 6], [200, 150, 5], [126, 152, 5], [186, 190, 4], [140, 140, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${P.blueL}" stroke-width="1.6"/>`).join("")),
  }; },
  el_brazo_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.woman, x: 150, y: FLOOR, s: 1.3, top: P.teal }; const by = FLOOR - 1.3 * 76; return {
    bg: k.bg.bedroom() + k.lamp(262, 236),
    subj: fig(k, o, { glowArms: true, mid: k.E(160, by, 46, 22, P.blueL, -8) + k.head({ x: 112, y: by - 10, r: 21, skin: P.skin[0], hair: "baby", mood: "sleep" }) + k.line(`M108,${by - 30} q5,-6 10,0`, P.hair.brown, 2.4), arms: [{ x: 196, y: by + 6, ex: 140, ey: by + 34 }, { x: 128, y: by - 2, ex: 200, ey: by + 18 }] }) + arrow(k, 270, 200, 214, by + 16),
  }; },
  el_brazo_2: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.boy, x: 150, y: FLOOR, s: 1.35, mood: "laugh", top: P.red2 }; return {
    bg: k.bg.park({ trees: false }) + goal(k, 190, 206, 100, 70) + k.ball(250, 188, 12),
    subj: fig(k, o, { glowArms: true, arms: ["up", "up"] }) + arrow(k, 40, 150, 92, 100) + sparkle(k, 60, 40, 1) + sparkle(k, 250, 40, 1),
  }; },
  // la pierna
  la_pierna_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.man, x: 150, y: FLOOR, s: 1.3, mood: "sad", top: P.orange }, u = 1.3; const cr = (sx) => k.R(sx - 3, FLOOR - 112, 6, 112, P.gray, 3) + k.R(sx - 12, FLOOR - 118, 24, 8, P.dark, 4) + k.R(sx - 6, FLOOR - 74, 12, 6, P.dark, 3); return {
    bg: k.bg.living() + k.sofa(196, 236, 90, P.blue2),
    subj: glow(k, 150 + 10 * u, FLOOR - 28 * u, 20, 40) + cr(150 - 40 * u) + cr(150 + 44 * u) + fig(k, o, { arms: [{ x: 150 - 40 * u, y: FLOOR - 70 }, { x: 150 + 44 * u, y: FLOOR - 70 }], post: k.R(150 + 1 * u, FLOOR - 50 * u, 18 * u, 50 * u, P.white, 7) + k.line(`M${150 + 4 * u},${FLOOR - 34 * u} h${12 * u} M${150 + 4 * u},${FLOOR - 20 * u} h${12 * u}`, P.grayL, 2) }) + arrow(k, 270, 150, 182, 196),
  }; },
  la_pierna_2: (k) => { const P = k.PAL, x = 150, y = FLOOR, u = 1.35, sk = P.skin[1], o = { x, y, s: u, top: P.pink, skin: sk }, leg = `M${x + 8 * u},${y - 46 * u} L${x + 44 * u},${y - 70 * u} L${x + 76 * u},${y - 96 * u}`; return {
    bg: curtain(k),
    subj: glowPath(k, leg, 12 * u) + k.L(leg, P.rose, 12 * u) + k.E(x + 80 * u, y - 99 * u, 9 * u, 5 * u, P.pink, -40) + k.R(x - 9 * u, y - 50 * u, 12 * u, 48 * u, P.rose, 5) + k.E(x - 3 * u, y - 2 * u, 10 * u, 5 * u, P.pink)
      + tutu(k, x, y - 50 * u, P.rose) + k.R(x - 20 * u, y - 100 * u, 40 * u, 52 * u, P.pink, 14 * u) + arm(k, o, 0, { x: x - 44 * u, y: y - 140 * u, ex: x - 46 * u, ey: y - 104 * u }) + arm(k, o, 1, { x: x + 4 * u, y: y - 152 * u, ex: x + 40 * u, ey: y - 136 * u })
      + k.head({ x, y: y - 124 * u, r: 22 * u, skin: sk, hair: "bun", hc: P.hair.black, mood: "happy" }) + arrow(k, 280, 230, x + 70 * u, y - 70 * u),
  }; },
  // el pie
  el_pie_1: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.15, o = { ...C.woman, x: 150, y: 276, s: u, legs: "sit", top: P.red2, bottom: P.skin[1], shoes: P.skin[1] }; return {
    bg: k.bg.beach() + k.flat(`<rect y="226" width="300" height="74" fill="${P.blue2}"/><path d="M0,236 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`),
    subj: k.E(150, 236, 70, 22, P.grayD) + k.E(140, 230, 50, 14, P.gray) + fig(k, o, { arms: [{ x: 98, y: 222 }, { x: 202, y: 222 }], post: k.R(150 - 18 * u, 276 - 56 * u, 36 * u, 14 * u, P.blue, 6) + hatBrim(k, 150, 276 - 124 * u - 12, 76, P.yellow, P.teal) })
      + k.D(`<path d="M0,258 q25,-8 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 V300 H0Z" fill="${P.blue2}" opacity=".55"/><path d="M70,268 q12,-5 24,0 M130,272 q12,-5 24,0 M190,268 q12,-5 24,0" stroke="#fff" stroke-width="2.4" fill="none"/>`) + glow(k, 150, 272, 54, 22) + arrow(k, 270, 200, 210, 262),
  }; },
  el_pie_2: (k) => { const P = k.PAL, sk = P.skin[1]; return {
    bg: k.bg.store(),
    subj: k.R(92, -10, 70, 150, P.blue, 10) + glow(k, 150, 196, 84, 46) + k.P(`M98,226 Q84,204 100,184 L108,124 L156,124 Q160,170 206,190 Q232,200 234,214 Q234,230 214,231 L106,232 Q94,232 98,226Z`, sk) + k.D(`<ellipse cx="226" cy="212" rx="6" ry="4" fill="#fff" opacity=".6"/><path d="M200,226 q4,-4 8,0 M188,228 q4,-4 8,0" stroke="#0002" stroke-width="2" fill="none"/>`)
      + k.P(`M240,232 v-14 q0,-8 10,-10 l14,-2 q12,4 16,14 q6,2 6,12Z`, P.red2) + k.R(238, 230, 50, 6, P.white, 3) + k.line(`M252,212 l8,6 M258,208 l8,6`, P.white, 2) + arrow(k, 40, 160, 92, 196),
  }; },
  // el dedo
  el_dedo_1: (k) => { const P = k.PAL, sk = P.skin[1]; return {
    bg: k.bg.classroom(),
    subj: glow(k, 150, 96, 92, 66) + bigHand(k, 150, 160, 1.55, sk) + [[78, 112], [108, 36], [150, 22], [192, 32], [232, 68]].map(([x, y], i) => k.C(x, y, 13, P.paper) + k.text(x, y + 6, String(i + 1), 17, P.redD, 900)).join(""),
  }; },
  el_dedo_2: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.girl, x: 110, y: FLOOR, s: 1.35 }, hx = 176, hy = 108; return {
    bg: k.bg.kitchen() + k.table(196, 170, 104, 46) + [222, 248, 274].map(x => k.food.apple(x, 158, .34)).join(""),
    subj: glow(k, hx, hy - 8, 26, 28) + fig(k, o, { arms: ["down", { x: hx, y: hy + 6, ex: 170, ey: 150 }] }) + miniHand(k, hx, hy, 3, o.skin, 1.25) + arrow(k, 270, 40, hx + 22, hy - 24),
  }; },
  // la espalda
  la_espalda_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.boy, x: 150, y: FLOOR, s: 1.45, face: "back", legs: "walk" }, u = 1.45 * .8; return {
    bg: k.bg.street() + k.R(180, 120, 110, 116, P.yellow, 2) + k.R(220, 180, 30, 56, P.wood, 2),
    subj: glow(k, 150, FLOOR - 76 * u, 40, 44) + fig(k, o, { arms: ["down", "down"], post: k.R(150 - 25 * u, FLOOR - 104 * u, 50 * u, 56 * u, P.orange, 12) + k.R(150 - 25 * u, FLOOR - 104 * u, 50 * u, 18 * u, P.red, 10) + k.R(150 - 16 * u, FLOOR - 70 * u, 32 * u, 14 * u, P.red, 5) + k.R(150 - 8 * u, FLOOR - 112 * u, 16 * u, 8 * u, P.redD, 4) }) + arrow(k, 34, 100, 104, 140),
  }; },
  la_espalda_2: (k) => { const C = cast(k.PAL), P = k.PAL, x = 140, u = 1.3, o = { ...C.gpa, x, y: FLOOR, s: u, mood: "sad" }; const bx = x - 30 * u, by = FLOOR - 64 * u; return {
    bg: k.bg.living() + k.sofa(176, 236, 100, P.teal),
    subj: tilt(k, -10, x, FLOOR, glow(k, bx + 6, by, 22, 26) + fig(k, o, { arms: [{ x: bx, y: by, ex: x - 46 * u, ey: FLOOR - 84 * u }, { x: x + 44 * u, y: FLOOR - 60 * u }] }) + pain(k, bx - 4, by) + cane(k, x + 44 * u - 10, FLOOR, 60 * u - 12)),
  }; },
  // el corazón
  el_corazon_1: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.5, o = { ...C.woman, x: 150, y: 262, s: u, top: P.teal, mood: "happy" }; const hx = 150 + 10 * u, hy = 262 - 80 * u; return {
    bg: k.bg.living(),
    subj: fig(k, o, { mid: glow(k, hx, hy, 28, 26) + heart(k, hx, hy, 1.9, P.red2), arms: ["down", { x: hx + 2, y: hy + 22, ex: 150 - 24 * u, ey: hy + 50 }] }) + arrow(k, 270, 110, hx + 32, hy - 10),
  }; },
  el_corazon_2: (k) => { const C = cast(k.PAL), P = k.PAL, ko = { ...C.boy, x: 92, y: 222, s: 1.25, legs: "sit", top: P.blueL }, ku = 1.25 * .8, cx = 92 + 9 * ku, cy = 222 - 80 * ku, d = { ...C.doc, x: 214, y: FLOOR, s: 1.25 }, ny = FLOOR - 104 * 1.25; return {
    bg: clinicBg(k) + k.R(20, 168, 150, 16, P.white, 6) + k.R(28, 184, 10, 52, P.grayD, 2) + k.R(152, 184, 10, 52, P.grayD, 2),
    subj: fig(k, ko, { arms: ["down", "down"] }) + glow(k, cx, cy, 18, 18) + fig(k, d, { arms: [{ x: cx + 8, y: cy + 2, ex: 160, ey: 150 }, "hip"], post: k.L(`M${214 - 10},${ny} q-4,24 10,30 q14,-6 10,-30`, P.dark, 3.5) + k.L(`M214,${ny + 30} Q${(214 + cx) / 2},${ny + 60} ${cx + 2},${cy + 2}`, P.dark, 3.5) + k.C(cx, cy, 7, P.grayL) })
      + heart(k, 152, 58, 1.3, P.red2) + beat(k, 112, 92, 84),
  }; },
  // el cuerpo
  el_cuerpo_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.woman, x: 240, y: FLOOR, s: 1.2, top: P.purple }; return {
    bg: k.bg.classroom(),
    subj: glow(k, 115, 82, 56, 46) + chalkBody(k, 115, 48, 1.15) + k.line(`M134,58 h22 M128,100 h28 M130,130 h24`, "#f4f7fa", 1.6) + fig(k, o, { arms: [{ x: 172, y: 92, ex: 200, ey: 110 }, "hip"] }) + k.L(`M172,92 L148,72`, P.woodLL, 3)
      + fig(k, { ...C.boy, x: 70, y: 262, s: 1.1, face: "back" }, { arms: ["down", "down"] }) + fig(k, { ...C.girl, x: 150, y: 266, s: 1.05, face: "back" }, { arms: ["down", "down"] }),
  }; },
  el_cuerpo_2: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.3, x = 130, sk = P.skin[1], o = { ...C.man, x, y: FLOOR, s: u, skin: sk, top: sk, bottom: sk, shoes: sk, mood: "happy" }; return {
    bg: bathBg(k) + k.R(206, 20, 90, 6, P.grayD, 2) + k.R(206, 26, 80, 200, P.blueL, 4) + k.flat([0, 1, 2, 3].map(i => `<path d="M${216 + i * 20},26 v200" stroke="#fff" stroke-width="3" opacity=".6"/>`).join("")),
    subj: glow(k, x, FLOOR - 80 * u, 50, 104) + fig(k, o, { mid: towel(k, x - 30 * u, FLOOR - 104 * u, 60 * u, 82 * u, P.teal), arms: [{ x: x - 4, y: FLOOR - 80 * u, ex: x - 46, ey: FLOOR - 70 * u }, { x: x + 30, y: FLOOR - 66 * u, ex: x + 44, ey: FLOOR - 92 * u }] })
      + drops(k, [[x - 40, 60], [x + 40, 70], [x + 30, 40, .8], [x - 30, 34, .8]]) + k.D(`<rect x="${x - 30 * u}" y="${FLOOR - 104 * u}" width="${60 * u}" height="6" fill="${P.paper}" opacity=".5"/>`),
  }; },
  // el cuello
  el_cuello_1: (k) => { const P = k.PAL, s = .86, x = 120, b = 236, neck = `M${x + 30 * s},${b - 100 * s} L${x + 42 * s},${b - 222 * s}`; return {
    bg: savannaBg(k),
    subj: glowPath(k, neck, 30 * s) + giraffe(k, x, b, s) + arrow(k, 240, 60, x + 52 * s, b - 160 * s),
  }; },
  el_cuello_2: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.35, o = { ...C.woman, x: 150, y: FLOOR, s: u, top: P.navy, bottom: P.dark, mood: "happy" }, ny = FLOOR - 101 * u; return {
    bg: snowBg(k) + flakes(k),
    subj: glow(k, 150, ny + 4, 40, 20) + fig(k, o, { arms: ["down", "down"], post: scarf(k, 150, ny, 46 * u, P.red2, P.gold) }) + arrow(k, 270, 120, 186, ny + 2),
  }; },
  // el hombro
  el_hombro_1: (k) => { const C = cast(k.PAL), P = k.PAL, x = 150, u = 1.2, d = { ...C.man, x, y: FLOOR, s: u, top: P.green }, kid = { ...C.boy, x, y: 128, s: 1, legs: "sit", mood: "laugh", top: P.red2 }, sh = FLOOR - 92 * u; return {
    bg: k.bg.park() + balloon(k, 40, 70, P.red2) + balloon(k, 262, 80, P.gold),
    subj: glow(k, x - 26 * u, sh + 2, 22, 16) + glow(k, x + 26 * u, sh + 2, 22, 16) + fig(k, kid, { arms: ["up", "up"] }) + k.person({ ...d, arms: [] })
      + k.L(`M${x - 12},${sh - 6} L${x - 36},${sh + 40}`, kid.bottom, 10) + k.L(`M${x + 12},${sh - 6} L${x + 36},${sh + 40}`, kid.bottom, 10) + k.E(x - 38, sh + 46, 9, 5, P.ink) + k.E(x + 38, sh + 46, 9, 5, P.ink)
      + arm(k, d, 0, { x: x - 34, y: sh + 30 }) + arm(k, d, 1, { x: x + 34, y: sh + 30 }) + arrow(k, 30, 160, x - 40 * u, sh + 6),
  }; },
  el_hombro_2: (k) => { const C = cast(k.PAL), P = k.PAL, x = 140, u = 1.35, o = { ...C.woman, x, y: FLOOR, s: u, top: P.gold, hc: P.hair.black }, sx = x + 19 * u, sy = FLOOR - 98 * u; return {
    bg: k.bg.street(),
    subj: glow(k, sx, sy, 18, 16) + fig(k, o, { arms: ["down", { x: sx + 10, y: sy + 30, ex: sx + 24, ey: sy + 40 }], post: k.L(`M${sx - 4},${sy - 2} L${x + 40 * u},${FLOOR - 66 * u}`, P.brownD, 4) + bag(k, x + 42 * u, FLOOR - 40 * u, P.red2) }) + arrow(k, 270, 40, sx + 16, sy - 12),
  }; },
  // la rodilla
  la_rodilla_1: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.35, x = 150, y = 272, sk = P.skin[2], o = { ...C.man, x, y, s: u, bottom: sk, shoes: sk, skin: sk, top: P.red2, mood: "laugh" }, ky = y - 27 * u; return {
    bg: k.bg.outdoor() + k.flat(`<path d="M0,212 C80,204 220,220 300,210 V300 H0Z" fill="${P.blue2}"/>`),
    subj: fig(k, o, { arms: ["out", "out"], post: k.R(x - 17 * u, y - 58 * u, 34 * u, 20 * u, P.blue, 6) }) + k.D(`<rect x="0" y="${ky + 4}" width="300" height="${300 - ky}" fill="${P.blue2}" opacity=".78"/><path d="M${x - 40},${ky + 4} q10,-6 20,0 t20,0 t20,0 t20,0" stroke="#fff" stroke-width="2.6" fill="none"/>`) + glow(k, x - 9 * u, ky, 14, 12) + glow(k, x + 9 * u, ky, 14, 12) + arrow(k, 40, 150, x - 26 * u, ky - 4),
  }; },
  la_rodilla_2: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.25, x = 120, y = 244, o = { ...C.woman, x, y, s: u, legs: "sit", top: P.purple }, kx = x + 12 * u, ky = y - 46 * u; return {
    bg: k.bg.living({ frame: true }) + k.sofa(20, 236, 200, P.blue2),
    subj: fig(k, o, { arms: ["down", "down"] }) + glow(k, kx + 2, ky + 2, 22, 16) + dog2(k, 176, 282, .9, { col: P.brown }) + heart(k, 236, 96, 1),
  }; },
  // el estómago
  el_estomago_1: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.3, x = 150, o = { ...C.man, x, y: FLOOR, s: u, legs: "sit", top: P.teal, mood: "laugh" }, by = FLOOR - 64 * u; return {
    bg: k.bg.kitchen(),
    subj: fig(k, o, { mid: k.E(x, by, 30 * u, 24 * u, P.teal) + glow(k, x, by, 32 * u, 26 * u), arms: [{ x: x - 14, y: by + 6, ex: x - 40, ey: by - 10 }, { x: x + 18, y: by - 4, ex: x + 42, ey: by - 14 }] }) + k.table(40, 190, 220, 26)
      + [0, 1, 2].map(i => k.plate(76, 188 - i * 6, 60)).join("") + k.plate(222, 188, 60) + k.L(`M206,186 L236,176`, P.grayD, 2.4),
  }; },
  el_estomago_2: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.15, px = 262, py = 160, o = { ...C.man, x: px, y: py, s: u, mood: "sleep", top: P.gold }; return {
    bg: k.bg.living({ wx: 206, wy: 30 }),
    subj: k.R(20, 140, 260, 50, P.blue2, 18) + k.R(10, 150, 34, 70, P.blue2, 12) + k.R(260, 150, 34, 70, P.blue2, 12) + k.R(20, 186, 260, 34, P.blue2, 10) + k.R(30, 220, 10, 14, P.wood, 2) + k.R(262, 220, 10, 14, P.wood, 2)
      + tilt(k, -90, px, py, fig(k, o, { arms: ["down", "down"] })) + glow(k, px - 66 * u, py - 22, 44, 22) + cat(k, px - 70 * u, py - 40, .9, P.orange) + zzz(k, px - 50, py - 80, P.blue),
  }; },
  // la lengua
  la_lengua_1: (k) => { const P = k.PAL, s = 1.55, x = 150, b = 236; return {
    bg: k.bg.park() + k.E(250, 230, 26, 8, P.red2) + k.R(226, 214, 48, 16, P.red2, 6) + k.D(`<ellipse cx="250" cy="216" rx="20" ry="4" fill="${P.blueL}"/>`),
    subj: dog2(k, x, b, s, { col: P.brown, ear: P.brownD, tongue: true }) + glow(k, x, b - 58 * s, 22, 30) + arrow(k, 40, 150, x - 22, b - 60 * s),
  }; },
  la_lengua_2: (k) => { const P = k.PAL, r = 68, x = 150, y = 128, my = y + r * .58; return {
    bg: snowBg(k) + flakes(k),
    subj: bigFace(k, { x, y, r, hair: "pony", hc: P.hair.brown, skin: P.skin[0], top: P.teal, mouth: "tongue", eye: P.green, hat: "beanie" }) + glow(k, x, my + 16, 22, 22) + k.D(`<path d="M${x},${my + 10} v12 M${x - 6},${my + 16} h12 M${x - 4},${my + 12} l8,8 M${x + 4},${my + 12} l-8,8" stroke="#fff" stroke-width="2.2"/>`) + snow(k, [[x - 30, my + 60, 4], [x + 50, my + 30, 4], [x + 20, my - 140, 4]]),
  }; },
  // la barba
  la_barba_1: (k) => { const P = k.PAL, r = 66, x = 150, y = 112; return {
    bg: k.bg.living(),
    subj: glow(k, x, y + r * 1.0, r * 1.0, r * .66) + bigFace(k, { x, y, r, hair: "bald", hc: P.hair.white, skin: P.skin[0], top: P.brown, beard: P.hair.white, must: P.hair.white, glasses: true, eye: P.blue2, mouth: "none" }) + arrow(k, 34, 250, x - r * .9, y + r * 1.2),
  }; },
  la_barba_2: (k) => { const P = k.PAL, r = 70, x = 136, y = 120, sk = P.skin[1]; return {
    bg: bathBg(k) + mirror(k, 220, 24, 66, 96),
    subj: bigFace(k, { x, y, r, hair: "short", hc: P.hair.black, skin: sk, top: P.white, beard: P.hair.black, eye: P.brownD, mouth: "smile" })
      + k.D(`<path d="M${x + r * .02},${y + r * .52} q${r * .3},${-r * .16} ${r * .5},${-r * .3} q${r * .24},${-r * .04} ${r * .34},${r * .2} q${r * .06},${r * .5} ${-r * .2},${r * .82} q${-r * .3},${r * .26} ${-r * .62},${r * .14} q${-r * .14},${-r * .2} ${-r * .02},${-r * .86}Z" fill="#fff"/><circle cx="${x + r * .78}" cy="${y + r * .5}" r="${r * .1}" fill="#fff"/><circle cx="${x + r * .2}" cy="${y + r * 1.32}" r="${r * .08}" fill="#fff"/>`) + k.line(`M${x - r * .18},${y + r * .6} q${r * .18},${r * .14} ${r * .36},0`, P.paper, 3)
      + glow(k, x, y + r * .9, r * .95, r * .6) + k.L(`M300,300 Q262,250 236,196`, P.blue2, 26) + k.C(232, 190, 15, sk) + k.L(`M228,184 L${x + r * .74},${y + r * .62}`, P.teal, 7) + k.R(x + r * .6, y + r * .48, 10, 30, P.grayD, 3),
  }; },
  alto_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.man, x: 120, y: FLOOR, s: 1.48, hc: P.hair.black, top: P.blue2, skin: P.skin[2] }, top = FLOOR - 146 * 1.48; return {
    bg: k.bg.bedroom({ frame: false }) + k.door(220, 236, 64, 150),
    subj: fig(k, o, { arms: ["down", "hip"] }) + fig(k, { ...C.boy, x: 214, y: FLOOR, s: 1.05, mood: "wow" }, { arms: ["down", { x: 170, y: 140, ex: 176, ey: 170 }] })
      + k.R(41.5, top + 8, 5, FLOOR - top - 10, P.red2, 2) + k.P(`M44,${top - 6} l-11,18 h22Z`, P.red2) + k.L(`M32,${FLOOR - 2} h24 M32,${top} h24`, P.red2, 3),
  }; },
  alto_2: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.man, x: 200, y: FLOOR, s: 1.45, top: P.red2, bottom: P.red2, hc: P.hair.black, skin: P.skin[3] }, hd = handOf(o, 1, "up"); return {
    bg: k.bg.room({ wall: P.wall3, floor: P.woodL, window: false }) + k.flat(`<path d="M0,256 H300 M150,236 V300" stroke="#fff" stroke-width="3" opacity=".7"/>`) + hoop(k, 196, 64),
    subj: fig(k, o, { arms: ["down", "up"] }) + bball(k, hd.x, hd.y - 14, 14) + fig(k, { ...C.boy, x: 80, y: FLOOR, s: 1.05, top: P.blue, bottom: P.blue, age: "adult" }, { arms: ["up", "down"], mood: "wow" }),
  }; },
  // bajo
  bajo_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.gma, x: 110, y: FLOOR, s: .82 }, h = headOf(o); return {
    bg: k.bg.living() + k.lamp(272, 236),
    subj: glow(k, 110, FLOOR - 64, 40, 76) + fig(k, o, { arms: ["down", "wave"] }) + fig(k, { ...C.man, x: 200, y: FLOOR, s: 1.38, hc: P.hair.brown, top: P.green, skin: P.skin[0] }, { arms: [{ x: 146, y: 150, ex: 150, ey: 120 }, "down"] }) + arrow(k, 40, 40, h.x - 18, h.y - 30),
  }; },
  bajo_2: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.boy, x: 150, y: FLOOR, s: 1.2, mood: "sad" }, hd = handOf(o, 1, "up"); return {
    bg: k.bg.room({ wall: P.wall3, window: false }) + k.R(196, 140, 90, 96, P.woodL, 3) + books(k, 202, 176, [[14, 32, P.teal], [12, 28, P.gold], [16, 34, P.red2], [12, 30, P.blue]]) + books(k, 202, 230, [[16, 34, P.purple], [12, 30, P.orange], [14, 32, P.green]]),
    subj: shelf(k, 160, 52, 120) + books(k, 168, 52, [[14, 34, P.blue], [12, 30, P.teal]]) + glow(k, 230, 30, 26, 24) + k.book(214, 52, 30, 40, P.red2) + fig(k, o, { arms: ["down", "up"] }) + k.line(`M${hd.x},${hd.y - 14} V64`, P.red2, 3).replace("stroke-linecap", 'stroke-dasharray="5 6" stroke-linecap'),
  }; },
  // delgado
  delgado_1: (k) => { const C = cast(k.PAL), P = k.PAL, x = 100, u = 1.45, o = { ...C.man, x, y: FLOOR, s: u, top: P.teal, hc: P.hair.black }, h = headOf(o); return {
    bg: k.bg.park() + bench(k, 196, 226, 90),
    subj: glow(k, x, FLOOR - 90 * u, 30, 116) + k.g(`translate(${x},0) scale(.62,1) translate(${-x},0)`, fig(k, o, { arms: ["down", "down"] })) + k.head({ x, y: h.y, r: h.r * .86, skin: o.skin, hair: "short", hc: o.hc, mood: "happy" })
      + fig(k, { ...C.man, x: 214, y: FLOOR, s: 1.15, top: P.orange, skin: P.skin[2], hc: P.hair.brown, beard: true }, { arms: ["down", "hip"] }),
  }; },
  delgado_2: (k) => { const P = k.PAL; return {
    bg: k.bg.living() + k.lamp(270, 236),
    subj: k.table(30, 176, 230, 40) + glow(k, 96, 132, 18, 52) + k.book(90, 176, 12, 86, P.red2) + k.book(150, 176, 70, 86, P.blue) + k.D(`<path d="M156,96 v74 M210,96 v74" stroke="#fff" stroke-width="2" opacity=".4"/>`) + k.L(`M0,120 L60,112`, P.purple, 14) + k.C(64, 112, 9, P.skin[1]) + k.R(64, 108, 18, 7, P.skin[1], 3) + arrow(k, 40, 40, 82, 82),
  }; },
  // fuerte
  fuerte_1: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.3, o = { ...C.woman, x: 150, y: FLOOR, s: u, top: P.red2, hair: "pony", hc: P.hair.black, skin: P.skin[2], mood: "laugh" }, hy = FLOOR - 142 * u; return {
    bg: gymBg(k),
    subj: fig(k, o, { glowArms: true, arms: ["up", "up"] }) + barbell(k, 150, hy, 210) + k.line(`M60,140 l-14,-6 M60,156 l-16,0 M240,140 l14,-6 M240,156 l16,0`, P.gold, 3.4),
  }; },
  fuerte_2: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.man, x: 150, y: FLOOR, s: 1.2, top: P.gold, mood: "wow" }; return {
    bg: k.bg.street() + tilt(k, 16, 270, 236, k.tree(270, 236, .7)),
    subj: tilt(k, 10, 150, FLOOR, fig(k, o, { arms: [{ x: 150 - 40, y: FLOOR - 160, ex: 120, ey: FLOOR - 120 }, "out"] }) + umbrellaFlip(k, 150 + 62 * 1.2, FLOOR - 94 * 1.2 + 70)) + tilt(k, 30, 230, 40, hatBrim(k, 230, 40, 50, P.blue, P.red2))
      + windLines(k, [[10, 70, 60], [20, 120, 80], [6, 180, 50]]) + k.E(60, 50, 7, 4, P.leaf, 30) + k.E(100, 30, 7, 4, P.orange, -20) + k.E(40, 150, 7, 4, P.leaf, 60),
  }; },
  // débil
  debil_1: (k) => { const C = cast(k.PAL), P = k.PAL, x = 140, u = 1.3, o = { ...C.gpa, x, y: FLOOR, s: u, mood: "tired" }, cx = x + 40 * u; return {
    bg: k.bg.park() + bench(k, 196, 226, 90),
    subj: tilt(k, 6, x, FLOOR, fig(k, o, { arms: ["down", { x: cx, y: FLOOR - 86 }] })) + cane(k, cx + 8, FLOOR, 84) + k.D(`<path d="M${x - 30},${FLOOR - 170} q-4,8 0,12 q4,-4 0,-12Z" fill="${P.blue2}"/>`),
  }; },
  debil_2: (k) => { const P = k.PAL, x = 150, y = 200; return {
    bg: k.bg.room({ wall: P.wall, wx: 200, wy: 30 }) + k.R(0, 200, 300, 10, P.wood, 3) + k.R(0, 210, 300, 26, P.woodLL, 0) + k.flat(`<circle cx="236" cy="60" r="16" fill="${P.gold}"/>`),
    subj: k.L(`M${x - 6},${y - 60} C${x - 10},${y - 120} ${x + 50},${y - 140} ${x + 70},${y - 84}`, P.tan, 7) + k.L(`M${x + 4},${y - 60} C${x + 6},${y - 100} ${x - 50},${y - 120} ${x - 66},${y - 72}`, P.tan, 6)
      + k.E(x + 72, y - 76, 9, 20, P.brown, 10) + k.E(x + 46, y - 120, 18, 8, P.tan, 30) + k.E(x - 68, y - 64, 8, 18, P.brown, -10) + k.E(x - 40, y - 108, 16, 7, P.tan, -30) + k.E(x + 14, y - 112, 7, 14, P.yellow, 20)
      + pot(k, x, y, 74, P.red) + k.R(x - 32, y - 62, 64, 9, P.brownD, 3) + k.line(`M${x - 22},${y - 60} l8,4 l-3,4 M${x + 8},${y - 60} l-5,4 l5,4 M${x + 22},${y - 59} l-4,5`, P.ink, 1.6)
      + k.E(56, y - 4, 10, 4, P.brown, 20) + k.E(246, y - 3, 9, 4, P.tan, -15) + tilt(k, -12, 236, y, k.R(214, y - 30, 46, 28, P.gray, 6) + k.L(`M216,${y - 22} L192,${y - 40}`, P.gray, 6)),
  }; },
  rubio_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.woman, x: 100, y: FLOOR, s: 1.3, hc: P.hair.blond, top: P.blue2, skin: P.skin[0] }, h = headOf(o); return {
    bg: k.bg.park(),
    subj: glow(k, h.x, h.y + 6, h.r + 14, h.r + 18) + fig(k, o, { longer: 3.4, arms: ["down", "down"] }) + fig(k, { ...C.woman, x: 210, y: FLOOR, s: 1.22, hc: P.hair.black, top: P.red, skin: P.skin[3] }, { arms: [{ x: 158, y: 140, ex: 170, ey: 160 }, "hip"] }) + arrow(k, 30, 30, h.x - h.r - 4, h.y - h.r),
  }; },
  rubio_2: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.35, x = 130, o = { ...C.woman, x, y: FLOOR, s: u, hc: P.hair.blond, top: P.teal, skin: P.skin[0] }, h = headOf(o), bx = x + 48, by = FLOOR - 104 * u; return {
    bg: k.bg.bedroom() + k.bed(196, 236, 110, P.rose),
    subj: glow(k, h.x, h.y - 4, h.r + 10, h.r + 10) + glow(k, bx, by - 30, 24, 22) + fig(k, o, { longer: 3, arms: ["down", { x: bx + 4, y: by + 24, ex: bx - 24, ey: by + 40 }], mid: k.E(bx, by + 10, 18, 26, P.gold) + k.head({ x: bx, y: by - 26, r: 18, skin: P.skin[0], hair: "short", hc: P.hair.blond, mood: "happy" }) }),
  }; },
  // moreno
  moreno_1: (k) => { const P = k.PAL, r = 68, x = 150, y = 120; return {
    bg: k.bg.living(),
    subj: glow(k, x, y - r * .55, r * .98, r * .55) + bigFace(k, { x, y, r, hair: "short", hc: P.hair.black, skin: P.skin[1], top: P.red, eye: P.brownD, mouth: "smile" }) + k.P(`M${x - r * .85},${y - r * .2} Q${x - r * .2},${y - r * 1.5} ${x + r * .85},${y - r * .2} Q${x + r * .5},${y - r * .85} ${x - r * .85},${y - r * .2}Z`, P.hair.black) + arrow(k, 30, 30, x - r * .7, y - r * .8) + arrow(k, 270, 30, x + r * .7, y - r * .8),
  }; },
  moreno_2: (k) => { const C = cast(k.PAL), P = k.PAL; return {
    bg: k.bg.beach() + k.L(`M40,236 L56,120`, P.white, 4) + k.P(`M4,130 Q56,90 108,110 Z`, P.red2),
    subj: glow(k, 180, FLOOR - 88, 52, 104) + fig(k, { ...C.woman, x: 180, y: FLOOR, s: 1.3, skin: P.skin[3], hc: P.hair.brown, top: P.gold, mood: "laugh" }, { arms: ["hip", "wave"] })
      + fig(k, { ...C.woman, x: 76, y: FLOOR, s: 1.05, skin: P.skin[0], hc: P.hair.red, top: P.blue2, mood: "wow" }, { arms: ["down", { x: 112, y: 150, ex: 110, ey: 170 }] }) + sparkle(k, 250, 140, 1) + sparkle(k, 236, 106, .7),
  }; },
  // guapo
  guapo_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.man, x: 180, y: FLOOR, s: 1.35, top: P.navy, bottom: P.navy, hc: P.hair.black, skin: P.skin[2], mood: "wink" }, h = headOf(o); return {
    bg: k.bg.street(),
    subj: fig(k, o, { arms: ["down", "hip"], post: k.P(`M180,${FLOOR - 134} l-12,-7 v14Z M180,${FLOOR - 134} l12,-7 v14Z`, P.red2) + k.R(176, FLOOR - 138, 8, 8, P.redD, 2) }) + sparkle(k, h.x + 44, h.y - 18, 1.1) + sparkle(k, h.x - 46, h.y - 30, .8) + sparkle(k, h.x + 36, h.y + 30, .6)
      + fig(k, { ...C.woman, x: 70, y: FLOOR, s: 1.15, top: P.rose, mood: "laugh" }, { arms: [{ x: 70 - 20, y: FLOOR - 140, ex: 30, ey: FLOOR - 110 }, { x: 70 + 20, y: FLOOR - 140, ex: 110, ey: FLOOR - 110 }] }) + heart(k, 76, 50, 1.2) + heart(k, 110, 70, .8),
  }; },
  guapo_2: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.woman, x: 120, y: FLOOR, s: 1.35, top: P.purple, dress: true, bottom: P.purple, hc: P.hair.black, skin: P.skin[2] }, h = headOf(o); return {
    bg: k.bg.bedroom() + mirror(k, 206, 40, 70, 150),
    subj: fig(k, o, { arms: ["hip", "hip"], longer: 3 }) + sparkle(k, h.x - 46, h.y - 10, 1) + sparkle(k, h.x + 44, h.y - 24, .8) + sparkle(k, h.x + 50, h.y + 50, .6)
      + fig(k, { ...C.girl, x: 240, y: FLOOR, s: 1.1, mood: "laugh" }, { arms: [{ x: 210, y: 136, ex: 214, ey: 170 }, "down"] }) + heart(k, 210, 112, 1),
  }; },
  // ver
  ver_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.boy, x: 96, y: FLOOR, s: 1.35, mood: "wow" }, h = headOf(o), bx = 234, by = 70; return {
    bg: k.bg.park({ trees: false }),
    subj: k.tree(236, 236, 1.25) + k.R(200, 86, 70, 6, P.trunk, 3) + k.bird(bx, by + 2, 1.2, P.red2) + fig(k, o, { arms: ["down", { x: 150, y: 110, ex: 140, ey: 142 }] })
      + k.D(`<path d="M${h.x + 12},${h.y} L${bx - 16},${by + 4}" stroke="${P.ink}" stroke-width="2.4" stroke-dasharray="6 6" opacity=".6"/>`) + glow(k, h.x, h.y + 2, 22, 12) + glow(k, bx + 2, by, 26, 20),
  }; },
  ver_2: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.25, x = 110, y = 244, o = { ...C.gma, x, y, s: u, legs: "sit", glasses: false, mood: "tired" }, h = headOf(o), bkx = 214, bky = 132; return {
    bg: k.bg.living({ frame: true }) + k.sofa(30, 236, 150, P.teal),
    subj: fig(k, o, { arms: [{ x: bkx - 30, y: bky + 6, ex: x - 10, ey: bky + 40 }, { x: bkx + 26, y: bky + 6, ex: x + 60, ey: bky + 40 }] }) + openBook(k, bkx, bky + 20, P.blue) + k.D(`<path d="M${bkx - 24},${bky + 2} q3,-3 6,0 t6,0 t6,0 M${bkx - 24},${bky + 10} q3,-3 6,0 t6,0 t6,0 M${bkx + 6},${bky + 2} q3,-3 6,0 t6,0 t6,0 M${bkx + 6},${bky + 10} q3,-3 6,0 t6,0 t6,0" stroke="${P.gray}" stroke-width="2.4" fill="none" opacity=".7" filter="blur(0.6px)"/>`)
      + k.table(206, 196, 80, 22) + glasses(k, 248, 190, 1.1) + glow(k, 248, 190, 30, 14) + k.line(`M${h.x - 30},${h.y - 30} q-6,-10 2,-14 M${h.x + 30},${h.y - 30} q6,-10 -2,-14`, P.ink, 2.4),
  }; },
  // oír
  oir_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.woman, x: 110, y: FLOOR, s: 1.35, top: P.teal, mood: "wow" }, h = headOf(o), ex = h.x + h.r * .98; return {
    bg: k.bg.bedroom({ window: false }) + k.R(206, 0, 94, 236, P.lilac, 0) + k.R(200, 0, 12, 236, P.wall3, 0) + speaker(k, 256, 236) + k.bed(-20, 236, 90, P.rose),
    subj: glow(k, ex, h.y + 2, 14, 18) + fig(k, o, { arms: ["down", { x: ex + 6, y: h.y + 12, ex: ex + 24, ey: h.y + 50 }] }) + note(k, 232, 130, P.navy) + note(k, 196, 110, P.purple) + note(k, 168, 78, P.navy) + waves(k, 212, 160, 3, -1, P.purple),
  }; },
  oir_2: (k) => { const P = k.PAL, s = 1.15, x = 190, b = 236; return {
    bg: k.bg.room({ wall: P.wall2, window: false }) + k.door(18, 236, 70, 150) + k.flat(`<rect x="0" y="236" width="300" height="64" fill="${P.floor}"/>`),
    subj: dog2(k, x, b, s, { col: P.white, ear: P.brownD, earsUp: true }) + glow(k, x - 28 * s, b - 128 * s, 16, 26, -10) + glow(k, x + 28 * s, b - 128 * s, 16, 26, 10) + waves(k, 100, 150, 3, 1, P.red2) + k.line(`M${x + 50},${b - 170} v18 M${x + 50},${b - 144} v2`, P.red2, 5),
  }; },
  // tocar
  tocar_1: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.boy, x: 136, y: FLOOR, s: 1.2 }, m = { ...C.woman, x: 52, y: FLOOR, s: 1.25, top: P.red2, mood: "angry" }; return {
    bg: k.bg.kitchen(),
    subj: stove(k, 236, FLOOR, true) + heat(k, 236, 128) + fig(k, m, { arms: ["down", { x: 98, y: 98, ex: 96, ey: 132 }] }) + miniHand(k, 98, 96, 4, m.skin, 1.1) + fig(k, o, { arms: ["down", { x: 192, y: 176, ex: 176, ey: 150 }] }) + glow(k, 194, 176, 16, 16),
  }; },
  tocar_2: (k) => { const P = k.PAL, r = 64, x = 182, y = 116, cx = x - r * .6, cy = y + r * .4; return {
    bg: k.bg.bedroom(),
    subj: bigFace(k, { x, y, r, hair: "long", hc: P.hair.brown, skin: P.skin[1], top: P.purple, mouth: "smile", eye: P.brownD }) + k.E(84, 238, 46, 40, P.gold) + k.head({ x: 84, y: 186, r: 32, skin: P.skin[1], hair: "baby", hc: P.hair.brown, mood: "laugh" }) + k.line(`M82,152 q6,-8 12,-2`, P.hair.brown, 3)
      + k.L(`M100,214 Q${cx - 20},${cy + 50} ${cx + 4},${cy + 4}`, P.gold, 12) + glow(k, cx + 6, cy + 4, 18, 18) + k.C(cx + 6, cy + 4, 10, P.skin[1]) + heart(k, 60, 120, 1) + heart(k, 34, 100, .6),
  }; },
  // oler
  oler_1: (k) => { const C = cast(k.PAL), P = k.PAL, x = 120, u = 1.3, o = { ...C.woman, x, y: FLOOR, s: u, mood: "sleep", top: P.yellow }; return {
    bg: k.bg.outdoor({ trees: false }) + k.tree(30, 210, .7) + flowerBed(k, 10, 90, 240),
    subj: k.R(176, 176, 120, 60, P.wood, 4) + k.R(172, 170, 128, 10, P.woodL, 3) + flowers(k, 210, 172, 1.4) + flowers(k, 260, 172, 1.2) + tilt(k, 12, x, FLOOR, fig(k, o, { arms: ["down", "hip"] })) + scent(k, 190, 108, P.purple) + glow(k, 162, 82, 16, 14),
  }; },
  oler_2: (k) => { const C = cast(k.PAL), P = k.PAL, o = { ...C.man, x: 96, y: FLOOR, s: 1.3, mood: "sleep", top: P.white, bottom: P.dark }; return {
    bg: k.bg.kitchen(),
    subj: counter(k, 140, 176, 160) + k.R(150, 164, 140, 12, P.woodL, 4) + k.food.bread(184, 164, .8) + k.food.bread(254, 164, .7) + scent(k, 176, 130, P.orange) + scent(k, 246, 132, P.orange)
      + fig(k, o, { arms: ["down", { x: 150, y: 96, ex: 150, ey: 130 }], post: k.R(78, 68 - 40, 36, 20, P.white, 8) }) + glow(k, 96, FLOOR - 124 * 1.3 + 8, 12, 10),
  }; },
  // mover
  mover_1: (k) => { const P = k.PAL, s = 1.35, x = 130, b = 236, t = (a) => `M${x + 38 * s},${b - 26 * s} Q${x + 70 * s},${b - 40 * s} ${x + 74 * s + a},${b - 70 * s}`; return {
    bg: k.bg.park() + k.ball(250, 222, 14),
    subj: k.D(`<path d="${t(-34)}" stroke="${P.gold}" stroke-width="${9 * s}" fill="none" stroke-linecap="round" opacity=".35"/><path d="${t(26)}" stroke="${P.gold}" stroke-width="${9 * s}" fill="none" stroke-linecap="round" opacity=".35"/>`) + glow(k, x + 70 * s, b - 56 * s, 34, 30) + dog2(k, x, b, s, { col: P.orange, ear: P.brownD, tail: t(0) }) + k.line(`M${x + 50 * s},${b - 100 * s} q14,-8 28,0 M${x + 104 * s},${b - 80 * s} q8,10 0,22`, P.ink, 2.6),
  }; },
  mover_2: (k) => { const C = cast(k.PAL), P = k.PAL; return {
    bg: k.bg.living() + k.D(`<ellipse cx="150" cy="244" rx="80" ry="8" fill="#0002"/>`),
    subj: fig(k, { ...C.man, x: 56, y: FLOOR, s: 1.2, top: P.green, mood: "tired" }, { arms: [{ x: 92, y: 150 }, { x: 98, y: 160 }] }) + fig(k, { ...C.woman, x: 246, y: FLOOR, s: 1.2, top: P.red, mood: "tired" }, { arms: [{ x: 204, y: 160 }, { x: 210, y: 150 }] })
      + tilt(k, -4, 150, 210, k.sofa(96, 214, 108, P.purple)) + k.line(`M100,236 h-20 M120,240 h-24 M210,236 h20 M190,240 h24`, P.ink, 2.4) + k.P(`M138,70 h24 v-8 l16,14 l-16,14 v-8 h-24Z`, P.red2),
  }; },
  // cepillarse
  cepillarse_1: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.65, x = 140, o = { ...C.man, x, y: FLOOR + 50, s: u, top: P.lilac, bottom: P.lilac }, h = headOf(o), mx = h.x, my = h.y + h.r * .6; return {
    bg: bathBg(k) + k.window(206, 30, 70, 60, "#26304f") + k.flat(`<circle cx="252" cy="50" r="8" fill="#f4f1de"/><circle cx="222" cy="72" r="1.6" fill="#fff"/><circle cx="234" cy="44" r="1.4" fill="#fff"/>`),
    subj: fig(k, o, { mood: "happy", arms: ["down", { x: mx + 44, y: my + 2, ex: mx + 60, ey: my + 50 }], post: toothbrush(k, mx + 2, my + 1, 0, P.teal) + k.D(`<circle cx="${mx - 8}" cy="${my + 6}" r="5" fill="#fff"/><circle cx="${mx + 6}" cy="${my + 9}" r="4" fill="#fff"/><circle cx="${mx - 2}" cy="${my + 12}" r="3.4" fill="#fff"/>`) }) + ring(k, mx + 4, my + 4, 30, 20) + k.R(50, 230, 180, 70, P.grayL, 4) + sink(k, 140, 214, 170, false) + k.R(52, 204, 14, 12, P.blue2, 3),
  }; },
  cepillarse_2: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.3, x = 130, o = { ...C.girl, x, y: FLOOR, s: u, hair: "long", hc: P.hair.red }, h = headOf(o), bx = h.x + h.r * 1.2, by = h.y + 20; return {
    bg: k.bg.bedroom() + k.bed(196, 236, 110, P.lilac) + mirror(k, 20, 40, 50, 70),
    subj: glow(k, h.x + h.r * .9, h.y + 30, 22, 46) + fig(k, o, { longer: 3.6, arms: ["down", { x: bx + 20, y: by, ex: bx + 40, ey: by + 40 }], post: hairbrush(k, bx + 8, by, 80) }) + k.line(`M${bx + 30},${by + 20} q6,14 0,28 M${bx + 38},${by + 14} q6,14 0,28`, P.gold, 2.6),
  }; },
  // crecer
  crecer_1: (k) => { const C = cast(k.PAL), P = k.PAL, kx = 196, ko = { ...C.boy, x: kx, y: FLOOR, s: 1.2 }, top = FLOOR - 146 * 1.2 * .8; return {
    bg: k.bg.bedroom({ frame: false, wx: 26, wy: 36 }),
    subj: k.R(232, 40, 30, 196, P.paper, 3) + k.D([...Array(19)].map((_, i) => `<path d="M232,${226 - i * 10} h${i % 5 ? 8 : 16}" stroke="${P.red2}" stroke-width="2"/>`).join("")) + [[176, P.teal], [156, P.gold], [140, P.purple]].map(([y, c]) => k.R(238, FLOOR - (236 - y) * .58 - 28, 26, 5, c, 2)).join("")
      + fig(k, ko, { arms: ["down", "down"] }) + k.R(226, top - 3, 40, 6, P.red2, 2) + glow(k, 246, top, 26, 10)
      + fig(k, { ...C.woman, x: 86, y: FLOOR, s: 1.3, top: P.red }, { arms: ["down", { x: 166, y: top + 2, ex: 140, ey: top + 30 }] }) + k.L(`M166,${top + 2} L196,${top - 2}`, P.gold, 4) + k.P(`M278,200 v-90 h-8 l12,-16 l12,16 h-8 v90Z`, P.green),
  }; },
  crecer_2: (k) => { const P = k.PAL, y = 214; return {
    bg: k.bg.outdoor({ trees: false, sunX: 250 }) + k.flat(`<path d="M250,58 m-40,0 h-14 M250,58 m0,-40 v-14 M250,58 m-30,28 l-10,10 M250,58 m-30,-28 l-10,-10" stroke="${P.gold}" stroke-width="3"/>`),
    subj: plantUp(k, 50, y, 16, 34) + plantUp(k, 130, y, 50, 40) + glow(k, 220, y - 80, 40, 66) + plantUp(k, 220, y, 100, 48) + k.C(220, y - 146, 10, P.gold) + [0, 72, 144, 216, 288].map(a => k.C(220 + Math.cos(a * Math.PI / 180) * 12, y - 146 + Math.sin(a * Math.PI / 180) * 12, 8, P.red2)).join("") + k.C(220, y - 146, 7, P.gold)
      + k.P(`M30,260 h200 v-8 l20,14 l-20,14 v-8 h-200Z`, P.green),
  }; },
  // ¡ay!
  ay_1: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.3, x = 140, o = { ...C.man, x, y: FLOOR, s: u, mood: "wow", top: P.blue2 }, hx = 70, hy = 70; return {
    bg: k.bg.room({ wall: P.wall, window: false }) + k.frame(200, 160, 70, 60) + k.flat(`<rect x="196" y="228" width="80" height="8" fill="${P.woodL}"/>`) + k.C(240, 90, 3, P.grayD),
    subj: fig(k, o, { arms: [{ x: hx, y: hy + 10, ex: 82, ey: 140 }, { x: x + 54, y: FLOOR - 70, ex: x + 46, ey: FLOOR - 100 }] }) + k.C(hx, hy - 4, 7, P.red2) + glow(k, hx, hy, 22, 22) + pain(k, hx, hy) + hammer(k, x + 54, FLOOR - 66, 20),
  }; },
  ay_2: (k) => { const C = cast(k.PAL), P = k.PAL, u = 1.3, x = 150, y = 244, o = { ...C.woman, x, y, s: u, mood: "wow", top: P.red2, bottom: P.skin[1], shoes: P.skin[1], skin: P.skin[1] }; return {
    bg: k.bg.beach(),
    subj: fig(k, o, { arms: [{ x: x + 16, y: y - 100 * u, ex: x - 30, ey: y - 70 * u }, { x: x - 16, y: y - 100 * u, ex: x + 30, ey: y - 70 * u }], post: k.R(x - 17 * u, y - 56 * u, 34 * u, 14 * u, P.red2, 6) })
      + k.D(`<path d="M0,${y - 12} q25,-8 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 V300 H0Z" fill="${P.blue2}" opacity=".75"/>`) + k.line(`M${x - 56},90 l-8,8 l8,8 l-8,8 M${x + 56},90 l8,8 l-8,8 l8,8 M${x - 64},150 l-8,8 l8,8 M${x + 64},150 l8,8 l-8,8`, P.blue, 3) + drops(k, [[x - 40, 60], [x + 44, 64]], P.blueL),
  }; },
  // de pie
  de_pie_1: (k) => { const C = cast(k.PAL), P = k.PAL, t = { ...C.man, x: 236, y: FLOOR, s: 1.35, top: P.green, glasses: true }; return {
    bg: k.bg.classroom(),
    subj: glow(k, 236, FLOOR - 98, 44, 110) + fig(k, t, { arms: [{ x: 196, y: 96, ex: 196, ey: 130 }, "down"] }) + fig(k, { ...C.girl, x: 62, y: FLOOR, s: 1.1, legs: "sit" }, { arms: ["down", "down"] }) + deskKid(k, 62, FLOOR) + fig(k, { ...C.boy, x: 146, y: FLOOR, s: 1.1, legs: "sit" }, { arms: ["down", "down"] }) + deskKid(k, 146, FLOOR),
  }; },
  de_pie_2: (k) => { const C = cast(k.PAL), P = k.PAL, a = { ...C.man, x: 116, y: FLOOR, s: 1.25, top: P.orange }, b = { ...C.woman, x: 200, y: FLOOR, s: 1.2, top: P.teal }, ha = handOf(a, 0, "up"), hb = handOf(b, 1, "up"); return {
    bg: busBg(k),
    subj: k.R(0, 150, 50, 50, P.blue, 8) + k.R(0, 196, 54, 14, P.blue, 6) + fig(k, { ...C.gma, x: 22, y: 250, s: 1, legs: "sit" }, { arms: ["down", "down"] })
      + k.R(250, 150, 50, 50, P.blue, 8) + k.R(246, 196, 54, 14, P.blue, 6) + fig(k, { ...C.boy, x: 278, y: 250, s: 1, legs: "sit" }, { arms: ["down", "down"] })
      + glow(k, 116, FLOOR - 82, 36, 96) + glow(k, 200, FLOOR - 82, 34, 92)
      + k.line(`M${ha.x},30 v${ha.y - 40} M${hb.x},30 v${hb.y - 40}`, P.dark, 2.4) + k.L(`M${ha.x - 8},${ha.y - 10} a8,8 0 1 0 16,0 a8,8 0 1 0 -16,0 M${hb.x - 8},${hb.y - 10} a8,8 0 1 0 16,0 a8,8 0 1 0 -16,0`, P.dark, 3)
      + fig(k, a, { arms: ["up", "down"] }) + fig(k, b, { arms: ["down", "up"] }),
  }; },
  // ambos
  ambos_1: (k) => { const C = cast(k.PAL), P = k.PAL; return {
    bg: gymBg(k),
    subj: fig(k, { ...C.woman, x: 104, y: FLOOR, s: 1.35, top: P.red2, hair: "pony", hc: P.hair.black, mood: "laugh" }, { glowArms: true, arms: ["up", "up"] }) + fig(k, { ...C.boy, x: 226, y: FLOOR, s: 1.15, top: P.blue2 }, { glowArms: true, arms: ["up", "up"] }),
  }; },
  ambos_2: (k) => { const C = cast(k.PAL), P = k.PAL, a = { ...C.boy, x: 96, y: FLOOR, s: 1.3, hc: P.hair.red, skin: P.skin[0], top: P.green }, b = { ...C.girl, x: 206, y: FLOOR, s: 1.3, hc: P.hair.red, skin: P.skin[0], top: P.gold }, ha = headOf(a), hb = headOf(b); return {
    bg: k.bg.park() + bench(k, 0, 230, 40),
    subj: glow(k, ha.x, ha.y - 8, ha.r + 12, ha.r * .9) + glow(k, hb.x, hb.y - 8, hb.r + 12, hb.r * .9) + fig(k, a, { arms: ["down", { x: 150, y: 150 }] }) + fig(k, b, { arms: [{ x: 152, y: 150 }, "down"] }) + arrow(k, 30, 30, ha.x - ha.r, ha.y - ha.r) + arrow(k, 270, 30, hb.x + hb.r, hb.y - hb.r),
  }; },
};
