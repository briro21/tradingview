import { Beat } from "../../board/Board";
import { H, O, PROP, T } from "../../board/dsl";
import { BARS, EXPERT, Mood, QUOTE, SCENE, TIMELINE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 20: AI, bubble or boom? Ed Zitron (The Tech Report) vs Cathie Wood (Inside the Rope with David Clark).
// Two separate podcasts from the same week; they never debated each other. Sources: storybook/ep20/sources.md.
// Red = the bear (Zitron), blue = the bull (Wood). Every view is attributed on screen.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),
  T(name, 800, 360, { size: 90 }),
  SCENE(scene),
];
const ZI = (m: Mood, x = 400, at?: string) => EXPERT("Ed Zitron", m, x, 400, 1, { role: "AI bear · The Tech Report", at });
const CW = (m: Mood, x = 400, at?: string) => EXPERT("Cathie Wood", m, x, 400, 1, { role: "AI bull · ARK Invest", at });
const SZ = "Ed Zitron, The Tech Report";
const SW = "Cathie Wood, Inside the Rope";

const S00: Beat[] = [
  {
    at: "I think people realize they",
    items: [
      SCENE("scene_vs_arena", { dim: 0.6 }),
      T("AI: BUBBLE OR BOOM?", 1100, 140, { size: 64 }),
      ZI("furious"),
      QUOTE("I think people realize they are being conned.", SZ, { x: 930, y: 360 }),
      H("one of the loudest AI bears", 1100, 620, { size: 46, color: red, at: "loudest AI bears" }),
    ],
  },
  {
    at: "We are in such early",
    items: [
      SCENE("scene_seeds_bloom", { dim: 0.6 }),
      T("AI: BUBBLE OR BOOM?", 1100, 140, { size: 64 }),
      CW("knowing"),
      QUOTE("We are in such early innings when it comes to AI.", SW, { x: 930, y: 360 }),
      PROP("bull_figure", 1450, 620, 150, { enter: "pop", idle: "bob", at: "ARK Invest" }),
      H("one of its biggest bulls", 1100, 620, { size: 46, color: blue, at: "biggest bulls" }),
    ],
  },
  {
    at: "Both recorded the same week,",
    items: [
      SCENE("scene_chip_stocks_fall", { dim: 0.6 }),
      T("SAME WEEK", 1100, 220, { size: 100 }),
      H("right after Nvidia brought back Jensen Huang", 1100, 330, { size: 42, at: "brought back" }),
      T("AI STOCKS FELL", 1100, 450, { size: 90, color: red, at: "stocks fell" }),
    ],
  },
  {
    at: "So is AI a bubble",
    items: [
      SCENE("scene_two_studios", { dim: 0.65 }),
      T("BUBBLE", 450, 220, { size: 130, color: red, at: "bubble" }),
      PROP("bear_figure", 300, 620, 220, { enter: "rise", idle: "bob", at: "bubble" }),
      T("OR BOOM?", 1150, 220, { size: 130, color: blue, at: "boom" }),
      PROP("bull_figure", 1300, 620, 220, { enter: "rise", idle: "bob", at: "boom" }),
      H("Zitron on The Tech Report", 450, 380, { size: 40, at: "Zitron on" }),
      H("Wood on Inside the Rope", 1150, 380, { size: 40, at: "Inside the Rope" }),
    ],
  },
  {
    at: "4 rounds: the dot-com question,",
    items: [
      SCENE("scene_four_rounds", { dim: 0.7 }),
      T("4 ROUNDS", 800, 150, { size: 90 }),
      PROP("ring_bell", 1420, 160, 120, { enter: "pop", idle: "none", shakeAt: "Anthropic's IPO" }),
      T("1. DOT-COM AGAIN?", 800, 270, { size: 58, at: "dot-com question" }),
      T("2. NVIDIA", 800, 360, { size: 58, at: "Nvidia, who" }),
      T("3. WHO PAYS", 800, 450, { size: 58, at: "who pays" }),
      T("4. ANTHROPIC'S IPO", 800, 540, { size: 58, at: "Anthropic's IPO" }),
      H("+ the one thing they both agree on", 800, 660, { size: 46, color: blue, at: "both agree" }),
    ],
  },
];

