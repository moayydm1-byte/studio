import React from "react";
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig, Easing,
} from "remotion";
import {quranVideo, Scene} from "./data";
import {amiri, inter} from "./fonts";
const GOLD = "#eec98c";

const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const Particles: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      {Array.from({length: 70}).map((_, i) => {
        const x = rand(i + 1) * 1080;
        const speed = 0.25 + rand(i + 100) * 0.7;
        const y = 1920 - ((rand(i + 200) * 1920 + frame * speed) % 1920);
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / 28 + i));
        const s = 2 + rand(i + 300) * 3.5;
        return (
          <div key={i} style={{
            position: "absolute", left: x, top: y, width: s, height: s,
            borderRadius: "50%", background: "#ffe6b0", opacity: 0.55 * tw,
            boxShadow: "0 0 12px 3px rgba(255,214,140,0.55)",
          }} />
        );
      })}
    </AbsoluteFill>
  );
};

const Backdrop: React.FC<{image: string; duration: number}> = ({image, duration}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, duration], [1.12, 1.28], {easing: Easing.out(Easing.quad)});
  const y = interpolate(frame, [0, duration], [24, -24]);
  return (
    <AbsoluteFill style={{backgroundColor: "#04050c", overflow: "hidden"}}>
      <Img src={staticFile(image)} style={{
        width: "100%", height: "100%", objectFit: "cover",
        transform: `scale(${scale}) translateY(${y}px)`,
      }} />
      <AbsoluteFill style={{background:
        "linear-gradient(180deg, rgba(3,4,10,0.72) 0%, rgba(3,4,10,0.18) 34%, rgba(3,4,10,0.10) 55%, rgba(3,4,10,0.78) 100%)"}} />
      <AbsoluteFill style={{boxShadow: "inset 0 0 340px 90px rgba(0,0,0,0.75)"}} />
    </AbsoluteFill>
  );
};

const Orbs: React.FC<{active: number; total: number}> = ({active, total}) => (
  <div style={{position: "absolute", top: 110, width: "100%", display: "flex",
    justifyContent: "center", gap: 54, direction: "ltr"}}>
    {Array.from({length: total}).map((_, i) => (
      <div key={i} style={{
        width: i === active ? 30 : 12, height: i === active ? 30 : 12,
        borderRadius: "50%", alignSelf: "center",
        background: i < active ? GOLD : i === active ? "#fff0cd" : "rgba(230,235,248,0.45)",
        boxShadow: i <= active ? "0 0 26px 6px rgba(238,201,140,0.65)" : "none",
      }} />
    ))}
  </div>
);

