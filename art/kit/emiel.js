// エミエルの絵の部品（ホームページの絵はみんなここから描く。タッチをそろえるため）
import * as K from './kit.js';
export const { P, F, O, part, line, fill, ellipse, smooth, curve, tube, xf, dab, person, block, CAM, dense } = K;

// 指示書の色（2026-12-22）
Object.assign(P, { ink: '#4a3228', red: '#df5f4e', orange: '#ee8f3c', yellow: '#eebb2f', green: '#68b25e', sky: '#5a9fd6',
  violet: '#9a72c4', pink: '#f3a3b3', teal: '#5a9fd6' });
export const PAPER = [0xfb / 255, 0xf4 / 255, 0xe4 / 255];
export const WHITE = '#fffaf0', PEACH = '#f8d3b4', WIN = '#cfe3f5', BROWN = '#a8734a', LEAF = '#5da553', SKIN = '#f6d2b0';
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const at = (x, y, s = 1, r = 0) => pts => xf(pts, { x, y, s, r });

// ---- 空と地面 ----
export function rainbow(BG, cx, cy, r) {
  [P.red, P.orange, P.yellow, P.green, P.sky, P.violet].forEach((c, i) => {
    const rr = r - i * 30, pts = [];
    for (let k = 0; k <= 60; k++) { const a = Math.PI + Math.PI * k / 60; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .92]); }
    line(BG, pts, { col: c, w: 32, p: .62, seed: 40 + i, wob: 1.4, boil: 0, streak: 3, taper: .04 });
  });
}
export function sun(C, x, y, r) {
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + .2; line(C.l, [[x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3], [x + Math.cos(a) * r * 1.75, y + Math.sin(a) * r * 1.75]], { col: P.orange, w: 10, p: .9, seed: 60 + i }); }
  part(C, ellipse(x, y, r, r, 40), F(P.yellow, 70, { p: .8 }), O(71, { col: P.orange, w: 8 }));
  face(C, x, y + 4, r * .5, 72);
}
export function cloud(C, x, y, s, seed) {
  const pts = smooth([[-104, 26], [-118, -4], [-92, -30], [-62, -30], [-46, -62], [-8, -76], [26, -62], [44, -40], [76, -48], [106, -26], [116, 4], [100, 28], [0, 34]], 5);
  part(C, at(x, y, s)(pts), F(WHITE, seed, { p: .95 }), O(seed + 1, { col: P.sky, w: 7 }));
}
// にこにこ顔（目・口・ほっぺ）。r は顔の大きさ
export function face(C, x, y, r, seed, o = {}) {
  const ex = r * .42, ey = -r * .12;
  for (const k of [-1, 1]) {
    part(C, ellipse(x + k * ex, y + ey, r * .1, r * .13, 14), { col: P.ink, p: 1, gap: 2.6, w: 4, over: .3, seed: seed + k, ang: 1.3 }, O(seed + 2 + k, { w: Math.max(3, r * .05) }), { occ: false });
    dab(C.f, x + k * ex * 1.55, y + r * .22, r * .17, { col: P.pink, p: .85, seed: seed + 5 + k, sq: .75 });
  }
  line(C.l, curve([[x - r * .26, y + r * .12], [x, y + r * .36], [x + r * .26, y + r * .12]]), O(seed + 8, { w: Math.max(3.5, r * .07) }));
}

