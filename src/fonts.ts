import {loadFont} from "@remotion/fonts";
import {staticFile} from "remotion";

// Fonts are bundled in public/fonts so rendering never depends on a CDN.
loadFont({family: "Amiri", url: staticFile("fonts/Amiri-Regular.ttf"), weight: "400"});
loadFont({family: "Amiri", url: staticFile("fonts/Amiri-Bold.ttf"), weight: "700"});
loadFont({family: "Cairo", url: staticFile("fonts/Cairo.ttf")});
loadFont({family: "Inter", url: staticFile("fonts/Inter.ttf")});

export const amiri = "Amiri";
export const cairo = "Cairo";
export const inter = "Inter";
