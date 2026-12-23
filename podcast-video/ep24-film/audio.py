"""Voice + music bed + sound effects for ep24-film, then the final loudness mix (motion-reel mix.mjs)."""
import glob, json, subprocess
from pathlib import Path
R = Path(__file__).resolve().parent.parent; F = R / 'ep24-film'; (F / 'audio').mkdir(exist_ok=True); (R / 'out/ep24-film').mkdir(parents=True, exist_ok=True)
D = 597.8; t = json.load(open(R / 'src/episodes/ep24/timing.json')); K = sorted(t)
json.dump({"title": "Would You Lend OpenAI the Money?", "formats": ["16x9"], "duration": D}, open(F / 'film.json', 'w'), indent=1)
S = {'tick': ('tick', .10), 'thud': ('thud', .26), 'whoosh': ('whoosh', .13), 'big': ('pop', .20), 'paper': ('click', .22), 'riser': ('coins', .13), 'crack': ('thud', .34), 'card': ('impact', .30), 'stamp': ('thud+click', .5), 'click': ('click', .3), 'cut': ('whoosh', .11)}
B = json.load(open(F / 'beats.json')); out, last = [], {}
for a, k in json.load(open(F / 'hits.json')):
    if a - last.get(k, -9) < .16: continue
    last[k] = a; s, g = S[k]; out.append([(a - B['offset']) / B['period'], k, s, {"gain": g}])
(F / 'sfxhits.js').write_text('window.HITS=' + json.dumps(out) + ';window.ready.then(()=>{window.filmReady=true});')
ff = lambda *a: subprocess.Popen(['ffmpeg', '-y', '-v', 'error', *a])
ins, fl = [], []
for i, k in enumerate(K):
    ins += ['-i', str(R / f'public/ep24/{k}.mp3')]; fl.append(f"[{i}:a]aresample=48000,apad,atrim=0:{t[k]['frames'] / 30:.4f},asetpts=N/SR/TB[a{i}]")
fl.append(''.join(f'[a{i}]' for i in range(len(K))) + f'concat=n={len(K)}:v=0:a=1,pan=stereo|c0=c0|c1=c0,apad[o]')
P = [ff(*ins, '-filter_complex', ';'.join(fl), '-map', '[o]', '-t', str(D), str(F / 'audio/vo.wav')),
     ff('-i', str(R / 'ep8-reel/audio/music.wav'), '-af', f'aloop=loop=-1:size=2e9,atrim=0:{D},afade=t=out:st={D - 4}:d=4', str(F / 'audio/music.wav'))]
SK = sorted(glob.glob('/root/.claude/plugins/synced/*/*/skills/motion-reel'))[0]
P.append(subprocess.Popen(['node', SK + '/scripts/sfx.mjs', 'ep24-film'], cwd=R))
assert not any(p.wait() for p in P)
# S02: the voice says "dollars" like "doors". Drop that word (the script has "$2 trillion in compute") and
# give the 0.44 s back as pause after the sentence, so everything later keeps its timing.
import soundfile as sf, numpy as np
x, sr = sf.read(F / 'audio/vo.wav', dtype='float32'); o = sum(t[k]['frames'] for k in K[:2]) / 30
a, b, e, n = (int(round(v * sr)) for v in (o + 63.02, o + 63.46, o + 65.42, .012)); f = np.linspace(0, 1, n)[:, None]
y = np.concatenate([x[:a - n], x[a - n:a] * (1 - f) + x[b - n:b] * f, x[b:e], np.zeros((b - a, 2), 'float32'), x[e:]])
assert len(y) == len(x) and abs(x[e - 480:e + 480]).max() < .02; sf.write(F / 'audio/vo.wav', y.astype('float32'), sr, subtype='PCM_16')
subprocess.run(['node', SK + '/scripts/mix.mjs', 'ep24-film', '--music-db', '-4', '--sfx-db', '-2', '--vo-db', '2', '--no-mux'], cwd=R, check=True)
