// ===== La lámpara mágica: reparto, utilería y fondos =====
S.length = 0;
const eIn = (v) => clamp(v) ** 2, eOut = (v) => 1 - (1 - clamp(v)) ** 2;
const span = (t, a, b) => clamp((t - a) / (b - a));
const btw = (t, a, b) => t >= a && t < b;
Object.assign(P2_EX, {
  calma: { lid: 1, mouth: 'smile' }, confundido: { lid: 0.2, bIn: 0.6, bOut: -0.2, mouth: 'side', oneBrow: 1, px: -0.3 },
  suplica: { lid: 0.25, bIn: 0.9, bOut: -0.4, mouth: 'frown', py: -0.4 }, ido: { lid: 0.55, bIn: 0, bOut: 0, mouth: 'flat', py: 0.2, small: 1 },
  maravilla: { lid: 0, bIn: 0.6, bOut: 0.4, mouth: 'grin', py: -0.6 }, cansado: { lid: 0.6, bIn: 0.5, bOut: -0.3, mouth: 'frown', py: 0.5 },
  enamorado: { lid: 0.1, bIn: 0.5, bOut: 0.3, mouth: 'smile', blush: 1, eyeSmile: 1 }, llorando: { lid: 0.5, bIn: 0.9, bOut: -0.6, mouth: 'wobble', py: 0.6 },
  arriba: { lid: 0, bIn: 0.4, bOut: 0.3, mouth: 'o', py: -1, small: 1 }, contento: { lid: 0.15, bIn: 0.2, bOut: 0.1, mouth: 'smile' },
});
// ---------- pelos y gorros ----------
function hairShort(col) { return (r, C) => { const o = r * 16; p2DrawHair([[100, 0], [120, -60], [96, -126], [30, -150], [-40, -150], [-100, -126], [-122, -60], [-102, 0], [-92, -40], [-70, -74], [-30, -64], [0, -82], [40, -66], [80, -74], [92, -40]].map(([x, y]) => [x + o * (y < -60 ? 1.4 : 1), y]), col); }; }
function turban(r, C) { const o = r * 16;
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(o, -72, HW * 1.08, 70, 0, Math.PI, 0); ctx.quadraticCurveTo(HW * 1.1 + o, -40, HW * 0.9 + o, -34); ctx.quadraticCurveTo(o, -54, -HW * 0.9 + o, -34); ctx.quadraticCurveTo(-HW * 1.1 + o, -40, -HW * 1.08 + o, -72); ctx.closePath(); }, '#f4efe4', '#cfc6b4', 10, 10);
  ctx.strokeStyle = '#cfc6b4'; ctx.lineWidth = 5; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-90 + o, -60 - k * 26); ctx.quadraticCurveTo(o, -40 - k * 30, 90 + o, -80 - k * 22); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(o, -70, 14, 0, Math.PI * 2); ctx.fillStyle = '#3fd27a'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke();
  if (C.crown && C.crown() > 0) { ctx.save(); ctx.globalAlpha = C.crown(); ctx.translate(o, -132); p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-60, 20); ctx.lineTo(-64, -30); ctx.lineTo(-32, 0); ctx.lineTo(0, -44); ctx.lineTo(32, 0); ctx.lineTo(64, -30); ctx.lineTo(60, 20); ctx.closePath(); }, '#ffcc33', '#d49a1a', 6, 6); ctx.restore(); } }
