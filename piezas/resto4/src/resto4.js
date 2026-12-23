// Bloque 5 de la lámpara (253.0–299.5 s; t local = global − 253.0).
// "Que todos me quieran", el pueblo enamorado, Nura, deshacer el deseo y la sandalia.
// Placas 3D del pueblo y del mercado del primer minuto (mismos índices de cámara que inicio3d).
S.length = 0;
const H2D = 520;
function proj(i, p) { const m = CAMS[i].inv; const x = m[0][0] * p[0] + m[0][1] * p[1] + m[0][2] * p[2] + m[0][3], y = m[1][0] * p[0] + m[1][1] * p[1] + m[1][2] * p[2] + m[1][3], z = m[2][0] * p[0] + m[2][1] * p[1] + m[2][2] * p[2] + m[2][3];
  const d = -z, f = CAMS[i].lens / CAMS[i].sw * 1920; return [960 + x / d * f, 540 - y / d * f, d, f / d]; }
const PIMG = ['plate0', 'plate1', 'plate2', 'plate3', 'plate4', 'plate5', 'plate6', 'plate7', 'plate8', 'plate9', 'mercado0', 'mercado1', 'mercado2', 'mercado3', 'casa0', 'casa1'];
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
const JEQUE3 = Object.assign({}, JEQUE, { crown: () => 0 });   // la corona ya desapareció en el bloque 3
const MERCADER = { male: 1, skin: '#d9a07a', top: '#3a6a9a', sleeve: '#3a6a9a', pants: '#5a4a3a', shoes: '#4a3428', brow: '#2a1c18', seed: 6.2, hairFront: turban, beard: beardBig('#2a1c18') };
const TUP = [-0.7, 29.0, 1.6, 0.88, 0.42];   // TU de frente (plano 9 del primer minuto)
const tuFront = (t, st) => who(9, TU, st, t, ...TUP);
const genieClose = (t, o) => { const G = proj(8, [0.6, 31, 2.2]); genio(G[0], G[1] + 120 + Math.sin(t * 1.6) * 12, G[3] / 230, o, t); };
const genieHigh = (t, o) => { const G = proj(6, [0.6, 31, 2.6]); genio(G[0], G[1] + Math.sin(t * 1.6) * 14, G[3] / 120, o, t); };
const lbl = (s, x, y, t, t0, col = '#8a5a1a', w = 420) => card(x, y, w, 100, popK(t, t0, 0.45), () => kdText(s, 0, 16, 50, col, { stroke: '#fff6d8', sw: 0 }), '#fff6d8');

// 0. lo primero que se te ocurre es lo que se le ocurriría a cualquiera (124.5–128.7)

// fondo de papel recreado en el style (cuaderno de reglas)
function papel(t) { ctx.fillStyle = '#f6ecd2'; ctx.fillRect(0, 0, 1920, 1080); ctx.strokeStyle = 'rgba(90,130,190,0.35)'; ctx.lineWidth = 3; for (let y = 160; y < 1080; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1920, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(200,70,60,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(220, 0); ctx.lineTo(220, 1080); ctx.stroke();
  const g = ctx.createRadialGradient(960, 540, 300, 960, 540, 1100); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(120,80,30,0.25)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); }
function bubble(x, y, k, draw) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.strokeStyle = P2.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 110, 80, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-40, 105, 16, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-60, 140, 9, 0, 7); ctx.fill(); ctx.stroke(); draw(); ctx.restore(); }
const CHK = (x, y, k, ok) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.strokeStyle = ok ? '#3a9a4a' : '#c13a2c'; ctx.beginPath(); if (ok) { ctx.moveTo(-50, 0); ctx.lineTo(-10, 40); ctx.lineTo(60, -50); } else { ctx.moveTo(-45, -45); ctx.lineTo(45, 45); ctx.moveTo(45, -45); ctx.lineTo(-45, 45); } ctx.stroke(); ctx.restore(); };

