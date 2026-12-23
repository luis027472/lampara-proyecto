// ---------- shaded props ----------
function pTable(x, y, w, col = '#f0a63a') { cuCast(x, y + 110, w * 0.55, 0.2); for (const sd of [-1, 1]) cuLimb([[x + sd * (w / 2 - 34), y + 20], [x + sd * (w / 2 - 30), y + 108]], 16, '#d07a2c'); cuBox(x - w / 2, y - 10, w, 30, 12, col); }
function pChair(x, y, col, back = 1) { cuCast(x, y + 80, 50, 0.18); for (const dx of [-28, 28]) cuLimb([[x + dx, y + 10], [x + dx * 1.1, y + 78]], 11, '#c7c7cf'); if (back) { cuLimb([[x - 28, y], [x - 28, y - 70]], 11, '#c7c7cf'); cuLimb([[x + 28, y], [x + 28, y - 70]], 11, '#c7c7cf'); cuBox(x - 40, y - 96, 80, 38, 12, col); } cuBox(x - 44, y - 4, 88, 20, 8, col); }
function pBackpack(x, y, col, t) { const sw = Math.sin(t * 1.4 + x) * 0.03; ctx.save(); ctx.translate(x, y); ctx.rotate(sw); cuLimb([[-14, -10], [-14, -34], [14, -34], [14, -10]], 6, cuShade(col, 0.8)); cuBox(-40, -12, 80, 96, 22, col); cuBox(-26, 38, 52, 34, 10, cuShade(col, 0.88)); kdLine([[-20, 30], [20, 30]], 3, 'rgba(40,20,30,0.35)'); ctx.restore(); }
function pBook(x, y, h, col) { cuBox(x, y - h, 22, h, 3, col); kdLine([[x + 4, y - h + 12], [x + 18, y - h + 12]], 3, 'rgba(255,255,255,0.6)'); }
function pShelf(x, y) { cuCast(x + 200, y + 250, 230, 0.2); cuBox(x, y, 400, 250, 10, '#d99a5c'); cuBox(x + 14, y + 16, 372, 100, 6, '#b97a40'); cuBox(x + 14, y + 132, 372, 104, 6, '#b97a40');
  ['#ef5b4c', '#f5a23a', '#ffd23f', '#5fbf6a', '#4f8fe0', '#e86fa8', '#9b7fd1', '#ef5b4c', '#3fb7a8'].forEach((c, i) => pBook(x + 30 + i * 26, y + 114, 70 + (i % 3) * 10, c));
  cuBall(x + 290, y + 86, 26, '#e8e2d6'); cuBall(x + 350, y + 86, 24, '#5fae55'); cuBall(x + 80, y + 196, 34, '#4f8fe0'); cuBox(x + 160, y + 162, 64, 64, 8, '#f5b23a'); cuBox(x + 260, y + 176, 90, 50, 8, '#ef5b4c'); }
