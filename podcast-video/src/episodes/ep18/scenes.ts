import { Beat } from "../../board/Board";
import { H, O, PROP, T } from "../../board/dsl";
import { BARS, EXPERT, QUOTE, SCENE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 18: Ed Zitron on why the AI bubble could be worse than dot-com (RiskReversal Pod, with Dan Nathan).
// Sources: storybook/ep18/sources.md. Every view is Zitron's (or Nathan's), attributed on screen.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),
  T(name, 800, 360, { size: 96 }),
  SCENE(scene),
];
const ED = (m: "neutral" | "smug" | "worried", x = 400) => EXPERT("Ed Zitron", m, x, 400, 1, { role: "Where's Your Ed At" });
const DAN = (x = 400) => EXPERT("Dan Nathan", "neutral", x, 400, 1, { role: "RiskReversal Pod" });
const SRC = "Ed Zitron, RiskReversal Pod";

const S00: Beat[] = [
  {
    at: "This industry is built on",
    items: [
      SCENE("scene_cardboard_city", { dim: 0.6 }),
      PROP("cardboard_facade", 380, 560, 400, { enter: "rise", idle: "sway", shakeAt: "lies" }),
      T("\"BUILT ON LIES\"", 1100, 260, { size: 120, color: red }),
      H("Ed Zitron, on the AI industry", 1100, 400, { size: 48, at: "Ed Zitron" }),
    ],
  },
  {
    at: "He thinks the AI bubble",
    items: [
      SCENE("scene_fiber_vs_chips", { dim: 0.6 }),
      T("COULD BE WORSE THAN", 800, 230, { size: 96 }),
      T("DOT-COM?", 800, 360, { size: 120, color: red, at: "dot-com" }),
      H("his view: $200B of AI chips sitting in warehouses, unplugged", 800, 480, { size: 42, at: "dot-com" }),
      PROP("gpu_box", 1350, 650, 200, { enter: "drop", idle: "none", at: "dot-com" }),
    ],
  },
  {
    at: "When the dot-com bubble burst,",
    items: [
      SCENE("scene_fiber_glow", { dim: 0.6 }),
      PROP("fiber_bundle", 400, 560, 320, { enter: "rise", idle: "pulse" }),
      T("DOT-COM LEFT BEHIND", 1100, 250, { size: 76 }),
      T("FIBER", 1100, 380, { size: 150, color: blue, at: "fiber-optic" }),
      H("the pipes the internet still runs on", 1100, 500, { size: 46, at: "pipes" }),
    ],
  },
  {
    at: "So what does AI leave",
    items: [
      SCENE("scene_dusty_chips", { dim: 0.6 }),
      PROP("server_rack_dusty", 400, 570, 380, { enter: "rise", idle: "none" }),
      T("AI LEAVES BEHIND...?", 1100, 250, { size: 80 }),
      PROP("cobweb", 1380, 640, 180, { enter: "pop", idle: "sway", at: "Zitron sees" }),
      T("\"BORDERING ON NOTHING LEFT\"", 1100, 420, { size: 58, color: red, at: "bordering" }),
    ],
  },
  {
    at: "Zitron writes the newsletter",
    items: [
      SCENE("scene_newsletter_desk", { dim: 0.6 }),
      ED("neutral"),
      H("newsletter: Where's Your Ed At", 1100, 230, { size: 46, at: "Where's Your" }),
      PROP("laptop_newsletter", 1000, 470, 220, { enter: "pop", idle: "bob", at: "Where's Your" }),
      H("podcast: Better Offline", 1100, 640, { size: 46, at: "Better Offline" }),
      PROP("microphone", 1350, 470, 200, { enter: "rise", idle: "none", at: "Better Offline" }),
    ],
  },
  {
    at: "Sitting down with Dan Nathan",
    items: [
      SCENE("scene_riskreversal_studio", { dim: 0.6 }),
      ED("neutral"),
      DAN(1200),
      T("RISKREVERSAL POD", 800, 170, { size: 60, color: red, at: "RiskReversal" }),
    ],
  },
  {
    at: "he put it bluntly:",
    items: [
      SCENE("scene_fiber_vs_chips", { dim: 0.7 }),
      QUOTE("I don't think people even realize how much worse this one is than dotcom bubble.", SRC, { y: 420 }),
      PROP("fiber_bundle", 250, 730, 160, { enter: "rise", idle: "pulse", at: "how much worse" }),
      PROP("gpu_box", 1400, 230, 140, { enter: "drop", idle: "none", at: "dotcom" }),
    ],
  },
  {
    at: "These are his views,",
    items: [
      SCENE("scene_cracked_glass", { dim: 0.6 }),
      PROP("glass_pane_cracked", 400, 560, 340, { enter: "pop", idle: "none", shakeAt: "first crack" }),
      H("his views · one of the best-known AI bears", 1100, 240, { size: 42 }),
      T("3 REASONS", 1100, 360, { size: 130, color: red, at: "three reasons" }),
      T("+ THE FIRST CRACK", 1100, 490, { size: 76, at: "first crack" }),
    ],
  },
];

