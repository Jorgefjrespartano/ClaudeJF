"""Renderiza os elementos 3D do vídeo (estilo brinquedo de montar) como PNG.

Uso: /opt/tools/bpyenv/bin/python blender/assets.py <nome> [<nome> ...]   (ou "all")
Saída: public/3d/<nome>.png (+ public/3d/meta.json com a posição da tela do celular)
"""
import json, math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import bpy
from mathutils import Vector
from lib import *

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', '3d')
os.makedirs(OUT, exist_ok=True)
META = os.path.join(OUT, 'meta.json')


def out(name):
    return os.path.abspath(os.path.join(OUT, name + '.png'))


# ------------------------------------------------------------------ formas extrudadas

def extruded(points, depth, mat, loc=(0, 0, 0), rot=(math.radians(90), 0, 0), bevel=0.08, name='shape'):
    me = bpy.data.meshes.new(name)
    me.from_pydata([(x, y, 0) for x, y in points], [], [list(range(len(points)))])
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    sol = o.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = depth; sol.offset = 0
    bev = o.modifiers.new('bev', 'BEVEL'); bev.width = bevel; bev.segments = 4; bev.limit_method = 'ANGLE'
    o.data.materials.append(mat)
    o.location = loc
    o.rotation_euler = rot
    bpy.ops.object.shade_smooth()
    return o


def shield_pts(w=1.0, n=48):
    right = [(w * math.cos(i / n * math.pi / 2) ** 0.55, 0.85 - 2.25 * i / n) for i in range(n + 1)]
    top = [(-w + 2 * w * i / 20, 0.85 + 0.12 * math.sin(math.pi * i / 20)) for i in range(1, 20)]
    left = [(-x, y) for x, y in reversed(right[:-1])]
    return [(-w, 0.85)] + top + right + left[:-1]


def heart_pts(s=0.5, n=80):
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        x = 16 * math.sin(a) ** 3
        y = 13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)
        pts.append((x / 17 * s, y / 17 * s))
    return pts


def rounded_rect(w, h, r, n=10):
    pts = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def sprite_light(warm=False):
    world((0.02, 0.04, 0.09), 0.6)
    studio(1.0, warm)


def sprite_camera(target=(0, 0, 0), dist=14, elev=8, azim=-10, ortho=None, lens=85):
    a, e = math.radians(azim), math.radians(elev)
    loc = (target[0] + dist * math.sin(a), target[1] - dist * math.cos(a) * math.cos(e), target[2] + dist * math.sin(e))
    return camera(loc, target, lens=lens, ortho=ortho)


# ------------------------------------------------------------------ elementos

def shield(name='shield'):
    reset(); sprite_light()
    extruded([(x * 1.15, y * 1.15) for x, y in shield_pts()], 0.35, plastic(SKY, 0.2), name='rim')
    extruded(shield_pts(), 0.5, plastic(NAVY2, 0.25), loc=(0, -0.05, 0), name='body')
    extruded(heart_pts(0.62), 0.35, plastic(AMBER, 0.16, emit=0.25), loc=(0, -0.35, -0.2), name='heart')
    sprite_camera((0, 0, -0.2), dist=16, elev=6, azim=-12, ortho=3.1)
    render(out(name), 900, 1000)


def heart(name='heart'):
    reset(); sprite_light(warm=True)
    extruded(heart_pts(0.9), 0.5, plastic(AMBER, 0.16, emit=0.35), name='heart')
    sprite_camera((0, 0, -0.1), dist=12, elev=10, azim=-15, ortho=2.2)
    render(out(name), 600, 600)


def delegado(name, arm_r=70, arm_l=0, head_turn=-12, rot_z=16):
    reset(); sprite_light()
    minifig('d', arm_r=arm_r, arm_l=arm_l, head_turn=head_turn, rot_z=rot_z)
    sprite_camera((0, 0, 2.1), dist=20, elev=8, azim=0, ortho=5.2)
    render(out(name), 760, 1000)