function scarf(col) { return (r, C) => { const o = r * 14; p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-HW * 1.12 + o, 40); ctx.quadraticCurveTo(-HW * 1.3 + o, -HH * 1.15, o, -HH * 1.16); ctx.quadraticCurveTo(HW * 1.3 + o, -HH * 1.15, HW * 1.12 + o, 40); ctx.lineTo(HW * 0.86 + o, 46); ctx.quadraticCurveTo(HW * 0.9 + o, -HH * 0.62, o, -HH * 0.66); ctx.quadraticCurveTo(-HW * 0.9 + o, -HH * 0.62, -HW * 0.86 + o, 46); ctx.closePath(); }, col, p2Dark(col, 0.75), 10, 10); }; }
function chefHat(r, C) { const o = r * 14; hairShort('#5a3a24')(r, C); p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-80 + o, -96); ctx.lineTo(80 + o, -96); ctx.lineTo(84 + o, -150); ctx.arc(50 + o, -190, 50, 0.6, -2.2, true); ctx.arc(o, -214, 56, -0.4, -2.8, true); ctx.arc(-50 + o, -190, 50, -0.9, 2.6, true); ctx.closePath(); }, '#ffffff', '#dcdcdc', 8, 8); }
function helmet(r, C) { const o = r * 14; p2Shaded(() => { ctx.beginPath(); ctx.ellipse(o, -58, HW * 1.06, 80, 0, Math.PI, 0); ctx.lineTo(HW * 1.1 + o, -40); ctx.lineTo(-HW * 1.1 + o, -40); ctx.closePath(); }, '#9aa0ae', '#6a7080', 10, 8);
  ctx.beginPath(); ctx.moveTo(o - 10, -136); ctx.lineTo(o, -178); ctx.lineTo(o + 10, -136); ctx.fillStyle = '#9aa0ae'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke(); }
