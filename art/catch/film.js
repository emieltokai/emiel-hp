// 両手を上げて、星をキャッチしようとする子ども（星は別の絵で、ページで動かす）。?w=360&h=460&cut=1
import { group, clearGroup } from '../kit/rig.js';
import * as E from '../kit/emiel.js';
const { P } = E;
export function frame(comp) {
  const W = E.CAM.x * 2, H = E.CAM.y * 2, G = group(); clearGroup(G);
  comp.paperCam(E.CAM.x, E.CAM.y, 1); comp.begin(E.PAPER);
  E.person(G, { seed: 13, x: W / 2, y: 150, s: .95, legs: true, ex: 'joy', hair: 'bob', hc: '#5a3a2c', shirt: P.yellow, stripe: P.orange, hands: [[-80, -40], [80, -40]] });
  comp.group(G); comp.finish({ vig: 0, emb: .45 });
}
