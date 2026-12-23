// ===================== Strange — personajes, utilería y fondos =====================
const C_SUIT = { top: '#2c3446', sleeve: '#2c3446', pants: '#232a38', shoes: '#2a1c16', hair: 'spikyS', glasses: 1, goatee: 1, inner: '#e8ecf4', seed: 0.9 };
const C_GOWN = { top: '#a9c8e8', sleeve: '#a9c8e8', pants: '#a9c8e8', shoes: '#eef0f4', hair: 'spikyS', glasses: 1, goatee: 1, glove: '#ffffff', shakeH: 3, seed: 0.9 };
const C_POOR = { top: '#7a7f8c', sleeve: '#7a7f8c', pants: '#4a4f5c', shoes: '#5a4a3a', hair: 'spikyS', glasses: 1, goatee: 1, shakeH: 3, seed: 0.9 };
const C_TRAIN = { top: '#d8c39a', sleeve: '#d8c39a', pants: '#b8a07a', shoes: '#7a5a3a', hair: 'spikyS', glasses: 1, goatee: 1, belt: '#8a6a4a', shakeH: 2, seed: 0.9 };
const C_SORC = { top: '#22336e', sleeve: '#22336e', pants: '#1b2752', shoes: '#3a2418', hair: 'spikyS', glasses: 1, goatee: 1, belt: '#c99a3a', top2: '#2d4590', shakeH: 1.5, seed: 0.9 };
const C_MAES = { top: '#e0a63a', sleeve: '#e0a63a', pants: '#c98a2a', shoes: '#7a5a3a', skirt: '#d8962a', hair: 'none', seed: 5.2 };
const C_MONK = { top: '#b8452e', sleeve: '#b8452e', pants: '#8a3424', shoes: '#5a3a2a', hair: 'short', hairC: '#2b1b12', seed: 6.1 };
const C_WHEEL = { top: '#e0b25a', sleeve: '#e0b25a', pants: '#5a6a8a', shoes: '#3a2a20', hair: 'curly', hairC: '#3a2418', seed: 7.3 };
const C_COP = { top: '#2f4f8a', sleeve: '#2f4f8a', pants: '#1f2a44', shoes: '#151515', hair: 'cap', capC: '#1f2a44', seed: 8.2 };
const C_COL = { top: '#ffffff', sleeve: '#ffffff', pants: '#3c4a6e', shoes: '#2a1c16', hair: 'short', hairC: '#6a4a2a', seed: 9.1 };
const C_DARK = { top: '#2a1f3a', sleeve: '#2a1f3a', pants: '#1a1428', shoes: '#120e1c', hair: 'short', hairC: '#120e1c', seed: 4.7 };
const C_RIOS2 = { top: '#ffffff', sleeve: '#ffffff', pants: '#5aa877', shoes: '#eef0f4', hair: 'bun', hairC: '#3a2418', seed: 2.4 };

function str(x, y, s, p, o, t, flip = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1); cuChar(0, 0, s, p, o, t); ctx.restore(); }
function sorc(x, y, s, p, t, flip = 1, amu = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1); cape(0, 0, s, '#c8342e', t); cuChar(0, 0, s, p, C_SORC, t);
  ctx.save(); ctx.scale(s, s); kdPoly([[-46, -292], [-20, -250], [0, -292]], '#c8342e', { line: CU.ink, w: 5 }); kdPoly([[46, -292], [20, -250], [0, -292]], '#c8342e', { line: CU.ink, w: 5 }); if (amu) amulet(0, -232, 0.7, t); ctx.restore(); ctx.restore(); }
function amulet(x, y, k, t, glow = 0.5) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBall(0, 0, 26, '#c99a3a'); cuBall(0, 0, 17, '#2fbf6a'); kdCirc(0, 0, 7, '#0f3a22');
  if (glow > 0) { ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 70); g.addColorStop(0, `rgba(80,255,140,${0.55 * glow * (0.8 + 0.2 * Math.sin(t * 4))})`); g.addColorStop(1, 'rgba(80,255,140,0)'); ctx.fillStyle = g; ctx.fillRect(-80, -80, 160, 160); } ctx.restore(); }
function maestra(x, y, s, p, t, flip = 1) { str(x, y, s, p, C_MAES, t, flip); ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s); kdPoly([[-50, -290], [50, -290], [36, -150], [-36, -150]], 'rgba(200,120,30,0.45)'); ctx.restore(); }
function darkMan(x, y, s, p, t, flip = 1) { str(x, y, s, { ...p, mood: 'angry' }, C_DARK, t, flip); ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s); const hy = -294 - 56;
  for (const sd of [-1, 1]) { cuBlob(sd * 22, hy, 15, 19, '#0a0612', { line: false }); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(sd * 22, hy, 2, sd * 22, hy, 40); g.addColorStop(0, 'rgba(160,60,255,0.6)'); g.addColorStop(1, 'rgba(160,60,255,0)'); ctx.fillStyle = g; ctx.fillRect(sd * 22 - 40, hy - 40, 80, 80); ctx.restore(); }
  ctx.restore(); }