const S01: Beat[] = [
  { at: "Part one. What gets left", items: titleArt("PART 1", "WHAT GETS LEFT BEHIND", "scene_dusty_chips") },
  {
    at: "Zitron starts with what all",
    items: [
      SCENE("scene_datacenter_empty_lot", { dim: 0.6 }),
      H("what is all this money buying?", 800, 190, { size: 50 }),
      PROP("crane_bird", 220, 720, 180, { enter: "rise", idle: "sway", at: "In his words" }),
      T("HUNDREDS OF BILLIONS", 800, 290, { size: 80, color: red, at: "hundreds of billions" }),
      QUOTE("for a business model that doesn't work in a customer base that doesn't exist", SRC, { y: 470, at: "for a business" }),
    ],
  },
  {
    at: "He uses a housing analogy.",
    items: [
      SCENE("scene_housing_2008", { dim: 0.6 }),
      PROP("house", 400, 580, 320, { enter: "rise", idle: "none" }),
      T("2008", 1100, 250, { size: 140, at: "2008" }),
      H("houses were overpriced...", 1100, 380, { size: 50, at: "overpriced" }),
      H("...but people still lived in them", 1100, 450, { size: 50, color: blue, at: "still lived" }),
      PROP("for_sale_sign", 1350, 640, 180, { enter: "pop", idle: "sway", at: "still lived" }),
    ],
  },
  {
    at: "This, he says, \"is like",
    items: [
      SCENE("scene_closet_house", { dim: 0.65 }),
      PROP("closet_bed", 250, 720, 200, { enter: "pop", idle: "none" }),
      T("CLOSETS", 800, 200, { size: 110, color: red, at: "closets" }),
      QUOTE("is like if the housing crisis was about closets that people believed they could sleep in", SRC, { y: 470, at: "believed" }),
    ],
  },
  {
    at: "The companies paying for it",
    items: [
      SCENE("scene_vault_chips", { dim: 0.6 }),
      PROP("money_bag", 400, 560, 300, { enter: "drop", idle: "none" }),
      T("\"THE MOST CASH RICH\"", 1100, 250, { size: 72, at: "cash rich" }),
      H("businesses in the world, light on physical assets", 1100, 360, { size: 40, at: "light on" }),
      PROP("gpu_box", 1100, 560, 220, { enter: "drop", idle: "none", at: "light on" }),
    ],
  },
  {
    at: "Now, he argues, they're burdened",
    items: [
      SCENE("scene_gpu_aging", { dim: 0.72 }),
      QUOTE("hundreds of billions of dollars", SRC, { y: 420 }),
    ],
  },
  {
    at: "of commoditized chips for",
    items: [
      SCENE("scene_commodity_shelf", { dim: 0.72 }),
      QUOTE("of commoditized chips for a service that people have proven to not pay for", SRC, { y: 420 }),
    ],
  },
  {
    at: "If you want long podcasts",
    items: [
      SCENE("scene_riskreversal_studio", { dim: 0.6 }),
      T("SUBSCRIBE", 800, 330, { size: 130, color: red, at: "subscribe" }),
      H("long podcasts, explained in ten minutes", 800, 460, { size: 54, at: "ten minutes" }),
      PROP("megaphone", 800, 640, 180, { enter: "pop", idle: "pulse", at: "subscribe" }),
    ],
  },
  {
    at: "That's the contrast with dot-com.",
    items: [
      SCENE("scene_fiber_vs_chips", { dim: 0.65 }),
      T("FIBER", 400, 230, { size: 110, color: blue, at: "Fiber kept" }),
      H("kept carrying traffic for years", 400, 330, { size: 42, at: "Fiber kept" }),
      PROP("fiber_bundle", 400, 560, 240, { enter: "rise", idle: "pulse", at: "Fiber kept" }),
      T("CHIPS", 1200, 230, { size: 110, color: red, at: "Chips are different" }),
      H("a new generation every year or two", 1200, 330, { size: 42, at: "new generation" }),
      PROP("melting_chip", 1200, 560, 240, { enter: "pop", idle: "none", at: "new generation" }),
      H("useful life: hotly debated (see our Ep16)", 800, 760, { size: 38, at: "hotly debated" }),
    ],
  },
  {
    at: "To be fair, Zitron admits",
    items: [
      SCENE("scene_promise_balloon", { dim: 0.6 }),
      ED("smug"),
      T("\"GOT FURTHER THAN I EXPECTED\"", 1100, 220, { size: 54, at: "got further" }),
      H("his complaint isn't that AI is useless", 1100, 320, { size: 44, at: "useless" }),
      T("PROMISES", 1100, 440, { size: 80, color: blue, at: "promises" }),
      T("vs OUTCOMES", 1100, 540, { size: 80, color: red, at: "outcomes" }),
      H("and the price being paid", 1100, 640, { size: 44, at: "price" }),
    ],
  },
];

