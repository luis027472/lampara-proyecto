// Bloque 8 (final) de la lámpara (451.5–491.4 s; t local = global − 451.5).
// Cuatro mil años después: las cuatro reglas, los cuentos y el remate.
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

function abst(c1 = '#5a4a8a', c2 = '#2c2a55') { return (t) => { const g = ctx.createRadialGradient(960, 520, 100, 960, 540, 1150); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  ctx.save(); for (let k = 0; k < 26; k++) { const u = (t * 0.05 + k / 26) % 1; ctx.globalAlpha = 0.18 * Math.sin(u * Math.PI); ctx.fillStyle = '#d8d0f0'; ctx.beginPath(); ctx.arc((k * 271) % 1920, 1100 - u * 1200, 20 + (k % 5) * 14, 0, 7); ctx.fill(); } ctx.restore(); }; }
// genio débil: g = 0 (dorado normal) .. 1 (gris apagado, pero con luz propia para que no se pierda)
const R4 = 'SOLO TRES DESEOS';
function book(x, y, k, title, col, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(x) * 0.08); ctx.scale(k, k);
  ctx.fillStyle = col; ctx.strokeStyle = P2.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-110, -150, 220, 300, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff6d8'; ctx.fillRect(-80, -110, 160, 70); kdText(title, 0, -66, 26, '#2a2030', { stroke: '#fff6d8', sw: 0 });
  ctx.fillStyle = '#ffcc33'; ctx.beginPath(); ctx.ellipse(0, 40, 52, 18, 0, 0, 7); ctx.fill(); ctx.stroke(); kdText('4 REGLAS', 0, 115, 24, '#fff6d8', { stroke: '#2a2030', sw: 5 }); ctx.restore(); }

// 0. pasaron cuatro mil años (451.5–453.8)
shot(0, papel, [1.0, 960, 540], [1.05, 960, 540], (t) => {
  const n = Math.floor(EZ.o3(span(t, 0.3, 1.5)) * 4000); kdText(n >= 1000 ? Math.floor(n / 1000) + '.' + String(n % 1000).padStart(3, '0') : String(n), 960, 520, 220, '#2a2030', { stroke: '#f6ecd2', sw: 0 });
  if (t > 1.3) kdText('AÑOS', 960, 680, 90 * popK(t, 1.3, 0.3), '#c13a2c', { stroke: '#f6ecd2', sw: 0 }); });
// 1. esa lámpara la encontraron muchas personas (453.8–456.5)
shot(2.3, plate(3), [1.0, 960, 540], [1.06, 960, 550], (t) => {
  const L = proj(3, [0.2, 8.4, 0]); lamp3(L[0], L[1], 0.75 * L[3], t, { clean: 1, glow: 0.7 });
  [[VECINO, -1.5, 7.6, 2.6], [MUJER, 1.6, 7.4, 3.0], [NINO, -0.8, 10.4, 3.4], [PASTOR, 1.0, 10.8, 3.8], [ESPOSA, -2.0, 11.6, 4.1], [GUARDIA, 2.1, 12.0, 4.3]].forEach(([C, x, y, t0]) => popIn(3, C, { turn: x < 0 ? 0.35 : -0.35, ex: 'maravilla', la: [0.6, 0.5], ra: [0.6, 0.5] }, t, x, y, t0, C === NINO ? 1.3 : 1.6));
  if (t > 3.9) tag('MUCHAS PERSONAS', 960, 130, popK(t, 3.9), '#8a5a1a', 44); });
// 2. todas recibieron lo mismo: tres deseos y cuatro reglas (456.5–460.7)
shot(5.0, papel, [1.0, 960, 540], [1.04, 960, 540], (t) => {
  if (t > 5.2) kdText('LO MISMO', 960, 230, 80 * popK(t, 5.2, 0.3), '#2a2030', { stroke: '#f6ecd2', sw: 0 });
  if (t > 6.86) { const k = popK(t, 6.86, 0.4); card(620, 560, 460, 300, k, () => { kdText('3', 0, -10, 150, '#ffcc33', { stroke: '#2a2030', sw: 12 }); kdText('DESEOS', 0, 100, 50, '#2a2030', { stroke: '#fff6d8', sw: 0 }); }, '#fff6d8'); }
  if (t > 7.6) kdText('+', 960, 590, 110 * popK(t, 7.6, 0.3), '#c13a2c', { stroke: '#f6ecd2', sw: 0 });
  if (t > 7.8) { const k = popK(t, 7.8, 0.4); card(1300, 560, 460, 300, k, () => { kdText('4', 0, -10, 150, '#c13a2c', { stroke: '#2a2030', sw: 12 }); kdText('REGLAS', 0, 100, 50, '#2a2030', { stroke: '#fff6d8', sw: 0 }); }, '#fff6d8'); } });