const S01: Beat[] = [
  { at: "Round one. Is this dot-com", part: true, items: titleArt("ROUND 1", "IS THIS DOT-COM ALL OVER AGAIN?", "scene_dotcom_ruins") },
  {
    at: "Zitron's answer is yes, and",
    items: [
      SCENE("scene_chip_stocks_fall", { dim: 0.65 }),
      ZI("warning"),
      T("YES, AND WORSE", 1100, 200, { size: 80, color: red, at: "and worse" }),
      H("he says he called it in January 2026", 1100, 300, { size: 40, at: "January 2026" }),
      T("NVIDIA = LUCENT?", 1100, 420, { size: 80, at: "Lucent" }),
      H("Bloomberg's comparison; he says he made it in Nov 2025", 1100, 520, { size: 34, at: "November 2025" }),
    ],
  },
  {
    at: "Those were telecom suppliers that",
    items: [
      SCENE("scene_telecom_bad_debt", { dim: 0.7 }),
      T("SUPPLIERS LENT TO", 800, 190, { size: 70 }),
      T("THEIR OWN CUSTOMERS", 800, 290, { size: 70, at: "own customers" }),
      PROP("iou_note", 400, 600, 190, { enter: "drop", idle: "sway", at: "ran aground" }),
      T("LOANS → BAD DEBT", 1000, 470, { size: 76, color: red, at: "bad debt" }),
      H("and it wrecked the suppliers too", 1000, 570, { size: 42, at: "wrecked" }),
    ],
  },
  {
    at: "His other point: Microsoft, Google,",
    items: [
      SCENE("scene_locked_ledgers", { dim: 0.65 }),
      T("AI REVENUE?", 1050, 190, { size: 100 }),
      H("Microsoft · Google · Amazon · Meta", 1050, 290, { size: 38, at: "Microsoft, Google" }),
      T("NEVER TOLD SHAREHOLDERS", 1050, 380, { size: 60, color: red, at: "never directly" }),
      H("Microsoft, he says, mentioned a run rate", 1050, 480, { size: 38, at: "mentioned a run" }),
      T("JUST 3 TIMES IN 2 YEARS", 1050, 570, { size: 62, at: "3 times" }),
    ],
  },
  {
    at: "\"You can't go back,\" he",
    items: [
      SCENE("scene_dotcom_ruins", { dim: 0.75 }),
      ZI("smug"),
      QUOTE("You can't go back when you start thinking like me.", SZ, { x: 930, y: 400, at: "You can't" }),
    ],
  },
  {
    at: "Wood takes the same history",
    items: [
      SCENE("scene_seeds_bloom", { dim: 0.65 }),
      CW("explaining"),
      T("SAME HISTORY, FLIPPED", 1100, 200, { size: 62, color: blue, at: "flips it" }),
      H("the seeds of today's boom, she says, were planted", 1100, 300, { size: 36, at: "seeds" }),
      T("BEFORE THE 2000 BUBBLE", 1100, 400, { size: 62, at: "telecom bubble" }),
      PROP("seed_sprout", 1400, 620, 150, { enter: "rise", idle: "sway", at: "telecom bubble" }),
    ],
  },
  {
    at: "Back then the fiber went",
    items: [
      SCENE("scene_dark_fiber", { dim: 0.6 }),
      T("THE FIBER WENT DARK", 800, 180, { size: 84 }),
      T("FOR 20 YEARS", 800, 290, { size: 84, color: red, at: "for 20 years" }),
      PROP("fiber_spool", 800, 520, 200, { enter: "drop", idle: "none", at: "for 20 years" }),
    ],
  },
  {
    at: "The technology wasn't ready: the",
    items: [
      SCENE("scene_tech_milestones", { dim: 0.7 }),
      TIMELINE("The tech wasn't ready yet, Wood says", [
        { label: "cloud", text: "2006", at: "2006" },
        { label: "deep learning", text: "2012", at: "2012" },
        { label: "transformers", text: "2017", at: "2017", hi: true },
      ]),
    ],
  },
  {
    at: "Now, she argues, it is",
    items: [
      SCENE("scene_dna_cost_drop", { dim: 0.65 }),
      T("NOW IT'S READY", 1050, 180, { size: 70, color: blue, at: "it is ready" }),
      H("and costs have collapsed, she argues", 1050, 270, { size: 40, at: "collapsed" }),
      PROP("dna_helix", 300, 600, 240, { enter: "rise", idle: "spin", at: "human genome" }),
      T("GENOME: $2.7 BILLION", 1050, 390, { size: 66, at: "2.7 billion" }),
      H("in 2003", 1050, 470, { size: 40, at: "in 2003" }),
      T("TODAY: UNDER $100", 1050, 580, { size: 76, color: blue, at: "below $100" }),
    ],
  },
  {
    at: "Her read on the sell-off:",
    items: [
      SCENE("scene_scar_tissue_exit", { dim: 0.65 }),
      CW("laughing"),
      H("today's tech leaders were young in 2000", 1100, 200, { size: 40, at: "young in 2000" }),
      QUOTE("Been there, done that. Nope. We're out.", SW, { x: 930, y: 390, at: "Been there" }),
      PROP("crt_monitor", 1450, 690, 130, { enter: "drop", idle: "none", shakeAt: "vehemently", at: "We're out" }),
      H("ARK \"would argue vehemently against that\"", 1100, 620, { size: 40, color: blue, at: "vehemently" }),
    ],
  },
  {
    at: "If you want the AI",
    items: [
      SCENE("scene_subscribe_stage", { dim: 0.6 }),
      T("BOTH SIDES", 1100, 230, { size: 100 }),
      H("the AI money story, every week", 1100, 340, { size: 46, at: "every week" }),
      T("SUBSCRIBE", 1100, 470, { size: 100, color: red, at: "subscribe" }),
      O(1100, 470, 300, 80, red, { at: "subscribe" }),
      H("it's free", 1100, 590, { size: 46, at: "It's free" }),
    ],
  },
  {
    at: "Round 1 is history. Round",
    items: [
      SCENE("scene_stock_jump_ep20", { dim: 0.7 }),
      H("round 1: history", 1100, 230, { size: 50 }),
      T("ROUND 2", 1100, 350, { size: 120, color: blue, at: "Round 2" }),
      H("the most valuable company on Earth", 1100, 470, { size: 44, at: "most valuable" }),
    ],
  },
];

