import { Beat } from "../../board/Board";
import { H, I, N, O, T } from "../../board/dsl";
import { BARS, EXPERT, FLOW, LINE, QUOTE, SCENE, SHEET, TIMELINE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 15: Warren Buffett (died Dec 1, 2026), his 1999 warning and the AI boom.
// Main expert: Chris Bloomstran (Semper Augustus) on We Study Billionaires TIP810, Apr 2026.
// Every number and claim is in storybook/ep15/sources.md. Respectful tone: no mourning imagery.
// Scene art comes from Google Flow (assets/scenes); a missing file falls back to the plain backdrop.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),   // the chapter chip reads items[0]/[1]: keep the art last
  T(name, 800, 360, { size: 100 }),
  SCENE(scene),
];
const BUFFETT = (mood: "neutral" | "confident") => EXPERT("Warren Buffett", mood, 400, 400, 1, { role: "1930-2026" });
const CHRIS = (mood: "neutral" | "confident") => EXPERT("Chris Bloomstran", mood, 400, 400, 1, { role: "Semper Augustus" });

const S00: Beat[] = [
  {
    at: "Warren Buffett died on Tuesday,",
    drawn: true,
    items: [SCENE("scene_omaha_night"), T("WARREN BUFFETT", 800, 300, { size: 130 }), H("1930 - 2026", 800, 440, { size: 64, color: red })],
  },
  {
    at: "For sixty years, he was",
    items: [SCENE("scene_annual_meeting"), N(60, 800, 320, { suffix: " YEARS", size: 180, color: red }), H("the most patient man in the stock market", 800, 480, { size: 56, at: "most patient" })],
  },
  {
    at: "And in his final years,",
    items: [SCENE("scene_cash_vault"), T("A RECORD PILE", 1100, 300, { size: 90, at: "biggest piles" }), T("OF CASH", 1100, 420, { size: 110, color: red, at: "cash" }), H("and AI scared him", 1100, 550, { size: 60, at: "scared him" })],
  },
  {
    at: "In 1999, at the top",
    items: [SCENE("scene_annual_letter"), N(1999, 800, 300, { size: 200, color: red, plain: true }), T("THE WARNING", 800, 470, { size: 110, at: "famous warning" })],
  },
  {
    at: "Investor Chris Bloomstran, whose annual",
    items: [SCENE("bg_library", { dim: 0.5 }), CHRIS("confident"), T("\"THAT WARNING", 1100, 300, { size: 90 }), T("IS BACK\"", 1100, 420, { size: 110, color: red, at: "warning is back" }), H("what Buffett saw · what it may mean for AI", 1100, 560, { size: 42, at: "what Buffett saw" })],
  },
];

