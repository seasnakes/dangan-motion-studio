import {PRESETS,characterMotion} from './character-motion.js?v=29';
import {LOGO_ASSETS,HF_LOGO,logoTile} from './logo-design.js?v=19';
import {drawPressure,halfFaceExitCue,vortexArrivalCue} from './pressure-design.js?v=19';
import {characterTheme} from './theme-design.js?v=19';
import {shootingWords} from './lineup-design.js?v=19';
import {endingFloorCue} from './plate-choreography.js?v=19';
import {stableGroupTrack} from './stable-track.js?v=19';
import {outlinedText} from './text-outline.js?v=19';
import {landmarks,drawAnchored} from './landmark-design.js?v=29';
import {finaleCue} from './finale-design.js?v=19';
import {drawSharedReveal,revealCue} from './reveal-design.js?v=19';
import {drawPortrait,portraitCue,oppositeCue,halfFaceCue,slitCue,mascotFlyCue,symmetricFaceCue,pairMotionCue,eyeRevealCue,mascotPanZoomCue,blueSuitCue} from './shot-design.js?v=19';
import {mascotFor} from './fixed-characters.js?v=19';
import {drawIntro,drawTitle} from './opening-design.js?v=19';
import {titleSpring,cameraCue,dollyPlacement,rotationCover,cameraPropCue,glmMascotCue} from './motion-cues.js?v=19';
import {starPath,analyticStars,analyticRings,cardPlates,cardGraphics,movingDots,ensembleBackdrop,cardRings} from './vector-design.js?v=19';
export const W=1920,H=1080,FPS=60;
export const TYPES={intro:'几何空间',title:'主标题',character:'人物登场',split:'分屏群像',vortex:'旋转拼贴',stars:'星空间奏',ensemble:'全员巡游',ending:'片尾定格'};
export const SOURCE_STARTS=[0,1.53,6.78,9.48,12.18,14.88,17.65,20.37,21.57,23.10,25.90,28.67,30.03,31.50,34.33,35.17,36.72,38.15,39.75,42.48,43.77,45.13,47.77,50.67,53.30,54.62,56.08,56.75,58.45,61.62,62.85,64.22,67.42];
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const ease=v=>1-Math.pow(1-clamp(v),3);
export function createProject(){
 const names=['日向 創','七海 千秋','索妮亞・內瓦麥','終里 赤音','西園寺 日寄子','田中 眼蛇夢','左右田 和一','小泉 真晝','花村 輝輝','狛枝 凪斗','貳大 貓丸','澪田 唯吹','邊古山 佩子','罪木 蜜柑','九頭龍 冬彥','十神 白夜','兔美','黑白熊'];
 const en=['HAJIME HINATA','CHIAKI NANAMI','SONIA NEVERMIND','AKANE OWARI','HIYOKO SAIONJI','GUNDHAM TANAKA','KAZUICHI SODA','MAHIRU KOIZUMI','TERUTERU HANAMURA','NAGITO KOMAEDA','NEKOMARU NIDAI','IBUKI MIODA','PEKO PEKOYAMA','MIKAN TSUMIKI','FUYUHIKO KUZURYU','BYAKUYA TOGAMI','MONOMI','MONOKUMA'];
 const roles=['超高校级的 ???','超高校级的 游戏玩家','超高校级的 王女','超高校级的 体操选手','超高校级的 日本舞踊家','超高校级的 饲育委员','超高校级的 机械师','超高校级的 摄影师','超高校级的 厨师','超高校级的 幸运','超高校级的 经理','超高校级的 轻音部','超高校级的 剑道家','超高校级的 保健委员','超高校级的 黑道','超高校级的 贵公子','修学旅行的老师','学园长'];
 const colors=['#ffcb3f','#ff72b2','#b8e85c','#ff876e','#e568f3','#9b7de0','#69e3b2','#f48397','#ffb38c','#8ed68b','#79c9f1','#ed79d8','#fa6294','#a694ee','#71c8eb','#9ee274','#f4a6d0','#a9c9e7'];
 const spriteNames=['Hajime_Hinata-16','Chiaki_Nanami-7','Sonia_Nevermind-8','Akane_Owari-14','Hiyoko_Saionji-20','Gundham_Tanaka-13','Kazuichi_Soda-11','Mahiru_Koizumi-2','Teruteru_Hanamura-1','Nagito_Komaeda-2','Nekomaru_Nidai-1','Ibuki_Mioda-18','Peko_Pekoyama-1','Mikan_Tsumiki-10','Fuyuhiko_Kuzuryuu-1','The_Ultimate_Imposter-1'];
 const cast=names.map((name,i)=>({id:'c'+i,name,english:en[i],role:roles[i],color:colors[i],image:i<16?'assets/sprites/'+spriteNames[i]+'.webp':'assets/'+(i===16?'usami':'monokuma')+'.webp',x:0,y:0,scale:1,flip:false,useOriginalPoses:true}));
 const cuts=[['intro',0,0],['title',1.53,0],['character',6.78,0],['character',9.48,1],['character',12.18,2],['character',14.88,3],['character',17.65,4],['character',20.37,5],['character',21.57,6],['character',23.10,7],['vortex',25.90,16],['split',28.67,13],['vortex',30.03,10],['split',31.50,4],['split',34.33,2],['vortex',35.17,1],['vortex',36.72,6],['vortex',38.15,15],['character',39.75,9],['character',42.48,10],['character',43.77,11],['character',45.13,12],['stars',47.77,16],['character',50.67,13],['character',53.30,14],['character',54.62,15],['title',56.08,0],['stars',56.75,16],['stars',58.45,16],['ensemble',61.62,14],['ensemble',62.85,8],['ensemble',64.22,0],['ending',67.42,0]];
 const specs=cuts.map(([type,start,c],i)=>[type,(cuts[i+1]?.[1]??(4255/60))-start,c]);
 return {version:1,title:'槍彈冒險島',subtitle:'心跳加速校外教學？',endText:'SHOOTING STAR!' ,accent:'#ff78b5',music:'reference/audio.m4a',musicName:'原片参考音乐',volume:.65,layers:{background:true,character:true,text:true,effects:true},cast,scenes:specs.map(([type,duration,index],i)=>({id:'s'+i,type,duration,referenceKey:i,referenceDuration:duration,referenceCastId:'c'+index,castId:'c'+index,label:TYPES[type],text:'',subtext:'',color:colors[index],background:'',transition:'none',layout:0,textScale:1}))};
}
export function total(p){return p.scenes.reduce((n,s)=>n+s.duration,0)}
export function locate(p,time){let start=0;for(let i=0;i<p.scenes.length;i++){const s=p.scenes[i];if(time<start+s.duration||i===p.scenes.length-1)return {scene:s,index:i,start,local:clamp(time-start,0,s.duration),progress:clamp((time-start)/s.duration)};start+=s.duration}}
export function validateProject(v){
 if(!v||v.version!==1||!Array.isArray(v.cast)||!Array.isArray(v.scenes)||!v.scenes.length||v.scenes.length>160||v.cast.length<1||v.cast.length>80)throw Error('项目结构不正确或镜头数量超出限制');
 const str=(x,n=80)=>typeof x==='string'&&x.length<=n;
 const color=x=>/^#[a-f\d]{6}$/i.test(x);
 const media=(x,kind)=>typeof x==='string'&&(x===''||x.startsWith(kind==='image'?'data:image/':'data:audio/')||/^assets\/(?:sprites\/)?[\w.-]+\.(webp|png|jpe?g)$/i.test(x)||kind==='audio'&&['reference/audio.m4a','reference/audio-master-v28.m4a'].includes(x));
 if(!str(v.title,32)||!str(v.subtitle,60)||!str(v.endText,60)||!str(v.musicName,160)||!color(v.accent)||!media(v.music,'audio')||!Number.isFinite(v.volume)||v.volume<0||v.volume>1)throw Error('全片设置不正确');
 const ids=new Set();for(const c of v.cast){if(c.animationPreset!==undefined&&!Object.hasOwn(PRESETS,c.animationPreset))throw Error('人物动画预设不正确');if(c.landmarks){const m=c.landmarks;if(!Array.isArray(m.eyes)||m.eyes.length!==2||!m.eyes.every(x=>Number.isFinite(x)&&x>=0&&x<=1)||!Number.isFinite(m.eyeDistance)||m.eyeDistance<.006||m.eyeDistance>1||!Number.isFinite(m.tilt)||Math.abs(m.tilt)>Math.PI)throw Error('人物双眼定位不正确');}if(c.useOriginalPoses!==undefined&&typeof c.useOriginalPoses!=='boolean')throw Error('人物姿势选项不正确');if(!str(c.id,80)||ids.has(c.id)||!str(c.name)||!str(c.english)||!str(c.role)||!color(c.color)||!media(c.image,'image')||![c.x,c.y,c.scale].every(Number.isFinite)||Math.abs(c.x)>1000||Math.abs(c.y)>1000||c.scale<.2||c.scale>3||typeof c.flip!=='boolean')throw Error('人物数据不正确');ids.add(c.id)}
 const scenes=new Set();for(const s of v.scenes){if(s.referenceKey!==undefined&&(!Number.isInteger(s.referenceKey)||s.referenceKey<0||s.referenceKey>32||!Number.isFinite(s.referenceDuration)||s.referenceDuration<=0||s.referenceDuration>30||!str(s.referenceCastId)))throw Error('原片运动参数不正确');if(!str(s.id)||scenes.has(s.id)||!TYPES[s.type]||!ids.has(s.castId)||!str(s.label)||!str(s.text,80)||!str(s.subtext,80)||!color(s.color)||!media(s.background,'image')||!['star','wipe','flash','none'].includes(s.transition)||!Number.isFinite(s.duration)||s.duration<.3||s.duration>30||![0,1,2].includes(s.layout)||!Number.isFinite(s.textScale)||s.textScale<.5||s.textScale>1.6)throw Error('镜头数据不正确');scenes.add(s.id)}
 for(const s of v.scenes){const fixes={29:['c0','c14'],30:['c4','c8'],31:['c8','c0']},pair=fixes[s.referenceKey];if(s.type==='ensemble'&&pair&&s.referenceCastId===pair[0]&&ids.has(pair[1])){if(s.castId===pair[0])s.castId=pair[1];s.referenceCastId=pair[1]}}
 if(total(v)>600)throw Error('项目最长支持 10 分钟');if(!v.layers||['background','character','text','effects'].some(k=>typeof v.layers[k]!=='boolean'))throw Error('图层设置不正确');return v;
}
const cache=new Map();
let cardTracks,sceneMotion,cardEffects,vectorEffects,tracksPromise;
export async function loadTracks(){if(!tracksPromise)tracksPromise=Promise.all(['card-tracks','scene-motion','vector-effects'].map(name=>fetch('assets/'+name+'.json',{cache:'no-store'}).then(r=>r.ok?r.json():null))).then(([a,b,c])=>{cardTracks=a;sceneMotion=b;vectorEffects=c;cardEffects={tracks:(c?.stars||[]).map(r=>({...r,samples:r.coverage||[]}))}});await tracksPromise;return cardTracks}
let fontPromise;
function loadTypeface(){if(typeof FontFace==='undefined'||!document.fonts)return Promise.resolve();if(!fontPromise)fontPromise=new FontFace('Studio CJK','url("assets/fonts/StudioCJK-Regular.otf")').load().then(font=>document.fonts.add(font));return fontPromise}
export async function preload(p){
 await Promise.all([loadTracks(),loadTypeface()]);
 // Only decode poses actually requested by the selected cast. An all-AI project
 // needs its 18 sprites, not all original game's per-scene poses as well.
 const original=new Set();for(const c of p.cast)if(usesSourcePoses(c))original.add(c.id);
 for(const s of p.scenes){const c=p.cast.find(c=>c.id===s.castId);if(c&&usesSourcePoses(c)&&s.referenceCastId)original.add(s.referenceCastId)}
 const srcs=[...new Set([...(p.cast.some(c=>c.useOriginalPoses===false)?[...LOGO_ASSETS,HF_LOGO]:[]),'assets/beach.jpg','assets/sky-painted.png','assets/palms-painted.png','assets/camera-prop.png','assets/perplexity-side.png','assets/face-front-atlas.png',...(p.cast.some(c=>c.image==='assets/ai-copilot.png')?['assets/copilot-face-detail.png']:[]),...(cardTracks?.tracks||[]).filter(t=>original.has(t.castId)).map(t=>t.file),...((sceneMotion?.scenes||[]).flatMap(s=>[...s.layers,...(s.dollyModels||[])].filter(l=>original.has(l.castId)).map(l=>l.file))),...p.cast.map(c=>c.image),...p.scenes.map(s=>s.background)].filter(Boolean))];
 const needed=new Set(srcs);for(const key of cache.keys())if(!needed.has(key))cache.delete(key);
 let next=0;await Promise.all(Array.from({length:Math.min(3,srcs.length)},async()=>{while(next<srcs.length){const src=srcs[next++];if(cache.has(src)){await cache.get(src).promise;continue}const entry={img:new Image()};entry.promise=new Promise((resolve,reject)=>{entry.img.onload=()=>{entry.ready=true;resolve()};entry.img.onerror=()=>{cache.delete(src);reject(Error('图片读取失败，请重新替换素材'))};entry.img.src=src});cache.set(src,entry);await entry.promise}}));
}

