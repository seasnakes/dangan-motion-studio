import assert from 'node:assert/strict';
import fs from 'node:fs';
import {LOGO_ASSETS,INTRO_LOGO_BRANDS} from '../logo-design.js';
import {pressureCue,pressureCrowd,halfFaceExitCue,vortexArrivalCue} from '../pressure-design.js';
import {installLineup} from '../lineup-design.js';
import {createAISchool} from '../ai-cast.js';
import {drawIntro} from '../opening-design.js';
const sources=JSON.parse(fs.readFileSync(new URL('../qa/logo-sources-v17.json',import.meta.url)));
assert.equal(LOGO_ASSETS.length,16);assert.equal(new Set(INTRO_LOGO_BRANDS).size,16);
for(const src of LOGO_ASSETS){const xml=fs.readFileSync(new URL('../'+src,import.meta.url),'utf8');assert.match(xml,/<svg/);assert.match(xml,/<(?:path|rect|polygon|circle)/)}
assert.equal(Object.values(sources.logos).filter(v=>v.source==='https://arena.ai/leaderboard/text').length,14);
assert.equal(pressureCue(17.6),null);assert.equal(pressureCue(18.25),null);assert.equal(pressureCue(27.00).alpha,0);assert.equal(pressureCue(28.20).alpha,0);assert.ok(pressureCue(27.5).alpha>.99);assert.ok(pressureCue(27.8).scale>pressureCue(27.2).scale);
const crowd=pressureCrowd();assert.ok(crowd.length>=24);assert.ok(Math.max(...crowd.map(a=>a.size))>Math.min(...crowd.map(a=>a.size))*1.6);
assert.equal(Math.abs(halfFaceExitCue(1.30).roll),0);assert.ok(Math.abs(halfFaceExitCue(1.53).roll)>.7);assert.equal(halfFaceExitCue(1.76).alpha,0);for(let t=1.36;t<1.78;t+=.005)assert.ok(halfFaceExitCue(t+.005).roll<=halfFaceExitCue(t).roll);
assert.equal(vortexArrivalCue(36.9).alpha,0);assert.ok(Math.abs(vortexArrivalCue(37.134).roll)<1e-6);assert.ok(vortexArrivalCue(37.01).alpha>.95);
const old=JSON.parse(fs.readFileSync(new URL('../qa/pre-v17/ai-school-v16-project.json',import.meta.url)));const migrated=installLineup(structuredClone(old));assert.equal(migrated.cast[8].image,'assets/doubao-reference.png');assert.equal(migrated.cast[7].image,old.cast[7].image);assert.equal(migrated.visualVersion,17);assert.deepEqual(installLineup(structuredClone(migrated)),migrated);
const edited=structuredClone(old);edited.cast[8].image='data:image/png;base64,uploaded';edited.cast[8].color='#abcdef';installLineup(edited);assert.equal(edited.cast[8].image,'data:image/png;base64,uploaded');assert.equal(edited.cast[8].color,'#abcdef');
// Verify that only the airborne particle pass draws logos; the ground plane remains plain checks.
let logoDraws=0,pinkSquares=0;const logo={};const g=new Proxy({globalAlpha:1,createLinearGradient(){return {addColorStop(){}}},drawImage(im){if(im===logo)logoDraws++},fill(){if(this.fillStyle==='#fb7fa8')pinkSquares++}},{get(o,k){return k in o?o[k]:(()=>{})},set(o,k,v){o[k]=v;return true}});drawIntro(g,.7,{background:true,effects:true},{surface:()=>({getContext:()=>g}),sky(){},logos:[logo]});assert.equal(logoDraws,3600);assert.ok(pinkSquares>0);
const p=createAISchool();assert.equal(p.cast.length,20);
console.log('PASS: 16 genuine sourced logos, logo particles over plain checked ground, pressure crowd push and fades, accelerating complete half-face exit, Doubao migration preserving uploads and MiniMax.');
