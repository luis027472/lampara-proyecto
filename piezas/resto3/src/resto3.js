// Bloque 4 de la lámpara (185.5–253.0 s; t local = global − 185.5).
// Pedir con cuidado, la fila, el camello, la lluvia del pastor y el Jeque con guardias.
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
shot(0, papel, [1.0, 960, 540], [1.04, 960, 540], (t) => {
  [['CON CUIDADO', 300, 1.4], ['DESPACIO.', 480, 2.8], ['PALABRA', 660, 3.8], ['POR PALABRA.', 820, 4.3]].forEach(([w, y, t1]) => { const k = popK(t, t1, 0.35); if (k > 0) kdText(w, 960, y, 110 * k, w === 'CON CUIDADO' ? '#c13a2c' : '#2a2030', { stroke: '#f6ecd2', sw: 0 }); });
  if (t > 1.4) { const u = span(t, 1.4, 5.2); ctx.save(); ctx.strokeStyle = '#c13a2c'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(640, 372); ctx.lineTo(640 + u * 640, 372); ctx.stroke(); ctx.restore(); } });
// 1. una casa nueva para Nura, de este tamaño, en este lugar, sin aplastar a nadie (191.1–196.3)
shot(5.4, plate(3), [1.0, 960, 540], [1.06, 960, 540], (t) => {
  const H = proj(3, [0.6, 10.5, 0]); const k = popK(t, 6.2, 0.5); if (k > 0) { house(H[0], H[1], H[3] / 140 * k, '#f4c59a'); puff(H[0], H[1], t, 6.2, 0.6 * H[3]); }
  who(3, TU, { turn: 0.3, ex: 'serio', talk: btw(t, 5.5, 10.6), la: [0.3, 0.3], ra: [1.6 + Math.sin(t * 3) * 0.2, 1.0] }, t, -1.4, 7.4);
  who(3, NURA, { turn: -0.3, ex: t > 6.6 ? 'maravilla' : 'neutral', la: t > 6.6 ? [2.0, 0.6] : [0.3, 0.3], ra: t > 6.6 ? [2.0, 0.6] : [0.3, 0.3] }, t, 1.5, 7.2);
  [['ESTE TAMAÑO', 7.6, 150], ['ESTE LUGAR', 8.4, 250], ['SIN APLASTAR A NADIE', 9.3, 350]].forEach(([w, t1, y]) => { if (t > t1) tag(w, 1500, y, popK(t, t1), '#8a5a1a', 36); }); });
// 2. que la cabra dé leche, solo leche, solo de la cabra, una cantidad normal (196.5–202.0)
shot(10.9, plate(15), [1.0, 960, 540], [1.08, 1000, 560], (t) => {
  const G = proj(15, [1.6, 1.4, 0]); goat(G[0], G[1], G[3] / 300, t, { flip: -1, chew: 1 });
  const B = proj(15, [0.7, 0.55, 0]); ctx.save(); ctx.translate(B[0], B[1]); ctx.scale(B[3] / 500, B[3] / 500); bucket(0, 0, span(t, 12.0, 15.6)); ctx.restore();
  [['SOLO LECHE', 12.8, 150], ['SOLO DE LA CABRA', 13.8, 250], ['UNA CANTIDAD NORMAL', 15.0, 350]].forEach(([w, t1, y]) => { if (t > t1) tag(w, 520, y, popK(t, t1), '#3a6a9a', 36); }); });
// 3. y funciona; durante unas semanas, funciona (202.0–205.3)
shot(16.5, plate(14), [1.0, 960, 540], [1.06, 960, 550], (t) => {
  who(14, TU, { turn: 0.4, ex: 'feliz', la: [0.4, 0.3], ra: [0.4, 0.3], tilt: Math.sin(t * 2.2) * 0.04 }, t, -0.7, 0.4);
  who(14, NURA, { turn: -0.4, ex: 'risa', la: [1.8, 0.6], ra: [0.5, 0.4], tilt: Math.sin(t * 2.7) * 0.04 }, t, 0.5, 0.5);
  if (t > 16.6) CHK(1550, 220, popK(t, 16.6, 0.4), 1); if (t > 17.6) tag('UNAS SEMANAS', 1550, 380, popK(t, 17.6), '#3a9a4a', 40); });
