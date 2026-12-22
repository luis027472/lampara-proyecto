// ===================== Dormir de pie — cast, props, backgrounds =====================
const C_LEO = { top: '#ff7a1a', sleeve: '#ff7a1a', pants: '#1d1d26', shoes: '#ffffff', hair: 'spiky', glasses: 1, logo: 1, seed: 0.9 };
const C_LEOG = { ...C_LEO, top: '#2f3b6e', sleeve: '#2f3b6e', pants: '#2f3b6e', shoes: '#2a2a2a' }; // museum guard
const C_MAMA = { top: '#e86a8a', sleeve: '#e86a8a', pants: '#3c5f9e', shoes: '#f2f2f2', hair: 'bun', hairC: '#3a2418', seed: 1.9 };
const C_TOMI = { kid: 1, top: '#ffb13a', pants: '#3c4a6e', shoes: '#ef5b4c', hair: 'short', hairC: '#3a2418', seed: 4.2 };
const C_COMP = { top: '#5fc46a', sleeve: '#5fc46a', pants: '#3c4a6e', shoes: '#ffd23f', hair: 'cap', capC: '#ef5b4c', seed: 1.1 };
const C_KID2 = { top: '#ff6fa0', sleeve: '#ff6fa0', pants: '#4f8fe0', shoes: '#ffffff', hair: 'long', hairC: '#6b3b1f', seed: 0.2 };
const C_KID3 = { top: '#ffd23f', sleeve: '#ffd23f', pants: '#8a5a3c', shoes: '#4f8fe0', hair: 'curly', hairC: '#2b1b12', seed: 2.7 };
const C_DIR = { top: '#6a5a8a', sleeve: '#6a5a8a', inner: '#fbf6ea', pants: '#3a3a4a', shoes: '#2a2a2a', hair: 'short', hairC: '#c9ccd4', glasses: 1, seed: 3.3 };
const C_DOC = { top: '#ffffff', sleeve: '#ffffff', inner: '#7cc4e8', pants: '#3c5f9e', shoes: '#ffffff', hair: 'long', hairC: '#2b1b12', glasses: 1, seed: 5.5 };
const C_SEN = { top: '#3fb7a8', sleeve: '#3fb7a8', skirt: '#8a5a3c', pants: '#3a2a2a', shoes: '#5a3a2a', hair: 'curly', hairC: '#5a3a2a', seed: 2.2 };
const C_PAS = { top: '#c9a26a', sleeve: '#c9a26a', pants: '#3a3a4a', shoes: '#2a2a2a', hair: 'short', hairC: '#1d1d1d', seed: 6.4 };
const C_PRES = { top: '#ef5b4c', sleeve: '#ef5b4c', inner: '#fbf6ea', pants: '#2a2a3a', shoes: '#2a2a2a', hair: 'short', hairC: '#1d1d1d', seed: 7.7 };
const C_ROSA = { top: '#b9a3e0', sleeve: '#b9a3e0', skirt: '#7a6aa0', pants: '#5a4a6a', shoes: '#5a3a2a', hair: 'bun', hairC: '#d8d8e0', glasses: 1, seed: 8.1 };
const C_TUR = [{ top: '#ffb13a', sleeve: '#ffb13a', pants: '#3a5a8a', shoes: '#fff', hair: 'cap', capC: '#3fb7a8', seed: 3.9 }, { top: '#9b7fd1', sleeve: '#9b7fd1', pants: '#3a3a4a', shoes: '#fff', hair: 'long', hairC: '#c9822a', seed: 4.4 }];

const SLEEP = { la: [0.12, 0.05], ra: [0.12, 0.05], mood: 'sleep', tilt: 0.04 };
const ZZ = (x, y, t, k = 1) => { for (let i = 0; i < 3; i++) { const u = (t * 0.45 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * k; kdText('Z', x + u * 70 + Math.sin(u * 6 + i) * 10, y - u * 120, 30 + u * 30, '#6a7ad8', { stroke: '#fff', sw: 6 }); ctx.restore(); } };
const talkW = (t, a, b) => (t > a && t < b ? Math.abs(Math.sin(t * 11)) * 0.9 : 0);
function rays(x, y, r, col, t) { ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 12; i++) { const a = i * 0.5236 + t * 0.3; kdLine([[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 1.5]], 10, col); } ctx.restore(); }
function tag(txt, x, y, k, col = '#ff7a1a', fs = 54) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = `bold ${fs}px ${HAND}`; const w = ctx.measureText(txt).width + 70; cuBox(-w / 2, -fs * 0.9, w, fs * 1.8, fs * 0.6, col); kdText(txt, 0, 2, fs, '#fff', { stroke: '#1f2b52', sw: 9 }); ctx.restore(); }
const popK = (t, t0, d = 0.4) => EZ.back(clamp((t - t0) / d));

