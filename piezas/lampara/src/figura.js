// ============ FIGURA: new character design (big head, heavy-lid eyes) + expressions + simple skeleton ============
// Design knobs used by cut.js (head size, longer legs, slimmer torso).
const FIG_DESIGN = { head: 1.55, hx: 1, eye: 1, blush: 0, style: 'heavy', leg: 1.25, tw: 0.92 };

// ---------- expressions ----------
// lid: 0 open .. 0.7 almost shut; tilt: + = inner corner down (angry), - = inner up (sad)
// low: lower-lid raise (smiling cheeks); pup: pupil scale; px/py: pupil offset
// brow: [inner, outer] y offsets (negative = up); mouth: shape; fx: extras
const FIG_EXPR = {
  neutral:     { lid: 0.30, brow: [0, 0],      mouth: 'flat' },
  serio:       { lid: 0.42, brow: [3, 0],      mouth: 'flat' },
  contento:    { lid: 0.25, low: 0.25, brow: [-2, -2], mouth: 'smile' },
  feliz:       { lid: 0.05, low: 0.2, brow: [-8, -6], mouth: 'grin' },
  risa:        { lid: 0.00, closed: 'happy', brow: [-10, -8], mouth: 'laugh' },
  triste:      { lid: 0.40, tilt: -0.45, py: 3, brow: [-9, 5], mouth: 'frown', fx: ['tear'] },
  llorando:    { lid: 0.00, closed: 'cry', brow: [-11, 6], mouth: 'cry', fx: ['streams'] },
  enojado:     { lid: 0.45, tilt: 0.55, brow: [9, -3], mouth: 'frown' },
  furioso:     { lid: 0.35, tilt: 0.7, pup: 0.7, brow: [13, -6], mouth: 'teeth', fx: ['vein'] },
  sorprendido: { lid: 0.00, pup: 0.8, brow: [-14, -14], mouth: 'o' },
  asustado:    { lid: 0.00, pup: 0.55, brow: [-12, -4], mouth: 'open', fx: ['sweat'], shake: 1 },
  confundido:  { lid: 0.30, lidR: 0.05, px: 3, brow: [4, 0], browR: [-12, -10], mouth: 'wavy', fx: ['question'] },
  pensativo:   { lid: 0.35, px: 4, py: -5, brow: [-3, 1], mouth: 'side' },
  sospechoso:  { lid: 0.55, px: 6, brow: [6, 2], mouth: 'flat' },
  avergonzado: { lid: 0.30, py: 4, brow: [-6, 2], mouth: 'wavySmall', fx: ['blush', 'sweat'] },
  nervioso:    { lid: 0.05, pup: 0.7, brow: [-8, 0], mouth: 'wavy', fx: ['sweat'], shake: 0.5 },
  cansado:     { lid: 0.52, py: 3, brow: [-2, 4], mouth: 'flat' },
  dormido:     { lid: 0.00, closed: 'line', brow: [0, 2], mouth: 'o', fx: ['zzz'] },
  asco:        { lid: 0.45, lidR: 0.25, brow: [6, -4], browR: [-6, -8], mouth: 'disgust' },
  burlon:      { lid: 0.45, px: 3, brow: [2, -6], browR: [-6, -8], mouth: 'smirk' },
  decidido:    { lid: 0.35, tilt: 0.35, brow: [6, -2], mouth: 'smirkFlat' },
  enamorado:   { lid: 0.00, closed: 'heart', brow: [-6, -6], mouth: 'smile', fx: ['blush'] },
};
// moods already used in the scripts map onto the new set
const FIG_ALIAS = { smile: 'contento', happy: 'feliz', angry: 'enojado', cry: 'llorando', deadpan: 'serio', determined: 'decidido', shock: 'sorprendido', sleep: 'dormido', tired: 'cansado', talk: 'neutral' };
const FIG_NAMES = Object.keys(FIG_EXPR);

