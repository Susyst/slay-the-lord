// Windows, battle scenes, rooms and small props in the Game Boy Advance manner. Loaded last: it replaces drawing only.

// ---------------------------------------------------------------- windows: white paper in a rounded coloured frame, dark ink on it
let PANELS = [];
const _render = render; render = function (t) { PANELS = []; return _render(t); };
function gbaBox(ctx, x, y, w, h, line, mid, hi, fill) {
  const rr = (i, c) => { R(ctx, c, x + i + 2, y + i, w - 2 * i - 4, h - 2 * i); R(ctx, c, x + i, y + i + 2, w - 2 * i, h - 2 * i - 4); R(ctx, c, x + i + 1, y + i + 1, w - 2 * i - 2, h - 2 * i - 2); };
  rr(0, line); rr(1, hi); rr(2, mid); R(ctx, fill, x + 4, y + 4, w - 8, h - 8); R(ctx, fill, x + 5, y + 3, w - 10, h - 6); R(ctx, fill, x + 3, y + 5, w - 6, h - 10);
}
frameBox = function (ctx, x, y, w, h, lit) { gbaBox(ctx, x, y, w, h, "#384058", lit ? "#f08048" : "#5890c8", lit ? "#ffd0a0" : "#b0d8f0", lit ? "#fffbe8" : "#f8f8f8"); PANELS.push({ ctx, x, y, w, h, light: true }); };
battleTextBox = function (ctx, x, y, w, h) { gbaBox(ctx, x, y, w, h, "#302838", "#a84038", "#f0c868", "#286880"); R(ctx, "#38788f", x + 5, y + 4, w - 10, 1); PANELS.push({ ctx, x, y, w, h }); };
statusPlate = function (ctx, x, y, w, h, tailLeft) {
  for (let i = 0; i < 8; i++) R(ctx, "#384038", tailLeft ? x - 8 + i : x + w, y + h - 1 - i, 8 - i + (tailLeft ? 0 : 0), 1);
  R(ctx, "#384038", x + 1, y - 1, w - 2, h + 3); R(ctx, "#384038", x - 1, y + 1, w + 2, h - 1); R(ctx, "#384038", x, y, w, h + 1);
  R(ctx, "#88a070", x + 1, y + h - 3, w - 2, 3); R(ctx, "#f8f8d8", x + 1, y + 1, w - 2, h - 4); R(ctx, "#ffffff", x + 2, y + 1, w - 4, 1); R(ctx, "#d8d8a8", x + 1, y + h - 5, w - 2, 1);
  PANELS.push({ ctx, x, y, w, h, light: true });
};
hpBar = function (ctx, x, y, w, frac) {
  frac = Math.max(0, Math.min(1, frac)); R(ctx, "#485048", x - 1, y - 1, w + 2, 5); R(ctx, "#ffffff", x - 1, y - 2, w + 2, 1); R(ctx, "#ffffff", x - 1, y + 4, w + 2, 1); R(ctx, "#606858", x, y, w, 3);
  const c = frac > 0.5 ? ["#70f8a8", "#58d080"] : frac > 0.2 ? ["#f8e038", "#c8a808"] : ["#f85838", "#a84048"], f = Math.max(0, Math.round(w * frac)); R(ctx, c[1], x, y, f, 3); R(ctx, c[0], x, y, f, 2);
};
const INKED = {};
function inkOnPaper(h) {
  if (INKED[h]) return INKED[h]; if (!/^#[0-9a-f]{6}$/i.test(h)) return h;
  const c = rgb(h), mx = Math.max(...c), mn = Math.min(...c), lum = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; let o;
  if (mx - mn < 42) o = lum > 125 ? "#484858" : "#a8a8b4";
  else { const k = Math.min(1, 98 / lum), g = lum * k; o = "#" + c.map(v => Math.max(0, Math.min(255, Math.round(g + (v * k - g) * 1.4))).toString(16).padStart(2, "0")).join(""); }
  return INKED[h] = o;
}
const panelAt = (ctx, x, y) => { for (let i = PANELS.length - 1; i >= 0; i--) { const p = PANELS[i]; if (p.ctx === ctx && x >= p.x && x < p.x + p.w && y >= p.y && y < p.y + p.h) return p; } };
// a line of text is hundreds of one-pixel rectangles, so each distinct line is drawn once and kept
const _plainText = drawText, TEXT_CACHE = new Map();
const _drawText = function (ctx, s, x, y, ink = INK, shadow = INK_SH) {
  s = String(s); if (!s) return; const id = s + "|" + ink + "|" + shadow; let c = TEXT_CACHE.get(id);
  if (!c) { if (TEXT_CACHE.size > 500) TEXT_CACHE.clear(); c = mk(textWidth(s) + 3, 14, g => _plainText(g, s, 0, 1, ink, shadow)); TEXT_CACHE.set(id, c); }
  ctx.drawImage(c, Math.round(x), Math.round(y) - 1);
};
drawText = function (ctx, s, x, y, ink = INK, shadow = INK_SH) {
  const p = panelAt(ctx, x, y + 3);
  if (p && p.sky && ink !== "#f8f8f8") { const k = rgb(ink), flat = Math.max(...k) - Math.min(...k) < 60; return _drawText(ctx, s, x, y, flat ? "#284868" : inkOnPaper(ink), "#a0d8f0"); }
  if (p && p.light && !(ink === "#f8f8f8" && !shadow)) return _drawText(ctx, s, x, y, inkOnPaper(ink), shadow ? "#d0d0c8" : null);
  if (p && !p.light && ink === INK) return _drawText(ctx, s, x, y, "#ffffff", "#184858");
  return _drawText(ctx, s, x, y, ink, shadow);
};
const _cursor = cursor; cursor = function (ctx, x, y, col = "#e8c870") { const p = panelAt(ctx, x, y + 3); _cursor(ctx, x, y, p && p.light ? "#e04838" : col); };
drawDossierBg = function (c, t, title = "ENLISTMENT RECORD") {
  R(c, "#70b8d8", 0, 0, W, H); const o = Math.floor(t / 90) % 24;
  c.fillStyle = "#80c4e0"; for (let y = 0; y < H; y++) for (let x = -24 + ((o + y) % 24); x < W; x += 24) c.fillRect(x, y, 12, 1);
  R(c, "#305890", 0, 0, W, 15); R(c, "#183860", 0, 15, W, 1); R(c, "#90d0f0", 0, 16, W, 1);
  if (title) bigText(c, title, 120, 4, 1, "#ffffff", "#183860");
  PANELS.push({ ctx: c, x: 0, y: 17, w: W, h: H - 17, light: true, sky: true });
};

// ---------------------------------------------------------------- battle scenes: a stepped sky, one row of scenery, ground in bands
const BATTLE_LOOKS = {
  field:    { sky: ["#68b8f0", "#88ccf8", "#a8dcf8", "#c8ecf8", "#e8f8f8"], ground: ["#78c868", "#88d470", "#98dc78", "#a8e488", "#b8ec98"], plat: ["#58a850", "#a8e080", "#c8f0a0", "#488840"], far: "trees", pal: "day" },
  front:    { sky: ["#f0a868", "#f8bc78", "#f8d090", "#f8e0a8", "#fff0c8"], ground: ["#c89868", "#d4a878", "#dcb488", "#e4c098", "#eccca8"], plat: ["#a87850", "#e0bc90", "#f0d4b0", "#885c40"], far: "fort", pal: "day" },
  fortress: { sky: ["#585880", "#606088", "#686890", "#707098", "#7878a0"], ground: ["#9090b0", "#9c9cb8", "#a8a8c0", "#b4b4cc", "#c0c0d8"], plat: ["#686890", "#b0b0cc", "#d0d0e4", "#505078"], far: "hall", pal: "day" },
  hollow:   { sky: ["#383068", "#483c80", "#584c98", "#7060a8", "#8878b8"], ground: ["#307868", "#388874", "#409480", "#4ca08c", "#58ac98"], plat: ["#205c58", "#58a890", "#80c8a8", "#184848"], far: "trees", pal: "hollow" },
  shrine:   { sky: ["#304880", "#405c98", "#5070ac", "#6888c0", "#88a8d4"], ground: ["#88a8c8", "#98b8d4", "#a8c4dc", "#b8d0e4", "#c8dcec"], plat: ["#6880b0", "#c0d4e8", "#e4f0f8", "#506898"], far: "peaks", pal: "shrine" },
  throne:   { sky: ["#381828", "#442034", "#502840", "#5c304c", "#683858"], ground: ["#584058", "#644a64", "#705470", "#7c5e7c", "#886888"], plat: ["#481c30", "#a03848", "#c85058", "#301020"], far: "hall", pal: "day" },
};
buildBattleBgs = function () {
  for (const [key, L] of Object.entries(BATTLE_LOOKS)) {
    const G = GP[L.pal];
    BATTLE_BG[key] = mk(W, 112, x => {
      [0, 14, 26, 36, 44].forEach((y, i) => R(x, L.sky[i], 0, y, W, 60));
      const blob = (cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(1 - (y * y) / (ry * ry + 0.1))); R(x, c, Math.round(cx) - w, Math.round(cy) + y, w * 2 + 1, 1); } };
      const tr = (t, X, yb) => { for (let j = 0; j < t.h; j++) for (let i = 0; i < t.w; i++) { const c = t.px[j * t.w + i]; if (c) R(x, `rgb(${c})`, X - (t.w >> 1) + i, yb - t.h + j, 1, 1); } };
      if (key === "field") for (const [cx, cy] of [[40, 20], [128, 12], [214, 26]]) { for (const [d, c] of [[1, "#d8ecf8"], [0, "#ffffff"]]) { blob(cx - 9, cy + 2 + d, 9, 4, c); blob(cx + 9, cy + 2 + d, 10, 4, c); blob(cx, cy - 1 + d, 9, 6, c); } }
      if (key === "hollow") { blob(196, 18, 9, 9, "#f0e8c8"); blob(193, 16, 2, 2, "#d8cca8"); blob(199, 21, 1, 1, "#d8cca8"); }
      if (key === "hollow" || key === "shrine") for (let i = 0; i < 26; i++) R(x, "#e8e8ff", Math.floor(h2(i, 1, 3) * W), Math.floor(h2(i, 2, 3) * 34), 1, 1);
      if (L.far === "trees") {
        for (let i = -1; i < 13; i++) blob(i * 21 + 8, 56, 15, 10 + (i * 7 % 5 + 5) % 5, key === "field" ? "#80c8a0" : "#40508c");
        const a = makeTree(17, 24, G.tree, { step: 6 }), b = makeTree(19, 28, G.tree, { step: 6 }), s = makeTree(17, 24, G.slim, { step: 6 }); for (let i = 0; i < 16; i++) tr(i % 5 === 2 ? s : i & 1 ? a : b, i * 16 + 2, 62 + (i % 3));
      } else if (L.far === "fort") {
        blob(188, 48, 13, 13, "#fff4d8"); const c = "#b87858", d = "#985c48", l = "#d09870";
        R(x, c, 0, 40, W, 22); for (let i = 0; i < W; i += 10) R(x, c, i, 36, 6, 5); R(x, l, 0, 40, W, 1); for (let y = 46; y < 60; y += 5) for (let i = (y % 2) * 6; i < W; i += 12) R(x, d, i, y, 6, 1);
        for (const [tx, w, h] of [[14, 22, 26], [100, 28, 36], [206, 20, 24]]) { R(x, d, tx, 60 - h, w, h); R(x, c, tx, 60 - h, w - 5, h); R(x, l, tx, 60 - h, 2, h); for (let i = 0; i < w; i += 6) R(x, c, tx + i, 56 - h, 4, 5); R(x, "#604038", tx + (w >> 1) - 2, 68 - h, 4, 7); R(x, "#f8d060", tx + (w >> 1) - 1, 70 - h, 2, 4); }
      } else if (L.far === "peaks") {
        for (const [cx, h, c, d] of [[20, 34, "#7888b8", "#6070a4"], [92, 44, "#8494c4", "#6878ac"], [164, 36, "#7888b8", "#6070a4"], [226, 46, "#8494c4", "#6878ac"]]) for (let y = 0; y < h; y++) { const w = Math.round(y * 1.05); R(x, c, cx - w, 62 - h + y, w, 1); R(x, d, cx, 62 - h + y, w, 1); const sn = h * 0.38 + ((y * 5) % 4); if (y < sn) { R(x, "#f8ffff", cx - w, 62 - h + y, w, 1); R(x, "#c0d4ec", cx, 62 - h + y, w, 1); } }
        const s = makeTree(13, 18, G.tree, { step: 5 }); for (let i = 0; i < 20; i++) if (i % 4 !== 1) tr(s, i * 13, 63 + (i % 2));
      } else {
        const th = key === "throne", a = th ? "#744060" : "#8888ac", b = th ? "#5c3048" : "#70709a", hi = th ? "#985878" : "#a8a8c8", dk = th ? "#28101c" : "#404068";
        for (let y = 4; y < 60; y += 8) for (let i = ((y >> 3) & 1) * 10; i < W; i += 20) { R(x, b, i, y, 18, 1); R(x, b, i, y, 1, 7); }
        for (const cx of [10, 62, 166, 218]) { R(x, dk, cx - 1, 0, 16, 62); R(x, a, cx, 0, 14, 62); R(x, hi, cx + 1, 0, 3, 62); R(x, b, cx + 10, 0, 4, 62); R(x, dk, cx - 3, 54, 20, 8); R(x, hi, cx - 2, 55, 18, 2); R(x, a, cx - 2, 57, 18, 4); }
        for (const cx of [38, 114, 194]) { R(x, dk, cx - 1, 9, 14, 38); R(x, dk, cx + 1, 7, 10, 3); R(x, th ? "#f8a050" : "#78b8e8", cx, 10, 12, 36); R(x, th ? "#ffd888" : "#b8e4f8", cx + 1, 11, 4, 34); R(x, dk, cx + 5, 9, 2, 37); R(x, dk, cx, 26, 12, 1); }
        for (const cx of [86, 142]) { R(x, "#a82838", cx, 6, 12, 32); R(x, "#d84850", cx + 1, 6, 3, 32); R(x, "#f8d048", cx + 4, 16, 4, 8); R(x, "#f8d048", cx, 36, 12, 2); }
      }
      let y = 60, i = 0; const ln = L.ground; while (y < 112) { const h = 2 + Math.floor(i * 1.1); R(x, ln[Math.min(4, i >> 1)], 0, y, W, h + 1); if (i & 1) R(x, ln[Math.min(4, (i >> 1) + 1)], 0, y, W, Math.max(1, h >> 1)); y += h; i++; }
      R(x, L.plat[0], 0, 60, W, 1);
      if (key === "throne") for (let y = 61; y < 112; y++) { const w = 14 + (y - 60) * 0.9; R(x, "#a82840", Math.round(120 - w), y, Math.round(w * 2), 1); R(x, "#f0c050", Math.round(120 - w), y, 2, 1); R(x, "#f0c050", Math.round(120 + w) - 2, y, 2, 1); }
    });
    BATTLE_PLAT[key] = [[46, 9], [56, 11]].map(([rx, ry]) => { const c = mk(rx * 2 + 4, ry * 2 + 7, x => { const el = (dy, k, col) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * k * Math.sqrt(Math.max(0, 1 - ((y / (ry * k)) ** 2)))); if (w) R(x, col, rx + 2 - w, ry + 1 + dy + y, w * 2, 1); } }; el(4, 1, L.plat[3]); el(2, 1, L.plat[0]); el(0, 1, L.plat[0]); el(0, 0.96, L.plat[2]); el(1, 0.9, L.plat[1]); }); c.rx = rx; c.ry = ry; return c; });
  }
};

