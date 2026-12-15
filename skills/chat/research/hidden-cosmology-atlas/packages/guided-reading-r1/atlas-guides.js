// Contextual reading. The host retains its actual cards, disclosures, search and focus.
(() => {
  const cases = {edition:'Ausgaben vergleichen', salvi:'Studie prüfen', nudge:'Einwände prüfen'};
  const root = document.documentElement;
  let active;
  const useCase = () => new URL(location.href).searchParams.get('guide');
  const getButton = id => Object.hasOwn(cases,id) && document.querySelector('[data-guide="'+id+'"]');
  function release() {
    if (!active) return;
    const {trigger, dialog, x, y, overflow} = active;
    active = null;
    dialog.close();
    dialog.remove();
    root.style.overflow = overflow;
    trigger.focus({preventScroll:true});
    scrollTo(x,y);
  }
  function close() {
    if (!active) return;
    if (history.state?.atlasReading === active.id) history.back();
    else {
      const url = new URL(location.href);
      url.searchParams.delete('guide');
      history.replaceState(history.state,'',url);
      release();
    }
  }
  function enter(trigger, push) {
    if (active) return;
    const id = trigger.dataset.guide;
    if (!Object.hasOwn(cases,id)) return;
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label',cases[id]);
    dialog.style.cssText='width:100%;height:100%;max-width:none;max-height:none;overflow:hidden;padding:0;border:0;margin:0;background:var(--panel);color:var(--ink)';
    const frame = document.createElement('iframe');
    frame.title = cases[id];
    frame.style.cssText='display:block;width:100%;height:100%;border:0';
    const target = new URL('guided.html',location.href);
    target.searchParams.set('case',id);
    target.searchParams.set('embedded','1');
    target.searchParams.set('theme',root.dataset.theme==='dark'?'dark':'paper');
    frame.src = target.href;
    const leave = document.createElement('button');
    leave.textContent = 'Zurück zum Atlas';
    leave.style.cssText='position:absolute;top:10px;left:12px;z-index:3';
    leave.onclick = close;
    dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
    const {top,bottom}=trigger.getBoundingClientRect();
    if (!push && (top<0 || bottom>innerHeight)) trigger.scrollIntoView({block:'center'});
    active={id, trigger, dialog, frame, leave, x:scrollX, y:scrollY, overflow:root.style.overflow};
    if (push) {
      const url=new URL(location.href); url.searchParams.set('guide',id);
      history.pushState({atlasReading:id},'',url);
    }
    dialog.append(leave,frame);
    document.body.append(dialog);
    root.style.overflow='hidden';
    dialog.showModal();
  }
  addEventListener('message',e=>{
    if (!active || e.origin!==location.origin || e.source!==active.frame.contentWindow || e.data?.id!==active.id) return;
    if (e.data.event==='atlas:close') close();
    if (e.data.event==='atlas:ready') {
      active.leave.hidden=true;
      active.frame.focus();
    }
  });
  document.addEventListener('click',e=>{
    const trigger=e.target.closest('button[data-guide]');
    if (trigger) enter(trigger,true);
  });
  function follow(){
    const id=useCase();
    if (active && id!==active.id) release();
    const button=getButton(id);
    if (button && !active) enter(button,false);
  }
  addEventListener('popstate',follow);
  if (useCase() && !getButton(useCase())) {
    const container=document.querySelector('#content');
    if (container) {
      const observer=new MutationObserver(()=>{
        if (!useCase() || getButton(useCase())) { observer.disconnect(); follow(); }
      });
      observer.observe(container,{childList:true,subtree:true});
    }
  }
  follow();
})();