---
name: podcast-summary-video
description: Make a ~10-minute animated summary of a long podcast for the "Mindset Distiled" YouTube channel, end to end — topic research, narration from the transcript, scenes, TTS, the A/B opening hook, the motion (kinetic type) render, thumbnails, 4 Shorts and the YouTube copy. Use when the user sends a transcript or a podcast link and asks to "buat video seperti sebelumnya", asks for the next podcast idea to summarise, or asks to change the opening, thumbnails, Shorts or upload copy of an episode.
---

# Podcast summary video (Mindset Distiled)

Everything lives in `podcast-video/` (run commands from there). Work on the session's branch,
commit and push after each milestone; never open a PR unless asked. Reply to the user in
Indonesian; everything inside the video and the YouTube copy is English.

```
narration/epN/S00..S06.txt        narration (S00 = old hook, replaced by the opening)
narration/epN/opening/OPEN_A|B.txt opening variants (cold open + teaser + one-sentence intro)
narration/shorts/SHxx.txt          Shorts narration
src/episodes/epN/scenes.ts         beats (Beat DSL), timing.json (TTS), opening.json (+ .props.json)
src/scenes/EPNShorts.ts            Shorts beats (vertical panel 1000x1300, centre x=500)
src/opening/                       ColdOpen, Teaser, ShortIntro, BigCaptions, Opening, config.ts
src/board/icons.ts                 line-art icon library (reused by every episode)
src/ThumbnailsV3.tsx               thumbnails (V3EpNA/B/C)
epN-reel/                          motion film (canvas engine, template = ep9-reel/)
storybook/epN/                     narration + storybook + youtube.txt
public/thumbs/photo_<name>.png     licensed photo stickers
YOUTUBE.md                         titles, description, chapters, tags, Shorts copy per episode
```

## 0. Topic research (when asked "what next?")

Search long uploads (>40 min) from this week/month, sorted by views, then check competition:
```
yt-dlp --flat-playlist -J "https://www.youtube.com/results?search_query=AI+bubble&sp=CAMSAggD"   # this week, by views
yt-dlp --flat-playlist -J "https://www.youtube.com/results?search_query=...&sp=CAMSBAgEEAE"      # this month
yt-dlp --flat-playlist -J "https://www.youtube.com/results?search_query=GUEST+TOPIC&sp=EgIIBA%253D%253D"  # competitors
```
Then measure demand, the number that decides:
```
python3 scripts/topic_demand.py "Ed Zitron" "Mark Cuban market crash::The Diary Of A CEO"
```
It prints the MEDIAN views of third-party videos (summaries, commentary, explainers) this month.
Proven: Ed Zitron (median ~25k) -> our best video (6,000 views on a 5-subscriber channel);
Mark Cuban (median ~74) -> 5 views, although his own episode had 6M. Few/weak competitor
summaries usually mean NO demand, not an opportunity; a huge source episode is not enough.
Pick: third-party median in the thousands or more, inside the channel's proven niche (AI bubble /
AI money skeptics), credible guest + bold claim (fits "[Credential] WARNS:"), still rising. Avoid crowded news cycles and stories built on
unproven allegations about private people. yt-dlp cannot download video here; ask the user for
the transcript.

## 1. Narration (the expensive step: read the whole transcript once)

- 1,750-1,850 words total, ~170 wpm; the TTS voice runs ~10 min at ~1,800 words. **The video
  must be >= 10:00**; if TTS comes out short, add transcript-backed lines, never filler.
