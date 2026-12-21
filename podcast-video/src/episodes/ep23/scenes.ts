import { Beat } from "../../board/Board";
import { H, O, PROP, T } from "../../board/dsl";
import { BARS, EXPERT, Mood, QUOTE, SCENE, TIMELINE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 23: Is Nvidia having its dot-com moment? Ed Zitron (Better Offline monologue + Paul Kedrosky)
// vs Andy Jassy (All-In interview). Separate podcasts, same week; they never spoke to each other.
// Red = the bear, blue = the bull. Every view is attributed on screen. Sources: storybook/ep23/sources.md.
// Side quote cards sit at x 1085, w 880 so they never cover the character on the left.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),
  T(name, 800, 360, { size: 84 }),
  SCENE(scene),
];
const ZI = (m: Mood, x = 400, at?: string) => EXPERT("Ed Zitron", m, x, 400, 1, { role: "AI bear · Better Offline", at });
const AJ = (m: Mood, x = 400, at?: string) => EXPERT("Andy Jassy", m, x, 400, 1, { role: "CEO · Amazon", at });
const PK = (m: Mood, x = 400, at?: string) => EXPERT("Paul Kedrosky", m, x, 400, 1, { role: "Economist · on Better Offline", at });
const SZ = "Ed Zitron, Better Offline";
const SJ = "Andy Jassy, All-In";
const SK = "Paul Kedrosky, Better Offline";
const Q = (text: string, src: string, y = 410, at?: string) => QUOTE(text, src, { x: 1085, w: 880, y, at });

const S00: Beat[] = [
  {
    at: "\"This is a company operating",
    items: [
      SCENE("scene_storm_over_fab", { dim: 0.6 }),
      ZI("furious"),
      Q("This is a company operating from a place of desperation.", SZ, 380),
      T("ED ZITRON ON NVIDIA", 1085, 740, { size: 54, color: red, at: "talking about Nvidia" }),
    ],
  },
  {
    at: "So is Nvidia having its",
    items: [
      SCENE("scene_dotcom_mirror", { dim: 0.55 }),
      T("IS NVIDIA HAVING ITS", 1100, 230, { size: 62 }),
      T("DOT-COM MOMENT?", 1100, 360, { size: 100, color: red, at: "dot-com moment" }),
      PROP("soap_bubble", 1350, 640, 220, { enter: "pop", idle: "float", at: "dot-com moment" }),
    ],
  },
  {
    at: "Amazon's CEO, Andy Jassy, sees",
    items: [
      SCENE("scene_highways_1950s", { dim: 0.55 }),
      AJ("visionary"),
      T("THE BIGGEST BUILD-OUT", 1085, 740, { size: 54, color: blue, at: "biggest build-out" }),
      Q("since the 50s when we built out highways and the bridges", SJ, 380, "since the 50s"),
    ],
  },
  {
    at: "Both spoke the same week.",
    items: [
      SCENE("scene_two_studios", { dim: 0.65 }),
      T("SAME WEEK", 800, 150, { size: 100 }),
      H("Better Offline monologue:", 450, 280, { size: 34, color: red, at: "Better Offline monologue" }),
      H("\"NVIDIA's Dot Com Bubble Moment\"", 450, 340, { size: 34, at: "Dot Com Bubble" }),
      H("+ economist Paul Kedrosky on how bubbles burst", 450, 410, { size: 32, color: red, at: "Paul Kedrosky" }),
      PROP("bear_figure", 450, 620, 200, { enter: "rise", idle: "bob", at: "how bubbles burst" }),
      H("All-In: the Andy Jassy interview", 1150, 300, { size: 34, color: blue, at: "All-In interview" }),
      PROP("bull_figure", 1150, 620, 200, { enter: "rise", idle: "bob", at: "All-In interview" }),
    ],
  },
  {
    at: "They never spoke to each",
    items: [
      SCENE("scene_vs_arena", { dim: 0.6 }),
      T("THEY NEVER SPOKE", 800, 250, { size: 90 }),
      T("SIDE BY SIDE", 800, 420, { size: 110, color: red, at: "side by side" }),
    ],
  },
  {
    at: "4 rounds: the Amazon deal,",
    items: [
      SCENE("scene_four_rounds", { dim: 0.7 }),
      T("4 ROUNDS", 800, 150, { size: 90 }),
      PROP("ring_bell", 1420, 160, 120, { enter: "pop", idle: "none", shakeAt: "how it ends" }),
      T("1. THE AMAZON DEAL", 800, 270, { size: 58, at: "Amazon deal" }),
      T("2. THE DOT-COM ECHO", 800, 360, { size: 58, at: "dot-com echo" }),
      T("3. THE MONEY", 800, 450, { size: 58, at: "the money" }),
      T("4. HOW IT ENDS", 800, 540, { size: 58, at: "how it ends" }),
      H("+ where they actually agree", 800, 660, { size: 46, color: blue, at: "actually agree" }),
    ],
  },
];

