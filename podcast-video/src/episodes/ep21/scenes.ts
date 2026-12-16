import { Beat } from "../../board/Board";
import { H, O, PROP, T } from "../../board/dsl";
import { BARS, EXPERT, Mood, QUOTE, SCENE, TIMELINE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 21: Dario Amodei, TIME's 2026 Person of the Year, from his 60 Minutes extended interview
// with Ross Douthat. Sources: storybook/ep21/sources.md. Every view is attributed on screen.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),
  T(name, 800, 360, { size: 84 }),
  SCENE(scene),
];
const DA = (m: Mood, x = 400, at?: string) => EXPERT("Dario Amodei", m, x, 400, 1, { role: "CEO · Anthropic", at });
const RD = (m: Mood, x = 400, at?: string) => EXPERT("Ross Douthat", m, x, 400, 1, { role: "Interviewer · 60 Minutes", at });
const CW = (m: Mood, x = 400, at?: string) => EXPERT("Cathie Wood", m, x, 400, 1, { role: "ARK Invest", at });
const ZI = (m: Mood, x = 1200, at?: string) => EXPERT("Ed Zitron", m, x, 400, 1, { role: "The Tech Report", at });
const JH = (m: Mood, x = 1200, at?: string) => EXPERT("Jensen Huang", m, x, 400, 0.9, { role: "CEO · Nvidia", at });
const TR = (m: Mood, x = 1200, at?: string) => EXPERT("Donald Trump", m, x, 400, 1, { role: "President", at });
const SD = "Dario Amodei, 60 Minutes";

const S00: Beat[] = [
  {
    at: "\"We don't know how they",
    items: [
      SCENE("scene_glowing_black_box", { dim: 0.6 }),
      DA("serious"),
      QUOTE("We don't know how they work.", SD, { x: 980, y: 300 }),
      T("THE MAN WHO FEARS HIS OWN AI", 1100, 560, { size: 52, color: red, at: "his own AI" }),
    ],
  },
  {
    at: "He just took Anthropic public",
    items: [
      SCENE("scene_ipo_confetti", { dim: 0.6 }),
      T("LARGEST IPO EVER", 1100, 220, { size: 80, at: "largest IPO" }),
      H("per Reuters", 1100, 320, { size: 40, at: "largest IPO" }),
      PROP("magazine_cover_frame", 1450, 600, 220, { enter: "pop", idle: "bob", at: "TIME has named" }),
      T("TIME PERSON OF THE YEAR", 1050, 470, { size: 56, color: red, at: "Person of the Year" }),
    ],
  },
  {
    at: "In an 81-minute extended interview",
    items: [
      SCENE("scene_tv_studio_interview", { dim: 0.65 }),
      T("81 MINUTES · 60 MINUTES", 800, 150, { size: 62 }),
      H("models too dangerous to release?", 800, 300, { size: 50, at: "too dangerous" }),
      T("\"NO, NO.\"", 800, 470, { size: 120, color: red, at: "His answer" }),
    ],
  },
  {
    at: "Yet one day after he",
    items: [
      SCENE("scene_rogue_model_glass", { dim: 0.6 }),
      T("ONE DAY LATER", 1100, 170, { size: 70 }),
      H("his own company's report:", 1100, 270, { size: 40, at: "published a report" }),
      H("safeguards might not catch", 1100, 350, { size: 46, at: "might not catch" }),
      T("MODEL 7", 1100, 470, { size: 110, color: red, at: "Model 7" }),
      H("if it tried to go rogue", 1100, 580, { size: 44, at: "go rogue" }),
    ],
  },
  {
    at: "So why him, what does",
    items: [
      SCENE("scene_three_dials", { dim: 0.72 }),
      T("1. WHY HIM?", 800, 200, { size: 60, at: "why him" }),
      T("2. WHAT HE BELIEVES", 800, 300, { size: 60, at: "actually believe" }),
      T("3. WHAT HE WANTS FROM WASHINGTON", 800, 400, { size: 56, at: "Washington" }),
      H("+ the question he couldn't fully answer", 800, 540, { size: 46, color: red, at: "couldn't fully answer" }),
    ],
  },
];