// ---- 園舎（ロゴと同じ形：横に長い赤い屋根、まん中に時計の塔、白い壁のにこにこ顔、水色の窓） ----
export function school(C, x, y, s = 1) {
  const T = at(x, y, s);
  // 壁と屋根
  part(C, T(dense(rect(-250, 0, 500, 230), 8)), F(WHITE, 110, { p: .95, gap: 12 }), O(111));
  part(C, T(dense([[-300, 14], [-236, -70], [236, -70], [300, 14]], 8)), F(P.red, 112, { p: .9 }), O(113));
  // 時計の塔（ロゴと同じく、屋根の上から壁の近くまで下りてくる）
  part(C, T(smooth([[-46, -150], [46, -150], [46, -40], [30, -6], [0, 4], [-30, -6], [-46, -40]], 4)), F(PEACH, 101, { p: .9 }), O(102));
  part(C, T([[-64, -146], [0, -244], [64, -146], [54, -136], [-54, -136]]), F(P.red, 103, { p: .9 }), O(104));
  part(C, T(ellipse(0, -66, 30, 30, 36)), F(WHITE, 105, { p: 1 }), O(106, { w: 6 }));
  line(C.l, T([[0, -66], [0, -86]]), O(107, { w: 5 })); line(C.l, T([[0, -66], [14, -66]]), O(108, { w: 5 }));
  for (const wx of [-200, -128, 128, 200]) part(C, T(smooth([[-28, 0], [28, 0], [30, 50], [-30, 50]].map(([a, b]) => [a + wx, b + 56]), 3)), F(WIN, 120 + wx, { p: .95 }), O(121 + wx, { w: 6 }));
  face(C, x, y + 92 * s, 74 * s, 130);
  // 入口
  part(C, T(smooth([[-34, 230], [-34, 178], [0, 160], [34, 178], [34, 230]], 4)), F(P.orange, 140, { p: .85 }), O(141, { w: 7 }));
}

// ---- 送迎バス（顔つき） ----
export function bus(C, x, y, s) {
  const T = at(x, y, s);
  part(C, T(smooth([[-150, 50], [-152, -70], [-120, -96], [120, -96], [148, -64], [156, 0], [156, 50]], 5)), F(P.yellow, 200, { p: .85 }), O(201));
  for (const k of [-100, -40, 20]) part(C, T(dense(rect(k - 22, -78, 46, 44), 4)), F(WIN, 202 + k, { p: .95 }), O(203 + k, { w: 6 }));
  part(C, T(smooth([[80, -78], [130, -78], [148, -40], [80, -34]], 3)), F(WIN, 210, { p: .95 }), O(211, { w: 6 }));
  line(C.l, T([[-150, 4], [70, 4]]), { col: P.orange, w: 14, p: .9, seed: 212 });
  face(C, ...T([[116, 28]])[0], 44 * s, 214);
  for (const k of [-92, 92]) { part(C, T(ellipse(k, 56, 30, 30, 24)), F(P.ink, 216 + k, { p: .9 }), O(217 + k)); part(C, T(ellipse(k, 56, 12, 12, 16)), F(WHITE, 218 + k, { p: 1 }), O(219 + k, { w: 4 })); }
}

// ---- 木と花 ----
export function tree(C, x, y, s, seed) {
  const T = at(x, y, s);
  part(C, T(dense(rect(-16, -40, 32, 130), 4)), F(BROWN, seed, { p: .85 }), O(seed + 1));
  part(C, T(smooth([[-86, -30], [-100, -100], [-60, -160], [0, -186], [62, -162], [100, -102], [88, -32], [40, -6], [-40, -6]], 6)), F(LEAF, seed + 2, { p: .7, cross: true }), O(seed + 3));
  for (const [a, b] of [[-36, -96], [30, -128], [44, -60]]) dab(C.f, ...T([[a, b]])[0], 10 * s, { col: P.red, p: .9, seed: seed + a });
}
export function flower(C, x, y, s, col, seed) {
  line(C.l, [[x, y], [x + 2, y + 46 * s]], { col: LEAF, w: 7, p: .9, seed });
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4 - Math.PI / 2; part(C, ellipse(x + Math.cos(a) * 15 * s, y + Math.sin(a) * 15 * s, 11 * s, 11 * s, 18), F(col, seed + i, { p: .85, gap: 6, w: 8 }), O(seed + 10 + i, { w: 5, col: P.ink })); }
  part(C, ellipse(x, y, 9 * s, 9 * s, 16), F(P.yellow, seed + 20, { p: .95, gap: 5, w: 7 }), O(seed + 21, { w: 4 }));
}

