// KFB Blödsinn Bot Matrix Face R3 — pure, seekable logical LED renderer.
// Derived from the accepted R2.1 chat sketch, not from Blender face geometry.
// All dimensions are reference cells on a 72x38 display. Entire LEDs change state.
export const VISemes=Object.freeze(['neutral','smile','m','d','s','ee','uh','ah','oh','r','f','woo','l']);
export const LEVELS=Object.freeze(['fein','cartoon','extrem']);
export const POSES=Object.freeze(['zielen','besorgt','grimmig','treffer','entdecken','kameraL','kameraR','warten','gelangweilt','mund_smile','mund_d','mund_oh','anstrengung','triumph','schreck']);
export const EFFECTS=Object.freeze(['none','sweat','tears','anger','heart','sparkle','question','exclamation','sleep','ellipsis','glitch','scan','loading','stress','dizzy','signal','battery']);
// Display-only acting presets; not a new game emotion registry.
// eye shapes, resting mouth and optional primary punctuation.
export const EXPRESSIONS=Object.freeze({
 idle:['square','square','smile','none'], neutral:['square','square','neutral','none'],
 happy:['arc','arc','smile','none'], laugh:['arc','arc','laugh','none'],
 amused:['half','arc','smirk','none'], smug:['half','half','smirk','none'],
 skeptic:['half','square','smirk','none'], angry:['angry','angry','frown','anger'],
 sad:['sad','sad','frown','none'], crying:['sad','sad','frown','tears'],
 worried:['sad','sad','wave','sweat'], shock:['wide','wide','oh','exclamation'],
 surprised:['wide','wide','oh','none'], scared:['wide','wide','wave','stress'],
 sleep:['closed','closed','neutral','sleep'], sleepy:['half','half','woo','none'],
 wink:['square','closed','smile','none'], winkL:['closed','square','smile','none'],
 deadpan:['flat','flat','neutral','none'], annoyed:['angry','half','neutral','none'],
 thinking:['half','square','pout','ellipsis'], confused:['square','half','wave','question'],
 embarrassed:['arc','arc','wave','sweat'], love:['heart','heart','smile','heart'],
 dizzy:['spiral','spiral','wave','dizzy'], exhausted:['cross','cross','neutral','none'],
 listening:['square','square','neutral','none'], excited:['star','star','laugh','sparkle'],
 disgust:['half','angry','pout','none'], nervous:['square','half','wave','sweat'],
});
export const DEFAULT=Object.freeze({cols:72,rows:38,expression:'idle',level:'cartoon',strength:1,opening:0,thickness:3,gazeX:0,gazeY:0,blush:.65,blink:0,wink:null,viseme:null,effect:null,brightness:1,seed:7,mode:'face'});
export const COLORS=['#dceaff','#263746','#b982b6','#80c8ed','#ed7898','#f4e3a8','#111a23'];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const num=(v,d,a,b)=>Number.isFinite(v)?clamp(v,a,b):d;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
export function normalized(input={}){
 const q={...DEFAULT,...input};q.cols=Math.round(num(q.cols,72,48,128));q.rows=Math.round(num(q.rows,38,24,80));
 q.expression=own(EXPRESSIONS,q.expression)?q.expression:'idle';
 q.level=LEVELS.includes(q.level)?q.level:'cartoon';
 for(const k of ['strength','opening','blush','blink','brightness'])q[k]=num(q[k],DEFAULT[k],0,1);
 for(const k of ['gazeX','gazeY'])q[k]=num(q[k],0,-1,1);
 q.thickness=Math.round(num(q.thickness,3,2,5));q.seed=Math.floor(num(q.seed,7,0,2147483647));
 q.viseme=VISemes.includes(q.viseme)?q.viseme:null;
 q.effect=EFFECTS.includes(q.effect)?q.effect:null;
 q.mode=['face','off','content'].includes(q.mode)?q.mode:'face';return q;
}
// KFB host injects actual ausdruckZielR2 output; no copied semantic table.
// Actor-left maps to viewer-right, configurable by actual UV calibration.
export function fromKfbPose(pose,base={}){
 if(!pose||!POSES.includes(pose.name))return {...base};
 const result={...base,kfbPose:pose,level:pose.stufe};
 if(pose.mund&&VISemes.includes(pose.mund))result.restViseme=pose.mund;
 return result;
}
// Curved, column-based shapes. Closed line caps have the SAME thickness.
// Open visemes use curved bowls/ellipses, not rectangular holes.
// Returned spans are inclusive logical rows, relative to mouth center.
export function mouthSpan(key,x,thickness=3,opening=0){
 const t=Math.max(2,Math.round(thickness));const flat=(y)=>[Math.round(y)-Math.floor((t-1)/2),Math.round(y)+Math.ceil((t-1)/2)];
 const u=Math.abs(x),q=(w)=>Math.max(0,1-(x/w)**2);
 const oval=(w,h,cy=0)=>{if(u>w)return null;const dy=h*Math.sqrt(q(w));const lo=Math.ceil(cy-dy),hi=Math.floor(cy+dy);return hi>=lo?[lo,hi]:[Math.round(cy),Math.round(cy)];};
 const bowl=(w,depth,top=0)=>{if(u>w)return null;const a=q(w),upper=top-1.6*a,lower=top+(depth+opening*4)*a;const lo=Math.round(upper)-Math.floor((t-1)/2);return [lo,Math.max(lo+t-1,Math.round(lower))];};
 switch(key){
 case 'neutral':return u<=9?flat(0):null;
 case 'm':return u<=8?flat(-.4*q(8)):null;
 case 'smile':return opening>0.08?bowl(11,2+opening*4,-1):u<=11?flat(3*q(11)):null;
 case 'frown':return u<=10?flat(-3*q(10)):null;
 case 'smirk':return u<=10?flat(1.7*q(10)-.16*x):null;
 case 'wave':return u<=9?flat(1.5*Math.sin(x*.65)):null;
 case 'pout':return u<=5?flat(-1.5*q(5)):null;
 case 'd':return bowl(6,2.1);
 case 's':return bowl(10,2.1,-.5);
 case 'ee':return bowl(11,3.8,-1);
 case 'uh':return oval(6,3+opening*2);
 case 'ah':return bowl(10,6.1,-2);
 case 'oh':return oval(4.5,4.2+opening*2);
 case 'r':return u<=7?bowl(7,3.1,-.5+.13*x):null;
 case 'f':return bowl(8,3,-1);
 case 'woo':return oval(3,3+opening);
 case 'l':return bowl(8,5,-1);
 case 'laugh':return bowl(12,6.5,-2);
 default:return flat(0);
 }
}
const hash=(n)=>{n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return (n^(n>>>16))>>>0;};
export function idleBlink(tMs,seed){const period=4500;const k=Math.floor(tMs/period);const local=tMs-k*period;const start=600+hash(k+seed)%2800;return Math.max(0,1-Math.abs(local-start-90)/90);}
function heart(x,y){return ((x*x+y*y-1)**3-x*x*y*y*y)<=0;}
function eye(kind,x,y){const a=Math.abs(x);
 switch(kind){
 case 'square':return a<=5.4&&Math.abs(y)<=5.8;
 case 'wide':return (x/6)**4+(y/6.5)**4<=1;
 case 'half':return a<=5.5&&y>=.5&&y<=4;
 case 'flat':return a<=5.5&&Math.abs(y)<=1;
 case 'arc':return a<=5.5&&Math.abs(y-(-2+4*(x/5.5)**2))<=1.1;
 case 'closed':return a<=5.5&&Math.abs(y-(1.5-2*(x/5.5)**2))<=1;
 case 'angry':return a<=5.5&&y>=-3+x*.55&&y<=4.2;
 case 'sad':return a<=5.5&&y>=-3-x*.55&&y<=4.2;
 case 'heart':return heart(x/4.5,-y/4.5);
 case 'cross':return a<=5&&Math.abs(y)<=5&&(Math.abs(x-y)<=1.2||Math.abs(x+y)<=1.2);
 case 'star':return a+Math.abs(y)<=6&&(a<=1.4||Math.abs(y)<=1.4||Math.abs(x-y)<=.8);
 case 'spiral':{let rr=Math.hypot(x,y),aa=Math.atan2(y,x);return rr<=5.7&&Math.abs(Math.sin(rr*1.25-aa))<.43;}
 default:return false;
 }}
