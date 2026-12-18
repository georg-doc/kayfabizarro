import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {asPath,findPaths,projectPath,acceptedPaths,routeKey,chooseLocal} from './paths.mjs';
const m={q:['a','b','c']},allowed=['a','b','c','d'],saved={uid:'mine-12345',base:'q',steps:['d','c'],anchor:'a',stamp:'1',packet:'one'};
const rows=a=>acceptedPaths(a,'one','1',allowed,m);
test('Only listed IDs, never free text or commands',()=>{
 for(const r of [{steps:['d'],extra:'text'},{steps:['b','b']},{steps:['x']},{steps:['a','b','c','d']},'x',null])assert.throws(()=>asPath(r,allowed));
 assert.deepEqual(asPath('{"steps":["c","b"]}',allowed),['c','b']);
});
test('Do not mutate the source route',()=>{
 const old=Object.freeze(['a','b','c']),p=projectPath(old,'b',['d','a'],allowed);
 assert.deepEqual(old,['a','b','c']);assert.deepEqual(p.order,['b','d','a','c']);assert.equal(p.first,1);assert.equal(p.changed,true);
});
test('Reject missing, repeated and excluded steps',()=>{
 for(const ids of [['a'],[],['x'],['b','b'],['d']])assert.throws(()=>projectPath(m.q,'a',ids,m.q));
 assert.throws(()=>projectPath(m.q,'z',['a'],allowed));
});
test('A proposal matching the existing path does not create a revision',()=>{
 assert.equal(projectPath(m.q,'a',['b','c'],allowed).changed,false);
 assert.equal(rows([{...saved,steps:['b']}]).length,0);
});
test('Stored paths are packet and edition scoped',()=>{
 assert.notEqual(routeKey('one','1'),routeKey('two','1'));
 assert.notEqual(routeKey('one','1'),routeKey('one','2'));
 assert.equal(rows([{...saved,stamp:'2'},{...saved,packet:'two'},{...saved,base:'other'},saved,saved]).length,1);
});
test('Persisted stop content is ignored, revision chain resolved from references',()=>{
 const first={...saved,html:'not used',order:['bogus']},second={...saved,uid:'mine-23456',base:saved.uid,anchor:'c',steps:['d']};
 const out=rows([first,second]);assert.deepEqual(out[0].order,['a','d','c','b']);assert.deepEqual(out[1].order,['a','c','d','b']);
 assert.equal(out[0].html,undefined);
});
test('Keyword search and exclusion respect the current anchor',()=>{
 const presets=[{steps:['a','b','c'],terms:['jahr'],near:['c']}];
 assert.deepEqual(findPaths(presets,'Jahreszahl','a',['a','c'])[0].steps,['c']);
 assert.deepEqual(findPaths(presets,'unbekannt','a',allowed),[]);
});
const item=[{id:'one',text:'redaktionell',sources:['s1']}];
test('Unavailable model never starts a download',async()=>{
 let count=0;const api={availability:async()=>'downloadable',create:async()=>count++};
 await assert.rejects(chooseLocal(api,'Welche?',item,new AbortController().signal));assert.equal(count,0);
});
test('A local suggestion must be on the candidate list',async()=>{
 let destroyed=0,answer='{"steps":["one"]}';
 const api={availability:async()=>'available',create:async()=>({prompt:async()=>answer,destroy(){destroyed++}})};
 assert.deepEqual(await chooseLocal(api,'Welche?',item,new AbortController().signal),['one']);
 answer='{"steps":["unavailable"]}';await assert.rejects(chooseLocal(api,'Welche?',item,new AbortController().signal));assert.equal(destroyed,2);
});
test('A stale asynchronous result is rejected and the session is disposed',async()=>{
 const ctl=new AbortController();let disposed=false;
 const api={availability:async()=>'available',create:async()=>({prompt:async()=>{ctl.abort();return '{"steps":["one"]}'},destroy(){disposed=true}})};
 await assert.rejects(chooseLocal(api,'Welche?',item,ctl.signal));assert.ok(disposed);
});
