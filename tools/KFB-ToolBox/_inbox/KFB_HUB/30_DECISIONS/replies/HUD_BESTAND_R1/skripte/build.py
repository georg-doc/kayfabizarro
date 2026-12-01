#!/usr/bin/env python3
# HUD_BESTAND_R1 Build: Katalog, Ausschnitte, Teilekarten, Bogenliste
import os, sys, json, glob, hashlib, subprocess, re
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
Image.MAX_IMAGE_PIXELS = None
sys.path.insert(0, os.path.dirname(__file__))
from sets import SETS, P70
import labels as L
import detect as D

HOME = os.path.expanduser('~')
DBX = HOME + '/Dropbox/CLAUDE/'
OUT = DBX + 'KFB_HUB/30_DECISIONS/replies/HUD_BESTAND_R1/'
CUT = HOME + '/kfb-ws0/hud-bestand-r1-wt/src/private/70_HUD/bestand_r1/'
PRIV = HOME + '/kfb-ws0/kfb-mvp/src/private/70_HUD/'
SCR = os.path.dirname(os.path.dirname(__file__)) + '/'
os.makedirs(OUT, exist_ok=True); os.makedirs(CUT, exist_ok=True)
FONT = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 13)
FONTB = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 15)

def sha256(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''): h.update(b)
    return h.hexdigest()

def imsize(p):
    try:
        im = Image.open(p); return im.size, im.mode
    except Exception: return (None, None), None

STATE_RX = [(r'(_a|_active|_aktiv|_on|_an|_glow|_voll|_leuchtend)$', 'aktiv/an'), (r'_hover$', 'hover'), (r'(_off|_aus|_leer\d*|_disabled)$', 'aus/leer'), (r'_down$', 'gedrückt')]
COL_RX = [('blau|blue|reactor', 'blau'), ('gruen|green|slime|salbei', 'gruen'), ('gelb|yellow|hazard|gold', 'gelb'), ('koralle|coral|lachs|rot|red', 'rot/koralle'), ('creme|cream|ivory', 'creme'), ('teal|cyan|aqua', 'teal'), ('grau|gray|grey', 'grau'), ('lila|violet|purple', 'lila'), ('dunkel|dark', 'dunkel')]
CAT_RX = [
 (r'(^|_)(close|x|kreuz)(_|\.|$)|close_x|_x\b', 'close_x'),
 (r'toggle|schalter|switch|kaestchen', 'schalter'),
 (r'slider|regler|knob|scroll', 'regler'),
 (r'tacho|speed|tempo|lap|runde|countdown|position', 'racer'),
 (r'hp_|bar_fill|balken|fill|track|_bar|bar\d|hudbar|fluff_leiste|leiste_fluff|progress', 'balken'),
 (r'radio|funk', 'radio'),
 (r'kompass|compass|map|karte_rund|minimap|pin|marker|wegpunkt|wp_|band_', 'kompass_karte'),
 (r'portr|por_|portrait|ring', 'portraetrahmen'),
 (r'chat|talk|bubble|blase', 'sprechblase'),
 (r'bell|glocke|notif|lampe|laterne', 'benachrichtigung'),
 (r'badge|rosette|medal|medaille|star|stern|crown|krone|laurel|lorbeer|shield|schild|belt|emblem|wings|pokal|trophy|sparkle', 'abzeichen'),
 (r'wimpel|pennant|fahne|flag|banner', 'wimpel'),
 (r'tab', 'tab'),
 (r'chev|arrow|pfeil|back|left|right|next|prev|up|down|tri_|forward|rewind', 'pfeil_chevron'),
 (r'pill|pille', 'pille'),
 (r'bed|bett|btn|knopf|button|plaque|plakette|slot|chip|tile|kachel', 'knopfbett'),
 (r'panel|fenster|frame|rahmen|palette|tafel|glas|window|card_blank|flyout|tag|streifen|papier|leiste', 'panel_rahmen'),
 (r'veh_|car|fahrzeug|roadster|cruiser|racer', 'fahrzeug'),
 (r'hero|held|x_|w_sword|gatling|granat|blaster|bomb|rocket_launcher|jetpack|jet_', 'held_asset'),
 (r'fluff', 'fluff'),
 (r'^(i_|g_|k2|r_|sk_|icon|glyph|ruf_|rb_|s_|sq_)', 'icon'),
]
def classify(name):
    n = name.lower()
    base = re.sub(r'\.(png|webp|jpg|jpeg)$', '', n)
    cat = 'sonstiges'
    for rx, c in CAT_RX:
        if re.search(rx, base): cat = c; break
    st = 'normal'
    for rx, s in STATE_RX:
        if re.search(rx, base): st = s; break
    col = None
    for rx, c in COL_RX:
        if re.search(rx, base): col = c; break
    return cat, st, col

