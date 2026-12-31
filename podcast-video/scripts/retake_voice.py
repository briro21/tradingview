"""Replace one passage of a cached ElevenLabs take with NEW wording; pays only for the new passage.

    python3 scripts/retake_voice.py ep27 S03 "for roughly $1.29 billion." "for roughly $1.3 billion."

Edits narration/<ep>/<scene>.txt, records the new passage, splices it into the take and stores the
result under the new text's cache key. Run generate_voiceover_el.py afterwards (0 characters).
Use whole sentences so the intonation matches. For the same wording, use patch_voice.py.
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
ep, scene, old, new = sys.argv[1:5]
pron, src = load_pron(), ROOT / "narration" / ep / f"{scene}.txt"
raw = src.read_text(encoding="utf-8")
assert raw.count(old) == 1, "the old passage must occur exactly once"
spoken = lambda s: apply_pron(" ".join(s.split()), pron)
raw2 = raw.replace(old, new)
cache = ROOT / "voice_cache" / ep
meta = cache / f"{scene}.{key_of(spoken(raw), 'brian')}.json"
mp3 = meta.with_suffix(".mp3")
m = json.loads(meta.read_text())
al = m["alignment"]
C, ST, EN = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
so, sn = spoken(old), spoken(new)
i = "".join(C).index(so)
j = i + len(so)
assert 0 < i and j < len(C), "passages at the very start or end are not supported"
d = call_api(sn, "brian", m["settings"])
n = d["alignment"]
assert "".join(n["characters"]) == sn
ns, ne = n["character_start_times_seconds"], n["character_end_times_seconds"]
dst = cache / f"{scene}.{key_of(spoken(raw2), 'brian')}.json"
tmp, out = dst.with_suffix(".tmp.mp3"), dst.with_suffix(".mp3")
tmp.write_bytes(base64.b64decode(d["audio_base64"]))
a0, a1, p0, p1 = ST[i], EN[j - 1], ns[0], ne[-1]
lead = min(.04, a0, p0)
rms = lambda f, s, e: float(next(x for x in subprocess.run(
    ["ffmpeg", "-hide_banner", "-i", str(f), "-af", f"atrim={s}:{e},volumedetect", "-f", "null", "-"],
    capture_output=True, text=True).stderr.splitlines() if "mean_volume" in x).split(":")[1].split()[0])
gain = max(-3, min(3, rms(mp3, a0, a1) - rms(tmp, p0, p1)))
f = "aresample=44100,aformat=channel_layouts=mono"
flt = (f"[0:a]{f},atrim=0:{a0 - lead},asetpts=N/SR/TB,afade=t=out:st={a0 - lead - .01}:d=0.01[a];"
       f"[1:a]{f},atrim={p0 - lead}:{p1},asetpts=N/SR/TB,volume={gain}dB,afade=t=in:d=0.01,afade=t=out:st={p1 - p0 + lead - .01}:d=0.01[b];"
       f"[0:a]{f},atrim={a1},asetpts=N/SR/TB,afade=t=in:d=0.01[c];[a][b][c]concat=n=3:v=0:a=1[o]")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-i", str(tmp), "-filter_complex", flt,
                "-map", "[o]", "-c:a", "libmp3lame", "-b:a", "128k", str(out)], check=True)
shift = (p1 - p0) - (a1 - a0)
al["characters"] = C[:i] + list(sn) + C[j:]
al["character_start_times_seconds"] = ST[:i] + [round(a0 + x - p0, 4) for x in ns] + [round(x + shift, 4) for x in ST[j:]]
al["character_end_times_seconds"] = EN[:i] + [round(a0 + x - p0, 4) for x in ne] + [round(x + shift, 4) for x in EN[j:]]
m.setdefault("patched", []).append({"old": old, "new": new, "gain_db": round(gain, 2)})
assert "".join(al["characters"]) == spoken(raw2)
dst.write_text(json.dumps(m))
src.write_text(raw2, encoding="utf-8")
tmp.unlink()
print(f"{scene}: {duration_of(mp3):.2f}s -> {duration_of(out):.2f}s, gain {gain:+.1f} dB, {len(sn)} chars")
