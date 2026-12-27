# Tách nền xanh dương (mây: xanh lá), khử ám màu ở mép, cắt gọn, xuất WebP và bảng cỡ hình cho game (src/hinh.js).
import os, sys, json, re, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageFilter
S=os.path.dirname(os.path.abspath(__file__))+'/'; G=os.path.dirname(os.path.abspath(__file__))+'/../'
# tên trong game: (bản vẽ, cao ảnh, cao trong cảnh của bản gốc, bản gốc để so tỉ lệ)
J={'molly-chao':('m1-chao',620,2.2,None),'molly-nau':('m2-nau',560,2.2,'m1-chao'),'molly-dua':('m3-dua',620,2.2,'m1-chao'),'molly-mung':('m4-mung',560,2.2,'m1-chao'),'molly-lo':('m5-lo',560,2.2,'m1-chao'),'molly-om':('m6-om',560,2.2,'m1-chao'),
 'ron-dung':('r1-dung',560,1.98,None),'ron-vali':('r2-vali',600,1.98,'r1-dung'),'ron-b1':('r3-buoc1',500,1.98,'r1-dung'),'ron-b2':('r4-buoc2',500,1.98,'r1-dung'),'ron-chay':('r5-chay',520,1.98,'r1-dung'),'ron-an':('r6-an',560,1.98,'r1-dung'),
 'arthur-dung':('a1-dung',560,2.3,None),'arthur-mung':('a2-mung',620,2.3,'a1-dung'),'lun-chay':('l1-chay',300,1.12,None),'lun-nem':('l2-nem',300,1.12,'l1-chay'),'cu-dau':('c1-dau',260,.84,None),'cu-bay':('c2-bay',340,.84,'c1-dau'),'ga-dung':('g1-dung',260,.92,None),'may':('p1-may',420,1.6,None)}
def matte(im, k):
    a=np.asarray(im.convert('RGB')).astype(float); h,w,_=a.shape; key=np.median(np.concatenate([a[:6].reshape(-1,3),a[:,:6].reshape(-1,3),a[:,-6:].reshape(-1,3)]),0)
    f=(lambda x:x[...,2]-np.maximum(x[...,0],x[...,1])) if k=='b' else (lambda x:x[...,1]-np.maximum(x[...,0],x[...,2]))
    K=f(key[None,None])[0,0]; s=np.clip(f(a)/K,0,1); al=1-np.clip((s-.1)/.72,0,1); al=np.clip((al-.22)/.7,0,1)
    c=np.where(al[...,None]>.02,(a-(1-al[...,None])*key)/np.maximum(al[...,None],.02),a); c=np.clip(c,0,255); ch=2 if k=='b' else 1
    c[...,ch]-=np.clip(f(c),0,None)*(al<.995); rgb=np.clip(c,0,255).astype('uint8'); A=(al*255).astype('uint8')
    solid=Image.fromarray(np.where(A[...,None]>215,rgb,0).astype('uint8')); m=Image.fromarray(np.where(A>215,255,0).astype('uint8')); bl=np.zeros_like(a); ww=np.zeros((h,w))
    for r in (2,6,18,48):
        q=np.asarray(solid.filter(ImageFilter.GaussianBlur(r))).astype(float); z=np.asarray(m.filter(ImageFilter.GaussianBlur(r))).astype(float)/255; t=(ww==0)&(z>.02); bl[t]=(q/np.maximum(z,.02)[...,None])[t]; ww[t]=1
    t=np.clip((A.astype(float)-60)/170,0,1)[...,None]; out=np.clip(bl,0,255)*(1-t)+rgb*t   # mép lấy màu loang từ trong hình ra, không còn viền xanh
    return Image.fromarray(np.dstack([out.astype('uint8'),A]),'RGBA')
def box(im): return im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
def one(n):
    src,H,wh,ref=J[n]; p=S+f'out/{src}/generated.png'
    if not os.path.exists(p): return None
    im=matte(Image.open(p),'g' if n=='may' else 'b'); x0,y0,x1,y1=box(im); hp=y1-y0
    if ref: rb=box(matte(Image.open(S+f'out/{ref}/generated.png'),'b')); base=rb[3]-rb[1]
    else: base=hp
    k=TILE.get(n,1); q=int(hp*.03); im=im.crop((x0-q,y0-q,x1+q,y1+q)) if min(x0,y0)>=q else im.crop((max(0,x0-q),max(0,y0-q),min(im.width,x1+q),min(im.height,y1+q)))
    A=np.asarray(im.getchannel('A')).astype(float); hh=A.shape[0]; bt=np.where(A.max(1)>60)[0].max(); band=A[int(bt-hp*.07):bt+1].sum(0); xs=np.where(band>band.max()*.12)[0]; fx=(xs.min()+xs.max())/2/A.shape[1]; fy=1-(bt+1)/hh
    im.resize((round(im.width*H/im.height),H),Image.LANCZOS).save(G+f'assets/{n}.webp',quality=86,method=6,alpha_quality=90,exact=True); return n,[round(float(v),3) for v in (wh*hp/base*k*hh/hp,FOOT.get(n,fx),.5 if n=='may' else fy+.004)],os.path.getsize(G+f'assets/{n}.webp')//1024