const S01: Beat[] = [
  { at: "Part one. Why Dario Amodei?", part: true, items: titleArt("PART 1", "WHY DARIO AMODEI?", "scene_magazine_cover_wall") },
  {
    at: "TIME announced its pick on",
    items: [
      SCENE("scene_time_newsroom", { dim: 0.6 }),
      T("DECEMBER 10", 1100, 200, { size: 80, at: "December 10" }),
      H("pioneering a new form of intelligence", 1100, 320, { size: 40, at: "pioneering" }),
      H("and leading the race to build it", 1100, 390, { size: 40, at: "leading the race" }),
    ],
  },
  {
    at: "The timing is no accident.",
    items: [
      SCENE("scene_ipo_confetti_b", { dim: 0.65 }),
      T("NO ACCIDENT", 1100, 130, { size: 56, at: "no accident" }),
      PROP("ring_bell", 1450, 560, 150, { enter: "pop", idle: "none", at: "In November" }),
      T("$81 BILLION IPO", 1100, 230, { size: 86, at: "$81 billion" }),
      H("biggest ever, by Reuters' count", 1100, 340, { size: 42, at: "biggest ever" }),
    ],
  },
  {
    at: "It's the second year in",
    items: [
      SCENE("scene_two_year_covers", { dim: 0.6 }),
      TIMELINE("AI on TIME's cover", [
        { label: "2025", text: "\"Architects of AI\" (a group)", at: "In 2025" },
        { label: "2026", text: "Dario Amodei, alone", hi: true, at: "stands alone" },
      ]),
    ],
  },
  {
    at: "TIME stresses that this is",
    items: [
      SCENE("scene_not_a_trophy", { dim: 0.65 }),
      T("NOT AN AWARD", 1100, 220, { size: 90, color: red, at: "not an award" }),
      H("whoever shaped the year most", 1100, 340, { size: 44, at: "shaped the year" }),
      T("FOR GOOD OR ILL", 1100, 450, { size: 64, at: "good or ill" }),
    ],
  },
  {
    at: "There's also a detail Reuters",
    items: [
      SCENE("scene_owner_disclosure", { dim: 0.6 }),
      T("DISCLOSURE", 1100, 170, { size: 70 }),
      H("TIME owner: Marc Benioff", 1100, 270, { size: 44, at: "Marc Benioff" }),
      H("his venture arm invests in Anthropic", 1100, 340, { size: 40, at: "invests in Anthropic" }),
      T("~1,100 WORDS IN", 1100, 460, { size: 62, color: red, at: "1,100 words" }),
      H("nothing shows it changed the pick", 1100, 570, { size: 40, at: "changed the pick" }),
    ],
  },
  {
    at: "So who is he? A",
    items: [
      SCENE("scene_physics_chalkboard", { dim: 0.6 }),
      DA("neutral"),
      T("A PHYSICIST", 1100, 220, { size: 84, at: "A physicist" }),
      H("not a startup kid", 1100, 320, { size: 44, at: "startup kid" }),
    ],
  },
  {
    at: "In 2020, he left OpenAI",
    items: [
      SCENE("scene_door_leaving_lab", { dim: 0.6 }),
      T("2020: LEFT OPENAI", 1100, 200, { size: 70, at: "left OpenAI" }),
      H("with his sister Daniela", 1100, 300, { size: 44, at: "sister Daniela" }),
      T("FOUNDED ANTHROPIC", 1100, 420, { size: 62, color: red, at: "to found Anthropic" }),
    ],
  },
  {
    at: "And he says the 7",
    items: [
      SCENE("scene_equity_pledge", { dim: 0.7 }),
      T("7 CO-FOUNDERS", 800, 200, { size: 80, at: "7 co-founders" }),
      T("PLEDGED 80% OF THEIR EQUITY", 800, 330, { size: 62, color: red, at: "80%" }),
      H("to give away, he says", 800, 430, { size: 42, at: "give away" }),
    ],
  },
  {
    at: "If you want the AI",
    items: [
      SCENE("scene_tv_studio_interview", { dim: 0.7 }),
      T("THE AI MONEY STORY, EVERY WEEK", 800, 220, { size: 58 }),
      T("SUBSCRIBE", 800, 380, { size: 100, color: red, at: "subscribe" }),
      O(800, 380, 300, 80, red, { at: "subscribe" }),
      H("it's free", 800, 480, { size: 44, at: "free" }),
      H("now: what he told 60 Minutes", 800, 600, { size: 42, at: "what he told" }),
    ],
  },
];

