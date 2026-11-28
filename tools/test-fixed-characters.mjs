import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createAISchool,AI_CAST} from '../ai-cast.js?v=7';
import {FIXED_CAST,FIXED_SHOTS,installFixedCharacters,mascotFor} from '../fixed-characters.js?v=7';
import {validateProject} from '../engine.js?v=7';
const p=createAISchool();validateProject(p);
assert.equal(p.cast.length,20);assert.equal(AI_CAST.length,16);
for(const spec of FIXED_CAST){assert.ok(fs.existsSync(new URL('../'+spec.image,import.meta.url)));assert.equal(p.cast.find(c=>c.id===spec.id).useOriginalPoses,false)}
for(const [key,id] of Object.entries(FIXED_SHOTS))assert.equal(p.scenes.find(s=>s.referenceKey===Number(key)).castId,id);
const students=p.cast.slice(0,16);installFixedCharacters(p);assert.equal(p.cast.length,20);assert.deepEqual(p.cast.slice(0,16),students);
const scene=p.scenes[22],normal=p.cast.find(c=>c.id===scene.castId);
assert.equal(mascotFor(p,scene,normal,48).id,'fixed-hf-normal');assert.equal(mascotFor(p,scene,normal,49.4).id,'fixed-hf-defeated');assert.equal(scene.castId,'fixed-hf-normal');
const changed=structuredClone(p);changed.cast.find(c=>c.id==='c8').image='';changed.cast.find(c=>c.id==='c10').image='';
for(const key of [10,12,17,22,27,28])assert.ok(changed.cast.find(c=>c.id===changed.scenes[key].castId).image);
// Motion reference slots are retained while rendered actors are independently assigned.
assert.equal(p.scenes[12].referenceCastId,'c10');for(const key of [10,22,27,28])assert.equal(p.scenes[key].referenceCastId,'c16');
fs.writeFileSync(new URL('../qa/fixed-character-validation.json',import.meta.url),JSON.stringify({shots:FIXED_SHOTS,forms:FIXED_CAST.map(c=>({id:c.id,image:c.image})),independent:true,rendered:false},null,2));
console.log('PASS: 11/23/28/29 mascot forms and independent shot 13 guest; student changes cannot affect fixed sprites; pose references preserved; no rendering.');
