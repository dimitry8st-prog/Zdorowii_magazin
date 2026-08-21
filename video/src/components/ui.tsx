import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {colors, LayoutMode} from "../theme";

export const sans = "Inter, Manrope, system-ui, sans-serif";
export const serif = "\"PT Serif\", Georgia, serif";

export const useFadeIn = (frames = 10) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, frames], [0, 1], {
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
    config: {damping: 18, stiffness: 120, mass: 0.8},
  });
};

export const Canvas: React.FC<{mode: LayoutMode; navy?: boolean}> = ({
  mode,
  navy = false,
}) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: navy
        ? `radial-gradient(900px 500px at ${mode === "portrait" ? "50% 20%" : "20% 10%"}, #1A4F8C 0%, ${colors.navy} 58%)`
        : colors.canvas,
    }}
  />
);

export const Logo: React.FC<{size?: "sm" | "md" | "lg"; light?: boolean}> = ({
  size = "md",
  light = false,
}) => {
  const mark = size === "lg" ? 72 : size === "md" ? 42 : 32;
  const title = size === "lg" ? 56 : size === "md" ? 32 : 22;
  return (
    <div style={{display: "flex", alignItems: "center", gap: 12}}>
      <svg width={mark} height={mark} viewBox="0 0 64 64">
        <rect width="64" height="64" rx="16" fill={light ? "white" : colors.navy} />
        <path
          d="M32 14c8 10 16 16 16 26a16 16 0 1 1-32 0c0-10 8-16 16-26z"
          fill={colors.green}
        />
        <path d="M32 28v18" stroke={light ? colors.navy : "white"} strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div>
        <div
          style={{
            fontFamily: serif,
            fontWeight: 700,
            fontSize: title,
            color: light ? "white" : colors.navy,
            lineHeight: 1,
          }}
        >
          BioBalance
        </div>
        <div
          style={{
            fontFamily: sans,
            color: light ? "rgba(255,255,255,0.75)" : colors.muted,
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
  light?: boolean;
}> = ({children, mode, delay = 4, light = false}) => {
  const enter = useEnter(delay);
  const portrait = mode === "portrait";
  return (
    <div
      style={{
        position: "absolute",
        top: portrait ? 96 : 56,
        left: portrait ? 40 : 64,
        right: portrait ? 40 : 64,
        zIndex: 8,
        display: "flex",
        justifyContent: "center",
        opacity: enter,
        transform: `translateY(${(1 - enter) * 18}px)`,
      }}
    >
      <div
        style={{
          fontFamily: serif,
          fontWeight: 700,
          fontSize: portrait ? 48 : 54,
          lineHeight: 1.18,
          textAlign: "center",
          color: light ? "white" : colors.ink,
          maxWidth: 1400,
          textShadow: light ? "0 8px 24px rgba(0,0,0,0.25)" : "none",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const Caption: React.FC<{text: string; mode: LayoutMode; delay?: number}> = ({
  text,
  mode,
  delay = 8,
}) => {
  const enter = useEnter(delay);
  const portrait = mode === "portrait";
  return (
    <div
      style={{
        position: "absolute",
        zIndex: 9,
        left: portrait ? 36 : 72,
        right: portrait ? 36 : 72,
        bottom: portrait ? 64 : 40,
        display: "flex",
        justifyContent: "center",
        opacity: enter,
      }}
    >
      <div
        style={{
          background: "rgba(18,59,109,0.92)",
          color: "white",
          fontFamily: sans,
          fontWeight: 700,
          fontSize: portrait ? 28 : 26,
          lineHeight: 1.25,
          padding: portrait ? "16px 22px" : "12px 24px",
          borderRadius: 16,
          textAlign: "center",
          maxWidth: "100%",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const StoreChrome: React.FC<{width: number; height: number; children: React.ReactNode}> = ({
  width,
  height,
  children,
}) => (
  <div
    style={{
      width,
      height,
      background: colors.paper,
      borderRadius: 20,
      overflow: "hidden",
      boxShadow: "0 24px 60px rgba(18,59,109,0.16)",
      fontFamily: sans,
      color: colors.ink,
      display: "flex",
      flexDirection: "column",
    }}
  >
    <div
      style={{
        height: 58,
        borderBottom: `1px solid ${colors.line}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      <Logo size="sm" />
      <div style={{display: "flex", gap: 22, color: colors.muted, fontWeight: 600, fontSize: 15}}>
        <span style={{color: colors.navy}}>Каталог</span>
        <span>О нас</span>
        <span>Корзина</span>
      </div>
    </div>
    <div style={{flex: 1, padding: 18, background: colors.canvas}}>{children}</div>
  </div>
);