function pBlock(x, y, s, col, ch) { cuBox(x - s / 2, y - s, s, s, 6, col); kdText(ch, x, y - s / 2 + 2, s * 0.6, '#ffffff', { stroke: cuShade(col, 0.7), sw: 4 }); }
function bgClass(t) { const cx = cuCamX(t);
  const wg = ctx.createLinearGradient(0, -200, 0, 560); wg.addColorStop(0, '#f9e2b4'); wg.addColorStop(1, '#f5d49a'); ctx.fillStyle = wg; ctx.fillRect(-600, -500, 3200, 1100);
  ctx.fillStyle = '#7cc4b6'; ctx.fillRect(-600, 520, 3200, 270); for (let x = -600; x < 2600; x += 150) kdLine([[x, 530], [x, 780]], 4, 'rgba(40,90,80,0.25)'); cuBox(-600, 506, 3200, 22, 4, '#e7c48a');
  cuPlane(cx, 0.2, () => { ctx.save(); ctx.beginPath(); ctx.roundRect(-40, -40, 1060, 520, 30); const sky = ctx.createLinearGradient(0, -40, 0, 480); sky.addColorStop(0, '#5fb2ee'); sky.addColorStop(1, '#c7ebff'); ctx.fillStyle = sky; ctx.fill(); ctx.clip();
      kdCirc(780, 80, 70, '#ffd23f'); for (let i = 0; i < 10; i++) { const a = i * 0.628 + t * 0.2; kdLine([[780 + Math.cos(a) * 95, 80 + Math.sin(a) * 95], [780 + Math.cos(a) * 125, 80 + Math.sin(a) * 125]], 8, '#ffd23f'); }
      for (const [x, y] of [[240, 60], [560, 120]]) for (const [ox, oy, r] of [[-40, 8, 34], [0, -10, 46], [44, 6, 32]]) kdCirc(x + ox + t * 8, y + oy, r, '#fff');
      ctx.fillStyle = '#7cc46a'; ctx.beginPath(); ctx.ellipse(300, 520, 520, 160, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#5fae55'; ctx.beginPath(); ctx.ellipse(900, 540, 420, 150, 0, 0, TAU); ctx.fill();
      for (let i = 0; i < 6; i++) { const fx = 80 + i * 160, fy = 380 + (i % 2) * 30; kdLine([[fx, fy], [fx, fy + 80]], 5, '#3f8f42'); for (let k = 0; k < 5; k++) kdCirc(fx + Math.cos(k * 1.256) * 18, fy + Math.sin(k * 1.256) * 18, 13, ['#ff7a8a', '#ffb0d0', '#b48cff'][i % 3]); kdCirc(fx, fy, 10, '#ffd23f'); }
      for (let i = 0; i < 7; i++) { const hx = 380 + i * 70, hy = 230 + (i % 2) * 16; ctx.save(); ctx.translate(hx, hy); ctx.rotate((i - 3) * 0.08); const c = ['#ff7a3a', '#ffffff', '#ffd23f', '#ff8fb1', '#9b7fd1', '#5fc4b0', '#7a8cff'][i]; kdRR(-18, -6, 36, 40, 12, c); for (let f = 0; f < 4; f++) kdRR(-18 + f * 10, -30, 8, 28, 4, c); ctx.restore(); }
      for (let i = 0; i < 3; i++) { const bx = 80 + i * 260 + Math.sin(t * 1.4 + i) * 40, by = 140 + Math.cos(t * 1.9 + i) * 30, f = Math.abs(Math.sin(t * 12 + i)); kdCirc(bx - 12 * f, by, 13 * f + 2, ['#ff7a3a', '#f5b23a', '#9b7fd1'][i], { ry: 18 }); kdCirc(bx + 12 * f, by, 13 * f + 2, ['#ff7a3a', '#f5b23a', '#9b7fd1'][i], { ry: 18 }); }
      ctx.restore(); ctx.lineWidth = 10; ctx.strokeStyle = '#f2dcb0'; ctx.beginPath(); ctx.roundRect(-40, -40, 1060, 520, 30); ctx.stroke();
    ['A', 'E', 'I', 'O', 'U'].forEach((ch, i) => cuBox(1180 + i * 150, 40, 120, 120, 12, ['#f59ab8', '#3fb0a0', '#f2b134', '#4f8fe0', '#ef6b4c'][i])); ['A', 'E', 'I', 'O', 'U'].forEach((ch, i) => kdText(ch, 1240 + i * 150, 104, 80, '#ffffff'));
    cuBox(1160, 250, 800, 22, 6, '#c98b52'); ['#ef5b3c', '#3f86e0', '#f2b134', '#9b6fd1', '#2fa79a'].forEach((c, i) => pBackpack(1220 + i * 160, 320, c, t)); });
  const fg = ctx.createLinearGradient(0, 780, 0, 1100); fg.addColorStop(0, '#e7a96a'); fg.addColorStop(1, '#f2c08a'); ctx.fillStyle = fg; ctx.fillRect(-600, 780, 3200, 900);
  ctx.save(); ctx.translate(900, 1000); ctx.scale(1, 0.22); for (const [r, c] of [[720, '#ef6b4c'], [620, '#f2b134'], [520, '#5fbf6a'], [420, '#4f8fe0'], [320, '#9b7fd1']]) kdCirc(0, 0, r, c); ctx.restore();
  const ao = ctx.createLinearGradient(0, 780, 0, 840); ao.addColorStop(0, 'rgba(80,40,10,0.28)'); ao.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = ao; ctx.fillRect(-600, 780, 3200, 60);
  pShelf(1500, 560); pBlock(1600, 560, 44, '#ef5b4c', 'A'); pBlock(1650, 560, 44, '#4f8fe0', 'B'); pBlock(1625, 516, 44, '#f2b134', 'C'); }
const PZ = { idle: { la: [0.18, 0.1], ra: [0.18, 0.1] }, seal: { la: [0.55, -2.35], ra: [0.55, -2.35] }, up: { la: [2.7, 0.2], ra: [2.7, 0.2] }, shock: { la: [2.2, 0.9], ra: [2.2, 0.9] },
  thumb: { la: [0.18, 0.1], ra: [0.9, -2.3] }, chin: { la: [0.6, -2.4], ra: [0.5, -2.6] }, wave: { la: [0.18, 0.1], ra: [2.5, 0.5] }, eat: { la: [0.5, -1.2], ra: [0.4, -2.6] }, hips: { la: [0.7, -2.2], ra: [0.7, -2.2] } };
function bgKitchen(t) { const cx = cuCamX(t);
  ctx.fillStyle = '#ffe1a3'; ctx.fillRect(-600, -500, 3200, 1400);
  cuPlane(cx, 0.3, () => { ctx.save(); ctx.translate(260, 40); ctx.beginPath(); ctx.roundRect(0, 0, 340, 270, 10); const sky = ctx.createLinearGradient(0, 0, 0, 270); sky.addColorStop(0, '#9fd8ff'); sky.addColorStop(1, '#e6f6ff'); ctx.fillStyle = sky; ctx.fill(); ctx.save(); ctx.clip(); cuBall(80, 290, 140, '#7cc46a'); cuBall(270, 300, 120, '#5fae55'); ctx.restore();
    ctx.lineWidth = 16; ctx.strokeStyle = '#f7f3ea'; ctx.stroke(); kdLine([[170, 0], [170, 270]], 10, '#f7f3ea'); kdLine([[0, 135], [340, 135]], 10, '#f7f3ea');
    for (const sd of [-1, 1]) { const sw = Math.sin(t * 1.3 + sd) * 6, X = sd < 0 ? -50 : 310; cuBox(X + sw * 0.3, -30, 80, 320, 20, '#2fa79a'); }
    for (const px of [60, 280]) { cuBox(px - 24, 250, 48, 36, 6, '#e56d3c'); for (let i = 0; i < 5; i++) cuBall(px + (i - 2) * 10, 236 - (i % 2) * 12, 10, '#4c9a52'); } ctx.restore(); });
  for (let y = 330; y < 560; y += 46) for (let x = -500; x < 2600; x += 46) kdRR(x + 2, y + 2, 42, 42, 4, '#fbeccc', { line: '#ead6aa', w: 2 });
  for (let i = 0; i < 4; i++) { const x = 900 + i * 170; cuBox(x, -40, 160, 280, 10, '#3d95b8'); cuBall(x + (i % 2 ? 22 : 138), 200, 8, '#ffffff'); }
  cuBox(1000, 420, 130, 100, 12, '#ff7a33'); cuBox(1018, 438, 80, 64, 6, '#4a2414'); cuBall(1112, 450, 6, '#fff'); cuBall(1112, 480, 6, '#fff');
  cuBox(-600, 545, 3200, 36, 6, '#f1e2c4'); for (let i = 0; i < 16; i++) { const x = -400 + i * 170; cuBox(x, 584, 162, 196, 8, '#3d95b8'); cuBall(x + 81, 614, 7, '#ffffff'); }
  // fridge
  cuCast(1720, 790, 170, 0.25); cuBox(1600, 140, 250, 650, 26, '#eef1f4'); kdLine([[1606, 380], [1844, 380]], 5, CU.ink); cuBox(1626, 240, 18, 110, 9, '#9aa4ae'); cuBox(1626, 410, 18, 140, 9, '#9aa4ae');
  cuBox(1700, 200, 110, 90, 6, '#ffffff'); kdPoly([[1730, 262], [1755, 236], [1780, 262]], '#ef5b4c'); kdRR(1738, 262, 34, 22, 2, '#4f8fe0'); cuBall(1690, 440, 12, '#ef5b4c'); cuBall(1780, 470, 12, '#ffd23f'); cuBall(1730, 520, 12, '#5fbf6a');
  const fg = ctx.createLinearGradient(0, 780, 0, 1100); fg.addColorStop(0, '#e9b37a'); fg.addColorStop(1, '#f6cd98'); ctx.fillStyle = fg; ctx.fillRect(-600, 780, 3200, 900);
  ctx.save(); ctx.beginPath(); ctx.rect(-600, 780, 3200, 900); ctx.clip(); const rows = [780, 815, 860, 920, 1000, 1110, 1260];
  for (let r = 0; r < rows.length - 1; r++) for (let c = -12; c < 14; c++) { if ((r + c) % 2) continue; const X = (cc, y) => 960 + cc * 150 * (0.65 + (y - 780) / 500); kdPoly([[X(c, rows[r]), rows[r]], [X(c + 1, rows[r]), rows[r]], [X(c + 1, rows[r + 1]), rows[r + 1]], [X(c, rows[r + 1]), rows[r + 1]]], 'rgba(255,240,215,0.55)'); }
  const ao = ctx.createLinearGradient(0, 780, 0, 850); ao.addColorStop(0, 'rgba(80,40,10,0.3)'); ao.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = ao; ctx.fillRect(-600, 780, 3200, 70); ctx.restore(); }
function pKTable(x, y, w) { cuCast(x, y + 170, w * 0.6, 0.25); for (const sd of [-1, 1]) cuLimb([[x + sd * (w / 2 - 40), y + 20], [x + sd * (w / 2 - 36), y + 168]], 18, '#a86d3a'); cuBox(x - w / 2, y - 14, w, 34, 10, '#c98b52');
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y - 14, w * 0.45, 12, 0, 0, TAU); ctx.restore(); }
function pPlate(x, y, full) { if (full) { cuBall(x - 14, y - 12, 14, '#f5c542'); cuBall(x + 12, y - 10, 12, '#ef5b4c'); cuBall(x, y - 16, 10, '#5fbf6a'); } cuBox(x - 56, y - 6, 112, 16, 8, '#f7f7f7'); }
function bgYard(t) { const cx = cuCamX(t);
  const g = ctx.createLinearGradient(0, -300, 0, 700); g.addColorStop(0, '#4aa8ef'); g.addColorStop(1, '#d4f0ff'); ctx.fillStyle = g; ctx.fillRect(-600, -600, 3200, 1500);
  cuPlane(cx, 0.8, () => { for (const [x, y, s] of [[200, 110, 1], [900, 60, 1.3], [1600, 150, 0.9]]) { const dx = x + t * 14; for (const [ox, oy, r] of [[-60, 10, 48], [0, -16, 64], [62, 8, 46], [10, 24, 50]]) kdCirc(dx + ox * s, y + oy * s, r * s, '#fffdf4'); } });
  cuPlane(cx, 0.55, () => { ctx.save(); for (let i = 0; i < 8; i++) { const x = -300 + i * 340, h = 220 + (i % 3) * 30, c = ['#f4c59a', '#f6b0a4', '#cfe3b0', '#d8c6ec'][i % 4];
      kdRR(x, 560 - h, 240, h + 40, 6, c); kdPoly([[x - 24, 560 - h], [x + 120, 560 - h - 120], [x + 264, 560 - h]], ['#d9714a', '#c9573f'][i % 2]); kdRR(x + 40, 610 - h, 58, 58, 6, '#7fc4f2'); kdRR(x + 140, 610 - h, 58, 58, 6, '#7fc4f2'); } ctx.restore(); });
  cuPlane(cx, 0.3, () => { for (let i = 0; i < 16; i++) cuBall(-400 + i * 190, 610, 110, i % 2 ? '#3f9a4a' : '#4fae55'); for (let i = 0; i < 40; i++) cuBox(-400 + i * 76, 600, 44, 130, 16, '#fbf7ee'); cuBox(-400, 640, 3200, 16, 6, '#ece4d2'); });
  const fg = ctx.createLinearGradient(0, 730, 0, 1100); fg.addColorStop(0, '#c08350'); fg.addColorStop(1, '#d69a62'); ctx.fillStyle = fg; ctx.fillRect(-600, 730, 3200, 900);
  const R = RNG('dirt'); for (let i = 0; i < 60; i++) kdCirc(R.r(-500, 2400), R.r(770, 1150), R.r(4, 9), '#a8693a', { ry: R.r(2, 4) }); }
