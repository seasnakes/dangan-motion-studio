const smooth=v=>{const q=Math.max(0,Math.min(1,v));return q*q*(3-2*q)};
export function finaleCue(t,count=18){
 const white=t<66.89?0:t<67.02?smooth((t-66.89)/.13):1;
 const people=[];
 for(let i=0;i<count;i++){const start=67.10+i*.025,q=(t-start)/.24;if(q<0)continue;const u=smooth(q),target=310+(i%3)*19;people.push({index:i,x:82+i*1756/Math.max(1,count-1),y:1080,h:target+(1-u)*2300,progress:u,alpha:Math.min(1,q*8),blur:1-u})}
 return {white,people,logo:smooth((t-67.24)/.42)};
}
