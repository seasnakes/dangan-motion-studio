// Positions belong to the actual picture, independently of its new choreography slot.
const BRAND_LANDMARKS={
 xiaomi:{eyes:[.489,.213],nose:[.493,.234],eyeDistance:.074,tilt:-.12},
 llama:{eyes:[.473,.125],nose:[.480,.144],eyeDistance:.076,tilt:-.29},
 minimax:{eyes:[.462,.112],nose:[.469,.132],eyeDistance:.082,tilt:-.28},
 doubao:{eyes:[.483,.115],nose:[.484,.137],eyeDistance:.090,tilt:-.22},
 perplexity:{eyes:[.480,.115],nose:[.484,.135],eyeDistance:.080,tilt:-.23},
 gemini:{eyes:[.479,.145],nose:[.485,.164],eyeDistance:.092,tilt:-.39}
};
// Manually calibrated on the replacement sprites. Future detectors can supply
// the same normalized schema without changing camera choreography.
export const LANDMARKS={
 c1:{eyes:[.480,.146],nose:[.485,.168],eyeDistance:.078,tilt:-.13},
 c2:{eyes:[.499,.124],nose:[.500,.144],eyeDistance:.109,tilt:-.29},
 c4:{eyes:[.462,.112],nose:[.469,.132],eyeDistance:.082,tilt:-.28},
 c13:{eyes:[.473,.125],nose:[.480,.144],eyeDistance:.076,tilt:-.29},
 c8:{eyes:[.479,.115],nose:[.487,.135],eyeDistance:.079,tilt:-.19},
 c9:{eyes:[.482,.105],nose:[.482,.125],eyeDistance:.075,tilt:-.39},
 c12:{eyes:[.480,.122],nose:[.480,.138],eyeDistance:.077,tilt:-.20}
};
export function landmarks(c){if(c.preparation&&!c.landmarks)return {eyes:[.5,.18],nose:[.5,.205],eyeDistance:.10,tilt:0};const v=c.landmarks||(c.image==='assets/doubao-reference.png'?{eyes:[.493,.142],nose:[.493,.163],eyeDistance:.097,tilt:.10}:null)||(c.image==='assets/minimax-director.png'?{eyes:[.475,.127],nose:[.483,.146],eyeDistance:.089,tilt:-.34}:null)||BRAND_LANDMARKS[c.brand]||LANDMARKS[c.id];return v||{eyes:[.5,.13],nose:[.5,.15],eyeDistance:.08,tilt:0}}
export function drawAnchored(g,image,mark,{x,y,eyeWidth=480,roll=0,clip,region}){
 const r=region||{x:0,y:0,w:image.width,h:image.height},scale=eyeWidth/(r.w*mark.eyeDistance);g.save();if(clip){g.beginPath();g.rect(clip.x,clip.y,clip.w,clip.h);g.clip()}g.translate(x,y);g.rotate(roll-mark.tilt);g.drawImage(image,r.x,r.y,r.w,r.h,-mark.eyes[0]*r.w*scale,-mark.eyes[1]*r.h*scale,r.w*scale,r.h*scale);g.restore();
}