// ---- 動物 ----
export function bear(C, x, y, s) {
  const T = at(x, y, s), c = '#b07a52';
  part(C, T(smooth([[-56, 40], [-60, 120], [0, 140], [60, 120], [56, 40], [0, 26]], 5)), F(c, 300), O(301));
  for (const k of [-1, 1]) part(C, T(ellipse(k * 52, -48, 24, 24, 20)), F(c, 302 + k), O(303 + k));
  part(C, T(ellipse(0, 0, 70, 62, 40)), F(c, 306, { p: .8 }), O(307));
  part(C, T(ellipse(0, 22, 28, 20, 24)), F('#f1d7b8', 308, { p: .95 }), O(309, { w: 5 }));
  face(C, x, y + 4 * s, 56 * s, 310);
}
export function rabbit(C, x, y, s) {
  const T = at(x, y, s);
  for (const k of [-1, 1]) { part(C, T(ellipse(k * 24, -96, 18, 54, 24, 0, Math.PI * 2, k * .12)), F(WHITE, 320 + k, { p: 1 }), O(321 + k)); dab(C.f, ...T([[k * 24, -96]])[0], 9 * s, { col: P.pink, p: .9, seed: 323 + k, sq: 2.4 }); }
  part(C, T(smooth([[-50, 40], [-54, 120], [0, 136], [54, 120], [50, 40], [0, 28]], 5)), F(WHITE, 326, { p: 1 }), O(327));
  part(C, T(ellipse(0, 0, 60, 54, 40)), F(WHITE, 328, { p: 1 }), O(329));
  face(C, x, y + 2 * s, 50 * s, 330);
}
export function turtle(C, x, y, s) {
  const T = at(x, y, s);
  for (const k of [-60, 40]) part(C, T(ellipse(k, 26, 18, 16, 16)), F('#c9e59a', 340 + k), O(341 + k, { w: 6 }));
  part(C, T([...ellipse(0, 10, 96, 66, 40, Math.PI, Math.PI * 2), [96, 16], [-96, 16]]), F(P.orange, 346, { p: .8 }), O(347));
  for (const [a, b] of [[-46, -18], [0, -34], [46, -18]]) part(C, T(ellipse(a, b, 18, 14, 16)), F(P.yellow, 348 + a, { p: .9, gap: 6 }), O(349 + a, { w: 5 }));
  part(C, T(ellipse(126, -10, 36, 32, 24)), F('#c9e59a', 344, { p: .9 }), O(345));
  face(C, ...T([[128, -10]])[0], 30 * s, 352);
}
export function chick(C, x, y, s) {
  const T = at(x, y, s);
  part(C, T(smooth([[-46, 10], [-40, -40], [0, -58], [40, -40], [48, 10], [30, 44], [-30, 44]], 5)), F(P.yellow, 360, { p: .9 }), O(361));
  part(C, T([[0, -4], [18, 4], [0, 12]]), F(P.orange, 362, { p: 1, gap: 4 }), O(363, { w: 4 }));
  for (const k of [-1, 1]) part(C, T(ellipse(k * 16, -14, 5, 7, 12)), { col: P.ink, p: 1, gap: 2.4, w: 4, seed: 364 + k }, O(365 + k, { w: 3 }), { occ: false });
  for (const k of [-1, 1]) dab(C.f, ...T([[k * 30, 6]])[0], 8 * s, { col: P.pink, p: .85, seed: 367 + k, sq: .75 });
  for (const k of [-14, 14]) line(C.l, T([[k, 44], [k, 62], [k + 10, 62]]), { col: P.orange, w: 6, p: 1, seed: 369 + k });
}

// ---- 積み木 ----
export function blocks(C, x, y) {
  block(C, x - 60, y, 70, 60, P.sky, 400);
  block(C, x + 14, y, 70, 60, P.red, 402);
  block(C, x - 24, y - 60, 70, 60, P.yellow, 404);
  part(C, [[x - 60, y - 90], [x - 24 + 0, y - 140], [x + 12, y - 90]], F(P.green, 406, { p: .85 }), O(407));
  block(C, x + 100, y + 6, 54, 48, P.violet, 408, .08);
}


