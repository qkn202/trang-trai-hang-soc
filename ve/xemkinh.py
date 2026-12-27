import sys; from PIL import Image
D=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/out/kv/'; K=sys.argv[1:]; o=Image.new('RGB',(5*400,533*(-(-len(K)//5))))
for i,k in enumerate(K): o.paste(Image.open(D+k+'.png').convert('RGB').resize((396,528)),(i%5*400,i//5*533))
o.save(D+'xem.jpg',quality=86)
