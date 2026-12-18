// Index text from supported Atlas panels. The comparison resolver validates every jump.
// A rule describes a reading question. It never names a dossier, anchor or pair.
const cleanPassage=s=>s.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*/g,'').replace(/\s+/g,' ').trim();
const crossKey=s=>s.board+'/'+s.panel;
const edgeKey=sides=>sides.map(crossKey).sort().join('~');
const lowerText=s=>s.toLocaleLowerCase('de');
function highlights(text,rule){
  const fold=lowerText(text);
  let longest='';
  for(const word of rule.words){
    const i=fold.indexOf(word);
    if(i<0||word.length<=longest.length)continue;
    if(i>0&&/\p{L}/u.test(fold[i-1]))continue;
    const tail=fold.slice(i+word.length).match(/^\p{L}*/u)[0];
    longest=text.slice(i,i+word.length+tail.length).trim();
  }
  return longest;
}
function sentences(md){
  const full=cleanPassage(md);
  return md.split(/\r?\n/).filter(line=>!/^\s*(?:\||#|<|!?\[)/.test(line)&&!/\bAtlas (?:JT|INF)/.test(line))
    .flatMap(line=>cleanPassage(line).replace(/^[-•] /,'').split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ])/))
    .filter(x=>x.length>=25&&x.length<=255&&full.split(x).length===2);
}
export function generatePairs(boards,models,existing,rules,resolve){
  const buckets=rules.map(()=>[]),duplicate=new Set(existing.map(row=>edgeKey(row.sides)));
  const pairs=new Map(),terms=new Map();
  for(const b of Object.values(boards))for(const n of b.nodes){
    if(!models[b.id]?.support[n.id]?.length||!b.tours.some(t=>t.stops.some(s=>s.target===n.id)))continue;
    const lines=sentences(n.md);
    // Compare uncommon German nouns as open questions about meaning. No synonym or factual claim is inferred.
    for(const excerpt of lines)for(const match of excerpt.matchAll(/(?:^|[^\p{L}])([A-ZÄÖÜ][a-zäöüß]{6,})(?!\p{L})/gu)){
      const term=match[1];
      if(['Autoren','Kollegen','Forscher','Ergebnisse','Inhaltsverzeichnis','Abschnitt','Beispiele','Untersuchung','Forschern'].includes(term))continue;
      if(!terms.has(term))terms.set(term,new Map());
      const group=terms.get(term);
      const side={board:b.id,panel:n.id,excerpt,hit:term};
      if(!group.has(crossKey(side)))group.set(crossKey(side),side);
    }
    for(const [i,rule] of rules.entries()){
      const hits=lines.map(excerpt=>({board:b.id,panel:n.id,excerpt,hit:highlights(excerpt,rule)}))
        .filter(x=>x.hit).sort((a,b)=>b.hit.length-a.hit.length||a.excerpt.length-b.excerpt.length);
      if(hits.length)buckets[i].push(hits[0]);
    }
  }
  const searches=rules.map((rule,i)=>[rule,buckets[i]]);
  for(const [term,byPanel] of terms){
    if(byPanel.size<2||byPanel.size>4)continue;
    searches.push([{label:'Begriff',priority:1,
      question:'Bedeutet „'+term+'“ hier dasselbe?',
      limit:'Ein gemeinsames Wort kann unterschiedliche Dinge bezeichnen. Lies es im Satz davor und danach.',
      next:'Was bezeichnet „'+term+'“ jeweils, und lässt sich der Begriff in beiden Sätzen gleich ersetzen?'
    },[...byPanel.values()]]);
  }
  for(const [rule,matches] of searches){
    for(let j=0;j<matches.length;j++)for(const other of matches.slice(j+1)){
      const sides=[matches[j],other].sort((a,b)=>crossKey(a).localeCompare(crossKey(b),'de'));
      const key=edgeKey(sides);
      if(sides[0].board===sides[1].board||duplicate.has(key))continue;
      const exact=lowerText(sides[0].hit)===lowerText(sides[1].hit);
      // Prefer a rarer signal, shared wording and agreement across more than one reading question.
      const weight=(exact?3:0)+10/matches.length+(rule.priority||0);
      const old=pairs.get(key),reason={rule,sides,weight};
      if(old){old.push(reason);continue}
      pairs.set(key,[reason]);
    }
  }
  const out=[];
  for(const [key,reasons] of pairs){
    const {rule,sides,weight}=reasons.sort((a,b)=>b.weight-a.weight)[0];
    const tags=reasons.map(t=>t.rule.label);
    const matched=sides.map(s=>s.hit);
    // Retain a previous sentence when the anchor would open with a dangling reference.
    const anchored=sides.map(s=>{
      const md=boards[s.board].nodes.find(n=>n.id===s.panel).md;
      if(/^(?:[A-ZÄÖÜ][^.!?]{0,20} sie |Beide |Sie |Die eine |Keines davon|Hier |Es sind )/u.test(s.excerpt)){
        for(const line of md.split(/\r?\n/)){
          const txt=cleanPassage(line);
          if(txt.endsWith(s.excerpt)&&txt.length<244&&txt.length>s.excerpt.length&&cleanPassage(md).split(txt).length===2)return {...s,excerpt:txt};
        }
      }
      return s;
    });
    const together=lowerText(matched[0])===lowerText(matched[1])?'Beide Stellen enthalten „'+matched[0]+'“.':'Gefunden über „'+matched[0]+'“ und „'+matched[1]+'“.';
    out.push({id:'find/'+key,type:rule.label,kind:'suggested_question',mode:'across',causal:false,
      question:rule.question,next:rule.next,together,limit:rule.limit,tags,
      rank:weight+2*(reasons.length-1),sides:anchored.map(s=>({...resolve(s,boards,models),hit:s.hit}))});
  }
  return out.sort((a,b)=>b.rank-a.rank||a.id.localeCompare(b.id,'de'));
}
export function suggestionsFor(index,board,panel,filters,previous,selection='',limit=6){
  const picked=[],other=[];
  for(const item of index){
    const i=item.sides.findIndex(s=>s.board===board);
    if(i<0||item.sides.some(s=>s.refs.some(r=>filters.get(s.board)?.has(r.record))))continue;
    const sides=[item.sides[i],item.sides[1-i]],direct=sides[0].panel===panel;
    const selected=!!selection&&direct&&lowerText(sides[0].excerpt).includes(lowerText(selection));
    const score=(selected?100:0)+(direct?20:0)+(item.id===previous?-9:0)+item.rank;
    (direct?picked:other).push({...item,sides,direct,selected,score});
  }
  const sorted=(picked.length?picked:other).sort((a,b)=>b.score-a.score);
  // One representative of each question/topic first, with more readings still available.
  const seen=new Set(),first=[],rest=[];
  for(const item of sorted){
    const k=item.type+'|'+item.sides[1].board;
    (seen.has(k)?rest:first).push(item);seen.add(k);
  }
  return [...first,...rest].slice(0,limit);
}
export function personalIds(raw,approved){
  let rows;
  try {rows=JSON.parse(raw||'[]')}catch{return []}
  if(!Array.isArray(rows))return [];
  const allowed=new Set(approved.map(x=>x.id));
  return [...new Set(rows.filter(id=>typeof id==='string'&&allowed.has(id)))];
}
export function localNetwork(storage,key,index){
  let current=[],volatile=false;
  const read=()=>personalIds(storage().getItem(key),index);
  try{current=read()}catch{volatile=true}
  return {
    items(){return current.map(id=>index.find(r=>r.id===id))},
    update(id,keep){
      if(!index.some(row=>row.id===id))throw Error('Unknown link');
      if(!volatile)try{current=read()}catch{volatile=true}
      current=current.filter(x=>x!==id);
      if(keep)current.unshift(id);
      if(!volatile)try{storage().setItem(key,JSON.stringify(current))}catch{volatile=true}
      return !volatile;
    },
    persistent(){return !volatile}
  };
}
export function groupedNetwork(rows){
  const topics=new Map(),edges=new Map();
  for(const row of rows){
    const [a,b]=row.sides;
    for(const s of row.sides)topics.set(s.board,s.topic);
    const key=[a.board,b.board].sort().join('/');
    if(!edges.has(key))edges.set(key,{a:a.board,b:b.board,ids:[]});
    edges.get(key).ids.push(row.id);
  }
  return {topics:[...topics].map(([id,title])=>({id,title})),edges:[...edges.values()]};
}
export function unpackNetwork(data,key,catalog){
  if(typeof data!=='string'||data.length>160000)throw Error('Size');
  const obj=JSON.parse(data);
  if(!obj||obj.schema!==key||!Array.isArray(obj.links)||obj.links.length>catalog.length||
     Object.keys(obj).sort().join(',')!=='links,schema')throw Error('Edition');
  const ids=personalIds(JSON.stringify(obj.links),catalog);
  if(!ids.length||ids.length!==obj.links.length)throw Error('IDs');
  return ids;
}
