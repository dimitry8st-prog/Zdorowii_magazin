import {fps, toFrames} from "./theme";

export const voClips = [
  {id: "problem", file: "voiceover/problem.mp3", from: 0.2, duration: 3.77},
  {id: "solution", file: "voiceover/solution.mp3", from: 4.15, duration: 3.62},
  {id: "product", file: "voiceover/product.mp3", from: 8.15, duration: 4.9},
  {id: "purchase", file: "voiceover/purchase.mp3", from: 14.15, duration: 4.66},
  {id: "trust", file: "voiceover/trust.mp3", from: 20.08, duration: 4.03},
  {id: "cta", file: "voiceover/cta.mp3", from: 24.12, duration: 5.88},
] as const;

export const musicVolumeAt = (frame: number) => {
  const t = frame / fps;
  const fadeIn = Math.min(1, t / 1.1);
  const fadeOut = t > 28.2 ? Math.max(0, 1 - (t - 28.2) / 1.8) : 1;
  const speaking = voClips.some((clip) => t >= clip.from && t <= clip.from + clip.duration + 0.08);
  const bed = speaking ? 0.07 : 0.2;
  const lift = t >= 24 && t < 28.4 ? Math.max(bed, speaking ? 0.08 : 0.24) : bed;
  return fadeIn * fadeOut * lift;
};

export const voStartFrame = (fromSec: number) => toFrames(fromSec);
export const voDurationFrames = (durationSec: number) => Math.ceil(durationSec * fps) + 2;
