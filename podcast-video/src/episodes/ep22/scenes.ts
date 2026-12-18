import { Beat } from "../../board/Board";
import { H, O, PROP, T } from "../../board/dsl";
import { BARS, EXPERT, Mood, QUOTE, SCENE, TIMELINE } from "../../board/charts";
import { theme } from "../../theme";

const { red, blue } = theme;

// Episode 22: Jensen Huang under oath. Senate Banking Committee hearing (Dec 3), Commerce Secretary
// Lutnick's testimony (Dec 17), Pivot commentary. Sources: storybook/ep22/sources.md.
// Allegations stay allegations: every claim is attributed on screen.

const titleArt = (n: string, name: string, scene: string): Beat["items"] => [
  T(n, 800, 200, { size: 70, color: blue }),
  T(name, 800, 360, { size: 84 }),
  SCENE(scene),
];
const JH = (m: Mood, x = 400, at?: string) => EXPERT("Jensen Huang", m, x, 400, 1, { role: "CEO · Nvidia", at });
const EW = (m: Mood, x = 400, at?: string) => EXPERT("Elizabeth Warren", m, x, 400, 1, { role: "Senator (D)", at });
const TS = (m: Mood, x = 400, at?: string) => EXPERT("Tim Scott", m, x, 400, 1, { role: "Chairman · Senate Banking", at });
const MW = (m: Mood, x = 400, at?: string) => EXPERT("Mark Warner", m, x, 400, 1, { role: "Senator (D)", at });
const BH = (m: Mood, x = 400, at?: string) => EXPERT("Bill Hagerty", m, x, 400, 1, { role: "Senator (R)", at });
const HL = (m: Mood, x = 400, at?: string) => EXPERT("Howard Lutnick", m, x, 400, 1, { role: "Commerce Secretary", at });
const SG = (m: Mood, x = 400, at?: string) => EXPERT("Scott Galloway", m, x, 400, 1, { role: "Pivot", at });
const KS = (m: Mood, x = 400, at?: string) => EXPERT("Kara Swisher", m, x, 400, 1, { role: "Pivot", at });
const SJ = "Jensen Huang, Senate testimony";

const S00: Beat[] = [
  {
    at: "\"Regretfully, I do believe that",
    items: [
      SCENE("scene_witness_table", { dim: 0.6 }),
      JH("sweating"),
      QUOTE("Regretfully, I do believe that computers are being smuggled with our chips in it.", SJ, { x: 1085, w: 880, y: 410 }),
      T("UNDER OATH", 1085, 760, { size: 80, color: red, at: "under oath" }),
    ],
  },
  {
    at: "Senate Banking Committee, which is",
    items: [
      SCENE("scene_senate_hearing", { dim: 0.6 }),
      T("SENATE BANKING COMMITTEE", 800, 200, { size: 62 }),
      H("investigating Nvidia's chip exports", 800, 320, { size: 46, at: "investigating" }),
      T("DEC 3", 800, 490, { size: 130, color: red, at: "December 3" }),
    ],
  },
  {
    at: "Just days earlier, he had",
    items: [
      SCENE("scene_eleven_day_door", { dim: 0.6 }),
      JH("serious"),
      H("back as CEO...", 1100, 200, { size: 50, at: "job back" }),
      T("AFTER 11 DAYS OUT", 1100, 320, { size: 64, color: red, at: "11 days out" }),
      H("our last video: why the board took him back", 1100, 450, { size: 34, at: "biographer" }),
      PROP("calendar_11", 1150, 650, 200, { enter: "pop", idle: "bob", at: "senators wanted" }),
    ],
  },
  {
    at: "Over a hearing of more",
    items: [
      SCENE("scene_chairman_gavel", { dim: 0.65 }),
      T("3+ HOURS UNDER OATH", 800, 160, { size: 64 }),
      H("1. the president called him twice", 800, 300, { size: 46, at: "called him twice" }),
      H("2. the board was never told", 800, 380, { size: 46, at: "never volunteered" }),
      H("(his relationship with a Megaspeed executive)", 800, 450, { size: 34, at: "Megaspeed executive" }),
      H("3. he still doesn't believe Megaspeed diverted chips", 800, 540, { size: 44, at: "still doesn't believe" }),
    ],
  },
  {
    at: "Two weeks later, the Commerce",
    items: [
      SCENE("scene_two_stories_clash", { dim: 0.55 }),
      JH("pushing_back", 400),
      HL("confident", 1200, "Commerce Secretary"),
      T("TWO WEEKS LATER", 800, 120, { size: 54, color: red }),
      T("\"IT DID.\"", 1200, 800, { size: 70, color: red, at: "said it did" }),
    ],
  },
  {
    at: "So what did he admit,",
    items: [
      SCENE("scene_front_page_stack", { dim: 0.7 }),
      T("ADMITTED?", 800, 230, { size: 100 }),
      T("DENIED?", 800, 380, { size: 100, color: red, at: "deny" }),
      T("WHAT NEXT?", 800, 530, { size: 100, at: "happen next" }),
    ],
  },
];

