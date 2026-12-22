// 施設について：先生と子どもがいっしょに絵本を読む絵（ことばのやりとり）。?w=900&h=560&cut=1
import { group, clearGroup } from '../kit/rig.js';
import * as E from '../kit/emiel.js';
const { P, F, O, part, smooth, person } = E;
export function frame(comp) {
  const W = E.CAM.x * 2, H = E.CAM.y * 2, G = [group(), group(), group()]; G.forEach(clearGroup);
  comp.paperCam(E.CAM.x, E.CAM.y, 1); comp.begin(E.PAPER);
  // 足もとの草と花
  part(G[0], smooth([[30, H - 96], [W * .3, H - 116], [W * .6, H - 104], [W - 30, H - 118], [W - 20, H - 8], [20, H - 8]], 5), F(P.green, 1800, { p: .6, gap: 14, w: 18, cross: true }), O(1801, { col: '#3f8a40', w: 7 }));
  // 先生（大人）と子ども
  person(G[1], { seed: 7, x: 290, y: 150, s: .95, legs: true, ex: 'smile', hair: 'bob', hc: '#5a3a2c', shirt: P.green, stripe: null, bodyH: 180, hands: [[96, 150], [150, 170]], look: [6, 0] });
  person(G[1], { seed: 3, x: 600, y: 250, s: .78, legs: true, ex: 'joy', shirt: P.sky, stripe: P.yellow, hands: [[-120, 110], [-60, 130]], look: [-6, 0] });
  E.book(G[2], 448, 300, .62);
  // ことばの吹き出しとハート・音符
  E.speech(G[2], 450, 90, .5);
  E.heart(G[2], 690, 110, .3, P.pink, 1810); E.heart(G[2], 760, 170, .2, P.red, 1813);
  E.notes(G[2], 150, 90, .32); E.star(G[2], 800, 330, .18, P.yellow, 1820, false); E.star(G[2], 80, 300, .15, P.orange, 1824, false);
  E.butterfly(G[2], 780, 60, .24, P.yellow, P.orange);
  [[110, P.red], [210, P.yellow], [760, P.pink], [840, P.violet], [520, P.orange]].forEach(([x, c], i) => E.flower(G[2], x, H - 90, .7, c, 1840 + i * 30));
  G.forEach(g => comp.group(g)); comp.finish({ vig: 0, emb: .45 });
}