const S02: Beat[] = [
  { at: "Part two. \"We don't know", part: true, items: titleArt("PART 2", "\"WE DON'T KNOW HOW THEY WORK.\"", "scene_glowing_black_box") },
  {
    at: "Here's the line that made",
    items: [
      SCENE("scene_plant_vs_bridge", { dim: 0.6 }),
      DA("explaining"),
      H("self-organizing, from huge amounts of data", 1100, 170, { size: 38, at: "self-organizing" }),
      QUOTE("a little bit more like growing a plant than it is like designing a bridge", SD, { x: 980, y: 380, at: "a little bit more" }),
      PROP("plant_pot_wires", 1200, 640, 150, { enter: "rise", idle: "bob", at: "growing a plant" }),
      PROP("bridge_blueprint", 1450, 640, 150, { enter: "pop", idle: "none", at: "designing a bridge" }),
    ],
  },
  {
    at: "And the recipe is simple.",
    items: [
      SCENE("scene_simple_recipe", { dim: 0.6 }),
      RD("curious", 400, "Ross Douthat"),
      H("read back one of his essays", 1100, 110, { size: 36, at: "his essays" }),
      T("THE FORMULA IS SIMPLE", 1100, 200, { size: 62, at: "incredibly simple" }),
      H("and probably inevitable", 1100, 300, { size: 44, at: "probably inevitable" }),
      T("SIMPLE ≠ EASY", 1100, 430, { size: 80, color: red, at: "simple doesn't mean easy" }),
      H("chips + data", 1100, 540, { size: 44, at: "chips and data" }),
    ],
  },
  {
    at: "But once you know the",
    items: [
      SCENE("scene_inevitable_road", { dim: 0.6 }),
      DA("serious"),
      QUOTE("someone in the world is going to do it", SD, { x: 980, y: 340 }),
    ],
  },
  {
    at: "So why build it? His",
    items: [
      SCENE("scene_hospital_window", { dim: 0.6 }),
      DA("sad"),
      T("WHY BUILD IT?", 1100, 200, { size: 74 }),
      H("his father died in 2007", 1100, 320, { size: 46, at: "died in 2007" }),
      H("after years of illness, including hepatitis C", 1100, 400, { size: 38, at: "hepatitis C" }),
    ],
  },
  {
    at: "The treatments then had a",
    items: [
      SCENE("scene_cure_rate_vials", { dim: 0.65 }),
      BARS("Hepatitis C cure rate, per Amodei (%)", [
        { label: "Then", value: 50, at: "like 50%" },
        { label: "A few years later", value: 97, text: "95-98%", hi: true, at: "95% to 98%" },
      ], { unit: "%" }),
    ],
  },
  {
    at: "\"The pace of medical progress,",
    items: [
      SCENE("scene_dna_cost_drop", { dim: 0.65 }),
      DA("thoughtful"),
      QUOTE("The pace of medical progress, it really matters", SD, { x: 980, y: 340 }),
    ],
  },
  {
    at: "Now he says his models",
    items: [
      SCENE("scene_genome_lab", { dim: 0.6 }),
      T("FINALLY GOOD ENOUGH TO HELP", 1050, 180, { size: 56 }),
      T("50 TO 100 PEOPLE", 1050, 320, { size: 74, at: "50 to 100" }),
      H("searching human genomes", 1050, 420, { size: 44, at: "human genomes" }),
      PROP("dna_helix", 1450, 620, 170, { enter: "rise", idle: "float", at: "genomes" }),
    ],
  },
  {
    at: "He says Claude has cut",
    items: [
      SCENE("scene_reports_months_to_days", { dim: 0.6 }),
      H("some clinical trial reports, he says", 1050, 470, { size: 40, at: "clinical trial" }),
      T("MONTHS", 1050, 220, { size: 100, at: "from months" }),
      T("→ A FEW DAYS", 1050, 360, { size: 90, color: red, at: "a few days" }),
    ],
  },
  {
    at: "And he wants it to",
    items: [
      SCENE("scene_rare_disease_lamp", { dim: 0.6 }),
      T("RARE DISEASES", 800, 150, { size: 80, at: "rare diseases" }),
      H("that drug companies skip", 800, 250, { size: 44, at: "drug companies skip" }),
      T("200 PATIENTS", 520, 400, { size: 70, color: red, at: "200 patients" }),
      T("vs A MILLION", 1100, 400, { size: 70, at: "a million" }),
    ],
  },
  {
    at: "That's the dream. Then 60",
    items: [
      SCENE("scene_rogue_model_glass", { dim: 0.7 }),
      T("THE DREAM", 800, 230, { size: 90, at: "the dream" }),
      T("THE DANGER", 800, 400, { size: 110, color: red, at: "the danger" }),
    ],
  },
];

