// ===================== Strange — escenas, primera mitad (0–293 s) =====================
const nw = (w) => w.replace(/[^\wáéíóúñü]/gi, '').toLowerCase();
const wt = (w, after = 0) => { for (const x of WORDS) if (x.s >= after && nw(x.w) === w.toLowerCase()) return x.s; return after; };
const T = {}; // anchor times
T.eres = wt('eres', 19); T.como = wt('cómo', 28); T.seis = wt('dos', 35); T.ganas = wt('ganas', 45); T.tienes = wt('tienes', 50); T.regla = wt('regla', 58);
T.rios = wt('doctora', 68); T.un = wt('un', 73); T.ries = wt('ríes', 76); T.esa = wt('esa', 80); T.luces = wt('luces', 90); T.giras = wt('giras', 97);
T.rompe = wt('rompe', 103); T.una = wt('una', 106); T.dos = wt('dos', 106); T.tres = wt('tres', 107); T.ultimo = wt('último', 109); T.desp = wt('despiertas', 118);
T.envueltas = wt('envueltas', 124); T.tornillos = wt('tornillos', 124); T.policia = wt('policía', 133); T.pero = wt('pero', 145); T.meses = wt('meses', 150);
T.vendes = wt('vendes', 155); T.llamas = wt('llamas', 163); T.riosV = wt('doctora', 167); T.gritas = wt('gritas', 168); T.solo = wt('solo', 174); T.hasta = wt('hasta', 181);
T.levanta = wt('levanta', 192); T.quien = wt('quién', 197); T.nadie = wt('nadie', 199); T.nepalM = wt('nepal', 202); T.gastas = wt('gastas', 205); T.nepal = wt('nepal', 208);
T.roban = wt('roban', 212); T.puerta = wt('puerta', 216); T.adentro = wt('adentro', 221); T.pides = wt('pides', 227); T.tus = wt('tus', 230); T.empuja = wt('empuja', 232);
T.repente = wt('repente', 234); T.vuelves = wt('vuelves', 257); T.eso = wt('eso', 261); T.ahora = wt('ahora', 269); T.quedas = wt('quedas', 278); T.demas = wt('demás', 283);

const ghostAt = (x, p, t, flip = 1) => ghostStrange(x, FL, 1.0, p, t, flip);