function pBush(x, y, s, col = '#3f9a4a') { cuCast(x, y + 10, 160 * s, 0.22); for (const [ox, oy, r] of [[-110, -40, 70], [-40, -90, 90], [60, -80, 85], [120, -30, 65], [0, -30, 80]]) cuBall(x + ox * s, y + oy * s, r * s, col); }
function bgCafe(t) { const cx = cuCamX(t);
  const g = ctx.createLinearGradient(0, -300, 0, 700); g.addColorStop(0, '#fff1c9'); g.addColorStop(1, '#ffe0a3'); ctx.fillStyle = g; ctx.fillRect(-800, -500, 3600, 1400);
  cuPlane(cx, 0.15, () => { for (let x = -800; x < 2800; x += 80) for (let y = 300; y < 720; y += 80) kdRR(x + 3, y + 3, 74, 74, 6, (x / 80 + y / 80) % 2 ? '#bfe6e0' : '#d8f2ec');
    cuBox(300, 60, 420, 200, 18, '#7fc4f2'); kdLine([[510, 60], [510, 260]], 8, '#fff'); kdLine([[300, 160], [720, 160]], 8, '#fff'); cuBox(1300, 80, 360, 150, 16, '#ef5b4c'); kdText('COMEDOR', 1480, 158, 56, '#fff', { stroke: '#a8302a', sw: 8 });
    for (let i = 0; i < 6; i++) cuBall(820 + i * 70, 110 + (i % 2) * 20, 22, ['#ffd23f', '#5fbf6a', '#ff6fa0'][i % 3]); });
  const fg = ctx.createLinearGradient(0, 780, 0, 1100); fg.addColorStop(0, '#9ec9ee'); fg.addColorStop(1, '#bcdcf6'); ctx.fillStyle = fg; ctx.fillRect(-800, 720, 3600, 900); for (let x = -800; x < 2800; x += 160) kdLine([[x, 720], [x - 200, 1200]], 3, 'rgba(40,90,140,0.2)');
  const ao = ctx.createLinearGradient(0, 720, 0, 790); ao.addColorStop(0, 'rgba(40,60,90,0.3)'); ao.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = ao; ctx.fillRect(-800, 720, 3600, 70); }