// ---------- props ----------
function pBed(x, y, w = 420, col = '#7fb4e8') { const L = x - w / 2, R = x + w / 2, wood = '#c98a52'; cuCast(x, y + 6, w * 0.6, 0.28);
  for (const lx of [L + 14, R - 34]) cuBox(lx, y - 40, 20, 46, 4, SH(wood, 0.75)); cuBox(L - 10, y - 330, 44, 336, 12, wood); cuBox(L - 18, y - 344, 60, 26, 10, SH(wood, 1.1)); cuBox(R - 30, y - 230, 40, 236, 10, wood); cuBox(R - 36, y - 244, 52, 22, 8, SH(wood, 1.1));
  cuBox(L + 30, y - 140, w - 60, 100, 10, SH(wood, 0.9)); kdLine([[L + 50, y - 90], [R - 50, y - 90]], 4, 'rgba(60,30,10,0.25)'); cuBox(L + 30, y - 190, w - 60, 56, 18, '#f4efe6'); cuBox(L + 44, y - 232, 110, 50, 22, '#ffffff'); cuBox(L + 160, y - 206, w - 196, 74, 22, col); for (let k = 0; k < 4; k++) kdLine([[L + 190 + k * (w - 240) / 4, y - 200], [L + 190 + k * (w - 240) / 4, y - 140]], 3, 'rgba(255,255,255,0.4)'); }