const S01: Beat[] = [
  { at: "Round one. The Amazon deal.", part: true, items: titleArt("ROUND 1", "THE AMAZON DEAL", "scene_payment_far_away") },
  {
    at: "Zitron builds his case on",
    items: [
      SCENE("scene_front_page_stack", { dim: 0.65 }),
      ZI("explaining"),
      T("OTHER PEOPLE'S REPORTING", 1100, 200, { size: 50 }),
      H("Financial Times", 1100, 330, { size: 44, at: "Financial Times" }),
      T("364 DAYS TO PAY", 1100, 450, { size: 76, color: red, at: "364 days" }),
      PROP("calendar_365", 1150, 680, 190, { enter: "pop", idle: "bob", at: "tens of billions" }),
    ],
  },
  {
    at: "Semafor reported the aim was,",
    items: [
      SCENE("scene_fiscal_rush", { dim: 0.6 }),
      T("SEMAFOR, AS ZITRON CITES IT:", 800, 180, { size: 44 }),
      T("\"RUSHING TO BOOK THE REVENUE\"", 800, 320, { size: 64, color: red, at: "rushing to book" }),
      H("within the 2026 fiscal year", 800, 430, { size: 48, at: "2026 fiscal year" }),
    ],
  },
  {
    at: "And Business Insider reported that",
    items: [
      SCENE("scene_gpu_warehouse_waiting", { dim: 0.55 }),
      T("BUSINESS INSIDER REPORTED", 1100, 200, { size: 48 }),
      T("GPUs IN A WAREHOUSE", 1100, 320, { size: 66, color: red, at: "warehousing billions" }),
      PROP("chip_crate", 1150, 650, 190, { enter: "drop", idle: "none", at: "months before" }),
      H("months before Amazon had anywhere to install them", 1100, 430, { size: 36, at: "anywhere to install" }),
    ],
  },
  {
    at: "Zitron's reading: \"in my opinion,",
    items: [
      SCENE("scene_channel_stuffing", { dim: 0.6 }),
      ZI("warning"),
      Q("in my opinion, textbook channel stuffing.", SZ, 360),
      H("pushing goods onto customers early to pull revenue forward", 1085, 700, { size: 32, at: "pushes goods" }),
    ],
  },
  {
    at: "To be fair, according to",
    items: [
      SCENE("scene_fine_print", { dim: 0.65 }),
      ZI("neutral"),
      T("NOT FRAUD,", 1100, 220, { size: 80, color: blue }),
      H("according to Zitron himself", 1100, 320, { size: 42, at: "Zitron himself" }),
      T("BUT IT SHOULD BE DISCLOSED", 1100, 450, { size: 54, color: red, at: "meant to be disclosed" }),
    ],
  },
  {
    at: "His exhibit is Nvidia's receivables,",
    items: [
      SCENE("scene_iou_mountain", { dim: 0.7 }),
      BARS("Nvidia's receivables, per Zitron", [
        { label: "a year earlier", value: 33.3, text: "$33.3B", at: "33.3 billion" },
        { label: "latest quarter", value: 81, text: "$81B", hi: true, at: "81 billion" },
      ], { note: "money owed, not yet paid", noteAt: "haven't paid yet" }),
    ],
  },
  {
    at: "\"Accounts receivable is, in simple",
    items: [
      SCENE("scene_unpaid_bill", { dim: 0.6 }),
      ZI("smug"),
      Q("Accounts receivable is, in simple terms, an unpaid bill.", SZ, 380),
      PROP("invoice_unpaid", 1400, 760, 160, { enter: "slideR", idle: "sway", at: "unpaid bill" }),
    ],
  },
  {
    at: "Now the other side of",
    items: [
      SCENE("scene_cloud_landlords", { dim: 0.6 }),
      AJ("neutral"),
      T("THE OTHER SIDE", 1100, 220, { size: 76, color: blue }),
      H("Jassy wasn't asked about Nvidia's payment terms", 1100, 340, { size: 36, at: "wasn't asked" }),
      T("DEMAND IS NOT THE PROBLEM", 1100, 470, { size: 50, at: "demand is not" }),
    ],
  },
  {
    at: "\"We could be growing faster",
    items: [
      SCENE("scene_gpu_shortage", { dim: 0.6 }),
      AJ("explaining"),
      Q("We could be growing faster than we already are ... because the demand is there", SJ, 400),
    ],
  },
  {
    at: "if there weren't limits on",
    items: [
      SCENE("scene_no_power", { dim: 0.6 }),
      T("THE LIMITS, PER JASSY:", 800, 180, { size: 50, color: blue }),
      PROP("power_plug", 800, 640, 200, { enter: "rise", idle: "sway", at: "on power" }),
      T("POWER", 400, 340, { size: 80, at: "power, memory" }),
      T("MEMORY", 800, 340, { size: 80, at: "memory" }),
      T("CHIPS", 1200, 340, { size: 80, at: "and chips" }),
    ],
  },
  {
    at: "\"There is not as much",
    items: [
      SCENE("scene_chips_waiting_power", { dim: 0.55 }),
      AJ("thoughtful"),
      Q("There is not as much power as we all want, but there is a lot of power.", SJ, 400),
    ],
  },
  {
    at: "So, two readings of the",
    items: [
      SCENE("scene_warehouse_boxes", { dim: 0.7 }),
      T("ONE WAREHOUSE, TWO READINGS", 800, 150, { size: 56 }),
      T("BEAR: CHIPS PUSHED ONTO A CUSTOMER", 800, 300, { size: 48, color: red, at: "bear sees" }),
      PROP("bear_figure", 300, 620, 180, { enter: "rise", idle: "bob", at: "bear sees" }),
      T("BULL: CHIPS WAITING FOR POWER", 800, 410, { size: 48, color: blue, at: "bull sees" }),
      PROP("bull_figure", 1300, 620, 180, { enter: "rise", idle: "bob", at: "bull sees" }),
    ],
  },
  {
    at: "If you want the AI",
    items: [
      SCENE("scene_subscribe_stage", { dim: 0.65 }),
      T("THE AI MONEY STORY", 800, 230, { size: 70 }),
      H("explained from both sides, every week", 800, 340, { size: 46, at: "both sides" }),
      T("SUBSCRIBE", 800, 520, { size: 90, color: red, at: "subscribe" }),
      O(800, 520, 280, 75, red, { at: "subscribe" }),
      H("it's free", 800, 640, { size: 46, at: "It's free" }),
    ],
  },
  {
    at: "Round 1 is one deal.",
    items: [
      SCENE("scene_dotcom_1999", { dim: 0.65 }),
      T("NEXT:", 800, 230, { size: 60, color: blue }),
      T("HAVE WE SEEN THIS MOVIE BEFORE?", 800, 380, { size: 64, at: "seen this movie" }),
    ],
  },
];

