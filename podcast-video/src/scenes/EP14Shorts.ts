import { Beat } from "../board/Board";
import { A, H, I, N, O, T } from "../board/dsl";
import { theme } from "../theme";

const { red } = theme;

// Shorts for Episode 14 (hybrid pilot: Jensen Huang back at Nvidia after 11 days).
// Vertical panel 1000x1300, centre x=500. No photos: icons and type only.

/** Witt: "not an ethics board", +31%, too big to fire. */
export const SH30: Beat[] = [
  { at: "Nvidia's board took Jensen", drawn: true, items: [N(11, 500, 380, { suffix: " DAYS", size: 200, color: red }), H("then Nvidia took Jensen Huang back", 500, 560, { size: 64, at: "back" })] },
  { at: "Why? His biographer, Stephen", items: [I("book", 500, 300, 2), H("Stephen Witt, Huang's biographer", 500, 520, { size: 60, at: "Stephen" }), T("\"NOT AN ETHICS", 500, 680, { size: 100, at: "ethics" }), T("BOARD\"", 500, 810, { size: 110, color: red, at: "ethics" }), H("its job: make the stock go up", 500, 950, { size: 60, at: "stock price" })] },
  { at: "The day he returned,", items: [I("arrowUp", 500, 330, 2.2), T("+31%", 500, 640, { size: 220, color: red, at: "31%" })] },
  { at: "Witt's verdict: he's too", items: [T("\"TOO BIG", 500, 340, { size: 150 }), T("TO FIRE\"", 500, 500, { size: 150, color: red, at: "fire" }), H("full story on the channel", 500, 720, { size: 64, at: "full story" }), I("bell", 500, 930, 1.5, { at: "channel" }), O(500, 930, 200, 200, red, { at: "channel" })] },
];

/** Galloway's counterpoint: no God in business. */
export const SH31: Beat[] = [
  { at: "Is Jensen Huang really", drawn: true, items: [T("TOO BIG", 500, 340, { size: 160 }), T("TO FIRE?", 500, 510, { size: 160, color: red }), H("Scott Galloway says no", 500, 700, { size: 70, at: "says no" })] },
  { at: "There is no God", items: [I("crown", 500, 320, 2.2), T("\"NO GOD", 500, 620, { size: 140, at: "God" }), T("IN BUSINESS\"", 500, 770, { size: 120, color: red, at: "business" })] },
  { at: "When Steve Jobs died,", items: [I("chart", 500, 300, 2), H("Apple after Steve Jobs died", 500, 520, { size: 60 }), H("\"finished\"?", 500, 620, { size: 70, at: "finished" }), N(14, 500, 800, { prefix: "~", suffix: "x", size: 200, color: red, at: "14" })] },
  { at: "Great founders, in his", items: [T("GREAT FOUNDERS", 500, 300, { size: 110 }), H("build companies that outlive them", 500, 440, { size: 60, at: "outlive" }), A(500, 540, 500, 640, red), H("full story on the channel", 500, 740, { size: 64, at: "full story" }), I("bell", 500, 940, 1.5, { at: "channel" }), O(500, 940, 200, 200, red, { at: "channel" })] },
];
