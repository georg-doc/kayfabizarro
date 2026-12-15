// Geometry in CSS pixels. Measurements of visible controls are supplied by the current reader.
export function readingBounds(w,h,top,bottom,gutter=16){
  const inset=Math.min(Math.max(0,gutter),Math.max(0,(w-1)/2));
  const y=Math.min(Math.max(0,top),Math.max(0,h-1));
  const right=Math.max(inset+1,w-inset),end=Math.max(y+1,h-Math.max(0,bottom));
  return {x:inset,y,right,end,width:right-inset,height:end-y,centerX:(inset+right)/2,centerY:(y+end)/2};
}
export function pageFrame(bounds,w,h,maxScale=1.2,minScale=.86,anchor=null){
  if(!(w>0&&h>0&&maxScale>0&&minScale>0))throw Error('Missing layout');
  const fitWidth=Math.min(maxScale,bounds.width/w);
  const scale=Math.min(fitWidth,Math.max(minScale,bounds.height/h));
  const height=Math.min(h,Math.floor(bounds.height/scale));
  const scroll=Math.max(0,Math.min(h-height,(anchor==null?0:anchor-height/2)));
  return {scale,height,scroll,overflow:height<h-1,centerY:bounds.centerY};
}
export function readingCursor(durations,ratio){
  if(!durations.length||durations.some(x=>!Number.isFinite(x)||x<=0))throw Error('Invalid duration');
  const full=durations.reduce((a,b)=>a+b,0);
  let t=Math.max(0,Math.min(1,Number(ratio)||0))*full;
  let index=0;
  while(index<durations.length-1&&t>=durations[index])t-=durations[index++];
  return {index,elapsed:Math.min(durations[index]-1,Math.max(0,t))};
}
export function readerMode(view,owner,playing,preview){
  return preview?'preview':view==='doc'?'document':view==='overview'||owner==='user'?'explore':playing?'playing':'paused';
}
export function mayHide(playing,locked,focus,dialog,selection){
  return !!playing&&!locked&&!focus&&!dialog&&!selection;
}
export function validReadingMark(row,stamp,body){
  if(row?.stamp!==stamp||typeof row.text!=='string'||row.text.trim().length<2||row.text.length>280||
    typeof row.note!=='string'||row.note.length>800)return false;
  return body.split(row.text).length===2;
}