def teen(name='teen_back'):
    """Adolescente de costas, segurando o celular (rosto não aparece)."""
    reset(); sprite_light()
    def phone_item(p):
        return [box((p[0] - 0.3, p[1] - 0.2, p[2] + 0.55), (0.6, 0.12, 1.0), plastic((0.01, 0.015, 0.03), 0.2), 0.05),
                box((p[0] - 0.3, p[1] - 0.27, p[2] + 0.55), (0.5, 0.02, 0.85), plastic(SKY, 0.1, emit=2.0), 0.01)]
    minifig('t', torso=(0.08, 0.25, 0.55), legs=(0.02, 0.05, 0.12), hood=(0.1, 0.3, 0.62), back=True, shirt=None, tie=None,
            arm_r=60, arm_l=55, rot_z=180 + 20, hand_item=phone_item)
    sprite_camera((0, 0, 2.2), dist=20, elev=12, azim=0, ortho=5.4)
    render(out(name), 760, 1000)


def phone(name='phone'):
    """Celular genérico de peças, visto de frente. A tela é preenchida no Remotion."""
    reset(); sprite_light()
    W, H, D = 6.6, 13.2, 0.9
    extruded(rounded_rect(W, H, 1.0), D, plastic((0.02, 0.03, 0.06), 0.25), rot=(0, 0, 0), name='body', bevel=0.25)
    extruded(rounded_rect(W - 0.5, H - 0.5, 0.8), 0.2, plastic(SKY, 0.15), loc=(0, 0, D / 2 - 0.05), rot=(0, 0, 0), name='rim', bevel=0.08)
    extruded(rounded_rect(W - 0.9, H - 0.9, 0.6), 0.2, plastic((0.006, 0.012, 0.03), 0.08), loc=(0, 0, D / 2 + 0.02), rot=(0, 0, 0), name='screen', bevel=0.03)
    for x in (-1.5, 1.5):  # pinos no topo (toque de "peça de montar")
        cyl((x, H / 2 + 0.05, 0), 0.3, 0.2, plastic((0.02, 0.03, 0.06), 0.25), rot=(math.radians(90), 0, 0))
    ortho = 14.4
    camera((0, 0, 30), (0, 0, 0), ortho=ortho)
    rw, rh = 760, 1520
    render(out(name), rw, rh)
    # posição da tela em pixels (câmera ortográfica de frente)
    ppu = rh / ortho
    sw, sh = (W - 0.9) * ppu, (H - 0.9) * ppu
    meta = json.load(open(META)) if os.path.exists(META) else {}
    meta['phone'] = {'w': rw, 'h': rh, 'screen': {'x': round((rw - sw) / 2), 'y': round((rh - sh) / 2), 'w': round(sw), 'h': round(sh), 'r': round(0.6 * ppu)}}
    json.dump(meta, open(META, 'w'), indent=1)


def bell(name='bell'):
    reset(); sprite_light(warm=True)
    gold = plastic(AMBER, 0.15, emit=0.15)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1.2, location=(0, 0, 0.6), segments=48, ring_count=24)
    top = bpy.context.object; top.scale = (1, 1, 1.15); _ = top.data.materials.append(gold); bpy.ops.object.shade_smooth()
    bpy.ops.mesh.primitive_cone_add(radius1=1.75, radius2=1.05, depth=1.6, location=(0, 0, -0.35), vertices=64)
    c = bpy.context.object; c.data.materials.append(gold); m = c.modifiers.new('b', 'BEVEL'); m.width = 0.12; m.segments = 4; bpy.ops.object.shade_smooth()
    cyl((0, 0, -1.2), 1.85, 0.25, gold)
    sphere((0, 0, -1.55), 0.38, gold)
    cyl((0, 0, 1.95), 0.3, 0.35, gold)
    sprite_camera((0, 0, 0.2), dist=14, elev=12, azim=-15, ortho=5.0)
    render(out(name), 700, 700)


