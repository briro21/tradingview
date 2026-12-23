"""Film copies of the Waxman and Lipschultz cutouts, with the white paper outline added where the Flow image lacks it."""
from pathlib import Path
from PIL import Image, ImageFilter
R = Path(__file__).resolve().parent.parent
for who in ('alan_waxman', 'marc_lipschultz'):
    for f in sorted((R / 'assets/characters' / who).glob('*.png')):
        im = Image.open(f).convert('RGBA'); im = im.crop(im.getchannel('A').point(lambda a: 255 * (a > 40)).getbbox())
        im = im.resize((round(im.width * 900 / im.height), 900), Image.LANCZOS)
        if f.stem in ('skeptical', 'confident'):
            p = Image.new('RGBA', (im.width + 28, 914)); p.paste(im, (14, 14)); a = p.getchannel('A')
            o = a.filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.GaussianBlur(2)).point(lambda v: min(255, max(0, (v - 90) * 4)))
            w = Image.new('RGBA', p.size, (247, 243, 234, 255)); w.putalpha(o); im = Image.alpha_composite(w, p)
        im.save(R / f'ep24-film/img/{who}_{f.stem}.webp', quality=92, method=4); print(who, f.stem, im.size)
