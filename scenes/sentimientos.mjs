// Scenes for the "sentimientos" group (feelings and states).
// A feeling must read from the face AND the situation, so this file has its own head with a wider set of
// faces (worried, scared, bored, proud, shy, in love, crying, yawning...) drawn large, plus a prop for every cause.

// ---------- faces ----------
// Each mood = eyes + brows + mouth + extras. Change a mood here and every scene that uses it follows.
const MOODS = {
  happy: { e: "dot", m: "smile" },
  grin: { e: "happy", m: "big" },
  laugh: { e: "happy", m: "big", x: ["joyTears"] },
  teeth: { e: "dot", m: "teeth" },
  sad: { e: "dot", b: "up", m: "frown", x: ["tear"] },
  lonely: { e: "down", b: "up", m: "frown" },
  cry: { e: "squint", b: "up", m: "wail", x: ["streams"] },
  tearful: { e: "shine", b: "up", m: "wavy", x: ["tear"] },
  angry: { e: "dot", b: "angry", m: "frown", x: ["red"] },
  shout: { e: "dot", b: "angry", m: "shout", x: ["red"] },
  tired: { e: "half", m: "flat", x: ["bags"] },
  bored: { e: "half", b: "flat", m: "side" },
  wow: { e: "big", b: "raised", m: "o" },
  ohno: { e: "big", b: "up", m: "o" },
  scared: { e: "tiny", b: "up", m: "wail", x: ["sweat"] },
  worried: { e: "dot", b: "up", m: "wavy", x: ["sweat"] },
  nervous: { e: "side", b: "up", m: "wavyTeeth", x: ["sweat", "sweat2"] },
  sick: { e: "half", b: "up", m: "wavy", x: ["green", "sweat", "nose"] },
  calm: { e: "closed", m: "smile" },
  love: { e: "heart", m: "big", x: ["blush"] },
  proud: { e: "happy", b: "raised", m: "big", x: ["blush"] },
  shy: { e: "down", b: "up", m: "small", x: ["blush"] },
  yawn: { e: "squint", m: "yawn" },
  pain: { e: "squint", b: "angry", m: "teethFrown" },
  disgust: { e: "squint", b: "angry", m: "tongue" },
  cold: { e: "squint", b: "up", m: "teethFrown", x: ["nose"] },
  sleep: { e: "closed", m: "none" },
  sleepy: { e: "half", m: "o", x: ["bags"] },
  sing: { e: "closed", b: "raised", m: "shout" },
  busy: { e: "down", b: "up", m: "flat", x: ["sweat"] },
  excited: { e: "star", b: "raised", m: "big", x: ["blush"] },
  ask: { e: "dot", b: "up", m: "small" },
};
function face(k, x, hy, r, mood = "happy", look = 0) {
  const { PAL } = k, ink = PAL.ink, w = Math.max(1.6, r * .09), ex = r * .36, ey = hy + r * .12, my = hy + r * .62, ew = r * .17, lx = look * r * .1;
  const M = MOODS[mood] || MOODS.happy, F = k.D, Ln = (d, c = ink, ww = w) => k.line(d, c, ww);
  let g = "";
  // extras under the features
  const xs = M.x || [];
  if (xs.includes("green")) g += F(`<circle cx="${x}" cy="${hy}" r="${r}" fill="#9fd18b" opacity=".3"/>`);
  if (xs.includes("red")) g += F(`<ellipse cx="${x}" cy="${hy + r * .38}" rx="${r * .8}" ry="${r * .34}" fill="${PAL.red2}" opacity=".28"/>`);
  g += F(`<circle cx="${x - r * .58}" cy="${hy + r * .45}" r="${r * .15}" fill="${PAL.pink}" opacity="${xs.includes("blush") ? .75 : .35}"/><circle cx="${x + r * .58}" cy="${hy + r * .45}" r="${r * .15}" fill="${PAL.pink}" opacity="${xs.includes("blush") ? .75 : .35}"/>`);
  if (xs.includes("blush")) g += Ln(`M${x - r * .7},${hy + r * .4} l${r * .08},${r * .1} M${x - r * .58},${hy + r * .38} l${r * .08},${r * .1} M${x + r * .46},${hy + r * .4} l${r * .08},${r * .1} M${x + r * .58},${hy + r * .38} l${r * .08},${r * .1}`, PAL.red2, w * .6);
  if (xs.includes("bags")) g += Ln(`M${x - ex - ew},${ey + r * .2} q${ew},${r * .1} ${2 * ew},0 M${x + ex - ew},${ey + r * .2} q${ew},${r * .1} ${2 * ew},0`, PAL.purple, w * .7);
  // eyes
  for (const sg of [-1, 1]) {
    const X = x + sg * ex;
    switch (M.e) {
      case "big": case "tiny": case "shine":
        g += F(`<ellipse cx="${X}" cy="${ey - r * .02}" rx="${r * .19}" ry="${r * .23}" fill="#fff" stroke="${ink}" stroke-width="${w * .6}"/><circle cx="${X + lx}" cy="${ey}" r="${M.e === "tiny" ? r * .05 : r * .1}" fill="${ink}"/>`);
        if (M.e === "shine") g += F(`<circle cx="${X + r * .05}" cy="${ey - r * .06}" r="${r * .045}" fill="#fff"/><path d="M${X - r * .18},${ey + r * .14} q${r * .18},${r * .1} ${r * .36},0" stroke="${PAL.blue2}" stroke-width="${w * .9}" fill="none"/>`);
        break;
      case "happy": g += Ln(`M${X - ew},${ey + r * .04} q${ew},${-r * .24} ${2 * ew},0`); break;
      case "closed": g += Ln(`M${X - ew},${ey - r * .02} q${ew},${r * .18} ${2 * ew},0`); break;
      case "half": g += F(`<path d="M${X - ew},${ey - r * .02} A${ew},${ew} 0 0 0 ${X + ew},${ey - r * .02}Z" fill="${ink}"/>`) + Ln(`M${X - ew - r * .04},${ey - r * .02} h${2 * ew + r * .08}`); break;
      case "squint": g += Ln(`M${X - sg * ew},${ey - r * .1} l${sg * ew * 1.6},${r * .1} l${-sg * ew * 1.6},${r * .1}`); break;
      case "heart": g += F(`<path d="M${X},${ey + r * .16} C${X - r * .3},${ey - r * .02} ${X - r * .16},${ey - r * .26} ${X},${ey - r * .1} C${X + r * .16},${ey - r * .26} ${X + r * .3},${ey - r * .02} ${X},${ey + r * .16}Z" fill="${PAL.red2}"/>`); break;
      case "star": g += F(`<path d="M${X},${ey - r * .2} l${r * .06},${r * .13} l${r * .14},${r * .02} l${-r * .1},${r * .1} l${r * .03},${r * .14} l${-r * .13},${-r * .07} l${-r * .13},${r * .07} l${r * .03},${-r * .14} l${-r * .1},${-r * .1} l${r * .14},${-r * .02}Z" fill="${PAL.gold}" stroke="${ink}" stroke-width="${w * .45}"/>`); break;
      case "down": g += F(`<circle cx="${X - r * .06}" cy="${ey + r * .08}" r="${r * .11}" fill="${ink}"/>`); break;
      case "side": g += F(`<circle cx="${X + r * .1}" cy="${ey}" r="${r * .12}" fill="${ink}"/>`); break;
      default: g += F(`<circle cx="${X + lx}" cy="${ey}" r="${r * .12}" fill="${ink}"/>`);
    }
  }
  // brows
  const by = ey - r * .34;
  if (M.b === "up") g += Ln(`M${x - ex - ew},${by + r * .06} L${x - ex + ew},${by - r * .1} M${x + ex + ew},${by + r * .06} L${x + ex - ew},${by - r * .1}`);
  if (M.b === "angry") g += Ln(`M${x - ex - ew},${by - r * .1} L${x - ex + ew},${by + r * .08} M${x + ex + ew},${by - r * .1} L${x + ex - ew},${by + r * .08}`, ink, w * 1.2);
  if (M.b === "raised") g += Ln(`M${x - ex - ew},${by - r * .04} q${ew},${-r * .16} ${2 * ew},0 M${x + ex - ew},${by - r * .04} q${ew},${-r * .16} ${2 * ew},0`);
  if (M.b === "flat") g += Ln(`M${x - ex - ew},${by + r * .04} h${2 * ew} M${x + ex - ew},${by + r * .04} h${2 * ew}`);
  // mouth
  const mw = r * .26;
  switch (M.m) {
    case "smile": g += Ln(`M${x - mw},${my - r * .04} q${mw},${r * .24} ${2 * mw},0`); break;
    case "big": g += F(`<path d="M${x - r * .34},${my - r * .1} q${r * .34},${r * .56} ${r * .68},0Z" fill="${ink}"/><path d="M${x - r * .16},${my + r * .14} q${r * .16},${-r * .12} ${r * .32},0 q${-r * .16},${r * .1} ${-r * .32},0Z" fill="${PAL.pink}"/>`); break;
    case "teeth": g += F(`<path d="M${x - r * .4},${my - r * .1} q${r * .4},${r * .5} ${r * .8},0Z" fill="#fff" stroke="${ink}" stroke-width="${w * .8}" stroke-linejoin="round"/><path d="M${x - r * .38},${my - r * .02} h${r * .76} M${x - r * .14},${my - r * .1} v${r * .2} M${x + r * .14},${my - r * .1} v${r * .2}" stroke="${ink}" stroke-width="${w * .5}"/>`); break;
    case "frown": g += Ln(`M${x - mw},${my + r * .1} q${mw},${-r * .24} ${2 * mw},0`); break;
    case "wail": g += F(`<path d="M${x - r * .26},${my + r * .16} q${r * .26},${-r * .44} ${r * .52},0Z" fill="${ink}"/>`); break;
    case "wavy": g += Ln(`M${x - mw},${my + r * .04} q${mw * .5},${-r * .12} ${mw},0 q${mw * .5},${r * .12} ${mw},0`); break;
    case "wavyTeeth": g += F(`<rect x="${x - r * .28}" y="${my - r * .08}" width="${r * .56}" height="${r * .18}" rx="${r * .06}" fill="#fff" stroke="${ink}" stroke-width="${w * .7}"/><path d="M${x - r * .28},${my + r * .01} q${r * .07},${-r * .06} ${r * .14},0 t${r * .14},0 t${r * .14},0 t${r * .14},0" stroke="${ink}" stroke-width="${w * .5}" fill="none"/>`); break;
    case "flat": g += Ln(`M${x - r * .18},${my + r * .02} h${r * .36}`); break;
    case "side": g += Ln(`M${x - r * .02},${my + r * .04} q${r * .14},${-r * .02} ${r * .3},${-r * .06}`); break;
    case "o": g += F(`<ellipse cx="${x}" cy="${my + r * .02}" rx="${r * .14}" ry="${r * .18}" fill="${ink}"/>`); break;
    case "small": g += Ln(`M${x - r * .1},${my} q${r * .1},${r * .08} ${r * .2},0`); break;
    case "shout": g += F(`<path d="M${x - r * .32},${my - r * .14} h${r * .64} q${-r * .06},${r * .44} ${-r * .32},${r * .44} q${-r * .26},0 ${-r * .32},${-r * .44}Z" fill="${ink}"/><path d="M${x - r * .14},${my + r * .24} q${r * .14},${-r * .12} ${r * .28},0Z" fill="${PAL.pink}"/>`); break;
    case "yawn": g += F(`<ellipse cx="${x}" cy="${my + r * .06}" rx="${r * .2}" ry="${r * .3}" fill="${ink}"/><ellipse cx="${x}" cy="${my + r * .22}" rx="${r * .12}" ry="${r * .08}" fill="${PAL.pink}"/>`); break;
    case "teethFrown": g += F(`<rect x="${x - r * .3}" y="${my - r * .06}" width="${r * .6}" height="${r * .2}" rx="${r * .08}" fill="#fff" stroke="${ink}" stroke-width="${w * .8}"/><path d="M${x - r * .1},${my - r * .06} v${r * .2} M${x + r * .1},${my - r * .06} v${r * .2}" stroke="${ink}" stroke-width="${w * .5}"/>`); break;
    case "tongue": g += Ln(`M${x - r * .24},${my} q${r * .24},${-r * .14} ${r * .48},0`) + F(`<path d="M${x - r * .08},${my - r * .04} h${r * .2} v${r * .14} a${r * .1},${r * .1} 0 0 1 ${-r * .2},0Z" fill="${PAL.pink}"/>`); break;
  }
  // extras over the features
  const drop = (X, Y, s, c = PAL.blue2) => F(`<path d="M${X},${Y} q${-s * .7},${s * 1.1} 0,${s * 1.5} q${s * .7},${-s * .4} 0,${-s * 1.5}Z" fill="${c}" stroke="#fff" stroke-width="${Math.max(1, s * .12)}"/>`);
  if (xs.includes("tear")) g += drop(x + ex + r * .02, ey + r * .2, r * .26);
  if (xs.includes("joyTears")) g += drop(x - ex - r * .26, ey - r * .02, r * .16) + drop(x + ex + r * .26, ey - r * .02, r * .16);
  if (xs.includes("streams")) for (const sg of [-1, 1]) g += F(`<path d="M${x + sg * ex - r * .1},${ey + r * .1} q${sg * r * .04},${r * .5} ${sg * r * .02},${r * 1.05} h${r * .2} q${-sg * r * .02},${-r * .55} ${-sg * r * .02},${-r * 1.05}Z" fill="${PAL.blueL}" opacity=".95"/>`);
  if (xs.includes("sweat")) g += drop(x + r * .86, hy - r * .5, r * .2, PAL.blueL);
  if (xs.includes("sweat2")) g += drop(x - r * .9, hy - r * .3, r * .16, PAL.blueL);
  if (xs.includes("nose")) g += F(`<circle cx="${x}" cy="${hy + r * .38}" r="${r * .1}" fill="${PAL.red}"/>`);
  return g;
}
function head(k, o) {
  const { PAL } = k;
  const { x, y: hy, r, skin = PAL.skin[0], hair = "short", hc = PAL.hair.brown, mood = "happy", glasses = false, must = false, beard = false, hat = null, look = 0, back = false } = o;
  let g = "";
  if (hair === "bun") g += k.C(x, hy - r * .98, r * .42, hc);
  if (hair === "long") g += k.R(x - r * 1.12, hy - r * .4, r * .62, r * 1.9, hc, 8) + k.R(x + r * .5, hy - r * .4, r * .62, r * 1.9, hc, 8);
  if (hair === "pony") g += k.E(x + r * 1.05, hy + r * .2, r * .3, r * .7, hc, 20);
  if (hair === "pigtails") g += k.E(x - r * 1.12, hy + r * .1, r * .3, r * .55, hc, 20) + k.E(x + r * 1.12, hy + r * .1, r * .3, r * .55, hc, -20);
  g += k.C(x - r * .98, hy + r * .1, r * .16, skin) + k.C(x + r * .98, hy + r * .1, r * .16, skin);
  g += k.C(x, hy, r, skin);
  if (["short", "bun", "long", "pony", "kid", "pigtails"].includes(hair)) g += k.P(`M${x - r},${hy - .05 * r} A${r},${r} 0 0 1 ${x + r},${hy - .05 * r} Q${x + r * .3},${hy - .7 * r} ${x - r},${hy - .05 * r}Z`, hc);
  if (hair === "spiky") g += k.P(`M${x - r},${hy - r * .1} L${x - r * .9},${hy - r * 1.05} L${x - r * .45},${hy - r * .8} L${x - r * .15},${hy - r * 1.25} L${x + r * .2},${hy - r * .85} L${x + r * .55},${hy - r * 1.15} L${x + r * .7},${hy - r * .7} L${x + r},${hy - r * .1} Q${x},${hy - r * .55} ${x - r},${hy - r * .1}Z`, hc);
  if (hair === "bald" || hair === "clown") g += k.E(x - r * .92, hy - r * .05, r * (hair === "clown" ? .4 : .22), r * (hair === "clown" ? .5 : .36), hc) + k.E(x + r * .92, hy - r * .05, r * (hair === "clown" ? .4 : .22), r * (hair === "clown" ? .5 : .36), hc);
  if (beard) g += k.P(`M${x - r * .85},${hy + r * .2} Q${x - r * .8},${hy + r * 1.15} ${x},${hy + r * 1.2} Q${x + r * .8},${hy + r * 1.15} ${x + r * .85},${hy + r * .2} Q${x},${hy + r * .75} ${x - r * .85},${hy + r * .2}Z`, hc);
  if (hat === "cap") g += k.P(`M${x - r * 1.02},${hy - r * .2} A${r * 1.02},${r * 1.02} 0 0 1 ${x + r * 1.02},${hy - r * .2}Z`, PAL.red2) + k.R(x, hy - r * .32, r * 1.1, r * .2, PAL.red2, 3);
  if (hat === "party") g += k.P(`M${x - r * .45},${hy - r * .8} L${x + r * .1},${hy - r * 1.9} L${x + r * .55},${hy - r * .75}Z`, PAL.teal) + k.C(x + r * .1, hy - r * 1.9, r * .15, PAL.gold) + k.D(`<path d="M${x - r * .28},${hy - r * 1.05} l${r * .65},${r * .1} M${x - r * .08},${hy - r * 1.42} l${r * .4},${r * .06}" stroke="${PAL.gold}" stroke-width="${r * .1}"/>`);
  if (hat === "chef") g += k.R(x - r * .8, hy - r * 1.35, r * 1.6, r * .55, PAL.white, 3) + k.C(x - r * .4, hy - r * 1.5, r * .45, PAL.white) + k.C(x + r * .4, hy - r * 1.5, r * .45, PAL.white) + k.C(x, hy - r * 1.7, r * .5, PAL.white);
  if (hat === "top") g += k.R(x - r * 1.05, hy - r * .9, r * 2.1, r * .22, PAL.ink, 3) + k.R(x - r * .65, hy - r * 1.9, r * 1.3, r * 1.05, PAL.ink, 3) + k.R(x - r * .65, hy - r * 1.06, r * 1.3, r * .18, PAL.red2, 1);
  if (hat === "beanie") g += k.P(`M${x - r * 1.02},${hy - r * .15} A${r * 1.02},${r * 1.02} 0 0 1 ${x + r * 1.02},${hy - r * .15}Z`, PAL.red2) + k.R(x - r * 1.06, hy - r * .3, r * 2.12, r * .28, PAL.paper, 4) + k.C(x, hy - r * 1.05, r * .2, PAL.paper);
  if (hat === "veil") g += k.P(`M${x - r * .6},${hy - r * .9} Q${x - r * 1.6},${hy} ${x - r * 1.5},${hy + r * 1.6} L${x - r * 1.05},${hy + r * 1.5} Q${x - r * 1.1},${hy} ${x},${hy - r * .95}Z`, PAL.white) + k.C(x - r * .3, hy - r * .85, r * .18, PAL.rose) + k.C(x + r * .05, hy - r * .95, r * .16, PAL.white);
  if (back) return g + (hair === "bald" ? "" : k.P(`M${x - r},${hy} A${r},${r} 0 0 1 ${x + r},${hy} A${r},${r * .9} 0 0 1 ${x - r},${hy}Z`, hc));
  g += face(k, x, hy, r, mood, look);
  if (glasses) g += k.D(`<circle cx="${x - r * .36}" cy="${hy + r * .12}" r="${r * .27}" fill="none" stroke="${PAL.ink}" stroke-width="${r * .07}"/><circle cx="${x + r * .36}" cy="${hy + r * .12}" r="${r * .27}" fill="none" stroke="${PAL.ink}" stroke-width="${r * .07}"/><path d="M${x - r * .09},${hy + r * .12} h${r * .18}" stroke="${PAL.ink}" stroke-width="${r * .07}"/>`);
  if (must) g += k.P(`M${x - r * .45},${hy + r * .5} q${r * .22},${-r * .28} ${r * .45},${-r * .1} q${r * .23},${-r * .18} ${r * .45},${r * .1} q${-r * .22},${r * .14} ${-r * .45},0 q${-r * .23},${r * .14} ${-r * .45},0Z`, hc);
  if (hair === "clown") g += k.C(x, hy + r * .32, r * .17, PAL.red2);
  return g;
}

