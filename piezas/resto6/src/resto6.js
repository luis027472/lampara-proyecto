// Bloque 7 de la lámpara (371.0–451.5 s; t local = global − 371.0).
// El genio débil, la cuenta, la decisión, el pozo, el último deseo y la lámpara enterrada.
// Placas 3D del pueblo y del mercado del primer minuto (mismos índices de cámara que inicio3d).
S.length = 0;
const H2D = 520;
function proj(i, p) { const m = CAMS[i].inv; const x = m[0][0] * p[0] + m[0][1] * p[1] + m[0][2] * p[2] + m[0][3], y = m[1][0] * p[0] + m[1][1] * p[1] + m[1][2] * p[2] + m[1][3], z = m[2][0] * p[0] + m[2][1] * p[1] + m[2][2] * p[2] + m[2][3];
  const d = -z, f = CAMS[i].lens / CAMS[i].sw * 1920; return [960 + x / d * f, 540 - y / d * f, d, f / d]; }
const PIMG = ['plate0', 'plate1', 'plate2', 'plate3', 'plate4', 'plate5', 'plate6', 'plate7', 'plate8', 'plate9', 'mercado0', 'mercado1', 'mercado2', 'mercado3', 'casa0', 'casa1', 'pozo0', 'pozo1', 'pozo2', 'pozo3', 'pozo4', 'pozo5'];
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

// ---- helpers del bloque 7 ----
const ZF = -6.05, KTU = 0.72, LAMPF = [0.45, 0.35];
// fondo abstracto (no negro): degradado violeta-azul con motas de humo que flotan
function abst(c1 = '#5a4a8a', c2 = '#2c2a55') { return (t) => { const g = ctx.createRadialGradient(960, 520, 100, 960, 540, 1150); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  ctx.save(); for (let k = 0; k < 26; k++) { const u = (t * 0.05 + k / 26) % 1; ctx.globalAlpha = 0.18 * Math.sin(u * Math.PI); ctx.fillStyle = '#d8d0f0'; ctx.beginPath(); ctx.arc((k * 271) % 1920, 1100 - u * 1200, 20 + (k % 5) * 14, 0, 7); ctx.fill(); } ctx.restore(); }; }
// genio débil: g = 0 (dorado normal) .. 1 (gris apagado, pero con luz propia para que no se pierda)
function weakGenie(x, y, s, o, t, g) { ctx.save(); ctx.filter = `grayscale(${0.85 * g}) brightness(${1 + 0.12 * g}) contrast(${1 - 0.1 * g})`;
  if (g > 0.3) { const r = 260 * s; const gr = ctx.createRadialGradient(x, y - 260 * s, 20, x, y - 260 * s, r * 1.6); gr.addColorStop(0, 'rgba(230,230,245,0.35)'); gr.addColorStop(1, 'rgba(230,230,245,0)'); ctx.fillStyle = gr; ctx.fillRect(x - r * 2, y - 260 * s - r * 2, r * 4, r * 4); }
  genio(x, y + Math.sin(t * 1.2) * 6 * (1 - 0.5 * g), s, o, t); ctx.restore(); }
const tuPozo = (t, st) => who(19, TU, st, t, -0.65, 0.3, 1.6, KTU, ZF);
const tuPozoM = (t, st) => who(20, TU, st, t, 0.0, 1.9, 1.6, KTU, ZF);
function lampFloor(i, t, glow) { const P = proj(i, [LAMPF[0], LAMPF[1], ZF]); lamp3(P[0], P[1], 0.62 * P[3], t, { clean: 1, glow }); return P; }
const xMark = (x, y, k) => CHK(x, y, k, 0);

// 0. pero cada deseo tiene un precio que no viste venir (371.0–374.5)
shot(0, abst('#6a4a7a', '#33284f'), [1.0, 960, 540], [1.05, 960, 540], (t) => {
  if (t > 0.5) { const k = popK(t, 0.5, 0.4); ctx.save(); ctx.translate(960, 500); ctx.rotate(-0.08); ctx.scale(k, k); card(0, 0, 560, 200, 1, () => kdText('PRECIO', 0, 30, 110, '#c13a2c', { stroke: '#fff6d8', sw: 0 }), '#fff6d8'); ctx.restore(); }
  if (t > 2.4) kdText('?', 1310, 400, 120 * popK(t, 2.4, 0.3), '#fff6d8', { stroke: '#2a2030', sw: 10 }); });
