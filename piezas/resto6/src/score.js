  to = 'm';
  const prog = [['F2', 'C3', 'A3'], ['D2', 'A2', 'F3'], ['A#1', 'F2', 'D3'], ['C2', 'G2', 'E3']];
  const OFF = 371.0; // tiempo global del inicio del bloque: la progresión de 8 s sigue donde terminó el primer minuto
  for (let i = Math.floor(OFF / 8); i * 8 - OFF < DURATION; i++) pad(Math.max(0, i * 8 - OFF), Math.min(DURATION, i * 8 - OFF + 8.2), prog[i % 4], 0.016, { type: 'triangle', cut: 900, att: 0.8, rel: 0.8 });
  for (let g = Math.ceil((OFF - 0.5) / (BEAT * 2)) * BEAT * 2 + 0.5; g - OFF < DURATION - 1; g += BEAT * 2) { const t = g - OFF, c = prog[Math.floor(g / 8) % 4]; pluck(t, nz(c[2]) * 2, 0.016, 0, 0.3, 2200, 0.25); }
  to = 's';
  // ---------- SFX (bus 's'): sintetizados, discretos ----------
  const SFXK = 1.0;
  const pop = (t, i = 0) => blip(t, 480 + (i % 3) * 60, 1250, 0.08, 0.16 * SFXK, i % 2 ? 0.25 : -0.25);
  const puffS = (t) => noiseHit(t, 0.18, 'lowpass', 800, 0.8, 0.08 * SFXK);
  const write = (t0, t1) => { sweep(t0, t1, 0.035 * SFXK, 2200, 3400); for (let t = t0; t < t1; t += 0.12) chime(t, [2637 + ((t * 100) % 7) * 120], 0.018 * SFXK); };
  [0.5, 5.0, 6.7, 7.65, 12.2, 16.4, 23.1, 24.6, 27.3, 29.9, 39.4, 40.7, 41.8, 44.1, 45.9, 48.5, 50.2, 51.4, 52.6, 57.7, 58.6, 70.8, 78.6].forEach((t, i) => pop(t, i));
  [7.6, 50.35, 51.55, 52.75].forEach((t) => blip(t, 300, 160, 0.14, 0.10 * SFXK));   // X
  sweep(4.5, 7.7, 0.03 * SFXK, 1200, 500);   // se apaga el dorado
  for (let k = 0; k < 18; k++) blip(18.6 + EZ.o3(k / 18) * 2.3, 1600 + k * 30, 1600 + k * 30, 0.03, 0.04 * SFXK);   // contador
  sweep(22.0, 23.6, 0.04 * SFXK, 900, 200);
  sub(57.5, 0.14 * SFXK); chime(57.55, [784, 1175], 0.06 * SFXK);
  chime(66.2, [1046.5, 1318.5, 1568], 0.06 * SFXK); chime(67.8, [2093, 2637], 0.05 * SFXK);
  write(72.05, 73.4); chime(73.45, [880, 1318.5, 1760], 0.07 * SFXK);
  sweep(74.5, 75.1, 0.05 * SFXK, 1400, 200);   // la lámpara se apaga
  for (let t = 75.6; t < 76.8; t += 0.3) noiseHit(t, 0.2, 'lowpass', 1200, 0.7, 0.05 * SFXK);   // arena
  [33.6, 77.0].forEach(puffS);
