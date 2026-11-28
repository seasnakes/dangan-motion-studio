import assert from 'node:assert/strict';
import fs from 'node:fs';
import {drawSubtitle} from '../opening-design.js';
import {outlinedText} from '../text-outline.js';
import {eyeRevealCue,mascotPanZoomCue} from '../shot-design.js';
import {landmarks,drawAnchored} from '../landmark-design.js';
const calls=[],ctx=new Proxy({measureText:t=>({width:t.length*86})},{get:(o,n)=>n in o?o[n]:(...a)=>calls.push([n,...a]),set:(o,n,v)=>(calls.push(['set',n,v]),o[n]=v,true)});
drawSubtitle(ctx,'核心加速 室外微调？');const moves=calls.filter(c=>c[0]==='translate');assert.equal(moves.length,2);assert.equal((moves[1][1]-215)-(moves[0][1]+172),22,'Phrases share one measured line with a small gap');
calls.length=0;outlinedText(ctx,'TEST',0,0,14);assert.deepEqual(calls.filter(c=>c[0]==='set'&&c[1]==='lineWidth').map(c=>c[2]),[16,14]);assert.deepEqual(calls.filter(c=>c[0]==='set'&&c[1]==='strokeStyle').map(c=>c[2]),['#24242a','#fff']);
for(const [ci,absolute,start] of [[1,9+52/60,9.48],[4,17.99,17.65],[13,51.0,50.67]]){const cue=eyeRevealCue(ci,absolute-start);assert.equal(cue.body,0);assert.ok(cue.eyeWidth>0);const mark=landmarks({id:'c'+ci});calls.length=0;drawAnchored(ctx,{width:1024,height:1536},mark,{...cue,roll:0});const draw=calls.find(c=>c[0]==='drawImage'),scale=cue.eyeWidth/(1024*mark.eyeDistance);assert.equal(calls.find(c=>c[0]==='translate')[1],cue.x);assert.ok(Math.abs(draw[7]+mark.eyes[1]*1536*scale)<1e-8)}
assert.equal(eyeRevealCue(13,.4).x,520);assert.equal(eyeRevealCue(1,.4).y,540);
for(let t=26.26;t<27.34;t+=.01){const a=mascotPanZoomCue(t),b=mascotPanZoomCue(t+.005);assert.ok(b.x<a.x);assert.equal(a.scale,3.2)}
for(let t=27.41;t<28.14;t+=.01){const a=mascotPanZoomCue(t),b=mascotPanZoomCue(t+.005);assert.equal(a.x,-650);assert.ok(b.scale<a.scale)}
const engine=fs.readFileSync(new URL('../engine.js',import.meta.url),'utf8');assert.ok(engine.includes('alignedRevealActor(g,c,ci,local)'));assert.ok(engine.includes('eyeRevealCue(ci,local).x'));assert.ok(engine.includes('mascotPanZoomCue(sourceTime)'));
fs.writeFileSync(new URL('../qa/v11-validation.json',import.meta.url),JSON.stringify({singleSubtitleLineGap:22,blackRimPixels:1,whiteOutlineMain:true,eyeAnchors:[9+52/60,17.99,51.0],mascotPanBeforeZoom:true,rendered:false,visualMatchVerified:false},null,2));
console.log('PASS: compact measured subtitle, white stroke with one-pixel black rim, eye anchors at reported phases, continuous left pan followed by zoom. No pixels rendered.');
