let DZ = { head: 1, hx: 1, eye: 1, blush: 0, pupil: 0 };
// =====================================================================
//  cut.js — 2D cut-out rig: layered characters with volumetric limbs,
//  pose-to-pose keys with anticipation / overshoot / follow-through,
//  blinking, soft shadows, multi-plane backgrounds.
// =====================================================================
const CU = { ink: '#1d1a22', skin: '#fbfaf6', skinE: '#e3e0d8' };

// ---------- easing: anticipation dip, then overshoot settle ----------
function cuAnt(u) { u = clamp(u); if (u < 0.22) return -0.1 * Math.sin((u / 0.22) * Math.PI); return EZ.back((u - 0.22) / 0.78); }
function cuLerpPose(a, b, k) { const o = {}; for (const key in b) { const va = a[key] ?? b[key], vb = b[key];
  o[key] = Array.isArray(vb) ? vb.map((v, i) => (typeof v === 'number' ? lerp(va[i] ?? v, v, k) : v)) : typeof vb === 'number' ? lerp(va, vb, k) : (k < 0.5 ? va : vb); } return o; }
// keys: [[t, pose, dur?]]; move happens in `dur` seconds after the key time, then holds (pose-to-pose)
function cuPose(keys, t) { if (t <= keys[0][0]) return { ...keys[0][1] }; let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= t) i++;
  if (i === 0 && t < keys[0][0]) return keys[0][1]; const prev = i > 0 ? keys[i - 1][1] : keys[0][1]; const [t0, p, dur = 0.42] = keys[i];
  return cuLerpPose(prev, p, cuAnt((t - t0) / dur)); }

// ---------- primitives ----------
function cuLimb(P, w, col, hi) { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  path(); ctx.lineWidth = w + 8; ctx.strokeStyle = CU.ink; ctx.stroke();
  path(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
  ctx.translate(-w * 0.16, -w * 0.05); path(); ctx.lineWidth = w * 0.28; ctx.strokeStyle = hi ?? 'rgba(255,255,255,0.22)'; ctx.stroke(); ctx.restore(); }
function cuBlob(x, y, rx, ry, col, o = {}) { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, o.rot ?? 0, 0, TAU);
  ctx.fillStyle = col; ctx.fill(); if (o.line !== false) { ctx.lineWidth = o.w ?? 6; ctx.strokeStyle = CU.ink; ctx.stroke(); } ctx.restore(); }