def magnifier(name='magnifier'):
    reset(); sprite_light()
    bpy.ops.mesh.primitive_torus_add(major_radius=1.4, minor_radius=0.22, location=(0, 0, 0), rotation=(math.radians(90), 0, 0))
    t = bpy.context.object; t.data.materials.append(plastic(WHITE, 0.2)); bpy.ops.object.shade_smooth()
    g = cyl((0, 0, 0), 1.3, 0.08, None, rot=(math.radians(90), 0, 0))
    glass = bpy.data.materials.new('glass'); glass.use_nodes = True
    b = glass.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (0.7, 0.85, 1, 1); b.inputs['Transmission Weight'].default_value = 0.95; b.inputs['Roughness'].default_value = 0.02
    g.data.materials.append(glass)
    box((1.75, 0, -1.75), (0.5, 0.5, 2.4), plastic(SKY, 0.25), 0.12, rot=(0, math.radians(45), 0))
    sprite_camera((0.3, 0, -0.3), dist=14, elev=5, azim=-10, ortho=5.2)
    render(out(name), 700, 700)


def bubble(name, color, flip=False):
    reset(); sprite_light()
    pts = rounded_rect(5.2, 2.6, 0.9)
    extruded(pts, 0.6, plastic(color, 0.22), rot=(math.radians(90), 0, 0), name='b')
    tail = [(-1.8, -1.1), (-2.6, -2.0), (-0.9, -1.2)] if not flip else [(1.8, -1.1), (2.6, -2.0), (0.9, -1.2)]
    extruded(tail, 0.6, plastic(color, 0.22), rot=(math.radians(90), 0, 0), name='t', bevel=0.05)
    for i, x in enumerate((-1.2, 0, 1.2)):
        cyl((x, -0.4, 0.0), 0.3, 0.2, plastic(color, 0.22), rot=(math.radians(90), 0, 0))
    sprite_camera((0, 0, -0.2), dist=14, elev=6, azim=-8, ortho=6.2)
    render(out(name), 900, 600)


def ai(name='ai'):
    reset(); world((0.02, 0.04, 0.09), 0.5); studio(0.8)
    core = sphere((0, 0, 0), 0.9, plastic((0.3, 0.7, 1.0), 0.1, emit=3.0))
    for i, a in enumerate((0, 120, 240)):
        r = math.radians(a)
        sphere((1.6 * math.cos(r), 0, 1.6 * math.sin(r)), 0.32, plastic(WHITE, 0.2))
        bpy.ops.mesh.primitive_cylinder_add(radius=0.07, depth=1.6, location=(0.8 * math.cos(r), 0, 0.8 * math.sin(r)), rotation=(0, -r + math.radians(90), 0))
        bpy.context.object.data.materials.append(plastic(SKY, 0.2))
    bpy.ops.mesh.primitive_torus_add(major_radius=2.1, minor_radius=0.08, rotation=(math.radians(90), 0, 0))
    bpy.context.object.data.materials.append(plastic(AMBER, 0.2, emit=0.5))
    sprite_camera((0, 0, 0), dist=14, elev=10, azim=-20, ortho=5.2)
    render(out(name), 700, 700)


def lock(name='lock'):
    reset(); sprite_light(warm=True)
    gold = plastic(AMBER, 0.18, emit=0.1)
    box((0, 0, -0.6), (3.2, 1.4, 2.6), gold, 0.18)
    for x in (-0.8, 0.8):
        stud(x, 0, 0.7, gold)
    bpy.ops.mesh.primitive_torus_add(major_radius=1.0, minor_radius=0.25, location=(0, 0, 0.9), rotation=(math.radians(90), 0, 0))
    t = bpy.context.object; t.data.materials.append(metal((0.75, 0.78, 0.82), 0.2)); bpy.ops.object.shade_smooth()
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.object.mode_set(mode='OBJECT')
    cyl((0, -0.72, -0.5), 0.28, 0.1, plastic(NAVY, 0.3), rot=(math.radians(90), 0, 0))
    box((0, -0.72, -0.95), (0.18, 0.1, 0.6), plastic(NAVY, 0.3), 0.03)
    sprite_camera((0, 0, 0), dist=14, elev=10, azim=-15, ortho=5.0)
    render(out(name), 700, 700)