// ---------- effects ----------
function portal(x, y, r, t, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r * 0.94, 0, TAU); ctx.fillStyle = 'rgba(255,190,90,0.18)'; ctx.fill(); ctx.restore();
  ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 90; i++) { const a = i / 90 * TAU + t * 2.2, rr2 = r + Math.sin(i * 7.3 + t * 9) * 8; const px = Math.cos(a) * rr2, py = Math.sin(a) * rr2;
    kdLine([[px, py], [px + Math.cos(a + 1.5) * 18, py + Math.sin(a + 1.5) * 18]], 4, i % 3 ? '#ffb347' : '#fff1a8'); }
  const R = rr(9); for (let i = 0; i < 26; i++) { const a = R() * TAU, u = (t * 1.4 + R()) % 1; ctx.globalAlpha = 1 - u; kdCirc(Math.cos(a) * (r + u * 90), Math.sin(a) * (r + u * 90) + u * 40, 3, '#ffcf6a'); } ctx.restore(); }
function shieldMagic(x, y, r, t, k = 1, col = '#ff9a2a') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(t * 0.8); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18;
  ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, TAU); ctx.stroke();
  ctx.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * TAU * 2; i ? ctx.lineTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78) : ctx.moveTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78); } ctx.stroke(); ctx.restore(); }
function rain(t, a = 1) { DEFER.push(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.5 * a; ctx.strokeStyle = '#cfe3ff'; ctx.lineWidth = 2; const R = rr(4);
  for (let i = 0; i < 160; i++) { const x = R() * W * 1.2 - 100, sp = 900 + R() * 600, y = ((R() * H + t * sp) % (H + 100)) - 50; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 34); ctx.stroke(); } ctx.restore(); }); }
function snow(t, a = 1, wind = 1) { DEFER.push(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#ffffff'; const R = rr(6);
  for (let i = 0; i < 140; i++) { const sp = 80 + R() * 140, x = ((R() * W - t * 260 * wind) % W + W) % W, y = (R() * H + t * sp) % H, r = 2 + R() * 4; ctx.globalAlpha = a * (0.4 + R() * 0.5); ctx.beginPath(); ctx.arc(x + Math.sin(t * 2 + i) * 8, y, r, 0, TAU); ctx.fill(); } ctx.restore(); }); }