// ---------------------------------------------------------------- standing props
const OL = "#383040";
drawLamp = function (c, X, Y) { R(c, OL, X + 6, Y - 8, 4, 22); R(c, "#7890a8", X + 7, Y - 8, 1, 21); R(c, "#506078", X + 8, Y - 8, 1, 21); R(c, OL, X + 4, Y + 11, 8, 4); R(c, "#7890a8", X + 5, Y + 12, 6, 1); R(c, "#506078", X + 5, Y + 13, 6, 1);
  R(c, OL, X + 3, Y - 18, 10, 11); R(c, "#f8c048", X + 4, Y - 16, 8, 8); R(c, "#fff0a0", X + 5, Y - 15, 5, 5); R(c, "#ffffff", X + 5, Y - 15, 2, 2); R(c, OL, X + 2, Y - 19, 12, 3); R(c, "#90a8c0", X + 3, Y - 19, 10, 1); R(c, OL, X + 5, Y - 21, 6, 2); R(c, "#7890a8", X + 6, Y - 20, 4, 1); };
const flame = (c, X, Y, t) => { const f = Math.floor(t / 130) % 3, w = [[0, 2, 4, 6, 8, 8, 8, 6], [2, 2, 4, 6, 8, 8, 8, 6], [0, 2, 2, 6, 6, 8, 8, 6]][f]; w.forEach((v, j) => { const s = j < 4 ? [0, 1, -1][f] : 0; if (v) { R(c, "#e84820", X + 8 - v / 2 + s, Y + j, v, 1); if (v > 3) R(c, "#f8a030", X + 9 - v / 2 + s, Y + j, v - 2, 1); if (j > 4) R(c, "#fff080", X + 6, Y + j, 4, 1); } }); };
drawBrazier = function (c, X, Y, t) { R(c, OL, X + 2, Y + 3, 12, 5); R(c, "#8898b0", X + 3, Y + 4, 10, 1); R(c, "#586880", X + 3, Y + 5, 10, 2); R(c, OL, X + 5, Y + 8, 6, 7); R(c, "#586880", X + 6, Y + 8, 4, 5); R(c, OL, X + 3, Y + 13, 10, 2); flame(c, X, Y - 4, t); };
drawCampfire = function (c, X, Y, t) { for (const [x, y] of [[1, 10], [11, 10], [3, 12], [9, 12]]) { R(c, OL, X + x, Y + y, 5, 4); R(c, "#c8c8d8", X + x + 1, Y + y, 3, 2); R(c, "#9090a8", X + x + 1, Y + y + 2, 3, 1); } R(c, "#885030", X + 4, Y + 10, 8, 2); flame(c, X, Y + 2, t); };
drawSign = function (c, X, Y) { R(c, OL, X + 6, Y + 10, 4, 6); R(c, "#a86838", X + 7, Y + 10, 2, 5); R(c, OL, X + 1, Y + 1, 14, 11); R(c, "#f0c888", X + 2, Y + 2, 12, 9); R(c, "#fff0c8", X + 2, Y + 2, 12, 1); R(c, "#d09858", X + 2, Y + 9, 12, 2); for (const y of [4, 6]) R(c, "#986038", X + 4, Y + y, y === 4 ? 8 : 6, 1); };
drawBanner = function (c, b, cx, cy) { const X = b.x * TS - cx + 3, Y = b.y * TS - cy - 8; R(c, OL, X - 1, Y - 1, 12, 3); R(c, "#f0c860", X, Y, 10, 1); R(c, OL, X, Y + 2, 10, 20); R(c, "#d03840", X + 1, Y + 2, 8, 19); R(c, "#f06860", X + 1, Y + 2, 2, 19); R(c, "#982838", X + 8, Y + 2, 1, 19); R(c, "#f8d860", X + 3, Y + 8, 4, 6); R(c, "#d03840", X + 4, Y + 10, 2, 2); R(c, "#f8d860", X + 1, Y + 19, 8, 1); };
drawGate = function (c, g, cx, cy, open) { const X = g.x * TS - cx, Y = g.y * TS - cy; R(c, OL, X, Y - 8, 32, 40); R(c, "#c0c0dc", X + 1, Y - 7, 30, 38); R(c, "#8888b0", X + 3, Y - 5, 26, 36); R(c, OL, X + 4, Y - 1, 24, 32); if (open) { R(c, "#201828", X + 5, Y, 22, 31); return; }
  for (let i = 0; i < 4; i++) { R(c, "#b07040", X + 5 + i * 6, Y, 5, 30); R(c, "#d09858", X + 5 + i * 6, Y, 1, 30); R(c, "#784828", X + 10 + i * 6 - (i === 3 ? 2 : 0), Y, 1, 30); } for (const y of [5, 21]) { R(c, OL, X + 4, Y + y, 24, 4); R(c, "#a8b0c8", X + 4, Y + y + 1, 24, 1); R(c, "#687090", X + 4, Y + y + 2, 24, 1); } R(c, "#d03840", X + 11, Y - 6, 10, 9); R(c, "#f8d860", X + 14, Y - 4, 4, 5); };
