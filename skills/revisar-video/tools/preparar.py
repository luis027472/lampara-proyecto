#!/usr/bin/env python3
"""Prepara el material de revisión de un video terminado.
Uso: python3 preparar.py VIDEO.mp4 SALIDA_DIR [--seg 10]
Genera en SALIDA_DIR:
  hojas/hoja_MMSS.png  -> 1 cuadro cada 0,5 s, en tramos de SEG segundos (con la hora en cada cuadro)
  cortes/corte_MMSS.png -> los 4 últimos cuadros antes de cada corte y los 4 primeros después
  quietos.txt          -> tramos donde la imagen no cambia (posible objeto trabado o render congelado)
  indice.json          -> lista de hojas y cortes con sus tiempos
"""
import json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

def run(cmd): return subprocess.run(cmd, capture_output=True, text=True)
def dur(v): return float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v]).stdout.strip())
def frame(v, t, w=480):
    import io
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', v, '-frames:v', '1', '-vf', f'scale={w}:-1', '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True)
    return Image.open(io.BytesIO(r.stdout)).convert('RGB')
def label(im, txt):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, 120, 26], fill=(0, 0, 0)); d.text((6, 5), txt, fill=(255, 255, 0)); return im
def mmss(t): return f'{int(t // 60):02d}{int(t % 60):02d}'
def sheet(ims, cols, path):
    w, h = ims[0].size; rows = (len(ims) + cols - 1) // cols
    S = Image.new('RGB', (w * cols, h * rows), (30, 30, 30))
    for i, im in enumerate(ims): S.paste(im, ((i % cols) * w, (i // cols) * h))
    S.save(path)

def main():
    v, out = sys.argv[1], sys.argv[2]; seg = float(sys.argv[sys.argv.index('--seg') + 1]) if '--seg' in sys.argv else 10.0
    os.makedirs(f'{out}/hojas', exist_ok=True); os.makedirs(f'{out}/cortes', exist_ok=True)
    D = dur(v); idx = {'duracion': D, 'hojas': [], 'cortes': []}
    t0 = 0.0
    while t0 < D - 0.05:
        ts = [t0 + k * 0.5 for k in range(int(seg * 2)) if t0 + k * 0.5 < D - 0.04]
        ims = [label(frame(v, t), f'{t:6.1f}s') for t in ts]
        p = f'{out}/hojas/hoja_{mmss(t0)}.png'; sheet(ims, 5, p); idx['hojas'].append({'archivo': p, 'desde': t0, 'hasta': ts[-1]}); t0 += seg
    # cortes de plano (detección de cambio de escena)
    r = run(['ffmpeg', '-v', 'info', '-i', v, '-vf', "select='gt(scene,0.28)',showinfo", '-f', 'null', '-'])
    cuts = []
    for line in r.stderr.splitlines():
        if 'pts_time:' in line:
            cuts.append(float(line.split('pts_time:')[1].split()[0]))
    for c in cuts:
        ts = [c - 4 / 30 + k / 30 for k in range(4)] + [c + k / 30 for k in range(4)]
        ims = [label(frame(v, max(0, t), 400), f'{t:6.2f}s') for t in ts]
        p = f'{out}/cortes/corte_{mmss(c)}_{int((c % 1) * 100):02d}.png'; sheet(ims, 4, p); idx['cortes'].append({'archivo': p, 'tiempo': c})
    # tramos quietos: diferencia casi nula entre cuadros seguidos durante más de 1,5 s
    r = run(['ffmpeg', '-v', 'info', '-i', v, '-vf', 'freezedetect=n=0.0015:d=1.5', '-map', '0:v:0', '-f', 'null', '-'])
    q = [l.split('] ')[-1] for l in r.stderr.splitlines() if 'freeze_' in l]
    open(f'{out}/quietos.txt', 'w').write('\n'.join(q) + '\n')
    json.dump(idx, open(f'{out}/indice.json', 'w'), indent=1)
    print(f"{len(idx['hojas'])} hojas, {len(cuts)} cortes, {len([l for l in q if 'freeze_start' in l])} tramos quietos -> {out}")
main()