function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function polygon(g,pts,c){g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
function star(g,x,y,r,c,rot=0){g.save();g.translate(x,y);g.rotate(rot);polygon(g,Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2;return [Math.cos(a)*r*(i%2?.44:1),Math.sin(a)*r*(i%2?.44:1)]}),c);g.restore()}
function text(g,t,x,y,size,c='#20222c',opts={}){g.save();g.font=`${opts.weight||900} ${size}px "Studio CJK","Arial Black","Arial",sans-serif`;g.textAlign=opts.align||'left';g.textBaseline='middle';if(opts.max){const width=g.measureText(t).width;if(width>opts.max)g.scale(opts.max/width,1),x=x*width/opts.max;}g.lineJoin='round';if(opts.stroke!==false){g.shadowColor=typeof c==='string'?c:'#e23f92';g.shadowBlur=4;g.shadowOffsetX=3;g.shadowOffsetY=4;outlinedText(g,t,x,y,opts.line||Math.max(2,size*.055));g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0}g.fillStyle=c;g.fillText(t,x,y);g.restore()}
function cover(g,img,x,y,w,h){const r=Math.max(w/img.width,h/img.height);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.drawImage(img,x+(w-img.width*r)/2,y+(h-img.height*r)/2,img.width*r,img.height*r);g.restore()}
function backdrop(g,color,t,kind=0){rect(g,0,0,W,H,'#f9fff5');g.save();g.globalAlpha=.22;g.translate(900,510);g.rotate(-.17+t*.015);const d=95;for(let y=-11;y<12;y++)for(let x=-16;x<16;x++)if((x+y)%2===0)rect(g,x*d+(t*24)%d,y*d,d,d,color);g.restore();g.save();g.globalAlpha=.65;polygon(g,[[0,0],[600,0],[0,650]],color);polygon(g,[[W,H],[W-430,H],[W,350]],color);g.restore();g.save();g.translate(0,190);g.rotate(-.22);rect(g,-100,0,2200,22,'#fa74bb');rect(g,-100,42,2200,7,'#fff');g.restore();if(kind===1){g.globalAlpha=.38;for(let x=0;x<W;x+=55)for(let y=0;y<H;y+=55){g.beginPath();g.arc(x,y,13,0,Math.PI*2);g.fillStyle=color;g.fill()}g.globalAlpha=1}}
function floor(g,t,c='#f4ef3b'){const horizon=410;rect(g,0,horizon,W,H-horizon,'#fff');for(let r=0;r<11;r++){const ya=horizon+(H-horizon)*Math.pow(r/11,2),yb=horizon+(H-horizon)*Math.pow((r+1)/11,2);for(let n=-12;n<13;n++){const wa=25+(ya-horizon)*.43,wb=25+(yb-horizon)*.43,shift=(t*.7)%2;if((n+r)%2===0)polygon(g,[[960+(n-shift)*wa,ya],[960+(n+1-shift)*wa,ya],[960+(n+1-shift)*wb,yb],[960+(n-shift)*wb,yb]],c)}}}
function particles(g,t,color,amount=28){const palette=[color,'#f9e926','#58dce8','#fd8bc4','#b2f366'];for(let i=0;i<amount;i++){const x=((i*197.13+t*(20+i%5*9))%(W+140))-70;const y=((i*139.7+t*(30+i%3*15))%(H+140))-70;const r=10+(i%6)*7;g.save();g.translate(x,y);g.rotate(t*.5+i);if(i%3===0)star(g,0,0,r,palette[i%5]);else if(i%3===1)rect(g,-r/2,-r/2,r,r,palette[i%5]);else{g.strokeStyle=palette[i%5];g.lineWidth=9;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke()}g.restore()}}
let animationTime=0;
function applyCharacterMotion(g,c,t,span){const m=characterMotion(c,t);g.translate(m.x*span,m.y*span);g.rotate(m.roll);g.scale(m.scale,m.scale)}
function figure(g,c,x,y,h,t=0,ghost=false){g.save();g.translate(x+c.x*h/1000,y+c.y*h/1000);applyCharacterMotion(g,c,animationTime,h);g.scale((c.flip?-1:1)*c.scale,c.scale);if(ghost)g.globalAlpha=.15;const entry=cache.get(c.image);if(entry?.ready){const img=entry.img,w=h*img.width/img.height;g.drawImage(img,-w/2,-h,w,h)}else{const w=h*.32;g.fillStyle=c.color;g.strokeStyle='#292c40';g.lineWidth=4;g.beginPath();g.ellipse(0,-h*.8,w*.31,h*.12,0,0,Math.PI*2);g.fill();polygon(g,[[-w*.22,-h*.91],[-w*.36,-h*.85],[-w*.32,-h*.98],[-w*.1,-h*.93],[w*.05,-h],[w*.13,-h*.93],[w*.35,-h*.97],[w*.32,-h*.84]],'#262c43');polygon(g,[[-w*.22,-h*.66],[-w*.55,-h*.56],[-w*.85,-h*.22],[-w*.6,-h*.18],[-w*.29,-h*.44],[-w*.33,-h*.06],[w*.36,-h*.06],[w*.28,-h*.44],[w*.62,-h*.18],[w*.78,-h*.26],[w*.49,-h*.57],[w*.2,-h*.66]],'#2f354f');polygon(g,[[-w*.33,-h*.08],[-w*.29,0],[-w*.08,0],[0,-h*.07],[w*.12,0],[w*.38,0],[w*.36,-h*.08]],'#191e32');text(g,'YOUR',0,-h*.46,h*.06,'#fff',{align:'center'});text(g,'CHARACTER',0,-h*.39,h*.039,'#fff',{align:'center'});text(g,c.name,0,-h*.28,h*.038,c.color,{align:'center',max:w*.75})}g.restore()}
function nameplate(g,c,p,s){const en=ease(p*5);g.save();if(s.layout===1){g.translate(285-(1-en)*700,570);g.rotate(-.1)}else{g.translate(110-(1-en)*1200,770);g.rotate(-.11)}const w=s.layout===1?1350:1650;const gr=g.createLinearGradient(0,0,w,130);gr.addColorStop(0,c.color);gr.addColorStop(.5,'#fff7df');gr.addColorStop(1,c.color);rect(g,0,0,w,158,gr);rect(g,0,0,w,6,'#fff');rect(g,0,151,w,7,'#242838');text(g,s.text||c.name,65,77,98*s.textScale,c.color,{stroke:'#111',line:10,max:w-130});g.restore();g.save();g.globalAlpha=ease((p-.08)*6);text(g,s.subtext||c.role,105,175,33,'#252b36',{weight:700,max:1000});text(g,c.english,108,233,57,'#252b36',{max:1160});rect(g,108,281,90,8,c.color);g.restore()}
function renderBase(canvas,p,time,forced=null){animationTime=time;const g=canvas.getContext('2d');g.save();g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);g.clearRect(0,0,W,H);rect(g,0,0,W,H,'#f6fbf6');const a=forced||locate(p,time),s=a.scene,c=p.cast.find(c=>c.id===s.castId)||p.cast[0],t=a.local,pr=a.progress,layer={...p.layers};
 const custom=cache.get(s.background);if(layer.background&&custom?.ready){cover(g,custom.img,0,0,W,H);layer.background=false;}
 if(drawSpecific(g,p,s,c,a)){ }
 else if(s.type==='intro'){if(layer.background){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#52c9ff');gr.addColorStop(.55,'#d9fff3');gr.addColorStop(1,'#fff');rect(g,0,0,W,H,gr);floor(g,t,'#ff8ea6')}if(layer.effects)particles(g,t*2,p.accent,95);if(layer.text){text(g,s.text||'WELCOME TO',960,375,52,'#23344c',{align:'center'});text(g,s.subtext||p.title,960,535,165,'#fff',{stroke:'#2b4d83',line:9,align:'center',max:1600})}}
 else if(s.type==='title'||s.type==='ending'){if(layer.background){if(s.type==='title'){const gr=g.createRadialGradient(960,440,100,960,540,1300);gr.addColorStop(0,'#21b4f5');gr.addColorStop(1,'#13297a');rect(g,0,0,W,H,gr)}else rect(g,0,0,W,H,'#fffef5')}if(layer.effects){particles(g,t,p.accent,32);star(g,990,460,340,'#f5ee49',t*.08)}if(layer.character&&s.type==='ending')p.cast.slice(0,16).forEach((ch,i)=>figure(g,ch,120+i*113,1055,300,t));if(layer.text){g.save();g.translate(960,430);g.rotate(-.08);const scale=.85+.15*ease(t*2);g.scale(scale,scale);text(g,s.text||p.title,0,-20,172,p.accent,{align:'center',stroke:'#111',line:22,max:1550});text(g,s.subtext||p.subtitle,0,160,64,'#55d9eb',{align:'center',stroke:'#111',line:10,max:1500});g.restore();text(g,p.endText,960,s.type==='ending'?742:887,31,s.type==='ending'?'#383f4e':'#fff',{align:'center',max:1550})}}
 else if(s.type==='character'){drawSourceCard(g,p,s,c,time,a.local);}
 else if(s.type==='split'||s.type==='vortex'){if(layer.background)backdrop(g,s.color,t,1);const idx=p.cast.indexOf(c);for(let i=0;i<3;i++){const ch=p.cast[(idx+i)%p.cast.length];g.save();g.beginPath();g.rect(i*640,0,640,H);g.clip();if(layer.background){rect(g,i*640,0,640,H,ch.color+'85');rect(g,i*640+3,0,8,H,'#fff')}if(layer.character){g.translate(i*640+320,560);g.rotate(s.type==='vortex'?Math.sin(t*.9+i)*.18:0);figure(g,ch,Math.sin(t+i)*32,720,1320,t)}if(layer.text)text(g,ch.name,i*640+320,918,54,'#fff',{align:'center',stroke:'#32364b',line:5,max:590});g.restore()}if(layer.effects)particles(g,t,p.accent,20);if(layer.text&&s.text)text(g,s.text,960,115,64,'#fff',{align:'center',stroke:'#33394f',max:1600})}
 else if(s.type==='stars'){if(layer.background){rect(g,0,0,W,H,'#071431');for(let i=0;i<240;i++){const x=(i*233.79)%W,y=(i*177.41)%H;g.globalAlpha=.25+.7*(.5+.5*Math.sin(t*2+i));star(g,x,y,i%13===0?7:2,'#e3f7ff')}g.globalAlpha=1;const x=W-pr*W*1.2,y=100+pr*800;g.strokeStyle='#8cbdff';g.lineWidth=5;g.shadowBlur=22;g.shadowColor='#77aaff';g.beginPath();g.moveTo(x,y);g.lineTo(x+300,y-180);g.stroke();g.shadowBlur=0}if(layer.character){g.save();g.translate(960,565);g.rotate(t*.28);figure(g,c,0,260,520,t);g.restore()}if(layer.text)text(g,s.text||p.endText,960,930,52,'#e4eafd',{align:'center',max:1600})}
 else if(s.type==='ensemble'){if(layer.background){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#7ae6f5');gr.addColorStop(.5,'#e5ffea');rect(g,0,0,W,H,gr);floor(g,t,'#e8ee38')}if(layer.character){const idx=p.cast.indexOf(c),list=p.cast.slice(0,16);for(let i=0;i<list.length;i++){const depth=(i+pr*2)%16/16;const h=180+Math.pow(depth,2)*900;const x=960+Math.sin(i*2.39)*(180+depth*1000);figure(g,list[(idx+i)%list.length],x,450+depth*820,h,t)}}if(layer.effects)particles(g,t,p.accent,45);if(layer.text){text(g,s.text||p.subtitle,960,120,58,'#fff',{align:'center',stroke:'#295360',line:5,max:1670})}}
 if(layer.effects&&s.transition!=='none'){const q=clamp(1-t/.32);if(q>0){if(s.transition==='star')star(g,960,540,q*2300,'#f6f22c',t);else if(s.transition==='wipe')polygon(g,[[W*(1-q)-300,0],[W,0],[W,H],[W*(1-q)+300,H]],'#fcfff6');else{g.globalAlpha=q;rect(g,0,0,W,H,'#fff');g.globalAlpha=1}}}
 g.restore();return a;
}

// Temporal supersampling follows the actual animated geometry; no extra punch/roll
// is applied on top of measured character transforms.
function trackEnergy(tr,t){if(!tr?.samples?.length)return 0;const a=sampleTransform(tr.samples,t-1/120),b=sampleTransform(tr.samples,t+1/120),x=tr.size[0]/2,y=tr.size[1]*.18;const ax=a[0][0]*x+a[0][1]*y+a[0][2],ay=a[1][0]*x+a[1][1]*y+a[1][2],bx=b[0][0]*x+b[0][1]*y+b[0][2],by=b[1][0]*x+b[1][1]*y+b[1][2];return Math.hypot(bx-ax,by-ay)*2}
export function render(canvas,p,time){
 const a=locate(p,time),s=a.scene,key=s.referenceKey,sourceLocal=a.local/s.duration*(s.referenceDuration||s.duration);
 if(!p.layers.effects)return renderBase(canvas,p,time);
 const lag={11:.08,12:.24,13:.15,14:.10,15:.12,16:.23,17:.25,22:.23,27:.22,28:.055,29:.06,30:.15,31:.11}[key]||0;
 let state=a;
 if(lag&&sourceLocal<lag&&a.index>0){const previous=p.scenes[a.index-1];if(previous.referenceKey===key-1){const local=previous.duration+a.local;state={scene:previous,index:a.index-1,start:a.start-previous.duration,local,progress:local/previous.duration}}}
 const scene=state.scene,refDuration=scene.referenceDuration||scene.duration,refLocal=state.progress*refDuration,srcTime=(SOURCE_STARTS[scene.referenceKey]||0)+refLocal;
 let energy=0;
 if(scene.referenceKey===0&&refLocal>.86)energy=25;
 if(scene.referenceKey===1&&refLocal<3.6)energy=20;
 if(scene.type==='character'){
  const tr=cardTracks?.tracks.find(v=>v.castId===scene.referenceCastId);energy=trackEnergy(tr,srcTime);
  const ci=Number((scene.referenceCastId||scene.castId).slice(1)),main=[0,1,2,3,4,7,9,12,13].includes(ci)?1.30:.14;
  if(refLocal>main+.12&&refLocal<main+.34)energy=Math.max(energy,14*(1-(refLocal-main-.12)/.22));
 }else{for(const tr of sceneMotion?.scenes.find(v=>v.key===scene.referenceKey)?.layers||[])energy=Math.max(energy,trackEnergy(tr,srcTime));}
 if([29,30].includes(scene.referenceKey)){const begin=scene.referenceKey===29?.52:.70;if(refLocal>begin&&refLocal<begin+.28)energy=Math.max(energy,22)}
 if(scene.referenceKey===15)energy=refLocal<.32||refLocal>1.36?30:0;
 if(scene.type==='character'&&[1,4,7,9,12,13].includes(Number(scene.referenceCastId.slice(1)))&&refLocal<1.16)energy=0;
 if(scene.referenceKey===17&&srcTime>38.97)energy=Math.max(energy,30);
 if(cameraCue(scene.referenceKey,srcTime)?.blur)energy=Math.max(energy,30);
 if(scene.referenceKey===28&&refLocal>2.9)energy=Math.max(energy,18);
 const count=[0,1].includes(scene.referenceKey)?1:energy>18?5:energy>3?3:1,g=canvas.getContext('2d');g.save();g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);g.clearRect(0,0,W,H);
 if(count===1){const frame=surface('motion-composite');renderBase(frame,p,time,state);g.drawImage(frame,0,0)}else{
  const weights=count===5?[1,2,3,2,1]:[1,2,1],sum=weights.reduce((a,b)=>a+b,0),exposure=Math.min(.028,.012+energy*.00035);
  g.globalCompositeOperation='lighter';
  for(let i=0;i<count;i++){const offset=((i/(count-1))-.5)*exposure,local=Math.max(0,state.local+offset*scene.duration/refDuration),sample={...state,local,progress:local/scene.duration},frame=surface('shutter-'+i);renderBase(frame,p,time,sample);g.globalAlpha=weights[i]/sum;g.drawImage(frame,0,0)}
 }
 g.restore();return a;
}

export function sampleTransform(samples,t){
 if(!samples?.length)return null;let right=samples.findIndex(x=>x.t>=t);if(right<0)right=samples.length-1;
 const b=samples[right],a=samples[Math.max(0,right-1)];let u=a===b?0:clamp((t-a.t)/(b.t-a.t));
 if(b.spinFromPrevious&&a!==b){const phase=clamp((u-.04)/.80);u=.5-.5*Math.cos(Math.PI*phase);}
 const sa=Math.hypot(a.m[0][0],a.m[1][0]),sb=Math.hypot(b.m[0][0],b.m[1][0]);let aa=a.angle??Math.atan2(a.m[1][0],a.m[0][0]),ab=b.angle??Math.atan2(b.m[1][0],b.m[0][0]);let angleDelta=a.angle!==undefined&&b.angle!==undefined?ab-aa:((ab-aa+Math.PI*3)%(Math.PI*2))-Math.PI;
 const angle=aa+angleDelta*u,scale=Math.exp(Math.log(Math.max(sa,.00001))*(1-u)+Math.log(Math.max(sb,.00001))*u),co=Math.cos(angle)*scale,si=Math.sin(angle)*scale;
 return [[co,-si,a.m[0][2]+(b.m[0][2]-a.m[0][2])*u],[si,co,a.m[1][2]+(b.m[1][2]-a.m[1][2])*u]];
}
function usesSourcePoses(c){return c.useOriginalPoses??c.image.startsWith('assets/')}
function trackedFigure(g,c,absoluteTime,sourceTrack){
 const samples=sourceTrack?.samples,src=usesSourcePoses(c)&&sourceTrack?.file?sourceTrack.file:c.image,entry=cache.get(src);
 if(!entry?.ready||!samples?.length){figure(g,c,960,2200,2200);return}
 const m=sampleTransform(samples,absoluteTime),img=entry.img;g.save();g.scale(2,2);g.transform(m[0][0],m[1][0],m[0][1],m[1][1],m[0][2],m[1][2]);
 const [sw,sh]=sourceTrack.size;g.translate(sw/2+c.x,sh/2+c.y);applyCharacterMotion(g,c,animationTime,sh);g.scale(c.scale*(c.flip!==sourceTrack.flip?-1:1),c.scale);
 const ratio=usesSourcePoses(c)?Math.min(sw/img.width,sh/img.height):sh/img.height;g.drawImage(img,-img.width*ratio/2,-sh/2,img.width*ratio,img.height*ratio);g.restore();
}
function nearestSample(samples,t){if(!samples?.length)return null;let lo=0,hi=samples.length-1;while(lo<hi){const m=(lo+hi)>>1;if(samples[m].t<t)lo=m+1;else hi=m}return lo&&Math.abs(samples[lo-1].t-t)<Math.abs(samples[lo].t-t)?samples[lo-1]:samples[lo]}
function observedSprite(g,p,s,c,sourceTime,castId,options={}){
 const scene=sceneMotion?.scenes.find(x=>x.key===s.referenceKey),tr=scene?.layers.find(x=>x.castId===castId);if(!tr?.samples?.length)return false;
 const stable=s.referenceKey===30&&castId==='c10'&&!usesSourcePoses(p.cast.find(c=>c.id===castId)||c);
 if(!options.hold&&!stable&&(sourceTime<tr.samples[0].t-.035||sourceTime>tr.samples.at(-1).t+(options.maxGap??.12)))return false;
 const ch=castId===s.referenceCastId?c:p.cast.find(x=>x.id===castId);if(!ch)return false;g.save();g.globalAlpha*=options.alpha??1;trackedFigure(g,ch,sourceTime,stable?stableGroupTrack(tr):tr);g.restore();return true;
}
function observedGroup(g,p,s,c,t,ids,options={}){let count=0;for(const id of ids)if(observedSprite(g,p,s,c,t,'c'+id,options))count++;return count}
function vectorShape(g,points){points.forEach(([x,y],i)=>i?g.lineTo(x*2,y*2):g.moveTo(x*2,y*2));g.closePath()}
function measuredStars(g,cid,t,color,palette){return analyticStars(g,vectorEffects,cid,t,color,palette)}
function measuredRings(g,cid,t,color){analyticRings(g,vectorEffects,cid,t,color)}

function outline(g,t,x,y,size,col,align='center',max=1600){g.save();g.font=`800 ${size}px "PingFang TC","Microsoft JhengHei",sans-serif`;g.textBaseline='middle';g.textAlign=align;g.lineJoin='round';const width=g.measureText(t).width,ratio=Math.min(1,max/width);g.translate(x,y);g.scale(ratio,1);g.shadowColor=col;g.shadowBlur=4;g.shadowOffsetX=3;g.shadowOffsetY=4;outlinedText(g,t,0,0,9);g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0;g.fillStyle=col;g.fillText(t,0,0);g.restore()}
function ribbon(g,x,y,w,h,angle,color,fn){g.save();g.translate(x,y);g.rotate(angle);const grad=g.createLinearGradient(0,-h/2,0,h/2);grad.addColorStop(0,'#fffaf2');grad.addColorStop(.25,color);grad.addColorStop(1,'#f9f4d6');rect(g,-w/2,-h/2,w,h,grad);if(fn)fn();g.restore()}
function portrait(g,c,box,cue,alternate=''){
 const entry=cache.get(alternate||c.image);if(entry?.ready){const m=characterMotion(c,animationTime);drawPortrait(g,entry.img,box,{...cue,cx:(cue?.cx??.5)+m.x,cy:(cue?.cy??.13)+m.y,span:(cue?.span??.34)/m.scale,roll:(cue?.roll||0)+m.roll});return true}return false;
}
function eyePortrait(g,c,placement){
 const entry=cache.get(c.image);if(entry?.ready){const m=characterMotion(c,animationTime);drawAnchored(g,entry.img,landmarks(c),{...placement,x:placement.x+m.x*W,y:placement.y+m.y*H,eyeWidth:(placement.eyeWidth||480)*m.scale,roll:(placement.roll||0)+m.roll});}
}
function alignedRevealActor(g,c,ci,t){
 const cue=eyeRevealCue(ci,t);
 if(cue.body<1){g.save();g.globalAlpha*=1-cue.body;
  const atlas=cache.get('assets/face-front-atlas.png');
  if(ci===1&&c.image==='assets/ai-deepseek.png'&&atlas?.ready){const img=atlas.img;drawAnchored(g,img,{eyes:[.483,.525],eyeDistance:.282,tilt:0},{...cue,roll:0,region:{x:img.width/2,y:0,w:img.width/2,h:img.height}})}
  else eyePortrait(g,c,{...cue,roll:0});g.restore();
 }
 if(cue.body>0){g.save();g.globalAlpha*=cue.body;portrait(g,c,{x:0,y:0,w:W,h:H},{cx:landmarks(c).eyes[0],cy:.54,span:.68});g.restore()}
}
function preparedRevealActor(g,c,ci,t){const horizontal=ci<4,q=ease((t-.57)/.13),cue=eyeRevealCue(ci,t);if(q<1){g.save();g.globalAlpha*=1-q;eyePortrait(g,c,{x:horizontal?1220:cue.x,y:horizontal?540:300,eyeWidth:horizontal?260:180,roll:0});g.restore()}if(q>0){g.save();g.globalAlpha*=q;portrait(g,c,{x:0,y:0,w:W,h:H},{cx:landmarks(c).eyes[0],cy:.54,span:.68});g.restore()}}
function crispHalfFace(g,c,index,t){
 const atlas=cache.get('assets/face-front-atlas.png'),cue=symmetricFaceCue(t,index);
 if(atlas?.ready&&['assets/ai-kimi.png','assets/ai-deepseek.png'].includes(c.image)){const img=atlas.img,half=img.width/2,mark=index?{eyes:[.483,.525],eyeDistance:.282,tilt:0}:{eyes:[.499,.502],eyeDistance:.277,tilt:0};
 drawAnchored(g,img,mark,{...cue,region:{x:index?half:0,y:0,w:half,h:img.height}});
 }else eyePortrait(g,c,cue);
}
function drawFinale(g,p,time){
 const students=p.cast.filter(ch=>/^c\d+$/.test(ch.id)),cue=finaleCue(time,students.length);
 if(cue.white>0){g.save();g.globalAlpha*=cue.white;rect(g,0,0,W,H,'#fbfff8');g.restore()}
 if(p.layers.character)for(const a of cue.people){const ch=students[a.index];g.save();g.globalAlpha*=a.alpha;if(a.progress<1){if(p.layers.effects){for(const delta of [-1,1]){g.save();g.globalAlpha*=a.blur*.20;figure(g,ch,a.x+delta*a.blur*190,a.y,a.h*(1+delta*.04));g.restore()}}figure(g,ch,a.x,a.y,a.h)}else{const gr=g.createLinearGradient(0,760,0,H);gr.addColorStop(0,'#ed7029');gr.addColorStop(1,'#ffffff00');silhouette(g,ch,a.x,a.y,a.h,gr)}g.restore()}
 return cue;
}
function hatchedMask(ctx,color){
 ctx.globalCompositeOperation='source-in';rect(ctx,0,0,W,H,color);ctx.globalCompositeOperation='source-atop';ctx.strokeStyle='#1725329c';ctx.lineWidth=7;
 for(let x=-H;x<W+H;x+=36){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+H*.65,H);ctx.stroke()}ctx.globalCompositeOperation='source-over';
}
function cameraProp(g,sourceTime){
 const entry=cache.get('assets/camera-prop.png'),cue=cameraPropCue(sourceTime);if(!entry?.ready||!cue.visible)return;
 g.save();g.translate(1100,570);g.rotate(cue.roll);g.scale(cue.scale,cue.scale);g.drawImage(entry.img,-entry.img.width*.5,-entry.img.height*.5,entry.img.width,entry.img.height);g.restore();
}
function sharedCharacterReveal(g,p,s,c,ci,local,sourceTime,track){
 const duo=ci===9,other=p.cast.find(x=>x.id==='c8'),palette=characterTheme(c,duo?other:null),mainTime=(track?.start??SOURCE_STARTS[s.referenceKey])+1.30;
 const director=c.image==='assets/minimax-director.png';
 drawSharedReveal(g,local,{surface,duo,strip:director?{x:630,y:0,w:660,h:H}:undefined,effects:p.layers.effects,palette,accent:palette?.accent||'#e982bd',
  paintHead:(ctx,strip)=>{if(duo){const pose=pairMotionCue(local);if(other)eyePortrait(ctx,other,pose.left);eyePortrait(ctx,c,pose.right)}else if(ci===12){const entry=cache.get('assets/copilot-face-detail.png');if(entry?.ready&&c.image==='assets/ai-copilot.png')drawAnchored(ctx,entry.img,{eyes:[.419,.535],eyeDistance:.235,tilt:-.28},{x:1050,y:280,eyeWidth:330,roll:0,clip:strip});else eyePortrait(ctx,c,{x:1050,y:280,eyeWidth:330,roll:0,clip:strip})}else portrait(ctx,c,strip,director?{cx:.51,cy:.21,span:.62}:{cx:landmarks(c).eyes[0],cy:landmarks(c).eyes[1]+.07,span:.42})},
  paintBody:(ctx,left,right,cue)=>{if(duo){const pose=pairMotionCue(local);if(other)eyePortrait(ctx,other,pose.left);eyePortrait(ctx,c,pose.right)}else portrait(ctx,c,left,{cx:landmarks(c).eyes[0],cy:.72,span:.64})},
  paintClosing:ctx=>{if(duo){trackedFigure(ctx,c,mainTime,track);if(other){ctx.save();ctx.translate(490,550);ctx.rotate(Math.PI);figure(ctx,other,0,790,1460);ctx.restore()}}else if(ci===7)portrait(ctx,c,{x:0,y:0,w:W,h:H},{cx:c.image==='assets/minimax-director.png'?.65:.5,cy:.29,span:.62,roll:.03},c.brand==='perplexity'&&c.image==='assets/ai-perplexity.png'?'assets/perplexity-side.png':'');else trackedFigure(ctx,c,mainTime,track)},
  ring:(ctx,t)=>{if(p.layers.effects){ctx.save();ctx.globalAlpha*=local>.60?.28:1;cardRings(ctx,ci,t,palette?.color||(duo?'#c02283':ci===12?'#ee001c':'#e9f800'));ctx.restore()}},star:(ctx,x,y,r,a)=>{if(p.layers.effects)star(ctx,x,y,r,palette?.star||'#f5f900',a)}
 });
}
function drawSourceCard(g,p,s,c,time,local){
 local=local/s.duration*(s.referenceDuration||s.duration);
 const cid=s.referenceCastId||c.id,track=cardTracks?.tracks.find(t=>t.castId===cid),sourceTime=(track?.start??SOURCE_STARTS[s.referenceKey]??0)+local;
 const ci=Number(cid.slice(1))||0,horizontal=ci<4,hasReveal=[0,1,2,3,4,7,9,12,13].includes(ci),mainAt=hasReveal?1.30:.14,isReveal=local<mainAt;
 const palette=characterTheme(c,ci===9?p.cast.find(x=>x.id==='c8'):null);
 const layer=p.layers,fx=palette?.star||['#ffff00','#db67a5','#b9ed08','#eb9b7b'][ci]||'#ffff00',ringColor=palette?.color||(ci===0||ci===7?'#f1f300':ci===12?'#ee001c':ci===13?'#057aea':ci===3?'#ea987d':'#d169ab');
 const checker=palette?.checker||['#dca276','#d78aca','#82a8ad','#d98b72','#8bbf73','#a19ccc','#c399a9','#a3cfdb'][ci%8],custom=cache.get(s.background);
 if(layer.background){
  if(custom?.ready)cover(g,custom.img,0,0,W,H);
  else if(isReveal){rect(g,0,0,W,H,'#fafff7');if(local>.72&&local<1.16){const col=palette?.color||(ci===9?'#51ca63':ci===7?'#2d84e6':['#eeee00','#e782b8','#62b9e5','#df82c8','#6adb1a','#d982c2','#d982c2','#0099ec'][ci]||'#dd00e7');movingDots(g,local,col,{rotation:(local-.72)*.18,alpha:ease((local-.72)*10)})}}
  else{rect(g,0,0,W,H,'#fafff7');g.save();g.translate(960+Math.sin(local*.8)*24,540);g.rotate((horizontal?(ci%2?.07:-.05):.24)+Math.sin(local*.55)*.015);g.transform(1,.05,-.17,1,0,0);for(let y=-12;y<12;y++)for(let x=-18;x<18;x++)if((x+y)%2===0)rect(g,x*104,y*104,104,104,palette&&ci===9&&x%2===0?palette.checkerPartner:checker);g.restore();const grad=g.createLinearGradient(0,0,0,H);grad.addColorStop(0,'#fffffff2');grad.addColorStop(.43,'#ffffff7c');grad.addColorStop(1,'#ffffff00');rect(g,0,0,W,H,grad)}
 }
 if(layer.effects&&!isReveal)cardGraphics(g,ci,local,c.color,false,palette);
 if(layer.character&&!usesSourcePoses(c)&&!isReveal){const mask=surface('card-ghost'),ctx=mask.getContext('2d');ctx.clearRect(0,0,W,H);trackedFigure(ctx,c,sourceTime,track);hatchedMask(ctx,c.color);g.save();g.globalAlpha=.20;g.drawImage(mask,-460,-80);g.drawImage(mask,560,30);g.restore()}
 if(!usesSourcePoses(c)&&[7,9,12].includes(ci)&&isReveal){if(layer.character)sharedCharacterReveal(g,p,s,c,ci,local,sourceTime,track);if(layer.text)cardPlates(g,p,s,c,ci,local,mainAt);return}
 if(!usesSourcePoses(c)&&ci===7){
  if(layer.character)portrait(g,c,{x:0,y:0,w:W,h:H},{cx:c.image==='assets/minimax-director.png'?.65:.5,cy:.29,span:.62,roll:.03},c.brand==='perplexity'&&c.image==='assets/ai-perplexity.png'?'assets/perplexity-side.png':'');
  if(layer.effects){measuredStars(g,cid,sourceTime,fx,palette)}if(layer.text)cardPlates(g,p,s,c,ci,local,mainAt);return;
 }


 if(isReveal){
  if(layer.effects&&local>.15)cardRings(g,ci,local,ringColor);if(layer.effects&&local>.14&&local<.32){g.fillStyle=ringColor;starPath(g,960,540,55*(1-clamp((local-.14)/.18)),local*8);g.fill()}
  const showActor=local>.18&&local<1.16;
  if(showActor){g.save();if(local<.70){const width=clamp((local-.15)/.15),stripH=local<.46?350:local<.59?350-305*ease((local-.46)/.13):45+(H-45)*ease((local-.59)/.11);g.beginPath();if(horizontal)g.rect(0,540-stripH/2,W*width,stripH);else g.rect((!usesSourcePoses(c)&&[4,13].includes(ci)?eyeRevealCue(ci,local).x:960)-stripH/2,0,stripH,H*width);g.clip();if(layer.background){rect(g,0,0,W,H,'#f1fcf9');g.strokeStyle='#70aaba66';g.lineWidth=3;for(let x=-H;x<W+H;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x+H*.55,H);g.stroke()}}}
   if(layer.character){if(c.preparation&&c.landmarks&&!usesSourcePoses(c)&&local<.70)preparedRevealActor(g,c,ci,local);else if(!usesSourcePoses(c)&&[1,4,13].includes(ci)&&local<.70)alignedRevealActor(g,c,ci,local);else trackedFigure(g,c,sourceTime,track)}g.restore();}
  if(layer.effects&&usesSourcePoses(c)&&local>.65&&local<1.16){const spin=ease((local-.99)/.17),angle=horizontal?spin*1.18:Math.PI/2-spin*1.32;ribbon(g,960+spin*1550,540-spin*570,2450,190,angle,c.color);g.save();g.translate(960,540);g.rotate(horizontal?spin*.8:Math.PI/2-spin*.8);rect(g,-1500,-235,3000,15,'#e782c0');rect(g,-1500,385,3000,15,'#e782c0');g.restore()}
  if(local>=1.16&&layer.character){const el=surface('closing-stripes'),ctx=el.getContext('2d');ctx.clearRect(0,0,W,H);ctx.save();ctx.translate(960,540);ctx.rotate((local-1.16)*2.4);ctx.translate(-960,-540);trackedFigure(ctx,c,sourceTime,track);ctx.restore();if(layer.effects){ctx.save();ctx.globalCompositeOperation='source-atop';ctx.translate(960,540);ctx.rotate(-.65);ctx.fillStyle='#253240bb';for(let x=-2000;x<2000;x+=46)ctx.fillRect(x,-2000,12,4000);ctx.restore()}g.save();g.globalAlpha=1-clamp((local-1.24)/.06);g.drawImage(el,0,0);g.restore();if(layer.effects)cardRings(g,ci,local,ringColor)}
 }else{
  if(layer.character){trackedFigure(g,c,sourceTime,track);if(ci===9){const other=p.cast.find(x=>x.id==='c8');if(other){g.save();g.translate(490,550);g.rotate(Math.PI);figure(g,other,0,790,1460);g.restore()}}}
  if(layer.text&&usesSourcePoses(c))cardPlates(g,p,s,c,ci,local,mainAt);
  if(layer.effects)measuredStars(g,cid,sourceTime,fx,palette);
 }
 if(layer.character&&!usesSourcePoses(c)){const fly=mascotFlyCue(sourceTime),mascot=p.cast.find(x=>x.id==='fixed-hf-normal');if(fly&&mascot){g.save();g.globalAlpha*=fly.alpha;g.translate(fly.x,fly.y);g.rotate(fly.roll);figure(g,mascot,0,fly.h/2,fly.h);g.restore()}}
 if(layer.text&&!usesSourcePoses(c))cardPlates(g,p,s,c,ci,local,mainAt);

 if(s.subtext&&layer.text)text(g,s.subtext,960,75,35,'#333',{align:'center',max:1700});
 const v=nearestSample(cardEffects?.tracks.find(x=>x.castId===cid)?.samples,sourceTime);
 if(layer.effects&&!isReveal&&local>(s.referenceDuration||s.duration)-.25&&v?.yellowCoverage>.44){const q=clamp((v.yellowCoverage-.44)/.52);g.save();g.fillStyle=palette?.star||'#ffff00';starPath(g,W*.60,H*.52,240+q*3100,local*3.5);g.fill();g.restore()}
}