function cuShadow(x, y, rx, a = 0.24) { ctx.save(); ctx.filter = 'blur(10px)'; ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.2, 0, 0, TAU); ctx.fillStyle = `rgba(60,30,10,${a})`; ctx.fill(); ctx.restore(); }
function cuShade(c, k) { if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; const n = parseInt(c.slice(1), 16); const f = (v) => Math.round(clamp(v * k / 255) * 255); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
function cuPath(P) { ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }

// ---------- face ----------
function cuFace(p, t, o) { const mood = p.mood ?? 'smile'; const ink = o.dark ? '#ffffff' : CU.ink; const SK = o.dark ? '#16161c' : CU.skin;
  const blink = o.noBlink ? 0 : ((t + (o.seed ?? 0)) % 3.3 < 0.11); const [lx, ly] = p.look ?? [0, 0];
  for (const sd of [-1, 1]) { const ex = sd * 22, ey = -2;
    if (mood === 'cry') { kdLine([[ex - 13, ey - 2], [ex, ey + 6], [ex + 13, ey - 2]], 6, ink);
      ctx.save(); ctx.globalAlpha = 0.85; const fl = (t * 3) % 1; ctx.beginPath(); ctx.moveTo(ex + sd * 4 - 5, ey + 6); ctx.quadraticCurveTo(ex + sd * 14, ey + 40 + fl * 6, ex + sd * 10, ey + 58);
      ctx.lineTo(ex + sd * 2, ey + 58); ctx.quadraticCurveTo(ex + sd * 4, ey + 30, ex + sd * 4 + 5, ey + 6); ctx.fillStyle = '#6cc4ff'; ctx.fill(); ctx.restore(); cuBlob(ex + sd * 8, ey + 64 + fl * 30, 5, 7, '#6cc4ff', { line: false }); continue; }
    if (blink || mood === 'happy' || mood === 'sleep') { kdLine(mood === 'happy' ? [[ex - 11, ey + 4], [ex, ey - 7], [ex + 11, ey + 4]] : [[ex - 12, ey], [ex + 12, ey]], 6, ink); continue; }
    const big = mood === 'shock' ? 1.25 : 1; if (o.dark) { cuBlob(ex, ey, 17 * big, 21 * big, '#fff', { line: false }); cuBlob(ex + lx * 6, ey + ly * 6 + 2, 8 * big, 10 * big, '#111', { line: false }); cuBlob(ex + lx * 6 + 3, ey + ly * 6 - 2, 2.6, 2.6, '#fff', { line: false }); } else { if (DZ.style) { const k = big * DZ.eye, ex2 = ex + lx * 4, ey2 = ey + ly * 4;
      if (DZ.style === 'dot') { cuBlob(ex2, ey + 2, 8 * k, 8 * k, ink, { line: false }); cuBlob(ex2 + 2.5, ey - 0.5, 2.4, 2.4, '#fff', { line: false }); }
      else if (DZ.style === 'oval') { cuBlob(ex, ey, 12 * k, 19 * k, '#fff', { w: 4.5 }); cuBlob(ex + lx * 4 + sd * -2, ey + 4 + ly * 4, 6 * k, 8 * k, ink, { line: false }); cuBlob(ex + lx * 4 + sd * -2 + 2, ey + 1, 2, 2, '#fff', { line: false }); }
      else if (DZ.style === 'lid') { ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey + 2, 15 * k, 13 * k, 0, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip(); cuBlob(ex2, ey + 4, 7.5 * k, 8.5 * k, ink, { line: false }); cuBlob(ex2 + 2.5, ey + 1, 2.3, 2.3, '#fff', { line: false }); ctx.fillStyle = SK; ctx.fillRect(ex - 20, ey - 20, 40, 14 * k + (mood === 'shock' ? -6 : 0)); ctx.restore(); ctx.beginPath(); ctx.ellipse(ex, ey + 2, 15 * k, 13 * k, 0, 0, TAU); ctx.lineWidth = 4; ctx.strokeStyle = ink; ctx.stroke(); kdLine([[ex - 15 * k, ey - 13 * k + 14 * k + (mood === 'shock' ? -6 : 0) - 6], [ex + 15 * k, ey - 13 * k + 14 * k + (mood === 'shock' ? -6 : 0) - 6]], 4.5, ink); }
      else if (DZ.style === 'heavy') { const sq = mood === 'shock' ? 0 : mood === 'angry' || mood === 'determined' ? 0.5 : mood === 'smile' ? 0.3 : 0.42;
        ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 17, 19, 0, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip(); cuBlob(ex2 - sd * 1, ey + 6 + ly * 3, 6, 6.5, ink, { line: false }); cuBlob(ex2 + 1.5, ey + 4, 1.8, 1.8, '#fff', { line: false });
        ctx.fillStyle = SK; ctx.fillRect(ex - 20, ey - 22, 40, 38 * sq); ctx.restore(); ctx.beginPath(); ctx.ellipse(ex, ey, 17, 19, 0, 0, TAU); ctx.lineWidth = 4.5; ctx.strokeStyle = ink; ctx.stroke();
        if (sq > 0) kdLine([[ex - 17, ey - 19 + 38 * sq + (mood === 'angry' ? -sd * 3 : 0)], [ex + 17, ey - 19 + 38 * sq + (mood === 'angry' ? sd * 3 : 0)]], 5, ink); }
      else if (DZ.style === 'bean') { ctx.save(); ctx.translate(ex2, ey + 2); ctx.rotate(sd * 0.12); cuBlob(0, 0, 7 * k, 13 * k, ink, { line: false }); cuBlob(2, -5 * k, 2.4, 3, '#fff', { line: false }); ctx.restore(); kdLine([[ex - sd * 4 - 10, ey - 16 * k], [ex + sd * 8, ey - 18 * k - 2]], 3.5, ink); }
      else if (DZ.style === 'iris') { cuBlob(ex, ey, 15 * k, 16 * k, '#fff', { w: 4 }); cuBlob(ex2, ey2 + 2, 9.5 * k, 10.5 * k, DZ.irisC ?? '#5a8f3a', { line: false }); cuBlob(ex2, ey2 + 2, 5 * k, 5.5 * k, ink, { line: false }); cuBlob(ex2 + 3.5, ey2 - 2, 3, 3, '#fff', { line: false }); kdLine([[ex - 15 * k, ey - 12 * k], [ex + 15 * k, ey - 14 * k]], 5, ink); }
    } else if (DZ.pupil) { cuBlob(ex, ey, 14 * big * DZ.eye, 16 * big * DZ.eye, '#fff', { w: 4 }); cuBlob(ex + lx * 4, ey + ly * 4 + 2, 7 * big * DZ.eye, 8 * big * DZ.eye, ink, { line: false }); cuBlob(ex + lx * 4 + 2, ey + ly * 4 - 1, 2.4, 2.4, '#fff', { line: false }); } else { cuBlob(ex, ey, 13 * big * DZ.eye, 17 * big * DZ.eye, ink, { line: false });
    cuBlob(ex + lx * 4 + 4 * DZ.eye, ey + ly * 4 - 5 * DZ.eye, 5 * DZ.eye, 5 * DZ.eye, '#fff', { line: false }); cuBlob(ex + lx * 4 - 3 * DZ.eye, ey + ly * 4 + 6 * DZ.eye, 2.2, 2.2, '#fff', { line: false }); } }
    if (DZ.blush) cuBlob(ex + sd * 14, ey + 24, 11, 6, 'rgba(255,120,140,0.45)', { line: false });
    if (mood === 'tired' || mood === 'deadpan') { ctx.save(); ctx.fillStyle = SK; ctx.fillRect(ex - 22, ey - 30, 44, mood === 'deadpan' ? 28 : 24); ctx.restore(); kdLine([[ex - 15, ey - 2], [ex + 15, ey - 2]], 6, ink); }
    if (mood === 'angry' || mood === 'determined') { ctx.save(); cuPath([[ex - 20, ey - 24], [ex + 20, ey - 24], [ex + 20, ey - 8 - sd * (mood === 'angry' ? 6 : 3)], [ex - 20, ey - 8 + sd * (mood === 'angry' ? 6 : 3)]]); ctx.fillStyle = SK; ctx.fill(); ctx.restore(); } }
  const br = { angry: [8, 4], determined: [7, 2], cry: [-7, -6], shock: [-5, -14], smile: [0, -4], happy: [0, -8], talk: [0, -4] }[mood] ?? [0, -4];
  const bl = p.brow ?? 0; for (const sd of [-1, 1]) kdLine([[sd * 34, -30 + br[1] - bl - (br[0] > 0 ? 0 : br[0])], [sd * 10, -30 + br[1] - bl + (br[0] > 0 ? br[0] : 0)]], 7, ink);
  const talk = clamp(p.talk ?? 0); ctx.save();
  if (mood === 'cry') { const h = 18 + Math.sin(t * 14) * 4; cuPath([[-22, 22], [22, 22], [16, 22 + h], [-16, 22 + h]]); ctx.fillStyle = '#4a1d24'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = ink; ctx.stroke();
    cuBlob(0, 20 + h, 12, 6, '#ff7c93', { line: false }); kdRR(-14, 23, 28, 6, 2, '#fff'); }
  else if (talk > 0.05 || mood === 'shock') { const h = mood === 'shock' ? 14 : 4 + talk * 16; ctx.beginPath(); ctx.ellipse(0, 30, 16, h, 0, 0, TAU); ctx.fillStyle = '#4a1d24'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = o.dark ? '#fff' : ink; ctx.stroke(); cuBlob(0, 30 + h * 0.4, 9, h * 0.4, '#ff7c93', { line: false }); }
  else if (mood === 'angry' || mood === 'determined') { ctx.beginPath(); ctx.moveTo(-16, 32); ctx.quadraticCurveTo(0, 26, 16, 32); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.strokeStyle = ink; ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-18, 24); ctx.quadraticCurveTo(0, 40, 18, 24); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.strokeStyle = ink; ctx.stroke(); }
  ctx.restore();
  if (!o.dark) { cuBlob(-38, 16, 11, 7, 'rgba(255,130,140,0.35)', { line: false }); cuBlob(38, 16, 11, 7, 'rgba(255,130,140,0.35)', { line: false }); }
  if (o.whiskers) for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) kdLine([[sd * 36, 6 + k * 9], [sd * 54, 3 + k * 10]], 3.5, ink);
}

