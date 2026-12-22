  to = 'm';
  const prog = [['F2', 'C3', 'A3'], ['D2', 'A2', 'F3'], ['A#1', 'F2', 'D3'], ['C2', 'G2', 'E3']];
  for (let t = 0, i = 0; t < DURATION; t += 8, i++) pad(t, Math.min(DURATION, t + 8.2), prog[i % 4], 0.016, { type: 'triangle', cut: 900, att: 0.8, rel: 0.8 });
  for (let t = 0.5; t < DURATION - 1; t += BEAT * 2) { const c = prog[Math.floor(t / 8) % 4]; pluck(t, nz(c[2]) * 2, 0.016, 0, 0.3, 2200, 0.25); }
  to = 's';
  // ---------- SFX (bus 's'): sintetizados, sin assets externos ----------
  const SFXK = 1.0;   // nivel general de los SFX (compensa el -12 dB y el sidechain del export)
  const rnd = (k) => { const x = Math.sin(k * 91.7) * 43758.5; return x - Math.floor(x); };
  // 0–9 s: cama suave de monedas (tintineos agudos al azar)
  for (let k = 0, t = 0.15; t < 9.0; k++, t += 0.09 + rnd(k) * 0.12) chime(t, [2600 + rnd(k + 3) * 1800, 4200 + rnd(k + 5) * 1500], 0.022 * SFXK, rnd(k + 7) * 1.6 - 0.8);
  // golpes de monedas contra los techos
  const roof = (t, v = 1) => { sub(t, 0.32 * v * SFXK); noiseHit(t, 0.28, 'lowpass', 420, 0.8, 0.30 * v * SFXK, 0, 0.15); noiseHit(t + 0.02, 0.16, 'bandpass', 2200, 1.2, 0.10 * v * SFXK, 0.3); chime(t + 0.01, [1480, 2217], 0.05 * v * SFXK); };
  [2.6, 5.0, 6.1, 7.0, 8.0, 8.7].forEach((t, i) => roof(t, 0.85 + (i % 3) * 0.1));
  // 12.6: la moneda que cae sobre el carro
  chime(12.6, [2637, 3520, 5274], 0.16 * SFXK, 0.2); noiseHit(12.6, 0.05, 'highpass', 4000, 0.7, 0.10 * SFXK);
  // 15.9: aparece el genio
  sweep(15.25, 15.9, 0.16 * SFXK, 300, 4200); chime(15.9, [1046.5, 1318.5, 1568, 2093], 0.16 * SFXK);
  // 27.8: flash; 28.0: card "HACE 4.000 AÑOS"
  sweep(27.4, 27.8, 0.18 * SFXK, 500, 6500); blip(28.0, 520, 880, 0.12, 0.20 * SFXK); noiseHit(28.0, 0.12, 'lowpass', 600, 0.8, 0.18 * SFXK);
  // íconos que aparecen y sus X
  [32.6, 33.6, 34.6].forEach((t, i) => blip(t, 480 + i * 60, 1250 + i * 120, 0.08, 0.22 * SFXK, -0.4 + i * 0.4));
  const xHit = (t, pan = 0) => { noiseHit(t, 0.11, 'lowpass', 900, 1, 0.30 * SFXK, pan); sub(t, 0.14 * SFXK); };
  [33.2, 34.2, 35.2].forEach((t, i) => xHit(t, -0.4 + i * 0.4));
  // montaje del sol: pops de aparición; 41.45 dátiles
  [37.8, 38.55, 39.3, 40.05].forEach((t, i) => { blip(t, 650, 1400, 0.07, 0.18 * SFXK, i % 2 ? 0.3 : -0.3); noiseHit(t, 0.12, 'bandpass', 1800, 1, 0.06 * SFXK); });
  blip(41.45, 420, 300, 0.09, 0.14 * SFXK, 0.2); noiseHit(41.47, 0.06, 'bandpass', 1400, 2, 0.08 * SFXK, 0.2);
  // 48.6: X de la cabra
  xHit(48.6, 0.2);
  // 53.4–54.2: soga bajando (roce + crujidos)
  sweep(53.4, 54.2, 0.07 * SFXK, 1600, 500);
  for (let t = 53.45; t < 54.2; t += 0.13) noiseHit(t, 0.05, 'bandpass', 900 + rnd(t * 10) * 500, 4, 0.05 * SFXK, 0.1);
  // paladas en la arena
  [54.85, 55.56, 56.28].forEach((t) => { noiseHit(t, 0.22, 'bandpass', 1100, 1.4, 0.26 * SFXK, -0.1, 0, 280); noiseHit(t + 0.05, 0.3, 'highpass', 2500, 0.6, 0.07 * SFXK, 0.2); sub(t, 0.10 * SFXK); });
  // 57.0: ¡CLANK! metálico (el más fuerte del minuto)
  chime(57.0, [1250, 1873, 2617, 3511, 4419], 0.42 * SFXK, 0); noiseHit(57.0, 0.09, 'highpass', 3200, 0.7, 0.45 * SFXK, 0, 0.3); sub(57.0, 0.3 * SFXK);
  // 58.6–59.2: brillo suave de la lámpara
  [58.6, 58.75, 58.9, 59.05, 59.2].forEach((t, i) => chime(t, [2093 * (1 + i * 0.12), 3136 * (1 + i * 0.08)], 0.04 * SFXK, -0.5 + i * 0.25));
