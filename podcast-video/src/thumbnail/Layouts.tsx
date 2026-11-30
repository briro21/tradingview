import React from "react";
import { ACCENT, Character, CharSpec, Mood, Prop, PropName, Stage, Word } from "./parts";

// Five layouts, rotated by scripts/make_thumbnails.py (never the same layout twice in a row).
// Every word is drawn at >= 110 px so it stays readable at 168x94 (checked by the script).
export type Layout = "CloseUp" | "Versus" | "HeroProp" | "BigNumber" | "BeforeAfter";
export type ThumbSpec = {
  layout: Layout; mood: Mood; words: string[]; chars: CharSpec[];
  prop?: PropName; number?: string; before?: string; after?: string;
};
export const MIN_WORD_PX = 110;

const right = (top: number): React.CSSProperties => ({ position: "absolute", right: 56, top, textAlign: "right" });

export const ThumbFromSpec: React.FC<ThumbSpec> = (p) => {
  const a = ACCENT[p.mood];
  const c0 = p.chars[0], c1 = p.chars[1] || p.chars[0];
  const [w0 = "", w1 = ""] = p.words;
  switch (p.layout) {
    case "CloseUp":
      return (
        <Stage mood={p.mood}>
          {c0 && <Character c={c0} height={780} left={-70} accent={a} />}
          <div style={right(150)}><Word text={w0} size={170} /><Word text={w1} size={170} color={a} style={{ marginTop: 10 }} /></div>
        </Stage>
      );
    case "Versus":
      return (
        <Stage mood={p.mood}>
          {c0 && <Character c={c0} height={620} left={-40} accent={a} />}
          {c1 && <Character c={c1} height={620} left={790} flip accent={a} />}
          <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center" }}><Word text={w0} size={230} color={a} /></div>
          {w1 && <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center" }}><Word text={w1} size={120} /></div>}
        </Stage>
      );
    case "HeroProp":
      return (
        <Stage mood={p.mood}>
          {c0 && <Character c={c0} height={600} left={-30} accent={a} />}
          <Prop name={p.prop || "chip"} size={470} accent={a} style={{ position: "absolute", right: 90, top: 170 }} />
          <div style={right(30)}><Word text={[w0, w1].filter(Boolean).join(" ")} size={130} color={a} /></div>
        </Stage>
      );
    case "BigNumber":
      return (
        <Stage mood={p.mood}>
          {c0 && <Character c={c0} height={440} left={-20} accent={a} />}
          <div style={right(90)}><Word text={p.number || w0} size={330} color={a} />{w1 || (p.number && w0) ? <Word text={p.number ? w0 + (w1 ? " " + w1 : "") : w1} size={120} style={{ marginTop: 10 }} /> : null}</div>
        </Stage>
      );
    case "BeforeAfter":
      return (
        <Stage mood={p.mood}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 640, height: 720, background: "rgba(255,255,255,0.07)" }} />
          <div style={{ position: "absolute", left: 632, top: 0, width: 16, height: 720, background: a }} />
          {c0 && <Character c={c0} height={520} left={110} accent={a} />}
          {c1 && <Character c={c1} height={520} left={750} accent={a} />}
          <div style={{ position: "absolute", left: 0, width: 640, top: 40, textAlign: "center" }}><Word text={p.before || w0} size={120} /></div>
          <div style={{ position: "absolute", left: 640, width: 640, top: 40, textAlign: "center" }}><Word text={p.after || w1} size={120} color={a} /></div>
        </Stage>
      );
  }
};

export const DEFAULT_SPEC: ThumbSpec = { layout: "CloseUp", mood: "crisis", words: ["SAMPLE", "TEXT?"], chars: [{ name: "Expert", expression: "shocked" }] };
