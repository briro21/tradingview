import { Beat } from "../../board/Board";
import { H, I, N, O, T } from "../../board/dsl";
import { BARS, EXPERT, FLOW, LINE, QUOTE, SCENE, SHEET, TIMELINE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 14 (hybrid pilot, cutout style): why Nvidia's board took Jensen Huang back after 11 days.
// Main expert: Stephen Witt (Hard Fork, NYT, Nov 24). Counterpoint: Scott Galloway (Pivot, Nov 24).
// Every number and claim is in storybook/ep14/sources.md. Illustrated figures only, no photos.
// Allegations stay hedged on screen ("reportedly", "?"); no alleged act is ever shown.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),   // the chapter chip reads items[0]/[1]: keep the art last
  T(name, 800, 360, { size: 100 }),
  SCENE(scene),
];
const title = (n: string, name: string, icon: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),
  T(name, 800, 360, { size: 100 }),
  I(icon, 800, 620, 1.5),
];

const WITT = (mood: "neutral" | "confident" | "smug" | "worried", at?: string) =>
  EXPERT("Stephen Witt", mood, 400, 400, 1, { role: "Huang's biographer", at });
const GALLOWAY = (mood: "neutral" | "confident" | "smug" | "angry", at?: string) =>
  EXPERT("Scott Galloway", mood, 400, 400, 1, { role: "NYU Stern, Pivot", at });

const S00: Beat[] = [
  {
    at: "Eleven days.",
    drawn: true,
    items: [SCENE("scene_eleven_days"), N(11, 800, 330, { suffix: " DAYS", size: 240, color: red }), H("Jensen Huang out as Nvidia's CEO", 800, 530, { size: 60 })],
  },
  {
    at: "before the board voted unanimously",
    items: [SCENE("scene_vote_hands"), T("THEN THE BOARD", 800, 300, { size: 110 }), T("VOTED HIM BACK", 800, 450, { size: 120, color: red, at: "unanimously" }), H("unanimously", 800, 580, { size: 60, at: "bring him back" })],
  },
  {
    at: "The stock jumped 31%",
    items: [SCENE("scene_stock_jump"), T("+31%", 800, 360, { size: 230, color: red, at: "31%" }), H("in a day", 800, 560, { size: 70, at: "in a day" })],
  },
  {
    at: "But why would a board",
    items: [SCENE("scene_question_capitol"), T("TOO BIG TO FIRE?", 640, 300, { size: 120 }), H("a scandal that, according to reports,", 640, 450, { size: 52, at: "according to reports" }), T("TOUCHED NATIONAL SECURITY?", 640, 560, { size: 76, color: red, at: "national security" }), H("his biographer, Stephen Witt, explains", 640, 700, { size: 48 })],
  },
  {
    at: "Stephen Witt wrote the biography",
    items: [SCENE("bg_writer_study", { dim: 0.5 }), WITT("confident"), H("wrote the biography", 1100, 280, { size: 56 }), T("\"THE THINKING", 1100, 400, { size: 90 }), T("MACHINE\"", 1100, 520, { size: 90, color: red }), H("what happened · why · what it costs", 1100, 640, { size: 44, at: "what happened" })],
  },
];

