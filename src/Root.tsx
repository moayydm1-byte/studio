import React from "react";
import {Composition} from "remotion";
import {QuranCinematic, quranDurationInFrames} from "./QuranCinematic";
import {ServiceExplainer, serviceDurationInFrames} from "./ServiceExplainer";
import {CaptionedClip, captionedDurationInFrames} from "./CaptionedClip";
import {Thumbnail} from "./Thumbnail";
import {ServiceV2, serviceV2DurationInFrames} from "./ServiceV2";
import {HadithExplainer, hadithDurationInFrames} from "./HadithExplainer";
import {IllustratedExplainer, illustratedDurationInFrames} from "./IllustratedExplainer";
import {NightStory, nightStoryDurationInFrames} from "./NightStory";
import {CaptionStyles, captionStylesDurationInFrames} from "./CaptionStyles";
import {CartoonExplainer, cartoonDurationInFrames} from "./CartoonExplainer";

const FPS = 30;
export const Root: React.FC = () => (
  <>
    <Composition id="QuranCinematic" component={QuranCinematic}
      durationInFrames={quranDurationInFrames(FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="ServiceExplainer" component={ServiceExplainer}
      durationInFrames={serviceDurationInFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="CaptionedClip" component={CaptionedClip}
      durationInFrames={captionedDurationInFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="ServiceV2" component={ServiceV2}
      durationInFrames={serviceV2DurationInFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="HadithExplainer" component={HadithExplainer}
      durationInFrames={hadithDurationInFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="IllustratedExplainer" component={IllustratedExplainer}
      durationInFrames={illustratedDurationInFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="NightStory" component={NightStory}
      durationInFrames={nightStoryDurationInFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="CaptionStyles" component={CaptionStyles}
      durationInFrames={captionStylesDurationInFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="CartoonExplainer" component={CartoonExplainer}
      durationInFrames={cartoonDurationInFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="Thumbnail" component={Thumbnail}
      durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
