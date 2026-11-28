import assert from 'node:assert/strict';
import {plateCue,endingFloorCue} from '../plate-choreography.js';
import {blueSuitCue} from '../shot-design.js';
import {cardPlates} from '../vector-design.js';
import {createAISchool} from '../ai-cast.js';
const p=createAISchool();
for(let ci=0;ci<4;ci++){
 const rotations=[],boxes=[];let fills=0;
 const g=new Proxy({globalAlpha:1,measureText:s=>({width:s.length*100}),createLinearGradient:()=>({addColorStop(){}})},{get:(o,n)=>n in o?o[n]:n==='rotate'?v=>rotations.push(v):n==='fillRect'?(_,__,w,h)=>boxes.push([w,h]):n==='fillText'?()=>fills++:()=>{},set:(o,n,v)=>(o[n]=v,true)});
 cardPlates(g,p,p.scenes[ci+2],p.cast[ci],ci,.85,1.3);assert.equal(rotations[0],0);assert.deepEqual(boxes[0],[5500,244]);assert.equal(fills,0);
 rotations.length=boxes.length=0;cardPlates(g,p,p.scenes[ci+2],p.cast[ci],ci,1.13,1.3);assert.ok(Math.abs(rotations[0])>.8);assert.ok(boxes[0][0]<650);assert.equal(fills,0);
 const q=plateCue(ci,0,1.16-1e-5,1.3);assert.ok(q.preview.shrink>.9999);
}
assert.equal(endingFloorCue(0).roll,.12);assert.equal(endingFloorCue(1.95).roll,0);
assert.equal(blueSuitCue(.3).span,.12);assert.equal(blueSuitCue(.3).roll,0);assert.ok(blueSuitCue(.8).span>.6);assert.equal(blueSuitCue(.8).roll,0);assert.ok(blueSuitCue(1.35).roll>0&&blueSuitCue(1.35).roll<.13);
console.log('PASS: straight blank bar then rotating square; reversed floor tilt; blue suit close-up hold / pullback / slight roll.');