const S01: Beat[] = [
  {
    at: "one. The man who waited.",
    items: [SCENE("scene_omaha_night", { dim: 0.55 }), BUFFETT("neutral"), H("PART 1 · THE MAN WHO WAITED", 1100, 200, { size: 46, color: blue }), T("DEC 1, 2026", 1100, 330, { size: 110, color: red, at: "December 1st" }), H("Berkshire: \"passed away peacefully\"", 1100, 470, { size: 50, at: "peacefully" })],
  },
  {
    at: "He had handed the chief",
    items: [SCENE("scene_baton"), TIMELINE("The handover", [
      { label: "Greg Abel becomes CEO", text: "JAN 2026", at: "Greg Abel" },
      { label: "Buffett: chairman emeritus", text: "SEP 2026", at: "chairman emeritus" },
      { label: "Howard Buffett: chairman", text: "SEP 2026", hi: true, at: "Howard" },
    ])],
  },
  {
    at: "What he left behind is",
    items: [SCENE("scene_cash_vault"), N(377, 1100, 300, { prefix: "$", suffix: "B", size: 200, color: red, at: "$377 billion" }), H("cash and T-bills, end of September", 1100, 460, { size: 48, at: "Treasury bills" }), H("while selling much of its Apple stake", 1100, 560, { size: 46, at: "Apple" })],
  },
  {
    at: "And on AI, he was",
    items: [SCENE("scene_genie_lamp"), H("2024 annual meeting", 1100, 220, { size: 48, at: "2024" }), T("LIKE NUCLEAR", 1100, 330, { size: 90, at: "nuclear weapons" }), T("WEAPONS", 1100, 440, { size: 100, color: red, at: "nuclear weapons" }), H("\"scared the hell out of him\"", 1100, 560, { size: 50, at: "scared the hell" })],
  },
  {
    at: "He also admitted he did",
    items: [SCENE("scene_circle_competence"), T("NEVER INVEST IN", 800, 300, { size: 100 }), T("WHAT YOU DON'T UNDERSTAND", 800, 430, { size: 76, color: red, at: "did not understand" })],
  },
  {
    at: "Then came this November.",
    items: [SCENE("bg_stock_ticker", { dim: 0.62 }), BARS("November 2026", [
      { label: "S&P 500", value: 31, text: "worst Nov since 2008", at: "S&P 500" },
      { label: "Nasdaq", value: 47, text: "worst Nov since 2008", at: "Nasdaq" },
      { label: "Nvidia", value: 100, text: "about -25%", hi: true, at: "Nvidia fell" },
    ])],
  },
  {
    at: "If you want stories like",
    items: [SCENE("bg_subscribe_bell", { dim: 0.25 }), H("stories like this, explained", 1270, 400, { size: 46 }), T("SUBSCRIBE", 1270, 520, { size: 110, color: red, at: "subscribe now" })],
  },
  {
    at: "So did Buffett see this",
    items: [SCENE("scene_annual_letter"), T("DID HE SEE", 800, 280, { size: 120 }), T("THIS COMING?", 800, 420, { size: 120, color: red, at: "coming" }), H("back to 1999", 800, 560, { size: 60, at: "1999" })],
  },
];

const S02: Beat[] = [
  { at: "Part two. The 1999 warning.", items: titleArt("PART 2", "THE 1999 WARNING", "scene_annual_letter") },
  {
    at: "Chris Bloomstran runs Semper Augustus,",
    items: [SCENE("bg_library", { dim: 0.5 }), CHRIS("neutral"), H("Semper Augustus", 1100, 260, { size: 56 }), T("A LEADING", 1100, 370, { size: 90, at: "most respected" }), T("BERKSHIRE ANALYST", 1100, 480, { size: 84, color: red, at: "Berkshire" }), H("on We Study Billionaires", 1100, 600, { size: 46, at: "We Study Billionaires" })],
  },
  {
    at: "In late 1999, at the",
    items: [SCENE("scene_annual_letter"), H("Fortune, late 1999", 800, 230, { size: 56, at: "Fortune" }), T("A SECULAR PEAK", 800, 360, { size: 110, color: red, at: "secular peak" }), H("without ever saying it outright", 800, 490, { size: 52, at: "outright" }), H("margins high · prices high", 800, 580, { size: 52, at: "Prices were high" })],
  },
  {
    at: "Buffett's argument was simple.",
    items: [SCENE("bg_stock_ticker", { dim: 0.62 }), FLOW("MARGINS", [
      { label: "Profits drift back to normal", at: "drift back" },
      { label: "Margins fall", at: "when they fall" },
      { label: "Prices for profits fall too", hi: true, at: "fall too" },
    ], { dir: "loop" })],
  },
  {
    at: "What happened next proved him",
    items: [SCENE("scene_stock_slide"), BARS("After the 2000 peak (per Bloomstran)", [
      { label: "S&P 500", value: 50, text: "-50%", at: "S&P 500 dropped" },
      { label: "Nasdaq", value: 80, text: "-80%", hi: true, at: "Nasdaq dropped" },
    ], { note: "roughly nothing for a decade", noteAt: "a decade" })],
  },
  {
    at: "But Bloomstran is fair to",
    items: [SCENE("bg_stock_ticker", { dim: 0.62 }), LINE("S&P 500 profit margin", [
      { label: "Buffett's range", value: 6.5, text: "4-6.5%", at: "4% to 6.5%" },
      { label: "1999", value: 7.6, text: "~7.6%", at: "Instead" },
      { label: "2021", value: 13.3, text: ">13%", hi: true, at: "more than 13%" },
    ], { note: "\"ultimately wrong\"", noteAt: "ultimately wrong" })],
  },
  {
    at: "So which lesson applies now?",
    items: [SCENE("scene_part_other_side"), T("WHICH LESSON", 800, 300, { size: 120 }), T("APPLIES NOW?", 800, 440, { size: 120, color: red, at: "applies now" })],
  },
];

