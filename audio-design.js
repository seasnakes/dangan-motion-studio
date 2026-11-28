export const AUDIO_MASTER='reference/audio-master-v28.m4a';
export function installAudioMaster(project){
 if(project.music==='reference/audio.m4a'){project.music=AUDIO_MASTER;project.musicName='开场音乐 · 音量增强';project.volume=1}
 return project;
}