function beardBig(col) { return (cx, r) => { ctx.fillStyle = col; ctx.strokeStyle = P2.ink; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(cx - 70, 40); ctx.quadraticCurveTo(cx - 76, 150, cx, 176); ctx.quadraticCurveTo(cx + 76, 150, cx + 70, 40); ctx.quadraticCurveTo(cx + 40, 110, cx, 112); ctx.quadraticCurveTo(cx - 40, 110, cx - 70, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - 54, 76); ctx.quadraticCurveTo(cx, 50, cx + 54, 76); ctx.quadraticCurveTo(cx, 66, cx - 54, 76); ctx.closePath(); ctx.fill(); ctx.stroke(); }; }
function stache(col) { return (cx) => { ctx.beginPath(); ctx.moveTo(cx - 40, 74); ctx.quadraticCurveTo(cx, 54, cx + 40, 74); ctx.quadraticCurveTo(cx, 66, cx - 40, 74); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = P2.ink; ctx.stroke(); }; }
const vest = (col) => (r) => { ctx.fillStyle = col; ctx.strokeStyle = P2.ink; ctx.lineWidth = 3.5; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 28, 4); ctx.lineTo(sd * 8, 10); ctx.lineTo(sd * 12, 130); ctx.lineTo(sd * 28, 136); ctx.closePath(); ctx.fill(); ctx.stroke(); } };
const apron = (r) => { ctx.fillStyle = '#f4f4f4'; ctx.strokeStyle = P2.ink; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.roundRect(-22, 40, 44, 110, 8); ctx.fill(); ctx.stroke(); };
// ---------- reparto ----------
function hairSpiky(col) { return (r, C) => { const o = r * 16; p2DrawHair([[104, 0], [124, -56], [150, -92], [104, -112], [116, -160], [56, -142], [30, -188], [-10, -146], [-56, -176], [-70, -132], [-128, -138], [-110, -90], [-140, -50], [-104, 0], [-90, -44], [-60, -76], [-20, -62], [10, -84], [44, -64], [80, -78], [94, -40]].map(([x, y]) => [x + o * (y < -60 ? 1.4 : 1), y]), col); }; }
const TU = { male: 1, skin: '#fbfaf6', get top() { return TT < 128.7 ? '#d9c7a0' : TT < 299.8 ? '#7a2a8a' : TT < 451.8 ? '#2c3e6e' : '#ff7a1a'; }, get sleeve() { return this.top; }, get pants() { return TT < 128.7 ? '#8a6a4a' : TT < 299.8 ? '#d9a441' : '#1d1d26'; }, get shoes() { return TT < 451.8 ? '#7a5030' : '#ffffff'; }, get chest() { return TT < 128.7 ? vest('#8a5a32') : TT < 299.8 ? ((r) => { ctx.fillStyle = '#d9a441'; ctx.fillRect(-30, 96, 60, 16); }) : undefined; }, hairC: '#1f2a52', brow: '#1f2a52', seed: 0.5, glasses: 1, hairFront: hairSpiky('#1f2a52') };
const NURA = { skin: '#e8bc98', top: '#2f8f8a', sleeve: '#2f8f8a', pants: '#6a4a7a', shoes: '#c86a3a', hairC: '#2a1810', brow: '#2a1810', seed: 1.9, hairBack: P2_CHICA.hairBack, hairFront: P2_CHICA.hairFront };
const JEQUE = { male: 1, skin: '#e2b08c', top: '#6a2a7a', sleeve: '#6a2a7a', pants: '#4a1a5a', shoes: '#d9a441', brow: '#e8e8e8', seed: 2.7, hairFront: turban, crown: () => (TT < 174.9 ? 1 : 0), beard: beardBig('#e8e8ec'), chest: (r) => { ctx.fillStyle = '#d9a441'; ctx.fillRect(-28, 96, 56, 14); } };
const VECINO = { male: 1, skin: '#d9a07a', top: '#c13a2c', sleeve: '#c13a2c', pants: '#5a4a3a', shoes: '#4a3428', brow: '#3a2418', bald: 1, seed: 3.1, beard: stache('#3a2418') };
const PANADERO = { male: 1, skin: '#f0c8a8', top: '#f6f2ea', sleeve: '#f6f2ea', pants: '#6a6a7a', shoes: '#4a3428', brow: '#5a3a24', seed: 3.7, hairFront: chefHat, chest: apron, beard: stache('#5a3a24') };
const ESPOSA = { skin: '#e6b896', top: '#e0a63a', sleeve: '#e0a63a', pants: '#7a3a2a', shoes: '#6a3a22', brow: '#3a2418', seed: 4.3, hairFront: scarf('#d23a32') };
const GUARDIA = { male: 1, skin: '#dcae88', top: '#5a5a6a', sleeve: '#5a5a6a', pants: '#3a3a4a', shoes: '#2a2a33', brow: '#2a1c18', seed: 5.1, hairFront: helmet, beard: stache('#2a1c18') };
const MUJER = { skin: '#e8c0a0', top: '#4f8f4a', sleeve: '#4f8f4a', pants: '#3a5a3a', shoes: '#6a4a2a', brow: '#3a2418', seed: 5.9, hairFront: scarf('#2f6fae') };
const PASTOR = { male: 1, skin: '#d6a07c', top: '#8a6a4a', sleeve: '#8a6a4a', pants: '#5a4a3a', shoes: '#4a3428', brow: '#3a2418', seed: 6.3, hairFront: scarf('#e8e0cc'), beard: beardBig('#4a3020') };
const NINO = { male: 1, skin: '#f0c4a0', top: '#e0a63a', sleeve: '#e0a63a', pants: '#4a5a8a', shoes: '#c86a3a', hairC: '#3a2418', brow: '#3a2418', seed: 6.9, hairFront: P2_CHICO.hairFront };
const ENOJADO = { male: 1, skin: '#d09070', top: '#3a3a3a', sleeve: '#3a3a3a', pants: '#2a2a2a', shoes: '#1a1a1a', brow: '#1a1a1a', seed: 7.7, hairFront: hairShort('#1a1a1a'), beard: beardBig('#1a1a1a') };
const PUEBLO = [VECINO, MUJER, PASTOR, ESPOSA, NINO, GUARDIA, PANADERO];
function PJ(x, C, st, t, s = 1, k = 1) { if (k <= 0) return; p2(x, FL, s * Math.min(1.2, k), C, st, t); }
function leanP(x, a, f) { ctx.save(); ctx.translate(x, FL); ctx.rotate(a); ctx.translate(-x, -FL); f(); ctx.restore(); }
// ---------- genio ----------
function genio(x, y, s, o, t) { // y = punta de la cola
  const g = o.gray ?? 0, a = o.alpha ?? 1, col = lerpC('#ffcf4a', '#9a9aa8', g), dark = lerpC('#e08a1a', '#6a6a78', g), lite = lerpC('#fff0a0', '#d0d0d8', g);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ctx.shadowColor = lerpC('#ffd25a', '#9090a0', g); ctx.shadowBlur = 50 * (1 - g * 0.7);
  const sw = Math.sin(t * 2.1) * 18;
  // cola de humo en espiral
  for (let i = 0; i < 14; i++) { const u = i / 13, yy = -u * 300, xx = Math.sin(u * 5 + t * 3) * 26 * (1 - u) + sw * u, r = 14 + u * 60;
    ctx.beginPath(); ctx.arc(xx, yy, r, 0, Math.PI * 2); ctx.fillStyle = i % 2 ? col : lite; ctx.fill(); }
  ctx.shadowBlur = 0;
  // torso de humo
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(sw, -360, 120, 110, 0, 0, Math.PI * 2); }, col, dark, 14, 12);
  // brazos
  const arm = (side, pose) => { const sh = [sw + side * 100, -400]; let el, hd;
    const P = { down: [[side * 150, -300], [side * 170, -220]], up: [[side * 170, -500], [side * 190, -600]], snap: [[side * 160, -430], [side * 120, -520]], chin: [[side * 120, -330], [side * 40, -470]],
      shrug: [[side * 180, -380], [side * 240, -460]], point: [[side * 200, -420], [side * 300, -430]], write: [[side * 170, -480], [side * 250 + Math.sin(t * 9) * 30, -560 + Math.cos(t * 7) * 20]],
      cross: [[side * 120, -330], [-side * 60, -360]], open: [[side * 190, -420], [side * 280, -470]] }[pose || 'down'];
    el = [sw + P[0][0], P[0][1]]; hd = [sw + P[1][0], P[1][1]];
    p2Limb([sh, el, hd], 42, col); ctx.beginPath(); ctx.arc(hd[0], hd[1], 30, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = P2.ink; ctx.stroke(); };
  arm(-1, o.la); arm(1, o.ra);
  // cabeza
  ctx.translate(sw, -560 + Math.sin(t * 1.6) * 6); ctx.rotate((o.tilt ?? 0) + Math.sin(t * 1.2) * 0.03); ctx.scale(1.15, 1.15);
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, 0, 118, 112, 0, 0, Math.PI * 2); }, col, dark, 16, 12);
  ctx.beginPath(); ctx.moveTo(-30, -108); ctx.quadraticCurveTo(-10, -170 - Math.sin(t * 3) * 10, 30, -150 + Math.sin(t * 2) * 8); ctx.quadraticCurveTo(10, -130, 20, -108); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = P2.ink; ctx.stroke();
  const E = Object.assign({}, P2_EX[o.ex || 'feliz']); E._skin = col; E._male = 1; if (o.sleepy) E.lid = Math.max(E.lid ?? 0, o.sleepy);
  ctx.save(); ctx.scale(1.35, 1.35); for (const sd of [-1, 1]) { p2Eye(sd * 36, -6, 1, E, t + 0.7, 0, sd); p2Brow(sd * 36, -42, 0.9, E.bIn ?? 0, E.bOut ?? 0, sd, dark, 1); } ctx.restore();
  p2Mouth(0, 62, E.mouth, t, o.talk);
  ctx.restore(); }
