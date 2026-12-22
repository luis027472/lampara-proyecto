// ===== Parte 3: las reglas, el precio y la respuesta (300–491 s) =====
const GA = (t, o = {}) => genio(o.x ?? 1250, FL - 30, o.s ?? 0.9, Object.assign({ ex: 'contento', la: 'down', ra: 'down' }, o), t);
// 63. la azotea: "Hay cosas que no deberías hacer"
shot(299.8, (t) => bgAzotea(t), [1.0, 960, 540], [1.1, 960, 520], (t) => { GA(t, { ex: 'neutral' }); PJ(620, TU, { turn: 0.6, ex: 'serio', talk: btw(t, 304.8, 308), la: [0.3, 0.3], ra: t > 304.8 ? [1.2, 1.3] : [0.3, 0.3] }, t); });
// 64. el genio no entiende
shot(308.1, (t) => bgAzotea(t), [1.5, 1230, 330], [1.55, 1230, 330], (t) => { GA(t, { ex: 'confundido', la: 'shrug', ra: 'shrug', tilt: 0.1 }); kdText('?', 1500, 160, 90, '#fff0a0', { stroke: '#2a2030', sw: 10 }); });
// 65. le enseñas: obligar a querer no es amor
shot(311.5, (t) => bgAzotea(t), [1.0, 960, 540], [1.08, 960, 530], (t) => { GA(t, { ex: t > 316 ? 'triste' : 'pensativo', ra: 'chin' }); PJ(620, TU, { turn: 0.6, ex: 'serio', talk: btw(t, 313, 317.6), la: [0.3, 0.3], ra: [1.2, 1.3] }, t);
  if (t > 314.5) { card(960, 300, 260, 220, popK(t, 314.5), () => { lpHeart(0, 0, 1.4); }); cross(960, 300, 0.9, popK(t, 316.4)); } });
// 66. escribe su primera regla con humo
shot(317.9, (t) => bgAzotea(t), [1.0, 960, 520], [1.05, 960, 500], (t) => { GA(t, { ex: 'serio', ra: t > 320 ? 'write' : 'down', x: 1450, s: 0.8 }); PJ(500, TU, { turn: 0.6, ex: 'contento', la: [0.3, 0.3], ra: [0.3, 0.3] }, t, 0.85);
  if (t > 322.8) smokeText('No puedo hacer que alguien se enamore.', 960, 260, t, 322.9, 0, 54); tag('REGLA 1', 960, 120, popK(t, 320.5), '#e0a63a', 44); });