const S01: Beat[] = [
  {
    at: "one. Eleven days.",
    items: [SCENE("bg_keynote_stage", { dim: 0.5 }), EXPERT("Jensen Huang", "worried", 400, 400, 1, { role: "Nvidia CEO" }), H("PART 1 · ELEVEN DAYS", 1100, 200, { size: 50, color: blue }), T("NOV 12", 1100, 330, { size: 120, color: red, at: "November 12th" }), H("steps down as CEO", 1100, 460, { size: 64, at: "stepped down" })],
  },
  {
    at: "According to the New York",
    items: [SCENE("bg_newspapers", { dim: 0.62 }), SHEET("what the reports say", [
      { label: "Source", text: "New York Times", at: "New York Times" },
      { label: "Alleged secret relationship", text: "Alice Huang", color: "amber", at: "Alice Huang" },
      { label: "US intelligence", text: "\"reportedly believes\"", at: "reportedly" },
      { label: "Contact with China's spy agency?", text: "alleged", color: "red", at: "spy agency" },
      { label: "Her company: chip smuggling?", text: "under investigation", color: "red", at: "under investigation" },
      { label: "Proven in court", text: "NO", color: "lime", at: "None of it" },
    ], { formula: "=ALLEGED()" })],
  },
  {
    at: "Nvidia's finance chief, Colette Kress,",
    items: [SCENE("scene_stock_slide"), H("interim CEO: Colette Kress", 1100, 280, { size: 56 }), T("STOCK SLIDES", 1100, 400, { size: 96, color: red, at: "stock slid" }), H("Nov 17: board says it won't bring him back", 1100, 540, { size: 44, at: "November 17th" })],
  },
  {
    at: "Then came the weekend.",
    items: [SCENE("bg_oval_office", { dim: 0.5 }), EXPERT("Donald Trump", "smug", 400, 400, 1, { role: "President of the United States" }), T("SUNDAY NIGHT", 1100, 300, { size: 100 }), H("Trump urges the board", 1100, 420, { size: 56, at: "urged the board" }), T("REHIRE HIM", 1100, 540, { size: 100, color: red, at: "rehire him" })],
  },
  {
    at: "According to New York Times reporter",
    items: [SCENE("bg_sunday_night", { dim: 0.62 }), FLOW("THE WEEKEND", [
      { label: "Per NYT's Jonathan Swan", at: "Jonathan Swan" },
      { label: "VP Vance reassures board", hi: true, at: "JD Vance" },
      { label: "\"No national security risk\"", at: "no national security risk" },
    ])],
  },
  {
    at: "On Monday, November 23rd, the",
    items: [SCENE("bg_milestones", { dim: 0.62 }), TIMELINE("Eleven days", [
      { label: "Steps down", text: "NOV 12" },
      { label: "Board: no return", text: "NOV 17", at: "November 23rd" },
      { label: "Unanimous reinstatement", text: "NOV 23", hi: true, at: "voted unanimously" },
    ])],
  },
  {
    at: "saying senior levels of the",
    items: [SCENE("scene_shield_city"), H("the board: senior levels of the US government", 1100, 280, { size: 44, at: "senior levels" }), H("assured it his return posed", 1100, 380, { size: 50, at: "assured" }), T("\"NO NATIONAL", 1100, 490, { size: 84, color: red, at: "no national" }), T("SECURITY RISK\"", 1100, 600, { size: 84, color: red, at: "security risk" })],
  },
  {
    at: "Nvidia's stock closed up 31%.",
    items: [SCENE("bg_trading_wall", { dim: 0.62 }), LINE("NVDA, daily move", [
      { label: "Nov 23", value: 131, text: "+31%", hi: true, at: "closed up 31%" },
      { label: "Nov 24", value: 93, text: "-7%", at: "fell 7%" },
    ])],
  },
  {
    at: "If you want stories like",
    items: [SCENE("bg_subscribe_bell", { dim: 0.25 }), H("stories like this, explained", 1270, 400, { size: 46 }), T("SUBSCRIBE", 1270, 520, { size: 110, color: red, at: "subscribe now" })],
  },
  {
    at: "So why would a board",
    items: [SCENE("scene_boardroom"), T("WHY DO THIS?", 800, 230, { size: 110, at: "do this" }), H("Jensen's biographer says it starts with", 800, 360, { size: 52, at: "biography" }), T("WHAT A BOARD IS FOR", 800, 500, { size: 110, color: red, at: "what a board is for" })],
  },
];

