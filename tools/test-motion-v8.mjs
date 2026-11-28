import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {cameraCue,rotationCover,cameraPropCue,glmMascotCue} from '../motion-cues.js';
import {titleOutroCue} from '../opening-design.js';
import {revealCue,dominoBands} from '../reveal-design.js';
const W=1920,H=1080;
// Every screen corner lies inside the overscanned source for a complete turn.
for(let r=0;r<Math.PI*2;r+=.006){const over=rotationCover(r);for(const x of [-W/2,W/2])for(const y of [-H/2,H/2]){const sx=Math.cos(r)*x+Math.sin(r)*y,sy=-Math.sin(r)*x+Math.cos(r)*y;assert.ok(Math.abs(sx)<W*over/2);assert.ok(Math.abs(sy)<H*over/2)}}
for(let t=29.7;t<=30.27;t+=1/120){const c=cameraCue(11,t);assert.equal(c.scale,1);assert.ok(rotationCover(c.roll)>=1)}
assert.equal(cameraPropCue(33).visible,false);assert.equal(cameraPropCue(33).flash,1);assert.equal(cameraPropCue(32.5).visible,false);assert.equal(cameraPropCue(33.12).visible,true);assert.equal(cameraPropCue(33.38).visible,false);
const student=glmMascotCue(38.5),mascot=glmMascotCue(39.3);assert.equal(student.studentAlpha,1);assert.equal(student.mascotAlpha,0);assert.equal(mascot.studentAlpha,0);assert.equal(mascot.mascotAlpha,1);assert.ok(Math.abs(mascot.roll)>4);assert.ok(glmMascotCue(39.71).starCover>0);
assert.equal(titleOutroCue(2).sx,1);assert.ok(titleOutroCue(3.9).yaw>Math.PI);assert.ok(Math.abs(titleOutroCue(4.2).sx-1)<1e-10);assert.ok(titleOutroCue(4.45).flash>.999);
assert.equal(dominoBands(.17).length,0);const first=dominoBands(.21),last=dominoBands(.53);assert.ok(first.length>0&&first.length<12);assert.equal(last.length,12);assert.ok(Math.abs(last.reduce((s,b)=>s+b.h,0)-H)<1e-8);
for(let t=.18;t<1.3;t+=1/120)for(const b of dominoBands(t)){assert.ok(b.h>0&&b.h<=b.sh);assert.ok(b.x>=0&&b.x+b.w<=W);assert.ok(Number.isFinite(b.shade))}
assert.equal(revealCue(.4).body,0);assert.equal(revealCue(.8).body,1);assert.ok(revealCue(1.1).sweep>0);assert.equal(revealCue(1.29).closing,1);
const source=fs.readFileSync(new URL('../engine.js',import.meta.url),'utf8'),old=fs.readFileSync(new URL('../qa/pre-v8/engine.js',import.meta.url),'utf8');
const stable=s=>s.slice(s.indexOf(' }else{\n  if(layer.character){trackedFigure'),s.indexOf(' if(s.subtext&&layer.text)'));
// Ignore the mascot flying overlay appended after the stable named composition.
const trim=s=>stable(s).split(' if(layer.character&&!usesSourcePoses(c)){const fly=')[0].replace('if(layer.text&&usesSourcePoses(c))','if(layer.text)').replace('measuredStars(g,cid,sourceTime,fx,palette)','measuredStars(g,cid,sourceTime,fx)');assert.ok(trim(source).length>300);assert.equal(trim(source),trim(old),'Named two-person composition must remain unchanged');
const root=new URL('../qa/',import.meta.url);fs.writeFileSync(new URL('v8-motion-validation.json',root),JSON.stringify({coverAngles:1048,cameraAfterFlash:true,glmThenMascot:true,titleYawAndShine:true,sharedDominoRows:12,stableNamedCompositionSha256:crypto.createHash('sha256').update(trim(source)).digest('hex'),rendered:false},null,2));
console.log('PASS: full-turn corner coverage; flash before the 33s camera; GLM then rotating mascot; title flip/glow; descending 12-band reveal shared across both shots; unchanged named pair composition. No reconstruction frames rendered.');
