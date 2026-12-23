// ===================== Tu vida como Doctor Strange — prueba 17 s (quirófano) =====================
function rr(seed) { let s = (seed * 9301 + 49297) % 233280; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
const C_STR = { top: '#4fae9c', sleeve: '#4fae9c', pants: '#3f9a8a', shoes: '#eef0f4', hair: 'spikyS', glasses: 1, goatee: 1, seed: 0.9 };
const C_PAT = { top: '#a9c8e8', sleeve: '#a9c8e8', pants: '#a9c8e8', shoes: '#eef0f4', hair: 'spikyS', glasses: 1, goatee: 1, seed: 1.3 };
const C_RIOS = { top: '#6cbf8a', sleeve: '#6cbf8a', pants: '#5aa877', shoes: '#eef0f4', hair: 'bun', hairC: '#3a2418', scrubCap: '#6cbf8a', seed: 2.4 };
const C_NUR = { top: '#6f9fe0', sleeve: '#6f9fe0', pants: '#5a86c8', shoes: '#eef0f4', hair: 'short', hairC: '#2b1b12', scrubCap: '#6f9fe0', seed: 3.6 };

const ORX = { wallT: '#cfe9e4', wallB: '#a9d6cf', tile: 'rgba(255,255,255,0.35)', wains: '#7fbfb4', floor: '#9fb7c4', floorD: '#7d97a6' };

function lampGlow(x, y, t, a = 1) { const fl = 0.92 + 0.08 * Math.sin(t * 23) * Math.sin(t * 7.1); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y + 40, 20, x, y + 380, 520); g.addColorStop(0, `rgba(255,250,225,${0.55 * fl * a})`); g.addColorStop(1, 'rgba(255,250,225,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 120, y + 30); ctx.lineTo(x + 120, y + 30); ctx.lineTo(x + 470, FL + 40); ctx.lineTo(x - 470, FL + 40); ctx.closePath(); ctx.fill(); ctx.restore(); }

function dust(t, x0, x1, y0, y1, n = 26) { const R = rr(7); ctx.save(); for (let i = 0; i < n; i++) { const bx = x0 + R() * (x1 - x0), by = y0 + R() * (y1 - y0), sp = 6 + R() * 10, ph = R() * TAU;
  const x = bx + Math.sin(t * 0.4 + ph) * 30, y = y0 + ((by - y0 + t * sp) % (y1 - y0)); ctx.globalAlpha = 0.25 + 0.25 * Math.sin(t * 2 + ph); kdCirc(x, y, 2.5 + R() * 2.5, '#fffbe6'); } ctx.restore(); }

function ecg(x, y, w, h, t, bpm) { // scrolling heartbeat trace
  if (bpm < 1) { ctx.save(); kdLine([[x, y + h * 0.6], [x + w, y + h * 0.6]], 4, '#ff5a5a'); ctx.restore(); return false; }
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); const per = 60 / bpm, spd = 160;
  ctx.beginPath(); for (let i = 0; i <= w; i += 3) { const tt = t - (w - i) / spd; const ph = ((tt % per) + per) % per / per; let v = 0;
    if (ph > 0.10 && ph < 0.14) v = -0.12; else if (ph > 0.18 && ph < 0.21) v = 0.9 * Math.sin((ph - 0.18) / 0.03 * Math.PI); else if (ph > 0.21 && ph < 0.24) v = -0.35; else if (ph > 0.36 && ph < 0.46) v = 0.18 * Math.sin((ph - 0.36) / 0.1 * Math.PI);
    const py = y + h * 0.6 - v * h * 0.45; i ? ctx.lineTo(x + i, py) : ctx.moveTo(x + i, py); }
  ctx.lineWidth = 4; ctx.strokeStyle = '#6dff9a'; ctx.shadowColor = '#6dff9a'; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  const ph = ((t % per) + per) % per / per; return ph > 0.17 && ph < 0.3; }

function bpmAt(t) { if (t < 14.8) return 96; if (t < 30) return Math.min(150, 96 + (t - 14.8) * 30); if (t > 413.5 && t < 447.3) return 0; if (t >= 447.3) return 110; return 80; }

function monitor(x, y, t) { kdLine([[x, y + 80], [x, FL]], 12, '#6b7484'); cuBox(x - 60, FL - 18, 120, 18, 8, '#6b7484');
  cuBox(x - 150, y - 110, 300, 200, 18, '#3a4150'); ctx.save(); ctx.fillStyle = '#0b1418'; ctx.fillRect(x - 132, y - 92, 264, 164); ctx.restore();
  const b = bpmAt(t), flat = b < 1, beat = ecg(x - 128, y - 86, 180, 120, t, b);
  const hot = (t > 14.8 && t < 30) || flat; kdText(flat ? '0' : String(Math.round(b)), x + 90, y - 30, 46, hot && Math.sin(t * 16) > 0 ? '#ff5a5a' : '#6dff9a'); kdText('♥', x + 90, y + 30, beat ? 40 : 30, hot ? '#ff5a5a' : '#6dff9a');
  kdText('SpO2 97', x - 70, y + 56, 20, '#7fd4ff');
  if (hot && Math.sin(t * 16) > 0) { ctx.save(); ctx.globalAlpha = 0.55; kdCirc(x + 128, y - 120, 14, '#ff3b3b'); ctx.restore(); } }

function ivPole(x, t) { kdLine([[x, 300], [x, FL]], 8, '#9aa3b2'); kdLine([[x - 40, 310], [x + 40, 310]], 6, '#9aa3b2'); for (const sd of [-1, 1]) kdLine([[x, FL - 10], [x + sd * 50, FL]], 7, '#9aa3b2');
  cuBox(x - 34, 320, 68, 110, 18, 'rgba(220,240,255,0.85)'); ctx.save(); ctx.globalAlpha = 0.6; cuBlob(x, 400, 26, 22, '#bfe4ff', { line: false }); ctx.restore(); kdText('IV', x, 360, 22, '#5a86c8');
  cuBox(x - 9, 440, 18, 44, 6, 'rgba(220,240,255,0.9)'); const u = (t * 1.3) % 1; kdCirc(x, 446 + u * 32, 4, '#7fc4f2');
  ctx.save(); ctx.beginPath(); ctx.moveTo(x, 484); ctx.bezierCurveTo(x, 600, x - 120, 640, x - 210, 640); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(200,225,245,0.9)'; ctx.stroke(); ctx.restore(); }

function tray(x, y, s = 1, ghostTouch = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  kdLine([[0, 20], [0, FL - y]], 10, '#8f98a8'); cuBox(-50, FL - y - 14, 100, 14, 6, '#8f98a8');
  cuBox(-130, -8, 260, 30, 8, '#c9d1dc'); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(-120, -4, 240, 5); ctx.restore();
  // scissors, forceps, scalpel (scalpel glints)
  kdLine([[-100, -14], [-50, -18]], 5, '#7d8796'); kdCirc(-106, -14, 7, 'rgba(0,0,0,0)'); cuBlob(-108, -14, 8, 6, '#c9d1dc', { w: 3 });
  kdLine([[-30, -14], [20, -16]], 5, '#7d8796'); kdLine([[-30, -12], [20, -10]], 5, '#7d8796');
  ctx.save(); ctx.translate(70, -16); kdRR(-30, -5, 50, 10, 4, '#e6eaf0', { line: CU.ink, w: 3 }); kdPoly([[20, -6], [56, -2], [20, 5]], '#f8fbff', { line: CU.ink, w: 3 });
  if (ghostTouch > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = ghostTouch; const g = ctx.createRadialGradient(10, 0, 2, 10, 0, 70); g.addColorStop(0, 'rgba(120,220,255,0.9)'); g.addColorStop(1, 'rgba(120,220,255,0)'); ctx.fillStyle = g; ctx.fillRect(-70, -70, 160, 140); ctx.restore(); }
  ctx.restore(); ctx.restore(); }

function bgOR(t) { const cx = cuCamX(t);
  ctx.save(); const g = ctx.createLinearGradient(0, 0, 0, FL); g.addColorStop(0, ORX.wallT); g.addColorStop(1, ORX.wallB); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, FL + 500);
  ctx.strokeStyle = ORX.tile; ctx.lineWidth = 2; for (let x = -900; x < 2900; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, FL - 170); ctx.stroke(); } for (let y = 30; y < FL - 170; y += 90) { ctx.beginPath(); ctx.moveTo(-900, y); ctx.lineTo(2900, y); ctx.stroke(); }
  ctx.fillStyle = ORX.wains; ctx.fillRect(-900, FL - 170, 3800, 170); ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(-900, FL - 172, 3800, 6);
  const fg = ctx.createLinearGradient(0, FL, 0, 1300); fg.addColorStop(0, ORX.floor); fg.addColorStop(1, ORX.floorD); ctx.fillStyle = fg; ctx.fillRect(-900, FL, 3800, 600);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; for (let x = -900; x < 2900; x += 160) { ctx.beginPath(); ctx.moveTo(x, FL); ctx.lineTo(x + (x - 960) * 0.35, 1300); ctx.stroke(); }
  ctx.restore();
  // ceiling band with recessed lights
  cuBox(-900, -40, 3800, 90, 0, '#e9f3f1'); for (let x = -700; x < 2800; x += 420) { ctx.save(); ctx.fillStyle = '#fffbe9'; ctx.fillRect(x, 28, 180, 12); ctx.restore(); }
  // supply cabinet with bottles
  cuBox(40, 230, 260, 430, 14, '#dfe8ea'); for (let r = 0; r < 3; r++) { cuBox(56, 250 + r * 130, 228, 116, 8, 'rgba(180,225,235,0.6)'); const R = rr(10 + r); for (let i = 0; i < 6; i++) { const c = ['#ef8a5a', '#7fc4f2', '#ffd23f', '#6cbf8a', '#d65a8a'][Math.floor(R() * 5)]; cuBox(70 + i * 36, 300 + r * 130 - R() * 30, 24, 54 + R() * 26, 6, c); } }
  // observation window
  cuBox(380, 170, 540, 330, 16, '#cfd8e0'); ctx.save(); const wg = ctx.createLinearGradient(400, 190, 900, 480); wg.addColorStop(0, '#36506e'); wg.addColorStop(1, '#22344c'); ctx.fillStyle = wg; ctx.fillRect(398, 188, 504, 294);
  ctx.globalAlpha = 0.25; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(440, 188); ctx.lineTo(520, 188); ctx.lineTo(420, 482); ctx.lineTo(398, 482); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(560, 188); ctx.lineTo(590, 188); ctx.lineTo(490, 482); ctx.lineTo(460, 482); ctx.closePath(); ctx.fill(); ctx.restore();
  // silhouettes watching through the glass
  ctx.save(); ctx.globalAlpha = 0.35; for (const [x, h] of [[700, 0], [790, 10]]) { cuBall(x, 360 + h + Math.sin(t * 0.8 + x) * 3, 34, '#0f1a28'); cuBox(x - 40, 396 + h, 80, 90, 20, '#0f1a28'); } ctx.restore();
  // sign + blinking "EN USO"
  cuBox(510, 96, 280, 54, 12, '#2f3a4c'); kdText('QUIRÓFANO 3', 650, 124, 28, '#ffffff');
  const on = Math.sin(t * 5) > -0.2; cuBox(820, 100, 120, 46, 12, on ? '#ff4d4d' : '#7a2a2a'); kdText('EN USO', 880, 124, 20, '#fff');
  if (on) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const rg = ctx.createRadialGradient(880, 123, 10, 880, 123, 110); rg.addColorStop(0, 'rgba(255,80,80,0.35)'); rg.addColorStop(1, 'rgba(255,80,80,0)'); ctx.fillStyle = rg; ctx.fillRect(760, 10, 240, 230); ctx.restore(); }
  // wall clock (second hand ticks)
  const cx0 = 1080, cy0 = 250; cuBall(cx0, cy0, 62, '#ffffff'); for (let i = 0; i < 12; i++) { const a = i * 0.5236; kdLine([[cx0 + Math.cos(a) * 46, cy0 + Math.sin(a) * 46], [cx0 + Math.cos(a) * 54, cy0 + Math.sin(a) * 54]], 4, '#3a3f5c'); }
  const sa = -Math.PI / 2 + Math.floor(t) * TAU / 60; kdLine([[cx0, cy0], [cx0 + Math.cos(-2.1) * 26, cy0 + Math.sin(-2.1) * 26]], 7, '#3a3f5c'); kdLine([[cx0, cy0], [cx0 + Math.cos(-0.6) * 40, cy0 + Math.sin(-0.6) * 40]], 5, '#3a3f5c'); kdLine([[cx0, cy0], [cx0 + Math.cos(sa) * 48, cy0 + Math.sin(sa) * 48]], 3, '#ef5b4c'); kdCirc(cx0, cy0, 6, '#3a3f5c');
  // door with round window (far right)
  cuBox(2020, 360, 240, 565, 10, '#b8c8d0'); cuBall(2140, 470, 46, '#36506e'); kdRR(2040, 640, 30, 90, 8, '#8a98a6');
  // surgical lamp arm + head
  kdLine([[1330, 40], [1330, 150], [1290, 240]], 18, '#c0c8d4'); ctx.save(); ctx.translate(1290, 260); cuBlob(0, 0, 150, 52, '#e4e9f0', { w: 7 }); for (let i = -2; i <= 2; i++) cuBall(i * 50, 18, 18, '#fffbe0'); ctx.restore();
  lampGlow(1290, 270, t); dust(t, 950, 1650, 320, FL - 40);
  DEFER.push(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.0); v.addColorStop(0, 'rgba(20,40,50,0)'); v.addColorStop(1, 'rgba(20,40,50,0.35)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); ctx.restore(); });
}
function fgCart(x, t) { ctx.save(); ctx.filter = 'blur(6px)'; cuBox(x - 140, FL - 420, 280, 430, 20, '#5d6b7c'); cuBox(x - 110, FL - 390, 220, 120, 12, '#1c2a33'); ctx.fillStyle = '#6dff9a'; ctx.fillRect(x - 90, FL - 340 + Math.sin(t * 6) * 6, 120, 4);
  for (let i = 0; i < 3; i++) cuBall(x - 70 + i * 70, FL - 220, 22, ['#ff5a5a', '#ffd23f', '#7fc4f2'][i]); ctx.restore(); }

