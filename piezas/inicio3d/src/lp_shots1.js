// ===== Parte 1: apertura, la lámpara, el genio (0–125 s) =====
const FX = 960;
// 0. llueve oro (apertura)
shot(0, (t) => { bgPuebloNoche(t); }, [1.15, 960, 520], [1.0, 960, 540], (t) => {
  coinRain(t, 26, 30, 60, 1000);
  PJ(960, TU, { turn: 0, ex: 'asustado', la: [2.4, 0.5], ra: [2.4, 0.5], knee: 0.25 }, t);
  ctx.save(); ctx.translate(960 + Math.sin(t * 30) * 3, 330); p2Shaded(() => { ctx.beginPath(); ctx.ellipse(0, 0, 110, 40, 0, Math.PI, 0); ctx.closePath(); }, '#7a6a5a', '#5a4a3a', 6, 6); ctx.restore(); // olla en la cabeza
  if (t > 0.9) { const u = (t - 0.9) * 3; coin(700, Math.min(FL - 40, -100 + u * 900), 70, u * 3); } });
// 1. una moneda revienta un techo (primer plano)
shot(1.9, (t) => bgPuebloNoche(t), [1.8, 380, 420], [1.9, 380, 430], (t) => {
  const u = span(t, 1.9, 2.6); coin(380, -200 + eIn(u) * 560, 90, t * 6);
  if (t > 2.6) { flash(t, 2.6); for (let i = 0; i < 10; i++) { const v = (t - 2.6) * 1.5; ctx.fillStyle = '#c99a6a'; ctx.fillRect(380 + Math.cos(i) * v * 300, 380 - Math.sin(i * 1.7) * v * 200 + v * v * 300, 26, 20); }
    kdText('¡CRASH!', 520, 260, 80, '#ffcc33', { stroke: '#2a2030', sw: 12 }); } });
// 2. lluvia de monedas sobre todo el pueblo
shot(3.8, (t) => bgPuebloNoche(t), [1.0, 960, 540], [1.1, 960, 520], (t) => {
  coinRain(t, 34, 40, 80, 900);
  for (const [x, t1] of [[-260, 5.0], [380, 6.2], [1560, 7.0], [2180, 8.0]]) if (t > t1) { const v = Math.min(1, (t - t1) * 3); ctx.save(); ctx.globalAlpha = 1 - v * 0.6; smoke(x, 420, 4, t, 0.6, 'rgba(200,160,110,0.6)'); ctx.restore(); } });
// 3. la gente grita
shot(9.4, (t) => bgPuebloNoche(t), [1.25, 960, 520], [1.3, 960, 520], (t) => {
  coinRain(t, 16, 30, 50, 1000);
  [[560, VECINO, -0.3], [960, MUJER, 0], [1360, NINO, 0.3]].forEach(([x, C, r], i) => PJ(x, C, { turn: r, ex: 'asustado', la: [2.5, 0.4], ra: [2.5, 0.4], tilt: Math.sin(t * 20 + i) * 0.05, knee: 0.2 }, t)); });
// 4. los camellos huyen
shot(10.6, (t) => bgPuebloNoche(t), [1.0, 960, 540], [1.0, 960, 540], (t) => {
  coinRain(t, 14, 30, 50, 1000); const u = t - 10.6; camel(400 + u * 900, FL, 0.9, t, { hop: 1 }); camel(-200 + u * 1000, FL + 20, 1.0, t + 0.3, { hop: 1 }); });
// 5. el vecino se esconde bajo un carro
shot(12.0, (t) => bgPuebloNoche(t), [1.5, 960, 640], [1.6, 960, 660], (t) => {
  coinRain(t, 10, 30, 50, 1000); ctx.save(); ctx.translate(960, FL + 40); ctx.scale(1, 0.55); ctx.translate(-960, -FL); PJ(960, VECINO, { turn: 0.2, ex: 'asustado', la: [1.2, 2.2], ra: [1.2, 2.2], knee: 0.7 }, t); ctx.restore(); cart(960, FL + 10, 1.5);
  if (t > 13) { coin(1180, FL - 280, 60, 0.3); kdText('¡TONK!', 1260, 520, 60, '#ffcc33', { stroke: '#2a2030', sw: 10 }); } });