# ---------- 1. Bögen / Sets ----------
sheets, parts, setrows = [], [], []
def rel(p): return p.replace(DBX, '').replace(HOME + '/', '~/')

def resolve(globs, srcbase):
    fs = []
    for g in globs:
        fs += glob.glob(srcbase + g, recursive=True)
    return sorted(set(f for f in fs if os.path.isfile(f)))

for S in SETS:
    base = DBX
    if S['src'] == 'hub': base = DBX
    files = resolve(S['glob'], base)
    if S['code'] == 'RS':  # nur Stamm-Bilder, keine Unterordner
        files = sorted(set(f for f in files if os.path.dirname(f).endswith('KFB HUD Skins + UI') and 'Paper HUD 05' not in f))
    S['files'] = files
    tot = sum(os.path.getsize(f) for f in files)
    dataless = [f for f in files if os.lstat(f).st_flags & 0x40000000 or os.path.getsize(f) == 0]
    setrows.append(dict(code=S['code'], title=S['title'], fam=S['fam'], status=S['status'], mode=S['mode'], n=len(files), mb=round(tot / 1e6, 1),
                        loc=rel(os.path.commonpath(files)) if files else '—', loc2=S.get('loc2', ''), what=S['what'], nur_online=len(dataless)))
    if S['mode'] == 'sheets':
        for i, f in enumerate(files, 1):
            (w, h), mode = imsize(f) if not f.endswith('.zip') else ((None, None), None)
            sid = f"HB-{S['code']}-{i:02d}"
            sheets.append(dict(id=sid, set=S['code'], file=os.path.basename(f), path=rel(f), bytes=os.path.getsize(f), w=w, h=h, mode=mode,
                               family=S['fam'], status=S['status']))
    else:
        sid = f"HB-{S['code']}-00"
        sheets.append(dict(id=sid, set=S['code'], file='(Teileordner)', path=setrows[-1]['loc'], bytes=tot, w=None, h=None, family=S['fam'], status=S['status'], count=len(files)))
        for f in files:
            (w, h), mode = imsize(f)
            cat, st, col = classify(os.path.basename(f))
            parts.append(dict(id=f"{sid}/{os.path.splitext(os.path.basename(f))[0]}", sheet=sid, name=os.path.splitext(os.path.basename(f))[0], category=cat, colour=col, state=st,
                              bbox=None, w=w, h=h, file=rel(f), family=S['fam']))

# private 70_HUD (Liste aus @cfaebc1b + unversionierte holo_r1/radios_r1)
tree = open(SCR + 'hud_tree.txt').read().splitlines()
tracked = {}
for ln in tree:
    meta, path = ln.split('\t'); _, _, blob, size = meta.split()
    tracked[path] = (blob, int(size))
