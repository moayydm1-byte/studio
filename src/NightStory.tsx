import React from "react";
import {AbsoluteFill, Audio, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig} from "remotion";
import {amiri, cairo} from "./fonts";

// Night-silhouette story method (learned from the reference Moayed sent,
// drawn entirely in our own code): dark silhouette scenes, one glowing gold
// keyword at the top, subtitle line at the bottom, symbolic visual per phrase.
const GOLD = "#f3cd8a";
const FPS = 30;
export const nightStoryDurationInFrames = Math.ceil(206.7 * FPS);

type Scene = {start: number; end: number; kind: string; keyword: string; subtitle: string};
const scenes: Scene[] = [
  {start: 0, end: 16, kind: "city", keyword: "الضر والنفع",
   subtitle: "بُعد الضر والنفع في حياتنا اليومية"},
  {start: 16, end: 36, kind: "book", keyword: "احفظ الله يحفظك",
   subtitle: "يا غلام، إني أعلّمك كلمات"},
  {start: 36, end: 59, kind: "pray", keyword: "كيف أحفظ الله؟",
   subtitle: "العبارة التي تليها تبيّن كيف"},
  {start: 59, end: 93, kind: "crowd", keyword: "لن ينفعوك",
   subtitle: "لو اجتمعت الأمة على أن ينفعوك بشيء"},
  {start: 93, end: 125, kind: "bubble", keyword: "لن يضروك",
   subtitle: "ولو اجتمعوا على أن يضروك بشيء"},
  {start: 125, end: 150, kind: "scroll", keyword: "رُفعت الأقلام",
   subtitle: "وجفّت الصحف… لا يُزاد فيه ولا يُنقص"},
  {start: 150, end: 175, kind: "sunrise", keyword: "التسليم",
   subtitle: "يحوّل الضرر من مضرّ إلى مصلحة"},
  {start: 175, end: 207, kind: "mosque", keyword: "ما كتب الله لنا",
   subtitle: "قل لن يصيبنا إلا ما كتب الله لنا"},
];

const Sky: React.FC<{dawn?: number}> = ({dawn = 0}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: dawn > 0.4
      ? "linear-gradient(180deg,#3a3f6e 0%,#8a6a7a 55%,#0c0f1e 100%)"
      : "linear-gradient(180deg,#0a1230 0%,#141d42 58%,#05070f 100%)"}}>
      <svg width="1080" height="1300" style={{position: "absolute", top: 0, left: 0}}>
        {Array.from({length: 90}, (_, i) => (
          <circle key={i} cx={(i * 149) % 1080} cy={(i * 83) % 1050}
            r={i % 6 === 0 ? 2.6 : 1.4} fill="#ffe9bd"
            opacity={(0.3 + 0.7 * Math.abs(Math.sin(frame / 28 + i))) * (1 - dawn * 0.7)} />
        ))}
        <circle cx="820" cy="330" r="92" fill="#f4ecd8" opacity={1 - dawn * 0.55}
          style={{filter: "drop-shadow(0 0 44px rgba(244,236,216,0.75))"}} />
        <circle cx="786" cy="300" r="15" fill="#ddd2b8" opacity="0.8" />
        <circle cx="850" cy="362" r="11" fill="#ddd2b8" opacity="0.7" />
      </svg>
    </AbsoluteFill>
  );
};

const Palm: React.FC<{x: number; s?: number}> = ({x, s = 1}) => (
  <g transform={`translate(${x} 1290) scale(${s})`} fill="#05070f">
    <path d="M-7 0 Q-16 -260 6 -430 L20 -430 Q8 -250 12 0 Z" />
    {[-58, -30, 0, 30, 58].map((a, i) => (
      <path key={i} transform={`rotate(${a} 12 -430)`}
        d="M12 -430 Q-90 -520 -190 -470 Q-90 -448 12 -414 Z" />
    ))}
  </g>
);