function pCounter(x, w, y = 690) { cuCast(x + w / 2, FL + 6, w * 0.55, 0.25); cuBox(x, y + 20, w, FL - y - 14, 10, '#d0d6de'); for (let i = 1; i < 4; i++) kdLine([[x + (w * i) / 4, y + 40], [x + (w * i) / 4, FL - 10]], 4, 'rgba(60,70,90,0.25)'); cuBox(x - 20, y, w + 40, 34, 10, '#f2f4f7'); }
function pPot(x, y, s, full, col = '#9aa4ae') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cuLimb([[-90, -70], [-110, -70]], 14, col); cuLimb([[90, -70], [110, -70]], 14, col); cuBox(-90, -110, 180, 110, 18, col); if (full) { cuBlob(0, -108, 84, 18, '#f2b14a'); for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.5; kdLine([[-40 + i * 40, -130 - ((TT * 40 + i * 30) % 60)], [-30 + i * 40, -170 - ((TT * 40 + i * 30) % 60)]], 6, '#fff'); ctx.restore(); } } else cuBlob(0, -108, 84, 16, '#3a3f4c'); ctx.restore(); }
const C_COOK = { top: '#ffffff', sleeve: '#ffffff', pants: '#3a3f5c', shoes: '#2a2a2a', hair: 'chef', apron: '#ef5b4c', seed: 3.1 };
HOLD.tray = (food) => () => { ctx.rotate(0.05); cuBox(-80, -14, 160, 18, 6, '#4f8fe0'); if (food) { cuBox(-30, -28, 60, 14, 6, '#f7f7f7'); cuBall(0, -32, 8 * food, '#f5c542'); } };
HOLD.ladle = (full) => () => { ctx.rotate(0.4); cuLimb([[0, 0], [70, -10]], 8, '#9aa4ae'); cuBall(84, -4, 18, '#9aa4ae'); if (full) cuBall(84, -10, 10, '#f5c542'); };
HOLD.sticker = () => () => { ctx.save(); ctx.translate(0, -24); ctx.rotate(TT); kdPoly(Array.from({ length: 10 }, (_, i) => [Math.cos(i * 0.628 - 1.57) * (i % 2 ? 9 : 22), Math.sin(i * 0.628 - 1.57) * (i % 2 ? 9 : 22)]), '#ffd23f', { line: CU.ink, w: 3 }); ctx.restore(); };
HOLD.leaf = () => {};
function pBench(x, y, w = 360, col = '#e8503c') { cuCast(x, y + 74, w * 0.55, 0.22); for (const sd of [-1, 1]) cuLimb([[x + sd * (w / 2 - 30), y + 10], [x + sd * (w / 2 - 26), y + 72]], 14, '#6a6f7c'); cuLimb([[x - w / 2 + 30, y - 4], [x - w / 2 + 30, y - 90]], 12, '#6a6f7c'); cuLimb([[x + w / 2 - 30, y - 4], [x + w / 2 - 30, y - 90]], 12, '#6a6f7c'); cuBox(x - w / 2, y - 110, w, 30, 10, col); cuBox(x - w / 2 - 6, y - 8, w + 12, 24, 10, col); }
function pGate(x) { for (const sd of [-1, 1]) { cuBox(x + sd * 300 - 30, 320, 60, 610, 10, '#ef5b4c'); cuBall(x + sd * 300, 310, 40, '#ffd23f'); } cuBox(x - 300, 300, 600, 70, 20, '#4f8fe0'); kdText('JARDÍN', x, 340, 46, '#fff', { stroke: '#2a5aa8', sw: 7 }); }
function pPoster(x, y, t0) { const k = EZ.back(clamp((TT - t0) / 0.45)); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBox(-220, -150, 440, 300, 16, '#fff7dc'); kdText('JORNADA', 0, -95, 48, '#ef5b4c', { stroke: '#fff', sw: 6 }); kdText('DEPORTIVA', 0, -40, 48, '#ef5b4c', { stroke: '#fff', sw: 6 }); kdText('EN PAREJAS', 0, 8, 30, '#4f8fe0');
  for (const [mx, c] of [[-110, '#ffd23f'], [0, '#c7cdd6'], [110, '#d9a25a']]) { kdLine([[mx - 16, 40], [mx, 80], [mx + 16, 40]], 6, '#4f8fe0'); cuBall(mx, 100, 26, c); } ctx.restore(); }
