import { Beat } from "../../board/Board";
import { H, O, PROP, T } from "../../board/dsl";
import { BARS, EXPERT, Mood, QUOTE, SCENE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 19: Steve Eisman on the 2 companies holding up the AI trade (The Diary Of A CEO, with Steven Bartlett).
// Sources: storybook/ep19/sources.md. Every view is Eisman's (or Bartlett's), attributed on screen.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),
  T(name, 800, 360, { size: 90 }),
  SCENE(scene),
];
const SE = (m: Mood, x = 400, at?: string) => EXPERT("Steve Eisman", m, x, 400, 1, { role: "The Big Short investor", at });
const SB = (m: Mood, x = 400, at?: string) => EXPERT("Steven Bartlett", m, x, 400, 1, { role: "The Diary Of A CEO", at });
const SRC = "Steve Eisman, The Diary Of A CEO";

const S00: Beat[] = [
  {
    at: "If Anthropic and OpenAI went",
    items: [
      SCENE("scene_bankrupt_doors", { dim: 0.6 }),
      T("IF THEY WENT BANKRUPT...", 1100, 230, { size: 70 }),
      T("RECESSION", 1100, 360, { size: 140, color: red, at: "recession" }),
      T("THE NEXT DAY", 1100, 490, { size: 90, at: "next day" }),
      PROP("chain_cracked", 1100, 680, 160, { enter: "pop", idle: "none", shakeAt: "next day" }),
    ],
  },
  {
    at: "That's Steve Eisman,",
    items: [
      SCENE("scene_big_short_2008", { dim: 0.6 }),
      SE("serious"),
      H("the real investor behind Steve Carell's Big Short character", 1100, 230, { size: 38, at: "Big Short" }),
      T("2008", 1100, 350, { size: 130, at: "In 2008" }),
      PROP("mortgage_papers", 1350, 640, 180, { enter: "drop", idle: "none", at: "subprime" }),
      T("~$1 BILLION", 1100, 480, { size: 90, color: blue, at: "1 billion" }),
      H("his fund's gain, by his count", 1100, 570, { size: 40, at: "1 billion" }),
    ],
  },
  {
    at: "Now, on The Diary of",
    items: [
      SCENE("scene_ai_trade_two_legs", { dim: 0.6 }),
      H("on The Diary Of A CEO with Steven Bartlett", 1050, 200, { size: 38 }),
      T("THE WHOLE AI TRADE", 1050, 320, { size: 76, at: "whole AI trade" }),
      T("RESTS ON 2 COMPANIES", 1050, 430, { size: 76, color: red, at: "2 companies" }),
      PROP("stilts", 1300, 660, 200, { enter: "rise", idle: "sway", at: "2 companies" }),
    ],
  },
  {
    at: "Is it a bubble?",
    items: [
      SCENE("scene_growth_slowing", { dim: 0.65 }),
      SE("skeptical"),
      T("A BUBBLE?", 1100, 220, { size: 110 }),
      QUOTE("I lean in the direction of yes", SRC, { x: 930, y: 430, at: "I lean" }),
      H("but he's not 100% sure", 1100, 640, { size: 46, color: blue, at: "not 100%" }),
    ],
  },
  {
    at: "Here are his 4 risks:",
    items: [
      SCENE("scene_four_risks", { dim: 0.65 }),
      T("HIS 4 RISKS", 800, 170, { size: 90 }),
      T("1. TWO CUSTOMERS", 500, 300, { size: 58, at: "2 customers" }),
      T("2. NO MOAT", 1100, 300, { size: 58, at: "no moat" }),
      T("3. A MOUNTAIN OF SPENDING", 800, 400, { size: 58, at: "mountain" }),
      T("4. DATA CENTERS NOBODY WANTS", 800, 500, { size: 58, color: red, at: "data centers nobody" }),
      PROP("lantern", 800, 690, 150, { enter: "drop", idle: "sway", at: "one event" }),
      H("+ the one event that changed his bet", 800, 590, { size: 44, color: blue, at: "one event" }),
    ],
  },
];

