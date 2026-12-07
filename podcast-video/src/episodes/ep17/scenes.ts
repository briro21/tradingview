import { Beat } from "../../board/Board";
import { H, N, O, PROP, T } from "../../board/dsl";
import { BARS, EXPERT, FLOW, QUOTE, SCENE, SHEET, TIMELINE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 17: who is paying for the AI boom? Nikhil Kamath's WTF is AI table vs Michael Burry on Against the Rules.
// Sources: storybook/ep17/sources.md. Every view is attributed; nothing here is a forecast of ours.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),   // the chapter chip reads items[0]/[1]: keep the art last
  T(name, 800, 360, { size: 100 }),
  SCENE(scene),
];
type M = "neutral" | "curious" | "worried" | "skeptical" | "serious" | "knowing" | "warning" | "excited" | "thoughtful" | "confident";
const NIK = (m: M) => EXPERT("Nikhil Kamath", m, 400, 400, 1, { role: "WTF is podcast" });
const BUR = (m: M) => EXPERT("Michael Burry", m, 400, 400, 1, { role: "Investor, The Big Short" });
const AKS = (m: M) => EXPERT("Akshay Kothari", m, 400, 400, 1, { role: "Notion" });
const VIJ = (m: M) => EXPERT("Vijay Krishnan", m, 400, 400, 1, { role: "Turing" });
const AZA = (m: M) => EXPERT("Azalia Mirhoseini", m, 400, 400, 1, { role: "Ricursive Intelligence" });
const ANN = (m: M) => EXPERT("Anna Goldie", m, 1200, 400, 1, { role: "Ricursive Intelligence" });
const LEW = (m: M) => EXPERT("Michael Lewis", m, 1200, 400, 1, { role: "Against the Rules" });

const S00: Beat[] = [
  {
    at: "Seven hundred billion dollars.",
    items: [
      SCENE("scene_scale_gap", { dim: 0.7 }),
      PROP("money_mountain", 380, 560, 420, { enter: "drop", idle: "none", shakeAt: "dollars" }),
      T("$700B", 1100, 260, { size: 170, color: red }),
      H("spent on AI this year, says Nikhil Kamath", 1100, 400, { size: 44, at: "Nikhil Kamath" }),
    ],
  },
  {
    at: "Enterprise AI revenue? About a",
    items: [
      SCENE("scene_scale_gap", { dim: 0.6 }),
      PROP("balance_scale", 800, 600, 380, { enter: "pop", idle: "sway" }),
      T("$700B", 400, 230, { size: 120, color: red }),
      T("$100B", 1200, 230, { size: 120, color: blue, at: "hundred billion" }),
      H("earned: enterprise AI revenue", 1200, 340, { size: 42, at: "hundred billion" }),
      T("\"THE MATH SOUNDS OFF\"", 800, 440, { size: 80, at: "math sounds off" }),
    ],
  },
  {
    at: "So who is paying for",
    items: [
      SCENE("scene_sf_night", { dim: 0.6 }),
      T("WHO IS PAYING", 800, 230, { size: 110 }),
      T("FOR THE AI BOOM?", 800, 360, { size: 110, color: red, at: "AI boom" }),
      PROP("money_mountain", 1350, 640, 220, { enter: "rise", idle: "bob", at: "AI boom" }),
      H("and can it last?", 800, 480, { size: 56, at: "can it last" }),
      H("Nikhil Kamath's AI builders vs Michael Burry", 800, 570, { size: 44, at: "can it last" }),
    ],
  },
  {
    at: "Kamath, the co-founder of Zerodha,",
    items: [
      SCENE("scene_round_table", { dim: 0.55 }),
      NIK("curious"),
      H("co-founder of Zerodha", 1100, 200, { size: 44, at: "Zerodha" }),
      T("SAN FRANCISCO", 1100, 310, { size: 84, at: "San Francisco" }),
      T("+ 4 AI BUILDERS", 1100, 430, { size: 84, color: red, at: "four people" }),
      H("Notion · Turing · Ricursive Intelligence", 1100, 540, { size: 40, at: "building AI" }),
    ],
  },
  {
    at: "Almost a year earlier, Michael",
    items: [
      SCENE("scene_investor_den", { dim: 0.55 }),
      BUR("serious"),
      H("almost a year earlier", 1100, 200, { size: 42 }),
      T("MICHAEL BURRY", 1100, 300, { size: 90, at: "Michael Burry" }),
      H("the investor from The Big Short", 1100, 400, { size: 46, at: "Big Short" }),
      H("to Michael Lewis", 1100, 470, { size: 46, at: "Michael Lewis" }),
      PROP("arrow_down", 1100, 610, 160, { enter: "slideR", idle: "pulse", at: "betting against" }),
    ],
  },
  {
    at: "Here is who they say",
    items: [
      SCENE("scene_three_signs"),
      H("who they say is paying the bill", 800, 200, { size: 54 }),
      T("+ 3 SIGNS", 800, 330, { size: 130, color: red, at: "three signs" }),
      H("that tell you when it stops", 800, 450, { size: 52, at: "when it stops" }),
      PROP("traffic_light", 1380, 560, 300, { enter: "rise", idle: "pulse", at: "stops" }),
    ],
  },
];