const S03: Beat[] = [
  { at: "Part three. Then and now.", items: titleArt("PART 3", "THEN AND NOW", "scene_stock_jump") },
  {
    at: "Bloomstran's answer is that the",
    items: [SCENE("bg_library", { dim: 0.5 }), CHRIS("confident"), T("BOTH PIECES", 1100, 320, { size: 100 }), T("ARE BACK", 1100, 440, { size: 110, color: red, at: "both back" }), H("only bigger", 1100, 560, { size: 56, at: "only bigger" })],
  },
  {
    at: "In his annual letter this",
    items: [SCENE("bg_writers_desk", { dim: 0.62 }), SHEET("semper_augustus_letter.xlsx", [
      { label: "S&P 500 price / earnings", text: "~26x", color: "red", at: "26 times" },
      { label: "Profit margins", text: "2nd highest ever", color: "amber", at: "second highest" },
    ], { formula: "=HIGH_PRICE*HIGH_MARGIN" })],
  },
  {
    at: "High prices mixed with high",
    items: [SCENE("scene_annual_letter"), QUOTE("High prices mixed with high margins are typically a recipe for mediocre returns or worse.", "Chris Bloomstran, annual letter", { at: "recipe" })],
  },
  {
    at: "Part of the higher margins",
    items: [SCENE("bg_trading_wall", { dim: 0.62 }), FLOW("HIGHER MARGINS", [
      { label: "Lower interest rates", at: "interest rates" },
      { label: "Tax rate 35% -> 21%", at: "tax rate" },
      { label: "Capital-light tech", hi: true, at: "tech businesses" },
    ], { dir: "in" })],
  },
  {
    at: "But that handful has become",
    items: [SCENE("bg_stock_ticker", { dim: 0.62 }), BARS("Magnificent Seven, share of the S&P 500", [
      { label: "~15 years ago", value: 8, text: "8%", at: "8%" },
      { label: "now", value: 37, text: "37%", hi: true, at: "37%" },
    ], { note: "at 30+ times earnings", noteAt: "30 times" })],
  },
  {
    at: "When he runs the math,",
    items: [SCENE("scene_stock_slide"), T("~5% A YEAR", 1100, 300, { size: 100, at: "5%" }), H("at best, in his math", 1100, 420, { size: 52, at: "yearly return" }), T("OR A LOST DECADE", 1100, 540, { size: 84, color: red, at: "loss for a decade" })],
  },
  {
    at: "His conclusion is striking.",
    items: [SCENE("bg_library", { dim: 0.5 }), BUFFETT("confident"), T("\"HE WOULD LIKELY", 1100, 300, { size: 84, at: "put him on the spot" }), T("SAY THE SAME", 1100, 410, { size: 96, color: red, at: "same thing" }), T("TODAY\"", 1100, 520, { size: 96, color: red, at: "today" }), H("Bloomstran on Buffett", 1100, 630, { size: 44 })],
  },
  {
    at: "So what could pull those",
    items: [SCENE("scene_chip_head"), T("WHAT PULLS", 1100, 320, { size: 110 }), T("MARGINS DOWN?", 1100, 440, { size: 110, color: red, at: "margins down" })],
  },
];

