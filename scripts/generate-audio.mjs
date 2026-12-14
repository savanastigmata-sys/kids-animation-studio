import fs from 'node:fs';
import path from 'node:path';

const dir = 'public/audio';
fs.mkdirSync(dir, {recursive: true});
const sampleRate = 44100;
const seconds = 30;
const samples = sampleRate * seconds;
const data = Buffer.alloc(samples * 2);
const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
for (let i = 0; i < samples; i++) {
  const t = i / sampleRate;
  const note = notes[Math.floor(t * 2) % notes.length];
  const fade = Math.min(1, t / 1.5, (seconds - t) / 2);
  const envelope = Math.pow(Math.max(0, Math.sin(Math.PI * (t * 2 % 1))), 1.5);
  const wave = Math.sin(2 * Math.PI * note * t) * 0.12 + Math.sin(2 * Math.PI * note * 2 * t) * 0.025;
  data.writeInt16LE(Math.max(-32767, Math.min(32767, wave * envelope * fade * 32767)), i * 2);
}
const header = Buffer.alloc(44);
header.write('RIFF',0); header.writeUInt32LE(36 + data.length,4); header.write('WAVE',8);
header.write('fmt ',12); header.writeUInt32LE(16,16); header.writeUInt16LE(1,20);
header.writeUInt16LE(1,22); header.writeUInt32LE(sampleRate,24); header.writeUInt32LE(sampleRate*2,28);
header.writeUInt16LE(2,32); header.writeUInt16LE(16,34); header.write('data',36); header.writeUInt32LE(data.length,40);
fs.writeFileSync(path.join(dir,'gentle-garden.wav'), Buffer.concat([header,data]));
console.log('Generated gentle-garden.wav');