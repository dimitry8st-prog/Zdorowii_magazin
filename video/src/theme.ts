export const colors = {
  navy: "#123B6D",
  orange: "#F47C20",
  green: "#2E9B63",
  greenSoft: "#E8F6EE",
  canvas: "#F7F9FC",
  ink: "#1F2937",
  muted: "#6B7280",
  paper: "#FFFFFF",
  line: "#E5E7EB",
};

export type LayoutMode = "landscape" | "portrait";

export const fps = 30;
export const durationSec = 30;
export const durationInFrames = durationSec * fps;

export const scenes = {
  problem: {from: 0, duration: 4},
  solution: {from: 4, duration: 4},
  product: {from: 8, duration: 6},
  purchase: {from: 14, duration: 6},
  trust: {from: 20, duration: 4},
  cta: {from: 24, duration: 6},
};

export const toFrames = (seconds: number) => Math.round(seconds * fps);
