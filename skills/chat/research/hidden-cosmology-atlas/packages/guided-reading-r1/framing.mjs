// Atlas R5.1. Measure the rendered label once per size, never per animation frame.
export function fittingLabelSize(ceiling, fits){
  let low=1,high=Math.max(1,Math.floor(ceiling));
  while(low<high){
    const mid=Math.ceil((low+high)/2);
    if(fits(mid))low=mid;
    else high=mid-1;
  }
  return low;
}
export function fitMapLabel(el,zoom,width,height,active){
  const label=el.querySelector?.('.fartitle');
  if(!label||!label.clientWidth||!label.clientHeight)return;
  label.classList.toggle('at-stop',active);
  const ceiling=Math.max(20,Math.min(96,Math.round(17/Math.max(.04,zoom)),Math.round(width*.165)));
  const key=[width,height,ceiling,label.textContent].join('/');
  if(label._atlasFit===key)return;
  const px=fittingLabelSize(ceiling,value=>{
    label.style.fontSize=value+'px';
    return label.scrollHeight<=label.clientHeight && label.scrollWidth<=label.clientWidth;
  });
  label.style.fontSize=px+'px';label._atlasFit=key;
}
export function stageBottom(height,footer,tools){
  const edge=footer?.height?footer.top:height-84;
  const top=tools?.height?Math.min(edge,tools.top):edge;
  return Math.max(0,height-top);
}

export function readingPanel(nodes,top){
  return nodes.find(el=>el.getBoundingClientRect().bottom>top+18)||nodes.at(-1);
}