// ---------- hair ----------
function cuHairBack(o, sway) { if (o.hair === 'blond') { const P = []; for (let i = 0; i <= 18; i++) { const a = Math.PI * (0.86 + i * 0.0711), r = i % 2 ? 108 : 70; const sw = i % 2 ? sway * (1 - Math.abs(i - 9) / 10) * 14 : 0; P.push([Math.cos(a) * r + sw, Math.sin(a) * r]); } P.push([68, 12], [-68, 12]);
    ctx.save(); cuPath(P); const g = ctx.createLinearGradient(0, -110, 0, 20); g.addColorStop(0, '#ffe066'); g.addColorStop(1, '#f2a900'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.restore(); }
  if (o.hair === 'spiky') { const P = []; const N = 14; for (let i = 0; i <= N; i++) { const a = Math.PI * (0.92 + i * (1.16 / N)), r = i % 2 ? 116 : 74; const sw = i % 2 ? sway * 8 : 0; P.push([Math.cos(a) * r + sw, Math.sin(a) * r]); } P.push([70, 10], [-70, 10]);
    ctx.save(); cuPath(P); ctx.fillStyle = '#1f2a52'; ctx.fill(); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.restore(); }
  if (o.hair === 'bun') { cuBlob(sway * 4, -78, 28, 24, o.hairC); }
  if (o.hair === 'long') { ctx.save(); ctx.beginPath(); ctx.roundRect(-76, -40, 152, 150, 44); ctx.fillStyle = o.hairC; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.restore(); }
  if (o.hair === 'pigtails') for (const sd of [-1, 1]) { cuBlob(sd * 74 + sway * 5, -6, 22, 30, o.hairC, { rot: sd * 0.5 }); kdCirc(sd * 58, -24, 7, '#ff6fa0'); }
  if (o.hair === 'curly') for (let i = 0; i < 11; i++) { const a = Math.PI * (0.92 + i * 0.116); cuBlob(Math.cos(a) * 62 + sway * 3, Math.sin(a) * 58, 26, 26, o.hairC); } }
function cuHairFront(o, sway) { if (o.hair === 'blond') { ctx.save(); cuPath([[-62, -10], [-56, -54], [-34, -30], [-22, -74], [-2, -34], [16, -76], [30, -32], [52, -62], [62, -10], [44, -40], [-44, -40]].map(([x, y]) => [x + (y < -50 ? sway * 6 : 0), y]));
    const g = ctx.createLinearGradient(0, -80, 0, -10); g.addColorStop(0, '#ffe066'); g.addColorStop(1, '#f5b400'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.restore(); }
  if (o.hair === 'bun') { ctx.save(); cuPath([[-64, 6], [-58, -40], [-20, -64], [30, -62], [60, -36], [64, 6], [40, -30], [-6, -42], [-40, -24]]); ctx.fillStyle = o.hairC; ctx.fill(); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.restore(); kdRR(-14, -98, 28, 12, 6, '#3fb0a8'); }
  if (o.hair === 'spiky') { ctx.save(); cuPath([[-72, 6], [-66, -44], [-30, -74], [30, -76], [66, -46], [74, 4], [52, -22], [36, -40], [20, -24], [2, -44], [-18, -24], [-36, -44], [-52, -20]]); ctx.fillStyle = '#1f2a52'; ctx.fill(); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = CU.ink; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-34, -64); ctx.quadraticCurveTo(0, -78, 30, -68); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(140,120,220,0.55)'; ctx.stroke(); ctx.restore(); }
  if (o.hair === 'spikyS') { ctx.save(); cuPath([[-68, 6], [-64, -40], [-34, -64], [30, -66], [64, -42], [68, 4], [56, -18], [44, -30], [30, -22], [16, -32], [2, -22], [-12, -32], [-26, -22], [-40, -32], [-56, -16]]); ctx.fillStyle = '#1f2a52'; ctx.fill(); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = CU.ink; ctx.stroke();
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 66, 2); ctx.quadraticCurveTo(sd * 66, -26, sd * 54, -40); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.strokeStyle = '#e8e8f0'; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-30, -56); ctx.quadraticCurveTo(0, -68, 26, -60); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(140,120,220,0.5)'; ctx.stroke(); ctx.restore(); }
  if (o.goatee) { cuPath([[-11, 46], [11, 46], [0, 62]]); ctx.fillStyle = '#1f2a52'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = CU.ink; ctx.stroke(); }
  if (o.scrubCap) { ctx.save(); cuPath([[-66, -8], [-60, -48], [-26, -72], [28, -72], [60, -48], [66, -8], [40, -22], [0, -28], [-40, -22]]); ctx.fillStyle = o.scrubCap; ctx.fill(); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.restore(); }
  if (o.hair === 'chef') { cuBox(-50, -112, 100, 70, 30, '#ffffff'); cuBox(-58, -54, 116, 24, 8, '#f2f2f2'); }
  if (o.hair === 'long' || o.hair === 'short' || o.hair === 'pigtails' || o.hair === 'curly' || o.hair === 'cap') { ctx.save(); cuPath([[-64, 2], [-58, -40], [-24, -64], [26, -64], [58, -40], [64, 2], [44, -26], [10, -38], [-30, -30], [-48, -14]]); ctx.fillStyle = o.hair === 'cap' ? o.capC : o.hairC; ctx.fill(); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.restore();
    if (o.hair === 'cap') kdRR(14, -40, 78, 16, 8, o.capC, { line: CU.ink, w: 4 }); }
  if (o.glasses) { for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 22, -2, (o.hair === 'spiky' || o.hair === 'spikyS') ? 25 : 21, 0, TAU); if (o.hair === 'spiky' || o.hair === 'spikyS') { ctx.save(); ctx.fillStyle = 'rgba(170,190,215,0.35)'; ctx.fill(); ctx.restore(); } ctx.lineWidth = 5; ctx.strokeStyle = CU.ink; ctx.stroke(); } kdLine([[-2, -4], [2, -4]], 5, CU.ink); }
  if (o.headband) { ctx.save(); ctx.rotate(0); kdRR(-66, -48, 132, 22, 9, '#24356b', { line: CU.ink, w: 4 }); const g = ctx.createLinearGradient(0, -52, 0, -22); g.addColorStop(0, '#eef2f6'); g.addColorStop(1, '#9aa6b4'); kdRR(-32, -54, 64, 32, 7, g, { line: CU.ink, w: 4 });
    ctx.beginPath(); for (let k = 0; k < 34; k++) { const a = k * 0.4, r = 1 + k * 0.3; const px = Math.cos(a) * r, py = -38 + Math.sin(a) * r * 0.75; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 2.5; ctx.strokeStyle = '#4d5866'; ctx.stroke(); ctx.restore(); } }

