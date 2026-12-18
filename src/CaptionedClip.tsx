import React from "react";
import {AbsoluteFill, Audio, OffthreadVideo, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig} from "remotion";
import {cairo, amiri} from "./fonts";

const GOLD = "#eec98c";

// Word timings from speech recognition, text corrected by hand.
type Phrase = {words: {w: string; at: number}[]; until: number; meaning?: string};
const PHRASES: Phrase[] = [
  {until: 2.4, words: [["أنت",0.05],["لا",0.47],["تستغني",0.61],["عن",1.03],["الله",1.19],["مطلقاً",1.39]].map(([w,at]) => ({w: w as string, at: at as number}))},
  {until: 6.1, meaning: "الاحتياج لله ليس وقت الأزمات فقط",
   words: [["ما",2.51],["تحتاجش",2.97],["إلى",3.67],["الله",3.85],["عندما",3.99],["تحصل",4.39],["لك",5.25],["مشكلة",5.41],["فحسب",5.73]].map(([w,at]) => ({w: w as string, at: at as number}))},
  {until: 9.0, meaning: "مع كل نَفَس… أنت محتاج إليه",
   words: [["أنت",6.17],["محتاج",6.71],["إلى",7.57],["الله",7.79],["على",8.05],["مدار",8.19],["النَّفَس",8.53]].map(([w,at]) => ({w: w as string, at: at as number}))},
  {until: 12.3, meaning: "الشعراء ٧٩ · رزقك وطعامك وشرابك منه",
   words: [["وَالَّذِي",8.99],["هُوَ",10.11],["يُطْعِمُنِي",10.27],["وَيَسْقِينِ",10.99]].map(([w,at]) => ({w: w as string, at: at as number}))},
  {until: 15.5, meaning: "الشعراء ٨٠ · الشفاء بيده وحده",
   words: [["وَإِذَا",12.37],["مَرِضْتُ",13.51],["فَهُوَ",14.19],["يَشْفِينِ",15.03]].map(([w,at]) => ({w: w as string, at: at as number}))},
  {until: 18.6, meaning: "الشعراء ٨١ · الموت والبعث بيده",
   words: [["وَالَّذِي",15.57],["يُمِيتُنِي",16.79],["ثُمَّ",17.43],["يُحْيِينِ",17.9]].map(([w,at]) => ({w: w as string, at: at as number}))},
  {until: 21.4, words: [["وبالتالي",18.63],["تتحقق",19.65],["هنا",20.4]].map(([w,at]) => ({w: w as string, at: at as number}))},
  {until: 24.9, meaning: "حسن الظن بالله: لا غنى عنه أبداً",
   words: [["وتكتمل",21.53],["الفكرة",22.43],["عن",22.85],["ظن",23.07],["الإنسان",23.29],["برب",23.79],["العالمين",24.07]].map(([w,at]) => ({w: w as string, at: at as number}))},
  {until: 27.9, words: [["أنه",24.97],["لا",25.57],["يستغني",25.83],["عنه",26.57],["مطلقاً",27.07]].map(([w,at]) => ({w: w as string, at: at as number}))},
];

export const captionedDurationInFrames = Math.round(27.9 * 30);

export const CaptionedClip: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;
  const phrase = PHRASES.find((p) => t < p.until) ?? PHRASES[PHRASES.length - 1];
  const p = spring({frame: frame % 12, fps, config: {damping: 18, stiffness: 120}});
  return (
    <AbsoluteFill style={{backgroundColor: "#000"}}>
      <OffthreadVideo src={staticFile("clip.mp4")}
        style={{width: "100%", height: "100%", objectFit: "cover"}} />
      <Audio src={staticFile("music/calm.mp3")} loop
        volume={(f) => Math.min(
          interpolate(f, [0, 50], [0, 0.07], {extrapolateRight: "clamp"}),
          interpolate(f, [durationInFrames - 60, durationInFrames], [0.07, 0],
            {extrapolateLeft: "clamp"}))} />
      <AbsoluteFill style={{background:
        "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.72) 100%)"}} />
      {/* title */}
      <div style={{position: "absolute", top: 84, width: "100%", textAlign: "center",
        fontFamily: amiri, fontWeight: 700, fontSize: 58, color: GOLD, direction: "rtl",
        textShadow: "0 0 28px rgba(238,201,140,0.55), 0 3px 16px rgba(0,0,0,0.9)",
        opacity: interpolate(frame, [0, 24], [0, 1], {extrapolateRight: "clamp"})}}>
        لا تستغني عن الله مطلقاً
      </div>
      {/* meaning chip */}
      {phrase.meaning && (
        <div style={{position: "absolute", top: 196, width: "100%", display: "flex",
          justifyContent: "center"}}>
          <div style={{fontFamily: cairo, fontWeight: 700, fontSize: 40, color: "#fff",
            direction: "rtl", background: "rgba(8,12,26,0.62)", border: `2px solid ${GOLD}`,
            borderRadius: 999, padding: "14px 42px",
            boxShadow: "0 0 26px rgba(238,201,140,0.35)"}}>
            {phrase.meaning}
          </div>
        </div>
      )}
      {/* word-by-word captions */}
      <div style={{position: "absolute", bottom: 250, width: "100%", textAlign: "center",
        direction: "rtl", fontFamily: cairo, fontWeight: 900, fontSize: 76,
        lineHeight: 1.6, padding: "0 60px"}}>
        {phrase.words.map((word, i) => {
          const lit = t >= word.at;
          const isCurrent = lit && (i === phrase.words.length - 1 || t < phrase.words[i + 1].at);
          return (
            <span key={i} style={{
              display: "inline-block", margin: "0 10px",
              color: isCurrent ? GOLD : lit ? "#ffffff" : "rgba(255,255,255,0.45)",
              transform: isCurrent ? `scale(${1 + p * 0.08})` : "scale(1)",
              textShadow: isCurrent
                ? "0 0 30px rgba(238,201,140,0.7), 0 4px 20px rgba(0,0,0,0.9)"
                : "0 4px 20px rgba(0,0,0,0.9)",
            }}>{word.w}</span>
          );
        })}
      </div>
      {/* progress */}
      <div style={{position: "absolute", bottom: 0, left: 0, height: 10,
        width: `${(frame / durationInFrames) * 100}%`, background: GOLD,
        boxShadow: "0 0 18px rgba(238,201,140,0.8)"}} />
    </AbsoluteFill>
  );
};
