// White outline with only a one-pixel black rim on either side.
export function outlinedText(g,value,x,y,width=12){
 g.strokeStyle='#24242a';g.lineWidth=width+2;g.strokeText(value,x,y);
 g.strokeStyle='#fff';g.lineWidth=width;g.strokeText(value,x,y);
}
