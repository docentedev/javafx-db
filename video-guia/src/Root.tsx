import React from 'react';
import {Composition} from 'remotion';
import {SCENES} from './Scenes';
import {GuiaVideo} from './Video';

const total = SCENES.reduce((acc, s) => acc + s.duration, 0);

export const RemotionRoot: React.FC = () => (
  <Composition
    id="GuiaDB"
    component={GuiaVideo}
    durationInFrames={total}
    fps={30}
    width={1920}
    height={1080}
  />
);