const S02: Beat[] = [
  { at: "Part two. Not an ethics", items: titleArt("PART 2", "NOT AN ETHICS BOARD", "scene_part_ethics") },
  {
    at: "Why bring back a CEO",
    items: [SCENE("bg_writer_study", { dim: 0.5 }), WITT("confident"), T("WHY TAKE HIM BACK?", 1100, 260, { size: 80, color: red }), H("author of The Thinking Machine", 1100, 400, { size: 50, at: "Thinking Machine" }), H("on Hard Fork (NYT)", 1100, 490, { size: 56, at: "Hard Fork" })],
  },
  {
    at: "The board is not an",
    items: [SCENE("scene_boardroom"), QUOTE("The board is not an ethics board. Their job is to make the stock price go up.", "Stephen Witt, Hard Fork", { at: "ethics board" })],
  },
  {
    at: "And the stock answered.",
    items: [SCENE("scene_trillion_coins"), N(1, 800, 330, { prefix: "+$", suffix: " TRILLION", size: 180, color: red, at: "$1 trillion" }), H("\"the trillion dollar man\"", 800, 500, { size: 64, at: "trillion dollar man" }), T("\"TOO BIG TO FIRE\"", 800, 640, { size: 90, at: "too big to fire" })],
  },
  {
    at: "Witt says he was only",
    items: [SCENE("bg_writers_desk", { dim: 0.62 }), BARS("What Witt expected vs what happened", [
      { label: "wait for the probe", value: 15, text: "expected", at: "wait for its investigation" },
      { label: "adviser role", value: 30, text: "expected", at: "adviser" },
      { label: "shadow CEO", value: 55, text: "expected", at: "shadow CEO" },
      { label: "full return", value: 100, text: "happened", hi: true, at: "total restoration" },
    ], { note: "\"close to unprecedented\"", noteAt: "unprecedented" })],
  },
  {
    at: "And once the president leaned",
    items: [SCENE("scene_hand_forced"), T("THE BOARD'S HAND", 1100, 300, { size: 90 }), T("WAS FORCED", 1100, 420, { size: 100, color: red, at: "hand was forced" }), H("fighting the president = bad for shareholders", 1100, 560, { size: 42, at: "terrible for shareholders" })],
  },
  {
    at: "His verdict cuts both ways:",
    items: [SCENE("bg_writer_study", { dim: 0.5 }), WITT("worried"), T("GREAT FOR NVIDIA", 1100, 320, { size: 84, at: "great for Nvidia" }), T("TERRIBLE FOR", 1100, 450, { size: 84, color: red, at: "terrible for the rule" }), T("THE RULE OF LAW", 1100, 560, { size: 84, color: red, at: "rule of law" })],
  },
  {
    at: "But if the board answers",
    items: [SCENE("scene_jacket_string"), T("WHY DOES THE STOCK", 800, 320, { size: 110 }), T("ANSWER TO ONE MAN?", 800, 480, { size: 110, color: red, at: "one man" })],
  },
];

const S03: Beat[] = [
  { at: "Part three. The key man.", items: titleArt("PART 3", "THE KEY MAN", "scene_part_keyman") },
  {
    at: "Every big company carries key-man",
    items: [SCENE("scene_key_globe"), T("KEY-MAN RISK", 1100, 280, { size: 100 }), H("the stock falls if one person leaves", 1100, 400, { size: 48, at: "one person leaves" }), T("FOR THE WHOLE ECONOMY", 1100, 540, { size: 70, color: red, at: "entire global economy" })],
  },
  {
    at: "His reason isn't the daily",
    items: [SCENE("bg_empty_office", { dim: 0.62 }), SHEET("can_you_replace_him.xlsx", [
      { label: "Run operations", text: "yes", color: "lime", at: "run operations" },
      { label: "Deal with suppliers", text: "yes", color: "lime", at: "suppliers" },
      { label: "The vision", text: "NO", color: "red", at: "the vision" },
    ], { formula: "=REPLACE(jensen)" })],
  },
  {
    at: "His example is robots.",
    items: [SCENE("scene_robot_chip"), N(20, 1100, 300, { suffix: " robot makers", size: 110, at: "20 different" }), H("every one on Nvidia's platform", 1100, 440, { size: 52, color: red, at: "every one of them" })],
  },
  {
    at: "Why? Because, he says, Huang",
    items: [SCENE("bg_robot_blueprints", { dim: 0.62 }), TIMELINE("Brains before bodies", [
      { label: "Nvidia builds robot brains", text: "10 YEARS AGO", at: "building the brains" },
      { label: "The robots arrive", text: "NOW", at: "robots existed" },
      { label: "Predicts how industries compete", text: "WITT'S VIEW", hi: true, at: "which industries" },
    ], { note: "\"better than anyone alive\"", noteAt: "anyone alive" })],
  },
  {
    at: "President Trump made the same",
    items: [SCENE("bg_tv_studio", { dim: 0.5 }), EXPERT("Donald Trump", "confident", 400, 400, 1, { role: "President, on CNBC" }), T("THE SAME POINT", 1100, 340, { size: 90 }), H("in his own way", 1100, 460, { size: 56, at: "his own way" })],
  },
  {
    at: "saying Huang has chips",
    items: [SCENE("scene_chip_head"), H("President Trump, on CNBC", 1100, 270, { size: 52 }), T("\"CHIPS IN HIS BRAIN", 1100, 400, { size: 80, at: "chips in his brain" }), T("NO ONE HAS SEEN\"", 1100, 520, { size: 80, color: red, at: "no one has seen" })],
  },
  {
    at: "So the board was buying",
    items: [SCENE("scene_empty_nameplates"), T("WHO SITS ON", 800, 320, { size: 130 }), T("THAT BOARD?", 800, 480, { size: 130, color: red, at: "who sits" })],
  },
];