const S01: Beat[] = [
  { at: "Part one. How we got", part: true, items: titleArt("PART 1", "HOW WE GOT HERE", "scene_nvidia_hq_night") },
  {
    at: "Quick recap. Nvidia sells the",
    items: [
      SCENE("scene_american_stack_globe", { dim: 0.6 }),
      PROP("chip_crate", 400, 470, 320, { enter: "pop", idle: "bob" }),
      T("NVIDIA = AI CHIPS", 1100, 230, { size: 66 }),
      H("the most advanced ones", 1100, 350, { size: 44, at: "most advanced" }),
      T("CAN'T GO TO CHINA", 1100, 460, { size: 60, color: red, at: "can't legally go" }),
    ],
  },
  {
    at: "In November, Huang stepped down",
    items: [
      SCENE("scene_closed_door", { dim: 0.6 }),
      JH("sad"),
      T("NOVEMBER: STEPPED DOWN", 1100, 180, { size: 54 }),
      H("a \"code of conduct violation\"", 1100, 290, { size: 42, at: "code of conduct" }),
      H("his relationship with Alice Huang", 1100, 380, { size: 42, at: "relationship with Alice" }),
      H("ex-executive at Megaspeed, a Singapore customer", 1100, 470, { size: 34, at: "former executive" }),
    ],
  },
  {
    at: "Senator Elizabeth Warren calls her",
    items: [
      SCENE("scene_singapore_warehouse", { dim: 0.65 }),
      T("WARREN'S CLAIM:", 800, 200, { size: 56 }),
      T("\"SUSPECTED CHINESE SPY\"", 800, 340, { size: 72, color: red, at: "suspected Chinese spy" }),
      H("Huang, under oath:", 800, 490, { size: 46, at: "Under oath, Huang" }),
    ],
  },
  {
    at: "\"I did not believe she",
    items: [
      SCENE("scene_witness_table", { dim: 0.65 }),
      JH("pushing_back"),
      QUOTE("I did not believe she was a spy.", SJ, { x: 1085, w: 880, y: 360 }),
    ],
  },
  {
    at: "Eleven days later, the board",
    items: [
      SCENE("scene_dark_boardroom", { dim: 0.6 }),
      T("11 DAYS LATER: BACK", 800, 200, { size: 70 }),
      H("he insists he jumped first", 800, 330, { size: 50, at: "jumped first" }),
      T("\"THE BOARD DID NOT ASK ME TO LEAVE.\"", 800, 480, { size: 52, color: red, at: "The board did not ask" }),
    ],
  },
  {
    at: "He also apologized to his",
    items: [
      SCENE("scene_apology_podium", { dim: 0.6 }),
      JH("sad"),
      H("to his family and his company", 1100, 640, { size: 40, at: "his family" }),
      QUOTE("I take full responsibility for these mistakes and I'm deeply sorry.", SJ, { x: 1085, w: 880, y: 360, at: "I take full" }),
    ],
  },
  {
    at: "The chairman, Republican Tim Scott,",
    items: [
      SCENE("scene_chairman_gavel", { dim: 0.6 }),
      TS("serious"),
      QUOTE("I don't care how rich you are or how indispensable you or others think you are.", "Sen. Tim Scott, Chairman", { x: 1085, w: 880, y: 359, at: "I don't care" }),
    ],
  },
  {
    at: "If you want the AI",
    items: [
      SCENE("scene_subscribe_stage", { dim: 0.7 }),
      T("THE AI MONEY STORY", 800, 230, { size: 70 }),
      H("explained every week", 800, 350, { size: 50, at: "every week" }),
      T("SUBSCRIBE", 800, 520, { size: 90, color: red, at: "subscribe" }),
      O(800, 520, 280, 75, red, { at: "subscribe" }),
    ],
  },
  {
    at: "Now, the three things he",
    items: [
      SCENE("scene_senate_hearing", { dim: 0.7 }),
      JH("serious"),
      T("3 ADMISSIONS", 1100, 200, { size: 80, color: red }),
      H("1. the chips", 1100, 330, { size: 50, at: "three things" }),
      H("2. the phone calls", 1100, 420, { size: 50, at: "admitted" }),
      H("3. the board", 1100, 510, { size: 50, at: "admitted" }),
    ],
  },
];

