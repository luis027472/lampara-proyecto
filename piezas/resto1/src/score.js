  to = 'm';
  const prog = [['F2', 'C3', 'A3'], ['D2', 'A2', 'F3'], ['A#1', 'F2', 'D3'], ['C2', 'G2', 'E3']];
  const OFF = 62.7; // tiempo global del inicio del bloque: la progresión de 8 s sigue donde terminó el primer minuto
  for (let i = Math.floor(OFF / 8); i * 8 - OFF < DURATION; i++) pad(Math.max(0, i * 8 - OFF), Math.min(DURATION, i * 8 - OFF + 8.2), prog[i % 4], 0.016, { type: 'triangle', cut: 900, att: 0.8, rel: 0.8 });
  for (let g = Math.ceil((OFF - 0.5) / (BEAT * 2)) * BEAT * 2 + 0.5; g - OFF < DURATION - 1; g += BEAT * 2) { const t = g - OFF, c = prog[Math.floor(g / 8) % 4]; pluck(t, nz(c[2]) * 2, 0.016, 0, 0.3, 2200, 0.25); }
  to = 's';
  // ---------- SFX (bus 's'): sintetizados, sin assets externos ----------
  const SFXK = 1.0;
  const rnd = (k) => { const x = Math.sin(k * 91.7) * 43758.5; return x - Math.floor(x); };
  // 0.3–1.75: frotar con la manga (roce de tela rítmico); 1.9: brillo de "una vez"
  for (let t = 0.35; t < 1.75; t += 0.175) noiseHit(t, 0.14, 'bandpass', 1600 + rnd(t * 9) * 500, 1.4, 0.10 * SFXK, 0.1, 0, 900);
  chime(1.95, [2093, 3136, 4186], 0.10 * SFXK, 0.2);
  // 3.4–7.8: la lámpara tiembla (traqueteo metálico + zumbido grave que crece)
  for (let k = 0, t = 3.4; t < 7.8; k++, t += 0.06 + rnd(k) * 0.03) { const v = Math.min(1, (t - 3.4) / 1.5); noiseHit(t, 0.04, 'bandpass', 2600 + rnd(k + 2) * 1800, 3, 0.05 * v * SFXK, rnd(k + 4) * 0.6 - 0.3); }
  drone(3.4, 10.9, 55, 0.05 * SFXK, { att: 2.5 });
  // 5.6 y 6.6: sale humo (soplidos de ruido que suben)
  sweep(5.4, 6.4, 0.14 * SFXK, 300, 2400); sweep(6.4, 7.8, 0.17 * SFXK, 250, 3000);
  // 8.0–10.4: el pozo se llena de luz (subida brillante)
  riser(8.0, 10.6, 0.05 * SFXK); chime(10.6, [1046.5, 1568, 2093], 0.10 * SFXK);
  // 10.9–12.7: la cara se forma del humo (whoosh largo + campanas)
  sweep(10.9, 12.6, 0.12 * SFXK, 200, 1800); chime(12.7, [784, 1046.5, 1318.5, 1568], 0.14 * SFXK);
  // 14.7–15.3: los ojos parpadean (tres blips suaves)
  [14.75, 14.95, 15.15].forEach((t, i) => blip(t, 900 + i * 120, 1400 + i * 120, 0.05, 0.08 * SFXK));
  // tarjetas y carteles: pop
  [2.0, 13.0, 21.8, 24.1, 27.1, 36.8, 40.7, 48.4, 50.4, 52.8, 56.3].forEach((t, i) => blip(t, 480 + (i % 3) * 60, 1250, 0.08, 0.16 * SFXK, (i % 2 ? 0.25 : -0.25)));
  // 31.4: "?"; 44.7: la X cae con golpe sobre el cuento
  blip(31.4, 700, 1300, 0.12, 0.12 * SFXK); noiseHit(44.7, 0.11, 'lowpass', 900, 1, 0.30 * SFXK); sub(44.7, 0.14 * SFXK);
  // 57.6: el genio y tú aparecen (puff + chime)
  noiseHit(57.6, 0.3, 'lowpass', 700, 0.8, 0.18 * SFXK, 0, 0.2); chime(57.7, [1046.5, 1318.5, 1568, 2093], 0.14 * SFXK);
