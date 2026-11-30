"""Cut a phrase out of a cached ElevenLabs take, without paying for a new one.

    python3 scripts/splice_voice.py ep14 S06 "One story every week. "

Removes the phrase from narration/<ep>/<scene>.txt, cuts the matching audio out of the cached take
(from the phrase's first spoken character to the first character after it, so the pause that
follows the phrase goes too), shifts the character timings, and stores the result as the cache
entry for the new text. Then run generate_voiceover_el.py: it finds the take cached and spends no
characters. The phrase must occur once in the spoken text (after the pronunciation dictionary).
"""
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from generate_voiceover import apply_pron, load_pron  # noqa: E402
from generate_voiceover_el import key_of  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent


def main():
    ep, scene, phrase = sys.argv[1], sys.argv[2], sys.argv[3]
    voice = sys.argv[4] if len(sys.argv) > 4 else "brian"
    txt_path = ROOT / "narration" / ep / f"{scene}.txt"
    pron = load_pron()
    old_spoken = apply_pron(" ".join(txt_path.read_text(encoding="utf-8").split()), pron)
    cache = ROOT / "voice_cache" / ep
    meta = cache / f"{scene}.{key_of(old_spoken, voice)}.json"
    if not meta.exists():
        raise SystemExit(f"no cached take for the current text of {scene}")
    m = json.loads(meta.read_text(encoding="utf-8"))
    al = m["alignment"]
    chars = "".join(al["characters"])
    assert chars == old_spoken, "cached alignment does not match the spoken text"
    sp_phrase = apply_pron(phrase, pron)
    i = chars.find(sp_phrase)
    if i < 0 or chars.find(sp_phrase, i + 1) >= 0:
        raise SystemExit(f'"{phrase}" must occur exactly once in {scene}')
    j = i + len(sp_phrase)
    first = next(k for k in range(i, j) if not chars[k].isspace())
    a = al["character_start_times_seconds"][first]
    b = al["character_start_times_seconds"][j] if j < len(chars) else al["character_end_times_seconds"][-1]
    cut = b - a
    st, en = al["character_start_times_seconds"], al["character_end_times_seconds"]
    keep = [k for k in range(len(chars)) if not (i <= k < j)]
    new_al = {"characters": [chars[k] for k in keep],
              "character_start_times_seconds": [round(st[k] - (cut if k >= j else 0), 4) for k in keep],
              "character_end_times_seconds": [round(en[k] - (cut if k >= j else 0), 4) for k in keep]}
    while new_al["characters"] and new_al["characters"][-1].isspace():   # phrase at the very end
        for kk in new_al: new_al[kk].pop()
    new_spoken = "".join(new_al["characters"])
    raw = txt_path.read_text(encoding="utf-8")
    if raw.count(phrase) != 1:
        raise SystemExit(f'"{phrase}" must occur exactly once in {txt_path}')
    txt_path.write_text(raw.replace(phrase, "", 1).rstrip() + "\n", encoding="utf-8")
    assert apply_pron(" ".join(txt_path.read_text(encoding="utf-8").split()), pron) == new_spoken, "text and audio disagree"
    k = key_of(new_spoken, voice)
    src_mp3 = meta.with_suffix(".mp3")
    dst_mp3 = cache / f"{scene}.{k}.mp3"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src_mp3), "-af",
                    f"aselect='not(between(t,{a:.4f},{b:.4f}))',asetpts=N/SR/TB", "-c:a", "libmp3lame", "-b:a", "128k", str(dst_mp3)], check=True)
    m.update({"text": new_spoken, "alignment": new_al, "spliced_from": meta.name, "cut": [round(a, 3), round(b, 3)]})
    (cache / f"{scene}.{k}.json").write_text(json.dumps(m), encoding="utf-8")
    meta.unlink(); src_mp3.unlink()
    print(f'{scene}: cut "{phrase.strip()}" ({a:.2f}-{b:.2f}s, {cut:.2f}s) -> {dst_mp3.name}')


if __name__ == "__main__":
    main()
