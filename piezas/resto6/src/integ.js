// Integración de personajes 2D con la luz del 3D: sombra proyectada según el sol, sombreado lateral,
// tinte de atardecer y luz de borde. También vista de espaldas (st.back).
let _bufC = null, _shC2 = null, _inLit = false;
function _buf(c) { if (!c) { c = document.createElement('canvas'); c.width = W; c.height = H; } return c; }
// dirección de la sombra por plano: [inclinación, aplastado]; el sol viene de atrás a la derecha
const SUN = [[-1.1, 0.32], [-1.0, 0.3], [-0.9, 0.34], [-0.9, 0.34], [1.2, 0.3], [-0.8, 0.34], [-0.7, 0.36]];
function litDraw(i, x, y, s, C, st, t) {
  if (_inLit) return p2(x, y, s, C, st, t);
  _inLit = true; const main = ctx, T = main.getTransform();
  try {
    // 1) sombra proyectada en el piso
    _shC2 = _buf(_shC2); let c2 = _shC2.getContext('2d'); c2.setTransform(1, 0, 0, 1, 0, 0); c2.clearRect(0, 0, W, H); c2.setTransform(T); ctx = c2;
    const [sh, sq] = SUN[i] || [-1, 0.3];
    ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, sh, sq, 0, 0); ctx.translate(-x, -y); ctx.filter = 'brightness(0)'; p2(x, y, s, C, st, t); ctx.restore();
    ctx = main; main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.globalAlpha = 0.3; main.filter = 'blur(3px)'; main.drawImage(_shC2, 0, 0); main.restore();
    // 2) personaje en un búfer para sombrearlo
    _bufC = _buf(_bufC); const b = _bufC.getContext('2d'); b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, W, H); b.setTransform(T); ctx = b;
    p2(x, y, s, C, st, t);
    const h = H2D * s, top = y - h, left = sh < 0;
    b.save(); b.globalCompositeOperation = 'source-atop';
    // lado en sombra (contrario al sol) y lado iluminado cálido
    let g = b.createLinearGradient(x - h * 0.3, 0, x + h * 0.3, 0);
    g.addColorStop(left ? 1 : 0, 'rgba(70,40,110,0.30)'); g.addColorStop(0.5, 'rgba(70,40,110,0)'); g.addColorStop(left ? 0 : 1, 'rgba(255,190,110,0.22)');
    b.fillStyle = g; b.fillRect(x - h, top - 50, h * 2, h + 100);
    // pies más oscuros (oclusión con el suelo) y tinte dorado general
    g = b.createLinearGradient(0, y - h * 0.25, 0, y); g.addColorStop(0, 'rgba(60,30,40,0)'); g.addColorStop(1, 'rgba(60,30,40,0.28)'); b.fillStyle = g; b.fillRect(x - h, y - h * 0.3, h * 2, h * 0.32);
    b.fillStyle = 'rgba(255,165,70,0.13)'; b.fillRect(x - h, top - 50, h * 2, h + 100);
    b.restore();
    ctx = main; main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.drawImage(_bufC, 0, 0);
    // 3) luz de borde del lado del sol
    main.globalCompositeOperation = 'lighter'; main.globalAlpha = 0.18; main.filter = 'blur(2px)'; main.drawImage(_bufC, left ? 3 : -3, -2); main.restore();
  } finally { ctx = main; _inLit = false; }
}
// vista de espaldas: cabeza sin cara, cubierta por el pelo
p2Head = (function (orig) {
  return function (C, st, t) {
    if (!st.back) return orig(C, st, t);
    if (C.hairBack) C.hairBack(0, C);
    p2Ear(-HW * 0.93, 6, C.skin, -1); p2Ear(HW * 0.93, 6, C.skin, 1);
    p2Shaded(() => p2HeadPath(0, C.male), C.skin, p2Dark(C.skin, 0.88), 14, 12);
    if (!C.bald) { const col = C.hairC || '#2a1c18'; p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, -18, HW * 1.04, HH * 0.98, 0, Math.PI * 0.98, Math.PI * 2.02); ctx.quadraticCurveTo(HW * 0.7, 70, 0, 78); ctx.quadraticCurveTo(-HW * 0.7, 70, -HW * 1.02, -10); ctx.closePath(); }, col, p2Dark(col, 0.7), 8, 12); }
    if (C.hairFront) C.hairFront(0, C);
  };
})(p2Head);
// cielo y paisaje lejano en 2D (capas con paralaje) para los planos con fondo transparente
function sky2d(t, par = 0) {
  let g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#5a7fc0'); g.addColorStop(0.45, '#f0a868'); g.addColorStop(0.8, '#ffd59a'); g.addColorStop(1, '#ffe9c0');
  ctx.fillStyle = g; ctx.fillRect(-400, -300, 2720, 1700);
  // sol con halo
  const sx = SUNPOS ? SUNPOS[0] : 1500 - par * 40, sy = SUNPOS ? SUNPOS[1] : 560; g = ctx.createRadialGradient(sx, sy, 20, sx, sy, 520); g.addColorStop(0, 'rgba(255,245,200,1)'); g.addColorStop(0.12, 'rgba(255,220,140,0.9)'); g.addColorStop(1, 'rgba(255,190,110,0)');
  ctx.fillStyle = g; ctx.fillRect(-400, -300, 2720, 1700);
  // nubes que se mueven
  for (let k = 0; k < 6; k++) { const x = ((k * 420 + t * (14 + k * 3)) % 2800) - 400 - par * 60, y = 120 + (k % 3) * 70; ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = k % 2 ? '#ffd3b0' : '#ffc79a';
    for (const [dx, dy, r] of [[0, 0, 60], [60, -20, 70], [130, 0, 55], [70, 20, 60]]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
  // capas de dunas y ciudad lejana (cuanto más lejos, menos se mueven)
  const layer = (base, amp, col, sp, f) => { ctx.beginPath(); ctx.moveTo(-400, 1400); for (let x = -400; x <= 2320; x += 40) ctx.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin((x + par * sp) * f) * Math.cos((x + par * sp) * f * 0.37))); ctx.lineTo(2320, 1400); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  layer(560, 70, '#e7a77a', 30, 0.004);
  ctx.fillStyle = '#d99a72'; for (let k = 0; k < 14; k++) { const x = 200 + k * 120 - par * 50, w = 50 + (k * 37) % 60, h = 40 + (k * 53) % 90; ctx.fillRect(x, 560 - h, w, h + 40); if (k % 4 === 0) { ctx.beginPath(); ctx.arc(x + w / 2, 560 - h, w * 0.45, Math.PI, 0); ctx.fill(); } if (k % 5 === 2) ctx.fillRect(x + w / 2 - 6, 560 - h - 70, 12, 70); }
  layer(620, 60, '#e3a46c', 60, 0.006);
  layer(690, 50, '#eab47a', 100, 0.008);
  // pájaros
  ctx.strokeStyle = 'rgba(70,40,40,0.7)'; ctx.lineWidth = 3; for (let k = 0; k < 5; k++) { const x = ((t * 60 + k * 90) % 2400) - 200, y = 260 + Math.sin(t * 2 + k) * 10 + k * 18, w = 10 + Math.sin(t * 9 + k) * 5; ctx.beginPath(); ctx.moveTo(x - 12, y - w * 0.5); ctx.quadraticCurveTo(x - 5, y - 4, x, y); ctx.quadraticCurveTo(x + 5, y - 4, x + 12, y - w * 0.5); ctx.stroke(); }
}
// ---- agarrar objetos: dibuja el objeto en la posición real de las manos y vuelve a poner la mano encima ----
function hands() { return [P2_HANDS[-1].slice(), P2_HANDS[1].slice()]; }
function grip(C, draw, which = [-1, 1]) {
  const L = P2_HANDS[-1], R = P2_HANDS[1];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); draw(L, R);
  for (const s of which) { const h = P2_HANDS[s]; ctx.beginPath(); ctx.arc(h[0], h[1], 13 * h[2], 0, Math.PI * 2); ctx.fillStyle = C.skin; ctx.fill(); ctx.lineWidth = 4.5 * h[2]; ctx.strokeStyle = P2.ink; ctx.stroke(); }
  ctx.restore(); }