function pWindow(x, y, w, h, night = 1, t = 0) { ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fillStyle = night ? '#24305e' : '#9fd8ff'; ctx.fill(); ctx.clip(); if (night) { cuBall(x + w * 0.72, y + h * 0.3, 34, '#fff6cf'); const R = RNG('w' + x); for (let i = 0; i < 14; i++) kdCirc(x + R.r(0, w), y + R.r(0, h * 0.7), 2.5, 'rgba(255,255,255,0.8)'); } ctx.restore(); ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.lineWidth = 14; ctx.strokeStyle = '#f7f3ea'; ctx.stroke(); ctx.restore(); kdLine([[x + w / 2, y], [x + w / 2, y + h]], 8, '#f7f3ea'); }
function pPole(x, y0, y1) { cuLimb([[x, y0], [x, y1]], 14, '#d8dce4'); }
function pSofa(x, y, w = 620, col = '#e8925a') { cuCast(x, y + 8, w * 0.55, 0.2); cuBox(x - w / 2, y - 210, w, 140, 30, cuShade(col, 0.9)); cuBox(x - w / 2 - 30, y - 130, 80, 140, 24, col); cuBox(x + w / 2 - 50, y - 130, 80, 140, 24, col); cuBox(x - w / 2 + 40, y - 96, w - 80, 70, 20, col); cuBox(x - w / 2, y - 30, w, 40, 10, cuShade(col, 0.8)); }
function pLamp(x, y) { cuLimb([[x, y], [x, y - 260]], 10, '#8a8f9a'); cuBox(x - 50, y - 330, 100, 80, 20, '#ffe08a'); cuBox(x - 40, y - 6, 80, 14, 6, '#8a8f9a'); }
function pPedestal(x, y, w = 150) { cuBox(x - w / 2, y - 120, w, 120, 6, '#e8e2d6'); cuBox(x - w / 2 - 12, y - 132, w + 24, 18, 6, '#f4efe6'); }
function pStatue(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); pPedestal(0, 0); const G = { top: '#d9d4ca', sleeve: '#d9d4ca', pants: '#d9d4ca', shoes: '#d9d4ca', hair: 'curly', hairC: '#cfc9bc', seed: x }; _inChar++; _cuChar0(0, -132, 0.8, { la: [0.9, -1.0], ra: [2.4, 0.3], mood: 'deadpan', tilt: 0.04 }, G, 0, null); _inChar--; ctx.restore(); }
function pFrame(x, y, w, h, col) { cuBox(x, y, w, h, 6, '#c9a24a'); cuBox(x + 16, y + 16, w - 32, h - 32, 4, col); }
function pCam(x, y, dir = -1, rec = 0, t = 0) { for (const dx of [-30, 0, 30]) cuLimb([[x, y], [x + dx, y + 150]], 8, '#4a4f5a'); ctx.save(); ctx.translate(x, y - 20); ctx.scale(dir, 1); cuBox(-60, -40, 110, 70, 12, '#3a3f4a'); cuBox(48, -26, 40, 42, 8, '#5a5f6a'); ctx.restore(); if (rec && Math.sin(t * 6) > 0) kdCirc(x - 34 * dir, y - 48, 9, '#ff3b3b'); }
function pPhone(x, y, s, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cuBox(-110, -200, 220, 400, 34, '#2a2f3a'); ctx.save(); ctx.beginPath(); ctx.roundRect(-96, -180, 192, 360, 20); ctx.fillStyle = '#f4f6fb'; ctx.fill(); ctx.clip(); fn(); ctx.restore(); ctx.restore(); }
function pDoor(x, y, col = '#c98a52', open = 0) { cuBox(x - 90, y - 330, 180, 330, 8, '#7a5030'); if (open < 1) { ctx.save(); ctx.translate(x - 80, 0); ctx.scale(1 - open * 0.8, 1); cuBox(0, y - 320, 160, 320, 6, col); kdCirc(136, y - 160, 9, '#ffd23f'); ctx.restore(); } }
function pPlant(x, y) { cuBox(x - 30, y - 60, 60, 60, 10, '#d07a4a'); for (let i = 0; i < 5; i++) cuBall(x - 30 + i * 15, y - 80 - (i % 2) * 24, 24, '#6ac46a'); }
function pTray(x, y, w = 160) { cuBox(x - w / 2, y - 10, w, 18, 6, '#9fd0e8'); cuBall(x - 30, y - 18, 16, '#ffd23f'); cuBox(x + 10, y - 30, 40, 22, 6, '#ef8a5a'); }
HOLD.tray = () => { ctx.rotate(0); cuBox(-80, -16, 160, 16, 6, '#9fd0e8'); cuBall(-30, -26, 14, '#ffd23f'); cuBox(10, -38, 40, 22, 6, '#ef8a5a'); };
HOLD.phone = () => { cuBox(-16, -50, 34, 60, 8, '#2a2f3a'); cuBox(-11, -44, 24, 46, 4, '#9fd8ff'); };
HOLD.mic = () => { cuLimb([[0, 0], [0, -46]], 10, '#3a3f4a'); cuBall(0, -56, 16, '#8a8f9a'); };
HOLD.pen = () => { ctx.rotate(-0.6); cuBox(-4, -50, 9, 56, 3, '#4f8fe0'); };
HOLD.flash = () => { cuBox(-12, -16, 50, 24, 8, '#3a3f4a'); };

// ---------- backgrounds ----------
function floor(y, col, line) { ctx.fillStyle = col; ctx.fillRect(-800, y, 3600, 900); if (line) for (let yy = y + 40; yy < y + 500; yy += 60) kdLine([[-800, yy], [2800, yy]], 3, line); }
function bgBus(t) { const cx = cuCamX(t); ctx.fillStyle = '#cfd8e8'; ctx.fillRect(-800, -500, 3600, 1500);
  cuPlane(cx, 0.15, () => { for (let i = -1; i < 6; i++) { const X = i * 420; ctx.save(); ctx.beginPath(); ctx.roundRect(X, 140, 360, 300, 24); ctx.fillStyle = '#1a2450'; ctx.fill(); ctx.clip(); for (let k = 0; k < 6; k++) { const lx = ((k * 330 - t * 900) % 2000 + 2000) % 2000 - 400; kdCirc(X + lx * 0.3, 300 + (k % 3) * 40, 10, k % 2 ? '#ffd98a' : '#ff9a6a'); } ctx.restore(); ctx.save(); ctx.beginPath(); ctx.roundRect(X, 140, 360, 300, 24); ctx.lineWidth = 16; ctx.strokeStyle = '#e8edf6'; ctx.stroke(); ctx.restore(); } });
  cuBox(-800, 80, 3600, 30, 4, '#b8c2d4'); for (let x = -400; x < 2600; x += 520) pPole(x, 80, 930);
  floor(930, '#8a92a6', 'rgba(40,40,60,0.18)'); }
