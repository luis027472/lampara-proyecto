// ===== Parte 2: los deseos y sus problemas (125–300 s) =====
const G = (t, o = {}) => genio(o.x ?? 1250, FL - 30, o.s ?? 0.95, Object.assign({ ex: 'contento', la: 'open', ra: 'open' }, o), t);
// 30. lo primero que se te ocurre
shot(125.2, (t) => bgPueblo(t), [1.1, 960, 540], [1.15, 900, 530], (t) => { G(t, { ex: 'feliz' }); PJ(600, TU, { turn: 0.5, ex: 'pensativo', la: [0.3, 0.3], ra: [0.6, 2.4] }, t); });
// 31. "Quiero oro"
shot(128.7, (t) => bgPueblo(t), [1.7, 640, 500], [1.85, 640, 490], (t) => {
  PJ(620, TU, { turn: 0.5, ex: 'risa', talk: btw(t, 128.8, 132), la: [2.2, 0.6], ra: [2.2, 0.6], bend: -0.05 }, t); tag('DESEO 1', 640, 180, popK(t, 128.9), '#e0a63a', 46); });
// 32. el genio asiente y chasquea
shot(132.1, (t) => bgPueblo(t), [1.4, 1220, 380], [1.45, 1220, 380], (t) => {
  G(t, { ex: 'risa', tilt: Math.sin(t * 6) * 0.08, ra: t > 135.2 ? 'snap' : 'open', la: 'down' }); if (t > 135.4) { flash(t, 135.4); sparkle(1360, 250, span(t, 135.4, 136)); kdText('¡CHAS!', 1480, 200, 70, '#fff0a0', { stroke: '#2a2030', sw: 10 }); } });
// 33. empieza a llover oro... literalmente
shot(136.2, (t) => bgPueblo(t), [1.1, 900, 520], [1.2, 760, 500], (t) => {
  coinRain(t, Math.floor(span(t, 136.2, 138) * 20), 30, 55, 900); const hit = t > 138.5;
  PJ(700, TU, { turn: 0.3, ex: hit ? 'asustado' : 'feliz', la: [2.2, 0.5], ra: [2.2, 0.5], tilt: hit ? Math.sin(t * 25) * 0.06 : 0 }, t);
  if (t > 138.2 && t < 138.8) coin(700, -200 + (t - 138.2) * 1500, 60, t * 5); if (hit) { kdText('¡PLONK!', 860, 230, 60, '#ffcc33', { stroke: '#2a2030', sw: 10 }); tag('LITERALMENTE', 1300, 180, popK(t, 138.5), '#e0453a', 46); } });
// 34. toda la noche: techos, carros, el pozo
shot(139.4, (t) => bgPuebloNoche(t), [1.0, 960, 540], [1.05, 960, 540], (t) => { coinRain(t, 36, 40, 80, 1000); goldLayer(span(t, 139.4, 145.5) * 90, t);
  if (t > 141.9) { cart(1500, FL, 1.2); flash(t, 142.6); } if (t > 143.5) well(400, FL - 10 + span(t, 143.5, 145) * 140, 1.1);
  ['TECHOS', 'CARROS', 'EL POZO'].forEach((s, i) => { const t1 = [141.9, 142.8, 143.8][i]; if (t > t1) tag(s, 560 + i * 400, 180, popK(t, t1), '#c13a2c', 40); }); });
// 35. a la mañana: oro hasta las rodillas
shot(145.5, (t) => bgPueblo(t), [1.0, 960, 540], [1.1, 960, 560], (t) => {
  [[560, VECINO, 0.4], [960, TU, 0], [1360, MUJER, -0.4]].forEach(([x, C, r]) => PJ(x, C, { turn: r, ex: C === TU ? 'feliz' : 'sorprendido', la: [0.6, 0.4], ra: [0.6, 0.4] }, t)); goldLayer(150, t);
  if (t > 148.5) tag('HASTA LAS RODILLAS', 960, 180, popK(t, 148.6), '#a8701a', 46); });
