# Lời vẽ con vật nhỏ của trại: chim cổ đỏ, mèo Crookshanks. Nối vào hàng đợi của hang6.sh.
import os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'prompts/'); goc=open(P+'r3-buoc1.txt').read(); STYLE=goc[goc.index('STYLE (same'):]
MOI="REFERENCES: the attached image fixes only the paint finish, outline weight, eye style and rendering quality to match; it shows a different animal, do not copy it.\n\n"
CHIM="a small plump European robin with an orange-red breast and face, warm brown back and wings, cream belly, thin dark legs, bright black eye"
MEO="Crookshanks, a large fluffy ginger cat with a squashed grumpy face, bandy legs, amber eyes and a thick bottlebrush tail"
D={'chim-dung':(CHIM,"standing on the ground in side view, facing RIGHT, head up, alert, wings folded.",'g1-dung'),
 'chim-bay':(CHIM,"flying to the RIGHT in side view, wings spread wide and raised, tail fanned, legs tucked.",'g1-dung'),
 'meo-di':(MEO,"walking to the RIGHT in side view, contact pose of a walk cycle, tail held up, dignified expression.",'g1-dung'),
 'meo-ngoi':(MEO,"sitting upright, body in three-quarter view turned to the right, tail wrapped around the paws, looking at the viewer with a superior expression.",'g1-dung'),
 'meo-ngu':(MEO,"asleep, curled up in a round ball, tail over the nose, seen slightly from above, peaceful.",'g1-dung')}
h=open(P+'../hang6.txt').read()
for n,(ai,pose,mau) in D.items():
    open(P+n+'.txt','w').write(f"Create one image: a full-body game animal sprite.\nANIMAL, always identical: {ai}.\nPOSE: {pose}\n{MOI}{STYLE}")
    if n+' ' not in h: h+=f'{n} out/{mau}/generated.png\n'
open(P+'../hang6.txt','w').write(h) if False else open(P+'../hang6.txt','a').write(''.join(f'{n} out/{m}/generated.png\n' for n,(_,_,m) in D.items() if n+' ' not in open(P+'../hang6.txt').read()))