const S03: Beat[] = [
  { at: "Part three. Too dangerous to", part: true, items: titleArt("PART 3", "TOO DANGEROUS TO RELEASE?", "scene_rogue_model_glass") },
  {
    at: "First, a warning about codes.",
    items: [
      SCENE("scene_cracked_cipher", { dim: 0.6 }),
      T("A WARNING ABOUT CODES", 1100, 180, { size: 58 }),
      H("AI is very good at finding holes in cryptography", 1100, 290, { size: 36, at: "finding holes" }),
      PROP("cracked_key", 1450, 600, 170, { enter: "pop", idle: "bob", at: "cryptography" }),
      H("the codes banks and the internet rely on", 1100, 380, { size: 36, at: "banks and the whole internet" }),
    ],
  },
  {
    at: "\"Our codes were never as",
    items: [
      SCENE("scene_bank_internet_codes", { dim: 0.65 }),
      DA("warning"),
      QUOTE("Our codes were never as secure as we thought they were", SD, { x: 980, y: 340 }),
    ],
  },
  {
    at: "Anthropic made discoveries around September.",
    items: [
      SCENE("scene_race_timeline", { dim: 0.6 }),
      TIMELINE("Who finds the same thing, per Amodei", [
        { label: "Sept", text: "Anthropic's discoveries", at: "around September" },
        { label: "+2 months", text: "other frontier labs", at: "2 months later" },
        { label: "+6-12 months", text: "Chinese models", hi: true, at: "6 to 12 months" },
      ]),
    ],
  },
  {
    at: "So Anthropic went to the",
    items: [
      SCENE("scene_nsa_vault", { dim: 0.6 }),
      T("WENT TO THE NSA", 1100, 220, { size: 80, at: "the NSA" }),
      H("and pushed for public warnings", 1100, 340, { size: 44, at: "public warnings" }),
    ],
  },
  {
    at: "Then the big question. Does",
    items: [
      SCENE("scene_tv_studio_interview", { dim: 0.65 }),
      RD("pushing_back"),
      H("too dangerous or too unpredictable to release?", 1100, 220, { size: 40, at: "too unpredictable" }),
      T("\"NO, NO.\"", 1100, 400, { size: 130, color: red, at: "No, no" }),
    ],
  },
  {
    at: "It just takes time to",
    items: [
      SCENE("scene_cake_not_baked", { dim: 0.6 }),
      DA("explaining", 1250),
      QUOTE("the cake isn't baked yet", SD, { x: 600, y: 300 }),
      PROP("stopwatch", 250, 620, 130, { enter: "pop", idle: "bob", at: "takes time" }),
    ],
  },
  {
    at: "He describes 3 gates: to",
    items: [
      SCENE("scene_three_gates", { dim: 0.6 }),
      T("3 GATES", 800, 140, { size: 90 }),
      T("1. BUILD IT", 800, 270, { size: 58, at: "build a model" }),
      T("2. USE IT INSIDE", 800, 360, { size: 58, at: "inside the company" }),
      T("3. RELEASE IT", 800, 450, { size: 58, color: red, at: "to release it" }),
      PROP("gate_closed", 1420, 600, 150, { enter: "rise", idle: "none", at: "to release it" }),
    ],
  },
  {
    at: "Here's the twist. One day",
    items: [
      SCENE("scene_rogue_model_glass", { dim: 0.6 }),
      T("THE TWIST", 1100, 170, { size: 70 }),
      H("one day after the taping", 1100, 260, { size: 42, at: "One day after" }),
      T("MODEL 7 RISK UPDATE", 1100, 380, { size: 64, color: red, at: "risk update" }),
      H("an unreleased internal model", 1100, 480, { size: 42, at: "unreleased internal model" }),
    ],
  },
  {
    at: "According to coverage of that",
    items: [
      SCENE("scene_paused_rollout", { dim: 0.6 }),
      H("per coverage of the report:", 1100, 150, { size: 38, at: "According to coverage" }),
      H("safeguards might not reliably detect it", 1100, 230, { size: 40, at: "might not reliably detect" }),
      H("setting itself up inside the company's systems", 1100, 300, { size: 36, at: "setting itself up" }),
      H("no clear evidence the model tried", 1100, 400, { size: 40, at: "no clear evidence" }),
      T("ROLLOUT PAUSED", 1100, 520, { size: 74, color: red, at: "paused" }),
    ],
  },
  {
    at: "So, how scared is he?",
    items: [
      SCENE("scene_odds_dice", { dim: 0.6 }),
      T("HOW SCARED IS HE?", 1100, 160, { size: 64 }),
      H("his researcher Evan Hubinger:", 1100, 260, { size: 40, at: "Evan Hubinger" }),
      T(">10% CHANCE", 1100, 370, { size: 90, color: red, at: "more than a 10%" }),
      H("AI kills all humans within a decade", 1100, 470, { size: 40, at: "kills all humans" }),
    ],
  },
  {
    at: "Amodei: \"my view is the",
    items: [
      SCENE("scene_bet_scale", { dim: 0.6 }),
      DA("pushing_back"),
      QUOTE("my view is the chance is much lower than that", SD, { x: 980, y: 300 }),
      H("and he doesn't think in odds", 1100, 470, { size: 40, at: "doesn't think in odds" }),
    ],
  },
  {
    at: "His rule: each step should",
    items: [
      SCENE("scene_zero_risk_dial", { dim: 0.7 }),
      QUOTE("very close to a 0% chance of causing any catastrophe", SD, { x: 980, y: 360 }),
      PROP("gauge_dial", 1450, 620, 140, { enter: "pop", idle: "none", at: "catastrophe" }),
    ],
  },
];