const Cityline: React.FC = () => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920"
    style={{position: "absolute", inset: 0}}>
    <g fill="#05070f">
      <rect x="-20" y="1120" width="210" height="800" />
      <rect x="210" y="1030" width="250" height="890" />
      <rect x="480" y="1160" width="200" height="760" />
      <rect x="700" y="1000" width="260" height="920" />
      <rect x="960" y="1130" width="160" height="790" />
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={222 + i * 27} y="1006" width="16" height="28" />
      ))}
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={712 + i * 27} y="976" width="16" height="28" />
      ))}
    </g>
    {[[300, 1220], [790, 1180], [560, 1300]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y + 74} L${x} ${y + 22} Q${x + 26} ${y - 12} ${x + 52} ${y + 22} L${x + 52} ${y + 74} Z`}
        fill="#f6c453" opacity="0.9" />
    ))}
    <Palm x={130} s={0.92} />
    <Palm x={950} s={1.05} />
    <rect x="0" y="1560" width="1080" height="360" fill="#03040a" />
  </svg>
);

const Beam: React.FC = () => {
  const frame = useCurrentFrame();
  const o = 0.55 + Math.sin(frame / 30) * 0.2;
  return (
    <svg width="1080" height="1500" viewBox="0 0 1080 1500"
      style={{position: "absolute", top: 0, left: 0}}>
      <polygon points="470,0 610,0 760,1500 320,1500" fill="#fff3d6" opacity={o * 0.34} />
      <polygon points="512,0 568,0 650,1500 430,1500" fill="#fff8e6" opacity={o * 0.5} />
      {Array.from({length: 26}, (_, i) => {
        const y = ((frame * 2 + i * 61) % 1400);
        return <circle key={i} cx={430 + ((i * 37) % 220)} cy={y} r="2.4"
          fill="#ffe9bd" opacity="0.8" />;
      })}
    </svg>
  );
};

const Book: React.FC = () => (
  <svg width="1080" height="900" viewBox="0 0 1080 900"
    style={{position: "absolute", bottom: 300, left: 0}}>
    <path d="M540 300 Q400 220 190 268 L190 640 Q400 592 540 672 Z" fill="#efe3c8" />
    <path d="M540 300 Q680 220 890 268 L890 640 Q680 592 540 672 Z" fill="#e6d5b4" />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} stroke="#a98c5a" strokeWidth="8" strokeLinecap="round" opacity="0.8">
        <line x1="268" y1={356 + i * 56} x2="468" y2={330 + i * 56} />
        <line x1="612" y1={330 + i * 56} x2="812" y2={356 + i * 56} />
      </g>
    ))}
    <rect x="905" y="520" width="26" height="150" rx="8" fill="#f4ecd8" />
    <ellipse cx="918" cy="500" rx="13" ry="26" fill="#f6c453"
      style={{filter: "drop-shadow(0 0 22px rgba(246,196,83,0.95))"}} />
  </svg>
);

const Bubble: React.FC = () => {
  const frame = useCurrentFrame();
  const r = 330 + Math.sin(frame / 34) * 10;
  return (
    <svg width="1080" height="1100" viewBox="0 0 1080 1100"
      style={{position: "absolute", bottom: 240, left: 0}}>
      <circle cx="540" cy="560" r={r} fill="rgba(200,220,255,0.07)"
        stroke="rgba(255,240,210,0.75)" strokeWidth="3" />
      <ellipse cx="540" cy="560" rx={r} ry={r * 0.36} fill="none"
        stroke="rgba(255,240,210,0.4)" strokeWidth="2"
        transform={`rotate(-18 540 560)`} />
      <path d="M330 330 Q420 250 540 238" fill="none" stroke="#ffffff"
        strokeWidth="7" strokeLinecap="round" opacity="0.75" />
      {Array.from({length: 12}, (_, i) => {
        const a = (frame * 0.7 + i * 30) * Math.PI / 180;
        return <circle key={i} cx={540 + Math.cos(a) * r * 0.92}
          cy={560 + Math.sin(a) * r * 0.5} r="5" fill="#ffe9bd" opacity="0.9" />;
      })}
    </svg>
  );
};

const Crowd: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width="1080" height="760" viewBox="0 0 1080 760"
      style={{position: "absolute", bottom: 150, left: 0}}>
      {Array.from({length: 30}, (_, i) => {
        const row = Math.floor(i / 10), col = i % 10;
        const x = 66 + col * 106 + (row % 2) * 40;
        const y = 330 + row * 132 + Math.sin(frame / 22 + i * 1.6) * 7;
        const s = 0.8 + row * 0.17;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#03040a"
            opacity={0.62 + row * 0.18}>
            <circle cx="0" cy="0" r="31" />
            <path d="M-46 104 Q0 36 46 104 Z" />
          </g>
        );
      })}
    </svg>
  );
};

const Scroll: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame % 360, [0, 220], [0, 1], {extrapolateRight: "clamp"});
  return (
    <svg width="1080" height="900" viewBox="0 0 1080 900"
      style={{position: "absolute", bottom: 330, left: 0}}>
      <rect x="190" y="230" width="700" height="440" rx="18" fill="#efe3c8" />
      <rect x="160" y="205" width="760" height="44" rx="22" fill="#8a6d3b" />
      <rect x="160" y="651" width="760" height="44" rx="22" fill="#8a6d3b" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="300" y1={330 + i * 78}
          x2={300 + 480 * Math.min(1, Math.max(0, draw * 4 - i))} y2={330 + i * 78}
          stroke="#8a6d3b" strokeWidth="10" strokeLinecap="round" opacity="0.8" />
      ))}
      <g transform={`translate(${300 + 480 * draw} ${300 + Math.floor(draw * 3.99) * 78}) rotate(36)`}>
        <path d="M0 0 L24 -140 L48 0 Q24 28 0 0 Z" fill="#3a3f55" />
      </g>
    </svg>
  );
};

const Sunrise: React.FC = () => {
  const frame = useCurrentFrame();
  const up = interpolate(frame % 900, [0, 500], [90, 0], {extrapolateRight: "clamp"});
  return (
    <svg width="1080" height="900" viewBox="0 0 1080 900"
      style={{position: "absolute", bottom: 120, left: 0}}>
      <circle cx="540" cy={640 + up} r="190" fill="#f7dfae"
        style={{filter: "drop-shadow(0 0 70px rgba(247,223,174,0.8))"}} />
      {[-52, -26, 0, 26, 52].map((a, i) => (
        <polygon key={i} transform={`rotate(${a} 540 ${640 + up})`}
          points={`532,${430 + up} 548,${430 + up} 540,${180 + up}`}
          fill="#ffe9bd" opacity="0.35" />
      ))}
    </svg>
  );
};

const Mosque: React.FC = () => (
  <svg width="1080" height="1000" viewBox="0 0 1080 1000"
    style={{position: "absolute", bottom: 130, left: 0}}>
    <g fill="#05070f">
      <rect x="290" y="560" width="500" height="440" />
      <path d="M290 560 Q540 250 790 560 Z" />
      <rect x="532" y="300" width="16" height="90" />
      <circle cx="540" cy="282" r="17" />
      <rect x="196" y="380" width="52" height="620" />
      <path d="M188 380 L222 268 L256 380 Z" />
      <rect x="832" y="380" width="52" height="620" />
      <path d="M824 380 L858 268 L892 380 Z" />
    </g>
    {[[420, 700], [620, 700]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y + 110} L${x} ${y + 34} Q${x + 34} ${y - 14} ${x + 68} ${y + 34} L${x + 68} ${y + 110} Z`}
        fill="#f6c453" opacity="0.92" />
    ))}
    <path d="M486 1000 L486 800 Q540 724 594 800 L594 1000 Z" fill="#f6c453" opacity="0.95" />
  </svg>
);

