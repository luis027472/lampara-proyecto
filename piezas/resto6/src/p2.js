const P2_HANDS = { '-1': [0, 0, 1], '1': [0, 0, 1] };
// Personajes v2: dibujo con formas propias (pelo en masa con volumen, cabeza que gira, sombreado plano).
// p2(x, y, s, C, st): x,y = pies; C = personaje; st = { turn: -1..1, ex: expresión, la/ra: [hombro, codo] }
const P2 = { ink: '#2a2030', lw: 5 };
const P2_EX = {
  neutral:     { lid: 0.18, bIn: 0,    bOut: 0,    mouth: 'flat' },
  feliz:       { lid: 0.1,  bIn: 0.25, bOut: 0.15, mouth: 'smile', blush: 0.5, eyeSmile: 1 },
  risa:        { lid: 0.1,  bIn: 0.3,  bOut: 0.2,  mouth: 'grin', blush: 0.6, eyeSmile: 1 },
  enojado:     { lid: 0.32, bIn: -0.9, bOut: 0.3,  mouth: 'frownOpen' },
  sorprendido: { lid: 0,    bIn: 0.7,  bOut: 0.6,  mouth: 'o', small: 1 },
  triste:      { lid: 0.35, bIn: 0.8,  bOut: -0.5, mouth: 'frown', py: 4 },
  pensativo:   { lid: 0.3,  bIn: -0.2, bOut: 0.5,  mouth: 'side', px: 0.5, py: -0.5, oneBrow: 1 },
  serio:       { lid: 0.3,  bIn: -0.35, bOut: 0,   mouth: 'flat' },
  hablando:    { lid: 0.15, bIn: 0.15, bOut: 0.1,  mouth: 'talk' },
  asustado:    { lid: 0,    bIn: 0.9,  bOut: -0.2, mouth: 'wobble', small: 1 },
  burlon:      { lid: 0.42, bIn: -0.3, bOut: 0.5,  mouth: 'smirk', oneBrow: 1 },
};
function p2Path(pts, close = true) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); if (close) ctx.closePath(); }
function p2Smooth(pts) { // curva suave cerrada por puntos medios
  const n = pts.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; ctx.beginPath(); const s0 = m(pts[n - 1], pts[0]); ctx.moveTo(s0[0], s0[1]);
  for (let i = 0; i < n; i++) { const p = pts[i], q = m(p, pts[(i + 1) % n]); ctx.quadraticCurveTo(p[0], p[1], q[0], q[1]); } ctx.closePath(); }
function p2Fill(col, shade, sx = 14, sy = 10, lw = P2.lw) { // relleno + sombra plana + contorno del path actual
  ctx.save(); ctx.fillStyle = col; ctx.fill(); if (shade) { ctx.clip(); ctx.translate(sx, sy); ctx.globalCompositeOperation = 'source-atop'; } ctx.restore();
  ctx.lineWidth = lw; ctx.strokeStyle = P2.ink; ctx.lineJoin = 'round'; ctx.stroke(); }
function p2Shaded(drawPath, col, shadeCol, dx, dy, lw = P2.lw) {
  drawPath(); ctx.fillStyle = col; ctx.fill();
  if (shadeCol) { ctx.save(); drawPath(); ctx.clip(); ctx.translate(-dx, -dy); ctx.fillStyle = shadeCol; ctx.beginPath(); ctx.rect(-4000, -4000, 8000, 8000); drawPath(); ctx.fill('evenodd'); ctx.restore(); }
  drawPath(); ctx.lineWidth = lw; ctx.strokeStyle = P2.ink; ctx.lineJoin = 'round'; ctx.stroke(); }
function p2Dark(c, k = 0.82) { const v = [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k)); return '#' + v.map((x) => Math.min(255, x).toString(16).padStart(2, '0')).join(''); }
function p2Light(c, k = 0.35) { const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return '#' + v.map((x) => Math.round(x + (255 - x) * k).toString(16).padStart(2, '0')).join(''); }

// ---------- cabeza ----------
const HW = 112, HH = 112;
function p2HeadPath(r, male) { // cabeza con mejillas y mentón, se comprime hacia el lado que mira
  const k = 1 - Math.abs(r) * 0.06, cx = r * 6, pts = [];
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    let x = c * HW * k, y = s * HH; if (s > 0) { y += s * s * 3; x *= 1 - Math.pow(s, 4) * (male ? 0.1 : 0.12); } // mentón
    if (s > 0 && Math.sign(c) === Math.sign(r)) x += c * Math.abs(r) * 10 * s; // mejilla del lado que mira
    pts.push([x + cx, y]); }
  p2Smooth(pts); }
