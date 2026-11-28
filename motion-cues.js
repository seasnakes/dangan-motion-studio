// Authored source-time camera cues. These are shared by every layer in a shot.
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{const q=clamp(v);return q*q*(3-2*q)};
export function titleSpring(t,delay=0){
 const u=Math.max(0,t-delay);
 if(u<.30){const q=u/.30;return {y:-950+1080*q*q,sx:1-.12*q+.32*smooth((q-.75)/.25),sy:1+.16*q-.36*smooth((q-.75)/.25)}}
 const v=u-.30,decay=Math.exp(-6.5*v),wave=Math.cos(17*v)*decay;
 return {y:130*wave,sx:1+.20*wave,sy:1-.20*wave};
}
export function cameraCue(key,t){
 if(key===11){const q=smooth((t-29.70)/.57);return {pose:Math.min(t,29.70),roll:q*2.65,scale:1,alpha:1-q,blur:q>0&&q<1,group:[9,14,13]}}
 if(key===13){
  if(t<33.38){const entering=1-smooth((t-31.65)/.32),exit=smooth((t-32.60)/.78);return {pose:Math.max(31.97,Math.min(t,32.60)),roll:-.65*entering+.7*exit,scale:1+.45*entering+2*exit,alpha:1,blur:entering>0||exit>0,group:[11,8,4],flash:Math.max(0,1-Math.abs(t-31.65)/.08)}}
  const q=1-smooth((t-33.40)/.56);return {pose:Math.max(t,33.96),roll:-1.35*q,scale:1+.75*q,alpha:1,blur:q>0,group:[0,7],flash:Math.max(0,1-Math.abs(t-33.42)/.10)};
 }
 return null;
}
export function dollyPlacement(model,time){
 const u=(Math.exp(.75*(time-64.22))-1)/.75,inv=model.invHeight[0]+model.invHeight[1]*u;
 if(inv<=.00017)return null;
 const h=1/inv;return {h,x:model.cx[0]+model.cx[1]*h,y:model.cy[0]+model.cy[1]*h,angle:model.angle};
}

export function rotationCover(roll){const c=Math.abs(Math.cos(roll)),s=Math.abs(Math.sin(roll));return Math.max(c+1080/1920*s,c+1920/1080*s)*1.08}
export function cameraPropCue(t){const flash=Math.max(0,1-Math.abs(t-33.00)/.12),q=smooth((t-33.12)/.18);return {flash,visible:t>=33.12&&t<33.38,scale:.82+q*.9,roll:-.11*(1-q)}}
export function glmMascotCue(t){const q=smooth((t-38.97)/.12),u=Math.max(0,t-39.05),zoom=1+3*smooth((t-39.54)/.19);return {studentAlpha:1-q,mascotAlpha:q,roll:-u*22,scale:zoom,starCover:smooth((t-39.69)/.06)}}