const S01: Beat[] = [
  { at: "Part one. The gap.", items: titleArt("PART 1", "THE GAP", "scene_scale_gap") },
  {
    at: "On his podcast, WTF is,",
    items: [
      SCENE("scene_scale_gap", { dim: 0.6 }),
      PROP("coin_small", 150, 760, 110, { enter: "pop", idle: "spin", at: "laid out" }),
      BARS("AI this year (per Kamath)", [
        { label: "committed spending on AI", value: 700, text: "$700B", hi: true, at: "committed spending" },
        { label: "enterprise AI revenue", value: 100, text: "$100B", at: "enterprise AI revenue" },
      ]),
      PROP("money_mountain", 1450, 760, 160, { enter: "rise", idle: "bob", at: "seven hundred" }),
    ],
  },
  {
    at: "His first question was simple.",
    items: [
      SCENE("scene_money_rivers", { dim: 0.7 }),
      NIK("skeptical"),
      T("WHOSE MONEY", 1100, 230, { size: 100, at: "Whose money" }),
      T("IS IT?", 1100, 350, { size: 100, color: red, at: "Whose money" }),
      PROP("bucket", 1100, 590, 230, { enter: "drop", idle: "none", at: "allocation" }),
      PROP("coin_small", 1000, 470, 70, { enter: "drop", idle: "spin", at: "whole host" }),
      PROP("coin_small", 1180, 450, 70, { enter: "drop", idle: "spin", at: "industries" }),
      H("money from every industry into one bucket", 1100, 730, { size: 40, at: "one bucket" }),
    ],
  },
  {
    at: "Then he described what he",
    items: [
      SCENE("scene_sf_night", { dim: 0.55 }),
      H("what he saw in San Francisco", 800, 170, { size: 46 }),
      T("20-YEAR-OLDS", 800, 280, { size: 96, at: "Twenty-year-olds" }),
      H("six months old", 800, 500, { size: 46, at: "six-month-old" }),
      T("$1B STARTUPS", 800, 400, { size: 96, color: red, at: "worth a billion" }),
      PROP("rocket", 1350, 560, 260, { enter: "rise", idle: "bob", at: "worth a billion" }),
    ],
  },
  {
    at: "Investors trading shares of those",
    items: [
      SCENE("scene_chip_market", { dim: 0.6 }),
      PROP("stock_certificate", 400, 380, 260, { enter: "slideL", idle: "sway" }),
      H("investors trading startup shares", 1100, 260, { size: 46 }),
      T("\"LIKE THEY'RE SELLING", 1100, 380, { size: 76, at: "like they're" }),
      T("POTATO CHIPS\"", 1100, 480, { size: 96, color: red, at: "potato chips" }),
      PROP("chip_bag", 400, 640, 260, { enter: "pop", idle: "bob", at: "potato chips" }),
    ],
  },
  {
    at: "He calls it the greater",
    items: [
      SCENE("scene_fool_ladder", { dim: 0.6 }),
      PROP("ladder", 380, 500, 560, { enter: "rise", idle: "sway" }),
      T("GREATER FOOL", 1100, 240, { size: 100, at: "greater fool" }),
      H("works while someone will pay more", 1100, 360, { size: 46, at: "pay more" }),
      T("\"BUT IT CAN'T GO", 1100, 470, { size: 76, color: red, at: "can't go" }),
      T("ON FOREVER\"", 1100, 560, { size: 76, color: red, at: "forever" }),
    ],
  },
  {
    at: "If you want stories like",
    items: [
      SCENE("scene_round_table", { dim: 0.6 }),
      T("SUBSCRIBE", 800, 330, { size: 130, color: red, at: "subscribe" }),
      H("AI money, explained", 800, 460, { size: 56 }),
      PROP("heart_pulse", 800, 640, 180, { enter: "pop", idle: "pulse", at: "subscribe" }),
    ],
  },
  {
    at: "Even a founder at the",
    items: [
      SCENE("scene_funny_money", { dim: 0.65 }),
      PROP("paper_plane_money", 380, 330, 200, { enter: "slideL", idle: "float" }),
      PROP("dollar_bill", 420, 600, 160, { enter: "drop", idle: "sway", at: "so easy" }),
      H("a founder at the table: raising money is so easy", 1100, 250, { size: 40 }),
      T("\"FUNNY MONEY,", 1100, 380, { size: 96, at: "funny money" }),
      T("FUNNY PAPER MONEY\"", 1100, 490, { size: 84, color: red, at: "paper money" }),
    ],
  },
  {
    at: "Kamath also asked the question",
    items: [
      SCENE("scene_money_loop", { dim: 0.6 }),
      PROP("loop_arrows", 800, 560, 340, { enter: "pop", idle: "spin" }),
      T("\"IT DOES SEEM", 800, 170, { size: 80, at: "does seem" }),
      T("A BIT CIRCULAR, NO?\"", 800, 270, { size: 80, color: red, at: "circular" }),
      H("one AI company selling to another", 800, 790, { size: 42, at: "One AI company" }),
    ],
  },
  {
    at: "One of the founders answered:",
    items: [
      SCENE("scene_round_table", { dim: 0.7 }),
      QUOTE("There's definitely some of that, for sure.", "a founder at the table", { y: 400 }),
      T("\"BUT THERE IS MORE THAN THAT\"", 800, 600, { size: 66, color: blue, at: "more than that" }),
    ],
  },
  {
    at: "So if some of the",
    items: [
      SCENE("scene_free_crowd", { dim: 0.6 }),
      H("who pays for the rest?", 800, 250, { size: 60 }),
      T("YOU?", 800, 400, { size: 170, color: red, at: "answer is you" }),
      PROP("credit_card", 1300, 620, 180, { enter: "slideR", idle: "bob", at: "answer is you" }),
    ],
  },
];

