# Escenarios 3D extra (mercado, casa, pozo) con los mismos materiales y luz del pueblo.
# Uso: SCENE=mercado blender -b --python escenas.py -- OUT_DIR
# Escribe <scene>N.png (con cielo transparente donde haga falta), <scene>_frontN.png y <scene>_cams.json.
import os, sys, math, json, random
import bpy

import os as _os
def RENDER():
    if not _os.environ.get('NORENDER'): bpy.ops.render.render(write_still=True)
from mathutils import Vector
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'pueblo3d.py')).read()
exec(src[:src.index('# suelo y calle')])
exec(src[src.index('def window('):src.index('HOUSES = []')])
exec(src[src.index('def palm('):src.index('for (x, y, hh) in')])
SCENE = os.environ.get('SCENE', 'mercado')
random.seed({'mercado': 11, 'casa': 12, 'pozo': 13}[SCENE])
FRONT = {}

def sun_light(energy=4.2, col=(1.0, 0.84, 0.66), rot=(60, 0, -38), contact=True):
    d = bpy.data.lights.new('sol', 'SUN'); d.energy = energy; d.color = col; d.angle = math.radians(8); d.use_contact_shadow = contact
    o = bpy.data.objects.new('sol', d); sc.collection.objects.link(o); o.rotation_euler = tuple(math.radians(a) for a in rot); return o
def fill_light(energy=1.6):
    d = bpy.data.lights.new('rel', 'SUN'); d.energy = energy; d.color = (0.55, 0.65, 1.0); d.use_shadow = False
    o = bpy.data.objects.new('rel', d); sc.collection.objects.link(o); o.rotation_euler = (math.radians(-50), 0, math.radians(150))
def point(loc, energy, col, size=0.2):
    d = bpy.data.lights.new('p', 'POINT'); d.energy = energy; d.color = col; d.shadow_soft_size = size
    o = bpy.data.objects.new('p', d); sc.collection.objects.link(o); o.location = loc
def spot(loc, rot, energy, col, size_deg=30, blend=0.4):
    d = bpy.data.lights.new('s', 'SPOT'); d.energy = energy; d.color = col; d.spot_size = math.radians(size_deg); d.spot_blend = blend; d.shadow_soft_size = 0.3
    o = bpy.data.objects.new('s', d); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = tuple(math.radians(a) for a in rot)
def dates_pile(x, y, z, n=40, r=0.35):
    dm = M('datil', '#5a2a14', 0.35)
    for k in range(n):
        a = random.uniform(0, 6.28); rr = random.uniform(0, r) * (1 - k / n * 0.5); zz = z + (1 - rr / r) * r * 0.6
        sph(x + math.cos(a) * rr, y + math.sin(a) * rr, zz, 0.045, dm, s=(1, 1, 1.5), seg=10)
def basket(x, y, k=1.0, fill=None):
    bm = TEX('canasta', '#a87a3c', '#d2a25a', 12, 0.8, 0.4, 'wood')
    cyl(x, y, 0.18 * k, 0.26 * k, 0.36 * k, bm)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.26 * k, minor_radius=0.03 * k, location=(x, y, 0.36 * k)); o = bpy.context.object; smooth(o); put(o, bm)
    if fill: sph(x, y, 0.36 * k, 0.24 * k, M('rell' + fill, fill, 0.5), s=(1, 1, 0.45))
def sack3(x, y, k=1.0, rot=0):
    o = sph(x, y, 0.32 * k, 0.32 * k, TEX('saco', '#b8935a', '#d6b47a', 8, 0.95, 0.5), s=(1, 0.8, 1.05)); o.rotation_euler = (0, 0, rot)
    cone(x, y, 0.68 * k, 0.12 * k, 0.05 * k, 0.12 * k, TEX('saco', '#b8935a', '#d6b47a', 8, 0.95, 0.5))
