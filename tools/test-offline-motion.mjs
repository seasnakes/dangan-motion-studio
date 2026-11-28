// Local engine verification; no browser or HTTP endpoint is accessed.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
GlobalFonts.loadSystemFonts();GlobalFonts.registerFromPath(path.join(root,'assets/fonts/StudioCJK-Regular.otf'),'Studio CJK');
class LocalImage extends Image {set src(value){super.src=value.startsWith('data:')?value:fs.readFileSync(path.join(root,value))}}
globalThis.Image=LocalImage;
globalThis.document={createElement(tag){if(tag!=='canvas')throw Error('Only canvas is available offline');return createCanvas(1920,1080)}};
globalThis.fetch=async src=>{if(!src.startsWith('assets/'))throw Error('Offline fixture only');return {ok:true,json:async()=>JSON.parse(fs.readFileSync(path.join(root,src),'utf8'))}};
const {createProject,preload,render}=await import('../engine.js');const p=createProject();await preload(p);

const assert=(await import('node:assert/strict')).default;
const {SOURCE_STARTS}=await import('../engine.js');
p.layers={character:true,background:false,text:false,effects:false};
const a=createCanvas(480,270),b=createCanvas(480,270);
for(const key of [2,11,13,15,16,22,27,29,31]){
 const scene=p.scenes.find(s=>s.referenceKey===key),phase=.72;
 render(a,p,SOURCE_STARTS[key]+phase*scene.duration);
 const q=structuredClone(p);q.scenes=[{...scene,duration:scene.duration*2}];
 render(b,q,phase*q.scenes[0].duration);
 assert.deepEqual(a.getContext('2d').getImageData(0,0,480,270).data,b.getContext('2d').getImageData(0,0,480,270).data,`Retiming mismatch in scene ${key}`);
}
console.log('PASS: nine card/complex scenes preserve character pixels after reorder and double-duration retiming.');
const replacement=createCanvas(160,600),rc=replacement.getContext('2d');rc.fillStyle='#18fb37';rc.fillRect(0,0,160,600);
const q=structuredClone(p);q.cast[0].image=replacement.toDataURL('image/png');q.cast[0].useOriginalPoses=false;await preload(q);
for(const t of [8.7,34,66.8]){render(a,p,t);render(b,q,t);assert.notDeepEqual(a.getContext('2d').getImageData(0,0,480,270).data,b.getContext('2d').getImageData(0,0,480,270).data,`Replacement did not propagate at ${t}`)}
console.log('PASS: custom character image propagates to card, beach group and final dolly.');

// A rotating star is a geometric matte: it must not reveal any new pixels outside it.
const {starPath}=await import('../vector-design.js');
const before=createCanvas(480,270),during=createCanvas(480,270),after=createCanvas(480,270),matte=createCanvas(480,270);
render(before,p,62.10);render(during,p,62.22);render(after,p,62.42);
const bg=[246,251,246],pre=before.getContext('2d').getImageData(0,0,480,270).data,midPixels=during.getContext('2d').getImageData(0,0,480,270).data,post=after.getContext('2d').getImageData(0,0,480,270).data;
let darkBefore=0,coloredCount=0,missingSilhouette=0;
for(let i=0;i<pre.length;i+=4){if(pre[i]<130&&pre[i+1]<130&&pre[i+2]<130)darkBefore++;const colorDiff=Math.abs(post[i]-bg[0])+Math.abs(post[i+1]-bg[1])+Math.abs(post[i+2]-bg[2]);if(colorDiff>24){coloredCount++;const silDiff=Math.abs(pre[i]-bg[0])+Math.abs(pre[i+1]-bg[1])+Math.abs(pre[i+2]-bg[2]);if(silDiff<12)missingSilhouette++}}
assert.equal(darkBefore,0,'Colored people appeared before the star reveal');let unaligned=0;for(let y=1;y<269;y++)for(let x=1;x<479;x++){const i=(y*480+x)*4;if(Math.abs(post[i]-bg[0])+Math.abs(post[i+1]-bg[1])+Math.abs(post[i+2]-bg[2])<=24)continue;let covered=false;for(let yy=-1;yy<=1;yy++)for(let xx=-1;xx<=1;xx++){const j=((y+yy)*480+x+xx)*4;if(Math.abs(pre[j]-bg[0])+Math.abs(pre[j+1]-bg[1])+Math.abs(pre[j+2]-bg[2])>12)covered=true}if(!covered)unaligned++}assert.equal(unaligned,0,'Silhouette and revealed image differ beyond a one-pixel antialias edge');
const mg=matte.getContext('2d');mg.scale(.25,.25);const phase=(62.22-61.62-.52)/.28;starPath(mg,1920*.62,1080*.52,24+phase**2.1*2900,-1+phase*2.7);mg.fillStyle='#fff';mg.fill();
const ma=mg.getImageData(0,0,480,270).data;let leaks=0;
for(let y=1;y<269;y++)for(let x=1;x<479;x++){const i=(y*480+x)*4;let inside=false;for(let yy=-1;yy<=1;yy++)for(let xx=-1;xx<=1;xx++)if(ma[((y+yy)*480+x+xx)*4+3])inside=true;if(!inside&&(Math.abs(pre[i]-midPixels[i])+Math.abs(pre[i+1]-midPixels[i+1])+Math.abs(pre[i+2]-midPixels[i+2])>4))leaks++}
assert.equal(leaks,0,'Star matte leaks colored figures outside its boundary');
console.log(`PASS: silhouette and revealed figure share coverage within one antialias pixel (${missingSilhouette}/${coloredCount} low-alpha edge differences), no early colored figures, zero star-matte leaks.`);
