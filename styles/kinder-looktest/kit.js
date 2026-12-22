// =====================================================================
//  styles/kinder/kit.js — flat vector cartoon: black round heads with white faces, coloured clothes,
//  stick limbs, cream walls with a teal wainscot, wood floor, soft flat shadows. Motion on 1s.
// =====================================================================
const KD = { ink: '#151515', wall: '#ffd98a', wallL: '#ffe4a6', wain: '#3cc4b4', wainD: '#22aa9b', floor: '#f6b56b', floorD: '#e79a4c',
  sky: '#53b8ff', skyL: '#a8e2ff', white: '#ffffff', orange: '#ff8a1f', yellow: '#ffd23f', red: '#ef5b4c', teal: '#3fb0a8', purple: '#9b7fd1',
  pink: '#f4a7c0', blue: '#4f8fe0', green: '#7ccf6a', wood: '#c98b52', woodD: '#a86d3a', board: '#2f6b52', shadow: 'rgba(60,35,10,0.18)' };
const KFONT = '"Arial Rounded MT Bold", "Nunito", "Fredoka", "Arial Black", "DejaVu Sans", sans-serif';

function kdRR(x, y, w, h, r, fill, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (o.line) { ctx.lineWidth = o.w ?? 4; ctx.strokeStyle = o.line; ctx.stroke(); } ctx.restore();
}
function kdCirc(x, y, r, fill, o = {}) { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, r, o.ry ?? r, o.rot ?? 0, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (o.line) { ctx.lineWidth = o.w ?? 4; ctx.strokeStyle = o.line; ctx.stroke(); } ctx.restore(); }
function kdPoly(P, fill, o = {}) { ctx.save(); ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); if (o.line) { ctx.lineWidth = o.w ?? 4; ctx.lineJoin = 'round'; ctx.strokeStyle = o.line; ctx.stroke(); } ctx.restore(); }
function kdLine(P, w, c) { ctx.save(); ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = c; ctx.stroke(); ctx.restore(); }
function kdText(s, x, y, size, c, o = {}) { ctx.save(); ctx.font = `${o.weight ?? 900} ${size}px ${KFONT}`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle';
  if (o.stroke) { ctx.lineWidth = o.sw ?? size * 0.2; ctx.strokeStyle = o.stroke; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); } ctx.fillStyle = c; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w; }