const S02: Beat[] = [
  { at: "Round two. The dot-com echo.", part: true, items: titleArt("ROUND 2", "THE DOT-COM ECHO", "scene_telecom_2000") },
  {
    at: "Zitron's second exhibit, again from",
    items: [
      SCENE("scene_lend_to_buy", { dim: 0.55 }),
      T("SEMAFOR, AS ZITRON CITES IT:", 1100, 160, { size: 42 }),
      T("$15.7B TO ORACLE", 1100, 290, { size: 80, color: red, at: "15.7 billion" }),
      PROP("money_bag", 1150, 640, 180, { enter: "slideL", idle: "bob", at: "vendor financing" }),
      H("vendor financing at a fixed 5.5% rate", 1100, 400, { size: 42, at: "5.5%" }),
    ],
  },
  {
    at: "In plain words, Nvidia lends",
    items: [
      SCENE("scene_money_loop", { dim: 0.65 }),
      TIMELINE("Vendor financing, in plain words", [
        { label: "1", text: "Nvidia lends", at: "lends its customer" },
        { label: "2", text: "Oracle buys chips", hi: true, at: "buy Nvidia's chips" },
        { label: "3", text: "not drawn yet", at: "drawn on it" },
      ]),
    ],
  },
  {
    at: "And Zitron says the rate",
    items: [
      SCENE("scene_lender_window", { dim: 0.6 }),
      ZI("skeptical"),
      T("3%+ CHEAPER", 1100, 250, { size: 90, color: red, at: "more than 3%" }),
      H("than Oracle would pay banks or other investors, he says", 1100, 380, { size: 34, at: "banks or other" }),
    ],
  },
  {
    at: "Why that matters to him:",
    items: [
      SCENE("scene_telecom_bad_debt", { dim: 0.6 }),
      T("THE DOT-COM ERA", 800, 170, { size: 70, color: red }),
      H("vendor financing + long payment terms", 800, 450, { size: 44, at: "long payment terms" }),
      T("LUCENT", 400, 330, { size: 72, at: "Lucent" }),
      T("NORTEL", 800, 330, { size: 72, at: "Nortel" }),
      T("CISCO", 1200, 330, { size: 72, at: "Cisco" }),
    ],
  },
  {
    at: "When customers couldn't keep up",
    items: [
      SCENE("scene_dotcom_ruins", { dim: 0.6 }),
      T("IT ALL COLLAPSED", 800, 280, { size: 110, color: red, at: "all collapsed" }),
      PROP("house_of_cards", 800, 640, 220, { enter: "drop", idle: "none", shakeAt: "all collapsed" }),
    ],
  },
  {
    at: "He calls these \"the hallmarks",
    items: [
      SCENE("scene_one_customer_shop", { dim: 0.6 }),
      ZI("warning"),
      Q("the hallmarks of a company that just doesn't have diverse demand or growth.", SZ, 400),
    ],
  },
  {
    at: "Jassy's answer to that exact",
    items: [
      SCENE("scene_diverse_backlog", { dim: 0.55 }),
      AJ("confident"),
      T("JASSY'S ANSWER:", 1100, 220, { size: 56 }),
      T("DIVERSITY", 1100, 360, { size: 110, color: blue, at: "diversity" }),
    ],
  },
  {
    at: "Some companies, he says, have",
    items: [
      SCENE("scene_five_customers", { dim: 0.6 }),
      AJ("serious"),
      H("other companies' backlogs, he says", 1085, 740, { size: 34, at: "Some companies" }),
      Q("most of it ends up being just a couple companies.", SJ, 380),
    ],
  },
  {
    at: "Not Amazon, he argues. \"Roughly",
    items: [
      SCENE("scene_backlog_mountain", { dim: 0.65 }),
      T("AMAZON'S BACKLOG", 800, 180, { size: 60 }),
      T("$580 BILLION", 800, 330, { size: 130, color: blue, at: "580 billion" }),
      T("\"VERY GOOD DIVERSITY\"", 800, 480, { size: 60, at: "very good diversity" }),
      PROP("contract_scroll", 1350, 680, 170, { enter: "pop", idle: "bob", at: "good diversity" }),
    ],
  },
  {
    at: "Anthropic and OpenAI have signed",
    items: [
      SCENE("scene_custom_chip_bench", { dim: 0.55 }),
      T("ANTHROPIC + OPENAI", 1100, 200, { size: 60 }),
      H("multi-year, multi-gigawatt commitments", 1100, 320, { size: 40, at: "multi-gigawatt" }),
      T("AMAZON'S OWN TRAINIUM CHIPS", 1100, 440, { size: 48, color: blue, at: "own Trainium" }),
    ],
  },
  {
    at: "And he says about 80%",
    items: [
      SCENE("scene_many_towers_cloud", { dim: 0.6 }),
      T("~80%", 1100, 260, { size: 150, color: blue, at: "80%" }),
      H("of the Fortune 1000 use Bedrock, he says", 1100, 400, { size: 42, at: "Fortune 1000" }),
    ],
  },
  {
    at: "His growth story is huge",
    items: [
      SCENE("scene_growth_rockets", { dim: 0.55 }),
      BARS("Run rate after 3 years, per Jassy", [
        { label: "AWS, early days", value: 0.057, text: "$57M", at: "57 million" },
        { label: "AWS AI, gen-AI era", value: 25, text: "$25B+", hi: true, at: "generative AI" },
      ], { note: "\"about 440 times faster\"", noteAt: "440 times" }),
      PROP("rocket", 1450, 720, 150, { enter: "rise", idle: "bob", at: "AI revenue alone" }),
    ],
  },
  {
    at: "Notice where Jassy's pitch leans:",
    items: [
      SCENE("scene_custom_chip_bench", { dim: 0.7 }),
      T("NOTICE:", 800, 200, { size: 60, color: blue }),
      T("AMAZON'S OWN CHIPS", 800, 330, { size: 90, at: "own chips" }),
      T("NOT NVIDIA'S", 800, 460, { size: 90, color: red, at: "not Nvidia's" }),
    ],
  },
  {
    at: "So the bear says Nvidia's",
    items: [
      SCENE("scene_two_paths", { dim: 0.65 }),
      T("BEAR: NVIDIA'S DEMAND IS NARROW", 800, 220, { size: 50, color: red }),
      T("BULL: AMAZON'S DEMAND IS BROAD", 800, 340, { size: 50, color: blue, at: "demand is broad" }),
      H("both can be true at the same time", 800, 470, { size: 46, at: "Both can be" }),
      H("next: the bill", 800, 560, { size: 40, at: "the bill" }),
    ],
  },
];