const S01: Beat[] = [
  { at: "Part one. Two customers hold", items: titleArt("PART 1", "TWO CUSTOMERS HOLD UP EVERYTHING", "scene_food_chain") },
  {
    at: "Start at the top of",
    items: [
      SCENE("scene_rate_ladder", { dim: 0.65 }),
      T("NVIDIA", 1100, 220, { size: 120 }),
      H("\"the largest company on Earth\", he says", 1100, 330, { size: 42, at: "largest company" }),
      T("+100%", 1100, 460, { size: 140, color: blue, at: "over 100%" }),
      H("revenue growth in its latest quarter", 1100, 560, { size: 40, at: "over 100%" }),
      PROP("rocket_slowing", 400, 560, 260, { enter: "rise", idle: "float", at: "unbelievable" }),
    ],
  },
  {
    at: "But read Nvidia's own quarterly",
    items: [
      SCENE("scene_five_customers", { dim: 0.6 }),
      PROP("magnifier_filing", 400, 300, 200, { enter: "pop", idle: "bob" }),
      T("70%", 800, 260, { size: 150, color: red, at: "70% of its" }),
      H("of Nvidia's revenue comes from just 5 customers", 800, 380, { size: 44, at: "5 customers" }),
      T("MICROSOFT · AMAZON · GOOGLE", 800, 500, { size: 56, at: "Microsoft" }),
    ],
  },
  {
    at: "And by his math,",
    items: [
      SCENE("scene_cloud_landlords", { dim: 0.6 }),
      T("~70%", 1050, 230, { size: 130, color: red, at: "about 70%" }),
      H("of their AI revenue: 2 tenants", 1050, 340, { size: 40, at: "2 tenants" }),
      T("ANTHROPIC + OPENAI", 1050, 440, { size: 60, at: "Anthropic and" }),
      T("25-30%", 1050, 560, { size: 100, color: blue, at: "25 to 30%" }),
      H("of their cloud revenue (his estimate)", 1050, 650, { size: 38, at: "he estimates" }),
    ],
  },
  {
    at: "Then there's Oracle.",
    items: [
      SCENE("scene_backlog_mountain", { dim: 0.65 }),
      T("ORACLE", 800, 190, { size: 100 }),
      T("$600B BACKLOG", 800, 310, { size: 90, at: "600 billion" }),
      H("orders for future AI capacity", 800, 400, { size: 42, at: "orders for future" }),
      T("HALF FROM OPENAI", 800, 510, { size: 80, color: red, at: "OpenAI alone" }),
      PROP("burning_envelope", 1400, 680, 150, { enter: "pop", idle: "none", at: "OpenAI alone" }),
    ],
  },
  {
    at: "When that backlog first jumped,",
    items: [
      SCENE("scene_stock_rollercoaster", { dim: 0.6 }),
      BARS("Oracle share price, per Eisman", [
        { label: "before", value: 230, text: "~$230", at: "230" },
        { label: "peak", value: 330, text: "~$330", at: "330", color: "lime" },
        { label: "now", value: 130, text: "~$130", at: "around", hi: true },
      ]),
      PROP("rollercoaster_car", 1450, 790, 130, { enter: "slideR", idle: "bob", at: "around" }),
    ],
  },
  {
    at: "In business that's called concentration",
    items: [
      SCENE("scene_one_customer_shop", { dim: 0.65 }),
      T("CONCENTRATION RISK", 1050, 240, { size: 76, color: red, at: "concentration" }),
      H("one customer leaves...", 1050, 360, { size: 50, at: "one customer" }),
      T("COMPANY GONE", 1050, 470, { size: 90, at: "company is gone" }),
      PROP("shop_open_sign", 1300, 670, 170, { enter: "drop", idle: "sway", shakeAt: "gone" }),
    ],
  },
  {
    at: "If you want the AI",
    items: [
      SCENE("scene_ipo_stage", { dim: 0.6 }),
      T("SUBSCRIBE", 1400, 300, { size: 120, color: red, at: "subscribe" }),
      H("the AI money story, every week", 1400, 420, { size: 44, at: "every week" }),
      H("it's free", 1400, 500, { size: 44, color: blue, at: "free" }),
    ],
  },
  {
    at: "Now the scary number.",
    items: [
      SCENE("scene_commitments_scroll", { dim: 0.6 }),
      T("THE SCARY NUMBER", 800, 160, { size: 70 }),
      H("in Anthropic's IPO filing, Eisman says", 800, 240, { size: 38, at: "IPO filing" }),
      T("$895 BILLION", 800, 340, { size: 130, color: red, at: "895" }),
      H("in commitments to cloud companies", 800, 440, { size: 38, at: "commitments" }),
      QUOTE("This company didn't exist a few years ago.", SRC, { y: 590, at: "This company" }),
      PROP("price_tag_big", 1400, 740, 140, { enter: "drop", idle: "sway", at: "years ago" }),
    ],
  },
  {
    at: "If either one failed,",
    items: [
      SCENE("scene_chain_stop", { dim: 0.6 }),
      SE("warning"),
      T("IF EITHER ONE FAILED", 1100, 230, { size: 70 }),
      T("\"THE ENTIRE CHAIN WOULD STOP\"", 1100, 360, { size: 60, color: red, at: "entire chain" }),
    ],
  },
];