const S02: Beat[] = [
  { at: "Part two. Where the risk", items: titleArt("PART 2", "WHERE THE RISK IS HIDING", "scene_glass_vs_fog") },
  {
    at: "Dan Nathan, who started at",
    items: [
      SCENE("scene_ipo_bell_1999", { dim: 0.65 }),
      DAN(),
      H("hedge fund, late 1990s", 1100, 220, { size: 46, at: "late nineties" }),
      T("VC WAS SMALL", 1100, 330, { size: 90, at: "venture capital was small" }),
      H("the companies that blew up were public", 1100, 440, { size: 44, color: red, at: "were public" }),
    ],
  },
  {
    at: "Yahoo, he said, \"was public",
    items: [
      SCENE("scene_dotcom_1999", { dim: 0.6 }),
      PROP("brass_bell", 400, 560, 320, { enter: "drop", idle: "sway" }),
      T("YAHOO", 1100, 240, { size: 120 }),
      T("\"PUBLIC A YEAR AFTER IT WAS FORMED\"", 1100, 360, { size: 46, color: blue, at: "a year after" }),
      H("when those stocks crashed, everyone could see it", 1100, 480, { size: 42, at: "everyone could see" }),
    ],
  },
  {
    at: "Zitron picked that up.",
    items: [
      SCENE("scene_bill_signing", { dim: 0.6 }),
      PROP("fountain_pen", 400, 580, 300, { enter: "slideL", idle: "none" }),
      T("2012: JOBS ACT", 1100, 250, { size: 90, color: red, at: "JOBS Act" }),
      H("companies could stay private much longer", 1100, 370, { size: 44, at: "stay private" }),
      H("without reporting like public ones", 1100, 440, { size: 44, at: "without reporting" }),
    ],
  },
  {
    at: "His view: valuations now get",
    items: [
      SCENE("scene_private_tower", { dim: 0.6 }),
      PROP("bicycle_pump", 400, 570, 340, { enter: "rise", idle: "bob" }),
      T("PUMPED IN PRIVATE", 1100, 260, { size: 80, color: red, at: "pumped" }),
      T("\"AN EXIT LIQUIDITY DUMP\"", 1100, 400, { size: 62, at: "exit liquidity" }),
    ],
  },
  {
    at: "How big is that private",
    items: [
      SCENE("scene_wrapper_boxes", { dim: 0.65 }),
      T("$600-700B", 800, 240, { size: 140, color: red, at: "six hundred" }),
      H("of venture money into AI startups (his estimate)", 800, 370, { size: 44, at: "venture money" }),
      PROP("gift_box", 800, 580, 260, { enter: "pop", idle: "bob", at: "wrappers" }),
      H("\"wrappers\" for OpenAI and Anthropic", 800, 760, { size: 42, at: "wrappers" }),
    ],
  },
  {
    at: "Here's why that matters.",
    items: [
      SCENE("scene_credits_pile", { dim: 0.65 }),
      H("a large share of the labs' revenue", 600, 230, { size: 44, at: "large share" }),
      T("A SMALL SLICE", 600, 340, { size: 90, color: red, at: "small slice" }),
      H("of customers, many of them venture-backed startups", 600, 450, { size: 40, at: "venture-backed" }),
      PROP("token_pile", 1300, 600, 300, { enter: "rise", idle: "bob", at: "venture-backed" }),
    ],
  },
  {
    at: "Those startups, he says, often",
    items: [
      SCENE("scene_token_meter", { dim: 0.72 }),
      H("they often lose money on their own users", 800, 190, { size: 46, at: "lose money" }),
      T("$200 / MONTH", 400, 320, { size: 80, color: blue, at: "two hundred" }),
      PROP("dollar_coin_stack_small", 400, 560, 200, { enter: "pop", idle: "none", at: "two hundred" }),
      T("$1,000 OF CREDITS", 1180, 320, { size: 80, color: red, at: "a thousand" }),
      PROP("token_pile", 1180, 580, 300, { enter: "rise", idle: "bob", at: "a thousand" }),
    ],
  },
  {
    at: "So when a startup dies,",
    items: [
      SCENE("scene_startup_dominos", { dim: 0.6 }),
      PROP("domino", 400, 570, 320, { enter: "rise", idle: "none", shakeAt: "dies" }),
      T("STARTUP DIES", 1100, 250, { size: 100, color: red, at: "dies" }),
      H("an AI lab loses a paying customer too", 1100, 370, { size: 44, at: "loses a paying" }),
    ],
  },
  {
    at: "Dot-com losses sat in public",
    items: [
      SCENE("scene_glass_vs_fog", { dim: 0.65 }),
      H("dot-com: losses in public stocks everyone could watch", 800, 190, { size: 42 }),
      PROP("magnifying_glass", 300, 600, 180, { enter: "pop", idle: "sway", at: "could watch" }),
      PROP("padlock_closed", 1300, 600, 170, { enter: "pop", idle: "none", at: "Nathan's point" }),
      T("\"POCKETS OF RISK\"", 800, 310, { size: 96, color: red, at: "pockets of risk" }),
      H("private markets · private credit (Dan Nathan)", 800, 420, { size: 44, at: "private credit" }),
      PROP("fog_cloud", 800, 620, 320, { enter: "rise", idle: "float", at: "harder to see" }),
    ],
  },
];

