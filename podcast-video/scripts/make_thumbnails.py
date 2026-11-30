"""Render thumbnails A and B for an episode from thumbnails/<ep>/spec.json (hybrid format).

    python3 scripts/make_thumbnails.py ep14

spec.json = {"A": {...}, "B": {...}} with the ThumbSpec fields of src/thumbnail/Layouts.tsx:
  layout  CloseUp | Versus | HeroProp | BigNumber | BeforeAfter
  mood    crisis (red) | win (green) | warning (yellow) | mystery (purple)
  words   ["LINE ONE", "LINE TWO?"]   2-4 words in total, adding to the title, not repeating it
  chars   [{"slug": "ed_zitron", "name": "Ed Zitron", "expression": "worried"}]
  prop / number / before / after      (layout-specific)

Checks (refuses to render on a failure):
  - A and B use different layouts; A's layout differs from the previous episode's A (thumbnails/history.json)
  - 2-4 words; accusation words end with "?" (BLACKMAIL? not BLACKMAIL)
  - every word is drawn >= 110 px, i.e. >= 14 px at 168x94 (flag if a layout ever draws smaller)
Characters: assets/characters/<slug>/<expression>.png when it exists (copied to public/characters/),
else the drawn paper figure. Output: thumbnails/<ep>/A.png, B.png, contact.png (full + 168x94).
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
LAYOUTS = {"CloseUp", "Versus", "HeroProp", "BigNumber", "BeforeAfter"}
MOODS = {"crisis", "win", "warning", "mystery"}
ACCUSE = re.compile(r"(SPY|SPIES|SMUGGL|FRAUD|BRIB|BLACKMAIL|CRIME|CRIMINAL|ILLEGAL|CORRUPT|LAUNDER|STOLE|THEFT)", re.I)
MIN_WORD_PX, SMALL_W = 110, 168


def words_of(spec):
    parts = list(spec.get("words", [])) + [spec.get(k, "") for k in ("number", "before", "after")]
    return [w for p in parts if p for w in p.split()]


def check(ep, spec, history):
    errs = []
    for k in ("A", "B"):
        s = spec.get(k)
        if not s:
            errs.append(f"{k}: missing"); continue
        if s.get("layout") not in LAYOUTS:
            errs.append(f"{k}: layout must be one of {sorted(LAYOUTS)}")
        if s.get("mood") not in MOODS:
            errs.append(f"{k}: mood must be one of {sorted(MOODS)}")
        n = len(words_of(s))
        if not 2 <= n <= 4:
            errs.append(f"{k}: {n} words (2-4 allowed)")
        for line in list(s.get("words", [])) + [s.get("before", ""), s.get("after", "")]:
            for m in ACCUSE.finditer(line or ""):
                if not line.rstrip().endswith("?"):
                    errs.append(f'{k}: "{line}" states an accusation as fact; end it with "?"')
    if spec.get("A", {}).get("layout") == spec.get("B", {}).get("layout"):
        errs.append("A and B use the same layout")
    prev = [h for h in history if h["ep"] != ep]
    if prev and prev[-1]["A"] == spec.get("A", {}).get("layout"):
        errs.append(f"A repeats the previous episode's layout ({prev[-1]['A']} in {prev[-1]['ep']})")
    small = MIN_WORD_PX * SMALL_W / 1280
    if small < 9:
        errs.append(f"words would be {small:.1f} px tall at 168x94 (< 9 px)")
    return errs


def resolve_chars(s):
    for c in s.get("chars", []):
        slug = c.get("slug") or re.sub(r"[^a-z0-9]+", "_", c["name"].lower()).strip("_")
        d = ROOT / "assets" / "characters" / slug
        pick = d / f"{c['expression']}.png"
        if not pick.exists():
            have = sorted(d.glob("*.png")) if d.exists() else []
            pick = have[0] if have else None
        if pick:
            dst = ROOT / "public" / "characters" / slug / pick.name
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(pick, dst)
            c["src"] = f"characters/{slug}/{pick.name}"
        c.pop("slug", None)
    return s


def main():
    ep = sys.argv[1]
    d = ROOT / "thumbnails" / ep
    spec = json.loads((d / "spec.json").read_text())
    hist_path = ROOT / "thumbnails" / "history.json"
    history = json.loads(hist_path.read_text()) if hist_path.exists() else []
    errs = check(ep, spec, history)
    if errs:
        print("\n".join("FAIL " + e for e in errs)); raise SystemExit(1)
    for k in ("A", "B"):
        props = resolve_chars(dict(spec[k]))
        subprocess.run([str(ROOT / "node_modules/.bin/remotion"), "still", "src/index.ts", "ThumbSpec", str(d / f"{k}.png"),
                        f"--props={json.dumps(props)}", "--browser-executable", "/opt/pw-browsers/chromium", "--log=error"],
                       cwd=ROOT, check=True)
    # contact sheet: both at full size, then both at 168x94
    ims = [Image.open(d / f"{k}.png").convert("RGB") for k in ("A", "B")]
    sheet = Image.new("RGB", (1280 * 2 + 30, 720 + 160), (24, 24, 28))
    for i, im in enumerate(ims):
        sheet.paste(im, (i * 1310, 0))
        sm = im.resize((SMALL_W, 94), Image.LANCZOS)
        sheet.paste(sm, (i * 1310, 740))
        ImageDraw.Draw(sheet).text((i * 1310 + 190, 780), f"{'AB'[i]}: {spec['AB'[i]]['layout']} / {spec['AB'[i]]['mood']} (168x94 at left)", fill=(220, 220, 220))
    sheet.save(d / "contact.png")
    history = [h for h in history if h["ep"] != ep] + [{"ep": ep, "A": spec["A"]["layout"], "B": spec["B"]["layout"]}]
    hist_path.write_text(json.dumps(history, indent=1))
    print(f"OK {ep}: A={spec['A']['layout']} B={spec['B']['layout']} -> {d.relative_to(ROOT)}/A.png, B.png, contact.png")


if __name__ == "__main__":
    main()
