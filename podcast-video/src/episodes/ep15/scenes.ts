import { Beat } from "../../board/Board";
import { H, I, N, O, T } from "../../board/dsl";
import { BARS, EXPERT, FLOW, LINE, QUOTE, SCENE, SHEET, TIMELINE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 15: five Warren Buffett warnings that came true, counting down; #1 is the AI one.
// Main expert: Chris Bloomstran (We Study Billionaires TIP810). Also Planet Money (the bet),
// Masters in Business (Alex Morris), Bloomberg Talks. Every claim is in storybook/ep15/sources.md.
// Respectful tone: no mourning imagery. Missing scene art falls back to the plain backdrop.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),   // the chapter chip reads items[0]/[1]: keep the art last
  T(name, 800, 360, { size: 100 }),
  SCENE(scene),
];
const BUFFETT = (mood: "neutral" | "confident") => EXPERT("Warren Buffett", mood, 400, 400, 1, { role: "1930-2026" });
const CHRIS = (mood: "neutral" | "confident") => EXPERT("Chris Bloomstran", mood, 400, 400, 1, { role: "Semper Augustus" });
const NUM = (n: string, label: string, at: string) => [
  T(`WARNING #${n}`, 1100, 200, { size: 64, color: blue, at }),
  T(label, 1100, 300, { size: 84, at }),
];

const S00: Beat[] = [
  {
    at: "Warren Buffett died on Tuesday,",
    drawn: true,
    items: [SCENE("scene_omaha_night"), T("WARREN BUFFETT", 800, 300, { size: 130 }), H("1930 - 2026", 800, 440, { size: 64, color: red })],
  },
  {
    at: "For sixty years, people laughed",
    items: [SCENE("scene_annual_meeting"), T("PEOPLE LAUGHED", 800, 300, { size: 120, at: "laughed" }), T("THEN THEY CAME TRUE", 800, 440, { size: 100, color: red, at: "came true" })],
  },
  {
    at: "Here are five of them,",
    items: [SCENE("scene_annual_letter"), N(5, 800, 300, { size: 260, color: red, at: "five" }), T("WARNINGS, COUNTING DOWN", 800, 470, { size: 76, at: "counting down" })],
  },
  {
    at: "The last one is about",
    items: [SCENE("bg_library", { dim: 0.5 }), CHRIS("confident"), T("#1: AI", 1100, 300, { size: 140, color: red, at: "artificial intelligence" }), H("per Chris Bloomstran", 1100, 440, { size: 46, at: "Bloomstran" }), H("Buffett read his letters", 1100, 510, { size: 42, at: "known to read" }), H("\"may be coming true right now\"", 1100, 600, { size: 50, at: "coming true right now" })],
  },
];

