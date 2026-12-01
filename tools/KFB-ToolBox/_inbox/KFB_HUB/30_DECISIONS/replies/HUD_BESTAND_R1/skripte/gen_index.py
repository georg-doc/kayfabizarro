import json,re,os
H=os.path.expanduser('~');OUT=H+'/Dropbox/CLAUDE/KFB_HUB/30_DECISIONS/replies/HUD_BESTAND_R1/'
k=json.load(open(OUT+'katalog_r1.json'))
head=open(os.path.dirname(__file__)+'/index_head.md').read()
ids={p['id'] for p in k['teile']}; sids={s['id'] for s in k['boegen']}
names={}
for p in k['teile']: names.setdefault(p['sheet'],set()).add(p['name'])
# Prüfen: alle genannten Teile existieren
bad=[]
for line in head.splitlines():
  for m in re.finditer(r'HB-([A-Z0-9]+(?:-\d\d)?)(?:-(\d\d))?/([a-z0-9_]+)',line):
    pass
for m in re.finditer(r'(HB-[A-Z0-9]+-\d\d(?:-00)?)/([a-z0-9_]+)((?:, [a-z0-9_]+(?:/[a-z0-9_]+)?)*)',head):
  sid=m.group(1)
  if sid.startswith('HB-P70') and not sid.endswith('-00'): sid+='-00'
  if sid not in sids: bad.append(('sheet',sid)); continue
  first=m.group(2); rest=[x.strip() for x in m.group(3).split(',') if x.strip()]
  for nm in [first]+rest:
    nm=nm.split('/')[0]
    if nm in names.get(sid,()): continue
    if any(n.startswith(nm) for n in names.get(sid,())): continue
    bad.append((sid,nm))
wr=sum(1 for p in k['teile'] if p['sheet'].startswith('HB-WR-'))
head=head.replace('431 erkannte Teile auf den Washi-Rohbögen','%d erkannte Teile auf den Washi-Rohbögen (davon %d benannt)'%(wr,sum(1 for p in k['teile'] if p['sheet'].startswith('HB-WR-') and not p['name'].startswith('teil_'))))
head=head.replace('266 Bögen/Teileordner in 50 Sets','%d Bögen/Teileordner in %d Sets'%(len(k['boegen']),len(k['sets'])))
head=head.replace('9 717 Teile','{:,}'.format(len(k['teile'])).replace(',',' ')+' Teile')
L=[head,'## 3 · Sets (Familie, Status, Ort)\n','| Set | Titel | Familie | Status | Anzahl | MB | Ort | Inhalt |','|---|---|---|---|---|---|---|---|']
for r in k['sets']:
  loc=r['loc']+(' · '+r['loc2'] if r['loc2'] else '')
  L.append(f"| {r['code']} | {r['title']} | {r['fam']} | {r['status']} | {r['n']} | {r['mb']} | `{loc}` | {r['what']} |")
L+=['','## 4 · Bögen einzeln (ID, Datei, Größe, Ort)\n','Teileordner stehen als `-00` mit Dateianzahl. Pfade relativ zu `~/Dropbox/CLAUDE/` bzw. privater Zweig.\n','| ID | Datei | Pixel | KB | Familie | Status | Ort |','|---|---|---|---|---|---|---|']
for s in k['boegen']:
  px=f"{s['w']}×{s['h']}" if s.get('w') else (f"{s.get('count')} Dateien" if s.get('count') is not None else '—')
  L.append(f"| {s['id']} | {s['file']} | {px} | {s['bytes']//1000} | {s['family']} | {s['status']} | `{os.path.dirname(s['path']) if s['file']!='(Teileordner)' else s['path']}` |")
