// ===================== Doom en el kínder — primera mitad (61–275 s) =====================
const C_MIA = { kid: 1, top: '#ff6fa0', pants: '#4f8fe0', shoes: '#ffffff', hair: 'pigtails', hairC: '#6b3b1f', seed: 0.2 };
const C_TOMIK = { ...C_TOMI };
const C_RIC = { kid: 1, top: '#4f8fe0', pants: '#2a3a6e', shoes: '#ffffff', hair: 'short', hairC: '#5a3a2a', glasses: 1, seed: 5.1 };
const C_BIG = { kid: 1, top: '#ef5b4c', pants: '#3a3a4a', shoes: '#2a2a2a', hair: 'short', hairC: '#1d1d1d', seed: 6.1 };
const C_KIDY = { kid: 1, top: '#ffd23f', pants: '#8a5a3c', shoes: '#4f8fe0', hair: 'curly', hairC: '#2b1b12', seed: 2.7 };
const C_KIDP = { kid: 1, top: '#9b7fd1', pants: '#3c4a6e', shoes: '#ffd23f', hair: 'curly', hairC: '#3a2418', seed: 7.2 };
const C_MOMD = { top: '#9b7fd1', sleeve: '#9b7fd1', pants: '#3c4a6e', shoes: '#f2f2f2', hair: 'bun', hairC: '#6b3b1f', seed: 1.4 };
const C_REED = { top: '#4f8fe0', sleeve: '#4f8fe0', pants: '#4f8fe0', shoes: '#1d1d26', hair: 'short', hairC: '#5a3a2a', seed: 5.5 };

function pSlide(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cuCast(0, 6, 260, 0.2);
  for (const dx of [-160, -60]) cuLimb([[dx, 0], [dx, -330]], 14, '#4f8fe0'); for (let k = 1; k < 6; k++) kdLine([[-160, -k * 55], [-60, -k * 55]], 8, '#3a6ac0');
  cuBox(-180, -350, 140, 30, 10, '#ffd23f'); kdPoly([[-40, -350], [-40, -320], [240, -10], [260, -40]], '#ef5b4c', { line: CU.ink, w: 7 }); ctx.restore(); }
function crayonBox(x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const cols = ['#ef5b4c', '#ffd23f', '#4fbf6a', '#4f8fe0', '#9b7fd1', '#ff7a1a', '#ff6fa0', '#3fb7a8'];
  for (let i = 0; i < 8; i++) { cuBox(-74 + i * 18, -96 - (i % 3) * 8, 14, 50, 5, cols[i]); } cuBox(-86, -60, 172, 90, 10, '#ffd23f'); kdText('64', 0, -12, 44, '#ef5b4c', { stroke: '#fff', sw: 6 }); ctx.restore(); }
function catapult(x, y, k, arm = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBox(-60, -14, 120, 16, 6, '#e8c48a'); cuBox(-10, -60, 20, 50, 5, '#e8c48a');
  ctx.save(); ctx.translate(0, -56); ctx.rotate(-0.5 + arm * 1.2); cuBox(-80, -6, 110, 12, 5, '#e8c48a'); cuBox(-104, -24, 34, 26, 8, '#f6f3ea'); ctx.restore(); kdLine([[-50, -10], [0, -56]], 4, '#ef5b4c'); ctx.restore(); }
function sandwich(x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); kdPoly([[-60, 20], [60, 20], [-60, -60]], '#f4d39a', { line: CU.ink, w: 6 }); kdPoly([[-52, 8], [40, 8], [-52, -40]], '#ff9ab8'); ctx.restore(); }
function worldMap(x, y, k, t, shakeA = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x + Math.sin(t * 40) * shakeA, y); ctx.scale(k, k); cuBox(-300, -170, 600, 340, 20, '#7fc4f2');
  for (const [px, py, rx, ry] of [[-170, -50, 80, 60], [-130, 70, 40, 70], [20, -60, 60, 50], [40, 50, 50, 70], [180, -40, 90, 60], [220, 100, 40, 30]]) cuBlob(px, py, rx, ry, '#7fd17a', { w: 5 }); ctx.restore(); }