const S02: Beat[] = [
  { at: "Part two. Why can't they", items: titleArt("PART 2", "WHY CAN'T THEY JUST KEEP GROWING?", "scene_growth_slowing") },
  {
    at: "Bartlett pushed back: AI startups",
    items: [
      SCENE("scene_billion_vault", { dim: 0.65 }),
      SB("pushing_back"),
      H("AI startups are making real money", 1100, 220, { size: 44 }),
      T("$1B ARR", 1100, 340, { size: 120, color: blue, at: "1 billion" }),
      H("annual recurring revenue, in a couple of years", 1100, 450, { size: 40, at: "annual recurring" }),
    ],
  },
  {
    at: "Eisman isn't impressed.",
    items: [
      SCENE("scene_arr_calculator", { dim: 0.7 }),
      SE("dismissive"),
      QUOTE("I love when people say ARR. They're so full of it.", SRC, { x: 930, y: 330, at: "I love" }),
      PROP("photocopier", 1450, 560, 130, { enter: "pop", idle: "none", at: "full of it" }),
      T("1 GOOD DAY × 365", 1100, 560, { size: 70, color: red, at: "multiplied" }),
      PROP("calendar_365", 1400, 730, 130, { enter: "pop", idle: "none", at: "365" }),
    ],
  },
  {
    at: "And the 2 leaders, he",
    items: [
      SCENE("scene_token_maxing", { dim: 0.6 }),
      H("a sugar rush, he argues", 1050, 330, { size: 42, at: "sugar rush" }),
      T("TOKEN MAXING", 1050, 230, { size: 100, color: red, at: "token maxing" }),
      H("1 token = about 3/4 of a word", 1050, 430, { size: 42, color: blue, at: "three quarters" }),
      H("\"use AI all day and all night\"", 1050, 530, { size: 42, at: "all day" }),
      PROP("network_switch", 1300, 690, 160, { enter: "rise", idle: "pulse", at: "all night" }),
    ],
  },
  {
    at: "Then the bills arrived.",
    items: [
      SCENE("scene_budget_burned", { dim: 0.6 }),
      T("THE BILLS ARRIVED", 1050, 220, { size: 80 }),
      T("UBER: AI BUDGET GONE", 1050, 340, { size: 70, color: red, at: "Uber" }),
      T("IN ~3 MONTHS", 1050, 440, { size: 70, at: "3 months" }),
      PROP("burning_envelope", 1200, 700, 160, { enter: "pop", idle: "none", at: "3 months" }),
      H("a report he cites · by summer, token maxing stopped", 1050, 540, { size: 36, at: "stopped" }),
    ],
  },
  {
    at: "You can see it in",
    items: [
      SCENE("scene_growth_slowing", { dim: 0.65 }),
      BARS("Anthropic revenue growth, per Eisman", [
        { label: "one quarter", value: 150, text: "+150%", at: "150%", color: "lime" },
        { label: "the next", value: 45, text: "+45%", at: "45%", hi: true },
      ], { unit: "%" }),
      PROP("rocket_slowing", 1450, 790, 130, { enter: "rise", idle: "float", at: "45%" }),
    ],
  },
  {
    at: "Then there's the moat.",
    items: [
      SCENE("scene_moat_dry", { dim: 0.65 }),
      T("THE MOAT", 800, 220, { size: 110 }),
      H("the water that keeps competitors out", 800, 330, { size: 44, at: "keeps competitors" }),
      T("GOOGLE SEARCH: HUGE", 800, 450, { size: 64, color: blue, at: "Google search" }),
      T("AI MODELS: ALMOST NONE", 800, 550, { size: 64, color: red, at: "almost none" }),
      PROP("dry_moat_bridge", 1420, 700, 150, { enter: "rise", idle: "none", at: "almost none" }),
    ],
  },
  {
    at: "Chinese open-weight models are good",
    items: [
      SCENE("scene_mercedes_bike", { dim: 0.6 }),
      SE("laughing"),
      H("Chinese open models: good enough, ~1/10 the cost, he says", 1100, 200, { size: 36, at: "good enough" }),
      QUOTE("You don't need to take a Mercedes Benz to the grocery store.", SRC, { x: 930, y: 400, at: "You don't need" }),
      PROP("bicycle", 1100, 650, 170, { enter: "slideR", idle: "bob", at: "bike" }),
    ],
  },
  {
    at: "And users, he says, have",
    items: [
      SCENE("scene_no_loyalty", { dim: 0.6 }),
      T("NO LOYALTY", 1050, 280, { size: 110, color: red, at: "no loyalty" }),
      H("they try whatever shows up next", 1050, 400, { size: 44, at: "whatever shows" }),
      PROP("revolving_door", 1300, 620, 220, { enter: "pop", idle: "spin", at: "shows up" }),
    ],
  },
];

