// Word locations are UTF-16 offsets, as in the browser speech events.
export function speechWords(text){
 return Array.from(String(text).matchAll(/\S+/gu),m=>({start:m.index,end:m.index+m[0].length}));
}
export function wordOffset(text,fraction){
 const words=speechWords(text);
 const f=Number.isFinite(fraction)?Math.max(0,Math.min(1,fraction)):0;
 return words[Math.min(words.length-1,Math.floor(f*words.length))]?.start??0;
}
export function timeAtBoundary(elapsed,wall,previous=0){
 const ms=Number(elapsed)*1000;
 const actual=Math.max(0,wall||0);
 // A browser may omit elapsedTime, repeat zero or deliver a timestamp in milliseconds.
 const value=Number.isFinite(ms)&&ms>0&&ms<=actual+2200?ms:actual;
 return Math.max(previous,Math.round(value));
}
export function speechFraction(text,at,elapsed,duration,previous=0){
 const words=speechWords(text);
 let index=0;
 if(Number.isFinite(at))while(index+1<words.length&&words[index+1].start<=at)index++;
 const semantic=words.length?index/words.length:0;
 const byTime=duration>0?Math.max(0,elapsed/duration):0;
 const ratio=Number.isFinite(at)&&words.length?Math.min(semantic+.98/words.length,Math.max(semantic,byTime)):byTime;
 return Math.min(.99,Math.max(previous,ratio));
}
export function resolveVoice(voices,preferred){
 return voices.filter(v=>v.localService===true&&/^de(?:[-_]|$)/i.test(v.lang))
 .sort((a,b)=>rank(b)-rank(a))[0]||null;
 function rank(v){return (preferred&&v.name===preferred?100:0)+(/^de[-_]DE/i.test(v.lang)?8:0)+(/enhanced|premium|erweitert/i.test(v.name)?4:0)+(v.default?2:0)}
}
export function questionAction(value,stage,ime=false){
 if(ime||stage==='checking'||stage==='settling')return 'wait';
 if(stage==='listening'||stage==='recording')return 'stop';
 return String(value||'').trim()?'send':'mic';
}
export function recognitionText(results){
 let fixed='',interim='';
 for(let i=0;i<results.length;i++){
  const t=String(results[i]?.[0]?.transcript||'').trim();
  if(!t)continue;
  if(results[i].isFinal)fixed+=(fixed?' ':'')+t;else interim+=(interim?' ':'')+t;
 }
 return {fixed,interim};
}
// No automatic download, network fallback, or microphone activation during a capability check.
export async function localDictation(API,language='de-DE'){
 if(!API||!('processLocally' in API.prototype)||typeof API.available!=='function')return 'unsupported';
 try{return await API.available({langs:[language],processLocally:true})}catch{return 'unavailable'}
}
