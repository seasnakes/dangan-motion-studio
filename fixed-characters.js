// Fixed characters are independent of the 18 student slots.
export const FIXED_CAST=[
 {id:'fixed-hf-normal',name:'Hugging Face · 平常',english:'HUGGING FACE',role:'固定吉祥物 · 平常状态',color:'#ffd344',image:'assets/hf-normal.png'},
 {id:'fixed-hf-dark',name:'Hugging Face · 黑化',english:'HUGGING FACE',role:'固定吉祥物 · 黑化状态',color:'#ef9725',image:'assets/hf-dark.png'},
 {id:'fixed-hf-defeated',name:'Hugging Face · 战败',english:'HUGGING FACE',role:'固定吉祥物 · 战败状态',color:'#ffc63d',image:'assets/hf-defeated.png'},
 {id:'fixed-blue-suit',name:'蓝西装人物',english:'BLUE SUIT GUEST',role:'第 13 镜固定人物 · 参考图 4',color:'#2456b8',image:'assets/blue-suit-guest.png'}
];
export const FIXED_SHOTS={10:'fixed-hf-dark',12:'fixed-blue-suit',17:'fixed-hf-normal',22:'fixed-hf-normal',27:'fixed-hf-defeated',28:'fixed-hf-defeated'};
export function installFixedCharacters(p){
 for(const spec of FIXED_CAST)if(!p.cast.some(c=>c.id===spec.id))p.cast.push({...spec,useOriginalPoses:false,x:0,y:0,scale:1,flip:false});
 for(const s of p.scenes)if(FIXED_SHOTS[s.referenceKey])s.castId=FIXED_SHOTS[s.referenceKey];
 return p;
}
export function mascotFor(p,s,c,sourceTime){
 if(s.referenceKey!==22||!s.castId.startsWith('fixed-hf-'))return c;
 const id=sourceTime>=49.28?'fixed-hf-defeated':'fixed-hf-normal';return p.cast.find(x=>x.id===id)||c;
}
