// Bloque 2 de la lámpara (62.7–124.5 s del video completo; aquí t local = global − 62.7).
// Placas 3D del pozo: 0–2 = las del primer minuto, 3 = general del fondo sin lámpara,
// 4 = plano medio sin lámpara, 5 = contrapicado hacia la boca del pozo.
// La lámpara que tienes en las manos es el recorte del render 3D de pozo2 (el mismo objeto del primer minuto).
S.length = 0;
const H2D = 520, ZF = -6.05, KTU = 0.72;
function proj(i, p) { const m = CAMS[i].inv; const x = m[0][0] * p[0] + m[0][1] * p[1] + m[0][2] * p[2] + m[0][3], y = m[1][0] * p[0] + m[1][1] * p[1] + m[1][2] * p[2] + m[1][3], z = m[2][0] * p[0] + m[2][1] * p[1] + m[2][2] * p[2] + m[2][3];
  const d = -z, f = CAMS[i].lens / CAMS[i].sw * 1920; return [960 + x / d * f, 540 - y / d * f, d, f / d]; }
const PIMG = ['pozo0', 'pozo1', 'pozo2', 'pozo3', 'pozo4', 'pozo5'];
function plate(i) { return (t) => { ctx.drawImage(asset(PIMG[i] + '.png'), 0, 0, 1920, 1080); }; }
function who(i, C, st, t, wx, wy, hm = 1.6, k = 1, wz = 0) { const [x, y, d, ppm] = proj(i, [wx, wy, wz]); if (d <= 0.2 || k <= 0) return; ctx.save(); ctx.globalAlpha = 0.35 * k; ctx.fillStyle = '#3a2418'; ctx.filter = 'blur(3px)'; ctx.beginPath(); ctx.ellipse(x, y + 2, ppm * 0.3 * k, ppm * 0.07 * k, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); litDraw(i, x, y, ppm * hm / H2D * k, C, st, t); }
function puff(x, y, t, t0, r = 60) { const v = t - t0; if (v < 0 || v > 0.6) return; ctx.save(); ctx.globalAlpha = 0.6 * (1 - v / 0.6); ctx.fillStyle = '#f2dcb4'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(x + Math.cos(k) * r * v * 2, y - Math.abs(Math.sin(k * 1.3)) * r * v * 1.5, r * (0.4 + v), 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }

// ---------- la lámpara 3D recortada ----------
let _LS = null;
function lampSprite() {
  if (_LS) return _LS; const im = asset('pozo2.png'); if (!im) return null;
  const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const g = c.getContext('2d'); g.drawImage(im, 0, 0, 1920, 1080);
  const d = g.getImageData(0, 0, 1920, 1080), p = d.data; let x0 = 1920, y0 = 1080, x1 = 0, y1 = 0;
  for (let y = 0; y < 1080; y++) for (let x = 0; x < 1920; x++) { const k = (y * 1920 + x) * 4, r = p[k], gg = p[k + 1], b = p[k + 2];
    const gold = r > 150 && gg > 100 && r - b > 80 && gg - b > 40 && y > 300; if (gold) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } else p[k + 3] = 0; }
  g.putImageData(d, 0, 0); const w = x1 - x0 + 1, h = y1 - y0 + 1, o = document.createElement('canvas'); o.width = w; o.height = h; o.getContext('2d').drawImage(c, x0, y0, w, h, 0, 0, w, h);
  return (_LS = o); }
