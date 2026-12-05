import { Beat } from "../../board/Board";
import { H, I, N, O, PROP, T } from "../../board/dsl";
import { BARS, EXPERT, FLOW, LINE, QUOTE, SCENE, SHEET, TIMELINE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 16: Ed Zitron on where AI's real costs hide, with Gil Luria and Anthony Scilipoti.
// Sources: storybook/ep16/sources.md. Opinions are attributed; Burry's figures are labelled estimates.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),   // the chapter chip reads items[0]/[1]: keep the art last
  T(name, 800, 360, { size: 100 }),
  SCENE(scene),
];
const ED = (mood: "neutral" | "smug" | "worried") => EXPERT("Ed Zitron", mood, 400, 400, 1, { role: "Better Offline" });
const GIL = (mood: "neutral" | "confident") => EXPERT("Gil Luria", mood, 400, 400, 1, { role: "D.A. Davidson" });
const ANT = (mood: "neutral" | "confident") => EXPERT("Anthony Scilipoti", mood, 400, 400, 1, { role: "Forensic accountant" });

const S00: Beat[] = [
  {
    at: "Anthropic's IPO filing showed an",
    items: [
      SCENE("bg_night_sea"),
      PROP("ice_base", 1150, 600, 430, { enter: "rise", idle: "bob", glow: "rgba(255,80,40,0.9)", shakeAt: "loss" }),
      PROP("ice_tip", 1150, 318, 150, { enter: "pop", idle: "bob" }),
      T("$80.7B LOSS?", 480, 300, { size: 120, color: red }),
      H("Anthropic, six months, per its IPO filing", 480, 430, { size: 44, at: "six months" }),
    ],
  },
  {
    at: "But according to reporting on",
    items: [
      SCENE("scene_fine_print", { dim: 0.75 }),
      PROP("vault", 400, 470, 540, { enter: "drop", idle: "none", shakeAt: "never left the bank", glow: "rgba(255,200,61,0.55)" }),
      PROP("receipt", 1300, 620, 320, { enter: "slideR", idle: "sway", at: "the filing", shakeAt: "accounting charge" }),
      N(72, 1120, 200, { prefix: "~$", suffix: "B", size: 150, color: red, at: "$72 billion" }),
      H("never left the bank", 1120, 320, { size: 56, at: "never left the bank" }),
      T("AN ACCOUNTING CHARGE", 1120, 430, { size: 72, at: "accounting charge" }),
      
      H("Ed Zitron: where AI's real costs hide", 1120, 520, { size: 42, color: red, at: "accounting charge" }),
    ],
  },
  {
    at: "So which numbers in the",
    items: [SCENE("scene_fine_print"), T("WHICH NUMBERS", 800, 260, { size: 110, at: "which numbers" }), T("ARE REAL?", 800, 390, { size: 120, color: red, at: "are real" })],
  },
  {
    at: "Ed Zitron, one of the",
    items: [SCENE("bg_server_hall", { dim: 0.55 }), ED("smug"), T("THE FINE PRINT", 1100, 260, { size: 96, at: "fine print" }), T("$2.75 TO MAKE $1", 1100, 400, { size: 96, color: red, at: "$2.75" }), H("Anthropic in 2025, by his math", 1100, 520, { size: 44, at: "in 2025" })],
  },
  {
    at: "A forensic accountant and a",
    items: [SCENE("scene_fine_print", { dim: 0.6 }), T("+ A FORENSIC ACCOUNTANT", 800, 300, { size: 76, at: "forensic accountant" }), T("+ A WALL STREET ANALYST", 800, 420, { size: 76, at: "Wall Street analyst" }), H("the numbers you're not supposed to look at", 800, 560, { size: 50, at: "not supposed to look" })],
  },
];

