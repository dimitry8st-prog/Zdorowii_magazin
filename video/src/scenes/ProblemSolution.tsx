import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Canvas, Headline, StoreChrome, useEnter, useFadeIn, sans} from "../components/ui";
import {glutenFreeCatalog, noisyShelf, otherCatalog} from "../data";
import {colors, LayoutMode} from "../theme";

export const SceneProblem: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(8);
  const frame = useCurrentFrame();
  const portrait = mode === "portrait";
  const clear = interpolate(frame, [48, 78], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const filterIn = useEnter(58);

  return (
    <AbsoluteFill style={{opacity: fade}}>
      <Canvas mode={mode} />
      <Headline mode={mode}>Ищете продукты без глютена?</Headline>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", paddingTop: portrait ? 160 : 80}}>
        <div
          style={{
            position: "relative",
            width: portrait ? 920 : 1180,
            height: portrait ? 980 : 620,
          }}
        >
          {noisyShelf.map((item, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const baseX = portrait ? 40 + col * 440 : 80 + i * 270;
            const baseY = portrait ? 80 + row * 280 : 90 + (i % 2) * 36;
            const scatterX = (i % 2 === 0 ? -1 : 1) * 80 * clear;
            const scatterY = (row === 0 ? -1 : 1) * 50 * clear;
            return (
              <div
                key={item.name}
                style={{
                  position: "absolute",
                  left: baseX + scatterX,
                  top: baseY + scatterY,
                  width: portrait ? 400 : 250,
                  background: "white",
                  borderRadius: 16,
                  padding: 16,
                  boxShadow: "0 12px 28px rgba(31,41,55,0.08)",
                  opacity: 1 - clear,
                  transform: `scale(${1 - clear * 0.08}) rotate(${(i - 1.5) * 3}deg)`,
                  fontFamily: sans,
                }}
              >
                <div style={{fontSize: 36}}>{item.emoji}</div>
                <div style={{fontWeight: 800, fontSize: portrait ? 24 : 18, color: colors.ink}}>{item.name}</div>
                <div style={{marginTop: 8, color: colors.muted, fontWeight: 700, fontSize: 14}}>{item.mark}</div>
              </div>
            );
          })}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) scale(${0.86 + filterIn * 0.14})`,
              opacity: filterIn,
              background: colors.green,
              color: "white",
              fontFamily: sans,
              fontWeight: 800,
              fontSize: portrait ? 36 : 32,
              padding: portrait ? "18px 34px" : "16px 28px",
              borderRadius: 999,
              boxShadow: "0 16px 32px rgba(76,175,80,0.28)",
            }}
          >
            Без глютена
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const SceneSolution: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(10);
  const frame = useCurrentFrame();
  const filterOn = interpolate(frame, [16, 38], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const portrait = mode === "portrait";
  const enter = useEnter(4);
  const items = [...otherCatalog, ...glutenFreeCatalog];
  const features = ["Веган", "Без глютена", "Без лактозы", "Organic"];

  return (
    <AbsoluteFill style={{opacity: fade, background: colors.canvas}}>
      <Headline mode={mode}>Нужные продукты — в одном каталоге</Headline>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "flex-start", paddingTop: portrait ? 300 : 120}}>
        <div style={{opacity: enter, transform: `translateY(${(1 - enter) * 18}px)`}}>
          <StoreChrome width={portrait ? 980 : 1180} height={portrait ? 980 : 640}>
            <div style={{display: "flex", flexDirection: portrait ? "column" : "row", gap: 16, height: "100%"}}>
              <div style={{width: portrait ? "100%" : 220, fontFamily: sans}}>
                <div style={{fontWeight: 800, marginBottom: 10, color: colors.ink, fontSize: 15}}>Особенности</div>
                <div style={{display: "flex", flexDirection: portrait ? "row" : "column", flexWrap: "wrap", gap: 8}}>
                  {features.map((feat) => {
                    const active = feat === "Без глютена" && filterOn > 0.5;
                    return (
                      <div
                        key={feat}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 999,
                          border: `1px solid ${active ? colors.green : colors.line}`,
                          background: active ? colors.green : "white",
                          color: active ? "white" : colors.muted,
                          fontWeight: 700,
                          fontSize: 14,
                          transform: `scale(${active ? 1.05 : 1})`,
                        }}
                      >
                        {feat}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                  alignContent: "start",
                }}
              >
                {items.map((item) => {
                  const hide = filterOn > 0.45 && !item.glutenFree;
                  const hideProgress = hide
                    ? interpolate(filterOn, [0.45, 1], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})
                    : 0;
                  return (
                    <div
                      key={item.name}
                      style={{
                        background: "white",
                        borderRadius: 14,
                        padding: 12,
                        opacity: 1 - hideProgress,
                        transform: `scale(${1 - hideProgress * 0.12}) translateY(${hideProgress * 12}px)`,
                        border: item.glutenFree && filterOn > 0.5 ? `2px solid ${colors.green}` : `1px solid ${colors.line}`,
                        boxShadow: item.glutenFree && filterOn > 0.5 ? "0 8px 18px rgba(76,175,80,0.16)" : "none",
                      }}
                    >
                      <div style={{fontSize: 32}}>{item.emoji}</div>
                      <div style={{fontWeight: 700, fontSize: 15}}>{item.name}</div>
                      <div style={{fontWeight: 800}}>{item.price} ₽</div>
                      {item.glutenFree ? (
                        <div style={{marginTop: 6, color: colors.greenDeep, fontWeight: 800, fontSize: 12}}>без глютена</div>
                      ) : (
                        <div style={{marginTop: 6, color: colors.muted, fontSize: 12}}>аллерген: {item.allergen}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </StoreChrome>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
