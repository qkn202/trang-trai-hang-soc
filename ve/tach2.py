# Hình đợt 2: tách nền người giữ trò (n-), thần lùn (t-), cây (y-); thu nhỏ nền trò (b-). Chạy lại được, bỏ qua hình chưa vẽ.
import os
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
from tach import matte, box, S, G
TRO={'arthur':'go-an','ginny':'kham-ngoc','ron':'chiem-thanh','charlie':'sinh-vat','percy':'so-hoc','george':'soi-tranh','bill':'kinh-mau','fred':'vuon-thu'}; CAO={'n':560,'t':300,'y':260}
MAT={'fred':None}  # mặt: tự tìm từ đỉnh đầu, xem lại bằng mắt
def one(n):
    p=S+f'out/{n}/generated.png'
    if not os.path.exists(p): return
    im=Image.open(p); k=n[0]
    if k=='b':
        im=im.convert('RGB'); d=TRO[n[2:]]; a=im.resize((720,round(720*im.height/im.width)),Image.LANCZOS)
        for q in (82,74,66,58):
            a.save(G+f'tro/hinh/{d}-nen.webp',quality=q,method=6)
            if os.path.getsize(G+f'tro/hinh/{d}-nen.webp')<150*1024: break
        w=im.width; im.crop((0,0,w,round(w*.56))).resize((640,358),Image.LANCZOS).save(G+f'assets/{d}.webp',quality=78,method=6); return n,a.size,os.path.getsize(G+f'tro/hinh/{d}-nen.webp')//1024
    im=matte(im,'b'); x0,y0,x1,y1=box(im); im=im.crop((x0,y0,x1,y1)); H=CAO[k]; im.resize((round(im.width*H/im.height),H),Image.LANCZOS).save(G+f'assets/{n}.webp',quality=86,method=6,alpha_quality=90)
    if k=='n':
        import numpy as np
        a=np.asarray(im.getchannel('A')); c=round(im.height*.3); xs=np.where(a[:round(im.height*.12)].max(0)>120)[0]; cx=(xs.min()+xs.max())//2; m=Image.new('RGBA',(c,c)); m.paste(im,(-(cx-c//2),round(c*.04))); m.resize((160,160),Image.LANCZOS).save(G+f'assets/mat-{n[2:]}.webp',quality=86)
    return n,im.size,os.path.getsize(G+f'assets/{n}.webp')//1024
if __name__=='__main__':
    ds=sorted(d for d in os.listdir(S+'out') if d[:2] in ('n-','t-','y-','b-'))
    with ThreadPoolExecutor(4) as e: print(*[r for r in e.map(one,ds) if r],sep='\n')
    os.system(f'python3 {S}bo-sinhvat.py')
