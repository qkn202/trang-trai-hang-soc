# python3 to.py <thư mục ảnh trong out/> [cột] [rộng mỗi ảnh]: ghép thành out/to.jpg
import sys,glob,os; from PIL import Image
K=os.path.dirname(os.path.abspath(__file__))+'/out/'; F=[f for n in sys.argv[1].split(',') for f in sorted(glob.glob(K+n+'/*.jpg'))]; c=int(sys.argv[2]) if len(sys.argv)>2 else 7; w=int(sys.argv[3]) if len(sys.argv)>3 else 260
I=[Image.open(f) for f in F]; h=round(I[0].height*w/I[0].width); W=Image.new('RGB',(c*w,((len(I)+c-1)//c)*h)); [W.paste(i.resize((w,h),Image.LANCZOS),((k%c)*w,(k//c)*h)) for k,i in enumerate(I)]; W.save(K+(sys.argv[4] if len(sys.argv)>4 else 'to.jpg'),quality=84); print(len(I),W.size)
