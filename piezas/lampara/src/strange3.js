// ===================== Strange — escenas, segunda mitad (293–608 s) =====================
T.cima = wt('hasta', 293); T.unica = wt('única', 300); T.pasan = wt('pasan', 303); T.vivir = wt('vivir', 312); T.aire = wt('aire', 316); T.cruzas = wt('cruzas', 322);
T.desde = wt('desde', 329); T.mover = wt('mover', 333); T.escudos = wt('escudos', 335); T.doblar = wt('doblar', 337); T.importa = wt('importa', 340); T.amuleto = wt('amuleto', 343);
T.explica = wt('explica', 350); T.mostrar = wt('mostrarte', 353); T.prohib = wt('prohibido', 359); T.precio = wt('precio', 365); T.todavia = wt('todavía', 369);
T.anio = wt('año', 371); T.llega = wt('llega', 374); T.devor = wt('devorador', 386); T.peleas = wt('peleas', 391); T.clava = wt('clava', 397); T.abres = wt('abres', 401);
T.caes = wt('caes', 406); T.suben = wt('suben', 412); T.detiene = wt('detiene', 413); T.asi = wt('así', 416); T.rindes = wt('rindes', 423); T.solida = wt('sólida', 428);
T.hablas = wt('hablas', 431); T.dices = wt('dices', 438); T.arteria = wt('arteria', 440); T.electr = wt('electricidad', 441); T.uno = wt('uno', 444); T.dos2 = wt('dos', 444);
T.tres2 = wt('tres', 445); T.descarga = wt('descarga', 445); T.vuelves2 = wt('vuelves', 447); T.mira = wt('mira', 452); T.dije = wt('dije', 455); T.vez = wt('vez', 458);
T.cuando = wt('cuando', 466); T.ojo = wt('ojo', 472); T.otros = wt('otros', 476); T.pone = wt('pone', 481); T.miraF = wt('mira', 485); T.abresO = wt('abres', 488);
T.detiene2 = wt('detiene', 489); T.ves = wt('ves', 491); T.millones = wt('millones', 495); T.encuentras = wt('encuentras', 500); T.sigues = wt('sigues', 504);
T.entras = wt('entras', 507); T.giras2 = wt('giras', 512); T.destruye = wt('destruye', 517); T.mil = wt('mil', 520); T.diez = wt('diez', 521); T.atrapado = wt('atrapado', 526);
T.seva = wt('se', 534); T.ganaste = wt('ganaste', 539); T.esanoche = wt('esa', 541); T.loves = wt('ves', 549); T.todos = wt('todos', 551); T.unico = wt('único', 563);
T.alguien = wt('alguien', 571); T.quedas2 = wt('quedas', 574); T.portal = wt('portal', 583); T.llueve = wt('llueve', 588); T.respiras = wt('respiras', 598);
T.enciendes = wt('enciendes', 601); T.porque = wt('porque', 603); T.manejabas = wt('manejabas', 606);

function driverCar(x, y, s, t, o = {}) { // black car seen from the side with you at the wheel
  car(x, y, s, '#15171d', t, { dark: 1, d: -1, lights: o.lights ?? 0 });
  ctx.save(); ctx.translate(x, y); ctx.scale(-s, s); ctx.beginPath(); ctx.moveTo(-90, -122); ctx.lineTo(-52, -178); ctx.lineTo(20, -178); ctx.lineTo(20, -122); ctx.closePath(); ctx.clip();
  ctx.translate(-20, 60); ctx.scale(-0.62, 0.62); cuChar(0, 0, 1, { la: [1.3, -0.6], ra: [1.3, -0.6], mood: o.mood ?? 'determined', look: [-1, 0] }, C_SORC, t); ctx.restore();
  if (o.wheelShake) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.restore(); } }

