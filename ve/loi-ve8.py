# Lời vẽ đợt 8 (25/12/2026): dáng ngồi chơi buổi tối (ngoi-) cho mười ba người. Chạy xong thì `HANG=hang8.txt bash hang6.sh` rồi `python3 tach6.py`.
import re, os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'prompts/'); src=open(P+'../loi-ve6.py').read()
goc=open(P+'r3-buoc1.txt').read(); STYLE=goc[goc.index('STYLE (same'):]
AI=eval(src[src.index('AI={')+3:src.index('}\nMAU')+1]); REF="REFERENCES: the attached image is the approved master of this exact character. Keep the same face, hair, clothes, colours, proportions, head size in the frame and paint finish. Change only the pose, the expression and what the hands hold, as described above.\n\n"
AI['ron']="Ron Weasley, a lanky friendly farm lad with short ginger hair and freckles, exactly the clothes of the reference"
AI['fleur']="Fleur Delacour, a graceful young French witch with very long smooth silver-blonde hair, exactly the clothes of the reference"
MAU={'arthur':'a1-dung','ron':'r1-dung'}; G="sitting on a short round tree-stump with bark, body in three-quarter view turned to the RIGHT, knees bent, both feet flat on the ground, "
T={
'arthur':G+"holding a small old black-and-chrome Muggle flashlight in both hands and peering into it, amazed and delighted.",
'ron':G+"a small wooden chess board on his knees, chin resting on one hand, thinking hard about his next move, no suitcase.",
'fred':G+"leaning back a little, holding a lit sparkler firework in one hand, cheeky open grin, no pot on the head.",
'george':G+"laughing with closed eyes, one hand slapping his knee, the other holding a wooden mug, no magnifying glass.",
'percy':G+"back perfectly straight, reading an open newspaper with no readable letters, a tea cup balanced on his knee, contented small smile.",
'charlie':G+"carving a tiny wooden dragon with a small whittling tool, wood shavings on the apron, calm happy smile.",
'bill':G+"playing a small worn wooden guitar, eyes half closed, relaxed smile.",
'ginny':G+"a fluffy speckled brown hen asleep in her lap, stroking it, tender smile.",
'harry':G+"both hands around a steaming mug of cocoa, looking up at the sky with a quiet happy smile, no bread.",
'hermione':G+"absorbed in a big old open book on her lap, one finger following the line, a small smile.",
'luna':"sitting cross-legged on the grass, body in three-quarter view turned to the RIGHT, weaving a long chain of daisies that lies across her lap, dreamy smile. No drawn grass, only the character.",
'hagrid':"sitting on a thick fallen log, body in three-quarter view turned to the RIGHT, knees wide, huge boots flat on the ground, knitting a tiny pink scarf with two big needles, tongue between his teeth, very concentrated and gentle.",
'fleur':G+"holding a dainty tea cup and saucer, one hand touching her long hair, warm amused smile."}
hang=[]
for k,pose in T.items():
    open(P+f'ngoi-{k}.txt','w').write(f"Create one image: a full-body game character sprite.\nCHARACTER, always identical: {AI[k]}.\nPOSE: {pose}\n{REF}{STYLE}"); hang.append(f"ngoi-{k} out/{MAU.get(k,'n-'+k)}/generated.png")
open(P+'../hang8.txt','w').write('\n'.join(hang)+'\n'); print(len(hang),'hình')
