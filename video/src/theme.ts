import { staticFile } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

export const anton = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const inter = loadInter("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin", "latin-ext"] }).fontFamily;

export const C = { bg: "#0b0b0b", bg2: "#151515", line: "#2a2a2a", ink: "#f5f2ea", mute: "#b3ada1", y: "#ffc800", red: "#e11d2a", blue: "#1d4ed8", wa: "#25d366" };

// No player da prévia as imagens ficam ao lado da página; no Remotion, em public/.
export const img = (name: string) => {
  const base = typeof window !== "undefined" ? (window as unknown as { __VN_ASSETS__?: string }).__VN_ASSETS__ : undefined;
  return base ? `${base}${name}` : staticFile(name);
};