// ---------- the rig ----------
// p: { la:[sh,el], ra:[sh,el], ll:[hip,knee], rl:[hip,knee], lean, tilt, crouch, mood, talk, look, brow, armsUp (draw arms over head) }
// o: build — kid, top, top2 (shoulder colour), hood, pants, shoes, hair, hairC, headband, whiskers, swirl, apron, sleeve
function cuChar(x, y, s, p, o, t, prev) {
  const kid = !!o.kid, LEG = (kid ? 50 : 82) * (DZ.leg ?? 1), TOR = (kid ? 92 : 130) * (DZ.tor ?? 1), AR = (kid ? 46 : 64) * (DZ.arm ?? 1), HR = 64, TW = (kid ? 40 : 44) * (DZ.tw ?? 1);
  const vel = prev ? (p.tilt ?? 0) - (prev.tilt ?? 0) + ((p.lean ?? 0) - (prev.lean ?? 0)) : 0;
  const breathe = Math.sin(t * 2.4 + (o.seed ?? 0)) * 0.014, cr = p.crouch ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cuShadow(0, 4, kid ? 70 : 80);
  const hipY = p.sit ? -LEG * 1.32 : -(LEG * 2) + cr * 22 + 4;
  // legs (behind torso)
  const leg = (sd, [a, k]) => { const hx = sd * 17, hy = hipY, TL = p.sit ? LEG * 0.32 : LEG; if (p.sit) { a = 0.25; k = 0.25; } let kx = hx + sd * Math.sin(a) * TL, ky = hy + Math.cos(a) * TL; const b = a - k; let fx = kx + sd * Math.sin(b) * LEG, fy = ky + Math.cos(b) * LEG;
    if (p.run !== undefined && !p.sit) { const l = Math.max(0, Math.sin(p.run + (sd > 0 ? Math.PI : 0))); kx = hx + sd * 6; ky = hy + TL * (1 - 0.62 * l); fx = kx - sd * l * 10; fy = ky + LEG * (1 - 0.5 * l) + 6 * l; }
    cuLimb([[hx, hy], [kx, ky], [fx, fy - 6]], kid ? 30 : 32, o.pants, 'rgba(255,255,255,0.18)');
    ctx.save(); ctx.translate(fx + sd * 8, fy - 6); const g = ctx.createLinearGradient(0, -12, 0, 14); g.addColorStop(0, cuShade(o.shoes, 1.25)); g.addColorStop(1, o.shoes);
    ctx.beginPath(); ctx.roundRect(-27, -14, 54, 28, 13); ctx.lineWidth = 9; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.fillStyle = g; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#f4f1ea'; ctx.fillRect(-30, 5, 60, 12); ctx.fillStyle = 'rgba(40,20,30,0.25)'; ctx.fillRect(10, -14, 20, 20); ctx.restore();
    kdLine([[-8, -10], [2, -4]], 3, '#fff'); kdLine([[-2, -12], [8, -6]], 3, '#fff'); cuBlob(-14, -6, 6, 3, 'rgba(255,255,255,0.45)', { line: false }); ctx.restore(); };
  leg(-1, p.ll ?? [0.08, 0]); leg(1, p.rl ?? [0.08, 0]);
  ctx.translate(0, hipY); ctx.rotate(p.lean ?? 0); ctx.scale(1 - breathe * 0.5, 1 + breathe);
  const sh = -TOR;
  // torso: tapered, rounded, gradient shading
  const torso = () => { ctx.beginPath(); ctx.moveTo(-TW, sh + 14); ctx.quadraticCurveTo(-TW, sh, -TW + 16, sh); ctx.lineTo(TW - 16, sh); ctx.quadraticCurveTo(TW, sh, TW, sh + 14); ctx.lineTo(TW + 8, -4); ctx.quadraticCurveTo(TW + 8, 10, TW - 6, 10); ctx.lineTo(-TW + 6, 10); ctx.quadraticCurveTo(-TW - 8, 10, -TW - 8, -4); ctx.closePath(); };
  const ARM = (sd, [a1, a2]) => { const sx = sd * (TW - 6), sy = sh + 16; const ex = sx + sd * Math.sin(a1) * AR, ey = sy + Math.cos(a1) * AR; const b = a1 + a2, hx = ex + sd * Math.sin(b) * AR, hy = ey + Math.cos(b) * AR;
    cuLimb([[sx, sy], [ex, ey], [hx, hy]], kid ? 24 : 26, o.sleeve ?? o.top); if (o.cuff) { const cx = lerp(ex, hx, 0.82), cy = lerp(ey, hy, 0.82); cuLimb([[cx, cy], [lerp(ex, hx, 0.9), lerp(ey, hy, 0.9)]], 24, o.cuff); }
    const hk = sd < 0 ? 'l' : 'r', H2 = [hx + sd * Math.sin(b) * 6, hy + Math.cos(b) * 6]; if (p.hold && p.hold[hk]) { ctx.save(); ctx.translate(...H2); { const _k = _inChar; _inChar = 0; p.hold[hk](); _inChar = _k; }; ctx.restore(); } cuBall(H2[0] + (o.shakeH ? Math.sin(t * 40 + sd) * o.shakeH : 0), H2[1] + (o.shakeH ? Math.cos(t * 37 + sd) * o.shakeH : 0), 15, o.glove ?? (o.dark ? '#1b1b22' : CU.skin)); return [hx, hy]; };
  const pl = p.la ?? [0.15, 0.1], pr = p.ra ?? [0.15, 0.1];
  ctx.save(); torso(); const g = ctx.createLinearGradient(-TW, 0, TW, 0); g.addColorStop(0, cuShade(o.top, 1.12)); g.addColorStop(0.6, o.top); g.addColorStop(1, cuShade(o.top, 0.82)); ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip(); if (o.top2) { ctx.fillStyle = o.top2; ctx.fillRect(-TW - 10, sh - 4, TW * 2 + 20, TOR * 0.32); }
  if (o.apron) { kdRR(-TW + 8, sh + 26, TW * 2 - 16, TOR + 10, 10, o.apron, { line: 'rgba(0,0,0,0.25)', w: 3 }); kdRR(-14, sh + 70, 28, 22, 5, cuShade(o.apron, 0.85)); }
  if (o.inner) { ctx.fillStyle = o.inner; ctx.fillRect(-TW * 0.28, sh - 4, TW * 0.56, TOR + 20); kdLine([[-TW * 0.28, sh], [-TW * 0.28, 10]], 3, 'rgba(40,20,30,0.35)'); kdLine([[TW * 0.28, sh], [TW * 0.28, 10]], 3, 'rgba(40,20,30,0.35)'); for (let k = 0; k < 3; k++) cuBlob(TW * 0.4, sh + 30 + k * 28, 4, 4, '#ffffff', { w: 2 }); }
  if (o.belt) kdRR(-TW - 10, -14, TW * 2 + 20, 16, 4, o.belt);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(120,70,110,0.28)'; ctx.beginPath(); ctx.ellipse(TW + 6, sh + TOR * 0.5, TW * 0.55, TOR * 0.75, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.ellipse(-TW * 0.55, sh + TOR * 0.35, TW * 0.22, TOR * 0.32, 0.1, 0, TAU); ctx.fill();
  if (o.kid && !o.apron) { kdRR(-TW * 0.62, -TOR * 0.42, TW * 1.24, TOR * 0.3, 10, 'rgba(0,0,0,0.0)', { line: 'rgba(40,20,30,0.45)', w: 3 }); }
  ctx.fillStyle = 'rgba(40,20,30,0.18)'; ctx.fillRect(-TW - 10, -12, TW * 2 + 20, 24);
  for (const [a, b] of [[-0.5, 0.2], [0.45, 0.55]]) { ctx.beginPath(); ctx.moveTo(TW * a, sh + TOR * b); ctx.quadraticCurveTo(TW * a + 8, sh + TOR * (b + 0.12), TW * a + 2, sh + TOR * (b + 0.24)); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(40,20,30,0.3)'; ctx.stroke(); }
  ctx.restore();
  torso(); ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.strokeStyle = CU.ink; ctx.stroke(); ctx.restore();
  if (o.skirt) { ctx.save(); cuPath([[-TW - 6, -6], [TW + 6, -6], [TW + 30, 70], [-TW - 30, 70]]); const sg = ctx.createLinearGradient(-TW, 0, TW, 0); sg.addColorStop(0, cuShade(o.skirt, 1.1)); sg.addColorStop(1, cuShade(o.skirt, 0.75)); ctx.fillStyle = sg; ctx.fill(); ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.strokeStyle = CU.ink; ctx.stroke(); for (const fx of [-20, 6, 30]) kdLine([[fx * 0.6, 0], [fx, 64]], 3, 'rgba(40,20,30,0.3)'); ctx.restore(); }
  if (o.logo) { cuBlob(0, sh + TOR * 0.42, 22, 22, '#ffffff', { w: 4 }); kdText('?', 0, sh + TOR * 0.42 + 2, 30, '#ff7a1a'); }
  if (o.zip) kdLine([[0, sh + 10], [0, -16]], 4, 'rgba(0,0,0,0.35)');
  if (o.swirl) { ctx.save(); ctx.beginPath(); for (let k = 0; k < 28; k++) { const a = k * 0.48, r = 1 + k * 0.42; const px = -18 + Math.cos(a) * r, py = sh + 52 + Math.sin(a) * r; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 3.5; ctx.strokeStyle = '#c23f08'; ctx.stroke(); ctx.restore(); }
  if (o.hood) { cuBlob(0, sh + 2, TW * 0.9, 16, o.hood, { w: 5 }); kdLine([[-8, sh + 14], [-10, sh + 40]], 3, '#fff'); kdLine([[8, sh + 14], [10, sh + 40]], 3, '#fff'); cuBlob(-10, sh + 42, 4, 4, '#fff', { w: 2 }); cuBlob(10, sh + 42, 4, 4, '#fff', { w: 2 }); }
  if (!p.armsUp) { ARM(-1, pl); ARM(1, pr); }
  // head: follow-through tilt + sway from velocity
  ctx.save(); ctx.translate(0, sh - HR * DZ.head + 8 * DZ.head + (p.bob ?? 0)); ctx.rotate((p.tilt ?? 0) - vel * 0.6); ctx.scale(DZ.head * DZ.hx, DZ.head); const sway = clamp(-vel * 8, -1, 1) + Math.sin(t * 3.1) * 0.15;
  if (o.hoodUp) { cuBall(0, -6, HR + 20, o.hoodUp); }
  cuHairBack(o, sway);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, HR, 0, TAU); const hg = ctx.createRadialGradient(-18, -22, 8, 0, 0, HR); hg.addColorStop(0, '#ffffff'); hg.addColorStop(0.7, CU.skin); hg.addColorStop(1, CU.skinE); ctx.lineWidth = 8; ctx.strokeStyle = CU.ink; ctx.stroke(); if (o.dark) { ctx.fillStyle = '#e8902a'; ctx.fill(); ctx.clip(); ctx.beginPath(); ctx.arc(-5, -4, HR - 2, 0, TAU); const dg = ctx.createRadialGradient(-20, -24, 6, 0, 0, HR); dg.addColorStop(0, '#34343e'); dg.addColorStop(1, '#101014'); ctx.fillStyle = dg; ctx.fill(); ctx.restore(); } else {
  ctx.fillStyle = '#d6cfc8'; ctx.fill(); ctx.clip(); ctx.beginPath(); ctx.arc(-9, -10, HR, 0, TAU); ctx.fillStyle = hg; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-30, -36, 14, 7, -0.6, 0, TAU); ctx.fill(); ctx.restore(); }
  (DZ.style === 'heavy' ? figFace : cuFace)(p, t, o); cuHairFront(o, sway); if (o.mask) cuMask(o, p, t); ctx.restore();
  if (p.armsUp) { ARM(-1, pl); ARM(1, pr); }
  ctx.restore();
}
// drive a character from keys; follow-through uses the pose a moment earlier
function cuAct(x, y, s, keys, o, t, extra = {}) { const p = { ...cuPose(keys, t), ...extra }, prev = cuPose(keys, t - 0.08); cuChar(x, y, s, p, o, t, prev); }