const S03: Beat[] = [
  { at: "Part three. Everyone is leaning", items: [...titleArt("PART 3", "THE SAME TWO CUSTOMERS", "scene_two_pillars"), PROP("cracked_pillar", 800, 640, 220, { enter: "rise", idle: "none", at: "two customers" })] },
  {
    at: "Zitron's sharpest point is about",
    items: [
      SCENE("scene_two_pillars", { dim: 0.65 }),
      T("CONCENTRATION", 800, 190, { size: 90, at: "concentration" }),
      H("Google · Microsoft · Amazon · Oracle", 800, 290, { size: 46, at: "Google" }),
      PROP("arrow_up", 1420, 300, 130, { enter: "rise", idle: "pulse", at: "only part" }),
      T("ONLY CLOUD IS ACCELERATING", 800, 390, { size: 64, color: blue, at: "accelerating" }),
      T("INSIDE CLOUD: AI", 800, 490, { size: 64, color: red, at: "Inside cloud" }),
      PROP("cracked_pillar", 800, 700, 220, { enter: "rise", idle: "none", at: "Inside cloud" }),
    ],
  },
  {
    at: "And the biggest AI customers",
    items: [
      SCENE("scene_money_loop_cloud", { dim: 0.72 }),
      T("ANTHROPIC + OPENAI", 800, 190, { size: 64, color: red, at: "Anthropic and OpenAI" }),
      QUOTE("who can only afford to pay them as long as they get money", SRC, { y: 440, at: "who can only" }),
    ],
  },
  {
    at: "much of which has come",
    items: [
      SCENE("scene_circular_money", { dim: 0.72 }),
      QUOTE("much of which has come from the very companies they're renting from", SRC, { y: 440 }),
    ],
  },
  {
    at: "Take OpenAI. By Zitron's count,",
    items: [
      SCENE("scene_pitch_empty_chairs", { dim: 0.72 }),
      BARS("OpenAI money raised (per Zitron)", [
        { label: "2025", value: 40, text: "~$40B", at: "forty billion" },
        { label: "March 2026", value: 122, text: "$122B", hi: true, at: "twenty-two billion" },
      ]),
      T("$865B VALUATION", 800, 790, { size: 64, color: red, at: "sixty-five" }),
    ],
  },
  {
    at: "Now, according to reports he",
    items: [
      SCENE("scene_pitch_empty_chairs", { dim: 0.6 }),
      PROP("office_chair_empty", 400, 580, 300, { enter: "slideL", idle: "none" }),
      H("struggling to raise, per reports he cites", 1100, 220, { size: 42, at: "struggling" }),
      T("AT ~$1.2T", 1100, 320, { size: 96, at: "one point two" }),
      T("$750B", 1100, 460, { size: 130, color: red, at: "seven hundred fifty" }),
      H("of commitments by the end of 2030", 1100, 570, { size: 44, at: "end of 2030" }),
    ],
  },
  {
    at: "Oracle has the most riding",
    items: [
      SCENE("scene_long_contract", { dim: 0.6 }),
      PROP("contract_scroll", 400, 570, 340, { enter: "rise", idle: "sway" }),
      T("ORACLE", 1100, 240, { size: 120 }),
      T("$300B · 5 YEARS", 1100, 370, { size: 90, color: red, at: "three hundred billion" }),
      H("contract with OpenAI, as Zitron describes it", 1100, 480, { size: 42, at: "contract with OpenAI" }),
    ],
  },
  {
    at: "One flagship campus, Stargate Abilene",
    items: [
      SCENE("scene_desert_campus", { dim: 0.7 }),
      H("Stargate Abilene, Texas", 800, 180, { size: 50, at: "Texas" }),
      BARS("one campus, per Zitron's math", [
        { label: "revenue a year", value: 10.5, text: "$10-11B", at: "ten to eleven" },
        { label: "cost", value: 70, text: "~$70B", hi: true, at: "seventy billion" },
      ]),
      PROP("tumbleweed", 1400, 760, 140, { enter: "slideL", idle: "spin", at: "seventy billion" }),
    ],
  },
  {
    at: "Oracle's stock, Nathan noted, is",
    items: [
      SCENE("scene_stair_down", { dim: 0.6 }),
      DAN(),
      H("Oracle stock, per Dan Nathan", 1100, 220, { size: 44 }),
      T("~$100", 1100, 340, { size: 140, color: red, at: "a hundred dollars" }),
      H("down from about $350", 1100, 470, { size: 50, at: "three hundred fifty" }),
      PROP("arrow_down", 1350, 620, 160, { enter: "slideR", idle: "pulse", at: "three hundred fifty" }),
    ],
  },
  {
    at: "Zitron's conclusion: OpenAI, as it",
    items: [
      SCENE("scene_cracked_glass", { dim: 0.65 }),
      ED("smug"),
      T("\"NOT TENABLE\"", 1100, 260, { size: 120, color: red, at: "not tenable" }),
      H("his opinion", 1100, 390, { size: 50, at: "his opinion" }),
      H("OpenAI and its investors see it differently", 1100, 460, { size: 42, color: blue, at: "see it differently" }),
    ],
  },
];

