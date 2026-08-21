import React from 'react';
import {Composition} from 'remotion';
import {GlutenFreeAd} from './GlutenFreeAd';

const common = {component: GlutenFreeAd, durationInFrames: 900, fps: 30};

export const VideoRoot: React.FC = () => (
  <>
    <Composition id="GlutenFreeAdWide" {...common} width={1920} height={1080} />
    <Composition id="GlutenFreeAdVertical" {...common} width={1080} height={1920} />
  </>
);