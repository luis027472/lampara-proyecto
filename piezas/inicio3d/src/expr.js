// Expresiones más vivas: ojos que se agrandan, pupilas chicas de pánico, temblor,
// boca de grito con dientes y lengua, sudor y líneas de tensión.
Object.assign(P2_EX, {
  panico:    { lid: 0, bIn: 1.15, bOut: -0.35, mouth: 'scream', big: 1.22, pup: 0.5, shake: 1, sweat: 1, lines: 1 },
  grito:     { lid: 0, bIn: 0.95, bOut: 0.2, mouth: 'scream', big: 1.15, pup: 0.6, shake: 0.6, sweat: 1 },
  susto:     { lid: 0, bIn: 1.0, bOut: 0.4, mouth: 'gasp', big: 1.25, pup: 0.55, lines: 1 },
  asombro:   { lid: 0, bIn: 0.9, bOut: 0.8, mouth: 'awe', big: 1.2, pup: 1.15, sparkle: 1 },
  boquiabierto: { lid: 0.05, bIn: 0.7, bOut: 0.7, mouth: 'drop', big: 1.12, pup: 0.85 },
  sonrisa:   { lid: 0.12, bIn: 0.3, bOut: 0.2, mouth: 'bigsmile', blush: 0.4, eyeSmile: 1 },
  escondido: { lid: 0.1, bIn: 1.1, bOut: -0.4, mouth: 'clench', big: 1.1, pup: 0.6, shake: 1, sweat: 1 },
});
p2Eye = (function (orig) {
  return function (x, y, sc, E, t, r, side) {
    const big = E.big ?? 1, sh = (E.shake ?? 0) * Math.sin(t * 47 + side) * 2.2;
    ctx.save(); ctx.translate(x + sh, y); ctx.scale(big, big);
    const E2 = E.pup && E.pup < 0.8 ? Object.assign({}, E, { small: 1 }) : E;
    if (E.pup && E.pup < 0.8 && !E.eyeSmile) {
      // ojo grande con pupila diminuta y temblorosa
      const rx = 24 * sc * (E._male ? 0.92 : 1), ry = E._male ? 23 : 30;
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = P2.ink; ctx.stroke();
      const ir = 9 * E.pup / 0.5 * 0.9, px = r * rx * 0.3 + Math.sin(t * 31) * 1.5, py = 2 + Math.cos(t * 27) * 1.2;
      ctx.beginPath(); ctx.arc(px, py, ir, 0, Math.PI * 2); ctx.fillStyle = '#120c10'; ctx.fill();
      ctx.beginPath(); ctx.arc(px - ir * 0.35, py - ir * 0.4, ir * 0.35, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
    } else {
      orig(0, 0, sc, E2, t, r, side);
      if (E.sparkle) { ctx.fillStyle = '#fff'; for (const [dx, dy, rr] of [[-6, -10, 6], [7, 6, 3]]) { ctx.beginPath(); ctx.arc(dx + r * 8, dy, rr, 0, Math.PI * 2); ctx.fill(); } }
    }
    ctx.restore();
  };
})(p2Eye);
p2Mouth = (function (orig) {
  return function (x, y, m, t, talk) {
    const inner = (w, h, up, teethTop, teethBot, tongue) => {
      ctx.beginPath(); ctx.moveTo(-w, up); ctx.bezierCurveTo(-w, up - 10, w, up - 10, w, up); ctx.bezierCurveTo(w * 1.05, up + h, -w * 1.05, up + h, -w, up); ctx.closePath();
      ctx.fillStyle = '#4a1420'; ctx.fill(); ctx.save(); ctx.clip();
      if (tongue) { ctx.beginPath(); ctx.ellipse(0, up + h * 0.85, w * 0.62, h * 0.38, 0, 0, Math.PI * 2); ctx.fillStyle = '#e8707a'; ctx.fill(); }
      ctx.fillStyle = '#fff'; if (teethTop) ctx.fillRect(-w, up - 12, w * 2, 12 + teethTop); if (teethBot) ctx.fillRect(-w, up + h - teethBot, w * 2, teethBot + 10);
      ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = P2.ink; ctx.lineJoin = 'round'; ctx.stroke(); };
    if (!talk && ['scream', 'gasp', 'awe', 'drop', 'bigsmile', 'clench'].includes(m)) {
      ctx.save(); ctx.translate(x, y);
      const v = Math.sin(t * 22) * 2;
      if (m === 'scream') inner(30 + v * 0.5, 62 + v, -6, 7, 0, 1);
      else if (m === 'gasp') inner(16, 34, 0, 0, 0, 1);
      else if (m === 'awe') inner(22, 40, -2, 5, 0, 1);
      else if (m === 'drop') inner(14, 48, 0, 0, 0, 1);
      else if (m === 'bigsmile') { ctx.beginPath(); ctx.moveTo(-32, -8); ctx.quadraticCurveTo(0, -2, 32, -8); ctx.quadraticCurveTo(0, 44, -32, -8); ctx.closePath(); ctx.fillStyle = '#4a1420'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-34, -16, 68, 16); ctx.beginPath(); ctx.ellipse(0, 26, 16, 10, 0, 0, Math.PI * 2); ctx.fillStyle = '#e8707a'; ctx.fill(); ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = P2.ink; ctx.stroke(); }
      else if (m === 'clench') { ctx.beginPath(); ctx.roundRect(-30, -10, 60, 26, 10); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30, 3); ctx.lineTo(30, 3); for (let k = -2; k <= 2; k++) { ctx.moveTo(k * 11, -10); ctx.lineTo(k * 11, 16); } ctx.stroke(); }
      ctx.restore(); return;
    }
    orig(x, y, m, t, talk);
  };
})(p2Mouth);
p2Head = (function (orig) {
  return function (C, st, t) {
    const E = P2_EX[st.ex || 'neutral'] || {}; const r = st.turn ?? 0, cx = r * HW * 0.38;
    orig(C, st, t);
    if (E.sweat) { const u = (t * 0.7) % 1; for (const [dx, ph] of [[1, 0], [-1, 0.5]]) { const k = (u + ph) % 1; ctx.save(); ctx.translate(cx + dx * HW * 0.82, -30 + k * 70); ctx.globalAlpha = 1 - k * 0.6; ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(13, 4, 0, 10); ctx.quadraticCurveTo(-13, 4, 0, -18); ctx.fillStyle = '#8fd3ff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = P2.ink; ctx.stroke(); ctx.restore(); } }
    if (E.lines) { ctx.save(); ctx.strokeStyle = 'rgba(70,60,120,0.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let k = 0; k < 4; k++) { const x = cx - 54 + k * 36; ctx.beginPath(); ctx.moveTo(x, -HH * 0.55); ctx.lineTo(x, -HH * 0.55 + 34); ctx.stroke(); } ctx.restore(); }
  };
})(p2Head);
