import React from "react";
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from "remotion";
import {cairo} from "./fonts";

// Caption styles pack (ideas adopted from reel-studio, Apache-2.0):
// karaoke fill, moving box, capsule — plus kashida-style stretch of the
// spoken keyword via horizontal scale (keeps Arabic letters joined).
const GOLD = "#eec98c";
export const captionStylesDurationInFrames = 540; // 18s demo, 3 styles x 6s

const words = ["احفظ", "الله", "يحفظك", "احفظ", "الله", "تجده", "تجاهك"];
const per = 24; // frames per word

const useActive = () => {
  const frame = useCurrentFrame();
  return Math.min(words.length - 1, Math.floor(frame / per));
};

const Bg: React.FC<{label: string}> = ({label}) => (
  <AbsoluteFill style={{background:
    "linear-gradient(180deg,#0a1230 0%,#141d42 60%,#05070f 100%)",
    alignItems: "center", paddingTop: 200}}>
    <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 64, color: GOLD,
      textShadow: "0 0 28px rgba(238,201,140,0.55)"}}>{label}</div>
  </AbsoluteFill>
);

const Karaoke: React.FC = () => {
  const frame = useCurrentFrame();
  const active = useActive();
  return (
    <AbsoluteFill>
      <Bg label="كاريوكي + كشيدة" />
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center",
        padding: 70, direction: "rtl"}}>
        <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center",
          columnGap: 26, rowGap: 18}}>
          {words.map((w, i) => {
            const local = frame - i * per;
            const fill = interpolate(local, [0, per], [0, 100],
              {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            const stretch = i === active
              ? 1 + Math.sin(Math.min(1, local / per) * Math.PI) * 0.16 : 1;
            return (
              <span key={i} style={{fontFamily: cairo, fontWeight: 900, fontSize: 92,
                display: "inline-block", transform: `scaleX(${stretch})`,
                backgroundImage: `linear-gradient(270deg, ${GOLD} ${fill}%, rgba(255,255,255,0.55) ${fill}%)`,
                WebkitBackgroundClip: "text", backgroundClip: "text",
                color: "transparent"}}>{w}</span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const MovingBox: React.FC = () => {
  const active = useActive();
  return (
    <AbsoluteFill>
      <Bg label="مربع متحرك" />
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center",
        padding: 70, direction: "rtl"}}>
        <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center",
          columnGap: 22, rowGap: 20}}>
          {words.map((w, i) => (
            <span key={i} style={{fontFamily: cairo, fontWeight: 900, fontSize: 84,
              padding: "6px 30px", borderRadius: 22,
              color: i === active ? "#231806" : "#ffffff",
              background: i === active
                ? "linear-gradient(135deg,#f4d9a0,#d9a94f)" : "transparent",
              transform: i === active ? "scale(1.08)" : "scale(1)",
              textShadow: i === active ? "none" : "0 4px 22px rgba(0,0,0,0.8)"}}>{w}</span>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Capsule: React.FC = () => {
  const active = useActive();
  const shown = words.slice(Math.max(0, active - 1), active + 2);
  return (
    <AbsoluteFill>
      <Bg label="كبسولة" />
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center", padding: 70}}>
        <div style={{display: "flex", gap: 24, direction: "rtl",
          background: "rgba(8,12,28,0.82)", border: "2px solid rgba(238,201,140,0.45)",
          borderRadius: 999, padding: "30px 58px",
          boxShadow: "0 26px 60px rgba(0,0,0,0.5)"}}>
          {shown.map((w, i) => {
            const isActive = Math.max(0, active - 1) + i === active;
            return (
              <span key={i} style={{fontFamily: cairo, fontWeight: 900, fontSize: 88,
                color: isActive ? GOLD : "#ffffff",
                transform: isActive ? "scale(1.1)" : "scale(1)"}}>{w}</span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CaptionStyles: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={180}><Karaoke /></Sequence>
    <Sequence from={180} durationInFrames={180}><MovingBox /></Sequence>
    <Sequence from={360} durationInFrames={180}><Capsule /></Sequence>
  </AbsoluteFill>
);