for i, (fold, fam, status, what) in enumerate(P70, 1):
    sid = f'HB-P70-{i:02d}'
    files = sorted(glob.glob(PRIV + fold + '/**/*', recursive=True))
    files = [f for f in files if os.path.isfile(f)]
    imgs = [f for f in files if f.lower().endswith(('.png', '.webp', '.jpg'))]
    n_tracked = sum(1 for p in tracked if p.startswith('70_HUD/' + fold + '/'))
    tot = sum(os.path.getsize(f) for f in files)
    loc = f'assets/private @cfaebc1b 70_HUD/{fold}/' if n_tracked else f'nur ~/kfb-ws0/kfb-mvp/src/private/70_HUD/{fold}/ (unversioniert)'
    setrows.append(dict(code=f'P70-{i:02d}', title=f'70_HUD/{fold}', fam=fam, status=status, mode='folder', n=len(imgs), mb=round(tot / 1e6, 1), loc=loc,
                        loc2=f'{n_tracked} Dateien versioniert' if n_tracked else '', what=what, nur_online=0))
    sheets.append(dict(id=sid + '-00', set=f'P70-{i:02d}', file='(Teileordner)', path=loc, bytes=tot, family=fam, status=status, count=len(imgs)))
    for f in imgs:
        relp = f.replace(PRIV, '70_HUD/')
        (w, h), mode = imsize(f)
        cat, st, col = classify(os.path.basename(f))
        parts.append(dict(id=f"{sid}/{relp.split('/',2)[2].rsplit('.',1)[0]}", sheet=sid + '-00', name=os.path.splitext(os.path.basename(f))[0], category=cat, colour=col, state=st,
                          bbox=None, w=w, h=h, file=('assets/private:' if relp in tracked else 'lokal-unversioniert:') + relp, family=fam))

# washi_r2-Manifest: Bögen + bbox nachtragen
mw = json.load(open(PRIV + 'washi_r2/MANIFEST_washi_r2.json'))
WR_BBOX = {}
for t in mw['teile']:
    WR_BBOX.setdefault(os.path.basename(t['bogen']).split('_')[0] + '_' + os.path.basename(t['bogen']).split('_')[1], []).append((t['bbox'], 'assets/private:70_HUD/washi_r2/' + t['datei']))
    for p in parts:
        if p['file'].endswith('70_HUD/washi_r2/' + t['datei']):
            p['bbox'] = t['bbox']; p['source_sheet'] = 'washi_' + os.path.basename(t['bogen']).split('_')[1]

# R11 Ausschnitte
r11 = json.loads(subprocess.run(['git', '-C', HOME + '/kfb-ws0/kfb-mvp', 'show', '258786c59:design/hud-r11/a/AUSSCHNITTE_R11.json'], capture_output=True, text=True,
                                env=dict(os.environ, GIT_NO_LAZY_FETCH='1')).stdout)
for t in [t for t in r11['teile'] if 'bbox' in t and 'bogen' in t]:
    k = os.path.basename(t['bogen']).split('_')[0] + '_' + os.path.basename(t['bogen']).split('_')[1]
    WR_BBOX.setdefault(k, []).append((t['bbox'], 'cd/hud-r11-clay:design/' + t['datei']))

# Aqua-Kit
kit = json.load(open(DBX + 'KFB_HUB/30_DECISIONS/replies/AQUA_10/hud_kit/kit.json'))
AQMAP = {'knopf-lang': 'knopfbett', 'knopf-breit': 'knopfbett', 'rund': 'knopfbett_rund', 'quadrat': 'knopfbett_eckig', 'teil-hoch': 'panel_rahmen', 'rahmen-lang': 'panel_rahmen',
         'rahmen-breit': 'panel_rahmen', 'rahmen-hoch': 'panel_rahmen', 'rahmen-leiste': 'panel_rahmen', 'leiste-schmal': 'balken', 'ring': 'portraetrahmen', 'steg-senkrecht': 'sonstiges'}