// ---------- casts ----------
const C_NAR = { kid: 1, hood: '#26366e', top: '#ff7a1a', top2: '#26366e', sleeve: '#ff7a1a', cuff: '#26366e', pants: '#ff7a1a', shoes: '#2f6fd6', hair: 'blond', headband: 1, whiskers: 1, swirl: 1, zip: 1, belt: '#2f4fb8', seed: 0.7 };
const C_MOM = { top: '#f3f0ea', sleeve: '#f3f0ea', pants: '#3c5f9e', shoes: '#f2f2f2', hair: 'bun', hairC: '#3a2418', apron: '#3fb7a8', seed: 1.9 };

// ---------- parallax helper: offset a layer by camera x (factor 0 = sticks to world, 1 = sticks to screen) ----------
function cuPlane(camX, f, fn) { ctx.save(); ctx.translate((camX - 960) * f, 0); fn(); ctx.restore(); }

const C_TEA = { top: '#2f8f86', sleeve: '#2f8f86', inner: '#fbf6ea', skirt: '#9a6a43', pants: '#3a2a2a', shoes: '#5a3a2a', hair: 'bun', hairC: '#8a4a26', glasses: 1, seed: 2.3 };
const C_K = [
  { kid: 1, top: '#ff6fa0', pants: '#4f8fe0', shoes: '#ffffff', hair: 'pigtails', hairC: '#6b3b1f', seed: 0.2, hood: '#e04f86' },
  { kid: 1, top: '#5fc46a', pants: '#3c4a6e', shoes: '#ffd23f', hair: 'cap', capC: '#ef5b4c', seed: 1.1, hood: '#3e9e4a' },
  { kid: 1, top: '#ffd23f', pants: '#8a5a3c', shoes: '#4f8fe0', hair: 'curly', hairC: '#2b1b12', seed: 2.7, hood: '#e0a81f' },
  { kid: 1, top: '#4fb8ff', pants: '#2f3b5c', shoes: '#ff7a1a', hair: 'short', hairC: '#1d2140', glasses: 1, seed: 3.4, hood: '#2f8fd6' }];