// ---------------- the character ----------------
// o: shirt, pants, shoes, hair ('spiky'|'curly'|'bun'|'none'), hairC, glasses, logo, mood, talk 0..1, look [x,y],
//    arms: {l:[a1,a2], r:[a1,a2]} (radians from straight down, + = outward/forward), legs: [l, r] swing, lean, sq (squash)
function kdPerson(x, y, s, o = {}) {
  const mood = o.mood ?? 'smile', talk = clamp(o.talk ?? 0), lean = o.lean ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!o.noLegs) kdCirc(0, 4, 62, KD.shadow, { ry: 12 });
  const legs = o.legs ?? [0, 0];
  const LL = o.kid ? 92 : 150;
  if (!o.noLegs) for (const [i, sd] of [[0, -1], [1, 1]]) { const a = legs[i]; const hx = sd * 16, fx = hx + Math.sin(a) * LL, fy = -LL + Math.cos(a) * LL;
    kdLine([[hx, -LL], [fx, fy]], 11, KD.ink); kdRR(fx - 8 + sd * 6 - 14, fy - 12, 40, 18, 9, o.shoes ?? '#3a3a48'); }
  ctx.translate(0, 150 - LL); ctx.rotate(lean); ctx.scale(1 / (o.sq ?? 1), o.sq ?? 1);
  if (!o.noLegs) kdRR(-34, -182, 68, 40, 10, o.pants ?? '#34405a');
  // torso
  kdPoly([[-40, -268], [40, -268], [46, -172], [-46, -172]], o.shirt ?? KD.orange, { line: 'rgba(0,0,0,0.25)', w: 3 });
  if (o.backpack) kdRR(-58, -262, 30, 80, 10, o.backpack);
  if (o.shoulder) { kdPoly([[-40, -268], [40, -268], [42, -238], [-42, -238]], o.shoulder); kdLine([[0, -262], [0, -176]], 3, 'rgba(0,0,0,0.35)'); kdPoly([[-14, -270], [14, -270], [0, -252]], '#ffffff'); if (o.swirl) { ctx.save(); ctx.beginPath(); for (let k = 0; k < 30; k++) { const a = k * 0.45, r = 1 + k * 0.4; const px = -20 + Math.cos(a) * r, py = -214 + Math.sin(a) * r; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 3; ctx.strokeStyle = '#c4420a'; ctx.stroke(); ctx.restore(); } }
  if (o.skirt) kdPoly([[-44, -190], [44, -190], [62, -130], [-62, -130]], o.skirt);
  if (o.apron) kdRR(-30, -244, 60, 80, 8, o.apron);
  if (o.logo) { kdCirc(0, -222, 21, KD.white); kdText('?', 0, -220, 30, o.shirt ?? KD.orange); }
  if (o.collar) kdPoly([[-16, -268], [16, -268], [0, -248]], o.collar);
  // arms
  const arm = (sd, [a1, a2], front) => { const sx = sd * 38, sy = -258; const ex = sx + sd * Math.sin(a1) * 58, ey = sy + Math.cos(a1) * 58;
    const b = a1 + a2, hx = ex + sd * Math.sin(b) * 58, hy = ey + Math.cos(b) * 58;
    kdLine([[sx, sy], [sx + sd * Math.sin(a1) * 26, sy + Math.cos(a1) * 26]], 24, o.shirt ?? KD.orange);
    kdLine([[sx, sy], [ex, ey], [hx, hy]], 10, KD.ink); kdCirc(hx, hy, 11, KD.ink); return [hx, hy]; };
  const A = o.arms ?? { l: [0.15, 0], r: [0.15, 0] };
  const hl = arm(-1, A.l), hr = arm(1, A.r);
  // head
  ctx.save(); ctx.translate(0, -338 + (o.bob ?? 0)); ctx.rotate(o.tilt ?? 0);
  if (o.hair === 'curly') for (let i = 0; i < 11; i++) { const a = Math.PI * (0.95 + i * 0.11); kdCirc(Math.cos(a) * 62, Math.sin(a) * 58 + 4, 26, o.hairC ?? '#6b3b1f'); }
  if (o.hair === 'bun') { kdCirc(0, -70, 26, o.hairC ?? '#4a2a17'); }
  if (o.hair === 'long') { kdRR(-74, -30, 148, 130, 40, o.hairC ?? '#5a3420'); }
  if (o.hair === 'blond') { const P = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * (0.9 + i * 0.075), r = i % 2 ? 108 : 64; P.push([Math.cos(a) * r, Math.sin(a) * r - 4]); } P.push([66, 10], [-66, 10]); kdPoly(P, o.hairC ?? '#ffcf24', { line: '#e39a00', w: 4 }); }
  kdCirc(0, 0, 62, '#fbfaf7', { line: KD.ink, w: 6 }); kdCirc(-34, 18, 10, 'rgba(255,140,150,0.35)'); kdCirc(34, 18, 10, 'rgba(255,140,150,0.35)');
  if (o.hair === 'spiky') { const P = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * (1.02 + i * 0.08), r = i % 2 ? 84 : 58; P.push([Math.cos(a) * r, Math.sin(a) * r - 6]); } P.push([62, -6], [-62, -6]); kdPoly(P, o.hairC ?? '#1d2140', { line: '#30365e', w: 3 }); }
  if (o.hair === 'curly') { kdPoly([[-60, -10], [-40, -52], [0, -64], [40, -52], [60, -10], [30, -40], [-30, -40]], o.hairC ?? '#6b3b1f'); kdLine([[-50, -36], [0, -58], [50, -36]], 8, o.band ?? KD.yellow); }
  if (o.hair === 'blond') { kdPoly([[-58, -14], [-50, -58], [-30, -22], [-18, -66], [0, -26], [16, -68], [28, -24], [48, -60], [58, -14], [40, -40], [-40, -40]], o.hairC ?? '#ffcf24', { line: '#e39a00', w: 3 }); }
  if (o.headband) { kdRR(-64, -46, 128, 22, 8, '#22305e'); kdRR(-30, -50, 60, 30, 6, '#c9d2dc', { line: '#7d8794', w: 3 }); ctx.save(); ctx.beginPath(); for (let k = 0; k < 40; k++) { const a = k * 0.38, r = 1 + k * 0.28; const px = Math.cos(a) * r, py = -35 + Math.sin(a) * r * 0.8; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 2.5; ctx.strokeStyle = '#5d6672'; ctx.stroke(); ctx.restore(); }
  if (o.hair === 'long') kdPoly([[-62, -4], [-50, -44], [0, -62], [50, -44], [62, -4], [30, -36], [-30, -36]], o.hairC ?? '#5a3420');
  if (o.hair === 'cap') { kdPoly([[-62, -10], [-56, -42], [0, -64], [56, -42], [62, -10]], o.hairC ?? KD.red); kdRR(10, -22, 86, 16, 8, o.hairC ?? KD.red); }
  if (o.hair === 'chef') { kdRR(-50, -96, 100, 70, 26, '#ffffff', { line: '#d8d8d8', w: 3 }); kdRR(-56, -40, 112, 22, 8, '#ffffff', { line: '#d8d8d8', w: 3 }); }
  if (o.hair === 'short') kdPoly([[-62, -6], [-54, -46], [0, -64], [54, -46], [62, -6], [36, -34], [-36, -34]], o.hairC ?? '#3b2a1e');
  if (o.hair === 'dark') { const P = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * (1.0 + i * 0.083), r = i % 2 ? 84 : 60; P.push([Math.cos(a) * r, Math.sin(a) * r - 4]); } P.push([62, 6], [-62, 6]); kdPoly(P, o.hairC ?? '#1a1f33'); }
  if (o.hair === 'bun') kdPoly([[-62, -4], [-50, -44], [0, -62], [50, -44], [62, -4], [34, -34], [-34, -34]], o.hairC ?? '#4a2a17');
  // face
  const [lx, ly] = o.look ?? [0, 0]; const W2 = KD.ink;
  const eye = (sd) => { const ex = sd * 22, ey = -4;
    if (mood === 'happy' || mood === 'laugh') { kdLine([[ex - 11, ey + 4], [ex, ey - 7], [ex + 11, ey + 4]], 6, W2); return; }
    const big = mood === 'shock' ? 1.3 : mood === 'excited' ? 1.12 : 1; kdCirc(ex, ey, 12 * big, W2, { ry: 15 * big });
    kdCirc(ex + lx * 4, ey + ly * 4 + 1, mood === 'shock' ? 3.5 : 6, '#ffffff');
    
    if (mood === 'deadpan' || mood === 'tired') ctx.fillStyle = '#fbfaf7', ctx.fillRect(ex - 18, ey - 24, 36, mood === 'deadpan' ? 21 : 18), kdLine([[ex - 14, ey - 3], [ex + 14, ey - 3]], 5, W2);
  };
  eye(-1); eye(1);
  // brows
  const br = { curious: [[-30, -28, -14, -26], [14, -34, 30, -40]], excited: [[-32, -34, -14, -38], [14, -38, 32, -34]], shock: [[-32, -36, -14, -40], [14, -40, 32, -36]], angry: [[-32, -32, -14, -24], [14, -24, 32, -32]] }[mood];
  if (br) for (const [a, b, c, d] of br) kdLine([[a, b], [c, d]], 5, W2);
  if (o.glasses) { for (const sd of [-1, 1]) kdCirc(sd * 22, -4, 19, null, { line: W2, w: 5 }); kdLine([[-3, -6], [3, -6]], 5, W2); }
  // mouth
  if (talk > 0.08 || mood === 'laugh' || mood === 'shock') { const h = mood === 'shock' ? 16 : 6 + talk * 20, wd = mood === 'shock' ? 12 : 16 + talk * 6;
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 30, wd, h, 0, 0, TAU); ctx.fillStyle = '#3a1d1d'; ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 30 + h * 0.35, wd * 0.6, h * 0.45, 0, 0, TAU); ctx.fillStyle = '#ff7c93'; ctx.fill(); ctx.restore(); }
  else if (mood === 'deadpan' || mood === 'tired') kdLine([[-14, 30], [14, 30]], 5, W2);
  else if (mood === 'curious') kdLine([[-12, 32], [4, 28], [14, 30]], 5, W2);
  else kdLine([[-20, 22], [0, 34], [20, 22]], 5, W2);
  if (o.whiskers) for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) kdLine([[sd * 30, 8 + k * 9], [sd * 52, 4 + k * 11]], 3, KD.ink);
  if (o.sweat) { kdPoly([[58, -40], [66, -22], [58, -14], [50, -22]], '#8fd8ff'); }
  ctx.restore();
  ctx.restore();
  return { hl, hr };
}

