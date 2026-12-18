import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {localDictation,questionAction,recognitionText,resolveVoice,speechFraction,speechWords,timeAtBoundary,wordOffset} from './voice-timing.mjs';
test('prefer an enhanced, local German voice',()=>{
 const preferred={localService:true,lang:'de-DE',name:'A (Enhanced)'};
 const de={localService:true,lang:'de_DE',name:'B'};
 const all=[{localService:false,lang:'de-DE',name:'Online'},de,preferred];
 assert.equal(resolveVoice(all),preferred);assert.equal(resolveVoice(all,'B'),de);
});
test('never route speech through a network or unknown provider',()=>{
 assert.equal(resolveVoice([{name:'No provider',lang:'de'},{lang:'en-US',localService:true},{lang:'de-AT',localService:false}]),null);
});
test('word positions follow UTF-16 across punctuation and line breaks',()=>{
 const s='🧭 eins,\n zwei!';
 assert.deepEqual(speechWords(s),[{start:0,end:2},{start:3,end:8},{start:10,end:15}]);
 assert.equal(wordOffset(s,.5),3);assert.equal(wordOffset(s,1),10);
});
test('seek handles empty, negative and invalid positions',()=>{
 assert.equal(wordOffset('',.6),0);assert.equal(wordOffset('abc def',-1),0);assert.equal(wordOffset('abc def',NaN),0);
});
test('normalize missing, backwards and implausible timestamps',()=>{
 assert.equal(timeAtBoundary(1.3,1360),1300);assert.equal(timeAtBoundary(1300,1312),1312);
 assert.equal(timeAtBoundary(0,2000,2300),2300);assert.equal(timeAtBoundary(Infinity,820),820);
});
test('word progress is bounded and does not regress',()=>{
 const t='a b c d';
 assert.equal(speechFraction(t,2,200,6000),.25);assert.equal(speechFraction(t,0,500,7000,.68),.68);
 assert.ok(speechFraction(t,0,8000,2000)<.25);assert.equal(speechFraction(t,undefined,9000,6000),.99);
});
test('composer swaps on meaningful content and ignores IME input',()=>{
 assert.equal(questionAction('   ','idle'),'mic');assert.equal(questionAction('  0','idle'),'send');
 assert.equal(questionAction('中','idle',true),'wait');assert.equal(questionAction('','checking'),'wait');
 assert.equal(questionAction('','listening'),'stop');assert.equal(questionAction('','recording'),'stop');
});
test('dictation distinguishes a stable prefix and a changing draft',()=>{
 const piece=(text,isFinal)=>Object.assign([{transcript:text}],{isFinal});
 assert.deepEqual(recognitionText([piece('Die Frage',true),piece(' bleibt ',false)]),{fixed:'Die Frage',interim:'bleibt'});
});
test('no legacy server recognition',async()=>{
 class Recognizer{static available(){assert.fail('unexpected check')}}
 assert.equal(await localDictation(Recognizer),'unsupported');assert.equal(await localDictation(null),'unsupported');
});
test('local pack only, no automatic installation',async()=>{
 class Recognizer{get processLocally(){return true}
 static available(opts){assert.deepEqual(opts,{processLocally:true,langs:['de-DE']});return 'downloadable'}
 static install(){assert.fail('no auto-install')}}
 assert.equal(await localDictation(Recognizer),'downloadable');
});
test('permissions policy can prevent even availability checks',async()=>{
 class Recognizer{get processLocally(){return true}static available(){throw Error('policy')}}
 assert.equal(await localDictation(Recognizer),'unavailable');
});
