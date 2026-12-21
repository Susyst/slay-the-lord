// The overworld in the Game Boy Advance manner: flat bright ground, plump trees in rows, rounded
// terrain edges with a drawn lip, clean buildings. No noise, no dithering: every texture here is a small
// repeating pattern, and every curve comes from rounding the tile grid.

// ---------------------------------------------------------------- palettes
const GP = {
  day: {
    grass: S(["#58b060", "#68c068", "#78cc70", "#90dc80"]), tall: S(["#185838", "#287848", "#40a050", "#70c858", "#b0e870"]),
    tree: S(["#184840", "#206050", "#287c50", "#389850", "#50b058", "#80cc60", "#b0e078"]), slim: S(["#103838", "#184c44", "#206450", "#30805c", "#48986c", "#70b880", "#98d098"]),
    sand: S(["#a89858", "#c8b878", "#e0d090", "#ece0a8", "#f8f0c0"]), dirt: S(["#805038", "#a06848", "#b87c54", "#c89068", "#dca880"]),
    rock: S(["#482820", "#683828", "#885038", "#a86c4c", "#c88c64", "#ecb888"]), water: S(["#3868b0", "#4888d0", "#60a8e8", "#80c4f0", "#b0e4f8", "#ffffff"]),
    pave: S(["#7878a0", "#9898b8", "#b0b0cc", "#c8c8dc", "#e0e0f0"]), wall: S(["#484868", "#686890", "#8080a8", "#9c9cc0", "#c0c0dc"]),
  },
  hollow: {
    grass: S(["#308070", "#38907a", "#429c80", "#58b090"]), tall: S(["#0c3c40", "#185850", "#287860", "#48a078", "#88d0a0"]),
    tree: S(["#102c44", "#184058", "#1c5868", "#287078", "#388c88", "#58a898", "#88c8b0"]), slim: S(["#181c40", "#282c5c", "#383c78", "#505498", "#6870b0", "#8c94cc", "#b0b8e0"]),
    sand: S(["#5c5478", "#786c90", "#9084a4", "#a498b4", "#bcb0c8"]), dirt: S(["#443450", "#5c4864", "#705c78", "#846c88", "#a088a0"]),
    rock: S(["#241c38", "#382c50", "#504068", "#685880", "#8878a0", "#b0a0c4"]), water: S(["#184868", "#206080", "#2c7c98", "#4098ac", "#70c0c8", "#c8f0f0"]),
    pave: S(["#484c70", "#5c6488", "#707c9c", "#8894b0", "#a4b0c8"]), wall: S(["#2c3048", "#444c68", "#586480", "#708098", "#90a0b8"]),
  },
  shrine: {
    grass: S(["#6088a8", "#7098b4", "#80a8c0", "#98bcd0"]), tall: S(["#284868", "#386084", "#50809c", "#78a8bc", "#c0e0e8"]),
    tree: S(["#182850", "#203c68", "#2c5480", "#406c98", "#5c88b0", "#98bcd8", "#e8f4ff"]), slim: S(["#202458", "#303870", "#445088", "#5c6ca0", "#7c8cb8", "#b0c0dc", "#f0f8ff"]),
    sand: S(["#7078a0", "#9098b8", "#a8b0cc", "#bcc4dc", "#d8dcf0"]), dirt: S(["#404868", "#586084", "#6c749c", "#8088b0", "#a0a8c8"]),
    rock: S(["#282c50", "#3c4468", "#545c84", "#70789c", "#949cbc", "#d4dcf0"]), water: S(["#204078", "#305898", "#4474b4", "#6094cc", "#a0c8e8", "#ffffff"]),
    pave: S(["#606890", "#8088ac", "#98a0c0", "#b0b8d4", "#ccd4e8"]), wall: S(["#383c60", "#505880", "#687098", "#848cb0", "#acb4d0"]),
  },
};
GP.citadel = { ...GP.shrine, pave: S(["#282438", "#3c364c", "#4c455e", "#5c5470", "#746a88"]), wall: S(["#1c1828", "#302a40", "#423a56", "#564c6c", "#786c90"]) };
GP.cinder = { ...GP.day, grass: S(["#7c9048", "#8ca054", "#98ac5c", "#acbc70"]), tree: S(["#483020", "#604028", "#805030", "#a46838", "#c08444", "#d8a458", "#f0c878"]) };

// ---------------------------------------------------------------- repeating patterns ('0'..'5' index a ramp)
const pat = s => s.trim().split("\n").map(r => r.trim());
const PG = {
  grass: pat(`
2222222222222222
2222212222222222
2222122222221222
2221222222212222
2222222222122222
2222222222222222
2122222222222232
1222222122222322
2222221222222222
2222212222222222
2222222222222222
2222222222222122
2232222222221222
2322222221212222
2222222212222222
2222222122222222`),
  sand: pat(`
2222222222222222
2222222222222222
2222212222222222
2222222222222222
2222222222223322
2222222222222222
2222222222222222
2222222122222222
2222222222222222
2332222222222222
2222222222222222
2222222222222222
2222222222221222
2222222222222222
2222223322222222
2222222222222222`),
  dirt: pat(`
2222222222222222
2223322222222222
2221122222222222
2222222222332222
2222222222112222
2222222222222222
2222222222222222
2222222332222222
2222222112222222
2222222222222222
2222222222222332
2332222222222112
2112222222222222
2222222222222222
2222222233222222
2222222211222222`),
  water: [pat(`
3333333333333333
3344433333333333
4433344333334443
3333333333443334
3333333333333333
3333333333333333
3333334443333333
3333443334433333
3333333333333333
3333333333333333
4433333333333344
3344333333334433
3333333333333333
3333333444333333
3333334333443333
3333333333333333`)],
  pave: pat(`
4444444344444443
4333333143333331
4333333143333331
4333333143333331
4333333143333331
4333333143333331
4333333143333331
3111111131111111
4443444444434444
3331433333314333
3331433333314333
3331433333314333
3331433333314333
3331433333314333
3331433333314333
1111311111113111`),
  wall: pat(`
4444444444444440
4333333333333310
4322222222222210
4322222222222210
4322222222222210
4322222222222210
3111111111111110
0000000000000000
4444444044444444
3333331043333333
2222221043222222
2222221043222222
2222221043222222
2222221043222222
1111111031111111
0000000000000000`),
};
const pg = (p, x, y) => +p[y & 15][x & 15];

