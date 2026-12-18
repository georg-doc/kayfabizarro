// One route can be restaged without changing any stored stop or evidence identity.
export function routeFrame(nodes,edges,id,previous,opening){
  const n=nodes.find(x=>x.id===id);
  if(!n)throw Error('Missing focus');
  const valid=k=>nodes.some(x=>x.id===k);
  const related=edges.filter(x=>x.from===id||x.to===id).map(x=>x.from===id?x.to:x.from);
  const near=nodes.filter(x=>x.id!==id).sort((a,b)=>
    Math.abs(a.row-n.row)+Math.abs(a.col-n.col)-Math.abs(b.row-n.row)-Math.abs(b.col-n.col));
  const group=[...new Set([id,...(opening?[]:[previous]),...related,...near.map(x=>x.id)].filter(valid))];
  return group.slice(0,opening?3:2);
}
export function cameraPose(a,b,f){
  const u=Math.min(1,Math.max(0,f)),t=u*u*(3-2*u);
  const out={};
  for(const key of ['tx','ty','tz','yaw','pitch'])out[key]=a[key]+(b[key]-a[key])*t;
  out.s=Math.exp(Math.log(a.s)*(1-t)+Math.log(b.s)*t);
  return out;
}
export function focusBeat(p){
  return Math.min(1,Math.max(0,(p-.08)/.31));
}
export function canvasProjection(nodes,edges){
  const ids=new Set(nodes.map(n=>n.id));
  if(ids.size!==nodes.length || edges.some(e=>!ids.has(e.from)||!ids.has(e.to)))throw Error('Unresolved connection');
  const base=nodes.map(n=>({id:n.id,type:'text',x:Math.round(n.x),y:Math.round(n.y),width:Math.ceil(n.width),height:Math.ceil(n.height),text:n.text}));
  if(base.some(n=>![n.x,n.y,n.width,n.height].every(Number.isFinite)||n.width<1||n.height<1))throw Error('Invalid dimensions');
  return {nodes:base,edges:edges.map(e=>({id:e.id,fromNode:e.from,toNode:e.to,fromSide:e.type==='sequence'?'bottom':'right',toSide:e.type==='sequence'?'top':'left',toEnd:'arrow',label:e.type}))};
}
