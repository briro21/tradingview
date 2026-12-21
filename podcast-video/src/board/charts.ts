import { Item } from "./Board";

// Rich scene items for the motion engine (epN-reel/film.js), after Lemo-Opuscar styles:
// BARS / LINE = Data Storytelling (paper + pencil), SHEET = Spreadsheet film, FLOW = concept
// diagram, TIMELINE = Visual Investigation clock. Each row can carry its own `at` phrase so the
// mark lands on the word that says it. Only the motion engine draws these (not the Remotion board).

export type Row = { label: string; value?: number; text?: string; at?: string; hi?: boolean; color?: "red" | "amber" | "lime" | "blue" };
type Common = { title?: string; note?: string; noteAt?: string; at?: string };

const item = (o: object): Item => ({ x: 800, y: 450, ...o }) as unknown as Item;

/** Horizontal bars that grow on their words; `hi` bar in red with a pencil ring + note. */
export const BARS = (title: string, rows: Row[], o: Common & { unit?: string } = {}): Item => item({ k: "bars", title, rows, ...o });
/** A line through points (left to right), each landing on its word. */
export const LINE = (title: string, rows: Row[], o: Common = {}): Item => item({ k: "line", title, rows, ...o });
/** A spreadsheet: formula typed in the bar, cells filling row by row, conditional colours. */
export const SHEET = (title: string, rows: Row[], o: Common & { formula?: string } = {}): Item => item({ k: "sheet", title, rows, ...o });
/** Nodes around a centre; arrows draw in and money dots flow (dir "in"), or a closed loop. */
export const FLOW = (center: string, rows: Row[], o: Common & { dir?: "in" | "loop"; amount?: string } = {}): Item => item({ k: "flow", title: center, rows, ...o });
/** Dated cards on one clock; `hi` card pulses red. */
export const TIMELINE = (title: string, rows: Row[], o: Common = {}): Item => item({ k: "timeline", title, rows, ...o });

/** An illustrated expert (cutout style): uses assets/characters/<slug>/<mood>.png if it exists,
 *  else a paper-cutout figure; always with a name tag. No photos of real people in cutout films. */
export type Mood = "neutral" | "confident" | "smug" | "worried" | "panic" | "shocked" | "sweating" | "angry" | "curious" | "skeptical" | "serious" | "knowing" | "warning" | "excited" | "thoughtful" | "explaining" | "dismissive" | "laughing" | "furious" | "pushing_back" | "surprised" | "sad" | "stop" | "oath" | "visionary";
export const EXPERT = (name: string, mood: Mood, x: number, y: number, s = 1, o: { at?: string; role?: string } = {}): Item =>
  ({ k: "expert", name, mood, x, y, s, ...o }) as unknown as Item;
/** A direct quote on a paper card. Only words that are in the transcript (scripts/check_script.py). */
export const QUOTE = (text: string, source: string, o: { at?: string; x?: number; y?: number; w?: number } = {}): Item =>
  ({ k: "quote", text, source, x: 800, y: 430, ...o }) as unknown as Item;

/** Full-bleed cut-paper illustration behind the shot (cutout films): assets/scenes/<name>.jpg. */
export const SCENE = (name: string, o: { at?: string; dim?: number } = {}): Item => item({ k: "scene", src: name, ...o });
