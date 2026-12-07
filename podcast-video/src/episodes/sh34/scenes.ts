import { Beat } from "../../board/Board";
import { H, N, PROP, T } from "../../board/dsl";
import { EXPERT, SCENE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;
// Short SH34 (from Ep17): Burry's dotcom pattern, three signs. Portrait stage 900x1600, centre x=450.

const S00: Beat[] = [
  {
    at: "Michael Burry says this AI",
    items: [
      SCENE("scene_fiber_2000", { dim: 0.55 }),
      T("AI BOOM =", 450, 230, { size: 110 }),
      T("DOTCOM 2.0?", 450, 360, { size: 130, color: red }),
      EXPERT("Michael Burry", "warning", 450, 700, 0.9, { role: "Investor, The Big Short" }),
    ],
  },
  {
    at: "Here are three signs to",
    items: [
      SCENE("scene_three_signs", { dim: 0.5 }),
      T("3 SIGNS", 450, 380, { size: 190, color: red, at: "three signs" }),
      H("to watch", 450, 540, { size: 70, at: "watch" }),
      PROP("traffic_light", 450, 820, 320, { enter: "rise", idle: "pulse", at: "watch" }),
    ],
  },
  {
    at: "One: the market stops paying",
    items: [
      SCENE("scene_dollar_triple", { dim: 0.6 }),
      T("1", 450, 220, { size: 170, color: blue }),
      T("SPENDING STOPS", 450, 380, { size: 100, at: "stops paying" }),
      T("PAYING OFF", 450, 490, { size: 100, color: red, at: "stops paying" }),
      H("today, per Burry: $1 of AI spending", 450, 640, { size: 46, at: "a dollar" }),
      PROP("dollar_bill", 450, 780, 150, { enter: "slideL", idle: "bob", at: "a dollar" }),
      T("= ~$3 OF VALUE", 450, 920, { size: 96, color: red, at: "three dollars" }),
    ],
  },
  {
    at: "Two: the spending keeps climbing",
    items: [
      SCENE("scene_peak_flag", { dim: 0.55 }),
      T("2", 450, 220, { size: 170, color: blue }),
      T("SPENDING CLIMBS", 450, 380, { size: 96, at: "keeps climbing" }),
      T("AFTER STOCKS STOP", 450, 490, { size: 90, color: red, at: "stocks stop" }),
      H("2000: the market peaked in March", 450, 640, { size: 48, at: "March" }),
      H("Cisco's revenue still grew", 450, 720, { size: 48, at: "Cisco's" }),
      N(55, 450, 860, { prefix: "+", suffix: "%", size: 160, color: red, at: "55%" }),
      PROP("crane", 770, 900, 220, { enter: "rise", idle: "sway", at: "55%" }),
    ],
  },
  {
    at: "Three: Vijay Krishnan's test.",
    items: [
      SCENE("scene_cola_test", { dim: 0.55 }),
      T("3", 450, 220, { size: 170, color: blue }),
      T("THE PEPSI TEST", 450, 370, { size: 110, at: "test" }),
      H("Vijay Krishnan of Turing", 450, 480, { size: 48, at: "test" }),
      H("one normal company with real AI gains", 450, 570, { size: 44, at: "normal company" }),
      PROP("cola_bottle", 330, 810, 300, { enter: "rise", idle: "sway", at: "Pepsi" }),
      PROP("cola_bottle", 570, 810, 300, { enter: "rise", idle: "sway", at: "Coke" }),
      T("GROWING? CUTTING?", 450, 1010, { size: 80, color: red, at: "growing revenue" }),
    ],
  },
  {
    at: "The full breakdown is on",
    items: [
      SCENE("scene_three_signs", { dim: 0.55 }),
      T("FULL BREAKDOWN", 450, 420, { size: 100 }),
      T("ON THE CHANNEL", 450, 540, { size: 100, color: blue }),
      PROP("signpost", 450, 820, 300, { enter: "rise", idle: "sway" }),
    ],
  },
];

export const EPsh34_SCENES: Record<string, Beat[]> = { S00 };