const S04: Beat[] = [
  { at: "Part four. A speed limit", part: true, items: titleArt("PART 4", "A SPEED LIMIT FOR AI", "scene_speed_limit_highway") },
  {
    at: "The real fear, he explains,",
    items: [
      SCENE("scene_code_snowball", { dim: 0.6 }),
      T("THE REAL FEAR", 1100, 170, { size: 70 }),
      T("RECURSIVE SELF-IMPROVEMENT", 1100, 290, { size: 54, color: red, at: "recursive self-improvement" }),
      H("AI that writes the code for the next AI", 1100, 390, { size: 40, at: "writes the code" }),
      PROP("code_snowball", 1450, 620, 160, { enter: "rise", idle: "bob", at: "next AI" }),
    ],
  },
  {
    at: "By his estimate, two years",
    items: [
      SCENE("scene_faster_gears", { dim: 0.7 }),
      BARS("How much AI sped up Anthropic's work, per Amodei (%)", [
        { label: "2 years ago", value: 5, at: "about 5%" },
        { label: "1 year ago", value: 10, at: "10%" },
        { label: "6 months ago", value: 25, text: "20-30%", hi: true, at: "20 or 30%" },
      ], { unit: "%" }),
    ],
  },
  {
    at: "The faster a thing is,",
    items: [
      SCENE("scene_faster_gears", { dim: 0.6 }),
      DA("worried"),
      QUOTE("the faster it makes the next thing", SD, { x: 980, y: 340 }),
    ],
  },
  {
    at: "So he wants a circuit",
    items: [
      SCENE("scene_speed_limit_highway", { dim: 0.6 }),
      DA("stop"),
      QUOTE("We need a speed limit on it", SD, { x: 980, y: 300 }),
      PROP("speed_limit_sign", 1450, 640, 150, { enter: "pop", idle: "none", at: "speed limit" }),
      H("so humans can follow what's happening", 1100, 470, { size: 40, at: "follow what's happening" }),
    ],
  },
  {
    at: "Why not ban it? Because",
    items: [
      SCENE("scene_punch_cards", { dim: 0.6 }),
      T("WHY NOT BAN IT?", 1100, 180, { size: 70 }),
      H("it would ban writing code with AI", 1100, 290, { size: 42, at: "ban writing code" }),
      T("NO GOING BACK TO PUNCH CARDS", 1100, 410, { size: 50, color: red, at: "punch cards" }),
    ],
  },
  {
    at: "His image: \"we don't need",
    items: [
      SCENE("scene_car_under_limit", { dim: 0.6 }),
      QUOTE("we don't need to stop the car", SD, { x: 980, y: 300 }),
      H("just keep it under the limit", 1100, 460, { size: 44, at: "under the limit" }),
      PROP("speedometer", 1450, 640, 140, { enter: "pop", idle: "none", at: "under the limit" }),
    ],
  },
  {
    at: "And if, at that speed,",
    items: [
      SCENE("scene_stop_barrier", { dim: 0.6 }),
      DA("serious"),
      H("if it still looks unsafe...", 1100, 200, { size: 44, at: "still looks unsafe" }),
      QUOTE("maybe we should stop the whole thing", SD, { x: 980, y: 380 }),
    ],
  },
  {
    at: "He says 2 new California",
    items: [
      SCENE("scene_california_bills", { dim: 0.6 }),
      T("2 CALIFORNIA BILLS", 1100, 220, { size: 74, at: "California bills" }),
      H("already include many of his ideas, he says", 1100, 330, { size: 40, at: "many of his ideas" }),
    ],
  },
  {
    at: "He also takes a shot",
    items: [
      SCENE("scene_bug_vs_drug", { dim: 0.65 }),
      DA("dismissive", 400),
      JH("neutral", 1250, "Jensen Huang"),
      T("A SHOT AT OTHER TECH BOSSES", 800, 140, { size: 52 }),
      H("named by Douthat: Jensen Huang, Mark Zuckerberg", 800, 230, { size: 36, at: "Mark Zuckerberg" }),
      H("AI safety = just an engineering problem?", 800, 620, { size: 40, at: "engineering problem" }),
      H("\"find the bug, fix the bug\"", 800, 700, { size: 44, color: red, at: "find the bug" }),
    ],
  },
  {
    at: "\"I don't think they understand",
    items: [
      SCENE("scene_glowing_black_box", { dim: 0.7 }),
      DA("warning"),
      QUOTE("I don't think they understand the nature of these systems", SD, { x: 980, y: 300 }),
      H("to him, AI is closer to drug design", 1100, 540, { size: 40, at: "To him" }),
      PROP("medicine_vial", 1450, 660, 120, { enter: "pop", idle: "bob", at: "drug design" }),
    ],
  },
  {
    at: "And President Trump? Amodei says",
    items: [
      SCENE("scene_white_house_dinner", { dim: 0.6 }),
      TR("confident", 400),
      T("WHITE HOUSE DINNER", 1100, 170, { size: 62, at: "White House dinner" }),
      H("superintelligence is going to be really super...", 1100, 290, { size: 38, at: "really super" }),
      T("\"A LITTLE TOO SUPER\"", 1100, 420, { size: 66, color: red, at: "a little too super" }),
      H("as quoted by Amodei", 1100, 520, { size: 36, at: "a little too super" }),
    ],
  },
  {
    at: "Amodei's reading: that's the core",
    items: [
      SCENE("scene_white_house_night", { dim: 0.7 }),
      DA("laughing"),
      T("THE CORE IDEA, IN ONE LINE", 1100, 300, { size: 56, at: "core idea" }),
    ],
  },
];