// 1. el genio está cada día más débil; su humo ya no es dorado, es gris; sus ojos se cierran mientras habla (374.5–381.6)
shot(3.5, abst(), [1.0, 960, 540], [1.08, 960, 520], (t) => {
  const g = clamp((t - 4.5) / 3.2); weakGenie(960, 940, 0.8, { ex: 'calma', talk: btw(t, 8.5, 10.2), la: 'down', ra: 'down', sleepy: t > 8.5 ? 0.55 + 0.35 * Math.abs(Math.sin(t * 1.7)) : 0.2 * g, tilt: 0.06 * g }, t, g);
  if (t > 5.0) tag('MÁS DÉBIL', 420, 200, popK(t, 5.0), '#6a6a7a', 46);
  if (t > 6.7) tag('DORADO', 1500, 200, popK(t, 6.7), '#c9932a', 44); if (t > 7.6) { xMark(1290, 200, popK(t, 7.6, 0.3) * 0.6); tag('GRIS', 1500, 330, popK(t, 7.65), '#6a6a7a', 44); } });
// 2. te confiesa que cada deseo le quita un poco de sí mismo; nunca supo cuántos podía dar (381.6–389.3)
shot(10.6, casaNoche, [1.0, 960, 540], [1.06, 960, 550], (t) => {
  who(14, TU, { turn: 0.4, ex: t > 12.2 ? 'triste' : 'pensativo', la: [0.4, 0.3], ra: [0.4, 0.3] }, t, -0.7, 0.4);
  const G = proj(14, [0.6, 0.6, 0]); weakGenie(G[0], G[1] - 0.05 * G[3], G[3] / 800, { ex: 'calma', talk: btw(t, 10.7, 17.7), sleepy: 0.5 + 0.3 * Math.abs(Math.sin(t * 1.3)), la: 'down', ra: btw(t, 11.3, 13.2) ? 'chin' : 'down' }, t, 1);
  if (t > 12.2) tag('CADA DESEO LE QUITA ALGO', 960, 130, popK(t, 12.2), '#6a6a7a', 40);
  if (t > 16.4) tag('NADIE LE PIDIÓ NINGUNO', 960, 240, popK(t, 16.4), '#6a6a7a', 40); });
