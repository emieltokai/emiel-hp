import { makeComp, W, H } from './kit/gl.js';
import { BOIL } from './kit/crayon.js';
const cv = document.getElementById('gl'); cv.width = W; cv.height = H;
const comp = makeComp(cv, W, H);
const M = await import('./' + (new URLSearchParams(location.search).get('scene') || 'hero') + '/film.js');
window.DUR = 1; window.EV = []; window.TEXTS = () => [];
window.render = t => { BOIL.step = Math.floor(t * 12 + 1e-6); M.frame(comp, t); };
window.READY = true;