parts = [p for p in parts if p['sheet'] != 'HB-AK-00']
for t in kit['teile']:
    parts.append(dict(id='HB-AK-00/' + t['id'], sheet='HB-AK-00', name=t['id'], category=AQMAP.get(t['art'], 'sonstiges'), art=t['art'], colour=t['farbe'], state='normal', bbox=None,
                      w=t['w'], h=t['h'], file='KFB_HUB/30_DECISIONS/replies/AQUA_10/hud_kit/' + t['datei'], glas=t.get('glas'), quellbogen=t['quelle'], family='Aqua (Teal/Gold/Dunkel)'))

# ---------- 2. Georg-Bögen: Erkennung, Benennung, Ausschnitte ----------
GBDIR = DBX + 'KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Georg Boegen 2026-12-01/'
gb_files = {'georg_01': 'georg_01_knopf_betten_blanko.webp', 'georg_02': 'georg_02_washi_panels_schalter_leisten.webp', 'georg_03': 'georg_03_icons_rund_eckig_wimpel_pille_badges_racer.webp'}
gb_sid = {s['file']: s['id'] for s in sheets if s['set'] == 'GB'}
gb_fam = {'georg_01': 'Clay-Bett (Sand, glatt)', 'georg_02': 'Washi-Papercraft', 'georg_03': 'Washi-Filz (Filz auf Creme)'}
manifest = dict(schema='kfb.hud-bestand-cut/1', stand='2026-12-01', regel='Ausgeschnitten aus Georgs Bögen 01.12.: 4 px Rand, Bogenmaßstab 1:1, nie nachgezeichnet, nie skaliert; Nachbarteile im Rand transparent; Bogen-Schleier alpha<=12 -> 0; Schattenhof höchstens 10 px um den Kern (alpha>128). bbox = Kern, schnitt = Ausschnittmaß im Bogen.',
                quelle='Dropbox KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Georg Boegen 2026-12-01/', teile=[])
ALPHA_FLOOR = 12; PAD = 4; HALO = 10

def cut_sheet(key, names):
    path = GBDIR + gb_files[key]
    im = np.array(Image.open(path).convert('RGBA')); H, W = im.shape[:2]; a = im[:, :, 3]
    comps, lab = D.detect(path, thr=128, dil=1)
    assert len(comps) == len(names), (key, len(comps), len(names))
    core = np.zeros(a.shape, np.int32)
    for c in comps: core[(lab == c['lab']) & (a > 128)] = c['lab']
    # weiche Pixel dem nächsten Kern zuordnen
    dist, (iy, ix) = nd.distance_transform_edt(core == 0, return_indices=True)
    owner = core[iy, ix]; owner[a <= ALPHA_FLOOR] = 0; owner[dist > HALO] = 0
    sid = gb_sid[gb_files[key]]
    os.makedirs(CUT + key, exist_ok=True)
    res = []
    for c, nm in zip(comps, names):
        name, cat, gly, col, st = nm
        m = owner == c['lab']
        ys, xs = np.nonzero(m)
        x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
        cx0, cy0, cx1, cy1 = max(0, x0 - PAD), max(0, y0 - PAD), min(W, x1 + PAD), min(H, y1 + PAD)
        crop = im[cy0:cy1, cx0:cx1].copy(); mm = m[cy0:cy1, cx0:cx1]
        foreign = ((owner[cy0:cy1, cx0:cx1] != 0) & ~mm)
        border = nd.binary_dilation(mm, iterations=1) & foreign
        ca = crop[:, :, 3]
        # sichtbare Berührung: an der Grenze haben beide Seiten deutliche Deckkraft (>64)
        inner = nd.binary_dilation(border, iterations=1) & mm
        touch_alpha = int(max(ca[border].max() if border.any() else 0, 0))
        own_alpha = int(ca[inner].max()) if inner.any() else 0
        touch = border.any() and min(touch_alpha, own_alpha) > 64
        crop[~mm, 3] = 0
        fn = f'{key}/{name}.png'
        Image.fromarray(crop).save(CUT + fn, optimize=True)
        cys, cxs = np.nonzero(core == c['lab'])
        bbox = [int(cxs.min()), int(cys.min()), int(cxs.max() - cxs.min() + 1), int(cys.max() - cys.min() + 1)]
        clean = not touch
        e = dict(datei=fn, bogen=gb_files[key], bogen_id=sid, bbox=bbox, schnitt=[int(cx0), int(cy0), int(cx1 - cx0), int(cy1 - cy0)], w=int(cx1 - cx0), h=int(cy1 - cy0),
                 sha256=sha256(CUT + fn), sauber=clean, grenz_alpha=min(touch_alpha, own_alpha) if border.any() else 0, nachbar_im_rand_ausgeblendet=int(foreign.sum()), rand_beschnitten=bool(cx0 == 0 or cy0 == 0 or cx1 == W or cy1 == H))
        manifest['teile'].append(e)
        p = dict(id=f'{sid}/{name}', sheet=sid, name=name, category=cat, glyph=gly, colour=col, state=st, bbox=bbox, w=bbox[2], h=bbox[3],
                 file='bestand_r1:' + fn if clean else None, cut_candidate='bestand_r1:' + fn, cut_clean=clean, family=gb_fam[key], row=c['row'], col=c['col'])
        res.append(p)
    return res, comps

