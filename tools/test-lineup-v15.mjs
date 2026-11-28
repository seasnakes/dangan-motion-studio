import assert from 'node:assert/strict';
import fs from 'node:fs';
import {LINEUP,installLineup,shootingWords} from '../lineup-design.js';
import {createAISchool} from '../ai-cast.js';
import {validateProject,total,createProject} from '../engine.js';
import {installFixedCharacters} from '../fixed-characters.js';
import {nameTypeLayout,nameLabels} from '../name-design.js';
const p=createAISchool();validateProject(p);assert.equal(p.cast.length,20);assert.deepEqual(p.cast.slice(0,16).map(c=>c.brand),['gpt','deepseek','kimi','grok','xiaomi','llama','qwen','minimax','doubao','claude','glm','suno','perplexity','gemini','ernie','hunyuan']);
assert.equal(p.cast[4].image,'assets/ai-xiaomi.png');assert.equal(p.cast[11].image,'assets/ai-suno.png');
const entrances=p.scenes.filter(s=>s.type==='character').flatMap(s=>s.referenceCastId==='c9'?[p.cast[8].brand,p.cast[9].brand]:[p.cast.find(c=>c.id===s.castId).brand]);assert.deepEqual(entrances,LINEUP.map(v=>v[0]));assert.equal(total(p),total(createProject()));
const legacy=JSON.parse(fs.readFileSync(new URL('../qa/pre-v15/legacy-project.json',import.meta.url)));legacy.cast[5].image='data:image/png;base64,customGrok';legacy.cast[5].x=41;legacy.cast[13].scale=1.23;const migrated=installFixedCharacters(installLineup(legacy));validateProject(migrated);assert.equal(migrated.cast[3].image,'data:image/png;base64,customGrok');assert.equal(migrated.cast[3].x,41);assert.equal(migrated.cast[5].scale,1.23);assert.deepEqual(installLineup(structuredClone(migrated)),migrated);assert.equal(migrated.cast.length,20);
assert.deepEqual(shootingWords(p.endText),['SHOOTING FOR','THE','SOTA']);assert.deepEqual(shootingWords('shooting for the SOTA'),['shooting for','the','SOTA']);assert.deepEqual(shootingWords('SHOOTING STAR!'),['SHOOTING','THE','STAR!']);
// Estimate full ink extents, including the emboss offsets and white rim, against separate caption lanes.
for(const horizontal of [true,false]){const l=nameTypeLayout('Claude',horizontal,true,'Anthropic');const nameBottom=l.y+l.size/2+19,captionTop=l.captionY-l.captionSize/2;assert.ok(captionTop-nameBottom>=10);assert.ok(l.captionY+l.captionSize/2<(horizontal?244:268)/2)}
for(const c of p.cast.slice(0,16))for(const label of nameLabels(c)){const english=/^[A-Za-z0-9 .-]+$/.test(label);const l=nameTypeLayout(label,false,english,c.company);if(l.caption&&!english){const nameBottom=(label.length-1)*l.step/2+l.size/2+19;assert.ok(l.captionY-l.captionSize/2-nameBottom>=10);assert.ok(l.captionMax<=234)}}
fs.writeFileSync(new URL('../qa/v16-lineup-validation.json',import.meta.url),JSON.stringify({cast:p.cast.slice(0,16).map(c=>({id:c.id,name:c.name,company:c.company,image:c.image})),entrances,duo:['doubao','claude'],lineupMigrationKeepsPortraitsAndTransforms:true,legacySaveRetained:true,shootingWords:shootingWords(p.endText),captionSpacingMin10:true,rendered:false},null,2));
console.log('PASS: requested 16-character order, Doubao/Claude duo, old-save migration preserving uploaded portraits and transforms, three-part SOTA phrase, separate company-caption lanes.');
