import React from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig} from "remotion";
import {cairo} from "./fonts";

// Cartoon explainer (style idea adopted from reel-studio, Apache-2.0):
// a drawn character explains instead of you, points at cards as they appear,
// title writes itself word by word. Character is our own SVG drawing.
const GOLD = "#e8a33d";
const FPS = 30;
export const cartoonDurationInFrames = 720; // 24s demo

const Character: React.FC<{pointing: boolean}> = ({pointing}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 16) * 7;
  const mouth = 6 + Math.abs(Math.sin(frame / 3.2)) * 13;
  const arm = pointing ? -38 + Math.sin(frame / 12) * 7 : 24;
  const blink = frame % 130 < 6 ? 0.12 : 1;
  return (
    <svg width="620" height="980" viewBox="0 0 620 980"
      style={{position: "absolute", bottom: 90, left: 30}}>
      <g transform={`translate(0 ${bob})`}>
        {/* legs + shoes */}
        <rect x="238" y="760" width="52" height="150" rx="22" fill="#31456e" />
        <rect x="322" y="760" width="52" height="150" rx="22" fill="#31456e" />
        <ellipse cx="252" cy="922" rx="52" ry="20" fill="#22242e" />
        <ellipse cx="368" cy="922" rx="52" ry="20" fill="#22242e" />
        {/* body: thobe */}
        <path d="M310 360 Q196 386 182 560 L196 800 Q310 836 424 800 L438 560 Q424 386 310 360 Z"
          fill="#f2ead8" />
        <path d="M310 360 L310 812" stroke="#d8cbb0" strokeWidth="6" />
        {[470, 560, 650].map((y, i) => (
          <circle key={i} cx="310" cy={y} r="8" fill="#c9b48a" />
        ))}
        {/* left arm down */}
        <path d="M206 430 Q140 560 150 690" stroke="#f2ead8" strokeWidth="62"
          strokeLinecap="round" fill="none" />
        <circle cx="152" cy="706" r="30" fill="#c98a5e" />
        {/* right arm pointing at cards */}
        <g transform={`rotate(${arm} 420 440)`}>
          <path d="M420 440 Q520 500 566 600" stroke="#f2ead8" strokeWidth="62"
            strokeLinecap="round" fill="none" />
          <circle cx="572" cy="612" r="30" fill="#c98a5e" />
          <rect x="588" y="588" width="52" height="20" rx="10" fill="#c98a5e" />
        </g>
        {/* head */}
        <circle cx="310" cy="252" r="118" fill="#d99a68" />
        <path d="M196 300 Q310 430 424 300 Q420 420 310 438 Q200 420 196 300 Z" fill="#3a2c22" />
        <ellipse cx="310" cy="352" rx="34" ry={mouth} fill="#7a3b2e" />
        <g transform={`translate(310 238) scale(1 ${blink}) translate(-310 -238)`}>
          <circle cx="262" cy="238" r="13" fill="#22242e" />
          <circle cx="358" cy="238" r="13" fill="#22242e" />
          <circle cx="266" cy="233" r="4.5" fill="#ffffff" />
          <circle cx="362" cy="233" r="4.5" fill="#ffffff" />
        </g>
        <path d="M232 200 Q262 182 292 198" stroke="#3a2c22" strokeWidth="11"
          strokeLinecap="round" fill="none" />
        <path d="M328 198 Q358 182 388 200" stroke="#3a2c22" strokeWidth="11"
          strokeLinecap="round" fill="none" />
        <ellipse cx="310" cy="282" rx="15" ry="22" fill="#c98a5e" />
        {/* cap */}
        <path d="M196 216 Q310 92 424 216 L424 186 Q310 66 196 186 Z" fill="#ffffff" />
        <path d="M196 216 Q310 150 424 216" stroke="#d8cbb0" strokeWidth="7" fill="none" />
      </g>
    </svg>
  );
};

const Card: React.FC<{title: string; desc: string; delay: number; top: number}> =
({title, desc, delay, top}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - delay, fps, config: {damping: 13, stiffness: 95}});
  return (
    <div style={{position: "absolute", top, right: 56, width: 520, direction: "rtl",
      textAlign: "right", padding: "30px 38px", borderRadius: 30, opacity: p,
      transform: `translateX(${(1 - p) * 160}px) scale(${0.9 + p * 0.1})`,
      background: "#ffffff", boxShadow: "0 24px 54px rgba(30,40,80,0.22)",
      borderRight: `12px solid ${GOLD}`}}>
      <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 56, color: "#1d2a4a"}}>{title}</div>
      <div style={{fontFamily: cairo, fontWeight: 700, fontSize: 40, color: "#5a6a8a",
        marginTop: 6, lineHeight: 1.5}}>{desc}</div>
    </div>
  );
};

const TitleWords: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  const shown = Math.min(words.length, Math.floor(frame / 13) + 1);
  return (
    <div style={{display: "flex", gap: 22, direction: "rtl", justifyContent: "center",
      flexWrap: "wrap", padding: "0 60px"}}>
      {words.slice(0, shown).map((w, i) => (
        <span key={i} style={{fontFamily: cairo, fontWeight: 900, fontSize: 96,
          color: i === shown - 1 ? GOLD : "#1d2a4a"}}>{w}</span>
      ))}
    </div>
  );
};

const Scene: React.FC<{title: string; cards: {title: string; desc: string}[]}> =
({title, cards}) => (
  <AbsoluteFill style={{background:
    "linear-gradient(180deg,#fdf6e9 0%,#f7ead2 58%,#efdcba 100%)"}}>
    <AbsoluteFill style={{alignItems: "center", paddingTop: 150}}>
      <TitleWords text={title} />
    </AbsoluteFill>
    <Character pointing={cards.length > 0} />
    {cards.map((c, i) => (
      <Card key={i} title={c.title} desc={c.desc} delay={50 + i * 78} top={470 + i * 300} />
    ))}
  </AbsoluteFill>
);

export const CartoonExplainer: React.FC = () => (
  <AbsoluteFill>
    <Audio src={staticFile("music/upbeat.mp3")} volume={(f) => Math.min(
      interpolate(f, [0, 40], [0, 0.22], {extrapolateRight: "clamp"}),
      interpolate(f, [cartoonDurationInFrames - 60, cartoonDurationInFrames],
        [0.22, 0], {extrapolateLeft: "clamp"}))} />
    <Sequence durationInFrames={240}>
      <Scene title="أهلاً بيك في الباشري" cards={[]} />
    </Sequence>
    <Sequence from={240} durationInFrames={300}>
      <Scene title="بنخدمك في شنو؟" cards={[
        {title: "إرشاد ومتابعة", desc: "خطوة خطوة لحد ما تخلص"},
        {title: "توثيقات ومستندات", desc: "ملفك مرتب وجاهز"},
      ]} />
    </Sequence>
    <Sequence from={540} durationInFrames={180}>
      <Scene title="راسلنا واتساب" cards={[
        {title: "بطاقات صحية وتطعيمات", desc: "وننبهك بأي نقص من بدري"},
      ]} />
    </Sequence>
  </AbsoluteFill>
);