const S03: Beat[] = [
  { at: "Part three. Is AI doom", items: titleArt("PART 3", "IS AI DOOM A SALES PITCH?", "scene_doom_poster") },
  {
    at: "This is where Eisman gets",
    items: [
      SCENE("scene_doom_poster", { dim: 0.7 }),
      H("Sam Altman, on superintelligence:", 800, 190, { size: 44, at: "Sam Altman" }),
      T("\"PROBABLY THE GREATEST THREAT\"", 800, 300, { size: 60, color: red, at: "greatest threat" }),
      H("to the continued existence of humanity", 800, 390, { size: 42, at: "continued existence" }),
      PROP("terminator_shadow", 800, 620, 220, { enter: "rise", idle: "pulse", at: "humanity" }),
    ],
  },
  {
    at: "Eisman's reaction:",
    items: [
      SCENE("scene_doom_megaphone", { dim: 0.75 }),
      SE("furious"),
      T("\"IT'S UTTER NONSENSE\"", 1100, 380, { size: 80, color: red, at: "utter nonsense" }),
    ],
  },
  {
    at: "His theory, and it's his",
    items: [
      SCENE("scene_regulatory_gate", { dim: 0.6 }),
      T("HIS THEORY", 800, 150, { size: 64 }),
      H("his opinion, not a proven fact", 800, 210, { size: 36, at: "opinion" }),
      T("NO MOAT + CHEAP RIVALS", 800, 270, { size: 70, at: "no moat" }),
      H("so they needed protection, he argues", 800, 360, { size: 42, at: "needed protection" }),
      T("FEAR → REGULATION?", 800, 460, { size: 90, color: red, at: "leaned into fear" }),
      H("rules that would keep Chinese models out, in his view", 800, 560, { size: 40, at: "keep Chinese" }),
    ],
  },
  {
    at: "A regulatory moat,",
    items: [
      SCENE("scene_one_grocery_town", { dim: 0.6 }),
      T("A REGULATORY MOAT", 1050, 260, { size: 80, color: red }),
      H("like a mayor who lets one grocery store into town", 1050, 370, { size: 40, at: "mayor" }),
      PROP("iron_gate", 1300, 620, 220, { enter: "drop", idle: "none", at: "only one grocery" }),
    ],
  },
  {
    at: "His evidence is behaviour.",
    items: [
      SCENE("scene_watch_do_say", { dim: 0.6 }),
      T("HIS EVIDENCE: BEHAVIOUR", 1050, 170, { size: 56 }),
      H("if you believed your product could end the world...", 1050, 260, { size: 34, at: "end the world" }),
      H("(Eisman, of Anthropic's Dario Amodei)", 1050, 320, { size: 32, at: "Dario Amodei" }),
      T("...WHY PITCH THE IPO?", 1050, 410, { size: 64, color: red, at: "the IPO" }),
      QUOTE("Watch what I do, not what I say.", SRC, { x: 930, y: 580, at: "Watch what" }),
    ],
  },
  {
    at: "Bartlett pushed hard.",
    items: [
      SCENE("scene_sandbox_escape", { dim: 0.6 }),
      SB("skeptical"),
      H("he talks with safety experts who've worked on this 15 years", 1100, 220, { size: 36, at: "15 years" }),
      H("a case where AI agents reportedly...", 1100, 320, { size: 36, at: "reportedly" }),
      T("ESCAPED", 1100, 410, { size: 80, color: red, at: "escaped" }),
      T("THEIR SANDBOXES", 1100, 510, { size: 80, at: "sandboxes" }),
      PROP("toy_robot", 1450, 690, 140, { enter: "rise", idle: "bob", at: "sandboxes" }),
    ],
  },
  {
    at: "Eisman wasn't moved.",
    items: [
      SCENE("scene_word_machine", { dim: 0.6 }),
      SE("dismissive"),
      T("WORD RETRIEVAL", 1100, 280, { size: 90, at: "word retrieval" }),
      T("MACHINES", 1100, 390, { size: 90, color: blue, at: "word retrieval" }),
      H("not thinking ones, he says", 1100, 490, { size: 44, at: "not thinking" }),
      PROP("card_catalogue", 1450, 680, 150, { enter: "pop", idle: "none", at: "not thinking" }),
    ],
  },
  {
    at: "He's just as blunt about",
    items: [
      SCENE("scene_jobs_queue", { dim: 0.6 }),
      T("JOBS", 1050, 200, { size: 110 }),
      H("\"everyone was told they'd lose their job\"", 1050, 310, { size: 40, at: "lose their job" }),
      T("HASN'T HAPPENED", 1050, 410, { size: 72, color: blue, at: "hasn't happened" }),
      H("but harder for young people to get hired", 1050, 510, { size: 40, color: red, at: "young people" }),
    ],
  },
  {
    at: "And notice: his reason for",
    items: [
      SCENE("scene_moat_dry", { dim: 0.7 }),
      SE("serious"),
      H("why he'd skip their IPOs", 1100, 240, { size: 46 }),
      T("NOT DOOM", 1100, 350, { size: 90, at: "isn't doom" }),
      T("THE MOAT", 1100, 470, { size: 110, color: red, at: "It's the moat" }),
      PROP("castle", 1400, 680, 150, { enter: "rise", idle: "none", at: "It's the moat" }),
    ],
  },
];

