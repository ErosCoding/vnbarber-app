import React from "react";
import { createRoot } from "react-dom/client";
import { Player } from "@remotion/player";
import { Apresentacao, FPS, TOTAL } from "../src/Video";

(window as unknown as { __VN_ASSETS__: string }).__VN_ASSETS__ = "./";

createRoot(document.getElementById("app")!).render(
  <Player component={Apresentacao} durationInFrames={TOTAL} fps={FPS} compositionWidth={1080} compositionHeight={1920} controls loop autoPlay={false} clickToPlay style={{ width: "100%", height: "100%" }} />,
);
