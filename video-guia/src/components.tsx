import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const C = {
  bg: '#0B1020',
  panel: '#141C33',
  panel2: '#1B2745',
  text: '#E6EDF8',
  muted: '#96A4C0',
  cyan: '#22D3EE',
  green: '#34D399',
  amber: '#FBBF24',
  red: '#F87171',
  purple: '#A78BFA',
};

export const mono: React.CSSProperties = {
  fontFamily: '"SFMono-Regular", Menlo, Monaco, Consolas, "Liberation Mono", monospace',
};

export const Bg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{backgroundColor: C.bg, color: C.text, fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif'}}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage:
          'linear-gradient(rgba(34,211,238,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.045) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    />
    <div
      style={{
        position: 'absolute',
        width: 900,
        height: 900,
        right: -280,
        top: -320,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,211,238,0.14), transparent 70%)',
      }}
    />
    {children}
  </AbsoluteFill>
);

export const Reveal: React.FC<{
  delay?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  y?: number;
}> = ({delay = 0, children, style, y = 26}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - delay, fps, config: {damping: 200, mass: 0.7}});
  return (
    <div style={{opacity: p, transform: `translateY(${(1 - p) * y}px)`, ...style}}>
      {children}
    </div>
  );
};

export const Header: React.FC<{
  n: string;
  kicker: string;
  title: string;
  sub?: string;
  accent?: string;
}> = ({n, kicker, title, sub, accent = C.cyan}) => (
  <div style={{position: 'absolute', top: 78, left: 96, right: 96}}>
    <Reveal delay={0}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <div
          style={{
            ...mono,
            fontSize: 22,
            fontWeight: 700,
            color: C.bg,
            background: accent,
            borderRadius: 8,
            padding: '4px 12px',
          }}
        >
          {n}
        </div>
        <div style={{...mono, fontSize: 20, letterSpacing: 3, color: accent, textTransform: 'uppercase'}}>
          {kicker}
        </div>
      </div>
    </Reveal>
    <Reveal delay={6}>
      <div style={{fontSize: 62, fontWeight: 800, lineHeight: 1.05, marginTop: 18}}>{title}</div>
    </Reveal>
    {sub ? (
      <Reveal delay={12}>
        <div style={{fontSize: 27, color: C.muted, marginTop: 12}}>{sub}</div>
      </Reveal>
    ) : null}
  </div>
);

export const Card: React.FC<{
  title?: string;
  accent?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({title, accent = C.cyan, children, style}) => (
  <div
    style={{
      background: C.panel,
      border: `1px solid ${C.panel2}`,
      borderLeft: `4px solid ${accent}`,
      borderRadius: 14,
      padding: '22px 26px',
      boxShadow: '0 18px 50px rgba(0,0,0,0.28)',
      ...style,
    }}
  >
    {title ? (
      <div style={{fontSize: 24, fontWeight: 700, marginBottom: 14, color: accent}}>{title}</div>
    ) : null}
    {children}
  </div>
);

export const Line: React.FC<{children: React.ReactNode; color?: string; indent?: number}> = ({
  children,
  color = C.text,
  indent = 0,
}) => (
  <div style={{...mono, fontSize: 22, lineHeight: 1.65, color, paddingLeft: indent * 24}}>
    {children}
  </div>
);

export const CodeBlock: React.FC<{
  lines: Array<{text: React.ReactNode; color?: string; indent?: number}>;
  title?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({lines, title, delay = 0, style}) => (
  <Reveal delay={delay} style={style}>
    <div
      style={{
        background: '#080D1B',
        border: `1px solid ${C.panel2}`,
        borderRadius: 14,
        padding: '18px 22px',
        ...mono,
      }}
    >
      {title ? (
        <div style={{fontSize: 17, color: C.muted, marginBottom: 12, letterSpacing: 1}}>{title}</div>
      ) : null}
      {lines.map((l, i) => (
        <Line key={i} color={l.color} indent={l.indent}>
          {l.text}
        </Line>
      ))}
    </div>
  </Reveal>
);

export const Pill: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({
  children,
  color = C.cyan,
  style,
}) => (
  <span
    style={{
      ...mono,
      fontSize: 20,
      color,
      background: `${color}1F`,
      border: `1px solid ${color}55`,
      borderRadius: 999,
      padding: '6px 16px',
      ...style,
    }}
  >
    {children}
  </span>
);

export const FadeEdges: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 10, durationInFrames - 10, durationInFrames],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  return (
    <AbsoluteFill style={{opacity, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', inset: 0}} />
    </AbsoluteFill>
  );
};
