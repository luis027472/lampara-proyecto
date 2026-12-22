// Dimensión Espejo 3D: el fondo se pinta verde puro y luego se reemplaza por el render de Blender (chroma key).
function bgMirror(t) { ctx.fillStyle = '#00ff00'; ctx.fillRect(-2000, -1200, 6000, 3600); }
function mirrorCity(t, k = 1) { if (k > 0.05) { ctx.fillStyle = '#00ff00'; ctx.fillRect(-2000, -1200, 6000, 3600); } }
