// 育つ花を1枚ずつ：?scene=grow&k=0..3&w=300&h=420&cut=1
import { group, clearGroup } from '../kit/rig.js';
import * as E from '../kit/emiel.js';
const k = +(new URLSearchParams(location.search).get('k') || 0);
export function frame(comp) {
  const W = E.CAM.x * 2, H = E.CAM.y * 2, G = group(); clearGroup(G);
  comp.paperCam(E.CAM.x, E.CAM.y, 1); comp.begin(E.PAPER);
  E.grow(G, W / 2, H - 46, k, W / 300 * .84);
  comp.group(G); comp.finish({ vig: 0, emb: .45 });
}