const S03: Beat[] = [
  { at: "Round three. The money.", part: true, items: titleArt("ROUND 3", "THE MONEY", "scene_capex_pour") },
  {
    at: "The All-In host put the",
    items: [
      SCENE("scene_capex_pour", { dim: 0.7 }),
      BARS("Amazon capex, as the All-In host put it", [
        { label: "one quarter", value: 77, text: "$77B", at: "77 billion" },
        { label: "this year's plan", value: 220, text: "$220B", hi: true, at: "220 billion" },
      ], { note: "next year: \"meaningfully more\"", noteAt: "meaningfully more" }),
    ],
  },
  {
    at: "His defense is the cash",
    items: [
      SCENE("scene_build_ahead", { dim: 0.6 }),
      AJ("explaining"),
      Q("You have to lay out capital in advance of when you can monetize it.", SJ, 400),
    ],
  },
  {
    at: "Data centers are started more",
    items: [
      SCENE("scene_build_ahead", { dim: 0.75 }),
      TIMELINE("The cash cycle, per Jassy", [
        { label: "2+ yrs", text: "built ahead", at: "2 years ahead" },
        { label: "30 yrs", text: "building life", at: "30-year asset" },
        { label: "5-6 yrs", text: "servers", at: "5 to 6" },
        { label: "5 yrs", text: "deals", at: "5-year deals" },
      ]),
    ],
  },
  {
    at: "And \"we break even in",
    items: [
      SCENE("scene_break_even_scale", { dim: 0.55 }),
      AJ("confident"),
      Q("we break even in two to three years on that gear.", SJ, 380),
      PROP("hourglass", 1400, 760, 140, { enter: "pop", idle: "spin", at: "that gear" }),
    ],
  },
  {
    at: "Paul Kedrosky, the economist on",
    items: [
      SCENE("scene_price_drop_tag", { dim: 0.6 }),
      PK("explaining"),
      T("THE OTHER SIDE OF THE MATH:", 1100, 220, { size: 46, color: red }),
      T("THE PRICE", 1100, 360, { size: 110, at: "the price" }),
    ],
  },
  {
    at: "He says performance-adjusted token prices",
    items: [
      SCENE("scene_token_deflation", { dim: 0.55 }),
      T("TOKEN PRICES", 1100, 200, { size: 64 }),
      PROP("token_pile", 1150, 680, 170, { enter: "drop", idle: "none", at: "token prices" }),
      T("~13x CHEAPER", 1100, 330, { size: 96, color: red, at: "13-fold" }),
      H("every year, by Kedrosky's account", 1100, 440, { size: 40, at: "a year" }),
    ],
  },
  {
    at: "And coding tools now reuse",
    items: [
      SCENE("scene_cache_shelf", { dim: 0.55 }),
      T("REUSED FROM CACHE", 1100, 250, { size: 60 }),
      T("90%+", 1100, 390, { size: 140, color: red, at: "over 90%" }),
      H("hit rates on many large apps, he says", 1100, 510, { size: 38, at: "large apps" }),
      H("same chips, far more queries", 1100, 600, { size: 42, color: blue, at: "far more queries" }),
    ],
  },
  {
    at: "His estimate: \"we're probably already",
    items: [
      SCENE("scene_overbuilt_rows", { dim: 0.55 }),
      PK("warning"),
      Q("we're probably already at least 30% overbuilt.", SK, 360),
      T("30% OVERBUILT?", 1085, 650, { size: 60, color: red, at: "30% overbuilt" }),
    ],
  },
  {
    at: "Zitron puts it more bluntly.",
    items: [
      SCENE("scene_scissors_prices", { dim: 0.55 }),
      ZI("laughing"),
      T("TOKENS: DOWN", 1100, 200, { size: 62, color: red, at: "going down" }),
      T("GPUs: UP", 1100, 310, { size: 62, color: blue, at: "going up" }),
      Q("that doesn't seem to work well.", SZ, 560, "doesn't seem"),
    ],
  },
  {
    at: "Here's the twist. Kedrosky thinks",
    items: [
      SCENE("scene_cloud_basket", { dim: 0.55 }),
      PK("neutral"),
      T("THE TWIST", 1100, 170, { size: 80, color: blue }),
      H("Amazon may be one of the safer players, in Kedrosky's view", 1100, 270, { size: 34, at: "safer players" }),
      H("AI bundled into a basket of cloud services", 1100, 335, { size: 34, color: blue, at: "whole basket" }),
      Q("probably in the long run, good for AWS", SK, 560, "good for AWS"),
    ],
  },
  {
    at: "But he still expects huge",
    items: [
      SCENE("scene_iceberg_loss", { dim: 0.6 }),
      PK("skeptical"),
      T("HUGE IMPAIRMENTS", 1100, 250, { size: 72, color: red, at: "huge impairments" }),
      H("big write-downs along the way, he expects", 1100, 370, { size: 40, at: "write-downs" }),
    ],
  },
  {
    at: "So the bull's math says",
    items: [
      SCENE("scene_break_even_scale", { dim: 0.75 }),
      T("BULL: BREAK EVEN IN 2–3 YEARS", 800, 280, { size: 54, color: blue }),
      PROP("balance_scale", 300, 640, 200, { enter: "rise", idle: "sway", at: "2 to 3 years" }),
      T("BEAR: THAT PRICE KEEPS FALLING", 800, 410, { size: 54, color: red, at: "bear's math" }),
      PROP("price_tag", 1300, 640, 170, { enter: "drop", idle: "sway", shakeAt: "keeps falling" }),
    ],
  },
];

