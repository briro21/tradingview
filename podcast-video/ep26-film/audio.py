"""Voice + music bed + glass turns, vault and rain + sound effects for ep26-film, then the loudness mix (motion-reel mix.mjs).
The bed comes from motion-reel beats.py (lofi, D minor, 92 bpm, 166.957 s), looped on bar lines:  python3 ep26-film/audio.py <bed.wav>"""
import glob, json, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
R = Path(__file__).resolve().parent.parent; F = R / 'ep26-film'; (F / 'audio').mkdir(exist_ok=True); (R / 'out/ep26-film').mkdir(parents=True, exist_ok=True)
t = json.load(open(R / 'src/episodes/ep26/timing.json')); K = sorted(t); D = round(sum(v['frames'] for v in t.values()) / 30 + 20, 3); SR = 48000
json.dump({"title": "Five Turns of the AI Bubble", "formats": ["16x9"], "duration": D}, open(F / 'film.json', 'w'), indent=1)
P, O = 0.652174, 0.00155; nb = int((D - O) / P) + 1; b = [round(O + i * P, 5) for i in range(nb)]
json.dump({"bpm": 92.0, "period": P, "offset": O, "beats": b, "downbeats": b[::4], "duration": D, "sections": [{"name": "intro", "beat": 0}, {"name": "main", "beat": 16}, {"name": "end", "beat": nb - 4}]}, open(F / 'beats.json', 'w'))
x, sr = sf.read(sys.argv[1], dtype='float32'); assert sr == SR
a, e = (int(round((O + q * P) * SR)) for q in (16, 252)); N = int(D * SR); y = np.concatenate([x[:a]] + [x[a:e]] * 6)[:N].copy()
y[-4 * SR:] *= np.linspace(1, 0, 4 * SR)[:, None]
SC = {s[1]: s[2] for s in json.loads(subprocess.run(['node', str(F / 'render.js'), 'info'], capture_output=True, text=True, check=True).stdout)['scenes']}
C = list(SC.values()) + [D - 20]; end = lambda k: C[C.index(SC[k]) + 1]
rg = np.random.default_rng(3); flt = lambda v, lo, hi: sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), v)
def add(at, w, g):
    i = int(at * SR); w = w[:max(0, N - i)]; y[i:i + len(w)] += (w * g)[:, None]
def rainbed(u, v, g):
    n = int((v - u) * SR); w = flt(rg.standard_normal(n), 500, 6000) * .5 + flt(rg.standard_normal(n), 60, 260) * (1 + .6 * np.sin(np.arange(n) / SR * 1.7)); w /= np.abs(w).max(); f = min(n // 3, SR)
    w[:f] *= np.linspace(0, 1, f); w[-f:] *= np.linspace(1, 0, f); add(u, w, g)
def thunder(u, g=.5):
    n = int(2.6 * SR); q = np.arange(n) / SR; w = flt(rg.standard_normal(n), 35, 240) * np.exp(-q * 1.7) * (1 - np.exp(-q * 60)); add(u, w / np.abs(w).max(), g)
def glass(u, d=1.6, g=.13):
    """a kaleidoscope turning: a swirl of filtered noise with small glass clicks that slow down as it settles"""
    n = int(d * SR); q = np.arange(n) / SR; w = flt(rg.standard_normal(n), 1800, 7000) * np.sin(np.pi * np.minimum(1, q / d)) ** 1.5; add(u, w / np.abs(w).max(), g * .55); c = 0.
    while c < d:
        m = int(.16 * SR); r = np.arange(m) / SR; f = rg.uniform(1900, 4600); add(u + c, (np.sin(2 * np.pi * f * r) + .5 * np.sin(2 * np.pi * f * 2.76 * r)) * np.exp(-r * 42), g * .5 * rg.uniform(.4, 1)); c += .035 + .16 * (c / d) ** 2
def rumble(u, d, g=.3):
    n = int(d * SR); q = np.arange(n) / SR; w = flt(rg.standard_normal(n), 28, 130) * np.sin(np.pi * q / d) ** .7; add(u, w / np.abs(w).max(), g)
W = json.loads((F / 'words.js').read_text().split('const WORDS=')[1].split(';const SEC')[0]); word = lambda w, s: next(q[1] for q in W if q[1] > s and q[0].lower().startswith(w))
L = json.loads(subprocess.run(['node', str(F / 'render.js'), 'info'], capture_output=True, text=True, check=True).stdout)['scenes']
for sec, st, at in L:
    if st in ('Turn one', 'Turn two', 'Turn three', 'Turn four', 'Turn five', 'Now turn it', 'Turn it again', 'Five turns'): glass(at)
glass(SC['To see who'] + 5.6, 1.7); glass(SC['Break bend or'], 1.8, .1)
rumble(SC['By November 20'] + .2, 3.9, .22); rumble(SC['Borrowed money'], 2.2, .24); rumble(SC['A critic an'] + 5.2, 3.6, .38)
rainbed(SC['Picture one it'], end('OpenAI runs out'), .13); thunder(word('breaks', SC['Picture one it'])); thunder(word('depression', SC['OpenAI runs out']) - .1, .6)
sf.write(F / 'audio/music.wav', np.clip(y, -1, 1), SR, subtype='PCM_16')
S = {'tick': ('tick', .10), 'thud': ('thud', .26), 'whoosh': ('whoosh', .13), 'big': ('pop', .20), 'paper': ('click', .22), 'riser': ('coins', .13), 'crack': ('thud', .34), 'card': ('impact', .30), 'stamp': ('thud+click', .5), 'click': ('click', .3), 'cut': ('whoosh', .11)}
out, last = [], {}
for at, k in json.load(open(F / 'hits.json')):
    if at - last.get(k, -9) < .16: continue
    last[k] = at; s, g = S[k]; out.append([(at - O) / P, k, s, {"gain": g}])
(F / 'sfxhits.js').write_text('window.HITS=' + json.dumps(out) + ';window.ready.then(()=>{window.filmReady=true});')
ins, fl = [], []
for i, k in enumerate(K):
    ins += ['-i', str(R / f'public/ep26/{k}.mp3')]; fl.append(f"[{i}:a]aresample=48000,apad,atrim=0:{t[k]['frames'] / 30:.4f},asetpts=N/SR/TB[a{i}]")
fl.append(''.join(f'[a{i}]' for i in range(len(K))) + f'concat=n={len(K)}:v=0:a=1,pan=stereo|c0=c0|c1=c0,apad[o]')
SK = sorted(glob.glob('/root/.claude/plugins/synced/*/*/skills/motion-reel'))[0]
Q = [subprocess.Popen(['ffmpeg', '-y', '-v', 'error', *ins, '-filter_complex', ';'.join(fl), '-map', '[o]', '-t', str(D), str(F / 'audio/vo.wav')]), subprocess.Popen(['node', SK + '/scripts/sfx.mjs', 'ep26-film'], cwd=R)]
assert not any(p.wait() for p in Q)
subprocess.run(['node', SK + '/scripts/mix.mjs', 'ep26-film', '--music-db', '-4', '--sfx-db', '-2', '--vo-db', '2', '--no-mux'], cwd=R, check=True)