// Scene-specific compositions. They are editable reconstructions; the reference movie is never painted here.
const sceneBuffer=new Map();
let spiralTexture;
function surface(key){if(!sceneBuffer.has(key)){const el=document.createElement('canvas');el.width=W;el.height=H;sceneBuffer.set(key,el)}return sceneBuffer.get(key)}
function silhouette(g,c,x,y,h,color,alpha=1){const el=surface('silhouette'),ctx=el.getContext('2d');ctx.clearRect(0,0,W,H);figure(ctx,c,x,y,h);ctx.globalCompositeOperation='source-in';rect(ctx,0,0,W,H,color);ctx.globalCompositeOperation='source-over';g.save();g.globalAlpha=alpha;g.drawImage(el,0,0);g.restore()}
function sky(g,t){const painted=cache.get('assets/sky-painted.png');if(painted?.ready){const over=1.35;g.save();g.translate(960+Math.sin(t*.08)*32,540+Math.cos(t*.07)*20);g.rotate(Math.sin(t*.035)*.025);cover(g,painted.img,-W*over/2,-H*over/2,W*over,H*over);g.restore();return}const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#111d75');gr.addColorStop(1,'#1476d7');rect(g,0,0,W,H,gr)}
function paintedPalms(g,t){const entry=cache.get('assets/palms-painted.png');if(!entry?.ready)return;const h=680,w=h*entry.img.width/entry.img.height;g.save();g.translate(-55,1150);g.rotate(Math.sin(t*.4)*.008);g.drawImage(entry.img,0,-h,w,h);g.restore()}

function beach(g,t){const im=cache.get('assets/beach.jpg');if(im?.ready){g.save();g.translate(960,540);g.scale(1.08,1.08);g.rotate(-.03+Math.sin(t*.5)*.015);g.drawImage(im.img,-960,-540,1920,1080);g.restore()}else sky(g,t)}
function dollyFloor(g,t){
 const horizon=445+Math.min(t,2.6)*32,cue=endingFloorCue(t);g.save();g.translate(960,horizon);g.rotate(cue.roll);g.translate(-960,-horizon);
 rect(g,-W*2,horizon,W*5,H*4,'#f3fa16');const advance=(t*5+t*t*2)%2;
 for(let row=100;row>=0;row--){const z=row+advance+5,ya=horizon+5000/(z+1),yb=Math.min(H*3,horizon+5000/z),wa=1700/(z+1),wb=1700/z,n=Math.ceil(1500/wa)+1;
  for(let col=-n;col<=n;col++)if((row+col)%2===0)polygon(g,[[960+col*wa,ya],[960+(col+1)*wa,ya],[960+(col+1)*wb,yb],[960+col*wb,yb]],'#fff')
 }g.restore();
}

function rainbow(g,t){if(!spiralTexture){spiralTexture=document.createElement('canvas');spiralTexture.width=spiralTexture.height=1024;const ctx=spiralTexture.getContext('2d'),pixels=ctx.createImageData(1024,1024);for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){const dx=(x-512)/512,dy=(y-512)/512,r=Math.hypot(dx,dy),h=((Math.atan2(dy,dx)+Math.log(r+.018)*2.15)/(Math.PI*2)%1+1)%1;const f=h*6,i=Math.floor(f),q=f-i,a=.48,b=1-q*.52,c=.48+q*.52,rgb=[[1,c,a],[b,1,a],[a,1,c],[a,b,1],[c,a,1],[1,a,b]][i%6],o=(y*1024+x)*4;pixels.data[o]=rgb[0]*255;pixels.data[o+1]=rgb[1]*255;pixels.data[o+2]=rgb[2]*255;pixels.data[o+3]=255}ctx.putImageData(pixels,0,0)}g.save();g.translate(960,540);g.rotate(-t*.9);g.drawImage(spiralTexture,-1250,-1250,2500,2500);g.restore()}
function sun(g,r,color){g.fillStyle=color;g.beginPath();for(let i=0;i<48;i++){const a=i*Math.PI/24,rr=i%2?r*.77:r;i?g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):g.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill()}
function logo(g,title,subtitle,x,y,scale=1,phase=1){g.save();g.translate(x-960*scale,y-540*scale);g.scale(scale,scale);drawTitle(g,title,subtitle,4.8,{text:true,effects:true});g.restore()}

