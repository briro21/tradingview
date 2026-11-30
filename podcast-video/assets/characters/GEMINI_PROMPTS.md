# Gemini prompts: character expressions and scene illustrations

Generate in ONE Gemini chat per person, so every expression stays the same character.
Attach one public reference photo of the person to the first message (for likeness only; the
output is an illustration, never a photo). Save each result as PNG and send it back; Claude
removes the background (rembg) and files it as assets/characters/<slug>/<mood>.png.

## 1. Base style (paste first, with the reference photo)

```
Create an illustration of the person in the attached photo as a flat cut-paper collage character:
shapes cut from coloured paper, thin white outline around the whole figure, soft drop shadow,
subtle paper grain. Friendly, respectful, not a caricature, no exaggerated features.
Upper body only (head to mid-chest), facing the viewer, centred, the same framing in every image.
Plain flat light-grey background (#E6E6E6), nothing else in the frame: no text, no logo, no props.
Square image, at least 1024 x 1024. Expression: NEUTRAL, calm, mouth closed.
```

## 2. Then one message per expression (same chat)

```
Same character, same outfit, same framing, same size and position. Only change the face and
shoulders. Expression: <EXPRESSION>.
```

| file (mood)     | <EXPRESSION>                                                        |
|-----------------|---------------------------------------------------------------------|
| neutral.png     | calm, attentive, mouth closed                                       |
| confident.png   | confident half-smile, chin slightly up, one eyebrow slightly raised |
| smug.png        | small knowing smirk, eyes half-closed                               |
| worried.png     | worried, eyebrows pulled together, tight lips                       |
| shocked.png     | surprised, eyebrows high, mouth open in an O                        |
| angry.png       | frustrated, frown, eyebrows down (not aggressive, no gestures)      |
| panic.png       | alarmed, wide eyes, hands near the face                             |
| sweating.png    | nervous, forced smile, one drop of sweat on the forehead            |

Never ask for an alleged act (handcuffs, money changing hands, spying, flags of other countries).

## 3. Scene illustrations (no people), same style

```
Flat cut-paper collage illustration, thin white outlines, soft drop shadows, paper grain,
deep navy background (#101A2E) with warm yellow (#FFC83D) accents. No people, no text, no logos.
16:9, at least 1600 x 900. Scene: <SCENE>.
```
