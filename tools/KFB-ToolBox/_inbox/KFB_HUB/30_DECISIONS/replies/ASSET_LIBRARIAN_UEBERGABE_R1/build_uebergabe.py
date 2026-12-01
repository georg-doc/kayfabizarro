"""Asset-Librarian-Übergabe R1: liest assets/private @P (nur lesen) + lokales Mixed-Bag-2-Paket,
schreibt Metadaten, kleine Vorschaubilder und Lückenliste. Keine Modelldateien im Ausgang."""
import json, os, re, sys, hashlib, subprocess, struct, io, collections, glob
from PIL import Image

P = '7febd23c50430444d01febff88a2382de03bbf87'
REPO, BR = 'georg-doc/KFB-Stunt-Car-Race', 'assets/private'
GIT = os.path.expanduser('~/kfb-ws0/kfb-mvp')
S = sys.argv[1]
OUT = os.path.join(S, 'out', 'ASSET_LIBRARIAN_UEBERGABE_R1')
TH = os.path.join(OUT, 'thumbs')
os.makedirs(TH, exist_ok=True)
MB2 = os.path.expanduser('~/Dropbox/CLAUDE/FrizzleBob Fractal Almanac Briefing Anchor v2/3D TableDiorama KFB + Pet Editor + PDF Viewer/3D Assets/_inbox/KayKit_Mixed_Bag_2_FREE')
HUB = os.path.expanduser('~/Dropbox/CLAUDE/KFB_HUB/')

tree = {}
for line in open(os.path.join(S, 'alltree.txt')):
    oid, size, path = line.rstrip('\n').split(' ', 2)
    tree[path] = (oid, int(size) if size != '-' else 0)

env = dict(os.environ, GIT_SSH_COMMAND='ssh -i %s -o IdentitiesOnly=yes' % os.path.expanduser('~/.ssh/kfb_private_assets_deploy'))
cat = subprocess.Popen(['git', '-C', GIT, 'cat-file', '--batch'], stdin=subprocess.PIPE, stdout=subprocess.PIPE, env=env)

def blob(oid):
    cat.stdin.write((oid + '\n').encode()); cat.stdin.flush()
    hdr = cat.stdout.readline().decode().split()
    assert hdr[1] == 'blob', hdr
    n = int(hdr[2]); data = cat.stdout.read(n); cat.stdout.read(1)
    return data

_sha = {}
def gref(path):
    oid, size = tree[path]
    if oid not in _sha:
        _sha[oid] = hashlib.sha256(blob(oid)).hexdigest()
    return {'repo': REPO, 'branch': BR, 'commit': P, 'path': path, 'gitBlob': oid, 'sizeBytes': size, 'sha256': _sha[oid]}

def gjson(path):
    return json.loads(blob(tree[path][0]))

def gltf_of(data):
    if data[:4] == b'glTF':
        clen = struct.unpack('<I', data[12:16])[0]
        return json.loads(data[20:20 + clen])
    return json.loads(data)

GAPS = []
def gap(kind, what, detail, owner='WSB'):
    GAPS.append({'art': kind, 'was': what, 'detail': detail, 'wer': owner})

# ---------- Vorschaubilder ----------
_th = {}
def thumb_from_bytes(data, key, ext):
    name = re.sub(r'[^a-zA-Z0-9_.-]+', '_', key)
    if ext == 'svg':
        fn = name + '.svg'; open(os.path.join(TH, fn), 'wb').write(data); return 'thumbs/' + fn
    im = Image.open(io.BytesIO(data)); im = im.convert('RGBA'); im.thumbnail((256, 256))
    fn = name + '.webp'; im.save(os.path.join(TH, fn), 'WEBP', quality=80, method=4)
    return 'thumbs/' + fn

def thumb_git(path, kind, note=None):
    if path not in tree:
        return None
    if path not in _th:
        oid, _ = tree[path]
        ext = path.rsplit('.', 1)[-1].lower()
        _th[path] = thumb_from_bytes(blob(oid), path.replace('/', '__'), ext)
    t = {'status': 'ok' if kind in ('hero', 'einzelbild', 'hud-bild', 'skelett-svg', 'pruefbild') else 'sammelbild',
         'kind': kind, 'file': _th[path], 'source': gref(path)}
    if note: t['note'] = note
    return t

def thumb_local(fpath, key, kind, note=None):
    ext = fpath.rsplit('.', 1)[-1].lower()
    data = open(fpath, 'rb').read()
    t = {'status': 'sammelbild' if kind in ('pack-sheet', 'sammelbild') else 'ok', 'kind': kind,
         'file': thumb_from_bytes(data, key, ext),
         'source': {'local': fpath.replace(os.path.expanduser('~'), '~'), 'sha256': hashlib.sha256(data).hexdigest()}}
    if note: t['note'] = note
    return t

FEHLT = {'status': 'bild_fehlt', 'note': 'Bild fehlt – späterer WSB-Job (Hero-Bühne)'}

ASSETS = []
def add(**a):
    a.setdefault('schema', 'kfb.asset-intake.v1')
    a.setdefault('status', 'PREPARED_PRIVATE_GIT')
    a.setdefault('sourceVisibility', 'PRIVATE')
    a.setdefault('license', None)
    a['intakeId'] = 'asset-librarian-uebergabe-r1:' + a['assetKey']
    ASSETS.append(a)