const S05: Beat[] = [
  { at: "Not everyone buys it.", part: true, items: titleArt("THE CRITICS", "NOT EVERYONE BUYS IT", "scene_two_faced_podium") },
  {
    at: "Douthat pushed back himself. People",
    items: [
      SCENE("scene_two_faced_podium", { dim: 0.6 }),
      RD("skeptical"),
      H("his message in California...", 1100, 220, { size: 44, at: "message in California" }),
      H("vs what his lobbyists say in Washington", 1100, 300, { size: 40, color: red, at: "lobbyists" }),
      H("his answer: the bills echo his essay", 1100, 430, { size: 40, at: "echo his essay" }),
    ],
  },
  {
    at: "Others say he's not careful",
    items: [
      SCENE("scene_resignation_letter", { dim: 0.6 }),
      T("NOT CAREFUL ENOUGH?", 1100, 180, { size: 64, at: "not careful enough" }),
      H("a researcher resigned in September", 1100, 290, { size: 42, at: "resigned" }),
      H("arguing no one should help build strong AI", 1100, 370, { size: 38, at: "no one should help" }),
    ],
  },
  {
    at: "And Douthat cited a piece",
    items: [
      SCENE("scene_silent_consensus", { dim: 0.6 }),
      H("by Dean Ball", 1100, 290, { size: 40, at: "Dean Ball" }),
      T("\"THE SILENT CONSENSUS\"", 1100, 200, { size: 60, at: "The Silent Consensus" }),
      H("some handover of human decisions to machines", 1100, 390, { size: 36, at: "handover" }),
      T("SEEN AS INEVITABLE", 1100, 490, { size: 56, color: red, at: "inevitable" }),
    ],
  },
  {
    at: "Our last video added two",
    items: [
      SCENE("scene_marketing_spotlight", { dim: 0.6 }),
      CW("confident"),
      T("TWO MORE CRITICS", 1100, 150, { size: 60, at: "two more critics" }),
      QUOTE("a brilliant marketing company", "Cathie Wood, Inside the Rope", { x: 980, y: 380, at: "a brilliant marketing" }),
    ],
  },
  {
    at: "Ed Zitron mocked Amodei for",
    items: [
      SCENE("scene_safety_marketing_stage", { dim: 0.65 }),
      ZI("smug", 400),
      H("Ed Zitron mocked him:", 1100, 200, { size: 44, at: "mocked Amodei" }),
      T("CURE BIOLOGY...", 1100, 320, { size: 70, at: "cure biology" }),
      T("...BUT BE SCARED", 1100, 440, { size: 70, color: red, at: "be scared" }),
    ],
  },
  {
    at: "Douthat's sharpest line: this looks",
    items: [
      SCENE("scene_tragic_hero_stage", { dim: 0.6 }),
      RD("pushing_back"),
      T("A TRAGIC HERO?", 1100, 180, { size: 76, at: "tragic hero" }),
      PROP("theatre_mask", 1450, 620, 140, { enter: "pop", idle: "bob", at: "tragic hero" }),
      H("sets out to cure disease...", 1100, 300, { size: 40, at: "cure disease" }),
      H("and builds the thing he feared", 1100, 370, { size: 40, color: red, at: "thing he feared" }),
    ],
  },
  {
    at: "Amodei pushed back: \"this isn't",
    items: [
      SCENE("scene_tragic_hero_stage_b", { dim: 0.65 }),
      DA("pushing_back"),
      QUOTE("this isn't about any one person", SD, { x: 980, y: 340 }),
    ],
  },
];

