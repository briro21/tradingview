import { Beat } from "../../board/Board";
import { H, N, PROP, T } from "../../board/dsl";
import { EXPERT, SCENE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;
// Short SH32 (from Ep15): Buffett's AI warning + Bloomstran's money warning. Portrait stage 900x1600, centre x=450.

const S00: Beat[] = [
  {
    at: "Warren Buffett compared AI to",
    items: [
      SCENE("scene_genie_lamp", { dim: 0.55 }),
      T("BUFFETT:", 450, 250, { size: 110 }),
      T("AI = NUKES?", 450, 380, { size: 130, color: red }),
      EXPERT("Warren Buffett", "neutral", 450, 700, 0.9, { role: "Berkshire Hathaway" }),
    ],
  },
  {
    at: "At Berkshire's 2024 annual meeting,",
    items: [
      SCENE("scene_genie_lamp", { dim: 0.45 }),
      H("Berkshire annual meeting, 2024", 450, 230, { size: 50 }),
      T("THE GENIE IS", 450, 360, { size: 100, at: "genie" }),
      T("OUT OF THE BOTTLE", 450, 470, { size: 84, color: red, at: "bottle" }),
      PROP("soap_bubble", 450, 700, 260, { enter: "pop", idle: "float", at: "bottle" }),
      T("\"IT SCARED THE HELL", 450, 930, { size: 70, at: "scared" }),
      T("OUT OF HIM\"", 450, 1010, { size: 70, color: red, at: "scared" }),
    ],
  },
  {
    at: "His warning: AI scams could",
    items: [
      SCENE("scene_annual_meeting", { dim: 0.6 }),
      PROP("credit_card", 450, 380, 230, { enter: "slideL", idle: "sway", shakeAt: "growth industry" }),
      T("AI SCAMS", 450, 620, { size: 140, color: red, at: "AI scams" }),
      H("\"the growth industry of all time\"", 450, 760, { size: 52, at: "growth industry" }),
    ],
  },
  {
    at: "Investor Chris Bloomstran adds a",
    items: [
      SCENE("bg_datacenter_bill", { dim: 0.55 }),
      EXPERT("Chris Bloomstran", "confident", 450, 560, 1, { role: "Semper Augustus" }),
      T("+ A MONEY WARNING", 450, 220, { size: 84, color: red, at: "money warning" }),
      H("big tech's cash → chips + data centers", 450, 960, { size: 46, at: "chips and data centers" }),
      PROP("server_rack", 760, 900, 220, { enter: "rise", idle: "none", at: "data centers" }),
    ],
  },
  {
    at: "By his count, OpenAI had",
    items: [
      SCENE("bg_datacenter_bill", { dim: 0.6 }),
      H("OpenAI, by Bloomstran's count", 450, 220, { size: 50 }),
      H("raised", 450, 330, { size: 56, at: "raised" }),
      N(73, 450, 450, { prefix: "~$", suffix: "B", size: 150, at: "73" }),
      H("already burned", 450, 600, { size: 56, at: "burned" }),
      N(50, 450, 720, { prefix: "~$", suffix: "B", size: 150, color: red, at: "50" }),
      PROP("money_mountain", 450, 930, 220, { enter: "drop", idle: "none", shakeAt: "50" }),
    ],
  },
  {
    at: "The full breakdown is on",
    items: [
      SCENE("scene_genie_lamp", { dim: 0.55 }),
      T("FULL BREAKDOWN", 450, 420, { size: 100 }),
      T("ON THE CHANNEL", 450, 540, { size: 100, color: blue }),
      PROP("arrow_up", 450, 780, 200, { enter: "rise", idle: "pulse" }),
    ],
  },
];

export const EPsh32_SCENES: Record<string, Beat[]> = { S00 };