// 4. un pueblo es chico; un genio de humo dorado no es fácil de esconder (205.4–209.8)
shot(19.9, plate(6), [1.0, 960, 540], [1.06, 960, 520], (t) => {
  genieHigh(t, { ex: 'feliz', la: 'open', ra: 'up' });
  [[VECINO, -2.2, 26.0, 21.3], [MUJER, 2.4, 26.5, 21.8]].forEach(([C, x, y, t0]) => { const k = popK(t, t0, 0.3); if (k <= 0) return; const P = proj(6, [x, y, 0]); puff(P[0], P[1], t, t0, 0.3 * P[3]); who(6, C, { turn: x < 0 ? 0.4 : -0.4, ex: 'sorprendido', la: [1.4, 2.0], ra: [0.3, 0.3] }, t, x, y, 1.6, k); });
  if (t > 22.7) tag('NO ES FÁCIL DE ESCONDER', 960, 820, popK(t, 22.7), '#8a5a1a', 40); });
// 5. una mañana abres la puerta y hay una fila de gente; todos quieren algo (209.8–214.9)
shot(24.3, plate(3), [1.0, 960, 540], [1.06, 980, 540], (t) => {
  const Q = [[MUJER, 0.9, 8.6], [PASTOR, 1.1, 10.4], [NINO, 1.2, 12.0], [VECINO, 1.3, 13.8], [ESPOSA, 1.4, 15.6], [GUARDIA, 1.5, 17.4]];
  for (let i = Q.length - 1; i >= 0; i--) { const [C] = Q[i], x = 0.2 + i * 0.32, y = 8.4 + i * 1.3, t0 = 25.9 + i * 0.18, k = popK(t, t0, 0.3); if (k <= 0) continue; const P = proj(3, [x, y, 0]); puff(P[0], P[1], t, t0, 0.3 * P[3]); who(3, C, { turn: -0.3, ex: t > 28.0 ? 'suplica' : 'neutral', la: t > 28.0 ? [2.0, 0.8] : [0.3, 0.3], ra: [0.3, 0.3] }, t, x, y, C === NINO ? 1.3 : 1.6, k); }
  who(3, TU, { turn: 0.3, ex: t > 26.2 ? 'sorprendido' : 'neutral', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: t > 26.2 ? -0.05 : 0 }, t, -1.2, 7.4);
  if (t > 28.0) tag('TODOS QUIEREN ALGO', 960, 140, popK(t, 28.0), '#c13a2c', 44); });
// 6. la mujer (hijo que vuelva a caminar), el pastor (lluvia), el niño (camello que hable) (214.9–221.9)
shot(29.4, plate(3), [1.0, 960, 540], [1.04, 960, 540], (t) => {
  const P = [[MUJER, -1.4, 7.6, 29.5, '#3a6a9a', (/*hijo*/) => { kdText('🚶', 0, 26, 80, '#000'); }], [PASTOR, 0.1, 8.2, 32.0, '#3a6a9a', () => cloud(0, -5, 0.55, t, 1)], [NINO, 1.6, 7.4, 34.4, '#3a6a9a', () => camel(0, 50, 0.32, t)]];
  P.forEach(([C, x, y, t0, , draw], i) => { const k = popK(t, t0 - 0.3, 0.3); if (k <= 0) return; const Pp = proj(3, [x, y, 0]); puff(Pp[0], Pp[1], t, t0 - 0.3, 0.3 * Pp[3]); who(3, C, { turn: [0.3, 0, -0.3][i], ex: 'suplica', talk: btw(t, t0, t0 + 1.8), la: [1.0, 1.2], ra: [1.0, 1.2] }, t, x, y, C === NINO ? 1.3 : 1.6, k); const H = headTop(3, x, y, C === NINO ? 1.3 : 1.6); bubble(H[0] + 90, H[1] - 130, popK(t, t0, 0.35), draw); }); });
