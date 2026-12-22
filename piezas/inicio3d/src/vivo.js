// visual-pass: cámara viva sobre la cámara de cada plano (sin cambiar cortes ni encuadre base).
// - margen de 3 % para que el drift y las sacudidas nunca muestren el borde del plate
// - push-in extra en los planos que eran fijos (camellos 10.6 y time-lapse 37.8)
// - drift lento en todos los planos
// - micro sacudida en los impactos de techo y una sacudida de 3 cuadros en el CLANK
const VIVO_PUSH = { 10.6: 0.06, 37.8: 0.05, 42.9: 0.02, 46.0: 0.02 };
// primeros planos con la cabeza cerca del borde: conservan sólo su push-in propio (1.0→1.06 y 1.0→1.18)
const VIVO_FREE = { 24.0: 1, 58.6: 1 };
const VIVO_HITS = [[2.6, 7], [5.0, 6], [6.1, 6], [7.0, 6], [8.0, 6], [8.7, 6], [57.0, 14]];
function vivoShake(t) { let dx = 0, dy = 0;
  for (const [t0, a] of VIVO_HITS) { const v = t - t0; const d = a >= 10 ? 0.1 : 0.16; if (v < 0 || v > d) continue; const k = 1 - v / d;
    dx += Math.sin(v * 160 + t0) * a * k; dy += Math.cos(v * 190 + t0 * 3) * a * 0.8 * k; }
  return [dx, dy]; }
const _pieceCamVivo = pieceCam;
pieceCam = function (era, t) {
  const c = _pieceCamVivo(era, t); const [t0] = S[era], t1 = ERA_LIST[era][1], u = EZ.io(clamp((t - t0) / (t1 - t0)));
  if (VIVO_FREE[t0]) { const [sx, sy] = vivoShake(t); return { z: c.z, tx: c.tx + sx, ty: c.ty + sy }; }
  const f = 1.03 + (VIVO_PUSH[t0] ?? 0) * u;
  const dx = Math.sin(t * 0.37 + era * 1.7) * 9, dy = Math.cos(t * 0.29 + era) * 6;
  const [sx, sy] = vivoShake(t);
  return { z: c.z * f, tx: c.tx * f + 960 * (1 - f) + dx + sx, ty: c.ty * f + 540 * (1 - f) + dy + sy };
};
// caída con golpe: baja desde arriba, rebota y asienta (para las X)
const dropK = (t, t0, d = 0.35) => { const u = clamp((t - t0) / d); if (u <= 0) return [0, -80]; const b = u < 0.6 ? EZ.i2(u / 0.6) : 1 + Math.sin((u - 0.6) / 0.4 * Math.PI) * 0.12; return [Math.min(1, 0.4 + u), (1 - Math.min(1, b)) * -80 - (b > 1 ? (b - 1) * 60 : 0)]; };
