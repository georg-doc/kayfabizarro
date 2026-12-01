import json,os,sys,math
sys.path.insert(0,os.path.dirname(__file__))
from grid import grid
H=os.path.expanduser('~');DBX=H+'/Dropbox/CLAUDE/';OUT=DBX+'KFB_HUB/30_DECISIONS/replies/HUD_BESTAND_R1/'
PRIV=H+'/kfb-ws0/kfb-mvp/src/private/'
k=json.load(open(OUT+'katalog_r1.json'))
sheets={s['id']:s for s in k['boegen']}
def P(path):
  if path.startswith('~/'): return H+path[1:]
  return DBX+path
def partfile(p):
  f=p['file'] or ''
  for pre,base in [('assets/private:',PRIV),('lokal-unversioniert:',PRIV)]:
    if f.startswith(pre): return base+f[len(pre):]
  if ':' in f: return None
  return DBX+f
def sheet_items(codes):
  it=[]
  for s in k['boegen']:
    if s['set'] in codes and s['file']!='(Teileordner)' and not s['file'].endswith(('.zip','.psd')):
      it.append((P(s['path']),s['id']+' '+s['file'][:24]))
  return it
def part_items(sid,n=24):
  ps=[p for p in k['teile'] if p['sheet']==sid and partfile(p) and os.path.exists(partfile(p))]
  step=max(1,len(ps)//n)
  return [(partfile(p),sid.replace('-00','')+' '+p['name'][:22]) for p in ps[::step][:n]]
FAM={
 'A_georg_boegen':sheet_items(['GB']),
 'B_washi_papercraft':sheet_items(['WR','WP','PA','V5'])+[(DBX+'KFB Claymation Reference/KFB HUD Skins + UI/KFB Paper HUD 05 GvW.png','HB-P5-02 Paper HUD 05 GvW')]+part_items('HB-P70-15-00',16)+part_items('HB-P70-16-00',12)+part_items('HB-WI-00',10),
 'C_clay_glatt':sheet_items(['CS','CF'])+part_items('HB-GI-00',12)+part_items('HB-MK-00',12)+part_items('HB-P70-02-00',12)+part_items('HB-P70-13-00',30),
 'D_kiesel_toon_pastel':sheet_items(['TC'])+part_items('HB-CD6-00',16)+part_items('HB-CD11-00',16)+part_items('HB-TCP-00',24)+part_items('HB-P70-04-00',12),
 'E_aqua':sheet_items(['AQ','AH','GT'])+part_items('HB-GTP-00',16)+[(DBX+'KFB_HUB/30_DECISIONS/replies/AQUA_10/hud_kit/uebersicht_K%d.png'%i,'HB-AK uebersicht K%d'%i) for i in range(1,11)],
 'F_steampunk_radio':sheet_items(['RS','SI','RA'])+part_items('HB-RG-00',12)+part_items('HB-OR-00',12)+part_items('HB-CFP-00',12)+part_items('HB-P70-10-00',4)+part_items('HB-P70-12-00',8),
 'G_pergament_papier_holo_clean':sheet_items(['CH'])+part_items('HB-PS-00',16)+part_items('HB-P70-06-00',12)+part_items('HB-P70-05-00',22)+part_items('HB-P70-03-00',16),
 'H_referenz_fremd':sheet_items(['CB'])+part_items('HB-X3-00',24),
}
spec=[]
for name,items in FAM.items():
  items=[i for i in items if os.path.exists(i[0])]
  n=len(items);cols=8 if n>24 else 6;cell=190 if n>24 else 240
  grid([i[0] for i in items],OUT+'KONTAKT_%s.jpg'%name,cell=cell,cols=cols,labels=[i[1] for i in items],title='HUD_BESTAND_R1 · '+name+' · %d Bilder (Bögen + Auswahl Teile)'%n)
  print(name,n,os.path.getsize(OUT+'KONTAKT_%s.jpg'%name)//1000,'KB')