// ---------------- screen-size overlays (DEFER) ----------------
function kdTag(str) { const f = () => { ctx.save(); ctx.font = `900 30px ${KFONT}`; const w = ctx.measureText(str).width + 70; kdRR(60, 48, w, 56, 28, 'rgba(30,30,40,0.85)'); kdCirc(88, 76, 7, KD.yellow); kdText(str, 60 + w / 2 + 12, 77, 30, KD.white); ctx.restore(); }; DEFER ? DEFER.push(f) : f(); }
// looktest: los subtítulos se dibujan después del grade (mismo texto y estilo)
let LOOK_CAPS = [];
function kdCaption(str) { if (!str) return; LOOK_CAPS.push(() => kdText(str, W / 2, 985, 56, KD.white, { stroke: KD.ink, sw: 12 })); }

const STYLE = {
  name: 'kinder', paper: '#f6e7cf',
  backdrop(c) { fillAll(c); },
  window(P, key, src) { ctx.save(); trace(P, true); ctx.clip(); ctx.drawImage(src, 0, 0); ctx.restore(); },
  blob(P, c) { ctx.save(); trace(P, true); ctx.fillStyle = c; ctx.fill(); ctx.restore(); },
  hero(x, y, r) { kdPerson(x, y + r, r / 200, { hair: 'spiky', glasses: true, logo: true }); },
  heroColor: '#ff8a1f',
  post() { lookPost(); },
  ones: true,
};

