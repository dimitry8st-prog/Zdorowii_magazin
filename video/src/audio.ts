import {getStaticFiles} from "remotion";
import {fps, toFrames} from "./theme";
import timings from "./vo-timings.json";

export type VoClip = {
  id: string;
  file: string;
  from: number;
  duration: number;
  text: string;
  srt: string;
};

export const voClips: VoClip[] = timings.clips.map((clip) => ({
  id: clip.id,
  file: clip.file,
  from: clip.from,
  duration: clip.duration,
  text: clip.text,
  srt: clip.srt,
}));

export const sfxClips = [
  {id: "filter", file: "sfx/filter-click.wav", from: 4.72, volume: 0.42},
  {id: "cart", file: "sfx/cart-add.wav", from: 15.18, volume: 0.38},
] as const;

const normalize = (name: string) => name.replaceAll("\\", "/");

export const hasAsset = (relativePath: string) => {
  const target = normalize(relativePath);
  return getStaticFiles().some((file) => normalize(file.name) === target);
};

export const musicVolumeAt = (frame: number) => {
  const t = frame / fps;
  const fadeIn = Math.min(1, t / 0.7);
  const fadeOut = t > 28.5 ? Math.max(0, 1 - (t - 28.5) / 1.5) : 1;
  const speaking = voClips.some((clip) => t >= clip.from && t <= clip.from + clip.duration + 0.1);
  const bed = speaking ? 0.38 : 0.62;
  return fadeIn * fadeOut * bed;
};

export const voStartFrame = (fromSec: number) => toFrames(fromSec);
export const voDurationFrames = (durationSec: number) => Math.ceil(durationSec * fps) + 2;