// ---------- utilería ----------
function lampara(x, y, s, o, t) { ctx.save(); ctx.translate(x + (o.shake ? Math.sin(t * 60) * 6 * o.shake : 0), y); ctx.scale(s, s); ctx.rotate(o.rot ?? 0);
  if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -20, 5, 0, -20, 160); g.addColorStop(0, `rgba(255,210,90,${0.7 * o.glow})`); g.addColorStop(1, 'rgba(255,210,90,0)'); ctx.fillStyle = g; ctx.fillRect(-170, -190, 340, 340); ctx.restore(); }
  const c = o.dirty ? '#8a7a4a' : (o.dark ? '#7a6a4a' : '#e8b440'), d = p2Dark(c, 0.7);
  p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-80, -50, -20, -56); ctx.lineTo(30, -56); ctx.quadraticCurveTo(70, -50, 110, -70); ctx.lineTo(118, -62); ctx.quadraticCurveTo(80, -24, 40, -4); ctx.quadraticCurveTo(0, 6, -70, 0); ctx.closePath(); }, c, d, 8, 8);
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, -66, 30, 14, 0, 0, Math.PI * 2); }, c, d, 4, 4);
  ctx.beginPath(); ctx.arc(-84, -30, 22, -1.6, 1.6, true); ctx.lineWidth = 9; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = c; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-30, 6, 40, 8, 0, 0, Math.PI * 2); ctx.fillStyle = d; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke();
  if (o.dirty) { ctx.fillStyle = 'rgba(70,50,30,0.6)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-50 + i * 14, -30 + (i % 3) * 10, 7, 0, Math.PI * 2); ctx.fill(); } }
  ctx.restore(); }
