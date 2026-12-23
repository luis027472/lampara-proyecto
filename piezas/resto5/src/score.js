  to = 'm';
  const prog = [['F2', 'C3', 'A3'], ['D2', 'A2', 'F3'], ['A#1', 'F2', 'D3'], ['C2', 'G2', 'E3']];
  const OFF = 299.5; // tiempo global del inicio del bloque: la progresión de 8 s sigue donde terminó el primer minuto
  for (let i = Math.floor(OFF / 8); i * 8 - OFF < DURATION; i++) pad(Math.max(0, i * 8 - OFF), Math.min(DURATION, i * 8 - OFF + 8.2), prog[i % 4], 0.016, { type: 'triangle', cut: 900, att: 0.8, rel: 0.8 });
  for (let g = Math.ceil((OFF - 0.5) / (BEAT * 2)) * BEAT * 2 + 0.5; g - OFF < DURATION - 1; g += BEAT * 2) { const t = g - OFF, c = prog[Math.floor(g / 8) % 4]; pluck(t, nz(c[2]) * 2, 0.016, 0, 0.3, 2200, 0.25); }
  to = 's';
  // ---------- SFX (bus 's'): sintetizados, discretos ----------
  const SFXK = 1.0;
  const pop = (t, i = 0) => blip(t, 480 + (i % 3) * 60, 1250, 0.08, 0.16 * SFXK, i % 2 ? 0.25 : -0.25);
  const puffS = (t) => noiseHit(t, 0.18, 'lowpass', 800, 0.8, 0.08 * SFXK);
  const write = (t0, t1) => { sweep(t0, t1, 0.035 * SFXK, 2200, 3400); for (let t = t0; t < t1; t += 0.12) chime(t, [2637 + ((t * 100) % 7) * 120], 0.018 * SFXK); };
  // grillos de noche en la azotea (muy suaves)
  [[0, 8.4], [12.0, 26.2], [54.5, 60.6], [68.4, 71.5]].forEach(([a, b]) => { for (let t = a + 0.2; t < b; t += 0.9) { blip(t, 4200, 4100, 0.03, 0.012 * SFXK, 0.6); blip(t + 0.08, 4200, 4100, 0.03, 0.012 * SFXK, 0.6); } });
  // carteles
  [5.4, 10.2, 15.6, 16.0, 21.7, 32.5, 37.0, 46.2, 47.2, 49.0, 51.6, 52.8, 56.4, 64.4].forEach((t, i) => pop(t, i));
  blip(8.8, 600, 900, 0.12, 0.10 * SFXK);   // "?"
  // reglas en humo
  write(23.5, 25.6); write(57.9, 59.8); write(69.9, 70.9); chime(25.7, [1046.5, 1568], 0.06 * SFXK); chime(59.9, [987.8, 1480], 0.06 * SFXK); chime(71.0, [880, 1318.5], 0.06 * SFXK);
  // el panadero tose y se apaga
  [27.7, 28.0, 28.3].forEach((t) => noiseHit(t, 0.12, 'bandpass', 600, 1.2, 0.06 * SFXK)); sweep(28.7, 29.5, 0.04 * SFXK, 1200, 300);
  // apariciones
  [29.9, 61.8, 66.1].forEach(puffS);
  // 38.4 chasquido; 39.8 vuelve (brillo)
  noiseHit(38.45, 0.05, 'highpass', 3500, 0.8, 0.24 * SFXK); chime(39.8, [1318.5, 1760, 2093], 0.08 * SFXK);