function bgRoom(t, night = 1) { const cx = cuCamX(t); ctx.fillStyle = night ? '#9aa6d8' : '#ffe2b8'; ctx.fillRect(-800, -500, 3600, 1500);
  cuPlane(cx, 0.1, () => { pWindow(760, 170, 380, 330, night, t); cuBox(300, 220, 200, 150, 10, night ? '#c9b6f0' : '#ffd0a0'); kdText('★', 400, 300, 70, '#fff'); });
  floor(930, night ? '#6a6aa0' : '#e7a96a', 'rgba(40,30,60,0.15)'); if (night) { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#fff6cf'; ctx.beginPath(); ctx.moveTo(760 + (cx - 960) * 0.1, 500); ctx.lineTo(1140 + (cx - 960) * 0.1, 500); ctx.lineTo(1300, 1100); ctx.lineTo(600, 1100); ctx.fill(); ctx.restore(); } }
function bgSchool(t) { const cx = cuCamX(t); ctx.fillStyle = '#f4e3b8'; ctx.fillRect(-800, -500, 3600, 1500);
  cuPlane(cx, 0.2, () => { for (let i = -2; i < 14; i++) { const X = i * 150; cuBox(X, 300, 136, 520, 8, ['#7cc4e8', '#f0a0b8', '#9fd88a'][((i % 3) + 3) % 3]); kdLine([[X + 30, 340], [X + 106, 340]], 4, 'rgba(0,0,0,0.2)'); kdLine([[X + 30, 360], [X + 106, 360]], 4, 'rgba(0,0,0,0.2)'); kdCirc(X + 112, 560, 7, '#fff'); } });
  floor(820, '#d8c9a8', 'rgba(120,90,40,0.15)'); }
function bgCaf(t) { const cx = cuCamX(t); ctx.fillStyle = '#ffe9c2'; ctx.fillRect(-800, -500, 3600, 1500);
  cuPlane(cx, 0.2, () => { cuBox(-200, 520, 2600, 240, 10, '#c9d8e8'); cuBox(-200, 500, 2600, 30, 6, '#e8eef6'); for (let i = 0; i < 9; i++) cuBox(-100 + i * 280, 420, 200, 90, 10, '#f4b878'); kdText('COMEDOR', 960, 200, 80, '#ff7a1a', { stroke: '#fff', sw: 10 }); });
  floor(900, '#e0d2b0', 'rgba(120,90,40,0.12)'); }
function bgMuseum(t, night = 1) { const cx = cuCamX(t); ctx.fillStyle = night ? '#5a5a8a' : '#efe6d6'; ctx.fillRect(-800, -500, 3600, 1500);
  cuPlane(cx, 0.25, () => { for (let i = -1; i < 7; i++) { cuBox(i * 360 - 30, -200, 70, 1000, 6, night ? '#7a7aa8' : '#f8f2e6'); } pFrame(130, 220, 260, 200, '#7cb8e8'); pFrame(1500, 200, 300, 230, '#e8a07c'); });
  floor(900, night ? '#44446e' : '#c9b89a', 'rgba(0,0,0,0.12)'); if (night) { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#fff6cf'; ctx.beginPath(); ctx.ellipse(960, 1000, 500, 110, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
function bgDoctor(t) { const cx = cuCamX(t); ctx.fillStyle = '#d8f0ee'; ctx.fillRect(-800, -500, 3600, 1500);
  cuPlane(cx, 0.2, () => { cuBox(1340, 200, 300, 380, 10, '#ffffff'); kdText('❤', 1490, 300, 90, '#ef5b4c'); kdLine([[1380, 440], [1440, 440], [1460, 400], [1490, 480], [1520, 420], [1600, 420]], 6, '#3fb7a8'); cuBox(250, 260, 260, 260, 130, '#ffffff'); kdText('+', 380, 395, 160, '#ef5b4c'); });
  floor(900, '#b8d8d4', 'rgba(0,60,60,0.1)'); }
function bgLiving(t, night = 1) { const cx = cuCamX(t); ctx.fillStyle = night ? '#a88ab8' : '#ffdcb0'; ctx.fillRect(-800, -500, 3600, 1500);
  cuPlane(cx, 0.15, () => { pFrame(820, 170, 280, 180, '#9fd8a0'); pWindow(1500, 180, 260, 280, night, t); });
  floor(930, night ? '#7a5a7a' : '#d9a070', 'rgba(60,30,40,0.12)'); }
function bgHall(t) { const cx = cuCamX(t); ctx.fillStyle = '#b8b0d8'; ctx.fillRect(-800, -500, 3600, 1500);
  cuPlane(cx, 0.25, () => { pDoor(500, 900, '#c98a52'); pDoor(1500, 900, '#8ab0d8'); kdText('3A', 500, 520, 40, '#fff'); kdText('3B', 1500, 520, 40, '#fff'); pPlant(950, 900); pPlant(1150, 900); });
  floor(900, '#8a80a8', 'rgba(0,0,0,0.12)'); }
function bgStudio(t) { ctx.fillStyle = '#2a2350'; ctx.fillRect(-800, -500, 3600, 1500); for (let i = 0; i < 8; i++) { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = i % 2 ? '#ffd23f' : '#ff6fa0'; ctx.beginPath(); const x = -200 + i * 320 + Math.sin(t + i) * 60; ctx.moveTo(x, -100); ctx.lineTo(x - 160, 1000); ctx.lineTo(x + 160, 1000); ctx.fill(); ctx.restore(); }
  cuBox(-800, 880, 3600, 400, 0, '#3a3270'); for (let i = 0; i < 24; i++) kdCirc(-300 + i * 120, 880, 8, Math.sin(t * 5 + i) > 0 ? '#ffd23f' : '#fff'); }
function bgPlain(t, col = '#fff3d6') { ctx.fillStyle = col; ctx.fillRect(-800, -500, 3600, 1500); ctx.save(); ctx.globalAlpha = 0.08; for (let x = -800; x < 2800; x += 80) kdLine([[x, -500], [x, 1500]], 3, '#8a6a40'); ctx.restore(); }
function bgDream(t) { const g = ctx.createRadialGradient(960, 540, 50, 960, 540, 1200); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e6ecf8'); ctx.fillStyle = g; ctx.fillRect(-800, -500, 3600, 1500); }
function bgKitchenN(t) { bgKitchen(t); ctx.save(); ctx.fillStyle = 'rgba(30,30,90,0.28)'; ctx.fillRect(-800, -500, 3600, 1600); ctx.restore(); }
function pHorse(x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const c = '#c98a52';
  for (const dx of [-110, -70, 70, 110]) cuLimb([[dx, -170], [dx, 0]], 22, cuShade(c, 0.85)); cuBox(-150, -260, 300, 110, 50, c); cuLimb([[120, -230], [180, -330]], 50, c); cuBox(150, -380, 110, 70, 30, c); kdCirc(220, -360, 7, '#3a2418'); cuLimb([[-150, -220], [-200, -140]], 16, '#6a4020'); ctx.restore(); }
function brain(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [dx, dy, r] of [[-40, -20, 40], [0, -34, 44], [40, -20, 40], [-30, 18, 38], [30, 18, 38]]) cuBall(dx, dy, r, '#ffa8c0'); kdLine([[0, -60], [0, 50]], 4, '#d86a8a'); ctx.restore(); }
function pKey(x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.beginPath(); ctx.arc(-40, 0, 26, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = '#e0b030'; ctx.stroke(); cuBox(-16, -8, 90, 16, 4, '#e0b030'); cuBox(50, 8, 12, 20, 2, '#e0b030'); ctx.restore(); }
const _lying0 = lying; lying = function (x, y, s, p, o, t) { const k = _inShadow; _inShadow = true; try { _lying0(x, y, s, p, o, t); } finally { _inShadow = k; } };