function p2Ear(x, y, skin, side) { ctx.beginPath(); ctx.ellipse(x, y, 20, 28, side * 0.2, 0, Math.PI * 2); ctx.fillStyle = skin; ctx.fill(); ctx.lineWidth = P2.lw; ctx.strokeStyle = P2.ink; ctx.stroke();
  ctx.beginPath(); ctx.arc(x + side * 2, y + 2, 9, -1.2 * side + (side < 0 ? Math.PI : 0), 1.2 * side + (side < 0 ? Math.PI : 0)); ctx.lineWidth = 3; ctx.stroke(); }
function p2Eye(x, y, sc, E, t, r, side) {
  const rx = 24 * sc * (E._male ? 0.92 : 1), ry = E._male ? 23 : 30, blink = (t % 4.1) < 0.12 ? 1 : 0, lid = Math.min(1, (E.lid ?? 0.15) + blink);
  ctx.save(); ctx.translate(x, y);
  if (E.eyeSmile || lid >= 0.95) { ctx.beginPath(); if (E.eyeSmile) ctx.arc(0, 8, rx * 0.95, Math.PI * 1.1, Math.PI * 1.9); else ctx.arc(0, -4, rx, 0.15, Math.PI - 0.15);
    ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.restore(); return; }
  const e = () => { ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); };
  e(); ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.save(); e(); ctx.clip();
  const ir = (E.small ? 12 : 17) * (0.85 + sc * 0.15), px = ((E.px ?? 0) + r * 0.55) * rx * 0.45, py = (E.py ?? 0) * 8 + 4;
  ctx.beginPath(); ctx.ellipse(px, py, ir * sc, ir * 1.1, 0, 0, Math.PI * 2); ctx.fillStyle = '#3b2a22'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(px, py, ir * 0.55 * sc, ir * 0.6, 0, 0, Math.PI * 2); ctx.fillStyle = '#120c10'; ctx.fill();
  ctx.beginPath(); ctx.arc(px - ir * 0.35, py - ir * 0.4, ir * 0.32, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.beginPath(); ctx.arc(px + ir * 0.35, py + ir * 0.35, ir * 0.14, 0, Math.PI * 2); ctx.fill();
  const ly = -ry + 2 * ry * lid; ctx.fillStyle = E._skin; ctx.fillRect(-rx - 5, -ry - 5, rx * 2 + 10, ly + ry + 5);
  ctx.restore();
  e(); ctx.lineWidth = 3.5; ctx.strokeStyle = P2.ink; ctx.stroke();
  // línea de párpado/pestañas gruesa
  ctx.beginPath(); const ly2 = -ry + 2 * ry * lid; const hw = Math.sqrt(Math.max(0, 1 - (ly2 / ry) ** 2)) * rx;
  ctx.moveTo(-hw - 3, ly2 + 1); ctx.quadraticCurveTo(0, ly2 - 6 * (1 - lid), hw + 3, ly2 + 1); ctx.lineWidth = E._male ? 5 : 7; ctx.lineCap = 'round'; ctx.stroke();
  if (!E._male) { ctx.beginPath(); ctx.moveTo(side * (hw + 2), ly2 + 1); ctx.lineTo(side * (hw + 9), ly2 - 6); ctx.lineWidth = 5; ctx.stroke(); } // pestaña exterior
  ctx.restore(); }
function p2Brow(x, y, sc, inn, out, side, col, male) {
  const w = (male ? 34 : 30) * sc, yi = y - inn * 12, yo = y - out * 10; ctx.save(); ctx.beginPath();
  const xi = x - side * w * 0.95, xo = x + side * w * 1.05;
  const ar = male ? 4 : 12, th = male ? 16 : 11; ctx.moveTo(xi, yi + 2); ctx.quadraticCurveTo(x, Math.min(yi, yo) - ar, xo, yo); ctx.quadraticCurveTo(x, Math.min(yi, yo) - ar + th, xi, yi + th); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.restore(); }