def title(s):
    return ' '.join(w.capitalize() for w in re.split(r'[_\s]+', s) if w)

# ---------- 1. KayKit Mixed Bag 2 (lokal) ----------
lic_mb2 = None
lt = os.path.join(MB2, 'License.txt')
if os.path.exists(lt) and 'CC0' in open(lt, errors='ignore').read():
    lic_mb2 = {'label': 'CC0 (Pack-Datei License.txt)'}
mb2_sheet = thumb_local(os.path.join(MB2, 'contents_A.png'), 'mb2__contents_A', 'pack-sheet', 'Pack-Übersicht A (Kay Lousberg); Einzelbild fehlt')
mb2_sheet_b = thumb_local(os.path.join(MB2, 'contents_B.png'), 'mb2__contents_B', 'pack-sheet', 'Pack-Übersicht B')
def lfile(fp, mime):
    d = open(fp, 'rb').read()
    return {'name': os.path.basename(fp), 'mime': mime, 'sizeBytes': len(d), 'sha256': hashlib.sha256(d).hexdigest(),
            'inboxFileId': None, 'privateRef': None,
            'localRef': fp.replace(os.path.expanduser('~'), '~')}
for g in sorted(glob.glob(os.path.join(MB2, 'Assets', 'gltf', '*.gltf'))):
    base = os.path.basename(g)[:-5]
    gj = json.load(open(g))
    files = [lfile(g, 'model/gltf+json')]
    for b in gj.get('buffers', []):
        if b.get('uri') and not b['uri'].startswith('data:'):
            files.append(lfile(os.path.join(os.path.dirname(g), b['uri']), 'application/octet-stream'))
    for im in gj.get('images', []):
        if im.get('uri') and not im['uri'].startswith('data:'):
            fp = os.path.join(os.path.dirname(g), im['uri'])
            if os.path.exists(fp): files.append(lfile(fp, 'image/png'))
    tris = 0
    add(assetKey='kaykit-mixed-bag-2:' + base, assetClass='MODEL_3D', title=title(base), category='prop/kaykit-mixed-bag-2',
        categoryDe='Requisite · KayKit Mixed Bag 2', collection='KayKit Mixed Bag 2 (FREE)', artist='Kay Lousberg (KayKit)',
        creditText='KayKit Mixed Bag 2 by Kay Lousberg', creditUrl=None, license=lic_mb2,
        roleTags=['kaykit', 'mixed-bag-2', 'prop'], files=files, thumbnail=dict(mb2_sheet),
        storage='lokal in Georgs Dropbox (_inbox), noch nicht im privaten Zweig')
gap('Ablage', 'KayKit Mixed Bag 2 (30 Modelle)', 'Liegt nur lokal in Dropbox (_inbox, vollständig synchron, 223 Dateien, 9,2 MB). Für eine Git-Referenz muss WS0 das Paket in assets/private ablegen (z. B. kaykit/KayKit_Mixed_Bag_2_FREE/). Die sha256 im Paket gelten für die lokalen Dateien.', 'WS0')
gap('Bild', 'KayKit Mixed Bag 2 · Einzelbilder (30)', 'Nur die zwei Pack-Übersichten contents_A/B.png vorhanden. Einzelbilder per Hero-Bühne nachziehen.')

# ---------- 2. Dieselpunk-Wagen ----------
V = '50_BLENDER/WSB_MESHY_FAHRZEUGE_'
MIR = 'kfb-mirror/9bd8e0376105b29375377ea3052e33528d50fbb6/media/3D_Assets/MeshyModels/vehicles/'
def tsv(path):
    return [l.split('\t') for l in blob(tree[path][0]).decode().splitlines() if l.strip()]
names_de = {}
for r in ('R1', 'R2', 'R3'):
    for row in tsv(V + r + '/data/fahrzeuge_' + r.lower() + '.tsv'):
        if len(row) > 5: names_de[row[0]] = row[5]
vehicles = []  # (id, glbpath, runde)
for p in sorted(tree):
    m = re.match(re.escape(MIR) + r'([^/]+)/\1_browser\.v3\.glb$', p)
    if m: vehicles.append((m.group(1), p, 'Kickoff-Flotte (14)'))
for r in ('R1', 'R2', 'R3'):
    for p in sorted(tree):
        m = re.match(re.escape(V + r) + r'/out/([^/]+)/\1_browser\.v3\.glb$', p)
        if m: vehicles.append((m.group(1), p, 'Meshy ' + r))