const S04: Beat[] = [
  { at: "Then there's the bill that", part: true, items: titleArt("PART 4", "THE HIDDEN BILL", "scene_anvil_overhead") } as Beat,
  {
    at: "When a company buys chips,",
    items: [
      SCENE("scene_chips_melting", { dim: 0.6 }),
      PROP("melting_chip", 400, 570, 320, { enter: "pop", idle: "none" }),
      H("the cost hits profits slowly", 1100, 250, { size: 46, at: "hits profits" }),
      T("DEPRECIATION", 1100, 360, { size: 100, at: "depreciation" }),
      H("once the chips are actually in use", 1100, 440, { size: 46, at: "in use" }),
    ],
  },
  {
    at: "Zitron says he worked out",
    items: [
      SCENE("scene_cost_stairs", { dim: 0.72 }),
      PROP("calendar_pages", 1380, 640, 200, { enter: "pop", idle: "bob", at: "by 2030" }),
      T("~$600B", 800, 250, { size: 160, color: red, at: "six hundred" }),
      H("of depreciation charges by 2030", 800, 390, { size: 48, at: "depreciation charges" }),
      H("big hyperscalers + Oracle + SpaceX", 800, 470, { size: 44, at: "Oracle and SpaceX" }),
      H("his own estimate, from current spending plans", 800, 560, { size: 38, color: blue, at: "own estimate" }),
    ],
  },
  {
    at: "The catch, he says: \"most",
    items: [
      SCENE("scene_warehouse_boxes", { dim: 0.65 }),
      PROP("gpu_box", 400, 600, 300, { enter: "drop", idle: "none" }),
      T("\"HAVEN'T STARTED DEPRECIATING\"", 1100, 230, { size: 50, at: "haven't started" }),
      PROP("forklift", 1400, 690, 160, { enter: "slideR", idle: "none", at: "balance sheets" }),
      T("~$200B OF GPUs", 1100, 360, { size: 86, color: red, at: "two hundred billion" }),
      H("\"sitting in warehouses, uninstalled, unpowered\"", 1100, 470, { size: 40, at: "sitting in warehouses" }),
      PROP("power_plug", 1400, 680, 170, { enter: "slideR", idle: "none", at: "unpowered" }),
    ],
  },
  {
    at: "He calls it \"a giant",
    items: [
      SCENE("scene_anvil_overhead", { dim: 0.6 }),
      PROP("anvil", 400, 330, 300, { enter: "drop", idle: "sway" }),
      PROP("rope_frayed", 400, 140, 160, { enter: "pop", idle: "sway" }),
      T("\"A GIANT ANVIL\"", 1100, 260, { size: 100, color: red, at: "anvil" }),
      H("over their heads", 1100, 380, { size: 50, at: "over their heads" }),
      T("3 WAYS IT PLAYS OUT", 1100, 500, { size: 66, at: "three ways" }),
    ],
  },
  {
    at: "One, everything works, and they",
    items: [
      SCENE("scene_three_roads", { dim: 0.65 }),
      T("1. IT WORKS", 330, 220, { size: 60, color: blue }),
      PROP("money_bag", 330, 470, 200, { enter: "pop", idle: "bob", at: "print money" }),
      T("2. SLOW BLEED", 800, 220, { size: 60, at: "slow bleed" }),
      PROP("wall_clock", 800, 470, 200, { enter: "pop", idle: "spin", at: "quarter after quarter" }),
      T("3. RIP IT OFF", 1270, 220, { size: 60, color: red, at: "rip off" }),
      PROP("band_aid", 1270, 470, 220, { enter: "slideR", idle: "none", at: "tens of billions" }),
    ],
  },
  {
    at: "And who will use all",
    items: [
      SCENE("scene_empty_market", { dim: 0.6 }),
      T("WHO USES ALL THAT COMPUTE?", 800, 220, { size: 76 }),
      H("he spent a year looking for big buyers", 800, 330, { size: 46, at: "spent a year" }),
      H("beyond OpenAI and Anthropic", 800, 400, { size: 46, color: red, at: "beyond OpenAI" }),
      PROP("magnifying_glass", 800, 600, 260, { enter: "pop", idle: "sway", at: "beyond OpenAI" }),
    ],
  },
  {
    at: "Apart from a handful, like",
    items: [
      SCENE("scene_magnifier_docs", { dim: 0.72 }),
      H("a handful: Meta, Cognition, Perplexity", 800, 200, { size: 46, at: "Meta" }),
      PROP("magnifying_glass", 250, 730, 150, { enter: "pop", idle: "sway", at: "Perplexity" }),
      QUOTE("literally cannot find anyone who's spending more than 30 million across five years", SRC, { y: 450, at: "literally cannot" }),
    ],
  },
  {
    at: "His comparison: it's like a",
    items: [
      SCENE("scene_sold_no_buyers", { dim: 0.6 }),
      PROP("for_sale_sign", 400, 580, 300, { enter: "rise", idle: "sway" }),
      T("HOUSES SOLD...", 1100, 260, { size: 90, at: "houses were sold" }),
      T("\"YOU CAN'T FIND WHO BOUGHT THEM\"", 1100, 390, { size: 48, color: red, at: "find who bought" }),
    ],
  },
];

