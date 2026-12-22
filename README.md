# ¿Y si fueras el primer humano en frotar la lámpara mágica?

Proyecto completo del video del canal **Destino raro**: fondos 3D en Blender (estilo caricatura) con personajes 2D animados en código.

**Rama:** `main`

## Estructura

```
lampara-proyecto/
├── README.md
├── video/
│   ├── lampara_completo.mp4          video completo (8:11), versión fondos pintados
│   └── lampara_primer_minuto_3d.mp4  primer minuto en el estilo nuevo 3D + 2D
├── guion/
│   ├── lampara_magica.md             guion
│   └── lampara_voz.txt               texto exacto de la locución
├── voz/
│   └── voz_lampara.mp3               locución completa (voz "Francisco")
├── blender/
│   ├── scripts/
│   │   ├── pueblo3d.py               calle del pueblo, 10 planos
│   │   ├── escenas.py                mercado, casa y pozo (SCENE=...)
│   │   ├── lampara_bg.py             fondos del video completo
│   │   └── render_lampara.sh         render de los fondos del video completo
│   └── blend/                        escenas guardadas, se abren en Blender 4.0
│       ├── pueblo3d.blend  mercado.blend  casa.blend  pozo.blend
│       └── lampara2d_*.blend         escenas del video completo
├── piezas/
│   ├── lampara/                      animación del video completo (código + fondos)
│   └── inicio3d/                     primer minuto 3D: código, planos renderizados (assets/), subtítulos (words.js)
├── styles/kinder/                   style del motor de animación usado por las piezas
└── skills/
    ├── blender-fondos/               método de fondos 3D + personajes 2D
    ├── revisar-video/                revisión con agentes antes de entregar
    └── animate/                      motor de animación (build, still, export)
```

## Cómo se arma

1. **Fondos:** `SCENE=pozo blender -b --python blender/scripts/escenas.py -- piezas/inicio3d/assets`
   (Eevee, Blender 4.0; `NORENDER=1` no renderiza, `SAVE_BLEND=x.blend` guarda la escena).
2. **Animación:** desde la raíz del repo (el style `kinder` está en `styles/kinder/`):
   ```bash
   node skills/animate/tools/build.mjs piezas/inicio3d
   node skills/animate/tools/still.mjs piezas/inicio3d 30 still.png --scale 0.5
   node skills/animate/tools/export.mjs piezas/inicio3d --from 0 --to 1880 --workers 4 --no-mux --no-audio
   ```
3. **Voz:** `piezas/inicio3d/voice/voice.wav` son los primeros 62,7 s de `voz/voz_lampara.mp3`; se une a los cuadros con ffmpeg.
4. **Revisión:** `python3 skills/revisar-video/tools/preparar.py video.mp4 salida/` y seguir `skills/revisar-video/SKILL.md`.

Los `.mp4` y `.blend` se guardan con **Git LFS**.
