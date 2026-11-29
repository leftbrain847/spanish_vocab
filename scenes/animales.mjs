// Scenes for the "animales" group. Helpers first (animals, props, backgrounds), then one scene per sentence.
import { PAL } from "../src/kit.mjs";

// ---------- local drawing frame ----------
// Draw in local coordinates (feet at y=0, facing right), placed at (x, y), scaled by s, optionally mirrored.
// Paths passed to P / L / line must use only absolute pair commands (M L C Q S T Z).
const F = (k, x, y, s = 1, flip = false) => {
  const f = flip ? -1 : 1;
  const X = (v) => +(x + f * v * s).toFixed(1), Y = (v) => +(y + v * s).toFixed(1);
  const tp = (d) => { let i = 0; return d.replace(/-?\d*\.?\d+/g, (n) => String(i++ % 2 === 0 ? X(+n) : Y(+n))); };
  return {
    X, Y, tp,
    P: (d, c) => k.P(tp(d), c),
    C: (a, b, r, c) => k.C(X(a), Y(b), +(r * s).toFixed(1), c),
    E: (a, b, rx, ry, c, rot = 0) => k.E(X(a), Y(b), +(rx * s).toFixed(1), +(ry * s).toFixed(1), c, rot * f),
    R: (a, b, w, h, c, r = 4) => k.R(flip ? X(a + w) : X(a), Y(b), +(w * s).toFixed(1), +(h * s).toFixed(1), c, r * s),
    L: (d, c, w) => k.L(tp(d), c, w * s),
    line: (d, c = PAL.ink, w = 2.4) => k.line(tp(d), c, w * s),
    dot: (a, b, r, c = PAL.ink) => k.D(`<circle cx="${X(a)}" cy="${Y(b)}" r="${+(r * s).toFixed(1)}" fill="${c}"/>`),
    oval: (a, b, rx, ry, c, rot = 0) => k.D(`<ellipse cx="${X(a)}" cy="${Y(b)}" rx="${rx * s}" ry="${ry * s}" fill="${c}" transform="rotate(${rot * f} ${X(a)} ${Y(b)})"/>`),
  };
};

// ---------- animals ----------
const horse = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = o.col || PAL.brown, d = o.mane || PAL.brownD;
  const leg = (lx, rot = 0) => rot ? a.L(`M${lx + 5},-60 L${lx + 5 + rot},-6`, c, 11) + a.E(lx + 5 + rot, -4, 7, 5, PAL.ink) : a.R(lx, -64, 11, 60, c, 4) + a.R(lx - 1, -8, 13, 8, PAL.ink, 2);
  let g = a.L("M-46,-86 C-68,-80 -72,-50 -62,-28", d, 11);
  g += o.run ? leg(-34, -22) + leg(30, 24) : leg(-34) + leg(30);
  g += a.E(0, -76, 50, 24, c);
  g += o.run ? leg(-44, 16) + leg(20, -14) : leg(-44) + leg(20);
  if (o.head === "down") {
    g += a.P("M30,-96 L86,-50 L70,-36 L50,-62 Z", c) + a.P("M26,-102 L84,-56 L80,-48 L24,-92 Z", d);
    g += a.E(84, -32, 22, 12, c, 60) + a.P("M72,-54 L68,-72 L82,-58 Z", c) + a.dot(88, -42, 2.6) + a.dot(92, -14, 2, PAL.ink);
  } else {
    g += a.P("M26,-90 L44,-138 L64,-132 L52,-70 Z", c) + a.P("M20,-88 L38,-146 L48,-142 L30,-86 Z", d);
    g += a.E(68, -124, 24, 12, c, 35) + a.P("M50,-142 L52,-160 L62,-144 Z", c) + a.P("M40,-146 L56,-150 L50,-136 Z", d);
    g += a.dot(62, -130, 2.6) + a.dot(86, -110, 2);
  }
  if (o.saddle) g += a.R(-20, -106, 40, 16, PAL.red2, 7) + a.line("M0,-90 L0,-56", PAL.redD, 3);
  return g;
};

const cow = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = PAL.white, sp = PAL.dark;
  let g = a.L("M-50,-88 C-64,-74 -64,-52 -60,-36", c, 4) + a.E(-60, -32, 5, 8, sp);
  for (const lx of [-36, 28]) g += a.R(lx, -60, 12, 58, PAL.grayL, 4) + a.R(lx - 1, -8, 14, 8, PAL.dark, 2);
  g += a.E(-4, -50, 13, 9, PAL.rose);
  g += a.R(-52, -104, 104, 56, c, 24);
  g += a.E(-24, -84, 15, 11, sp, 20) + a.E(16, -70, 11, 13, sp, -10) + a.E(-38, -62, 8, 6, sp);
  for (const lx of [-46, 18]) g += a.R(lx, -60, 12, 58, c, 4) + a.R(lx - 1, -8, 14, 8, PAL.dark, 2);
  g += a.P("M44,-120 Q34,-134 42,-142 Q44,-128 52,-120 Z", PAL.cream) + a.P("M74,-120 Q84,-134 76,-142 Q74,-128 66,-120 Z", PAL.cream);
  g += a.E(36, -110, 11, 5, c, -25) + a.E(82, -110, 11, 5, c, 25);
  g += a.R(42, -124, 34, 44, c, 15) + a.E(66, -116, 7, 6, sp);
  g += a.E(59, -80, 19, 12, PAL.rose) + a.dot(52, -80, 2.4, PAL.redD) + a.dot(66, -80, 2.4, PAL.redD);
  g += a.dot(51, -102, 2.8) + a.dot(67, -102, 2.8);
  return g;
};

const pig = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = PAL.rose, d = PAL.pink;
  let g = a.L("M-44,-50 C-58,-58 -62,-42 -52,-40 C-44,-38 -48,-52 -56,-50", d, 3.5);
  for (const lx of [-26, 20]) g += a.R(lx, -28, 12, 28, d, 4);
  g += a.E(0, -46, 48, 30, c);
  for (const lx of [-36, 10]) g += a.R(lx, -26, 12, 26, c, 4) + a.R(lx, -6, 12, 6, PAL.brownD, 2);
  g += a.C(42, -54, 24, c) + a.P("M26,-70 L26,-90 L42,-76 Z", d) + a.P("M46,-77 L58,-90 L60,-70 Z", d);
  g += a.E(66, -50, 9, 11, d) + a.dot(66, -54, 2, PAL.redD) + a.dot(66, -46, 2, PAL.redD) + a.dot(48, -62, 2.6);
  g += a.line(o.happy === false ? "M44,-40 L54,-40" : "M42,-42 Q48,-36 56,-40", PAL.redD, 2);
  return g;
};

const sheep = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), wool = o.col || PAL.white, face = o.col ? PAL.ink : PAL.dark;
  let g = "";
  for (const lx of [-30, -16, 12, 24]) g += a.R(lx, -32, 8, 32, face, 3);
  for (const [cx, cy, r] of [[-32, -52, 18], [-14, -68, 20], [8, -70, 20], [28, -58, 18], [-20, -38, 18], [4, -36, 20], [24, -40, 16], [0, -54, 24]]) g += a.C(cx, cy, r, wool);
  g += a.E(36, -70, 10, 4, face, -30) + a.E(46, -60, 13, 18, face) + a.C(44, -78, 9, wool);
  g += a.dot(42, -62, 2.4, PAL.paper) + a.dot(52, -62, 2.4, PAL.paper);
  return g;
};

const hen = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = o.col || PAL.tan;
  let g = a.L("M-4,-22 L-6,0 M6,-22 L8,0", PAL.gold, 4) + a.line("M-14,0 L2,0 M0,0 L16,0", PAL.gold, 3);
  g += a.P("M-18,-46 L-42,-78 L-30,-50 L-48,-66 L-32,-40 L-46,-46 L-22,-28 Z", PAL.brown);
  g += a.E(0, -40, 28, 22, c);
  if (o.peck) {
    g += a.P("M14,-52 L22,-40 L40,-18 L26,-30 Z", c) + a.C(34, -20, 12, c);
    g += a.P("M26,-30 Q24,-42 32,-34 Q34,-44 40,-32 Z", PAL.red2) + a.P("M42,-14 L50,-2 L38,-8 Z", PAL.gold) + a.dot(38, -22, 2.2);
  } else {
    g += a.P("M10,-56 L18,-74 L32,-66 L24,-40 Z", c) + a.C(22, -66, 13, c);
    g += a.P("M12,-76 Q14,-90 21,-80 Q25,-92 29,-80 Q34,-88 34,-74 Z", PAL.red2);
    g += a.P("M33,-69 L45,-64 L33,-59 Z", PAL.gold) + a.E(31, -54, 4, 6, PAL.red2) + a.dot(25, -69, 2.2);
  }
  g += a.E(-4, -40, 16, 10, PAL.brown, -10);
  return g;
};

const mouse = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = o.col || PAL.gray;
  let g = a.L("M-20,-8 C-40,-2 -48,-22 -62,-12", PAL.rose, 3);
  g += a.E(-8, -1, 6, 3, PAL.rose) + a.E(12, -1, 6, 3, PAL.rose);
  g += a.E(0, -15, 22, 14, c) + a.P("M12,-26 Q30,-26 40,-12 Q30,-4 12,-6 Z", c);
  g += a.C(16, -28, 10, c) + a.dot(16, -28, 6, PAL.rose) + a.dot(40, -12, 3, PAL.pink) + a.dot(27, -16, 2.2);
  g += a.line("M36,-12 L48,-16 M36,-10 L48,-8", PAL.ink, 0.8);
  return g;
};