def scale_justice(name='scale'):
    reset(); sprite_light()
    W_ = plastic(WHITE, 0.2); G = plastic(AMBER, 0.18)
    brick(-1.5, -1.5, 0, 3, 3, plastic(SKY, 0.22), h=0.8)
    cyl((0, 0, 3.0), 0.22, 4.4, W_)
    sphere((0, 0, 5.3), 0.35, G)
    box((0, 0, 5.0), (6.0, 0.3, 0.3), W_, 0.08, rot=(0, math.radians(4), 0))
    for x, z in ((-2.8, 5.2), (2.8, 4.8)):
        for dx in (-0.6, 0.6):
            bpy.ops.mesh.primitive_cylinder_add(radius=0.03, depth=1.9, location=(x + dx / 2, 0, z - 0.95), rotation=(0, math.radians(-dx * 30), 0))
            bpy.context.object.data.materials.append(plastic((0.6, 0.65, 0.7), 0.3))
        bpy.ops.mesh.primitive_cylinder_add(radius=1.0, depth=0.25, location=(x, 0, z - 1.95), vertices=48)
        p = bpy.context.object; p.data.materials.append(G); m = p.modifiers.new('b', 'BEVEL'); m.width = 0.08; m.segments = 3; bpy.ops.object.shade_smooth()
    sprite_camera((0, 0, 2.6), dist=18, elev=10, azim=-12, ortho=9.0)
    render(out(name), 900, 900)


def lawdoc(name='lawdoc'):
    reset(); sprite_light()
    extruded(rounded_rect(4.2, 5.6, 0.3), 0.25, plastic(WHITE, 0.25), rot=(math.radians(90), 0, 0), name='doc', bevel=0.06)
    ink = plastic((0.05, 0.1, 0.2), 0.4)
    box((-1.2, -0.16, 2.0), (1.2, 0.04, 0.35), ink, 0.02)
    for i, w in enumerate((3.2, 2.6, 3.0, 2.2, 2.8)):
        box((-1.6 + w / 2, -0.16, 1.2 - i * 0.55), (w, 0.03, 0.18), plastic((0.55, 0.62, 0.72), 0.4), 0.02)
    extruded([(x * 0.55, y * 0.55) for x, y in shield_pts()], 0.25, plastic(NAVY2, 0.25), loc=(1.4, -0.3, -2.0), name='s')
    extruded(heart_pts(0.32), 0.2, plastic(AMBER, 0.16, emit=0.2), loc=(1.4, -0.5, -2.1), name='h')
    sprite_camera((0, 0, -0.2), dist=16, elev=8, azim=-14, ortho=7.0)
    render(out(name), 700, 820)


def tile(name, color, round_=False):
    """Peça lisa 2x2 (vista de frente) para ícones e números impressos no Remotion."""
    reset(); sprite_light()
    if round_:
        cyl((0, 0, 0), 1.6, 0.5, plastic(color, 0.2), rot=(math.radians(90), 0, 0), bevel=0.1)
    else:
        extruded(rounded_rect(3.2, 3.2, 0.5), 0.5, plastic(color, 0.22), name='t', bevel=0.1)
    camera((0, -30, 0.6), (0, 0, 0), ortho=3.9)
    render(out(name), 600, 600)


def wall_bg(name='bg_wall'):
    """Cenário: parede de peças azul-marinho + piso com pinos, desfocado (para fundo das cenas)."""
    reset()
    world((0.004, 0.012, 0.035), 1.0)
    navyM = plastic(NAVY, 0.3); navy2M = plastic(NAVY2, 0.28); accent = plastic((0.03, 0.1, 0.26), 0.28)
    plate(-16, -34, -0.4, 32, 44, navyM)
    for row in range(14):
        off = (row % 2) * 2
        for col in range(-9, 9):
            brick(col * 4 - off, 9, row * 1.2, 4, 2, navy2M if (row + col) % 3 else accent, studs=False)
    studio(0.9)
    area_light((0, -6, 12), 400, 10, (1.0, 0.8, 0.55), target=(0, 6, 4))  # banho quente suave na parede
    camera((0, -24, 5.2), (0, 0, 3.2), lens=50, dof=1.6)
    render(out(name), 1080, 1920, transparent=False, samples=48)


