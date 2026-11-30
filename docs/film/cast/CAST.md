# The StoryTime cast: character bible (30 Nov 2026)

**Approved by the owner, 30 Nov 2026** ("approved the drawings and characters"): all nine sheets and the group
picture. Teacher Layla stays as drawn, without a headscarf. These sheets are now the master reference for every book
page and film.

One sheet per core character, drawn with Nano Banana Pro (`gemini-3-pro-image`) in the approved look
(`docs/film/reference/approved-look-30nov/`). Every future book page and film sends these sheets as references so the
faces stay the same. **Status: approved (30 Nov 2026).** Style reference without name labels:
`docs/film/reference/approved-look-30nov/a04-sheet-nolabels.jpg` (send this one, not the labelled original).

Each sheet shows: front, three-quarter (walking) and side views, a smiling face close-up, and three expressions
(happy, surprised, sad but gentle), on a plain cream background, 16:9, with no words in the picture.

| Core id | File | Who | Arabic | Hebrew | English | Danish | `cast.ts` id |
|---|---|---|---|---|---|---|---|
| `core-sari` | `sari-sheet.jpg` | Sari | ساري | סארי | Sari | Sari | `sari` |
| `core-maya` | `maya-sheet.jpg` | Maya | مايا | מאיה | Maya | Maja | `maya` |
| `core-amir` | `amir-sheet.jpg` | Amir | أمير | אמיר | Amir | Amir | none yet |
| `core-layla` | `layla-sheet.jpg` | Teacher Layla | المعلمة ليلى | הגננת ליילה | Teacher Layla | Layla | `salma` (kept so older scenes still work) |
| `core-mama` | `mama-sheet.jpg` | Mama Hala | ماما هالة | אמא הלה | Mama Hala | Mor Hala | `hala` |
| `core-baba` | `baba-sheet.jpg` | Baba Karim | بابا كريم | אבא כרים | Baba Karim | Far Karim | `karim` |
| `core-teta` | `teta-sheet.jpg` | Teta Widad | تيتا وداد | סבתא וידאד | Teta Widad | Bedste Widad | `widad` |
| `core-jiddo` | `jiddo-sheet.jpg` | Jiddo Nabil | جدو نبيل | סבא נביל | Jiddo Nabil | Bedstefar Nabil | `nabil` |
| `core-lulu` | `lulu-sheet.jpg` | Lulu | لولو | לולו | Lulu | Lulu | `lulu` |
| | `cast-group.jpg` | All nine together in a sunny garden (4:3), a check of heights and one shared world | | | | | |

The core ids are stable: stories point at them (for example in `cast.json`), and they never change when a name does.

Sources: Sari, Amir and Layla come from the first build (`origin/laptop/landing-v2`); the adults' names and colours
come from `src/cast/cast.ts`; Maya is a new design (the `maya` sheet in `cast.ts` gave her glasses, purple and white
shoes); Lulu is the toddler sheet in `cast.ts`, made Sari's little sister.

---

## The children

### Sari, the boy hero (about 5)
- **Names:** Arabic ساري · Hebrew סארי · English Sari · Danish Sari
- **Hair:** a big mop of thick, springy, tight dark-chestnut curls.
- **Skin and face:** light warm tan, faint freckles across the nose, rosy cheeks, big dark-brown eyes, thick dark brows.
- **Clothes:** chunky mustard-yellow knitted hoodie with cream drawstrings and a front pocket; dark teal jeans with
  thick rolled cuffs; red canvas high-top sneakers with cream soles and white laces.
- **Personality:** full of energy and ideas; his feet never stay still, and he turns any game into a new one.

### Maya, the girl hero (about 5)
- **Names:** Arabic مايا · Hebrew מאיה · English Maya · Danish Maja
- **Hair:** very dark brown, thick, in one high bouncy ponytail with a teal hair tie and a soft side fringe.
- **Skin and face:** warm medium-brown olive skin, rosy freckles on the cheeks, big dark-brown eyes; round red-coral
  glasses she always wears.
- **Clothes:** long-sleeved cream top with thin coral-red stripes; plum-purple corduroy pinafore dress with two round
  buttons and a front pocket; dark teal leggings; white sneakers with coral laces.
- **Personality:** the one who knows; stands very straight, thinks before she speaks, and is kind about it.
- **Relation to Sari:** his equal and partner in adventures. Whether she is a neighbour, a classmate or a cousin is
  still open for the owner (suggested: neighbour and classmate).

### Amir, Sari's best friend (about 5)
- **Names:** Arabic أمير · Hebrew אמיר · English Amir · Danish Amir
- **Hair:** thick, straight, glossy jet-black mop with a heavy fringe and a couple of tufts sticking up on top.
- **Skin and face:** light warm peachy skin, rosy cheeks, big round dark-brown eyes, a huge open grin.
- **Clothes:** olive-green chunky knitted jumper with an orange-rust shirt collar showing; grey-beige trousers with
  rolled hems; navy sneakers with white soles and laces.
- **Personality:** excitable and impatient, hates waiting his turn, and always invents a new trick.

### Lulu, Sari's little sister (about 2)
- **Names:** Arabic لولو · Hebrew לולו · English Lulu · Danish Lulu
- **Hair:** soft dark-chestnut curls like her brother's, with two little bunches tied in yellow.
- **Skin and face:** warm light-tan skin, chubby rosy cheeks, very big dark-brown eyes, a few baby teeth.
- **Clothes:** short-sleeved coral-orange dress with small cream dots and a round cream collar; yellow sandals.
- **Personality:** round and cuddly; hugs first, asks later, and claps for everything. She leads the stories for ages 2 to 3.

## The adults