props_meshy = {'mechanodon', 'rasteland_rythm'}
vgroup_r1 = V + 'R1/belege/vergleich_alle_neben_flame_dragster.png'
for vid, gp, runde in vehicles:
    d = os.path.dirname(gp)
    vj_path = d + '/' + vid + '.kfb-vehicle.v3.json'
    vj = gjson(vj_path) if vj_path in tree else {}
    rund = runde.split()[-1] if runde.startswith('Meshy') else 'R1'
    lack = V + rund + '/lack/' + vid + '/' + vid + '_original_blau_orange_maske.png'
    hud = '70_HUD/kiesel_r1/veh_' + vid + '.webp'
    if hud in tree:
        th = thumb_git(hud, 'hud-bild', 'Fahrzeugbild aus dem Kickoff-HUD')
    elif lack in tree:
        th = thumb_git(lack, 'vergleich', 'Vergleichsbild Original | Blau | Orange | Maske; eigenes Hero-Bild fehlt')
    elif vid in props_meshy:
        th = thumb_git(vgroup_r1, 'sammelbild', 'Gruppenbild neben dem Flame Dragster; Einzelbild fehlt')
    else:
        th = dict(FEHLT)
    files = [dict(gref(gp), name=os.path.basename(gp), mime='model/gltf-binary', inboxFileId=None)]
    lj = V + rund + '/lack/' + vid + '/' + vid + '_lack.v1.json'
    lm = V + rund + '/lack/' + vid + '/' + vid + '_lackmaske.v1.png'
    for extra, mime in ((vj_path, 'application/json'), (lm, 'image/png'), (lj, 'application/json')):
        if extra in tree: files.append(dict(gref(extra), name=os.path.basename(extra), mime=mime, inboxFileId=None))
    is_prop = vid in props_meshy
    lic = {'label': 'CC0 (laut WSB-Notiz BITSTYLER_PROPS_CREATOR_R0, Meshy-Modelldaten)'} if rund == 'R3' and not runde.startswith('Kickoff') else None
    creator = 'bitstyler (Meshy), Sammlung Dieselpunk Flightworks' if lic else 'Meshy (Georgs Sammlung); laut WSB meist bitstyler, je Wagen nicht belegt'
    add(assetKey='dieselpunk:' + vid, assetClass='MODEL_3D', title=title(vid), nameDe=vj.get('name_de') or names_de.get(vid),
        category='prop/meshy' if is_prop else 'vehicle/dieselpunk',
        categoryDe='Requisite · Meshy' if is_prop else ('Fahrzeug · Dieselpunk · ' + (vj.get('class') or 'racer')),
        collection='Dieselpunk-Wagen · ' + runde, artist=creator, creditText='Dieselpunk vehicles by bitstyler (Meshy)' if lic else None,
        creditUrl=None, license=lic,
        roleTags=[t for t in ['dieselpunk', 'meshy', 'kickoff', vj.get('class'), vj.get('locomotion'), 'lackmaske' if lm in tree else None] if t],
        meshyName=vj.get('meshy_name'), files=files, thumbnail=th)
gap('Bild', 'Dieselpunk-Wagen R1–R3 · Hero-Bilder (34)', 'Für die neuen Wagen gibt es nur Vergleichsbilder (Original|Blau|Orange|Maske) bzw. Anker-Prüfbilder; die 14 Kickoff-Wagen haben HUD-Bilder. Einheitliche Hero-Bilder per WSB-Hero-Bühne nachziehen.')
gap('Bild', 'Mechanodon, Rasteland Rythm', 'Nur im Gruppenbild neben dem Flame Dragster; Einzelbild fehlt.')
gap('Herkunft', 'Creator je Wagen (Kickoff-Flotte, R1, R2)', 'WSB nennt bitstyler als Urheber der meisten Wagen, aber ohne Zuordnung je Wagen; nur R3 ist belegt (Sammlung Dieselpunk Flightworks, CC0). Keine Lizenzrecherche gemacht.', 'WSB')

# ---------- 3. Turrets + Geschützturm ----------
tk = gjson('50_BLENDER/WSB_TURRETS_R1/data/kfb-vehicle-turret-kit.r1.json')
for t in tk['turrets']:
    gp = '50_BLENDER/WSB_TURRETS_R1/' + t['glb']
    r = gref(gp)
    if t.get('sha256') and t['sha256'] != r['sha256']:
        gap('Prüfung', 'Turret ' + t['id'], 'sha256 im Kit-JSON weicht vom Git-Stand ab.', 'WS0')
    th = thumb_git('50_BLENDER/WSB_TURRETS_R1/belege/turm/kfb_turret_' + t['id'] + '.png', 'einzelbild') or dict(FEHLT)
    add(assetKey='turret:' + t['id'], assetClass='MODEL_3D', title='Turret ' + title(t['id']), category='weapon/vehicle-turret',
        categoryDe='Waffe · Fahrzeug-Turret', collection='KFB Vehicle Turret Kit R1 (aus Quaternius Turret Pack, März 2020)',
        artist='Quaternius (Quelle) · WSB-Umbau', creditText='Turret Pack by Quaternius', creditUrl=None,
        roleTags=[x for x in ['turret', 'fahrzeugwaffe', t.get('weapon'), 'empfohlen' if t.get('recommended') else None] if x],
        files=[dict(r, name=os.path.basename(gp), mime='model/gltf-binary', inboxFileId=None)], thumbnail=th,
        extra={'weapon': t.get('weapon'), 'tris': t.get('tris'), 'joints': list((t.get('joints') or {}).keys())})
for name, kind in (('KFB_Geschuetzturm.r1b.glb', 'Geschützturm (Sockel)'), ('KFB_Geschuetzturm_blaster_a.r1b.glb', 'Geschützturm mit Blaster A')):
    gp = '50_BLENDER/GESCHUETZTURM_R1/glb_r1b/' + name
    add(assetKey='geschuetzturm:' + name.split('.')[0].lower(), assetClass='MODEL_3D', title=kind, category='weapon/geschuetzturm',
        categoryDe='Waffe · Geschützturm', collection='KFB Geschützturm R1b', artist='WSB (KFB) · Quaternius-Vergleich',
        creditText=None, creditUrl=None, roleTags=['geschuetzturm', 'turm', 'kampf'],
        files=[dict(gref(gp), name=name, mime='model/gltf-binary', inboxFileId=None)],
        thumbnail=thumb_git('50_BLENDER/GESCHUETZTURM_R1/belege_r1b/GESCHUETZTURM_R1B_vorschau.jpg', 'hero'))
