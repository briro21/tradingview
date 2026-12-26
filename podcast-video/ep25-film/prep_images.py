"""Flow images -> repo art, plus the webp copies the film loads.   python3 ep25-film/prep_images.py [folder with the Flow files]"""
import json, sys, glob
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parent.parent; O = R / 'ep25-film/img'; O.mkdir(exist_ok=True)
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else None
BGS = {'site_winter': 'Data_center_construction_site_97*', 'site_spring': 'Crane_lifting*', 'site_storm': '*site_storm*', 'apartment': 'Apartment*', 'empty_hall': 'Empty_server*', 'site_gate': 'Snow_falling*'}
OBJ = {'hand_cash': 'Hand_holding_money*', 'hand_up': 'Hand_holding_up*', 'pale_horse': 'Paper_horse*', 'steel_frame': 'Steel_building*'}
def key(f):
    """magenta screen -> alpha, with the magenta mixed into the edge pixels taken out again"""
    c = np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]; a = 1 - np.clip((m - 20) / 200, 0, 1)
    L, n = nd.label(a > .5); s = nd.sum(a > .5, L, range(1, n + 1)); a = np.where((L == 1 + int(np.argmax(s))) | (nd.binary_dilation(L == 1 + int(np.argmax(s)), iterations=3)), a, 0)
    k = a[..., None]; rgb = np.clip((c - (1 - k) * np.array([255, 0, 255])) / np.maximum(k, .08), 0, 255)
    im = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), 'RGBA'); return im.crop(im.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox())
if SRC:
    for k, p in BGS.items():
        im = Image.open(glob.glob(str(SRC / p))[0]).convert('RGB'); im.resize((2720, 1530)).save(R / f'assets/scenes/ep25/{k}.jpg', quality=90)
    for k, p in OBJ.items(): key(glob.glob(str(SRC / p))[0]).save(R / f'assets/props/{k}.png')
names = []
def put(im, n, h):
    im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS) if im.height > h else im; im.save(O / f'{n}.webp', quality=90, method=4); names.append(n)
for k in BGS: put(Image.open(R / f'assets/scenes/ep25/{k}.jpg').convert('RGB'), k, 1300)
for n in 'scene_datacenter_empty_lot scene_nvidia_hq_night scene_pitch_empty_chairs scene_herd_running scene_overbuilt_rows scene_road_dawn scene_desert_campus scene_backlog_mountain scene_neocloud_dominos scene_compute_city bg_podcast_studio bg_newsroom bg_night_office bg_canyon_gap bg_server_hall bg_trading_wall scene_final_fork'.split(): put(Image.open(R / f'assets/scenes/{n}.jpg').convert('RGB'), n, 1200)
for n in 'hand_cash hand_up pale_horse steel_frame gpu_box gpu_card ai_chip contract_scroll calendar magnifying_glass newspaper money_bag money_bag_empty coin_stack coin_small coin_jar padlock_closed traffic_cone house_of_cards hourglass server_rack microphone crane forklift umbrella hand_pen office_chair_empty delivery_truck snail megaphone pin'.split(): put(Image.open(R / f'assets/props/{n}.png').convert('RGBA'), n, 1000)
for n, l in {'ed_zitron': 'explaining furious laughing neutral skeptical smug warning', 'ed_zitron_v2': 'pointing shocked', 'jensen_huang': 'serious pushing_back sad worried thoughtful'}.items():
    for e in l.split(): put(Image.open(R / f'assets/characters/{n}/{e}.png').convert('RGBA'), ('zitron_' if 'zitron' in n else 'jensen_') + e, 900)
for n in ('bg_bank', 'desk_wood', 'hand_stamp', 'hands_folder'):
    (O / f'{n}.webp').write_bytes((R / f'ep24-film/img/{n}.webp').read_bytes()); names.append(n)
(O / 'list.js').write_text('const IMGS=' + json.dumps(names) + ';'); print(len(names), 'images')
