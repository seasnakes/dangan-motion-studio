export const PRESETS={follow:'沿用镜头运动',sway:'轻摆',breathe:'柔和呼吸',bounce:'跃动'};
export function characterMotion(c,t=0){
 const preset=c.animationPreset||'follow';
 if(preset==='sway')return {x:Math.sin(t*2.1)*.009,y:0,scale:1,roll:Math.sin(t*2.1)*.028};
 if(preset==='breathe')return {x:0,y:Math.sin(t*1.8)*.003,scale:1+Math.sin(t*1.8)*.008,roll:0};
 if(preset==='bounce')return {x:0,y:-Math.abs(Math.sin(t*3.1))*.024,scale:1+Math.sin(t*6.2)*.012,roll:Math.sin(t*3.1)*.018};
 return {x:0,y:0,scale:1,roll:0};
}
export function markFromEyes(left,right,width=1,height=1){
 const a=left[0]<=right[0]?left:right,b=left[0]<=right[0]?right:left;
 const dx=b[0]-a[0],dy=(b[1]-a[1])*height/width;
 return {eyes:[(a[0]+b[0])/2,(a[1]+b[1])/2],nose:[(a[0]+b[0])/2,(a[1]+b[1])/2+.025],eyeDistance:Math.hypot(dx,dy),tilt:Math.atan2(dy,dx),leftEye:[...a],rightEye:[...b]};
}
