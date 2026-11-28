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

const {spawn}=await import('node:child_process');const {once}=await import('node:events');
const out=path.join(root,'qa/motion-v2/opening-motion-v2.mp4');fs.mkdirSync(path.dirname(out),{recursive:true});
const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size','1280x720','-framerate','60','-i','pipe:0','-i',path.join(root,'reference/audio.m4a'),'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t','70.9166667','-movflags','+faststart',out],{stdio:['pipe','ignore','inherit']});
const completion=once(ff,'close');const canvas=createCanvas(1280,720),ctx=canvas.getContext('2d');const start=Date.now();
for(let i=0;i<4255;i++){render(canvas,p,i/60);const data=ctx.getImageData(0,0,1280,720).data;if(!ff.stdin.write(data))await once(ff.stdin,'drain');if(i%300===0)console.log(`${i}/4255 frames; ${Math.round((Date.now()-start)/1000)}s elapsed`)}
ff.stdin.end();const [code]=await completion;if(code!==0)throw Error('Encoder failed '+code);console.log('SAVED',out);
