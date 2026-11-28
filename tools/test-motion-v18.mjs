import assert from 'node:assert/strict';
import fs from 'node:fs';
import {LOGO_ASSETS,INTRO_LOGO_BRANDS} from '../logo-design.js';
import {drawIntro} from '../opening-design.js';
assert.equal(LOGO_ASSETS.length,16);
for(const src of LOGO_ASSETS){
 const xml=fs.readFileSync(new URL('../'+src,import.meta.url),'utf8');
 assert.ok(src.endsWith('-v18.svg'));assert.ok(!/lineargradient|viewbox|currentColor|class=|<style/.test(xml),src+' must stand alone');
 for(const [,id] of xml.matchAll(/url\(#([^)]*)\)/g))assert.ok(xml.includes('id="'+id+'"'),src+' must resolve gradient '+id);
 assert.ok(/(?:fill|stroke|stop-color)="#[0-9a-fA-F]{6}"/.test(xml));
}
const svg=brand=>fs.readFileSync(new URL('../'+LOGO_ASSETS[INTRO_LOGO_BRANDS.indexOf(brand)],import.meta.url),'utf8');
assert.match(svg('minimax'),/<linearGradient/);assert.match(svg('llama'),/<linearGradient/);assert.match(svg('kimi'),/fill="#1783ff"/);assert.match(svg('grok'),/fill="#526fbb"/);assert.match(svg('perplexity'),/fill="none" stroke="#209caa"/);
let draws=0,checks=0;const logo={};const g=new Proxy({globalAlpha:1,createLinearGradient:()=>({addColorStop(){}}),drawImage(im){if(im===logo)draws++},fill(){if(this.fillStyle==='#fb7fa8')checks++}},{get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});
const run=(layers,logos)=>{draws=checks=0;drawIntro(g,.7,layers,{surface:()=>({getContext:()=>g}),sky(){},logos});return {draws,checks}};
assert.deepEqual(run({background:true,effects:false},[logo]),{draws:0,checks:2593});
assert.equal(run({background:false,effects:true},[logo]).draws,3600);
assert.equal(run({background:true,effects:true},[logo]).draws,3600);
assert.equal(run({background:true,effects:true},[]).checks,2593);
console.log('PASS: 16 standalone colored logos, MiniMax/Meta gradient references, Kimi/Grok fill rules, Perplexity line geometry, no logos on the checked floor.');
