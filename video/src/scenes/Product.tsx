import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Headline, StoreChrome, useEnter, useFadeIn, sans} from "../components/ui";
import {featured} from "../data";
import {colors, LayoutMode} from "../theme";

const highlights = [
  {label: "Состав", value: featured.ingredients, key: true},
  {label: "Аллергены", value: featured.allergens.length ? featured.allergens.join(", ") : "не указаны в карточке", key: true},
  {
    label: "БЖУ на 100 г",
    value: `Б ${featured.nutrition.protein} · Ж ${featured.nutrition.fat} · У ${featured.nutrition.carbs} · ${featured.nutrition.calories} ккал`,
    key: false,
  },
  {label: "Срок хранения", value: `${featured.shelfLife}, ${featured.storage}`, key: false},
  {label: "Сертификаты", value: featured.certifications.join(" · "), key: true},
];

export const SceneProduct: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(8);
  const frame = useCurrentFrame();
  const portrait = mode === "portrait";
  const enter = useEnter(4);
  const step = Math.min(
    highlights.length - 1,
    Math.floor(
      interpolate(frame, [8, 160], [0, highlights.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );

  return (
    <AbsoluteFill style={{opacity: fade, background: colors.canvas}}>
      <Headline mode={mode}>Состав и важная информация — сразу перед глазами</Headline>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "flex-start", paddingTop: portrait ? 300 : 120}}>
        <div style={{opacity: enter, transform: `scale(${0.96 + enter * 0.04})`}}>
          <StoreChrome width={portrait ? 980 : 1180} height={portrait ? 980 : 680}>
            <div
              style={{
                display: "flex",
                flexDirection: portrait ? "column" : "row",
                gap: 16,
                height: "100%",
                fontFamily: sans,
              }}
            >
              <div
                style={{
                  width: portrait ? "100%" : 360,
                  background: "white",
                  borderRadius: 16,
                  padding: 16,
                  flexShrink: 0,
                }}
              >
                <div style={{fontSize: portrait ? 42 : 56, textAlign: portrait ? "left" : "center"}}>{featured.emoji}</div>
                <div style={{fontFamily: sans, fontWeight: 800, fontSize: 26}}>{featured.name}</div>
                <div style={{color: colors.muted, marginBottom: 10}}>
                  {featured.weight} · {featured.price} ₽
                </div>
                <div
                  style={{
                    display: "inline-block",
                    background: colors.greenSoft,
                    color: colors.greenDeep,
                    fontWeight: 800,
                    padding: "6px 10px",
                    borderRadius: 999,
                    marginBottom: 10,
                  }}
                >
                  без глютена
                </div>
                <div style={{display: "flex", flexWrap: "wrap", gap: 6}}>
                  {featured.certifications.map((c) => (
                    <span
                      key={c}
                      style={{
                        background: c === "без глютена" ? colors.greenSoft : "#F3F4F6",
                        color: c === "без глютена" ? colors.greenDeep : colors.ink,
                        fontSize: 13,
                        fontWeight: 700,
                        padding: "4px 8px",
                        borderRadius: 999,
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 8}}>
                {highlights.map((item, i) => (
                  <div
                    key={item.label}
                    style={{
                      background: i === step ? (item.key ? colors.greenSoft : "white") : "white",
                      border: `2px solid ${i === step ? (item.key ? colors.green : colors.ink) : colors.line}`,
                      borderRadius: 12,
                      padding: portrait ? "12px 14px" : "10px 12px",
                      opacity: i <= step ? 1 : 0.38,
                      transform: `scale(${i === step ? 1.02 : 1})`,
                    }}
                  >
                    <div style={{fontSize: 13, fontWeight: 800, color: i === step && item.key ? colors.greenDeep : colors.ink}}>
                      {item.label}
                    </div>
                    <div style={{fontWeight: 600, fontSize: portrait ? 18 : 16, color: colors.ink}}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </StoreChrome>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