// ---------------------------------------------------------------- rounded terrain
// The tile mask, box-blurred. Its half level is the tile outline with the corners rounded off, and near an edge the
// value climbs linearly, so (v - .5) * width reads directly as distance from the edge in pixels.
function field(m, tw, th, test, r) {
  const w = tw * 16, h = th * 16, n = 2 * r + 1, a = new Float32Array(w * h), b = new Float32Array(w * h);
  const at = (x, y) => test(m[Math.max(0, Math.min(th - 1, y >> 4))][Math.max(0, Math.min(tw - 1, x >> 4))]) ? 1 : 0;
  for (let y = 0; y < h; y++) { let s = 0; for (let i = -r; i <= r; i++) s += at(i, y); for (let x = 0; x < w; x++) { a[y * w + x] = s / n; s += at(x + r + 1, y) - at(x - r, y); } }
  const A = (x, y) => a[Math.max(0, Math.min(h - 1, y)) * w + x];
  for (let x = 0; x < w; x++) { let s = 0; for (let i = -r; i <= r; i++) s += A(x, i); for (let y = 0; y < h; y++) { b[y * w + x] = (s / n - 0.5) * n; s += A(x, y + r + 1) - A(x, y - r); } }
  return b;
}

// ---------------------------------------------------------------- trees: a pointed egg of overlapping leaf skirts
function makeTree(w, h, ramp, opt = {}) {
  const px = new Array(w * h).fill(null), cx = (w - 1) / 2, wide = 0.64;
  const half = y => { const t = (y + 0.5) / h; return (w / 2) * (t < wide ? Math.pow(t / wide, 0.68) : Math.sqrt(Math.max(0, 1 - Math.pow((t - wide) / (1.04 - wide), 2.3)))); };
  const step = opt.step || 7;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const d = Math.abs(x - cx), hw = half(y); if (d > hw) continue;
    const t = y / h, skirt = y + d * 0.42, ph = ((skirt % step) + step) % step, side = (x - cx) / hw;
    let v = 4.9 - t * 3.5 - Math.max(0, side) * 0.8 - Math.max(0, Math.abs(side) - 0.72) * 2.4;
    if (ph < 1.2) v += 0.75; else if (ph > step - 1.6) v -= 0.6;            // each skirt: lit lip, shaded hem
    if (t > 0.55 && ((x * 5 + (y >> 2) * 3) % 7) < 2) v -= 0.55;              // needles hanging in the lower half
    if (t < 0.16) v += 0.5;
    px[y * w + x] = Math.max(1, Math.min(6, Math.round(v)));
  }
  const out = px.slice();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px[y * w + x] !== null) {
    const o = (X, Y) => X < 0 || Y < 0 || X >= w || Y >= h || px[Y * w + X] === null;
    if (o(x - 1, y) || o(x + 1, y) || o(x, y - 1) || o(x, y + 1)) out[y * w + x] = y < h * 0.3 ? 2 : y < h * 0.55 ? 1 : 0;
  }
  return { w, h, px: out.map(v => v === null ? null : ramp[v]) };
}
function stampTree(P, t, cx, yb, G) {
  const x0 = Math.round(cx - t.w / 2), y0 = yb - t.h;
  P.curBase = 0;
  for (let y = -3; y <= 3; y++) for (let x = -t.w; x <= t.w; x++) if ((x * x) / (t.w * t.w * 0.25) + (y * y) / 10 <= 1) P.set(cx + x, yb - 1 + y, G.grass[0]);
  P.curBase = yb;
  for (const x of [-2, -1, 0, 1]) { P.set(cx + x, yb, G.rock[x < 0 ? 2 : 1]); P.set(cx + x, yb + 1, G.rock[0]); }
  for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) { const c = t.px[y * t.w + x]; if (c) P.set(x0 + x, y0 + y, c); }
  P.curBase = 0;
}

// ---------------------------------------------------------------- tall grass: the same clump, tile after tile
const CLUMP = pat(`
....3......
.2..32..2..
.32.22.32..
2.32221221.
322232221.2
.233232221.
..1232211..
...10011...`);
// clump centres inside a tile, rows staggered; x may run past the tile so neighbours interlock
const CLUMPS = [[12, 4], [4, 7], [8, 12], [0, 15], [16, 15]];
const clumpAt = (set, cx, yb, sway) => CLUMP.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") set(cx - 5 + i + (sway && j < 4 ? 1 : 0), yb - 7 + j, +ch); }));
const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
// blades take their colour from the lawn they grow out of, only deeper, so a field reads as the same plant
const tallRamp = G => [G.tall[1], mixc(G.tall[2], G.grass[0], 0.05), mixc(G.tall[3], G.grass[0], 0.45), mixc(G.tall[4], G.grass[3], 0.45)];
function gbaTall(G) {
  const ramp = tallRamp(G), f = k => mk(16, 16, x => { for (const [cx, yb] of CLUMPS) clumpAt((i, j, ch) => { if (i < 0 || i > 15) return; j &= 15; x.fillStyle = `rgb(${ramp[ch].map(Math.round)})`; x.fillRect(i, j, 1, 1); }, cx, yb, k); });
  const set = [f(0), f(1)], fr = [set, set, set, set];
  fr.data = fr.map(v => v[0].getContext("2d").getImageData(0, 0, 16, 16).data); return fr;
}
// the lawn: two greens a hair apart in soft drifts, with small tufts pressed into it (32px repeat)
const LAWN = (() => {
  const n = 32, a = new Uint8Array(n * n).fill(2), T = Math.PI * 2 / n, put = (x, y, v) => { a[((y + n) % n) * n + (x + n) % n] = v; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = Math.sin((x + y) * T * 2) + Math.sin((x - 2 * y) * T + 1) + Math.sin((3 * x + y) * T + 4) * 0.8 + Math.sin((2 * x - 3 * y) * T + 2) * 0.7; if (v > 0.55) put(x, y, 4); }
  for (const [x, y, k] of [[3, 3, 0], [11, 6, 1], [20, 2, 0], [27, 8, 1], [6, 12, 1], [16, 13, 0], [24, 16, 0], [1, 20, 1], [10, 20, 0], [18, 23, 1], [28, 25, 0], [5, 27, 0], [13, 29, 1], [22, 30, 0]]) {
    put(x - 1, y - 1, 1); put(x, y, 1); put(x + 1, y - 1, 1); put(x + 2, y - 2, 1); if (k) { put(x - 2, y - 2, 1); put(x, y - 1, 3); } else { put(x + 1, y - 2, 3); put(x, y - 1, 3); }
  }
  return a;
})();
const lawn = (g, x, y) => { const v = LAWN[(y & 31) * 32 + (x & 31)]; return v === 4 ? (g.soft || (g.soft = mixc(g[2], g[1], 0.42))) : v === 1 ? (g.dent || (g.dent = mixc(g[2], g[0], 0.55))) : v === 3 ? (g.tip || (g.tip = mixc(g[2], g[3], 0.7))) : g[2]; };
for (const k of ["day", "hollow", "shrine"]) TALL_SETS[k] = gbaTall(GP[k]);