for p in sorted(tree):
    m = re.match(r'50_BLENDER/GESCHUETZTURM_R1/glb_r1b/kenney_diesel_r1b/KFB_Kenney_(blaster_[a-z])\.diesel\.r1b\.glb$', p)
    if m:
        add(assetKey='kenney-diesel:' + m.group(1), assetClass='MODEL_3D', title='Kenney ' + title(m.group(1)) + ' (Diesel)',
            category='weapon/kenney-blaster-diesel', categoryDe='Waffe · Kenney Blaster (Diesel-Look)',
            collection='Kenney Blaster Kit · KFB Diesel R1b', artist='Kenney (Quelle) · WSB-Umfärbung', creditText='Blaster Kit by Kenney',
            creditUrl=None, roleTags=['kenney', 'blaster', 'diesel', 'waffe'],
            files=[dict(gref(p), name=os.path.basename(p), mime='model/gltf-binary', inboxFileId=None)],
            thumbnail=thumb_git('50_BLENDER/GESCHUETZTURM_R1/belege_r1b/GESCHUETZTURM_R1B_waffen.jpg', 'sammelbild', 'Waffen-Tafel; Einzelbild fehlt'))
gap('Bild', 'Kenney Blaster Diesel (18)', 'Nur die Waffen-Tafel GESCHUETZTURM_R1B_waffen.jpg; Einzelbilder fehlen.')

# ---------- 4. Snowbeast ----------
fig = gjson('50_BLENDER/SNOWBEAST_R1/data/snowbeast.figure.r1g.json')
add(assetKey='figure:snowbeast', assetClass='MODEL_3D', title='The Snowbeast', category='figure/snowbeast', categoryDe='Figur · Snowbeast (Rig_Large)',
    collection='KayKit Monthly Mystery Dez. 2026 · Character 6', artist='Kay Lousberg (KayKit) · KFB-Augen WSB', creditText='KayKit Mystery Series by Kay Lousberg',
    creditUrl=None, roleTags=['figur', 'boss', 'rig_large', 'winter', 'kaykit'],
    files=[dict(gref(fig['body']['path']), name=fig['body']['file'], mime='model/gltf-binary', inboxFileId=None),
           dict(gref('50_BLENDER/SNOWBEAST_R1/data/snowbeast.figure.r1g.json'), name='snowbeast.figure.r1g.json', mime='application/json', inboxFileId=None)],
    thumbnail=thumb_git('50_BLENDER/SNOWBEAST_R1/belege/snowbeast_r1g_im_spiel.jpg', 'hero'),
    figureSsot='KFB_HUB/30_DECISIONS/replies/FIGURES_R1/figures/snowbeast.figure.json')
for p, t, th in (('50_BLENDER/SNOWBEAST_R1/_privat_kauf_asset/props/KFB_Snowbeast_candy_shiv.r1.glb', 'Snowbeast Candy Shiv', None),
                 ('50_BLENDER/SNOWBEAST_MIMIC_R1/_privat_kauf_asset/KFB_Snowbeast_present_mimic_A.r2.glb', 'Present Mimic A', '50_BLENDER/SNOWBEAST_MIMIC_R1/belege/mimic_beissen_ablauf_r2.jpg'),
                 ('50_BLENDER/SNOWBEAST_MIMIC_R1/_privat_kauf_asset/KFB_Snowbeast_present_mimic_B.r2.glb', 'Present Mimic B', '50_BLENDER/SNOWBEAST_MIMIC_R1/belege/mimic_beissen_ablauf_r2.jpg')):
    add(assetKey='snowbeast-prop:' + os.path.basename(p).split('.')[0].lower(), assetClass='MODEL_3D', title=t, category='prop/snowbeast',
        categoryDe='Requisite · Snowbeast', collection='KayKit Monthly Mystery Dez. 2026 · Snowbeast-Requisiten', artist='Kay Lousberg (KayKit)',
        creditText='KayKit Mystery Series by Kay Lousberg', creditUrl=None, roleTags=['snowbeast', 'requisite', 'winter'] + (['mimic', 'animiert'] if 'mimic' in p else ['waffe']),
        files=[dict(gref(p), name=os.path.basename(p), mime='model/gltf-binary', inboxFileId=None)],
        thumbnail=(thumb_git(th, 'sammelbild', 'Ablauf-Bild Beißen (A und B)') if th else dict(FEHLT)))
gap('Bild', 'Snowbeast Candy Shiv', 'Kein Einzelbild der Waffe.')

