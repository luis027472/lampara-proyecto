// push transitions: on some cuts the old shot is dragged off and the new one pushes in (left/right/up/down)
const SLIDE_D = 0.42, SLIDE_DIRS = [[-1, 0], [0, -1], [1, 0], [0, 1]];
const SLIDES = S.map((s, i) => (i > 0 && i % 3 === 2 ? { tc: s[0], dir: SLIDE_DIRS[Math.floor(i / 3) % 4] } : null)).filter(Boolean);
const _baseRender = renderFrame; let _cA, _cB;
renderFrame = function (t, canvas, sub) {
  const sl = SLIDES.find((x) => t >= x.tc && t < x.tc + SLIDE_D);
  if (!sl) return _baseRender(t, canvas, sub);
  const cv = canvas || document.getElementById('c');
  if (!_cA) { _cA = document.createElement('canvas'); _cA.width = W; _cA.height = H; _cB = document.createElement('canvas'); _cB.width = W; _cB.height = H; }
  _baseRender(sl.tc - 1 / FPS - 1e-4, _cA, sub); const id = _baseRender(t, _cB, sub);
  const u = EZ.io(clamp((t - sl.tc) / SLIDE_D)), [dx, dy] = sl.dir, g = cv.getContext('2d');
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(_cA, dx * u * W, dy * u * H); g.drawImage(_cB, -dx * (1 - u) * W, -dy * (1 - u) * H);
  g.fillStyle = 'rgba(0,0,0,0.35)'; const ex = dx * u * W + (dx > 0 ? 0 : dx < 0 ? W : 0), ey = dy * u * H + (dy > 0 ? 0 : dy < 0 ? H : 0);
  if (dx) g.fillRect(ex - 6, 0, 12, H); else g.fillRect(0, ey - 6, W, 12);
  g.restore(); ctx = g; return id;
};
window.renderFrame = renderFrame;

// colour grade: contrast, saturation, warm key, vignette
const _gradeBase = renderFrame; let _cG;
renderFrame = function (t, canvas, sub) { const id = _gradeBase(t, canvas, sub); const cv = canvas || document.getElementById('c'); const g = cv.getContext('2d');
  if (!_cG) { _cG = document.createElement('canvas'); _cG.width = W; _cG.height = H; } const gx = _cG.getContext('2d'); gx.setTransform(1, 0, 0, 1, 0, 0); gx.filter = 'none'; gx.clearRect(0, 0, W, H); gx.drawImage(cv, 0, 0);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'none'; g.drawImage(_cG, 0, 0); g.filter = 'none';
  const v = g.createRadialGradient(W / 2, H * 0.48, H * 0.32, W / 2, H * 0.5, H * 0.95); v.addColorStop(0, 'rgba(20,10,30,0)'); v.addColorStop(1, 'rgba(20,10,30,0.5)');  g.restore(); ctx = g; return id; };
window.renderFrame = renderFrame;
