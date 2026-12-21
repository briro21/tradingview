import os,sys,subprocess,shutil
from PIL import Image,ImageOps
Z=sys.argv[1]; R='/home/user/tradingview/podcast-video'
fs=os.listdir(Z)
def f(prefix):
    m=[x for x in fs if x.startswith(prefix)]
    assert len(m)==1,(prefix,m); return m[0]
S={'missed_target':'Archery_target','scissors_prices':'Arrows_crossing','break_even_scale':'Balance_scale','cloud_basket':'Basket_holding',
'highways_1950s':'Building_highway','capex_pour':'Bulldozers','debt_clock':'Clock_atop','chips_waiting_power':'Crates_of_chips',
'overbuilt_rows':'Data_center_buildings','dotcom_mirror':'Data_center_reflects','payment_far_away':'Delivery_boxes_on_dock','channel_stuffing':'Funnel_stuffing',
'token_deflation':'Glowing_tokens','lend_to_buy':'Hand_exchanging','storm_over_fab':'Lightning_striking','many_towers_cloud':'Office_towers',
'order_pile':'Order_counter','unpaid_bill':'Paper_invoice_pinned','cache_shelf':'Robot_arm','diverse_backlog':'Rolled_contract',
'fiscal_rush':'Stamp_stamping','build_ahead':'Stepping_stones','scarcity_waves':'Surfer_silhouette','two_towers_power':'Towers_powering',
'railroad_lines':'Train_on_railroad','paperwork_dock':'Truck_waiting','two_clocks':'Two_clocks','growth_rockets':'Two_rockets',
'gpu_warehouse_waiting':'Warehouse_filled','custom_chip_bench':'Workbench_with'}
T={'thumb_bg_dotcom_pop':'Pin_popping','thumb_bg_split_bull_bear':'Split_background','thumb_bg_iou_warehouse':'GPU_server_crates'}
C={'paul_kedrosky/neutral':'Man_portrayed_in_paper','paul_kedrosky/warning':'Collage_man_warning','paul_kedrosky/explaining':'Man_explaining_with_hands',
'paul_kedrosky/laughing':'Man_laughing','paul_kedrosky/skeptical':'Man_with_skeptical',
'andy_jassy/neutral':'Man_portrait_paper_collage','andy_jassy/confident':'Man_smiling','andy_jassy/serious':'Man_with_serious','andy_jassy/visionary':'Man_describing',
'andy_jassy/explaining':'Man_explaining_with_open','andy_jassy/warning':'Man_giving_warning','andy_jassy/thoughtful':'Man_modifying',
'ed_zitron_v2/pointing':'Man_pointing_at_viewer','ed_zitron_v2/shocked':'Man_expressing_surprise'}
P={'delivery_truck':'Delivery_truck','invoice_unpaid':'Paper_invoice_bill','order_slips':'Pile_of_paper','rail_section':'Railroad_track',
'forms_stack':'Stack_of_paper','surfboard':'Surfboard'}
F={'T1_dotcom_moment':'Man_pointing_at_soap','T2_versus':'Create_YouTube','T3_unpaid_bill':'YouTube_thumbnail_with','T4_jassy_trillion':'Man_gesturing'}
used=set()
def src(p): s=f(p); used.add(s); return os.path.join(Z,s)
for k,v in S.items():
    ImageOps.fit(Image.open(src(v)).convert('RGB'),(1920,1072),Image.LANCZOS).save(f'{R}/assets/scenes/scene_{k}.jpg',quality=90)
for k,v in T.items():
    ImageOps.fit(Image.open(src(v)).convert('RGB'),(1920,1080),Image.LANCZOS).save(f'{R}/public/thumbs/{k}.jpg',quality=92)
os.makedirs(f'{R}/thumbnails/ep23/flow_concepts',exist_ok=True)
for k,v in F.items():
    ImageOps.fit(Image.open(src(v)).convert('RGB'),(1280,720),Image.LANCZOS).save(f'{R}/thumbnails/ep23/flow_concepts/{k}.jpg',quality=90)
jobs=[(src(v),f'{R}/assets/characters/{k}.png') for k,v in C.items()]+[(src(v),f'{R}/assets/props/{k}.png') for k,v in P.items()]
for s,d in jobs:
    os.makedirs(os.path.dirname(d),exist_ok=True)
    subprocess.run([sys.executable,f'{R}/scripts/cutout_character.py',s,d],check=True,capture_output=True)
print('used',len(used),'of',len(fs),'jobs',len(jobs)); print('unused',sorted(set(fs)-used))
