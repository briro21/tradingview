"""Cut hand/paper props from a light grey Flow background by colour and redraw a clean white outline (Ep24). Usage: <dir that holds flow24b/>"""
import sys,glob
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as N
S=sys.argv[1]; Z=S+'/flow24b/'
g=Image.new('RGB',(2000,420),(150,40,60)); x=0
for pat,name in (('Hand_holding_fountain','hand_pen'),('Hand_holding_rubber','hand_stamp'),('Hands_opening','hands_folder'),('Two_hands_shaking','handshake')):
    im=Image.open(glob.glob(Z+pat+'*')[0]).convert('RGB'); im.thumbnail((1500,1500)); a=np.asarray(im).astype(int)
    # coloured or dark = object (grey paper, white outline and grey shadow are all neutral and light)
    sat=a.max(2)-a.min(2); solid=(sat>26)|(a.sum(2)/3<120)
    solid=N.binary_opening(solid,iterations=1); lab,n=N.label(solid); sz=N.sum(solid,lab,range(1,n+1)); solid=np.isin(lab,[i+1 for i,s in enumerate(sz) if s>4000])
    solid=N.binary_closing(np.pad(solid,40),iterations=14)[40:-40,40:-40]|solid
    H,Wd=solid.shape
    for x0,x1,y0,y1 in {'hand_pen':[(.68,.90,.52,.92)],'hand_stamp':[(.60,.90,.10,.42)],'handshake':[(.22,.40,.34,.66),(.62,.80,.34,.66)]}.get(name,[]):
        q=np.zeros_like(solid); q[int(y0*H):int(y1*H),int(x0*Wd):int(x1*Wd)]=1
        P=80; dd=N.distance_transform_edt(~np.pad(solid,P)); big=dd<48; cl=N.distance_transform_edt(big)>48; solid=solid|(cl[P:-P,P:-P]&q)
    if name=='hands_folder':   # pages are white: fill inside the folder only
        solid=N.binary_fill_holes(solid)
    else: solid=N.binary_fill_holes(solid)
    pad=20; h,w=solid.shape; m=np.pad(solid,pad); rgb=np.pad(a,((pad,pad),(pad,pad),(0,0)),mode='edge').astype(np.uint8)
    d=N.distance_transform_edt(~m); inner=np.clip(1.5-d,0,1); outer=np.clip(9.5-d,0,1)
    col=rgb*inner[...,None]+np.array([247,243,234])*(1-inner[...,None])
    o=Image.fromarray(np.dstack([col.astype(np.uint8),(outer*255).astype(np.uint8)]),'RGBA')
    bb=list(o.getbbox());  # keep sleeves flush with the frame edges they leave through
    if solid[:, -3:].any(): bb[2]=w+pad
    if solid[-3:].any(): bb[3]=h+pad
    if solid[:3].any(): bb[1]=pad
    o=o.crop(bb); o.save(f'assets/props/{name}.png'); print(name,o.size)
    o.thumbnail((490,410)); g.paste(o,(x,0),o); x+=o.width+8
g.save(S+'/pr.jpg')