function p2Mouth(x, y, m, t, talk) {
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = P2.ink; ctx.lineWidth = 5;
  const open = (h, w, up) => { ctx.beginPath(); ctx.moveTo(-w, 0); ctx.quadraticCurveTo(0, up, w, 0); ctx.quadraticCurveTo(0, h, -w, 0); ctx.closePath(); ctx.fillStyle = '#5a1f2a'; ctx.fill();
    ctx.save(); ctx.clip(); ctx.beginPath(); ctx.ellipse(0, h * 0.75, w * 0.6, h * 0.35, 0, 0, Math.PI * 2); ctx.fillStyle = '#e8707a'; ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillRect(-w, up - 6, w * 2, 8 + Math.max(0, -up) * 0.4); ctx.restore(); ctx.stroke(); };
  if (talk) { const o = Math.abs(Math.sin(t * 13)) * 0.8 + Math.abs(Math.sin(t * 7.3)) * 0.3; if (o > 0.25) { open(10 + o * 22, 18 + o * 4, -4); ctx.restore(); return; } }
  if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(0, 3, 14, -1); ctx.stroke(); }
  else if (m === 'smile') { ctx.beginPath(); ctx.moveTo(-22, -5); ctx.quadraticCurveTo(0, 16, 22, -5); ctx.stroke(); }
  else if (m === 'grin') open(34, 28, -8);
  else if (m === 'o') { ctx.beginPath(); ctx.ellipse(0, 6, 12, 16, 0, 0, Math.PI * 2); ctx.fillStyle = '#5a1f2a'; ctx.fill(); ctx.stroke(); }
  else if (m === 'frown') { ctx.beginPath(); ctx.moveTo(-18, 8); ctx.quadraticCurveTo(0, -8, 18, 8); ctx.stroke(); }
  else if (m === 'frownOpen') { ctx.beginPath(); ctx.moveTo(-22, 10); ctx.quadraticCurveTo(0, -6, 22, 10); ctx.quadraticCurveTo(0, 2, -22, 10); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.stroke(); }
  else if (m === 'side') { ctx.beginPath(); ctx.moveTo(-6, 2); ctx.quadraticCurveTo(8, 4, 18, -3); ctx.stroke(); }
  else if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(-16, 2); ctx.quadraticCurveTo(4, 8, 20, -8); ctx.stroke(); }
  else if (m === 'wobble') { ctx.beginPath(); ctx.moveTo(-18, 4); for (let i = 1; i <= 6; i++) ctx.lineTo(-18 + i * 6, 4 + (i % 2 ? -4 : 4)); ctx.stroke(); }
  ctx.restore(); }