const S05: Beat[] = [
  { at: "So could Washington step in?", part: true, items: titleArt("PART 5", "CAN A BAILOUT FIX IT?", "scene_white_house_chip") } as Beat,
  {
    at: "On the day they recorded,",
    items: [
      SCENE("scene_white_house_chip", { dim: 0.6 }),
      DAN(),
      T("A BAILOUT?", 1100, 220, { size: 100, color: red }),
      H("the day they recorded, per Dan Nathan:", 1100, 330, { size: 42, at: "recorded" }),
      T("TRUMP + A STAKE IN NVIDIA?", 1100, 430, { size: 60, at: "stake in NVIDIA" }),
      PROP("ai_chip", 1100, 620, 180, { enter: "pop", idle: "pulse", at: "stake in NVIDIA" }),
    ],
  },
  {
    at: "Zitron isn't impressed.",
    items: [
      SCENE("scene_database_lifeboat", { dim: 0.6 }),
      ED("smug"),
      H("the government might protect Oracle's database business", 1100, 230, { size: 38, at: "database" }),
      PROP("database_drum", 1100, 440, 200, { enter: "rise", idle: "bob", at: "essential" }),
      T("BUT THE REST?", 1100, 640, { size: 90, color: red, at: "the rest" }),
    ],
  },
  {
    at: "Is Trump going to pay",
    items: [
      SCENE("scene_lifeboat_one", { dim: 0.65 }),
      T("\"IS TRUMP GOING TO PAY OFF COREWEAVE?\"", 800, 220, { size: 56 }),
      T(">$1.4T", 800, 380, { size: 150, color: red, at: "1.4 trillion" }),
      H("in commitments: Anthropic + OpenAI, by his count", 800, 500, { size: 42, at: "commitments" }),
      PROP("lifeboat", 800, 680, 220, { enter: "rise", idle: "bob", at: "commitments" }),
    ],
  },
  {
    at: "That's why he calls it",
    items: [
      SCENE("scene_mind_bubble", { dim: 0.6 }),
      PROP("soap_bubble_head", 400, 500, 360, { enter: "pop", idle: "float" }),
      T("\"A PSYCHOLOGICAL BUBBLE\"", 1100, 250, { size: 64, color: red, at: "psychological" }),
      H("a bailout can hand out money", 1100, 370, { size: 46, at: "hand out money" }),
      H("it can't create the customers", 1100, 440, { size: 46, color: blue, at: "create the customers" }),
    ],
  },
  {
    at: "In his words, it's \"a",
    items: [
      SCENE("scene_glass_wall_wave", { dim: 0.72 }),
      PROP("wave", 250, 720, 200, { enter: "rise", idle: "sway" }),
      QUOTE("band-aid on the side of a small glass wall against the ocean", SRC, { y: 420, at: "band-aid" }),
    ],
  },
  {
    at: "Or, more simply: \"you can't",
    items: [
      SCENE("scene_mind_bubble", { dim: 0.7 }),
      ED("worried"),
      T("\"YOU CAN'T BAIL OUT", 1100, 280, { size: 72 }),
      T("THE PSYCHOLOGY\"", 1100, 390, { size: 72, color: red, at: "psychology" }),
    ],
  },
];

