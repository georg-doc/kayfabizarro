import test from 'node:test';
import {strict as assert} from 'node:assert';
import {fittingLabelSize,fitMapLabel,stageBottom,readingPanel} from './framing.mjs';

test('Long text fits at the largest measured size within the cap',()=>{
  for(let cap=20;cap<=96;cap++)for(let limit=1;limit<110;limit++){
    let calls=0;
    assert.equal(fittingLabelSize(cap,n=>{calls++;return n<=limit}),Math.min(limit,cap));
    assert.ok(calls<=7);
  }
});
test('Zoom rail is included even when it sits above transport',()=>{
  assert.equal(stageBottom(844,{top:779,height:56},{top:700,height:56}),144);
  assert.equal(stageBottom(844,{top:779,height:56},{top:0,height:0}),65);
  assert.equal(stageBottom(720,{top:630,height:72},{top:646,height:56}),90);
  assert.equal(stageBottom(640,null,null),84);
});
test('Measured width, height, text changes and indicator are independent',()=>{
  let h=40,w=51,calls=0,active=false;
  const el={style:{},clientWidth:360,clientHeight:250,textContent:'Long',
    classList:{toggle:(k,on)=>{active=on}},
    get scrollHeight(){calls++;return parseFloat(this.style.fontSize)>h?251:250},
    get scrollWidth(){return parseFloat(this.style.fontSize)>w?361:360}};
  const tile={querySelector:()=>el};
  fitMapLabel(tile,.2,360,250,true);assert.equal(el.style.fontSize,'40px');assert.ok(active);
  const last=calls;
  fitMapLabel(tile,.2,360,250,false);assert.equal(calls,last);assert.ok(!active);
  h=90;el.textContent='Other';fitMapLabel(tile,.2,360,250,false);assert.equal(el.style.fontSize,'51px');
  w=33;fitMapLabel(tile,.2,359,250,true);assert.equal(el.style.fontSize,'33px');
});

test('Reading position follows the article below the header',()=>{
  const articles=[63,440,800].map(bottom=>({getBoundingClientRect:()=>({bottom})}));
  assert.equal(readingPanel(articles,63),articles[1]);
  assert.equal(readingPanel(articles,0),articles[0]);
  assert.equal(readingPanel(articles,810),articles[2]);
  assert.equal(readingPanel([],56),undefined);
});