- `S00` hook 70-85 words: most shocking concrete fact, guest + claim, an OPEN LOOP that S06 pays off.
- `S01`-`S06`: "Part n. Title." then ~250-290 words; each ends on a line pulling into the next.
- Retention writing: every number gets a comparison the viewer already knows ("$600B a year,
  nearly twice Microsoft"); one image per part ("a rocket running out of fuel"); a mid-part
  re-hook question every ~60 s; vary attribution (not "Zitron says" every line); the subscribe
  ask sits mid-video (end of S04), framed as a benefit.
- `S06` ends exactly: "This was [length] in ten minutes. The link to the full episode is in the
  description. And if you want more of the biggest conversations explained like this, subscribe."
- Every opinion/number/forecast attributed ("Cuban says…"). Include the host's strongest pushback.
  Money or health → say once "his view, not financial advice". No insults, no invented facts.
  Numbers written as spoken words.
- Optional cheaper path: the user runs `STORYBOOK_PROMPT.md` in another AI and sends the output.

## 2. Voice-over

**Default voice: ElevenLabs "Brian"** (from Ep11). The API key is a network secret on the
environment (host api.elevenlabs.io, header xi-api-key, the `sk_...` secret, not the key ID).
```
python3 scripts/generate_voiceover_el.py --episode epN --dry          # chars to generate vs budget
python3 scripts/generate_voiceover_el.py --episode epN --budget 9000  # speed 0.9 default
```
- The free plan is 10,000 chars/month: keep the whole narration <= ~9,000 chars. Write numbers as
  digits ("$895 billion", "47%", "2030") — ElevenLabs reads them correctly and it saves ~15% chars.
  Brian at 0.9 speaks ~140 wpm: ~1,500 words = ~11 min.
- `voice_cache/epN/` (committed) holds every take keyed by text+voice+model: re-running never pays
  again; only a scene whose text changed is generated. Commit the cache right after generating.
- Free plan needs attribution: description line "voice by ElevenLabs, elevenlabs.io".
- `scene` anchors must then use the digit form (`at: "$895 billion"`).

Fallback (free, edge-tts):
```
python3 scripts/list_proper_nouns.py narration/epN/*.txt        # show the user; fix scripts/pronunciation.json
SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 scripts/generate_voiceover.py --episode epN
SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 scripts/generate_voiceover.py --shorts --only SHxx
SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 scripts/generate_voiceover.py --opening epN
```
The pronunciation dictionary only changes what the voice hears; captions keep the display spelling.
Long runs: put them in the background (the output file stays empty until the script exits).

## 3. Scenes (`src/episodes/epN/scenes.ts`)

Beat DSL (`src/board/dsl.ts`): `T` display text, `H` hand/UI text, `I(icon,x,y,s)`, `N` counter,
`U/S/X/O/A` underline/strike/cross/circle/arrow, `P(src,x,y,w,h)` photo. Panel 1600x900.
Typical beat: `I(icon, 400, 430, 2)` left, `T(...)` at x=1100 right, `H(...)` lines below.
**Rotate scene kinds — never two of the same look in a row, and never more than ~40% claim cards.**
Rich scenes (`src/board/charts.ts`, after Lemo-Opuscar styles; drawn only by the motion engine):
`BARS(title, rows, {note, noteAt})` paper bar chart, `LINE` points over time, `SHEET(title, rows,
{formula})` spreadsheet with cells filling (row `color`: red/amber/lime/blue), `FLOW(center, rows,
{amount})` money flowing into a centre or `{dir:"loop"}` a cycle, `TIMELINE` dated stops.
Each row `{label, value?, text?, at?, hi?}` lands on its own `at` word (must be inside the beat);
`hi` = the red record with a pencil ring. Use them for every comparison, trend, money flow,
deadline. Other kinds: `N` counter for one big number, `P` photo + quote, list beats.
Keep a shot <= ~22 s: split long ones on a natural sentence.
- `at`: 3-6 exact narration words where the beat starts; item `at` for staggered reveals.
- First beat of S00 `drawn: true` with the guest photo + the hook number. Thumbnail A is a separate
  `V3EpNA` still (a film frame carries burned captions).
- Avoid glyphs the fonts lack: no `≈ ≠`; `→` is drawn by the engine; `AIs` becomes "AIS" in caps.
- New icons go at the end of `ICONS` in `src/board/icons.ts` (100x100 box, `fill: red` = accent).
- Validate (both must report 0):
```
python3 scripts/check_phrases.py src/episodes/epN/scenes.ts src/episodes/epN/timing.json
python3 scripts/check_items.py   src/episodes/epN/scenes.ts src/episodes/epN/timing.json
node_modules/.bin/tsc --noEmit -p .
```

## 4. Real people = licensed photos only

Never generate or cartoonise a real person, never crop another channel's thumbnail.
Wikimedia Commons (send a generic User-Agent, request `iiurlwidth=1280` — other sizes get 429):
```
https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=NAME&gsrnamespace=6&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1280&format=json
python3 scripts/photo_sticker.py photo.jpg public/thumbs/photo_<name>.png x0 y0 x1 y1
```
Record author + licence; add PHOTO CREDITS to the description and a credit line to each Short.
In `epN-reel/film.js` add the face to `FACES` (sticker pixels of the face centre/radius) and the
name to `WHO`; name labels in build_data.py `NAMES` get face badges automatically.

## 5. Motion film (the look that performs)

Dark stage, warm white Anton type, one red accent, paper/red shots for variety, drifting keyword
watermark + chart motif, whip cuts, word-by-word captions, photo sticker when a person is named.
```
python3 scripts/reel_prepare.py epN "Title"     # copies ep9-reel engine, builds vo/music/data.js
SK=$(ls -d /root/.claude/plugins/synced/*/*/skills/motion-reel)
node $SK/scripts/render.mjs --film epN-reel --contact --every 8 --workers 3   # look at phone_p*.png
node $SK/scripts/render.mjs --film epN-reel --hits && node $SK/scripts/sfx.mjs epN-reel
node $SK/scripts/render.mjs --film epN-reel --format 16x9 --video-only --fps 30 --workers 4   # ~50 min, background
node $SK/scripts/mix.mjs epN-reel --music-db -4 --sfx-db -2 --vo-db 2                       # -14 LUFS, final.mp4
```
Critique the contact sheets before the full render: text clipped or colliding, a shot that is
only caption for seconds, tiny text on phone pages. Fix in scenes.ts, re-run reel_prepare.

## 6. Opening (first 30 s) — A/B hooks

Analytics showed 63 % of viewers leaving before 0:30 when the opening did not deliver the
thumbnail's claim. Structure: cold open (<= 5 s, the thumbnail claim on frame 0, no title card) →
teaser (2-3 hard-cut hits) → one-sentence intro (<= `introMaxSeconds`) → body from "Part one".
1. Write `narration/epN/opening/OPEN_A.txt` (claim first, = thumbnail A) and `OPEN_B.txt` (number first).
2. TTS with `--opening epN`, then fill `src/episodes/epN/opening.json` (texts, icons, anchors).
3. Register the episode in `src/opening/registry.ts` and add `EpNOpening/EpNColdOpen/EpNTeaser`
   compositions to `src/Root.tsx` (copy the Ep9 block).
4. `python3 scripts/build_opening.py epN` resolves anchors → `audioStart/audioEnd` props and runs
   the pacing check (picture change every <= `maxStaticSeconds`, intro <= `introMaxSeconds`).
5. `scripts/assemble_opening.sh epN A` → 30 s previews (`out/epN-preview30-hookA.mp4`); show the user.
6. `scripts/assemble_opening.sh epN A --full` → `out/epN-final-hookA.mp4` + `.srt`, and prints the
   shifted chapter times — update them in YOUTUBE.md.

## 7. Thumbnails, Shorts, copy

- Thumbnails v3: `V3EpNA/B/C` in `src/ThumbnailsV3.tsx` (`<Guest src="thumbs/photo_<name>.png">`,
  Anton, <= 3 words, plain light/dark background), `<Still>` in Root, render with
  `node_modules/.bin/remotion still EpNThumbA out/epN-thumbnail-A.png --ignore-certificate-errors`.
  Check the headline does not touch the head.
- Shorts: 4 x 60-80 words, line 1 works without context, ends "The full breakdown is on the
  channel."; `src/scenes/EPNShorts.ts` (first beat `drawn` with the photo), label in
  `ShortsVideo.tsx`, id in `timeline.ts`, compositions `EpNShort1..4` in Root; render with
  `remotion render EpNShortK out/epN-shortK.mp4 --ignore-certificate-errors --crf=24 --log=error`.
- Titles without "podcast"/"summary": "[Actor] did surprising X. [Twist]." /
  "[Credential] WARNS: …" / a you-focused stake. Description: 2-line hook, what it covers with
  attribution, independent-commentary disclaimer + source link, CHAPTERS, PHOTO CREDITS, tags.
  Shorts: put the main video in "Related video".

## Deliver

Send the final MP4, SRT, thumbnails and Shorts with SendUserFile; pull a frame from each encoded
file and ffprobe it (duration >= 10:00, video + audio) before saying it is done. Summarise in
Indonesian: titles ↔ thumbnails, chapters, credits to keep, what was not verified by watching.

## Retention + growth layer (from the Nov 23 analytics)

Data: new hook lifted 0:30 retention 36.7% -> 44.5% (keep it). CTR can be 14% while average view
duration is ~1:40, so the middle and the payoff speed matter more than length. 6.1k views -> +4 subs:
a CTA after minute 2 reaches almost nobody. Traffic is search-led; non-Ed topics died (~6 views).

- Length: target 8-9 min (>= 8:00), cut weak segments rather than pad. The 10-minute rule is dropped.
- Spoken subscribe ask at ~1:45 with one reason: "Subscribe for the AI money story, explained every week."
- `epN-reel/film.json` (kept by reel_prepare): `ctaAt` (on-screen subscribe card, 4 s, top right,
  bell), `cta` text, `nexts` [[t, "NEXT"|"COMING UP"|"STILL TO COME", teaser], ...] every 60-90 s
  on shots whose top right is free (claim/photo/counter shots, not sheets), `endscreen` seconds
  (default 20, appended after the narration: "WATCH NEXT" + two 16:9 slots + round subscribe slot),
  `endVideos` [left, right] titles. All visual: changing them never regenerates the voice.
- youtube.txt carries: titles (name + number), chapters, END SCREEN + CARDS instructions with
  timestamps, PINNED COMMENT (a question + link to the previous related video), hashtags, the
  AI-narration + ElevenLabs line and the source credit unchanged.
- Shorts: 1 per episode for now (Shorts audience is mostly outside the target market).

### Retention lessons from Ep10's curve (Nov 23)
Ep10: 100% -> 33% by 0:30, ~25% by 1:40, then a gentle slope to ~12% at 11:05 (the middle holds).
Average view duration is decided in the first 30-100 s, not the middle.
- Part 1 continues the hook's claim. No backstory before Part 2 (Ep10's Part 1 opened on 2019
  history after a "he just resigned" hook and lost another quarter of viewers).
