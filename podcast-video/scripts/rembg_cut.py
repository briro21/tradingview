import sys
from rembg import remove, new_session
from PIL import Image
sess=new_session(sys.argv[1])
for a in sys.argv[2:]:
    s,d=a.split('=')
    out=remove(Image.open(s).convert('RGB'),session=sess,alpha_matting=True,alpha_matting_foreground_threshold=240,alpha_matting_background_threshold=20,alpha_matting_erode_size=8)
    out=out.crop(out.getbbox())
    out=out.resize((round(out.width*1200/out.height),1200),Image.LANCZOS); out.save(d)
