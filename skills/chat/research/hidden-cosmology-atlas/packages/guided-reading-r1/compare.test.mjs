import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {nudges} from './nudges.mjs';
import {compareIndex,localComparisons,resolveEntry,evidenceAt} from './compare.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const items=read('comparisons.json');
const influence=()=>JSON.parse(readFileSync(process.env.ATLAS_INFLUENCE||new URL('../influence-r07/influence.json',import.meta.url),'utf8'));
const question=items.find(r=>r.id==='revision');
// Standalone graph contract. Full passage and playback checks use the assembled private reader.
function fixture(){
 const boards={},models={};
 for(const [i,s] of question.sides.entries()){
   const id=s.board,panel=s.panel;
   boards[id]={id,nodes:[{id:panel,title:panel,md:'**'+s.excerpt+'**'}],tours:[{id:'full',stops:[{target:panel}]}]};
   models[id]={packet:id,stamp:'stamp'+i,title:id,support:{[panel]:[0]},sources:[{url:'https://example.org/'+i,record:'ref'+i}]};
 }
 return {boards,models,make:(items=[question])=>compareIndex(items,boards,models)};
}
test('Two orientations, same editorial comparison',()=>{
 const entries=fixture().make();
 for(const start of question.sides){
   const [q]=localComparisons(entries,start.board,start.panel);
   assert.equal(q.sides[0].board,start.board);assert.equal(q.direct,true);assert.equal(q.causal,false);
 }
 assert.equal(entries[0].sides[0].board,'edition');
 assert.equal(localComparisons(entries,'salvi','frage').length,0);
});
test('Stale or nonunique passages fail closed',()=>{
 for (const text of ['Other text',question.sides[0].excerpt.repeat(2)]){
   const f=fixture();f.boards.edition.nodes[0].md=text;
   assert.throws(f.make,/Ambiguous or stale/);
 }
});
test('An editorial link requires a unique id and cannot assert causation',()=>{
 const f=fixture();
 assert.throws(()=>f.make([question,question]));
 assert.throws(()=>f.make([{...question,causal:true}]));
 assert.throws(()=>f.make([{...question,type:'Methodenstreit'}]));
 assert.throws(()=>f.make([{...question,sides:[question.sides[0],question.sides[0]]}]));
});
test('Require support, resolvable route and HTTPS',()=>{
 const a=fixture();a.models.edition.support.transkript=[];assert.throws(a.make);
 const b=fixture();b.boards.nudge.tours=[];assert.throws(b.make,/Missing stop/);
 const c=fixture();c.models.edition.sources[0].url='http://example.org';assert.throws(c.make);
});
test('A changed edition or retargeted stop prevents a jump',()=>{
 const f=fixture(),s=f.make()[0].sides[1];
 assert.deepEqual(resolveEntry(s,f.models.nudge,f.boards.nudge),{path:'full',index:0});
 assert.throws(()=>resolveEntry(s,{...f.models.nudge,stamp:'moved'},f.boards.nudge));
 f.boards.nudge.tours[0].stops[0].target='other';
 assert.throws(()=>resolveEntry(s,f.models.nudge,f.boards.nudge));
});
test('Filters affect only their dossier and leave input intact',()=>{
 const [entry]=fixture().make(),saved=JSON.stringify(entry);
 const out=evidenceAt(entry,new Map([['edition',new Set(['ref0'])]]));
 assert.equal(out.status,'references_excluded');assert.deepEqual(out.sides.map(s=>s.present),[false,true]);
 assert.equal(JSON.stringify(entry),saved);assert.equal(evidenceAt(entry,new Map()).status,'references_present');
});
test('All topic pairs and editorial limits are present',()=>{
 assert.equal(new Set(items.map(x=>x.id)).size,13);
 const pairs=items.map(x=>x.sides.map(s=>s.board).sort().join('/'));
 assert.deepEqual([...new Set(pairs)].sort(),['edition/nudge','edition/salvi','nudge/nudge','nudge/salvi']);
 assert.equal(pairs.filter(x=>x==='nudge/nudge').length,2);
 for(const x of items)assert.ok(x.limit&&x.next&&x.together&&x.causal===false&&x.sides.length===2);
});
test('Nudging attaches five records and four existing relations',()=>{
 const m=nudges(influence());assert.deepEqual(m.sources.map(s=>s.id),['INF13','INF14','INF15','INF16','INF17']);
 assert.equal(m.edge.length,4);assert.notEqual(m.sources[0].url,m.sources[0].original);
 const suggestions=read('nudge-presets.json');assert.equal(suggestions.length,3);
 for(const v of suggestions)for(const id of v.steps)assert.ok(m.support[id]?.length);
});
test('Missing, duplicate or causally changed research records block the projection',()=>{
 const a=influence();a.sources=a.sources.filter(s=>s.source_id!=='INF13');assert.throws(()=>nudges(a));
 const b=influence();b.claims.push(b.claims.find(c=>c.claim_id==='C-INF15'));assert.throws(()=>nudges(b));
 const c=influence();c.relations.find(r=>r.type==='reply'&&r.source==='INF14').historical_causality=true;assert.throws(()=>nudges(c));
});