const S01: Beat[] = [
  {
    at: "one. The run rate.",
    items: [SCENE("bg_meter_x12", { dim: 0.55 }), ED("neutral"), H("PART 1 · THE RUN RATE", 1100, 170, { size: 46, color: blue }), H("when revenue \"just jumped\"", 1100, 240, { size: 40, at: "just jumped" }), T("ANNUALIZED", 1100, 350, { size: 96, at: "annualized" }), T("RUN RATE", 1100, 460, { size: 96, color: red, at: "run rate" }), H("on Monetary Matters", 1100, 580, { size: 46, at: "Monetary Matters" })],
  },
  {
    at: "You take one period of",
    items: [SCENE("bg_meter_x12", { dim: 0.62 }), FLOW("RUN RATE", [
      { label: "One month, or one day, of sales", at: "one period" },
      { label: "Multiplied to a full year", at: "full year" },
      { label: "\"Not useless, but dangerous\"", hi: true, at: "dangerous" },
      { label: "Never defined", at: "never define" },
    ])],
  },
  {
    at: "And a lot of AI",
    items: [SCENE("bg_server_hall", { dim: 0.6 }), T("USAGE, NOT CONTRACTS", 800, 220, { size: 84, at: "usage" }), H("people calling the model through an API", 800, 310, { size: 46, at: "through an API" }), H("it can rise and fall month to month", 800, 380, { size: 46, at: "rise and fall" }), H("annualizing it, he argues,", 800, 450, { size: 44, at: "he argues" }), T("VOLATILE ≠ RECURRING", 800, 550, { size: 90, color: red, at: "look like a contract" })],
  },
  {
    at: "His example is Anthropic.",
    items: [SCENE("bg_contracts_stack", { dim: 0.62 }), BARS("Anthropic, Q2 2026 (per Zitron)", [
      { label: "annualized run rate", value: 48, text: "~$48B", at: "$48 billion" },
      { label: "actual Q2 revenue", value: 11.5, text: "~$11.5B", hi: true, at: "$11.5 billion" },
    ], { note: "\"directly deceptive\", he says", noteAt: "directly deceptive" })],
  },
  {
    at: "He also cites a report,",
    items: [SCENE("scene_one_day_x365"), H("a report passed on by investors:", 800, 150, { size: 44, at: "passed on by investors" }), H("July run rate: \"$65 billion\"", 800, 220, { size: 52, at: "$65 billion" }), T("ONE DAY", 800, 330, { size: 110, at: "single day" }), H("July 31st", 800, 420, { size: 44, at: "July 31st" }), T("× 365", 800, 520, { size: 150, color: red, at: "365" }), H("to be fair: real revenue is growing fast", 800, 650, { size: 46, at: "growing fast" })],
  },
  {
    at: "Anthropic's quarterly revenue more",
    items: [SCENE("bg_meter_x12", { dim: 0.62 }), LINE("Anthropic revenue, per quarter", [
      { label: "Q1 2026", value: 4.8, text: "$4.8B", at: "$4.8 billion" },
      { label: "Q2 2026", value: 11.5, text: "$11.5B", hi: true, at: "second" },
    ], { note: "he says he just wants transparency", noteAt: "transparency" })],
  },
  {
    at: "If you want stories like",
    items: [SCENE("bg_subscribe_bell", { dim: 0.25 }), H("stories like this, explained", 1270, 400, { size: 46 }), T("SUBSCRIBE", 1270, 520, { size: 110, color: red, at: "subscribe now" })],
  },
  {
    at: "But revenue is only half",
    items: [SCENE("scene_promise_chain"), T("THE BIGGER NUMBER:", 800, 260, { size: 96 }), T("THE PROMISES", 800, 390, { size: 120, color: red, at: "promised to spend" })],
  },
];

