"""Pre-voice checks for a hybrid-format script (templates/hybrid-script.md).

    python3 scripts/check_script.py ep14 [--transcripts transcripts/ep14]

1. SOURCES  every number in narration/<ep>/S*.txt appears in storybook/<ep>/sources.md
2. CLAIMS   accusation words carry "alleged / reportedly / according to / accused / allegations"
            in the same sentence
3. QUOTES   every "quoted span" of 4+ words in the narration and every QUOTE("...") in
            src/episodes/<ep>/scenes.ts is found (fuzzy) in the transcripts
4. MIX      words in context (S00-S01) / guest (S02-S04) / counter (S05-S06): ~25/60/15, warn if off
5. LENGTH   estimated narration 600-690 s at 137 wpm (the channel promises ~10 minutes)
Exit code 1 if 1-3 fail; 4-5 are warnings.
"""
import argparse
import difflib
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ACCUSE = r"\b(spy|spies|spying|espionage|smuggl\w*|fraud\w*|brib\w*|blackmail\w*|crime|criminal\w*|illegal\w*|corrupt\w*|launder\w*|stole|theft|embezzl\w*)\b"
HEDGE = r"\b(alleg\w*|reported\w*|according to|accus\w*|claims?|suspect\w*|investigat\w*|charged|if true|unproven|not proven)\b"
norm = lambda s: re.sub(r"[^a-z0-9 ]", " ", s.lower())


def numbers(text):
    out = set()
    for m in re.finditer(r"\$?\d[\d,.]*\s?(?:%|trillion|billion|million|x)?", text):
        tok = m.group(0).strip().rstrip(".,")
        if re.fullmatch(r"\d{1,2}", tok):          # bare small numbers (2 or 3 players, 10 days) are prose
            continue
        out.add(tok)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("ep")
    ap.add_argument("--transcripts")
    a = ap.parse_args()
    nar = {f.stem: " ".join(f.read_text().split()) for f in sorted((ROOT / "narration" / a.ep).glob("S*.txt"))}
    fails, warns = [], []

    src_path = ROOT / "storybook" / a.ep / "sources.md"
    sources = src_path.read_text() if src_path.exists() else ""
    if not sources:
        fails.append(f"SOURCES: {src_path.relative_to(ROOT)} missing")
    for sid, t in nar.items():
        for n in sorted(numbers(t)):
            core = re.sub(r"[^\d.]", "", n)
            if core and core not in re.sub(r"[^\d.\n ]", "", sources):
                fails.append(f"SOURCES: {sid} '{n}' has no line in sources.md")

    for sid, t in nar.items():
        for sent in re.split(r"(?<=[.?!])\s+", t):
            if re.search(ACCUSE, sent, re.I) and not re.search(HEDGE, sent, re.I):
                fails.append(f"CLAIM: {sid} unhedged: \"{sent[:110]}\"")

    tdir = Path(a.transcripts) if a.transcripts else ROOT / "transcripts" / a.ep
    corpus = " ".join(norm(re.sub(r"\[\d+:\d+(?::\d+)?\]", " ", p.read_text())) for p in tdir.glob("*.txt")) if tdir.exists() else ""
    quotes = [(sid, q) for sid, t in nar.items() for q in re.findall(r"\"([^\"]+)\"", t) if len(q.split()) >= 4]
    sc = ROOT / "src" / "episodes" / a.ep / "scenes.ts"
    if sc.exists():
        quotes += [("scenes", q) for q in re.findall(r'\bQ(?:UOTE)?\(\s*"((?:[^"\\]|\\.)+)"', sc.read_text())]
    if quotes and not corpus:
        fails.append(f"QUOTES: {len(quotes)} quote(s) but no transcripts in {tdir}")
    for sid, q in quotes:
        nq = " ".join(norm(q).split())
        if corpus and nq not in corpus:
            words = corpus.split()
            k = len(nq.split())
            best = max((difflib.SequenceMatcher(None, nq, " ".join(words[i:i + k])).ratio()
                        for i in range(0, max(1, len(words) - k), 2)), default=0)
            if best < 0.85:
                fails.append(f"QUOTE: {sid} not in transcript (best match {best:.2f}): \"{q[:80]}\"")

    wc = {k: len(v.split()) for k, v in nar.items()}
    total = sum(wc.values()) or 1
    ctx = (wc.get("S00", 0) + wc.get("S01", 0)) / total
    guest = sum(v for k, v in wc.items() if k[:3] in ("S02", "S03", "S04")) / total   # S04b etc. count too
    counter = (wc.get("S05", 0) + wc.get("S06", 0)) / total
    if not (0.15 <= ctx <= 0.35) or guest < 0.5 or counter > 0.30:
        warns.append(f"MIX: context {ctx:.0%} / guest {guest:.0%} / counter {counter:.0%} (target ~25/60/15)")
    secs = total / 137 * 60
    if not 600 <= secs <= 690:   # the channel promises ~10 minutes (owner, Nov 30)
        warns.append(f"LENGTH: ~{secs / 60:.1f} min ({total} words); target 10-11.5 min")

    print(f"{a.ep}: {total} words, ~{secs / 60:.1f} min, mix {ctx:.0%}/{guest:.0%}/{counter:.0%}, {len(quotes)} quote(s)")
    for f in fails:
        print("  FAIL", f)
    for w in warns:
        print("  WARN", w)
    print("PASS" if not fails else f"{len(fails)} failure(s)")
    raise SystemExit(1 if fails else 0)


if __name__ == "__main__":
    main()
