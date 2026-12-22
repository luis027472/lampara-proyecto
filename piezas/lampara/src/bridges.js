const ERA_BG = ERA_LIST.map(() => '#ffd98a');
function pieceCam(era, t) {
  const [t0, , c0, c1] = S[era], t1 = ERA_LIST[era][1], u = EZ.io(clamp((t - t0) / (t1 - t0)));
  const hx = 0, hy = 0;
  return camOf({ z: lerp(c0[0], c1[0], u), p: [lerp(c0[1], c1[1], u), lerp(c0[2], c1[2], u)], to: [960 + hx, 540 + hy] });
}
const BRIDGES = [];
