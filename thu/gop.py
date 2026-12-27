# python3 gop.py <cao> <ảnh...> : ghép ảnh thành out/gop.jpg để xem một lượt
import sys
from PIL import Image
c=int(sys.argv[1]); im=[Image.open(f'out/{x}.png').convert('RGB') for x in sys.argv[2:]]; im=[i.resize((int(i.width*c/i.height),c)) for i in im]; o=Image.new('RGB',(sum(i.width+6 for i in im),c),'white'); x=0
for i in im: o.paste(i,(x,0)); x+=i.width+6
o.save('out/gop.jpg',quality=88)