const S02: Beat[] = [
  { at: "Part two. The chips.", part: true, items: titleArt("PART 2", "THE CHIPS", "scene_smuggled_crates") },
  {
    at: "First admission: the suspected smuggling",
    items: [
      SCENE("scene_export_wall", { dim: 0.6 }),
      JH("sweating"),
      T("ADMISSION 1", 1100, 250, { size: 74, color: red }),
      H("the suspected smuggling is real", 1100, 350, { size: 46, at: "smuggling is real" }),
      H("\"computers are being smuggled with our chips\"", 1100, 440, { size: 34, at: "computers are being" }),
      PROP("chip_crate", 1150, 620, 200, { enter: "drop", idle: "bob", shakeAt: "smuggled" }),
    ],
  },
  {
    at: "His explanation, according to his",
    items: [
      SCENE("scene_supply_chain_leak", { dim: 0.65 }),
      TIMELINE("The path of a chip, per Huang", [
        { label: "1", text: "Nvidia", at: "Nvidia sells chips" },
        { label: "2", text: "computer makers", at: "computer makers" },
        { label: "3", text: "data centers and clouds", hi: true, at: "data centers" },
      ]),
    ],
  },
  {
    at: "\"Along the path, there are",
    items: [
      SCENE("scene_counting_chips", { dim: 0.65 }),
      JH("explaining"),
      QUOTE("Along the path, there are sources of leakages.", SJ, { x: 1085, w: 880, y: 360 }),
    ],
  },
  {
    at: "Senator Warren wasn't buying it.",
    items: [
      SCENE("scene_tv_studio_interview", { dim: 0.65 }),
      T("HUANG TO BLOOMBERG", 800, 170, { size: 56 }),
      T("NOV 2025", 800, 280, { size: 80, color: red, at: "November 2025" }),
      H("\"chased down every single concern\"", 800, 410, { size: 50, at: "chased down" }),
      H("2 months ago: he'd studied all GPU deployments", 800, 520, { size: 40, at: "two months ago" }),
    ],
  },
  {
    at: "Her question: \"are you the",
    items: [
      SCENE("scene_front_page_stack", { dim: 0.6 }),
      EW("angry"),
      QUOTE("are you the only CEO in the world who doesn't read front page stories about your own business?", "Sen. Elizabeth Warren", { x: 1085, w: 880, y: 394 }),
    ],
  },
  {
    at: "His answer: \"I made statements",
    items: [
      SCENE("scene_witness_table", { dim: 0.6 }),
      T("HIS ANSWER:", 800, 230, { size: 60 }),
      T("\"I MADE STATEMENTS THAT WERE TRUTHFUL.\"", 800, 400, { size: 54, color: red, at: "I made statements" }),
    ],
  },
  {
    at: "How big was Megaspeed? On",
    items: [
      SCENE("scene_megaspeed_billions", { dim: 0.6 }),
      KS("skeptical", 400, "Pivot podcast"),
      H("Pivot hosts, citing reports:", 1100, 140, { size: 40, at: "citing reports" }),
      T("$13.3 BILLION", 1100, 250, { size: 100, color: red, at: "13.3" }),
      H("Megaspeed's contracts for Nvidia hardware", 1100, 360, { size: 36, at: "13.3" }),
      H("Huang: no number, data promised", 1100, 470, { size: 40, at: "gave no number" }),
    ],
  },
  {
    at: "His fixes: a new chief",
    items: [
      SCENE("scene_compliance_room", { dim: 0.65 }),
      T("HIS FIXES", 800, 150, { size: 70 }),
      H("+ a chief compliance officer", 800, 260, { size: 44, at: "chief compliance" }),
      H("+ a VP of global intelligence", 800, 340, { size: 44, at: "global intelligence" }),
      H("+ a board committee on export controls", 800, 420, { size: 44, at: "board committee" }),
      H("+ \"fleet intelligence\" software", 800, 500, { size: 44, at: "fleet intelligence" }),
      PROP("radar_screen", 1380, 650, 190, { enter: "pop", idle: "spin", at: "detect suspected" }),
    ],
  },
  {
    at: "But according to Huang, \"no",
    items: [
      SCENE("scene_smuggled_crates", { dim: 0.6 }),
      JH("thoughtful"),
      QUOTE("no company alone can stop smuggling.", SJ, { x: 1085, w: 880, y: 360, at: "no company alone" }),
    ],
  },
  {
    at: "He also pushed back on",
    items: [
      SCENE("scene_american_stack_globe", { dim: 0.6 }),
      T("HIS VIEW ON THE RULES", 800, 180, { size: 60 }),
      H("America gets the most advanced chips first...", 800, 320, { size: 46, at: "most advanced chips first" }),
      H("...but the world's AI runs on American tech", 800, 420, { size: 46, at: "American technology" }),
      T("SUDDEN BANS ARE COSTLY", 800, 560, { size: 60, color: red, at: "sudden bans" }),
    ],
  },
  {
    at: "When the US abruptly banned",
    items: [
      SCENE("scene_h20_scrapped", { dim: 0.6 }),
      JH("explaining"),
      T("H20: BANNED", 1100, 170, { size: 70, color: red, at: "banned the H20" }),
      H("built only for China, work scrapped", 1100, 270, { size: 38, at: "scrap work" }),
      QUOTE("our supply chain is nine months old.", SJ, { x: 1085, w: 880, y: 500, at: "our supply chain" }),
    ],
  },
];

