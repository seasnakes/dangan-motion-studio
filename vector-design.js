import {plateCue,plateGradient} from './plate-choreography.js?v=19';
import {nameLabels,namePlateSize,embossedName,namePop,tint,nameTypeLayout,companyCaption} from './name-design.js?v=19';
import {outlinedText} from './text-outline.js?v=19';
// Native Canvas geometry. No sampled image outlines are used as rendered shapes.
const W=1920,H=1080,TAU=Math.PI*2;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>1-(1-clamp(x))**3;
export function starPath(g,x,y,r,angle=0,inner=.49){g.beginPath();for(let i=0;i<10;i++){const a=angle+i*Math.PI/5-Math.PI/2,rr=r*(i%2?inner:1);const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath()}
function paramAt(samples,t){let i=samples.findIndex(v=>v.t>=t);if(i<0)i=samples.length-1;const b=samples[i],a=samples[Math.max(0,i-1)],q=b.t===a.t?0:clamp((t-a.t)/(b.t-a.t));return a.p.map((v,j)=>v+(b.p[j]-v)*q)}
export function analyticStars(g,data,cid,t,color,palette){const row=data?.stars.find(v=>v.castId===cid);if(!row)return false;g.save();g.fillStyle=color;g.strokeStyle=palette?.outline||(cid==='c1'?'#c85592':cid==='c2'?'#80af16':cid==='c3'?'#cf825c':'#c6b22a');g.lineWidth=1.8;g.lineJoin='round';g.shadowColor='#47360650';g.shadowBlur=8;g.shadowOffsetX=4;g.shadowOffsetY=6;for(const [i,tr] of row.particles.entries()){const a=tr.samples[0],b=tr.samples.at(-1);if(t<a.t||t>b.t)continue;const [x,y,r,angle]=paramAt(tr.samples,t);if(palette)g.fillStyle=i%2?palette.starPartner:palette.star;starPath(g,x*2,y*2,r*2,angle);g.fill();g.stroke()}g.restore();return true}
export function analyticRings(g,data,cid,t,color){const row=data?.rings.find(v=>v.castId===cid);if(!row?.samples.length)return;const v=row.samples.reduce((a,b)=>Math.abs(a.t-t)<Math.abs(b.t-t)?a:b);if(Math.abs(v.t-t)>.055)return;g.save();g.fillStyle=color;g.shadowColor='#443f2550';g.shadowBlur=12;g.shadowOffsetX=7;g.shadowOffsetY=10;for(const r of v.rings){if(Math.min(r.rx,r.ry)*(1-r.innerRatio)<5)continue;g.beginPath();g.ellipse(r.x*2,r.y*2,r.rx*2,r.ry*2,r.angle,0,TAU);g.ellipse(r.x*2,r.y*2,r.rx*2*r.innerRatio,r.ry*2*r.innerRatio,r.angle,0,TAU,true);g.fill('evenodd')}g.restore()}
const ORIGINAL_COLORS=['#ffcb3f','#ff72b2','#b8e85c','#ff876e','#e568f3','#9b7de0','#69e3b2','#f48397','#ffb38c','#8ed68b','#79c9f1','#ed79d8','#fa6294','#a694ee','#71c8eb','#9ee274'];
const INK=['#f9ec26','#ef65a7','#78d146','#ef735c','#4836af','#582277','#ffe65b','#ec8ac6','#ffc359','#ffd97b','#9ca3cf','#cf4689','#d60e67','#ced8f6','#84bded','#63d949'];
const PLATE=['#ffda18','#ed4771','#a5e755','#ed7959','#38c5ed','#b883f4','#ef987c','#aa40d6','#25bfe2','#3fb9e6','#ed92c9','#efb2d5','#ea789b','#749bbb','#f6c4c3','#b0f564'];
// Positions in the 960 x 540 reference coordinate system. Each strip has its own axis.
export const CARD_PLATES={
 0:[{x:480,y:402,angle:-.30,all:true,horizontal:true,size:240,offset:170}],
 1:[{x:480,y:395,angle:.30,all:true,horizontal:true,size:226,offset:0}],
 2:[{x:480,y:410,angle:-.30,all:true,horizontal:true,size:180,offset:140}],
 3:[{x:480,y:405,angle:.29,all:true,horizontal:true,size:224,offset:0}],
 4:[{x:835,y:235,angle:.34,part:0,size:205},{x:620,y:280,angle:-.28,part:1,size:205}],
 5:[{x:367,y:246,angle:.34,part:0,size:215},{x:132,y:210,angle:-.24,part:1,size:207}],
 6:[{x:824,y:258,angle:.33,part:0,size:225},{x:589,y:304,angle:-.20,part:1,size:183}],
 7:[{x:824,y:280,angle:.28,part:0,size:223},{x:635,y:330,angle:-.05,part:1,size:213}],
 9:[{x:98,y:245,angle:.28,partner:true,size:168},{x:873,y:322,angle:.31,all:true,size:168}],
 10:[{x:850,y:276,angle:.39,part:0,size:210},{x:146,y:355,angle:-.25,part:1,size:212}],
 11:[{x:401,y:239,angle:.27,part:0,size:213},{x:159,y:304,angle:-.25,part:1,size:217}],
 12:[{x:850,y:292,angle:.40,part:0,size:218},{x:250,y:423,angle:-.72,part:1,size:216}],
 13:[{x:363,y:348,angle:.30,part:0,size:215},{x:137,y:352,angle:-.22,part:1,size:215}],
 14:[{x:800,y:258,angle:.25,part:0,size:215},{x:421,y:470,angle:.22,part:1,horizontal:true,size:251}],
 15:[{x:851,y:260,angle:.42,part:0,size:218},{x:246,y:420,angle:-.55,part:1,size:221}],
};
function titleInk(g,value,x,y,size,color,max){g.save();g.font=`900 ${size}px "Studio CJK","PingFang TC",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const ratio=Math.min(1,max/Math.max(1,g.measureText(value).width));g.translate(x,y);g.scale(ratio,1);
 g.shadowColor=color;g.shadowBlur=4;g.shadowOffsetX=3;g.shadowOffsetY=4;outlinedText(g,value,0,0,13);g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0;
 const grad=g.createLinearGradient(0,-size*.5,0,size*.5);grad.addColorStop(0,'#fff');grad.addColorStop(.28,color);grad.addColorStop(1,color);g.fillStyle=grad;g.fillText(value,0,0);g.restore()}
function aiCardPlates(g,p,s,c,ci,local,mainAt){
 const list=CARD_PLATES[ci]||CARD_PLATES[10],labels=nameLabels(c,s),color=c.color;
 for(const [index,spec] of list.entries()){
  const phase=plateCue(ci,index,local,mainAt),pop=namePop(phase.named.textTime);
  const who=spec.partner?p.cast.find(ch=>ch.id==='c8')||c:c,words=spec.partner?nameLabels(who):labels,label=spec.all?(s.text||who.name):words[spec.part]||words[0];
  const english=/^[A-Za-z0-9 .-]+$/.test(label),horizontal=!!spec.horizontal,box=namePlateSize(label,horizontal,english),angle=spec.angle*.78;
  const x=Math.max(260,Math.min(W-260,spec.x*2)),y=Math.max(300,Math.min(H-300,spec.y*2));
  if(phase.preview.alpha>0){g.save();g.globalAlpha*=phase.preview.alpha;g.translate(x,y);g.rotate((horizontal?0:angle)+phase.preview.angle);g.translate(horizontal?0:(ci%2?1:-1)*phase.preview.shift,horizontal?(ci%2?1:-1)*phase.preview.shift:0);const side=Math.min(box.w,box.h),pw=horizontal?box.w+(side-box.w)*phase.preview.shrink:box.w,ph=horizontal?box.h:box.h+(side-box.h)*phase.preview.shrink;g.fillStyle=plateGradient(g,horizontal,pw,ph,who.color,tint(who.color,.78));g.fillRect(-pw/2,-ph/2,pw,ph);g.restore()}
  if(!phase.named.visible)continue;
  g.save();g.translate(x,y);g.rotate(horizontal&&ci<4?angle*phase.named.progress:angle);g.translate(horizontal?0:(index%2?1:-1)*phase.named.shift,horizontal?(index%2?1:-1)*phase.named.shift:0);
  g.fillStyle=plateGradient(g,horizontal,box.w,box.h,who.color,tint(who.color,.78));g.fillRect(-box.w/2,-box.h/2,box.w,box.h);
  g.save();g.scale(pop.scale*pop.sx,pop.scale*pop.sy);
  const company=(index===0||spec.partner||ci===9)?who.company:'',type=nameTypeLayout(label,horizontal,english,company);
  if(horizontal){embossedName(g,label,0,type.y,Math.min(type.size,type.size*s.textScale),who.color,box.max);companyCaption(g,type.caption,0,type.captionY,type.captionMax,who.color,type.captionSize)}
  else if(english){g.rotate(Math.PI/2);embossedName(g,label,0,type.y,Math.min(type.size,type.size*s.textScale),who.color,box.max);companyCaption(g,type.caption,0,type.captionY,type.captionMax,who.color,type.captionSize)}
  else {[...label].forEach((ch,i)=>embossedName(g,ch,0,(i-(label.length-1)/2)*type.step,Math.min(type.size,type.size*s.textScale),who.color,box.max));companyCaption(g,type.caption,0,type.captionY,type.captionMax,who.color,type.captionSize)}
  g.restore();g.restore();
 }
}
export function cardPlates(g,p,s,c,ci,local,mainAt){if(c.useOriginalPoses===false)return aiCardPlates(g,p,s,c,ci,local,mainAt);const ink=c.color===ORIGINAL_COLORS[ci]?INK[ci]:c.color,plateColor=c.color===ORIGINAL_COLORS[ci]?PLATE[ci]:c.color,list=CARD_PLATES[ci]||CARD_PLATES[10],name=s.text||c.name,parts=name.split(/[ ・]+/),q=ease((local-mainAt-.12)/.22);for(const spec of list){if(!spec.all&&!spec.partner&&spec.part===1&&parts.length<2)continue;const label=(spec.partner?(p.cast.find(x=>x.id==='c8')?.name||'花村 輝輝'):spec.all?name:parts[spec.part]||name);const display=spec.horizontal?label:label.replaceAll(' ','');const horizontal=spec.horizontal,w=horizontal?2600:310,h=horizontal?270:2100;g.save();g.translate(spec.x*2,spec.y*2);g.rotate(spec.angle);const grad=horizontal?g.createLinearGradient(0,-h/2,0,h/2):g.createLinearGradient(-w/2,0,w/2,0);grad.addColorStop(0,'#fffbe9');grad.addColorStop(.24,plateColor||c.color);grad.addColorStop(.76,plateColor||c.color);grad.addColorStop(1,'#ffffff');g.fillStyle=grad;g.shadowColor='#432c4a38';g.shadowBlur=8;g.shadowOffsetX=3;g.shadowOffsetY=6;g.fillRect(-w/2,-h/2,w,h);g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0;g.translate(horizontal?(1-q)*(ci%2?1:-1)*2100:0,horizontal?0:(1-q)*(spec.part===1?-1:1)*1900);const size=spec.size*s.textScale*(horizontal?1.28:1.30);if(horizontal){titleInk(g,display,spec.offset||0,-36,size,ink||c.color,ci===2?1660:1900)}else if(/^[A-Za-z0-9 -]+$/.test(display)){g.rotate(Math.PI/2);titleInk(g,display,0,-22,Math.min(size,250),ink||c.color,1700)}else{[...display].forEach((ch,i)=>titleInk(g,ch,0,(i-(display.length-1)/2)*size*.94,size,ink||c.color,280))}g.restore()}}
export function cardGraphics(g,ci,t,color,reveal=false,palette){const sign=ci%2?1:-1,angle=sign*.38+Math.sin(t*1.3+ci)*.035;g.save();g.translate(W/2,H/2);g.rotate(angle);g.strokeStyle=palette?.line||(ci%2?'#f4ec17':'#e06eb7');g.lineWidth=36;g.beginPath();g.moveTo(-1800,-150+Math.sin(t*.8)*30);g.lineTo(1800,-150+Math.sin(t*.8)*30);g.stroke();if(ci>=4){g.strokeStyle=palette?.accent||'#68f2d4';g.lineWidth=18;g.beginPath();g.moveTo(-1800,-600);g.lineTo(1800,-600);g.stroke();for(let i=0;i<4;i++){g.beginPath();const x=-900+i*680+Math.sin(t*.7)*60,y=-470+i%2*125;for(let n=0;n<6;n++){const a=n*Math.PI/3;const xx=x+Math.cos(a)*85,yy=y+Math.sin(a)*85;n?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.closePath();g.stroke()}}g.restore();
 if(ci<4){const left=ci%2===0;g.save();g.translate(left?0:W,0);g.scale(left?1:-1,1);g.rotate(Math.sin(t*.8)*.018);g.translate(-25,-(t*44)%120);const grad=g.createLinearGradient(0,0,190,0);grad.addColorStop(0,palette?.edgeStart||['#ffb126','#ef1dca','#25c8f6','#e68671'][ci]);grad.addColorStop(1,palette?.edgeEnd||['#ff9f0c','#dd01bf','#05b0f0','#ed7457'][ci]);g.fillStyle=grad;g.strokeStyle='#ffffffaa';g.lineWidth=5;g.shadowColor='#1a203b99';g.shadowBlur=14;g.shadowOffsetX=14;g.shadowOffsetY=15;g.beginPath();g.moveTo(-500,-1800);g.lineTo(170,-1800);for(let i=-15;i<25;i++){g.lineTo(170,i*120);g.lineTo(245,i*120+60);g.lineTo(170,i*120+120)}g.lineTo(-500,3000);g.closePath();g.fill();g.stroke();g.restore()}
}
export function movingDots(g,t,color,{spacing=100,radius=27,rotation=0,alpha=1}={}){g.save();g.globalAlpha*=alpha;g.translate(W/2,H/2);g.rotate(rotation);g.translate((t*27)%spacing,(t*18)%spacing);g.fillStyle=color;g.shadowColor='#00000020';g.shadowBlur=6;g.shadowOffsetX=3;g.shadowOffsetY=5;for(let y=-1100;y<1100;y+=spacing)for(let x=-1500;x<1500;x+=spacing){g.beginPath();g.arc(x,y,radius,0,TAU);g.fill()}g.restore()}
export function planeFloor(g,t,color,roll=0){g.save();g.translate(W/2,H/2);g.rotate(roll);g.translate(-W/2,-H/2);const horizon=230,baseAlpha=g.globalAlpha,shift=(t*.75)%2;g.fillStyle=color;for(let row=90;row>=0;row--){const z=row+shift+4,ya=horizon+4000/(z+1),yb=horizon+4000/z,wa=1650/(z+1),wb=1650/z,n=Math.ceil(2100/wa)+1,q=clamp(((ya+yb)/2-horizon)/650);g.globalAlpha=baseAlpha*q*q*(3-2*q)*.72;g.beginPath();for(let col=-n;col<=n;col++)if((row+col)%2===0){g.moveTo(960+col*wa,ya);g.lineTo(960+(col+1)*wa,ya);g.lineTo(960+(col+1)*wb,yb);g.lineTo(960+col*wb,yb);g.closePath()}g.fill()}g.restore()}
export function ensembleBackdrop(g,t,pink,colored=false){const grad=g.createLinearGradient(0,0,W,H);grad.addColorStop(0,colored?'#fffdf9':pink?'#620023':'#003c56');grad.addColorStop(1,colored?(pink?'#ffe4ec':'#e9ecff'):pink?'#bb0079':'#361ba9');g.fillStyle=grad;g.fillRect(0,0,W,H);if(colored)planeFloor(g,t,pink?'#f094af':'#a1a5df',pink?-.28:.20);g.save();g.translate(960,540);g.rotate((pink?-.23:.2)+Math.sin(t*.35)*.025);g.translate(-960,-540);g.fillStyle=colored?(pink?'#ee8c9d':'#8682d0'):(pink?'#ec439a':'#5accf7');g.globalAlpha=colored?.53:.38;for(let i=0;i<125;i++){const x=(i*239.73+t*(17+i%5*2))%(W+360)-180,y=(i*163.29-t*27+2500)%(H+300)-150,r=6+(i%13)**1.55;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}if(!colored){g.globalAlpha=.50;g.strokeStyle=pink?'#ff8acf':'#95f7ff';for(let i=0;i<16;i++){g.lineWidth=i%5===0?6:1.5;const y=i*100-t*75;g.beginPath();g.moveTo(-250,y);g.quadraticCurveTo(700,y+(i%2?250:-190),2180,y-520);g.stroke()}for(let i=0;i<7;i++){g.lineWidth=1.8;g.beginPath();g.ellipse(960+(i-3)*180,400,500+i*190,400+i*70,.4+t*.04,0,TAU);g.stroke()}}g.restore()}

const RING_KEYS=[
 [[.22,480,270,0,.7],[.27,480,270,216,.67],[.37,480,270,302,.72],[.57,210,150,285,.72],[.72,205,130,175,.75],[.87,215,135,122,.35],[1.02,220,200,78,0],[1.13,160,170,0,0]],
 [[.31,480,270,0,.32],[.37,480,270,133,.34],[.57,480,310,242,.57],[.72,480,310,180,.6],[.9,490,350,125,.55],[1.13,470,500,0,.5]],
 [[.29,225,135,0,.35],[.37,225,135,124,.35],[.48,210,110,115,.65],[.61,200,130,0,.5]],
 [[.48,840,430,0,.72],[.57,840,430,177,.78],[.72,1020,440,216,.75],[.85,1260,520,160,.7]],
 [[1.08,480,270,0,.82],[1.16,480,270,350,.82],[1.27,480,270,255,.80],[1.31,480,270,0,.8]],
 [[1.08,480,270,0,.32],[1.16,480,270,74,.32],[1.27,480,270,20,.3],[1.31,480,270,0,.3]],
];
export function cardRings(g,ci,t,color){g.save();g.translate(960,540);if(ci>=4)g.rotate(Math.PI/2);g.translate(-960,-540);g.fillStyle=color;g.shadowColor='#29251055';g.shadowBlur=18;g.shadowOffsetX=8;g.shadowOffsetY=12;for(const keys of RING_KEYS){if(t<keys[0][0]||t>keys.at(-1)[0])continue;let i=keys.findIndex(k=>k[0]>=t);if(i<0)i=keys.length-1;const a=keys[Math.max(0,i-1)],b=keys[i],u=a[0]===b[0]?0:clamp((t-a[0])/(b[0]-a[0])),v=a.map((x,j)=>x+(b[j]-x)*u),[,x,y,r,inner]=v;if(r<=.1)continue;g.beginPath();g.arc(x*2,y*2,r*2,0,TAU);if(inner>0)g.arc(x*2,y*2,r*2*inner,0,TAU,true);g.fill('evenodd')}g.restore()}