const S04: Beat[] = [
  { at: "Part four. Old friends.", items: titleArt("PART 4", "OLD FRIENDS", "scene_part_diner") },
  {
    at: "Witt points to the people",
    items: [SCENE("bg_1993_desk", { dim: 0.62 }), SHEET("tench_coxe.xlsx", [
      { label: "Many board members", text: "his oldest friends", color: "amber", at: "oldest friends" },
      { label: "On the board since", text: "1993", at: "first day in 1993" },
      { label: "Nvidia stock held", text: "$4-5 billion", color: "amber", at: "$4 billion" },
      { label: "Vote on Huang's return", text: "YES", color: "red", at: "voted to bring him back" },
      { label: "Next, per Witt", text: "business as usual", at: "business as usual" },
    ], { formula: "=OLDEST_FRIENDS()" })],
  },
  {
    at: "Inside the company, the picture",
    items: [SCENE("bg_night_office", { dim: 0.62 }), TIMELINE("Inside Nvidia, per Witt", [
      { label: "Top executives: harsh, all have a bad story", text: "AT THE TOP", at: "harsh" },
      { label: "Further down: mostly good things", text: "BELOW", at: "Further down" },
      { label: "Stock awards: stay long enough, get rich", text: "STAY", at: "stock awards" },
      { label: "~$25 million in Witt's example", text: "$25M", hi: true, at: "$25 million" },
    ])],
  },
  {
    at: "So his prediction for the",
    items: [SCENE("scene_ovation"), T("ALL-HANDS:", 1100, 280, { size: 90 }), T("STANDING OVATION", 1100, 410, { size: 90, color: red, at: "standing ovation" }), H("a few executives exchanging looks", 1100, 540, { size: 46, at: "exchanging looks" })],
  },
  {
    at: "Witt is just as blunt",
    items: [SCENE("bg_writer_study", { dim: 0.5 }), WITT("worried"), T("LITTLE", 1100, 300, { size: 110, at: "little accountability" }), T("ACCOUNTABILITY", 1100, 420, { size: 100, color: red, at: "little accountability" }), H("bad for women in business, and the rule of law", 1100, 560, { size: 40, at: "women in business" })],
  },
  {
    at: "And he sees a political",
    items: [SCENE("bg_capitol_bill", { dim: 0.62 }), FLOW("THE POLITICAL BILL", [
      { label: "Voters dislike AI", at: "dislike AI" },
      { label: "Tied to one president", at: "tied himself" },
      { label: "Whose power won't last", at: "won't last" },
      { label: "Democrats' hearings next year", hi: true, at: "own hearings" },
    ])],
  },
  {
    at: "His advice to Huang:",
    items: [SCENE("bg_writer_study", { dim: 0.5 }), WITT("neutral"), T("HIS ADVICE:", 1100, 260, { size: 90 }), T("COURT MODERATE", 1100, 390, { size: 84, color: red, at: "moderate Democrats" }), T("DEMOCRATS", 1100, 500, { size: 84, color: red, at: "moderate Democrats" }), H("\"right now he has almost none\"", 1100, 620, { size: 48, at: "almost none" })],
  },
];

