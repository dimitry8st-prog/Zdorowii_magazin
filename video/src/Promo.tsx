import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile} from "remotion";
import {hasAsset, musicVolumeAt, sfxClips, voClips, voDurationFrames, voStartFrame} from "./audio";
import {Subtitles} from "./components/ui";
import {SceneProblem, SceneSolution} from "./scenes/ProblemSolution";
import {SceneProduct} from "./scenes/Product";
import {SceneCta, ScenePurchase, SceneTrust} from "./scenes/PurchaseTrustCta";
import {LayoutMode, scenes, toFrames} from "./theme";

export const Promo: React.FC<{mode: LayoutMode}> = ({mode}) => {
  const overlap = 8;
  const hold = (from: number, duration: number, last = false) => ({
    from: toFrames(from),
    durationInFrames: toFrames(duration) + (last ? 0 : overlap),
  });

  const a = hold(scenes.problem.from, scenes.problem.duration);
  const b = hold(scenes.solution.from, scenes.solution.duration);
  const c = hold(scenes.product.from, scenes.product.duration);
  const d = hold(scenes.purchase.from, scenes.purchase.duration);
  const e = hold(scenes.trust.from, scenes.trust.duration);
  const f = hold(scenes.cta.from, scenes.cta.duration, true);

  return (
    <AbsoluteFill style={{background: "#F5F7F6"}}>
      <Sequence from={a.from} durationInFrames={a.durationInFrames} name="Problem">
        <SceneProblem mode={mode} />
      </Sequence>
      <Sequence from={b.from} durationInFrames={b.durationInFrames} name="Solution">
        <SceneSolution mode={mode} />
      </Sequence>
      <Sequence from={c.from} durationInFrames={c.durationInFrames} name="Product">
        <SceneProduct mode={mode} />
      </Sequence>
      <Sequence from={d.from} durationInFrames={d.durationInFrames} name="Purchase">
        <ScenePurchase mode={mode} />
      </Sequence>
      <Sequence from={e.from} durationInFrames={e.durationInFrames} name="Trust">
        <SceneTrust mode={mode} />
      </Sequence>
      <Sequence from={f.from} durationInFrames={f.durationInFrames} name="CTA">
        <SceneCta mode={mode} />
      </Sequence>
      <Subtitles mode={mode} />
      {hasAsset("music/biobalance-bed.wav") ? (
        <Audio src={staticFile("music/biobalance-bed.wav")} volume={musicVolumeAt} />
      ) : null}
      {voClips.map((clip) =>
        hasAsset(clip.file) ? (
          <Sequence key={clip.id} from={voStartFrame(clip.from)} durationInFrames={voDurationFrames(clip.duration)} name={`vo-${clip.id}`}>
            <Audio src={staticFile(clip.file)} volume={0.9} />
          </Sequence>
        ) : null,
      )}
      {sfxClips.map((clip) =>
        hasAsset(clip.file) ? (
          <Sequence key={clip.id} from={voStartFrame(clip.from)} durationInFrames={20} name={`sfx-${clip.id}`}>
            <Audio src={staticFile(clip.file)} volume={clip.volume} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};

export const LandscapePromo: React.FC = () => <Promo mode="landscape" />;
export const PortraitPromo: React.FC = () => <Promo mode="portrait" />;