// 6. el genio flota sobre tu casa
shot(14.3, (t) => bgPuebloNoche(t), [1.0, 960, 560], [1.05, 960, 440], (t) => {
  coinRain(t, 12, 30, 50, 900); const k = popK(t, 15.6, 0.8);
  if (k > 0) genio(1120, 760, 0.75 * k, { ex: t > 19.5 ? 'feliz' : 'neutral', la: 'open', ra: 'open' }, t);
  PJ(640, TU, { turn: 0.5, ex: 'arriba', la: [0.6, 0.3], ra: [0.6, 0.3], tilt: -0.1 }, t, 0.85); });
// 7. "¿Así está bien?"
shot(21.7, (t) => bgPuebloNoche(t), [1.6, 1120, 380], [1.7, 1120, 370], (t) => { coinRain(t, 8, 30, 50, 900); genio(1120, 760, 0.75, { ex: 'feliz', talk: btw(t, 21.8, 23.6), la: 'open', ra: 'shrug', tilt: 0.1 }, t); });
// 8. no sabes qué contestar
shot(24.0, (t) => bgPuebloNoche(t), [1.9, 640, 520], [2.2, 640, 510], (t) => { coinRain(t, 6, 30, 50, 900); PJ(640, TU, { turn: 0.4, ex: t < 25.9 ? 'confundido' : 'triste', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: t > 25.9 ? 0.1 : 0 }, t, 0.85); });
// 9. hace 4.000 años
shot(27.8, (t) => bgMercado(t), [1.3, 960, 500], [1.0, 960, 540], (t) => {
  tag('HACE 4.000 AÑOS', 960, 190, popK(t, 28.0), '#c99a3a', 64);
  const ks = [popK(t, 32.5), popK(t, 33.7), popK(t, 34.6)];
  [[560, 'LÁMPARAS', 0], [960, 'DESEOS', 1], [1360, 'REGLAS', 2]].forEach(([x, lab, i]) => { card(x, 560, 300, 300, ks[i], () => {
    if (i === 0) lampara(0, 40, 1, {}, t); else if (i === 1) kdText('★', 0, 40, 160, '#ffcc33'); else { ctx.fillStyle = '#f2e6cc'; ctx.fillRect(-70, -90, 140, 160); ctx.fillStyle = '#2a2030'; for (let k = 0; k < 5; k++) ctx.fillRect(-50, -66 + k * 28, 100, 8); }
    kdText(lab, 0, 125, 34, '#2a2030'); }); cross(x, 540, 1, popK(t, 32.9 + i * 1.0)); }); });
// 10. cargador del mercado
shot(35.8, (t) => bgMercado(t), [1.4, 760, 520], [1.5, 760, 510], (t) => {
  PJ(760, TU, { turn: 0.2, ex: 'cansado', la: [2.6, 0.6], ra: [2.6, 0.6], knee: 0.2 }, t); sack(760, 250 + Math.sin(t * 2) * 4, 1.3);
  tag('CARGADOR', 1180, 260, popK(t, 36.4), '#a8703c', 46); });
// 11. del amanecer al anochecer, te pagan con dátiles
shot(37.8, (t) => { bgMercado(t); const u = span(t, 37.8, 41.2); ctx.save(); ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(200 + u * 1500, 200 - Math.sin(u * Math.PI) * 140, 60, 0, Math.PI * 2); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.restore(); if (u > 0.7) { ctx.fillStyle = `rgba(40,20,60,${(u - 0.7) * 1.2})`; ctx.fillRect(-900, -500, 3800, 1800); } }, [1.1, 960, 540], [1.15, 960, 540], (t) => {
  const n = Math.min(6, Math.floor((t - 37.8) * 1.8)); for (let i = 0; i < n; i++) sack(1400 + (i % 3) * 120, FL - 40 - Math.floor(i / 3) * 100, 1);
  const pay = t > 41.0; PJ(700, TU, { turn: 0.5, ex: pay ? 'serio' : 'cansado', la: [0.3, 0.3], ra: pay ? [1.2, 1.4] : [0.3, 0.3] }, t);
  PJ(1100, PANADERO, { turn: -0.5, ex: 'contento', la: pay ? [1.3, 1.3] : [0.3, 0.3], ra: [0.3, 0.3] }, t);
  if (pay) { dates(880, 600, 3); tag('PAGO: DÁTILES', 960, 190, popK(t, 41.2), '#6a2a1a', 46); } });