const S04: Beat[] = [
  { at: "Round four. How does it", part: true, items: titleArt("ROUND 4", "HOW DOES IT END?", "scene_storm_over_fab") },
  {
    at: "Kedrosky's theory is about scarcity.",
    items: [
      SCENE("scene_scarcity_waves", { dim: 0.55 }),
      PK("explaining"),
      T("3 WAVES OF SCARCITY", 1100, 180, { size: 58 }),
      PROP("surfboard", 1450, 720, 150, { enter: "slideL", idle: "bob", at: "ridden 3 waves" }),
      T("GAMING", 1100, 300, { size: 64, at: "gaming" }),
      T("CRYPTO", 1100, 390, { size: 64, at: "crypto" }),
      T("LARGE LANGUAGE MODELS", 1100, 480, { size: 54, color: red, at: "language models" }),
    ],
  },
  {
    at: "In a shortage, buyers over-order",
    items: [
      SCENE("scene_order_pile", { dim: 0.55 }),
      PK("laughing"),
      Q("I may only want 10 units, and I'm gonna order 100.", SK, 380, "only want 10"),
      PROP("order_slips", 1420, 760, 140, { enter: "drop", idle: "none", at: "order 100" }),
    ],
  },
  {
    at: "But add delays, and the",
    items: [
      SCENE("scene_paperwork_dock", { dim: 0.55 }),
      T("ADD DELAYS...", 1100, 200, { size: 72, color: red }),
      H("new know-your-customer rules for chip exports", 1100, 310, { size: 38, at: "know-your-customer" }),
      H("for one data center, he says he's hearing", 1100, 510, { size: 34, at: "hearing of" }),
      T("6+ MONTHS OF PAPERWORK", 1100, 420, { size: 56, at: "six months" }),
      PROP("forms_stack", 1150, 720, 160, { enter: "drop", idle: "none", at: "paperwork" }),
    ],
  },
  {
    at: "When chips stop being scarce,",
    items: [
      SCENE("scene_order_pile", { dim: 0.7 }),
      T("NOT SCARCE?", 800, 250, { size: 110 }),
      T("NO MORE OVER-ORDERING", 800, 420, { size: 80, color: red, at: "nobody needs" }),
    ],
  },
  {
    at: "His timeline, from reading the",
    items: [
      SCENE("scene_debt_clock", { dim: 0.55 }),
      PK("warning"),
      H("reading the debt markets:", 1085, 130, { size: 36, at: "debt markets" }),
      Q("two, three quarters at max.", SK, 340, "two, three quarters"),
      H("then maybe a wave of AI IPOs, he thinks", 1085, 580, { size: 36, at: "AI IPOs" }),
      PROP("ring_bell", 1400, 740, 130, { enter: "pop", idle: "none", shakeAt: "AI IPOs" }),
    ],
  },
  {
    at: "Zitron's prediction is about Nvidia",
    items: [
      SCENE("scene_nvidia_hq_night", { dim: 0.55 }),
      ZI("explaining"),
      T("PROMISED TO INVESTORS, HE SAYS:", 1100, 200, { size: 42 }),
      T("$670B+", 1100, 330, { size: 130, color: red, at: "670 billion" }),
      H("revenue in Nvidia's next fiscal year (from Feb 2027)", 1100, 450, { size: 34, at: "February 2027" }),
    ],
  },
  {
    at: "\"I think next year is",
    items: [
      SCENE("scene_missed_target", { dim: 0.6 }),
      ZI("warning"),
      Q("I think next year is when we finally see this company miss on earnings.", SZ, 410),
    ],
  },
  {
    at: "And when that happens, hell",
    items: [
      SCENE("scene_storm_over_fab", { dim: 0.6 }),
      ZI("furious"),
      T("\"AND WHEN THAT HAPPENS,", 1100, 260, { size: 58 }),
      T("HELL FOLLOWS.\"", 1100, 400, { size: 110, color: red, at: "hell follows" }),
      H("Zitron's prediction", 1100, 520, { size: 40 }),
    ],
  },
  {
    at: "Jassy's ending is the opposite.",
    items: [
      SCENE("scene_race_timeline", { dim: 0.6 }),
      AJ("warning"),
      T("NOT BUILDING HERE WOULD BE", 1100, 160, { size: 44, at: "not building" }),
      Q("one of the greatest mistakes in the history of the country.", SJ, 450, "greatest mistakes"),
    ],
  },
  {
    at: "His targets: about 40% revenue",
    items: [
      SCENE("scene_tower_rocket", { dim: 0.6 }),
      T("JASSY'S TARGETS", 800, 160, { size: 60, color: blue }),
      T("+40% A YEAR", 800, 300, { size: 100, at: "40% revenue" }),
      H("in both 2027 and 2028", 800, 410, { size: 46, at: "2027 and 2028" }),
      H("on a roughly $185B run rate, he says", 800, 490, { size: 42, at: "185 billion" }),
    ],
  },
  {
    at: "And in 10 to 20",
    items: [
      SCENE("scene_trillion_coins", { dim: 0.6 }),
      AJ("visionary"),
      H("AWS in 10 to 20 years, he predicts", 1085, 600, { size: 36, at: "10 to 20" }),
      Q("over a trillion dollars in annual revenue", SJ, 360, "over a trillion"),
    ],
  },
  {
    at: "So after 4 rounds, where",
    items: [
      SCENE("scene_vs_arena", { dim: 0.65 }),
      T("AFTER 4 ROUNDS...", 800, 260, { size: 90 }),
      T("WHERE DO THEY LAND?", 800, 420, { size: 90, color: blue, at: "actually land" }),
    ],
  },
];

