import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Caption, Headline, StoreChrome, useEnter, useFadeIn, sans, serif} from "../components/ui";
import {featured} from "../data";
import {colors, LayoutMode} from "../theme";

const highlights = [
  {label: "Состав", value: featured.ingredients, green: false},
  {label: "Маркировка", value: "без глютена", green: true},
  {label: "Аллергены", value: featured.allergens.length ? featured.allergens.join(", ") : "нет", green: true},
  {
    label: "БЖУ на 100 г",
    value: `Б ${featured.nutrition.protein} · Ж ${featured.nutrition.fat} · У ${featured.nutrition.carbs} · ${featured.nutrition.calories} ккал`,
    green: false,
  },
  {label: "Срок годности и хранение", value: `${featured.shelfLife}, ${featured.storage}`, green: false},
  {label: "Сертификаты", value: featured.certifications.join(" · "), green: true},
];

export const SceneProduct: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(8);
  const frame = useCurrentFrame();
  const portrait = mode === "portrait";
  const enter = useEnter(4);
  const step = Math.min(
    highlights.length - 1,
    Math.floor(
      interpolate(frame, [10, 165], [0, highlights.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );

  return (
    <AbsoluteFill style={{opacity: fade, background: colors.canvas}}>
      <Headline mode={mode}>Состав и важная информация — сразу перед глазами</Headline>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", paddingTop: portrait ? 200 : 130}}>
        <div style={{opacity: enter, transform: `scale(${0.96 + enter * 0.04})`}}>
          <StoreChrome width={portrait ? 980 : 1100} height={portrait ? 920 : 640}>
            <div style={{display: "flex", gap: 18, height: "100%", fontFamily: sans}}>
              <div style={{width: portrait ? 360 : 380, background: "white", borderRadius: 16, padding: 16}}>
                <div style={{fontSize: 56, textAlign: "center"}}>{featured.emoji}</div>
                <div style={{fontFamily: serif, fontWeight: 700, fontSize: 26}}>{featured.name}</div>
                <div style={{color: colors.muted, marginBottom: 10}}>
                  {featured.weight} · {featured.price} ₽
                </div>
                <div
                  style={{
                    display: "inline-block",
                    background: colors.greenSoft,
                    color: colors.green,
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
                        background: c === "без глютена" ? colors.greenSoft : "#EEF2FF",
                        color: c === "без глютена" ? colors.green : colors.navy,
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
                      background: i === step ? (item.green ? colors.greenSoft : "white") : "white",
                      border: `2px solid ${i === step ? (item.green ? colors.green : colors.navy) : colors.line}`,
                      borderRadius: 12,
                      padding: "10px 12px",
                      opacity: i === step ? 1 : 0.45,
                      transform: `scale(${i === step ? 1.02 : 1})`,
                    }}
                  >
                    <div style={{fontSize: 13, fontWeight: 800, color: i === step && item.green ? colors.green : colors.navy}}>
                      {item.label}
                    </div>
                    <div style={{fontWeight: 600, fontSize: 16}}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </StoreChrome>
        </div>
      </AbsoluteFill>
      <Caption mode={mode} delay={6} text="Проверяйте состав, аллергены, пищевую ценность и сведения производителя." />
    </AbsoluteFill>
  );
};
