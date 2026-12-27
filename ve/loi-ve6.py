# Lời vẽ đợt 6 (25/12/2026): dáng đi, dáng làm việc, dáng vui cho mười một người, và cô dâu Fleur của chương bốn. Chạy xong thì `bash hang6.sh`.
import os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'prompts/'); goc=open(P+'r3-buoc1.txt').read(); STYLE=goc[goc.index('STYLE (same'):]
AI={
'arthur':"Arthur Weasley, a thin, cheerful, balding ginger-haired father of about fifty with round glasses, a knitted olive waistcoat with tools in the pockets, a cream shirt with rolled sleeves, brown trousers and brown boots",
'fred':"Fred Weasley, a cheeky, stocky farm lad with short tousled ginger hair, freckles, a mustard-yellow cable-knit sweater, patched olive trousers, muddy brown boots",
'george':"George Weasley, a cheeky farm lad with tousled ginger hair, freckles, a rust-red cable-knit sweater under a brown pocketed waistcoat, patched brown trousers, brown boots",
'percy':"Percy Weasley, a slim, upright, tidy young man with neat ginger hair, horn-rimmed glasses, a white shirt, brown tie, forest-green buttoned waistcoat, grey trousers, polished black shoes",
'charlie':"Charlie Weasley, a broad, muscular, friendly dragon keeper with curly ginger hair and freckles, a red checked shirt with rolled sleeves, a long brown leather apron, leather gloves, dark trousers, brown boots",
'bill':"Bill Weasley, a tall, relaxed young man with long ginger hair tied back in a ponytail, a cream shirt and scarf, a long brown leather coat, brown trousers, high boots",
'ginny':"Ginny Weasley, a lively farm girl of about twelve with long straight bright ginger hair, freckles, keeping exactly the clothes of the reference",
'harry':"Harry, a slight farm boy of about thirteen with messy black hair, round glasses, green eyes, a red and gold striped scarf, a dark charcoal school jumper, dark grey trousers, dark brown shoes",
'hermione':"Hermione, a bright girl of about thirteen with bushy brown hair, a red and gold striped scarf, a grey cardigan, a black pleated skirt, long grey socks, brown shoes",
'luna':"Luna, a dreamy girl of about twelve with long wavy pale blonde hair, odd colourful spectacles pushed up on her head, radish earrings, a green and brown striped jumper, an olive skirt, brown tights, brown boots",
'hagrid':"Hagrid, a gigantic, gentle gamekeeper with a huge tangled dark-brown beard and hair, a huge brown patched coat with big pockets, a belt, brown trousers, enormous boots"}
MAU={'arthur':'a1-dung'}
DI="walking to the RIGHT in clear side three-quarter view, contact pose of a walk cycle: one leg stretched forward with the heel touching the ground, the other stretched behind on the toes, arms swinging naturally, cheerful face looking ahead to the right. EMPTY hands, put away anything the reference was holding (keep hats, glasses and clothes)."
VIEC={
'arthur':"crouching on one knee, turned to the right, tightening a bolt low down in front of him with a spanner, tongue between his teeth, delighted and absorbed.",
'fred':"turning compost: leaning forward to the right, both hands on a garden fork whose tines point down at the ground beside his front foot, wearing no pot on the head, mischievous grin.",
'george':"kneeling on one knee, turned to the right, gluing a paper label on a small wooden crate of fireworks (paper rockets with red and gold stripes stick out of it), sly smile, no magnifying glass.",
'percy':"standing very straight, turned slightly to the right, writing with a quill on a wooden clipboard held against his forearm, eyebrows raised, looking down at the page with great importance.",
'charlie':"leaning forward to the right, brushing an animal's coat with a large bristle brush held out in one gloved hand at chest height, a wooden bucket in the other hand, gentle warm smile, no dragon on the shoulder. Do not draw the animal.",
'bill':"standing turned to the right, holding a wooden wand pointed calmly down at the ground in front of him, the other hand open in a slow warding gesture, a few small warm golden sparks at the wand tip only, focused half smile.",
'ginny':"feeding hens: standing turned to the right, a small wooden bowl of yellow grain held against her side with one arm, the other hand scattering a few grains low in front of her, playful smile, no flowers. Do not draw any hen.",
'harry':"watering plants: standing turned to the right, tilting a dented brass watering can forward with both hands, a little water pouring from the spout, tongue slightly out in concentration, no bread.",
'hermione':"standing turned slightly to the right, reading a big open old brown book held in one hand at chest height, the other hand drawing a small circle in the air with a wooden wand, absorbed, lips moving.",
'luna':"crouching low, turned to the right, holding out a small piece of pudding on her flat palm to an invisible friend on the ground, a small wicker basket beside her, serene curious smile. Do not draw any animal.",
'hagrid':"walking slowly to the right carrying a whole thick tree log on one shoulder as if it were a twig, one arm steadying it, the other arm hanging relaxed, content smile. The log fits completely inside the picture."}
VUI={
'arthur':"standing facing the viewer, applauding with both hands in front of the chest, laughing, eyes creased with joy, empty of tools.",
'fred':"facing the viewer, both arms thrown up in the air in triumph, mouth wide open in a cheering laugh, up on his toes, nothing in the hands, no pot on the head.",
'george':"facing the viewer, bent slightly forward with laughter, one hand holding his stomach, the other pointing playfully to the side, nothing in the hands.",
'percy':"facing the viewer, stiffly trying not to smile but failing, a small proud smile, one hand giving a restrained little wave at shoulder height, the other holding a closed notebook under the arm.",
'charlie':"facing the viewer, a big open laugh, one gloved fist raised to his shoulder in a cheer, the small green baby dragon sitting happily on the other shoulder with its wings spread.",
'bill':"facing the viewer, relaxed wide smile, waving with one raised open hand, the other hand in the coat pocket.",
'ginny':"facing the viewer, jumping for joy with both feet just off one invisible line, both fists raised beside her face, hair flying, huge bright grin, no flowers.",
'harry':"facing the viewer, a wide surprised happy smile, waving with one raised open hand, the other hand holding the end of his scarf, no bread.",
'hermione':"facing the viewer, delighted, clapping her hands together under the chin, eyes shining, no book.",
'luna':"facing the viewer, twirling slowly with both arms lifted out to the sides like a dancer, skirt and hair swinging, eyes half closed, blissful smile.",
'hagrid':"facing the viewer, laughing heartily, wiping one happy tear with a big spotted red handkerchief, the other huge hand on his belly, no pumpkin."}
REF="REFERENCES: the attached image is the approved master of this exact character. Keep the same face, hair, clothes, colours, proportions, body size in the frame and paint finish. Change only the pose, the expression and what the hands hold, as described above.\n\n"
hang=[]
def ghi(n,ai,pose,mau,ref=REF):
    open(P+n+'.txt','w').write(f"Create one image: a full-body game character sprite.\nCHARACTER, always identical: {ai}.\nPOSE: {pose}\n{ref}{STYLE}"); hang.append(f'{n} out/{mau}/generated.png')
