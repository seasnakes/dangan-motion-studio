import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createAISchool} from '../ai-cast.js';
import {createProject,sampleTransform} from '../engine.js';
import {installAIIdentities,nameLabels,namePlateSize,namePop,embossedName,AI_IDENTITIES} from '../name-design.js';
import {INTRO_SQUARES,introCue,elasticPop,titleOutroCue} from '../opening-design.js';
import {stableGroupTrack} from '../stable-track.js';
import {symmetricFaceCue} from '../shot-design.js';
assert.equal(INTRO_SQUARES,3600);assert.ok(introCue(1.47).roll<=1.151);assert.ok(elasticPop(.16).scale>1.35);assert.ok(titleOutroCue(4.2).yaw<Math.PI*2+.001);
const p=createAISchool();assert.equal(p.cast[6].name,'通义千问');assert.equal(p.cast[14].name,'文心一言');assert.equal(p.cast[15].name,'腾讯混元');assert.equal(p.cast[10].name,'智谱 GLM');assert.equal(p.cast[10].color,'#598876');
for(const [id,expected] of [[6,['通义','千问']],[14,['文心','一言']],[15,['腾讯','混元']],[10,['智谱','GLM']]])assert.deepEqual(nameLabels(p.cast[id]),expected);
for(const c of p.cast.filter(c=>/^c\d+$/.test(c.id))){assert.ok(c.company);assert.equal(c.nameDesign,'embossed');assert.ok(/^#[0-9a-f]{6}$/i.test(c.color))}
const custom=structuredClone(p);custom.cast[6].name='My Brand';custom.cast[6].company='My Company';custom.cast[6].color='#125abc';installAIIdentities(custom);assert.equal(custom.cast[6].name,'My Brand');assert.equal(custom.cast[6].company,'My Company');assert.equal(custom.cast[6].color,'#125abc');
assert.equal(namePlateSize('OpenAI',false,true).h,5500);assert.ok(namePlateSize('通义',false,false).w<310);assert.ok(namePlateSize('GPT',true,true).w>5000);assert.ok(namePop(.18).scale>1.2);
// An extrusion uses the same font family and character color-derived faces.
const calls=[],g=new Proxy({globalAlpha:1,measureText:()=>({width:1000}),createLinearGradient:()=>({addColorStop:(...a)=>calls.push(['stop',...a])})},{get:(o,n)=>n in o?o[n]:(...a)=>calls.push([n,...a]),set:(o,n,v)=>(calls.push(['set',n,v]),o[n]=v,true)});
embossedName(g,'通义',0,0,176,'#8b72df',232);assert.ok(calls.filter(c=>c[0]==='fillText').length>=9);assert.ok(calls.some(c=>c[0]==='set'&&c[1]==='font'&&c[2].includes('Studio CJK')));assert.ok(calls.some(c=>c[0]==='stop'&&c[2]==='#8b72df'));
const scene=JSON.parse(fs.readFileSync(new URL('../assets/scene-motion.json',import.meta.url))).scenes.find(s=>s.key===30),raw=scene.layers.find(t=>t.castId==='c10'),stable=stableGroupTrack(raw);assert.equal(stable,stableGroupTrack(raw));
let prev=null;for(let t=62.85;t<64.22;t+=1/240){const m=sampleTransform(stable.samples,t);if(prev)assert.ok(Math.hypot(m[0][2]-prev[0][2],m[1][2]-prev[1][2])<1.5);prev=m;assert.ok(m.flat().every(Number.isFinite))}
assert.deepEqual(sampleTransform(stable.samples,63),raw.samples[0].m);
// Authored brow and forehead/chin pairs finish on the same screen axes.
const top=symmetricFaceCue(1.5,0),bottom=symmetricFaceCue(1.5,1),s0=top.eyeWidth/213,s1=bottom.eyeWidth/216;
const topBrow=top.x+(450-514)*s0,bottomBrow=bottom.x-(470-538)*s1,topChin=top.x+(725-514)*s0,bottomHead=bottom.x-(220-538)*s1,topHead=top.x+(140-514)*s0,bottomChin=bottom.x-(752-538)*s1;
for(const [a,b] of [[topBrow,bottomBrow],[topChin,bottomHead],[topHead,bottomChin]])assert.ok(Math.abs(a-b)<2);
fs.writeFileSync(new URL('../qa/v12-validation.json',import.meta.url),JSON.stringify({squares:3600,maxIntroRoll:1.15,titleFlipTurns:1,strongerSpring:true,twoStripsForLongNames:true,themeMatchedColors:true,companyLabels:true,embossedTextLayers:8,customIdentityPreserved:true,stableGLM63:true,browChinAlignmentAuthored:true,rendered:false,visualMatchVerified:false},null,2));
console.log('PASS: denser squares, reduced turns, stronger springs, full names/company labels, theme-colored embossed font with margins, continuous GLM track and authored brow/head/chin alignment. No pixels rendered.');
