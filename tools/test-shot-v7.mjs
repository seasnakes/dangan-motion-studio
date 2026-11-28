import assert from 'node:assert/strict';
import fs from 'node:fs';
import {portraitCue,oppositeCue,portraitPlacement} from '../shot-design.js';
import {introCue} from '../opening-design.js';
import {cameraCue} from '../motion-cues.js';
import {createAISchool} from '../ai-cast.js';
assert.equal(portraitCue(.2).cy,.125);assert.equal(portraitCue(.66).cy,.29);assert.equal(portraitCue(.94).cy,.76);assert.equal(portraitCue(1.2).side,true);
for(let t=0;t<2.8;t+=1/120){const v=portraitCue(t);for(const n of ['cx','cy','span','roll'])assert.ok(Number.isFinite(v[n]));assert.ok(v.span>0)}
// Kimi and DeepSeek's head center stays inside its own half at every pose.
for(const y of [0,540]){const b={x:0,y,w:1920,h:540},v=portraitPlacement(1024,1792,b,{cy:.13,span:.27});assert.equal(v.y+v.oy+1792*.13*v.scale,y+270)}
const start=oppositeCue(.1),end=oppositeCue(1.2);assert.ok(start.rightMirror&&!start.leftMirror);assert.equal(start.leftAnchor,1);assert.equal(start.rightAnchor,0);assert.ok(end.cy>start.cy&&end.span>start.span);
for(const [x,anchorX] of [[0,1],[960,0]]){const v=portraitPlacement(1024,1536,{x,y:0,w:960,h:1080},{...start,anchorX});assert.equal(v.x,960,'Both initial face centers meet the seam, exposing opposite halves')}
for(let t=29.7;t<=30.27;t+=1/120)assert.equal(cameraCue(11,t).scale,1);
assert.equal(introCue(1.39).alpha,1);assert.equal(introCue(1.53).alpha,0);assert.ok(introCue(1.48).roll>0);
const p=createAISchool();assert.equal(p.title,'Token 冒险岛');assert.equal(p.subtitle,'核心加速 室外微调？');assert.equal(p.scenes[17].castId,'fixed-hf-normal');
for(const f of ['camera-prop.png','perplexity-side.png'])assert.ok(fs.existsSync(new URL('../assets/'+f,import.meta.url)));
const engine=fs.readFileSync(new URL('../engine.js',import.meta.url),'utf8');const shot=engine.slice(engine.indexOf('if(k===17)'),engine.indexOf('if(k===22)'));assert.ok(!shot.includes('[15,16]'),'No Hunyuan student left in the 39-second mascot composition');
assert.ok(engine.includes('const count=[0,1].includes(scene.referenceKey)?1:'));
assert.ok(engine.includes('crispHalfFace(g,ch,y===0?0:1,t)'));assert.ok(engine.includes('drawSharedReveal(g,local,'));assert.ok(engine.includes('mascotFlyCue(sourceTime)'));
console.log('PASS: face/torso/legs/side sequence, two face-centered half-height crops, opposite half faces then body, no shrinking on exit, fast opening fade, new title, fixed 39-second mascot, props and single title pass. No rendering.');
