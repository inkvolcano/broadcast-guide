/* Unity Intercom Server is a program without a panel of its own. The model is its settings window, one for each page, with the parts lifted a little. */
function UnityWin(k, M) {
  const T = k.T, [W, H] = USIZE[M], s = 15.6 / W, D0 = uData(), g = new T.Group; k.scene.add(g); const F = k.face(g, 'left', 0, 0, 0), cv = document.createElement('canvas'), q = 2; cv.width = W * q; cv.height = H * q; const cx = cv.getContext('2d'); let done = '';
  const draw = S => { const D = S?.D || D0, sel = S?.t == M ? S.sel : '', j = JSON.stringify(D) + sel + (document.fonts?.check?.('16px Barlow') ? 1 : 0); if (j != done) { done = j; cx.setTransform(q, 0, 0, q, 0, 0); uDraw(cx, M, D, sel); } }, { zones } = uDraw(cx, M, D0), h = H * s;
  const pic = (x, y, w, hh) => k.screen(w * s, hh * s, Math.max(48, Math.round(w * q)), (c, a, b, S) => { draw(S); c.clearRect(0, 0, a, b); c.drawImage(cv, x * q, y * q, w * q, hh * q, 0, 0, a, b); });
  k.put(F, k.rbox(15.9, h + .3, .2, .1, k.mat('#15181a', { roughness: .6, metalness: 0 })), 0, 0, -.22); k.put(F, pic(0, 0, W, H), 0, 0, .002);
  for (const [id, [x, y, w, hh]] of Object.entries(zones)) { const p = new T.Group; p.add(k.box(w * s + .03, hh * s + .03, .06, k.mat('#59626a', { roughness: .7, metalness: 0 }))); k.put(p, pic(x, y, w, hh), 0, 0, .032); k.part(id, p, { zoom: Math.min(20, Math.max(5, w * s * 1.7, hh * s * 2.2)), press: 0 }); k.put(F, p, (x + w / 2) * s - 7.8, h / 2 - (y + hh / 2) * s, .035); }
  document.fonts?.ready.then(() => { k.screens?.forEach(r => r()); dispatchEvent(new Event('resize')); });
}