// 36. algo que no esperabas: el pan sube
shot(150.9, (t) => { bgMercado(t); }, [1.2, 960, 540], [1.3, 960, 540], (t) => { goldLayer(100, t);
  PJ(1300, PANADERO, { turn: -0.4, ex: t > 153.5 ? 'burlon' : 'neutral', la: [0.3, 0.3], ra: [1.4, 1.2] }, t); bread(960, 560, 1.4);
  priceTag(960, 420, t < 156.5 ? '100 mon.' : '1.000 mon.', t > 153.6 ? popK(t, t < 156.5 ? 153.6 : 156.5) : 0); PJ(600, TU, { turn: 0.5, ex: t > 156.6 ? 'sorprendido' : 'confundido', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); });
// 37. el oro ya no vale nada
shot(158.4, (t) => bgOro(t), [1, 960, 540], [1.05, 960, 540], (t) => { const k = span(t, 158.6, 161.4); coin(960, 520, 200 - k * 120, t * 0.6, 1); ctx.save(); ctx.globalAlpha = k; kdText('VALOR: 0', 960, 900, 90, '#c13a2c', { stroke: '#fff', sw: 12 }); ctx.restore();
  ctx.save(); ctx.lineWidth = 26; ctx.strokeStyle = '#c13a2c'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1300, 250); ctx.lineTo(1300, 250 + k * 500); ctx.stroke(); ctx.beginPath(); ctx.moveTo(1240, 190 + k * 500); ctx.lineTo(1300, 260 + k * 500); ctx.lineTo(1360, 190 + k * 500); ctx.stroke(); ctx.restore(); });
// 38. rico tú, pobres todos
shot(161.9, (t) => bgPueblo(t), [1.0, 960, 540], [1.05, 960, 540], (t) => { goldLayer(100, t); ctx.save(); ctx.translate(0, -60); PJ(960, TU, { turn: 0, ex: t < 163.3 ? 'feliz' : 'triste', la: [0.5, 0.3], ra: [0.5, 0.3] }, t); ctx.restore();
  if (t > 163.3) [[400, VECINO], [640, MUJER], [1300, PASTOR], [1540, NINO]].forEach(([x, C], i) => PJ(x, C, { turn: x < 960 ? 0.4 : -0.4, ex: 'triste', la: [0.2, 0.1], ra: [0.2, 0.1] }, t, 0.9, popK(t, 163.4 + i * 0.15))); });
// 39. pides que se lleve el oro
shot(165.7, (t) => bgPueblo(t), [1.1, 960, 540], [1.1, 960, 540], (t) => { const v = span(t, 168.6, 169.6); goldLayer(100 * (1 - v), t); if (t > 168.6) sparkle(960, 700, v);
  G(t, { ex: 'contento', ra: t > 168.3 ? 'snap' : 'open' }); PJ(600, TU, { turn: 0.5, ex: 'suplica', talk: btw(t, 165.8, 168.4), la: [0.8, 1.2], ra: [0.8, 1.2] }, t); if (t > 168.6) flash(t, 168.6); });