function coin(x, y, r, rot, a = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a; ctx.beginPath(); ctx.ellipse(0, 0, r, r * (0.35 + 0.65 * Math.abs(Math.cos(rot * 3))), 0, 0, Math.PI * 2); ctx.fillStyle = '#ffcc33'; ctx.fill(); ctx.lineWidth = Math.max(2, r * 0.12); ctx.strokeStyle = '#a8701a'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, r * 0.6, r * 0.6 * (0.35 + 0.65 * Math.abs(Math.cos(rot * 3))), 0, 0, Math.PI * 2); ctx.strokeStyle = '#e0a020'; ctx.lineWidth = Math.max(1.5, r * 0.07); ctx.stroke(); ctx.restore(); }
function coinRain(t, n, rMin = 30, rMax = 70, sp = 900, x0 = -200, x1 = 2120) { for (let i = 0; i < n; i++) { const r = rMin + ((i * 37) % 11) / 10 * (rMax - rMin), x = x0 + ((i * 523) % 1000) / 1000 * (x1 - x0), ph = ((i * 0.6173) % 1);
    const y = ((t * sp * (0.7 + ph * 0.6) + ph * 1800) % 1800) - 300; coin(x, y, r, t * (2 + ph * 3) + i, 1); } }
function goldLayer(h, t) { ctx.save(); ctx.beginPath(); ctx.moveTo(-900, FL - h); for (let x = -900; x <= 2900; x += 60) ctx.lineTo(x, FL - h + Math.sin(x * 0.05) * 10); ctx.lineTo(2900, 1500); ctx.lineTo(-900, 1500); ctx.closePath(); ctx.fillStyle = '#f2b928'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#a8701a'; ctx.stroke(); ctx.clip();
  for (let i = 0; i < 160; i++) coin(((i * 223) % 3800) - 900, FL - h + 10 + ((i * 97) % 600), 26 + (i % 4) * 6, i * 1.3, 1); ctx.restore(); }
