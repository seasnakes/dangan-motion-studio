import {outlinedText} from './text-outline.js?v=13';
// Source-time authored opening. Geometry is regenerated from a bounded particle list.
const W=1920,H=1080,TAU=Math.PI*2;
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{const q=clamp(v);return q*q*(3-2*q)};
const lerp=(a,b,q)=>a+(b-a)*q;
export const INTRO_SQUARES=3600;
export function introCue(t){
 const vortex=smooth((t-.82)/.65),fade=smooth((t-1.40)/.13);
 return {travel:.24*t+1.45*t*t*t,roll:1.15*vortex*vortex,scale:1+.22*t+.72*t*t,alpha:1-fade};
}
export function titleCue(t,n=3){
 const gunAt=.38,firstAt=1.03,step=.43,subtitleAt=firstAt+n*step+.07,pullbackAt=subtitleAt+.66;
 const key=[[0,-70,-8,2.65,0],[.28,-70,-8,2.65,0],[.61,-60,-145,2.3,-.055]];
 for(let i=0;i<n;i++)key.push([firstAt+i*step+.13,(i-(n-1)/2)*340,135,2.5,i%2?.035:-.035]);
 key.push([subtitleAt+.18,110,325,1.8,-.08],[pullbackAt+.48,0,30,.91,-.035],[5.25,0,30,1.00,.035]);
 let a=key[0],b=key.at(-1);for(let i=1;i<key.length;i++){if(t<=key[i][0]){a=key[i-1];b=key[i];break}a=key[i]}
 const q=smooth((t-a[0])/Math.max(.001,b[0]-a[0]));
 return {x:lerp(a[1],b[1],q),y:lerp(a[2],b[2],q),zoom:lerp(a[3],b[3],q),roll:lerp(a[4],b[4],q),gunAt,firstAt,step,subtitleAt,pullbackAt};
}
export function titleOutroCue(t){const q=smooth((t-3.52)/.68),yaw=q*TAU,flash=Math.exp(-Math.pow((t-4.45)/.14,2));return {yaw,sx:Math.cos(yaw),shear:Math.sin(yaw)*.12,flash}}
export function elasticPop(t){
 if(t<0)return {alpha:0,scale:.01,sx:1,sy:1,y:0};
 const fade=smooth(t/.15),kick=Math.exp(-5.1*t)*Math.sin(18*t);
 return {alpha:fade,scale:Math.max(.01,1-Math.exp(-4.8*t)*Math.cos(18*t)),sx:1+.42*kick,sy:1-.36*kick,y:Math.exp(-7*t)*-140};
}
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function poly(g,points,c){g.fillStyle=c;g.beginPath();for(let i=0;i<points.length;i++)i?g.lineTo(...points[i]):g.moveTo(...points[i]);g.closePath();g.fill()}
export function drawIntro(g,t,layers,{surface,sky,logos=[]}){
 if(layers.background)sky(g,Math.max(0,t-1.53));
 const c=introCue(t);if(c.alpha<=0)return;
 const el=surface('opening-world'),ctx=el.getContext('2d');ctx.clearRect(0,0,W,H);
 if(layers.background){
  const gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#5fb8f6');gr.addColorStop(1,'#eefff8');box(ctx,0,0,W,H,gr);
  const horizon=470,shift=c.travel%2;
  // Keep the perspective floor as plain checks; logos belong only to the airborne pass.
  for(let row=60;row>=0;row--){const z=row+shift+3,ya=horizon+4200/(z+1),yb=horizon+4200/z,wa=980/(z+1),wb=980/z;for(let col=-42;col<=42;col++)if((col+row)%2===0)poly(ctx,[[960+col*wa,ya],[960+(col+1)*wa,ya],[960+(col+1)*wb,yb],[960+col*wb,yb]],'#fb7fa8')}
 }
 if(layers.effects){
  const palette=['#ed95e0','#72fff0','#edfa42','#d49ef2','#adf5d8','#f9bedb'];
  for(let i=0;i<INTRO_SQUARES;i++){
   const d=(i*.61803398875+c.travel*.16)%1,spread=35+d*d*1900,x=960+Math.sin(i*317.17)*spread,y=465+Math.cos(i*731.77)*spread*.60,size=3+Math.pow(d,4)*(55+i%44);
   ctx.globalAlpha=.35+.65*d;if(logos.length){const im=logos[i%logos.length],sz=size*1.28;ctx.drawImage(im,x-sz/2,y-sz/2,sz,sz)}else box(ctx,x-size/2,y-size/2,size,size,palette[i%palette.length]);
  }ctx.globalAlpha=1;
 }
 g.save();g.globalAlpha*=c.alpha;g.translate(960,470);g.rotate(c.roll);g.scale(c.scale,c.scale);g.translate(-960,-470);g.drawImage(el,0,0);g.restore();
 if(layers.effects&&t<.22){g.save();g.globalAlpha*=1-smooth(t/.22);box(g,0,0,W,H,'#fff');g.restore()}
}
function ink(g,value,x,y,size,fill,max=1600,shade=typeof fill==='string'?fill:'#dc2f8a'){
 g.save();g.translate(x,y);g.font=`900 ${size}px "Studio CJK",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 const fit=Math.min(1,max/Math.max(1,g.measureText(value).width));g.scale(fit,1);g.shadowColor=shade;g.shadowBlur=4;g.shadowOffsetX=3;g.shadowOffsetY=4;outlinedText(g,value,0,0,14);g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0;g.fillStyle=fill;g.fillText(value,0,0);g.restore();
}
export function drawSubtitle(g,subtitle){
 const parts=subtitle.match(/^(核心加速)\s*(室外微调[？?]?)$/);
 if(parts){
  const words=[parts[1],parts[2].replace(/[？?]?$/,'？')],size=86,gap=22;
  g.save();g.font=`900 ${size}px "Studio CJK",sans-serif`;const widths=words.map(v=>g.measureText(v).width),sum=widths[0]+gap+widths[1],fit=Math.min(1,1360/sum);g.scale(fit,1);
  ink(g,words[0],-sum/2+widths[0]/2,0,size,'#ff9855',widths[0]);ink(g,words[1],sum/2-widths[1]/2,0,size,'#8aee3c',widths[1]);g.restore();
 }else ink(g,subtitle,0,0,86,'#8aee3c',1360);
}
// Stylized RTX PRO 6000 Blackwell: the fan stays centered while the card reveals.
function fan(g,t,r){
 g.save();g.rotate(t*9);g.fillStyle='#080b11';g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
 for(let i=0;i<11;i++){g.save();g.rotate(i*TAU/11);const gr=g.createLinearGradient(0,0,r,0);gr.addColorStop(0,'#202a34');gr.addColorStop(.55,'#71818a');gr.addColorStop(1,'#151c24');g.fillStyle=gr;g.beginPath();g.moveTo(18,-8);g.bezierCurveTo(r*.45,-r*.65,r*.93,-r*.35,r*.90,8);g.lineTo(r*.55,28);g.quadraticCurveTo(r*.3,5,18,16);g.fill();g.restore()}
 g.fillStyle='#121a22';g.beginPath();g.arc(0,0,r*.19,0,TAU);g.fill();g.strokeStyle='#9baea9';g.lineWidth=3;g.stroke();g.restore();
 g.strokeStyle='#ccd9c9';g.lineWidth=7;g.beginPath();g.arc(0,0,r+7,0,TAU);g.stroke();
}
function floatingSun(g,t,glow){
 const p=elasticPop(t);if(!p.alpha)return;const reveal=smooth((t-2.55)/.65);
 g.save();g.translate(-70,-8+p.y);g.scale(p.scale*p.sx,p.scale*p.sy);g.globalAlpha*=p.alpha;
 if(reveal){g.save();g.globalAlpha*=reveal*.88;g.rotate(-.10);g.shadowColor='#0009';g.shadowBlur=24;g.shadowOffsetY=16;
 const gr=g.createLinearGradient(-220,-190,640,190);gr.addColorStop(0,'#a5a99a');gr.addColorStop(.16,'#252d31');gr.addColorStop(.70,'#1a2126');gr.addColorStop(1,'#bfc5b4');g.fillStyle=gr;g.fillRect(-220,-190,850,380);g.shadowBlur=0;
 g.strokeStyle='#dde1d4';g.lineWidth=8;g.strokeRect(-220,-190,850,380);g.fillStyle='#10141a';g.fillRect(160,-172,440,344);
 g.strokeStyle='#929b8e';g.lineWidth=5;for(let i=0;i<33;i++){g.beginPath();g.moveTo(160+i*13,-163);g.lineTo(160+i*13,164);g.stroke()}
 fan(g,t,123);g.save();g.translate(442,0);fan(g,t+.3,123);g.restore();g.fillStyle='#d4b751';g.fillRect(-135,197,610,21);
 g.font='900 32px Arial,sans-serif';g.fillStyle='#fff';g.fillText('RTX PRO 6000',75,-135);g.restore()}
 g.shadowColor='#d9ff9b';g.shadowBlur=20+glow*24;fan(g,t,111);g.restore();
}
function drop(t){
 if(t<0)return {alpha:0,y:-1000,sx:1,sy:1};
 if(t<.22){const q=t/.22;return {alpha:smooth(q),y:-700+810*q*q,sx:1+.18*smooth((q-.65)/.35),sy:1-.18*smooth((q-.65)/.35)}}
 const wave=Math.exp(-7*(t-.22))*Math.cos(19*(t-.22));return {alpha:1,y:110*wave,sx:1+.18*wave,sy:1-.18*wave};
}
export function drawTitle(g,title,subtitle,t,layers){
 const match=title.match(/^Token\s*(.*)$/i),chars=[...title],top=match?'Token':chars.slice(0,2).join(''),bottom=match?[...(match[1]||'冒险岛')]:chars.slice(2);if(!bottom.length)bottom.push('ISLAND');
 const c=titleCue(t,bottom.length),reveal=smooth((t-c.pullbackAt)/.48),glow=.3+.7*reveal*(.5+.5*Math.sin((t-c.pullbackAt)*5));
 const outro=titleOutroCue(t);g.save();g.translate(960,540);g.rotate(c.roll+reveal*Math.sin(t*2.4)*.025);g.scale(c.zoom,c.zoom);g.transform(outro.sx,0,outro.shear,1,0,0);g.translate(-c.x,-c.y);
 if(layers.effects)floatingSun(g,t,glow);
 if(layers.text){
  const p=drop(t-c.gunAt);if(p.alpha){g.save();g.globalAlpha*=p.alpha;g.translate(-60,-145+p.y);g.scale(p.sx,p.sy);g.rotate(-.055);const gr=g.createLinearGradient(0,-130,0,130);gr.addColorStop(0,'#ffb3d7');gr.addColorStop(1,'#dc2f8a');ink(g,top,0,0,260,gr,1180);g.restore()}
  bottom.forEach((ch,i)=>{const p=elasticPop(t-c.firstAt-i*c.step);if(!p.alpha)return;g.save();g.translate((i-(bottom.length-1)/2)*340,135+p.y*.2);g.scale(p.scale*p.sx,p.scale*p.sy);g.globalAlpha*=p.alpha;g.rotate(-.03);const gr=g.createLinearGradient(0,-150,0,150);gr.addColorStop(0,'#b3f7fa');gr.addColorStop(1,'#1aa0d2');ink(g,ch,0,0,300,gr,330,'#1aa0d2');g.restore()});
  const sub=elasticPop(t-c.subtitleAt);if(sub.alpha){g.save();g.translate(110,325+sub.y*.2);g.rotate(-.08);g.scale(sub.scale*sub.sx,sub.scale*sub.sy);g.globalAlpha*=sub.alpha;drawSubtitle(g,subtitle);g.restore()}
 }
 if(layers.effects){if(reveal>0){g.save();g.globalCompositeOperation='screen';g.globalAlpha*=(glow*.40+outro.flash*.60);const gr=g.createRadialGradient(-70,-8,0,-70,-8,580);gr.addColorStop(0,'#fffcc5');gr.addColorStop(.12,'#fff89b75');gr.addColorStop(1,'#fffab000');box(g,-650,-588,1160,1160,gr);g.restore()}}
 g.restore();
 if(layers.effects&&outro.flash>.01){g.save();g.globalCompositeOperation='screen';g.globalAlpha*=outro.flash*.60;g.translate(960,520);for(let i=0;i<20;i++){g.save();g.rotate(i*TAU/20+.13);const ray=g.createLinearGradient(0,0,1500,0);ray.addColorStop(0,'#fff');ray.addColorStop(.2,'#f4ffe5a0');ray.addColorStop(1,'#dbffff00');poly(g,[[0,-6],[1500,-55],[1500,55],[0,6]],ray);g.restore()}g.restore()}
}
