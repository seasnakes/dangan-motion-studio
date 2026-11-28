const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{const q=clamp(v);return q*q*(3-2*q)};
export function pressureCue(t){
 if(t<27.00||t>28.20)return null;
 const entry=smooth((t-27.00)/.12),exit=1-smooth((t-28.06)/.14),push=smooth((t-27.10)/.70);
 return {alpha:entry*exit,scale:1+push*.42,y:70*(1-push),roll:-.035+push*.06};
}
export function pressureCrowd(){const a=[];for(let row=0;row<4;row++)for(let col=0;col<3+row*2;col++){const n=3+row*2;a.push({x:960+(col-(n-1)/2)*(340-row*24),y:390+row*190+Math.abs(col-(n-1)/2)*40*(1-row*.15),size:270+row*64,roll:(col%2?1:-1)*.11})}return a;}
export function drawPressure(g,t,image){
 const cue=pressureCue(t);if(!cue||!image)return;
 g.save();g.globalAlpha*=cue.alpha;
 const bg=g.createRadialGradient(960,660,20,960,540,1300);bg.addColorStop(0,'#202020');bg.addColorStop(1,'#030303');g.fillStyle=bg;g.fillRect(0,0,1920,1080);
 g.save();g.translate(960,600+cue.y);g.rotate(cue.roll);g.scale(cue.scale,cue.scale);g.translate(-960,-600);
 for(const a of pressureCrowd()){g.save();g.translate(a.x,a.y+Math.sin(t*6+a.x)*5);g.rotate(a.roll);g.shadowColor='#000b';g.shadowBlur=13;g.shadowOffsetY=9;g.drawImage(image,-a.size/2,-a.size/2,a.size,a.size*88/95);g.restore()}g.restore();
 g.fillStyle='#ca1733';g.fillRect(850,60,990,110);g.fillStyle='#fff1c6';g.font='900 50px "Studio CJK",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('!  MODEL OVER DOWNLOADED',1345,117,930);g.restore();
}
export function halfFaceExitCue(t){const q=smooth((t-1.36)/.38);return {roll:-5.8*q*q,scale:1+.28*q,alpha:1-smooth((t-1.60)/.15)};}

export function vortexArrivalCue(t){const q=smooth((t-36.93)/.20333);return {roll:-2.2*(1-q),scale:1+.60*(1-q),alpha:smooth((t-36.93)/.09)};}