# ---------- 5. Alien-Biom ----------
al = gjson('50_BLENDER/WSB_ALIEN_BIOM_R1/out/alien_assets_r1.json')
for a in al:
    gp = '50_BLENDER/WSB_ALIEN_BIOM_R1/out/' + a['glb']
    add(assetKey='alien-biom:' + a['id'], assetClass='MODEL_3D', title=title(a['id'].replace('kfb_alien_', 'Alien ')), category='biome/alien',
        categoryDe='Alien-Biom · ' + a.get('kategorie', ''), collection='KFB Alien-Biom R1 (aus Quaternius Ultimate Space Kit)',
        artist='Quaternius (Quelle) · WSB-Umbau', creditText='Ultimate Space Kit by Quaternius', creditUrl=None,
        roleTags=['alien', 'biom', a.get('kategorie')], files=[dict(gref(gp), name=a['glb'], mime='model/gltf-binary', inboxFileId=None)],
        thumbnail=thumb_git('50_BLENDER/WSB_ALIEN_BIOM_R1/belege/alien_biom_6_seeds.jpg', 'sammelbild', 'Sechs Biom-Varianten; Einzelbild fehlt'),
        extra={'hoehe_m': a.get('hoehe_m'), 'tris': a.get('tris')})
gap('Bild', 'Alien-Biom (34)', 'Nur Sammelbilder der Biom-Seeds; Einzelbilder fehlen.')

# ---------- 6. Quaternius-Natur ----------
qn = gjson('50_BLENDER/WSB_QUATERNIUS_NATUR_R1/data/kfb-env-quaternius.r1.json')
q_online = 0
for a in qn['assets']:
    src = a.get('quelle', '')
    lp = os.path.join(os.path.expanduser('~/Dropbox/CLAUDE'), src) if src.startswith('KFB_HUB') else None
    f = {'name': os.path.basename(src), 'mime': 'application/x-blender' if src.endswith('.blend') else 'model/gltf+json',
         'sizeBytes': None, 'sha256': None, 'inboxFileId': None, 'privateRef': None, 'localRef': ('~/Dropbox/CLAUDE/' + src) if lp else src}
    if lp and os.path.exists(lp):
        st = os.stat(lp)
        placeholder = st.st_size == 0 or 'com.dropbox.placeholder' in (os.listxattr(lp) if hasattr(os, 'listxattr') else [])
        if not placeholder and st.st_blocks * 512 >= st.st_size * 0.9:
            f['sizeBytes'] = st.st_size
            f['sha256'] = hashlib.sha256(open(lp, 'rb').read()).hexdigest()
        else:
            q_online += 1
    else:
        q_online += 1
    th = thumb_git('50_BLENDER/WSB_QUATERNIUS_NATUR_R1/' + a['bild'], 'pruefbild', 'Prüfbild aus der Vermessung') if a.get('bild') else dict(FEHLT)
    add(assetKey='quaternius-natur:' + a['id'], assetClass='MODEL_3D', title=title(a['id'][2:]), category='nature/quaternius',
        categoryDe='Natur · ' + a.get('kategorie', ''), collection='Quaternius · ' + a.get('pack', ''), artist='Quaternius',
        creditText=a.get('pack', '') + ' by Quaternius', creditUrl=None, roleTags=['quaternius', a.get('kategorie')] + list(a.get('biome') or []),
        files=[f], thumbnail=th, storage='Quelle nur in Georgs Dropbox (KFB_HUB/50_BLENDER/WSB_QUATERNIUS_NATUR_R1/quelle), nicht im privaten Zweig',
        extra={'hoehe_m': a.get('hoehe_m'), 'tris': a.get('tris'), 'biome': a.get('biome')})
gap('Ablage', 'Quaternius-Natur (354 Quellen)', 'Die Modelle liegen nur als Blend/glTF-Quellen in Dropbox (quelle/), nicht im privaten Zweig, und noch nicht spielfertig (GLB). sha256 und Größe fehlen bei %d von 354 Quellen, weil sie in Dropbox nur als Platzhalter (online, 0 Byte lokal) liegen; deshalb stehen sie nicht in der öffentlichen Projektion. Spielfertige GLBs baut WSB laut Rückgabe nach Georgs Biom-Wahl.' % q_online, 'WSB')

# ---------- 7. Clips ----------
CAT_FILES = ['50_BLENDER/MIXAMO_R1/library_r3/kfb_motion_catalog.mixamo.r3.json',
             '50_BLENDER/MIXAMO_R1/data/kfb_motion_catalog.mixamo.r4_tanz.json',
             '50_BLENDER/MIXAMO_R1/data/kfb_motion_catalog.mixamo.r4_nachlade.json',
             '50_BLENDER/MIXAMO_R1/data/kfb_motion_catalog.mixamo.r5.json',
             '50_BLENDER/MIXAMO_R1/data/kfb_motion_catalog.mixamo.r7.json',
             '50_BLENDER/MIXAMO_R1/data/kfb_motion_catalog.soccer_r1.json',
             '50_BLENDER/MIXAMO_R1/data/kfb_motion_catalog.mixamo.aqua_r1.json']
meta = {}
for cf in CAT_FILES:
    for m in gjson(cf).get('motions', []):
        meta.setdefault(m['id'], dict(m, _catalog=cf))
for cid, m in gjson('50_BLENDER/SNOWBEAST_BOSS_R1/data/kfb_motion_markers.snowbeast_boss.r1.json')['clips'].items():
    meta.setdefault(cid, {'id': cid, 'rolle': m.get('rolle'), 'name': m.get('rolle'), 'group': 'snowbeast_boss', 'desc': 'aus ' + str(m.get('quelle')), 'since': 'boss_r1', '_catalog': 'SNOWBEAST_BOSS_R1/data/kfb_motion_markers.snowbeast_boss.r1.json'})

