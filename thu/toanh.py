# python3 toanh.py ra.jpg cột rộng ảnh... : ghép nhiều ảnh cùng cỡ vào một tờ để xem.
import sys; from PIL import Image
ra,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); F=sys.argv[4:]; a=Image.open(F[0]); h=round(w*a.height/a.width); o=Image.new('RGB',(c*w,-(-len(F)//c)*h))
for i,f in enumerate(F): o.paste(Image.open(f).convert('RGB').resize((w-3,h-3)),(i%c*w,i//c*h))
o.save(ra,quality=85); print(*[f.split('/')[-1] for f in F])
