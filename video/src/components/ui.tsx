import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {voClips} from "../audio";
import {colors, LayoutMode, safe} from "../theme";

export const sans = "Inter, system-ui, sans-serif";

export const useFadeIn = (frames = 10) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, frames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

export const useFadeOut = (start: number, frames = 10) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [start, start + frames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

export const useEnter = (delay = 0) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({
    frame: frame - delay,
    fps,
    config: {damping: 18, stiffness: 140, mass: 0.75},
  });
};

export const useParallax = (amount: number, period = 90) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, period], [0, amount], {extrapolateRight: "extend"});
};

export const SoftBlobs: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const shift = useParallax(mode === "portrait" ? 18 : 28, 120);
  return (
    <div style={{position: "absolute", inset: 0, overflow: "hidden"}}>
      <div
        style={{
          position: "absolute",
          width: mode === "portrait" ? 520 : 640,
          height: mode === "portrait" ? 520 : 640,
          borderRadius: "50%",
          background: colors.greenSoft,
          opacity: 0.7,
          left: mode === "portrait" ? -120 : -80,
          top: 120 + shift,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 360,
          height: 360,
          borderRadius: "50%",
          background: "#EEF7EF",
          right: mode === "portrait" ? -80 : 40,
          bottom: 180 - shift * 0.6,
        }}
      />
    </div>
  );
};

export const Canvas: React.FC<{mode: LayoutMode}> = ({mode}) => (
  <div style={{position: "absolute", inset: 0, background: colors.canvas}}>
    <SoftBlobs mode={mode} />
  </div>
);

export const Logo: React.FC<{size?: "sm" | "md" | "lg"}> = ({size = "md"}) => {
  const mark = size === "lg" ? 72 : size === "md" ? 42 : 32;
  const title = size === "lg" ? 52 : size === "md" ? 28 : 20;
  return (
    <div style={{display: "flex", alignItems: "center", gap: 12}}>
      <svg width={mark} height={mark} viewBox="0 0 64 64">
        <rect width="64" height="64" rx="16" fill={colors.green} />
        <path d="M32 14c8 10 16 16 16 26a16 16 0 1 1-32 0c0-10 8-16 16-26z" fill="white" />
        <path d="M32 28v18" stroke={colors.greenDeep} strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 800,
            fontSize: title,
            color: colors.ink,
            lineHeight: 1,
          }}
        >
          BioBalance
        </div>
        <div
          style={{
            fontFamily: sans,
            color: colors.muted,
            fontSize: title * 0.42,
            fontWeight: 600,
            marginTop: 4,
            letterSpacing: "0.04em",
          }}
        >
          Store
        </div>
      </div>
    </div>
  );
};

