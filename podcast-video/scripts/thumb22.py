from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
S="/tmp/claude-0/-home-user-tradingview/77e14c4b-c788-5e64-a490-8ad7997e46d3/scratchpad/"
C="assets/characters/"
YEL,RED,WHITE=(255,200,61),(229,72,77),(255,255,255)
def char(n,h):
    c=Image.open(C+n).convert('RGBA'); return c.resize((round(c.width*h/c.height),h),Image.LANCZOS)
def paste(im,c,x,y,glow=None):
    a=c.getchannel('A')
    if glow:
        g=Image.new('RGBA',c.size,glow+(0,));g.putalpha(a.point(lambda v:v*0.9));g=g.filter(ImageFilter.GaussianBlur(28))
        for _ in range(2): im.alpha_composite(g,(x,y))
    sh=Image.new('RGBA',c.size,(0,0,0,0));sh.putalpha(a.point(lambda v:v*0.6));sh=sh.filter(ImageFilter.GaussianBlur(14))
    im.alpha_composite(sh,(x+12,y+14));im.alpha_composite(c,(x,y))
def text(d,t,size,x,y,fill,anchor='mt',sw=None):
    f=ImageFont.truetype(S+"display.ttf",size)
    d.text((x,y),t,font=f,fill=fill,stroke_width=sw or max(6,int(size*.07)),stroke_fill="#05070D",anchor=anchor)
def bg(name,dark=0.85):
    im=Image.open(f"public/thumbs/{name}.jpg").convert('RGB').resize((1280,720),Image.LANCZOS)
    return ImageEnhance.Brightness(im).enhance(dark).convert('RGBA')

# A: Senate dais, red light, Jensen raising his hand for the oath
im=bg("thumb_bg_hearing_red",0.9)
paste(im,char("jensen_huang/oath.png",700),-60,40,glow=YEL)
d=ImageDraw.Draw(im)
text(d,"UNDER",150,960,60,WHITE); text(d,"OATH",190,960,220,YEL,sw=12)
im.convert('RGB').save("thumbnails/ep22/A.png")
# B: split clash, Jensen vs Lutnick
im=bg("thumb_bg_split_clash",0.9)
paste(im,char("jensen_huang/pushing_back.png",560),-40,170,glow=YEL)
c=char("howard_lutnick/explaining.png",560); paste(im,c,1280-c.width+40,170,glow=WHITE)
d=ImageDraw.Draw(im)
text(d,"TWO STORIES",128,640,22,WHITE,sw=10)
im.convert('RGB').save("thumbnails/ep22/B.png")
# C: smuggled chips crate, sweating Jensen, his own words
im=bg("thumb_bg_smuggled_chips",0.9)
paste(im,char("jensen_huang/sweating.png",680),-70,60,glow=RED)
d=ImageDraw.Draw(im)
text(d,"\"OUR CHIPS\"",110,930,70,WHITE); text(d,"SMUGGLED",128,930,200,RED,sw=10)
im.convert('RGB').save("thumbnails/ep22/C.png")
