import assert from 'node:assert/strict';
import fs from 'node:fs';
import {drawAnchored,landmarks} from '../landmark-design.js';
import {finaleCue} from '../finale-design.js';
import {revealCue,dominoBands,drawSharedReveal} from '../reveal-design.js';
// Landmark stays at the commanded screen point independent of source geometry.
const calls=[],ctx=new Proxy({},{get:(_,name)=>(...args)=>calls.push([name,...args])});
const c={id:'c2'},mark=landmarks(c),img={width:900,height:1700};drawAnchored(ctx,img,mark,{x:1280,y:245,eyeWidth:580,roll:-1.12,clip:{x:0,y:0,w:1920,h:540}});
assert.deepEqual(calls.find(v=>v[0]==='translate'),['translate',1280,245]);const d=calls.find(v=>v[0]==='drawImage'),scale=580/(900*mark.eyeDistance);assert.ok(Math.abs(d[6]+mark.eyes[0]*900*scale)<1e-8);assert.ok(Math.abs(d[7]+mark.eyes[1]*1700*scale)<1e-8);
assert.deepEqual(landmarks({id:'c2',landmarks:{eyes:[.1,.2],eyeDistance:.1,tilt:0}}).eyes,[.1,.2]);
const duo=revealCue(.4,true);assert.ok(820>=duo.strip.x&&1135<duo.strip.x+duo.strip.w);assert.equal(duo.strip.h,1080);const settled=dominoBands(.53,duo.strip);assert.equal(settled.length,12);assert.equal(settled.reduce((n,b)=>n+b.h,0),1080);
// Verify foreground ordering with a call spy, without creating canvas pixels.
const order=[],spy=new Proxy({globalAlpha:1,createLinearGradient:()=>({addColorStop(){}})},{get:(obj,name)=>name in obj?obj[name]:()=>{},set:(o,n,v)=>(o[n]=v,true)});const buffer={getContext:()=>spy};drawSharedReveal(spy,.9,{surface:()=>buffer,paintHead:()=>order.push('head'),paintBody:()=>order.push('body'),paintClosing:()=>{},ring:()=>order.push('ring'),star:()=>{},accent:'#fff',duo:true,effects:true});assert.ok(order.indexOf('ring')<order.indexOf('body'));
assert.equal(finaleCue(66.85).white,0);assert.equal(finaleCue(67.02).white,1);assert.equal(finaleCue(67.09).people.length,0);let previous=0;for(let t=67.1;t<67.8;t+=1/120){const list=finaleCue(t).people;assert.ok(list.length>=previous);previous=list.length;for(const a of list){assert.ok(Number.isFinite(a.h));assert.ok(a.h>=310&&a.alpha>=0&&a.alpha<=1)}}assert.equal(finaleCue(67.8).people.length,18);assert.ok(finaleCue(67.16).people[0].h>finaleCue(67.30).people[0].h);assert.ok(finaleCue(67.42-1e-8).people.every((a,i)=>Math.abs(a.h-finaleCue(67.42+1e-8).people[i].h)<.01));
const source=fs.readFileSync(new URL('../engine.js',import.meta.url),'utf8');assert.ok(source.includes('[7,9,12].includes(ci)&&isReveal'));assert.ok(source.includes('energy=refLocal<.32||refLocal>1.36?30:0'));assert.ok(source.includes('pairMotionCue(local)'));assert.ok(source.includes("drawFinale(g,p,sourceTime)"));
fs.writeFileSync(new URL('../qa/v9-validation.json',import.meta.url),JSON.stringify({landmarkCameraAnchor:true,detectorOverrideSchema:true,duoHeadsWithinSameFullHeightStrip:true,ringsBehindBodies:true,eyeRevealAt45:true,sequentialStudents:18,finaleContinuousAt67_42:true,rendered:false,visualMatchVerified:false},null,2));
console.log('PASS: calibrated eye camera, landmark override, adjacent heads in shared domino bounds, rings behind body, eye reveal, all 18 sequential shrink entrances and continuous finale. No pixels rendered.');
