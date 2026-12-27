# Hình đợt 6 và 8: dáng đi (di-), dáng làm việc (viec-), dáng vui (vui-), dáng ngồi quanh lửa trại (ngoi-), Fleur và hai bộ đồ cưới. Cắt nền rồi ghi bảng HINH_SAU vào src/hinhsau.js.
# Chạy lại được bất cứ lúc nào, hình chưa vẽ thì bỏ qua. Nhóm này tải sau khi đã vào trại nên không làm chậm lúc mở.
import os, re, json, sys, numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
from tach import matte, box, S, G
CAO={'arthur':2.3,'ron':2.12,'fred':2.2,'george':2.2,'percy':2.32,'charlie':2.3,'bill':2.42,'ginny':1.95,'harry':2.0,'hermione':1.98,'luna':1.98,'hagrid':2.95,'fleur':2.3}
GOC={'arthur':'a1-dung','ron':'r1-dung'}
# hình nào máy vẽ to nhỏ khác bản gốc thì chỉnh ở đây (đo bằng cỡ đầu, xem tờ out/tren-co6.jpg)
TILE=json.load(open(S+'tile6.json')) if os.path.exists(S+'tile6.json') else {}
def goc(k):
    q=box(matte(Image.open(S+f"out/{GOC.get(k,'n-'+k)}/generated.png"),'b')); return q[3]-q[1]
# vật nuôi: cao trong cảnh, cao trong tệp hình
VAT={'chim-dung':(.5,150),'chim-bay':(.62,170),'meo-di':(.8,240),'meo-ngoi':(.98,270),'meo-ngu':(.56,190)}
def vat(n):
    p=S+f'out/{n}/generated.png'
    if not os.path.exists(p): return
    im=matte(Image.open(p),'b'); im=im.crop(box(im)); cao,H=VAT[n]; A=np.asarray(im.getchannel('A')).astype(float); band=A[int(im.height*.86):].sum(0); xs=np.where(band>band.max()*.1)[0]; fx=(xs.min()+xs.max())/2/im.width if n!='chim-bay' else .5
    im.resize((max(1,round(im.width*H/im.height)),H),Image.LANCZOS).save(G+f'assets/{n}.webp',quality=86,method=6,alpha_quality=90); return n,[cao,round(float(fx),3),.02 if n!='chim-bay' else .3],os.path.getsize(G+f'assets/{n}.webp')
def one(n):
    if n in VAT: return vat(n)
    p=S+f'out/{n}/generated.png'
    if not os.path.exists(p): return
    k=n.split('-')[1]; im=matte(Image.open(p),'b'); x0,y0,x1,y1=box(im); im=im.crop((x0,y0,x1,y1)); hp=im.height; base=NEN[k]; t=TILE.get(n,.92 if n.startswith('ngoi-') else 1)
    H=max(300,min(620,round(540*hp/base*t))); A=np.asarray(im.getchannel('A')).astype(float); band=A[int(hp*.9):].sum(0); xs=np.where(band>band.max()*.1)[0]; fx=(xs.min()+xs.max())/2/im.width
    im.resize((max(1,round(im.width*H/hp)),H),Image.LANCZOS).save(G+f'assets/{n}.webp',quality=84,method=6,alpha_quality=88)
    if n=='n-fleur':
        a=np.asarray(im.getchannel('A')); c=round(im.height*.3); xs=np.where(a[:round(im.height*.12)].max(0)>120)[0]; cx=(xs.min()+xs.max())//2; m=Image.new('RGBA',(c,c)); m.paste(im,(-(cx-c//2),round(c*.04))); m.resize((160,160),Image.LANCZOS).save(G+'assets/mat-fleur.webp',quality=86)
    return n,[round(CAO[k]*hp/base*t,3),round(float(fx),3),.014],os.path.getsize(G+f'assets/{n}.webp')
if __name__=='__main__':
    ds=[l.split()[0] for h in ('hang6.txt','hang8.txt') if os.path.exists(S+h) for l in open(S+h) if l.strip()]; ds=[d for d in ds if os.path.exists(S+f'out/{d}/generated.png')]
    NEN={k:goc(k) for k in CAO if os.path.exists(S+f"out/{GOC.get(k,'n-'+k)}/generated.png")}
    with ThreadPoolExecutor(6) as e: R=[r for r in e.map(one,ds) if r]
    open(G+'src/hinhsau.js','w').write('// Tự sinh bởi ve/tach6.py: hình tải sau khi đã vào trại, [cao trong cảnh, điểm chạm đất x, y].\nexport const HINH_SAU = '+json.dumps({n:v for n,v,_ in R}).replace('"',"'")+';\n')
    W=12; rows={'di':0,'viec':1,'vui':2,'n':3,'cuoi':3,'ngoi':4}; T=list(k for k in CAO if k!='fleur'); o=Image.new('RGBA',(230*W,370*6),(116,168,70,255))
    for i,k in enumerate(T):
        q=Image.open(G+(f'assets/{k}-dung.webp' if k in ('arthur','ron') else f'assets/n-{k}.webp')).convert('RGBA'); h=(2.435 if k=='arthur' else CAO[k])*120; q=q.resize((round(q.width*h/q.height),round(h)),Image.LANCZOS); o.alpha_composite(q,(max(0,i*230+115-q.width//2),360-q.height))
    for n,v,_ in R:
        if n in VAT: continue
        a,k=n.split('-'); i=T.index(k) if k in T else {'n':0,'cuoi':2,'ngoi':2}[a]; i={'cuoi-bill':1}.get(n,i); q=Image.open(G+f'assets/{n}.webp').convert('RGBA'); h=v[0]*120; q=q.resize((round(q.width*h/q.height),round(h)),Image.LANCZOS); o.alpha_composite(q,(max(0,i*230+115-q.width//2),370*(rows[a]+1)+360-q.height))
    o.convert('RGB').save(S+'out/tren-co6.jpg',quality=88); print(len(R),'hình',sum(r[2] for r in R)//1024,'KB')