const S03: Beat[] = [
  { at: "Part three. The phone calls.", part: true, items: titleArt("PART 3", "THE PHONE CALLS", "scene_ringing_phone") },
  {
    at: "Second admission: the White House",
    items: [
      SCENE("scene_white_house_night", { dim: 0.6 }),
      T("ADMISSION 2", 800, 220, { size: 80, color: red }),
      H("the White House got involved", 800, 360, { size: 56, at: "got involved" }),
      PROP("vintage_phone", 800, 600, 200, { enter: "pop", idle: "bob", shakeAt: "got involved" }),
    ],
  },
  {
    at: "Senator Mark Warner asked who",
    items: [
      SCENE("scene_two_phones", { dim: 0.6 }),
      MW("curious"),
      H("who did you talk to in those 11 days?", 1100, 180, { size: 40 }),
      QUOTE("I spoke to Vice President Vance and I spoke to the president.", SJ, { x: 1085, w: 880, y: 440, at: "I spoke to Vice" }),
    ],
  },
  {
    at: "How many times did the",
    items: [
      SCENE("scene_white_house_chip", { dim: 0.6 }),
      T("THE PRESIDENT:", 800, 200, { size: 60 }),
      T("\"HE CALLED ME TWICE.\"", 800, 330, { size: 80, color: red, at: "called me twice" }),
      H("call 1, per Huang: about his family", 800, 460, { size: 42, at: "about his family" }),
      H("\"delighted\" if he came back as CEO", 800, 550, { size: 42, at: "delighted" }),
    ],
  },
  {
    at: "Vance, he said, offered Nvidia's",
    items: [
      SCENE("scene_sealed_assurance", { dim: 0.6 }),
      JH("explaining"),
      T("VANCE'S OFFER, PER HUANG", 1100, 180, { size: 46 }),
      H("access to the administration", 1100, 300, { size: 42, at: "access to the administration" }),
      PROP("subpoena_envelope", 1150, 600, 180, { enter: "drop", idle: "float", at: "assurances" }),
      H("assurance: no national security risk", 1100, 390, { size: 42, at: "national security risk" }),
    ],
  },
  {
    at: "Warner's point: investigations into Megaspeed",
    items: [
      SCENE("scene_clean_bill", { dim: 0.6 }),
      MW("skeptical"),
      H("investigations: still going on", 1085, 775, { size: 36, at: "still going on" }),
      QUOTE("Usually in our system, an investigation is completed before somebody can give you a clean bill of health.", "Sen. Mark Warner", { x: 1085, w: 880, y: 430, at: "Usually in our system" }),
      PROP("legal_folder", 1480, 760, 120, { enter: "pop", idle: "bob", at: "clean bill" }),
    ],
  },
  {
    at: "Warner also asked if the",
    items: [
      SCENE("scene_conflict_briefcase", { dim: 0.6 }),
      T("DID THE PRESIDENT MENTION", 800, 180, { size: 52 }),
      T("OWNING NVIDIA STOCK?", 800, 280, { size: 66, color: red, at: "owning Nvidia stock" }),
      H("Huang: not one time", 800, 410, { size: 54, at: "not one time" }),
      H("Warner: \"an appearance of conflicts of interest\"", 800, 520, { size: 40, at: "appearance of conflicts" }),
    ],
  },
  {
    at: "And Warren listed the money:",
    items: [
      SCENE("scene_gold_ballroom", { dim: 0.6 }),
      BARS("The money, according to Warren ($M)", [
        { label: "Huang → inauguration", value: 1, text: "$1M", at: "million dollars" },
        { label: "Nvidia → ballroom", value: 25, text: "$25M", hi: true, at: "25 million" },
      ], { note: "Huang: no deal behind his return", noteAt: "no deal" }),
    ],
  },
];