const S02: Beat[] = [
  { at: "Part two. Does the user", items: titleArt("PART 2", "DOES THE USER PAY?", "scene_phone_free") },
  {
    at: "Kamath says he uses Claude",
    items: [
      SCENE("scene_phone_free", { dim: 0.6 }),
      NIK("curious"),
      PROP("smartphone", 1350, 600, 260, { enter: "rise", idle: "bob" }),
      H("uses Claude and ChatGPT quite a bit", 1050, 230, { size: 40, at: "Claude and ChatGPT" }),
      H("he might pay because he can afford it", 1050, 300, { size: 40, at: "can afford" }),
      T("WOULD YOU PAY…", 1050, 420, { size: 80, color: red, at: "would a person" }),
    ],
  },
  {
    at: "five hundred dollars a month?",
    items: [
      SCENE("scene_price_tags", { dim: 0.55 }),
      PROP("price_tag", 300, 380, 200, { enter: "drop", idle: "sway" }),
      T("$500", 300, 640, { size: 90 }),
      PROP("price_tag", 800, 370, 250, { enter: "drop", idle: "sway", at: "A thousand" }),
      T("$1,000", 800, 660, { size: 90, at: "A thousand" }),
      PROP("price_tag", 1300, 360, 300, { enter: "drop", idle: "sway", at: "Two thousand" }),
      T("$2,000", 1300, 680, { size: 90, color: red, at: "Two thousand" }),
      H("a month? \"I don't know\"", 800, 800, { size: 44, at: "didn't know" }),
    ],
  },
  {
    at: "One of the guests answered:",
    items: [
      SCENE("scene_round_table", { dim: 0.75 }),
      QUOTE("I'm not too bullish on assuming that the personal use cases are an infinite source of money.", "a guest at the table", { y: 430 }),
      PROP("money_mountain", 1300, 690, 170, { enter: "rise", idle: "bob", at: "infinite source" }),
    ],
  },
  {
    at: "The real question, they said,",
    items: [
      SCENE("scene_office_half", { dim: 0.6 }),
      PROP("laptop_code", 380, 560, 240, { enter: "rise", idle: "bob" }),
      H("the real question:", 1100, 220, { size: 46 }),
      T("WHAT WOULD", 1100, 330, { size: 90, at: "would pay" }),
      T("A COMPANY PAY?", 1100, 440, { size: 90, color: red, at: "would pay" }),
      H("if AI did most of its employees' work", 1100, 560, { size: 42, at: "employees' work" }),
    ],
  },
  {
    at: "Michael Burry goes further.",
    items: [
      SCENE("scene_free_crowd", { dim: 0.6 }),
      BUR("knowing"),
      H("to Michael Lewis", 1100, 190, { size: 42, at: "Michael Lewis" }),
      H("most people get what they want", 1100, 280, { size: 46, at: "most people" }),
      T("\"ON THE", 1100, 390, { size: 90, at: "free level" }),
      T("FREE LEVEL\"", 1100, 490, { size: 110, color: red, at: "free level" }),
      PROP("padlock_open", 1450, 640, 170, { enter: "pop", idle: "sway", at: "free level" }),
    ],
  },
  {
    at: "Only a very small percentage",
    items: [
      SCENE("scene_commodity_shelf", { dim: 0.6 }),
      H("only a very small percentage want to pay", 800, 180, { size: 46 }),
      PROP("white_box", 400, 520, 220, { enter: "pop", idle: "none", at: "won't have to" }),
      PROP("white_box", 800, 520, 220, { enter: "pop", idle: "none", at: "won't have to" }),
      PROP("white_box", 1200, 520, 220, { enter: "pop", idle: "none", at: "won't have to" }),
      T("\"THIS IS GOING TO BE COMMODITIZED\"", 800, 760, { size: 64, color: red, at: "commoditized" }),
    ],
  },
  {
    at: "He also points at cost.",
    items: [
      SCENE("scene_investor_den", { dim: 0.55 }),
      PROP("search_box", 450, 300, 120, { enter: "slideL", idle: "none" }),
      H("Burry runs AI queries that cost", 1100, 260, { size: 44, at: "queries" }),
      T("TENS OF $", 1100, 380, { size: 110, color: red, at: "tens of dollars" }),
      PROP("coin_stack", 450, 600, 260, { enter: "drop", idle: "bob", at: "tens of dollars" }),
      T("EACH", 1100, 490, { size: 80, at: "each" }),
    ],
  },
  {
    at: "Google, he explains, made search",
    items: [
      SCENE("scene_search_cost", { dim: 0.6 }),
      PROP("magnifying_glass", 1350, 280, 200, { enter: "pop", idle: "sway" }),
      N(85, 1100, 450, { suffix: "%", size: 170, color: red, at: "85%" }),
      H("of searches earn Google nothing", 1100, 590, { size: 44, at: "earn nothing" }),
      H("cheap search made that fine", 1100, 650, { size: 40, at: "earn nothing" }),
    ],
  },
  {
    at: "AI answers are expensive, and",
    items: [
      SCENE("scene_golden_goose", { dim: 0.5 }),
      PROP("golden_goose", 450, 500, 420, { enter: "rise", idle: "sway" }),
      PROP("golden_egg", 700, 680, 150, { enter: "drop", idle: "none", shakeAt: "threat" }),
      T("AI ANSWERS = EXPENSIVE", 1150, 300, { size: 64, at: "expensive" }),
      H("Burry's argument", 1150, 530, { size: 42, at: "argues" }),
      T("THE GOLDEN GOOSE?", 1150, 430, { size: 80, color: red, at: "golden goose" }),
    ],
  },
  {
    at: "So if consumers mostly won't",
    items: [
      SCENE("scene_office_half", { dim: 0.6 }),
      H("if consumers mostly won't pay", 800, 220, { size: 52 }),
      T("THE BILL → BUSINESSES", 800, 360, { size: 90, color: red, at: "businesses" }),
      PROP("office_chair_empty", 800, 620, 240, { enter: "slideR", idle: "none", at: "exactly the bet" }),
    ],
  },
];