// ---------------- side-profile run cycle (facing right; dir = -1 mirrors) ----------------
// p: cycle phase (any real; 1 = one full stride of both legs). o: same look options as kdPerson + effort (0..1)
function kdRunner(x, y, s, p, o = {}) {
  const T2 = TAU * p, bob = Math.abs(Math.sin(T2)) * 14, lean = 0.32;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir ?? 1), s);
  kdCirc(10, 4, 58 - bob * 0.8, KD.shadow, { ry: 11 });
  ctx.translate(0, -bob);
  const hip = [0, -150], leg = (ph, c) => { const th = 0.62 * Math.sin(TAU * ph), kn = 0.15 + 1.25 * Math.max(0, Math.cos(TAU * ph - 0.5));
    const kx = hip[0] + Math.sin(th) * 78, ky = hip[1] + Math.cos(th) * 78, sa = th - kn, fx = kx + Math.sin(sa) * 78, fy = ky + Math.cos(sa) * 78;
    kdLine([hip, [kx, ky], [fx, fy]], 11, c); ctx.save(); ctx.translate(fx, fy); ctx.rotate(sa * 0.5); kdRR(-10, -10, 40, 18, 9, c === KD.ink ? (o.shoes ?? '#3a3a48') : '#2a2a34'); ctx.restore(); };
  const arm = (ph, c, sleeve) => { const sx = 6, sy = -256, a = -0.95 * Math.sin(TAU * ph), ex = sx + Math.sin(a) * 52, ey = sy + Math.cos(a) * 52, b = a + 1.45, hx = ex + Math.sin(b) * 48, hy = ey + Math.cos(b) * 48;
    if (sleeve) kdLine([[sx, sy], [sx + Math.sin(a) * 24, sy + Math.cos(a) * 24]], 24, sleeve); kdLine([[sx, sy], [ex, ey], [hx, hy]], 10, c); kdCirc(hx, hy, 11, c); };
  const far = '#3b3b3b';
  ctx.save(); ctx.translate(...hip); ctx.rotate(lean); ctx.translate(-hip[0], -hip[1]);
  arm(p + 0.5, far, null);
  ctx.restore();
  leg(p + 0.5, far);
  kdRR(-30, -182, 60, 40, 10, o.pants ?? '#34405a');
  leg(p, KD.ink);
  ctx.save(); ctx.translate(...hip); ctx.rotate(lean); ctx.translate(-hip[0], -hip[1]);
  kdPoly([[-36, -268], [36, -268], [40, -172], [-40, -172]], o.shirt ?? KD.orange, { line: 'rgba(0,0,0,0.25)', w: 3 });
  kdProfileHead(14, -334, -lean * 0.4, o);
  ctx.restore();
  ctx.save(); ctx.translate(...hip); ctx.rotate(lean); ctx.translate(-hip[0], -hip[1]); arm(p, KD.ink, o.shirt ?? KD.orange); ctx.restore();
  ctx.restore();
}

