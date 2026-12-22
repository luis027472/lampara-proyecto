// Primeros planos: la cámara se acerca rápido a quien habla y vuelve. [inicio, fin, zoom, x, y]
const CLOSE = [
  [227.0, 229.2, 1.75, 640, 430],   // Strange pide ayuda
  [229.3, 230.4, 1.6, 1240, 450],   // la Maestra se ríe
  [230.5, 232.6, 1.75, 1240, 430],  // "Tus manos no son lo que está roto"
  [232.8, 234.0, 1.45, 640, 470],   // Strange en shock
];
const _pieceCamBase = pieceCam;
pieceCam = function (era, t) {
  let z = null, x, y;
  const base = _pieceCamBase(era, t);
  for (const [a, b, zz, xx, yy] of CLOSE) {
    if (t < a - 0.01 || t > b + 0.35) continue;
    const kin = EZ.io(clamp((t - a) / 0.3)), kout = 1 - EZ.io(clamp((t - b) / 0.35)), k = Math.min(kin, kout);
    z = zz; x = xx; y = yy; if (k <= 0) { z = null; continue; }
    const S0 = S[era]; return camOf({ z: lerp(S0[2][0], zz, k), p: [lerp(S0[2][1], xx, k), lerp(S0[2][2], yy, k)], to: [960, 540] });
  }
  return base;
};