const S03: Beat[] = [
  { at: "Part three. The business bet.", items: titleArt("PART 3", "THE BUSINESS BET", "scene_gdp_pie") },
  {
    at: "Kamath laid out the bull",
    items: [
      SCENE("scene_gdp_pie", { dim: 0.6 }),
      PROP("office_chair_empty", 1450, 750, 160, { enter: "slideR", idle: "none", at: "jobs" }),
      BARS("US GDP (per Kamath)", [
        { label: "software", value: 1, text: "1%", at: "1% of GDP" },
        { label: "services", value: 13, text: "13%", at: "13%" },
        { label: "knowledge work", value: 50, text: "~50%", hi: true, at: "around half" },
      ]),
    ],
  },
  {
    at: "The big bet isn't software.",
    items: [
      SCENE("scene_office_half", { dim: 0.6 }),
      PROP("pie_chart", 400, 500, 360, { enter: "pop", idle: "spin" }),
      H("the big bet isn't software", 1100, 260, { size: 50 }),
      T("AI vs", 1100, 380, { size: 90, at: "attack" }),
      T("HUMAN LABOR", 1100, 490, { size: 100, color: red, at: "human labor" }),
    ],
  },
  {
    at: "Then he ran the numbers",
    items: [
      SCENE("scene_gdp_pie", { dim: 0.55 }),
      FLOW("THE $5 TRILLION BET", [
        { label: "World GDP ~$100 trillion", at: "hundred trillion" },
        { label: "about half is services", at: "half of it services" },
        { label: "AI disrupts just 10%", at: "10%" },
        { label: "→ $700B looks \"worth it\"", hi: true, at: "worth it" },
      ]),
    ],
  },
  {
    at: "His verdict: \"a very severe",
    items: [
      SCENE("scene_gdp_snail", { dim: 0.6 }),
      NIK("worried"),
      T("\"A VERY SEVERE WAY", 1100, 230, { size: 70, at: "severe" }),
      T("OF EXTRAPOLATING\"", 1100, 320, { size: 70, color: red, at: "extrapolating" }),
      H("a bet that GDP grows faster", 1100, 440, { size: 44, at: "grow faster" }),
      T("\"NO SIGNS OF IT RIGHT NOW\"", 1100, 550, { size: 60, color: red, at: "no signs" }),
    ],
  },
  {
    at: "Then Vijay Krishnan of Turing,",
    items: [
      SCENE("scene_cola_test", { dim: 0.6 }),
      VIJ("skeptical"),
      H("trains AI models with human experts", 1100, 200, { size: 40, at: "human experts" }),
      T("THE HARDER TEST", 1100, 300, { size: 90, color: red, at: "harder test" }),
      H("\"Point me one Fortune 500 company\"", 1100, 410, { size: 46, at: "Fortune 500" }),
      PROP("cola_bottle", 1000, 610, 230, { enter: "rise", idle: "sway", at: "Pepsi" }),
      PROP("cola_bottle", 1200, 610, 230, { enter: "rise", idle: "sway", at: "Coke" }),
    ],
  },
  {
    at: "that has meaningfully grown revenue",
    items: [
      SCENE("scene_cola_test", { dim: 0.7 }),
      PROP("magnifying_glass", 1450, 760, 200, { enter: "slideR", idle: "sway" }),
      SHEET("the_pepsi_test.xlsx", [
        { label: "Grew revenue with AI?", text: "?", color: "amber", at: "grown revenue" },
        { label: "Cut costs with AI?", text: "?", color: "amber", at: "cut costs" },
        { label: "Neither", text: "no value?", color: "red", at: "done neither" },
      ], { formula: "=per Vijay Krishnan" }),
    ],
  },
  {
    at: "There is one clear win:",
    items: [
      SCENE("scene_office_half", { dim: 0.55 }),
      PROP("laptop_code", 380, 520, 260, { enter: "rise", idle: "bob" }),
      T("ONE CLEAR WIN: CODE", 1100, 230, { size: 80, at: "software" }),
      H("coding teams can now work at", 1100, 340, { size: 44, at: "Coding teams" }),
      T("50-60%", 1100, 450, { size: 140, color: red, at: "60%" }),
      H("of their old size", 1100, 560, { size: 44, at: "old size" }),
    ],
  },
  {
    at: "And Akshay Kothari of Notion",
    items: [
      SCENE("scene_round_table", { dim: 0.55 }),
      AKS("excited"),
      H("Notion users who are agents", 1100, 200, { size: 44, at: "agents" }),
      T("1%", 950, 380, { size: 120, at: "1%" }),
      H("start of the year", 950, 480, { size: 38, at: "start of the year" }),
      PROP("arrow_up", 1130, 380, 130, { enter: "pop", idle: "pulse", at: "30%" }),
      T("30%", 1330, 380, { size: 150, color: red, at: "30%" }),
      H("today", 1330, 490, { size: 40, at: "today" }),
    ],
  },
  {
    at: "Businesses are also getting careful.",
    items: [
      SCENE("scene_token_meter", { dim: 0.6 }),
      AKS("thoughtful"),
      PROP("taxi_meter", 1400, 620, 230, { enter: "pop", idle: "pulse", shakeAt: "money going" }),
      T("\"TOKEN MAXING\"", 1050, 250, { size: 84, at: "token maxing" }),
      H("use AI as much as you can", 1050, 350, { size: 42, at: "as much as" }),
      H("within about six months:", 1050, 430, { size: 42, at: "six months" }),
      T("\"WHERE IS ALL THE", 1050, 530, { size: 64, color: red, at: "where is all" }),
      T("MONEY GOING?\"", 1050, 610, { size: 64, color: red, at: "money going" }),
    ],
  },
  {
    at: "And even the optimists, one",
    items: [
      SCENE("scene_gdp_snail", { dim: 0.55 }),
      PROP("snail", 400, 600, 240, { enter: "slideL", idle: "bob" }),
      H("even the optimists talk about GDP growth", 1050, 250, { size: 42 }),
      T("+0.25%", 1050, 390, { size: 160, color: red, at: "quarter of a percent" }),
      H("not a boom", 1050, 520, { size: 50, at: "not a boom" }),
      T("WHO'S RIGHT?", 1050, 640, { size: 80, at: "who's right" }),
    ],
  },
];