function p2Head(C, st, t) {
  const r = st.turn ?? 0, E = Object.assign({}, P2_EX[st.ex || 'neutral']); E._skin = C.skin; E._male = C.male;
  const cx = r * HW * 0.38, side = Math.sign(r) || 1;
  if (C.hairBack) C.hairBack(r, C);
  // orejas: la lejana se esconde al girar
  if (r > -0.45) p2Ear(-HW * 0.93 + r * 26, 6, C.skin, -1);
  if (r < 0.45) p2Ear(HW * 0.93 + r * 26, 6, C.skin, 1);
  p2Shaded(() => p2HeadPath(r, C.male), C.skin, p2Dark(C.skin, 0.9), 16 - r * 10, 12);
  if (C.male) { ctx.save(); p2HeadPath(r, 1); ctx.clip(); ctx.beginPath(); ctx.ellipse(cx * 0.6, 112, HW * 0.85, 62, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(70,80,110,0.16)'; ctx.fill(); ctx.restore(); }
  if (C.bald) { ctx.beginPath(); ctx.ellipse(-30 + r * 20, -HH * 0.68, 34, 14, -0.4, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill(); }
  // ojos (el lejano más angosto)
  const esL = 1 - Math.max(0, r) * 0.4, esR = 1 + Math.min(0, r) * 0.4, ey = 4;
  for (const [sd, es] of [[-1, esL], [1, esR]]) { const ex = cx + sd * 40 * (sd < 0 ? esL : esR) + (sd === side ? 0 : 0);
    p2Eye(ex, ey, es, E, t, r, sd);
    const one = E.oneBrow && sd === side;
    p2Brow(ex, ey - (C.male ? 38 : 46), es, one ? E.bIn + 0.6 : E.bIn, one ? E.bOut + 0.6 : E.bOut, sd, C.brow || C.hairC || '#3a2418', C.male); }
  if (E.blush) { ctx.save(); ctx.globalAlpha = 0.35 * E.blush; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + sd * 62, 46, 18, 9, 0, 0, Math.PI * 2); ctx.fillStyle = '#ff6f7a'; ctx.fill(); } ctx.restore(); }
  // nariz
  ctx.beginPath(); const nx = cx + r * 22; const nk = C.male ? 1.35 : 1; ctx.moveTo(nx - 4 * side, 52 - 24 * nk); ctx.quadraticCurveTo(nx + 14 * side * nk, 46, nx - 8 * side, 54); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.strokeStyle = p2Dark(C.skin, 0.6); ctx.stroke();
  if (C.beard) C.beard(cx, r, C);
  p2Mouth(cx + r * 10, 86, E.mouth, t, st.talk);
  if (C.hairFront) C.hairFront(r, C);
  if (C.glasses) { ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = P2.ink; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.roundRect(cx + sd * 42 - 40, -32, 80, 70, 26); ctx.fillStyle = 'rgba(170,210,255,0.18)'; ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(cx - 4, -6); ctx.quadraticCurveTo(cx, -14, cx + 4, -6); ctx.stroke(); ctx.restore(); }
}
// ---------- pelo ----------
function p2HairMass(r, o) { // casquete con mechones: arco exterior con bultos + línea de nacimiento
  const pts = [], n = o.n ?? 9, off = r * (o.shift ?? 14);
  for (let i = 0; i <= n; i++) { const u = i / n, a = Math.PI + (o.a0 ?? -0.25) + u * (Math.PI + 2 * (o.a1 ?? 0.25) - 2 * (o.a0 ?? -0.25) - Math.PI) ;
    const ang = lerp(Math.PI - (o.a0 ?? -0.25), 2 * Math.PI + (o.a0 ?? -0.25), u) ;
    const R = (o.R ?? 1.12) + (i % 2 ? (o.amp ?? 0.06) : 0) * (o.tips ? 1.8 : 1);
    pts.push([Math.cos(ang) * HW * R + off + (o.sweep ?? 0) * Math.sin(u * Math.PI) * 30, Math.sin(ang) * HH * R * (o.tall ?? 1) - (o.lift ?? 0)]); }
  const hl = o.line.map(([x, y]) => [x * HW + off * 1.6, y * HH]);
  return pts.concat(hl.slice().reverse()); }
function p2DrawHair(pts, col, extra) {
  const path = () => p2Smooth(pts);
  p2Shaded(path, col, p2Dark(col, 0.72), 10, 16);
  ctx.save(); path(); ctx.clip(); if (extra) extra();
  ctx.strokeStyle = p2Light(col, 0.45); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.globalAlpha = 0.85;
  ctx.beginPath(); ctx.arc(-10, 20, HW * 0.95, Math.PI * 1.25, Math.PI * 1.42); ctx.stroke(); ctx.beginPath(); ctx.arc(-10, 20, HW * 0.95, Math.PI * 1.47, Math.PI * 1.55); ctx.stroke();
  ctx.restore(); path(); ctx.lineWidth = P2.lw; ctx.strokeStyle = P2.ink; ctx.stroke(); }

// ---------- cuerpo ----------
function p2Limb(pts, w, col, end) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; p2Path(pts, false); ctx.lineWidth = w + P2.lw * 2; ctx.strokeStyle = P2.ink; ctx.stroke(); p2Path(pts, false); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(); }
function p2Hand(x, y, a, skin, side) { ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  ctx.beginPath(); ctx.ellipse(-side * 13, -6, 8, 12, side * 0.6, 0, Math.PI * 2); ctx.fillStyle = skin; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 4, 17, 19, 0, 0, Math.PI * 2); ctx.fillStyle = skin; ctx.fill(); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-6, 16); ctx.lineTo(-6, 10); ctx.moveTo(4, 17); ctx.lineTo(4, 11); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function p2Arm(sx, sy, ang, side, C, s) {
  const [a1, a2] = ang || [0.15, 0.1], L1 = 78, L2 = 72, A = side * a1, B = side * (a1 + a2);
  const ex = sx + Math.sin(A) * L1, ey = sy + Math.cos(A) * L1, hx = ex + Math.sin(B) * L2, hy = ey + Math.cos(B) * L2;
  p2Limb([[sx, sy], [ex, ey], [hx, hy]], 30, C.sleeve || C.top);
  ctx.beginPath(); ctx.moveTo(sx + 6 * side, sy + 10); ctx.quadraticCurveTo(ex - 4 * side, ey - 10, ex, ey); ctx.lineWidth = 3; ctx.strokeStyle = p2Dark(C.sleeve || C.top, 0.7); ctx.stroke(); // pliegue
  p2Hand(hx, hy, -B, C.skin, side); }
