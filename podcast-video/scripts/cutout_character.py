"""Cut a sticker-style character (white outline on a flat light-grey background) to a transparent PNG.

    python3 scripts/cutout_character.py <in.jpg> assets/characters/<slug>/<mood>.png

Background = light neutral grey (incl. the soft drop shadow) connected to the image corners; the white
outline (brighter than the background) and everything inside it are kept. Output is cropped and
scaled to 1200 px tall.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage


def cut(src, dst):
    im = np.asarray(Image.open(src).convert("RGB")).astype(int)
    # top corners only: a bust often fills the bottom corners with the jacket
    corner = np.median(np.concatenate([im[:20, :20].reshape(-1, 3), im[:20, -20:].reshape(-1, 3)]), 0)
    # background = the corner colour (grey or a pale tint) and its drop shadow: same hue, at most ~45
    # levels darker; the white outline is brighter than the background, so it is kept
    lum, blum = im.sum(2) / 3, corner.sum() / 3
    scale = np.clip(lum / max(blum, 1), 0.0, 2.0)[..., None]
    hue_dist = np.abs(im - corner[None, None, :] * scale).max(2)
    bgish = (hue_dist < 14) & (lum > blum - 45) & (lum < blum + 9)
    lab, _ = ndimage.label(bgish)
    h, w = bgish.shape
    ids = {lab[0, 0], lab[0, w - 1], lab[h - 1, 0], lab[h - 1, w - 1]} - {0}
    bg = np.isin(lab, list(ids))
    fig = ndimage.binary_fill_holes(~bg)
    fig = ndimage.binary_opening(fig, iterations=2)
    alpha = Image.fromarray((fig * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0))
    out = Image.fromarray(np.dstack([im.astype(np.uint8), np.asarray(alpha)]), "RGBA")
    out = out.crop(out.getbbox())
    if out.height != 1200:
        out = out.resize((round(out.width * 1200 / out.height), 1200), Image.LANCZOS)
    out.save(dst)
    return fig.mean()


if __name__ == "__main__":
    print(f"{sys.argv[2]}: figure {cut(sys.argv[1], sys.argv[2]):.0%} of the frame")
