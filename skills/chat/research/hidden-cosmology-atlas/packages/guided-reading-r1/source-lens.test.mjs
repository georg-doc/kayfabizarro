import test from 'node:test';
import assert from 'node:assert/strict';
import {pageBox,frameSource,sourceMotion,registerText,mediaSlot} from './source-lens.mjs';
const a=[.1,.2,.3,.04,'A dif-',2],b=[.15,.3,.35,.04,'ﬁcult',1],c=[.51,.3,.2,.04,'case.',2];
test('join OCR runs without losing the first and last run',()=>{
 const hit=registerText([a,b,c],'A difficult case');assert.equal(hit.state,'unique');
 assert.equal(hit.first,0);assert.equal(hit.last,2);assert.ok(Math.abs(hit.region[2]-.61)<1e-8);
});
test('repeated phrases give no automatic flight',()=>assert.deepEqual(registerText([b,c,b,c],'ficult case'),{state:'ambiguous'}));
test('no text layer or no occurrence',()=>assert.equal(registerText([],'missing').state,'missing'));
test('reject tiny anchors',()=>assert.equal(registerText([a],'a').state,'invalid'));
test('reject invalid operands',()=>{
 for(const r of [[.9,.9,.4,.4],[-1,0,1,1],[0,0,0,1],[0,0,Infinity,1],[1,1]])assert.equal(pageBox(r),null);
 assert.throws(()=>frameSource([0,5],[1,4],[0,0,1,1]));
 assert.throws(()=>frameSource([2,5],[1,4],[0,1,1,1]));
 assert.equal(registerText([[0,0,-1,1,'test']],'test').state,'invalid');
});
test('fit edge and central rectangles on portrait, desktop, landscape and high DPI',()=>{
 for(const page of [[1000,600],[600,1000]])for(const view of [[320,240],[390,400],[840,310],[1440,900]])for(const r of [[0,0,1,1],[0,.1,.25,.3],[.75,.9,.25,.1],[.3,.3,.4,.3]]) {
 const p=frameSource(view,page,r,2);assert.ok(p.z<=2&&p.z>0);
 for(const i of [0,1]){const min=(i?p.y:p.x)+p.z*page[i]*r[i];assert.ok(min>=-1e-7);assert.ok(min+p.z*page[i]*r[i+2]<=view[i]+1e-7)}
 }
});
test('geometric zoom, precise endpoints, interruptible',()=>{
 const first={z:1,x:0,y:0},end={z:4,x:-30,y:-60};
 assert.deepEqual(sourceMotion(first,end,-.1),first);assert.deepEqual(sourceMotion(first,end,1.1),end);
 const mid=sourceMotion(first,end,.5);assert.deepEqual(mid,{z:2,x:-10,y:-20});assert.deepEqual(sourceMotion(mid,first,0),mid);
});
test('pure pan at constant scale',()=>assert.deepEqual(sourceMotion({z:1,x:0,y:0},{z:1,x:4,y:8},.5),{z:1,x:2,y:4}));
const nodes=[{id:'p',row:2,col:0},{id:'q',row:2,col:1}],sha='d'.repeat(64);
test('side panels do not displace editorial nodes',()=>{
 const item=mediaSlot(nodes,'p',sha);assert.equal(item.col,2);assert.equal(item.row,2);assert.equal(nodes.length,2);
 assert.equal(mediaSlot([...nodes,item],'q',sha),null);
});
test('no unverified or nested private attachments',()=>{
 const item=mediaSlot(nodes,'p',sha);
 assert.throws(()=>mediaSlot(nodes,'p','abc'));assert.throws(()=>mediaSlot(nodes,'wrong',sha));
 assert.throws(()=>mediaSlot([...nodes,item],item.id,'b'.repeat(64)));
});