function p2(x, y, s, C, st, t) {
  const r = st.turn ?? 0, br = Math.sin(t * 2.2 + (C.seed ?? 0)) * 2.5, bw = 1 - Math.abs(r) * 0.12;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // sombra en el piso
  ctx.beginPath(); ctx.ellipse(0, 4, 95, 16, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(30,15,30,0.22)'; ctx.fill();
  const LEG = 150, TH = 175, top = -LEG - TH + br;
  if (C.cape) C.cape(top, r, bw);
  // piernas
  for (const sd of [-1, 1]) { const lx = sd * 30 * bw; p2Limb([[lx, -LEG - 5], [lx + sd * 2, -26]], 40, C.pants);
    ctx.save(); ctx.translate(lx + sd * 6 + r * 10, -14); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, 0, 34, 17, 0, Math.PI, 0); ctx.lineTo(34, 4); ctx.quadraticCurveTo(0, 12, -34, 4); ctx.closePath(); }, C.shoes, p2Dark(C.shoes, 0.75), 0, 8, 4.5); ctx.restore(); }
  // brazo trasero, torso, brazo delantero
  const sh = top + 26, SW = 70 * bw;
  p2Arm(-SW, sh, st.la, -1, C, s);
  const torso = () => { ctx.beginPath(); ctx.moveTo(-SW, top + 14); ctx.quadraticCurveTo(-SW - 4, top - 2, -SW + 22, top - 4); ctx.lineTo(SW - 22, top - 4); ctx.quadraticCurveTo(SW + 4, top - 2, SW, top + 14);
    ctx.lineTo(SW * 0.86, -LEG + 18); ctx.quadraticCurveTo(0, -LEG + 30, -SW * 0.86, -LEG + 18); ctx.closePath(); };
  p2Shaded(torso, C.top, p2Dark(C.top, 0.8), 14, 0);
  if (C.chest) C.chest(top, bw, r);
  p2Arm(SW, sh, st.ra, 1, C, s);
  // cuello y cabeza
  ctx.beginPath(); ctx.roundRect(-20, top - 34, 40, 40, 10); ctx.fillStyle = p2Dark(C.skin, 0.88); ctx.fill(); ctx.lineWidth = P2.lw; ctx.strokeStyle = P2.ink; ctx.stroke();
  if (C.collar) C.collar(top, r);
  ctx.translate(r * 8, top - 34 - HH * 0.86); ctx.rotate((st.tilt ?? 0) + Math.sin(t * 1.3 + (C.seed ?? 0)) * 0.015);
  p2Head(C, st, t); ctx.restore(); }

