import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
const story=JSON.parse(fs.readFileSync('input/story.json','utf8'));
const dir='public/audio';
fs.mkdirSync(dir,{recursive:true});
const narration=story.scenes.map(s=>s.narration).join(' ');
const textFile=path.join(dir,'narration.txt');
fs.writeFileSync(textFile,narration);
execFileSync('python3',['-m','edge_tts','--voice','en-US-AnaNeural','--rate','+8%','--file',textFile,'--write-media',path.join(dir,'narration.mp3')],{stdio:'inherit'});
const rate=44100,seconds=60,n=rate*seconds,data=Buffer.alloc(n*2),notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,587.33,659.25,783.99];
for(let i=0;i<n;i++){const t=i/rate,freq=notes[Math.floor(t*2)%notes.length],fade=Math.min(1,t/2,(seconds-t)/3),env=Math.pow(Math.max(0,Math.sin(Math.PI*(t*2%1))),1.5),wave=(Math.sin(2*Math.PI*freq*t)*.12+Math.sin(2*Math.PI*freq*2*t)*.025)*env*fade;data.writeInt16LE(Math.max(-32767,Math.min(32767,wave*32767)),i*2);}
const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+data.length,4);h.write('WAVE',8);h.write('fmt ',12);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(rate,24);h.writeUInt32LE(rate*2,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(data.length,40);fs.writeFileSync(path.join(dir,'music.wav'),Buffer.concat([h,data]));
console.log('Generated neural English narration and original background music.');
