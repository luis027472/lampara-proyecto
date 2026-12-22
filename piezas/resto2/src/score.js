  to = 'm';
  const prog = [['F2', 'C3', 'A3'], ['D2', 'A2', 'F3'], ['A#1', 'F2', 'D3'], ['C2', 'G2', 'E3']];
  const OFF = 124.5; // tiempo global del inicio del bloque: la progresión de 8 s sigue donde terminó el primer minuto
  for (let i = Math.floor(OFF / 8); i * 8 - OFF < DURATION; i++) pad(Math.max(0, i * 8 - OFF), Math.min(DURATION, i * 8 - OFF + 8.2), prog[i % 4], 0.016, { type: 'triangle', cut: 900, att: 0.8, rel: 0.8 });
  for (let g = Math.ceil((OFF - 0.5) / (BEAT * 2)) * BEAT * 2 + 0.5; g - OFF < DURATION - 1; g += BEAT * 2) { const t = g - OFF, c = prog[Math.floor(g / 8) % 4]; pluck(t, nz(c[2]) * 2, 0.016, 0, 0.3, 2200, 0.25); }
  to = 's';
  // ---------- SFX (bus 's'): sintetizados, sin assets externos ----------
  const SFXK = 1.0;
  const rnd = (k) => { const x = Math.sin(k * 91.7) * 43758.5; return x - Math.floor(x); };
  const pop = (t, i = 0) => blip(t, 480 + (i % 3) * 60, 1250, 0.08, 0.16 * SFXK, i % 2 ? 0.25 : -0.25);
  const roof = (t, v = 1) => { sub(t, 0.32 * v * SFXK); noiseHit(t, 0.28, 'lowpass', 420, 0.8, 0.30 * v * SFXK, 0, 0.15); noiseHit(t + 0.02, 0.16, 'bandpass', 2200, 1.2, 0.10 * v * SFXK, 0.3); chime(t + 0.01, [1480, 2217], 0.05 * v * SFXK); };
  // carteles
  [4.4, 14.0, 17.75, 18.75, 19.6, 24.1, 48.7, 50.1, 51.6, 59.4].forEach((t, i) => pop(t, i));
  // 7.8–9.6 el genio asiente (chime feliz); 10.9 chasquido de dedos
  chime(8.0, [1046.5, 1318.5, 1568], 0.08 * SFXK); noiseHit(10.9, 0.05, 'highpass', 3500, 0.8, 0.30 * SFXK); blip(10.9, 1800, 900, 0.06, 0.12 * SFXK); chime(10.95, [2093, 2637, 3136], 0.10 * SFXK);
  // 11.7–21: lluvia de monedas (tintineos) que crece y sigue de noche
  for (let k = 0, t = 11.8; t < 21.0; k++, t += 0.06 + rnd(k) * 0.08) { const v = Math.min(1, (t - 11.7) / 1.5) * (t > 14.9 ? 0.8 : 1); chime(t, [2600 + rnd(k + 3) * 1800, 4200 + rnd(k + 5) * 1500], 0.018 * v * SFXK, rnd(k + 7) * 1.6 - 0.8); }
  // 14.0 la moneda en la cabeza: ¡PLONK!
  blip(14.0, 520, 260, 0.12, 0.22 * SFXK); chime(14.02, [1318.5, 1975], 0.08 * SFXK);
  // techo, carro y el pozo enterrado
  roof(17.75, 1.0); roof(18.75, 1.1); noiseHit(18.78, 0.2, 'bandpass', 700, 1.2, 0.14 * SFXK); noiseHit(19.7, 1.2, 'lowpass', 500, 0.7, 0.10 * SFXK, 0, 0, 200);
  // 21.0 amanece (pad brillante suave); 29.1 y 32.0 los precios (ding de caja)
  chime(21.1, [784, 1175, 1568], 0.06 * SFXK); [29.1, 32.0].forEach((t, i) => { chime(t, [1568 + i * 200, 2093 + i * 300], 0.12 * SFXK); noiseHit(t, 0.05, 'highpass', 3000, 0.8, 0.10 * SFXK); });
  // 34.1–36.9 el valor se desploma (barrido descendente); 35.9 "VALOR: 0"
  sweep(34.1, 36.9, 0.06 * SFXK, 2400, 300); blip(35.9, 400, 200, 0.18, 0.14 * SFXK);
  // 39.0 los vecinos aparecen tristes (puffs)
  [39.0, 39.15, 39.3, 39.45].forEach((t) => noiseHit(t, 0.18, 'lowpass', 800, 0.8, 0.08 * SFXK));
  // 44.1 el oro desaparece: chasquido + barrido brillante
  noiseHit(43.95, 0.05, 'highpass', 3500, 0.8, 0.26 * SFXK); sweep(44.1, 45.0, 0.12 * SFXK, 4000, 600); chime(44.15, [2093, 2637, 3136, 4186], 0.10 * SFXK);
  // anillos, corona, diente: brillo que se apaga
  [48.9, 50.4, 51.9].forEach((t, i) => { chime(t, [2637 - i * 200, 3520 - i * 260], 0.08 * SFXK, -0.3 + i * 0.3); sweep(t, t + 0.4, 0.04 * SFXK, 3000, 1200); });
