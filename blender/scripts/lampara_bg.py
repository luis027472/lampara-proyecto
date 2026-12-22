# Fondos 3D para "la lámpara mágica". Uso: blender -b --python lampara_bg.py -- ESCENA OUT SAMPLES SCALE
# Mundo px (x derecha, y abajo) -> Blender: X=x/100, Z=-y/100, Y=profundidad. Placa: x[-480,2400] y[-270,1350].
import bpy, math, sys, random

import os as _os
def RENDER():
    if not _os.environ.get('NORENDER'): bpy.ops.render.render(write_still=True)
a = sys.argv[sys.argv.index('--') + 1:]
SCENE, OUT, SAMPLES, SCALE = a[0], a[1], int(a[2]), int(a[3])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; random.seed(3)
def hexc(h): h = h.lstrip('#'); return tuple((int(h[i:i+2], 16) / 255) ** 2.2 for i in (0, 2, 4)) + (1,)
_M = {}
def mat(col, rough=0.8, emit=0.0):
    k = (col, rough, emit)
    if k in _M: return _M[k]
    m = bpy.data.materials.new(col); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc(col); b.inputs['Roughness'].default_value = rough
    if emit: b.inputs['Emission Color'].default_value = hexc(col); b.inputs['Emission Strength'].default_value = emit
    _M[k] = m; return m
def box(x, y, z, sx, sy, sz, col, bevel=0.06, emit=0, rot=0):
    bpy.ops.mesh.primitive_cube_add(location=(x / 100, y, -z / 100)); o = bpy.context.object
    o.scale = (sx / 200, sy / 2, sz / 200); o.rotation_euler = (0, 0, rot); bpy.ops.object.transform_apply(scale=True)
    if bevel: m = o.modifiers.new('bv', 'BEVEL'); m.width = bevel; m.segments = 4; bpy.ops.object.shade_smooth()
    o.data.materials.append(mat(col, emit=emit)); return o
def cyl(x, y, z, r, h, col, v=40, vertical=True):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r / 100, depth=h / 100 if vertical else h, location=(x / 100, y, -z / 100), rotation=(0, 0, 0) if vertical else (math.pi / 2, 0, 0))
    o = bpy.context.object; o.data.materials.append(mat(col)); bpy.ops.object.shade_smooth(); return o
def sph(x, y, z, rx, ry, rz, col, emit=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, location=(x / 100, y, -z / 100)); o = bpy.context.object
    o.scale = (rx / 100, ry, rz / 100); o.data.materials.append(mat(col, emit=emit)); bpy.ops.object.shade_smooth(); return o
def cone(x, y, z, r, h, col, v=24):
    bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=r / 100, depth=h / 100, location=(x / 100, y, -(z - h / 2) / 100)); o = bpy.context.object; o.data.materials.append(mat(col)); bpy.ops.object.shade_smooth(); return o
W = 6.0; FLZ = 925
def floor(col, col2=None, depth=60):
    box(960, W - depth / 2 + 1, FLZ + 30, 7000, depth, 60, col, 0)
    if col2:
        for i in range(90): sph(random.uniform(-1500, 3400), random.uniform(W - 40, W - 1), FLZ + 4, random.uniform(60, 220), random.uniform(0.4, 2), random.uniform(6, 16), col2)
def house(x, d, w, h, col, door=True, win=2, awn=None):
    box(x, d, FLZ - h / 2, w, 2.2, h, col, 0.12)
    box(x, d - 0.02, FLZ - h - 8, w + 30, 2.4, 22, '#c99a6a', 0.06)  # borde del techo
    for k in range(5): cyl(x - w / 2 + 30 + k * (w - 60) / 4, d - 1.15, FLZ - h + 20, 9, 0.5, '#7a4a2a', v=12, vertical=False)  # vigas
    if door: box(x, d - 1.1, FLZ - 90, 90, 0.1, 180, '#3a2418', 0.03)
    for k in range(win): box(x - w / 4 + k * w / 2, d - 1.1, FLZ - h + 90, 60, 0.1, 70, '#3a2a30', 0.03)
    if awn: box(x, d - 1.6, FLZ - 210, w * 0.6, 1.2, 14, awn, 0.03)
def palm(x, d, h=520):
    for k in range(8): cyl(x + k * 4, d, FLZ - k * h / 8 - h / 16, 18 - k, h / 8 + 6, '#8a5a32', v=12)
    for k in range(7):
        a = k / 7 * math.pi * 2; bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, location=((x + 32 + math.cos(a) * 110) / 100, d + math.sin(a) * 0.6, -(FLZ - h + 30) / 100))
        o = bpy.context.object; o.scale = (1.3, 0.25, 0.22); o.rotation_euler = (0, -math.cos(a) * 0.5, a); o.data.materials.append(mat('#4caf50')); bpy.ops.object.shade_smooth()