// ---------- shaded volumes (override) ----------
function cuCap(A, B, r) { const ang = Math.atan2(B[1] - A[1], B[0] - A[0]); ctx.moveTo(A[0] + Math.cos(ang + Math.PI / 2) * r, A[1] + Math.sin(ang + Math.PI / 2) * r); ctx.arc(A[0], A[1], r, ang + Math.PI / 2, ang + Math.PI * 1.5); ctx.arc(B[0], B[1], r, ang - Math.PI / 2, ang + Math.PI / 2); ctx.closePath(); }
function cuLimb(P, w, col) { const S = []; for (let i = 0; i + 1 < P.length; i++) S.push([P[i], P[i + 1]]); const r = w / 2; ctx.save();
  ctx.beginPath(); S.forEach(([a, b]) => cuCap(a, b, r + 4)); ctx.fillStyle = CU.ink; ctx.fill('nonzero');
  ctx.beginPath(); S.forEach(([a, b]) => cuCap(a, b, r)); ctx.fillStyle = cuShade(col, 0.72); ctx.fill();
  for (const [a, b] of S) { ctx.save(); ctx.beginPath(); cuCap(a, b, r); ctx.clip(); ctx.beginPath(); const o = [-w * 0.26, -w * 0.18]; cuCap([a[0] + o[0], a[1] + o[1]], [b[0] + o[0], b[1] + o[1]], r); ctx.fillStyle = col; ctx.fill();
    ctx.beginPath(); const h = [-w * 0.3, -w * 0.25]; cuCap([a[0] + h[0], a[1] + h[1]], [lerp(a[0], b[0], 0.7) + h[0], lerp(a[1], b[1], 0.7) + h[1]], r * 0.22); ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fill(); ctx.restore(); }
  ctx.restore(); }
