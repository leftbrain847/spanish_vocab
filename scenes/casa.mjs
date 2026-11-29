// En casa: 50 words, 100 scenes. Helpers first (built only from kit primitives, so stickers get a clean border).

const H = (k) => {
  const P = k.PAL, h = {};
  const D = k.D;

  // ---------- small effects ----------
  h.glow = (x, y, r, c = P.sun, o = .4) => D(`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`);
  h.spark = (x, y, s = 1, c = P.white) => D(`<path d="M${x},${y - 10 * s} Q${x + 1.6 * s},${y - 1.6 * s} ${x + 10 * s},${y} Q${x + 1.6 * s},${y + 1.6 * s} ${x},${y + 10 * s} Q${x - 1.6 * s},${y + 1.6 * s} ${x - 10 * s},${y} Q${x - 1.6 * s},${y - 1.6 * s} ${x},${y - 10 * s}Z" fill="${c}"/>`);
  h.zzz = (x, y, c = P.navy) => k.text(x, y, "z", 15, c) + k.text(x + 13, y - 15, "z", 20, c) + k.text(x + 28, y - 34, "Z", 26, c);
  h.note = (x, y, c = P.ink) => D(`<path d="M${x + 5},${y} V${y - 22} l11,5" stroke="${c}" stroke-width="2.8" fill="none" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="6.5" ry="4.8" fill="${c}" transform="rotate(-20 ${x} ${y})"/>`);
  h.arrow = (x1, y1, x2, y2, c = P.white, w = 6) => {
    const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return k.L(`M${x1},${y1} L${x2},${y2}`, c, w) + k.g(`rotate(${a} ${x2} ${y2})`, k.P(`M${x2 + 14},${y2} L${x2 - 4},${y2 - 12} L${x2 - 4},${y2 + 12}Z`, c));
  };
  h.motion = (d, c = P.ink) => k.line(d, c, 2.2);
  h.drop = (x, y, s = 1, c = P.blue2) => k.P(`M${x},${y - 9 * s} Q${x + 7 * s},${y} ${x},${y + 4 * s} Q${x - 7 * s},${y} ${x},${y - 9 * s}Z`, c);
  h.arm = (sx, sy, hx, hy, top, skin = P.skin[0], w = 11) => k.L(`M${sx},${sy} L${hx},${hy}`, top, w) + k.C(hx, hy, 6, skin);
  h.heart = (x, y, s = 1, c = P.pink) => k.P(`M${x},${y + 10 * s} C${x - 16 * s},${y - 2 * s} ${x - 10 * s},${y - 16 * s} ${x},${y - 7 * s} C${x + 10 * s},${y - 16 * s} ${x + 16 * s},${y - 2 * s} ${x},${y + 10 * s}Z`, c);

  // ---------- windows & doors ----------
  // o: night, rain, snow, view (colour), inside (extra shapes drawn in the pane), sash (0..1 open casements), sill
  h.win = (x, y, w = 80, hh = 70, o = {}) => {
    const fr = o.frame || P.paper, view = o.view || (o.night ? P.navy : o.rain ? P.gray : P.sky);
    let g = k.R(x, y, w, hh, fr, 4) + k.R(x + 6, y + 6, w - 12, hh - 12, view, 1);
    if (o.hills) g += D(`<path d="M${x + 6},${y + hh - 6 - hh * .28} Q${x + w * .35},${y + hh - 6 - hh * .45} ${x + w * .6},${y + hh - 6 - hh * .28} T${x + w - 6},${y + hh - 6 - hh * .3} V${y + hh - 6} H${x + 6}Z" fill="${P.grass}"/>`);
    if (o.sun) g += D(`<circle cx="${x + w * .74}" cy="${y + hh * .3}" r="${Math.min(w, hh) * .13}" fill="${P.sun}"/>`);
    if (o.night) g += D(`<circle cx="${x + w * .72}" cy="${y + hh * .3}" r="${Math.min(w, hh) * .11}" fill="${P.cloud}"/>` + [[.25, .25], [.4, .55], [.18, .7], [.55, .2], [.85, .62]].map(([a, b]) => `<circle cx="${x + w * a}" cy="${y + hh * b}" r="1.8" fill="${P.white}"/>`).join(""));
    if (o.rain) g += D(`<ellipse cx="${x + w * .4}" cy="${y + 14}" rx="${w * .3}" ry="9" fill="${P.grayD}"/>`) + k.line([...Array(Math.round(w / 12))].map((_, i) => `M${x + 12 + i * 12},${y + 24 + (i % 2) * 8} l-5,12`).join(" ") + " " + [...Array(Math.round(w / 12))].map((_, i) => `M${x + 16 + i * 12},${y + hh * .6 + (i % 2) * 6} l-5,12`).join(" "), P.white, 2);
    if (o.snow) g += D([...Array(14)].map((_, i) => `<circle cx="${x + 10 + (i * 37) % (w - 20)}" cy="${y + 10 + (i * 23) % (hh - 20)}" r="2.6" fill="${P.white}"/>`).join(""));
    if (o.inside) g += o.inside;
    if (o.sash === undefined) g += k.R(x + w / 2 - 2, y + 6, 4, hh - 12, fr, 1) + k.R(x + 6, y + hh / 2 - 2, w - 12, 4, fr, 1);
    else {
      const sw = w / 2 - 6, f = o.sash, d = (1 - f) * 12;
      const sash = (hx, dir) => {
        const fx = hx + dir * sw * f;
        return k.P(`M${hx},${y + 6} L${fx},${y + 6 - d} L${fx},${y + hh - 6 + d} L${hx},${y + hh - 6}Z`, fr)
          + D(`<path d="M${hx + dir * 5},${y + 12} L${fx - dir * 5},${y + 12 - d} L${fx - dir * 5},${y + hh - 12 + d} L${hx + dir * 5},${y + hh - 12}Z" fill="${P.blueL}" opacity=".8"/>`);
      };
      g += sash(x + 6, 1) + sash(x + w - 6, -1);
    }
    if (o.sill !== false) g += k.R(x - 8, y + hh - 3, w + 16, 8, P.woodLL, 2);
    return g;
  };
  h.door = (x, base, w = 70, hh = 140, c = P.woodL) => k.R(x, base - hh, w, hh, c, 3)
    + D(`<rect x="${x + w * .16}" y="${base - hh + hh * .08}" width="${w * .68}" height="${hh * .36}" rx="3" fill="${P.white}" opacity=".22"/><rect x="${x + w * .16}" y="${base - hh * .5}" width="${w * .68}" height="${hh * .4}" rx="3" fill="${P.white}" opacity=".22"/>`)
    + k.C(x + w * .83, base - hh * .48, Math.max(3, w * .055), P.gold);
  // open door: the opening (inside colour + view shapes) and the panel swung out on one side
  h.doorOpen = (x, base, w, hh, c = P.woodL, o = {}) => {
    const t = base - hh, sw = o.sw ?? 34, right = o.side !== "left";
    let g = k.R(x - 7, t - 7, w + 14, hh + 7, o.frame || P.paper, 3) + k.R(x, t, w, hh, o.inside || P.dark, 1) + (o.view || "");
    const hx = right ? x + w : x, fx = right ? x + w + sw : x - sw;
    g += k.P(`M${hx},${t} L${fx},${t - 12} L${fx},${base + 7} L${hx},${base}Z`, c)
      + D(`<path d="M${hx + (right ? 6 : -6)},${t + 14} L${fx - (right ? 6 : -6)},${t + 4} L${fx - (right ? 6 : -6)},${base - 12} L${hx + (right ? 6 : -6)},${base - 14}Z" fill="${P.white}" opacity=".2"/>`)
      + k.C(fx + (right ? -8 : 8), t + hh * .52, 4, P.gold);
    return g;
  };
  h.outsideView = (x, t, w, hh) => D(`<rect x="${x}" y="${t}" width="${w}" height="${hh}" fill="${P.sky}"/><path d="M${x},${t + hh * .7} Q${x + w * .5},${t + hh * .6} ${x + w},${t + hh * .68} V${t + hh} H${x}Z" fill="${P.grass}"/><circle cx="${x + w * .7}" cy="${t + hh * .22}" r="${w * .12}" fill="${P.sun}"/>`);

  // ---------- buildings ----------
  h.house = (x, base, w = 160, hh = 110, o = {}) => {
    const wall = o.wall || P.cream, roof = o.roof || P.red, door = o.door || P.wood;
    let g = k.R(x + w * .7, base - hh - hh * .5, 18, hh * .45, P.redD, 2);
    g += k.R(x, base - hh, w, hh, wall, 2);
    g += k.P(`M${x - 16},${base - hh + 4} L${x + w / 2},${base - hh - hh * .62} L${x + w + 16},${base - hh + 4}Z`, roof);
    const dw = w * .22, dh = hh * .58;
    g += h.door(x + w / 2 - dw / 2, base, dw, dh, door);
    const ww = w * .22, wh = hh * .34, wy = base - hh * .8;
    g += h.win(x + w * .07, wy, ww, wh, { sill: false }) + h.win(x + w * .93 - ww, wy, ww, wh, { sill: false });
    return g;
  };
  h.building = (x, base, w, floors, c, o = {}) => {
    const fh = o.fh || 38, top = base - floors * fh - 10, cols = o.cols || 3;
    let g = k.R(x, top, w, base - top, c, 3) + k.R(x - 5, top - 6, w + 10, 9, o.roof || P.grayD, 2);
    const gap = 10, ww = (w - gap * (cols + 1)) / cols, wh = fh - 14;
    for (let f = 0; f < floors; f++) for (let i = 0; i < cols; i++) {
      const wx = x + gap + i * (ww + gap), wy = base - (f + 1) * fh + 4;
      if (f === 0 && i === Math.floor(cols / 2) && o.door !== false) { g += k.R(wx, base - fh + 6, ww, fh - 6, P.wood, 2) + k.C(wx + ww - 6, base - fh / 2 + 4, 2.5, P.gold); continue; }
      const lit = o.lit && o.lit[0] === f && o.lit[1] === i;
      g += k.R(wx, wy, ww, wh, P.paper, 2) + k.R(wx + 3, wy + 3, ww - 6, wh - 6, lit ? P.sun : (o.glass || P.blueL), 1);
    }
    return g;
  };
  h.bwin = (x, base, w, f, i, o = {}) => { const fh = o.fh || 38, cols = o.cols || 3, gap = 10, ww = (w - gap * (cols + 1)) / cols; return { wx: x + gap + i * (ww + gap), wy: base - (f + 1) * fh + 4, ww, wh: fh - 14 }; };
  h.balcony = (x, y, w, c = P.white) => k.R(x - 6, y, w + 12, 10, P.grayL, 2)
    + k.R(x - 4, y - 46, w + 8, 6, c, 3) + [...Array(Math.floor(w / 16) + 1)].map((_, i) => k.R(x + i * (w / Math.floor(w / 16)) - 2, y - 42, 4, 42, c, 1)).join("");

  // ---------- kitchen ----------
  h.fridge = (x, base, w = 90, hh = 170, o = {}) => {
    const t = base - hh;
    if (!o.open) return k.R(x, t, w, hh, P.white, 10) + k.line(`M${x + 4},${t + hh * .36} H${x + w - 4}`, P.grayL, 3) + k.R(x + w - 14, t + 16, 6, 30, P.grayL, 3) + k.R(x + w - 14, t + hh * .36 + 14, 6, 40, P.grayL, 3);
    let g = k.R(x, t, w, hh, P.grayL, 10) + k.R(x + 7, t + 7, w - 14, hh - 14, P.wallBlue, 6);
    g += D(`<rect x="${x + 7}" y="${t + 7}" width="${w - 14}" height="${hh * .3}" rx="6" fill="${P.white}" opacity=".5"/>`);
    [.34, .6, .84].forEach(q => g += k.R(x + 7, t + hh * q, w - 14, 4, P.white, 1));
    const fx = x + w + 34;
    g += k.P(`M${x + w},${t} L${fx},${t - 12} L${fx},${base + 8} L${x + w},${base}Z`, P.white)
      + k.line(`M${x + w + 6},${t + hh * .3} L${fx - 6},${t + hh * .3 - 8} M${x + w + 6},${t + hh * .6} L${fx - 6},${t + hh * .6 - 4} M${x + w + 6},${t + hh * .85} L${fx - 6},${t + hh * .85 - 2}`, P.grayL, 3);
    return g;
  };
  h.fridgeShelf = (base, hh, q) => base - hh + hh * q;   // shelf tops at q = .34, .6, .84 (items sit on these)
  h.milk = (x, base, s = 1) => k.R(x - 13 * s, base - 40 * s, 26 * s, 40 * s, P.white, 2) + k.P(`M${x - 13 * s},${base - 40 * s} L${x},${base - 52 * s} L${x + 13 * s},${base - 40 * s}Z`, P.cloud)
    + k.R(x - 3 * s, base - 58 * s, 6 * s, 7 * s, P.blue2, 1) + D(`<rect x="${x - 13 * s}" y="${base - 28 * s}" width="${26 * s}" height="${12 * s}" fill="${P.blue2}"/><circle cx="${x - 5 * s}" cy="${base - 34 * s}" r="${3 * s}" fill="${P.ink}" opacity=".7"/>`);
  h.oven = (x, base, w = 120, hh = 110, o = {}) => {
    const t = base - hh;
    let g = k.R(x, t, w, hh, P.grayL, 5) + k.R(x - 3, t - 8, w + 6, 10, P.grayD, 3);
    g += [.2, .4, .6, .8].map(q => k.C(x + w * q, t + 12, 5, P.dark)).join("");
    const wx = x + 14, wy = t + 34, ww = w - 28, wh = hh - 48;
    if (o.openDoor) {
      g += k.R(wx - 4, wy - 4, ww + 8, wh + 8, P.ink, 4) + D(`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="${P.orange}" opacity=".5"/>`) + k.line(`M${wx + 4},${wy + wh * .6} H${wx + ww - 4}`, P.gray, 2.5)
        + k.P(`M${x + 4},${base - 8} L${x + w - 4},${base - 8} L${x + w + 14},${base + 16} L${x - 14},${base + 16}Z`, P.grayL)
        + k.R(x + 24, base + 6, w - 48, 5, P.grayD, 2);
      return g;
    }
    g += k.R(x + 16, t + 24, w - 32, 5, P.grayD, 2) + k.R(wx, wy, ww, wh, P.dark, 4);
    if (o.on) g += D(`<rect x="${wx + 4}" y="${wy + 4}" width="${ww - 8}" height="${wh - 8}" rx="3" fill="${P.orange}" opacity=".6"/>`) + k.line(`M${wx + 8},${wy + wh - 8} q${ww / 8},-6 ${ww / 4},0 t${ww / 4},0 t${ww / 4},0`, P.red2, 3);
    return g;
  };
  h.ovenWin = (x, base, w = 120, hh = 110) => ({ wx: x + 14, wy: base - hh + 34, ww: w - 28, wh: hh - 48 });
  h.glass = (x, y, w, hh) => D(`<path d="M${x + 8},${y + hh - 6} L${x + w * .45},${y + 6} M${x + w * .3},${y + hh - 6} L${x + w * .65},${y + 6}" stroke="${P.white}" stroke-width="3" opacity=".3"/>`);
  h.pot = (x, y, c = P.red2, steam = true) => k.R(x - 40, y - 26, 12, 6, P.dark, 3) + k.R(x + 28, y - 26, 12, 6, P.dark, 3) + k.R(x - 30, y - 34, 60, 34, c, 6) + k.E(x, y - 35, 33, 6, P.grayD) + k.C(x, y - 42, 4.5, P.dark)
    + (steam ? k.line(`M${x - 12},${y - 50} q-6,-8 0,-16 q6,-8 0,-16 M${x + 10},${y - 50} q-6,-8 0,-16 q6,-8 0,-16`, P.white, 3) : "");
  h.counter = (x, base, w, hh = 88, o = {}) => {
    let g = k.R(x, base - hh, w, hh, o.c || P.woodLL, 3);
    const n = Math.max(1, Math.round(w / 60)), dw = w / n;
    for (let i = 0; i < n; i++) g += D(`<rect x="${x + i * dw + 6}" y="${base - hh + 12}" width="${dw - 12}" height="${hh - 20}" rx="3" fill="none" stroke="${P.wood}" stroke-width="2" opacity=".55"/>`) + k.C(x + i * dw + dw - 15, base - hh + 26, 3, P.wood);
    g += k.R(x - 5, base - hh - 9, w + 10, 11, o.top || P.grayL, 3);
    return g;
  };
  h.tap = (x, top) => k.R(x - 8, top - 8, 16, 8, P.gray, 2) + k.L(`M${x},${top - 6} V${top - 36} q0,-9 11,-9 h12 v7`, P.gray, 5);
  h.plates = (x, base, n = 4, w = 56, c = P.white) => [...Array(n)].map((_, i) => k.R(x - w / 2, base - (i + 1) * 6.5, w, 5.5, c, 2.7)).join("");
  h.plateFront = (x, y, r = 22, c = P.white, rim = P.blue2) => k.C(x, y, r, c) + D(`<circle cx="${x}" cy="${y}" r="${r * .7}" fill="none" stroke="${rim}" stroke-width="2"/>`);
  h.mug = (x, base, c = P.red, s = 1, steam = false) => k.L(`M${x + 11 * s},${base - 18 * s} q10,0 9,8 q-1,7 -10,6`, c, 4 * s) + k.R(x - 12 * s, base - 26 * s, 24 * s, 26 * s, c, 5 * s)
    + (steam ? k.line(`M${x - 4},${base - 32 * s} q-5,-6 0,-12 q5,-6 0,-12 M${x + 6},${base - 32 * s} q-5,-6 0,-12 q5,-6 0,-12`, P.white, 2.5) : "");
  h.moka = (x, base) => k.P(`M${x - 16},${base} L${x - 12},${base - 22} H${x + 12} L${x + 16},${base}Z`, P.gray) + k.P(`M${x - 13},${base - 24} L${x - 16},${base - 48} H${x + 16} L${x + 13},${base - 24}Z`, P.grayL) + k.P(`M${x - 6},${base - 48} L${x},${base - 56} L${x + 6},${base - 48}Z`, P.dark) + k.L(`M${x + 16},${base - 44} q12,4 4,18`, P.dark, 4);
  h.jar = (x, base, w, hh, c) => k.R(x - w / 2, base - hh, w, hh, P.cloud, 5) + D(`<rect x="${x - w / 2 + 4}" y="${base - hh * .7}" width="${w - 8}" height="${hh * .7 - 4}" rx="3" fill="${c}"/>`) + k.R(x - w / 2 - 2, base - hh - 7, w + 4, 8, P.red2, 3);
  h.pan = (x, y, r = 18, c = P.dark) => k.L(`M${x},${y - r} V${y - r - 22}`, P.wood, 5) + k.C(x, y, r, c) + D(`<circle cx="${x}" cy="${y}" r="${r * .7}" fill="${P.grayD}"/>`);
  h.bowl = (x, base, c = P.teal, fruit = true) => (fruit ? k.food.apple(x - 16, base - 26, .42, P.red2) + k.food.apple(x + 14, base - 28, .42, P.green) + k.food.banana(x, base - 26, .5) : "") + k.P(`M${x - 38},${base - 26} h76 q-4,26 -38,26 q-34,0 -38,-26Z`, c);
  h.pizza = (x, y) => k.R(x - 58, y - 3, 116, 7, P.gray, 3) + k.E(x, y - 8, 50, 11, P.tan) + D(`<ellipse cx="${x}" cy="${y - 10}" rx="42" ry="7.5" fill="${P.red2}"/><ellipse cx="${x}" cy="${y - 11}" rx="36" ry="5.5" fill="${P.gold}"/>` + [[-20, -10], [0, -13], [18, -10], [-6, -8], [30, -11]].map(([a, b]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="5" ry="2.6" fill="${P.redD}"/>`).join(""));
  h.mitt = (x, y, c = P.red) => k.E(x, y, 11, 13, c) + k.E(x - 9, y - 4, 5, 8, c, -30);
  h.kitchenBg = (o = {}) => `<rect width="300" height="300" fill="${o.wall || P.wallBlue}"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 30},150 V236" stroke="#fff" stroke-width="1.5" opacity=".6"/>`).join("")
    + `<path d="M0,150 H300 M0,180 H300 M0,210 H300" stroke="#fff" stroke-width="1.5" opacity=".6"/>` + k.R(0, 236, 300, 64, P.tile, 0) + (o.win === false ? "" : k.window(o.wx ?? 210, o.wy ?? 30, 70, 56, o.night ? P.navy : P.sky));

  // ---------- bathroom ----------
  h.bathBg = (o = {}) => `<rect width="300" height="300" fill="${o.wall || P.blueL}"/>` + [...Array(11)].map((_, i) => `<path d="M${i * 30},0 V236" stroke="#fff" stroke-width="1.5" opacity=".45"/>`).join("")
    + [...Array(8)].map((_, i) => `<path d="M0,${i * 30 + 26} H300" stroke="#fff" stroke-width="1.5" opacity=".45"/>`).join("") + k.R(0, 236, 300, 64, P.grayL, 0)
    + [...Array(6)].map((_, i) => `<path d="M${i * 60},236 l-20,64" stroke="#fff" stroke-width="1.5" opacity=".5"/>`).join("");
  h.tub = (x, base, w = 170, hh = 64, c = P.white) => k.R(x + 12, base - 14, 16, 14, P.gold, 4) + k.R(x + w - 28, base - 14, 16, 14, P.gold, 4) + k.R(x, base - hh, w, hh - 10, c, 20) + k.R(x - 6, base - hh - 4, w + 12, 13, c, 6);
  h.tubTap = (x, top) => k.L(`M${x},${top} V${top - 30} q0,-9 -11,-9 h-10`, P.gray, 5) + k.C(x + 12, top - 18, 5, P.gray);
  h.duck = (x, base, s = 1) => k.E(x, base - 10 * s, 17 * s, 10 * s, P.gold) + k.C(x + 9 * s, base - 25 * s, 8.5 * s, P.gold) + k.P(`M${x + 16 * s},${base - 26 * s} l${9 * s},${2 * s} l${-9 * s},${4 * s}Z`, P.orange) + D(`<circle cx="${x + 11 * s}" cy="${base - 27 * s}" r="${1.6 * s}" fill="${P.ink}"/>`);
  h.bubbles = (pts) => pts.map(([x, y, r]) => k.C(x, y, r, P.white)).join("");
  h.basin = (x, base) => k.R(x - 11, base - 78, 22, 78, P.white, 5) + k.P(`M${x - 42},${base - 100} h84 q0,32 -42,32 q-42,0 -42,-32Z`, P.white) + k.R(x - 46, base - 106, 92, 9, P.white, 4) + k.L(`M${x},${base - 106} V${base - 122} q0,-7 9,-7 h7`, P.gray, 5) + k.C(x - 14, base - 112, 4, P.gray);
  h.mirror = (x, y, w, hh, o = {}) => k.R(x, y, w, hh, o.frame || P.woodL, Math.min(w, hh) * .2) + k.R(x + 7, y + 7, w - 14, hh - 14, P.cloud, Math.min(w, hh) * .16)
    + D(`<rect x="${x + 7}" y="${y + 7}" width="${w - 14}" height="${hh - 14}" rx="${Math.min(w, hh) * .16}" fill="${P.blueL}" opacity=".55"/>`) + (o.inside || "")
    + D(`<path d="M${x + w * .25},${y + hh * .3} l${w * .2},${-hh * .14} M${x + w * .25},${y + hh * .45} l${w * .34},${-hh * .24}" stroke="${P.white}" stroke-width="4" stroke-linecap="round" opacity=".8"/>`);
  h.toilet = (x, base) => k.R(x - 26, base - 120, 52, 46, P.white, 6) + k.R(x - 32, base - 80, 64, 10, P.white, 4) + k.P(`M${x - 30},${base - 72} q0,30 16,38 l2,34 h24 l2,-34 q16,-8 16,-38Z`, P.white) + k.R(x + 8, base - 110, 12, 4, P.gray, 2);
  h.showerHead = (x, y) => k.L(`M${x + 64},${y + 110} V${y - 14} H${x} V${y}`, P.gray, 6) + k.P(`M${x - 7},${y} h14 l15,18 h-44Z`, P.grayL) + D(`<path d="M${x - 18},${y + 17} h36" stroke="${P.grayD}" stroke-width="2" stroke-dasharray="2 4"/>`);
  h.water = (x, y, len = 110, spread = 1) => k.line([-18, -9, 0, 9, 18].map(dx => `M${x + dx},${y + 22} l${dx * .9 * spread},${len}`).join(" ") + " " + [-14, -4, 6, 14].map(dx => `M${x + dx},${y + 32} l${dx * .9 * spread},${len - 30}`).join(" "), P.blue2, 2.6);
  h.towel = (x, y, w, hh, c = P.blue2, c2 = P.white) => k.R(x - 14, y - 6, w + 28, 6, P.gray, 3) + k.R(x - 16, y - 12, 6, 14, P.gray, 2) + k.R(x + w + 10, y - 12, 6, 14, P.gray, 2)
    + k.R(x, y - 4, w, hh, c, 5) + k.R(x - 3, y - 4, w + 6, 18, c, 6) + D(`<path d="M${x + 4},${y + hh - 22} H${x + w - 4} M${x + 4},${y + hh - 14} H${x + w - 4}" stroke="${c2}" stroke-width="4" opacity=".85"/>`);

  // ---------- bedroom & living ----------
  h.bed = (x, base, w = 200, c = P.purple, o = {}) => {
    let g = k.R(x - 6, base - 124, 22, 124, P.wood, 6) + k.R(x + w - 12, base - 84, 16, 84, P.wood, 5) + k.R(x, base - 58, w, 38, P.woodL, 6) + k.R(x + 6, base - 80, w - 12, 26, P.white, 10)
      + k.R(x + 8, base - 22, 10, 22, P.wood, 2) + k.R(x + w - 18, base - 22, 10, 22, P.wood, 2);
    if (o.blanket !== false) g += k.R(x + w * .3, base - 86, w * .7 - 8, 44, c, 12) + k.R(x + w * .3, base - 86, 22, 44, c, 10) + D(`<path d="M${x + w * .3 + 22},${base - 82} V${base - 46}" stroke="${P.white}" stroke-width="2" opacity=".35"/>`);
    if (o.pillow !== false) g += h.pillow(x + 46, base - 88, 66, 26, o.pc || P.paper);
    return g;
  };
  h.pillow = (x, y, w, hh, c = P.paper) => k.R(x - w / 2, y - hh / 2, w, hh, c, hh * .45) + D(`<path d="M${x - w / 2 + 8},${y} q${w / 2 - 8},-4 ${w - 16},0" stroke="${P.grayL}" stroke-width="2" fill="none"/>`);
  h.sleeper = (x, base, w, c, head) => h.bed(x, base, w, c, { blanket: false }) + k.head({ x: x + 46, y: base - 100, r: 19, mood: "sleep", ...head })
    + k.R(x + 62, base - 90, w - 70, 48, c, 14) + k.R(x + 62, base - 90, 30, 48, c, 12) + k.C(x + 74, base - 84, 7, head.skin || P.skin[0]);
  h.nightstand = (x, base, w = 70, hh = 70) => k.R(x, base - hh, w, hh, P.woodL, 4) + k.R(x - 3, base - hh - 6, w + 6, 8, P.wood, 3) + D(`<path d="M${x + 6},${base - hh / 2} H${x + w - 6}" stroke="${P.wood}" stroke-width="2"/>`) + k.C(x + w / 2, base - hh * .72, 3, P.wood) + k.C(x + w / 2, base - hh * .25, 3, P.wood);
  h.wardrobe = (x, base, w, hh, o = {}) => {
    const t = base - hh;
    let g = k.R(x, t, w, hh, P.woodL, 5) + k.R(x - 4, t - 8, w + 8, 10, P.wood, 3);
    if (!o.open) return g + k.line(`M${x + w / 2},${t + 6} V${base - 6}`, P.wood, 3) + k.C(x + w / 2 - 8, t + hh / 2, 3.5, P.gold) + k.C(x + w / 2 + 8, t + hh / 2, 3.5, P.gold);
    g += k.R(x + 7, t + 7, w - 14, hh - 14, P.brownD, 3) + k.R(x + 10, t + 24, w - 20, 4, P.grayL, 2);
    g += k.P(`M${x},${t} L${x - 30},${t - 12} L${x - 30},${base + 8} L${x},${base}Z`, P.woodLL) + k.P(`M${x + w},${t} L${x + w + 30},${t - 12} L${x + w + 30},${base + 8} L${x + w},${base}Z`, P.woodLL)
      + k.C(x - 22, t + hh / 2, 3.5, P.gold) + k.C(x + w + 22, t + hh / 2, 3.5, P.gold);
    return g;
  };
  h.hanger = (x, y) => k.line(`M${x},${y + 6} V${y} q0,-6 5,-6 q5,0 5,5`, P.gray, 2.2) + k.L(`M${x - 18},${y + 16} L${x},${y + 6} L${x + 18},${y + 16}`, P.gray, 3);
  h.shirt = (x, y, c) => h.hanger(x, y) + k.P(`M${x - 13},${y + 12} L${x - 30},${y + 24} L${x - 24},${y + 38} L${x - 16},${y + 34} L${x - 16},${y + 80} L${x + 16},${y + 80} L${x + 16},${y + 34} L${x + 24},${y + 38} L${x + 30},${y + 24} L${x + 13},${y + 12} Q${x},${y + 22} ${x - 13},${y + 12}Z`, c);
  h.dress = (x, y, c) => h.hanger(x, y) + k.P(`M${x - 12},${y + 12} L${x - 15},${y + 42} L${x - 28},${y + 100} H${x + 28} L${x + 15},${y + 42} L${x + 12},${y + 12} Q${x},${y + 20} ${x - 12},${y + 12}Z`, c);
  h.tshirtFlat = (x, y, c, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.P(`M${x - 12},${y - 16} L${x - 28},${y - 6} L${x - 22},${y + 6} L${x - 15},${y + 2} L${x - 15},${y + 22} L${x + 15},${y + 22} L${x + 15},${y + 2} L${x + 22},${y + 6} L${x + 28},${y - 6} L${x + 12},${y - 16} Q${x},${y - 8} ${x - 12},${y - 16}Z`, c));
  h.sock = (x, y, c, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.P(`M${x - 6},${y - 16} h13 v20 h10 q8,0 8,8 q0,8 -8,8 h-16 q-7,0 -7,-7Z`, c));
  h.shelf = (x, base, w, hh, rows) => {
    const t = base - hh, rh = (hh - 14) / rows;
    let g = k.R(x, t, w, hh, P.wood, 4) + k.R(x + 7, t + 7, w - 14, hh - 14, P.brownD, 2);
    const boards = [];
    for (let r = 1; r <= rows; r++) { const by = t + 7 + r * rh; boards.push(by); if (r < rows) g += k.R(x + 4, by - 2, w - 8, 7, P.woodL, 2); }
    g += k.R(x - 3, t - 4, w + 6, 9, P.woodL, 2);
    return { g, boards, rh, x0: x + 7, x1: x + w - 7 };
  };
  h.books = (x0, x1, by, maxH, seed = 0, o = {}) => {
    const cols = o.cols || [P.red2, P.blue, P.gold, P.teal, P.orange, P.purple, P.green, P.pink, P.navy];
    let g = "", x = x0 + 2, i = seed;
    while (true) {
      const bw = 9 + (i * 7) % 8, bh = maxH * (.72 + ((i * 13) % 10) / 36);
      if (x + bw > x1 - 2) break;
      const c = o.color ? o.color(i, x) : cols[i % cols.length];
      g += k.R(x, by - bh, bw, bh, c, 1.5) + D(`<rect x="${x + 2}" y="${by - bh + 6}" width="${bw - 4}" height="3" fill="${P.white}" opacity=".55"/>`);
      x += bw + 1.5; i++;
    }
    return g;
  };
  h.openBook = (x, y, w = 70, c = P.blue) => k.P(`M${x - w / 2 - 3},${y + 3} L${x - w / 2 + 2},${y - 26} Q${x - w / 4},${y - 30} ${x},${y - 24} Q${x + w / 4},${y - 30} ${x + w / 2 - 2},${y - 26} L${x + w / 2 + 3},${y + 3} Q${x + w / 4},${y - 2} ${x},${y + 3} Q${x - w / 4},${y - 2} ${x - w / 2 - 3},${y + 3}Z`, c)
    + k.P(`M${x - w / 2 + 2},${y} L${x - w / 2 + 5},${y - 24} Q${x - w / 4},${y - 28} ${x},${y - 22} L${x},${y + 1} Q${x - w / 4},${y - 4} ${x - w / 2 + 2},${y}Z M${x},${y - 22} Q${x + w / 4},${y - 28} ${x + w / 2 - 5},${y - 24} L${x + w / 2 - 2},${y} Q${x + w / 4},${y - 4} ${x},${y + 1}Z`, P.paper)
    + k.line(`M${x - w * .38},${y - 16} h${w * .28} M${x - w * .38},${y - 10} h${w * .28} M${x + w * .1},${y - 16} h${w * .28} M${x + w * .1},${y - 10} h${w * .28}`, P.grayL, 1.6);
  h.rug = (x, y, w, hh, c = P.red, c2 = P.gold) => k.P(`M${x - w / 2 + 18},${y - hh / 2} H${x + w / 2 - 18} L${x + w / 2},${y + hh / 2} H${x - w / 2}Z`, c)
    + D(`<path d="M${x - w / 2 + 26},${y - hh / 2 + 6} H${x + w / 2 - 26} L${x + w / 2 - 12},${y + hh / 2 - 6} H${x - w / 2 + 12}Z" fill="none" stroke="${c2}" stroke-width="3"/><path d="M${x - w * .12},${y} L${x},${y - hh * .22} L${x + w * .12},${y} L${x},${y + hh * .22}Z" fill="${c2}"/>`)
    + k.line([...Array(12)].map((_, i) => `M${x - w / 2 + 8 + i * (w - 16) / 11},${y + hh / 2} v6`).join(" "), c2, 2);
  h.curtain = (x, y, w, hh, c = P.red2) => k.R(x, y, w, hh, c, 4) + D([...Array(Math.max(1, Math.floor(w / 14)))].map((_, i) => `<path d="M${x + 8 + i * 14},${y + 6} V${y + hh - 6}" stroke="${P.white}" stroke-width="2" opacity=".3"/>`).join(""));
  h.rod = (x, y, w) => k.R(x, y - 4, w, 6, P.wood, 3) + k.C(x, y - 1, 6, P.wood) + k.C(x + w, y - 1, 6, P.wood);
  h.tv = (x, base, on = true, o = {}) => k.R(x - 56, base - 84, 112, 70, P.dark, 6) + k.R(x - 50, base - 78, 100, 58, on ? P.sky : P.ink, 3)
    + (on ? D(`<path d="M${x - 50},${base - 36} Q${x - 10},${base - 50} ${x + 50},${base - 38} V${base - 20} H${x - 50}Z" fill="${P.grass}"/><circle cx="${x + 26}" cy="${base - 60}" r="9" fill="${P.sun}"/>`) + k.ball(x - 14, base - 42, 7, P.white) : "")
    + k.R(x - 6, base - 16, 12, 12, P.dark, 2) + k.R(x - 28, base - 6, 56, 6, P.dark, 3) + (on ? h.glow(x, base - 50, 70, P.blueL, .25) : "");
  h.cabinet = (x, base, w, hh = 60) => k.R(x, base - hh, w, hh - 8, P.woodL, 4) + k.R(x - 3, base - hh - 4, w + 6, 8, P.wood, 3) + D(`<path d="M${x + w / 2},${base - hh + 8} V${base - 14}" stroke="${P.wood}" stroke-width="2"/>`) + k.C(x + w / 2 - 8, base - hh / 2, 3, P.gold) + k.C(x + w / 2 + 8, base - hh / 2, 3, P.gold) + k.R(x + 6, base - 10, 8, 10, P.wood, 2) + k.R(x + w - 14, base - 10, 8, 10, P.wood, 2);
  h.remote = (x, y) => k.R(x - 5, y - 14, 10, 28, P.dark, 4) + D(`<circle cx="${x}" cy="${y - 8}" r="2.2" fill="${P.red2}"/><rect x="${x - 3}" y="${y - 2}" width="6" height="2" fill="${P.gray}"/><rect x="${x - 3}" y="${y + 3}" width="6" height="2" fill="${P.gray}"/>`);
  h.sw = (x, y, on) => k.R(x - 11, y - 16, 22, 32, P.paper, 4) + k.R(x - 4, on ? y - 11 : y + 1, 8, 10, P.grayD, 2);
  h.pendant = (x, top, len, c = P.teal, on = true) => (on ? D(`<path d="M${x - 30},${top + len + 30} L${x - 110},236 H${x + 110} L${x + 30},${top + len + 30}Z" fill="${P.sun}" opacity=".3"/>`) + h.glow(x, top + len + 34, 46, P.sun, .5) : "")
    + k.E(x, top, 13, 4, P.grayD) + k.L(`M${x},${top} V${top + len}`, P.dark, 3) + k.C(x, top + len + 32, 10, on ? P.sun : P.grayL)
    + k.P(`M${x - 36},${top + len + 34} Q${x - 32},${top + len} ${x},${top + len} Q${x + 32},${top + len} ${x + 36},${top + len + 34}Z`, c);
  h.tlamp = (x, base, c = P.gold, on = true, s = 1) => (on ? h.glow(x, base - 50 * s, 46 * s, P.sun, .45) : "") + k.E(x, base - 3 * s, 18 * s, 5 * s, P.dark) + k.R(x - 3 * s, base - 42 * s, 6 * s, 40 * s, P.dark, 2)
    + k.P(`M${x - 27 * s},${base - 36 * s} L${x - 16 * s},${base - 72 * s} H${x + 16 * s} L${x + 27 * s},${base - 36 * s}Z`, c);
  h.flamp = (x, base, c = P.gold, on = true) => (on ? h.glow(x, base - 130, 56, P.sun, .45) : "") + k.lamp(x, base, c);
  h.laptop = (x, base) => k.R(x - 34, base - 54, 68, 48, P.grayD, 4) + D(`<rect x="${x - 29}" y="${base - 49}" width="58" height="38" rx="2" fill="${P.blue2}"/><path d="M${x - 22},${base - 40} h30 M${x - 22},${base - 33} h40 M${x - 22},${base - 26} h22" stroke="${P.white}" stroke-width="3" opacity=".8"/>`)
    + k.P(`M${x - 44},${base} L${x - 36},${base - 8} H${x + 36} L${x + 44},${base}Z`, P.gray);
  h.picture = (x, y, w, hh, inner = P.sky) => k.R(x, y, w, hh, P.woodL, 3) + k.R(x + 5, y + 5, w - 10, hh - 10, inner, 1) + D(`<path d="M${x + 7},${y + hh - 7} l${w * .3},${-hh * .45} l${w * .2},${hh * .25} l${w * .15},${-hh * .15} l${w * .2},${hh * .35}" fill="${P.leaf}"/>`);
  h.ceilBg = (o = {}) => k.bg.room({ window: false, ...o }) + k.R(0, -4, 300, 40, P.paper, 0) + k.R(0, 34, 300, 6, P.white, 0);

  // ---------- toys, boxes, cleaning ----------
  h.teddy = (x, base, s = 1, c = P.brown) => k.C(x - 14 * s, base - 70 * s, 7 * s, c) + k.C(x + 14 * s, base - 70 * s, 7 * s, c) + k.E(x - 22 * s, base - 30 * s, 8 * s, 12 * s, c, 30) + k.E(x + 22 * s, base - 30 * s, 8 * s, 12 * s, c, -30)
    + k.E(x, base - 24 * s, 20 * s, 22 * s, c) + k.E(x - 12 * s, base - 5 * s, 10 * s, 7 * s, c) + k.E(x + 12 * s, base - 5 * s, 10 * s, 7 * s, c) + k.C(x, base - 56 * s, 17 * s, c) + k.E(x, base - 50 * s, 7 * s, 5 * s, P.tan)
    + D(`<circle cx="${x - 6 * s}" cy="${base - 60 * s}" r="${2.2 * s}" fill="${P.ink}"/><circle cx="${x + 6 * s}" cy="${base - 60 * s}" r="${2.2 * s}" fill="${P.ink}"/><circle cx="${x}" cy="${base - 52 * s}" r="${2.4 * s}" fill="${P.ink}"/><ellipse cx="${x}" cy="${base - 22 * s}" rx="${11 * s}" ry="${12 * s}" fill="${P.tan}" opacity=".6"/>`);
  h.block = (x, base, sz, c, letter) => k.R(x, base - sz, sz, sz, c, 3) + k.text(x + sz / 2, base - sz * .26, letter, sz * .62, P.white);
  h.box = (x, base, w, hh, o = {}) => k.R(x, base - hh, w, hh, o.c || P.tan, 2) + D(`<rect x="${x + w / 2 - 6}" y="${base - hh}" width="12" height="${hh * .45}" fill="${P.yellow}" opacity=".9"/><path d="M${x + 3},${base - hh + 8} H${x + w - 3}" stroke="${P.brown}" stroke-width="1.6" opacity=".5"/>`);
  h.openBox = (x, base, w, hh, c = P.tan) => k.P(`M${x},${base - hh} L${x - 14},${base - hh - 22} L${x + w * .3},${base - hh - 14} L${x + w * .4},${base - hh}Z`, c) + k.P(`M${x + w},${base - hh} L${x + w + 14},${base - hh - 22} L${x + w * .7},${base - hh - 14} L${x + w * .6},${base - hh}Z`, c);
  h.broom = (x1, y1, x2, y2, c = P.gold) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI - 90; return k.L(`M${x1},${y1} L${x2},${y2}`, P.woodL, 6) + k.g(`rotate(${a} ${x2} ${y2})`, k.P(`M${x2 - 9},${y2 - 2} h18 l14,36 h-46Z`, c) + k.R(x2 - 11, y2 - 4, 22, 8, P.red2, 3) + k.line(`M${x2 - 14},${y2 + 12} l-6,22 M${x2},${y2 + 12} v22 M${x2 + 14},${y2 + 12} l6,22`, P.orange, 1.6)); };
  h.mop = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI - 90; return k.L(`M${x1},${y1} L${x2},${y2}`, P.blue2, 6) + k.g(`rotate(${a} ${x2} ${y2})`, k.R(x2 - 16, y2 - 4, 32, 8, P.gray, 3) + k.L(`M${x2 - 14},${y2 + 2} q-6,16 -2,26 M${x2 - 6},${y2 + 2} q-2,16 0,28 M${x2 + 2},${y2 + 2} q2,16 0,28 M${x2 + 10},${y2 + 2} q6,16 2,26`, P.paper, 5)); };
  h.bucket = (x, base, c = P.blue2) => k.L(`M${x - 22},${base - 40} q22,-30 44,0`, P.grayD, 3) + k.P(`M${x - 26},${base - 42} h52 l-7,42 h-38Z`, c) + k.R(x - 28, base - 46, 56, 7, c, 3) + D(`<ellipse cx="${x}" cy="${base - 43}" rx="22" ry="3" fill="${P.blueL}"/>`);
  h.cloth = (x, y, c = P.gold) => k.P(`M${x - 13},${y - 9} L${x + 12},${y - 12} L${x + 14},${y + 9} L${x - 11},${y + 12}Z`, c);
  h.spray = (x, base, c = P.teal) => k.R(x - 10, base - 34, 20, 34, c, 5) + k.R(x - 5, base - 44, 10, 11, P.white, 2) + k.P(`M${x - 5},${base - 44} h-12 v6 h12Z`, P.white);
  h.bin = (x, base, c = P.grayD, w = 46, hh = 60) => k.P(`M${x - w / 2},${base - hh} h${w} l-5,${hh} h${-w + 10}Z`, c) + k.R(x - w / 2 - 4, base - hh - 8, w + 8, 10, c, 3) + k.R(x - 8, base - hh - 14, 16, 7, c, 3) + D(`<path d="M${x - w / 4},${base - hh + 10} v${hh - 18} M${x},${base - hh + 10} v${hh - 18} M${x + w / 4},${base - hh + 10} v${hh - 18}" stroke="${P.white}" stroke-width="2" opacity=".3"/>`);
  h.trashBag = (x, y, c = P.dark) => k.P(`M${x - 6},${y} q-26,8 -24,34 q2,22 30,22 q28,0 30,-22 q2,-26 -24,-34Z`, c) + k.P(`M${x - 6},${y + 2} l-6,-10 h24 l-6,10Z`, c) + D(`<path d="M${x - 14},${y + 20} q4,10 0,26" stroke="${P.white}" stroke-width="2" opacity=".25" fill="none"/>`);
  h.paperBall = (x, y, r = 8) => k.C(x, y, r, P.white) + k.line(`M${x - r * .5},${y - r * .3} l${r * .4},${r * .4} l${r * .4},${-r * .5} M${x - r * .3},${y + r * .4} l${r * .5},${-r * .2}`, P.grayL, 1.4);
  h.leaf = (x, y, c = P.orange, rot = 0) => k.E(x, y, 7, 3.8, c, rot);
  h.flower = (x, base, c = P.red2, s = 1, hgt = 40) => k.L(`M${x},${base} V${base - hgt * s}`, P.leafD, 3 * s) + k.E(x + 6 * s, base - hgt * s * .45, 7 * s, 3.5 * s, P.leaf, -30)
    + [0, 72, 144, 216, 288].map(a => k.C(x + Math.cos(a * Math.PI / 180) * 7 * s, base - hgt * s + Math.sin(a * Math.PI / 180) * 7 * s, 6 * s, c)).join("") + k.C(x, base - hgt * s, 4.5 * s, P.gold);
  h.fence = (x0, x1, base, hgt = 60, c = P.white) => { let g = ""; for (let x = x0; x <= x1 - 12; x += 20) g += k.P(`M${x},${base} V${base - hgt + 8} L${x + 6},${base - hgt} L${x + 12},${base - hgt + 8} V${base}Z`, c); return k.R(x0 - 4, base - hgt * .72, x1 - x0 + 4, 7, c, 2) + k.R(x0 - 4, base - hgt * .3, x1 - x0 + 4, 7, c, 2) + g; };
  h.pot2 = (x, base, c = P.red, w = 36, hh = 30) => k.P(`M${x - w / 2},${base - hh} h${w} l-5,${hh} h${-w + 10}Z`, c) + k.R(x - w / 2 - 3, base - hh - 5, w + 6, 8, c, 2);
  h.plant2 = (x, base, s = 1, c = P.red) => [[-12, -38, -30], [0, -46, 0], [12, -38, 30], [-6, -30, -55], [7, -30, 55]].map(([dx, dy, a]) => k.E(x + dx * s, base + dy * s, 6 * s, 15 * s, P.leaf, a)).join("") + h.pot2(x, base, c, 30 * s, 24 * s);
  h.balloon = (x, y, c, len = 56) => k.line(`M${x},${y + 23} q-7,${len / 2} 4,${len}`, P.grayD, 1.6) + k.E(x, y, 17, 22, c) + k.P(`M${x - 4},${y + 25} h8 l-4,-5Z`, c) + D(`<ellipse cx="${x - 6}" cy="${y - 8}" rx="4" ry="7" fill="${P.white}" opacity=".5" transform="rotate(25 ${x - 6} ${y - 8})"/>`);
  h.bunting = (x0, x1, y, n = 8) => k.line(`M${x0},${y} Q${(x0 + x1) / 2},${y + 22} ${x1},${y}`, P.grayD, 1.6) + [...Array(n)].map((_, i) => { const t = (i + .5) / n, px = x0 + (x1 - x0) * t, py = y + 44 * t * (1 - t); return k.P(`M${px - 9},${py} h18 l-9,18Z`, [P.red2, P.gold, P.teal, P.blue2, P.pink][i % 5]); }).join("");
  h.cake = (x, base, lit = true) => k.E(x, base - 2, 56, 7, P.white) + k.R(x - 46, base - 46, 92, 42, P.rose, 8) + k.P(`M${x - 46},${base - 40} V${base - 50} H${x + 46} V${base - 40} q-8,8 -15,0 q-8,8 -15,0 q-8,8 -16,0 q-8,8 -16,0 q-8,8 -15,0 q-8,8 -15,0Z`, P.paper)
    + [-24, 0, 24].map((dx, i) => k.R(x + dx - 3, base - 72, 6, 22, [P.blue2, P.gold, P.teal][i], 2) + (lit ? k.P(`M${x + dx},${base - 88} q7,8 0,13 q-7,-5 0,-13Z`, P.orange) : k.line(`M${x + dx},${base - 76} q-5,-8 0,-15 q5,-7 0,-14`, P.gray, 2))).join("")
    + D([-30, -10, 10, 30].map((dx, i) => `<circle cx="${x + dx}" cy="${base - 24}" r="3" fill="${[P.red2, P.gold, P.teal, P.purple][i]}"/>`).join(""));
  h.spider = (x, y, s = 1) => [-1, 1].map(sg => [[-14, -12, -26, -2], [-6, -18, -32, 6], [4, -18, -32, 18], [10, -12, -24, 28]].map(([y0, my, ex, ey]) => k.L(`M${x + sg * 4 * s},${y + y0 * s} L${x + sg * 18 * s},${y + my * s + y0 * s * .3} L${x - sg * ex * s},${y + ey * s}`, P.dark, 3.5 * s)).join("")).join("")
    + k.E(x, y + 8 * s, 14 * s, 17 * s, P.dark) + k.C(x, y - 12 * s, 10 * s, P.dark) + D(`<circle cx="${x - 4 * s}" cy="${y - 13 * s}" r="${2.6 * s}" fill="${P.white}"/><circle cx="${x + 4 * s}" cy="${y - 13 * s}" r="${2.6 * s}" fill="${P.white}"/>`);
  h.sign = (x, y, w, hh, txt, o = {}) => (o.post === false ? "" : k.R(x + w / 2 - 4, y + hh - 2, 8, o.post || 70, P.wood, 2)) + k.R(x, y, w, hh, o.c || P.white, 4) + D(`<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${hh - 8}" rx="3" fill="none" stroke="${o.tc || P.red2}" stroke-width="2.5"/>`) + k.text(x + w / 2, y + hh / 2 + (o.size || 15) * .36, txt, o.size || 15, o.tc || P.red2);
  h.truck = (x, base, c = P.white) => k.R(x, base - 132, 170, 112, c, 6) + k.P(`M${x + 172},${base - 20} V${base - 94} H${x + 210} L${x + 232},${base - 62} V${base - 20}Z`, P.red2)
    + k.P(`M${x + 182},${base - 86} H${x + 206} L${x + 222},${base - 64} H${x + 182}Z`, P.blueL) + [40, 130, 200].map(dx => k.C(x + dx, base - 16, 17, P.dark) + D(`<circle cx="${x + dx}" cy="${base - 16}" r="6" fill="${P.grayL}"/>`)).join("");
  h.chairFront = (x, base, c = P.woodL) => k.R(x - 40, base - 150, 10, 150, P.wood, 3) + k.R(x + 30, base - 150, 10, 150, P.wood, 3) + k.R(x - 40, base - 154, 80, 14, c, 5) + k.R(x - 32, base - 126, 64, 7, c, 2)
    + k.R(x - 44, base - 62, 88, 14, c, 5) + k.R(x - 38, base - 50, 9, 50, c, 2) + k.R(x + 29, base - 50, 9, 50, c, 2);
  h.toyCar = (x, base, c = P.red2) => k.car(x, base, c, .5);
  h.slipper = (x, base, c = P.rose) => k.R(x - 46, base - 11, 92, 11, P.paper, 5) + k.P(`M${x - 44},${base - 8} Q${x - 46},${base - 42} ${x - 6},${base - 44} Q${x + 30},${base - 42} ${x + 46},${base - 9}Z`, c)
    + k.E(x - 26, base - 36, 22, 8, P.white, -14) + k.C(x + 18, base - 38, 10, P.white);
  h.streetlamp = (x, base, on = true) => (on ? D(`<path d="M${x + 22},${base - 168} L${x - 30},${base} H${x + 74} Z" fill="${P.sun}" opacity=".28"/>`) + h.glow(x + 22, base - 170, 26, P.sun, .55) : "")
    + k.R(x - 4, base - 190, 8, 190, P.dark, 2) + k.L(`M${x},${base - 188} q0,-14 22,-14`, P.dark, 6) + k.P(`M${x + 10},${base - 196} h26 l6,16 h-38Z`, P.dark) + k.C(x + 23, base - 178, 6, on ? P.sun : P.grayD);
  // seated on the ground, cross-legged
  h.sitG = (o) => {
    const { x, y, top = P.blue, bottom = P.dark, skin = P.skin[0], hands = [[x - 26, y - 34], [x + 26, y - 34]] } = o;
    return k.E(x, y - 9, 36, 12, bottom) + k.E(x - 24, y - 4, 11, 6, P.ink) + k.E(x + 24, y - 4, 11, 6, P.ink) + k.R(x - 22, y - 66, 44, 56, top, 15)
      + h.arm(x - 18, y - 58, hands[0][0], hands[0][1], top, skin) + h.arm(x + 18, y - 58, hands[1][0], hands[1][1], top, skin)
      + k.head({ x, y: y - 90, r: 22, skin, ...o.head });
  };
  h.dogLie = (x, base, s = 1, col = P.brown, ear = P.brownD) => k.L(`M${x + 56 * s},${base - 18 * s} q22,-4 28,-22`, col, 8 * s) + k.E(x + 14 * s, base - 22 * s, 52 * s, 22 * s, col) + k.E(x + 44 * s, base - 8 * s, 16 * s, 9 * s, col)
    + k.E(x - 38 * s, base - 5 * s, 16 * s, 6 * s, P.tan) + k.E(x - 16 * s, base - 5 * s, 16 * s, 6 * s, P.tan) + k.C(x - 30 * s, base - 30 * s, 25 * s, col)
    + k.E(x - 52 * s, base - 28 * s, 9 * s, 19 * s, ear, 22) + k.E(x - 8 * s, base - 28 * s, 9 * s, 19 * s, ear, -22) + k.E(x - 30 * s, base - 18 * s, 13 * s, 9 * s, P.tan) + k.C(x - 30 * s, base - 24 * s, 4.5 * s, P.ink)
    + k.line(`M${x - 42 * s},${base - 36 * s} q4,3 8,0 M${x - 26 * s},${base - 36 * s} q4,3 8,0`, P.ink, 2);
  h.catBack = (x, base, s = 1, col = P.orange) => k.L(`M${x + 18 * s},${base - 4 * s} C${x + 44 * s},${base - 2 * s} ${x + 46 * s},${base - 30 * s} ${x + 36 * s},${base - 38 * s}`, col, 7 * s)
    + k.P(`M${x - 22 * s},${base} C${x - 25 * s},${base - 30 * s} ${x - 14 * s},${base - 46 * s} ${x},${base - 46 * s} C${x + 14 * s},${base - 46 * s} ${x + 25 * s},${base - 30 * s} ${x + 22 * s},${base}Z`, col)
    + k.P(`M${x - 15 * s},${base - 62 * s} L${x - 12 * s},${base - 84 * s} L${x - 1 * s},${base - 72 * s}Z`, col) + k.P(`M${x + 15 * s},${base - 62 * s} L${x + 12 * s},${base - 84 * s} L${x + 1 * s},${base - 72 * s}Z`, col)
    + k.C(x, base - 58 * s, 17 * s, col) + k.line(`M${x - 8 * s},${base - 70 * s} v6 M${x},${base - 72 * s} v7 M${x + 8 * s},${base - 70 * s} v6 M${x - 12 * s},${base - 30 * s} q12,-6 24,0 M${x - 14 * s},${base - 18 * s} q14,-6 28,0`, P.brownD, 2);
  h.facadeBg = (c = P.wall2) => `<rect width="300" height="300" fill="${P.sky}"/>` + k.R(0, 20, 300, 230, c, 0) + `<path d="${[...Array(8)].map((_, i) => `M0,${44 + i * 26} H300`).join(" ")}" stroke="${P.white}" stroke-width="1.4" opacity=".25"/>` + k.R(0, 236, 300, 64, P.grayL, 0) + k.R(0, 250, 300, 50, P.gray, 0);
  h.hallBg = () => k.bg.room({ wall: P.wall3, window: false }) + k.R(20, 60, 90, 8, P.wood, 3) + [36, 64, 92].map(x => k.C(x, 72, 4, P.dark)).join("") + k.P(`M56,72 h18 l10,70 h-38Z`, P.teal) + k.R(26, 74, 12, 46, P.red2, 5);
  h.nightRoom = () => `<rect width="300" height="300" fill="${P.navy}"/>` + k.R(0, 236, 300, 64, P.dark, 0) + k.window(206, 36, 70, 60, "#1b2238") + `<circle cx="250" cy="56" r="9" fill="${P.cloud}"/><circle cx="222" cy="50" r="1.6" fill="#fff"/><circle cx="232" cy="78" r="1.6" fill="#fff"/>`;
  return h;
};