L+=['','## 5 · Spiel-Datentabellen `src/data/hud/*.json` (Stand merge/stamm-kandidat-2026-12-01b)\n',
'| Datei | Schema | Inhalt | verweist auf |','|---|---|---|---|',
'| dc-radio.r1.json | dc.radio-skin/1 | Radio-Skin: Bild, Glasfelder, Tastenfelder play/skip/liste/ton, Display-Schrift | radios_r2, icons/leiste.png |',
'| hud-motion.r1.json | kfb.hud-motion/1 | Cartoon-Deformer: Posen lift/icon/spin, Übergänge hover/press/release/out | alle HUD-Knöpfe |',
'| hud-runde.r1.json | kfb.hud-runde/1 | HUD-Runde r1: Leben (Kappe, Mulde, Bett, Füllung), Fluff, Laden | Washi/Papier-Teile |',
'| hud-screen.r1.json | kfb.hud-screen/1 | Bildschirm-Layout je Gruppe (Kartenhalter, Wegpunkt, Fluff, Zahnrad, Radio, Tempo, Aktion, Reise, Rucksack) | 70_HUD/* |',
'| hud-skins.r2.json | — | Skins retro/steam/teal/hazard, 48 Dateien, hudbar, Kontrast, Warnstreifen | smooth_r2 sk_*/hudbar_* |',
'| kfb-clay-kit.r2.json | kfb.clay-kit/1 | Knet-Kit r2 (V-1283/V-1286): panel tab pill track fill knob scroll toggle | 70_HUD/clay_kit_r2 |',
'| kfb-hud-smooth.r2.json | kfb.clay-kit/2 | Glatter HUD-Stil aus Georgs Bögen 03.11.: Teile, Ziel-Teile (cross, bull, scope, radar …) | 70_HUD/smooth_r2 |',
'| kiesel_talk_probe.r1.json | — | Prüfgespräch Gesprächskasten HudKiesel | kiesel_r1 |',
'| ladetexte.r1.json | kfb.ladetexte/1 | Ladetexte (EN) je Lade-Abschnitt | — |',
'| portraet_kiesel_r1.json | kfb-portraet-kiesel-r2 | Porträt-Ausschnitte für 12 Figuren | kiesel_r1 por_* |',
'| washi_teile.r1.json | kfb.hud-washi-teile/1 | Washi-Teile aus HUD_CLAYBOUND_R1 (ps 0,72), Teile mit Maßen, ohne_funktion-Liste | 70_HUD/washi_r1 |',
'','Weitere HUD-Daten: `src/hud/hudFit.r14.json`, Aqua-Kit `KFB_HUB/30_DECISIONS/replies/AQUA_10/hud_kit/kit.json` (536 Teile), Washi-Schnittlisten `70_HUD/washi_r2/MANIFEST_washi_r2.json`, `cd/hud-r11-clay:design/hud-r11/a/AUSSCHNITTE_R11.json` + `BETT_R11E.json`.',
'','## 6 · Hinweise\n',
'- **Verworfen:** HB-MB-* (MixedBag HUD FAILS?, 16 ZIPs) – nicht verwenden. **Nicht freigegeben:** HB-P70-12 skins_r1_kopfradio.',
'- **Nur Referenz:** HB-CB-* (Claybound-Bildschirmfotos, fremdes Spiel), HB-X3-00 (Fremd-Icon-Packs Wenrexa/skymon/Retro-Dungeon).',
'- **Duplikate:** KFB_PERGAMENT_STOFF_R1 2/ = KFB_PERGAMENT_STOFF_R1/; KFB_Teal_Vacuum_Tube_9Slice_Skin_R1 2/ = …R1/; HB-SB-00 = Paket-Kopie von 70_HUD/skins_r1/hud-skins; HB-GT-24/25 = HB-GT-02/04 (sprite_sheets-Kopie); Washi-Rohbögen in Dropbox R8 und R9 blob-gleich mit cd/hud-r10-modi/cd/hud-r11-clay; Paperart-Dateien mit „(1)“ sind Doppel.',
'- **Szenen ohne HUD** in „KFB Claymation Scenes + HUD“ und „KFB Claymation HUD+Fluffer+Doors+Scenelets“ (Dioramen, Tintenmonster, Truhen, Türen, Bühnen) sind nicht indexiert.',
'- **Neu erkannt, nicht geschnitten:** Teile `teil_r<Reihe>c<Spalte>` auf den Washi-Rohbögen haben bbox, aber noch keinen Namen/Ausschnitt; Nummern in `TEILEKARTE_washi_0X.jpg`.',
'- Kategorien im Katalog sind bei Dateiteilen aus dem Dateinamen abgeleitet (Feld `category`), bei Georgs Bögen und Washi-Handbenennung von Hand.']
open(OUT+'INDEX.md','w').write('\n'.join(L)+'\n')
print('bad refs:',bad[:40],len(bad)); print(len(L),'lines')