S.push(
  // snowy peak: left alone
  [T.cima, (t) => bgSnow(t), [1.0, 960, 540], [1.08, 960, 560], (t) => {
    str(820, FL - 30, 1.0, { la: [0.75, -2.3], ra: [0.65, -2.45], mood: t > 297 ? 'shock' : 'tired', look: [1, 0], tilt: Math.sin(t * 9) * 0.03 }, C_TRAIN, t);
    if (t < 298.8) { maestra(1260, FL - 30, 1.0, { la: [0.15, 0.1], ra: [1.5, 0.2], mood: 'smile', look: [-1, 0] }, t, -1); portal(1450, 640, 150, t, popK(t, 297.0)); }
    tag('SIN ABRIGO · SIN COMIDA', 960, 170, popK(t, T.cima + 2.5), '#4f8fe0', 44); }],
  [T.unica, (t) => bgSnow(t), [1.3, 900, 600], [1.4, 900, 600], (t) => {
    str(900, FL - 30, 1.0, { la: [0.75, -2.3], ra: [0.65, -2.45], mood: 'tired', look: [0, 0], tilt: Math.sin(t * 9) * 0.03 }, C_TRAIN, t);
    tag('LA ÚNICA SALIDA: ABRIR TU PORTAL', 900, 300, popK(t, T.unica + 0.2), '#e0a63a', 36); }],
  [T.pasan, (t) => bgSnow(t), [1.0, 960, 540], [1.15, 960, 560], (t) => {
    str(960, FL - 30, 1.0, { la: [1.4, -0.4], ra: [1.4, -0.4], mood: t > T.vivir - 0.5 ? 'determined' : 'cry', look: [0, -0.2], tilt: Math.sin(t * 11) * 0.04 }, C_TRAIN, t);
    pClock(1500, 300, popK(t, T.pasan + 0.2) * 0.8, t * 8, t * 96);
    const th = [['REVISTAS', 560], ['DINERO', 960], ['TU NOMBRE', 1360]]; th.forEach(([w, x], i) => { const t0 = wt('revistas', 309) + i * 0.7; if (t > t0 && t < T.vivir - 0.3) { tag(w, x, 300, popK(t, t0), '#7a7f8c', 34); kdText('✕', x, 300, 80 * popK(t, t0 + 0.3), '#ef5b4c'); } });
    if (t > T.vivir - 0.3) bigText('VIVIR', 960, 300, popK(t, T.vivir - 0.3), '#ffd23f', 110); }],
  [T.aire, (t) => bgSnow(t), [1.0, 960, 540], [1.1, 1000, 560], (t) => {
    str(760, FL - 30, 1.0, { la: [0.15, 0.1], ra: [1.55, 0.0], mood: 'shock', look: [1, 0] }, C_TRAIN, t);
    portal(1250, 620, 220, t, popK(t, T.aire, 0.8)); if (t > T.aire + 1.6) tag('¡LO LOGRASTE!', 1250, 300, popK(t, T.aire + 1.7), '#ff9a2a', 54); }],
  [T.cruzas, (t) => bgMonastery(t), [1.0, 960, 540], [1.06, 960, 550], (t) => {
    portal(560, 560, 200, t, 1 - clamp((t - T.cruzas - 1.0) / 0.5)); lying(1000, FL - 40, 0.9, { la: [2.6, 0.2], ra: [2.6, 0.2], mood: 'shock', look: [0, 1] }, C_TRAIN, t);
    for (const x of [320, 1560, 1760]) str(x, FL, 0.9, { la: [0.15, 0.1], ra: [0.15, 0.1], mood: 'shock', look: [x < 960 ? 1 : -1, 0.4] }, C_MONK, t, x < 960 ? 1 : -1);
    if (t > wt('maestra', 326)) { maestra(1340, FL, 1.0, { la: [0.75, -2.3], ra: [0.65, -2.45], mood: 'happy', look: [-1, 0.4] }, t, -1); } }],
  // a year of learning
  [T.desde, (t) => bgLibrary(t), [1.0, 960, 540], [1.06, 960, 550], (t) => {
    str(820, FL, 1.0, { la: [0.75, -1.0], ra: [0.75, -1.0], mood: 'determined', look: [0.5, 0.6], hold: { r: () => cuBox(-40, -30, 80, 56, 8, '#c99a3a') } }, C_TRAIN, t);
    if (t > T.mover) { const k = popK(t, T.mover); cuBox(1300, 560 + Math.sin(t * 2) * 30, 140, 110, 10, '#8a5a3a'); ctx.save(); ctx.globalAlpha = 0.6 * k; shieldMagic(1370, 615 + Math.sin(t * 2) * 30, 110, t, k, '#7fc4f2'); ctx.restore(); tag('MOVER OBJETOS', 1370, 380, k, '#4f8fe0', 34); }
    if (t > T.escudos) { shieldMagic(560, 560, 150, t, popK(t, T.escudos)); tag('ESCUDOS DE LUZ', 560, 330, popK(t, T.escudos), '#ff9a2a', 34); }
    if (t > T.doblar) shake(t, T.doblar, 1.4, 6);
    if (t > T.importa - 2.0) tag('TUS MANOS TIEMBLAN… YA NO IMPORTA', 960, 170, popK(t, T.importa - 1.9), '#2f3a4c', 40); }],
  // the forbidden amulet
  [T.amuleto - 1.4, (t) => bgLibrary(t), [1.15, 1000, 560], [1.3, 1050, 580], (t) => {
    str(760, FL, 1.0, { la: [0.15, 0.1], ra: [1.4, -0.2], mood: 'shock', look: [1, 0] }, C_TRAIN, t);
    cuBox(1000, 560, 280, 200, 16, '#3a2418'); cuBox(1020, 580, 240, 160, 10, '#5a3420'); amulet(1140, 650, 1.6, t, 1); for (let i = 0; i < 3; i++) { const k = popK(t, wt('candados', 346) + i * 0.25); if (k > 0) { ctx.save(); ctx.translate(1040 + i * 100, 790); ctx.scale(k, k); lock(0, 0, 1.6); ctx.restore(); } }
    tag('UN AMULETO PROHIBIDO', 1000, 230, popK(t, T.amuleto), '#2fbf6a', 46); }],
  [T.explica, (t) => bgLibrary(t), [1.0, 960, 540], [1.05, 960, 540], (t) => {
    maestra(400, FL, 1.0, { la: [0.15, 0.1], ra: [1.3, -0.4], mood: 'smile', look: [1, 0], talk: talkW(t, T.explica, T.precio + 1) }, t); str(1560, FL, 1.0, { la: [0.75, -1.0], ra: [0.75, -1.0], mood: 'shock', look: [-1, -0.2], hold: { r: () => amulet(0, 0, 0.8, t, 0.6) } }, C_TRAIN, t, -1);
    if (t < T.mostrar) { amulet(960, 420, 2.4, t, 1); pClock(960, 420, 0.0001, 0, 0); kdText('⟲', 760, 420, 120, '#2fbf6a', { stroke: '#fff', sw: 8 }); kdText('⟳', 1160, 420, 120, '#2fbf6a', { stroke: '#fff', sw: 8 }); tag('MUEVE EL TIEMPO', 960, 170, popK(t, T.explica + 1.2), '#2fbf6a', 46); }
    else { ctx.save(); ctx.translate(960, 470); ctx.scale(0.55, 0.55); ctx.translate(-960, -540); futures(t, 16, clamp((t - T.mostrar) / 3)); ctx.restore(); tag('TODOS LOS FUTUROS', 960, 150, popK(t, T.mostrar), '#7a5ad0', 46); } }],
  [T.prohib - 0.3, (t) => bgLibrary(t), [1.2, 900, 560], [1.3, 900, 560], (t) => {
    maestra(700, FL, 1.0, { la: [0.75, -2.3], ra: [0.65, -2.45], mood: 'deadpan', look: [1, 0], talk: talkW(t, T.prohib, T.precio + 0.6) }, t); str(1160, FL, 1.0, { la: [0.15, 0.1], ra: [0.15, 0.1], mood: 'deadpan', look: [-1, 0] }, C_TRAIN, t, -1);
    if (t > T.precio - 0.3) tag('TIENE UN PRECIO', 900, 250, popK(t, T.precio - 0.2), '#ef5b4c', 54);
    if (t > T.todavia - 2.2) tag('TODAVÍA NO ENTIENDES', 900, 340, popK(t, T.todavia - 2.1), '#2f3a4c', 38); }],
  // a year later: the attack
  [T.anio - 0.6, (t) => bgMonastery(t, 1), [1.0, 960, 540], [1.06, 960, 550], (t) => {
    sorc(820, FL, 1.0, { la: [0.15, 0.1], ra: [0.15, 0.1], mood: t > T.llega + 1.0 ? 'determined' : 'smile', look: [1, 0] }, t);
    tag('UN AÑO DESPUÉS', 960, 170, popK(t, T.anio - 0.5), '#2f3a4c', 48);
    if (t > T.llega + 1.6) { darkMan(1400, FL, 1.0, { la: [0.15, 0.1], ra: [0.15, 0.1], look: [-1, 0] }, t, -1); tag('LOS OJOS NEGROS', 1400, 300, popK(t, T.llega + 1.7), '#5a2a7a', 40); }
    if (t > T.devor - 4.5) dream(960, 330, 640, 300, popK(t, T.devor - 4.5), () => { ctx.fillStyle = '#0a0410'; ctx.fillRect(-340, -160, 680, 320); devorador(0, 0, 0.35, t); });
    if (t > T.devor) tag('EL DEVORADOR', 960, 560, popK(t, T.devor), '#a83ad0', 54);
    if (t > T.devor + 1.4) tag('QUIERE ENTRAR A LA TIERRA', 960, 660, popK(t, T.devor + 1.5), '#ef5b4c', 36); }],
  [T.peleas, (t) => bgMirror(t), [1.0, 960, 540], [1.1, 960, 560], (t) => {
    ctx.translate(960, 540); ctx.rotate(Math.sin(t * 0.9) * 0.08); ctx.scale(1 + Math.sin(t * 1.3) * 0.03, 1 - Math.sin(t * 1.3) * 0.03); ctx.translate(-960, -540);
    const hit = t > T.clava; sorc(820, FL, 1.0, hit ? { la: [0.75, -1.6], ra: [0.75, -1.6], mood: 'shock', lean: -0.15 } : { la: [1.5, 0.05], ra: [1.6, 0.2], mood: 'determined', look: [1, 0] }, t);
    if (!hit) { shieldMagic(1000, 600, 130, t, 1); darkMan(1300, FL, 1.0, { la: [1.5, 0.05], ra: [1.4, -0.3], look: [-1, 0] }, t, -1); }
    else { darkMan(1000, FL, 1.0, { la: [0.15, 0.1], ra: [1.5, 0.05], look: [-1, 0] }, t, -1); kdPoly([[880, 690], [960, 676], [960, 704]], '#3a1a5a', { line: CU.ink, w: 4 }); flash(t, T.clava); shake(t, T.clava, 0.8, 16); tag('CUCHILLO DE CRISTAL OSCURO', 960, 170, popK(t, T.clava + 0.6), '#5a2a7a', 40); }
    if (t < T.clava) tag('LA DIMENSIÓN ESPEJO', 960, 170, popK(t, T.peleas + 2.6), '#7a5ad0', 44); }],
  [T.abres, (t) => bgMonastery(t, 1), [1.0, 960, 540], [1.1, 1100, 560], (t) => {
    sorc(700, FL, 1.0, { la: [0.75, -1.6], ra: [1.55, 0.0], mood: 'cry', lean: -0.15, look: [1, 0] }, t); portal(1200, 600, 230, t, popK(t, T.abres + 0.2, 0.7));
    if (t > wt('hospital', 403)) dream(1200, 600, 360, 240, popK(t, wt('hospital', 403)), () => { ctx.fillStyle = '#eaf2f4'; ctx.fillRect(-200, -130, 400, 260); cuBox(-60, -40, 120, 40, 8, '#2f6fae'); kdText('+', 0, -20, 40, '#fff'); });
    tag('UN PORTAL DESESPERADO', 960, 170, popK(t, T.abres + 0.3), '#ff9a2a', 44); }],
  // emergency room
  [T.caes, (t) => bgHall(t), [1.0, 960, 540], [1.1, 960, 560], (t) => {
    portal(560, 560, 200, t, 1 - clamp((t - T.caes - 0.4) / 0.5)); lying(900, FL - 40, 0.9, { la: [0.75, -1.6], ra: [0.75, -1.6], mood: 'cry' }, C_SORC, t);
    if (t > wt('corre', 409)) { str(1350, FL, 1.0, { la: [1.5, 0.05], ra: [1.5, 0.05], mood: 'shock', look: [-1, 0.5] }, C_RIOS2, t, -1); tag('LA DOCTORA RÍOS', 1350, 300, popK(t, wt('corre', 409) + 0.4), '#4fbf6a', 40); } }],
  [T.suben, (t) => bgOR(t), [1.0, 1180, 540], [1.15, 1300, 560], (t) => {
    cuChar(1440, FL, 1.0, { la: [1.2, -1.2], ra: [1.1 + Math.sin(t * 6) * 0.2, -1.3], mood: 'shock', look: [-0.6, 0.8] }, C_RIOS, t); patientTable(t); ivPole(1060, t); monitor(1790, FL - 560, t);
    if (t > T.detiene) { tag('TU CORAZÓN SE DETIENE', 1300, 175, popK(t, T.detiene), '#ef5b4c', 46); } }],
  // ...and that's how you got here (the opening, now understood)
  [T.asi, (t) => bgOR(t), [1.0, 1180, 540], [1.1, 1120, 550], (t) => {
    cuChar(1440, FL, 1.0, { la: [1.2, -1.2], ra: [1.1, -1.3], mood: 'shock', look: [-0.6, 0.8] }, C_RIOS, t); patientTable(t); ivPole(1060, t); monitor(1790, FL - 560, t); tray(860, 690, 1, Math.max(0, Math.sin(t * 3)) * 0.6);
    ghostStrange(640, FL, 1.0, { la: [0.15, 0.1], ra: [1.35, -0.3], mood: 'shock', look: [1, 0.4] }, t); fgCart(260, t);
    tag('ASÍ LLEGASTE AQUÍ', 1180, 175, popK(t, T.asi + 0.2), '#7fc4f2', 48); }],
  [T.rindes, (t) => bgOR(t), [1.3, 1100, 580], [1.45, 1150, 600], (t) => {
    cuChar(1440, FL, 1.0, { la: [1.2, -1.2], ra: [1.1, -1.3], mood: 'shock', look: [-0.6, 0.8] }, C_RIOS, t); patientTable(t); ivPole(1060, t);
    const solid = t > T.solida - 0.4; ghostStrange(1000, FL, 1.0, { la: [0.15, 0.1], ra: solid ? [1.2, -0.9] : [1.0, -1.6], mood: 'determined', look: [1, 0.3] }, t);
    if (!solid) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const k = clamp((t - T.rindes - 2) / 3); const g = ctx.createRadialGradient(1090, 640, 4, 1090, 640, 90 * k + 10); g.addColorStop(0, 'rgba(255,170,60,0.9)'); g.addColorStop(1, 'rgba(255,170,60,0)'); ctx.fillStyle = g; ctx.fillRect(980, 520, 220, 240); ctx.restore(); tag('CONCENTRAS TU ENERGÍA', 1100, 330, popK(t, T.rindes + 2.2), '#ff9a2a', 36); }
    else { tag('¡SÓLIDA!', 1100, 330, popK(t, T.solida - 0.3), '#ff9a2a', 44); }
    if (t > T.hablas) speech(1250, 420, 360, 'Ríos… escúchame.', popK(t, T.hablas + 0.3), 28); }],
  [T.dices, (t) => bgOR(t), [1.05, 1220, 560], [1.15, 1260, 570], (t) => {
    cuChar(1440, FL, 1.0, { la: [1.2, -1.2], ra: [1.1 + Math.sin(t * 6) * 0.2, -1.3], mood: 'determined', look: [-0.6, 0.8] }, C_RIOS, t); patientTable(t); ivPole(1060, t); monitor(1790, FL - 560, t);
    ghostStrange(1180, FL, 1.0, { la: [0.15, 0.1], ra: [1.4, -0.4], mood: 'determined', look: [1, 0], talk: talkW(t, T.dices, T.uno) }, t);
    tag('DÓNDE CORTAR', 760, 200, popK(t, T.dices + 0.8), '#4fae9c', 34); if (t > T.arteria - 0.4) tag('QUÉ ARTERIA CERRAR', 760, 290, popK(t, T.arteria - 0.4), '#ef5b4c', 34); if (t > T.electr - 0.6) tag('CUÁNTA ELECTRICIDAD', 760, 380, popK(t, T.electr - 0.6), '#ffd23f', 34); }],
  [T.uno, (t) => bgOR(t), [1.1, 1250, 560], [1.1, 1250, 560], (t) => {
    cuChar(1440, FL, 1.0, { la: [1.5, -0.6], ra: [1.5, -0.6], mood: 'determined', look: [-0.6, 0.8] }, C_RIOS, t); patientTable(t); monitor(1790, FL - 560, t);
    for (const [w, tt, x] of [['UNO', T.uno, 900], ['DOS', T.dos2, 1250], ['TRES', T.tres2, 1600]]) if (t > tt && t < T.descarga) bigText(w, x, 260, popK(t, tt), '#ffffff', 90);
    if (t > T.descarga) { bigText('¡DESCARGA!', 1250, 260, popK(t, T.descarga), '#ffd23f', 110); flash(t, T.descarga); shake(t, T.descarga, 0.7, 18); } }],
  [T.vuelves2, (t) => bgOR(t), [1.6, 1280, 620], [1.8, 1280, 630], (t) => {
    cuChar(1440, FL, 1.0, { la: [0.6, -1.0], ra: [0.6, -1.0], mood: 'shock', look: [-0.6, 0.8] }, C_RIOS, t); patientTable(t);
    ghostStrange(1260 - (t - T.vuelves2) * 60, FL, 1.0, { mood: 'shock' }, t); ctx.save(); ctx.globalAlpha = clamp((t - T.vuelves2) / 0.6); ctx.restore(); flash(t, T.vuelves2);
    tag('¡AIRE!', 1280, 380, popK(t, T.vuelves2 + 0.5), '#4fae9c', 44); }],
  [T.mira, (t) => bgOR(t), [1.0, 1100, 540], [1.08, 1100, 550], (t) => {
    str(900, FL, 1.0, { la: [0.6, -1.0], ra: [0.6, -1.0], sit: 1, mood: t > T.vez ? 'smile' : 'tired', look: [1, 0], talk: talkW(t, wt('gracias', T.vez) - 0.2, wt('gracias', T.vez) + 0.8) }, C_GOWN, t);
    str(1320, FL, 1.0, { la: [0.15, 0.1], ra: [0.15, 0.1], mood: 'cry', look: [-1, 0], talk: talkW(t, T.dije, T.dije + 3) }, C_RIOS, t, -1); monitor(1790, FL - 560, t);
    if (t > T.dije && t < T.vez) speech(1300, 330, 620, 'Te dije que un día ibas a necesitar a alguien.', popK(t, T.dije), 28);
    if (t > wt('gracias', T.vez) - 0.2 && t < wt('portal', T.vez)) speech(860, 380, 300, 'Gracias.', popK(t, wt('gracias', T.vez) - 0.2), 34);
    if (t > wt('portal', T.vez)) { portal(560, 560, 200, t, popK(t, wt('portal', T.vez))); tag('EL DEVORADOR ESTÁ LLEGANDO', 1100, 175, popK(t, wt('devorador', T.vez)), '#a83ad0', 44); } }],
  // the sky breaks
  [T.cuando, (t) => bgCityBreak(t, clamp((t - T.cuando) / 3)), [1.0, 960, 540], [1.1, 960, 520], (t) => {
    sorc(960, FL, 1.0, { la: [1.4, -0.2], ra: [1.4, -0.2], mood: 'shock', look: [0, -1] }, t);
    tag('EL CIELO SE ROMPE', 960, 560, popK(t, T.cuando + 1.0), '#ef5b4c', 44); if (t > T.ojo) tag('UN OJO DEL TAMAÑO DE UNA MONTAÑA', 960, 650, popK(t, T.ojo), '#a83ad0', 36); shake(t, T.cuando + 2.5, 2.5, 5); }],
  [T.otros, (t) => { bgCityBreak(t, 1); if (t < wt('cae', 479)) mirrorCity(t, 0.75 * (1 - clamp((t - wt('cae', 479) + 0.6) / 0.6))); }, [1.0, 960, 560], [1.1, 960, 580], (t) => {
    for (const [x, d] of [[300, 1], [1640, -1]]) lying(x, FL - 40, 0.8, { mood: 'sleep' }, C_MONK, t);
    if (t < wt('cae', 479)) maestraBattle(1250, FL, 1.0, t, -1); else lying(1300, FL - 40, 0.85, { la: [1.5, -0.2], ra: [1.5, -0.2], mood: 'tired', talk: talkW(t, T.miraF, T.miraF + 3) }, C_MAES, t);
    sorc(800, FL, 1.0, { la: [1.5, -0.3], ra: [1.5, -0.3], mood: 'cry', look: [1, 0.6], hold: t > T.pone ? { r: () => amulet(0, 0, 0.7, t, 1) } : undefined }, t, 1, 0);
    if (t > T.pone) tag('TE DA EL AMULETO', 960, 170, popK(t, T.pone + 0.4), '#2fbf6a', 44);
    if (t > T.miraF) speech(1200, 360, 560, 'Mira los futuros. Encuentra el camino.', popK(t, T.miraF), 28); }],
  // time stops; millions of futures
  [T.abresO, (t) => bgCityBreak(t, 1), [1.4, 960, 560], [1.6, 960, 560], (t) => {
    sorc(960, FL, 1.0, { la: [1.1, -1.4], ra: [1.1, -1.4], mood: 'determined', look: [0, 0] }, t, 1, 0); amulet(960, 640, 1.4, t, 1.2);
    if (t > T.detiene2) { DEFER.push(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'hsl(0,0%,50%)'; ctx.globalAlpha = 0.8; ctx.fillRect(0, 0, W, H); ctx.restore(); }); tag('EL TIEMPO SE DETIENE', 960, 300, popK(t, T.detiene2), '#2fbf6a', 44); } }],
  [T.ves, (t) => { ctx.fillStyle = '#0e0616'; ctx.fillRect(-900, -500, 3800, 1800); }, [1.0, 960, 540], [1.0, 960, 540], (t) => {
    const n = t < T.millones ? Math.min(9, 1 + Math.floor((t - T.ves) * 1.5)) : Math.min(64, 9 + Math.floor((t - T.millones) * 14)); futures(t, n, 1);
    if (t > T.millones) bigText('MILLONES DE CAMINOS', 960, 540, popK(t, T.millones), '#ffffff', 80); }],
  [T.encuentras, (t) => { ctx.fillStyle = '#0e0616'; ctx.fillRect(-900, -500, 3800, 1800); }, [1.0, 960, 540], [1.6, 1180, 600], (t) => {
    futures(t, 36, 1, 21); if (t > wt('uno', T.encuentras) + 0.6) tag('UNO SOLO', 1180, 380, popK(t, wt('uno', T.encuentras) + 0.6), '#2fbf6a', 40);
    if (t > T.sigues) tag('PASO POR PASO', 1180, 840, popK(t, T.sigues), '#ffd23f', 36); }],
  // the loop
  [T.entras, (t) => bgVoid(t), [1.0, 960, 540], [1.08, 960, 540], (t) => {
    devorador(1300, 420, 1.1, t); const dead = t > wt('destruye', T.entras) && t < T.giras2;
    if (!dead) sorc(560, FL, 0.8, { la: [1.5, 0.05], ra: [1.1, -1.4], mood: 'determined', look: [1, -0.3] }, t, 1, 0); else flash(t, wt('destruye', T.entras));
    if (t > T.giras2) { amulet(700, 520, 1.6, t, 1.3); kdText('⟲', 700, 520, 220, 'rgba(80,255,140,0.8)'); tag('EL TIEMPO VUELVE ATRÁS', 960, 170, popK(t, T.giras2), '#2fbf6a', 44); } }],
  [T.destruye, (t) => bgVoid(t), [1.0, 960, 540], [1.04, 960, 540], (t) => {
    devorador(1300, 420, 1.1, t); const ph = ((t - T.destruye) * 1.2) % 1; if (ph < 0.65) sorc(560, FL, 0.8, { la: [1.5, 0.05], ra: [1.1, -1.4], mood: 'determined', look: [1, -0.3] }, t, 1, 0); if (Math.abs(ph - 0.65) < 0.05) flash(t, t - 0.01);
    tag('OTRA VEZ', 960, 170, popK(t, T.destruye + 1.2), '#ef5b4c', 48); }],
  [T.mil, (t) => { bgVoid(t); mirrorCity(t * 2, 0.5); }, [1.0, 960, 540], [1.15, 1100, 480], (t) => {
    const shrink = clamp((t - (T.atrapado + 2)) / 4); devorador(1300, 420, 1.1 * (1 - shrink * 0.5), t);
    const ph = ((t - T.mil) * 3) % 1; if (ph < 0.6) sorc(560, FL, 0.8, { la: [1.5, 0.05], ra: [1.1, -1.4], mood: 'determined', look: [1, -0.3] }, t, 1, 0);
    const n = t < T.diez ? Math.floor((t - T.mil) * 900) : Math.min(10000, 1000 + Math.floor((t - T.diez) * 3000)); bigText('× ' + n.toLocaleString('es'), 960, 180, 1, '#ffd23f', 80);
    if (t > T.atrapado) tag('ATRAPADO EN EL MISMO SEGUNDO', 1300, 820, popK(t, T.atrapado), '#a83ad0', 38); }],
  [T.seva, (t) => bgCityBreak(t, 1 - clamp((t - T.seva) / 2.5)), [1.0, 960, 540], [1.06, 960, 540], (t) => {
    sorc(960, FL, 1.0, { la: [0.15, 0.1], ra: [0.15, 0.1], mood: t > T.ganaste ? 'happy' : 'tired', look: [0, -0.6] }, t);
    if (t > T.ganaste) bigText('¡LE GANASTE!', 960, 300, popK(t, T.ganaste), '#ffd23f', 100); else tag('SILENCIO', 960, 200, popK(t, T.seva + 2.6), '#7a7f8c', 40); }],
  // the last look: why that path
  [T.esanoche, (t) => bgMonastery(t, 1), [1.0, 960, 540], [1.12, 960, 560], (t) => {
    sorc(960, FL, 1.0, { la: [1.1, -1.4], ra: [1.1, -1.4], mood: 'deadpan', look: [0, 0.6] }, t, 1, 0); amulet(960, 640, 1.2, t, 1);
    tag('¿POR QUÉ ESE CAMINO?', 960, 170, popK(t, T.esanoche + 3.6), '#7a5ad0', 46); }],
  [T.loves, (t) => { ctx.fillStyle = '#0e0616'; ctx.fillRect(-900, -500, 3800, 1800); }, [1.0, 960, 540], [1.05, 960, 540], (t) => {
    const R2 = rr(4); for (let i = 0; i < 6; i++) { const k = popK(t, T.todos + i * 0.6); if (k <= 0) continue; const x = 360 + (i % 3) * 600, y = 330 + Math.floor(i / 3) * 400; ctx.save(); ctx.translate(x, y); ctx.scale(k * 0.95, k * 0.95); cuBox(-270, -170, 540, 340, 20, '#2a0f2e'); ctx.save(); ctx.beginPath(); ctx.rect(-260, -160, 520, 320); ctx.clip(); ctx.scale(0.42, 0.42); ctx.translate(-960, -620); bgOR(t); str(960, FL, 1.0, { la: [1.2, -1.2], ra: [1.2, -1.2], mood: 'smile', look: [1, 0.5] }, C_STR, t); ctx.restore(); ctx.restore(); }
    if (t > wt('perfectas', 553)) tag('MANOS PERFECTAS', 960, 120, popK(t, wt('perfectas', 553)), '#4fae9c', 40);
    if (t > wt('nunca', 556)) tag('NUNCA FUISTE A NEPAL', 960, 540, popK(t, wt('nunca', 556)), '#ef5b4c', 44);
    if (t > wt('cielo', 560)) tag('Y EL MUNDO SE PERDÍA', 960, 960, popK(t, wt('cielo', 560)), '#a83ad0', 40); }],
  [T.unico, (t) => bgRoad(t), [1.0, 960, 540], [1.1, 1100, 560], (t) => {
    car(800, 840, 1.0, '#d8342e', t, { lights: 1, phone: 1 }); car(1700, 840, 1.0, '#15171d', t, { lights: 1.3, dark: 1, d: -1 });
    tag('EL ÚNICO FUTURO EMPEZABA CON UN ACCIDENTE', 960, 170, popK(t, T.unico + 0.3), '#2fbf6a', 40);
    if (t > T.alguien) { bigText('¿QUIÉN MANEJA?', 1700, 450, popK(t, T.alguien), '#ffffff', 64); } }],
  [T.quedas2, (t) => bgMonastery(t, 1), [1.4, 960, 580], [1.6, 960, 600], (t) => {
    sorc(960, FL, 1.0, { la: [1.1, -1.4], ra: [1.1, -1.4], mood: 'cry', look: [0, 0.6] }, t, 1, 0); amulet(960, 640, 1.2, t, 1);
    const th = [['TUS MANOS', 'manos'], ['TU DEPARTAMENTO', 'departamento'], ['TUS RELOJES', 'relojes']]; th.forEach(([w, k], i) => { const t0 = wt(k, T.quedas2); if (t > t0) tag(w, 620 + i * 340, 330, popK(t, t0), '#7a7f8c', 28); }); }],
  [T.portal - 1.0, (t) => bgMonastery(t, 1), [1.0, 960, 540], [1.1, 1100, 560], (t) => {
    sorc(700, FL, 1.0, { la: [0.15, 0.1], ra: [1.55, 0.0], mood: 'determined', look: [1, 0] }, t); portal(1250, 600, 230, t, popK(t, T.portal - 0.6, 0.7));
    if (t > T.portal) dream(1250, 600, 360, 240, popK(t, T.portal + 0.4), () => { ctx.fillStyle = '#0b1026'; ctx.fillRect(-200, -130, 400, 260); kdLine([[-200, 60], [200, 60]], 8, '#d8d08a'); kdPoly([[0, -60], [40, -20], [0, 20], [-40, -20]], '#ffd23f', { line: CU.ink, w: 4 }); });
    if (t > wt('dos', T.portal)) tag('DOS AÑOS ATRÁS', 960, 170, popK(t, wt('dos', T.portal)), '#2f3a4c', 50); }],
  // the curve, the rain, the black car
  [T.llueve, (t) => bgRoad(t), [1.2, 1300, 620], [1.35, 1350, 640], (t) => {
    driverCar(1500, 380 + 460, 1.0, t, { lights: 0 }); const u = clamp((t - (T.llueve + 2.5)) / 7); if (t > T.llueve + 2.5) car(-300 + u * 900, 840, 1.0, '#d8342e', t, { lights: 1, phone: 1 });
    if (t < T.llueve + 2.6) tag('LUCES APAGADAS', 1350, 250, popK(t, T.llueve + 1.2), '#2f3a4c', 40); }],
  [T.respiras, (t) => bgRoad(t), [2.2, 1500, 700], [2.4, 1500, 700], (t) => {
    driverCar(1500, 840, 1.0, t, { lights: 0, mood: 'cry' }); const sh = Math.sin(t * 40) * 4; kdLine([[1430 + sh, 690], [1500 + sh, 680]], 10, '#22232a');
    if (t > T.respiras + 1.4) tag('TUS MANOS TIEMBLAN', 1500, 520, popK(t, T.respiras + 1.4), '#4f8fe0', 26); }],
  [T.enciendes, (t) => bgRoad(t), [1.0, 1200, 560], [1.08, 1200, 560], (t) => {
    const on = t > wt('luces', T.enciendes); driverCar(1500, 840, 1.0, t, { lights: on ? 1.4 : 0, mood: 'determined' }); car(820, 840, 1.0, '#d8342e', t, { lights: 1, phone: 1 });
    if (on) { flash(t, wt('luces', T.enciendes)); DEFER.push(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.2; ctx.fillStyle = '#fffbe0'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); } }],
  // the answer
  [T.porque, (t) => bgRoad(t), [2.6, 1530, 690], [3.2, 1530, 690], (t) => {
    driverCar(1500, 840, 1.0, t, { lights: 1.4, mood: 'deadpan' });
    if (t > T.manejabas) bigText('ERAS TÚ', 1530, 590, popK(t, T.manejabas), '#ffffff', 34);
    fadeBlack(t, 607.0, 1.0); }],
);
