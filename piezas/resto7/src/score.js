  to = 'm';
  const prog = [['F2', 'C3', 'A3'], ['D2', 'A2', 'F3'], ['A#1', 'F2', 'D3'], ['C2', 'G2', 'E3']];
  const OFF = 451.5; // tiempo global del inicio del bloque: la progresión de 8 s sigue donde terminó el primer minuto
  for (let i = Math.floor(OFF / 8); i * 8 - OFF < DURATION; i++) pad(Math.max(0, i * 8 - OFF), Math.min(DURATION, i * 8 - OFF + 8.2), prog[i % 4], 0.016, { type: 'triangle', cut: 900, att: 0.8, rel: 0.8 });
  for (let g = Math.ceil((OFF - 0.5) / (BEAT * 2)) * BEAT * 2 + 0.5; g - OFF < DURATION - 1; g += BEAT * 2) { const t = g - OFF, c = prog[Math.floor(g / 8) % 4]; pluck(t, nz(c[2]) * 2, 0.016, 0, 0.3, 2200, 0.25); }
  to = 's';
  // ---------- SFX (bus 's'): sintetizados, discretos ----------
  const SFXK = 1.0;
  const pop = (t, i = 0) => blip(t, 480 + (i % 3) * 60, 1250, 0.08, 0.16 * SFXK, i % 2 ? 0.25 : -0.25);
  const puffS = (t) => noiseHit(t, 0.18, 'lowpass', 800, 0.8, 0.08 * SFXK);
  const write = (t0, t1) => { sweep(t0, t1, 0.035 * SFXK, 2200, 3400); for (let t = t0; t < t1; t += 0.12) chime(t, [2637 + ((t * 100) % 7) * 120], 0.018 * SFXK); };
  for (let k = 0; k < 14; k++) blip(0.3 + EZ.o3(k / 14) * 1.2, 1500 + k * 40, 1500 + k * 40, 0.03, 0.04 * SFXK);
  [1.3, 3.9, 5.2, 6.86, 7.6, 7.8, 16.3, 21.6, 25.9, 28.7, 30.8, 38.3, 39.0].forEach((t, i) => pop(t, i));
  [2.6, 3.0, 3.4, 3.8, 4.1, 4.3].forEach(puffS);
  [9.22, 10.94, 12.7, 14.42].forEach((t) => { noiseHit(t, 0.14, 'bandpass', 3000, 1.5, 0.06 * SFXK); pop(t); });
  [17.0, 17.5, 18.0, 18.5].forEach((t) => noiseHit(t, 0.12, 'lowpass', 1500, 0.8, 0.07 * SFXK));
  sweep(24.1, 24.5, 0.06 * SFXK, 800, 2400); blip(24.2, 300, 160, 0.14, 0.10 * SFXK);
  write(33.6, 35.8);
  chime(39.3, [523.25, 784, 1046.5], 0.08 * SFXK);