const S02: Beat[] = [
  { at: "Part two. The promises.", items: titleArt("PART 2", "THE PROMISES", "scene_promise_chain") },
  {
    at: "According to Zitron's reading of",
    items: [SCENE("bg_contracts_stack", { dim: 0.62 }), SHEET("anthropic_commitments.xlsx", [
      { label: "Compute commitments", text: "~$518B", at: "$518 billion" },
      { label: "Non-cancellable", text: "~$413B", color: "red", at: "$413 billion" },
      { label: "Microsoft, Google, Amazon", text: "~$252B", color: "amber", at: "$252 billion" },
      { label: "Broadcom chip leases", text: "~$161B", color: "amber", at: "$161 billion" },
    ], { formula: "=per Zitron's reading of the S-1" })],
  },
  {
    at: "One of the Broadcom deals,",
    items: [SCENE("scene_debt_bridge", { dim: 0.6 }), N(35, 1100, 280, { prefix: "$", suffix: "B LOANS", size: 110, at: "$35 billion" }), H("from private credit giants", 1100, 380, { size: 44, at: "private credit" }), H("like Apollo and Blackstone", 1100, 440, { size: 44, at: "Apollo" }), H("Anthropic on the hook for ~$5B", 1100, 520, { size: 46, color: red, at: "$5 billion" }), H("the rest lands on Broadcom, he says", 1100, 600, { size: 44, at: "lands on Broadcom" })],
  },
  {
    at: "Compare that with revenue of",
    items: [SCENE("scene_promise_chain", { dim: 0.6 }), T("~$11.5B", 800, 300, { size: 170, at: "$11.5 billion" }), H("revenue in its latest quarter", 800, 450, { size: 52, at: "latest quarter" })],
  },
  {
    at: "Even in a world where",
    items: [SCENE("scene_cash_vault", { dim: 0.55 }), T("EVEN IF IT TURNS A PROFIT,", 800, 200, { size: 72, at: "becomes profitable" }), N(100, 800, 330, { prefix: "$", suffix: "B+ A YEAR?", size: 120, color: red, at: "hundred billion" }), H("not from revenue, he argues", 800, 470, { size: 52, at: "Not from revenue" }), T("BUT FROM DEBT", 800, 580, { size: 100, color: red, at: "from debt" })],
  },
  {
    at: "And here is the part",
    items: [SCENE("scene_domino_suppliers"), H("the part he says is", 800, 240, { size: 40, at: "part he says" }), H("\"not discussed with enough alarm\"", 800, 300, { size: 46, at: "enough alarm" }), H("not just Anthropic's problem", 800, 370, { size: 46, at: "Anthropic's problem" }), H("their payments = Google, Amazon, Microsoft's future revenue", 800, 440, { size: 40, at: "expect Google" }), H("that's what he calls counterparty risk", 800, 520, { size: 44, at: "what he calls" }), T("COUNTERPARTY RISK", 800, 130, { size: 96, color: red, at: "counterparty risk" }), H("if the customer can't pay, the supplier's revenue shrinks", 800, 600, { size: 42, at: "can't pay" })],
  },
  {
    at: "Zitron also points to something",
    items: [SCENE("bg_server_hall", { dim: 0.55 }), ED("worried"), H("Anthropic's own CEO", 1100, 190, { size: 42, at: "chief executive" }), H("Dario Amodei, to Dwarkesh Patel", 1100, 260, { size: 46, at: "Dwarkesh Patel" }), T("MISJUDGE COMPUTE", 1100, 380, { size: 84, at: "misjudged" }), T("= BANKRUPT", 1100, 490, { size: 100, color: red, at: "bankrupt" }), H("Zitron's paraphrase", 1100, 600, { size: 42, at: "paraphrasing" })],
  },
  {
    at: "So if the startups are",
    items: [SCENE("bg_trading_wall", { dim: 0.5 }), T("WHY DO THE GIANTS", 800, 280, { size: 96 }), T("STILL LOOK PROFITABLE?", 800, 410, { size: 96, color: red, at: "so profitable" })],
  },
];