### Teacher Layla, the kindergarten teacher (early thirties)
- **Names:** Arabic المعلمة ليلى · Hebrew הגננת ליילה · English Teacher Layla · Danish Layla
- **Hair:** long, thick, wavy dark-brown hair worn loose past the shoulders.
- **Skin and face:** warm light-olive skin, big gentle brown eyes, rosy cheeks, a calm kind smile.
- **Clothes:** soft teal-green cardigan with wooden buttons over a cream blouse with a round collar; long navy A-line
  skirt; cream socks; brown mary-jane shoes.
- **Personality:** unhurried and noticing; she sees what a child needs and bends down to their height.
- **Change from the old sheet:** she replaces "Miss Salma" in `cast.ts` (same id, `salma`). Salma's headscarf is not used, under the rule
  of no religious symbols; Layla's look follows the first build's picture of her instead (with the cardigan changed from
  rust to teal, because the old autumn colours are not reused).

### Mama Hala, the mother (mid-thirties)
- **Names:** Arabic ماما هالة · Hebrew אמא הלה · English Mama Hala · Danish Mor Hala
- **Hair:** long, thick, softly wavy very dark brown hair in a loose low ponytail over one shoulder.
- **Skin and face:** warm medium-brown skin, warm dark-brown eyes, full brows, a loving smile.
- **Clothes:** loose cream-white cotton blouse with sleeves rolled to the elbow; long terracotta-orange skirt; brown
  leather sandals.
- **Personality:** warm and a little tired; her hands are always doing two things.

### Baba Karim, the father (late thirties)
- **Names:** Arabic بابا كريم · Hebrew אבא כרים · English Baba Karim · Danish Far Karim
- **Hair and face:** short neat black hair, thick dark brows, short trimmed black beard, warm dark-brown eyes.
- **Skin:** warm light brown.
- **Clothes:** light sky-blue shirt with thin white stripes, sleeves rolled, brown belt; charcoal-grey trousers; brown
  leather shoes.
- **Body:** tall and broad-shouldered, the tallest of the cast.
- **Personality:** big and gentle; laughs with his whole chest and crouches down to listen.

### Teta Widad, the grandmother (about 70)
- **Names:** Arabic تيتا وداد · Hebrew סבתא וידאד · English Teta Widad · Danish Bedste Widad
- **Hair:** silver-white hair in a neat round bun.
- **Skin and face:** warm light-tan skin with smile lines, hazel-brown eyes, rosy cheeks, thin brown round glasses.
- **Clothes:** dusty-blue long-sleeved dress to mid-calf; coral-red apron with cream dots, sage-green trim and two
  sage-green pockets; beige stockings; brown shoes.
- **Body:** small and round, shorter than the other adults.
- **Personality:** small, round and quick; a hand on your cheek before you can say hello.

### Jiddo Nabil, the grandfather (about 72)
- **Names:** Arabic جدو نبيل · Hebrew סבא נביל · English Jiddo Nabil · Danish Bedstefar Nabil
- **Hair and face:** bald on top under his cap, short white hair at the sides, bushy white brows, a thick neat white
  moustache, no beard, no glasses, twinkling dark-brown eyes.
- **Skin:** warm medium tan with smile lines.
- **Clothes:** straw-beige flat cap; lavender-purple knitted cardigan over a cream shirt; sage-green trousers; dark
  brown shoes; a polished wooden walking stick.
- **Body:** tall, slim and upright.
- **Personality:** slow and twinkling; tells a story with one raised finger.
- **Kept apart from Sami's Grandpa:** the guest Grandpa of the approved test sheet has a full white beard, round
  glasses and an orange jumper; Jiddo has none of these, so the two never get mixed up.

## Heights (as in `cast-group.jpg`)
Baba is the tallest, then Jiddo, Mama and Layla. Teta is the shortest adult. Sari, Maya and Amir are the same height,
about the adults' waist. Lulu is clearly the smallest.

## Name notes (fixes applied 30 Nov 2026; a native-speaker review of each language is still welcome)
- **Sari:** ساري is a real Arabic given name. In Hebrew, סארי (with alef) is the usual way to write an Arabic name with a
  long "a", like סאמי, and it cannot be misread. Keep both.
- **Maya:** مايا and מאיה are the standard spellings. **Danish: "Maja" (applied).** It is the usual Danish spelling of
  the name and has been one of the most common girls' names in Denmark, so Danish children read it at once; it sounds
  the same as Maya. "Maya" would also be understood, but would look foreign. (This comes from general knowledge and was
  not checked against Danish name statistics in this session.)
- **Layla (applied):** in Hebrew, ליילה is used, not לילה, which is also the everyday word for "night". The role word for a
  kindergarten teacher in Hebrew is גננת. In Danish, children call kindergarten staff by first name, so plain "Layla" is
  used, not "Frøken Layla" (the old sheet used "Frøken Salma").
- **Hala:** `cast.ts` writes her Hebrew name as האלה, which a Hebrew reader takes as "the goddess" or "the terebinth".
  **Fixed to הלה**, which reads as Hala.
- **Teta and Jiddo** stay as names in English, as in `cast.ts`. Danish uses Bedste and Bedstefar. A per-language review
  may prefer Grandma and Grandpa in English.

## Recurring guests (drawn 30 Nov 2026)
- **Maya's mother**, a builder, about 35 (B12, C13 and others per CAST-MAP.md): `guest-maya-mother-sheet.jpg`. Dark hair
  in a low bun, sky-blue work shirt with rolled sleeves, tan cargo trousers, brown boots, light gloves, yellow helmet.
- **Amir's father**, the town baker, about 38 (A09, B06, C01, C13): `guest-amir-father-sheet.jpg`. Short black hair,
  short dark beard, soft blue baker's cap, white baker's jacket, flour-dusted tan apron, dark brown trousers.