TILE={}; FOOT={'may':.5}
MAT={'mat-molly':('m1-chao',(.29,.05,.36)),'mat-ron':('r1-dung',(.37,.05,.3)),'mat-arthur':('a1-dung',(.29,.05,.33))}
def main():
    with ThreadPoolExecutor(4) as e: R=[r for r in e.map(one,[n for n in J]) if r]
    for n,(src,(x,y,s)) in MAT.items():
        p=S+f'out/{src}/generated.png'
        if os.path.exists(p): im=matte(Image.open(p),'b'); w=im.width; im.crop([int(v*w) for v in (x,y,x+s,y+s)]).resize((160,160),Image.LANCZOS).save(G+f'assets/{n}.webp',quality=86)
    g=Image.open(G+'assets/ginny.webp').convert('RGBA'); w=g.width; g.crop([int(v*w) for v in (.14,.02,.86,.74)]).resize((160,160),Image.LANCZOS).save(G+'assets/mat-ginny.webp',quality=86)
    d=S+'out/d1-dongho/generated.png'; im=matte(Image.open(d),'b'); x0,y0,x1,y1=box(im); w,h=x1-x0,y1-y0; a=np.asarray(im.convert('RGB')).astype(int); cy,cx=np.mgrid[0:im.height,0:im.width]
    kem=(a.min(2)>190)&(a[...,0]-a[...,2]<70); ys,xs=np.where(kem); X0,X1,Y0,Y1=np.percentile(xs,.2),np.percentile(xs,99.8),np.percentile(ys,.2),np.percentile(ys,99.8); r=((X1-X0)+(Y1-Y0))/4
    # mặt men phẳng: bỏ các vạch đồng để chữ của game đặt lên cho rõ
    CX,CY=(X0+X1)/2,(Y0+Y1)/2; dd=np.hypot(cx-CX,cy-CY); trong=dd<r*.985; men=kem&trong; f=np.asarray(im.convert('RGB')).astype(float); fill=np.zeros_like(f); co=np.zeros(men.shape)
    for q in (3,8,20,44):
        w8=np.asarray(Image.fromarray((men*255).astype('uint8')).filter(ImageFilter.GaussianBlur(q))).astype(float)/255; c8=np.asarray(Image.fromarray((f*men[...,None]).astype('uint8')).filter(ImageFilter.GaussianBlur(q))).astype(float); t8=(co==0)&(w8>.12); fill[t8]=(c8/np.maximum(w8,.02)[...,None])[t8]; co[t8]=1
    va=Image.fromarray(((~men)&trong).astype('uint8')*255).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1.6)); k8=(np.asarray(va).astype(float)/255*(dd<r*.965))[...,None]*(co>0)[...,None]; im=Image.merge('RGBA',(*Image.fromarray(np.clip(f*(1-k8)+fill*k8,0,255).astype('uint8')).split(),im.getchannel('A')))
    im.crop((x0,y0,x1,y1)).resize((760,round(760*h/w)),Image.LANCZOS).save(G+'assets/dongho.webp',quality=88,method=6); dh={k:round(float(v),4) for k,v in {'tl':h/w,'cx':((X0+X1)/2-x0)/w,'cy':((Y0+Y1)/2-y0)/h,'r':r/w}.items()}
    cu={'n-ginny':1.95,'harry':1.95,'hermione':1.95,'luna':1.9,'hagrid':3.0,'bo':1.95}
    H={**{n:v for n,v,_ in R},**{n:[h,.5,.03] for n,h in cu.items()}}
    open(G+'src/hinh.js','w').write('// Tự sinh khi tách nền hình vẽ: [cao trong cảnh, điểm chạm đất x, y] và mặt đồng hồ trong ảnh.\nexport const HINH = '+json.dumps(H).replace('"',"'")+';\nexport const DONGHO = '+re.sub(r'"(\w+)":',r'\1:',json.dumps(dh))+';\n'); print(dh); [print(*r) for r in R]
    # tờ xem trên nền cỏ
    W=Image.new('RGBA',(250*7,330*3),(116,168,70,255))
    for i,(n,v,_) in enumerate(R): q=Image.open(G+f'assets/{n}.webp').convert('RGBA'); s=v[0]/2.6*300; q=q.resize((max(1,round(q.width*s/q.height)),round(s)),Image.LANCZOS); W.alpha_composite(q,(max(0,(i%7)*250+125-q.width//2),max(0,(i//7)*330+320-q.height)))
    W.convert('RGB').save(S+'out/tren-co.jpg',quality=90)
if __name__=='__main__': main()