// ---------------------------------------------------------------- objects on the ground
const OUT = hx("#383040"), WD = S(["#583020", "#885030", "#b07040", "#d09858", "#f0c888"]), IR = S(["#404860", "#707890", "#a0a8b8", "#d8e0e8"]);
function gbaTile(P, c, tx, ty, s, map, G) {
  const X = tx * 16, Y = ty * 16, m = map.m, at = (x, y) => (m[y] && m[y][x]) || " ", p = (x, y, col) => P.set(X + x, Y + y, col);
  const box = (x, y, w, h, col) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) p(i, j, col); };
  const shade = (x, y, w) => { for (let i = x; i < x + w; i++) P.mul(X + i, Y + y, 0.78); };
  if (c === "F") {
    const L = at(tx - 1, ty) === "F", R2 = at(tx + 1, ty) === "F", U = at(tx, ty - 1) === "F", D = at(tx, ty + 1) === "F";
    if (L || R2 || !(U || D)) {
      const a = L ? 0 : 5, b = R2 ? 16 : 11;
      for (const y of [4, 9]) { box(a, y, b - a, 4, OUT); box(a, y, b - a, 1, WD[4]); box(a, y + 1, b - a, 1, WD[3]); box(a, y + 2, b - a, 1, WD[1]); }
      shade(a, 15, b - a);
    }
    if (U) { box(5, 0, 6, 3, OUT); box(6, 0, 2, 3, WD[3]); box(8, 0, 2, 3, WD[1]); }
    if (D) { box(5, 12, 6, 4, OUT); box(6, 12, 2, 4, WD[3]); box(8, 12, 2, 4, WD[1]); }
    box(5, 1, 6, 14, OUT); box(6, 2, 4, 12, WD[2]); box(6, 2, 1, 12, WD[3]); box(9, 2, 1, 12, WD[1]); box(6, 2, 4, 2, WD[4]);
  } else if (c === "C") {
    box(1, 0, 14, 16, OUT); box(2, 1, 12, 5, WD[4]); box(3, 2, 10, 3, WD[3]); box(2, 6, 12, 9, WD[2]); box(2, 6, 12, 1, WD[1]);
    for (let i = 0; i < 7; i++) { box(3 + i, 7 + i, 2, 1, WD[1]); } box(2, 7, 1, 8, WD[3]); box(13, 7, 1, 8, WD[1]); box(2, 14, 12, 1, WD[1]);
  } else if (c === "S") {
    const bag = (x, y) => { box(x + 1, y, 6, 1, OUT); box(x, y + 1, 8, 4, OUT); box(x + 1, y + 1, 6, 1, hx("#f0dca8")); box(x + 1, y + 2, 6, 1, hx("#d8bc84")); box(x + 1, y + 3, 6, 1, hx("#b09060")); };
    bag(0, 1); bag(8, 1); bag(-4 + 4, 6); bag(8, 6); bag(0, 11); bag(8, 11);
  } else if (c === "H") {
    const vert = at(tx, ty - 1) !== "W" && at(tx, ty - 1) !== "H" || at(tx, ty + 1) !== "W" && at(tx, ty + 1) !== "H" ? at(tx - 1, ty) === "W" || at(tx + 1, ty) === "W" : false;
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const k = (vert ? y : x) & 3; p(x, y, k === 3 ? WD[0] : k === 0 ? WD[3] : WD[2]); }
    if (!vert) { if (at(tx, ty - 1) !== "H") { box(0, 0, 16, 3, OUT); box(0, 0, 16, 1, WD[4]); box(0, 1, 16, 1, WD[2]); } if (at(tx, ty + 1) !== "H") { box(0, 13, 16, 3, OUT); box(0, 13, 16, 1, WD[4]); box(0, 14, 16, 1, WD[2]); } }
    else { if (at(tx - 1, ty) !== "H") { box(0, 0, 3, 16, OUT); box(0, 0, 1, 16, WD[4]); box(1, 0, 1, 16, WD[2]); } if (at(tx + 1, ty) !== "H") { box(13, 0, 3, 16, OUT); box(14, 0, 1, 16, WD[4]); box(15, 0, 1, 16, WD[2]); } }
  } else if (c === "f") {
    const k = [[hx("#f86878"), hx("#ffc0c0")], [hx("#f8d040"), hx("#fff8b0")], [hx("#ffffff"), hx("#f8d040")]][(tx + ty * 2) % 3];
    for (const [x, y] of [[2, 2], [10, 5], [4, 10]]) { box(x, y + 3, 5, 2, G.tall[2]); box(x + 1, y, 3, 1, k[0]); box(x, y + 1, 5, 2, k[0]); box(x + 1, y + 3, 3, 1, k[0]); p(x + 2, y + 1, k[1]); p(x + 2, y + 2, k[1]); p(x + 2, y + 4, G.tall[1]); }
  } else if (c === "c") {
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, (y - 7.5) * 1.25); if (d > 7.6) continue; p(x, y, d > 6.4 ? G.dirt[4] : d > 5.2 ? G.dirt[1] : y < 7 ? G.dirt[0] : d > 3.4 ? G.dirt[1] : G.dirt[2]); }
  } else if (c === "R") {
    const rk = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x / (r + 1), y / r); if (d > 1.02) continue; p(cx + x, cy + y, d > 0.82 ? OUT : x + y < -r * 0.7 ? G.pave[4] : x + y < r * 0.4 ? G.pave[2] : G.pave[0]); } };
    rk(10, 5, 4); rk(4, 7, 4); rk(9, 11, 5);
  } else if (c === "d") {
    const ln = (x0, y0, x1, y1, w) => { for (let i = 0; i <= 24; i++) { const x = Math.round(x0 + (x1 - x0) * i / 24), y = Math.round(y0 + (y1 - y0) * i / 24); box(x - 1, y - 1, w + 2, 3, OUT); } for (let i = 0; i <= 24; i++) { const x = Math.round(x0 + (x1 - x0) * i / 24), y = Math.round(y0 + (y1 - y0) * i / 24); box(x, y, w, 1, WD[1]); p(x, y, WD[3]); } };
    ln(7, 5, 2, -2, 1); ln(8, 6, 13, -1, 1); ln(6, 14, 7, -4, 3);
  } else if (c === "w") {
    box(6, 1, 4, 14, OUT); box(7, 2, 2, 12, WD[2]); box(7, 2, 1, 12, WD[4]);
    for (let x = 0; x < 16; x++) for (const b of [6, 11]) { p(x, b, IR[1]); if (x % 4 === 2) { p(x, b - 1, IR[3]); p(x, b + 1, IR[0]); p(x + 1, b - 1, IR[1]); } }
  } else if (c === "r") {
    box(3, -11, 10, 26, OUT); box(4, -12, 8, 1, OUT); box(4, -11, 8, 25, G.wall[3]); box(4, -11, 2, 25, G.wall[4]); box(10, -10, 2, 24, G.wall[1]); box(4, 11, 8, 3, G.wall[2]); box(5, 12, 3, 2, G.tall[3]); box(8, 13, 2, 1, G.tall[2]);
    const lit = hx("#40e8d8"), hot = hx("#d8fff8"); for (const [x, y, a, b] of [[7, -8, 2, 6], [5, -6, 6, 1], [6, 0, 4, 1], [6, 1, 1, 4], [9, 1, 1, 4], [7, 5, 2, 4], [6, 8, 4, 1]]) box(x, y, a, b, lit); p(7, -8, hot); p(6, 0, hot); p(7, 5, hot);
  } else if (c === "s") {
    box(3, 11, 10, 5, OUT); box(4, 12, 8, 2, G.wall[4]); box(4, 14, 8, 1, G.wall[2]); box(6, 4, 4, 8, OUT); box(7, 4, 1, 8, G.wall[4]); box(8, 4, 1, 8, G.wall[2]);
    box(3, -4, 10, 8, OUT); box(4, -3, 8, 6, G.wall[3]); box(5, -3, 6, 5, hx("#f8c048")); box(6, -2, 3, 3, hx("#fff8c0")); box(1, -6, 14, 3, OUT); box(2, -6, 12, 1, G.wall[4]); box(2, -5, 12, 1, G.wall[2]); box(4, -9, 8, 3, OUT); box(5, -8, 6, 2, G.wall[3]); box(5, -8, 6, 1, G.wall[4]); box(7, -11, 2, 3, OUT);
  } else if (c === "g") {
    for (const [x, y] of [[2, 5], [9, 2], [8, 10]]) { box(x + 2, y + 3, 2, 3, hx("#e8f0f8")); p(x + 3, y + 5, OUT); box(x + 1, y - 1, 4, 1, OUT); box(x, y, 6, 3, OUT); box(x + 1, y, 4, 2, hx("#48d8d0")); box(x + 1, y, 2, 1, hx("#d0fff8")); }
  } else if (c === "I") {
    box(1, 11, 14, 5, OUT); box(2, 12, 12, 1, G.wall[4]); box(2, 13, 12, 2, G.wall[2]); box(3, -15, 10, 27, OUT); for (let x = 0; x < 8; x++) box(4 + x, -14, 1, 26, G.wall[[4, 3, 4, 3, 2, 3, 2, 1][x]]); box(1, -18, 14, 5, OUT); box(2, -17, 12, 1, hx("#f8e080")); box(2, -16, 12, 2, hx("#d8a038")); box(4, 9, 8, 2, hx("#d8a038")); box(4, 9, 8, 1, hx("#f8e080"));
  } else if (c === "A") {
    const a = S(["#2c2440", "#484060", "#645c80", "#80789c", "#a8a0c0"]); box(1, 8, 14, 8, OUT); box(2, 9, 12, 2, a[4]); box(2, 11, 12, 4, a[2]); box(5, 12, 6, 2, hx("#d8a038"));
    box(4, -7, 8, 16, OUT); box(5, -6, 6, 14, a[3]); box(5, -6, 2, 14, a[4]); box(10, -5, 1, 13, a[1]); box(2, -6, 3, 9, OUT); box(3, -5, 1, 7, a[4]); box(11, -6, 3, 9, OUT); box(12, -5, 1, 7, a[2]);
    box(4, -15, 8, 9, OUT); box(5, -14, 6, 7, a[3]); box(5, -14, 2, 7, a[4]); box(6, -11, 5, 2, OUT); box(7, -17, 2, 3, a[4]); box(7, -4, 2, 12, hx("#b8c0d8")); box(5, -4, 6, 1, hx("#d8a038")); box(7, 7, 2, 1, OUT);
  } else if (c === "Y") {
    box(0, -16, 16, 31, OUT); box(1, -15, 14, 29, hx("#d8a038")); box(1, -15, 14, 1, hx("#f8e080")); box(1, -15, 1, 29, hx("#f8e080")); box(4, -11, 8, 16, hx("#b82848")); box(4, -11, 2, 16, hx("#e05060")); box(3, 5, 10, 5, hx("#e05060")); box(3, 8, 10, 3, hx("#902040")); for (const x of [1, 7, 13]) { box(x, -18, 2, 3, hx("#f8e080")); p(x, -19, hx("#fff8d0")); } box(7, -14, 2, 2, hx("#60e8f8"));
  } else paintTileDetail(P, c, tx, ty, s, map);
}

