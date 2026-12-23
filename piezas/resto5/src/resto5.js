// Bloque 6 de la lámpara (299.5–371.0 s; t local = global − 299.5).
// La azotea, las reglas del genio, el panadero que muere y vuelve, y las reglas 2 y 3.
// Placas 3D del pueblo y del mercado del primer minuto (mismos índices de cámara que inicio3d).
S.length = 0;
const H2D = 520;
function proj(i, p) { const m = CAMS[i].inv; const x = m[0][0] * p[0] + m[0][1] * p[1] + m[0][2] * p[2] + m[0][3], y = m[1][0] * p[0] + m[1][1] * p[1] + m[1][2] * p[2] + m[1][3], z = m[2][0] * p[0] + m[2][1] * p[1] + m[2][2] * p[2] + m[2][3];
  const d = -z, f = CAMS[i].lens / CAMS[i].sw * 1920; return [960 + x / d * f, 540 - y / d * f, d, f / d]; }
const PIMG = ['plate0', 'plate1', 'plate2', 'plate3', 'plate4', 'plate5', 'plate6', 'plate7', 'plate8', 'plate9', 'mercado0', 'mercado1', 'mercado2', 'mercado3', 'casa0', 'casa1', 'pozo0', 'pozo1', 'pozo2', 'azotea0', 'azotea1'];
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


// fondo de papel recreado en el style (cuaderno de reglas)
function papel(t) { ctx.fillStyle = '#f6ecd2'; ctx.fillRect(0, 0, 1920, 1080); ctx.strokeStyle = 'rgba(90,130,190,0.35)'; ctx.lineWidth = 3; for (let y = 160; y < 1080; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1920, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(200,70,60,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(220, 0); ctx.lineTo(220, 1080); ctx.stroke();
  const g = ctx.createRadialGradient(960, 540, 300, 960, 540, 1100); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(120,80,30,0.25)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); }
function bubble(x, y, k, draw) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.strokeStyle = P2.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 110, 80, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-40, 105, 16, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-60, 140, 9, 0, 7); ctx.fill(); ctx.stroke(); draw(); ctx.restore(); }
const CHK = (x, y, k, ok) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.strokeStyle = ok ? '#3a9a4a' : '#c13a2c'; ctx.beginPath(); if (ok) { ctx.moveTo(-50, 0); ctx.lineTo(-10, 40); ctx.lineTo(60, -50); } else { ctx.moveTo(-45, -45); ctx.lineTo(45, 45); ctx.moveTo(45, -45); ctx.lineTo(-45, 45); } ctx.stroke(); ctx.restore(); };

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

