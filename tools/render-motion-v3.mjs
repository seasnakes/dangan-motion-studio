// Local engine verification; no browser or HTTP endpoint is accessed.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
GlobalFonts.loadSystemFonts();GlobalFonts.registerFromPath(path.join(root,'assets/fonts/StudioCJK-Regular.otf'),'Studio CJK');
class LocalImage extends Image {set src(value){super.src=value.startsWith('data:')?value:fs.readFileSync(path.join(root,value))}}
globalThis.Image=LocalImage;
globalThis.document={createElement(tag){if(tag!=='canvas')throw Error('Only canvas is available offline');return createCanvas(1920,1080)}};
globalThis.fetch=async src=>{if(!src.startsWith('assets/'))throw Error('Offline fixture only');return {ok:true,json:async()=>JSON.parse(fs.readFileSync(path.join(root,src),'utf8'))}};
const {createProject,preload,render}=await import('../engine.js');const p=createProject();await preload(p);

const samples=[7.15,7.65,8.58,11.28,13.98,16.68,19.45,20.7,21.07,21.3,22.27,24.9,29.25,29.75,30.8,31.1,32.2,32.6,34.0,34.8,35.9,37.5,38.8,39.3,41.55,42.9,43.18,43.5,44.47,46.93,48.3,49.5,52.47,54,55.32,55.7,57.5,59.1,60.7,61.7,61.94,62.14,62.22,62.3,62.42,62.78,63.02,63.26,63.55,63.66,63.8,63.95,64.22,64.8,65.58,66.15,66.8,36.8,37.4,37.7,38.15];
const dir=path.join(root,'qa/motion-v3');fs.mkdirSync(dir,{recursive:true});const c=createCanvas(960,540);
for(const [i,t] of samples.entries()){render(c,p,t);fs.writeFileSync(path.join(dir,`frame-${String(i).padStart(2,'0')}-${t}.png`),c.toBuffer('image/png'));console.log('rendered',t)}
fs.writeFileSync(path.join(dir,'times.json'),JSON.stringify(samples));
