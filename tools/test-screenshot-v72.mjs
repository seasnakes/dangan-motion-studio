import assert from 'node:assert/strict';
import {halfFaceCue,slitCue,mascotFlyCue,portraitPlacement} from '../shot-design.js';
const a=halfFaceCue(0),b=halfFaceCue(1);assert.equal(a.span,.065);assert.ok(a.span<.27/3);assert.ok(Math.abs(b.roll-a.roll-Math.PI)<1e-9);
for(const [i,y] of [[0,0],[1,540]]){const p=portraitPlacement(1024,1792,{x:0,y,w:1920,h:540},halfFaceCue(i));assert.equal(p.y,y+270);assert.ok(p.scale>4)}
const face=slitCue(40+17/60-39.75),body=slitCue(40+36/60-39.75);
assert.equal(face.body,0);assert.equal(body.body,1);assert.equal(face.top.x,face.bottom.x);assert.equal(face.top.w,280);assert.equal(face.top.h+face.bottom.h,1080);
assert.ok(body.left.x+body.left.w<body.bar.x);assert.ok(body.bar.x+body.bar.w<body.right.x);assert.equal(body.bar.h,1080);
const fly=mascotFlyCue(17+56/60);assert.ok(fly&&fly.alpha>.9&&fly.h>=800);assert.equal(mascotFlyCue(17.6),null);assert.equal(mascotFlyCue(18.2),null);
for(let t=17.65;t<18.18;t+=1/120){const c=mascotFlyCue(t);for(const v of Object.values(c))assert.ok(Number.isFinite(v));assert.ok(c.alpha>=0&&c.alpha<=1)}
console.log('PASS: screenshot times 36:09 close reverse faces, 40:17 narrow face slit, 40:36 body slits and blue center bar, 17:56 visible mascot overlay. No rendering.');