// 3. haces la cuenta: más de cuatrocientos; si sigues pidiendo, se apaga para siempre (389.3–395.5)
shot(18.3, abst('#4a5a8a', '#28304f'), [1.0, 960, 540], [1.04, 960, 540], (t) => {
  const n = Math.floor(EZ.o3(span(t, 18.6, 20.9)) * 412);
  kdText(String(n), 960, 520, 230, '#fff6d8', { stroke: '#2a2030', sw: 16 }); kdText('DESEOS', 960, 650, 70, '#d8d0f0', { stroke: '#2a2030', sw: 8 });
  for (let k = 0; k < Math.min(40, Math.floor(n / 10)); k++) { ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#fff6d8'; ctx.lineWidth = 6; const x = 300 + (k % 20) * 66, y = 820 + Math.floor(k / 20) * 70; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10, y + 50); ctx.stroke(); ctx.restore(); }
  if (t > 22.0) { const k = clamp((t - 22.0) / 1.6); weakGenie(1600, 600, 0.42, { ex: 'calma', sleepy: 1, la: 'down', ra: 'down', alpha: 1 - 0.7 * k }, t, 1); }
  if (t > 23.1) tag('SE APAGA', 1600, 160, popK(t, 23.1), '#c13a2c', 44); });
// 4. tienes que elegir: el humano más poderoso del mundo, o salvar a la única criatura que confió en ti (395.5–404.4)
shot(24.5, abst('#5a4a7a', '#2e2850'), [1.0, 960, 540], [1.05, 960, 540], (t) => {
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(950, 0, 20, 1080); ctx.restore();
  if (t > 24.6) tag('ELEGIR', 960, 110, popK(t, 24.6), '#2a2030', 48);
  if (t > 27.1) { const k = popK(t, 27.1, 0.4); ctx.save(); ctx.translate(480, 560); ctx.scale(k, k); ctx.fillStyle = '#ffcc33'; ctx.strokeStyle = '#a8701a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-170, 80); ctx.lineTo(-170, -60); ctx.lineTo(-85, 10); ctx.lineTo(0, -110); ctx.lineTo(85, 10); ctx.lineTo(170, -60); ctx.lineTo(170, 80); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); tag('PODER', 480, 800, popK(t, 27.3), '#a8701a', 50); }
  if (t > 29.6) { weakGenie(1440, 790, 0.5 * popK(t, 29.6, 0.4), { ex: 'calma', sleepy: 0.6, la: 'down', ra: 'down' }, t, 1); tag('SALVARLO', 1440, 860, popK(t, 29.9), '#3a6a9a', 50); }
  if (t > 31.2) { const H = [1440, 380]; ctx.save(); ctx.globalAlpha = popK(t, 31.2, 0.4); kdText('♥', H[0] + 160, H[1], 80, '#e06a8a', { stroke: '#fff', sw: 6 }); ctx.restore(); } });
// 5. vuelves al pozo donde empezó todo; le preguntas qué necesita para recuperarse (404.4–409.6)
shot(33.4, plate(19), [1.0, 960, 540], [1.06, 960, 560], (t) => {
  const kt = popK(t, 33.6, 0.3); if (kt > 0) { const P = proj(19, [-0.65, 0.3, ZF]); puff(P[0], P[1], t, 33.6, 0.3 * P[3]); who(19, TU, { turn: 0.55, ex: 'pensativo', talk: btw(t, 35.6, 37.9), la: [0.5, 0.3], ra: [0.5, 0.3] }, t, -0.65, 0.3, 1.6, KTU * kt, ZF); }
  const P = lampFloor(19, t, 0.25); weakGenie(P[0], P[1] - 20, 0.5, { ex: 'calma', sleepy: 0.6, la: 'down', ra: 'down' }, t, 1); });
// 6. solo descansar. Mucho tiempo. Siglos, tal vez. Y cuando despierte, cumplirá deseos otra vez (409.6–418.3)
shot(38.6, plate(21), [1.04, 960, 540], [1.1, 960, 520], (t) => {
  weakGenie(960, 1180, 0.95, { ex: 'calma', talk: btw(t, 38.7, 46.2), sleepy: 0.55 + 0.3 * Math.abs(Math.sin(t * 1.1)), la: 'down', ra: 'down' }, t, 1);
  [['DESCANSAR', 39.4], ['MUCHO TIEMPO', 40.7], ['SIGLOS', 41.8]].forEach(([w, t1], i) => { if (t > t1 && t < 43.0) tag(w, 1500, 160 + i * 110, popK(t, t1), '#6a6a7a', 42); });
  if (t > 44.1) tag('DESEOS OTRA VEZ', 1500, 160, popK(t, 44.1), '#c9932a', 42); if (t > 45.9) tag('PARA QUIEN LO ENCUENTRE', 1450, 270, popK(t, 45.9), '#c9932a', 36); });
// 7. le pides tu último deseo: no oro, no poder, no que te quieran (418.3–425.1)
shot(47.3, plate(20), [1.04, 960, 600], [1.1, 960, 620], (t) => {
  tuPozoM(t, { turn: 0.05, ex: 'serio', talk: btw(t, 48.0, 53.6), la: [0.4, 0.4], ra: [0.4, 0.4] });
  [['ORO', 50.2], ['PODER', 51.4], ['QUE TE QUIERAN', 52.6]].forEach(([w, t1], i) => { if (t > t1) { const y = 270 + i * 130; tag(w, 1560, y, popK(t, t1), '#8a5a1a', 42); xMark(1250, y, popK(t, t1 + 0.15, 0.3) * 0.6); } });
  if (t > 48.5) tag('ÚLTIMO DESEO', 420, 240, popK(t, 48.5), '#3a6a9a', 42); });
// 8. que cada vez que alguien lo despierte solo le dé tres deseos; ni uno más; nunca cuatrocientos; nunca lo apaguen (425.1–435.7)
shot(54.1, plate(19), [1.0, 960, 540], [1.06, 960, 540], (t) => {
  tuPozo(t, { turn: 0.55, ex: 'serio', talk: btw(t, 54.2, 63.8), la: [0.5, 0.3], ra: t > 57.5 && t < 59.5 ? [2.2, 1.4] : [0.5, 0.3] });
  const P = lampFloor(19, t, 0.25); weakGenie(P[0], P[1] - 20, 0.5, { ex: 'calma', sleepy: 0.4, la: 'down', ra: 'down' }, t, 1);
  if (t > 57.5) { const k = popK(t, 57.5, 0.4); ctx.save(); ctx.translate(1500, 360); ctx.scale(k, k); kdText('3', 0, 40, 220, '#ffcc33', { stroke: '#2a2030', sw: 16 }); ctx.restore(); tag('DESEOS', 1500, 520, popK(t, 57.7), '#8a5a1a', 46); }
  if (t > 58.6) tag('NI UNO MÁS', 1500, 640, popK(t, 58.6), '#c13a2c', 42); });
// 9. el genio sonríe; por primera vez en semanas su humo vuelve a brillar un poco (435.7–440.6)
shot(64.7, plate(21), [1.04, 960, 540], [1.1, 960, 520], (t) => {
  const g = 1 - 0.65 * EZ.io(span(t, 66.1, 69.0)); weakGenie(960, 1180, 0.95, { ex: t > 64.9 ? 'sonrisa' : 'calma', sleepy: 0.3 * g, la: 'down', ra: 'open' }, t, g);
  if (t > 67.8) sparkle(960, 700, (t * 0.8) % 1); });
// 10. y escribe en el aire su última regla: "Solo tres deseos." (440.6–445.0)
shot(69.6, plate(19), [1.0, 960, 540], [1.06, 960, 500], (t) => {
  tuPozo(t, { turn: 0.55, ex: 'maravilla', la: [0.4, 0.3], ra: [0.4, 0.3] });
  const P = lampFloor(19, t, 0.5); weakGenie(P[0], P[1] - 20, 0.5, { ex: 'sonrisa', la: 'down', ra: t > 70.2 ? 'write' : 'open' }, t, 0.35);
  if (t > 70.8) tag('ÚLTIMA REGLA', 1680, 300, popK(t, 70.8), '#8a5a1a', 40);
  smokeRule('SOLO TRES DESEOS.', 1300, 170, t, 72.05, 73.4, 64); });
// 11. la lámpara se apaga (445.0–446.4)
shot(73.9, plate(20), [1.06, 960, 640], [1.12, 960, 660], (t) => {
  const P = proj(20, [0.0, 1.9, ZF]); const k = 1 - clamp((t - 74.5) / 0.6);
  lamp3(P[0], P[1], 0.62 * P[3], t, { clean: 1, glow: 0.8 * k });
  if (k > 0 && k < 1) { ctx.save(); ctx.globalAlpha = 0.5 * k; ctx.fillStyle = '#d8d8e8'; ctx.beginPath(); ctx.arc(P[0] + 0.15 * P[3], P[1] - 0.35 * P[3] - (1 - k) * 120, 30 + (1 - k) * 40, 0, 7); ctx.fill(); ctx.restore(); } });
// 12. la entierras en la arena (446.4–447.9)
shot(75.4, plate(19), [1.0, 960, 540], [1.03, 960, 550], (t) => {
  const P = proj(19, [LAMPF[0], LAMPF[1], ZF]); const s = EZ.o2(span(t, 75.6, 76.8));
  lamp3(P[0], P[1] + s * 0.25 * P[3], 0.62 * P[3], t, { clean: 1 });
  ctx.save(); ctx.beginPath(); ctx.ellipse(P[0], P[1] + 0.3 * P[3], 0.62 * P[3], (0.08 + s * 0.4) * P[3], 0, Math.PI, 0); ctx.closePath(); const sg = ctx.createLinearGradient(0, P[1] - 0.3 * P[3], 0, P[1]); sg.addColorStop(0, '#f6ead0'); sg.addColorStop(1, '#e6d4ae'); ctx.fillStyle = sg; ctx.fill(); ctx.restore();
  for (let k = 0; k < 6; k++) { const u = ((t - 75.6) * 1.3 + k / 6) % 1; if (t > 75.6 && t < 76.8) { ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); ctx.fillStyle = '#e2c08a'; ctx.beginPath(); ctx.arc(P[0] - 0.4 * P[3] + k * 0.16 * P[3], P[1] - u * 0.4 * P[3], 9, 0, 7); ctx.fill(); ctx.restore(); } }
  tuPozo(t, { turn: 0.55, ex: 'triste', la: [0.6, 0.5], ra: [0.6, 0.5], knee: 0.3, bend: 0.12 }); });
// 13. y vuelves a casa, sin un solo deseo encima (447.9–451.5) — TU aparece en casa
shot(76.9, plate(14), [1.0, 960, 540], [1.06, 960, 550], (t) => {
  popIn(14, TU, { turn: 0.2, ex: t > 78.5 ? 'sonrisa' : 'calma', la: [0.4, 0.3], ra: [0.4, 0.3], tilt: Math.sin(t * 1.5) * 0.02 }, t, -0.2, 0.4, 77.0);
  if (t > 78.6) tag('SIN UN SOLO DESEO', 1450, 150, popK(t, 78.6), '#3a6a9a', 44); });
