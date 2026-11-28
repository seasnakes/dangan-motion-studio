import assert from 'node:assert/strict';
import fs from 'node:fs';
import {markFromEyes,characterMotion,PRESETS} from '../character-motion.js';
import {validateProject,createProject} from '../engine.js';
const mark=markFromEyes([.4,.20],[.6,.25],500,1000);
assert.deepEqual(mark.eyes,[.5,.225]);
assert.ok(Math.abs(mark.eyeDistance-Math.hypot(.2,.1))<1e-10);
assert.ok(Math.abs(mark.tilt-Math.atan2(.1,.2))<1e-10);
assert.deepEqual(markFromEyes([.6,.25],[.4,.20],500,1000),mark);
for(const preset of Object.keys(PRESETS))for(let t=0;t<71;t+=.13){const m=characterMotion({animationPreset:preset},t);assert.ok(Object.values(m).every(Number.isFinite));assert.ok(m.scale>.97&&m.scale<1.03);assert.ok(Math.abs(m.roll)<.04)}
const project=createProject();project.cast[0].landmarks=mark;project.cast[0].animationPreset='sway';validateProject(project);
const bad=structuredClone(project);bad.cast[0].landmarks.eyeDistance=0;assert.throws(()=>validateProject(bad),/双眼/);
bad.cast[0].landmarks=mark;bad.cast[0].animationPreset='unknown';assert.throws(()=>validateProject(bad),/预设/);
const img=fs.readFileSync(new URL('../qa/character-v29-response.json',import.meta.url),'utf8');const response=JSON.parse(img);assert.ok(response.image.startsWith('data:image/png;base64,'));assert.ok(response.face.confidence>.8);assert.ok(response.faces.length===1);assert.ok(response.palette.length>=3);
console.log('PASS: eye coordinates account for image aspect ratio, all motion presets remain bounded, invalid project marks/presets rejected, real model result contains a cutout and high-confidence eyes.');
