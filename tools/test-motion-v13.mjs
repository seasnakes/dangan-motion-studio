import assert from 'node:assert/strict';
import fs from 'node:fs';
import {plateCue,plateGradient,NAME_ENTRY_TIMES,endingFloorCue} from '../plate-choreography.js';
import {namePlateSize} from '../name-design.js';
import {cardPlates} from '../vector-design.js';
import {createAISchool} from '../ai-cast.js';
// A final strip extends beyond every projected viewport corner along its axis.
for(const horizontal of [true,false]){const box=namePlateSize('TITLE',horizontal,true),extent=horizontal?box.w:box.h;assert.ok(extent>=5500);for(const angle of [-.6,-.3,.3,.6])for(const cx of [260,1660])for(const cy of [300,780])for(const [x,y] of [[0,0],[1920,0],[0,1080],[1920,1080]]){const dx=x-cx,dy=y-cy,axis=horizontal?Math.cos(angle)*dx+Math.sin(angle)*dy:-Math.sin(angle)*dx+Math.cos(angle)*dy;assert.ok(Math.abs(axis)<extent/2)}}
const stops=[],gradient=plateGradient({createLinearGradient:()=>({addColorStop:(...v)=>stops.push(v)})},true,5500,244,'#f19c49','#fbdfbd');assert.deepEqual(stops.map(v=>v[0]),[0,1]);
assert.ok(plateCue(1,0,.85,1.3).preview.alpha>.9);assert.equal(plateCue(1,0,1.17,1.3).preview.alpha,0);assert.equal(plateCue(1,0,1.17,1.3).named.visible,false);assert.equal(plateCue(1,0,1.36,1.3).named.visible,true);
for(const ci of [5,9,10,15])assert.equal(NAME_ENTRY_TIMES[ci][0],NAME_ENTRY_TIMES[ci][1]);for(const ci of [4,6,7,11,12,13,14])assert.notEqual(NAME_ENTRY_TIMES[ci][0],NAME_ENTRY_TIMES[ci][1]);
assert.equal(plateCue(6,0,.36,.14).named.visible,true);assert.equal(plateCue(6,1,.36,.14).named.visible,false);
// The first pass contains only a band; the later pass carries embossed names.
let fills=0,bands=0;const g=new Proxy({globalAlpha:1,measureText:s=>({width:s.length*120}),createLinearGradient:()=>({addColorStop(){}})},{get:(o,n)=>n in o?o[n]:n==='fillText'?()=>fills++:n==='fillRect'?()=>bands++:()=>{},set:(o,n,v)=>(o[n]=v,true)}),p=createAISchool(),c=p.cast[1],s=p.scenes[3];
cardPlates(g,p,s,c,1,.85,1.3);assert.equal(fills,0);assert.equal(bands,1);fills=0;bands=0;cardPlates(g,p,s,c,1,1.8,1.3);assert.ok(fills>0);assert.equal(bands,1);
assert.equal(endingFloorCue(0).roll,.12);assert.equal(endingFloorCue(1.95).roll,0);let prev=.121;for(let t=0;t<2.4;t+=1/120){const v=endingFloorCue(t);assert.ok(v.roll<=prev&&v.roll>=0);prev=v.roll}
fs.writeFileSync(new URL('../qa/v13-validation.json',import.meta.url),JSON.stringify({stripsExtendBeyondViewport:true,gradientStops:[0,1],blankPreviewThenExitThenText:true,perCharacterStagger:true,floorInitiallyTilted:true,floorSettlesAtLocal1_95:true,rendered:false,visualMatchVerified:false},null,2));
console.log('PASS: edge-to-edge strips, one-way gradient, empty preview/exit/named return, character-specific simultaneous/staggered labels, tilted ending floor settling to level. No pixels rendered.');