const S01: Beat[] = [
  {
    at: "one. The man who waited.",
    items: [SCENE("scene_omaha_night", { dim: 0.55 }), BUFFETT("neutral"), H("PART 1 · THE MAN WHO WAITED", 1100, 200, { size: 46, color: blue }), T("DEC 1, 2026", 1100, 330, { size: 110, color: red, at: "December 1st" }), H("Berkshire: \"passed away peacefully\"", 1100, 470, { size: 50, at: "peacefully" }), H("Greg Abel: CEO since January", 1100, 560, { size: 46, at: "Greg Abel" })],
  },
  {
    at: "He left behind a company",
    items: [SCENE("scene_cash_vault"), N(377, 1100, 300, { prefix: "$", suffix: "B", size: 200, color: red, at: "$377 billion" }), H("cash and T-bills, end of September", 1100, 460, { size: 48, at: "Treasury bills" }), H("the world raced into AI", 1100, 520, { size: 44, at: "raced into AI" }), H("while selling much of its Apple stake", 1100, 600, { size: 46, at: "Apple" })],
  },
  {
    at: "Warning number five: newspapers.",
    items: [SCENE("scene_newspapers_fade"), ...NUM("5", "NEWSPAPERS", "newspapers"), H("he loved them, owned dozens", 1100, 400, { size: 44, at: "owned dozens" }), H("the internet would take their money", 1100, 470, { size: 46, at: "internet" }), N(140, 1100, 560, { prefix: "2020: sold for $", suffix: "M", size: 70, color: red, at: "$140 million" }), H("right, even about something he loved", 1100, 640, { size: 44, at: "something he loved" })],
  },
  {
    at: "Warning number four: the bet.",
    items: [SCENE("scene_bet_scale"), ...NUM("4", "THE $1M BET", "the bet"), H("hedge funds \"not worth their fees\"", 1100, 420, { size: 46, at: "not worth their fees" }), H("offered to prove it", 1100, 500, { size: 46, at: "prove it" }), H("Ted Seides took the bet", 1100, 580, { size: 46, at: "Ted Seides" })],
  },
  {
    at: "hoping, in his words on",
    items: [SCENE("bg_trading_wall", { dim: 0.55 }), QUOTE("Catch somebody like Warren potentially being the patsy at the poker table.", "Ted Seides, on Planet Money", { at: "patsy" })],
  },
  {
    at: "Ten years, a million dollars,",
    items: [SCENE("scene_index_fund"), T("10 YEARS · $1M", 1100, 280, { size: 90, at: "Ten years" }), H("starting in 2008", 1100, 400, { size: 52, at: "2008" }), T("BUFFETT'S PICK:", 1100, 500, { size: 76, at: "most boring" }), T("AN INDEX FUND", 1100, 600, { size: 84, color: red, at: "index" })],
  },
  {
    at: "And at first, he was",
    items: [SCENE("bg_bet_racetrack", { dim: 0.62 }), BARS("The bet (Planet Money)", [
      { label: "early 2009: index", value: 45, text: "-45%", at: "down about 45%" },
      { label: "early 2009: hedge funds", value: 25, text: "-25%", at: "only about 25%" },
      { label: "then the index kept winning", value: 60, text: "2009-2017", at: "kept winning" },
      { label: "2008-2017: index, per year", value: 71, text: "+7.1%", hi: true, at: "7.1%" },
      { label: "2008-2017: hedge funds", value: 22, text: "+2.2%", at: "2.2%" },
    ], { note: "winnings to Girls Inc. of Omaha", noteAt: "Girls Inc" })],
  },
  {
    at: "If you want stories like",
    items: [SCENE("bg_subscribe_bell", { dim: 0.25 }), H("stories like this, explained", 1270, 400, { size: 46 }), T("SUBSCRIBE", 1270, 520, { size: 110, color: red, at: "subscribe now" })],
  },
  {
    at: "But the next two warnings",
    items: [SCENE("scene_2008_crash"), T("THE NEXT TWO:", 800, 300, { size: 110 }), T("CRASHES", 800, 440, { size: 140, color: red, at: "crashes" })],
  },
];