const rabbit = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = o.col || PAL.grayL;
  let g = a.E(-6, -5, 22, 7, c) + a.E(-4, -28, 26, 24, c) + a.C(-30, -30, 9, PAL.white);
  g += a.E(20, -86, 6, 22, c, -12) + a.E(32, -84, 6, 22, c, 14) + a.oval(20, -86, 3, 15, PAL.rose, -12) + a.oval(32, -84, 3, 15, PAL.rose, 14);
  g += a.C(26, -54, 17, c) + a.E(16, -4, 8, 5, c);
  g += a.dot(32, -58, 2.4) + a.dot(42, -52, 2.6, PAL.pink) + a.line("M40,-50 L50,-54 M40,-48 L50,-46", PAL.ink, 0.8);
  return g;
};

const lion = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = PAL.gold, m = o.mane || PAL.orange;
  let g = a.L("M-46,-70 C-70,-62 -72,-32 -60,-24", c, 6) + a.E(-60, -22, 6, 8, PAL.brown);
  for (const lx of [-30, 32]) g += a.R(lx, -58, 13, 56, PAL.tan, 5) + a.E(lx + 7, -3, 9, 5, PAL.tan);
  g += a.E(0, -66, 50, 24, c);
  for (const lx of [-42, 20]) g += a.R(lx, -58, 13, 56, c, 5) + a.E(lx + 7, -3, 9, 5, c);
  for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; g += a.C(48 + Math.cos(t) * 30, -92 + Math.sin(t) * 30, 11, i % 2 ? PAL.brown : m); }
  g += a.C(48, -92, 32, m) + a.C(34, -112, 7, c) + a.C(62, -112, 7, c) + a.C(48, -90, 22, c);
  g += a.E(48, -80, 11, 8, PAL.cream) + a.P("M43,-87 L53,-87 L48,-82 Z", PAL.brownD) + a.dot(40, -96, 2.6) + a.dot(56, -96, 2.6);
  if (o.open) g += a.E(48, -74, 9, 10, PAL.redD) + a.P("M41,-80 L44,-72 L46,-80 Z", PAL.white) + a.P("M50,-80 L52,-72 L55,-80 Z", PAL.white) + a.line("M34,-102 L42,-99 M62,-102 L54,-99", PAL.ink, 2.2);
  else g += a.line("M43,-78 Q48,-74 53,-78", PAL.ink, 1.6);
  return g;
};

const tiger = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = PAL.orange, st = PAL.ink;
  let g = a.L("M-48,-70 C-72,-66 -76,-36 -64,-28", c, 7) + a.line("M-60,-70 L-58,-62 M-70,-56 L-62,-54 M-70,-40 L-62,-42", st, 3);
  for (const lx of [-30, 32]) g += a.R(lx, -58, 13, 56, c, 5) + a.E(lx + 7, -3, 9, 5, PAL.white);
  g += a.E(0, -66, 52, 25, c);
  g += a.line("M-34,-88 Q-28,-74 -36,-60 M-16,-90 Q-10,-74 -18,-56 M2,-90 Q8,-74 0,-58 M20,-88 Q26,-76 18,-64 M-46,-76 L-38,-72", st, 4.5);
  for (const lx of [-42, 20]) g += a.R(lx, -58, 13, 56, c, 5) + a.E(lx + 7, -3, 9, 5, PAL.white) + a.line(`M${lx},-36 L${lx + 7},-34 M${lx},-24 L${lx + 7},-22`, st, 3);
  g += a.C(32, -110, 9, c) + a.C(68, -110, 9, c) + a.dot(32, -110, 4, PAL.white) + a.dot(68, -110, 4, PAL.white);
  g += a.C(50, -90, 25, c) + a.E(40, -80, 12, 9, PAL.white) + a.E(60, -80, 12, 9, PAL.white);
  g += a.line("M50,-114 L50,-104 M42,-112 L44,-104 M58,-112 L56,-104 M26,-92 L34,-90 M74,-92 L66,-90", st, 3);
  g += a.P("M45,-88 L55,-88 L50,-83 Z", PAL.pink);
  if (o.angry) g += a.line("M36,-102 L45,-97 M64,-102 L55,-97", st, 2.6);
  g += a.dot(42, -96, 2.8) + a.dot(58, -96, 2.8);
  if (o.open) g += a.E(50, -74, 9, 9, PAL.redD) + a.P("M43,-80 L46,-72 L48,-80 Z", PAL.white) + a.P("M52,-80 L54,-72 L57,-80 Z", PAL.white);
  else g += a.line("M45,-80 Q50,-76 55,-80", st, 1.6);
  return g;
};

const elephant = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = PAL.gray, d = PAL.grayD;
  let g = a.L("M-58,-82 C-68,-70 -68,-56 -64,-46", c, 4) + a.E(-64, -44, 4, 6, d);
  for (const lx of [-40, 22]) g += a.R(lx, -64, 20, 64, d, 6);
  g += a.E(-4, -84, 58, 42, c);
  for (const lx of [-52, 8]) g += a.R(lx, -64, 21, 64, c, 6) + a.line(`M${lx + 4},-4 L${lx + 8},-4 M${lx + 12},-4 L${lx + 16},-4`, PAL.cream, 3);
  g += a.C(50, -98, 30, c);
  if (o.trunk === "up") g += a.L("M70,-86 C88,-90 98,-118 86,-138 C80,-146 72,-140 76,-134", c, 14);
  else if (o.trunk === "drink") g += a.L("M72,-86 C92,-76 96,-40 104,-16", c, 14);
  else g += a.L("M72,-88 C86,-74 84,-44 92,-26", c, 14);
  g += a.P("M62,-78 Q70,-62 84,-62 Q74,-70 70,-82 Z", PAL.cream);
  g += a.E(32, -96, 20, 28, d) + a.dot(60, -106, 3);
  return g;
};

const giraffe = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = PAL.gold, sp = PAL.brown;
  let g = a.L("M-42,-120 C-52,-104 -52,-90 -50,-80", c, 3) + a.E(-50, -78, 3, 6, sp);
  for (const lx of [-26, 26]) g += a.R(lx, -114, 9, 112, PAL.tan, 3) + a.R(lx - 1, -6, 11, 6, PAL.brownD, 2);
  g += a.E(0, -120, 46, 22, c);
  for (const lx of [-36, 16]) g += a.R(lx, -114, 9, 112, c, 3) + a.R(lx - 1, -6, 11, 6, PAL.brownD, 2);
  const nx = o.reach ? 14 : 0;
  g += a.P(`M20,-128 L${48 + nx},-228 L${64 + nx},-224 L44,-110 Z`, c) + a.line(`M22,-130 L${48 + nx},-226`, sp, 4);
  for (const [cx, cy, rx, ry] of [[-22, -124, 9, 7], [0, -114, 10, 7], [22, -126, 8, 6], [-34, -110, 6, 5], [8, -132, 6, 4], [-10, -132, 6, 4]]) g += a.E(cx, cy, rx, ry, sp);
  for (const [cx, cy] of [[38, -134], [40, -158], [46, -182], [52, -206]]) g += a.E(cx + nx * ((-cy - 128) / 100), cy, 5, 7, sp);
  const hx = 66 + nx, hy = -228;
  g += a.L(`M${hx - 12},${hy - 8} L${hx - 14},${hy - 24}`, c, 4) + a.C(hx - 14, hy - 26, 4, sp) + a.L(`M${hx - 3},${hy - 8} L${hx - 1},${hy - 24}`, c, 4) + a.C(hx - 3, hy - 26, 4, sp);
  g += a.E(hx - 18, hy - 4, 9, 4, c, -30) + a.E(hx, hy, 22, 11, c, 25) + a.E(hx + 16, hy + 8, 8, 6, PAL.tan, 25) + a.dot(hx + 2, hy - 4, 2.6);
  return g;
};

const monkey = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = PAL.brown, f = PAL.tan;
  let g = o.longTail ? a.L("M14,-14 C40,-10 44,40 30,80 C22,110 40,130 56,120 C66,112 60,100 50,104", c, 6) : a.L("M14,-14 C40,-10 46,-40 34,-52 C26,-58 20,-48 28,-44", c, 6);
  g += a.E(-14, -8, 12, 8, c) + a.E(14, -8, 12, 8, c);
  g += a.E(0, -36, 22, 28, c) + a.E(0, -32, 14, 18, f);
  const arms = o.arms || "down";
  if (arms === "eat") g += a.L("M-18,-54 Q-34,-40 -20,-24", c, 8) + a.C(-20, -24, 6, f) + a.L("M18,-54 Q34,-58 22,-74", c, 8);
  else if (arms === "up") g += a.L("M-16,-56 L-24,-112", c, 8) + a.C(-24, -114, 6, f) + a.L("M18,-54 Q34,-40 22,-22", c, 8) + a.C(22, -22, 6, f);
  else g += a.L("M-18,-54 Q-34,-40 -22,-20", c, 8) + a.C(-22, -20, 6, f) + a.L("M18,-54 Q34,-40 22,-20", c, 8) + a.C(22, -20, 6, f);
  g += a.C(-22, -82, 9, c) + a.C(22, -82, 9, c) + a.dot(-22, -82, 5, f) + a.dot(22, -82, 5, f);
  g += a.C(0, -82, 22, c) + a.E(0, -76, 15, 12, f) + a.E(-7, -86, 8, 8, f) + a.E(7, -86, 8, 8, f);
  g += a.dot(-7, -86, 2.4) + a.dot(7, -86, 2.4) + a.dot(-3, -77, 1.3) + a.dot(3, -77, 1.3);
  if (arms === "eat") g += k.food.banana(a.X(14), a.Y(-74), .5 * s) + a.C(22, -74, 6, f);
  else g += a.line("M-6,-71 Q0,-66 6,-71", PAL.ink, 1.6);
  return g;
};