const C_TOM = { kid: 1, top: '#8f7bd8', pants: '#3c4a6e', shoes: '#ffffff', hair: 'short', hairC: '#7a4a2a', seed: 4.2 };
const C_KAK = { top: '#4e7a4a', top2: '#3a5a6e', sleeve: '#3a5a6e', pants: '#3a5a6e', shoes: '#2a2a2a', hair: 'short', hairC: '#d8dde4', headband: 1, seed: 5.1 };
const C_MOMO = { ...C_MOM, apron: 0, top: '#e86a8a', sleeve: '#e86a8a' };
HOLD.foam = (c = '#ffd23f') => () => cuBall(0, -8, 18, c);
HOLD.pen = () => () => { ctx.rotate(-0.6); cuBox(-4, -6, 50, 12, 4, '#4f8fe0'); };
HOLD.bells = () => () => { kdLine([[0, 0], [0, 40]], 3, '#c33'); cuBall(-8, 52, 12, '#ffd23f'); cuBall(10, 52, 12, '#ffd23f'); };
function bgNight(t, flash = 0) { const cx = cuCamX(t);
  const g = ctx.createLinearGradient(0, -300, 0, 800); g.addColorStop(0, '#0d1440'); g.addColorStop(1, '#3a3f8a'); ctx.fillStyle = g; ctx.fillRect(-800, -500, 3600, 1500);
  const R = RNG('stars'); for (let i = 0; i < 70; i++) { ctx.save(); ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + i); kdCirc(R.r(-600, 2600), R.r(-300, 380), R.r(2, 4), '#fff'); ctx.restore(); }
  cuPlane(cx, 0.85, () => { cuBall(1600, 120, 70, '#fff6cf'); });
  cuPlane(cx, 0.4, () => { for (let i = 0; i < 10; i++) cuBall(-500 + i * 300, 640, 150, '#24406a'); });
  // house
  cuBox(-200, 160, 900, 620, 10, '#f0c48a'); kdPoly([[-260, 170], [250, -100], [760, 170]], '#b8473a', { line: CU.ink, w: 6 });
  for (const wx of [20, 400]) { cuBox(wx, 260, 200, 170, 10, flash > 0 ? '#e8f6ff' : '#ffd77a'); kdLine([[wx + 100, 260], [wx + 100, 430]], 6, '#fff'); kdLine([[wx, 345], [wx + 200, 345]], 6, '#fff'); }
  cuBox(230, 520, 150, 260, 10, '#8a5a3c'); cuBall(350, 650, 9, '#ffd23f');
  // garden wall
  cuBox(700, 560, 1700, 220, 8, '#c9c2b8'); for (let x = 700; x < 2400; x += 110) kdLine([[x, 560], [x, 780]], 3, 'rgba(60,50,40,0.25)'); kdLine([[700, 670], [2400, 670]], 3, 'rgba(60,50,40,0.25)');
  const fg = ctx.createLinearGradient(0, 780, 0, 1100); fg.addColorStop(0, '#2f6a3a'); fg.addColorStop(1, '#3f8a4a'); ctx.fillStyle = fg; ctx.fillRect(-800, 780, 3600, 900);
  for (let i = 0; i < 80; i++) { const x = -700 + i * 45; kdLine([[x, 800 + (i % 3) * 40], [x + 6, 780 + (i % 3) * 40]], 4, '#4fae55'); }
  if (flash > 0) { ctx.save(); ctx.globalAlpha = flash; ctx.fillStyle = '#bfe8ff'; ctx.fillRect(-800, -500, 3600, 1700); ctx.restore(); } }
