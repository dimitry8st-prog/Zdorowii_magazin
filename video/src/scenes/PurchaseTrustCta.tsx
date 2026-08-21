import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Caption, Headline, Logo, StoreChrome, useEnter, useFadeIn, sans} from "../components/ui";
import {featured, promo} from "../data";
import {colors, LayoutMode} from "../theme";

export const ScenePurchase: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(8);
  const frame = useCurrentFrame();
  const portrait = mode === "portrait";
  const clicked = interpolate(frame, [18, 28], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const added = interpolate(frame, [32, 44], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const promoOn = interpolate(frame, [70, 86], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const ordered = interpolate(frame, [120, 140], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const enter = useEnter(3);
  const subtotal = featured.price;
  const discount = Math.round(subtotal * 0.15);
  const total = subtotal - discount;

  return (
    <AbsoluteFill style={{opacity: fade, background: colors.canvas}}>
      <Headline mode={mode}>Выбрали. Проверили. Заказали.</Headline>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", paddingTop: portrait ? 180 : 110}}>
        <div style={{opacity: enter}}>
          <StoreChrome width={portrait ? 980 : 1180} height={portrait ? 980 : 640}>
            <div style={{display: "flex", gap: 16, height: "100%"}}>
              <div style={{flex: 1, background: "white", borderRadius: 16, padding: 18, position: "relative"}}>
                <div style={{fontSize: 42}}>{featured.emoji}</div>
                <div style={{fontWeight: 800, fontSize: 24, fontFamily: sans}}>{featured.name}</div>
                <div style={{color: colors.muted, marginBottom: 8}}>{featured.weight} · {featured.price} ₽</div>
                <div style={{color: colors.green, fontWeight: 800, marginBottom: 12, fontFamily: sans}}>без глютена</div>
                <div
                  style={{
                    background: colors.orange,
                    color: "white",
                    fontWeight: 800,
                    fontSize: 22,
                    textAlign: "center",
                    padding: "14px 18px",
                    borderRadius: 12,
                    transform: `scale(${1 - clicked * 0.06})`,
                    boxShadow: "0 8px 18px rgba(244,124,32,0.35)",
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
                    color: colors.green,
                    fontWeight: 800,
                    padding: "10px 12px",
                    borderRadius: 10,
                    fontFamily: sans,
                  }}
                >
                  ✓ Добавлено в корзину
                </div>
              </div>
              <div style={{width: portrait ? 400 : 420, background: "white", borderRadius: 16, padding: 16, fontFamily: sans}}>
                <div style={{fontWeight: 800, marginBottom: 10}}>Корзина</div>
                <div style={{display: "flex", justifyContent: "space-between", marginBottom: 12}}>
                  <span>{featured.name}</span>
                  <strong>{featured.price} ₽</strong>
                </div>
                <div
                  style={{
                    border: `1px dashed ${promoOn > 0.5 ? colors.green : colors.line}`,
                    background: promoOn > 0.5 ? colors.greenSoft : colors.canvas,
                    borderRadius: 10,
                    padding: 10,
                    marginBottom: 12,
                  }}
                >
                  {promoOn > 0.5 ? (
                    <span style={{color: colors.green, fontWeight: 800}}>{promo.code} — {promo.label}</span>
                  ) : (
                    <span style={{color: colors.muted}}>Промокод</span>
                  )}
                </div>
                <div style={{display: "flex", justifyContent: "space-between", color: colors.muted}}>
                  <span>Скидка</span>
                  <span>{promoOn > 0.5 ? `−${discount} ₽` : "0 ₽"}</span>
                </div>
                <div style={{display: "flex", justifyContent: "space-between", fontWeight: 800, margin: "8px 0 14px"}}>
                  <span>Итого</span>
                  <span>{promoOn > 0.5 ? total : subtotal} ₽</span>
                </div>
                <div
                  style={{
                    background: ordered > 0.4 ? colors.green : colors.navy,
                    color: "white",
                    textAlign: "center",
                    fontWeight: 800,
                    padding: "12px 10px",
                    borderRadius: 10,
                  }}
                >
                  {ordered > 0.4 ? "Заказ оформлен" : "Оформить заказ"}
                </div>
              </div>
            </div>
          </StoreChrome>
        </div>
      </AbsoluteFill>
      <Caption mode={mode} delay={6} text="Добавляйте подходящие товары в корзину и оформляйте заказ за несколько шагов." />
    </AbsoluteFill>
  );
};

export const SceneTrust: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(8);
  const portrait = mode === "portrait";
  const items = [
    {icon: "🔎", title: "Удобный фильтр", text: "Особенность «Без глютена» в каталоге"},
    {icon: "🍃", title: "Прозрачный состав", text: "Ингредиенты, аллергены и БЖУ в карточке"},
    {icon: "🚚", title: "Быстрая доставка", text: "Доставим за 1-2 дня по Москве и МО"},
  ];
  return (
    <AbsoluteFill style={{opacity: fade, background: colors.canvas}}>
      <Headline mode={mode}>Осознанный выбор без лишних сомнений</Headline>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingTop: portrait ? 200 : 140,
          flexDirection: portrait ? "column" : "row",
          gap: 20,
        }}
      >
        {items.map((item, i) => {
          const enter = useEnter(6 + i * 8);
          return (
            <div
              key={item.title}
              style={{
                width: portrait ? 860 : 360,
                background: "white",
                borderRadius: 18,
                padding: 22,
                opacity: enter,
                transform: `translateY(${(1 - enter) * 16}px)`,
                boxShadow: "0 12px 30px rgba(18,59,109,0.08)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <div style={{fontSize: 36, marginBottom: 8}}>{item.icon}</div>
              <div style={{fontWeight: 800, fontSize: portrait ? 28 : 22, color: colors.navy}}>{item.title}</div>
              <div style={{color: colors.muted, marginTop: 6, fontSize: portrait ? 22 : 16}}>{item.text}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: mode === "portrait" ? 48 : 80,
          right: mode === "portrait" ? 48 : 80,
          bottom: mode === "portrait" ? 220 : 150,
          textAlign: "center",
          color: colors.navy,
          fontWeight: 700,
          fontSize: mode === "portrait" ? 22 : 18,
          fontFamily: "Inter, sans-serif",
          lineHeight: 1.3,
        }}
      >
        При целиакии проверяйте сертификацию и риск перекрёстного загрязнения.
      </div>
      <Caption mode={mode} delay={6} text="Понятная информация помогает выбирать внимательнее и увереннее." />
    </AbsoluteFill>
  );
};

export const SceneCta: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const fade = useFadeIn(10);
  const enter = useEnter(4);
  const btn = useEnter(16);
  const portrait = mode === "portrait";
  return (
    <AbsoluteFill style={{opacity: fade}}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(900px 520px at 50% 20%, #1A4F8C 0%, ${colors.navy} 62%)`,
        }}
      />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          opacity: enter,
          transform: `scale(${0.94 + enter * 0.06})`,
        }}
      >
        <Logo size="lg" light />
        <div
          style={{
            fontFamily: "\"PT Serif\", Georgia, serif",
            color: "white",
            fontWeight: 700,
            fontSize: portrait ? 52 : 58,
            textAlign: "center",
            maxWidth: portrait ? 900 : 1400,
            lineHeight: 1.15,
            padding: "0 32px",
          }}
        >
          Без глютена. С понятным составом.
        </div>
        <div style={{display: "flex", gap: 12, marginTop: 4}}>
          {[
            {emoji: "💪", name: "Протеин"},
            {emoji: "💊", name: "Коллаген"},
          ].map((item) => (
            <div
              key={item.name}
              style={{
                background: "rgba(255,255,255,0.12)",
                borderRadius: 12,
                padding: "8px 14px",
                color: "white",
                fontWeight: 700,
                fontSize: 16,
              }}
            >
              {item.emoji} {item.name}
              <span style={{display: "block", color: "#A7F3D0", fontSize: 12}}>без глютена</span>
            </div>
          ))}
        </div>
        <div style={{color: "rgba(255,255,255,0.88)", fontSize: portrait ? 28 : 26, fontWeight: 700}}>
          Скидка 15% на первый заказ
        </div>
        <div
          style={{
            background: "rgba(255,255,255,0.12)",
            color: "white",
            fontWeight: 800,
            letterSpacing: "0.08em",
            padding: "10px 18px",
            borderRadius: 12,
            fontSize: portrait ? 28 : 24,
            border: "1px solid rgba(255,255,255,0.25)",
          }}
        >
          HEALTHY15
        </div>
        <div
          style={{
            opacity: btn,
            background: colors.orange,
            color: "white",
            fontWeight: 800,
            fontSize: portrait ? 30 : 28,
            padding: "16px 34px",
            borderRadius: 14,
            boxShadow: "0 12px 28px rgba(244,124,32,0.35)",
          }}
        >
          Найти безглютеновые продукты
        </div>
      </AbsoluteFill>
      <Caption mode={mode} delay={8} text="BioBalance Store. Без глютена, с понятным составом. Выбирайте осознанно." />
    </AbsoluteFill>
  );
};