// ---------------- props ----------------
function kdWindowCity(x, y, w, h) {
  kdRR(x - 14, y - 14, w + 28, h + 28, 18, '#ffffff', { line: '#e6d3b4', w: 4 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, KD.sky); g.addColorStop(1, KD.skyL); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  kdCirc(x + w * 0.82, y + 70, 42, KD.yellow); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + TT * 0.3; kdLine([[x + w * 0.82 + Math.cos(a) * 54, y + 70 + Math.sin(a) * 54], [x + w * 0.82 + Math.cos(a) * 70, y + 70 + Math.sin(a) * 70]], 6, KD.yellow); }
  const cl = (cx, cy) => { kdCirc(cx, cy, 34, '#fff'); kdCirc(cx + 34, cy + 6, 28, '#fff'); kdCirc(cx - 32, cy + 8, 24, '#fff'); kdRR(cx - 56, cy + 4, 118, 30, 15, '#fff'); };
  cl(x + 140 + (TT * 8) % 80, y + 80);
  const R = RNG('city'); let bx = x - 10;
  while (bx < x + w) { const bw = R.r(60, 110), bh = R.r(110, 260), c = ['#6fa6d6', '#86b7e0', '#5d93c6', '#9cc4e8'][R.i(0, 4 - 1)];
    kdRR(bx, y + h - bh, bw - 8, bh + 10, 6, c); for (let wy = y + h - bh + 18; wy < y + h - 20; wy += 30) for (let wx = bx + 12; wx < bx + bw - 24; wx += 22) kdRR(wx, wy, 11, 15, 2, 'rgba(255,255,255,0.55)'); bx += bw; }
  kdRR(x, y + h - 30, w, 30, 0, '#7cc477');
  ctx.restore();
  kdRR(x - 22, y + h + 10, w + 44, 20, 8, '#ffffff', { line: '#e6d3b4', w: 3 });
}
function kdDesk(x, y, w, o = {}) {
  kdRR(x + 18, y + 26, 14, 250, 6, '#8a8f9c'); kdRR(x + w - 32, y + 26, 14, 250, 6, '#8a8f9c');
  kdRR(x, y, w, 32, 10, o.top ?? '#f2a65a', { line: 'rgba(0,0,0,0.15)', w: 3 }); kdRR(x, y + 26, w, 8, 4, 'rgba(0,0,0,0.12)');
}
function kdMonitor(x, y, on) { kdRR(x - 10, y + 92, 20, 40, 4, '#555b66'); kdRR(x - 44, y + 126, 88, 12, 6, '#555b66');
  kdRR(x - 110, y - 10, 220, 110, 12, '#2e3440'); kdRR(x - 100, y, 200, 90, 8, '#3b6fd1');
  for (let i = 0; i < 5; i++) { const ww = 40 + ((i * 53 + (on ? Math.floor(TT * 12) * 17 : 0)) % 110); kdRR(x - 86, y + 12 + i * 15, ww, 7, 3, 'rgba(255,255,255,0.75)'); } }
function kdPapers(x, y, n) { for (let i = 0; i < n; i++) kdRR(x + (i % 2) * 3, y - i * 7, 90, 10, 3, i % 3 ? '#ffffff' : '#fff6c9', { line: 'rgba(0,0,0,0.15)', w: 2 }); }
function kdPlant(x, y) { kdPoly([[x - 38, y - 70], [x + 38, y - 70], [x + 28, y], [x - 28, y]], KD.red); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.35 + Math.sin(TT * 1.5 + i) * 0.04; kdCirc(x + Math.cos(a) * 60, y - 80 + Math.sin(a) * 70, 26, i % 2 ? '#5bbf5a' : '#79d36f', { ry: 14, rot: a }); } }


