const W=1920,H=1080;
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{const q=clamp(v);return q*q*(3-2*q)};
// Shared by the Perplexity (23.10) and Claude/Mistral (39.75) reveals.
// Phases were read from all 120 source frames between 39.00 and 41.00.
export function revealCue(t,duo=false){
 return {body:smooth((t-.60)/.16),sweep:smooth((t-1.02)/.18),closing:smooth((t-1.16)/.12),dots:smooth((t-.72)/.12),strip:duo?{x:0,y:0,w:W,h:H}:{x:880,y:0,w:380,h:H},left:{x:360,y:0,w:520,h:H},right:{x:990,y:0,w:430,h:H},bar:{x:890,y:0,w:310,h:H},star:1-smooth((t-.08)/.25)};
}
export function dominoBands(t,bounds={x:1050,y:0,w:380,h:H}){
 const result=[],rows=12,pitch=bounds.h/rows;
 for(let i=0;i<rows;i++){const q=smooth((t-.18-i*.018)/.12);if(!q)continue;result.push({sx:bounds.x,sy:bounds.y+i*pitch,sw:bounds.w,sh:pitch,x:bounds.x,y:bounds.y+i*pitch-(1-q)*24,w:bounds.w,h:pitch*Math.sin(q*Math.PI/2),shade:(1-q)*.3})}return result;
}
export function drawSharedReveal(g,t,{surface,paintHead,paintBody,paintClosing,ring,star,accent,palette,strip,duo=false,effects=true}){
 const cue=revealCue(t,duo);if(strip)cue.strip=strip;const buffer=surface('shared-reveal'),ctx=buffer.getContext('2d');
 ctx.clearRect(0,0,W,H);paintHead(ctx,cue.strip);
 if(effects&&t>.15)ring(g,t);
 if(cue.body<1){g.save();g.globalAlpha*=1-cue.body;for(const b of dominoBands(t,cue.strip)){g.drawImage(buffer,b.sx,b.sy,b.sw,b.sh,b.x,b.y,b.w,b.h);if(b.shade){g.save();g.globalAlpha*=b.shade;g.fillStyle='#283941';g.fillRect(b.x,b.y,b.w,b.h);g.restore()}}g.restore()}
 if(cue.body>0){g.save();g.globalAlpha*=cue.body*(1-cue.closing);paintBody(g,duo?cue.left:cue.strip,duo?cue.right:null,cue);g.restore()}
 if(effects&&cue.body>0){g.save();g.globalAlpha*=cue.body*(1-cue.closing);g.translate(cue.bar.x+cue.bar.w/2-(duo?cue.sweep*780:0),H/2);g.rotate(-cue.sweep*(duo?.33:1.08));const grad=g.createLinearGradient(-cue.bar.w/2,0,cue.bar.w/2,0);grad.addColorStop(0,palette?.barStart||'#a8ecfd');grad.addColorStop(1,palette?.barEnd||(duo?'#3fbeec':'#c969c9'));g.fillStyle=grad;g.fillRect(-cue.bar.w/2,-1900,cue.bar.w,3800);g.fillStyle=accent;g.fillRect(-cue.bar.w/2-24,-1900,14,3800);g.fillRect(cue.bar.w/2+50,-1900,14,3800);g.restore()}
 if(cue.closing>0){ctx.clearRect(0,0,W,H);paintClosing(ctx);ctx.save();if(effects&&!duo)ctx.globalCompositeOperation='destination-out';ctx.translate(W/2,H/2);ctx.rotate(-.58);ctx.fillStyle='#000';if(effects&&!duo)for(let x=-2500;x<2500;x+=42)ctx.fillRect(x,-2500,11,5000);ctx.restore();g.save();g.globalAlpha*=cue.closing*(1-smooth((t-1.27)/.03));g.drawImage(buffer,0,0);g.restore()}
 if(effects&&t<.36&&cue.star>0)star(g,1220,410,40+Math.pow(cue.star,3)*2700,t*2);
}
