---
name: blender-fondos
description: Fondos 3D en Blender (estilo caricatura) con personajes 2D encima. Usar cuando se pida un fondo, escenario o plano en 3D para un video del canal, o mezclar 3D cerca y 2D lejos.
---

# Fondos 3D caricatura + personajes 2D

Método usado en el video de la lámpara. Blender 4.0 sin pantalla (`blender -b`), motor **Eevee**.

## Requisitos
```bash
apt-get install -y blender libegl1 libgl1-mesa-dri libegl-mesa0
```
Cycles no sirve aquí (sin denoiser OIDN): usar Eevee.

## Estilo (obligatorio)
- 3D **caricatura**, no realista: colores lisos, sin texturas de relieve, sin bruma.
- Bordes redondeados (bevel), formas simples, luz suave y pareja.
- Sol cálido suave (energía ~5, ángulo 8°), luz de relleno, cielo Nishita a 25°.
- Color management Filmic "Medium Contrast", exposición ~ -0.15.

## Archivos
| Script | Qué arma |
|---|---|
| `bg3d/full3d/pueblo3d.py` | Calle del pueblo, 10 planos (`plate0..9.png`, `front5.png`, `cams.json`) |
| `bg3d/full3d/escenas.py` | `SCENE=mercado|casa|pozo` → `{scene}{i}.png`, `{scene}_cams.json` |
| `bg3d/lampara_bg.py` | Fondos 2D-pintados antiguos del video completo |

Uso:
```bash
blender -b --python bg3d/full3d/pueblo3d.py -- SALIDA [planos ej. 7,8,9]
SCENE=pozo blender -b --python bg3d/full3d/escenas.py -- SALIDA
```
Variables: `NORENDER=1` no renderiza; `SAVE_BLEND=/ruta/x.blend` guarda la escena.

## Cómo se une con los personajes 2D
1. Cada plano se renderiza estático a 1920×1080 y se exporta la matriz inversa de la cámara (`cams.json`).
2. En JS, `proj(i, [x,y,z])` proyecta un punto del mundo a la pantalla: `f = lens/36*1920`, `x = 960 + px/d*f`, `y = 540 - py/d*f`; píxeles por metro = `f/d`.
3. Los personajes 2D se dibujan con `who(i, C, estado, t, x, y, altura, k, z)` en su punto del piso, con escala real (1,6 m), sombra proyectada, sombreado y sombra de contacto (`integ.js`).
4. Objetos que tapan a personajes (carro, mesa): capa `front` con material holdout y fondo transparente.
5. Planos con cielo: render con fondo transparente; el cielo y lo muy lejano (dunas, ciudad) se dibuja en 2D (`sky2d`) con parallax. **Cerca 3D, lejos 2D.**
6. Movimiento de cámara: zoom 2D sobre la imagen.

## Errores comunes
- Personaje parado sobre un objeto: buscar un punto de piso libre con `proj` y revisar el cuadro.
- La cámara dentro de una pared: renderiza un color plano borroso.
- Objetos que no deben verse en un plano: `hide_render` solo para ese plano.
- Siempre pasar la skill `revisar-video` antes de entregar.
