// Run: node handoff/export-ai-example.mjs
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createAISchool} from '../ai-cast.js?v=28';
import {validateProject,total,FPS,W,H} from '../engine.js?v=29';
const out=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(out);
const example=createAISchool();
assert.deepEqual(validateProject(structuredClone(example)),example);
const portable=structuredClone(example),media=[];
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const embed=src=>{
 if(!src||src.startsWith('data:'))return src;
 const bytes=fs.readFileSync(path.join(root,src));
 const mime={'.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.m4a':'audio/mp4'}[path.extname(src).toLowerCase()];
 assert.ok(mime,src);
 const data=`data:${mime};base64,${bytes.toString('base64')}`;
 assert.equal(hash(Buffer.from(data.split(',')[1],'base64')),hash(bytes));
 media.push({path:src,bytes:bytes.length,sha256:hash(bytes)});return data;
};
for(const c of portable.cast){c.useOriginalPoses=c.useOriginalPoses??c.image.startsWith('assets/');c.image=embed(c.image)}
for(const s of portable.scenes)s.background=embed(s.background);
portable.music=embed(portable.music);
const files={'AI示例项目_路径版.json':example,'AI示例项目_含素材.json':portable};
for(const [name,p] of Object.entries(files)){
 fs.writeFileSync(path.join(out,name),JSON.stringify(p,null,2)+'\n');
 const loaded=JSON.parse(fs.readFileSync(path.join(out,name),'utf8'));
 assert.deepEqual(validateProject(loaded),p);
}
const restored=structuredClone(portable);let i=0;
for(const c of restored.cast)c.image=example.cast[i++].image;
for(let j=0;j<restored.scenes.length;j++)restored.scenes[j].background=example.scenes[j].background;
restored.music=example.music;
assert.deepEqual(restored,example);
assert.equal(example.cast.length,20);assert.equal(example.scenes.length,33);
assert.ok(Math.abs(total(example)-4255/60)<1e-8);
const report={generatedAt:new Date().toISOString(),source:'createAISchool() in ai-cast.js; no browser storage read',codeVersion:29,schemaVersion:example.version,title:example.title,castCount:example.cast.length,sceneCount:example.scenes.length,durationSeconds:total(example),frames:4255,fps:FPS,width:W,height:H,checks:{defaultSchemaValid:true,portableSchemaValid:true,savedFilesReadBack:true,portableMediaMatchesSourceBytes:true,restoredPortableEqualsDefault:true},media,files:Object.keys(files).map(name=>{const b=fs.readFileSync(path.join(out,name));return {name,bytes:b.length,sha256:hash(b)}})};
fs.writeFileSync(path.join(out,'示例导出验收.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({cast:report.castCount,scenes:report.sceneCount,duration:report.durationSeconds,files:report.files,checks:report.checks},null,2));
