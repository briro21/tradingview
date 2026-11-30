import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

// Thumbnail system (hybrid format, Nov 30): our own paper-cutout style. Real people appear only as
// illustrated characters (assets/characters/<slug>/<mood>.png, or the drawn figure below) with
// expressions and symbols; never doing alleged acts.

export const anton = loadAnton().fontFamily;
export const inter = loadInter().fontFamily;

export type Mood = "crisis" | "win" | "warning" | "mystery";
export const ACCENT: Record<Mood, string> = { crisis: "#FF3B30", win: "#2ECC71", warning: "#FFC83D", mystery: "#A970FF" };
const BG: Record<Mood, [string, string]> = {
  crisis: ["#2A0B12", "#0E0A14"], win: ["#06281C", "#081218"], warning: ["#2B2108", "#10131C"], mystery: ["#1D0F33", "#0B0B18"],
};
export type Expression = "neutral" | "confident" | "smug" | "worried" | "panic" | "shocked" | "sweating" | "angry";
export type CharSpec = { name: string; expression: Expression; src?: string };

/** Background: mood gradient + subtle paper texture + the DISTILLED mark (same corner every time). */
export const Stage: React.FC<{ mood: Mood; children: React.ReactNode }> = ({ mood, children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 70% 40%, ${BG[mood][0]} 0%, ${BG[mood][1]} 75%)` }}>
    <svg width="1280" height="720" style={{ position: "absolute", inset: 0, opacity: 0.18, mixBlendMode: "overlay" }}>
      <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="1280" height="720" filter="url(#paper)" />
    </svg>
    {children}
    <div style={{ position: "absolute", right: 28, bottom: 24, fontFamily: inter, fontWeight: 800, fontSize: 22, letterSpacing: 4,
      color: "#FFFFFF", background: "rgba(0,0,0,0.45)", padding: "6px 14px", borderRadius: 6, border: `2px solid ${ACCENT[mood]}` }}>
      DISTILLED
    </div>
  </AbsoluteFill>
);

/** Bold white word(s) with a dark outline. */
export const Word: React.FC<{ text: string; size: number; color?: string; style?: React.CSSProperties }> = ({ text, size, color = "#FFFFFF", style }) => (
  <div style={{ fontFamily: anton, fontSize: size, lineHeight: 0.95, color, textTransform: "uppercase", whiteSpace: "nowrap",
    WebkitTextStroke: `${Math.max(4, size * 0.045)}px #0A0A0F`, paintOrder: "stroke fill",
    textShadow: "0 8px 0 rgba(0,0,0,0.55)", ...style }}>{text}</div>
);

const EYES: Record<Expression, [number, number, number, number, number]> = {
  // brow lift, brow tilt, eye height, mouth curve, mouth open
  neutral: [0, 0, 1, 0.1, 0], confident: [0, -0.15, 0.85, 0.45, 0], smug: [0.05, -0.25, 0.6, 0.35, 0],
  worried: [-0.12, 0.3, 1, -0.3, 0], panic: [-0.2, 0.45, 1.35, -0.2, 0.6], shocked: [-0.25, 0, 1.4, 0, 0.8],
  sweating: [-0.1, 0.3, 1.1, -0.15, 0.2], angry: [0.12, -0.45, 0.8, -0.35, 0.15],
};

