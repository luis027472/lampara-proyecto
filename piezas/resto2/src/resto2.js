// Bloque 3 de la lámpara (124.5–185.5 s del video completo; aquí t local = global − 124.5).
// Deseo de oro: lluvia de monedas, la noche, el pueblo cubierto, la inflación, quitar el oro y la lección.
// Placas 3D del pueblo y del mercado del primer minuto (mismos índices de cámara que inicio3d).
S.length = 0;
const H2D = 520;
function proj(i, p) { const m = CAMS[i].inv; const x = m[0][0] * p[0] + m[0][1] * p[1] + m[0][2] * p[2] + m[0][3], y = m[1][0] * p[0] + m[1][1] * p[1] + m[1][2] * p[2] + m[1][3], z = m[2][0] * p[0] + m[2][1] * p[1] + m[2][2] * p[2] + m[2][3];
  const d = -z, f = CAMS[i].lens / CAMS[i].sw * 1920; return [960 + x / d * f, 540 - y / d * f, d, f / d]; }
const PIMG = ['plate0', 'plate1', 'plate2', 'plate3', 'plate4', 'plate5', 'plate6', 'plate7', 'plate8', 'plate9', 'mercado0', 'mercado1'];
const SKYV = { 0: 0, 6: 1, 8: 1.4, 10: 0.3, 11: 0.6 };
let SUNPOS = null;
// noche: un tinte azul encima del plate (n = 0..1)
function night(n) { if (n <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(70,80,150,${0.55 * n})`; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
function plate(i, n = 0) { return (t) => { if (SKYV[i] !== undefined) sky2d(t, SKYV[i]); ctx.drawImage(asset(PIMG[i] + '.png'), 0, 0, 1920, 1080); night(typeof n === 'function' ? n(t) : n); }; }
function who(i, C, st, t, wx, wy, hm = 1.6, k = 1, wz = 0) { const [x, y, d, ppm] = proj(i, [wx, wy, wz]); if (d <= 0.2 || k <= 0) return; ctx.save(); ctx.globalAlpha = 0.35 * k; ctx.fillStyle = '#3a2418'; ctx.filter = 'blur(3px)'; ctx.beginPath(); ctx.ellipse(x, y + 2, ppm * 0.3 * k, ppm * 0.07 * k, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); litDraw(i, x, y, ppm * hm / H2D * k, C, st, t); }
function headTop(i, wx, wy, hm = 1.6, wz = 0) { const [x, y, d, ppm] = proj(i, [wx, wy, wz]); return [x, y - ppm * hm * 0.98, ppm]; }
function puff(x, y, t, t0, r = 60) { const v = t - t0; if (v < 0 || v > 0.6) return; ctx.save(); ctx.globalAlpha = 0.6 * (1 - v / 0.6); ctx.fillStyle = '#f2dcb4'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(x + Math.cos(k) * r * v * 2, y - Math.abs(Math.sin(k * 1.3)) * r * v * 1.5, r * (0.4 + v), 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
// lluvia de monedas en el espacio 3D y monedas en el suelo (las del primer minuto)
const COINS = Array.from({ length: 90 }, (_, n) => ({ x: ((n * 73) % 100) / 100 * 7.4 - 3.7, y: ((n * 41) % 100) / 100 * 34 - 2, ph: ((n * 29) % 100) / 100, sp: 0.55 + ((n * 17) % 10) / 30 }));
function rain3d(i, t, dens = 1, minD = 0.5) { const L = [];
  COINS.forEach((c, n) => { if (n / COINS.length > dens) return; const u = (t * c.sp + c.ph) % 1; const z = 14 - u * 15; if (z < 0) return; const P = proj(i, [c.x, c.y, z]); if (P[2] > minD) L.push([P, n]); });
  L.sort((a, b) => b[0][2] - a[0][2]);
  for (const [P, n] of L) { const r = 0.32 * P[3]; if (r < 2 || r > 600) continue; coin(P[0], P[1], r, t * (3 + (n % 4)) + n, 1); } }
// k = 0..1 cuánto oro hay en el suelo (el máximo cubre la calle)
function pileK(i, k, cx = 0, w = 6.8) { const N = Math.floor(10 + k * 150); const L = [];
  for (let n = 0; n < N; n++) { const x = cx + ((n * 53) % 100) / 100 * w - w / 2, y = ((n * 37) % 100) / 100 * 30 - 1; const P = proj(i, [x, y, 0.03]); if (P[2] > 0.3) L.push(P); }
  L.sort((a, b) => b[2] - a[2]);
  for (const P of L) { const r = 0.3 * P[3]; if (r < 1.5 || r > 400) continue; ctx.beginPath(); ctx.ellipse(P[0], P[1], r, r * 0.32, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffcc33'; ctx.fill(); ctx.lineWidth = Math.max(1.5, r * 0.1); ctx.strokeStyle = '#a8701a'; ctx.stroke(); } }
// montón de monedas delante de un personaje, hasta la altura h (en metros) — "hasta las rodillas"
function knees(i, wx, wy, h, t) { if (h <= 0) return; const [x, y, d, ppm] = proj(i, [wx, wy, 0]); const w = ppm * 0.55, hh = ppm * h;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w * 1.3, y + ppm * 0.06); ctx.quadraticCurveTo(x - w, y - hh * 1.05, x, y - hh); ctx.quadraticCurveTo(x + w, y - hh * 1.05, x + w * 1.3, y + ppm * 0.06); ctx.closePath();
  const g = ctx.createLinearGradient(0, y - hh, 0, y); g.addColorStop(0, '#ffd75a'); g.addColorStop(1, '#d9a030'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#a8701a'; ctx.stroke(); ctx.clip();
  for (let k = 0; k < 16; k++) { const a = (k * 37) % 100 / 100, b = (k * 61) % 100 / 100; ctx.beginPath(); ctx.ellipse(x - w + a * w * 2, y - b * hh * 0.95, ppm * 0.09, ppm * 0.035, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffe58a'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#a8701a'; ctx.stroke(); }
  ctx.restore(); }
function burst(x, y, t, t1, sc = 1) { if (t < t1) return; const v = t - t1; if (v > 1.4) return;
  ctx.save(); for (let k = 0; k < 9; k++) { const a = k * 0.7 + 0.3; const px = x + Math.cos(a) * v * 260 * sc, py = y - Math.abs(Math.sin(a * 1.7)) * v * 220 * sc + v * v * 400 * sc; ctx.fillStyle = k % 2 ? '#d9a878' : '#b8845a'; ctx.globalAlpha = 1 - v / 1.4; ctx.fillRect(px, py, 22 * sc, 16 * sc); }
  for (let k = 0; k < 6; k++) { ctx.globalAlpha = (1 - v / 1.4) * 0.5; ctx.beginPath(); ctx.arc(x + Math.cos(k) * 60 * sc * (0.5 + v), y - v * 90 * sc, (40 + v * 90) * sc, 0, Math.PI * 2); ctx.fillStyle = '#e8d0a8'; ctx.fill(); }
  ctx.restore(); }
const JEQUE3 = Object.assign({}, JEQUE, { crown: () => (TT < 50.4 ? 1 : 0) });   // la corona desaparece a los 174.9 s globales
const MERCADER = { male: 1, skin: '#d9a07a', top: '#3a6a9a', sleeve: '#3a6a9a', pants: '#5a4a3a', shoes: '#4a3428', brow: '#2a1c18', seed: 6.2, hairFront: turban, beard: beardBig('#2a1c18') };
const TUP = [-0.7, 29.0, 1.6, 0.88, 0.42];   // TU de frente (plano 9 del primer minuto)
const tuFront = (t, st) => who(9, TU, st, t, ...TUP);
const genieClose = (t, o) => { const G = proj(8, [0.6, 31, 2.2]); genio(G[0], G[1] + 120 + Math.sin(t * 1.6) * 12, G[3] / 230, o, t); };
const genieHigh = (t, o) => { const G = proj(6, [0.6, 31, 2.6]); genio(G[0], G[1] + Math.sin(t * 1.6) * 14, G[3] / 120, o, t); };
const lbl = (s, x, y, t, t0, col = '#8a5a1a', w = 420) => card(x, y, w, 100, popK(t, t0, 0.45), () => kdText(s, 0, 16, 50, col, { stroke: '#fff6d8', sw: 0 }), '#fff6d8');

// 0. lo primero que se te ocurre es lo que se le ocurriría a cualquiera (124.5–128.7)
shot(0, plate(9), [1.0, 960, 540], [1.05, 960, 530], (t) => {
  pileK(9, 0); tuFront(t, { turn: 0.15, ex: 'pensativo', la: [0.4, 0.4], ra: [1.3, 2.3], tilt: 0.05 + Math.sin(t * 1.4) * 0.03 }); });
// 1. "Quiero oro. Mucho oro. Que me llueva oro." (128.7–132.1)
shot(4.2, plate(9), [1.03, 960, 540], [1.09, 960, 520], (t) => {
  tuFront(t, { turn: 0.1, ex: t < 5.0 ? 'feliz' : 'risa', talk: btw(t, 4.15, 6.5), la: [1.6 + Math.sin(t * 4) * 0.3, 0.7], ra: [1.6 + Math.sin(t * 4 + 1) * 0.3, 0.7], tilt: Math.sin(t * 2.5) * 0.04 });
  lbl('DESEO 1', 1500, 150, t, 4.4, '#8a5a1a', 340); });
// 2. el genio asiente, feliz de tener trabajo; chasquea los dedos (132.1–136.2)
shot(7.6, plate(8), [1.0, 960, 540], [1.08, 960, 500], (t) => {
  const nod = btw(t, 7.8, 9.6) ? Math.sin((t - 7.8) * 9) * 0.08 : 0;
  genieClose(t, { ex: t < 9.0 ? 'feliz' : 'risa', tilt: nod, la: 'down', ra: t > 10.6 ? 'snap' : 'open' });
  if (t > 10.9) { const G = proj(8, [0.6, 31, 2.2]); sparkle(G[0] + 0.42 * G[3], G[1] - 0.95 * G[3], span(t, 10.9, 11.5)); kdText('¡CHAS!', 1460, 230, 80 * popK(t, 10.9, 0.3), '#ffcc33', { stroke: '#2a2030', sw: 12 }); } });
// 3. empieza a llover oro. Literalmente. (136.2–139.4)
shot(11.7, plate(2), [1.0, 960, 540], [1.1, 960, 480], (t) => {
  const d = clamp((t - 11.7) / 1.5); pileK(2, d * 0.2); rain3d(2, t, 0.15 + d * 0.85, 1.0);
  who(2, TU, { turn: 0.2, ex: t < 13.9 ? 'feliz' : 'susto', la: t < 13.9 ? [2.2, 0.5] : [2.4, 0.5], ra: t < 13.9 ? [2.2, 0.5] : [2.4, 0.5], tilt: t > 14.0 ? Math.sin(t * 25) * 0.05 * (1 - clamp((t - 14.0) / 0.6)) : 0, knee: t > 14.0 ? 0.25 : 0.08 }, t, 0.2, 3.2);
  const H = headTop(2, 0.2, 3.2); if (t > 13.5 && t < 14.0) coin(H[0], -100 + (H[1] + 100) * EZ.i2((t - 13.5) / 0.5), 0.18 * H[2], t * 7);
  if (t >= 14.0) { coin(H[0] + 0.25 * H[2] * clamp((t - 14) * 3), H[1] + 0.9 * H[2] * EZ.o2(clamp((t - 14) * 3)), 0.18 * H[2], 0.4); kdText('¡PLONK!', H[0] + 260, H[1] - 40, 60 * popK(t, 14.0, 0.3), '#ffcc33', { stroke: '#2a2030', sw: 10 }); lbl('LITERALMENTE', 1500, 150, t, 14.0, '#c13a2c', 460); } });
// 4a. toda la noche (139.4–141.9)
shot(14.9, plate(0, 1), [1.0, 960, 540], [1.06, 960, 560], (t) => { pileK(0, 0.25 + span(t, 14.9, 21) * 0.4); rain3d(0, t, 1); });
// 4b. rompen techos (141.9–142.96)
shot(17.4, plate(1, 1), [1.02, 960, 540], [1.08, 900, 520], (t) => {
  const hit = proj(1, [-4.2, 8.2, 4.3]); const u = span(t, 17.4, 17.75); rain3d(1, t, 0.5, 1.2);
  if (t < 17.75) coin(hit[0] + (1 - u) * 120, -300 + EZ.i2(u) * (hit[1] + 300), 0.5 * hit[3], t * 6); else { ctx.save(); ctx.translate(hit[0], hit[1] + 30); ctx.rotate(0.3); coin(0, 0, 0.5 * hit[3], 0.2); ctx.restore(); }
  burst(hit[0], hit[1], t, 17.75, 1.6); lbl('TECHOS', 1500, 150, t, 17.75, '#c13a2c', 300); });
// 4c. aplastan carros (142.96–144.04)
shot(18.46, plate(5, 1), [1.0, 960, 560], [1.06, 960, 600], (t) => {
  pileK(5, 0.5); rain3d(5, t, 0.4, 2.0); const top = proj(5, [1.4, 7.6, 1.05]); const u = span(t, 18.46, 18.75), sq = t > 18.75 ? 1 : 0;
  ctx.save(); ctx.translate(0, sq * 0.12 * top[3]); ctx.drawImage(asset('front5.png'), 0, 0, 1920, 1080); ctx.restore();
  if (t < 18.75) coin(top[0], -300 + EZ.i2(u) * (top[1] + 300), 0.35 * top[3], t * 6); else coin(top[0], top[1] + 0.05 * top[3], 0.35 * top[3], 0.25);
  burst(top[0], top[1], t, 18.75, 1.2); lbl('CARROS', 1500, 150, t, 18.75, '#c13a2c', 300); });
// 4d. entierran el pozo: el oro llena el pozo visto desde arriba (144.04–145.5) — placa pozo0 del bloque 2
shot(19.54, (t) => { ctx.drawImage(asset('pozo0.png'), 0, 0, 1920, 1080); night(1); }, [1.0, 960, 540], [1.12, 960, 540], (t) => {
  const k = EZ.o2(span(t, 19.6, 21.0)), cx = 960, cy = 525, R = 175 + k * 80;
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, R * k, R * k * 0.98, 0, 0, Math.PI * 2); ctx.fillStyle = '#e8b440'; ctx.fill(); ctx.clip();
  for (let n = 0; n < 40; n++) { const a = n * 2.4, r = Math.sqrt(n / 40) * R; ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 22, 16, a, 0, Math.PI * 2); ctx.fillStyle = n % 2 ? '#ffd75a' : '#f0c040'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#a8701a'; ctx.stroke(); } ctx.restore();
  for (let n = 0; n < 14; n++) { const u = ((t * 0.9 + n / 14) % 1), a = n * 1.7, r0 = 900 - u * 700; coin(cx + Math.cos(a) * r0 * 0.9, cy + Math.sin(a) * r0 * 0.55, 60 - u * 40, t * 4 + n, 1); }
  lbl('EL POZO', 1500, 150, t, 19.6, '#c13a2c', 320); });
// 5. sale el sol: oro hasta las rodillas (145.5–150.9)
shot(21.0, plate(3, (t) => 0.6 * (1 - span(t, 21.0, 22.4))), [1.0, 960, 540], [1.08, 960, 560], (t) => {
  pileK(3, 1);
  const P = [[VECINO, -1.3, 7.2, 'sorprendido', 0.3], [TU, 0.0, 7.8, 'feliz', 0], [MUJER, 1.5, 6.8, 'sorprendido', -0.3]];
  P.forEach(([C, x, y, ex, r], k) => { who(3, C, { ex, turn: r, la: [0.7, 0.5], ra: [0.7, 0.5], tilt: Math.sin(t * 1.7 + k) * 0.03 }, t, x, y); knees(3, x, y, 0.42, t); });
  if (t > 24.0) lbl('HASTA LAS RODILLAS', 960, 140, t, 24.1, '#8a5a1a', 640); });
// 6. al mediodía un pan cuesta cien monedas; a la tarde, mil (150.9–158.4)
shot(26.4, plate(11), [1.0, 960, 540], [1.08, 960, 540], (t) => {
  pileK(11, 0.6, 0, 7);
  who(11, PANADERO, { turn: -0.3, ex: t > 29.0 ? 'burlon' : 'neutral', la: [0.3, 0.3], ra: [1.4, 1.1] }, t, 1.2, 3.6);
  const B = proj(11, [0.55, 3.0, 0.95]); bread(B[0], B[1], B[3] / 260);
  priceTag(B[0] - 0.45 * B[3], B[1] - 0.95 * B[3], t < 32.0 ? '100 mon.' : '1.000 mon.', t > 29.1 ? popK(t, t < 32.0 ? 29.1 : 32.0) : 0);
  who(11, TU, { turn: 0.4, ex: t > 32.1 ? 'sorprendido' : 'pensativo', la: [0.3, 0.3], ra: t > 32.1 ? [1.5, 1.6] : [0.3, 0.3], tilt: t > 32.1 ? -0.06 : 0 }, t, -1.2, 3.0); });
// 7. el oro ya no vale nada (158.4–161.9)
shot(33.9, (t) => { ctx.save(); ctx.filter = 'blur(10px) brightness(0.85)'; ctx.drawImage(asset('mercado1.png'), -40, -24, 2000, 1128); ctx.restore(); }, [1, 960, 540], [1.05, 960, 540], (t) => {
  const k = EZ.io(span(t, 34.1, 36.9)); coin(800, 520, 200 - k * 120, t * 0.6, 1);
  ctx.save(); ctx.lineWidth = 26; ctx.strokeStyle = '#c13a2c'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1260, 250); ctx.lineTo(1260, 250 + k * 420); ctx.stroke(); ctx.beginPath(); ctx.moveTo(1200, 190 + k * 420); ctx.lineTo(1260, 260 + k * 420); ctx.lineTo(1320, 190 + k * 420); ctx.stroke(); ctx.restore();
  if (t > 35.9) kdText('VALOR: 0', 960, 830, 90 * popK(t, 35.9, 0.4), '#c13a2c', { stroke: '#fff', sw: 12 }); });
// 8. te hiciste rico; y todos se hicieron pobres (161.9–165.7)
shot(37.4, plate(3), [1.0, 960, 540], [1.06, 960, 550], (t) => {
  pileK(3, 1);
  who(3, TU, { turn: 0, ex: t < 38.8 ? 'feliz' : 'triste', la: [0.5, 0.3], ra: [0.5, 0.3], tilt: t > 38.8 ? 0.06 : 0 }, t, 0.0, 7.8); knees(3, 0.0, 7.8, 0.42, t);
  [[VECINO, -1.5, 7.0], [MUJER, 1.6, 6.9], [NINO, -2.4, 10.2], [PASTOR, 2.5, 10.4]].forEach(([C, x, y], i) => { const t0 = 39.0 + i * 0.15, k = popK(t, t0, 0.3); if (k <= 0) return; const P = proj(3, [x, y, 0]); puff(P[0], P[1], t, t0, 0.35 * P[3]); who(3, C, { turn: x < 0 ? 0.3 : -0.3, ex: 'triste', la: [0.2, 0.1], ra: [0.2, 0.1] }, t, x, y, C === NINO ? 1.3 : 1.6, k); knees(3, x, y, 0.42 * k, t); }); });
// 9a. le pides al genio que se lleve el oro (165.7–168.4)
shot(41.2, plate(9), [1.04, 960, 540], [1.1, 960, 530], (t) => {
  tuFront(t, { turn: 0.1, ex: 'suplica', talk: btw(t, 41.95, 43.5), la: [0.9, 1.3], ra: [0.9, 1.3], tilt: Math.sin(t * 2) * 0.03 }); });
// 9b. el oro desaparece (168.4–170.0)
shot(43.9, plate(6), [1.0, 960, 540], [1.06, 960, 520], (t) => {
  const v = span(t, 44.1, 45.1); pileK(6, 1 - v);
  genieHigh(t, { ex: 'sonrisa', la: 'open', ra: t > 43.95 ? 'snap' : 'open' });
  if (t > 44.1) { const G = proj(6, [0.6, 31, 2.6]); sparkle(G[0] + 0.5 * G[3], G[1] - 2.6 * G[3], span(t, 44.1, 44.7)); for (let k = 0; k < 10; k++) sparkle(200 + k * 170, 700 + (k % 3) * 90, span(t, 44.2 + k * 0.04, 44.9 + k * 0.04)); } });
// 10. desaparece todo lo de oro: anillos, corona, diente (170.0–177.8)
shot(45.5, plate(7), [1.0, 960, 540], [1.06, 920, 540], (t) => {
  who(7, MUJER, { turn: 0.3, ex: t > 48.9 ? 'sorprendido' : 'neutral', la: [0.3, 0.3], ra: t > 48.9 ? [1.6, 1.6] : [1.2, 1.7] }, t, -3.7, 15.2);
  const MH = P2_HANDS[1].slice();
  if (t < 48.9) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(MH[0], MH[1] - 4 * MH[2], 9 * MH[2], 0, 7); ctx.lineWidth = 5 * MH[2]; ctx.strokeStyle = '#ffcc33'; ctx.stroke(); ctx.restore(); }
  else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); sparkle(MH[0], MH[1], span(t, 48.9, 49.5)); ctx.restore(); }
  who(7, JEQUE3, { turn: 0.2, ex: t > 50.5 ? 'enojado' : 'serio', la: t > 50.6 ? [1.4, 2.4] : [0.3, 0.3], ra: [0.3, 0.3] }, t, -2.6, 16.4);
  const J = headTop(7, -2.6, 16.4); if (t > 50.4) sparkle(J[0], J[1] - 0.1 * J[2], span(t, 50.4, 51.0));
  who(7, VECINO, { turn: -0.3, ex: t > 52.0 ? 'sorprendido' : 'risa', la: [0.3, 0.3], ra: t > 52.0 ? [1.4, 2.2] : [0.3, 0.3] }, t, -1.6, 17.6);
  const V = headTop(7, -1.6, 17.6); if (t < 51.9 && t > 50.9) { ctx.fillStyle = '#ffcc33'; ctx.fillRect(V[0] - 0.02 * V[2], V[1] + 0.22 * V[2], 0.04 * V[2], 0.035 * V[2]); } if (t > 51.9) sparkle(V[0], V[1] + 0.24 * V[2], span(t, 51.9, 52.5));
  [['ANILLOS', -3.7, 15.2, 48.7], ['CORONA', -2.6, 16.4, 50.1], ['DIENTE DE ORO', -1.6, 17.6, 51.6]].forEach(([s, x, y, t1], i) => { if (t > t1) { const H = headTop(7, x, y); tag(s, H[0], 110 + (i % 2) * 70, popK(t, t1), '#a8701a', 34); } }); });
// 11. entiendes algo importante: el problema es lo que dices (177.8–185.5)
shot(53.3, plate(9), [1.04, 960, 540], [1.1, 960, 520], (t) => {
  tuFront(t, { turn: 0.1, ex: t < 57.1 ? 'pensativo' : 'serio', la: [0.4, 0.4], ra: t < 57.1 ? [1.3, 2.3] : [0.4, 0.4], tilt: t < 57.1 ? 0.05 : Math.sin(t * 2) * 0.02 });
  if (t > 59.3) tag('EL PROBLEMA', 1450, 330, popK(t, 59.4), '#e0453a', 50); tag('ES LO QUE DICES', 1450, 450, popK(t, 59.6), '#e0453a', 50); });
