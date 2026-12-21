// People in the DS-era overworld manner: a big round head on a small square body, tall two-tone eyes, four-step
// shading and a near-black outline. Every part is a hand-set stamp; motion only moves the stamps.
// H h i j hair or hood (light to dark), S s skin, F f ear, K lash, W E e eye, Z hood trim, A a z scarf, M m n armour,
// T t u tunic, P p q trousers, B b boots, G g gloves, R r crest, L belt, Y buckle, C c d cloak, o outline.
const half = s => pat(s).map(r => r + [...r].reverse().join(""));
const TOP = `
.......ooooo
.....oohhHHH
...oohhHHHHH
..oihhHHHHHH
..oihHHHHHhH`, HTOP = `
.........ooo
.......oohHH
.....oohhHHH
....oihHHHHH
...oihHHHHHh`, MTOP = `
.........oRR
.......ooorR
.....oMMMorR
....oMMMMorR
...omMMMMorR`;
const HD = {
  bare: { front: half(TOP + `
.oiihHHhHHhH
.oiihhHhhHhh
.oiihhihhihh
.oiijhijhijh
.ojijsjSKjSj
..oFosSSWESS
..oFfsSSWESS
...oosSSWeSS
....osSSSSSS
.....ossSSSS
......oossss`), back: half(TOP + `
.oiihHHHHhHH
.oiihhHHhhHh
.oiihhhhhhhh
.oiihhhihhhi
.ojiihhihhhi
..ojiihiihhi
..oFjiiiiihi
...oojiijiij
....ojjojjoj
.....ososoos
......oossss`), side: pat(`
.......oooooooo.........
.....oohhHHHHhhoo.......
....ohhHHHHHHHhhho......
...oihHHHHHHHHHhhio.....
..oihhHHHHHHHhHhhhio....
..oihhHHHHhHhhHhhhio....
.oiihhhHHhhHhhhihhiio...
.oiihhhhhhhihhijhihio...
.oiiihhhhiijhijSijSo....
.ojiiihhiijojSSSSKKo....
.ojjiiiiijoFosSSSWEo....
..ojjiiijjoFfsSSSWEo....
..oojjijjjjoosSSSWeSo...
....oojjoo.osSSSSSSo....
......oo...oosSSSSo.....
............oossoo......`) },
  hood: { front: half(HTOP + `
..oihhHHHHhh
..oihhHHhhhZ
.oiihhhhZZZo
.oiihhhZoooo
.oiihhZojDDD
.ojihhZosKKS
.ojihhZosWES
.ojiihZosWES
.ojjihZosWeS
..ojjihZosSS
...oojjiZZZZ`), back: half(HTOP + `
..oihhHHHHHh
..oihhHHHHhh
.oiihhhHHhhh
.oiihhhhhhhi
.oiihhhhhhhi
.ojiihhhhhii
.ojiihhhhhii
.ojjiihhhiij
.ojjiiihhiij
..ojjjiiiijj
...ooojjjjjj`), side: pat(`
.....ooo................
....ohHhoooooo..........
....ohHHHHHHHhoo........
...oihHHHHHHHHhhoo......
...oihhHHHHHHHhhhio.....
..oiihhHHHHHhhhhhhio....
..oiihhhHHhhhhhhZZZoo...
.oiiihhhhhhhhhhZooooo...
.oiiihhhhhhhhhZojDDDDo..
.oiiihhhhhhhhiZosSSKKo..
.ojiiihhhhhhiiZosSSWEo..
.ojiiiihhhhiiiZosSSWEo..
.ojjiiiihhiiijZosSSWeSo.
..ojjiiiiiiiijjZosSSSo..
..oojjjjjjjjjjjjZZooo...
....oooooooooooooo......`) },
  helm: { front: half(MTOP + `
..onmMMMMMor
..onmMMMMMmo
.onnmMMMmmmm
.onnmmmmmmmm
.ononnnnnnnn
.onoooooooon
.onoKKKEEKKo
.onoKKKEEKKo
.onnoooooooo
..onnmmonomm
...ooonnnnnn`), back: half(MTOP + `
..onmMMMMorR
..onmMMMMorR
.onnmMMMmorR
.onnmmMmmorR
.onnmmmmmorr
.onnmmmmmorr
.onnmmmmmorr
.onnnmmmmmoo
.onnnnmmmmmm
..onnnnnnnnn
...ooooooooo`), side: pat(`
...oRRRRoo..............
..oRRRRRRRoo............
..orRroooorRRo..........
..orroMMMMoorRo.........
..oooMMMMMMMoorooo......
...omMMMMMMMMMMMMMo.....
..onmMMMMMMMMMMmmmmo....
..onmmMMMMMmmmmmmmmno...
.onnmmmmmmmmmmmmmmnno...
.onnmmmmmmmnnnnnnnno....
.onnmmmmmmoooooooooo....
.onnnmmmmmoKKKKKEEKo....
.onnnmmmmmoKKKKKEEKo....
.onnnnmmmmnooooooooo....
..onnnnmmmmmmnonmno.....
...oooonnnnnnnnnno......`) },
};
const SPIKE = `
....oo..oo..
...ohHooHHoo
..oihHHhHHHh
.ooihHHHHHHh
..oihHHHHHhH`;
HD.spiky = { front: [...half(SPIKE), ...HD.bare.front.slice(5)], back: [...half(SPIKE), ...HD.bare.back.slice(5)], side: [...pat(`
....oo..ooo..oo.........
...ohHooHHHooHhoo.......
..oihHHhHHHHhHhhho......
.ooihHHHHHHHHHHhhioo....`), ...HD.bare.side.slice(4)] };
const BD = {
  front: half(`
......oaaAAA
......oMMMMM
......oMMMMm
......omMMmm
......ommmmn
......oLLLLY
......oPPPPp`), back: half(`
......oaaAAA
......oTTTTT
......oTTTTt
......otTTtt
......ottttu
......oLLLLL
......oPPPPp`), side: pat(`
.......oaAAAAAo.........
.......oTTMMMMMo........
.......oTTMMMMMo........
.......otTmMMmmo........
.......ottmmmmno........
.......oLLLLLLYo........
.......oPPPPPPpo........`),
  cloakFront: half(`
...ooC......
..oCCc......
..oCcc......
.oCCcc......
.oCccd......
.oCcdd......
.ocddo......
..ooo.......`), cloakBack: half(`
.....oCCCCCC
....oCCCCCCc
...occCCCcCC
...ocCCCCcCC
..occCCcCCCc
..ocCCccCCcc
..odccdcccdc
...ooooooooo`), cloakSide: pat(`
......oCCo..............
.....oCCCco.............
....occCCco.............
....ocCCcdo.............
...occCccdo.............
...ocCCcdo..............
..odccdddo..............
...oooooo...............`),
  arm: pat(`
.ooo.
oTTto
oTtuo
oGGgo
.ooo.`), armM: pat(`
.ooo.
oMMmo
omMno
oGGgo
.ooo.`),
  leg: pat(`
oPPpqo
oPppqo
oBBBbo
.oooo.`), legUp: pat(`
oPppqo
oBBBbo
.oooo.`), legS: pat(`
oPPpqo.
oPppqo.
oBBBBbo
.ooooo.`), legSUp: pat(`
oPPpqo.
oBBBBbo
.ooooo.`),
};
const BRIGHT = {}, hexOf = c => "#" + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
// lift one of the old dark ramps into daylight: set the brightness of its base, push its colour, then rebuild four steps
function vivid(ramp, lum = 120, sat = 1.6) {
  const id = ramp[1] + lum + sat; if (BRIGHT[id]) return BRIGHT[id];
  let c = rgb(ramp[1]); const L = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11, k = (lum * 0.7 + L * 0.6) / Math.max(L, 12); c = c.map(v => v * k); const m = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; c = c.map(v => m + (v - m) * sat);
  const st = (f, w, b) => hexOf(c.map((v, i) => v * f + w + (i === 2 ? b : 0)));
  return BRIGHT[id] = [st(1.28, 34, -4), st(1.08, 10, 0), st(0.82, 0, 6), st(0.55, 0, 12)];
}
const bright = (r, k = 1.5) => vivid(r, 80 * k, 1.4);
function gbaLookColors(L) {
  const cl = vivid(L.cloak || L.tunic, 112, 2.3), hr = L.head === "hood" ? cl : vivid(L.hair, Math.min(118, 40 + rgb(L.hair[1])[0] * 0.75), 1.7), sk = L.skin, ar = vivid(L.armor, 150, 1.9), tu = vivid(L.tunic, 128, 2), pa = vivid(L.pants, 96, 2.1), bo = vivid(RAMP.boots, 92, 2), gl = vivid(RAMP.leather, 112, 1.6), ac = L.accent ? vivid(L.accent, 118, 1.45) : cl, cr = vivid(L.crest, 118, 1.5);
  const S1 = rgb(sk[0]).map((v, i) => v * 1.06 + [14, 8, 4][i]), S2 = rgb(sk[0]).map((v, i) => v * [0.94, 0.8, 0.74][i]), S3 = rgb(sk[0]).map((v, i) => v * [0.7, 0.54, 0.54][i]);
  return { o: "#181420", H: hr[0], h: hr[1], i: hr[2], j: hr[3], S: hexOf(S1), s: hexOf(S2), F: hexOf(S1), f: hexOf(S2), D: hexOf(S3), K: "#201828", W: "#ffffff", E: L.head === "helm" ? L.eyes : "#283058", e: "#5068a8", Z: L.accent ? ac[0] : "#f8e0a0",
    C: cl[1], c: cl[2], d: cl[3], A: ac[0], a: ac[1], z: ac[2], M: ar[0], m: ar[1], n: ar[2], T: tu[0], t: tu[1], u: tu[2], P: pa[0], p: pa[1], q: pa[2], B: bo[0], b: bo[2], G: gl[0], g: gl[2], R: cr[0], r: cr[2], L: "#704028", Y: "#f8d850" };
}
function gbaFrame(L, K, dir, p, flash) {
  const c = document.createElement("canvas"); c.width = c.height = CW; const x = c.getContext("2d"), X0 = 12, Y0 = 19;
  const st = (rows, dx, dy, flip) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === "." || !K[ch]) return; x.fillStyle = K[ch]; x.fillRect(X0 + dx + (flip ? r.length - 1 - i : i), Y0 + dy + j, 1, 1); }));
  const px = (a, b, col, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(X0 + a, Y0 + b, w, h); };
  const hd = L.head === 'bare' && (L.hair === CHAR_OPTS.hair[1] || L.hair === CHAR_OPTS.hair[4] || L.hair === CHAR_OPTS.hair[0]) ? 'spiky' : L.head;
  const by = p.by || 0, bx = p.bx || 0;
  const spear = () => {
    if (!L.weapon || !p.sp) return; const [x0, y0, x1, y1] = p.sp, vert = x0 === x1, dr = Math.sign(vert ? y1 - y0 : x1 - x0), n = Math.abs(vert ? y1 - y0 : x1 - x0);
    const q = (a, s, col) => vert ? px(x0 + s, y0 + dr * a, col) : px(x0 + dr * a, y0 + s, col);
    for (let a = 0; a <= n - 6; a++) { q(a, -1, K.o); q(a, 1, K.o); q(a, 0, a % 5 === 4 ? "#985828" : "#d89048"); }
    for (const [a, w] of [[6, 2], [5, 2], [4, 2], [3, 2], [2, 1], [1, 1], [0, 0]]) for (let s = -w - 1; s <= w + 1; s++) q(n - a, s, Math.abs(s) > w ? K.o : a === 6 ? "#f8c838" : s < 0 ? "#ffffff" : s === 0 ? "#d8e8f8" : "#88a0c8"); q(n + 1, 0, K.o);
  };
  const leg = (l, at, flip, up, dn) => st(l[1] < 0 ? up : dn, at + l[0], 21 + Math.max(l[1], -1), flip);
  if (dir === "side") {
    const arm = L.pauldron ? BD.armM : BD.arm, [l1, l2] = p.legs;
    st(BD.arm, 11 + (p.fa || 0), 16 + by); if (L.cloak) st(BD.cloakSide, bx + (p.cl || 0), 16 + by);
    leg(l1, 8, false, BD.legSUp, BD.legS); if (by < 0) px(8 + bx, 21, K.p, 7, 1); st(BD.side, bx, 15 + by); leg(l2, 8, false, BD.legSUp, BD.legS);
    if (!p.front) spear(); st(HD[hd].side, bx + (p.hx || 0), by + (p.hy || 0)); if (L.beard) { px(13 + bx, 13 + by, K.h, 6, 1); px(13 + bx, 14 + by, K.i, 5, 1); }
    if (p.front) spear(); st(arm, 8 + bx + (p.na || 0), 16 + by + (p.nay || 0));
  } else {
    const back = dir === "back", arm = L.pauldron ? BD.armM : BD.arm, [l1, l2] = p.legs;
    if (!back && L.cloak) st(BD.cloakFront, 0, 15 + by); if (back) spear();
    leg(l1, 6, false, BD.legUp, BD.leg); leg(l2, 12, true, BD.legUp, BD.leg);
    if (by < 0) px(7 + bx, 21, K.p, 10, 1); st(BD[dir], bx, 15 + by);
    st(arm, 2 + bx, 16 + by + (p.la || 0)); st(arm, 17 + bx, 16 + by + (p.ra || 0), true);
    if (back && L.cloak) st(BD.cloakBack, bx, 15 + by);
    st(HD[hd][dir], bx + (p.hx || 0), by + (p.hy || 0));
    if (L.beard && !back) { px(6 + bx, 13 + by, K.h, 12, 1); px(7 + bx, 14 + by, K.i, 10, 1); px(9 + bx, 15 + by, K.i, 6, 1); px(10 + bx, 13 + by, K.s, 4, 1); }
    if (L.accent && L.head !== "helm") { px(7 + bx, 15 + by, K.A, 10, 1); px(6 + bx, 15 + by, K.o); px(17 + bx, 15 + by, K.o); px(7 + bx, 16 + by, K.a, 10, 1); px(back ? 10 + bx : 13 + bx, 17 + by, K.a, 3, 3); px(back ? 12 + bx : 15 + bx, 17 + by, K.z, 1, 4); }
    if (!back) { spear(); if (L.weapon && p.sp) { const y = 18 + by + (p.la || 0); px(p.sp[0] - 1, y - 1, K.o, 4, 4); px(p.sp[0], y, K.G, 2, 2); } }
  }
  for (const [a, b, w, h] of p.sw || []) px(a, b, "#ffffff", w, h);
  if (flash) { x.globalCompositeOperation = "source-atop"; x.fillStyle = "rgba(255,255,255,.75)"; x.fillRect(0, 0, CW, CW); }
  return c;
}
const GPOSE = (() => {
  const S0 = [[0, 0], [0, 0]], up = [2, 24, 2, 1], F = o => ({ legs: S0, sp: up, ...o });
  const walk = [F({ legs: [[0, 0], [0, -1]], la: 1, ra: -1 }), F({ by: -1 }), F({ legs: [[0, -1], [0, 0]], la: -1, ra: 1 }), F({ by: -1 })];
  const run = [0, 1, 2, 3, 4, 5].map(i => F(i % 3 === 2 ? { by: -1 } : { legs: i < 3 ? [[0, 0], [0, -1]] : [[0, -1], [0, 0]], la: i < 3 ? 1 : -2, ra: i < 3 ? -2 : 1, by: i % 3 === 1 ? -1 : 0 }));
  const front = { idle: [F({}), F({ hy: 1 })], walk, run,
    attack: [F({ sp: [3, 7, 3, 23], by: -1 }), F({ sp: [3, 13, 3, 27], by: 1, hy: 1, sw: [[0, 19, 1, 6], [6, 20, 1, 5]] }), F({ sp: [3, 9, 3, 25] })], hurt: [F({ by: -1, la: -2, ra: -2 })] };
  const bs = [21, 24, 21, 1], B = o => ({ ...o, sp: o.sp && o.sp !== up ? o.sp : bs });
  const back = { idle: front.idle.map(B), walk: walk.map(B), run: run.map(B), attack: [B({ legs: S0, sp: [20, 21, 20, 1], ra: -1 }), B({ legs: S0, sp: [20, 13, 20, -9], ra: -4, by: -1, sw: [[17, -8, 1, 5], [23, -7, 1, 4]] }), B({ legs: S0, sp: [20, 17, 20, -4], ra: -2 })], hurt: front.hurt.map(B) };
  const sp = [20, 24, 20, 1], D = o => ({ legs: [[-1, 0], [1, 0]], sp, ...o });
  const side = { idle: [D({}), D({ hy: 1 })],
    walk: [D({ legs: [[-3, 0], [3, 0]], na: 2, fa: -4 }), D({ legs: [[0, -1], [0, 0]], by: -1 }), D({ legs: [[3, 0], [-3, 0]], na: -2, fa: 2 }), D({ legs: [[0, 0], [0, -1]], by: -1 })],
    run: [D({ legs: [[-5, -1], [4, 0]], na: 4, fa: -5, bx: 1, cl: -2 }), D({ legs: [[-3, -1], [1, 0]], na: 1, fa: -2, bx: 1, by: -1, cl: -2 }), D({ legs: [[0, -1], [0, 0]], bx: 1, by: -1, cl: -1 }),
          D({ legs: [[4, 0], [-5, -1]], na: -3, fa: 3, bx: 1, cl: -2 }), D({ legs: [[1, 0], [-3, -1]], na: -1, fa: 2, bx: 1, by: -1, cl: -2 }), D({ legs: [[0, 0], [0, -1]], bx: 1, by: -1, cl: -1 })],
    attack: [D({ sp: [-4, 18, 19, 18], front: 1, na: -2, bx: -1 }), D({ legs: [[-4, 0], [3, 0]], sp: [7, 18, 33, 18], front: 1, na: 4, bx: 2, cl: -2, sw: [[24, 15, 6, 1], [25, 22, 5, 1]] }), D({ sp: [1, 18, 25, 18], front: 1, na: 1, bx: 1 })], hurt: [D({ bx: -2, hx: -1, by: -1, na: -2 })] };
  return { down: ["front", front], up: ["back", back], right: ["side", side] };
})();
buildChar = function (o) {
  const L = resolveLook(o), K = gbaLookColors(L), out = {};
  for (const [dir, [view, anims]] of Object.entries(GPOSE)) { out[dir] = {}; for (const [a, list] of Object.entries(anims)) { out[dir][a] = []; for (const p of list) { out[dir][a].push(gbaFrame(L, K, view, p)); if (a === "hurt") out[dir][a].push(gbaFrame(L, K, view, p, true)); } } }
  out.left = {}; for (const [a, list] of Object.entries(out.right)) out.left[a] = list.map(c => { const m = document.createElement("canvas"); m.width = m.height = CW; const x = m.getContext("2d"); x.translate(CW, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); return m; });
  return out;
};