const S02: Beat[] = [
  { at: "Round two. What happens to", part: true, items: titleArt("ROUND 2", "WHAT HAPPENS TO NVIDIA?", "scene_gpu_shortage") },
  {
    at: "Wood starts with her own",
    items: [
      SCENE("scene_orbital_datacenter", { dim: 0.65 }),
      CW("explaining"),
      T("ARK'S NVIDIA TRADE", 1100, 200, { size: 66 }),
      H("pushed into its top 10", 1100, 300, { size: 44, at: "top 10" }),
      H("after SpaceX said it would use Nvidia for orbital data centers", 1100, 380, { size: 32, at: "SpaceX" }),
      PROP("orbital_module", 1350, 600, 180, { enter: "slideR", idle: "float", at: "orbital data" }),
    ],
  },
  {
    at: "Then the Jensen Huang crisis",
    items: [
      SCENE("scene_sell_button", { dim: 0.65 }),
      CW("laughing"),
      H("the Jensen Huang crisis hit; ARK began selling", 1100, 200, { size: 36, at: "began selling" }),
      QUOTE("We didn't finish the trade, thank God.", SW, { x: 930, y: 400, at: "We didn't finish" }),
    ],
  },
  {
    at: "The next Monday, the stock",
    items: [
      SCENE("scene_stock_jump_ep20", { dim: 0.6 }),
      T("THE NEXT MONDAY", 1050, 220, { size: 70 }),
      T("+30%", 1050, 370, { size: 170, color: blue, at: "about 30%" }),
      H("Nvidia stock, about", 1050, 500, { size: 42, at: "about 30%" }),
    ],
  },
  {
    at: "Her takeaway from the whole",
    items: [
      SCENE("scene_gpu_shortage", { dim: 0.65 }),
      CW("knowing"),
      T("GPUs: \"IN VERY", 1100, 230, { size: 76 }),
      T("SHORT SUPPLY\"", 1100, 330, { size: 76, color: blue, at: "short supply" }),
      H("\"Nvidia is going to do very, very well\"", 1100, 460, { size: 36, at: "very, very well" }),
    ],
  },
  {
    at: "Zitron says bringing Jensen back",
    items: [
      SCENE("scene_nervous_floor", { dim: 0.7 }),
      ZI("skeptical"),
      H("bringing Jensen back fixes nothing, he says", 1100, 200, { size: 38, at: "fixes nothing" }),
      QUOTE("It doesn't resolve CoreWeave's debt problems. It doesn't make OpenAI more solvent.", SZ, { x: 930, y: 420, at: "It doesn't resolve" }),
    ],
  },
  {
    at: "Then he points to a",
    items: [
      SCENE("scene_iou_mountain", { dim: 0.6 }),
      H("in Nvidia's latest earnings", 1050, 170, { size: 42, at: "latest earnings" }),
      T("$80B+", 1050, 300, { size: 160, color: red, at: "80 billion" }),
      H("accounts receivable: owed to Nvidia, not yet paid", 1050, 420, { size: 38, at: "accounts receivable" }),
      PROP("iou_note", 1350, 660, 170, { enter: "drop", idle: "sway", at: "haven't paid" }),
      H("he links it to year-long payment terms", 1050, 520, { size: 38, color: red, at: "year-long" }),
    ],
  },
  {
    at: "CoreWeave is where they collide.",
    items: [
      SCENE("scene_coreweave_bonds", { dim: 0.65 }),
      CW("thoughtful"),
      T("COREWEAVE", 1100, 170, { size: 84 }),
      H("the neocloud Nvidia has backed", 1100, 250, { size: 34, at: "neocloud" }),
      H("in the headlines over its bonds", 1100, 310, { size: 34, color: red, at: "headlines" }),
      H("Wood: on Nvidia's earnings call,", 1100, 380, { size: 34, color: blue, at: "earnings call" }),
      H("CFO Colette Kress signalled support", 1100, 440, { size: 34, color: blue, at: "Colette Kress" }),
      T("\"THE MARKET STILL", 1100, 530, { size: 58, at: "market still" }),
      T("DOESN'T BELIEVE THAT\"", 1100, 615, { size: 58, color: red, at: "believe that" }),
    ],
  },
  {
    at: "Zitron's Lucent comparison says the",
    items: [
      SCENE("scene_circular_props", { dim: 0.65 }),
      ZI("warning"),
      H("Zitron's Lucent comparison:", 1100, 200, { size: 42 }),
      T("A SUPPLIER PROPS UP", 1100, 300, { size: 64, at: "props up" }),
      T("ITS OWN CUSTOMERS", 1100, 390, { size: 64, at: "own customers" }),
      T("→ THE RISK COMES BACK", 1100, 510, { size: 64, color: red, at: "risk comes back" }),
    ],
  },
  {
    at: "So the bull sees a",
    items: [
      SCENE("scene_vs_arena", { dim: 0.75 }),
      T("BULL: A SHORTAGE", 800, 170, { size: 70, color: blue, at: "bull sees" }),
      PROP("bull_figure", 1400, 330, 180, { enter: "slideR", idle: "bob", at: "bull sees" }),
      H("demand bigger than supply", 800, 260, { size: 42, at: "demand bigger" }),
      T("BEAR: AN IOU", 800, 380, { size: 70, color: red, at: "bear sees" }),
      PROP("bear_figure", 200, 330, 180, { enter: "slideL", idle: "bob", at: "bear sees" }),
      H("sales on credit", 800, 470, { size: 42, at: "sales on credit" }),
      T("BOTH CAN BE TRUE", 800, 600, { size: 66, at: "Both can be" }),
    ],
  },
];

