export function srcset(base,widths){
  if(!/^[a-zA-Z0-9_-]+$/.test(base)||!widths.length)throw Error('input');
  return [...new Set(widths)].sort((a,b)=>a-b).map(w=>{
    if(!Number.isInteger(w)||w<=0)throw Error('width');
    return base+'-'+w+'.webp '+w+'w';
  }).join(', ');
}
