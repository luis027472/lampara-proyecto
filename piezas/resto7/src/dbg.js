// ===================== Dormir de pie — deeper, furnished backgrounds =====================
const WY = 720; // wall meets floor
const SH = cuShade;
function wallFill(col, top = -500) { const g = ctx.createLinearGradient(0, top, 0, WY); g.addColorStop(0, SH(col, 0.9)); g.addColorStop(1, SH(col, 1.04)); ctx.fillStyle = g; ctx.fillRect(-900, top, 3800, WY - top + 2); }
function stripes(col, w = 70) { ctx.save(); ctx.globalAlpha = 0.18; for (let x = -900; x < 2900; x += w * 2) { ctx.fillStyle = SH(col, 1.25); ctx.fillRect(x, -500, w, WY + 500); } ctx.restore(); }
function wains(col, h = 220) { ctx.fillStyle = col; ctx.fillRect(-900, WY - h, 3800, h); for (let x = -900; x < 2900; x += 120) kdLine([[x, WY - h + 30], [x, WY - 30]], 3, 'rgba(0,0,0,0.08)'); cuBox(-900, WY - h - 14, 3800, 18, 4, SH(col, 1.12)); }
function baseB(col) { cuBox(-900, WY - 22, 3800, 26, 0, col); }
// perspective floor: boards converge to a vanishing point far above
function floorP(col, plank = 1, tile = 0) { const g = ctx.createLinearGradient(0, WY, 0, 1250); g.addColorStop(0, SH(col, 0.9)); g.addColorStop(0.25, SH(col, 1.02)); g.addColorStop(1, SH(col, 0.95)); ctx.fillStyle = g; ctx.fillRect(-900, WY, 3800, 900);
  const vx = 960, vy = WY - 1500; ctx.save(); ctx.strokeStyle = 'rgba(40,25,20,0.12)'; ctx.lineWidth = 3;
  for (let x = -3000; x < 5000; x += tile ? 150 : 110) { const bx = vx + (x - vx) * (1500 - vy) / (WY - vy); ctx.beginPath(); ctx.moveTo(x, WY); ctx.lineTo(bx, 1500); ctx.stroke(); }
  for (let k = 1; k < 14; k++) { const y = WY + 12 * k * k * (tile ? 1.1 : 0.7); if (y > 1300) break; if (tile || plank) { ctx.beginPath(); ctx.moveTo(-900, y); ctx.lineTo(2900, y); ctx.stroke(); } }
  ctx.restore(); const ao = ctx.createLinearGradient(0, WY, 0, WY + 60); ao.addColorStop(0, 'rgba(30,20,40,0.22)'); ao.addColorStop(1, 'rgba(30,20,40,0)'); ctx.fillStyle = ao; ctx.fillRect(-900, WY, 3800, 60); }
