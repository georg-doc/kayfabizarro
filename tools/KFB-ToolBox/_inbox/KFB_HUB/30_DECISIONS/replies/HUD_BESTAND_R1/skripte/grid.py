import sys,os,json,math
from PIL import Image,ImageDraw,ImageFont
Image.MAX_IMAGE_PIXELS=None
def checker(w,h,s=12):
  im=Image.new('RGB',(w,h),(200,200,200));d=ImageDraw.Draw(im)
  for y in range(0,h,s):
    for x in range(0,w,s):
      if (x//s+y//s)%2: d.rectangle([x,y,x+s-1,y+s-1],fill=(232,232,232))
  return im
def grid(files,out,cell=260,cols=6,labels=None,title=None):
  n=len(files);rows=math.ceil(n/cols);lh=16;th=22 if title else 0
  G=Image.new('RGB',(cols*cell,rows*(cell+lh)+th),(40,40,40));d=ImageDraw.Draw(G)
  try: f=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',12); ft=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',16)
  except: f=ft=None
  if title: d.text((6,3),title,fill=(255,255,255),font=ft)
  for i,p in enumerate(files):
    x=(i%cols)*cell;y=th+(i//cols)*(cell+lh)
    try:
      im=Image.open(p);im.draft('RGB',(cell*2,cell*2));im=im.convert('RGBA');im.thumbnail((cell-6,cell-6))
      bg=checker(im.width,im.height);bg.paste(im,(0,0),im);G.paste(bg,(x+3+(cell-6-im.width)//2,y+3+(cell-6-im.height)//2))
    except Exception as e: d.text((x+5,y+5),'ERR',fill=(255,0,0))
    lab=(labels[i] if labels else os.path.basename(p))[:38]
    d.text((x+3,y+cell),lab,fill=(255,255,180),font=f)
  G.save(out,quality=80)
if __name__=='__main__':
  spec=json.load(open(sys.argv[1]))
  for s in spec: grid(s['files'],s['out'],s.get('cell',260),s.get('cols',6),s.get('labels'),s.get('title'))