function bgPark(t) { bgYard(t); }
function pBeam(x, w, y = 820) { cuCast(x, FL + 4, w * 0.55, 0.22); for (const sd of [-1, 1]) cuLimb([[x + sd * (w / 2 - 30), y], [x + sd * (w / 2 - 30), FL]], 18, '#4f8fe0'); cuBox(x - w / 2, y - 24, w, 30, 10, '#ffd23f'); }
function pClock(x, y, k, hh, mm) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBall(0, 0, 80, '#ffffff'); for (let i = 0; i < 12; i++) kdLine([[Math.sin(i * 0.52) * 62, -Math.cos(i * 0.52) * 62], [Math.sin(i * 0.52) * 70, -Math.cos(i * 0.52) * 70]], 4, CU.ink); kdLine([[0, 0], [Math.sin(hh) * 40, -Math.cos(hh) * 40]], 9, CU.ink); kdLine([[0, 0], [Math.sin(mm) * 58, -Math.cos(mm) * 58]], 6, '#ef5b4c'); cuBall(0, 0, 8, '#ef5b4c'); ctx.restore(); }
function fxRasen(x, y, r, t) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 2, x, y, r * 2.6); g.addColorStop(0, 'rgba(220,245,255,1)'); g.addColorStop(0.35, 'rgba(90,190,255,0.8)'); g.addColorStop(1, 'rgba(40,120,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.45, t * 9 + i * 0.8, 0, TAU); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(200,240,255,0.8)'; ctx.stroke(); } ctx.restore(); }
function lying(x, y, s, p, o, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); cuChar(0, 0, s, p, o, t); ctx.restore(); }
function pLikeSub(t0) { const k = EZ.back(clamp((TT - t0) / 0.45)); if (k <= 0) return; ctx.save(); ctx.translate(960, 230); ctx.scale(k, k); cuBox(-430, -70, 300, 140, 30, '#4f8fe0'); kdText('👍 LIKE', -280, 6, 52, '#fff'); const pr = TT > t0 + 1.4; cuBox(-80, -70, 510, 140, 30, pr ? '#8a8f9c' : '#ef3b3b'); kdText(pr ? 'SUSCRITO ✓' : 'SUSCRIBITE', 175, 6, 52, '#fff'); ctx.restore(); }
const C_LUC = { kid: 1, top: '#ef5b4c', pants: '#2f3b5c', shoes: '#ffffff', hair: 'short', hairC: '#1d1d1d', seed: 6.1 };
const C_LUC2 = { kid: 1, top: '#2fb7a8', pants: '#5a4030', shoes: '#ff7a1a', hair: 'pigtails', hairC: '#e0a030', seed: 6.6 };
const C_DAD = { top: '#5a7ad0', sleeve: '#5a7ad0', pants: '#3a3a4a', shoes: '#2a2a2a', hair: 'short', hairC: '#3a2418', seed: 7.3 };
HOLD.bench = () => { ctx.save(); ctx.translate(0, 4); cuBox(-170, -20, 340, 30, 10, '#e8503c'); for (const sd of [-1, 1]) cuLimb([[sd * 140, 10], [sd * 140, 60]], 12, '#6a6f7c'); ctx.restore(); };
HOLD.chair = () => { ctx.save(); ctx.translate(0, -4); cuBox(-40, 0, 80, 18, 8, '#4f8fe0'); cuBox(-36, -60, 72, 30, 10, '#4f8fe0'); ctx.restore(); };
HOLD.stack = () => { for (let i = 0; i < 4; i++) cuBox(-40, -40 - i * 56, 80, 52, 16, ['#ff6fa0', '#5fbf6a', '#ffd23f', '#4f8fe0'][i]); };
HOLD.medal = (c = '#c7cdd6') => () => { kdLine([[-14, -40], [0, 0], [14, -40]], 5, '#4f8fe0'); cuBall(0, 16, 22, c); kdText('2', 0, 18, 22, '#fff'); };
HOLD.block = (c = '#d99a5c') => () => cuBox(-24, -30, 48, 48, 6, c);
function pTower(x, y, n, col0, fallT) { for (let i = 0; i < n; i++) { let dx = 0, dy = 0, r = 0; if (fallT !== undefined && TT > fallT) { const u = Math.min(1, (TT - fallT) / 0.7); dx = (i - n / 2) * 40 * u + i * 12 * u; dy = Math.min(1, u * 1.4) * (n - i) * 60; r = u * (i % 2 ? 1 : -1) * 1.2; } ctx.save(); ctx.translate(x + dx + (i % 2 ? 4 : -4), y - 30 - i * 58 + dy); ctx.rotate(r); cuBox(-30, -28, 60, 56, 6, ['#d99a5c', '#ef5b4c', '#5fbf6a', '#4f8fe0', '#ffd23f'][(i + col0) % 5]); ctx.restore(); } }
function pBell(x, y, rung) { cuLimb([[x, FL], [x, y]], 14, '#a86d3a'); const sw = rung ? Math.sin(TT * 20) * 0.4 : 0; ctx.save(); ctx.translate(x, y); ctx.rotate(sw); cuPath([[-40, 70], [-30, 10], [0, 0], [30, 10], [40, 70]]); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.restore(); }
function bgFair(t) { bgYard(t); const cx = cuCamX(t);
  cuPlane(cx, 0.2, () => { for (let k = 0; k < 2; k++) { const y0 = 120 + k * 120; for (let i = 0; i < 26; i++) { const x = -400 + i * 110, y = y0 + Math.sin(i * 0.5) * 20; kdPoly([[x, y], [x + 90, y], [x + 45, y + 60]], ['#ef5b4c', '#ffd23f', '#4f8fe0', '#5fbf6a'][i % 4], { line: CU.ink, w: 3 }); } }
    for (const [x, c, l] of [[-100, '#ef5b4c', 'JUGOS'], [700, '#ff7a1a', 'PANCHOS'], [1700, '#4f8fe0', 'GLOBOS']]) { cuBox(x, 420, 300, 260, 10, '#fff7dc'); for (let i = 0; i < 5; i++) kdRR(x + i * 60, 400, 60, 50, 4, i % 2 ? c : '#fff'); kdText(l, x + 150, 520, 36, c); } });
  for (let i = 0; i < 4; i++) { const u = (t * 0.4 + i * 0.25) % 1; ctx.save(); ctx.globalAlpha = 1 - u; kdText('♪', 200 + i * 450, 400 - u * 200, 50, '#ff6fa0', { stroke: '#fff', sw: 5 }); ctx.restore(); } }