function rug(x, y, rx, ry, c1, c2) { ctx.save(); for (const [k, c] of [[1, c1], [0.82, c2], [0.62, c1], [0.42, '#fffaf0']]) { ctx.beginPath(); ctx.ellipse(x, y, rx * k, ry * k, 0, 0, TAU); ctx.fillStyle = c; ctx.fill(); } ctx.restore(); }
function night(a = 0.32) { ctx.save(); ctx.fillStyle = `rgba(25,30,90,${a})`; ctx.fillRect(-900, -500, 3800, 1700); ctx.restore(); }
const foot = (x, w, a = 0.2) => cuCast(x, WY + 4, w, a);
// ---- furniture standing on the wall line ----
function fShelf(x, w = 260, h = 330, col = '#c98a52') { foot(x + w / 2, w * 0.55); cuBox(x, WY - h, w, h, 8, col); const R = RNG('sh' + x); for (let r = 0; r < 3; r++) { const y = WY - h + 20 + r * (h - 30) / 3; cuBox(x + 12, y + (h - 30) / 3 - 14, w - 24, 10, 2, SH(col, 0.8)); let bx = x + 18; while (bx < x + w - 40) { const bw = R.r(16, 30), bh = R.r(50, (h - 30) / 3 - 20); cuBox(bx, y + (h - 30) / 3 - 14 - bh, bw, bh, 3, ['#ef5b4c', '#4f8fe0', '#ffd23f', '#5fc46a', '#9b7fd1', '#ff9a6a'][R.i(0, 6)]); bx += bw + 4; } } }
function fWardrobe(x, w = 240, h = 420, col = '#e8b07a') { foot(x + w / 2, w * 0.55); cuBox(x, WY - h, w, h, 10, col); kdLine([[x + w / 2, WY - h + 14], [x + w / 2, WY - 30]], 4, SH(col, 0.7)); kdCirc(x + w / 2 - 16, WY - h / 2, 7, '#ffd23f'); kdCirc(x + w / 2 + 16, WY - h / 2, 7, '#ffd23f'); }
function fDesk(x, col = '#c98a52') { foot(x + 130, 160); cuBox(x + 20, WY - 150, 18, 150, 4, SH(col, 0.8)); cuBox(x + 222, WY - 150, 18, 150, 4, SH(col, 0.8)); cuBox(x + 150, WY - 140, 80, 120, 6, col); cuBox(x, WY - 168, 260, 22, 6, col); cuBox(x + 30, WY - 250, 110, 76, 8, '#3a3f4a'); cuBox(x + 38, WY - 242, 94, 60, 4, '#7fc4f2'); cuBox(x + 76, WY - 176, 18, 12, 2, '#3a3f4a');
  cuLimb([[x + 210, WY - 170], [x + 232, WY - 250]], 6, '#8a8f9a'); cuBox(x + 206, WY - 284, 56, 40, 14, '#ffd23f'); }
function fPlant(x, s = 1, pot = '#e07a4a') { foot(x, 60 * s); cuBox(x - 34 * s, WY - 70 * s, 68 * s, 70 * s, 12, pot); for (const [ox, oy, r] of [[-30, -110, 40], [24, -120, 44], [0, -160, 46], [-40, -160, 30], [40, -170, 32]]) cuBall(x + ox * s, WY + oy * s, r * s, oy < -150 ? '#5fbf5f' : '#4aa84f'); }
function fLamp(x) { foot(x, 50); cuLimb([[x, WY], [x, WY - 280]], 9, '#8a8f9a'); cuBox(x - 26, WY - 10, 52, 12, 5, '#8a8f9a'); cuPath([[x - 60, WY - 270], [x + 60, WY - 270], [x + 40, WY - 350], [x - 40, WY - 350]]); ctx.fillStyle = '#ffe08a'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = CU.ink; ctx.stroke(); }
function fFrame(x, y, w, h, col, inner) { cuBox(x, y, w, h, 6, '#c9a24a'); cuBox(x + 14, y + 14, w - 28, h - 28, 4, col); if (inner) inner(x + 14, y + 14, w - 28, h - 28); }
const artHills = (x, y, w, h) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); cuBall(x + w * 0.75, y + h * 0.3, h * 0.14, '#ffd23f'); cuBall(x + w * 0.3, y + h * 1.1, h * 0.6, '#6ac46a'); cuBall(x + w * 0.85, y + h * 1.2, h * 0.6, '#4aa84f'); ctx.restore(); };
function fWin(x, y, w, h, nightW, t) { cuBox(x - 16, y - 16, w + 32, h + 32, 10, '#fffaf0'); pWindow(x, y, w, h, nightW, t); if (!nightW) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); for (const [cx2, cy] of [[x + w * 0.3, y + h * 0.3], [x + w * 0.7, y + h * 0.22]]) { cuBall(cx2, cy, 26, '#fff'); cuBall(cx2 + 30, cy + 6, 20, '#fff'); } cuBall(x + w * 0.5, y + h * 1.1, h * 0.45, '#7fd07a'); ctx.restore(); }
  for (const sd of [-1, 1]) { const cxp = sd < 0 ? x - 40 : x + w + 4; cuBox(cxp, y - 30, 36, h + 80, 14, '#ef8a7a'); } cuBox(x - 60, y - 44, w + 120, 16, 6, '#8a5a3c'); }