- The thumbnail's number or claim is spoken AND on screen before 0:30.
- 0-3 s: the voice starts on the number, no intro.
- Target: >= 45% at 0:30 (Ep9). Below that, fix the hook, not the middle.
- High CTR (14%) pulls casual browse viewers who bounce early; pick thumbnails in Test & Compare
  by watch time, and prefer text-led thumbnails that read as an explainer, not an interview clip.

### Ep8 ("$1T Con", 44% at 0:30, flat middle ~25% -> ~20%) vs Ep10 (33%, middle -> ~12%)
Both had the same free TTS voice, so the voice was not the difference. What Ep8 did:
- Hook = one shocking number + a twist ("that's not a bug, it's the business model") + a big-brand
  source (The Diary of a CEO, which people search) + a ROADMAP of what's coming + an open loop paid
  at the end ("and the one thing that would prove him wrong").
- Part 1 stayed on the hook's claim (spending numbers), no history lesson.
- Thumbnail: dark, tight face, 2-3 word quote ("IT'S A CON").
Ep10 lacked the roadmap and open loop and opened Part 1 on 2019 backstory.
Ep8's only sharp drop is the last ~15 s (outro): the 20 s end screen now catches those viewers.

### Viewer ask: "which podcast next?" (from Ep12)
- After the S06 subscribe line, a separate tiny scene S07 (~75 chars, so S06's voice is never
  regenerated): "And tell us in the comments: which long podcast should we break down next?"
  Scene: text only (WHICH PODCAST / SHOULD WE DO NEXT? / tell us in the comments).