const S04: Beat[] = [
  { at: "Part four. The AI bill.", items: titleArt("PART 4", "THE AI BILL", "scene_robot_chip") },
  {
    at: "The giant tech companies used",
    items: [SCENE("scene_trillion_coins"), TIMELINE("From cash machines to...", [
      { label: "Little capital, net cash, buybacks", text: "BEFORE", at: "cash machines" },
      { label: "Cash into chips and data centers", text: "AI ARMS RACE", at: "arms race" },
      { label: "\"EBITDA stories\"", text: "NOW", hi: true, at: "EBITDA stories" },
    ])],
  },
  {
    at: "His math is stark.",
    items: [SCENE("bg_stock_ticker", { dim: 0.62 }), BARS("Per year, per Bloomstran", [
      { label: "cloud CapEx last year", value: 400, text: "~$400B", at: "$400 billion" },
      { label: "depreciation (10 years)", value: 40, text: "~$40B", at: "$40 billion" },
      { label: "new revenue it supports", value: 30, text: "~$30B", hi: true, at: "$30 billion" },
    ])],
  },
  {
    at: "And the plans are far",
    items: [SCENE("bg_trading_wall", { dim: 0.62 }), SHEET("ai_return_math.xlsx", [
      { label: "Spend over 5-6 years", text: "$3 trillion+", at: "$3 trillion" },
      { label: "Profit needed for a 15% return", text: "$450B a year", color: "red", at: "$450 billion" },
      { label: "Big 4 cloud cash flow today", text: "~$100B a year", color: "amber", at: "$100 billion" },
    ], { formula: "=3T*15%" })],
  },
  {
    at: "He sees OpenAI as the",
    items: [SCENE("scene_magnifier_docs"), N(73, 1100, 300, { prefix: "$", suffix: "B raised", size: 120, at: "$73 billion" }), N(50, 1100, 440, { prefix: "$", suffix: "B burned", size: 120, color: red, at: "$50 billion" }), H("\"not enough revenue\" for a return, he says", 1100, 580, { size: 44, at: "enough revenue" })],
  },
  {
    at: "And there is a second",
    items: [SCENE("scene_hand_forced"), T("$650-750B", 1100, 300, { size: 120, color: red, at: "$650" }), H("AI spending this year, per Bloomstran", 1100, 420, { size: 46 }), T("LESS FOR BUYBACKS", 1100, 540, { size: 84, at: "share buybacks" })],
  },
  {
    at: "His bottom line: the profit",
    items: [SCENE("scene_stock_slide"), T("MARGINS DOWN", 1100, 300, { size: 110, at: "come down" }), T("MULTIPLES DOWN", 1100, 430, { size: 110, color: red, at: "punishes" }), H("how fast: \"I don't know\"", 1100, 560, { size: 50, at: "doesn't know" })],
  },
];

const S04b: Beat[] = [
  {
    at: "So why was Buffett sitting",
    items: [SCENE("scene_cash_vault"), T("WHY SIT ON", 1100, 320, { size: 110 }), T("SO MUCH CASH?", 1100, 440, { size: 100, color: red, at: "so much cash" })],
  },
  {
    at: "Bloomstran says the media gets",
    items: [SCENE("bg_trading_wall", { dim: 0.62 }), FLOW("THE CASH", [
      { label: "~14% of assets on average since 1998", at: "14%" },
      { label: "~$100B backs the insurers", at: "$100 billion" },
      { label: "The rest: a weapon for a crisis", hi: true, at: "a weapon" },
    ])],
  },
  {
    at: "In 2008, Berkshire put $5",
    items: [SCENE("scene_baton"), TIMELINE("2008", [
      { label: "Goldman Sachs", text: "$5B", at: "Goldman Sachs" },
      { label: "General Electric", text: "$3B", at: "General Electric" },
      { label: "Now Greg Abel's job", text: "NEXT CRISIS", hi: true, at: "Greg Abel" },
    ])],
  },
  {
    at: "But he also warns about",
    items: [SCENE("scene_cash_vault"), QUOTE("You will never recover if you're sitting on cash earning 3% for too long.", "Chris Bloomstran, We Study Billionaires", { at: "never recover" })],
  },
  {
    at: "He has a story about",
    items: [SCENE("scene_annual_letter"), N(99, 800, 260, { prefix: "-", suffix: "%", size: 160, color: red, at: "99%" }), H("and Berkshire would still have beaten the S&P 500", 800, 400, { size: 46, at: "beaten" }), T("\"LET'S NOT TEST THE MATH\"", 800, 540, { size: 76, at: "test the math" }), H("Buffett's reply, in Bloomstran's telling", 800, 640, { size: 42 })],
  },
];

