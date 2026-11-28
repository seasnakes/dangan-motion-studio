import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createAISchool} from '../ai-cast.js';
import {installLineup} from '../lineup-design.js';
import {characterTheme} from '../theme-design.js';
import {landmarks} from '../landmark-design.js';
import {analyticStars,cardGraphics} from '../vector-design.js';
const p=createAISchool();
assert.equal(p.cast[7].image,'assets/minimax-director.png');assert.equal(p.cast[7].color,'#d98491');assert.equal(p.visualVersion,17);
const old=JSON.parse(fs.readFileSync(new URL('../qa/pre-v16/ai-school-v15-project.json',import.meta.url)));const upgraded=installLineup(structuredClone(old));assert.equal(upgraded.cast[7].image,p.cast[7].image);assert.equal(upgraded.cast[7].color,p.cast[7].color);assert.deepEqual(installLineup(structuredClone(upgraded)),upgraded);
const custom=structuredClone(old);custom.cast[7].image='data:image/png;base64,uploaded';custom.cast[7].color='#123456';custom.cast[7].scale=1.21;installLineup(custom);assert.equal(custom.cast[7].image,'data:image/png;base64,uploaded');assert.equal(custom.cast[7].color,'#123456');assert.equal(custom.cast[7].scale,1.21);
assert.notDeepEqual(landmarks(p.cast[7]),landmarks(old.cast[7]));
const paints=[],stops=[];let g;g=new Proxy({globalAlpha:1,fill(){paints.push(this.fillStyle)},stroke(){paints.push(this.strokeStyle)},createLinearGradient(){return {addColorStop(i,c){stops.push(c)}}},drawImage(){},measureText(){return {width:100}}},{get(o,k){return k in o?o[k]:(()=>{})},set(o,k,v){o[k]=v;return true}});
for(const c of p.cast.slice(0,16)){const t=characterTheme(c);assert.equal(t.checker,c.color);assert.equal(t.star,c.color);paints.length=0;analyticStars(g,{stars:[{castId:c.id,particles:[{samples:[{t:0,p:[1,1,1,0]},{t:2,p:[1,1,1,0]}]}]}]},c.id,1,c.color,t);assert.ok(paints.includes(c.color));paints.length=0;stops.length=0;cardGraphics(g,Number(c.id.slice(1)),1,c.color,false,t);assert.ok(paints.every(v=>typeof v==='object'||[t.line,t.accent,'#ffffffaa'].includes(v)));if(Number(c.id.slice(1))<4)assert.deepEqual(stops,[t.edgeStart,t.edgeEnd])}
const duo=characterTheme(p.cast[9],p.cast[8]);assert.equal(duo.checkerPartner,p.cast[8].color);assert.equal(duo.starPartner,p.cast[8].color);assert.equal(characterTheme({useOriginalPoses:true,color:'#123456'}),null);
fs.writeFileSync(new URL('../qa/ai-school-v17-project.json',import.meta.url),JSON.stringify(p,null,2));
console.log('PASS: director default migration, custom portrait/color/scale preservation, new face anchor, theme-colored stars/graphics for all 16 roles, dual-role palette, original-mode opt-out.');