export const Headline: React.FC<{
  children: React.ReactNode;
  mode: LayoutMode;
  delay?: number;
}> = ({children, mode, delay = 3}) => {
  const enter = useEnter(delay);
  const portrait = mode === "portrait";
  return (
    <div
      style={{
        position: "absolute",
        top: portrait ? safe.portraitTop : safe.landscapeTop,
        left: portrait ? 48 : 64,
        right: portrait ? 48 : 64,
        zIndex: 8,
        display: "flex",
        justifyContent: "center",
        opacity: enter,
        transform: `translateY(${(1 - enter) * 16}px)`,
      }}
    >
      <div
        style={{
          fontFamily: sans,
          fontWeight: 800,
          fontSize: portrait ? 42 : 48,
          lineHeight: 1.18,
          textAlign: "center",
          color: colors.ink,
          maxWidth: 1400,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const KEYWORDS = [
  "BioBalance Store",
  "пищевую ценность",
  "сроки хранения",
  "Безглютеновое",
  "без глютена",
  "сертификацию",
  "аллергены",
  "BioBalance",
  "корзину",
  "состав",
];

export const HighlightedText: React.FC<{text: string}> = ({text}) => {
  const isLetter = (ch?: string) => Boolean(ch && /[A-Za-zА-Яа-яЁё]/.test(ch));
  const parts: Array<{value: string; hot: boolean}> = [];
  let rest = text;
  while (rest.length) {
    let best: {word: string; index: number} | null = null;
    for (const word of KEYWORDS) {
      const index = rest.toLowerCase().indexOf(word.toLowerCase());
      if (index < 0) continue;
      const before = index > 0 ? rest[index - 1] : "";
      const after = rest[index + word.length];
      if (isLetter(before) || isLetter(after)) continue;
      if (!best || index < best.index || (index === best.index && word.length > best.word.length)) {
        best = {word, index};
      }
    }
    if (!best) {
      parts.push({value: rest, hot: false});
      break;
    }
    if (best.index > 0) {
      parts.push({value: rest.slice(0, best.index), hot: false});
    }
    parts.push({value: rest.slice(best.index, best.index + best.word.length), hot: true});
    rest = rest.slice(best.index + best.word.length);
  }
  return (
    <span>
      {parts.map((part, i) => (
        <span key={`${part.value}-${i}`} style={{color: part.hot ? "#81C784" : "white", fontWeight: part.hot ? 800 : 700}}>
          {part.value}
        </span>
      ))}
    </span>
  );
};

export const Subtitles: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const clip = voClips.find((item) => t >= item.from && t <= item.from + item.duration + 0.05);
  if (!clip) {
    return null;
  }
  const portrait = mode === "portrait";
  const enter = interpolate(t, [clip.from, clip.from + 0.18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        zIndex: 12,
        left: portrait ? 48 : 80,
        right: portrait ? 48 : 80,
        bottom: portrait ? safe.portraitBottom : safe.landscapeBottom,
        display: "flex",
        justifyContent: "center",
        opacity: enter,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(31, 41, 55, 0.82)",
          color: "white",
          fontFamily: sans,
          fontWeight: 700,
          fontSize: portrait ? 28 : 26,
          lineHeight: 1.28,
          padding: portrait ? "14px 22px" : "12px 22px",
          borderRadius: 16,
          textAlign: "center",
          maxWidth: portrait ? 920 : 1280,
          boxShadow: "0 10px 24px rgba(31,41,55,0.18)",
          whiteSpace: "pre-wrap",
        }}
      >
        <HighlightedText text={clip.srt} />
      </div>
    </div>
  );
};

export const StoreChrome: React.FC<{
  width: number;
  height: number;
  children: React.ReactNode;
  cartCount?: number;
}> = ({width, height, children, cartCount = 0}) => (
  <div
    style={{
      width,
      height,
      background: colors.paper,
      borderRadius: 20,
      overflow: "hidden",
      boxShadow: `0 22px 50px ${colors.shadow}`,
      fontFamily: sans,
      color: colors.ink,
      display: "flex",
      flexDirection: "column",
    }}
  >
    <div
      style={{
        height: 54,
        borderBottom: `1px solid ${colors.line}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 18px",
      }}
    >
      <Logo size="sm" />
      <div style={{display: "flex", gap: 18, color: colors.muted, fontWeight: 600, fontSize: 14, alignItems: "center"}}>
        <span style={{color: colors.greenDeep}}>Каталог</span>
        <span>О нас</span>
        <span style={{position: "relative"}}>
          Корзина
          {cartCount > 0 ? (
            <span
              style={{
                marginLeft: 6,
                display: "inline-flex",
                minWidth: 20,
                height: 20,
                borderRadius: 999,
                background: colors.green,
                color: "white",
                fontSize: 12,
                fontWeight: 800,
                alignItems: "center",
                justifyContent: "center",
                padding: "0 6px",
              }}
            >
              {cartCount}
            </span>
          ) : null}
        </span>
      </div>
    </div>
    <div style={{flex: 1, padding: 16, background: colors.canvas}}>{children}</div>
  </div>
);
