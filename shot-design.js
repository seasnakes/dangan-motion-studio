const smooth=v=>{const q=Math.max(0,Math.min(1,v));return q*q*(3-2*q)};
// Centers are fractions of the replacement image, not the original character.
export function portraitCue(t){
 const keys=[[0,.50,.125,.34,0],[.32,.50,.125,.34,0],[.66,.50,.29,.62,0],[.94,.50,.76,.66,0],[1.20,.50,.29,.60,.10],[1.38,.50,.29,.60,.03]];
 let a=keys[0],b=keys.at(-1);for(let i=1;i<keys.length;i++){if(t<=keys[i][0]){a=keys[i-1];b=keys[i];break}a=keys[i]}
 const q=smooth((t-a[0])/Math.max(.001,b[0]-a[0]));return {cx:a[1]+(b[1]-a[1])*q,cy:a[2]+(b[2]-a[2])*q,span:a[3]+(b[3]-a[3])*q,roll:a[4]+(b[4]-a[4])*q,side:t>=1.02};
}
export function oppositeCue(t){
 const body=smooth((t-.70)/.40);return {cy:.13+body*.16,span:.30+body*.29,body,leftAnchor:1-body*.35,rightAnchor:body*.35,leftMirror:false,rightMirror:true};
}
export function portraitPlacement(width,height,box,{cx=.5,cy=.13,span=.34,roll=0,mirror=false,anchorX=.5}={}){
 const scale=box.h/(height*span);return {x:box.x+box.w*anchorX,y:box.y+box.h/2,w:width*scale,h:height*scale,ox:-cx*width*scale,oy:-cy*height*scale,roll,mirror,scale};
}
export function drawPortrait(g,image,box,cue){
 const v=portraitPlacement(image.width,image.height,box,cue);g.save();g.beginPath();g.rect(box.x,box.y,box.w,box.h);g.clip();g.translate(v.x,v.y);g.rotate(v.roll);if(v.mirror)g.scale(-1,1);g.drawImage(image,v.ox,v.oy,v.w,v.h);g.restore();
}
// V7.2: authored from the supplied 36:09 / 40:17 / 40:36 comparisons.
export function halfFaceCue(index){return {cx:.5,cy:.13,span:.065,roll:-.85+(index?Math.PI:0)}}
export function slitCue(t){
 const body=smooth((t-.62)/.19),fade=1-smooth((t-1.08)/.17);
 return {body,fade,top:{x:1100,y:0,w:280,h:540},bottom:{x:1100,y:540,w:280,h:540},left:{x:280,y:0,w:185,h:1080},right:{x:1090,y:0,w:280,h:1080},bar:{x:490,y:0,w:435,h:1080}};
}
export function mascotFlyCue(sourceTime){
 if(sourceTime<17.65||sourceTime>18.18)return null;
 const q=Math.max(0,Math.min(1,(sourceTime-17.65)/.53));return {x:960+(q-.52)*1650,y:530+Math.sin(q*Math.PI)*90,h:850,roll:-.90+q*5.6,alpha:Math.min(1,q/.10,(1-q)/.16)};
}
// V10: front-facing equal halves move horizontally in opposite directions.
export function symmetricFaceCue(t,index){
 const q=smooth((t-.30)/1.08),target=index?813:1160;
 return {x:960+(target-960)*q,y:540,eyeWidth:index?594:532.5,roll:index?Math.PI/2:-Math.PI/2,clip:{x:0,y:index?540:0,w:1920,h:540}};
}
export function pairMotionCue(t){
 const q=smooth((t-.46)/.80);
 return {left:{x:820,y:500-q*1450,eyeWidth:230,roll:Math.PI*(1-q)},right:{x:1135,y:510+q*1450,eyeWidth:230,roll:Math.PI*q}};
}
export function eyeRevealCue(ci,t){
 const vertical=ci!==1,x=ci===13?520:ci===4?960:500,y=vertical?300:540;
 return {x,y,eyeWidth:ci===1?220:160,body:smooth((t-.57)/.13),vertical};
}
export function mascotPanZoomCue(t){
 const pan=smooth((t-26.25)/1.10),zoom=smooth((t-27.40)/.75);
 return {x:-650*pan,scale:3.2-2.2*zoom,zoom,pan};
}

// Source 30.03–31.50: close face hold, pull back to torso, slight exit roll.
export function blueSuitCue(t){
 const pull=smooth((t-.47)/.24),exit=smooth((t-1.08)/.25);
 return {cx:.452,cy:.091+pull*.21,span:.12+pull*.50,roll:.12*exit};
}