# Skelett-SVGs (r4, r5, aqua) über Quell-Dateiname bzw. Mixamo-ID
svg_by = {}
for p in tree:
    m = re.match(r'50_BLENDER/MIXAMO_R1/belege/(mixamo_r4|mixamo_r5|aqua_r1)/svg/([^_]+)__(.+)__([0-9a-f-]{36})\.svg$', p)
    if m:
        svg_by[m.group(4)] = p
        svg_by[(m.group(2), m.group(3).replace('_', ' ').lower())] = p
pic_by = {}
for p in tree:
    m = re.match(r'50_BLENDER/MIXAMO_R1/belege/mixamo_r7/spiel/(knight)/(.+)__ausholen\.png$', p)
    if m: pic_by.setdefault(m.group(2), p)
    m = re.match(r'50_BLENDER/SNOWBEAST_BOSS_R1/belege/(.+?)__ausholen__gross_seite\.png$', p)
    if m: pic_by.setdefault(m.group(1), p)
    m = re.match(r'50_BLENDER/LAUFSTUFEN_R1/belege_r1b/kampfbuehne/lauf_(kfb_lauf_[a-z]+)_0000\.png$', p)
    if m: pic_by.setdefault(m.group(1), p)

def clip_thumb(name, m):
    src = (m or {}).get('source') or {}
    mid = (m or {}).get('mixamo_id')
    if mid and mid in svg_by: return thumb_git(svg_by[mid], 'skelett-svg')
    stem = os.path.basename(src.get('path', '')).split(' - ')[0].lower() if isinstance(src, dict) else ''
    for grp in ('haft2h', 'bogen', 'pistole', 'nahkampf', 'faust', 'aqua', 'waffe', 'gewehr', 'schwert'):
        pass
    for k, v in svg_by.items():
        if isinstance(k, tuple) and stem and k[1] == stem: return thumb_git(v, 'skelett-svg')
    if name in pic_by: return thumb_git(pic_by[name], 'einzelbild', 'Ausholen-Pose im Spiel')
    return None

R7SHEET = '50_BLENDER/MIXAMO_R1/belege/mixamo_r7/nahkampf_r7.en.png'
r7sheet_ids = set()
try:
    nk = gjson('50_BLENDER/MIXAMO_R1/belege/mixamo_r7/nahkampf_r7.json')
    r7sheet_ids = set(re.findall(r'kfb_[a-z0-9_]+', json.dumps(nk)))
except Exception:
    pass

def rig_of(path, g):
    names = ' '.join(n.get('name', '') for n in g.get('nodes', []))
    fn = os.path.basename(path)
    if re.search(r'Rig_?Large', fn): return 'KayKit Rig_Large'
    if re.search(r'Rig_?Medium', fn): return 'KayKit Rig_Medium'
    if '/MIXAMO_R1/library' in path: return 'Mixamo-Familie (mixamorig, Hüfte 1,026)'
    if 'mixamorig' in names: return 'Mixamo-Skelett (mixamorig)'
    hips = [n for n in g.get('nodes', []) if n.get('name') == 'hips' and n.get('translation')]
    if hips:
        y = hips[0]['translation'][1]
        if abs(y - 0.4057) < 0.03: return 'KayKit Rig_Medium'
        if abs(y - 1.0413) < 0.05: return 'KayKit Rig_Large'
        return 'KayKit-Skelett (Hüfte %.3f)' % y
    return 'eigenes Rig'

def series_key(path):
    d, fn = os.path.split(path)
    base = re.sub(r'\.?r\d+[a-z]?(?=[._])', '', fn.replace('.glb', ''), count=1)
    return d + '/' + base

def version_rank(path):
    m = re.search(r'\.?r(\d+)([a-z]?)(?=[._])', os.path.basename(path))
    return (int(m.group(1)), m.group(2)) if m else (0, '')

lib_paths = [l.split(' ', 2)[2].rstrip('\n') for l in open(os.path.join(S, 'motion_glbs.txt'))]
newest = {}
for lp in lib_paths:
    k = series_key(lp)
    if k not in newest or version_rank(lp) > version_rank(newest[k]): newest[k] = lp
