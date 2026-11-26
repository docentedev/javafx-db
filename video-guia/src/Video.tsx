import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bg, C, mono} from './components';
import {SCENES} from './Scenes';

const SceneFade: React.FC<{duration: number; children: React.ReactNode}> = ({duration, children}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 9, duration - 9, duration], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

export const GuiaVideo: React.FC = () => {
  const {durationInFrames} = useVideoConfig();
  const frame = useCurrentFrame();

  let cursor = 0;
  const sequences = SCENES.map((scene, index) => {
    const from = cursor;
    cursor += scene.duration;
    const audio = `${String(index + 1).padStart(2, '0')}.mp3`;
    return (
      <Sequence key={scene.name} from={from} durationInFrames={scene.duration} name={scene.name}>
        <Audio
          src={staticFile(`audio/${audio}`)}
          volume={(f) =>
            interpolate(
              f,
              [0, 12, scene.duration - 12, scene.duration],
              [0, 1, 1, 0],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
            )
          }
        />
        <SceneFade duration={scene.duration}>
          <scene.Component />
        </SceneFade>
      </Sequence>
    );
  });

  const progress = (frame / durationInFrames) * 100;

  return (
    <Bg>
      {sequences}
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          height: 8,
          width: `${progress}%`,
          background: `linear-gradient(90deg, ${C.cyan}, ${C.green})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 40,
          bottom: 26,
          ...mono,
          fontSize: 18,
          color: C.muted,
          opacity: 0.7,
        }}
      >
        DB MUSICAL · GUIA
      </div>
    </Bg>
  );
};