// ---- アイコン（6つの理由・1日の流れ・飾り）。どれも (x, y) がまん中、s=1 でおよそ 260 の大きさ ----
export function clock(C, x, y, s = 1) {
  const T = at(x, y, s);
  for (const k of [-1, 1]) part(C, T(ellipse(k * 78, -96, 36, 30, 24, 0, Math.PI * 2, k * .5)), F(P.orange, 700 + k, { p: .9 }), O(702 + k));
  for (const k of [-1, 1]) line(C.l, T([[k * 70, 104], [k * 96, 132]]), O(704 + k, { w: 10 }));
  part(C, T(ellipse(0, 0, 124, 124, 48)), F(P.red, 706, { p: .85 }), O(707));
  part(C, T(ellipse(0, 0, 96, 96, 44)), F(WHITE, 708, { p: 1 }), O(709, { w: 6 }));
  for (let i = 0; i < 12; i += 3) { const a = i * Math.PI / 6; dab(C.f, ...T([[Math.sin(a) * 76, -Math.cos(a) * 76]])[0], 7 * s, { col: P.ink, p: 1, seed: 710 + i }); }
  line(C.l, T([[0, -10], [0, -60]]), O(720, { w: 9 })); line(C.l, T([[0, -10], [40, -10]]), O(721, { w: 9 }));
  face(C, x, y + 36 * s, 44 * s, 722);
}
export function speech(C, x, y, s = 1) {
  const T = at(x, y, s);
  part(C, T([...smooth([[-130, -10], [-110, -88], [0, -110], [110, -88], [130, -10], [100, 56], [10, 70], [-40, 70]], 6, false), [-70, 120], [-60, 66], [-100, 50]]), F(WHITE, 730, { p: 1 }), O(731, { col: P.sky, w: 9 }));
  for (const k of [-1, 0, 1]) part(C, T(ellipse(k * 52, -14, 16, 16, 18)), F([P.red, P.yellow, P.green][k + 1], 732 + k, { p: 1, gap: 6, w: 9 }), O(735 + k, { w: 5 }));
}
export function onigiri(C, x, y, s = 1) {
  const T = at(x, y, s);
  part(C, T(smooth([[0, -124], [40, -96], [122, 50], [110, 96], [0, 106], [-110, 96], [-122, 50], [-40, -96]], 6)), F(WHITE, 740, { p: 1 }), O(741));
  part(C, T(smooth([[-50, 40], [50, 40], [54, 108], [-54, 108]], 3)), F('#3d5a3f', 742, { p: .95 }), O(743, { w: 6 }));
  face(C, x, y - 10 * s, 50 * s, 744);
}
export function home(C, x, y, s = 1) {
  const T = at(x, y, s);
  part(C, T(dense(rect(-100, -30, 200, 150), 5)), F(P.yellow, 750, { p: .8 }), O(751));
  part(C, T([[-138, -10], [0, -130], [138, -10], [120, 6], [-120, 6]]), F(P.red, 752, { p: .9 }), O(753));
  part(C, T(dense(rect(42, -126, 34, 60), 3)), F(BROWN, 754, { p: .9 }), O(755, { w: 6 }));
  part(C, T(smooth([[-30, 120], [-30, 54], [0, 40], [30, 54], [30, 120]], 3)), F(P.orange, 756, { p: .9 }), O(757, { w: 7 }));
  for (const k of [-1, 1]) part(C, T(dense(rect(k * 66 - 22, 10, 44, 40), 3)), F(WIN, 758 + k, { p: 1 }), O(759 + k, { w: 6 }));
}
export function calendar(C, x, y, s = 1) {
  const T = at(x, y, s);
  part(C, T(dense(rect(-120, -100, 240, 210), 6)), F(WHITE, 760, { p: 1 }), O(761));
  part(C, T(dense(rect(-120, -100, 240, 56), 6)), F(P.red, 762, { p: .9 }), O(763));
  for (const k of [-1, 1]) line(C.l, T([[k * 64, -126], [k * 64, -80]]), O(764 + k, { w: 12 }));
  const cs = [P.sky, P.yellow, P.green, P.pink, P.orange, P.sky, P.violet, P.yellow, P.green, P.pink, P.sky, P.red];
  cs.forEach((c, i) => { const cx = -78 + (i % 4) * 52, cy = -10 + Math.floor(i / 4) * 44; part(C, T(dense(rect(cx - 15, cy - 13, 30, 26), 2)), F(c, 770 + i, { p: .9, gap: 6, w: 9 }), O(790 + i, { w: 4 })); });
}
export function notes(C, x, y, s = 1) {
  const T = at(x, y, s);
  for (const [hx, hy, c, sd] of [[-70, 70, P.violet, 800], [60, 40, P.sky, 806]]) {
    part(C, T(ellipse(hx, hy, 40, 30, 28, 0, Math.PI * 2, -.4)), F(c, sd, { p: .95 }), O(sd + 1));
    line(C.l, T([[hx + 34, hy - 10], [hx + 34, hy - 150]]), O(sd + 2, { w: 9 }));
  }
  part(C, T([[-36, -80], [94, -110], [94, -80], [-36, -50]]), F(P.ink, 812, { p: 1, gap: 5 }), O(813, { w: 6 }));
}
export function star(C, x, y, s = 1, col = P.yellow, seed = 820, withFace = true) {
  const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 56 : 124; pts.push([Math.cos(a) * r, Math.sin(a) * r + 10]); }
  part(C, at(x, y, s)(smooth(pts, 3)), F(col, seed, { p: .9 }), O(seed + 1, { col: P.orange }));
  if (withFace) face(C, x, y + 20 * s, 40 * s, seed + 2);
}
export function ball(C, x, y, s = 1) {
  const T = at(x, y, s), R = 118;
  const mid = k => smooth([[0, -R], [k * 44, 0], [0, R]], 6, false);
  part(C, T(ellipse(0, 0, R, R, 48)), F(WHITE, 830, { p: 1 }), O(831));
  fill(C.f, T([...ellipse(0, 0, R, R, 30, -Math.PI / 2, Math.PI / 2), ...mid(1).reverse()]), F(P.red, 832, { p: .9 }));
  fill(C.f, T([...ellipse(0, 0, R, R, 30, Math.PI / 2, Math.PI * 1.5), ...mid(-1)]), F(P.sky, 834, { p: .9 }));
  line(C.l, T(mid(1)), O(836, { w: 6 })); line(C.l, T(mid(-1)), O(837, { w: 6 }));
}
export function moon(C, x, y, s = 1) {
  const T = at(x, y, s), Ro = 120, ic = [62, -24], Ri = 100, th = Math.atan2(ic[1], ic[0]), N = 90;
  const out = [], inn = [];
  for (let k = 0; k <= N; k++) { const a = th + k / N * Math.PI * 2, p = [Math.cos(a) * Ro, Math.sin(a) * Ro]; if (Math.hypot(p[0] - ic[0], p[1] - ic[1]) > Ri) out.push(p); }
  for (let k = 0; k <= N; k++) { const a = th + k / N * Math.PI * 2, p = [ic[0] + Math.cos(a) * Ri, ic[1] + Math.sin(a) * Ri]; if (Math.hypot(p[0], p[1]) < Ro) inn.push(p); }
  part(C, T([...out, ...inn.reverse()]), F(P.yellow, 840, { p: .9 }), O(841, { col: P.orange }));
  line(C.l, T(curve([[-104, -26], [-88, -16], [-72, -26]])), O(842, { w: 6 }));
  line(C.l, T(curve([[-96, 34], [-82, 46], [-66, 38]])), O(843, { w: 6 }));
  dab(C.f, ...T([[-70, 6]])[0], 13 * s, { col: P.pink, p: .85, seed: 845, sq: .75 });
  star(C, x + 96 * s, y - 70 * s, .26 * s, P.yellow, 846, false); star(C, x + 118 * s, y + 56 * s, .2 * s, P.yellow, 850, false);
}
export function cookie(C, x, y, s = 1) {
  const T = at(x, y, s);
  part(C, T(smooth(ellipse(0, 0, 116, 110, 14).map(([a, b], i) => [a * (1 + (i % 3 ? 0 : .04)), b]), 4)), F('#d9a25b', 860, { p: .85 }), O(861, { col: '#8a5a32' }));
  [[-50, -40], [30, -60], [56, 10], [-10, 20], [-56, 40], [20, 64], [70, 60]].forEach(([a, b], i) => dab(C.f, ...T([[a, b]])[0], 13 * s, { col: '#6b4128', p: 1, seed: 862 + i }));
}
export function book(C, x, y, s = 1) {
  const T = at(x, y, s);
  part(C, T(smooth([[-140, -60], [-70, -86], [0, -64], [70, -86], [140, -60], [140, 96], [70, 74], [0, 96], [-70, 74], [-140, 96]], 3)), F(P.green, 870, { p: .9 }), O(871));
  for (const k of [-1, 1]) part(C, T(smooth([[0, -56], [k * 60, -76], [k * 126, -56], [k * 126, 78], [k * 60, 60], [0, 80]], 3)), F(WHITE, 872 + k, { p: 1 }), O(874 + k, { w: 6 }));
  for (const k of [-1, 1]) for (let r = 0; r < 4; r++) line(C.l, T([[k * 22, -30 + r * 26], [k * 104, -42 + r * 26]]), { col: [P.sky, P.pink][(k + 1) / 2], w: 7, p: .9, seed: 880 + r + k * 10 });
}
export function balloons(C, x, y, s = 1) {
  const T = at(x, y, s);
  [[-70, -60, P.red], [0, -110, P.yellow], [70, -50, P.sky]].forEach(([bx, by, c], i) => {
    line(C.l, T(curve([[bx, by + 70], [bx * .5 + 8, by + 140], [0, 130]])), O(900 + i, { w: 4 }));
    part(C, T(ellipse(bx, by, 52, 64, 32)), F(c, 904 + i, { p: .9 }), O(908 + i));
    part(C, T([[bx - 9, by + 70], [bx + 9, by + 70], [bx, by + 60]]), F(c, 912 + i, { p: 1, gap: 4 }), O(916 + i, { w: 4 }));
  });
}
export function butterfly(C, x, y, s = 1, c1 = P.pink, c2 = P.violet) {
  const T = at(x, y, s);
  for (const k of [-1, 1]) {
    part(C, T(ellipse(k * 56, -30, 56, 46, 28, 0, Math.PI * 2, k * .5)), F(c1, 920 + k, { p: .9 }), O(922 + k));
    part(C, T(ellipse(k * 44, 44, 38, 32, 24, 0, Math.PI * 2, -k * .4)), F(c2, 924 + k, { p: .9 }), O(926 + k));
    dab(C.f, ...T([[k * 60, -30]])[0], 14 * s, { col: P.yellow, p: 1, seed: 928 + k });
    line(C.l, T(curve([[0, -50], [k * 14, -86], [k * 30, -100]])), O(930 + k, { w: 5 }));
  }
  part(C, T(ellipse(0, 0, 13, 62, 20)), F(P.ink, 932, { p: 1 }), O(933, { w: 5 }));
}