function cuBall(x, y, r, col) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r + 4, 0, TAU); ctx.fillStyle = CU.ink; ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = cuShade(col.length === 7 ? col : '#fbfaf6', 0.78); ctx.fill(); ctx.clip();
  ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r, 0, TAU); ctx.fillStyle = col; ctx.fill(); ctx.beginPath(); ctx.ellipse(x - r * 0.4, y - r * 0.45, r * 0.3, r * 0.17, -0.6, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fill(); ctx.restore(); }
// shaded box prop: outline, top light band, bottom shade, rim highlight
function cuBox(x, y, w, h, r, col, o = {}) { ctx.save(); ctx.beginPath(); ctx.roundRect(x - 3, y - 3, w + 6, h + 6, r + 3); ctx.fillStyle = CU.ink; ctx.fill();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, cuShade(col, 1.12)); g.addColorStop(0.5, col); g.addColorStop(1, cuShade(col, 0.74)); ctx.fillStyle = g; ctx.fill(); ctx.clip();
  const g2 = ctx.createLinearGradient(x, 0, x + w, 0); g2.addColorStop(0, 'rgba(255,255,255,0.12)'); g2.addColorStop(0.7, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(40,20,30,0.22)'); ctx.fillStyle = g2; ctx.fillRect(x, y, w, h);
  if (h > 14) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x + r, y + 3, w - 2 * r, Math.min(5, h * 0.12)); } ctx.restore(); }
function cuCast(x, y, rx, a = 0.22) { cuShadow(x, y, rx, a); }