paintSoulStation = function (P, X, Y) {
  const box = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P.set(X + x + i, Y + y + j, hx(c)); };
  box(1, 9, 14, 7, OL); box(2, 9, 12, 3, "#e8f0f8"); box(2, 12, 12, 3, "#a8b8d0"); box(2, 14, 12, 1, "#7888a8"); box(4, 5, 8, 5, OL); box(5, 5, 6, 5, "#c8d4e8"); box(5, 5, 2, 5, "#ffffff"); box(5, 12, 6, 2, "#30b8b0"); box(6, 12, 2, 1, "#a0fff0");
  for (let y = -8; y < 5; y++) for (let x = 2; x < 14; x++) { const d = Math.abs(x - 7.5) / 5 + Math.abs(y + 1.5) / 6.5; if (d <= 1) P.set(X + x, Y + y, hx(d > 0.8 ? "#185868" : x < 7 && y < 0 ? "#d8fff8" : x + y < 9 ? "#60e8d8" : "#28a8b0")); }
};

// ---------------------------------------------------------------- rooms
paintInfirmary = function (map) {
  const kind = map.room || "infirmary", INF = kind === "infirmary", HQ = kind === "hq", BAR = kind === "barracks", Wp = 240, Hp = 160, P = new Paint(Wp, Hp);
  const B = (x, y, w, h, c) => { const k = hx(c); for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < Wp && j < Hp) P.set(i, j, k); };
  const obj = (x, y, w, h, top, front, th) => { B(x, y, w, h, OL); B(x + 1, y + 1, w - 2, th, top[0]); B(x + 1, y + 1, w - 2, 1, top[1]); B(x + 1, y + 1 + th, w - 2, h - th - 2, front[0]); B(x + 1, y + 1 + th, w - 2, 1, front[1]); };
  const wood = ["#d8a060", "#f0c888"], woodF = ["#b07040", "#885030"], T = INF ? ["#b85870", "#d87888", "#f0a8b0"] : HQ ? ["#3868a8", "#5088c8", "#88b8e8"] : ["#588848", "#78a860", "#a8d088"];
  // boards, laid in a two-tile bond
  for (let y = 0; y < Hp; y += 8) { B(0, y, Wp, 8, "#e8c890"); B(0, y, Wp, 1, "#f8e0b0"); B(0, y + 7, Wp, 1, "#c8a068"); for (let x = (y >> 3) & 1 ? 0 : 16; x < Wp; x += 32) B(x, y, 1, 7, "#c8a068"); }
  // back wall
  B(0, 0, Wp, 33, "#f0e8d0"); B(0, 0, Wp, 3, "#785040"); B(0, 3, Wp, 1, OL); B(0, 4, Wp, 2, "#d0c4a8"); for (let x = 6; x < Wp; x += 12) B(x, 6, 1, 15, "#e4d8bc"); B(0, 20, Wp, 1, "#a07850"); B(0, 21, Wp, 10, T[1]); B(0, 21, Wp, 1, T[2]); for (let x = 0; x < Wp; x += 16) B(x, 22, 1, 8, T[0]); B(0, 30, Wp, 2, T[0]); B(0, 32, Wp, 1, OL); B(0, 33, Wp, 3, "#c8a068");
  for (const x of [18, 200]) { B(x, 6, 20, 15, OL); B(x + 1, 7, 18, 13, "#f8f8f8"); B(x + 2, 8, 16, 11, "#78c0f0"); B(x + 2, 8, 16, 3, "#a8dcf8"); for (let i = 0; i < 6; i++) { B(x + 10 - i, 11 + i, 2, 1, "#e0f8ff"); } B(x + 9, 7, 2, 13, "#f8f8f8"); }
  const shelf = (x, w, cols) => { B(x, 6, w, 24, OL); B(x + 1, 7, w - 2, 22, woodF[0]); for (const y of [7, 18]) { B(x + 2, y + 1, w - 4, 9, "#684028"); B(x + 1, y + 10, w - 2, 1, wood[1]); let i = x + 3, k = y; while (i < x + w - 4) { const hh = 5 + (k * 3 % 4), c = cols[k % cols.length], bw = 2 + (k % 2); B(i, y + 10 - hh, bw, hh, c); B(i, y + 10 - hh, 1, hh, "#f8f0e0"); i += bw + 1 + (k % 4 === 3 ? 2 : 0); k++; } } };
  if (INF) { shelf(48, 42, ["#e86878", "#58b8e0", "#f0c048", "#70c878", "#a880d8"]); shelf(148, 42, ["#70c878", "#a880d8", "#e86878", "#f0c048"]); }
  if (HQ) { shelf(66, 32, ["#c04840", "#4870b8", "#d8a840", "#508858"]); shelf(142, 32, ["#4870b8", "#508858", "#c04840"]); for (const x of [48, 178]) { B(x, 6, 14, 22, OL); B(x + 1, 7, 12, 19, "#3868a8"); B(x + 1, 7, 3, 19, "#5890d0"); B(x + 5, 12, 4, 7, "#f8d860"); B(x + 1, 24, 12, 2, "#f8d860"); } }
  if (BAR) for (const rx of [50, 146]) { B(rx, 9, 44, 3, OL); B(rx, 9, 44, 1, wood[1]); B(rx, 25, 44, 4, OL); B(rx, 26, 44, 1, wood[1]); for (let x = rx + 5; x < rx + 42; x += 8) { B(x - 1, 9, 3, 19, OL); B(x, 9, 1, 18, wood[1]); B(x - 1, 5, 3, 5, "#d0dcec"); B(x, 4, 1, 6, "#ffffff"); } }
  // hearth
  B(102, 3, 36, 31, OL); B(103, 4, 34, 29, "#b8b0c0"); for (let y = 4; y < 33; y += 5) { B(103, y, 34, 1, "#d8d4e0"); for (let x = 103 + (y % 2) * 5; x < 137; x += 10) B(x, y, 1, 5, "#8c8498"); } B(100, 11, 40, 4, OL); B(101, 12, 38, 1, wood[1]); B(101, 13, 38, 1, wood[0]); B(110, 17, 20, 16, OL); B(111, 18, 18, 15, "#483038"); B(111, 29, 18, 4, "#804838"); B(105, 8, 3, 3, "#f0c048"); B(131, 7, 3, 4, "#e86878");
  // rug
  B(65, 69, 94, 54, OL); B(66, 70, 92, 52, T[2]); B(68, 72, 88, 48, T[0]); B(70, 74, 84, 44, T[1]); for (let y = 74; y < 118; y++) for (let x = 70; x < 154; x++) { const d = (Math.abs(x - 111.5) + Math.abs(y - 95.5)) | 0; if (d % 14 < 2) P.set(x, y, hx(T[2])); } for (let y = 71; y < 122; y += 3) { B(63, y, 2, 1, "#f8f0e0"); B(159, y, 2, 1, "#f8f0e0"); }
  // cots
  const COTS = HQ ? [] : BAR ? [[3, 17, 0, 0], [5, 17, 1, 1], [7, 17, 2, 0], [3, 192, 2, 1], [5, 192, 0, 0], [7, 192, 1, 0]] : [[3, 17, 0, 1], [5, 17, 1, 0], [7, 17, 2, 1]];
  for (const [ty, x, i, occ] of COTS) { const y = ty * 16 - 2, c = [["#d85868", "#f08890", "#a83850"], ["#5088d0", "#88b8f0", "#3860a0"], ["#60a860", "#90d080", "#407848"]][i];
    B(x, y, 31, 18, OL); B(x + 1, y + 1, 29, 16, wood[0]); B(x + 1, y + 14, 29, 3, woodF[0]); B(x + 2, y + 1, 9, 13, "#ffffff"); B(x + 2, y + 11, 9, 3, "#c8d0e0"); B(x + 11, y + 1, 18, 13, c[0]); B(x + 11, y + 1, 18, 2, c[1]); B(x + 11, y + 1, 3, 13, "#f8f8f8"); B(x + 11, y + 12, 18, 2, c[2]);
    if (occ) { const h = bright(CHAR_OPTS.hair[i === 0 ? 1 : 4], 1.35), s = CHAR_OPTS.skin[(i * 2 + 1) % 4]; B(x + 3, y + 2, 8, 9, OL); B(x + 4, y + 3, 6, 7, s[0]); B(x + 4, y + 3, 3, 7, h[1]); B(x + 4, y + 3, 5, 2, h[0]); B(x + 8, y + 5, 1, 1, OL); B(x + 8, y + 8, 1, 1, OL); } }
  const crate = (x, y) => { B(x, y, 14, 14, OL); B(x + 1, y + 1, 12, 4, "#f0c888"); B(x + 1, y + 5, 12, 8, "#b07040"); B(x + 1, y + 5, 12, 1, "#885030"); for (let i = 0; i < 6; i++) B(x + 3 + i, y + 6 + i, 2, 1, "#885030"); };
  const barrel = (x, y) => { B(x + 1, y, 11, 15, OL); B(x, y + 2, 13, 11, OL); B(x + 1, y + 2, 11, 11, "#b07040"); B(x + 2, y + 1, 9, 3, "#684028"); B(x + 2, y + 1, 9, 1, "#f0c888"); B(x + 2, y + 4, 2, 9, "#d8a060"); B(x + 10, y + 4, 2, 9, "#885030"); B(x + 1, y + 6, 11, 1, "#a0a8b8"); B(x + 1, y + 11, 11, 1, "#707890"); };
  if (INF) { obj(160, 58, 64, 22, ["#f8f8f8", "#ffffff"], [T[1], T[0]], 9); B(168, 53, 9, 8, OL); B(169, 54, 7, 6, "#e0e0ec"); B(183, 59, 14, 7, OL); B(184, 60, 12, 5, "#ffffff"); B(190, 60, 1, 5, "#a0a8b8"); B(202, 55, 5, 8, OL); B(203, 57, 3, 5, "#e86878"); B(209, 55, 5, 8, OL); B(210, 57, 3, 5, "#58b8e0"); B(188, 72, 8, 2, "#ffffff"); B(191, 69, 2, 8, "#ffffff"); barrel(196, 128); barrel(210, 128); crate(18, 129); }
  if (HQ) { obj(80, 57, 80, 39, wood, woodF, 29); B(85, 60, 70, 25, OL); B(86, 61, 68, 23, "#a0d878"); for (const [x, y, w, h] of [[86, 61, 14, 9], [122, 74, 20, 10], [142, 61, 12, 6]]) { B(x, y, w, h, "#78c0f0"); } B(98, 70, 40, 2, "#f0e0a0"); B(110, 64, 2, 8, "#f0e0a0"); B(132, 70, 2, 8, "#f0e0a0"); for (const [x, y, c] of [[94, 66, "#3868c8"], [110, 74, "#3868c8"], [128, 66, "#d83840"], [146, 72, "#d83840"]]) { B(x, y, 1, 6, OL); B(x + 1, y, 4, 3, c); } crate(18, 128); barrel(34, 128); crate(192, 128); barrel(208, 128); shelfLow(18); shelfLow(206); }
  function shelfLow(x) { obj(x - 2, 38, 18, 26, wood, woodF, 6); B(x + 6, 46, 1, 16, "#684028"); B(x + 4, 53, 1, 2, "#f8d860"); B(x + 8, 53, 1, 2, "#f8d860"); }
  if (BAR) { obj(110, 74, 20, 22, wood, woodF, 14); B(113, 78, 4, 5, "#ffffff"); B(114, 79, 2, 2, "#d83840"); B(120, 77, 4, 5, "#ffffff"); B(121, 78, 2, 2, "#383040"); B(121, 84, 5, 3, "#f0c048"); crate(50, 129); barrel(176, 128); }
  // side walls and the front sill, seen from above
  for (const x of [0, 225]) { B(x, 0, 15, Hp, "#785040"); B(x + (x ? 0 : 14), 0, 1, Hp, OL); B(x + (x ? 1 : 12), 0, 2, Hp, "#a07850"); }
  B(0, 144, Wp, 16, "#785040"); B(0, 144, Wp, 1, OL); B(0, 145, Wp, 2, "#a07850"); B(110, 144, 20, 16, OL); B(111, 144, 18, 16, T[0]); B(113, 144, 14, 16, T[1]); B(113, 144, 14, 1, T[2]);
  map.m.forEach((row, ty) => row.forEach((c, tx) => { if (c === "U") paintSoulStation(P, tx * 16, ty * 16); }));
  map.lights = []; const ground = P.toCanvas(0); return { ground, water: [ground, ground, ground] };
};