const S06: Beat[] = [
  { at: "So what breaks first?", part: true, items: titleArt("PART 6", "WHAT BREAKS FIRST?", "scene_cracked_glass") } as Beat,
  {
    at: "Zitron doesn't think it needs",
    items: [
      SCENE("scene_bounced_check", { dim: 0.6 }),
      PROP("cheque", 400, 560, 320, { enter: "pop", idle: "bob", shakeAt: "bounce" }),
      H("it doesn't need to be dramatic", 1100, 200, { size: 44, at: "dramatic" }),
      T("\"A CHECK IS GOING TO BOUNCE\"", 1100, 310, { size: 56, color: red, at: "check is going" }),
      H("\"and that will be what scares people\"", 1100, 420, { size: 42, at: "scares people" }),
      H("his guess: OpenAI struggling to pay Oracle", 1100, 510, { size: 42, color: blue, at: "pay Oracle" }),
    ],
  },
  {
    at: "He's also watching the neoclouds,",
    items: [
      SCENE("scene_neocloud_dominos", { dim: 0.65 }),
      T("NEOCLOUDS", 800, 220, { size: 120 }),
      H("companies like CoreWeave that rent out AI chips", 800, 340, { size: 44, at: "CoreWeave" }),
      H("some of their debt already trades like junk", 800, 410, { size: 44, color: red, at: "junk" }),
      PROP("barometer", 800, 610, 220, { enter: "pop", idle: "sway", at: "barometer" }),
    ],
  },
  {
    at: "Lenders already want a big",
    items: [
      SCENE("scene_cosign", { dim: 0.6 }),
      PROP("fountain_pen", 400, 580, 260, { enter: "slideL", idle: "none" }),
      T("CO-SIGNED", 1100, 250, { size: 100, at: "co-sign" }),
      T("\"LIKE A STUDENT LOAN\"", 1100, 370, { size: 64, color: red, at: "student loan" }),
      H("if one fails, data center lending dries up", 1100, 480, { size: 42, at: "dries up" }),
    ],
  },
  {
    at: "The third trigger is a",
    items: [
      SCENE("scene_herd_running", { dim: 0.6 }),
      PROP("sheep_suit", 400, 570, 320, { enter: "slideL", idle: "bob" }),
      T("STARTUP COLLAPSE", 1100, 240, { size: 80, color: red, at: "collapsing" }),
      H("VCs are herd animals, he says", 1100, 350, { size: 46, at: "herd animals" }),
      H("one dies, the rest pull back", 1100, 420, { size: 46, at: "pull back" }),
    ],
  },
  {
    at: "His timing? \"I think the",
    items: [
      SCENE("scene_spinning_clock", { dim: 0.6 }),
      PROP("calendar_pages", 400, 570, 300, { enter: "pop", idle: "bob" }),
      T("\"FIRST HALF OF NEXT YEAR\"", 1100, 240, { size: 58, at: "first half" }),
      T("2027", 1100, 370, { size: 150, color: red, at: "2027" }),
      H("though the fallout could take years", 1100, 500, { size: 44, at: "take years" }),
    ],
  },
  {
    at: "And he's honest about his",
    items: [
      SCENE("scene_hourglass_puts", { dim: 0.7 }),
      ED("smug"),
      T("\"COMPLETELY WRONG ON THE TIMING\"", 1100, 250, { size: 50, at: "completely wrong" }),
      H("his biggest mistake:", 1100, 360, { size: 46, at: "biggest mistake" }),
      T("\"BELIEVING ANYONE WAS RATIONAL\"", 1100, 460, { size: 50, color: red, at: "anyone was rational" }),
    ],
  },
  {
    at: "Not everyone sees it his",
    items: [
      SCENE("scene_phone_helper", { dim: 0.6 }),
      DAN(),
      H("even Dan Nathan, who shares many of his worries", 1100, 220, { size: 38, at: "shares many" }),
      T("\"I USE IT 25 TIMES A DAY\"", 1100, 330, { size: 58, color: blue, at: "25 times" }),
      PROP("chat_bubbles", 1300, 640, 180, { enter: "pop", idle: "bob", at: "loves it" }),
      H("big tech keeps spending: it believes demand is real", 1100, 450, { size: 38, at: "demand is real" }),
    ],
  },
  {
    at: "Zitron says he doesn't have",
    items: [
      SCENE("scene_open_book_charts", { dim: 0.65 }),
      ED("neutral"),
      H("no money in the markets, he says", 1100, 220, { size: 44, at: "money in the markets" }),
      T("\"BUILT ON LIES\"", 1100, 330, { size: 90, color: red, at: "built on lies" }),
      H("\"the financial systems are not impossible to understand\"", 1100, 450, { size: 34, at: "not impossible" }),
    ],
  },
  {
    at: "So, is AI worse than",
    items: [
      SCENE("scene_final_fork", { dim: 0.65 }),
      T("WORSE THAN DOT-COM?", 800, 210, { size: 90 }),
      H("if he's right: dot-com left the internet's pipes...", 800, 300, { size: 42, at: "pipes" }),
      H("...and this one leaves warehouses of chips nobody needs", 800, 370, { size: 42, color: red, at: "warehouses" }),
      PROP("gpu_box", 450, 620, 200, { enter: "drop", idle: "none", at: "warehouses" }),
      H("if he's wrong: the next fiber", 800, 450, { size: 44, color: blue, at: "next fiber" }),
      PROP("fiber_bundle", 1150, 620, 200, { enter: "rise", idle: "pulse", at: "next fiber" }),
    ],
  },
  {
    at: "Either way, you now know",
    items: [
      SCENE("scene_three_roads", { dim: 0.7 }),
      T("WHAT TO WATCH", 800, 190, { size: 76 }),
      T("THE CHECKS", 800, 310, { size: 76, at: "the checks" }),
      T("THE NEOCLOUDS", 800, 420, { size: 76, at: "the neoclouds" }),
      T("THE STARTUPS", 800, 530, { size: 76, color: red, at: "the startups" }),
      PROP("red_alarm", 1350, 640, 180, { enter: "pop", idle: "pulse", at: "the startups" }),
    ],
  },
  {
    at: "This isn't financial advice.",
    items: [
      SCENE("scene_final_fork", { dim: 0.6 }),
      T("NOT FINANCIAL ADVICE", 800, 280, { size: 84, color: red }),
      H("full episode linked below", 800, 400, { size: 50, at: "Thanks" }),
      T("SUBSCRIBE", 800, 790, { size: 80, at: "Thanks" }),
      O(800, 790, 240, 70, red, { at: "Thanks" }),
    ],
  },
];

export const EP18_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S05, S06 };
