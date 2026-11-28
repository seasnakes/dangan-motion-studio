import assert from 'node:assert/strict';
import fs from 'node:fs';
import {introCue,titleCue,elasticPop,INTRO_SQUARES} from '../opening-design.js?v=7';
import {createAISchool,AI_CAST} from '../ai-cast.js?v=7';
import {createProject,validateProject,preload,total} from '../engine.js?v=7';
assert.ok(INTRO_SQUARES>=1500);
const speed=t=>(introCue(t+.001).travel-introCue(t-.001).travel)/.002;
assert.ok(speed(1.2)>speed(.4)*4,'Forward motion must accelerate');
for(let t=.87;t<1.78;t+=.01){assert.ok(introCue(t+.005).roll>=introCue(t).roll);assert.ok(introCue(t).scale>0)}
assert.equal(introCue(1.78).alpha,0);assert.equal(introCue(1.39).alpha,1);assert.ok(introCue(1.45).alpha>0&&introCue(1.45).alpha<1);assert.equal(introCue(1.53).alpha,0);
const tc=titleCue(0);assert.ok(tc.gunAt>0&&tc.firstAt>tc.gunAt&&tc.subtitleAt>tc.firstAt+2*tc.step&&tc.pullbackAt>tc.subtitleAt);
for(let i=0;i<3;i++){const c=titleCue(tc.firstAt+i*tc.step+.13);assert.ok(Math.abs(c.x-(i-1)*340)<1e-8);assert.ok(c.zoom>2)}
assert.ok(titleCue(4).zoom<1.1);assert.ok(elasticPop(.15).scale>1);assert.equal(elasticPop(-1).alpha,0);
for(let t=0;t<5.25;t+=1/60)for(const value of Object.values(titleCue(t)))assert.ok(Number.isFinite(value));
const p=createAISchool(),original=createProject();validateProject(p);assert.equal(p.cast.length,20);assert.equal(new Set(p.cast.map(c=>c.image )).size,20);assert.equal(p.cast.every(c=>c.useOriginalPoses===false),true);assert.deepEqual(p.scenes.map(({castId,color,...rest})=>rest),original.scenes.map(({castId,color,...rest})=>rest));assert.equal(total(p),total(original));
for(const c of p.cast)assert.ok(fs.existsSync(new URL('../'+c.image,import.meta.url)),c.image);
const loaded=[];let concurrent=0,peak=0;
globalThis.Image=class{set src(src){loaded.push(src);concurrent++;peak=Math.max(peak,concurrent);setTimeout(()=>{concurrent--;this.onload()},1)}};
globalThis.fetch=async src=>({ok:true,json:async()=>JSON.parse(fs.readFileSync(new URL('../'+src,import.meta.url)))});
await preload(p);assert.equal(loaded.length,43);assert.ok(loaded.every(src=>!src.includes('assets/sprites/')));assert.ok(peak<=3);
const root=new URL('../',import.meta.url);fs.writeFileSync(new URL('qa/ai-school-v17-project.json',root),JSON.stringify(p,null,2));
fs.writeFileSync(new URL('qa/ai-cast-map.json',root),JSON.stringify(AI_CAST.map(([slug,name],i)=>({slot:'c'+i,original:original.cast[i].name,name,slug,image:p.cast[i].image})),null,2));
console.log('PASS: accelerated clockwise opening and fast fade; title/sun/character/subtitle/pullback order; 16 AI replacements plus 4 independent fixed forms; original timeline preserved; only 43 image requests, max 3 concurrent. No frame rendering.');
