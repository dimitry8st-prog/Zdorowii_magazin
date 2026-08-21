import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const colors = {blue: '#123B6D', blueLight: '#EAF2F9', orange: '#F47C20', green: '#2E9B63', cream: '#F7F9FC', ink: '#1F2937'};

const scenes = [
  {from: 0, duration: 120, eyebrow: 'ПИТАНИЕ БЕЗ ГЛЮТЕНА', title: 'Сложно найти подходящий продукт?', text: 'Составы, маркировки и ограничения часто приходится проверять вручную.'},
  {from: 120, duration: 120, eyebrow: 'BIOBALANCE STORE', title: 'Нужные продукты — в одном каталоге', text: 'Включите фильтр «Без глютена» и сократите время поиска.'},
  {from: 240, duration: 180, eyebrow: 'ВСЁ ВАЖНОЕ ПЕРЕД ГЛАЗАМИ', title: 'Проверяйте до покупки', text: 'Состав • аллергены • БЖУ • сведения производителя'},
  {from: 420, duration: 180, eyebrow: 'ТРИ ПРОСТЫХ ШАГА', title: 'Выбрали. Проверили. Заказали.', text: 'Добавьте товары в корзину и оформите заказ без лишних действий.'},
  {from: 600, duration: 120, eyebrow: 'ОСОЗНАННЫЙ ВЫБОР', title: 'Понятная информация — больше уверенности', text: 'Удобный фильтр • прозрачный состав • доставка'},
  {from: 720, duration: 180, eyebrow: 'СКИДКА 15% • HEALTHY15', title: 'Без глютена. С понятным составом.', text: 'BioBalance Store'},
];

const ProductCards: React.FC<{vertical: boolean}> = ({vertical}) => (
  <div style={{display: 'flex', gap: vertical ? 18 : 24, justifyContent: 'center', marginTop: vertical ? 48 : 38, flexWrap: 'wrap'}}>
    {[
      ['🥣', 'Гранола', 'Без глютена'],
      ['🍪', 'Полезный снек', 'Состав указан'],
      ['🌱', 'Растительный продукт', 'Аллергены отмечены'],
    ].map(([emoji, name, badge]) => (
      <div key={name} style={{width: vertical ? 280 : 300, borderRadius: 26, padding: 22, background: '#fff', boxShadow: '0 18px 55px rgba(18,59,109,.12)', textAlign: 'left'}}>
        <div style={{height: 150, borderRadius: 20, background: colors.blueLight, display: 'grid', placeItems: 'center', fontSize: 72}}>{emoji}</div>
        <div style={{fontSize: 24, fontWeight: 750, color: colors.ink, marginTop: 16}}>{name}</div>
        <div style={{display: 'inline-block', marginTop: 10, borderRadius: 999, padding: '8px 13px', background: '#E7F5EE', color: colors.green, fontWeight: 750, fontSize: 16}}>{badge}</div>
      </div>
    ))}
  </div>
);

const Scene: React.FC<{scene: typeof scenes[number]; index: number}> = ({scene, index}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const vertical = height > width;
  const entrance = spring({frame, fps, config: {damping: 16, stiffness: 110}});
  const exit = interpolate(frame, [scene.duration - 18, scene.duration], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const final = index === scenes.length - 1;

  return (
    <AbsoluteFill style={{background: final ? `linear-gradient(145deg, ${colors.blue}, #1F5B94)` : index % 2 === 0 ? colors.cream : '#fff', color: final ? '#fff' : colors.ink, fontFamily: 'Inter, Arial, sans-serif', overflow: 'hidden'}}>
      <div style={{position: 'absolute', width: vertical ? 620 : 760, height: vertical ? 620 : 760, borderRadius: '50%', background: index % 2 === 0 ? `${colors.orange}16` : `${colors.green}14`, right: vertical ? -330 : -240, top: vertical ? 120 : -300}} />
      <div style={{height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: vertical ? '120px 76px' : '90px 150px', textAlign: vertical ? 'center' : 'left', opacity: exit, transform: `scale(${interpolate(entrance, [0, 1], [0.94, 1])}) translateY(${interpolate(entrance, [0, 1], [32, 0])}px)`}}>
        <div style={{fontSize: vertical ? 26 : 24, letterSpacing: 3, fontWeight: 800, color: final ? '#FFD2AE' : index % 2 === 0 ? colors.orange : colors.green, marginBottom: 26}}>{scene.eyebrow}</div>
        <div style={{fontSize: vertical ? 86 : 78, lineHeight: 1.04, letterSpacing: -3, fontWeight: 850, maxWidth: vertical ? 930 : 1250, margin: vertical ? '0 auto' : 0}}>{scene.title}</div>
        <div style={{fontSize: vertical ? 35 : 34, lineHeight: 1.35, maxWidth: vertical ? 900 : 1080, margin: vertical ? '34px auto 0' : '30px 0 0', color: final ? '#D9E9F7' : '#5B6470'}}>{scene.text}</div>
        {index === 2 && <ProductCards vertical={vertical} />}
        {index === 3 && <div style={{marginTop: 44, display: 'inline-flex', alignSelf: vertical ? 'center' : 'flex-start', borderRadius: 18, padding: '20px 34px', background: colors.orange, color: '#fff', fontSize: 28, fontWeight: 800, boxShadow: '0 18px 45px rgba(244,124,32,.28)'}}>Добавить в корзину</div>}
        {index === 4 && <div style={{marginTop: 42, padding: '20px 26px', borderRadius: 18, background: '#FFF6ED', color: '#8A4514', fontSize: vertical ? 23 : 21, maxWidth: 1000, alignSelf: vertical ? 'center' : 'flex-start'}}>При целиакии проверяйте сертификацию и риск перекрёстного загрязнения.</div>}
        {final && <div style={{marginTop: 48, display: 'inline-flex', alignSelf: vertical ? 'center' : 'flex-start', borderRadius: 18, padding: '22px 38px', background: colors.orange, color: '#fff', fontSize: vertical ? 30 : 28, fontWeight: 850}}>Найти безглютеновые продукты</div>}
      </div>
    </AbsoluteFill>
  );
};

export const GlutenFreeAd: React.FC = () => {
  const frame = useCurrentFrame();
  const musicVolume = frame < 25 ? interpolate(frame, [0, 25], [0, 0.11]) : frame > 850 ? interpolate(frame, [850, 899], [0.11, 0]) : 0.11;
  return (
    <AbsoluteFill>
      {scenes.map((scene, index) => <Sequence key={scene.from} from={scene.from} durationInFrames={scene.duration} premountFor={30}><Scene scene={scene} index={index} /></Sequence>)}
      <Audio src={staticFile('video/music.mp3')} volume={musicVolume} />
      <Audio src={staticFile('video/voiceover.mp3')} volume={1} />
    </AbsoluteFill>
  );
};