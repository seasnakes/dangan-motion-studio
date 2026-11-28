import assert from 'node:assert/strict';
import fs from 'node:fs';
import {symmetricFaceCue,pairMotionCue} from '../shot-design.js';
import {revealCue} from '../reveal-design.js';
import {drawAnchored} from '../landmark-design.js';
import {drawSubtitle} from '../opening-design.js';
import {createAISchool} from '../ai-cast.js';
for(let t=0;t<1.55;t+=1/120){const a=symmetricFaceCue(t,0),b=symmetricFaceCue(t,1);assert.ok(a.x>=960&&b.x<=960);assert.equal(a.y+b.y,1080);assert.ok(a.eyeWidth>0&&b.eyeWidth>0);assert.equal(a.roll,-Math.PI/2);assert.equal(b.roll,Math.PI/2);assert.deepEqual(a.clip,{x:0,y:0,w:1920,h:540});assert.deepEqual(b.clip,{x:0,y:540,w:1920,h:540})}
const a=symmetricFaceCue(.4,0),b=symmetricFaceCue(1,0);assert.ok(b.x>a.x);assert.ok(symmetricFaceCue(1,1).x<symmetricFaceCue(.4,1).x);
for(let t=.48;t<1.24;t+=1/120){const a=pairMotionCue(t),b=pairMotionCue(t+.005);assert.ok(b.left.y<a.left.y);assert.ok(b.right.y>a.right.y);assert.equal(a.left.clip,undefined);assert.equal(a.right.clip,undefined);assert.equal(a.left.x,820);assert.equal(a.right.x,1135)}
assert.deepEqual(revealCue(.4,true).strip,{x:0,y:0,w:1920,h:1080});
const calls=[],ctx=new Proxy({measureText:s=>({width:s.length*86})},{get:(o,n)=>n in o?o[n]:(...a)=>calls.push([n,...a]),set:(o,n,v)=>(calls.push(['set',n,v]),o[n]=v,true)});
drawAnchored(ctx,{width:1024,height:1536},{eyes:[.48,.12],eyeDistance:.08,tilt:-.2},pairMotionCue(.9).left);assert.ok(!calls.some(c=>c[0]==='clip'||c[0]==='rect'));
calls.length=0;drawSubtitle(ctx,'核心加速 室外微调？');assert.ok(calls.some(c=>c[0]==='set'&&c[1]==='fillStyle'&&c[2]==='#ff9855'));assert.ok(calls.some(c=>c[0]==='fillText'&&c[1]==='室外微调？'));assert.ok(calls.some(c=>c[0]==='set'&&c[1]==='strokeStyle'&&c[2]==='#24242a'));
assert.equal(createAISchool().subtitle,'核心加速 室外微调？');
const engine=fs.readFileSync(new URL('../engine.js',import.meta.url),'utf8'),callback=engine.slice(engine.indexOf('  paintHead:'),engine.indexOf('  paintClosing:'));
for(const text of callback.split('if(duo){').slice(1).map(s=>s.split('}else')[0]))assert.ok(!text.includes('clip:'));
fs.writeFileSync(new URL('../qa/v10-validation.json',import.meta.url),JSON.stringify({equalHalfBounds:true,frontSpritesWithQuarterTurnHalfFaceCut:true,oppositeHorizontalTravel:true,continuousPairMovement:true,noPairClip:true,orangeCoreText:true,questionMark:true,blackTextOutlines:true,rendered:false,visualMatchVerified:false},null,2));
console.log('PASS: eye-midpoint cut of symmetric half faces, opposite movement, full-width domino, continuous unclipped pair motion, orange core phrase, question mark and thin black rim. No pixels rendered.');