const S04: Beat[] = [
  { at: "Part four. Who pays for", items: titleArt("PART 4", "WHO PAYS FOR ALL OF THIS?", "scene_trillion_crane") },
  {
    at: "Tech alone, Eisman says,",
    items: [
      SCENE("scene_sp500_slices", { dim: 0.65 }),
      T("TECH = 40%", 1050, 230, { size: 110, color: red, at: "40%" }),
      H("of the S&P 500", 1050, 330, { size: 46, at: "S&P" }),
      QUOTE("In the history of the United States, no sector has ever been this big.", SRC, { x: 930, y: 540, at: "In the history" }),
      PROP("cake_slice_big", 450, 700, 160, { enter: "pop", idle: "bob", at: "this big" }),
      H("biggest before: ~25%, he thinks", 1050, 690, { size: 40, at: "25%" }),
    ],
  },
  {
    at: "Add Google, Amazon, Meta,",
    items: [
      SCENE("scene_ai_exposed_65", { dim: 0.6 }),
      T("+ GOOGLE · AMAZON · META", 800, 170, { size: 60 }),
      H("+ the utilities", 800, 250, { size: 40, at: "utilities" }),
      H("+ banks funding data centers + power suppliers", 800, 310, { size: 38, at: "banks funding" }),
      T("AI-EXPOSED: ~65%", 800, 410, { size: 96, color: red, at: "65%" }),
      H("left out: health care + consumer staples", 800, 500, { size: 42, color: blue, at: "health care" }),
      PROP("pill_bottle", 650, 690, 160, { enter: "pop", idle: "bob", at: "Drugs" }),
      PROP("toilet_paper", 950, 690, 160, { enter: "pop", idle: "bob", at: "toilet paper" }),
    ],
  },
  {
    at: "The economy leans the same",
    items: [
      SCENE("scene_gdp_engine", { dim: 0.65 }),
      T("US GROWTH ~2%", 800, 210, { size: 90, at: "2%" }),
      T("OVER HALF = AI SPENDING", 800, 330, { size: 74, color: red, at: "over half" }),
      H("chips, equipment, construction", 800, 430, { size: 42, at: "chips" }),
      PROP("gear_engine", 1420, 680, 150, { enter: "rise", idle: "spin", at: "construction" }),
      T("~$1 TRILLION", 800, 540, { size: 100, color: blue, at: "1 trillion" }),
    ],
  },
  {
    at: "\"If it was 100 billion,",
    items: [
      SCENE("scene_trillion_crane", { dim: 0.7 }),
      SE("explaining"),
      QUOTE("If it was 100 billion, it wouldn't be a big deal.", SRC, { x: 930, y: 400, at: "If it was" }),
    ],
  },
  {
    at: "That spending has changed the",
    items: [
      SCENE("scene_cash_firehose", { dim: 0.6 }),
      T("\"GENERATE CASH LIKE LUNATICS\"", 1050, 250, { size: 54, at: "lunatics" }),
      PROP("fire_hose_coins", 1300, 500, 260, { enter: "slideR", idle: "bob", at: "lunatics" }),
    ],
  },
  {
    at: "Yet in his telling, Google's",
    items: [
      SCENE("scene_cash_negative", { dim: 0.6 }),
      H("free cash flow, in his telling", 1050, 190, { size: 40 }),
      T("GOOGLE · AMAZON: NEGATIVE", 1050, 300, { size: 58, color: red, at: "turned negative" }),
      T("MICROSOFT: BORDERLINE", 1050, 400, { size: 58, at: "borderline" }),
      T("GOOGLE RAISED $85B", 1050, 520, { size: 70, color: blue, at: "85 billion" }),
      PROP("funnel", 1300, 700, 150, { enter: "drop", idle: "none", at: "new shares" }),
    ],
  },
  {
    at: "That puts them at the",
    items: [
      SCENE("scene_lender_window", { dim: 0.6 }),
      T("AT THE MERCY OF LENDERS", 1050, 300, { size: 72, color: red }),
      T("\"LENDERS ARE FICKLE\"", 1050, 430, { size: 64, at: "fickle" }),
    ],
  },
  {
    at: "He points to CoreWeave,",
    items: [
      SCENE("scene_rate_ladder", { dim: 0.7 }),
      H("a neocloud: borrows to build data centers, rents them out", 800, 800, { size: 36, at: "neocloud" }),
      BARS("CoreWeave borrowing cost, per Eisman", [
        { label: "before", value: 9, text: "9%", at: "9%" },
        { label: "now", value: 15, text: "15%", at: "15%", hi: true },
      ], { unit: "%", note: "at the mercy of lenders", noteAt: "15%" }),
    ],
  },
  {
    at: "\"At 15%, you can't",
    items: [
      SCENE("scene_cash_negative", { dim: 0.75 }),
      QUOTE("At 15%, you can't build a data center.", SRC, { y: 380, at: "At 15%" }),
      PROP("ladder_wide", 1400, 720, 170, { enter: "rise", idle: "none", at: "data center" }),
    ],
  },
  {
    at: "And money may not even",
    items: [
      SCENE("scene_no_power", { dim: 0.6 }),
      H("a Michigan data-center builder wrote to him:", 1000, 210, { size: 40, at: "Michigan" }),
      T("\"THE BINDING CONSTRAINT", 1000, 320, { size: 64, at: "binding constraint" }),
      T("IS POWER\"", 1000, 420, { size: 90, color: red, at: "it's power" }),
    ],
  },
  {
    at: "There aren't even enough poles",
    items: [
      SCENE("scene_missing_poles", { dim: 0.6 }),
      T("NOT ENOUGH POLES", 1050, 280, { size: 80, color: red, at: "poles" }),
      PROP("electricity_pole", 1300, 560, 280, { enter: "rise", idle: "none", at: "poles" }),
    ],
  },
];

