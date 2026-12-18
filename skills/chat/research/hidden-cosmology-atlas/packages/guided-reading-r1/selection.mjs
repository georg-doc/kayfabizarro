// Pure projection of two existing Atlas packet formats. No runtime network calls.
export function readCases(chain, receipt, influence) {
  function one(rows,test){
    const hits=rows.filter(test);
    if (hits.length!==1) throw Error('Missing or ambiguous source reference');
    return hits[0];
  }
  const link=url=>{if(new URL(url).protocol!=='https:')throw Error('Invalid source protocol');return url};
  const edition=one(chain.chains,c=>c.chainId==='C03-CHAIN-05');
  const claim=one(receipt.claims,c=>c.claimId==='JT3-C04');
  const relation=one(chain.relations,r=>r.edgeId==='JT3-E05');
  const ids=['JT3-S05','JT3-S02'];
  if (relation.type!=='EDITION_COMPARISON'||relation.causality!==false||!relation.claimIds.includes(claim.claimId)||
    !ids.every(id=>[edition,claim,relation].every(x=>x.sourceIds.includes(id))))throw Error('Edition scope changed');
  const [a,b]=ids.map(id=>one(receipt.sources,s=>s.sourceId===id));
  const [j,p]=['INF18','INF19'].map(id=>{
    const source=one(influence.sources,s=>s.source_id===id);
    const record=one(influence.claims,x=>x.claim_id==='C-'+id);
    if (record.source_ids.length!==1 || record.source_ids[0]!==id) throw Error('Recheck study support');
    return source;
  });
  const r=one(influence.relations,x=>x.source===p.source_id&&x.target===j.source_id);
  if(r.type!=='later_publication_not_independent'||r.historical_causality!==false)throw Error('Check study lineage');
  return {
    edition:{
      packet:edition.chainId, claim:claim.claimId, edge:relation.edgeId, status:claim.reviewStatus,
      title:'1937 oder 1938?', url:'https://kfb-research-atlas.frizzlebob.chatgpt.site/#chain/'+edition.chainId,
      prompt:'Welche Veröffentlichung von 1938 nennt das Transkript? Titelblatt, Fundseite und Zwischenabsatz abgleichen.',
      sources:[
        {id:a.sourceId,title:'Transkript',location:'Kapitel 13 · Absatz „In 1938“',url:link(a.url),record:a.sourceId},
        {id:b.sourceId,title:'Heftdatum',location:'September 1937 · Druckseite 2',url:'https://truthunmuted.org/wp-content/uploads/2024/12/TheTechnocrat-September1937.pdf#page=2',record:b.sourceId+'/p2',copyOf:link(b.url)},
        {id:b.sourceId,title:'Definition',location:'What Is Technocracy? · Druckseite 3',url:'https://truthunmuted.org/wp-content/uploads/2024/12/TheTechnocrat-September1937.pdf#page=3',record:b.sourceId+'/p3',copyOf:link(b.url)}
      ],
      support:{frage:[],transkript:[0],datum:[1,2],heft:[1],passage:[2],vergleich:[0,2],relation:[0,1,2],fazit:[0,1,2],auftrag:[]},
      facts:[['Das Transkript nennt 1938.',0],['Das Heft ist auf September 1937 datiert.',1],['Die Definition steht auf Seite 3.',2],['Ein früherer Wortlaut ist belegt. Die Ausgabe von 1938 bleibt offen.',0,1,2]]
    },
    salvi:{
      packet:'influence-r07',claim:'C-INF18 / C-INF19',edge:r.type,status:'attributed; scope-limited',
      title:'81 Prozent wovon?',url:'https://kfb-research-atlas.frizzlebob.chatgpt.site/influence.html',
      prompt:'Welche unabhängige Untersuchung prüft dieselbe Intervention mit einer zeitversetzten Messung?',
      sources:[
        {id:j.source_id,title:'Fachartikel',location:'Salvi et al. · 2025 · Aggregate results',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12367540/',record:j.source_id,original:link(j.url)},
        {id:p.source_id,title:'Vorabdruck',location:'Salvi et al. · 2024 · Abstract v1',url:link(p.url).replace(/2403\.14380$/,'2403.14380v1'),record:p.source_id}
      ],
      support:{frage:[],design:[0],journal:[0],mass:[0],preprint:[1],fassungen:[0,1],kontrolle:[0],titel:[0],offen:[]},
      facts:[['Fachartikel · 900 Teilnehmer, +81,2 % Odds',0],['Vorabdruck · 820 Teilnehmer, +81,7 % Odds',1],['Die zwei Fassungen gehören zu einer Studienlinie.',0,1],['Direkter Vergleich mit und ohne Personalisierung · p = 0,07',0]]
    }
  };
}
export function missingFor(model,key,excluded){
  if(!Object.hasOwn(model.support,key))throw Error('Unmapped panel');
  return model.support[key].map(i=>model.sources[i].record).filter(id=>excluded.has(id));
}
export function nextStep(from,index,to){
  for(let distance=0;distance<from.length;distance++){
    for(let i of [index+distance,index-distance]){
      if(!from[i])continue;
      const hit=to.findIndex(s=>s.target===from[i].target);
      if(hit>=0)return hit;
    }
  }
  return 0;
}