// Part 4, continued: the White House side (Jonathan Swan, NYT, on Hard Fork). Voiced as S04b + S04c.
const S04b: Beat[] = [
  {
    at: "And the most powerful friend",
    items: [SCENE("scene_white_house_night"), T("THE MOST POWERFUL FRIEND", 800, 300, { size: 90 }), T("THE WHITE HOUSE", 800, 440, { size: 120, color: red, at: "White House" })],
  },
  {
    at: "For that side of the story,",
    items: [SCENE("bg_newsroom", { dim: 0.45 }), T("JONATHAN SWAN", 800, 260, { size: 110 }), H("New York Times White House reporter, on Hard Fork", 800, 380, { size: 48, at: "Hard Fork" }), T("BROKE THE STORY", 800, 500, { size: 100, color: red, at: "broke much" }), H("with Maggie Haberman", 800, 610, { size: 52, at: "Maggie Haberman" })],
  },
  {
    at: "Swan says Trump sees Huang",
    items: [SCENE("bg_oval_office", { dim: 0.5 }), EXPERT("Donald Trump", "confident", 400, 400, 1, { role: "President of the United States" }), T("MORE THAN", 1100, 320, { size: 110, at: "more than an ally" }), T("AN ALLY", 1100, 450, { size: 120, color: red, at: "more than an ally" })],
  },
  {
    at: "He notes that under Huang,",
    items: [SCENE("scene_ballroom"), N(25, 1100, 330, { prefix: "$", suffix: "M", size: 200, color: red, at: "$25 million" }), H("from Nvidia, toward the White House ballroom", 1100, 500, { size: 44, at: "ballroom" })],
  },
  {
    at: "But above all, Trump ties",
    items: [SCENE("bg_trading_wall", { dim: 0.62 }), FLOW("NVIDIA", [
      { label: "The stock market", at: "stock market" },
      { label: "The whole US economy", hi: true, at: "whole US economy" },
    ], { amount: "in Trump's view" })],
  },
  {
    at: "To Trump, in Swan's words,",
    items: [SCENE("scene_golden_goose"), T("\"A GOLDEN", 1100, 330, { size: 120, at: "golden goose" }), T("GOOSE\"", 1100, 460, { size: 130, color: red, at: "golden goose" }), H("Trump's view, as Swan puts it", 1100, 590, { size: 46 })],
  },
  {
    at: "According to Swan, Trump was",
    items: [SCENE("bg_alaska_jet", { dim: 0.62 }), TIMELINE("Warned months earlier, per Swan", [
      { label: "Rubio memo on the alleged contacts", text: "MAR 30", at: "March 30th" },
      { label: "Rubio briefs the president", text: "BRIEFING", at: "briefed the president" },
      { label: "Huang left off the China trip", text: "MAY", at: "helped keep" },
      { label: "Trump sees the coverage, calls Huang", text: "THE CALL", at: "saw the coverage" },
      { label: "Trump calls: meet us in Alaska", text: "ALASKA", hi: true, at: "Alaska" },
    ])],
  },
  {
    at: "Trump was told, Swan says,",
    items: [SCENE("scene_memo_envelope"), QUOTE("He really didn't care.", "Jonathan Swan, on Hard Fork, about Trump", { at: "really didn't care" })],
  },
  {
    at: "The cabinet was not united",
    items: [
      SCENE("bg_cabinet_table", { dim: 0.55 }),
      T("A DIVIDED CABINET", 800, 140, { size: 84 }),
      T("RUBIO", 330, 330, { size: 80, at: "Rubio" }),
      H("Secretary of State", 330, 410, { size: 38 }),
      H("concerned: a memo", 330, 500, { size: 44, color: red, at: "in writing" }),
      T("LUTNICK", 800, 330, { size: 80, at: "Howard Lutnick" }),
      H("Commerce", 800, 410, { size: 38 }),
      H("not pushing the probes", 800, 500, { size: 44, color: red, at: "not pursuing" }),
      T("BESSENT", 1270, 330, { size: 80, at: "Scott Bessent" }),
      H("Treasury", 1270, 410, { size: 38 }),
      H("had called for an outside CEO", 1270, 500, { size: 38, at: "from outside Nvidia" }),
      H("now: \"technically outside\"", 1270, 580, { size: 44, color: red, at: "technically outside" }),
    ],
  },
];

