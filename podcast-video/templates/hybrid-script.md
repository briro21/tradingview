# Hybrid script template: "The story, explained by the people who know it best"

One current event or question per video. Our channel owns the story; one podcast guest is the
main expert voice. Channel line: "We listen to the long podcasts so you don't have to."
Target 8-10 minutes (~1,100-1,350 words at Brian 0.9). Cut weak segments instead of compressing.

## Narration files (narration/epN/) and their role

| File | Time | Role | Mix |
|---|---|---|---|
| S00 | 0:00-0:40 | Cold open: the news fact or number, plainly (0:00-0:15). Then the question + who answers it ("Scott Galloway has a blunt answer."), and the roadmap. | context |
| S01 | 0:40-1:45 | Context: what happened, in order (timeline on screen), sources named. Subscribe CTA near the end (~1:30). Starts "Part one." | context ~25% |
| S02 | 1:45- | Guest chapter 1. Opens with a re-hook question. | guest |
| S03 |  | Guest chapter 2, opens with a question. | guest ~60% |
| S04 | -7:00 | Guest chapter 3 (+4 if needed), opens with a question. | guest |
| S05 | 7:00-8:30 | Counterpoints: what other experts or the other side say, and what is unknown. | counter ~15% |
| S06 | 8:30-end | What it means for the viewer + "not financial advice" where money is involved + the ask + the CTA. | counter |

S06 ends exactly:
"Which long podcast should we break down next? Tell us in the comments. We listen to the long
podcasts so you don't have to. One story every week. Subscribe."

## Writing rules
- The guest's views are attributed every time ("Galloway argues", "in Witt's telling"). Never as fact.
- Accusations (spy, smuggling, fraud, bribe, blackmail, crime, illegal, corruption) carry "alleged",
  "reportedly", "according to <source>" or "accused" in the same sentence. Never stated as fact.
- Direct quotes only when they are in the transcript (transcripts/epN/*.txt). In scenes use
  QUOTE("...", "Name, Show"). Paraphrase everything else.
- Every number and checkable claim has a line in storybook/epN/sources.md:
  `- <number or claim> | <source: show + minute, or article> | <link>`
- Numbers as digits ($1.4 trillion, 47%, 2030): ElevenLabs reads them and it saves characters.
- Each chapter opens with a question; a "NEXT" teaser every 60-90 s (film.json nexts).

## Checks (before any voice is generated)
```
python3 scripts/check_script.py epN      # sources, hedged accusations, quotes vs transcript, mix, length
```
