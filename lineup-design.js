// User-requested cast order. IDs remain choreography slots; brand identifies the character.
export const LINEUP=[
 ['gpt','GPT','OpenAI','#48bbaa'],['deepseek','DeepSeek','DeepSeek','#4c8ee8'],['kimi','Kimi','Moonshot AI','#aba6ed'],['grok','Grok','xAI','#707780'],
 ['xiaomi','小米 MiMo','小米','#ff881c'],['llama','Llama','Meta','#d5b070'],['qwen','通义千问','阿里巴巴','#8b72df'],['minimax','MiniMax','MiniMax','#d98491'],
 ['doubao','豆包','字节跳动','#505962'],['claude','Claude','Anthropic','#ed915f'],['glm','智谱 GLM','智谱','#598876'],['suno','Suno','Suno','#ff837b'],
 ['perplexity','Perplexity','Perplexity','#55b5b6'],['gemini','Gemini','Google','#987fea'],['ernie','文心一言','百度','#7399df'],['hunyuan','腾讯混元','腾讯','#75c6be']
];
const LEGACY=['gpt','deepseek','kimi','gemini','minimax','grok','qwen','perplexity','mistral','claude','glm','doubao','copilot','llama','ernie','hunyuan','cohere','spark'];
export const aiAsset=slug=>slug==='doubao'?'assets/doubao-reference.png':slug==='minimax'?'assets/minimax-director.png':asset(slug);
const asset=slug=>slug==='gpt'?'assets/gpt-school-cutout.png':`assets/ai-${slug}.png`;
// Preserve edits with their character while remapping the default lineup, never overwrite the old save.
export function installLineup(p){
 if(p.lineupVersion===15)return installDirector(p);
 const previous=p.cast,owners=new Map();
 for(const c of previous){const i=/^c\d+$/.test(c.id)?Number(c.id.slice(1)):-1,slug=c.brand||LEGACY[i];if(slug)owners.set(slug,c)}
 const base={x:0,y:0,scale:1,flip:false};
 const students=LINEUP.map(([slug,name,company,color],i)=>{
  const old=owners.get(slug),image=old?.image&&old.image!==asset(slug)?old.image:asset(slug);
  // This reorder explicitly selects the requested names and themes; uploaded portraits and transforms follow their identities.
  return {...base,...old,id:'c'+i,brand:slug,name,company,color,english:slug==='xiaomi'?'XIAOMI MIMO':slug.toUpperCase(),role:'AI 校园 · '+name,image,useOriginalPoses:false,nameDesign:'embossed'};
 });
 p.cast=[...students,...previous.filter(c=>!/^c\d+$/.test(c.id))];
 for(const s of p.scenes)if(/^c(?:[0-9]|1[0-5])$/.test(s.referenceCastId)&&/^c\d+$/.test(s.castId)){s.castId=s.referenceCastId;s.color=students[Number(s.castId.slice(1))].color}
 p.lineupVersion=15;p.endText='SHOOTING FOR / THE / SOTA';
 return installDirector(p);
}
export function installDirector(p){
 if(p.visualVersion===16||p.visualVersion===17)return installDoubao(p);
 const c=p.cast.find(c=>c.brand==='minimax');
 if(c){if(c.image==='assets/ai-minimax.png')c.image=aiAsset('minimax');if(c.color==='#ef985c')c.color='#d98491';for(const s of p.scenes)if(s.castId===c.id&&s.color==='#ef985c')s.color=c.color}
 p.visualVersion=16;return installDoubao(p);
}
export function shootingWords(value){
 const v=value.trim();if(v.includes('/')){const parts=v.split('/').map(x=>x.trim()).filter(Boolean);return [parts[0]||'SHOOTING FOR',parts[1]||'THE',parts.slice(2).join(' ')||'SOTA']}
 const parts=v.split(/\s+/);if(parts.slice(0,2).join(' ').toUpperCase()==='SHOOTING FOR')return [parts.slice(0,2).join(' '),parts[2]||'THE',parts.slice(3).join(' ')||'SOTA'];
 return [parts[0]||'SHOOTING','THE',parts.slice(1).join(' ')||'STAR!'];
}

export function installDoubao(p){if(p.visualVersion===17)return p;const c=p.cast.find(c=>c.brand==='doubao');if(c){if(c.image==='assets/ai-doubao.png')c.image=aiAsset('doubao');if(c.color==='#b1927c')c.color='#505962';for(const s of p.scenes)if(s.castId===c.id&&s.color==='#b1927c')s.color=c.color}p.visualVersion=17;return p;}