const C_NAD = { top: '#ff7a1a', top2: '#26366e', sleeve: '#ff7a1a', cuff: '#26366e', pants: '#ff7a1a', shoes: '#2f6fd6', hair: 'blond', headband: 1, whiskers: 1, swirl: 1, zip: 1, belt: '#2f4fb8', seed: 0.4 };
// held props (drawn at the hand, local coords)
const HOLD = {
  crayon: (c = '#ef5b4c', broken) => () => { ctx.rotate(-0.7); if (broken) { cuBox(-6, -6, 26, 12, 4, c); ctx.translate(34, 10); ctx.rotate(0.9); } cuBox(-6, -6, broken ? 24 : 54, 12, 4, c); cuBox(broken ? 18 : 48, -6, 12, 12, 5, cuShade(c, 0.8)); },
  cookie: () => { cuBall(0, -16, 16, '#d9a25a'); kdCirc(-5, -20, 3, '#5a3520'); kdCirc(6, -12, 3, '#5a3520'); },
  paper: () => { ctx.rotate(-0.1); cuBox(-54, -80, 108, 78, 4, '#fdfcf8'); kdPoly([[-30, -30], [-10, -56], [10, -30]], '#ef5b4c'); kdRR(-26, -30, 32, 18, 2, '#4f8fe0'); kdCirc(26, -56, 10, '#ffd23f'); },
  sign: (txt, col) => () => { cuLimb([[0, 0], [0, -150]], 10, '#a86d3a'); cuBox(-130, -230, 260, 90, 14, col); kdText(txt, 0, -184, 40, '#fff', { stroke: cuShade(col, 0.6), sw: 6 }); },
};

// ===== simple style: characters keep soft shading, props flat single light colour, flat full-body shadows =====
let _inChar = 0;
const cuLite = (col) => { if (!col || col[0] !== '#') return col; if (col.length === 4) col = '#' + col[1] + col[1] + col[2] + col[2] + col[3] + col[3]; const n = parseInt(col.slice(1), 16), m = (v) => Math.round(v + (255 - v) * 0.22); return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`; };
function cuLimb(P, w, col) { const S = []; for (let i = 0; i + 1 < P.length; i++) S.push([P[i], P[i + 1]]); const r = w / 2; ctx.save();
  ctx.beginPath(); S.forEach(([a, b]) => cuCap(a, b, r + 4)); ctx.fillStyle = CU.ink; ctx.fill('nonzero');
  if (!_inChar) { ctx.beginPath(); S.forEach(([a, b]) => cuCap(a, b, r)); ctx.fillStyle = cuLite(col); ctx.fill(); ctx.restore(); return; }
  ctx.beginPath(); S.forEach(([a, b]) => cuCap(a, b, r)); ctx.fillStyle = cuShade(col, 0.7); ctx.fill();
  for (const [a, b] of S) { ctx.save(); ctx.beginPath(); cuCap(a, b, r); ctx.clip(); ctx.beginPath(); const o = [-w * 0.22, -w * 0.16]; cuCap([a[0] + o[0], a[1] + o[1]], [b[0] + o[0], b[1] + o[1]], r); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  ctx.restore(); }
const _cuBall0 = cuBall;
cuBall = function (x, y, r, col) { if (_inChar) return _cuBall0(x, y, r, col); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r + 4, 0, TAU); ctx.fillStyle = CU.ink; ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = cuLite(col.length === 7 || col.length === 4 ? col : '#fbfaf6'); ctx.fill(); ctx.restore(); };
cuBox = function (x, y, w, h, r, col, o = {}) { ctx.save(); ctx.beginPath(); ctx.roundRect(x - 3, y - 3, w + 6, h + 6, r + 3); ctx.fillStyle = CU.ink; ctx.fill(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = _inChar ? col : cuLite(col); ctx.fill(); ctx.restore(); };
const _cuShade0 = cuShade;
cuShade = function (c, k) { return _inChar ? _cuShade0(c, k) : cuLite(c); };
function cuShadow(x, y, rx, a = 0.24) { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx * 0.85, rx * 0.13, 0, 0, TAU); ctx.fillStyle = 'rgba(60,40,50,0.16)'; ctx.fill(); ctx.restore(); }
// flat full-body cast shadow: silhouette drawn opaque offscreen, laid down once at low alpha
let _inShadow = false, _shC;
function castShadow(fx, fy, draw, a = 0.14) { if (_inShadow) return; _inShadow = true; if (!_shC) { _shC = document.createElement('canvas'); _shC.width = W; _shC.height = H; }
  const main = ctx, T = main.getTransform(), sx = _shC.getContext('2d'); sx.setTransform(1, 0, 0, 1, 0, 0); sx.clearRect(0, 0, W, H); sx.setTransform(T); ctx = sx;
  try { ctx.save(); ctx.translate(fx, fy); ctx.transform(1, 0, -0.95, 0.28, 0, 0); ctx.translate(-fx, -fy); ctx.filter = 'brightness(0)'; draw(); ctx.restore(); } finally { ctx = main; _inShadow = false; }
  main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.globalAlpha = a; main.drawImage(_shC, 0, 0); main.restore(); }
const _cuChar0 = cuChar;
cuChar = function (x, y, s, p, o, t, prev) { _inChar++; try { if (!_inShadow) castShadow(x, y, () => _cuChar0(x, y, s, p, o, t, prev)); _cuChar0(x, y, s, p, o, t, prev); } finally { _inChar--; } };