g01c, _ = D.detect(GBDIR + gb_files['georg_01'], thr=128, dil=1)
g01names = [L.g01_label(c['row'], c['col'], c['bbox']) for c in g01c]
gbparts = {}
for key, names in [('georg_01', g01names), ('georg_02', L.G02), ('georg_03', L.G03)]:
    gbparts[key], _ = cut_sheet(key, names)
    parts += gbparts[key]
# R11-Bett = georg_01 Reihe 2 rechts
for p in gbparts['georg_01']:
    if p['row'] == 2 and p['col'] == 2:
        p['in_gebrauch'] = 'cd/hud-r11-clay design/hud-r11/a/bed_l|m|r.png + bed_on_* (BETT_R11E.json, Quelle Georg-Upload grafik-2220e43a.png = dieser Bogen)'
json.dump(manifest, open(CUT + 'MANIFEST_bestand_r1.json', 'w'), ensure_ascii=False, indent=1)

# ---------- 3. Washi-Rohbögen: Erkennung + bekannte Ausschnitte + Handbenennung ----------
WRDIR = DBX + 'KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/raw/'
WIDIR = WRDIR.replace('/raw/', '/icons/')
wr_sid = {s['file'][:8]: s['id'] for s in sheets if s['set'] == 'WR'}
wr_named = {}
def overlap(b, c):
    ax0, ay0, aw, ah = b; bx0, by0, bw, bh = c
    ix = max(0, min(ax0 + aw, bx0 + bw) - max(ax0, bx0)); iy = max(0, min(ay0 + ah, by0 + bh) - max(ay0, by0))
    return ix * iy / max(1, min(aw * ah, bw * bh))