function fire(g,t){rect(g,0,0,W,H,'#050300');for(let i=0;i<65;i++){const x=(i*137.81)%W;const h=130+(Math.sin(i*13+t*7)*.5+.5)*600;const gr=g.createLinearGradient(x,H,x,H-h);gr.addColorStop(0,'#ffe233');gr.addColorStop(.35,'#f96a00');gr.addColorStop(1,'#ef250000');g.fillStyle=gr;g.beginPath();g.moveTo(x-90,H);g.quadraticCurveTo(x-120,H-h*.45,x+Math.sin(t*5+i)*100,H-h);g.quadraticCurveTo(x+120,H-h*.45,x+90,H);g.fill()}}
function starfield(g,t){rect(g,0,0,W,H,'#030d35');for(let i=0;i<1500;i++){const x=(i*233.731)%W,y=(i*157.47)%H;g.globalAlpha=.25+(.5+.5*Math.sin(t+i))*.7;rect(g,x,y,i%31?1.5:3,i%31?1.5:3,'#d5e4ff');if(i%139===0)star(g,x,y,7,'#d7eaff',Math.PI/4)}g.globalAlpha=1;for(let i=0;i<8;i++){const x=(i*317)%W,y=(i*137)%H,gr=g.createRadialGradient(x,y,0,x,y,280);gr.addColorStop(0,'#644dca17');gr.addColorStop(1,'#09154000');rect(g,x-280,y-280,560,560,gr)}}
function alphabetBackdrop(g,t,front){
 g.save();g.translate(960,540);g.rotate(-.13+t*.035);g.translate(-960,-540);g.globalAlpha*=front?.28:.72;
 if(front){g.strokeStyle='#147ce2';g.lineWidth=105;g.beginPath();g.moveTo(-500,880-t*50);g.quadraticCurveTo(700,280,2400,740);g.stroke();g.lineWidth=70;g.beginPath();g.moveTo(-200,250);g.lineTo(2100,110);g.stroke()}
 else{for(const [ch,x,y,size,roll] of [['A',190,130,900,-.2],['I',940,95,1100,.08],['L',1500,510,1250,.2],['M',660,1120,1300,-.12]]){g.save();g.translate(x,y);g.rotate(roll);text(g,ch,0,0,size,'#419de4',{align:'center'});g.restore()}}
 g.globalAlpha*=.75;for(let i=0;i<36;i++){g.save();g.translate((i*371+t*28)%2200-140,(i*181+t*17)%1500-200);g.rotate(i+t*.2);text(g,'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i%26],0,0,75,'#228fe0');g.restore()}g.restore();
}
function drawSpecific(g,p,s,c,a){const k=s.referenceKey;const expected={0:'intro',1:'title',10:'vortex',11:'split',12:'vortex',13:'split',14:'split',15:'vortex',16:'vortex',17:'vortex',22:'stars',26:'title',27:'stars',28:'stars',29:'ensemble',30:'ensemble',31:'ensemble',32:'ending'};if(k===undefined||s.type!==expected[k])return false;const pr=a.progress,t=pr*(s.referenceDuration||s.duration),sourceTime=(SOURCE_STARTS[k]||0)+t,L=p.layers,cast=i=>'c'+i===s.referenceCastId?c:p.cast.find(x=>x.id==='c'+i)||c;const custom=cache.get(s.background),bg=fn=>{if(L.background){if(custom?.ready)cover(g,custom.img,0,0,W,H);else fn()}};
 if(k===0){drawIntro(g,t,L,{surface,logos:p.cast.some(ch=>ch.useOriginalPoses===false)?LOGO_ASSETS.map(src=>cache.get(src)).filter(e=>e?.ready).map(e=>logoTile(e.img)):[],sky:(ctx,u)=>{if(custom?.ready)cover(ctx,custom.img,0,0,W,H);else sky(ctx,u)}});return true}
 if(k===1){drawIntro(g,1.53+t,L,{surface,logos:p.cast.some(ch=>ch.useOriginalPoses===false)?LOGO_ASSETS.map(src=>cache.get(src)).filter(e=>e?.ready).map(e=>logoTile(e.img)):[],sky:(ctx,u)=>{if(custom?.ready)cover(ctx,custom.img,0,0,W,H);else sky(ctx,u)}});drawTitle(g,s.text||p.title,s.subtext||p.subtitle,t,L);return true}
 if(k===32){bg(()=>rect(g,0,0,W,H,'#fbfff8'));const cue=drawFinale(g,p,sourceTime);if(L.text)logo(g,s.text||p.title,s.subtext||p.subtitle,960,390,.69,cue.logo);if(L.effects){for(let i=0;i<12;i++)star(g,(i*371+t*25)%W,(i*137)%H,20+(i%4)*13,'#edee76',t);g.globalAlpha=clamp((t-2.2)/1.2);rect(g,0,0,W,H,'#000');g.globalAlpha=1}return true}
 if(k===10){
  const cue=mascotPanZoomCue(sourceTime);bg(()=>rect(g,0,0,W,H,'#030005'));
  if(L.character){g.save();g.translate(960+cue.x,540);g.scale(cue.scale,cue.scale);g.translate(-960,-540);
   const primary=cast(16);for(let row=2;row>=0;row--)for(let col=-2;col<=3;col++){const x=960+col*730,y=1250+row*520,h=900+(col%2)*70;figure(g,primary,x,y,h)}g.restore();
   g.save();g.globalAlpha=.30;rect(g,0,0,W,H,'#a00028');g.restore();
  }
  if(L.effects){for(let i=0;i<30;i++){const x=(i*139+sourceTime*380)%W,y=(i*83+sourceTime*120)%H;g.strokeStyle=i%2?'#ff3500':'#ffb44d';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x+70,y-20);g.stroke()}}
  if(!usesSourcePoses(c)&&L.effects)drawPressure(g,sourceTime,cache.get(HF_LOGO)?.img);return true
 }
 if(k===11||k===13){
  const cue=cameraCue(k,sourceTime);if(k===11)rect(g,0,0,W,H,'#000');g.save();g.translate(960,540);g.rotate(cue.roll);g.scale(cue.scale,cue.scale);g.translate(-960,-540);g.globalAlpha*=cue.alpha;
  if(L.background){const over=Math.max(1,rotationCover(cue.roll)/cue.scale);g.save();g.translate(960,540);g.scale(over,over);g.translate(-960,-540);if(custom?.ready)cover(g,custom.img,0,0,W,H);else beach(g,t);g.restore()}
  if(L.character){for(const id of cue.group){if(k===13&&id===8&&sourceTime<32.3)continue;observedSprite(g,p,s,c,cue.pose,'c'+id,{hold:k===13||sourceTime>=29.70,maxGap:.14})}}
  g.restore();
  if(k===13&&L.effects)cameraProp(g,sourceTime);
  if(k===13&&L.effects&&cameraPropCue(sourceTime).flash){const flash=cameraPropCue(sourceTime).flash;g.save();g.globalAlpha*=flash;rect(g,0,0,W,H,'#fff');g.restore();lensFlare(g,1090,450,flash)}
  if(L.effects&&cue.flash){g.save();g.globalAlpha=cue.flash;rect(g,0,0,W,H,'#fff');g.restore();lensFlare(g,960,540,cue.flash)}return true
 }
 if(k===12){bg(()=>fire(g,t));if(L.character){if(c.id==='fixed-blue-suit'&&!usesSourcePoses(c))portrait(g,c,{x:0,y:0,w:W,h:H},blueSuitCue(t));else observedSprite(g,p,s,c,sourceTime,'c10',{hold:true});g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=.16;rect(g,0,0,W,H,'#cf5900');g.restore()}return true}
 if(k===14){bg(()=>{const seam=960+Math.sin(t*8)*160;rect(g,0,0,seam,H,'#ffbbee');rect(g,seam,0,W-seam,H,'#6973e5')});if(L.character)observedGroup(g,p,s,c,sourceTime,[2,1],{maxGap:.22});return true}
 if(k===15){
  const turnKeys=[[0,0],[1.36,0],[1.43,-.07],[1.50,-.19],[1.563,-.40],[1.63,-.785],[1.70,-1.57],[1.80,-2.8]],ix=Math.max(1,turnKeys.findIndex(v=>v[0]>=t)<0?turnKeys.length-1:turnKeys.findIndex(v=>v[0]>=t)),left=turnKeys[ix-1]||turnKeys.at(-2),right=turnKeys[ix]||turnKeys.at(-1),u=clamp((t-left[0])/(right[0]-left[0])),roll=left[1]+(right[1]-left[1])*u,poseTime=Math.min(sourceTime,36.53333),entry=1+1.0*(1-ease((t-.12)/.20));
  const exit=halfFaceExitCue(t);bg(()=>rainbow(g,t));g.save();g.translate(960,540);g.rotate(usesSourcePoses(c)?roll:exit.roll);g.scale(entry*(!usesSourcePoses(c)?exit.scale:1),entry*(!usesSourcePoses(c)?exit.scale:1));if(!usesSourcePoses(c))g.globalAlpha*=exit.alpha;g.translate(-960,-540);
  if(L.character){for(const [id,y] of [[2,0],[1,540]]){const ch=cast(id);if(!usesSourcePoses(ch))crispHalfFace(g,ch,y===0?0:1,t);else{g.save();g.beginPath();g.rect(0,y,W,540);g.clip();observedSprite(g,p,s,c,poseTime,'c'+id,{hold:true});g.restore()}}}

  if(L.text){rect(g,-1800,471,5500,138,'#030003');g.save();g.translate((1-ease((t-.24)/.65))*1800,0);text(g,s.text||(p.title.startsWith('Token')?'Welcome to Token Island!':'Welcome to Dangan Island!'),960,540,90,'#e44e9e',{align:'center',max:1750,stroke:'#111',line:3});g.restore()}
  g.restore();return true
 }
 if(k===16){bg(()=>rainbow(g,t*2.7));if(L.character){if(!usesSourcePoses(c)&&sourceTime<37.13333){const enter=vortexArrivalCue(sourceTime);g.save();g.globalAlpha*=enter.alpha;g.translate(960,540);g.rotate(enter.roll);g.scale(enter.scale,enter.scale);g.translate(-960,-540);observedSprite(g,p,s,c,37.13333,'c6',{hold:true});g.restore();observedGroup(g,p,s,c,sourceTime,[5,12,3],{maxGap:.22})}else observedGroup(g,p,s,c,sourceTime,[6,5,12,3],{maxGap:.22})}return true}
 if(k===17){
  const cue=glmMascotCue(sourceTime),glm=usesSourcePoses(c)?cast(15):p.cast.find(x=>x.id==='c10'),mascot=usesSourcePoses(c)?cast(16):c;
  bg(()=>{if(sourceTime<39.10){rect(g,0,0,W,H,'#a9ddec');alphabetBackdrop(g,t,false)}else rainbow(g,t)});
  if(cue.mascotAlpha>0&&L.text)ribbon(g,960,640,2450,200,-.32,'#e3f62d',()=>text(g,s.text||'Are You Ready?',0,0,120,'#d03c86',{align:'center',stroke:'#111',line:5,max:1600}));
  if(L.character&&glm&&cue.studentAlpha>0){g.save();g.globalAlpha*=cue.studentAlpha;portrait(g,glm,{x:0,y:0,w:W,h:H},{cx:.5,cy:.36,span:.65,roll:(sourceTime-38.9)*.45});g.restore()}
  if(sourceTime<39.10&&L.effects)alphabetBackdrop(g,t,true);
  if(cue.mascotAlpha>0&&L.effects){for(let i=0;i<18;i++){const a=i*2.399+sourceTime*.75,r=280+(i%5)*130;star(g,960+Math.cos(a)*r,540+Math.sin(a)*r*.65,20+(i%4)*17,'#f5f800',a)}}
  if(L.character&&cue.mascotAlpha>0){g.save();g.globalAlpha*=cue.mascotAlpha;g.translate(960,540);g.rotate(cue.roll);g.scale(cue.scale,cue.scale);figure(g,mascot,0,360,720);g.restore()}
  if(L.effects&&cue.starCover>0)star(g,960,540,2600*cue.starCover,'#f5f900',t);return true
 }

 if(k===22){c=mascotFor(p,s,c,sourceTime);bg(()=>{if(t<1.14)ocean(g,t);else if(t<1.58){beach(g,t)}else{sky(g,t);paintedPalms(g,t)}});if(L.character){if(t<1.10){g.save();g.beginPath();g.rect(0,0,W,655);g.clip();observedSprite(g,p,s,c,sourceTime,'c16',{maxGap:.22});g.restore();const el=surface('reflection'),ctx=el.getContext('2d');ctx.clearRect(0,0,W,H);observedSprite(ctx,p,s,c,sourceTime,'c16',{maxGap:.22});g.save();g.globalAlpha=.4;for(let yy=0;yy<420;yy+=7){const wave=Math.sin(yy*.08+t*9)*12;g.drawImage(el,0,650-yy,W,7,wave,655+yy*.64,W,5)}g.restore()}else if(sourceTime>49.28&&sourceTime<49.90){if(!observedSprite(g,p,s,c,sourceTime,'c16',{maxGap:.14})){const h=220*Math.exp(-(sourceTime-49.72)*7);g.save();g.translate(880,480);g.rotate(t*8);figure(g,c,0,h*.5,h);g.restore()}}}if(L.effects){if(t>1.12){for(let i=0;i<95;i++){const x=(i*233.17+t*70)%W,y=(i*113.7+t*220)%H,r=3+i%12;g.save();g.globalAlpha=.18;g.fillStyle='#dcf5ff';g.shadowColor='#e6f8ff';g.shadowBlur=5;g.fillRect(x,y,3+r*.35,16+r*4);g.shadowBlur=0;g.restore()}}if(sourceTime>49.92&&sourceTime<50.35)lensFlare(g,790,450,1-clamp((sourceTime-49.92)/.43))}return true}
 if(k===26){bg(()=>rect(g,0,0,W,H,'#000'));if(L.text){const words=shootingWords(s.text||p.endText),word=words[t<.35?0:t<.58?1:2];g.save();g.translate(960,540);g.rotate(t<.35?-.34:t<.58?.3:-.26);const scale=t<.35?1.7-t*2.5:t<.58?.28:1.1+(t-.58)*2;g.scale(scale,scale);g.font='bold 220px Georgia,serif';const textFit=Math.min(1,1780/Math.max(1,g.measureText(word).width*Math.abs(scale)));g.scale(textFit,textFit);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#e90079';g.fillText(word,14,7);g.fillStyle='#e7f900';g.fillText(word,0,0);g.restore()}return true}
 if(k===27||k===28){bg(()=>{starfield(g,t);if(k===27){const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#cf073440');gr.addColorStop(.45,'#68155310');gr.addColorStop(1,'#00000000');rect(g,0,0,W,H,gr)}});if(L.character&&(k===27||sourceTime>59.76))observedSprite(g,p,s,c,sourceTime,'c16',{maxGap:k===27?.23:.18});if(k===28&&L.effects){if(t>.13&&t<.68){const q=(t-.13)/.55,x=1550-q*1280,y=110+q*680;g.save();g.shadowBlur=27;g.shadowColor='#258bff';g.strokeStyle='#e0ffff';g.lineWidth=6;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+180,y-150,x+450,y-300);g.stroke();g.restore()}if(t>.6&&t<1.38)lensFlare(g,400,770,Math.sin(clamp((t-.6)/.78)*Math.PI))}return true}
 if(k===29||k===30){
  const pink=k===29,ids=pink?[1,13,9,14]:[10,11,8,12],begin=pink?.52:.70,finish=pink?.80:.98,q=clamp((t-begin)/(finish-begin)),actorTime=Math.max(sourceTime,(SOURCE_STARTS[k]||0)+finish);
  // Both passes use the exact same image, draw order and matrix at every sample.
  const drawPeople=(ctx)=>observedGroup(ctx,p,s,c,actorTime,ids,{hold:t<=finish+.001,maxGap:.07});
  bg(()=>ensembleBackdrop(g,t,pink,false));
  if(L.character&&q<1){const el=surface('matching-silhouette'),ctx=el.getContext('2d');ctx.clearRect(0,0,W,H);drawPeople(ctx);hatchedMask(ctx,pink?'#ffb6e5':'#a7eaff');g.save();g.globalAlpha=.65;g.drawImage(el,0,0);g.globalAlpha=.20;g.drawImage(el,-900,0);g.drawImage(el,950,0);g.restore()}
  if(q>0){g.save();if(q<1){starPath(g,W*.62,H*.52,24+Math.pow(q,2.1)*2900,-1.0+q*2.7);g.clip()}bg(()=>ensembleBackdrop(g,t,pink,true));if(L.character)drawPeople(g);g.restore()}
  if(L.effects&&t<.18)lensFlare(g,950,520,1-t/.18);
  return true
 }
 if(k===31){bg(()=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#91d9e2');gr.addColorStop(1,'#fffff6');rect(g,0,0,W,H,gr);dollyFloor(g,t)});if(L.character){const row=sceneMotion?.scenes.find(x=>x.key===31),u=(Math.exp(.75*(sourceTime-64.22))-1)/.75,layers=[];for(const model of row?.dollyModels||[]){const departure={c4:65.12,c2:65.99,c15:66.42};if(model.castId!=='c0'&&sourceTime>(departure[model.castId]??66.68))continue;const placement=dollyPlacement(model,sourceTime);if(!placement)continue;const {h,x,y}=placement,sc=h/model.size[1];if(x<-h||x>960+h||h>6000)continue;const co=Math.cos(model.angle)*sc,si=Math.sin(model.angle)*sc,m=[[co,-si,x-co*model.size[0]/2+si*model.size[1]/2],[si,co,y-si*model.size[0]/2-co*model.size[1]/2]];layers.push({h,tr:{...model,samples:[{t:sourceTime,m}]}})}layers.sort((a,b)=>a.h-b.h);for(const {tr} of layers){const ch=tr.castId===s.referenceCastId?c:p.cast.find(x=>x.id===tr.castId);if(ch){g.save();if(tr.castId!=='c0')g.globalAlpha=1-ease((sourceTime-66.38)/.3);trackedFigure(g,ch,sourceTime,tr);g.restore()}}}if(L.effects){for(let i=0;i<95;i++){const z=(i*.087+t*.13)%1,x=960+Math.sin(i*397.17)*(300+z*1900),y=440+Math.cos(i*151.33)*(120+z*850);g.fillStyle=['#e19adc','#b8f694','#f8fa7a','#9fabee'][i%4];g.beginPath();g.arc(x,y,5+z*z*40,0,Math.PI*2);g.fill()}if(t<.2){g.globalAlpha=1-ease(t/.2);rect(g,0,0,W,H,'#fff');g.globalAlpha=1}}if(sourceTime>=66.89){const cue=drawFinale(g,p,sourceTime);if(L.text&&cue.logo>0)logo(g,p.title,p.subtitle,960,390,.69,cue.logo)}return true}

 return false;
}

function lensFlare(g,x,y,a){g.save();g.globalAlpha=clamp(a);const gr=g.createRadialGradient(x,y,0,x,y,300);gr.addColorStop(0,'#ffffff');gr.addColorStop(.035,'#dfffff');gr.addColorStop(.12,'#75daffaa');gr.addColorStop(.5,'#4d70e73b');gr.addColorStop(1,'#2772ff00');rect(g,x-300,y-300,600,600,gr);g.globalAlpha*=.8;const line=g.createLinearGradient(x-650,y,x+650,y);line.addColorStop(0,'#71dcff00');line.addColorStop(.5,'#baffff');line.addColorStop(1,'#71dcff00');rect(g,x-650,y-2,1300,4,line);g.restore()}
function ocean(g,t){const grad=g.createLinearGradient(0,0,0,H);grad.addColorStop(0,'#2d69b9');grad.addColorStop(.65,'#204c8e');grad.addColorStop(1,'#0a2154');rect(g,0,0,W,H,grad);for(let i=0;i<600;i++){const y=(i*139.91)%H,x=(i*397.3+t*(30+i%11*3))%(W+300)-150,w=10+(i%17)*8;g.globalAlpha=.08+(i%7)*.035;g.fillStyle=i%4?'#90dff9':'#f0ffff';g.fillRect(x,y,w,2+(y/H)*8)}g.globalAlpha=1}
function palmSilhouette(g){g.strokeStyle='#407327';g.lineWidth=30;g.beginPath();g.moveTo(0,400);g.quadraticCurveTo(100,160,50,0);g.stroke();for(let i=0;i<7;i++){g.save();g.translate(50,0);g.rotate(i*.8);g.fillStyle=i%2?'#4cbf37':'#195627';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(110,-100,350,110);g.quadraticCurveTo(150,-10,0,0);g.fill();g.restore()}}
