// Inicio de la lámpara (0–21.6 s): calle 3D de Blender + personajes 2D proyectados con la cámara real de cada plano.
S.length = 0;
const H2D = 520;
function proj(i, p) { const m = CAMS[i].inv; const x = m[0][0] * p[0] + m[0][1] * p[1] + m[0][2] * p[2] + m[0][3], y = m[1][0] * p[0] + m[1][1] * p[1] + m[1][2] * p[2] + m[1][3], z = m[2][0] * p[0] + m[2][1] * p[1] + m[2][2] * p[2] + m[2][3];
  const d = -z, f = CAMS[i].lens / CAMS[i].sw * 1920; return [960 + x / d * f, 540 - y / d * f, d, f / d]; }
const PIMG = ['plate0', 'plate1', 'plate2', 'plate3', 'plate4', 'plate5', 'plate6', 'plate7', 'plate8', 'plate9', 'mercado0', 'mercado1', 'mercado2', 'mercado3', 'casa0', 'casa1', 'pozo0', 'pozo1', 'pozo2'];
const SKYV = { 0: 0, 6: 1, 8: 1.4, 10: 0.3, 11: 0.6 };
let SUNPOS = null; // posición del sol 2D (para el time-lapse)
function plate(i) { return (t) => { if (SKYV[i] !== undefined) sky2d(t, SKYV[i]); ctx.drawImage(asset(PIMG[i] + '.png'), 0, 0, 1920, 1080); }; }
function who(i, C, st, t, wx, wy, hm = 1.6, k = 1, wz = 0) { const [x, y, d, ppm] = proj(i, [wx, wy, wz]); if (d <= 0.2 || k <= 0) return; ctx.save(); ctx.globalAlpha = 0.35 * k; ctx.fillStyle = '#3a2418'; ctx.filter = 'blur(3px)'; ctx.beginPath(); ctx.ellipse(x, y + 2, ppm * 0.3 * k, ppm * 0.07 * k, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); litDraw(i, x, y, ppm * hm / H2D * k, C, st, t); }
// lluvia de monedas en el espacio 3D (cada moneda cae en su lugar del mundo)
const COINS = Array.from({ length: 90 }, (_, n) => ({ x: ((n * 73) % 100) / 100 * 7.4 - 3.7, y: ((n * 41) % 100) / 100 * 34 - 2, ph: ((n * 29) % 100) / 100, sp: 0.55 + ((n * 17) % 10) / 30 }));
function rain3d(i, t, dens = 1, minD = 0.5) {
  const L = [];
  COINS.forEach((c, n) => { if (n / COINS.length > dens) return; const u = (t * c.sp + c.ph) % 1; const z = 14 - u * 15; if (z < 0) return; const P = proj(i, [c.x, c.y, z]); if (P[2] > minD) L.push([P, n]); });
  L.sort((a, b) => b[0][2] - a[0][2]);
  for (const [P, n] of L) { const r = 0.32 * P[3]; if (r < 2 || r > 600) continue; coin(P[0], P[1], r, t * (3 + (n % 4)) + n, 1); }
}
// monedas ya caídas en el suelo: van aumentando
function pile(i, t, t0) { const k = clamp((t - t0) / 18); const N = Math.floor(10 + k * 80); const L = [];
  for (let n = 0; n < N; n++) { const x = ((n * 53) % 100) / 100 * 6.8 - 3.4, y = ((n * 37) % 100) / 100 * 30 - 1; const P = proj(i, [x, y, 0.03]); if (P[2] > 0.3) L.push(P); }
  L.sort((a, b) => b[2] - a[2]);
  for (const P of L) { const r = 0.3 * P[3]; if (r < 1.5 || r > 400) continue; ctx.beginPath(); ctx.ellipse(P[0], P[1], r, r * 0.32, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffcc33'; ctx.fill(); ctx.lineWidth = Math.max(1.5, r * 0.1); ctx.strokeStyle = '#a8701a'; ctx.stroke(); } }
function burst(x, y, t, t1, sc = 1) { if (t < t1) return; const v = t - t1; if (v > 1.4) return;
  ctx.save(); for (let k = 0; k < 9; k++) { const a = k * 0.7 + 0.3; const px = x + Math.cos(a) * v * 260 * sc, py = y - Math.abs(Math.sin(a * 1.7)) * v * 220 * sc + v * v * 400 * sc; ctx.fillStyle = k % 2 ? '#d9a878' : '#b8845a'; ctx.globalAlpha = 1 - v / 1.4; ctx.fillRect(px, py, 22 * sc, 16 * sc); }
  for (let k = 0; k < 6; k++) { ctx.globalAlpha = (1 - v / 1.4) * 0.5; ctx.beginPath(); ctx.arc(x + Math.cos(k) * 60 * sc * (0.5 + v), y - v * 90 * sc, (40 + v * 90) * sc, 0, Math.PI * 2); ctx.fillStyle = '#e8d0a8'; ctx.fill(); }
  ctx.restore(); }
const scared = (t, i, x = 2.5) => ({ ex: ['panico', 'grito', 'susto'][i % 3], la: [x, 0.4], ra: [x, 0.4], tilt: Math.sin(t * 18 + i) * 0.05, knee: 0.2 });

// 0. general alto: llueve oro sobre el pueblo
shot(0, plate(0), [1.0, 960, 540], [1.12, 960, 560], (t) => {
  pile(0, t, 0); rain3d(0, t, 1);
  who(0, VECINO, scared(t, 1), t, -1.6, 6); who(0, MUJER, scared(t, 2), t, 1.2, 9); who(0, NINO, scared(t, 3), t, -0.6, 12);
  who(0, TU, { back: 1, ex: 'panico', la: [2.4, 0.5], ra: [2.4, 0.5], knee: 0.25 }, t, 0.3, 3.2);
});
// 1. una moneda revienta un techo
shot(1.9, plate(1), [1.0, 960, 540], [1.08, 900, 520], (t) => {
  const hit = proj(1, [-4.2, 8.2, 4.3]); const u = span(t, 1.9, 2.6);
  if (t < 2.6) coin(hit[0] + (1 - u) * 120, -300 + eIn(u) * (hit[1] + 300), 0.5 * hit[3], t * 6);
  else { ctx.save(); ctx.translate(hit[0], hit[1] + 30); ctx.rotate(0.3); coin(0, 0, 0.5 * hit[3], 0.2); ctx.restore(); }
  burst(hit[0], hit[1], t, 2.6, 1.6); flash(t, 2.6);
  rain3d(1, t, 0.35, 1.2);
});
// 2. desde la calle: monedas gigantes y techos que revientan
shot(3.8, plate(2), [1.0, 960, 540], [1.1, 960, 470], (t) => {
  pile(2, t, 0);
  for (const [x, y, t1] of [[-3.7, 9, 5.0], [3.7, 6, 6.1], [-3.7, 16, 7.0], [3.7, 20, 8.0], [-3.7, 4, 8.7]]) { const P = proj(2, [x, y, 4.6]); burst(P[0], P[1], t, t1, P[3] / 60); }
  rain3d(2, t, 1, 1.0);
  who(2, PASTOR, scared(t, 4), t, -1.8, 12); who(2, ESPOSA, scared(t, 5), t, 1.6, 15);
});
// 3. la gente grita
shot(9.4, plate(3), [1.05, 960, 540], [1.12, 960, 540], (t) => {
  pile(3, t, 0); rain3d(3, t, 0.6, 1.5);
  who(3, VECINO, scared(t, 1), t, -1.3, 7.2); who(3, MUJER, scared(t, 2, 2.8), t, 0.0, 7.8); who(3, NINO, scared(t, 3), t, 1.5, 6.8, 1.3);
  
});
// 4. los camellos huyen (de costado)
shot(10.6, plate(4), [1.0, 960, 540], [1.0, 960, 540], (t) => {
  pile(4, t, 0); const u = t - 10.6;
  for (const [y0, x, ph, sc] of [[16.5, -1.6, 0, 1.0], [20.6, -2.9, 0.3, 1.05]]) { const P = proj(4, [x, y0 - u * 9.2, 0]); camel(P[0], P[1], P[3] / 300 * sc, t + ph, { run: 1, flip: -1 }); }
  rain3d(4, t, 0.5, 1.0);
});
// 5. el vecino se esconde debajo del carro
shot(12.0, plate(5), [1.0, 960, 540], [1.08, 960, 600], (t) => {
  pile(5, t, 2);
  const [x, y, d, ppm] = proj(5, [2.02, 8.6, 0]); const s = ppm * 1.6 / H2D;
  ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.5); p2(0, 0, s, VECINO, { turn: 0.2, ex: 'escondido', la: [1.2, 2.2], ra: [1.2, 2.2], knee: 0.7, tilt: Math.sin(t * 20) * 0.03 }, t); ctx.restore();
  ctx.drawImage(asset('front5.png'), 0, 0, 1920, 1080);
  const top = proj(5, [1.4, 7.6, 1.05]); const u = span(t, 12.6, 13.0);
  if (t > 12.6) { if (t < 13.0) coin(top[0], -200 + eIn(u) * (top[1] + 200), 0.2 * top[3], t * 6); else { coin(top[0], top[1] - 0.1 * top[3], 0.2 * top[3], 0.3); } }
  rain3d(5, t, 0.25, 2.0);
});
// 6. sobre tu casa: el genio de humo dorado
shot(14.3, plate(6), [1.0, 960, 540], [1.06, 960, 500], (t) => {
  pile(6, t, 4); rain3d(6, t, 0.4, 2.0);
  const G = proj(6, [0.6, 31, 2.6]); const k = popK(t, 15.9, 0.9); G[1] += Math.sin(t * 1.6) * 14;
  if (t > 15.4 && t < 17.6) { const a = clamp((t - 15.4) / 0.5) * (1 - clamp((t - 16.8) / 0.8)); smoke(G[0], G[1] - 0.6 * G[3], 7, t, a * 0.8); sparkle(G[0], G[1] - 2.2 * G[3], clamp((t - 15.9) / 0.7)); }
  if (k > 0) { ctx.save(); ctx.globalAlpha = 0.35 * k; const g = ctx.createRadialGradient(G[0], G[1] - 300, 40, G[0], G[1] - 300, 700); g.addColorStop(0, '#ffe9a0'); g.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); ctx.restore();
    genio(G[0], G[1], G[3] / 120 * k, { ex: t > 20.6 ? 'feliz' : t > 19.0 ? 'sorprendido' : 'neutral', la: btw(t, 17.4, 18.6) ? 'up' : 'open', ra: btw(t, 19.0, 20.4) ? 'shrug' : btw(t, 17.4, 18.6) ? 'up' : 'open', tilt: Math.sin(t * 1.1) * 0.06 }, t); }
  if (0) who(6, TU, { back: t > 16.1 ? 1 : 0, turn: 0.1, ex: t > 19.2 ? 'boquiabierto' : t > 16.1 ? 'asombro' : 'susto', la: [0.6, 0.3], ra: [0.6, 0.3], tilt: -0.1 }, t, -1.6, 27.0, 1.6);
});

// ---------------- 21.6 – 62.7 ----------------
const MERCADER = { male: 1, skin: '#d9a07a', top: '#3a6a9a', sleeve: '#3a6a9a', pants: '#5a4a3a', shoes: '#4a3428', brow: '#2a1c18', seed: 6.2, hairFront: turban, beard: beardBig('#2a1c18') };
function headTop(i, wx, wy, hm = 1.6, wz = 0) { const [x, y, d, ppm] = proj(i, [wx, wy, wz]); return [x, y - ppm * hm * 0.98, ppm]; }
function puff(x, y, t, t0, r = 60) { const v = t - t0; if (v < 0 || v > 0.6) return; ctx.save(); ctx.globalAlpha = 0.6 * (1 - v / 0.6); ctx.fillStyle = '#f2dcb4'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(x + Math.cos(k) * r * v * 2, y - Math.abs(Math.sin(k * 1.3)) * r * v * 1.5, r * (0.4 + v), 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
// 7. "¿Así está bien?" — el genio de cerca
shot(21.6, plate(8), [1.0, 960, 540], [1.08, 960, 500], (t) => {
  pile(8, t, 6); rain3d(8, t, 0.3, 2.0);
  const G = proj(8, [0.6, 31, 2.2]);
  genio(G[0], G[1] + 120 + Math.sin(t * 1.6) * 12, G[3] / 230, { ex: t > 22.8 ? 'feliz' : 'neutral', talk: btw(t, 21.7, 22.5), la: 'open', ra: 'shrug', tilt: 0.12 * Math.sin(t * 2) }, t); });
// 8. no sabes qué contestar — tú de frente
shot(24.0, plate(9), [1.0, 960, 540], [1.06, 960, 530], (t) => {
  pile(9, t, 6); rain3d(9, t, 0.25, 2.0);
  who(9, TU, { turn: 0.15, ex: t < 25.0 ? 'asombro' : 'confundido', la: [0.5 + 0.3 * btw(t, 24.8, 25.9), 0.5], ra: [t > 24.8 ? 1.4 : 0.4, t > 24.8 ? 2.2 : 0.4], tilt: -0.06 + Math.sin(t * 2.4) * 0.05 * btw(t, 24.1, 24.8) }, t, -0.7, 29.0, 1.6, 0.88, 0.42); });
// 9. "Porque esto lo pediste tú." — el genio te señala
shot(25.9, plate(6), [1.0, 960, 540], [1.12, 900, 560], (t) => {
  pile(6, t, 6); rain3d(6, t, 0.4, 2.0);
  const G = proj(6, [0.6, 31, 2.6]); genio(G[0], G[1] + Math.sin(t * 1.6) * 14, G[3] / 120, { ex: 'burlon', la: btw(t, 26.9, 27.6) ? 'shrug' : 'open', ra: 'point', tilt: -0.1 + Math.sin(t * 1.3) * 0.05 }, t);
  if (0) who(6, TU, { turn: 0.0, ex: 'susto', la: [0.4, 0.3], ra: [0.4, 0.3] }, t, -1.2, 29.3, 1.6); });
// 10. Hace 4.000 años — el mercado
shot(27.8, plate(10), [1.15, 960, 520], [1.0, 960, 540], (t) => {
  flash(t, 27.8);
  const P = [[MERCADER, -3.0, 1.4, 'hablando', 0.4], [MUJER, -1.5, 0.6, 'feliz', -0.3], [PASTOR, 0.1, 1.6, 'neutral', 0.5], [NINO, 1.3, 0.5, 'risa', -0.2], [ESPOSA, 2.6, 1.3, 'hablando', -0.5], [GUARDIA, -0.9, 4.6, 'serio', 0.3]];
  P.forEach(([C, x, y, ex, r], k) => who(10, C, { ex, turn: r, talk: ex === 'hablando', la: [0.4 + (k % 2) * 0.8, 0.6], ra: [0.4, 0.4] }, t, x, y, k === 3 ? 1.25 : 1.6));
  const c = proj(10, [4.3, 0.8, 0]); camel(c[0], c[1], c[3] / 330, t, { flip: -1 });
  card(960, 170, 720, 130, popK(t, 28.0, 0.5), () => kdText('HACE 4.000 AÑOS', 0, 22, 72, '#8a5a1a', { stroke: '#fff6d8', sw: 0 }), '#fff6d8'); });
// 11. sin cuentos de genios, ni lámparas, ni deseos, ni reglas
shot(31.1, plate(11), [1.0, 960, 540], [1.06, 960, 540], (t) => {
  const P = [[MERCADER, -3.0, 4.0, 'hablando', 0.4], [MUJER, -1.2, 5.0, 'feliz', 0.2], [PASTOR, 1.3, 3.3, 'pensativo', -0.4], [ESPOSA, 2.5, 1.0, 'hablando', -0.5], [NINO, 0.2, 7.5, 'risa', 0.3]];
  const focus = t < 33.6 ? -0.5 : t < 34.6 ? 0 : 0.5, react = [33.2, 34.2, 35.2].some((x) => btw(t, x, x + 0.35));
  P.forEach(([C, x, y, ex, r], k) => { const lookT = t > 32.4 ? clamp(focus - x * 0.12, -0.7, 0.7) : r; who(11, C, { ex: react && k !== 1 ? 'sorprendido' : ex, turn: lerp(r, lookT, clamp((t - 32.4) / 0.4)), talk: ex === 'hablando' && !react, la: [0.5, 0.6], ra: react ? [1.6, 1.2] : [0.5 + (k % 2), 0.8], tilt: react ? -0.05 : 0 }, t, x, y, k === 4 ? 1.25 : 1.6); });
  const items = [[32.6, 520, (k) => lampara(0, 30, 0.9 * k, { glow: 0 }, t)], [33.6, 960, (k) => kdText('★', 0, 50, 170 * k, '#ffcc33', { stroke: '#2a2030', sw: 10 })], [34.6, 1400, (k) => card(0, 0, 220, 150, k, () => kdText('REGLAS', 0, 18, 44, '#2a2030', { stroke: '#fff', sw: 0 }))]];
  for (const [t1, x, f] of items) { const k = popK(t, t1, 0.4); if (k <= 0) continue; ctx.save(); ctx.translate(x, 300 - (1 - clamp((t - t1) / 0.4)) * 60); ctx.beginPath(); ctx.arc(0, 0, 140 * k, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,246,216,0.9)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#2a2030'; ctx.stroke(); f(k); ctx.restore(); const [ck, cy] = dropK(t, t1 + 0.6, 0.3); if (t > t1 + 0.6) cross(x + 95, 395 + cy, 0.45, ck); } });
// 12. tú eres un cargador del mercado (el saco en brazos)
const CARRY = { la: [0.35, -1.25], ra: [0.35, -1.25] };
function carrySack(i, t, x, y, k = 1, ex = 'cansado', turn = 0.3) {
  who(i, TU, { turn, ex, la: CARRY.la, ra: CARRY.ra, bend: 0.06 }, t, x, y, 1.6, k);
  if (k <= 0) return;
  const L = P2_HANDS[-1], R = P2_HANDS[1], mx = (L[0] + R[0]) / 2, my = (L[1] + R[1]) / 2, sc = L[2]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(mx, my - 22 * sc); ctx.scale(sc * 1.05, sc * 1.05); sack(0, 0, 1);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 72, 5, 14, 0, Math.PI * 2); ctx.fillStyle = TU.skin; ctx.fill(); ctx.lineWidth = 4.5; ctx.strokeStyle = P2.ink; ctx.stroke(); } ctx.restore(); }
shot(35.8, plate(12), [1.0, 960, 540], [1.08, 960, 540], (t) => { carrySack(12, t, -0.3, 9.0); });
// 13. de sol a sol: el cielo pasa rápido y tú apareces en otro lugar con otro saco
shot(37.8, (t) => { const u = span(t, 37.8, 40.8); SUNPOS = [200 + u * 1500, 520 - Math.sin(u * Math.PI) * 380]; sky2d(t, 0.6); SUNPOS = null; ctx.drawImage(asset('mercado1.png'), 0, 0, 1920, 1080); }, [1.0, 960, 540], [1.0, 960, 540], (t) => {
  const spots = [[-0.9, 0.6], [0.7, 1.2], [-0.1, 1.8], [1.0, 0.4]]; const step = 0.75; const n = Math.min(spots.length - 1, Math.floor((t - 37.8) / step)); const [sx, sy] = spots[n];
  const t0 = 37.8 + n * step; const P = proj(11, [sx, sy, 0]); puff(P[0], P[1], t, t0, 0.4 * P[3]);
  carrySack(11, t, sx, sy, popK(t, t0, 0.15), 'cansado', n % 2 ? 0.5 : -0.5); });
// 14. y te pagan con dátiles: el mercader te los pasa mano a mano
shot(40.8, plate(13), [1.0, 960, 540], [1.08, 960, 560], (t) => {
  const u = span(t, 41.2, 41.7);
  who(13, MERCADER, { turn: 0.5, ex: 'burlon', la: [0.4, 0.4], ra: [0.3 + 1.0 * EZ.io(clamp(u * 1.5)), 0.4] }, t, -3.8, 3.4);
  const M = P2_HANDS[1].slice();
  who(13, TU, { turn: -0.5, ex: t > 41.8 ? 'triste' : 'neutral', la: [0.3 + 0.9 * EZ.io(u), 0.4], ra: [0.4, 0.4] }, t, -2.9, 4.9);
  const T = P2_HANDS[-1].slice();
  const k = EZ.io(clamp((t - 41.45) / 0.35)), hx = M[0] + (T[0] - M[0]) * k, hy = M[1] + (T[1] - M[1]) * k - Math.sin(k * Math.PI) * 30, sc = M[2];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(hx, hy - 8 * sc); ctx.scale(sc, sc); dates(0, 0, 3); ctx.restore();
  grip(TU, () => {}, [-1]); });
// 15. tu casa: una sola habitación, con Nura
shot(42.9, plate(14), [1.0, 960, 540], [1.08, 960, 560], (t) => {
  who(14, TU, { turn: 0.4, ex: 'cansado', la: [0.4, 0.3], ra: [0.4, 0.3], bend: 0.05, tilt: Math.sin(t * 2.2) * 0.04 }, t, -0.7, 0.4);
  who(14, NURA, { turn: -0.4, ex: t > 44.0 ? 'burlon' : 'feliz', talk: btw(t, 43.3, 44.5) || btw(t, 44.9, 45.7), la: [0.5 + 0.5 * btw(t, 44.9, 45.7) * Math.abs(Math.sin(t * 3)), 0.6], ra: [1.4 + Math.sin(t * 3.4) * 0.4, 0.6 + Math.sin(t * 2.7) * 0.3], tilt: Math.sin(t * 1.9) * 0.05 }, t, 0.9, 0.9, 1.5); });
// 16. una cabra que no da leche
shot(46.0, plate(15), [1.0, 960, 540], [1.1, 1000, 560], (t) => {
  const G = proj(15, [1.6, 1.4, 0]); goat(G[0], G[1], G[3] / 300, t, { flip: -1, chew: 1 });
  const B = proj(15, [0.7, 0.55, 0]); ctx.save(); ctx.translate(B[0], B[1]); ctx.scale(B[3] / 500, B[3] / 500); bucket(0, 0, 0); ctx.restore();
  if (t > 48.6) { const [k, cy] = dropK(t, 48.6, 0.3); cross(B[0], B[1] - 0.25 * B[3] + cy, B[3] / 400, k); } });
// 17. el Jeque te manda a limpiar un pozo seco
shot(49.7, plate(7), [1.0, 960, 540], [1.08, 900, 540], (t) => {
  const gl = clamp((t - 51.3) / 0.4) * (1 - clamp((t - 53.0) / 0.3));
  who(7, GUARDIA, { turn: 0.3 + 0.3 * gl, ex: 'serio', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: 0.05 * gl }, t, -3.7, 15.2);
  who(7, GUARDIA, { turn: 0.3 - 0.8 * gl, ex: 'serio', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: -0.05 * gl }, t, -1.6, 17.6);
  who(7, JEQUE, { turn: 0.5, ex: 'serio', talk: btw(t, 51.4, 52.8), la: [0.4, 0.3], ra: t > 51.6 ? [1.7, 0.2] : [0.4, 0.3] }, t, -2.6, 16.4);
  who(7, TU, { turn: -0.6, ex: t > 52.3 ? 'triste' : 'serio', la: [0.4, 0.3], ra: [0.4, 0.3], tilt: t > 52.3 ? 0.08 * clamp((t - 52.3) / 0.4) : Math.sin(t * 2) * 0.03 }, t, -0.6, 17.6); });
// 18. la soga baja hasta el fondo del pozo
shot(53.4, plate(16), [1.0, 960, 540], [1.2, 960, 540], (t) => {
  const B = proj(16, [0, 0, -6.0]), L = EZ.io(span(t, 53.4, 54.2)), sw = Math.sin(t * 3) * 6;
  const ex = 980 + (B[0] - 980) * L + sw, ey = -40 + (B[1] + 40) * L;
  ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(980, -40); ctx.quadraticCurveTo(990 + sw, (ey - 40) / 2, ex, ey);
  ctx.strokeStyle = P2.ink; ctx.lineWidth = 16; ctx.stroke(); ctx.strokeStyle = '#d4ad6c'; ctx.lineWidth = 9; ctx.stroke(); ctx.setLineDash([7, 9]); ctx.strokeStyle = '#9a7442'; ctx.lineWidth = 4; ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(ex, ey, 14, 0, Math.PI * 2); ctx.fillStyle = '#d4ad6c'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.restore(); });
// 19. cavas con la pala en las manos; la lámpara está tapada hasta que la pala golpea
shot(54.5, plate(17), [1.0, 960, 560], [1.08, 920, 600], (t) => {
  const hit = t > 57.0; const sg = Math.sin((t - 54.5) * 4.4); let dig = hit ? 0 : Math.max(0, sg), lift = hit ? 0 : Math.max(0, -sg); if (!hit && t > 56.6) { const v = (t - 56.6) / 0.4; dig = v < 0.6 ? 0 : EZ.i2((v - 0.6) / 0.4); lift = v < 0.6 ? EZ.o2(v / 0.6) : 1 - (v - 0.6) / 0.4; }
  const Lp = proj(17, [0.25, 0.35, -6.0]);
  if (!hit || t < 57.4) { const k = hit ? 1 - span(t, 57.0, 57.4) : 1; ctx.save(); ctx.fillStyle = '#e8d3a2'; ctx.strokeStyle = 'rgba(160,120,70,0.5)'; ctx.lineWidth = 3; const g = ctx.createRadialGradient(Lp[0] - 0.1 * Lp[3], Lp[1] - 0.15 * Lp[3], 5, Lp[0], Lp[1], 0.6 * Lp[3]); g.addColorStop(0, '#f4e2b8'); g.addColorStop(1, '#d9bf8a'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(Lp[0], Lp[1] - 0.05 * Lp[3] * k, 0.5 * Lp[3] * k, 0.3 * Lp[3] * k, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  if (hit) puff(Lp[0], Lp[1], t, 57.0, 0.3 * Lp[3]);
  const st = { turn: hit ? 0.65 : 0.45, ex: hit ? 'susto' : 'cansado', la: [0.35 + dig * 0.25 - lift * 0.15, 0.5 - dig * 0.2 + lift * 0.15], ra: [-(0.2 + dig * 0.25 - lift * 0.15), -(0.75 - dig * 0.2 + lift * 0.1)], bend: 0.12 + dig * 0.08 - lift * 0.05, knee: 0.2, tilt: hit ? 0.1 * clamp((t - 57.1) / 0.3) : 0 };
  who(17, TU, st, t, -0.45, 1.2, 1.6, 0.72, -6.08);
  if (!hit) grip(TU, (L, R) => { const [U, D] = L[1] < R[1] ? [L, R] : [R, L]; const a = -(0.55 + 0.35 * dig - 0.3 * lift); ctx.save(); ctx.translate(U[0], U[1]); ctx.rotate(a); ctx.scale(U[2] * 0.95, U[2] * 0.95); shovel(0, 95, 0); ctx.restore(); });
  else { const P = proj(17, [-0.1, 0.9, -6.05]); ctx.save(); ctx.translate(P[0], P[1]); ctx.scale(P[3] / 380, P[3] / 380); shovel(0, 0, -1.1); ctx.restore();
    flash(t, 57.0); sparkle(Lp[0], Lp[1] - 20, clamp((t - 57.0) / 0.6)); kdText('¡CLANK!', Lp[0] + 360, Lp[1] - 180, 90, '#ffcc33', { stroke: '#2a2030', sw: 12 }); } });
// 20. es una lámpara: vieja, abollada, cubierta de tierra (sin brillos)
shot(58.6, plate(18), [1.0, 960, 540], [1.18, 1000, 560], (t) => {
  const L = proj(18, [0.25, 0.35, -5.95]);
  if (!window._lampMask) { const im = asset('pozo2.png'); const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const g = c.getContext('2d'); g.drawImage(im, 0, 0, 1920, 1080); const d = g.getImageData(0, 0, 1920, 1080), p = d.data;
    for (let k = 0; k < p.length; k += 4) { const r = p[k], gg = p[k + 1], b = p[k + 2]; const gold = r > 150 && gg > 100 && r - b > 80 && gg - b > 40; p[k] = p[k + 1] = p[k + 2] = 0; p[k + 3] = gold ? 255 : 0; } g.putImageData(d, 0, 0); window._lampMask = c; }
  if (!window._lampOnly) { const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const g2 = c.getContext('2d'); g2.drawImage(asset('pozo2.png'), 0, 0, 1920, 1080); g2.globalCompositeOperation = 'destination-in'; g2.drawImage(window._lampMask, 0, 0); window._lampOnly = c; }
  // tú, detrás, mirando la lámpara desde arriba (desenfocado), y la lámpara tapándote
  { const P = proj(18, [-0.75, 1.3, -6.08]); const sc = P[3] * 1.6 / H2D * 0.62; ctx.save(); ctx.filter = 'blur(7px)'; p2(P[0], P[1], sc, TU, { ex: t > 60 ? 'asombro' : 'susto', turn: 0.35, tilt: 0.12, la: [0.5, 0.4], ra: [0.5, 0.4] }, t); ctx.restore(); ctx.drawImage(window._lampOnly, 0, 0); }
  if (!window._dirtC) { window._dirtC = document.createElement('canvas'); window._dirtC.width = 1920; window._dirtC.height = 1080; }
  const dc = window._dirtC, g = dc.getContext('2d'); g.clearRect(0, 0, 1920, 1080); g.globalCompositeOperation = 'source-over';
  const rnd = (k) => { const x = Math.sin(k * 127.1) * 43758.5; return x - Math.floor(x); };
  for (let k = 0; k < 260; k++) { const x = rnd(k) * 1920, y = 250 + rnd(k + 99) * 830, r = 8 + rnd(k + 7) * 40; g.fillStyle = `rgba(${120 + rnd(k + 3) * 40 | 0},${90 + rnd(k + 5) * 30 | 0},55,${0.18 + rnd(k + 11) * 0.22})`; g.beginPath(); for (let a = 0; a < 6.3; a += 0.7) { const rr = r * (0.6 + rnd(k * 9 + a) * 0.5); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.7); } g.closePath(); g.fill(); }
  g.globalCompositeOperation = 'destination-in'; g.drawImage(window._lampMask, 0, 0); g.globalCompositeOperation = 'source-over';
  
  ctx.save();
  ctx.fillStyle = 'rgba(210,180,130,0.75)'; if (t > 59.0) for (let k = 0; k < 14; k++) { const u = ((t - 59.0) * 0.5 + k / 14) % 1; ctx.beginPath(); ctx.arc(L[0] - 300 + ((k * 97) % 600), L[1] - 450 + u * 400, 4 + (k % 3) * 2, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore(); });