const S05: Beat[] = [
  { at: "Where they agree.", part: true, items: titleArt("COMMON GROUND", "WHERE THEY AGREE", "scene_bridge_meet") },
  {
    at: "First, timing is the whole",
    items: [
      SCENE("scene_two_clocks", { dim: 0.55 }),
      T("1. TIMING", 1100, 180, { size: 80, color: blue }),
      PROP("wall_clock", 1150, 690, 150, { enter: "pop", idle: "none", at: "timing is" }),
      H("Jassy: money goes out years before it earns", 1100, 300, { size: 36, at: "money goes out" }),
      H("Zitron: money comes in late", 1100, 380, { size: 36, color: red, at: "coming in late" }),
      H("chips now, the bill a year later", 1100, 460, { size: 36, at: "a year later" }),
    ],
  },
  {
    at: "Second, nobody doubts people use",
    items: [
      SCENE("scene_gpu_shortage", { dim: 0.6 }),
      PK("laughing"),
      T("2. PEOPLE USE AI", 1100, 160, { size: 60, color: blue }),
      Q("I'll give you the demand all day long", SK, 420, "all day long"),
      H("Jassy: \"the demand is there\"", 1085, 680, { size: 38, at: "demand is there" }),
    ],
  },
  {
    at: "They split on whether that",
    items: [
      SCENE("scene_railroad_lines", { dim: 0.55 }),
      T("BUT DOES DEMAND PAY FOR THE BUILD?", 1100, 180, { size: 42 }),
      H("Kedrosky's warning: the railroads", 1100, 290, { size: 40, at: "railroads" }),
      T("~60% OF TRACK ABANDONED", 1100, 410, { size: 54, color: red, at: "60%" }),
      PROP("rail_section", 1150, 680, 170, { enter: "slideL", idle: "none", at: "track miles" }),
    ],
  },
  {
    at: "Third, concentration is dangerous. Talking",
    items: [
      SCENE("scene_two_towers_power", { dim: 0.55 }),
      AJ("warning"),
      T("3. CONCENTRATION IS DANGEROUS", 1085, 100, { size: 46, color: blue }),
      Q("having all that power invested in just a couple companies is very dangerous.", SJ, 430, "having all that power"),
      H("(Jassy, on AI models)", 1085, 790, { size: 30, at: "couple companies" }),
    ],
  },
  {
    at: "Zitron's whole case is that",
    items: [
      SCENE("scene_five_customers", { dim: 0.6 }),
      ZI("skeptical"),
      T("ZITRON'S CASE:", 1100, 220, { size: 66, color: red }),
      H("Nvidia leans on a few giant buyers", 1100, 340, { size: 42, at: "few giant buyers" }),
    ],
  },
  {
    at: "Here's the scorecard. The Amazon",
    items: [
      SCENE("scene_scoreboard", { dim: 0.7 }),
      T("THE SCORECARD", 800, 110, { size: 62 }),
      T("1. THE AMAZON DEAL", 800, 240, { size: 52, at: "The Amazon deal" }),
      H("chips pushed early / or chips waiting for power", 800, 320, { size: 38, at: "pushed early" }),
      PROP("delivery_truck", 300, 700, 170, { enter: "slideR", idle: "none", at: "waiting for power" }),
      T("2. THE DOT-COM ECHO", 800, 440, { size: 52, at: "The dot-com echo" }),
      H("Lucent-style vendor loans / or a $580B diverse backlog", 800, 520, { size: 38, at: "vendor financing like" }),
      PROP("contract_scroll", 1300, 700, 160, { enter: "pop", idle: "bob", at: "backlog with diversity" }),
    ],
  },
  {
    at: "The money: break even in",
    items: [
      SCENE("scene_four_rounds", { dim: 0.7 }),
      T("3. THE MONEY", 800, 200, { size: 52 }),
      H("break even in 2–3 years / or prices ~13x cheaper", 800, 280, { size: 38, at: "prices falling" }),
      T("4. THE ENDING", 800, 410, { size: 52, at: "The ending" }),
      H("hell follows / or the biggest build since the highways", 800, 490, { size: 38, at: "hell follows" }),
      PROP("trophy", 800, 700, 150, { enter: "pop", idle: "bob", at: "since the highways" }),
    ],
  },
];

