// Local engine verification; no browser or HTTP endpoint is accessed.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
GlobalFonts.loadSystemFonts();
class LocalImage extends Image {set src(value){super.src=value.startsWith('data:')?value:fs.readFileSync(path.join(root,value))}}
globalThis.Image=LocalImage;
globalThis.document={createElement(tag){if(tag!=='canvas')throw Error('Only canvas is available offline');return createCanvas(1920,1080)}};
globalThis.fetch=async src=>{if(!src.startsWith('assets/'))throw Error('Offline fixture only');return {ok:true,json:async()=>JSON.parse(fs.readFileSync(path.join(root,src),'utf8'))}};
const {createProject,preload,render}=await import('../engine.js');const p=createProject();await preload(p);
const samples=[7.15,7.65,8.35,8.7,9.43,11.4,19.5,29.25,29.75,31.1,32.2,32.6,34.0,34.8,35.9,37.5,38.8,39.3,48.3,49.5,57.5,59.1,60.7,62.5,63.95,64.8,65.58,66.15,66.80];
fs.mkdirSync(path.join(root,'qa/motion-v2'),{recursive:true});const c=createCanvas(960,540);
for(const [i,t] of samples.entries()){render(c,p,t);fs.writeFileSync(path.join(root,`qa/motion-v2/frame-${String(i).padStart(2,'0')}-${t}.png`),c.toBuffer('image/png'));console.log('rendered',t)}
fs.writeFileSync(path.join(root,'qa/motion-v2/times.json'),JSON.stringify(samples));