const S04: Beat[] = [
  { at: "Part four. The board.", part: true, items: titleArt("PART 4", "THE BOARD", "scene_dark_boardroom") },
  {
    at: "Third admission: the board was",
    items: [
      SCENE("scene_closed_door", { dim: 0.65 }),
      JH("serious"),
      T("ADMISSION 3", 1085, 105, { size: 66, color: red }),
      QUOTE("I did not volunteer my affairs to the board of directors or the company.", SJ, { x: 1085, w: 880, y: 420, at: "I did not volunteer" }),
    ],
  },
  {
    at: "Did the board ask? \"The",
    items: [
      SCENE("scene_sealed_assurance", { dim: 0.7 }),
      T("DID THE BOARD ASK?", 800, 240, { size: 76 }),
      T("\"NOT DIRECTLY UNTIL RECENTLY.\"", 800, 400, { size: 64, color: red, at: "until recently" }),
    ],
  },
  {
    at: "Then came succession. Huang runs",
    items: [
      SCENE("scene_sixty_strings", { dim: 0.6 }),
      JH("thoughtful"),
      T("~60 DIRECT REPORTS", 1100, 220, { size: 66, at: "60 direct reports" }),
      T("NO NAMED HEIR", 1100, 340, { size: 66, color: red, at: "no named heir" }),
      PROP("crown", 1100, 560, 170, { enter: "drop", idle: "sway", at: "no named heir" }),
    ],
  },
  {
    at: "His reason: \"if I would've",
    items: [
      SCENE("scene_empty_heir_chair", { dim: 0.6 }),
      QUOTE("if I would've assigned an heir apparent 10 years ago, it would be precisely the wrong person today.", SJ, { x: 800, y: 420 }),
      T("NO HEIR, ON PURPOSE", 800, 740, { size: 54, color: red, at: "precisely the wrong" }),
    ],
  },
  {
    at: "Republican Senator Bill Hagerty's verdict:",
    items: [
      SCENE("scene_failing_grade", { dim: 0.6 }),
      BH("serious"),
      QUOTE("I would give the board of directors of Nvidia an F on corporate governance.", "Sen. Bill Hagerty", { x: 1085, w: 880, y: 400, at: "I would give" }),
      PROP("report_card_red", 1450, 640, 160, { enter: "pop", idle: "bob", at: "an F on" }),
      H("another senator: subpoena the board", 1050, 710, { size: 38, at: "subpoenaing" }),
    ],
  },
  {
    at: "Scott Galloway, on Pivot, says",
    items: [
      SCENE("scene_crisis_playbook", { dim: 0.6 }),
      T("CRISIS RULE #1, PER GALLOWAY", 800, 220, { size: 52 }),
      T("ACKNOWLEDGE THE PROBLEM", 800, 360, { size: 70, color: red, at: "acknowledge the problem" }),
      H("his view: own it, step aside, and...", 800, 460, { size: 42, at: "taken responsibility" }),
      T("\"AMERICA LOVES TO FORGIVE\"", 800, 570, { size: 60, at: "America loves" }),
    ],
  },
  {
    at: "Instead, Galloway says, he seemed",
    items: [
      SCENE("scene_lawyer_wall", { dim: 0.6 }),
      SG("warning"),
      T("\"SO OVER LAWYERED\"", 1100, 250, { size: 66, color: red, at: "over lawyered" }),
      H("kept saying \"I believe\"", 1100, 380, { size: 50, at: "kept saying" }),
    ],
  },
  {
    at: "And his own lawyer may",
    items: [
      SCENE("scene_indictment_files", { dim: 0.65 }),
      T("NVIDIA'S TOP LAWYER", 800, 170, { size: 58 }),
      H("per Rep. Brian Mast, as Pivot reported:", 800, 290, { size: 40, at: "Brian Mast" }),
      T("CONTRADICTED HUANG", 800, 410, { size: 70, color: red, at: "contradicted Huang" }),
      PROP("legal_folder", 1380, 660, 170, { enter: "drop", idle: "none", at: "closed-door" }),
      H("Nvidia: his testimony \"builds on\" Huang's", 800, 540, { size: 42, at: "builds on" }),
    ],
  },
];

