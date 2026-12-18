import os,sys,subprocess
from PIL import Image,ImageOps
Z=sys.argv[1]; R='/home/user/tradingview/podcast-video'
fs=os.listdir(Z)
def f(prefix):
    m=[x for x in fs if x.startswith(prefix)]
    assert len(m)==1,(prefix,m); return m[0]
S={'counting_chips':'Abacus','jury_vote':'Ballot_boxes','gold_ballroom':'Ballroom','export_wall':'Barrier_wall','eleven_day_door':'Calendar_swirling',
'sixty_strings':'Central_desk','h20_scrapped':'Chips_falling','closed_door':'Closed_wooden','smuggled_crates':'Computer_chips_spilling','empty_heir_chair':'Crown_on_CEO',
'clean_bill':'Doctor_clipboard','successor_spotlight':'Empty_CEO_chair','subpoena_envelope':'Envelope_flying','sealed_assurance':'Envelope_on_boardroom',
'dark_boardroom':'Envelope_on_dark','chairman_gavel':'Gavel_striking','nvidia_hq_night':'Glass_tech','american_stack_globe':'Globe_wrapped','supply_chain_leak':'Glowing_chips_leaking',
'indictment_files':'Legal_folders_stacked','bis_enforcement':'Magnifying_glass','megaspeed_billions':'Mountain_of_chip','front_page_stack':'Newspapers',
'compliance_room':'Office_interior','crisis_playbook':'Open_playbook','lawyer_wall':'Podium_surrounded','failing_grade':'Report_card_with','clearance_badge':'Scissors_cutting',
'same_chair_later':'Senate_hearing_room','witness_table':'Senate_witness_table','conflict_briefcase':'Stock_certificate','ringing_phone':'Telephone_ringing',
'two_phones':'Telephones_with','singapore_warehouse':'Warehouse_with','two_stories_clash':'Wooden_microphones','apology_podium':'Wooden_podium'}
T={'thumb_bg_hearing_red':'Senate_hearing_dais','thumb_bg_smuggled_chips':'Cracked_shipping','thumb_bg_split_clash':'Lightning_splitting'}
C={'jensen_huang/shocked':'Man_displaying_surprised','jensen_huang/explaining':'Man_explaining_with_open','jensen_huang/pushing_back':'Man_politely_disagreeing',
'jensen_huang/oath':'Man_raising_hand_oath','jensen_huang/sweating':'Man_showing_nervous','jensen_huang/sad':'Man_showing_remorseful',
'jensen_huang/thoughtful':'Man_touching_chin','jensen_huang/serious':'Modifying_paper',
'tim_scott/serious':'Man_changing_collage','tim_scott/neutral':'Man_collage_illustration','tim_scott/warning':'Man_raising_warning',
'mark_warner/curious':'Man_asking_pointed','mark_warner/skeptical':'Man_changing_facial','mark_warner/neutral':'Man_portrait_collage',
'bill_hagerty/neutral':'Man_wearing_glasses','bill_hagerty/serious':'Man_with_serious',
'howard_lutnick/smug':'Man_crossing_arms','howard_lutnick/neutral':'Man_depicted','howard_lutnick/explaining':'Man_explaining_forcefully','howard_lutnick/confident':'Man_smiling_with',
'scott_galloway/explaining':'Man_explaining_patiently','scott_galloway/laughing':'Man_laughing_out','scott_galloway/warning':'Man_raising_index',
'elizabeth_warren/neutral':'Paper_collage_illustration_of_woman','elizabeth_warren/skeptical':'Woman_adjusting_skeptical','elizabeth_warren/pushing_back':'Woman_asking_tough','elizabeth_warren/angry':'Woman_pointing',
'kara_swisher/skeptical':'Woman_adjusting_face','kara_swisher/laughing':'Woman_laughing','kara_swisher/angry':'Woman_showing_exasperated','kara_swisher/neutral':'Woman_wearing_sunglasses'}
P={'gavel':'Wooden_judge','vintage_phone':'Vintage_desk','chip_crate':'Wooden_crate','report_card_red':'School_report','id_badge':'Government_ID','scissors':'Open_scissors',
'subpoena_envelope':'Envelope_with_wax','legal_folder':'Legal_folder_with','crown':'Golden_crown','briefcase':'Black_leather','calendar_11':'Desk_calendar','radar_screen':'Radar_screen'}
used=set()
def src(p): s=f(p); used.add(s); return os.path.join(Z,s)
for k,v in S.items():
    ImageOps.fit(Image.open(src(v)).convert('RGB'),(1920,1072),Image.LANCZOS).save(f'{R}/assets/scenes/scene_{k}.jpg',quality=90)
for k,v in T.items():
    ImageOps.fit(Image.open(src(v)).convert('RGB'),(1920,1080),Image.LANCZOS).save(f'{R}/public/thumbs/{k}.jpg',quality=92)
jobs=[(src(v),f'{R}/assets/characters/{k}.png') for k,v in C.items()]+[(src(v),f'{R}/assets/props/{k}.png') for k,v in P.items()]
for s,d in jobs:
    os.makedirs(os.path.dirname(d),exist_ok=True)
    subprocess.run([sys.executable,f'{R}/scripts/cutout_character.py',s,d],check=True,capture_output=True)
print('used',len(used),'of',len(fs),'jobs',len(jobs)); print('unused',sorted(set(fs)-used))
