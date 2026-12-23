// ===================== Doom en el kínder — prueba 1 minuto =====================
const C_VIC = { kid: 1, top: '#2f6b3a', sleeve: '#2f6b3a', hood: '#265a30', pants: '#1d1d26', shoes: '#ffffff', hair: 'spiky', glasses: 1, logo: 1, seed: 0.9 };
const C_VICM = { ...C_VIC, mask: 'card' };
const C_DOOM = { top: '#7d8592', sleeve: '#7d8592', pants: '#5a606c', shoes: '#3a3f48', hair: 'spiky', hoodUp: '#24552e', mask: 'metal', cape: '#2f6b3a', logo: 0, seed: 0.9 };
const C_DBOT = { top: '#9aa1ad', sleeve: '#9aa1ad', pants: '#6a707c', shoes: '#3a3f48', hair: 'none', hoodUp: '#2f6b3a', mask: 'metal', seed: 3.3 };
const C_TEACH = { top: '#3fb7a8', sleeve: '#3fb7a8', skirt: '#8a5a3c', pants: '#3a2a2a', shoes: '#5a3a2a', hair: 'bun', hairC: '#5a3a2a', seed: 2.2 };

// mask over the face (head coordinates, radius 64)
function cuMask(o, p, t) {
  const metal = o.mask === 'metal', col = metal ? '#9aa1ad' : '#b9b2a2';
  ctx.save(); ctx.beginPath(); ctx.moveTo(-50, -34); ctx.quadraticCurveTo(0, -46, 50, -34); ctx.lineTo(46, 26); ctx.quadraticCurveTo(0, 62, -46, 26); ctx.closePath();
  const g = ctx.createLinearGradient(-50, -40, 50, 50); g.addColorStop(0, SH(col, 1.2)); g.addColorStop(1, SH(col, 0.85)); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.restore();
  const glow = metal ? '#7dff8a' : '#1d1d26';
  for (const sd of [-1, 1]) { cuBox(sd * 24 - 15, -14, 30, 11, 5, glow, { w: 4 }); }
  kdLine([[-16, 26], [16, 26]], 5, CU.ink); if (metal) { for (const [x, y] of [[-38, -22], [38, -22], [-34, 18], [34, 18], [0, -36]]) cuBall(x, y, 4, '#5a606c'); kdLine([[0, -30], [0, 10]], 4, 'rgba(0,0,0,0.25)'); }
  else { kdLine([[-50, -6], [-64, -10]], 3, '#e8e2d0'); kdLine([[50, -6], [64, -10]], 3, '#e8e2d0'); kdLine([[-30, 40], [-10, 36]], 3, 'rgba(90,70,40,0.4)'); }
}
// villain cape behind the body
function cape(x, y, s, col, t, open = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const w = Math.sin(t * 2) * 14;
  kdPoly([[-50, -300], [50, -300], [120 * open + w, -6], [-120 * open + w * 0.6, -6]], col, { line: CU.ink, w: 7 }); kdPoly([[-40, -290], [40, -290], [90 * open + w, -16], [-90 * open, -16]], SH(col, 0.8)); ctx.restore(); }
function doom(x, y, s, pose, t, keys) { cape(x, y, s, C_DOOM.cape, t); if (keys) cuAct(x, y, s, keys, C_DOOM, t); else cuChar(x, y, s, pose, C_DOOM, t); }
// toilet-paper robot
function tpBot(x, y, s, t, ph, hue) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const st = Math.sin(t * 9 + ph);
  cuShadow(0, 4, 44); for (const sd of [-1, 1]) cuLimb([[sd * 14, -20], [sd * 14 + st * sd * 6, 0]], 10, '#8a8f9a');
  cuBox(-34, -120, 68, 102, 16, '#f6f3ea'); for (const yy of [-92, -64, -40]) kdLine([[-30, yy], [30, yy]], 2.5, 'rgba(120,110,90,0.35)');
  for (const sd of [-1, 1]) cuLimb([[sd * 34, -80], [sd * 58, -64 + st * 10 * sd], [sd * 66, -84 + st * 8]], 7, hue);
  for (const sd of [-1, 1]) { cuBall(sd * 14, -96, 11, ['#ef5b4c', '#4f8fe0', '#ffd23f'][Math.abs(ph | 0) % 3]); kdCirc(sd * 14 - 3, -96, 2, CU.ink); kdCirc(sd * 14 + 3, -96, 2, CU.ink); }
  kdLine([[-10, -70], [10, -70]], 4, CU.ink); ctx.restore(); }
