# Đưa bốn món dựng bằng Blender (blender/vatvuon.py) vào Vườn Thủ: viền nét nâu mềm như các hình vẽ tay, tăng sắc nhẹ, cắt sát. Bức vẽ tay t-*.webp đã có thì thôi.
import os, numpy as np, cv2; from PIL import Image, ImageEnhance
S=os.path.dirname(os.path.abspath(__file__))+'/'; G=S+'../assets/'
for n,k,H in (('bunhin','t-bunhin',300),('carot','t-carot',220),('hang','t-hang',190),('nang','t-nang',200)):
    if os.path.exists(S+f'out/{k}/generated.png'): continue
    im=Image.open(S+f'out/vv/{n}.png').convert('RGBA'); a=np.asarray(im).astype(np.float32); A=a[...,3]/255; r=max(2,round(im.height*.0065)); q=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)); vien=cv2.GaussianBlur(cv2.dilate(A,q),(0,0),r*.45)
    c=a[...,:3]; m=cv2.bilateralFilter(c.astype(np.uint8),9,26,7).astype(np.float32); ra=np.zeros_like(a); nau=np.array([58,34,18],np.float32); o=np.clip(vien,0,1); ra[...,:3]=(m*A[...,None]+nau*(1-A[...,None])); ra[...,3]=np.maximum(A,o*.92)*255
    im=Image.fromarray(np.clip(ra,0,255).astype(np.uint8)); al=im.getchannel('A'); im=ImageEnhance.Contrast(ImageEnhance.Color(im.convert('RGB')).enhance(1.12)).enhance(1.05).convert('RGBA'); im.putalpha(al); im=im.crop(al.point(lambda v:255 if v>24 else 0).getbbox()); im=im.resize((round(im.width*H/im.height),H),Image.LANCZOS); im.save(G+k+'.webp',quality=88,method=6); print(k,im.size,os.path.getsize(G+k+'.webp')//1024,'KB')
