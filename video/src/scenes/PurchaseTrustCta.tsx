import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Headline, Logo, StoreChrome, useEnter, useFadeIn, sans} from "../components/ui";
import {featured} from "../data";
import {colors, LayoutMode} from "../theme";

export const ScenePurchase: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(8);
  const frame = useCurrentFrame();
  const portrait = mode === "portrait";
  const clicked = interpolate(frame, [16, 26], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const added = interpolate(frame, [28, 42], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const checkout = interpolate(frame, [90, 130], [0, 2], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const enter = useEnter(3);
  const step = checkout < 1 ? 0 : checkout < 1.6 ? 1 : 2;
  const steps = ["Контакты", "Доставка", "Подтверждение"];
  const cartCount = added > 0.5 ? 1 : 0;

  return (
    <AbsoluteFill style={{opacity: fade, background: colors.canvas}}>
      <Headline mode={mode}>Выбрали. Проверили. Заказали.</Headline>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "flex-start", paddingTop: portrait ? 300 : 120}}>
        <div style={{opacity: enter}}>
          <StoreChrome width={portrait ? 980 : 1180} height={portrait ? 980 : 680} cartCount={cartCount}>
            <div style={{display: "flex", flexDirection: portrait ? "column" : "row", gap: 16, height: "100%"}}>
              <div style={{flex: 1, background: "white", borderRadius: 16, padding: 18}}>
                <div style={{fontSize: 42}}>{featured.emoji}</div>
                <div style={{fontWeight: 800, fontSize: 24, fontFamily: sans}}>{featured.name}</div>
                <div style={{color: colors.muted, marginBottom: 8}}>
                  {featured.weight} · {featured.price} ₽
                </div>
                <div style={{color: colors.greenDeep, fontWeight: 800, marginBottom: 12, fontFamily: sans}}>без глютена</div>
                <div
                  style={{
                    background: colors.green,
                    color: "white",
                    fontWeight: 800,
                    fontSize: 22,
                    textAlign: "center",
                    padding: "14px 18px",
                    borderRadius: 12,
                    transform: `scale(${1 - clicked * 0.06})`,
                    boxShadow: "0 8px 18px rgba(76,175,80,0.28)",
                    fontFamily: sans,
                  }}
                >
                  В корзину
                </div>
                <div
                  style={{
                    marginTop: 14,
                    opacity: added,
                    background: colors.greenSoft,
                    color: colors.greenDeep,
                    fontWeight: 800,
                    padding: "10px 12px",
                    borderRadius: 10,
                    fontFamily: sans,
                  }}
                >
                  Добавлено в корзину
                </div>
              </div>
              <div style={{width: portrait ? "100%" : 420, background: "white", borderRadius: 16, padding: 16, fontFamily: sans}}>
                <div style={{fontWeight: 800, marginBottom: 10}}>Оформление заказа</div>
                <div style={{display: "flex", justifyContent: "space-between", marginBottom: 14, opacity: added}}>
                  <span>{featured.name}</span>
                  <strong>{featured.price} ₽</strong>
                </div>
                <div style={{display: "flex", gap: 8, marginBottom: 16}}>
                  {steps.map((label, i) => (
                    <div
                      key={label}
                      style={{
                        flex: 1,
                        textAlign: "center",
                        fontSize: 12,
                        fontWeight: 800,
                        padding: "8px 6px",
                        borderRadius: 10,
                        background: i <= step ? colors.greenSoft : colors.canvas,
                        color: i <= step ? colors.greenDeep : colors.muted,
                        transform: `scale(${i === step ? 1.04 : 1})`,
                      }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    background: step === 2 ? colors.green : colors.ink,
                    color: "white",
                    textAlign: "center",
                    fontWeight: 800,
                    padding: "12px 10px",
                    borderRadius: 10,
                  }}
                >
                  {step === 2 ? "Заказ оформлен" : "Оформить заказ"}
                </div>
              </div>
            </div>
          </StoreChrome>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const SceneTrust: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(8);
  const portrait = mode === "portrait";
  const items = [
    {title: "Состав", text: "Ингредиенты сразу в карточке товара"},
    {title: "Аллергены", text: "Маркировка без скрытых формулировок"},
    {title: "БЖУ", text: "Белки, жиры, углеводы и калории"},
    {title: "Сертификаты", text: "Только данные из карточки товара"},
  ];
  const enter0 = useEnter(6);
  const enter1 = useEnter(12);
  const enter2 = useEnter(18);
  const enter3 = useEnter(24);
  const enters = [enter0, enter1, enter2, enter3];

  return (
    <AbsoluteFill style={{opacity: fade, background: colors.canvas}}>
      <Headline mode={mode}>Осознанный выбор без лишних сомнений</Headline>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingTop: portrait ? 300 : 120,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: portrait ? "1fr" : "1fr 1fr",
            gap: 16,
            width: portrait ? 860 : 1100,
          }}
        >
          {items.map((item, i) => {
            const enter = enters[i];
            return (
              <div
                key={item.title}
                style={{
                  background: "white",
                  borderRadius: 18,
                  padding: portrait ? 24 : 22,
                  opacity: enter,
                  transform: `translateY(${(1 - enter) * 16}px)`,
                  boxShadow: "0 12px 30px rgba(31,41,55,0.08)",
                  fontFamily: sans,
                }}
              >
                <div style={{fontWeight: 800, fontSize: portrait ? 28 : 24, color: colors.greenDeep}}>{item.title}</div>
                <div style={{color: colors.muted, marginTop: 6, fontSize: portrait ? 22 : 16}}>{item.text}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const SceneCta: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(10);
  const enter = useEnter(4);
  const btn = useEnter(14);
  const frame = useCurrentFrame();
  const portrait = mode === "portrait";
  const pulse = 1 + Math.sin((frame / 30) * Math.PI * 2 * 0.85) * 0.045 * btn;

  return (
    <AbsoluteFill style={{opacity: fade, background: colors.canvas}}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
          opacity: enter,
          transform: `scale(${0.96 + enter * 0.04})`,
          padding: portrait ? "0 48px" : "0 64px",
        }}
      >
        <Logo size="lg" />
        <div
          style={{
            fontFamily: sans,
            color: colors.ink,
            fontWeight: 800,
            fontSize: portrait ? 48 : 56,
            textAlign: "center",
            maxWidth: portrait ? 900 : 1400,
            lineHeight: 1.15,
          }}
        >
          Без глютена. С понятным составом.
        </div>
        <div
          style={{
            opacity: btn,
            transform: `scale(${pulse})`,
            background: colors.green,
            color: "white",
            fontWeight: 800,
            fontSize: portrait ? 30 : 28,
            padding: "16px 34px",
            borderRadius: 16,
            boxShadow: "0 12px 28px rgba(76,175,80,0.32)",
          }}
        >
          Перейти в каталог
        </div>
        <div
          style={{
            maxWidth: portrait ? 820 : 920,
            textAlign: "center",
            color: colors.muted,
            fontWeight: 600,
            fontSize: portrait ? 18 : 16,
            fontFamily: sans,
            lineHeight: 1.35,
            paddingBottom: portrait ? 24 : 0,
          }}
        >
          При целиакии проверяйте сертификацию и риск перекрёстного загрязнения.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