function whistle(x, y, k) { if (k <= 0) return; cuBox(x - 4, y - 10, 34, 20, 8, '#ffd23f', { w: 4 }); }
function shoeBox(x, y, open = 1) { cuBox(x - 140, y - 110, 280, 110, 10, '#e07a4a'); kdText('ZAPATOS', x, y - 50, 30, '#fff'); if (open >= 1) cuBox(x - 150, y - 134, 300, 26, 8, '#c8603a'); }
// castle background
function bgCastle(t) { const cx = cuCamX(t); wallFill('#3c4258');
  ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 4; for (let r = 0; r < 12; r++) { const y = -500 + r * 100; ctx.beginPath(); ctx.moveTo(-900, y); ctx.lineTo(2900, y); ctx.stroke(); for (let x = -900 + (r % 2) * 90; x < 2900; x += 180) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 100); ctx.stroke(); } } ctx.restore();
  cuPlane(cx, 0.9, () => { for (const x of [260, 1660]) { cuBox(x - 90, 40, 180, 300, 90, '#7dff8a'); ctx.save(); ctx.globalAlpha = 0.5; cuBox(x - 70, 60, 140, 270, 70, '#1d4a2a'); ctx.restore(); kdLine([[x, 40], [x, 340]], 8, '#2a2f40'); }
    for (const x of [620, 1300]) { cuBox(x - 70, -60, 140, 420, 8, '#2f6b3a'); kdPoly([[x - 70, 360], [x, 420], [x + 70, 360]], '#2f6b3a', { line: CU.ink, w: 6 }); cuBall(x, 120, 44, '#d4a83a'); kdText('D', x, 128, 54, '#2f6b3a'); }
    for (const x of [440, 1480]) { cuBox(x - 10, 360, 20, 70, 4, '#6a5a4a'); const f = 1 + Math.sin(t * 13 + x) * 0.15; cuBall(x, 340, 22 * f, '#7dff8a'); cuBall(x, 344, 12 * f, '#e8ffe8'); } });
  floorP('#4a4f62', 0, 1); }
function timeMachine(x, y, s, t, on) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cuBox(-150, -20, 300, 40, 12, '#5a606c');
  ctx.beginPath(); ctx.arc(0, -220, 190, 0, TAU); ctx.lineWidth = 40; ctx.strokeStyle = '#8a909c'; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = CU.ink; ctx.beginPath(); ctx.arc(0, -220, 212, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -220, 168, 0, TAU); ctx.stroke();
  if (on) { ctx.save(); ctx.beginPath(); ctx.arc(0, -220, 166, 0, TAU); ctx.clip(); ctx.fillStyle = '#1d4a2a'; ctx.fillRect(-170, -390, 340, 340); for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let k = 0; k < 60; k++) { const a = k * 0.2 + t * 4 + i * 1.57, r = k * 2.6; const px = Math.cos(a) * r, py = -220 + Math.sin(a) * r; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 10; ctx.strokeStyle = '#7dff8a'; ctx.stroke(); } ctx.restore(); }
  for (let i = 0; i < 8; i++) { const a = i * 0.785; cuBall(Math.cos(a) * 190, -220 + Math.sin(a) * 190, 12, on ? '#7dff8a' : '#3a3f48'); } ctx.restore(); }
function gmat(x, y, w) { cuCast(x, y + 6, w * 0.55, 0.2); cuBox(x - w / 2, y - 26, w, 30, 12, '#ffd96a'); for (let i = 0; i < 4; i++) { const px = x - w / 2 + 60 + i * (w - 120) / 3; cuBall(px, y - 11, 10, '#e0a030'); kdLine([[px, y - 20], [px + 14, y - 26]], 4, '#a8701a'); } }
function greenFlash(t, t0, d = 0.5) { const u = (t - t0) / d; if (u < 0 || u > 1) return; DEFER.push(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = (1 - u) * 0.85; ctx.fillStyle = '#b8ffb8'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); }

