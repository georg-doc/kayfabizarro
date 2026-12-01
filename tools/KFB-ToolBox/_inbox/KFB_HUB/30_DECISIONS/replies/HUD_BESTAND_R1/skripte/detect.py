import sys,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
def detect(path,thr=24,dil=3,minarea=400,rowtol=None):
  im=np.array(Image.open(path).convert('RGBA'));a=im[:,:,3]
  m=a>thr
  md=nd.binary_dilation(m,iterations=dil)
  lab,n=nd.label(md)
  objs=nd.find_objects(lab)
  comps=[]
  for i,s in enumerate(objs):
    area=int((m[s]&(lab[s]==i+1)).sum())
    if area<minarea: continue
    y0,y1=s[0].start,s[0].stop;x0,x1=s[1].start,s[1].stop
    # shrink dilation
    sub=m[s]&(lab[s]==i+1);ys,xs=np.nonzero(sub)
    comps.append({'lab':i+1,'bbox':[int(x0+xs.min()),int(y0+ys.min()),int(xs.max()-xs.min()+1),int(ys.max()-ys.min()+1)],'area':area})
  # row grouping
  comps.sort(key=lambda c:c['bbox'][1]+c['bbox'][3]/2)
  rows=[];
  for c in comps:
    cy=c['bbox'][1]+c['bbox'][3]/2
    if rows and abs(cy-rows[-1]['cy'])< (rowtol or max(20,c['bbox'][3]*0.45)): rows[-1]['items'].append(c); rows[-1]['cy']=(rows[-1]['cy']*(len(rows[-1]['items'])-1)+cy)/len(rows[-1]['items'])
    else: rows.append({'cy':cy,'items':[c]})
  out=[]
  for r,row in enumerate(rows):
    row['items'].sort(key=lambda c:c['bbox'][0])
    for k,c in enumerate(row['items']): c['row']=r+1;c['col']=k+1;out.append(c)
  return out,lab
if __name__=='__main__':
  p=sys.argv[1];thr=int(sys.argv[2]) if len(sys.argv)>2 else 24
  out,_=detect(p,thr)
  for c in out: print(c['row'],c['col'],c['bbox'],c['area'])
  print('N',len(out))