const bear = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = o.col || PAL.brown, f = PAL.tan;
  let g = a.E(-22, -10, 17, 12, c) + a.E(22, -10, 17, 12, c) + a.dot(-22, -8, 6, f) + a.dot(22, -8, 6, f);
  g += a.E(0, -52, 38, 44, c) + a.E(0, -46, 24, 30, f);
  if (o.honey) g += a.E(-34, -60, 12, 24, c, 20) + a.L("M30,-80 Q46,-64 28,-50", c, 20);
  else g += a.E(-36, -60, 12, 24, c, 20) + a.E(36, -60, 12, 24, c, -20);
  g += a.C(-22, -130, 10, c) + a.C(22, -130, 10, c) + a.dot(-22, -130, 5, f) + a.dot(22, -130, 5, f);
  g += a.C(0, -108, 28, c) + a.E(0, -98, 13, 10, f) + a.E(0, -103, 6, 4, PAL.ink);
  g += a.dot(-10, -114, 2.8) + a.dot(10, -114, 2.8);
  g += o.honey ? a.line("M-6,-94 Q0,-88 6,-94", PAL.ink, 1.8) + a.P("M-2,-92 Q0,-84 4,-92 Z", PAL.pink) : a.line("M-5,-94 Q0,-90 5,-94", PAL.ink, 1.8);
  return g;
};

// snake along a path given in absolute coordinates; head at (hx, hy) facing dir (1 right, -1 left)
const snake = (k, d, hx, hy, dir = 1, o = {}) => {
  const c = o.col || PAL.green;
  let g = k.L(d, c, 15) + k.line(d, PAL.gold, 4).replace("stroke-linecap=\"round\"", "stroke-dasharray=\"6 10\"");
  g += k.line(`M${hx + dir * 12},${hy + 2} l${dir * 10},0 l${dir * 4},-3 M${hx + dir * 22},${hy + 2} l${dir * 4},3`, PAL.red2, 2);
  g += k.E(hx, hy, 14, 10, c) + k.D(`<circle cx="${hx + dir * 5}" cy="${hy - 4}" r="2.4" fill="${PAL.ink}"/>`);
  return g;
};

const butterfly = (k, x, y, s = 1, c1 = PAL.orange, c2 = PAL.gold, rot = 0) => {
  const a = F(k, 0, 0, s);
  let g = a.E(-15, -10, 16, 20, c1, -30) + a.E(15, -10, 16, 20, c1, 30) + a.E(-11, 12, 10, 13, c2, 25) + a.E(11, 12, 10, 13, c2, -25);
  g += a.dot(-17, -12, 5, PAL.paper) + a.dot(17, -12, 5, PAL.paper) + a.dot(-11, 13, 3, PAL.ink) + a.dot(11, 13, 3, PAL.ink);
  g += a.E(0, 0, 4, 20, PAL.ink) + a.line("M-2,-18 Q-8,-32 -12,-34 M2,-18 Q8,-32 12,-34", PAL.ink, 1.6);
  return k.g(`translate(${x} ${y}) rotate(${rot})`, g);
};

const bee = (k, x, y, s = 1, flip = false) => {
  const a = F(k, x, y, s, flip);
  let g = a.E(-6, -16, 10, 14, PAL.paper, -20) + a.E(8, -17, 10, 14, PAL.blueL, 20);
  g += a.P("M-20,0 L-30,0 L-20,-4 Z", PAL.ink) + a.E(0, 0, 21, 14, PAL.gold);
  g += a.line("M-8,-12 Q-10,0 -8,12 M4,-13 Q2,0 4,13", PAL.ink, 5);
  g += a.C(22, -2, 10, PAL.ink) + a.dot(25, -4, 2.4, PAL.paper) + a.line("M24,-11 Q28,-20 34,-20 M20,-11 Q20,-20 24,-24", PAL.ink, 1.4);
  return g;
};

const turtle = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = PAL.green;
  let g = "";
  if (o.swim) g += a.E(-24, -2, 18, 7, c, 30) + a.E(24, -2, 22, 7, c, -30) + a.E(-34, -24, 14, 6, c, -20) + a.E(30, -26, 16, 6, c, 20);
  else g += a.E(-28, -4, 10, 7, c) + a.E(26, -4, 10, 7, c) + a.P("M-40,-12 L-52,-8 L-40,-6 Z", c);
  g += a.R(36, -26, 14, 12, c, 5) + a.C(52, -24, 12, c) + a.dot(56, -27, 2.4) + a.line("M54,-18 Q58,-16 62,-20", PAL.ink, 1.4);
  g += a.R(-44, -16, 88, 10, PAL.leaf, 5) + a.P("M-42,-12 Q-40,-62 0,-62 Q40,-62 42,-12 Z", PAL.leafD);
  g += a.line("M-18,-14 L-24,-36 L-8,-50 L8,-50 L24,-36 L18,-14 M-8,-50 L-6,-60 M8,-50 L6,-60 M-24,-36 L-38,-34 M24,-36 L38,-34 M-18,-14 L18,-14", PAL.leaf, 2.6);
  return g;
};

const duck = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = o.col || PAL.white, w2 = o.col ? PAL.yellow : PAL.grayL;
  let g = "";
  if (o.feet) g += a.L("M-4,-6 L-6,10 M8,-6 L10,10", PAL.orange, 4) + a.P("M-16,12 L-4,6 L4,12 Z", PAL.orange) + a.P("M0,12 L12,6 L20,12 Z", PAL.orange);
  g += a.P("M-26,-26 L-44,-40 L-32,-12 Z", c) + a.E(0, -18, 30, 18, c) + a.E(-4, -22, 17, 9, w2, -8);
  g += a.R(14, -50, 14, 30, c, 7) + a.C(22, -50, 14, c);
  g += a.P("M33,-52 Q50,-53 52,-46 Q46,-40 33,-42 Z", PAL.orange) + a.dot(26, -54, 2.4);
  return g;
};

const frog = (k, x, y, s = 1, o = {}) => {
  const a = F(k, x, y, s, o.flip), c = PAL.green, d = PAL.leafD;
  let g = "";
  if (o.jump) g += a.E(-22, 0, 9, 22, d, 30) + a.E(22, 0, 9, 22, d, -30) + a.E(-34, 22, 12, 5, d, 30) + a.E(34, 22, 12, 5, d, -30);
  else g += a.E(-26, -8, 16, 9, d, -20) + a.E(26, -8, 16, 9, d, 20) + a.E(-34, -2, 10, 4, d) + a.E(34, -2, 10, 4, d);
  g += a.E(0, -24, 28, 22, c) + a.E(0, -18, 16, 12, PAL.yellow);
  g += a.C(-14, -46, 10, c) + a.C(14, -46, 10, c) + a.dot(-14, -46, 6, PAL.paper) + a.dot(14, -46, 6, PAL.paper) + a.dot(-13, -46, 3) + a.dot(15, -46, 3);
  g += a.line("M-16,-32 Q0,-24 16,-32", PAL.ink, 2) + a.E(-12, -2, 7, 4, c) + a.E(12, -2, 7, 4, c);
  return g;
};

const flyBird = (k, x, y, s = 1, flip = false) => {
  const a = F(k, x, y, s, flip);
  return a.P("M-6,-4 Q-26,-32 -50,-30 Q-30,-14 -14,4 Z", PAL.grayL) + a.E(0, 0, 26, 11, PAL.white) + a.P("M-24,-2 L-38,-8 L-36,6 Z", PAL.white)
    + a.C(24, -6, 10, PAL.white) + a.P("M32,-8 L44,-4 L32,-2 Z", PAL.gold) + a.dot(27, -8, 2)
    + a.P("M4,-4 Q16,-40 40,-46 Q26,-20 14,4 Z", PAL.grayL);
};