// ---------------------------------------------------------------- title
drawTitle = function (c, t, menu, cur, bare) {
  ["#281038", "#401848", "#682450", "#983850", "#c85848", "#e88850", "#f8b868"].forEach((k, i) => R(c, k, 0, i * 18, W, H));
  const disc = (cx, cy, r, k) => { for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); R(c, k, cx - w, cy + y, w * 2 + 1, 1); } };
  disc(120, 104, 34, "#f8d078"); disc(120, 104, 30, "#fff0b0");
  for (let i = 0; i < 18; i++) R(c, i % 3 ? "#f8d8c0" : "#ffffff", Math.floor(h2(i, 4, 1) * W), Math.floor(h2(i, 5, 1) * 34), 1, 1);
  const K = "#381838", K2 = "#582848";                                                       // the citadel against the sun
  for (const [x, y, w] of [[104, 82, 32], [96, 98, 48], [112, 68, 16]]) { R(c, K, x, y, w, 70); R(c, K2, x, y, 3, 70); for (let i = 0; i < w; i += 6) R(c, K, x + i, y - 3, 4, 3); }
  for (const x of [92, 142]) { R(c, K, x, 88, 9, 60); for (let i = 0; i < 9; i++) R(c, K, x + 4 - (i >> 1), 79 + i, 1 + (i >> 1) * 2, 1); } for (let i = 0; i < 12; i++) R(c, K, 120 - (i >> 1), 56 + i, 1 + (i >> 1) * 2, 1);
  for (const [x, y] of [[118, 76], [112, 92], [126, 92], [95, 96], [145, 96], [104, 108], [134, 108]]) R(c, Math.sin(t / 500 + x) > -0.6 ? "#f8d060" : "#a86838", x, y, 3, 4);
  for (let x = 0; x < W; x++) { const y = 122 + Math.round(Math.sin(x / 23) * 4 + Math.sin(x / 9) * 1.5); R(c, "#502040", x, y, 1, H); }
  const tw = Math.floor(t / 60) % 64; if (!drawTitle.tree) drawTitle.tree = [makeTree(27, 38, S(["#180c20", "#201028", "#281430", "#301838", "#401c44", "#582850", "#783858"])), makeTree(21, 30, S(["#280f30", "#301438", "#381840", "#442048", "#542850", "#6c3458", "#8c4460"]))].map(T => mk(T.w, T.h, x => { for (let j = 0; j < T.h; j++) for (let i = 0; i < T.w; i++) { const k = T.px[j * T.w + i]; if (k) R(x, `rgb(${k})`, i, j, 1, 1); } }));
  for (let i = -1; i < 14; i++) c.drawImage(drawTitle.tree[1], i * 20 - (tw >> 1) % 20, 122 + (i & 1) * 3); for (let i = -1; i < 12; i++) c.drawImage(drawTitle.tree[0], i * 25 - tw % 25, 136);
  if (bare) return;
  const logo = (s, y, sc, fill, edge) => { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1], [0, 2], [1, 2], [-1, 2], [0, 3]]) bigText(c, s, 120 + dx * 2, y + dy * (sc > 1 ? 2 : 1), sc, edge, null); bigText(c, s, 120, y, sc, fill, null); };
  logo("POKEMON?", 14, 3, "#f8d048", "#701830"); bigText(c, "SLAY THE LORD", 121, 48, 1, "#401028", "#401028"); bigText(c, "SLAY THE LORD", 120, 47, 1, "#ffffff", "#701830");
  if (!menu) { if (Math.floor(t / 500) % 2) bigText(c, Sound.ready ? "PRESS A" : "PRESS A / TAP TO START", 120, 143, 1, "#ffffff", "#281038"); return; }
  frameBox(c, 80, 104, 80, 10 + menu.length * 14); menu.forEach((o, i) => { drawText(c, o, 98, 112 + i * 14); if (i === cur) cursor(c, 88, 112 + i * 14); });
};
cloudTex = () => CLOUD_TEX || (CLOUD_TEX = mk(320, 224, x => { x.fillStyle = "rgba(20,40,80,.10)"; for (const [cx, cy, s] of [[70, 60, 1], [230, 150, 1.2]]) { x.beginPath(); for (const [a, b, r] of [[0, 0, 26], [-26, 6, 18], [27, 6, 20], [48, 10, 11], [-44, 10, 10]]) { x.moveTo(cx + a * s + r * s, cy + b * s); x.ellipse(cx + a * s, cy + b * s, r * s, r * s * 0.6, 0, 0, 7); } x.fill(); } }));

