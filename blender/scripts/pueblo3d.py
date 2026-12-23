# Calle del pueblo 3D detallada (atardecer) para fondos con personajes 2D encima.
# Uso: blender -b --python pueblo3d.py -- OUT_DIR [solo_plano]
# Escribe plateN.png, frontN.png (si hay capa frontal) y cams.json (cámara de cada plano para ubicar los 2D).
import bpy, math, sys, random, json

import os as _os
def RENDER():
    if not _os.environ.get('NORENDER'): bpy.ops.render.render(write_still=True)
from mathutils import Vector
argv = sys.argv[sys.argv.index('--') + 1:]
OUT = argv[0]
ONLY = set(int(v) for v in argv[1].split(',')) if len(argv) > 1 else None
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'BLENDER_EEVEE'
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1920, 1080, 100
ee = sc.eevee
ee.taa_render_samples = 32
ee.use_gtao = True; ee.gtao_distance = 1.2; ee.gtao_factor = 1.3
ee.use_soft_shadows = True; ee.shadow_cascade_size = '4096'; ee.shadow_cube_size = '1024'
ee.use_bloom = True; ee.bloom_intensity = 0.06; ee.bloom_threshold = 0.9
ee.use_volumetric_lights = False; ee.use_volumetric_shadows = True; ee.volumetric_tile_size = '4'; ee.volumetric_end = 80
sc.view_settings.view_transform = 'Filmic'; sc.view_settings.look = 'Medium Contrast'; sc.view_settings.exposure = -0.15