function sparkle(x, y, k, col = '#fff6c0') { if (k <= 0 || k >= 1) return; ctx.save(); ctx.translate(x, y); ctx.globalAlpha = 1 - k; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, r0 = 10 + k * 40, r1 = 30 + k * 90; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.stroke(); } ctx.restore(); }
function smoke(x, y, n, t, k, col = 'rgba(255,220,140,0.55)') { ctx.save(); for (let i = 0; i < n; i++) { const u = ((t * 0.5 + i / n) % 1); ctx.globalAlpha = (1 - u) * k; ctx.beginPath(); ctx.arc(x + Math.sin(i * 2.3 + t) * 60 * u, y - u * 420, 30 + u * 110, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); } ctx.restore(); }
function smokeText(txt, x, y, t, t0, g = 0, fs = 64) { const n = Math.floor(clamp((t - t0) / 1.6) * txt.length); if (n <= 0) return; ctx.save(); ctx.font = `900 ${fs}px ${HAND}`; ctx.textAlign = 'center'; ctx.shadowColor = lerpC('#ffcf4a', '#a0a0b0', g); ctx.shadowBlur = 30;
  ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(40,20,10,0.6)'; ctx.strokeText(txt.slice(0, n), x, y); ctx.fillStyle = lerpC('#fff0b0', '#e0e0ea', g); ctx.fillText(txt.slice(0, n), x, y); ctx.restore(); }
function card(x, y, w, h, k, draw, col = '#fff') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBox(-w / 2, -h / 2, w, h, 26, col); draw(); ctx.restore(); }
function cross(x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s); ctx.lineCap = 'round'; for (const [w, c] of [[30, '#2a2030'], [18, '#e0453a']]) { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(-60, -60); ctx.lineTo(60, 60); ctx.moveTo(60, -60); ctx.lineTo(-60, 60); ctx.stroke(); } ctx.restore(); }
function lpHeart(x, y, s, col = '#ff4f6a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -30, -60, 0, -30); ctx.bezierCurveTo(30, -60, 60, -10, 0, 30); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.restore(); }
function hearts(t, x, y, n = 3) { for (let i = 0; i < n; i++) { const u = (t * 0.6 + i / n) % 1; ctx.save(); ctx.globalAlpha = 1 - u; lpHeart(x + Math.sin(i * 3 + t * 2) * 40, y - u * 160, 0.5 + u * 0.3); ctx.restore(); } }
function tears(t, x, y) { for (const sd of [-1, 1]) { const u = (t * 1.5 + (sd + 1) * 0.3) % 1; ctx.beginPath(); ctx.ellipse(x + sd * 46, y + u * 90, 8, 12, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(90,170,255,0.9)'; ctx.fill(); } }
function sack(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-70, 40); ctx.quadraticCurveTo(-90, -50, -30, -60); ctx.lineTo(30, -60); ctx.quadraticCurveTo(90, -50, 70, 40); ctx.quadraticCurveTo(0, 60, -70, 40); ctx.closePath(); }, '#d8b880', '#b8945a', 8, 8); ctx.beginPath(); ctx.moveTo(-30, -60); ctx.lineTo(0, -84); ctx.lineTo(30, -60); ctx.lineWidth = 5; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.restore(); }
function dates(x, y, n = 5) { for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.ellipse(x + (i - n / 2) * 18, y - (i % 2) * 10, 10, 16, 0.4, 0, Math.PI * 2); ctx.fillStyle = '#6a2a1a'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = P2.ink; ctx.stroke(); } }
function shovel(x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = P2.ink; ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(0, 110); ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#8a5a32'; ctx.stroke();
  p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-30, 100); ctx.lineTo(30, 100); ctx.lineTo(24, 160); ctx.quadraticCurveTo(0, 180, -24, 160); ctx.closePath(); }, '#9aa0ae', '#6a7080', 4, 4); ctx.restore(); }
function cart(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); p2Shaded(() => { ctx.beginPath(); ctx.roundRect(-160, -150, 320, 70, 10); }, '#a8703c', '#7a4a2a', 6, 6); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 100, -50, 48, 0, Math.PI * 2); ctx.fillStyle = '#7a4a2a'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.beginPath(); ctx.arc(sd * 100, -50, 10, 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); }
function camel(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ?? 1), s); const c = '#d8a868', d = '#b8884a', hop = o.hop ? Math.abs(Math.sin(t * 9)) * 40 : 0; ctx.translate(0, -hop);
  for (const lx of [-80, -50, 60, 90]) p2Limb([[lx, -150], [lx + Math.sin(t * 9 + lx) * (o.hop ? 20 : 0), -10]], 18, c);
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, -180, 130, 70, 0, 0, Math.PI * 2); }, c, d, 8, 8); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(-10, -250, 60, 50, 0, Math.PI, 0); ctx.closePath(); }, c, d, 6, 6);
  p2Limb([[110, -190], [150, -280], [170, -330]], 34, c); ctx.save(); ctx.translate(190, -340); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, 0, 50, 30, 0.2, 0, Math.PI * 2); }, c, d, 4, 4);
  ctx.beginPath(); ctx.arc(-6, -10, 7, 0, Math.PI * 2); ctx.fillStyle = P2.ink; ctx.fill(); const m = o.talk ? Math.abs(Math.sin(t * 12)) * 14 : 2; ctx.beginPath(); ctx.ellipse(30, 14, 14, m, 0, 0, Math.PI * 2); ctx.fillStyle = '#5a1f2a'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.restore(); ctx.restore(); }
