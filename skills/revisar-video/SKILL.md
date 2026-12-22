---
name: revisar-video
description: Revisión profesional de un video animado ANTES de entregarlo. Úsala siempre que termines de renderizar un video o un tramo para el usuario, o cuando pida revisar uno. Saca hojas de cuadros, los cortes de plano y los tramos quietos, y lanza agentes revisores en paralelo con una lista de errores comunes; se corrige y se vuelve a revisar hasta que no quede ningún error grave.
---

# Revisar video antes de entregar

El usuario exige calidad profesional: **nunca se entrega un video sin pasar esta revisión.**

## 1. Preparar el material
```bash
python3 .claude/skills/revisar-video/tools/preparar.py VIDEO.mp4 /ruta/scratchpad/rev --seg 10
```
Crea hojas de 20 cuadros por cada 10 s (uno cada 0,5 s), una tira por cada corte de plano (4 cuadros antes y 4 después) y `quietos.txt`.

## 2. Lanzar agentes revisores en paralelo
Un agente (`general-purpose`) por cada 20 s de video, todos en el mismo mensaje. A cada uno se le pasa:
- las rutas de sus hojas y de las tiras de cortes de su tramo (debe abrirlas con Read),
- el texto de la narración de ese tramo (con tiempos),
- la LISTA DE CONTROL de abajo, completa,
- el formato de respuesta.

Respuesta pedida a cada agente (solo esto, sin rodeos):
```
ERROR | tiempo (s) | gravedad (grave/medio/leve) | qué se ve | arreglo sugerido
```
y "SIN ERRORES" si no encuentra nada. Que no invente: solo lo que se ve en las imágenes.

## 3. Lista de control
**Personajes**
1. Dos personajes encimados o uno atravesando a otro (cabezas o cuerpos superpuestos de forma rara).
2. Personaje cortado por el borde del cuadro sin intención (media cabeza afuera, pies cortados en plano general).
3. Personaje tapado por los subtítulos o tapando lo importante.
4. Personaje flotando (pies que no tocan el piso) o hundido en el piso / atravesando objetos 3D.
5. Escala incoherente con el fondo (más grande que una puerta, más chico que una tinaja).
6. Objetos que debería sostener y no están en la mano (sacos, palas, comida, monedas): la mano tiene que tocar el objeto.
7. Expresión que no coincide con lo que dice la narración (sonríe en algo triste, boca hablando cuando nadie habla).
8. Ropa, peinado o colores que cambian entre planos sin motivo (continuidad).
9. Personajes que caminan (regla del canal: aparecen o saltan, no caminan).

**Movimiento y cortes**
10. Algo que queda trabado o congelado (revisar `quietos.txt` y las tiras de corte): un animal o persona que se detiene en el borde y el plano corta.
11. Acción que empieza y no termina antes del corte (un objeto cayendo que desaparece, un camello a medio cruzar).
12. Saltos raros entre dos cuadros seguidos (algo aparece o desaparece sin transición).
13. Corte de plano que repite exactamente el mismo encuadre (salto feo).

**Imagen y texto**
14. Textos o carteles cortados, superpuestos, con faltas de ortografía o en otro idioma.
15. Cuadros negros, vacíos o con el fondo sin cargar.
16. Objetos 2D (monedas, efectos) que tapan caras en momentos clave.
17. El dibujo no muestra lo que dice la narración en ese momento (desincronización mayor a 1 s).

## 4. Corregir y repetir
- Juntar los informes, descartar duplicados y lo que no se confirme al mirar el cuadro.
- Corregir TODO lo grave y lo medio. Lo leve, si es rápido.
- Volver a renderizar solo los tramos tocados y repetir los pasos 1–3 sobre ellos.
- Recién cuando una ronda vuelve sin errores graves ni medios, se entrega.

## 5. Al entregar
Decir en una línea cuántas rondas de revisión hubo y qué se corrigió. Si algo leve quedó, decirlo.

## Reglas para evitar errores desde el código (motor de piezas)
- **Agarrar cosas:** usar `inHand(side, C, draw)` (en `integ.js`): dibuja el objeto en la posición real de la mano (`P2_HANDS`) y vuelve a dibujar la mano encima.
- **Separación:** al ubicar personajes con `who()`, dejar al menos 0,8 m entre ellos en el mundo y revisar que no se crucen en pantalla.
- **Animales/objetos que cruzan:** calcular su velocidad para que salgan del cuadro (o se detengan con intención) antes del corte.
