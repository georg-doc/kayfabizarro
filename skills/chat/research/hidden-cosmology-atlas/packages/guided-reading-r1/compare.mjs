export function resolvePassage(s,boards,models){
  if(!Object.hasOwn(boards,s.board)||!Object.hasOwn(models,s.board))throw Error('Unresolved packet '+s.board);
  const b=boards[s.board],m=models[s.board],matches=b.nodes.filter(n=>n.id===s.panel);
  if(matches.length!==1||!Object.hasOwn(m.support,s.panel)||!m.support[s.panel].length)throw Error('Unknown or unsupported panel '+s.panel);
  const n=matches[0];
  const text=n.md.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*/g,'').replace(/\s+/g,' ').trim();
  if(!s.excerpt?.trim()||text.split(s.excerpt).length!==2)throw Error('Ambiguous or stale passage '+s.board+'/'+s.panel);
  const path=b.tours.slice().reverse().find(t=>t.stops.some(k=>k.target===s.panel));
  if(!path)throw Error('Missing stop '+s.panel);
  const refs=m.support[n.id].map(i=>{
    const src=m.sources[i];
    if(!src?.record||new URL(src.url).protocol!=='https:')throw Error('Missing source or URL');
    return {record:src.record,url:src.url,location:src.location,title:src.title};
  });
  return {board:s.board,panel:s.panel,excerpt:s.excerpt,title:n.title,topic:m.title,packet:m.packet,stamp:m.stamp,path:path.id,stop:path.stops.findIndex(k=>k.target===s.panel),refs};
}
// Editorial comparisons are never inserted into the Atlas documentary graph.
export function compareIndex(items,boards,models){
  const seen=new Set(),types=new Set(['Fassungen','Kontrast','Messgrößen','Gegenprobe','Lücke','Zeithorizont','Reichweite','Zuschreibung','Zählweise','Maßstab','Prüfverfahren','Methodenstreit']);
  return items.map(row=>{
    if(!row||row.causal!==false||!types.has(row.type)||!row.question?.trim()||!row.limit?.trim()||!row.together?.trim()||!row.next?.trim()||!Array.isArray(row.sides)||row.sides.length!==2||!row.id||seen.has(row.id))throw Error('Invalid comparison');
    seen.add(row.id);
    const sides=row.sides.map(s=>resolvePassage(s,boards,models));
    const [a,b]=sides;
    if(a.board===b.board&&a.panel===b.panel)throw Error('Reflexive comparison');
    const mode=a.board===b.board?'within':'across';
    if(row.type==='Methodenstreit'&&mode!=='within')throw Error('No direct cross-topic dispute recorded');
    return {...row,mode,sides};
  });
}
export function localComparisons(index,board,panel,previous){
  const sorted=[];
  for(const entry of index){
    const same=entry.sides.findIndex(s=>s.board===board&&s.panel===panel);
    const origin=same<0?entry.sides.findIndex(s=>s.board===board):same;
    if(origin<0)continue;
    const direct=same>=0;
    const score=(direct?10:0)+(entry.mode==='across'?3:0)-(entry.id===previous?5:0);
    sorted.push({...entry,sides:[entry.sides[origin],entry.sides[1-origin]],direct,score});
  }
  return sorted.sort((a,b)=>b.score-a.score);
}
export function evidenceAt(entry,filters){
  const sides=entry.sides.map(s=>{
    const refs=s.refs.map(ref=>({...ref,included:!filters.get(s.board)?.has(ref.record)}));
    return {...s,refs,present:refs.every(r=>r.included)};
  });
  return {id:entry.id,kind:entry.kind||'editorial_comparison',type:entry.type,causal:false,question:entry.question,mode:entry.mode,
    status:sides.every(s=>s.present)?'references_present':'references_excluded',sides,limit:entry.limit,next:entry.next};
}
export function resolveEntry(side,model,board){
  if(side.stamp!==model.stamp||side.board!==board.id||side.packet!==model.packet)throw Error('Stale target');
  const route=board.tours.find(t=>t.id===side.path);
  if(!route||route.stops[side.stop]?.target!==side.panel)throw Error('Tour changed');
  return {path:route.id,index:side.stop};
}