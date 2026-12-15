import test from 'node:test';
import assert from 'node:assert/strict';
import {readingBounds,pageFrame,readingCursor,readerMode,mayHide,validReadingMark} from './focus.mjs';

for(const [width,height] of [[1440,900],[1280,720],[390,844],[844,390],[320,568]]){
 test('Measured control insets · '+width+' × '+height,()=>{
  const area=readingBounds(width,height,68,124,width<560?12:26);
  for(const [w,h] of [[Math.min(590,width-28),360],[Math.min(600,width-28),830],[Math.min(580,width-28),1400]]){
   for(const anchor of [5,h/2,h-5]){
    const f=pageFrame(area,w,h,1.2,.88,anchor);
    const y=f.centerY-f.height*f.scale/2;
    assert.ok(y>=area.y-.01);assert.ok(y+f.height*f.scale<=area.end+.01);
    assert.ok(f.scale*w<=area.width+.01);
    assert.ok(f.scroll<=anchor&&f.scroll+f.height>=anchor);
    assert.ok(f.scale>=.88);
   }
  }
 });
}
test('An asymmetric caption area offsets the camera toward the available reading area',()=>{
 const a=readingBounds(1280,720,70,130),b=readingBounds(1280,720,70,202);
 assert.equal(a.centerY-b.centerY,36);
 assert.equal(pageFrame(a,560,500).centerY,a.centerY);
});
test('Reject empty content and a missing clock',()=>{
 assert.throws(()=>pageFrame(readingBounds(600,600,0,0),0,100));
 assert.throws(()=>readingCursor([],0));assert.throws(()=>readingCursor([1,0],.3));
});
test('Seek is weighted by the actual reading durations',()=>{
 const times=[4000,8000,4000];
 assert.deepEqual(readingCursor(times,-.1),{index:0,elapsed:0});
 assert.deepEqual(readingCursor(times,.25),{index:1,elapsed:0});
 assert.deepEqual(readingCursor(times,.5),{index:1,elapsed:4000});
 assert.deepEqual(readingCursor(times,2),{index:2,elapsed:3999});
});
test('Only uninterrupted playback can hide controls',()=>{
 assert.equal(mayHide(true,false,false,false,false),true);
 for(let i=0;i<5;i++){
  const inputs=[true,false,false,false,false];inputs[i]=!inputs[i];
  assert.equal(mayHide(...inputs),false);
 }
});
test('Camera takeover, preview and document mode are derived states',()=>{
 assert.equal(readerMode('space','tour',false,false),'paused');
 assert.equal(readerMode('space','tour',true,false),'playing');
 assert.equal(readerMode('space','user',false,false),'explore');
 assert.equal(readerMode('overview','tour',false,false),'explore');
 assert.equal(readerMode('doc','user',false,false),'document');
 assert.equal(readerMode('space','tour',true,true),'preview');
});
test('Notes require a unique text anchor in exactly one revision',()=>{
 const row={stamp:'abc',text:'Farbwert',note:'Version prüfen'};
 assert.equal(validReadingMark(row,'abc','Der Farbwert fehlt.'),true);
 assert.equal(validReadingMark(row,'def','Der Farbwert fehlt.'),false);
 assert.equal(validReadingMark(row,'abc','Farbwert und Farbwert'),false);
 assert.equal(validReadingMark({...row,note:'x'.repeat(801)},'abc','Farbwert'),false);
});
test('Reader icons have a local vector for every primary action',async()=>{
 const {iconCSS}=await import('./glyphs.mjs');
 for(const id of ['play','next','prev','cross','map-toggle','return','go-back','settings','origin','branch','chapters','sel-note','v-doc','v-space','v-overview']){
   assert.ok(iconCSS.includes('#'+id+'{--glyph:url("data:image/svg+xml,'),id);
 }
 assert.ok(iconCSS.includes('#play[aria-pressed=true]'));
});
