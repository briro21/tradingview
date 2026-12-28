"""Flow images -> repo art, plus the webp copies the film loads.   python3 ep26-film/prep_images.py [folder with the Flow files]"""
import json, sys, glob
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parent.parent; O = R / 'ep26-film/img'; O.mkdir(exist_ok=True)
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else None
CITY = ['city_breaks', 'city_booms', 'city_bends']; NEW = {'ives': 'dan_ives', 'cem': 'michael_cembalest'}
def key(f):
    """magenta screen -> alpha, with the magenta mixed into the edge pixels taken out again"""
    c = np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]; a = 1 - np.clip((m - 20) / 200, 0, 1)
    L, n = nd.label(a > .5); s = nd.sum(a > .5, L, range(1, n + 1)); a = np.where((L == 1 + int(np.argmax(s))) | (nd.binary_dilation(L == 1 + int(np.argmax(s)), iterations=3)), a, 0)
    k = a[..., None]; rgb = np.clip((c - (1 - k) * np.array([255, 0, 255])) / np.maximum(k, .08), 0, 255)
    im = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), 'RGBA'); return im.crop(im.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox())
names = []
def put(im, n, h):
    im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS) if im.height > h else im; im.save(O / f'{n}.webp', quality=90, method=4); names.append(n)
if SRC: raise SystemExit('map the Flow files first: see README lines above')
for k in CITY:
    f = R / f'assets/scenes/ep26/{k}.jpg'
    if f.exists(): put(Image.open(f).convert('RGB'), k, 1300)
    else:  # stand-in until the Flow picture arrives
        put(Image.blend(Image.open(R / 'assets/scenes/scene_compute_city.jpg').convert('RGB'), Image.new('RGB', Image.open(R / 'assets/scenes/scene_compute_city.jpg').size, {'city_breaks': '#5A2A3A', 'city_booms': '#D79A35', 'city_bends': '#7F93A8'}[k]), .45), k, 1300)
put(Image.open(R / 'assets/scenes/ep25/site_winter.jpg').convert('RGB'), 'site_winter', 1300)
for n in 'bg_podcast_studio bg_trading_wall bg_market_dawn scene_midterm_ballot scene_nvidia_hq_night scene_compute_city scene_ipo_bell scene_nervous_floor scene_dark_boardroom scene_overbuilt_rows scene_road_dawn scene_three_roads scene_mind_bubble scene_lender_window bg_night_office'.split(): put(Image.open(R / f'assets/scenes/{n}.jpg').convert('RGB'), n, 1200)
for n in 'trophy receipt money_bag money_bag_empty soap_bubble gpu_box gpu_card ai_chip hourglass calendar house_of_cards newspaper crown office_chair_empty bridge_blueprint crane ballot_box credit_card cheque padlock_closed coin_stack server_rack'.split(): put(Image.open(R / f'assets/props/{n}.png').convert('RGBA'), n, 900)
for n, (p, l) in {'ed_zitron': ('zitron', 'explaining furious laughing neutral skeptical smug warning'), 'ed_zitron_v2': ('zitron', 'pointing shocked'), 'jensen_huang': ('jensen', 'serious pushing_back sad worried thoughtful'), 'steve_eisman': ('eisman', 'explaining worried warning serious'), 'steven_bartlett': ('bart', 'curious surprised skeptical'), 'dario_amodei': ('dario', 'neutral confident worried'), 'dan_ives': ('ives', 'neutral excited'), 'michael_cembalest': ('cem', 'neutral careful')}.items():
    for e in l.split():
        f = R / f'assets/characters/{n}/{e}.png'
        if f.exists(): put(Image.open(f).convert('RGBA'), p + '_' + e, 900)
        else: print('missing', f.name, n)
for n in ('hand_stamp',):
    (O / f'{n}.webp').write_bytes((R / f'ep24-film/img/{n}.webp').read_bytes()); names.append(n)
(O / 'list.js').write_text('const IMGS=' + json.dumps(names) + ';'); print(len(names), 'images')
