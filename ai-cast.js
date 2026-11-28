import {installAudioMaster} from './audio-design.js?v=28';
import {installAIIdentities} from './name-design.js?v=19';
import {installFixedCharacters} from './fixed-characters.js?v=19';
import {createProject} from './engine.js?v=28';
import {LINEUP,installLineup,aiAsset} from './lineup-design.js?v=19';
export const AI_CAST=LINEUP.map(([slug,name])=>[slug,name]);
export function createAISchool(){
 const p=installAudioMaster(createProject());
 // Start from fresh AI assets, not original game sprites interpreted as uploads.
 p.cast=p.cast.slice(0,16).map((c,i)=>({...c,brand:LINEUP[i][0],image:aiAsset(LINEUP[i][0]),useOriginalPoses:false}));
 p.title='Token 冒险岛';p.subtitle='核心加速 室外微调？';return installAIIdentities(installFixedCharacters(installLineup(p)));
}
