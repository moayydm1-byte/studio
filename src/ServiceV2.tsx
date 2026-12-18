import React from "react";
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig} from "remotion";
import {cairo} from "./fonts";
import {BeatPulse, BlurSlide, GradientSweep} from "./motion";

const GOLD = "#eec98c";
export const serviceV2DurationInFrames = 660; // 22s demo

// Living background: real Cairo photo, slow cinematic pan/zoom (Ken Burns),
// warm grade + vignette so text sits on a scene, not a flat color.
const CairoBg: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, serviceV2DurationInFrames], [1.18, 1.34]);
  const x = interpolate(frame, [0, serviceV2DurationInFrames], [30, -50]);
  return (
    <AbsoluteFill style={{overflow: "hidden", backgroundColor: "#0a1020"}}>
      <Img src={staticFile("assets/cairo.jpg")} style={{width: "100%", height: "100%",
        objectFit: "cover", transform: `scale(${scale}) translateX(${x}px)`}} />
      <AbsoluteFill style={{background:
        "linear-gradient(180deg, rgba(6,10,24,0.62) 0%, rgba(6,10,24,0.18) 38%, rgba(6,10,24,0.78) 100%)"}} />
      <AbsoluteFill style={{background:
        "radial-gradient(ellipse at 50% 42%, rgba(238,201,140,0.16) 0%, transparent 55%)"}} />
    </AbsoluteFill>
  );
};

const GlassCard: React.FC<{title: string; desc: string; delay: number}> =
({title, desc, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - delay, fps, config: {damping: 15, stiffness: 80}});
  return (
    <div style={{width: 880, padding: "44px 54px", borderRadius: 36, direction: "rtl",
      textAlign: "right", opacity: p,
      transform: `translateY(${(1 - p) * 90}px) scale(${0.94 + p * 0.06})`,
      background: "linear-gradient(135deg, rgba(16,24,48,0.72), rgba(16,24,48,0.45))",
      border: "1.5px solid rgba(238,201,140,0.45)",
      boxShadow: "0 30px 70px rgba(0,0,0,0.45)", backdropFilter: "blur(6px)"}}>
      <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 64, color: "#fff"}}>{title}</div>
      <div style={{fontFamily: cairo, fontWeight: 700, fontSize: 46, color: GOLD,
        marginTop: 10, lineHeight: 1.55}}>{desc}</div>
    </div>
  );
};

const Intro: React.FC = () => (
  <AbsoluteFill style={{justifyContent: "center", alignItems: "center",
    textAlign: "center", padding: 80}}>
    <BeatPulse amount={0.03}>
      <GradientSweep text="الباشري للخدمات" delay={24}
        style={{fontFamily: cairo, fontWeight: 900, fontSize: 132, lineHeight: 1.45,
          textShadow: "0 8px 40px rgba(0,0,0,0.6)"}} />
    </BeatPulse>
    <BlurSlide text="خدماتك في القاهرة… من غير لف ودوران" delay={36}
      style={{fontFamily: cairo, fontWeight: 800, fontSize: 58, color: "#fff",
        marginTop: 26, textShadow: "0 4px 26px rgba(0,0,0,0.8)"}} />
  </AbsoluteFill>
);

const Services: React.FC = () => (
  <AbsoluteFill style={{justifyContent: "center", alignItems: "center", gap: 40, padding: 70}}>
    <BlurSlide text="بنخدمك في شنو؟"
      style={{fontFamily: cairo, fontWeight: 900, fontSize: 84, color: "#fff",
        textShadow: "0 6px 30px rgba(0,0,0,0.85)", marginBottom: 14}} />
    <GlassCard title="إرشاد ومتابعة" desc="نمشي معاك خطوة خطوة لحد ما تخلص" delay={26} />
    <GlassCard title="توثيقات ومستندات" desc="ملفك مرتب وجاهز للتقديم" delay={86} />
    <GlassCard title="بطاقات صحية وتطعيمات" desc="نجهزها وننبهك بأي نقص من بدري" delay={146} />
  </AbsoluteFill>
);

const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame, fps, config: {damping: 14, stiffness: 90}});
  return (
    <AbsoluteFill style={{justifyContent: "center", alignItems: "center",
      textAlign: "center", padding: 80}}>
      <BlurSlide text="راسلنا واتساب" style={{fontFamily: cairo, fontWeight: 900,
        fontSize: 112, color: "#fff", textShadow: "0 8px 40px rgba(0,0,0,0.85)"}} />
      <div style={{marginTop: 44, padding: "26px 74px", borderRadius: 999, opacity: p,
        transform: `scale(${0.8 + p * 0.2})`,
        background: "linear-gradient(135deg, #f4d9a0, #d9a94f)",
        fontFamily: cairo, fontWeight: 900, fontSize: 58, color: "#231806",
        boxShadow: "0 24px 60px rgba(217,169,79,0.45)"}}>وخلي الباقي علينا</div>
    </AbsoluteFill>
  );
};

export const ServiceV2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <CairoBg />
      <Audio src={staticFile("music/upbeat.mp3")} volume={(f) => Math.min(
        interpolate(f, [0, 40], [0, 0.32], {extrapolateRight: "clamp"}),
        interpolate(f, [serviceV2DurationInFrames - 60, serviceV2DurationInFrames],
          [0.32, 0], {extrapolateLeft: "clamp"}))} />
      <Sequence durationInFrames={210}><Intro /></Sequence>
      <Sequence from={210} durationInFrames={300}><Services /></Sequence>
      <Sequence from={510} durationInFrames={150}><Cta /></Sequence>
      <div style={{position: "absolute", bottom: 0, left: 0, height: 8,
        width: `${(frame / serviceV2DurationInFrames) * 100}%`,
        background: `linear-gradient(90deg, ${GOLD}, #fff2d8)`}} />
    </AbsoluteFill>
  );
};
