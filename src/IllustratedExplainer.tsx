import React from "react";
import {AbsoluteFill, Audio, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig} from "remotion";
import {amiri, cairo} from "./fonts";

// Original illustrated explainer in the spirit of the reference Moayed sent:
// a quiet night house, a glowing arch of protection, simple characters,
// Arabic line + meaning on top, slow camera moves. All drawn in code (SVG).
const GOLD = "#e8c37a";
const FPS = 30;
export const illustratedDurationInFrames = Math.ceil(206.7 * FPS);

type Scene = {start: number; end: number; main: string; meaning: string; kind: string};
const scenes: Scene[] = [
  {start: 0, end: 16, kind: "house", main: "الضرُّ والنفعُ بيدِ اللهِ وحدَه",
   meaning: "لا تقل: فلان ضرّني، فلان نفعني"},
  {start: 16, end: 36, kind: "pray", main: "يَا غُلَامُ، إِنِّي أُعَلِّمُكَ كَلِمَاتٍ",
   meaning: "احفظ الله يحفظك، احفظ الله تجده تجاهك"},
  {start: 36, end: 59, kind: "house", main: "كيف أحفظُ الله؟",
   meaning: "العبارة التي تليها تبيّن كيف… بيقينٍ لا شكّ فيه"},
  {start: 59, end: 93, kind: "crowd", main: "لَوِ اجْتَمَعَتِ الْأُمَّةُ عَلَى أَنْ يَنْفَعُوكَ",
   meaning: "لن ينفعوك إلا بشيءٍ قد كتبه الله لك"},
  {start: 93, end: 125, kind: "crowd", main: "وَلَوِ اجْتَمَعُوا عَلَى أَنْ يَضُرُّوكَ",
   meaning: "لن يضروك إلا بشيءٍ قد كتبه الله عليك"},
  {start: 125, end: 150, kind: "pen", main: "رُفِعَتِ الْأَقْلَامُ وَجَفَّتِ الصُّحُفُ",
   meaning: "كلامٌ لا يُزاد فيه ولا يُنقص، ولا يتغيّر ولا يتبدّل"},
  {start: 150, end: 175, kind: "sunrise", main: "التسليمُ يحوّل الضررَ إلى مصلحة",
   meaning: "مجرد تسليمك أن الضرر كتبه الله… يغيّر أثره عليك"},
  {start: 175, end: 207, kind: "sunrise", main: "﴿قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا﴾",
   meaning: "المصيبة بهذا الفهم لك… وليست عليك"},
];

const Stars: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width="1080" height="900" style={{position: "absolute", top: 0, left: 0}}>
      {Array.from({length: 70}, (_, i) => {
        const x = (i * 173) % 1080, y = (i * 97) % 760;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / 30 + i));
        return <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 2.6 : 1.5}
          fill="#ffe9bd" opacity={tw * 0.8} />;
      })}
    </svg>
  );
};