icon_files = sorted(glob.glob(WIDIR + '*.png'))
for f in sorted(glob.glob(WRDIR + '*.png')):
    k = os.path.basename(f)[:8]; sid = wr_sid[k]
    comps, lab = D.detect(f, thr=128, dil=1, minarea=150)
    im = np.array(Image.open(f).convert('RGBA'))
    scale = 1400 / im.shape[1]
    named = {}
    for bb, cutf in WR_BBOX.get(k, []):
        best = max(comps, key=lambda c: overlap(c['bbox'], bb)) if comps else None
        if best and overlap(best['bbox'], bb) > 0.5: named[best['lab']] = (os.path.splitext(os.path.basename(cutf))[0], cutf, 'vorhandener Ausschnitt')
    absorbed, union_bbox = set(), {}
    if k == 'washi_08':  # Glyphen per Vorlagenabgleich (FFT, Alpha-Kanal) im Bogen finden
        from scipy.signal import fftconvolve
        S_a = im[:, :, 3].astype(np.float64) / 255.0
        for icf in icon_files:
            ic = np.array(Image.open(icf).convert('RGBA')); ih, iw = ic.shape[:2]
            T = ic[:, :, 3].astype(np.float64) / 255.0
            # SSD = sum S^2 - 2 sum S*T + sum T^2 über Fenster
            ones = np.ones_like(T)
            s2 = fftconvolve(S_a ** 2, ones[::-1, ::-1], mode='valid')
            st = fftconvolve(S_a, T[::-1, ::-1], mode='valid')
            ssd = s2 - 2 * st + (T ** 2).sum()
            y, x = np.unravel_index(np.argmin(ssd), ssd.shape)
            err = ssd[y, x] / T.size
            if err > 0.01: print('WARN Glyphe nicht gefunden', os.path.basename(icf), err); continue
            inside = [c for c in comps if x <= c['bbox'][0] + c['bbox'][2] / 2 <= x + iw and y <= c['bbox'][1] + c['bbox'][3] / 2 <= y + ih]
            if not inside: continue
            main = max(inside, key=lambda c: c['area'])
            for c in inside:
                if c is not main: absorbed.add(c['lab'])
            xs0 = min(c['bbox'][0] for c in inside); ys0 = min(c['bbox'][1] for c in inside)
            xs1 = max(c['bbox'][0] + c['bbox'][2] for c in inside); ys1 = max(c['bbox'][1] + c['bbox'][3] for c in inside)
            union_bbox[main['lab']] = [int(xs0), int(ys0), int(xs1 - xs0), int(ys1 - ys0)]
            named[main['lab']] = (os.path.splitext(os.path.basename(icf))[0], 'cd/hud-r11-clay:design/hud-washi/icons/' + os.path.basename(icf), 'vorhandener Ausschnitt (Schnitt bei x=%d y=%d, %dx%d)' % (x, y, iw, ih))
    for (px, py), nm, cat, st, col in L.WASHI_POINTS.get(k, []):
        X, Y = px / scale, py / scale
        hit = [c for c in comps if c['bbox'][0] <= X <= c['bbox'][0] + c['bbox'][2] and c['bbox'][1] <= Y <= c['bbox'][1] + c['bbox'][3]]
        if not hit: print('WARN kein Teil an', k, nm); continue
        c = min(hit, key=lambda c: c['bbox'][2] * c['bbox'][3])
        if c['lab'] not in named: named[c['lab']] = (nm, None, 'Handbenennung', cat, st, col)
    wr_named[k] = (comps, named)
    for c in comps:
        if c['lab'] in union_bbox: c['bbox'] = union_bbox[c['lab']]
    comps = [c for c in comps if c['lab'] not in absorbed]
    wr_named[k] = (comps, named)
    for n, c in enumerate(comps, 1):
        nmd = named.get(c['lab'])
        if nmd:
            nm, cutf = nmd[0], nmd[1]
            cat, st, col = (nmd[3], nmd[4], nmd[5]) if len(nmd) > 3 else classify(nm)
        else:
            nm, cutf, (cat, st, col) = f'teil_r{c["row"]}c{c["col"]}', None, ('unbestimmt', 'normal', None)
        parts.append(dict(id=f'{sid}/{nm}', sheet=sid, name=nm, category=cat, colour=col, state=st, bbox=c['bbox'], w=c['bbox'][2], h=c['bbox'][3], file=cutf,
                          family='Washi-Papercraft', row=c['row'], col=c['col'], benennung=nmd[2] if nmd else 'automatisch erkannt, unbenannt'))