const S03: Beat[] = [
  { at: "Round three. Who pays for", part: true, items: titleArt("ROUND 3", "WHO PAYS FOR THE DATA CENTERS?", "scene_gear_mountain") },
  {
    at: "Zitron's exhibit is one tweet.",
    items: [
      SCENE("scene_megaphone_claim", { dim: 0.65 }),
      ZI("smug"),
      H("Zitron's exhibit: one Oracle post", 1100, 190, { size: 40, at: "Oracle posted" }),
      QUOTE("Oracle has secured all the funding we need to fulfill our contract with OpenAI.", "Oracle, as read by Ed Zitron", { x: 930, y: 400, at: "Oracle has secured" }),
      PROP("megaphone", 1480, 190, 110, { enter: "pop", idle: "pulse", at: "contract with OpenAI" }),
      H("reports saying otherwise are wrong, it added", 1100, 630, { size: 36, at: "are wrong" }),
    ],
  },
  {
    at: "His reading: \"This is, to",
    items: [
      SCENE("scene_half_empty_vault", { dim: 0.7 }),
      ZI("laughing"),
      QUOTE("This is, to be clear, this is what a company says when it doesn't have any money.", SZ, { x: 930, y: 400, at: "to be clear" }),
    ],
  },
  {
    at: "The contract, he notes, means",
    items: [
      SCENE("scene_gear_mountain", { dim: 0.65 }),
      T("$300-400B", 1050, 230, { size: 150, color: red, at: "300 to" }),
      H("of data center gear for the OpenAI deal, he notes", 1050, 360, { size: 38, at: "data center gear" }),
      T("\"WHAT DO YOU MEAN", 1050, 480, { size: 58, at: "What do you mean" }),
      T("YOU HAVE ALL THE MONEY?\"", 1050, 570, { size: 58, at: "all the money" }),
    ],
  },
  {
    at: "Oracle says it will turn",
    items: [
      SCENE("scene_half_empty_vault", { dim: 0.7 }),
      ZI("skeptical"),
      H("Oracle: free-cash-flow positive in", 1100, 200, { size: 40 }),
      T("2H FISCAL 2028", 1100, 300, { size: 84, at: "fiscal 2028" }),
      T("\"I DON'T THINK", 1100, 440, { size: 74, color: red, at: "I don't think" }),
      T("THAT'S TRUE\"", 1100, 530, { size: 74, color: red, at: "that's true" }),
    ],
  },
  {
    at: "He also cites a TD",
    items: [
      SCENE("scene_sublease_maze", { dim: 0.7 }),
      H("a TD Cowen channel check, reportedly:", 800, 170, { size: 40, at: "TD Cowen" }),
      T("NVIDIA RENTS CAPACITY", 800, 270, { size: 62, at: "renting" }),
      T("→ SUBLEASES IT TO ORACLE", 800, 370, { size: 62, at: "subleasing" }),
      H("plus vendor financing nobody can size", 800, 470, { size: 40, at: "vendor financing" }),
      H("if it's tens of billions, part of Nvidia's revenue", 800, 560, { size: 36, color: red, at: "tens of billions" }),
      H("depends on Oracle getting paid by OpenAI", 800, 630, { size: 36, color: red, at: "getting paid" }),
    ],
  },
  {
    at: "Here's the surprise. Wood worries",
    items: [
      SCENE("scene_bond_toll_gate", { dim: 0.65 }),
      CW("worried"),
      T("THE BULL WORRIES TOO", 1100, 190, { size: 62, color: blue, at: "worries about" }),
      QUOTE("The bond market now is deciding whether these data centers should be built.", SW, { x: 930, y: 410, at: "The bond market" }),
      PROP("bond_certificate", 1480, 190, 110, { enter: "drop", idle: "sway", at: "should be built" }),
      T("\"THAT'S A PROBLEM\"", 1100, 650, { size: 56, color: red, at: "a problem" }),
    ],
  },
  {
    at: "Tech, she explains, used to",
    items: [
      SCENE("scene_abandoned_fiber", { dim: 0.65 }),
      CW("thoughtful"),
      H("tech used to need little debt", 1100, 190, { size: 42, at: "little debt" }),
      H("low fixed costs · viral apps", 1100, 270, { size: 40, at: "low fixed" }),
      T("LAST TIME ON BONDS:", 1100, 380, { size: 56, at: "leaned on bonds" }),
      T("FIBER", 1100, 470, { size: 90, at: "was fiber" }),
      PROP("fiber_spool", 1450, 640, 150, { enter: "drop", idle: "none", at: "was fiber" }),
      T("\"A PAINFUL LESSON\"", 1100, 600, { size: 60, color: red, at: "painful lesson" }),
    ],
  },
  {
    at: "But she reads rising rates",
    items: [
      SCENE("scene_rates_two_readings", { dim: 0.7 }),
      T("RISING RATES", 800, 160, { size: 90 }),
      H("Wood: real yields rise because growth is speeding up", 800, 260, { size: 38, at: "growth is speeding" }),
      H("not because of inflation", 800, 330, { size: 38, at: "not because" }),
      T("BEAR: A WARNING", 500, 470, { size: 62, color: red, at: "bear hears" }),
      PROP("thermometer", 500, 640, 160, { enter: "rise", idle: "none", at: "bear hears" }),
      T("BULL: A BOOM", 1100, 470, { size: 62, color: blue, at: "bull hears" }),
      PROP("seed_sprout", 1100, 640, 150, { enter: "rise", idle: "sway", at: "bull hears" }),
    ],
  },
];