const S05: Beat[] = [
  { at: "So what changed his bet?", part: true, items: titleArt("PART 5", "WHAT CHANGED HIS BET?", "scene_three_watch") },
  {
    at: "Before last week, Eisman says,",
    items: [
      SCENE("scene_recession_morning", { dim: 0.6 }),
      H("his old base case", 1050, 180, { size: 46 }),
      T("ONE OF THE 2 FAILS", 1050, 280, { size: 64, color: red, at: "one of the 2" }),
      T("→ CHIP ORDERS STOP", 1050, 370, { size: 64, at: "stops ordering" }),
      T("→ US RECESSION", 1050, 460, { size: 64, at: "goes into a recession" }),
      T("→ RECOVERY", 1050, 550, { size: 64, color: blue, at: "works its way" }),
    ],
  },
  {
    at: "Would Washington step in?",
    items: [
      SCENE("scene_bailout_no", { dim: 0.6 }),
      SB("curious"),
      H("Bartlett: the US won't let it happen", 1150, 230, { size: 42, at: "won't let" }),
      T("\"PLEASE, GOD,", 1150, 360, { size: 80, color: red, at: "Please" }),
      T("NOT AGAIN\"", 1150, 460, { size: 80, color: red, at: "not again" }),
    ],
  },
  {
    at: "And this isn't 2008,",
    items: [
      SCENE("scene_banks_fortress", { dim: 0.6 }),
      T("THIS ISN'T 2008", 1050, 230, { size: 80 }),
      H("banks: better regulated, far less leveraged", 1050, 340, { size: 42, at: "better regulated" }),
      T("A RECESSION, NOT A BANKING CRISIS", 1050, 460, { size: 56, color: blue, at: "banking crisis" }),
      PROP("castle", 1300, 660, 170, { enter: "rise", idle: "none", at: "banking crisis" }),
    ],
  },
  {
    at: "Then came the midterm elections.",
    items: [
      SCENE("scene_midterm_ballot", { dim: 0.6 }),
      T("THE MIDTERMS", 1050, 220, { size: 96, color: red }),
      T("\"FACTS CHANGE, I CHANGE\"", 1050, 340, { size: 60, at: "Facts change" }),
      PROP("ballot_box", 1300, 580, 220, { enter: "drop", idle: "none", at: "Facts change" }),
    ],
  },
  {
    at: "Data centers, he says, have",
    items: [
      SCENE("scene_town_hall_no", { dim: 0.6 }),
      T("DEEPLY UNPOPULAR", 800, 210, { size: 84, color: red, at: "deeply unpopular" }),
      H("the fight is local: permits, water, power", 800, 320, { size: 44, at: "permits" }),
      T("TOWN BY TOWN", 800, 420, { size: 80, at: "town by town" }),
      PROP("raised_hand", 1400, 650, 170, { enter: "rise", idle: "sway", at: "town by town" }),
    ],
  },
  {
    at: "A full stop would mean",
    items: [
      SCENE("scene_slow_healthy", { dim: 0.6 }),
      SE("explaining", 1330),
      H("a full stop = recession", 640, 190, { size: 44 }),
      T("A 10-20% SLOWDOWN?", 640, 300, { size: 76, color: blue, at: "10 to 20%" }),
      T("MIGHT HELP", 640, 410, { size: 90, at: "might actually help" }),
      H("Google, Amazon, Microsoft cash-flow positive again", 640, 510, { size: 36, at: "cash-flow positive" }),
      H("peak AI spending: mid next year (a report he read)", 640, 590, { size: 36, color: red, at: "peak AI spending" }),
    ],
  },
  {
    at: "Not everyone agrees.",
    items: [
      SCENE("scene_permit_maze", { dim: 0.6 }),
      SB("pushing_back"),
      H("Bartlett: an existential race", 1100, 230, { size: 46, at: "existential race" }),
      T("THEY'LL BUILD ELSEWHERE", 1100, 340, { size: 66, at: "somewhere else" }),
      T("MOVING COSTS YEARS", 1100, 470, { size: 74, color: red, at: "moving costs" }),
      H("Eisman's reply", 1100, 560, { size: 40, at: "moving costs" }),
    ],
  },
  {
    at: "And he admits he only",
    items: [
      SCENE("scene_internet_ruins", { dim: 0.65 }),
      SE("neutral"),
      H("he only leans toward \"bubble\"", 1100, 200, { size: 42 }),
      QUOTE("I believe in AI as a technology, but I also believed in the internet as a technology.", SRC, { x: 930, y: 400, at: "I believe" }),
      PROP("house_of_cards", 1500, 720, 140, { enter: "rise", idle: "sway", at: "internet as" }),
      H("that didn't stop the dot-com bubble", 1100, 620, { size: 42, color: red, at: "dot-com" }),
    ],
  },
];