// ---------- reparto ----------
const P2_STRANGE = { male: 1, skin: '#f3d2b8', top: '#2f4f9c', sleeve: '#2f4f9c', pants: '#24345f', shoes: '#4a3428', hairC: '#3a2a24', brow: '#3a2a24', seed: 0.4,
  hairFront: (r, C) => { const o = r * 16, P = [[100, 8], [122, -50], [104, -118], [40, -152], [-30, -160], [-92, -146], [-124, -104], [-122, -40], [-104, 8], [-90, -20], [-84, -72], [-50, -86], [-14, -74], [18, -88], [60, -84], [92, -60], [92, -14]].map(([x, y]) => [x + o * (y < -60 ? 1.4 : 1), y]);
    p2DrawHair(P, C.hairC, () => { ctx.fillStyle = '#b8b4c2'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 112 + o, -26, 20, 36, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = p2Dark(C.hairC, 0.6); ctx.lineWidth = 4; ctx.lineCap = 'round'; for (const [a, b, c] of [[-60, -100, 30], [-20, -95, 60], [20, -100, 80]]) { ctx.beginPath(); ctx.moveTo(a + o, b); ctx.quadraticCurveTo(a + 20 + o, b - 40, c + o, b - 48); ctx.stroke(); } }); },
  beard: (cx, r) => { ctx.fillStyle = '#3a2a24'; ctx.strokeStyle = P2.ink; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 18, 110); ctx.quadraticCurveTo(cx, 104, cx + 18, 110); ctx.quadraticCurveTo(cx + 12, 136, cx + 2, 146); ctx.quadraticCurveTo(cx - 12, 136, cx - 18, 110); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 34, 74); ctx.quadraticCurveTo(cx, 58, cx + 34, 74); ctx.quadraticCurveTo(cx, 66, cx - 34, 74); ctx.closePath(); ctx.fill(); ctx.stroke(); },
  cape: (top, r, bw) => { p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-76 * bw, top + 10); ctx.quadraticCurveTo(-120, -80, -128 + r * 20, -40); ctx.lineTo(-90, -52); ctx.lineTo(-60, -36); ctx.lineTo(0, -46); ctx.lineTo(60, -36); ctx.lineTo(90, -52); ctx.lineTo(128 + r * 20, -40); ctx.quadraticCurveTo(120, -80, 76 * bw, top + 10); ctx.closePath(); }, '#d23a32', '#a32820', -16, 0); },
  collar: (top, r) => { for (const sd of [-1, 1]) p2Shaded(() => { ctx.beginPath(); ctx.moveTo(sd * 18, top + 6); ctx.lineTo(sd * 92, top - 70); ctx.quadraticCurveTo(sd * 80, top - 10, sd * 70, top + 12); ctx.closePath(); }, '#d23a32', '#a32820', sd * 8, 6, 4.5); },
  chest: (top, bw) => { ctx.beginPath(); ctx.moveTo(-20, top - 2); ctx.lineTo(0, top + 60); ctx.lineTo(20, top - 2); ctx.strokeStyle = P2.ink; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#7a4a2a'; ctx.fillRect(-64 * bw, top + 118, 128 * bw, 22); ctx.strokeRect(-64 * bw, top + 118, 128 * bw, 22);
    ctx.beginPath(); ctx.arc(0, top + 74, 19, 0, Math.PI * 2); ctx.fillStyle = '#e0b040'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, top + 74, 9, 0, Math.PI * 2); ctx.fillStyle = '#3fd27a'; ctx.fill(); ctx.stroke(); } };
const P2_MAESTRA = { skin: '#f0cdb0', top: '#e8a23a', sleeve: '#e8a23a', pants: '#d98a2a', shoes: '#6a3a22', bald: 1, brow: '#8a6a58', seed: 1.3,
  chest: (top, bw) => { ctx.beginPath(); ctx.moveTo(-60 * bw, top + 6); ctx.quadraticCurveTo(-10, top + 70, 40 * bw, top + 150); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-60 * bw, top + 6); ctx.quadraticCurveTo(-30, top + 60, 0, top + 70); ctx.lineWidth = 12; ctx.strokeStyle = '#c9772a'; ctx.stroke(); } };
const P2_CHICO = { male: 1, skin: '#f6d6bf', top: '#3fae7a', sleeve: '#3fae7a', pants: '#3a4a6a', shoes: '#f2f2f2', hairC: '#6a3c22', seed: 2.1,
  hairFront: (r, C) => { const o = r * 16; p2DrawHair([[104, 4], [126, -44], [148, -70], [118, -96], [132, -136], [84, -132], [70, -172], [30, -146], [-6, -180], [-34, -144], [-80, -166], [-92, -126], [-138, -122], [-120, -86], [-144, -52], [-110, -40], [-102, 4], [-92, -30], [-74, -64], [-56, -46], [-36, -76], [-8, -54], [18, -80], [42, -56], [70, -78], [86, -48], [94, -16]].map(([x, y]) => [x + o * (y < -60 ? 1.4 : 1), y]), C.hairC); },
  chest: (top, bw) => { ctx.beginPath(); ctx.moveTo(-50, top); ctx.quadraticCurveTo(0, top + 40, 50, top); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke();
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 16, top + 24); ctx.lineTo(sd * 20, top + 70); ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.arc(sd * 20, top + 74, 5, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); }
    ctx.beginPath(); ctx.roundRect(-50 * bw, top + 100, 100 * bw, 44, 12); ctx.stroke(); } };
