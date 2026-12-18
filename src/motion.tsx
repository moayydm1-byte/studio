import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {upbeatBeats} from "./beats";

// Motion helpers for the studio. Techniques are our own implementations,
// inspired by public shot-recipe ideas (blur-slide titles, gradient sweeps,
// beat-synced type) such as those catalogued by video-shotcraft (Apache-2.0).

/** 0..1 pulse that peaks on each music beat (librosa-detected). */
export const useBeatPulse = (beats: number[] = upbeatBeats): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  let pulse = 0;
  for (const b of beats) {
    const d = t - b;
    if (d >= 0 && d < 0.28) pulse = Math.max(pulse, 1 - d / 0.28);
    if (b > t) break;
  }
  return pulse;
};

/** Title words rise in with blur + offset converging on one ease. */
export const BlurSlide: React.FC<{text: string; style?: React.CSSProperties;
  delay?: number}> = ({text, style, delay = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(" ");
  return (
    <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center",
      columnGap: "0.28em", direction: "rtl", ...style}}>
      {words.map((w, i) => {
        const p = spring({frame: frame - delay - i * 5, fps,
          config: {damping: 18, stiffness: 90}});
        return (
          <span key={i} style={{display: "inline-block", opacity: p,
            transform: `translateY(${(1 - p) * 46}px)`,
            filter: `blur(${(1 - p) * 14}px)`}}>{w}</span>
        );
      })}
    </div>
  );
};

/** Gold light sweeping across text, glow decaying behind the wavefront. */
export const GradientSweep: React.FC<{text: string; style?: React.CSSProperties;
  delay?: number}> = ({text, style, delay = 10}) => {
  const frame = useCurrentFrame();
  const pos = interpolate(frame, [delay, delay + 55], [130, -30],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <div style={{direction: "rtl", backgroundImage:
      `linear-gradient(100deg, #ffffff ${pos - 26}%, #eec98c ${pos}%, #ffffff ${pos + 26}%)`,
      WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
      ...style}}>{text}</div>
  );
};

/** Wrapper that gently scales its children on every music beat. */
export const BeatPulse: React.FC<{children: React.ReactNode; amount?: number;
  style?: React.CSSProperties}> = ({children, amount = 0.035, style}) => {
  const pulse = useBeatPulse();
  return (
    <div style={{transform: `scale(${1 + pulse * amount})`, ...style}}>{children}</div>
  );
};