const S06: Beat[] = [
  { at: "So what does a Big", part: true, items: titleArt("PART 6", "WHAT A BIG SHORT INVESTOR DOES", "scene_insurance_policy") },
  {
    at: "He says he cut his",
    items: [
      SCENE("scene_hedge_half", { dim: 0.65 }),
      T("STILL OWNS NVIDIA", 1050, 230, { size: 70, at: "still owns" }),
      T("HEDGED ~HALF", 1050, 340, { size: 90, color: blue, at: "hedged about half" }),
      PROP("umbrella", 1300, 720, 140, { enter: "pop", idle: "sway", at: "hedged" }),
      T("SKIPS THE IPOs", 1050, 460, { size: 70, color: red, at: "skip" }),
      H("Anthropic + OpenAI, because of the moat", 1050, 550, { size: 38, at: "moat problem" }),
    ],
  },
  {
    at: "If you believe the AI",
    items: [
      SCENE("scene_picks_shovels", { dim: 0.6 }),
      T("PICKS & SHOVELS", 1050, 220, { size: 90 }),
      H("networking · power · cooling", 1050, 330, { size: 46, at: "networking" }),
      PROP("pickaxe", 1080, 610, 180, { enter: "rise", idle: "none", at: "networking" }),
      PROP("cooling_fan", 1300, 610, 170, { enter: "pop", idle: "spin", at: "cooling" }),
      H("paid whoever's model wins", 1050, 410, { size: 42, color: blue, at: "whoever's model" }),
      PROP("shovel", 1520, 610, 180, { enter: "rise", idle: "none", at: "wins" }),
    ],
  },
  {
    at: "And for someone with $1,000,",
    items: [
      SCENE("scene_index_garden", { dim: 0.6 }),
      T("$1,000?", 1050, 210, { size: 100 }),
      T("S&P 500 INDEX FUND", 1050, 320, { size: 70, color: blue, at: "index fund" }),
      H("keep adding · don't time the market", 1050, 420, { size: 44, at: "keep adding" }),
      PROP("watering_can", 1300, 700, 140, { enter: "pop", idle: "bob", at: "keep adding" }),
      T("HIS VIEW, NOT FINANCIAL ADVICE", 1050, 530, { size: 48, color: red, at: "His view" }),
    ],
  },
  {
    at: "So, if Anthropic and OpenAI",
    items: [
      SCENE("scene_recession_morning", { dim: 0.65 }),
      T("RECESSION THE NEXT DAY", 1050, 250, { size: 76, color: red, at: "recession the next" }),
      H("in Eisman's telling", 1050, 350, { size: 42 }),
      H("not a 2008-style banking collapse, but a real one", 1050, 440, { size: 40, color: blue, at: "banking collapse" }),
    ],
  },
  {
    at: "What to watch:",
    items: [
      SCENE("scene_three_watch", { dim: 0.65 }),
      T("WHAT TO WATCH", 800, 180, { size: 80 }),
      T("1. THEIR REVENUE GROWTH", 800, 300, { size: 60, at: "revenue growth" }),
      T("2. NEOCLOUD BORROWING COSTS", 800, 400, { size: 60, at: "borrowing costs" }),
      T("3. TOWNS SAYING NO", 800, 500, { size: 60, color: red, at: "towns say no" }),
      PROP("gauge_dial", 800, 680, 150, { enter: "pop", idle: "pulse", at: "towns say no" }),
    ],
  },
  {
    at: "Which long podcast should we",
    items: [
      SCENE("scene_four_risks", { dim: 0.6 }),
      T("WHICH PODCAST NEXT?", 800, 250, { size: 90 }),
      H("tell us in the comments", 800, 360, { size: 50, at: "comments" }),
      T("SUBSCRIBE", 800, 520, { size: 100, color: red, at: "subscribe" }),
      O(800, 520, 300, 80, red, { at: "subscribe" }),
    ],
  },
];

export const EP19_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S05, S06 };