const S04: Beat[] = [
  { at: "Round four. Anthropic's IPO.", part: true, items: titleArt("ROUND 4", "ANTHROPIC'S IPO", "scene_ipo_bell") },
  {
    at: "Wood has a personal stake.",
    items: [
      SCENE("scene_seed_to_tower", { dim: 0.65 }),
      CW("excited"),
      H("ARK's venture fund bought in, early 2023", 1100, 190, { size: 38, at: "early 2023" }),
      T("~$4B", 1100, 300, { size: 110, at: "4 billion" }),
      T("→ ~$1.5T", 1100, 440, { size: 110, color: blue, at: "1.5 trillion" }),
      H("\"maybe a little less\"", 1100, 550, { size: 42, at: "little less" }),
      PROP("coin_jar", 1450, 660, 150, { enter: "pop", idle: "bob", at: "little less" }),
    ],
  },
  {
    at: "She even notes it broke",
    items: [
      SCENE("scene_below_deal_line", { dim: 0.65 }),
      CW("laughing"),
      T("IT BROKE ITS", 1100, 210, { size: 70, color: red, at: "broke its" }),
      T("DEAL PRICE", 1100, 300, { size: 70, color: red, at: "deal price" }),
      H("that day, she notes", 1100, 390, { size: 40 }),
      T("\"A BRILLIANT RUN\"", 1100, 520, { size: 80, color: blue, at: "brilliant run" }),
    ],
  },
  {
    at: "She's not starry-eyed about the",
    items: [
      SCENE("scene_safety_marketing_stage", { dim: 0.7 }),
      CW("knowing"),
      T("\"A BRILLIANT", 1100, 200, { size: 70 }),
      T("MARKETING COMPANY\"", 1100, 290, { size: 70, at: "marketing company" }),
      H("one of the largest AI companies wants", 1100, 400, { size: 38, at: "largest AI" }),
      T("\"REGULATORY CAPTURE\"", 1100, 490, { size: 66, color: red, at: "regulatory capture" }),
      H("ARK, she says, disagrees", 1100, 590, { size: 38, at: "disagrees" }),
    ],
  },
  {
    at: "Zitron says the IPO \"went",
    items: [
      SCENE("scene_lockup_cage", { dim: 0.65 }),
      ZI("smug"),
      T("\"WENT VERY BADLY\"", 1100, 190, { size: 72, color: red, at: "very badly" }),
      PROP("cage_open", 1450, 660, 150, { enter: "pop", idle: "none", at: "locked-up shares" }),
      H("lock-ups end: Dec · Jan (twice) · Feb", 1100, 300, { size: 40, at: "December" }),
      T("NEARLY DOUBLE", 1100, 410, { size: 80, at: "nearly doubles" }),
      H("the shares that can trade, he says", 1100, 500, { size: 40, at: "can trade" }),
    ],
  },
  {
    at: "And he says Anthropic's market",
    items: [
      SCENE("scene_valuation_scale", { dim: 0.75 }),
      BARS("Value, per Zitron ($ trillion)", [
        { label: "Anthropic, public", value: 1.2, text: "~$1.2T", at: "1.2 trillion" },
        { label: "OpenAI, private", value: 1.25, text: "$1.25T", at: "1.25 trillion", hi: true },
      ], { note: "yet Anthropic holds ~$200B in cash", noteAt: "200 billion" }),
    ],
  },
  {
    at: "He also asks a simple",
    items: [
      SCENE("scene_cash_pipes", { dim: 0.65 }),
      ZI("skeptical"),
      H("why does Anthropic need so much money?", 1100, 170, { size: 38, at: "so much money" }),
      H("its updated filing, as he reads it", 1100, 250, { size: 36, at: "updated filing" }),
      T("2027 MIN. SPEND: ~$30B", 1100, 340, { size: 58, at: "30 billion" }),
      T("COMPUTE SO FAR: ~$6-7B", 1100, 440, { size: 58, color: red, at: "6 to" }),
      H("\"the flow of cash doesn't seem right\"", 1100, 550, { size: 40, at: "flow of cash" }),
    ],
  },
  {
    at: "That's his real worry: if",
    items: [
      SCENE("scene_down_round_stairs", { dim: 0.65 }),
      H("if the stronger company trades that low", 1050, 190, { size: 40, at: "stronger company" }),
      T("OPENAI'S NEXT RAISE", 1050, 290, { size: 66, at: "next fundraise" }),
      T("A DOWN ROUND?", 1050, 410, { size: 100, color: red, at: "down round" }),
      H("a lower price than the last", 1050, 520, { size: 42, at: "lower price" }),
    ],
  },
  {
    at: "\"In 10 years,\" he predicts,",
    items: [
      SCENE("scene_museum_label", { dim: 0.7 }),
      ZI("laughing"),
      H("in 10 years, he predicts, people will say", 1100, 220, { size: 40, at: "predicts" }),
      T("\"THE NEXT ANTHROPIC\"", 1100, 330, { size: 70, at: "next Anthropic" }),
      H("\"I don't think it's going to be in positive terms\"", 1100, 450, { size: 34, color: red, at: "positive terms" }),
    ],
  },
  {
    at: "So after 4 rounds, where",
    items: [
      SCENE("scene_four_rounds", { dim: 0.75 }),
      T("AFTER 4 ROUNDS", 800, 300, { size: 90 }),
      T("WHERE DO THEY LAND?", 800, 420, { size: 80, color: blue, at: "where do they" }),
    ],
  },
];