function kdProfileHead(x, y, rot, o) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (o.hair === 'spiky') { const P = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.62 + i * 0.105), r = i % 2 ? 90 : 58; P.push([Math.cos(a) * r - 8, Math.sin(a) * r - 4]); } P.push([-10, -10]); kdPoly(P, o.hairC ?? '#1d2140', { line: '#30365e', w: 3 }); }
  if (o.hair === 'curly') for (let i = 0; i < 8; i++) { const a = Math.PI * (0.55 + i * 0.13); kdCirc(Math.cos(a) * 60 - 6, Math.sin(a) * 56, 26, o.hairC ?? '#7a4a2a'); }
  if (o.hair === 'blond') { const P = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * (0.55 + i * 0.11), r = i % 2 ? 104 : 62; P.push([Math.cos(a) * r - 10, Math.sin(a) * r - 6]); } P.push([-10, -10]); kdPoly(P, o.hairC ?? '#ffcf24', { line: '#e39a00', w: 4 }); }
  if (o.hair === 'short' || o.hair === 'cap' || o.hair === 'bun' || o.hair === 'long') { if (o.hair === 'long') kdRR(-70, -20, 70, 110, 30, o.hairC ?? '#5a3420'); if (o.hair === 'bun') kdCirc(-52, -46, 24, o.hairC ?? '#4a2a17'); }
  kdCirc(0, 0, 62, '#fbfaf7', { line: KD.ink, w: 6 });
  if (o.hair === 'blond') kdPoly([[-60, -10], [-40, -58], [0, -66], [30, -56], [56, -30], [40, -38], [24, -22], [10, -40], [-20, -30]], o.hairC ?? '#ffcf24', { line: '#e39a00', w: 3 });
  if (o.hair === 'short' || o.hair === 'long' || o.hair === 'bun') kdPoly([[-62, 0], [-50, -46], [0, -64], [44, -48], [58, -24], [20, -34], [-30, -30]], o.hairC ?? '#3b2a1e');
  if (o.hair === 'cap') { kdPoly([[-62, -8], [-54, -44], [0, -64], [50, -44], [60, -14]], o.hairC ?? KD.red); kdRR(30, -24, 70, 14, 7, o.hairC ?? KD.red); }
  if (o.headband) { kdRR(-62, -44, 118, 20, 8, '#22305e'); kdRR(14, -48, 44, 28, 6, '#c9d2dc', { line: '#7d8794', w: 3 }); kdLine([[-60, -36], [-92, -20 + Math.sin(TT * 12) * 8]], 8, '#22305e'); }
  if (o.whiskers) for (let k = 0; k < 3; k++) kdLine([[22, 12 + k * 8], [40, 10 + k * 10]], 3, KD.ink);
  if (o.hair === 'spiky') kdPoly([[-58, -18], [-40, -52], [0, -64], [36, -54], [20, -40], [-20, -34]], o.hairC ?? '#1d2140');
  kdCirc(30, 20, 10, 'rgba(255,140,150,0.35)');
  const eff = o.effort ?? 0.5;
  kdCirc(32, -6, 10, KD.ink, { ry: 13 }); kdCirc(34, -10, 3, '#ffffff');
  kdLine([[18, -30 + eff * 4], [46, -26 - eff * 4]], 5, KD.ink);
  if (o.glasses) { kdCirc(32, -6, 19, null, { line: KD.ink, w: 5 }); kdLine([[13, -8], [-30, -6]], 4, KD.ink); }
  if (eff > 0.6) { ctx.beginPath(); ctx.ellipse(44, 30, 10, 12, 0, 0, TAU); ctx.fillStyle = '#3a1d1d'; ctx.fill(); }
  else kdLine([[30, 30], [48, 26]], 5, KD.ink);
  if (o.sweat) kdPoly([[-50, -40], [-58, -24], [-50, -16], [-42, -24]], '#8fd8ff');
  ctx.restore();
}