// ---------- people ----------
// Arm poses: [hand dx (outward, + = away from body), hand height above feet, elbow kind]
// elbow kinds: undefined straight, "b" bent out, "q" curves across the body, "e" elbow out to the ear.
const ARMS = {
  down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], front: [40, 80], back: [44, 64],
  point: [66, 104], hip: [30, 70, "b"], cheek: [28, 112, "e"], top: [20, 150, "e"], chin: [-2, 98, "q"], ear: [26, 124, "e"],
  hug: [-16, 82, "q"], stop: [56, 118], reach: [64, 80], phone: [26, 118, "e"], belly: [-2, 66, "q"], low: [52, 72], lap: [8, 58],
  cup: [10, 88], vee: [52, 150], hand: [44, 100], behind: [20, 140, "w"],
};
function fig(k, o) {
  const { PAL } = k;
  const { x, y, s = 1, skin = PAL.skin[0], hair = "short", hc = PAL.hair.brown, top = PAL.blue, bottom = PAL.dark, shoes = PAL.ink,
    arms = ["down", "down"], mood = "happy", glasses = false, must = false, dress = false, legs = "stand", beard = false, age = "adult", hat = null, look = 0, back = false, apron = null, coat = null, stripes = null, bow = false, sleeves } = o;
  const u = s * (age === "kid" ? .8 : 1); let g = "";
  const sl = sleeves || top;
  if (legs === "run") g += k.L(`M${x - 4 * u},${y - 50 * u} L${x - 24 * u},${y - 24 * u} L${x - 38 * u},${y - 6 * u}`, bottom, 12 * u) + k.L(`M${x + 4 * u},${y - 50 * u} L${x + 22 * u},${y - 26 * u} L${x + 44 * u},${y - 30 * u}`, bottom, 12 * u) + k.E(x - 42 * u, y - 4 * u, 10 * u, 5 * u, shoes) + k.E(x + 48 * u, y - 30 * u, 10 * u, 5 * u, shoes, -20);
  else if (legs === "jump") g += k.L(`M${x - 6 * u},${y - 50 * u} L${x - 22 * u},${y - 28 * u} L${x - 12 * u},${y - 6 * u}`, bottom, 12 * u) + k.L(`M${x + 6 * u},${y - 50 * u} L${x + 22 * u},${y - 28 * u} L${x + 12 * u},${y - 6 * u}`, bottom, 12 * u) + k.E(x - 16 * u, y - 4 * u, 10 * u, 5 * u, shoes) + k.E(x + 16 * u, y - 4 * u, 10 * u, 5 * u, shoes);
  else if (legs === "hop") g += k.R(x - 15 * u, y - 50 * u, 12 * u, 48 * u, bottom, 5 * u) + k.E(x - 10 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.L(`M${x + 8 * u},${y - 48 * u} L${x + 30 * u},${y - 34 * u} L${x + 22 * u},${y - 12 * u}`, bottom, 12 * u) + k.E(x + 26 * u, y - 10 * u, 10 * u, 6 * u, skin);
  else if (legs === "walk") g += k.L(`M${x - 5 * u},${y - 50 * u} L${x - 18 * u},${y - 2 * u}`, bottom, 12 * u) + k.L(`M${x + 5 * u},${y - 50 * u} L${x + 18 * u},${y - 2 * u}`, bottom, 12 * u) + k.E(x - 22 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.E(x + 22 * u, y - 2 * u, 10 * u, 5 * u, shoes);
  else if (legs === "cross") g += k.L(`M${x - 8 * u},${y - 50 * u} L${x + 8 * u},${y - 2 * u}`, bottom, 12 * u) + k.L(`M${x + 8 * u},${y - 50 * u} L${x - 8 * u},${y - 2 * u}`, bottom, 12 * u) + k.E(x + 10 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.E(x - 10 * u, y - 2 * u, 10 * u, 5 * u, shoes);
  else if (legs === "sit") g += k.R(x - 16 * u, y - 52 * u, 34 * u, 14 * u, bottom, 6 * u) + k.R(x - 16 * u, y - 44 * u, 12 * u, 44 * u, bottom, 5 * u) + k.R(x + 6 * u, y - 44 * u, 12 * u, 44 * u, bottom, 5 * u) + k.E(x - 10 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.E(x + 12 * u, y - 2 * u, 10 * u, 5 * u, shoes);
  else if (legs !== "none") g += k.R(x - 15 * u, y - 50 * u, 12 * u, 48 * u, bottom, 5 * u) + k.R(x + 3 * u, y - 50 * u, 12 * u, 48 * u, bottom, 5 * u) + k.E(x - 10 * u, y - 2 * u, 10 * u, 5 * u, shoes) + k.E(x + 10 * u, y - 2 * u, 10 * u, 5 * u, shoes);
  g += dress ? k.P(`M${x - 22 * u},${y - 100 * u} h${44 * u} l${12 * u},${60 * u} h${-68 * u}Z`, top) : k.R(x - 23 * u, y - 100 * u, 46 * u, 56 * u, top, 16 * u);
  if (stripes) g += k.D([0, 1, 2, 3].map(i => `<rect x="${x - 22 * u}" y="${y - (90 - i * 12) * u}" width="${44 * u}" height="${4 * u}" fill="${stripes}" opacity=".8"/>`).join(""));
  if (coat) g += k.R(x - 23 * u, y - 100 * u, 18 * u, 60 * u, coat, 10 * u) + k.R(x + 5 * u, y - 100 * u, 18 * u, 60 * u, coat, 10 * u);
  if (apron) g += k.R(x - 16 * u, y - 84 * u, 32 * u, 44 * u, apron, 6 * u);
  g += k.D(`<path d="M${x - 8 * u},${y - 100 * u} l${8 * u},${9 * u} l${8 * u},${-9 * u}" fill="none" stroke="#0002" stroke-width="${2 * u}"/>`);
  if (bow) g += k.D(`<path d="M${x},${y - 94 * u} l${-8 * u},${-5 * u} v${10 * u}Z M${x},${y - 94 * u} l${8 * u},${-5 * u} v${10 * u}Z" fill="${PAL.ink}"/>`);
  arms.forEach((a, i) => {
    if (a === "none") return;
    const sg = i ? 1 : -1, [ex, ey, kind] = Array.isArray(a) ? a : (ARMS[a] || ARMS.down), sx = x + sg * 21 * u, sy = y - 92 * u;
    const X = x + sg * ex * u, Y = y - ey * u;
    const mid = kind === "q" ? `Q${x + sg * 38 * u},${y - 72 * u} ` : kind === "b" ? `L${x + sg * 40 * u},${y - 78 * u} ` : kind === "e" ? `L${x + sg * 42 * u},${y - 86 * u} ` : kind === "w" ? `L${x + sg * 46 * u},${y - 128 * u} ` : "L";
    g += k.L(`M${sx},${sy} ${mid}${X},${Y}`, sl, 11 * u) + k.C(X, Y, 6 * u, skin);
  });
  const hy = y - 124 * u, r = (age === "kid" ? 25 : 22) * u;
  g += head(k, { x, y: hy, r, skin, hair, hc, mood, glasses, must, beard, hat, look, back });
  return g;
}
// where a figure's hand ends up, so props can be placed in it
const handAt = (o, i) => {
  const u = (o.s || 1) * (o.age === "kid" ? .8 : 1), sg = i ? 1 : -1, a = (o.arms || [])[i] ?? "down";
  const [ex, ey] = Array.isArray(a) ? a : (ARMS[a] || ARMS.down);
  return [o.x + sg * ex * u, o.y - ey * u];
};
const headAt = (o) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return [o.x, o.y - 124 * u, (o.age === "kid" ? 25 : 22) * u]; };
// a person lying in bed: just the head on the pillow, blanket over the body
function inBed(k, x, y, w, o) {
  const { PAL } = k, r = o.r || 22;
  return k.R(x - 6, y - 110, 18, 110, PAL.wood, 4) + k.R(x, y - 56, w, 40, PAL.woodL, 6) + k.R(x, y - 76, w, 26, PAL.white, 10) + k.E(x + 40, y - 84, 32, 14, PAL.paper)
    + head(k, { x: x + 44, y: y - 88 - r * .75, r, skin: o.skin || PAL.skin[0], hair: o.hair || "short", hc: o.hc || PAL.hair.brown, mood: o.mood, look: o.look || 0 })
    + k.R(x + 18, y - 82 + (o.up || 0), w - 14, 40 - (o.up || 0), o.blanket || PAL.purple, 12) + k.R(x + 4, y - 16, 10, 16, PAL.wood, 2) + k.R(x + w - 14, y - 16, 10, 16, PAL.wood, 2);
}
function baby(k, x, y, s = 1, mood = "happy", wrap) {
  const { PAL } = k;
  return k.E(x + 16 * s, y + 8 * s, 30 * s, 17 * s, wrap || PAL.blueL) + head(k, { x: x - 10 * s, y, r: 18 * s, skin: PAL.skin[0], hair: "bald", hc: PAL.skin[0], mood })
    + k.D(`<path d="M${x - 12 * s},${y - 17 * s} q${4 * s},${-7 * s} ${7 * s},0" stroke="${PAL.hair.blond}" stroke-width="${2.4 * s}" fill="none"/>`);
}

// ---------- symbols ----------
const heart = (k, x, y, s = 1, c) => k.P(`M${x},${y + 8 * s} C${x - 16 * s},${y - 2 * s} ${x - 10 * s},${y - 16 * s} ${x},${y - 8 * s} C${x + 10 * s},${y - 16 * s} ${x + 16 * s},${y - 2 * s} ${x},${y + 8 * s}Z`, c || k.PAL.red2);
const hearts = (k, pts, c) => pts.map(([x, y, s]) => heart(k, x, y, s, c)).join("");
const zz = (k, x, y, s = 1, c) => k.line([0, 1, 2].map(i => { const q = s * (1 - i * .22), X = x + i * 14 * s, Y = y - i * 16 * s; return `M${X},${Y} h${10 * q} l${-10 * q},${11 * q} h${10 * q}`; }).join(" "), c || k.PAL.blue, 2.6 * s);
const steam = (k, x, y, s = 1) => k.line(`M${x - 22 * s},${y} q-6,-8 0,-14 q6,-6 0,-14 M${x + 22 * s},${y} q6,-8 0,-14 q-6,-6 0,-14`, k.PAL.grayD, 3.2 * s);
const shake = (k, x, y, h = 40, gap = 40) => k.line(`M${x - gap},${y} q-5,${h / 4} 0,${h / 2} q5,${h / 4} 0,${h / 2} M${x - gap - 8},${y + 6} q-4,${h / 5} 0,${h * .38} M${x + gap},${y} q5,${h / 4} 0,${h / 2} q-5,${h / 4} 0,${h / 2} M${x + gap + 8},${y + 6} q4,${h / 5} 0,${h * .38}`, k.PAL.grayD, 2.4);
const rays = (k, x, y, r, n = 8, c, w = 3) => k.line([...Array(n)].map((_, i) => { const a = i * Math.PI * 2 / n - Math.PI / 2; return `M${x + Math.cos(a) * r},${y + Math.sin(a) * r} L${x + Math.cos(a) * (r + 12)},${y + Math.sin(a) * (r + 12)}`; }).join(" "), c || k.PAL.gold, w);
const sound = (k, x, y, dir = 1, s = 1, c) => k.line(`M${x},${y - 14 * s} q${dir * 8 * s},${14 * s} 0,${28 * s} M${x + dir * 10 * s},${y - 22 * s} q${dir * 12 * s},${22 * s} 0,${44 * s} M${x + dir * 20 * s},${y - 30 * s} q${dir * 16 * s},${30 * s} 0,${60 * s}`, c || k.PAL.ink, 3 * s);
const note = (k, x, y, s = 1, c) => k.E(x, y, 6 * s, 4.6 * s, c || k.PAL.ink, -20) + k.R(x + 4 * s, y - 24 * s, 3 * s, 24 * s, c || k.PAL.ink, 1) + k.P(`M${x + 7 * s},${y - 24 * s} q${10 * s},${4 * s} ${8 * s},${14 * s} q${-2 * s},${-8 * s} ${-8 * s},${-8 * s}Z`, c || k.PAL.ink);
const confetti = (k, x0, y0, w, h, n = 14) => k.D([...Array(n)].map((_, i) => { const X = x0 + ((i * 53) % w), Y = y0 + ((i * 37) % h), c = [k.PAL.red2, k.PAL.gold, k.PAL.teal, k.PAL.purple, k.PAL.blue2][i % 5]; return `<rect x="${X}" y="${Y}" width="7" height="4" rx="1" fill="${c}" transform="rotate(${i * 41} ${X} ${Y})"/>`; }).join(""));
const thought = (k, x, y, w, h, inner) => k.E(x, y, w / 2, h / 2, k.PAL.white) + k.C(x - w * .32, y + h * .62, 8, k.PAL.white) + k.C(x - w * .42, y + h * .9, 5, k.PAL.white) + inner;
const star = (k, x, y, s = 1, c) => k.P(`M${x},${y - 10 * s} l${3 * s},${7 * s} l${7 * s},${1 * s} l${-5 * s},${5 * s} l${1.5 * s},${7 * s} l${-6.5 * s},${-3.5 * s} l${-6.5 * s},${3.5 * s} l${1.5 * s},${-7 * s} l${-5 * s},${-5 * s} l${7 * s},${-1 * s}Z`, c || k.PAL.gold);
const flakes = (k, pts) => k.D(pts.map(([x, y]) => `<g stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M${x - 5},${y} h10 M${x},${y - 5} v10 M${x - 3.5},${y - 3.5} l7,7 M${x - 3.5},${y + 3.5} l7,-7"/></g>`).join(""));
const rain = (k, x0, y0, w, h, c) => k.D([...Array(Math.round(w / 14))].map((_, i) => [...Array(Math.round(h / 34))].map((_, j) => `<path d="M${x0 + i * 14 + (j % 2) * 7},${y0 + j * 34} l-4,12" stroke="${c || k.PAL.blue2}" stroke-width="2.4" stroke-linecap="round"/>`).join("")).join(""));
const cloud = (k, x, y, s = 1, c) => k.E(x, y, 40 * s, 16 * s, c || k.PAL.grayL) + k.C(x - 14 * s, y - 10 * s, 16 * s, c || k.PAL.grayL) + k.C(x + 12 * s, y - 14 * s, 20 * s, c || k.PAL.grayL);

// ---------- props ----------
function teddy(k, x, y, s = 1, broken = false) {
  const { PAL } = k, c = PAL.tan, d = PAL.brown;
  let g = k.E(x, y - 22 * s, 20 * s, 24 * s, c) + k.E(x - 12 * s, y - 2 * s, 9 * s, 7 * s, c) + k.E(x + 12 * s, y - 2 * s, 9 * s, 7 * s, c);
  g += k.E(x - 22 * s, y - 30 * s, 7 * s, 12 * s, c, 30);
  if (!broken) g += k.E(x + 22 * s, y - 30 * s, 7 * s, 12 * s, c, -30);
  else g += k.D(`<path d="M${x + 16 * s},${y - 38 * s} l${4 * s},${-3 * s} l${2 * s},${4 * s} l${3 * s},${-2 * s}" stroke="${PAL.ink}" stroke-width="${1.6 * s}" fill="none"/>`) + k.C(x + 19 * s, y - 34 * s, 4 * s, PAL.paper);
  const hy = y - 58 * s, rot = broken ? 18 : 0;
  g += k.g(`rotate(${rot} ${x} ${hy + 14 * s})`, k.C(x - 13 * s, hy - 13 * s, 7 * s, c) + k.C(x + 13 * s, hy - 13 * s, 7 * s, c) + k.C(x, hy, 17 * s, c) + k.E(x, hy + 6 * s, 8 * s, 6 * s, PAL.cream)
    + k.D(`<circle cx="${x - 6 * s}" cy="${hy - 3 * s}" r="${2.2 * s}" fill="${PAL.ink}"/><circle cx="${x + 6 * s}" cy="${hy - 3 * s}" r="${2.2 * s}" fill="${PAL.ink}"/><circle cx="${x}" cy="${hy + 4 * s}" r="${2.4 * s}" fill="${PAL.ink}"/><circle cx="${x - 13 * s}" cy="${hy - 13 * s}" r="${3 * s}" fill="${d}"/><circle cx="${x + 13 * s}" cy="${hy - 13 * s}" r="${3 * s}" fill="${d}"/>`));
  g += k.D(`<path d="M${x},${y - 38 * s} v${26 * s}" stroke="${d}" stroke-width="${1.4 * s}" stroke-dasharray="${3 * s} ${3 * s}"/>`);
  return g;
}
const teddyArm = (k, x, y, s = 1) => k.E(x, y, 12 * s, 7 * s, k.PAL.tan, 10) + k.C(x - 12 * s, y - 4 * s, 4.5 * s, k.PAL.paper) + k.C(x - 15 * s, y + 2 * s, 3.5 * s, k.PAL.paper);
function cake(k, x, y, s = 1, candles = 3) {
  const { PAL } = k;
  let g = k.E(x, y, 46 * s, 8 * s, PAL.white) + k.R(x - 38 * s, y - 30 * s, 76 * s, 28 * s, PAL.rose, 6) + k.R(x - 30 * s, y - 52 * s, 60 * s, 24 * s, PAL.rose, 6);
  g += k.D(`<path d="M${x - 38 * s},${y - 24 * s} q${9.5 * s},${8 * s} ${19 * s},0 t${19 * s},0 t${19 * s},0 t${19 * s},0 M${x - 30 * s},${y - 46 * s} q${7.5 * s},${7 * s} ${15 * s},0 t${15 * s},0 t${15 * s},0 t${15 * s},0" stroke="${PAL.white}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`);
  for (let i = 0; i < candles; i++) { const cx = x + (i - (candles - 1) / 2) * 16 * s; g += k.R(cx - 3 * s, y - 68 * s, 6 * s, 16 * s, [PAL.blue2, PAL.gold, PAL.teal][i % 3], 2) + k.E(cx, y - 74 * s, 3.4 * s, 6 * s, PAL.orange); }
  return g;
}
const balloon = (k, x, y, c, s = 1) => k.line(`M${x},${y + 24 * s} q-6,20 4,44`, k.PAL.grayD, 1.6) + k.E(x, y, 17 * s, 21 * s, c) + k.P(`M${x - 3 * s},${y + 21 * s} h${6 * s} l${-3 * s},${5 * s}Z`, c) + k.D(`<ellipse cx="${x - 6 * s}" cy="${y - 7 * s}" rx="${3 * s}" ry="${6 * s}" fill="#fff" opacity=".5"/>`);
const gift = (k, x, y, w = 50, h = 40, c, rib) => k.R(x - w / 2, y - h, w, h, c || k.PAL.teal, 3) + k.R(x - w / 2 - 4, y - h - 10, w + 8, 12, c || k.PAL.teal, 3) + k.R(x - 5, y - h - 10, 10, h + 10, rib || k.PAL.gold, 1) + k.E(x - 10, y - h - 16, 10, 6, rib || k.PAL.gold, 20) + k.E(x + 10, y - h - 16, 10, 6, rib || k.PAL.gold, -20);
const thermo = (k, x, y, rot = -20) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 3, y - 30, 6, 30, k.PAL.white, 3) + k.C(x, y, 5, k.PAL.red2) + k.D(`<rect x="${x - 1.2}" y="${y - 22}" width="2.4" height="20" fill="${k.PAL.red2}"/>`));
const bowl = (k, x, y, c, food = true) => (food ? k.E(x, y - 14, 20, 7, k.PAL.brown) + k.D(`<circle cx="${x - 8}" cy="${y - 17}" r="3" fill="${k.PAL.brownD}"/><circle cx="${x + 4}" cy="${y - 18}" r="3" fill="${k.PAL.brownD}"/><circle cx="${x + 10}" cy="${y - 15}" r="3" fill="${k.PAL.brownD}"/>`) : "") + k.P(`M${x - 24},${y - 14} h48 l-6,14 h-36Z`, c || k.PAL.red2);
const tv = (k, x, y, w = 80, h = 56, screen) => k.R(x - w / 2, y - h, w, h, k.PAL.dark, 6) + k.R(x - w / 2 + 6, y - h + 6, w - 12, h - 12, screen || k.PAL.blueL, 3) + k.R(x - 4, y, 8, 10, k.PAL.dark, 1) + k.R(x - 20, y + 8, 40, 5, k.PAL.dark, 2);
const cabinet = (k, x, y, w = 90, h = 40) => k.R(x, y - h, w, h, k.PAL.woodL, 4) + k.D(`<path d="M${x + w / 2},${y - h + 4} V${y - 4}" stroke="${k.PAL.wood}" stroke-width="2"/><circle cx="${x + w / 2 - 6}" cy="${y - h / 2}" r="2.5" fill="${k.PAL.wood}"/><circle cx="${x + w / 2 + 6}" cy="${y - h / 2}" r="2.5" fill="${k.PAL.wood}"/>`);
function armchair(k, x, y, c) {
  return k.R(x - 46, y - 110, 92, 70, c, 18) + k.R(x - 58, y - 70, 26, 62, c, 10) + k.R(x + 32, y - 70, 26, 62, c, 10) + k.R(x - 40, y - 50, 80, 34, c, 10) + k.R(x - 48, y - 10, 10, 10, k.PAL.wood, 2) + k.R(x + 38, y - 10, 10, 10, k.PAL.wood, 2);
}
const armFront = (k, x, y, c) => k.R(x - 58, y - 70, 26, 62, c, 10) + k.R(x + 32, y - 70, 26, 62, c, 10);
const crib = (k, x, y, w = 140, h = 70, c) => k.R(x, y - h, w, 10, c || k.PAL.white, 4) + k.R(x, y - 18, w, 10, c || k.PAL.white, 4) + [...Array(Math.round(w / 18) + 1)].map((_, i) => k.R(x + 2 + i * (w - 10) / Math.round(w / 18), y - h, 6, h - 10, c || k.PAL.white, 2)).join("") + k.R(x - 4, y - h - 12, 10, h + 12, c || k.PAL.white, 3) + k.R(x + w - 6, y - h - 12, 10, h + 12, c || k.PAL.white, 3);
const cribBack = (k, x, y, w = 140, h = 70) => k.R(x + 4, y - h + 6, w - 8, h - 20, k.PAL.blueL, 4);
function bench(k, x, y, w = 140) {
  const { PAL } = k;
  return k.R(x + 10, y - 40, 10, 40, PAL.dark, 2) + k.R(x + w - 20, y - 40, 10, 40, PAL.dark, 2) + k.R(x, y - 86, w, 12, PAL.woodL, 4) + k.R(x, y - 68, w, 12, PAL.woodL, 4) + k.R(x - 4, y - 46, w + 8, 12, PAL.woodL, 4);
}
function trophy(k, x, y, s = 1) {
  const { PAL } = k;
  return k.R(x - 16 * s, y - 12 * s, 32 * s, 12 * s, PAL.brownD, 2) + k.R(x - 5 * s, y - 26 * s, 10 * s, 16 * s, PAL.gold, 2) + k.L(`M${x - 18 * s},${y - 56 * s} q${-14 * s},${2 * s} ${-10 * s},${14 * s} q${4 * s},${8 * s} ${12 * s},${6 * s}`, PAL.gold, 4 * s) + k.L(`M${x + 18 * s},${y - 56 * s} q${14 * s},${2 * s} ${10 * s},${14 * s} q${-4 * s},${8 * s} ${-12 * s},${6 * s}`, PAL.gold, 4 * s)
    + k.P(`M${x - 20 * s},${y - 62 * s} h${40 * s} q0,${34 * s} ${-20 * s},${36 * s} q${-20 * s},${-2 * s} ${-20 * s},${-36 * s}Z`, PAL.gold) + star(k, x, y - 46 * s, .8 * s, PAL.white);
}
function bike(k, x, y, c, s = 1) {
  const { PAL } = k, R = 22 * s;
  const wheel = (cx) => k.C(cx, y - R, R, PAL.dark) + k.C(cx, y - R, R - 5 * s, PAL.grayL) + k.D(`<circle cx="${cx}" cy="${y - R}" r="${R - 5 * s}" fill="none" stroke="${PAL.dark}" stroke-width="1"/><path d="M${cx - R + 5 * s},${y - R} h${2 * R - 10 * s} M${cx},${y - 2 * R + 5 * s} v${2 * R - 10 * s}" stroke="${PAL.grayD}" stroke-width="1.2"/>`);
  const a = x - 36 * s, b = x + 36 * s;
  return wheel(a) + wheel(b) + k.L(`M${a},${y - R} L${x - 6 * s},${y - R} L${x + 22 * s},${y - 56 * s} L${x - 14 * s},${y - 56 * s} Z M${x - 14 * s},${y - 56 * s} L${a},${y - R} M${x + 22 * s},${y - 56 * s} L${b},${y - R} M${x - 16 * s},${y - 56 * s} l${-4 * s},${-10 * s} M${x + 22 * s},${y - 56 * s} l${4 * s},${-14 * s}`, c, 5 * s)
    + k.R(x - 30 * s, y - 70 * s, 22 * s, 7 * s, PAL.ink, 3) + k.L(`M${x + 18 * s},${y - 72 * s} h${18 * s}`, PAL.ink, 5 * s);
}
const bigBow = (k, x, y, c) => k.P(`M${x},${y} l-22,-14 q-6,14 0,28Z M${x},${y} l22,-14 q6,14 0,28Z`, c) + k.C(x, y, 6, c) + k.L(`M${x - 3},${y + 4} l-8,18 M${x + 3},${y + 4} l8,18`, c, 5);
function doorFrame(k, x, y, w = 76, h = 150) { return k.R(x - 6, y - h - 6, w + 12, h + 6, k.PAL.paper, 3); }
const counter = (k, x, y, w, h, c, topc) => k.R(x, y - h, w, h, c || k.PAL.woodL, 3) + k.R(x - 4, y - h - 8, w + 8, 10, topc || k.PAL.wood, 3);
function paper(k, x, y, w, h, rot = 0, inner = "") { return k.g(`rotate(${rot} ${x + w / 2} ${y + h / 2})`, k.R(x, y, w, h, k.PAL.white, 2) + inner); }
const lines = (k, x, y, w, n, gap = 8, c) => k.D(`<path d="${[...Array(n)].map((_, i) => `M${x},${y + i * gap} h${w * (i % 3 === 2 ? .6 : 1)}`).join(" ")}" stroke="${c || k.PAL.grayL}" stroke-width="2.4" stroke-linecap="round"/>`);
const clockAt = (k, x, y, r, hh, mm = 0) => { const a = (hh % 12 + mm / 60) * Math.PI / 6, b = mm * Math.PI / 30; return k.C(x, y, r, k.PAL.paper) + k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${k.PAL.dark}" stroke-width="3"/>` + [0, 3, 6, 9].map(i => { const q = i * Math.PI / 6; return `<circle cx="${x + Math.sin(q) * r * .78}" cy="${y - Math.cos(q) * r * .78}" r="1.6" fill="${k.PAL.dark}"/>`; }).join("") + `<path d="M${x},${y} L${x + Math.sin(a) * r * .5},${y - Math.cos(a) * r * .5} M${x},${y} L${x + Math.sin(b) * r * .75},${y - Math.cos(b) * r * .75}" stroke="${k.PAL.dark}" stroke-width="2.6" stroke-linecap="round"/>`); };
const nightWin = (k, x, y, w = 70, h = 60) => k.window(x, y, w, h, k.PAL.navy) + k.D(`<circle cx="${x + w * .7}" cy="${y + h * .3}" r="${h * .13}" fill="${k.PAL.cream}"/><circle cx="${x + w * .76}" cy="${y + h * .26}" r="${h * .11}" fill="${k.PAL.navy}"/><circle cx="${x + w * .25}" cy="${y + h * .7}" r="1.6" fill="#fff"/><circle cx="${x + w * .35}" cy="${y + h * .25}" r="1.6" fill="#fff"/>`);
const pot = (k, x, y, w = 60, c, steamy = true) => k.R(x - w / 2, y - w * .6, w, w * .6, c || k.PAL.red2, 8) + k.R(x - w / 2 - 6, y - w * .62, w + 12, 8, c || k.PAL.red2, 4) + k.R(x - 8, y - w * .72, 16, 6, k.PAL.dark, 3) + (steamy ? k.line(`M${x - 12},${y - w * .8} q-6,-8 0,-16 q6,-8 0,-16 M${x + 10},${y - w * .8} q-6,-8 0,-16 q6,-8 0,-16`, "#ffffffcc", 3) : "");
const broccoli = (k, x, y, s = 1) => k.R(x - 4 * s, y - 14 * s, 8 * s, 14 * s, k.PAL.grass, 3) + k.C(x - 8 * s, y - 18 * s, 8 * s, k.PAL.leafD) + k.C(x + 8 * s, y - 18 * s, 8 * s, k.PAL.leafD) + k.C(x, y - 25 * s, 9 * s, k.PAL.leaf);
const spider = (k, x, y, s = 1) => k.line([-1, 1].map(sg => [-.6, -.2, .2, .6].map(a => `M${x},${y} q${sg * 18 * s},${(a * 30 - 14) * s} ${sg * 26 * s},${(a * 40 + 10) * s}`).join(" ")).join(" "), k.PAL.ink, 3 * s) + k.E(x, y, 12 * s, 10 * s, k.PAL.ink) + k.C(x, y - 12 * s, 7 * s, k.PAL.ink) + k.D(`<circle cx="${x - 3 * s}" cy="${y - 13 * s}" r="${1.8 * s}" fill="#fff"/><circle cx="${x + 3 * s}" cy="${y - 13 * s}" r="${1.8 * s}" fill="#fff"/>`);
const micStand = (k, x, y, h = 120) => k.E(x, y, 22, 5, k.PAL.dark) + k.R(x - 2.5, y - h, 5, h, k.PAL.dark, 2) + k.R(x - 6, y - h - 22, 12, 24, k.PAL.grayD, 6) + k.D(`<path d="M${x - 4},${y - h - 16} h8 M${x - 4},${y - h - 10} h8" stroke="${k.PAL.grayL}" stroke-width="1.5"/>`);
function goal(k, x, y, w = 90, h = 56) { return k.D(`<path d="${[...Array(7)].map((_, i) => `M${x + i * w / 6},${y - h} V${y}`).join(" ")} ${[...Array(4)].map((_, i) => `M${x},${y - h + i * h / 4} H${x + w}`).join(" ")}" stroke="#ffffffaa" stroke-width="1.4"/>`) + k.L(`M${x},${y} V${y - h} H${x + w} V${y}`, k.PAL.white, 5); }
// a cat whose face we redraw: wide-eyed / angry / heart-eyed / sad
function catMood(k, x, base, s, col, mood) {
  const { PAL } = k, hy = base - 58 * s;
  let g = "";
  if (mood === "scared") g += k.P(`M${x - 28 * s},${base} ${[...Array(9)].map((_, i) => `L${x - 28 * s + i * 7 * s},${base - 40 * s - (i % 2) * 12 * s}`).join(" ")} L${x + 28 * s},${base}Z`, col);
  g += k.cat(x, base, s, col);
  if (mood === "scared") g += k.D(`<circle cx="${x - 7 * s}" cy="${hy - 2 * s}" r="${6 * s}" fill="#fff" stroke="${PAL.ink}" stroke-width="${1.2 * s}"/><circle cx="${x + 7 * s}" cy="${hy - 2 * s}" r="${6 * s}" fill="#fff" stroke="${PAL.ink}" stroke-width="${1.2 * s}"/><circle cx="${x - 7 * s}" cy="${hy - 2 * s}" r="${1.6 * s}" fill="${PAL.ink}"/><circle cx="${x + 7 * s}" cy="${hy - 2 * s}" r="${1.6 * s}" fill="${PAL.ink}"/><ellipse cx="${x}" cy="${hy + 10 * s}" rx="${3 * s}" ry="${4 * s}" fill="${PAL.ink}"/>`);
  if (mood === "angry") g += k.line(`M${x - 13 * s},${hy - 11 * s} l${9 * s},${5 * s} M${x + 13 * s},${hy - 11 * s} l${-9 * s},${5 * s}`, PAL.ink, 2.2 * s) + k.D(`<path d="M${x - 5 * s},${hy + 11 * s} q${5 * s},${-4 * s} ${10 * s},0" stroke="${PAL.ink}" stroke-width="${1.6 * s}" fill="none"/>`);
  if (mood === "love") g += k.D([-1, 1].map(sg => { const X = x + sg * 6 * s, Y = hy - 2 * s; return `<path d="M${X},${Y + 4 * s} C${X - 7 * s},${Y - 1 * s} ${X - 4 * s},${Y - 7 * s} ${X},${Y - 3 * s} C${X + 4 * s},${Y - 7 * s} ${X + 7 * s},${Y - 1 * s} ${X},${Y + 4 * s}Z" fill="${PAL.red2}"/>`; }).join(""));
  return g;
}
// the kit dog with an extra expression painted over its face
function dogMood(k, x, base, s, col, mood) {
  const { PAL } = k, ey = base - 102 * s;
  let g = k.dog(x, base, s, col);
  if (mood === "bark") g += k.D(`<path d="M${x - 18 * s},${ey - 14 * s} l${11 * s},${6 * s} M${x + 18 * s},${ey - 14 * s} l${-11 * s},${6 * s}" stroke="${PAL.ink}" stroke-width="${3 * s}" stroke-linecap="round"/><ellipse cx="${x}" cy="${base - 72 * s}" rx="${11 * s}" ry="${8 * s}" fill="${PAL.ink}"/><path d="M${x - 8 * s},${base - 78 * s} l${3 * s},${5 * s} l${3 * s},${-5 * s} M${x + 2 * s},${base - 78 * s} l${3 * s},${5 * s} l${3 * s},${-5 * s}" fill="#fff"/>`);
  if (mood === "sad") g += k.D(`<path d="M${x - 18 * s},${ey - 8 * s} l${10 * s},${-6 * s} M${x + 18 * s},${ey - 8 * s} l${-10 * s},${-6 * s}" stroke="${PAL.ink}" stroke-width="${2.6 * s}" stroke-linecap="round"/><path d="M${x - 8 * s},${base - 72 * s} q${8 * s},${-6 * s} ${16 * s},0" stroke="${col}" stroke-width="${5 * s}" fill="none"/><path d="M${x - 7 * s},${base - 70 * s} q${7 * s},${-6 * s} ${14 * s},0" stroke="${PAL.ink}" stroke-width="${2.4 * s}" fill="none"/>`);
  if (mood === "yawn") g += k.D(`<circle cx="${x - 12 * s}" cy="${ey}" r="${5 * s}" fill="${col}"/><circle cx="${x + 12 * s}" cy="${ey}" r="${5 * s}" fill="${col}"/><path d="M${x - 17 * s},${ey} q${5 * s},${4 * s} ${10 * s},0 M${x + 7 * s},${ey} q${5 * s},${4 * s} ${10 * s},0" stroke="${PAL.ink}" stroke-width="${2.6 * s}" fill="none" stroke-linecap="round"/><ellipse cx="${x}" cy="${base - 70 * s}" rx="${10 * s}" ry="${13 * s}" fill="${PAL.ink}"/><ellipse cx="${x}" cy="${base - 63 * s}" rx="${6 * s}" ry="${5 * s}" fill="${PAL.pink}"/>`);
  if (mood === "happy") g += k.D(`<path d="M${x - 5 * s},${base - 72 * s} h${10 * s} v${8 * s} a${5 * s},${5 * s} 0 0 1 ${-10 * s},0Z" fill="${PAL.pink}"/>`);
  return g;
}


const flower = (k, x, y, h = 40, c) => k.L(`M${x},${y} V${y - h}`, k.PAL.leafD, 3) + k.E(x + 7, y - h * .45, 7, 3.5, k.PAL.leaf, -30)
  + [0, 1, 2, 3, 4].map(i => { const a = i * Math.PI * 2 / 5; return k.C(x + Math.cos(a) * 7, y - h + Math.sin(a) * 7, 6, c || k.PAL.pink); }).join("") + k.C(x, y - h, 4.5, k.PAL.gold);
const fence = (k, y0 = 170, y1 = 222, c) => [...Array(11)].map((_, i) => k.P(`M${i * 28 + 4},${y1} V${y0 + 8} l9,-9 l9,9 V${y1}Z`, c || k.PAL.paper)).join("") + k.R(0, y0 + 16, 300, 7, c || k.PAL.paper, 2) + k.R(0, y1 - 18, 300, 7, c || k.PAL.paper, 2);
const can = (k, x, y, c) => k.R(x, y, 34, 26, c || k.PAL.teal, 5) + k.L(`M${x + 34},${y + 18} L${x + 54},${y - 2}`, c || k.PAL.teal, 6) + k.E(x + 56, y - 4, 6, 4, c || k.PAL.teal, -40) + k.L(`M${x + 4},${y} q14,-16 26,0`, c || k.PAL.teal, 4);
const drops = (k, pts, c) => k.D(pts.map(([x, y]) => `<path d="M${x},${y} q-3,5 0,7 q3,-2 0,-7Z" fill="${c || k.PAL.blue2}"/>`).join(""));
const cone = (k, x, y, s = 1) => k.P(`M${x - 11 * s},${y} h${22 * s} l${-11 * s},${30 * s}Z`, k.PAL.tan) + k.D(`<path d="M${x - 7 * s},${y + 4 * s} l${10 * s},${12 * s} M${x + 7 * s},${y + 4 * s} l${-10 * s},${12 * s}" stroke="${k.PAL.brown}" stroke-width="1.4"/>`);
const scoop = (k, x, y, s = 1, c) => k.C(x, y, 13 * s, c || k.PAL.rose) + k.P(`M${x - 13 * s},${y + 2 * s} q${4 * s},${8 * s} ${8 * s},${2 * s} q${4 * s},${8 * s} ${9 * s},${0} q${4 * s},${7 * s} ${9 * s},${-2 * s}Z`, c || k.PAL.rose);
const splat = (k, x, y, c) => k.P(`M${x - 34},${y} q-4,-10 8,-12 q2,-12 16,-8 q10,-10 20,0 q14,-2 12,10 q10,4 4,10Z`, c || k.PAL.rose) + cone(k, x + 30, y - 6, .8).replace(/^/, "");
const stuffing = (k, pts) => pts.map(([x, y, r]) => k.C(x, y, r, k.PAL.paper) + k.C(x + r * .7, y - r * .4, r * .7, k.PAL.paper)).join("");
const bottle = (k, x, y, full = false, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 10, y - 40, 20, 40, k.PAL.white, 6) + (full ? k.D(`<rect x="${x - 8}" y="${y - 30}" width="16" height="28" rx="4" fill="${k.PAL.cream}"/>`) : "") + k.R(x - 11, y - 46, 22, 8, k.PAL.blue2, 3) + k.E(x, y - 52, 5, 7, k.PAL.gold));
const onion = (k, x, y, half = false) => half ? k.E(x, y, 18, 12, k.PAL.lilac) + k.D(`<ellipse cx="${x}" cy="${y}" rx="12" ry="7" fill="none" stroke="#fff" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="6" ry="3" fill="none" stroke="#fff" stroke-width="2"/>`)
  : k.P(`M${x},${y - 30} q4,10 16,16 q8,14 -4,20 h-24 q-12,-6 -4,-20 q12,-6 16,-16Z`, k.PAL.purple) + k.D(`<path d="M${x - 6},${y - 12} q6,10 0,16 M${x + 6},${y - 12} q-6,10 0,16" stroke="${k.PAL.lilac}" stroke-width="1.6" fill="none"/>`);
const knife = (k, x, y, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x, y - 5, 22, 10, k.PAL.ink, 3) + k.P(`M${x + 22},${y - 5} h34 q8,0 4,10 h-38Z`, k.PAL.grayL));
const camera = (k, x, y) => k.L(`M${x},${y - 92} L${x - 30},${y} M${x},${y - 92} L${x + 30},${y} M${x},${y - 92} L${x},${y}`, k.PAL.dark, 4) + k.R(x - 30, y - 128, 60, 40, k.PAL.dark, 6) + k.R(x - 18, y - 136, 20, 10, k.PAL.dark, 3) + k.C(x + 28, y - 108, 14, k.PAL.grayD) + k.C(x + 28, y - 108, 8, k.PAL.blue) + k.R(x - 20, y - 122, 12, 7, k.PAL.grayL, 2);
const flash = (k, x, y) => k.C(x, y, 9, k.PAL.sun) + rays(k, x, y, 12, 8, k.PAL.gold, 3);
const whistle = (k, x, y) => k.R(x - 6, y - 5, 16, 10, k.PAL.grayL, 4) + k.C(x - 6, y, 6, k.PAL.grayL);
const tissueBox = (k, x, y) => k.R(x - 18, y - 22, 36, 22, k.PAL.blue2, 3) + k.P(`M${x - 8},${y - 22} q8,-18 16,0Z`, k.PAL.white);
const pills = (k, x, y) => k.R(x - 9, y - 26, 18, 26, k.PAL.orange, 3) + k.R(x - 10, y - 32, 20, 8, k.PAL.white, 2);
const mug = (k, x, y, c) => k.L(`M${x + 9},${y - 16} q9,0 8,7 q-1,6 -8,5`, c || k.PAL.red, 4) + k.R(x - 11, y - 22, 22, 22, c || k.PAL.red, 4);
const stetho = (k, x, y, u = 1) => k.line(`M${x - 12 * u},${y - 100 * u} q-4,26 6,38 q10,8 14,-2`, k.PAL.grayD, 3 * u) + k.line(`M${x + 12 * u},${y - 100 * u} q4,20 -6,36`, k.PAL.grayD, 3 * u) + k.D(`<circle cx="${x + 8 * u}" cy="${y - 62 * u}" r="${5 * u}" fill="${k.PAL.grayL}" stroke="${k.PAL.grayD}" stroke-width="2"/>`);
const rabbit = (k, x, y, s = 1) => k.E(x - 5 * s, y - 34 * s, 4 * s, 14 * s, k.PAL.white, -10) + k.E(x + 5 * s, y - 34 * s, 4 * s, 14 * s, k.PAL.white, 10) + k.C(x, y - 16 * s, 11 * s, k.PAL.white) + k.E(x, y + 8 * s, 13 * s, 16 * s, k.PAL.white)
  + k.D(`<circle cx="${x - 4 * s}" cy="${y - 18 * s}" r="${1.8 * s}" fill="${k.PAL.ink}"/><circle cx="${x + 4 * s}" cy="${y - 18 * s}" r="${1.8 * s}" fill="${k.PAL.ink}"/><circle cx="${x}" cy="${y - 13 * s}" r="${1.8 * s}" fill="${k.PAL.pink}"/><ellipse cx="${x - 5 * s}" cy="${y - 36 * s}" rx="${1.6 * s}" ry="${8 * s}" fill="${k.PAL.rose}"/><ellipse cx="${x + 5 * s}" cy="${y - 36 * s}" rx="${1.6 * s}" ry="${8 * s}" fill="${k.PAL.rose}"/>`);
