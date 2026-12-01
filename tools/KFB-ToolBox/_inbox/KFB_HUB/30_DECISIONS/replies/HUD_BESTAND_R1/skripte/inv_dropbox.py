import os,sys,json,stat
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
ROOT=os.path.expanduser('~/Dropbox/CLAUDE/KFB Claymation Reference')
DIRS=["KFB HUD Skins + UI","KFB Clean HUD v2","KFB Claymation Scenes + HUD","MixedBag HUD FAILS?","KFB HUD R10 Modi","KFB HUD R11 Clay","KFB HUD R12 Upload","KFB HUD R8 Kiesel Portraet","KFB HUD R9 Kiesel Backpack","KFB Claymation HUD+Fluffer+Doors+Scenelets"]
EXT=('.png','.webp','.jpg','.jpeg','.psd','.svg','.zip','.gif')
out=[]
for d in DIRS:
  for dp,dn,fn in os.walk(os.path.join(ROOT,d)):
    dn[:]=[x for x in dn if not x.endswith('.nosync')]
    for f in fn:
      if not f.lower().endswith(EXT): continue
      p=os.path.join(dp,f); st=os.lstat(p)
      dataless=bool(st.st_flags & 0x40000000) or st.st_size==0
      r={'path':os.path.relpath(p,ROOT),'bytes':st.st_size,'dataless':dataless}
      if not dataless and f.lower().endswith(('.png','.webp','.jpg','.jpeg','.gif','.psd')):
        try:
          im=Image.open(p); r['w'],r['h']=im.size; r['mode']=im.mode
        except Exception as e: r['err']=str(e)[:60]
      out.append(r)
json.dump(out,open(sys.argv[1],'w'),ensure_ascii=False,indent=0)
print(len(out), sum(1 for r in out if r['dataless']))