def pot(x, d, s=1, col='#c86a3a'): sph(x, d, FLZ - 45 * s, 42 * s, 0.42 * s, 48 * s, col); cyl(x, d, FLZ - 95 * s, 20 * s, 20 * s, col)
def sky(top, bot, emit=1.0):
    w = sc.world = bpy.data.worlds.new('w'); w.use_nodes = True; nt = w.node_tree
    bg = nt.nodes['Background']; bg.inputs[1].default_value = emit
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = hexc(bot); ramp.color_ramp.elements[1].color = hexc(top); ramp.color_ramp.elements[0].position = 0.45; ramp.color_ramp.elements[1].position = 0.75
    nt.links.new(tc.outputs['Window'], sep.inputs[0]); nt.links.new(sep.outputs['Y'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], bg.inputs[0])
def backdrop(top, bot, d=W + 30):  # cielo como panel emisivo con degradado vertical
    bpy.ops.mesh.primitive_plane_add(size=1, location=(9.6, d, -5.4)); o = bpy.context.object; o.scale = (240, 80, 1); o.rotation_euler = (math.pi / 2, 0, 0)
    m = bpy.data.materials.new('sky'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); out = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission')
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = hexc(bot); ramp.color_ramp.elements[1].color = hexc(top); ramp.color_ramp.elements[0].position = 0.5; ramp.color_ramp.elements[1].position = 0.68
    nt.links.new(tc.outputs['Generated'], sep.inputs[0]); nt.links.new(sep.outputs['Y'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], em.inputs[0]); nt.links.new(em.outputs[0], out.inputs[0])
    o.data.materials.append(m)
def dunes(col, d):
    for k in range(8): sph(-600 + k * 520, d, FLZ - 120, 420, 3, 180 + (k % 3) * 60, col)
def sun_light(e=4, rot=(50, 0, 30), col=(1, 0.92, 0.8)):
    bpy.ops.object.light_add(type='SUN'); L = bpy.context.object; L.data.energy = e; L.data.color = col; L.rotation_euler = tuple(math.radians(v) for v in rot); L.data.angle = math.radians(8)
def area(x, d, z, e, size, col=(1, 0.9, 0.75), rx=95):
    bpy.ops.object.light_add(type='AREA', location=(x / 100, d, -z / 100)); L = bpy.context.object; L.data.energy = e; L.data.size = size; L.data.color = col; L.rotation_euler = (math.radians(rx), 0, 0)
def point(x, d, z, e, col):
    bpy.ops.object.light_add(type='POINT', location=(x / 100, d, -z / 100)); L = bpy.context.object; L.data.energy = e; L.data.color = col; L.data.shadow_soft_size = 0.5

if SCENE == 'pueblo':
    backdrop('#7ec4f0', '#ffe2b0'); dunes('#e8b878', W + 20)
    floor('#e2b27a', '#d49f66')
    for x, w, h, col, awn in ((-260, 520, 560, '#d9a874', '#d23a32'), (380, 560, 460, '#e6bf8a', None), (1560, 560, 500, '#d6a06a', '#2f6fae'), (2180, 520, 600, '#e0b482', None)):
        house(x, W + 2, w, h, col, awn=awn)
    house(960, W + 9, 700, 420, '#dcae7a', win=3)
    palm(800, W + 4); palm(1180, W + 5, 460); pot(560, W - 0.5); pot(620, W - 1, 0.7); pot(1400, W - 0.6, 0.85, '#b85a2a')
    box(-100, W - 4, FLZ - 40, 200, 1.4, 80, '#8a5a32', 0.05); box(-100, W - 4, FLZ - 95, 220, 1.5, 30, '#d23a32', 0.05)
    sun_light(4.5, (45, 0, 25)); area(960, W - 18, 200, 900, 20)
elif SCENE == 'mercado':
    backdrop('#8ccbf2', '#ffe6bc'); floor('#dfae76', '#cf9c62')
    house(960, W + 4, 3400, 520, '#d9a874', door=False, win=0)
    for i, (x, col) in enumerate(((140, '#d23a32'), (620, '#2f6fae'), (1300, '#e0a63a'), (1780, '#7a4fc4'))):
        for sdx in (-180, 180): cyl(x + sdx, W - 1, FLZ - 160, 8, 320, '#7a4a2a', v=10)
        box(x, W - 1, FLZ - 330, 440, 2.6, 26, col, 0.08); 
        for k in range(5): box(x - 180 + k * 90, W - 2.25, FLZ - 300, 86, 0.1, 50 + (k % 2) * 16, col if k % 2 else '#ffffff', 0.02)
        box(x, W - 1, FLZ - 60, 400, 1.6, 120, '#a8703c', 0.06)
        for k in range(4): sph(x - 120 + k * 80, W - 1.5, FLZ - 130, 38, 0.45, 26, ['#6a3a1a', '#d8a040', '#8a2a2a', '#e8c070'][(i + k) % 4])
    for x in (420, 1060, 1560): pot(x, W - 0.4, 0.9)
    for k in range(4): box(-300 + k * 820, W + 2.8, FLZ - 400, 180, 0.08, 240, ['#c13a2c', '#2f6fae', '#e0a63a', '#4f8f4a'][k], 0.02)  # alfombras colgadas
    sun_light(4.2, (50, 0, -20)); area(960, W - 18, 200, 900, 20)