// ---------------- seated ----------------
function kdChair(x, y, s, side, c = KD.blue) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (side) { kdRR(-70, -150, 130, 22, 10, c); kdRR(-80, -330, 22, 200, 10, c); kdLine([[-10, -130], [-10, -40]], 12, '#555b66'); kdLine([[-70, -30], [60, -30]], 10, '#555b66'); kdCirc(-70, -18, 12, '#333'); kdCirc(60, -18, 12, '#333'); }
  else { kdRR(-95, -360, 190, 210, 26, c); kdRR(-90, -165, 180, 30, 12, c, { line: 'rgba(0,0,0,0.2)', w: 3 }); kdLine([[0, -135], [0, -40]], 12, '#555b66'); kdLine([[-70, -30], [70, -30]], 10, '#555b66'); kdCirc(-70, -18, 12, '#333'); kdCirc(70, -18, 12, '#333'); }
  ctx.restore(); }
// side view, facing right, sitting on a chair seat at the origin's height; arms: 'type' | {a1, a2} for the near arm
function kdSitSide(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir ?? 1), s);
  const hip = [0, -150], lean = o.lean ?? 0.08, far = '#3b3b3b';
  const leg = (c, dx) => { kdLine([[hip[0] + dx, hip[1]], [hip[0] + 95 + dx, hip[1] - 4], [hip[0] + 100 + dx, hip[1] + 140]], 11, c); kdRR(hip[0] + 92 + dx, hip[1] + 128, 40, 18, 9, c === KD.ink ? (o.shoes ?? '#3a3a48') : '#2a2a34'); };
  const tw = o.arms === 'type', arm = (c, sl, ph) => { const sx = 6, sy = -256, a = tw ? 0.95 + Math.sin(TT * 30 + ph) * 0.08 : o.arms?.a1 ?? 0.3, ex = sx + Math.sin(a) * 52, ey = sy + Math.cos(a) * 52, b = a + (tw ? 0.9 : o.arms?.a2 ?? 0.3), hx = ex + Math.sin(b) * 50, hy = ey + Math.cos(b) * 50;
    if (sl) kdLine([[sx, sy], [sx + Math.sin(a) * 24, sy + Math.cos(a) * 24]], 24, sl); kdLine([[sx, sy], [ex, ey], [hx, hy]], 10, c); kdCirc(hx, hy, 11, c); };
  ctx.save(); ctx.translate(...hip); ctx.rotate(lean); ctx.translate(-hip[0], -hip[1]); arm(far, null, 1.5); ctx.restore();
  leg(far, -6); kdRR(-34, -176, 120, 38, 14, o.pants ?? '#34405a'); leg(KD.ink, 6);
  ctx.save(); ctx.translate(...hip); ctx.rotate(lean); ctx.translate(-hip[0], -hip[1]);
  kdPoly([[-36, -268], [36, -268], [40, -160], [-40, -160]], o.shirt ?? KD.orange, { line: 'rgba(0,0,0,0.25)', w: 3 });
  kdProfileHead(10, -334 + (o.bob ?? 0), o.tilt ?? 0, o);
  arm(KD.ink, o.shirt ?? KD.orange, 0); ctx.restore();
  ctx.restore();
}
// front view, sitting: thighs come toward the camera (short), knees, shins down
function kdSitFront(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const L = o.kid ? 92 : 150;
  for (const sd of [-1, 1]) { kdLine([[sd * 22, -L], [sd * 34, -L + 22], [sd * 36, -6]], 11, KD.ink); kdRR(sd * 36 - 20, -14, 40, 18, 9, o.shoes ?? '#3a3a48'); }
  kdRR(-50, -L - 20, 100, 52, 18, o.pants ?? '#34405a'); for (const sd of [-1, 1]) kdCirc(sd * 32, -L + 20, 20, o.pants ?? '#34405a');
  ctx.restore();
  kdPerson(x, y - 22 * s, s, { ...o, legs: null, noLegs: true });
}