const S02: Beat[] = [
  { at: "Part two. The crashes he", items: titleArt("PART 2", "THE CRASHES HE SAW", "scene_2008_crash") },
  {
    at: "Warning number three: weapons of",
    items: [SCENE("scene_derivatives_bomb"), ...NUM("3", "DERIVATIVES", "weapons of mass"), H("his 2002 letter", 1100, 420, { size: 48, at: "2002 letter" })],
  },
  {
    at: "financial weapons of mass destruction,",
    items: [SCENE("scene_annual_letter"), QUOTE("Derivatives are financial weapons of mass destruction.", "Warren Buffett, 2002 letter", { at: "mass destruction" })],
  },
  {
    at: "Six years later, those contracts",
    items: [SCENE("scene_2008_crash"), TIMELINE("Latent, then lethal", [
      { label: "The warning", text: "2002", at: "Six years later" },
      { label: "Derivatives at the center of the crisis", text: "2008", hi: true, at: "financial crisis" },
    ])],
  },
  {
    at: "And in the middle of",
    items: [SCENE("scene_buy_american_sunrise"), H("The New York Times, October 2008", 800, 220, { size: 52, at: "October 2008" }), H("an op-ed", 800, 580, { size: 48, at: "op-ed" }), T("BUY AMERICAN.", 800, 340, { size: 120, at: "Buy American" }), T("I AM.", 800, 470, { size: 130, color: red, at: "I Am" })],
  },
  {
    at: "His rule: be fearful when",
    items: [SCENE("scene_2008_crash", { dim: 0.6 }), T("FEARFUL WHEN OTHERS", 800, 280, { size: 84, at: "fearful when" }), T("ARE GREEDY", 800, 380, { size: 96, at: "greedy" }), T("GREEDY WHEN OTHERS", 800, 500, { size: 84, color: red, at: "greedy when" }), T("ARE FEARFUL", 800, 600, { size: 96, color: red, at: "are fearful" })],
  },
  {
    at: "He was early. As Alex",
    items: [SCENE("scene_stock_slide"), LINE("After the op-ed (per Alex Morris)", [
      { label: "Oct 2008", value: 100, text: "the op-ed", at: "He was early" },
      { label: "Alex Morris, Masters in Business", value: 95, text: "his recollection", at: "Alex Morris" },
      { label: "on Masters in Business", value: 92, text: "recalled", at: "Masters in Business" },
      { label: "months later", value: 70, text: "~-30% more", at: "another 30%" },
      { label: "the years that followed", value: 200, text: "recovery", at: "years that followed" },
      { label: "later", value: 300, text: "many times over", hi: true, at: "many times over" },
    ])],
  },
  {
    at: "Warning number two is the",
    items: [SCENE("scene_dotcom_1999"), ...NUM("2", "THE 1999 BUBBLE", "Warning number two"), H("\"the one that matters most today\"", 1100, 400, { size: 44, at: "matters most" }), H("peak of the dot-com boom", 1100, 470, { size: 46, at: "dot-com" }), H("Fortune, late 1999", 1100, 540, { size: 48, at: "Fortune" }), H("built from a series of speeches", 1100, 610, { size: 42, at: "speeches" }), T("A SECULAR PEAK", 1100, 700, { size: 76, color: red, at: "secular peak" })],
  },
  {
    at: "Profit margins were high. Prices",
    items: [SCENE("bg_margin_tide", { dim: 0.62 }), FLOW("MARGINS", [
      { label: "Margins high, prices high", at: "Prices were high" },
      { label: "Margins drift back to normal", at: "drift back" },
      { label: "Prices for profits fall too", hi: true, at: "fall too" },
    ], { dir: "loop" })],
  },
  {
    at: "After the 2000 peak, Bloomstran",
    items: [SCENE("scene_stock_slide"), BARS("After the 2000 peak (per Bloomstran)", [
      { label: "S&P 500", value: 50, text: "-50%", at: "S&P 500 dropped" },
      { label: "Nasdaq", value: 80, text: "-80%", hi: true, at: "Nasdaq" },
    ], { note: "roughly nothing for a decade", noteAt: "a decade" })],
  },
  {
    at: "So what is warning number",
    items: [SCENE("scene_genie_lamp"), T("WARNING #1?", 1100, 380, { size: 140, color: red, at: "number one" })],
  },
];

