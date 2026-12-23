"""Flow prompts for the two Ep24 characters, as a text file and a copy page (same shell as upload_page.html)."""
import json
from pathlib import Path
H = Path(__file__).resolve().parent
def neutral(f, who, bg): return f"""Save the generated image with the exact file name: {f}.png
Flat cut-paper collage illustration of the man in the reference image ({who}), keeping his face, hairstyle, glasses if any, and usual style of clothing from the reference. Made of shapes cut from coloured paper, a thin clean white outline around the whole figure, a soft drop shadow, subtle paper grain texture. Friendly and respectful, a likeness but not a caricature, no exaggerated features. Upper body only, from the top of the head to mid-chest, facing the viewer straight on, centred, both shoulders fully inside the frame with empty space on the left and right, head filling the upper half of the frame. Plain flat {bg} background, completely empty: no text, no logo, no props, no microphone, no other people. Square image, high resolution, crisp edges. Expression: calm and attentive, mouth closed."""
def mood(f, e, bg): return f"""Save the generated image with the exact file name: {f}.png
The same cut-paper collage character as the reference image: same man, same clothes, same hair, same paper style with thin white outline, soft drop shadow and paper grain. Exactly the same framing, size and position, both shoulders fully inside the frame. Change only the face, hands and shoulders. Expression: {e}. Respectful, not a caricature. Plain flat {bg} background, completely empty: no text, no logo, no props. Square image, high resolution, crisp edges."""
T, O = 'pale teal (#CFE8E4)', 'pale olive (#E3E6CF)'
W, L = 'alan_waxman', 'marc_lipschultz'
D = [(W + '_neutral', 'Ingredient: foto publik Alan Waxman (CEO Sixth Street)', neutral(W + '_neutral', 'Alan Waxman, CEO of the investment firm Sixth Street', T)),
     (W + '_skeptical', 'Ingredient: hasil alan_waxman_neutral.png', mood(W + '_skeptical', 'politely unconvinced, one eyebrow slightly raised, lips pressed, one open palm turned up at chest height', T)),
     (L + '_neutral', 'Ingredient: foto publik Marc Lipschultz (co-CEO Blue Owl)', neutral(L + '_neutral', 'Marc Lipschultz, co-CEO of the investment firm Blue Owl', O)),
     (L + '_confident', 'Ingredient: hasil marc_lipschultz_neutral.png', mood(L + '_confident', 'confident and reassuring, a calm slight smile, chin slightly up, one open hand held forward at chest height', O))]
(H.parents[1] / 'assets/characters/FLOW_PROMPTS_EP24_ALL.txt').write_text('\n\n'.join(f'===== {i}. {f}.png | 1:1 | {n} =====\n{p}' for i, (f, n, p) in enumerate(D, 1)) + '\n')
s = (H / 'upload_page.html').read_text()
a = s.index('const D='); b = s.index(';const L=')
s = s[:a] + 'const D=' + json.dumps([{'k': f'{i}. {f}.png', 'n': n, 'v': p} for i, (f, n, p) in enumerate(D, 1)], ensure_ascii=False) + s[b:]
for x, y in [('<title>Upload copy Ep24', '<title>Flow prompts Ep24'), ('<h1>Upload copy Ep24', '<h1>Flow prompts Ep24'), ("'ep24'", "'ep24flow'"),
             ('Tekan Copy, lalu tempel ke YouTube Studio. Centang yang sudah selesai.', 'Dua karakter, empat gambar, semuanya 1:1. Buat _neutral dulu, lalu pakai hasilnya sebagai ingredient untuk ekspresi kedua.'),
             ("${d.v.length}${d.m?' / '+d.m:''} karakter", '${esc(d.n)}'), ('.h{display:flex;', 'h2{flex-basis:100%;overflow-wrap:anywhere}small{flex:1 1 220px}.h{display:flex;'),
             ('A copy sheet for one YouTube upload: title, backup titles, description, tags and pinned comment, each in a box with a copy button, a character count and a done tick. Like a clipboard checklist for publishing a video.', 'A copy sheet of four image prompts for two illustrated characters. Each box shows a file name, the reference image to attach, a copy button and a done tick, plus one button to copy all. Like a clipboard checklist.')]:
    assert x in s, x; s = s.replace(x, y)
(H / 'flow_page.html').write_text(s)