// x,y = centro de la base; w = ancho en px; o: { clean 0..1, shake 0..1, glow 0..1, rot }
function lamp3(x, y, w, t, o = {}) { const L = lampSprite(); if (!L) return; const h = w * L.height / L.width;
  const sx = o.shake ? Math.sin(t * 57) * 5 * o.shake : 0, sr = o.shake ? Math.sin(t * 43) * 0.05 * o.shake : 0;
  ctx.save(); ctx.translate(x + sx, y); ctx.rotate((o.rot ?? 0) + sr);
  if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -h * 0.5, 5, 0, -h * 0.5, w * 1.1); g.addColorStop(0, `rgba(255,210,90,${0.6 * o.glow})`); g.addColorStop(1, 'rgba(255,210,90,0)'); ctx.fillStyle = g; ctx.fillRect(-w * 1.2, -h * 1.8, w * 2.4, h * 3); ctx.restore(); }
  const c = o.clean ?? 0; if (c > 0) ctx.filter = `brightness(${1 + 0.35 * c}) saturate(${1 + 0.6 * c}) contrast(${1 + 0.1 * c})`;
  ctx.drawImage(L, -w / 2, -h, w, h); ctx.filter = 'none'; ctx.restore(); }
// tú con la lámpara en las dos manos; rub 0..1 = la mano derecha frota con la manga
function holdLamp(i, t, x, y, o = {}) {
  const rub = o.rub ?? 0, sw = Math.sin(t * 9) * rub;
  who(i, TU, { turn: o.turn ?? 0.1, ex: o.ex ?? 'neutral', la: [0.4, -1.2], ra: [0.4 + 0.35 * sw, -1.2 - 0.25 * Math.abs(sw)], bend: 0.05, tilt: o.tilt ?? 0, talk: o.talk }, t, x, y, 1.6, o.k ?? KTU, ZF);
  const L = P2_HANDS[-1], R = P2_HANDS[1], sc = L[2]; const mx = (L[0] + R[0]) / 2, my = Math.max(L[1], R[1]);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); lamp3(rub ? L[0] + 62 * sc : mx, my + 12 * sc, 175 * sc, t, o);
  for (const h of [L, R]) { ctx.beginPath(); ctx.arc(h[0], h[1], 13 * h[2], 0, Math.PI * 2); ctx.fillStyle = TU.skin; ctx.fill(); ctx.lineWidth = 4.5 * h[2]; ctx.strokeStyle = P2.ink; ctx.stroke(); }
  if (rub) { ctx.beginPath(); ctx.ellipse(R[0], R[1] + 4 * sc, 20 * sc, 14 * sc, 0.3, 0, Math.PI * 2); ctx.fillStyle = '#d9c7a0'; ctx.fill(); ctx.lineWidth = 4 * sc; ctx.strokeStyle = P2.ink; ctx.stroke(); }
  ctx.restore(); return [mx, my]; }
