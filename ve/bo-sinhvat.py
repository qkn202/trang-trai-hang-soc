# Gộp 36 hình của trò Sinh Vật thành một tờ. Đọc hình cũ ở public/sprites (không sửa), thần lùn lấy bản mới vẽ.
import re, os
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__))+'/../'; G=R; s=open(R+'src/sim/onetEngine.ts').read(); K=re.findall(r"definePikachuSpecies\('\w+', '[^']+', '(\w+)'\)",s); N=104; A=Image.new('RGBA',(N*6,N*6)); P={7:R+'public/sprites/beast_vn_tabby_cat.webp',11:G+'assets/t-thuong.webp'}
for i,k in enumerate(K):
    p=P.get(i); p=p if p and os.path.exists(p) else R+f'public/sprites/{k}.webp'; im=Image.open(p).convert('RGBA'); im=im.crop(im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox()); f=(N-8)/max(im.size); im=im.resize((round(im.width*f),round(im.height*f)),Image.LANCZOS); A.alpha_composite(im,((i%6)*N+(N-im.width)//2,(i//6)*N+(N-im.height)//2))
A.save(G+'tro/hinh/sinh-vat.webp',quality=74,method=6,alpha_quality=80)