_g = {lp: gltf_of(blob(tree[lp][0])) for lp in lib_paths}
_names = {lp: {(a.get('name') or '').split('|')[-1] for a in _g[lp].get('animations', [])} for lp in lib_paths}
clip_count = collections.Counter(); no_anim = []; old_versions = []
for lp in lib_paths:
    nw = newest[series_key(lp)]
    fassung = 'alt' if nw != lp and _names[lp] <= _names[nw] else 'aktuell'
    if fassung == 'alt': old_versions.append(lp)
    g = _g[lp]; r = gref(lp)
    anims = g.get('animations', [])
    if not anims:
        no_anim.append(lp); continue
    rig = rig_of(lp, g)
    lib_slug = re.sub(r'\.glb$', '', os.path.basename(lp))
    lib_id = (lp.split('/')[1] + '.' if lp.startswith('50_BLENDER/') else '') + lib_slug
    fam = lp.split('/')[1] if lp.startswith('50_BLENDER/') else lp.split('/')[0].upper()
    for a in anims:
        name = a.get('name') or 'clip_%d' % anims.index(a)
        dur = 0.0
        for smp in a.get('samplers', []):
            mx = g['accessors'][smp['input']].get('max')
            if mx: dur = max(dur, float(mx[0]))
        key = name.split('|')[-1]
        m = meta.get(key) or meta.get(re.sub(r'^kfb_boss_', 'kfb_boss_', key))
        tags = []
        if m:
            tags += [m.get('group'), m.get('suche'), m.get('since'), m.get('rolle')]
            if m.get('pair'): tags.append('paar')
            if m.get('inPlace'): tags.append('in-place')
            if m.get('dance'): tags.append('tanz')
        parts = key.split('_')
        if len(parts) > 2 and parts[0] == 'kfb': tags.append(parts[1])
        tags.append(fam.lower())
        tags = list(dict.fromkeys(t for t in tags if t))
        th = clip_thumb(key, m)
        if not th and key in r7sheet_ids:
            th = thumb_git(R7SHEET, 'sammelbild', 'Werkstattbild Nahkampf R7 (Skelett, 27 Clips)')
        if not th: th = dict(FEHLT)
        clip_count[fam] += 1
        add(assetKey='clip:%s:%s' % (lib_id, key), assetClass='ANIMATION', title=(m or {}).get('name') or title(re.sub(r'^kfb_', '', key)),
            fassung=fassung,
            category='clip/' + ('mixamo' if 'Mixamo' in rig else 'kaykit' if 'KayKit' in rig else 'kfb'), categoryDe='Clip · ' + rig,
            collection='KFB Motion Library · ' + fam + ' · ' + lib_slug,
            artist='Adobe Mixamo (Quelle) · WSB-Bake' if 'Mixamo' in rig or (m and 'mixamo_id' in m) else 'KFB / WSB',
            creditText=None, creditUrl=None, roleTags=tags,
            files=[dict(r, name=os.path.basename(lp), mime='model/gltf-binary', inboxFileId=None)], thumbnail=th,
            clip={'name': key, 'gltfName': name, 'library': lp, 'rig': rig, 'durationSec': round(dur, 3),
                  'frames30': int(round(dur * 30)) + 1 if dur else None, 'tags': tags,
                  'description': (m or {}).get('desc') or (m or {}).get('description'),
                  'mixamoId': (m or {}).get('mixamo_id'), 'inPlace': (m or {}).get('inPlace'),
                  'pair': (m or {}).get('pair'), 'catalog': (m or {}).get('_catalog')})
missing_meta = sum(1 for a in ASSETS if a['assetClass'] == 'ANIMATION' and not a['clip']['catalog'])
gap('Bild', 'Clips ohne Bild', '%d von %d Clips haben weder Skelett-Bild noch Spiel-Pose. Werkstattbilder (Skelett) per vorhandenem Skript nachziehen.' % (
    sum(1 for a in ASSETS if a['assetClass'] == 'ANIMATION' and a['thumbnail']['status'] == 'bild_fehlt'),
    sum(1 for a in ASSETS if a['assetClass'] == 'ANIMATION')))
gap('Metadaten', 'Clips ohne Katalogeintrag', '%d Clips stammen aus Paketen ohne Motion-Katalog (z. B. r6, Bots, Kulturtechniken, Fahrhaltungen); Name, Dauer und Rig sind aus der GLB gelesen, Gruppe/Beschreibung fehlen.' % missing_meta, 'WSB')
if no_anim:
    gap('Prüfung', 'Motion-Dateien ohne Clips', ', '.join(no_anim), 'WS0')
if old_versions:
    gap('Fassungen', 'Ältere Fassungen von Clip-Paketen (%d Dateien)' % len(old_versions),
        'Clips vollständig in einer neueren Fassung enthalten; im Paket mit fassung=alt markiert und nicht in der Projektion: ' + ', '.join(os.path.basename(x) for x in old_versions) +
        '. Die Zuordnung „neueste Fassung“ ist aus der Versionsnummer im Dateinamen abgeleitet; WS0 bestätigt.', 'WS0')
gap('Abgrenzung', 'Mixamo-Bibliotheken library/ und library_r2/', 'Nicht einzeln aufgenommen: library_r3 enthält alle Clips aus r1 und r2 (548 Einträge im r3-Katalog). Ebenso nicht aufgenommen: Armraum-Proben (library_r7/armspace_probe), B9- und N35-Sonderbibliotheken, die öffentliche KFB Motion Library (schon im Librarian).', 'WS0')

# ---------- Ausgabe ----------
for a in ASSETS:
    a['thumbnail'] = a.get('thumbnail') or dict(FEHLT)
    a['kaufpack'] = any('_privat_kauf_asset' in (f.get('path') or '') for f in a['files'])