- film.json `endAsk` puts the same ask under WATCH NEXT on the end screen.
- Pinned comment leads with the ask; read the replies before each topic-research round.

### Pre-render gates (from the Nov 25 evaluation: CTR fine, retention the problem)
Run after reel_prepare, fix every flag, then render:
```
python3 scripts/check_reel_pacing.py epN     # static >6 s, repeated scene kind, NEXT gaps, CTA 1:30-2:00,
                                             # part card before 0:30, length > targetDurationSeconds
python3 scripts/promise_check.py epN --thumb "THUMB TEXT"   # title + thumbnail terms said/shown in 15 s
python3 scripts/make_metadata.py epN         # storybook/epN/metadata.md + disclosure/credit/NFA checks
```
- film.json: `coldOpenLook` "dark" (default; Ed #1's dark opening held 44.5% at 0:30, the dossier
  openings 33-38%), `targetDurationSeconds` (default 510; voice script warns before spending).
- Hook = a number in the first words + the title's exact words (e.g. "boom or bust") + the
  people in the title, all inside 15 s; the first part card lands after 0:30.
- Items inside a beat must be listed in spoken order (anchors are searched forward).
- Pronunciation: scripts/pronunciation.json now also feeds the ElevenLabs script (display text
  kept in captions). Check a name against the person's own voice before adding it (Ed Zitron:
  "I'm your host, Ed Zitron" at ~2:26 of Better Offline monologues).