// ---- 機関車（顔つき）と客車 ----
export function engine(C, x, y, s = 1) {   // (x, y) は車輪の下の線。右向き
  const T = at(x, y, s);
  part(C, T(dense(rect(-150, -230, 130, 140), 4)), F(P.red, 940, { p: .85 }), O(941));
  part(C, T(dense(rect(-130, -210, 90, 70), 3)), F(WIN, 942, { p: 1 }), O(943, { w: 6 }));
  part(C, T(dense(rect(-170, -250, 170, 30), 3)), F(P.orange, 944, { p: .9 }), O(945, { w: 6 }));
  part(C, T(smooth([[-150, -90], [70, -150], [120, -150], [120, -40], [-150, -40]], 2)), F(P.sky, 946, { p: .85 }), O(947));
  part(C, T(dense(rect(20, -220, 44, 76), 3)), F(P.ink, 948, { p: .9 }), O(949, { w: 6 }));
  part(C, T(ellipse(130, -96, 60, 62, 36)), F(PEACH, 950, { p: .95 }), O(951));
  face(C, x + 132 * s, y - 92 * s, 50 * s, 952);
  for (const k of [-110, -10, 80]) { part(C, T(ellipse(k, -30, 34, 34, 26)), F(P.ink, 954 + k, { p: .9 }), O(955 + k)); part(C, T(ellipse(k, -30, 12, 12, 14)), F(P.yellow, 956 + k, { p: 1 }), O(957 + k, { w: 4 })); }
  cloud(C, x + 50 * s, y - 280 * s, .42 * s, 960); cloud(C, x + 10 * s, y - 350 * s, .32 * s, 962);
}
export function coach(C, x, y, s = 1, col = P.yellow, seed = 970) {   // (x, y) は車輪の下の線のまん中
  const T = at(x, y, s);
  part(C, T(dense(rect(-120, -200, 240, 150), 6)), F(col, seed, { p: .85 }), O(seed + 1));
  part(C, T(smooth([[-136, -196], [0, -228], [136, -196], [136, -188], [-136, -188]], 2)), F(P.red, seed + 2, { p: .85 }), O(seed + 3, { w: 6 }));
  for (const k of [-1, 1]) part(C, T(dense(rect(k * 56 - 38, -170, 76, 60), 3)), F(WIN, seed + 4 + k, { p: 1 }), O(seed + 6 + k, { w: 6 }));
  for (const k of [-70, 70]) { part(C, T(ellipse(k, -30, 30, 30, 24)), F(P.ink, seed + 10 + k, { p: .9 }), O(seed + 11 + k)); part(C, T(ellipse(k, -30, 11, 11, 14)), F(WHITE, seed + 12 + k, { p: 1 }), O(seed + 13 + k, { w: 4 })); }
}