function goat(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ?? 1), s); for (const lx of [-40, -20, 30, 50]) p2Limb([[lx, -70], [lx, -6]], 12, '#f2efe8');
  p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, -90, 75, 42, 0, 0, Math.PI * 2); }, '#f2efe8', '#d0ccc0', 6, 6); ctx.save(); ctx.translate(80, -130 + Math.sin(t * 2) * 4); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, 0, 32, 26, 0.3, 0, Math.PI * 2); }, '#f2efe8', '#d0ccc0', 4, 4);
  ctx.lineWidth = 6; ctx.strokeStyle = '#8a7a6a'; ctx.beginPath(); ctx.moveTo(-6, -20); ctx.quadraticCurveTo(-20, -50, -40, -46); ctx.stroke(); ctx.beginPath(); ctx.arc(8, -4, 5, 0, Math.PI * 2); ctx.fillStyle = P2.ink; ctx.fill(); ctx.beginPath(); ctx.moveTo(10, 22); ctx.lineTo(4, 40); ctx.lineTo(18, 24); ctx.fillStyle = '#d0ccc0'; ctx.fill(); ctx.restore(); ctx.restore(); }
function sheep(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const lx of [-30, 30]) p2Limb([[lx, -50], [lx, -6]], 12, '#3a3a3a'); ctx.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; ctx.moveTo(Math.cos(a) * 50 + 26, -80 + Math.sin(a) * 30); ctx.arc(Math.cos(a) * 50, -80 + Math.sin(a) * 30, 26, 0, Math.PI * 2); }
  ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.beginPath(); ctx.ellipse(66, -96, 20, 24, 0.3, 0, Math.PI * 2); ctx.fillStyle = '#3a3a3a'; ctx.fill(); ctx.restore(); }
function bucket(x, y, fill) { ctx.save(); ctx.translate(x, y); p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-40, -70); ctx.lineTo(40, -70); ctx.lineTo(30, 0); ctx.lineTo(-30, 0); ctx.closePath(); }, '#a8703c', '#7a4a2a', 4, 4); if (fill > 0) { ctx.beginPath(); ctx.ellipse(0, -70 + 4, 36, 8, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.globalAlpha = fill; ctx.fill(); } ctx.restore(); }
function bread(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, 0, 70, 36, 0, 0, Math.PI * 2); }, '#e0a050', '#b87a30', 6, 6); ctx.strokeStyle = '#8a5020'; ctx.lineWidth = 4; for (const dx of [-30, 0, 30]) { ctx.beginPath(); ctx.moveTo(dx - 10, -20); ctx.lineTo(dx + 10, 10); ctx.stroke(); } ctx.restore(); }
function priceTag(x, y, txt, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBox(-110, -40, 220, 80, 16, '#fff6d8'); kdText(txt, 0, 18, 50, '#c13a2c'); ctx.restore(); }
function flowers(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 5; ctx.strokeStyle = '#3a8a3a'; for (const a of [-0.4, 0, 0.4]) { ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(Math.sin(a) * 60, -40); ctx.stroke(); } [['#ff5a7a', -24, -46], ['#ffd23f', 0, -60], ['#7a5ad0', 24, -46]].forEach(([c, fx, fy]) => { ctx.beginPath(); ctx.arc(fx, fy, 18, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke(); }); ctx.restore(); }
function sandal(x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, 0, 50, 22, 0, 0, Math.PI * 2); }, '#a8703c', '#7a4a2a', 4, 4); ctx.lineWidth = 6; ctx.strokeStyle = '#5a3420'; ctx.beginPath(); ctx.moveTo(-10, -20); ctx.lineTo(10, 20); ctx.stroke(); ctx.restore(); }
function well(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, -60, 130, 36, 0, 0, Math.PI * 2); ctx.lineTo(130, 0); ctx.ellipse(0, 0, 130, 36, 0, 0, Math.PI); ctx.lineTo(-130, -60); }, '#a8865e', '#7a5a3c', 6, 6);
  ctx.beginPath(); ctx.ellipse(0, -60, 104, 24, 0, 0, Math.PI * 2); ctx.fillStyle = '#1a1008'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.restore(); }
