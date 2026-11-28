import {LINEUP} from './lineup-design.js?v=19';
export const AI_IDENTITIES=LINEUP.map(([,name,company,color])=>[name,company,color]);
const OLD_NAMES=['GPT','DeepSeek','Kimi','Gemini','MiniMax','Grok','Qwen','Perplexity','Mistral','Claude','GLM','豆包','Copilot','Llama','文心','混元','Cohere','星火'];
const OLD_COLORS=['#ffcb3f','#ff72b2','#b8e85c','#ff876e','#e568f3','#9b7de0','#69e3b2','#f48397','#ffb38c','#8ed68b','#79c9f1','#ed79d8','#fa6294','#a694ee','#71c8eb','#9ee274','#f4a6d0','#a9c9e7'];
export function installAIIdentities(p){
 p.cast.forEach(c=>{const i=Number(c.id.slice(1));if(!/^c\d+$/.test(c.id)||!AI_IDENTITIES[i])return;const [name,company,color]=AI_IDENTITIES[i];
 if(!c.brand&&c.name===OLD_NAMES[i])c.name=name;if(!c.company)c.company=company;if(c.color===OLD_COLORS[i])c.color=color;c.nameDesign='embossed';
 });return p;
}
export function nameLabels(c,s={}){
 const name=s.text||c.name;
 if(c.useOriginalPoses!==false)return name.split(/[ ・]+/);
 // Split the long product name in the same way the source used two surname/name strips.
 const chinese={'通义千问':['通义','千问'],'文心一言':['文心','一言'],'腾讯混元':['腾讯','混元'],'智谱 GLM':['智谱','GLM'],'讯飞星火':['讯飞','星火'],'小米 MiMo':['小米','MiMo']};
 if(chinese[name])return chinese[name];
 const company=c.company||c.english||name.toUpperCase();return [name,company.toLowerCase()===name.toLowerCase()?(name==='Perplexity'?'SEARCH AI':'AI'):company];
}
export function tint(hex,white){const v=hex.replace('#','');return '#'+[0,2,4].map(i=>{const n=parseInt(v.slice(i,i+2),16);return Math.round(n*(1-Math.abs(white))+(white>0?255:0)*Math.abs(white)).toString(16).padStart(2,'0')}).join('')}
export function namePop(t){if(t<=0)return {scale:.01,sx:1,sy:1};const kick=Math.exp(-6*t)*Math.sin(17*t);return {scale:Math.max(.01,1-Math.exp(-7*t)*Math.cos(17*t)),sx:1+.30*kick,sy:1-.24*kick}}
export function namePlateSize(label,horizontal,english){
 if(horizontal)return {w:5500,h:244,max:1270};
 return {w:english?268:290,h:5500,max:english?1110:232};
}
export function embossedName(g,value,x,y,size,color,max){
 g.save();g.font=`900 ${size}px "Studio CJK",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.translate(x,y);g.scale(Math.min(1,max/Math.max(1,g.measureText(value).width)),1);
 // Eight shallow layers, tinted from the same character color.
 g.fillStyle=tint(color,-.48);for(let n=8;n>=1;n--)g.fillText(value,n*1.3,n*1.6);
 g.strokeStyle=tint(color,.22);g.lineWidth=5;g.strokeText(value,0,0);
 g.strokeStyle='#24242a';g.lineWidth=12;g.strokeText(value,0,0);g.strokeStyle='#fff';g.lineWidth=10;g.strokeText(value,0,0);
 const grad=g.createLinearGradient(0,-size*.48,0,size*.52);grad.addColorStop(0,tint(color,.74));grad.addColorStop(.24,tint(color,.25));grad.addColorStop(.58,color);grad.addColorStop(1,tint(color,-.20));g.fillStyle=grad;g.fillText(value,0,0);
 g.globalAlpha*=.55;g.strokeStyle=tint(color,.82);g.lineWidth=2;g.strokeText(value,-1.5,-1.5);g.restore();
}

// Text and caption share the plate's local coordinates and dedicated, non-overlapping lanes.
export function nameTypeLayout(label,horizontal,english,company=''){
 const caption=company&&company.toLowerCase()!==label.toLowerCase()?company:'';
 if(horizontal||english)return {size:144,y:caption?-32:0,caption,captionY:horizontal?83:88,captionMax:horizontal?1040:900,captionSize:26};
 const step=154,size=152,last=(label.length-1)*step/2;
 return {size,y:0,step,caption,captionY:last+118,captionMax:234,captionSize:26};
}
export function companyCaption(g,value,x,y,max,color,size=26){
 if(!value)return;g.save();g.font=`600 ${size}px "Studio CJK",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0;g.fillStyle=tint(color,-.56);g.translate(x,y);g.scale(Math.min(1,max/Math.max(1,g.measureText(value).width)),1);g.fillText(value,0,0);g.restore();
}
