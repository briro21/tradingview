# Hybrid format: "The story, explained by the people who know it best"

## Idea
Each video tells the story of ONE current event or question in AI/money/tech.
One podcast guest is the main expert voice that explains it. Our channel owns the
story; the guest provides the insight. Keep the channel identity:
"We listen to 2-hour podcasts so you don't have to."

## Why (data as of 2026-11-30)
- News-tied videos win: Ed #2 (Jensen news) CTR 14%, Anthropic IPO CTR 8.8%.
  The Cuban video (not tied to news, guest less searched) got ~6 views.
- Pure summaries depend on one guest and risk "reused content" issues.
- A story-first channel on the same news (Paper Billions) reaches 1M+ views with
  question-style titles and one consistent illustrated style.
- My weak points: early drop-off (avg 1:37-2:40), inconsistent thumbnails,
  guest name mispronounced.

## Content mix per video (target)
- ~25% news context and our own explanation (what happened, timeline, numbers)
- ~60% the guest's argument from the podcast (the core of the video)
- ~15% counterpoints from other sources + what it means for the viewer

## 1. Script template (templates/hybrid-script.md)
0:00-0:15  Cold open: the news fact or number, stated plainly.
0:15-0:40  The question + who answers it: "Ed Zitron has been warning about this for
           a year. Here's what he says is really going on."
0:40-1:45  Context: what happened, simple timeline on screen, sources cited.
1:45-7:00  The guest's argument in 3-4 chapters. Each chapter opens with a re-hook
           question. Use the guest's ideas faithfully; mark direct quotes with
           <QuoteCard source=...>. Never invent quotes.
7:00-8:30  Counterpoints: what critics or other experts say, and what is unknown.
8:30-end   What it means for the viewer + one subscribe CTA:
           "We listen to the long podcasts so you don't have to. One story every week."
Rules:
- Target 8-10 minutes. Cut weak segments instead of compressing.
- Accusations (spying, fraud, crimes) must use "alleged", "reportedly" or
  "according to [source]". Never state them as fact.
- Present the guest's views as their views, not established fact.
- Every number and claim gets an entry in sources.md.

## 2. Title rules (metadata.md generator)
- Pattern: "Question or idea + (Guest name)" or "How/Why + event + number".
  Examples:
  "Why Nvidia Took Jensen Huang Back in 11 Days (Ed Zitron Explains)"
  "Is Anthropic's $69B IPO Built on Hype? Gary Marcus Breaks It Down"
- The guest name stays in the title for search, but the event/question leads.
- 3 options per video. No accusation stated as fact.

## 3. Visual identity (src/style/)
- One consistent illustration style (paper-cutout or doodle characters with strong
  expressions). Our own style; do not copy other channels' characters or art.
- The guest appears as an illustrated "expert" character with a name tag, so viewers
  recognize them across videos. No photos of real people inside the video.
- Fixed palette: 1 background family + 1 accent + white text.
- Components: <ExpertCharacter name=...>, <QuoteCard source=...>, <BigNumber>,
  <Timeline>, <MoneyFlow>, <ChapterTitle>. Scene change every 4-6s; no scene type
  twice in a row.

## 4. Thumbnail system (src/thumbnail/) - replaces previous section 4
Goal: expressive, story-in-one-image thumbnails that are NOT monotonous, in our own
illustrated style (paper-cutout/doodle). Do not copy other channels' characters or art.

Assets
- assets/characters/<person>/ holds a set of expression PNGs per recurring person
  (panic, smug, shocked, sweating, angry, confident, worried). I will supply these
  (illustrator or image generator). Build the system to use whatever files exist.
- assets/props/: chips, money stack, falling chart, piggy bank, building, warning sign.

Layouts (rotate; never use the same layout twice in a row; track in thumbnails/history.json)
1. CloseUp: one face, strong emotion, 2-3 words.
2. Versus: two characters facing each other, conflict word in the middle ("VS", "?").
3. HeroProp: character + one huge object (chip, money, chart).
4. BigNumber: giant number ("-$400B") with a small reacting character.
5. BeforeAfter: split frame, two states.

Style rules
- 2-4 words max, bold, white with dark outline; words ADD information, not repeat the title.
- Accent color by mood: red = crisis, green = win, yellow = warning, purple = mystery.
- High-contrast background (dark or saturated gradient), subtle paper texture.
- Small "DISTILLED" mark in the same corner every time.
- Readable at 168x94 px: auto-render a small preview and flag if text is too small.

Safety rules
- Real people: expressions and symbols only. Never depict them committing crimes or
  acts that are only alleged (no handcuffs, bribes, spying scenes).
- Text uses "?" for unproven claims ("BLACKMAIL?" not "BLACKMAIL").

Output per video
- thumbnails/<episode>/A.png and B.png using two DIFFERENT layouts, plus a
  contact sheet of both at full size and at 168x94.
