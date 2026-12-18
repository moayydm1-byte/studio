import React from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig} from "remotion";
import {serviceVideo} from "./data";
import {cairo} from "./fonts";
import {BeatPulse, BlurSlide, GradientSweep} from "./motion";

const GOLD = "#eec98c";
const FPS = 30;
// Scene lengths in frames; total = 1800 frames = 60 seconds.
const INTRO = 150, PROBLEM = 180, SERVICE = 270, HOW = 270, WHY = 240, CTA = 150;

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

const fade = (frame: number, duration: number) => Math.min(
  interpolate(frame, [0, 16], [0, 1], {extrapolateRight: "clamp"}),
  interpolate(frame, [duration - 16, duration], [1, 0], {extrapolateLeft: "clamp"}));

const Shell: React.FC<{duration: number; children: React.ReactNode}> = ({duration, children}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: fade(frame, duration), justifyContent: "center",
      alignItems: "center", textAlign: "center", padding: 84, direction: "rtl"}}>
      {children}
    </AbsoluteFill>
  );
};

const Title: React.FC<{text: string; size?: number; color?: string}> = ({text, size = 92, color = "#ffffff"}) => (
  <BlurSlide text={text} style={{fontFamily: cairo, fontWeight: 900, fontSize: size,
    lineHeight: 1.45, color}} />
);

const Bullets: React.FC<{items: string[]; start?: number; gap?: number}> = ({items, start = 36, gap = 42}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{marginTop: 56, display: "flex", flexDirection: "column", gap: 34}}>
      {items.map((item, i) => {
        const at = start + i * gap;
        const a = interpolate(frame, [at, at + 20], [0, 1],
          {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
        const x = interpolate(frame, [at, at + 24], [60, 0],
          {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
        return (
          <div key={i} style={{opacity: a, transform: `translateX(${x}px)`,
            display: "flex", alignItems: "center", gap: 22, justifyContent: "center"}}>
            <div style={{width: 18, height: 18, borderRadius: "50%", background: GOLD,
              boxShadow: "0 0 18px rgba(238,201,140,0.8)", flexShrink: 0}} />
            <div style={{fontFamily: cairo, fontWeight: 700, fontSize: 50,
              lineHeight: 1.55, color: "#e6ebf7"}}>{item}</div>
          </div>
        );
      })}
    </div>
  );
};

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell duration={INTRO}>
      <BeatPulse amount={0.03}>
        <GradientSweep text={serviceVideo.brand} delay={26}
          style={{fontFamily: cairo, fontWeight: 900, fontSize: 124, lineHeight: 1.45}} />
      </BeatPulse>
      <div style={{width: interpolate(frame, [20, 55], [0, 360], {extrapolateRight: "clamp"}),
        height: 5, background: GOLD, borderRadius: 3, margin: "40px 0",
        boxShadow: "0 0 22px rgba(238,201,140,0.8)"}} />
      <div style={{fontFamily: cairo, fontWeight: 700, fontSize: 56, lineHeight: 1.6,
        color: GOLD, opacity: interpolate(frame, [34, 66], [0, 1], {extrapolateRight: "clamp"})}}>
        {serviceVideo.tagline}</div>
    </Shell>
  );
};

const Problem: React.FC = () => (
  <Shell duration={PROBLEM}>
    <Title text={serviceVideo.problemTitle} size={88} />
    <Bullets items={serviceVideo.problemPoints} />
    <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 54, color: GOLD,
      marginTop: 64, opacity: interpolate(useCurrentFrame(), [150, 172], [0, 1],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}}>
      {serviceVideo.problemNote}</div>
  </Shell>
);