// 67. el panadero se enferma y muere
shot(325.7, (t) => bgCasaNoche(t), [1.2, 960, 600], [1.3, 960, 620], (t) => { const lay = t > 326.5;
  if (lay) leanP(980, -1.5, () => PJ(980, PANADERO, { turn: 0, ex: t > 328.3 ? 'calma' : 'cansado', la: [0.3, 0.3], ra: [0.3, 0.3] }, t)); else PJ(980, PANADERO, { turn: 0, ex: 'cansado', la: [0.3, 0.3], ra: [0.3, 0.3], bend: 0.2 }, t);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = '#f4ead8'; ctx.fillRect(1300 + i * 40, FL - 80, 16, 80); ctx.beginPath(); ctx.ellipse(1308 + i * 40, FL - 96, 7, 14, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffcf4a'; ctx.fill(); }
  if (t > 328.4) { ctx.save(); ctx.globalAlpha = span(t, 328.4, 329.2) * 0.4; ctx.fillStyle = '#0a0a20'; ctx.fillRect(-900, -500, 3800, 1800); ctx.restore(); } });
// 68. la esposa llora en tu puerta
shot(329.3, (t) => bgPueblo(t), [1.3, 960, 500], [1.35, 960, 500], (t) => { PJ(1150, ESPOSA, { turn: -0.5, ex: 'llorando', talk: btw(t, 331.4, 333.2), la: [0.8, 1.2], ra: [0.8, 1.2], bend: 0.1 }, t); tears(t, 1150, 490);
  PJ(720, TU, { turn: 0.5, ex: 'triste', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); });
// 69. tú miras al genio, el genio te mira
shot(333.3, (t) => bgPueblo(t), [2.1, 700, 500], [2.2, 700, 500], (t) => { PJ(700, TU, { turn: 0.8, ex: 'serio', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); });
shot(334.6, (t) => bgPueblo(t), [1.6, 1230, 330], [1.65, 1230, 330], (t) => { GA(t, { ex: 'serio', tilt: -0.08 }); });
shot(335.6, (t) => bgPueblo(t), [1.0, 960, 540], [1.1, 960, 540], (t) => { GA(t, { ex: 'serio', ra: t > 337.8 ? 'snap' : 'down' }); PJ(620, TU, { turn: 0.6, ex: 'serio', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); if (t > 338.1) { flash(t, 338.1); lightBurst(1000, 500, 1 - span(t, 338.1, 339.2)); } });
// 70. el panadero vuelve y abraza a su esposa
shot(339.2, (t) => bgPueblo(t), [1.1, 960, 520], [1.15, 960, 520], (t) => { PJ(860, PANADERO, { turn: 0.5, ex: t > 340.6 ? 'contento' : 'ido', talk: btw(t, 340.7, 341.8), la: [0.3, 0.3], ra: t > 342 ? [1.3, 1.6] : [0.3, 0.3] }, t, 1, popK(t, 339.3));
  PJ(1080, ESPOSA, { turn: -0.5, ex: t > 341.8 ? 'feliz' : 'sorprendido', la: t > 342 ? [1.3, 1.6] : [0.3, 0.3], ra: [0.3, 0.3] }, t); if (t > 342) hearts(t, 970, 300, 2); });
// 71. pero algo no está bien
shot(343.7, (t) => bgMercado(t), [1.3, 960, 500], [1.4, 960, 490], (t) => { PJ(960, PANADERO, { turn: 0, ex: 'ido', la: [0.3, 0.3], ra: t > 346.7 ? [1.2, 1.6] : [0.3, 0.3] }, t); if (t > 346.7) bread(1060, 520, 0.7);
  ['NO SUEÑA', 'NO SIENTE EL SABOR', 'MIRA LEJOS'].forEach((s, i) => { const t1 = [345.7, 346.8, 348.6][i], t2 = [346.7, 348.5, 999][i]; if (t > t1 && t < t2) tag(s, 960, 160, popK(t, t1), '#7a7a8a', 44); });
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#6a7a9a'; ctx.fillRect(-900, -500, 3800, 1800); ctx.restore(); });
// 72. volvió el cuerpo, pero no volvió todo
shot(351.1, (t) => bgMercado(t), [2.2, 960, 500], [2.4, 960, 500], (t) => { PJ(960, PANADERO, { turn: 0, ex: 'ido', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#6a7a9a'; ctx.fillRect(-900, -500, 3800, 1800); ctx.restore(); });
// 73. regla 2
shot(354.0, (t) => bgAzotea(t), [1.0, 960, 520], [1.05, 960, 500], (t) => { GA(t, { ex: 'triste', ra: t > 355.5 ? 'write' : 'down', x: 1450, s: 0.8 }); tag('REGLA 2', 960, 120, popK(t, 355.5), '#e0a63a', 44);
  smokeText('No puedo devolver la vida a los muertos.', 960, 260, t, 357.4, 0, 52); });
// 74. el hombre del pueblo vecino
shot(360.1, (t) => bgPueblo(t), [1.0, 960, 540], [1.05, 960, 540], (t) => { PJ(1350, ENOJADO, { turn: -0.5, ex: 'furioso' in P2_EX ? 'furioso' : 'enojado', talk: btw(t, 361, 365), la: [0.3, 0.3], ra: [1.55, 0.05] }, t, 1, popK(t, 360.4));
  GA(t, { x: 700, ex: t > 365.2 ? 'enojado' : 'serio', la: t > 365.2 ? 'cross' : 'down', ra: t > 365.2 ? 'cross' : 'down' }); if (t > 365.2) cross(1350, 300, 0.8, popK(t, 365.3)); });
// 75. regla 3
shot(367.9, (t) => bgAzotea(t), [1.0, 960, 520], [1.05, 960, 500], (t) => { GA(t, { ex: 'serio', ra: 'write', x: 1450, s: 0.8 }); tag('REGLA 3', 960, 120, popK(t, 368.0), '#e0a63a', 44); smokeText('No puedo matar a nadie.', 960, 260, t, 369.4, 0, 60); });
// 76. el precio: el genio se debilita, se vuelve gris
shot(371.4, (t) => bgCasaNoche(t), [1.0, 960, 540], [1.1, 1100, 500], (t) => { const g = span(t, 374.6, 378.6); GA(t, { gray: g, ex: 'cansado', sleepy: t > 379.5 ? 0.5 + 0.4 * Math.abs(Math.sin(t * 1.5)) : 0, s: 0.85 - g * 0.1 });
  PJ(600, TU, { turn: 0.6, ex: 'triste', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); if (t > 371.5 && t < 374.5) tag('EL PRECIO', 960, 160, popK(t, 371.6), '#7a7a8a', 54); if (t > 377) tag('GRIS', 1250, 140, popK(t, 377.6), '#9a9aa8', 44); });
// 77. cada deseo le quita un poco
shot(381.7, (t) => bgCasaNoche(t), [1.6, 1230, 360], [1.65, 1230, 360], (t) => { GA(t, { gray: 1, ex: 'triste', talk: btw(t, 381.8, 389), sleepy: 0.4 }); });
// 78. haces la cuenta: más de 400
shot(389.3, (t) => bgCasaNoche(t), [1.0, 960, 540], [1.05, 960, 540], (t) => { const n = Math.min(400, Math.floor(span(t, 389.4, 391.0) * 400)); bigText('× ' + n + (n >= 400 ? '+' : ''), 960, 300, 1, '#ffffff', 140);
  GA(t, { gray: 1, ex: 'cansado', alpha: 1 - span(t, 391.5, 395) * 0.6, sleepy: 0.7, s: 0.75, x: 1350 }); PJ(600, TU, { turn: 0.6, ex: t > 391.5 ? 'asustado' : 'triste', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); });
// 79. tienes que elegir
shot(395.5, (t) => bgNada(t), [1, 960, 540], [1, 960, 540], (t) => { const a = popK(t, 398.2), b = popK(t, 400.8);
  card(520, 500, 700, 700, a, () => { ctx.save(); ctx.scale(0.75, 0.75); ctx.translate(0, 300); p2(0, 0, 1, TU, { turn: 0, ex: 'burlon', la: [2.3, 0.5], ra: [2.3, 0.5] }, t); ctx.restore(); kdText('PODER', 0, 300, 60, '#e0a020'); for (let i = 0; i < 6; i++) coin(-260 + i * 100, -280, 30, t + i); }, '#3a2a5a');
  card(1400, 500, 700, 700, b, () => { genio(0, 300, 0.6, { gray: 1, ex: 'triste', sleepy: 0.6 }, t); kdText('SALVARLO', 0, 300, 60, '#9a9aa8'); }, '#3a2a5a');
  if (t > 396) kdText('O', 960, 520, 100, '#ffffff', { stroke: '#2a2030', sw: 10 }); });
// 80. vuelves al pozo
shot(404.4, (t) => { bgPozo(t); ctx.fillStyle = 'rgba(255,120,40,0.18)'; ctx.fillRect(-900, -500, 3800, 1800); }, [1.0, 960, 540], [1.1, 960, 520], (t) => { PJ(800, TU, { turn: 0.5, ex: 'triste', la: [1.1, 1.5], ra: [1.1, 1.6], talk: btw(t, 406.5, 409.4) }, t); lampara(800, 640, 0.6, { dark: 1 }, t);
  genio(1250, FL - 30, 0.6, { gray: 1, ex: 'cansado', sleepy: 0.6, talk: btw(t, 409.6, 418), alpha: 0.85 }, t); if (t > 411.7 && t < 414) tag('SIGLOS', 1250, 220, popK(t, 412.8), '#9a9aa8', 44); });
// 81. tu último deseo: no pides oro, ni poder, ni que te quieran
shot(418.3, (t) => bgNada(t), [1, 960, 540], [1, 960, 540], (t) => { tag('ÚLTIMO DESEO', 960, 160, popK(t, 418.4), '#e0a63a', 54);
  [[480, 421.1, () => { for (let i = 0; i < 3; i++) coin(-40 + i * 40, 0, 50, i); }], [960, 422.4, () => { ctx.save(); ctx.translate(0, 20); p2Shaded(() => { ctx.beginPath(); ctx.moveTo(-70, 30); ctx.lineTo(-74, -30); ctx.lineTo(-36, 0); ctx.lineTo(0, -50); ctx.lineTo(36, 0); ctx.lineTo(74, -30); ctx.lineTo(70, 30); ctx.closePath(); }, '#ffcc33', '#d49a1a', 6, 6); ctx.restore(); }], [1440, 423.6, () => lpHeart(0, 10, 2)]]
    .forEach(([x, t1, f]) => { card(x, 540, 320, 320, popK(t, t1), f); cross(x, 540, 1.1, popK(t, t1 + 0.4)); }); });
// 82. solo tres deseos, ni uno más
shot(425.1, (t) => { bgPozo(t); ctx.fillStyle = 'rgba(255,120,40,0.18)'; ctx.fillRect(-900, -500, 3800, 1800); }, [1.7, 800, 480], [1.8, 800, 470], (t) => { PJ(800, TU, { turn: 0.5, ex: 'serio', talk: btw(t, 425.2, 435.5), la: [0.3, 0.3], ra: t > 428 ? [2.6, 0.3] : [0.3, 0.3] }, t);
  if (t > 428) kdText('3', 1000, 260, 120, '#ffcc33', { stroke: '#2a2030', sw: 12 }); if (t > 429.6) tag('NI UNO MÁS', 800, 160, popK(t, 429.7), '#e0453a', 44); });
// 83. el genio sonríe y vuelve a brillar; escribe la última regla
shot(435.7, (t) => { bgPozo(t); lightBurst(1250, 500, span(t, 437.1, 440) * 0.5); }, [1.0, 960, 540], [1.05, 960, 520], (t) => { const g = 1 - span(t, 437.1, 440) * 0.6;
  genio(1300, FL - 30, 0.7, { gray: g, ex: 'feliz', ra: t > 441 ? 'write' : 'open', la: 'open' }, t); PJ(700, TU, { turn: 0.5, ex: 'contento', la: [1.1, 1.5], ra: [1.1, 1.6] }, t); lampara(700, 640, 0.6, { glow: 1 - g }, t);
  tag('REGLA 4', 960, 120, popK(t, 440.6), '#e0a63a', 44); smokeText('Solo tres deseos.', 960, 260, t, 442.9, g * 0.5, 76); });
// 84. la lámpara se apaga, la entierras
shot(444.4, (t) => { bgPozo(t); ctx.fillStyle = 'rgba(255,120,40,0.15)'; ctx.fillRect(-900, -500, 3800, 1800); }, [2.0, 960, 700], [2.1, 960, 720], (t) => { const b = span(t, 446.4, 447.8);
  lampara(960, 860 + b * 60, 1.0, { dark: 1, glow: Math.max(0, 1 - span(t, 444.4, 445.4)) }, t); ctx.fillStyle = '#c8a070'; ctx.beginPath(); ctx.ellipse(960, FL + 10, 260, 40 + b * 80, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(700, FL + 10, 520, 300); });
// 85. vuelves a casa sin un solo deseo encima (de pie en la duna, atardecer)
shot(447.9, (t) => { bgPueblo(t); ctx.fillStyle = 'rgba(255,110,40,0.3)'; ctx.fillRect(-900, -500, 3800, 1800); }, [1.0, 960, 540], [1.1, 960, 520], (t) => { PJ(960, TU, { turn: -0.2, ex: 'contento', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); });
// 86. pasaron cuatro mil años
shot(451.8, (t) => bgNada(t), [1, 960, 540], [1.05, 960, 540], (t) => { bigText('4.000 AÑOS DESPUÉS', 960, 200, popK(t, 451.9), '#ffffff', 90);
  const V = [[400, 454.0, '#5a6a8a', () => { ctx.fillStyle = '#8a8aa0'; ctx.fillRect(-120, -60, 240, 160); for (const x of [-120, 80]) ctx.fillRect(x, -140, 40, 100); }], [960, 454.6, '#2f6fae', () => { ctx.fillStyle = '#7a4a2a'; ctx.beginPath(); ctx.moveTo(-140, 20); ctx.lineTo(140, 20); ctx.lineTo(100, 90); ctx.lineTo(-100, 90); ctx.fill(); ctx.fillStyle = '#f2efe8'; ctx.beginPath(); ctx.moveTo(0, -140); ctx.lineTo(0, 10); ctx.lineTo(100, 10); ctx.fill(); }],
    [1520, 455.2, '#4fbf6a', () => { ctx.fillStyle = '#e8e8ef'; ctx.fillRect(-140, -100, 280, 200); ctx.fillStyle = '#e0453a'; ctx.fillRect(-140, -120, 280, 40); ctx.fillStyle = '#9ad0ff'; ctx.fillRect(-100, -50, 200, 100); }]];
  V.forEach(([x, t1, c, f]) => card(x, 600, 440, 420, popK(t, t1), () => { ctx.fillStyle = c; ctx.fillRect(-200, -190, 400, 380); f(); lampara(0, 150, 0.55, { glow: 0.8 }, t); })); });
// 87. todos recibieron lo mismo: 3 deseos y 4 reglas
shot(456.5, (t) => bgPapel(t), [1, 960, 540], [1.05, 960, 540], (t) => { card(960, 540, 1100, 780, 1, () => {
  kdText('3 DESEOS · 4 REGLAS', 0, -280, 60, '#6a2a1a'); ['No enamorar a nadie', 'No revivir a nadie', 'No matar a nadie', 'Solo tres deseos'].forEach((s, i) => { const t1 = [460.7, 462.4, 464.2, 465.9][i]; if (t > t1) { ctx.save(); ctx.globalAlpha = span(t, t1, t1 + 0.3); kdText((i + 1) + '. ' + s, 0, -150 + i * 100, 50, '#2a2030'); ctx.restore(); } }); }, '#fff6e0'); });
// 88. nadie sabe de dónde salieron; están en todos los cuentos
shot(467.7, (t) => bgPapel(t), [1.0, 960, 540], [1.1, 960, 540], (t) => { for (let i = 0; i < 5; i++) card(260 + i * 350, 560, 290, 400, popK(t, 470.2 + i * 0.3), () => { ctx.fillStyle = ['#c13a2c', '#2f6fae', '#4f8f4a', '#7a4fc4', '#e0a63a'][i]; ctx.fillRect(-130, -180, 260, 360); lampara(0, 40, 0.6, { glow: 0.7 }, t); kdText('3 · 4', 0, 140, 40, '#fff'); });
  bigText('?', 960, 230, popK(t, 467.8), '#2a2030', 140); if (t > 475.2) tag('PERO NO SIEMPRE EXISTIERON', 960, 940, popK(t, 475.3), '#e0453a', 44); });
// 89. la respuesta
shot(477.3, (t) => { bgAzotea(t); }, [1.0, 960, 540], [1.12, 960, 520], (t) => { GA(t, { ex: 'feliz', x: 1350, s: 0.8, la: 'open', ra: 'open' }); PJ(650, TU, { turn: 0.5, ex: t < 484.9 ? 'triste' : 'contento', la: [0.3, 0.3], ra: [0.3, 0.3] }, t);
  if (t > 484.9) ['No enamorar', 'No revivir', 'No matar', 'Solo tres'].forEach((s, i) => smokeText(s, [380, 760, 1160, 1540][i], 170 + (i % 2) * 70, t, 485.2 + i * 0.6, 0, 40)); });
// 90. cada una nació de un error tuyo (final: tú, Nura y la cabra en la azotea)
shot(489.2, (t) => bgAzotea(t), [1.1, 960, 560], [1.15, 960, 560], (t) => { PJ(820, TU, { turn: 0.4, ex: 'feliz', la: [0.3, 0.3], ra: [1.2, 1.6] }, t); dates(930, 560, 3); PJ(1140, NURA, { turn: -0.4, ex: 'risa', la: [1.2, 1.6], ra: [0.3, 0.3] }, t); goat(1450, FL, 1, t, { flip: -1 }); });
