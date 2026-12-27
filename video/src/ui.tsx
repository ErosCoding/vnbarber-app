import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, anton, inter } from "./theme";

export const ease = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });

export const useSpring = (delay = 0, damping = 14) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass: 0.8 } });
};

// Entrada e saída suaves de cada cena.
export const Scene: React.FC<{ dur: number; children: React.ReactNode; bg?: string }> = ({ dur, children, bg = C.bg }) => {
  const f = useCurrentFrame();
  const o = Math.min(ease(f, 0, 10), ease(f, dur - 10, dur, 1, 0));
  return <AbsoluteFill style={{ background: bg, opacity: o, fontFamily: inter, color: C.ink }}>{children}</AbsoluteFill>;
};

export const Pole: React.FC<{ w?: number; h?: number; style?: React.CSSProperties }> = ({ w = 34, h = 200, style }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: w, height: h, borderRadius: w / 2, border: `4px solid ${C.ink}`, background: `repeating-linear-gradient(-45deg, ${C.red} 0 12px, #fff 12px 24px, ${C.blue} 24px 36px, #fff 36px 48px)`, backgroundSize: "48px 96px", backgroundPosition: `0 ${(f * 3) % 96}px`, boxShadow: "inset -8px 0 0 rgba(0,0,0,.2), inset 6px 0 0 rgba(255,255,255,.35)", ...style }} />
  );
};

// Título que sobe palavra por palavra.
export const Words: React.FC<{ text: string; delay?: number; size?: number; color?: string; accentFrom?: number; style?: React.CSSProperties }> = ({ text, delay = 0, size = 120, color = C.ink, accentFrom = 999, style }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontFamily: anton, fontSize: size, lineHeight: 0.98, textTransform: "uppercase", color, ...style }}>
      {text.split(" ").map((w, i) => {
        const t = ease(f, delay + i * 4, delay + i * 4 + 16);
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", marginRight: "0.22em", paddingBottom: "0.04em" }}>
            <span style={{ display: "inline-block", transform: `translateY(${(1 - t) * 110}%)`, color: i >= accentFrom ? C.y : undefined }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

export const Caption: React.FC<{ kicker: string; title: string; delay?: number }> = ({ kicker, title, delay = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: 110 }}>
      <div style={{ fontSize: 40, fontWeight: 700, color: C.y, opacity: ease(f, delay, delay + 12), transform: `translateY(${(1 - ease(f, delay, delay + 12)) * 20}px)` }}>{kicker}</div>
      <Words text={title} delay={delay + 4} size={96} />
    </div>
  );
};

// Celular com a tela dentro.
export const Phone: React.FC<{ children: React.ReactNode; delay?: number; top?: number }> = ({ children, delay = 0, top = 520 }) => {
  const s = useSpring(delay, 16);
  return (
    <div style={{ position: "absolute", left: 140, top, width: 800, height: 1500, borderRadius: 90, background: "#000", padding: 22, boxShadow: "0 60px 120px -40px rgba(255,200,0,.35), 0 0 0 3px #333", transform: `translateY(${(1 - s) * 700}px) rotate(${(1 - s) * -6}deg)` }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 70, overflow: "hidden", background: C.bg }}>{children}</div>
    </div>
  );
};

export const Pill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "16px 26px", borderRadius: 999, background: C.bg2, border: `2px solid ${C.line}`, fontSize: 36, fontWeight: 600, ...style }}>{children}</div>
);