const S06: Beat[] = [
  { at: "So what should you watch?", part: true, items: titleArt("WHAT TO WATCH", "4 SIGNALS", "scene_three_watch") },
  {
    at: "Nvidia's next fiscal year starts",
    items: [
      SCENE("scene_iou_mountain", { dim: 0.7 }),
      T("FROM FEB 2027:", 800, 170, { size: 56, color: blue }),
      T("1. NVIDIA'S RECEIVABLES", 800, 290, { size: 60, at: "receivables" }),
      T("2. ORACLE'S $15.7B", 800, 400, { size: 60, color: red, at: "15.7 billion" }),
    ],
  },
  {
    at: "Watch whether Amazon really spends",
    items: [
      SCENE("scene_capex_pour", { dim: 0.7 }),
      T("3. AMAZON'S SPENDING", 800, 200, { size: 56, color: blue }),
      H("and whether AWS hits +40%", 800, 290, { size: 42, at: "40% growth" }),
      PROP("bond_certificate", 800, 640, 170, { enter: "pop", idle: "bob", at: "Kedrosky's signal" }),
      T("4. THE DEBT MARKETS", 800, 400, { size: 62, color: red, at: "debt markets" }),
    ],
  },
  {
    at: "These are their views, not",
    items: [
      SCENE("scene_comments_vote", { dim: 0.7 }),
      T("THEIR VIEWS, NOT FINANCIAL ADVICE", 800, 150, { size: 46 }),
      T("NVIDIA'S DOT-COM MOMENT?", 800, 280, { size: 70, color: red, at: "dot-com moment" }),
      H("who won each round? tell us in the comments", 800, 380, { size: 42, at: "who won" }),
      T("SUBSCRIBE", 800, 560, { size: 90, color: red, at: "subscribe" }),
      O(800, 560, 280, 75, red, { at: "subscribe" }),
    ],
  },
];

export const EP23_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S05, S06 };
