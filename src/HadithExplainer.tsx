import React from "react";
import {AbsoluteFill, Audio, Img, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig} from "remotion";
import {amiri, cairo} from "./fonts";
import {BlurSlide, GradientSweep} from "./motion";

// Fixed explainer template for verses, hadith and stories:
// calm cosmic background, gold title, one main line per scene synced to the
// speaker, a meaning line under it, progress bar. No music behind speech.
const GOLD = "#eec98c";
const FPS = 30;
export const hadithDurationInFrames = Math.ceil(206.7 * FPS);

type Scene = {start: number; end: number; main: string; meaning: string; source?: string};
const scenes: Scene[] = [
  {start: 0, end: 16, main: "الضرُّ والنفعُ بيدِ اللهِ وحدَه",
   meaning: "لا تقل: فلان ضرّني، فلان نفعني"},
  {start: 16, end: 36, main: "يَا غُلَامُ، إِنِّي أُعَلِّمُكَ كَلِمَاتٍ",
   meaning: "احفظ الله يحفظك، احفظ الله تجده تجاهك", source: "حديث ابن عباس رضي الله عنهما"},
  {start: 36, end: 59, main: "كيف أحفظُ الله؟",
   meaning: "العبارة التي تليها تبيّن كيف… بيقينٍ لا شكّ فيه"},
  {start: 59, end: 93, main: "لَوِ اجْتَمَعَتِ الْأُمَّةُ عَلَى أَنْ يَنْفَعُوكَ",
   meaning: "لن ينفعوك إلا بشيءٍ قد كتبه الله لك"},
  {start: 93, end: 125, main: "وَلَوِ اجْتَمَعُوا عَلَى أَنْ يَضُرُّوكَ",
   meaning: "لن يضروك إلا بشيءٍ قد كتبه الله عليك"},
  {start: 125, end: 150, main: "رُفِعَتِ الْأَقْلَامُ وَجَفَّتِ الصُّحُفُ",
   meaning: "كلامٌ لا يُزاد فيه ولا يُنقص، ولا يتغيّر ولا يتبدّل"},
  {start: 150, end: 175, main: "التسليمُ يحوّل الضررَ إلى مصلحة",
   meaning: "مجرد تسليمك أن الضرر كتبه الله… يغيّر أثره عليك"},
  {start: 175, end: 207, main: "﴿قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا﴾",
   meaning: "المصيبة بهذا الفهم لك… وليست عليك", source: "سورة التوبة ٥١"},
];

const Bg: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, hadithDurationInFrames], [1.12, 1.3]);
  const y = interpolate(frame, [0, hadithDurationInFrames], [24, -40]);
  return (
    <AbsoluteFill style={{overflow: "hidden", backgroundColor: "#04050c"}}>
      <Img src={staticFile("assets/nebula.jpg")} style={{width: "100%", height: "100%",
        objectFit: "cover", transform: `scale(${scale}) translateY(${y}px)`}} />
      <AbsoluteFill style={{background:
        "linear-gradient(180deg, rgba(3,4,10,0.72) 0%, rgba(3,4,10,0.34) 42%, rgba(3,4,10,0.85) 100%)"}} />
    </AbsoluteFill>
  );
};

const SceneView: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - scene.start * FPS;
  const dur = (scene.end - scene.start) * FPS;
  const opacity = Math.min(
    interpolate(local, [0, 18], [0, 1], {extrapolateRight: "clamp"}),
    interpolate(local, [dur - 18, dur], [1, 0], {extrapolateLeft: "clamp"}));
  const chip = spring({frame: local - 40, fps, config: {damping: 16, stiffness: 80}});
  return (
    <AbsoluteFill style={{opacity, justifyContent: "center", alignItems: "center",
      textAlign: "center", padding: 84, direction: "rtl"}}>
      <BlurSlide text={scene.main} style={{fontFamily: amiri, fontWeight: 700,
        fontSize: 96, lineHeight: 1.7, color: "#ffffff",
        textShadow: "0 6px 36px rgba(0,0,0,0.95)"}} />
      <div style={{width: interpolate(local, [24, 60], [0, 340],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"}), height: 5,
        background: GOLD, borderRadius: 3, margin: "46px 0",
        boxShadow: "0 0 22px rgba(238,201,140,0.8)"}} />
      <div style={{opacity: chip, transform: `translateY(${(1 - chip) * 44}px)`,
        fontFamily: cairo, fontWeight: 800, fontSize: 58, lineHeight: 1.65, color: GOLD,
        textShadow: "0 4px 26px rgba(0,0,0,0.9)"}}>{scene.meaning}</div>
      {scene.source ? (
        <div style={{marginTop: 40, opacity: chip, fontFamily: cairo, fontWeight: 700,
          fontSize: 42, color: "rgba(255,255,255,0.78)"}}>{scene.source}</div>
      ) : null}
    </AbsoluteFill>
  );
};

export const HadithExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const scene = scenes.find((s) => t >= s.start && t < s.end) ?? scenes[scenes.length - 1];
  return (
    <AbsoluteFill>
      <Bg />
      <Audio src={staticFile("lecture.mp3")} />
      <AbsoluteFill style={{alignItems: "center", paddingTop: 92}}>
        <GradientSweep text="احفظ الله يحفظك" delay={20}
          style={{fontFamily: cairo, fontWeight: 900, fontSize: 64, letterSpacing: 0}} />
      </AbsoluteFill>
      <SceneView key={scene.start} scene={scene} />
      <div style={{position: "absolute", bottom: 0, left: 0, height: 8,
        width: `${(frame / hadithDurationInFrames) * 100}%`,
        background: `linear-gradient(90deg, ${GOLD}, #fff2d8)`}} />
    </AbsoluteFill>
  );
};