// Symbols use small integer masks or analytic strokes; no background tiles.
const GLYPHS={question:['01110','10001','00010','00100','00100','00000','00100'],exclamation:['11','11','11','11','00','11'],sleep:['11111','00010','00100','01000','11111'],anger:['11011','01010','10001','01010','11011'],ellipsis:['11011011'],stress:['10101','10101','10101','10101'],signal:['00001','00011','00111','01111','11111'],battery:['111111','100011','100011','111111']};
function effectAt(e,x,y,t,seed){
 // Viewer upper right by default, cheek/tear effects below eyes.
 const dx=x-64,dy=y-7;
 if(e==='sweat')return ((dx/1.5)**2+((dy-1)/2.6)**2<=1||Math.abs(dx)<.8&&dy>-4&&dy<0)?3:null;
 if(e==='tears')return ((Math.abs(x-18)<1.5||Math.abs(x-54)<1.5)&&y>=20&&y<=25)?3:null;
 if(e==='heart')return heart(dx/2.5,-dy/2.5)?4:null;
 if(e==='sparkle')return Math.abs(dx)+Math.abs(dy)<=3&&(Math.abs(dx)<1||Math.abs(dy)<1)?5:null;
 if(e==='dizzy')return Math.abs(Math.hypot(dx,dy)-2.5)<.8?5:null;
 if(e==='loading'){const a=Math.atan2(dy,dx),r=Math.hypot(dx,dy);return Math.abs(r-3)<.7&&Math.cos(a-t/220)>.0?3:null;}
 if(e==='scan')return Math.abs(y-(t/90%38))<.6?3:null;
 if(e==='glitch')return (hash(Math.floor(y)*17+Math.floor(t/350)+seed)%13===0&&hash(Math.floor(x/5)+seed)%3===0)?3:null;
 const glyph=GLYPHS[e];if(glyph){const gx=Math.floor(dx+glyph[0].length/2),gy=Math.floor(dy+glyph.length/2);if(glyph[gy]?.[gx]==='1')return e==='anger'?4:1;}
 return null;
}
export function evaluate(input={},tMs=0,content=null){
 const s=normalized(input),{cols,rows}=s;const cells=new Uint8Array(cols*rows);const [left,right,rest,fx]=EXPRESSIONS[s.expression];const mouth=s.viseme||s.restViseme||rest;
 const effect=s.effect??fx;const blink=Math.max(s.blink,s.autoBlink?idleBlink(Math.max(0,tMs),s.seed):0);
 const strength=s.strength*({fein:.72,cartoon:1,extrem:1.2}[s.level]);
 const sx=cols/72,sy=rows/38;
 // Integer column spans: min thickness is actual LED rows at every resolution.
 const ms=new Map();const my=Math.round(28*sy);
 for(let c=0;c<cols;c++){const x=(c+.5)/sx-36;const span=mouthSpan(mouth,x/Math.max(.7,strength),s.thickness,s.opening);if(span){let lo=my+Math.round(span[0]*sy),hi=my+Math.round(span[1]*sy);if(!['oh','woo','uh'].includes(mouth))hi=Math.max(hi,lo+s.thickness-1);ms.set(c,[lo,hi]);}}
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
 const i=r*cols+c,x=(c+.5)/sx,y=(r+.5)/sy;
 if(s.mode==='off'){cells[i]=6;continue;}
 if(s.mode==='content'){cells[i]=content?.length===cells.length&&Number.isInteger(content[i])&&content[i]>=0&&content[i]<COLORS.length?content[i]:6;continue;}
 const side=x<36?0:1,ex=(side===0?18:54)+s.gazeX*4,ey=13.5+s.gazeY*3;
 const xx=(x-ex)/Math.max(.75,strength),yy=y-ey;
 let k=side===0?left:right;const actorIndex=side===0?1:0;const p=s.kfbPose;
 const closed=blink>.85||s.wink===(side===0?'R':'L');if(closed)k='closed';
 // Mirror angled eyelid gestures, not the physical display orientation.
 const facing=side===0?1:-1;let on=eye(k,xx*facing,yy);
 if(!closed&&blink>0&&Math.abs(xx)<=6)on=on&&yy>=-6+blink*11;
 if(p&&!closed){const upper=p.lidU?.[actorIndex]??0,lower=p.lidL?.[actorIndex]??0,slant=p.slant?.[actorIndex]??0;on=on&&yy>=-6+upper*10+slant*xx*facing&&yy<=6-lower*10;}
 let color=on?1:0;
 // Optional brows use independent endpoints and stay above the eye boundary.
 const ends=p?.enden?.[actorIndex===0?'L':'R'];if(ends&&Math.abs(xx)<=5.7){const u=(xx*facing+5.7)/11.4;const desired=-8-(ends[0]*u+ends[1]*(1-u))*5;const lid=-6+(p.lidU?.[actorIndex]??0)*10+(p.slant?.[actorIndex]??0)*xx*facing;const by=Math.min(desired,lid-1);if(Math.abs(yy-by)<.65)color=1;}
 if(s.blush>0&&((x-10)/4.3)**2+((y-25)/1.8)**2<=1||s.blush>0&&((x-62)/4.3)**2+((y-25)/1.8)**2<=1)color=2;
 const span=ms.get(c);if(span&&r>=span[0]&&r<=span[1]){
 color=1;
 // Manga-style teeth/tongue, encoded as lit/pink cells INSIDE mouth.
 if(['s','ee','f'].includes(mouth)&&r===span[0]+1&&span[1]-span[0]>=3&&Math.abs(x-36)<8)color=0;
 if(['l','laugh'].includes(mouth)&&r>=span[1]-1&&r>span[0]+1&&Math.abs(x-36)<4)color=2;
 }
 const mark=effectAt(effect,x,y,tMs,s.seed);if(mark!==null&&color===0)color=mark;
 cells[i]=color;
 }
 return {cols,rows,cells,brightness:s.brightness,blush:s.blush,mode:s.mode};
}
// Cues are immutable inputs to a stateless seek. Per-channel winner by priority,
// then start time and stable sequence. Speech mouth wins over resting expression.
export function evaluateAt(track,tMs,base={},content=null){
 const active=(Array.isArray(track)?track:[]).filter(c=>c&&Number.isFinite(c.tMs)&&Number.isFinite(c.durationMs)&&c.durationMs>0&&tMs>=c.tMs&&tMs<c.tMs+c.durationMs);
 active.sort((a,b)=>(a.priority??0)-(b.priority??0)||a.tMs-b.tMs||(a.seq??0)-(b.seq??0));
 const s={...base};let voice=null;
 for(const c of active){
 if(c.kind==='expression'&&own(EXPRESSIONS,c.name))s.expression=c.name;
 if(c.kind==='mimik'&&c.pose)Object.assign(s,fromKfbPose(c.pose,s));
 if(c.kind==='viseme'&&VISemes.includes(c.key))voice=c.key;
 if(c.kind==='effect'&&EFFECTS.includes(c.name))s.effect=c.name;
 if(c.kind==='gaze'){s.gazeX=c.x;s.gazeY=c.y;}
 if(c.kind==='mode')s.mode=c.mode;
 }
 if(voice!==null)s.viseme=voice;
 return evaluate(s,tMs,content);
}
export function drawCanvas(ctx,frame,{radius=.36}={}){
 const w=ctx.canvas.width,h=ctx.canvas.height,dx=w/frame.cols,dy=h/frame.rows;ctx.fillStyle='#10151b';ctx.fillRect(0,0,w,h);
 for(let k=0;k<COLORS.length;k++){
 ctx.beginPath();for(let i=0;i<frame.cells.length;i++)if(frame.cells[i]===k){const x=(i%frame.cols+.5)*dx,y=(Math.floor(i/frame.cols)+.5)*dy;ctx.moveTo(x+Math.min(dx,dy)*radius,y);ctx.arc(x,y,Math.min(dx,dy)*radius,0,Math.PI*2);}
 ctx.fillStyle=COLORS[k];ctx.globalAlpha=k===2?frame.blush*frame.brightness:k===1||k===6?1:frame.brightness;ctx.fill();
 }ctx.globalAlpha=1;
}
export function createTextureAdapter(THREE,canvas){
 const texture=new THREE.CanvasTexture(canvas);if(THREE.SRGBColorSpace)texture.colorSpace=THREE.SRGBColorSpace;
 const ctx=canvas.getContext('2d');let prev=null;
 return {texture,update(frame){const signature=frame.cols+':'+frame.rows+':'+frame.brightness+':'+frame.blush+':'+Array.from(frame.cells).join('');if(signature===prev)return false;drawCanvas(ctx,frame);texture.needsUpdate=true;prev=signature;return true;},dispose(){texture.dispose();prev=null;}};
}
