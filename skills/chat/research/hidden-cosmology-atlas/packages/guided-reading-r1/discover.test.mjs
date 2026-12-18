import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolvePassage,evidenceAt} from './compare.mjs';
import {generatePairs,suggestionsFor,personalIds,localNetwork,groupedNetwork,unpackNetwork} from './discover.mjs';
const rules=JSON.parse(readFileSync(new URL('signals.json',import.meta.url)));
const note='Die frühere Fassung enthält eine eigene Zeichnung.';
const update='Für das Höhenmodell ist eine Berichtigung erschienen.';
function sample(lines=[note,update],known=[]){
 const boards={},models={};
 lines.forEach((md,i)=>{
   const id='topic'+i,panel='p'+i;
   boards[id]={id,nodes:[{id:panel,title:panel,md}],tours:[{id:'one',stops:[{target:panel}]}]};
   models[id]={title:id,packet:id,stamp:'r2',support:{[panel]:[0]},sources:[{url:'https://example.org/'+i,record:'ref'+i}]};
 });
 return {boards,models,make:()=>generatePairs(boards,models,known,rules,resolvePassage)};
}
test('An unseen pair is derived from passages and their matching words',()=>{
 const a=sample().make();assert.equal(a.length,1);const item=a[0];
 assert.equal(item.type,'Fassungen');assert.equal(item.causal,false);
 assert.equal(evidenceAt(item,new Map()).kind,'suggested_question');
 assert.deepEqual(item.sides.map(s=>s.excerpt),[note,update]);
 assert.ok(item.sides.every(s=>s.excerpt.includes(s.hit)));
});
test('Unrelated text does not force a recommendation',()=>{
 assert.equal(sample([note,'Der Regen hat die Fahrbahn glatt gemacht.']).make().length,0);
});
test('Ambiguous fragments and bare reference links do not qualify',()=>{
 assert.equal(sample([note+' '+note,update]).make().length,0);
 assert.equal(sample(['[Die frühere Fassung in der Bibliothek](https://example.org)',update]).make().length,0);
});
test('A proposal cannot shadow a reverse editorial edge',()=>{
 const old=sample().make()[0];assert.deepEqual(sample([note,update],[{sides:[...old.sides].reverse()}]).make(),[]);
});
test('Missing sources and absent tour stops remove a node from the search',()=>{
 const a=sample();a.models.topic0.support.p0=[];assert.deepEqual(a.make(),[]);
 const b=sample();b.boards.topic1.tours=[];assert.deepEqual(b.make(),[]);
});
test('Reference validation is shared with the existing reader',()=>{
 const s=sample();s.models.topic1.sources[0].url='file:///missing';assert.throws(s.make,/Missing source/);
});
test('Reversing the start keeps stable identity and exact matching words',()=>{
 const data=sample().make(),[reverse]=suggestionsFor(data,'topic1','p1',new Map(),null,'Höhenmodell');
 assert.equal(reverse.sides[0].board,'topic1');assert.equal(data[0].sides[0].board,'topic0');
 assert.equal(reverse.selected,true);assert.equal(reverse.id,data[0].id);
});
test('Source filters on either side remove the suggestion',()=>{
 const data=sample().make();
 for(const i of [0,1])assert.equal(suggestionsFor(data,'topic0','p0',new Map([['topic'+i,new Set(['ref'+i])]])).length,0);
});
test('Maximum of six suggestions per context',()=>{
 const data=sample([note,...Array(9).fill(update)]).make();
 assert.equal(suggestionsFor(data,'topic0','p0',new Map()).length,6);
});
test('Persisted data accepts only unique registered IDs',()=>{
 const data=sample().make(),id=data[0].id;
 for(const raw of ['{','[]','null','"other"'])assert.deepEqual(personalIds(raw,data),[]);
 assert.deepEqual(personalIds(JSON.stringify([id,id,'bad',{id}]),data),[id]);
});
test('Personal graph writes only IDs and preserves changes made in another open reader',()=>{
 let raw=null;const store=()=>({getItem:()=>raw,setItem:(k,v)=>{raw=v}});
 const data=sample([note,update,update]).make(),[a,b]=data;
 const one=localNetwork(store,'v1',data),two=localNetwork(store,'v1',data);
 one.update(a.id,true);two.update(b.id,true);assert.deepEqual(JSON.parse(raw),[b.id,a.id]);
 one.update(a.id,false);assert.deepEqual(JSON.parse(raw),[b.id]);
 assert.throws(()=>one.update('other',true));
});
test('No storage or quota leaves a usable volatile network',()=>{
 for(const get of [()=>{throw Error('denied')},()=>({getItem:()=>null,setItem:()=>{throw Error('quota')}})]){
  const data=sample().make(),n=localNetwork(get,'v1',data);
  assert.equal(n.update(data[0].id,true),false);assert.equal(n.items().length,1);assert.equal(n.persistent(),false);
  n.update(data[0].id,false);assert.equal(n.items().length,0);
 }
});
test('Multiple links share one topic edge without losing their identities',()=>{
 const [a]=sample().make();const g=groupedNetwork([a,{...a,id:'other',sides:[...a.sides].reverse()}]);
 assert.equal(g.topics.length,2);assert.equal(g.edges.length,1);assert.deepEqual(g.edges[0].ids,[a.id,'other']);
});
test('Network import is bound to the exact publication and rejects partial matches',()=>{
 const data=sample().make(),id=data[0].id,links=[id];
 assert.deepEqual(unpackNetwork(JSON.stringify({schema:'v1',links}),'v1',data),links);
 for(const bad of [{schema:'v2',links},{schema:'v1',links:[id,'bad']},{schema:'v1',links,text:'other'},{schema:'v1',links:['unknown']}])
  assert.throws(()=>unpackNetwork(JSON.stringify(bad),'v1',data));
});
test('A term absent from all editorial signals produces a transparent question',()=>{
 const x=sample(['Am Ufer stand früher eine Wetterstation.','Im Tal wurde eine Wetterstation vermessen.']).make();
 assert.equal(x.length,1);assert.equal(x[0].type,'Begriff');
 assert.ok(x[0].sides.every(s=>s.hit==='Wetterstation'));
 assert.equal(x[0].question,'Bedeutet „Wetterstation“ hier dasselbe?');
});
test('Common terms across five or more panels do not create an unbounded clique',()=>{
 const lines=Array.from({length:5},(_,i)=>'An Ort '+i+' war die Wetterstation in Betrieb.');
 assert.equal(sample(lines).make().length,0);
});