// 40. desaparece todo lo de oro: anillos, corona, diente
shot(170.0, (t) => bgPueblo(t), [1.0, 960, 540], [1.05, 960, 540], (t) => {
  PJ(500, MUJER, { turn: 0.3, ex: t > 173.4 ? 'sorprendido' : 'neutral', la: [1.2, 1.8], ra: [0.3, 0.3] }, t); if (t < 173.4) { ctx.beginPath(); ctx.arc(600, 470, 12, 0, 7); ctx.lineWidth = 7; ctx.strokeStyle = '#ffcc33'; ctx.stroke(); } else sparkle(600, 470, span(t, 173.4, 174));
  PJ(960, JEQUE, { turn: 0, ex: t > 175 ? 'enojado' : 'serio', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); if (t > 174.9) sparkle(960, 330, span(t, 174.9, 175.6));
  PJ(1420, VECINO, { turn: -0.3, ex: t > 176.3 ? 'sorprendido' : 'risa', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); if (t > 176.3) sparkle(1420, 560, span(t, 176.3, 177));
  [['ANILLOS', 500, 173.2], ['CORONA', 960, 174.6], ['DIENTE DE ORO', 1420, 176.1]].forEach(([s, x, t1]) => { if (t > t1) tag(s, x, 180, popK(t, t1), '#a8701a', 38); }); });
// 41. entiendes: el problema es lo que dices
shot(177.8, (t) => bgPueblo(t), [2.0, 960, 500], [2.2, 960, 500], (t) => { PJ(960, TU, { turn: 0, ex: t < 181.6 ? 'pensativo' : 'serio', la: [0.3, 0.3], ra: [0.6, 2.4] }, t);
  if (t > 183.8) tag('EL PROBLEMA ES LO QUE DICES', 960, 250, popK(t, 183.9), '#e0453a', 30); });
// 42. con cuidado, palabra por palabra
shot(185.9, (t) => bgPapel(t), [1, 960, 540], [1, 960, 540], (t) => { ['DESPACIO.', 'PALABRA', 'POR', 'PALABRA.'].forEach((s, i) => { const t1 = [188.3, 189.3, 189.8, 190.2][i]; bigText(s, 960, 260 + i * 160, popK(t, t1), '#2a2030', 100); }); });
// 43. una casa nueva para Nura (con medidas)
shot(191.1, (t) => bgPueblo(t), [1.0, 960, 540], [1.05, 960, 540], (t) => { const k = popK(t, 193.0, 0.6);
  if (k > 0) { ctx.save(); ctx.translate(1300, FL); ctx.scale(k, k); p2Shaded(() => { ctx.beginPath(); ctx.roundRect(-220, -380, 440, 380, 10); }, '#f0cc98', '#d0a870', 10, 10); ctx.fillStyle = '#3a2418'; ctx.fillRect(-45, -170, 90, 170); ctx.fillRect(-170, -300, 70, 70); ctx.fillRect(100, -300, 70, 70); ctx.restore(); }
  if (t > 193.3) { ctx.save(); ctx.setLineDash([16, 12]); ctx.lineWidth = 5; ctx.strokeStyle = '#2a2030'; ctx.strokeRect(1070, FL - 390, 460, 390); ctx.restore(); kdText('"DE ESTE TAMAÑO"', 1300, 470, 34, '#2a2030', { stroke: '#fff', sw: 8 }); }
  PJ(560, TU, { turn: 0.5, ex: 'serio', talk: btw(t, 191.2, 196.3), la: [0.3, 0.3], ra: [1.5, 0.3] }, t); PJ(860, NURA, { turn: 0.5, ex: t > 194 ? 'feliz' : 'neutral', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); });
// 44. la cabra da leche (una cantidad normal)
shot(196.5, (t) => bgCasa(t), [1.5, 1150, 640], [1.55, 1150, 640], (t) => { goat(1100, FL, 1.4, t); bucket(1260, FL, span(t, 198, 200)); if (t > 199.2) tag('UNA CANTIDAD NORMAL', 1150, 350, popK(t, 199.3), '#4f8fe0', 36); });
// 45. funciona, durante semanas
shot(202.0, (t) => bgCasa(t), [1.0, 960, 540], [1.08, 960, 540], (t) => { PJ(640, TU, { turn: 0.5, ex: 'feliz', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); PJ(1000, NURA, { turn: -0.4, ex: 'risa', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); goat(1380, FL, 1.1, t, { flip: -1 }); bucket(1250, FL, 1);
  tag('✓ FUNCIONA', 960, 180, popK(t, 202.1), '#4fbf6a', 54); if (t > 203.1) kdText('SEMANA ' + Math.min(6, 1 + Math.floor((t - 203.1) * 2.5)), 960, 300, 44, '#2a2030', { stroke: '#fff', sw: 8 }); });
// 46. un genio dorado no es fácil de esconder
shot(205.4, (t) => bgPueblo(t), [1.1, 960, 540], [1.15, 960, 540], (t) => { genio(1150, 620, 0.55, { ex: 'contento', la: 'open', ra: 'up' }, t); PJ(560, VECINO, { turn: 0.5, ex: t > 207.2 ? 'sorprendido' : 'neutral', la: [0.3, 0.3], ra: t > 207.2 ? [1.55, 0.05] : [0.3, 0.3] }, t);
  if (t > 207.4) kdText('!', 560, 260, 100, '#e0453a', { stroke: '#fff', sw: 8 }); });
// 47. una fila de gente
shot(209.9, (t) => bgPueblo(t), [0.95, 1000, 540], [1.05, 1100, 540], (t) => { PJ(320, TU, { turn: 0.5, ex: t > 211 ? 'sorprendido' : 'neutral', la: [0.3, 0.3], ra: [0.3, 0.3] }, t);
  PUEBLO.concat([MUJER, VECINO]).forEach((C, i) => PJ(720 + i * 190, C, { turn: -0.5, ex: 'contento', la: [0.2, 0.1], ra: i % 2 ? [2.4, 0.5] : [0.2, 0.1] }, t, 0.85, popK(t, 210.8 + i * 0.18)));
  if (t > 213.5) tag('TODOS QUIEREN ALGO', 1150, 170, popK(t, 213.6), '#e0a63a', 46); });
// 48. pedidos: mujer e hijo, pastor, niño
shot(215.0, (t) => bgPueblo(t), [1.0, 960, 540], [1.0, 960, 540], (t) => {
  const b = t < 217.5 ? 0 : t < 219.9 ? 1 : 2;
  if (b === 0) { PJ(860, MUJER, { turn: 0.2, ex: 'suplica', talk: 1, la: [0.8, 1.2], ra: [0.8, 1.2] }, t); PJ(1160, NINO, { turn: -0.3, ex: 'triste', la: [0.2, 0.1], ra: [0.2, 0.1] }, t, 0.7); tag('CAMINAR', 1000, 180, popK(t, 215.6), '#4fbf6a', 44); }
  if (b === 1) { PJ(860, PASTOR, { turn: 0.2, ex: 'suplica', talk: 1, la: [2.3, 0.4], ra: [0.3, 0.3] }, t); sheep(1200, FL, 1.1, t); sheep(1420, FL, 1, t); tag('LLUVIA', 1000, 180, popK(t, 217.6), '#4f8fe0', 44); }
  if (b === 2) { PJ(960, NINO, { turn: 0, ex: 'risa', talk: 1, la: [2.4, 0.4], ra: [2.4, 0.4] }, t, 0.8); tag('UN CAMELLO QUE HABLE', 960, 180, popK(t, 220.0), '#d8a868', 44); } });
// 49. dices que sí a todo
shot(222.0, (t) => bgPueblo(t), [1.1, 960, 540], [1.15, 960, 540], (t) => { PJ(620, TU, { turn: 0.5, ex: 'risa', talk: btw(t, 224.5, 226), la: [0.3, 0.3], ra: [2.0, 0.4] }, t); G(t, { ex: 'risa', la: 'snap', ra: 'snap' });
  for (let i = 0; i < 6; i++) if (t > 223 + i * 0.5) kdText('✓', 900 + (i % 3) * 140, 260 + Math.floor(i / 3) * 120, 80, '#4fbf6a', { stroke: '#fff', sw: 8 }); });
// 50. el camello que habla (y se queja)
shot(226.2, (t) => bgPueblo(t), [1.2, 1000, 520], [1.25, 1000, 520], (t) => { camel(1100, FL, 1.3, t, { talk: t > 228.3, flip: -1 }); PJ(600, NINO, { turn: 0.5, ex: t > 228.4 ? 'cansado' : 'risa', la: [0.3, 0.3], ra: [0.3, 0.3] }, t, 0.8);
  if (t > 228.3) ['¡CALOR!', '¡ARENA!', '¡HAMBRE!'].forEach((s, i) => { if (t > 228.4 + i * 0.6) tag(s, 1000 + i * 200 - 200, 200 + i * 40, popK(t, 228.4 + i * 0.6), '#c13a2c', 40); }); });
// 51. llueve solo sobre las ovejas, se inunda el corral
shot(230.4, (t) => bgPueblo(t), [1.0, 960, 540], [1.05, 960, 520], (t) => { const h = span(t, 232.5, 237.6) * 260; sheep(900, FL - h * 0.6, 1, t); sheep(1100, FL - h * 0.6, 1, t); cloud(1000, 300, 1.2, t, 1); water(h, 760, 1240);
  ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#7a4a2a'; for (let x = 760; x <= 1240; x += 60) { ctx.beginPath(); ctx.moveTo(x, FL); ctx.lineTo(x, FL - 120); ctx.stroke(); } ctx.restore();
  PJ(500, PASTOR, { turn: 0.5, ex: t > 235 ? 'asustado' : 'contento', la: [0.3, 0.3], ra: t > 235 ? [2.4, 0.4] : [0.3, 0.3] }, t); if (t > 234.3) tag('DÍAS', 1000, 120, popK(t, 234.4), '#4f8fe0', 44); });
// 52. cada deseo arregla una cosa y rompe otra
shot(238.0, (t) => bgCasa(t), [1.0, 960, 540], [1.1, 960, 560], (t) => { G(t, { ex: 'cansado', la: 'snap', ra: Math.sin(t * 6) > 0 ? 'snap' : 'open', s: 0.9 }); PJ(600, TU, { turn: 0.5, ex: 'cansado', la: [0.6, 2.0], ra: [0.6, 2.0], bend: 0.1 }, t);
  tag('DESHACER', 960, 180, popK(t, 241.1), '#7a5ad0', 50); if (t > 241.5) kdText('× ' + Math.floor((t - 241.5) * 15), 960, 300, 54, '#2a2030', { stroke: '#fff', sw: 8 }); });
// 53. el Jeque viene con guardias
shot(244.1, (t) => bgPueblo(t), [1.0, 960, 540], [1.05, 960, 540], (t) => { PJ(1100, GUARDIA, { turn: -0.4, ex: 'serio' }, t, 0.95, popK(t, 244.4)); PJ(1560, GUARDIA, { turn: -0.4, ex: 'serio' }, t, 0.95, popK(t, 244.6));
  PJ(1330, JEQUE, { turn: -0.5, ex: 'enojado', talk: btw(t, 247, 252.4), la: [0.3, 0.3], ra: t > 246.9 ? [1.55, 0.05] : [0.3, 0.3] }, t); PJ(520, TU, { turn: 0.5, ex: t > 251 ? 'asustado' : 'serio', la: [0.3, 0.3], ra: [0.3, 0.3] }, t);
  if (t > 247) tag('PELIGROSO', 1330, 160, popK(t, 247.1), '#c13a2c', 44); if (t > 251) tag('MAÑANA TE QUITA LA LÁMPARA', 960, 260, popK(t, 251.1), '#c13a2c', 34); });
// 54. de noche, con miedo: "Quiero que todos me quieran"
shot(252.6, (t) => bgCasaNoche(t), [1.6, 900, 500], [1.75, 900, 500], (t) => { lampara(1060, 640, 0.6, { glow: 0.6 }, t); PJ(900, TU, { turn: 0.6, ex: t < 257 ? 'asustado' : 'suplica', talk: btw(t, 257.1, 258.8), la: [1.0, 1.4], ra: [1.0, 1.5], bend: 0.12, knee: 0.3 }, t);
  if (t > 257) hearts(t, 1060, 520, 3); });
// 55. el Jeque con flores
shot(259.0, (t) => bgPueblo(t), [1.4, 1100, 480], [1.45, 1100, 480], (t) => { PJ(1100, JEQUE, { turn: -0.4, ex: 'enamorado', la: [1.2, 1.4], ra: [0.3, 0.3], tilt: Math.sin(t * 3) * 0.06 }, t); flowers(960, 560, 1.4); hearts(t, 1150, 230, 4); });
// 56. y el vecino, el panadero, todo el pueblo
shot(262.5, (t) => bgPueblo(t), [1.0, 960, 540], [0.95, 960, 540], (t) => { const L = [[700, VECINO, 262.6], [1220, PANADERO, 263.9], [460, MUJER, 264.7], [1460, PASTOR, 264.8], [960, NINO, 264.9], [240, ESPOSA, 265.0], [1680, GUARDIA, 265.1]];
  L.forEach(([x, C, t1]) => { PJ(x, C, { turn: x < 960 ? 0.3 : -0.3, ex: 'enamorado', la: [1.1, 1.5], ra: [1.1, 1.5] }, t, 0.9, popK(t, t1)); if (t > t1 + 0.4) hearts(t + x, x, 300, 2); });
  const T3 = [266.5, 267.8, 268.9], ni = T3.filter((x) => t > x).length - 1; if (ni >= 0) tag(['NADIE TRABAJA', 'NADIE COCINA', 'NADIE DUERME'][ni], 960, 120, popK(t, T3[ni]), '#ff4f6a', 44); });
// 57. te siguen, te miran comer, lloran si te vas
shot(269.9, (t) => bgCasa(t), [1.0, 960, 540], [1.08, 960, 540], (t) => { PJ(820, TU, { turn: 0, ex: t > 271.6 ? 'cansado' : 'confundido', la: [1.2, 1.6], ra: [0.3, 0.3] }, t); if (t > 271.6) bread(900, 560, 0.6);
  [[300, VECINO], [480, MUJER], [1200, JEQUE], [1400, PASTOR], [1600, ESPOSA]].forEach(([x, C], i) => PJ(x, C, { turn: x < 820 ? 0.6 : -0.6, ex: t > 273 ? 'llorando' : 'enamorado', la: [0.3, 0.3], ra: [0.3, 0.3] }, t, 0.85));
  if (t > 273) [[300], [480], [1200], [1400], [1600]].forEach(([x]) => tears(t, x, 520)); });
// 58. Nura te mira raro, ya no es tu hermana
shot(274.4, (t) => bgCasa(t), [1.2, 960, 520], [1.3, 980, 510], (t) => { PJ(700, TU, { turn: 0.5, ex: t > 280.6 ? 'triste' : 'confundido', la: [0.3, 0.3], ra: [0.3, 0.3] }, t);
  PJ(1150, NURA, { turn: -0.5, ex: 'enamorado', la: t > 276.2 && t < 279 ? [1.2, 1.2] : [0.3, 0.3], ra: [0.3, 0.3], tilt: -0.1 }, t); if (t > 276.2 && t < 279) bread(1000, 560, 0.7); hearts(t, 1150, 260, 2);
  if (t > 281.6) tag('YA NO ES TU HERMANA', 960, 170, popK(t, 281.7), '#7a5ad0', 46); });
// 59. es alguien que te quiere porque se lo ordenaron
shot(283.6, (t) => bgCasa(t), [2.0, 1150, 500], [2.15, 1150, 500], (t) => { PJ(1150, NURA, { turn: -0.3, ex: 'enamorado', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); hearts(t, 1150, 260, 2); });
// 60. y eso es peor que cualquier cosa
shot(286.2, (t) => bgCasaNoche(t), [2.2, 700, 500], [2.4, 700, 500], (t) => { PJ(700, TU, { turn: 0.2, ex: 'triste', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: 0.08 }, t); });
// 61. deshace el deseo
shot(289.1, (t) => bgCasa(t), [1.0, 960, 540], [1.05, 960, 540], (t) => { G(t, { ex: 'contento', ra: t > 291.6 ? 'snap' : 'open', x: 1450, s: 0.8 }); if (t > 291.9) { flash(t, 291.9); sparkle(1100, 400, span(t, 291.9, 292.6)); }
  PJ(600, TU, { turn: 0.5, ex: t > 292 ? 'contento' : 'suplica', talk: btw(t, 289.2, 291.8), la: [0.3, 0.3], ra: [0.3, 0.3] }, t); PJ(1000, NURA, { turn: -0.5, ex: t > 292 ? 'neutral' : 'enamorado', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); });
// 62. Nura te tira una sandalia
shot(293.9, (t) => bgCasa(t), [1.1, 900, 540], [1.15, 900, 540], (t) => { const th = 294.6, u = span(t, th, th + 0.5);
  PJ(1200, NURA, { turn: -0.5, ex: 'enojado', ra: [0.3, 0.3], la: t > th ? [1.8, 0.2] : [2.6, 1.4], talk: btw(t, 295, 296.5) }, t);
  if (t > th && u < 1) sandal(1100 - u * 420, 380 + Math.sin(u * Math.PI) * -100, t * 12); const hit = t > th + 0.5;
  PJ(640, TU, { turn: 0.5, ex: hit ? (t > 296.8 ? 'risa' : 'sorprendido') : 'contento', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: hit && t < 296 ? -0.2 : 0 }, t);
  if (hit) { if (t < 296) kdText('¡PAF!', 560, 250, 70, '#e0453a', { stroke: '#fff', sw: 10 }); sandal(760, FL - 20, 0.3); } if (t > 296.8) hearts(t, 640, 280, 2); });
