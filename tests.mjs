import assert from 'node:assert/strict';
import {createProject,total,locate,validateProject} from './engine.js';
const p=createProject();validateProject(p);
assert.equal(p.cast.length,18);assert.equal(p.cast.filter(c=>c.image).length,18);
for(let t=0;t<total(p);t+=1/60){const a=locate(p,t);assert.ok(a.local>=0&&a.local<=a.scene.duration);assert.ok(a.progress>=0&&a.progress<=1)}
let start=0;p.scenes.forEach((s,i)=>{assert.equal(locate(p,start+1e-5).index,i);start+=s.duration});
assert.equal(locate(p,total(p)).index,p.scenes.length-1);
for(const mutate of [v=>v.scenes[0].duration=-1,v=>v.scenes[0].castId='missing',v=>v.scenes[0].duration=Infinity,v=>v.cast[0].image='https://evil.example/track.png',v=>v.scenes[0].id=v.scenes[1].id,v=>v.cast[0].scale=100,v=>v.title='<x>'.repeat(100)]){const v=structuredClone(p);mutate(v);assert.throws(()=>validateProject(v))}
const long=structuredClone(p);long.scenes=Array.from({length:30},(_,i)=>({...p.scenes[0],id:String(i),duration:30}));assert.throws(()=>validateProject(long));
console.log(`PASS: timeline continuity at 60 fps, ${p.scenes.length} scenes, ${total(p).toFixed(2)} seconds; malformed projects rejected.`);

// A 358-degree wrap must interpolate through 180 degrees without shrinking.
const {sampleTransform}=await import('./engine.js');
const transform=(degrees,scale=1)=>{const r=degrees*Math.PI/180;return [[Math.cos(r)*scale,-Math.sin(r)*scale,20],[Math.sin(r)*scale,Math.cos(r)*scale,30]]};
const mid=sampleTransform([{t:0,m:transform(179,2)},{t:1,m:transform(-179,8)}],.5);
assert.ok(Math.abs(Math.hypot(mid[0][0],mid[1][0])-4)<1e-9);
assert.ok(mid[0][0]<-3.99);assert.equal(mid[0][2],20);
assert.deepEqual(sampleTransform([],0),null);
assert.equal(p.cast.every(c=>c.useOriginalPoses===true),true);
const badPose=structuredClone(p);badPose.cast[0].useOriginalPoses='yes';assert.throws(()=>validateProject(badPose));
const fs=await import('node:fs');let count=0;
for(const scene of JSON.parse(fs.readFileSync(new URL('./assets/scene-motion.json',import.meta.url))).scenes){
 for(const tr of scene.layers){assert.ok(fs.existsSync(new URL(tr.file,import.meta.url)),`Missing pose ${tr.file}`);let last=-Infinity;for(const v of tr.samples){assert.ok(v.t>last,`${scene.key}/${tr.castId} is not ordered`);last=v.t;assert.ok(v.m.flat().every(Number.isFinite));assert.ok(Math.hypot(v.m[0][0],v.m[1][0])>.001,`Collapsed ${scene.key}/${tr.castId}`);count++}}
}
console.log(`PASS: rotation wrap, logarithmic scale, replacement-pose validation; ${count} tracked transforms finite, ordered and nonzero.`);
const directed=sampleTransform([{t:0,m:transform(0),angle:0},{t:1,m:transform(-90),angle:Math.PI*1.5}],.5);
assert.ok(directed[0][0]<-.7&&directed[1][0]>.7,'Explicit full turns must not become the opposite short arc');
const legacy=structuredClone(p);legacy.scenes[29].castId=legacy.scenes[29].referenceCastId='c0';legacy.scenes[30].castId=legacy.scenes[30].referenceCastId='c4';validateProject(legacy);assert.equal(legacy.scenes[29].castId,'c14');assert.equal(legacy.scenes[30].castId,'c8');
const vector=JSON.parse(fs.readFileSync(new URL('./assets/vector-effects.json',import.meta.url)));let stars=0;
for(const row of vector.stars)for(const particle of row.particles){let last=-Infinity;for(const key of particle.samples){assert.ok(key.t>last);last=key.t;assert.equal(key.p.length,4);assert.ok(key.p.every(Number.isFinite));assert.ok(key.p[2]>0)}stars++}
console.log(`PASS: explicit long rotation arcs, legacy ensemble casting migration, ${stars} analytic-star trajectories.`);
