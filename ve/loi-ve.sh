#!/bin/bash
# Sinh lời vẽ cho từng hình vào prompts/ (chạy lại được, không gọi máy vẽ)
cd "$(dirname "$0")"; mkdir -p prompts
cat > prompts/_style.txt <<'E'

STYLE (same for the whole set): premium hand-painted 2D character art for a top-tier cozy farm game. Storybook gouache look, smooth painterly modelling with soft visible brushwork, rich natural colour, warm rim light in the hair, finely painted fabric (knit stitches, linen folds, embroidered flowers), crisp clean silhouette with a thin soft dark-brown contour, no heavy black outline, no pixel art, no 3D render look. Charming, slightly stylised proportions: head about one third of the height, small hands with correct five fingers, expressive lively face with bright catchlights in the eyes. Warm sunlight from the UPPER LEFT, soft cool shade on the lower right side. The camera looks slightly down at the subject, as in a three-quarter farm game.
This is an original storybook design of the character. It must not resemble any real actor.
FRAME: one subject only, the whole subject visible from hair to shoes, centred, with an even empty margin of about 6 percent. Square image, 1024x1024.
BACKGROUND: one perfectly flat, uniform colour, exactly pure blue #0000FF, edge to edge. No ground, no cast shadow, no gradient, no texture, no glow, no frame, no text, no watermark. Use no blue or purple-blue anywhere on the subject.
E
cat > prompts/_molly.txt <<'E'
CHARACTER, always identical: Molly Weasley, a plump, warm, energetic farm mother of about fifty. Round friendly face, rosy cheeks, light freckles, brown eyes, small laugh lines. Thick ginger hair in a loose curly bun with a few escaping curls. Sage-green dress with long gathered sleeves and an ankle-length skirt, cream linen apron with small embroidered red flowers and a little flour, a plum-red hand-knitted shawl with cream zigzag bands around her shoulders, brown leather shoes.
E
cat > prompts/_ron.txt <<'E'
CHARACTER, always identical: Ron Weasley, a lanky, good-natured farm boy of about thirteen. Longish face, many freckles, slightly long nose, hazel eyes, messy bright ginger hair. Chunky maroon cable-knit sweater with a rolled collar, a little too short at the sleeves, brown corduroy trousers, worn brown lace-up boots.
E
cat > prompts/_ghi1.txt <<'E'
REFERENCES: the first attached image fixes the paint finish and rendering quality to match (it shows a different person; do not copy her clothes or face). The other attached images fix this character's design: face, hair, clothes and colours. Redraw the character at full body in much higher detail.
E
cat > prompts/_ghi2.txt <<'E'
REFERENCES: the attached image is the approved master of this exact character. Keep the same face, hair, clothes, colours, proportions, body size in the frame and paint finish. Change only the pose and expression described below.
E
mk(){ (echo "Create one image: a full-body game character sprite."; cat prompts/_$2.txt; echo "POSE: $4"; cat prompts/_$3.txt prompts/_style.txt) > prompts/$1.txt; }
mk m1-chao molly ghi1 "standing, turned slightly to the right, left hand on her hip, right arm raised holding a wooden spoon up in a cheerful greeting, welcoming open-mouthed smile. Feet flat on one invisible line."
mk r1-dung ron ghi1 "standing relaxed, turned slightly to the left, one hand holding the handle of a wicker basket full of red apples at his side, the other hand in his pocket, easy lopsided smile. Feet flat on one invisible line."
mk(){ (echo "Create one image: ${5:-a full-body game character sprite}."; cat prompts/_$2.txt; echo "POSE: $4"; cat prompts/_$3.txt prompts/_style.txt) > prompts/$1.txt; }
mk m2-nau molly ghi2 "standing, turned slightly to the right, holding a brown glazed mixing bowl against her hip with the left arm and stirring thick pumpkin batter with the wooden spoon in the right hand, looking down into the bowl, content, humming, lips closed in a small smile."
mk m3-dua molly ghi2 "casting a household charm: right arm stretched forward and up to the right, holding a slim wooden wand (no spoon), left hand lifting her skirt a little, confident focused face with a raised eyebrow, shawl and curls blown slightly by the magic. No sparks, no light effects."
mk m4-mung molly ghi2 "overjoyed: both hands clasped together against her cheek, eyes happily squeezed almost shut and moist, wide laughing smile, shoulders raised, up on her toes. No spoon."
mk m5-lo molly ghi2 "worried and waiting: both hands wringing the edge of her apron in front of her, looking up into the distance at the upper left, brows raised in concern, mouth slightly open. No spoon."
mk m6-om molly ghi2 "seen in three-quarter view facing left, hurrying forward with both arms stretched wide open for a big hug, teary radiant smile, skirt and shawl swinging back, one foot lifted. No spoon."
mk r2-vali ron ghi2 "just arrived from a long journey: turned slightly to the right, left hand pulling a big battered brown leather travel trunk that stands behind him on the left, a canvas rucksack on his back, a knitted maroon-and-gold scarf loose around his neck, right arm raised high waving, tired but beaming open smile, hair windblown. No basket."
mk r3-buoc1 ron ghi2 "walking to the right in clear side three-quarter view, contact pose of a walk cycle: right leg stretched forward with the heel touching the ground, left leg stretched behind on the toes, left arm forward, right arm back, cheerful face looking ahead. Empty hands, no basket."
mk r4-buoc2 ron ghi2 "walking to the right in clear side three-quarter view, the opposite contact pose of a walk cycle: left leg stretched forward with the heel touching the ground, right leg stretched behind on the toes, right arm forward, left arm back, cheerful face looking ahead. Empty hands, no basket."
mk r5-chay ron ghi2 "running fast to the right in side three-quarter view, both feet off the ground, body leaning forward, both arms reaching out ahead to catch something small, laughing with an open mouth, hair flying back. Empty hands, no basket."
mk r6-an ron ghi2 "standing, turned slightly to the left, holding a golden slice of pumpkin pie with a big bite missing in both hands near his chin, cheeks stuffed, crumbs on the sweater, eyes closed in bliss. No basket."
cat > prompts/_arthur.txt <<'E'
CHARACTER, always identical: Arthur Weasley, a slim, cheerful, slightly scatter-brained tinkerer of about fifty. Long kind face, light freckles, thinning short ginger hair, thin round brass spectacles, hazel eyes. Cream shirt with rolled sleeves, moss-brown knitted waistcoat with leather buttons and tools in the pockets, brown trousers, brown leather shoes, a small oil smudge on one cheek.
E
mk a1-dung arthur ghi1 "standing, turned slightly to the right, right hand raised at chest height holding a small yellow rubber duck which he studies with delighted curiosity, a spanner in the other hand at his side, happy half-open smile. Feet flat on one invisible line."
mk a2-mung arthur ghi2 "triumphant: right arm thrown straight up holding a spanner high, left fist pumped at his chest, spectacles slightly crooked, laughing with an open mouth, standing on one leg. No duck."
cat > prompts/_lun.txt <<'E'
CHARACTER, always identical: a mischievous garden gnome of English countryside folklore, knee-high: potato-shaped tan body like an old potato with a few dimples, short stubby legs with bare brown feet, small arms, bulbous nose, bushy white beard and eyebrows, beady dark eyes, a floppy faded red pointed hat. Funny and cheeky, not scary.
E
mk l1-chay lun ghi1 "scampering to the right in side three-quarter view on tiptoe, one leg forward and one leg back, clutching a stolen orange carrot with green leaves under one arm, looking back over his shoulder with a naughty grin."
mk l2-nem lun ghi2 "thrown through the air: tumbling with arms and legs spread out in a star shape, hat slipping off, beard blown upwards, eyes wide and crossed, mouth open in a comic yell. No carrot."
cat > prompts/_cu.txt <<'E'
CHARACTER, always identical: a snowy owl letter carrier, plump and fluffy, white feathers with a few soft grey-brown flecks, big round amber eyes, small dark beak, feathered feet with dark claws, a tiny red leather satchel strap across the chest.
E
mk c1-dau cu ghi1 "perched and facing the viewer, turned slightly to the left, wings folded, head tilted curiously, holding a cream paper envelope with a red wax seal in the beak." "a full-body game animal sprite"
mk c2-bay cu ghi2 "flying to the right in side three-quarter view, both wings fully spread upwards, tail fanned, carrying the cream envelope with the red wax seal in its claws, eyes focused ahead." "a full-body game animal sprite"
cat > prompts/_ga.txt <<'E'
CHARACTER, always identical: a plump, glossy farm hen, warm russet-brown feathers with golden neck and darker green-brown tail feathers, finely painted feather layers, red comb and wattles, yellow beak and legs, bright eye.
E
mk g1-dung ga ghi1 "standing in side view facing right, head up, alert, one foot slightly forward." "a full-body game animal sprite"
mk g2-mo ga ghi2 "pecking at the ground in side view facing right, head lowered with the beak near the ground line, tail raised." "a full-body game animal sprite"
(echo "Create one image: a small magical rain cloud prop for a cozy farm game. SUBJECT: one plump, friendly, round-bottomed rain cloud made of soft cotton-like puffs, cream-white and warm peach on the sunlit upper left, soft grey-lilac shade at the flat base. No rain drops, no face. The attached image fixes only the paint finish and rendering quality to match; do not draw that person."; sed 's/^STYLE.*/STYLE: premium hand-painted storybook gouache, smooth painterly modelling, soft visible brushwork, crisp clean silhouette with a very thin soft contour, no black outline, no 3D render look. Warm sunlight from the UPPER LEFT./; /original storybook design/d; s/from hair to shoes, //; s/pure blue #0000FF/pure green #00FF00/; s/no blue or purple-blue/no green/' prompts/_style.txt) > prompts/p1-may.txt
(echo "Create one image: an enchanted family wall clock for a cozy farm game, seen perfectly straight from the front. SUBJECT: a round, homely, hand-carved wooden clock of a big farmhouse family: thick honey-coloured oak rim carved with apples, wheat ears and small chickens, brass rivets, a little shingled roof with a tiny brick chimney on top, two brass pine-cone weights on short chains below. The large flat cream enamel dial fills about 62 percent of the picture width, perfectly circular and centred, completely EMPTY except for nine thin radial brass lines at equal angles near its edge and one small brass hub in the exact centre. NO hands, NO numbers, NO letters, NO faces. The attached image fixes only the paint finish and rendering quality to match; do not draw that person."; sed 's/^STYLE.*/STYLE: premium hand-painted storybook gouache, smooth painterly modelling, soft visible brushwork, rich warm wood grain, crisp clean silhouette with a thin soft dark-brown contour, no heavy black outline, no 3D render look. Warm sunlight from the UPPER LEFT./; /original storybook design/d; s/from hair to shoes, //' prompts/_style.txt) > prompts/d1-dongho.txt
