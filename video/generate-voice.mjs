import fs from 'node:fs';
import ESpeakNg from 'espeak-ng';

const text = fs.readFileSync(new URL('./voiceover.txt', import.meta.url), 'utf8').replace(/\s+/g, ' ').trim();
const engine = await ESpeakNg({arguments: ['-v', 'ru', '-s', '150', '-p', '48', '-w', 'voice.wav', text]});
const wav = engine.FS.readFile('voice.wav');
fs.writeFileSync(new URL('../public/video/voiceover.wav', import.meta.url), Buffer.from(wav));