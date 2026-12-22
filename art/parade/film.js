// 選ばれる理由の下：送迎バスと、手をふって歩く子どもたち・動物（ページで少しずつ動かす）。?w=1600&h=360&cut=1
import { group, clearGroup } from '../kit/rig.js';
import * as E from '../kit/emiel.js';
const { P, F, O, part, smooth, person } = E;
export function frame(comp) {
  const W = E.CAM.x * 2, H = E.CAM.y * 2, G = [group(), group()]; G.forEach(clearGroup);
  comp.paperCam(E.CAM.x, E.CAM.y, 1); comp.begin(E.PAPER);
  part(G[0], smooth([[20, H - 46], [W * .25, H - 62], [W * .5, H - 50], [W * .75, H - 64], [W - 20, H - 48], [W - 24, H - 8], [24, H - 8]], 5), F(P.green, 2000, { p: .6, gap: 14, w: 18, cross: true }), O(2001, { col: '#3f8a40', w: 7 }));
  E.bus(G[1], 230, H - 110, .9);
  person(G[1], { seed: 3, x: 560, y: H - 250, s: .62, legs: true, ex: 'joy', shirt: P.sky, stripe: P.yellow, hands: [[-90, 40], [80, 150]] });
  person(G[1], { seed: 7, x: 760, y: H - 250, s: .62, legs: true, ex: 'smile', hair: 'bob', hc: '#5a3a2c', shirt: P.pink, stripe: null, hands: [[-80, 150], [90, 40]] });
  person(G[1], { seed: 11, x: 950, y: H - 230, s: .55, legs: true, ex: 'joy', shirt: P.yellow, stripe: P.green, hands: [[-90, 50], [80, 150]] });
  E.bear(G[1], 1140, H - 150, .62); E.rabbit(G[1], 1290, H - 140, .55); E.chick(G[1], 1400, H - 80, .5);
  E.balloons(G[1], 760 + 56, H - 250 + 25 - 130 * .42, .42);
  E.notes(G[1], 450, 70, .3); E.heart(G[1], 1010, 50, .22); E.star(G[1], 1060, 70, .16, P.yellow, 2010, false);
  E.butterfly(G[1], 1500, 90, .24, P.yellow, P.orange);
  [[420, P.red], [660, P.yellow], [1050, P.pink], [1220, P.violet], [1500, P.orange], [100, P.pink]].forEach(([x, c], i) => E.flower(G[1], x, H - 70, .65, c, 2020 + i * 30));
  G.forEach(g => comp.group(g)); comp.finish({ vig: 0, emb: .45 });
}