function fClock(x, y, t) { cuBall(x, y, 48, '#fff'); kdLine([[x, y], [x, y - 30]], 6, CU.ink); kdLine([[x, y], [x + Math.cos(t) * 24, y + Math.sin(t) * 24]], 5, '#ef5b4c'); }
function fBunting(y, cols = ['#ef5b4c', '#ffd23f', '#4f8fe0', '#5fc46a', '#9b7fd1']) { kdLine([[-900, y], [2900, y + 10]], 3, '#8a6a40'); for (let i = 0; i < 60; i++) { const x = -880 + i * 64; kdPoly([[x, y], [x + 44, y + 1], [x + 22, y + 44]], cols[i % cols.length]); } }

// ---------- rooms ----------
function bgRoom(t, nightR = 1) { const cx = cuCamX(t);
  wallFill(nightR ? '#a9b8ee' : '#ffe2b8'); cuPlane(cx, 0.12, () => { stripes(nightR ? '#a9b8ee' : '#ffe2b8'); wains(nightR ? '#8a9ad8' : '#9fd6c8', 200);
    fWin(720, 130, 380, 300, nightR, t); fFrame(260, 170, 190, 150, '#bfe4f4', artHills); fFrame(1300, 200, 140, 180, '#ffd0a0', (x, y, w, h) => kdText('★', x + w / 2, y + h / 2, 70, '#fff'));
    fShelf(1520, 240, 330); fPlant(1830, 1.1); fWardrobe(-160); fLamp(560); baseB('#fffaf0'); });
  floorP(nightR ? '#8a7aa8' : '#e7a96a'); cuPlane(cx, 0.05, () => rug(1000, 840, 620, 90, '#7fb4e8', '#ffd0a0'));
  if (nightR) { night(0.25); ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#fff6cf'; ctx.beginPath(); ctx.moveTo(720 + (cx - 960) * 0.12, 430); ctx.lineTo(1100 + (cx - 960) * 0.12, 430); ctx.lineTo(1420, 1100); ctx.lineTo(560, 1100); ctx.fill(); ctx.restore(); } }
function bgLiving(t, nightR = 1) { const cx = cuCamX(t);
  wallFill(nightR ? '#c2a6d0' : '#ffdcb0'); cuPlane(cx, 0.12, () => { stripes(nightR ? '#c2a6d0' : '#ffdcb0', 50); wains('#e8b896', 180);
    fFrame(760, 150, 300, 200, '#9fd8a0', artHills); fFrame(1100, 190, 150, 150, '#ffb3c6'); fWin(1480, 150, 280, 280, nightR, t);
    foot(300, 200); cuBox(150, WY - 130, 300, 130, 10, '#8a5a3c'); cuBox(170, WY - 290, 260, 150, 10, '#2a2f3a'); cuBox(184, WY - 278, 232, 126, 4, nightR ? '#4f6fb8' : '#7fc4f2'); fPlant(520, 1); fLamp(1900); fShelf(-250, 260, 360); baseB('#fffaf0'); });
  floorP(nightR ? '#7a5a7a' : '#d9a070'); cuPlane(cx, 0.05, () => rug(960, 850, 640, 95, '#e86a8a', '#ffd23f')); if (nightR) night(0.25); }
function bgSchool(t) { const cx = cuCamX(t);
  wallFill('#f4e3b8'); cuPlane(cx, 0.15, () => { wains('#7cc4b0', 240); fBunting(90);
    for (let i = -2; i < 16; i++) { const X = -300 + i * 130; if (i > 4 && i < 8) continue; foot(X + 60, 70, 0.15); cuBox(X, WY - 420, 120, 420, 6, ['#4f8fe0', '#ef8a5a', '#5fc46a'][((i % 3) + 3) % 3]); for (const yy of [60, 80, 100]) kdLine([[X + 30, WY - 420 + yy], [X + 90, WY - 420 + yy]], 4, 'rgba(0,0,0,0.2)'); kdCirc(X + 100, WY - 220, 7, '#fff'); }
    cuBox(370, 200, 380, 260, 10, '#c98a52'); cuBox(386, 216, 348, 228, 4, '#e8c89a'); for (const [x, y, c] of [[410, 240, '#ffd23f'], [560, 250, '#9fd8ff'], [450, 340, '#ffb3c6'], [610, 350, '#bff0a8']]) { cuBox(x, y, 110, 80, 4, c); kdCirc(x + 55, y + 8, 6, '#ef5b4c'); }
    fClock(1000, 170, t * 0.5); fPlant(860, 0.9); baseB('#5a9a8a'); });
  floorP('#e0cfa8', 0, 1); }
function bgCaf(t) { const cx = cuCamX(t);
  wallFill('#ffe9c2'); cuPlane(cx, 0.15, () => { for (let x = -900; x < 2900; x += 70) for (let y = WY - 300; y < WY; y += 70) kdRR(x + 3, y + 3, 64, 64, 6, ((x + y) / 70) % 2 ? '#bfe6e0' : '#d8f2ec');
    cuBox(-200, 110, 2400, 120, 14, '#ff7a1a'); kdText('COMEDOR', 960, 172, 70, '#fff', { stroke: '#a84a10', sw: 10 });
    for (let i = 0; i < 4; i++) { cuBox(60 + i * 260, 260, 220, 140, 10, '#2f3a4a'); for (let k = 0; k < 3; k++) kdLine([[80 + i * 260, 300 + k * 30], [200 + i * 260, 300 + k * 30]], 5, ['#ffd23f', '#fff', '#9fd8ff'][k]); }
    foot(1500, 500); cuBox(1100, WY - 230, 900, 230, 10, '#c9d8e8'); cuBox(1080, WY - 250, 940, 30, 8, '#e8eef6'); for (let i = 0; i < 5; i++) { cuBox(1130 + i * 170, WY - 300, 140, 60, 18, '#ffffff'); cuBall(1170 + i * 170, WY - 300, 22, ['#ffd23f', '#ef8a5a', '#5fc46a', '#ff6fa0', '#9fd0e8'][i]); }
    fPlant(-120, 1.1); baseB('#e0b080'); });
  floorP('#e0d2b0', 0, 1); cuPlane(cx, 0.04, () => { for (const x of [-250, 2150]) { cuCast(x, 860, 160, 0.2); cuBox(x - 150, 760, 300, 26, 8, '#f4b878'); cuBox(x - 130, 786, 16, 80, 4, '#c98a52'); cuBox(x + 114, 786, 16, 80, 4, '#c98a52'); } }); }
function bgMuseum(t, nightM = 1) { const cx = cuCamX(t);
  wallFill(nightM ? '#8a86b8' : '#efe6d6'); cuPlane(cx, 0.2, () => { wains(nightM ? '#6e6a9e' : '#d8c8b0', 160);
    for (let i = -1; i < 8; i++) { const X = i * 380 - 60; foot(X + 40, 60, 0.15); cuBox(X, -200, 80, WY + 200, 6, nightM ? '#a4a0cc' : '#f8f2e6'); cuBox(X - 14, WY - 40, 108, 40, 4, nightM ? '#bdb9e0' : '#fffaf0'); cuBox(X - 14, 60, 108, 30, 4, nightM ? '#bdb9e0' : '#fffaf0'); }
    fFrame(140, 190, 240, 190, '#7cb8e8', artHills); fFrame(520, 230, 180, 230, '#e8a07c', (x, y, w, h) => cuBall(x + w / 2, y + h / 2, 50, '#ffd23f')); fFrame(1470, 180, 300, 220, '#9fd8a0', artHills); fFrame(1880, 230, 160, 200, '#c9a0e8');
    for (const x of [960, 1250]) { pPedestal(x, WY, 110); cuBall(x, WY - 175, 44, ['#4f8fe0', '#ef8a5a'][x % 2]); cuBox(x - 20, WY - 230, 40, 30, 6, ['#4f8fe0', '#ef8a5a'][x % 2]); }
    baseB(nightM ? '#56527e' : '#b8a888'); });
  floorP(nightM ? '#5a5688' : '#c9b89a', 0, 1); cuPlane(cx, 0.05, () => { for (const x of [-260, 2180]) { cuCast(x, 900, 30, 0.2); cuLimb([[x, 900], [x, 760]], 10, '#c9a24a'); cuBall(x, 750, 14, '#e0b030'); } ctx.beginPath(); ctx.moveTo(-260, 780); ctx.quadraticCurveTo(960, 840, 2180, 780); ctx.lineWidth = 12; ctx.strokeStyle = '#c23f3f'; ctx.stroke(); });
  if (nightM) { night(0.28); ctx.save(); ctx.globalAlpha = 0.14; ctx.fillStyle = '#fff6cf'; ctx.beginPath(); ctx.ellipse(960, 950, 560, 120, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
function bgDoctor(t) { const cx = cuCamX(t);
  wallFill('#d8f0ee'); cuPlane(cx, 0.15, () => { wains('#a8dcd6', 220);
    cuBox(1280, 160, 220, 300, 10, '#ffffff'); ['E', 'F P', 'T O Z', 'L P E D'].forEach((r, i) => kdText(r, 1390, 210 + i * 64, 54 - i * 10, CU.ink));
    cuBox(250, 200, 230, 230, 115, '#ffffff'); kdText('+', 365, 320, 150, '#ef5b4c');
    fWin(620, 160, 320, 260, 0, t);
    foot(1700, 160); cuBox(1580, WY - 300, 240, 300, 10, '#ffffff'); for (const y of [WY - 280, WY - 190, WY - 100]) { cuBox(1596, y, 208, 80, 6, '#eef8f8'); kdLine([[1680, y + 40], [1720, y + 40]], 6, '#8a8f9a'); }
    foot(1000 + 160, 260); cuBox(1000, WY - 150, 320, 40, 14, '#7fc4f2'); cuBox(1010, WY - 112, 20, 112, 4, '#8a8f9a'); cuBox(1290, WY - 112, 20, 112, 4, '#8a8f9a'); cuBox(1000, WY - 190, 90, 40, 16, '#ffffff');
    fPlant(-80, 1.1); baseB('#7fb8b0'); });
  floorP('#c8e4e0', 0, 1); }
function bgHall(t) { const cx = cuCamX(t);
  wallFill('#c8c0e4'); cuPlane(cx, 0.2, () => { stripes('#c8c0e4', 40); wains('#a49ccc', 200);
    for (const [x, c, n] of [[500, '#c98a52', '3A'], [1500, '#8ab0d8', '3B']]) { pDoor(x, WY, c); cuBox(x - 36, WY - 400, 72, 40, 8, '#fff'); kdText(n, x, WY - 380, 34, CU.ink); cuBox(x - 110, WY - 8, 220, 14, 4, '#9a6a4a'); }
    fPlant(950, 1); fPlant(1150, 1); for (const x of [200, 1000, 1800]) { cuBox(x - 24, 180, 48, 60, 14, '#ffe08a'); } baseB('#fffaf0'); });
  floorP('#9a90b8', 0, 1); cuPlane(cx, 0.05, () => rug(960, 840, 900, 70, '#ef8a7a', '#ffd0a0')); }
function bgBath(t) { const cx = cuCamX(t);
  wallFill('#e8f6fb'); cuPlane(cx, 0.15, () => { for (let x = -900; x < 2900; x += 80) for (let y = 0; y < WY; y += 80) kdRR(x + 3, y + 3, 74, 74, 8, ((x + y) / 80) % 2 ? '#bfe8f4' : '#d6f2fa');
    cuBox(1480, 160, 220, 280, 100, '#ffffff'); cuBox(1496, 176, 188, 248, 90, '#cfeefa'); cuBox(1540, 470, 100, 26, 8, '#ffffff');
    cuBox(240, 220, 34, 300, 10, '#c9ced8'); cuBox(250, 260, 140, 220, 20, '#ff9ab8'); fPlant(1900, 0.9, '#9fd0e8'); baseB('#9fd0e8'); });
  floorP('#cfe6f0', 0, 1); }
function bgBank(t) { const cx = cuCamX(t);
  wallFill('#e8f0dc'); cuPlane(cx, 0.15, () => { wains('#c8d8b0', 200); cuBox(1380, 120, 420, 120, 16, '#4f8fe0'); kdText('BANCO', 1590, 182, 70, '#fff', { stroke: '#1f3a7a', sw: 10 });
    foot(1590, 380); cuBox(1220, WY - 300, 740, 300, 10, '#c98a52'); for (let i = 0; i < 3; i++) { cuBox(1250 + i * 240, WY - 480, 200, 180, 8, '#bfe6f6'); cuBox(1290 + i * 240, WY - 300, 120, 20, 4, '#8a5a3c'); }
    fClock(400, 200, t * 0.3); fPlant(150, 1.1); fFrame(560, 180, 220, 160, '#ffd0a0', artHills); baseB('#a8b890'); });
  floorP('#d8d4c8', 0, 1); cuPlane(cx, 0.04, () => { for (const x of [380, 1640]) { cuCast(x, 870, 30, 0.2); cuLimb([[x, 870], [x, 720]], 10, '#c9a24a'); cuBall(x, 712, 14, '#e0b030'); } ctx.beginPath(); ctx.moveTo(380, 740); ctx.quadraticCurveTo(1010, 800, 1640, 740); ctx.lineWidth = 12; ctx.strokeStyle = '#c23f3f'; ctx.stroke(); }); }
function bgStop(t) { const cx = cuCamX(t);
  const g = ctx.createLinearGradient(0, -300, 0, 600); g.addColorStop(0, '#6ab8f0'); g.addColorStop(1, '#dff2ff'); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1300);
  cuPlane(cx, 0.6, () => { for (let i = 0; i < 9; i++) { const x = -400 + i * 330, h = 300 + (i * 97 % 3) * 90; cuBox(x, 600 - h, 260, h, 6, ['#f4c59a', '#c8d8f0', '#f6b0a4', '#d8c6ec'][i % 4]); for (let r = 0; r < h / 90 - 1; r++) for (let c = 0; c < 3; c++) kdRR(x + 24 + c * 80, 630 - h + r * 90, 50, 56, 6, '#7fc4f2'); } });
  cuPlane(cx, 0.3, () => { for (let i = 0; i < 14; i++) { cuLimb([[-300 + i * 260, 640], [-300 + i * 260, 520]], 16, '#8a5a3c'); cuBall(-300 + i * 260, 480, 70, i % 2 ? '#3f9a4a' : '#4fae55'); } });
  ctx.fillStyle = '#5a5f6e'; ctx.fillRect(-900, 600, 3800, 90); for (let x = -900; x < 2900; x += 200) cuBox(x, 640, 100, 10, 2, '#fff');
  cuBox(-900, 684, 3800, 26, 0, '#b8b8c0'); floorP('#d8d2c8', 0, 1);
  cuPlane(cx, 0.08, () => { foot(1500, 260, 0.25); cuBox(1300, 260, 20, 460, 4, '#8a8f9a'); cuBox(1680, 260, 20, 460, 4, '#8a8f9a'); cuBox(1280, 230, 440, 40, 10, '#ef5b4c'); ctx.save(); ctx.globalAlpha = 0.4; cuBox(1320, 270, 360, 300, 4, '#bfe6f6'); ctx.restore(); cuBox(1340, 600, 320, 26, 8, '#c98a52');
    cuBox(1740, 200, 90, 90, 45, '#4f8fe0'); kdText('BUS', 1785, 248, 30, '#fff'); cuLimb([[1785, 290], [1785, WY]], 10, '#8a8f9a'); }); }
function bgPlain(t, col = '#fff3d6') { const g = ctx.createRadialGradient(960, 480, 100, 960, 540, 1300); g.addColorStop(0, SH(col, 1.04)); g.addColorStop(1, SH(col, 0.86)); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1700);
  const R = RNG('pl' + col); for (let i = 0; i < 26; i++) { ctx.save(); ctx.globalAlpha = 0.12; ctx.translate(R.r(-200, 2100), R.r(-100, 1100)); ctx.rotate(R.r(0, 3)); kdText(['★', '❤', '+', '○'][i % 4], 0, 0, R.r(30, 60), SH(col, 0.55)); ctx.restore(); } }

// ---------- bus interior ----------
const BUS_Y = 150; // overhead rail
function busStrap(x, y1 = BUS_Y, len = 260, sw = 0) { ctx.save(); ctx.translate(x, y1); ctx.rotate(sw); cuLimb([[0, 0], [0, len - 30]], 8, '#c9ced8'); ctx.beginPath(); ctx.arc(0, len - 10, 22, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#ffd23f'; ctx.stroke(); ctx.restore(); }
function bgBus(t) { const cx = cuCamX(t);
  wallFill('#dfe6f2'); cuPlane(cx, 0.12, () => {
    for (let i = -2; i < 8; i++) { const X = -400 + i * 400; ctx.save(); ctx.beginPath(); ctx.roundRect(X, 200, 340, 220, 22); ctx.fillStyle = '#1a2450'; ctx.fill(); ctx.clip(); for (let k = 0; k < 7; k++) { const lx = ((k * 310 - t * 700) % 2200 + 2200) % 2200 - 400; cuBox(X + lx * 0.25, 300 + (k % 3) * 18, 60, 140, 4, '#2a3670'); kdCirc(X + lx * 0.25 + 30, 330 + (k % 3) * 18, 6, '#ffd98a'); } ctx.restore(); cuBox(X - 6, 194, 352, 232, 24, 'rgba(0,0,0,0)', { line: '#b8c2d4', w: 12 }); }
    wains('#4f8fe0', 260); kdLine([[-900, WY - 120], [2900, WY - 120]], 6, '#ffd23f');
    for (let i = -2; i < 8; i++) { const X = -380 + i * 400; foot(X + 160, 160, 0.15); cuBox(X, WY - 340, 300, 230, 40, '#ef5b4c'); cuBox(X - 10, WY - 140, 320, 50, 18, '#d84a3c'); cuBox(X + 20, WY - 90, 20, 90, 4, '#8a8f9a'); cuBox(X + 260, WY - 90, 20, 90, 4, '#8a8f9a'); }
    baseB('#3a4a6e'); });
  // passengers sitting along the wall
  cuPlane(cx, 0.12, () => { const SEAT = [[-180, C_KID2, 'tired'], [220, C_DIR, 'sleep'], [620, C_TUR[0], 'tired'], [1420, C_ROSA, 'deadpan'], [1820, C_TUR[1], 'sleep'], [2220, C_COMP, 'tired']];
    for (const [x, c, m] of SEAT) { _inChar++; const k = _inShadow; _inShadow = true; _cuChar0(x, WY - 92, 0.72, { sit: 1, la: [0.3, -0.6], ra: [0.3, -0.6], mood: m, tilt: m === 'sleep' ? 0.12 : 0 }, c, t, null); _inShadow = k; _inChar--; } });
  floorP('#8a92a6', 0, 1); ctx.fillStyle = 'rgba(255,210,63,0.5)'; ctx.fillRect(-900, WY + 140, 3800, 10);
  // overhead rail + poles (foreground, no parallax)
  cuBox(-900, BUS_Y - 14, 3800, 22, 10, '#c9ced8'); for (const x of [180, 1360, 2100]) cuLimb([[x, BUS_Y], [x, FL + 10]], 14, '#d8dce4'); }