const S04c: Beat[] = [
  {
    at: "The official line moved too.",
    items: [SCENE("bg_oval_office", { dim: 0.62 }), SHEET("the_official_line.xlsx", [
      { label: "At first", text: "\"no issue\"", at: "denied" },
      { label: "Now: problems at Nvidia?", text: "maybe", color: "amber", at: "problems at Nvidia" },
      { label: "Even criminal ones?", text: "maybe", color: "red", at: "even criminal" },
      { label: "Huang himself", text: "not involved", color: "lime", at: "nothing to do" },
    ], { formula: "=WHITE_HOUSE_LINE()" })],
  },
  {
    at: "Swan describes it as building",
    items: [SCENE("scene_castle_moat"), T("A MOAT", 1100, 330, { size: 150, color: red, at: "a moat" }), H("around one man", 1100, 480, { size: 60, at: "one man" })],
  },
  {
    at: "He also sees a win",
    items: [SCENE("scene_tech_bridge"), T("A WIN FOR", 800, 250, { size: 100 }), T("THE TECH RIGHT", 800, 380, { size: 110, color: red, at: "tech right" }), H("named by Swan: investor David Sacks", 800, 500, { size: 48, at: "David Sacks" })],
  },
  {
    at: "Their ties to Vice President",
    items: [SCENE("bg_cabinet_table", { dim: 0.55 }), T("VICE PRESIDENT VANCE", 800, 280, { size: 90 }), T("SENT TO", 800, 410, { size: 90 }), T("REASSURE THE BOARD", 800, 530, { size: 100, color: red, at: "reassure the board" })],
  },
  {
    at: "And Swan does not think",
    items: [SCENE("scene_shipping_records"), T("WHAT COMES NEXT", 800, 190, { size: 90 }), H("investigations and subpoenas, Swan expects", 800, 310, { size: 48, at: "subpoenas" }), H("officials have shipping records, he says", 800, 400, { size: 48, at: "shipping records" }), T("HOW MUCH DID HUANG KNOW?", 800, 530, { size: 84, color: red, at: "how much Huang" }), H("none of it proven", 800, 640, { size: 52, at: "None of it" })],
  },
  {
    at: "But not everyone accepts the",
    items: [SCENE("scene_chess_king"), T("IS ONE MAN", 800, 230, { size: 130 }), T("IRREPLACEABLE?", 800, 390, { size: 130, color: red, at: "irreplaceable" })],
  },
];

