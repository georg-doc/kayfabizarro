// Browser acceptance on the existing HTTP preview. Run with the private reader built, using local Playwright.
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {strict as assert} from 'node:assert';
const root=new URL(process.argv[2]||'http://127.0.0.1:8795/');
if(!['http:','https:'].includes(root.protocol))throw Error('Use an HTTP preview');
const out=resolve(process.argv[3]||'reader-evidence');
const {chromium}=await import(process.env.ATLAS_PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({chromiumSandbox:true});
const evidence=[],issues=[];
mkdirSync(out,{recursive:true});
try{
 for(const [width,height] of [[1440,900],[1280,720],[390,844],[844,390]]){
  const narrow=width===390;
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:narrow});
  page.on('pageerror',err=>issues.push({width,message:err.message}));
  const click=async selector=>page.locator(selector).click({timeout:5000});
  const ready=async()=>page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
  const snapshot=async(label,check=false)=>{
   await ready();
   const info=await page.evaluate(()=>{
    const rect=node=>{
     const {x,y,width,height}=node.getBoundingClientRect();
     return {x,y,width,height};
    };
    const mode=document.querySelector('#app').dataset.mode;
    const visible=n=>{for(let x=n;x;x=x.parentElement){const s=getComputedStyle(x);if(s.visibility==='hidden'||s.display==='none'||+s.opacity<.1)return false}return n.offsetWidth&&n.offsetHeight};
    const controls=[...document.querySelectorAll('#corners .start,#corners nav,#focus-rail,#narr,#preview,#undo,#explore,.deck,.top')].filter(visible).map(rect);
    const overlap=(a,b)=>Math.max(0,Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y));
    const nodes=[...document.querySelectorAll('#world .node.focus .card,#world .node.focus .mk.tour,#world .node.focus .cross-match')].filter(visible);
    const active=nodes.map(rect);
    const clipped=active.some(r=>r.x< -1||r.y< -1||r.x+r.width>innerWidth+1||r.y+r.height>innerHeight+1||controls.some(c=>overlap(r,c)>1));
    const free=100*(1-controls.reduce((s,r)=>s+r.width*r.height,0)/(innerWidth*innerHeight));
    return {mode,controls,active,clipped,free,heading:document.title};
   });
   evidence.push({label,width,height,...info});
   if(check&&(!info.active.length||info.clipped))issues.push({label,width,problem:'Clipped or missing focus'});
   await page.screenshot({path:resolve(out,width+'-'+label+'.png')});
  };
  if(process.argv[4]){
   await page.goto(new URL('baseline.html?case=edition',root).href);await click('#next');await snapshot('r4');
  }
  await page.goto(new URL('guided.html?case=edition',root).href);
  await page.waitForSelector('#chapters');assert.match(await page.title(),/R5/);
  if(await page.locator('#v-space').isVisible())await click('#v-space');
  await click('#chapters');await click('#dots button:nth-child(2)');await snapshot('pause',true);
  await click('#settings');await click('#capabilities summary');await snapshot('capabilities');
  await click('#close-options');await click('#play');
  await page.waitForSelector('#app[data-idle="true"]',{timeout:4700});
  await snapshot('play-idle',true);
  await page.keyboard.press('Tab');await click('#branch');await snapshot('question');
  await click('#continue-reading');await click('#play');await click('#v-overview');
  await click('#map-toggle');await snapshot('explore');await click('#resume');
  await click('#v-doc');await snapshot('reading');
  await page.locator('#doc [data-id="transkript"] strong').first().selectText();
  await page.waitForSelector('#float-selection');await snapshot('selection');await click('#sel-note');
  await snapshot('annotation');await click('#note-close');
  await click('#settings');await click('#dark');await snapshot('dark');await click('#settings');await click('#paper');
  await click('#v-space');await click('#cross');await click('#read-find');await snapshot('discovery');await click('#compare-close');
  for(const key of ['edition','salvi','nudge']){
   await page.selectOption('#packsel',key);
   for(const tour of await page.locator('#toursel option').evaluateAll(ns=>ns.map(n=>n.value))){
    await click('#chapters');await page.locator('#paths button').nth(await page.locator('#toursel option').evaluateAll((ns,t)=>ns.findIndex(x=>x.value===t),tour)).click();
    const count=await page.locator('#dots button').count();
    for(let i=0;i<count;i++){
     await click('#chapters');await page.locator('#dots button').nth(i).click();
     await snapshot(key+'-'+tour+'-'+(i+1),true);
    }
   }
  }
  await page.close();
 }
}finally{
 await browser.close();writeFileSync(resolve(out,'metrics.json'),JSON.stringify({evidence,issues},null,2));
}
assert.deepEqual(issues,[]);