def stall(x, y, rot, cols, goods):
    e = bpy.data.objects.new('puesto', None); sc.collection.objects.link(e)
    objs = []
    def add(o): objs.append(o); return o
    for (dx, dy) in [(-1.1, -0.6), (1.1, -0.6), (-1.1, 0.6), (1.1, 0.6)]:
        add(cyl(dx, dy, 1.25, 0.06, 2.5, WOOD))
    add(box(0, 0, 0.75, 2.3, 1.3, 0.1, WOODL, bv=0.02))
    add(box(0, 0, 0.4, 2.2, 1.2, 0.7, TEX('tela', '#c84a3a', '#a83a2c', 3, 0.9, 0.1), bv=0.02))
    for k in range(6):  # toldo a rayas
        add(box(-1.25 + k * 0.5 + 0.25, 0, 2.55, 0.5, 1.6, 0.05, M('toldo' + cols[k % 2], cols[k % 2], 0.85), bv=0.005, rot=(math.radians(-12), 0, 0)))
    for g in goods: add(g())
    for o in objs:
        o.location = (o.location.x * math.cos(rot) - o.location.y * math.sin(rot) + x, o.location.x * math.sin(rot) + o.location.y * math.cos(rot) + y, o.location.z)
        o.rotation_euler.z += rot
    return objs