const S03: Beat[] = [
  { at: "Part three. The depreciation question.", items: titleArt("PART 3", "THE DEPRECIATION QUESTION", "scene_gpu_aging") },
  {
    at: "The answer starts with a",
    items: [SCENE("bg_server_hall", { dim: 0.62 }), FLOW("$ BILLIONS ON CHIPS", [
      { label: "Billions spent on chips", at: "spends billions" },
      { label: "Not expensed all at once", at: "all at once" },
      { label: "Spread over the years it earns", at: "spread out" },
      { label: "= Depreciation", hi: true, at: "depreciation" },
    ])],
  },
  {
    at: "Analyst Gil Luria of D.A.",
    items: [SCENE("bg_server_hall", { dim: 0.5 }), GIL("neutral"), H("D.A. Davidson, on Big Technology (Nov 2025)", 1100, 150, { size: 38, at: "Big Technology" }), H("a few years ago, accountants agreed", 1100, 215, { size: 40, at: "A few years ago" }), H("with Microsoft and Amazon:", 1100, 265, { size: 40, at: "Microsoft and Amazon" }), T("CHIPS EARN FOR", 1100, 360, { size: 68, at: "five or six years" }), T("5-6 YEARS", 1100, 460, { size: 100, color: red, at: "five or six years" }), H("the cost is spread over those years", 1100, 570, { size: 40, at: "cost is spread" }), H("each year looks more profitable", 1100, 630, { size: 40, at: "more profitable" })],
  },
  {
    at: "But Nvidia now releases a",
    items: [SCENE("scene_gpu_aging"), TIMELINE("A chip's earning life", [
      { label: "New chip every year", text: "YEARLY", at: "every year" },
      { label: "Accountants now: ~3 years", text: "3 YRS", at: "three years" },
      { label: "Working ≠ earning", text: "≠", at: "earning chip" },
      { label: "Old chip still runs", text: "RUNS", at: "still runs" },
      { label: "Earns 1% of before", text: "1%", at: "1% of what" },
      { label: "\"Worthless\"", text: "$0?", hi: true, at: "worthless" },
    ])],
  },
  {
    at: "He puts numbers on the",
    items: [SCENE("scene_price_drop_tag"), N(4, 1100, 260, { prefix: "$", suffix: " / HOUR", size: 110, at: "$4" }), H("a GPU rented out today", 1100, 380, { size: 46, at: "today" }), T("$0.40 / HOUR?", 1100, 490, { size: 110, color: red, at: "40 cents" }), H("in three years, in his scenario", 1100, 600, { size: 44, at: "operating costs" })],
  },
  {
    at: "On the same show, Kantrowitz",
    items: [SCENE("scene_big_short_burry", { dim: 0.62 }), SHEET("burry_estimates.xlsx", [
      { label: "Michael Burry, of The Big Short", text: "investor", at: "Michael Burry" },
      { label: "Big cloud companies", text: "understate", at: "understate" },
      { label: "Depreciation understated 2026-28", text: "$176B", color: "red", at: "$176 billion" },
      { label: "Oracle earnings overstated by 2028", text: "~27%", color: "amber", at: "by 2028" },
      { label: "Meta earnings overstated by 2028", text: "~21%", color: "amber", at: "21%" },
      { label: "Status", text: "estimates, not audited", at: "not audited" },
    ], { formula: "=MICHAEL_BURRY()" })],
  },
  {
    at: "Luria said Burry is \"spot",
    items: [SCENE("scene_big_short_burry", { dim: 0.6 }), T("\"SPOT ON\"", 800, 280, { size: 150, color: red, at: "spot on" }), H("Gil Luria on Burry", 800, 420, { size: 52 }), H("so who gets hurt?", 800, 520, { size: 56, at: "who gets hurt" })],
  },
];