const P2_CHICA = { skin: '#f8dcc8', top: '#e05a7a', sleeve: '#e05a7a', pants: '#2f3a5a', shoes: '#ffcf4a', hairC: '#4a2c22', seed: 3.3,
  hairBack: (r, C) => p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-HW * 1.15 + r * 10, -20); ctx.quadraticCurveTo(-HW * 1.3, -HH * 1.2, 0, -HH * 1.18); ctx.quadraticCurveTo(HW * 1.3, -HH * 1.2, HW * 1.15 + r * 10, -20); ctx.lineTo(HW * 1.1 + r * 10, HH * 0.7); ctx.quadraticCurveTo(HW * 0.8, HH * 0.82, HW * 0.6, HH * 0.6); ctx.lineTo(-HW * 0.6, HH * 0.6); ctx.quadraticCurveTo(-HW * 0.8, HH * 0.82, -HW * 1.1 + r * 10, HH * 0.7); ctx.closePath(); }, C.hairC, p2Dark(C.hairC, 0.6), 0, 14),
  hairFront: (r, C) => { const o = r * 16; p2DrawHair([[124, 40], [128, -60], [90, -138], [0, -158], [-90, -138], [-128, -60], [-124, 40], [-100, 40], [-98, -40], [-70, -50], [-50, -36], [-24, -54], [0, -40], [26, -56], [52, -38], [76, -52], [98, -40], [100, 40]].map(([x, y]) => [x + o, y]), C.hairC); },
  chest: (top, bw) => { ctx.beginPath(); ctx.moveTo(-36, top - 2); ctx.quadraticCurveTo(0, top + 30, 36, top - 2); ctx.lineWidth = 4; ctx.strokeStyle = P2.ink; ctx.stroke(); } };

// ================= v3: cuerpo stickman con esqueleto =================
function p2Bone(a, b, w, col) { p2Limb([a, b], w, col); }
function p2(x, y, s, C, st, t) {
  const r = st.turn ?? 0, sd = C.seed ?? 0, dir = Math.sign(r) || 1;
  const talk = st.talk ? 1 : 0, beat = Math.abs(Math.sin(t * 3.1 + sd));
  const breath = Math.sin(t * 2.0 + sd) * 2.2, sway = Math.sin(t * 0.9 + sd) * 0.025 + talk * Math.sin(t * 2.3) * 0.02;
  const bend = (st.bend ?? 0) + sway, knee = (st.knee ?? 0.08) + talk * beat * 0.04;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 4, 80, 14, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(30,15,30,0.22)'; ctx.fill();
  const TH = 84, SH = 80, LEG = (TH + SH) * (1 - knee * 0.25), TL = 140;
  const hip = [Math.sin(t * 0.9 + sd) * 3, -LEG + breath * 0.3];
  // piernas con rodilla
  const legs = [-1, 1].map((k) => { const foot = [k * 26 + r * 6, -6]; const mid = [(hip[0] + k * 14 + foot[0]) / 2 + dir * knee * 60, (hip[1] + foot[1]) / 2];
    return [[hip[0] + k * 14, hip[1]], mid, foot, k]; });
  // torso (marco local)
  const nx = hip[0] + Math.sin(bend) * TL, ny = hip[1] - Math.cos(bend) * TL - breath;
  const toW = (lx, ly) => [hip[0] + Math.cos(bend) * lx - Math.sin(bend) * (ly), hip[1] + Math.sin(bend) * lx + Math.cos(bend) * (ly)];
  const torsoF = (f) => { ctx.save(); ctx.translate(hip[0], hip[1]); ctx.rotate(bend); ctx.translate(0, -TL - breath); f(); ctx.restore(); };
  if (C.cape) torsoF(() => C.cape(r));
  for (const [h, m, ft, k] of legs) { p2Limb([h, m, ft], 22, C.pants);
    ctx.save(); ctx.translate(ft[0] + dir * 8, ft[1] - 2); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, 0, 26, 13, 0, Math.PI, 0); ctx.lineTo(26, 4); ctx.quadraticCurveTo(0, 10, -26, 4); ctx.closePath(); }, C.shoes, p2Dark(C.shoes, 0.75), 0, 6, 4); ctx.restore(); }
  // brazos: ángulos + vida (deriva, gesto al hablar)
  const arm = (ang, side, back) => { const g = talk && side === dir ? beat : 0; let [a1, a2] = ang || [0.15, 0.1];
    a1 += Math.sin(t * 1.7 + sd + side) * 0.05 + g * 0.35; a2 += Math.sin(t * 1.3 + sd * 2 + side) * 0.08 + g * 0.7;
    const sh = toW(side * 22, -TL + 22 - breath), L1 = 66, L2 = 62, A = side * a1 + bend, B = side * (a1 + a2) + bend;
    const el = [sh[0] + Math.sin(A) * L1, sh[1] + Math.cos(A) * L1], hd = [el[0] + Math.sin(B) * L2, el[1] + Math.cos(B) * L2];
    p2Limb([sh, el, hd], 19, C.sleeve || C.top);
    ctx.beginPath(); ctx.arc(hd[0], hd[1], 13, 0, Math.PI * 2); ctx.fillStyle = C.skin; ctx.fill(); ctx.lineWidth = 4.5; ctx.strokeStyle = P2.ink; ctx.stroke(); const M = ctx.getTransform(); P2_HANDS[side] = [M.a * hd[0] + M.c * hd[1] + M.e, M.b * hd[0] + M.d * hd[1] + M.f, Math.hypot(M.a, M.b)]; };
  const backSide = -dir; arm(backSide < 0 ? st.la : st.ra, backSide, 1);
  torsoF(() => { p2Shaded(() => { ctx.beginPath(); ctx.roundRect(-28, 0, 56, TL + 6, [24, 24, 18, 18]); }, C.top, p2Dark(C.top, 0.8), 8, 0); if (C.chest) C.chest(r); });
  arm(dir > 0 ? st.ra : st.la, dir, 0);
  // cuello + cabeza (cabeceo al hablar)
  const nk = toW(0, -TL - breath), hc = [nk[0] + r * 6, nk[1] - 22 - HH * 0.82];
  p2Limb([nk, [nk[0], nk[1] - 22]], 16, p2Dark(C.skin, 0.9));
  if (C.collar) torsoF(() => C.collar(r));
  ctx.translate(hc[0], hc[1]); ctx.scale(0.9, 0.9);
  ctx.rotate(bend * 0.6 + (st.tilt ?? 0) + Math.sin(t * 1.3 + sd) * 0.02 + talk * Math.sin(t * 6.2) * 0.035);
  ctx.translate(0, talk * beat * -3);
  p2Head(C, st, t); ctx.restore(); }