function wallPhone(x, y) { cuBox(x - 40, y - 90, 80, 150, 14, '#ef8a7a'); cuBox(x - 26, y - 70, 52, 40, 8, '#fff'); for (let i = 0; i < 9; i++) cuBall(x - 18 + (i % 3) * 18, y - 6 + ((i / 3) | 0) * 18, 6, '#fff'); }
function flashlight(x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBox(-70, -18, 110, 36, 12, '#4f8fe0'); kdPoly([[40, -18], [80, -32], [80, 32], [40, 18]], '#ffd23f', { line: CU.ink, w: 6 }); ctx.restore(); }
function cerealBox(x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBox(-60, -170, 120, 170, 10, '#ff7a1a'); cuBall(0, -100, 34, '#ffd23f'); kdText('CEREAL', 0, -36, 22, '#fff'); ctx.restore(); }
function dino(x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBox(-60, -60, 100, 50, 24, '#5fc46a'); cuBox(20, -110, 34, 70, 14, '#5fc46a'); cuBall(40, -116, 26, '#5fc46a'); kdCirc(48, -122, 5, CU.ink); for (const dx of [-44, 0]) cuBox(dx, -18, 18, 22, 6, '#4aa84f'); ctx.restore(); }
function bookIcon(x, y, k, col = '#9b7fd1') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBox(-50, -64, 100, 128, 8, col); kdText('★', 0, 4, 50, '#ffd23f'); ctx.restore(); }
function demon(x, y, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBlob(0, -70, 60, 80, '#b23a3a', { w: 6 }); kdPoly([[-40, -140], [-30, -190], [-14, -146]], '#b23a3a', { line: CU.ink, w: 5 }); kdPoly([[40, -140], [30, -190], [14, -146]], '#b23a3a', { line: CU.ink, w: 5 }); cuBall(-18, -90, 9, '#ffd23f'); cuBall(18, -90, 9, '#ffd23f'); ctx.restore(); }
function heartK(x, y, k) { if (k <= 0) return; kdText('❤', x, y, 110 * k, '#ef5b4c'); }
function slotX(x, y, k, fn) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBox(-110, -110, 220, 220, 24, '#ffffff'); fn(); ctx.restore(); bigX(x, y, k, 0.6); }
function speech(x, y, w, txt, k, fs = 34) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cuBox(-w / 2, -50, w, 100, 30, '#fff'); kdPoly([[-20, 46], [0, 80], [20, 46]], '#fff'); kdText(txt, 0, 6, fs, '#3a3f5c'); ctx.restore(); }
function sparkleFail(x, y, t, t0) { const u = (t - t0); if (u < 0 || u > 1.4) return; for (let i = 0; i < 7; i++) { const a = i * 0.9 + u * 3; const r = 20 + u * 60; cuBall(x + Math.cos(a) * r, y + Math.sin(a) * r, 8 * (1.4 - u), '#7dff8a'); } }
function longArm(x0, y0, x1, y1, col) { cuLimb([[x0, y0], [lerp(x0, x1, 0.5) + 10, lerp(y0, y1, 0.5) - 30], [x1, y1]], 22, col); cuBall(x1, y1, 15, CU.skin); }
function bgGate(t) { bgYard(t); }

