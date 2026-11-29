// Scenes for the "rutina" group (daily routine). Helpers first, then one scene per sentence.
// Every helper takes the kit `k`, so it draws paper pieces in scene mode and a white border in sticker mode.

const H = (k) => {
  const P = k.PAL, h = { P };
  const rad = (d) => (d * Math.PI) / 180;
  const FLOOR = 236;
  h.FLOOR = FLOOR;

  // ---------- settings ----------
  h.NIGHT = "#26304f";
  h.dim = (o = 0.22) => `<rect width="300" height="300" fill="${h.NIGHT}" opacity="${o}"/>`;
  h.moonView = (x, y, w = 70, hh = 60) => k.window(x, y, w, hh, h.NIGHT) + `<circle cx="${x + w * .3}" cy="${y + hh * .32}" r="8" fill="#f4f1de"/><circle cx="${x + w * .3 + 4}" cy="${y + hh * .32 - 3}" r="7" fill="${h.NIGHT}"/><circle cx="${x + w * .72}" cy="${y + hh * .25}" r="1.6" fill="#fff"/><circle cx="${x + w * .62}" cy="${y + hh * .72}" r="1.6" fill="#fff"/><circle cx="${x + w * .2}" cy="${y + hh * .78}" r="1.4" fill="#fff"/>`;
  h.dawnView = (x, y, w = 70, hh = 60) => k.window(x, y, w, hh, "#3b4a7a") + `<circle cx="${x + w * .5}" cy="${y + hh - 8}" r="12" fill="${P.orange}"/><rect x="${x + 6}" y="${y + hh - 10}" width="${w - 12}" height="4" fill="#e9a36a" opacity=".8"/><path d="M${x + w / 2},${y + 6} V${y + hh - 6} M${x + 6},${y + hh / 2} H${x + w - 6}" stroke="${P.paper}" stroke-width="4"/>`;
  h.bedroom = (o = {}) => k.bg.bedroom({ window: false, ...o }) + (o.night ? h.moonView(o.wx ?? 206, 36) : o.dawn ? h.dawnView(o.wx ?? 206, 36) : k.window(o.wx ?? 206, 36));
  h.nightBedroom = (o = {}) => h.bedroom({ night: true, ...o }) + h.dim(.18);
  h.bath = (o = {}) => {
    let g = `<rect width="300" height="300" fill="${o.wall || P.wallBlue}"/>`;
    for (let x = 0; x <= 300; x += 30) g += `<path d="M${x},0 V236" stroke="#fff" stroke-width="1.6" opacity=".7"/>`;
    for (let y = 30; y < 236; y += 30) g += `<path d="M0,${y} H300" stroke="#fff" stroke-width="1.6" opacity=".7"/>`;
    g += `<rect y="236" width="300" height="64" fill="${P.tile}"/>`;
    for (let x = 0; x <= 300; x += 40) g += `<path d="M${x},236 L${x - 20},300" stroke="#d8cfc0" stroke-width="2"/>`;
    g += `<path d="M0,264 H300" stroke="#d8cfc0" stroke-width="2"/>`;
    if (o.shelf !== false) g += h.shelf(o.sx ?? 20, o.sy ?? 70);
    if (o.night) g += h.dim(.15);
    return g;
  };
  // small bathroom shelf with bottles (backdrop prop)
  h.shelf = (x, y) => k.R(x, y, 64, 6, P.woodL, 2) + k.R(x + 6, y - 26, 12, 26, P.teal, 3) + k.R(x + 9, y - 32, 6, 7, P.grayD, 2) + k.R(x + 24, y - 20, 14, 20, P.rose, 4) + k.R(x + 44, y - 30, 12, 30, P.gold, 3) + k.R(x + 47, y - 36, 6, 7, P.white, 2);
  h.office = () => k.bg.room({ wall: P.wall3, wx: 216 }) + k.frame(30, 40, 50, 38, P.wallBlue);

  // ---------- time ----------
  h.hands = (x, y, r, hr, mn = 0, c = P.dark) => {
    const a = rad(((hr % 12) + mn / 60) * 30), b = rad(mn * 6);
    return k.line(`M${x},${y} L${x + Math.sin(a) * r * .5},${y - Math.cos(a) * r * .5}`, c, Math.max(2.4, r * .13)) + k.line(`M${x},${y} L${x + Math.sin(b) * r * .8},${y - Math.cos(b) * r * .8}`, c, Math.max(1.8, r * .08));
  };
  h.ticks = (x, y, r, c = P.dark) => k.D([...Array(12)].map((_, i) => { const a = i * Math.PI / 6, big = i % 3 === 0; return `<circle cx="${x + Math.sin(a) * r * .8}" cy="${y - Math.cos(a) * r * .8}" r="${big ? r * .08 : r * .05}" fill="${c}"/>`; }).join(""));
  // wall clock set to a time
  h.clk = (x, y, r, hr, mn = 0, rim = P.dark) => k.C(x, y, r + 4, rim) + k.C(x, y, r, P.paper) + h.ticks(x, y, r) + h.hands(x, y, r, hr, mn) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .08}" fill="${P.red2}"/>`);
  // alarm clock standing on y, optionally ringing
  h.alarm = (x, y, s = 1, c = P.red2, hr = 7, mn = 0, ring = false) => {
    let g = k.L(`M${x - 14 * s},${y - 12 * s} l${-8 * s},${12 * s}`, P.dark, 4 * s) + k.L(`M${x + 14 * s},${y - 12 * s} l${8 * s},${12 * s}`, P.dark, 4 * s);
    g += k.C(x - 17 * s, y - 58 * s, 9 * s, c) + k.C(x + 17 * s, y - 58 * s, 9 * s, c) + k.R(x - 2 * s, y - 66 * s, 4 * s, 10 * s, P.dark, 2);
    g += k.C(x, y - 34 * s, 27 * s, c) + k.C(x, y - 34 * s, 20 * s, P.paper) + h.ticks(x, y - 34 * s, 20 * s) + h.hands(x, y - 34 * s, 20 * s, hr, mn);
    if (ring) g += k.line(`M${x - 34 * s},${y - 70 * s} q${-8 * s},${10 * s} 0,${20 * s} M${x - 44 * s},${y - 76 * s} q${-10 * s},${16 * s} 0,${32 * s} M${x + 34 * s},${y - 70 * s} q${8 * s},${10 * s} 0,${20 * s} M${x + 44 * s},${y - 76 * s} q${10 * s},${16 * s} 0,${32 * s}`, P.ink, 2.6);
    return g;
  };
  h.nightstand = (x, y = FLOOR, w = 52, hh = 58) => k.R(x - w / 2, y - hh, w, hh, P.woodL, 4) + k.R(x - w / 2 - 3, y - hh - 6, w + 6, 8, P.wood, 3) + k.line(`M${x - w / 2 + 6},${y - hh / 2} h${w - 12}`, P.wood, 2) + k.C(x, y - hh * .72, 3, P.gold) + k.C(x, y - hh * .25, 3, P.gold);
  h.calendar = (x, y, w = 96, ticks = 7, cols = 7) => {
    const hh = w * .62, cw = (w - 8) / cols, rows = 2, ch = (hh - 22) / rows;
    let g = k.R(x, y, w, hh, P.white, 4) + k.R(x, y, w, 16, P.red2, 4) + k.C(x + w * .25, y, 3.5, P.dark) + k.C(x + w * .75, y, 3.5, P.dark);
    let d = "";
    for (let r = 0; r <= rows; r++) d += `<path d="M${x + 4},${y + 18 + r * ch} h${w - 8}" stroke="${P.grayL}" stroke-width="1.4"/>`;
    for (let c = 0; c <= cols; c++) d += `<path d="M${x + 4 + c * cw},${y + 18} v${rows * ch}" stroke="${P.grayL}" stroke-width="1.4"/>`;
    g += k.D(d);
    for (let i = 0; i < ticks; i++) { const cx = x + 4 + (i % cols) * cw + cw / 2, cy = y + 18 + Math.floor(i / cols) * ch + ch / 2; g += k.line(`M${cx - cw * .28},${cy} l${cw * .2},${ch * .26} l${cw * .36},${-ch * .5}`, P.leafD, 2.4); }
    return g;
  };

  // ---------- beds ----------
  // back + front pieces so a person can be drawn between them
  h.bedBack = (x, y = FLOOR, w = 170, wood = P.wood) => k.R(x - 8, y - 124, 16, 124, wood, 4) + k.R(x - 12, y - 128, 24, 10, wood, 4) + k.R(x, y - 70, w, 24, P.white, 8) + k.E(x + 34, y - 78, 28, 12, P.paper);
  h.bedFront = (x, y = FLOOR, w = 170, wood = P.wood) => k.R(x, y - 52, w, 32, P.woodL, 6) + k.R(x + 4, y - 22, 10, 22, wood, 2) + k.R(x + w - 14, y - 22, 10, 22, wood, 2) + k.R(x + w - 6, y - 88, 14, 88, wood, 4);
  // a person lying in bed: head on the pillow, blanket beside the chin
  h.lieBed = (x, y = FLOOR, w = 170, c = P.purple, head = {}, o = {}) => {
    let g = h.bedBack(x, y, w);
    g += k.head({ x: x + 38, y: y - 92, r: 19, ...head });
    g += k.R(x + 60, y - 92, w - 60, 44, c, 14) + k.R(x + 60, y - 92, 22, 44, P.paper, 10);
    if (o.arm) g += k.L(`M${x + 70},${y - 84} q-14,6 -22,-2`, c, 9) + k.C(x + 48, y - 86, 5.5, head.skin || P.skin[0]);
    return g + h.bedFront(x, y, w);
  };
  // a person sitting up in bed. p: k.person options (x set from bed)
  h.sitBed = (x, y = FLOOR, w = 170, c = P.purple, p = {}, extra = "") => {
    let g = h.bedBack(x, y, w);
    g += k.person({ x: x + 44, y: y - 26, s: .95, ...p });
    g += k.R(x + 16, y - 86, w - 18, 42, c, 14) + extra;
    return g + h.bedFront(x, y, w);
  };
  h.zz = (x, y, s = 1, c = P.navy) => k.line(`M${x},${y} h${8 * s} l${-8 * s},${8 * s} h${8 * s} M${x + 14 * s},${y - 16 * s} h${10 * s} l${-10 * s},${10 * s} h${10 * s} M${x + 30 * s},${y - 36 * s} h${12 * s} l${-12 * s},${12 * s} h${12 * s}`, c, 2.6 * s);
  h.crib = (x, y = FLOOR, w = 130) => {
    let g = k.R(x, y - 36, w, 10, P.woodL, 4) + k.R(x, y - 96, w, 9, P.woodL, 4);
    for (let i = 0; i <= 7; i++) g += k.R(x + 6 + i * (w - 18) / 7, y - 90, 6, 56, P.woodLL, 2);
    return g + k.R(x - 6, y - 110, 10, 110, P.wood, 3) + k.R(x + w - 4, y - 110, 10, 110, P.wood, 3);
  };

  // ---------- bathroom ----------
  // d lowers the basin (a shorter sink) so the person behind it stays visible
  h.sink = (x, y = FLOOR, water = false, d = 0) => {
    const t = y - 110 + d;
    let g = k.R(x - 12, t + 30, 24, y - t - 30, P.white, 6) + k.P(`M${x - 46},${t + 6} h92 q-4,32 -46,32 q-42,0 -46,-32Z`, P.white) + k.R(x - 50, t, 100, 9, P.white, 4);
    g += k.L(`M${x + 6},${t} V${t - 18} q0,-6 -8,-6 h-12 v7`, P.grayD, 6) + k.C(x + 22, t - 6, 5, P.grayD);
    if (water) g += k.D(`<path d="M${x - 14},${t - 14} V${t + 6}" stroke="${P.blue2}" stroke-width="5" stroke-linecap="round"/>`);
    return g + k.line(`M${x - 38},${t + 9} q38,22 76,0`, P.grayL, 2);
  };
  h.mirror = (x, y, w = 70, hh = 84, inner = "") => k.R(x, y, w, hh, P.woodLL, 10) + k.R(x + 6, y + 6, w - 12, hh - 12, P.blueL, 8) + inner + k.line(`M${x + 14},${y + 22} l12,-10 M${x + 14},${y + 36} l22,-20`, "#ffffffcc", 3);
  h.toothbrush = (x, y, ang = 0, c = P.teal, s = 1) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 2.6 * s, y - 36 * s, 5.2 * s, 38 * s, c, 2.5) + k.R(x - 3.2 * s, y - 50 * s, 6.4 * s, 15 * s, c, 3) + k.R(x + 2 * s, y - 49 * s, 5 * s, 11 * s, P.white, 1.5));
  h.brushCup = (x, y, cols = [P.green, P.red2, P.blue2], cup = P.gold) => cols.map((c, i) => h.toothbrush(x - 10 + i * 10, y - 10, -14 + i * 14, c, 1)).join("") + k.P(`M${x - 18},${y - 34} h36 l-4,34 h-28Z`, cup);
  h.towel = (x, y, w = 40, hh = 64, c = P.red, rail = true) => (rail ? k.L(`M${x - 8},${y} h${w + 16}`, P.grayD, 5) : "") + k.R(x, y - 2, w, hh, c, 4) + k.line(`M${x + 4},${y + hh - 14} h${w - 8} M${x + 4},${y + hh - 8} h${w - 8}`, "#ffffffaa", 2.4);
  h.soap = (x, y, c = P.rose, bub = true) => k.E(x, y - 8, 18, 9, c) + k.D(`<ellipse cx="${x - 5}" cy="${y - 11}" rx="7" ry="2.5" fill="#fff" opacity=".6"/>`) + (bub ? h.bubbles([[x - 10, y - 24, 6], [x + 6, y - 30, 4.5], [x + 16, y - 20, 3.5]]) : "");
  h.bubbles = (list) => list.map(([x, y, r]) => k.C(x, y, r, "#ffffff") + k.D(`<circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .25}" fill="${P.blueL}"/>`)).join("");
  h.showerHead = (x, y = 56) => k.R(x + 38, 0, 8, y + 4, P.grayD, 2) + k.L(`M${x + 42},${y + 2} Q${x + 42},${y - 10} ${x + 16},${y - 2}`, P.grayD, 7) + k.P(`M${x - 6},${y - 4} h30 l8,16 h-46Z`, P.grayL);
  h.water = (x, y0 = 76, y1 = 226, n = 6, spread = 1.4) => k.D([...Array(n)].map((_, i) => { const dx = (i - (n - 1) / 2) * 8; return `<path d="M${x + 10 + dx},${y0} L${x + 10 + dx * spread * 3.2},${y1}" stroke="${P.blue2}" stroke-width="3" stroke-dasharray="10 9" opacity=".75" stroke-linecap="round"/>`; }).join(""));
  h.curtain = (x, y0 = 20, y1 = 226, c = P.teal) => k.L(`M${x - 4},${y0} h${70}`, P.grayD, 5) + k.P(`M${x},${y0} h${56} v${y1 - y0} q-7,-8 -14,0 q-7,-8 -14,0 q-7,-8 -14,0 q-7,-8 -14,0Z`, c) + k.line(`M${x + 14},${y0 + 6} v${y1 - y0 - 16} M${x + 28},${y0 + 6} v${y1 - y0 - 16} M${x + 42},${y0 + 6} v${y1 - y0 - 16}`, "#0002", 2);
  h.tray = (x, w = 130) => k.R(x, 226, w, 12, P.white, 4);
  h.drops = (list, c = P.blue2) => k.D(list.map(([x, y, s = 1]) => `<path d="M${x},${y} q${-5 * s},${9 * s} 0,${12 * s} q${5 * s},${-3 * s} 0,${-12 * s}Z" fill="${c}"/>`).join(""));
  h.comb = (x, y, ang = 0, c = P.purple) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 22, y - 8, 44, 9, c, 3) + k.R(x - 20, y, 40, 9, c, 1) + k.D([...Array(9)].map((_, i) => `<path d="M${x - 16 + i * 4},${y + 2} v8" stroke="${P.paper}" stroke-width="1.6"/>`).join("")));
  h.razor = (x, y, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 3, y - 4, 6, 38, P.blue2, 3) + k.R(x - 12, y - 10, 24, 8, P.grayD, 2) + k.R(x - 11, y - 12, 22, 3, P.white, 1));
  h.shaver = (x, y, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 10, y - 6, 20, 42, P.dark, 8) + k.R(x - 12, y - 12, 24, 10, P.grayL, 4) + k.D(`<path d="M${x - 8},${y - 7} h16" stroke="${P.grayD}" stroke-width="1.5"/><circle cx="${x}" cy="${y + 14}" r="3" fill="${P.teal}"/>`)) + k.line(`M${x - 22},${y - 14} l-6,-4 M${x - 22},${y - 4} l-8,0 M${x + 22},${y - 14} l6,-4`, P.ink, 2);
  h.foam = (x, y, w = 30) => k.E(x, y, w / 2, 9, "#ffffff") + k.C(x - w * .32, y + 2, 6, "#ffffff") + k.C(x + w * .32, y + 2, 6, "#ffffff");
  h.hairdryer = (x, y, ang = 0, c = P.pink) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 8, y, 16, 34, c, 5) + k.R(x - 24, y - 16, 44, 26, c, 12) + k.R(x + 18, y - 12, 14, 18, P.dark, 4)) + "";
  h.air = (x, y) => k.line(`M${x},${y} q10,-4 20,0 t20,0 M${x},${y + 10} q10,-4 20,0 t20,0 M${x + 4},${y - 10} q10,-4 20,0`, P.grayD, 2);
  h.bathtub = (x, y = FLOOR, w = 170) => k.R(x, y - 70, w, 62, P.white, 18) + k.R(x - 4, y - 76, w + 8, 12, P.white, 6) + k.R(x + 16, y - 10, 14, 10, P.gold, 3) + k.R(x + w - 30, y - 10, 14, 10, P.gold, 3);

  // ---------- home things ----------
  h.wardrobe = (x, y = FLOOR, w = 96, hh = 170) => {
    let g = k.R(x, y - hh, w, hh, P.wood, 4) + k.R(x + 6, y - hh + 6, w - 12, hh - 12, "#4a3a33", 3) + k.L(`M${x + 8},${y - hh + 24} h${w - 16}`, P.grayD, 3);
    g += h.shirt(x + 24, y - hh + 82, P.blue2, .7) + h.shirt(x + 50, y - hh + 82, P.gold, .7) + h.shirt(x + 74, y - hh + 82, P.red, .7);
    g += k.P(`M${x},${y - hh} l-24,10 v${hh - 20} l24,10Z`, P.woodL) + k.P(`M${x + w},${y - hh} l24,10 v${hh - 20} l-24,10Z`, P.woodL);
    return g;
  };
  h.shirt = (x, y, c = P.blue2, s = 1) => k.P(`M${x - 14 * s},${y} v${-40 * s} l${-10 * s},${8 * s} l${-9 * s},${-14 * s} l${20 * s},${-14 * s} h${26 * s} l${20 * s},${14 * s} l${-9 * s},${14 * s} l${-10 * s},${-8 * s} v${40 * s}Z`, c) + k.line(`M${x - 6 * s},${y - 60 * s} q${6 * s},${7 * s} ${12 * s},0`, "#0003", 2);
  h.pants = (x, y, c = P.blue, s = 1) => k.P(`M${x - 18 * s},${y - 60 * s} h${36 * s} l${3 * s},${60 * s} h${-16 * s} l${-5 * s},${-40 * s} l${-5 * s},${40 * s} h${-16 * s}Z`, c);
  h.table = (x, y, w, c = P.woodL) => k.table(x, y, w, FLOOR - y - 20, c);
  h.plate = (x, y, w = 56) => k.E(x, y, w / 2, w / 8, P.white) + k.D(`<ellipse cx="${x}" cy="${y - 1}" rx="${w / 2 - 7}" ry="${w / 8 - 3}" fill="none" stroke="#e3ddd2" stroke-width="2"/>`);
  h.mug = (x, y, c = P.red, steam = true, s = 1) => k.L(`M${x + 12 * s},${y - 20 * s} q${11 * s},0 ${9 * s},${9 * s} q${-2 * s},${8 * s} ${-11 * s},${6 * s}`, c, 4.5 * s) + k.P(`M${x - 14 * s},${y - 26 * s} h${28 * s} v${16 * s} q0,${10 * s} ${-10 * s},${10 * s} h${-8 * s} q${-10 * s},0 ${-10 * s},${-10 * s}Z`, c) + k.D(`<ellipse cx="${x}" cy="${y - 25 * s}" rx="${12 * s}" ry="${2.6 * s}" fill="#6e4a30"/>`) + (steam ? k.line(`M${x - 5 * s},${y - 32 * s} q${-5 * s},${-6 * s} 0,${-12 * s} q${5 * s},${-6 * s} 0,${-12 * s} M${x + 6 * s},${y - 32 * s} q${-5 * s},${-6 * s} 0,${-12 * s} q${5 * s},${-6 * s} 0,${-12 * s}`, "#ffffffcc", 2.6) : "");
  h.glass = (x, y, s = 1) => k.food.water(x, y, s);
  h.bowl = (x, y, c = P.blue2, fill = P.cream, s = 1, bits = null) => k.E(x, y - 22 * s, 30 * s, 6 * s, fill) + (bits ? k.D(bits.map(([dx, dy]) => `<circle cx="${x + dx * s}" cy="${y - 23 * s + dy * s}" r="${3 * s}" fill="${P.gold}"/>`).join("")) : "") + k.P(`M${x - 32 * s},${y - 22 * s} h${64 * s} q0,${22 * s} ${-32 * s},${22 * s} q${-32 * s},0 ${-32 * s},${-22 * s}Z`, c);
  h.spoon = (x, y, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 2, y - 30, 4, 30, P.grayL, 2) + k.E(x, y - 34, 6, 8, P.grayL));
  h.milk = (x, y, s = 1) => k.R(x - 16 * s, y - 50 * s, 32 * s, 50 * s, P.white, 3) + k.P(`M${x - 16 * s},${y - 50 * s} l${8 * s},${-14 * s} h${16 * s} l${8 * s},${14 * s}Z`, P.blue2) + k.R(x - 12 * s, y - 34 * s, 24 * s, 18 * s, P.blueL, 3) + k.D(`<path d="M${x - 8 * s},${y - 22 * s} q${8 * s},${-10 * s} ${16 * s},0" stroke="${P.blue}" stroke-width="${2 * s}" fill="none"/>`);
  h.cereal = (x, y, s = 1) => k.R(x - 20 * s, y - 64 * s, 40 * s, 64 * s, P.orange, 3) + k.C(x, y - 30 * s, 12 * s, P.gold) + k.D(`<circle cx="${x - 4 * s}" cy="${y - 33 * s}" r="${3 * s}" fill="${P.brownD}"/><circle cx="${x + 5 * s}" cy="${y - 27 * s}" r="${3 * s}" fill="${P.brownD}"/><rect x="${x - 14 * s}" y="${y - 56 * s}" width="${28 * s}" height="${8 * s}" fill="${P.red2}"/>`);
  h.pot = (x, y, c = P.red2, steam = true) => k.R(x - 46, y - 32, 12, 7, c, 3) + k.R(x + 34, y - 32, 12, 7, c, 3) + k.R(x - 36, y - 44, 72, 44, c, 8) + k.E(x, y - 46, 38, 7, P.redD) + k.C(x, y - 54, 5, P.dark) + (steam ? k.line(`M${x - 16},${y - 62} q-6,-8 0,-16 q6,-8 0,-16 M${x},${y - 64} q-6,-8 0,-16 q6,-8 0,-16 M${x + 16},${y - 62} q-6,-8 0,-16 q6,-8 0,-16`, "#ffffffdd", 3) : "");
  h.counter = (x, w, top = 160) => k.R(x, top, w, FLOOR - top, P.woodLL, 3) + k.R(x - 4, top - 8, w + 8, 10, P.grayL, 3) + k.line(`M${x + w / 2},${top + 10} V${FLOOR - 6}`, P.wood, 2) + k.C(x + w / 2 - 8, top + 34, 2.5, P.wood) + k.C(x + w / 2 + 8, top + 34, 2.5, P.wood);
  h.stove = (x, top = 160) => k.E(x, top - 8, 26, 5, P.dark);
  h.fridge = (x, y = FLOOR, open = false, items = "") => {
    let g = k.R(x, y - 176, 92, 176, P.white, 8);
    if (!open) return g + k.line(`M${x + 4},${y - 112} h84`, P.grayL, 2) + k.R(x + 76, y - 160, 6, 30, P.grayL, 3) + k.R(x + 76, y - 98, 6, 40, P.grayL, 3);
    g += k.R(x + 6, y - 170, 80, 164, "#eef4f6", 5);
    g += [y - 120, y - 76, y - 36].map((sy) => k.R(x + 8, sy, 76, 4, P.grayL, 1)).join("");
    g += items + k.P(`M${x + 92},${y - 176} l34,12 v152 l-34,12Z`, P.white) + k.R(x + 98, y - 120, 22, 4, P.grayL, 1) + k.R(x + 98, y - 70, 22, 4, P.grayL, 1);
    return g;
  };
  h.cake = (x, y, c = P.rose) => h.plate(x, y, 104) + k.R(x - 40, y - 40, 80, 38, P.tan, 8) + k.P(`M${x - 42},${y - 48} h84 v12 q-7,8 -14,0 q-7,8 -14,0 q-7,8 -14,0 q-7,8 -14,0 q-7,8 -14,0 q-7,8 -14,0Z`, c) + k.R(x - 26, y - 70, 52, 24, P.tan, 6) + k.P(`M${x - 28},${y - 76} h56 v9 q-7,7 -14,0 q-7,7 -14,0 q-7,7 -14,0 q-7,7 -14,0Z`, c) + k.C(x - 12, y - 82, 6, P.red2) + k.C(x + 10, y - 82, 6, P.red2);
  h.gift = (x, y, w = 46, c = P.red2) => k.R(x - w / 2, y - w * .8, w, w * .8, c, 3) + k.R(x - w / 2 - 4, y - w * .8 - 12, w + 8, 14, c, 3) + k.R(x - 5, y - w * .8 - 12, 10, w * .8 + 12, P.gold, 1) + k.E(x - 10, y - w * .8 - 18, 10, 6, P.gold, -20) + k.E(x + 10, y - w * .8 - 18, 10, 6, P.gold, 20);
  h.fishbowl = (x, y, r = 34) => k.R(x - 22, y - 8, 44, 8, P.wood, 3) + k.P(`M${x - r * .6},${y - r * 1.9} A${r},${r} 0 1 0 ${x + r * .6},${y - r * 1.9}Z`, P.blueL) + k.fish(x + 2, y - r * .95, .55, P.orange) + k.line(`M${x - r * .8},${y - r * 1.55} h${r * 1.6}`, "#ffffffaa", 2) + k.D(`<circle cx="${x + 14}" cy="${y - r * 1.4}" r="2.5" fill="#fff" opacity=".8"/><circle cx="${x + 18}" cy="${y - r * 1.6}" r="1.8" fill="#fff" opacity=".8"/>`);
  h.guitar = (x, y, ang = 0) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 4, y - 112, 8, 72, P.brownD, 2) + k.R(x - 7, y - 128, 14, 18, P.brownD, 3) + k.C(x, y - 30, 26, P.orange) + k.C(x, y - 60, 19, P.orange) + k.C(x, y - 44, 7, P.ink) + k.R(x - 10, y - 20, 20, 5, P.brownD, 2) + k.D(`<path d="M${x - 2},${y - 120} V${y - 20} M${x + 2},${y - 120} V${y - 20}" stroke="${P.paper}" stroke-width=".9"/>`));
  h.wateringCan = (x, y, c = P.teal, pour = true) => k.L(`M${x + 18},${y - 14} L${x + 48},${y - 42}`, c, 7) + k.E(x + 50, y - 45, 6, 9, c, -40) + k.L(`M${x - 16},${y - 34} q18,-26 36,0`, c, 5) + k.R(x - 24, y - 36, 44, 36, c, 6) + (pour ? h.drops([[x + 58, y - 34], [x + 64, y - 20], [x + 56, y - 10], [x + 66, y - 2]]) : "");
  h.potPlant = (x, y, droop = false, s = 1) => droop
    ? k.P(`M${x - 18 * s},${y - 36 * s} h${36 * s} l${-5 * s},${36 * s} h${-26 * s}Z`, P.red) + k.L(`M${x},${y - 36 * s} q${2 * s},${-30 * s} ${-4 * s},${-40 * s}`, P.leafD, 4 * s) + k.E(x - 18 * s, y - 62 * s, 6 * s, 15 * s, P.tan, 40) + k.E(x + 12 * s, y - 60 * s, 6 * s, 15 * s, P.tan, -40) + k.E(x - 12 * s, y - 70 * s, 6 * s, 13 * s, P.yellow, 70)
    : k.plant(x, y, s);
  h.laptop = (x, y, s = 1) => k.P(`M${x - 34 * s},${y} h${68 * s} l${-6 * s},${-6 * s} h${-56 * s}Z`, P.grayD) + k.P(`M${x - 28 * s},${y - 6 * s} l${4 * s},${-44 * s} h${48 * s} l${4 * s},${44 * s}Z`, P.gray) + k.D(`<path d="M${x - 22 * s},${y - 10 * s} l${3.5 * s},${-36 * s} h${37 * s} l${3.5 * s},${36 * s}Z" fill="${P.blueL}"/><rect x="${x - 14 * s}" y="${y - 38 * s}" width="${20 * s}" height="${5 * s}" fill="${P.blue}"/><rect x="${x - 14 * s}" y="${y - 28 * s}" width="${28 * s}" height="${4 * s}" fill="#fff"/><rect x="${x - 14 * s}" y="${y - 20 * s}" width="${22 * s}" height="${4 * s}" fill="#fff"/>`);
  h.monitor = (x, y, w = 84) => k.R(x - 6, y - 26, 12, 26, P.dark, 2) + k.E(x, y, 26, 5, P.dark) + k.R(x - w / 2, y - 26 - w * .64, w, w * .64, P.dark, 5) + k.R(x - w / 2 + 5, y - 21 - w * .64, w - 10, w * .64 - 10, P.blueL, 2) + k.D(`<rect x="${x - w / 2 + 12}" y="${y - 12 - w * .64}" width="${w * .4}" height="7" fill="${P.blue}"/><rect x="${x - w / 2 + 12}" y="${y - w * .64}" width="${w * .6}" height="5" fill="#fff"/><rect x="${x - w / 2 + 12}" y="${y + 10 - w * .64}" width="${w * .5}" height="5" fill="#fff"/><rect x="${x + w * .12}" y="${y - 12 - w * .64}" width="${w * .26}" height="${w * .3}" fill="${P.gold}"/>`);
  h.keyboard = (x, y, w = 60) => k.R(x - w / 2, y - 6, w, 7, P.grayL, 2);
  h.newspaper = (x, y, w = 66, hh = 46) => k.R(x - w / 2, y - hh, w, hh, P.cream, 2) + k.D(`<path d="M${x},${y - hh} V${y}" stroke="${P.grayL}" stroke-width="1.5"/><rect x="${x - w / 2 + 5}" y="${y - hh + 5}" width="${w / 2 - 10}" height="8" fill="${P.ink}"/><rect x="${x + 5}" y="${y - hh + 5}" width="${w / 2 - 10}" height="14" fill="${P.gray}"/>` + [0, 1, 2, 3].map((i) => `<path d="M${x - w / 2 + 5},${y - hh + 19 + i * 6} h${w / 2 - 10} M${x + 5},${y - hh + 25 + i * 5} h${w / 2 - 10}" stroke="${P.grayD}" stroke-width="1.5"/>`).join(""));
  h.openBook = (x, y, w = 60, c = P.blue) => k.P(`M${x - w / 2 - 4},${y} v${-w * .62} h${w + 8} v${w * .62}Z`, c) + k.P(`M${x - w / 2},${y - 3} v${-w * .6} q${w * .25},-6 ${w / 2},0 q${w * .25},-6 ${w / 2},0 v${w * .6} q${-w * .25},-6 ${-w / 2},0 q${-w * .25},-6 ${-w / 2},0Z`, P.white) + k.D([0, 1, 2, 3].map((i) => `<path d="M${x - w / 2 + 5},${y - w * .5 + i * 7} h${w / 2 - 10} M${x + 5},${y - w * .5 + i * 7} h${w / 2 - 10}" stroke="${P.grayL}" stroke-width="1.6"/>`).join(""));
  h.letter = (x, y, w = 70, hh = 50) => k.R(x - w / 2, y - hh, w, hh, P.white, 2) + k.D([0, 1, 2, 3, 4].map((i) => `<path d="M${x - w / 2 + 7},${y - hh + 10 + i * 8} q${(w - 14) / 4},-3 ${(w - 14) / 2},0 t${(w - 14) / 2 * (i === 4 ? .5 : 1)},0" stroke="${P.blue}" stroke-width="1.6" fill="none"/>`).join(""));
  h.pen = (x, y, ang = 30, c = P.blue) => k.g(`rotate(${ang} ${x} ${y})`, k.R(x - 3, y - 40, 6, 36, c, 2) + k.P(`M${x - 3},${y - 4} h6 l-3,8Z`, P.ink));
  h.envelope = (x, y, w = 50) => k.R(x - w / 2, y - w * .62, w, w * .62, P.cream, 2) + k.line(`M${x - w / 2},${y - w * .62} L${x},${y - w * .28} L${x + w / 2},${y - w * .62}`, P.tan, 2);
  h.lampOn = (x, y, c = P.gold) => k.D(`<path d="M${x - 28},${y - 110} L${x - 70},${y} H${x + 70} L${x + 28},${y - 110}Z" fill="#fff3b0" opacity=".35"/>`) + k.lamp(x, y, c);
  h.tableLamp = (x, y, on = true) => (on ? k.D(`<circle cx="${x}" cy="${y - 40}" r="40" fill="#fff3b0" opacity=".45"/>`) : "") + k.R(x - 3, y - 34, 6, 30, P.dark, 2) + k.E(x, y - 3, 14, 4, P.dark) + k.P(`M${x - 20},${y - 30} h40 l-8,-26 h-24Z`, on ? P.gold : P.tan);
  h.radio = (x, y, c = P.red) => k.L(`M${x + 20},${y - 44} l18,-30`, P.grayD, 3) + k.R(x - 38, y - 46, 76, 46, c, 9) + k.C(x - 15, y - 23, 14, P.dark) + k.D([...Array(5)].map((_, i) => `<path d="M${x - 25},${y - 31 + i * 4} h20" stroke="${P.grayD}" stroke-width="1.4"/>`).join("")) + k.R(x + 6, y - 38, 24, 12, P.paper, 2) + k.C(x + 12, y - 14, 5, P.dark) + k.C(x + 26, y - 14, 5, P.dark);
  h.note = (x, y, s = 1, c = P.navy) => k.E(x, y, 6 * s, 4.6 * s, c, -20) + k.L(`M${x + 5 * s},${y - 1 * s} v${-22 * s} q${6 * s},${4 * s} ${10 * s},${10 * s}`, c, 2.6 * s);
  h.notes = (list, c = P.navy) => list.map(([x, y, s = 1]) => h.note(x, y, s, c)).join("");
  h.headphones = (x, hy, r, c = P.dark, cup = P.red2) => k.L(`M${x - r * 1.02},${hy} A${r * 1.08},${r * 1.15} 0 0 1 ${x + r * 1.02},${hy}`, c, Math.max(3, r * .18)) + k.E(x - r * 1.0, hy + r * .12, r * .26, r * .4, cup) + k.E(x + r * 1.0, hy + r * .12, r * .26, r * .4, cup);
  h.bubble = (x, y, w, hh, tailX, tailY) => k.E(x, y, w / 2, hh / 2, P.white) + k.C((x + tailX) / 2 + (tailX - x) * .1, (y + hh / 2 + tailY) / 2, 7, P.white) + k.C(tailX, tailY, 4.5, P.white);
  h.iceCream = (x, y, s = 1) => k.P(`M${x - 16 * s},${y - 40 * s} h${32 * s} l${-16 * s},${44 * s}Z`, P.tan) + k.D(`<path d="M${x - 10 * s},${y - 34 * s} l${16 * s},${20 * s} M${x + 10 * s},${y - 34 * s} l${-16 * s},${20 * s}" stroke="${P.brown}" stroke-width="${1.6 * s}"/>`) + k.C(x, y - 48 * s, 17 * s, P.rose) + k.C(x - 4 * s, y - 70 * s, 14 * s, P.cream) + k.C(x + 4 * s, y - 86 * s, 5 * s, P.red2);
  h.iceCart = (x, y) => k.R(x - 50, y - 70, 100, 56, P.blueL, 8) + k.R(x - 54, y - 76, 108, 10, P.white, 4) + k.L(`M${x - 44},${y - 76} V${y - 140} M${x + 44},${y - 76} V${y - 140}`, P.grayD, 4) + k.P(`M${x - 64},${y - 140} Q${x},${y - 176} ${x + 64},${y - 140}Z`, P.red2) + k.D(`<path d="M${x - 40},${y - 150} l10,-12 M${x - 10},${y - 156} l4,-14 M${x + 20},${y - 154} l-2,-14" stroke="#fff" stroke-width="5" opacity=".7"/>`) + k.C(x - 34, y - 12, 12, P.dark) + k.C(x + 34, y - 12, 12, P.dark) + h.iceCream(x - 22, y - 84, .55) + h.iceCream(x + 10, y - 84, .55) + h.iceCream(x + 34, y - 84, .5);
  h.ballFoot = (x, y, r = 14) => k.C(x, y, r, P.white) + k.D(`<path d="M${x},${y - r * .35} l${r * .33},${r * .24} l${-r * .13},${r * .4} h${-r * .4} l${-r * .13},${-r * .4}Z" fill="${P.ink}"/><path d="M${x},${y - r * .35} V${y - r} M${x + r * .33},${y - r * .11} l${r * .6},${-r * .2} M${x - r * .33},${y - r * .11} l${-r * .6},${-r * .2} M${x + r * .2},${y + r * .29} l${r * .36},${r * .5} M${x - r * .2},${y + r * .29} l${-r * .36},${r * .5}" stroke="${P.ink}" stroke-width="1.6"/>`);
  h.goal = (x, y = 226, w = 70, hh = 54) => k.L(`M${x},${y} V${y - hh} H${x + w} V${y}`, P.white, 5) + k.D([...Array(6)].map((_, i) => `<path d="M${x + i * w / 6},${y - hh} V${y}" stroke="#fff" stroke-width="1" opacity=".7"/>`).join("") + [1, 2, 3].map((i) => `<path d="M${x},${y - hh + i * hh / 4} H${x + w}" stroke="#fff" stroke-width="1" opacity=".7"/>`).join(""));
  h.yarn = (x, y, r = 14, c = P.red2) => k.C(x, y, r, c) + k.line(`M${x - r * .8},${y - r * .3} q${r * .8},${-r * .5} ${r * 1.6},0 M${x - r * .9},${y + r * .2} q${r * .9},${-r * .5} ${r * 1.8},0 M${x - r * .5},${y + r * .65} q${r * .5},${-r * .4} ${r},0`, "#fff8", 1.6);
  h.suitcase = (x, y, c = P.blue2) => k.R(x - 64, y - 104, 128, 66, P.blue, 8) + k.R(x - 58, y - 98, 116, 54, P.blueL, 5) + k.R(x - 64, y - 42, 128, 42, c, 8) + k.R(x - 58, y - 54, 46, 18, P.red, 4) + k.R(x - 8, y - 56, 40, 20, P.gold, 4) + k.R(x + 34, y - 52, 22, 16, P.paper, 4);
  h.bus = (x, y = FLOOR, c = P.gold, faces = [], o = {}) => {
    let g = k.R(x - 112, y - 104, 224, 88, c, 14) + k.R(x - 112, y - 44, 224, 8, P.orange, 1);
    for (let i = 0; i < 4; i++) g += k.R(x - 102 + i * 44, y - 94, 36, 34, P.blueL, 5);
    g += k.R(x + 78, y - 94, 26, 70, o.door || P.blueL, 4) + k.D(`<path d="M${x + 91},${y - 92} V${y - 26}" stroke="${P.grayD}" stroke-width="2"/>`);
    faces.forEach((f, i) => { if (f) g += k.head({ x: x - 84 + i * 44, y: y - 74, r: 11, ...f }); });
    g += k.C(x - 72, y - 16, 17, P.dark) + k.C(x + 62, y - 16, 17, P.dark) + k.D(`<circle cx="${x - 72}" cy="${y - 16}" r="6" fill="${P.grayL}"/><circle cx="${x + 62}" cy="${y - 16}" r="6" fill="${P.grayL}"/>`);
    g += k.R(x + 104, y - 40, 10, 12, P.paper, 3);
    return g;
  };
  h.busStop = (x, y = FLOOR) => k.R(x - 3, y - 120, 6, 120, P.grayD, 2) + k.C(x, y - 128, 16, P.blue) + k.D(`<rect x="${x - 9}" y="${y - 134}" width="18" height="12" rx="2" fill="#fff"/><rect x="${x - 6}" y="${y - 131}" width="12" height="4" fill="${P.blue}"/>`);
  h.bike = (x, y = FLOOR, c = P.red2, s = 1) => {
    const ring = (cx, cy, r) => k.L(`M${cx - r},${cy} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0`, P.dark, 5 * s);
    const R = [x - 36 * s, y - 24 * s], F = [x + 38 * s, y - 24 * s], B = [x - 2 * s, y - 24 * s], S = [x - 12 * s, y - 62 * s], T = [x + 26 * s, y - 62 * s];
    return ring(...R, 22 * s) + ring(...F, 22 * s) + k.L(`M${R} L${B} L${S} Z M${S} L${T} L${B} M${T} L${F}`, c, 5 * s) + k.R(S[0] - 12 * s, S[1] - 7 * s, 22 * s, 7 * s, P.dark, 3) + k.L(`M${T[0]},${T[1]} l${-4 * s},${-12 * s} h${14 * s}`, P.dark, 4 * s) + k.D(`<circle cx="${R[0]}" cy="${R[1]}" r="${3 * s}" fill="${P.grayD}"/><circle cx="${F[0]}" cy="${F[1]}" r="${3 * s}" fill="${P.grayD}"/>`);
  };
  h.house = (x, y = FLOOR, w = 120, hh = 96, c = P.yellow, door = true) => k.R(x, y - hh, w, hh, c, 3) + k.P(`M${x - 12},${y - hh + 2} L${x + w / 2},${y - hh - 54} L${x + w + 12},${y - hh + 2}Z`, P.redD) + (door ? k.door(x + w / 2 - 18, y, 36, 62, P.wood) : "") + k.R(x + 10, y - hh + 18, 26, 24, P.blueL, 3) + k.R(x + w - 36, y - hh + 18, 26, 24, P.blueL, 3);
  h.school = (x, y = FLOOR, w = 150, hh = 120) => {
    let g = k.R(x, y - hh, w, hh, P.red, 3) + k.P(`M${x - 8},${y - hh} L${x + w / 2},${y - hh - 34} L${x + w + 8},${y - hh}Z`, P.redD);
    g += k.R(x + w / 2 - 50, y - hh + 8, 100, 22, P.paper, 3) + k.text(x + w / 2, y - hh + 25, "ESCUELA", 16, P.navy);
    for (let i = 0; i < 2; i++) g += k.R(x + 12 + i * (w - 48), y - hh + 40, 24, 24, P.blueL, 2);
    g += k.R(x + w / 2 - 18, y - 56, 36, 56, P.wood, 3) + k.R(x + w / 2 - 2, y - hh - 70, 4, 40, P.grayD, 1) + k.P(`M${x + w / 2 + 2},${y - hh - 70} h26 l-6,8 l6,8 h-26Z`, P.blue2);
    return g;
  };
  h.backpack = (x, y, c = P.teal) => k.R(x - 15, y - 40, 30, 40, c, 9) + k.R(x - 10, y - 20, 20, 14, "#0002", 4);
  h.leash = (a, b, c = P.red2) => k.L(`M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${Math.max(a[1], b[1]) + 24} ${b[0]},${b[1]}`, c, 3);
  h.sleepDog = (x, base, s = 1, col = P.brown) => k.dog(x, base, s, col) + k.D(`<circle cx="${x - 12 * s}" cy="${base - 102 * s}" r="${4.6 * s}" fill="${col}"/><circle cx="${x + 12 * s}" cy="${base - 102 * s}" r="${4.6 * s}" fill="${col}"/>`) + k.line(`M${x - 17 * s},${base - 102 * s} q${5 * s},${4 * s} ${10 * s},0 M${x + 7 * s},${base - 102 * s} q${5 * s},${4 * s} ${10 * s},0`, P.ink, 2.4 * s);
  h.armchair = (x, y = FLOOR, c = P.red) => k.R(x - 50, y - 140, 100, 100, c, 22) + k.R(x - 64, y - 84, 26, 70, c, 12) + k.R(x + 38, y - 84, 26, 70, c, 12) + k.R(x - 44, y - 60, 88, 40, c, 10) + k.R(x - 50, y - 18, 10, 18, P.wood, 2) + k.R(x + 40, y - 18, 10, 18, P.wood, 2);
  h.armFront = (x, y = FLOOR, c = P.red) => k.R(x - 64, y - 84, 26, 70, c, 12) + k.R(x + 38, y - 84, 26, 70, c, 12);
  h.desk = (x, y, w, c = P.woodL) => k.R(x, y, w, 12, c, 3) + k.R(x + 8, y + 12, 12, FLOOR - y - 12, P.wood, 2) + k.R(x + w - 20, y + 12, 12, FLOOR - y - 12, P.wood, 2) + k.R(x + w - 72, y + 12, 52, 34, c, 3) + k.C(x + w - 46, y + 29, 3, P.gold);
  h.schoolDesk = (x, y = FLOOR, w = 70) => k.R(x, y - 74, w, 9, P.woodL, 3) + k.R(x + 6, y - 66, 8, 66, P.grayD, 2) + k.R(x + w - 14, y - 66, 8, 66, P.grayD, 2);
  h.blackboard = (x, y, w, hh, text = "") => k.R(x, y, w, hh, P.woodL, 4) + k.R(x + 6, y + 6, w - 12, hh - 12, "#3f6b55", 2) + text + k.R(x + w * .1, y + hh - 2, 30, 5, P.wood, 2);
  h.picnic = (x, y, w = 200) => k.P(`M${x - w / 2 + 20},${y - 40} h${w - 40} l20,40 h${-w}Z`, P.red2) + k.D([1, 2, 3, 4, 5, 6].map((i) => `<path d="M${x - w / 2 + 20 + i * (w - 40) / 7 - 6 + i * 0},${y - 40} L${x - w / 2 + i * w / 7},${y}" stroke="#fff" stroke-width="4" opacity=".6"/>`).join("") + `<path d="M${x - w / 2 + 10},${y - 20} H${x + w / 2 - 10}" stroke="#fff" stroke-width="4" opacity=".6"/>`);
  h.basket = (x, y) => k.L(`M${x - 18},${y - 26} q18,-30 36,0`, P.brown, 4) + k.P(`M${x - 24},${y - 28} h48 l-6,28 h-36Z`, P.tan) + k.D(`<path d="M${x - 20},${y - 18} h40 M${x - 18},${y - 9} h36" stroke="${P.brown}" stroke-width="1.6"/>`);
  h.sandwich = (x, y, s = 1) => k.P(`M${x - 18 * s},${y} l${18 * s},${-22 * s} l${18 * s},${22 * s}Z`, P.cream) + k.line(`M${x - 14 * s},${y - 3 * s} h${28 * s}`, P.leaf, 3 * s) + k.line(`M${x - 18 * s},${y} l${18 * s},${-22 * s} l${18 * s},${22 * s}`, P.tan, 2.4 * s);
  h.candle = (x, y) => k.R(x - 4, y - 30, 8, 30, P.white, 2) + k.E(x, y - 38, 4, 7, P.gold);
  h.wine = (x, y, c = P.redD) => k.R(x - 1.5, y - 22, 3, 20, P.grayL, 1) + k.E(x, y - 2, 9, 2.5, P.grayL) + k.P(`M${x - 10},${y - 44} h20 q0,22 -10,22 q-10,0 -10,-22Z`, "#e7eef2") + k.P(`M${x - 9},${y - 34} h18 q-1,12 -9,12 q-8,0 -9,-12Z`, c);
  h.flagStart = (x, y = FLOOR) => k.R(x - 2, y - 150, 5, 150, P.grayD, 2) + k.P(`M${x + 3},${y - 150} h46 v32 h-46Z`, P.white) + k.D([0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5].map((c) => (r + c) % 2 ? "" : `<rect x="${x + 3 + c * 7.7}" y="${y - 150 + r * 8}" width="7.7" height="8" fill="${P.ink}"/>`).join("")).join(""));
  h.trainBoard = (x, y, rows) => k.R(x, y, 150, 22 + rows.length * 22, P.navy, 5) + k.text(x + 75, y + 16, "SALIDAS", 12, P.white) + rows.map((r, i) => k.text(x + 75, y + 38 + i * 22, r, 15, P.gold)).join("");
  h.train = (x, y = FLOOR, c = P.red2) => k.R(x, y - 96, 210, 80, c, 16) + [0, 1, 2].map((i) => k.R(x + 16 + i * 58, y - 84, 44, 30, P.blueL, 4)).join("") + k.R(x, y - 40, 210, 8, P.white, 1) + k.C(x + 40, y - 14, 13, P.dark) + k.C(x + 170, y - 14, 13, P.dark);
  h.qmark = (x, y, s = 40, c = P.red2) => k.text(x, y, "?", s, c, 900);
  h.motion = (x, y, dir = 1, c = P.ink) => k.line(`M${x},${y} h${-20 * dir} M${x - 4 * dir},${y + 12} h${-26 * dir} M${x},${y + 24} h${-18 * dir}`, c, 2.6);
  h.sweat = (x, y) => h.drops([[x, y, 1.1]], P.blue2);
  h.stars = (list) => k.D(list.map(([x, y, r = 2]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join(""));
  h.sunRays = (x, y, len = 90) => k.D(`<path d="M${x},${y} L${x - 40},${y + len} L${x + 30},${y + len + 20}Z" fill="${P.sun}" opacity=".55"/>`);
  h.restaurantBg = () => k.bg.room({ wall: P.wall2, window: false }) + h.moonView(30, 36, 64, 56) + k.frame(200, 44, 60, 44, P.wallBlue) + `<path d="M0,120 H300" stroke="${P.woodL}" stroke-width="6"/>`;
  h.busInside = () => `<rect width="300" height="300" fill="${P.grayL}"/>` + [0, 1, 2].map((i) => k.R(12 + i * 98, 40, 82, 70, P.white, 6) + `<rect x="${18 + i * 98}" y="46" width="70" height="58" fill="${P.sky}"/><path d="M${18 + i * 98},92 q20,-14 40,-4 t30,0 V104 H${18 + i * 98}Z" fill="${P.grass}"/>`).join("") + k.R(0, 20, 300, 6, P.grayD, 2) + `<rect y="236" width="300" height="64" fill="${P.grayD}"/>` + k.L("M60,26 v20 M160,26 v20 M250,26 v20", P.gold, 3);
  h.hall = (o = {}) => k.bg.room({ wall: o.wall || P.wall2, window: false }) + k.R(220, 70, 50, 8, P.wood, 2) + k.C(232, 84, 5, P.gold) + k.C(258, 84, 5, P.gold) + k.R(222, 88, 20, 60, P.blue, 6) + k.R(250, 88, 16, 44, P.red2, 6);
  h.seat = (x, y = FLOOR, c = P.blue) => k.R(x - 40, y - 140, 80, 96, c, 12) + k.R(x - 44, y - 60, 88, 22, c, 8) + k.R(x - 4, y - 38, 8, 38, P.grayD, 2);
  h.hat = (x, y, c = P.brownD) => k.E(x, y, 40, 8, c) + k.P(`M${x - 24},${y} q0,-34 24,-34 q24,0 24,34Z`, c) + k.R(x - 24, y - 10, 48, 7, P.red2, 2);
  h.beachShower = (x, y = 232) => k.R(x - 5, y - 190, 10, 190, P.grayD, 3) + k.L(`M${x},${y - 186} h-50`, P.grayD, 7) + k.P(`M${x - 66},${y - 190} h32 l6,14 h-44Z`, P.grayL) + k.R(x - 30, y - 6, 60, 8, P.woodL, 2);
  h.umbrella = (x, y = 232, c = P.red2) => k.R(x - 2, y - 120, 4, 120, P.dark, 2) + k.P(`M${x - 56},${y - 110} Q${x},${y - 160} ${x + 56},${y - 110} q-14,-6 -28,0 q-14,-6 -28,0 q-14,-6 -28,0 q-14,-6 -28,0Z`, c);
  h.beachTowel = (x, y, c1 = P.blue2, c2 = P.white) => k.P(`M${x - 60},${y} l14,-26 h96 l14,26Z`, c1) + k.D(`<path d="M${x - 40},${y - 26} l-8,26 M${x - 10},${y - 26} l-3,26 M${x + 20},${y - 26} l2,26" stroke="${c2}" stroke-width="7"/>`);
  h.puddle = (x, y, w = 80) => k.E(x, y, w / 2, 8, P.blue2);
  h.rain = () => k.D([...Array(28)].map((_, i) => { const x = (i * 53) % 300, y = 10 + ((i * 37) % 200); return `<path d="M${x},${y} l-5,14" stroke="${P.blue}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`; }).join(""));
  h.cloudy = () => `<rect width="300" height="300" fill="#b8c4cf"/>` + k.E(70, 50, 60, 22, P.gray) + k.E(220, 40, 70, 24, P.gray) + `<path d="M0,206 C80,186 170,220 300,196 V300 H0Z" fill="${P.grass2}"/>`;
  h.reflection = (x, y, r, o = {}) => k.head({ x, y, r, ...o });
  h.officeWin = () => k.bg.room({ wall: P.wall3, window: false }) + k.window(200, 30, 80, 64) + k.frame(30, 40, 50, 38, P.wallBlue);
  return h;
};

const S = (fn) => (k) => fn(k, H(k));
const SK = (k) => k.PAL.skin;

export default {
  levantarse_1: S((k, h) => ({
    bg: h.bedroom() + k.clock(140, 60, 22),
    subj: h.bedBack(14, 236, 130) + k.R(80, 152, 68, 34, k.PAL.purple, 12) + k.P("M56,160 q20,-20 40,-6 q12,8 24,-4 v26 h-64Z", k.PAL.lilac) + h.bedFront(14, 236, 130)
      + h.nightstand(176) + h.alarm(176, 172, .7, k.PAL.red2, 7, 0)
      + k.person({ x: 236, y: 236, s: 1, top: k.PAL.blue2, bottom: k.PAL.blue2, shoes: k.PAL.blueL, arms: ["up", "up"], mood: "laugh", hair: "short", hc: k.PAL.hair.brown }),
  })),
  levantarse_2: S((k, h) => ({
    bg: h.bedroom({ dawn: true }) + h.dim(.2),
    subj: h.bedBack(14, 236, 130) + k.R(80, 152, 68, 34, k.PAL.blue2, 12) + k.P("M56,160 q20,-20 40,-6 q12,8 24,-4 v26 h-64Z", k.PAL.blueL) + h.bedFront(14, 236, 130)
      + h.nightstand(172) + h.alarm(172, 172, .7, k.PAL.teal, 5, 0)
      + k.person({ x: 236, y: 236, top: k.PAL.red, bottom: k.PAL.red, shoes: k.PAL.brownD, arms: ["up", "up"], mood: "tired", hair: "bald", hc: k.PAL.hair.gray, glasses: true, must: true }),
  })),
  despertarse_1: S((k, h) => ({
    bg: h.bedroom({ wx: 212 }) + h.sunRays(250, 90, 100) + `<circle cx="236" cy="58" r="14" fill="${k.PAL.gold}"/>`,
    subj: h.sitBed(30, 236, 190, k.PAL.gold, { age: "kid", s: 1.2, top: k.PAL.teal, arms: ["up", "up"], mood: "laugh", hair: "kid", hc: k.PAL.hair.black, skin: SK(k)[2] }) + h.nightstand(258, 236, 40, 52),
  })),
  despertarse_2: S((k, h) => ({
    bg: h.bedroom({ wx: 214 }) + `<circle cx="226" cy="54" r="12" fill="${k.PAL.gold}"/>`,
    subj: h.sitBed(20, 236, 180, k.PAL.rose, { top: k.PAL.purple, arms: ["wave", "wave"], mood: "wow", hair: "long", hc: k.PAL.hair.red }) + h.clk(150, 62, 30, 10, 30) + h.nightstand(250, 236, 44, 54) + h.alarm(250, 176, .62, k.PAL.blue2, 10, 30, true),
  })),
  ducharse_1: S((k, h) => ({
    bg: h.bath({ sx: 220, sy: 80 }) + h.towel(226, 120, 44, 70, k.PAL.gold),
    subj: h.showerHead(110) + h.water(110, 76, 226, 7) + h.tray(40, 150) + k.person({ x: 116, y: 230, s: 1, top: k.PAL.skin[1], bottom: k.PAL.skin[1], shoes: k.PAL.skin[1], skin: SK(k)[1], arms: ["head", "head"], mood: "laugh", hair: "short", hc: k.PAL.hair.black })
      + h.bubbles([[96, 92, 7], [120, 84, 6], [140, 96, 5]]) + h.curtain(180, 20, 226, k.PAL.teal),
  })),
  ducharse_2: S((k, h) => ({
    bg: h.bath({ wall: k.PAL.wallGreen, sx: 210, sy: 76 }) + k.R(206, 190, 70, 46, k.PAL.blue, 6) + h.ballFoot(262, 176, 16) + k.E(220, 236, 14, 5, k.PAL.ink) + k.E(246, 236, 14, 5, k.PAL.ink),
    subj: h.showerHead(84) + h.water(84, 76, 226, 7) + h.tray(20, 140) + k.person({ x: 90, y: 230, s: 1, top: k.PAL.skin[2], bottom: k.PAL.skin[2], shoes: k.PAL.skin[2], skin: SK(k)[2], arms: ["up", "head"], mood: "happy", hair: "short", hc: k.PAL.hair.brown })
      + h.bubbles([[74, 92, 7], [96, 84, 6], [112, 96, 5]]) + h.curtain(146, 20, 226, k.PAL.purple),
  })),
  lavarse_1: S((k, h) => ({
    bg: h.bath() + h.mirror(206, 40, 66, 80) + h.towel(40, 110, 40, 60, k.PAL.teal),
    subj: k.person({ x: 150, y: 236, s: 1.05, top: k.PAL.orange, arms: ["hold", "hold"], mood: "happy", hair: "pony", hc: k.PAL.hair.blond }) + h.sink(150, 236, true, 42) + h.soap(212, 168, k.PAL.rose, false)
      + k.C(140, 160, 7, k.PAL.skin[0]) + k.C(160, 160, 7, k.PAL.skin[0]) + h.bubbles([[128, 152, 7], [172, 152, 6], [150, 148, 5], [136, 140, 4], [166, 138, 4]]),
  })),
  lavarse_2: S((k, h) => ({
    bg: h.bath({ wall: k.PAL.wallGreen }) + h.towel(226, 130, 40, 60, k.PAL.red),
    subj: h.mirror(110, 6, 80, 50) + k.person({ x: 150, y: 188, age: "kid", s: 1.15, top: k.PAL.rose, arms: ["mouth", "mouth"], mood: "laugh", hair: "long", hc: k.PAL.hair.brown, skin: SK(k)[3] }) + h.sink(150, 236, true, 50) + k.C(128, 94, 7, SK(k)[3]) + k.C(172, 94, 7, SK(k)[3])
      + h.drops([[114, 86, 1.3], [186, 86, 1.3], [120, 66], [180, 66], [110, 106], [190, 106]], k.PAL.blue2),
  })),
  vestirse_1: S((k, h) => ({
    bg: h.bedroom({ wx: 214 }) + k.plant(270, 236, .8),
    subj: h.wardrobe(36, 236, 96, 170)
      + k.person({ x: 196, y: 236, s: 1.05, top: k.PAL.white, bottom: k.PAL.blue, arms: ["front", "front"], mood: "happy", hair: "short", hc: k.PAL.hair.brown, skin: SK(k)[1] })
      + h.shirt(196, 166, k.PAL.red2, 1.05),
  })),
  vestirse_2: S((k, h) => {
    const x = 140, y = 236, u = 1.25 * .8, G = k.PAL.green;
    const sleeve = (sg) => k.L(`M${x + sg * 24 * u},${y - 96 * u} L${x + sg * 36 * u},${y - 130 * u}`, G, 15 * u);
    return {
      bg: h.bedroom({ wx: 30 }) + k.R(196, 182, 90, 54, k.PAL.woodL, 6) + k.R(192, 176, 98, 10, k.PAL.wood, 4) + h.pants(220, 176, k.PAL.blue, .4) + k.R(248, 168, 30, 8, k.PAL.red, 3),
      subj: k.person({ x, y, age: "kid", s: 1.25, top: k.PAL.gold, bottom: k.PAL.blue, shoes: k.PAL.red2, arms: ["up", "up"], mood: "laugh", hair: "kid", hc: k.PAL.hair.blond })
        + sleeve(-1) + sleeve(1) + k.R(x - 26 * u, y - 104 * u, 52 * u, 30 * u, G, 10) + k.line(`M${x - 22 * u},${y - 78 * u} h${44 * u}`, "#0003", 3)
        + k.head({ x, y: y - 124 * u, r: 25 * u, hair: "kid", hc: k.PAL.hair.blond, mood: "laugh" }),
    };
  }),
  desayunar_1: S((k, h) => ({
    bg: k.bg.kitchen() + k.clock(150, 60, 20),
    subj: k.chair(123, 236, k.PAL.woodL) + k.person({ x: 150, y: 236, legs: "sit", top: k.PAL.red, arms: ["hold", "hold"], mood: "happy", hair: "bun", hc: k.PAL.hair.black, skin: SK(k)[2] })
      + h.table(30, 176, 240) + h.plate(104, 176, 76) + k.food.bread(106, 172, .7) + h.mug(200, 176, k.PAL.blue2, true, 1.2),
  })),
  desayunar_2: S((k, h) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 90, y: 236, age: "kid", legs: "sit", top: k.PAL.teal, arms: ["hold", "hold"], mood: "eat", hair: "kid", hc: k.PAL.hair.brown })
      + k.person({ x: 210, y: 236, age: "kid", legs: "sit", top: k.PAL.purple, arms: ["hold", "hold"], mood: "happy", hair: "pony", hc: k.PAL.hair.red, skin: SK(k)[1] })
      + h.table(20, 186, 260) + h.bowl(90, 186, k.PAL.red2, k.PAL.white, 1, [[-10, 0], [2, 1], [12, -1]]) + h.spoon(108, 172, 20)
      + h.bowl(210, 186, k.PAL.gold, k.PAL.white, 1, [[-8, 1], [6, -1], [14, 1]]) + h.milk(134, 186, .9) + h.cereal(166, 186, .85),
  })),
  ir_1: S((k, h) => ({
    bg: k.bg.street() + k.R(236, 60, 64, 176, k.PAL.grayD, 2) + [0, 1, 2, 3, 4].map((i) => k.R(246, 74 + i * 30, 44, 16, k.PAL.blueL, 2)).join(""),
    subj: h.bus(120, 250, k.PAL.gold, [{ hair: "bald", hc: k.PAL.hair.gray }, { hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[2] }, { hair: "long", hc: k.PAL.hair.red }, null]),
  })),
  ir_2: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(40, 214, .6),
    subj: h.school(150, 226, 140, 110)
      + h.backpack(60, 168, k.PAL.red2) + k.person({ x: 70, y: 236, age: "kid", top: k.PAL.blue2, bottom: k.PAL.dark, legs: "walk", arms: ["down", "wave"], mood: "laugh", hair: "kid", hc: k.PAL.hair.black, skin: SK(k)[3] })
      + h.backpack(128, 172, k.PAL.gold) + k.person({ x: 136, y: 240, age: "kid", s: .9, top: k.PAL.pink, bottom: k.PAL.blue, legs: "walk", arms: ["down", "down"], mood: "happy", hair: "pony", hc: k.PAL.hair.blond }),
  })),
  volver_1: S((k, h) => ({
    bg: k.bg.outdoor({ sky: "#f6c89a", sun: false, trees: false }) + `<circle cx="40" cy="190" r="26" fill="${k.PAL.orange}"/>` + k.tree(278, 206, .55),
    subj: h.house(120, 226, 130, 100, k.PAL.yellow) + h.clk(185, 108, 13, 6, 0)
      + k.person({ x: 78, y: 236, top: k.PAL.blue, bottom: k.PAL.dark, legs: "walk", arms: ["hold", "wave"], mood: "happy", hair: "short", hc: k.PAL.hair.brown, skin: SK(k)[1] })
      + k.R(48, 150, 28, 24, k.PAL.brownD, 4) + k.L("M54,150 q8,-10 16,0", k.PAL.brownD, 3),
  })),
  volver_2: S((k, h) => ({
    bg: k.bg.park(),
    subj: k.person({ x: 64, y: 236, top: k.PAL.green, bottom: k.PAL.blue, arms: ["out", "out"], mood: "laugh", hair: "pony", hc: k.PAL.hair.brown, skin: SK(k)[0] })
      + k.dog(196, 236, 1, k.PAL.tan, k.PAL.brown) + h.ballFoot(196, 166, 12) + h.motion(270, 160, -1) + h.motion(276, 200, -1),
  })),
  acostarse_1: S((k, h) => ({
    bg: h.nightBedroom() + h.clk(140, 66, 24, 11, 0),
    subj: h.lieBed(30, 236, 190, k.PAL.blue2, { hair: "short", hc: k.PAL.hair.brown, mood: "happy" }) + h.nightstand(256, 236, 44, 54) + h.tableLamp(256, 176, true),
  })),
  acostarse_2: S((k, h) => ({
    bg: h.bedroom({ dawn: true, frame: false }) + h.dim(.12) + h.clk(140, 60, 22, 8, 0),
    subj: h.lieBed(18, 236, 112, k.PAL.rose, { hair: "pony", hc: k.PAL.hair.red, mood: "sleep", r: 17 }) + h.lieBed(164, 236, 112, k.PAL.teal, { hair: "kid", hc: k.PAL.hair.black, mood: "sleep", skin: k.PAL.skin[3] }) + h.zz(120, 120, .8) + h.zz(266, 120, .8),
  })),
  hacer_1: S((k, h) => ({
    bg: h.bedroom({ wx: 214 }) + k.plant(270, 236, .7),
    subj: k.person({ x: 150, y: 214, top: k.PAL.teal, arms: ["front", "front"], mood: "happy", hair: "bun", hc: k.PAL.hair.brown, skin: SK(k)[2] })
      + h.bedBack(30, 236, 200) + k.R(48, 154, 180, 40, k.PAL.lilac, 10) + k.R(48, 154, 180, 10, k.PAL.purple, 6) + h.bedFront(30, 236, 200)
      + k.C(110, 138, 6, SK(k)[2]) + k.C(190, 138, 6, SK(k)[2]),
  })),
  hacer_2: S((k, h) => ({
    bg: k.bg.kitchen() + k.R(30, 100, 50, 10, k.PAL.woodL, 2) + k.R(36, 80, 14, 20, k.PAL.gold, 3) + k.R(56, 74, 14, 26, k.PAL.red, 3),
    subj: k.person({ x: 110, y: 236, top: k.PAL.pink, arms: ["down", "out"], mood: "laugh", hair: "bun", hc: k.PAL.hair.black, skin: SK(k)[1] })
      + k.R(88, 150, 44, 60, k.PAL.white, 8) + h.counter(20, 260, 168) + h.cake(206, 160) + h.bowl(60, 160, k.PAL.blueL, k.PAL.cream, .8),
  })),
  tener_1: S((k, h) => ({
    bg: k.bg.park(),
    subj: k.person({ x: 82, y: 236, top: k.PAL.orange, bottom: k.PAL.blue, arms: ["down", "front"], mood: "laugh", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[3], beard: true })
      + k.dog(196, 236, 1.25, k.PAL.brown, k.PAL.brownD) + h.leash([122, 156], [180, 166], k.PAL.red2) + k.R(170, 160, 52, 8, k.PAL.red2, 3),
  })),
  tener_2: S((k, h) => ({
    bg: k.bg.park(),
    subj: h.bike(190, 236, k.PAL.red2, 1.3) + k.person({ x: 96, y: 236, age: "kid", s: 1.15, top: k.PAL.yellow, bottom: k.PAL.blue, arms: ["down", "out"], mood: "laugh", hair: "pony", hc: k.PAL.hair.brown, skin: SK(k)[1] }),
  })),
  ser_1: S((k, h) => ({
    bg: k.bg.room({ wall: k.PAL.wallBlue, window: false }) + k.R(206, 40, 60, 60, k.PAL.white, 6) + k.R(230, 50, 12, 40, k.PAL.red2, 2) + k.R(216, 64, 40, 12, k.PAL.red2, 2) + k.R(20, 150, 50, 86, k.PAL.grayL, 4),
    subj: k.person({ x: 140, y: 236, s: 1.1, top: k.PAL.white, bottom: k.PAL.navy, arms: ["down", "down"], mood: "happy", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[2], glasses: true })
      + k.L("M124,140 q-6,30 8,40 M156,140 q6,30 -8,40", k.PAL.dark, 3) + k.C(140, 182, 6, k.PAL.grayD) + k.R(156, 152, 10, 16, k.PAL.blue2, 2)
      + k.person({ x: 230, y: 236, age: "kid", top: k.PAL.gold, arms: ["point", "down"], mood: "laugh", hair: "kid", hc: k.PAL.hair.black, skin: SK(k)[2] }),
  })),
  ser_2: S((k, h) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(250, 214, .9),
    subj: h.house(40, 230, 64, 50, k.PAL.blue2, false) + k.door(62, 230, 20, 30, k.PAL.wood)
      + k.person({ x: 170, y: 236, s: 1.05, top: k.PAL.red, arms: ["point", "hip"], mood: "wow", hair: "long", hc: k.PAL.hair.blond }),
  })),
  estar_1: S((k, h) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 100, y: 236, s: 1.05, top: k.PAL.teal, arms: ["down", "out"], mood: "happy", hair: "bun", hc: k.PAL.hair.brown, skin: SK(k)[1] })
      + h.counter(20, 260, 168) + h.stove(200, 168) + h.pot(200, 164, k.PAL.orange) + h.spoon(176, 140, 30) + k.R(36, 150, 44, 10, k.PAL.woodLL, 3) + k.food.carrot(50, 150, .5) + k.food.apple(68, 146, .3),
  })),
  estar_2: S((k, h) => ({
    bg: k.bg.living(),
    subj: k.sofa(60, 236, 190, k.PAL.blue2) + k.person({ x: 150, y: 228, legs: "sit", top: k.PAL.orange, arms: ["down", "down"], mood: "tired", hair: "short", hc: k.PAL.hair.brown, skin: SK(k)[0] })
      + h.sweat(178, 96) + k.R(196, 214, 40, 26, k.PAL.brownD, 5) + k.L("M204,214 q12,-14 24,0", k.PAL.brownD, 3),
  })),
  haber_1: S((k, h) => ({
    bg: k.bg.kitchen(),
    subj: h.table(40, 170, 220) + h.mug(110, 170, k.PAL.red2, true, 1.6) + h.mug(190, 170, k.PAL.blue2, true, 1.6),
  })),
  haber_2: S((k, h) => {
    const heads = [[{ hair: "bald", hc: k.PAL.hair.gray }, { hair: "long", hc: k.PAL.hair.red }], [{ hair: "short", skin: k.PAL.skin[3], hc: k.PAL.hair.black }, { hair: "bun", hc: k.PAL.hair.brown }], [{ hair: "pony", hc: k.PAL.hair.blond }, { hair: "short", skin: k.PAL.skin[2], hc: k.PAL.hair.black }], [{ hair: "kid", hc: k.PAL.hair.brown }, { hair: "long", skin: k.PAL.skin[1], hc: k.PAL.hair.black }]];
    let faces = "";
    heads.forEach((pair, i) => pair.forEach((f, j) => { faces += k.head({ x: 158 - 102 + 8 + i * 44 + j * 18 - 10 + 1, y: 250 - 74 - j * 0, r: 9, mood: "happy", ...f }); }));
    return {
      bg: k.bg.street(),
      subj: h.bus(150, 250, k.PAL.gold) + faces + k.head({ x: 241, y: 190, r: 10, hair: "short", hc: k.PAL.hair.brown, mood: "wow" }) + k.head({ x: 241, y: 168, r: 9, hair: "pony", hc: k.PAL.hair.black, skin: k.PAL.skin[2] }),
    };
  }),
  poder_1: S((k, h) => ({
    bg: k.bg.living() + h.notes([[230, 120], [256, 96, .8], [212, 90, .9]]),
    subj: k.chair(123, 236, k.PAL.woodL) + k.person({ x: 150, y: 236, legs: "sit", top: k.PAL.purple, dress: true, arms: ["hold", "front"], mood: "laugh", hair: "bun", hc: k.PAL.hair.gray, glasses: true })
      + h.guitar(140, 214, -55),
  })),
  poder_2: S((k, h) => ({
    bg: h.nightBedroom() + h.clk(140, 64, 24, 3, 0),
    subj: h.sitBed(30, 236, 190, k.PAL.blue2, { top: k.PAL.lilac, arms: ["hold", "hold"], mood: "tired", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[3] }) + h.nightstand(256, 236, 44, 54) + h.tableLamp(256, 176, false),
  })),
  querer_1: S((k, h) => ({
    bg: k.bg.outdoor() + `<circle cx="246" cy="58" r="34" fill="${k.PAL.gold}" opacity=".5"/>`,
    subj: k.person({ x: 110, y: 236, s: 1.05, top: k.PAL.red, bottom: k.PAL.navy, arms: ["down", "point"], mood: "tired", hair: "short", hc: k.PAL.hair.brown, skin: SK(k)[1], hat: "cap" })
      + h.sweat(140, 100) + h.sweat(80, 104) + h.bubble(210, 110, 100, 90, 140, 90) + h.glass(210, 146, 1),
  })),
  querer_2: S((k, h) => ({
    bg: k.bg.park(),
    subj: h.iceCart(200, 236) + k.person({ x: 80, y: 236, age: "kid", s: 1.15, top: k.PAL.gold, bottom: k.PAL.blue, arms: ["down", "point"], mood: "wow", hair: "kid", hc: k.PAL.hair.red }),
  })),
  necesitar_1: S((k, h) => ({
    bg: h.bath() + k.L("M206,110 h60", k.PAL.grayD, 5) + h.showerHead(-10) + h.tray(0, 70),
    subj: k.person({ x: 120, y: 236, top: k.PAL.skin[0], bottom: k.PAL.blue2, shoes: k.PAL.skin[0], arms: ["hip", "point"], mood: "sad", hair: "short", hc: k.PAL.hair.brown })
      + h.drops([[96, 94], [146, 94], [92, 150], [150, 160], [120, 70]]) + h.bubble(230, 170, 90, 70, 160, 120) + k.R(204, 160, 52, 22, k.PAL.gold, 5) + k.R(204, 172, 52, 4, k.PAL.white, 1),
  })),
  necesitar_2: S((k, h) => ({
    bg: k.bg.living({ frame: false }) + `<circle cx="240" cy="66" r="14" fill="${k.PAL.gold}"/>`,
    subj: k.R(70, 200, 120, 12, k.PAL.woodL, 3) + k.R(80, 212, 10, 24, k.PAL.wood, 2) + k.R(170, 212, 10, 24, k.PAL.wood, 2) + h.potPlant(130, 200, true, 1.6) + h.wateringCan(220, 236, k.PAL.teal, false),
  })),
  usar_1: S((k, h) => ({
    bg: h.office(),
    subj: k.chair(73, 236, k.PAL.grayD) + k.person({ x: 100, y: 236, legs: "sit", top: k.PAL.blue2, arms: ["down", "front"], mood: "happy", hair: "long", hc: k.PAL.hair.black, skin: SK(k)[2] })
      + h.desk(40, 176, 240) + h.monitor(200, 176, 96) + h.keyboard(170, 176, 60) + h.mug(260, 176, k.PAL.red, false, .8),
  })),
  usar_2: S((k, h) => ({
    bg: k.bg.living({ frame: true }),
    subj: h.armchair(150, 236, k.PAL.green) + k.person({ x: 150, y: 228, legs: "sit", top: k.PAL.tan, arms: ["hold", "hold"], mood: "happy", hair: "bald", hc: k.PAL.hair.white, glasses: true, must: true }) + h.armFront(150, 236, k.PAL.green)
      + h.openBook(150, 170, 60, k.PAL.red2) + k.R(232, 190, 50, 10, k.PAL.woodL, 2) + k.R(250, 200, 10, 36, k.PAL.wood, 2),
  })),
  poner_1: S((k, h) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 150, y: 220, top: k.PAL.purple, arms: ["front", "front"], mood: "happy", hair: "pony", hc: k.PAL.hair.blond })
      + h.plate(150, 140, 80) + h.table(20, 186, 260) + h.plate(70, 186, 66) + h.plate(230, 186, 66) + k.R(100, 172, 4, 14, k.PAL.grayL, 1) + k.R(196, 172, 4, 14, k.PAL.grayL, 1),
  })),
  poner_2: S((k, h) => ({
    bg: k.bg.kitchen(),
    subj: h.fridge(30, 236, true, k.R(44, 92, 20, 30, k.PAL.red, 3) + k.R(70, 98, 14, 24, k.PAL.gold, 3) + k.food.cheese(64, 160, .6) + k.food.egg(56, 196, .4) + k.food.carrot(80, 196, .5))
      + k.person({ x: 210, y: 236, s: 1.05, top: k.PAL.teal, arms: ["down", "out"], mood: "happy", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[3] })
      + h.milk(150, 150, .9),
  })),
  tomar_1: S((k, h) => ({
    bg: k.bg.kitchen() + `<circle cx="248" cy="52" r="10" fill="${k.PAL.gold}"/>`,
    subj: k.person({ x: 150, y: 236, s: 1.1, top: k.PAL.navy, bottom: k.PAL.dark, arms: ["hold", "hold"], mood: "happy", hair: "long", hc: k.PAL.hair.brown, skin: SK(k)[1] })
      + h.mug(150, 168, k.PAL.red, false, 1.4),
  })),
  tomar_2: S((k, h) => ({
    bg: k.bg.street(),
    subj: h.bus(116, 250, k.PAL.blue2, [{ hair: "short", hc: k.PAL.hair.black }, null, { hair: "long", hc: k.PAL.hair.red }, null], { door: "#4a3a33" }) + h.clk(256, 70, 22, 8, 0)
      + k.person({ x: 264, y: 250, s: .9, top: k.PAL.red, arms: ["point", "down"], mood: "happy", hair: "bun", hc: k.PAL.hair.brown, skin: SK(k)[2] }),
  })),
  dar_1: S((k, h) => ({
    bg: k.bg.living(),
    subj: k.person({ x: 84, y: 236, top: k.PAL.blue2, arms: ["down", "out"], mood: "laugh", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[2] })
      + k.person({ x: 222, y: 236, top: k.PAL.purple, dress: true, arms: ["out", "down"], mood: "wow", hair: "bun", hc: k.PAL.hair.gray, glasses: true, skin: SK(k)[2] })
      + h.gift(153, 162, 46, k.PAL.red2),
  })),
  dar_2: S((k, h) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 90, y: 236, age: "kid", s: 1.15, top: k.PAL.orange, bottom: k.PAL.blue, arms: ["front", "out"], mood: "laugh", hair: "kid", hc: k.PAL.hair.brown, skin: SK(k)[0] })
      + h.bowl(150, 168, k.PAL.red2, k.PAL.brown, 1, [[-8, 0], [6, 1], [14, -1]]) + k.dog(222, 236, .95, k.PAL.gold, k.PAL.brown),
  })),
  mirar_1: S((k, h) => ({
    bg: k.bg.room({ window: false }) + k.plant(36, 236, .8),
    subj: k.R(64, 24, 172, 142, k.PAL.paper, 4) + k.R(72, 32, 156, 126, k.PAL.sky, 2)
      + k.C(196, 62, 14, k.PAL.sun) + k.P("M72,130 q40,-30 80,-6 q40,-24 76,4 v30 h-156Z", k.PAL.grass) + k.tree(110, 140, .45) + k.bird(170, 80, .7)
      + k.line("M150,32 V158 M72,95 H228", k.PAL.paper, 5) + k.R(60, 160, 180, 10, k.PAL.paper, 3)
      + k.person({ x: 150, y: 250, s: 1.05, face: "back", top: k.PAL.red2, arms: ["down", "down"], hair: "short", hc: k.PAL.hair.brown }),
  })),
  mirar_2: S((k, h) => ({
    bg: k.bg.living({ frame: true }),
    subj: h.table(130, 170, 140) + h.fishbowl(200, 170, 36) + k.cat(90, 236, 1.2, k.PAL.gray) + k.line("M104,160 L170,128", k.PAL.ink + "55", 2),
  })),
  escuchar_1: S((k, h) => ({
    bg: h.busInside(),
    subj: h.seat(150, 236, k.PAL.blue) + k.person({ x: 150, y: 232, legs: "sit", top: k.PAL.orange, bottom: k.PAL.dark, arms: ["hold", "hold"], mood: "laugh", hair: "pony", hc: k.PAL.hair.black, skin: SK(k)[2] })
      + h.headphones(150, 108, 22, k.PAL.dark, k.PAL.red2) + k.R(142, 150, 16, 24, k.PAL.dark, 3) + h.notes([[204, 100], [222, 76, .8], [90, 90, .9], [74, 120, .7]], k.PAL.purple),
  })),
  escuchar_2: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.blackboard(30, 34, 170, 96, k.text(115, 92, "2 + 2 = 4", 26, "#ffffff")) + k.person({ x: 240, y: 236, top: k.PAL.purple, dress: true, arms: ["point", "point"], mood: "laugh", hair: "long", hc: k.PAL.hair.brown, glasses: true })
      + k.person({ x: 70, y: 260, age: "kid", face: "back", top: k.PAL.blue2, arms: ["down", "down"], hair: "kid", hc: k.PAL.hair.black }) + k.person({ x: 160, y: 260, age: "kid", face: "back", top: k.PAL.gold, arms: ["down", "down"], hair: "pony", hc: k.PAL.hair.red })
      + k.R(20, 238, 110, 10, k.PAL.woodL, 3) + k.R(110, 238, 110, 10, k.PAL.woodL, 3),
  })),
  leer_1: S((k, h) => ({
    bg: h.nightBedroom({ frame: true }),
    subj: h.sitBed(30, 236, 190, k.PAL.teal, { top: k.PAL.gold, arms: ["hold", "hold"], mood: "happy", hair: "long", hc: k.PAL.hair.black, skin: SK(k)[2] }, h.openBook(74, 160, 56, k.PAL.red2)) + h.nightstand(256, 236, 44, 54) + h.tableLamp(256, 176, true),
  })),
  leer_2: S((k, h) => ({
    bg: k.bg.living({ frame: true }) + k.R(230, 190, 50, 10, k.PAL.woodL, 2) + k.R(250, 200, 10, 36, k.PAL.wood, 2) + h.mug(256, 190, k.PAL.blue2, true, .8),
    subj: h.armchair(140, 236, k.PAL.red) + k.person({ x: 140, y: 228, legs: "sit", top: k.PAL.blue2, arms: ["front", "front"], mood: "happy", hair: "short", hc: k.PAL.hair.brown, skin: SK(k)[1], beard: true }) + h.armFront(140, 236, k.PAL.red)
      + h.newspaper(140, 196, 96, 58),
  })),
  escribir_1: S((k, h) => ({
    bg: h.officeWin() + k.R(206, 120, 40, 50, k.PAL.woodL, 3) + k.R(212, 126, 28, 38, k.PAL.wallBlue, 1),
    subj: k.chair(123, 236, k.PAL.woodL) + k.person({ x: 150, y: 236, legs: "sit", top: k.PAL.green, arms: ["hold", "hold"], mood: "happy", hair: "bun", hc: k.PAL.hair.blond })
      + h.desk(30, 176, 240) + h.letter(140, 174, 90, 34) + h.pen(176, 170, 30, k.PAL.blue) + h.envelope(236, 174, 50),
  })),
  escribir_2: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.blackboard(30, 34, 170, 96, k.text(110, 86, "Hola, amigos", 22, "#ffffff", 700)) + k.person({ x: 236, y: 236, s: 1.1, top: k.PAL.red, arms: ["point", "down"], mood: "happy", hair: "bun", hc: k.PAL.hair.brown, skin: SK(k)[3] })
      + k.R(158, 104, 6, 14, k.PAL.white, 2) + k.R(30, 160, 60, 76, k.PAL.woodL, 4) + k.book(40, 160, 18, 26, k.PAL.blue) + k.book(60, 160, 18, 30, k.PAL.red2),
  })),
  jugar_1: S((k, h) => ({
    bg: k.bg.outdoor() + h.goal(220, 214, 70, 54),
    subj: k.person({ x: 80, y: 236, age: "kid", legs: "run", top: k.PAL.red2, bottom: k.PAL.white, arms: ["out", "out"], mood: "laugh", hair: "kid", hc: k.PAL.hair.black, skin: SK(k)[3] })
      + h.ballFoot(140, 220, 16) + k.person({ x: 200, y: 236, age: "kid", top: k.PAL.blue2, bottom: k.PAL.white, arms: ["out", "out"], mood: "wow", hair: "pony", hc: k.PAL.hair.blond }),
  })),
  jugar_2: S((k, h) => ({
    bg: k.bg.living(),
    subj: k.person({ x: 100, y: 236, top: k.PAL.teal, arms: ["down", "out"], mood: "laugh", hair: "long", hc: k.PAL.hair.red })
      + k.line("M162,142 Q170,180 176,200", k.PAL.red2, 2.4) + h.yarn(178, 206, 13, k.PAL.red2) + k.cat(220, 236, 1.1, k.PAL.orange) + k.E(196, 200, 7, 5, k.PAL.orange),
  })),
  afeitarse_1: S((k, h) => ({
    bg: h.bath({ wall: k.PAL.wallBlue }) + h.towel(230, 120, 40, 60, k.PAL.blue2),
    subj: h.mirror(100, 14, 100, 70, h.reflection(150, 54, 18, { hair: "short", hc: k.PAL.hair.brown, skin: k.PAL.skin[1] })) + k.person({ x: 150, y: 236, s: 1.05, top: k.PAL.white, arms: ["down", "out"], mood: "happy", hair: "short", hc: k.PAL.hair.brown, skin: SK(k)[1] })
      + h.foam(150, 128, 34) + h.razor(184, 126, -30) + h.sink(150, 236, false, 40),
  })),
  afeitarse_2: S((k, h) => ({
    bg: h.bedroom({ wx: 30 }) + k.plant(270, 236, .7),
    subj: k.R(196, 40, 60, 130, k.PAL.woodLL, 8) + k.R(202, 46, 48, 118, k.PAL.blueL, 6) + h.reflection(226, 92, 16, { hair: "short", hc: k.PAL.hair.black, skin: k.PAL.skin[3] })
      + k.person({ x: 120, y: 236, s: 1.05, top: k.PAL.red2, arms: ["down", "out"], mood: "happy", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[3] }) + h.shaver(156, 132, -20),
  })),
  peinarse_1: S((k, h) => ({
    bg: h.bedroom({ wx: 30 }),
    subj: k.R(150, 30, 120, 140, k.PAL.woodLL, 10) + k.R(158, 38, 104, 124, k.PAL.blueL, 8) + h.reflection(210, 96, 26, { hair: "long", hc: k.PAL.hair.blond }) + k.R(140, 170, 140, 66, k.PAL.woodL, 4)
      + k.person({ x: 90, y: 236, age: "kid", s: 1.2, top: k.PAL.purple, arms: ["down", "out"], mood: "laugh", hair: "long", hc: k.PAL.hair.blond }) + h.comb(126, 98, 70, k.PAL.red2),
  })),
  peinarse_2: S((k, h) => ({
    bg: h.hall(),
    subj: k.door(160, 236, 70, 150, k.PAL.wood) + k.person({ x: 100, y: 236, s: 1.05, top: k.PAL.navy, arms: ["down", "out"], mood: "happy", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[2] }) + h.comb(140, 106, 70, k.PAL.gold)
      + k.R(40, 170, 30, 28, k.PAL.brownD, 5) + k.L("M46,170 q9,-12 18,0", k.PAL.brownD, 3),
  })),
  secarse_1: S((k, h) => ({
    bg: h.bath() + h.mirror(206, 40, 66, 80) + h.towel(40, 110, 40, 60, k.PAL.gold),
    subj: k.person({ x: 140, y: 236, s: 1.05, top: k.PAL.rose, arms: ["down", "out"], mood: "laugh", hair: "long", hc: k.PAL.hair.brown, skin: SK(k)[1] }) + k.g("translate(400,0) scale(-1,1)", h.hairdryer(196, 118, 0, k.PAL.teal))
      + k.line("M172,100 l-10,-4 M172,110 l-12,0 M172,120 l-10,4", k.PAL.grayD, 2.4),
  })),
  secarse_2: S((k, h) => ({
    bg: k.bg.outdoor({ sunX: 230 }) + k.D(`<path d="M230,58 L130,150" stroke="${k.PAL.gold}" stroke-width="3" stroke-dasharray="6 8"/>`),
    subj: h.beachTowel(90, 236, k.PAL.red2) + k.dog(150, 236, 1.1, k.PAL.brown, k.PAL.brownD) + h.drops([[90, 120, 1.3], [80, 160, 1.2], [214, 120, 1.3], [222, 160, 1.2], [102, 96], [200, 92]], k.PAL.blue2)
      + k.line("M96,138 q-8,-6 -6,-16 M206,138 q8,-6 6,-16", k.PAL.ink, 2),
  })),
  almorzar_1: S((k, h) => ({
    bg: h.office() + h.clk(150, 56, 22, 1, 0),
    subj: k.chair(63, 236, k.PAL.grayD) + k.person({ x: 90, y: 236, legs: "sit", top: k.PAL.white, arms: ["down", "front"], mood: "eat", hair: "short", hc: k.PAL.hair.brown, skin: SK(k)[0], glasses: true })
      + h.desk(30, 176, 250) + h.laptop(220, 176, .9) + h.plate(136, 176, 60) + h.sandwich(136, 172, 1.2) + h.glass(170, 176, .5),
  })),
  almorzar_2: S((k, h) => ({
    bg: k.bg.park(),
    subj: h.picnic(150, 250, 240) + k.person({ x: 90, y: 232, legs: "sit", top: k.PAL.blue2, arms: ["down", "front"], mood: "eat", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[3] }) + h.sandwich(128, 158, 1)
      + k.person({ x: 210, y: 232, legs: "sit", top: k.PAL.gold, arms: ["front", "down"], mood: "laugh", hair: "pony", hc: k.PAL.hair.red }) + k.food.apple(170, 158, .4) + h.basket(150, 236),
  })),
  cenar_1: S((k, h) => ({
    bg: k.bg.room({ wall: k.PAL.wall2, window: false }) + h.moonView(206, 36) + k.frame(30, 40) + `<path d="M150,0 V60" stroke="${k.PAL.dark}" stroke-width="2"/>` + `<path d="M130,74 h40 l-8,-14 h-24Z" fill="${k.PAL.gold}"/><circle cx="150" cy="120" r="70" fill="#fff3b0" opacity=".25"/>`,
    subj: k.person({ x: 60, y: 236, legs: "sit", top: k.PAL.blue2, arms: ["hold", "hold"], mood: "happy", hair: "short", hc: k.PAL.hair.brown, beard: true })
      + k.person({ x: 150, y: 236, age: "kid", legs: "sit", top: k.PAL.gold, arms: ["hold", "hold"], mood: "eat", hair: "kid", hc: k.PAL.hair.brown })
      + k.person({ x: 240, y: 236, legs: "sit", top: k.PAL.red, arms: ["hold", "hold"], mood: "laugh", hair: "long", hc: k.PAL.hair.black })
      + h.table(14, 186, 272) + h.plate(60, 186, 56) + h.plate(150, 186, 56) + h.plate(240, 186, 56) + k.food.bread(106, 186, .45) + h.glass(196, 186, .45),
  })),
  cenar_2: S((k, h) => ({
    bg: h.restaurantBg(),
    subj: k.person({ x: 80, y: 236, legs: "sit", top: k.PAL.navy, arms: ["hold", "hold"], mood: "laugh", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[2] })
      + k.person({ x: 220, y: 236, legs: "sit", top: k.PAL.redD, dress: true, arms: ["hold", "hold"], mood: "happy", hair: "long", hc: k.PAL.hair.brown })
      + k.R(40, 184, 220, 16, k.PAL.white, 4) + k.P("M44,200 h212 l-6,36 h-200Z", k.PAL.white) + k.R(140, 200, 20, 36, k.PAL.wood, 2)
      + h.plate(90, 184, 56) + h.plate(210, 184, 56) + h.candle(150, 184) + h.wine(122, 184) + h.wine(178, 184),
  })),
  empezar_1: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.clk(110, 82, 40, 9, 0) + k.person({ x: 230, y: 236, top: k.PAL.teal, arms: ["wave", "down"], mood: "laugh", hair: "short", hc: k.PAL.hair.gray, glasses: true, beard: true })
      + k.person({ x: 70, y: 262, age: "kid", face: "back", top: k.PAL.red, hair: "kid", hc: k.PAL.hair.brown }) + k.person({ x: 150, y: 262, age: "kid", face: "back", top: k.PAL.purple, hair: "long", hc: k.PAL.hair.black })
      + k.R(20, 238, 190, 10, k.PAL.woodL, 3),
  })),
  empezar_2: S((k, h) => ({
    bg: k.bg.outdoor() + `<rect x="0" y="214" width="300" height="40" fill="${k.PAL.red}" opacity=".8"/><path d="M0,234 H300" stroke="#fff" stroke-width="2" opacity=".8"/>`,
    subj: k.L("M10,250 H290", k.PAL.white, 6) + k.person({ x: 60, y: 246, legs: "run", top: k.PAL.blue2, bottom: k.PAL.navy, arms: ["out", "out"], mood: "laugh", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[3] })
      + k.person({ x: 160, y: 246, legs: "run", top: k.PAL.gold, bottom: k.PAL.navy, arms: ["out", "out"], mood: "happy", hair: "pony", hc: k.PAL.hair.red })
      + h.flagStart(258, 250) + h.motion(30, 150, 1),
  })),
  terminar_1: S((k, h) => ({
    bg: h.office() + h.clk(150, 56, 22, 5, 0),
    subj: k.chair(73, 236, k.PAL.grayD) + k.person({ x: 100, y: 236, legs: "sit", top: k.PAL.purple, arms: ["up", "up"], mood: "laugh", hair: "bun", hc: k.PAL.hair.brown, skin: SK(k)[2] })
      + h.desk(30, 176, 250) + k.P("M170,176 h76 l-6,-8 h-64Z", k.PAL.gray) + k.R(168, 176, 80, 4, k.PAL.grayD, 1) + k.book(256, 176, 16, 30, k.PAL.teal),
  })),
  terminar_2: S((k, h) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 170, y: 236, age: "kid", s: 1.2, legs: "sit", top: k.PAL.red2, arms: ["down", "up"], mood: "laugh", hair: "kid", hc: k.PAL.hair.blond }) + h.table(30, 186, 240)
      + h.bowl(90, 186, k.PAL.blue2, k.PAL.white, 1.3) + h.spoon(130, 186, 30) + h.glass(240, 186, .6),
  })),
  cepillarse_los_dientes_1: S((k, h) => ({
    bg: h.bath() + h.mirror(206, 40, 66, 80) + h.towel(40, 110, 40, 60, k.PAL.teal),
    subj: k.person({ x: 140, y: 236, s: 1.05, top: k.PAL.blue2, arms: ["down", "mouth"], mood: "laugh", hair: "short", hc: k.PAL.hair.black, skin: SK(k)[3] })
      + h.toothbrush(172, 134, -80, k.PAL.green, .8) + h.bubbles([[156, 130, 3.5]]) + h.sink(140, 236, true, 54) + h.brushCup(206, 182),
  })),
  cepillarse_los_dientes_2: S((k, h) => ({
    bg: h.bath({ night: true, shelf: false }) + h.moonView(30, 30, 64, 56),
    subj: h.mirror(170, 24, 80, 64) + k.person({ x: 150, y: 196, age: "kid", s: 1.1, top: k.PAL.lilac, bottom: k.PAL.lilac, arms: ["down", "mouth"], mood: "laugh", hair: "kid", hc: k.PAL.hair.brown, skin: SK(k)[1] })
      + h.toothbrush(176, 102, -80, k.PAL.red2, .65) + h.bubbles([[162, 100, 3]]) + h.sink(150, 236, false, 52),
  })),
  todos_los_dias_1: S((k, h) => ({
    bg: k.bg.park(),
    subj: h.calendar(170, 34, 116, 7) + k.person({ x: 110, y: 236, legs: "run", top: k.PAL.red2, bottom: k.PAL.navy, arms: ["out", "out"], mood: "laugh", hair: "pony", hc: k.PAL.hair.brown }) + h.motion(40, 120, 1),
  })),
  todos_los_dias_2: S((k, h) => ({
    bg: k.bg.living({ frame: false }) + h.calendar(24, 40, 110, 7),
    subj: k.person({ x: 110, y: 236, top: k.PAL.gold, arms: ["down", "out"], mood: "happy", hair: "short", hc: k.PAL.hair.gray, glasses: true }) + h.wateringCan(170, 154, k.PAL.teal, true)
      + k.R(190, 192, 100, 10, k.PAL.woodL, 3) + h.potPlant(212, 192, false, .8) + h.potPlant(264, 192, false, .8) + k.R(200, 202, 8, 34, k.PAL.wood, 2) + k.R(272, 202, 8, 34, k.PAL.wood, 2),
  })),
  despertador_1: S((k, h) => ({
    bg: h.bedroom({ dawn: true }) + h.dim(.12),
    subj: h.lieBed(10, 236, 150, k.PAL.purple, { hair: "short", hc: k.PAL.hair.brown, mood: "sleep" }) + h.nightstand(214, 236, 64, 70) + h.alarm(214, 160, 1.45, k.PAL.red2, 6, 0, true),
  })),
  despertador_2: S((k, h) => ({
    bg: h.bedroom({ dawn: true }) + h.dim(.12),
    subj: h.lieBed(20, 236, 190, k.PAL.teal, { hair: "short", hc: k.PAL.hair.black, mood: "sleep", must: true, skin: k.PAL.skin[2] }) + h.zz(76, 112, 1) + h.nightstand(256, 236, 44, 54) + h.alarm(256, 176, .85, k.PAL.gold, 7, 0, true),
  })),
  ducha_1: S((k, h) => ({
    bg: h.bath({ sx: 216, sy: 70 }) + h.towel(226, 130, 44, 70, k.PAL.red),
    subj: h.showerHead(110) + h.water(110, 76, 220, 7) + h.tray(20, 200) + k.R(20, 30, 200, 6, k.PAL.grayD, 2) + k.R(20, 30, 6, 202, k.PAL.grayD, 2) + k.R(214, 30, 6, 202, k.PAL.grayD, 2)
      + k.D(`<rect x="26" y="36" width="188" height="190" fill="#ffffff" opacity=".22"/><path d="M40,60 l30,-20 M40,90 l60,-50 M180,200 l26,-20" stroke="#fff" stroke-width="4" opacity=".7"/>`) + k.R(60, 120, 20, 6, k.PAL.grayD, 1) + k.R(62, 100, 10, 20, k.PAL.teal, 3),
  })),
  ducha_2: S((k, h) => ({
    bg: k.bg.beach() + h.umbrella(250, 232, k.PAL.red2),
    subj: h.beachShower(170, 236) + h.water(104, 60, 214, 6, .9) + k.person({ x: 110, y: 230, top: k.PAL.blue2, bottom: k.PAL.blue2, shoes: k.PAL.skin[1], skin: SK(k)[1], arms: ["up", "up"], mood: "laugh", hair: "pony", hc: k.PAL.hair.blond, dress: false }),
  })),
  jabon_1: S((k, h) => ({
    bg: h.bath() + h.mirror(116, 20, 70, 70) + h.towel(230, 120, 40, 60, k.PAL.gold),
    subj: h.sink(150, 236, false, 0) + k.E(110, 124, 26, 6, k.PAL.grayL) + h.soap(110, 124, k.PAL.rose, true) + h.brushCup(196, 126),
  })),
  jabon_2: S((k, h) => ({
    bg: h.bath({ shelf: true }),
    subj: k.person({ x: 230, y: 236, top: k.PAL.orange, arms: ["out", "down"], mood: "laugh", hair: "short", hc: k.PAL.hair.brown, skin: SK(k)[2] }) + k.dog(120, 196, .9, k.PAL.gold, k.PAL.brown) + h.bathtub(30, 236, 180)
      + h.bubbles([[60, 160, 12], [86, 152, 10], [150, 156, 12], [176, 162, 10], [120, 92, 8], [136, 78, 6], [104, 70, 5]]) + h.soap(178, 168, k.PAL.rose, false),
  })),
  toalla_1: S((k, h) => ({
    bg: h.bath() + h.sink(60, 236, false, 30) + k.L("M206,96 h70", k.PAL.grayD, 6),
    subj: k.person({ x: 170, y: 236, s: 1.05, top: k.PAL.blue2, arms: ["hold", "hold"], mood: "happy", hair: "long", hc: k.PAL.hair.black, skin: SK(k)[2] })
      + k.R(136, 132, 68, 50, k.PAL.red, 6) + k.line("M140,170 h60 M140,176 h60", "#ffffffaa", 3) + k.C(146, 150, 7, SK(k)[2]) + k.C(194, 150, 7, SK(k)[2]) + h.drops([[130, 190], [210, 186], [150, 200]]),
  })),
  toalla_2: S((k, h) => ({
    bg: k.bg.beach() + h.umbrella(60, 232, k.PAL.teal),
    subj: h.beachTowel(190, 244, k.PAL.gold, k.PAL.red) + k.person({ x: 130, y: 236, top: k.PAL.red2, bottom: k.PAL.navy, shoes: k.PAL.skin[2], skin: SK(k)[2], arms: ["down", "front"], mood: "laugh", hair: "short", hc: k.PAL.hair.black, hat: "sun" })
      + k.R(150, 140, 40, 18, k.PAL.blue2, 8) + k.line("M156,140 v18 M176,140 v18", "#fff", 3),
  })),
  cepillo_de_dientes_1: S((k, h) => ({
    bg: h.bath() + h.towel(230, 120, 40, 60, k.PAL.teal),
    subj: h.sink(150, 236, false, 0) + h.toothbrush(136, 112, -18, k.PAL.red2, 1.3) + h.toothbrush(164, 112, 18, k.PAL.blue2, 1.3) + h.toothbrush(150, 110, 0, k.PAL.green, 1.75) + k.P("M126,126 h48 l-6,-40 h-36Z", k.PAL.gold),
  })),
  cepillo_de_dientes_2: S((k, h) => ({
    bg: h.bedroom({ wx: 214 }),
    subj: h.suitcase(130, 236) + k.person({ x: 240, y: 236, top: k.PAL.teal, arms: ["out", "down"], mood: "happy", hair: "bun", hc: k.PAL.hair.red }) + h.toothbrush(172, 148, -60, k.PAL.green, 1.6),
  })),
  despierto_1: S((k, h) => ({
    bg: h.nightBedroom({ frame: true }) + k.L("M150,0 V40", k.PAL.dark, 2) + k.C(128, 54, 8, k.PAL.gold) + k.C(150, 60, 8, k.PAL.rose) + k.C(172, 54, 8, k.PAL.blueL) + k.L("M124,46 Q150,30 176,46", k.PAL.dark, 2),
    subj: k.person({ x: 150, y: 196, age: "kid", s: .95, top: k.PAL.blueL, arms: ["up", "up"], mood: "laugh", hair: "kid", hc: k.PAL.hair.blond }) + h.crib(85, 236, 130),
  })),
  despierto_2: S((k, h) => ({
    bg: k.bg.living() + h.dim(.25),
    subj: k.E(200, 230, 64, 14, k.PAL.red2) + h.sleepDog(200, 236, .9, k.PAL.brown) + h.zz(244, 120, .9) + k.cat(86, 236, 1.2, k.PAL.gray) + k.line("M60,140 l-8,-8 M112,140 l8,-8", k.PAL.ink, 2),
  })),
  dormido_1: S((k, h) => ({
    bg: k.bg.living({ frame: true }) + k.lamp(274, 236),
    subj: k.sofa(40, 236, 200, k.PAL.blue2) + k.person({ x: 140, y: 228, legs: "sit", top: k.PAL.tan, arms: ["hold", "hold"], mood: "sleep", hair: "bald", hc: k.PAL.hair.white, must: true }) + h.newspaper(140, 196, 66, 42) + h.zz(168, 92, 1),
  })),
  dormido_2: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: k.person({ x: 150, y: 236, age: "kid", s: 1.2, legs: "sit", top: k.PAL.pink, arms: ["hold", "hold"], mood: "sleep", hair: "long", hc: k.PAL.hair.brown }) + h.schoolDesk(80, 236, 140) + h.openBook(130, 162, 50, k.PAL.blue) + h.zz(184, 96, 1),
  })),
  mojado_1: S((k, h) => ({
    bg: h.bath() + h.showerHead(-10) + h.tray(0, 70) + h.towel(230, 110, 40, 60, k.PAL.teal),
    subj: k.person({ x: 150, y: 236, s: 1.1, top: k.PAL.purple, arms: ["head", "down"], mood: "wow", hair: "long", hc: k.PAL.hair.brown, skin: SK(k)[1] }) + k.R(118, 128, 64, 14, k.PAL.gold, 7)
      + h.drops([[116, 120, 1.3], [184, 120, 1.3], [110, 146, 1.2], [190, 146, 1.2], [124, 96], [176, 96], [150, 72]]),
  })),
  mojado_2: S((k, h) => ({
    bg: h.cloudy() + h.rain() + h.puddle(150, 250, 180),
    subj: k.dog(150, 236, 1.2, k.PAL.brown, k.PAL.brownD) + h.drops([[100, 140, 1.4], [200, 140, 1.4], [112, 190, 1.2], [188, 190, 1.2], [150, 88, 1.2], [126, 70], [174, 70]]),
  })),
  normalmente_1: S((k, h) => ({
    bg: k.bg.street(),
    subj: h.bike(170, 250, k.PAL.teal, 1.3) + k.person({ x: 76, y: 250, top: k.PAL.orange, bottom: k.PAL.navy, arms: ["down", "out"], mood: "laugh", hair: "short", hc: k.PAL.hair.brown, skin: SK(k)[2] })
      + k.R(48, 168, 22, 30, k.PAL.brownD, 4),
  })),
  normalmente_2: S((k, h) => ({
    bg: k.bg.room({ wall: k.PAL.wall2, window: false }) + h.moonView(206, 36) + h.clk(150, 60, 24, 9, 0),
    subj: k.person({ x: 150, y: 236, legs: "sit", top: k.PAL.blue, arms: ["hold", "hold"], mood: "eat", hair: "pony", hc: k.PAL.hair.black, skin: SK(k)[3] }) + h.table(40, 186, 220) + h.plate(150, 186, 70) + k.food.egg(150, 180, .5) + h.glass(214, 186, .5) + h.candle(90, 186),
  })),
  ya_1: S((k, h) => ({
    bg: k.bg.street(),
    subj: h.busStop(290, 250) + h.bus(118, 250, k.PAL.red2, [null, { hair: "short", hc: k.PAL.hair.brown }, null, null], { door: "#4a3a33" })
      + k.person({ x: 262, y: 262, s: .85, top: k.PAL.gold, arms: ["point", "down"], mood: "laugh", hair: "long", hc: k.PAL.hair.blond }),
  })),
  ya_2: S((k, h) => ({
    bg: k.bg.kitchen(),
    subj: h.counter(20, 160, 168) + h.stove(90, 168) + h.pot(90, 164, k.PAL.red2, true) + k.person({ x: 222, y: 236, top: k.PAL.teal, arms: ["wave", "hip"], mood: "laugh", hair: "short", hc: k.PAL.hair.black, beard: true, skin: SK(k)[3] }) + k.R(200, 150, 44, 64, k.PAL.white, 8),
  })),
  mientras_1: S((k, h) => ({
    bg: h.bath({ sx: 220, sy: 80 }) + h.towel(226, 130, 44, 70, k.PAL.purple),
    subj: h.showerHead(80) + h.water(80, 76, 226, 6) + h.tray(10, 150) + k.person({ x: 86, y: 230, top: k.PAL.skin[0], bottom: k.PAL.skin[0], shoes: k.PAL.skin[0], arms: ["out", "head"], mood: "laugh", hair: "bun", hc: k.PAL.hair.red })
      + h.notes([[160, 120], [184, 92, .9], [204, 124, .8], [176, 150, .7]], k.PAL.purple) + h.bubbles([[70, 82, 6], [94, 76, 5]]),
  })),
  mientras_2: S((k, h) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 100, y: 236, top: k.PAL.red, arms: ["down", "out"], mood: "laugh", hair: "long", hc: k.PAL.hair.brown }) + h.counter(10, 280, 168) + h.stove(160, 168) + h.pot(160, 164, k.PAL.blue2, true) + h.spoon(150, 140, 20)
      + h.radio(246, 160, k.PAL.red2) + h.notes([[222, 92], [250, 70, .9], [272, 96, .8]], k.PAL.navy),
  })),
  se_1: S((k, h) => ({
    bg: h.bedroom({ wx: 30 }),
    subj: k.R(156, 24, 120, 170, k.PAL.woodLL, 12) + k.R(164, 32, 104, 154, k.PAL.blueL, 8) + k.person({ x: 216, y: 230, s: .85, face: "front", top: k.PAL.red2, arms: ["down", "down"], mood: "laugh", hair: "long", hc: k.PAL.hair.black, dress: true }) + k.line("M180,52 l14,-12 M180,72 l28,-26", "#ffffffcc", 3) + k.R(150, 186, 132, 50, k.PAL.woodL, 4)
      + k.person({ x: 90, y: 236, s: 1.05, top: k.PAL.red2, arms: ["down", "hip"], mood: "laugh", hair: "long", hc: k.PAL.hair.black, dress: true }),
  })),
  se_2: S((k, h) => ({
    bg: h.hall(),
    subj: k.person({ x: 140, y: 236, s: 1.05, top: k.PAL.green, bottom: k.PAL.dark, arms: ["up", "up"], mood: "laugh", hair: "short", hc: k.PAL.hair.brown, must: true }) + h.hat(140, 92, k.PAL.brownD),
  })),
  vamos_1: S((k, h) => ({
    bg: h.hall() + h.clk(150, 56, 22, 8, 50),
    subj: k.person({ x: 90, y: 236, s: 1.05, top: k.PAL.red, arms: ["hip", "wave"], mood: "angry", hair: "bun", hc: k.PAL.hair.brown, skin: SK(k)[2] })
      + h.backpack(196, 172, k.PAL.blue2) + k.person({ x: 210, y: 236, age: "kid", top: k.PAL.gold, arms: ["down", "down"], mood: "tired", hair: "kid", hc: k.PAL.hair.black, skin: SK(k)[2] }),
  })),
  vamos_2: S((k, h) => ({
    bg: k.bg.park(),
    subj: k.person({ x: 70, y: 236, age: "kid", s: 1.1, legs: "walk", top: k.PAL.orange, bottom: k.PAL.blue, arms: ["down", "point"], mood: "laugh", hair: "kid", hc: k.PAL.hair.red })
      + k.person({ x: 176, y: 236, top: k.PAL.blue2, legs: "walk", arms: ["down", "front"], mood: "laugh", hair: "pony", hc: k.PAL.hair.black, skin: SK(k)[3] }) + k.dog(254, 236, .75, k.PAL.tan, k.PAL.brown) + h.leash([216, 156], [240, 190]) + k.R(236, 186, 36, 6, k.PAL.red2, 3),
  })),
  a_que_hora_1: S((k, h) => ({
    bg: k.bg.classroom(),
    subj: h.clk(110, 82, 36, 9, 0) + k.person({ x: 220, y: 236, age: "kid", s: 1.2, top: k.PAL.blue2, arms: ["point", "down"], mood: "wow", hair: "pony", hc: k.PAL.hair.brown, skin: SK(k)[1] }) + h.qmark(264, 96, 46) + h.backpack(266, 236, k.PAL.red2),
  })),
  a_que_hora_2: S((k, h) => ({
    bg: `<rect width="300" height="300" fill="${k.PAL.wall3}"/><rect y="236" width="300" height="64" fill="${k.PAL.grayD}"/><rect y="214" width="300" height="22" fill="${k.PAL.gold}" opacity=".8"/>`,
    subj: h.trainBoard(16, 30, ["MADRID  ?", "SEVILLA  ?"]) + h.train(-70, 222, k.PAL.red2) + k.person({ x: 230, y: 236, s: 1.05, top: k.PAL.purple, arms: ["point", "down"], mood: "wow", hair: "short", hc: k.PAL.hair.brown, glasses: true }) + h.qmark(270, 90, 46)
      + k.R(160, 186, 40, 50, k.PAL.blue, 6) + k.L("M172,186 v-14 h16 v14", k.PAL.dark, 3),
  })),
};