// 0. así que empiezas a pedir con cuidado. Despacio. Palabra por palabra. (185.5–191.1)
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
// noche en la casa: la placa 3D de la casa con la luz cambiada (azul de noche + luz cálida de la lámpara)
function casaNoche(t) { ctx.drawImage(asset('casa0.png'), 0, 0, 1920, 1080); night(1.25);
  const L = proj(14, [-0.1, 0.25, 0.3]); ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(L[0], L[1], 20, L[0], L[1], 700); g.addColorStop(0, `rgba(255,190,90,${0.42 + Math.sin(t * 9) * 0.03})`); g.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
const ENAM = (x) => ({ turn: x < 0 ? 0.35 : -0.35, ex: 'enamorado', la: [1.1, 1.5], ra: [1.1, 1.5] });
function popIn(i, C, st, t, x, y, t0, hm = 1.6) { const k = popK(t, t0, 0.3); if (k <= 0) return; const P = proj(i, [x, y, 0]); puff(P[0], P[1], t, t0, 0.3 * P[3]); who(i, C, st, t, x, y, hm, k); }
function heartsAt(i, x, y, t, hm = 1.6, n = 2) { const H = headTop(i, x, y, hm); hearts(t + x * 3, H[0], H[1] - 30, n); }
function tearsAt(i, x, y, t, hm = 1.6) { const H = headTop(i, x, y, hm); tears(t, H[0], H[1] + 0.32 * H[2]); }

// 0. esa noche, con miedo, pides algo sin pensarlo demasiado: "Quiero que todos me quieran" (253.0–259.0)
shot(0, casaNoche, [1.0, 960, 540], [1.1, 900, 560], (t) => {
  who(14, TU, { turn: 0.4, ex: t < 3.9 ? 'asustado' : 'suplica', talk: btw(t, 3.95, 5.4), la: [1.0, 1.4], ra: [1.0, 1.5], knee: 0.3, bend: 0.1, tilt: Math.sin(t * 2) * 0.03 }, t, -0.7, 0.4);
  const H = P2_HANDS[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); lamp3(H[0] - 40 * H[2], H[1] + 50 * H[2], 150 * H[2], t, { glow: 0.5 + (t > 4.0 ? 0.4 : 0), shake: t > 4.0 && t < 5.6 ? 0.5 : 0, clean: 1 }); if (t > 5.0) hearts(t, H[0] + 120 * H[2], H[1] - 40 * H[2], 3); ctx.restore(); });
// 1. a la mañana siguiente, el Jeque está en tu puerta con flores (259.0–262.4)
shot(5.9, plate(3), [1.03, 960, 540], [1.09, 960, 520], (t) => {
  popIn(3, JEQUE3, { turn: -0.2, ex: 'enamorado', la: [1.3, 1.5], ra: [0.3, 0.3], tilt: Math.sin(t * 3) * 0.05 }, t, 0.3, 7.2, 6.1);
  if (t > 6.2) { const H = proj(3, [0.0, 7.0, 1.0]); flowers(H[0], H[1], H[3] / 260 * popK(t, 6.2, 0.3)); heartsAt(3, 0.3, 7.2, t, 1.6, 3); }
  if (t > 8.5) lbl('CON FLORES', 1500, 150, t, 8.5, '#d04a6a', 380); });
// 2. y también tu vecino, y el panadero, y todo el pueblo (262.4–266.3)
shot(9.4, plate(3), [1.0, 960, 540], [1.05, 960, 545], (t) => {
  const L = [[VECINO, -1.4, 7.6, 9.6], [PANADERO, 1.5, 7.4, 11.0], [MUJER, -0.6, 9.8, 12.0], [PASTOR, 0.7, 10.2, 12.15], [NINO, -1.9, 10.6, 12.3], [ESPOSA, 1.9, 10.8, 12.45], [GUARDIA, 0.1, 12.4, 12.6]];
  for (let i = L.length - 1; i >= 0; i--) { const [C, x, y, t0] = L[i], hm = C === NINO ? 1.3 : 1.6; popIn(3, C, ENAM(x), t, x, y, t0, hm); if (t > t0 + 0.4) heartsAt(3, x, y, t, hm, 1); }
  if (t > 12.1) lbl('TODO EL PUEBLO', 960, 140, t, 12.1, '#d04a6a', 460); });
// 3. nadie trabaja, nadie cocina, nadie duerme (266.3–269.7)
shot(13.3, plate(7), [1.0, 960, 540], [1.05, 920, 540], (t) => {
  [[PANADERO, -3.7, 15.2], [MUJER, -2.6, 16.4], [VECINO, -1.6, 17.6]].forEach(([C, x, y]) => { who(7, C, ENAM(x - -2.6), t, x, y); heartsAt(7, x, y, t, 1.6, 1); });
  const T3 = [13.5, 14.7, 15.8], ni = T3.filter((x) => t > x).length - 1; if (ni >= 0) tag(['NADIE TRABAJA', 'NADIE COCINA', 'NADIE DUERME'][ni], 1450, 170, popK(t, T3[ni]), '#d04a6a', 46); });
// 4. te siguen a todas partes, te miran comer, lloran si te vas (269.7–274.2)
shot(16.7, plate(14), [1.0, 960, 540], [1.06, 960, 550], (t) => {
  const C5 = [[VECINO, -1.75, 1.4], [MUJER, -1.3, 2.0], [JEQUE3, 1.05, 2.0], [PASTOR, 1.4, 1.4]];
  C5.forEach(([C, x, y], i) => { who(14, C, Object.assign(ENAM(x), t > 20.0 ? { ex: 'triste', la: [0.4, 0.3], ra: [0.4, 0.3] } : {}), t, x, y); if (t > 20.0) tearsAt(14, x, y, t); else heartsAt(14, x, y, t, 1.6, 1); });
  who(14, TU, { turn: 0, ex: t > 18.7 ? 'pensativo' : 'sorprendido', la: t > 18.7 ? [1.4, 1.7] : [0.3, 0.3], ra: [0.3, 0.3] }, t, -0.15, 0.4);
  if (t > 18.7) { const H = P2_HANDS[-1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); bread(H[0], H[1] + 10, H[2] * 0.35); ctx.restore(); }
  [['TE SIGUEN', 16.9], ['TE MIRAN COMER', 18.7], ['LLORAN SI TE VAS', 20.0]].forEach(([w, t1], i) => { if (t > t1) tag(w, 1560, 150 + i * 100, popK(t, t1), '#d04a6a', 38); }); });
// 5. hasta Nura te mira raro: comida, ropa, ya no discute, ya no se ríe, ya no es tu hermana (274.2–283.3)
shot(21.2, plate(14), [1.0, 960, 540], [1.06, 980, 540], (t) => {
  who(14, TU, { turn: 0.4, ex: t > 28.6 ? 'triste' : 'pensativo', la: [0.4, 0.3], ra: [0.4, 0.3] }, t, -0.7, 0.4);
  const food = btw(t, 23.2, 24.5), cloth = btw(t, 24.5, 25.8);
  who(14, NURA, { turn: -0.4, ex: 'enamorado', la: food || cloth ? [1.2, 1.3] : [0.3, 0.3], ra: cloth ? [1.4, 1.2] : [0.3, 0.3], tilt: -0.08 }, t, 0.5, 0.5);
  if (food) { const H = P2_HANDS[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); bread(H[0], H[1] + 10, H[2] * 0.35); ctx.restore(); }
  heartsAt(14, 0.5, 0.5, t, 1.6, 2);
  if (t > 29.3) tag('YA NO ES TU HERMANA', 960, 130, popK(t, 29.3), '#7a5ad0', 46); });
// 6. es alguien que te quiere porque se lo ordenaron (283.3–286.0)
shot(30.3, plate(14), [1.0, 960, 540], [1.08, 960, 540], (t) => {
  who(14, NURA, { turn: -0.15, ex: 'enamorado', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: Math.sin(t * 1.5) * 0.03 }, t, -0.1, 0.0);
  heartsAt(14, -0.1, 0.0, t, 1.6, 2); if (t > 32.1) lbl('SE LO ORDENARON', 1450, 150, t, 32.1, '#7a5ad0', 600); });
// 7. y eso es peor que cualquier cosa (286.0–288.9)
shot(33.0, plate(9), [1.04, 960, 540], [1.1, 960, 520], (t) => {
  tuFront(t, { turn: 0.1, ex: 'triste', la: [0.4, 0.4], ra: [0.4, 0.4], tilt: 0.04 + Math.sin(t * 1.2) * 0.02 });
  if (t > 34.1) tag('PEOR QUE CUALQUIER COSA', 1450, 150, popK(t, 34.1), '#c13a2c', 40); });
// 8. le pides al genio que deshaga ese deseo; todos vuelven a ser como antes (288.9–293.7)
shot(35.9, plate(6), [1.0, 960, 540], [1.06, 960, 520], (t) => {
  genieHigh(t, { ex: t < 37.9 ? 'serio' : 'sonrisa', la: 'open', ra: t > 37.7 ? 'snap' : 'open' });
  if (t > 37.9) { const G = proj(6, [0.6, 31, 2.6]); sparkle(G[0] + 0.5 * G[3], G[1] - 2.6 * G[3], span(t, 37.9, 38.5)); for (let k = 0; k < 8; k++) { const u = span(t, 37.95 + k * 0.05, 38.8 + k * 0.05); if (u > 0 && u < 1) { ctx.save(); ctx.globalAlpha = 1 - u; kdText('♥', 260 + k * 200, 760 - u * 300, 70, '#d04a6a', { stroke: '#fff', sw: 6 }); ctx.restore(); } } }
  if (t > 39.7) tag('COMO ANTES', 960, 140, popK(t, 39.7), '#3a9a4a', 46); });
// 9. Nura te tira una sandalia; nunca te alegraste tanto de que te pegaran (293.7–299.5)
shot(40.7, plate(14), [1.0, 960, 540], [1.06, 940, 550], (t) => {
  const hit = 41.95, T = headTop(14, -0.7, 0.4), N = headTop(14, 0.5, 0.5);
  who(14, NURA, { turn: -0.4, ex: t > 43.5 ? 'burlon' : 'enojado', la: [0.3, 0.3], ra: t < 41.5 ? [2.4, 2.4] : (t < 42.2 ? [0.8, 1.6] : [0.4, 0.3]), tilt: t < 41.5 ? 0.08 : 0 }, t, 0.5, 0.5);
  who(14, TU, { turn: 0.4, ex: t < hit ? 'sorprendido' : (t < 43.6 ? 'susto' : 'risa'), la: t > 43.6 ? [2.2, 0.5] : [0.4, 0.3], ra: t > 43.6 ? [2.2, 0.5] : [0.4, 0.3], tilt: t > hit && t < 42.6 ? Math.sin(t * 30) * 0.06 : 0 }, t, -0.7, 0.4);
  if (t > 41.5 && t < hit) { const u = (t - 41.5) / (hit - 41.5); sandal(N[0] + (T[0] - N[0]) * u, N[1] + 60 + (T[1] + 40 - N[1] - 60) * u - Math.sin(u * Math.PI) * 120, t * 14); }
  if (t >= hit) { const u = clamp((t - hit) * 2.5); sandal(T[0] + 40 + u * 60, T[1] + 40 + u * u * 0.9 * T[2], 0.6 + u); if (t < hit + 0.8) kdText('¡PAF!', T[0] + 230, T[1] - 30, 70 * popK(t, hit, 0.25), '#ffcc33', { stroke: '#2a2030', sw: 10 }); }
  if (t > 44.2) tag('¡NUNCA TAN FELIZ!', 1500, 150, popK(t, 44.2), '#3a9a4a', 42); });