const S05: Beat[] = [
  { at: "Part five. The other side.", items: titleArt("PART 5", "THE OTHER SIDE", "scene_part_other_side") },
  {
    at: "On Pivot, Scott Galloway rejects",
    items: [SCENE("scene_empty_pedestal"), QUOTE("There is no God in business.", "Scott Galloway, Pivot", { at: "no God in business" })],
  },
  {
    at: "When Steve Jobs died, people",
    items: [SCENE("bg_growing_tree", { dim: 0.62 }), BARS("Apple after Steve Jobs (Galloway)", [
      { label: "when Jobs died", value: 1, text: "1x", at: "Steve Jobs died" },
      { label: "since", value: 14, text: "~14x", hi: true, at: "14 times" },
    ], { note: "Microsoft, Netflix kept growing too", noteAt: "Microsoft and Netflix" })],
  },
  {
    at: "Great founders, in his view,",
    items: [SCENE("bg_podcast_studio", { dim: 0.5 }), GALLOWAY("confident"), T("GREAT FOUNDERS", 1100, 320, { size: 90 }), T("ARE REPLACEABLE", 1100, 440, { size: 90, color: red, at: "outlive them" })],
  },
  {
    at: "Galloway also predicts a backlash:",
    items: [SCENE("bg_capitol_steps", { dim: 0.62 }), TIMELINE("The backlash arrives", [
      { label: "Galloway predicts hearings", text: "NOV 24", at: "congressional hearings" },
      { label: "Data-center anger turns to Nvidia", text: "HIS CALL", at: "data centers" },
      { label: "The hearings came fast", text: "NOW", at: "came fast" },
      { label: "Closed-door House interviews", text: "THIS WEEK", at: "closed-door" },
      { label: "Public Senate hearing", text: "DEC 3", hi: true, at: "December 3rd" },
    ])],
  },
  {
    at: "And the criticism is not",
    items: [SCENE("scene_senate_hearing"), H("Rep. Michael McCaul (R), to ABC News", 560, 260, { size: 46, at: "Michael McCaul" }), T("TRUMP'S INTERVENTION", 560, 380, { size: 76 }), T("\"NOT APPROPRIATE\"", 560, 500, { size: 90, color: red, at: "not appropriate" })],
  },
  {
    at: "And the big questions are",
    items: [SCENE("scene_magnifier_docs"), T("STILL OPEN", 800, 190, { size: 100 }), H("what did Huang know about chips reportedly reaching China?", 800, 310, { size: 48, at: "What did Huang know" }), H("what will investigators find?", 800, 400, { size: 52, at: "investigators find" }), T("NOT PROVEN", 800, 530, { size: 110, color: red, at: "None of it" }), H("\"far from over\"", 800, 650, { size: 56, at: "far from over" })],
  },
  {
    at: "Even so, Galloway still calls",
    items: [SCENE("bg_store_shelf", { dim: 0.62 }), SHEET("galloway_nvda.xlsx", [
      { label: "Nvidia stock, per Galloway", text: "CHEAP", color: "lime", at: "calls Nvidia's stock cheap" },
      { label: "Priced below", text: "Walmart", at: "Walmart" },
      { label: "And below", text: "Coca-Cola", at: "Coca-Cola" },
    ], { formula: "=P/E(future)" })],
  },
];

const S06: Beat[] = [
  { at: "Part six. What it means", items: titleArt("PART 6", "WHAT IT MEANS FOR YOU", "scene_part_you") },
  {
    at: "If you own a broad",
    items: [SCENE("scene_index_fund"), H("own a US index fund?", 1100, 280, { size: 56 }), T("YOU OWN NVIDIA", 1100, 400, { size: 96, color: red, at: "own some Nvidia" }), H("one man ≈ $1 trillion, in Witt's math", 1100, 540, { size: 46, at: "one man" })],
  },
  {
    at: "Watch three things next: the",
    items: [
      SCENE("scene_watch_next"),
      T("WATCH NEXT", 800, 170, { size: 90, color: red }),
      H("1. Senate hearing, Dec 3", 800, 300, { size: 60, at: "Senate hearing" }),
      H("2. what investigators say", 800, 400, { size: 60, at: "investigators say" }),
      H("3. does the stock hold?", 800, 500, { size: 60, at: "holds its gains" }),
      T("NOT FINANCIAL ADVICE", 800, 640, { size: 76, color: red, at: "not financial advice" }),
    ],
  },
  {
    at: "That was an hour and",
    items: [
      SCENE("scene_podcast_end"),
      T("90 MIN OF PODCASTS → 10 MIN", 800, 200, { size: 80 }),
      H("full episodes linked below", 800, 330, { size: 56, at: "linked below" }),
      T("WHICH PODCAST NEXT?", 800, 450, { size: 80, color: red, at: "break down next" }),
      H("tell us in the comments", 800, 560, { size: 52, at: "comments" }),
      I("bell", 800, 700, 1.4, { at: "Subscribe" }),
      O(800, 700, 120, 120, red, { at: "Subscribe" }),
    ],
  },
];

export const EP14_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S04b, S04c, S05, S06 };