// ---------------------------------------------------------------- houses
const HOUSE = {
  hq:        { roof: S(["#183870", "#2058a8", "#3080d0", "#58a8e8", "#90d0f8"]), wall: S(["#a8a0b8", "#d0ccdc", "#f0f0f8", "#ffffff"]), beam: hx("#785040"), crest: 1 },
  barracks:  { roof: S(["#701c28", "#a83038", "#d84c48", "#f07860", "#f8a888"]), wall: S(["#b0a088", "#dcd0b0", "#f4ecd0", "#fffcec"]), beam: hx("#785040"), crest: 0 },
  infirmary: { roof: S(["#403078", "#6048a8", "#8468d0", "#a890e8", "#d0c0f8"]), wall: S(["#a8a0b8", "#d0ccdc", "#f0f0f8", "#ffffff"]), beam: hx("#685878"), crest: 2 },
};
function gbaHouse(P, b) {
  const st = HOUSE[b.style] || HOUSE.hq, X = b.x * 16, W2 = b.w * 16, Yb = (b.y + b.h) * 16 - 1, top = b.y * 16 - 6, cx = X + W2 / 2, r = st.roof, w = st.wall;
  const box = (x, y, ww, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + ww; i++) P.set(i, j, c); };
  const fT = Yb - 23;
  // facade
  box(X + 2, fT - 4, W2 - 4, 28, OUT); box(X + 3, fT - 4, W2 - 6, 27, w[2]); box(X + 3, fT, W2 - 6, 3, w[0]); box(X + 3, fT + 3, W2 - 6, 1, w[1]);
  box(X + 3, Yb - 4, W2 - 6, 4, st.beam); box(X + 3, Yb - 4, W2 - 6, 1, w[0]);
  for (const x of [X + 3, X + W2 - 6]) { box(x, fT, 3, 20, w[3]); box(x + 2, fT, 1, 20, w[0]); }
  // windows
  for (const wx of b.windows || []) {
    const x = Math.min(X + W2 - 19, Math.max(X + 7, X + wx - 1)), y = fT + 6; if (Math.abs(x + 6 - (X + b.doorX + 5)) < 12) continue;
    box(x, y, 12, 11, OUT); box(x + 1, y + 1, 10, 9, hx("#4890d8")); box(x + 1, y + 1, 10, 3, hx("#3068b0")); for (let i = 0; i < 5; i++) { P.set(x + 7 - i, y + 4 + i, hx("#c0ecff")); P.set(x + 8 - i, y + 4 + i, hx("#88c8f0")); }
    box(x + 5, y + 1, 1, 9, w[3]); box(x - 1, y + 11, 14, 2, w[0]); box(x - 1, y + 11, 14, 1, w[3]);
  }
  // door
  const dx = X + b.doorX - 1, dT = Yb - 18;
  box(dx, dT, 13, 19, OUT); box(dx + 1, dT + 1, 11, 18, WD[1]); box(dx + 2, dT + 2, 9, 17, hx("#c87848")); box(dx + 2, dT + 2, 9, 1, hx("#e8a068")); box(dx + 3, dT + 4, 7, 5, hx("#4890d8")); box(dx + 3, dT + 4, 7, 1, hx("#3068b0")); P.set(dx + 4, dT + 7, hx("#c0ecff")); P.set(dx + 5, dT + 6, hx("#c0ecff")); P.set(dx + 9, dT + 12, hx("#f8e080")); box(dx + 2, dT + 16, 9, 1, WD[1]);
  box(dx - 2, Yb, 17, 2, hx("#c8c8d8")); box(dx - 2, Yb + 1, 17, 1, hx("#9090a8"));
  // roof: a broad hipped slab in courses, lit along the ridge
  const rb = fT + 1;
  for (let y = top; y <= rb; y++) {
    const q = (y - top) / (rb - top), ins = Math.round(q < 0.62 ? 7 - q * 6 : 3.3 - (q - 0.62) * 14), L = X - 3 + Math.max(0, ins), R2 = X + W2 + 2 - Math.max(0, ins);
    for (let x = L; x <= R2; x++) {
      if (x === L || x === R2 || y === top || y === rb) { P.set(x, y, OUT); continue; }
      const e = Math.min(x - L, R2 - x), row = (y - top) % 6; let k = 2;
      if (y - top < 4) k = 4; else if (y > rb - 4) k = y > rb - 2 ? 0 : 1; else if (row === 5) k = 1; else if (row === 0) k = 3;
      if (e < 4 && k > 0) k -= 1; if (e === 4) k = Math.min(4, k + 1);
      P.set(x, y, r[k]);
    }
  }
  // porch gable over the door
  const gx = dx + 6, gT = rb - 11;
  for (let y = gT; y <= rb + 2; y++) { const h = Math.round((y - gT) * 0.95) + 1; for (let x = gx - h; x <= gx + h; x++) { const e = h - Math.abs(x - gx); if (h > 12 && e < h - 12) continue; P.set(x, y, e === 0 ? OUT : e < 3 ? r[x < gx ? 4 : 3] : e === 3 ? OUT : w[2]); } }
  if (st.crest === 1) { box(gx - 1, rb - 5, 3, 5, hx("#f8d040")); P.set(gx, rb - 6, hx("#fff8b0")); box(gx - 2, rb - 3, 5, 1, hx("#f8d040")); }
  if (st.crest === 2) { box(gx - 1, rb - 6, 3, 7, hx("#e84860")); box(gx - 3, rb - 4, 7, 3, hx("#e84860")); }
  if (b.style === "barracks") { const c = X + 11; box(c, top - 3, 10, 14, OUT); box(c + 1, top - 2, 8, 12, hx("#a8a0a8")); box(c + 1, top - 2, 8, 3, hx("#e0dce0")); box(c + 3, top - 1, 4, 1, OUT); box(c + 1, top + 2, 4, 1, hx("#787078")); box(c + 5, top + 5, 4, 1, hx("#787078")); }
  for (let y = 0; y < 4; y++) for (let x = X + 4; x < X + W2 + 3; x++) if (y === 0 && x < X + W2 - 1 && Math.abs(x - gx) > 9) P.mul(x, Yb + 1, 0.78);
  return [];
}
function gbaTent(P, b) {
  const X = b.x * 16, W2 = b.w * 16, Yb = (b.y + b.h) * 16 - 2, cx = X + W2 / 2, top = Yb - 36;
  const r = b.side === "dominion" ? S(["#601828", "#983038", "#c84c48", "#e87860", "#f8b090"]) : S(["#285830", "#408040", "#60a850", "#88c868", "#c0e890"]);
  for (let y = top; y <= Yb; y++) {
    const h = Math.round((y - top) / 36 * (W2 / 2 - 2)) + 1;
    for (let x = cx - h; x <= cx + h; x++) {
      const d = x - cx, a = Math.abs(d), e = h - a; let c = d < 0 ? r[3] : r[1];
      if (a % 9 === 8) c = d < 0 ? r[2] : r[0]; if (e < 3) c = d < 0 ? r[4] : r[2]; if (y > Yb - 4) c = d < 0 ? r[2] : r[0];
      const hole = (y - top - 11) / 25 * 8; if (y > top + 11 && a < hole) c = a > hole - 2 ? r[4] : hx(y < Yb - 8 ? "#382838" : "#584048");
      if (e === 0 || y === Yb) c = OUT; P.set(x, y, c);
    }
    P.mul(cx + h + 1, y, 0.8); P.mul(cx + h + 2, y, 0.8);
  }
  for (let y = top - 10; y < top + 1; y++) { P.set(cx, y, OUT); P.set(cx + 1, y, WD[3]); }
  for (let y = 0; y < 6; y++) for (let x = 2; x < 11 - (y > 3 ? 2 : 0); x++) P.set(cx + x, top - 10 + y, y === 0 || y === 5 || x === 10 ? OUT : r[3]);
  return [];
}