// 12. Nura y la cabra
shot(42.9, (t) => bgCasa(t), [1.0, 960, 540], [1.1, 900, 540], (t) => {
  PJ(620, TU, { turn: 0.5, ex: 'contento', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); PJ(1000, NURA, { turn: -0.4, ex: 'feliz', la: [0.3, 0.3], ra: [0.4, 1.6], talk: btw(t, 44, 46) }, t);
  if (t > 44.2 && t < 47.5) tag('TU HERMANA NURA', 960, 180, popK(t, 44.2), '#2f8f8a', 46);
  goat(1420, FL, 1.2, t, { flip: -1 }); if (t > 47.8) { bucket(1300, FL, 0); kdText('0 LECHE', 1360, 620, 44, '#c13a2c', { stroke: '#fff', sw: 8 }); cross(1300, 860, 0.5, popK(t, 48.5)); } });
// 13. el Jeque te manda al pozo
shot(49.7, (t) => bgPueblo(t), [1.1, 960, 540], [1.15, 1000, 540], (t) => {
  well(1500, FL - 20, 1.2); PJ(1000, JEQUE, { turn: 0.4, ex: 'serio', ra: t > 50.6 ? [1.55, 0.05] : [0.3, 0.3], la: [0.3, 0.3], talk: btw(t, 50.6, 53) }, t);
  PJ(560, TU, { turn: 0.5, ex: t > 51.8 ? 'cansado' : 'neutral', la: [0.3, 0.3], ra: [0.3, 0.3] }, t); if (t > 51.5) tag('EL JEQUE', 1000, 180, popK(t, 51.5), '#6a2a7a', 46); });
// 14. cavando en el pozo, la pala golpea metal
shot(53.4, (t) => bgPozo(t), [1.2, 960, 540], [1.35, 960, 560], (t) => {
  const dig = Math.sin(t * 5); PJ(900, TU, { turn: 0.5, ex: 'cansado', la: [1.2 + dig * 0.3, 1.0], ra: [1.4 + dig * 0.3, 0.8], bend: 0.15 + dig * 0.1, knee: 0.3 }, t); shovel(1080 + dig * 20, 740, -0.5 + dig * 0.2);
  if (t > 57.6) { flash(t, 57.6); sparkle(1140, 900, span(t, 57.6, 58.2)); kdText('¡CLANK!', 1280, 640, 70, '#e0e0ea', { stroke: '#2a2030', sw: 10 }); } });
// 15. es una lámpara vieja
shot(58.6, (t) => { bgPozo(t); }, [2.2, 960, 560], [2.4, 960, 560], (t) => { lampara(960, 640, 1.4, { dirty: 1, rot: -0.1 }, t); if (t > 59.9) tag('VIEJA · ABOLLADA', 960, 380, popK(t, 60.0), '#8a7a4a', 30); });
// 16. la limpias con la manga, una vez
shot(63.0, (t) => bgPozo(t), [1.6, 960, 480], [1.7, 960, 470], (t) => {
  const rub = t < 64.4 ? Math.sin((t - 63) * 9) : 0; PJ(960, TU, { turn: 0, ex: t < 64.6 ? 'contento' : 'neutral', la: [1.1, 1.5], ra: [1.1 + rub * 0.25, 1.6] }, t);
  lampara(960, 640, 0.8, { dirty: t < 64.4 ? 1 : 0 }, t); if (t > 64.4) sparkle(1000, 600, span(t, 64.4, 65)); if (t > 64.6) tag('UNA VEZ', 960, 190, popK(t, 64.7), '#e0a63a', 50); });
// 17. tiembla, sale humo, mucho humo
shot(65.9, (t) => bgPozo(t), [1.4, 960, 520], [1.2, 960, 520], (t) => {
  PJ(960, TU, { turn: 0, ex: t < 68.3 ? 'sorprendido' : 'asustado', la: [1.1, 1.5], ra: [1.1, 1.6], bend: -0.08 }, t); lampara(960, 640, 0.8, { shake: 1, glow: span(t, 66, 68) }, t);
  if (t > 68.3) smoke(1040, 600, 10, t, 0.8); if (t > 69.3) smoke(1040, 600, 16, t + 0.5, 0.9); });
// 18. el pozo se llena de luz dorada
shot(70.5, (t) => bgPozo(t), [1.0, 960, 540], [1.05, 960, 530], (t) => {
  smoke(1040, 800, 18, t, 0.9); PJ(900, TU, { turn: 0.3, ex: 'maravilla', la: [0.8, 0.6], ra: [0.8, 0.6], bend: -0.1 }, t); lampara(1040, FL - 20, 0.8, { glow: 1, shake: 0.4 }, t); lightBurst(1040, 700, span(t, 70.8, 73.2)); });
// 19. una cara del tamaño de una puerta, los ojos se abren
shot(73.6, (t) => { bgPozo(t); lightBurst(1100, 500, 0.4); }, [1.0, 960, 540], [1.08, 1050, 500], (t) => {
  const k = span(t, 73.6, 75.4); genio(1250, FL - 30, 1.15, { ex: t < 77.4 ? 'calma' : (t < 78.6 ? 'sorprendido' : 'feliz'), alpha: 0.4 + k * 0.6, la: 'down', ra: 'down', sleepy: t < 77.4 ? 1 : 0 }, t);
  PJ(560, TU, { turn: 0.6, ex: 'arriba', la: [0.5, 0.3], ra: [0.5, 0.3], bend: -0.12, tilt: -0.1 }, t, 0.85); lampara(1250, FL - 10, 0.7, { glow: 0.8 }, t);
  if (t > 75.6 && t < 77.4) tag('GRANDE COMO UNA PUERTA', 960, 180, popK(t, 75.7), '#e0a63a', 40); });
// 20. "Por fin. Llevo mil años esperando"
shot(80.6, (t) => { bgPozo(t); lightBurst(1100, 500, 0.35); }, [1.45, 1200, 330], [1.5, 1200, 320], (t) => {
  genio(1250, FL - 30, 1.15, { ex: t < 83 ? 'risa' : 'feliz', talk: btw(t, 80.7, 81.4) || btw(t, 83.2, 86.2), la: t < 83 ? 'up' : 'open', ra: t < 83 ? 'up' : 'open' }, t);
  if (t > 84.4) tag('1.000 AÑOS', 1200, 80, popK(t, 84.5), '#e0a63a', 40); });
// 21. es un genio, nació en la lámpara, cumple deseos
shot(86.5, (t) => { bgPozo(t); lightBurst(1100, 500, 0.3); }, [1.0, 960, 540], [1.05, 960, 530], (t) => {
  genio(1250, FL - 30, 1.15, { ex: 'contento', talk: btw(t, 86.6, 92), la: 'open', ra: t > 88.2 && t < 89.6 ? 'point' : 'open' }, t); lampara(1250, FL - 10, 0.7, { glow: 0.6 }, t);
  PJ(560, TU, { turn: 0.6, ex: 'maravilla', la: [0.4, 0.3], ra: [0.4, 0.3], tilt: -0.08 }, t, 0.85);
  if (t > 86.8) tag('GENIO', 1250, 120, popK(t, 86.8), '#e0a63a', 56); if (t > 89.8) kdText('★ DESEOS ★', 1250, 230, 50, '#fff0a0', { stroke: '#2a2030', sw: 10 }); });
// 22. le preguntas cuántos
shot(92.2, (t) => { bgPozo(t); lightBurst(1100, 500, 0.3); }, [1.9, 600, 560], [2.0, 600, 555], (t) => { PJ(560, TU, { turn: 0.6, ex: 'contento', talk: btw(t, 92.3, 93.5), la: [0.3, 0.3], ra: [1.2, 1.5] }, t, 0.85); });
// 23. el genio se queda pensando
shot(93.7, (t) => { bgPozo(t); lightBurst(1100, 500, 0.3); }, [1.5, 1220, 330], [1.55, 1220, 330], (t) => { genio(1250, FL - 30, 1.15, { ex: 'pensativo', la: 'down', ra: 'chin', tilt: 0.12 }, t); kdText('?', 1480, 180, 90, '#fff0a0', { stroke: '#2a2030', sw: 10 }); });
// 24. "No sé. Nunca nadie me pidió nada. Eres el primero."
shot(95.8, (t) => { bgPozo(t); lightBurst(1100, 500, 0.3); }, [1.0, 960, 540], [1.05, 960, 520], (t) => {
  genio(1250, FL - 30, 1.15, { ex: t < 99.3 ? 'confundido' : 'feliz', talk: btw(t, 95.9, 101), la: t < 99.3 ? 'shrug' : 'down', ra: t < 99.3 ? 'shrug' : 'point' }, t);
  PJ(560, TU, { turn: 0.6, ex: t < 99.4 ? 'neutral' : 'sorprendido', la: [0.3, 0.3], ra: [0.3, 0.3] }, t, 0.85); if (t > 99.5) tag('EL PRIMERO', 560, 220, popK(t, 99.5), '#e0453a', 50); });
// 25. el detalle que lo cambia todo
shot(101.0, (t) => { bgPozo(t); lightBurst(1100, 500, 0.3); }, [2.2, 580, 560], [2.6, 580, 560], (t) => { PJ(560, TU, { turn: 0.3, ex: 'sorprendido', la: [0.3, 0.3], ra: [0.3, 0.3] }, t, 0.85); });
// 26. en los cuentos: tres deseos y reglas
shot(103.3, (t) => bgPapel(t), [1, 960, 540], [1.05, 960, 540], (t) => {
  card(960, 520, 1000, 620, popK(t, 103.4), () => { kdText('EL CUENTO DEL GENIO', 0, -220, 52, '#6a2a1a'); kdText('★ ★ ★', 0, -110, 90, '#e0a020'); kdText('3 DESEOS', 0, -10, 70, '#2a2030');
    ['No enamorar', 'No revivir', 'No matar'].forEach((s, i) => { if (t > 105.6 + i * 0.4) kdText('• ' + s, 0, 90 + i * 60, 42, '#5a3a24'); }); }, '#fff6e0');
  cross(960, 520, 3.2, popK(t, 107.4)); if (t > 107.4) tag('ESTE GENIO NO TIENE REGLAS', 960, 960, popK(t, 107.4), '#e0453a', 46); });
// 27. no sabe nada
shot(110.9, (t) => { bgPozo(t); lightBurst(1100, 500, 0.3); }, [1.2, 1100, 470], [1.25, 1100, 460], (t) => {
  const b = t < 113 ? 0 : t < 115.4 ? 1 : 2; genio(1150, FL - 30, 1.15, { ex: 'confundido', la: b === 0 ? 'up' : 'shrug', ra: b === 0 ? 'chin' : 'shrug', tilt: Math.sin(t * 2) * 0.1 }, t);
  ['¿CUÁNTOS?', '¿QUÉ NO?', '¿DOBLE SENTIDO?'].forEach((s, i) => { if (b >= i) tag(s, [560, 1660, 1100][i], [300, 300, 140][i], popK(t, [111, 113.1, 115.5][i]), '#7a5ad0', 40); }); });
// 28. deseos infinitos
shot(118.9, (t) => bgOro(t), [1.2, 960, 540], [1.0, 960, 540], (t) => {
  bigText('DESEOS: ∞', 960, 400, popK(t, 119.0), '#ffffff', 150); if (t > 120.5) { genio(1500, FL + 200, 0.8, { ex: 'contento', la: 'open', ra: 'open' }, t); PJ(450, TU, { turn: 0.5, ex: 'maravilla', la: [2.3, 0.5], ra: [2.3, 0.5] }, t, 0.9); } });
// 29. ¿qué puede salir mal?
shot(123.6, (t) => { bgPozo(t); lightBurst(1100, 500, 0.3); }, [2.3, 600, 540], [2.5, 600, 540], (t) => { PJ(600, TU, { turn: 0.2, ex: 'burlon', la: [0.3, 0.3], ra: [0.3, 0.3], tilt: 0.06 }, t, 0.85); });