const S05: Beat[] = [
  { at: "Part five. The other side.", items: titleArt("PART 5", "THE OTHER SIDE", "scene_part_other_side") },
  {
    at: "There are good reasons to",
    items: [SCENE("bg_growing_tree", { dim: 0.55 }), T("BUFFETT WAS WRONG", 1100, 300, { size: 84, at: "wrong about margins" }), T("ABOUT MARGINS ONCE", 1100, 410, { size: 84, color: red, at: "wrong about margins" }), H("they may revert, but to a higher level", 1100, 540, { size: 46, at: "durably higher" })],
  },
  {
    at: "The market has also already",
    items: [SCENE("bg_stock_ticker", { dim: 0.62 }), SHEET("the_other_side.xlsx", [
      { label: "Nasdaq valuation", text: "cheapest since Mar 2020", color: "lime", at: "March 2020" },
      { label: "Ed Yardeni", text: "\"self-correcting bubble\"", at: "self-correcting" },
      { label: "Polymarket: AI bubble bursts in 2026", text: "75% -> 15%", color: "amber", at: "15%" },
    ], { formula: "=BULL_CASE()" })],
  },
  {
    at: "And Buffett himself never tried",
    items: [SCENE("scene_genie_lamp"), BUFFETT("neutral"), T("NEVER TRIED TO", 1100, 300, { size: 90 }), T("TIME THE MARKET", 1100, 410, { size: 96, color: red, at: "time the market" }), H("AI: enormous good, and harm", 1100, 540, { size: 48, at: "enormous good" })],
  },
  {
    at: "What nobody disputes is the",
    items: [SCENE("scene_robot_chip"), T("THE BIGGEST", 800, 260, { size: 110 }), T("SPENDING WAVE", 800, 390, { size: 110, color: red, at: "capital spending wave" }), H("and it has to earn a return", 800, 520, { size: 56, at: "earn a return" })],
  },
];

const S06: Beat[] = [
  { at: "Part six. What it means", items: titleArt("PART 6", "WHAT IT MEANS FOR YOU", "scene_part_you") },
  {
    at: "Buffett's advice to most people",
    items: [SCENE("scene_index_fund"), BUFFETT("confident"), H("his 2013 letter", 1100, 260, { size: 52, at: "2013" }), T("A LOW-COST", 1100, 370, { size: 96 }), T("S&P 500 FUND", 1100, 480, { size: 96, color: red, at: "index fund" })],
  },
  {
    at: "But Bloomstran's numbers are a",
    items: [SCENE("bg_milestones", { dim: 0.55 }), T("WHEN YOU BUY", 800, 260, { size: 110, at: "when you buy" }), T("MATTERS TOO", 800, 380, { size: 110, color: red, at: "matters too" }), H("a third of your index fund is the AI bet", 800, 520, { size: 50, at: "AI bet" })],
  },
  {
    at: "Watch three things next:",
    items: [
      SCENE("scene_watch_next"),
      T("WATCH NEXT", 800, 170, { size: 90, color: red }),
      H("1. what Greg Abel does with the cash", 800, 300, { size: 56, at: "Abel does" }),
      H("2. whether AI spending keeps rising", 800, 400, { size: 56, at: "AI spending" }),
      H("3. whether tech profit margins hold", 800, 500, { size: 56, at: "margins hold" }),
      T("NOT FINANCIAL ADVICE", 800, 640, { size: 76, color: red, at: "not financial advice" }),
    ],
  },
  {
    at: "That was a 90-minute conversation",
    items: [
      SCENE("scene_podcast_end"),
      T("90 MIN OF PODCAST → 10 MIN", 800, 200, { size: 76 }),
      H("full episode linked below", 800, 330, { size: 56, at: "linked below" }),
      T("WHICH PODCAST NEXT?", 800, 450, { size: 80, color: red, at: "break down next" }),
      H("tell us in the comments", 800, 560, { size: 52, at: "comments" }),
      I("bell", 800, 700, 1.4, { at: "Subscribe" }),
      O(800, 700, 120, 120, red, { at: "Subscribe" }),
    ],
  },
];

export const EP15_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S04b, S05, S06 };