/** A character: the supplied expression PNG, or a drawn paper-cutout figure; always with a name tag. */
export const Character: React.FC<{ c: CharSpec; height: number; left: number; bottom?: number; flip?: boolean; accent: string }> = ({ c, height, left, bottom = -30, flip, accent }) => {
  const m = EYES[c.expression] || EYES.neutral;
  return (
    <div style={{ position: "absolute", left, bottom, height, width: height * 0.8, transform: flip ? "scaleX(-1)" : undefined }}>
      {c.src ? (
        <Img src={staticFile(c.src)} style={{ height: "100%", width: "100%", objectFit: "contain", filter: "drop-shadow(0 10px 0 rgba(0,0,0,0.45))" }} />
      ) : (
        <svg viewBox="-120 -130 240 330" style={{ height: "100%", width: "100%", filter: "drop-shadow(0 10px 0 rgba(0,0,0,0.45))" }}>
          <rect x="-112" y="72" width="224" height="140" rx="56" fill="#FFFFFF" />
          <rect x="-104" y="80" width="208" height="130" rx="50" fill="#2E4470" />
          <path d="M-26 80 L0 124 L26 80 Z" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="98" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="90" fill="#F1DDBF" />
          <path d="M-84 -42 A86 54 0 0 1 84 -42 Z" fill="#2A2420" />
          {[-1, 1].map((s) => (
            <g key={s}>
              <ellipse cx={s * 32} cy={-4} rx={9} ry={12 * m[2]} fill="#1B2130" />
              <line x1={s * 16} y1={-27 + m[0] * 90 + m[1] * 22} x2={s * 47} y2={-27 + m[0] * 90 - m[1] * 22} stroke="#1B2130" strokeWidth={7} strokeLinecap="round" />
            </g>
          ))}
          {m[4] > 0.05
            ? <ellipse cx="0" cy="38" rx="18" ry={18 * m[4] + 4} fill="#1B2130" />
            : <path d={`M-27 36 Q0 ${36 + m[3] * 45} 27 36`} stroke="#1B2130" strokeWidth={7} fill="none" strokeLinecap="round" />}
          {c.expression === "sweating" && <ellipse cx="70" cy="-18" rx="7" ry="12" fill="#7FC3F0" />}
        </svg>
      )}
      <div style={{ position: "absolute", left: "50%", bottom: height * 0.14, transform: `translateX(-50%) rotate(-3deg)${flip ? " scaleX(-1)" : ""}`,
        background: accent, color: "#111", fontFamily: inter, fontWeight: 800, fontSize: Math.max(22, height * 0.06), padding: "4px 14px", borderRadius: 8, whiteSpace: "nowrap" }}>
        {c.name}
      </div>
    </div>
  );
};

/** Props drawn as flat paper shapes (assets/props/*.svg hold the same shapes for reuse). */
export type PropName = "chip" | "money" | "chartDown" | "piggy" | "building" | "warning";
export const Prop: React.FC<{ name: PropName; size: number; accent: string; style?: React.CSSProperties }> = ({ name, size, accent, style }) => {
  const s = { width: size, height: size, filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.45))", ...style };
  const P: Record<PropName, React.ReactNode> = {
    chip: (<><rect x="20" y="20" width="60" height="60" rx="8" fill="#20283A" stroke="#fff" strokeWidth="3" /><rect x="34" y="34" width="32" height="32" rx="4" fill={accent} />{[28, 40, 52, 64, 72].map((v) => <g key={v} stroke="#fff" strokeWidth="3"><line x1={v} y1="8" x2={v} y2="20" /><line x1={v} y1="80" x2={v} y2="92" /><line x1="8" y1={v} x2="20" y2={v} /><line x1="80" y1={v} x2="92" y2={v} /></g>)}</>),
    money: (<>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * 4} ${-k * 9})`}><rect x="10" y="52" width="80" height="34" rx="4" fill="#3FAF6A" stroke="#fff" strokeWidth="3" /><circle cx="50" cy="69" r="10" fill="#E8F7EE" /></g>)}</>),
    chartDown: (<><rect x="8" y="8" width="84" height="84" rx="6" fill="#F4ECD8" /><polyline points="16,24 38,40 52,34 84,78" stroke={accent} strokeWidth="7" fill="none" strokeLinejoin="round" /><path d="M74 80 L86 80 L84 66" stroke={accent} strokeWidth="7" fill="none" /></>),
    piggy: (<><ellipse cx="50" cy="56" rx="38" ry="28" fill="#F4A6B8" stroke="#fff" strokeWidth="3" /><circle cx="82" cy="50" r="9" fill="#F28CA4" /><rect x="40" y="26" width="18" height="5" rx="2" fill="#7A2E44" /><circle cx="66" cy="46" r="3" fill="#2A1820" /></>),
    building: (<><rect x="24" y="14" width="52" height="78" fill="#C9D3E6" stroke="#fff" strokeWidth="3" />{[24, 38, 52, 66].map((y) => [34, 50, 66].map((x) => <rect key={`${x}${y}`} x={x - 5} y={y} width="10" height="8" fill="#2E4470" />))}</>),
    warning: (<><path d="M50 8 L94 88 L6 88 Z" fill={accent} stroke="#111" strokeWidth="5" strokeLinejoin="round" /><rect x="45" y="34" width="10" height="30" rx="4" fill="#111" /><circle cx="50" cy="74" r="6" fill="#111" /></>),
  };
  return <svg viewBox="0 0 100 100" style={s}>{P[name]}</svg>;
};