# cielo de atardecer
world = bpy.data.worlds.new('w'); sc.world = world; world.use_nodes = True
nt = world.node_tree; bg = nt.nodes['Background']
skyn = nt.nodes.new('ShaderNodeTexSky'); skyn.sky_type = 'NISHITA'
skyn.sun_elevation = math.radians(25); skyn.sun_rotation = math.radians(200); skyn.air_density = 2.2; skyn.dust_density = 4.0; skyn.ozone_density = 2.0
nt.links.new(skyn.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = 0.6
vol = nt.nodes.new('ShaderNodeVolumePrincipled'); vol.inputs['Density'].default_value = 0.0025; vol.inputs['Color'].default_value = (1.0, 0.7, 0.4, 1)
pass

def hexc(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)
MATS = {}
def M(name, h, rough=0.7, emit=0, metal=0):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*hexc(h), 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = (*hexc(h), 1); b.inputs['Emission Strength'].default_value = emit
    MATS[name] = m; return m
def smooth(o):
    for p in o.data.polygons: p.use_smooth = True
def bev(o, w):
    md = o.modifiers.new('b', 'BEVEL'); md.width = w; md.segments = 3; md.limit_method = 'ANGLE'
def put(o, m): o.data.materials.append(m); return o
def box(x, y, z, sx, sy, sz, m, bv=0.04, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=(x, y, z), rotation=rot); o = bpy.context.object
    o.scale = (sx / 2, sy / 2, sz / 2); bpy.ops.object.transform_apply(scale=True)
    if bv: bev(o, bv)
    return put(o, m)
def cyl(x, y, z, r, h, m, rot=(0, 0, 0), v=24):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=h, location=(x, y, z), rotation=rot); o = bpy.context.object; smooth(o); bev(o, min(0.02, r * 0.3)); return put(o, m)
def sph(x, y, z, r, m, s=(1, 1, 1), seg=24):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=r, location=(x, y, z)); o = bpy.context.object; o.scale = s; smooth(o); return put(o, m)
def cone(x, y, z, r1, r2, h, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cone_add(vertices=20, radius1=r1, radius2=r2, depth=h, location=(x, y, z), rotation=rot); o = bpy.context.object; smooth(o); return put(o, m)

def TEX(name, h1, h2, scale=3.0, rough=0.85, bump=0.25, kind='noise', bscale=None):
    if name in MATS: return MATS[name]
    a = [int(h1.lstrip('#')[i:i+2], 16) for i in (0, 2, 4)]; b = [int(h2.lstrip('#')[i:i+2], 16) for i in (0, 2, 4)]
    return M(name, '#%02x%02x%02x' % tuple((x + y) // 2 for x, y in zip(a, b)), rough=0.6)
def TEX_REAL(name, h1, h2, scale=3.0, rough=0.85, bump=0.25, kind='noise', bscale=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value = rough
    tc = nt.nodes.new('ShaderNodeTexCoord')
    if kind == 'wood':
        tx = nt.nodes.new('ShaderNodeTexWave'); tx.wave_type = 'BANDS'; tx.inputs['Scale'].default_value = scale; tx.inputs['Distortion'].default_value = 6; tx.inputs['Detail'].default_value = 3
    else:
        tx = nt.nodes.new('ShaderNodeTexNoise'); tx.inputs['Scale'].default_value = scale; tx.inputs['Detail'].default_value = 6; tx.inputs['Roughness'].default_value = 0.6
    nt.links.new(tc.outputs['Object'], tx.inputs['Vector'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].color = (*hexc(h1), 1); ramp.color_ramp.elements[1].color = (*hexc(h2), 1)
    ramp.color_ramp.elements[0].position = 0.35; ramp.color_ramp.elements[1].position = 0.7
    nt.links.new(tx.outputs['Fac'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Base Color'])
    tb = nt.nodes.new('ShaderNodeTexNoise'); tb.inputs['Scale'].default_value = bscale or scale * 4; tb.inputs['Detail'].default_value = 8
    nt.links.new(tc.outputs['Object'], tb.inputs['Vector'])
    bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = 0.05
    nt.links.new(tb.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m
ADOBE = [TEX('ad1', '#e3b984', '#f0cf9c'), TEX('ad2', '#d2a26c', '#e4b783'), TEX('ad3', '#ead0a4', '#f6e0b8'), TEX('ad4', '#cf9262', '#e0a878'), TEX('ad5', '#e4ac80', '#f0c096')]
_ADOBE_OLD = [M('ad1x', '#e9c38f'), M('ad2', '#dcae78'), M('ad3', '#f0d3a4'), M('ad4', '#d79b6a'), M('ad5', '#eab58a')]
WOOD = TEX('wood', '#5e361c', '#8a5430', 6, 0.6, 0.15, 'wood'); WOODL = TEX('woodl', '#94602f', '#bf8a52', 5, 0.6, 0.15, 'wood'); DARK = M('dark', '#3a2216', 0.9)
SHUT = [M('sh1', '#2f6fa8', 0.5), M('sh2', '#3a9a8a', 0.5), M('sh3', '#c8553a', 0.5)]
CLOTH = [M('c1', '#d64b3c', 0.8), M('c2', '#e2a23c', 0.8), M('c3', '#2f8f8a', 0.8), M('c4', '#6a4a8a', 0.8), M('c5', '#f4f1ea', 0.8)]
CLAY = TEX('clay', '#b3542a', '#d26a38', 4, 0.7, 0.1); SAND = TEX('sand', '#dcb07a', '#efca94', 0.6, 0.95, 0.5, bscale=9); STONE = TEX('stone', '#a88a68', '#c7aa86', 5, 0.9, 0.4)
WARM = M('lamp', '#ffb34a', 0.4, emit=14)

# suelo y calle
box(0, 20, -0.1, 60, 80, 0.2, SAND, bv=0)
for i in range(220):
    x = random.uniform(-3.2, 3.2); y = random.uniform(-4, 34)
    sph(x, y, 0.0, random.uniform(0.08, 0.22), STONE, s=(1, random.uniform(0.6, 1), 0.25), seg=10)
for i in range(60):  # huellas / matas
    x = random.choice([-1, 1]) * random.uniform(3.2, 3.8); y = random.uniform(-3, 32)
    sph(x, y, 0.05, random.uniform(0.12, 0.25), M('mata', '#7a9a4a', 0.8), s=(1, 1, 0.6), seg=10)

def window(x, y, z, side, w=0.7, h=0.9):
    # side: +1 la fachada mira a +x, -1 mira a -x, 0 mira a -y
    sh = random.choice(SHUT)
    if side == 0:
        box(x, y - 0.02, z, w, 0.1, h, DARK, bv=0.01); box(x, y - 0.08, z - h / 2 - 0.06, w + 0.2, 0.2, 0.08, WOODL, bv=0.01)
        box(x - w / 2 - 0.16, y - 0.1, z, 0.28, 0.04, h, sh, bv=0.01); box(x + w / 2 + 0.16, y - 0.1, z, 0.28, 0.04, h, sh, bv=0.01)
    else:
        box(x + side * 0.02, y, z, 0.1, w, h, DARK, bv=0.01); box(x + side * 0.08, y, z - h / 2 - 0.06, 0.2, w + 0.2, 0.08, WOODL, bv=0.01)
        box(x + side * 0.1, y - w / 2 - 0.16, z, 0.04, 0.28, h, sh, bv=0.01); box(x + side * 0.1, y + w / 2 + 0.16, z, 0.04, 0.28, h, sh, bv=0.01)
def jar(x, y, k=1.0):
    sph(x, y, 0.27 * k, 0.26 * k, CLAY, s=(1, 1, 1.12)); cyl(x, y, 0.55 * k, 0.1 * k, 0.14 * k, CLAY)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.12 * k, minor_radius=0.03 * k, location=(x, y, 0.62 * k)); o = bpy.context.object; smooth(o); put(o, CLAY)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.255 * k, minor_radius=0.018 * k, location=(x, y, 0.36 * k)); o = bpy.context.object; smooth(o); put(o, M('franja', '#f2e2c0', 0.6))
def house(cx, cy, w, d, h, side, door=True, dome=False):
    m = random.choice(ADOBE)
    box(cx, cy, h / 2, w, d, h, m, bv=0.12)
    box(cx, cy, h + 0.15, w + 0.1, d + 0.1, 0.3, m, bv=0.06)  # parapeto
    fx = cx + side * w / 2  # fachada
    # vigas salientes
    for k in range(int(d / 0.7)):
        cyl(fx + side * 0.15, cy - d / 2 + 0.4 + k * 0.7, h - 0.35, 0.07, 0.5, WOOD, rot=(0, math.pi / 2, 0))
    if door:
        dy = cy + random.uniform(-d * 0.2, d * 0.2)
        box(fx + side * 0.02, dy, 1.0, 0.12, 1.1, 2.0, M('door' + str(random.randint(0, 2)), random.choice(['#6a3a22', '#2f5fa8', '#7a5a2a']), 0.6), bv=0.03)
        box(fx + side * 0.06, dy, 2.1, 0.16, 1.4, 0.18, WOODL, bv=0.02)
        for k2 in range(4): box(fx + side * 0.085, dy - 0.41 + k2 * 0.275, 1.0, 0.02, 0.012, 1.9, DARK, bv=0)
        for k2 in range(6): sph(fx + side * 0.09, dy + (-0.4 if k2 % 2 else 0.4), 0.5 + (k2 // 2) * 0.55, 0.03, M('clavo', '#3a3a40', 0.3, metal=0.8), seg=8)
        box(fx + side * 0.3, dy, 0.08, 0.6, 1.3, 0.16, STONE, bv=0.03)
        sph(fx + side * 0.25, dy + 0.75, 0.3, 0.26, CLAY, s=(1, 1, 1.15)); cyl(fx + side * 0.25, dy + 0.75, 0.6, 0.1, 0.12, CLAY)
        if random.random() < 0.6:  # farol
            cyl(fx + side * 0.25, dy - 0.75, 2.3, 0.015, 0.3, DARK); sph(fx + side * 0.25, dy - 0.75, 2.1, 0.1, WARM, s=(1, 1, 1.3))
    for k in range(max(1, int(d / 2.2))):
        wy = cy - d / 2 + 1.1 + k * 2.2
        if abs(wy - cy) > 0.9 or not door: window(fx, wy, 1.6 if h < 4 else 1.5, side)
        if h > 4: window(fx, wy, 3.4, side, 0.6, 0.8)
    if random.random() < 0.55:  # toldo
        c = random.choice(CLOTH); ay = cy + random.uniform(-d * 0.25, d * 0.25)
        box(fx + side * 0.6, ay, 2.45, 1.2, 1.8, 0.06, c, bv=0.01, rot=(0, side * math.radians(-18), 0))
        for sd in (-1, 1): cyl(fx + side * 1.15, ay + sd * 0.85, 1.2, 0.04, 2.4, WOOD)
    if dome: sph(cx, cy, h + 0.3, min(w, d) * 0.38, M('domo', '#f4ecd8', 0.6), s=(1, 1, 0.8))
    # cosas en la azotea
    if random.random() < 0.5: box(cx + random.uniform(-0.5, 0.5), cy, h + 0.6, 0.8, 0.8, 0.6, m, bv=0.05)
    # tinajas/cajones al pie
    for k in range(random.randint(1, 3)):
        yy = cy + random.uniform(-d / 2 + 0.3, d / 2 - 0.3)
        if random.random() < 0.5: box(fx + side * 0.45, yy, 0.22, 0.45, 0.45, 0.44, WOODL, bv=0.02)
        else: jar(fx + side * 0.4, yy, 1.0)

HOUSES = []
for sd in (-1, 1):
    y = -4.0
    while y < 30:
        d = random.uniform(3.0, 5.0); w = random.uniform(4, 6); h = random.choice([3.2, 3.6, 4.6, 5.2])
        house(sd * (3.6 + w / 2), y + d / 2, w, d, h, -sd, dome=random.random() < 0.25)
        HOUSES.append((sd, y, d, h)); y += d + random.uniform(0.0, 0.5)
# casa del protagonista al fondo de la calle
CASA_Y = 31.0
box(0, CASA_Y + 2.5, 2.4, 7.2, 5, 4.8, M('casa', '#f0cfa0'), bv=0.12)
box(0, CASA_Y + 2.5, 4.95, 7.3, 5.1, 0.3, M('casa', '#f0cfa0'), bv=0.06)
sph(1.6, CASA_Y + 2.5, 5.1, 1.4, M('domo2', '#3f8fb0', 0.4), s=(1, 1, 0.9))
cone(1.6, CASA_Y + 2.5, 6.6, 0.12, 0.0, 0.5, M('oro', '#e2a23c', 0.3, metal=0.6))
box(0, CASA_Y - 0.02, 1.1, 1.3, 0.12, 2.2, M('puerta', '#2f5fa8', 0.5), bv=0.03)
box(0, CASA_Y - 0.06, 2.3, 1.7, 0.16, 0.22, WOODL, bv=0.02)
for sd in (-1, 1):
    window(sd * 2.3, CASA_Y, 1.7, 0); window(sd * 2.3, CASA_Y, 3.6, 0, 0.6, 0.8)
    sph(sd * 1.1, CASA_Y - 0.4, 0.3, 0.28, CLAY, s=(1, 1, 1.1))
    cyl(sd * 1.1, CASA_Y - 0.4, 0.62, 0.11, 0.12, CLAY)
    cyl(sd * 0.9, CASA_Y - 0.25, 2.6, 0.015, 0.3, DARK); sph(sd * 0.9, CASA_Y - 0.25, 2.4, 0.11, WARM, s=(1, 1, 1.3))
for k in range(9): cyl(-3.0 + k * 0.75, CASA_Y - 0.15, 4.35, 0.07, 0.5, WOOD, rot=(math.pi / 2, 0, 0))
# cuerdas con ropa entre casas
for (y0, z0) in [(6.5, 3.6), (14.0, 3.9), (22.0, 3.7)]:
    bpy.ops.curve.primitive_bezier_curve_add(location=(0, y0, z0)); cu = bpy.context.object
    cu.data.bevel_depth = 0.012; pts = cu.data.splines[0].bezier_points
    pts[0].co = (-3.6, 0, 0); pts[1].co = (3.6, 0, 0); pts[0].handle_right = (-1.2, 0, -0.6); pts[1].handle_left = (1.2, 0, -0.6)
    pts[0].handle_left = (-4, 0, 0); pts[1].handle_right = (4, 0, 0); cu.data.materials.append(DARK)
    for k in range(5):
        x = -2.4 + k * 1.2; sag = -0.45 * (1 - (x / 3.6) ** 2)
        box(x, y0, z0 + sag - 0.32, 0.55, 0.03, 0.6, random.choice(CLOTH), bv=0.005)
# palmeras
def palm(x, y, hh=5.5):
    for k in range(9):
        z = k * hh / 9; cyl(x + 0.04 * k * k / 9, y, z + hh / 18, 0.17 - k * 0.008, hh / 9 + 0.02, M('tronco', '#8a6238', 0.9))
    tx = x + 0.36; tz = hh
    leaf = M('hoja', '#3f8f3a', 0.55); leaf2 = M('hoja2', '#5aa84a', 0.55)
    for k in range(10):
        a = k / 10 * math.pi * 2 + 0.2; px, py, pz = tx, y, tz; pitch = math.radians(12 - (k % 3) * 10)
        for sgm in range(4):
            L = 0.62 - sgm * 0.08; dx = math.cos(a) * math.cos(pitch) * L; dy = math.sin(a) * math.cos(pitch) * L; dz = math.sin(pitch) * L
            o = sph(px + dx / 2, py + dy / 2, pz + dz / 2, 1.0, leaf if k % 2 else leaf2, s=(L * 0.62, 0.3 - sgm * 0.05, 0.025), seg=16)
            o.rotation_euler = (0, -pitch, a)
            px, py, pz = px + dx * 0.9, py + dy * 0.9, pz + dz * 0.9; pitch -= math.radians(24)
    for k in range(5): sph(tx + 0.13 * math.cos(k * 1.3), y + 0.13 * math.sin(k * 1.3), tz - 0.18, 0.11, M('coco', '#6a4a22', 0.7))
for (x, y, hh) in [(-3.0, 2.0, 6.0), (3.1, 9.5, 5.2), (-3.1, 18.0, 6.4), (3.0, 26.0, 5.6), (-4.2, 29.5, 7.0)]:
    palm(x, y, hh)
# carro del mercado (capa frontal en el plano 5)
CART = []
def keep(o): CART.append(o); return o
cxp, cyp = 1.6, 8.0
keep(box(cxp, cyp, 0.75, 1.3, 2.0, 0.12, WOODL, bv=0.02))
for sd in (-1, 1): keep(box(cxp + sd * 0.62, cyp, 0.95, 0.06, 2.0, 0.35, WOODL, bv=0.01))
keep(box(cxp, cyp - 0.98, 0.95, 1.3, 0.06, 0.35, WOODL, bv=0.01))
for sd in (-1, 1):
    keep(cyl(cxp + sd * 0.72, cyp + 0.2, 0.42, 0.42, 0.1, WOOD, rot=(0, math.pi / 2, 0), v=32))
    keep(cyl(cxp + sd * 0.78, cyp + 0.2, 0.42, 0.08, 0.14, DARK, rot=(0, math.pi / 2, 0)))
keep(cyl(cxp, cyp - 1.4, 0.7, 0.04, 1.4, WOOD, rot=(math.radians(80), 0, 0)))
for k in range(9):
    keep(sph(cxp - 0.4 + (k % 3) * 0.4, cyp - 0.6 + (k // 3) * 0.5, 0.92, 0.17, M('mel' + str(k % 3), ['#f2c23a', '#7bbf5a', '#e0402f'][k % 3], 0.5)))
# sacos y canastas
for k in range(6):
    x = random.choice([-1, 1]) * 2.8; y = random.uniform(1, 24)
    sph(x, y, 0.3, 0.3, M('saco', '#c9a46a', 0.9), s=(1, 1, 1.2))
# dunas al fondo
for k in range(7):
    sph(-30 + k * 10, 70 + random.uniform(-5, 5), -3, 14, M('duna', '#e9b874', 0.95), s=(1.6, 1, 0.45), seg=32)

# luces
sun_d = bpy.data.lights.new('sol', 'SUN'); sun_d.energy = 5.2; sun_d.color = (1.0, 0.84, 0.66); sun_d.angle = math.radians(8); sun_d.use_contact_shadow = True
sun = bpy.data.objects.new('sol', sun_d); sc.collection.objects.link(sun); sun.rotation_euler = (math.radians(72), 0, math.radians(-38))
fill_d = bpy.data.lights.new('rel', 'SUN'); fill_d.energy = 1.6; fill_d.color = (0.55, 0.65, 1.0); fill_d.use_shadow = False
fill = bpy.data.objects.new('rel', fill_d); sc.collection.objects.link(fill); fill.rotation_euler = (math.radians(-50), 0, math.radians(150))

# PUEBLO_NIGHT=1: noche (cielo azul oscuro, luna fría, luces cálidas en ventanas) y una azotea en primer plano
if _os.environ.get('PUEBLO_NIGHT'):
    skyn.sun_elevation = math.radians(-4); bg.inputs[1].default_value = 0.0
    sk2 = nt.nodes.new('ShaderNodeRGB'); sk2.outputs[0].default_value = (0.035, 0.05, 0.13, 1); nt.links.new(sk2.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = 1.0
    sun_d.energy = 0.9; sun_d.color = (0.62, 0.72, 1.0); sun.rotation_euler = (math.radians(55), 0, math.radians(30)); fill_d.energy = 0.35
    sc.view_settings.exposure = 0.3
    TER = TEX('terraza', '#d8b48a', '#c49e74', scale=2.0); PAR = TEX('parapeto', '#e6c49a', '#cfa880', scale=2.0)
    box(0.0, 6.0, 1.6, 4.6, 6.0, 3.2, TER, bv=0.05)                    # azotea (techo plano a 3.2 m) en x -2.3..2.3, y 3..9
    box(0.0, 8.9, 3.45, 4.6, 0.22, 0.5, PAR, bv=0.03)                  # parapeto del fondo
    box(2.2, 6.0, 3.45, 0.22, 6.0, 0.5, PAR, bv=0.03)                  # parapeto lateral
    for k, (x, y) in enumerate([(1.7, 8.2), (-1.8, 8.3)]): jar(x, y, 1.1) if False else cyl(x, y, 3.2 + 0.3, 0.25, 0.6, M('vasija' + str(k), '#b8643a', 0.7))
    for k, (x, y, z) in enumerate([(3.0, 12.0, 2.0), (-3.0, 26.0, 2.2), (3.2, 22.0, 1.8), (-3.1, 9.0, 1.9), (2.9, 30.0, 2.4)]):
        ld = bpy.data.lights.new('ven' + str(k), 'POINT'); ld.energy = 140; ld.color = (1.0, 0.62, 0.3); ld.shadow_soft_size = 0.4
        lo = bpy.data.objects.new('ven' + str(k), ld); sc.collection.objects.link(lo); lo.location = (x, y, z)
    ld = bpy.data.lights.new('farol', 'POINT'); ld.energy = 60; ld.color = (1.0, 0.7, 0.4); lo = bpy.data.objects.new('farol', ld); sc.collection.objects.link(lo); lo.location = (1.6, 7.6, 4.6)

camd = bpy.data.cameras.new('cam'); camd.sensor_fit = 'HORIZONTAL'; camd.sensor_width = 36
cam = bpy.data.objects.new('cam', camd); sc.collection.objects.link(cam); sc.camera = cam
SHOTS = [  # (posición, mira a, lente, f-stop o None)
    ((0.0, -7.0, 7.0), (0.0, 16.0, 2.0), 22, None),          # 0 general alto
    ((-0.6, 3.2, 3.6), (-4.0, 8.0, 4.2), 30, None),          # 1 techo de cerca
    ((0.4, -4.5, 1.1), (0.0, 16.0, 3.2), 20, None),          # 2 calle desde abajo
    ((0.0, 2.0, 1.5), (0.0, 12.0, 1.3), 30, 4.0),            # 3 gente
    ((3.2, 13.5, 1.4), (-3.0, 13.5, 1.6), 26, None),           # 4 de costado (camellos)
    ((1.7, 4.6, 0.75), (1.6, 8.0, 0.6), 30, 3.0),            # 5 carro
    ((0.0, 18.0, 1.3), (0.0, 31.0, 5.5), 24, None),          # 6 casa y cielo
    ((1.2, 11.0, 1.5), (-3.6, 16.5, 1.7), 26, None),         # 7 casa del Jeque (puerta)
    ((-1.0, 26.0, 1.2), (0.4, 31.0, 4.6), 30, None),         # 8 genio de cerca, desde abajo
    ((-0.6, 31.0, 1.6), (-1.2, 27.0, 1.35), 34, 3.0),        # 9 el protagonista de frente
]
if _os.environ.get('PUEBLO_SHOTS'): SHOTS = [tuple(tuple(v) if isinstance(v, list) else v for v in x) for x in json.loads(_os.environ['PUEBLO_SHOTS'])]
def aim(loc, at):
    cam.location = loc; d = Vector(at) - Vector(loc); cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
hold = bpy.data.materials.new('hold'); hold.use_nodes = True; hn = hold.node_tree
hn.nodes.clear(); o_ = hn.nodes.new('ShaderNodeOutputMaterial'); h_ = hn.nodes.new('ShaderNodeHoldout'); hn.links.new(h_.outputs[0], o_.inputs[0])
info = []
for i, (loc, at, lens, fs) in enumerate(SHOTS):
    aim(loc, at); camd.lens = lens
    camd.dof.use_dof = fs is not None
    if fs: camd.dof.aperture_fstop = fs; camd.dof.focus_distance = (Vector(at) - Vector(loc)).length
    bpy.context.view_layer.update()
    mw = cam.matrix_world.inverted()
    info.append({'inv': [list(r) for r in mw], 'lens': lens, 'sw': 36})
    if ONLY is not None and i not in ONLY: continue
    sky2 = i in (0, 6, 8) and not _os.environ.get('PUEBLO_SHOTS')
    for o in bpy.data.objects:
        if o.type == 'MESH' and o.data.materials and o.data.materials[0].name == 'duna': o.hide_render = sky2
    sc.render.film_transparent = sky2; sc.render.filepath = f'{OUT}/plate{i}.png'; RENDER()
json.dump(info, open(f'{OUT}/cams.json', 'w'))
# capa frontal: el carro (plano 5)
if (ONLY is None or 5 in ONLY) and not _os.environ.get('PUEBLO_SHOTS'):
    aim(*SHOTS[5][:2]); camd.lens = SHOTS[5][2]
    for o in bpy.data.objects:
        if o.type in ('MESH', 'CURVE') and o not in CART:
            o.data.materials.clear(); o.data.materials.append(hold)
    sc.render.film_transparent = True; sc.render.filepath = f'{OUT}/front5.png'; RENDER()

if _os.environ.get('SAVE_BLEND'): bpy.ops.wm.save_as_mainfile(filepath=_os.environ['SAVE_BLEND'])
