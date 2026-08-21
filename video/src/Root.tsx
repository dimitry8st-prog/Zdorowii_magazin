import React from "react";
import {Composition} from "remotion";
import {loadFont as loadInter} from "@remotion/google-fonts/Inter";
import {loadFont as loadSerif} from "@remotion/google-fonts/PTSerif";
import {LandscapePromo, PortraitPromo} from "./Promo";
import {durationInFrames, fps} from "./theme";

loadInter("normal", {
  weights: ["600", "700", "800"],
  subsets: ["cyrillic", "latin"],
  ignoreTooManyRequestsWarning: true,
});
loadSerif("normal", {
  weights: ["700"],
  subsets: ["cyrillic", "latin"],
  ignoreTooManyRequestsWarning: true,
});

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="BioBalancePromo"
      component={LandscapePromo}
      durationInFrames={durationInFrames}
      fps={fps}
      width={1920}
      height={1080}
    />
    <Composition
      id="BioBalancePromoVertical"
      component={PortraitPromo}
      durationInFrames={durationInFrames}
      fps={fps}
      width={1080}
      height={1920}
    />
  </>
);
