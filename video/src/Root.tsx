import React from "react";
import { Composition } from "remotion";
import { Apresentacao, FPS, TOTAL } from "./Video";

export const Root: React.FC = () => (
  <Composition id="Apresentacao" component={Apresentacao} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