const S04: Beat[] = [
  { at: "Part four. Burry's pattern.", items: titleArt("PART 4", "BURRY'S PATTERN", "scene_fiber_2000") },
  {
    at: "In late 2025, headlines said",
    items: [
      SCENE("scene_investor_den", { dim: 0.6 }),
      BUR("serious"),
      H("late 2025 headlines: Burry bets against", 1100, 200, { size: 40 }),
      T("PALANTIR + NVIDIA", 1100, 310, { size: 84, color: red, at: "Palantir" }),
      PROP("arrow_down", 1100, 470, 150, { enter: "slideR", idle: "pulse", at: "Nvidia" }),
      H("the reported size was wrong", 1100, 590, { size: 44, at: "size was wrong" }),
      H("the view was real", 1100, 650, { size: 44, color: red, at: "view was real" }),
    ],
  },
  {
    at: "\"Palantir and NVIDIA are the",
    items: [
      SCENE("scene_chip_ecosystem", { dim: 0.7 }),
      QUOTE("Palantir and NVIDIA are the two luckiest companies on the planet.", "Michael Burry, Against the Rules", { y: 400 }),
      PROP("ai_chip", 1450, 230, 150, { enter: "pop", idle: "spin", at: "luckiest" }),
      PROP("gpu_card", 250, 730, 180, { enter: "rise", idle: "bob", at: "Neither" }),
      H("neither built a product for AI, he says", 950, 660, { size: 40, at: "product for AI" }),
      H("graphics chips: crypto mining, then AI", 950, 720, { size: 40, at: "crypto mining" }),
      T("\"IT'S THE SAME DEAL\"", 950, 800, { size: 54, color: red, at: "same deal" }),
    ],
  },
  {
    at: "His main argument is about",
    items: [
      SCENE("scene_fiber_2000", { dim: 0.6 }),
      T("TIMING", 1100, 200, { size: 90, color: blue }),
      T("\"AN AWFUL LOT LIKE", 1100, 330, { size: 70, at: "awful lot" }),
      T("THE DOTCOM BUBBLE\"", 1100, 430, { size: 80, color: red, at: "dotcom bubble" }),
      H("really a build-out of fiber and routers", 1100, 550, { size: 42, at: "fiber and routers" }),
      PROP("fiber_reel", 330, 420, 260, { enter: "rise", idle: "spin", at: "fiber" }),
      PROP("router_box", 330, 700, 140, { enter: "slideL", idle: "none", at: "routers" }),
    ],
  },
  {
    at: "The market peaked on March",
    items: [
      SCENE("scene_peak_flag", { dim: 0.55 }),
      TIMELINE("Dotcom: stocks vs spending", [
        { label: "Market peaks", text: "Mar 10, 2000", at: "March 10th" },
        { label: "Cisco revenue, 2000", text: "+55%", hi: true, at: "55%" },
        { label: "Cisco revenue, 2001", text: "+17%", at: "17%" },
        { label: "Spending kept going", text: "→", at: "kept going" },
      ]),
    ],
  },
  {
    at: "So Burry looks at net",
    items: [
      SCENE("bg_mounds", { dim: 0.5 }),
      H("Burry's measure", 800, 160, { size: 44, color: blue }),
      T("NET INVESTMENT", 800, 260, { size: 100, at: "net investment" }),
      H("capital spending − depreciation", 800, 370, { size: 50, at: "minus depreciation" }),
      H("÷ the size of the economy", 800, 440, { size: 50, at: "size of the economy" }),
      PROP("peak_flag", 800, 680, 260, { enter: "rise", idle: "none", at: "makes a mound" }),
    ],
  },
  {
    at: "And in every one, he",
    items: [
      SCENE("scene_peak_flag", { dim: 0.55 }),
      PROP("peak_flag", 380, 560, 280, { enter: "pop", idle: "none" }),
      T("STOCKS PEAKED", 800, 200, { size: 90, at: "stock market peaked" }),
      T("BEFORE HALFWAY", 800, 310, { size: 90, color: red, at: "halfway done" }),
      PROP("crane", 1300, 520, 420, { enter: "rise", idle: "sway", at: "halfway done" }),
      H("spending often hadn't even peaked", 800, 420, { size: 44, at: "hadn't even peaked" }),
    ],
  },
  {
    at: "Right now, he says, the",
    items: [
      SCENE("scene_dollar_triple", { dim: 0.6 }),
      H("right now the market pays for spending", 800, 170, { size: 46 }),
      PROP("dollar_bill", 380, 450, 150, { enter: "slideL", idle: "bob", at: "a dollar" }),
      T("$1 CAPEX", 380, 620, { size: 70, at: "a dollar" }),
      PROP("dollar_bill", 1100, 380, 130, { enter: "pop", idle: "bob", at: "three dollars" }),
      PROP("dollar_bill", 1250, 460, 130, { enter: "pop", idle: "bob", at: "three dollars" }),
      PROP("dollar_bill", 1400, 380, 130, { enter: "pop", idle: "bob", at: "three dollars" }),
      T("= $3 VALUE", 1250, 620, { size: 80, color: red, at: "three dollars" }),
    ],
  },
  {
    at: "He pointed to Oracle, up",
    items: [
      SCENE("scene_tower_rocket", { dim: 0.6 }),
      PROP("rocket", 400, 520, 360, { enter: "rise", idle: "bob" }),
      T("ORACLE", 1100, 220, { size: 96 }),
      N(40, 1100, 360, { prefix: "+", suffix: "%", size: 150, color: red, at: "40%" }),
      H("after hundreds of billions in bookings", 1100, 490, { size: 42, at: "bookings" }),
      H("it would have to build out", 1100, 550, { size: 42, at: "build out" }),
    ],
  },
  {
    at: "Larry Ellison, he noted, was",
    items: [
      SCENE("scene_richest_throne", { dim: 0.6 }),
      PROP("throne", 1250, 540, 380, { enter: "rise", idle: "none" }),
      H("Larry Ellison, Oracle", 550, 280, { size: 50 }),
      T("BRIEFLY THE", 550, 400, { size: 80, at: "briefly" }),
      T("RICHEST", 550, 500, { size: 110, color: red, at: "richest" }),
      PROP("coin_stack", 1000, 680, 160, { enter: "drop", idle: "bob", at: "richest" }),
    ],
  },
  {
    at: "Where are we on that",
    items: [
      SCENE("bg_mounds", { dim: 0.5 }),
      BUR("warning"),
      H("where are we on the mound?", 1100, 200, { size: 46 }),
      T("\"AT LEVELS OF", 1100, 310, { size: 76, at: "prior peaks" }),
      T("PRIOR PEAKS\"", 1100, 410, { size: 90, color: red, at: "prior peaks" }),
      H("near the dot-com level when the Nasdaq peaked", 1100, 520, { size: 36, at: "Nasdaq" }),
    ],
  },
  {
    at: "His bet was that two",
    items: [
      SCENE("scene_hourglass_puts", { dim: 0.55 }),
      PROP("hourglass", 400, 500, 380, { enter: "pop", idle: "sway" }),
      H("his bet's timeline", 1100, 260, { size: 46 }),
      T("2 YEARS", 1100, 390, { size: 150, color: red, at: "two years" }),
      H("\"would be enough\"", 1100, 520, { size: 50, at: "enough" }),
      H("but the builders see something else", 1100, 640, { size: 42, color: blue, at: "people building" }),
    ],
  },
];