function figFace(p, t, o) {
  const E = FIG_EXPR[FIG_ALIAS[p.mood] ?? p.mood] ?? FIG_EXPR.neutral;
  const ink = CU.ink, SK = CU.skin, [lx, ly] = p.look ?? [0, 0];
  const blink = !o.noBlink && !E.closed && ((t + (o.seed ?? 0)) % 3.7 < 0.12);
  const sh = E.shake ? Math.sin(t * 60) * 1.4 * E.shake : 0;
  ctx.save(); ctx.translate(sh, 0);
  for (const sd of [-1, 1]) { const ex = sd * 22, ey = -2, RX = 17, RY = 19;
    if (E.closed || blink) { const c = blink ? 'line' : E.closed;
      if (c === 'happy') kdLine([[ex - 13, ey + 5], [ex, ey - 8], [ex + 13, ey + 5]], 6, ink);
      else if (c === 'cry') kdLine([[ex - 14, ey - 3], [ex, ey + 6], [ex + 14, ey - 3]], 6, ink);
      else if (c === 'heart') { ctx.save(); ctx.translate(ex, ey); ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-22, -2, -10, -20, 0, -7); ctx.bezierCurveTo(10, -20, 22, -2, 0, 12); ctx.fillStyle = '#ef4b6c'; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = ink; ctx.stroke(); ctx.restore(); }
      else kdLine([[ex - 14, ey + 2], [ex + 14, ey + 2]], 6, ink);
      continue; }
    const lid = (sd > 0 && E.lidR !== undefined) ? E.lidR : E.lid, tilt = (E.tilt ?? 0);
    ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, RX, RY, 0, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip();
    const pr = 6.2 * (E.pup ?? 1), px = ex + (lx * 5) + (E.px ?? 0), py = ey + 5 + ly * 4 + (E.py ?? 0);
    cuBlob(px, py, pr, pr * 1.08, ink, { line: false }); cuBlob(px + pr * 0.3, py - pr * 0.35, Math.max(1.6, pr * 0.3), Math.max(1.6, pr * 0.3), '#fff', { line: false });
    // upper lid: a skin polygon whose edge tilts toward the nose
    const top = ey - RY, yIn = top + 2 * RY * lid + tilt * 9, yOut = top + 2 * RY * lid - tilt * 4;
    const xin = ex - sd * RX, xout = ex + sd * RX;
    if (lid > 0.01 || tilt) { cuPath([[xin - sd * 4, top - 4], [xout + sd * 4, top - 4], [xout + sd * 4, yOut], [xin - sd * 4, yIn]]); ctx.fillStyle = SK; ctx.fill(); }
    if (E.low) { ctx.beginPath(); ctx.ellipse(ex, ey + 2 * RY + 2 - 2 * RY * E.low, RX + 6, RY, 0, 0, TAU); ctx.fillStyle = SK; ctx.fill(); }
    ctx.restore();
    ctx.beginPath(); ctx.ellipse(ex, ey, RX, RY, 0, 0, TAU); ctx.lineWidth = 4.5; ctx.strokeStyle = ink; ctx.stroke();
    if (lid > 0.01 || tilt) kdLine([[xin - sd * 1, yIn], [xout + sd * 1, yOut]], 5, ink);
    if (E.low) { ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, RX + 3, RY + 3, 0, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = 0; ctx.restore(); }
  }
  // brows
  for (const sd of [-1, 1]) { const b = (sd > 0 && E.browR) ? E.browR : E.brow, by = -27;
    kdLine([[sd * 8, by + b[0]], [sd * 36, by + b[1]]], 7, ink); }
  // mouth
  const talk = clamp(p.talk ?? 0), m = talk > 0.05 && !['laugh', 'cry', 'open'].includes(E.mouth) ? 'talk' : E.mouth, my = 30;
  const lw = (w) => { ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = ink; };
  ctx.save();
  if (m === 'flat') { kdLine([[-12, my], [12, my]], 6, ink); }
  else if (m === 'smile') { ctx.beginPath(); ctx.moveTo(-16, my - 4); ctx.quadraticCurveTo(0, my + 12, 16, my - 4); lw(6); ctx.stroke(); }
  else if (m === 'frown') { ctx.beginPath(); ctx.moveTo(-14, my + 6); ctx.quadraticCurveTo(0, my - 6, 14, my + 6); lw(6); ctx.stroke(); }
  else if (m === 'grin' || m === 'laugh') { const h = m === 'laugh' ? 26 + Math.abs(Math.sin(t * 16)) * 5 : 18; ctx.beginPath(); ctx.moveTo(-20, my - 6); ctx.lineTo(20, my - 6); ctx.quadraticCurveTo(18, my - 6 + h, 0, my - 6 + h); ctx.quadraticCurveTo(-18, my - 6 + h, -20, my - 6); ctx.closePath(); ctx.fillStyle = '#4a1d24'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-20, my - 7, 40, 7); cuBlob(0, my - 6 + h, 11, 8, '#ff7c93', { line: false }); ctx.restore(); lw(5); ctx.stroke(); }
  else if (m === 'cry') { const h = 20 + Math.sin(t * 14) * 4; cuPath([[-20, my - 4], [20, my - 4], [14, my - 4 + h], [-14, my - 4 + h]]); ctx.fillStyle = '#4a1d24'; ctx.fill(); lw(5); ctx.stroke(); }
  else if (m === 'teeth') { kdRR(-20, my - 8, 40, 16, 5, '#fff', { line: ink, w: 5 }); for (const x of [-10, 0, 10]) kdLine([[x, my - 8], [x, my + 8]], 2.5, ink); kdLine([[-20, my], [20, my]], 2.5, ink); }
  else if (m === 'o') { ctx.beginPath(); ctx.ellipse(0, my + 2, 8, 10, 0, 0, TAU); ctx.fillStyle = '#4a1d24'; ctx.fill(); lw(4.5); ctx.stroke(); }
  else if (m === 'open') { ctx.beginPath(); ctx.ellipse(0, my + 4, 14, 17, 0, 0, TAU); ctx.fillStyle = '#4a1d24'; ctx.fill(); lw(5); ctx.stroke(); cuBlob(0, my + 13, 8, 5, '#ff7c93', { line: false }); }
  else if (m === 'wavy' || m === 'wavySmall') { const w = m === 'wavy' ? 16 : 10; ctx.beginPath(); for (let i = 0; i <= 8; i++) { const x = -w + (i / 8) * 2 * w, y = my + Math.sin(i * 1.6) * 3.5; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } lw(5); ctx.stroke(); }
  else if (m === 'side') { ctx.beginPath(); ctx.moveTo(-4, my + 2); ctx.quadraticCurveTo(8, my + 4, 16, my - 2); lw(5.5); ctx.stroke(); }
  else if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(-14, my + 2); ctx.quadraticCurveTo(4, my + 6, 17, my - 7); lw(6); ctx.stroke(); }
  else if (m === 'smirkFlat') { ctx.beginPath(); ctx.moveTo(-14, my); ctx.lineTo(8, my); ctx.quadraticCurveTo(14, my, 16, my - 4); lw(6); ctx.stroke(); }
  else if (m === 'disgust') { ctx.beginPath(); ctx.moveTo(-16, my + 4); ctx.quadraticCurveTo(-6, my - 4, 2, my + 2); ctx.quadraticCurveTo(10, my + 8, 16, my); lw(6); ctx.stroke(); cuBlob(6, my + 8, 6, 5, '#ff7c93', { w: 3 }); }
  else if (m === 'talk') { const h = 4 + talk * 14; ctx.beginPath(); ctx.ellipse(0, my + 2, 14, h, 0, 0, TAU); ctx.fillStyle = '#4a1d24'; ctx.fill(); lw(4.5); ctx.stroke(); cuBlob(0, my + 2 + h * 0.45, 8, h * 0.4, '#ff7c93', { line: false }); }
  ctx.restore();
  // extras
  const fx = E.fx ?? [];
  if (fx.includes('blush')) for (const sd of [-1, 1]) { cuBlob(sd * 40, 20, 14, 7, 'rgba(255,110,130,0.55)', { line: false }); for (let k = -1; k <= 1; k++) kdLine([[sd * 40 + k * 7 - 3, 16], [sd * 40 + k * 7 + 3, 24]], 2, 'rgba(220,60,90,0.7)'); }
  if (fx.includes('tear')) { const u = (t * 0.7) % 1; cuBlob(-28, 18 + u * 30, 5, 7, '#6cc4ff', { w: 3 }); }
  if (fx.includes('streams')) for (const sd of [-1, 1]) { ctx.save(); ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.moveTo(sd * 16, 4); ctx.quadraticCurveTo(sd * 30, 40, sd * 24, 70 + Math.sin(t * 9) * 4); ctx.lineTo(sd * 14, 70); ctx.quadraticCurveTo(sd * 18, 40, sd * 26, 4); ctx.fillStyle = '#6cc4ff'; ctx.fill(); ctx.restore(); }
  if (fx.includes('sweat')) { const u = (t * 0.8) % 1; ctx.save(); ctx.translate(56, -30 + u * 26); ctx.beginPath(); ctx.moveTo(0, -12); ctx.quadraticCurveTo(9, 2, 0, 6); ctx.quadraticCurveTo(-9, 2, 0, -12); ctx.fillStyle = '#9ad8ff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ink; ctx.stroke(); ctx.restore(); }
  if (fx.includes('vein')) { ctx.save(); ctx.translate(36, -36); for (const r of [0, Math.PI / 2, Math.PI, 1.5 * Math.PI]) { ctx.save(); ctx.rotate(r); kdLine([[3, 3], [10, 4], [12, 10]], 4, '#e0303a'); ctx.restore(); } ctx.restore(); }
  if (fx.includes('question')) { const b = Math.sin(t * 4) * 4; kdText('?', 58, -40 + b, 54, '#1f2b52', { stroke: '#fff', sw: 8 }); }
  if (fx.includes('zzz')) for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - u; kdText('Z', 46 + u * 30 + i * 6, -30 - u * 40, 22 + i * 6, '#1f2b52', { stroke: '#fff', sw: 6 }); ctx.restore(); }
  ctx.restore();
}

