  to = 'm';
  const prog = [['F2', 'C3', 'A3'], ['D2', 'A2', 'F3'], ['A#1', 'F2', 'D3'], ['C2', 'G2', 'E3']];
  const OFF = 253.0; // tiempo global del inicio del bloque: la progresión de 8 s sigue donde terminó el primer minuto
  for (let i = Math.floor(OFF / 8); i * 8 - OFF < DURATION; i++) pad(Math.max(0, i * 8 - OFF), Math.min(DURATION, i * 8 - OFF + 8.2), prog[i % 4], 0.016, { type: 'triangle', cut: 900, att: 0.8, rel: 0.8 });
  for (let g = Math.ceil((OFF - 0.5) / (BEAT * 2)) * BEAT * 2 + 0.5; g - OFF < DURATION - 1; g += BEAT * 2) { const t = g - OFF, c = prog[Math.floor(g / 8) % 4]; pluck(t, nz(c[2]) * 2, 0.016, 0, 0.3, 2200, 0.25); }
  to = 's';
  // ---------- SFX (bus 's'): sintetizados, discretos ----------
  const SFXK = 1.0;
  const pop = (t, i = 0) => blip(t, 480 + (i % 3) * 60, 1250, 0.08, 0.16 * SFXK, i % 2 ? 0.25 : -0.25);
  const puffS = (t) => noiseHit(t, 0.18, 'lowpass', 800, 0.8, 0.08 * SFXK);
  // 4.0 la lámpara tiembla y concede: brillo suave + chime "romántico"
  noiseHit(4.0, 1.5, 'bandpass', 900, 1.2, 0.04 * SFXK); chime(5.1, [1046.5, 1318.5, 1568], 0.08 * SFXK);
  // apariciones (puffs)
  [6.1, 9.6, 11.0, 12.0, 12.15, 12.3, 12.45, 12.6].forEach(puffS);
  // carteles
  [8.5, 12.1, 13.5, 14.7, 15.8, 16.9, 18.7, 20.0, 29.3, 32.1, 34.1, 39.7, 44.2].forEach((t, i) => pop(t, i));
  // corazones: pequeños "bling" de tanto en tanto
  [7.6, 10.0, 11.4, 22.0, 26.0, 31.0].forEach((t, i) => chime(t, [1760 + i * 60], 0.04 * SFXK));
  // 20.0 lloran (gemido descendente suave)
  sweep(20.0, 21.0, 0.04 * SFXK, 900, 500);
  // 34.1 peor: nota grave
  blip(34.1, 220, 140, 0.4, 0.10 * SFXK);
  // 37.7 chasquido del genio, corazones que se esfuman
  noiseHit(37.75, 0.05, 'highpass', 3500, 0.8, 0.26 * SFXK); sweep(37.9, 38.9, 0.08 * SFXK, 3200, 800); chime(37.95, [2093, 2637, 3136], 0.08 * SFXK);
  // 41.5 la sandalia vuela, 41.95 ¡PAF!
  sweep(41.5, 41.95, 0.06 * SFXK, 600, 1800); noiseHit(41.95, 0.12, 'bandpass', 1400, 1.0, 0.30 * SFXK); sub(41.96, 0.14 * SFXK);
