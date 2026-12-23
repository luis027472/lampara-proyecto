const ERA_LIST = S.map(([t0, , , , fn], i) => [t0, i + 1 < S.length ? S[i + 1][0] : DURATION, () => { DEFER_SHOT(i); }]);
function cuCamX(t) { let i = 0; while (i + 1 < S.length && S[i + 1][0] <= t) i++; const [t0, , c0, c1] = S[i], t1 = ERA_LIST[i][1], u = EZ.io(clamp((t - t0) / (t1 - t0))); return lerp(c0[1], c1[1], u); }
function DEFER_SHOT(i) { const [t0, bg, , , fn] = S[i];
  bg(TT);
  ctx.save(); const fl = ctx.createLinearGradient(0, 780, 0, 1250); fl.addColorStop(0, 'rgba(30,15,40,0)'); fl.addColorStop(1, 'rgba(30,15,40,0.2)'); ctx.fillStyle = fl; ctx.fillRect(-1000, 780, 4000, 900); ctx.restore();
  fn(TT); kdCaption(capAt(TT)); }
function lerpC(a, b, u) { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], u)).toString(16).padStart(2, '0')).join(''); }
const SHOT_LIST = S.map(([t0]) => [t0, '', '']);
const TIMELINE = { width: W, height: H, fps: FPS, bpm: BPM, duration: DURATION, frames: NFRAMES, loop: LOOP_T, safe: SAFE, format: 'beat-cut',
  shots: ERA_LIST.map(([t0, t1], i) => ({ id: i + 1, key: 's' + i, era: i, t0, t1, title: 'shot ' + i })), cuts: S.slice(1).map((s) => s[0]), morphs: [], cues: {}, acts: [{ name: 'all', role: 'build', t0: 0, t1: DURATION }], board: [], narration: [] };
window.TIMELINE = TIMELINE;
const CAPS = []; { let cur = []; for (const w of WORDS) { if (/^punto[.,]?$/i.test(w.w)) continue; cur.push(w); const txt = cur.map((x) => x.w).join(' '); if (cur.length === 3 || txt.length > 16 || /[.,:;?!]$/.test(w.w)) { CAPS.push({ t: txt, a: cur[0].s, e: cur[cur.length - 1].e }); cur = []; } } if (cur.length) CAPS.push({ t: cur.map((x) => x.w).join(' '), a: cur[0].s, e: cur[cur.length - 1].e }); }
for (const d of DLG) { const ws = DLG_TXT[d.id].split(' '); const n = Math.ceil(ws.length / 3); for (let i = 0; i < n; i++) CAPS.push({ t: ws.slice(i * 3, i * 3 + 3).join(' '), a: d.s + (d.e - d.s) * i / n, e: d.s + (d.e - d.s) * (i + 1) / n - 0.02 }); }
CAPS.sort((a, b) => a.a - b.a);
function capAt(t) { let lo = 0, hi = CAPS.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (CAPS[m].a - 0.05 <= t) { r = m; lo = m + 1; } else hi = m - 1; } return r < 0 || t > CAPS[r].e + 0.5 ? '' : CAPS[r].t; }