const VerseScene: React.FC<{scene: Scene; index: number; total: number}> = ({scene, index, total}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duration = scene.seconds * fps;
  const fadeIn = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: "clamp"});
  const fadeOut = interpolate(frame, [duration - 16, duration], [1, 0], {extrapolateLeft: "clamp"});
  const wordsStart = 14;
  const perWord = (duration * 0.58) / scene.words.length;
  return (
    <AbsoluteFill>
      <Backdrop image={scene.image} duration={duration} />
      <Particles />
      <AbsoluteFill style={{opacity: Math.min(fadeIn, fadeOut)}}>
        <Orbs active={index} total={total} />
        <div style={{position: "absolute", top: 430, width: "100%", textAlign: "center",
          direction: "rtl", fontFamily: amiri, fontWeight: 700, fontSize: 104, lineHeight: 1.7}}>
          {scene.words.map((w, i) => {
            const start = wordsStart + i * perWord;
            const p = spring({frame: frame - start, fps, config: {damping: 16, stiffness: 90}});
            const lit = frame >= start;
            return (
              <span key={i} style={{
                display: "inline-block", margin: "0 16px",
                color: lit ? GOLD : "rgba(226,232,246,0.42)",
                opacity: interpolate(frame, [start - 8, start + 6], [0.25, 1],
                  {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
                transform: `translateY(${(1 - p) * 34}px) scale(${0.94 + p * 0.06})`,
                textShadow: lit ? "0 0 34px rgba(238,201,140,0.55), 0 4px 22px rgba(0,0,0,0.8)"
                                 : "0 4px 22px rgba(0,0,0,0.8)",
              }}>{w}</span>
            );
          })}
        </div>
        <div style={{position: "absolute", top: 700, width: "100%", textAlign: "center",
          fontFamily: inter, fontSize: 40, color: "#f4f6fb",
          opacity: interpolate(frame, [wordsStart + perWord, wordsStart + perWord + 22], [0, 1],
            {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
          textShadow: "0 3px 18px rgba(0,0,0,0.9)"}}>
          {scene.translation}
        </div>
        <div style={{position: "absolute", top: 772, width: "100%", textAlign: "center",
          fontFamily: amiri, fontSize: 38, color: "rgba(220,228,244,0.9)",
          opacity: interpolate(frame, [wordsStart + perWord + 10, wordsStart + perWord + 32], [0, 1],
            {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}}>
          {scene.label}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duration = quranVideo.titleSeconds * fps;
  const a = Math.min(
    interpolate(frame, [0, 22], [0, 1], {extrapolateRight: "clamp"}),
    interpolate(frame, [duration - 16, duration], [1, 0], {extrapolateLeft: "clamp"}));
  const rise = interpolate(frame, [0, 40], [46, 0], {easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp"});
  return (
    <AbsoluteFill>
      <Backdrop image="assets/sun.jpg" duration={duration} />
      <Particles />
      <AbsoluteFill style={{opacity: a, transform: `translateY(${rise}px)`,
        justifyContent: "center", alignItems: "center", textAlign: "center", padding: 70}}>
        <div style={{fontFamily: inter, fontSize: 46, color: "#f4f6fb",
          textShadow: "0 3px 18px rgba(0,0,0,0.9)"}}>{quranVideo.titleEn}</div>
        <div style={{fontFamily: inter, fontWeight: 600, fontSize: 50, color: GOLD,
          marginTop: 10, textShadow: "0 0 30px rgba(238,201,140,0.5)"}}>{quranVideo.titleEnGold}</div>
        <div style={{fontFamily: amiri, fontSize: 72, color: "#f4f6fb", marginTop: 64,
          direction: "rtl"}}>{quranVideo.titleAr}</div>
        <div style={{fontFamily: amiri, fontWeight: 700, fontSize: 96, color: GOLD,
          direction: "rtl", textShadow: "0 0 36px rgba(238,201,140,0.55)"}}>{quranVideo.titleArGold}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duration = quranVideo.closingSeconds * fps;
  const a = Math.min(
    interpolate(frame, [0, 24], [0, 1], {extrapolateRight: "clamp"}),
    interpolate(frame, [duration - 20, duration], [1, 0], {extrapolateLeft: "clamp"}));
  return (
    <AbsoluteFill>
      <Backdrop image="assets/nebula.jpg" duration={duration} />
      <Particles />
      <AbsoluteFill style={{opacity: a, justifyContent: "center", alignItems: "center", textAlign: "center"}}>
        <div style={{fontFamily: amiri, fontWeight: 700, fontSize: 110, color: GOLD,
          direction: "rtl", textShadow: "0 0 40px rgba(238,201,140,0.6)"}}>{quranVideo.closingAr}</div>
        <div style={{fontFamily: inter, fontSize: 44, color: "#f4f6fb", marginTop: 18}}>
          {quranVideo.closingEn}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const QuranCinematic: React.FC = () => {
  const {fps} = useVideoConfig();
  let at = 0;
  const titleFrames = Math.round(quranVideo.titleSeconds * fps);
  const parts: React.ReactNode[] = [
    <Sequence key="title" from={0} durationInFrames={titleFrames}><Title /></Sequence>,
  ];
  at += titleFrames;
  quranVideo.scenes.forEach((scene, i) => {
    const d = Math.round(scene.seconds * fps);
    parts.push(
      <Sequence key={i} from={at} durationInFrames={d}>
        <VerseScene scene={scene} index={i} total={quranVideo.scenes.length} />
      </Sequence>);
    at += d;
  });
  parts.push(
    <Sequence key="closing" from={at}
      durationInFrames={Math.round(quranVideo.closingSeconds * fps)}><Closing /></Sequence>);
  return (
    <AbsoluteFill style={{backgroundColor: "#04050c"}}>
      <Audio src={staticFile(quranVideo.music)} loop volume={(f) => interpolate(f, [0, 45], [0, 0.16], {extrapolateRight: "clamp"})} />
      {parts}
    </AbsoluteFill>
  );
};

export const quranDurationInFrames = (fps: number) => Math.round(
  (quranVideo.titleSeconds +
   quranVideo.scenes.reduce((s, x) => s + x.seconds, 0) +
   quranVideo.closingSeconds) * fps);