# ---------- 4. Teilekarten (Georg + Washi) ----------
def teilekarte(path, plist, out, title):
    im = Image.open(path).convert('RGBA'); bg = Image.new('RGBA', im.size, (70, 70, 70, 255)); bg.alpha_composite(im)
    bg = bg.convert('RGB'); d = ImageDraw.Draw(bg)
    for i, p in enumerate(plist, 1):
        x, y, w, h = p['bbox']
        colr = (0, 220, 120) if p.get('cut_clean', True) and not p['name'].startswith('teil_r') else ((255, 200, 0) if p['name'].startswith('teil_r') else (255, 60, 60))
        d.rectangle([x, y, x + w, y + h], outline=colr, width=2)
        lbl = str(i)
        tw = d.textlength(lbl, font=FONTB)
        d.rectangle([x, y, x + tw + 6, y + 18], fill=(0, 0, 0)); d.text((x + 3, y + 1), lbl, fill=colr, font=FONTB)
    # Legende rechts
    rows = [f'{i:>3}  {p["name"]}' for i, p in enumerate(plist, 1)]
    colw = 300; per = max(1, (bg.height - 40) // 17); ncol = (len(rows) + per - 1) // per
    canvas = Image.new('RGB', (bg.width + ncol * colw + 20, bg.height + 30), (30, 30, 30)); canvas.paste(bg, (0, 30))
    dc = ImageDraw.Draw(canvas); dc.text((8, 6), title, fill=(255, 255, 255), font=FONTB)
    for j, r in enumerate(rows):
        dc.text((bg.width + 10 + (j // per) * colw, 36 + (j % per) * 17), r[:44], fill=(230, 230, 200), font=FONT)
    canvas.thumbnail((2600, 2600)); canvas.save(out, quality=78)

for key in ['georg_01', 'georg_02', 'georg_03']:
    teilekarte(GBDIR + gb_files[key], gbparts[key], OUT + f'TEILEKARTE_{key}.jpg', f'{gb_sid[gb_files[key]]} · {gb_files[key]} · Nummer = Reihenfolge im Katalog · grün = sauberer Ausschnitt, rot = berührt Nachbarn')
for f in sorted(glob.glob(WRDIR + '*.png')):
    k = os.path.basename(f)[:8]; sid = wr_sid[k]
    pl = [p for p in parts if p['sheet'] == sid]
    teilekarte(f, pl, OUT + f'TEILEKARTE_{k}.jpg', f'{sid} · {os.path.basename(f)} · grün = benannt/vorhandener Ausschnitt, gelb = erkannt, unbenannt')

# ---------- 5. Katalog schreiben ----------
for p in parts:
    if p['sheet']=='HB-X3-00': p['category']='fremd_referenz'

from collections import Counter
cat_count = Counter(p['category'] for p in parts)
katalog = dict(schema='kfb.hud-bestand/1', stand='2026-12-01', erstellt_von='WS0-Unterstation HUD_BESTAND_R1',
               regeln=['Teile nie über Originalgröße, nie ungleichmäßig skalieren, nie nachzeichnen (kfb-hud-hard-rules, WASHI_VORLAGEN.md).',
                       'Fehlt ein Teil: nicht basteln – LUECKEN.md / Sammelauftrag an Georg.',
                       'bbox = [x, y, w, h] in Bogenpixeln; file = vorhandene Schnittdatei (Präfix: assets/private:, lokal-unversioniert:, cd/<branch>:, bestand_r1: = neue Ausschnitte dieser Inventur, sonst Dropbox-relativ zu ~/Dropbox/CLAUDE/).'],
               anzahl=dict(boegen_und_ordner=len(sheets), teile=len(parts), je_kategorie=dict(cat_count.most_common())),
               sets=setrows, boegen=sheets, teile=parts)
json.dump(katalog, open(OUT + 'katalog_r1.json', 'w'), ensure_ascii=False, indent=1)
json.dump(dict(setrows=setrows, sheets=sheets), open(SCR + 'build_summary.json', 'w'), ensure_ascii=False)
print('sheets', len(sheets), 'parts', len(parts)); print(cat_count.most_common())
print('cuts', len(manifest['teile']), 'clean', sum(t['sauber'] for t in manifest['teile']))
for k, (comps, named) in wr_named.items(): print(k, 'comps', len(comps), 'named', len(named))
