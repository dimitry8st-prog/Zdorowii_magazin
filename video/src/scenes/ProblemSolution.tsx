import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Canvas, Caption, Headline, StoreChrome, useEnter, useFadeIn, sans} from "../components/ui";
import {glutenFreeCatalog, noiseLabels, otherCatalog} from "../data";
import {colors, LayoutMode} from "../theme";

export const SceneProblem: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(8);
  const frame = useCurrentFrame();
  const portrait = mode === "portrait";
  return (
    <AbsoluteFill style={{opacity: fade}}>
      <Canvas mode={mode} />
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center"}}>
        <div style={{position: "relative", width: portrait ? 720 : 900, height: portrait ? 720 : 520}}>
          {noiseLabels.map((label, i) => {
            const angle = (i / noiseLabels.length) * Math.PI * 2 + frame * 0.025;
            const r = 150 + (i % 3) * 40;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * (portrait ? r : r * 0.7);
            return (
              <div
                key={label}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(${x}px, ${y}px)`,
                  background: "white",
                  border: "1px solid #E5E7EB",
                  color: "#9CA3AF",
                  fontFamily: sans,
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "6px 10px",
                  borderRadius: 8,
                }}
              >
                {label}
              </div>
            );
          })}
          <div style={{position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)"}}>
            <svg width="180" height="220" viewBox="0 0 180 220">
              <ellipse cx="90" cy="208" rx="50" ry="10" fill="rgba(18,59,109,0.12)" />
              <circle cx="90" cy="58" r="28" fill="#CBD5E1" />
              <rect x="62" y="88" width="56" height="70" rx="16" fill="#94A3B8" />
              <rect x="40" y="78" width="70" height="88" rx="8" fill="white" stroke={colors.navy} strokeWidth="2" />
              <rect x="50" y="92" width="50" height="6" fill="#E5E7EB" />
              <rect x="50" y="104" width="38" height="6" fill="#E5E7EB" />
              <rect x="50" y="116" width="44" height="6" fill="#F47C20" opacity="0.45" />
            </svg>
          </div>
        </div>
      </AbsoluteFill>
      <Headline mode={mode}>Ищете продукты без глютена?</Headline>
      <Caption mode={mode} delay={4} text="Безглютеновое питание не должно превращаться в сложный поиск." />
    </AbsoluteFill>
  );
};

export const SceneSolution: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(10);
  const frame = useCurrentFrame();
  const filterOn = interpolate(frame, [18, 36], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const portrait = mode === "portrait";
  const enter = useEnter(4);
  const items = [...otherCatalog, ...glutenFreeCatalog];
  return (
    <AbsoluteFill style={{opacity: fade, background: colors.canvas}}>
      <Headline mode={mode}>Нужные продукты — в одном каталоге</Headline>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", paddingTop: portrait ? 180 : 120}}>
        <div style={{opacity: enter}}>
          <StoreChrome width={portrait ? 980 : 1180} height={portrait ? 900 : 620}>
            <div style={{display: "flex", gap: 16, height: "100%"}}>
              <div style={{width: 220, fontFamily: sans}}>
                <div style={{fontWeight: 800, marginBottom: 10, color: colors.navy}}>Особенности</div>
                {["Веган", "Без глютена", "Без лактозы", "Organic"].map((feat) => {
                  const active = feat === "Без глютена" && filterOn > 0.5;
                  return (
                    <div
                      key={feat}
                      style={{
                        marginBottom: 8,
                        padding: "8px 10px",
                        borderRadius: 999,
                        border: `1px solid ${active ? colors.navy : colors.line}`,
                        background: active ? colors.navy : "white",
                        color: active ? "white" : colors.muted,
                        fontWeight: 700,
                        fontSize: 14,
                        transform: `scale(${active ? 1.04 : 1})`,
                      }}
                    >
                      {feat}
                    </div>
                  );
                })}
              </div>
              <div style={{flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10}}>
                {items.map((item) => {
                  const keep = item.glutenFree || filterOn < 0.45;
                  const dim = filterOn > 0.45 && !item.glutenFree;
                  return (
                    <div
                      key={item.name}
                      style={{
                        background: "white",
                        borderRadius: 14,
                        padding: 12,
                        opacity: keep ? (dim ? 0.22 : 1) : 0.22,
                        border: item.glutenFree && filterOn > 0.5 ? `2px solid ${colors.green}` : "1px solid #E5E7EB",
                      }}
                    >
                      <div style={{fontSize: 32}}>{item.emoji}</div>
                      <div style={{fontWeight: 700, fontSize: 15}}>{item.name}</div>
                      <div style={{fontWeight: 800}}>{item.price} ₽</div>
                      {item.glutenFree ? (
                        <div style={{marginTop: 6, color: colors.green, fontWeight: 800, fontSize: 12}}>без глютена</div>
                      ) : (
                        <div style={{marginTop: 6, color: "#9CA3AF", fontSize: 12}}>аллерген: глютен</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </StoreChrome>
        </div>
      </AbsoluteFill>
      <Caption mode={mode} delay={6} text="BioBalance помогает быстро найти подходящие продукты." />
    </AbsoluteFill>
  );
};