const topHat = (k, x, y) => k.E(x, y, 30, 7, k.PAL.ink) + k.R(x - 20, y - 36, 40, 36, k.PAL.ink, 3) + k.R(x - 20, y - 10, 40, 7, k.PAL.red2, 1);
const umbrella = (k, x, y, h = 160) => k.R(x - 2.5, y - h, 5, h, k.PAL.grayD, 2) + k.P(`M${x - 70},${y - h + 26} Q${x},${y - h - 44} ${x + 70},${y - h + 26} q-17.5,-12 -35,0 q-17.5,-12 -35,0 q-17.5,-12 -35,0 q-17.5,-12 -35,0Z`, k.PAL.red2) + k.D(`<path d="M${x - 35},${y - h + 26} Q${x - 26},${y - h - 18} ${x},${y - h - 18} V${y - h + 26}Z M${x + 35},${y - h + 26} Q${x + 44},${y - h - 2} ${x + 70},${y - h + 26}Z" fill="#fff" opacity=".85"/>`);
const curtain = (k, x, w, flip = false) => k.P(flip ? `M${x + w},0 V236 Q${x + w * .4},200 ${x},236 Q${x + w * .2},120 ${x + w * .1},0Z` : `M${x},0 V236 Q${x + w * .6},200 ${x + w},236 Q${x + w * .8},120 ${x + w * .9},0Z`, k.PAL.redD) + k.D(`<path d="M${x + w * .35},0 Q${x + w * .4},120 ${x + w * .45},230 M${x + w * .65},0 Q${x + w * .6},120 ${x + w * .65},230" stroke="${k.PAL.red2}" stroke-width="4" fill="none"/>`);
const audience = (k, xs, y) => xs.map((x, i) => head(k, { x, y, r: 22, skin: k.PAL.skin[i % 5], hair: ["short", "long", "short", "bun", "short"][i % 5], hc: [k.PAL.hair.brown, k.PAL.hair.black, k.PAL.hair.blond, k.PAL.hair.red, k.PAL.hair.black][i % 5], back: true }) + k.R(x - 26, y + 18, 52, 60, [k.PAL.blue, k.PAL.teal, k.PAL.purple, k.PAL.green, k.PAL.orange][i % 5], 16)).join("");

