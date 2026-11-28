const cache=new WeakMap();
export function stableGroupTrack(tr){
 if(cache.has(tr))return cache.get(tr);const a=tr.samples[0],b=tr.samples.at(-1),samples=[];
 for(let i=0;i<=60;i++){const q=i/60,u=q*q*(3-2*q),m=a.m.map((row,r)=>row.map((v,j)=>v+(b.m[r][j]-v)*u));samples.push({t:a.t+(b.t-a.t)*q,m})}
 const out={...tr,samples};cache.set(tr,out);return out;
}
