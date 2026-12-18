// Standalone geometry and text registration. Coordinates always refer to the unscaled page.
export function pageBox(region) {
  if(!Array.isArray(region)||region.length!==4||!region.every(Number.isFinite))return null;
  let [x,y,w,h]=region;
  if(x<0||y<0||w<=0||h<=0||x+w>1.00001||y+h>1.00001)return null;
  return {x,y,w,h};
}
export function frameSource(view,page,region,maxZoom=4) {
  if(![...view,...page,maxZoom].every(n=>Number.isFinite(n)&&n>0)||view.length!==2||page.length!==2)throw RangeError('Invalid frame');
  const r=pageBox(region);
  if(!r)throw RangeError('Outside page');
  const [W,H]=view,[w,h]=page;
  const z=Math.min(maxZoom,W*.92/(w*r.w),H*.90/(h*r.h));
  function offset(size,scaled,mid){
    return size>=scaled ? (size-scaled)/2 : Math.max(size-scaled,Math.min(0,size/2-mid*scaled));
  }
  return {z,x:offset(W,w*z,r.x+r.w/2),y:offset(H,h*z,r.y+r.h/2)};
}
export function sourceMotion(start,end,progress) {
  const t=Math.max(0,Math.min(1,progress));
  if(t===0||t===1)return {...(t===0?start:end)};
  const f=t*t*t*(10+t*(6*t-15));
  const z=start.z*Math.pow(end.z/start.z,f);
  const a=Math.abs(start.z-end.z)<1e-8?f:(z-start.z)/(end.z-start.z);
  return {z,x:start.x+(end.x-start.x)*a,y:start.y+(end.y-start.y)*a};
}
// Keep the mapping to text runs across OCR spaces, ligatures and hyphens at line breaks.
export function registerText(runs,phrase) {
  const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
  const q=normalize(phrase);
  if(q.length<4||runs.length>25000)return {state:'invalid'};
  let text='',map=[];
  for(const [i,r] of runs.entries()){
    if(!Array.isArray(r)||!pageBox(r.slice(0,4))||typeof r[4]!=='string')return {state:'invalid'};
    const part=normalize(r[4]);
    if(text.length+part.length>1000000)return {state:'invalid'};
    text+=part;
    for(let j=0;j<part.length;j++)map.push(i);
  }
  const i=text.indexOf(q);
  if(i<0)return {state:'missing'};
  if(text.indexOf(q,i+1)>=0)return {state:'ambiguous'};
  const first=map[i],last=map[i+q.length-1];
  let x=1,y=1,right=0,bottom=0;
  for(let k=first;k<=last;k++){
    const [a,b,w,h]=runs[k];
    x=Math.min(x,a);y=Math.min(y,b);right=Math.max(right,a+w);bottom=Math.max(bottom,b+h);
  }
  return {state:'unique',first,last,region:[x,y,right-x,bottom-y]};
}
export function mediaSlot(nodes,anchor,sha) {
  if(!/^[a-f0-9]{64}$/.test(sha))throw Error('Missing file identity');
  const parent=nodes.find(n=>n.id===anchor&&!n.personalMedia);
  if(!parent)throw Error('Missing source panel');
  const id='picture-'+sha;
  if(nodes.some(n=>n.id===id))return null;
  const occupied=new Set(nodes.filter(n=>n.row===parent.row).map(n=>n.col));
  let col=1;
  while(occupied.has(col))col++;
  return {id,row:parent.row,col,layer:parent.layer||0,anchor,personalMedia:true};
}