// ---------- skeleton: named poses + smooth blending + automatic life ----------
// angles: [shoulder, elbow] (0 = hanging; + = out/up; elbow - = bends toward chest)
const FIG_POSE = {
  reposo:     { la: [0.16, 0.12], ra: [0.16, 0.12] },
  manosCad:   { la: [0.55, -1.25], ra: [0.55, -1.25], lean: 0 },                 // hands on hips
  brazosCruz: { la: [0.75, -2.3], ra: [0.65, -2.45] },                           // arms crossed
  saludar:    { la: [0.16, 0.12], ra: [2.4, 0.5], wave: 'r', armsUp: 1 },
  senalarR:   { la: [0.2, 0.1], ra: [1.55, 0.02], lean: 0.03 },
  senalarL:   { la: [1.55, 0.02], ra: [0.2, 0.1], lean: -0.03 },
  pensar:     { la: [0.35, 3.25], ra: [0.55, -2.4], tilt: 0.12, armsUp: 1 },               // hand on chin
  encoger:    { la: [0.9, 1.35], ra: [0.9, 1.35], tilt: -0.08 },               // shrug
  explicar:   { la: [0.75, -0.9], ra: [0.85, -0.7], talkHands: 1 },
  festejar:   { la: [2.3, 0.6], ra: [2.3, 0.6], bounce: 1, armsUp: 1 },
  cubrirCara: { la: [1.0, -2.6], ra: [1.0, -2.6], lean: 0.06, tilt: 0.1 },      // facepalm / cry
  asustado:   { la: [1.2, -2.1], ra: [1.2, -2.1], lean: -0.08, crouch: 0.4 },
  triste:     { la: [0.05, 0.05], ra: [0.05, 0.05], lean: 0.08, tilt: 0.18, crouch: 0.15 },
  rascarCab:  { la: [0.2, 0.1], ra: [2.2, 1.3], tilt: -0.1, armsUp: 1 },                  // confused head scratch
  manosArriba:{ la: [2.1, 0.9], ra: [2.1, 0.9], lean: -0.05, armsUp: 1 },                  // surrender / shock
  sentado:    { la: [0.6, -1.0], ra: [0.6, -1.0], sit: 1 },
};
const FIG_KEYS = ['la', 'ra', 'll', 'rl', 'lean', 'tilt', 'crouch', 'sit'];
function figLerp(a, b, u) { const o = { ...b };
  for (const k of FIG_KEYS) { const A = a[k], B = b[k]; if (Array.isArray(A) && Array.isArray(B)) o[k] = [lerp(A[0], B[0], u), lerp(A[1], B[1], u)]; else if (typeof A === 'number' || typeof B === 'number') o[k] = lerp(A ?? 0, B ?? 0, u); }
  return o; }