def living_bg(name='bg_living'):
    """Sala aconchegante: responsável e adolescente de costas no sofá, luz quente de luminária."""
    reset()
    world((0.01, 0.015, 0.03), 0.6)
    warmWall = plastic((0.08, 0.1, 0.18), 0.35)
    plate(-16, -30, -0.4, 32, 44, plastic(NAVY, 0.3))
    for row in range(14):
        off = (row % 2) * 2
        for col in range(-9, 9):
            brick(col * 4 - off, 10, row * 1.2, 4, 2, warmWall if (row + col) % 4 else plastic((0.12, 0.13, 0.2), 0.35), studs=False)
    # sofá (de costas para a câmera)
    sofa = plastic((0.06, 0.2, 0.45), 0.4)
    brick(-6, 0, 0, 12, 4, sofa, h=1.6, studs=False)       # assento
    brick(-6, -0.5, 0, 12, 1, sofa, h=2.2, studs=True)     # encosto baixo (perto da câmera)
    brick(-7, -0.5, 0, 1, 5, sofa, h=2.6, studs=True)    # braços
    brick(6, -0.5, 0, 1, 5, sofa, h=2.6, studs=True)
    # responsável (maior) e adolescente (capuz), de costas
    minifig('adulto', torso=(0.25, 0.32, 0.42), legs=(0.03, 0.05, 0.1), hair=(0.05, 0.03, 0.02), back=True, shirt=None, tie=None, arm_r=10, loc=(-1.7, 1.6, 1.0), rot_z=180 - 10, scale=1.08)
    minifig('teen', torso=(0.1, 0.3, 0.62), legs=(0.02, 0.05, 0.12), hood=(0.1, 0.3, 0.62), back=True, shirt=None, tie=None, arm_l=15, loc=(1.6, 1.6, 1.0), rot_z=180 + 10, scale=0.94)
    # luminária com luz quente
    cyl((5.6, 4, 3.2), 0.15, 6.4, plastic((0.6, 0.6, 0.62), 0.3))
    brick(4.6, 3, 0, 2, 2, plastic((0.6, 0.6, 0.62), 0.3), h=0.4)
    bpy.ops.mesh.primitive_cone_add(radius1=1.2, radius2=0.65, depth=1.3, location=(5.6, 4, 6.8))
    shade = bpy.context.object; shade.data.materials.append(plastic((1.0, 0.75, 0.4), 0.5, emit=6.0))
    bpy.ops.object.light_add(type='POINT', location=(5.4, 3.4, 6.2)); bpy.context.object.data.energy = 3500; bpy.context.object.data.color = (1.0, 0.68, 0.38); bpy.context.object.data.shadow_soft_size = 1.2
    area_light((0, -10, 9), 900, 8, (1.0, 0.82, 0.65), target=(0, 2, 3))
    area_light((-8, 4, 6), 300, 6, (0.6, 0.75, 1.0), target=(0, 2, 3))
    area_light((0, 8, 7), 600, 6, (1.0, 0.7, 0.4), target=(0, 1.6, 3.5))  # contorno quente nos bonecos
    camera((0.6, -17, 5.0), (0.8, 2, 3.3), lens=40, dof=3.5)
    render(out(name), 1080, 1920, transparent=False, samples=48)


JOBS = {
    'shield': shield, 'heart': heart,
    'delegado_wave': lambda: delegado('delegado_wave', arm_r=70),
    'delegado_point': lambda: delegado('delegado_point', arm_r=95, head_turn=-20, rot_z=24),
    'teen_back': teen, 'phone': phone, 'bell': bell, 'magnifier': magnifier,
    'bubble_white': lambda: bubble('bubble_white', WHITE), 'bubble_sky': lambda: bubble('bubble_sky', (0.35, 0.65, 0.95), flip=True),
    'ai': ai, 'lock': lock, 'scale': scale_justice, 'lawdoc': lawdoc,
    'tile_navy': lambda: tile('tile_navy', NAVY2), 'tile_amber': lambda: tile('tile_amber', AMBER, round_=True), 'tile_white': lambda: tile('tile_white', WHITE),
    'bg_wall': wall_bg, 'bg_living': living_bg,
}

if __name__ == '__main__':
    names = sys.argv[1:]
    if names == ['all']:
        names = list(JOBS)
    for n in names:
        JOBS[n]()
        print('DONE', n, flush=True)
