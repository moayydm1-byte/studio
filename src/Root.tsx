import React from "react";
import {Composition} from "remotion";
import {QuranCinematic, quranDurationInFrames} from "./QuranCinematic";
import {ServiceExplainer, serviceDurationInFrames} from "./ServiceExplainer";

const FPS = 30;
export const Root: React.FC = () => (
  <>
    <Composition id="QuranCinematic" component={QuranCinematic}
      durationInFrames={quranDurationInFrames(FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="ServiceExplainer" component={ServiceExplainer}
      durationInFrames={serviceDurationInFrames} fps={FPS} width={1080} height={1920} />
  </>
);