const Service: React.FC<{index: number}> = ({index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pt = serviceVideo.points[index];
  const p = spring({frame, fps, config: {damping: 16, stiffness: 85}});
  return (
    <Shell duration={SERVICE}>
      <div style={{width: 130, height: 130, borderRadius: "50%",
        border: `4px solid ${GOLD}`, display: "flex", justifyContent: "center",
        alignItems: "center", fontFamily: cairo, fontWeight: 900, fontSize: 64,
        color: GOLD, transform: `scale(${0.6 + p * 0.4})`,
        boxShadow: "0 0 36px rgba(238,201,140,0.45)", background: "rgba(10,14,32,0.55)"}}>
        {index + 1}</div>
      <div style={{marginTop: 44}}><Title text={pt.title} size={94} /></div>
      <div style={{fontFamily: cairo, fontSize: 50, lineHeight: 1.6, color: "#c9d3ea",
        marginTop: 20, opacity: interpolate(frame, [22, 48], [0, 1], {extrapolateRight: "clamp"})}}>
        {pt.text}</div>
      <Bullets items={pt.bullets} start={70} gap={52} />
    </Shell>
  );
};

const How: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Shell duration={HOW}>
      <Title text={serviceVideo.howTitle} size={92} />
      <div style={{marginTop: 64, display: "flex", flexDirection: "column", gap: 48}}>
        {serviceVideo.steps.map((step, i) => {
          const at = 40 + i * 58;
          const a = interpolate(frame, [at, at + 22], [0, 1],
            {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
          return (
            <div key={i} style={{opacity: a, display: "flex", alignItems: "center",
              gap: 28, justifyContent: "center"}}>
              <div style={{width: 92, height: 92, borderRadius: "50%", flexShrink: 0,
                background: GOLD, color: "#1a1408", display: "flex",
                justifyContent: "center", alignItems: "center",
                fontFamily: cairo, fontWeight: 900, fontSize: 46,
                boxShadow: "0 0 30px rgba(238,201,140,0.55)"}}>{i + 1}</div>
              <div style={{textAlign: "right"}}>
                <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 58,
                  color: "#ffffff"}}>{step.title}</div>
                <div style={{fontFamily: cairo, fontSize: 44, color: "#c9d3ea",
                  marginTop: 6}}>{step.text}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

const Why: React.FC = () => (
  <Shell duration={WHY}>
    <Title text={serviceVideo.whyTitle} size={96} color={GOLD} />
    <Bullets items={serviceVideo.whyPoints} start={44} gap={50} />
  </Shell>
);

const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 9) * 0.025;
  return (
    <Shell duration={CTA}>
      <Title text={serviceVideo.cta} size={86} />
      <div style={{marginTop: 64, padding: "28px 68px", borderRadius: 999,
        background: GOLD, color: "#1a1408", fontFamily: cairo, fontWeight: 900,
        fontSize: 54, transform: `scale(${pulse})`,
        boxShadow: "0 0 44px rgba(238,201,140,0.65)",
        opacity: interpolate(frame, [30, 58], [0, 1], {extrapolateRight: "clamp"})}}>
        {serviceVideo.brand}</div>
    </Shell>
  );
};

export const serviceDurationInFrames =
  INTRO + PROBLEM + serviceVideo.points.length * SERVICE + HOW + WHY + CTA;

export const ServiceExplainer: React.FC = () => {
  let at = 0;
  const seq = (key: string, duration: number, node: React.ReactNode) => {
    const el = <Sequence key={key} from={at} durationInFrames={duration}>{node}</Sequence>;
    at += duration;
    return el;
  };
  return (
    <AbsoluteFill>
      <Glow />
      <Audio src={staticFile(serviceVideo.music)} loop
        volume={(f) => Math.min(
          interpolate(f, [0, 40], [0, 0.3], {extrapolateRight: "clamp"}),
          interpolate(f, [serviceDurationInFrames - 70, serviceDurationInFrames], [0.3, 0],
            {extrapolateLeft: "clamp"}))} />
      {seq("intro", INTRO, <Intro />)}
      {seq("problem", PROBLEM, <Problem />)}
      {serviceVideo.points.map((_, i) => seq(`service-${i}`, SERVICE, <Service index={i} />))}
      {seq("how", HOW, <How />)}
      {seq("why", WHY, <Why />)}
      {seq("cta", CTA, <Cta />)}
    </AbsoluteFill>
  );
};

export {FPS as serviceFps};
