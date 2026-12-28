"""Re-record one passage of a cached ElevenLabs take and splice it in; the text and cache key stay the same.

    python3 scripts/patch_voice.py ep25 S03 "Zitron has a list. ..." ["Zitron=Zit-tron"]

The optional respelling is used for the voice only. Respell by INSERTING characters, so the
timings of the inserted ones can be dropped, or by swapping letters one for one (Cembalest=Sembalest). Run generate_voiceover_el.py afterwards (0 characters).
"""
import base64
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from generate_voiceover import apply_pron, load_pron  # noqa: E402
from generate_voiceover_el import call_api, duration_of, key_of  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
ep, scene, phrase = sys.argv[1:4]
resp = dict(x.split("=") for x in sys.argv[4:])
spoken = apply_pron(" ".join((ROOT / "narration" / ep / f"{scene}.txt").read_text().split()), load_pron())
meta = ROOT / "voice_cache" / ep / f"{scene}.{key_of(spoken, 'brian')}.json"
mp3 = meta.with_suffix(".mp3")
m = json.loads(meta.read_text())
al = m["alignment"]
C, ST, EN = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
txt = "".join(C)
assert txt.count(phrase) == 1, "phrase must occur exactly once"
i = txt.index(phrase)
j = i + len(phrase)
say = phrase
for a, b in resp.items():
    say = say.replace(a, b)
d = call_api(say, "brian", m["settings"])
tmp = meta.with_suffix(".patch.mp3")
tmp.write_bytes(base64.b64decode(d["audio_base64"]))
n = d["alignment"]
keep, k = [], 0
for q, ch in enumerate(n["characters"]):   # drop the characters the respelling inserted
    if k < len(phrase) and ch.lower() == phrase[k].lower():
        keep.append(q)
        k += 1
if len(say) == len(phrase) == len(n["characters"]):   # letter-for-letter swap
    keep, k = list(range(len(phrase))), len(phrase)
assert k == len(phrase), "respelling must only insert characters"
ns, ne = n["character_start_times_seconds"], n["character_end_times_seconds"]
a0 = ST[i]                                   # old passage: a0..a1 (+ its following pause stays)
a1 = EN[j - 1]
p0, p1 = ns[keep[0]], ne[keep[-1]]
lead = min(.04, a0, p0)                      # tiny overlap of silence on both sides
shift = (p1 - p0) - (a1 - a0)
out = meta.with_suffix(".new.mp3")
f = "aresample=44100,aformat=channel_layouts=mono"
rms = lambda src, s, e: float(next(x for x in subprocess.run(
    ["ffmpeg", "-hide_banner", "-i", str(src), "-af", f"atrim={s}:{e},volumedetect", "-f", "null", "-"],
    capture_output=True, text=True).stderr.splitlines() if "mean_volume" in x).split(":")[1].split()[0])
gain = max(-3, min(3, rms(mp3, a0, a1) - rms(tmp, p0, p1)))
parts = [f"[1:a]{f},atrim={p0 - lead}:{p1},asetpts=N/SR/TB,volume={gain}dB,afade=t=in:d=0.01,afade=t=out:st={p1 - p0 + lead - .01}:d=0.01[b]",
         f"[0:a]{f},atrim={a1},asetpts=N/SR/TB,afade=t=in:d=0.01[c]"]
if a0 - lead > .01:
    parts.append(f"[0:a]{f},atrim=0:{a0 - lead},asetpts=N/SR/TB,afade=t=out:st={a0 - lead - .01}:d=0.01[a]")
    parts.append("[a][b][c]concat=n=3:v=0:a=1[o]")
else:
    parts.append("[b][c]concat=n=2:v=0:a=1[o]")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-i", str(tmp), "-filter_complex", ";".join(parts),
                "-map", "[o]", "-c:a", "libmp3lame", "-b:a", "128k", str(out)], check=True)
for x, q in enumerate(keep):
    ST[i + x], EN[i + x] = round(a0 + ns[q] - p0, 4), round(a0 + ne[q] - p0, 4)
for x in range(j, len(C)):
    ST[x], EN[x] = round(ST[x] + shift, 4), round(EN[x] + shift, 4)
m.setdefault("patched", []).append({"phrase": phrase, "respell": resp, "gain_db": round(gain, 2)})
old = duration_of(mp3)
out.replace(mp3)
tmp.unlink()
meta.write_text(json.dumps(m))
print(f"{scene}: {old:.2f}s -> {duration_of(mp3):.2f}s, shift {shift:+.2f}s, gain {gain:+.1f} dB, {len(say)} chars")
