// Scenes for the "salud" group. Helpers first (cast, people with free arms, medical props, settings), then one function per sentence.
// Gentle and non-graphic: sickness is shown with the kit's "sick" mood, red cheeks, thermometers, tissues and plasters.
// Every colour comes from the kit's PAL; sizes and looks live in the constants below so they can be retuned in one place.

const FLOOR = 236;
const ENDS = { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [6, 112], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70, 1], head: [14, 140] };
const LOOK = { fever: 0.45, puff: 0.85, pain: 3.2, cross: "red2", pharmacy: "leaf" };

// ---------- the cast ----------
const cast = (P) => {
  const H = P.hair;
  return {
    man: { hair: "short", hc: H.brown, top: P.blue, bottom: P.dark, skin: P.skin[1] },
    dad: { hair: "short", hc: H.black, top: P.orange, bottom: P.navy, skin: P.skin[2], beard: true },
    woman: { hair: "long", hc: H.brown, top: P.red, bottom: P.navy, skin: P.skin[1] },
    mom: { hair: "bun", hc: H.black, top: P.purple, bottom: P.navy, skin: P.skin[3] },
    boy: { age: "kid", hair: "short", hc: H.black, top: P.teal, bottom: P.blue, skin: P.skin[2] },
    girl: { age: "kid", hair: "pony", hc: H.brown, top: P.pink, bottom: P.purple, skin: P.skin[0] },
    gpa: { hair: "bald", hc: H.white, glasses: true, must: true, top: P.tan, bottom: P.grayD, skin: P.skin[0] },
    gma: { hair: "bun", hc: H.gray, glasses: true, top: P.lilac, dress: true, bottom: P.purple, skin: P.skin[1] },
    doc: { hair: "short", hc: H.black, top: P.white, bottom: P.blue2, skin: P.skin[3], glasses: true, coat: true },
    docW: { hair: "pony", hc: H.red, top: P.white, bottom: P.blue2, skin: P.skin[0], coat: true },
    nurse: { hair: "bun", hc: H.brown, top: P.blueL, bottom: P.blueL, skin: P.skin[1], cap: true },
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
function arm(k, o, i, a) {
  if (a === "none") return "";
  const u = unit(o), h = handOf(o, i, a), sleeve = o.sleeve || o.top || k.PAL.blue;
  return k.L(armPath(o, i, a), sleeve, 11 * u) + k.C(h.x, h.y, 6 * u, o.skin || k.PAL.skin[0]);
}
// a person: pre (behind), kit body and head, coat/cap extras, mid (held against body), arms, post (in front)
function fig(k, base, o = {}) {
  const P = k.PAL, p = { ...base, ...o }, arms = p.arms || ["down", "down"], u = unit(p), h = headOf(p);
  let pre = p.pre || "", strands = "", extra = "";
  if (p.hair === "long") { const len = p.longer || 2.2; p.hair = "short"; pre += k.C(h.x, h.y - h.r * .1, h.r * 1.08, p.hc); strands = [h.x - h.r * 1.2, h.x + h.r * .76].map(sx => k.R(sx, h.y - h.r * .2, h.r * .44, h.r * len, p.hc, h.r * .22)).join(""); }
  if (p.coat) extra += coatBits(k, p.x, p.y, u);
  if (p.cap) extra += k.R(h.x - h.r * .7, h.y - h.r * 1.32, h.r * 1.4, h.r * .55, P.white, 4) + cross(k, h.x, h.y - h.r * 1.05, h.r * .1);
  if (p.fever) extra += feverFace(k, h);
  if (p.shorts) extra += k.R(p.x - 17 * u, p.y - 56 * u, 34 * u, 22 * u, p.shorts, 5 * u);
  const body = k.person({ ...p, arms: [], bottom: p.shorts ? p.skin : p.bottom });
  return pre + body + strands + extra + (p.mid || "") + arms.map((a, i) => arm(k, p, i, a)).join("") + (p.post || "");
}
const tilt = (k, deg, x, y, s) => k.g(`rotate(${deg} ${x} ${y})`, s);

// a doctor's coat: lapels, pocket with pen, stethoscope, red-cross badge
function coatBits(k, x, y, u) {
  const P = k.PAL;
  return k.line(`M${x - 10 * u},${y - 99 * u} L${x - 3 * u},${y - 70 * u} M${x + 10 * u},${y - 99 * u} L${x + 3 * u},${y - 70 * u} M${x},${y - 70 * u} V${y - 46 * u}`, P.grayL, 2.4 * u)
    + k.R(x + 8 * u, y - 72 * u, 11 * u, 10 * u, P.paper, 2) + k.R(x + 10 * u, y - 80 * u, 3 * u, 10 * u, P.blue, 1)
    + k.L(`M${x - 12 * u},${y - 99 * u} Q${x - 16 * u},${y - 80 * u} ${x - 10 * u},${y - 66 * u}`, P.dark, 3 * u) + k.L(`M${x + 12 * u},${y - 99 * u} Q${x + 2 * u},${y - 86 * u} ${x - 6 * u},${y - 82 * u}`, P.dark, 3 * u)
    + k.C(x - 10 * u, y - 64 * u, 5 * u, P.grayD) + cross(k, x - 13 * u, y - 86 * u, 2 * u);
}
const feverFace = (k, h) => k.D(`<circle cx="${h.x - h.r * .55}" cy="${h.y + h.r * .38}" r="${h.r * .24}" fill="${k.PAL.red2}" opacity="${LOOK.fever}"/><circle cx="${h.x + h.r * .55}" cy="${h.y + h.r * .38}" r="${h.r * .24}" fill="${k.PAL.red2}" opacity="${LOOK.fever}"/>`);

// ---------- symbols (details: never part of a sticker's border) ----------
const cross = (k, x, y, s = 4, c) => { c = c || k.PAL[LOOK.cross]; return k.R(x - s, y - 3 * s, 2 * s, 6 * s, c, s * .3) + k.R(x - 3 * s, y - s, 6 * s, 2 * s, c, s * .3); };
const crossSign = (k, x, y, s = 8, bg, c) => k.R(x - 5 * s, y - 5 * s, 10 * s, 10 * s, bg || k.PAL.white, s) + cross(k, x, y, s * 1.2, c);
const pain = (k, x, y, r = 16, c) => k.line([0, 1, 2, 3, 4].map(i => { const a = (-150 + i * 30) * Math.PI / 180, x1 = x + Math.cos(a) * r, y1 = y + Math.sin(a) * r, x2 = x + Math.cos(a) * (r + 10), y2 = y + Math.sin(a) * (r + 10); return `M${x1},${y1} L${x2},${y2}`; }).join(" "), c || k.PAL.red2, LOOK.pain);
const painAt = (k, x, y, r = 12, c) => k.line([0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 + .3, x1 = x + Math.cos(a) * r, y1 = y + Math.sin(a) * r, x2 = x + Math.cos(a) * (r + 9), y2 = y + Math.sin(a) * (r + 9); return `M${x1},${y1} L${x2},${y2}`; }).join(" "), c || k.PAL.red2, LOOK.pain);
const puffs = (k, x, y, dir = 1, s = 1) => k.D([[14, 0, 7], [30, -6, 9], [50, -2, 11]].map(([dx, dy, r]) => `<circle cx="${x + dir * dx * s}" cy="${y + dy * s}" r="${r * s}" fill="${k.PAL.grayL}" opacity="${LOOK.puff}"/>`).join("")) + k.line(`M${x + dir * 8 * s},${y - 12 * s} l${dir * 10 * s},-6 M${x + dir * 8 * s},${y + 10 * s} l${dir * 10 * s},6`, k.PAL.grayD, 2.4);
const burst = (k, x, y, dir = 1, s = 1) => k.line([-40, -20, 0, 20, 40].map(a => { const r = a * Math.PI / 180; return `M${x + dir * Math.cos(r) * 14 * s},${y + Math.sin(r) * 14 * s} L${x + dir * Math.cos(r) * 34 * s},${y + Math.sin(r) * 34 * s}`; }).join(" "), k.PAL.blue2, 3) + k.D([[40, -10], [44, 8], [36, 20], [48, -22]].map(([dx, dy]) => `<circle cx="${x + dir * dx * s}" cy="${y + dy * s}" r="${2.4 * s}" fill="${k.PAL.blueL}"/>`).join(""));
const sweat = (k, pts) => k.D(pts.map(([x, y, s = 1]) => `<path d="M${x},${y - 7 * s} q${5 * s},${7 * s} 0,${11 * s} q${-5 * s},${-4 * s} 0,${-11 * s}Z" fill="${k.PAL.blue2}"/>`).join(""));
const star = (k, x, y, r = 6, c) => k.D(`<path d="${[...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return `${i ? "L" : "M"}${x + Math.cos(a) * q},${y + Math.sin(a) * q}`; }).join("")}Z" fill="${c || k.PAL.gold}"/>`);
const dizzy = (k, x, y, s = 1) => k.line(`M${x},${y} m-4,0 a4,4 0 1 1 8,0 a8,8 0 1 1 -16,0 a12,12 0 1 1 24,0`, k.PAL.purple, 2.6) + star(k, x - 30 * s, y + 6 * s, 7 * s) + star(k, x + 32 * s, y + 2 * s, 6 * s) + star(k, x + 6 * s, y - 22 * s, 5 * s);
const zzz = (k, x, y, s = 1) => k.line([[0, 0, 10], [14, -16, 13], [32, -36, 16]].map(([dx, dy, w]) => `M${x + dx * s},${y + dy * s} h${w * s} l${-w * s},${w * s} h${w * s}`).join(" "), k.PAL.blue, 2.8);
const qmark = (k, x, y, size = 34, c) => k.D(`<circle cx="${x}" cy="${y - size * .35}" r="${size * .55}" fill="${k.PAL.paper}" opacity=".9"/>`) + k.text(x, y, "?", size, c || k.PAL.blue);
const breath = (k, x, y, dir = -1) => k.line(`M${x + dir * 60},${y - 10} q${-dir * 14},-10 ${-dir * 26},0 t${-dir * 26},0 M${x + dir * 56},${y + 8} q${-dir * 12},8 ${-dir * 24},0 t${-dir * 22},2`, k.PAL.blue2, 3);
const thumbDown = (k, x, y, skin) => k.R(x - 4, y + 2, 9, 18, skin, 4) + k.R(x - 11, y - 10, 22, 18, skin, 6) + k.line(`M${x - 6},${y - 3} h12 M${x - 6},${y + 3} h12`, "#0002", 1.6);
const thumbUp = (k, x, y, skin) => k.R(x - 9, y - 7, 18, 16, skin, 5) + k.R(x - 4, y - 20, 8, 14, skin, 4);

// ---------- medical props ----------
// a stick thermometer: (x, y) is the red bulb, len along the angle
const thermo = (k, x, y, len = 40, rot = 0, w = 8) => tilt(k, rot, x, y, k.R(x, y - w / 2, len, w, k.PAL.white, w / 2) + k.C(x, y, w * .8, k.PAL.red2) + k.D(`<path d="M${x},${y} H${x + len * .62}" stroke="${k.PAL.red2}" stroke-width="${w * .35}" stroke-linecap="round"/>` + [.3, .45, .6, .75].map(t => `<path d="M${x + len * t},${y - w / 2 + 1} v${w * .3}" stroke="${k.PAL.gray}" stroke-width="1"/>`).join("")));
// a digital thermometer with a reading
const digiThermo = (k, x, y, s = 1, reading = "39,0°", rot = 0) => tilt(k, rot, x, y, k.R(x - 60 * s, y - 14 * s, 110 * s, 28 * s, k.PAL.white, 14 * s) + k.R(x + 44 * s, y - 4 * s, 30 * s, 8 * s, k.PAL.grayL, 4 * s) + k.R(x - 46 * s, y - 9 * s, 62 * s, 18 * s, "#cfe3c8", 3) + k.C(x + 30 * s, y, 5 * s, k.PAL.blue2) + k.text(x - 15 * s, y + 6 * s, reading, 15 * s, k.PAL.redD));
const pill = (k, x, y, s = 1, rot = 0, c) => tilt(k, rot, x, y, k.R(x - 13 * s, y - 6 * s, 15 * s, 12 * s, c || k.PAL.red2, 6 * s) + k.R(x - 1 * s, y - 6 * s, 14 * s, 12 * s, k.PAL.white, 6 * s));
const tablet = (k, x, y, s = 1) => k.E(x, y, 13 * s, 8 * s, k.PAL.white) + k.line(`M${x - 7 * s},${y} h${14 * s}`, k.PAL.grayL, 2 * s);
const bottle = (k, x, y, s = 1, c, label = true) => k.R(x - 14 * s, y - 42 * s, 28 * s, 42 * s, c || k.PAL.orange, 5 * s) + k.R(x - 12 * s, y - 54 * s, 24 * s, 13 * s, k.PAL.white, 3 * s)
  + (label ? k.R(x - 11 * s, y - 32 * s, 22 * s, 18 * s, k.PAL.paper, 2) + cross(k, x, y - 23 * s, 2.2 * s) : "");
const syrup = (k, x, y, s = 1, fruit = false) => k.P(`M${x - 20 * s},${y} v${-48 * s} q0,${-10 * s} ${10 * s},${-14 * s} v${-10 * s} h${20 * s} v${10 * s} q${10 * s},${4 * s} ${10 * s},${14 * s} v${48 * s}Z`, k.PAL.brownD) + k.R(x - 11 * s, y - 84 * s, 22 * s, 12 * s, k.PAL.red2, 3) + k.R(x - 16 * s, y - 46 * s, 32 * s, 30 * s, k.PAL.paper, 3)
  + (fruit ? strawberry(k, x, y - 30 * s, .55 * s) : cross(k, x, y - 31 * s, 3 * s));
const spoon = (k, x, y, s = 1, rot = 0, full = false) => tilt(k, rot, x, y, k.R(x, y - 3 * s, 46 * s, 6 * s, k.PAL.gray, 3 * s) + k.E(x - 6 * s, y, 12 * s, 8 * s, k.PAL.grayL) + (full ? k.D(`<ellipse cx="${x - 6 * s}" cy="${y}" rx="${8 * s}" ry="${5 * s}" fill="${k.PAL.redD}"/>`) : ""));
const strawberry = (k, x, y, s = 1) => k.P(`M${x},${y + 22 * s} C${x - 22 * s},${y + 6 * s} ${x - 20 * s},${y - 14 * s} ${x},${y - 12 * s} C${x + 20 * s},${y - 14 * s} ${x + 22 * s},${y + 6 * s} ${x},${y + 22 * s}Z`, k.PAL.red2) + k.P(`M${x - 12 * s},${y - 12 * s} l${6 * s},${-8 * s} l${6 * s},${5 * s} l${6 * s},${-5 * s} l${6 * s},${8 * s}Z`, k.PAL.leaf) + k.D([[-7, -2], [5, -3], [-2, 7], [8, 8], [-8, 9]].map(([dx, dy]) => `<ellipse cx="${x + dx * s}" cy="${y + dy * s}" rx="${1.4 * s}" ry="${2 * s}" fill="${k.PAL.gold}"/>`).join(""));
const plaster = (k, x, y, w = 30, rot = 0) => tilt(k, rot, x, y, k.R(x - w / 2, y - w * .17, w, w * .34, k.PAL.tan, w * .17) + k.R(x - w * .17, y - w * .14, w * .34, w * .28, k.PAL.cream, 2) + k.D([-1, 1].map(sg => `<circle cx="${x + sg * w * .33}" cy="${y}" r="1" fill="${k.PAL.brown}"/>`).join("")));
const plasterBox = (k, x, y) => k.R(x - 24, y - 30, 48, 30, k.PAL.white, 4) + cross(k, x, y - 15, 3.2) + plaster(k, x + 14, y - 34, 22, -25);
const syringe = (k, x, y, s = 1, rot = 0) => tilt(k, rot, x, y, k.R(x, y - 6 * s, 34 * s, 12 * s, k.PAL.blueL, 3) + k.R(x + 6 * s, y - 4 * s, 16 * s, 8 * s, k.PAL.teal, 2) + k.R(x + 34 * s, y - 2 * s, 14 * s, 4 * s, k.PAL.gray, 2) + k.R(x + 46 * s, y - 9 * s, 5 * s, 18 * s, k.PAL.gray, 2) + k.line(`M${x},${y} h${-12 * s}`, k.PAL.grayD, 1.6));
const tissueBox = (k, x, y, c) => k.R(x - 24, y - 24, 48, 24, c || k.PAL.blueL, 4) + k.P(`M${x - 12},${y - 22} q4,-18 12,-14 q8,-8 12,12Z`, k.PAL.white);
const tissue = (k, x, y, s = 1) => k.P(`M${x - 10 * s},${y + 8 * s} q${-6 * s},${-14 * s} ${2 * s},${-18 * s} q${8 * s},${-6 * s} ${14 * s},${2 * s} q${6 * s},${10 * s} ${-2 * s},${16 * s}Z`, k.PAL.white);
const mug = (k, x, y, c, steam = true) => k.cup(x, y, c || k.PAL.teal, steam);
const honey = (k, x, y) => k.R(x - 18, y - 32, 36, 32, k.PAL.gold, 8) + k.R(x - 20, y - 40, 40, 10, k.PAL.woodL, 4) + k.R(x - 12, y - 24, 24, 14, k.PAL.paper, 3) + k.line(`M${x + 18},${y - 46} l14,-14`, k.PAL.woodL, 4);
const glassW = (k, x, y, s = 1) => k.food.water(x, y, s);
const tube = (k, x, y, s = 1, rot = 0) => tilt(k, rot, x, y, k.R(x - 5 * s, y - 30 * s, 10 * s, 30 * s, k.PAL.white, 5 * s) + k.R(x - 4 * s, y - 16 * s, 8 * s, 15 * s, k.PAL.red2, 4 * s) + k.R(x - 6 * s, y - 34 * s, 12 * s, 6 * s, k.PAL.purple, 2));
const tubeRack = (k, x, y) => k.R(x - 34, y - 16, 68, 16, k.PAL.grayL, 3) + [-22, -8, 6, 20].map(d => tube(k, x + d, y - 6, .9)).join("");
const paper = (k, x, y, w = 50, h = 64, rx = false, rot = 0) => tilt(k, rot, x + w / 2, y + h / 2, k.R(x, y, w, h, k.PAL.white, 3) + (rx ? k.text(x + w * .3, y + h * .32, "Rx", w * .32, k.PAL.blue) : "") + k.line([.5, .64, .78].map(t => `M${x + 8},${y + h * t} h${w - 16}`).join(" "), k.PAL.grayL, 2.4));
const pen = (k, x, y, rot = 40) => tilt(k, rot, x, y, k.R(x - 2, y - 30, 5, 30, k.PAL.blue, 2) + k.P(`M${x - 2},${y} h5 l-2.5,7Z`, k.PAL.ink));
const phone = (k, x, y, s = 1, rot = 0) => tilt(k, rot, x, y, k.R(x - 9 * s, y - 16 * s, 18 * s, 32 * s, k.PAL.dark, 4 * s) + k.R(x - 7 * s, y - 13 * s, 14 * s, 24 * s, k.PAL.blueL, 2));
const sling = (k, x, y, u = 1) => k.L(`M${x + 14 * u},${y - 100 * u} L${x - 20 * u},${y - 66 * u}`, k.PAL.blue, 6 * u) + k.P(`M${x - 26 * u},${y - 76 * u} L${x + 24 * u},${y - 80 * u} L${x + 4 * u},${y - 58 * u}Z`, k.PAL.blue) + k.L(`M${x + 22 * u},${y - 82 * u} L${x - 22 * u},${y - 72 * u}`, k.PAL.white, 13 * u) + k.C(x - 22 * u, y - 72 * u, 6 * u, k.PAL.skin[1]);
const crutch = (k, x, y, h = 120, lean = 0) => k.L(`M${x + lean},${y - h} L${x},${y}`, k.PAL.grayD, 5) + k.R(x + lean - 12, y - h - 6, 24, 8, k.PAL.dark, 4) + k.R(x + lean * .5 - 8, y - h * .55, 16, 6, k.PAL.dark, 3);
const scarf = (k, x, y, w, c) => k.R(x - w / 2, y - 7, w, 15, c, 7) + k.R(x + w * .1, y + 2, 13, 40, c, 4) + k.D(`<path d="M${x + w * .1 + 2},${y + 18} h9 M${x + w * .1 + 2},${y + 30} h9" stroke="${k.PAL.paper}" stroke-width="3"/>`);
const beanie = (k, h, c) => k.P(`M${h.x - h.r * 1.02},${h.y - h.r * .2} A${h.r * 1.02},${h.r * 1.08} 0 0 1 ${h.x + h.r * 1.02},${h.y - h.r * .2}Z`, c) + k.R(h.x - h.r * 1.06, h.y - h.r * .36, h.r * 2.12, h.r * .3, k.PAL.paper, 4) + k.C(h.x, h.y - h.r * 1.12, h.r * .2, k.PAL.paper);
const wetCloth = (k, h) => k.R(h.x - h.r * .7, h.y - h.r * .78, h.r * 1.4, h.r * .36, k.PAL.blueL, 4);
const flowersVase = (k, x, y, s = 1) => k.L(`M${x},${y - 30 * s} L${x - 14 * s},${y - 70 * s} M${x},${y - 30 * s} L${x},${y - 78 * s} M${x},${y - 30 * s} L${x + 14 * s},${y - 70 * s}`, k.PAL.leafD, 3 * s)
  + [[-14, -72, k.PAL.red2], [0, -80, k.PAL.gold], [14, -72, k.PAL.rose]].map(([dx, dy, c]) => [0, 72, 144, 216, 288].map(a => k.C(x + dx * s + Math.cos(a * Math.PI / 180) * 6 * s, y + dy * s + Math.sin(a * Math.PI / 180) * 6 * s, 5 * s, c)).join("") + k.C(x + dx * s, y + dy * s, 4 * s, k.PAL.orange)).join("")
  + k.P(`M${x - 13 * s},${y - 34 * s} h${26 * s} l${-4 * s},${34 * s} h${-18 * s}Z`, k.PAL.blue2);
const bouquet = (k, x, y, s = 1) => k.L(`M${x},${y} L${x - 12 * s},${y - 36 * s} M${x},${y} L${x},${y - 42 * s} M${x},${y} L${x + 12 * s},${y - 36 * s}`, k.PAL.leafD, 3 * s)
  + [[-12, -38, k.PAL.red2], [0, -44, k.PAL.gold], [12, -38, k.PAL.rose]].map(([dx, dy, c]) => [0, 72, 144, 216, 288].map(a => k.C(x + dx * s + Math.cos(a * Math.PI / 180) * 6 * s, y + dy * s + Math.sin(a * Math.PI / 180) * 6 * s, 5 * s, c)).join("") + k.C(x + dx * s, y + dy * s, 4 * s, k.PAL.orange)).join("")
  + k.P(`M${x - 12 * s},${y - 14 * s} L${x + 12 * s},${y - 14 * s} L${x + 3 * s},${y + 8 * s} h${-6 * s}Z`, k.PAL.lilac);
const nightstand = (k, x, y = FLOOR, w = 50) => k.R(x, y - 56, w, 56, k.PAL.woodL, 4) + k.R(x + 5, y - 40, w - 10, 16, k.PAL.woodLL, 3) + k.C(x + w / 2, y - 32, 2.5, k.PAL.wood);
const deskT = (k, x, y, w = 140, h = 80) => k.R(x, y - h, w, 12, k.PAL.woodL, 3) + k.R(x + 8, y - h + 12, 12, h - 12, k.PAL.wood, 2) + k.R(x + w - 20, y - h + 12, 12, h - 12, k.PAL.wood, 2);
const stool = (k, x, y = FLOOR, c) => k.R(x - 26, y - 56, 52, 10, c || k.PAL.teal, 4) + k.R(x - 4, y - 46, 8, 40, k.PAL.grayD, 2) + k.E(x, y - 4, 22, 5, k.PAL.grayD);
const fruitBowl = (k, x, y, s = 1) => k.food.banana(x + 6 * s, y - 30 * s, .7 * s) + k.food.apple(x - 26 * s, y - 34 * s, .55 * s) + k.C(x + 28 * s, y - 34 * s, 17 * s, k.PAL.orange) + k.D(`<circle cx="${x + 28 * s}" cy="${y - 34 * s}" r="${12 * s}" fill="none" stroke="#f2a65a" stroke-width="2" stroke-dasharray="3 4"/>`) + strawberry(k, x - 2 * s, y - 40 * s, .6 * s)
  + k.P(`M${x - 50 * s},${y - 30 * s} h${100 * s} q${-4 * s},${30 * s} ${-36 * s},${30 * s} h${-28 * s} q${-32 * s},0 ${-36 * s},${-30 * s}Z`, k.PAL.blue2);
const tooth = (k, x, y, s = 1) => k.P(`M${x - 20 * s},${y - 24 * s} q${10 * s},${-8 * s} ${20 * s},0 q${10 * s},${-8 * s} ${20 * s},0 q${6 * s},${16 * s} ${-4 * s},${30 * s} l${-4 * s},${22 * s} q${-4 * s},${4 * s} ${-6 * s},${-4 * s} l${-6 * s},${-14 * s} l${-6 * s},${14 * s} q${-2 * s},${8 * s} ${-6 * s},${4 * s} l${-4 * s},${-22 * s} q${-10 * s},${-14 * s} ${-4 * s},${-30 * s}Z`, k.PAL.white);
const heartIcon = (k, x, y, s = 1, c) => k.P(`M${x},${y + 18 * s} C${x - 32 * s},${y - 2 * s} ${x - 22 * s},${y - 34 * s} ${x},${y - 16 * s} C${x + 22 * s},${y - 34 * s} ${x + 32 * s},${y - 2 * s} ${x},${y + 18 * s}Z`, c || k.PAL.red2);
const beat = (k, x, y, w = 60, c) => k.line(`M${x},${y} h${w * .3} l${w * .07},${-14} l${w * .1},${26} l${w * .08},${-20} l${w * .05},${8} h${w * .4}`, c || k.PAL.red2, 3);
const clockAt = (k, x, y, r = 22, hr = 10, min = 0) => { const ha = (hr % 12 + min / 60) * Math.PI / 6, ma = min * Math.PI / 30; return k.C(x, y, r, k.PAL.paper) + k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${k.PAL.dark}" stroke-width="3.5"/>` + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${x + Math.sin(a) * r * .78}" cy="${y - Math.cos(a) * r * .78}" r="1.5" fill="${k.PAL.dark}"/>`; }).join("") + `<path d="M${x},${y} L${x + Math.sin(ha) * r * .5},${y - Math.cos(ha) * r * .5} M${x},${y} L${x + Math.sin(ma) * r * .75},${y - Math.cos(ma) * r * .75}" stroke="${k.PAL.dark}" stroke-width="3" stroke-linecap="round"/>`); };
const bike = (k, x, y, c, s = 1) => k.C(x - 34 * s, y - 22 * s, 22 * s, k.PAL.dark) + k.C(x + 34 * s, y - 22 * s, 22 * s, k.PAL.dark) + k.D(`<circle cx="${x - 34 * s}" cy="${y - 22 * s}" r="${16 * s}" fill="${k.PAL.grayL}"/><circle cx="${x + 34 * s}" cy="${y - 22 * s}" r="${16 * s}" fill="${k.PAL.grayL}"/>`)
  + k.L(`M${x - 34 * s},${y - 22 * s} L${x - 6 * s},${y - 54 * s} L${x + 24 * s},${y - 54 * s} L${x + 34 * s},${y - 22 * s} M${x - 34 * s},${y - 22 * s} L${x},${y - 22 * s} L${x + 24 * s},${y - 54 * s} M${x},${y - 22 * s} L${x - 10 * s},${y - 62 * s}`, c || k.PAL.red2, 5 * s) + k.R(x - 20 * s, y - 66 * s, 22 * s, 6 * s, k.PAL.dark, 3) + k.L(`M${x + 24 * s},${y - 54 * s} l${-4 * s},${-14 * s} h${12 * s}`, k.PAL.dark, 4 * s);
const busStop = (k, x, y = FLOOR) => k.R(x - 3, y - 170, 6, 170, k.PAL.grayD, 2) + k.C(x, y - 176, 20, k.PAL.blue) + k.text(x, y - 170, "BUS", 12, k.PAL.white) + k.R(x + 20, y - 46, 80, 8, k.PAL.woodL, 3) + k.R(x + 28, y - 38, 6, 38, k.PAL.dark, 2) + k.R(x + 86, y - 38, 6, 38, k.PAL.dark, 2);
const ivPole = (k, x, y = FLOOR) => k.R(x - 2, y - 190, 4, 190, k.PAL.gray, 2) + k.E(x, y - 2, 18, 4, k.PAL.grayD) + k.L(`M${x - 14},${y - 186} h28`, k.PAL.gray, 3) + k.R(x - 24, y - 186, 20, 32, k.PAL.blueL, 6) + k.line(`M${x - 14},${y - 154} q0,40 -30,70`, k.PAL.grayL, 2);
const monitor = (k, x, y) => k.R(x, y, 62, 44, k.PAL.dark, 5) + k.R(x + 4, y + 4, 54, 36, "#203b30", 3) + beat(k, x + 6, y + 24, 50, "#6ee07a");
const wheel = (k, x, y, r = 30) => k.C(x, y, r, k.PAL.dark) + k.C(x, y, r * .72, k.PAL.grayL) + k.D(`<path d="M${x - r * .7},${y} H${x + r * .7} M${x},${y - r * .7} V${y + r * .7}" stroke="${k.PAL.gray}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * .16}" fill="${k.PAL.grayD}"/>`);
const ambulance = (k, x, y, s = 1, lights = true) => {
  const P = k.PAL;
  return k.R(x - 80 * s, y - 92 * s, 104 * s, 78 * s, P.white, 6) + k.P(`M${x + 24 * s},${y - 14 * s} V${y - 72 * s} h${28 * s} l${22 * s},${26 * s} q${8 * s},${2 * s} ${8 * s},${12 * s} V${y - 14 * s}Z`, P.white)
    + k.P(`M${x + 30 * s},${y - 66 * s} h${20 * s} l${17 * s},${20 * s} h${-37 * s}Z`, P.blueL) + k.R(x - 80 * s, y - 40 * s, 162 * s, 10 * s, P.red2, 0) + crossSign(k, x - 28 * s, y - 64 * s, 3.4 * s, P.white)
    + (lights ? k.R(x - 50 * s, y - 102 * s, 18 * s, 10 * s, P.red2, 3) + k.R(x - 30 * s, y - 102 * s, 18 * s, 10 * s, P.blue2, 3) + k.D(`<path d="M${x - 46 * s},${y - 106 * s} l-6,-8 M${x - 16 * s},${y - 106 * s} l6,-8 M${x - 31 * s},${y - 108 * s} v-10" stroke="${P.gold}" stroke-width="3" stroke-linecap="round"/>`) : "")
    + k.C(x - 52 * s, y - 14 * s, 15 * s, P.dark) + k.C(x + 48 * s, y - 14 * s, 15 * s, P.dark) + k.D(`<circle cx="${x - 52 * s}" cy="${y - 14 * s}" r="${6 * s}" fill="${P.grayL}"/><circle cx="${x + 48 * s}" cy="${y - 14 * s}" r="${6 * s}" fill="${P.grayL}"/>`);
};
const boat = (k, x, y, c) => k.P(`M${x - 100},${y - 40} h200 l-30,40 h-140Z`, c || k.PAL.red2) + k.R(x - 100, y - 46, 200, 8, k.PAL.white, 3) + k.R(x + 30, y - 100, 50, 54, k.PAL.white, 4) + k.R(x + 38, y - 90, 14, 14, k.PAL.blueL, 2) + k.R(x + 58, y - 90, 14, 14, k.PAL.blueL, 2) + k.C(x - 60, y - 24, 8, k.PAL.white) + k.D(`<circle cx="${x - 60}" cy="${y - 24}" r="4" fill="${k.PAL.red2}"/>`);
const calendarPage = (k, x, y, w = 110, h = 120, head = "LUNES", day = "12") => k.R(x, y, w, h, k.PAL.white, 5) + k.R(x, y, w, 30, k.PAL.red2, 5) + k.text(x + w / 2, y + 21, head, 16, k.PAL.white) + k.text(x + w / 2, y + 82, day, 44, k.PAL.ink) + k.D(`<circle cx="${x + w / 2}" cy="${y + 68}" r="30" fill="none" stroke="${k.PAL.red2}" stroke-width="4"/>`) + cross(k, x + w - 18, y + h - 18, 3.4);
const card = (k, x, y, w, h, c) => k.R(x, y, w, h, c || k.PAL.cream, 6);
const ball = (k, x, y, r = 16) => k.C(x, y, r, k.PAL.white) + k.D(`<path d="M${x},${y - 6} l6,4 -2,7 h-8 l-2,-7Z" fill="${k.PAL.ink}"/><path d="M${x},${y - r} v${r - 6} M${x + 6},${y - 2} l${r - 6},-4 M${x - 6},${y - 2} l${-r + 6},-4 M${x - 4},${y + 5} l-5,${r - 6} M${x + 4},${y + 5} l5,${r - 6}" stroke="${k.PAL.ink}" stroke-width="1.6"/>`);
const goal = (k, x, y, w = 120, h = 70) => k.L(`M${x},${y} V${y - h} H${x + w} V${y}`, k.PAL.white, 6) + k.line([...Array(7)].map((_, i) => `M${x + i * w / 6},${y - h} V${y}`).join(" ") + [1, 2, 3].map(i => ` M${x},${y - i * h / 4} H${x + w}`).join(""), "#ffffff99", 1.5);
const box = (k, x, y, w = 60, h = 46) => k.R(x, y - h, w, h, k.PAL.tan, 3) + k.line(`M${x},${y - h + 12} H${x + w} M${x + w / 2},${y - h} V${y - h + 12}`, k.PAL.brown, 2.4);
const shoe = (k, x, y, c) => k.P(`M${x - 18},${y} v-10 q0,-8 8,-8 h8 q6,6 14,6 q8,0 8,8 v4Z`, c || k.PAL.red2) + k.R(x - 20, y - 3, 42, 5, k.PAL.white, 2);
const cat = (k, x, y, s, c) => k.cat(x, y, s, c);
const waterBottle = (k, x, y, s = 1) => k.R(x - 8 * s, y - 34 * s, 16 * s, 34 * s, k.PAL.blue2, 5 * s) + k.R(x - 5 * s, y - 40 * s, 10 * s, 7 * s, k.PAL.white, 2);
const stick = (k, x, y, h = 100) => k.L(`M${x},${y} L${x},${y - h} q0,-10 10,-10`, k.PAL.brown, 5);
const snowFlakes = (k, pts) => k.D(pts.map(([x, y, r = 3]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join(""));
const SNOW = [[30, 40], [70, 90, 4], [120, 30], [160, 70, 2.5], [210, 40, 4], [260, 100], [40, 140, 2.5], [280, 30, 2.5], [190, 120, 3], [100, 130, 2]];

// patient lying in bed: bed, body under blanket, head on pillow, optional arms on the blanket
function inBed(k, o) {
  const P = k.PAL, { x = 40, w = 210, y = FLOOR, blanket = P.purple, head = {}, hands = false, sit = false, bedC } = o;
  let g = k.bed(x, y, w, blanket);
  if (bedC) g = k.R(x - 6, y - 110, 18, 110, bedC, 4) + g.slice(0);
  const hx = x + (sit ? 48 : 38), hy = y - (sit ? 128 : 100), r = head.r || 21, skin = head.skin || P.skin[0];
  if (sit) g += k.R(hx - 24, hy + 14, 48, 50, head.top || P.blue, 14);
  g += k.R(x + 46, y - 92, w * .5, 34, blanket, 14);
  const hd = { x: hx, y: hy, r, ...head };
  g += k.head(hd) + (head.fever ? feverFace(k, hd) : "");
  g += k.R(x + 40, y - 84, w - 40, 30, blanket, 12) + k.D(`<path d="M${x + 44},${y - 78} h${w - 50}" stroke="${P.paper}" stroke-width="5" opacity=".7"/>`);
  if (hands) g += k.C(hx + 26, y - 76, 7, skin) + k.C(hx + 48, y - 74, 7, skin);
  return g;
}

// ---------- settings ----------
const clinic = (k, o = {}) => k.bg.room({ wall: k.PAL.wallBlue, floor: k.PAL.tile, window: o.window ?? false, wx: o.wx, wy: o.wy })
  + (o.poster === false ? "" : k.R(o.px ?? 24, 36, 56, 64, k.PAL.white, 4) + cross(k, (o.px ?? 24) + 28, 68, 6))
  + (o.cabinet === false ? "" : k.R(236, 120, 56, 116, k.PAL.white, 4) + k.R(242, 128, 44, 46, k.PAL.blueL, 2) + k.D(`<path d="M242,151 h44" stroke="#fff" stroke-width="3"/>`) + bottle(k, 254, 150, .4, k.PAL.orange) + bottle(k, 272, 150, .4, k.PAL.teal) + k.R(242, 184, 44, 44, k.PAL.grayL, 3));
const hospRoom = (k, o = {}) => k.bg.room({ wall: k.PAL.wallGreen, floor: k.PAL.tile, wx: o.wx ?? 120, wy: 30 }) + k.line(`M10,24 H290`, k.PAL.gray, 3) + k.R(10, 24, 26, 150, k.PAL.blueL, 6);
const bathroom = (k) => `<rect width="300" height="300" fill="${k.PAL.wallBlue}"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 30},120 V236" stroke="#fff" stroke-width="1.5" opacity=".7"/>`).join("") + `<path d="M0,120 H300 M0,150 H300 M0,180 H300 M0,210 H300" stroke="#fff" stroke-width="1.5" opacity=".7"/>` + `<rect y="236" width="300" height="64" fill="${k.PAL.tile}"/>`;
const pharmacy = (k) => `<rect width="300" height="300" fill="${k.PAL.wall3}"/>` + [70, 120].map(y => `<rect x="10" y="${y}" width="280" height="7" fill="${k.PAL.woodL}"/>` + [...Array(10)].map((_, i) => `<rect x="${18 + i * 27}" y="${y - 24}" width="17" height="24" rx="4" fill="${[k.PAL.white, k.PAL.orange, k.PAL.teal, k.PAL.white, k.PAL.blue2, k.PAL.pink][(i + y) % 6]}"/>`).join("")).join("") + crossSign(k, 150, 26, 2.2, k.PAL.white, k.PAL[LOOK.pharmacy]) + `<rect y="236" width="300" height="64" fill="${k.PAL.tile}"/>`;
const counter = (k, y = 176) => k.R(0, y, 300, 12, k.PAL.woodL, 2) + k.R(6, y + 12, 288, FLOOR - y - 12, k.PAL.white, 2) + cross(k, 60, y + 32, 6, k.PAL[LOOK.pharmacy]);
const waiting = (k) => clinic(k, { cabinet: false }) + clockAt(k, 150, 60, 22, 10, 0) + k.door(240, FLOOR, 54, 150, k.PAL.white) + cross(k, 267, 120, 5);
const winter = (k) => `<rect width="300" height="300" fill="${k.PAL.grayL}"/>` + `<path d="M0,214 C80,196 170,226 300,204 V300 H0Z" fill="${k.PAL.white}"/>` + `<path d="M0,246 C100,232 200,260 300,240 V300 H0Z" fill="#eef3f7"/>` + k.tree(32, 214, .6) + snowFlakes(k, SNOW);
const field = (k) => k.bg.outdoor({ trees: false }) + k.flat(`<path d="M0,226 H300 M40,226 l-30,74 M260,226 l30,74" stroke="#fff" stroke-width="3" opacity=".8"/>`);
const office = (k) => k.bg.room({ wall: k.PAL.wall3, frame: true });

export default {
  // la enfermera
  la_enfermera_1: (k) => { const C = cast(k.PAL), P = k.PAL, n = { ...C.nurse, x: 196, y: FLOOR, s: 1.15 }, b = { ...C.boy, x: 96, y: FLOOR, s: 1.15, legs: "sit", mood: "sick", fever: true }, hb = headOf(b); return {
    bg: clinic(k, { px: 30 }) + stool(k, 96, FLOOR, P.teal),
    subj: fig(k, b, { arms: ["hold", "down"] }) + thermo(k, hb.x + 4, hb.y + hb.r * .62, 34, -10, 7) + fig(k, n, { arms: [{ x: hb.x + 46, y: hb.y + 14, ex: 150, ey: 150 }, "hip"] }) + k.R(n.x + 20, n.y - 120, 28, 36, P.woodL, 3) + k.R(n.x + 24, n.y - 114, 20, 26, P.white, 2),
  }; },
  la_enfermera_2: (k) => { const C = cast(k.PAL), P = k.PAL, n = { ...C.nurse, x: 200, y: FLOOR, s: 1.1 }, g = { ...C.gpa, x: 112, y: FLOOR - 12, s: 1.05, legs: "sit" }; return {
    bg: hospRoom(k, { wx: 200 }) + k.plant(268, FLOOR, .8),
    subj: fig(k, n, { arms: [{ x: 152, y: FLOOR - 128 }, { x: 150, y: FLOOR - 132, ex: 176, ey: FLOOR - 110 }] })
      + k.R(84, FLOOR - 140, 56, 74, P.blue, 8) + k.L(`M140,${FLOOR - 136} L152,${FLOOR - 130}`, P.dark, 5)
      + wheel(k, 70, FLOOR - 32, 32) + fig(k, g, { arms: ["hold", "hold"] }) + k.R(84, FLOOR - 70, 56, 8, P.dark, 3) + wheel(k, 156, FLOOR - 32, 32) + k.C(118, FLOOR - 6, 6, P.dark),
  }; },
  // la medicina
  la_medicina_1: (k) => { const P = k.PAL; return {
    bg: bathroom(k) + k.R(40, 180, 110, 18, P.white, 8) + k.R(70, 198, 50, 38, P.grayL, 4) + k.R(90, 156, 10, 24, P.gray, 3) + k.R(228, 150, 40, 8, P.gray, 3) + k.R(232, 158, 32, 54, P.teal, 3),
    subj: k.R(90, 30, 140, 122, P.white, 6) + k.R(98, 38, 124, 106, P.cream, 3) + k.R(98, 88, 124, 6, P.woodL, 2) + k.P(`M90,30 L56,42 L56,140 L90,152Z`, P.blueL) + cross(k, 160, 22, 5)
      + bottle(k, 118, 88, .8, P.orange) + bottle(k, 152, 88, .8, P.teal) + syrup(k, 194, 88, .52) + bottle(k, 118, 144, .7, P.white) + pill(k, 160, 132, 1.1, -15) + k.R(178, 118, 34, 26, P.white, 3) + cross(k, 195, 131, 3),
  }; },
  la_medicina_2: (k) => { const C = cast(k.PAL), P = k.PAL, d = { ...C.doc, x: 92, y: FLOOR, s: 1.12 }, w = { ...C.woman, x: 210, y: FLOOR, s: 1.12, top: P.gold }; return {
    bg: clinic(k, { cabinet: false, px: 230 }) + k.plant(30, FLOOR, .8),
    subj: fig(k, d, { arms: ["down", { x: 150, y: FLOOR - 108 }] }) + fig(k, w, { arms: [{ x: 162, y: FLOOR - 104 }, "down"] }) + bottle(k, 156, FLOOR - 96, 1.1, P.orange),
  }; },
  // la pastilla
  la_pastilla_1: (k) => { const C = cast(k.PAL), P = k.PAL, m = { ...C.man, x: 150, y: FLOOR, s: 1.25, top: P.teal, mood: "wow" }, h = headOf(m); return {
    bg: k.bg.kitchen() + k.R(0, 190, 70, 46, P.woodL, 3) + k.R(230, 190, 70, 46, P.woodL, 3) + bottle(k, 260, 190, .7, P.orange),
    subj: fig(k, m, { arms: [{ x: h.x - 22, y: h.y + 26, ex: h.x - 58, ey: h.y + 70 }, { x: h.x + 62, y: h.y + 50 }] }) + pill(k, h.x - 22, h.y + 18, 1.2, -30) + glassW(k, h.x + 64, h.y + 62, 1.05),
  }; },
  la_pastilla_2: (k) => { const P = k.PAL; return {
    bg: k.bg.living({ window: true }) + k.lamp(262, FLOOR),
    subj: k.table(50, 150, 200, 64) + pill(k, 88, 138, 2, -20) + pill(k, 148, 136, 2, 10) + pill(k, 206, 138, 2, -5, P.blue2) + bottle(k, 236, 150, .55, P.orange),
  }; },
  // el dolor
  el_dolor_1: (k) => { const C = cast(k.PAL), P = k.PAL, w = { ...C.woman, x: 150, y: FLOOR, s: 1.3, mood: "sad", top: P.teal }, h = headOf(w); return {
    bg: office(k) + deskT(k, 210, FLOOR, 90, 90) + k.R(226, FLOOR - 140, 54, 40, P.dark, 4) + k.R(230, FLOOR - 136, 46, 32, P.blueL, 2) + k.R(248, FLOOR - 100, 10, 10, P.dark, 1),
    subj: fig(k, w, { arms: [{ x: h.x - h.r * 1.05, y: h.y - h.r * .5 }, { x: h.x + h.r * 1.05, y: h.y - h.r * .5 }] }) + pain(k, h.x, h.y - 4, h.r + 12),
  }; },
  el_dolor_2: (k) => { const C = cast(k.PAL), P = k.PAL, d = { ...C.dad, x: 140, y: FLOOR, s: 1.25, mood: "sad" }, h = headOf(d); return {
    bg: k.bg.living({ wx: 200 }) + box(k, 230, FLOOR - 46, 50, 40),
    subj: fig(k, d, { arms: ["back", "back"] }) + painAt(k, d.x + 44, FLOOR - 82, 10) + box(k, 200, FLOOR, 76, 58),
  }; },
  // la fiebre
  la_fiebre_1: (k) => { const C = cast(k.PAL), P = k.PAL, hd = { ...C.boy, r: 23, mood: "sick", fever: true }; return {
    bg: k.bg.bedroom() + nightstand(k, 246) + glassW(k, 270, FLOOR - 56, .7) + thermo(k, 252, FLOOR - 62, 22, -10, 5),
    subj: inBed(k, { x: 36, w: 200, blanket: P.blue2, head: hd }) + wetCloth(k, { x: 78, y: FLOOR - 104, r: 23 }) + sweat(k, [[54, FLOOR - 120], [108, FLOOR - 118, .8]]),
  }; },
  la_fiebre_2: (k) => { const C = cast(k.PAL), P = k.PAL, m = { ...C.mom, x: 236, y: FLOOR, s: 1.1 }, gh = { x: 62, y: FLOOR - 112, r: 22, skin: P.skin[3], hair: "pony", hc: P.hair.black, mood: "sick" }; return {
    bg: k.bg.living({ wx: 120, frame: false }),
    subj: k.sofa(30, FLOOR, 170, P.gold) + k.C(gh.x, gh.y, 28, P.white) + k.head(gh) + feverFace(k, gh) + k.R(80, FLOOR - 110, 112, 40, P.lilac, 16) + sweat(k, [[42, FLOOR - 140]])
      + fig(k, m, { arms: [{ x: 196, y: FLOOR - 126 }, "hip"] }) + digiThermo(k, 186, FLOOR - 136, .5, "39°", -10),
  }; },
  // la tos
  la_tos_1: (k) => { const C = cast(k.PAL), P = k.PAL, w = { ...C.woman, x: 128, y: FLOOR, s: 1.2, mood: "sick", top: P.lilac }, h = headOf(w); return {
    bg: k.bg.kitchen(),
    subj: fig(k, w, { arms: [{ x: h.x - 12, y: h.y + 34 }, { x: h.x + 50, y: FLOOR - 104 }] }) + puffs(k, h.x - 20, h.y + 14, -1) + mug(k, h.x + 54, FLOOR - 96, P.teal, true)
      + k.table(180, 170, 110, 54) + honey(k, 246, 170) + k.R(196, 160, 30, 10, P.cream, 3),
  }; },
  la_tos_2: (k) => { const C = cast(k.PAL), P = k.PAL, t = { ...C.man, x: 214, y: FLOOR, s: 1.15, top: P.green, mood: "sick", glasses: true }, h = headOf(t); return {
    bg: k.bg.classroom() + k.text(115, 92, "2 + 2 = 4", 22, P.white),
    subj: fig(k, t, { arms: [{ x: h.x - 10, y: h.y + 32 }, "down"] }) + puffs(k, h.x - 22, h.y + 12, -1, 1.1)
      + [40, 108].map((x, i) => k.R(x - 26, FLOOR - 6, 52, 70, [P.orange, P.purple][i], 14) + k.head({ x, y: FLOOR - 26, r: 22, hair: "short", hc: [P.hair.black, P.hair.blond][i], face: "back" })).join(""),
  }; },
  // el resfriado
  el_resfriado_1: (k) => { const C = cast(k.PAL), P = k.PAL, gh = { x: 104, y: 124, r: 26, skin: P.skin[1], hair: "short", hc: P.hair.brown, mood: "sick" }; return {
    bg: k.bg.living({ wx: 214 }) + k.table(204, 186, 80, 36) + mug(k, 228, 186, P.red) + tissueBox(k, 262, 186),
    subj: k.sofa(40, FLOOR, 150, P.teal) + k.P(`M64,${FLOOR - 34} Q60,150 104,140 Q148,150 146,${FLOOR - 34}Z`, P.red2) + k.head(gh) + k.C(104, 134, 6, P.red) + scarf(k, 104, 150, 46, P.gold) + tissue(k, 136, 168, 1.2) + k.C(140, 172, 7, P.skin[1])
      + tissue(k, 40, FLOOR + 14) + tissue(k, 70, FLOOR + 22, .9),
  }; },
  el_resfriado_2: (k) => { const C = cast(k.PAL), P = k.PAL, b = { ...C.boy, x: 150, y: FLOOR, s: 1.3, top: P.red2, mood: "sick", bottom: P.navy }, h = headOf(b); return {
    bg: winter(k) + k.C(250, 210, 24, P.white) + k.C(250, 172, 17, P.white) + k.D(`<circle cx="245" cy="168" r="2" fill="${P.ink}"/><circle cx="255" cy="168" r="2" fill="${P.ink}"/><path d="M250,174 l12,3 -12,2Z" fill="${P.orange}"/>`),
    subj: fig(k, b, { arms: [{ x: h.x - 6, y: h.y + 24 }, "down"] }) + tissue(k, h.x - 6, h.y + 20, 1.1) + beanie(k, h, P.blue) + scarf(k, h.x, h.y + h.r + 8, 50, P.gold) + k.C(h.x + 1, h.y + 6, 5, P.red),
  }; },
  // la herida
  la_herida_1: (k) => { const C = cast(k.PAL), P = k.PAL, b = { ...C.girl, x: 138, y: FLOOR, s: 1.35, shorts: P.blue, mood: "sad", top: P.gold }, u = unit(b); return {
    bg: k.bg.park() + k.g(`rotate(-12 236 236)`, bike(k, 236, 236, P.teal, .9)),
    subj: fig(k, b, { arms: [{ x: b.x - 22, y: FLOOR - 30 * u }, "down"] }) + k.line(`M${b.x + 4},${FLOOR - 26 * u} l10,-3 M${b.x + 5},${FLOOR - 22 * u} l9,-2`, P.red2, 2.4) + k.D(`<circle cx="${b.x + 9}" cy="${FLOOR - 24 * u}" r="12" fill="none" stroke="${P.gold}" stroke-width="3"/>`),
  }; },
  la_herida_2: (k) => { const C = cast(k.PAL), P = k.PAL, n = { ...C.nurse, x: 214, y: FLOOR, s: 1.1 }, m = { ...C.man, x: 104, y: FLOOR, s: 1.1, legs: "sit", top: P.gold, mood: "tired" }; return {
    bg: clinic(k, { cabinet: false, px: 236 }) + stool(k, 104) + k.R(14, 180, 40, 56, P.white, 3) + plasterBox(k, 34, 180),
    subj: fig(k, m, { arms: ["down", { x: 160, y: FLOOR - 106, ex: 140, ey: FLOOR - 92 }] }) + k.line(`M140,${FLOOR - 101} l10,-2 M141,${FLOOR - 97} l9,-1`, P.red2, 2.2)
      + fig(k, n, { arms: [{ x: 160, y: FLOOR - 112 }, "hip"] }) + k.E(158, FLOOR - 114, 9, 7, P.white) + bottle(k, 258, FLOOR - 70, .8, P.teal),
  }; },
  // la sangre
  la_sangre_1: (k) => { const C = cast(k.PAL), P = k.PAL, m = { ...C.man, x: 130, y: FLOOR, s: 1.25, top: P.blue2, mood: "sad" }, h = headOf(m), hx = h.x + 58, hy = h.y + 4; return {
    bg: k.bg.kitchen() + k.R(170, 196, 130, 40, P.woodL, 3) + k.R(186, 186, 80, 10, P.woodLL, 3) + k.C(214, 180, 12, P.red2) + k.R(236, 180, 36, 6, P.gray, 3) + k.R(266, 179, 18, 8, P.dark, 3),
    subj: fig(k, m, { arms: ["down", { x: hx, y: hy, ex: hx + 10, ey: hy + 50 }] }) + k.R(hx - 3, hy - 22, 7, 20, m.skin, 3.5) + k.D(`<path d="M${hx + 6},${hy - 18} q5,7 0,11 q-5,-4 0,-11Z" fill="${P.red2}"/><circle cx="${hx}" cy="${hy - 16}" r="18" fill="none" stroke="${P.gold}" stroke-width="3"/>`),
  }; },
  la_sangre_2: (k) => { const C = cast(k.PAL), P = k.PAL, n = { ...C.nurse, x: 214, y: FLOOR, s: 1.1 }, w = { ...C.woman, x: 96, y: FLOOR, s: 1.1, legs: "sit", top: P.pink }; return {
    bg: clinic(k, { cabinet: false, px: 236 }) + k.R(12, 170, 54, 66, P.white, 3) + tubeRack(k, 39, 170),
    subj: fig(k, w, { arms: ["down", { x: 162, y: FLOOR - 104, ex: 140, ey: FLOOR - 88 }] }) + k.R(122, FLOOR - 106, 14, 10, P.blue2, 2)
      + fig(k, n, { arms: [{ x: 166, y: FLOOR - 118 }, "hip"] }) + tube(k, 170, FLOOR - 112, 1.2, 0) + k.D(`<circle cx="170" cy="${FLOOR - 128}" r="24" fill="none" stroke="${P.gold}" stroke-width="3"/>`),
  }; },
  // la ambulancia
  la_ambulancia_1: (k) => { const P = k.PAL; return {
    bg: `<rect width="300" height="300" fill="${P.sky}"/>` + k.R(40, 40, 220, 196, P.cream, 4) + [0, 1, 2, 3].map(c => [0, 1].map(r => k.R(56 + c * 52, 62 + r * 44, 32, 28, P.blueL, 2)).join("")).join("") + crossSign(k, 150, 30, 2.4, P.white) + k.R(126, 166, 48, 70, P.blueL, 2) + `<rect y="236" width="300" height="64" fill="#8d8f94"/>` + k.text(150, 158, "HOSPITAL", 14, P.blue),
    subj: ambulance(k, 140, 270, 1.05),
  }; },
  la_ambulancia_2: (k) => { const C = cast(k.PAL), P = k.PAL, w = { ...C.woman, x: 196, y: 250, s: 1.15, top: P.teal, mood: "wow" }, h = headOf(w), m = { ...C.man, x: 82, y: 260, s: .95, legs: "sit", mood: "sad", top: P.orange }; return {
    bg: k.bg.street() + k.g(`translate(60 -10) scale(.45)`, ambulance(k, 120, 250, 1)) ,
    subj: fig(k, m, { arms: [{ x: 70, y: 222 }, { x: 94, y: 224 }] }) + painAt(k, 82, 244, 10) + fig(k, w, { arms: ["hip", { x: h.x + h.r + 4, y: h.y + 2 }] }) + phone(k, h.x + h.r + 4, h.y - 2, 1, 10),
  }; },
  // la cita
  la_cita_1: (k) => { const C = cast(k.PAL), P = k.PAL, w = { ...C.mom, x: 80, y: FLOOR, s: 1.2, top: P.teal }; return {
    bg: k.bg.kitchen() + k.R(250, 120, 50, 116, P.white, 4),
    subj: calendarPage(k, 132, 46, 124, 140, "LUNES", "12") + fig(k, w, { arms: ["hip", { x: 136, y: 110 }] }),
  }; },
  la_cita_2: (k) => { const C = cast(k.PAL), P = k.PAL, w = { ...C.man, x: 120, y: FLOOR, s: 1.2, top: P.purple, mood: "wow" }, h = headOf(w); return {
    bg: waiting(k),
    subj: clockAt(k, 150, 60, 30, 10, 0) + fig(k, w, { arms: [{ x: h.x + 52, y: h.y + 40 }, "down"] }) + card(k, h.x + 34, h.y + 14, 64, 42, P.white) + k.text(h.x + 66, h.y + 42, "10:00", 15, P.blue) + cross(k, h.x + 88, h.y + 22, 2.4),
  }; },
  // la receta
  la_receta_1: (k) => { const C = cast(k.PAL), P = k.PAL, d = { ...C.doc, x: 104, y: FLOOR, s: 1.1, legs: "sit" }; return {
    bg: clinic(k, { px: 36 }) ,
    subj: fig(k, d, { arms: [{ x: 132, y: FLOOR - 82 }, { x: 160, y: FLOOR - 84 }] }) + deskT(k, 70, FLOOR, 170, 70) + paper(k, 122, FLOOR - 104, 58, 34, false) + k.text(140, FLOOR - 82, "Rx", 16, P.blue) + pen(k, 160, FLOOR - 82, 30),
  }; },
  la_receta_2: (k) => { const C = cast(k.PAL), P = k.PAL, ph = { ...C.docW, x: 92, y: 200, s: 1, top: P.white }, w = { ...C.man, x: 214, y: FLOOR + 30, s: 1.15, top: P.orange }; return {
    bg: pharmacy(k),
    subj: fig(k, ph, { arms: ["down", { x: 140, y: 140 }] }) + counter(k, 176) + fig(k, w, { arms: [{ x: 168, y: 142 }, "down"] }) + paper(k, 136, 116, 40, 50, true, -8),
  }; },
  // el dentista
  el_dentista_1: (k) => { const C = cast(k.PAL), P = k.PAL, d = { ...C.docW, x: 222, y: FLOOR, s: 1.1 }, ph = { x: 90, y: 128, r: 24, skin: P.skin[2], hair: "short", hc: P.hair.black, mood: "wow" }; return {
    bg: clinic(k, { cabinet: false, px: 30 }) + k.L(`M150,0 V40 L110,70`, P.gray, 6) + k.E(110, 74, 22, 10, P.gold) + k.D(`<path d="M96,84 L80,110 M124,84 L140,110" stroke="${P.sun}" stroke-width="4" opacity=".8"/>`),
    subj: k.P(`M50,110 L74,104 L124,190 L100,198Z`, P.teal) + k.R(100, 180, 110, 18, P.teal, 8) + k.R(150, 198, 10, 34, P.grayD, 2) + k.E(155, 232, 34, 6, P.grayD)
      + k.P(`M78,146 L118,138 L150,186 L210,182 L210,196 L136,200Z`, P.gold) + k.R(186, 176, 34, 14, P.navy, 6) + k.head(ph) + k.D(`<rect x="85" y="139" width="10" height="4" rx="1" fill="#fff"/>`)
      + fig(k, d, { arms: [{ x: 112, y: 146, ex: 160, ey: 150 }, "hip"] }) + k.line(`M112,146 L100,143`, P.gray, 3) + k.D(`<circle cx="98" cy="142" r="3.5" fill="${P.grayL}" stroke="${P.gray}" stroke-width="1.5"/>`),
  }; },
  el_dentista_2: (k) => { const C = cast(k.PAL), P = k.PAL, d = { ...C.docW, x: 218, y: FLOOR, s: 1.12 }, m = { ...C.mom, x: 110, y: FLOOR, s: 1.12 }, b = { ...C.boy, x: 66, y: FLOOR, s: 1.05, mood: "sad" }; return {
    bg: clinic(k, { cabinet: false, poster: false }) + k.R(150, 30, 70, 74, P.blue2, 6) + tooth(k, 185, 74, .9),
    subj: fig(k, b, { arms: ["down", { x: 92, y: FLOOR - 72 }] }) + fig(k, m, { arms: [{ x: 76, y: FLOOR - 104 }, "down"] }) + fig(k, d, { arms: ["wave", "down"] }) + k.line(`M44,${FLOOR - 140} l-6,-10 M58,${FLOOR - 148} v-12 M30,${FLOOR - 126} l-10,-4`, P.blue2, 3),
  }; },
  // el termómetro
  el_termometro_1: (k) => { const C = cast(k.PAL), P = k.PAL, hd = { ...C.girl, r: 20, mood: "sick", fever: true }, m = { ...C.mom, x: 236, y: FLOOR, s: 1.12 }; return {
    bg: k.bg.bedroom({ wx: 30, frame: false }),
    subj: inBed(k, { x: 24, w: 150, blanket: P.rose, head: hd }) + fig(k, m, { arms: ["hip", { x: 186, y: 104, ex: 214, ey: 150 }] }) + digiThermo(k, 140, 96, 1.2, "39,0°", -6),
  }; },
  el_termometro_2: (k) => { const C = cast(k.PAL), P = k.PAL, g = { ...C.gma, x: 150, y: FLOOR, s: 1.25, legs: "sit", mood: "sick" }, h = headOf(g); return {
    bg: k.bg.living({ wx: 210, frame: true }),
    subj: k.R(80, FLOOR - 160, 140, 110, P.red, 22) + k.R(66, FLOOR - 100, 34, 80, P.red, 12) + k.R(200, FLOOR - 100, 34, 80, P.red, 12) + k.R(90, FLOOR - 70, 120, 40, P.red, 10)
      + fig(k, g, { arms: ["hold", "hold"] }) + thermo(k, h.x + 4, h.y + h.r * .62, 40, -14, 8) + k.R(96, FLOOR - 36, 108, 36, P.red2, 4),
  }; },
  // la tirita
  la_tirita_1: (k) => { const C = cast(k.PAL), P = k.PAL, b = { ...C.boy, x: 98, y: FLOOR - 12, s: 1.2, legs: "sit", shorts: P.blue, mood: "sad", top: P.gold }, m = { ...C.mom, x: 208, y: FLOOR, s: 1.15 }, u = unit(b); return {
    bg: bathroom(k) + k.R(230, 60, 56, 70, P.woodL, 10) + k.R(236, 66, 44, 58, P.blueL, 8),
    subj: k.R(20, FLOOR - 66, 156, 66, P.white, 12) + fig(k, b, { arms: ["hold", "down"] }) + k.line(`M${b.x + 4},${b.y - 47 * u} l8,-2`, P.red2, 2) + fig(k, m, { arms: [{ x: b.x + 22, y: b.y - 50 * u }, "down"] }) + plaster(k, b.x + 12, b.y - 47 * u, 24, -10) + plasterBox(k, 236, FLOOR),
  }; },
  la_tirita_2: (k) => { const C = cast(k.PAL), P = k.PAL, f = { ...C.dad, x: 150, y: FLOOR, s: 1.3, top: P.red2, bottom: P.white, beard: false, shorts: P.white }, h = headOf(f); return {
    bg: field(k) + goal(k, 20, 214, 110, 70),
    subj: fig(k, f, { arms: ["out", "hip"] }) + k.text(h.x, FLOOR - 82, "9", 30, P.white) + plaster(k, h.x + 2, h.y - h.r * .55, 26, 30) + plaster(k, h.x + 2, h.y - h.r * .55, 26, -30) + ball(k, 214, FLOOR - 8, 18),
  }; },
  // la salud
  la_salud_1: (k) => { const C = cast(k.PAL), P = k.PAL, g = { ...C.girl, x: 218, y: FLOOR, s: 1.25, mood: "laugh" }, h = headOf(g); return {
    bg: k.bg.kitchen(),
    subj: k.table(20, 176, 150, 46) + fruitBowl(k, 92, 176, 1.15) + fig(k, g, { arms: ["up", "hip"] }) + heartIcon(k, 132, 70, 1, P.red2) + k.L(`M120,70 h24 M132,58 v24`, P.white, 4),
  }; },
  la_salud_2: (k) => { const C = cast(k.PAL), P = k.PAL, d = { ...C.doc, x: 220, y: FLOOR, s: 1.12 }, h = headOf(d); return {
    bg: clinic(k, { poster: false, cabinet: false }) + [40, 86].map((x, i) => k.chair(x, FLOOR, P.teal)).join(""),
    subj: k.R(30, 34, 150, 130, P.white, 6) + heartIcon(k, 105, 92, 1.6, P.red2) + beat(k, 46, 140, 120, P.red2) + fig(k, d, { arms: [{ x: 180, y: 96 }, "down"] }),
  }; },
  // el jarabe
  el_jarabe_1: (k) => { const C = cast(k.PAL), P = k.PAL, hd = { ...C.boy, r: 22, mood: "wow", fever: true }, m = { ...C.mom, x: 210, y: FLOOR, s: 1.12 }; return {
    bg: k.bg.bedroom({ wx: 214 }),
    subj: inBed(k, { x: 30, w: 150, blanket: P.blue2, head: hd, sit: true }) + fig(k, m, { arms: [{ x: 132, y: FLOOR - 102, ex: 160, ey: FLOOR - 80 }, { x: 246, y: FLOOR - 92 }] }) + spoon(k, 114, FLOOR - 100, 1, -10, true) + syrup(k, 252, FLOOR - 70, .6),
  }; },
  el_jarabe_2: (k) => { const C = cast(k.PAL), P = k.PAL, g = { ...C.girl, x: 92, y: FLOOR, s: 1.25, mood: "laugh" }, h = headOf(g); return {
    bg: k.bg.kitchen(),
    subj: k.table(140, 170, 150, 66) + syrup(k, 200, 170, 1.15, true) + strawberry(k, 258, 154, .8) + strawberry(k, 238, 160, .6) + fig(k, g, { arms: [{ x: h.x + 26, y: h.y + 30 }, "down"] }) + spoon(k, h.x + 16, h.y + 26, .9, 50, true),
  }; },
  // el paciente
  el_paciente_1: (k) => { const C = cast(k.PAL), P = k.PAL, hd = { ...C.man, r: 22, mood: "tired" }; return {
    bg: hospRoom(k, { wx: 200 }) + monitor(k, 212, 100) + k.R(238, 144, 10, 92, P.gray, 2) + flowersVase(k, 46, 236, .8),
    subj: ivPole(k, 64) + inBed(k, { x: 80, w: 190, blanket: P.blueL, head: hd, hands: true }) + k.R(258, FLOOR - 120, 16, 64, P.grayL, 4),
  }; },
  el_paciente_2: (k) => { const C = cast(k.PAL), P = k.PAL, a = { ...C.man, x: 60, y: FLOOR, s: 1, legs: "sit", top: P.orange, mood: "sad" }, b = { ...C.gma, x: 150, y: FLOOR, s: 1, legs: "sit", mood: "sick" }, c = { ...C.boy, x: 236, y: FLOOR, s: 1.05, legs: "sit", mood: "sick", fever: true }, hb = headOf(b); return {
    bg: waiting(k),
    subj: k.R(14, FLOOR - 60, 272, 10, P.teal, 4) + [40, 140, 250].map(x => k.R(x, FLOOR - 50, 8, 50, P.grayD, 2)).join("")
      + fig(k, a, { arms: ["hold", "none"] }) + sling(k, a.x, a.y, 1) + fig(k, b, { arms: [{ x: hb.x - 8, y: hb.y + 30 }, "hold"] }) + tissue(k, hb.x - 8, hb.y + 26) + fig(k, c, { arms: ["hold", "hold"] }) + sweat(k, [[c.x + 26, FLOOR - 120]]),
  }; },
  // la gripe
  la_gripe_1: (k) => { const C = cast(k.PAL), P = k.PAL, hd = { ...C.woman, hair: "short", r: 23, mood: "sick", fever: true, top: P.lilac }; return {
    bg: k.bg.bedroom() + nightstand(k, 240) + tissueBox(k, 265, FLOOR - 56) + glassW(k, 248, FLOOR - 56, .55),
    subj: inBed(k, { x: 24, w: 206, blanket: P.purple, head: hd, sit: true, hands: true }) + pain(k, 72, 108, 34) + painAt(k, 150, FLOOR - 92, 10) + painAt(k, 196, FLOOR - 80, 10) + tissue(k, 120, FLOOR + 18) + tissue(k, 160, FLOOR + 26, .8),
  }; },
  la_gripe_2: (k) => { const C = cast(k.PAL), P = k.PAL, ppl = [{ ...C.man, x: 56, top: P.blue2 }, { ...C.mom, x: 150, top: P.red2 }, { ...C.gpa, x: 244, top: P.green }].map(o => ({ ...o, y: FLOOR + 6, s: 1, mood: "sick" })); return {
    bg: winter(k) + k.R(196, 90, 104, 130, P.wall2, 3) + k.R(214, 112, 30, 30, P.blueL, 2) + k.R(256, 112, 30, 30, P.blueL, 2),
    subj: ppl.map((o, i) => { const h = headOf(o); return fig(k, o, { arms: i === 1 ? [{ x: h.x - 4, y: h.y + 22 }, "down"] : i === 0 ? [{ x: h.x + 10, y: h.y + 32 }, "down"] : ["down", "hold"] }) + scarf(k, h.x, h.y + h.r + 8, 46, [P.gold, P.teal, P.purple][i]) + beanie(k, h, [P.teal, P.gold, P.red2][i]) + (i === 1 ? tissue(k, h.x - 4, h.y + 18) : i === 0 ? puffs(k, h.x + 18, h.y + 14, 1, .7) : thermo(k, h.x - 4, h.y + h.r * .62, 26, 194, 5) + feverFace(k, h)); }).join(""),
  }; },
  // la vacuna
  la_vacuna_1: (k) => { const C = cast(k.PAL), P = k.PAL, b = { ...C.boy, x: 104, y: FLOOR, s: 1.2, legs: "sit", mood: "happy", top: P.white, sleeve: P.skin[2] }, n = { ...C.nurse, x: 214, y: FLOOR, s: 1.1 }; return {
    bg: clinic(k, { px: 30, cabinet: true }) + stool(k, 104, FLOOR, P.teal),
    subj: fig(k, b, { arms: ["hold", "hold"], top: P.gold }) + k.R(b.x + 18, FLOOR - 118, 12, 14, P.gold, 4) + fig(k, n, { arms: [{ x: 162, y: FLOOR - 104 }, "hip"] }) + syringe(k, 140, FLOOR - 104, 1, 0) + k.D(`<circle cx="${b.x + 26}" cy="${FLOOR - 102}" r="16" fill="none" stroke="${P.gold}" stroke-width="3"/>`),
  }; },
  la_vacuna_2: (k) => { const C = cast(k.PAL), P = k.PAL, v = { ...C.docW, x: 226, y: FLOOR, s: 1.1, top: P.teal, coat: false, bottom: P.teal }; return {
    bg: clinic(k, { cabinet: false, px: 30 }) + k.plant(30, FLOOR, .8),
    subj: k.table(40, 160, 160, 56, P.grayL) + k.dog(118, 160, .75, P.tan, P.brown) + fig(k, v, { arms: [{ x: 176, y: 120 }, "hip"] }) + syringe(k, 154, 120, 1, 0) + bottle(k, 66, 160, .55, P.white),
  }; },
  // doler
  doler_1: (k) => { const C = cast(k.PAL), P = k.PAL, m = { ...C.man, x: 150, y: FLOOR, s: 1.3, mood: "sick", top: P.gold }; return {
    bg: k.bg.living({ wx: 214 }) + k.table(208, 180, 80, 50) + k.plate(248, 180, 60) + k.R(232, 166, 30, 14, P.rose, 3),
    subj: fig(k, m, { arms: [{ x: 138, y: FLOOR - 78 }, { x: 162, y: FLOOR - 74 }] }) + painAt(k, 150, FLOOR - 76, 30),
  }; },
  doler_2: (k) => { const C = cast(k.PAL), P = k.PAL, w = { ...C.woman, x: 150, y: FLOOR - 4, s: 1.2, legs: "sit", top: P.pink, bottom: P.navy, shoes: P.skin[1], mood: "sad" }; return {
    bg: k.bg.park(),
    subj: k.R(56, FLOOR - 74, 188, 10, P.woodL, 3) + k.R(56, FLOOR - 110, 188, 10, P.woodL, 3) + k.R(70, FLOOR - 64, 8, 64, P.dark, 2) + k.R(222, FLOOR - 64, 8, 64, P.dark, 2)
      + fig(k, w, { arms: [{ x: 136, y: FLOOR - 14 }, { x: 166, y: FLOOR - 14 }] }) + painAt(k, 138, FLOOR - 8, 14) + painAt(k, 164, FLOOR - 8, 14) + shoe(k, 222, FLOOR + 22, P.red2) + shoe(k, 262, FLOOR + 26, P.red2) + waterBottle(k, 88, FLOOR - 74),
  }; },
  // cuidarse
  cuidarse_1: (k) => { const C = cast(k.PAL), P = k.PAL, g = { ...C.gma, x: 150, y: FLOOR, s: 1.25, legs: "walk", mood: "laugh", dress: false, bottom: P.purple, top: P.teal }, h = headOf(g); return {
    bg: k.bg.park(),
    subj: fig(k, g, { arms: [{ x: 108, y: FLOOR - 76 }, "down"] }) + stick(k, 108, FLOOR, 74) + k.C(108, FLOOR - 76, 7.5, g.skin) + waterBottle(k, 196, FLOOR - 34, .9) + k.food.apple(206, FLOOR - 4, .45) + k.R(h.x - h.r, h.y - h.r * .52, h.r * 2, 6, P.red2, 3),
  }; },
  cuidarse_2: (k) => { const C = cast(k.PAL), P = k.PAL, m = { ...C.mom, x: 90, y: FLOOR, s: 1.15 }, b = { ...C.boy, x: 192, y: FLOOR, s: 1.15, top: P.red2, mood: "laugh" }, hb = headOf(b); return {
    bg: k.bg.room({ window: false }) + `<rect x="150" y="60" width="96" height="176" fill="${P.grayL}"/><path d="M150,200 h96 V236 H150Z" fill="${P.white}"/>` + snowFlakes(k, [[170, 80], [200, 110, 4], [230, 90], [180, 150, 3], [220, 170]]) + k.P(`M246,60 L278,70 L278,226 L246,236Z`, P.woodL),
    subj: fig(k, b, { arms: ["wave", "down"] }) + beanie(k, hb, P.blue) + scarf(k, hb.x, hb.y + hb.r + 8, 50, P.gold) + fig(k, m, { arms: [{ x: hb.x - 22, y: hb.y + hb.r + 8, ex: 150, ey: FLOOR - 80 }, "hip"] }),
  }; },
  // descansar
  descansar_1: (k) => { const C = cast(k.PAL), P = k.PAL, hd = { ...C.man, r: 22, mood: "sleep" }; return {
    bg: k.bg.bedroom() + nightstand(k, 242) + bottle(k, 256, FLOOR - 56, .55, P.orange) + glassW(k, 280, FLOOR - 56, .5),
    subj: inBed(k, { x: 30, w: 200, blanket: P.teal, head: hd }) + zzz(k, 86, 110, 1.1),
  }; },
  descansar_2: (k) => { const C = cast(k.PAL), P = k.PAL, a = { ...C.man, x: 116, y: FLOOR - 2, s: .95, legs: "sit", top: P.red2, mood: "tired", hat: "cap" }, b = { ...C.woman, x: 184, y: FLOOR - 2, s: .95, legs: "sit", top: P.blue2, mood: "laugh" }; return {
    bg: k.bg.outdoor({ trees: false }) + k.g(`rotate(-4 60 236)`, bike(k, 52, 246, P.red2, .8)) + k.g(`rotate(4 250 236)`, bike(k, 252, 246, P.blue2, .8)),
    subj: k.R(140, 70, 22, 166, P.trunk, 4) + k.C(150, 66, 70, P.leaf) + k.C(96, 96, 40, P.leafD) + k.C(206, 92, 44, P.leaf) + fig(k, a, { arms: ["down", { x: 140, y: FLOOR - 70 }] }) + waterBottle(k, 140, FLOOR - 64, .8) + fig(k, b, { arms: ["down", "down"] }),
  }; },
  // toser
  toser_1: (k) => { const C = cast(k.PAL), P = k.PAL, g = { ...C.gpa, x: 130, y: FLOOR, s: 1.25, mood: "sick", top: P.brown }, h = headOf(g); return {
    bg: k.bg.street() + busStop(k, 200),
    subj: fig(k, g, { arms: [{ x: h.x + 12, y: h.y + 34 }, "down"] }) + puffs(k, h.x + 20, h.y + 12, 1, 1.1) + stick(k, g.x - 34, FLOOR, 60) + k.R(g.x - 36, FLOOR - 70, 8, 8, g.skin, 4),
  }; },
  toser_2: (k) => { const C = cast(k.PAL), P = k.PAL, w = { ...C.woman, x: 150, y: FLOOR, s: 1.3, mood: "tired", top: P.purple }, h = headOf(w); return {
    bg: k.bg.living({ wx: 214 }),
    subj: fig(k, w, { arms: ["down", { x: h.x + 4, y: h.y + h.r * .72, ex: h.x + 50, ey: h.y + 44 }] }) + k.C(h.x + 4, h.y + h.r * .7, 10, w.skin) + puffs(k, h.x + 14, h.y + 12, 1, .9),
  }; },
  // estornudar
  estornudar_1: (k) => { const C = cast(k.PAL), P = k.PAL, g = { ...C.girl, x: 150, y: FLOOR, s: 1.35, mood: "sleep", top: P.gold }, h = headOf(g); return {
    bg: k.bg.park() + bouquet(k, 30, FLOOR, 1) + bouquet(k, 270, FLOOR - 2, 1),
    subj: bouquet(k, 82, FLOOR + 2, 1.3) + bouquet(k, 222, FLOOR + 2, 1.3) + fig(k, g, { arms: ["down", "down"] }) + k.E(h.x, h.y + h.r * .64, h.r * .2, h.r * .16, P.ink) + burst(k, h.x + h.r * .5, h.y + h.r * .5, 1, 1.1) + burst(k, h.x - h.r * .5, h.y + h.r * .5, -1, 1.1)
      + k.D([[70, 170], [90, 150], [214, 160], [236, 146], [110, 186], [196, 182]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${P.gold}"/>`).join("")),
  }; },
  estornudar_2: (k) => { const C = cast(k.PAL), P = k.PAL, g = { ...C.woman, x: 140, y: FLOOR, s: 1.3, mood: "sleep", top: P.teal }, h = headOf(g); return {
    bg: k.bg.bedroom({ wx: 214 }) + nightstand(k, 232) + tissueBox(k, 257, FLOOR - 56),
    subj: fig(k, g, { arms: [{ x: h.x - 8, y: h.y + h.r * .8, ex: h.x - 50, ey: h.y + 50 }, { x: h.x + 8, y: h.y + h.r * .8, ex: h.x + 50, ey: h.y + 50 }] }) + tissue(k, h.x + 1, h.y + h.r * .66, .8) + burst(k, h.x + 22, h.y + 16, 1, 1),
  }; },
  // respirar
  respirar_1: (k) => { const C = cast(k.PAL), P = k.PAL, m = { ...C.man, x: 150, y: FLOOR, s: 1.25, mood: "sleep", top: P.red2 }, h = headOf(m); return {
    bg: k.bg.outdoor({ sun: true }) + k.tree(70, 216, .9) + k.tree(240, 214, .95) + k.tree(20, 230, .7) + k.tree(290, 236, .7),
    subj: fig(k, m, { arms: ["up", "up"] }) + k.line(`M${h.x - 4},${h.y + h.r * .62} q4,3 8,0`, P.ink, 2) + breath(k, h.x - 8, h.y + 14, -1) + breath(k, h.x + 8, h.y + 14, 1),
  }; },
  respirar_2: (k) => { const C = cast(k.PAL), P = k.PAL, p = { ...C.boy, x: 96, y: FLOOR, s: 1.25, legs: "sit", mood: "wow", top: P.gold }, d = { ...C.doc, x: 218, y: FLOOR, s: 1.12 }; return {
    bg: clinic(k, { px: 30, cabinet: false }) + stool(k, 96),
    subj: fig(k, p, { arms: ["hold", "hold"] }) + k.D(`<path d="M70,${FLOOR - 76} q26,-10 52,0" fill="none" stroke="${P.white}" stroke-width="3" opacity=".7"/>`) + fig(k, d, { arms: [{ x: 108, y: FLOOR - 82, ex: 170, ey: FLOOR - 70 }, "hip"] }) + k.L(`M108,${FLOOR - 82} Q150,${FLOOR - 130} 206,${FLOOR - 136}`, P.dark, 3) + k.C(106, FLOOR - 82, 7, P.grayD) + breath(k, 96, FLOOR - 112, -1),
  }; },
  // curar
  curar_1: (k) => { const C = cast(k.PAL), P = k.PAL, v = { ...C.doc, x: 214, y: FLOOR, s: 1.15 }; return {
    bg: clinic(k, { px: 30, cabinet: false }) + k.R(10, 178, 40, 58, P.wood, 3) + k.R(14, 140, 32, 38, P.grayL, 3),
    subj: k.table(40, 170, 140, 50, P.grayL) + k.R(66, 156, 86, 16, P.tan, 6) + k.bird(110, 140, 2, P.blue2) + k.R(84, 120, 30, 10, P.white, 3) + k.R(92, 112, 10, 26, P.white, 3) + fig(k, v, { arms: [{ x: 132, y: 128 }, "hip"] }) + k.C(138, 120, 9, P.white),
  }; },
  curar_2: (k) => { const C = cast(k.PAL), P = k.PAL, f = { ...C.man, x: 104, y: FLOOR - 8, s: 1.15, legs: "sit", top: P.red2, shorts: P.white, mood: "sad" }, d = { ...C.doc, x: 196, y: FLOOR, s: 1.1 }, u = unit(f); return {
    bg: field(k) + goal(k, 160, 206, 120, 66),
    subj: k.R(f.x - 50, f.y - 64, 100, 12, P.woodL, 4) + k.R(f.x - 42, f.y - 52, 8, 52, P.dark, 2) + k.R(f.x + 34, f.y - 52, 8, 52, P.dark, 2) + fig(k, f, { arms: ["hold", "hold"] }) + k.R(f.x + 4, f.y - 34 * u, 14, 22, P.white, 3) + k.D(`<path d="M${f.x + 4},${f.y - 28 * u} h14 M${f.x + 4},${f.y - 22 * u} h14" stroke="${P.grayL}" stroke-width="2"/>`) + fig(k, d, { arms: [{ x: f.x + 24, y: f.y - 28 * u }, "hip"] }) + k.C(f.x + 30, f.y - 28 * u, 8, P.white) + ball(k, 40, FLOOR, 16),
  }; },
  // sentirse
  sentirse_1: (k) => { const C = cast(k.PAL), P = k.PAL, w = { ...C.woman, x: 150, y: FLOOR, s: 1.3, mood: "laugh", top: P.gold, bottom: P.blue }; return {
    bg: k.bg.bedroom({ wx: 30 }) + k.bed(170, FLOOR, 120, P.lilac) + k.D(`<path d="M50,90 l-16,-10 M64,98 v-18" stroke="${P.gold}" stroke-width="3"/>`),
    subj: fig(k, w, { arms: ["up", "up"] }) + k.D(`<g opacity=".9">`) + star(k, 92, 70, 9) + star(k, 210, 64, 8) + k.D(`</g>`),
  }; },
  sentirse_2: (k) => { const C = cast(k.PAL), P = k.PAL, d = { ...C.dad, x: 110, y: FLOOR, s: 1.15, legs: "sit", mood: "sick" }, g = { ...C.girl, x: 226, y: FLOOR, s: 1.15, legs: "sit", mood: "wow" }, h = headOf(d); return {
    bg: k.bg.kitchen(),
    subj: k.chair(70, FLOOR, P.woodL) + k.chair(250, FLOOR, P.woodL, true) + fig(k, d, { arms: ["hold", "hold"] }) + sweat(k, [[h.x - h.r - 6, h.y - 6]]) + fig(k, g, { arms: ["hold", "hold"] }) + k.table(60, 160, 200, 62) + k.plate(130, 158, 60) + k.food.egg(130, 150, .5) + k.plate(206, 158, 50) + k.R(150, 116, 20, 26, P.blueL, 3),
  }; },
  // sano
  sano_1: (k) => { const C = cast(k.PAL), P = k.PAL, g = { ...C.gpa, x: 140, y: FLOOR, s: 1.25, legs: "run", mood: "laugh", top: P.red2, bottom: P.blue }, h = headOf(g); return {
    bg: k.bg.park(),
    subj: fig(k, g, { arms: ["wave", { x: 92, y: FLOOR - 82 }] }) + k.R(h.x - h.r, h.y - h.r * .55, h.r * 2, 7, P.white, 3) + waterBottle(k, 92, FLOOR - 70, .9) + heartIcon(k, 228, 90, .9, P.red2),
  }; },
  sano_2: (k) => { const P = k.PAL; return {
    bg: k.bg.kitchen(),
    subj: k.table(20, 176, 260, 50) + k.plate(150, 176, 130) + k.food.banana(124, 164, .6) + k.food.apple(176, 158, .45) + strawberry(k, 196, 166, .5) + k.P(`M30,148 h56 q-4,28 -28,28 q-24,0 -28,-28Z`, P.white) + k.E(58, 148, 28, 6, P.cream) + [[48, 146], [60, 144], [70, 147]].map(([x, y]) => k.C(x, y, 3.5, P.purple)).join("")
      + k.P(`M226,108 h30 l-4,68 h-22Z`, "#cfe8f5") + k.R(229, 124, 25, 50, P.orange, 3) + k.food.carrot(268, 172, .5) + heartIcon(k, 150, 76, .8, P.red2),
  }; },
  // mareado
  mareado_1: (k) => { const C = cast(k.PAL), P = k.PAL, m = { ...C.man, x: 130, y: 200, s: 1.1, mood: "sick", top: P.gold }, h = headOf(m); return {
    bg: `<rect width="300" height="300" fill="${P.sky}"/>` + k.bird(240, 60, .8, P.white) + `<path d="M0,200 q40,-20 80,0 t80,0 t80,0 t80,0 V300 H0Z" fill="${P.blue2}"/>`,
    subj: k.g(`rotate(-7 150 230)`, fig(k, m, { arms: [{ x: h.x + h.r * .7, y: h.y - h.r * .7 }, "down"] }) + dizzy(k, h.x, h.y - h.r - 20) + boat(k, 150, 244, P.red2)) + k.flat(`<path d="M0,250 q40,-16 80,0 t80,0 t80,0 t80,0 V300 H0Z" fill="${P.blue}"/>`),
  }; },
  mareado_2: (k) => { const C = cast(k.PAL), P = k.PAL, w = { ...C.mom, x: 166, y: FLOOR, s: 1.3, mood: "sick", top: P.pink }, h = headOf(w); return {
    bg: k.bg.bedroom({ wx: 214 }) + k.bed(14, FLOOR, 110, P.blue2),
    subj: k.g(`rotate(5 166 236)`, fig(k, w, { arms: [{ x: h.x - h.r * .8, y: h.y - h.r * .7 }, "out"] }) + dizzy(k, h.x, h.y - h.r - 22)),
  }; },
  // roto
  roto_1: (k) => { const C = cast(k.PAL), P = k.PAL, m = { ...C.man, x: 110, y: FLOOR, s: 1.3, mood: "sad", top: P.orange }; return {
    bg: clinic(k, { poster: false, cabinet: false }) + k.R(180, 36, 100, 120, P.dark, 6) + k.R(186, 42, 88, 108, "#1d2533", 3)
      + k.D(`<path d="M210,60 L226,92 M232,104 L250,136" stroke="#e8eef5" stroke-width="12" stroke-linecap="round"/><path d="M222,94 l6,2 -4,4 6,2" stroke="${P.red2}" stroke-width="3" fill="none"/>`),
    subj: fig(k, m, { arms: ["down", "none"] }) + sling(k, m.x - 0, m.y, 1.3),
  }; },
  roto_2: (k) => { const C = cast(k.PAL), P = k.PAL, g = { ...C.girl, x: 150, y: FLOOR, s: 1.35, mood: "happy", top: P.teal, bottom: P.purple }, u = unit(g); return {
    bg: k.bg.living({ wx: 214 }),
    subj: crutch(k, 102, FLOOR, 112, 4) + crutch(k, 198, FLOOR, 112, -4) + fig(k, g, { arms: [{ x: 108, y: FLOOR - 64 }, { x: 192, y: FLOOR - 64 }] }) + k.R(g.x + 2, FLOOR - 50 * u, 16, 52 * u, P.white, 6) + k.D(`<path d="M${g.x + 4},${FLOOR - 36 * u} l12,4 M${g.x + 4},${FLOOR - 20 * u} l12,-3" stroke="${P.red2}" stroke-width="2.4"/>`),
  }; },
  // mal
  mal_1: (k) => { const C = cast(k.PAL), P = k.PAL, hd = { ...C.woman, hair: "short", r: 22, mood: "sick", top: P.gold }; return {
    bg: k.bg.bedroom() + nightstand(k, 240) + k.clock(265, FLOOR - 76, 18),
    subj: inBed(k, { x: 30, w: 200, blanket: P.rose, head: hd, sit: true }) + k.L(`M96,152 Q112,168 130,160`, P.gold, 11) + thumbDown(k, 136, 158, P.skin[0]),
  }; },
  mal_2: (k) => { const C = cast(k.PAL), P = k.PAL, hd = { ...C.boy, r: 23, mood: "tired" }; return {
    bg: k.bg.night() + k.R(20, 120, 260, 116, "#3a4a6e", 0) + k.window(200, 30, 70, 60, "#26304f"),
    subj: inBed(k, { x: 30, w: 200, blanket: P.blue2, head: hd, sit: true }) + puffs(k, 96, 128, 1, .9) + k.D(`<circle cx="84" cy="98" r="3" fill="#fff"/><circle cx="68" cy="92" r="2" fill="#fff"/>`),
  }; },
  // ¡socorro!
  socorro_1: (k) => { const C = cast(k.PAL), P = k.PAL, f = { ...C.woman, x: 216, y: 270, s: 1.15, mood: "wow", top: P.red2 }, sh = { x: 86, y: 170, r: 20, skin: P.skin[2], hair: "short", hc: P.hair.black, mood: "wow" }; return {
    bg: k.bg.beach(),
    subj: k.L(`M70,186 L50,140`, P.skin[2], 10) + k.L(`M102,186 L122,140`, P.skin[2], 10) + k.C(50, 138, 7, P.skin[2]) + k.C(122, 138, 7, P.skin[2]) + k.head(sh) + k.flat(`<path d="M30,190 q14,-8 28,0 t28,0 t28,0 t28,0" stroke="#fff" stroke-width="4" fill="none"/>`) + k.R(30, 186, 112, 24, P.blue2, 10)
      + fig(k, f, { arms: ["mouth", "point"] }),
  }; },
  socorro_2: (k) => { const C = cast(k.PAL), P = k.PAL, g = { ...C.girl, x: 92, y: FLOOR, s: 1.3, mood: "wow" }; return {
    bg: k.bg.outdoor({ trees: false }) + k.R(276, 120, 24, 116, P.woodL, 2),
    subj: k.R(196, 80, 26, 156, P.trunk, 4) + k.L(`M206,118 L130,96`, P.trunk, 12) + k.C(206, 64, 60, P.leaf) + k.C(258, 96, 40, P.leafD) + k.C(150, 70, 36, P.leaf) + cat(k, 144, 96, .7, P.orange) + fig(k, g, { arms: ["mouth", { x: 132, y: 112 }] }),
  }; },
  // ¿qué te pasa?
  que_te_pasa_1: (k) => { const C = cast(k.PAL), P = k.PAL, m = { ...C.mom, x: 196, y: FLOOR, s: 1.2 }, b = { ...C.boy, x: 104, y: FLOOR, s: 1.2, mood: "sad", top: P.gold }, hb = headOf(b); return {
    bg: k.bg.living({ wx: 214 }),
    subj: fig(k, b, { arms: [{ x: 96, y: FLOOR - 66 }, { x: 112, y: FLOOR - 64 }] }) + fig(k, m, { arms: [{ x: 132, y: FLOOR - 92 }, "out"] }) + qmark(k, 158, 70, 40),
  }; },
  que_te_pasa_2: (k) => { const C = cast(k.PAL), P = k.PAL, a = { ...C.man, x: 98, y: FLOOR, s: 1.1, legs: "sit", mood: "sick", top: P.blue2 }, b = { ...C.woman, x: 216, y: FLOOR, s: 1.15, mood: "wow", top: P.red }, ha = headOf(a); return {
    bg: office(k),
    subj: fig(k, a, { arms: [{ x: ha.x - ha.r * .8, y: ha.y - ha.r * .6 }, "hold"] }) + deskT(k, 30, FLOOR, 140, 82) + k.R(44, FLOOR - 120, 50, 38, P.dark, 4) + k.R(48, FLOOR - 116, 42, 30, P.blueL, 2)
      + fig(k, b, { arms: [{ x: 160, y: FLOOR - 118 }, "hip"] }) + qmark(k, 172, 76, 40) + tissueBox(k, 136, FLOOR - 80, P.rose),
  }; },
  // ¡que te mejores!
  que_te_mejores_1: (k) => { const C = cast(k.PAL), P = k.PAL, hd = { ...C.man, r: 22, mood: "happy", fever: true }, f = { ...C.woman, x: 226, y: FLOOR, s: 1.15, top: P.gold, mood: "laugh" }; return {
    bg: k.bg.bedroom({ wx: 30 }) + k.L(`M268,40 L250,120`, P.grayD, 1.6) + k.C(268, 34, 18, P.red2),
    subj: inBed(k, { x: 20, w: 180, blanket: P.teal, head: hd, sit: true }) + fig(k, f, { arms: [{ x: 176, y: FLOOR - 120 }, "out"] }) + bouquet(k, 170, FLOOR - 112, 1.1),
  }; },
  que_te_mejores_2: (k) => { const P = k.PAL; return {
    bg: k.bg.living({ wx: 214, frame: false }) + k.table(30, 196, 240, 30),
    subj: tilt(k, -4, 150, 120, card(k, 56, 40, 188, 150, P.cream) + k.R(64, 48, 172, 134, P.white, 4) + heartIcon(k, 150, 86, 1, P.red2) + k.text(150, 146, "¡Que te", 24, P.blue) + k.text(150, 172, "mejores!", 24, P.blue)) + bouquet(k, 254, 196, .9) + k.R(22, 168, 50, 32, P.rose, 3) + k.line(`M22,168 l25,18 l25,-18`, P.redD, 2),
  }; },
};