const S04: Beat[] = [
  { at: "Part four. Who gets hurt.", items: titleArt("PART 4", "WHO GETS HURT", "scene_debt_bridge") },
  {
    at: "Luria draws a clear line.",
    items: [SCENE("scene_debt_bridge", { dim: 0.6 }), SHEET("shorter_chip_life.xlsx", [
      { label: "Microsoft, Amazon, Google", text: "can handle it", color: "lime", at: "can handle" },
      { label: "Data centers built with borrowed money", text: "debt", color: "amber", at: "borrowed money" },
      { label: "Oracle, CoreWeave", text: "at risk", color: "red", at: "CoreWeave" },
      { label: "If chips earn only 3 years", text: "profits fall", color: "red", at: "fall dramatically" },
      { label: "Raising money again", text: "maybe not", color: "amber", at: "raise money again" },
    ], { formula: "=per Gil Luria" })],
  },
  {
    at: "His finance lesson is simple.",
    items: [SCENE("scene_debt_bridge"), GIL("confident"), T("DEBT: PREDICTABLE CASH", 1100, 300, { size: 64, at: "predictable cash" }), H("like a mortgage", 1100, 390, { size: 46, at: "mortgage" }), T("EQUITY: SPECULATION", 1100, 490, { size: 64, color: red, at: "equity" }), H("and the promises behind the borrowing", 1100, 590, { size: 42, at: "promises behind" })],
  },
  {
    at: "In late 2025, OpenAI",
    items: [SCENE("scene_promise_chain", { dim: 0.6 }), BARS("OpenAI commitments, late 2025 (per Luria)", [
      { label: "Oracle", value: 300, text: "$300B", at: "$300 billion" },
      { label: "Microsoft", value: 200, text: "$200B", at: "$200 billion" },
      { label: "Amazon", value: 38, text: "$38B", at: "$38 billion" },
      { label: "CoreWeave", value: 25, text: "$25B", at: "$25 billion" },
      { label: "expected 2025 revenue", value: 15, text: "~$15B", hi: true, at: "$15 billion" },
    ], { note: "total: ~$1.4 trillion", noteAt: "$1.4 trillion" })],
  },
  {
    at: "Forensic accountant Anthony Scilipoti, on",
    items: [SCENE("scene_telecom_2000", { dim: 0.55 }), ANT("neutral"), H("on The Knowledge Project", 1100, 240, { size: 46, at: "Knowledge Project" }), T("\"I'VE SEEN THIS BEFORE\"", 1100, 360, { size: 72, at: "seen this pattern" }), H("2000: a sell report on Nortel", 1100, 480, { size: 48, at: "Nortel" }), H("people thought they were crazy", 1100, 560, { size: 44, at: "crazy" })],
  },
  {
    at: "Back then, telecom suppliers like",
    items: [SCENE("scene_telecom_2000"), TIMELINE("Vendor financing, 2000", [
      { label: "Nortel, Lucent lend to customers", text: "LEND", at: "lent money" },
      { label: "Customers buy their equipment", text: "BUY", at: "buy their equipment" },
      { label: "The money stops", text: "STOP", at: "money stopped" },
      { label: "Customers fail, then suppliers", text: "FAIL", hi: true, at: "so did the suppliers" },
    ])],
  },
  {
    at: "Today, he notes, Nvidia invests",
    items: [SCENE("scene_circular_money", { dim: 0.55 }), FLOW("\"IT'S ALL CIRCULAR\"", [
      { label: "Nvidia invests in OpenAI, sells it chips", at: "sells it chips" },
      { label: "Microsoft invests, sells it cloud", at: "cloud services" },
      { label: "Nvidia invests in CoreWeave, which buys its chips", at: "buys its chips" },
    ], { dir: "loop" })],
  },
  {
    at: "And he adds a warning",
    items: [SCENE("scene_circular_money", { dim: 0.6 }), ANT("confident"), T("TOO SMALL", 1100, 300, { size: 96, at: "too small" }), T("TO DISCLOSE", 1100, 410, { size: 96, color: red, at: "disclosed" }), H("the risk: when hundreds add up", 1100, 540, { size: 46, at: "hundreds" })],
  },
];

