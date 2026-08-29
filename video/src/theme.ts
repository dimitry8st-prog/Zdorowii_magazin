export const colors = {
  green: "#4CAF50",
  greenDeep: "#388E3C",
  greenSoft: "#E8F5E9",
  canvas: "#F5F7F6",
  ink: "#1F2937",
  muted: "#6B7280",
  paper: "#FFFFFF",
  line: "#E5E7EB",
  shadow: "rgba(31, 41, 55, 0.08)",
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

export const safe = {
  portraitTop: 186,
  portraitBottom: 186,
  landscapeTop: 48,
  landscapeBottom: 56,
};

export const toFrames = (seconds: number) => Math.round(seconds * fps);
