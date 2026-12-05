import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { AngyUnboxing, FPS, TOTAL_FRAMES } from "./angy/AngyUnboxing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="AngyUnboxing"
        component={AngyUnboxing}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