// 7. y tú, con deseos infinitos, dices que sí a todo (221.9–226.1)
shot(36.4, plate(9), [1.04, 960, 540], [1.1, 960, 520], (t) => {
  tuFront(t, { turn: 0.1, ex: t < 38.6 ? 'sonrisa' : 'risa', talk: btw(t, 38.6, 40.1), la: [0.4, 0.4], ra: t > 38.6 ? [2.2, 0.5] : [0.4, 0.4], tilt: Math.sin(t * 2) * 0.03 });
  ['¡SÍ!', '¡SÍ!', '¡SÍ!'].forEach((w, i) => { const t1 = 39.2 + i * 0.3; if (t > t1) kdText(w, 1350 + i * 160, 300 + (i % 2) * 120, 90 * popK(t, t1, 0.3), '#3a9a4a', { stroke: '#fff', sw: 10 }); }); });
// 8. el niño recibe su camello que habla; el camello no para de quejarse (226.1–230.3)
shot(40.6, plate(3), [1.02, 960, 560], [1.08, 960, 560], (t) => {
  const C = proj(3, [0.7, 8.0, 0]); const k = popK(t, 41.4, 0.4); if (k > 0) { puff(C[0], C[1], t, 41.4, 0.5 * C[3]); ctx.save(); ctx.translate(C[0], C[1]); ctx.scale(k, k); camel(0, 0, C[3] / 260, t, { talk: t > 42.8 && Math.sin(t * 14) > 0, flip: -1 }); ctx.restore(); }
  who(3, NINO, { turn: 0.4, ex: t > 43.3 ? 'serio' : (t > 41.5 ? 'risa' : 'feliz'), la: t > 43.3 ? [1.6, 2.3] : [2.0, 0.6], ra: t > 43.3 ? [1.6, 2.3] : [2.0, 0.6] }, t, -1.0, 7.6, 1.3);
  if (t > 42.9) { const H = proj(3, [1.6, 8.0, 2.3]); ['¡QUÉ CALOR!', '¡ME DUELE LA JOROBA!', '¡ARENA OTRA VEZ!'].forEach((w, i) => { const t1 = 42.9 + i * 0.6; if (t > t1 && t < t1 + 1.4) tag(w, Math.min(1600, H[0] + 120), 180 + i * 100, popK(t, t1), '#8a5a1a', 34); }); } });
// 9. el pastor recibe su lluvia, solo sobre sus ovejas, durante días, hasta inundar el corral (230.3–238.0)
shot(44.8, plate(3), [1.0, 960, 560], [1.06, 1000, 560], (t) => {
  const h = span(t, 46.8, 51.8); const O = proj(3, [0.9, 8.6, 0]);
  const pw = 0.9 * O[3]; ctx.save(); ctx.fillStyle = `rgba(90,150,220,${0.25 + h * 0.4})`; ctx.fillRect(O[0] - pw, O[1] - h * 0.55 * O[3], pw * 2, h * 0.55 * O[3] + 0.08 * O[3]); ctx.restore();
  [-0.45, 0.4].forEach((dx, i) => sheep(O[0] + dx * O[3], O[1] - h * 0.45 * O[3] + Math.sin(t * 2 + i) * 4, O[3] / 330, t));
  ctx.save(); ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 0.05 * O[3]; for (const dx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(O[0] + dx * pw, O[1] + 0.05 * O[3]); ctx.lineTo(O[0] + dx * pw, O[1] - 0.6 * O[3]); ctx.stroke(); } ctx.restore();
  if (t > 45.6) cloud(O[0], O[1] - 1.9 * O[3], O[3] / 380 * popK(t, 45.6, 0.4), t, 1);
  who(3, PASTOR, { turn: 0.3, ex: t < 49.6 ? 'feliz' : (t < 51.1 ? 'pensativo' : 'panico'), la: t > 51.1 ? [1.6, 2.4] : [0.3, 0.3], ra: t > 51.1 ? [1.6, 2.4] : [0.3, 0.3] }, t, -1.3, 7.4);
  if (t > 49.6) tag('DÍAS', 1560, 180, popK(t, 49.6), '#3a6a9a', 40); if (t > 51.3) tag('¡INUNDADO!', 1560, 290, popK(t, 51.3), '#c13a2c', 44); });
