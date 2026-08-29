import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import ESpeakNg from 'espeak-ng';

const text = fs.readFileSync(new URL('./voiceover.txt', import.meta.url), 'utf8').replace(/\s+/g, ' ').trim();
const engine = await ESpeakNg({arguments: ['-v', 'ru', '-s', '150', '-p', '48', '-w', 'voice.wav', text]});
const wav = engine.FS.readFile('voice.wav');

const tmpWav = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'biobalance-voice-')), 'voice.wav');
fs.writeFileSync(tmpWav, Buffer.from(wav));

const mp3 = fileURLToPath(new URL('../public/video/voiceover.mp3', import.meta.url));
try {
  execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', tmpWav, '-codec:a', 'libmp3lame', '-b:a', '192k', mp3], {stdio: 'inherit'});
} finally {
  fs.rmSync(path.dirname(tmpWav), {recursive: true, force: true});
}

console.log(`Created ${mp3}`);
