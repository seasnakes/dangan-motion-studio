export const INTRO_LOGO_BRANDS=['gpt','deepseek','kimi','grok','xiaomi','llama','qwen','minimax','doubao','claude','glm','suno','perplexity','gemini','ernie','hunyuan'];
export const LOGO_ASSETS=INTRO_LOGO_BRANDS.map(b=>'assets/logo-'+b+'-v18.svg');
export const HF_LOGO='assets/logo-huggingface.svg';

const tiles=new WeakMap();
export function logoTile(image){if(tiles.has(image))return tiles.get(image);const tile=document.createElement('canvas');tile.width=tile.height=192;const g=tile.getContext('2d'),fit=172/Math.max(image.width,image.height);g.drawImage(image,(192-image.width*fit)/2,(192-image.height*fit)/2,image.width*fit,image.height*fit);tiles.set(image,tile);return tile;}