const S_A = [
  // 1 — twelve toilet-paper robots march across the classroom
  [0.0, bgSchool, [1.0, 760, 560], [1.15, 1120, 600], (t) => {
    for (let i = 0; i < 12; i++) { const row = i % 2, col = (i / 2) | 0, x = 260 + col * 190 + t * 34 + row * 80, y = FL - 30 + row * 60; tpBot(x, y, 0.9 + row * 0.1, t, i, ['#ef5b4c', '#ffd23f', '#4fbf6a', '#9b7fd1'][i % 4]); }
    if (t > 4.8 && t < 9.0) tag('OJOS DE BOTONES', 960, 235, popK(t, 4.8), '#4f8fe0', 44);
    if (t > 9.2) tag('MISIÓN: EL ARENERO', 1180, 235, popK(t, 9.2), '#ef5b4c', 50); }],
  // 2 — the general on a tiny chair raises his fist
  [11.1, bgSchool, [1.25, 960, 640], [1.05, 960, 560], (t) => {
    for (let i = 0; i < 6; i++) tpBot(420 + i * 210 - (i > 2 ? -260 : 0), FL + 70, 1.0, t, i, ['#ef5b4c', '#ffd23f', '#4fbf6a'][i % 3]);
    pChair(960, FL - 80, '#4f8fe0', 1); cuAct(960, FL - 80, 1.05, [[11.1, { la: [0.3, 0.2], ra: [0.3, 0.2], mood: 'determined' }], [17.2, { la: [0.3, 0.2], ra: [2.9, 0.4], mood: 'determined' }, 0.3]], C_VICM, t);
    if (t > 15.1 && t < 17.0) tag('CAPUCHA VERDE', 1420, 360, popK(t, 15.1), '#2f6b3a', 42);
    if (t > 17.8) kdText('¡AL ATAQUE!', 960, 230, 78 * popK(t, 17.8), '#ef5b4c', { stroke: '#fff', sw: 12 }); }],
  // 3 — the invasion lasts 40 seconds; the teacher confiscates the army
  [18.5, bgSchool, [1.0, 960, 560], [1.12, 960, 580], (t) => {
    const n = Math.max(0, 40 - Math.floor((t - 19.9) * 13)); if (t > 19.9 && t < 21.4) tag((t < 20.6 ? '40' : String(Math.max(0, n))) + ' SEG', 960, 235, popK(t, 19.9), '#ef5b4c', 54);
    shoeBox(1480, FL, t > 25.2 ? 1 : 0);
    const into = (i) => clamp((t - 22.6 - i * 0.12) / 0.5);
    for (let i = 0; i < 8; i++) { const u = into(i); if (u >= 1) continue; const x0 = 200 + i * 120, x = lerp(x0, 1480, EZ.io(u)), y = lerp(FL, FL - 120, u) - Math.sin(u * Math.PI) * 260; tpBot(x, y, 0.75 * (1 - u * 0.4), t, i, ['#ef5b4c', '#ffd23f', '#4fbf6a'][i % 3]); }
    cuAct(1150, FL, 1.1, [[18.5, { ...PZ2.idle, mood: 'deadpan', look: [-1, 0] }], [21.4, { ...PZ2.pointL, mood: 'deadpan', look: [-1, 0] }, 0.3], [22.6, { ...PZ2.hands, mood: 'deadpan', look: [1, 0] }, 0.3]], C_TEACH, t);
    cuAct(560, FL, 1.0, [[18.5, { ...PZ2.up, mood: 'determined' }], [21.4, { ...PZ2.shock, mood: 'shock', look: [1, 0] }, 0.25], [24.0, { ...PZ2.head, mood: 'shock', look: [1, 0] }, 0.3]], C_VICM, t);
    if (t > 21.4 && t < 23.0) { whistle(1180, FL - 290, 1); kdText('¡PRIIII!', 1300, 380, 70 * popK(t, 21.4), '#ffd23f', { stroke: CU.ink, sw: 10 }); } }],
  // 4 — who you really are: Doctor Doom, monarch of Latveria
  [26.7, bgCastle, [1.0, 960, 540], [1.15, 960, 560], (t) => {
    doom(960, FL, 1.25, null, t, [[26.7, { ...PZ2.cross, mood: 'determined' }], [29.6, { ...PZ2.wag, mood: 'determined' }, 0.4]]);
    if (t > 27.2) tag('DOCTOR DOOM', 960, 235, popK(t, 27.2), '#2f6b3a', 64);
    if (t > 28.1 && t < 31.0) tag('MONARCA DE LATVERIA', 520, 470, popK(t, 28.1), '#d4a83a', 42);
    if (t > 30.1) tag('ENEMIGO N.º 1 DE LOS 4 FANTÁSTICOS', 1400, 470, popK(t, 30.1), '#4f8fe0', 34); }],
  // 5 — ...and you just lost a war against a woman with a whistle
  [32.9, bgSchool, [1.2, 960, 600], [1.3, 960, 620], (t) => {
    shoeBox(1350, FL, 1); cuChar(1080, FL, 1.1, { ...PZ2.cross, mood: 'deadpan', look: [-1, 0] }, C_TEACH, t); whistle(1110, FL - 290, 1);
    cuChar(720, FL, 1.0, { ...PZ2.limp, mood: 'cry', tilt: 0.12 }, C_VICM, t);
    if (t > 35.0) kdText('PERDISTE', 960, 260, 80 * popK(t, 35.0), '#ef5b4c', { stroke: '#fff', sw: 12 }); }],
  // 6 — hours earlier: the castle, the Doombots, the time machine
  [36.6, bgCastle, [1.0, 960, 540], [1.1, 900, 540], (t) => {
    if (t > 37.1) tag('HACE UNAS HORAS…', 960, 235, popK(t, 37.1), '#3a3f5c', 48);
    timeMachine(1380, FL, 1.05, t, t > 40.5);
    for (const [x, sc] of [[260, 0.85], [420, 0.9]]) cuChar(x, FL - 20, sc, { ...PZ2.idle, mood: 'deadpan' }, C_DBOT, t);
    if (t > 39.6 && t < 40.6) tag('DOOMBOTS', 340, 400, popK(t, 39.6), '#7d8592', 40);
    doom(820, FL, 1.15, null, t, [[36.6, { ...PZ2.idle, mood: 'determined', look: [1, 0] }], [40.5, { ...PZ2.pointR, mood: 'determined', look: [1, 0] }, 0.35]]);
    if (t > 41.4) tag('MÁQUINA DEL TIEMPO', 1380, 360, popK(t, 41.4), '#2f6b3a', 40); }],
  // 7 — green flash, a crash
  [42.9, bgCastle, [1.1, 960, 560], [1.4, 1100, 520], (t) => { shake(t, 42.9, 2.2, 22); greenFlash(t, 43.3, 1.0);
    timeMachine(1300, FL, 1.1, t, 1); doom(800, FL, 1.15, { ...PZ2.shock, mood: 'shock', look: [1, 0] }, t);
    if (t > 44.4) kdText('¡KA-BOOM!', 960, 260, 110 * popK(t, 44.4), '#7dff8a', { stroke: CU.ink, sw: 14 }); }],
  // 8 — you wake on a nap mat with giraffes
  [45.4, bgSchool, [1.3, 960, 700], [1.1, 960, 620], (t) => { night(0.18);
    gmat(960, FL, 640);
    if (t < 47.4) lying(1010, FL - 60, 1.0, { la: [0.3, 0.2], ra: [0.3, 0.2], mood: t < 46.6 ? 'sleep' : 'shock', look: [0, -1] }, C_VIC, t);
    else cuAct(960, FL - 18, 1.0, [[47.4, { la: [1.0, -0.4], ra: [1.0, -0.4], sit: 1, mood: 'shock', look: [0, 0] }], [48.0, { la: [1.0, -0.4], ra: [1.0, -0.4], sit: 1, mood: 'shock', look: [-1, 0.2] }, 0.3]], C_VIC, t);
    if (t > 47.5) kdText('?!', 1100, 520, 90 * popK(t, 47.5), '#ef5b4c', { stroke: '#fff', sw: 10 }); }],
  // 9 — tiny hands, dangling feet, a label that says VICTOR
  [48.9, bgSchool, [1.35, 960, 640], [1.2, 960, 600], (t) => {
    pChair(960, FL - 65, '#ffd23f', 1); const swing = Math.sin(t * 5) * 0.35;
    cuChar(960, FL, 1.05, { la: [1.1, -0.9], ra: [1.1, -0.9], sit: 1, ll: [0.1 + swing, 0], rl: [0.1 - swing, 0], mood: 'shock', look: [0, 0.8] }, C_VIC, t);
    if (t > 49.8 && t < 51.0) tag('MANOS DIMINUTAS', 1400, 380, popK(t, 49.8), '#4f8fe0', 42);
    if (t > 50.7 && t < 53.0) tag('PIES AL AIRE', 520, 520, popK(t, 50.7), '#9b7fd1', 42);
    if (t > 53.6) { ctx.save(); ctx.translate(1350, 360); ctx.rotate(-0.06); const k = popK(t, 53.6); ctx.scale(k, k); cuBox(-170, -60, 340, 120, 14, '#fff'); kdText('VICTOR', 0, 10, 72, '#2f6b3a'); ctx.restore(); kdLine([[1190, 400], [1020, 560]], 5, '#ef5b4c'); } }],
  // 10 — the mirror: not a single scar
  [55.8, bgBath, [1.0, 960, 540], [1.2, 960, 520], (t) => {
    cuBox(760, 160, 400, 470, 24, '#c9a24a'); ctx.save(); ctx.beginPath(); ctx.roundRect(784, 184, 352, 422, 16); ctx.clip(); ctx.fillStyle = '#d9eef4'; ctx.fillRect(784, 184, 352, 422);
    cuChar(960, 790, 1.35, { la: [0.3, 0.2], ra: [0.3, 0.2], mood: t > 58.4 ? 'happy' : 'shock', look: [0, 0] }, C_VIC, t);
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.moveTo(800, 600); ctx.lineTo(1000, 190); ctx.lineTo(1060, 190); ctx.lineTo(860, 600); ctx.fill(); ctx.restore();
    cuBox(700, 640, 520, 60, 14, '#f4f1ea');
    if (t > 59.9) tag('0 CICATRICES', 960, 235, popK(t, 59.9), '#4fbf6a', 60); }],
];
