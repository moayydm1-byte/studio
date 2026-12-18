import React from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig, Easing} from "remotion";
import {serviceVideo} from "./data";
import {cairo} from "./fonts";
const GOLD = "#eec98c";

const Glow: React.FC = () => {
  const frame = useCurrentFrame();
  const x = 540 + Math.sin(frame / 55) * 260;
  const y = 620 + Math.cos(frame / 70) * 300;
  return (
    <AbsoluteFill style={{background: "#070b1a"}}>
      <div style={{position: "absolute", left: x - 460, top: y - 460, width: 920, height: 920,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(238,201,140,0.30) 0%, rgba(70,90,180,0.20) 45%, rgba(0,0,0,0) 70%)"}} />
      <div style={{position: "absolute", left: -220, bottom: -320, width: 760, height: 760,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(56,120,220,0.35) 0%, rgba(0,0,0,0) 68%)"}} />
    </AbsoluteFill>
  );
};

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame, fps, config: {damping: 15, stiffness: 80}});
  const out = interpolate(frame, [105, 120], [1, 0], {extrapolateLeft: "clamp"});
  return (
    <AbsoluteFill style={{opacity: out, justifyContent: "center", alignItems: "center",
      textAlign: "center", padding: 80, direction: "rtl"}}>
      <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 118, color: "#ffffff",
        transform: `translateY(${(1 - p) * 70}px)`, opacity: p,
        textShadow: "0 0 44px rgba(238,201,140,0.45)"}}>{serviceVideo.brand}</div>
      <div style={{width: interpolate(frame, [18, 48], [0, 340], {extrapolateRight: "clamp"}),
        height: 5, background: GOLD, borderRadius: 3, margin: "36px 0",
        boxShadow: "0 0 22px rgba(238,201,140,0.8)"}} />
      <div style={{fontFamily: cairo, fontWeight: 700, fontSize: 54, color: GOLD,
        opacity: interpolate(frame, [30, 58], [0, 1], {extrapolateRight: "clamp"})}}>
        {serviceVideo.tagline}</div>
    </AbsoluteFill>
  );
};

const Point: React.FC<{title: string; text: string; index: number}> = ({title, text, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame, fps, config: {damping: 16, stiffness: 85}});
  const out = interpolate(frame, [100, 115], [1, 0], {extrapolateLeft: "clamp"});
  return (
    <AbsoluteFill style={{opacity: out, justifyContent: "center", alignItems: "center",
      textAlign: "center", padding: 90, direction: "rtl"}}>
      <div style={{width: 130, height: 130, borderRadius: "50%",
        border: `4px solid ${GOLD}`, display: "flex", justifyContent: "center",
        alignItems: "center", fontFamily: cairo, fontWeight: 900, fontSize: 64,
        color: GOLD, transform: `scale(${0.6 + p * 0.4})`,
        boxShadow: "0 0 36px rgba(238,201,140,0.45)", background: "rgba(10,14,32,0.55)"}}>
        {index + 1}</div>
      <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 92, color: "#ffffff",
        marginTop: 54, transform: `translateY(${(1 - p) * 60}px)`, opacity: p}}>
        {title}</div>
      <div style={{fontFamily: cairo, fontSize: 50, lineHeight: 1.65, color: "#d7deef",
        marginTop: 26, opacity: interpolate(frame, [24, 52], [0, 1],
          {extrapolateRight: "clamp"})}}>{text}</div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame, fps, config: {damping: 14, stiffness: 75}});
  const pulse = 1 + Math.sin(frame / 9) * 0.025;
  return (
    <AbsoluteFill style={{justifyContent: "center", alignItems: "center",
      textAlign: "center", padding: 80, direction: "rtl"}}>
      <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 84, lineHeight: 1.5,
        color: "#ffffff", opacity: p, transform: `translateY(${(1 - p) * 60}px)`}}>
        {serviceVideo.cta}</div>
      <div style={{marginTop: 60, padding: "26px 64px", borderRadius: 999,
        background: GOLD, color: "#1a1408", fontFamily: cairo, fontWeight: 900,
        fontSize: 52, transform: `scale(${pulse})`,
        boxShadow: "0 0 44px rgba(238,201,140,0.65)",
        opacity: interpolate(frame, [26, 52], [0, 1], {extrapolateRight: "clamp"})}}>
        {serviceVideo.brand}</div>
    </AbsoluteFill>
  );
};

export const ServiceExplainer: React.FC = () => (
  <AbsoluteFill>
    <Glow />
    <Audio src={staticFile("ambient.mp3")} />
    <Sequence from={0} durationInFrames={120}><Intro /></Sequence>
    {serviceVideo.points.map((pt, i) => (
      <Sequence key={i} from={120 + i * 115} durationInFrames={115}>
        <Point title={pt.title} text={pt.text} index={i} />
      </Sequence>
    ))}
    <Sequence from={120 + serviceVideo.points.length * 115} durationInFrames={120}>
      <Cta />
    </Sequence>
  </AbsoluteFill>
);

export const serviceDurationInFrames = 120 + serviceVideo.points.length * 115 + 120;
