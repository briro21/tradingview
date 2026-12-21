import sys; sys.path.insert(0, "scripts")
from PIL import ImageDraw
exec(open("scripts/thumb22.py").read().split("# A:")[0])
# A: the bubble about to pop, Zitron pointing at the viewer
im=bg("thumb_bg_dotcom_pop",0.9)
paste(im,char("ed_zitron_v2/pointing.png",680),-60,60,glow=YEL)
d=ImageDraw.Draw(im)
text(d,"DOT-COM",140,900,40,WHITE); text(d,"MOMENT?",150,900,190,YEL,sw=12)
im.convert('RGB').save("thumbnails/ep23/A.png")
# B: split bear vs bull, Zitron vs Jassy
im=bg("thumb_bg_split_bull_bear",0.9)
paste(im,char("ed_zitron/furious.png",560),-40,170,glow=RED)
c=char("andy_jassy/confident.png",560); paste(im,c,1280-c.width+40,170,glow=YEL)
d=ImageDraw.Draw(im)
text(d,"ZITRON",120,330,24,WHITE,sw=10); text(d,"JASSY",120,960,24,WHITE,sw=10)
text(d,"VS",110,640,30,YEL,sw=10)
im.convert('RGB').save("thumbnails/ep23/B.png")