// ---------- props ----------
const note = (k, x, y, c = PAL.ink) => k.D(`<ellipse cx="${x}" cy="${y}" rx="6" ry="4.5" transform="rotate(-20 ${x} ${y})" fill="${c}"/><path d="M${x + 5},${y - 2} V${y - 24} q6,2 10,8" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`);
const motion = (k, x, y, n = 3, dx = -16, c = PAL.ink) => k.line([...Array(n)].map((_, i) => `M${x},${y + i * 10} h${dx}`).join(" "), c, 2.4);
const heart = (k, x, y, sz = 1, c = PAL.red2) => k.P(`M${x},${y + 10 * sz} C${x - 18 * sz},${y - 2 * sz} ${x - 10 * sz},${y - 16 * sz} ${x},${y - 6 * sz} C${x + 10 * sz},${y - 16 * sz} ${x + 18 * sz},${y - 2 * sz} ${x},${y + 10 * sz}Z`, c);
const fence = (k, x0, x1, yb, c = PAL.paper, h = 40) => {
  let g = k.R(x0, yb - h + 8, x1 - x0, 6, c, 2) + k.R(x0, yb - h / 2, x1 - x0, 6, c, 2);
  for (let x = x0 + 6; x < x1; x += 30) g += k.P(`M${x},${yb} V${yb - h} l5,-6 l5,6 V${yb}Z`, c);
  return g;
};
const barn = (k, x, y, s = 1) => {
  const a = F(k, x, y, s);
  return a.R(-46, -80, 92, 80, PAL.red2, 2) + a.P("M-54,-78 L0,-118 L54,-78 Z", PAL.redD) + a.R(-20, -54, 40, 54, PAL.redD, 2)
    + a.line("M-20,-54 L20,0 M20,-54 L-20,0", PAL.paper, 3) + a.R(-10, -98, 20, 16, PAL.paper, 2);
};
const hay = (k, x, y, s = 1) => { const a = F(k, x, y, s); return a.R(-30, -36, 60, 36, PAL.gold, 8) + a.line("M-20,-30 L-16,-6 M-4,-32 L0,-4 M12,-30 L16,-6", PAL.tan, 2.4); };
const flower = (k, x, y, s = 1, c = PAL.pink) => {
  const a = F(k, x, y, s);
  let g = a.L("M0,0 Q4,-20 0,-40", PAL.leafD, 4) + a.E(-8, -18, 8, 4, PAL.leaf, -30);
  for (let i = 0; i < 5; i++) { const t = i * Math.PI * 2 / 5; g += a.C(Math.cos(t) * 9, -44 + Math.sin(t) * 9, 7, c); }
  return g + a.C(0, -44, 6, PAL.gold);
};
const bigFlower = (k, x, y, s = 1, c = PAL.red) => {
  const a = F(k, x, y, s);
  let g = a.L("M0,0 Q8,-50 0,-100", PAL.leafD, 7) + a.E(-20, -40, 20, 8, PAL.leaf, -30) + a.E(18, -60, 18, 7, PAL.leaf, 30);
  for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; g += a.E(Math.cos(t) * 22, -110 + Math.sin(t) * 14, 16, 11, c, i * 60); }
  return g + a.E(0, -110, 14, 10, PAL.gold);
};
const pine = (k, x, y, s = 1, c = PAL.leafD) => { const a = F(k, x, y, s); return a.R(-6, -24, 12, 24, PAL.trunk, 2) + a.P("M-34,-20 L0,-70 L34,-20 Z", c) + a.P("M-28,-52 L0,-96 L28,-52 Z", c) + a.P("M-20,-82 L0,-118 L20,-82 Z", c); };
const acacia = (k, x, y, s = 1) => { const a = F(k, x, y, s); return a.L("M0,0 L-2,-60 L-24,-92 M-2,-60 L22,-94", PAL.trunk, 8) + a.E(-6, -100, 54, 14, PAL.leafD) + a.E(10, -110, 36, 10, PAL.leaf); };
const bowl = (k, x, y, c = PAL.red2, fill = PAL.brown) => k.E(x, y - 16, 24, 5, fill) + k.P(`M${x - 28},${y - 18} h56 q-4,18 -16,18 h-24 q-12,0 -16,-18Z`, c);
const bone = (k, x, y, s = 1, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 20 * s, y - 4 * s, 40 * s, 8 * s, PAL.paper, 3) + [-1, 1].map((q) => k.C(x + q * 22 * s, y - 5 * s, 6 * s, PAL.paper) + k.C(x + q * 22 * s, y + 5 * s, 6 * s, PAL.paper)).join(""));
const honeyPot = (k, x, y, s = 1) => { const a = F(k, x, y, s); return a.P("M-24,-40 Q-30,-14 -18,0 L18,0 Q30,-14 24,-40 Z", PAL.orange) + a.R(-26, -48, 52, 10, PAL.brown, 4) + a.P("M-14,-44 Q-14,-26 -8,-26 Q-4,-26 -4,-40 Q2,-30 6,-40 Z", PAL.gold); };
const hive = (k, x, y, s = 1) => { const a = F(k, x, y, s); let g = a.P("M-40,0 Q-46,-40 -28,-64 Q0,-92 28,-64 Q46,-40 40,0 Z", PAL.gold); g += a.line("M-42,-16 Q0,-10 42,-16 M-42,-34 Q0,-28 42,-34 M-34,-52 Q0,-46 34,-52 M-20,-70 Q0,-66 20,-70", PAL.orange, 3); return g + a.P("M-10,0 Q-10,-18 0,-18 Q10,-18 10,0 Z", PAL.brownD); };
const meat = (k, x, y, s = 1) => { const a = F(k, x, y, s); return a.R(10, -10, 30, 8, PAL.paper, 3) + a.C(42, -10, 6, PAL.paper) + a.C(42, -2, 6, PAL.paper) + a.E(-6, -8, 22, 16, PAL.red2, -10) + a.E(-8, -10, 14, 9, PAL.red, -10); };
const leaf = (k, x, y, s = 1, rot = 0) => k.E(x, y, 16 * s, 8 * s, PAL.leaf, rot) + k.line(`M${x - 14 * s * Math.cos(rot * Math.PI / 180)},${y - 14 * s * Math.sin(rot * Math.PI / 180)} L${x + 14 * s * Math.cos(rot * Math.PI / 180)},${y + 14 * s * Math.sin(rot * Math.PI / 180)}`, PAL.leafD, 1.6);
const fishbowl = (k, x, y, s = 1) => { const a = F(k, x, y, s); return a.C(0, -40, 40, PAL.blueL) + a.R(-24, -6, 48, 8, PAL.grayL, 3) + a.R(-30, -82, 60, 8, PAL.paper, 4) + a.dot(-16, -54, 4, PAL.paper) + a.dot(-10, -64, 2.5, PAL.paper) + k.fish(a.X(4), a.Y(-36), 1.0 * s, PAL.orange) + a.L("M-20,-10 Q-24,-24 -18,-30 M20,-10 Q22,-20 16,-26", PAL.leaf, 4); };
const birdcage = (k, x, y, s = 1) => {
  const a = F(k, x, y, s);
  let g = a.R(-44, -10, 88, 10, PAL.gold, 3);
  g += a.L("M-40,-10 L-40,-90 Q-40,-130 0,-134 Q40,-130 40,-90 L40,-10", PAL.gold, 3);
  for (const bx of [-24, -8, 8, 24]) g += a.L(`M${bx},-10 L${bx},-90 Q${bx},-${120 + Math.abs(bx) * -0.3} 0,-134`, PAL.gold, 2.4);
  return g + a.R(-1.5, -146, 3, 12, PAL.gold, 1) + a.C(0, -150, 5, PAL.gold) + a.R(-30, -48, 60, 4, PAL.wood, 2);
};
const hutch = (k, x, y, w = 140, h = 80) => {
  let g = k.R(x - 6, y - h - 12, w + 12, 14, PAL.wood, 3) + k.R(x, y - h, w, h, PAL.woodLL, 3) + k.flat(`<rect x="${x + 8}" y="${y - h + 8}" width="${w - 16}" height="${h - 16}" fill="${PAL.cream}"/>`);
  return g;
};
const hutchBars = (k, x, y, w = 140, h = 80) => { let g = ""; for (let bx = x + 16; bx < x + w - 8; bx += 14) g += k.R(bx - 1.5, y - h + 8, 3, h - 16, PAL.grayD, 1); return g + k.R(x, y - 8, w, 8, PAL.wood, 2); };
const trough = (k, x, y, w = 90) => k.R(x, y - 30, w, 30, PAL.woodL, 4) + k.R(x + 6, y - 30, w - 12, 8, PAL.blue2, 3) + k.R(x + 6, y - 8, 10, 8, PAL.wood, 2) + k.R(x + w - 16, y - 8, 10, 8, PAL.wood, 2);
const bucket = (k, x, y) => k.P(`M${x - 18},${y - 34} h36 l-5,34 h-26Z`, PAL.grayL) + k.E(x, y - 34, 18, 5, PAL.white) + k.line(`M${x - 18},${y - 34} Q${x},${y - 60} ${x + 18},${y - 34}`, PAL.grayD, 2);
const puddle = (k, x, y, rx, ry, c = PAL.blue2) => k.E(x, y, rx, ry, c);
const sign = (k, x, y, txt, w = 90, c = PAL.woodLL, size = 20) => k.R(x - 4, y, 8, 40, PAL.wood, 2) + k.R(x - w / 2, y - 34, w, 36, c, 5) + k.text(x, y - 9, txt, size, PAL.ink);
const splash = (k, x, y, s = 1) => { const a = F(k, x, y, s); return a.P("M-30,0 L-22,-22 L-12,-6 L-4,-30 L4,-6 L14,-26 L20,-4 L30,-14 L28,0 Z", PAL.blueL) + a.dot(-30, -30, 4, PAL.blueL) + a.dot(32, -28, 3.5, PAL.blueL); };
const ripple = (k, x, y, rx = 40) => k.line(`M${x - rx},${y} q${rx / 2},6 ${rx},0 t${rx},0 M${x - rx * .7},${y + 10} q${rx / 2},5 ${rx * .7},0 t${rx * .7},0`, PAL.paper, 2.4);
const branch = (k, x0, y0, x1, y1) => k.L(`M${x0},${y0} Q${(x0 + x1) / 2},${(y0 + y1) / 2 - 12} ${x1},${y1}`, PAL.trunk, 14);
const barkLines = (k, x, y, dir = 1) => k.line(`M${x},${y - 10} l${dir * 14},-10 M${x + dir * 2},${y} l${dir * 18},0 M${x},${y + 10} l${dir * 14},10`, PAL.ink, 3);
const openMouth = (k, x, base, s = 1) => k.E(x, base - 74 * s, 9 * s, 8 * s, PAL.redD);
const grains = (k, x, y, n = 10) => [...Array(n)].map((_, i) => k.C(x + ((i * 37) % 50) - 25, y - ((i * 13) % 10), 3, PAL.gold)).join("");
const bigTree = (k, x, y) => k.R(x - 14, y - 150, 28, 150, PAL.trunk, 6) + k.C(x, y - 180, 66, PAL.leaf) + k.C(x - 56, y - 150, 40, PAL.leafD) + k.C(x + 56, y - 150, 42, PAL.leaf) + k.C(x + 10, y - 220, 40, PAL.leafD);
const moon = (k) => "";
const carrotBed = (k, x, y) => k.R(x - 50, y - 10, 100, 14, PAL.brownD, 6) + [x - 30, x, x + 30].map((cx) => k.E(cx - 4, y - 18, 4, 10, PAL.leaf, -20) + k.E(cx + 4, y - 18, 4, 10, PAL.leaf, 20) + k.C(cx, y - 8, 6, PAL.orange)).join("");
const corn = (k, x, y, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.E(x, y, 9, 24, PAL.gold) + k.E(x - 8, y + 10, 5, 20, PAL.leaf, -20) + k.E(x + 8, y + 10, 5, 20, PAL.leaf, 20) + k.line(`M${x - 4},${y - 18} V${y + 14} M${x + 4},${y - 18} V${y + 14}`, PAL.orange, 1.5));
const brush = (k, x, y, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x, y - 5, 34, 10, PAL.woodL, 4) + k.R(x - 20, y - 8, 24, 16, PAL.red2, 4));
const cane = (k, x, y) => k.L(`M${x},${y} V${y - 70} q0,-10 -10,-10`, PAL.wood, 5);
const nest = (k, x, y) => k.E(x, y, 46, 14, PAL.tan) + k.line(`M${x - 40},${y - 4} q20,8 40,0 t40,0 M${x - 36},${y + 4} q18,6 36,0 t36,0`, PAL.brown, 2) + k.E(x - 18, y - 12, 11, 14, PAL.cream) + k.E(x + 4, y - 14, 11, 14, PAL.white) + k.E(x + 24, y - 11, 10, 13, PAL.cream);
const carton = (k, x, y) => k.R(x - 16, y - 56, 32, 56, PAL.white, 2) + k.P(`M${x - 16},${y - 56} L${x},${y - 70} L${x + 16},${y - 56}Z`, PAL.white) + k.R(x - 16, y - 40, 32, 16, PAL.blue2, 0);
const gate = (k, x, y, w = 160, h = 130) => k.R(x - w / 2 - 10, y - h, 20, h, PAL.woodL, 3) + k.R(x + w / 2 - 10, y - h, 20, h, PAL.woodL, 3) + k.R(x - w / 2 - 20, y - h - 40, w + 40, 44, PAL.woodL, 6) + k.text(x, y - h - 8, "ZOO", 30, PAL.paper);
const pawPrint = (k, x, y) => k.D(`<circle cx="${x}" cy="${y}" r="5" fill="${PAL.brownD}" opacity=".35"/>`);