- After news changes a story (e.g. Jensen Huang reinstated Nov 23), add an "Update:" first line
  to every affected published description.
- package.json is committed now (it was lost with a container reset once): `npm install` restores
  node_modules; the music bed is rebuilt with motion-reel beats.py --synth (see ep8-reel/audio/loop_music.py).

## Hybrid format (from Nov 30; research/2026-11-30-hybrid-format.md)
"The story, explained by the people who know it best": one current event or question per video,
one podcast guest as the main expert, our channel owns the story. Identity line:
"We listen to the long podcasts so you don't have to. One story every week."

1. Script: templates/hybrid-script.md (S00 cold open + question + who answers, S01 context with a
   timeline, S02-S04 the guest's argument (chapters open with questions), S05 counterpoints,
   S06 what it means + ask + CTA). Mix ~25/60/15. 8-10 min. sources.md per episode.
   Transcripts go to transcripts/<ep>/*.txt (local only, gitignored) for quote checks.
   `python3 scripts/check_script.py epN` before any voice: numbers in sources.md, accusations hedged
   ("alleged", "reportedly", "according to"), quotes found in the transcript, mix, length.
2. Video look: film.json `"style": "cutout"`: one navy palette + yellow accent + paper grain for every
   shot. No photos of real people: EXPERT("Name", "mood", x, y, s, {role}) characters with name tags
   (assets/characters/<slug>/<mood>.png when supplied, else a drawn paper figure), QUOTE(text, source)
   paper cards for verbatim lines. build_data refuses P() photos in cutout films.
   Part cards say "PART n" (not EXHIBIT) in cutout films.
3. Thumbnails: thumbnails/<ep>/spec.json {A, B} -> `python3 scripts/make_thumbnails.py epN`.
   Layouts CloseUp / Versus / HeroProp / BigNumber / BeforeAfter, never the same twice in a row
   (thumbnails/history.json), A and B differ. 2-4 words that add to the title; mood accent
   (crisis red, win green, warning yellow, mystery purple); "?" on any unproven accusation;
   real people only as illustrated characters with expressions, never doing alleged acts.
4. Titles: event/question first, guest name kept for search ("Why Did Nvidia Take Jensen Huang Back
   After 10 Days? (Scott Galloway Explains)"). UPLOAD.txt gets a `=== GUEST ===` section;
   make_metadata.py checks guest in every title, guest not first, no accusation as fact.
   Check every number in a title against sources.md (the checker can't catch a wrong number).

### Art pack per episode: scenes + animated props (from Dec 5)
The user: no shot may show the background alone waiting for text, and the screen should move,
not just carry words. So every Flow prompt pack has three parts, each prompt opening with
"Save the generated image with the exact file name: X.png":
1. Characters (1:1, grey/tinted flat background, colour per person so files can be told apart).
2. Scenes (16:9 backgrounds, assets/scenes/<name>.jpg) — leave room for text.
3. **Props (8-12 per episode)**: one object per image, things code draws badly (GPU chip, vault,
   coin sack, domino row, iceberg, receipt, scales, chain, gavel, server rack, paper chart, rocket),
   same cut-paper style, thin white outline, centred, nothing else, plain light-grey #E6E6E6
   background, no text/digits/logos, 1:1. Cut with `python3 scripts/cutout_character.py in.jpg
   assets/props/<name>.png` (or rembg for dark backgrounds) and place with
   `PROP(name, x, y, h, {enter, idle, shakeAt, glow, at})`:
   enter drop | rise | pop | slideL | slideR | fade; idle float | bob | sway | pulse | spin | none;
   shakeAt = a spoken phrase that jolts it; glow = a pulsing halo colour. Plan at least one prop
   per part and on every number-heavy shot (props are listed in spoken order like any item).
   Demo: Ep16 opening (iceberg, vault, receipt), out/ep16-props-demo.mp4.
- build_data pulls each shot's hero (headline, number, chart, portrait, prop) to the cut when
  nothing would show for >0.8 s; check_reel_pacing flags EMPTY (>1.2 s of bare background).