const S05: Beat[] = [
  { at: "Part five. The builders' answer.", items: titleArt("PART 5", "THE BUILDERS' ANSWER", "scene_compute_city") },
  {
    at: "Azalia Mirhoseini, co-founder of Ricursive",
    items: [
      SCENE("scene_compute_city", { dim: 0.55 }),
      AZA("excited"),
      H("demand for AI inference", 1100, 200, { size: 46, at: "inference" }),
      T("10-100x", 1100, 320, { size: 130, at: "hundred times" }),
      H("in five years we need", 1100, 440, { size: 44, at: "five years" }),
      T("10⁵× COMPUTE", 1100, 550, { size: 100, color: red, at: "power of five" }),
      PROP("server_rack", 1480, 640, 260, { enter: "rise", idle: "none", at: "more compute" }),
    ],
  },
  {
    at: "And costs are collapsing.",
    items: [
      SCENE("scene_cost_stairs", { dim: 0.6 }),
      AKS("excited"),
      T("COSTS COLLAPSING", 1100, 230, { size: 84, at: "collapsing" }),
      T("1/20th", 1100, 370, { size: 140, color: red, at: "one-twentieth" }),
      H("the cost of the top models", 1100, 490, { size: 44, at: "top models" }),
      PROP("arrow_down", 1450, 620, 150, { enter: "slideR", idle: "pulse", at: "more demand" }),
    ],
  },
  {
    at: "\"You can literally experience Jevons",
    items: [
      SCENE("scene_jevons_lamps", { dim: 0.6 }),
      PROP("coal_lump", 300, 620, 160, { enter: "drop", idle: "none" }),
      PROP("street_lamp", 1150, 560, 300, { enter: "rise", idle: "none", glow: "rgba(255,200,61,0.6)", at: "Jevons" }),
      PROP("street_lamp", 1350, 560, 300, { enter: "rise", idle: "none", glow: "rgba(255,200,61,0.6)", at: "paradox" }),
      T("JEVONS PARADOX", 800, 200, { size: 100, color: red, at: "Jevons" }),
      H("cheaper → people use more", 800, 310, { size: 50, at: "every day" }),
    ],
  },
  {
    at: "On Nvidia, one of the",
    items: [
      SCENE("scene_chip_ecosystem", { dim: 0.6 }),
      ANN("confident"),
      PROP("ai_chip", 400, 520, 320, { enter: "pop", idle: "spin" }),
      H("a chip designer at the table:", 750, 160, { size: 40 }),
      H("software moat: weaker", 750, 680, { size: 42, at: "moat has weakened" }),
      H("racks + scale: hard to beat", 750, 750, { size: 42, at: "racks" }),
    ],
  },
  {
    at: "Asked about buying the stock:",
    items: [
      SCENE("scene_compute_city", { dim: 0.7 }),
      QUOTE("I think Nvidia is going to do well.", "a chip designer at the table", { y: 430 }),
      PROP("arrow_up", 1250, 660, 150, { enter: "rise", idle: "pulse", at: "do well" }),
    ],
  },
  {
    at: "One guest admits the spread",
    items: [
      SCENE("scene_diffusion_drops", { dim: 0.6 }),
      PROP("water_glass_full", 300, 520, 340, { enter: "rise", idle: "none", at: "top 1%" }),
      H("the spread is uneven", 800, 180, { size: 48 }),
      T("TOP 1% SPEND 10×", 800, 320, { size: 90, color: red, at: "ten times" }),
      H("more on AI than the top 10%", 800, 430, { size: 44, at: "top 10%" }),
      PROP("water_glass_empty", 1300, 520, 340, { enter: "rise", idle: "none", at: "top 10%" }),
      H("new tech takes a decade or two", 800, 540, { size: 44, at: "decade or two" }),
    ],
  },
  {
    at: "And Kothari gave the gut",
    items: [
      SCENE("scene_heartbeat", { dim: 0.6 }),
      AKS("thoughtful"),
      H("unlike crypto…", 1050, 260, { size: 50, at: "crypto" }),
      T("\"I FEEL IT\"", 1050, 400, { size: 140, color: red, at: "I feel it" }),
      PROP("heart_pulse", 1400, 600, 220, { enter: "pop", idle: "pulse", at: "I feel it" }),
      H("he sees what the tools already do", 1050, 540, { size: 42, at: "tools already do" }),
    ],
  },
  {
    at: "So both sides agree the",
    items: [
      SCENE("scene_road_dawn", { dim: 0.6 }),
      PROP("balance_scale", 800, 640, 300, { enter: "pop", idle: "sway" }),
      T("THE TECH IS REAL", 800, 220, { size: 90, at: "technology is real" }),
      H("they disagree about", 800, 330, { size: 46, at: "disagree" }),
      T("PRICE + TIME", 800, 430, { size: 96, color: red, at: "about time" }),
    ],
  },
];

