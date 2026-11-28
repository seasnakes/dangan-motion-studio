import assert from 'node:assert/strict';
import fs from 'node:fs';
import {titleSpring,cameraCue,dollyPlacement} from '../motion-cues.js';
// Falling lettering reaches its low point, rebounds above rest, then settles.
assert.ok(titleSpring(0).y< -900);
assert.ok(titleSpring(.30).y>100);
assert.ok(titleSpring(.48).y<0);
assert.ok(Math.abs(titleSpring(2).y)<.01);
for(const delay of [0,.13])for(const t of [.30+delay]){
 const a=titleSpring(t-1e-7,delay),b=titleSpring(t+1e-7,delay);
 for(const k of ['y','sx','sy'])assert.ok(Math.abs(a[k]-b[k])<.002,`Spring discontinuity: ${k}`);
}
for(let t=29.70;t<30.27;t+=1/60){const c=cameraCue(11,t);assert.deepEqual(c.group,[9,14,13]);assert.equal(c.pose,29.70);assert.equal(c.scale,1);}
assert.equal(cameraCue(11,30.27).alpha,0);
for(let t=33.40;t<=33.96;t+=1/60){const c=cameraCue(13,t);assert.deepEqual(c.group,[0,7]);assert.equal(c.pose,33.96);assert.ok(c.scale>=1);}
assert.ok(cameraCue(13,33.42).flash>.99);
assert.ok(Math.abs(cameraCue(13,33.96).roll)<1e-9);
const data=JSON.parse(fs.readFileSync(new URL('../assets/scene-motion.json',import.meta.url))),models=data.scenes.find(s=>s.key===31).dollyModels;
for(let t=65.8;t<66.6;t+=1/60){const m=dollyPlacement(models.find(x=>x.castId==='c13'),t),h=dollyPlacement(models.find(x=>x.castId==='c0'),t);assert.ok(Math.abs(m.angle)<.08);assert.ok(m.x-m.h*336/877/2>h.x+h.h*301/999/2,'Mikan must remain to the right, outside Hajime');}
console.log('PASS: title fall/rebound and continuity, shared three-person exit and two-person entry, flash boundary, upright right-side Mikan through 65.8–66.6s. No pixels rendered.');