// accesorios en el marco del torso (y=0 hombros, y=TL cadera)
Object.assign(P2_STRANGE, {
  cape: (r) => p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-30, 8); ctx.quadraticCurveTo(-60, 120, -80 + r * 14, 250); ctx.lineTo(-40, 238); ctx.lineTo(0, 248); ctx.lineTo(40, 238); ctx.lineTo(80 + r * 14, 250); ctx.quadraticCurveTo(60, 120, 30, 8); ctx.closePath(); }, '#d23a32', '#a32820', -12, 0),
  collar: (r) => { for (const sd of [-1, 1]) p2Shaded(() => { ctx.beginPath(); ctx.moveTo(sd * 10, 10); ctx.lineTo(sd * 70, -66); ctx.quadraticCurveTo(sd * 56, -8, sd * 34, 16); ctx.closePath(); }, '#d23a32', '#a32820', sd * 6, 5, 4); },
  chest: (r) => { ctx.strokeStyle = P2.ink; ctx.lineWidth = 3.5; ctx.fillStyle = '#7a4a2a'; ctx.fillRect(-28, 98, 56, 16); ctx.strokeRect(-28, 98, 56, 16);
    ctx.beginPath(); ctx.moveTo(-12, 4); ctx.lineTo(0, 44); ctx.lineTo(12, 4); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 54, 13, 0, Math.PI * 2); ctx.fillStyle = '#e0b040'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 54, 6, 0, Math.PI * 2); ctx.fillStyle = '#3fd27a'; ctx.fill(); ctx.stroke(); } });
Object.assign(P2_MAESTRA, { chest: (r) => { ctx.beginPath(); ctx.moveTo(-26, 10); ctx.lineTo(26, 120); ctx.lineWidth = 12; ctx.strokeStyle = '#c9772a'; ctx.stroke(); } });
Object.assign(P2_CHICO, { chest: (r) => { ctx.strokeStyle = P2.ink; ctx.lineWidth = 3.5; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 8, 12); ctx.lineTo(sd * 10, 50); ctx.stroke(); } ctx.beginPath(); ctx.roundRect(-22, 80, 44, 30, 8); ctx.stroke(); } });
Object.assign(P2_CHICA, { chest: (r) => {} });