function ghostStrange(x, y, s, p, t, flip = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1); ctx.globalAlpha = 0.62 + 0.08 * Math.sin(t * 3);
  ctx.shadowColor = 'rgba(110,210,255,0.95)'; ctx.shadowBlur = 34; cuChar(0, Math.sin(t * 1.8) * 6 - 14, s, p, C_STR, t); ctx.restore();
  // rising wisps around the ghost
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const R = rr(3); for (let i = 0; i < 10; i++) { const ph = R() * TAU, u = ((t * 0.35 + R()) % 1); ctx.globalAlpha = (1 - u) * 0.45; kdCirc(x + (R() - 0.5) * 160 * s + Math.sin(t + ph) * 12, y - 40 - u * 380 * s, 5 + R() * 6, '#9fe3ff'); } ctx.restore(); }

function smokeHand(x, y, t, a) { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const R = rr(21); for (let i = 0; i < 16; i++) { const ph = R() * TAU, u = (t * 0.6 + R()) % 1; ctx.globalAlpha = a * (1 - u) * 0.6;
  cuBlob(x + Math.sin(t * 2 + ph) * 20 + u * 40 * (R() - 0.3), y - u * 120, 10 + u * 22, 8 + u * 16, '#bfefff', { line: false }); } ctx.restore(); }

function patientTable(t) { // table, patient lying (head to the left), sheet, open chest
  cuBox(1120, FL - 250, 520, 40, 14, '#d6dde6'); kdLine([[1250, FL - 210], [1250, FL]], 16, '#8f98a8'); kdLine([[1520, FL - 210], [1520, FL]], 16, '#8f98a8'); cuBox(1200, FL - 24, 380, 24, 10, '#8f98a8');
  lying(1610, FL - 300, 0.95, { la: [0.1, 0], ra: [0.1, 0], mood: 'sleep' }, C_PAT, t);
  cuBox(1360, FL - 330, 280, 90, 30, '#8fb7d8'); ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffffff'; ctx.fillRect(1375, FL - 322, 250, 10); ctx.restore();
  cuBlob(1400, FL - 318, 40, 15, '#c23b3b', { w: 4 }); cuBlob(1392, FL - 322, 16, 6, '#ff7a7a', { line: false });
  if (t > 13.8) { const R = rr(5); for (let i = 0; i < 4; i++) { const u = ((t - 13.8) * 0.8 + R()) % 1; ctx.save(); ctx.globalAlpha = 1 - u; kdCirc(1385 + R() * 40, FL - 300 + u * 70, 5, '#c23b3b'); ctx.restore(); } } }