const S05: Beat[] = [
  { at: "Where they agree.", part: true, items: titleArt("BEAR + BULL", "WHERE THEY AGREE", "scene_bridge_meet") },
  {
    at: "First, money now comes from",
    items: [
      SCENE("scene_dc_lender_window", { dim: 0.65 }),
      T("1. MONEY FROM LENDERS", 1050, 210, { size: 64, at: "from lenders" }),
      H("Zitron: CoreWeave's debt, debt deals being cut", 1050, 320, { size: 36, color: red, at: "CoreWeave's debt" }),
      H("Wood: the bond market decides what gets built", 1050, 400, { size: 36, color: blue, at: "bond market" }),
      PROP("vault_door", 1350, 640, 170, { enter: "pop", idle: "none", at: "bond market" }),
    ],
  },
  {
    at: "Second, Anthropic is not just",
    items: [
      SCENE("scene_safety_marketing_stage", { dim: 0.7 }),
      T("2. NOT JUST A SAFETY LAB", 1050, 210, { size: 60, at: "safety lab" }),
      H("Wood: \"a brilliant marketing company\"", 1050, 320, { size: 38, color: blue, at: "brilliant marketing" }),
      H("Zitron mocks CEO Dario Amodei", 1050, 400, { size: 36, color: red, at: "mocks" }),
      H("cure biology, he promises, while telling everyone to be scared", 1050, 470, { size: 32, color: red, at: "cure biology" }),
    ],
  },
  {
    at: "Third, the stock market is",
    items: [
      SCENE("scene_nervous_floor", { dim: 0.7 }),
      T("3. THE MARKET IS NERVOUS", 1050, 200, { size: 60, at: "is nervous" }),
      H("they disagree on what it means", 1050, 290, { size: 40, at: "disagree on" }),
      H("Wood: scar tissue from 2000, \"a great time to move in\"", 1050, 380, { size: 34, color: blue, at: "scar tissue" }),
      H("Zitron: people realising they are being conned", 1050, 460, { size: 34, color: red, at: "realising they" }),
    ],
  },
  {
    at: "Where they split is time.",
    items: [
      SCENE("scene_stadium_parking_lot", { dim: 0.6 }),
      CW("confident"),
      T("THEY SPLIT ON TIME", 1100, 200, { size: 66 }),
      QUOTE("in the parking lot before you sing your national anthem", SW, { x: 930, y: 430, at: "parking lot" }),
    ],
  },
  {
    at: "Zitron says the magic tricks",
    items: [
      SCENE("scene_empty_magic_hat", { dim: 0.65 }),
      ZI("warning"),
      H("Zitron:", 1100, 220, { size: 46 }),
      T("THE MAGIC TRICKS", 1100, 320, { size: 76, color: red, at: "magic tricks" }),
      T("ARE GONE", 1100, 420, { size: 76, color: red, at: "are gone" }),
      PROP("magic_hat", 1350, 640, 160, { enter: "drop", idle: "none", at: "are gone" }),
    ],
  },
  {
    at: "Here's the scorecard.",
    items: [
      SCENE("scene_scoreboard", { dim: 0.8 }),
      T("THE SCORECARD", 800, 130, { size: 76 }),
      H("BEAR (Zitron)", 500, 220, { size: 40, color: red }),
      H("BULL (Wood)", 1100, 220, { size: 40, color: blue }),
      T("DOT-COM", 800, 300, { size: 46, at: "Dot-com:" }),
      H("history repeats", 500, 360, { size: 36, color: red, at: "history repeats" }),
      H("the seeds bloomed", 1100, 360, { size: 36, color: blue, at: "seeds finally" }),
      T("NVIDIA", 800, 430, { size: 46, at: "Nvidia: shortage" }),
      H("IOUs", 500, 490, { size: 36, color: red, at: "or IOUs" }),
      H("a shortage", 1100, 490, { size: 36, color: blue, at: "or IOUs" }),
      T("THE MONEY", 800, 560, { size: 46, at: "The money:" }),
      H("both worry about debt", 800, 620, { size: 36, at: "worry about debt" }),
      T("ANTHROPIC", 800, 690, { size: 46, at: "Anthropic: a brilliant" }),
      H("a warning sign", 500, 750, { size: 36, color: red, at: "warning sign" }),
      H("a brilliant run", 1100, 750, { size: 36, color: blue, at: "warning sign" }),
    ],
  },
];