// ---- にぎやかし（鳥・ハート・子どもの顔） ----
export function bird(C, x, y, s = 1, seed = 1700) {
  line(C.l, at(x, y, s)(curve([[-40, 0], [-20, -22], [0, 0], [20, -22], [40, 0]])), O(seed, { w: 7 }));
}
export function heart(C, x, y, s = 1, col = P.pink, seed = 1710) {
  const pts = []; for (let k = 0; k <= 40; k++) { const t = k / 40 * Math.PI * 2; pts.push([16 * Math.sin(t) ** 3 * 6, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 6]); }
  part(C, at(x, y, s)(pts), F(col, seed, { p: .9 }), O(seed + 1, { col: P.red }));
}
export function child(C, x, y, s = 1) {   // アイコン用：にこにこの子ども（胸から上）
  person(C, { seed: 5, x, y: y - 40 * s, s: s * .95, ex: 'joy', shirt: P.orange, stripe: P.yellow, hands: [[-80, 120], [80, 120]], bodyH: 100 });
}

// ---- 育つ花（0 たね・1 芽・2 つぼみ・3 にこにこの花）。(x, y) は土の上のまん中 ----
export function grow(C, x, y, k = 0, s = 1) {
  const T = at(x, y, s), sd = 1900 + k * 40;
  part(C, T(smooth([[-120, 10], [-90, -24], [0, -34], [90, -24], [120, 10], [100, 40], [-100, 40]], 5)), F('#a8734a', sd, { p: .85 }), O(sd + 1, { col: '#6b4128' }));
  if (k === 0) { part(C, T(ellipse(0, -44, 22, 16, 20, 0, Math.PI * 2, -.3)), F('#c98a4b', sd + 2, { p: .95 }), O(sd + 3)); line(C.l, T(curve([[-8, -48], [2, -44], [10, -50]])), O(sd + 4, { w: 4 })); return; }
  const h = [0, 90, 170, 230][k];
  line(C.l, T(curve([[0, -30], [6, -30 - h * .5], [0, -30 - h]])), { col: '#3f8a40', w: 12, p: .95, seed: sd + 5 });
  const leaf = (lx, ly, d, sz) => part(C, T(smooth([[lx, ly], [lx + d * 40 * sz, ly - 30 * sz], [lx + d * 80 * sz, ly - 6 * sz], [lx + d * 40 * sz, ly + 16 * sz]], 4)), F(LEAF, sd + 10 + d + ly, { p: .9 }), O(sd + 12 + d + ly, { w: 6 }));
  leaf(2, -30 - h * .45, -1, k === 1 ? .9 : 1.1); leaf(4, -30 - h * .6, 1, k === 1 ? .9 : 1.1);
  if (k === 2) part(C, T(smooth([[0, -30 - h - 6], [-24, -30 - h - 40], [0, -30 - h - 80], [24, -30 - h - 40]], 4)), F(P.pink, sd + 20, { p: .9 }), O(sd + 21));
  if (k === 3) {
    const cy = -30 - h - 50;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; part(C, T(ellipse(Math.cos(a) * 62, cy + Math.sin(a) * 62, 34, 34, 20)), F(i % 2 ? P.pink : P.red, sd + 22 + i, { p: .9 }), O(sd + 30 + i, { w: 6 })); }
    part(C, T(ellipse(0, cy, 52, 52, 32)), F(P.yellow, sd + 38, { p: .95 }), O(sd + 39));
    face(C, x, y + (cy + 6) * s, 36 * s, sd + 40);
  }
}
