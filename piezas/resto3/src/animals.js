// ---- animales rediseñados: caricatura con volumen, patas con rodillas, pies en el piso (y=0) ----
function _leg(hx, hy, len, a1, a2, w, col, hoof) {
  const kx = hx + Math.sin(a1) * len * 0.5, ky = hy + Math.cos(a1) * len * 0.5;
  const fx = kx + Math.sin(a1 + a2) * len * 0.5, fy = ky + Math.cos(a1 + a2) * len * 0.5;
  p2Limb([[hx, hy], [kx, ky], [fx, fy]], w, col);
  ctx.beginPath(); ctx.roundRect(fx - w * 0.62, fy - w * 0.35, w * 1.24, w * 0.7, [w * 0.3, w * 0.3, 4, 4]); ctx.fillStyle = hoof; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke(); }
function _eye(x, y, r, t, seed = 0, look = 0.3) {
  const bl = (Math.sin(t * 1.3 + seed * 7) > 0.985) ? 0.1 : 1;
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, r * 0.85, r * bl, 0, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke();
  if (bl > 0.5) { ctx.clip(); ctx.beginPath(); ctx.arc(x + r * look, y + r * 0.1, r * 0.55, 0, Math.PI * 2); ctx.fillStyle = '#3a2418'; ctx.fill(); ctx.beginPath(); ctx.arc(x + r * look, y + r * 0.1, r * 0.3, 0, Math.PI * 2); ctx.fillStyle = '#120a08'; ctx.fill(); ctx.beginPath(); ctx.arc(x + r * (look + 0.18), y - r * 0.15, r * 0.16, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore(); }
// camello: o.run (galope), o.flip, o.scared, o.blanket
function camel(x, y, s, t, o = {}) {
  const run = o.run ?? o.hop ?? 0, ph = t * 11, bob = run ? Math.abs(Math.sin(ph)) * 22 : Math.sin(t * 1.6) * 2;
  const C = '#e0ad6a', D = '#bf8a4c', L = '#f3d4a2', HO = '#6a4a32';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ?? 1), s);
  // sombra de contacto
  ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#3a2418'; ctx.beginPath(); ctx.ellipse(0, 0, 150 - bob, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.translate(0, -bob);
  const sw = (k) => run ? Math.sin(ph + k) : 0;
  // patas de atrás (más oscuras)
  _leg(-75, -190, 175 + bob, 0.55 * sw(0), -0.8 * Math.max(0, sw(0)), 32, D, HO);
  _leg(70, -190, 180 + bob, 0.55 * sw(2.2), -0.8 * Math.max(0, sw(2.2)), 32, D, HO);
  // cola
  ctx.save(); ctx.translate(-138, -215); ctx.rotate(0.5 + (run ? Math.sin(ph * 2) * 0.4 : Math.sin(t * 2) * 0.15)); p2Limb([[0, 0], [-8, 45]], 9, D); ctx.beginPath(); ctx.ellipse(-9, 55, 9, 16, 0, 0, Math.PI * 2); ctx.fillStyle = HO; ctx.fill(); ctx.restore();
  // cuerpo con joroba (una sola silueta)
  p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-140, -200); ctx.bezierCurveTo(-150, -260, -110, -270, -80, -268); ctx.bezierCurveTo(-60, -350, 40, -355, 60, -275); ctx.bezierCurveTo(110, -270, 145, -250, 140, -205); ctx.bezierCurveTo(135, -150, 70, -138, 0, -140); ctx.bezierCurveTo(-80, -138, -135, -150, -140, -200); ctx.closePath(); }, C, D, 10, 10);
  // panza clara
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -160, 105, 22, 0, 0, Math.PI * 2); ctx.fillStyle = L; ctx.globalAlpha = 0.55; ctx.fill(); ctx.restore();
  // manta de colores
  if (o.blanket !== 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(-70, -262); ctx.quadraticCurveTo(-10, -280, 60, -265); ctx.lineTo(55, -200); ctx.quadraticCurveTo(-5, -190, -65, -205); ctx.closePath(); ctx.fillStyle = '#c0392b'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.clip();
    for (let k = -1; k < 2; k++) { ctx.fillStyle = k ? '#f1c40f' : '#2a7ab0'; ctx.fillRect(-80, -245 + k * 18, 150, 8); } ctx.restore();
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(-58 + k * 22, -198 + Math.abs(k - 2.5) * 1.5, 5, 0, Math.PI * 2); ctx.fillStyle = '#f1c40f'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = P2.ink; ctx.stroke(); } }
  // patas de adelante
  _leg(-90, -175, 170 + bob, -0.55 * sw(1.1), -0.9 * Math.max(0, sw(1.1)), 34, C, HO);
  _leg(85, -175, 170 + bob, -0.55 * sw(3.3), -0.9 * Math.max(0, sw(3.3)), 34, C, HO);
  // cuello y cabeza
  const nk = run ? Math.sin(ph) * 0.08 : Math.sin(t * 1.4) * 0.05;
  ctx.save(); ctx.translate(120, -235); ctx.rotate(nk);
  p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-10, 30); ctx.bezierCurveTo(40, 0, 30, -90, 70, -140); ctx.lineTo(110, -120); ctx.bezierCurveTo(75, -70, 80, 10, 25, 55); ctx.closePath(); }, C, D, 6, 6);
  ctx.translate(95, -150);
  // oreja
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(-18, -38, 10, 18, -0.5, 0, Math.PI * 2); }, D, p2Dark(D, 0.8), 3, 3);
  // cabeza: frente redonda y hocico grande
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, 0, 45, 38, 0.15, 0, Math.PI * 2); }, C, D, 5, 5);
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(48, 14, 38, 28, 0.1, 0, Math.PI * 2); }, L, p2Dark(L, 0.85), 4, 4);
  ctx.beginPath(); ctx.ellipse(70, 6, 5, 3, 0.4, 0, Math.PI * 2); ctx.fillStyle = P2.ink; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.beginPath(); if (o.scared || run) { ctx.ellipse(56, 28, 12, 9, 0, 0, Math.PI * 2); ctx.fillStyle = '#5a1f2a'; ctx.fill(); ctx.stroke(); } else { ctx.moveTo(38, 28); ctx.quadraticCurveTo(58, 38, 76, 26); ctx.stroke(); }
  _eye(8, -8, 15, t, x * 0.01, 0.35);
  ctx.lineWidth = 3.5; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-2 + k * 8, -22); ctx.lineTo(-6 + k * 9, -30); ctx.stroke(); }
  if (o.scared || run) { ctx.beginPath(); ctx.moveTo(-10, -32); ctx.lineTo(22, -26); ctx.lineWidth = 5; ctx.stroke(); }
  ctx.restore();
  // polvo al galopar
  if (run) { ctx.save(); ctx.translate(0, bob); ctx.fillStyle = 'rgba(232,210,170,0.7)'; for (let k = 0; k < 5; k++) { const u = (t * 2.5 + k / 5) % 1; ctx.globalAlpha = 0.6 * (1 - u); ctx.beginPath(); ctx.arc(-150 - u * 160, -10 - u * 40 - (k % 2) * 15, 18 + u * 30, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
  ctx.restore(); }
// cabra: blanca con manchas, cuernos, barbita, ojos grandes
function goat(x, y, s, t, o = {}) {
  const W = '#f7f3ea', D = '#d9d0bf', P = '#c98b4f', HO = '#5a4636';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ?? 1), s);
  ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#3a2418'; ctx.beginPath(); ctx.ellipse(0, 0, 80, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  _leg(-45, -70, 70, 0, 0, 15, D, HO); _leg(40, -70, 70, 0, 0, 15, D, HO);
  ctx.save(); ctx.translate(-78, -112); ctx.rotate(-0.6 + Math.sin(t * 6) * 0.25); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, -12, 9, 18, 0, 0, Math.PI * 2); }, W, D, 2, 2); ctx.restore();
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, -100, 82, 46, 0, 0, Math.PI * 2); }, W, D, 7, 7);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -100, 82, 46, 0, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = P; for (const [px, py, r] of [[-35, -125, 26], [25, -80, 20], [50, -125, 14]]) { ctx.beginPath(); ctx.ellipse(px, py, r, r * 0.75, 0.3, 0, Math.PI * 2); ctx.fill(); } ctx.restore();
  ctx.beginPath(); ctx.ellipse(0, -100, 82, 46, 0, 0, Math.PI * 2); ctx.lineWidth = P2.lw ?? 6; ctx.strokeStyle = P2.ink; ctx.stroke();
  _leg(-55, -65, 70, 0, 0, 16, W, HO); _leg(30, -65, 70, 0, 0, 16, W, HO);
  ctx.save(); ctx.translate(78, -140 + Math.sin(t * 2) * 3); ctx.rotate(Math.sin(t * 1.5) * 0.06 + (o.chew ? Math.sin(t * 7) * 0.02 : 0));
  ctx.lineCap = 'round'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-6 + sd * 10, -30); ctx.quadraticCurveTo(-30 + sd * 6, -70, -50 + sd * 4, -50); ctx.lineWidth = 15; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#a89070'; ctx.stroke(); }
  if (o.chew) { ctx.save(); ctx.translate(-26, -18); ctx.rotate(-0.9 + Math.sin(t * 2.3) * 0.12 + (((t * 0.8) % 2.6) < 0.18 ? 0.35 : 0)); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(-22, 0, 24, 9, 0, 0, Math.PI * 2); }, '#f7f3ea', '#d9d0bf', 2, 2); ctx.restore(); }
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(-38, -14, 24, 10, -0.5, 0, Math.PI * 2); }, W, D, 2, 2);
  p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-30, -20); ctx.bezierCurveTo(-30, -50, 30, -50, 40, -10); ctx.bezierCurveTo(48, 20, 30, 34, 14, 34); ctx.bezierCurveTo(-10, 34, -30, 10, -30, -20); ctx.closePath(); }, W, D, 4, 4);
  ctx.beginPath(); ctx.moveTo(10, 32); ctx.lineTo(4, 62); ctx.lineTo(20, 34); ctx.closePath(); ctx.fillStyle = '#d9d0bf'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(36, 8, 4, 3, 0, 0, Math.PI * 2); ctx.fillStyle = P2.ink; ctx.fill();
  { const ch = o.chew ? Math.abs(Math.sin(t * 7)) * 5 : 0; ctx.beginPath(); ctx.moveTo(20, 22 + ch * 0.4); ctx.quadraticCurveTo(30, 28 + ch, 40, 20 + ch * 0.4); ctx.lineWidth = 3.5; ctx.stroke(); }
  _eye(4, -10, 14, t, 3, 0.35);
  ctx.restore(); ctx.restore(); }