const S06: Beat[] = [
  { at: "So what should you watch?", part: true, items: titleArt("FINAL BELL", "WHAT TO WATCH", "scene_watch_gauges") },
  {
    at: "Zitron says a Wall Street",
    items: [
      SCENE("scene_watch_gauges", { dim: 0.75 }),
      ZI("warning"),
      H("a Wall Street contact told him:", 1100, 190, { size: 40, at: "Wall Street contact" }),
      T("ANTHROPIC Q4 REVENUE", 1100, 290, { size: 60, at: "fourth-quarter" }),
      T("UNDER $21B?", 1100, 400, { size: 96, color: red, at: "21 billion" }),
      T("\"EVERYONE'S GOING TO FLIP\"", 1100, 520, { size: 48, at: "going to flip" }),
    ],
  },
  {
    at: "Watch Oracle's financing, and watch",
    items: [
      SCENE("scene_bond_toll_gate", { dim: 0.7 }),
      PROP("stopwatch", 350, 560, 200, { enter: "pop", idle: "pulse" }),
      T("ALSO WATCH", 1050, 220, { size: 76 }),
      T("ORACLE'S FINANCING", 1050, 340, { size: 66, at: "Oracle's financing" }),
      T("WHAT LENDERS CHARGE", 1050, 450, { size: 66, color: red, at: "lenders charge" }),
      H("the data center builders", 1050, 540, { size: 40, at: "data center builders" }),
    ],
  },
  {
    at: "And Wood's advice is about",
    items: [
      SCENE("scene_satellite_portfolio", { dim: 0.65 }),
      CW("explaining"),
      H("Wood: behaviour, not hype", 1100, 180, { size: 42, at: "not hype" }),
      T("ARK = A SATELLITE", 1100, 280, { size: 66, at: "satellite" }),
      T("~5%", 1100, 410, { size: 120, color: blue, at: "about 5%" }),
      PROP("pie_satellite", 1450, 420, 150, { enter: "pop", idle: "float", at: "about 5%" }),
      H("maybe 10 if you're aggressive", 1100, 520, { size: 40, at: "maybe 10" }),
    ],
  },
  {
    at: "Take profits in rallies so",
    items: [
      SCENE("scene_profit_jar", { dim: 0.65 }),
      T("TAKE PROFITS IN RALLIES", 1050, 220, { size: 62 }),
      H("so you have the nerve to buy in sell-offs", 1050, 320, { size: 40, at: "nerve to buy" }),
      T("HER VIEW, NOT FINANCIAL ADVICE", 1050, 460, { size: 50, color: red, at: "Her view" }),
    ],
  },
  {
    at: "So, bubble or boom? Tell",
    items: [
      SCENE("scene_vote_boxes", { dim: 0.7 }),
      T("BUBBLE OR BOOM?", 800, 170, { size: 100 }),
      PROP("trophy", 800, 420, 140, { enter: "pop", idle: "bob", at: "who won" }),
      H("who won each round? tell us in the comments", 800, 280, { size: 44, at: "comments" }),
      T("SUBSCRIBE", 800, 560, { size: 90, color: red, at: "subscribe" }),
      O(800, 560, 280, 75, red, { at: "subscribe" }),
    ],
  },
];

export const EP20_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S05, S06 };