const S05: Beat[] = [
  { at: "Part five. The other side.", items: titleArt("PART 5", "THE OTHER SIDE", "scene_warranty_shield") },
  {
    at: "There are serious counterarguments. On",
    items: [SCENE("scene_warranty_shield"), T("THE COUNTERARGUMENT", 1100, 150, { size: 64, at: "serious counterarguments" }), H("read on the same Big Technology episode", 1100, 220, { size: 40, at: "same Big Technology" }), H("Jordan Nanos, SemiAnalysis", 1100, 285, { size: 48, at: "Jordan Nanos" }), T("NO PRECEDENT", 1100, 380, { size: 96, at: "no precedent" }), H("for chips wearing out in 2-3 years", 1100, 470, { size: 44, at: "wearing out" }), H("hardware contracts: 3-5 years", 1100, 540, { size: 44, at: "Hardware contracts" }), H("extended warranties: 6-7 years", 1100, 610, { size: 44, color: red, at: "six to seven" })],
  },
  {
    at: "Scilipoti himself is careful.",
    items: [SCENE("scene_telecom_2000", { dim: 0.55 }), ANT("neutral"), H("Scilipoti himself is careful:", 1100, 220, { size: 46, at: "careful" }), T("\"NO ONE'S DOING", 1100, 330, { size: 80, at: "doing anything bad" }), T("ANYTHING BAD.\"", 1100, 430, { size: 80, at: "anything bad" }), T("\"NO ONE'S CHEATING.\"", 1100, 560, { size: 80, color: red, at: "cheating" })],
  },
  {
    at: "His point is that these",
    items: [SCENE("scene_fine_print", { dim: 0.6 }), H("the same symptoms he saw 25 years ago", 800, 200, { size: 50, at: "25 years ago" }), T("NOTHING MEANS ANYTHING", 800, 320, { size: 90, at: "nothing means anything" }), T("UNTIL IT MEANS SOMETHING", 800, 440, { size: 90, color: red, at: "until it means" })],
  },
  {
    at: "And the headline losses can",
    items: [SCENE("scene_iceberg_loss", { dim: 0.6 }), BARS("Anthropic, first half 2026 (reported)", [
      { label: "headline net loss", value: 80.7, text: "$80.7B", at: "$80.7 billion" },
      { label: "operating loss", value: 0.7, text: "~$693M", hi: true, at: "operating loss" },
      { label: "revenue", value: 16.3, text: "~$16.3B", at: "$16.3 billion" },
    ], { note: "the rest: mostly non-cash", noteAt: "non-cash" })],
  },
  {
    at: "And the demand is real.",
    items: [SCENE("bg_server_hall", { dim: 0.55 }), T("DEMAND IS REAL", 800, 260, { size: 110, at: "demand is real" }), H("revenue more than doubled in a quarter", 800, 380, { size: 50, at: "doubled" }), H("even Luria, the skeptic:", 800, 470, { size: 50, at: "Even Luria" }), H("the giants can absorb it", 800, 550, { size: 50, at: "absorb" })],
  },
  {
    at: "The disagreement is not about",
    items: [SCENE("scene_two_paths", { dim: 0.55 }), T("NOT: IS AI USEFUL?", 800, 260, { size: 90, at: "whether AI is useful" }), T("BUT: HOW LONG IT PAYS", 800, 380, { size: 90, color: red, at: "pay for itself" }), H("and who holds the debt if it doesn't", 800, 500, { size: 50, at: "holding the debt" })],
  },
];

const S06: Beat[] = [
  { at: "Part six. What it means", items: titleArt("PART 6", "WHAT IT MEANS FOR YOU", "scene_two_paths") },
  {
    at: "If you own an index",
    items: [SCENE("scene_index_fund", { dim: 0.55 }), T("YOUR INDEX FUND", 1100, 300, { size: 96, at: "index fund" }), T("OWNS THE AI SPEND", 1100, 420, { size: 90, color: red, at: "AI spending" }), H("no need to pick a side", 1100, 540, { size: 48, at: "pick a side" })],
  },
  {
    at: "Watch three things in the",
    items: [
      SCENE("scene_fine_print", { dim: 0.6 }),
      T("WATCH NEXT", 800, 170, { size: 90, color: red }),
      H("1. free cash flow after capital spending", 800, 300, { size: 52, at: "free cash flow" }),
      H("2. how fast depreciation rises", 800, 390, { size: 52, at: "depreciation is rising" }),
      H("3. any cut to servers' useful life", 800, 480, { size: 52, at: "useful life" }),
      H("what it costs to run today, not what accounting assumes", 800, 560, { size: 40, at: "costs to run today" }),
      H("this is their analysis", 800, 620, { size: 40, at: "This is their analysis" }),
      T("NOT FINANCIAL ADVICE", 800, 700, { size: 70, color: red, at: "not financial advice" }),
    ],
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

export const EP16_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S05, S06 };
