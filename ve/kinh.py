# Tách bức kính vẽ tay thành mảnh theo đường chì: mỗi mảnh có màu, chỗ đặt số; xuất hình sáng, hình phủ sương và bản đồ mảnh.
import os, sys, json, base64, re, numpy as np, cv2
from PIL import Image
S=os.path.dirname(os.path.abspath(__file__))+'/'; D=S+'../tro/hinh/kinh/'; os.makedirs(D,exist_ok=True); W,H=600,800; w,h=300,400
TEN={'huongduong':'Hoa hướng dương','bingo':'Quả bí đầu mùa','cutuyet':'Cú tuyết đưa thư','amtra':'Ấm trà của mẹ','gatrong':'Gà gọi mặt trời','snitch':'Trái Snitch','nhansam':'Nhân sâm cáu kỉnh','meo':'Mèo và cuộn len','buom':'Bướm oải hương','nam':'Nấm đêm','hangsoc':'Hang Sóc','xebay':'Xe bay của bố','phuonghoang':'Phượng hoàng','huoutrang':'Hươu bạc','tauhoa':'Tàu tốc hành','laudai':'Lâu đài hoàng hôn','vac':'Vạc độc dược','choi':'Chổi qua trăng','ong':'Tổ ong','lomi':'Lò bánh','sutu':'Sư tử Gryffindor','lung':'Lửng Hufflepuff','daibang':'Đại bàng Ravenclaw','ran':'Rắn Slytherin','rong':'Rồng giữ trứng','kylan':'Kỳ lân','dongho':'Đồng hồ chín kim','muc':'Mực khổng lồ','noel':'Giáng sinh ở nhà','matran':'Ván cờ phù thủy'}
RIENG={'ong':.66,'buom':.66}  # hai ô có nét chì nhạt
def lab(c): return cv2.cvtColor(np.uint8(np.clip(c,0,255)).reshape(-1,1,3),cv2.COLOR_RGB2LAB).reshape(-1,3).astype(np.float32)
def gom(L,a,K):
    # k-means có trọng số theo diện tích, gieo bằng điểm xa nhất nên màu nào nổi bật cũng có số riêng
    c=[L[a.argmax()]]
    while len(c)<K: c.append(L[(np.min([((L-q)**2).sum(1) for q in c],0)*np.sqrt(a)).argmax()])
    c=np.array(c)
    for _ in range(40):
        t=((L[:,None]-c[None])**2).sum(2).argmin(1); c=np.array([np.average(L[t==k],0,a[t==k]) if (t==k).any() else c[k] for k in range(K)])
    return t
def gomNho(a,lb,st,n,ok,chi):
    # mảnh quá nhỏ (cánh hoa, vảy) mà cùng màu và sát nhau thì gộp thành một mảnh; sửa lb tại chỗ, trả về nhãn mới
    co=set(ok); X=[i for i in range(1,n) if i not in co and st[i,4]>70]
    if len(X)<2: return []
    L=dict(zip(X,lab(np.array([np.median(a[lb==i],0) for i in X])))); cha={i:i for i in X}; ker=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15))
    def goc(i):
        while cha[i]!=i: i=cha[i]
        return i
    for i in X:
        x,y,ww,hh=st[i,:4]; y0,y1,x0,x1=max(0,y-9),y+hh+9,max(0,x-9),x+ww+9; o=lb[y0:y1,x0:x1]; g=cv2.dilate((o==i).astype(np.uint8),ker)>0
        for j in np.unique(o[g]):
            if j!=i and j in cha and np.abs(L[i]-L[j]).max()<34: cha[goc(i)]=goc(j)
    ra=[]
    for r in {goc(i) for i in X}:
        z=np.isin(lb,[i for i in X if goc(i)==r]).astype(np.uint8); kin=(cv2.morphologyEx(np.pad(z,16),cv2.MORPH_CLOSE,ker)[16:-16,16:-16]>0)&((lb==0)|(z>0))
        if kin.sum()>H*W*.0014 and cv2.distanceTransform(np.pad(kin.astype(np.uint8),1),cv2.DIST_L2,3).max()>6.5: lb[kin]=r; ra.append(r)
    return ra