elif SCENE == 'pozo':
    sky('#140c06', '#140c06', 0.25)
    box(960, W + 9, 300, 6000, 1, 3000, '#4a3624', 0)
    for k in range(420):
        a = random.uniform(0.05, math.pi - 0.05); zz = random.uniform(-500, FLZ - 20)
        box(960 + math.cos(a) * 1100, W - 3 + math.sin(a) * 10, zz, random.uniform(80, 150), 0.6, random.uniform(45, 75), random.choice(['#8a6a4a', '#a8865e', '#7a5a3c', '#967252']), 0.1)
    floor('#c8a070', '#b48a5c', 20)
    for k in range(6): sph(random.uniform(500, 1500), W + random.uniform(-3, 1), FLZ - 6, 26, 0.12, 7, '#f2ead8')
    for k in range(3): sph(random.uniform(300, 1700), W + random.uniform(-2, 2), FLZ - 30, 70, 0.8, 40, '#b8905e')
    area(960, W - 1, -700, 6000, 8, (1, 0.9, 0.7), 180); point(960, W - 4, 500, 150, (1, 0.8, 0.5))
elif SCENE == 'casa':
    sky('#2a1a10', '#2a1a10', 0.3)
    box(960, W + 0.4, 300, 4200, 0.8, 2400, '#d9b088', 0.02)
    for xx in (-900, 2820): box(xx, W - 8, 300, 80, 18, 2400, '#cfa47a', 0.02)
    box(960, W - 0.05, FLZ - 60, 4200, 0.1, 120, '#b8875a', 0.01)
    box(1380, W - 0.1, 380, 300, 0.1, 240, '#ffe8b0', 0.02, emit=2.5);
    box(1380, W - 0.3, 380, 14, 0.3, 240, '#7a4a2a', 0); box(1380, W - 0.3, 380, 300, 0.3, 14, '#7a4a2a', 0)
    for k in range(9): cyl(-200 + k * 300, W - 6, -60, 14, 14, '#6a3a1a', v=12, vertical=False)
    floor('#b8875a', '#a8784a')
    box(960, W - 7, FLZ - 2, 1300, 7, 6, '#c13a2c', 0.03); box(960, W - 7, FLZ - 4, 1180, 6.4, 6, '#e0a63a', 0.03)
    pot(300, W - 0.6); pot(380, W - 1.2, 0.7, '#b85a2a'); pot(1700, W - 0.6, 1.1)
    box(560, W - 1, FLZ - 30, 260, 1.4, 60, '#8a5a32', 0.05)
    sph(1650, W - 3, FLZ - 50, 90, 0.9, 50, '#f2e6cc')  # bolsa de dátiles
    area(1380, W + 3, 380, 900, 3, (1, 0.85, 0.6), 270); area(960, W - 18, 200, 1500, 20); point(560, W - 1, FLZ - 90, 30, (1, 0.6, 0.3))
elif SCENE == 'azotea':
    backdrop('#0e1438', '#3a2a5a'); sph(1500, W + 25, 120, 110, 0.5, 110, '#fff4d0', emit=6)
    for k in range(120): sph(random.uniform(-500, 2500), W + 26, random.uniform(-300, 500), 4, 0.1, 4, '#ffffff', emit=8)
    for k in range(9): house(-400 + k * 380, W + 10 + (k % 3) * 2, 340, 300 + (k % 4) * 70, '#8a7090', door=False, win=1)
    box(960, W - 30, FLZ + 30, 6000, 60, 60, '#a8806a', 0)
    box(960, W + 0.5, FLZ - 60, 4000, 1, 120, '#9a7464', 0.08)
    for x in (300, 1700): pot(x, W - 1, 0.8, '#8a5a4a')
    box(1200, W - 2.5, FLZ - 3, 600, 3, 6, '#5a6aa8', 0.03)
    sun_light(1.2, (40, 0, -40), (0.6, 0.7, 1)); area(960, W - 18, 200, 300, 20, (0.6, 0.65, 1)); point(400, W - 1, FLZ - 150, 60, (1, 0.6, 0.3))
# cámara perspectiva: el plano y=W llena la placa
bpy.ops.object.camera_add(); cam = bpy.context.object; sc.camera = cam; D = 22; cam.data.sensor_fit = 'HORIZONTAL'; cam.data.sensor_width = 36
cam.data.lens = 36 * D / 28.8; cam.rotation_euler = (math.pi / 2, 0, 0); cam.location = (9.6, W - D, -5.4); cam.data.clip_end = 400
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = False; sc.cycles.max_bounces = 8; sc.cycles.diffuse_bounces = 6; sc.cycles.filter_width = 2.0
sc.render.resolution_x = 2880; sc.render.resolution_y = 1620; sc.render.resolution_percentage = SCALE
sc.view_settings.view_transform = 'Standard'; sc.render.filepath = OUT; RENDER()

if _os.environ.get('SAVE_BLEND'): bpy.ops.wm.save_as_mainfile(filepath=_os.environ['SAVE_BLEND'])