drawSquad = function (ctx, sel, prompt) {
  drawDossierBg(ctx, 0, ""); PANELS = []; const pitch = squadPitch(), rh = pitch - 2, ic = pitch > 24 ? 32 : 24, y2 = pitch > 24 ? 16 : 12;
  for (let i = 0; i < Math.max(Game.cap(), Game.party.length); i++) {
    const m = Game.party[i], x = 4, y = 2 + i * pitch, on = i === sel, slab = (c, d) => { R(ctx, c, x + 1 + d, y + d, 230 - 2 * d, rh - 2 * d); R(ctx, c, x + d, y + 1 + d, 232 - 2 * d, rh - 2 - 2 * d); };
    if (!m) { slab("#4888b0", 0); slab("#68acd0", 1); _drawText(ctx, "- EMPTY SLOT -", x + 76, y + (rh >> 1) - 4, "#3870a0", null); continue; }
    const ko = m.hp <= 0; slab(on ? "#c84820" : "#203858", 0); slab(on ? "#f8a060" : ko ? "#d87878" : "#80c0f0", 1); slab(ko ? "#a84858" : on ? "#e87840" : "#4888d0", 2); R(ctx, ko ? "#883848" : on ? "#d05c28" : "#3870b8", x + 3, y + rh - 6, 226, 3);
    ctx.drawImage(MON_ART[m.id].front, x + (32 - ic) / 2 + 1, y + (rh - ic) / 2 - 1, ic, ic);
    const T = (s, a, b) => _drawText(ctx, s, a, b, "#ffffff", ko ? "#602030" : on ? "#803010" : "#204878"); T(monName(m), x + 36, y + 3); T("Lv" + m.level, x + 112, y + 3);
    R(ctx, "#203858", x + 145, y + 2, 52, 11); R(ctx, TYPE_COLOR[monType(m)], x + 146, y + 3, 50, 9); _drawText(ctx, monType(m).slice(0, 8), x + 148, y + 4, "#f8f8f8", null);
    hpBar(ctx, x + 50, y + y2 + 3, 80, m.hp / m.maxhp); const hp = `${m.hp}/${m.maxhp}`; if (pitch > 24) T(hp, x + 140, y + y2); else T(hp, x + 226 - textWidth(hp), y + 3); if (m.status) T("STN", pitch > 24 ? x + 200 : x + 140, y + y2);
  }
  frameBox(ctx, 0, 128, 240, 32); drawText(ctx, prompt, 10, 139);
};