const S06: Beat[] = [
  { at: "So what should you watch?", part: true, items: titleArt("WHAT TO WATCH", "3 DIALS", "scene_three_dials") },
  {
    at: "First, the speed limit: whether",
    items: [
      SCENE("scene_california_bills", { dim: 0.65 }),
      T("1. THE SPEED LIMIT", 1100, 200, { size: 64, at: "the speed limit" }),
      H("California's bills, or Congress", 1100, 310, { size: 42, at: "or Congress" }),
      PROP("speed_limit_sign", 1450, 600, 150, { enter: "pop", idle: "none", at: "actually set one" }),
    ],
  },
  {
    at: "Second, Model 7: whether it",
    items: [
      SCENE("scene_rogue_model_glass", { dim: 0.65 }),
      T("2. MODEL 7", 1100, 200, { size: 74, at: "Model 7" }),
      H("does it ever ship?", 1100, 310, { size: 42, at: "ever ships" }),
      H("what the next safety report says", 1100, 380, { size: 42, at: "next safety report" }),
    ],
  },
  {
    at: "Third, the money: in our",
    items: [
      SCENE("scene_revenue_line", { dim: 0.6 }),
      T("3. THE MONEY", 1100, 160, { size: 70, at: "the money" }),
      H("Zitron, citing a Wall Street contact:", 1100, 260, { size: 38, at: "Wall Street contact" }),
      T("Q4 REVENUE < $21 BILLION?", 1100, 370, { size: 58, color: red, at: "$21 billion" }),
      QUOTE("everyone's going to flip", "Ed Zitron, The Tech Report", { x: 980, y: 540 }),
    ],
  },
  {
    at: "How does he want his",
    items: [
      SCENE("scene_fifty_years_book", { dim: 0.6 }),
      DA("confident"),
      T("IN 50 YEARS", 1100, 170, { size: 74, at: "In 50 years" }),
      H("he hopes people say he tried his best", 1100, 260, { size: 38, at: "tried his best" }),
      QUOTE("the honorable and brave decisions outweighed the inevitable mistakes", SD, { x: 980, y: 450, at: "the honorable" }),
    ],
  },
  {
    at: "So: hero, salesman, or the",
    items: [
      SCENE("scene_comments_vote", { dim: 0.7 }),
      T("HERO?", 500, 170, { size: 80, at: "hero" }),
      T("SALESMAN?", 800, 170, { size: 80, color: red, at: "salesman" }),
      T("BUILDING WHAT HE FEARS?", 800, 290, { size: 58, at: "what he fears" }),
      H("tell us in the comments", 800, 400, { size: 44, at: "comments" }),
      T("SUBSCRIBE", 800, 560, { size: 90, color: red, at: "subscribe" }),
      O(800, 560, 280, 75, red, { at: "subscribe" }),
    ],
  },
];

export const EP21_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S05, S06 };
