  to = 'm';
  const prog = [['F2', 'C3', 'A3'], ['D2', 'A2', 'F3'], ['A#1', 'F2', 'D3'], ['C2', 'G2', 'E3']];
  const OFF = 185.5; // tiempo global del inicio del bloque: la progresión de 8 s sigue donde terminó el primer minuto
  for (let i = Math.floor(OFF / 8); i * 8 - OFF < DURATION; i++) pad(Math.max(0, i * 8 - OFF), Math.min(DURATION, i * 8 - OFF + 8.2), prog[i % 4], 0.016, { type: 'triangle', cut: 900, att: 0.8, rel: 0.8 });
  for (let g = Math.ceil((OFF - 0.5) / (BEAT * 2)) * BEAT * 2 + 0.5; g - OFF < DURATION - 1; g += BEAT * 2) { const t = g - OFF, c = prog[Math.floor(g / 8) % 4]; pluck(t, nz(c[2]) * 2, 0.016, 0, 0.3, 2200, 0.25); }
  to = 's';
  // ---------- SFX (bus 's'): sintetizados, discretos ----------
  const SFXK = 1.0;
  const pop = (t, i = 0) => blip(t, 480 + (i % 3) * 60, 1250, 0.08, 0.16 * SFXK, i % 2 ? 0.25 : -0.25);
  const puffS = (t) => noiseHit(t, 0.18, 'lowpass', 800, 0.8, 0.08 * SFXK);
  // palabras sobre el papel (lápiz)
  [1.4, 2.8, 3.8, 4.3].forEach((t, i) => { noiseHit(t, 0.12, 'bandpass', 3000, 1.5, 0.06 * SFXK); pop(t, i); });
  // la casa aparece
  puffS(6.2); sub(6.25, 0.18 * SFXK); chime(6.3, [784, 1175], 0.06 * SFXK);
  // carteles
  [7.6, 8.4, 9.3, 12.8, 13.8, 15.0, 17.6, 22.7, 28.0, 49.6, 51.3, 53.3, 54.4, 56.6, 62.1, 64.3, 66.4].forEach((t, i) => pop(t, i));
  // leche al balde
  for (let t = 12.0; t < 15.6; t += 0.45) noiseHit(t, 0.1, 'bandpass', 900, 2, 0.04 * SFXK);
  // funciona: check
  chime(16.6, [1046.5, 1568], 0.08 * SFXK); chime(53.2, [1046.5, 1568], 0.07 * SFXK); blip(54.3, 300, 160, 0.16, 0.12 * SFXK);
  // vecinos asoman, fila, pedidos, camello, guardias
  [21.3, 21.8, 41.4, 59.4, 60.6, 60.8].forEach(puffS); for (let i = 0; i < 6; i++) puffS(25.9 + i * 0.18);
  [29.5, 32.0, 34.4].forEach((t, i) => pop(t, i));
  [39.2, 39.5, 39.8].forEach((t, i) => chime(t, [1318.5 + i * 200], 0.06 * SFXK));
  for (let i = 0; i < 3; i++) blip(42.9 + i * 0.6, 220, 160, 0.2, 0.07 * SFXK);
  // lluvia del pastor (ruido suave) que crece
  noiseHit(45.6, 6.4, 'bandpass', 2500, 0.6, 0.035 * SFXK, 0, 0, 1.5);
  sweep(56.5, 57.3, 0.05 * SFXK, 1800, 600);
  sub(59.4, 0.16 * SFXK);