// azotea de noche (placas 3D nuevas azotea0/azotea1): cielo con estrellas y luna en 2D encima del cielo liso del render
const STARS = Array.from({ length: 70 }, (_, n) => [((n * 211) % 1920), ((n * 97) % 330) + 8, 1 + (n % 3)]);
function azotea(i) { return (t) => { ctx.drawImage(asset(PIMG[i] + '.png'), 0, 0, 1920, 1080);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1920, i === 19 ? 215 : 240); ctx.clip(); for (const [x, y, r] of STARS) { ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 2 + x); ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1; const mx = i === 19 ? 1520 : 420, my = 110; const g = ctx.createRadialGradient(mx, my, 20, mx, my, 160); g.addColorStop(0, 'rgba(255,245,210,0.35)'); g.addColorStop(1, 'rgba(255,245,210,0)'); ctx.fillStyle = g; ctx.fillRect(mx - 160, 0, 320, 280);
  ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.arc(mx, my, 46, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(70,80,150,0.9)'; ctx.beginPath(); ctx.arc(mx + 20, my - 10, 40, 0, 7); ctx.fill(); ctx.restore(); }; }
const ROOF = 3.2;
const tuRoof = (i, t, st, x = -0.8, y = 6.0) => who(i, TU, st, t, x, y, 1.6, 1, ROOF);
function genieRoof(i, t, o, x = 0.9, y = 7.2) { const G = proj(i, [x, y, ROOF]); genio(G[0], G[1] + 0.55 * G[3] + Math.sin(t * 1.6) * 6, G[3] / 300, o, t); return G; }
// reglas escritas con humo dorado en el aire (se revelan letra por letra)
function smokeRule(txt, x, y, t, t0, t1, size = 52, a = 1) { if (t < t0) return; const n = Math.ceil(txt.length * clamp((t - t0) / (t1 - t0)));
  ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(255,200,80,0.9)'; ctx.shadowBlur = 18; kdText(txt.slice(0, n), x, y, size, '#ffe08a', { stroke: '#6a4a10', sw: 6 }); ctx.restore();
  if (n < txt.length) { ctx.save(); ctx.font = `${size}px sans-serif`; ctx.restore(); sparkle(x + (n / txt.length - 0.5) * txt.length * size * 0.55, y - size * 0.3, (t * 3) % 1); } }
const R1 = 'NO PUEDO HACER QUE ALGUIEN SE ENAMORE', R2 = 'NO PUEDO DEVOLVER LA VIDA A LOS MUERTOS', R3 = 'NO PUEDO MATAR A NADIE';
const mercadoNoche = plate(11, 0);

// 0. esa noche, en la azotea, le dices al genio algo que nunca nadie le había dicho: hay cosas que no deberías hacer (299.5–307.9)
shot(0, azotea(19), [1.0, 960, 540], [1.06, 960, 560], (t) => {
  genieRoof(19, t, { ex: t < 5.3 ? 'calma' : 'sorprendido', la: 'down', ra: 'open' });
  tuRoof(19, t, { turn: 0.35, ex: t < 5.2 ? 'pensativo' : 'serio', talk: btw(t, 5.3, 7.8), la: [0.4, 0.4], ra: t > 5.3 ? [1.5 + Math.sin(t * 3) * 0.2, 1.2] : [0.4, 0.4] });
  if (t > 5.4) tag('HAY COSAS QUE NO', 1500, 140, popK(t, 5.4), '#3a3a6a', 40); });
// 1. el genio no entiende: él existe para cumplir deseos (307.9–311.5)
shot(8.4, azotea(20), [1.04, 960, 540], [1.1, 960, 520], (t) => {
  const G = genieRoof(20, t, { ex: 'pensativo', tilt: 0.12 * Math.sin(t * 1.4), la: 'chin', ra: 'open' }, -0.5, 8.0);
  if (t > 8.8) kdText('?', G[0] + 0.9 * G[3], G[1] - 2.4 * G[3], 110 * popK(t, 8.8, 0.3), '#ffe08a', { stroke: '#2a2030', sw: 10 });
  if (t > 10.2) tag('EXISTE PARA CUMPLIR DESEOS', 1380, 140, popK(t, 10.2), '#3a3a6a', 40); });
// 2. así que le enseñas: obligar a alguien a querer a otro no es amor, eso no se pide (311.5–317.9)
shot(12.0, azotea(19), [1.03, 960, 550], [1.09, 900, 560], (t) => {
  genieRoof(19, t, { ex: 'neutral', la: 'down', ra: 'open', tilt: Math.sin(t * 1.2) * 0.04 });
  tuRoof(19, t, { turn: 0.35, ex: 'serio', talk: btw(t, 13.5, 17.8), la: [1.3 + Math.sin(t * 2.6) * 0.3, 1.0], ra: [1.5 + Math.sin(t * 3.1) * 0.3, 1.2] });
  if (t > 15.6) { tag('OBLIGAR A QUERER', 1450, 140, popK(t, 15.6), '#3a3a6a', 40); tag('≠ AMOR', 1450, 260, popK(t, 16.0), '#c13a2c', 40); } });
// 3. y el genio lo anota: con humo, en el aire, escribe su primera regla (317.9–325.7)
shot(18.4, azotea(19), [1.0, 960, 540], [1.08, 960, 500], (t) => {
  const G = genieRoof(19, t, { ex: 'serio', la: 'down', ra: t > 20.0 ? 'write' : 'open' });
  tuRoof(19, t, { turn: 0.35, ex: 'maravilla', la: [0.4, 0.4], ra: [0.4, 0.4] });
  if (t > 20.0 && t < 23.4) { ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = '#ffd27a'; for (let k = 0; k < 6; k++) { const u = (t * 0.7 + k / 6) % 1; ctx.beginPath(); ctx.arc(G[0] + 0.9 * G[3] + Math.sin(u * 9 + k) * 30, G[1] - 2.2 * G[3] - u * 160, 14 + u * 20, 0, 7); ctx.fill(); } ctx.restore(); }
  if (t > 21.7) tag('REGLA 1', 960, 100, popK(t, 21.7), '#8a5a1a', 40);
  smokeRule(R1, 960, 200, t, 23.5, 25.6, 44); });
// 4. unas semanas después, el panadero se enferma y muere (325.7–329.1)
shot(26.2, plate(11), [1.0, 960, 540], [1.05, 960, 540], (t) => {
  const gone = 1 - clamp((t - 28.7) / 0.8);
  if (gone > 0) { ctx.save(); ctx.globalAlpha = gone; who(11, PANADERO, { turn: -0.2, ex: t > 27.6 ? 'triste' : 'neutral', la: [0.3, 0.3], ra: t > 27.6 && t < 28.6 ? [1.6, 2.0] : [0.3, 0.3], tilt: t > 27.6 ? 0.08 + Math.sin(t * 12) * 0.03 * (t < 28.6) : 0, bend: t > 27.6 ? 0.12 : 0 }, t, 0.9, 3.4); ctx.restore(); }
  const B = proj(11, [0.55, 3.0, 0.95]); bread(B[0], B[1], B[3] / 260);
  if (t > 28.8) { const P = headTop(11, 0.9, 3.4); ctx.save(); ctx.globalAlpha = clamp((t - 28.8) / 0.5) * 0.9; kdText('✿', P[0], P[1] + 0.9 * P[2], 90, '#f6f2ea', { stroke: '#8a6a4a', sw: 6 }); ctx.restore(); } });
// 5. su esposa viene a tu puerta llorando; te pide que lo traigas de vuelta (329.1–333.3)
shot(29.6, plate(3), [1.02, 960, 540], [1.08, 960, 530], (t) => {
  popIn(3, ESPOSA, { turn: -0.3, ex: 'triste', talk: btw(t, 31.9, 33.2), la: t > 31.9 ? [1.0, 1.3] : [1.6, 2.3], ra: t > 31.9 ? [1.0, 1.3] : [1.6, 2.3], tilt: Math.sin(t * 6) * 0.02 }, t, 0.9, 7.4, 29.9);
  if (t > 30.0) tearsAt(3, 0.9, 7.4, t);
  who(3, TU, { turn: 0.3, ex: 'triste', la: [0.3, 0.3], ra: [0.3, 0.3] }, t, -1.2, 7.6);
  if (t > 32.5) tag('TRÁELO DE VUELTA', 1450, 140, popK(t, 32.5), '#3a3a6a', 40); });
// 6a. tú miras al genio (333.3–334.6)
shot(33.8, plate(9), [1.04, 960, 540], [1.08, 960, 530], (t) => { tuFront(t, { turn: 0.35, ex: 'serio', la: [0.4, 0.4], ra: [0.4, 0.4] }); });
// 6b. el genio te mira a ti; los dos saben que puede hacerlo; y lo hace (334.6–338.2)
shot(35.1, plate(8), [1.0, 960, 540], [1.08, 960, 500], (t) => {
  genieClose(t, { ex: t < 38.6 ? 'serio' : 'neutral', la: 'down', ra: t > 38.4 ? 'snap' : 'open' });
  if (t > 37.0) tag('PUEDE HACERLO', 1500, 150, popK(t, 37.0), '#8a5a1a', 40); });
// 7. el panadero vuelve; camina, habla, abraza a su esposa (338.2–343.7)
shot(39.0, plate(11), [1.0, 960, 540], [1.06, 960, 540], (t) => {
  const P = proj(11, [0.6, 3.4, 0]); if (t > 39.8 && t < 40.6) sparkle(P[0], P[1] - 0.9 * P[3], span(t, 39.8, 40.6));
  const hug = t > 42.6; popIn(11, PANADERO, { turn: -0.3, ex: hug ? 'sonrisa' : 'neutral', talk: btw(t, 42.0, 42.6), la: hug ? [1.8, 0.8] : [0.3, 0.3], ra: hug ? [1.8, 0.8] : [0.3, 0.3] }, t, 0.6, 3.4, 39.8);
  who(11, ESPOSA, { turn: 0.3, ex: t > 40.0 ? 'feliz' : 'triste', la: t > 40.0 ? [2.0, 0.6] : [0.3, 0.3], ra: t > 40.0 ? [2.0, 0.6] : [0.3, 0.3] }, t, -0.3, 3.2);
  if (t < 40.0) tearsAt(11, -0.3, 3.2, t); });
// 8. pero algo en él no está bien: no sueña, no siente el sabor del pan, mira como si estuviera muy lejos (343.7–351.0)
shot(44.1, plate(11), [1.04, 1000, 520], [1.12, 1040, 500], (t) => {
  who(11, PANADERO, { turn: -0.15, ex: 'neutral', la: [0.3, 0.3], ra: t > 47.2 && t < 48.8 ? [1.4, 1.6] : [0.3, 0.3] }, t, 0.6, 3.4);
  const H = headTop(11, 0.6, 3.4); ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(128,128,128,0.75)'; ctx.beginPath(); ctx.ellipse(H[0], H[1] + 0.8 * H[2], 0.42 * H[2], 0.95 * H[2], 0, 0, 7); ctx.fill(); ctx.restore();
  if (t > 47.2 && t < 48.8) { const B = P2_HANDS[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); bread(B[0], B[1] + 10, B[2] * 0.35); ctx.restore(); }
  [['NO SUEÑA', 46.2], ['NO SIENTE EL PAN', 47.2], ['MUY LEJOS', 49.0]].forEach(([w, t1], i) => { if (t > t1) tag(w, 420, 160 + i * 110, popK(t, t1), '#6a6a7a', 40); }); });
// 9. volvió el cuerpo, pero no volvió todo (351.0–354.0)
shot(51.5, (t) => { ctx.save(); ctx.filter = 'blur(10px) brightness(0.8) saturate(0.5)'; ctx.drawImage(asset('mercado1.png'), -40, -24, 2000, 1128); ctx.restore(); }, [1, 960, 540], [1.04, 960, 540], (t) => {
  if (t > 51.6) kdText('VOLVIÓ EL CUERPO', 960, 430, 96 * popK(t, 51.6, 0.4), '#fff6d8', { stroke: '#2a2030', sw: 12 });
  if (t > 52.8) kdText('PERO NO VOLVIÓ TODO', 960, 600, 96 * popK(t, 52.8, 0.4), '#c13a2c', { stroke: '#fff', sw: 12 }); });
// 10. esa noche el genio escribe su segunda regla (354.0–360.1)
shot(54.5, azotea(19), [1.0, 960, 540], [1.06, 960, 500], (t) => {
  genieRoof(19, t, { ex: 'serio', la: 'down', ra: t > 55.4 ? 'write' : 'open' });
  tuRoof(19, t, { turn: 0.35, ex: 'triste', la: [0.4, 0.4], ra: [0.4, 0.4] });
  smokeRule('1. ' + R1, 960, 110, t, 0, 0.01, 32, 0.6); if (t > 56.4) tag('REGLA 2', 960, 260, popK(t, 56.4), '#8a5a1a', 40);
  smokeRule('2. ' + R2, 960, 180, t, 57.9, 59.8, 40); });
// 11. unos días después, un hombre del pueblo vecino pide que su enemigo desaparezca para siempre; el genio no espera (360.1–367.9)
shot(60.6, plate(3), [1.02, 960, 540], [1.08, 960, 530], (t) => {
  popIn(3, MERCADER, { turn: -0.3, ex: t > 63.4 ? 'enojado' : 'serio', talk: btw(t, 63.4, 65.7), la: [0.3, 0.3], ra: t > 64.0 ? [2.0, 1.6] : [0.3, 0.3] }, t, 0.9, 7.4, 61.8);
  who(3, TU, { turn: 0.3, ex: t > 64.4 ? 'asustado' : 'neutral', la: [0.3, 0.3], ra: [0.3, 0.3] }, t, -1.2, 7.6);
  if (t > 64.4) tag('QUE DESAPAREZCA', 1450, 140, popK(t, 64.4), '#c13a2c', 40);
  if (t > 66.1) { puff(930, 560, t, 66.1, 90); ctx.save(); genio(930, 560 + Math.sin(t * 2) * 8, 0.5 * popK(t, 66.1, 0.35), { ex: 'serio', la: 'down', ra: 'point', tilt: Math.sin(t * 7) * 0.12 }, t); ctx.restore(); } });
// 12. escribe la tercera: "No puedo matar a nadie." (367.9–371.0)
shot(68.4, azotea(20), [1.04, 960, 540], [1.1, 960, 520], (t) => {
  genieRoof(20, t, { ex: 'serio', la: 'down', ra: 'write' }, -0.5, 8.0);
  smokeRule('1. ' + R1, 960, 90, t, 0, 0.01, 30, 0.55); smokeRule('2. ' + R2, 960, 145, t, 0, 0.01, 30, 0.55);
  smokeRule('3. ' + R3, 960, 225, t, 69.9, 70.9, 48); });