const S = (f) => (k) => f(k, H(k), k.PAL);

export default {
  // ===== la casa =====
  casa_1: S((k, h, P) => ({
    bg: k.bg.outdoor(),
    subj: h.house(64, 236, 172, 118, { wall: P.gold, roof: P.red2, door: P.blue }) + h.fence(0, 58, 236, 40) + h.fence(242, 300, 236, 40) + h.flower(50, 236, P.pink, .8) + h.flower(252, 236, P.purple, .8),
  })),
  casa_2: S((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(250, 214, .8) + k.tree(206, 200, .5) + h.fence(0, 300, 248, 30),
    subj: h.house(28, 236, 136, 92, { wall: P.cream, roof: P.brown, door: P.green }) + h.flower(20, 236, P.red2, .7) + h.flower(170, 236, P.gold, .7)
      + k.person({ x: 222, y: 240, hair: "bun", hc: P.hair.gray, glasses: true, dress: true, top: P.purple, bottom: P.lilac, skin: P.skin[1], arms: ["down", "wave"] }),
  })),
  // ===== el piso =====
  piso_1: S((k, h, P) => {
    const w = h.bwin(92, 236, 116, 3, 0, { cols: 2 });
    return {
      bg: `<rect width="300" height="300" fill="${P.sky}"/>` + k.C(250, 46, 20, P.sun) + k.E(60, 40, 30, 10, P.cloud) + h.building(0, 236, 80, 3, P.lilac, { cols: 2 }) + h.building(222, 236, 78, 2, P.red, { cols: 2 }) + k.R(0, 236, 300, 64, P.gray, 0),
      subj: h.building(92, 236, 116, 5, P.yellow, { cols: 2, lit: [3, 0] })
        + k.head({ x: w.wx + w.ww / 2, y: w.wy + 15, r: 10, hair: "short", hc: P.hair.black, skin: P.skin[2] }) + h.arm(w.wx + w.ww / 2 + 8, w.wy + 24, w.wx + w.ww + 14, w.wy - 4, P.red2, P.skin[2], 7) + h.arrow(34, 40, 82, 82, P.red2, 5),
    };
  }),
  piso_2: S((k, h, P) => ({
    bg: `<rect width="300" height="300" fill="${P.sky}"/>` + k.R(0, 250, 300, 50, P.grass, 0),
    subj: k.R(14, 56, 272, 194, P.grayD, 4) + k.P(`M6,62 L150,14 L294,62Z`, P.red) + k.R(22, 64, 124, 178, P.wallBlue, 1) + k.R(154, 64, 124, 178, P.wall, 1)
      + k.R(22, 226, 124, 16, P.tile, 0) + k.R(154, 226, 124, 16, P.floor, 0)
      // kitchen
      + h.fridge(30, 226, 44, 100) + h.oven(84, 226, 54, 62) + h.pot(111, 156, P.red2, true) + k.window(84, 76, 50, 40)
      // living room
      + k.sofa(176, 226, 82, P.teal) + h.flamp(266, 226, P.gold) + h.picture(186, 84, 46, 34),
  })),
  // ===== la habitación =====
  habitacion_1: S((k, h, P) => ({
    bg: k.bg.bedroom(),
    subj: h.bed(16, 236, 148, P.blue2) + k.table(178, 152, 108, 64) + h.tlamp(266, 152, P.gold, true, .7) + h.openBook(214, 150, 50, P.red2) + k.chair(196, 236, P.woodLL),
  })),
  habitacion_2: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.rose, frame: true }),
    subj: h.bed(16, 236, 150, P.pink, { pc: P.white }) + h.teddy(120, 150, .6, P.lilac) + h.rug(150, 262, 200, 34, P.pink, P.white)
      + k.person({ x: 224, y: 250, age: "kid", hair: "pony", hc: P.hair.brown, top: P.pink, bottom: P.red2, dress: true, arms: ["hip", "wave"], skin: P.skin[1] }),
  })),
  // ===== la cocina =====
  cocina_1: S((k, h, P) => ({
    bg: h.kitchenBg(),
    subj: h.counter(176, 236, 124) + h.oven(30, 236, 120, 100) + h.pot(90, 128, P.red2, true)
      + k.person({ x: 196, y: 236, beard: true, hc: P.hair.black, top: P.teal, bottom: P.navy, skin: P.skin[2], arms: ["out", "hold"] })
      + k.R(176, 140, 40, 46, P.white, 8) + k.L(`M134,142 L112,104`, P.wood, 4) + k.C(134, 142, 6, P.skin[2]),
  })),
  cocina_2: S((k, h, P) => ({
    bg: h.kitchenBg() + h.counter(0, 236, 50),
    subj: k.person({ x: 104, y: 236, legs: "sit", hair: "long", hc: P.hair.red, top: P.red2, bottom: P.navy, arms: ["hold", "hold"] })
      + k.person({ x: 200, y: 236, legs: "sit", hair: "short", hc: P.hair.brown, top: P.blue2, bottom: P.dark, skin: P.skin[3], arms: ["hold", "hold"], glasses: true })
      + k.table(56, 166, 196, 50) + h.mug(124, 166, P.red, 1) + h.mug(182, 166, P.teal, 1) + h.moka(152, 166),
  })),
  // ===== el baño =====
  bano_1: S((k, h, P) => ({
    bg: h.bathBg(),
    subj: h.towel(206, 60, 56, 70, P.teal) + h.tubTap(246, 168) + h.bubbles([[96, 166, 10], [116, 160, 13], [140, 166, 9], [176, 162, 11], [200, 168, 8]]) + h.duck(150, 168, 1)
      + h.tub(46, 236, 200, 70),
  })),
  bano_2: S((k, h, P) => ({
    bg: h.bathBg() + h.towel(236, 70, 40, 56, P.red2),
    subj: k.R(110, 196, 80, 40, P.blue2, 4)
      + k.person({ x: 150, y: 196, age: "kid", hair: "kid", hc: P.hair.brown, top: P.orange, bottom: P.blue, arms: ["front", "front"] })
      + h.basin(150, 236) + k.line(`M159,111 V128`, P.blue2, 4) + k.C(140, 126, 7, P.skin[0]) + k.C(160, 126, 7, P.skin[0]) + h.bubbles([[128, 118, 5], [172, 120, 4], [150, 114, 3.5]])
      + k.R(186, 118, 14, 12, P.pink, 3),
  })),
  // ===== el salón =====
  salon_1: S((k, h, P) => ({
    bg: k.bg.living({ window: false }),
    subj: h.cabinet(90, 186, 120, 50) + h.tv(150, 136, true) + h.plant2(240, 186, 1)
      + k.R(64, 196, 46, 50, P.red2, 16) + k.R(130, 206, 40, 40, P.gold, 14) + k.R(190, 196, 46, 50, P.teal, 16)
      + k.head({ x: 87, y: 186, r: 21, hc: P.hair.brown, face: "back" }) + k.head({ x: 150, y: 196, r: 17, hair: "pony", hc: P.hair.blond, face: "back" }) + k.head({ x: 213, y: 186, r: 21, hair: "long", hc: P.hair.black, face: "back" })
      + k.R(30, 222, 240, 80, P.blue2, 20) + k.R(18, 240, 34, 60, P.blue2, 12) + k.R(248, 240, 34, 60, P.blue2, 12),
  })),
  salon_2: S((k, h, P) => ({
    bg: k.bg.living() + h.bunting(0, 300, 18, 10),
    subj: h.balloon(60, 60, P.red2) + h.balloon(96, 48, P.gold) + h.balloon(240, 56, P.teal) + k.sofa(52, 236, 196, P.purple)
      + k.person({ x: 104, y: 244, hair: "curly", hc: P.hair.black, skin: P.skin[3], top: P.gold, bottom: P.blue, arms: ["up", "up"], mood: "laugh" })
      + k.person({ x: 204, y: 244, hair: "long", hc: P.hair.blond, top: P.teal, bottom: P.dark, arms: ["wave", "hold"], mood: "laugh" }) + h.mug(216, 176, P.red2, .7)
      + D_confetti(k, P),
  })),
  // ===== la puerta =====
  puerta_1: S((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: k.R(30, 70, 240, 166, P.cream, 2) + k.P(`M14,76 L150,20 L286,76Z`, P.brown) + k.R(104, 226, 92, 12, P.grayL, 2)
      + h.door(112, 228, 76, 136, P.red2) + h.win(42, 104, 52, 54, { sill: false }) + h.win(206, 104, 52, 54, { sill: false })
      + h.plant2(84, 236, 1.1, P.teal) + h.plant2(216, 236, 1.1, P.teal) + k.R(118, 228, 64, 6, P.brown, 2),
  })),
  puerta_2: S((k, h, P) => ({
    bg: h.facadeBg(P.wall3),
    subj: k.R(50, 86, 92, 150, P.paper, 3) + h.door(58, 236, 76, 142, P.wood) + k.R(68, 230, 56, 6, P.red, 2) + k.R(150, 130, 10, 14, P.grayD, 2)
      + k.person({ x: 204, y: 240, hair: "long", hc: P.hair.brown, top: P.purple, bottom: P.blue, skin: P.skin[2], arms: ["out", "down"] })
      + h.motion(`M126,126 q-8,16 0,32 M116,132 q-5,10 0,20`, P.ink) + h.plant2(268, 240, 1),
  })),
  // ===== la ventana =====
  ventana_1: S((k, h, P) => ({
    bg: k.bg.room({ window: false, wall: P.wall3 }),
    subj: h.win(56, 30, 188, 160, { sash: undefined, hills: true, sun: true, inside: k.tree(196, 156, .45) + k.bird(110, 70, .9) + k.bird(150, 96, .7, P.red2) })
      + k.R(40, 186, 220, 14, P.woodLL, 3) + h.catBack(150, 190, 1, P.orange) + h.plant2(70, 186, .8),
  })),
  ventana_2: S((k, h, P) => ({
    bg: h.facadeBg(P.wall2),
    subj: k.R(48, 54, 26, 120, P.teal, 3) + k.R(226, 54, 26, 120, P.teal, 3) + k.line(`M52,70 h18 M52,86 h18 M52,102 h18 M52,118 h18 M52,134 h18 M52,150 h18 M230,70 h18 M230,86 h18 M230,102 h18 M230,118 h18 M230,134 h18 M230,150 h18`, P.white, 2)
      + h.win(78, 50, 144, 128, { sill: false, view: P.navy })
      + [96, 120, 150, 178, 204].map((x, i) => h.flower(x, 190, [P.red2, P.gold, P.pink, P.purple, P.red2][i], 1, 34 + (i % 2) * 10)).join("")
      + k.R(70, 176, 160, 34, P.red, 4) + k.R(64, 172, 172, 10, P.redD, 3),
  })),
  // ===== la mesa =====
  mesa_1: S((k, h, P) => ({
    bg: k.bg.room({ frame: true }),
    subj: k.table(26, 152, 248, 64, P.woodL) + k.P(`M26,152 H274 V180 q-62,8 -124,0 q-62,8 -124,0Z`, P.white) + k.line(`M40,154 V176 M70,154 V180 M100,154 V180 M130,154 V180 M170,154 V180 M200,154 V180 M230,154 V180 M260,154 V178`, P.red2, 3)
      + k.plate(64, 150, 64) + k.food.bread(72, 148, .6) + h.bowl(150, 152, P.teal) + k.plate(232, 150, 66) + k.food.cheese(232, 146, .7) + k.food.water(110, 152, .6) + k.food.water(190, 152, .6),
  })),
  mesa_2: S((k, h, P) => ({
    bg: k.bg.living({ window: true }),
    subj: k.person({ x: 150, y: 236, age: "kid", legs: "sit", hair: "kid", hc: P.hair.black, top: P.green, bottom: P.blue, skin: P.skin[2], arms: ["hold", "hold"] })
      + k.table(40, 166, 220, 50) + h.openBook(90, 166, 66, P.blue) + k.R(176, 152, 46, 14, P.paper, 2) + k.L(`M186,164 L204,146`, P.gold, 4) + k.C(186, 164, 6, P.skin[2]) + k.C(116, 162, 6, P.skin[2]) + h.tlamp(232, 166, P.red2, true, .6),
  })),
  // ===== la silla =====
  silla_1: S((k, h, P) => ({
    bg: k.bg.living({ frame: true }),
    subj: h.chairFront(150, 236, P.woodL) + k.person({ x: 150, y: 236, legs: "sit", hair: "bun", hc: P.hair.gray, glasses: true, top: P.purple, bottom: P.lilac, skin: P.skin[0], arms: ["hold", "hold"] })
      + k.R(136, 160, 28, 12, P.red2, 4) + h.nightstand(222, 236, 56, 64) + h.mug(250, 166, P.teal, .8, true),
  })),
  silla_2: S((k, h, P) => ({
    bg: h.kitchenBg(),
    subj: k.g("translate(0,-6)", h.chairFront(112, 236, P.red) + h.chairFront(188, 236, P.red)) + k.table(86, 156, 128, 60)
      + k.chair(14, 236, P.red) + k.chair(286, 236, P.red, true) + h.bowl(150, 156, P.gold),
  })),
  // ===== la cama =====
  cama_1: S((k, h, P) => ({
    bg: k.bg.bedroom({ window: false }) + k.window(190, 34, 80, 64, P.sky) + `<circle cx="250" cy="56" r="12" fill="${P.sun}"/>`,
    subj: h.bed(24, 236, 170, P.blue2, { blanket: false }) + k.P(`M76,152 L178,140 L206,180 L190,196 L76,194Z`, P.blue2) + k.line(`M90,160 L176,150`, P.white, 2)
      + k.person({ x: 240, y: 236, hair: "short", hc: P.hair.brown, top: P.gold, bottom: P.blue, arms: ["out", "down"] }),
  })),
  cama_2: S((k, h, P) => ({
    bg: k.bg.bedroom(),
    subj: h.bed(30, 236, 230, P.purple) + k.cat(190, 152, .9, P.gray) + h.rug(150, 262, 200, 34, P.teal, P.white),
  })),
  // ===== el sofá =====
  sofa_1: S((k, h, P) => ({
    bg: k.bg.living(),
    subj: k.sofa(56, 236, 200, P.blue2) + k.R(204, 146, 40, 36, P.gold, 10)
      + k.person({ x: 126, y: 236, legs: "sit", hair: "short", hc: P.hair.black, skin: P.skin[2], top: P.red2, bottom: P.dark, arms: ["hold", "hold"] })
      + h.openBook(126, 168, 62, P.teal) + h.flamp(278, 236, P.gold),
  })),
  sofa_2: S((k, h, P) => ({
    bg: `<rect width="300" height="300" fill="${P.wall3}"/>` + k.R(0, 236, 300, 64, P.tile, 0) + h.flamp(26, 236, P.teal, false) + h.plant2(276, 120, .9) + k.R(240, 120, 60, 8, P.woodL, 2),
    subj: k.sofa(44, 236, 150, P.green) + k.L(`M164,150 L178,124`, P.grayD, 1.6) + k.R(166, 96, 52, 30, P.white, 4) + k.text(192, 117, "350 €", 15, P.red2)
      + k.person({ x: 252, y: 240, hair: "short", hc: P.hair.brown, top: P.blue, bottom: P.dark, skin: P.skin[1], arms: ["point", "hold"], beard: true })
      + k.R(260, 158, 22, 14, P.gold, 2),
  })),
  // ===== la lámpara =====
  lampara_1: S((k, h, P) => ({
    bg: k.bg.living(),
    subj: k.sofa(60, 236, 160, P.teal) + k.R(80, 152, 34, 30, P.gold, 10) + h.flamp(254, 236, P.gold, true),
  })),
  lampara_2: S((k, h, P) => ({
    bg: k.bg.bedroom(),
    subj: h.bed(-60, 236, 140, P.blue2) + h.nightstand(110, 236, 110, 70) + h.tlamp(150, 160, P.red2, true, .9) + k.book(186, 160, 22, 12, P.teal) + k.book(184, 148, 26, 12, P.gold) + k.clock(206, 130, 14),
  })),
  // ===== la llave =====
  llave_1: S((k, h, P) => ({
    bg: h.facadeBg(P.wall3),
    subj: k.R(66, 30, 168, 210, P.paper, 3) + h.door(76, 240, 148, 206, P.wood) + k.R(108, 132, 22, 44, P.grayL, 6) + D_keyhole(k, 119, 154, P)
      + k.g("rotate(-8 140 154)", h_key(k, 128, 154, 2, P.gold, P))
      + k.L(`M300,232 L220,168`, P.blue, 22) + k.E(206, 160, 18, 14, P.skin[1]) + k.E(194, 152, 10, 6, P.skin[1], -20),
  })),
  llave_2: S((k, h, P) => ({
    bg: h.hallBg(),
    subj: k.table(42, 166, 140, 50) + h.plant2(66, 166, .8, P.blue2) + k.g("rotate(-8 124 156)", h_key(k, 124, 156, 1.7, P.gold, P)) + k.g("rotate(12 156 160)", h_key(k, 156, 160, 1.4, P.gray, P))
      + k.person({ x: 232, y: 236, hair: "long", hc: P.hair.black, top: P.red2, bottom: P.navy, skin: P.skin[3], arms: ["out", "down"] }) + h.motion(`M150,118 v12 M136,122 v10 M164,122 v10`),
  })),
  // ===== la escalera =====
  escalera_1: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall3, window: false, frame: true }),
    subj: stairs(k, P, 40, 236, 6, 38, 28, 1) + k.person({ x: 135, y: 152, age: "kid", hair: "kid", hc: P.hair.red, top: P.teal, bottom: P.blue, legs: "walk", arms: ["down", "up"] })
      + h.arrow(66, 120, 106, 88, P.red2, 5),
  })),
  escalera_2: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wallGreen, window: false }),
    subj: stairs(k, P, 260, 236, 6, 38, 28, -1) + k.person({ x: 146, y: 180, hair: "bald", hc: P.hair.gray, glasses: true, must: true, top: P.brown, bottom: P.dark, skin: P.skin[1], arms: ["front", "down"] })
      + k.L(`M106,168 L96,226`, P.wood, 5) + h.arrow(80, 160, 54, 196, P.red2, 5),
  })),
  // ===== el jardín =====
  jardin_1: S((k, h, P) => ({
    bg: k.bg.outdoor() + h.house(-40, 196, 110, 80, { wall: P.cream }),
    subj: h.fence(70, 290, 220, 56) + [...Array(11)].map((_, i) => h.flower(40 + i * 23, 252 - (i % 2) * 8, [P.red2, P.gold, P.pink, P.purple, P.white, P.orange][i % 6], 1, 38 + (i % 3) * 8)).join("")
      + k.P(`M196,252 h44 l-6,30 h-32Z`, P.teal) + k.L(`M240,256 L268,236`, P.teal, 6) + k.L(`M200,256 q20,-30 40,0`, P.teal, 4),
  })),
  jardin_2: S((k, h, P) => ({
    bg: k.bg.outdoor() + h.fence(0, 300, 214, 44) + h.flower(40, 216, P.red2, .7) + h.flower(270, 216, P.gold, .7),
    subj: k.person({ x: 96, y: 252, age: "kid", hair: "kid", hc: P.hair.brown, top: P.red2, bottom: P.blue, legs: "run", arms: ["out", "out"], mood: "laugh" })
      + k.ball(160, 238, 15, P.gold) + k.person({ x: 222, y: 252, age: "kid", hair: "pony", hc: P.hair.blond, top: P.purple, bottom: P.navy, dress: true, arms: ["up", "up"], mood: "laugh" }),
  })),
  // ===== la pared =====
  pared_1: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall3, window: false }),
    subj: k.P(`M16,24 H162 q-10,30 0,60 q10,30 0,60 q-10,30 0,60 q8,20 0,26 H16Z`, P.blue2) + k.L(`M178,236 L172,64`, P.woodL, 4)
      + k.R(158, 34, 30, 34, P.blue2, 8) + k.L(`M173,68 L172,72`, P.grayD, 3)
      + k.person({ x: 222, y: 236, hair: "short", hc: P.hair.brown, top: P.paper, bottom: P.blue, hat: "cap", arms: ["out", "down"] }) + k.C(172, 140, 6, P.skin[0])
      + k.P(`M226,264 h56 l-8,14 h-42Z`, P.grayL) + k.E(252, 266, 22, 4, P.blue2),
  })),
  pared_2: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall2, window: false }),
    subj: k.clock(150, 86, 48) + k.D(`<circle cx="150" cy="34" r="3" fill="${P.dark}"/>`) + h.cabinet(66, 236, 168, 70) + h.plant2(94, 166, .8) + k.book(180, 166, 16, 34, P.teal) + k.book(197, 166, 14, 30, P.red2) + k.book(212, 166, 16, 36, P.gold),
  })),
  // ===== el suelo =====
  suelo_1: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wallGreen, floorY: 196, frame: true }),
    subj: k.R(0, 196, 300, 104, P.floor, 0) + h.rug(150, 250, 270, 70, P.lilac, P.white) + h.teddy(70, 256, .9, P.brown) + h.block(124, 260, 30, P.red2, "A") + h.block(158, 260, 30, P.blue2, "B") + h.block(140, 230, 30, P.gold, "C")
      + h.toyCar(232, 264, P.teal) + k.ball(258, 220, 14, P.red2) + k.book(196, 222, 28, 10, P.green),
  })),
  suelo_2: S((k, h, P) => ({
    bg: h.bathBg(),
    subj: h.tub(60, 236, 190, 68) + k.P(`M90,164 q-10,24 -6,52 l-4,30 M220,164 q14,30 10,56`, P.blueL) + k.L(`M88,170 q-12,30 -8,66 M226,170 q12,30 8,66`, P.blue2, 5)
      + k.E(150, 262, 140, 22, P.blue2) + k.D(`<ellipse cx="150" cy="262" rx="124" ry="16" fill="${P.blueL}"/>`) + h.duck(196, 262, 1) + h.drop(70, 250) + h.drop(250, 248) + h.bubbles([[110, 162, 10], [140, 156, 13], [176, 160, 11], [204, 164, 8]]),
  })),
  // ===== el techo =====
  techo_1: S((k, h, P) => ({
    bg: h.ceilBg({ wall: P.wall, frame: true }),
    subj: h.pendant(150, 40, 36, P.teal, true) + k.table(70, 200, 160, 16) + h.bowl(150, 200, P.red2),
  })),
  techo_2: S((k, h, P) => ({
    bg: h.ceilBg({ wall: P.wallGreen }),
    subj: k.line(`M150,40 V46`, P.grayD, 1.5) + h.spider(150, 60, 1) + k.person({ x: 150, y: 262, hair: "long", hc: P.hair.brown, top: P.orange, bottom: P.blue, arms: ["head", "head"], mood: "wow" })
      + h.motion(`M108,140 l-10,-6 M104,156 l-12,0 M192,140 l10,-6 M196,156 l12,0`),
  })),
  // ===== el armario =====
  armario_1: S((k, h, P) => ({
    bg: k.bg.bedroom({ window: false }),
    subj: h.wardrobe(78, 236, 144, 196, { open: true }) + h.shirt(104, 66, P.red2) + h.dress(146, 66, P.purple) + h.shirt(190, 66, P.blue2)
      + k.R(92, 184, 116, 8, P.woodL, 2) + k.R(98, 200, 40, 12, P.teal, 3) + k.R(98, 212, 40, 12, P.gold, 3) + k.R(160, 200, 40, 12, P.pink, 3) + k.R(160, 212, 40, 12, P.green, 3),
  })),
  armario_2: S((k, h, P) => ({
    bg: h.kitchenBg({ win: false }) + k.window(226, 34, 60, 60, P.sky),
    subj: k.R(70, 26, 150, 104, P.woodLL, 4) + k.R(77, 33, 136, 90, P.cream, 2) + k.R(77, 76, 136, 5, P.woodL, 1)
      + h.plates(110, 76, 5, 50) + h.plates(176, 76, 3, 44, P.blue2) + h.mug(102, 123, P.red2, .8) + h.mug(134, 123, P.teal, .8) + h.plateFront(178, 102, 20) + h.plateFront(196, 104, 18, P.white, P.red2)
      + k.P(`M70,26 L40,14 L40,140 L70,130Z`, P.woodL) + k.C(48, 78, 3.5, P.wood)
      + h.counter(30, 236, 240) + h.tap(196, 148),
  })),
  // ===== la estantería =====
  estanteria_1: S((k, h, P) => {
    const s = h.shelf(70, 236, 160, 200, 4);
    return { bg: k.bg.living({ window: false }), subj: s.g + s.boards.map((b, i) => h.books(s.x0, s.x1, b, s.rh - 8, i * 5)).join("") + h.plant2(110, 36, .7) };
  }),
  estanteria_2: S((k, h, P) => {
    const s = h.shelf(24, 236, 140, 176, 3);
    return {
      bg: k.bg.room({ wall: P.wall3 }),
      subj: s.g + h.books(s.x0, s.x1, s.boards[0], s.rh - 8, 1) + h.books(s.x0, s.x0 + 60, s.boards[1], s.rh - 8, 4) + h.books(s.x0, s.x1, s.boards[2], s.rh - 10, 7)
        + k.person({ x: 226, y: 236, hair: "pony", hc: P.hair.red, top: P.green, bottom: P.dark, arms: ["out", "down"] }) + h.plant2(140, s.boards[1], 1.1, P.red),
    };
  }),
  // ===== la nevera =====
  nevera_1: S((k, h, P) => {
    const b = 236, hh = 186, x = 80, sh = (q) => b - hh + hh * q;
    return {
      bg: h.kitchenBg({ win: false }) + k.window(226, 30, 60, 56),
      subj: h.fridge(x, b, 110, hh, { open: true }) + h.milk(116, sh(.6), 1.4) + k.food.cheese(160, sh(.6), .5) + k.food.egg(110, sh(.34) - 8, .4) + k.food.egg(132, sh(.34) - 8, .4) + k.food.apple(160, sh(.34) - 12, .4)
        + k.food.carrot(110, sh(.84) - 8, .6) + k.food.carrot(124, sh(.84) - 8, .6) + k.food.apple(160, sh(.84) - 12, .4, P.green),
    };
  }),
  nevera_2: S((k, h, P) => ({
    bg: h.kitchenBg({ win: false }),
    subj: h.fridge(40, 236, 100, 180, { open: true }) + k.person({ x: 230, y: 236, hair: "short", hc: P.hair.black, top: P.red2, bottom: P.navy, skin: P.skin[2], mood: "sad", arms: ["out", "out"] }),
  })),
  // ===== el horno =====
  horno_1: S((k, h, P) => {
    const w = h.ovenWin(60, 236, 180, 150);
    return {
      bg: h.kitchenBg({ win: false }) + k.window(228, 26, 60, 50),
      subj: h.oven(60, 236, 180, 150, { on: true }) + k.food.bread(150, w.wy + w.wh - 14, 1.1) + h.glass(w.wx, w.wy, w.ww, w.wh) + h.motion(`M110,76 q-6,-10 0,-20 q6,-10 0,-20 M150,76 q-6,-10 0,-20 q6,-10 0,-20 M190,76 q-6,-10 0,-20 q6,-10 0,-20`, P.orange),
    };
  }),
  horno_2: S((k, h, P) => ({
    bg: h.kitchenBg(),
    subj: h.oven(24, 236, 120, 120, { openDoor: true })
      + k.person({ x: 214, y: 236, hair: "long", hc: P.hair.brown, top: P.red2, bottom: P.navy, skin: P.skin[1], arms: ["front", "front"] })
      + h.pizza(214, 180) + h.mitt(170, 168) + h.mitt(258, 168) + k.line(`M150,168 q-6,-8 0,-16 q6,-8 0,-16`, P.white, 3),
  })),
  // ===== la ducha =====
  ducha_1: S((k, h, P) => ({
    bg: h.bathBg(),
    subj: h.showerHead(150, 30) + h.water(150, 30, 70) + k.person({ x: 150, y: 260, hair: "short", hc: P.hair.black, top: P.skin[0], bottom: P.blue, arms: ["down", "wave"], mood: "laugh" })
      + k.D(`<rect x="60" y="176" width="180" height="70" rx="6" fill="${P.white}" opacity=".9"/>`) + k.R(56, 172, 188, 8, P.grayL, 3) + k.R(54, 236, 192, 12, P.white, 3)
      + h.note(224, 98) + h.note(244, 70) + h.note(80, 92),
  })),
  ducha_2: S((k, h, P) => ({
    bg: h.bathBg(),
    subj: h.showerHead(150, 30) + h.drop(150, 70, 1.2) + k.person({ x: 150, y: 240, hair: "short", hc: P.hair.brown, top: P.rose, bottom: P.skin[0], dress: true, arms: ["hip", "hip"], mood: "angry" })
      + h.bubbles([[130, 96, 10], [148, 90, 12], [168, 96, 10], [118, 108, 7], [180, 108, 7]]) + k.R(54, 236, 192, 12, P.white, 3) + k.C(214, 120, 8, P.grayL) + k.R(212, 116, 30, 8, P.grayL, 3),
  })),
  // ===== el espejo =====
  espejo_1: S((k, h, P) => ({
    bg: k.bg.bedroom({ window: true, frame: false }),
    subj: h.mirror(36, 40, 104, 196, { frame: P.gold, inside: k.head({ x: 92, y: 116, r: 21, hair: "pony", hc: P.hair.black, skin: P.skin[2] }) + k.R(70, 140, 44, 60, P.teal, 14) })
      + k.person({ x: 214, y: 240, age: "kid", hair: "pony", hc: P.hair.black, skin: P.skin[2], top: P.teal, bottom: P.navy, dress: true, arms: ["head", "hip"] }),
  })),
  espejo_2: S((k, h, P) => ({
    bg: h.bathBg() + h.towel(236, 84, 40, 56, P.gold),
    subj: h.mirror(96, 18, 108, 92, { frame: P.white }) + h.basin(150, 236) + k.R(176, 120, 16, 14, P.teal, 3) + k.L(`M180,120 l-4,-16 M186,120 l4,-18`, P.red2, 3) + k.R(110, 124, 18, 8, P.pink, 3),
  })),
  // ===== la alfombra =====
  alfombra_1: S((k, h, P) => ({
    bg: k.bg.living(),
    subj: h.rug(150, 250, 250, 64, P.red, P.gold) + k.dog(150, 254, .95, P.tan, P.brown),
  })),
  alfombra_2: S((k, h, P) => ({
    bg: k.bg.living(),
    subj: h.rug(170, 254, 240, 58, P.teal, P.gold) + k.person({ x: 90, y: 248, hair: "curly", hc: P.hair.black, skin: P.skin[3], top: P.gold, bottom: P.blue, arms: ["down", "front"] })
      + k.L(`M130,168 L186,248`, P.grayD, 5) + k.R(172, 244, 46, 12, P.red2, 4) + k.L(`M190,246 q30,-40 56,-6`, P.grayD, 4) + k.E(250, 232, 28, 20, P.red2) + k.C(236, 252, 6, P.dark) + k.C(264, 252, 6, P.dark)
      + h.spark(130, 266, .8) + h.spark(110, 250, .6),
  })),
  // ===== la cortina =====
  cortina_1: S((k, h, P) => ({
    bg: `<rect width="300" height="300" fill="${P.blue}"/>` + k.R(0, 236, 300, 64, P.floor2, 0),
    subj: h.win(70, 44, 140, 130, { night: true, sill: false }) + h.rod(50, 36, 180) + h.curtain(54, 38, 82, 160, P.gold) + h.curtain(170, 38, 60, 160, P.gold)
      + k.person({ x: 254, y: 240, hair: "short", hc: P.hair.brown, top: P.blue2, bottom: P.blue2, arms: ["up", "down"], mood: "tired" }) + h.motion(`M150,110 h14 M146,124 h16`, P.white),
  })),
  cortina_2: S((k, h, P) => ({
    bg: h.bathBg(),
    subj: h.rod(40, 36, 220) + k.P(`M46,38 H254 V214 q-13,10 -26,0 q-13,10 -26,0 q-13,10 -26,0 q-13,10 -26,0 q-13,10 -26,0 q-13,10 -26,0 q-13,10 -26,0 q-13,10 -26,0Z`, P.white)
      + [[100, 80, P.orange], [190, 74, P.teal], [140, 130, P.red2], [86, 178, P.teal], [210, 160, P.orange]].map(([x, y, c]) => k.fish(x, y, 1, c)).join("")
      + k.line(`M60,40 V210 M86,40 V210 M112,40 V210 M138,40 V210 M164,40 V210 M190,40 V210 M216,40 V210 M242,40 V210`, P.blueL, 1.5) + h.bubbles([[160, 96, 4], [168, 86, 3], [230, 120, 4], [120, 166, 3]])
      + k.R(30, 196, 240, 40, P.blue2, 12) + k.R(24, 190, 252, 12, P.blue2, 6),
  })),
  // ===== la almohada =====
  almohada_1: S((k, h, P) => ({
    bg: k.bg.bedroom(),
    subj: h.bed(20, 236, 180, P.teal, { pillow: false }) + h.arrow(110, 100, 86, 128, P.white, 4)
      + k.person({ x: 236, y: 236, hair: "bun", hc: P.hair.red, top: P.purple, bottom: P.dark, arms: ["out", "out"] }) + h.pillow(144, 110, 92, 46, P.paper),
  })),
  almohada_2: S((k, h, P) => ({
    bg: k.bg.bedroom() + h.bed(110, 236, 180, P.purple),
    subj: k.person({ x: 90, y: 246, age: "kid", hair: "kid", hc: P.hair.brown, top: P.red2, bottom: P.blue, arms: ["up", "up"], mood: "laugh" }) + h.pillow(90, 108, 88, 40, P.white)
      + k.person({ x: 214, y: 246, age: "kid", hair: "pony", hc: P.hair.black, skin: P.skin[2], top: P.gold, bottom: P.navy, arms: ["up", "up"], mood: "laugh" }) + h.pillow(214, 108, 88, 40, P.rose)
      + [[150, 60, 20], [140, 90, -30], [162, 120, 50], [40, 70, 10], [266, 66, -20]].map(([x, y, r]) => k.E(x, y, 8, 3.5, P.white, r)).join(""),
  })),
  // ===== la manta =====
  manta_1: S((k, h, P) => ({
    bg: k.bg.living({ window: false }) + k.window(196, 36, 80, 70, P.grayL) + [...Array(12)].map((_, i) => `<circle cx="${206 + (i * 23) % 60}" cy="${46 + (i * 17) % 50}" r="2.6" fill="#fff"/>`).join(""),
    subj: k.sofa(50, 236, 200, P.blue2) + k.person({ x: 150, y: 236, legs: "sit", hair: "short", hc: P.hair.brown, top: P.gray, bottom: P.gray, mood: "sad", arms: ["front", "front"] })
      + k.P(`M118,146 Q150,132 182,146 L198,236 H102Z`, P.red2) + k.line(`M114,180 H186 M110,200 H190 M106,220 H194`, P.gold, 3) + k.C(146, 168, 6, P.skin[0]) + k.C(156, 170, 6, P.skin[0])
      + h.motion(`M110,98 q-6,4 0,8 q6,4 0,8 M190,98 q6,4 0,8 q-6,4 0,8`, P.ink),
  })),
  manta_2: S((k, h, P) => ({
    bg: k.bg.park(),
    subj: k.P(`M40,220 L260,220 L290,282 L10,282Z`, P.red2) + k.D(`<path d="M40,220 L10,282 M95,220 L80,282 M150,220 L150,282 M205,220 L220,282 M260,220 L290,282 M25,251 H275" stroke="${P.white}" stroke-width="9" opacity=".75"/>`)
      + h.sitG({ x: 82, y: 252, top: P.teal, bottom: P.blue, head: { hair: "long", hc: P.hair.brown, mood: "eat" }, hands: [[70, 204], [104, 214]] }) + k.food.apple(70, 200, .3)
      + h.sitG({ x: 218, y: 252, top: P.gold, bottom: P.dark, skin: P.skin[3], head: { hair: "curly", hc: P.hair.black, mood: "happy" }, hands: [[196, 214], [234, 200]] })
      + k.P(`M128,262 h46 l-6,-32 h-34Z`, P.woodLL) + k.L(`M134,232 q17,-24 34,0`, P.wood, 4) + k.food.banana(150, 232, .4) + k.food.bread(150, 274, .5),
  })),
  // ===== el balcón =====
  balcon_1: S((k, h, P) => ({
    bg: h.facadeBg(P.wall2),
    subj: k.R(90, 50, 120, 170, P.paper, 3) + k.R(98, 58, 104, 162, P.blueL, 1) + k.R(148, 58, 4, 162, P.paper, 0)
      + h.plant2(70, 226, 1.3, P.red) + h.plant2(228, 226, 1.3, P.teal) + h.plant2(118, 226, .9, P.orange) + h.plant2(186, 226, .9, P.red)
      + h.balcony(40, 226, 220, P.dark) + [70, 110, 150, 190, 230].map((x, i) => h.flower(x, 186, [P.red2, P.gold, P.pink, P.red2, P.purple][i], .7, 26)).join("") + k.R(50, 180, 200, 14, P.red, 3),
  })),
  balcon_2: S((k, h, P) => ({
    bg: h.facadeBg(P.wall3) + k.R(100, 40, 100, 186, P.paper, 3) + k.R(108, 48, 84, 178, P.blueL, 1),
    subj: k.person({ x: 96, y: 236, hair: "long", hc: P.hair.blond, top: P.pink, bottom: P.blue, arms: ["down", "hold"] }) + h.mug(108, 164, P.white, .8)
      + k.person({ x: 204, y: 236, hair: "short", hc: P.hair.black, skin: P.skin[3], top: P.teal, bottom: P.dark, arms: ["hold", "down"], beard: true }) + h.mug(192, 164, P.red2, .8)
      + h.balcony(30, 236, 240, P.dark) + h.plant2(150, 196, .9, P.red),
  })),
  // ===== la basura =====
  basura_1: S((k, h, P) => ({
    bg: k.bg.night() + h.house(-30, 236, 120, 120, { wall: P.blue, roof: P.navy }) + h.streetlamp(270, 236, true),
    subj: h.bin(226, 236, P.green, 56, 76) + k.person({ x: 144, y: 236, hair: "short", hc: P.hair.brown, top: P.red2, bottom: P.blue, legs: "walk", arms: ["down", "down"] }) + h.trashBag(184, 186),
  })),
  basura_2: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall3 }),
    subj: h.bin(226, 236, P.blue2, 56, 70) + h.paperBall(218, 162, 7) + h.paperBall(236, 164, 6) + k.person({ x: 96, y: 236, hair: "pony", hc: P.hair.red, top: P.green, bottom: P.dark, arms: ["down", "out"] })
      + k.line(`M164,138 Q190,96 212,130`, P.gray, 2) + k.D(`<path d="M164,138 Q190,96 212,130" stroke="${P.white}" stroke-width="3" fill="none" stroke-dasharray="4 6"/>`) + h.paperBall(208, 124, 9),
  })),
  // ===== la toalla =====
  toalla_1: S((k, h, P) => ({
    bg: h.bathBg(),
    subj: h.towel(96, 60, 108, 140, P.blue2) + h.towel(230, 110, 40, 60, P.white, P.blue2) + h.basin(46, 236) + k.R(100, 236, 100, 16, P.blue, 6),
  })),
  toalla_2: S((k, h, P) => ({
    bg: k.bg.beach(),
    subj: k.person({ x: 150, y: 250, hair: "long", hc: P.hair.brown, skin: P.skin[2], top: P.red2, bottom: P.blue, glasses: true, legs: "walk", arms: ["hold", "hold"], hat: "sun" })
      + k.R(122, 148, 56, 40, P.blue2, 5) + k.D(`<path d="M124,160 H176 M124,172 H176" stroke="${P.white}" stroke-width="5"/>`) + k.C(140, 178, 6, P.skin[2]) + k.C(160, 178, 6, P.skin[2])
      + k.P(`M30,256 L110,250 L120,286 L20,292Z`, P.red2) + k.D(`<path d="M28,268 L114,262 M26,280 L117,274" stroke="${P.white}" stroke-width="5"/>`)
      + k.R(212, 210, 54, 40, P.gold, 8) + k.L(`M220,212 q19,-28 38,0`, P.gold, 4),
  })),
  // ===== limpiar =====
  limpiar_1: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall, window: false }),
    subj: h.win(30, 40, 156, 150, { hills: true }) + k.D(`<circle cx="66" cy="78" r="12" fill="${P.brown}" opacity=".4"/><circle cx="84" cy="150" r="10" fill="${P.brown}" opacity=".35"/><circle cx="60" cy="130" r="7" fill="${P.brown}" opacity=".35"/>`)
      + h.spark(140, 72, 1) + h.spark(158, 140, .8) + h.spark(124, 110, .6)
      + k.person({ x: 228, y: 236, hair: "bun", hc: P.hair.brown, top: P.teal, bottom: P.navy, skin: P.skin[1], arms: ["up", "hold"] }) + h.cloth(186, 94) + h.spray(244, 170),
  })),
  limpiar_2: S((k, h, P) => ({
    bg: h.kitchenBg(),
    subj: k.person({ x: 178, y: 236, hair: "short", hc: P.hair.blond, top: P.purple, bottom: P.dark, arms: ["front", "front"] }) + k.table(30, 166, 240, 50)
      + h.plates(62, 166, 3, 52) + k.D(`<circle cx="100" cy="162" r="2" fill="${P.brown}"/><circle cx="110" cy="164" r="2.4" fill="${P.brown}"/><circle cx="92" cy="163" r="1.8" fill="${P.brown}"/>`)
      + h.cloth(214, 160, P.gold) + k.C(214, 156, 6, P.skin[0]) + h.spark(176, 150, .8) + h.spark(250, 150, .7),
  })),
  // ===== abrir =====
  abrir_1: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall2, window: false }),
    subj: h.win(46, 30, 208, 170, { sash: .42, hills: true, sun: true, inside: k.bird(150, 72, .9) }) + k.D(`<path d="M150,40 L80,236 H220Z" fill="${P.sun}" opacity=".25"/>`)
      + k.person({ x: 150, y: 250, hair: "short", hc: P.hair.brown, top: P.blue2, bottom: P.blue2, face: "back", arms: ["out", "out"] }),
  })),
  abrir_2: S((k, h, P) => ({
    bg: h.hallBg(),
    subj: h.doorOpen(56, 236, 96, 176, P.woodL, { view: h.outsideView(56, 60, 96, 176) + k.tree(110, 220, .45), sw: 30 }) + k.D(`<path d="M56,236 L152,236 L190,300 L20,300Z" fill="${P.sun}" opacity=".35"/>`)
      + k.person({ x: 218, y: 240, age: "kid", hair: "pony", hc: P.hair.blond, top: P.red2, bottom: P.blue, dress: true, arms: ["out", "down"] }),
  })),
  // ===== cerrar =====
  cerrar_1: S((k, h, P) => ({
    bg: k.bg.living({ frame: false, window: true, wx: 40, wy: 40 }),
    subj: k.R(144, 52, 104, 184, P.paper, 3) + k.R(150, 58, 92, 178, P.navy, 1) + k.P(`M150,58 L222,66 L222,240 L150,236Z`, P.woodL) + k.C(212, 150, 4, P.gold)
      + k.line(`M228,90 q8,8 0,16 M232,140 q8,8 0,16`, P.white, 2.2)
      + k.person({ x: 268, y: 240, age: "kid", hair: "kid", hc: P.hair.black, top: P.gold, bottom: P.blue, skin: P.skin[2], arms: ["out", "down"] })
      + k.person({ x: 76, y: 240, hair: "long", hc: P.hair.brown, top: P.teal, bottom: P.navy, arms: ["down", "point"] }) + h.motion(`M196,118 q8,10 0,20 M186,124 q6,6 0,12`),
  })),
  cerrar_2: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wallBlue, window: false }),
    subj: h.win(30, 40, 170, 150, { sash: .8, rain: true }) + h.drop(70, 202, .8) + h.drop(130, 200, .7) + k.E(110, 190, 30, 4, P.blue2)
      + k.person({ x: 244, y: 240, hair: "long", hc: P.hair.black, top: P.red2, bottom: P.dark, skin: P.skin[2], arms: ["out", "down"] }) + h.motion(`M150,96 h-14 M150,116 h-18 M150,136 h-14`),
  })),
  // ===== vivir =====
  vivir_1: S((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(270, 206, .6),
    subj: h.house(20, 220, 150, 110, { wall: P.wallBlue, roof: P.red2, door: P.red }) + h.fence(0, 180, 236, 36) + [20, 50, 140, 166].map((x, i) => h.flower(x, 246, [P.red2, P.gold, P.pink, P.purple][i], .7)).join("")
      + k.person({ x: 226, y: 246, hair: "short", hc: P.hair.brown, top: P.orange, bottom: P.blue, arms: ["point", "wave"] }),
  })),
  vivir_2: S((k, h, P) => ({
    bg: k.bg.street() + k.car(60, 282, P.gold, .7),
    subj: k.R(150, 236, 30, 6, P.gray, 0) + h.streetlamp(234, 250, false)
      + k.person({ x: 150, y: 250, hair: "short", hc: P.hair.black, skin: P.skin[3], top: P.red2, bottom: P.navy, arms: ["wave", "down"], glasses: true }) + k.R(162, 196, 26, 22, P.brown, 3),
  })),
  // ===== dormir =====
  dormir_1: S((k, h, P) => ({
    bg: h.nightRoom(),
    subj: h.sleeper(30, 236, 230, P.teal, { hair: "kid", hc: P.hair.brown }) + h.teddy(230, 152, .5, P.brown) + h.zzz(86, 112, P.white),
  })),
  dormir_2: S((k, h, P) => ({
    bg: k.bg.living(),
    subj: k.sofa(50, 236, 200, P.blue2) + h.dogLie(156, 188, 1, P.tan, P.brown) + h.zzz(102, 120, P.navy),
  })),
  // ===== barrer =====
  barrer_1: S((k, h, P) => ({
    bg: h.kitchenBg() + h.counter(0, 236, 70),
    subj: k.person({ x: 140, y: 240, hair: "bun", hc: P.hair.black, skin: P.skin[2], top: P.red2, bottom: P.navy, arms: ["front", "front"] }) + h.broom(106, 132, 186, 226, P.gold)
      + k.C(100, 160, 6, P.skin[2]) + k.C(124, 182, 6, P.skin[2]) + k.D(`<circle cx="232" cy="266" r="3" fill="${P.grayD}"/><circle cx="244" cy="262" r="2.5" fill="${P.grayD}"/><circle cx="226" cy="258" r="2" fill="${P.grayD}"/><circle cx="240" cy="270" r="2" fill="${P.grayD}"/>`)
      + k.P(`M256,250 h30 v22 h-30Z`, P.red) + k.L(`M286,256 l10,-16`, P.red, 5) + h.motion(`M200,262 q10,6 20,0 M196,250 q10,6 20,0`),
  })),
  barrer_2: S((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(250, 200, .9),
    subj: k.person({ x: 120, y: 246, hair: "bald", hc: P.hair.gray, must: true, glasses: true, skin: P.skin[0], top: P.green, bottom: P.brown, arms: ["front", "front"] }) + h.broom(86, 130, 176, 232, P.brownD)
      + [[200, 256, P.orange, 10], [214, 252, P.gold, -30], [226, 258, P.red, 40], [208, 262, P.brown, 0], [234, 250, P.orange, -10], [220, 246, P.gold, 60], [248, 260, P.red, 20]].map(([x, y, c, r]) => h.leaf(x, y, c, r)).join("")
      + h.leaf(70, 150, P.orange, 30) + h.leaf(260, 120, P.gold, -20) + h.leaf(40, 210, P.red, 70),
  })),
  // ===== ordenar =====
  ordenar_1: S((k, h, P) => ({
    bg: k.bg.bedroom(),
    subj: h.openBox(60, 236, 100, 66, P.red) + h.block(76, 186, 28, P.blue2, "A") + k.ball(124, 176, 14, P.gold) + k.R(56, 170, 108, 66, P.red, 6) + k.R(56, 170, 108, 12, P.redD, 4) + k.text(110, 216, "★", 22, P.gold)
      + k.person({ x: 222, y: 246, age: "kid", hair: "kid", hc: P.hair.brown, top: P.teal, bottom: P.blue, arms: ["out", "down"] }) + h.teddy(170, 186, .55) + h.arrow(170, 128, 150, 150, P.white, 3)
      + h.block(250, 270, 24, P.green, "B"),
  })),
  ordenar_2: S((k, h, P) => {
    const s = h.shelf(24, 236, 150, 196, 3), cols = [P.red2, P.blue2, P.gold];
    return {
      bg: k.bg.living({ window: false }),
      subj: s.g + s.boards.map((b, r) => h.books(s.x0, s.x1 - (r === 0 ? 20 : 0), b, s.rh - 8, r * 3, { color: () => cols[r] })).join("")
        + k.person({ x: 230, y: 236, hair: "short", hc: P.hair.brown, beard: true, top: P.green, bottom: P.dark, arms: ["out", "down"] }) + k.R(156, 112, 14, 40, P.red2, 2),
    };
  }),
  // ===== encender =====
  encender_1: S((k, h, P) => ({
    bg: h.kitchenBg({ win: false }) + k.R(0, 0, 300, 300, P.navy, 0).replace("<rect", "<rect opacity=\".25\""),
    subj: h.counter(20, 236, 140) + h.pot(70, 144, P.red2, false) + h.pendant(90, 0, 40, P.gold, true) + h.sw(256, 140, true)
      + k.person({ x: 194, y: 236, hair: "long", hc: P.hair.brown, top: P.purple, bottom: P.blue, arms: ["down", "out"] }) + h.motion(`M262,116 l6,-8 M272,130 l10,-2`),
  })),
  encender_2: S((k, h, P) => ({
    bg: k.bg.living({ window: false }),
    subj: h.cabinet(30, 236, 120, 60) + h.tv(90, 176, true) + k.person({ x: 230, y: 236, hair: "short", hc: P.hair.black, beard: true, top: P.blue2, bottom: P.dark, skin: P.skin[2], arms: ["point", "down"] })
      + h.remote(166, 128) + k.D(`<path d="M154,124 q-8,-8 0,-16 M146,128 q-14,-14 0,-28" stroke="${P.red2}" stroke-width="2.5" fill="none"/>`),
  })),
  // ===== apagar =====
  apagar_1: S((k, h, P) => ({
    bg: h.nightRoom(),
    subj: h.bed(80, 236, 200, P.teal, { blanket: false }) + h.nightstand(10, 236, 62, 66) + h.tlamp(40, 170, P.grayL, false, .9)
      + k.R(102, 120, 46, 56, P.blue2, 15) + k.head({ x: 125, y: 98, r: 21, hc: P.hair.brown, mood: "tired" }) + h.arm(108, 132, 58, 140, P.blue2)
      + k.R(96, 150, 176, 46, P.teal, 14) + h.motion(`M40,96 l-6,-8 M54,96 l4,-10 M26,108 l-10,-2`, P.white),
  })),
  apagar_2: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall }) + h.bunting(0, 300, 16, 10) + h.balloon(40, 80, P.teal) + h.balloon(262, 84, P.red2),
    subj: k.person({ x: 222, y: 236, age: "kid", hair: "long", hc: P.hair.brown, top: P.purple, bottom: P.navy, mood: "wow", arms: ["hold", "hold"] })
      + k.P(`M206,120 L222,78 L238,120Z`, P.gold) + k.C(222, 78, 5, P.red2)
      + k.table(30, 206, 160, 10) + h.cake(110, 206, false) + h.motion(`M196,152 L160,142 M196,160 L156,156 M196,146 L166,128`, P.blue2),
  })),
  // ===== alquilar =====
  alquilar_1: S((k, h, P) => ({
    bg: k.bg.street(),
    subj: h.building(90, 236, 120, 4, P.wall2, { cols: 2 }) + h.sign(100, 128, 100, 30, "SE ALQUILA", { post: false, size: 13 })
      + k.person({ x: 60, y: 246, hair: "long", hc: P.hair.red, top: P.teal, bottom: P.blue, arms: ["down", "up"], mood: "laugh" }) + h_key(k, 100, 98, 1.2, P.gold, P)
      + k.person({ x: 244, y: 246, hair: "short", hc: P.hair.black, skin: P.skin[3], top: P.gold, bottom: P.dark, arms: ["wave", "down"], mood: "laugh" }),
  })),
  alquilar_2: S((k, h, P) => ({
    bg: k.bg.beach(),
    subj: h.house(30, 224, 140, 96, { wall: P.blueL, roof: P.teal, door: P.white }) + h.sign(180, 50, 96, 30, "SE ALQUILA", { post: 160, size: 13 })
      + k.person({ x: 230, y: 268, hair: "long", hc: P.hair.blond, top: P.pink, bottom: P.blue, arms: ["down", "wave"], hat: "sun" }) + k.R(250, 222, 34, 44, P.red2, 6) + k.R(262, 214, 10, 10, P.dark, 2),
  })),
  // ===== mudarse =====
  mudarse_1: S((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: h.house(110, 206, 170, 116, { wall: P.white, roof: P.blue, door: P.red2 }) + h.box(20, 260, 54, 40) + h.box(30, 220, 40, 30, { c: P.woodLL })
      + k.person({ x: 104, y: 262, hair: "short", hc: P.hair.brown, top: P.red2, bottom: P.blue, arms: ["front", "front"], legs: "walk" }) + h.box(76, 214, 56, 40)
      + k.person({ x: 214, y: 262, hair: "pony", hc: P.hair.black, skin: P.skin[2], top: P.gold, bottom: P.navy, arms: ["front", "front"] }) + h.box(186, 214, 56, 40, { c: P.woodLL }),
  })),
  mudarse_2: S((k, h, P) => ({
    bg: k.bg.street(),
    subj: h.truck(60, 262, P.white) + k.R(66, 136, 158, 100, P.brownD, 4) + h.box(76, 236, 50, 44) + h.box(130, 236, 44, 60, { c: P.woodLL }) + h.box(84, 192, 36, 30, { c: P.woodLL }) + k.chair(170, 236, P.red)
      + k.person({ x: 32, y: 270, hair: "curly", hc: P.hair.black, skin: P.skin[3], top: P.teal, bottom: P.navy, arms: ["front", "front"], legs: "walk" }) + h.box(6, 216, 52, 36),
  })),
  // ===== fregar =====
  fregar_1: S((k, h, P) => ({
    bg: h.kitchenBg({ night: true }),
    subj: k.person({ x: 140, y: 236, hair: "long", hc: P.hair.black, top: P.red2, bottom: P.navy, skin: P.skin[2], arms: ["hold", "hold"] })
      + h.counter(20, 236, 260, 70) + h.tap(96, 166) + h.bubbles([[100, 160, 8], [116, 156, 10], [176, 160, 9], [190, 156, 6], [130, 162, 6]])
      + h.plateFront(146, 150, 20) + k.C(128, 150, 6, P.skin[2]) + k.C(164, 152, 6, P.skin[2]) + k.R(158, 138, 10, 6, P.gold, 2)
      + h.plates(244, 166, 4, 46) + k.R(36, 134, 18, 32, P.teal, 5) + k.R(41, 126, 8, 9, P.white, 2),
  })),
  fregar_2: S((k, h, P) => ({
    bg: h.kitchenBg() + h.counter(0, 236, 90),
    subj: k.person({ x: 150, y: 236, hair: "short", hc: P.hair.brown, beard: true, top: P.teal, bottom: P.dark, arms: ["front", "front"] }) + h.mop(118, 140, 204, 244)
      + k.C(110, 156, 6, P.skin[0]) + k.C(132, 176, 6, P.skin[0]) + h.bucket(70, 270) + k.D(`<path d="M190,276 q30,-6 70,0 M200,286 q30,-6 70,0" stroke="${P.white}" stroke-width="3" fill="none"/>`) + h.spark(258, 258, .9) + h.spark(232, 290, .6),
  })),
  // ===== cómodo =====
  comodo_1: S((k, h, P) => ({
    bg: k.bg.living(),
    subj: k.sofa(46, 236, 208, P.purple) + k.R(66, 148, 46, 40, P.gold, 14) + k.R(188, 148, 46, 40, P.teal, 14)
      + k.person({ x: 150, y: 236, legs: "sit", hair: "short", hc: P.hair.black, skin: P.skin[1], top: P.orange, bottom: P.blue, arms: ["head", "head"], mood: "sleep" })
      + k.line(`M141,123 q9,6 18,0`, P.ink, 2.2) + h.heart(196, 96, 1) + h.heart(216, 74, .7),
  })),
  comodo_2: S((k, h, P) => ({
    bg: k.bg.bedroom({ floorY: 200 }),
    subj: h.rug(150, 262, 280, 60, P.lilac, P.white) + h.slipper(96, 266, P.pink) + h.slipper(204, 270, P.pink) + h.heart(150, 186, 1.2) + h.heart(176, 162, .8),
  })),
  // ===== oscuro =====
  oscuro_1: S((k, h, P) => ({
    bg: `<rect width="300" height="300" fill="${P.ink}"/>` + k.R(0, 236, 300, 64, P.dark, 0) + k.window(206, 36, 70, 60, P.navy),
    subj: k.D(`<path d="M150,150 L40,90 L60,250 Z" fill="${P.sun}" opacity=".35"/>`) + h.bed(20, 236, 120, P.dark, { pc: P.grayD })
      + k.person({ x: 196, y: 236, hair: "short", hc: P.hair.black, top: P.navy, bottom: P.dark, mood: "wow", arms: ["out", "down"] }) + k.R(122, 136, 16, 10, P.grayL, 3) + h.glow(124, 141, 10, P.sun, .9),
  })),
  oscuro_2: S((k, h, P) => ({
    bg: `<rect width="300" height="300" fill="${P.ink}"/>` + `<circle cx="60" cy="50" r="14" fill="${P.cloud}"/><circle cx="66" cy="45" r="12" fill="${P.ink}"/>` + k.R(0, 250, 300, 50, P.dark, 0),
    subj: h.building(0, 250, 110, 4, P.navy, { cols: 2, glass: P.dark, lit: [2, 1] }) + h.building(190, 250, 110, 3, P.navy, { cols: 2, glass: P.dark }) + h.streetlamp(140, 250, false)
      + k.cat(180, 252, .6, P.dark, P.gold),
  })),
  // ===== ordenado =====
  ordenado_1: S((k, h, P) => {
    const s = h.shelf(196, 236, 90, 130, 2);
    return {
      bg: k.bg.bedroom(),
      subj: h.bed(14, 236, 160, P.blue2) + s.g + h.books(s.x0, s.x1, s.boards[0], s.rh - 8, 0, { cols: [P.red2, P.red2, P.gold, P.gold, P.teal, P.teal] }) + h.box(s.x0 + 4, s.boards[1], 68, 40, { c: P.teal })
        + h.spark(60, 120, 1, P.gold) + h.spark(170, 96, .8, P.gold) + h.spark(260, 90, 1, P.gold) + k.R(100, 252, 30, 12, P.red2, 5) + k.R(134, 252, 30, 12, P.red2, 5),
    };
  }),
  ordenado_2: S((k, h, P) => ({
    bg: h.kitchenBg({ win: false }),
    subj: h.counter(10, 236, 280) + k.R(30, 40, 240, 6, P.grayD, 2) + [60, 110, 160, 210, 252].map(x => h.pan(x, 84, 16)).join("") + [40, 72, 104].map((x, i) => h.jar(x, 139, 26, 38, [P.gold, P.tan, P.red2][i])).join("")
      + k.person({ x: 200, y: 236, hair: "short", hc: P.hair.brown, glasses: true, top: P.blue2, bottom: P.dark, arms: ["hip", "hip"] }) + h.spark(150, 120, 1, P.gold) + h.spark(270, 130, .8, P.gold),
  })),
  // ===== desordenado =====
  desordenado_1: S((k, h, P) => ({
    bg: k.bg.bedroom({ frame: false }),
    subj: h.bed(10, 236, 160, P.orange, { blanket: false }) + k.P(`M70,152 L172,166 L182,236 L120,230 L90,186Z`, P.orange) + k.g("rotate(-30 50 152)", h.pillow(50, 152, 60, 24))
      + h.tshirtFlat(50, 260, P.blue2, -20) + h.sock(118, 262, P.red2, 50) + h.sock(250, 268, P.green, -30) + k.g("rotate(14 210 266)", k.book(196, 270, 30, 10, P.teal)) + h.paperBall(150, 270, 7) + h.paperBall(26, 210, 6)
      + k.person({ x: 230, y: 240, hair: "kid", hc: P.hair.brown, top: P.green, bottom: P.blue, age: "kid", arms: ["head", "down"], mood: "wow" }),
  })),
  desordenado_2: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall3, frame: true }),
    subj: k.person({ x: 150, y: 236, legs: "sit", hair: "long", hc: P.hair.black, top: P.red2, bottom: P.dark, mood: "sad", arms: ["head", "head"] })
      + k.table(20, 170, 260, 46) + h.laptop(150, 170) + k.g("rotate(-12 60 160)", k.R(40, 150, 46, 16, P.paper, 2)) + k.g("rotate(16 230 150)", k.R(206, 138, 50, 20, P.paper, 2)) + k.R(220, 128, 18, 18, P.gold, 1)
      + h.mug(78, 170, P.teal, .7) + h.mug(96, 172, P.red, .6) + k.g("rotate(-20 254 160)", k.book(240, 170, 34, 10, P.blue)) + h.paperBall(40, 256, 8) + h.paperBall(250, 260, 7) + h.paperBall(70, 270, 6),
  })),
  // ===== en casa =====
  en_casa_1: S((k, h, P) => ({
    bg: k.bg.living({ window: false }),
    subj: h.win(150, 28, 130, 110, { rain: true }) + k.sofa(30, 236, 200, P.red2)
      + k.person({ x: 118, y: 236, legs: "sit", hair: "short", hc: P.hair.brown, top: P.blue2, bottom: P.blue2, arms: ["hold", "down"] }) + h.mug(110, 172, P.gold, .8) + k.cat(190, 188, .6, P.gray),
  })),
  en_casa_2: S((k, h, P) => ({
    bg: h.kitchenBg(),
    subj: k.person({ x: 100, y: 236, legs: "sit", hair: "short", hc: P.hair.black, beard: true, top: P.paper, bottom: P.blue, skin: P.skin[3], arms: ["hold", "hold"] })
      + k.table(30, 166, 240, 50) + k.R(132, 112, 70, 50, P.gray, 5) + k.C(167, 137, 6, P.white) + k.P(`M126,166 L132,160 H202 L208,166Z`, P.grayD) + k.C(128, 160, 6, P.skin[3]) + h.mug(226, 166, P.red2, .8) + k.dog(240, 236, .45, P.tan, P.brown) + k.R(222, 236, 1, 1, P.tan, 0),
  })),
  // ===== ¡adelante! =====
  adelante_1: S((k, h, P) => ({
    bg: h.facadeBg(P.wall2),
    subj: h.doorOpen(40, 236, 96, 176, P.red2, { inside: P.wall, sw: 26, side: "left" }) + k.R(40, 200, 96, 36, P.floor, 0)
      + k.person({ x: 88, y: 236, hair: "long", hc: P.hair.brown, top: P.teal, bottom: P.navy, skin: P.skin[1], arms: ["down", "out"], mood: "laugh" })
      + k.person({ x: 226, y: 250, hair: "short", hc: P.hair.black, top: P.gold, bottom: P.dark, skin: P.skin[3], arms: ["hold", "down"] }) + h.flower(220, 186, P.red2, 1, 16) + h.flower(232, 188, P.pink, 1, 20),
  })),
  adelante_2: S((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall3, window: false }) + h.picture(190, 40, 70, 50, P.paper),
    subj: h.doorOpen(14, 236, 70, 160, P.woodL, { inside: P.grayL, sw: 18 }) + k.person({ x: 50, y: 236, hair: "short", hc: P.hair.gray, must: true, top: P.navy, bottom: P.navy, skin: P.skin[0], arms: ["down", "down"] })
      + k.chair(118, 236, P.teal)
      + k.person({ x: 240, y: 236, legs: "sit", hair: "bun", hc: P.hair.black, glasses: true, top: P.red2, bottom: P.dark, skin: P.skin[2], arms: ["out", "hold"], mood: "laugh" })
      + k.R(176, 166, 124, 70, P.wood, 4) + k.R(172, 160, 132, 10, P.woodL, 3) + k.R(262, 150, 30, 10, P.white, 2) + h.mug(198, 160, P.teal, .7),
  })),
};