const S05: Beat[] = [
  { at: "Two weeks later.", part: true, items: titleArt("DEC 17", "TWO WEEKS LATER", "scene_same_chair_later") },
  {
    at: "On December 17, Commerce Secretary",
    items: [
      SCENE("scene_same_chair_later", { dim: 0.55 }),
      HL("neutral"),
      T("THE SAME CHAIR", 1100, 220, { size: 70, at: "same chair" }),
      H("Huang, Dec 3: \"I do not believe Megaspeed", 1100, 360, { size: 36, at: "I do not believe" }),
      H("diverted chips to China.\"", 1100, 420, { size: 36, at: "I do not believe" }),
    ],
  },
  {
    at: "Lutnick's version: \"They diverted some",
    items: [
      SCENE("scene_two_stories_clash", { dim: 0.6 }),
      T("LUTNICK, DEC 17:", 800, 220, { size: 60 }),
      T("\"THEY DIVERTED SOME CHIPS TO CHINA", 800, 360, { size: 54, color: red, at: "They diverted" }),
      T("AND WE'RE INDICTING THEM.\"", 800, 450, { size: 54, color: red, at: "indicting them" }),
    ],
  },
  {
    at: "According to Chairman Scott, the",
    items: [
      SCENE("scene_indictment_files", { dim: 0.6 }),
      TS("warning"),
      T("3 INDIVIDUALS INDICTED", 1100, 220, { size: 58, at: "indicted three" }),
      H("over alleged access to restricted tech, per Scott", 1100, 330, { size: 32, at: "alleged access" }),
      PROP("gavel", 1150, 560, 200, { enter: "drop", idle: "none", shakeAt: "restricted technology" }),
    ],
  },
  {
    at: "And Lutnick went further: \"I",
    items: [
      SCENE("scene_bis_enforcement", { dim: 0.6 }),
      HL("smug"),
      QUOTE("I think Alice Huang is going to be indicted.", "Howard Lutnick, Commerce Secretary", { x: 1085, w: 880, y: 300 }),
      H("not charged as of his testimony", 1100, 560, { size: 38, at: "has not been charged" }),
      H("Chairman Scott:", 1100, 630, { size: 34, at: "Scott himself" }),
      T("AN INDICTMENT IS NOT A CONVICTION", 1100, 700, { size: 38, color: red, at: "not a conviction" }),
    ],
  },
  {
    at: "Lutnick also defended his department:",
    items: [
      SCENE("scene_shipping_records", { dim: 0.7 }),
      T("\"IT WAS BIS THAT FOUND MEGASPEED.\"", 800, 220, { size: 56, color: red, at: "It was BIS" }),
      PROP("radar_screen", 1380, 680, 170, { enter: "pop", idle: "spin", at: "BIS is the" }),
      H("BIS = Commerce's export enforcement arm", 800, 340, { size: 44, at: "export enforcement" }),
      T("290 AGENTS", 800, 480, { size: 100, at: "290" }),
      H("per Lutnick", 800, 580, { size: 40, at: "290" }),
    ],
  },
  {
    at: "So the two stories now",
    items: [
      SCENE("scene_two_stories_clash", { dim: 0.55 }),
      JH("pushing_back", 400),
      H("\"didn't believe\"", 400, 800, { size: 40, at: "didn't believe" }),
      HL("explaining", 1200, "Commerce Secretary says"),
      T("TWO STORIES", 800, 110, { size: 60, color: red }),
      H("\"it did\"", 1200, 800, { size: 40, at: "that customer did" }),
    ],
  },
];

