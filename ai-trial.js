import {createProject} from './engine.js';
// A separate trial project. Never overwrites the original cast or saved project.
export function createAITrial(){
 const p=createProject(),c=p.cast.find(c=>c.id==='c0');
 Object.assign(c,{name:'GPT',english:'GPT',role:'AI 校园 · GPT',image:'assets/gpt-school-cutout.png',useOriginalPoses:false});
 return p;
}