const S06: Beat[] = [
  { at: "Part six. Three signs to", items: titleArt("PART 6", "THREE SIGNS TO WATCH", "scene_dashboard") },
  {
    at: "First, watch whether the market",
    items: [
      SCENE("scene_dashboard", { dim: 0.6 }),
      PROP("gauge", 380, 480, 320, { enter: "pop", idle: "sway" }),
      H("SIGN 1", 1100, 180, { size: 50, color: blue }),
      T("DOES THE MARKET", 1100, 280, { size: 80, at: "rewards spending" }),
      T("STILL PAY FOR SPENDING?", 1100, 380, { size: 64, at: "rewards spending" }),
      H("today: $1 announced = $3 of value, per Burry", 1100, 480, { size: 38, at: "three dollars" }),
      H("more spending + stock falls", 1100, 570, { size: 44, at: "stock falls" }),
      T("= MOOD HAS TURNED", 1100, 660, { size: 70, color: red, at: "mood has turned" }),
    ],
  },
  {
    at: "Second, watch whether the spending",
    items: [
      SCENE("scene_peak_flag", { dim: 0.6 }),
      PROP("crane", 380, 500, 420, { enter: "rise", idle: "sway" }),
      H("SIGN 2", 1100, 180, { size: 50, color: blue }),
      T("SPENDING STILL", 1100, 280, { size: 84, at: "still climbing" }),
      T("CLIMBING AFTER", 1100, 380, { size: 84, at: "when stocks stop" }),
      T("STOCKS STOP?", 1100, 480, { size: 84, color: red, at: "when stocks stop" }),
      H("in Burry's history, prices peaked first", 1100, 590, { size: 40, at: "prices peaked first" }),
      PROP("arrow_up", 1480, 780, 120, { enter: "rise", idle: "pulse", at: "kept going" }),
      H("chip orders ≠ proof the top is far", 1100, 660, { size: 40, at: "not proof" }),
    ],
  },
  {
    at: "Third, run Krishnan's test.",
    items: [
      SCENE("scene_cola_test", { dim: 0.6 }),
      VIJ("confident"),
      H("SIGN 3", 1100, 180, { size: 50, color: blue }),
      T("THE PEPSI TEST", 1100, 280, { size: 90, at: "Krishnan's test" }),
      H("a normal company reporting real AI gains", 1080, 390, { size: 38, at: "normal company" }),
      PROP("cola_bottle", 1450, 600, 220, { enter: "rise", idle: "sway", at: "Pepsi or a Coke" }),
      H("real revenue growth or real cost cuts", 1080, 460, { size: 34, at: "real revenue" }),
      H("until then, the bill is paid by", 1080, 540, { size: 40, at: "Until that shows up" }),
      T("AI SELLING TO AI", 1080, 630, { size: 76, color: red, at: "each other" }),
    ],
  },
  {
    at: "This is their analysis, not",
    items: [
      SCENE("scene_three_signs", { dim: 0.6 }),
      PROP("signpost", 1350, 560, 360, { enter: "rise", idle: "sway" }),
      H("this is their analysis", 700, 260, { size: 56 }),
      T("NOT FINANCIAL ADVICE", 700, 380, { size: 84, color: red, at: "not financial advice" }),
      H("full episodes linked below", 700, 500, { size: 50, at: "linked below" }),
    ],
  },
  {
    at: "Which long podcast should we",
    items: [
      SCENE("scene_road_dawn"),
      PROP("chat_bubble", 800, 560, 260, { enter: "pop", idle: "bob" }),
      T("WHICH PODCAST NEXT?", 800, 230, { size: 90, color: red }),
      H("tell us in the comments", 800, 340, { size: 52, at: "comments" }),
      T("SUBSCRIBE", 800, 790, { size: 80, at: "Subscribe" }),
      O(800, 790, 240, 70, red, { at: "Subscribe" }),
    ],
  },
];

export const EP17_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S05, S06 };