// 10. cada deseo arregla una cosa y rompe otra; deshaces los deseos de ayer (238.0–244.0)
shot(52.4, plate(14), [1.0, 960, 540], [1.08, 960, 560], (t) => {
  who(14, TU, { turn: 0.4, ex: t < 55.4 ? 'pensativo' : 'triste', la: [0.4, 0.3], ra: t < 55.4 ? [1.3, 2.3] : [0.4, 0.3], tilt: Math.sin(t * 2.2) * 0.04 }, t, -0.7, 0.4);
  if (t > 53.2) CHK(1300, 260, popK(t, 53.2, 0.4), 1); if (t > 53.2) tag('ARREGLA', 1300, 400, popK(t, 53.3), '#3a9a4a', 40);
  if (t > 54.3) CHK(1650, 260, popK(t, 54.3, 0.4), 0); if (t > 54.3) tag('ROMPE', 1650, 400, popK(t, 54.4), '#c13a2c', 40);
  if (t > 56.5) { const k = popK(t, 56.5, 0.4); ctx.save(); ctx.translate(1480, 600); ctx.rotate(-t * 4); ctx.scale(k, k); ctx.strokeStyle = '#8a5a1a'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 70, 0.3, 5.4); ctx.stroke(); ctx.beginPath(); ctx.moveTo(60, -60); ctx.lineTo(48, -10); ctx.lineTo(95, -25); ctx.stroke(); ctx.restore(); tag('DESHACER', 1480, 760, popK(t, 56.6), '#8a5a1a', 38); } });
// 11. el Jeque viene con sus guardias: peligroso, demasiado poder, mañana te quita la lámpara (244.0–253.0)
shot(58.5, plate(7), [1.0, 960, 540], [1.05, 920, 540], (t) => {
  [[GUARDIA, -1.7, 16.6, 60.6], [GUARDIA, -0.9, 17.6, 60.8]].forEach(([C, x, y, t0]) => { const k = popK(t, t0, 0.3); if (k <= 0) return; const P = proj(7, [x, y, 0]); puff(P[0], P[1], t, t0, 0.3 * P[3]); who(7, C, { turn: -0.3, ex: "serio", la: [0.3, 0.3], ra: [1.2, 1.6] }, t, x, y, 1.6, k); });
  const kj = popK(t, 59.4, 0.3); if (kj > 0) { const P = proj(7, [-2.6, 16.0, 0]); puff(P[0], P[1], t, 59.4, 0.3 * P[3]); who(7, JEQUE3, { turn: 0.1, ex: t > 61.5 ? 'enojado' : 'serio', talk: btw(t, 61.5, 67.1), la: t > 65.5 ? [1.6, 2.2] : [0.3, 0.3], ra: [0.3, 0.3], tilt: t > 61.5 ? Math.sin(t * 3) * 0.03 : 0 }, t, -2.6, 16.0, 1.6, kj); }
  if (t > 62.1) tag('PELIGROSO', 1400, 170, popK(t, 62.1), '#c13a2c', 46); if (t > 64.3) tag('DEMASIADO PODER', 1400, 280, popK(t, 64.3), '#c13a2c', 40); if (t > 66.4) tag('MAÑANA: LA LÁMPARA', 1400, 390, popK(t, 66.4), '#c13a2c', 40); });