const S03: Beat[] = [
  { at: "Part three. Warning number one.", items: titleArt("PART 3", "WARNING #1", "scene_robot_chip") },
  {
    at: "Chris Bloomstran runs Semper Augustus",
    items: [SCENE("bg_library", { dim: 0.5 }), CHRIS("neutral"), H("Semper Augustus", 1100, 200, { size: 44, at: "Semper Augustus" }), H("a top Berkshire analyst", 1100, 260, { size: 42, at: "respected analysts" }), H("on We Study Billionaires", 1100, 320, { size: 42, at: "We Study Billionaires" }), T("THE 1999 WARNING", 1100, 380, { size: 84 }), T("IS BACK", 1100, 490, { size: 110, color: red, at: "is back" }), H("only bigger", 1100, 600, { size: 56, at: "only bigger" })],
  },
  {
    at: "In his annual letter, he",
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
    at: "And a handful of companies",
    items: [SCENE("bg_mag7_towers", { dim: 0.62 }), BARS("Magnificent Seven, share of the S&P 500", [
      { label: "~15 years ago", value: 8, text: "8%", at: "8%" },
      { label: "now", value: 37, text: "37%", hi: true, at: "37%" },
    ], { note: "at 30+ times earnings", noteAt: "30 times" })],
  },
  {
    at: "When he runs the math,",
    items: [SCENE("scene_stock_slide"), T("~5% A YEAR", 1100, 300, { size: 100, at: "5%" }), H("at best, in his math", 1100, 420, { size: 52, at: "yearly return" }), H("depends on margins and multiples", 1100, 480, { size: 42, at: "multiples go" }), T("OR A LOST DECADE", 1100, 540, { size: 84, color: red, at: "loss for a decade" })],
  },
  {
    at: "Buffett was right about the",
    items: [SCENE("bg_library", { dim: 0.5 }), BUFFETT("confident"), T("\"HE WOULD LIKELY", 1100, 300, { size: 84, at: "put him on the spot" }), T("SAY THE SAME", 1100, 410, { size: 96, color: red, at: "same thing" }), T("TODAY\"", 1100, 520, { size: 96, color: red, at: "today" }), H("Bloomstran on Buffett", 1100, 630, { size: 44 })],
  },
  {
    at: "So what could pull those",
    items: [SCENE("scene_chip_head"), T("WHAT PULLS", 1100, 320, { size: 110 }), T("MARGINS DOWN?", 1100, 440, { size: 110, color: red, at: "margins down" })],
  },
];