// ---------- helpers that need no state ----------
function D_confetti(k, P) { return k.D([[30, 120, P.red2], [70, 100, P.teal], [150, 60, P.gold], [180, 90, P.pink], [270, 120, P.purple], [130, 110, P.blue2], [210, 40, P.red2]].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="6" height="10" fill="${c}" transform="rotate(${i * 37} ${x} ${y})"/>`).join("")); }
function D_keyhole(k, x, y, P) { return k.D(`<circle cx="${x}" cy="${y - 6}" r="4" fill="${P.ink}"/><path d="M${x - 2.5},${y - 4} h5 l2,12 h-9Z" fill="${P.ink}"/>`); }
// key: round bow with a hole at (x,y), shaft to the left, teeth below
function h_key(k, x, y, s, c, P) {
  return k.R(x - 30 * s, y - 2.5 * s, 22 * s, 5 * s, c, 2) + k.R(x - 30 * s, y + 1 * s, 4 * s, 6 * s, c, 1) + k.R(x - 22 * s, y + 1 * s, 4 * s, 5 * s, c, 1)
    + k.C(x, y, 10 * s, c) + k.D(`<circle cx="${x + 2 * s}" cy="${y}" r="${3.5 * s}" fill="${P.ink}" opacity=".45"/>`);
}
// stairs: dir 1 rises to the right from x0; dir -1 rises to the left from x0
function stairs(k, P, x0, base, n, sw, sh, dir) {
  let g = "";
  for (let i = 0; i < n; i++) {
    const w = sw * (n - i), x = dir > 0 ? x0 + i * sw : x0 - i * sw - w;
    g += k.R(x, base - (i + 1) * sh, w, sh, i % 2 ? P.woodL : P.woodLL, 2);
  }
  const ax = x0, ay = base - sh - 70, bx = x0 + dir * n * sw, by = base - n * sh - 70;
  for (let i = 0; i <= n; i += 1) { const px = x0 + dir * (i * sw + sw / 2), py = base - (i + 1) * sh; if (i < n) g += k.R(px - 2, py - 70 + (sh / 2) * 0, 4, 70, P.wood, 1); }
  return g + k.L(`M${ax},${ay} L${bx},${by}`, P.wood, 7);
}