def one(k):
    p=S+f'out/k-{k}/generated.png'
    if not os.path.exists(p): p=S+f'out/kv/{k}.png'  # chưa có bức vẽ tay thì lấy bức vẽ bằng mã (kinhve.py)
    if not os.path.exists(p): return None
    im=Image.open(p).convert('RGB'); b=max(4,round(im.width*.006)); im=im.crop((b,b,im.width-b,im.height-b)); r=W/H
    if im.width/im.height>r: q=round(im.height*r); x=(im.width-q)//2; im=im.crop((x,0,x+q,im.height)) if q/im.width>.94 else im
    im=im.resize((W,H),Image.LANCZOS); a=np.asarray(im).astype(np.float32); m=cv2.GaussianBlur(a.max(2),(0,0),.9); nen=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17)))
    chi=((m<RIENG.get(k,.58)*nen)&(m<120)&(nen>34))|(m<(44 if k in RIENG else 20))  # đường chì là vệt mảnh tối hơn hẳn chỗ quanh nó, nên mảng kính tối không bị nhận nhầm
    n,lb,st,_=cv2.connectedComponentsWithStats((~chi).astype(np.uint8),connectivity=4); ok=[i for i in range(1,n) if st[i,4]>W*H*.0011 and cv2.distanceTransform((lb==i).astype(np.uint8),cv2.DIST_L2,3).max()>6.5]
    ok+=gomNho(a,lb,st,n,ok,chi)
    mask=np.isin(lb,ok); seed=(~mask).astype(np.uint8); _,near=cv2.distanceTransformWithLabels(seed,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ys,xs=np.where(seed==0); tra=np.zeros(near.max()+1,int); tra[near[ys,xs]]=lb[ys,xs]; full=tra[near]; mp={o:i for i,o in enumerate(ok)}; full=np.vectorize(mp.get)(full).astype(np.int32); N=len(ok)
    tim=[]; mau=np.zeros((N,3),np.float32); dt=np.zeros(N,np.float32)
    for i,o in enumerate(ok):
        z=np.pad((lb==o).astype(np.uint8),1); d=cv2.distanceTransform(z,cv2.DIST_L2,5)[1:-1,1:-1]; y,x=np.unravel_index(d.argmax(),d.shape); tim.append((int(x),int(y),round(float(d.max()),1))); mau[i]=np.median(a[(lb==o)&(d>2)] if ((lb==o)&(d>2)).any() else a[lb==o],0); dt[i]=st[o,4]
    L=lab(mau); L[:,0]*=.72; ra=[]
    for K in (max(5,min(8,round(N/7))),max(8,min(14,round(N/5)))):
        t=gom(L,dt,K); tt=[q for q in np.unique(t)]; c=[np.average(mau[t==q],0,dt[t==q]) for q in tt]; o=sorted(range(len(tt)),key=lambda q:tuple(cv2.cvtColor(np.uint8([[c[q]]]),cv2.COLOR_RGB2HSV)[0,0])); so={tt[q]:i for i,q in enumerate(o)}; ra.append({'mau':['#%02x%02x%02x'%tuple(int(v) for v in c[q]) for q in o],'so':[so[v] for v in t]})
    # kính phủ sương: gần như xám kem, giữ vân và đường chì
    g=a.mean(2,keepdims=True); nn=np.zeros(N+1,np.float32); nn[:N]=mau.mean(1); mo=np.array([232,226,208])*(.97+.06*np.clip((g-nn[full][...,None])/60,-1,1)); k2=np.clip(cv2.GaussianBlur(cv2.erode((mask|~chi).astype(np.uint8),np.ones((2,2),np.uint8)).astype(np.float32),(0,0),.9)*1.15,0,1)[...,None]; mo=mo*k2+a*(1-k2)
    Image.fromarray(a.astype(np.uint8)).save(D+f'{k}.webp',quality=80,method=6); Image.fromarray(np.clip(mo,0,255).astype(np.uint8)).save(D+f'{k}-mo.webp',quality=62,method=6)
    f=full[1::2,1::2]; f=f[:h,:w].reshape(-1); cat=np.flatnonzero(np.diff(f))+1; s=np.concatenate([[0],cat]); e=np.concatenate([cat,[len(f)]]); B=bytearray()
    for x,y in zip(s,e):
        l=int(y-x)
        while l>255: B+=bytes([f[x],255]); l-=255
        B+=bytes([f[x],l])
    open(D+f'{k}.js','w').write(f'(window.KINH ??= {{}})[{json.dumps(k)}] = '+json.dumps({'tim':tim,'de':ra[0],'kho':ra[1],'ban':base64.b64encode(bytes(B)).decode()},separators=(',',':'))+';\n')
    Z=Image.fromarray((np.array([[int(v[i:i+2],16) for i in (1,3,5)] for v in ra[1]['mau']],np.uint8)[np.array(ra[1]['so'])[full]])); return k,N,len(ra[0]['mau']),len(ra[1]['mau']),[os.path.getsize(D+f'{k}{x}')//1024 for x in ('.webp','-mo.webp','.js')],Z,full
if __name__=='__main__':
    chon=sys.argv[1:] or list(TEN); R=[r for r in map(one,chon) if r]; [print(*r[:5]) for r in R]
    co=json.load(open(S+'out/kinh.json')) if os.path.exists(S+'out/kinh.json') else {}
    for r in R: co[r[0]]=r[1]
    json.dump(co,open(S+'out/kinh.json','w')); ds=sorted((k for k in co if k in TEN),key=lambda k:(co[k]>50,co[k]>78,list(TEN).index(k))); open(D+'../../kinh-ds.js','w').write('// Tự sinh bởi ve/kinh.py: [tệp, tên, số mảnh], xếp từ ít mảnh tới nhiều.\nwindow.KINH_DS = '+json.dumps([[k,TEN[k],co[k]] for k in ds],ensure_ascii=False)+';\n')
    c=6; o=Image.new('RGB',(c*2*210,-(-len(R)//c)*280),'white')
    for i,r in enumerate(R): o.paste(Image.open(D+f'{r[0]}.webp').resize((206,275)),((i%c)*420,i//c*280)); q=np.asarray(r[5]).copy(); z=r[6]; q[(z!=np.roll(z,1,0))|(z!=np.roll(z,1,1))]=0; o.paste(Image.fromarray(q).resize((206,275)),((i%c)*420+210,i//c*280))
    o.save(S+'../thu/out/kinh.jpg',quality=86)