const S_B = [
  // 11 — mirror: years behind an iron mask; now cheeks and a smudge of compote
  [61.3, bgBath, [1.2, 960, 500], [1.05, 960, 540], (t) => {
    cuBox(760, 160, 400, 470, 24, '#c9a24a'); ctx.save(); ctx.beginPath(); ctx.roundRect(784, 184, 352, 422, 16); ctx.clip(); ctx.fillStyle = '#d9eef4'; ctx.fillRect(784, 184, 352, 422);
    const pinch = t > 66.0 && t < 67.4; cuChar(960, 790, 1.35, { la: pinch ? [2.4, -2.5] : [0.3, 0.2], ra: pinch ? [2.4, -2.5] : [0.3, 0.2], mood: t < 65.6 ? 'tired' : t < 67.7 ? 'shock' : 'deadpan', look: [0, 0] }, C_VIC, t);
    if (t > 67.7) cuBlob(960, 492, 12 * popK(t, 67.7), 9 * popK(t, 67.7), '#e0a030', { w: 3 });
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.moveTo(800, 600); ctx.lineTo(1000, 190); ctx.lineTo(1060, 190); ctx.lineTo(860, 600); ctx.fill(); ctx.restore();
    cuBox(700, 640, 520, 60, 14, '#f4f1ea');
    if (t < 65.5) dream(1460, 330, 300, 220, popK(t, 61.6), () => { cape(0, 110, 0.45, '#2f6b3a', t); cuChar(0, 110, 0.45, { ...PZ2.cross, mood: 'determined' }, C_DOOM, t); });
    if (t > 65.9 && t < 67.6) tag('CACHETES', 1420, 360, popK(t, 65.9), '#ff9ab8', 48);
    if (t > 68.1) tag('COMPOTA', 1420, 360, popK(t, 68.1), '#e0a030', 48); }],
  // 12 — the mind is intact: formulas, spells, Reed; but no armour, army or magic
  [69.7, bgSchool, [1.05, 960, 560], [1.12, 960, 560], (t) => {
    cuChar(560, FL, 1.1, { ...PZ2.chin, mood: t < 77.5 ? 'determined' : 'tired', look: [1, -0.6] }, C_VIC, t);
    if (t < 77.4) { dream(1200, 360, 500, 300, popK(t, 69.9), () => {
      if (t > 71.9) kdText('E = mc²', -60, -40, 40 * popK(t, 71.9), '#3a3f5c'); if (t > 72.3) kdText('∫ x dx', 70, -40, 36 * popK(t, 72.3), '#4f8fe0');
      if (t > 73.2) kdText('★ ✦ ★', -60, 40, 40 * popK(t, 73.2), '#9b7fd1'); if (t > 75.3) { cuChar(80, 100, 0.28, { ...PZ2.wave, mood: 'happy' }, C_REED, t); } });
      if (t > 75.3) tag('RICHARDS', 1460, 560, popK(t, 75.3), '#4f8fe0', 38); }
    else { const items = [[1000, 78.7, () => { cape(0, 90, 0.38, '#2f6b3a', t); cuChar(0, 90, 0.38, PZ2.idle, C_DOOM, t); }], [1290, 79.6, () => { cuChar(0, 90, 0.38, PZ2.idle, C_DBOT, t); }], [1580, 80.4, () => { kdText('✦', 0, 0, 120, '#7dff8a', { stroke: CU.ink, sw: 8 }); }]];
      for (const [x, t0, fn] of items) slotX(x, 470, popK(t, t0), fn);
      if (t > 78.6) kdText('ARMADURA', 1000, 640, 30, '#3a3f5c'); if (t > 79.5) kdText('EJÉRCITO', 1290, 640, 30, '#3a3f5c'); if (t > 80.3) kdText('MAGIA', 1580, 640, 30, '#3a3f5c'); } }],
  // 13 — a mystic bolt at the classroom door: a sneeze
  [80.9, bgSchool, [1.15, 900, 580], [1.25, 1000, 600], (t) => {
    pDoor(1450, FL, '#c98a52', 0);
    cuAct(760, FL, 1.1, [[80.9, { ...PZ2.idle, mood: 'determined', look: [1, 0] }], [81.8, { la: [0.18, 0.1], ra: [1.6, 0.0], mood: 'angry', look: [1, 0] }, 0.3], [86.4, { ...PZ2.shock, mood: 'shock', tilt: -0.2 }, 0.2]], C_VICM, t);
    sparkleFail(900, FL - 230, t, 84.6);
    if (t > 82.3 && t < 84.5) tag('RAYO MÍSTICO', 1100, 260, popK(t, 82.3), '#2f6b3a', 50);
    if (t > 86.6) { kdText('¡ACHÚ!', 1060, 300, 90 * popK(t, 86.6), '#4f8fe0', { stroke: '#fff', sw: 12 }); cuBlob(880 + (t - 86.6) * 60, FL - 250, 30, 20, '#ffffff', { w: 4 }); } }],
  // 14 — head of state demands diplomatic immunity; the teacher: raise your hand
  [87.7, bgSchool, [1.0, 960, 560], [1.15, 960, 580], (t) => {
    cuAct(640, FL, 1.1, [[87.7, { ...PZ2.pointR, mood: 'determined', talk: 1, look: [1, 0] }], [91.8, { ...PZ2.wag, mood: 'angry', look: [1, 0] }, 0.3], [94.4, { ...PZ2.idle, mood: 'shock', look: [1, 0] }, 0.3]], C_VICM, t);
    cuAct(1260, FL, 1.1, [[87.7, { ...PZ2.idle, mood: 'deadpan', look: [-1, 0.3] }], [96.9, { la: [0.18, 0.1], ra: [2.9, 0.1], mood: 'smile', look: [-1, 0] }, 0.3]], C_TEACH, t);
    if (t > 89.8 && t < 92.5) tag('JEFE DE ESTADO', 640, 300, popK(t, 89.8), '#2f6b3a', 44);
    if (t > 92.6 && t < 94.3) tag('INMUNIDAD DIPLOMÁTICA', 960, 235, popK(t, 92.6), '#d4a83a', 46);
    if (t > 96.9) tag('LEVANTA LA MANO', 1260, 300, popK(t, 96.9), '#3fb7a8', 46); }],
  // 15 — signed treaties with kings... now needs permission for the bathroom
  [99.2, bgSchool, [1.2, 960, 600], [1.3, 900, 620], (t) => {
    pChair(900, FL - 65, '#4f8fe0', 1); cuChar(900, FL, 1.05, { la: [0.18, 0.1], ra: [2.95, 0.05], sit: 1, mood: 'tired', look: [0, -0.4] }, C_VICM, t);
    if (t < 102.2) dream(1380, 330, 340, 230, popK(t, 99.4), () => { cuBox(-60, -70, 120, 150, 8, '#fffaf0'); for (let i = 0; i < 4; i++) kdLine([[-40, -40 + i * 26], [40, -40 + i * 26]], 4, '#c9ccd4'); kdText('★', -90, -40, 60, '#ffd23f'); kdText('★', 90, -40, 60, '#ffd23f'); });
    else speech(1380, 330, 420, '¿Puedo ir al baño?', popK(t, 102.6), 40); }],
  // 16 — the real political system of the kínder: not the strongest, not the smartest
  [104.7, bgYard, [1.0, 960, 540], [1.1, 1000, 560], (t) => {
    pSlide(1500, FL);
    cuChar(560, FL, 1.0, { ...PZ2.up, mood: 'happy' }, C_BIG, t); cuChar(900, FL, 1.0, { ...PZ2.chin, mood: 'smile' }, C_RIC, t);
    if (t > 106.8) tag('SISTEMA POLÍTICO DEL KÍNDER', 960, 235, popK(t, 106.8), '#9b7fd1', 50);
    if (t > 110.6) bigX(560, 560, popK(t, 110.6), 0.7); if (t > 111.7) bigX(900, 560, popK(t, 111.7), 0.7); }],
  // 17 — it's Mía: she owns the 64-colour crayon box; Doom recognises a worthy rival
  [112.7, bgYard, [1.0, 960, 560], [1.15, 900, 580], (t) => {
    pChair(860, FL - 65, '#ff6fa0', 1); cuChar(860, FL, 1.05, { la: [1.2, -1.0], ra: [1.2, -1.0], sit: 1, mood: 'happy' }, C_MIA, t); crayonBox(1010, FL - 60, popK(t, 116.6) * 0.75);
    for (const [x, c] of [[520, C_KIDY], [1180, C_TOMIK]]) cuChar(x, FL, 0.95, { ...PZ2.idle, mood: 'smile', lean: 0.25, crouch: 0.2, look: [x < 860 ? 1 : -1, 0] }, c, t);
    if (t > 113.6) tag('MÍA', 860, 300, popK(t, 113.6), '#ff6fa0', 56);
    if (t > 117.7 && t < 119.3) tag('64 COLORES', 1420, 400, popK(t, 117.7), '#ffd23f', 44);
    if (t > 119.4) { cuChar(1560, FL, 1.05, { ...PZ2.cross, mood: 'angry', look: [-1, 0] }, C_VICM, t); tag('RIVAL DIGNA', 1560, 420, popK(t, 121.4), '#ef5b4c', 42); } }],
  // 18 — building what nobody else can: a catapult
  [122.4, bgSchool, [1.2, 960, 620], [1.3, 960, 640], (t) => {
    cuChar(960, FL - 20, 1.0, { la: [1.0, -0.6], ra: [1.0 + Math.sin(t * 12) * 0.2, -0.6], mood: 'determined', look: [0, 0.6] }, C_VICM, t); pTable(960, FL - 108, 560);
    if (t < 132.6) { if (t > 128.4) { kdLine([[780, FL - 130], [860, FL - 140]], 8, '#e8c48a'); kdLine([[790, FL - 120], [870, FL - 128]], 8, '#e8c48a'); } if (t > 129.9) { ctx.beginPath(); ctx.ellipse(1060, FL - 130, 26, 10, 0, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = '#ef5b4c'; ctx.stroke(); } if (t > 131.1) cuBox(1120, FL - 170, 50, 60, 8, '#f6f3ea'); }
    else catapult(960, FL - 110, popK(t, 132.7) * 1.4, 0);
    if (t > 128.4 && t < 129.8) tag('PALITOS DE HELADO', 960, 300, popK(t, 128.4), '#e8c48a', 40);
    if (t > 129.9 && t < 131.0) tag('BANDA ELÁSTICA', 960, 300, popK(t, 129.9), '#ef5b4c', 40);
    if (t > 131.1 && t < 132.6) tag('VASO DE YOGUR', 960, 300, popK(t, 131.1), '#4f8fe0', 40);
    if (t > 132.7) tag('¡CATAPULTA!', 960, 300, popK(t, 132.7), '#2f6b3a', 54); }],
  // 19 — Tomi flies over the slide queue and lands on top, laughing
  [133.4, bgYard, [1.0, 960, 560], [1.05, 1060, 560], (t) => {
    pSlide(1500, FL); for (let i = 0; i < 5; i++) cuChar(700 + i * 130, FL, 0.85, { ...PZ2.idle, mood: t > 136.5 ? 'shock' : 'tired', look: [0, -1] }, [C_KIDY, C_KIDP, C_BIG, C_RIC, C_MIA][i], t);
    catapult(380, FL - 10, 1.3, clamp((t - 135.6) / 0.25)); cuChar(240, FL, 1.0, { ...PZ2.up, mood: 'happy' }, C_VICM, t);
    const u = clamp((t - 135.8) / 2.8); if (u <= 0) cuChar(380, FL - 110, 0.85, { ...PZ2.up, mood: 'happy' }, C_TOMIK, t);
    else if (u < 1) { ctx.save(); const x = lerp(380, 1360, u), y = lerp(FL - 110, FL - 360, u) - Math.sin(u * Math.PI) * 360; ctx.translate(x, y); ctx.rotate(u * TAU); cuChar(0, 80, 0.85, { ...PZ2.up, mood: 'happy' }, C_TOMIK, t); ctx.restore(); }
    else cuChar(1340, FL - 360, 0.85, { ...PZ2.up, mood: 'happy', tilt: Math.sin(t * 14) * 0.1 }, C_TOMIK, t);
    if (t > 139.9) kdText('¡JAJAJA!', 1340, 380, 64 * popK(t, 139.9), '#ffd23f', { stroke: CU.ink, sw: 10 }); }],
  // 20 — waiting list of 15; countries trembled... here they pay with half a ham sandwich
  [141.2, bgYard, [1.0, 960, 560], [1.12, 900, 580], (t) => {
    cuChar(560, FL - 20, 1.0, { ...PZ2.cross, mood: t > 149.3 ? 'deadpan' : 'determined' }, C_VICM, t); pTable(560, FL - 108, 300);
    const line = [C_KIDY, C_KIDP, C_BIG, C_RIC, C_MIA, C_TOMIK]; for (let i = 0; i < 6; i++) cuChar(860 + i * 150, FL, 0.85, { ...PZ2.idle, mood: 'happy', look: [-1, 0] }, line[i], t);
    if (t > 142.6 && t < 145.1) tag('LISTA DE ESPERA: 15', 1300, 300, popK(t, 142.6), '#4fbf6a', 48);
    if (t > 145.2 && t < 149.2) dream(1250, 320, 460, 280, popK(t, 145.4), () => { worldMap(0, 0, 0.62, t, 6); });
    if (t > 149.3) { sandwich(760, FL - 150, popK(t, 150.3)); tag('PAGO: ½ SÁNDWICH', 1300, 300, popK(t, 150.6), '#ff9ab8', 44); } }],
  // 21 — the problem: Ricardo — smartest, long arms, everyone adores him
  [152.0, bgSchool, [1.0, 960, 560], [1.15, 1000, 560], (t) => {
    pShelf(1260, 300);
    const reach = t > 159.8 && t < 165.2; cuChar(1100, FL, 1.05, { la: [0.18, 0.1], ra: reach ? [2.2, 0.1] : [0.18, 0.1], mood: 'happy', look: [1, -0.5] }, C_RIC, t);
    if (reach) longArm(1140, FL - 230, 1440, 420, '#4f8fe0');
    if (t > 154.8) tag('RICARDO', 1100, 300, popK(t, 154.8), '#4f8fe0', 56);
    if (t > 158.9 && t < 160.0) kdText('✓', 1300, 520, 120 * popK(t, 158.9), '#4fbf6a', { stroke: '#fff', sw: 10 });
    if (t > 165.2) { for (const [x, c] of [[560, C_KIDY], [780, C_MIA]]) cuChar(x, FL, 0.95, { ...PZ2.up, mood: 'happy', look: [1, 0] }, c, t); heartK(700, 380, popK(t, 165.5)); }
    if (t > 166.6) { cuChar(1500, FL, 1.1, { ...PZ2.give, mood: 'happy', look: [-1, 0] }, C_TEACH, t); for (let i = 0; i < 3; i++) if (t > 167.6 + i * 0.3) kdText('★', 1080 + i * 50, 360 - i * 30, 60 * popK(t, 167.6 + i * 0.3), '#ffd23f', { stroke: CU.ink, sw: 6 }); } }],
  // 22 — a familiar chill: you hate Ricardo with the intensity of a thousand universes
  [168.9, bgSchool, [1.3, 760, 600], [1.45, 760, 600], (t) => {
    ctx.save(); ctx.fillStyle = `rgba(120,20,30,${clamp((t - 173.5) / 1.5) * 0.25})`; ctx.fillRect(-800, -500, 3600, 1600); ctx.restore();
    cuChar(1200, FL, 1.0, { ...PZ2.wave, mood: 'happy', look: [-1, 0] }, C_RIC, t);
    cuChar(720, FL, 1.1, { ...PZ2.cross, mood: t > 174.0 ? 'angry' : 'shock', tilt: Math.sin(t * 40) * (t > 170.5 && t < 172.6 ? 0.04 : 0), look: [1, 0] }, C_VIC, t);
    if (t > 170.5 && t < 172.7) kdText('brrr…', 560, 380, 50, '#4f8fe0', { stroke: '#fff', sw: 6 });
    if (t > 175.7) tag('ODIO × 1.000 UNIVERSOS', 760, 340, popK(t, 175.7), '#ef5b4c', 50); }],
  // 23 — pick-up: a woman hugs you, calls you "my love", asks about noodles; you freeze
  [178.7, bgYard, [1.0, 960, 560], [1.2, 960, 580], (t) => {
    const hug = t > 182.3 && t < 184.2;
    cuAct(1180, FL, 1.1, [[178.7, { ...PZ2.wave, mood: 'happy', look: [-1, 0] }], [182.3, { la: [1.6, -1.4], ra: [1.6, -1.4], mood: 'happy', look: [-1, 0.3] }, 0.3], [184.2, { ...PZ2.idle, mood: 'smile', look: [-1, 0.3] }, 0.3]], C_MOMD, t);
    cuChar(hug ? 1010 : 820, FL, 1.0, { ...PZ2.idle, mood: t > 186.6 ? 'shock' : 'deadpan', look: [1, -0.3] }, C_VIC, t);
    if (hug) heartK(1100, 330, popK(t, 182.4));
    if (t > 184.6 && t < 186.6) speech(1250, 330, 260, '¿Fideos?', popK(t, 184.6), 44);
    if (t > 187.2) tag('PARALIZADO', 820, 330, popK(t, 187.2), '#3a3f5c', 46); }],
  // 24 — you know that voice: your mother vanished; magic, demons, machines... never
  [188.6, bgDream, [1.0, 960, 540], [1.1, 960, 540], (t) => {
    ctx.save(); ctx.fillStyle = 'rgba(40,40,80,0.35)'; ctx.fillRect(-800, -500, 3600, 1600); ctx.restore();
    if (t < 196.8) { const fade = 1 - clamp((t - 191.7) / 1.2); ctx.save(); ctx.globalAlpha = fade; cuChar(1150, FL, 1.05, { ...PZ2.wave, mood: 'smile', look: [-1, 0] }, C_MOMD, t); ctx.restore();
      cuChar(760, FL, 0.95, { ...PZ2.idle, mood: t > 192.4 ? 'cry' : 'smile', look: [1, 0] }, C_VIC, t); if (t > 191.7) tag('DESAPARECIÓ', 1150, 330, popK(t, 191.7), '#9b7fd1', 46); }
    else { doom(560, FL, 1.0, { ...PZ2.up, mood: 'determined' }, t);
      if (t > 196.9) bookIcon(1000, 400, popK(t, 196.9)); if (t > 199.3) demon(1300, 600, popK(t, 199.3), t); if (t > 200.9) timeMachine(1560, FL, 0.55 * popK(t, 200.9), t, 1);
      if (t > 203.2) tag('NUNCA LO LOGRASTE', 960, 235, popK(t, 203.2), '#ef5b4c', 54); } }],
  // 25 — and here she is: alive, holding your dinosaur backpack, asking if you washed your hands
  [204.7, bgYard, [1.25, 1000, 580], [1.1, 960, 560], (t) => {
    cuChar(1160, FL, 1.1, { la: [0.18, 0.1], ra: [0.7, -1.2], mood: 'happy', look: [-1, 0.3], hold: { r: () => { cuBox(-40, -20, 80, 90, 20, '#5fc46a'); cuBall(0, -30, 18, '#5fc46a'); } } }, C_MOMD, t);
    cuChar(820, FL, 1.0, { ...PZ2.idle, mood: t > 206.3 ? 'cry' : 'shock', look: [1, -0.3] }, C_VIC, t);
    if (t > 206.3 && t < 207.0) {} if (t > 206.3) tag('VIVA', 1160, 300, popK(t, 206.3), '#4fbf6a', 60);
    if (t > 209.9) speech(1380, 420, 520, '¿Te lavaste las manos?', popK(t, 209.9), 32); }],
  // 26 — night: calling the Latverian embassy from the kitchen phone
  [211.2, bgKitchenN, [1.15, 960, 580], [1.25, 1000, 600], (t) => { night(0.3);
    wallPhone(1200, 520); pChair(1120, FL - 65, '#4f8fe0', 1); cuChar(1120, FL - 65, 1.0, { la: [0.18, 0.1], ra: [0.9, -1.9], mood: 'determined', look: [1, -0.3] }, C_VIC, t);
    kdLine([[1150, 470], [1200, 560]], 4, CU.ink);
    if (t > 213.3 && t < 216.5) tag('EMBAJADA DE LATVERIA', 960, 235, popK(t, 213.3), '#2f6b3a', 48);
    if (t > 216.6) speech(1360, 330, 760, '¿Tu mamá sabe que estás despierto?', popK(t, 216.6), 32); }],
  // 27 — the map: Latveria doesn't exist; only in the comics
  [220.4, bgPlain, [1.0, 960, 540], [1.1, 960, 540], (t) => {
    if (t < 224.3) { worldMap(960, 520, 1.3, t); const mx = 960 + Math.sin(t * 2) * 200; cuBall(mx, 500, 60, 'rgba(255,255,255,0.5)'); kdLine([[mx + 42, 542], [mx + 100, 600]], 14, CU.ink);
      if (t > 223.2) { tag('NO EXISTE', 960, 235, popK(t, 223.2), '#ef5b4c', 60); } }
    else { cuBox(760, 220, 400, 540, 14, '#2f6b3a'); kdText('LATVERIA', 960, 300, 56, '#ffd23f', { stroke: CU.ink, sw: 8 }); cape(960, 720, 0.75, '#24552e', t); cuChar(960, 720, 0.75, { ...PZ2.cross, mood: 'determined' }, C_DOOM, t); kdText('CÓMIC', 960, 820, 40, '#fff');
      if (t > 227.3) tag('SOLO UN CÓMIC', 960, 160, popK(t, 227.3), '#9b7fd1', 50); } }],
  // 28 — your room: a dinosaur, a flashlight with no batteries, an empty cereal box — enough to start
  [228.2, bgRoom, [1.0, 960, 560], [1.15, 960, 580], (t) => {
    pBed(1350, FL, 520); cuChar(700, FL, 1.05, { ...(t > 236.7 ? PZ2.up : PZ2.chin), mood: 'determined', look: [1, 0.3] }, C_VIC, t);
    dino(980, FL, popK(t, 231.6)); flashlight(1120, FL - 20, popK(t, 233.4)); cerealBox(1280, FL, popK(t, 234.9) * 0.8);
    if (t > 237.7) tag('SUFICIENTE', 700, 300, popK(t, 237.7), '#2f6b3a', 50); }],
  // 29 — about to take apart the flashlight; your mother sits on your bed: did you have a bad day?
  [239.3, bgRoom, [1.05, 960, 560], [1.2, 1000, 580], (t) => {
    pBed(1450, FL, 560); flashlight(720, FL - 20, 1);
    cuChar(900, FL, 1.0, { ...(t > 247.1 ? PZ2.idle : PZ2.hold2), mood: t > 247.1 ? 'shock' : 'determined', look: [1, 0] }, C_VIC, t);
    if (t > 242.9) cuAct(1180, FL + 20, 1.05, [[242.9, { ...PZ2.idle, mood: 'smile', look: [-1, 0] }], [244.9, { la: [0.18, 0.1], ra: [1.4, -0.9], crouch: 0.6, lean: -0.15, mood: 'smile', look: [-1, 0.3] }, 0.4]], C_MOMD, t);
    if (t > 244.9 && t < 247.0) speech(1180, 330, 480, '¿Tuviste un mal día?', popK(t, 244.9), 34);
    if (t > 250.2 && t < 253.8) { slotX(560, 360, popK(t, 250.4), () => { cuChar(0, 90, 0.38, PZ2.idle, C_DIR, t); }); slotX(860, 360, popK(t, 251.6), () => { cuChar(0, 90, 0.38, PZ2.idle, C_DBOT, t); }); slotX(1160, 360, popK(t, 252.6), () => { cuChar(0, 90, 0.38, PZ2.wave, C_REED, t); }); }
    if (t > 253.9) kdText('…', 980, 520, 90, '#3a3f5c'); }],
  // 30 — you need armour: cereal box, tape and foil
  [255.6, bgKitchenN, [1.15, 960, 600], [1.25, 960, 620], (t) => { night(0.3);
    cuChar(820, FL - 20, 1.0, { la: [1.0, -0.6], ra: [1.0, -0.6], mood: 'determined', look: [1, 0.6] }, C_VIC, t); pTable(960, FL - 108, 620);
    cerealBox(1000, FL - 110, popK(t, 260.0) * 0.7); if (t > 261.3) cuBall(1110, FL - 140, 26 * popK(t, 261.3), '#d8d8e0'); if (t > 262.3) cuBox(1150, FL - 150, 90, 40, 8, '#e8eef4');
    if (t > 257.6 && t < 260.0) tag('NECESITAS UNA ARMADURA', 960, 235, popK(t, 257.6), '#2f6b3a', 48);
    if (t > 263.4) { ctx.save(); ctx.translate(960, 330); ctx.scale(popK(t, 263.6) * 1.6, popK(t, 263.6) * 1.6); cuMask({ mask: 'card' }); ctx.restore(); } }],
  // 31 — your mother cuts the eyes and sticks a star on the forehead; the first armour anyone made with you
  [265.1, bgKitchenN, [1.2, 960, 600], [1.1, 960, 580], (t) => { night(0.3);
    cuChar(1180, FL - 20, 1.05, { la: [1.0, -0.7], ra: [1.0, -0.7], mood: 'happy', look: [-1, 0.5] }, C_MOMD, t);
    const on = t > 269.9; cuChar(780, FL - 20, 1.0, { ...(t > 273.2 ? PZ2.up : PZ2.idle), mood: 'happy', look: [1, 0] }, on ? C_VICM : C_VIC, t); pTable(960, FL - 108, 620);
    if (!on) { ctx.save(); ctx.translate(980, FL - 160); cuMask({ mask: 'card' }); if (t > 267.9) kdText('★', 0, -28, 40 * popK(t, 267.9), '#ffd23f', { stroke: CU.ink, sw: 4 }); ctx.restore(); }
    else kdText('★', 780, FL - 300, 34, '#ffd23f', { stroke: CU.ink, sw: 4 });
    if (t > 271.0 && t < 273.1) tag('LA MÁS RIDÍCULA', 960, 235, popK(t, 271.0), '#9b7fd1', 50);
    if (t > 273.2) { tag('HECHA JUNTOS', 960, 235, popK(t, 273.2), '#ff9ab8', 54); heartK(980, 400, popK(t, 273.8)); } }],
];