// ---------------------------------------------------------------- the whole map
const _paintMapNoise = paintMapInner;
paintMapInner = function (map) {
  if (map.interior) return _paintMapNoise(map);
  const G = map.id === "cinder" ? GP.cinder : GP[map.pal] || GP.day, m = map.m, tw = m[0].length, th = m.length, w = tw * 16, h = th * 16, s = map.seed || 7;
  const P = new Paint(w, h), at = (x, y) => (m[y] && m[y][x]) || "T";
  // what each tile stands on
  const under = m.map((row, ty) => [...row].map((c, tx) => {
    if (c === "U") { c = baseOf(at(tx, ty + 1), map, tx, ty + 1); return ".,;bpPv".includes(c) ? c : "."; }
    c = baseOf(c, map, tx, ty); return "TQ".includes(c) ? "." : c;
  }));
  const F = {}; for (const [k, set, r] of [["dirt", "b", 5], ["sand", ",", 5], ["pave", "p", 2], ["tall", ";", 3], ["water", "WH", 5], ["rock", "k", 5]]) if (under.some(r2 => r2.some(c => set.includes(c)))) F[k] = field(under, tw, th, c => set.includes(c), r);
  // grass may only be nibbled back by terrain, never the reverse, so hard floors keep their own square edge
  const hard = "KGMPIAv", water = [];
  const fuzz = (x, y) => ((x * 7 + y * 3) % 5 === 0 ? 1 : (x * 3 + y * 5) % 7 < 2 ? 0.5 : 0);
  const TR = tallRamp(G); G.edge = G.edge || mixc(G.grass[0], G.tall[1], 0.45);
  const BL = [2.6, 1, 3.4, 0.4, 2, 3, 0.8, 1.8, 0, 3.2, 1.4], blade = (x, y) => BL[(x + (y >> 2) * 3) % 11] * 0.75;   // blades leaning over every soft edge
  const wave = (x, y, ph) => pg(PG.water[0], x + (((y >> 2) & 1) ? ph : -ph) * 2, y + ph * 0);
  // how much rock lies in each direction: cliffs show a band of face and open onto high ground behind it
  const RD = F.rock && (() => { const mkd = () => new Uint8Array(w * h), o = { s: mkd(), n: mkd(), e: mkd(), w: mkd() }, f = F.rock, run = (a, i, p) => { a[i] = f[i] > 0 ? (p < 0 ? 200 : Math.min(200, a[p] + 1)) : 0; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; run(o.n, i, y ? i - w : -1); run(o.w, i, x ? i - 1 : -1); }
    for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; run(o.s, i, y < h - 1 ? i + w : -1); run(o.e, i, x < w - 1 ? i + 1 : -1); } return o; })();
  const HI = (map.id === "cinder" ? G.sand : map.pal === "shrine" ? S(["#a8c8e0", "#c0d8ea", "#d0e4f0", "#f0f8ff"]) : G.grass).map(c => c.map(v => Math.min(255, v * 1.06 + 5)));
  const waterCol = (x, y, d, ph) => {
    const n = y >= 6 ? F.water[(y - 6) * w + x] : 9;                                  // depth of water north of here: the bank's shadow
    if (d < 1.2) return G.water[5]; if (n < 0) return G.water[d < 2.4 ? 1 : (x + (y >> 1)) % 8 < 5 ? 1 : 2]; if (d < 4.2) return G.water[(y + (x >> 2)) % 6 < 3 ? 1 : 2];
    return G.water[wave(x, y, ph)];
  };
  if (F.water) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (F.water[i] < 5) F.water[i] += (Math.sin(x * 0.36 + y * 0.1) + Math.sin(y * 0.33 - x * 0.08 + 2)) * 0.9; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, c = under[y >> 4][x >> 4]; let col = lawn(G.grass, x, y); const wob = (Math.sin(x * 0.41 + y * 0.13) + Math.sin(y * 0.37 - x * 0.09 + 2)) * 0.75;
    if (hard.includes(c)) {
      if (c === "K" || c === "G" || c === "M") {
        const X = x >> 4, Y = y >> 4, wl = (a, b) => "KGM".includes(at(a, b)) || !m[b] || !m[b][a]; let k = pg(PG.wall, x, y); const face = !wl(X, Y + 1) || !wl(X, Y + 2) || c === "G";
        if (!face) { const px = x & 15, py = y & 15, edge = (!wl(X + 1, Y) && px > 10) || (!wl(X - 1, Y) && px < 5), nE = !wl(X, Y - 1) && py < 5; k = edge ? ((y % 10) < 6 ? (y % 10 === 0 || px === 11 || px === 15 ? 4 : 3) : 0) : nE ? ((x % 10) < 6 ? 4 : 0) : (x % 16 === 0 || y % 16 === 0) ? 2 : (x % 16 === 1 || y % 16 === 1) ? 4 : 3; }
        else if (wl(X, Y - 1) && !( !wl(X, Y + 1)) && (y & 15) < 6) k = (x % 10) < 6 ? ((y & 15) === 5 ? 1 : 4) : ((y & 15) > 3 ? 1 : 3);
        col = c === "M" && (x * 3 + (y >> 3) * 11) % 41 < 9 && (y & 7) < 4 ? G.tall[2] : G.wall[k]; P.solid[i] = 1; }
      else if (c === "v") col = (x & 15) === 0 && !"v".includes(at((x >> 4) - 1, y >> 4)) || (x & 15) === 15 && at((x >> 4) + 1, y >> 4) !== "v" ? C.throne[3] : hx((x + y) % 8 === 0 && (x - y) % 8 === 0 ? "#d04858" : "#a82840");
      else { const e = (x & 15) === 15 || (y & 15) === 15; col = G.pave[e ? 0 : (x & 15) === 0 || (y & 15) === 0 ? 4 : ((x >> 4) + (y >> 4)) & 1 ? 2 : 3]; }
      P.set(x, y, col); continue;
    }
    let d;
    if (F.dirt && (d = F.dirt[i] + wob - blade(x, y)) > -1) col = d < 0 ? G.edge : d < 1.3 ? G.dirt[1] : G.dirt[pg(PG.dirt, x, y)];
    if (F.sand && (d = F.sand[i] + wob - blade(x, y)) > -1) col = d < 0 ? (F.dirt && F.dirt[i] > 3 ? G.dirt[1] : G.edge) : d < 1.2 ? G.sand[1] : G.sand[pg(PG.sand, x, y)];
    if (F.pave && (d = F.pave[i]) > -0.5) col = d < 0.6 ? G.pave[0] : G.pave[pg(PG.pave, x, y)];
    if (F.tall && (d = F.tall[i] + wob * 0.6) > 0) col = d < 1.5 && (x + y) % 3 ? G.grass[0] : TR[1];
    if (F.water && (d = F.water[i]) > -2.6) { if (d > 0) { col = waterCol(x, y, d, 0); water.push(i); } else col = G.rock[d < -1.6 ? 1 : 3]; }
    if (F.rock && (d = F.rock[i] - fuzz(x, y) * 0.8) > -0.6) {
      const sd = RD.s[i], nd = RD.n[i], ld = Math.min(RD.e[i], RD.w[i]), top = sd - 15 - fuzz(x, y) * 2 > 0 && nd - 5 > fuzz(x, y) && ld - 8 - fuzz(y, x) * 2 > 0;
      if (top) { const near = Math.min(sd - 15, nd - 5, ld - 8) < 3; col = near ? HI[3] : lawn(HI, x, y); }
      else { const row = Math.floor(y / 7), u = ((x + (row & 1) * 5) % 10) - 4.5, v = (y % 7) - 3, q = Math.hypot(u / 5, v / 3.8);
        col = G.rock[d < 0.4 ? 0 : nd < 3 && sd > 9 ? 5 : sd < 3 ? 1 : q > 1 ? 1 : u + v * 1.4 < -2.4 ? 4 : u + v < 1.4 ? 3 : 2]; }
      P.solid[i] = 1;
    }
    P.set(x, y, col);
  }
  // whole clumps, row by row: at the sides of a field they spill half over the lawn instead of being cut square
  for (let ty = 0; ty < th; ty++) for (const row of [4, 7, 12, 15]) for (let tx = 0; tx < tw; tx++) if (m[ty][tx] === ";") for (const [cx, yb] of CLUMPS) if (yb === row) clumpAt((x, y, ch) => { const X = tx * 16 + x, Y = ty * 16 + y; if (X >= 0 && X < w && Y >= 0 && !"kWHKGM".includes(at(X >> 4, Y >> 4))) P.set(X, Y, TR[ch]); }, cx, yb, 0);
  // everything that stands on the ground presses a soft shade into it
  for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) if ("FSCRdrsYIAU".includes(m[ty][tx])) { const wide = "FSC".includes(m[ty][tx]) ? 9 : 7; for (let y = 12; y < 19; y++) for (let x = -2; x < 18; x++) if (((x - 7.5) / wide) ** 2 + ((y - 14.5) / 3.6) ** 2 < 1) { const X = tx * 16 + x, Y = ty * 16 + y; if (X >= 0 && X < w && Y < h) P.mul(X, Y, 0.84); } }
  for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) { const c = m[ty][tx]; if (!"FSCHcRdwfrsgYIAGU".includes(c)) continue; P.curBase = "FSCdrsYIAU".includes(c) ? ty * 16 + 15 : 0; gbaTile(P, c, tx, ty, s + tx * 3 + ty, map, G); P.curBase = 0; }
  // signs, banners and the gate keep their sprites
  const layer = document.createElement("canvas"); layer.width = w; layer.height = h; const lg = layer.getContext("2d"); lg.imageSmoothingEnabled = false;
  for (const pr of map.props) { if (pr.kind === "sign") drawSign(lg, pr.x * 16, pr.y * 16); else if (pr.kind === "gate") drawGate(lg, pr, 0, 0, Game.flags && Game.flags.beat_general); else if (pr.kind === "banner") drawBanner(lg, pr, 0, 0, 0); }
  const ld = lg.getImageData(0, 0, w, h).data; for (let i = 0; i < w * h; i++) if (ld[i * 4 + 3] > 127) P.set(i % w, (i / w) | 0, [ld[i * 4], ld[i * 4 + 1], ld[i * 4 + 2]]);
  for (const b of map.tents) { P.curBase = (b.y + b.h) * 16 - 1; if (b.kind === "hall") gbaHouse(P, b); else if (b.kind === "tent") gbaTent(P, b); P.curBase = 0; }
  // trees: two tiles square wherever two by two will fit, a slim one in whatever is left over
  const big = makeTree(31, 40, G.tree), big2 = makeTree(31, 40, G.slim), slim = makeTree(15, 25, G.slim, { step: 6 }), blo = makeTree(31, 38, GP_BLOOM), bloS = makeTree(17, 22, GP_BLOOM, { step: 6 });
  const used = new Set(), key = (x, y) => x + "," + y, trees = [];
  for (const ch of "TQ") for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) {
    if (m[ty][tx] !== ch || used.has(key(tx, ty))) continue;
    const free = (x, y) => x >= tw || y >= th || (m[y][x] === ch && !used.has(key(x, y)));
    if (free(tx + 1, ty) && free(tx, ty + 1) && free(tx + 1, ty + 1)) { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) used.add(key(tx + a, ty + b)); trees.push([ch === "Q" ? blo : h2(tx, ty, s) > 0.86 ? big2 : big, tx * 16 + 16, ty * 16 + 30]); }
    else { used.add(key(tx, ty)); trees.push([ch === "Q" ? bloS : slim, tx * 16 + 8, ty * 16 + 14]); }
  }
  for (let ty = 1; ty < th - 1; ty++) for (let tx = 1; tx < tw - 1; tx++) { if (m[ty][tx] !== 'k' || used.has(key(tx, ty)) || h2(tx, ty, s + 5) > 0.7) continue; let ok = true; for (let b = -1; b < 3; b++) for (let a = -1; a < 3; a++) if ((m[ty + b] || [])[tx + a] !== undefined && m[ty + b][tx + a] !== 'k') ok = false; if (!ok) continue; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) used.add(key(tx + a, ty + b)); trees.push([h2(tx, ty, s) > 0.8 ? big2 : big, tx * 16 + 16, ty * 16 + 28]); }
  trees.sort((a, b) => a[2] - b[2]); for (const [t, x, y] of trees) stampTree(P, t, x, y, G);
  // lamplight after dark falls in flat rings, the way a palette effect does
  const lights = [], add = (x, y, r, a, col) => lights.push({ x, y, r, a, col });
  for (const pr of map.props) { const X = pr.x * 16 + 8, Y = pr.y * 16 + 8; if (pr.kind === "fire") add(X, Y, 44, 0.9); else if (pr.kind === "lamp") add(X, Y, 34, 0.8); else if (pr.kind === "brazier") add(X, Y, 38, 0.9, [255, 120, 60]); }
  for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) { const c = m[ty][tx], X = tx * 16 + 8, Y = ty * 16 + 8; if (c === "r" || c === "U") add(X, Y, 28, 0.7, [70, 230, 215]); else if (c === "s") add(X, Y, 30, 0.8); else if (c === "G") add(X, Y + 22, 34, 0.6, [214, 150, 255]); }
  if (map.mood === "day") for (const L of lights) L.a *= 0.3;
  else for (const L of lights) for (let y = Math.floor(L.y - L.r); y <= L.y + L.r; y++) for (let x = Math.floor(L.x - L.r); x <= L.x + L.r; x++) { if (x < 0 || y < 0 || x >= w || y >= h) continue; const d = Math.hypot(x - L.x, (y - L.y) * 1.25) / L.r; if (d < 1) P.add(x, y, L.col || C.warm, d < 0.45 ? 0.17 : d < 0.75 ? 0.1 : 0.05); }
  map.lights = lights;
  const flat = (Q, mask) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d"), im = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { if (mask && !mask[i]) continue; for (let k = 0; k < 3; k++) im.data[i * 4 + k] = Q.c[i * 3 + k]; im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); return cv; };
  const ground = flat(P), frames = [1, 2].map(ph => {
    const Q = new Paint(w, h), mask = new Uint8Array(w * h);
    for (const i of water) { const x = i % w, y = (i / w) | 0; if (P.base[i] || at(x >> 4, y >> 4) === "H") continue; Q.set(x, y, waterCol(x, y, F.water[i], ph)); mask[i] = 1; }
    return flat(Q, mask);
  });
  return { ground, water: [ground, ...frames], base: P.base, gdata: ground.getContext("2d").getImageData(0, 0, w, h).data, w };
};
const GP_BLOOM = S(["#603870", "#8c5098", "#b46cb4", "#d88cc8", "#f0a8d8", "#f8c8e8", "#fff0f8"]);