const S04: Beat[] = [
  { at: "Part four. The AI bill.", items: [...titleArt("PART 4", "THE AI BILL", "scene_robot_chip"), H("Bloomstran's answer: two letters", 800, 480, { size: 52, at: "two letters" }), T("AI", 800, 580, { size: 120, color: red, at: "letters: AI" })] },
  {
    at: "The giant tech companies used",
    items: [SCENE("scene_trillion_coins"), TIMELINE("From cash machines to...", [
      { label: "Cash machines", text: "BEFORE", at: "cash machines" },
      { label: "Little capital, bought back shares", text: "THEN", at: "bought back" },
      { label: "AI arms race", text: "NOW", at: "arms race" },
      { label: "Cash into chips and data centers", text: "SPENDING", at: "data centers" },
      { label: "His investor roundtable joke", text: "JOKE", at: "roundtable" },
      { label: "\"EBITDA stories\"", text: "RESULT", hi: true, at: "EBITDA stories" },
      { label: "profitable only before equipment costs", text: "MEANING", at: "equipment" },
    ])],
  },
  {
    at: "His math is stark.",
    items: [SCENE("bg_datacenter_bill", { dim: 0.62 }), BARS("Per year, per Bloomstran", [
      { label: "cloud CapEx last year", value: 400, text: "~$400B", at: "$400 billion" },
      { label: "written off over 10 years", value: 40, text: "per year", at: "ten years" },
      { label: "depreciation (10 years)", value: 40, text: "~$40B", at: "$40 billion" },
      { label: "new revenue it supports", value: 30, text: "~$30B", hi: true, at: "$30 billion" },
    ], { note: "\"as far as he can tell\"", noteAt: "as far as" })],
  },
  {
    at: "If the industry spends $3",
    items: [SCENE("bg_trading_wall", { dim: 0.62 }), SHEET("ai_return_math.xlsx", [
      { label: "Spend over 5-6 years", text: "$3 trillion+", at: "$3 trillion" },
      { label: "Target return", text: "15%", at: "15% return" },
      { label: "Profit needed for a 15% return", text: "$450B a year", color: "red", at: "$450 billion" },
      { label: "In profit", text: "every year", at: "in profit" },
      { label: "Big 4 cloud cash flow today", text: "~$100B a year", color: "amber", at: "$100 billion" },
    ], { formula: "=3T*15%" })],
  },
  {
    at: "He sees OpenAI as the",
    items: [SCENE("scene_magnifier_docs"), N(73, 1100, 300, { prefix: "$", suffix: "B raised", size: 120, at: "$73 billion" }), N(50, 1100, 440, { prefix: "$", suffix: "B burned", size: 120, color: red, at: "$50 billion" }), H("\"not enough revenue\" for a return, he says", 1100, 580, { size: 44, at: "enough revenue" })],
  },
  {
    at: "His bottom line: the profit",
    items: [SCENE("scene_stock_slide"), T("MARGINS DOWN", 1100, 280, { size: 110, at: "come down" }), H("how fast: \"I don't know\"", 1100, 400, { size: 50, at: "doesn't know" }), H("Wall Street punishes the multiple", 1100, 470, { size: 44, at: "Wall Street" }), T("MULTIPLES DOWN", 1100, 580, { size: 110, color: red, at: "punishes" })],
  },
  {
    at: "Buffett saw something else in",
    items: [SCENE("scene_genie_lamp"), H("Buffett, 2024 annual meeting", 1100, 220, { size: 48, at: "2024" }), T("LIKE NUCLEAR", 1100, 330, { size: 90, at: "nuclear weapons" }), T("WEAPONS", 1100, 440, { size: 100, color: red, at: "nuclear weapons" }), H("\"the genie was out of the bottle\"", 1100, 520, { size: 42, at: "genie" }), H("\"scared the hell out of him\"", 1100, 600, { size: 42, at: "scared the hell" }), H("AI scams: \"the growth industry of all time\"", 1100, 680, { size: 44, at: "growth industry" })],
  },
  {
    at: "And this November, the S&P",
    items: [SCENE("bg_stock_ticker", { dim: 0.62 }), BARS("November 2026", [
      { label: "S&P 500", value: 31, text: "worst Nov since 2008", at: "S&P 500" },
      { label: "Nasdaq", value: 47, text: "worst Nov since 2008", at: "Nasdaq" },
      { label: "Nvidia", value: 100, text: "about -25%", hi: true, at: "Nvidia fell" },
    ])],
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
      { label: "The media gets it wrong", at: "gets the cash pile wrong" },
      { label: "~14% of assets on average since 1998", at: "14%" },
      { label: "~$100B backs the insurers", at: "big part" },
      { label: "must stay safe", at: "stay safe" },
      { label: "The rest: a weapon for a crisis", hi: true, at: "a weapon" },
    ])],
  },
  {
    at: "In 2008, Berkshire put $5",
    items: [SCENE("scene_baton"), TIMELINE("2008", [
      { label: "Goldman Sachs", text: "$5B", at: "Goldman Sachs" },
      { label: "General Electric", text: "$3B", at: "General Electric" },
      { label: "Terms only a cash buyer gets", text: "LEVERAGE", at: "could demand" },
      { label: "Now Greg Abel's job", text: "NEXT CRISIS", hi: true, at: "Greg Abel" },
      { label: "Judged by how hard he leans in", text: "THE TEST", at: "leans in" },
    ])],
  },
  {
    at: "But he also warns about",
    items: [SCENE("scene_cash_vault"), QUOTE("You will never recover if you're sitting on cash earning 3% for too long.", "Chris Bloomstran, We Study Billionaires", { at: "never recover" })],
  },
  {
    at: "He has a story about",
    items: [SCENE("scene_annual_letter"), N(99, 800, 260, { prefix: "-", suffix: "%", size: 160, color: red, at: "99%" }), H("and Berkshire would still have beaten the S&P 500", 800, 400, { size: 46, at: "beaten" }), H("he sent the number to Buffett", 800, 470, { size: 42, at: "sent the number" }), H("\"Ben Graham would be proud\"", 800, 610, { size: 46, at: "Ben Graham" }), T("\"LET'S NOT TEST THE MATH\"", 800, 540, { size: 76, at: "test the math" }), H("Buffett's reply, in Bloomstran's telling", 800, 680, { size: 42 })],
  },
];