// ---------------------------------------------------------------- the theatre map, as a pocket town map
paintTheatre = function () {
  const LOOK = { citadel: ["#8878a0", "#786890"], shrines: ["#c8d8ec", "#b0c4e0"], hollow: ["#58a878", "#489868"], front: ["#d8b880", "#c8a468"], camp: ["#90d878", "#7cc868"], ridge: ["#a8b8d0", "#94a4c0"], cinder: ["#d08858", "#bc7448"], marsh: ["#78c0a0", "#64ac8c"] };
  const land = (x, y) => x > 18 + Math.sin(y / 11) * 3 && y > 4 + Math.sin(x / 19) * 2 && y < MAPH - 6 - Math.sin(x / 23 + 2) * 3 && Math.hypot((x - 40) / 20, (y - 96) / 13) >= 1;
  const own = new Int8Array(MAPW * MAPH).fill(-1), waves = [], vents = [[172, 8], [188, 8]], at = (x, y) => x < 0 || y < 0 || x >= MAPW || y >= MAPH ? -2 : own[y * MAPW + x];
  for (let y = 0; y < MAPH; y++) for (let x = 0; x < MAPW; x++) if (land(x, y)) { let b = 0, bd = 1e9; REGION_MAP.forEach((q, r) => { const d = Math.hypot(x - q.x + Math.sin(y / 6) * 2, (y - q.y) * 1.25 + Math.sin(x / 7) * 2) / MAP_PULL[q.id]; if (d < bd) { bd = d; b = r; } }); own[y * MAPW + x] = b; }
  const base = mk(MAPW, MAPH, x => {
    R(x, "#58a0e8", 0, 0, MAPW, MAPH); for (let y = 2; y < MAPH; y += 6) for (let i = (y % 4) * 4; i < MAPW; i += 16) { R(x, "#80c0f8", i, y, 4, 1); R(x, "#80c0f8", i + 4, y + 1, 3, 1); if (at(i, y) === -1 && at(i + 3, y) === -1 && waves.length < 60) waves.push([i, y]); }
    for (let y = 0; y < MAPH; y++) for (let i = 0; i < MAPW; i++) { const o = at(i, y); if (o < 0) { for (let d = 1; d < 4; d++) if (at(i + d, y) >= 0 || at(i, y + d) >= 0 || at(i - d, y) >= 0 || at(i, y - d) >= 0) { R(x, d === 1 ? "#f8f8f8" : "#98d8f8", i, y, 1, 1); break; } continue; }
      const L = LOOK[REGION_MAP[o].id], sh = at(i, y + 1) === -1 || at(i, y + 2) === -1; R(x, sh ? "#a07048" : (at(i + 1, y) >= 0 && at(i + 1, y) !== o) || (at(i, y + 1) >= 0 && at(i, y + 1) !== o) || (((i + y) % 8 === 0) && y % 4 < 2) ? L[1] : L[0], i, y, 1, 1); }
    const walk = (line, f) => { for (let s = 0; s < line.length - 1; s++) { const [a, b] = line[s], [c, d] = line[s + 1], n = Math.round(Math.hypot(c - a, d - b) * 2); for (let k = 0; k <= n; k++) f(Math.round(a + (c - a) * k / n), Math.round(b + (d - b) * k / n)); } };
    walk(MAP_RIVER, (a, b) => R(x, "#f8f8f8", a - 2, b - 1, 5, 3)); walk(MAP_RIVER, (a, b) => R(x, "#60a8e8", a - 1, b, 3, 2));
    for (const l of MAP_ROADS) walk(l, (a, b) => R(x, "#986840", a - 2, b - 2, 5, 5)); for (const l of MAP_ROADS) walk(l, (a, b) => R(x, "#f8e0a0", a - 1, b - 1, 3, 3));
    const tr = (t, X, Y) => { for (let j = 0; j < t.h; j++) for (let i = 0; i < t.w; i++) { const c = t.px[j * t.w + i]; if (c) R(x, `rgb(${c})`, X - (t.w >> 1) + i, Y - t.h + j, 1, 1); } }, t1 = makeTree(9, 11, GP.day.tree, { step: 4 }), t2 = makeTree(9, 11, GP.hollow.tree, { step: 4 }), t3 = makeTree(9, 11, GP.shrine.tree, { step: 4 });
    const peak = (X, Y, h, a, b, cap) => { for (let k = 0; k < h; k++) { R(x, OL, X - k - 1, Y - h + k, k * 2 + 3, 1); R(x, k < cap ? "#ffffff" : a, X - k, Y - h + k, k + 1, 1); R(x, k < cap ? "#c8d8ec" : b, X + 1, Y - h + k, k, 1); } };
    const keep = (X, Y, a, b, c) => { for (const [o, w, h] of [[-8, 5, 13], [4, 5, 13], [-4, 9, 17]]) { R(x, OL, X + o - 1, Y - h - 1, w + 2, h + 2); R(x, a, X + o, Y - h, w, h); R(x, b, X + o + w - 2, Y - h, 2, h); R(x, OL, X + o + 1, Y - h - 1, 1, 2); R(x, OL, X + o + w - 2, Y - h - 1, 1, 2); } R(x, c, X - 1, Y - 13, 3, 4); R(x, OL, X - 1, Y - 5, 3, 5); };
    const E = { citadel: (a, b) => { peak(a - 11, b + 8, 8, "#706088", "#584870", 0); keep(a, b + 7, "#9080b0", "#706090", "#f86048"); }, shrines: (a, b) => { peak(a - 7, b + 7, 13, "#98a8c8", "#7888b0", 5); peak(a + 7, b + 7, 11, "#98a8c8", "#7888b0", 4); R(x, OL, a - 5, b - 1, 11, 9); R(x, "#e8e0f0", a - 4, b + 2, 9, 5); R(x, "#5878c0", a - 5, b, 11, 2); R(x, OL, a - 1, b + 3, 3, 4); },
      hollow: (a, b) => { for (const [i, j] of [[-9, 0], [0, -2], [9, 0], [-13, 7], [-5, 6], [5, 6], [13, 7]]) tr(t2, a + i, b + j); }, front: (a, b) => keep(a, b + 6, "#c8a890", "#a88468", "#f8d860"), camp: (a, b) => { tr(t1, a - 13, b - 3); tr(t1, a + 13, b - 1); for (const [o, c, d] of [[-6, "#4890d8", "#2868b0"], [7, "#e86058", "#b83840"]]) { R(x, OL, a + o - 5, b - 5, 11, 12); R(x, c, a + o - 4, b - 4, 9, 5); R(x, d, a + o - 4, b, 9, 1); R(x, "#f8f8f8", a + o - 4, b + 1, 9, 5); R(x, "#a86838", a + o - 1, b + 2, 3, 4); } },
      ridge: (a, b) => { peak(a - 9, b + 6, 9, "#8090b0", "#687898", 3); peak(a + 9, b + 6, 10, "#8090b0", "#687898", 4); peak(a, b + 8, 15, "#90a0c0", "#7080a8", 6); }, cinder: (a, b) => { peak(a, b + 7, 13, "#a86048", "#804038", 0); R(x, OL, a - 4, b - 7, 9, 4); R(x, "#f87030", a - 3, b - 5, 7, 2); R(x, "#f8d048", a - 1, b - 5, 3, 3); }, marsh: (a, b) => { for (const [i, j, w] of [[-9, 0, 12], [2, 4, 11]]) { R(x, "#f8f8f8", a + i, b + j - 1, w, 5); R(x, "#60a8e8", a + i + 1, b + j, w - 2, 3); } tr(t2, a + 7, b + 1); tr(t2, a - 11, b + 8); } };
    for (const r of REGION_MAP) E[r.id](r.x, r.y); [[60, 30], [58, 60], [106, 62], [148, 66], [160, 72], [190, 66], [204, 76], [226, 26], [146, 22], [126, 16], [70, 70]].forEach(([a, b], i) => tr(a < 90 ? t3 : i % 3 ? t1 : t2, a, b));
  });
  const fog = REGION_MAP.map((r, k) => mk(MAPW, MAPH, x => { for (let y = 0; y < MAPH; y++) for (let i = 0; i < MAPW; i++) if (at(i, y) === k) { const u = (i + ((y >> 3) & 1) * 8) % 16 - 7.5, v = y % 8 - 5, q = Math.hypot(u / 8, v / 6); R(x, q > 0.98 ? "#b0c0d8" : v < -2 && u < 0 ? "#ffffff" : "#e0e8f4", i, y, 1, 1); } }));
  return { base, fog, waves, vents };
};