// ---------- backgrounds ----------
const B = {
  farm: (k, o = {}) => k.bg.outdoor({ trees: false, ...o }) + barn(k, o.bx ?? 236, 204, o.bs ?? .85) + fence(k, 0, 300, 214),
  savanna: (k, o = {}) => `<rect width="300" height="300" fill="${PAL.sun}"/><circle cx="${o.sunX ?? 236}" cy="64" r="30" fill="${PAL.gold}"/>` + `<path d="M0,196 C80,186 200,206 300,190 V300 H0Z" fill="${PAL.yellow}"/>` + (o.tree === false ? "" : acacia(k, o.tx ?? 50, 196, .7)) + `<path d="M0,236 C100,228 200,244 300,232 V300 H0Z" fill="${PAL.tan}"/>` + k.line("M20,262 l4,-10 l4,10 M80,276 l4,-10 l4,10 M210,270 l4,-10 l4,10 M270,256 l4,-10 l4,10", PAL.brown, 2),
  jungle: (k) => `<rect width="300" height="300" fill="${PAL.wallGreen}"/>` + [[20, 30, 50, -30], [280, 40, 50, 30], [10, 140, 40, -60], [290, 150, 40, 60], [150, -10, 60, 0]].map(([x, y, r, a]) => k.E(x, y, r, r * .4, PAL.leaf, a) + k.E(x + 8, y + 10, r * .7, r * .3, PAL.leafD, a + 20)).join("") + k.line("M60,0 Q70,60 54,110 M240,0 Q230,50 246,90", PAL.leafD, 3) + `<rect y="236" width="300" height="64" fill="${PAL.grass2}"/>` + k.E(30, 236, 34, 16, PAL.leafD) + k.E(270, 236, 34, 16, PAL.leafD),
  forest: (k) => k.bg.outdoor({ trees: false }) + pine(k, 30, 214, .9) + pine(k, 80, 204, .7, PAL.leaf) + pine(k, 230, 206, .75, PAL.leaf) + pine(k, 280, 216, 1),
  zoo: (k, o = {}) => k.bg.outdoor(o) + sign(k, 52, 112, "ZOO", 80, PAL.woodLL, 22),
  pond: (k, o = {}) => k.bg.outdoor({ trees: false, ...o }) + k.E(150, 252, 150, 40, PAL.blue2) + ripple(k, 70, 258, 20) + k.L("M262,236 V196 M272,238 V188 M282,236 V200", PAL.leafD, 4) + k.E(272, 184, 4, 10, PAL.brown) + k.E(262, 192, 4, 10, PAL.brown) + k.tree(30, 206, .6),
  under: (k) => `<rect width="300" height="300" fill="${PAL.blue2}"/><rect width="300" height="40" fill="${PAL.blueL}"/>` + `<path d="M0,264 C80,252 200,272 300,258 V300 H0Z" fill="${PAL.yellow}"/>` + k.L("M30,266 Q20,236 32,210 Q42,186 30,166 M270,262 Q282,236 268,212", PAL.leaf, 7) + [[60, 80], [250, 120], [240, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`).join(""),
  mountains: (k) => `<rect width="300" height="300" fill="${PAL.sky}"/><path d="M-20,210 L70,70 L160,210Z" fill="${PAL.gray}"/><path d="M50,100 L70,70 L90,100 L80,94 L70,104 L60,94Z" fill="${PAL.white}"/><path d="M100,210 L210,50 L320,210Z" fill="${PAL.grayD}"/><path d="M186,86 L210,50 L234,86 L222,80 L210,92 L198,80Z" fill="${PAL.white}"/>` + `<path d="M0,200 C80,190 200,214 300,196 V300 H0Z" fill="${PAL.grass}"/><path d="M0,240 C100,226 200,256 300,236 V300 H0Z" fill="${PAL.grass2}"/>`,
  garden: (k) => k.bg.outdoor({ trees: false }) + fence(k, 0, 300, 206, PAL.paper, 46) + flower(k, 22, 238, .8, PAL.pink) + flower(k, 278, 240, .8, PAL.purple) + flower(k, 254, 236, .6, PAL.gold),
  hill: (k) => k.bg.outdoor({ trees: false }) + fence(k, 180, 300, 210),
};

// ---------- scenes ----------
const mirror = (k, cx, svg) => k.g(`translate(${2 * cx} 0) scale(-1 1)`, svg);
const girl = (o) => ({ age: "kid", hair: "pony", hc: PAL.hair.brown, top: PAL.pink, bottom: PAL.blue, dress: false, ...o });
const boy = (o) => ({ age: "kid", hair: "short", hc: PAL.hair.black, top: PAL.teal, bottom: PAL.navy, skin: PAL.skin[2], ...o });

export default {
  el_perro_1: (k) => ({ bg: k.bg.park(), subj: k.dog(120, 252, .95, PAL.brown) + k.ball(222, 232, 18) + motion(k, 254, 214, 3, 16) }),
  el_perro_2: (k) => ({
    bg: k.bg.room({ window: true, wx: 30, wy: 40 }) + k.line("M274,110 h12", PAL.dark, 4) + k.L("M280,110 Q272,140 282,160", PAL.red2, 4),
    subj: k.door(166, 236, 92, 170) + k.R(150, 230, 120, 10, PAL.red, 4) + k.dog(150, 240, .8, PAL.tan, PAL.brown),
  }),
  el_gato_1: (k) => ({ bg: k.bg.kitchen() + k.R(220, 150, 70, 86, PAL.woodLL, 4) + k.C(278, 192, 3, PAL.wood), subj: k.g("rotate(28 130 238)", k.cat(130, 238, 1.2, PAL.orange) + k.E(130, 175, 3, 5, PAL.pink)) + bowl(k, 186, 238, PAL.blue2, PAL.white) + carton(k, 236, 238) + k.D(`<ellipse cx="186" cy="222" rx="14" ry="3" fill="${PAL.cream}"/>`) }),
  el_gato_2: (k) => ({
    bg: k.bg.room({ window: false, wall: PAL.wallBlue }) + k.R(60, 40, 14, 150, PAL.red, 4) + k.R(226, 40, 14, 150, PAL.red, 4) + k.plant(260, 236, 1) + k.R(30, 200, 40, 36, PAL.woodL, 4),
    subj: k.window(80, 50, 140, 124) + k.R(72, 168, 156, 12, PAL.paper, 3) + k.cat(150, 168, 1.15, PAL.dark, PAL.gold),
  }),
  el_pajaro_1: (k) => ({ bg: k.bg.outdoor({ trees: false }) + k.tree(40, 206, .7), subj: branch(k, 20, 196, 250, 176) + k.E(220, 166, 16, 8, PAL.leaf, -20) + k.E(80, 184, 16, 8, PAL.leaf, 20) + k.bird(150, 150, 2.4, PAL.blue2) + note(k, 214, 100) + note(k, 240, 70) + note(k, 196, 60) }),
  el_pajaro_2: (k) => ({ bg: k.bg.beach() + k.E(70, 120, 6, 3, PAL.white), subj: flyBird(k, 140, 110, 1.7) }),
  el_pez_1: (k) => ({
    bg: k.bg.living({ window: true }),
    subj: k.table(120, 160, 150, 60) + fishbowl(k, 196, 160, 1.05) + k.person(girl({ x: 76, y: 238, arms: ["down", "point"], mood: "happy" })),
  }),
  el_pez_2: (k) => ({ bg: B.under(k), subj: [[70, 90, PAL.orange, 1.1], [150, 70, PAL.gold, .9], [230, 100, PAL.red2, 1.1], [100, 150, PAL.teal, 1.2], [190, 160, PAL.purple, 1.1], [60, 210, PAL.gold, 1], [150, 220, PAL.orange, 1.2], [240, 210, PAL.pink, 1]].map(([x, y, c, s], i) => i % 2 ? k.g(`translate(${2 * x} 0) scale(-1 1)`, k.fish(x, y, s * 1.2, c)) : k.fish(x, y, s * 1.2, c)).join("") }),
  el_caballo_1: (k) => ({ bg: k.bg.park(), subj: horse(k, 130, 252, 1.1, { saddle: true }) + k.person(girl({ x: 128, y: 252 - 52, legs: "sit", arms: ["front", "front"], hat: "cap", s: 1 })) }),
  el_caballo_2: (k) => ({ bg: B.farm(k, { bx: 60 }), subj: horse(k, 110, 252, 1.1, { head: "down", col: PAL.woodL }) + trough(k, 180, 256, 100) }),
  la_vaca_1: (k) => ({ bg: B.farm(k), subj: cow(k, 140, 250, 1.25) + bucket(k, 132, 252) }),
  la_vaca_2: (k) => ({ bg: B.farm(k, { bx: 60 }), subj: cow(k, 196, 250, 1.15, { flip: true }) + k.person(girl({ x: 64, y: 252, arms: ["down", "point"] })) }),
  el_cerdo_1: (k) => ({ bg: B.farm(k), subj: puddle(k, 150, 248, 120, 22, PAL.brownD) + k.E(110, 240, 30, 6, PAL.brown) + pig(k, 140, 246, 1.5) + k.C(60, 230, 5, PAL.brownD) + k.C(240, 226, 6, PAL.brownD) + k.C(250, 240, 4, PAL.brownD) + k.E(140, 210, 20, 8, PAL.brownD) }),
  el_cerdo_2: (k) => ({ bg: B.farm(k, { bx: 70 }), subj: pig(k, 120, 250, 1.4) + k.food.apple(232, 230, .55) + k.food.apple(266, 242, .5, PAL.green) + k.food.apple(222, 254, .5) }),
  la_oveja_1: (k) => ({ bg: B.hill(k), subj: sheep(k, 140, 250, 1.9) }),
  la_oveja_2: (k) => ({ bg: B.hill(k), subj: sheep(k, 56, 214, .85) + sheep(k, 250, 214, .85, { flip: true }) + sheep(k, 150, 190, .6) + sheep(k, 140, 266, 1.15, { col: PAL.dark }) }),
  la_gallina_1: (k) => ({ bg: B.farm(k), subj: nest(k, 200, 250) + hen(k, 96, 252, 1.8) }),
  la_gallina_2: (k) => ({ bg: B.farm(k, { bx: 70 }), subj: hen(k, 120, 250, 1.9, { peck: true }) + grains(k, 220, 252, 12) + corn(k, 250, 220, 70) }),
  el_raton_1: (k) => ({ bg: k.bg.kitchen(), subj: k.R(40, 200, 220, 36, PAL.woodL, 4) + k.food.cheese(196, 200, 1.6) + k.D(`<circle cx="158" cy="160" r="9" fill="${PAL.wallBlue}"/>`) + mouse(k, 100, 200, 2) }),
  el_raton_2: (k) => ({
    bg: k.bg.room({ wall: PAL.wall3, frame: true, wx: 210 }) + k.R(0, 222, 300, 10, PAL.woodL, 0),
    subj: k.P("M206,232 V196 Q206,172 230,172 Q254,172 254,196 V232Z", PAL.ink) + mouse(k, 216, 236, 1.1, { flip: true }) + k.cat(80, 240, 1.3, PAL.gray, PAL.teal) + k.line("M110,150 L190,214", PAL.ink, 1.6).replace("stroke-linecap", 'stroke-dasharray="4 6" stroke-linecap'),
  }),
  el_conejo_1: (k) => ({ bg: B.garden(k), subj: carrotBed(k, 210, 250) + rabbit(k, 110, 246, 2) + k.g("rotate(-60 186 150)", k.food.carrot(186, 150, 1.1)) }),
  el_conejo_2: (k) => ({ bg: B.garden(k), subj: rabbit(k, 160, 160, 1.6) + k.line("M40,246 Q90,120 140,150", PAL.ink, 2.4).replace("stroke-linecap", 'stroke-dasharray="6 8" stroke-linecap') + k.E(46, 248, 20, 4, PAL.grass2) }),
  el_leon_1: (k) => ({ bg: B.savanna(k), subj: lion(k, 136, 252, 1.4) }),
  el_leon_2: (k) => ({ bg: B.savanna(k, { tx: 250, sunX: 60 }), subj: lion(k, 120, 252, 1.5, { open: true }) + k.line("M226,90 l20,-6 M230,110 l22,0 M226,130 l20,6", PAL.ink, 3) }),
  el_elefante_1: (k) => ({ bg: B.savanna(k), subj: elephant(k, 130, 250, 1.3, { trunk: "up" }) }),
  el_elefante_2: (k) => ({ bg: B.savanna(k, { tree: false }) + `<path d="M0,232 C80,220 200,250 300,236 V300 H0Z" fill="${PAL.blue2}"/>` + ripple(k, 220, 270, 24), subj: elephant(k, 110, 246, 1.25, { trunk: "drink" }) + ripple(k, 238, 236, 16) }),
  el_mono_1: (k) => ({ bg: B.jungle(k), subj: k.food.banana(230, 238, .7) + monkey(k, 140, 244, 2.1, { arms: "eat" }) }),
  el_mono_2: (k) => ({ bg: B.jungle(k), subj: k.R(140, 90, 24, 150, PAL.trunk, 6) + branch(k, 30, 150, 160, 140) + branch(k, 150, 210, 280, 196) + branch(k, 150, 116, 270, 106) + monkey(k, 76, 144, .85) + monkey(k, 226, 196, .85, { flip: true }) + monkey(k, 214, 108, .75) }),
  el_oso_1: (k) => ({ bg: B.forest(k), subj: bear(k, 150, 252, 1.5) }),
  el_oso_2: (k) => ({ bg: B.forest(k), subj: bear(k, 140, 252, 1.45, { honey: true }) + honeyPot(k, 228, 252, 1.2) + bee(k, 240, 140, .9, true) }),
  la_serpiente_1: (k) => ({ bg: k.bg.outdoor({ trees: false }) + k.tree(40, 200, .6), subj: snake(k, "M20,250 C50,200 90,200 110,240 C130,280 170,280 190,240 C210,200 250,200 262,220", 268, 222, 1) + k.E(150, 210, 1, 1, PAL.green) }),
  la_serpiente_2: (k) => ({ bg: k.bg.park(), subj: snake(k, "M100,276 C130,240 160,290 190,262 C214,240 226,268 244,256", 254, 254, 1) + k.person({ x: 76, y: 244, arms: ["up", "up"], mood: "wow", hair: "long", hc: PAL.hair.blond, top: PAL.purple, bottom: PAL.blue, skin: PAL.skin[1] }) }),
  la_mariposa_1: (k) => ({ bg: B.garden(k), subj: bigFlower(k, 150, 250, 1.5, PAL.pink) + butterfly(k, 166, 58, 1.2, PAL.blue2, PAL.purple, 20) }),
  la_mariposa_2: (k) => ({ bg: k.bg.park() + flower(k, 250, 250, .8), subj: k.person(girl({ x: 110, y: 250, arms: ["down", "point"], mood: "wow" })) + butterfly(k, 200, 90, 1.3, PAL.orange, PAL.gold, 15) + k.line("M150,140 Q160,100 186,96", PAL.ink, 1.6).replace("stroke-linecap", 'stroke-dasharray="3 5" stroke-linecap') }),
  la_abeja_1: (k) => ({ bg: B.garden(k) + flower(k, 60, 250, 1), subj: bee(k, 150, 150, 3.2) }),
  la_abeja_2: (k) => ({ bg: B.garden(k), subj: k.R(70, 200, 120, 14, PAL.woodL, 3) + hive(k, 130, 200, 1.5) + honeyPot(k, 226, 250, 1.1) + bee(k, 70, 110, .9) + bee(k, 200, 90, .9, true) + bee(k, 230, 150, .8, true) + bee(k, 50, 160, .7) }),
  el_animal_1: (k) => ({ bg: k.bg.living(), subj: k.person(girl({ x: 150, y: 214, arms: ["out", "out"], mood: "laugh" })) + k.dog(70, 248, .7, PAL.brown) + k.cat(236, 248, .9, PAL.orange) + rabbit(k, 140, 252, .9) + heart(k, 110, 70, 1) + heart(k, 196, 60, .8, PAL.pink) }),
  el_animal_2: (k) => ({ bg: B.farm(k, { bx: 150, bs: .7 }), subj: cow(k, 70, 246, .8) + pig(k, 210, 240, .9, { flip: true }) + hen(k, 150, 268, .8) + sheep(k, 250, 278, .7, { flip: true }) + hen(k, 40, 280, .6, { col: PAL.white }) }),
  la_mascota_1: (k) => ({ bg: k.bg.living() + bowl(k, 250, 240, PAL.blue2, PAL.brown), subj: k.person({ x: 150, y: 240, arms: ["hold", "hold"], mood: "happy", hair: "long", hc: PAL.hair.red, top: PAL.teal, bottom: PAL.navy }) + k.cat(150, 214, .85, PAL.orange) + heart(k, 206, 90, .9) }),
  la_mascota_2: (k) => ({ bg: k.bg.living(), subj: k.sofa(60, 226, 180, PAL.blue2) + k.person({ x: 110, y: 222, s: .85, legs: "sit", arms: ["down", "out"], hair: "short", top: PAL.red2, beard: true }) + k.person({ x: 190, y: 222, s: .85, legs: "sit", arms: ["out", "down"], hair: "long", hc: PAL.hair.black, top: PAL.gold, skin: PAL.skin[2] }) + k.dog(70, 270, .5, PAL.tan, PAL.brown) + k.cat(238, 272, .6, PAL.dark, PAL.gold) }),
  la_tortuga_1: (k) => ({ bg: B.garden(k), subj: turtle(k, 100, 252, 1.6) + leaf(k, 222, 226, 1.7, -20) }),
  la_tortuga_2: (k) => ({ bg: B.under(k) + k.fish(240, 70, 1, PAL.gold), subj: turtle(k, 140, 170, 2, { swim: true }) }),
  el_pato_1: (k) => ({ bg: B.pond(k), subj: duck(k, 150, 240, 2.2) + ripple(k, 150, 246, 60) }),
  el_pato_2: (k) => ({ bg: k.bg.park(), subj: duck(k, 210, 230, 1.5, { feet: true }) + duck(k, 140, 252, .8, { feet: true, col: PAL.gold }) + duck(k, 90, 260, .8, { feet: true, col: PAL.gold }) + duck(k, 40, 268, .8, { feet: true, col: PAL.gold }) }),
  el_tigre_1: (k) => ({ bg: B.jungle(k), subj: tiger(k, 130, 252, 1.5) }),
  el_tigre_2: (k) => ({ bg: B.jungle(k), subj: meat(k, 236, 256, 1.3) + tiger(k, 110, 252, 1.4) }),
  la_jirafa_1: (k) => ({ bg: B.zoo(k), subj: giraffe(k, 160, 252, .92) + k.person(boy({ x: 250, y: 252, arms: ["down", "up"], mood: "wow" })) }),
  la_jirafa_2: (k) => ({ bg: B.savanna(k, { tree: false }), subj: k.L("M240,240 L240,120 L214,80 M240,120 L262,82", PAL.trunk, 10) + k.E(220, 64, 70, 22, PAL.leafD) + k.E(244, 50, 46, 16, PAL.leaf) + giraffe(k, 122, 252, .9, { reach: true }) }),
  la_rana_1: (k) => ({ bg: B.pond(k), subj: k.P("M70,256 A80,24 0 1 1 230,256 L150,256Z", PAL.leaf) + frog(k, 150, 254, 2.4) }),
  la_rana_2: (k) => ({ bg: B.pond(k), subj: k.E(70, 256, 40, 10, PAL.leaf) + frog(k, 160, 170, 1.8, { jump: true }) + k.line("M76,244 Q110,150 140,170", PAL.ink, 2.4).replace("stroke-linecap", 'stroke-dasharray="6 8" stroke-linecap') + splash(k, 222, 262, 1.1) }),
  el_zoo_1: (k) => ({ bg: k.bg.outdoor() + fence(k, 0, 300, 230, PAL.woodL, 50), subj: gate(k, 150, 236, 150, 130) + k.person(boy({ x: 120, y: 256, arms: ["down", "wave"], legs: "walk" })) + k.person(girl({ x: 186, y: 256, arms: ["wave", "down"], legs: "walk", top: PAL.gold })) }),
  el_zoo_2: (k) => ({ bg: B.zoo(k, { trees: true }), subj: elephant(k, 160, 222, 1.05) + fence(k, 0, 300, 250, PAL.woodL, 50) + k.person(girl({ x: 260, y: 274, arms: ["down", "point"], s: .9 })) }),
  la_granja_1: (k) => ({ bg: k.bg.outdoor({ trees: false }) + fence(k, 0, 300, 220), subj: barn(k, 190, 236, 1.35) + k.person({ x: 70, y: 244, arms: ["wave", "down"], hair: "bald", hc: PAL.hair.gray, beard: true, glasses: true, top: PAL.blue2, bottom: PAL.brown, hat: "sun" }) + hen(k, 112, 250, .6) }),
  la_granja_2: (k) => ({ bg: B.farm(k, { bx: 240 }), subj: hay(k, 150, 252, 1.4) + hay(k, 150, 202, 1.1) + k.person({ x: 70, y: 252, arms: ["hold", "hold"], hair: "short", top: PAL.red2, bottom: PAL.blue, hat: "sun" }) + k.L("M56,186 L110,120", PAL.wood, 4) + k.L("M106,124 L118,106 M110,120 L124,110 M102,118 L110,102", PAL.grayD, 3) + k.person({ x: 230, y: 252, arms: ["hold", "hold"], hair: "pony", hc: PAL.hair.blond, top: PAL.green, bottom: PAL.blue, skin: PAL.skin[1] }) + hay(k, 230, 172, .7) }),
  la_cola_1: (k) => ({ bg: k.bg.park(), subj: k.dog(140, 252, 1.15, PAL.gold, PAL.brown) + k.line("M198,156 q-8,10 0,22 M236,150 q8,10 0,22 M188,148 q-12,16 0,36 M246,142 q12,16 0,36", PAL.ink, 3) }),
  la_cola_2: (k) => ({ bg: B.jungle(k), subj: branch(k, 0, 140, 290, 126) + monkey(k, 120, 134, 1.2, { longTail: true }) }),
  la_pata_1: (k) => ({ bg: k.bg.living(), subj: k.person({ x: 80, y: 244, arms: ["down", "point"], hair: "short", top: PAL.teal, bottom: PAL.navy, skin: PAL.skin[3] }) + k.dog(200, 248, 1, PAL.brown) + k.L("M180,192 Q164,172 156,160", PAL.brown, 18) + k.E(152, 154, 12, 9, PAL.tan, 20) }),
  la_pata_2: (k) => ({ bg: B.pond(k, { sun: true }), subj: k.E(150, 262, 90, 10, PAL.grass2) + duck(k, 150, 236, 2.6, { feet: true }) }),
  la_jaula_1: (k) => ({ bg: k.bg.living(), subj: k.table(80, 196, 150, 22) + birdcage(k, 156, 196, .9) + k.bird(156, 132, 1.5, PAL.gold) }),
  la_jaula_2: (k) => ({ bg: B.garden(k), subj: hutch(k, 70, 250, 170, 110) + rabbit(k, 130, 236, 1.2) + k.g("rotate(-60 186 190)", k.food.carrot(186, 190, .7)) + hutchBars(k, 70, 250, 170, 110) }),
  ladrar_1: (k) => ({ bg: B.garden(k), subj: k.R(170, 150, 130, 86, PAL.red, 2) + k.line("M170,172 H300 M170,194 H300 M170,216 H300 M200,150 V172 M250,150 V172 M224,172 V194 M276,172 V194 M200,194 V216 M250,194 V216 M224,216 V236 M276,216 V236", PAL.paper, 2) + k.cat(236, 150, 1, PAL.dark, PAL.gold) + k.dog(90, 252, 1, PAL.brown) + openMouth(k, 90, 252, 1) + barkLines(k, 146, 166, 1) }),
  ladrar_2: (k) => ({ bg: k.bg.night() + k.R(170, 120, 110, 116, PAL.blue, 2) + k.P("M160,124 L225,80 L290,124Z", PAL.navy) + k.R(196, 150, 26, 26, PAL.gold, 2) + k.R(236, 150, 26, 26, PAL.dark, 2), subj: k.dog(100, 252, 1.1, PAL.tan, PAL.brown) + openMouth(k, 100, 252, 1.1) + barkLines(k, 140, 120, 1) }),
  cuidar_1: (k) => ({ bg: B.garden(k), subj: k.person(boy({ x: 210, y: 250, arms: ["hold", "down"], s: 1.1 })) + bowl(k, 196, 196, PAL.blue2, PAL.blueL) + rabbit(k, 100, 250, 1.4) + k.food.carrot(140, 254, .6) }),
  cuidar_2: (k) => ({ bg: B.farm(k, { bx: 60 }), subj: k.person({ x: 210, y: 250, arms: ["out", "hold"], hair: "bun", hc: PAL.hair.gray, glasses: true, dress: true, top: PAL.purple, bottom: PAL.purple }) + grains(k, 120, 250, 14) + hen(k, 70, 256, 1) + hen(k, 140, 266, .9, { peck: true }) + hen(k, 40, 280, .8, { col: PAL.white, peck: true }) + k.D(`<circle cx="262" cy="160" r="3" fill="${PAL.gold}"/><circle cx="270" cy="176" r="3" fill="${PAL.gold}"/>`) }),
  acariciar_1: (k) => ({ bg: k.bg.living(), subj: k.sofa(40, 236, 220, PAL.blue2) + k.cat(170, 196, 1.05, PAL.orange) + k.person(girl({ x: 110, y: 236, s: .95, legs: "sit", arms: ["down", "point"] })) + heart(k, 214, 90, .8) }),
  acariciar_2: (k) => ({ bg: B.farm(k, { bx: 60 }), subj: horse(k, 120, 252, 1.15, { col: PAL.dark, mane: PAL.ink }) + mirror(k, 248, k.person({ x: 248, y: 252, arms: ["down", "point"], hair: "short", hc: PAL.hair.black, top: PAL.red2, bottom: PAL.blue, skin: PAL.skin[2] })) + heart(k, 196, 80, .7) }),
  morder_1: (k) => ({ bg: B.garden(k), subj: k.dog(150, 252, 1.15, PAL.gold, PAL.brown) + bone(k, 150, 166, 1.4, -8) }),
  morder_2: (k) => ({ bg: B.farm(k, { bx: 60 }), subj: horse(k, 110, 252, 1.15, {}) + k.food.apple(216, 144, .55) + k.D(`<circle cx="203" cy="132" r="7" fill="${PAL.sky}"/>`) }),
  picar_1: (k) => ({ bg: B.garden(k), subj: k.person(boy({ x: 130, y: 250, s: 1.25, arms: ["out", "front"], mood: "sad" })) + k.C(70, 128, 7, PAL.red2) + k.line("M70,112 v-8 M58,118 l-6,-6 M82,118 l6,-6", PAL.red2, 2.4) + bee(k, 220, 90, 1.1) + k.line("M90,112 Q140,60 196,86", PAL.ink, 1.6).replace("stroke-linecap", 'stroke-dasharray="4 6" stroke-linecap') }),
  picar_2: (k) => ({ bg: B.garden(k), subj: k.R(110, 236, 64, 14, "#d9a066", 6) + k.R(116, 240, 52, 8, PAL.cream, 4) + k.D(`<circle cx="190" cy="248" r="3" fill="#d9a066"/><circle cx="96" cy="246" r="3" fill="#d9a066"/>`) + k.g("rotate(35 130 210)", k.bird(130, 210, 2.2, PAL.brown)) }),
  dar_de_comer_1: (k) => ({ bg: B.pond(k), subj: k.person({ x: 60, y: 236, arms: ["down", "out"], hair: "short", top: PAL.orange, bottom: PAL.navy }) + k.D(`<circle cx="140" cy="150" r="3" fill="#d9a066"/><circle cx="156" cy="170" r="3" fill="#d9a066"/><circle cx="170" cy="200" r="3" fill="#d9a066"/>`) + duck(k, 180, 256, 1.3) + duck(k, 250, 262, 1.1, { flip: true }) }),
  dar_de_comer_2: (k) => ({ bg: k.bg.kitchen(), subj: k.person({ x: 190, y: 244, arms: ["down", "hold"], hair: "long", hc: PAL.hair.brown, top: PAL.red, bottom: PAL.navy, skin: PAL.skin[1] }) + k.g("rotate(-30 160 156)", k.R(140, 130, 40, 52, PAL.gold, 4)) + k.D(`<circle cx="142" cy="190" r="3" fill="${PAL.brown}"/><circle cx="146" cy="204" r="3" fill="${PAL.brown}"/>`) + bowl(k, 140, 246, PAL.red2, PAL.brown) + k.dog(70, 252, .8, PAL.brown) }),
  tener_cuidado_1: (k) => ({ bg: k.bg.street() + fence(k, 0, 180, 236, PAL.paper, 60), subj: sign(k, 74, 96, "¡CUIDADO!", 120, PAL.gold, 18) + k.dog(90, 256, .9, PAL.dark, PAL.ink) + openMouth(k, 90, 256, .9) + k.person({ x: 230, y: 256, arms: ["out", "down"], mood: "wow", hair: "short", top: PAL.blue2, bottom: PAL.dark }) }),
  tener_cuidado_2: (k) => ({ bg: B.garden(k), subj: hive(k, 60, 246, 1) + bee(k, 90, 150, .8) + bee(k, 40, 130, .7, true) + bee(k, 120, 120, .7) + k.person(boy({ x: 170, y: 252, arms: ["front", "front"], mood: "wow" })) + k.person(girl({ x: 240, y: 252, arms: ["front", "front"], mood: "wow", top: PAL.gold })) }),
  salvaje_1: (k) => ({ bg: B.savanna(k, { tx: 260 }), subj: k.P("M30,260 Q40,190 110,180 L220,186 Q270,200 280,260Z", PAL.grayD) + lion(k, 150, 196, 1.15, { open: true }) }),
  salvaje_2: (k) => ({ bg: B.mountains(k), subj: horse(k, 70, 236, .7, { run: true, col: PAL.woodL }) + horse(k, 180, 222, .65, { run: true, col: PAL.white, mane: PAL.grayL }) + horse(k, 150, 280, .8, { run: true, col: PAL.dark, mane: PAL.ink }) }),
  peligroso_1: (k) => ({ bg: B.jungle(k), subj: tiger(k, 110, 252, 1.4, { open: true, angry: true }) + k.R(236, 90, 28, 150, PAL.trunk, 6) + k.person({ x: 274, y: 252, s: .9, arms: ["up", "up"], mood: "wow", hair: "short", top: PAL.blue2 }) }),
  peligroso_2: (k) => ({ bg: k.bg.outdoor(), subj: k.E(120, 246, 60, 16, PAL.green) + k.E(120, 236, 44, 12, PAL.leafD) + snake(k, "M120,230 C120,190 90,180 100,140", 104, 130, 1) + k.P("M200,170 L236,110 L272,170Z", PAL.gold) + k.text(236, 162, "!", 40) + k.R(232, 170, 8, 70, PAL.grayD, 2) }),
  suave_1: (k) => ({ bg: k.bg.living(), subj: k.person(girl({ x: 84, y: 244, arms: ["down", "point"], mood: "happy", s: 1.1 })) + rabbit(k, 172, 250, 1.8, { col: PAL.white }) + k.line("M150,170 q6,-8 12,0 M262,204 q6,-8 12,0 M140,236 q6,-8 12,0", PAL.ink, 1.8) }),
  suave_2: (k) => ({ bg: k.bg.living(), subj: k.dog(120, 252, 1.15, PAL.cream, PAL.tan) + mirror(k, 232, k.person({ x: 232, y: 252, arms: ["down", "point"], hair: "long", hc: PAL.hair.black, top: PAL.purple, bottom: PAL.navy })) + brush(k, 176, 146, 20) }),
  despacio_1: (k) => ({ bg: k.bg.park(), subj: turtle(k, 90, 262, 1.4) + k.line("M10,260 h14 M30,260 h14", PAL.ink, 2) + rabbit(k, 236, 214, .8) + motion(k, 200, 190, 3, -24) }),
  despacio_2: (k) => ({ bg: k.bg.park(), subj: k.person({ x: 110, y: 252, legs: "walk", arms: ["down", "point"], hair: "bald", hc: PAL.hair.white, glasses: true, beard: true, top: PAL.brown, bottom: PAL.dark, mood: "happy" }) + cane(k, 82, 252) + k.line("M174,146 Q196,190 216,212", PAL.red2, 2.4) + k.dog(230, 258, .55, PAL.dark, PAL.ink) }),
  guau_1: (k) => ({ bg: B.garden(k), subj: k.dog(110, 252, 1.15, PAL.brown) + openMouth(k, 110, 252, 1.15) + k.P("M170,70 L184,90 L204,74 L210,96 L236,92 L222,110 L250,124 L222,132 L232,156 L206,144 L196,166 L184,142 L162,150 L170,128 L150,114 L172,104Z", PAL.gold) + k.text(198, 124, "¡GUAU!", 20) }),
  guau_2: (k) => ({ bg: B.farm(k, { bx: 260 }), subj: horse(k, 120, 252, 1.45, { col: PAL.woodL }) + k.person(boy({ x: 250, y: 256, arms: ["up", "up"], mood: "wow", s: .9 })) }),
  varios_1: (k) => ({ bg: k.bg.outdoor({ trees: false }), subj: bigTree(k, 150, 256) + [[90, 112, PAL.blue2], [190, 92, PAL.red2], [140, 60, PAL.gold], [100, 170, PAL.purple], [210, 160, PAL.teal]].map(([x, y, c]) => k.bird(x, y, 1.3, c)).join("") }),
  varios_2: (k) => ({ bg: k.bg.park(), subj: k.dog(60, 250, .65, PAL.brown) + k.dog(140, 270, .7, PAL.dark, PAL.ink) + k.dog(230, 254, .6, PAL.gold, PAL.brown) + k.dog(190, 210, .45, PAL.white, PAL.gray) + k.ball(110, 196, 12) }),
};