function lightBurst(x, y, k, col = '255,210,90') { if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 10, x, y, 1400 * k); g.addColorStop(0, `rgba(${col},${0.85 * k})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1800); ctx.restore(); }
function cloud(x, y, s, t, rain) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (rain) { ctx.strokeStyle = 'rgba(80,150,255,0.8)'; ctx.lineWidth = 5; for (let i = 0; i < 18; i++) { const yy = ((t * 900 + i * 97) % 400); ctx.beginPath(); ctx.moveTo(-120 + i * 14, 40 + yy); ctx.lineTo(-126 + i * 14, 70 + yy); ctx.stroke(); } }
  ctx.beginPath(); for (const [cx, cy, r] of [[-80, 0, 60], [0, -30, 80], [80, 0, 60], [0, 20, 70]]) { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, Math.PI * 2); } ctx.fillStyle = '#8a96a8'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.restore(); }
function water(h, x0, x1) { ctx.save(); ctx.fillStyle = 'rgba(80,150,230,0.7)'; ctx.fillRect(x0, FL - h, x1 - x0, h + 200); ctx.strokeStyle = '#2a5aa0'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, FL - h); ctx.lineTo(x1, FL - h); ctx.stroke(); ctx.restore(); }
function counterTxt(txt, x, y, fs, col) { kdText(txt, x, y, fs, col, { stroke: '#2a2030', sw: 10 }); }
// ---------- fondos ----------
function plate(name, night = 0, tint) { ctx.fillStyle = '#2a1a10'; ctx.fillRect(-900, -500, 3800, 1800); { const K = 1.6; ctx.save(); ctx.translate(960, 925); ctx.scale(K, K); ctx.translate(-960, -925); ctx.drawImage(asset(name + '.jpg'), -480, -270, 2880, 1620); ctx.restore(); }
  if (night) { ctx.fillStyle = `rgba(16,20,60,${night})`; ctx.fillRect(-900, -500, 3800, 1800); }
  if (tint) { ctx.fillStyle = tint; ctx.fillRect(-900, -500, 3800, 1800); } }
const bgPueblo = (t) => { plate('pueblo'); dust(t, 0, 1920, 600, FL); };
const bgPuebloNoche = (t) => { plate('pueblo', 0.6); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc((i * 263) % 1920, (i * 131) % 380 - 100, 3, 0, Math.PI * 2); ctx.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 2 + i)})`; ctx.fill(); } ctx.restore(); };
const bgMercado = (t) => { plate('mercado'); dust(t, 0, 1920, 600, FL); };
const bgPozo = (t) => plate('pozo');
const bgCasa = (t) => plate('casa');
const bgCasaNoche = (t) => plate('casa', 0.45);
const bgAzotea = (t) => plate('azotea');
const bgOro = (t) => { const g = ctx.createRadialGradient(960, 500, 50, 960, 500, 1300); g.addColorStop(0, '#fff2c0'); g.addColorStop(1, '#e8a020'); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1800); };
const bgPapel = (t) => { ctx.fillStyle = '#f2e6cc'; ctx.fillRect(-900, -500, 3800, 1800); };
const bgNada = (t) => { ctx.fillStyle = '#0b0a14'; ctx.fillRect(-900, -500, 3800, 1800); };
function shot(t0, bg, c0, c1, fn) { S.push([t0, bg, c0, c1, fn]); }