const House: React.FC<{day?: number}> = ({day = 0}) => {
  const frame = useCurrentFrame();
  const glow = 0.75 + Math.sin(frame / 26) * 0.25;
  const wall = day > 0.5 ? "#e8ddc9" : "#5d6478";
  const wall2 = day > 0.5 ? "#d9cbae" : "#4a5064";
  return (
    <svg width="1080" height="980" viewBox="0 0 1080 980"
      style={{position: "absolute", bottom: 0, left: 0}}>
      <rect x="60" y="330" width="300" height="650" fill={wall2} />
      <rect x="360" y="230" width="360" height="750" fill={wall} />
      <rect x="720" y="330" width="300" height="650" fill={wall2} />
      <path d="M360 230 Q540 130 720 230 Z" fill={wall} />
      {[[150, 470], [820, 470]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y + 150} L${x} ${y + 40} Q${x + 55} ${y - 30} ${x + 110} ${y + 40} L${x + 110} ${y + 150} Z`}
            fill="#2c3247" />
          <circle cx={x + 55} cy={y + 78} r="26" fill="#141826" />
          <path d={`M${x + 18} ${y + 150} Q${x + 55} ${y + 96} ${x + 92} ${y + 150} Z`} fill="#141826" />
        </g>
      ))}
      {[455, 565].map((x, i) => (
        <path key={i} d={`M${x} 560 L${x} 430 Q${x + 42} 372 ${x + 84} 430 L${x + 84} 560 Z`}
          fill="#f6c453" opacity={0.55 + glow * 0.45} />
      ))}
      <path d="M472 980 L472 700 Q540 616 608 700 L608 980 Z" fill="#1f7a72" />
      {Array.from({length: 8}, (_, i) => (
        <circle key={i} cx={505 + (i % 2) * 70} cy={720 + Math.floor(i / 2) * 62}
          r="5" fill="#e8c37a" opacity="0.85" />
      ))}
      <circle cx="578" cy="845" r="11" fill="none" stroke="#e8c37a" strokeWidth="4" />
      <rect x="0" y="940" width="1080" height="40" fill="#232838" />
      {/* glowing arch of protection */}
      <path d="M410 980 L410 430 Q540 210 670 430 L670 980" fill="none"
        stroke="#ffe9bd" strokeWidth="7" strokeLinecap="round"
        opacity={0.55 + glow * 0.45}
        style={{filter: "drop-shadow(0 0 18px rgba(255,220,150,0.95))"}} />
      <path d="M540 268 l10 26 26 10 -26 10 -10 26 -10 -26 -26 -10 26 -10 Z"
        fill="#fff3d6" opacity={glow} />
    </svg>
  );
};

const PrayingMan: React.FC = () => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 34) * 6;
  const sparks = Array.from({length: 9}, (_, i) => {
    const p = ((frame * 1.4 + i * 37) % 130) / 130;
    return {x: 770 + Math.sin(i * 2.4) * 34, y: 1500 - p * 330, o: 1 - p, r: 3 + (i % 3)};
  });
  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920"
        style={{position: "absolute", inset: 0}}>
        <g transform={`translate(0 ${bob})`}>
          <circle cx="770" cy="1330" r="42" fill="#2b2f3d" />
          <path d="M770 1372 Q716 1470 700 1560 L852 1560 Q838 1458 796 1384 Z" fill="#7d90b8" />
          <path d="M742 1446 Q700 1496 688 1540" stroke="#7d90b8" strokeWidth="30"
            strokeLinecap="round" fill="none" />
          <path d="M806 1446 Q848 1496 858 1540" stroke="#7d90b8" strokeWidth="30"
            strokeLinecap="round" fill="none" />
          <ellipse cx="776" cy="1586" rx="128" ry="26" fill="#1d2233" />
        </g>
        {sparks.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#ffe9bd" opacity={s.o} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

const Crowd: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width="1080" height="620" viewBox="0 0 1080 620"
      style={{position: "absolute", bottom: 0, left: 0}}>
      {Array.from({length: 26}, (_, i) => {
        const row = Math.floor(i / 9), col = i % 9;
        const x = 70 + col * 118 + (row % 2) * 44;
        const y = 300 + row * 118 + Math.sin(frame / 24 + i * 1.7) * 7;
        const s = 0.82 + row * 0.16;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.55 + row * 0.2}>
            <circle cx="0" cy="0" r="30" fill="#141826" />
            <path d="M-44 96 Q0 34 44 96 Z" fill="#141826" />
          </g>
        );
      })}
    </svg>
  );
};

const PenScene: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame % 300, [0, 170], [0, 1], {extrapolateRight: "clamp"});
  return (
    <svg width="1080" height="900" viewBox="0 0 1080 900"
      style={{position: "absolute", bottom: 60, left: 0}}>
      <rect x="240" y="430" width="600" height="360" rx="26" fill="#efe3c8" />
      <rect x="240" y="430" width="600" height="360" rx="26" fill="none"
        stroke="#c9a86a" strokeWidth="5" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="330" y1={520 + i * 66} x2={330 + 420 * Math.min(1, Math.max(0, draw * 4 - i))}
          y2={520 + i * 66} stroke="#8a6d3b" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
      ))}
      <g transform={`translate(${330 + 420 * draw} ${470 + Math.floor(draw * 3.99) * 66}) rotate(38)`}>
        <path d="M0 0 L26 -150 L52 0 Q26 30 0 0 Z" fill="#e8c37a" />
        <circle cx="26" cy="-96" r="9" fill="#7a5a1e" />
      </g>
    </svg>
  );
};

const SceneText: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - scene.start * FPS;
  const dur = (scene.end - scene.start) * FPS;
  const opacity = Math.min(
    interpolate(local, [0, 16], [0, 1], {extrapolateRight: "clamp"}),
    interpolate(local, [dur - 16, dur], [1, 0], {extrapolateLeft: "clamp"}));
  const p = spring({frame: local, fps, config: {damping: 17, stiffness: 85}});
  const p2 = spring({frame: local - 26, fps, config: {damping: 17, stiffness: 85}});
  return (
    <AbsoluteFill style={{opacity, alignItems: "center", textAlign: "center",
      padding: "150px 76px 0", direction: "rtl"}}>
      <div style={{fontFamily: amiri, fontWeight: 700, fontSize: 92, lineHeight: 1.65,
        color: "#ffffff", opacity: p, transform: `translateY(${(1 - p) * 44}px)`,
        textShadow: "0 6px 34px rgba(0,0,0,0.75)"}}>{scene.main}</div>
      <div style={{fontFamily: cairo, fontWeight: 800, fontSize: 54, lineHeight: 1.6,
        color: GOLD, marginTop: 30, opacity: p2,
        transform: `translateY(${(1 - p2) * 34}px)`,
        textShadow: "0 4px 24px rgba(0,0,0,0.8)"}}>{scene.meaning}</div>
    </AbsoluteFill>
  );
};

export const IllustratedExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const scene = scenes.find((s) => t >= s.start && t < s.end) ?? scenes[scenes.length - 1];
  const day = scene.kind === "sunrise"
    ? interpolate(frame, [scene.start * FPS, scene.start * FPS + 240], [0, 1],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"}) : 0;
  const zoom = 1 + Math.sin(frame / 420) * 0.045;
  const panX = Math.sin(frame / 520) * 26;
  return (
    <AbsoluteFill style={{background:
      `linear-gradient(180deg, ${day > 0.5 ? "#7d94b8" : "#101a33"} 0%, ${day > 0.5 ? "#c8b490" : "#1b2440"} 62%, #232838 100%)`}}>
      <Audio src={staticFile("lecture.mp3")} />
      <Stars />
      <AbsoluteFill style={{transform: `scale(${zoom}) translateX(${panX}px)`}}>
        <House day={day} />
        {scene.kind === "pray" ? <PrayingMan /> : null}
        {scene.kind === "crowd" ? <Crowd /> : null}
        {scene.kind === "pen" ? <PenScene /> : null}
      </AbsoluteFill>
      <SceneText key={scene.start} scene={scene} />
      <div style={{position: "absolute", bottom: 0, left: 0, height: 8,
        width: `${(frame / illustratedDurationInFrames) * 100}%`,
        background: `linear-gradient(90deg, ${GOLD}, #fff2d8)`}} />
    </AbsoluteFill>
  );
};
