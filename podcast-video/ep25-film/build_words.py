"""Word times for the captions and the scene cues, from the voice-over timing."""
import json
from pathlib import Path
R = Path(__file__).resolve().parent.parent; t = json.load(open(R / 'src/episodes/ep25/timing.json')); W, S, o = [], {}, 0
for k in sorted(t):
    S[k] = round(o, 3); W += [[w, round(o + a, 3), round(o + b, 3), k] for w, a, b in t[k]['words']]; o += t[k]['frames'] / 30
(R / 'ep25-film/words.js').write_text('const WORDS=' + json.dumps(W, ensure_ascii=False) + ';const SEC=' + json.dumps(S) + f';const NARR={round(o, 3)};')
print(len(W), 'words', S, o, [w for w in W if 'scale' in w[0]][:3])