function pTree(x) { cuLimb([[x, FL + 10], [x - 10, 300]], 90, '#8a5a3c'); for (const [ox, oy, r] of [[-200, 260, 190], [0, 150, 230], [200, 260, 190], [-90, 340, 170], [110, 350, 170]]) cuBall(x + ox, oy, r, '#4fae55'); }
const A = (x, y, s, keys, c, e = {}) => cuAct(x, y, s, keys, c, TT, e);
const pop = (txt, x, y, t0, sz = 60, col = '#ff7a1a') => { if (TT < t0) return; kdText(txt, x, y, sz * EZ.back(clamp((TT - t0) / 0.35)), col, { stroke: '#fff', sw: 10 }); };
const P = (o, extra) => ({ ...PZ2[o], ...extra });
{ const _t = pTable, _c = pChair, _b = pBench, _k = pKTable;
  pTable = (x, y, w, col) => { castShadow(x, y + 108, () => _t(x, y, w, col), 0.14); _t(x, y, w, col); };
  pChair = (x, y, col, back) => { castShadow(x, y + 80, () => _c(x, y, col, back), 0.14); _c(x, y, col, back); };
  pBench = (x, y, w, col) => { castShadow(x, y + 72, () => _b(x, y, w, col), 0.14); _b(x, y, w, col); };
  pKTable = (x, y, w) => { castShadow(x, y + 168, () => _k(x, y, w), 0.14); _k(x, y, w); }; }