// 3. no enamorar, no revivir, no matar, solo tres deseos (460.7–467.7)
shot(9.2, papel, [1.0, 960, 540], [1.05, 960, 520], (t) => {
  [['1. NO ENAMORAR A NADIE', 9.22], ['2. NO REVIVIR A NADIE', 10.94], ['3. NO MATAR A NADIE', 12.7], ['4. SOLO TRES DESEOS', 14.42]].forEach(([w, t1], i) => { if (t > t1) { const y = 300 + i * 160; kdText(w, 960, y, 76 * popK(t, t1, 0.3), i === 3 ? '#c13a2c' : '#2a2030', { stroke: '#f6ecd2', sw: 0 }); } }); });
// 4. nadie sabe de dónde salieron; están en todos los cuentos, como si siempre hubieran existido (467.7–475.1)
shot(16.2, abst('#6a4a7a', '#33284f'), [1.0, 960, 540], [1.05, 960, 540], (t) => {
  if (t > 16.3) tag('¿DE DÓNDE SALIERON?', 960, 140, popK(t, 16.3), '#2a2030', 46);
  [['ALADINO', 400, '#3a6a9a', 17.0], ['MIL Y UNA', 800, '#c13a2c', 17.5], ['EL GENIO', 1150, '#3a9a4a', 18.0], ['CUENTOS', 1520, '#8a5a1a', 18.5]].forEach(([w, x, c, t0]) => book(x, 560, popK(t, t0, 0.4), w, c, t));
  if (t > 21.6) tag('SIEMPRE EXISTIERON', 960, 820, popK(t, 21.6), '#8a5a1a', 46); });
// 5. pero no siempre existieron (475.1–477.2)
shot(23.6, abst('#6a4a7a', '#33284f'), [1.03, 960, 540], [1.08, 960, 540], (t) => {
  [400, 800, 1150, 1520].forEach((x, i) => book(x, 560, 1, ['ALADINO', 'MIL Y UNA', 'EL GENIO', 'CUENTOS'][i], ['#3a6a9a', '#c13a2c', '#3a9a4a', '#8a5a1a'][i], t));
  tag('SIEMPRE EXISTIERON', 960, 820, 1, '#8a5a1a', 46);
  if (t > 24.1) { const k = popK(t, 24.1, 0.3); ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = '#c13a2c'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(700, 825); ctx.lineTo(700 + 520 * k, 815); ctx.stroke(); ctx.restore(); kdText('NO', 1320, 740, 90 * k, '#c13a2c', { stroke: '#fff', sw: 10 }); } });
// 6. si fueras el primer humano en frotar la lámpara, no te harías el más rico; lo perderías casi todo (477.2–484.8)
shot(25.7, azotea(19), [1.0, 960, 540], [1.06, 960, 560], (t) => {
  genieRoof(19, t, { ex: 'sonrisa', la: 'down', ra: 'open' });
  tuRoof(19, t, { turn: 0.35, ex: t < 30.8 ? 'pensativo' : 'triste', la: [0.4, 0.4], ra: [0.4, 0.4] });
  if (t > 25.9) tag('EL PRIMER HUMANO', 960, 130, popK(t, 25.9), '#3a3a6a', 42);
  if (t > 28.7) tag('NO EL MÁS RICO', 1450, 250, popK(t, 28.7), '#8a5a1a', 40);
  if (t > 30.8) tag('LO PERDERÍAS CASI TODO', 1450, 360, popK(t, 30.8), '#c13a2c', 40); });
// 7. pero serías la razón por la que todos los genios de la historia tienen reglas (484.8–489.2)
shot(33.3, azotea(20), [1.04, 960, 540], [1.1, 960, 520], (t) => {
  genieRoof(20, t, { ex: 'feliz', la: 'down', ra: 'write' }, -0.5, 8.0);
  [R1, R2, R3, R4].forEach((r, i) => smokeRule((i + 1) + '. ' + r, 960, 90 + i * 62, t, 33.6 + i * 0.6, 34.0 + i * 0.6, 36)); });
// 8. cada una nació de un error tuyo (489.2–491.4)
shot(37.7, azotea(19), [1.03, 960, 530], [1.08, 940, 520], (t) => {
  tuRoof(19, t, { turn: 0.35, ex: 'sonrisa', la: [0.4, 0.4], ra: [0.4, 0.4] });
  genieRoof(19, t, { ex: 'feliz', la: 'down', ra: 'open' });
  if (t > 38.3) tag('CADA UNA NACIÓ', 1400, 200, popK(t, 38.3), '#c13a2c', 44);
  if (t > 39.0) tag('DE UN ERROR TUYO', 1400, 310, popK(t, 39.0), '#c13a2c', 44); });