const S06: Beat[] = [
  { at: "So what should you watch?", part: true, items: titleArt("WHAT TO WATCH", "3 THINGS", "scene_jury_vote") },
  {
    at: "First, indictments: whether Alice Huang",
    items: [
      SCENE("scene_indictment_files", { dim: 0.7 }),
      T("1. INDICTMENTS", 800, 230, { size: 80, color: red }),
      PROP("legal_folder", 800, 590, 200, { enter: "pop", idle: "bob", at: "charged" }),
      H("who is charged, and what it says about Nvidia", 800, 370, { size: 44, at: "what the charges" }),
    ],
  },
  {
    at: "Second, his security clearance. On",
    items: [
      SCENE("scene_clearance_badge", { dim: 0.6 }),
      KS("neutral", 400, "the hosts predict"),
      T("2. SECURITY CLEARANCE", 1100, 200, { size: 54, color: red }),
      H("could be revoked, Pivot hosts predict", 1100, 320, { size: 38, at: "could be revoked" }),
      PROP("scissors", 1150, 600, 180, { enter: "slideR", idle: "sway", at: "revoked" }),
      H("citing Adm. James Stavridis", 1100, 400, { size: 38, at: "Stavridis" }),
    ],
  },
  {
    at: "Third, the board: whether Congress",
    items: [
      SCENE("scene_successor_spotlight", { dim: 0.6 }),
      T("3. THE BOARD", 800, 200, { size: 80, color: red }),
      H("a congressional subpoena?", 800, 340, { size: 50, at: "subpoenas it" }),
      PROP("subpoena_envelope", 1300, 620, 180, { enter: "slideL", idle: "float", at: "subpoenas it" }),
      H("a named successor?", 800, 430, { size: 50, at: "names a successor" }),
    ],
  },
  {
    at: "None of this is proven,",
    items: [
      SCENE("scene_witness_table", { dim: 0.7 }),
      JH("serious"),
      T("NONE OF THIS IS PROVEN", 1100, 220, { size: 52 }),
      H("Huang denies knowingly selling to diverters", 1100, 340, { size: 36, at: "Huang denies" }),
      T("NOT FINANCIAL ADVICE", 1100, 480, { size: 50, color: red, at: "financial advice" }),
    ],
  },
  {
    at: "In our first video, the",
    items: [
      SCENE("scene_jury_vote", { dim: 0.7 }),
      T("FIRST VIDEO: WHY DID THE BOARD TAKE HIM BACK?", 800, 160, { size: 40, at: "first video" }),
      T("NOW: WAS IT A MISTAKE?", 800, 260, { size: 70, color: red, at: "whether that was" }),
      H("should the board have taken him back?", 800, 350, { size: 46, at: "have taken him back" }),
      H("tell us in the comments", 800, 430, { size: 46, at: "comments" }),
      T("SUBSCRIBE", 800, 600, { size: 90, color: red, at: "subscribe" }),
      O(800, 600, 280, 75, red, { at: "subscribe" }),
    ],
  },
];

export const EP22_SCENES: Record<string, Beat[]> = { S00, S01, S02, S03, S04, S05, S06 };