const PrayWindow: React.FC = () => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 36) * 5;
  return (
    <svg width="1080" height="1200" viewBox="0 0 1080 1200"
      style={{position: "absolute", bottom: 180, left: 0}}>
      <path d="M640 900 L640 300 Q800 150 960 300 L960 900 Z" fill="#16224c" />
      <circle cx="855" cy="360" r="58" fill="#f4ecd8"
        style={{filter: "drop-shadow(0 0 34px rgba(244,236,216,0.8))"}} />
      <polygon points="640,900 960,900 700,1200 300,1200" fill="#ffe9bd" opacity="0.13" />
      <g transform={`translate(0 ${bob})`} fill="#03040a">
        <circle cx="360" cy="640" r="52" />
        <path d="M360 692 Q300 830 292 1010 L438 1010 Q428 820 392 706 Z" />
        <path d="M392 770 Q470 720 500 640" stroke="#03040a" strokeWidth="40"
          strokeLinecap="round" fill="none" />
      </g>
      <rect x="230" y="1010" width="300" height="34" rx="10" fill="#7a2e35" />
    </svg>
  );
};

const SceneText: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - scene.start * FPS;
  const dur = (scene.end - scene.start) * FPS;
  const opacity = Math.min(
    interpolate(local, [0, 14], [0, 1], {extrapolateRight: "clamp"}),
    interpolate(local, [dur - 14, dur], [1, 0], {extrapolateLeft: "clamp"}));
  const p = spring({frame: local, fps, config: {damping: 16, stiffness: 90}});
  return (
    <>
      <AbsoluteFill style={{opacity, alignItems: "center", textAlign: "center",
        paddingTop: 170, direction: "rtl"}}>
        <div style={{fontFamily: amiri, fontWeight: 700, fontSize: 104, lineHeight: 1.6,
          color: GOLD, opacity: p, transform: `translateY(${(1 - p) * 40}px)`,
          textShadow: "0 0 34px rgba(243,205,138,0.65), 0 6px 30px rgba(0,0,0,0.8)"}}>
          {scene.keyword}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity, justifyContent: "flex-end", alignItems: "center",
        textAlign: "center", padding: "0 70px 150px", direction: "rtl"}}>
        <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 60, lineHeight: 1.55,
          color: "#ffffff", textShadow: "0 4px 26px rgba(0,0,0,0.95)"}}>
          {scene.subtitle}
        </div>
      </AbsoluteFill>
    </>
  );
};

