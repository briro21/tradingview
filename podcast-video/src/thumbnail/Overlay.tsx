import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ACCENT, Mood, Word, inter } from "./parts";

// Thumbnail from finished art (e.g. made in Google Flow): the art fills the frame, we add the words
// in the house font and the DISTILLED mark, so every thumbnail keeps the same type and corner.
export type OverlaySpec = {
  bg: string; mood: Mood;
  lines: { text: string; size: number; accent?: boolean }[];
  right?: number; left?: number; top: number; align?: "left" | "right" | "center";
};

export const ThumbOverlay: React.FC<OverlaySpec> = (p) => (
  <AbsoluteFill>
    <Img src={staticFile(p.bg)} style={{ width: 1280, height: 720, objectFit: "cover" }} />
    <div style={{ position: "absolute", top: p.top, right: p.right, left: p.left, textAlign: p.align || "right" }}>
      {p.lines.map((l, i) => <Word key={i} text={l.text} size={l.size} color={l.accent ? ACCENT[p.mood] : "#FFFFFF"} />)}
    </div>
    <div style={{ position: "absolute", right: 28, bottom: 24, fontFamily: inter, fontWeight: 800, fontSize: 22, letterSpacing: 4,
      color: "#FFFFFF", background: "rgba(0,0,0,0.45)", padding: "6px 14px", borderRadius: 6, border: `2px solid ${ACCENT[p.mood]}` }}>
      DISTILLED
    </div>
  </AbsoluteFill>
);

export const DEFAULT_OVERLAY: OverlaySpec = { bg: "thumbs/ep14_flow_A.jpg", mood: "warning", top: 160, right: 70, lines: [{ text: "TOO BIG", size: 190 }, { text: "TO FIRE?", size: 190, accent: true }] };
