import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {cairo} from "./fonts";

// Still cover image for reels/posts. Render with:
// npx remotion still src/index.ts Thumbnail out/thumbnail.png
export const thumbnail = {
  image: "assets/nebula.jpg",
  title: "لا تستغني عن الله",
  subtitle: "مطلقاً… مع كل نَفَس",
};

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#04050c"}}>
    <Img src={staticFile(thumbnail.image)}
      style={{width: "100%", height: "100%", objectFit: "cover"}} />
    <AbsoluteFill style={{background:
      "linear-gradient(180deg, rgba(3,4,10,0.55) 0%, rgba(3,4,10,0.05) 45%, rgba(3,4,10,0.82) 100%)"}} />
    <AbsoluteFill style={{justifyContent: "flex-end", alignItems: "center",
      textAlign: "center", padding: 90, direction: "rtl"}}>
      <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 118, lineHeight: 1.35,
        color: "#ffffff", textShadow: "0 6px 34px rgba(0,0,0,0.95)"}}>{thumbnail.title}</div>
      <div style={{fontFamily: cairo, fontWeight: 900, fontSize: 72, color: "#eec98c",
        marginTop: 18, textShadow: "0 0 30px rgba(238,201,140,0.6)"}}>{thumbnail.subtitle}</div>
    </AbsoluteFill>
  </AbsoluteFill>
);
