"""Voice + music bed + weather and hooves + sound effects for ep25-film, then the loudness mix (motion-reel mix.mjs).
The bed comes from motion-reel beats.py (lofi, D minor, 92 bpm, 166.957 s), looped on bar lines:  python3 ep25-film/audio.py <bed.wav>"""
import glob, json, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
R = Path(__file__).resolve().parent.parent; F = R / 'ep25-film'; (F / 'audio').mkdir(exist_ok=True); (R / 'out/ep25-film').mkdir(parents=True, exist_ok=True)
t = json.load(open(R / 'src/episodes/ep25/timing.json')); K = sorted(t); D = round(sum(v['frames'] for v in t.values()) / 30 + 20, 3); SR = 48000
json.dump({"title": "Ed Zitron: This Is Wrapping Up", "formats": ["16x9"], "duration": D}, open(F / 'film.json', 'w'), indent=1)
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
def hooves(u, v, g=.22):
    n = int(.09 * SR); q = np.arange(n) / SR; k = np.sin(2 * np.pi * (95 * q - 260 * q * q)) * np.exp(-q * 45) + flt(rg.standard_normal(n), 300, 1500) * np.exp(-q * 90) * .8; p = 2 * np.pi / 9; c = u   # one stride = one leg cycle on screen
    while c < v:
        for d, m in ((0, .7), (.16, .8), (.32, 1)): add(c + d * p * 1.4, k, g * m * min(1, (c - u) / .4 + .3, (v - c) / .4 + .2))
        c += p
rainbed(SC['Then came December'] + 1, end('came down on'), .16); rainbed(SC["You'd think the wind"], end("You'd think the wind"), .09); rainbed(sum(t[k]['frames'] for k in K[:3]) / 30, end('He calls it his'), .10); rainbed(SC['So even the loudest'], end('So even the loudest'), .09)
W = json.loads((F / 'words.js').read_text().split('const WORDS=')[1].split(';const SEC')[0]); word = lambda w, s: next(q[1] for q in W if q[1] > s and q[0].startswith(w))
thunder(word('high', SC['Then came December'])); thunder(SC['came down on'], .6); thunder(word('three', SC['He calls it his']), .4)
hooves(sum(t[k]['frames'] for k in K[:3]) / 30, end('He calls it his')); hooves(SC['And this is number'], end('And this is number'), .15); hooves(SC['So even the loudest'], end('So even the loudest'), .15); hooves(SC['a finished building'], end('a finished building'), .15)
sf.write(F / 'audio/music.wav', np.clip(y, -1, 1), SR, subtype='PCM_16')
S = {'tick': ('tick', .10), 'thud': ('thud', .26), 'whoosh': ('whoosh', .13), 'big': ('pop', .20), 'paper': ('click', .22), 'riser': ('coins', .13), 'crack': ('thud', .34), 'card': ('impact', .30), 'stamp': ('thud+click', .5), 'click': ('click', .3), 'cut': ('whoosh', .11)}
out, last = [], {}
for at, k in json.load(open(F / 'hits.json')):
    if at - last.get(k, -9) < .16: continue
    last[k] = at; s, g = S[k]; out.append([(at - O) / P, k, s, {"gain": g}])
(F / 'sfxhits.js').write_text('window.HITS=' + json.dumps(out) + ';window.ready.then(()=>{window.filmReady=true});')
ins, fl = [], []
for i, k in enumerate(K):
    ins += ['-i', str(R / f'public/ep25/{k}.mp3')]; fl.append(f"[{i}:a]aresample=48000,apad,atrim=0:{t[k]['frames'] / 30:.4f},asetpts=N/SR/TB[a{i}]")
fl.append(''.join(f'[a{i}]' for i in range(len(K))) + f'concat=n={len(K)}:v=0:a=1,pan=stereo|c0=c0|c1=c0,apad[o]')
SK = sorted(glob.glob('/root/.claude/plugins/synced/*/*/skills/motion-reel'))[0]
Q = [subprocess.Popen(['ffmpeg', '-y', '-v', 'error', *ins, '-filter_complex', ';'.join(fl), '-map', '[o]', '-t', str(D), str(F / 'audio/vo.wav')]), subprocess.Popen(['node', SK + '/scripts/sfx.mjs', 'ep25-film'], cwd=R)]
assert not any(p.wait() for p in Q)
subprocess.run(['node', SK + '/scripts/mix.mjs', 'ep25-film', '--music-db', '-4', '--sfx-db', '-2', '--vo-db', '2', '--no-mux'], cwd=R, check=True)