const S = [
  // ---- cold open: the ghost and the scalpel ----
  [0.0, (t) => bgOR(t), [1.45, 1020, 560], [1.6, 1060, 580], (t) => {
    tray(1180, 690, 1, t > 2.2 && t < 3.6 ? 1 - Math.abs(t - 2.9) / 0.7 : 0);
    const reach = Math.min(1, t / 2.4), sw = t > 2.2 ? Math.sin((t - 2.2) * 5) * 0.12 : 0;
    ghostStrange(830 + reach * 120, FL, 1.0, { la: [0.15, 0.1], ra: [1.0 + reach * 0.45 + sw, -0.3 + reach * 0.1], mood: t > 2.7 ? 'shock' : 'determined', look: [1, 0.4] }, t);
    smokeHand(1180, 670, t, t > 2.4 && t < 3.9 ? 1 : 0); }],
  [3.9, (t) => bgOR(t), [1.2, 1000, 560], [1.3, 1030, 570], (t) => {
    tray(1180, 690, 1, Math.max(0, Math.sin((t - 4.0) * 4)) * (t < 6.4 ? 1 : 0));
    const sw = t < 6.0 ? Math.sin((t - 3.9) * 7) * 0.25 : 0;
    ghostStrange(940, FL, 1.0, { la: t > 5.4 && t < 6.4 ? [0.6, -1.2] : [0.15, 0.1], ra: t > 6.4 ? [1.2, -1.3] : [1.4 + sw, -0.2], mood: t > 5.4 ? 'shock' : 'angry', look: t > 6.4 ? [0.3, -0.3] : [1, 0.3] }, t);
    smokeHand(1080, 660, t, t > 4.0 && t < 6.2 ? 0.7 : 0); smokeHand(1010, 590, t, t > 6.4 ? 1 : 0);
    if (t > 5.4 && t < 6.5) tag('NADA', 760, 330, popK(t, 5.42), '#4f8fe0', 52);
    if (t > 7.2) tag('COMO HUMO', 760, 330, popK(t, 7.3), '#7fc4f2', 46); }],
  [9.6, (t) => bgOR(t), [1.0, 1180, 540], [1.1, 1260, 560], (t) => {
    cuChar(1440, FL, 1.0, { la: [1.2, -1.2], ra: [1.1 + Math.sin(t * 4) * 0.15, -1.3], mood: t > 15.0 ? 'shock' : 'determined', look: [-0.6, 0.8] }, C_RIOS, t);
    patientTable(t); ivPole(1060, t); monitor(1790, FL - 560, t);
    cuChar(1880, FL, 0.95, { la: [0.15, 0.1], ra: [1.6, -0.6], mood: t > 15.0 ? 'shock' : 'deadpan', look: [-1, -0.2] }, C_NUR, t);
    ghostStrange(760, FL, 1.0, { la: [0.2, 0.1], ra: [0.2, 0.1], mood: t > 11.2 ? 'shock' : 'deadpan', look: [1, 0.7], tilt: 0.15 }, t);
    fgCart(330, t);
    if (t > 11.3 && t < 13.8) tag('UN HOMBRE EN LA CAMILLA', 1450, 175, popK(t, 11.35), '#4fae9c', 44);
    if (t > 15.0) { tag('¡SE ACELERA!', 1450, 175, popK(t, 15.05), '#ef5b4c', 50); shake(t, 15.0, 2.2, 6); } }],
  // "...tiene tu cara. Eres tú."
  [18.0, (t) => bgOR(t), [2.2, 1250, 620], [2.6, 1240, 630], (t) => {
    cuChar(1440, FL, 1.0, { la: [1.2, -1.2], ra: [1.1, -1.3], mood: 'determined', look: [-0.6, 0.8] }, C_RIOS, t); patientTable(t); ivPole(1060, t);
    ghostStrange(1050, FL, 1.0, { la: [0.2, 0.1], ra: [0.9, -1.6], mood: 'shock', look: [1, 0.7], tilt: 0.25 }, t);
    if (t > T.eres) { bigText('ERES TÚ', 1240, 440, popK(t, T.eres), '#ffffff', 64); flash(t, T.eres); } }],
  // "Estás de pie junto a tu propio cuerpo... nadie puede verte."
  [21.2, (t) => bgOR(t), [1.0, 1160, 540], [1.08, 1120, 540], (t) => {
    cuChar(1440, FL, 1.0, { la: [1.2, -1.2], ra: [1.1 + Math.sin(t * 4) * 0.15, -1.3], mood: 'determined', look: [-0.6, 0.8] }, C_RIOS, t);
    patientTable(t); ivPole(1060, t); monitor(1790, FL - 560, t); cuChar(1880, FL, 0.95, { la: [0.15, 0.1], ra: [1.6, -0.6], mood: 'deadpan', look: [-1, -0.2] }, C_NUR, t);
    ghostStrange(1150, FL, 1.0, { la: [1.4, 0.0], ra: [0.2, 0.1], mood: 'shock', look: [1, 0] }, t); fgCart(330, t);
    if (t > 23.2 && t < 26.4) tag('15 AÑOS OPERANDO AQUÍ', 960, 175, popK(t, 23.3), '#4fae9c', 44);
    if (t > 26.5) tag('NADIE PUEDE VERTE', 960, 175, popK(t, 26.6), '#7fc4f2', 48); }],
  // "¿Cómo llegaste aquí?" — rewind
  [T.como - 0.1, (t) => bgOR(t), [1.0, 960, 540], [1.25, 960, 540], (t) => {
    ghostStrange(960, FL, 1.1, { la: [2.6, -1.9], ra: [2.6, -1.9], mood: 'shock', look: [0, -0.5] }, t);
    pClock(960, 300, popK(t, T.como + 1.2), -t * 3, -t * 36);
    if (t < T.como + 3.2) bigText('¿CÓMO LLEGASTE AQUÍ?', 960, 150, popK(t, T.como), '#ffffff', 64); else tag('ALGUIEN TE LO QUITÓ', 960, 150, popK(t, T.como + 3.3), '#ef5b4c', 54);
    if (t > T.seis - 0.5) fadeBlack(t, T.seis - 0.5, 0.45); }],
  // "Seis meses antes, eres el mejor neurocirujano del país. Y lo sabes."
  [T.seis, (t) => bgOR(t), [1.05, 1180, 540], [1.15, 1200, 550], (t) => {
    fadeBlack(t, T.seis, 0.4, 1);
    cuChar(1700, FL, 1.0, { la: [0.6, -1.0], ra: [0.6, -1.0], mood: 'happy', look: [-1, 0.2] }, C_RIOS, t); patientTable(t); ivPole(1060, t);
    str(1120, FL, 1.0, { la: [1.2, -1.2], ra: [1.1 + Math.sin(t * 5) * 0.1, -1.3], mood: t > 39.2 ? 'smile' : 'determined', look: [1, 0.6], brow: 1 }, C_STR, t);
    tag('2 AÑOS ANTES', 960, 150, popK(t, T.seis + 0.1), '#2f3a4c', 48); if (t > 37.6) tag('EL MEJOR NEUROCIRUJANO DEL PAÍS', 960, 250, popK(t, 37.7), '#4fae9c', 42);
    if (t > 39.4) { kdText('★', 1050, 560 + Math.sin(t * 4) * 6, 60, '#ffd23f'); kdText('★', 1200, 540 + Math.cos(t * 4) * 6, 46, '#ffd23f'); } }],
  // "Operas cerebros... nervio más fino que un cabello"
  [40.9, (t) => bgOR(t), [1.8, 1180, 560], [2.0, 1200, 580], (t) => {
    patientTable(t); str(1120, FL, 1.0, { la: [1.2, -1.2], ra: [1.15, -1.35], mood: 'determined', look: [1, 0.6] }, C_STR, t);
    cuChar(1700, FL, 1.0, { la: [0.75, -2.3], ra: [0.65, -2.45], mood: 'shock', look: [-1, 0.3] }, C_COL, t);
    if (t > 41.5 && t < 44.6) tag('NADIE SE ATREVE', 1180, 380, popK(t, 41.6), '#ef5b4c', 30);
    if (t > 44.6) { dream(1360, 400, 260, 160, popK(t, 44.7), () => { kdLine([[-110, 0], [-12, 0]], 8, '#ffd23f'); kdLine([[12, 0], [110, 0]], 8, '#ffd23f'); kdCirc(0, 0, 8 + Math.max(0, Math.sin(t * 3)) * 6, '#ffffff'); kdText('+', 0, -40, 40, '#4fbf6a'); }); tag('MÁS FINO QUE UN CABELLO', 1180, 330, popK(t, 45.2), '#4fae9c', 26); } }],
  // "Ganas en una operación lo que una enfermera gana en un año."
  [T.ganas, (t) => bgOR(t), [1.0, 960, 540], [1.08, 960, 550], (t) => {
    str(620, FL, 1.0, { la: [0.75, -2.3], ra: [0.65, -2.45], mood: 'smile', look: [1, 0] }, C_STR, t); cuChar(1320, FL, 1.0, { la: [0.15, 0.1], ra: [0.15, 0.1], mood: 'tired', look: [-1, 0] }, C_NUR, t);
    money(780, 520, popK(t, T.ganas + 0.3)); kdText('1 OPERACIÓN', 620, 360, 34, '#2f3a4c', { stroke: '#fff', sw: 8 });
    if (t > T.ganas + 1.8) { money(1320, 560, popK(t, T.ganas + 1.9) * 0.55); kdText('1 AÑO', 1320, 400, 34, '#2f3a4c', { stroke: '#fff', sw: 8 }); } }],
  // "Tienes un departamento con vista al río, un auto... colección de relojes"
  [T.tienes, (t) => bgApt(t, 1), [1.0, 960, 540], [1.1, 1100, 560], (t) => {
    str(900, FL, 1.0, { la: [0.15, 0.1], ra: [1.8, -0.4], mood: 'smile', look: [1, -0.2], hold: { r: () => { kdCirc(0, 0, 12, '#ffd23f'); } } }, C_SUIT, t);
    if (t > T.tienes + 4.3) { car(1520, 760, 0.35, '#d8342e', t); tag('AUTO DE LUJO', 1520, 560, popK(t, T.tienes + 4.4), '#ef5b4c', 30); }
    if (t > T.tienes + 6.4) tag('NADIE LOS TOCA', 1390, 520, popK(t, T.tienes + 6.6), '#c99a3a', 34); }],
  // "Y tienes una regla... los casos imposibles salen en las revistas."
  [T.regla, (t) => bgApt(t, 0), [1.0, 960, 540], [1.06, 960, 540], (t) => {
    str(700, FL, 1.0, { la: [0.75, -2.3], ra: [0.65, -2.45], mood: 'smile', look: [1, -0.1] }, C_SUIT, t);
    tag('TU REGLA: SOLO CASOS IMPOSIBLES', 960, 170, popK(t, T.regla + 0.3), '#2f3a4c', 44);
    if (t > T.regla + 5.6) for (let i = 0; i < 3; i++) { const k = popK(t, T.regla + 5.6 + i * 0.4); if (k <= 0) continue; ctx.save(); ctx.translate(1120 + i * 220, 520 + (i % 2) * 40); ctx.rotate(-0.1 + i * 0.1); ctx.scale(k, k); cuBox(-90, -130, 180, 260, 10, ['#ef5b4c', '#4f8fe0', '#ffd23f'][i]); kdText('REVISTA', 0, -90, 26, '#fff', { stroke: CU.ink, sw: 5 }); cuBall(0, 10, 50, '#fbfaf6'); ctx.save(); ctx.translate(0, 10); ctx.scale(0.75, 0.75); cuHairFront(C_STR, 0); ctx.restore(); kdText('¡GENIO!', 0, 100, 24, '#fff', { stroke: CU.ink, sw: 5 }); ctx.restore(); } }],
  // Ríos in the hallway
  [T.rios, (t) => bgHall(t), [1.0, 960, 540], [1.08, 960, 560], (t) => {
    const ries = t > T.ries; str(760, FL, 1.0, ries ? { la: [0.75, -2.3], ra: [1.4, -0.2], mood: 'happy', look: [1, 0], talk: talkW(t, T.ries, T.ries + 3) } : { la: [0.75, -2.3], ra: [0.65, -2.45], mood: 'deadpan', look: [1, 0] }, C_SUIT, t);
    str(1200, FL, 1.0, { la: [0.15, 0.1], ra: t > T.un ? [1.3, -0.4] : [0.15, 0.1], mood: ries ? 'deadpan' : 'determined', look: [-1, 0], talk: talkW(t, T.un, T.un + 3.6) }, C_RIOS2, t, -1);
    if (t < T.un) tag('DOCTORA RÍOS', 1200, 300, popK(t, T.rios + 0.3), '#4fbf6a', 40);
    if (t > T.un && t < T.ries) speech(1250, 330, 620, 'Un día vas a necesitar a alguien…', popK(t, T.un), 32);
    if (t > T.ries) { speech(700, 330, 420, '¿Me traes un café?', popK(t, T.ries + 1.3), 32); kdText('JA JA', 900, 520 + Math.sin(t * 9) * 5, 40, '#ef8a5a', { stroke: '#fff', sw: 7 }); } }],
  // night drive in the rain
  [T.esa, (t) => bgRoad(t), [1.0, 960, 540], [1.15, 1100, 580], (t) => {
    const bob = Math.sin(t * 9) * 3; car(900 + (t - T.esa) * 12, 840 + bob, 1.0, '#d8342e', t, { lights: 1, phone: t > 85.5 });
    if (t > 85.5) tag('MIRANDO EL TELÉFONO', 960, 200, popK(t, 85.6), '#4f8fe0', 44); else tag('CARRETERA DE LA MONTAÑA', 960, 200, popK(t, T.esa + 0.3), '#2f3a4c', 44); }],
  // two lights head-on
  [T.luces - 0.3, (t) => bgRoad(t), [1.1, 1100, 600], [1.25, 1200, 620], (t) => {
    const u = clamp((t - T.luces) / 7); car(900, 840, 1.0, '#d8342e', t, { lights: 1, phone: 1 }); car(2300 - u * 700, 840, 1.0, '#15171d', t, { lights: 1.3, dark: 1, d: -1 });
    if (t > T.luces + 3.0) tag('SIN PLACAS', 1500, 260, popK(t, T.luces + 3.1), '#2f3a4c', 50); if (t > T.luces + 4.5) tag('VA DIRECTO HACIA TI', 1100, 170, popK(t, T.luces + 4.6), '#ef5b4c', 50);
    if (t > T.luces) DEFER.push(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.12 + 0.1 * u; ctx.fillStyle = '#fffbe0'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); }],
  // the swerve
  [T.giras, (t) => bgRoad(t), [1.15, 1150, 600], [1.25, 1200, 600], (t) => {
    const u = clamp((t - T.giras) / 4); car(900, 840, 1.0, '#d8342e', t, { lights: 1, rot: -0.12 * Math.sin(u * 6) }); car(1600 - u * 120, 840, 1.0, '#15171d', t, { lights: 1.3, dark: 1, d: -1, rot: 0.12 * Math.sin(u * 6) });
    shake(t, T.giras, 0.6, 10); if (t > T.giras + 2.2) tag('COMO SI SUPIERA ADÓNDE VAS', 1100, 200, popK(t, T.giras + 2.3), '#ef5b4c', 44); }],
  // through the railing and down
  [T.rompe, (t) => bgRoad(t, { broken: 1 }), [1.0, 1200, 560], [1.05, 1220, 580], (t) => {
    const u = t - T.rompe; car(620, 840, 1.0, '#15171d', t, { lights: 1, dark: 1, d: -1 });
    if (u < 1.0) car(1300 + u * 260, 840 + u * u * 40, 1.0, '#d8342e', t, { lights: 1, rot: u * 0.5 }); else if (u < 2.2) car(1560 + (u - 1) * 120, 880 + (u - 1) * (u - 1) * 900, 1.0, '#d8342e', t, { lights: 0.5, rot: 0.5 + (u - 1) * 5 });
    shake(t, T.rompe, 1.0, 14);
    for (const [w, tt, x] of [['UNA', T.una, 1000], ['DOS', T.dos, 1260], ['TRES', T.tres, 1520]]) if (t > tt) bigText(w, x, 330, popK(t, tt), '#ffffff', 90);
    if (t > T.ultimo) { ctx.save(); ctx.globalAlpha = 0.9; cuBall(600, 705, 22, '#0a0a12'); ctx.restore(); tag('ALGUIEN ADENTRO… MIRÁNDOTE', 960, 160, popK(t, T.ultimo + 3.0), '#2f3a4c', 44); }
    if (t > T.desp - 1.6) fadeBlack(t, T.desp - 1.6, 1.2); }],
  // hospital: wake up, the hands
  [T.desp, (t) => bgHospRoom(t), [1.0, 960, 540], [1.1, 960, 560], (t) => {
    fadeBlack(t, T.desp, 0.8, 1); pBed(980, FL, 620, '#7fb4e8'); lying(1230, FL - 140, 0.95, { la: [1.6, -0.6], ra: [1.4, -0.5], mood: t > T.desp + 2.5 ? 'shock' : 'tired', look: [0, -1] }, C_GOWN, t);
    tag('3 DÍAS DESPUÉS', 960, 170, popK(t, T.desp + 0.3), '#2f3a4c', 46); }],
  [T.envueltas, (t) => bgHospRoom(t), [1.0, 960, 540], [1.05, 960, 540], (t) => {
    const sh = Math.sin(t * 38) * 5; bandage(700 + sh, 560, 2.0); bandage(1220 - sh, 560 + sh * 0.5, 2.0);
    if (t > T.tornillos - 0.3) for (let i = 0; i < 11; i++) { const k = popK(t, T.tornillos - 0.3 + i * 0.12); if (k > 0) { ctx.save(); ctx.translate(560 + i * 80, 360); ctx.scale(k, k); cuBall(0, 0, 18, '#9aa3b2'); kdLine([[-10, 0], [10, 0]], 4, CU.ink); ctx.restore(); } }
    if (t > T.tornillos) tag('11 TORNILLOS', 960, 200, popK(t, T.tornillos + 0.2), '#2f3a4c', 50);
    if (t > T.tornillos + 2.0) tag('NERVIOS DESTROZADOS', 960, 820, popK(t, T.tornillos + 2.1), '#ef5b4c', 46);
    if (t > T.policia - 3.2) tag('TIEMBLAN SIN PARAR', 960, 920, popK(t, T.policia - 3.1), '#4f8fe0', 40); }],
  // police at the road (day)
  [T.policia, (t) => bgRoad(t, { day: 1, broken: 1 }), [1.0, 960, 540], [1.08, 1000, 550], (t) => {
    str(700, FL - 40, 1.0, { la: [0.15, 0.1], ra: [1.5, 0.05], mood: 'deadpan', look: [1, 0.3] }, C_COP, t); str(1180, FL - 40, 1.0, { la: [0.75, -2.3], ra: [0.65, -2.45], mood: 'tired', look: [-1, 0] }, C_COP, t, -1);
    ctx.save(); ctx.globalAlpha = 0.6; kdLine([[1250, 880], [1560, 800]], 10, '#1a1a1a'); kdLine([[1250, 900], [1560, 820]], 10, '#1a1a1a'); ctx.restore();
    if (t > 137.4) tag('AUTO NEGRO: NI UNA MARCA', 960, 200, popK(t, 137.5), '#2f3a4c', 44); if (t > 141.5) tag('0 TESTIGOS', 960, 300, popK(t, 141.6), '#ef5b4c', 46);
    if (t > 143.4) kdText('?', 1500, 520 + Math.sin(t * 3) * 10, 140, '#ffffff', { stroke: '#2f3a4c', sw: 12 }); }],
  [T.pero, (t) => bgHospRoom(t, 1), [1.3, 1100, 600], [1.45, 1150, 620], (t) => {
    pBed(980, FL, 620, '#7fb4e8'); lying(1230, FL - 140, 0.95, { la: [1.6, -0.6], ra: [1.4, -0.5], mood: 'angry', look: [0, -1] }, C_GOWN, t);
    if (t > T.pero + 2.0) tag('A PROPÓSITO', 1150, 300, popK(t, T.pero + 2.1), '#ef5b4c', 60); }],
  // the worst months: 7 surgeries, selling everything
  [T.meses, (t) => bgHospRoom(t, 1), [1.0, 960, 540], [1.05, 960, 540], (t) => {
    str(960, FL, 1.0, { la: [0.6, -1.0], ra: [0.6, -1.0], mood: 'cry', look: [0, 0.5] }, C_GOWN, t);
    for (let i = 0; i < 7; i++) { const k = popK(t, 152.6 + i * 0.35); if (k <= 0) continue; ctx.save(); ctx.translate(360 + i * 200, 260); ctx.scale(k, k); cuBox(-70, -50, 140, 100, 16, '#ffffff'); kdText('CIRUGÍA ' + (i + 1), 0, -14, 22, '#2f3a4c'); kdText('✕', 0, 26, 40, '#ef5b4c'); ctx.restore(); } }],
  [T.vendes - 3.0, (t) => bgApt(t, 0), [1.0, 960, 540], [1.05, 960, 540], (t) => {
    str(560, FL, 1.0, { la: [0.6, -1.0], ra: [0.6, -1.0], mood: 'tired', look: [1, 0.3] }, C_POOR, t);
    tag('GASTAS TODO EN MÉDICOS', 960, 170, popK(t, T.vendes - 2.9), '#2f3a4c', 44);
    const items = [[T.vendes, 'EL AUTO', 1000], [wt('departamento', T.vendes), 'EL DEPARTAMENTO', 1320], [wt('relojes', T.vendes), 'LOS RELOJES', 1640]];
    for (const [tt, txt, x] of items) if (t > tt) { const k = popK(t, tt); ctx.save(); ctx.translate(x, 520); ctx.scale(k, k); cuBox(-140, -70, 280, 140, 18, '#ffffff'); kdText(txt, 0, -24, 26, '#2f3a4c'); ctx.rotate(-0.15); kdText('VENDIDO', 0, 30, 44, '#ef5b4c', { stroke: '#fff', sw: 6 }); ctx.restore(); } }],
  // calls nobody answers (rented room)
  [T.llamas, (t) => bgRented(t), [1.0, 960, 540], [1.1, 960, 560], (t) => {
    str(960, FL, 1.0, { la: [0.15, 0.1], ra: [0.9, -1.9], mood: 'tired', look: [0.5, 0], hold: { r: () => cuBox(-14, -30, 28, 52, 6, '#2a2f3a') } }, C_POOR, t);
    for (let i = 0; i < 5; i++) { const k = popK(t, T.llamas + 0.4 + i * 0.5); if (k > 0) { ctx.save(); ctx.translate(500 + i * 230, 300 + (i % 2) * 70); ctx.scale(k, k); cuBall(0, 0, 50, '#ffffff'); kdText('☎', 0, 4, 50, '#2f3a4c'); kdText('✕', 34, 34, 36, '#ef5b4c'); ctx.restore(); } }
    if (t > T.llamas + 2.6) tag('NADIE CONTESTA', 960, 150, popK(t, T.llamas + 2.7), '#ef5b4c', 50); }],
  // Ríos visits; you yell; she leaves
  [T.riosV, (t) => bgRented(t), [1.0, 960, 540], [1.06, 960, 540], (t) => {
    const yell = t > T.gritas + 0.6; str(820, FL, 1.0, yell ? { la: [1.1, 1.2], ra: [1.1, 1.2], mood: 'angry', look: [1, 0], talk: talkW(t, T.gritas, T.gritas + 4) } : { la: [0.15, 0.1], ra: [0.15, 0.1], mood: 'tired', look: [1, 0] }, C_POOR, t);
    if (t < wt('va', T.gritas) + 0.2) str(1260, FL, 1.0, { la: [0.15, 0.1], ra: t < T.gritas ? [1.3, -0.4] : [0.15, 0.1], mood: yell ? 'cry' : 'smile', look: [-1, 0] }, C_RIOS2, t, -1);
    if (yell && t < wt('va', T.gritas)) speech(700, 330, 520, '¡No necesito tu lástima!', popK(t, T.gritas + 0.7), 32); }],
  [T.solo - 0.4, (t) => bgRented(t), [1.6, 960, 600], [1.9, 960, 620], (t) => {
    str(960, FL, 1.0, { la: [0.75, -2.0], ra: [0.75, -2.0], mood: 'cry', look: [0, 0.8] }, C_POOR, t);
    if (t > T.solo + 3.0) tag('NI UN BOTÓN', 960, 330, popK(t, T.solo + 3.1), '#ef5b4c', 36); }],
  // waiting room: the man in the wheelchair
  [T.hasta, (t) => bgWaiting(t), [1.0, 960, 540], [1.08, 1000, 560], (t) => {
    str(560, FL, 1.0, { la: [0.15, 0.1], ra: [0.15, 0.1], sit: 1, mood: t > T.levanta ? 'shock' : 'tired', look: [1, 0], talk: talkW(t, T.quien, T.quien + 2) }, C_POOR, t);
    const up = t > T.levanta; if (!up) { ctx.save(); ctx.translate(1240, FL); cuBall(-40, -60, 70, '#3a3f4c'); cuBall(-40, -60, 52, '#9aa3b2'); kdLine([[-80, -200], [-80, -110], [40, -110]], 12, '#3a3f4c'); ctx.restore(); str(1250, FL, 1.0, { la: [0.15, 0.1], ra: [0.15, 0.1], sit: 1, mood: 'smile', look: [-1, 0], talk: talkW(t, 187.6, 197.5) }, C_WHEEL, t, -1); }
    else { ctx.save(); ctx.translate(1450, FL); cuBall(-40, -60, 70, '#3a3f4c'); cuBall(-40, -60, 52, '#9aa3b2'); kdLine([[-80, -200], [-80, -110], [40, -110]], 12, '#3a3f4c'); ctx.restore(); const step = Math.min(2, Math.floor((t - T.levanta) / 0.8)); str(1250 - step * 70, FL, 1.0, { la: [0.6, -0.4], ra: [0.6, -0.4], mood: 'happy', look: [-1, 0], talk: talkW(t, T.nadie, T.nadie + 5) }, C_WHEEL, t, -1); }
    if (t > 189.5 && t < T.levanta) tag('COLUMNA PARTIDA EN DOS', 1250, 300, popK(t, 189.6), '#2f3a4c', 36);
    if (up && t < T.quien) tag('¡CAMINA!', 1180, 300, popK(t, T.levanta + 0.2), '#4fbf6a', 50);
    if (t > T.quien && t < T.nadie) speech(620, 420, 360, '¿Quién te curó?', popK(t, T.quien), 32);
    if (t > T.nadie && t < T.nepalM - 0.3) speech(1150, 330, 560, 'Me enseñaron a curarme.', popK(t, T.nadie), 30);
    if (t > T.nepalM - 0.3) dream(1150, 330, 420, 220, popK(t, T.nepalM - 0.3), () => { ctx.fillStyle = '#9cc4f0'; ctx.fillRect(-220, -120, 440, 240); kdPoly([[-200, 100], [-60, -60], [40, 40], [120, -40], [220, 100]], '#ffffff', { line: CU.ink, w: 5 }); cuBox(-30, 30, 60, 60, 4, '#b8342a'); kdText('NEPAL', 0, -80, 34, '#2f3a4c'); }); }],
  // the ticket / plane
  [T.gastas, (t) => { const g = ctx.createLinearGradient(0, -500, 0, 900); g.addColorStop(0, '#5a9ae0'); g.addColorStop(1, '#ffd8b0'); ctx.fillStyle = g; ctx.fillRect(-900, -500, 3800, 1800); for (let i = 0; i < 6; i++) cuBlob(((i * 400 - t * 120) % 2600) - 300, 300 + (i % 3) * 160, 120, 40, 'rgba(255,255,255,0.85)', { line: false }); }, [1.0, 960, 540], [1.05, 960, 540], (t) => {
    const u = t - T.gastas; ctx.save(); ctx.translate(300 + u * 380, 560 - u * 40); ctx.rotate(-0.06); cuBox(-180, -30, 360, 60, 30, '#ffffff'); kdPoly([[-40, -20], [40, -20], [-20, -140]], '#e8eef6', { line: CU.ink, w: 5 }); kdPoly([[-40, 20], [40, 20], [-20, 120]], '#e8eef6', { line: CU.ink, w: 5 }); kdPoly([[-180, -20], [-150, -20], [-180, -90]], '#ef5b4c', { line: CU.ink, w: 5 }); for (let i = 0; i < 6; i++) kdCirc(-100 + i * 40, -6, 7, '#7fc4f2'); ctx.restore();
    tag('LO ÚLTIMO QUE TE QUEDA', 960, 170, popK(t, T.gastas + 0.2), '#2f3a4c', 44); }],
  // Nepal: lost, robbed, the door opens
  [T.nepal, (t) => bgNepal(t), [1.0, 960, 540], [1.1, 1000, 560], (t) => {
    str(900, FL, 1.0, { la: [0.15, 0.1], ra: [1.5, 0.05], mood: t > T.roban ? 'shock' : 'tired', look: [1, -0.2] }, C_POOR, t);
    bigText('NEPAL', 960, 150, popK(t, T.nepal), '#ffffff', 90);
    if (t > T.roban) { tag('TE ROBAN', 1350, 330, popK(t, T.roban), '#ef5b4c', 44); const u = clamp((t - T.roban) / 1.2); cuBox(1100 + u * 700, 760 - Math.sin(u * 3) * 60, 60, 40, 8, '#6a4a2a'); } }],
  [T.puerta - 3.6, (t) => bgNepal(t, 1), [1.1, 1100, 560], [1.3, 1180, 580], (t) => {
    str(800, FL, 1.0, { la: [0.15, 0.1], ra: [0.15, 0.1], mood: 'tired', look: [1, 0], tilt: 0.15 }, C_POOR, t);
    const op = clamp((t - T.puerta) / 1.2); cuBox(1240, FL - 330, 220, 330, 10, '#5a3a2a'); ctx.save(); ctx.fillStyle = '#ffe9a8'; ctx.fillRect(1260, FL - 310, 180 * op, 310); ctx.restore();
    if (op > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(1350, FL - 160, 10, 1350, FL - 160, 600); g.addColorStop(0, `rgba(255,220,140,${0.6 * op})`); g.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = g; ctx.fillRect(700, 200, 1300, 900); ctx.restore(); }
    if (t > T.puerta) tag('SE ABRE SOLA', 1350, 470, popK(t, T.puerta + 0.4), '#c99a3a', 40); }],
  // the Master
  [T.adentro, (t) => bgMonastery(t), [1.0, 960, 540], [1.06, 980, 550], (t) => {
    str(620, FL, 1.0, { la: [0.15, 0.1], ra: t > T.pides && t < T.tus ? [1.3, -0.4] : [0.15, 0.1], mood: t > T.empuja ? 'shock' : 'tired', look: [1, 0], talk: talkW(t, T.pides, T.pides + 2) }, C_POOR, t);
    maestra(1260, FL, 1.0, { la: [0.15, 0.1], ra: t > T.empuja ? [1.55, 0.0] : [0.15, 0.1], mood: t > T.pides + 1.8 && t < T.tus ? 'happy' : 'smile', look: [-1, 0], talk: talkW(t, T.tus, T.tus + 1.8) }, t, -1);
    if (t < T.pides) tag('LA MAESTRA', 1260, 280, popK(t, T.adentro + 2.4), '#e0a63a', 46);
    if (t > T.pides + 1.8 && t < T.tus) kdText('JA JA', 1380, 520 + Math.sin(t * 9) * 5, 40, '#e0a63a', { stroke: '#fff', sw: 7 });
    if (t > T.tus && t < T.empuja + 0.3) speech(1240, 330, 600, 'Tus manos no son lo que está roto.', popK(t, T.tus), 30);
    if (t > T.empuja + 1.0) flash(t, T.empuja + 1.0); }],
  // astral projection — the trip
  [T.repente, (t) => { bgAstral(t); mirrorCity(t, clamp((t - T.repente - 3) / 2) * 0.8); }, [1.0, 960, 540], [1.25, 960, 540], (t) => {
    const u = t - T.repente; if (u < 4) { str(700, FL, 1.0, { la: [0.15, 0.1], ra: [0.15, 0.1], mood: 'sleep', lean: -Math.min(0.9, u * 0.5) }, C_POOR, t); ghostStrange(900, FL - Math.min(200, u * 60), 1.0, { la: [2.2, 0.9], ra: [2.2, 0.9], mood: 'shock', look: [-1, 0.5] }, t); }
    else { const a = (u - 4) * 0.6; ghostStrange(960 + Math.sin(a) * 300, 760 + Math.cos(a * 1.3) * 120, 0.9, { la: [2.7, 0.2], ra: [2.7, 0.2], mood: 'shock', look: [Math.sin(a), -0.3], tilt: Math.sin(a) * 0.4 }, t); }
    if (u > 1.2 && u < 4) tag('SALES DE TU CUERPO', 960, 170, popK(t, T.repente + 1.3), '#7fc4f2', 48);
    if (t > wt('ciudades', 245) && t < wt('ojos', 250)) tag('CIUDADES QUE SE DOBLAN', 960, 170, popK(t, wt('ciudades', 245)), '#7a5ad0', 44);
    if (t > wt('ojos', 250)) tag('OJOS EN LA OSCURIDAD', 960, 170, popK(t, wt('ojos', 250)), '#ffb347', 44); }],
  // back in the body
  [T.vuelves, (t) => bgMonastery(t), [1.0, 960, 560], [1.08, 960, 580], (t) => {
    flash(t, T.vuelves); lying(760, FL - 40, 0.9, { la: [1.4, -1.0], ra: [1.4, -1.0], mood: 'shock', look: [1, -0.5] }, C_POOR, t);
    maestra(1260, FL, 1.0, { la: [0.75, -2.3], ra: [0.65, -2.45], mood: 'smile', look: [-1, 0.3], talk: talkW(t, T.eso, T.eso + 7) }, t, -1);
    if (t < T.eso) tag('TEMBLANDO', 760, 620, popK(t, T.vuelves + 1.2), '#4f8fe0', 40);
    if (t > T.eso) tag('CUERPO ASTRAL', 960, 170, popK(t, wt('cuerpo', T.eso)), '#7a5ad0', 54);
    if (t > wt('ninguna', T.eso)) tag('NINGUNA HERIDA LO TOCA', 960, 280, popK(t, wt('ninguna', T.eso)), '#4fbf6a', 40); }],
  // recap: one answer, two questions still open
  [T.ahora, (t) => bgMonastery(t), [1.0, 960, 540], [1.0, 960, 540], (t) => {
    const k1 = popK(t, T.ahora + 0.2), k2 = popK(t, wt('camilla', T.ahora)), k3 = popK(t, wt('auto', T.ahora + 4));
    for (const [k, x, fn, lab, col] of [[k1, 420, () => ghostStrange(0, 120, 0.55, { mood: 'shock' }, t), '✓ FUERA DEL CUERPO', '#4fbf6a'], [k2, 960, () => { patientTable(t); }, '? LA CAMILLA', '#ffd23f'], [k3, 1500, () => car(0, 100, 0.6, '#15171d', t, { dark: 1, d: -1 }), '? EL AUTO NEGRO', '#ef5b4c']]) {
      if (k <= 0) continue; ctx.save(); ctx.translate(x, 520); ctx.scale(k, k); cuBox(-230, -230, 460, 400, 24, '#ffffff'); ctx.save(); ctx.beginPath(); ctx.rect(-220, -220, 440, 380); ctx.clip(); if (lab.startsWith('? LA')) { ctx.translate(-1350, -720); ctx.scale(1, 1); } fn(); ctx.restore(); ctx.restore(); tag(lab, x, 820, k, col, 34); } }],
  // training: the worst student
  [T.quedas, (t) => bgMonastery(t), [1.0, 960, 540], [1.06, 960, 550], (t) => {
    str(960, FL, 1.0, { la: [1.4, -0.4], ra: [1.4, -0.4], mood: t > T.demas ? 'angry' : 'tired', look: [0, 0] }, C_TRAIN, t);
    str(400, FL, 1.0, { la: [0.15, 0.1], ra: [1.5, 0.2], mood: 'smile', look: [1, 0] }, C_MONK, t); portal(400 + 280, 520, 130, t, popK(t, T.demas + 0.5));
    str(1520, FL, 1.0, { la: [1.5, 0.2], ra: [0.15, 0.1], mood: 'smile', look: [-1, 0] }, C_MONK, t, -1); portal(1520 - 280, 520, 130, t, popK(t, T.demas + 1.2));
    if (t < T.demas) tag('EL PEOR ALUMNO', 960, 170, popK(t, T.quedas + 2.0), '#ef5b4c', 50);
    if (t > T.demas + 4.0) { const n = Math.min(100, Math.floor((t - T.demas - 4.0) * 30)); tag('INTENTO ' + n, 960, 170, 1, '#2f3a4c', 48); if (Math.sin(t * 6) > 0.6) kdText('·', 1060, 640, 60, '#ffb347'); } }],
];
