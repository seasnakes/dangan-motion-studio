import {tint} from './name-design.js?v=19';
export function characterTheme(c,partner){
 if(c.useOriginalPoses!==false)return null;
 const color=c.color,second=partner?.color||color;
 return {color,checker:color,checkerPartner:second,star:color,starPartner:second,outline:tint(color,-.30),line:tint(color,.12),accent:tint(color,-.12),barStart:tint(color,.72),barEnd:color,edgeStart:tint(color,.25),edgeEnd:tint(color,-.08)};
}