for k,ai in AI.items(): ghi('di-'+k,ai,DI,MAU.get(k,'n-'+k))
for k,ai in AI.items(): ghi('viec-'+k,ai,VIEC[k],MAU.get(k,'n-'+k))
MOI="REFERENCES: the attached image fixes only the paint finish, head size, eye style and rendering quality to match; it shows a different person, do not copy the clothes, hairstyle or face.\n\n"
ghi('n-fleur',"Fleur Delacour, a graceful young French witch of about twenty-two with very long smooth silver-blonde hair, fair skin, lively grey eyes, a cream blouse with a lace collar, a sage-green waistcoat, a long dusty-rose skirt with embroidered lilies, brown laced ankle boots","standing, turned slightly to the left, one hand on her hip, the other holding a small sprig of white lilies, chin up, warm confident smile. Feet flat on one invisible line.",'n-bill',MOI)
ghi('cuoi-bill',"Bill Weasley on his wedding day: the same tall relaxed young man with long ginger hair tied back in a ponytail and the same face, now in an elegant dark bottle-green velvet wedding robe over a cream waistcoat with gold buttons, a white rose in the buttonhole, dark brown trousers, polished brown boots","standing turned to the right, holding out his right hand, palm up, to invite someone to dance, tender happy smile.",'n-bill',REF.replace('hair, clothes, colours','hair').replace('Change only the pose','Change the clothes as described, the pose'))
hang.append(hang.pop())  # giữ thứ tự: cô dâu vẽ sau khi có n-fleur
ghi('cuoi-fleur',"Fleur Delacour on her wedding day: the same graceful young witch with very long smooth silver-blonde hair and the same face, now in a simple flowing ivory wedding dress with embroidered golden lilies along the hem, long lace sleeves, a small goblin-made silver tiara, a thin veil falling behind the shoulders","standing turned to the LEFT, one hand held out gracefully to take someone's hand, the other lifting the dress a little, radiant laughing smile.",'n-fleur',REF.replace('hair, clothes, colours','hair').replace('Change only the pose','Change the clothes as described, the pose'))
for k,ai in AI.items(): ghi('vui-'+k,ai,VUI[k],MAU.get(k,'n-'+k))
open(os.path.dirname(P[:-1])+'/hang6.txt','w').write('\n'.join(hang)+'\n'); print(len(hang),'hình')