const S05: Beat[] = [
  { at: "Part five. The other side.", items: titleArt("PART 5", "THE OTHER SIDE", "scene_part_other_side") },
  {
    at: "Buffett was not always right.",
    items: [SCENE("scene_apple_ibm"), T("WHEN HE WAS WRONG", 1100, 260, { size: 84 }), H("the early 2010s", 1100, 330, { size: 42, at: "early 2010s" }), H("\"never\" as confident in Apple as in IBM", 1100, 400, { size: 44, at: "IBM" }), H("Munger: Apple \"too hard\"", 1100, 460, { size: 48, at: "too hard" }), T("APPLE: A GREAT WIN", 1100, 570, { size: 80, color: red, at: "greatest investments" })],
  },
  {
    at: "And Bloomstran admits Buffett was",
    items: [SCENE("bg_stock_ticker", { dim: 0.62 }), LINE("S&P 500 profit margin", [
      { label: "Buffett's range", value: 6.5, text: "4-6.5%", at: "6.5%" },
      { label: "2021", value: 13.3, text: ">13%", hi: true, at: "13%" },
    ], { note: "may revert, to a higher level", noteAt: "durably higher" })],
  },
  {
    at: "The market has also already",
    items: [SCENE("bg_market_dawn", { dim: 0.62 }), SHEET("the_other_side.xlsx", [
      { label: "After the worst November since 2008", text: "already fell", at: "worst November" },
      { label: "Nasdaq price vs expected earnings", text: "cheaper", at: "Nasdaq's price" },
      { label: "Nasdaq valuation", text: "cheapest since Mar 2020", color: "lime", at: "March 2020" },
      { label: "Source", text: "Reuters, LSEG", at: "LSEG" },
      { label: "Ed Yardeni", text: "\"self-correcting bubble\"", at: "self-correcting" },
    ], { formula: "=BULL_CASE()" })],
  },
  {
    at: "And Buffett never tried to",
    items: [SCENE("scene_circle_competence", { dim: 0.55 }), BUFFETT("neutral"), T("NEVER TRIED TO", 1100, 300, { size: 90 }), T("TIME THE MARKET", 1100, 410, { size: 96, color: red, at: "time the market" }), H("a decade's warning, not next week's", 1100, 540, { size: 46, at: "next week" })],
  },
];

const S06: Beat[] = [
  { at: "Part six. What it means", items: titleArt("PART 6", "WHAT IT MEANS FOR YOU", "scene_part_you") },
  {
    at: "Buffett's advice to most people",
    items: [SCENE("scene_index_fund", { dim: 0.6 }), BUFFETT("confident"), H("his 2013 letter", 1100, 260, { size: 52, at: "2013" }), H("his own wife's trust", 1100, 600, { size: 46, at: "wife's trust" }), T("A LOW-COST", 1100, 370, { size: 96 }), T("S&P 500 FUND", 1100, 480, { size: 96, color: red, at: "index fund" })],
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
    at: "In a letter announcing his",
    items: [SCENE("scene_annual_meeting", { dim: 0.55 }), T("\"REMEMBERED", 800, 300, { size: 110 }), T("AS A TEACHER\"", 800, 430, { size: 120, color: red, at: "a teacher" }), H("for millions of people, he was", 800, 560, { size: 52, at: "millions of people" })],
  },
  {
    at: "The full podcast episodes are",
    items: [
      SCENE("scene_podcast_end"),
      H("full episodes linked below", 800, 250, { size: 56, at: "linked below" }),
      T("WHICH PODCAST NEXT?", 800, 400, { size: 80, color: red, at: "break down next" }),
      H("tell us in the comments", 800, 510, { size: 52, at: "comments" }),
      I("bell", 800, 680, 1.4, { at: "Subscribe" }),
      O(800, 680, 120, 120, red, { at: "Subscribe" }),
    ],
  },
];

export const EP15_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S04b, S05, S06 };