function vignette(a = 0.35, col = '20,40,50') { DEFER.push(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H); v.addColorStop(0, `rgba(${col},0)`); v.addColorStop(1, `rgba(${col},${a})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); ctx.restore(); }); }
function fadeBlack(t, t0, d = 0.6, inv = 0) { let u = clamp((t - t0) / d); if (inv) u = 1 - u; if (u <= 0) return; DEFER.push(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); }
function bigText(txt, x, y, k, col = '#fff', fs = 120) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); kdText(txt, 0, 0, fs, col, { stroke: '#1f2b52', sw: 14 }); ctx.restore(); }
function bandage(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cuBox(-60, -40, 120, 80, 30, '#ffffff'); for (let i = 0; i < 4; i++) kdLine([[-50, -26 + i * 18], [50, -20 + i * 18]], 3, '#c9ccd6'); for (let i = 0; i < 3; i++) kdCirc(-30 + i * 30, 0, 6, '#9aa3b2'); ctx.restore(); }

// ---------- vehicles ----------
function car(x, y, s, col, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.d ?? 1), s); if (o.rot) ctx.rotate(o.rot);
  cuBox(-200, -120, 400, 80, 30, col); kdPoly([[-110, -118], [-60, -190], [80, -190], [130, -118]], col, { line: CU.ink, w: 7 }); kdPoly([[-90, -122], [-52, -178], [20, -178], [20, -122]], o.dark ? '#121722' : '#9fd4ff', { line: CU.ink, w: 5 }); kdPoly([[34, -122], [34, -178], [74, -178], [110, -122]], o.dark ? '#121722' : '#9fd4ff', { line: CU.ink, w: 5 });
  for (const wx of [-120, 120]) { cuBall(wx, -40, 40, '#22232a'); cuBall(wx, -40, 18, '#9aa3b2'); }
  if (o.lights) { cuBall(194, -88, 12, '#fffbe0'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(200, -90, 900, -90); g.addColorStop(0, `rgba(255,250,210,${0.7 * o.lights})`); g.addColorStop(1, 'rgba(255,250,210,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(200, -100); ctx.lineTo(900, -220); ctx.lineTo(900, 60); ctx.lineTo(200, -76); ctx.closePath(); ctx.fill(); ctx.restore(); }
  else cuBall(194, -88, 10, '#8a8a7a'); cuBall(-196, -88, 9, '#c23b3b');
  if (o.phone) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(-20, -150, 4, -20, -150, 60); g.addColorStop(0, 'rgba(140,200,255,0.7)'); g.addColorStop(1, 'rgba(140,200,255,0)'); ctx.fillStyle = g; ctx.fillRect(-80, -210, 120, 120); ctx.restore(); }
  ctx.restore(); }

// ---------- backgrounds ----------
function wallTiles(c1, c2, step = 90, lineC = 'rgba(255,255,255,0.3)', top = 0, bot = FL) { ctx.save(); const g = ctx.createLinearGradient(0, top, 0, bot); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, bot + 500);
  if (step) { ctx.strokeStyle = lineC; ctx.lineWidth = 2; for (let x = -900; x < 2900; x += step) { ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bot); ctx.stroke(); } } ctx.restore(); }
function floor(c1, c2, lines = 1) { ctx.save(); const g = ctx.createLinearGradient(0, FL, 0, 1300); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-900, FL, 3800, 600);
  if (lines) { ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 2; for (let x = -900; x < 2900; x += 160) { ctx.beginPath(); ctx.moveTo(x, FL); ctx.lineTo(x + (x - 960) * 0.35, 1300); ctx.stroke(); } } ctx.restore(); }
function skyline(t, y0, cols, night = 1) { const R = rr(12); for (let L = 0; L < 2; L++) { let x = -900; while (x < 2900) { const w = 80 + R() * 120, h = 120 + R() * (L ? 260 : 380); ctx.save(); ctx.fillStyle = cols[L]; ctx.fillRect(x, y0 - h + L * 60, w, h + 400); ctx.restore();
  if (night) for (let wy = y0 - h + L * 60 + 20; wy < y0 + L * 60 - 10; wy += 34) for (let wx = x + 12; wx < x + w - 14; wx += 26) { const on = Math.sin(wx * 13.1 + wy * 7.7 + Math.floor(t * 0.5 + wx) * 0.3) > 0.2; if (on) { ctx.save(); ctx.fillStyle = L ? '#ffe9a8' : 'rgba(255,233,168,0.55)'; ctx.fillRect(wx, wy, 12, 16); ctx.restore(); } }
  x += w + 10; } } }

function bgApt(t, night = 1) { wallTiles('#2a2f45', '#1d2236', 0); floor('#5a4a3e', '#3d3129', 0);
  // huge window with city + river
  cuBox(160, 80, 1400, 700, 10, '#11151f'); ctx.save(); ctx.beginPath(); ctx.rect(170, 90, 1380, 680); ctx.clip(); const sg = ctx.createLinearGradient(0, 90, 0, 770); sg.addColorStop(0, night ? '#1a2350' : '#8ec5ff'); sg.addColorStop(1, night ? '#6a4a8a' : '#cfe9ff'); ctx.fillStyle = sg; ctx.fillRect(170, 90, 1380, 680);
  if (night) { const R = rr(2); for (let i = 0; i < 60; i++) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + i); kdCirc(170 + R() * 1380, 100 + R() * 250, 2, '#fff'); } ctx.globalAlpha = 1; cuBall(1380, 190, 40, '#fff6cf'); }
  skyline(t, 620, night ? ['#2a2f55', '#1b1f3a'] : ['#7f9cc0', '#5a7aa0'], night);
  ctx.fillStyle = night ? '#2a3a6a' : '#5aa0d8'; ctx.fillRect(170, 690, 1380, 90); for (let i = 0; i < 14; i++) { ctx.globalAlpha = 0.5; ctx.fillStyle = '#ffe9a8'; ctx.fillRect(200 + i * 98 + Math.sin(t + i) * 10, 712 + (i % 3) * 18, 40, 4); } ctx.restore();
  for (let x = 170; x < 1550; x += 345) kdLine([[x, 90], [x, 770]], 8, '#11151f');
  // floor lamp, sofa, plant, watch case
  kdLine([[1700, 380], [1700, FL]], 8, '#c9a35a'); kdPoly([[1640, 380], [1760, 380], [1730, 300], [1670, 300]], '#f3e3b8', { line: CU.ink, w: 5 }); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(1700, 360, 10, 1700, 420, 360); lg.addColorStop(0, 'rgba(255,220,150,0.45)'); lg.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = lg; ctx.fillRect(1300, 0, 800, 1000); ctx.restore();
  cuBox(-200, FL - 200, 340, 200, 40, '#6a3a3a'); cuBox(-180, FL - 260, 300, 90, 40, '#7a4545');
  cuBox(1830, FL - 120, 90, 120, 14, '#c9a35a'); for (let i = 0; i < 5; i++) cuBlob(1875 + Math.sin(i * 1.3) * 50, FL - 200 - i * 26 + Math.sin(t + i) * 3, 40, 18, '#3f8a4a', { rot: i - 2 });
  cuBox(1180, FL - 330, 420, 330, 12, '#3a2a22'); cuBox(1200, FL - 310, 380, 200, 8, 'rgba(180,210,240,0.25)'); for (let i = 0; i < 6; i++) { const wx = 1235 + (i % 3) * 120, wy = FL - 270 + Math.floor(i / 3) * 90; cuBall(wx, wy, 22, '#d9d9e0'); kdCirc(wx, wy, 14, i % 2 ? '#1f2a52' : '#1a1a1a'); kdLine([[wx, wy], [wx + Math.cos(t * (1 + i * 0.3)) * 10, wy + Math.sin(t * (1 + i * 0.3)) * 10]], 2, '#ffd23f'); }
  vignette(0.4, '10,10,30'); }

function bgHall(t, nt = 0) { wallTiles('#eaf2f4', '#cfe0e4', 0); ctx.save(); ctx.fillStyle = '#8fbfd0'; ctx.fillRect(-900, FL - 150, 3800, 150); ctx.fillStyle = '#5a9ab0'; ctx.fillRect(-900, FL - 156, 3800, 10); ctx.restore(); floor('#c9d6dc', '#9fb0b8');
  for (let x = -600; x < 2800; x += 520) { cuBox(x, 360, 200, 565, 8, '#b8d0e0'); cuBox(x + 40, 400, 120, 100, 6, '#7fb0d0'); kdRR(x + 160, 640, 14, 50, 6, '#6a7a8a'); kdText(String(200 + Math.round((x + 600) / 520)), x + 100, 330, 30, '#3a5a7a'); }
  for (let x = -700; x < 2900; x += 380) { const fl = Math.sin(t * 30 + x) > 0.97 ? 0.4 : 1; ctx.save(); ctx.globalAlpha = fl; ctx.fillStyle = '#ffffff'; ctx.fillRect(x, 20, 220, 18); ctx.restore(); }
  cuBox(250, 120, 330, 70, 14, '#2f6fae'); kdText('URGENCIAS →', 415, 156, 30, '#fff');
  cuBox(1500, FL - 140, 260, 60, 14, '#d6dde6'); kdLine([[1530, FL - 80], [1530, FL]], 8, '#8f98a8'); kdLine([[1730, FL - 80], [1730, FL]], 8, '#8f98a8');
  cuBox(-80, 380, 160, 220, 10, '#f4f4f4'); kdText('LAVE SUS', 0, 440, 22, '#2f6fae'); kdText('MANOS', 0, 470, 22, '#2f6fae'); cuBall(0, 540, 30, '#7fc4f2');
  if (nt) night(0.3); vignette(0.25); }

function bgRoad(t, o = {}) { const day = o.day, cx = cuCamX(t);
  ctx.save(); const g = ctx.createLinearGradient(0, -500, 0, 900); g.addColorStop(0, day ? '#9cc4e8' : '#0b1026'); g.addColorStop(1, day ? '#dfe8ee' : '#2a2850'); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1800); ctx.restore();
  // mountains
  for (const [y, c, par] of [[520, day ? '#8aa0b8' : '#1c2142', 0.2], [620, day ? '#6a8aa0' : '#161a36', 0.4]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-900, 1300); for (let x = -900; x <= 2900; x += 60) ctx.lineTo(x, y - Math.abs(Math.sin((x + cx * par) * 0.003)) * 260 - Math.sin(x * 0.011) * 30); ctx.lineTo(2900, 1300); ctx.fill(); }
  if (!day) { const lg = Math.sin(t * 0.7) > 0.985; if (lg) DEFER.push(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.35; ctx.fillStyle = '#dfe8ff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); }
  // pine silhouettes
  const R = rr(3); for (let i = 0; i < 26; i++) { const x = -800 + i * 150 + R() * 60, h = 120 + R() * 120; kdPoly([[x, 760], [x + 40, 760 - h], [x + 80, 760]], day ? '#3f6a4a' : '#0f1a22'); }
  // cliff edge + road
  ctx.save(); ctx.fillStyle = day ? '#6a6a72' : '#22242e'; ctx.fillRect(-900, 780, 3800, 200); ctx.fillStyle = day ? '#4a4a52' : '#15161e'; ctx.fillRect(-900, 980, 3800, 400); ctx.restore();
  ctx.save(); ctx.setLineDash([60, 50]); ctx.strokeStyle = day ? '#f4f4f4' : '#d8d08a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-900, 880); ctx.lineTo(2900, 880); ctx.stroke(); ctx.restore();
  // guard rail (broken near x 1500 if o.broken)
  for (let x = -880; x < 2900; x += 120) { if (o.broken && x > 1380 && x < 1700) continue; kdLine([[x, 790], [x, 750]], 8, '#9aa3b2'); }
  ctx.save(); ctx.strokeStyle = '#b8c0cc'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-900, 755); ctx.lineTo(o.broken ? 1400 : 2900, 755); if (o.broken) { ctx.moveTo(1690, 760); ctx.lineTo(2900, 755); } ctx.stroke(); ctx.restore();
  if (o.broken) { kdLine([[1400, 755], [1450, 830]], 10, '#b8c0cc'); kdLine([[1690, 760], [1640, 840]], 10, '#b8c0cc'); }
  // curve sign
  kdLine([[300, 750], [300, 600]], 8, '#9aa3b2'); kdPoly([[300, 520], [370, 590], [300, 660], [230, 590]], '#ffd23f', { line: CU.ink, w: 5 }); kdText('↱', 300, 592, 50, '#1d1a22');
  if (!day) { night(0.15); rain(t, 1); vignette(0.5, '0,0,10'); } else vignette(0.2); }

function bgHospRoom(t, mood = 0) { wallTiles('#dfeaf0', '#c4d6de', 0); floor('#b9c8cf', '#93a6ae');
  cuBox(1260, 160, 460, 360, 12, '#e8eef2'); ctx.save(); const wg = ctx.createLinearGradient(0, 180, 0, 500); wg.addColorStop(0, mood ? '#5a6a8a' : '#9cd0f0'); wg.addColorStop(1, mood ? '#3a4a6a' : '#d8eefa'); ctx.fillStyle = wg; ctx.fillRect(1280, 180, 420, 320); ctx.restore();
  kdLine([[1490, 180], [1490, 500]], 8, '#e8eef2'); for (let i = 0; i < 3; i++) cuBlob(1350 + i * 120 + Math.sin(t * 0.2 + i) * 30, 250 + i * 20, 50, 18, 'rgba(255,255,255,0.7)', { line: false });
  cuBox(1240, 150, 40, 400, 12, '#7fb0c8'); cuBox(1700, 150, 40, 400, 12, '#7fb0c8');
  kdLine([[300, 260], [300, FL]], 8, '#9aa3b2'); cuBox(220, 200, 160, 120, 14, '#3a4150'); ctx.save(); ctx.fillStyle = '#0b1418'; ctx.fillRect(234, 214, 132, 92); ctx.restore(); ecg(238, 220, 124, 80, t, 72);
  cuBox(1820, FL - 200, 160, 200, 10, '#e8dccb'); cuBox(1840, FL - 280, 40, 80, 8, '#ffd23f'); for (let i = 0; i < 3; i++) cuBall(1900 + i * 24, FL - 230 - Math.abs(Math.sin(i)) * 10, 14, ['#ef5b4c', '#ffd23f', '#d65a8a'][i]);
  vignette(0.25); }

function bgRented(t) { wallTiles('#6a6150', '#4a4236', 0); floor('#4a3a2e', '#2e241c', 0);
  ctx.save(); ctx.globalAlpha = 0.3; for (let i = 0; i < 7; i++) cuBlob(200 + i * 260, 300 + (i % 3) * 120, 60, 40, '#3a3228', { line: false }); ctx.restore();
  cuBox(1300, 200, 300, 260, 8, '#3a3228'); ctx.save(); ctx.fillStyle = '#2a3348'; ctx.fillRect(1316, 216, 268, 228); ctx.restore(); kdLine([[1450, 216], [1450, 444]], 6, '#3a3228'); ctx.save(); ctx.beginPath(); ctx.rect(1316, 216, 268, 228); ctx.clip(); ctx.strokeStyle = 'rgba(200,220,255,0.5)'; for (let i = 0; i < 30; i++) { const x = 1316 + (i * 37) % 268, y = 216 + ((i * 53 + t * 300) % 228); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 14); ctx.stroke(); } ctx.restore();
  const sw = Math.sin(t * 1.2) * 0.12; ctx.save(); ctx.translate(960, 0); ctx.rotate(sw); kdLine([[0, 0], [0, 230]], 4, '#1a1a1a'); cuBall(0, 250, 22, '#fff4b8'); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 250, 10, 0, 330, 700); g.addColorStop(0, 'rgba(255,230,150,0.45)'); g.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = g; ctx.fillRect(-900, 0, 1800, 1100); ctx.restore();
  cuBox(200, FL - 80, 520, 80, 18, '#8a8a9a'); cuBox(220, FL - 110, 160, 40, 18, '#cfcfd8');
  for (let i = 0; i < 4; i++) cuBox(1680 + i * 40, FL - 40 - (i % 2) * 20, 36, 40, 6, '#9a7a5a');
  vignette(0.55, '10,5,0'); }

function bgWaiting(t) { wallTiles('#e8eef0', '#d0dce0', 0); floor('#c0ccd0', '#9aa8ae');
  for (let i = 0; i < 6; i++) { const x = 160 + i * 150; cuBox(x, FL - 150, 120, 30, 10, '#4f8fe0'); cuBox(x, FL - 230, 120, 90, 14, '#4f8fe0'); kdLine([[x + 20, FL - 120], [x + 20, FL]], 6, '#6a7a8a'); kdLine([[x + 100, FL - 120], [x + 100, FL]], 6, '#6a7a8a'); }
  cuBox(1240, 150, 380, 220, 14, '#22262e'); ctx.save(); ctx.fillStyle = '#3a6a9a'; ctx.fillRect(1256, 166, 348, 188); ctx.restore(); kdText('TURNO', 1430, 210, 34, '#fff'); kdText(String(40 + Math.floor(t / 4) % 9), 1430, 280, 70, '#ffd23f');
  cuBox(1750, FL - 300, 200, 300, 10, '#7fbf8a'); for (let i = 0; i < 4; i++) cuBlob(1850 + Math.sin(i) * 60, FL - 360 - i * 30 + Math.sin(t + i) * 3, 50, 22, '#3f8a4a', { rot: i });
  cuBall(1100, 160, 50, '#fff'); kdLine([[1100, 160], [1100 + Math.cos(t) * 34, 160 + Math.sin(t) * 34]], 4, '#ef5b4c'); vignette(0.2); }

function bgNepal(t, alley = 0) { const g0 = ctx.createLinearGradient(0, -500, 0, 800); g0.addColorStop(0, '#7fb8e8'); g0.addColorStop(1, '#f2d8b8'); ctx.fillStyle = g0; ctx.fillRect(-900, -500, 3800, 1800);
  ctx.fillStyle = '#e8eef6'; ctx.beginPath(); ctx.moveTo(-900, 600); for (let x = -900; x <= 2900; x += 80) ctx.lineTo(x, 420 - Math.abs(Math.sin(x * 0.0021)) * 330); ctx.lineTo(2900, 600); ctx.fill();
  ctx.fillStyle = '#b8c8dc'; ctx.beginPath(); ctx.moveTo(-900, 650); for (let x = -900; x <= 2900; x += 80) ctx.lineTo(x, 560 - Math.abs(Math.sin(x * 0.004 + 1)) * 180); ctx.lineTo(2900, 650); ctx.fill();
  const R = rr(8); for (let i = 0; i < 12; i++) { const x = -700 + i * 300, h = 260 + R() * 200, c = ['#c8643a', '#d89a4a', '#a85a3a', '#e0b070'][i % 4]; cuBox(x, FL - h, 260, h, 6, c); kdPoly([[x - 20, FL - h], [x + 130, FL - h - 70], [x + 280, FL - h]], '#6a3a2a', { line: CU.ink, w: 5 });
    for (let k = 0; k < 2; k++) cuBox(x + 40 + k * 120, FL - h + 60, 60, 70, 6, '#3a2a22'); if (!alley || i % 2) cuBox(x + 90, FL - 150, 80, 150, 6, '#5a3a2a'); }
  // prayer flags waving
  for (let s0 = 0; s0 < 2; s0++) { const y0 = 230 + s0 * 90; for (let i = 0; i < 40; i++) { const x = -800 + i * 95, y = y0 + Math.sin(i * 0.4) * 40, c = ['#4f8fe0', '#ffffff', '#ef5b4c', '#4fbf6a', '#ffd23f'][i % 5]; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 3 + i) * 0.15); cuBox(-22, 0, 44, 56, 4, c); ctx.restore(); } }
  floor('#c8a878', '#9a7a5a', 0); if (alley) { night(0.25); } vignette(0.25, '40,20,0'); }

function bgMonastery(t, nightM = 0) { wallTiles(nightM ? '#3a2030' : '#8a2f26', nightM ? '#2a1420' : '#6a2018', 0); floor(nightM ? '#3a2a22' : '#9a6a3a', nightM ? '#22180f' : '#6a4422', 0);
  // window to mountains
  cuBox(660, 140, 600, 460, 30, '#c99a3a'); ctx.save(); ctx.beginPath(); ctx.roundRect(680, 160, 560, 420, 24); ctx.clip(); const g = ctx.createLinearGradient(0, 160, 0, 580); g.addColorStop(0, nightM ? '#141a3a' : '#9cc4f0'); g.addColorStop(1, nightM ? '#3a2a5a' : '#f2d8c8'); ctx.fillStyle = g; ctx.fillRect(680, 160, 560, 420);
  ctx.fillStyle = nightM ? '#5a6a8a' : '#ffffff'; ctx.beginPath(); ctx.moveTo(680, 580); for (let x = 680; x <= 1240; x += 40) ctx.lineTo(x, 470 - Math.abs(Math.sin(x * 0.01)) * 180); ctx.lineTo(1240, 580); ctx.fill(); if (nightM) cuBall(1120, 240, 30, '#fff6cf'); ctx.restore();
  // columns
  for (const x of [200, 520, 1400, 1720]) { cuBox(x - 45, 60, 90, FL - 60, 10, '#b8342a'); cuBox(x - 60, 40, 120, 40, 8, '#c99a3a'); cuBox(x - 60, FL - 40, 120, 40, 8, '#c99a3a'); for (let y = 140; y < FL - 60; y += 160) kdLine([[x - 40, y], [x + 40, y]], 4, 'rgba(255,210,120,0.5)'); }
  // lanterns swinging
  for (const x of [360, 1560]) { const a = Math.sin(t * 1.3 + x) * 0.08; ctx.save(); ctx.translate(x, 0); ctx.rotate(a); kdLine([[0, 0], [0, 160]], 4, '#3a2418'); cuBox(-34, 160, 68, 90, 20, '#ef5b4c'); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(0, 205, 6, 0, 205, 200); lg.addColorStop(0, 'rgba(255,170,80,0.45)'); lg.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = lg; ctx.fillRect(-200, 0, 400, 420); ctx.restore(); }
  // candles + incense smoke
  for (let i = 0; i < 6; i++) { const x = 760 + i * 80; cuBox(x - 8, FL - 70, 16, 70, 4, '#f4ead8'); const f = 1 + Math.sin(t * 14 + i) * 0.15; cuBlob(x, FL - 84, 7 * f, 14 * f, '#ffcf4a', { line: false }); }
  ctx.save(); for (let i = 0; i < 8; i++) { const u = (t * 0.15 + i / 8) % 1; ctx.globalAlpha = (1 - u) * 0.25; cuBlob(1000 + Math.sin(t + i * 2) * 40 + u * 40, FL - 120 - u * 500, 30 + u * 60, 16 + u * 30, '#ffffff', { line: false }); } ctx.restore();
  cuBox(-200, FL - 30, 2400, 30, 0, nightM ? '#2a1a12' : '#c99a3a'); vignette(nightM ? 0.55 : 0.3, '30,10,0'); }

function bgAstral(t) { const g = ctx.createRadialGradient(960, 500, 50, 960, 500, 1400); g.addColorStop(0, '#5a2a9a'); g.addColorStop(0.5, '#22104a'); g.addColorStop(1, '#070316'); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1800);
  const R = rr(1); for (let i = 0; i < 140; i++) { const x = -800 + R() * 3600, y = -400 + R() * 1500, b = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.save(); ctx.globalAlpha = b; kdCirc(x, y, 1.5 + R() * 3 * (1 + 0.4 * Math.sin(t * 3 + i)), '#ffffff'); ctx.restore(); }
  // folding city strips
  for (let k = 0; k < 3; k++) { ctx.save(); ctx.translate(960, 540); ctx.rotate(t * 0.15 * (k % 2 ? -1 : 1) + k * 2.1); ctx.translate(0, -420 - k * 60); ctx.scale(1, Math.sin(t * 0.8 + k) * 0.5 + 0.7);
    for (let i = -8; i < 8; i++) { const h = 60 + Math.abs(Math.sin(i * 1.7 + k)) * 140; cuBox(i * 90, -h, 80, h, 4, ['#7a5ad0', '#4fb0e0', '#e06ab0'][k]); } ctx.restore(); }
  // eyes in the dark
  for (const [x, y, s] of [[260, 200, 1], [1700, 260, 0.8], [1500, 820, 0.6]]) { const bl = Math.sin(t * 0.9 + x) > 0.95 ? 0.15 : 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * bl); cuBlob(0, 0, 90, 46, '#f4e8ff', { w: 6 }); cuBall(Math.sin(t + x) * 20, 0, 30, '#ffb347'); kdCirc(Math.sin(t + x) * 20, 0, 14, '#120a1e'); ctx.restore(); }
  vignette(0.5, '5,0,20'); }

function bgSnow(t) { const g = ctx.createLinearGradient(0, -500, 0, 900); g.addColorStop(0, '#5a7aa8'); g.addColorStop(1, '#d8e4f0'); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1800);
  for (const [y, c, a] of [[700, '#c8d6e8', 300], [820, '#e8f0f8', 160]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-900, 1300); for (let x = -900; x <= 2900; x += 60) ctx.lineTo(x, y - Math.abs(Math.sin(x * 0.0026 + a)) * a); ctx.lineTo(2900, 1300); ctx.fill(); }
  ctx.fillStyle = '#f8fbff'; ctx.beginPath(); ctx.moveTo(400, 1300); ctx.lineTo(560, FL - 10); ctx.quadraticCurveTo(960, FL - 60, 1360, FL - 10); ctx.lineTo(1520, 1300); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = CU.ink; ctx.stroke();
  snow(t, 1, 1.4); vignette(0.35, '20,30,60'); }

function bgLibrary(t) { wallTiles('#4a2a1e', '#2e1a12', 0); floor('#3a2418', '#22140c', 0);
  for (let c = 0; c < 6; c++) { const x = -300 + c * 420; cuBox(x, 80, 360, FL - 80, 10, '#5a3420'); for (let r = 0; r < 5; r++) { const y = 120 + r * 150; cuBox(x + 14, y + 120, 332, 16, 4, '#7a4a2a'); const R = rr(c * 10 + r); let bx = x + 20; while (bx < x + 330) { const w = 18 + R() * 20, h = 70 + R() * 45; cuBox(bx, y + 120 - h, w, h, 4, ['#8a2f26', '#2f4f8a', '#3f7a4a', '#c99a3a', '#5a3a7a'][Math.floor(R() * 5)]); bx += w + 6; } } }
  // floating books + candles
  for (let i = 0; i < 4; i++) { const x = 300 + i * 420, y = 300 + Math.sin(t * 1.2 + i) * 30; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t + i) * 0.2); cuBox(-50, -14, 100, 28, 6, ['#c99a3a', '#8a2f26', '#2f4f8a', '#3f7a4a'][i]); ctx.restore(); }
  for (let i = 0; i < 5; i++) { const x = 160 + i * 400, f = 1 + Math.sin(t * 13 + i) * 0.15; cuBox(x - 8, 40, 16, 50, 4, '#f4ead8'); cuBlob(x, 28, 7 * f, 14 * f, '#ffcf4a', { line: false }); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, 30, 4, x, 30, 160); g.addColorStop(0, 'rgba(255,190,90,0.35)'); g.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = g; ctx.fillRect(x - 160, -130, 320, 320); ctx.restore(); }
  dust(t, 0, 1920, 100, FL, 40); vignette(0.55, '20,8,0'); }

function bgCityBreak(t, crack = 1) { const g = ctx.createLinearGradient(0, -500, 0, 900); g.addColorStop(0, '#2a0a3a'); g.addColorStop(1, '#8a3a4a'); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1800);
  if (crack > 0) { ctx.save(); ctx.translate(960, 250); ctx.globalAlpha = crack; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; kdLine([[0, 0], [Math.cos(a) * 260, Math.sin(a) * 170], [Math.cos(a + 0.2) * 520, Math.sin(a + 0.2) * 330]], 5, '#ffd8ff'); }
    cuBlob(0, 0, 220 * crack, 120 * crack, '#f8e8ff', { w: 8 }); cuBall(Math.sin(t * 0.7) * 50, 0, 90 * crack, '#ff3b5a'); kdCirc(Math.sin(t * 0.7) * 50, 0, 40 * crack, '#120014'); ctx.restore(); }
  skyline(t, 760, ['#2a1a3a', '#1a0f26'], 1); floor('#2a2230', '#1a1420', 0); const R = rr(13); for (let i = 0; i < 20; i++) { const u = (t * 0.4 + R()) % 1; ctx.save(); ctx.globalAlpha = 1 - u; cuBox(-200 + R() * 2300, -100 + u * 1000, 30 + R() * 30, 20 + R() * 20, 4, '#c8a8ff'); ctx.restore(); }
  vignette(0.5, '20,0,20'); }

function bgVoid(t) { const g = ctx.createRadialGradient(960, 540, 30, 960, 540, 1300); g.addColorStop(0, '#3a0a4a'); g.addColorStop(1, '#05000a'); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1800);
  const R = rr(17); for (let i = 0; i < 40; i++) { const a = R() * TAU, u = (t * 0.2 + R()) % 1, r0 = 1400 * (1 - u); ctx.save(); ctx.globalAlpha = u * 0.7; kdCirc(960 + Math.cos(a) * r0, 540 + Math.sin(a) * r0 * 0.6, 3, '#c88aff'); ctx.restore(); } vignette(0.6, '0,0,0'); }
function devorador(x, y, s, t, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + Math.sin(t * 0.6 + i) * 0.2; ctx.save(); ctx.rotate(a); cuLimb([[0, 0], [200, Math.sin(t * 1.4 + i) * 60], [420, Math.sin(t * 1.1 + i * 2) * 120]], 70 - i * 2, '#2a0f3a'); ctx.restore(); }
  cuBlob(0, 0, 300, 260, '#1e0a2c', { w: 9 }); const R = rr(5); for (let i = 0; i < 7; i++) { const ex = (R() - 0.5) * 380, ey = (R() - 0.5) * 300, es = 0.5 + R() * 0.7, bl = Math.sin(t * 0.8 + i * 1.7) > 0.93 ? 0.1 : 1; ctx.save(); ctx.translate(ex, ey); ctx.scale(es, es * bl); cuBlob(0, 0, 50, 30, '#ffd8f0', { w: 5 }); cuBall(Math.sin(t + i) * 12, 0, 20, '#ff3b5a'); kdCirc(Math.sin(t + i) * 12, 0, 9, '#120014'); ctx.restore(); }
  ctx.restore(); }

function futures(t, n, k = 1, win = -1) { if (k <= 0) return; const cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols), w = 1700 / cols, h = 860 / rows;
  for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols), x = 110 + c * w, y = 110 + r * h, kk = clamp((k * n - i) / 2); if (kk <= 0) continue; ctx.save(); ctx.globalAlpha = kk;
    const good = i === win; cuBox(x + 6, y + 6, w - 12, h - 12, 12, good ? '#1f5a3a' : '#2a0f2e'); ctx.save(); ctx.beginPath(); ctx.rect(x + 12, y + 12, w - 24, h - 24); ctx.clip(); ctx.translate(x + w / 2, y + h * 0.72); const sc = Math.min(w, h) / 900;
    if (good) { ctx.scale(sc, sc); sorc(0, 0, 1, { la: [2.6, 0.2], ra: [2.6, 0.2], mood: 'happy' }, t); } else { ctx.scale(sc, sc); cuBall(0, -260, 220, '#1e0a2c'); kdText('✕', 0, -260, 260, '#ff3b5a'); } ctx.restore(); ctx.restore(); } }

// ---- mirror dimension: cartoon city rings folding and turning around the centre ----
function cityRing(cx, cy, R, rot, n, cols, seed, k) {
  const r = rr(seed); ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  for (let i = 0; i < n; i++) { const w = 50 + r() * 70, h = (120 + r() * 230) * k, a = (i / n) * TAU; ctx.save(); ctx.rotate(a);
    ctx.fillStyle = cols[i % cols.length]; ctx.strokeStyle = '#1f2b52'; ctx.lineWidth = 5; ctx.beginPath(); ctx.rect(-w / 2, -R, w, h); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,220,120,0.85)'; for (let yy = 16; yy < h - 14; yy += 30) for (let xx = -w / 2 + 10; xx < w / 2 - 14; xx += 22) if (r() > 0.35) ctx.fillRect(xx, -R + yy, 10, 14);
    ctx.restore(); }
  ctx.restore(); }
function mirrorCity(t, k = 1, cx = 960, cy = 520) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, k);
  const bend = 1 + Math.sin(t * 1.3) * 0.12; ctx.translate(cx, cy); ctx.scale(bend, 2 - bend); ctx.translate(-cx, -cy);
  cityRing(cx, cy, 1150, t * 0.12, 44, ['#3a4f8a', '#2f3f74', '#4a5fa0'], 3, k);
  cityRing(cx, cy, 820, -t * 0.2, 34, ['#7a4fb0', '#5f3a92', '#9466c8'], 5, k);
  cityRing(cx, cy, 560, t * 0.3, 24, ['#c76a3a', '#a8542e', '#e08a4a'], 7, k * 0.9);
  ctx.restore(); }
function bgMirror(t) { const g = ctx.createRadialGradient(960, 520, 40, 960, 520, 1500); g.addColorStop(0, '#f2d8ff'); g.addColorStop(0.35, '#7a5ad0'); g.addColorStop(1, '#141033'); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1800);
  mirrorCity(t, 1); ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#2a2050'; ctx.beginPath(); ctx.ellipse(960, FL + 40, 900, 90, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#b89cff'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(180,220,255,0.35)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(960, 520, 200 + ((t * 120 + i * 180) % 1100), 0, TAU); ctx.stroke(); } ctx.restore(); }
// the Maestra in battle: orange mandala fans in both hands
function maestraBattle(x, y, s, t, flip = 1) { maestra(x, y, s, { la: [1.5, 0.05], ra: [1.6, 0.25], mood: 'determined', look: [flip, -0.2] }, t, flip);
  shieldMagic(x + flip * 150 * s, y - 230 * s, 70 * s, t, 1); shieldMagic(x + flip * 140 * s, y - 330 * s, 55 * s, t * 1.2, 1, '#ffd23f'); }