const figEase = (u) => { u = clamp(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
// track: [[t0, pose, mood, dur?], ...]  -> the figure eases between poses (arms lag the body a little), breathes, sways,
// shifts weight and gestures while talking. Usage: fig(x, y, s, cast, t, track, { talk, look })
function fig(x, y, s, cast, t, track, extra = {}) {
  let i = 0; while (i + 1 < track.length && track[i + 1][0] <= t) i++;
  const [t0, pn, mood, dur = 0.45] = track[i], prevPn = i > 0 ? track[i - 1][1] : pn;
  const A = FIG_POSE[prevPn] ?? FIG_POSE.reposo, B = FIG_POSE[pn] ?? FIG_POSE.reposo;
  const u = figEase((t - t0) / dur), uArm = figEase((t - t0 - 0.06) / dur);         // arms follow the torso
  const body = figLerp(A, B, u), arms = figLerp(A, B, uArm);
  const sd = cast.seed ?? 0, breathe = Math.sin(t * 2.2 + sd), sway = Math.sin(t * 0.9 + sd * 3);
  const p = { ...body, la: arms.la, ra: arms.ra, mood, look: extra.look ?? [Math.sin(t * 0.5 + sd) * 0.25, 0], talk: extra.talk ?? 0 };
  // life: weight shift, head bob, idle arm drift
  p.lean = (p.lean ?? 0) + sway * 0.018; p.tilt = (p.tilt ?? 0) + Math.sin(t * 1.3 + sd) * 0.03 + breathe * 0.01;
  const drift = (k) => [p[k][0] + Math.sin(t * 1.7 + sd + (k === 'la' ? 0 : 1.3)) * 0.035, p[k][1] + Math.sin(t * 2.1 + sd) * 0.03];
  p.la = drift('la'); p.ra = drift('ra');
  if (B.wave && u > 0.6) { const w = Math.sin(t * 10) * 0.35; if (B.wave === 'r') p.ra = [p.ra[0], p.ra[1] + w]; else p.la = [p.la[0], p.la[1] + w]; }
  if ((B.talkHands || p.talk > 0.05) && u > 0.6) { p.la = [p.la[0] + Math.sin(t * 5.3) * 0.12, p.la[1] + Math.sin(t * 4.1) * 0.15]; p.ra = [p.ra[0] + Math.sin(t * 4.7 + 1) * 0.12, p.ra[1] + Math.sin(t * 3.7 + 2) * 0.15]; }
  let yy = y; if (B.bounce && u > 0.5) yy -= Math.abs(Math.sin(t * 7)) * 18 * s;
  // anticipation squash on pose change
  const kick = Math.max(0, 1 - Math.abs((t - t0) / 0.12 - 1)) * (pn !== prevPn ? 1 : 0); p.crouch = (p.crouch ?? 0) + kick * 0.25;
  cuChar(x, yy, s, p, cast, t);
}
