// Reader actions share one stroke vocabulary across both palettes.
const art={
 'return':'M20 12H4 M10 6l-6 6 6 6',
 'go-back':'M4 10h10a6 6 0 0 1 0 12h-2 M10 4l-6 6 6 6',
 'v-doc':'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 'v-space':'M3 9V4h5 M16 4h5v5 M3 15v5h5 M16 20h5v-5 M8 9h8v6H8z',
 'v-overview':'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 origin:'M14 4h6v6 M20 4l-10 10 M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5',
 settings:'M3 6h6m4 0h8M3 12h11m4 0h3M3 18h3m4 0h11 M9 4v4 M17 10v4 M7 16v4',
 prev:'M5 5v14 M19 5L8 12l11 7z',next:'M19 5v14 M5 5l11 7-11 7z',
 play:'M7 4l13 8-13 8z',pause:'M7 5h3v14H7z M15 5h3v14h-3z',
 cross:'M4 6h3c6 0 4 12 10 12h4m-3-3 3 3-3 3 M4 18h2c2 0 3-1 4-3m4-6q1-3 4-3h3m-3-3 3 3-3 3',
 branch:'M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-6 3v-3a3 3 0 0 1-2-3V7a3 3 0 0 1 3-3z M10 9a2 2 0 1 1 3 1.7L12 12 M12 14.5h.02',
 zin:'M5 12h14M12 5v14',zout:'M5 12h14',zfit:'M3 9V4h5M16 4h5v5M3 15v5h5M16 20h5v-5 M9 12h6',
 'map-toggle':'M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15M16 6v15',
 'sel-note':'M4 17L17 4l3 3L7 20l-4 1z M14 7l3 3',
 'close-options':'M6 6l12 12 M6 18L18 6',
 chapters:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1'
};
art['sel-find']=art.cross;art['sel-question']=art.branch;
art['close-contents']=art['note-close']=art['close-options'];
export const iconCSS=Object.entries(art).map(([id,path])=>{
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="'+(['pause','play'].includes(id)?'black':'none')+'" stroke="black" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
 return (id==='pause'?'#play[aria-pressed=true]':'#'+id)+'{--glyph:url("data:image/svg+xml,'+encodeURIComponent(svg)+'")}';
}).join('\n');
