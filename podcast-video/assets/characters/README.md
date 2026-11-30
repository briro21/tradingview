# Character expressions (hybrid format)

One folder per recurring person, slug = lowercase name with underscores:

    assets/characters/ed_zitron/
      panic.png  smug.png  shocked.png  sweating.png  angry.png  confident.png  worried.png  (neutral.png optional)

- Our own paper-cutout / doodle style, transparent background, upper body, about 1000-1400 px tall.
- Expressions and symbols only. Never a depiction of an alleged act (no handcuffs, bribes, spying).
- Any subset works: a missing expression falls back to another file of the same person, and a
  person with no folder is drawn as the generic paper figure with a name tag.
- Used by the video engine (EXPERT(name, mood) in cutout films; reel_prepare copies them) and by
  scripts/make_thumbnails.py (thumbnails/<ep>/spec.json, "chars": [{"slug", "name", "expression"}]).
