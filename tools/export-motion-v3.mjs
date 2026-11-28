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


const {spawn}=await import('node:child_process');const {once}=await import('node:events');
const args=process.argv.slice(2),get=(key,fallback)=>{const i=args.indexOf(key);return i<0?fallback:args[i+1]};
const width=Number(get('--width','1920')),height=Math.round(width*9/16),fps=60,start=Number(get('--start','0')),end=Number(get('--end',String(4255/60))),frames=Math.round((end-start)*fps);
if(![960,1280,1920].includes(width)||frames<1||frames>4255||start<0||end>4255/60+.001)throw Error('Invalid export range');
const out=path.resolve(root,get('--out','qa/motion-v3/opening-motion-v3.mp4'));if(!out.startsWith(root+path.sep))throw Error('Output must remain in the project');fs.mkdirSync(path.dirname(out),{recursive:true});
const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size',`${width}x${height}`,'-framerate',String(fps),'-i','pipe:0','-ss',String(start),'-i',path.join(root,'reference/audio.m4a'),'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-af',`volume=${p.volume}`,'-t',String(frames/fps),'-movflags','+faststart',out],{stdio:['pipe','ignore','inherit']});
const completion=once(ff,'close'),canvas=createCanvas(width,height),ctx=canvas.getContext('2d'),begin=Date.now();
for(let i=0;i<frames;i++){render(canvas,p,start+i/fps);const pixels=ctx.getImageData(0,0,width,height).data;if(!ff.stdin.write(pixels))await once(ff.stdin,'drain');if(i%300===0)console.log(`${i}/${frames} frames; ${Math.round((Date.now()-begin)/1000)}s elapsed`)}
ff.stdin.end();const [code]=await completion;if(code!==0)throw Error('Encoder failed '+code);console.log('SAVED',out);
