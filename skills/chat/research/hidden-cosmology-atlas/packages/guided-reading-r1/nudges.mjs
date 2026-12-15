// Attach the five existing Atlas records without changing the research master.
export function nudges(data) {
  const ids=['INF13','INF14','INF15','INF16','INF17'];
  const links=[[0,1,'reanalysis'],[1,2,'reply'],[0,3,'later_synthesis'],[3,4,'different_estimand_field_comparison']];
  const aliases=[
    ['Berichtigung','Mertens et al. · Tabelle 1 und Seite 3','https://pmc.ncbi.nlm.nih.gov/articles/PMC9171817/'],
    ['Gegenrechnung','Maier et al. · RoBMA','https://pmc.ncbi.nlm.nih.gov/articles/PMC9351501/'],
    ['Antwort','Mertens et al. · Szenarien, Seite 1','https://pmc.ncbi.nlm.nih.gov/articles/PMC9351449/'],
    ['Spätere Übersicht','Hu et al. · Abstract','https://onlinelibrary.wiley.com/doi/abs/10.1002/bdm.70053'],
    ['Feldversuche','DellaVigna und Linos · Abstract',null]
  ];
  const one=rows=>{if(rows.length!==1)throw Error('Missing or ambiguous nudge record');return rows[0]};
  const sources=ids.map((id,i)=>{
    const source=one(data.sources.filter(s=>s.source_id===id));
    const claim=one(data.claims.filter(c=>c.claim_id==='C-'+id));
    if(claim.source_ids.length!==1||claim.source_ids[0]!==id||new URL(source.url).protocol!=='https:')throw Error('Nudge reference drift');
    const [title,location,url]=aliases[i];
    return {id,title,location,url:url||source.url,original:source.url,record:id};
  });
  const edge=links.map(([i,j,type])=>one(data.relations.filter(r=>r.type===type&&r.source===ids[i]&&r.target===ids[j]&&r.historical_causality===false)).type);
  return {packet:'influence-r07/nudging',claim:ids.map(id=>'C-'+id).join(' · '),edge,status:'attributed; scope-limited',
    title:'Wirkt ein Nudge?',url:'https://kfb-research-atlas.frizzlebob.chatgpt.site/influence.html',
    prompt:'Welche vorab registrierten Feldversuche vergleichen dieselbe Voreinstellung und legen auch Nullbefunde offen?',
    sources, support:{frage:[],schaetzung:[0],auswahl:[2],einwand:[1],antwort:[2],synthese:[3],praxis:[4],streit:[0,1,2,4],offen:[]},
    facts:[['Mertens et al. · Berichtigung auf d = 0,43',0],['Maier et al. · kein belastbarer Gesamteffekt nach Anpassung',1],['Mertens et al. · bei starker Verzerrung d = 0,08',2],['Hu et al. · nach Anpassung d = 0,004',3],['Nudge Units · durchschnittlich +1,4 Prozentpunkte',4]],
    note:'Die Berichtigung ist eine zusätzliche Fundstelle zu INF13. Gegenrechnung und Antwort verwenden das vorhandene Material. Die spätere Übersicht und die Feldversuche haben jeweils eine eigene Datengrundlage.'};
}
