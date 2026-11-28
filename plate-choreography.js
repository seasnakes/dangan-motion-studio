const smooth=v=>{const q=Math.max(0,Math.min(1,v));return q*q*(3-2*q)};
// Source inspection distinguishes simultaneous and staggered surname/name strips.
export const NAME_ENTRY_TIMES={
 0:[1.36],1:[1.36],2:[1.36],3:[1.36],4:[1.36,1.50],
 5:[.25,.25],6:[.29,.44],7:[1.36,1.52],9:[1.35,1.35],
 10:[.26,.26],11:[.26,.38],12:[1.34,1.47],13:[1.35,1.52],14:[.35,.28],15:[.30,.30]
};
export function plateCue(ci,index,t,mainAt){
 const short=mainAt<.5,entries=NAME_ENTRY_TIMES[ci]||[mainAt+.12,mainAt+.24],at=entries[index]??entries[0];
 const previewStart=short?.16:.66,previewHold=short?.24:.96,previewEnd=short?.38:1.16;
 const prebuilt=[7,9,12].includes(ci),previewIndex=ci===14?1:0;
 const enter=smooth((t-previewStart)/(short?.06:.15)),exit=smooth((t-previewHold)/(short?.07:.12)),leave=smooth((t-(previewEnd-.04))/.04);
 const preview={alpha:!prebuilt&&index===previewIndex&&t<previewEnd?enter*(1-leave):0,enter,exit,angle:exit*(ci%2?-.95:.95),shrink:exit,shift:(1-enter)*2500+leave*1800};
 const q=smooth((t-at)/(short?.20:.26));
 return {preview,named:{visible:t>=at,progress:q,shift:(1-q)*(short?2000:2800),textTime:t-at},simultaneous:entries[0]===entries[1],at};
}
export function plateGradient(g,horizontal,w,h,color,light){
 const grad=horizontal?g.createLinearGradient(0,-h/2,0,h/2):g.createLinearGradient(-w/2,0,w/2,0);
 grad.addColorStop(0,light);grad.addColorStop(1,color);return grad;
}
export function endingFloorCue(t){const q=smooth(t/1.95);return {roll:q===1?0:.12*(1-q),settled:q===1}}