// ======================= LOOK TEST =======================
// profundidad de campo: el fondo (plate a pantalla completa en el canvas principal) se dibuja desenfocado en estas ventanas
const LOOK_DOF = [[21.6, 24.0, ['plate8.png'], 5], [58.6, 62.7, ['pozo2.png'], 6]];
const _lookBlur = {};
{ const dI = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function (img, ...a) {
    if (a.length === 4 && this.canvas.id === 'c' && typeof ASSETS !== 'undefined') {
      for (const [t0, t1, names, px] of LOOK_DOF) if (TT >= t0 && TT < t1) for (const n of names) if (ASSETS[n] === img) {
        if (!_lookBlur[n]) { const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const g = c.getContext('2d'); g.filter = `blur(${px}px)`; dI.call(g, img, -20, -12, 1960, 1104); _lookBlur[n] = c; }
        return dI.call(this, _lookBlur[n], ...a);
      }
    }
    return dI.call(this, img, ...a);
  };
}
let _lk = null;
function lookPost() {
  const c = ctx.canvas;
  if (!_lk) {
    const mk = (w, h) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return e; };
    _lk = { full: mk(W, H), small: mk(480, 270), glow: mk(480, 270), grain: mk(256, 256) };
    const g = _lk.grain.getContext('2d'), d = g.createImageData(256, 256); let sd = 7;
    for (let k = 0; k < d.data.length; k += 4) { sd = (sd * 16807) % 2147483647; const v = 128 + ((sd / 2147483647) - 0.5) * 120; d.data[k] = d.data[k + 1] = d.data[k + 2] = v; d.data[k + 3] = 255; }
    g.putImageData(d, 0, 0);
  }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  // 1) grade: un poco más de contraste y saturación (el kinder original: saturate 1.25 contrast 1.05)
  const f = _lk.full.getContext('2d'); f.clearRect(0, 0, W, H); f.drawImage(c, 0, 0);
  ctx.filter = 'saturate(1.2) contrast(1.16)'; ctx.drawImage(_lk.full, 0, 0); ctx.filter = 'none';
  // separación cálido (arriba / luces) - frío (abajo / sombras), en soft-light
  ctx.globalCompositeOperation = 'soft-light';
  const sg = ctx.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, 'rgba(255,175,90,0.16)'); sg.addColorStop(0.55, 'rgba(255,200,150,0.0)'); sg.addColorStop(1, 'rgba(50,80,160,0.22)');
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
  // 2) bloom sólo en dorados: copia chica, se quedan los píxeles dorados brillantes, desenfocada, en screen
  const s = _lk.small.getContext('2d', { willReadFrequently: true }); s.clearRect(0, 0, 480, 270); s.drawImage(c, 0, 0, 480, 270);
  const d = s.getImageData(0, 0, 480, 270), p = d.data;
  for (let k = 0; k < p.length; k += 4) { const r = p[k], g = p[k + 1], b = p[k + 2]; const mx = Math.max(r, g, b), sat = (mx - Math.min(r, g, b)) / (mx || 1); const gold = r > 215 && g > 165 && g < r - 10 && sat > 0.55 && b < 120; if (!gold) { p[k] = p[k + 1] = p[k + 2] = 0; } }
  s.putImageData(d, 0, 0);
  const gl = _lk.glow.getContext('2d'); gl.clearRect(0, 0, 480, 270); gl.filter = 'blur(3px)'; gl.drawImage(_lk.small, 0, 0); gl.filter = 'none';
  ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.35; ctx.drawImage(_lk.glow, 0, 0, W, H); ctx.globalAlpha = 1;
  // 3) viñeta suave
  ctx.globalCompositeOperation = 'multiply';
  const vg = ctx.createRadialGradient(W / 2, H * 0.48, H * 0.55, W / 2, H * 0.5, H * 1.05); vg.addColorStop(0, 'rgba(255,255,255,1)'); vg.addColorStop(1, 'rgba(170,140,130,1)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  // 4) grano / papel muy sutil
  ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.05;
  const ox = (Math.floor(TT * 30) * 73) % 256, oy = (Math.floor(TT * 30) * 41) % 256;
  ctx.fillStyle = ctx.createPattern(_lk.grain, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(0, 0, W + 256, H + 256);
  ctx.restore();
  // 5) subtítulos encima, sin grade
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); LOOK_CAPS.forEach((fn) => fn()); LOOK_CAPS = []; ctx.restore();
}