n_kauf = sum(1 for a in ASSETS if a['kaufpack'])
gap('Sichtbarkeit', 'Kaufpack-Einträge (%d)' % n_kauf, 'Dateien unter _privat_kauf_asset (u. a. Snowbeast, Snowbeast-Requisiten und -Boss-Clips, Laufstufen, Fahrhaltungen) sind Kaufpack-Material. Die Librarian-Site ist öffentlich ohne Anmeldung und liefert laut UPDATE.md kein Kaufpack-Inventar aus. Diese Einträge stehen nur in uebergabe.r1.json (kaufpack=true), nicht in der öffentlichen Projektion. Ob und wie sie im Librarian erscheinen (privater Bereich, nur Name ohne Bild), entscheidet WS0 bzw. Georg.' % (), 'WS0')
summary = collections.Counter(a['category'] for a in ASSETS)
env_ = {'schema': 'kfb.asset-librarian-uebergabe/1', 'targetSchema': 'kfb.asset-intake.v1',
        'projectionSchema': 'kfb.asset-private-projection.v1', 'date': '2026-12-02',
        'source': {'repo': REPO, 'branch': BR, 'commit': P}, 'counts': dict(summary),
        'clipCounts': dict(clip_count), 'total': len(ASSETS),
        'privacy': 'Nur Metadaten und kleine Vorschauen (max. 256 px). Keine Modell- oder Clip-Dateien. Dateien liegen im privaten Zweig assets/private bzw. lokal bei Georg.',
        'references': {'hudBestand': 'KFB_HUB/30_DECISIONS/replies/HUD_BESTAND_R1/ (nur Verweis)',
                       'figurSsot': 'KFB_HUB/30_DECISIONS/replies/FIGURES_R1/figures/snowbeast.figure.json'},
        'assets': ASSETS}
json.dump(env_, open(os.path.join(OUT, 'uebergabe.r1.json'), 'w'), ensure_ascii=False, indent=1)

# Projektion mit dem Projektor aus PR georg-doc/kayfabizarro#380 (tools/asset_registry/private_projection.py, Kopf bd4c99b5)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfb_private_projection_pr380 as PJ
proj_rows, proj_err = [], []
for a in ASSETS:
    if a.get('fassung') == 'alt' or a.get('kaufpack'): continue
    key = re.sub(r'[^a-z0-9]+', '-', a['assetKey'].lower()).strip('-')
    intake = {k: a.get(k) for k in ('schema', 'intakeId', 'assetClass', 'sourceVisibility', 'title', 'artist', 'collection', 'creditText', 'creditUrl', 'license', 'roleTags')}
    intake['files'] = [{'name': f['name'], 'mime': f['mime'], 'sizeBytes': f.get('sizeBytes'), 'sha256': f.get('sha256')} for f in a['files'][:1]]
    intake['sourceOwner'] = 'KFB assets/private (privater Git-Zweig)'
    try:
        row = PJ.project_intake(intake, asset_key=key)
    except PJ.ProjectionError as e:
        proj_err.append((a['assetKey'], str(e))); continue
    row['category'] = a['category']
    if a['assetClass'] == 'ANIMATION':
        c = a['clip']; row['animation'] = {'clipName': c['name'], 'rig': c['rig'], 'durationSec': c['durationSec'], 'library': os.path.basename(c['library'])}
    proj_rows.append(PJ.validate_projection_record(row))
ids = [r['assetId'] for r in proj_rows]
DUPS = [k for k, n in collections.Counter(ids).items() if n > 1]; print('DUPS', len(DUPS), DUPS[:10])
PJ.write_jsonl(__import__('pathlib').Path(os.path.join(OUT, 'projection.public-safe.r1.jsonl')), sorted(proj_rows, key=lambda r: r['assetId']))
if proj_err:
    gap('Projektion', 'Einträge ohne Projektion (%d)' % len(proj_err), 'Der Projektor aus PR #380 lehnt sie ab, meist weil die Dateigröße fehlt (Quelle nur online): ' + '; '.join('%s: %s' % x for x in proj_err[:8]), 'WS0')

with open(os.path.join(OUT, 'clips.r1.tsv'), 'w') as fo:
    fo.write('clip\trig\tdauer_s\tbibliothek\tfassung\ttags\tbild\tsha256_bibliothek\n')
    for a in ASSETS:
        if a['assetClass'] == 'ANIMATION':
            c = a['clip']
            fo.write('\t'.join([c['name'], c['rig'], str(c['durationSec']), c['library'], a.get('fassung',''), ','.join(c['tags']), a['thumbnail']['status'], a['files'][0]['sha256']]) + '\n')
with open(os.path.join(OUT, 'assets.r1.tsv'), 'w') as fo:
    fo.write('assetKey\ttitel\tkategorie\tsammlung\tcreator\tlizenz\tdatei\tsha256\tbild\n')
    for a in ASSETS:
        if a['assetClass'] != 'ANIMATION':
            f0 = a['files'][0]
            fo.write('\t'.join(str(x) for x in [a['assetKey'], a['title'], a['categoryDe'], a['collection'], a.get('artist'),
                                                  (a.get('license') or {}).get('label', ''),
                                                  (f0.get('privateRef') is None and f0.get('localRef')) or f0.get('path') or f0.get('localRef'),
                                                  f0.get('sha256') or 'offen', a['thumbnail']['status']]) + '\n')
json.dump(GAPS, open(os.path.join(OUT, 'luecken.r1.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps({'total': len(ASSETS), 'counts': dict(summary), 'clips': dict(clip_count),
                  'thumbs': collections.Counter(a['thumbnail']['status'] for a in ASSETS), 'gaps': len(GAPS), 'q_online': q_online,
                  'noAnim': no_anim, 'oldVersions': len(old_versions), 'kaufpack': n_kauf, 'projection': len(proj_rows), 'projErr': len(proj_err), 'missingMeta': missing_meta}, ensure_ascii=False, indent=1, default=str))
