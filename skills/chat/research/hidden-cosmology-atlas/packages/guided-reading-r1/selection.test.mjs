import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readCases,missingFor,nextStep} from './selection.mjs';
function read(path){return JSON.parse(readFileSync(new URL('../'+path+'.json',import.meta.url),'utf8'))}
const fresh=()=>['journalistic-source-chains-c03/atlas-source-chains','journalistic-source-chains-c03/jt3-source-receipts','influence-r07/influence'].map(read);
const {edition,salvi}=readCases(...fresh());
test('C03 resolves one edition comparison and distinct locators',()=>{
 assert.equal(edition.claim,'JT3-C04'); assert.equal(edition.edge,'JT3-E05');
 assert.deepEqual(edition.sources.map(s=>s.record),['JT3-S05','JT3-S02/p2','JT3-S02/p3']);
});
test('Excluding the date page leaves the passage',()=>{
 const off=new Set(['JT3-S02/p2']);
 assert.deepEqual(missingFor(edition,'passage',off),[]);
 assert.deepEqual(missingFor(edition,'fazit',off),['JT3-S02/p2']);
});
test('Withholding one edition changes one version claim',()=>{
 const off=new Set(['INF18']);
 assert.deepEqual(missingFor(salvi,'journal',off),['INF18']);
 assert.deepEqual(missingFor(salvi,'preprint',off),[]);
 assert.equal(salvi.edge,'later_publication_not_independent');
});
test('No accidental support for unknown panels',()=>assert.throws(()=>missingFor(salvi,'unknown',new Set())));
test('Reject duplicate source',()=>{const a=fresh();a[1].sources.push(a[1].sources.find(s=>s.sourceId==='JT3-S05'));assert.throws(()=>readCases(...a))});
test('Reject missing primary record',()=>{const a=fresh();a[1].sources=a[1].sources.filter(s=>s.sourceId!=='JT3-S02');assert.throws(()=>readCases(...a))});
test('Keep the comparison noncausal',()=>{const a=fresh();a[0].relations.find(e=>e.edgeId===edition.edge).causality=true;assert.throws(()=>readCases(...a))});
test('Require the version link',()=>{const a=fresh();a[2].relations=[];assert.throws(()=>readCases(...a))});
test('Deny broken URLs',()=>{const a=fresh();a[2].sources.find(s=>s.source_id==='INF19').url='no-protocol';assert.throws(()=>readCases(...a))});
test('Preserve the current target or closest shared stop',()=>{
 const steps=(...ids)=>ids.map(target=>({target}));
 const a=steps('frage','datum','heft','vergleich'),b=steps('heft','vergleich');
 assert.equal(nextStep(a,3,b),1);assert.equal(nextStep(a,1,b),0);
});