// humo dorado que sale de un punto y sube
function goldSmoke(x, y, t, k, n = 12, spread = 1) { if (k <= 0) return; ctx.save(); for (let i = 0; i < n; i++) { const u = ((t * 0.45 + i / n) % 1); ctx.globalAlpha = (1 - u) * k * 0.7; ctx.beginPath(); ctx.arc(x + Math.sin(i * 2.3 + t * 1.3) * 90 * u * spread, y - u * 520 * spread, (26 + u * 120) * spread, 0, Math.PI * 2); ctx.fillStyle = i % 2 ? 'rgba(255,224,140,1)' : 'rgba(255,240,190,1)'; ctx.fill(); } ctx.restore(); }
function goldFill(k) { if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,190,80,${0.2 * k})`; ctx.fillRect(-200, -200, 2320, 1480); ctx.restore(); }
// el genio en el fondo del pozo: cola en la lámpara del suelo
const LAMPF = [0.45, 0.35];   // (ajustado)
const TUW = [-0.65, 0.3], TUM = [0.0, 1.9];   // TU en el general y en el plano medio
const _LAMPF_OLD = [0.35, 0.55];   // la lámpara en el suelo (mundo), a la derecha de TU
function genieAt(i, t, s, o) { const P = proj(i, [LAMPF[0], LAMPF[1], ZF]); lamp3(P[0], P[1], 0.62 * P[3], t, { clean: 1, glow: o.lampGlow ?? 0.6 }); genio(P[0] + (o.dx ?? 0), P[1] - 20 + Math.sin(t * 1.6) * 12, s, o, t); }

// 0. la limpias con la manga. Una vez. (62.7–65.9)
shot(0, plate(4), [1.0, 960, 560], [1.07, 960, 600], (t) => {
  const rub = t < 1.75 ? 1 : 0, cl = clamp((t - 1.6) / 0.5);
  holdLamp(4, t, TUM[0], TUM[1], { rub, clean: cl, ex: t < 1.9 ? 'serio' : 'sonrisa', turn: 0.05 });
  if (t > 1.9) { const h = P2_HANDS[-1]; sparkle(h[0] + 70 * h[2], h[1] - 30 * h[2], span(t, 1.9, 2.6)); }
  card(1500, 160, 360, 110, popK(t, 2.0, 0.45), () => kdText('UNA VEZ', 0, 18, 60, '#8a5a1a', { stroke: '#fff6d8', sw: 0 }), '#fff6d8'); });
// 1. tiembla en tus manos; sale humo, mucho humo (65.9–70.5)
shot(3.2, plate(3), [1.0, 960, 560], [1.04, 960, 570], (t) => {
  const sh = clamp((t - 3.4) / 0.4); const [mx, my] = holdLamp(3, t, 0.0, 0.15, { clean: 1, shake: sh, glow: clamp((t - 3.6) / 2.0), ex: t < 5.6 ? 'sorprendido' : 'susto', turn: 0.05, tilt: -0.04 });
  goldSmoke(mx + 170, my - 10, t, clamp((t - 5.6) / 0.4), 10, 0.7); goldSmoke(mx + 220, my - 10, t + 0.5, clamp((t - 6.6) / 0.4), 16, 0.9); });
// 2. el pozo entero se llena de luz dorada (70.5–73.6)
shot(7.8, plate(3), [1.06, 960, 520], [1.12, 960, 500], (t) => {
  const g = EZ.io(span(t, 8.0, 10.4)); const [mx, my] = holdLamp(3, t, 0.0, 0.15, { clean: 1, shake: 0.5, glow: 1, ex: 'maravilla', turn: 0.05, tilt: -0.08 });
  goldSmoke(mx + 160, my - 20, t, 0.7, 14, 1.0); goldFill(g); lightBurst(mx + 300, my - 300, 0.15 + g * 0.2); });
// 3. del humo se forma una cara grande como una puerta; los ojos parpadean (73.6–80.6)
shot(10.9, plate(5), [1.0, 960, 560], [1.08, 960, 520], (t) => {
  const k = EZ.io(span(t, 10.9, 12.7)); goldFill(0.5); lightBurst(960, 420, 0.4);
  goldSmoke(960, 1150, t, 1 - k * 0.6, 14, 1.4);
  genio(960, 1180 + (1 - k) * 200 + Math.sin(t * 1.6) * 10, 1.05, { ex: t < 14.7 ? 'calma' : t < 15.9 ? 'sorprendido' : 'feliz', alpha: 0.25 + 0.75 * k, la: 'down', ra: 'down', sleepy: t < 14.7 ? 1 : t < 15.3 ? 0.5 * Math.abs(Math.sin((t - 14.7) * 10)) : 0 }, t);
  if (t > 12.9 && t < 14.5) card(960, 140, 760, 110, popK(t, 13.0, 0.45), () => kdText('GRANDE COMO UNA PUERTA', 0, 16, 50, '#8a5a1a', { stroke: '#fff6d8', sw: 0 }), '#fff6d8'); });
// 4. "Por fin. Llevo mil años esperando a que alguien me encuentre." (80.6–86.5)
shot(17.9, plate(3), [1.1, 1080, 470], [1.16, 1100, 450], (t) => {
  goldFill(0.35); lightBurst(1150, 520, 0.3);
  who(3, TU, { turn: 0.55, ex: 'arriba', la: [0.5, 0.3], ra: [0.5, 0.3], tilt: -0.12, bend: -0.06 }, t, TUW[0], TUW[1], 1.6, KTU, ZF);
  genieAt(3, t, 0.62, { ex: t < 20.3 ? 'risa' : 'feliz', talk: btw(t, 17.95, 18.7) || btw(t, 20.5, 23.1), la: t < 20.3 ? 'up' : 'open', ra: t < 20.3 ? 'up' : 'open', tilt: Math.sin(t * 1.2) * 0.05 });
  if (t > 21.7) card(1150, 120, 380, 110, popK(t, 21.8, 0.45), () => kdText('1.000 AÑOS', 0, 16, 56, '#8a5a1a', { stroke: '#fff6d8', sw: 0 }), '#fff6d8'); });
// 5. es un genio; nació en la lámpara; existe para cumplir deseos (86.5–92.2)
shot(23.8, plate(3), [1.0, 960, 540], [1.06, 980, 520], (t) => {
  goldFill(0.3); lightBurst(1150, 520, 0.3);
  who(3, TU, { turn: 0.55, ex: 'maravilla', la: [0.4, 0.3], ra: [0.4, 0.3], tilt: -0.1 + Math.sin(t * 2) * 0.03 }, t, TUW[0], TUW[1], 1.6, KTU, ZF);
  genieAt(3, t, 0.62, { ex: 'sonrisa', talk: btw(t, 23.9, 29.0), la: 'open', ra: btw(t, 25.5, 26.9) ? 'point' : btw(t, 27.3, 28.9) ? 'up' : 'open', lampGlow: btw(t, 25.5, 26.9) ? 1 : 0.6 });
  const G = proj(3, [LAMPF[0], LAMPF[1], ZF]);
  if (t > 24.1) tag('GENIO', G[0], 110, popK(t, 24.1), '#e0a63a', 56);
  if (t > 27.1) kdText('★ DESEOS ★', G[0], 220, 50 * popK(t, 27.1), '#fff0a0', { stroke: '#2a2030', sw: 10 }); });
// 6. le preguntas cuántos (92.2–93.7)
shot(29.5, plate(4), [1.04, 960, 600], [1.1, 960, 620], (t) => {
  goldFill(0.3); who(4, TU, { turn: 0.35, ex: 'sonrisa', talk: btw(t, 29.55, 30.5), la: [0.3, 0.3], ra: [1.2 + Math.sin(t * 5) * 0.1, 1.5], tilt: 0.05 }, t, TUM[0], TUM[1], 1.6, KTU, ZF); });
// 7. el genio se queda pensando (93.7–95.8)
shot(31.0, plate(5), [1.05, 960, 540], [1.1, 960, 520], (t) => {
  goldFill(0.4); lightBurst(960, 420, 0.3);
  genio(960, 1220 + Math.sin(t * 1.6) * 10, 1.0, { ex: 'pensativo', la: 'down', ra: 'chin', tilt: 0.1 + Math.sin(t * 1.5) * 0.04 }, t);
  kdText('?', 1330, 230 + Math.sin(t * 3) * 8, 110 * popK(t, 31.4, 0.4), '#fff0a0', { stroke: '#2a2030', sw: 10 }); });
// 8. "No sé. Nunca nadie me pidió nada. Eres el primero." (95.8–101.0)
shot(33.1, plate(3), [1.0, 960, 540], [1.06, 940, 520], (t) => {
  goldFill(0.3); lightBurst(1150, 520, 0.3);
  who(3, TU, { turn: 0.55, ex: t < 36.7 ? 'neutral' : 'sorprendido', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: t > 36.7 ? -0.08 : 0 }, t, TUW[0], TUW[1], 1.6, KTU, ZF);
  genieAt(3, t, 0.62, { ex: t < 36.6 ? 'pensativo' : 'feliz', talk: btw(t, 33.15, 37.1), la: t < 36.6 ? 'shrug' : 'down', ra: t < 36.6 ? 'shrug' : 'point' });
  const T = proj(3, [TUW[0], TUW[1], ZF]); if (t > 36.8) tag('EL PRIMERO', T[0], 160, popK(t, 36.8), '#e0453a', 50); });
// 9. ese es el detalle que lo cambia todo (101.0–103.3)
shot(38.3, plate(4), [1.06, 960, 580], [1.16, 960, 560], (t) => {
  goldFill(0.3); who(4, TU, { turn: 0.25, ex: 'sorprendido', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: Math.sin(t * 2.2) * 0.03 }, t, TUM[0], TUM[1], 1.6, KTU, ZF); });
// 10. en los cuentos: tres deseos y las reglas; este genio no tiene reglas (103.3–110.9)
shot(40.6, (t) => { ctx.save(); ctx.filter = 'blur(10px) brightness(0.8)'; ctx.drawImage(asset('pozo3.png'), -40, -24, 2000, 1128); ctx.restore(); goldFill(0.25); }, [1, 960, 540], [1.05, 960, 540], (t) => {
  card(960, 470, 980, 640, popK(t, 40.7), () => { kdText('EL CUENTO DEL GENIO', 0, -230, 52, '#6a2a1a'); kdText('★ ★ ★', 0, -120, 90 * popK(t, 41.7, 0.4), '#e0a020'); kdText('3 DESEOS', 0, -20, 70, '#2a2030');
    ['No enamorar', 'No revivir', 'No matar'].forEach((s, i) => { const k = popK(t, 43.0 + i * 0.4, 0.3); if (k > 0) kdText('• ' + s, 0, 80 + i * 60, 42 * k, '#5a3a24'); }); }, '#fff6e0');
  const [ck, cy] = dropK(t, 44.7, 0.35); if (t > 44.7) cross(960, 470 + cy, 3.0, ck); });
// 11. no sabe cuántos, ni qué no, ni el doble sentido (110.9–118.9)
shot(48.2, plate(5), [1.0, 960, 560], [1.06, 960, 540], (t) => {
  goldFill(0.4); lightBurst(960, 420, 0.3); const b = t < 50.3 ? 0 : t < 52.7 ? 1 : 2;
  genio(960, 1220 + Math.sin(t * 1.6) * 10, 1.0, { ex: 'pensativo', la: b === 0 ? 'up' : 'shrug', ra: b === 0 ? 'chin' : 'shrug', tilt: Math.sin(t * 2) * 0.08 }, t);
  ['¿CUÁNTOS?', '¿QUÉ NO?', '¿DOBLE SENTIDO?'].forEach((s, i) => { if (b >= i) tag(s, [430, 1490, 960][i], [330, 330, 120][i], popK(t, [48.4, 50.4, 52.8][i]), '#7a5ad0', 40); }); });
// 12. deseos infinitos y un genio que nunca habló con un humano (118.9–123.6)
shot(56.2, plate(3), [1.06, 960, 560], [1.0, 960, 580], (t) => {
  goldFill(0.6); lightBurst(960, 400, 0.45);
  { const m = EZ.io(span(t, 57.3, 57.8)); bigText('DESEOS: ∞', 960, 260, popK(t, 56.3) * (1 - m), '#fff6d8', 140); }
  const TF = [-0.85, 1.0], T = proj(3, [TF[0], TF[1], ZF]); puff(T[0], T[1], t, 57.7, 0.35 * T[3]);
  who(3, TU, { turn: 0.5, ex: 'maravilla', la: [1.6, 0.6], ra: [1.6, 0.6] }, t, TF[0], TF[1], 1.6, KTU * popK(t, 57.8, 0.3), ZF);
  if (t > 57.6) { const G = proj(3, [LAMPF[0], LAMPF[1], ZF]); puff(G[0], G[1] - 0.6 * G[3], t, 57.6, 0.5 * G[3]); genieAt(3, t, 0.62 * popK(t, 57.7, 0.4), { ex: 'sonrisa', la: 'open', ra: 'open' }); } });
// 13. ¿qué puede salir mal? (123.6–124.5)
shot(60.9, plate(4), [1.12, 960, 560], [1.18, 960, 550], (t) => {
  goldFill(0.3); who(4, TU, { turn: 0.15, ex: 'burlon', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: 0.06 }, t, TUM[0], TUM[1], 1.6, KTU, ZF); });