export const NightStory: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const scene = scenes.find((s) => t >= s.start && t < s.end) ?? scenes[scenes.length - 1];
  const dawn = scene.kind === "sunrise" || scene.kind === "mosque" ? 0.75 : 0;
  const zoom = 1 + Math.sin(frame / 460) * 0.04;
  return (
    <AbsoluteFill>
      <Sky dawn={dawn} />
      <Audio src={staticFile("lecture.mp3")} />
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        {scene.kind === "book" ? <><Beam /><Book /></> : null}
        {scene.kind === "pray" ? <PrayWindow /> : null}
        {scene.kind === "crowd" ? <><Cityline /><Crowd /></> : null}
        {scene.kind === "bubble" ? <><Cityline /><Bubble /></> : null}
        {scene.kind === "scroll" ? <><Beam /><Scroll /></> : null}
        {scene.kind === "sunrise" ? <><Sunrise /><Cityline /></> : null}
        {scene.kind === "mosque" ? <Mosque /> : null}
        {scene.kind === "city" ? <Cityline /> : null}
      </AbsoluteFill>
      <SceneText key={scene.start} scene={scene} />
      <AbsoluteFill style={{justifyContent: "flex-end", alignItems: "center",
        paddingBottom: 52}}>
        <div style={{fontFamily: cairo, fontWeight: 800, fontSize: 38, color: "#dfe6ff",
          background: "rgba(10,16,38,0.72)", padding: "12px 36px", borderRadius: 999,
          border: "1.5px solid rgba(243,205,138,0.4)"}}>فضفض لي</div>
      </AbsoluteFill>
      <div style={{position: "absolute", bottom: 0, left: 0, height: 8,
        width: `${(frame / nightStoryDurationInFrames) * 100}%`,
        background: `linear-gradient(90deg, ${GOLD}, #fff2d8)`}} />
    </AbsoluteFill>
  );
};