SKY_SHOTS = set()
if SCENE == 'mercado':
    box(0, 0, -0.1, 80, 80, 0.2, SAND, bv=0)
    for i in range(260):
        r = random.uniform(0, 11); a = random.uniform(0, 6.28)
        sph(r * math.cos(a), r * math.sin(a) + 3, 0, random.uniform(0.07, 0.2), STONE, s=(1, 0.8, 0.22), seg=10)
    # casas alrededor de la plaza
    for k in range(9):
        a = math.radians(30 + k * 15); R = 11.5
        w = random.uniform(4, 5.5); d = 4.0; h = random.choice([3.4, 4.2, 5.0])
        cx, cy = R * math.cos(a) * 1.3, R * math.sin(a) + 1
        house(cx, cy, w, d, h, -1 if cx > 0 else 1, dome=random.random() < 0.3)
    # depósito con sacos al fondo
    box(0, 13.5, 2.2, 7, 3, 4.4, ADOBE[2], bv=0.1)
    box(0, 11.98, 1.3, 2.4, 0.1, 2.6, DARK, bv=0.02)
    for k in range(14):
        sack3(-3.2 + (k % 7) * 0.62 + (k // 7) * 0.3, 11.2 - (k // 7) * 0.7, 1.0, k)
    for k in range(5): sack3(-2.9 + k * 0.62, 11.25, 1.0, k * 0.7);
    for k in range(4): sph(-2.6 + k * 0.62, 11.2, 0.92, 0.3, TEX('saco', '#b8935a', '#d6b47a', 8, 0.95, 0.5), s=(1, 0.8, 0.95))
    # puestos
    COLS = [['#e2a23c', '#f4ecd8'], ['#2f8f8a', '#f4ecd8'], ['#d64b3c', '#f4ecd8'], ['#6a4a8a', '#f2c27a']]
    goodsA = lambda: [lambda: (dates_pile(-0.6, 0, 0.82, 45), sph(0, 0, -5, 0.01, SAND))[1], lambda: (dates_pile(0.5, 0.1, 0.82, 45), sph(0, 0, -5, 0.01, SAND))[1]]
    st1 = stall(-3.4, 3.0, math.radians(20), COLS[0], [])
    dates_pile(-3.9, 2.8, 0.82, 50); dates_pile(-2.9, 3.2, 0.82, 50)
    st2 = stall(3.6, 4.0, math.radians(-25), COLS[1], [])
    for k in range(5): sph(3.1 + k * 0.25, 3.8 + (k % 2) * 0.2, 0.92, 0.13, M('nar' + str(k % 3), ['#f2a33a', '#e0402f', '#f2c23a'][k % 3], 0.4))
    jar(4.6, 3.0, 0.9); jar(2.6, 5.1, 0.8)
    st3 = stall(-4.6, 7.6, math.radians(40), COLS[2], [])
    for k in range(3): box(-4.6 + (k - 1) * 0.6, 7.6, 1.6, 0.5, 0.05, 1.4, random.choice(CLOTH), bv=0.005, rot=(0, 0, math.radians(40)))
    st4 = stall(4.4, 8.6, math.radians(-40), COLS[3], [])
    for k in range(4): basket(4.0 + (k % 2) * 0.6, 8.4 + (k // 2) * 0.5, 0.7, ['#5a2a14', '#f2c23a', '#7bbf5a', '#e0402f'][k])
    for (x, y) in [(-1.6, 6.0), (1.8, 1.2), (-2.2, 0.0), (0.9, 9.5)]: basket(x, y, 1.0, random.choice(['#5a2a14', '#f2c23a']))
    for (x, y) in [(-6.5, 4.5), (6.8, 6.0), (-5.5, 10.5), (6.0, 11.0)]: palm(x, y, random.uniform(5.5, 7))
    # pozo de la plaza
    cyl(0.6, 6.0, 0.45, 0.8, 0.9, STONE)
    cyl(0.6, 6.0, 0.88, 0.62, 0.05, DARK)
    for sd in (-1, 1): cyl(0.6 + sd * 0.75, 6.0, 1.5, 0.05, 1.3, WOOD)
    cyl(0.6, 6.0, 2.15, 0.05, 1.6, WOOD, rot=(0, math.pi / 2, 0))
    sun_light(); fill_light()
    SHOTS = [
        ((0.0, -11.0, 5.2), (0.0, 6.0, 1.6), 24, None),   # 0 plaza general (cielo 2D)
        ((-0.8, -4.5, 1.55), (0.3, 5.0, 1.4), 26, None),  # 1 gente a la altura de los ojos (cielo 2D)
        ((2.6, 7.8, 1.3), (-1.4, 11.0, 0.8), 24, 4.0),     # 2 sacos del depósito
        ((-1.4, 0.6, 1.4), (-3.4, 3.0, 1.0), 30, 4.0),     # 3 puesto de dátiles (paga)
    ]
    SKY_SHOTS = {0, 1}
elif SCENE == 'casa':
    MUD = TEX('barro2', '#c99a6a', '#dcb084', 2.5, 0.9, 0.35); FLOOR = TEX('pisob', '#9a6a44', '#b07c50', 1.5, 0.95, 0.4)
    box(0, 0, -0.05, 6, 6, 0.1, FLOOR, bv=0)
    box(0, 2.6, 1.4, 5.4, 0.3, 2.8, MUD, bv=0.06); box(-2.6, 0, 1.4, 0.3, 5.4, 2.8, MUD, bv=0.06); box(2.6, 0, 1.4, 0.3, 5.4, 2.8, MUD, bv=0.06)
    box(0, 0, 2.85, 5.6, 5.6, 0.15, MUD, bv=0)
    for k in range(7): cyl(-2.4 + k * 0.8, 0, 2.7, 0.07, 5.2, WOOD, rot=(math.pi / 2, 0, 0))
    # ventana pequeña con rayo de luz
    box(-1.0, 2.6, 1.9, 0.7, 0.4, 0.6, M('hueco', '#ffd9a0', emit=3.0), bv=0)
    for k in range(3): box(-1.0 + (k - 1) * 0.2, 2.42, 1.9, 0.04, 0.05, 0.6, WOOD, bv=0)
    spot((-1.0, 3.6, 2.3), (-70, 0, 180), 900, (1.0, 0.75, 0.45), 18, 0.25)
    # puerta con cortina
    box(1.6, 2.45, 1.0, 1.0, 0.05, 2.0, M('cortina2', '#2f8f8a', 0.9), bv=0.01)
    # esteras y alfombra
    box(-1.5, 0.6, 0.03, 1.0, 2.0, 0.05, TEX('estera', '#c9a46a', '#e0c08a', 20, 0.95, 0.3, 'wood'), bv=0.01)
    box(-0.3, 0.9, 0.03, 0.9, 1.9, 0.05, TEX('estera', '#c9a46a', '#e0c08a', 20, 0.95, 0.3, 'wood'), bv=0.01)
    for k in range(2): sph(-1.5 + k * 1.2, 1.45, 0.12, 0.25, M('almohada' + str(k), ['#d64b3c', '#e2a23c'][k], 0.8), s=(1.2, 0.6, 0.45))
    cyl(0.6, -0.2, 0.01, 1.0, 0.02, M('alfombra3', '#8a2a3a', 0.95), v=48)
    # mesita, lámpara de aceite, platos
    cyl(0.6, -0.2, 0.18, 0.45, 0.06, WOODL); cyl(0.6, -0.2, 0.08, 0.05, 0.16, WOOD)
    sph(0.6, -0.2, 0.27, 0.08, CLAY, s=(1.4, 1, 0.6)); sph(0.72, -0.2, 0.31, 0.03, M('llama', '#ffb040', emit=20))
    point((0.72, -0.2, 0.5), 25, (1.0, 0.6, 0.25), 0.1)
    cyl(0.35, 0.0, 0.23, 0.12, 0.03, CLAY)
    # repisa con vasijas y ajos colgados
    box(1.6, 2.35, 1.5, 1.6, 0.25, 0.05, WOOD)
    for k in range(4): jar(1.0 + k * 0.4, 2.35, 0.45) if False else (sph(1.0 + k * 0.4, 2.35, 1.66, 0.11, CLAY, s=(1, 1, 1.2)), cyl(1.0 + k * 0.4, 2.35, 1.8, 0.05, 0.06, CLAY))
    for k in range(5): sph(-2.38, -1.0 + k * 0.15, 2.0 - (k % 2) * 0.12, 0.06, M('ajo', '#f4ecd8', 0.6))
    jar(-2.1, 2.0, 1.0); jar(-1.6, 2.2, 0.8); jar(2.1, -1.8, 0.9)
    # rincón de la cabra: paja
    for k in range(260): box(1.6 + random.uniform(-0.6, 0.6), 1.4 + random.uniform(-0.5, 0.5), 0.02 + random.uniform(0, 0.06), 0.3, 0.008, 0.008, M('paja' + str(k % 3), ['#e8c05a', '#d4a848', '#f0d27a'][k % 3], 0.8), bv=0, rot=(0, random.uniform(-0.2, 0.2), random.uniform(0, 3.14)))
    box(2.2, 1.0, 0.25, 0.4, 0.6, 0.5, WOODL, bv=0.02)
    ee.volumetric_end = 10
    world.node_tree.nodes['Background'].inputs[1].default_value = 0.15
    point((0, -1.5, 2.2), 60, (1.0, 0.85, 0.7), 1.0)
    SHOTS = [
        ((0.0, -2.4, 1.55), (0.0, 1.5, 1.0), 20, None),   # 0 la habitación entera
        ((-0.4, 0.0, 0.95), (1.8, 1.5, 0.4), 26, 3.5),   # 1 rincón de la cabra
    ]
elif SCENE == 'pozo':
    WALLS = TEX('piedrapozo', '#8a7458', '#b09670', 6, 0.9, 0.8)
    box(0, 0, -0.1, 60, 60, 0.2, SAND, bv=0)
    # paredes del pozo: anillos de piedras
    for ring in range(14):
        z = -6.0 + ring * 0.48; n = 18
        for k in range(n):
            a = k / n * math.pi * 2 + (ring % 2) * math.pi / n
            box(1.55 * math.cos(a), 1.55 * math.sin(a), z, 0.42, 0.55, 0.44, WALLS, bv=0.05, rot=(0, 0, a))
    # borde del pozo arriba
    for k in range(16):
        a = k / 16 * math.pi * 2; box(1.75 * math.cos(a), 1.75 * math.sin(a), 0.35, 0.5, 0.65, 0.5, STONE, bv=0.06, rot=(0, 0, a))
    HIDE0 = [cyl(sd * 1.9, 0, 1.3, 0.07, 2.2, WOOD) for sd in (-1, 1)]
    HIDE0.append(cyl(0, 0, 2.3, 0.06, 4.0, WOOD, rot=(0, math.pi / 2, 0)))
    # suelo con agujero redondo
    bpy.data.objects.remove(bpy.data.objects[0], do_unlink=True)
    g = cyl(0, 0, -0.1, 30, 0.2, SAND, v=64); g.modifiers.clear()
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=1.55, depth=1.0, location=(0, 0, 0)); hole = bpy.context.object
    md = g.modifiers.new('hueco', 'BOOLEAN'); md.operation = 'DIFFERENCE'; md.object = hole; hole.hide_render = True; hole.hide_viewport = True
    # fondo: arena, huesos, cráneo de lagartija
    cyl(0, 0, -6.2, 1.6, 0.2, SAND, v=48)
    for k in range(10): sph(random.uniform(-1, 1), random.uniform(-1, 1), -6.08, random.uniform(0.08, 0.2), SAND, s=(1, 1, 0.35), seg=12)
    BONE = M('hueso', '#efe6d2', 0.5)
    for k in range(9):
        x, y = random.uniform(-1.1, 1.1), random.uniform(-0.9, 1.1)
        cyl(x, y, -6.07, 0.025, random.uniform(0.18, 0.35), BONE, rot=(math.pi / 2, 0, random.uniform(0, 3.14)))
    for (x, y) in [(-0.7, 0.6), (0.8, 0.9)]:
        sph(x, y, -6.02, 0.07, BONE, s=(1.6, 1, 0.7)); sph(x + 0.09, y, -6.03, 0.03, M('ojohueco', '#3a2a20', 0.9))
        for k in range(6): cyl(x - 0.1 - k * 0.07, y + 0.02 * math.sin(k), -6.07, 0.012, 0.05, BONE, rot=(0, 0, 0.3 * k))
    # la lámpara medio enterrada
    LAMP = TEX('lamparav', '#7a5a22', '#c9a24a', 14, 0.3, 0.12, bscale=30); LAMP = M('lamparaT', '#8f6a2c', 0.72, metal=0.35); DIRT = M('tierra', '#6e5030', 0.95); DIRT2 = M('tierra2', '#8a6a40', 0.95)
    lx, ly, lz = 0.25, 0.35, -6.0
    sph(lx, ly, lz, 0.16, LAMP, s=(1.4, 1, 0.75), seg=32)
    cone(lx + 0.27, ly, lz + 0.05, 0.06, 0.025, 0.26, LAMP, rot=(0, math.radians(70), 0))
    cyl(lx, ly, lz + 0.12, 0.07, 0.05, LAMP); sph(lx, ly, lz + 0.16, 0.04, LAMP)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.08, minor_radius=0.018, location=(lx - 0.24, ly, lz + 0.03), rotation=(math.pi / 2, 0, 0)); o = bpy.context.object; smooth(o); put(o, LAMP)
    for k in range(5): sph(lx + random.uniform(-0.15, 0.1), ly + random.uniform(-0.1, 0.1), lz + 0.05, 0.035, SAND, s=(1, 1, 0.5), seg=10)
    sph(lx - 0.05, ly + 0.15, lz - 0.08, 0.2, SAND, s=(1.4, 1, 0.45))
    # abolladuras (hundidas oscuras) y tierra pegada
    random.seed(7)
    for k in range(70):
        a = random.uniform(0, 6.28); b = random.uniform(-0.2, 1.2)
        px, py, pz = lx + 0.222 * math.cos(a) * math.cos(b), ly + 0.158 * math.sin(a) * math.cos(b), lz + 0.118 * math.sin(b)
        o = sph(px, py, pz, random.uniform(0.02, 0.05), DIRT if k % 2 else DIRT2, s=(1, 1, 0.22), seg=12)
        if o: o.rotation_euler = (math.atan2(py - ly, 0.16) * 0, -b + math.pi / 2, a) if False else (0, math.pi / 2 - b, a)
    for (a, b) in [(0.6, 0.5), (2.4, 0.3), (4.0, 0.7)]:
        sph(lx + 0.21 * math.cos(a) * math.cos(b), ly + 0.15 * math.sin(a) * math.cos(b), lz + 0.115 * math.sin(b), 0.03, M('abolladura', '#3e2c14', 0.8, metal=0.2), s=(1.3, 1, 0.3), seg=16)
    sun_light(4.0, (1.0, 0.85, 0.65), (25, 0, -30), True); fill_light(0.3)
    spot((0.3, 0.2, 3.5), (0, 0, 0), 2500, (1.0, 0.8, 0.55), 22, 0.5)
    point((0, 0, -5.0), 30, (1.0, 0.7, 0.45), 1.0)
    ee.volumetric_start = 0.1; ee.volumetric_end = 20
    SHOTS = [
        ((0.05, 0.02, 6.5), (0.0, 0.0, -6.0), 34, None),       # 0 mirando hacia abajo del pozo
        ((0.0, -1.15, -5.1), (0.1, 0.6, -5.85), 16, None),    # 1 en el fondo, general
        ((0.95, -0.45, -5.97), (0.1, 0.55, -5.8), 32, 4.0),   # 2 la lámpara a su altura, él detrás
    ]
    # POZO_SHOTS='[[loc, at, lens, fstop|null], ...]' reemplaza las cámaras; POZO_NOLAMP=1 oculta la lámpara en todas
    if _os.environ.get('POZO_SHOTS'): SHOTS = [tuple(tuple(v) if isinstance(v, list) else v for v in s) for s in json.loads(_os.environ['POZO_SHOTS'])]

camd = bpy.data.cameras.new('cam'); camd.sensor_fit = 'HORIZONTAL'; camd.sensor_width = 36
cam = bpy.data.objects.new('cam', camd); sc.collection.objects.link(cam); sc.camera = cam
def aim(loc, at):
    cam.location = loc; d = Vector(at) - Vector(loc); cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
info = []
for i, (loc, at, lens, fs) in enumerate(SHOTS):
    aim(loc, at); camd.lens = lens; camd.clip_start = 0.02
    camd.dof.use_dof = fs is not None
    if fs: camd.dof.aperture_fstop = fs; camd.dof.focus_distance = (Vector(at) - Vector(loc)).length
    bpy.context.view_layer.update()
    info.append({'inv': [list(r) for r in cam.matrix_world.inverted()], 'lens': lens, 'sw': 36})
    sc.render.film_transparent = i in SKY_SHOTS
    if SCENE == 'pozo':
        for o in bpy.data.objects:
            if o.type == 'MESH': 
                mn = o.active_material.name if o.active_material else ''
                if o in HIDE0 or mn in ('lamparaT', 'tierra', 'tierra2', 'abolladura'): o.hide_render = (i == 0) or bool(_os.environ.get('POZO_NOLAMP'))
    sc.render.filepath = f'{OUT}/{SCENE}{i}.png'; RENDER()
json.dump(info, open(f'{OUT}/{SCENE}_cams.json', 'w'))

if _os.environ.get('SAVE_BLEND'): bpy.ops.wm.save_as_mainfile(filepath=_os.environ['SAVE_BLEND'])
