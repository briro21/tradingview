import { Beat } from "../../board/Board";
import { H, N, PROP, T } from "../../board/dsl";
import { EXPERT, SCENE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;
// Short SH33 (from Ep16): the $80.7B loss and its twist. Portrait stage 900x1600, centre x=450.

const S00: Beat[] = [
  {
    at: "Anthropic lost $80.7 billion in",
    items: [
      SCENE("bg_night_sea"),
      T("$80.7B LOSS", 450, 260, { size: 130, color: red }),
      H("Anthropic, in six months", 450, 380, { size: 54, at: "six months" }),
      PROP("ice_base", 450, 790, 440, { enter: "rise", idle: "bob", glow: "rgba(255,80,40,0.9)" }),
      PROP("ice_tip", 450, 520, 160, { enter: "pop", idle: "bob" }),
      T("OR DID IT?", 450, 1010, { size: 110, at: "Or did it" }),
    ],
  },
  {
    at: "According to reporting on its",
    items: [
      SCENE("scene_fine_print", { dim: 0.6 }),
      H("per reporting on its IPO filing", 450, 220, { size: 50 }),
      N(72, 450, 360, { prefix: "~$", suffix: "B", size: 160, color: red, at: "72" }),
      T("NON-CASH CHARGE", 450, 500, { size: 96, at: "non-cash" }),
      PROP("vault", 450, 770, 360, { enter: "drop", idle: "none", glow: "rgba(255,200,61,0.55)", shakeAt: "never left" }),
      H("it never left the bank", 450, 1000, { size: 58, at: "never left" }),
    ],
  },
  {
    at: "The operating loss? About $693",
    items: [
      SCENE("scene_fine_print", { dim: 0.7 }),
      H("the operating loss?", 450, 240, { size: 60 }),
      T("~$693M", 450, 400, { size: 170, color: blue, at: "693" }),
      H("on revenue of", 450, 560, { size: 56, at: "16.3" }),
      T("~$16.3B", 450, 690, { size: 150, at: "16.3" }),
      PROP("receipt", 450, 900, 240, { enter: "slideR", idle: "sway", at: "revenue" }),
    ],
  },
  {
    at: "So is Ed Zitron wrong",
    items: [
      SCENE("bg_server_hall", { dim: 0.55 }),
      T("IS HE WRONG?", 450, 230, { size: 110 }),
      EXPERT("Ed Zitron", "smug", 450, 620, 1.1, { role: "Better Offline" }),
      T("NOT QUITE.", 450, 990, { size: 110, color: red, at: "Not quite" }),
    ],
  },
  {
    at: "By his math, Anthropic spent",
    items: [
      SCENE("bg_server_hall", { dim: 0.6 }),
      H("by Zitron's math, in 2025", 450, 240, { size: 54 }),
      T("$2.75 SPENT", 450, 400, { size: 130, color: red, at: "2.75" }),
      PROP("coin_stack", 300, 850, 260, { enter: "drop", idle: "bob", at: "2.75" }),
      T("TO MAKE $1", 450, 540, { size: 130, at: "every dollar" }),
      PROP("coin_small", 650, 880, 130, { enter: "pop", idle: "spin", at: "every dollar" }),
    ],
  },
  {
    at: "The full breakdown is on",
    items: [
      SCENE("bg_night_sea"),
      T("FULL BREAKDOWN", 450, 420, { size: 100 }),
      T("ON THE CHANNEL", 450, 540, { size: 100, color: blue }),
      PROP("ice_tip", 450, 800, 200, { enter: "pop", idle: "bob" }),
    ],
  },
];

export const EPsh33_SCENES: Record<string, Beat[]> = { S00 };