// ---------- scenes ----------
export default {
  contento_1: (k) => {
    const { PAL } = k, o = { x: 120, y: 240, s: 1.25, hair: "bun", hc: PAL.hair.gray, glasses: true, dress: true, top: PAL.lilac, skin: PAL.skin[1], mood: "grin", arms: ["down", "front"] };
    const [hx, hy] = handAt(o, 1);
    return {
      bg: k.bg.outdoor({ trees: false }) + fence(k) + k.tree(36, 210, .7),
      subj: fig(k, o) + can(k, hx - 6, hy - 6) + drops(k, [[hx + 58, hy + 10], [hx + 64, hy + 24], [hx + 54, hy + 34]]) + flower(k, 228, 240, 46, PAL.red2) + flower(k, 252, 240, 34, PAL.gold) + flower(k, 276, 240, 50, PAL.pink) + flower(k, 34, 240, 38, PAL.purple),
    };
  },
  contento_2: (k) => ({
    bg: k.bg.park() + bench(k, 196, 214, 90),
    subj: dogMood(k, 120, 238, 1.15, k.PAL.tan, "happy") + k.line("M198,150 q8,-6 4,-14 M206,160 q10,-4 8,-14", k.PAL.ink, 2.4) + k.ball(210, 222, 16, k.PAL.red2),
  }),
  feliz_1: (k) => {
    const { PAL } = k, o = { x: 150, y: 238, s: 1.3, top: PAL.teal, hair: "short", hc: PAL.hair.black, skin: PAL.skin[2], mood: "grin", arms: ["hold", "hold"] };
    const [lx, ly] = handAt(o, 0), [rx, ry] = handAt(o, 1);
    return {
      bg: k.bg.living() + bowl(k, 250, 236, PAL.blue2),
      subj: fig(k, o) + k.dog(150, 176, .5, PAL.tan, PAL.brown) + k.C(lx - 2, ly + 4, 7.8, o.skin) + k.C(rx + 2, ry + 4, 7.8, o.skin) + hearts(k, [[84, 70, 1.2], [222, 52, 1], [236, 100, .8]]),
    };
  },
  feliz_2: (k) => {
    const { PAL } = k, g = { x: 104, y: 238, s: 1.15, top: PAL.navy, bottom: PAL.navy, bow: true, hair: "short", hc: PAL.hair.black, mood: "grin", arms: ["down", [38, 70]] },
      b = { x: 194, y: 238, s: 1.15, dress: true, top: PAL.white, hair: "long", hc: PAL.hair.red, hat: "veil", mood: "grin", arms: [[38, 70], "front"] };
    const [bx, by] = handAt(b, 1);
    return {
      bg: k.bg.outdoor({ trees: false }) + k.L("M40,236 V120 Q150,10 260,120 V236", PAL.leaf, 10) + [[40, 160], [40, 120], [70, 72], [112, 46], [150, 40], [188, 46], [230, 72], [260, 120], [260, 160]].map(([x, y], i) => k.C(x, y, 9, [PAL.rose, PAL.white, PAL.pink][i % 3])).join(""),
      subj: fig(k, g) + fig(k, b) + [[0, -8, PAL.rose], [-8, 2, PAL.white], [8, 2, PAL.pink], [0, 6, PAL.rose]].map(([dx, dy, c]) => k.C(bx + dx, by - 6 + dy, 7, c)).join("") + confetti(k, 70, 20, 160, 60, 12),
    };
  },
  triste_1: (k) => ({
    bg: k.bg.bedroom() + k.R(30, 214, 22, 22, k.PAL.blue2, 2) + k.R(54, 214, 22, 22, k.PAL.gold, 2) + k.R(42, 192, 22, 22, k.PAL.red2, 2),
    subj: fig(k, { x: 120, y: 238, s: 1.4, age: "kid", hair: "kid", top: k.PAL.red, mood: "sad", arms: ["down", "down"] }) + teddy(k, 214, 238, 1.1, true) + teddyArm(k, 262, 230),
  }),
  triste_2: (k) => {
    const { PAL } = k, o = { x: 120, y: 238, s: 1.4, age: "kid", hair: "pigtails", hc: PAL.hair.black, skin: PAL.skin[3], dress: true, top: PAL.pink, mood: "cry", arms: ["down", [42, 96]] };
    const [hx, hy] = handAt(o, 1);
    return { bg: k.bg.park() + k.tree(250, 206, .8), subj: fig(k, o) + cone(k, hx + 4, hy - 8) + splat(k, 212, 238) };
  },
  enfadado_1: (k) => {
    const { PAL } = k, o = { x: 96, y: 238, s: 1.3, top: PAL.blue2, hair: "short", beard: true, hc: PAL.hair.brown, mood: "angry", arms: ["hip", "point"] };
    const [hx, hy, r] = headAt(o);
    return {
      bg: k.bg.living({ frame: false }) + k.sofa(150, 236, 130, PAL.green) ,
      subj: fig(k, o) + steam(k, hx, hy - r - 6, 1.2) + k.R(172, 212, 46, 24, PAL.red, 8) + stuffing(k, [[176, 210, 8], [196, 214, 6], [160, 230, 6], [228, 232, 5], [250, 226, 5]]) + dogMood(k, 236, 238, .8, PAL.brown, "sad"),
    };
  },
  enfadado_2: (k) => {
    const { PAL } = k, o = { x: 70, y: 282, s: 1.15, top: PAL.green, hair: "short", hc: PAL.hair.black, skin: PAL.skin[2], mood: "shout", arms: ["down", "up"] };
    const [hx, hy, r] = headAt(o);
    return {
      bg: k.bg.street() + k.car(140, 258, PAL.gold, .55) + k.car(220, 258, PAL.blue2, .55) + k.car(285, 258, PAL.purple, .55),
      subj: k.car(196, 290, PAL.red2, .85) + fig(k, o) + steam(k, hx, hy - r - 6, 1.1) + sound(k, 130, 248, 1, .7),
    };
  },
  cansado_1: (k) => {
    const { PAL } = k, o = { x: 130, y: 240, s: 1.3, top: PAL.orange, bottom: PAL.navy, hair: "short", hc: PAL.hair.blond, mood: "sleepy", arms: ["down", "low"] };
    const [hx, hy, r] = headAt(o), [bx, by] = handAt(o, 1);
    return {
      bg: k.bg.park() + bench(k, 200, 214, 90),
      subj: fig(k, o) + k.L(`M${o.x - 24},${o.y - 124} Q${o.x},${o.y - 108} ${o.x + 24},${o.y - 124} l4,40 M${o.x - 24},${o.y - 124} l-4,40`, PAL.white, 9) + k.R(bx - 8, by - 8, 16, 34, PAL.blue2, 5) + k.R(bx - 6, by - 14, 12, 8, PAL.white, 2)
        + drops(k, [[hx - r - 10, hy - 20], [hx + r + 8, hy - 26], [hx + r + 14, hy - 6]], PAL.blueL) + k.line(`M${hx + r + 6},${hy + 18} q10,-2 16,4 M${hx + r + 8},${hy + 28} q10,0 14,6`, PAL.grayD, 2.4),
    };
  },
  cansado_2: (k) => {
    const { PAL } = k, o = { x: 160, y: 238, s: 1.3, top: PAL.purple, hair: "long", hc: PAL.hair.black, mood: "tired", arms: ["low", "down"] };
    const [hx, hy] = handAt(o, 0);
    return {
      bg: k.bg.room({ window: false }) + nightWin(k, 206, 36) + clockAt(k, 120, 58, 20, 10, 30) + k.door(20, 236, 64, 150, PAL.woodL, .7),
      subj: fig(k, o) + k.R(hx - 18, hy + 2, 36, 30, PAL.brownD, 5) + k.L(`M${hx - 10},${hy + 4} q10,-14 20,0`, PAL.brownD, 3) + k.E(232, 234, 12, 5, PAL.red2) + k.E(254, 232, 12, 5, PAL.red2, 20),
    };
  },
  aburrido_1: (k) => {
    const { PAL } = k;
    const q = [[54, PAL.blue, PAL.hair.black, "short"], [94, PAL.green, PAL.hair.blond, "long"], [134, PAL.orange, PAL.hair.brown, "short"], [174, PAL.teal, PAL.hair.gray, "bun"]];
    return {
      bg: `<rect width="300" height="300" fill="${PAL.wall3}"/>` + k.R(0, 236, 300, 64, PAL.tile) + k.R(0, 120, 30, 116, PAL.woodL, 3) + k.R(0, 70, 30, 50, PAL.blueL, 2) + clockAt(k, 120, 50, 20, 3, 50)
        + q.map(([x, c, hc, h]) => fig(k, { x, y: 236, s: .8, top: c, hair: h, hc, back: true })).join(""),
      subj: fig(k, { x: 244, y: 242, s: 1.25, top: PAL.red2, hair: "short", hc: PAL.hair.brown, skin: PAL.skin[1], mood: "bored", arms: ["chin", "down"] }),
    };
  },
  aburrido_2: (k) => {
    const { PAL } = k, o = { x: 160, y: 238, s: 1.35, age: "kid", hair: "kid", hc: PAL.hair.red, top: PAL.gold, legs: "sit", mood: "bored", arms: ["chin", [30, 58]] };
    return {
      bg: k.bg.classroom() + lines(k, 50, 60, 120, 5, 12, "#ffffffaa") + clockAt(k, 250, 150, 16, 2, 10),
      subj: fig(k, o) + k.table(90, 186, 140, 40) + k.book(176, 186, 40, 8, PAL.blue2) + k.R(110, 180, 36, 6, PAL.gold, 2),
    };
  },
  nervioso_1: (k) => {
    const { PAL } = k, o = { x: 150, y: 236, s: 1.3, hair: "spiky", hc: PAL.hair.black, top: PAL.blue2, skin: PAL.skin[0], legs: "sit", mood: "nervous", arms: [[34, 60], [34, 60]] };
    const [hx, hy, r] = headAt(o);
    return {
      bg: k.bg.classroom() + clockAt(k, 248, 150, 18, 9, 0) + lines(k, 50, 60, 120, 5, 12, "#ffffffaa"),
      subj: fig(k, o) + k.table(70, 184, 160, 40) + paper(k, 112, 140, 76, 46, -4, k.text(150, 154, "EXAMEN", 11, PAL.ink) + lines(k, 122, 164, 50, 3, 7)) + shake(k, hx, hy - 16, 40, r + 16),
    };
  },
  nervioso_2: (k) => {
    const { PAL } = k, o = { x: 160, y: 222, s: 1.25, age: "kid", hair: "kid", hc: PAL.hair.brown, top: PAL.gold, mood: "nervous", arms: ["hug", "hug"] };
    const [hx, hy, r] = headAt(o);
    return {
      bg: `<rect width="300" height="300" fill="${PAL.navy}"/>` + k.flat(`<path d="M120,0 L60,222 H260 L200,0Z" fill="${PAL.sun}" opacity=".25"/>`) + k.R(0, 222, 300, 78, PAL.wood) + curtain(k, 0, 60) + curtain(k, 240, 60, true),
      subj: fig(k, o) + micStand(k, 104, 222, 92) + shake(k, hx, hy - 10, 46, r + 14) + audience(k, [40, 110, 190, 260], 266),
    };
  },
  preocupado_1: (k) => {
    const { PAL } = k, m = { x: 240, y: 238, s: 1.2, dress: true, top: PAL.rose, hair: "bun", hc: PAL.hair.brown, mood: "worried", arms: ["cheek", "cheek"] };
    return {
      bg: k.bg.bedroom({ window: false }),
      subj: inBed(k, 20, 238, 170, { mood: "sick", hair: "kid", hc: PAL.hair.blond, r: 28 }) + thermo(k, 72, 149, 60) + fig(k, m),
    };
  },
  preocupado_2: (k) => {
    const { PAL } = k, o = { x: 96, y: 240, s: 1.25, top: PAL.teal, hair: "short", must: true, hc: PAL.hair.black, skin: PAL.skin[3], mood: "worried", arms: ["cheek", "cheek"] };
    return {
      bg: k.bg.outdoor({ trees: false }) + fence(k, 180, 226),
      subj: k.tree(220, 238, 1.45) + k.R(170, 112, 60, 9, PAL.trunk, 4) + catMood(k, 186, 112, .62, PAL.orange, "scared") + fig(k, o),
    };
  },
  enfermo_1: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.bedroom() ,
      subj: inBed(k, 24, 238, 186, { mood: "sick", hair: "short", hc: PAL.hair.black, r: 28, blanket: PAL.blue2 }) + thermo(k, 76, 151, 60) + cabinet(k, 222, 238, 68, 60) + tissueBox(k, 240, 178) + pills(k, 272, 178) + k.C(210, 232, 6, PAL.white) + k.C(200, 236, 5, PAL.white),
    };
  },
  enfermo_2: (k) => {
    const { PAL } = k, kid = { x: 98, y: 236, s: 1.25, age: "kid", hair: "kid", hc: PAL.hair.brown, skin: PAL.skin[1], top: PAL.green, legs: "sit", mood: "sick", arms: ["down", "down"] },
      doc = { x: 222, y: 238, s: 1.2, top: PAL.white, bottom: PAL.blue, hair: "short", hc: PAL.hair.gray, glasses: true, mood: "happy", arms: ["reach", "down"] };
    const [hx, hy, r] = headAt(kid);
    return {
      bg: `<rect width="300" height="300" fill="${PAL.wallBlue}"/>` + k.R(0, 236, 300, 64, PAL.tile) + k.R(130, 30, 40, 40, PAL.white, 4) + k.R(144, 36, 12, 28, PAL.red2, 1) + k.R(136, 44, 28, 12, PAL.red2, 1)
        + k.R(230, 30, 46, 64, PAL.white, 3) + k.D([0, 1, 2, 3, 4].map(i => `<rect x="${253 - (16 - i * 3)}" y="${38 + i * 11}" width="${32 - i * 6}" height="6" fill="${PAL.ink}"/>`).join("")),
      subj: k.R(30, 178, 140, 16, PAL.paper, 6) + k.R(40, 194, 10, 42, PAL.grayD, 2) + k.R(150, 194, 10, 42, PAL.grayD, 2) + fig(k, kid) + k.L(`M${hx - 24},${hy + r + 4} h48`, PAL.red2, 9) + fig(k, doc) + stetho(k, 222, 238, 1.2),
    };
  },
  sorprendido_1: (k) => {
    const { PAL } = k, o = { x: 150, y: 240, s: 1.3, top: PAL.blue2, hair: "spiky", hc: PAL.hair.brown, mood: "wow", arms: ["front", "front"] };
    return {
      bg: k.bg.classroom() + lines(k, 50, 60, 120, 5, 12, "#ffffffaa"),
      subj: fig(k, o) + paper(k, 100, 120, 100, 64, 0, k.text(150, 168, "10", 40, PAL.red2) + k.line("M114,134 l5,6 l10,-12 M114,150 l5,6 l10,-12", PAL.red2, 3) + lines(k, 172, 134, 18, 3, 9)) + rays(k, 150, 152, 70, 10, PAL.gold, 3),
    };
  },
  sorprendido_2: (k) => {
    const { PAL } = k, m = { x: 92, y: 238, s: 1.2, top: PAL.navy, bottom: PAL.navy, hat: "top", must: true, hc: PAL.hair.black, mood: "happy", arms: ["front", "up"] };
    const [rx, ry] = handAt(m, 1), [lx, ly] = handAt(m, 0);
    return {
      bg: k.bg.room({ wall: PAL.wall2, window: false }) + curtain(k, 0, 40) + curtain(k, 260, 40, true),
      subj: k.P(`M${m.x - 26},${m.y - 112} L${m.x - 44},${m.y - 10} H${m.x + 44} L${m.x + 26},${m.y - 112}Z`, PAL.redD) + fig(k, m) + rabbit(k, rx, ry + 40, 1.1) + k.L(`M${lx},${ly} l-18,-28`, PAL.ink, 5) + k.C(lx - 18, ly - 28, 3, PAL.white) + star(k, lx - 22, ly - 36, .8) + star(k, rx + 26, ry + 6, .7)
        + fig(k, { x: 226, y: 240, s: 1.3, age: "kid", hair: "pigtails", hc: PAL.hair.blond, top: PAL.teal, dress: true, mood: "wow", arms: ["up", "up"] }),
    };
  },
  tranquilo_1: (k) => {
    const { PAL } = k, o = { x: 160, y: 232, s: 1.15, hair: "bald", hc: PAL.hair.gray, must: true, top: PAL.red, bottom: PAL.blue2, legs: "sit", mood: "calm", arms: ["behind", "behind"] };
    return {
      bg: k.bg.beach() + umbrella(k, 60, 236) + k.R(232, 196, 40, 6, PAL.white, 3) + k.R(248, 200, 6, 36, PAL.white, 2) + k.P("M238,196 l4,-24 h20 l4,24Z", PAL.orange) + k.L("M256,172 l8,-14", PAL.red2, 2.5),
      subj: k.P("M118,236 L140,104 H196 L190,236Z", PAL.teal) + k.D(`<path d="M134,140 H192 M128,178 H190" stroke="#fff" stroke-width="8" opacity=".8"/>`) + k.L("M118,236 L140,104 M190,236 L196,104", PAL.woodL, 5) + fig(k, o),
    };
  },
  tranquilo_2: (k) => {
    const { PAL } = k, o = { x: 140, y: 232, s: 1.15, top: PAL.lilac, hair: "long", hc: PAL.hair.brown, skin: PAL.skin[1], legs: "sit", mood: "calm", arms: ["cup", "cup"] };
    const [hx, hy] = handAt(o, 0);
    return {
      bg: k.bg.room({ window: false }) + k.window(200, 36, 76, 66, PAL.grayL) + k.D(rain(k, 210, 44, 60, 54)) + k.lamp(262, 236) + k.plant(30, 236, .9),
      subj: armchair(k, 140, 238, PAL.teal) + fig(k, o) + mug(k, 140, hy + 10, PAL.red2) + armFront(k, 140, 238, PAL.teal) + k.line(`M${hx - 16},${hy - 6} q-6,-8 0,-16 M${hx - 26},${hy - 2} q-6,-8 0,-16`, PAL.white, 2.6),
    };
  },
  el_miedo_1: (k) => {
    const { PAL } = k, o = { x: 186, y: 224, s: 1.3, age: "kid", hair: "kid", hc: PAL.hair.brown, top: PAL.gold, legs: "none", mood: "scared", arms: ["hug", "hug"] };
    const [hx, hy, r] = headAt(o);
    return {
      bg: `<rect width="300" height="300" fill="${PAL.navy}"/>` + k.R(0, 236, 300, 64, PAL.blue) + nightWin(k, 206, 26, 66, 54) + k.R(20, 90, 70, 146, PAL.brownD, 3) + k.R(58, 94, 32, 140, PAL.ink, 1)
        + k.D(`<path d="M64,140 l10,4 l-10,3Z M90,140 l-10,4 l10,3Z" fill="${PAL.gold}"/>`) + k.flat(`<path d="M96,236 C96,170 104,120 120,104 l6,-16 l8,14 l10,-14 l6,16 C164,120 168,170 166,236Z" fill="${PAL.ink}" opacity=".45"/>`),
      subj: k.bed(116, 238, 172, PAL.purple).replace(/^/, "") + fig(k, o) + k.R(130, 172, 156, 48, PAL.purple, 12) + shake(k, hx, hy - 10, 40, r + 14),
    };
  },
  el_miedo_2: (k) => {
    const { PAL } = k, o = { x: 82, y: 240, s: 1.2, top: PAL.gold, hair: "long", hc: PAL.hair.red, skin: PAL.skin[0], legs: "walk", mood: "scared", arms: ["stop", "stop"] };
    const [hx, hy, r] = headAt(o);
    return {
      bg: k.bg.street(),
      subj: fig(k, o) + shake(k, hx, hy - 10, 40, r + 12) + dogMood(k, 222, 244, 1.15, PAL.brownD, "bark") + sound(k, 176, 160, -1, .8),
    };
  },
  el_amor_1: (k) => {
    const { PAL } = k, o = { x: 150, y: 240, s: 1.35, top: PAL.teal, hair: "long", hc: PAL.hair.brown, skin: PAL.skin[2], mood: "calm", arms: ["hold", "hold"] };
    const [lx, ly] = handAt(o, 0), [rx, ry] = handAt(o, 1);
    return {
      bg: k.bg.bedroom() + crib(k, 220, 236, 74, 52),
      subj: fig(k, o) + baby(k, 156, 142, 1.05, "sleep", PAL.rose) + k.C(lx, ly + 2, 8, o.skin) + k.C(rx, ry + 2, 8, o.skin) + hearts(k, [[70, 70, 1.5], [230, 54, 1.2], [246, 108, .9], [58, 124, .8]]),
    };
  },
  el_amor_2: (k) => {
    const { PAL } = k, o = { x: 150, y: 226, s: 1.25, top: PAL.red2, hair: "pony", hc: PAL.hair.black, skin: PAL.skin[1], legs: "none", mood: "love", arms: [[30, 64], [30, 64]] };
    const [rx, ry] = handAt(o, 1);
    return {
      bg: k.bg.room({ wall: PAL.wall2 }) + k.frame(26, 40),
      subj: fig(k, o) + k.P("M40,182 L260,182 L246,150 L54,150Z", PAL.woodL) + k.R(40, 182, 220, 14, PAL.wood, 2) + k.R(52, 196, 12, 40, PAL.wood, 2) + k.R(236, 196, 12, 40, PAL.wood, 2)
        + k.P("M104,176 L178,176 L172,154 L110,154Z", PAL.white) + heart(k, 141, 164, .55) + k.L(`M${rx},${ry} l8,22`, PAL.blue, 4) + k.R(198, 156, 40, 22, PAL.paper, 2) + k.D(`<path d="M198,156 l20,12 l20,-12" stroke="${PAL.grayL}" stroke-width="2" fill="none"/>`) + heart(k, 218, 168, .4)
        + hearts(k, [[86, 72, 1], [214, 60, 1.2], [232, 100, .8]]),
    };
  },
  reir_1: (k) => {
    const { PAL } = k, c = { x: 212, y: 236, s: 1.2, hair: "clown", hc: PAL.orange, top: PAL.gold, stripes: PAL.red2, bottom: PAL.blue2, shoes: PAL.red2, mood: "grin", hat: "party", arms: ["wave", "out"] };
    return {
      bg: k.bg.living() + balloon(k, 24, 44, PAL.red2) + balloon(k, 48, 34, PAL.blue2) + balloon(k, 140, 40, PAL.gold),
      subj: fig(k, c) + k.E(c.x - 14, 234, 16, 7, PAL.red2) + k.E(c.x + 14, 234, 16, 7, PAL.red2)
        + fig(k, { x: 70, y: 240, s: 1.2, age: "kid", hair: "kid", hc: PAL.hair.black, skin: PAL.skin[3], top: PAL.green, mood: "laugh", arms: ["belly", "up"] })
        + fig(k, { x: 130, y: 240, s: 1.1, age: "kid", hair: "pigtails", hc: PAL.hair.blond, top: PAL.purple, dress: true, mood: "laugh", arms: ["up", "belly"] }),
    };
  },
  reir_2: (k) => {
    const { PAL } = k, o = { x: 196, y: 232, s: 1.2, hair: "bald", hc: PAL.hair.gray, glasses: true, must: true, top: PAL.green, legs: "sit", mood: "laugh", arms: ["belly", "up"] };
    return {
      bg: k.bg.room() + cabinet(k, 10, 238, 90, 40) + k.plant(270, 236, .7),
      subj: tv(k, 55, 188, 80, 58, PAL.blueL) + k.C(55, 160, 11, PAL.gold) + k.D(`<circle cx="51" cy="158" r="1.8" fill="${PAL.ink}"/><circle cx="59" cy="158" r="1.8" fill="${PAL.ink}"/><path d="M50,164 q5,5 10,0" stroke="${PAL.ink}" stroke-width="1.6" fill="none"/>`) + k.R(48, 170, 14, 10, PAL.red2, 3)
        + k.sofa(126, 238, 140, PAL.blue2) + fig(k, o) + sound(k, 240, 70, 1, .6, PAL.gold) + sound(k, 152, 70, -1, .6, PAL.gold),
    };
  },
  llorar_1: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.bedroom() + k.R(230, 196, 34, 40, PAL.woodL, 3),
      subj: cribBack(k, 70, 236, 160, 80) + k.E(150, 172, 30, 28, PAL.blueL) + k.L("M126,160 L108,120 M174,160 L192,120", PAL.blueL, 11) + k.C(108, 120, 7, PAL.skin[0]) + k.C(192, 120, 7, PAL.skin[0])
        + head(k, { x: 150, y: 120, r: 30, skin: PAL.skin[0], hair: "bald", hc: PAL.skin[0], mood: "cry" }) + crib(k, 70, 236, 160, 80) + bottle(k, 246, 196, false, 70) + sound(k, 196, 92, 1, .7, PAL.red2) + sound(k, 104, 92, -1, .7, PAL.red2),
    };
  },
  llorar_2: (k) => {
    const { PAL } = k, o = { x: 150, y: 236, s: 1.3, top: PAL.green, hair: "short", hc: PAL.hair.brown, apron: PAL.white, mood: "cry", arms: [[36, 74], [44, 74]] };
    const [rx, ry] = handAt(o, 1);
    return {
      bg: k.bg.kitchen() + pot(k, 258, 156, 40, PAL.blue2, false),
      subj: fig(k, o) + counter(k, 20, 236, 260, 84, PAL.woodLL, PAL.white) + k.R(96, 140, 110, 8, PAL.woodL, 3) + onion(k, 126, 138, true) + onion(k, 160, 138, true) + onion(k, 58, 146) + knife(k, rx - 4, ry - 6, 20),
    };
  },
  sonreir_1: (k) => {
    const { PAL } = k;
    return {
      bg: `<rect width="300" height="300" fill="${PAL.wall3}"/>` + k.R(110, 20, 180, 216, PAL.blueL, 2) + k.R(104, 14, 192, 12, PAL.grayD, 6) + k.R(0, 236, 300, 64, PAL.floor) + k.R(266, 60, 4, 176, PAL.dark),
      subj: camera(k, 58, 236) + flash(k, 50, 96) + fig(k, { x: 190, y: 240, s: 1.4, age: "kid", hair: "pigtails", hc: PAL.hair.black, skin: PAL.skin[3], dress: true, top: PAL.gold, mood: "teeth", arms: ["hip", "hip"] }),
    };
  },
  sonreir_2: (k) => {
    const { PAL } = k, o = { x: 140, y: 236, s: 1.2, top: PAL.blue2, hair: "short", hc: PAL.hair.black, hat: "chef", apron: PAL.white, mood: "teeth", arms: ["down", [50, 96]] };
    const [rx, ry] = handAt(o, 1);
    return {
      bg: `<rect width="300" height="300" fill="${PAL.cream}"/>` + [64, 120].map(y => k.R(10, y, 280, 8, PAL.woodL) + [30, 90, 150, 210, 260].map(x => k.food.bread(x, y, .5)).join("")).join("") + k.R(0, 236, 300, 64, PAL.floor),
      subj: fig(k, o) + counter(k, 20, 236, 200, 70, PAL.woodL, PAL.wood) + k.food.bread(60, 158, .55) + k.food.bread(110, 158, .55) + k.food.bread(rx + 8, ry + 10, .45)
        + fig(k, { x: 266, y: 270, s: 1.05, top: PAL.red2, hair: "bun", hc: PAL.hair.red, back: true, arms: ["reach", "down"] }),
    };
  },
  gritar_1: (k) => {
    const { PAL } = k, o = { x: 150, y: 244, s: 1.35, top: PAL.red2, hat: "cap", hair: "short", hc: PAL.hair.black, skin: PAL.skin[2], mood: "shout", arms: ["out", "out"] };
    const [hx, hy, r] = headAt(o);
    return {
      bg: k.bg.outdoor({ trees: false, sun: false }) + k.D(`<path d="M0,226 C100,212 200,242 300,222" stroke="#fff" stroke-width="3" fill="none"/>`) + goal(k, 20, 206, 70, 46)
        + fig(k, { x: 250, y: 212, s: .5, top: PAL.blue2, legs: "run" }) + fig(k, { x: 100, y: 214, s: .5, top: PAL.blue2, legs: "run" }) + k.ball(230, 208, 6, PAL.white),
      subj: fig(k, o) + k.line(`M${o.x - 14},${o.y - 128} L${o.x},${o.y - 96} L${o.x + 14},${o.y - 128}`, PAL.ink, 1.8) + whistle(k, o.x + 2, o.y - 92) + sound(k, hx - r - 14, hy + 10, -1, .9) + sound(k, hx + r + 14, hy + 10, 1, .9),
    };
  },
  gritar_2: (k) => {
    const { PAL } = k, kid = { x: 252, y: 240, s: 1.15, age: "kid", hair: "kid", hc: PAL.hair.blond, top: PAL.orange, mood: "shout", arms: ["up", "up"] },
      mom = { x: 160, y: 238, s: 1.15, top: PAL.purple, hair: "long", hc: PAL.hair.brown, skin: PAL.skin[1], mood: "angry", arms: ["down", "stop"] };
    const [hx, hy, r] = headAt(kid);
    return {
      bg: k.bg.bedroom({ frame: false }),
      subj: cribBack(k, 10, 236, 96, 64) + head(k, { x: 58, y: 162, r: 20, hair: "bald", hc: PAL.skin[0], mood: "sleep" }) + k.R(28, 172, 60, 20, PAL.blueL, 8) + crib(k, 10, 236, 96, 64) + zz(k, 70, 130, .8)
        + fig(k, mom) + fig(k, kid) + sound(k, hx + r + 6, hy + 6, 1, .7),
    };
  },
  solo_1: (k) => {
    const { PAL } = k, o = { x: 150, y: 228, s: 1.2, legs: "none", hair: "bald", hc: PAL.hair.gray, glasses: true, top: PAL.brown, mood: "lonely", arms: [[30, 58], [30, 58]] };
    return {
      bg: k.bg.kitchen() ,
      subj: k.chair(14, 236, PAL.woodL) + k.chair(286, 236, PAL.woodL, true) + fig(k, o) + k.table(60, 160, 180, 76) + k.plate(150, 160, 64) + k.E(150, 156, 18, 6, PAL.orange) + mug(k, 206, 160, PAL.blue2),
    };
  },
  solo_2: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.living({ frame: false }) + clockAt(k, 70, 70, 20, 4, 0) + k.R(140, 70, 40, 6, PAL.wood, 2) + k.C(148, 82, 4, PAL.wood) + k.C(172, 82, 4, PAL.wood),
      subj: k.door(196, 236, 74, 156, PAL.woodL) + k.L("M232,96 q-8,30 4,60", PAL.red2, 4) + dogMood(k, 136, 238, 1.05, PAL.tan, "sad") + bowl(k, 70, 236, PAL.blue2, false),
    };
  },
  ocupado_1: (k) => {
    const { PAL } = k, o = { x: 160, y: 228, s: 1.2, legs: "none", top: PAL.navy, hair: "bun", hc: PAL.hair.black, skin: PAL.skin[2], mood: "busy", arms: ["phone", [40, 58]] };
    const [px, py] = handAt(o, 0);
    return {
      bg: `<rect width="300" height="300" fill="${PAL.wallBlue}"/>` + k.R(0, 236, 300, 64, PAL.grayL) + k.window(210, 30, 70, 60, PAL.sky) + clockAt(k, 150, 40, 18, 5, 55)
        + [[30, 40, PAL.gold], [62, 46, PAL.rose], [40, 74, PAL.blueL], [74, 80, PAL.gold]].map(([x, y, c]) => k.R(x, y, 24, 24, c, 1)).join(""),
      subj: fig(k, o) + k.R(px - 7, py - 18, 12, 30, PAL.ink, 4) + k.R(30, 164, 240, 14, PAL.woodL, 3) + k.R(40, 178, 12, 58, PAL.wood, 2) + k.R(248, 178, 12, 58, PAL.wood, 2)
        + [0, 1, 2, 3, 4, 5, 6].map(i => k.R(40 + (i % 2) * 3, 154 - i * 9, 56, 9, PAL.white, 1)).join("") + [0, 1, 2, 3].map(i => k.R(206 - (i % 2) * 3, 154 - i * 9, 50, 9, PAL.paper, 1)).join("")
        + k.R(116, 128, 62, 38, PAL.dark, 4) + k.R(121, 133, 52, 28, PAL.blueL, 2) + k.R(108, 162, 78, 6, PAL.grayD, 2) + mug(k, 236, 118, PAL.red2),
    };
  },
  ocupado_2: (k) => {
    const { PAL } = k, o = { x: 210, y: 240, s: 1.3, top: PAL.gold, hair: "short", hc: PAL.hair.brown, legs: "cross", mood: "worried", arms: ["belly", "belly"] };
    return {
      bg: `<rect width="300" height="300" fill="${PAL.wall3}"/>` + k.R(0, 236, 300, 64, PAL.tile) + k.R(0, 228, 300, 8, PAL.paper) + k.plant(282, 236, .6) + k.frame(200, 30, 60, 44),
      subj: doorFrame(k, 34, 236, 92, 172) + k.door(34, 236, 92, 172, PAL.blue2) + k.R(46, 96, 68, 24, PAL.red2, 3) + k.text(80, 113, "OCUPADO", 12, PAL.white) + k.C(110, 158, 5, PAL.red2) + fig(k, o),
    };
  },
  listo_1: (k) => {
    const { PAL } = k, o = { x: 140, y: 240, s: 1.3, top: PAL.white, coat: PAL.red2, sleeves: PAL.red2, hair: "long", hc: PAL.hair.blond, mood: "grin", arms: ["low", "hand"] };
    const [lx, ly] = handAt(o, 0), [rx, ry] = handAt(o, 1);
    return {
      bg: k.bg.room({ window: false, frame: true }) + doorFrame(k, 210, 236, 72, 156) + `<rect x="210" y="80" width="72" height="156" fill="${PAL.sky}"/>` + k.tree(250, 236, .6) + k.door(210, 236, 72, 156, PAL.woodL, .5) + k.R(186, 236 - 6, 18, 6, PAL.ink, 3),
      subj: fig(k, o) + k.R(lx - 16, ly - 2, 32, 28, PAL.brownD, 6) + k.L(`M${lx - 10},${ly} Q${o.x - 20},${o.y - 150} ${o.x - 10},${o.y - 116}`, PAL.brownD, 3) + k.C(rx + 4, ry - 12, 6, PAL.gold) + k.R(rx + 2, ry - 8, 4, 12, PAL.gold, 1),
    };
  },
  listo_2: (k) => {
    const { PAL } = k, o = { x: 160, y: 236, s: 1.2, top: PAL.blue2, hat: "chef", apron: PAL.white, hair: "short", hc: PAL.hair.black, skin: PAL.skin[3], mood: "grin", arms: ["out", "out"] };
    return {
      bg: k.bg.kitchen(),
      subj: fig(k, o) + k.R(20, 170, 260, 14, PAL.red, 3) + k.R(20, 176, 260, 8, PAL.white, 0) + k.R(34, 184, 12, 52, PAL.wood, 2) + k.R(254, 184, 12, 52, PAL.wood, 2)
        + pot(k, 68, 170, 54, PAL.orange) + k.plate(160, 170, 70) + k.E(150, 164, 16, 9, PAL.brown) + k.E(172, 165, 10, 6, PAL.leaf) + k.food.bread(238, 170, .5) + k.plate(238, 172, 60),
    };
  },
  asustado_1: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.kitchen(),
      subj: k.R(176, 112, 100, 124, PAL.white, 6) + k.D(`<path d="M182,150 H270" stroke="${PAL.grayL}" stroke-width="2"/><rect x="186" y="122" width="6" height="20" rx="3" fill="${PAL.grayD}"/><rect x="186" y="160" width="6" height="26" rx="3" fill="${PAL.grayD}"/>`)
        + catMood(k, 226, 112, .95, PAL.gray, "scared") + dogMood(k, 86, 240, .95, PAL.orange, "bark") + sound(k, 136, 150, 1, .7),
    };
  },
  asustado_2: (k) => {
    const { PAL } = k, o = { x: 112, y: 240, s: 1.4, age: "kid", hair: "long", hc: PAL.hair.black, skin: PAL.skin[2], dress: true, top: PAL.lilac, mood: "scared", arms: ["hold", "hold"] };
    const [hx, hy, r] = headAt(o), [lx, ly] = handAt(o, 0), [rx, ry] = handAt(o, 1);
    return {
      bg: k.bg.bedroom({ window: false }) + k.window(190, 30, 90, 80, PAL.navy) + k.D(rain(k, 198, 38, 74, 64, PAL.blueL)) + k.P("M240,38 l-14,30 h12 l-10,32 l26,-40 h-12 l10,-22Z", PAL.gold) + k.bed(210, 238, 90, PAL.blue2),
      subj: fig(k, o) + teddy(k, 112, 196, .66) + k.C(lx, ly, 8, o.skin) + k.C(rx, ry, 8, o.skin) + shake(k, hx, hy - 6, 40, r + 14),
    };
  },
  emocionado_1: (k) => {
    const { PAL } = k, o = { x: 92, y: 228, s: 1.35, age: "kid", hair: "kid", hc: PAL.hair.brown, skin: PAL.skin[1], top: PAL.blue2, legs: "jump", mood: "excited", arms: ["vee", "vee"] };
    return {
      bg: k.bg.outdoor({ trees: false }) + k.tree(270, 206, .6) + fence(k, 170, 214),
      subj: fig(k, o) + bike(k, 212, 240, PAL.red2, 1.15) + bigBow(k, 232, 160, PAL.gold) + star(k, 34, 70, 1) + star(k, 150, 56, .8) + star(k, 160, 110, .6),
    };
  },
  emocionado_2: (k) => {
    const { PAL } = k, o = { x: 150, y: 262, s: 1.3, top: PAL.pink, hair: "pony", hc: PAL.hair.red, mood: "excited", arms: ["vee", "vee"] };
    const [lx, ly] = handAt(o, 0), [rx, ry] = handAt(o, 1);
    return {
      bg: `<rect width="300" height="300" fill="${PAL.navy}"/>` + k.flat(`<path d="M40,0 L0,150 H70Z" fill="${PAL.gold}" opacity=".3"/><path d="M260,0 L230,150 H300Z" fill="${PAL.pink}" opacity=".3"/><path d="M150,0 L110,150 H190Z" fill="${PAL.teal}" opacity=".3"/>`) + k.R(0, 150, 300, 14, PAL.dark)
        + fig(k, { x: 70, y: 150, s: .5, top: PAL.purple, arms: ["front", "front"] }) + fig(k, { x: 230, y: 150, s: .5, top: PAL.teal, arms: ["up", "down"] }) + note(k, 110, 60, 1, PAL.gold) + note(k, 196, 44, 1, PAL.rose),
      subj: fig(k, o) + k.L(`M${lx},${ly} l-6,-24`, PAL.teal, 6) + k.L(`M${rx},${ry} l6,-24`, PAL.gold, 6) + audience(k, [30, 270], 262),
    };
  },
  orgulloso_1: (k) => {
    const { PAL } = k, g = { x: 104, y: 240, s: 1.35, age: "kid", hair: "pony", hc: PAL.hair.brown, skin: PAL.skin[2], top: PAL.blue2, mood: "proud", arms: ["down", "up"] },
      d = { x: 212, y: 240, s: 1.25, top: PAL.green, hair: "short", hc: PAL.hair.black, skin: PAL.skin[2], beard: true, mood: "proud", arms: [[56, 74], "hip"] };
    const [tx, ty] = handAt(g, 1);
    return {
      bg: k.bg.outdoor({ trees: false }) + k.D(`<path d="M0,224 C100,212 200,240 300,220" stroke="#fff" stroke-width="3" fill="none"/>`) + goal(k, 200, 200, 80, 44),
      subj: fig(k, d) + fig(k, g) + trophy(k, tx, ty + 6, .9) + k.L(`M${g.x - 14},${g.y - 108} L${g.x},${g.y - 84} L${g.x + 14},${g.y - 108}`, PAL.red2, 3) + k.C(g.x, g.y - 80, 7, PAL.gold),
    };
  },
  orgulloso_2: (k) => {
    const { PAL } = k, o = { x: 100, y: 240, s: 1.35, age: "kid", hair: "kid", hc: PAL.hair.blond, top: PAL.green, mood: "proud", arms: ["hip", [56, 112]] };
    const [rx, ry] = handAt(o, 1);
    return {
      bg: k.bg.kitchen() + k.R(220, 96, 70, 140, PAL.white, 8) + k.D(`<path d="M220,150 H290" stroke="${PAL.grayL}" stroke-width="2"/>`) + k.C(240, 110, 5, PAL.red2) + k.C(270, 170, 5, PAL.teal),
      subj: fig(k, o) + paper(k, rx - 4, ry - 66, 92, 74, 6, k.C(rx + 70, ry - 48, 10, PAL.gold) + rays(k, rx + 70, ry - 48, 12, 8, PAL.gold, 2) + k.P(`M${rx + 14},${ry - 10} v-24 l18,-14 l18,14 v24Z`, PAL.red) + k.R(rx + 26, ry - 24, 10, 14, PAL.brown, 1) + k.D(`<path d="M${rx + 4},${ry} h84" stroke="${PAL.leaf}" stroke-width="4"/>`))
        + k.C(rx, ry, 7, PAL.skin[0]),
    };
  },
  timido_1: (k) => {
    const { PAL } = k, m = { x: 166, y: 240, s: 1.3, dress: true, top: PAL.teal, hair: "long", hc: PAL.hair.brown, skin: PAL.skin[1], mood: "happy", arms: ["hold", "wave"] },
      c = { x: 118, y: 240, s: 1.1, age: "kid", hair: "kid", hc: PAL.hair.brown, skin: PAL.skin[1], top: PAL.orange, mood: "shy", arms: ["down", "reach"] };
    return {
      bg: k.bg.living({ frame: false }) + balloon(k, 70, 50, PAL.red2) + balloon(k, 96, 40, PAL.gold) + fig(k, { x: 256, y: 236, s: .95, age: "kid", hair: "pigtails", hc: PAL.hair.black, skin: PAL.skin[3], dress: true, top: PAL.pink, mood: "grin", arms: ["wave", "down"], hat: "party" }),
      subj: fig(k, c) + fig(k, m) + head(k, { x: c.x, y: headAt(c)[1], r: headAt(c)[2], skin: c.skin, hair: c.hair, hc: c.hc, mood: "shy" }) + k.C(140, 172, 7, c.skin),
    };
  },
  timido_2: (k) => {
    const { PAL } = k, o = { x: 150, y: 238, s: 1.35, age: "kid", hair: "long", hc: PAL.hair.brown, skin: PAL.skin[0], top: PAL.rose, legs: "sit", mood: "shy", arms: [[16, 62], [16, 62]] };
    return {
      bg: k.bg.classroom() + lines(k, 50, 60, 120, 4, 14, "#ffffffaa"),
      subj: fig(k, { x: 46, y: 238, s: 1, age: "kid", hair: "kid", hc: PAL.hair.black, skin: PAL.skin[3], top: PAL.blue2, legs: "sit", mood: "grin", arms: ["down", "up"] }) + k.table(10, 196, 74, 30)
        + fig(k, { x: 256, y: 238, s: 1, age: "kid", hair: "pony", hc: PAL.hair.blond, top: PAL.gold, legs: "sit", mood: "grin", arms: ["up", "down"] }) + k.table(218, 196, 74, 30)
        + fig(k, o) + k.table(96, 188, 108, 38),
    };
  },
  enamorado_1: (k) => {
    const { PAL } = k, b = { x: 88, y: 240, s: 1.3, top: PAL.blue2, hair: "short", hc: PAL.hair.black, skin: PAL.skin[2], mood: "love", arms: ["down", "front"] },
      g = { x: 216, y: 232, s: 1.1, top: PAL.red2, hair: "long", hc: PAL.hair.blond, legs: "sit", mood: "happy", look: 0, arms: ["front", "front"] };
    const [fx, fy] = handAt(b, 1);
    return {
      bg: k.bg.park({ trees: false }) + k.tree(150, 206, .7),
      subj: bench(k, 160, 236, 112) + fig(k, g) + k.book(204, 154, 30, 30, PAL.teal) + fig(k, b) + flower(k, fx, fy + 6, 38, PAL.red2) + hearts(k, [[110, 60, 1.3], [140, 36, 1], [150, 84, .8]]),
    };
  },
  enamorado_2: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.night() + k.R(170, 90, 130, 146, PAL.lilac) + k.R(200, 120, 60, 50, PAL.gold, 2) + k.R(190, 170, 80, 8, PAL.paper, 2),
      subj: k.R(0, 168, 150, 68, PAL.red, 2) + k.D(`<path d="M0,190 H150 M0,212 H150 M30,168 V190 M80,168 V190 M120,168 V190 M55,190 V212 M105,190 V212" stroke="${PAL.redD}" stroke-width="2"/>`)
        + catMood(k, 80, 168, 1.05, PAL.orange, "love") + k.cat(232, 170, .72, PAL.grayL) + k.C(222, 125, 4, PAL.pink) + k.C(230, 125, 4, PAL.pink) + hearts(k, [[124, 70, 1.3], [156, 46, 1], [176, 80, .8]]),
    };
  },
  la_sonrisa_1: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.outdoor({ trees: false }) + k.tree(30, 210, .7) + k.tree(272, 206, .6),
      subj: k.R(70, 214, 160, 100, PAL.purple, 50) + k.R(126, 196, 48, 30, PAL.skin[2], 8) + head(k, { x: 150, y: 132, r: 64, skin: PAL.skin[2], hair: "long", hc: PAL.hair.black, mood: "teeth" }) + star(k, 210, 168, 1, PAL.white) + star(k, 92, 176, .7, PAL.white),
    };
  },
  la_sonrisa_2: (k) => {
    const { PAL } = k, p = { x: 120, y: 232, s: 1.3, top: PAL.blue2, hair: "short", hc: PAL.hair.brown, legs: "sit", mood: "teeth", arms: [[30, 70], [30, 70]] },
      d = { x: 240, y: 238, s: 1.1, top: PAL.white, bottom: PAL.blue, hair: "bun", hc: PAL.hair.black, skin: PAL.skin[3], mood: "happy", arms: ["point", "down"] };
    const [hx, hy, r] = headAt(p);
    return {
      bg: `<rect width="300" height="300" fill="${PAL.wallBlue}"/>` + k.R(0, 236, 300, 64, PAL.tile) + k.R(20, 30, 50, 60, PAL.white, 4) + k.P("M32,44 q13,-8 26,0 q6,14 -2,28 q-4,10 -8,0 q-3,-8 -6,0 q-4,10 -8,0 q-8,-14 -2,-28Z", PAL.blueL),
      subj: k.R(74, 110, 92, 70, PAL.teal, 20) + k.R(68, 166, 104, 30, PAL.teal, 10) + k.R(112, 196, 16, 40, PAL.grayD, 2) + k.E(120, 236, 40, 6, PAL.grayD) + fig(k, p) + fig(k, d)
        + k.L(`M${d.x - 72},${d.y - 124} L${hx + 14},${hy + r * .62}`, PAL.grayD, 3) + k.C(hx + 14, hy + r * .62, 5, PAL.grayL) + k.L(`M300,22 H${hx + 50} L${hx + 40},34`, PAL.grayD, 4) + k.P(`M${hx + 22},30 h40 l-6,14 h-28Z`, PAL.gold),
    };
  },
  la_lagrima_1: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.room({ wall: PAL.wallBlue, window: false }) + k.window(200, 30, 86, 76, PAL.grayL) + k.D(rain(k, 210, 38, 70, 60)) + k.window(14, 30, 70, 76, PAL.grayL) + k.D(rain(k, 22, 38, 56, 60)),
      subj: k.R(70, 214, 160, 100, PAL.blue, 50) + k.R(126, 196, 48, 30, PAL.skin[0], 8) + head(k, { x: 150, y: 132, r: 64, skin: PAL.skin[0], hair: "long", hc: PAL.hair.red, mood: "lonely" })
        + k.D(`<path d="M180,150 q-10,18 0,26 q10,-8 0,-26Z" fill="${PAL.blue2}" stroke="#fff" stroke-width="2"/><path d="M178,174 q-2,10 0,16" stroke="${PAL.blueL}" stroke-width="4" fill="none" stroke-linecap="round"/>`),
    };
  },
  la_lagrima_2: (k) => {
    const { PAL } = k, o = { x: 150, y: 262, s: 1.25, legs: "none", top: PAL.teal, hair: "short", hc: PAL.hair.brown, skin: PAL.skin[1], mood: "tearful", arms: ["down", [40, 92]] };
    const [rx, ry] = handAt(o, 1);
    return {
      bg: `<rect width="300" height="300" fill="${PAL.navy}"/>` + k.R(30, 14, 240, 90, PAL.blueL, 4) + k.flat(`<circle cx="130" cy="64" r="10" fill="${PAL.blue}"/><circle cx="170" cy="64" r="10" fill="${PAL.blue}"/><rect x="120" y="74" width="20" height="30" fill="${PAL.blue}"/><rect x="160" y="74" width="20" height="30" fill="${PAL.blue}"/>`) + heart(k, 150, 44, .7) + k.flat(`<path d="M60,104 L40,300 H260 L240,104Z" fill="${PAL.blueL}" opacity=".12"/>`),
      subj: [30, 270].map(x => k.R(x - 36, 150, 72, 110, PAL.redD, 14)).join("") + k.R(114, 140, 72, 120, PAL.redD, 14) + fig(k, o) + k.P(`M${rx - 14},${ry - 30} h30 l-4,36 h-22Z`, PAL.white) + k.D(`<path d="M${rx - 8},${ry - 30} l2,36 M${rx + 4},${ry - 30} l-1,36" stroke="${PAL.red2}" stroke-width="4"/>`) + [0, 1, 2, 3].map(i => k.C(rx - 10 + i * 7, ry - 32 - (i % 2) * 4, 5, PAL.cream)).join("")
        + [[20, 280], [150, 290], [280, 280]].map(([x, y]) => k.R(x - 40, y - 30, 80, 60, PAL.red2, 14)).join(""),
    };
  },
  la_sorpresa_1: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.living({ frame: false }) + balloon(k, 40, 40, PAL.red2) + balloon(k, 120, 34, PAL.gold) + balloon(k, 200, 42, PAL.teal) + k.D(`<path d="M0,20 Q75,48 150,20 T300,20" stroke="${PAL.purple}" stroke-width="3" fill="none"/>`) + [30, 70, 110, 150, 190, 230, 270].map((x, i) => k.P(`M${x - 9},${20 + (i % 2 ? 8 : 6)} l9,18 l9,-18Z`, [PAL.red2, PAL.gold, PAL.teal][i % 3])).join(""),
      subj: fig(k, { x: 66, y: 200, s: 1.05, top: PAL.orange, hair: "short", hc: PAL.hair.black, skin: PAL.skin[3], mood: "grin", hat: "party", arms: ["vee", "vee"], legs: "none" })
        + fig(k, { x: 136, y: 200, s: 1.05, top: PAL.purple, hair: "long", hc: PAL.hair.blond, mood: "grin", hat: "party", arms: ["vee", "vee"], legs: "none" }) + k.sofa(30, 238, 150, PAL.blue2)
        + fig(k, { x: 238, y: 240, s: 1.3, top: PAL.green, hair: "short", hc: PAL.hair.brown, mood: "wow", arms: ["cheek", "cheek"] }) + confetti(k, 30, 60, 240, 70, 18),
    };
  },
  la_sorpresa_2: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.bedroom() + k.R(20, 210, 40, 26, PAL.blue2, 3),
      subj: fig(k, { x: 84, y: 240, s: 1.4, age: "kid", hair: "kid", hc: PAL.hair.black, skin: PAL.skin[2], top: PAL.red2, mood: "wow", arms: ["cheek", "cheek"] })
        + k.R(170, 176, 90, 60, PAL.teal, 3) + k.R(208, 176, 14, 60, PAL.gold, 1) + k.g("rotate(-30 262 166)", k.R(166, 158, 98, 14, PAL.teal, 3)) + k.line("M215,176 l-12,-8 l24,-8 l-24,-8 l24,-8 l-24,-8 l12,-6", PAL.grayD, 4)
        + k.R(196, 116, 38, 16, PAL.red2, 6) + head(k, { x: 215, y: 96, r: 24, skin: PAL.white, hair: "clown", hc: PAL.orange, mood: "grin", hat: "party" }) + confetti(k, 150, 60, 140, 60, 10),
    };
  },
  la_alegria_1: (k) => {
    const { PAL } = k;
    return {
      bg: `<rect width="300" height="300" fill="${PAL.blueL}"/>` + k.P("M0,200 C80,184 170,214 300,194 V300 H0Z", PAL.white) + k.P("M0,240 C100,228 200,252 300,236 V300 H0Z", PAL.cloud)
        + k.C(258, 214, 22, PAL.white) + k.C(258, 180, 16, PAL.white) + k.D(`<circle cx="253" cy="176" r="2" fill="${PAL.ink}"/><circle cx="263" cy="176" r="2" fill="${PAL.ink}"/><path d="M258,182 l10,3 l-10,2Z" fill="${PAL.orange}"/>`) + k.L("M244,196 h28", PAL.red2, 5),
      subj: fig(k, { x: 90, y: 222, s: 1.25, age: "kid", hair: "kid", hc: PAL.hair.brown, top: PAL.red2, hat: "beanie", legs: "jump", mood: "grin", arms: ["vee", "vee"] })
        + fig(k, { x: 190, y: 228, s: 1.2, age: "kid", hair: "pigtails", hc: PAL.hair.black, skin: PAL.skin[3], top: PAL.purple, hat: "beanie", legs: "jump", mood: "grin", arms: ["vee", "vee"] })
        + flakes(k, [[30, 40], [140, 30], [240, 50], [40, 140], [150, 110], [270, 120], [120, 180], [220, 90]]),
    };
  },
  la_alegria_2: (k) => {
    const { PAL } = k, g = { x: 196, y: 240, s: 1.25, dress: true, top: PAL.lilac, hair: "bun", hc: PAL.hair.gray, glasses: true, mood: "grin", arms: ["out", "out"] },
      c = { x: 74, y: 240, s: 1.2, age: "kid", hair: "kid", hc: PAL.hair.blond, top: PAL.orange, legs: "run", mood: "grin", arms: ["out", "out"] };
    return {
      bg: k.bg.outdoor({ trees: false }) + k.R(130, 70, 170, 166, PAL.wall2) + k.P("M120,74 L215,20 L310,74Z", PAL.redD) + k.R(170, 100, 54, 136, PAL.brownD, 2) + k.window(240, 100, 50, 50),
      subj: fig(k, g) + fig(k, c) + hearts(k, [[136, 60, 1.1], [112, 90, .8]]),
    };
  },
  sentirse_1: (k) => {
    const { PAL } = k, o = { x: 120, y: 240, s: 1.3, top: PAL.blueL, stripes: PAL.blue2, bottom: PAL.blue2, hair: "short", hc: PAL.hair.brown, skin: PAL.skin[1], mood: "grin", arms: ["vee", "vee"] };
    return {
      bg: k.bg.bedroom({ window: false, frame: false }) + k.window(196, 30, 86, 76, PAL.sky) + k.C(250, 60, 16, PAL.sun) + rays(k, 250, 60, 20, 8, PAL.gold, 3) + k.bed(196, 238, 100, PAL.gold),
      subj: fig(k, o) + star(k, 40, 60, 1) + star(k, 200, 130, .8) + star(k, 50, 150, .7) + k.line("M30,96 l-10,-4 M34,110 l-12,2 M206,88 l10,-6", PAL.gold, 3),
    };
  },
  sentirse_2: (k) => {
    const { PAL } = k, o = { x: 82, y: 232, s: 1.25, age: "kid", hair: "kid", hc: PAL.hair.black, skin: PAL.skin[2], top: PAL.blue2, legs: "sit", mood: "lonely", arms: [[14, 60], [14, 60]] };
    return {
      bg: k.bg.park({ trees: false }) + k.L("M196,206 L216,110 M246,206 L226,110 M216,110 h10", PAL.red2, 6) + k.P("M226,112 L282,200 h-12 L218,124Z", PAL.gold) + [130, 150, 170, 190].map(y => k.L(`M${214 - (y - 110) * .02},${y} h16`, PAL.red2, 3)).join("")
        + fig(k, { x: 150, y: 214, s: .72, age: "kid", hair: "pigtails", hc: PAL.hair.blond, top: PAL.pink, dress: true, mood: "grin", arms: ["up", "out"] }) + fig(k, { x: 268, y: 222, s: .72, age: "kid", hair: "kid", hc: PAL.hair.red, top: PAL.green, legs: "run", mood: "grin", arms: ["out", "up"] }) + k.ball(208, 170, 9, PAL.red2),
      subj: bench(k, 22, 238, 120) + fig(k, o),
    };
  },
  odiar_1: (k) => {
    const { PAL } = k, o = { x: 150, y: 226, s: 1.25, age: "kid", legs: "none", hair: "kid", hc: PAL.hair.brown, top: PAL.gold, mood: "disgust", arms: [[40, 62], [40, 62]] };
    return {
      bg: k.bg.kitchen() + k.chair(100, 236, PAL.woodL),
      subj: fig(k, o) + k.table(30, 170, 240, 66) + k.plate(160, 168, 90) + broccoli(k, 146, 166, 1) + broccoli(k, 170, 166, .9) + k.E(190, 166, 9, 5, PAL.leaf) + k.cup(240, 170, PAL.blue2) + k.line("M110,160 l-12,-4 M110,150 l-12,-10", PAL.ink, 2.4),
    };
  },
  odiar_2: (k) => {
    const { PAL } = k;
    return {
      bg: `<rect width="300" height="300" fill="${PAL.blueL}"/>` + k.D([...Array(10)].map((_, i) => `<path d="M${i * 30},0 V236 M0,${i * 30} H300" stroke="#fff" stroke-width="1.5" opacity=".6"/>`).join("")) + k.R(0, 236, 300, 64, PAL.tile) + k.R(236, 30, 8, 60, PAL.grayD, 3) + k.E(222, 92, 22, 8, PAL.grayD, -20) + k.D(rain(k, 196, 104, 40, 70)),
      subj: catMood(k, 150, 200, 1.45, PAL.orange, "angry") + drops(k, [[116, 84], [184, 80], [110, 120], [190, 126]]) + k.R(50, 178, 200, 60, PAL.white, 24) + k.R(70, 232, 14, 10, PAL.grayD, 3) + k.R(216, 232, 14, 10, PAL.grayD, 3)
        + [70, 96, 210, 232, 120].map((x, i) => k.C(x, 176 - (i % 2) * 6, 12 - (i % 3) * 2, PAL.white)).join("") + k.C(220, 166, 9, PAL.gold) + k.E(224, 176, 13, 8, PAL.gold) + k.P("M228,165 l8,2 l-8,3Z", PAL.orange),
    };
  },
  calmarse_1: (k) => {
    const { PAL } = k, a = { x: 74, y: 178, s: 1.05, top: PAL.red2, hair: "long", hc: PAL.hair.black, skin: PAL.skin[3], mood: "scared", arms: ["cheek", "cheek"] },
      b = { x: 226, y: 240, s: 1.25, top: PAL.teal, hair: "short", hc: PAL.hair.brown, mood: "calm", arms: ["low", "low"] };
    const [hx, hy, r] = headAt(a);
    return {
      bg: k.bg.living({ frame: true }),
      subj: k.chair(42, 236, PAL.woodL) + fig(k, a) + shake(k, hx, hy - 10, 36, r + 12) + fig(k, b) + spider(k, 150, 224, 1.1) + k.line(`M${b.x - 74},${b.y - 88} h-14 M${b.x - 74},${b.y - 80} h-10 M${b.x + 74},${b.y - 88} h14`, PAL.grayD, 2.4),
    };
  },
  calmarse_2: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.bedroom({ frame: false }) + k.R(220, 150, 64, 8, PAL.woodL, 3) + k.R(232, 118, 40, 32, PAL.red, 6) + k.C(244, 134, 9, PAL.dark) + k.R(256, 126, 10, 4, PAL.dark, 1) + k.R(256, 134, 10, 4, PAL.dark, 1) + k.L("M262,118 l6,-14", PAL.dark, 2),
      subj: k.L("M130,0 V40 M100,40 H160 M100,40 V56 M130,40 V64 M160,40 V54", PAL.grayD, 2) + star(k, 100, 62, .8) + k.C(130, 70, 7, PAL.blue2) + heart(k, 160, 60, .6)
        + cribBack(k, 50, 236, 160, 76) + head(k, { x: 130, y: 124, r: 30, hair: "bald", hc: PAL.skin[0], mood: "calm" }) + k.R(92, 150, 80, 24, PAL.rose, 10) + crib(k, 50, 236, 160, 76)
        + note(k, 210, 108, 1, PAL.purple) + note(k, 188, 82, .8, PAL.teal) + zz(k, 164, 110, .7),
    };
  },
  bostezar_1: (k) => {
    const { PAL } = k, o = { x: 168, y: 232, s: 1.25, top: PAL.blue2, hair: "short", hc: PAL.hair.brown, skin: PAL.skin[1], legs: "sit", mood: "yawn", arms: ["behind", "behind"] };
    return {
      bg: k.bg.room({ window: false }) + nightWin(k, 214, 30) + cabinet(k, 6, 238, 70, 40) + clockAt(k, 120, 44, 16, 11, 0),
      subj: tv(k, 42, 190, 64, 48, PAL.blueL) + k.sofa(98, 238, 140, PAL.green) + fig(k, o) + zz(k, 210, 92, .8),
    };
  },
  bostezar_2: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.living({ frame: true }) + k.ball(260, 226, 10, PAL.red2),
      subj: k.E(150, 222, 92, 20, PAL.brown) + k.E(150, 212, 80, 12, PAL.cream) + dogMood(k, 150, 226, 1, PAL.tan, "yawn") + k.P("M58,218 Q60,246 150,246 Q240,246 242,218 Q150,236 58,218Z", PAL.brown) + zz(k, 194, 100, .8) + k.R(222, 226, 30, 8, PAL.white, 4) + k.C(222, 226, 6, PAL.white) + k.C(252, 230, 6, PAL.white),
    };
  },
  tener_sueno_1: (k) => {
    const { PAL } = k, o = { x: 110, y: 240, s: 1.3, top: PAL.blueL, stripes: PAL.blue2, bottom: PAL.blueL, hair: "short", hc: PAL.hair.black, skin: PAL.skin[3], mood: "sleepy", arms: ["hold", "down"] };
    const [hx, hy, r] = headAt(o), [lx, ly] = handAt(o, 0);
    return {
      bg: k.bg.bedroom({ window: false, frame: false }) + nightWin(k, 30, 30) + clockAt(k, 216, 44, 16, 11, 0) + k.lamp(276, 236, PAL.gold),
      subj: k.bed(170, 238, 120, PAL.purple) + fig(k, o) + k.E(lx - 2, ly + 6, 22, 12, PAL.paper, -20) + zz(k, hx + r + 4, hy - 10, .9),
    };
  },
  tener_sueno_2: (k) => {
    const { PAL } = k, o = { x: 150, y: 228, s: 1.25, legs: "none", top: PAL.purple, hair: "spiky", hc: PAL.hair.brown, mood: "sleep", arms: ["chin", [30, 58]] };
    const [hx, hy, r] = headAt(o);
    return {
      bg: `<rect width="300" height="300" fill="${PAL.wall3}"/>` + [40, 100].map(y => k.R(0, y + 40, 300, 6, PAL.wood) + [...Array(14)].map((_, i) => `<rect x="${6 + i * 21}" y="${y + 4}" width="${14 + (i % 3) * 2}" height="${36 - (i % 4) * 3}" fill="${[PAL.red, PAL.blue2, PAL.gold, PAL.teal, PAL.purple, PAL.green][i % 6]}" ${""}/>`).join("")).join("") + k.R(0, 236, 300, 64, PAL.floor),
      subj: fig(k, o) + k.table(30, 170, 240, 66) + k.book(60, 170, 46, 14, PAL.red) + k.book(64, 156, 40, 12, PAL.teal) + k.book(58, 144, 48, 12, PAL.gold) + k.P("M170,168 q20,-10 40,0 q20,-10 40,0 v-4 q-20,-10 -40,0 q-20,-10 -40,0Z", PAL.white) + zz(k, hx + r + 4, hy - 16, .9),
    };
  },
  echar_de_menos_1: (k) => {
    const { PAL } = k, o = { x: 150, y: 232, s: 1.25, top: PAL.gold, hair: "long", hc: PAL.hair.brown, skin: PAL.skin[1], legs: "sit", mood: "lonely", arms: [[16, 84], [16, 84]] };
    const [hx, hy, r] = headAt(o);
    return {
      bg: k.bg.living({ frame: false }) + k.R(250, 196, 36, 40, PAL.blue, 5) + k.R(262, 188, 12, 10, PAL.dark, 3),
      subj: k.sofa(60, 238, 180, PAL.teal) + fig(k, o) + k.R(116, 112, 68, 54, PAL.woodL, 3) + k.R(122, 118, 56, 42, PAL.sky, 1)
        + [[134, PAL.skin[1], PAL.hair.gray], [150, PAL.skin[1], PAL.hair.brown], [166, PAL.skin[1], PAL.hair.black]].map(([x, s, hc], i) => k.R(x - 7, 146, 14, 14, [PAL.red, PAL.blue2, PAL.green][i], 4) + head(k, { x, y: 138, r: 7, skin: s, hair: "short", hc, mood: "happy" })).join("")
        + k.C(134, 166, 7, o.skin) + k.C(166, 166, 7, o.skin) + k.D(`<path d="M${hx + 14},${hy + 10} q-5,9 0,13 q5,-4 0,-13Z" fill="${PAL.blue2}"/>`),
    };
  },
  echar_de_menos_2: (k) => {
    const { PAL } = k;
    return {
      bg: k.bg.room({ wall: PAL.wallBlue, window: false }) + `<rect x="60" y="120" width="180" height="116" fill="${PAL.white}"/>` + k.window(60, 120, 180, 100, PAL.grayL) + flakes(k, [[80, 140], [120, 160], [170, 136], [216, 156], [100, 196], [200, 196]]) + k.R(10, 196, 40, 40, PAL.grayL, 4) + k.D(`<path d="M18,200 v32 M26,200 v32 M34,200 v32 M42,200 v32" stroke="${PAL.gray}" stroke-width="2"/>`),
      subj: fig(k, { x: 104, y: 244, s: 1.2, age: "kid", hair: "kid", hc: PAL.hair.brown, top: PAL.red2, hat: "beanie", mood: "lonely", arms: ["down", "down"] })
        + fig(k, { x: 196, y: 244, s: 1.15, age: "kid", hair: "pigtails", hc: PAL.hair.blond, top: PAL.teal, mood: "lonely", arms: ["down", "down"] })
        + thought(k, 150, 56, 150, 76, k.flat(`<rect x="82" y="56" width="136" height="16" fill="${PAL.blue2}"/><path d="M82,72 h136 v4 q-68,10 -136,0Z" fill="#f0d9a8"/>`) + k.C(196, 38, 10, PAL.sun) + k.L("M118,76 V40", PAL.grayD, 2) + k.P("M98,46 Q118,22 138,46Z", PAL.red2)),
    };
  },
  que_te_pasa_1: (k) => {
    const { PAL } = k, a = { x: 100, y: 232, s: 1.2, top: PAL.purple, hair: "long", hc: PAL.hair.black, skin: PAL.skin[2], legs: "sit", mood: "sad", arms: [[14, 60], [14, 60]] },
      b = { x: 222, y: 240, s: 1.25, top: PAL.gold, hair: "short", hc: PAL.hair.red, mood: "ask", arms: [[68, 94], "front"] };
    return {
      bg: k.bg.park({ trees: false }) + k.tree(270, 200, .7),
      subj: bench(k, 30, 238, 140) + fig(k, a) + fig(k, b),
    };
  },
  que_te_pasa_2: (k) => {
    const { PAL } = k, c = { x: 92, y: 238, s: 1.2, age: "kid", hair: "kid", hc: PAL.hair.blond, skin: PAL.skin[0], top: PAL.green, bottom: PAL.blue2, legs: "sit", mood: "cry", arms: [[20, 46], [20, 46]] },
      m = { x: 214, y: 240, s: 1.25, top: PAL.rose, dress: true, hair: "bun", hc: PAL.hair.blond, skin: PAL.skin[0], mood: "ask", arms: ["reach", "down"] };
    return {
      bg: k.bg.park() + bike(k, 150, 236, PAL.blue2, .55),
      subj: k.R(50, 196, 84, 40, PAL.grayL, 8) + fig(k, c) + k.R(c.x - 16, c.y - 50, 14, 10, PAL.paper, 3) + k.D(`<path d="M${c.x - 14},${c.y - 45} h10" stroke="${PAL.red2}" stroke-width="3"/>`) + fig(k, m),
    };
  },
  ay_1: (k) => {
    const { PAL } = k, o = { x: 120, y: 236, s: 1.3, top: PAL.orange, hair: "short", hc: PAL.hair.black, skin: PAL.skin[2], legs: "hop", mood: "pain", arms: ["out", [26, 16]] };
    const [fx, fy] = [o.x + 26 * o.s, o.y - 10 * o.s];
    return {
      bg: k.bg.living({ frame: true }),
      subj: k.table(170, 160, 110, 64) + k.R(196, 116, 4, 44, PAL.grayD) + fig(k, o) + k.C(fx + 8, fy, 6, PAL.red2) + star(k, fx + 24, fy - 18, .8) + star(k, fx - 4, fy - 30, .6) + star(k, fx + 34, fy + 4, .6) + k.R(140, 226, 18, 12, PAL.blue2, 2),
    };
  },
  ay_2: (k) => {
    const { PAL } = k, o = { x: 150, y: 244, s: 1.35, top: PAL.blue, hair: "short", hc: PAL.hair.brown, hat: "beanie", mood: "cold", arms: ["hug", "hug"] };
    const [hx, hy, r] = headAt(o);
    return {
      bg: `<rect width="300" height="300" fill="${PAL.grayL}"/>` + k.P("M0,200 C80,184 170,214 300,194 V300 H0Z", PAL.white) + k.tree(40, 206, .7) + k.C(40, 128, 20, PAL.white) + k.tree(266, 200, .55) + k.C(266, 140, 16, PAL.white),
      subj: fig(k, o) + k.L(`M${o.x - 24},${o.y - 128} Q${o.x},${o.y - 116} ${o.x + 24},${o.y - 128} M${o.x + 12},${o.y - 124} l6,36`, PAL.red2, 10) + shake(k, hx, hy + 30, 50, r + 30) + flakes(k, [[40, 40], [100, 24], [210, 30], [262, 70], [30, 90], [250, 120], [90, 150], [210, 160]]),
    };
  },
  que_pena_1: (k) => {
    const { PAL } = k, o = { x: 140, y: 240, s: 1.35, age: "kid", hair: "kid", hc: PAL.hair.black, skin: PAL.skin[3], top: PAL.gold, bottom: PAL.blue, shoes: PAL.red2, mood: "sad", arms: ["down", [30, 76]] };
    const [bx, by] = handAt(o, 1);
    return {
      bg: k.bg.outdoor({ sun: false, trees: false, sky: PAL.grayL }) + goal(k, 200, 206, 80, 50) + cloud(k, 80, 40, 1.1, PAL.gray) + cloud(k, 220, 30, 1, PAL.gray) + k.D(rain(k, 10, 60, 290, 180)) + k.E(60, 244, 30, 6, PAL.blue2) + k.E(240, 256, 26, 5, PAL.blue2),
      subj: fig(k, o) + k.ball(bx + 10, by + 4, 18, PAL.white),
    };
  },
  que_pena_2: (k) => {
    const { PAL } = k, o = { x: 110, y: 240, s: 1.3, top: PAL.teal, apron: PAL.white, hair: "long", hc: PAL.hair.red, mood: "ohno", arms: ["cheek", "cheek"] };
    return {
      bg: k.bg.kitchen() + counter(k, 180, 236, 120, 76, PAL.woodLL, PAL.white),
      subj: fig(k, o) + k.P("M160,240 q-6,-12 10,-12 q6,-12 24,-6 q16,-10 30,2 q20,0 14,12Z", PAL.rose) + k.g("rotate(-96 214 210)", cake(k, 214, 236, .62, 2)) + k.E(272, 236, 22, 5, PAL.white) + k.P("M156,236 l12,-8 l4,9Z", PAL.white) + k.P("M286,232 l8,-6 l2,8Z", PAL.white),
    };
  },
  que_bien_1: (k) => {
    const { PAL } = k, o = { x: 150, y: 222, s: 1.3, age: "kid", legs: "none", hair: "pigtails", hc: PAL.hair.brown, skin: PAL.skin[1], top: PAL.red2, mood: "grin", arms: ["vee", "vee"] };
    return {
      bg: k.bg.kitchen(),
      subj: fig(k, o) + k.table(20, 176, 260, 60) + k.E(150, 172, 72, 14, PAL.tan) + k.E(150, 170, 62, 11, PAL.red) + k.D([[-40, 0], [-16, -4], [10, 2], [34, -3], [-26, 5], [22, 6]].map(([dx, dy]) => `<ellipse cx="${150 + dx}" cy="${170 + dy}" rx="6" ry="3" fill="${PAL.redD}"/>`).join("") + `<path d="M120,166 l8,6 M150,162 v14 M176,166 l-8,6" stroke="${PAL.gold}" stroke-width="2"/>`) + k.cup(256, 176, PAL.blue2) + star(k, 60, 70, 1) + star(k, 240, 76, .9) + star(k, 70, 130, .6),
    };
  },
  que_bien_2: (k) => {
    const { PAL } = k, t = (x, y, s, o = {}) => ({ x, y, s, age: "kid", hair: "kid", top: PAL.red2, bottom: PAL.white, legs: "jump", mood: "grin", arms: ["vee", "vee"], ...o });
    const c = t(150, 214, 1.25, { hc: PAL.hair.black, skin: PAL.skin[2], arms: ["vee", "up"] }), [tx, ty] = handAt(c, 1);
    return {
      bg: k.bg.outdoor({ trees: false }) + k.D(`<path d="M0,226 C100,212 200,242 300,222" stroke="#fff" stroke-width="3" fill="none"/>`) + goal(k, 220, 200, 70, 40),
      subj: fig(k, t(60, 230, 1.1, { hc: PAL.hair.blond })) + fig(k, t(244, 230, 1.1, { hair: "pony", hc: PAL.hair.brown, skin: PAL.skin[1] })) + fig(k, c) + trophy(k, tx, ty + 6, .8) + confetti(k, 20, 20, 260, 80, 16),
    };
  },
  mal_1: (k) => {
    const { PAL } = k;
    return {
      bg: `<rect width="300" height="300" fill="${PAL.lilac}"/>` + k.R(0, 236, 300, 64, PAL.blue) + nightWin(k, 26, 30, 60, 52) + clockAt(k, 130, 50, 16, 2, 0) + k.R(268, 0, 32, 236, PAL.purple) + k.D(`<path d="M268,0 V236" stroke="${PAL.navy}" stroke-width="3"/>`),
      subj: inBed(k, 20, 238, 200, { mood: "tired", hair: "kid", hc: PAL.hair.brown, r: 30, blanket: PAL.teal, look: 1 }) + note(k, 250, 100, 1.1, PAL.redD) + note(k, 216, 70, .9, PAL.redD) + note(k, 232, 140, .8, PAL.redD) + k.line("M282,90 l-8,8 l8,8 l-8,8 M282,140 l-8,8 l8,8", PAL.redD, 3),
    };
  },
  mal_2: (k) => {
    const { PAL } = k, b = { x: 96, y: 240, s: 1.3, top: PAL.orange, hair: "spiky", hc: PAL.hair.black, skin: PAL.skin[2], mood: "sing", arms: ["out", [30, 108, "e"]] },
      s = { x: 228, y: 240, s: 1.2, top: PAL.teal, hair: "pony", hc: PAL.hair.black, skin: PAL.skin[2], mood: "pain", arms: ["ear", "ear"] };
    const [mx, my] = handAt(b, 1);
    return {
      bg: k.bg.living({ frame: true }),
      subj: fig(k, b) + k.R(mx - 4, my - 4, 8, 26, PAL.dark, 3) + k.C(mx, my - 8, 9, PAL.grayD) + fig(k, s) + k.g("rotate(-25 160 90)", note(k, 160, 90, 1, PAL.ink)) + k.g("rotate(30 190 60)", note(k, 190, 60, .9, PAL.ink)) + k.g("rotate(-40 150 40)", note(k, 150, 40, .8, PAL.ink)) + k.line("M140,120 l10,-6 l4,10 l10,-8", PAL.red2, 3),
    };
  },
};
