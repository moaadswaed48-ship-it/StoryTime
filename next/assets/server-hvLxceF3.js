import{l as e,s as t}from"./paths-C-FsCrus.js";import"./api-Dx6jfxoK.js";import{t as n}from"./errors-CKSLpL5g.js";import{n as r,o as i,p as a,r as o,s,t as c}from"./rules-il5zqsOj.js";import{n as l}from"./terms-BCFdZl0E.js";import{a as u,i as d,o as f,s as p}from"./types-BEtdR33g.js";import{t as m}from"./prices-CC1O6QGO.js";import{t as h}from"./validate-Bl_B2Z-N.js";import{n as ee,r as te,t as ne}from"./schema-D2AQyzG_.js";import{o as g}from"./data-DMD_-FdQ.js";var _=`demo@storytime.test`,v=`00000000-0000-4000-8000-00000000de01`,re=`00000000-0000-4000-8000-00000000de02`,ie=`storytime-demo-preview-salt`,ae=`022d23b429d7db991d8505d6dee611fac9b6c1a561569eb2ba3991689d96e235`,oe=[`2-3`,`4-5`,`6-8`];function se(e,t){if(e.users.some(e=>e.email===`demo@storytime.test`||e.id===`00000000-0000-4000-8000-00000000de01`))return!1;let n=new Date(new Date(t).getTime()-6e4).toISOString(),i=r(t,12);e.users.push({id:v,email:_,salt:ie,hash:ae,confirmedAt:t,createdAt:t}),e.profiles[v]={role:`parent`,language:`en`,storyLanguage:null,onboardedAt:t,createdAt:t},e.learners.push({id:re,accountId:v,kind:`child`,name:`Reader`,ageGroup:`4-5`,createdAt:t});for(let t of oe)e.passes.push({id:`00000000-0000-4000-8000-00000000d${t.replace(`-`,``)}0`,accountId:v,orderId:null,ageGroup:t,months:12,startsAt:n,endsAt:i,status:`active`,cancelledAt:null});return!0}var ce=`{
  "id": "a01",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "Count three things, saying one number for each thing.",
  "cast": ["a01-lulu", "a01-baba"],
  "pages": [
    {
      "n": 1,
      "art": "A small playground between two plain blocks of city flats, early summer morning. Low, soft light from the side; long shadows; the sky pale and clear. In the middle stands a little slide with exactly three wide steps (three is the number the whole book counts, so the steps must be easy to count and the same size). Lulu and Baba walk in hand in hand from the side; Lulu leans forward, pulling a little, already looking at the slide. Feeling: a fresh, cool start. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Lulu climbs the three steps, shown side-on so all three steps are visible. Three small ghost-images of Lulu, one on each step, light to full, show the climb (one Lulu for each number; no digits anywhere). The last, solid Lulu sits at the top with her arms up. Baba stands at the bottom, clapping. Feeling: proud, bouncy. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Lulu sliding down, arms up, mouth wide open in a happy shout, her curls and bunches blown back. A small puff of sand where her feet land. Baba crouches at the end of the slide with his arms open, laughing. Feeling: pure joy, motion. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 4,
      "art": "Lulu at the bottom points up at the slide and looks at Baba with a big grin. Baba, tall and long-legged, puts one big foot on the first small step; he looks down at the step as if it were tiny. Feeling: a cheeky invitation; something funny is coming. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Baba sits squeezed at the top of the little slide, folded up, his knees pointing up beside his ears, his hands on his knees, smiling sheepishly. The slide looks very small under him. Lulu, below, covers her mouth with both hands, giggling. Feeling: comedy. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Baba wriggles at the top; nothing moves. Small curved wiggle lines beside him show he is trying. He is laughing, not worried. Lulu looks up at him with her head tilted. Feeling: a tiny problem, played for fun. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 7,
      "art": "Lulu stands on the top step behind Baba and pushes Baba's back with both small hands, cheeks puffed with effort. Baba holds the sides of the slide. Lulu is safely on the wide top step, not leaning over any edge. Feeling: determined, helpful. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Baba whooshing down the slide, arms flung up, legs still folded, a big laugh; a soft puff of sand at the bottom. Lulu at the top with both arms in the air, cheering. Feeling: release, shared laughter. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The walk home along a quiet street between the flats. A low stone wall; on it sit three grey pigeons in a row, spaced apart so each is easy to point at, all the same shape (one repeated silhouette). Lulu walks holding Baba's hand and has just noticed them; she stops and stares. Feeling: a small, quiet discovery. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Close on the wall and the three pigeons. Lulu's small hand and pointing finger come in from the side; the finger is at the third pigeon, and faint dotted arcs show it has touched the air above the first and second too (no digits, no touching the birds). Baba crouches beside her, also pointing. Feeling: counting, concentration. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 11,
      "art": "The three pigeons lift off the wall, wings wide, rising in a gentle curve into the morning sky. Lulu and Baba below, seen from behind, both with their arms up like wings. The wall is empty. Last picture of the book: open, light and happy. Calm area: the plain sky in the upper part, above the birds.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 160,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "10 s. Scene 1, the playground. Wide, still camera on the empty playground between two blocks of flats, early light. Hold 3 s on the empty slide with its three steps, then Lulu and Baba walk in from the side, hand in hand. One thing moves at a time. Keep the lower fifth of the frame calm for captions.",
        "sound": ["early birds, far", "a soft morning breeze", "gentle music: a light plucked tune"],
        "lines": ["f01"]
      },
      {
        "n": 2,
        "page": 1,
        "action": "8 s. Medium shot. Lulu lets go of Baba's hand and points at the slide, bouncing on her toes. Hold 2 s on her face after the line.",
        "sound": ["little footsteps on sand"],
        "lines": ["f02"]
      },
      {
        "n": 3,
        "page": 2,
        "action": "9 s. Side view of the slide. The three steps light up one after another from the bottom, each with a rising note (three notes, no digits). Then hold 2 s.",
        "sound": ["three rising notes on a xylophone"],
        "lines": ["f03"]
      },
      {
        "n": 4,
        "page": 2,
        "action": "10 s. Lulu climbs: one step on each number, each step playing its note again as her foot lands. The camera rises slowly with her. Leave a short beat between the numbers so a child at home can say them first.",
        "sound": ["the three rising notes, in time with the steps"],
        "lines": ["f04"]
      },
      {
        "n": 5,
        "page": 3,
        "action": "8 s. Lulu slides down, arms up; a soft whoosh; a small puff of sand at the bottom. Baba claps.",
        "sound": ["a soft whoosh down", "sand puff", "a happy giggle"],
        "lines": ["f05"]
      },
      {
        "n": 6,
        "page": 3,
        "action": "11 s. Again: climb, three notes, slide, a little quicker this time, the same camera angle as shots 4 and 5 so the pattern is easy to recognise.",
        "sound": ["the three rising notes", "a whoosh", "the tune skips along"],
        "lines": ["f06"]
      },
      {
        "n": 7,
        "page": 4,
        "action": "8 s. Lulu at the bottom turns to Baba and points up the slide with her whole arm. Baba raises his eyebrows, then grins.",
        "sound": ["a playful pluck"],
        "lines": ["f07"]
      },
      {
        "n": 8,
        "page": 4,
        "action": "10 s. Baba climbs the tiny steps, knees high; each step plays the same three notes but lower and slower, like a big friendly tuba (still soft).",
        "sound": ["three low notes, slow", "a small creak of the slide"],
        "lines": ["f08"]
      },
      {
        "n": 9,
        "page": 5,
        "action": "10 s. Baba sits down at the top and folds up, knees rising until they are beside his ears. The camera holds still on the comic shape for 4 s. No words: the picture is the joke.",
        "sound": ["a squeak as he sits", "music pauses"],
        "lines": []
      },
      {
        "n": 10,
        "page": 6,
        "action": "10 s. Baba wriggles left and right; the slide does not let him go. He laughs at himself. Lulu tilts her head.",
        "sound": ["three small squeaks", "Baba's chuckle"],
        "lines": ["f09"]
      },
      {
        "n": 11,
        "page": 7,
        "action": "9 s. Lulu climbs up behind Baba, stands on the wide top step and puts both hands on Baba's back.",
        "sound": ["little footsteps on the steps"],
        "lines": ["f10"]
      },
      {
        "n": 12,
        "page": 7,
        "action": "8 s. Close on Lulu's hands and puffed cheeks. On each number she gives a small push; the third push is the big one.",
        "sound": ["one soft drum tap on each number"],
        "lines": ["f11"]
      },
      {
        "n": 13,
        "page": 8,
        "action": "10 s. Pop: Baba unsticks and whooshes down, arms up, landing softly in the sand. Both laugh. 3 s of laughing with no words after the line.",
        "sound": ["a soft cork-like pop", "a long whoosh", "two laughs together"],
        "lines": ["f12"]
      },
      {
        "n": 14,
        "page": 9,
        "action": "10 s. Scene 2, the way home. The two walk along a quiet street, slow and side-on. The camera finds a low wall with three pigeons on it, sitting still.",
        "sound": ["footsteps", "soft cooing"],
        "lines": ["f13"]
      },
      {
        "n": 15,
        "page": 10,
        "action": "9 s. Lulu points at each pigeon in turn; each pigeon bobs its head once on its number. Short pauses between numbers.",
        "sound": ["one coo on each number"],
        "lines": ["f14"]
      },
      {
        "n": 16,
        "page": 11,
        "action": "10 s. The pigeons lift off one, two, three, each with one flap, and rise in a gentle curve. The music rises softly with them, never loud.",
        "sound": ["three soft wing flaps", "the tune climbs three notes"],
        "lines": ["f15"]
      },
      {
        "n": 17,
        "page": 11,
        "action": "10 s. Closing image. Wide and still: the empty wall, the two small figures walking home hand in hand. Then nothing moves. Hold 6 s while the last note fades, then stop. No autoplay, no next film.",
        "sound": ["the last note of the tune", "far birdsong"],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 8,
    "materials": ["paper-or-plastic-cup", "large-smooth-stone", "box-or-basket"],
    "steps": [
      { "n": 1, "picture": "Three cups stand in a row on the floor; beside them three smooth stones, each clearly bigger than a child's fist. A grown-up and a child sit on the floor facing them.", "loop": false },
      { "n": 2, "picture": "The child drops one stone into the first cup while the grown-up holds up one finger; then the second cup and two fingers; then the third cup and three fingers.", "loop": true },
      { "n": 3, "picture": "The child tips the cups over; the stones roll gently onto a rug. Both smile, ready to start again.", "loop": true },
      { "n": 4, "picture": "Together they put the three stones into a box, one at a time, the grown-up holding up fingers again.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (red list and tube test) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,le=`{
  "id": "a02",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "Name four colours: red, yellow, green and blue.",
  "cast": ["a02-sparrow", "a02-knitter"],
  "pages": [
    {
      "n": 1,
      "art": "A city market at the first light of a cold winter morning. A row of flat market roofs in cool blue-grey; the sky pale, washed with a little pink at the bottom. On the nearest roof, by a chimney pipe, a small sparrow wakes up in a nest and stretches one wing. Below, the stalls are still in shadow; their colours are not lit yet. Feeling: cold, quiet, very early. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Close on the nest: a thin, flat ring of grey twigs and dust, with gaps you can see through. The sparrow sits in it, fluffed up into a round ball, feathers on end, shivering (two or three small shake lines). A single grey wisp blows away in the wind. Feeling: small and cold, a little sorry for her. Calm area: the plain sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 3,
      "art": "The first stall, now lit by the rising sun: a crate of bright yellow lemons, the yellow glowing as the only strong colour in the picture. The sparrow stands on one lemon, beak clamped on its stalk, pulling with her whole body; the lemon does not move. A seller is only a soft shape in the background. Feeling: effort, comedy. Calm area: the shaded awning across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "The second stall: a heap of long green cucumbers, the green the strongest colour. The sparrow sits on one cucumber and shivers, her feathers puffed. A second seller in the background, a soft shape. Feeling: a funny shiver. Calm area: the awning across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "The third stall: a crate of round red tomatoes. The sparrow has just stepped on one; her foot sinks a little into it and she hops back in surprise, wings up. No mess, no burst fruit: just a soft dent. A third seller in the background. Feeling: a surprised giggle. Calm area: the awning across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "The sparrow sits alone on the edge of an empty wooden crate, small in the middle of the picture, fluffed up and still. Behind her, softly out of focus, the three stalls she has visited: a yellow, a green and a red patch of colour, side by side. Feeling: a little sad and cold, but calm. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 7,
      "art": "The very last stall, at the end of the row: piles of soft wool in many colours. An old man (Jiddo Nabil, as on his sheet: flat cap, lavender knitted cardigan, white moustache) sits on a low stool, knitting with two long needles, his eyes kind, a scarf growing in his lap. The sparrow hops towards him along the ground, head tilted. Feeling: warmth, cosiness, curiosity. Calm area: the plain awning across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "At the old man's feet, on the ground, short bits of wool he has trimmed off: one red, one yellow, one green, and one long blue piece, larger than the others and curling. Each bit is clearly separate so a child can point to each colour. The sparrow stands in front of them, eyes wide, beak open. Feeling: discovery, delight. Calm area: the plain ground across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The sparrow flying up from the market to the roof with the red bit of wool in her beak. Below her, a faint dotted path shows the way back down, and at the bottom of the picture the yellow, green and blue bits wait in a row (one trip for each colour). Feeling: busy, purposeful, light. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "The nest on the roof, now round and thick, woven through with red, yellow, green and a long loop of blue. The sun is up; the roof is warm gold. The sparrow sits in the middle of the nest, on the blue, fluffed in a happy way, eyes half closed. Feeling: warm at last, proud. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "A view from the roof edge down to the wool stall: the sparrow on the roof, beak open, singing (three small curved song marks); far below, the old man looks up, smiling, and waves his two knitting needles in the air. Last picture of the book: bright, warm and friendly. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 158,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "10 s. Scene 1, the cold roof. Wide and still: the market roofs in blue-grey dawn light. Hold 3 s, then the camera drifts slowly to the nest by the chimney pipe. The stalls below are grey. Keep the lower fifth calm for captions.",
        "sound": ["a soft winter wind", "a far rooster", "gentle music: a slow, quiet tune on a celesta"],
        "lines": ["f01"]
      },
      {
        "n": 2,
        "page": 1,
        "action": "8 s. The sparrow wakes, stretches one wing, then fluffs up and shivers in three small shakes.",
        "sound": ["a tiny chirp", "three soft shiver rustles"],
        "lines": ["f02"]
      },
      {
        "n": 3,
        "page": 2,
        "action": "9 s. Close on the thin grey nest. The wind lifts one grey wisp out of it and carries it away. Hold 2 s.",
        "sound": ["wind", "one sad low note"],
        "lines": ["f03"]
      },
      {
        "n": 4,
        "page": 3,
        "action": "10 s. Scene 2, the stalls. The sparrow hops down along the gutter to the first stall. As she lands, the morning light reaches the lemons and their yellow wakes up: the first colour in the film.",
        "sound": ["hop, hop, hop: three light taps", "a bright chime as the yellow appears"],
        "lines": ["f04"]
      },
      {
        "n": 5,
        "page": 3,
        "action": "8 s. She pulls a lemon by its stalk; it does not move; she tumbles back onto her tail feathers.",
        "sound": ["a straining squeak", "a soft bump"],
        "lines": ["f05"]
      },
      {
        "n": 6,
        "page": 4,
        "action": "9 s. Hop, hop to the cucumbers; the green wakes up with the light. She sits on one and shivers all over.",
        "sound": ["hop taps", "a chime for the green", "a shiver rustle"],
        "lines": ["f06"]
      },
      {
        "n": 7,
        "page": 5,
        "action": "9 s. Hop, hop to the tomatoes; the red wakes up. She steps on one; it gives softly; she hops back, wings up.",
        "sound": ["hop taps", "a chime for the red", "a soft squish"],
        "lines": ["f07"]
      },
      {
        "n": 8,
        "page": 6,
        "action": "10 s. She sits on the edge of an empty crate. Behind her the three colours glow side by side. Only her breathing feathers move. A breathing moment: 3 s of quiet after the line.",
        "sound": ["the tune slows to a few soft notes"],
        "lines": ["f08"]
      },
      {
        "n": 9,
        "page": 7,
        "action": "9 s. Scene 3, the wool stall. The camera follows her hop, hop along the ground to the end of the row and finds the old man knitting on his stool.",
        "sound": ["hop taps", "a warm hum from the old man"],
        "lines": ["f09"]
      },
      {
        "n": 10,
        "page": 7,
        "action": "9 s. Close on the two needles clicking; the scarf grows a row. He trims a loose end with small scissors and the bit drifts down.",
        "sound": ["needles: tick, tick, tick", "a tiny snip"],
        "lines": ["f10"]
      },
      {
        "n": 11,
        "page": 8,
        "action": "10 s. Three bits of wool drift down one after another, red, yellow, green, each landing on its own beat; the sparrow's head follows each one.",
        "sound": ["three soft landing notes, one for each colour"],
        "lines": ["f11"]
      },
      {
        "n": 12,
        "page": 8,
        "action": "8 s. Last, a long blue piece floats down slowly, curling, and lands in front of her. She goes completely still. Hold 2 s.",
        "sound": ["a long, gentle falling note"],
        "lines": ["f12"]
      },
      {
        "n": 13,
        "page": 9,
        "action": "12 s. Four short trips: up to the roof with red, down; up with yellow, down; up with green; up with the long blue streaming behind her. The same path each time, so the pattern is easy to follow.",
        "sound": ["wing flutters", "the tune skips along, a little faster"],
        "lines": ["f13"]
      },
      {
        "n": 14,
        "page": 10,
        "action": "10 s. The colours weave into the nest one by one, red, yellow, green, blue; the sun reaches the roof and turns it gold. She settles on the blue.",
        "sound": ["a warm chord", "a contented chirp"],
        "lines": ["f14"]
      },
      {
        "n": 15,
        "page": 11,
        "action": "9 s. She lifts her head and sings down from the roof edge.",
        "sound": ["a happy sparrow song"],
        "lines": ["f15"]
      },
      {
        "n": 16,
        "page": 11,
        "action": "9 s. Below, the old man looks up, smiles and waves his two needles in the air.",
        "sound": ["needles tap together once"],
        "lines": ["f16"]
      },
      {
        "n": 17,
        "page": 11,
        "action": "9 s. Closing image. Wide: the bright nest on the sunny roof, the colourful market waking below. Then nothing moves. Hold 6 s while the tune ends, then stop. No autoplay, no next film.",
        "sound": ["the last note of the tune", "soft market murmur, far"],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 8,
    "materials": ["clean-socks-in-pairs", "basket"],
    "steps": [
      { "n": 1, "picture": "A grown-up and a child tip a basket of clean socks onto a rug: socks of four colours, red, yellow, green and blue, all jumbled.", "loop": false },
      { "n": 2, "picture": "The grown-up holds up one red sock; the child searches the pile and finds the red sock that matches.", "loop": true },
      { "n": 3, "picture": "The child lays the two red socks side by side on the floor; the grown-up points at them and says the colour.", "loop": true },
      { "n": 4, "picture": "All the pairs lie in a row; together they put them back in the basket.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (red list and tube test) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,ue=`{
  "id": "a03",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "Say thank you to Mama, and give back by doing a small thing for her.",
  "cast": ["a03-lulu", "a03-mama"],
  "pages": [
    {
      "n": 1,
      "art": "The gate of a city kindergarten on a summer afternoon: warm, golden light, a low fence with a simple painted gate, a shady tree. Mama has just arrived from work, her work bag on her shoulder; she crouches with her arms open. Lulu runs to her from the yard, arms out, her hat missing, one shoelace undone. One or two other children and a teacher are soft background shapes. Feeling: the joy of being fetched. Calm area: the sky and the tree's shade across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Mama holds up Lulu's small sun hat (yellow), which she has found on the grass by the gate, and puts it on Lulu's head. Lulu looks up at her, smiling. Feeling: being looked after. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Mama kneels and ties Lulu's shoelace in a bow; Lulu holds on to Mama's shoulder with one hand and watches the bow. Close enough to see the bow being made. Feeling: patient, close. Calm area: the plain wall behind them, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Mama holds a water bottle and Lulu drinks from it, both hands round the bottle, eyes closed with pleasure. The heat of the afternoon shows in the bright light. Feeling: relief, care. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 5,
      "art": "The walk home along a city pavement. Mama carries everything: Lulu's small scooter under one arm, her own work bag on her shoulder, and Lulu's big painting (a big yellow sun and two figures, shown from the back so it reads as a picture, with no words) held in her other hand. Her arms are clearly full. Lulu walks beside her with empty hands, looking up. Feeling: busy, a little comic, not stressful. Calm area: the sky above the flats, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "At the door of their block of flats. Mama's keys slip out of her full hand and fall towards the ground (small motion lines). Mama's mouth is an O; she cannot bend down. Lulu's eyes follow the keys. Feeling: a small problem. Calm area: the plain door and wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Lulu crouches, picks up the keys and holds them up high to Mama with both hands, beaming. Mama bends a little so Lulu can reach. Feeling: pride, the turn of the story: now Lulu helps. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Inside the flat, by the door. Mama has put the scooter and bag down. Lulu holds out her big painting to Mama with both arms, facing her: now we see the painting's front, a big yellow sun and two smiling figures, one big and one small (no words, no letters). Mama's hands are on her cheeks in delight. Feeling: giving a present. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Mama sits on a sofa, shoes off, tired and smiling. Lulu walks towards her carrying a pair of soft slippers in both hands, very carefully, tongue out with concentration. Feeling: tender, a child taking care of her mother. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Mama, in her slippers, opens her arms wide and Lulu runs into a big hug; both have their eyes closed. On the wall behind them, Lulu's sun painting is now hung up. Last picture of the book: warm and still. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 151,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "11 s. Scene 1, the gate. Wide, still: the kindergarten gate in warm afternoon light; a leaf shadow moves on the path. Hold 3 s, then Mama walks in from the side and stops at the gate. Keep the lower fifth calm for captions.",
        "sound": ["far children's voices, soft", "a bird", "gentle music: a light tune on a ukulele"],
        "lines": ["f01"]
      },
      {
        "n": 2,
        "page": 1,
        "action": "9 s. Lulu sees Mama, runs across the yard and into her arms. Mama lifts her for a moment and sets her down.",
        "sound": ["quick little footsteps", "a happy squeal"],
        "lines": ["f02"]
      },
      {
        "n": 3,
        "page": 2,
        "action": "9 s. Mama picks up the yellow hat from the grass and puts it on Lulu's head. Lulu says the refrain; a small two-note chime marks it (the 'thank you' tune that returns each time).",
        "sound": ["the two-note thank-you chime"],
        "lines": ["f03", "f04"]
      },
      {
        "n": 4,
        "page": 3,
        "action": "9 s. Close on the shoe: Mama's fingers make a bow, slowly. Lulu's refrain and the same two-note chime.",
        "sound": ["the two-note thank-you chime"],
        "lines": ["f05"]
      },
      {
        "n": 5,
        "page": 4,
        "action": "9 s. Lulu drinks from the water bottle, then breathes out, 'ahh'. The refrain and the chime again.",
        "sound": ["three soft gulps", "the two-note thank-you chime"],
        "lines": ["f06"]
      },
      {
        "n": 6,
        "page": 5,
        "action": "10 s. Scene 2, the walk home. One thing at a time: Mama tucks the scooter under her arm; then the bag goes on her shoulder; then she takes the painting. Each thing lands with a soft, slightly lower note.",
        "sound": ["three notes, each lower and heavier, playful"],
        "lines": ["f07"]
      },
      {
        "n": 7,
        "page": 5,
        "action": "8 s. Side view: Mama walks along the pavement, arms full, a little wobble; Lulu skips beside her.",
        "sound": ["footsteps", "the tune, a bit wobbly"],
        "lines": ["f08"]
      },
      {
        "n": 8,
        "page": 6,
        "action": "9 s. At the door. The keys slip from Mama's fingers and fall in slow motion, turning once. They land softly.",
        "sound": ["a clink of keys on stone, soft, never sharp"],
        "lines": []
      },
      {
        "n": 9,
        "page": 6,
        "action": "8 s. A breathing moment with no words: Mama looks at the keys, then at her full arms; Lulu looks at the keys, then up at Mama. Hold.",
        "sound": ["the music pauses on one note"],
        "lines": []
      },
      {
        "n": 10,
        "page": 7,
        "action": "9 s. Lulu's small hand reaches in, picks up the keys and lifts them high with both hands. A new chime: the same two notes, but rising (the 'here you are' tune).",
        "sound": ["a jingle of keys", "the rising here-you-are chime"],
        "lines": ["f09"]
      },
      {
        "n": 11,
        "page": 7,
        "action": "8 s. Mama bends; Lulu drops the keys into Mama's fingers; the door opens.",
        "sound": ["the door opens with a soft click"],
        "lines": []
      },
      {
        "n": 12,
        "page": 8,
        "action": "10 s. Scene 3, home. Inside, Lulu turns the painting round and holds it up: the big sun. Mama's hands go to her cheeks.",
        "sound": ["the rising here-you-are chime", "a happy 'oh!' from Mama, no words"],
        "lines": ["f10"]
      },
      {
        "n": 13,
        "page": 9,
        "action": "10 s. Mama sits on the sofa and slips off her shoes. Lulu trots off and comes back carrying the slippers in both hands, very carefully.",
        "sound": ["little footsteps away and back", "the rising here-you-are chime"],
        "lines": ["f11"]
      },
      {
        "n": 14,
        "page": 10,
        "action": "10 s. Mama puts on the slippers and opens her arms. She says the thank-you line to the same two-note tune Lulu used.",
        "sound": ["the two-note thank-you chime, warmer"],
        "lines": ["f12"]
      },
      {
        "n": 15,
        "page": 10,
        "action": "10 s. The hug. The camera pushes in slowly; the tune plays both chimes together, softly.",
        "sound": ["the tune, both chimes together"],
        "lines": ["f13"]
      },
      {
        "n": 16,
        "page": 10,
        "action": "12 s. Closing image. The camera drifts up from the hug to the sun painting hanging on the wall above them. Then nothing moves. Hold 6 s while the music ends, then stop. No autoplay, no next film.",
        "sound": ["the last note of the tune"],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 8,
    "materials": ["cushion", "plastic-cup"],
    "steps": [
      { "n": 1, "picture": "A child picks up a cushion from the sofa, holding it in front of her with both arms.", "loop": false },
      { "n": 2, "picture": "The child walks a few steps to a grown-up and holds the cushion out with both hands, saying the giving words (a small speech bubble with a gift-shape, no letters).", "loop": true },
      { "n": 3, "picture": "The grown-up takes the cushion with both hands and smiles, saying thank you (a speech bubble with a heart-shape, no letters).", "loop": true },
      { "n": 4, "picture": "They swap: the grown-up holds out an empty plastic cup to the child, who reaches for it.", "loop": true }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (red list and tube test) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,de=`{
  "id": "a04",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "Slow down and hold hands to walk at an older person's pace.",
  "cast": ["a04-sami", "a04-grandpa"],
  "pages": [
    {
      "n": 1,
      "art": "Spring morning at the foot of a green hill made of three soft layered bands of green, lighter towards the top. Low, warm sunlight from the side; long soft shadows. At the very top, a small patch of red (the anemones, far away). Grandpa stands at the bottom, stick in his left hand, right arm raised, pointing up the hill. Sami stands beside him, looking up where he points, mouth a little open. Feeling: a promise, a little wonder. Calm area: the pale sky band across the whole top quarter, so the words can sit top left or top right.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Sami running up the slope, mid-stride, both feet off the ground, arms out, joyful. Grandpa small and still at the bottom edge of the picture. A few grass blades bend where Sami has passed. Same morning light. Feeling: pure speed and fun. Calm area: the sky band across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 3,
      "art": "Sami has stopped halfway up, on a little bump of the hill, turned round, one hand shading his eyes, looking back down. Far below, very small, Grandpa walks with his stick. The child reading can point to him: he must be easy to find (his rust jumper against the green). Feeling: a small surprise, a first moment of noticing. Calm area: the sky band across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 4,
      "art": "Closer on Grandpa coming up the slope: one foot forward, stick planted on a flat stone, a small puff of dust where the stick touches. He smiles up the hill and lifts his free hand in a little wave. Up the hill, small, Sami has his hands cupped round his mouth, calling. Feeling: warm, patient, unhurried. Calm area: the grass across the bottom quarter, kept plain.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Sami has run back down and puts his small hand into Grandpa's big hand. The joined hands are the centre of the picture, a little larger than life. Grandpa bends slightly towards him; both smile. Feeling: the turn of the story; tenderness. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "The two walk slowly uphill, hand in hand, seen from the side, the same small size as each other in the frame's lower half. A yellow butterfly flutters at Sami's eye level, just in front of his nose; Sami stops to look at it, Grandpa stops with him. Feeling: discovery; the world opens up when you go slowly. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Close-up at ground level: one big green leaf, and on it a red ladybird with black spots. Behind it, out of focus and large, the two faces bending down to look: Grandpa's glasses, Sami's wide eyes. Nobody touches the ladybird. Feeling: hush, wonder. Calm area: the plain soft background across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 8,
      "art": "A single red anemone at the edge of the path with a round, fuzzy bee in its middle. Sami crouches at a careful distance with his hands on his knees, giggling; Grandpa stands just behind, leaning on his stick, smiling down at Sami. Feeling: playful. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 9,
      "art": "The top of the hill: the whole hilltop is red with anemones, one simple flower shape repeated many times in two or three reds. Sami and Grandpa have just arrived, still hand in hand, seen from behind and a little to the side so the red field fills the picture. Sami's free arm is flung wide. Feeling: joy, a big reveal. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "A big, flat, sun-warmed rock among the red flowers. Grandpa sits on it with his stick leaning beside him, eyes half-closed, breathing out. Sami sits close against his arm, legs dangling, copying him. Feeling: rest, contentment. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Close on two hands resting side by side on the warm rock: Grandpa's big, wrinkled hand and Sami's small one. The red ladybird walks from Grandpa's hand onto Sami's, along the two fingers that touch. In the soft background, red flowers. Last picture of the book: still and warm. Calm area: the sky and blurred flowers across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 160,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "10 s. Scene 1, the foot of the hill. Wide, still camera on the layered green hill in morning light; the red patch at the top. Hold 3 s on the empty hill, then Grandpa and Sami walk in slowly from the side and stop at the bottom. Only one thing moves at a time: first the light brightens, then the two walk in. Keep the lower fifth of the frame calm for captions.",
        "sound": ["morning birdsong, far", "soft wind in grass", "gentle music: a slow walking tune on a plucked string"],
        "lines": ["f01"]
      },
      {
        "n": 2,
        "page": 1,
        "action": "8 s. Medium shot. Grandpa lifts his arm and points up the hill; Sami's head turns slowly to follow. Hold 2 s after the line on Sami's open mouth.",
        "sound": ["a single bird call"],
        "lines": ["f02"]
      },
      {
        "n": 3,
        "page": 2,
        "action": "7 s. Sami bursts off up the slope. The camera pans fast to keep up with him, the only fast move in the film so far. Grandpa stays still at the frame's edge.",
        "sound": ["quick little footsteps on grass", "a soft whoosh", "the music speeds up and skips"],
        "lines": ["f03"]
      },
      {
        "n": 4,
        "page": 2,
        "action": "8 s. Side view, low: Sami's legs pump across the grass, blades flicking; the hill slides past behind him. The line falls on three footfall beats; 2 s of running with no words after it.",
        "sound": ["footsteps in rhythm", "Sami's happy breathing"],
        "lines": ["f04"]
      },
      {
        "n": 5,
        "page": 3,
        "action": "9 s. Scene 2, two speeds. Sami stops dead on a bump and turns round. The camera stops with him. Music drops to one held note. Hold 2 s of stillness before his line and 2 s after it.",
        "sound": ["footsteps stop", "wind", "one held note"],
        "lines": ["f05"]
      },
      {
        "n": 6,
        "page": 3,
        "action": "10 s. The frame splits in two, top and bottom: above, Sami small and still on the slope; below, Grandpa far down, stepping slowly, stick, step, stick, step. Each stick tap lands on a clear beat. The halves join again at the end.",
        "sound": ["stick tap on stone", "slow footstep on grass", "stick tap"],
        "lines": ["f06"]
      },
      {
        "n": 7,
        "page": 4,
        "action": "8 s. Sami cups his hands round his mouth and calls down the hill. Cut to Grandpa looking up, smiling, lifting his free hand in a wave.",
        "sound": ["a small echo on the call"],
        "lines": ["f07"]
      },
      {
        "n": 8,
        "page": 4,
        "action": "10 s. Close on Grandpa's feet and stick: step... tap... step... tap. Slow, even, untroubled. The line is spoken on the steps themselves; leave one full step and tap with no words before and after.",
        "sound": ["footstep", "stick tap", "footstep", "stick tap"],
        "lines": ["f08"]
      },
      {
        "n": 9,
        "page": 5,
        "action": "8 s. Sami runs back down the hill to Grandpa and puts his hand into Grandpa's hand. Push in slowly on the joined hands and hold 2 s on them in silence before the line.",
        "sound": ["footsteps downhill", "the music returns, warm and slow"],
        "lines": ["f09"]
      },
      {
        "n": 10,
        "page": 5,
        "action": "10 s. Scene 3, slow together. Wide, side-on: the two walk uphill hand in hand. From now on the camera moves only as fast as they walk. The line falls on three slow steps; 3 s of walking with no words after.",
        "sound": ["two sets of slow footsteps", "stick tap on every second step", "the walking tune"],
        "lines": ["f10"]
      },
      {
        "n": 11,
        "page": 6,
        "action": "10 s. Because the camera is slow, something appears: a yellow butterfly lifts out of the grass and flutters beside Sami's face. Sami stops; Grandpa stops. Only the butterfly moves. Hold 2 s on Sami's face after the line.",
        "sound": ["a soft flutter", "a light chime"],
        "lines": ["f11"]
      },
      {
        "n": 12,
        "page": 7,
        "action": "10 s. Low close-up on a leaf: a ladybird walks across it, slowly. The two faces lean in, out of focus behind it. No one touches it. Whispered line, then 3 s of the ladybird walking.",
        "sound": ["a tiny tick of ladybird feet (very soft)", "birdsong far away"],
        "lines": ["f12"]
      },
      {
        "n": 13,
        "page": 8,
        "action": "9 s. A bee bumbles into a red flower and wiggles inside it; Sami giggles at a careful distance. The line plays with the buzz.",
        "sound": ["a bee buzzing", "Sami's giggle"],
        "lines": ["f13"]
      },
      {
        "n": 14,
        "page": 9,
        "action": "11 s. Scene 4, the top. The camera rises slowly behind the two as they reach the top, and the whole hilltop of red anemones fills the frame (one flower shape, repeated, swaying a little in the wind). Music opens up softly. 2 s of the red field before the line.",
        "sound": ["wind in flowers", "the music swells, gently, never loud"],
        "lines": ["f14"]
      },
      {
        "n": 15,
        "page": 10,
        "action": "10 s. They sit down on a big warm rock. Grandpa breathes out; Sami leans on his arm and breathes out too, copying him. Hold still 3 s after the line.",
        "sound": ["a long, happy sigh", "bees far off"],
        "lines": ["f15"]
      },
      {
        "n": 16,
        "page": 11,
        "action": "12 s. Close on the two hands on the rock. The ladybird walks off Grandpa's hand and onto Sami's. Grandpa says the first half of the refrain, Sami finishes it. Then 3 s of silence with only the ladybird moving.",
        "sound": ["the walking tune, very soft, on a single string"],
        "lines": ["f16", "f17"]
      },
      {
        "n": 17,
        "page": 11,
        "action": "10 s. Closing image. Wide: the two small figures on the red hilltop, side by side; the ladybird opens its wings and flies off. Then nothing moves. Hold the still picture 6 s while the music ends, then stop. No autoplay, no next film.",
        "sound": ["the last note of the tune", "birdsong"],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": ["paper-plate"],
    "steps": [
      { "n": 1, "picture": "A grown-up's hands tear the middle out of a paper plate; the child watches, holding the plate's edge. The torn-out middle goes into a bin.", "loop": true },
      { "n": 2, "picture": "Grown-up and child walk slowly outside, hand in hand, the child holding the paper ring.", "loop": false },
      { "n": 3, "picture": "They stop. The child holds the ring up in front of a flower, like a window. Only the flower is inside the ring.", "loop": true },
      { "n": 4, "picture": "The child points into the ring and names what is there; the grown-up crouches beside them. Inside the ring: an ant on a stone (looked at, not touched).", "loop": false },
      { "n": 5, "picture": "Back inside: the child washes hands at a sink with soap, the grown-up beside them.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (red list and tube test) and section 4 (activity limits), 22 Nov 2026"
  }
}
`,fe=`{
  "id": "a05",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "Name and point to six body parts: head, ears, nose, back, knees and feet.",
  "cast": ["a05-little-camel", "a05-mother-camel"],
  "pages": [
    {
      "n": 1,
      "art": "The desert at midday in autumn: low dunes as three soft flat bands of sand colour, a big pale sky, one large flat-topped rock on the right with a pool of shade beside it. Little Camel stands in the open, Mother Camel a little behind him. A warm wind blows from the side: the sand lifts in long, flat ribbons (drawn as a few simple wavy bands, not a storm). A small lizard sits on the rock. Feeling: warm, breezy, playful; nothing scary. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Little Camel shaking his head hard: his head is shown in three soft positions (left, middle, right) with sand flying off it in small dots. His eyes are squeezed shut. His head is the clear centre of the picture, so a child can point to it. Feeling: silly fun. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Close on Little Camel's head: his two small round ears flap fast (motion lines), sand puffing out of them. His mouth is open in a laugh. The ears are the clear centre of the picture. Feeling: tickly, funny. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Close on Little Camel's long soft nose and big lips, a few grains of sand on the tip; his eyes are crossed, looking at his own nose, and his head is tipped back, about to sneeze. Feeling: comic suspense. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 5,
      "art": "Little Camel from the side, wiggling his back and his one hump like a wave; sand slides off his back in small streams. His tail swishes. His back is the clear centre of the picture. Feeling: a wiggly dance. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Little Camel bending and straightening his long legs; his big knobbly knees (rounded bumps, a slightly darker colour) knock together, and sand falls off them. The knees are the clear centre of the picture. Feeling: clumsy and funny. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Little Camel stomping his four big, flat, round feet on the sand; little puffs of sand rise round each foot. Seen low, from the ground, so the feet are big in the picture. Feeling: proud stomping. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Little Camel doing everything at once: head shaking, ears flapping, back wiggling, knees bent, one foot up; sand flies off him in all directions in small dots. On the rock, the small lizard laughs, holding its tummy, its tail curled. Little Camel is laughing too. Feeling: the funniest picture in the book, shared laughter, nobody teased. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Mother Camel has knelt down on the sand beside Little Camel, her long legs folded under her. She turns her long neck and blows gently on him: a soft curling breath line, and the last grains of sand drift off his back. Little Camel stands still with his eyes closed, enjoying it. Feeling: calm, tender. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Little Camel stands clean and proud, seen side-on so all six body parts are clear and easy to point to: head, ears, nose, back, knees, feet. A few last grains float away into the sky. Mother Camel smiles behind him. Feeling: clean, light, pleased. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "In the cool shade of the big rock, Mother Camel lies with her legs folded; Little Camel lies against her, his head tucked under her neck. The wind has stopped; the sand bands are still. The lizard sleeps on top of the rock. Last picture of the book: still, warm, restful. Calm area: the plain sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 155,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "12 s. Scene 1, the wind. Wide and still: the desert bands at midday, the big rock, the two camels small in the open. Hold 3 s, then the warm wind begins: the sand ribbons start to drift. Keep the lower fifth calm for captions.",
        "sound": ["a soft warm wind", "gentle music: a light tune on a hand drum and a reed flute"],
        "lines": ["f01"]
      },
      {
        "n": 2,
        "page": 1,
        "action": "8 s. A friendly gust: the sand ribbons sweep over Little Camel; he squeezes his eyes shut. Never a storm: slow, soft movement.",
        "sound": ["a soft whoosh", "a little 'oh!' from Little Camel, no words"],
        "lines": ["f02"]
      },
      {
        "n": 3,
        "page": 2,
        "action": "9 s. Scene 2, shake it off. Close on his head with sand on it: the narrator names the part, a short pause, then he shakes it. Each body part in this scene gets the same pattern: name, pause, move.",
        "sound": ["a light chime as the part is named", "a rattle of sand"],
        "lines": ["f03", "f04"]
      },
      {
        "n": 4,
        "page": 3,
        "action": "9 s. The ears: name, pause, flap. Sand puffs out of them.",
        "sound": ["the chime", "a fluttery flap"],
        "lines": ["f05", "f06"]
      },
      {
        "n": 5,
        "page": 4,
        "action": "11 s. The nose: name, pause, then the build-up, his head tipping back twice, and a soft comic sneeze in slow motion. The sneeze is gentle, never a loud bang.",
        "sound": ["the chime", "two little breaths in", "a soft sneeze"],
        "lines": ["f07", "f08"]
      },
      {
        "n": 6,
        "page": 5,
        "action": "9 s. The back: name, pause, wiggle. His hump rolls like a wave and the sand slides off.",
        "sound": ["the chime", "a sliding shush of sand"],
        "lines": ["f09", "f10"]
      },
      {
        "n": 7,
        "page": 6,
        "action": "9 s. The knees: name, pause, bend; the knees knock together twice.",
        "sound": ["the chime", "two soft wooden knocks"],
        "lines": ["f11", "f12"]
      },
      {
        "n": 8,
        "page": 7,
        "action": "9 s. The feet: name, pause, stomp; little puffs of sand rise round each foot.",
        "sound": ["the chime", "two soft thuds"],
        "lines": ["f13", "f14"]
      },
      {
        "n": 9,
        "page": 8,
        "action": "10 s. All the moves in a row, quick and funny, in the same order as before, so the child can do them along.",
        "sound": ["each move's sound in turn", "the tune speeds up"],
        "lines": ["f15"]
      },
      {
        "n": 10,
        "page": 8,
        "action": "9 s. A breathing moment with no words: the lizard on the rock laughs, holding its tummy; Little Camel looks at it and laughs too.",
        "sound": ["a tiny lizard giggle", "Little Camel's giggle"],
        "lines": []
      },
      {
        "n": 11,
        "page": 9,
        "action": "10 s. Scene 3, Mother Camel. She folds her legs and kneels down slowly beside him, the slowest move in the film.",
        "sound": ["the music slows down", "a soft settling of sand"],
        "lines": ["f16"]
      },
      {
        "n": 12,
        "page": 9,
        "action": "9 s. She blows gently; the last sand drifts off his back in a soft stream. He closes his eyes.",
        "sound": ["a long soft breath"],
        "lines": ["f17"]
      },
      {
        "n": 13,
        "page": 10,
        "action": "12 s. The camera travels slowly along Little Camel from head to feet; each body part glows softly as it is named, with a chime, and a short pause after each so a child at home can point to their own.",
        "sound": ["six soft chimes, one per body part"],
        "lines": ["f18"]
      },
      {
        "n": 14,
        "page": 10,
        "action": "7 s. Little Camel bounces once, clean and happy.",
        "sound": ["a bright little hop"],
        "lines": ["f19"]
      },
      {
        "n": 15,
        "page": 11,
        "action": "10 s. Scene 4, rest. They lie down in the shade of the rock; he tucks his head under her neck. The wind stops.",
        "sound": ["the wind fades", "the tune, very soft"],
        "lines": ["f20"]
      },
      {
        "n": 16,
        "page": 11,
        "action": "12 s. Closing image. Wide: the two camels in the shade, the lizard asleep on the rock. Then nothing moves. Hold 6 s while the music ends, then stop. No autoplay, no next film.",
        "sound": ["the last note of the tune"],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 8,
    "materials": ["small-square-scarf-or-hand-towel"],
    "steps": [
      { "n": 1, "picture": "A grown-up and a child sit facing each other on the floor. The child lays a small square scarf on their own knee; the grown-up has a scarf on their knee too.", "loop": true },
      { "n": 2, "picture": "The child puts the scarf on top of their head, with the face uncovered; the grown-up does the same.", "loop": true },
      { "n": 3, "picture": "The child lays the scarf over one foot; the grown-up points at the foot.", "loop": true },
      { "n": 4, "picture": "Roles swapped: the child points at the grown-up's knee, and the grown-up puts the scarf there, smiling.", "loop": true }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (red list and tube test) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,pe=`{
  "id": "a06",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "Brush the top teeth and the bottom teeth as part of going to bed.",
  "cast": ["a06-little-hippo", "a06-papa-hippo"],
  "pages": [
    {
      "n": 1,
      "art": "A wide, slow river at dusk in autumn, drawn as flat layered bands: dark green banks, reeds as repeated simple blades, the water in three calm bands of blue-grey. The sky goes from soft orange at the bottom to deep blue at the top, with a first small star. Papa Hippo and Little Hippo stand in the shallows, only their backs, ears and eyes above the water line. Feeling: the day winding down, peaceful. Calm area: the deep blue sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Papa Hippo, standing on the muddy bank, opens his mouth enormously wide (a big round pink cave with a few square teeth), eyes crinkled with fun. Little Hippo looks up at him from beside his front leg. Feeling: a big, playful announcement. Calm area: the dusk sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Little Hippo opens her mouth only a little: a small, shy oval showing two little teeth. She glances sideways at Papa. Close on her face. Feeling: shy, a little hesitant, sweet. Calm area: the plain sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 4,
      "art": "The two toothbrushes side by side, held up by their owners: Papa's is enormous, with a long handle and a huge block of bristles; Little Hippo's is tiny in her hand. Both hippos look at the brushes and smile. A big-and-small picture a child can point to. Feeling: comedy of size. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Little Hippo and Papa brushing side by side, mirror-like. Two small panels in one picture: on the left, both brush their top teeth (brushes up high, small arrows of up-and-down motion); on the right, both brush their bottom teeth. Foam is a few soft white bubbles. Feeling: rhythm, doing it together. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Little Hippo giggling with the tiny brush in her mouth, eyes squeezed shut, shoulders up, a few bubbles floating up. Papa looks at her fondly, his own brush paused. Feeling: ticklish giggles. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 7,
      "art": "Little Hippo opening her mouth wider in three steps, shown as three soft overlapping outlines of her open mouth, each bigger than the last. Papa demonstrates with his own wide mouth beside her. The moon is now rising behind them. Feeling: stretching, building up. Calm area: the night sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Little Hippo in the middle of a huge yawn: mouth fully open, eyes closed, her little arms stretched up. A few reeds bend as if blown by the yawn. Feeling: big, funny, sleepy. Calm area: the night sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Papa Hippo yawning an even bigger yawn, so big that his head tips back and his whole body leans; Little Hippo, beside him, covers her mouth and laughs. Feeling: the funniest moment, warm laughter. Calm area: the night sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Rinsing at the water's edge: Little Hippo swishes water in her cheeks (puffed, round), Papa spits a small arc of water into the river, and a little splash rises where it lands. Both brushes rest on a flat rock. Feeling: playful, nearly done. Calm area: the night sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Night: a round moon over the river, its light a soft stripe on the water. Papa Hippo lies on the bank; Little Hippo leans against his big warm side, eyes almost closed, a small clean smile. Papa smiles a clean smile too. Last picture of the book: calm, sleepy, safe. Calm area: the night sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 151,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "11 s. Scene 1, dusk. Wide and still on the river bands. Over 8 s the sky colour slides from orange to deep blue and the first star appears. The two hippos are small in the shallows. Keep the lower fifth calm for captions.",
        "sound": ["soft river water", "crickets starting", "gentle music: a slow lullaby on a marimba"],
        "lines": ["f01"]
      },
      {
        "n": 2,
        "page": 1,
        "action": "8 s. The two hippos wade out onto the bank, slowly, Papa first. One thing moves at a time.",
        "sound": ["slow, heavy, friendly footsteps in mud"],
        "lines": ["f02"]
      },
      {
        "n": 3,
        "page": 2,
        "action": "9 s. Scene 2, brushing. Papa opens his mouth enormously wide, holds it 1 s, then makes his announcement.",
        "sound": ["a low, funny 'boing' as his mouth opens"],
        "lines": ["f03"]
      },
      {
        "n": 4,
        "page": 3,
        "action": "8 s. Close on Little Hippo opening her mouth just a little.",
        "sound": ["a tiny 'pip' as her mouth opens"],
        "lines": ["f04"]
      },
      {
        "n": 5,
        "page": 4,
        "action": "10 s. The two brushes appear: Papa's slides in from one side, huge; Little Hippo's pops up small from the other. Hold 2 s on the pair.",
        "sound": ["a deep note for the big brush", "a high note for the small one"],
        "lines": ["f05"]
      },
      {
        "n": 6,
        "page": 5,
        "action": "10 s. Side by side, they brush their top teeth in rhythm, Papa saying the line, Little Hippo echoing it. The brushing moves on the beat.",
        "sound": ["soft brushing swish on each beat", "the lullaby tune, a little perkier"],
        "lines": ["f06", "f07"]
      },
      {
        "n": 7,
        "page": 5,
        "action": "10 s. The same for the bottom teeth: line, echo, brushing on the beat.",
        "sound": ["soft brushing swish on each beat"],
        "lines": ["f08", "f09"]
      },
      {
        "n": 8,
        "page": 6,
        "action": "8 s. Little Hippo giggles; three bubbles float up from her mouth and pop softly.",
        "sound": ["a giggle", "three tiny bubble pops"],
        "lines": ["f10"]
      },
      {
        "n": 9,
        "page": 7,
        "action": "9 s. Scene 3, the yawn. Papa shows her: he opens wide. Little Hippo begins to open hers.",
        "sound": ["the music slows"],
        "lines": ["f11"]
      },
      {
        "n": 10,
        "page": 7,
        "action": "8 s. Her mouth opens wider in three slow steps; the moon rises behind them, one step for each.",
        "sound": ["three rising notes"],
        "lines": ["f12"]
      },
      {
        "n": 11,
        "page": 8,
        "action": "10 s. The biggest yawn: her arms stretch up; the reeds bend gently; hold 2 s on her open mouth, then she blinks.",
        "sound": ["a long sleepy yawn", "reeds rustling"],
        "lines": ["f13"]
      },
      {
        "n": 12,
        "page": 9,
        "action": "10 s. Papa yawns an even bigger yawn; his head tips back; Little Hippo laughs. Comic, slow, never loud.",
        "sound": ["a very long, deep yawn", "a giggle"],
        "lines": ["f14"]
      },
      {
        "n": 13,
        "page": 10,
        "action": "10 s. Rinsing: swish in the cheeks, a small spit into the river, a little splash, each on its own beat.",
        "sound": ["swish", "a soft 'ptoo'", "a small splash"],
        "lines": ["f15"]
      },
      {
        "n": 14,
        "page": 11,
        "action": "10 s. Scene 4, goodnight. They lie down on the bank; both smile, clean teeth showing. The moon lights them.",
        "sound": ["crickets", "the lullaby, very soft"],
        "lines": ["f16"]
      },
      {
        "n": 15,
        "page": 11,
        "action": "9 s. Little Hippo leans against Papa's side; her eyes close slowly.",
        "sound": ["a small sigh"],
        "lines": ["f17"]
      },
      {
        "n": 16,
        "page": 11,
        "action": "11 s. Closing image. Wide: the moonlit river, two sleeping hippos on the bank. Then nothing moves. Hold 6 s while the lullaby ends, then stop. No autoplay, no next film.",
        "sound": ["the last note of the lullaby", "river water"],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 5,
    "materials": ["own-toothbrush-each", "toothpaste-as-advised", "mirror"],
    "steps": [
      { "n": 1, "picture": "A grown-up and a child stand side by side in front of a bathroom mirror, each holding their own toothbrush.", "loop": false },
      { "n": 2, "picture": "Both brush their top teeth, mouths open, musical notes floating between them (they are singing).", "loop": true },
      { "n": 3, "picture": "Both brush their bottom teeth, still singing (musical notes).", "loop": true },
      { "n": 4, "picture": "The song is over: the child spits into the sink and both show big clean smiles in the mirror.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (red list and tube test) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,me=`{
  "id": "a07",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "Let a cuddle and a favourite soft toy calm a scared feeling.",
  "cast": ["a07-lulu", "a07-teta"],
  "pages": [
    {
      "n": 1,
      "art": "Inside Teta's village house on a winter night: a small bedroom with a wooden bed under a thick, patterned blanket, a window with a curtain half open, the room lit only by a faint blue night light from the window. Lulu sleeps on her side with her toy lamb (soft cream wool, pale pink ears, a little worn) tucked under her chin. Feeling: safe, quiet, cosy. Calm area: the plain dark wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Close on the window: rain runs down the glass in a few simple straight streaks and round drops; outside, the dark shapes of a village roof and a tree. On the sill, a small potted plant. Feeling: gentle rhythm, nothing scary yet. Calm area: the dark sky in the window's top part.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 3,
      "art": "The same room, lit for a moment by a soft white glow from the window (the lightning seen only as light, never as a jagged bolt). The curtain moves a little. Lulu is still asleep but her eyebrows have jumped. Feeling: a sudden big noise, shown softly. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Lulu sitting up in bed, eyes wide and round, holding her lamb tight against her chest with both arms. The blanket is pushed down. Her face is worried but not crying. Feeling: startled, a little scared. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Teta in the doorway in a long dressing gown, carrying a small lamp with a warm yellow glow; the warm light spreads into the blue room. In a second, smaller moment beside it, she sits on the bed and holds Lulu close, her cheek on Lulu's hair. Feeling: warmth arriving, safety. Calm area: the wall above the door, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Another soft glow at the window. Lulu squeezes her lamb, eyes shut tight; Teta's arm is round her, Teta's face calm and smiling. The lamp glows on the bedside table. Feeling: the scared moment, held safely. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Teta and Lulu breathing together: two small curls of breath drawn above them going in, then out. The lamb lies on Lulu's chest and rises with her breath (two soft outlines show it up and down). Feeling: slowing down, calm coming. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "The window again: a much fainter glow, far away behind the hills. Lulu, in Teta's arms, only looks towards it; her shoulders are down now. Feeling: the storm moving away. Calm area: the dark sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 9,
      "art": "Only rain: the window with gentle streaks, the warm lamp glow inside reflected on the glass. Lulu lies back down on the pillow with her lamb; Teta sits beside her on the bed. Feeling: quiet returning. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Close on the blanket: Teta's wrinkled fingers tap on it in time with the rain, and Lulu's small fingers tap beside them. The lamb is tucked under Lulu's arm. Feeling: playful, rhythmic, together. Calm area: the plain pillow and wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Lulu asleep, the lamb under her chin as on the first page; Teta's hand rests on the blanket; the lamp turned down to a small warm glow; the rain on the window is just a few drops. Last picture of the book: still, warm and safe. Calm area: the dark wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 157,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "11 s. Scene 1, the rainy night. Wide and still on the village house at night, the window faintly lit, rain falling in soft straight lines. Hold 3 s, then the camera drifts slowly towards the window. Keep the lower fifth calm for captions.",
        "sound": ["soft steady rain", "gentle music: a slow lullaby on a music box"],
        "lines": ["f01"]
      },
      {
        "n": 2,
        "page": 1,
        "action": "9 s. Inside: Lulu asleep with her lamb under her chin. Only her breathing moves.",
        "sound": ["rain, a little quieter inside", "the lullaby"],
        "lines": ["f02"]
      },
      {
        "n": 3,
        "page": 2,
        "action": "10 s. Close on the window: drops run down the glass in a slow, even rhythm, one tap per drop.",
        "sound": ["three clear soft taps on the glass"],
        "lines": ["f03"]
      },
      {
        "n": 4,
        "page": 3,
        "action": "10 s. Scene 2, the boom. First a soft white glow fills the window (the warning), then 1 s later a low, rounded rumble. The boom is compressed and gentle, never sharp or loud, and the music simply pauses. Lulu's eyebrows jump.",
        "sound": ["a soft glow sound (a light shimmer)", "a low rounded rumble, kept quiet"],
        "lines": ["f04"]
      },
      {
        "n": 5,
        "page": 4,
        "action": "9 s. Lulu sits up, eyes wide, and hugs her lamb. Hold on her face.",
        "sound": ["a rustle of blanket"],
        "lines": ["f05"]
      },
      {
        "n": 6,
        "page": 5,
        "action": "10 s. The door opens and warm lamp light spreads across the blue room as Teta comes in, slowly.",
        "sound": ["a soft door creak", "slippers on the floor", "the lullaby returns"],
        "lines": ["f06"]
      },
      {
        "n": 7,
        "page": 5,
        "action": "9 s. A breathing moment with no words: Teta sits on the bed and holds Lulu close; the lamp glows beside them.",
        "sound": ["rain", "the lullaby, soft"],
        "lines": []
      },
      {
        "n": 8,
        "page": 6,
        "action": "9 s. Another soft glow, then a smaller rumble. Lulu squeezes her lamb; Teta's arm stays round her. The narrator names it calmly.",
        "sound": ["a light shimmer", "a smaller rumble"],
        "lines": ["f07"]
      },
      {
        "n": 9,
        "page": 7,
        "action": "12 s. Teta breathes slowly; the lamb on Lulu's chest rises and falls with Lulu's breath. Two slow breaths for Teta's line, two for Lulu's, each about 3 s.",
        "sound": ["two long soft breaths", "the lullaby slows down"],
        "lines": ["f08", "f09"]
      },
      {
        "n": 10,
        "page": 8,
        "action": "9 s. A faint glow far behind the hills; a tiny rumble, almost nothing. Lulu only looks towards the window.",
        "sound": ["a very far, very soft rumble"],
        "lines": ["f10"]
      },
      {
        "n": 11,
        "page": 9,
        "action": "9 s. Scene 3, only rain. The window, rain streaks slowing; the lamp's warm glow reflected on the glass.",
        "sound": ["rain taps on the glass"],
        "lines": ["f11"]
      },
      {
        "n": 12,
        "page": 10,
        "action": "10 s. Close on the blanket: Teta's fingers tap in time with the rain.",
        "sound": ["finger taps in time with the rain taps"],
        "lines": ["f12"]
      },
      {
        "n": 13,
        "page": 10,
        "action": "9 s. Lulu's small fingers join, tapping beside Teta's.",
        "sound": ["two sets of soft taps"],
        "lines": ["f13"]
      },
      {
        "n": 14,
        "page": 11,
        "action": "10 s. The taps slow down and get softer; Lulu's eyes close.",
        "sound": ["taps fading", "the lullaby, very soft"],
        "lines": ["f14"]
      },
      {
        "n": 15,
        "page": 11,
        "action": "9 s. A breathing moment with no words: Teta turns the lamp down to a small glow and stays sitting by the bed.",
        "sound": ["a tiny click of the lamp", "rain, softer"],
        "lines": []
      },
      {
        "n": 16,
        "page": 11,
        "action": "12 s. Closing image. Wide: the house at night, a small warm glow in the window, the rain almost stopped. Then nothing moves. Hold 6 s while the lullaby ends, then stop. No autoplay, no next film.",
        "sound": ["the last note of the music box", "a few raindrops"],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 8,
    "materials": ["one-full-newspaper-sheet"],
    "steps": [
      { "n": 1, "picture": "A grown-up and a child crumple one whole sheet of newspaper together into one big round ball, bigger than the child's two fists.", "loop": false },
      { "n": 2, "picture": "Both lie on their tummies on the floor, facing each other about an arm's length apart, the paper ball between them.", "loop": false },
      { "n": 3, "picture": "The grown-up blows a long, slow breath (a long curling breath line); the ball rolls towards the child.", "loop": true },
      { "n": 4, "picture": "The child blows the ball back with a long breath, cheeks round.", "loop": true },
      { "n": 5, "picture": "The child washes hands at a sink with soap, the grown-up beside them.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (red list and tube test) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,he=`{
  "id": "a08",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "Cope with goodbye by knowing that the parent comes back after a known moment of the day.",
  "cast": ["a08-lulu", "a08-baba", "a08-layla"],
  "pages": [
    {
      "n": 1,
      "art": "The gate of a kindergarten on an autumn morning: a low fence, a painted gate, a big tree with green and yellow leaves still on its branches (nothing falling). Soft, low morning light. Baba kneels on one knee in front of Lulu, holding both her hands and looking into her eyes. Baba wears his sky-blue shirt with thin white stripes, as on his sheet: the stripes must be clear, because his sleeve returns at the end. Feeling: a tender, serious promise. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Lulu holds on to Baba's striped sleeve with both hands. In a second moment beside it, Baba waves from the gate and Lulu stands holding Teacher Layla's hand, two small tears on her cheeks, mouth wobbling. Not a big cry. Feeling: a small sadness, held. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Inside the kindergarten room: Teacher Layla crouches beside Lulu and points at a round glass bowl on a low shelf with one orange goldfish swimming in it. Lulu's face is turned to the fish; her tears have stopped. On the floor, a patch of morning sunlight near the door (it will move across the floor in later pictures to show time passing). Feeling: interest, a first small comfort. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Song time: four or five children sit on a rug in a circle with Teacher Layla, clapping; music notes float up. Lulu sits among them, clapping a little, but her head is turned towards the door. The sun patch on the floor has moved a little. Feeling: joining in, still waiting. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Snack time at a low table: Lulu eats a piece of soft bread; on her plate are thin slices of cucumber. Two other children eat beside her. She chews and looks towards the door. The sun patch has moved further. Feeling: ordinary and calm. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Outside in the sandpit: Lulu digs with a small spade, smiling now, next to another child. She glances once towards the kindergarten door, but she is busy. The sun is higher. Feeling: playing, enjoying herself. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "The nap room: a row of small mats with blankets, curtains drawn so the light is soft and dim. Lulu lies down on her mat with a blanket, Teacher Layla tucking it round her. Feeling: quiet, safe, sleepy. Calm area: the curtain across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Close on Lulu asleep on her mat, eyes closed, mouth a little open, one hand under her cheek. A thin line of afternoon light comes through the gap in the curtain. Feeling: hush. Calm area: the dark curtain across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 9,
      "art": "Lulu wakes and sits up on her mat, rubbing one eye. In the doorway, just at the edge of the picture, a striped sleeve (sky blue with thin white stripes, the same as page 1) appears round the door frame. We do not see the rest of Baba yet. Lulu has seen it: her eyes are wide. Feeling: a happy surprise about to happen. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Lulu running across the room towards the door, arms out, blanket left behind on the mat, mouth wide open in a shout. Teacher Layla smiles from the side. Feeling: joy, speed. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Baba, in his striped shirt, has scooped Lulu up high in his arms in the doorway; Lulu hugs his neck, laughing. Afternoon light, golden, behind them. Last picture of the book: warm, complete. Calm area: the wall above the doorway, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 154,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "11 s. Scene 1, the goodbye. Wide and still on the kindergarten gate in soft morning light. Hold 3 s, then Baba and Lulu walk in, hand in hand, and stop at the gate. Keep the lower fifth calm for captions.",
        "sound": ["morning birds", "far children's voices, soft", "gentle music: a simple tune on a piano, the 'after' tune"],
        "lines": ["f01"]
      },
      {
        "n": 2,
        "page": 1,
        "action": "10 s. Baba kneels and holds Lulu's hands; the camera is at Lulu's eye level. Baba says the promise slowly. Hold 2 s on Lulu's face after it.",
        "sound": ["the 'after' tune, soft"],
        "lines": ["f02"]
      },
      {
        "n": 3,
        "page": 2,
        "action": "10 s. Lulu holds the striped sleeve; Baba hugs her, stands, waves from the gate and walks away. Lulu, holding Teacher Layla's hand, has two small tears.",
        "sound": ["a gate closing softly", "a small sniff"],
        "lines": ["f03"]
      },
      {
        "n": 4,
        "page": 3,
        "action": "10 s. Scene 2, the day. Inside, Teacher Layla crouches beside Lulu and points at the goldfish bowl. A bright patch of sunlight lies on the floor near the door.",
        "sound": ["a soft water bubble"],
        "lines": ["f04"]
      },
      {
        "n": 5,
        "page": 3,
        "action": "10 s. A breathing moment with no words: the goldfish swims a slow circle; Lulu's face softens and she leans closer to the bowl.",
        "sound": ["two soft bubbles", "the tune, gently"],
        "lines": []
      },
      {
        "n": 6,
        "page": 4,
        "action": "10 s. Song circle. The sun patch on the floor has moved a little (this is how the film shows time passing). Lulu claps, then looks at the door.",
        "sound": ["children singing softly, la la la", "clapping"],
        "lines": ["f05"]
      },
      {
        "n": 7,
        "page": 5,
        "action": "10 s. Snack at the low table: bread and thin cucumber slices. The sun patch has moved again. Lulu chews and looks at the door.",
        "sound": ["soft munching", "the 'after' tune"],
        "lines": ["f06"]
      },
      {
        "n": 8,
        "page": 6,
        "action": "10 s. Outside, the sandpit: Lulu digs with a small spade next to another child; the sun is higher.",
        "sound": ["a spade in sand", "a giggle"],
        "lines": ["f07"]
      },
      {
        "n": 9,
        "page": 6,
        "action": "10 s. Lulu stops digging, looks up at Teacher Layla and asks; she crouches and answers, counting the next thing on one finger.",
        "sound": ["sand trickling"],
        "lines": ["f08", "f09"]
      },
      {
        "n": 10,
        "page": 7,
        "action": "10 s. Scene 3, the nap. The nap room, curtains drawn, soft dim light; Lulu lies down on her mat and Teacher Layla tucks the blanket round her.",
        "sound": ["the tune slows to a lullaby"],
        "lines": ["f10"]
      },
      {
        "n": 11,
        "page": 8,
        "action": "10 s. Lulu asleep. A thin line of light from the curtain slides slowly across the floor (time passes while she sleeps).",
        "sound": ["quiet breathing", "the lullaby, very soft"],
        "lines": ["f11"]
      },
      {
        "n": 12,
        "page": 9,
        "action": "10 s. Lulu wakes and sits up. The camera turns slowly to the doorway: a striped sleeve appears round the frame. Hold 2 s on the sleeve.",
        "sound": ["the 'after' tune returns, brighter"],
        "lines": ["f12"]
      },
      {
        "n": 13,
        "page": 10,
        "action": "10 s. Lulu jumps up and runs to the door, the blanket sliding off.",
        "sound": ["quick little footsteps"],
        "lines": ["f13"]
      },
      {
        "n": 14,
        "page": 11,
        "action": "10 s. Baba scoops Lulu up high and hugs her. The camera holds on the hug.",
        "sound": ["a happy laugh", "the tune, full and warm, never loud"],
        "lines": ["f14", "f15"]
      },
      {
        "n": 15,
        "page": 11,
        "action": "13 s. Closing image. Wide: Baba and Lulu walk out through the gate in golden afternoon light, hand in hand, the striped sleeve and the small hand together. Then nothing moves. Hold 6 s while the tune ends, then stop. No autoplay, no next film.",
        "sound": ["the last note of the tune", "far birds"],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 8,
    "materials": ["three-large-sheets-of-paper", "chunky-crayons"],
    "steps": [
      { "n": 1, "picture": "A grown-up and a child at a table drawing three simple pictures on three big sheets: a bowl (breakfast), a ball (playing), a door (going home). The child colours one.", "loop": false },
      { "n": 2, "picture": "The three pictures lie mixed up on the floor, face up.", "loop": false },
      { "n": 3, "picture": "The child lays the pictures one under the other, from top to bottom: bowl, ball, door (a column reads the same way in every language); the grown-up points to the top one.", "loop": true },
      { "n": 4, "picture": "The child points to each picture in turn while the grown-up and child talk (three small speech bubbles with the same three shapes, no words).", "loop": true }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (red list and tube test) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,ge=`{
  "id": "a09",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "Pull your hands back and wait when a grown-up says \\"Hot!\\".",
  "cast": ["a09-dina", "a09-uncle", "a09-neighbour"],
  "pages": [
    {
      "n": 1,
      "art": "Winter, before dawn. A small village bakery seen from inside: one warm lamp, a long wooden table dusted with flour, the dark-blue sky in the window behind (two or three soft stars, the shapes of village roofs). Uncle, in his blue baker's cap, white baker's jacket and tan apron (Amir's father, as on his sheet), lifts a big ball of dough onto the table. Dina stands on a low, wide step-stool beside him, sleeves pushed up, ready. Feeling: early, cosy, a little secret time together. Calm area: the plain dark wall across the top quarter.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Close on the table: Dina pats the soft dough with both flat hands; three small curved lines beside her hands show the pats (no letters). Uncle's big hands shape a round loaf next to hers. Feeling: busy, proud, rhythmic. Calm area: the plain floury table across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "s" },
      "image": null
    },
    {
      "n": 3,
      "art": "Dina sprinkles a pinch of flour from high up; a small white puff hangs in the air, and a dot of flour sits on the tip of her nose. She is cross-eyed looking at it, laughing. Uncle laughs too. Physical, gentle comedy. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Uncle opens the big oven door (a simple arched shape in the wall, glowing orange inside). Wavy lines of hot air rise from the opening; a row of round golden loaves shines inside. Dina, at the table, watches with wide eyes. The orange light warms both faces. Uncle wears thick oven gloves. Feeling: wonder, warmth, a little awe. Calm area: the dark wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Uncle has drawn a tray of loaves out onto the stone ledge by the oven. Dina leans forward from her stool, one hand reaching towards the shining loaves (still a good gap away). Uncle turns to her, one open hand raised like a gentle stop sign, face calm and serious, not angry. Shimmering lines over the loaves. Calm area: the dark wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Dina's hands have snapped back: both palms now flat on the floury table, elbows in, her body leaning back, eyes on Uncle. Uncle smiles and nods, his own hands flat on the table too, copying her. Feeling: relief, pride. Calm area: the plain table across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Uncle slides the round loaves onto a wooden shelf with a long flat wooden paddle. Thin curls of steam rise from each loaf. Dina watches from the table, hands still flat on it. Calm area: the plain wall above the shelf, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Dina leans towards the shelf, cheeks puffed, blowing; the curls of steam bend away from her. Her hands stay on the table. Uncle sits beside her, waiting with her, chin on his hand. Feeling: patient, playful. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 9,
      "art": "The window now shows a pink dawn sky over the village roofs. Inside, the steam over the loaves is thin. Uncle touches one loaf lightly with the backs of his fingers and nods. Dina watches his hand. Calm area: the pink sky in the window across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Close on Dina holding a torn piece of bread in both hands near her face, eyes closed, smelling it, a happy smile. A faint wisp of warmth rises from it. Uncle's hand still holds the loaf it came from. Feeling: the reward, deep contentment. Calm area: the soft warm background across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The bakery door is open to the cold pink morning. A neighbour in a coat, scarf and hat comes in, breath making a small cloud in the cold air; a second figure waits behind him in the doorway (background, simple shape). Dina, on her stool, holds her bread up to show it, smiling. Uncle stands behind the counter with the shelf of loaves. Last picture: warm inside, cold outside. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 150,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "10 s. Scene 1, before dawn. Wide and still: dark-blue sky, a few stars, the shapes of village roofs; one bakery window glows orange. Hold 3 s, then a very slow push towards the window. Keep the lower fifth calm for captions.",
        "sound": ["quiet winter night", "a far rooster, once", "soft music: a slow tune on a plucked string"],
        "lines": ["f01"]
      },
      {
        "n": 2,
        "page": 1,
        "action": "9 s. Inside, warm lamp light. Uncle lifts the dough onto the table; Dina climbs onto her low step-stool, yawns, then smiles up at him.",
        "sound": ["a soft thump of dough", "Dina's little yawn"],
        "lines": ["f02"]
      },
      {
        "n": 3,
        "page": 2,
        "action": "9 s. Close on Dina's hands patting the dough: three soft beats, each with a small bounce of the dough. The line falls on the beats; 2 s of patting with no words after.",
        "sound": ["three soft pats", "the tune picks up a little"],
        "lines": ["f03"]
      },
      {
        "n": 4,
        "page": 3,
        "action": "9 s. Dina sprinkles flour from high up; a small white puff drifts down and a dot lands on her nose. She goes cross-eyed looking at it.",
        "sound": ["a light puff", "Dina's giggle"],
        "lines": ["f04"]
      },
      {
        "n": 5,
        "page": 3,
        "action": "7 s. Uncle laughs gently and taps the tip of his own nose. Dina wipes hers with the back of her hand.",
        "sound": ["Uncle's warm laugh"],
        "lines": ["f05"]
      },
      {
        "n": 6,
        "page": 4,
        "action": "10 s. Scene 2, the oven. Uncle, in thick gloves, opens the oven door slowly. Orange light spreads over the room; wavy lines of hot air rise and shimmer; the loaves glow. Music swells softly, never loud. 2 s of glow before the line.",
        "sound": ["a heavy door, slow and soft", "a low warm hum of the fire", "music swells gently"],
        "lines": ["f06"]
      },
      {
        "n": 7,
        "page": 5,
        "action": "8 s. Uncle sets the tray on the stone ledge. Dina leans forward and her hand moves slowly towards the shining loaves. Uncle turns, one open hand raised. The line is firm and calm, not loud.",
        "sound": ["a tray on stone"],
        "lines": ["f07"]
      },
      {
        "n": 8,
        "page": 6,
        "action": "9 s. Dina's hands snap back onto the table. She looks at Uncle; he nods. She repeats his words softly, proud of herself.",
        "sound": ["two small hand pats on wood"],
        "lines": ["f08", "f09"]
      },
      {
        "n": 9,
        "page": 6,
        "action": "8 s. Close on the table: Dina's two small hands flat in the flour, Uncle's two big hands flat beside them. The line, then 3 s of stillness: a breathing moment.",
        "sound": ["the tune, one soft phrase"],
        "lines": ["f10"]
      },
      {
        "n": 10,
        "page": 7,
        "action": "10 s. Scene 3, waiting. Uncle slides the loaves onto the shelf with a long wooden paddle. Thin steam curls rise from each loaf, slowly. 4 s with no words, then the line.",
        "sound": ["wood sliding on wood", "a soft steam hiss"],
        "lines": ["f11"]
      },
      {
        "n": 11,
        "page": 8,
        "action": "10 s. Dina leans towards the shelf and blows; the steam bends away from her. Her hands stay on the table. She asks; Uncle answers, smiling.",
        "sound": ["Dina blowing", "the tune, slow"],
        "lines": ["f12", "f13"]
      },
      {
        "n": 12,
        "page": 9,
        "action": "10 s. Through the window, the sky slowly changes from dark blue to pink over the roofs. Inside, the steam grows thinner. Only the light moves.",
        "sound": ["a bird begins to sing outside", "the tune"],
        "lines": ["f14"]
      },
      {
        "n": 13,
        "page": 9,
        "action": "8 s. Uncle touches one loaf with the backs of his fingers and nods. Hold 2 s on Dina's face lighting up.",
        "sound": ["a soft crackle of crust"],
        "lines": ["f15"]
      },
      {
        "n": 14,
        "page": 10,
        "action": "10 s. Scene 4, warm bread. Uncle tears off a piece and gives it to Dina. She holds it in both hands, closes her eyes and smells it.",
        "sound": ["bread tearing", "a happy sigh"],
        "lines": ["f16"]
      },
      {
        "n": 15,
        "page": 11,
        "action": "9 s. The door opens to the cold pink morning; a neighbour comes in, his breath a small cloud. Dina holds up her bread to show him.",
        "sound": ["a small bell over the door", "cold wind, briefly"],
        "lines": ["f17", "f18"]
      },
      {
        "n": 16,
        "page": 11,
        "action": "12 s. Closing image. Outside again, wide: the bakery window glows warm against the pink dawn and the village roofs. Nothing moves. Hold 6 s while the music ends, then stop. No autoplay, no next film.",
        "sound": ["the last note of the tune", "morning birds"],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": ["soft-bread-slices", "bowl", "plate", "spoon-of-water"],
    "steps": [
      { "n": 1, "picture": "Child and grown-up wash hands with soap at a sink.", "loop": false },
      { "n": 2, "picture": "The child tears a slice of soft bread into pieces over a bowl; the grown-up tears the second slice beside them.", "loop": true },
      { "n": 3, "picture": "The grown-up drips one spoon of water onto the bread in the bowl; the child watches.", "loop": false },
      { "n": 4, "picture": "The child squeezes a handful of damp bread, rolls it between both palms and pats it flat: a little round loaf.", "loop": true },
      { "n": 5, "picture": "A row of little round bread loaves on a plate; child and grown-up both pull their hands back and blow on them, smiling. A sink and soap in the background.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (red list: no raw flour or play dough; tube test; allergy check) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,_e=`{
  "id": "a10",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "Touch an animal gently, and let it go when it walks away.",
  "cast": ["a10-lulu", "a10-maya", "a10-cloud"],
  "pages": [
    {
      "n": 1,
      "art": "Spring afternoon in the courtyard of a block of flats: a few windows above, plant pots, a low stone wall along one side, a garden tap, and a bright patch of sun in one corner. Cloud, a round grey cat with a white chest, sits on top of the wall, tail curled round her paws, looking straight at the reader. Feeling: a calm hello. Calm area: the plain wall of the building across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Cloud walks along the top of the wall, tail held straight up, one paw lifted. Below, on the front step of the building, Lulu and Maya sit side by side and watch her, heads turned the same way. Feeling: a daily ritual, peaceful. Calm area: the building wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 3,
      "art": "Cloud lands softly on the courtyard tiles, front paws first, and walks towards the step. Lulu's mouth is a round O of surprise. Maya smiles. Feeling: excitement, something new. Calm area: the plain tiles across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "s" },
      "image": null
    },
    {
      "n": 4,
      "art": "Lulu stands up with both arms flung wide, fingers spread, ready to grab; her face full of love and too much excitement. Cloud has stopped, ears a little back, one paw raised. Maya is just turning towards Lulu. Comic and warm, not scary: Cloud only looks unsure. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Maya crouches low, one hand resting lightly on Lulu's arm, her other hand held out near the ground with one finger pointing gently towards Cloud, very still. She whispers, her face calm. Lulu has lowered her arms and watches her. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Close-up: Cloud stretches her neck and sniffs Maya's fingertip; her whiskers point forward, her eyes half-closed. Lulu's face, close behind, watches with great attention. Calm area: soft plain background across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 7,
      "art": "Lulu crouches and holds out one small finger, low. Cloud sniffs it; her whiskers touch Lulu's hand. Lulu scrunches her shoulders up and giggles. Feeling: delight, a ticklish surprise. Calm area: the plain tiles across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Lulu strokes Cloud's back with a flat, open hand, from the head towards the tail. A faint curved line behind her hand shows the direction of the stroke (a soft line, not an arrow). Cloud leans into the hand. Maya watches, smiling. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Cloud with eyes closed, tail straight up with the tip curled, two or three tiny wavy lines round her body showing the purr. Lulu's hand rests still on her back; Lulu's eyes are closed too, smiling. Feeling: deep calm. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Cloud has stood up and walks away across the courtyard towards the sunny corner, tail up. Lulu stays on the step and waves one hand; Maya waves too. Nobody follows her. Feeling: a calm goodbye. Calm area: the shady wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "At the garden tap, Lulu and Maya wash their hands: a few round water drops sparkle. In the sunny corner behind them, Cloud sits and licks one paw to wash her face. Last picture: warm late light, everyone content. Calm area: the building wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 145,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "10 s. Scene 1, the courtyard. Wide and still: plant pots, the low wall, the tap, a patch of sun in one corner. Hold 3 s on the empty courtyard, then Cloud's head appears over the top of the wall and she hops up onto it. Keep the lower fifth calm for captions.",
        "sound": ["sparrows in the distance", "a soft breeze", "gentle music: a light, slow tune on a xylophone"],
        "lines": ["f01"]
      },
      {
        "n": 2,
        "page": 2,
        "action": "10 s. Cloud walks along the top of the wall, tail up; the camera follows her slowly. Below, Lulu and Maya on the step turn their heads together as she passes.",
        "sound": ["the tune, one note on each paw step"],
        "lines": ["f02"]
      },
      {
        "n": 3,
        "page": 3,
        "action": "8 s. Cloud jumps down and lands softly. Lulu's mouth opens in a round O.",
        "sound": ["a soft landing", "Lulu's gasp"],
        "lines": ["f03"]
      },
      {
        "n": 4,
        "page": 3,
        "action": "8 s. Cloud walks towards the step, slowly. 3 s with no words, then the line.",
        "sound": ["quiet paw steps"],
        "lines": ["f04"]
      },
      {
        "n": 5,
        "page": 4,
        "action": "8 s. Lulu jumps up with her arms wide open. Cloud stops, one paw in the air, ears a little back. The music pauses on one note.",
        "sound": ["the tune stops on a held note"],
        "lines": ["f05"]
      },
      {
        "n": 6,
        "page": 5,
        "action": "9 s. Maya lays a hand lightly on Lulu's arm and whispers. Then she crouches and holds out one finger near the ground, very still. Lulu lowers her arms.",
        "sound": ["a whisper", "the held note fades"],
        "lines": ["f06"]
      },
      {
        "n": 7,
        "page": 6,
        "action": "10 s. Scene 2, the slow way. Close-up: Cloud stretches her neck and sniffs Maya's finger; her whiskers twitch. Only Cloud moves.",
        "sound": ["two tiny sniffs", "the tune returns, softer"],
        "lines": ["f07", "f08"]
      },
      {
        "n": 8,
        "page": 7,
        "action": "10 s. Lulu crouches and holds out one finger. Cloud sniffs it; her whiskers brush Lulu's hand. Lulu scrunches up her shoulders and giggles.",
        "sound": ["a sniff", "Lulu's giggle"],
        "lines": ["f09"]
      },
      {
        "n": 9,
        "page": 8,
        "action": "12 s. Lulu's open hand strokes Cloud's back from head to tail, slowly, twice. A faint soft trail of light follows the hand along the fur. The line falls on the strokes.",
        "sound": ["a soft brush of fur", "the tune, slow"],
        "lines": ["f10"]
      },
      {
        "n": 10,
        "page": 9,
        "action": "10 s. Cloud closes her eyes; tiny wavy lines round her body pulse gently with the purr; her tail rises. 3 s of purring with no words after the line: a breathing moment.",
        "sound": ["a low, gentle purr"],
        "lines": ["f11"]
      },
      {
        "n": 11,
        "page": 9,
        "action": "8 s. Close on Lulu, eyes closed, whispering the refrain to herself, her hand still on Cloud's back.",
        "sound": ["the purr, quieter"],
        "lines": ["f12"]
      },
      {
        "n": 12,
        "page": 10,
        "action": "10 s. Scene 3, letting go. Cloud stands, stretches long, and walks away towards the sunny corner. Lulu's hand stays in the air for a moment, then she waves.",
        "sound": ["paw steps", "the tune, one last phrase"],
        "lines": ["f13", "f14"]
      },
      {
        "n": 13,
        "page": 10,
        "action": "8 s. Cloud settles in the patch of sun and curls her tail round her paws. No words: a breathing moment.",
        "sound": ["sparrows", "a soft breeze"],
        "lines": []
      },
      {
        "n": 14,
        "page": 11,
        "action": "10 s. At the tap: Lulu and Maya wash their hands; a few water drops sparkle and fall.",
        "sound": ["water from a tap", "Lulu's happy laugh"],
        "lines": ["f15"]
      },
      {
        "n": 15,
        "page": 11,
        "action": "14 s. Closing image. Cloud in the sunny corner licks one paw and washes her face. Then she stops and closes her eyes. Nothing moves. Hold 6 s while the music ends, then stop. No autoplay, no next film.",
        "sound": ["the last note of the tune", "sparrows far away"],
        "lines": ["f16"]
      }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": ["cloth-bag-no-drawstring", "woolly-hat", "large-pinecone", "smooth-stone-bigger-than-fist", "new-kitchen-sponge"],
    "steps": [
      { "n": 1, "picture": "The grown-up puts four things into a cloth bag: a woolly hat, a big pinecone, a big smooth stone and a kitchen sponge.", "loop": false },
      { "n": 2, "picture": "The child's hand reaches into the bag; the bag is held open by the grown-up. The child's face is concentrating, eyes looking up.", "loop": true },
      { "n": 3, "picture": "The child's face says a word, eyes wide; four small pictures float beside: a soft hat, a rough pinecone, a smooth stone, a squishy sponge.", "loop": false },
      { "n": 4, "picture": "The child pulls the woolly hat out of the bag and holds it up, laughing.", "loop": true },
      { "n": 5, "picture": "Now the grown-up's hand is in the bag and the child holds it open: they swap.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (tube test, no drawstring loops, nothing in the mouth) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,ve=`{
  "id": "a11",
  "ageGroups": [
    "2-3"
  ],
  "owner": "storytime",
  "lesson": "Spot circles in everyday things.",
  "cast": [
    "a11-lulu",
    "a11-jiddo",
    "a11-driver"
  ],
  "pages": [
    {
      "n": 1,
      "art": "Summer afternoon in a big city train station: a tall hall with an arched roof, warm low sunlight through tall windows, one long platform. Lulu and Jiddo sit on a bench; a small beach bag with a rolled towel sits beside them. Lulu swings her legs. Feeling: excited waiting. Calm area: the plain upper wall of the hall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 2,
      "art": "Lulu looks up, head tipped right back, at a big round station clock on the wall: a white face with twelve short marks round the edge and two hands, no numbers. Jiddo looks up too, smiling. The clock is the clear centre of the picture. Calm area: the plain wall beside the clock, across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 3,
      "art": "At the end of the platform, a tall signal post with two round lights, one above the other: the top one dark red, the bottom one just turned bright green. Lulu points at it from the bench. Calm area: the evening sky through the open end of the station, across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 4,
      "art": "Close: Lulu kneels on the bench and gently touches one of the round buttons on Jiddo's shirt with her fingertip. Jiddo laughs, chin tucked in. His cardigan hangs open, so the row of four round shirt buttons is clear. Feeling: playful, close. Calm area: the plain wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 5,
      "art": "Lulu stands on the platform, well back from the edge behind the painted line, and draws a big circle in the air with her whole arm. A soft trail of light follows her finger and almost closes into a ring. Jiddo copies her, drawing a circle too. Calm area: the upper hall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 6,
      "art": "The train comes in round the bend into the station: a simple rounded front with a big round headlight, two windows and a few carriages behind. Lulu holds Jiddo's hand, both well behind the line on the platform, Lulu up on her toes with excitement. Calm area: the roof of the hall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 7,
      "art": "Low, close view under the train: three big round wheels on the rail, with a few curved lines showing them turning. Lulu's face peeps at them from the safe side of the platform, holding Jiddo's hand. Calm area: the plain dark underside of the carriage across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 8,
      "art": "Lulu and Jiddo climb up the train step, hand in hand. At the front window of the train, the driver smiles and waves; Lulu waves back with her free hand. Calm area: the side of the train above the windows, across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 9,
      "art": "Inside the carriage, Lulu kneels on the seat with her face close to a round window. Through it, the city slides past as simple shapes of buildings, stretched by a few speed lines. Jiddo sits beside her with the beach bag. Calm area: the plain carriage wall above the window, across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 10,
      "art": "Through the round window: the sea, as three flat layered bands of blue, and a big orange sun low over it, in the west. Lulu's hands and nose press against the glass. Feeling: wonder, arrival. Calm area: the plain sky in the window across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 11,
      "art": "Last picture, wide: the small train runs along the coast; the big round sun is half sunk into the sea, its reflection a soft band on the water. In one window, two small figures: Lulu drawing a circle round the sun with her finger on the glass, Jiddo beside her. Still and golden. Calm area: the evening sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "l"
      },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 145,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "10 s. Scene 1, the station. Wide and still: the tall hall, low warm sunlight through the windows, an empty platform. Hold 3 s, then Lulu and Jiddo walk in and sit on the bench. Keep the lower fifth calm for captions.",
        "sound": [
          "a big, soft station echo",
          "pigeons cooing far up",
          "gentle music: a bouncy tune on a ukulele"
        ],
        "lines": [
          "f01"
        ]
      },
      {
        "n": 2,
        "page": 1,
        "action": "8 s. Lulu swings her legs; Jiddo points down the empty track.",
        "sound": [
          "the tune"
        ],
        "lines": [
          "f02"
        ]
      },
      {
        "n": 3,
        "page": 2,
        "action": "10 s. Lulu tips her head back. The camera rises with her look to the big round clock (twelve marks, no numbers). The long hand moves one small step with a soft tick.",
        "sound": [
          "one soft tick"
        ],
        "lines": [
          "f03"
        ]
      },
      {
        "n": 4,
        "page": 2,
        "action": "8 s. Lulu draws a small circle in the air with one finger; a trail of light follows it, closes into a ring and fades. The line falls on the drawing.",
        "sound": [
          "a little rising chime"
        ],
        "lines": [
          "f04"
        ]
      },
      {
        "n": 5,
        "page": 3,
        "action": "9 s. The signal at the end of the platform: the red circle goes dark, then the green circle lights up. Hold 2 s on the green light before the line.",
        "sound": [
          "a soft click"
        ],
        "lines": [
          "f05"
        ]
      },
      {
        "n": 6,
        "page": 4,
        "action": "8 s. Lulu turns and gently taps the round shirt buttons under Jiddo's open cardigan, one, two, three. Jiddo laughs.",
        "sound": [
          "three tiny taps",
          "Jiddo's laugh"
        ],
        "lines": [
          "f06",
          "f07"
        ]
      },
      {
        "n": 7,
        "page": 5,
        "action": "9 s. Lulu stands well back from the platform edge and draws a big circle with her whole arm; the light trail makes a big ring. Jiddo copies her.",
        "sound": [
          "the rising chime, bigger"
        ],
        "lines": [
          "f08"
        ]
      },
      {
        "n": 8,
        "page": 6,
        "action": "10 s. Scene 2, the train. Far down the track the train appears and grows slowly bigger. Its horn sounds twice, soft and friendly, never sudden. Lulu holds Jiddo's hand.",
        "sound": [
          "a gentle two-note horn",
          "a rising hum on the rails"
        ],
        "lines": [
          "f09"
        ]
      },
      {
        "n": 9,
        "page": 7,
        "action": "10 s. Low and close: the big round wheels turn slower and slower as the train stops, then stand still. The line falls while they turn.",
        "sound": [
          "a slow rhythm of wheels",
          "a long soft sigh of brakes"
        ],
        "lines": [
          "f10"
        ]
      },
      {
        "n": 10,
        "page": 8,
        "action": "9 s. The driver waves from the front window; Lulu waves back, and she and Jiddo climb aboard, hand in hand.",
        "sound": [
          "doors opening softly"
        ],
        "lines": [
          "f11",
          "f12"
        ]
      },
      {
        "n": 11,
        "page": 9,
        "action": "12 s. Scene 3, the ride. Inside: Lulu's face at the round window. Outside, the city slides past, then fields. No words for 4 s first: a breathing moment with the music.",
        "sound": [
          "a gentle rocking rhythm of the train",
          "the tune, slower"
        ],
        "lines": [
          "f13"
        ]
      },
      {
        "n": 12,
        "page": 10,
        "action": "10 s. Through the round window, the sea appears: three flat bands of blue, and the big orange sun low above them. Lulu's hands press on the glass.",
        "sound": [
          "the tune opens up softly"
        ],
        "lines": [
          "f14"
        ]
      },
      {
        "n": 13,
        "page": 11,
        "action": "10 s. The sun touches the sea. Lulu draws a circle round it on the window with her finger; the light trail rings the sun.",
        "sound": [
          "the chime, warm and low"
        ],
        "lines": [
          "f15"
        ]
      },
      {
        "n": 14,
        "page": 11,
        "action": "8 s. Jiddo leans close to Lulu and both look at the sun.",
        "sound": [
          "the train's rhythm, quieter"
        ],
        "lines": [
          "f16"
        ]
      },
      {
        "n": 15,
        "page": 11,
        "action": "14 s. Closing image. Outside, wide: the little train runs along the coast as the sun sinks halfway into the sea. Then the train is gone and nothing moves. Hold 6 s while the music ends, then stop. No autoplay, no next film.",
        "sound": [
          "the last notes of the tune",
          "soft waves"
        ],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": [
      "paintbrush-or-sponge",
      "cup-of-water"
    ],
    "steps": [
      {
        "n": 1,
        "picture": "A grown-up touches a sunny wall with the back of the hand to check it is warm, not hot; the child copies.",
        "loop": false
      },
      {
        "n": 2,
        "picture": "The child dips a big paintbrush into a cup of water held on the ground.",
        "loop": true
      },
      {
        "n": 3,
        "picture": "The grown-up paints a big wet circle on the wall; it shows darker than the dry wall.",
        "loop": false
      },
      {
        "n": 4,
        "picture": "The child paints a wobbly circle next to it, smiling.",
        "loop": true
      },
      {
        "n": 5,
        "picture": "The two circles fade as they dry; the child dips the brush again.",
        "loop": true
      }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (heat: wall checked by hand; water only in a cup, adult within reach) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,ye=`{
  "id": "a12",
  "ageGroups": [
    "2-3"
  ],
  "owner": "storytime",
  "lesson": "Notice the body's \\"I need a wee\\" feeling and go to the potty in time.",
  "cast": [
    "a12-lulu",
    "a12-mama",
    "a12-teddy"
  ],
  "pages": [
    {
      "n": 1,
      "art": "Spring morning in a living room: sun through the window, a soft rug, a sofa behind. Lulu kneels on the rug building a tower of big wooden blocks, three blocks high. Teddy, a big brown teddy bear, sits beside her with one block placed in his paws. Feeling: busy, happy play. Calm area: the plain wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 2,
      "art": "Lulu has frozen with a block in her hand, eyes looking down and to the side, listening to her body. A small, soft, glowing ripple is drawn low on her tummy, over her clothes (a gentle light, not a symbol). Teddy beside her. Feeling: noticing, a little surprise. Calm area: the wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 3,
      "art": "Lulu jumps up, scooping Teddy under one arm, her other hand pointing towards the bathroom door. Her face is bright and determined, not worried. The block lies safely on the rug. Calm area: the wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 4,
      "art": "Comic dash: Lulu runs across the living room, past the block tower and past the sofa, Teddy under her arm with his legs flopping. A few motion lines behind her. The bathroom door stands open ahead. Calm area: the wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 5,
      "art": "A bright, simple bathroom: a bath, a small sink with a low step-stool, a potty on the floor. Lulu sets Teddy on the wide edge of the bath; he sits there, slightly lopsided. Calm area: the plain tiled wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 6,
      "art": "Lulu sits on the potty, seen from the side, her dress over her knees so nothing private shows; she rests her chin on her fists and waits. Teddy sits on the bath edge opposite, his head tilted as if he waits too. Feeling: patient, a little funny. Calm area: the tiled wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 7,
      "art": "Same view: Lulu's face bursts into a huge proud smile, both arms up in the air. Teddy has toppled sideways on the bath edge, as if amazed. Calm area: the tiled wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 8,
      "art": "At the sink: Lulu stands on the low step-stool, Mama beside her; their hands are under the tap together, covered in soap bubbles; a few round bubbles float up. Teddy watches from the bath edge. Calm area: the tiled wall above the mirror, across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 9,
      "art": "Mama crouches and claps, beaming. Lulu holds Teddy's two paws and claps them together, laughing. Feeling: shared pride. Calm area: the tiled wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 10,
      "art": "Back in the sunny living room: a very tall tower of blocks, taller than Lulu sitting down. Lulu places the last block on top, on her knees and stretching; Teddy sits beside the tower. Mama smiles from the doorway. Last picture: proud and calm. Calm area: the plain wall across the top, beside the tower.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 130,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "10 s. Scene 1, play. Wide and still: the sunny living room, the rug, the blocks. Hold 3 s, then Lulu places a block on her tower. Keep the lower fifth calm for captions.",
        "sound": [
          "birds outside the window",
          "gentle music: a bouncy tune on a toy piano"
        ],
        "lines": [
          "f01"
        ]
      },
      {
        "n": 2,
        "page": 1,
        "action": "9 s. Lulu puts a block in Teddy's paws, then adds another to the tower, one note for each block.",
        "sound": [
          "wooden blocks clicking",
          "a rising three-note phrase"
        ],
        "lines": [
          "f02"
        ]
      },
      {
        "n": 3,
        "page": 2,
        "action": "10 s. Lulu stops still, block in hand. A small soft glow ripples once, low on her tummy. The music pauses on one held note. 2 s of stillness before the line.",
        "sound": [
          "one soft held note"
        ],
        "lines": [
          "f03"
        ]
      },
      {
        "n": 4,
        "page": 3,
        "action": "8 s. Lulu's eyes go wide; she sets the block down and scoops up Teddy.",
        "sound": [
          "a little 'boing'"
        ],
        "lines": [
          "f04",
          "f05"
        ]
      },
      {
        "n": 5,
        "page": 4,
        "action": "10 s. Scene 2, the dash. Lulu runs past the blocks and past the sofa, Teddy's legs flopping. The camera follows at her height. Comic, bouncy, never frantic.",
        "sound": [
          "quick little footsteps",
          "the tune, quick and skipping"
        ],
        "lines": [
          "f06"
        ]
      },
      {
        "n": 6,
        "page": 5,
        "action": "8 s. In the bathroom Lulu sets Teddy on the edge of the bath; he tips a little and she straightens him.",
        "sound": [
          "a soft plop"
        ],
        "lines": [
          "f07"
        ]
      },
      {
        "n": 7,
        "page": 6,
        "action": "10 s. Lulu on the potty, seen from the side, dress over her knees; Teddy opposite. Both wait. 3 s of quiet: a breathing moment.",
        "sound": [
          "a clock ticking softly",
          "the tune, slow and sleepy"
        ],
        "lines": [
          "f08"
        ]
      },
      {
        "n": 8,
        "page": 7,
        "action": "8 s. A tiny tinkling chime. Lulu's face lights up and both arms go up. Teddy topples sideways.",
        "sound": [
          "a small tinkling chime",
          "Lulu's happy gasp"
        ],
        "lines": [
          "f09"
        ]
      },
      {
        "n": 9,
        "page": 8,
        "action": "10 s. Scene 3, clean and proud. Mama comes in. At the sink Lulu, on her step-stool, washes her hands with Mama; round bubbles float up and pop.",
        "sound": [
          "water from a tap",
          "little bubble pops"
        ],
        "lines": [
          "f10",
          "f11"
        ]
      },
      {
        "n": 10,
        "page": 9,
        "action": "10 s. Mama crouches and claps. Lulu takes Teddy's paws and claps them together.",
        "sound": [
          "clapping",
          "laughter"
        ],
        "lines": [
          "f12",
          "f13"
        ]
      },
      {
        "n": 11,
        "page": 10,
        "action": "9 s. Back in the living room, Lulu runs to the blocks with Teddy.",
        "sound": [
          "the bouncy tune returns"
        ],
        "lines": [
          "f14"
        ]
      },
      {
        "n": 12,
        "page": 10,
        "action": "12 s. The tower goes up, block by block, one note per block, higher than ever.",
        "sound": [
          "blocks clicking",
          "a rising scale"
        ],
        "lines": [
          "f15"
        ]
      },
      {
        "n": 13,
        "page": 10,
        "action": "14 s. Closing image. The tall tower stands; Lulu sits beside it and leans on Teddy; Mama smiles in the doorway. Nothing moves. Hold 6 s while the music ends, then stop. No autoplay, no next film.",
        "sound": [
          "the last note of the tune"
        ],
        "lines": [
          "f16"
        ]
      }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": [
      "big-soft-toy",
      "loose-elastic-waist-trousers"
    ],
    "steps": [
      {
        "n": 1,
        "picture": "A big teddy sits on the floor wearing a pair of loose child's trousers with an elastic waist.",
        "loop": false
      },
      {
        "n": 2,
        "picture": "The child, sitting on the floor, holds the trousers' waist with both hands, thumbs inside, and pulls them down to Teddy's knees.",
        "loop": true
      },
      {
        "n": 3,
        "picture": "The child pulls the trousers back up to Teddy's tummy.",
        "loop": true
      },
      {
        "n": 4,
        "picture": "The child, sitting on the floor in loose trousers, pulls their own trousers down to the knees and up again; the grown-up sits beside, ready to help.",
        "loop": true
      },
      {
        "n": 5,
        "picture": "Child and grown-up clap; Teddy sits proudly in his trousers.",
        "loop": false
      }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (no drawstrings; sitting down to avoid falls; group version on toys only) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,be=`{
  "id": "a13",
  "ageGroups": [
    "2-3"
  ],
  "owner": "storytime",
  "lesson": "Understand the position words in, on, under and behind.",
  "cast": [
    "a13-little-hedgehog",
    "a13-mama-hedgehog"
  ],
  "pages": [
    {
      "n": 1,
      "art": "A small garden behind a house on a summer night, just after the hot day: deep blue sky with the first stars, the warm-lit window of the house, a wooden bench, a watering can, a low stone wall, a bush and an old boot lying on its side in the grass. Cool blue light, soft and friendly, never dark or scary. Calm area: the night sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 2,
      "art": "Under the bush, Little Hedgehog bounces on his toes, nose up, excited; Mama Hedgehog, bigger and rounder, covers her eyes with her front paws. Feeling: the start of a game. Calm area: the night sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 3,
      "art": "Mama Hedgehog, still covering her eyes, counts. Behind her, only the tip of Little Hedgehog's back and a little puff of movement show as he scurries away out of the picture. The garden waits: bench, watering can, wall, boot. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 4,
      "art": "Mama Hedgehog peeks under the wooden bench. Under it sits a shiny black beetle, waving its feelers at her. No Little Hedgehog. Gentle surprise. Calm area: the plain seat of the bench and the sky above, across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 5,
      "art": "Mama Hedgehog peeks behind the green watering can. Behind it, a snail on a stone turns its eye-stalks towards her. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 6,
      "art": "Mama Hedgehog looks up at the low stone wall. On top of it sits a small round owl with two big round eyes, one eye blinking. Friendly, not spooky. Calm area: the starry sky above the wall, across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 7,
      "art": "Close on Mama Hedgehog's face and twitching nose: she sniffs to one side, with two small curved lines by her nose; a faint second outline of her head shows her turning the other way. Calm area: the plain grass across the bottom.",
      "zone": {
        "side": "full",
        "v": "bottom",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 8,
      "art": "Mama Hedgehog freezes, ears turned towards the old boot at the side of the picture. From inside the boot, three tiny curved lines show a giggle (no letters). The boot is the only thing in that corner. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 9,
      "art": "Mama Hedgehog's nose pokes into the opening of the old boot, which lies on its side; inside, a small round prickly back is just visible. Mama's eyes smile. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 10,
      "art": "Cut-away view into the boot: Little Hedgehog curled up tight into a round prickly ball, one eye open, giggling. Calm area: the plain dark inside of the boot across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 11,
      "art": "Last picture: Mama Hedgehog curled up in the grass right beside the boot, Little Hedgehog's nose peeping out of it towards her. On the wall, the owl with eyes half closed. Stars above, the house window warm. Still and sleepy. Calm area: the starry sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "l"
      },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 145,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "12 s. Scene 1, night comes. Wide and still on the garden at dusk: the last warm glow fades, the sky turns deep blue. Only the light moves. Keep the lower fifth calm for captions.",
        "sound": [
          "crickets, soft",
          "a far, gentle breeze",
          "calm music: a slow tune on a music box"
        ],
        "lines": [
          "f01"
        ]
      },
      {
        "n": 2,
        "page": 1,
        "action": "8 s. Stars light up one by one and turn very slowly; the house window glows warm.",
        "sound": [
          "a tiny chime for each star"
        ],
        "lines": [
          "f02"
        ]
      },
      {
        "n": 3,
        "page": 2,
        "action": "10 s. Under the bush, two hedgehogs wake and come out, noses sniffing. Little Hedgehog bounces on his toes.",
        "sound": [
          "rustling leaves",
          "small snuffles"
        ],
        "lines": [
          "f03"
        ]
      },
      {
        "n": 4,
        "page": 2,
        "action": "8 s. Mama Hedgehog covers her eyes with her paws and counts slowly.",
        "sound": [
          "the tune, three soft notes"
        ],
        "lines": [
          "f04"
        ]
      },
      {
        "n": 5,
        "page": 3,
        "action": "8 s. Little Hedgehog scurries away out of the picture. Mama uncovers her eyes and looks round.",
        "sound": [
          "tiny quick footsteps in grass"
        ],
        "lines": [
          "f05"
        ]
      },
      {
        "n": 6,
        "page": 4,
        "action": "10 s. Scene 2, the search. Mama peeks under the bench: a beetle waves its feelers at her. Hold 2 s on the beetle after the line.",
        "sound": [
          "a tiny click",
          "the tune, curious"
        ],
        "lines": [
          "f06"
        ]
      },
      {
        "n": 7,
        "page": 5,
        "action": "10 s. Mama peeks behind the watering can: a snail slowly turns its eye-stalks towards her.",
        "sound": [
          "a slow, soft slide"
        ],
        "lines": [
          "f07"
        ]
      },
      {
        "n": 8,
        "page": 6,
        "action": "10 s. Mama looks up at the wall: two big round eyes blink, slowly. It is a small friendly owl.",
        "sound": [
          "a soft feather ruffle"
        ],
        "lines": [
          "f08",
          "f09"
        ]
      },
      {
        "n": 9,
        "page": 7,
        "action": "10 s. Close on Mama's nose: it twitches to one side, then the other. A breathing moment: 2 s of only sniffing before the line.",
        "sound": [
          "sniffs, left and right"
        ],
        "lines": [
          "f10"
        ]
      },
      {
        "n": 10,
        "page": 8,
        "action": "9 s. A tiny giggle is heard from one side before anything is seen. Mama's ears turn towards it; the camera turns slowly with her.",
        "sound": [
          "a tiny giggle, from one side"
        ],
        "lines": [
          "f11"
        ]
      },
      {
        "n": 11,
        "page": 9,
        "action": "10 s. Scene 3, found. The camera finds the old boot lying on its side; a small nose and a few prickles peep out. Mama pokes her nose in.",
        "sound": [
          "the tune, a happy rising phrase"
        ],
        "lines": [
          "f12"
        ]
      },
      {
        "n": 12,
        "page": 10,
        "action": "10 s. Inside the boot: Little Hedgehog curled up tight, round and prickly. He opens one eye and giggles.",
        "sound": [
          "giggles from both"
        ],
        "lines": [
          "f13"
        ]
      },
      {
        "n": 13,
        "page": 11,
        "action": "10 s. Mama curls up in the grass beside the boot. 3 s of stillness: a breathing moment.",
        "sound": [
          "crickets",
          "the tune, slow"
        ],
        "lines": [
          "f14"
        ]
      },
      {
        "n": 14,
        "page": 11,
        "action": "8 s. On the wall the owl hoots once, softly, and closes its eyes.",
        "sound": [
          "one soft owl hoot"
        ],
        "lines": [
          "f15"
        ]
      },
      {
        "n": 15,
        "page": 11,
        "action": "12 s. Closing image. Wide: the garden at night, the stars turning very slowly, the boot and the two hedgehogs still. Hold 6 s while the music ends, then stop. No autoplay, no next film.",
        "sound": [
          "the last notes of the music box",
          "crickets fading"
        ],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": [
      "large-cardboard-box-staples-removed",
      "cushion"
    ],
    "steps": [
      {
        "n": 1,
        "picture": "A big cardboard box, open at both ends, on a soft floor. The child crawls through it; the grown-up kneels at the far end, smiling.",
        "loop": true
      },
      {
        "n": 2,
        "picture": "The child sits inside the box, waving.",
        "loop": false
      },
      {
        "n": 3,
        "picture": "Child and grown-up walk around the box, hand in hand.",
        "loop": true
      },
      {
        "n": 4,
        "picture": "The child climbs over a cushion on the floor beside the box.",
        "loop": true
      },
      {
        "n": 5,
        "picture": "The whole little course: box and cushion, with four small pictures of the child going through, in, around and over.",
        "loop": false
      }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (staples out of cardboard boxes, edges taped; flaps never closed over a child) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,xe=`{
  "id": "a14",
  "ageGroups": [
    "2-3"
  ],
  "owner": "storytime",
  "lesson": "Help tidy up by putting each thing back in its place.",
  "cast": [
    "a14-lulu",
    "a14-baba",
    "a14-sari"
  ],
  "pages": [
    {
      "n": 1,
      "art": "Spring day in the pine woods: tall pine trunks, soft slanted bands of sunlight, a carpet of brown needles. A picnic blanket with a few cups, a picnic basket, a cloth bag, a ball and some peeled oranges. Baba sits peeling an orange; Lulu eats an orange segment, sitting down; her big brother Sari bounces the ball. Feeling: happy, relaxed. Calm area: the plain tree canopy across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 2,
      "art": "Baba stands and looks round at the mess, hands on hips, smiling: cups lying here and there, the ball rolled to a tree root, orange peels on the needles, the blanket rumpled. Lulu looks up at him. Feeling: comic 'oh dear', not cross. Calm area: the canopy across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 3,
      "art": "Baba holds the open picnic basket low; Lulu drops a cup into it, two more cups in her other hand. A small arc shows the cup's path into the basket. Calm area: the canopy across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 4,
      "art": "Lulu pushes the ball with both hands into the open cloth bag that Baba holds; the ball is halfway in. Calm area: the canopy across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 5,
      "art": "Her big brother Sari kneels and rolls up the picnic blanket from one end; Lulu watches, crouching, eyes full of an idea. Calm area: the canopy across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 6,
      "art": "The blanket is rolled up with Lulu inside it like a filling: only her round, grinning face peeps out of one end; Sari laughs, still holding the other end. Calm area: the canopy across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 7,
      "art": "Baba, Sari and Lulu (still in the blanket roll, face out) all laugh together, heads thrown back. Feeling: the biggest laugh of the book. Calm area: the canopy across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 8,
      "art": "Lulu walks along the path carrying a handful of orange peels to a simple bin by the path, Baba close behind her. Calm area: the canopy across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 9,
      "art": "The clean picnic spot: only pine needles and a few pinecones on the ground, in bands of sunlight. On a low branch, a jay (pinkish-brown body, a bright blue patch on its wing) sings with its beak open. The family is at the edge of the picture, ready to go. Calm area: the canopy across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 10,
      "art": "Last picture: the family walks home along the path through the pines: Baba with the basket, Sari with the rolled blanket, Lulu holding the bag with the ball, hand in hand with Baba. The jay flies overhead. Warm late light. Calm area: the canopy across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "l"
      },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 130,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "10 s. Scene 1, the picnic. Wide and still in the pine woods: bands of sunlight move very slowly; the family on the blanket. Keep the lower fifth calm for captions.",
        "sound": [
          "wind in the pines",
          "far birdsong",
          "gentle music: a light walking tune on a guitar"
        ],
        "lines": [
          "f01"
        ]
      },
      {
        "n": 2,
        "page": 1,
        "action": "9 s. Sari rolls the ball gently to Lulu; she stops it with both hands and laughs.",
        "sound": [
          "a soft ball on needles",
          "laughter"
        ],
        "lines": [
          "f02"
        ]
      },
      {
        "n": 3,
        "page": 2,
        "action": "9 s. Baba stands and stretches, then looks round at the mess. The camera pans slowly across cups, ball, peels and blanket.",
        "sound": [
          "the tune pauses on a funny little note"
        ],
        "lines": [
          "f03",
          "f04"
        ]
      },
      {
        "n": 4,
        "page": 3,
        "action": "10 s. Scene 2, tidy-up. Baba holds the basket low. Lulu drops in the cups, one, two, three, each with its own note.",
        "sound": [
          "three plinks",
          "three rising notes"
        ],
        "lines": [
          "f05",
          "f06"
        ]
      },
      {
        "n": 5,
        "page": 4,
        "action": "9 s. Lulu pushes the ball into the bag Baba holds open. It drops in with a soft bump.",
        "sound": [
          "a soft bump"
        ],
        "lines": [
          "f07",
          "f08"
        ]
      },
      {
        "n": 6,
        "page": 5,
        "action": "9 s. Sari kneels and rolls up the blanket from one end, slowly.",
        "sound": [
          "the soft swish of cloth"
        ],
        "lines": [
          "f09",
          "f10"
        ]
      },
      {
        "n": 7,
        "page": 6,
        "action": "10 s. Lulu lies down at the end of the blanket and the roll gathers her in; only her grinning face peeps out. 2 s of comic stillness after her line.",
        "sound": [
          "a muffled giggle"
        ],
        "lines": [
          "f11"
        ]
      },
      {
        "n": 8,
        "page": 7,
        "action": "9 s. Everyone laughs together; the camera gently bobs with the laughter.",
        "sound": [
          "big shared laughter",
          "the tune returns, bouncy"
        ],
        "lines": [
          "f12"
        ]
      },
      {
        "n": 9,
        "page": 8,
        "action": "10 s. Lulu carries the orange peels along the path and drops them into the bin by the path, Baba behind her.",
        "sound": [
          "footsteps on needles",
          "a soft drop"
        ],
        "lines": [
          "f13",
          "f14"
        ]
      },
      {
        "n": 10,
        "page": 9,
        "action": "10 s. Scene 3, clean and calm. The empty, clean picnic spot in bands of sunlight. No words for 4 s: a breathing moment.",
        "sound": [
          "wind in the pines"
        ],
        "lines": [
          "f15"
        ]
      },
      {
        "n": 11,
        "page": 9,
        "action": "10 s. A jay lands on a low branch, flashes its blue wing patch and sings.",
        "sound": [
          "a jay's call, clear and not too loud"
        ],
        "lines": []
      },
      {
        "n": 12,
        "page": 10,
        "action": "10 s. The family walks along the path, each carrying a thing: basket, rolled blanket, bag.",
        "sound": [
          "footsteps",
          "the walking tune"
        ],
        "lines": [
          "f16"
        ]
      },
      {
        "n": 13,
        "page": 10,
        "action": "15 s. Closing image. Wide: the path through the pines, the family small in the distance, the sunbands still. Then the path is empty and nothing moves. Hold 6 s while the music ends, then stop. No autoplay, no next film.",
        "sound": [
          "the last notes of the tune",
          "wind in the pines"
        ],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": [
      "big-box-and-little-box-staples-removed",
      "household-things-that-pass-the-tube-test"
    ],
    "steps": [
      {
        "n": 1,
        "picture": "A big cardboard box and a little cardboard box side by side on the floor.",
        "loop": false
      },
      {
        "n": 2,
        "picture": "The child walks back carrying one thing from round the home: a pot.",
        "loop": true
      },
      {
        "n": 3,
        "picture": "The child holds up a sock beside a pot, looking from one to the other; the grown-up crouches beside them.",
        "loop": false
      },
      {
        "n": 4,
        "picture": "The child drops the pot into the big box.",
        "loop": true
      },
      {
        "n": 5,
        "picture": "Both boxes filled: a pot, a shoe and a soft toy in the big box; a sock and a wooden spoon in the little box. Child and grown-up clap.",
        "loop": false
      }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (tube test; no laces, no plastic bags; staples out of boxes) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,Se=`{
  "id": "a15",
  "ageGroups": [
    "2-3"
  ],
  "owner": "storytime",
  "lesson": "Take turns with a toy: my turn, then your turn.",
  "cast": [
    "a15-lulu",
    "a15-adam",
    "a15-mama"
  ],
  "pages": [
    {
      "n": 1,
      "art": "Autumn morning on a sandy beach: the sea as three flat layered bands of blue, soft low waves, a pale sky. Lulu, holding Mama's hand, waves at Adam, who sits on the sand. Adam's father sits on a towel close behind him (a background figure, not part of the story). Feeling: a happy surprise, two friends. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 2,
      "art": "Close: one bright red bucket on the sand, exactly between Lulu and Adam, who both look at it. Calm area: the plain sand across the bottom.",
      "zone": {
        "side": "full",
        "v": "bottom",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 3,
      "art": "Lulu holds the red bucket to her chest; Adam reaches out for it with both hands, eyes on the bucket. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 4,
      "art": "Tug of war: both children pull the bucket, leaning back; a spray of sand dots flies up between them. Comic and lively, nobody hurt. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 5,
      "art": "Both children sit on the sand crying, mouths open, a few tears; the bucket lies on its side between them. At the edge of the picture, a little snail on the sand peeps out of its round shell, eyes on stalks. Sad but small and safe. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 6,
      "art": "Mama kneels between them and smooths a flat patch of sand with her open hand; she has set the bucket upright in the middle. Both children watch her, tears drying. Feeling: calm returning. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 7,
      "art": "Lulu drops a handful of sand into the bucket while Adam waits, his own handful ready. Small arcs of sand show the movement. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 8,
      "art": "Rhythm picture: Lulu and Adam kneel facing each other over the bucket, which is now full to the brim; their hands are a soft blur of turns. Both smile. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 9,
      "art": "The bucket has been flipped and lifted: a smooth round sandcastle stands on the sand. Lulu and Adam pat its sides; Mama holds the empty bucket up, smiling. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 10,
      "art": "The little snail has climbed to the very top of the sandcastle and stretches its eye stalks up high, a faint shiny trail behind it. Lulu and Adam clap, laughing. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 11,
      "art": "Last picture: Lulu and Adam both hold the red bucket handle together, ready to fill it again; the sandcastle with the snail on top beside them, waves sliding in as flat bands. Warm and bright. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "l"
      },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 140,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "10 s. Scene 1, the beach. Wide and still: the sea as flat bands, small waves sliding in and out. Hold 3 s, then Lulu and Mama walk in. Keep the lower fifth calm for captions.",
        "sound": [
          "soft waves",
          "a far seagull",
          "gentle music: a light tune on a marimba"
        ],
        "lines": [
          "f01"
        ]
      },
      {
        "n": 2,
        "page": 1,
        "action": "9 s. Lulu sees Adam and waves; Adam waves back from the sand.",
        "sound": [
          "the tune, a happy phrase"
        ],
        "lines": [
          "f02",
          "f03"
        ]
      },
      {
        "n": 3,
        "page": 2,
        "action": "8 s. Close on the red bucket on the sand between them. Both look at it. The music stops on one note.",
        "sound": [
          "one held note"
        ],
        "lines": [
          "f04"
        ]
      },
      {
        "n": 4,
        "page": 3,
        "action": "8 s. Lulu picks up the bucket and hugs it; Adam reaches for it.",
        "sound": [
          "waves"
        ],
        "lines": [
          "f05"
        ]
      },
      {
        "n": 5,
        "page": 4,
        "action": "9 s. Scene 2, pull. Tug of war: they pull, lean back, and sand sprays up between them. Both sit down hard on the soft sand. Comic, never rough.",
        "sound": [
          "two little grunts",
          "a soft spray of sand"
        ],
        "lines": [
          "f06"
        ]
      },
      {
        "n": 6,
        "page": 5,
        "action": "9 s. Both cry, small and short. A little snail peeps out of its shell and looks at them. 2 s of only waves after the line.",
        "sound": [
          "two small cries",
          "waves"
        ],
        "lines": [
          "f07"
        ]
      },
      {
        "n": 7,
        "page": 6,
        "action": "10 s. Scene 3, turns. Mama kneels, smooths a patch of sand with her open hand and sets the bucket upright between them. Her voice is calm and kind.",
        "sound": [
          "a soft brush of sand",
          "the tune returns, slow"
        ],
        "lines": [
          "f08"
        ]
      },
      {
        "n": 8,
        "page": 7,
        "action": "10 s. Lulu drops a handful of sand into the bucket (one note), then Adam (another note).",
        "sound": [
          "two soft pours of sand",
          "two notes"
        ],
        "lines": [
          "f09",
          "f10"
        ]
      },
      {
        "n": 9,
        "page": 8,
        "action": "12 s. The turns become music: Lulu, Adam, Lulu, Adam, one note each, faster and happier, until the bucket is full to the top.",
        "sound": [
          "a little four-note melody, repeated"
        ],
        "lines": [
          "f11",
          "f12"
        ]
      },
      {
        "n": 10,
        "page": 9,
        "action": "10 s. Mama flips the bucket over; the children pat it twice; Mama lifts it slowly. A round sandcastle stands.",
        "sound": [
          "two pats",
          "a soft 'ta-da' chord"
        ],
        "lines": [
          "f13",
          "f14"
        ]
      },
      {
        "n": 11,
        "page": 10,
        "action": "10 s. The snail climbs, slowly and steadily, to the very top of the castle and stretches its eye stalks up high.",
        "sound": [
          "a tiny soft slide",
          "a rising run of notes"
        ],
        "lines": [
          "f15"
        ]
      },
      {
        "n": 12,
        "page": 10,
        "action": "8 s. Lulu and Adam clap and laugh. No words: a breathing moment.",
        "sound": [
          "clapping",
          "laughter"
        ],
        "lines": []
      },
      {
        "n": 13,
        "page": 11,
        "action": "10 s. Both children take hold of the bucket handle together, not pulling, ready to start again.",
        "sound": [
          "the tune, its last phrase"
        ],
        "lines": [
          "f16",
          "f17"
        ]
      },
      {
        "n": 14,
        "page": 11,
        "action": "14 s. Closing image. Wide: two small figures by the sandcastle, the snail on top, the waves sliding in. Then nothing moves but the gentle waves. Hold 6 s while the music ends, then stop. No autoplay, no next film.",
        "sound": [
          "the last note of the tune",
          "soft waves"
        ],
        "lines": []
      }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": [
      "towel",
      "soft-toy"
    ],
    "steps": [
      {
        "n": 1,
        "picture": "A soft toy lies in the middle of a bath towel spread on the floor.",
        "loop": false
      },
      {
        "n": 2,
        "picture": "The child holds two corners of the towel and the grown-up holds the other two, facing each other.",
        "loop": false
      },
      {
        "n": 3,
        "picture": "Both lift the towel together, low, the toy lying safely in the middle.",
        "loop": false
      },
      {
        "n": 4,
        "picture": "They walk slowly across the room, watching each other, towards a mat marked as 'home' by a cushion.",
        "loop": true
      },
      {
        "n": 5,
        "picture": "The toy is set down on the home mat; child and grown-up swap sides, smiling.",
        "loop": true
      }
    ],
    "checkedAgainst": "docs/story-room/age-2-3.md section 7 (clear floor, walking only, soft toy only) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,Ce=`{
  "id": "b01",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Count to ten and know that the last number counted tells how many there are.",
  "cast": ["b01-amir", "b01-aunt"],
  "pages": [
    {
      "n": 1,
      "art": "Wide view of rolling hills above a small village at the end of an autumn day. The sky is flat bands of gold, peach and soft purple; the sun is a half disc sinking behind the far hill. Dry golden grass, a few grey rocks, one old carob tree as a dark round shape on the slope. Amir and his aunt stand on the hillside, small, among ten goats grazing (one goat puppet repeated in brown, grey and black-and-white, with Speckle the smallest: white with brown speckles, at the edge). Feeling: calm, golden, the end of a good day. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "A stony path winds down the hill toward the village. The goats walk down it in a line, bells swinging under their chins; Auntie walks in front with her staff, Amir in the middle of the line. Last of all, a little apart, Speckle stretches her neck to nibble a dry flower beside the path. Feeling: a happy, bouncy procession; a smile at the little one at the back. Calm area: the plain hillside in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "A low stone wall makes a goat pen at the edge of the village, with a wooden gate swung open. Amir stands by the gate post, one finger pointing. A goat is in mid-jump through the gateway; two goats are already inside; the rest wait on the path. Auntie leans on the wall, watching him. Feeling: a game, a counting beat. No numbers anywhere in the picture. Calm area: the evening sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Inside view of the pen: nine goats settling, one still mid-hop. Outside the gate, the stony path is empty, going up into the dusk. Amir stands proud, chin up, hands on hips. Feeling: pleased with himself, a job done (so he thinks). Calm area: the empty path and sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Close on Auntie and Amir at the gate. Auntie has stopped, eyebrows raised, looking from the goats to Amir; one hand lifted as if to say 'wait'. Amir's proud smile is slipping into a puzzled look. Behind them the goats munch, unconcerned. Feeling: a little surprise, not alarm. Calm area: the stone wall in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Amir walks slowly among the goats inside the pen, one hand resting on a goat's warm back; small soft curved lines show each touch (no letters). He is concentrating, tongue at the corner of his mouth. Nine goats in a loose row. Feeling: careful, serious counting. Calm area: the sky above the pen, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "A row of goat faces looking at the reader, each a little different: the big brown goat, the old grey goat with a beard, a black-and-white one, and the others. At the end of the row an empty space, drawn as a soft gap of straw. Amir peers along the row, finger on his chin. Feeling: a guessing game the child can join. Calm area: the plain straw floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Amir and Auntie walk back up the stony path, holding hands, Auntie's staff in her other hand. The light is purple now; long soft shadows; the hills are flat bands of violet and dark blue. Amir has one hand cupped at his mouth, calling. The grass bends a little in the wind. Feeling: a small worry, but together. Calm area: the darkening sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Higher on the hill, near the old carob tree, a dark round shape against the violet sky. The first star is a single small point of light. Amir stands very still, head tilted, listening; Auntie behind him with a finger to her lips. From the shadow under the tree, two tiny curved sound lines. Feeling: hush, listening, hope. Calm area: the sky across the top, around the star.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Under the carob tree: Speckle, the smallest goat, white with brown speckles, wedged snugly between two grey rocks, completely calm, chewing a purple thistle flower, one ear flopped. Amir bends towards her, laughing with relief. Feeling: relief and a laugh. Calm area: the dark ground in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Amir kneels and lifts Speckle out from between the rocks, his arms around her middle; Auntie kneels beside him with her hands ready to help, laughing. Speckle's legs kick a little; a bit of thistle still in her mouth. Feeling: warm, funny, safe. Calm area: the starry sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Back at the pen in the starlight. Amir stands at the open gate pointing at the goats inside, counting; Speckle is in mid-hop through the gateway, the last one in. Auntie watches from the wall, smiling. No numbers in the picture. Feeling: excitement building to the last beat. Calm area: the night sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Night. Auntie closes the wooden gate; inside, ten goats are settling down together, Speckle curled against the big brown goat. Amir leans on the gate, looking up at a sky with a scattering of stars, smiling. A few warm windows glow in the village below. Last picture of the book: peaceful and complete. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 250,
    "shots": [
      { "n": 1, "page": 1, "action": "12 s. Scene 1, evening on the hills. Fade up on flat bands of gold and purple sky; the sun sinks slowly behind the far hill. Slow pan across the slope to the goats grazing. Keep the lower fifth calm for captions in every shot.", "sound": ["evening wind in dry grass", "a few goat bells, far away", "gentle music"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "8 s. Auntie lifts her staff and calls; one by one the goats raise their heads. Amir skips to her side.", "sound": ["bells, closer"], "lines": ["f02"] },
      { "n": 3, "page": 2, "action": "10 s. The goats trot down the stony path in a line (one goat puppet repeated, colours varied), bells swinging in time with the music. No words: let the procession bounce.", "sound": ["goat bells in rhythm", "hooves on stones", "bouncy music"], "lines": [] },
      { "n": 4, "page": 2, "action": "8 s. At the back, Speckle stops to nibble a dry flower. Amir turns round and beckons with both hands; Speckle trots to catch up.", "sound": ["a tiny munch", "a quick trot of little hooves"], "lines": ["f03"] },
      { "n": 5, "page": 2, "action": "7 s. Wide: the line of goats winding down towards the village; the sky turning peach.", "sound": ["bells", "music"], "lines": ["f04"] },
      { "n": 6, "page": 3, "action": "8 s. Scene 2, the count. Auntie swings the wooden gate of the stone pen open; Amir takes his place by the gate post.", "sound": ["a wooden gate creak"], "lines": ["f05"] },
      { "n": 7, "page": 3, "action": "12 s. The goats hop through the gate one per beat while Amir points at each. Each hop lands on a soft drum beat. The numbers are only heard, never shown.", "sound": ["one soft drum beat per goat", "hooves landing on straw"], "lines": ["f06"] },
      { "n": 8, "page": 4, "action": "10 s. Four more hops on the beat. Then the beat stops: the path behind the gate is empty. Hold 2 s on the empty path.", "sound": ["drum beats", "then only the wind"], "lines": ["f07"] },
      { "n": 9, "page": 4, "action": "4 s. Amir, proud, hands on hips.", "sound": ["a bright little chord"], "lines": ["f08"] },
      { "n": 10, "page": 5, "action": "7 s. Auntie stops; her eyebrows rise; she looks from the pen to Amir.", "sound": ["the music pauses"], "lines": ["f09"] },
      { "n": 11, "page": 5, "action": "5 s. Amir's puzzled face turns determined. He nods.", "sound": ["a small hopeful note"], "lines": ["f10"] },
      { "n": 12, "page": 6, "action": "14 s. Inside the pen, Amir walks slowly from goat to goat, a hand on each warm back. Each touch makes a soft plink. He counts quietly; we hear only the end of the count.", "sound": ["a soft plink for each touch", "goats munching"], "lines": ["f11"] },
      { "n": 13, "page": 6, "action": "6 s. Amir's hand on the last goat. Beyond it, an empty patch of straw. No words; hold.", "sound": ["one low note"], "lines": [] },
      { "n": 14, "page": 7, "action": "8 s. Quick close-ups along the row of goat faces: the big brown goat, the old grey goat, the black-and-white goat. The last place is empty.", "sound": ["a little question-mark tune"], "lines": ["f12"] },
      { "n": 15, "page": 7, "action": "6 s. Amir turns and looks up at the darkening path. The music becomes quieter and a little worried. No words.", "sound": ["wind", "soft, worried music"], "lines": [] },
      { "n": 16, "page": 8, "action": "7 s. Auntie shuts the gate on the nine goats and holds out her hand; Amir takes it. No words.", "sound": ["the gate latch clicks"], "lines": [] },
      { "n": 17, "page": 8, "action": "12 s. Scene 3, the search. Amir and Auntie climb the stony path in purple light, long shadows behind them. Amir cups his hands and calls.", "sound": ["footsteps on stones", "wind"], "lines": ["f13"] },
      { "n": 18, "page": 8, "action": "7 s. The grass bands sway in the wind. Nobody answers.", "sound": ["wind only"], "lines": ["f14"] },
      { "n": 19, "page": 9, "action": "10 s. The first star blinks on, a tiny point of light. Amir stops and stands very still; Auntie puts a finger to her lips. Hold 3 s of silence.", "sound": ["a single soft chime for the star", "then near silence"], "lines": [] },
      { "n": 20, "page": 9, "action": "7 s. The camera drifts slowly towards the dark round shape of the old carob tree.", "sound": ["a hush, crickets beginning"], "lines": ["f15"] },
      { "n": 21, "page": 9, "action": "4 s. From under the tree: a tiny bleat. Amir's head turns. No words.", "sound": ["a tiny goat bleat"], "lines": [] },
      { "n": 22, "page": 10, "action": "8 s. Scene 4, found. Under the tree, Speckle sits wedged between two rocks, calmly chewing a thistle; the purple flower bobs as she chews. Amir laughs with relief.", "sound": ["crunchy chewing", "Amir's relieved laugh"], "lines": ["f16"] },
      { "n": 23, "page": 10, "action": "6 s. Auntie laughs and shakes her head.", "sound": ["warm laughter"], "lines": ["f17"] },
      { "n": 24, "page": 11, "action": "8 s. Amir kneels and lifts Speckle out, arms round her middle; Auntie's hands are ready beside him. Speckle kicks once and settles.", "sound": ["a little scrabble of hooves", "a happy bleat"], "lines": ["f18"] },
      { "n": 25, "page": 11, "action": "12 s. Walking down the hill under the stars: Speckle trots close at Amir's heels, Auntie beside them. Warm music; no words.", "sound": ["footsteps", "warm music", "crickets"], "lines": [] },
      { "n": 26, "page": 12, "action": "9 s. Scene 5, ten. At the pen, Amir points at each goat inside on the soft drum beat, as before.", "sound": ["one soft drum beat per goat"], "lines": ["f19"] },
      { "n": 27, "page": 12, "action": "6 s. On the tenth beat Speckle hops through the gate, the last one in. A bright chord.", "sound": ["the tenth drum beat", "a bright chord"], "lines": ["f20"] },
      { "n": 28, "page": 13, "action": "7 s. Auntie closes the gate and smiles at Amir.", "sound": ["the gate latch clicks"], "lines": ["f21"] },
      { "n": 29, "page": 13, "action": "7 s. Amir leans on the gate and looks up at the stars.", "sound": ["crickets", "music, soft"], "lines": ["f22"] },
      { "n": 30, "page": 13, "action": "14 s. Closing image: the pen at night, ten goats settling together, Speckle curled against the big brown goat; stars come out slowly in the sky. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the music", "crickets"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["chalk-or-paper-and-crayon", "ten-large-pinecones-or-fist-sized-stones"],
    "steps": [
      { "n": 1, "picture": "A child and a grown-up kneel by a chalk 'pen' of ten squares (two rows of five) on a pavement; one big pinecone sits in each square. The child touches each pinecone with one finger, counting.", "loop": false },
      { "n": 2, "picture": "The child covers both eyes with their hands. The grown-up lifts one pinecone out of its square and hides it behind their back.", "loop": false },
      { "n": 3, "picture": "The child counts again, touching each pinecone; one square is empty. The grown-up shows the hidden pinecone, smiling. Two curved arrows between the child and the grown-up show that they swap roles.", "loop": true }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,we=`{
  "id": "b02",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Respect a classmate by listening quietly while they speak.",
  "cast": ["b02-maya", "b02-drum-boy", "b02-duck-girl", "b02-layla", "b02-whistle-boy", "b02-bell-girl", "b02-rattle-boy"],
  "pages": [
    {
      "n": 1,
      "art": "A kindergarten room on a grey winter morning. A big window on one side shows rain as slanted grey-blue streaks; drops run down the glass. Inside it is warm: yellow lamplight, a round rug, coat hooks. Maya stands by the hooks in her red boots, one hand closed in a small fist held against her jumper, looking at it with a secret little smile. Feeling: cosy, a small private treasure. Calm area: the plain wall above the hooks, across the top of the picture.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Seen from a little above: six children sit in a circle on the round rug, Teacher Layla sitting on the rug with them, not on a chair. The boy with the drum sits in his wheelchair at the far side of the circle, a toy drum on his lap. The girl with the yellow duck sits beside him. The other three hold a whistle, a little bell and a rattle. Maya sits nearest us, hand still closed. Rain on the window behind. Feeling: expectant, a bit fizzy. Calm area: the floor in the bottom band, below the rug.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "The boy with the drum, in his wheelchair, beating his toy drum with both sticks raised high and a huge grin; beside him the girl with the duck squeezes it, cheeks puffed. Little curved 'sound lines' (no letters) spring from the drum and the duck. The other children lean back, laughing. Maya, at the edge of the picture, laughs a little too, her fist still closed. Feeling: noisy fun. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "The whole circle at full volume: the whistle blown with red cheeks, the bell shaken, the rattle rattled, the drum and the duck still going; children with hands over their ears, laughing. The rain is heavier on the window. Maya is the only still one, small in the middle of the noise. Feeling: loud and getting louder. Calm area: the window wall across the top, kept to flat rain bands.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Maya stands up in the circle and opens her hand towards the others: on her palm lies a curly white-and-pink sea shell, drawn larger than life so the child reading can see it clearly. A soft light seems to catch it. Teacher Layla looks at her, warm and attentive; the others are still fidgeting with their noisy things. Feeling: brave, hopeful. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Maya speaking, her mouth small; around her the noise has started again: the drum sticks up, the duck squeezed, the whistle at a mouth. Her words are not drawn. The other children are looking at their own toys, not at her. Feeling: lost in the noise; nobody means harm. Calm area: the floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Close on Maya: her fist closed tight around the shell, her head bowed, looking down at her red boots; her shoulders a little hunched. The noisy circle behind her is blurred and faded. Feeling: small, sad, about to give up. Calm area: the faded background across the top.",
      "zone": { "side": "full", "v": "top", "size": "l" },
      "image": null
    },
    {
      "n": 8,
      "art": "Across the circle, the boy with the drum has stopped. His drumsticks rest across his lap, on the drum; his eyes are on Maya's closed hand; one finger is raised to his lips. The rest of the circle is still noisy around him. Feeling: the turn of the story; a quiet, kind decision. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The girl with the duck copies him: duck lowered into her lap, finger on her lips. Next to her the whistle drops from a mouth, the bell is held still, the rattle is laid on the rug. One child after another has a finger to their lips, like a wave travelling round the circle. Feeling: something spreading, a game of quiet. Calm area: the floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "The whole circle is quiet. Teacher Layla, smiling, has a finger to her lips too. Every face turns towards Maya. The window shows the rain clearly now: it is the only thing moving in the picture. Feeling: hush, waiting. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Maya opens her hand again and lifts the shell to her ear, eyes half closed, whispering. The others lean in towards her, very still. Feeling: a secret being shared. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "The boy with the drum leans forward in his wheelchair; Maya holds the shell to his ear. His eyes are wide, his mouth an O. Behind the shell, faint and dreamlike, a few flat bands of blue sea curl out of the spiral (an imagined picture, soft and pale). Feeling: wonder. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Seen from above again: the shell travels round the circle from hand to hand. Each child holds it to an ear in turn: one listening with eyes shut, one smiling, the girl with the duck with a hand over her own mouth to stay quiet. Drum, duck, whistle, bell and rattle lie still on the rug. Feeling: calm, shared delight. Calm area: the floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "The shell is back in Maya's open hand. She sits up straight, chin lifted, smiling, talking; everybody in the circle is looking at her and listening, Teacher Layla too. Outside, the rain still falls. Last picture of the book: warm and bright. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 265,
    "shots": [
      { "n": 1, "page": 1, "action": "10 s. Scene 1, the rainy morning. Start on black with only the sound of rain, 3 s. Fade up on the kindergarten window: rain streaks slide down as flat bands. Slow push in. Keep the lower fifth calm for captions in every shot.", "sound": ["steady rain", "rain drumming on a roof"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "7 s. Inside, by the coat hooks: Maya hangs up her coat with one hand; the other hand stays closed in a fist.", "sound": ["rain, softer, from inside", "a coat hook clink"], "lines": ["f02"] },
      { "n": 3, "page": 1, "action": "8 s. Close on Maya's fist. She opens it a crack: a glimpse of pink-white shell. She whispers to it, then closes her hand again with a small smile.", "sound": ["a tiny chime when the shell shows"], "lines": ["f03"] },
      { "n": 4, "page": 2, "action": "8 s. Wide from above: the children come to the round rug and sit in a circle; the boy with the drum wheels himself into his place; Teacher Layla sits down on the rug with them. No words: let the music and the room settle.", "sound": ["children's chatter, soft", "wheelchair wheels on the floor", "light, curious music"], "lines": [] },
      { "n": 5, "page": 2, "action": "9 s. Teacher Layla, cross-legged, smiles round the circle and opens her hands.", "sound": ["the music settles"], "lines": ["f04", "f05"] },
      { "n": 6, "page": 3, "action": "6 s. Scene 2, the loud circle. The boy with the drum lifts both sticks high, grinning.", "sound": ["a drumroll starting"], "lines": ["f06"] },
      { "n": 7, "page": 3, "action": "6 s. Bum, bum, BUM: the sticks bounce, the drum skin jumps, two children flinch and then laugh. A sound joke: no words.", "sound": ["toy drum: bum, bum, BUM", "laughter"], "lines": [] },
      { "n": 8, "page": 3, "action": "6 s. The girl with the duck squeezes it twice and laughs.", "sound": ["rubber duck: squeak, squeak"], "lines": ["f07"] },
      { "n": 9, "page": 4, "action": "5 s. The whistle: a boy blows it with red cheeks; the others cover their ears, giggling.", "sound": ["a long whistle: peeeep"], "lines": [] },
      { "n": 10, "page": 4, "action": "8 s. The camera circles slowly round the rug while every sound plays at once: drum, duck, whistle, bell, rattle, laughter, rain. Each new sound adds to the pile.", "sound": ["drum", "squeak", "whistle", "little bell", "rattle", "laughter", "rain"], "lines": ["f08"] },
      { "n": 11, "page": 4, "action": "6 s. Wide: everyone laughing. Maya laughs a little too, her fist still closed. The noise holds; no words.", "sound": ["the whole noisy room"], "lines": [] },
      { "n": 12, "page": 5, "action": "7 s. Scene 3, Maya's turn. Teacher Layla turns to Maya and nods. The noise drops a little, but does not stop.", "sound": ["the noise, a little lower"], "lines": ["f09"] },
      { "n": 13, "page": 5, "action": "9 s. Maya stands and opens her hand slowly. Close-up: the shell on her palm; light runs along its curl. Hold 2 s of quiet on the shell before the shot ends.", "sound": ["a soft chime", "the room noise ducks under it"], "lines": [] },
      { "n": 14, "page": 6, "action": "7 s. Maya speaks, very small. Halfway through her line, the drum and the duck start again and cover the end of it.", "sound": ["drum", "squeak"], "lines": ["f10"] },
      { "n": 15, "page": 6, "action": "6 s. Maya's mouth moves; we hear only the noise of the room. Nobody looks at her; nobody is unkind, they are just busy with their toys.", "sound": ["drum", "squeak", "whistle", "laughter"], "lines": ["f11"] },
      { "n": 16, "page": 7, "action": "9 s. Close on Maya: her hand closes round the shell; she looks down at her red boots. The room's noise fades under a single low, sad note. No words: let the feeling land.", "sound": ["one low note", "the room noise, muffled, far away"], "lines": [] },
      { "n": 17, "page": 7, "action": "8 s. Hold on Maya. Her line is her thought, spoken softly over the shot (her lips do not move). Hold 2 s after it.", "sound": ["the low note fades"], "lines": ["f12"] },
      { "n": 18, "page": 8, "action": "7 s. Scene 4, the hush. Across the circle, the boy with the drum stops mid-beat, sticks still in the air. He is looking at Maya's closed hand. The drum sound is the first to leave the room.", "sound": ["the drum stops", "the other sounds go on"], "lines": [] },
      { "n": 19, "page": 8, "action": "7 s. He lays the sticks across his lap and raises one finger to his lips.", "sound": ["sticks laid on the drum, a soft tap"], "lines": ["f13"] },
      { "n": 20, "page": 9, "action": "6 s. The girl with the duck sees him, lowers her duck and copies him. The squeak leaves the sound.", "sound": ["the squeaking stops"], "lines": ["f14"] },
      { "n": 21, "page": 9, "action": "6 s. Round the circle, one by one: the whistle drops, the bell is held still, the rattle is laid down. Each sound stops exactly when its toy stops. Fingers go to lips like a wave.", "sound": ["whistle stops", "bell stops", "rattle stops"], "lines": ["f15"] },
      { "n": 22, "page": 10, "action": "6 s. Teacher Layla smiles and puts a finger to her lips too. No words.", "sound": ["only the rain"], "lines": [] },
      { "n": 23, "page": 10, "action": "12 s. Wide and still: six quiet children, every face towards Maya. Only the rain moves, on the window. Hold 5 s of nothing but rain before the line, and 3 s after it.", "sound": ["rain on the roof", "rain on the window"], "lines": ["f16"] },
      { "n": 24, "page": 11, "action": "7 s. Scene 5, the shell sings. Maya opens her hand again and lifts the shell to her ear; the others lean in.", "sound": ["rain, soft"], "lines": [] },
      { "n": 25, "page": 11, "action": "8 s. Close on Maya, eyes half closed. She whispers her two lines with a breath between them.", "sound": ["rain, softer still"], "lines": ["f17", "f18"] },
      { "n": 26, "page": 11, "action": "10 s. The camera moves into the shell's spiral, which opens into a pale, dreamlike sea: flat blue bands gently rising and falling. Pure sound, no words.", "sound": ["a faint sea hush, like breath", "the rain fades under it"], "lines": [] },
      { "n": 27, "page": 12, "action": "7 s. Back in the room: the boy with the drum leans forward in his wheelchair; Maya holds the shell to his ear. His eyes go wide.", "sound": ["faint sea hush"], "lines": [] },
      { "n": 28, "page": 12, "action": "7 s. He whispers, amazed. Hold 2 s on his face after the line.", "sound": ["faint sea hush"], "lines": ["f19"] },
      { "n": 29, "page": 13, "action": "10 s. The shell travels round the circle, hand to hand: short close-ups of each face listening (about 1.5 s each). With each face the sea sound swells a little.", "sound": ["the sea hush, a little louder each time", "gentle music returns"], "lines": ["f20"] },
      { "n": 30, "page": 13, "action": "6 s. The girl with the duck listens and giggles without a sound, a hand over her mouth. No words.", "sound": ["sea hush", "a tiny muffled giggle"], "lines": [] },
      { "n": 31, "page": 14, "action": "7 s. Scene 6, heard. The shell comes back to Maya. She sits up straight, chin lifted, and asks the circle.", "sound": ["rain", "warm music"], "lines": ["f21"] },
      { "n": 32, "page": 14, "action": "6 s. The children nod; the boy with the drum answers, then taps a tiny, soft rain rhythm on his chair arm with one finger.", "sound": ["a soft finger tap, tap, tap, in time with the rain"], "lines": ["f22"] },
      { "n": 33, "page": 14, "action": "6 s. Wide: Maya talking, everyone looking at her.", "sound": ["warm music"], "lines": ["f23"] },
      { "n": 34, "page": 14, "action": "8 s. Teacher Layla catches Maya's eye and nods. Maya begins her story; her voice goes on softly under the music.", "sound": ["music, warm", "rain"], "lines": ["f24"] },
      { "n": 35, "page": 14, "action": "12 s. Closing image, from above: the circle, quiet and listening, the shell in Maya's open hand at its centre; rain on the window. Nothing moves except the rain. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the music", "rain"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["short-smooth-stick-or-wooden-spoon"],
    "steps": [
      { "n": 1, "picture": "A grown-up and two children sit in a small circle on the floor. One child holds a short, smooth stick and is talking; the other two look at the speaker with closed mouths and still hands.", "loop": false },
      { "n": 2, "picture": "The stick passes to the next child. That child turns to the first child and says something back (a speech bubble with a small drawing of what the first child talked about, no letters).", "loop": true },
      { "n": 3, "picture": "The same child now talks about their own thing (a second speech bubble with a different small drawing); the others listen. An arrow shows the stick will go on round the circle.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 22 Nov 2026"
  }
}
`,Te=`{
  "id": "b03",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "When you are angry, say what is wrong with words, not with your hands.",
  "cast": ["b03-maya", "b03-sari", "b03-karim"],
  "pages": [
    {
      "n": 1,
      "art": "A hot summer morning in the paved front courtyard of a low block of flats, in low golden sun. Maya, in her sun hat, kneels on the paving in front of the entrance steps beside an open box of coloured chalk sticks. On the raised ground-floor terrace balcony, in front of its glass door, Sari’s father, Baba Karim, leans on the railing with a watering can by his pot plants, watching her. Feeling: easy, warm, the whole morning ahead. Calm area: the pale wall of the building across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "layout": "band",
      "keep": [[0.62, 0.39, 0.15, 0.2], [0.33, 0.64, 0.27, 0.25]],
      "image": "pages/01.webp"
    },
    {
      "n": 2,
      "art": "Seen from above: Maya has drawn a giant chalk sun across the grey pavement slabs: a big yellow circle with an orange middle, nearly as wide as Maya is tall. She sits back on her heels, yellow chalk dust on her fingers and knees, admiring it. Feeling: pride, a big achievement. Calm area: the plain pavement in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "l" },
      "layout": "wave",
      "keep": [[0.6, 0.18, 0.3, 0.34], [0.03, 0.36, 0.57, 0.19]],
      "image": "pages/02.webp"
    },
    {
      "n": 3,
      "art": "Sari, in a bike helmet, whizzes round the corner of the building on his scooter, leaning forward, grinning, looking ahead down the street, not at the ground. His front wheel has just crossed the chalk sun, leaving a smudged grey stripe straight through the middle. A few curved speed lines behind him (no letters). Maya, at the edge of the picture, gasps. Feeling: a sudden, fast surprise. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "layout": "wave",
      "keep": [[0.02, 0.36, 0.22, 0.36], [0.44, 0.37, 0.42, 0.45]],
      "image": "pages/03.webp"
    },
    {
      "n": 4,
      "art": "Close on Maya: her face is red, warm orange and red colour rising behind her like heat from a road; her hands are tight fists at her sides; her shoulders are up. Sari, a little way off, has stopped his scooter but does not yet see what happened. Feeling: hot, big anger, held inside. Calm area: the plain pavement in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "layout": "split",
      "areas": [{ "side": "right", "v": "top" }, { "side": "full", "v": "bottom" }],
      "keep": [[0.12, 0.17, 0.25, 0.42], [0.64, 0.25, 0.2, 0.28], [0.05, 0.57, 0.86, 0.14]],
      "image": "pages/04.webp"
    },
    {
      "n": 5,
      "art": "Maya stamps one foot on the pavement (a few small curved lines around her foot) and shouts, mouth wide, one arm pointing at the stripe through her sun. Her fists are open now: one hand points, the other is pressed to her side. Sari's eyebrows shoot up. On the balcony, Baba Karim has straightened, listening, but stays where he is. Feeling: loud, clear, honest. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "layout": "wrap",
      "areas": [{ "side": "left", "v": "top" }],
      "keep": [[0.63, 0.38, 0.15, 0.3], [0.14, 0.58, 0.42, 0.3]],
      "image": "pages/05.webp"
    },
    {
      "n": 6,
      "art": "Sari stands beside his scooter, looking down at the chalk sun and the stripe his wheel made. His cheeks are pink; one hand rubs the back of his helmet. He looks sorry. Maya, arms folded, is still breathing hard. Feeling: the anger meets an apology; things begin to cool. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "layout": "wrap",
      "areas": [{ "side": "left", "v": "top" }],
      "keep": [[0.62, 0.02, 0.38, 0.27], [0.2, 0.4, 0.26, 0.42], [0.58, 0.4, 0.24, 0.4]],
      "image": "pages/06.webp"
    },
    {
      "n": 7,
      "art": "Close, from above: the chalk sun with its grey stripe running out from the middle like a long straight ray. Maya's face at the edge, looking at it with her head tilted; the red glow behind her is fading to soft yellow. Feeling: cooling down; an idea arriving. Calm area: the plain pavement in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "layout": "band",
      "keep": [[0.2, 0.28, 0.33, 0.28], [0.25, 0.52, 0.3, 0.12]],
      "image": "pages/07.webp"
    },
    {
      "n": 8,
      "art": "Sari has laid his scooter down on its side by the wall. He crouches by the chalk box and holds up a yellow chalk stick towards Maya, eyebrows raised in a question. Maya, arms unfolding, gives a small nod. Feeling: a shy offer, accepted. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "layout": "wave",
      "keep": [[0.3, 0.6, 0.48, 0.27]],
      "image": "pages/08.webp"
    },
    {
      "n": 9,
      "art": "Seen from above: Maya and Sari kneel on opposite sides of the sun, both drawing beams outward: long straight beams, short ones, wiggly ones, in yellow and orange. Chalk dust on both of them. The grey stripe is now one beam among many. Feeling: busy, happy teamwork. Calm area: the plain pavement in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "layout": "split",
      "areas": [{ "side": "full", "v": "top" }, { "side": "full", "v": "bottom" }],
      "keep": [[0.28, 0.31, 0.45, 0.17], [0.3, 0.47, 0.3, 0.19]],
      "image": "pages/09.webp"
    },
    {
      "n": 10,
      "art": "Close on the sun's face: Sari draws two round eyes; Maya draws a wide smile and then, laughing, a pair of big dark sunglasses over the eyes. Both children are giggling. Feeling: silly, shared fun. Calm area: the wall across the top.",
      "zone": { "side": "start", "v": "top", "size": "m" },
      "layout": "corner",
      "keep": [[0.3, 0.56, 0.2, 0.25], [0.5, 0.47, 0.2, 0.3], [0.3, 0.77, 0.44, 0.12]],
      "image": "pages/10.webp"
    },
    {
      "n": 11,
      "art": "Wide: the finished chalk sun fills the pavement from the bench to the lamp post, its beams reaching towards the low front wall, wearing its sunglasses and smile; the grey stripe is the longest beam. Maya and Sari stand back side by side, chalky hands on hips. Feeling: amazed at what they made together. Calm area: the wall across the top.",
      "zone": { "side": "end", "v": "top", "size": "m" },
      "layout": "corner",
      "keep": [[0.28, 0.48, 0.34, 0.3], [0.3, 0.79, 0.44, 0.12]],
      "image": "pages/11.webp"
    },
    {
      "n": 12,
      "art": "Baba Karim leans over the terrace railing, smiling broadly, one hand cupped to call down. Below, Maya and Sari look up and laugh. Feeling: warm, proud, the day turned good. Calm area: the plain pavement in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "layout": "split",
      "areas": [{ "side": "right", "v": "top" }, { "side": "full", "v": "bottom" }],
      "keep": [[0.08, 0.1, 0.3, 0.22], [0.3, 0.38, 0.4, 0.26], [0.32, 0.65, 0.36, 0.09]],
      "image": "pages/12.webp"
    },
    {
      "n": 13,
      "art": "Maya and Sari sit side by side on the entrance steps of the building, in warm low sun, chalky and happy, the scooter beside them. In front of them the giant chalk sun with the long grey beam through the middle. Last picture of the book: calm and bright. Calm area: the wall across the top.",
      "zone": { "side": "start", "v": "top", "size": "m" },
      "layout": "corner",
      "keep": [[0.3, 0.47, 0.42, 0.3], [0.3, 0.79, 0.45, 0.13]],
      "image": "pages/13.webp"
    }
  ],
  "film": {
    "targetSeconds": 252,
    "shots": [
      { "n": 1, "page": 1, "action": "12 s. Scene 1, the sun. Fade up on the block of flats in morning light; birds; the camera tilts down from the balconies to the shaded pavement where Maya kneels by her chalk box. Keep the lower fifth calm for captions in every shot.", "sound": ["city birds", "a distant car", "light summer music"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "8 s. On the balcony, Baba Karim waters his pot plants and glances down at her with a smile.", "sound": ["water from a watering can"], "lines": [] },
      { "n": 3, "page": 2, "action": "14 s. From above, fast motion: the chalk sun grows stroke by stroke, a big yellow circle, then the orange middle. Maya hums as she draws.", "sound": ["chalk scratching on stone", "Maya humming"], "lines": ["f02"] },
      { "n": 4, "page": 2, "action": "8 s. Baba Karim leans on the railing and calls down.", "sound": ["music"], "lines": ["f03"] },
      { "n": 5, "page": 2, "action": "8 s. Maya sits back on her heels, yellow fingers, and admires her sun.", "sound": ["a satisfied little chord"], "lines": ["f04"] },
      { "n": 6, "page": 3, "action": "4 s. Scene 2, swish. A rattle of small wheels, coming closer. Maya looks up. No words.", "sound": ["scooter wheels rolling closer"], "lines": [] },
      { "n": 7, "page": 3, "action": "5 s. Sari whizzes round the corner, helmet on, grinning, looking down the street, and rides straight across the sun. The wheel leaves a grey stripe. Not loud: a quick swish.", "sound": ["a quick swish of wheels"], "lines": ["f05"] },
      { "n": 8, "page": 3, "action": "8 s. Slow push in on the stripe through the middle of the sun. The music stops. Hold.", "sound": ["silence, then one low note"], "lines": [] },
      { "n": 9, "page": 4, "action": "10 s. Close on Maya. Warm orange and red rise behind her like heat over a road, and her cheeks go red.", "sound": ["a low, warm hum rising slowly"], "lines": ["f06"] },
      { "n": 10, "page": 4, "action": "9 s. Her hands close into fists. Her shoulders lift. The red glow is at its strongest. No sudden loud sound.", "sound": ["the hum holds"], "lines": ["f07"] },
      { "n": 11, "page": 4, "action": "8 s. Maya glances at Sari's scooter. Her fists tighten. Hold the moment of choice. No words.", "sound": ["a heartbeat-like soft drum, slow"], "lines": [] },
      { "n": 12, "page": 5, "action": "9 s. Maya stamps her foot, opens her hands, points at the stripe and shouts. Her voice is loud but clear; the red glow pulses once and starts to fade.", "sound": ["one foot stamp", "the hum breaks off"], "lines": ["f08"] },
      { "n": 13, "page": 5, "action": "5 s. On the balcony, Baba Karim straightens and watches, ready, but stays where he is. No words.", "sound": ["quiet"], "lines": [] },
      { "n": 14, "page": 6, "action": "8 s. Sari looks down at the sun and the stripe. His cheeks go pink.", "sound": ["a soft, sorry note"], "lines": ["f09"] },
      { "n": 15, "page": 6, "action": "5 s. He looks up at Maya.", "sound": ["quiet"], "lines": ["f10"] },
      { "n": 16, "page": 7, "action": "12 s. Scene 3, the sunbeam. Maya looks at the stripe for a long time. The red behind her fades to soft yellow. Her fists open slowly. Breathing moment: no words for 5 s.", "sound": ["one long, slow breath", "the music returns, very soft"], "lines": ["f11"] },
      { "n": 17, "page": 7, "action": "9 s. From above: the camera turns so that the stripe points out from the sun like a ray. Maya tilts her head.", "sound": ["a light chime"], "lines": ["f12"] },
      { "n": 18, "page": 8, "action": "9 s. Sari lays his scooter down carefully, crouches by the chalk box and holds up a yellow stick.", "sound": ["the scooter laid down", "chalk sticks clinking in the box"], "lines": ["f13"] },
      { "n": 19, "page": 8, "action": "8 s. Maya nods and hands him a second yellow stick.", "sound": ["music, warmer"], "lines": ["f14"] },
      { "n": 20, "page": 9, "action": "16 s. Scene 4, beams. Fast motion from above: beams spring out all round the sun, long and short, straight and wiggly, in yellow and orange.", "sound": ["chalk scratching in rhythm", "bouncy music"], "lines": ["f15", "f16"] },
      { "n": 21, "page": 10, "action": "10 s. Close: Sari draws two eyes; Maya draws a smile, then sunglasses. Both burst out laughing.", "sound": ["chalk", "giggles"], "lines": ["f17"] },
      { "n": 22, "page": 11, "action": "12 s. The camera rises slowly to show the whole sun, from the bench to the lamp post, with the grey stripe as its longest beam. No words: let the picture land.", "sound": ["music swelling gently"], "lines": [] },
      { "n": 23, "page": 11, "action": "8 s. Maya and Sari stand back, hands on hips, looking at it.", "sound": ["birds"], "lines": [] },
      { "n": 24, "page": 12, "action": "9 s. Scene 5, the biggest sun. Baba Karim leans over the balcony and calls down, laughing.", "sound": ["music"], "lines": ["f18"] },
      { "n": 25, "page": 12, "action": "6 s. Maya and Sari look up and laugh.", "sound": ["laughter"], "lines": [] },
      { "n": 26, "page": 13, "action": "10 s. They sit on the doorstep in the shade, side by side, chalky, the scooter next to them.", "sound": ["birds", "warm music"], "lines": ["f19"] },
      { "n": 27, "page": 13, "action": "8 s. Maya leans her shoulder against Sari's.", "sound": ["warm music"], "lines": ["f20"] },
      { "n": 28, "page": 13, "action": "14 s. Closing image from above: the giant chalk sun on the pavement with its sunglasses and its long grey beam, the two children small on the doorstep. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the music", "birds"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": ["long-strip-of-paper-or-card", "crayon", "wooden-clothes-peg"],
    "steps": [
      { "n": 1, "picture": "A long strip of paper drawn as a ladder of three steps: a small step at the bottom with a small, calm face; a middle step with a bigger, frowning face; a big step at the top with a big, red, stormy face. A crayon lies beside it.", "loop": false },
      { "n": 2, "picture": "A grown-up and a child sit together. The grown-up speaks (a speech bubble with a small drawing of a block tower falling, no letters); the child clips a wooden clothes peg on the middle step of the ladder.", "loop": true },
      { "n": 3, "picture": "The child speaks and points at the peg (a speech bubble with a small drawing of an angry face and an open mouth, no letters). Two curved arrows between child and grown-up show that they swap: now the grown-up holds the peg.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,Ee=`{
  "id": "b04",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Tell the truth after a mistake, and see that it makes things better.",
  "cast": ["b04-maya", "b04-teta", "b04-potter"],
  "pages": [
    {
      "n": 1,
      "art": "A village lane on a bright spring morning: low stone houses, red anemones along the edge of the lane (one repeated flower shape), green hills behind. At the end of the lane, a small workshop with a wide open door and a row of clay jugs drying outside. Teta Widad and Maya walk towards it hand in hand. Feeling: fresh, sunny, an outing together. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Inside the workshop: warm brown light, shelves of jugs and bowls in earth colours, a beam of sunlight from the window. The potter sits at his wheel, a tall jug rising between his grey, clay-covered hands. Teta Widad and Maya stand in the doorway, looking round. Feeling: calm, earthy, a place where things are made. Calm area: the plain floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "A low shelf under the window: a row of small clay birds, pale and not yet baked, drying in a patch of sun. On the windowsill above, one finished bird, glazed blue, which the potter holds to his lips to show how it whistles; two small curved sound lines (no letters). Maya leans close to the shelf, delighted. Feeling: wonder at something small and clever. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Teta Widad, at the far side, holds up a jug to the light, her back half turned. The potter is back at his wheel, eyes on his work. Maya, by the low shelf, holds the smallest pale bird in her palm; it is tipping off her fingers in mid-slip. Feeling: a held breath. Calm area: the plain floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "The little bird lies on the wooden workbench; one wing has broken off and lies beside it. A few small straight lines show the crack (no letters). Maya's hands are lifted, her eyes wide, looking over her shoulder: Teta Widad's back, the potter's back. Feeling: shock and a pounding heart. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Maya holds the bird and stands facing the low shelf. Beside her, drawn faint and see-through like a thought, a ghost picture of the bird back on the shelf with its broken side turned to the wall. Her face is serious and torn. Feeling: a choice, quiet and heavy. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Maya walks across the workshop floor carrying the bird in both cupped hands, the loose wing resting beside it, very carefully, small steps. The potter at his wheel in the background has not looked up yet. Feeling: brave and slow. Calm area: the plain floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Maya stands beside the wheel, holding out her cupped hands with the broken bird. The wheel has stopped; the potter's clay hands rest on his knees. Maya's head is a little bowed, her mouth small. Feeling: honest, scared, waiting. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Close on the potter's face: thoughtful, then a wide, warm smile, eyes crinkled. Maya looks up at him, surprised and relieved. Feeling: the turn of the story, warmth after fear. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "l" },
      "image": null
    },
    {
      "n": 10,
      "art": "At the workbench: the potter's big grey hands and Maya's small hands together pressing a lump of soft wet clay into the crack where the wing meets the body, then smoothing it with wet fingers. A small bowl of water beside them. Feeling: careful teamwork. Calm area: the plain bench top in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The mended bird, its wing on again but tilted a little crooked, held up by the potter, who blows gently into its tail; wobbly curved sound lines float out (no letters). Maya claps her hands, laughing. Feeling: joy, a funny little song. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Teta Widad arrives with her new water jug held against her hip, laughing. Maya now blows into the bird's tail, cheeks round; more wobbly sound lines. The potter watches, smiling. Feeling: shared happiness. Calm area: the plain floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "The low shelf in the sunlight again: the row of pale drying birds, and among them the little one with the crooked wing, a tiny bit of smoothed clay showing at its shoulder. Through the open door, Teta Widad and Maya wave goodbye to the potter. Last picture of the book: warm, peaceful, a little proud. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 244,
    "shots": [
      { "n": 1, "page": 1, "action": "14 s. Scene 1, the workshop. A spring lane in the village: anemones nod along the edge; Teta Widad and Maya walk hand in hand towards the workshop at the end of the lane. Keep the lower fifth calm for captions in every shot.", "sound": ["birdsong", "footsteps on a dirt lane", "light spring music"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "7 s. At the open door, Teta Widad squeezes Maya's hand.", "sound": ["music"], "lines": ["f02"] },
      { "n": 3, "page": 2, "action": "12 s. Inside: sunbeams, shelves of jugs and bowls; the potter's wheel turns and a jug rises between his grey hands.", "sound": ["the soft hum of the wheel", "wet clay under fingers"], "lines": ["f03"] },
      { "n": 4, "page": 2, "action": "7 s. The potter looks up and nods hello, still working.", "sound": ["the wheel hums"], "lines": ["f04"] },
      { "n": 5, "page": 3, "action": "9 s. He takes the blue glazed bird from the windowsill and blows into its tail: a clear little whistle.", "sound": ["a clear bird whistle"], "lines": ["f05"] },
      { "n": 6, "page": 3, "action": "6 s. Maya, at the low shelf of pale drying birds, claps her hands softly.", "sound": ["a soft clap"], "lines": ["f06"] },
      { "n": 7, "page": 4, "action": "7 s. Teta Widad holds jugs up to the light, one after another.", "sound": ["a jug set down on wood"], "lines": ["f07"] },
      { "n": 8, "page": 4, "action": "6 s. The potter is back at his wheel, humming, eyes on his work. No words.", "sound": ["the wheel", "humming"], "lines": [] },
      { "n": 9, "page": 4, "action": "8 s. Maya lifts the smallest pale bird from the shelf, holds it in her palm and raises it towards her lips.", "sound": ["music, light"], "lines": ["f08"] },
      { "n": 10, "page": 4, "action": "5 s. Slow motion: the bird tips off her fingers. No words.", "sound": ["a soft rush of air"], "lines": [] },
      { "n": 11, "page": 5, "action": "4 s. It lands on the workbench: a small, dry crack; one wing breaks off. Not loud. The music stops.", "sound": ["a small dry crack"], "lines": [] },
      { "n": 12, "page": 5, "action": "6 s. Maya looks over her shoulder: Teta Widad's back, the potter's back.", "sound": ["the wheel hums on"], "lines": ["f09"] },
      { "n": 13, "page": 5, "action": "6 s. Close on Maya. Her heartbeat is heard, soft and quick.", "sound": ["a soft, quick heartbeat"], "lines": ["f10"] },
      { "n": 14, "page": 6, "action": "10 s. Maya looks at the shelf. A see-through picture shows the bird back on the shelf, broken side to the wall; then it fades.", "sound": ["a thin, uncertain note"], "lines": ["f11"] },
      { "n": 15, "page": 6, "action": "8 s. Breathing moment: hold on Maya's face as she decides. No words.", "sound": ["the heartbeat slows"], "lines": [] },
      { "n": 16, "page": 7, "action": "7 s. Close on the little wing in her palm.", "sound": ["quiet"], "lines": ["f12"] },
      { "n": 17, "page": 7, "action": "11 s. Scene 2, the truth. Maya carries the bird across the workshop in both hands, small careful steps. The camera walks with her. No words.", "sound": ["small footsteps", "soft, brave music"], "lines": [] },
      { "n": 18, "page": 8, "action": "6 s. The wheel slows and stops. The potter turns.", "sound": ["the wheel winds down"], "lines": [] },
      { "n": 19, "page": 8, "action": "6 s. Maya holds out her hands and speaks.", "sound": ["silence"], "lines": ["f13", "f14"] },
      { "n": 20, "page": 9, "action": "9 s. The potter looks at her for a long moment: 3 s of silence. Then his face breaks into a smile.", "sound": ["silence", "then a warm chord"], "lines": ["f15"] },
      { "n": 21, "page": 9, "action": "5 s. He gets up and leads her to the workbench.", "sound": ["warm music"], "lines": ["f16"] },
      { "n": 22, "page": 10, "action": "14 s. Scene 3, the mending. Close-ups of their hands pressing soft wet clay into the crack, dipping fingers in the water bowl, smoothing.", "sound": ["wet clay sounds", "water dripping from fingers", "gentle music"], "lines": ["f17"] },
      { "n": 23, "page": 10, "action": "7 s. Smoothing round and round, the crack disappearing. No words.", "sound": ["gentle music"], "lines": [] },
      { "n": 24, "page": 11, "action": "6 s. The potter holds up the mended bird. Maya looks at it.", "sound": ["quiet"], "lines": ["f18"] },
      { "n": 25, "page": 11, "action": "4 s. He lifts it to his lips.", "sound": ["a breath in"], "lines": ["f19"] },
      { "n": 26, "page": 11, "action": "10 s. The bird whistles a wobbly, crooked little tune. Maya's face lights up. No words: let the song play.", "sound": ["a wobbly, crooked bird whistle"], "lines": [] },
      { "n": 27, "page": 11, "action": "5 s. Maya claps and laughs.", "sound": ["claps", "laughter"], "lines": ["f20"] },
      { "n": 28, "page": 12, "action": "7 s. Scene 4, home. Teta Widad comes over with her new jug, laughing.", "sound": ["warm music"], "lines": ["f21"] },
      { "n": 29, "page": 13, "action": "8 s. The potter sets the mended bird among the drying birds on the low shelf.", "sound": ["clay set on wood"], "lines": ["f22"] },
      { "n": 30, "page": 13, "action": "10 s. Teta Widad and Maya walk back down the lane; Maya whistles the crooked tune with her lips.", "sound": ["Maya whistling the crooked tune", "birdsong"], "lines": ["f23"] },
      { "n": 31, "page": 13, "action": "14 s. Closing image: the workshop window with the shelf of drying birds in the sun, the one with the crooked wing in the middle. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the music", "birdsong"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["old-drawing-or-magazine-page", "sticky-tape"],
    "steps": [
      { "n": 1, "picture": "A grown-up tears an old magazine page into four big pieces while a child watches; the pieces lie on a table.", "loop": false },
      { "n": 2, "picture": "The child fits the torn pieces together on the table like a puzzle, turning one piece to make it fit.", "loop": false },
      { "n": 3, "picture": "The grown-up holds out short strips of tape; the child presses them over the tears, then holds up the mended page with a big smile.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,De=`{
  "id": "b05",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Understand that a friend does not know what they did not see, and tell them.",
  "cast": ["b05-maya", "b05-sari", "b05-hala", "b05-karim"],
  "pages": [
    {
      "n": 1,
      "art": "A desert oasis on an autumn afternoon: tall date palms (one palm shape repeated) with heavy orange-gold date bunches, sand in flat warm bands, a round stone well with a camel resting beside it. Two grown-ups stand on ladders in the palms, lowering date bunches. Maya and Sari carry woven baskets between the trunks. Feeling: busy, golden, a shared job. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Maya kneels on a straw mat, choosing the shiniest dates from a big basket and putting them into a small round basket on her lap. Her eyes sparkle; one finger at her lips. In the background the grown-ups work on their ladders. Feeling: a secret plan, excited. Calm area: the plain sand in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "The big palm, wider than the others: Maya tucks the small basket against its trunk, at its foot, in a patch of shade. Beyond, she is drawn a second time, small, running off across the oasis towards the far palms, where Mama Hala waves. By the well, the camel watches with half-closed eyes. Feeling: playful, hurrying. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Later: the palm's shadow has moved round, and the little basket now sits in full bright sun. Sari stands over it, hands on knees, frowning at the shiny dates; a few wavy heat lines rise from the basket (no letters). Far in the background, Maya is small, busy with the grown-ups, her back turned. Feeling: a caring thought. Calm area: the plain sand in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Sari carries the basket in both arms, puffing, towards the well and its cool blue shade. Then (second small figure) he sets it down beside the resting camel and skips away to play. Maya is still far away, her back turned. Feeling: pleased with himself. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Maya, back at the big palm, searches: peering round the trunk, lifting a fallen palm frond, patting the sand with both hands. Her face is surprised and worried. The empty patch of shade where the basket was. Feeling: confusion, a little worry. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "A split view the child reader can follow: on one side, Maya searching under the big palm; on the other side, the basket safe by the well next to the camel. Between them, Sari stands with his head tilted, looking at Maya, puzzled, one finger on his chin. Feeling: the reader knows something Maya does not. Calm area: the plain sand in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Close on Sari: his eyes go wide and his mouth makes an O; above his head a small thought picture (no letters) shows the basket still under the big palm, the way Maya remembers it. Feeling: the moment of understanding. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "l" },
      "image": null
    },
    {
      "n": 9,
      "art": "Sari has run to Maya and holds her hand, pointing towards the well with his other arm, talking eagerly. Maya looks at him, listening, her worried face beginning to brighten. Feeling: help offered, hope. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "By the well in the cool blue shade: the little basket of dates, safe, beside the big sleepy camel lying with its legs folded. Maya and Sari arrive hand in hand; Maya's face lights up. Feeling: relief and delight. Calm area: the plain sand in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Maya kneels and touches the dates with her fingertips, surprised at how cool they are. Sari stands beside her, grinning from ear to ear, chest puffed out. Feeling: thanks and pride. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "The two children carry the small basket between them, one handle each, towards the grown-ups, who sit resting on a mat in the shade of the palms, fanning themselves. Both children call out, faces bright. Feeling: the surprise about to land. Calm area: the plain sand in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Late golden light. The grown-ups cheer, arms up, the open basket of dates in the middle of the mat; the children hand dates to them. Maya leans to whisper in Sari's ear. By the well, the camel opens one eye. Last picture of the book: warm, together, glowing. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 246,
    "shots": [
      { "n": 1, "page": 1, "action": "14 s. Scene 1, the oasis. Wide: palms, flat bands of warm sand, the well and the resting camel. Slow pan. Keep the lower fifth calm for captions in every shot.", "sound": ["a warm breeze in palm leaves", "a ladder creaking", "gentle music with a hand drum"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "7 s. On a ladder, Baba Karim lowers a heavy date bunch into a basket the children hold up.", "sound": ["rustling dates"], "lines": ["f02"] },
      { "n": 3, "page": 1, "action": "10 s. The children carry baskets between the palms. By the well, the camel chews slowly. No words.", "sound": ["footsteps in sand", "the camel chewing", "music"], "lines": [] },
      { "n": 4, "page": 2, "action": "9 s. Maya chooses the shiniest dates and fills a small basket, finger to her lips.", "sound": ["dates dropped softly into a basket"], "lines": ["f03"] },
      { "n": 5, "page": 3, "action": "8 s. She tucks the basket at the foot of the big palm, in its shade, and looks around. No words.", "sound": ["a sneaky little tune"], "lines": [] },
      { "n": 6, "page": 3, "action": "6 s. She whispers across to the camel; the camel blinks slowly.", "sound": ["a slow camel blink, a tiny comic sound"], "lines": ["f04"] },
      { "n": 7, "page": 3, "action": "6 s. Mama Hala calls from the far palms; Maya runs off across the oasis.", "sound": ["running footsteps"], "lines": ["f05"] },
      { "n": 8, "page": 4, "action": "10 s. Scene 2, the move. Time passes in one shot: the palm's shadow slides away and the little basket sits in full sun. No words.", "sound": ["a ticking-like soft rhythm", "the breeze"], "lines": [] },
      { "n": 9, "page": 4, "action": "8 s. Sari wanders in, finds the basket and bends over it.", "sound": ["small footsteps"], "lines": ["f06"] },
      { "n": 10, "page": 4, "action": "5 s. He touches a date and frowns.", "sound": ["quiet"], "lines": ["f07"] },
      { "n": 11, "page": 5, "action": "11 s. He carries the basket to the well, puffing, small steps; the camel turns its head to watch. Comic, no words.", "sound": ["puffing", "sand footsteps", "a plodding tune"], "lines": [] },
      { "n": 12, "page": 5, "action": "6 s. He sets it down in the cool shade beside the camel.", "sound": ["a basket set down"], "lines": ["f08"] },
      { "n": 13, "page": 5, "action": "5 s. He skips off to play. No words.", "sound": ["skipping footsteps"], "lines": [] },
      { "n": 14, "page": 5, "action": "5 s. Cut to Maya, far away, helping the grown-ups with her back turned.", "sound": ["the breeze"], "lines": ["f09"] },
      { "n": 15, "page": 6, "action": "8 s. Scene 3, the search. Maya runs back to the big palm: nothing there.", "sound": ["running footsteps", "the music stops"], "lines": ["f10"] },
      { "n": 16, "page": 6, "action": "11 s. She searches behind the trunk, under a palm frond, in the sand.", "sound": ["rustling fronds", "sand patted"], "lines": ["f11"] },
      { "n": 17, "page": 7, "action": "7 s. Sari watches, puzzled. Cut between Maya at the palm and the basket at the well, so the viewer sees what Maya does not.", "sound": ["a questioning little tune"], "lines": ["f12"] },
      { "n": 18, "page": 7, "action": "8 s. Breathing moment: hold on Sari's thinking face. A soft thought picture shows the basket under the palm. No words.", "sound": ["a soft held note"], "lines": [] },
      { "n": 19, "page": 8, "action": "6 s. His eyes go wide.", "sound": ["a bright 'idea' chime"], "lines": ["f13"] },
      { "n": 20, "page": 9, "action": "8 s. Scene 4, telling. He runs to Maya and takes her hand.", "sound": ["running footsteps"], "lines": ["f14"] },
      { "n": 21, "page": 9, "action": "6 s. He points towards the well.", "sound": ["music returning"], "lines": ["f15"] },
      { "n": 22, "page": 10, "action": "11 s. Hand in hand they walk to the well. No words.", "sound": ["warm music", "footsteps in sand"], "lines": [] },
      { "n": 23, "page": 10, "action": "5 s. Maya sees the basket by the sleeping camel.", "sound": ["a happy chord"], "lines": ["f16"] },
      { "n": 24, "page": 11, "action": "7 s. She touches the dates: cool.", "sound": ["quiet"], "lines": ["f17"] },
      { "n": 25, "page": 11, "action": "4 s. She turns to Sari.", "sound": ["quiet"], "lines": ["f18"] },
      { "n": 26, "page": 11, "action": "5 s. He grins from ear to ear. No words.", "sound": ["a small proud trumpet note"], "lines": [] },
      { "n": 27, "page": 12, "action": "9 s. Scene 5, the surprise. They carry the basket between them to the resting grown-ups.", "sound": ["music building"], "lines": ["f19"] },
      { "n": 28, "page": 12, "action": "6 s. Baba Karim sits up, delighted.", "sound": ["laughter"], "lines": ["f20"] },
      { "n": 29, "page": 13, "action": "6 s. Mama Hala claps.", "sound": ["clapping"], "lines": ["f21"] },
      { "n": 30, "page": 13, "action": "9 s. The children hand out dates to the grown-ups in the golden light. No words.", "sound": ["warm music", "happy chatter"], "lines": [] },
      { "n": 31, "page": 13, "action": "7 s. Maya whispers in Sari's ear.", "sound": ["music softens"], "lines": ["f22"] },
      { "n": 32, "page": 13, "action": "13 s. Closing image: the oasis at golden hour; by the well the camel opens one eye and closes it again. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the music", "the breeze"], "lines": ["f23"] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["one-soft-toy"],
    "steps": [
      { "n": 1, "picture": "One child waits outside a half-open door with a grown-up; inside, another child tucks a soft toy under a cushion on the floor.", "loop": false },
      { "n": 2, "picture": "The seeker walks into the room; the hider stands still with hands behind their back and talks (a speech bubble with three small arrow and shape drawings for under, behind and next to, no letters).", "loop": true },
      { "n": 3, "picture": "The seeker lifts the cushion and finds the toy, both children laughing; two curved arrows show they swap roles.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,y=`{
  "id": "b06",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "If you are lost, stand still and ask a worker or a parent with children for help.",
  "cast": ["b06-amir", "b06-dad", "b06-worker"],
  "pages": [
    {
      "n": 1,
      "art": "A grey, rain-washed winter morning in a city street. The front of a big supermarket: wide glass doors and a plain coloured band where a sign would be (no words, no brand). Amir in a puffy coat and his father in a blue cap stand by the doors; his father crouches to Amir's height; Amir lifts both arms high. Feeling: cosy, ready, a little game between them. Calm area: the grey sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Inside, seen from a small child's height: long rows of tall shelves (one repeated shelf shape, coloured boxes and tins as simple blocks, no words on anything) rising far above Amir's head. Amir holds the side of the trolley; his father's blue cap bobs ahead. Bright, even light. Feeling: big, busy, interesting. Calm area: the plain floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "The fruit corner: a shop worker in a green apron builds a tall pyramid of oranges on a low table, one orange in her hand. Amir stands in front of it, mouth open, completely absorbed. Behind him, out of focus, the trolley and the blue cap are moving away round the end of the aisle. Feeling: fascination; the reader sees what Amir does not. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "The worker places the last orange on the very top; the tower is perfect. Amir has turned round, smiling, one hand pointing back at the tower, and finds an empty aisle behind him: no trolley, no blue cap. Feeling: the smile about to fall. Calm area: the plain floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Amir small in the middle of a crossing of aisles; four identical shelf corridors stretch away in every direction (repeated shapes). He looks left and right, hands clutching his coat. Muted colours around him. Feeling: lost, tight in the tummy, but not in danger. Calm area: the plain floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Amir stands with his feet planted beside the orange tower, very still, taking a deep breath, eyes closed for a moment. A faint ghost of himself running away down an aisle fades out behind him. Feeling: brave, holding steady. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Amir looks around from where he stands. In view: a mother pushing a pram with a little girl holding the handle, and, nearest, the worker in the green apron arranging apples. A soft glow around the green apron. Feeling: searching, then hope. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Seen from above: Amir is one small still figure among the shelf rows, both arms raised high and waving slowly; a few curved lines show the slow wave (no letters). The worker in the green apron has looked up and is turning towards him. Feeling: clear, visible, safe. Calm area: the plain floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The worker kneels on one knee in front of Amir so their faces are level; she smiles kindly, her hands on her own knees. Amir nods, his chin wobbling a little. Feeling: kindness, relief beginning. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Close on Amir talking, standing up straight, one hand on his chest, the other pointing away (towards where his father might be). The worker listens carefully, nodding. Feeling: brave and clear. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The worker speaks into a small microphone on the wall by the fruit; round sound waves spread out over the tops of all the shelves (curved lines, no letters). Amir stands beside her, holding the edge of her apron. Feeling: the message flying out. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "At the end of an aisle, Amir's father hurries round the corner, coat flapping, the blue cap in his hand, his face searching and then lighting up. Amir, by the oranges, sees him. Feeling: here he is. Calm area: the plain floor in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Amir's father lifts him up in a big hug, both laughing; the blue cap is back on his head, a little crooked. The worker in the green apron gives them a thumbs up beside the orange tower, which is still standing. Last picture of the book: warm and safe. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 242,
    "shots": [
      { "n": 1, "page": 1, "action": "12 s. Scene 1, the rule. A rain-washed winter street; Amir and his father walk to the supermarket doors. No words or brands on any sign. Keep the lower fifth calm for captions in every shot.", "sound": ["light rain", "city sounds, soft", "calm music"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "8 s. At the doors his father crouches to Amir's height and asks.", "sound": ["the doors slide open"], "lines": ["f02"] },
      { "n": 3, "page": 1, "action": "6 s. Amir answers and waves both arms high, grinning.", "sound": ["a playful chord"], "lines": ["f03"] },
      { "n": 4, "page": 2, "action": "12 s. Inside, the camera at a small child's height: tall shelves glide past, repeated shapes; the trolley wheels squeak. No words.", "sound": ["trolley wheels", "soft shop music", "distant beeps"], "lines": [] },
      { "n": 5, "page": 2, "action": "6 s. Looking up the aisle: shelves on both sides.", "sound": ["shop sounds"], "lines": ["f04"] },
      { "n": 6, "page": 3, "action": "10 s. Scene 2, the tower. The worker in the green apron stacks oranges into a tower, one at a time.", "sound": ["oranges set down softly, one by one"], "lines": ["f05"] },
      { "n": 7, "page": 3, "action": "7 s. Amir stares, fascinated. Behind him, out of focus, the trolley and the blue cap move away round the corner.", "sound": ["the trolley squeak fading away"], "lines": ["f06"] },
      { "n": 8, "page": 4, "action": "6 s. The last orange goes on the top: a tiny wobble, then it holds. No words.", "sound": ["a held breath", "a tiny triumphant note"], "lines": [] },
      { "n": 9, "page": 4, "action": "6 s. Amir turns round, smiling, to show his father.", "sound": ["quiet"], "lines": ["f07"] },
      { "n": 10, "page": 4, "action": "5 s. An empty aisle.", "sound": ["the shop music, thin and far"], "lines": ["f08"] },
      { "n": 11, "page": 5, "action": "12 s. Scene 3, lost. The camera turns slowly at Amir's height: every aisle looks the same. The music becomes small and worried; no sudden loud sound.", "sound": ["a soft, worried tune", "distant shop sounds"], "lines": ["f09"] },
      { "n": 12, "page": 5, "action": "8 s. Close on Amir: quick breaths, hands clutching his coat. No words.", "sound": ["quick, soft breathing"], "lines": [] },
      { "n": 13, "page": 6, "action": "7 s. He plants his feet beside the oranges and takes one big breath.", "sound": ["one long breath out", "the worried tune steadies"], "lines": ["f10"] },
      { "n": 14, "page": 6, "action": "8 s. The camera rises: Amir is one small still figure among the shelf rows. No words.", "sound": ["a steady, calm note"], "lines": [] },
      { "n": 15, "page": 7, "action": "7 s. Amir looks around carefully.", "sound": ["calmer music"], "lines": ["f11"] },
      { "n": 16, "page": 7, "action": "9 s. What he sees, one after another: a mother with a pram and a little girl; then the worker in the green apron.", "sound": ["a gentle 'found' chime on the green apron"], "lines": ["f12"] },
      { "n": 17, "page": 7, "action": "4 s. Amir's face brightens.", "sound": ["a bright note"], "lines": ["f13"] },
      { "n": 18, "page": 8, "action": "10 s. Amir lifts both arms and waves, high and slow. The camera rises above the shelves to show him as one waving figure. No words.", "sound": ["slow, hopeful music"], "lines": [] },
      { "n": 19, "page": 8, "action": "5 s. The worker looks up and sees him at once.", "sound": ["the music warms"], "lines": [] },
      { "n": 20, "page": 9, "action": "8 s. Scene 4, the helper. She comes over and kneels down to his height.", "sound": ["footsteps", "warm music"], "lines": ["f14"] },
      { "n": 21, "page": 10, "action": "10 s. Amir answers. As he starts on his full name and his father's full name, his voice goes soft under the music, so no real family name is ever heard.", "sound": ["Amir's voice fading under the music"], "lines": ["f15"] },
      { "n": 22, "page": 10, "action": "5 s. The worker nods.", "sound": ["warm music"], "lines": ["f16"] },
      { "n": 23, "page": 11, "action": "8 s. She walks with Amir to the small microphone on the wall by the fruit. No words.", "sound": ["footsteps"], "lines": [] },
      { "n": 24, "page": 11, "action": "8 s. Her voice rings out over the shop; round sound waves spread over the shelves.", "sound": ["a two-note chime", "an echoing voice"], "lines": ["f17"] },
      { "n": 25, "page": 12, "action": "9 s. Scene 5, found. Quick footsteps; Amir's father hurries round a corner, the blue cap in his hand. No words.", "sound": ["hurrying footsteps", "music rising"], "lines": [] },
      { "n": 26, "page": 12, "action": "4 s. He sees Amir and calls.", "sound": ["music"], "lines": ["f18"] },
      { "n": 27, "page": 13, "action": "10 s. He scoops Amir up in a big hug; both laugh. No words.", "sound": ["laughter", "warm music"], "lines": [] },
      { "n": 28, "page": 13, "action": "6 s. Still holding him, his father says it.", "sound": ["warm music"], "lines": ["f19"] },
      { "n": 29, "page": 13, "action": "5 s. Amir answers, proud.", "sound": ["warm music"], "lines": ["f20"] },
      { "n": 30, "page": 13, "action": "5 s. The worker waves goodbye.", "sound": ["warm music"], "lines": ["f21"] },
      { "n": 31, "page": 13, "action": "16 s. Closing image: father and son walk on down the aisle, Amir's hand on the trolley; the orange tower still standing behind them. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the music", "a trolley squeak"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": ["none"],
    "steps": [
      { "n": 1, "picture": "A grown-up kneels to a child's height and asks a question with a friendly face (a speech bubble with a small drawing of a question mark shape made of dots, no letters).", "loop": false },
      { "n": 2, "picture": "The child stands up straight and answers, pointing to themself and then to the grown-up (a speech bubble with two small faces, the child's and the grown-up's).", "loop": false },
      { "n": 3, "picture": "Now the child kneels and asks, playing the helper, and the grown-up answers; two curved arrows show they swapped.", "loop": true }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,b=`{
  "id": "b07",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Say \\"Stop, I don't like that\\" clearly, and stop when someone says it to you.",
  "cast": ["b07-sari", "b07-maya", "b07-teta"],
  "pages": [
    {
      "n": 1,
      "art": "A small hill town on a winter morning after a rare snowfall: stone houses with white roofs, a big bare tree, the hillside softly white under a pale sky, a few flakes still falling. Inside a window, Sari presses his nose to the glass, eyes wide; behind him Teta Widad smiles. Feeling: wonder, a special day. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "In the open doorway, Teta Widad tugs the second mitten onto Sari's hand; he is already bundled in coat, hat and boots, leaning towards the snow. Outside, his first footprints; Maya from next door waves from her garden gate in a red scarf. Breath clouds. Feeling: eager, cosy. Calm area: the white ground in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Sari and Maya throw snowballs at the big bare tree; one bursts against the trunk in a puff of white dust (a few short lines, no letters). Both are laughing, cheeks pink with cold. Feeling: pure fun. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Maya, laughing, has thrown a soft snowball at Sari; it bursts on his face in a cartoon puff of snow (soft and silly, never violent). Sari's eyes are squeezed shut, shoulders up. Feeling: a cold shock; for Maya still a game. Calm area: the white ground in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Maya winds up to throw again, laughing hard, two more snowballs ready at her feet. Sari stands with snow on his hat, his cheeks bright red and stinging, his mouth turned down. Feeling: the joke has stopped being funny for one of them. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Close on Sari: his chin trembles, his eyes are wet; he glances towards his house, where Teta Widad stands watching in the doorway (she stays where she is). Feeling: hurt, about to cry, a moment of choice. Calm area: the white ground in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "l" },
      "image": null
    },
    {
      "n": 7,
      "art": "Sari stands with his feet planted wide in the snow, one mittened hand held up flat in front of him, palm out, like a 'stop' sign; his face is serious and clear. Maya's next snowball is still in her raised hand. Feeling: strong, calm, brave. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Maya frozen mid-throw, the snowball still in her hand, her laugh gone; she looks at Sari's red cheeks and her face softens with understanding. Feeling: a pause; she sees him. Calm area: the white ground in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The snowball drops from Maya's open hand into the snow. She points at the big tree with a questioning smile; Sari nods, a small smile coming back. Feeling: making up, a new agreement. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Together the two children push a big snowball across the garden, leaving a wide track; a middle ball and a small ball wait nearby. The tree trunk in the background has white snowball marks on it. Feeling: teamwork, effort, laughing. Calm area: the white ground in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The snow lady stands finished: three balls, a pinecone nose, two dark stones for eyes, two twig arms. Sari pats the last bit of snow smooth; Maya steps back to look. The snow lady looks a little forlorn and cold. Feeling: proud, then a tender thought. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Maya unwinds her own red scarf and wraps it twice round the snow lady's neck; the red is bright against all the white. Sari watches, smiling. Feeling: kindness, warmth. Calm area: the white ground in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Teta Widad in the doorway clapping her hands; Sari and Maya stand side by side beside the snow lady in her red scarf, mittened hands touching; snow falls softly over everything. Last picture of the book: quiet, bright, friends again. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 245,
    "shots": [
      { "n": 1, "page": 1, "action": "14 s. Scene 1, snow. Slow-motion flakes fall over the white roofs of the hill town and the big bare tree. Very slow push in. Keep the lower fifth calm for captions in every shot.", "sound": ["a deep, soft winter hush", "gentle music"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "9 s. Sari at the window, nose on the glass; he spins round to Teta Widad.", "sound": ["a delighted gasp"], "lines": ["f02"] },
      { "n": 3, "page": 2, "action": "9 s. Teta Widad pulls on his coat and mittens; the door opens on white.", "sound": ["a zip", "the door opening", "cold wind, soft"], "lines": ["f03"] },
      { "n": 4, "page": 2, "action": "10 s. Sari's first steps in the snow; breath clouds. No words: let the crunch play.", "sound": ["boots crunching in snow"], "lines": [] },
      { "n": 5, "page": 2, "action": "5 s. Maya waves from her gate next door.", "sound": ["a gate creak"], "lines": ["f04"] },
      { "n": 6, "page": 2, "action": "5 s. They run to meet each other.", "sound": ["crunching footsteps"], "lines": ["f05"] },
      { "n": 7, "page": 3, "action": "10 s. Scene 2, snowballs. They scoop and pat snowballs; Maya points at the big tree.", "sound": ["snow patted between mittens"], "lines": ["f06"] },
      { "n": 8, "page": 3, "action": "5 s. A snowball bursts on the trunk in a puff of white dust.", "sound": ["a soft thwack"], "lines": ["f07"] },
      { "n": 9, "page": 3, "action": "9 s. More throws at the tree, both laughing. No words.", "sound": ["thwacks", "laughter", "bouncy music"], "lines": [] },
      { "n": 10, "page": 4, "action": "5 s. Maya turns, grinning, with a snowball aimed at Sari.", "sound": ["the music hesitates"], "lines": ["f08"] },
      { "n": 11, "page": 4, "action": "5 s. A soft cartoon splat on Sari's face. Not loud, not violent.", "sound": ["a soft splat"], "lines": ["f09"] },
      { "n": 12, "page": 5, "action": "6 s. Maya laughs and throws again.", "sound": ["laughter"], "lines": ["f10"] },
      { "n": 13, "page": 5, "action": "8 s. Splat again. Sari's cheeks turn red; the bouncy music drops away. No words.", "sound": ["a soft splat", "the music fading"], "lines": [] },
      { "n": 14, "page": 5, "action": "6 s. Close on his stinging red cheeks.", "sound": ["a cold wind"], "lines": ["f11"] },
      { "n": 15, "page": 6, "action": "12 s. Breathing moment: Sari's chin trembles. He glances at the doorway, where Teta Widad watches and stays. Then he takes a breath. No words.", "sound": ["a single low note", "one deep breath"], "lines": [] },
      { "n": 16, "page": 7, "action": "9 s. Scene 3, stop. He plants his feet and lifts his hand, palm out, as Maya's next snowball leaves her hand. The snowball stops in mid-air and hangs there, a playful film moment.", "sound": ["a sudden soft silence", "a small chime as the snowball stops"], "lines": [] },
      { "n": 17, "page": 7, "action": "6 s. Sari speaks, clear and steady.", "sound": ["silence"], "lines": ["f12"] },
      { "n": 18, "page": 8, "action": "10 s. The snowball drops gently into the snow. Maya stands frozen and looks at Sari's red cheeks; her face softens.", "sound": ["a soft plop", "a tender note"], "lines": ["f13"] },
      { "n": 19, "page": 9, "action": "5 s. Maya lowers her hand.", "sound": ["quiet"], "lines": ["f14"] },
      { "n": 20, "page": 9, "action": "5 s. She points at the big tree, eyebrows raised.", "sound": ["a hopeful note"], "lines": ["f15"] },
      { "n": 21, "page": 9, "action": "7 s. Sari nods and a smile comes back.", "sound": ["the music returns, warm"], "lines": ["f16"] },
      { "n": 22, "page": 10, "action": "10 s. Scene 4, the snow lady. Thwack, thwack: two snowballs hit the tree, both children laughing. No words.", "sound": ["thwacks", "laughter"], "lines": [] },
      { "n": 23, "page": 10, "action": "14 s. They roll a big ball, a middle ball and a small ball, puffing, and lift them into a stack.", "sound": ["snow crunching as the balls roll", "puffing", "bouncy music"], "lines": ["f17", "f18"] },
      { "n": 24, "page": 11, "action": "12 s. Pinecone nose, stone eyes, twig arms, one by one. No words.", "sound": ["a small chime for each new part"], "lines": [] },
      { "n": 25, "page": 11, "action": "5 s. They step back; the snow lady looks cold.", "sound": ["a cold little wind"], "lines": ["f19"] },
      { "n": 26, "page": 12, "action": "12 s. Maya unwinds her red scarf and wraps it twice round the snow lady's neck.", "sound": ["soft wool sounds", "warm music"], "lines": ["f20"] },
      { "n": 27, "page": 13, "action": "7 s. Scene 5, friends. Teta Widad claps in the doorway.", "sound": ["clapping"], "lines": ["f21"] },
      { "n": 28, "page": 13, "action": "10 s. Sari and Maya stand side by side by the snow lady; their mittened hands touch. No words.", "sound": ["warm music"], "lines": [] },
      { "n": 29, "page": 13, "action": "16 s. Closing image: snow falls slowly over the garden, the snow lady's red scarf the brightest thing in the picture. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the music", "the winter hush"], "lines": ["f22"] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["cushions-or-outdoor-chalk"],
    "steps": [
      { "n": 1, "picture": "Two children each sit inside their own ring of floor cushions, with space between the rings; each ring is a 'bubble'.", "loop": false },
      { "n": 2, "picture": "One child stands at the edge of the other child's ring and asks (a speech bubble with a small drawing of a door and a question shape, no letters); the asker waits with hands behind their back.", "loop": true },
      { "n": 3, "picture": "Two small pictures side by side: in one, the sitting child nods and the other steps in, smiling; in the other, the sitting child shakes their head kindly and the other steps back, smiling too.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,x=`{
  "id": "b08",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Wash hands with soap, every part of them, before eating and after playing outside.",
  "cast": ["b08-sari", "b08-teta"],
  "pages": [
    {
      "n": 1,
      "art": "A village garden in spring sunshine: a fig tree with new green leaves, low stone walls, beds of dark earth, a few red poppies at the edge. Sari kneels in a bed, digging with an old spoon, earth flying. Behind a low fence, a grey donkey watches. Feeling: happy, busy, outdoors. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Teta Widad and Sari kneel side by side along a long straight row in the earth, pushing small onion bulbs into the soil and patting them down; a basket of onion sets between them. Sari copies Teta Widad's hands exactly. Feeling: a shared rhythm. Calm area: the plain earth in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Sari stands on tiptoe by the low fence, scratching the grey donkey behind its long ears; the donkey leans its big head against him, eyes blissfully shut. Feeling: tenderness and fun. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Close on Sari's two hands held up to the reader, palms out: brown mud on the palms, dark earth under every fingernail, a few grey donkey hairs stuck to the fingers. Sari's grinning face peeks over them. Feeling: proud of a muddy morning, a bit funny. Calm area: the plain background in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Under the fig tree, a small table with a cloth: a round loaf of warm bread (a little curl of steam drawn as lines), a bowl of olives, cucumbers and tomatoes. Teta Widad calls, one hand cupped. Sari runs towards the table, both muddy hands stretched out for the bread. Feeling: hungry hurry. Calm area: the sky and leaves across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Teta Widad gently catches Sari's muddy fingers just before they touch the bread, smiling, eyebrows raised. Sari looks down at his own hands as if seeing them for the first time. Feeling: a gentle stop, a little surprise. Calm area: the plain ground in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "An outside tap on the garden wall over a small drain; water runs in a flat stream. Teta Widad holds a bar of soap; four hands are covered in white bubbles, palms rubbing together. Teta Widad and Sari sing, mouths open. Feeling: a game, a song. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Close on Sari's soapy hands, drawn as a little sequence in one picture: fingers knotted together, a thumb turning inside the other hand, fingertips scratching on a palm. The bubbles are turning brown. Feeling: rhythmic, silly, thorough. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The water from the tap runs into the drain in three flat bands: brown, then grey, then clear. Sari shakes his clean pink hands, drops flying off like little sparks. Feeling: satisfying, fresh. Calm area: the plain ground in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Back at the table under the fig tree: Sari sits up straight with his clean hands folded in his lap, staring at the bread, very hungry; a towel hangs over the back of his chair. Feeling: patient for one more second. Calm area: the leaves across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Teta Widad, sitting down, reaches for the bread with her own hands, which are muddy from the onion bed. Sari's small clean hand shoots out and gently catches her fingers. Feeling: the turn, a comic reversal. Calm area: the plain ground in the bottom band.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Teta Widad holds up her muddy hands and looks at them, then throws her head back laughing; Sari laughs too, pointing towards the tap. Feeling: shared laughter. Calm area: the leaves across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Teta Widad and Sari at the outside tap together, four soapy hands, both singing; over the fence the donkey stretches its neck and brays along, mouth open. The table with the bread waits under the fig tree. Last picture of the book: joyful and warm. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 244,
    "shots": [
      { "n": 1, "page": 1, "action": "14 s. Scene 1, the garden. Spring morning: fig leaves, poppies, the donkey behind the fence. Sari digs with an old spoon. Keep the lower fifth calm for captions in every shot.", "sound": ["birdsong", "a spoon scraping earth", "light, bouncy music"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "9 s. Close on the spoon: earth flies in little arcs.", "sound": ["scrape, scrape"], "lines": ["f02"] },
      { "n": 3, "page": 2, "action": "12 s. Teta Widad and Sari plant onions in a row, pushing and patting in time with the music.", "sound": ["soft pats on earth", "music on the beat"], "lines": ["f03"] },
      { "n": 4, "page": 2, "action": "8 s. A worm peeks out of the soil, looks around and wriggles back down. Nobody touches it. No words.", "sound": ["a tiny comic wiggle sound"], "lines": [] },
      { "n": 5, "page": 3, "action": "6 s. Sari runs to the fence.", "sound": ["running footsteps"], "lines": ["f04"] },
      { "n": 6, "page": 3, "action": "11 s. He scratches the donkey behind its ears; the donkey leans in and shuts its eyes.", "sound": ["a contented donkey snort"], "lines": ["f05"] },
      { "n": 7, "page": 3, "action": "5 s. The donkey gives a soft, happy bray. No words.", "sound": ["a soft donkey bray"], "lines": [] },
      { "n": 8, "page": 4, "action": "10 s. Close on Sari's hands: mud on the palms, earth under the nails, donkey hairs on the fingers. A sly little tune. No words.", "sound": ["a sly, comic tune"], "lines": [] },
      { "n": 9, "page": 5, "action": "9 s. Scene 2, lunchtime. Under the fig tree Teta Widad sets warm bread on the table and calls.", "sound": ["a plate set down", "music brightens"], "lines": ["f06"] },
      { "n": 10, "page": 5, "action": "6 s. Sari runs to the table, both muddy hands reaching for the bread.", "sound": ["running footsteps"], "lines": ["f07"] },
      { "n": 11, "page": 6, "action": "7 s. Teta Widad gently catches his fingers just in time.", "sound": ["the music stops on a funny note"], "lines": ["f08"] },
      { "n": 12, "page": 6, "action": "7 s. Sari looks at his hands and makes a face. Breathing moment, no words.", "sound": ["quiet", "a little 'ew' tune"], "lines": [] },
      { "n": 13, "page": 7, "action": "10 s. Scene 3, the soap song. At the outside tap Teta Widad turns on the water and lathers the soap. No words.", "sound": ["running water", "soap squelching"], "lines": [] },
      { "n": 14, "page": 7, "action": "12 s. Four hands dance to the song: palm on palm, back on back.", "sound": ["a simple clapping rhythm", "running water"], "lines": ["f09"] },
      { "n": 15, "page": 8, "action": "10 s. Fingers knot, thumbs turn.", "sound": ["the song's rhythm"], "lines": ["f10"] },
      { "n": 16, "page": 8, "action": "9 s. Fingertips scratch on palms; the bubbles turn brown.", "sound": ["a scratchy shaker in rhythm"], "lines": ["f11"] },
      { "n": 17, "page": 9, "action": "14 s. Close on the drain: the water runs brown, then grey, then clear, as flat bands of colour.", "sound": ["water gurgling", "three rising notes"], "lines": ["f12"] },
      { "n": 18, "page": 9, "action": "5 s. Sari shakes his clean hands; drops fly.", "sound": ["drops pattering"], "lines": ["f13"] },
      { "n": 19, "page": 10, "action": "10 s. He dries his hands on the towel, runs back and sits very straight, hands in his lap. No words.", "sound": ["a towel rub", "a chair scrape"], "lines": [] },
      { "n": 20, "page": 11, "action": "9 s. Scene 4, the turn. Teta Widad sits and reaches for the bread with her muddy hands.", "sound": ["music, sly again"], "lines": ["f14"] },
      { "n": 21, "page": 11, "action": "4 s. Freeze: Sari's small hand catches her fingers. No words.", "sound": ["a comic freeze chime"], "lines": [] },
      { "n": 22, "page": 12, "action": "5 s. Sari says it, very pleased with himself.", "sound": ["quiet"], "lines": ["f15"] },
      { "n": 23, "page": 12, "action": "8 s. Teta Widad looks at her hands and bursts out laughing.", "sound": ["big warm laughter"], "lines": ["f16"] },
      { "n": 24, "page": 12, "action": "5 s. She stands up and holds out her elbow for him to take.", "sound": ["laughter"], "lines": ["f17"] },
      { "n": 25, "page": 13, "action": "14 s. Scene 5, together. Back at the tap: four soapy hands, both singing the soap song.", "sound": ["running water", "two voices singing"], "lines": ["f18"] },
      { "n": 26, "page": 13, "action": "9 s. Over the fence the donkey stretches its neck and brays along in rhythm.", "sound": ["a donkey bray in time with the song"], "lines": ["f19"] },
      { "n": 27, "page": 13, "action": "16 s. Closing image: Teta Widad and Sari at the table under the fig tree, clean hands breaking the warm bread; the donkey behind them. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the music", "birdsong"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["few-drops-cooking-oil-not-peanut-or-sesame", "pinch-plain-cocoa-powder", "soap", "towel"],
    "steps": [
      { "n": 1, "picture": "A grown-up drips a few drops of oil onto a child's open palms and sprinkles a pinch of brown cocoa powder over them; the child's hands look smeared and brown.", "loop": false },
      { "n": 2, "picture": "The child holds the hands under a running tap at a sink, with no soap; afterwards the hands still show brown smears, and the child looks puzzled.", "loop": false },
      { "n": 3, "picture": "The child rubs soap into a white lather, singing (small music notes, no letters), palm on palm and back on back; then holds up clean hands, smiling.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list, food and allergy rules) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,S=`{
  "id": "b09",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Keep trying when something is hard, and try a new way.",
  "cast": ["b09-amir", "b09-uncle"],
  "pages": [
    {
      "n": 1,
      "art": "A grassy hill in a city park on the first windy afternoon of autumn. Behind it, the flat roofs of the city; far away on the LEFT, a flat blue band of sea. Clouds race across the sky as soft flat shapes. The long grass is drawn as layered wavy bands, all leaning to the right. Amir climbs the hill beside his uncle, hugging a diamond-shaped kite, red and yellow, with a long tail of ribbons. Rule for every picture: the sea stays on the left, because the wind comes from it, so grass, hair, scarf and ribbons always lean to the right. Feeling: bright, breezy, hopeful. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Amir runs hard to the right along the hilltop, the string pulled tight behind him. The kite does not fly: it drags face-down over the grass, bouncing on the bumps, with little curved bounce lines (no letters). His uncle watches from the side, hands in his pockets. Feeling: eager effort, a little comic. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Mid-air: the kite has leapt up, flipped upside down, and is diving nose-first towards the grass. Amir, still running, looks back over his shoulder, mouth open. Feeling: oops. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "At the edge of the hill the kite sits caught in a prickly bush, its ribbons tangled. Amir stands with his arms flung out, cross. His uncle kneels and lifts the kite out with careful fingers, keeping clear of the thorns. Feeling: frustrated, still a little funny; nobody is hurt. Calm area: the grass along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Amir has dropped onto the grass with a bump: arms crossed, bottom lip out, frowning. The kite lies beside him. His uncle lowers himself to sit next to him, quiet, his face kind, hands resting on his knees. Feeling: sulky, but not alone. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Wide and calm: Amir and his uncle sit side by side on the hilltop, small in the picture. All around them the long grass leans to the right in wavy bands; the clouds stream the same way; Amir's hair, his uncle's scarf and the kite's ribbons lean the same way too. Feeling: quiet, waiting. Calm area: the big sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "l" },
      "image": null
    },
    {
      "n": 7,
      "art": "Close on Amir in profile, his eyes following the grass towards the band of sea on the left. One of his hands rests on a tuft of grass that bends away from the sea. Feeling: noticing; a thought is starting. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Amir leaps to his feet, one arm pointing at the sea, the kite in his other hand, his face lit up. His uncle looks up at him from the grass, eyebrows raised, beginning to smile. Feeling: an idea arrives. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Amir stands still with his back to the sea, facing right. The wind blows his hair forward over his cheeks. He holds the kite up high at arm's length, the string reel in his other hand, and waits. His uncle sits behind him on the grass, watching. Feeling: patient and brave. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "The wind has lifted the kite out of his hand: it hangs in the air just above and in front of him, tilted to one side. Amir stands with his feet planted, not running, letting the string slide slowly through his fingers. Feeling: breath held, hopeful. Calm area: the grass along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The kite flies high above the hill and the treetops, its ribbon tail dancing in curves. Far below, Amir stands small, both arms up, shouting with joy; his uncle is getting to his feet. Feeling: triumph. Calm area: the grass along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Last picture of the book: his uncle claps and laughs; Amir holds the string tight with both hands, grinning up at the sky; the kite is high in the upper corner. Grass, clouds, hair and ribbons all lean the same way. Warm late-afternoon light. Feeling: happy and proud. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 255,
    "shots": [
      { "n": 1, "page": 1, "action": "14 s. Scene 1, the windy hill. Open on the sky: flat clouds race across. Tilt down to the hill: the long grass ripples in layered bands, all leaning right; city roofs behind; the flat blue band of sea on the far left. The sea stays on the left in every shot. Keep the lower fifth calm for captions in every shot.", "sound": ["gusts of wind", "grass rustling", "a bright plucked-string tune"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "8 s. Amir and his uncle walk up into the frame. He hugs the red-and-yellow kite; its ribbon tail flutters to the right; his scarf flaps the same way.", "sound": ["footsteps in grass", "wind"], "lines": ["f02"] },
      { "n": 3, "page": 1, "action": "7 s. His uncle hands him the string reel; he grips it in both fists and nods. No words.", "sound": ["wind", "the tune goes on"], "lines": [] },
      { "n": 4, "page": 2, "action": "10 s. Scene 2, three tries. Amir runs right along the hilltop; the kite drags behind him, face-down in the grass.", "sound": ["running feet", "a scraping, bumping kite"], "lines": ["f03"] },
      { "n": 5, "page": 2, "action": "6 s. Close on the kite skidding and bouncing over the bumps. A sound joke: no words.", "sound": ["bump, bump, bump", "a comic boing"], "lines": [] },
      { "n": 6, "page": 3, "action": "6 s. Amir stops, frowns, sets his jaw and turns round.", "sound": ["wind"], "lines": ["f04"] },
      { "n": 7, "page": 3, "action": "8 s. A faster run: the kite jumps up, flips over in the air and crashes nose-first. Thump.", "sound": ["running feet", "a flap", "thump"], "lines": [] },
      { "n": 8, "page": 4, "action": "5 s. Amir, louder, picks the kite up again.", "sound": ["wind"], "lines": ["f05"] },
      { "n": 9, "page": 4, "action": "10 s. His fastest run: the kite swoops, dives and lands in a prickly bush. Quick and funny; nobody is hurt.", "sound": ["fast feet", "a whoosh", "a rustle of leaves"], "lines": [] },
      { "n": 10, "page": 4, "action": "7 s. His uncle kneels and lifts the kite out of the bush with careful fingers. No words.", "sound": ["leaves rustling", "the tune slows"], "lines": [] },
      { "n": 11, "page": 5, "action": "8 s. Scene 3, the stop. Amir drops onto the grass, arms crossed, the kite beside him.", "sound": ["a soft bump on grass", "the music stops"], "lines": ["f06"] },
      { "n": 12, "page": 5, "action": "6 s. Close on the kite lying on the grass; its tail lifts and flutters a little in the wind.", "sound": ["wind only"], "lines": [] },
      { "n": 13, "page": 5, "action": "12 s. His uncle sits down next to him. Neither speaks. A breathing moment: hold the two of them, side by side, for the whole shot.", "sound": ["wind", "far-off city hum"], "lines": ["f07"] },
      { "n": 14, "page": 6, "action": "14 s. Scene 4, the wind shows itself. Wide: a gust sweeps across the hill; the grass bands ripple and all lean right; the clouds race the same way; the kite's ribbons point the same way. A soft, curious music returns.", "sound": ["a long gust", "grass swishing", "soft, curious music"], "lines": [] },
      { "n": 15, "page": 6, "action": "9 s. Close on Amir watching; his eyes follow a wave travelling through the grass.", "sound": ["grass swishing"], "lines": ["f08"] },
      { "n": 16, "page": 7, "action": "8 s. The camera follows the leaning grass back, left, all the way to the flat blue band of the sea.", "sound": ["wind", "very faint waves"], "lines": ["f09"] },
      { "n": 17, "page": 7, "action": "7 s. A gust: the grass and Amir's hair lean the same way at the same moment. Hold 3 s on his face: the viewer's moment to guess.", "sound": ["a gust", "one bright note"], "lines": [] },
      { "n": 18, "page": 8, "action": "7 s. Amir jumps up and points at the sea.", "sound": ["the music lifts"], "lines": ["f10"] },
      { "n": 19, "page": 8, "action": "7 s. He looks at the kite in his hand, thinking.", "sound": ["wind"], "lines": ["f11"] },
      { "n": 20, "page": 9, "action": "10 s. Scene 5, the new way. Amir turns his back to the sea; the wind blows his hair forward over his face. He does not run.", "sound": ["wind", "quiet music"], "lines": [] },
      { "n": 21, "page": 9, "action": "8 s. He lifts the kite high in one hand, the reel in the other, and stands very still.", "sound": ["wind"], "lines": ["f12"] },
      { "n": 22, "page": 9, "action": "4 s. Stillness: only the grass moves.", "sound": ["wind only"], "lines": [] },
      { "n": 23, "page": 10, "action": "10 s. Whoosh: the wind lifts the kite out of his hand and it rises in front of him.", "sound": ["a rising whoosh", "a flutter of ribbons"], "lines": ["f13"] },
      { "n": 24, "page": 10, "action": "9 s. The kite wobbles left, then right; Amir stands planted and lets the string out slowly.", "sound": ["string whirring off the reel", "a playful wobble in the music"], "lines": ["f14"] },
      { "n": 25, "page": 11, "action": "12 s. Scene 6, flying. The kite climbs high over the hill and the trees; its tail dances.", "sound": ["the full tune, joyful", "wind"], "lines": ["f15"] },
      { "n": 26, "page": 11, "action": "10 s. The view from up beside the kite: tiny Amir and his uncle on the hill, the grass bands, the roofs, the band of sea. No words.", "sound": ["high wind", "the tune"], "lines": [] },
      { "n": 27, "page": 12, "action": "9 s. His uncle gets up, claps and laughs.", "sound": ["clapping", "laughter"], "lines": ["f16"] },
      { "n": 28, "page": 12, "action": "9 s. Amir holds the string tight and grins up at the sky.", "sound": ["wind", "the tune"], "lines": ["f17"] },
      { "n": 29, "page": 12, "action": "14 s. Closing image: Amir and his uncle sit on the hilltop, the kite high above, grass and clouds all leaning one way. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes", "wind"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["paper-cups"],
    "steps": [
      { "n": 1, "picture": "A child kneels on the floor, building a tower of paper cups three rows high, with a pile of cups beside them. A grown-up sits nearby, watching.", "loop": false },
      { "n": 2, "picture": "The tower has fallen. The child, thinking, builds again with one change; three small drawings beside them show the choices (a wider bottom row, cups upside down, fewer cups in each row), with no letters.", "loop": true },
      { "n": 3, "picture": "The child stands proudly beside a taller tower, holding up fingers to count the tries; a paper beside them has a row of tick marks, one for each try (no digits).", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,C=`{
  "id": "b10",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Feel loved and find a helping role when a new baby comes.",
  "cast": ["b10-sari", "b10-lulu", "b10-hala", "b10-karim"],
  "pages": [
    {
      "n": 1,
      "art": "A family living room on a summer afternoon. Mama sits on the sofa holding the new baby, wrapped in a pale pink blanket; Baba leans over the back of the sofa; both gaze down at her, smiling. Sari (about 3½) stands at the edge of the picture holding up a drawing he has made; nobody is looking at it. Feeling: everyone's love pointed one way; Sari outside it, not sad yet, puzzled. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Three small scenes in one picture, side by side like a strip, with no frames or letters: at the breakfast table the baby cries in Mama's arms while Sari's spoon stops mid-air; at lunch Baba walks the crying baby while Sari eats alone; at night a dark window with a little lamp, the baby's crying shown as curved lines. Mama and Baba look more tired in each scene. Feeling: busy, noisy, a bit funny, a bit lonely. Calm area: the floor band along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Sari sits alone on the bottom stair of the house, chin in both hands, elbows on his knees. Through the doorway behind him, Mama and Baba bend over the baby. Feeling: left out, small. Calm area: the wall above the stairs, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Outside the house on a hot summer night: deep blue sky, a big round moon, the bedroom window wide open and glowing warm yellow, a thin curtain lifting in the warm air. Small dark bushes; a few stars. Feeling: still, warm, waiting. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "l" },
      "image": null
    },
    {
      "n": 5,
      "art": "Inside the parents' bedroom by lamplight: Mama, in her nightclothes, rocks the crying baby in her arms; curved cry lines (no letters) rise from the baby. The moon looks in at the open window. Feeling: tired love. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Baba walks up and down the bedroom with the crying baby on his shoulder, patting her back; a faint dotted path on the floor shows his back-and-forth walk. Mama sits on the edge of the bed, head in her hand, exhausted. Feeling: nothing works; nobody is cross. Calm area: the floor band along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Sari stands in the bedroom doorway in his striped pyjamas, holding the door frame, watching. Above his head, a soft round glow like a thought: a smaller Sari on Mama's lap, the moon and a little fish (a remembered picture, pale and dreamy, no letters). Feeling: remembering, an idea forming. Calm area: the dark hallway wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Sari climbs onto the big bed and kneels right beside his baby sister, who lies crying on a blanket between Mama and Baba. Mama and Baba, sitting on the bed, look at him in surprise. Sari takes a big breath, cheeks round. Feeling: brave, gentle. Calm area: the wall above the bed, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Close and dreamy: Sari sings, eyes half closed, his face near the baby's. The moonlight from the window lies across the bed; on the wall, the shadow of a little fish seems to swim towards the moon. Soft musical curls float from Sari's mouth (no notes, no letters). Feeling: tender, magical. Calm area: the wall and moonlight across the top.",
      "zone": { "side": "full", "v": "top", "size": "l" },
      "image": null
    },
    {
      "n": 10,
      "art": "Close-up: the baby has stopped crying and looks up at Sari with wide, wet eyes. Her tiny hand is wrapped round his finger. Sari's face: amazed and very careful. Feeling: the turn of the story; a quiet, enormous moment. Calm area: the blanket along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The whole family on the big bed in moonlight: Baba leans in, whispering; Mama smiles at Sari with tired, shining eyes, one hand on his back; the baby is awake and calm, eyes open, still holding Sari's finger. Feeling: warm, together. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Last picture of the book, another evening: Sari stands proudly beside the baby's cot, one hand resting on its side rail, singing; the baby lies asleep on her back in her own cot, on a flat mattress with nothing else in the cot (no pillow, loose blanket or toy); Mama leans in the doorway, smiling and resting. The moon in the open window. Feeling: proud, peaceful, needed. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 255,
    "shots": [
      { "n": 1, "page": 1, "action": "14 s. Scene 1, the new baby. Black, then a soft music-box tune; fade up on the living room: Mama on the sofa holding the baby, Baba leaning over, both gazing at her. Sari at the edge of the frame. Keep the lower fifth calm for captions in every shot.", "sound": ["a soft music-box tune", "a baby's small gurgle"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "7 s. Sari holds up a drawing and waits; nobody turns. He lowers it slowly. No words.", "sound": ["the music box, slowing"], "lines": [] },
      { "n": 3, "page": 2, "action": "10 s. Breakfast: the baby cries in Mama's arms; Sari's spoon stops halfway to his mouth.", "sound": ["a baby crying, not loud", "a spoon on a bowl"], "lines": [] },
      { "n": 4, "page": 2, "action": "7 s. Lunch: Baba walks past with the crying baby; Sari eats alone at the table.", "sound": ["crying, passing by", "a clock ticking"], "lines": [] },
      { "n": 5, "page": 3, "action": "6 s. Sari tugs Mama's sleeve; she answers without looking away from the baby.", "sound": ["soft crying"], "lines": ["f02"] },
      { "n": 6, "page": 3, "action": "5 s. Sari tugs Baba's sleeve; the same.", "sound": ["soft crying"], "lines": ["f03"] },
      { "n": 7, "page": 3, "action": "14 s. Sari sits on the bottom stair, chin in his hands. A breathing moment: hold. His thought is spoken softly over the shot (his lips do not move).", "sound": ["a single low cello note", "far-off crying"], "lines": ["f04"] },
      { "n": 8, "page": 4, "action": "14 s. Scene 2, the hot night. Outside the house: deep blue sky, the big round moon, the open window glowing. Slow push in towards the window.", "sound": ["cicadas", "a warm night breeze"], "lines": ["f05"] },
      { "n": 9, "page": 4, "action": "6 s. Inside: the curtain lifts in the warm air; moonlight lies on the floor.", "sound": ["cicadas, softer", "a curtain stirring"], "lines": [] },
      { "n": 10, "page": 5, "action": "9 s. Sari in his own bed, awake, hears the crying through the wall. He pulls his pillow over his ears, then takes it off and sits up.", "sound": ["crying through a wall"], "lines": [] },
      { "n": 11, "page": 5, "action": "9 s. The parents' bedroom: the baby cries; Mama lifts her and rocks her, back and forth.", "sound": ["the baby crying", "a creaking floorboard"], "lines": ["f06"] },
      { "n": 12, "page": 5, "action": "8 s. Mama rocking, eyes closing with tiredness.", "sound": ["crying"], "lines": ["f07"] },
      { "n": 13, "page": 6, "action": "10 s. Baba takes the baby and walks her up and down, up and down. The crying goes on.", "sound": ["footsteps up and down", "crying"], "lines": ["f08"] },
      { "n": 14, "page": 7, "action": "8 s. Scene 3, the song. Sari in the doorway in his pyjamas, watching.", "sound": ["crying, a little lower"], "lines": [] },
      { "n": 15, "page": 7, "action": "11 s. Close on Sari remembering: a soft glow, and inside it a smaller Sari on Mama's lap, the moon and a little fish; a faint hummed tune without words. The glow fades.", "sound": ["Mama humming the lullaby tune, far and soft"], "lines": ["f09"] },
      { "n": 16, "page": 8, "action": "8 s. Sari climbs onto the big bed and kneels beside the baby. Mama and Baba look at him, surprised.", "sound": ["the bed creaks", "crying"], "lines": [] },
      { "n": 17, "page": 8, "action": "6 s. Sari takes a deep breath. Mama and Baba glance at each other.", "sound": ["one breath", "crying"], "lines": [] },
      { "n": 18, "page": 9, "action": "12 s. Sari sings the first half of the song; the crying grows smaller under his voice. The moon in the window seems to lean closer.", "sound": ["Sari's voice alone", "the crying fading"], "lines": ["f10"] },
      { "n": 19, "page": 9, "action": "12 s. The second half; a plucked string joins his tune very softly. On the wall, the shadow of a little fish swims across the moonlight.", "sound": ["Sari singing", "a plucked string joining in"], "lines": ["f11"] },
      { "n": 20, "page": 10, "action": "6 s. Silence. The baby's eyes open and look at Sari.", "sound": ["cicadas only"], "lines": ["f12"] },
      { "n": 21, "page": 10, "action": "10 s. Close-up: a tiny hand finds Sari's finger and holds on. Hold 3 s after it closes. No words.", "sound": ["one soft chime"], "lines": [] },
      { "n": 22, "page": 11, "action": "7 s. Baba leans in and whispers.", "sound": ["cicadas"], "lines": ["f13"] },
      { "n": 23, "page": 11, "action": "7 s. Mama smiles at Sari, her eyes shining.", "sound": ["the lullaby tune, very soft"], "lines": ["f14"] },
      { "n": 24, "page": 11, "action": "6 s. Mama's hand rests on Sari's back.", "sound": ["the lullaby tune"], "lines": ["f15"] },
      { "n": 25, "page": 11, "action": "8 s. A breathing moment: the family on the bed in moonlight, the baby awake and calm with her eyes open; nobody moves; only the curtain stirs.", "sound": ["cicadas", "the curtain"], "lines": [] },
      { "n": 26, "page": 12, "action": "10 s. Scene 4, the big brother's job. Another evening: the baby cries in her cot (nothing else in the cot, as on page 12); Mama calls from the doorway; Sari runs in and stands by the cot.", "sound": ["a small cry", "quick footsteps"], "lines": [] },
      { "n": 27, "page": 12, "action": "8 s. Sari hums the song at the cot side; the baby calms; Mama and Baba sit down together and rest.", "sound": ["Sari humming the tune"], "lines": ["f16"] },
      { "n": 28, "page": 12, "action": "16 s. Closing image: the baby asleep on her back in her own cot, nothing else in it, Sari beside it, the moon in the open window. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the lullaby", "cicadas"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["doll-or-soft-toy", "box-or-flat-floor-spot"],
    "steps": [
      { "n": 1, "picture": "A child sits on a sofa holding a doll the right way: one hand under its head and neck, one under its bottom, the doll close to the chest. A grown-up sits beside them, showing the same hold with their own hands.", "loop": false },
      { "n": 2, "picture": "The child, still sitting, rocks the doll gently from side to side and sings; small curved lines show the slow rocking and soft musical curls float up (no notes, no letters).", "loop": true },
      { "n": 3, "picture": "The child lays the doll on its back in a shallow open box on the floor, its pretend bed, with nothing else in the box (no blanket, pillow or toy), and whispers to it.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,w=`{
  "id": "b11",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Hear the beats (syllables) in a word by clapping them.",
  "cast": ["b11-maya", "b11-drummer", "b11-boy", "b11-mum"],
  "pages": [
    {
      "n": 1,
      "art": "A small city square in spring at dusk: the sky fades from pink to deep blue; round street lamps have just come on, each a soft circle of light. Stone steps on one side; a low wall with a small tree beside it; a fruit cart in a corner, piled with round watermelons and oranges. The drummer, a young man, sits on the steps with a big round drum between his knees. Feeling: warm, the day winding down, something about to begin. Calm area: the evening sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Five children run in and sit on the ground in a half circle round the drummer. Maya sits right at the front, knees up, eyes bright. Her mother sits on a bench behind them. Pigeons (one pigeon shape, repeated) strut between the children's feet, pecking at crumbs. Feeling: lively, expectant. Calm area: the paving along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "The drummer leans forward with a twinkle, one hand raised over the drum. His eyes glance sideways at the low wall, where a cat lies dozing under the small tree; the children follow his glance. One soft curved beat line rises from the drum (no letters). Feeling: a game starts, playful. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "A boy in a cap shoots his hand up, shouting, sure of himself; the drummer points back at him, grinning. Then the drummer's eyes drop to the pigeons at the children's feet; two beat lines rise from the drum. Feeling: quick, cheerful. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Maya bounces up on her knees, shouting her guess, arms wide. All the pigeons burst into the air at once, wings everywhere, circling the street lamps; the children duck and laugh. The drummer nods, smiling. Feeling: a joyful flurry. Calm area: the paving along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "The drummer's hands bounce on the drum four times (four small beat lines, no digits). The children look at each other, shrugging, one scratching his head, Maya frowning in thought. Feeling: puzzled, funny. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "The drummer points to the fruit cart in the corner, piled with watermelons and oranges. All the children clap together, hands in the air, mouths open in a shout. Feeling: the answer, all together. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Quiet: the drummer looks straight at Maya and taps the drum very softly with two fingers (two faint beat lines). The other children turn to look at Maya too. The lamps glow; the pigeons are gone. Feeling: a hush, a mystery. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Close on Maya thinking hard: eyes glancing up at the empty sky where the pigeons were, a finger on her chin. Behind her, out of focus, the drummer watches her with a small smile. Feeling: puzzling it out, almost there. Calm area: the dusky sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "l" },
      "image": null
    },
    {
      "n": 10,
      "art": "Maya jumps to her feet, hands on her chest, face shining with surprise and delight. The drummer laughs, head back, both hands on the drum. Feeling: the joy of being seen. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The whole group claps together, the drummer keeping the beat; Maya in the middle, beaming. Each child has a different happy face; one has eyes shut, concentrating on their own name. Maya's mother claps on her bench. Feeling: belonging, rhythm, fun. Calm area: the paving along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Last picture of the book: a quiet street at night lined with street lamps; a round moon; a tree. Maya walks home holding her mother's hand, clapping her free hand against her mother's, looking up at a lamp. At the end of the street, her front door with a lit window. Feeling: sleepy, happy, still humming with the game. Calm area: the night sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 250,
    "shots": [
      { "n": 1, "page": 1, "action": "14 s. Scene 1, the square at dusk. The sky turns from pink to blue; the street lamps come on one by one, each a soft round glow. Keep the lower fifth calm for captions in every shot. The drum track is laid per language with the voice (beat counts differ by language): the picture never shows how many beats are played.", "sound": ["evening city hum", "swifts calling far above", "pigeons cooing"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "8 s. The drummer walks in with his big round drum, sits on the steps and taps it once to test it.", "sound": ["footsteps on stone", "one soft drum beat"], "lines": [] },
      { "n": 3, "page": 2, "action": "10 s. Children run in and sit round him; Maya slides in at the front; her mother sits on a bench behind.", "sound": ["running feet", "children's chatter"], "lines": [] },
      { "n": 4, "page": 2, "action": "6 s. Pigeons strut between the children's feet, pecking. A small comic beat: one pigeon pecks a shoelace.", "sound": ["pigeons cooing", "a giggle"], "lines": [] },
      { "n": 5, "page": 2, "action": "8 s. The drummer warms up with a little rhythm; the pigeons bob their heads in time.", "sound": ["a light drum rhythm"], "lines": [] },
      { "n": 6, "page": 3, "action": "9 s. Scene 2, the game. The drummer leans forward, eyes twinkling.", "sound": ["the rhythm stops", "an expectant hush"], "lines": ["f02"] },
      { "n": 7, "page": 3, "action": "7 s. He glances at the low wall: a cat dozes under the small tree. He plays the word's beats, laid per language.", "sound": ["the drum: the word's beats in this language"], "lines": [] },
      { "n": 8, "page": 4, "action": "5 s. A boy in a cap shoots his hand up.", "sound": ["a quick shout"], "lines": ["f03"] },
      { "n": 9, "page": 4, "action": "5 s. The drummer points at him and grins.", "sound": ["laughter"], "lines": ["f04"] },
      { "n": 10, "page": 4, "action": "6 s. He looks down at the pigeons and plays the next word's beats.", "sound": ["the drum: the next word's beats"], "lines": [] },
      { "n": 11, "page": 5, "action": "6 s. Maya bounces up on her knees.", "sound": ["a bright shout"], "lines": ["f05"] },
      { "n": 12, "page": 5, "action": "10 s. All the pigeons flap up at once and circle the lamps; the children duck and laugh.", "sound": ["a burst of wings", "laughter"], "lines": [] },
      { "n": 13, "page": 6, "action": "10 s. The drummer plays a long word, his hands bouncing.", "sound": ["the drum: the long word's beats"], "lines": ["f06"] },
      { "n": 14, "page": 6, "action": "7 s. The children look at each other and shrug. A breathing pause.", "sound": ["a puzzled little musical rise"], "lines": [] },
      { "n": 15, "page": 7, "action": "7 s. The drummer points at the fruit cart piled with watermelons and oranges.", "sound": ["a playful drum roll"], "lines": [] },
      { "n": 16, "page": 7, "action": "6 s. The boy shouts the answer; the others join in.", "sound": ["children shouting together"], "lines": ["f07"] },
      { "n": 17, "page": 7, "action": "10 s. Everyone claps the word together, one clap per beat, hands high.", "sound": ["claps in this language's beats", "laughter"], "lines": [] },
      { "n": 18, "page": 8, "action": "8 s. Scene 3, the riddle. The drummer turns and looks straight at Maya. The square goes quiet; only pigeons coo far away.", "sound": ["far-off cooing", "a held note"], "lines": ["f08"] },
      { "n": 19, "page": 8, "action": "7 s. Close on his hands: two very soft beats.", "sound": ["two soft drum beats"], "lines": [] },
      { "n": 20, "page": 9, "action": "11 s. Close on Maya, thinking: she looks up for the pigeons (gone), then back into the drummer's eyes.", "sound": ["a gentle ticking rhythm"], "lines": ["f09"] },
      { "n": 21, "page": 9, "action": "4 s. Hold on her face: the viewer's moment to guess.", "sound": ["silence, then one bright note"], "lines": [] },
      { "n": 22, "page": 10, "action": "7 s. Maya jumps to her feet.", "sound": ["a delighted gasp"], "lines": ["f10"] },
      { "n": 23, "page": 10, "action": "7 s. The drummer laughs and drums her name again, softly.", "sound": ["two soft beats", "laughter"], "lines": [] },
      { "n": 24, "page": 10, "action": "7 s. A breathing moment: Maya sits down, glowing; on the bench, her mother claps without a sound.", "sound": ["warm music begins"], "lines": [] },
      { "n": 25, "page": 11, "action": "12 s. Scene 4, everyone's names. All the children clap Maya's name together, again and again.", "sound": ["group claps in time", "the drum keeping the beat"], "lines": ["f11"] },
      { "n": 26, "page": 11, "action": "12 s. Quick close-ups, about 2 s each: every child claps their own name; the drummer plays along.", "sound": ["claps", "drum", "happy music"], "lines": [] },
      { "n": 27, "page": 12, "action": "9 s. Scene 5, home. Maya and her mother walk down a quiet street lined with lamps.", "sound": ["footsteps", "a soft night tune"], "lines": ["f12"] },
      { "n": 28, "page": 12, "action": "12 s. Maya claps at the moon, at a tree, at her door, one clap per beat; her mother claps along.", "sound": ["claps in this language's beats", "crickets"], "lines": ["f13"] },
      { "n": 29, "page": 12, "action": "16 s. Closing image: Maya's house at night, the window glowing, a street lamp, the moon above. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes", "crickets"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["pot-or-plastic-bowl", "wooden-spoon"],
    "steps": [
      { "n": 1, "picture": "A child kneels on the floor in front of an upside-down cooking pot and beats it with a wooden spoon. Above the pot, a few dots show the beats of the child's name (dots only, no letters or digits). A grown-up sits beside them, clapping along.", "loop": false },
      { "n": 2, "picture": "The same child drums while small pictures of family faces float above (a grandparent, a parent, a baby, a cat), each with a short row of dots underneath for its beats.", "loop": true },
      { "n": 3, "picture": "The family faces are lined up in a row with spoons laid under each one, one spoon per beat; the child points to the longest row, delighted.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,T=`{
  "id": "b12",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Tell solid shapes apart: ball, cube, cylinder and cone.",
  "cast": ["b12-maya", "b12-mum"],
  "pages": [
    {
      "n": 1,
      "art": "A summer morning in the shared community garden behind Maya's block of flats (the same block as Sari's): a lawn that slopes gently down to a row of tomato plants staked on sticks; low hills behind. Maya's mother, in work clothes and gloves, and Maya carry a pile of leftover pieces down the garden between them: wooden blocks, a long pipe, an orange cone; Maya's ball is tucked under her arm. Feeling: busy, sunny, a project starting. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Close on the wooden cubes on the grass, each clearly a cube with flat square faces, in plain wood colours (no letters or numbers on them). Maya, tongue between her teeth, sets one cube on top of two others; a little wall of cubes is growing. Her mother kneels beside her, turning a cube to show its faces. Feeling: careful, proud. Calm area: the grass along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Maya holds the long round pipe up to one eye like a telescope; through its round end we see a circle of blue sky and a small cloud. Her mother laughs, hands on hips. Feeling: playful wonder. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "The old orange cone stands on the grass, wide at the bottom, pointed at the top. Maya's ball sits beside it, round all over. Maya's mother points at the cone, then up into the air, as if placing it on a roof. Feeling: curious, a puzzle taking shape. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Wide: the garden slope is clear now, running down to the tomato plants. The pipe lies on its side on the grass where Maya's mother has just put it down, already beginning to turn; little curved motion lines (no letters). Maya's mother has turned away to fetch a board. Feeling: a small surprise about to happen. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "The pipe rolls fast down the slope towards the bright red tomatoes, motion lines behind it. Maya's mother, hands on her cheeks, mouth open, more comic than frightened. Feeling: light, funny suspense. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Close on Maya thinking fast, eyes wide. Around her head, three small floating pictures (no letters): a ball with curved motion lines, a tube with curved motion lines, a box standing still. Feeling: an idea arriving. Calm area: the plain sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "l" },
      "image": null
    },
    {
      "n": 8,
      "art": "Maya, mid-stride, has shoved a wooden cube into the path of the pipe; the pipe has bumped against it and stopped, a hand's width from the first tomato plant. A tiny bump star where they meet (a shape, no letters). Feeling: saved, triumphant. Calm area: the grass in the foreground along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Maya's mother laughs, bending forward, and stands the pipe up on its flat end on the grass; Maya nudges it with one finger and it does not roll. Feeling: warm teasing, a builder's secret shared. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Building together: walls of stacked cubes, knee-high to Maya; her mother lays a flat board across the top for a roof; the pipe stands upright on the roof as a chimney. Feeling: teamwork, busy hands. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Maya, standing on the grass, reaches up and sets the orange cone on top of the little roof, point upwards. The toy house is only as tall as her shoulder, so she needs no step. Feeling: the finishing touch. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Last picture of the book: the finished toy house at the bottom of the garden: cube walls, a cylinder chimney, an orange cone on top. A teddy bear and a toy horse peek out of the doorway. In front of it, in a little patch of grass, sits the round ball. Maya and her mother sit on the lawn admiring it, tomato plants behind. Feeling: proud, sunny, complete. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 250,
    "shots": [
      { "n": 1, "page": 1, "action": "14 s. Scene 1, the garden. Morning in the community garden behind the block of flats: the sloping lawn, the row of tomato plants at the bottom, hills behind. Maya and her mother carry the pieces down the garden. Keep the lower fifth calm for captions in every shot.", "sound": ["birdsong", "a cheerful plucked-string tune"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "8 s. They drop the pile: each shape moves in its own way. The cubes thud and stay; the ball bounces away; the cone wobbles and settles; the pipe lies still for now.", "sound": ["thud, thud", "a bouncing ball", "a wobble"], "lines": [] },
      { "n": 3, "page": 1, "action": "7 s. Maya's mother pulls on her work gloves and checks each piece; Maya copies her, very seriously.", "sound": ["the tune"], "lines": [] },
      { "n": 4, "page": 2, "action": "9 s. Her mother turns a cube in her hand, showing its flat faces one by one.", "sound": ["a soft wooden knock"], "lines": ["f02"] },
      { "n": 5, "page": 2, "action": "12 s. Maya stacks cubes, one knock per cube; a little wall grows.", "sound": ["tok, tok, tok on the beat"], "lines": ["f03"] },
      { "n": 6, "page": 3, "action": "8 s. Her mother lifts the long pipe.", "sound": ["a hollow pipe sound"], "lines": ["f04"] },
      { "n": 7, "page": 3, "action": "7 s. Maya peeks through the pipe: through the round end we see sky and a cloud drifting.", "sound": ["a breathy hum through the pipe"], "lines": ["f05"] },
      { "n": 8, "page": 4, "action": "8 s. Her mother sets the cone on the grass, wide end down, point up.", "sound": ["a light tap"], "lines": ["f06"] },
      { "n": 9, "page": 4, "action": "7 s. Maya's ball rolls off in a new direction every time she puts it down; she chases it and sits it by the wall.", "sound": ["a rolling ball", "giggles"], "lines": [] },
      { "n": 10, "page": 4, "action": "8 s. Maya tips the cone onto its side: it rolls round in a little circle around its point. She giggles.", "sound": ["a circling roll", "a giggle"], "lines": [] },
      { "n": 11, "page": 5, "action": "8 s. Scene 2, the runaway pipe. Her mother lays the pipe down on the grass and turns to fetch a board. The pipe begins to turn.", "sound": ["a creak", "the music pauses"], "lines": ["f07"] },
      { "n": 12, "page": 6, "action": "12 s. The pipe rolls down the slope, faster and faster; the camera follows at grass height; the tomato plants grow bigger ahead.", "sound": ["a rolling rumble", "quick comic music"], "lines": [] },
      { "n": 13, "page": 6, "action": "5 s. Her mother, hands on cheeks.", "sound": ["a gasp"], "lines": ["f08"] },
      { "n": 14, "page": 7, "action": "10 s. Close on Maya thinking: three quick simple pictures float by her head, a ball rolling, a tube rolling, a box sitting still.", "sound": ["three quick notes, then a held one"], "lines": ["f09"] },
      { "n": 15, "page": 8, "action": "7 s. She grabs a cube and shoves it in front of the pipe. Bump.", "sound": ["a hollow bump"], "lines": ["f10"] },
      { "n": 16, "page": 8, "action": "6 s. The pipe rests against the cube, a hand's width from the tomatoes. A tomato plant sways. A breath.", "sound": ["leaves rustling", "a relieved sigh"], "lines": [] },
      { "n": 17, "page": 9, "action": "7 s. Her mother laughs, hands on knees.", "sound": ["laughter"], "lines": ["f11"] },
      { "n": 18, "page": 9, "action": "9 s. Her mother stands the pipe on its flat end; Maya nudges it; it stays.", "sound": ["a soft wooden tap"], "lines": ["f12"] },
      { "n": 19, "page": 9, "action": "7 s. Maya tries to make the standing pipe roll; it only rocks and settles again. She laughs.", "sound": ["a rocking clunk", "a laugh"], "lines": [] },
      { "n": 20, "page": 10, "action": "16 s. Scene 3, building. A montage on the beat: cubes stacked into walls, a board laid on as a roof, the pipe stood up as a chimney. Each piece lands on a beat of the music.", "sound": ["building music, a clear steady beat", "taps on each beat"], "lines": [] },
      { "n": 21, "page": 10, "action": "8 s. Maya tries to stack the ball on a cube: it rolls straight off. She shrugs and laughs.", "sound": ["a rolling ball", "a comic plink"], "lines": [] },
      { "n": 22, "page": 11, "action": "9 s. Maya sets the cone on the roof, point up.", "sound": ["a bright chime"], "lines": ["f13"] },
      { "n": 23, "page": 11, "action": "6 s. A breathing moment: Maya and her mother step back to look.", "sound": ["birdsong"], "lines": [] },
      { "n": 24, "page": 11, "action": "6 s. A butterfly lands on the cone's tip and opens its wings.", "sound": ["a soft flutter"], "lines": [] },
      { "n": 25, "page": 12, "action": "10 s. Scene 4, moving in. Maya carries her toys in one by one: a teddy, a toy horse.", "sound": ["the tune returns, warm"], "lines": ["f14"] },
      { "n": 26, "page": 12, "action": "9 s. The ball sits in the little patch of grass in front of the house.", "sound": ["the tune"], "lines": ["f15"] },
      { "n": 27, "page": 12, "action": "10 s. The camera circles the toy house once, slowly: cube, cylinder, cone, and the ball.", "sound": ["the tune, slowing"], "lines": [] },
      { "n": 28, "page": 12, "action": "16 s. Closing image: the toy house at the bottom of the garden, tomatoes behind, Maya and her mother sitting on the lawn. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes", "birdsong"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["ball-small-box-kitchen-roll-tube-plastic-cup-funnel", "tray-and-thick-book"],
    "steps": [
      { "n": 1, "picture": "A child and a grown-up gather things on the floor: a ball, a small box, a kitchen-roll tube, a plastic cup and a funnel.", "loop": false },
      { "n": 2, "picture": "A tray rests with one end on a thick book, making a gentle slope. The child sets the tube on its side at the top; curved motion lines show it rolling down. The grown-up watches, hand to chin, as if asking what will happen.", "loop": true },
      { "n": 3, "picture": "Three sheets of paper on the floor, each with a simple drawing: a curved arrow, a little tower, and both together. The child places each object on a sheet: the ball on the arrow, the box on the tower, the cup on both.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,E=`{
  "id": "b13",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Continue an AB pattern, and spot a mistake in it.",
  "cast": ["b13-amir", "b13-tiler", "b13-neighbour"],
  "pages": [
    {
      "n": 1,
      "art": "A narrow, crooked alley in the old part of a city on a summer morning: honey-coloured stone walls, a stone arch, small windows with wooden shutters, a strip of blue sky above. At the far end, a red wooden door with a stone step. A young tiler pushes a small cart stacked with square tiles, plain yellow and plain green (no patterns or letters on them), into the alley. Feeling: sunny, quiet, the start of something. Calm area: the strip of sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Amir (5) sits on the step of his red door, chin in his hands, watching. A few steps away the tiler kneels and presses a yellow tile down beside a green one; the path is a single line of big square tiles, one tile wide, running along the alley floor. A small curved line shows the click of the tile (no letters). Feeling: calm, absorbed. Calm area: the stone wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Amir nods along, mouth open in song, one hand beating time on his knee; the tiler glances up at him and smiles while setting the next tile. The line of tiles alternates yellow, green, yellow, green. Feeling: rhythm, friendship without words. Calm area: the stone wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Seen from above, like a map of the alley: the yellow-green line of tiles stretches from the corner most of the way to the red door. Shadows show morning light. Amir stands on his step, the tiler kneels at the end of the line. Feeling: progress, getting closer. Calm area: the plain alley floor along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "A neighbour, a woman with a shopping basket on her arm, has stopped beside the tiler; they talk and laugh. The tiler looks up at her, not at his hands, while setting another tile. Amir watches from his step. Feeling: friendly chatter, a small slip about to happen. Calm area: the stone wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Close on the line of tiles, seen from Amir's height: yellow, green, yellow, green, green. The two green tiles side by side stand out clearly. At the edge of the picture, Amir's frowning face and pointing eyes. Feeling: something is not right; a puzzle for the reader. Calm area: the alley floor along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Amir stands on one foot on his step, lips pressed together, wobbling, bursting to speak, while the two grown-ups go on chatting. Feeling: polite waiting, funny effort. Calm area: the stone wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "The neighbour walks away round the corner, waving goodbye over her shoulder. Amir has jumped off his step and points straight at the second green tile, his whole arm stretched out. Feeling: finally, his turn to speak. Calm area: the stone wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The tiler, kneeling, laughs with his head back and one hand on his forehead; with the other hand he lifts the extra green tile out. A yellow tile waits beside it. Amir beams. Feeling: a mistake owned with a laugh; respect between the two. Calm area: the stone wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "The tiler, kneeling, holds out the last two tiles, one yellow and one green, on his flat palms; Amir carefully lays the yellow one in the gap at the end of the line, the green one waiting in his other hand. The tiler steadies the tile beside Amir's fingers. Feeling: trust, concentration, pride. Calm area: the alley floor along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Seen from above again: the finished path, yellow, green, yellow, green, from the corner of the alley right up to the red door's step. Amir and the tiler stand side by side at the end, admiring it. Feeling: complete, orderly, pleased. Calm area: the plain alley floor along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Last picture of the book, the next morning: Amir hops along the dry path, one foot in the air, mid-hop on a yellow tile, arms out for balance. The tiler, at the corner with his empty cart, claps. Soft morning light on the stone. Feeling: joy, rhythm, home. Calm area: the strip of sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 255,
    "shots": [
      { "n": 1, "page": 1, "action": "16 s. Scene 1, the alley. A summer morning in the old part of a city: stone walls, an arch, shutters, a strip of sky, the red door at the end. The tiler wheels his cart of tiles in. Keep the lower fifth calm for captions in every shot. Music rule for the whole film: every tile that goes down sounds one note on the beat, a low note for yellow and a high note for green.", "sound": ["a quiet morning alley", "cart wheels on stone", "a simple marimba beat begins"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "8 s. The tiler kneels, smooths a flat bed for the tiles and sets the first one down on the beat.", "sound": ["a scrape", "the first tile note, low"], "lines": [] },
      { "n": 3, "page": 1, "action": "6 s. Close on the cart: plain yellow and plain green square tiles stacked side by side.", "sound": ["the beat"], "lines": [] },
      { "n": 4, "page": 2, "action": "12 s. Amir on his doorstep, chin in his hands. Tiles go down on the beat: yellow low, green high, yellow low, green high.", "sound": ["tile notes on the beat: low, high, low, high"], "lines": [] },
      { "n": 5, "page": 3, "action": "9 s. Amir nods and sings along with the notes.", "sound": ["Amir's voice with the marimba"], "lines": ["f02"] },
      { "n": 6, "page": 3, "action": "7 s. The tiler notices, smiles, and lays the next tiles exactly on Amir's beat.", "sound": ["the beat, steady"], "lines": [] },
      { "n": 7, "page": 4, "action": "14 s. Days pass in three short beats: the shadows swing across the alley, Amir's shirt changes colour, the path grows closer to the door.", "sound": ["the tune repeating, a little fuller each day"], "lines": ["f03"] },
      { "n": 8, "page": 5, "action": "8 s. Scene 2, the slip. A neighbour with a shopping basket stops by the tiler.", "sound": ["footsteps", "the beat goes on"], "lines": ["f04"] },
      { "n": 9, "page": 5, "action": "6 s. The tiler answers, laughing, looking at her while his hands keep working.", "sound": ["laughter", "the beat"], "lines": ["f05"] },
      { "n": 10, "page": 5, "action": "10 s. Close on the tiles going down: low, high, low, high, and then a high note again, off the beat. The music hiccups.", "sound": ["low, high, low, high, high: the last note late and wrong"], "lines": [] },
      { "n": 11, "page": 6, "action": "7 s. Amir frowns.", "sound": ["the music stops"], "lines": ["f06"] },
      { "n": 12, "page": 6, "action": "7 s. Amir counts along the path with one finger.", "sound": ["the tile notes, played softly one by one under his voice"], "lines": ["f07"] },
      { "n": 13, "page": 6, "action": "4 s. Hold on the two green tiles side by side: the viewer's moment to spot it.", "sound": ["silence"], "lines": [] },
      { "n": 14, "page": 7, "action": "8 s. Amir opens his mouth, then closes it: the grown-ups are still chatting.", "sound": ["chatter"], "lines": ["f08"] },
      { "n": 15, "page": 7, "action": "12 s. Amir waits on one foot, then the other, wobbling. A small comic dance of patience; no words.", "sound": ["a wobbly bassoon tune", "chatter"], "lines": [] },
      { "n": 16, "page": 8, "action": "6 s. The neighbour waves goodbye and goes round the corner.", "sound": ["footsteps fading"], "lines": [] },
      { "n": 17, "page": 8, "action": "6 s. Amir jumps off his step and points.", "sound": ["a hop"], "lines": ["f09"] },
      { "n": 18, "page": 9, "action": "8 s. The tiler looks, looks again, and laughs.", "sound": ["a warm laugh"], "lines": ["f10"] },
      { "n": 19, "page": 9, "action": "10 s. He lifts the green tile out and sets a yellow one in: its low note lands right on the beat, and the tune is whole again.", "sound": ["a lift", "the low note, on the beat", "the tune resumes"], "lines": [] },
      { "n": 20, "page": 10, "action": "8 s. Scene 3, Amir's turn. The tiler holds out the last two tiles.", "sound": ["the beat, softer"], "lines": ["f11"] },
      { "n": 21, "page": 10, "action": "8 s. Amir looks at the last tile in the line, thinking.", "sound": ["one held note"], "lines": ["f12"] },
      { "n": 22, "page": 10, "action": "11 s. Amir lays yellow, then green, very carefully, the tiler's hand beside his: two notes, both on the beat.", "sound": ["low note", "high note"], "lines": [] },
      { "n": 23, "page": 11, "action": "14 s. Wide from above: the finished path. The camera glides along it from the corner to the red door, one note per tile: the whole tune at last.", "sound": ["the complete tile tune"], "lines": ["f13"] },
      { "n": 24, "page": 12, "action": "8 s. The next morning: the path is dry; Amir stands at the corner, ready.", "sound": ["birds", "a breath"], "lines": [] },
      { "n": 25, "page": 12, "action": "12 s. Amir hops the path, one hop per tile, each hop playing its note.", "sound": ["the tile tune, one note per hop", "giggles"], "lines": ["f14"] },
      { "n": 26, "page": 12, "action": "6 s. The tiler, at the corner with his empty cart, claps.", "sound": ["clapping"], "lines": [] },
      { "n": 27, "page": 12, "action": "6 s. Amir sits on his doorstep and looks back along his path, smiling.", "sound": ["the tune, slowing"], "lines": [] },
      { "n": 28, "page": 12, "action": "16 s. Closing image: the alley from above, the yellow-green path like a line of music leading to the red door. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["fallen-leaves", "large-stones", "small-sticks"],
    "steps": [
      { "n": 1, "picture": "A grown-up and a child, both in sun hats, gather fallen leaves from the ground and fist-sized stones into a basket under a shady tree.", "loop": false },
      { "n": 2, "picture": "On the ground, a line: leaf, stone, leaf, stone, and an empty space at the end. The child holds a leaf over the space, ready to put it down; the grown-up watches.", "loop": true },
      { "n": 3, "picture": "The child lays a new line (leaf, leaf, stone, leaf, leaf, stone) and points to the end; the grown-up crouches to add the next piece.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list, outdoors rules) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,Oe=`{
  "id": "b14",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "Show respect to older people by greeting them and offering your seat.",
  "cast": ["b14-sari", "b14-karim", "b14-old-woman", "b14-driver"],
  "pages": [
    {
      "n": 1,
      "art": "Inside a city bus on a rainy winter morning. Through the big front windscreen, two wipers sweep the rain away; through the side windows, the street is a blur of grey-blue rain bands and round car lights. Sari (5) sits in a window seat, cosy in his coat; Baba Karim stands in the aisle right beside him, holding the upright pole. Two or three other passengers sit further back as simple, quiet shapes. Feeling: warm inside, wet outside. Calm area: the bus ceiling across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Close on the steamy window: Sari's finger draws a big round sun with long rays in the mist (the lines are clear, bright gaps in the steam, no letters). Raindrops run down the outside of the glass. Sari's face is reflected faintly, tongue out in concentration. Feeling: absorbed, happy. Calm area: the plain steam across the top of the window.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "The bus at a stop, its front door folded open. An old woman in a wet coat, her grey hair in a bun, climbs the step slowly, one hand on the rail, two heavy shopping bags in the other. Rain behind her. The driver, in an ordinary jacket (no uniform badges), watches kindly from his seat. Feeling: a slow, careful moment. Calm area: the bus ceiling across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "The driver turns his head to greet the old woman, his hand resting on the wheel, waiting; she grips the pole. Every seat is filled: Sari by the window, the other passengers as simple shapes. Feeling: a small problem: no place to sit. Calm area: the bus ceiling across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "The bus moving: the old woman holds the pole with one hand, leaning to one side, her bags swinging against her knees; small curved lines show the sway (no letters). Baba Karim steadies himself on another pole. Feeling: wobbly, a little hard for her, not dangerous. Calm area: the floor of the bus along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Two halves of one picture: on one side, Sari looking at his sun on the window; on the other, close on the old woman's wrinkled hand on the pole, trembling a little. Sari's eyes move between them. Feeling: a choice. Calm area: the steamy window across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Sari stands up in the aisle, smiling up at the old woman, one hand open towards his empty window seat. Baba Karim, behind him, smiles. Feeling: brave, kind, polite. Calm area: the bus ceiling across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "The old woman sinks into the window seat with eyes closed and a happy sigh, hands on her lap. Baba Karim sets her two bags by her feet and winks at Sari, who now stands beside her holding the pole. Feeling: relief, warmth. Calm area: the bus ceiling across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The old woman leans towards the steamy window and, with one finger, draws little curling waves under Sari's sun. Sari watches over her shoulder, delighted. Feeling: a game shared across generations. Calm area: the plain steam across the top of the window.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "The old woman tells her story, eyes faraway. In the steam above the drawn waves, a faint memory picture (drawn in finger-lines, white on mist): a little girl with bare feet running down to the waves. Rain streams outside. Feeling: remembering, tender. Calm area: the bus floor along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "On the window, beside the sun and waves, Sari draws a seagull with very long, wide wings and a tiny body; the old woman laughs, hand over her mouth. Little drawn boats sail on the window waves. Feeling: funny, close. Calm area: the bus ceiling across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Last picture of the book: through the bus window, the old woman stands on the pavement at her stop with her bags, waving; inside, Sari waves back, Baba Karim's hand on his shoulder. On the steamy glass between them: the sun shining over her little sea, with the seagull. Feeling: warm goodbye. Calm area: the bus ceiling across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 255,
    "shots": [
      { "n": 1, "page": 1, "action": "16 s. Scene 1, the bus in the rain. Outside: a city street in grey-blue rain bands; a simple bus drives through shallow puddles towards us and stops filling the frame. Keep the lower fifth calm for captions in every shot.", "sound": ["steady rain", "a bus engine, low", "soft, warm music"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "8 s. Inside, the big wipers sweep the windscreen back and forth.", "sound": ["swish, swish of the wipers"], "lines": ["f02"] },
      { "n": 3, "page": 1, "action": "9 s. Sari in the window seat; Baba Karim stands beside him holding the pole.", "sound": ["rain on the roof", "wipers"], "lines": ["f03"] },
      { "n": 4, "page": 2, "action": "14 s. Sari draws a sun on the steamy window; the drawing appears line by line; rain trickles down outside.", "sound": ["a finger squeaking on glass", "rain"], "lines": [] },
      { "n": 5, "page": 2, "action": "6 s. He adds the last ray and leans back to admire it.", "sound": ["a satisfied little hum"], "lines": [] },
      { "n": 6, "page": 3, "action": "10 s. Scene 2, the full bus. The bus stops; the door hisses open; the old woman climbs on slowly with her wet coat and two bags.", "sound": ["the door hiss", "rain louder through the open door"], "lines": [] },
      { "n": 7, "page": 4, "action": "7 s. The driver turns and greets her, and waits.", "sound": ["the engine idling"], "lines": ["f04"] },
      { "n": 8, "page": 4, "action": "8 s. She looks along the bus: every seat is taken.", "sound": ["rain", "the door closing"], "lines": ["f05"] },
      { "n": 9, "page": 5, "action": "12 s. The bus moves off; she sways left and right, her bags bumping her knees. Gentle movement, never frightening.", "sound": ["the engine", "the bags rustling"], "lines": [] },
      { "n": 10, "page": 6, "action": "8 s. Close on Sari looking at his sun on the window.", "sound": ["rain", "a soft held note"], "lines": [] },
      { "n": 11, "page": 6, "action": "8 s. Close on her hand on the pole, trembling a little. Sari's eyes go from the hand to the sun and back.", "sound": ["the held note"], "lines": ["f06"] },
      { "n": 12, "page": 6, "action": "5 s. Hold on Sari's face: the viewer's moment to decide.", "sound": ["only the rain"], "lines": [] },
      { "n": 13, "page": 7, "action": "8 s. Sari stands up and turns to her.", "sound": ["the music returns, warm"], "lines": ["f07"] },
      { "n": 14, "page": 8, "action": "10 s. She sits down with a long sigh, eyes closed.", "sound": ["a long happy sigh", "the seat creaking"], "lines": ["f08"] },
      { "n": 15, "page": 8, "action": "7 s. Baba Karim sets her bags by her feet and winks at Sari; Sari grins.", "sound": ["bags set down"], "lines": [] },
      { "n": 16, "page": 8, "action": "7 s. A breathing moment: Sari stands holding the pole beside her; the rain runs down the glass.", "sound": ["rain", "wipers, far off"], "lines": [] },
      { "n": 17, "page": 9, "action": "10 s. Scene 3, the sea on the window. She looks at the sun on the glass.", "sound": ["the music, playful"], "lines": ["f09"] },
      { "n": 18, "page": 9, "action": "10 s. Her finger draws little waves under the sun.", "sound": ["a finger on glass"], "lines": [] },
      { "n": 19, "page": 10, "action": "9 s. She begins her story, eyes faraway.", "sound": ["the music softens"], "lines": ["f10"] },
      { "n": 20, "page": 10, "action": "14 s. The window drawing comes alive: the drawn waves begin to roll, and a little girl, drawn in finger-lines, runs down into them. Everything stays white lines on mist.", "sound": ["soft waves", "a child's far-off laugh"], "lines": ["f11"] },
      { "n": 21, "page": 11, "action": "12 s. In the drawing, white boats sail and seagulls circle over the waves.", "sound": ["seagulls, faint", "waves"], "lines": [] },
      { "n": 22, "page": 11, "action": "8 s. Sari draws a seagull with very long wings; it flaps once in the drawing.", "sound": ["a squeak of finger on glass", "one flap"], "lines": ["f12"] },
      { "n": 23, "page": 11, "action": "6 s. She laughs.", "sound": ["laughter"], "lines": [] },
      { "n": 24, "page": 12, "action": "9 s. Scene 4, goodbye. Her stop: she gathers her bags; the driver waits until she is down the step.", "sound": ["the door hiss", "rain"], "lines": ["f13"] },
      { "n": 25, "page": 12, "action": "8 s. Through the window: she waves from the pavement; Sari waves back.", "sound": ["rain", "the engine starting"], "lines": [] },
      { "n": 26, "page": 12, "action": "9 s. Close on the window: the sun over her little sea, with the seagull.", "sound": ["the warm tune"], "lines": ["f14"] },
      { "n": 27, "page": 12, "action": "16 s. Closing image: the bus drives on through the rain; in its window glows a little drawn sun. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes", "rain"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 20,
    "materials": ["chalk", "rolled-up-sock"],
    "steps": [
      { "n": 1, "picture": "A child sits beside a grandparent on a bench, listening; the grandparent draws a hopscotch shape in the air with one finger (a small floating sketch of squares, no numbers).", "loop": false },
      { "n": 2, "picture": "On a flat yard, the child draws the grandparent's grid with chalk while the grandparent points to where the next square goes.", "loop": false },
      { "n": 3, "picture": "The child throws a rolled-up sock into a square and hops along the grid on one foot; the grandparent watches and claps, keeping the rules.", "loop": true }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,ke=`{
  "id": "b15",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "A seed needs water and time to sprout, and a young plant needs light to grow green.",
  "cast": ["b15-maya", "b15-layla", "b15-boy"],
  "pages": [
    {
      "n": 1,
      "art": "A kindergarten room on a bright spring morning. A long windowsill full of sunlight; a row of small cups of brown soil along it (drawn as repeated simple shapes, about eight cups). Maya (5) presses one finger into her cup, eyes shut, whispering; two other children plant theirs beside her; Teacher Layla holds a little watering can. At the far end of the sill hangs a curtain. Outside, a garden. Feeling: hopeful, sunny. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Three small moments in one picture, left to right with no frames or letters: Maya pours a few drops from a tiny jug into her cup; Maya peers at the flat soil, chin on the sill; Maya peers again, frowning. Outside the window, a garden snail creeps up the wall, a little higher in each moment. Feeling: patient, a bit impatient, a little funny. Calm area: the wall below the sill, along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Teacher Layla kneels beside Maya at the windowsill, one hand on the sill, explaining kindly; Maya looks past her, out of the window, at the snail on the wall. Feeling: calm, a gentle lesson. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Close on the sunny cups: little pale-green shoots have pushed up through the soil, each bent like a tiny hook. Behind them, children's faces lean in, cheering, one boy pointing. Feeling: surprise and joy. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Maya runs along the windowsill, looking into each cup, one finger counting; there is a gap in the row where her cup should be. Feeling: a small worry. Calm area: the floor along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Maya on hands and knees looks under the table; then (in the same picture) she stands and stares at the curtain at the far end of the sill. Behind the curtain's edge, a dark shadowed corner. Feeling: searching, a small mystery, never scary. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Maya pulls the curtain aside. In the dim corner stands her cup: out of it rises a long, thin, pale shoot, almost white, leaning towards the light coming in. Maya's face: glad and puzzled. Feeling: discovery. Calm area: the curtain fabric across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Maya walks very slowly into a patch of sunlight, holding the cup in both hands, eyes on the pale shoot; Teacher Layla walks beside her, smiling. Feeling: careful, tender. Calm area: the floor along the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Three views of Maya's cup in the sun, side by side like days (no frames, no letters): the shoot pale and bent; then straighter and pale yellow-green; then upright and green. Outside, the snail is higher on the wall each time. Feeling: slow change, quiet pride. Calm area: the sky outside the window across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Maya waters her seedling, now green all over with small, soft, feathery leaves; she kneels at the sill, nose almost touching it. The other seedlings stand in their cups beside it. Feeling: care, closeness. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The kindergarten garden on the last day of spring: Teacher Layla and five children (Maya among them) kneel at a dug bed and plant the seedlings in a row in soft brown earth. Small trowels, a watering can. Feeling: busy, together, a celebration. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Last picture of the book: the row of green plants in the garden, Maya's right in the middle, green and strong. Maya kneels beside it, smiling at it, hands on her knees. Along the edge of the bed the garden snail slides slowly past. Feeling: warm, patient, proud. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 255,
    "shots": [
      { "n": 1, "page": 1, "action": "16 s. Scene 1, planting. A kindergarten room on a spring morning; sunlight on the long windowsill; children press chickpeas into their cups of soil, one by one. Keep the lower fifth calm for captions in every shot.", "sound": ["morning birdsong outside", "children's soft chatter", "a light, curious tune"], "lines": ["f01"] },
      { "n": 2, "page": 1, "action": "8 s. Close on Maya pushing her chickpea into the soil with one finger and whispering to it.", "sound": ["a soft press into soil"], "lines": ["f02"] },
      { "n": 3, "page": 1, "action": "6 s. She gives it a few drops from a tiny jug.", "sound": ["three small drips"], "lines": [] },
      { "n": 4, "page": 2, "action": "12 s. Days pass: the light swings across the sill; Maya looks into her cup each day; the soil stays flat.", "sound": ["the tune, ticking like a slow clock"], "lines": ["f03"] },
      { "n": 5, "page": 2, "action": "8 s. Outside the window, a snail creeps up the wall. Between cuts it has hardly moved: a gentle joke.", "sound": ["a slow, sliding note"], "lines": [] },
      { "n": 6, "page": 3, "action": "7 s. Maya frowns at her cup.", "sound": ["a puzzled little rise"], "lines": ["f04"] },
      { "n": 7, "page": 3, "action": "8 s. Teacher Layla kneels beside her.", "sound": ["the tune, calm"], "lines": ["f05"] },
      { "n": 8, "page": 3, "action": "6 s. Maya looks at the snail; it has moved one tiny bit. A breath.", "sound": ["birdsong"], "lines": [] },
      { "n": 9, "page": 4, "action": "12 s. Scene 2, sprouting. Time-lapse in the sunny cups: the soil cracks and little shoots push up as tiny hooks.", "sound": ["soft rising pizzicato, one pluck per shoot"], "lines": ["f06"] },
      { "n": 10, "page": 4, "action": "6 s. A boy spots them and points.", "sound": ["a shout"], "lines": ["f07"] },
      { "n": 11, "page": 4, "action": "7 s. The children cheer and clap.", "sound": ["cheering", "clapping"], "lines": [] },
      { "n": 12, "page": 5, "action": "9 s. Maya runs along the sill counting cups; there is a gap where hers should be.", "sound": ["quick footsteps", "the music stops on a question"], "lines": ["f08"] },
      { "n": 13, "page": 6, "action": "11 s. She searches: under the table, by the door.", "sound": ["a searching tune"], "lines": [] },
      { "n": 14, "page": 6, "action": "8 s. She sees the curtain at the end of the sill. Slow push towards it.", "sound": ["one held note"], "lines": ["f09"] },
      { "n": 15, "page": 7, "action": "12 s. She pulls the curtain aside: in the dim corner, a long, thin, pale shoot leans towards the light. A gentle surprise, never scary.", "sound": ["a soft swish of curtain", "a bright, wondering chord"], "lines": ["f10"] },
      { "n": 16, "page": 7, "action": "5 s. Hold on the pale shoot: the viewer's moment to wonder why.", "sound": ["silence"], "lines": [] },
      { "n": 17, "page": 8, "action": "9 s. Teacher Layla kneels and explains.", "sound": ["the calm tune"], "lines": ["f11"] },
      { "n": 18, "page": 8, "action": "9 s. Maya carries the cup into the sunshine, very slowly, in both hands.", "sound": ["slow footsteps", "the tune warming"], "lines": [] },
      { "n": 19, "page": 8, "action": "7 s. A breathing moment: Maya sets the cup in the sun and sits watching it, chin on her hands.", "sound": ["birdsong"], "lines": [] },
      { "n": 20, "page": 9, "action": "16 s. Scene 3, greening. Time-lapse in the sun: the pale shoot straightens and turns from white to yellow to green as days of light sweep past.", "sound": ["a slow, swelling melody"], "lines": ["f12"] },
      { "n": 21, "page": 9, "action": "8 s. Outside, the snail is a little higher on the wall.", "sound": ["the sliding note"], "lines": ["f13"] },
      { "n": 22, "page": 10, "action": "12 s. Maya waters and watches; small soft leaves unfold one by one.", "sound": ["drips", "tiny bright notes as each leaf opens"], "lines": [] },
      { "n": 23, "page": 11, "action": "14 s. Scene 4, the garden. On the last day of spring, the children carry their seedlings outside and plant them in a row.", "sound": ["outdoor birdsong", "trowels in soft earth", "the happy tune"], "lines": [] },
      { "n": 24, "page": 12, "action": "9 s. Maya's plant stands in the middle of the row, green and strong.", "sound": ["the tune"], "lines": [] },
      { "n": 25, "page": 12, "action": "6 s. Teacher Layla and the children stand round the row, admiring it.", "sound": ["soft laughter"], "lines": [] },
      { "n": 26, "page": 12, "action": "8 s. The snail slides slowly past; Maya smiles at her plant and whispers.", "sound": ["the sliding note, gentle"], "lines": ["f14"] },
      { "n": 27, "page": 12, "action": "16 s. Closing image: the row of green plants, Maya kneeling by hers, the snail at the edge of the bed. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes", "birdsong"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["two-clear-plastic-cups", "kitchen-paper", "dry-chickpeas-adult-only", "paper-strip-and-crayons"],
    "steps": [
      { "n": 1, "picture": "A grown-up's hands tuck damp kitchen paper into two clear plastic cups and slip a few chickpeas between the paper and the side of each cup; the child watches with hands on the table.", "loop": false },
      { "n": 2, "picture": "One cup stands on a sunny windowsill; the other goes into a dark cupboard, the child closing the cupboard door.", "loop": false },
      { "n": 3, "picture": "The child, at a table, draws both cups side by side in the next box of a long paper strip; earlier boxes show the shoots growing day by day (pale in one cup, green in the other); no letters or digits.", "loop": true }
    ],
    "checkedAgainst": "docs/story-room/age-4-5.md section 7 (red list: seeds not for tasting, choking foods, water) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,Ae=`{
  "id": "c01",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Split ten into two parts in different ways: the number pairs that make ten.",
  "cast": ["c01-maya", "c01-sari", "c01-widad", "c01-baker", "c01-doctor"],
  "pages": [
    {
      "n": 1,
      "art": "An outdoor market late on an autumn afternoon: four or five simple stalls under striped awnings, most already packing up; long golden light from low in the sky, long shadows on the paving. Far off in the pale sky, a small flock of birds (one silhouette repeated) flying south. In the middle, the pomegranate stall: a wooden table, a red-and-cream awning, crates stacked behind. Teta Widad, small and round in her dotted apron, is mid-laugh, head thrown back. Maya and Sari stand behind the table in aprons far too big for them. Feeling: warm, lively, the end of a good day. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Close on the table top: ten round red pomegranates in a loose row, glowing in the low sun, each easy to count (no fruit hidden behind another). Sari bends over them, one finger touching a pomegranate as he counts. Maya is carrying two empty woven baskets out from behind the crates. Feeling: careful, a job beginning. Calm area: the plain awning cloth across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Teta, hands on hips, laughing, gives the two children the job; she points with her chin towards the two empty baskets on the table. Behind her, the crates she is about to stack. Maya listens seriously; Sari is already reaching for the fruit. Feeling: being trusted with something important. Calm area: the sky and awning across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Two woven baskets side by side on the table, each holding five pomegranates in a neat pyramid (two rows the eye can count). Sari stands behind them with his arms folded and his chin up, very pleased; Maya smiles beside him. Feeling: proud, everything in order. Calm area: the front edge of the table and the paving across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "The baker comes hurrying down the row between the stalls towards the stall, apron white with flour, little puffs of flour flying off him, flour in his bushy eyebrows; one hand raised with seven fingers up (five on one hand, two on the other). Sari, behind his neat baskets, looks dismayed. Feeling: comic rush. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Maya lifts a pomegranate from one basket and moves it across to the other; a dotted arc shows its path, and a second dotted arc shows the one she moved just before. Now one basket holds seven and the other three, both easy to count. Sari leans over the baskets, finger raised, counting, eyebrows up in surprise. The baker watches, delighted. Feeling: a puzzle cracked open. Calm area: the sky and awning across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "The doctor arrives: tall, calm, in a light coat, holding a very small leather bag in both hands. Maya is putting one pomegranate down on the bare table, outside both baskets; the doctor's basket now holds two. Behind them, just visible, Sari's hand drifts towards the loose pomegranate on the table. Feeling: polite, quiet, a small change. Calm area: the plain wall of the next stall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Sari counting the two baskets, one finger on each; his other hand is down by his side, holding a pomegranate he has forgotten about (the child reading can spot it; he cannot). His face has just fallen: mouth open, eyebrows high. Maya looks at him. Feeling: comic alarm. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Everyone searching at once: Maya with her head inside an empty crate, the baker peering behind a stack of sacks in a puff of flour, the doctor looking into her tiny bag, Teta turning out her apron pocket. Sari stands in the middle scratching his head, and in his other hand, plainly visible, is the pomegranate. Feeling: busy, funny; the reader knows. Calm area: the paving across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Maya, giggling, points at Sari's hand. Sari stares down at the pomegranate in his own hand, astonished. The baker, the doctor and Teta are all laughing; Teta laughs hardest, bent over, holding her sides. Feeling: release, everyone laughing together, nobody unkind. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Sari drops the found pomegranate into the baker's basket. Now the baker's basket holds eight and the doctor's two. The baker beams, rubbing floury hands together. Feeling: everything fits. Calm area: the front of the table and paving across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Maya has pushed the two baskets together and taps one with each hand. Above the baskets, like a thought, three small faint pictures of earlier moments: two baskets of five and five, seven and three, eight and two (drawn as fruit, never as numerals). Sari, eyes shining, lifts one pomegranate towards the doctor's basket; the doctor laughs and holds up a hand to stop him. Feeling: discovery and play. Calm area: the sky across the top, above the thought pictures.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 13,
      "art": "The baker hurrying away down the row with his basket of eight, a trail of flour puffs behind him; the doctor walking off the other way with her small bag, turning to wave. Maya and Sari wave back from behind the now empty table and two empty baskets. The light is lower and redder. Feeling: a job well done. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Teta comes back wiping her hands on her apron, and from under the table she lifts a cloth bundle: inside it is one more pomegranate, its skin split open a little, showing a glimpse of red inside. Maya and Sari lean in, curious. Feeling: a surprise, a gift. Calm area: the awning and sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 15,
      "art": "Close: the pomegranate broken open in Teta's hands, the seeds glowing like small red lanterns in the last of the sun. Maya and Sari each hold a few seeds on an open palm; Teta is laughing her biggest laugh. Two empty baskets side by side on the table behind them. Last picture of the book: golden, sweet, still. Calm area: the darkening sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 400,
    "shots": [
      { "n": 1, "page": 1, "action": "12 s. Scene 1, the market. Wide on the late-afternoon autumn market, golden light, long shadows. The camera drifts slowly along the stalls; far up, a flock of birds (one silhouette, repeated) flies south. No words: let the place breathe. Keep the lower fifth calm for captions in every shot.", "sound": ["a light hand drum and plucked strings, cheerful", "market murmur, thinning out", "a crate set down"], "lines": [] },
      { "n": 2, "page": 1, "action": "8 s. The camera arrives at the pomegranate stall. Teta is mid-laugh with a passer-by; her laugh is the first sound we hear clearly.", "sound": ["a big rolling laugh: ha-HA-ha"], "lines": ["f01"] },
      { "n": 3, "page": 1, "action": "7 s. Maya and Sari behind the table in aprons too big for them; Sari rolls up his sleeves, Maya ties her apron strings twice round.", "sound": ["the cheerful tune"], "lines": ["f02"] },
      { "n": 4, "page": 1, "action": "6 s. Close on Teta laughing; her whole body shakes, her bun bobs. A sound joke, no words.", "sound": ["her laugh"], "lines": [] },
      { "n": 5, "page": 2, "action": "6 s. Close on the ten pomegranates in a row, glowing in the low sun. A sparrow hops onto the table edge, looks, and hops away. Breathing room.", "sound": ["a sparrow chirp", "soft wind"], "lines": [] },
      { "n": 6, "page": 2, "action": "9 s. Sari taps each pomegranate once: ten taps, each with a soft wooden tok and a plucked note climbing one step higher. He speaks after the tenth note.", "sound": ["ten taps with ten rising notes"], "lines": ["f03"] },
      { "n": 7, "page": 2, "action": "7 s. Maya carries two empty baskets from behind the crates and sets them on the table, one, two.", "sound": ["basket thump", "basket thump"], "lines": [] },
      { "n": 8, "page": 3, "action": "10 s. Scene 2, the job. Teta, hands on hips, gives them the job; she nods at the baskets.", "sound": ["the tune, softer"], "lines": ["f04", "f05"] },
      { "n": 9, "page": 3, "action": "6 s. She walks off to stack crates; her laugh rolls away down the row and echoes. Sari answers before she is gone.", "sound": ["crates stacking", "her laugh fading down the row"], "lines": ["f06"] },
      { "n": 10, "page": 4, "action": "9 s. Sari lines up the two baskets with great care, like a judge.", "sound": ["baskets scraped into place"], "lines": ["f07"] },
      { "n": 11, "page": 4, "action": "11 s. Counting in: the pomegranates hop into the left basket one at a time on five beats, then into the right basket on five beats, each with a plucked note (two matching rising phrases). The line is spoken on the beats.", "sound": ["five plucked notes", "five plucked notes, the same tune again"], "lines": ["f08"] },
      { "n": 12, "page": 4, "action": "6 s. Two equal baskets side by side. Sari folds his arms and lifts his chin. Hold 2 s after the line.", "sound": ["a satisfied little chord"], "lines": ["f09"] },
      { "n": 13, "page": 5, "action": "7 s. Scene 3, the baker. Down the row comes the baker at a fast trot, a puff of flour off his apron with every step. Comic, no words.", "sound": ["hurried footsteps", "a soft poof of flour on each step", "the music speeds up"], "lines": [] },
      { "n": 14, "page": 5, "action": "7 s. He skids to a stop at the table, holds up seven fingers and puffs out his request.", "sound": ["a skid", "puffing breath"], "lines": ["f10"] },
      { "n": 15, "page": 5, "action": "7 s. Sari looks from the baker to his two perfect baskets, crestfallen.", "sound": ["a falling two-note sigh on strings"], "lines": ["f11"] },
      { "n": 16, "page": 6, "action": "8 s. Maya taps her chin, thinking; then she lifts one pomegranate from the right basket and it arcs across to the left, then a second one. Each hop has its own plucked note.", "sound": ["a thinking tick-tock on wood block", "two hops, two notes"], "lines": ["f12"] },
      { "n": 17, "page": 6, "action": "8 s. Maya presents the baskets to the baker with both hands.", "sound": ["a bright chord"], "lines": ["f13"] },
      { "n": 18, "page": 6, "action": "10 s. Sari counts both baskets slowly, finger hovering over each fruit; the camera stays close on him. Hold 2 s on his surprised face after the line.", "sound": ["soft ticks as he counts"], "lines": ["f14"] },
      { "n": 19, "page": 7, "action": "8 s. Scene 4, the doctor. The doctor walks up calmly, holding her very small bag in both hands, and asks politely.", "sound": ["calm footsteps", "the tune slows down"], "lines": ["f15"] },
      { "n": 20, "page": 7, "action": "5 s. She lifts the tiny bag a little to show it. A small visual joke.", "sound": ["a tiny clasp click"], "lines": ["f16"] },
      { "n": 21, "page": 7, "action": "7 s. Maya lifts one pomegranate out of the doctor's basket and sets it on the bare table. The camera stays on the baskets; at the edge of the frame Sari's hand picks the loose pomegranate up without his noticing. Sharp viewers will see it. No words.", "sound": ["a soft wooden tok on the table"], "lines": [] },
      { "n": 22, "page": 8, "action": "9 s. Sari counts the baskets aloud, slowly; his other hand, holding the pomegranate, hangs at his side.", "sound": ["soft counting ticks"], "lines": ["f17"] },
      { "n": 23, "page": 8, "action": "8 s. The music stops with a comic sting (never scary). Sari's face falls; he looks at everyone.", "sound": ["a comic plucked 'boing'", "silence"], "lines": ["f18"] },
      { "n": 24, "page": 9, "action": "6 s. Scene 5, the search. Quick cuts begin: Maya puts her head into an empty crate.", "sound": ["tiptoe pizzicato music", "a hollow crate echo"], "lines": ["f19"] },
      { "n": 25, "page": 9, "action": "5 s. The baker looks behind the sacks; a cloud of flour puffs up round his head.", "sound": ["a poof of flour", "a sneeze, small"], "lines": [] },
      { "n": 26, "page": 9, "action": "5 s. The doctor opens her tiny bag and peers into it with great seriousness.", "sound": ["clasp click"], "lines": ["f20"] },
      { "n": 27, "page": 9, "action": "6 s. Teta turns out her apron pocket: a pencil, a handkerchief, a lemon, but no pomegranate.", "sound": ["little objects plopping onto the table"], "lines": ["f21"] },
      { "n": 28, "page": 9, "action": "8 s. Wide: everyone bent over, searching. Sari in the middle scratches his head with his free hand; in the other hand, clearly visible, is the pomegranate. Let the viewer spot it first. No words.", "sound": ["the tiptoe music, with a wink of a note"], "lines": [] },
      { "n": 29, "page": 10, "action": "7 s. Scene 6, found. Maya straightens up, sees Sari's hand, and starts to giggle.", "sound": ["a giggle trying not to come out"], "lines": ["f22"] },
      { "n": 30, "page": 10, "action": "6 s. Close on Sari's hand and the pomegranate in it. He stares at it. One bright 'ding'. No words.", "sound": ["a single bell-like ding"], "lines": [] },
      { "n": 31, "page": 10, "action": "9 s. Everyone bursts out laughing, Teta loudest; Sari laughs at himself too.", "sound": ["laughter building", "Teta's big laugh on top"], "lines": ["f23"] },
      { "n": 32, "page": 11, "action": "9 s. Sari works it out aloud, pointing to the baker's basket, the doctor's basket and his own hand in turn.", "sound": ["three soft ticks, one per point"], "lines": ["f24"] },
      { "n": 33, "page": 11, "action": "8 s. The baker grins and holds out his basket; the found pomegranate hops in with a plucked note. Maya sums it up.", "sound": ["one hop, one note", "a happy chord"], "lines": ["f25", "f26"] },
      { "n": 34, "page": 11, "action": "6 s. Maya and Sari high-five across the baskets. No words.", "sound": ["a high-five slap", "the tune returns"], "lines": [] },
      { "n": 35, "page": 12, "action": "8 s. Scene 7, always ten. Maya pushes the two baskets side by side; a steady musical beat starts. She speaks on the beat.", "sound": ["a steady hand-drum beat begins"], "lines": ["f27"] },
      { "n": 36, "page": 12, "action": "7 s. Close on Maya, delighted by her discovery.", "sound": ["the beat"], "lines": ["f28"] },
      { "n": 37, "page": 12, "action": "6 s. Sari's eyes light up.", "sound": ["the beat", "a rising whistle note"], "lines": ["f29"] },
      { "n": 38, "page": 12, "action": "14 s. The juggle, Sari's daydream: the background melts into warm plain colour and the two baskets stand alone. On each beat one pomegranate hops from one basket to the other, so the piles change size, while a row of ten small round slots under the baskets always stays exactly full (dots, never digits). The narrator names a pair on the beats; let two or three hops pass with no words between lines. At the end the colour snaps back to the market.", "sound": ["the beat", "one plucked note per hop", "a soft chime on 'always ten'"], "lines": ["f30", "f31", "f32"] },
      { "n": 39, "page": 12, "action": "6 s. Back at the stall: Sari has really moved one pomegranate into the baker's basket, leaving the doctor only one. The doctor laughs and holds up a hand.", "sound": ["the beat stops", "the doctor's laugh"], "lines": ["f33"] },
      { "n": 40, "page": 12, "action": "5 s. Sari quickly hops it back. Grin.", "sound": ["one hop back, one note"], "lines": ["f34"] },
      { "n": 41, "page": 13, "action": "9 s. Scene 8, goodbyes. The baker pays (coins clink into Teta's tin), grabs his basket and hurries off in a trail of flour puffs.", "sound": ["coins clinking", "hurried footsteps fading"], "lines": ["f35"] },
      { "n": 42, "page": 13, "action": "9 s. The doctor pays, smiles and walks away the other way, turning once to wave.", "sound": ["coins", "calm footsteps"], "lines": ["f36"] },
      { "n": 43, "page": 13, "action": "8 s. The empty table and two empty baskets; Maya and Sari look at each other, tired and happy. The light turns redder. A breath, no words.", "sound": ["evening birds", "the tune, very soft"], "lines": [] },
      { "n": 44, "page": 14, "action": "8 s. Teta comes back wiping her hands on her apron, beaming.", "sound": ["her footsteps", "a warm chord"], "lines": ["f37"] },
      { "n": 45, "page": 14, "action": "10 s. She bends and lifts a cloth bundle from under the table and opens it: one more pomegranate, its skin split. She speaks low, like a secret, then warm.", "sound": ["cloth rustle"], "lines": ["f38", "f39"] },
      { "n": 46, "page": 15, "action": "12 s. Close: her thumbs break the fruit open with a soft crack. The seeds catch the low sun and glow like tiny red lanterns; a few small sparkles. Music swells gently. Hold 4 s on the seeds with no words.", "sound": ["a soft crack", "a shimmer of chimes", "the tune swells, gently"], "lines": [] },
      { "n": 47, "page": 15, "action": "7 s. Sari leans in close, amazed.", "sound": ["the shimmer fades"], "lines": ["f40"] },
      { "n": 48, "page": 15, "action": "9 s. Teta laughs her biggest laugh of the whole film.", "sound": ["her biggest laugh"], "lines": ["f41"] },
      { "n": 49, "page": 15, "action": "11 s. The three of them eat the seeds, one at a time, in the last golden light. The narrator's line comes in the middle of the shot.", "sound": ["the tune, slow and warm"], "lines": ["f42"] },
      { "n": 50, "page": 15, "action": "14 s. Closing image: the stall at sunset, two empty baskets side by side and the open pomegranate on its cloth. Nothing moves except the light slowly fading. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the tune", "evening birds"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 25,
    "materials": ["ten-cardboard-tubes", "soft-ball", "paper", "pencil"],
    "steps": [
      { "n": 1, "picture": "Ten cardboard tubes standing on the floor at the end of a clear hallway, in a triangle of rows of one, two, three and four. A soft ball and a shoe marking the rolling line a few big steps away.", "loop": false },
      { "n": 2, "picture": "A child kneels at the line and rolls the soft ball low along the floor towards the tubes.", "loop": true },
      { "n": 3, "picture": "Some tubes have fallen. The child points to the fallen tubes with one hand and the standing tubes with the other; a grown-up crouches beside them, listening.", "loop": false },
      { "n": 4, "picture": "The child writes on a paper score sheet with two empty rows, one for each round, pencil in hand.", "loop": false },
      { "n": 5, "picture": "The child adds the two rows on the score sheet, counting on fingers; the grown-up smiles; behind them the tubes stand in their triangle again.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list) and section 4 (activity limits), 22 Nov 2026"
  }
}
`,je=`{
  "id": "c02",
  "ageGroups": [
    "6-8"
  ],
  "owner": "storytime",
  "lesson": "Invite a classmate who is left out into the game.",
  "cast": [
    "c02-sari",
    "c02-maya",
    "c02-amir",
    "c02-first-grader"
  ],
  "pages": [
    {
      "n": 1,
      "art": "A school playground on a spring morning at break time: a corner by a low wall, an almond tree in pale blossom, a long rope swinging so fast it is a blur. Two children turn it, two more wait in a short line; one jumper is mid-air in the middle. Sari (curly mop, mustard-yellow hoodie) waits in the line, bouncing on his toes. Feeling: speed and noise, fun. Calm area: the plain sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 2,
      "art": "Two moments side by side in one picture. On one side Sari is in the rope, both feet in the air, curls flying, laughing. On the other side Maya (ponytail, round red glasses, plum pinafore) has the rope caught round one ankle; the turners have stopped; two children in the line groan with their heads back. Maya's ears are red. Feeling: Sari's joy, Maya's embarrassment, nobody cruel. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 3,
      "art": "A wooden bench by the wire fence at the edge of the playground, in the light shade of the almond tree. Maya sits on it alone, hands under her legs, feet swinging, watching the rope game far off (small, at the other side of the picture). In the rope game, Sari is the only one turning his head towards the bench. Feeling: quiet, a little lonely; lots of empty ground between the bench and the game. Calm area: the empty playground surface across the bottom.",
      "zone": {
        "side": "full",
        "v": "bottom",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 4,
      "art": "A memory, drawn in softer, paler colours inside a rounded frame: a smaller Sari, new at the school, sitting alone on the same bench, holding the strap of a big new school bag, watching other children turn the rope. Around the frame, the real Sari today stands still in the line, looking towards the bench. Feeling: remembering, understanding. Calm area: the plain wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 5,
      "art": "Sari stands by the bench, holding out one hand towards Maya, smiling. Maya, still sitting, shrugs, half hopeful. Behind Sari, a basket of play things by the wall with an old, faded rope coiled on top. Feeling: a small, brave invitation. Calm area: the sky and blossom across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 6,
      "art": "In a quiet patch of playground, Sari and Maya turn the old rope together. The rope is drawn as one big, slow, wide arc high above their heads (a clear visible loop, not a blur), with a soft dust puff where it touches the ground. Their arms move at the same height, like a mirror. Feeling: calm, together, in time. Calm area: the sky across the top, above the arc.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "s"
      },
      "image": null
    },
    {
      "n": 7,
      "art": "A small first-grader (much smaller than Sari and Maya, short bob, green dress) jumps over the slow rope with both feet tucked up, arms out, mouth wide open in a delighted laugh. Maya, turning, leans towards her, encouraging. Feeling: a first time, pure delight. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 8,
      "art": "A short line of three little first-graders waiting their turn at the slow rope, one already jumping. One small child has just stumbled and sits laughing on the ground; Sari and Maya have paused, rope resting on the ground, smiling and waiting. At most six figures. Feeling: patient, happy. Calm area: the playground surface across the bottom.",
      "zone": {
        "side": "full",
        "v": "bottom",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 9,
      "art": "The fast jumpers have stopped their game and come over: Amir, Amir (olive-green jumper), stands in front with his arms folded and one eyebrow up. The little first-graders look down at their shoes. Maya's hands are frozen on the rope. Sari holds his breath, cheeks puffed. Feeling: a tense, uncertain moment. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 10,
      "art": "Comedy: Amir is in the air far too early, while the slow rope is still high above his head; he lands as the rope comes down on the backs of his legs. His face: surprised, then laughing. Sari and Maya keep turning, calm. Feeling: a funny surprise, nobody unkind. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 11,
      "art": "Maya explains with one hand: she points at the spot where the rope touches the ground. The fast jumpers watch her closely. One of them is crouched, waiting, knees bent, very serious; another has tripped and is laughing on the ground, and the little ones laugh too. Feeling: learning together, laughing together. Calm area: the playground surface across the bottom.",
      "zone": {
        "side": "full",
        "v": "bottom",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 12,
      "art": "A huddle by the wall: Amir, Sari, Maya and two first-graders, heads close together, agreeing. Amir holds up two fingers and then one. Everyone nods. No writing or signs anywhere. Feeling: a plan everyone shares. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 13,
      "art": "The next day: one long rope, turned slowly by Amir and Sari in a wide, visible arc. Maya is in the middle of it, mid-jump, landing neatly, arms loose, smiling. Two first-graders at the side clap the beat. Feeling: lightness, belonging. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 14,
      "art": "The last picture: wide on the playground. In the corner, a long line of children of every size waits for the slow rope (shown as five or six figures and a row of repeated shapes going out of the picture). In the front, the wooden bench by the fence stands empty in the spring sun, with a few almond petals on its seat. Feeling: warm, full, calm. Calm area: the plain sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 368,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "14 s. Scene 1, the fast rope. Wide on the school playground on a spring morning; the bell rings and children run out. The camera drifts to the corner by the wall and the almond tree. No words. Keep the lower fifth calm for captions in every shot.",
        "sound": [
          "a school bell",
          "running feet",
          "birds",
          "light marimba tune, quick"
        ],
        "lines": []
      },
      {
        "n": 2,
        "page": 1,
        "action": "11 s. The rope game: the rope speeds up until it is a blur. Jumpers hop in and out.",
        "sound": [
          "the rope slapping the ground, getting faster"
        ],
        "lines": [
          "f01"
        ]
      },
      {
        "n": 3,
        "page": 1,
        "action": "7 s. Close on Amir, cupping his hands to shout.",
        "sound": [
          "the rope, very fast"
        ],
        "lines": [
          "f02"
        ]
      },
      {
        "n": 4,
        "page": 2,
        "action": "8 s. Sari runs in, bounces many times without missing, runs out, laughing.",
        "sound": [
          "quick light hops",
          "the tune skipping along"
        ],
        "lines": [
          "f03"
        ]
      },
      {
        "n": 5,
        "page": 2,
        "action": "8 s. Maya runs in; the rope catches her ankle; everything stops. The others groan.",
        "sound": [
          "the rope snags: a dull flop",
          "the music stops"
        ],
        "lines": [
          "f04"
        ]
      },
      {
        "n": 6,
        "page": 2,
        "action": "6 s. Maya, ears red, walks slowly to the back of the line. No words.",
        "sound": [
          "a falling two-note sigh on marimba"
        ],
        "lines": []
      },
      {
        "n": 7,
        "page": 2,
        "action": "6 s. The rope starts again without him and goes faster and faster. No words.",
        "sound": [
          "the rope slapping, fast"
        ],
        "lines": []
      },
      {
        "n": 8,
        "page": 3,
        "action": "12 s. Scene 2, the bench. Another break. Wide: the bench by the fence, far from the game; Maya sits on it alone.",
        "sound": [
          "the rope game far away",
          "a bird on the fence"
        ],
        "lines": [
          "f05"
        ]
      },
      {
        "n": 9,
        "page": 3,
        "action": "8 s. Close on her feet swinging under the bench, out of time with the far-off rope. Breathing room, no words.",
        "sound": [
          "the far rope",
          "wind in the almond tree"
        ],
        "lines": []
      },
      {
        "n": 10,
        "page": 3,
        "action": "8 s. In the game, Sari lands and turns his head towards the bench. He stops.",
        "sound": [
          "the rope",
          "one quiet note"
        ],
        "lines": [
          "f06"
        ]
      },
      {
        "n": 11,
        "page": 4,
        "action": "14 s. Scene 3, the memory. The colours soften and pale: a smaller Sari, new, sits on the same bench with a big school bag, watching. The sun's shadow creeps slowly across the ground to show a long, long break. Then the colours come back.",
        "sound": [
          "the tune slowed and quiet",
          "a ticking wood block, slow"
        ],
        "lines": [
          "f07"
        ]
      },
      {
        "n": 12,
        "page": 4,
        "action": "6 s. Back to today. Sari steps out of the line. No words.",
        "sound": [
          "his footsteps"
        ],
        "lines": []
      },
      {
        "n": 13,
        "page": 5,
        "action": "9 s. Scene 4, the invitation. Sari at the bench, holding out her hand. Maya shrugs.",
        "sound": [
          "a soft chord"
        ],
        "lines": [
          "f08",
          "f09"
        ]
      },
      {
        "n": 14,
        "page": 5,
        "action": "8 s. Sari grins, as if slow is the best news he has heard all day.",
        "sound": [
          "a bright little rising run"
        ],
        "lines": [
          "f10"
        ]
      },
      {
        "n": 15,
        "page": 5,
        "action": "7 s. He pulls the old rope out of the play basket by the wall; it uncoils like a lazy snake. No words.",
        "sound": [
          "rope sliding out of the basket"
        ],
        "lines": []
      },
      {
        "n": 16,
        "page": 6,
        "action": "14 s. Scene 5, the slow rope. In a quiet patch, they turn it together: a wide, round, visible arc, landing with a soft thump. The tune slows to the rope's beat.",
        "sound": [
          "swish",
          "a soft thump",
          "the tune on the slow beat"
        ],
        "lines": [
          "f11"
        ]
      },
      {
        "n": 17,
        "page": 6,
        "action": "6 s. Close on their two hands turning at exactly the same moment. No words.",
        "sound": [
          "swish, thump"
        ],
        "lines": []
      },
      {
        "n": 18,
        "page": 6,
        "action": "8 s. A sparrow on the wall bobs its head on every thump. A small sound joke, no words.",
        "sound": [
          "swish, thump",
          "a chirp on each thump"
        ],
        "lines": []
      },
      {
        "n": 19,
        "page": 7,
        "action": "8 s. A small first-grader edges closer and whispers.",
        "sound": [
          "swish, thump"
        ],
        "lines": [
          "f12"
        ]
      },
      {
        "n": 20,
        "page": 7,
        "action": "8 s. Maya leans towards her as he turns.",
        "sound": [
          "swish, thump"
        ],
        "lines": [
          "f13"
        ]
      },
      {
        "n": 21,
        "page": 7,
        "action": "10 s. She jumps: once, twice, three times, landing each time on the thump. Her face lights up. No words.",
        "sound": [
          "three happy hops",
          "a delighted giggle"
        ],
        "lines": []
      },
      {
        "n": 22,
        "page": 8,
        "action": "14 s. More first-graders come; they hop in one by one, slow and careful.",
        "sound": [
          "swish, thump, hop",
          "the tune, gentle"
        ],
        "lines": [
          "f14"
        ]
      },
      {
        "n": 23,
        "page": 8,
        "action": "8 s. One little one stumbles and sits down, laughing; the turners simply wait, then start again. Nobody groans. No words.",
        "sound": [
          "a soft bump",
          "a giggle",
          "swish, thump again"
        ],
        "lines": []
      },
      {
        "n": 24,
        "page": 8,
        "action": "8 s. The waiting little ones clap the slow beat together. No words.",
        "sound": [
          "small hands clapping on the beat"
        ],
        "lines": []
      },
      {
        "n": 25,
        "page": 9,
        "action": "9 s. Scene 6, the challenge. The fast jumpers come over; Amir folds his arms.",
        "sound": [
          "the music thins out"
        ],
        "lines": [
          "f15"
        ]
      },
      {
        "n": 26,
        "page": 9,
        "action": "7 s. The little ones look down; Maya's hands stop; Sari holds her breath. Silence. No words.",
        "sound": [
          "silence",
          "one bird"
        ],
        "lines": []
      },
      {
        "n": 27,
        "page": 10,
        "action": "6 s. Sari starts turning again, calm.",
        "sound": [
          "swish, thump"
        ],
        "lines": [
          "f16"
        ]
      },
      {
        "n": 28,
        "page": 10,
        "action": "9 s. Amir runs in and jumps far too early; the rope taps the backs of his legs. Comic. No words.",
        "sound": [
          "a hop too soon",
          "a comic plucked boing"
        ],
        "lines": []
      },
      {
        "n": 29,
        "page": 10,
        "action": "8 s. He tries again: too early again. He bursts out laughing at himself.",
        "sound": [
          "boing",
          "his laugh"
        ],
        "lines": [
          "f17"
        ]
      },
      {
        "n": 30,
        "page": 11,
        "action": "8 s. Maya points at the spot where the rope touches the ground.",
        "sound": [
          "swish, thump"
        ],
        "lines": [
          "f18"
        ]
      },
      {
        "n": 31,
        "page": 11,
        "action": "14 s. The fast jumpers try the slow rope one after another; some trip; everyone laughs together, the little ones loudest.",
        "sound": [
          "boing",
          "laughter",
          "swish, thump"
        ],
        "lines": [
          "f19"
        ]
      },
      {
        "n": 32,
        "page": 11,
        "action": "8 s. Amir waits, waits… and lands it. He punches the air. No words.",
        "sound": [
          "a clean hop",
          "a cheer"
        ],
        "lines": []
      },
      {
        "n": 33,
        "page": 12,
        "action": "11 s. Scene 7, the new rule. A huddle by the wall; Amir holds up two fingers, then one.",
        "sound": [
          "the tune returns, warm"
        ],
        "lines": [
          "f20"
        ]
      },
      {
        "n": 34,
        "page": 12,
        "action": "6 s. Everyone nods; the bell rings and they run to class.",
        "sound": [
          "the school bell",
          "running feet"
        ],
        "lines": [
          "f21"
        ]
      },
      {
        "n": 35,
        "page": 13,
        "action": "8 s. Scene 8, the Slow Round. Next day: the rope goes fast, fast (a blur), then slows into the wide arc. No words.",
        "sound": [
          "fast slaps, fast slaps, then swish, thump"
        ],
        "lines": []
      },
      {
        "n": 36,
        "page": 13,
        "action": "16 s. Maya runs in and jumps, landing on every beat; the first-graders clap the rhythm.",
        "sound": [
          "swish, thump, hop, three times",
          "clapping on the beat"
        ],
        "lines": [
          "f22"
        ]
      },
      {
        "n": 37,
        "page": 13,
        "action": "6 s. Close on Maya's face mid-jump: a big, easy grin. No words.",
        "sound": [
          "the tune at full warmth"
        ],
        "lines": []
      },
      {
        "n": 38,
        "page": 14,
        "action": "12 s. Scene 9, the end of the week. The slow rope's long line: big and small children waiting their turn (five or six figures and repeated shapes).",
        "sound": [
          "swish, thump",
          "happy voices"
        ],
        "lines": [
          "f23"
        ]
      },
      {
        "n": 39,
        "page": 14,
        "action": "8 s. Sari and Maya turning the rope together, smiling at each other across it. No words.",
        "sound": [
          "swish, thump"
        ],
        "lines": []
      },
      {
        "n": 40,
        "page": 14,
        "action": "16 s. Closing image: the bench by the fence, empty in the spring sun, a few almond petals on the seat. The narrator's line comes first; then hold the still picture 6 s while the tune ends, then stop. No autoplay.",
        "sound": [
          "the rope far away, slowing",
          "the last notes of the tune",
          "birds"
        ],
        "lines": [
          "f24"
        ]
      }
    ]
  },
  "activity": {
    "minutes": 20,
    "materials": [
      "long-rope",
      "open-flat-space"
    ],
    "steps": [
      {
        "n": 1,
        "picture": "Five children stand in a circle, clapping together, mouths open as if chanting; a long rope lies straight on the ground beside them.",
        "loop": true
      },
      {
        "n": 2,
        "picture": "Two children hold the two ends of a long rope at hip height and turn it slowly in a wide arc; the rope touches the ground in the middle.",
        "loop": true
      },
      {
        "n": 3,
        "picture": "One child jumps over the rope just as it touches the ground; the others stand at the side clapping the beat.",
        "loop": true
      },
      {
        "n": 4,
        "picture": "A child holds up two hands as if weighing two choices: on one side a blurred fast rope, on the other a wide slow arc.",
        "loop": false
      },
      {
        "n": 5,
        "picture": "The two turners hand the rope ends to two new children; the rope lies on the ground between them.",
        "loop": false
      }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,Me=`{
  "id": "c03",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Help Mother without being asked, by noticing what needs doing.",
  "cast": ["c03-sari", "c03-lulu", "c03-hala", "c03-widad"],
  "pages": [
    {
      "n": 1,
      "art": "A small city flat on a grey winter morning, before the lamps are on. Rain streaks on the window; outside, flat grey rooftops and a bare tree. By the front door a woman's coat hangs on a hook, dark with rain, a pair of tired shoes below it; a closed bedroom door down the short corridor. Nobody in sight. Feeling: hushed, cold outside, safe inside. Calm area: the plain grey sky in the window across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "A children's bedroom in early grey light. Sari (seven, curly mop, pyjamas) kneels by his little sister Lulu's bed with one finger on his lips. Lulu (about four, curly bunches) peeps over her blanket with very wide eyes. Feeling: a secret, careful. Calm area: the plain wall above the beds, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "The kitchen, seen low, as a child sees it: a humming fridge drawn slightly too big, a dripping tap with one fat drop, a clock on the wall with twelve marks and no numbers. Sari and his sister creep in on tiptoe, shoulders up. Small wavy lines around the fridge and tap show the sounds. Feeling: everything too loud, funny. Calm area: the wall above the cupboards across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Sari pours cereal from a box into a bowl; flakes jump into the air like a little drum roll. He and his sister are frozen mid-movement, both staring towards the closed bedroom door at the side of the picture. Two bowls and a jug of milk on the table. Feeling: a comic near miss. Calm area: the kitchen floor across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Three small moments of a search in one picture: the sister on her tummy looking under her bed; Sari peering into a shoe; the sister's feet sticking out from behind a curtain. She wears one sock; the other foot is bare. Feeling: busy, a small worry. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Sari holds open a bread basket: among the bread rolls lies one small striped sock, curled up like a sleeping cat. His sister has both hands clapped over her mouth; Sari has one hand over his. Their shoulders shake with silent laughter; their eyes are wet. Feeling: a giggle you must not let out. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Two bags open on the kitchen bench: Sari's school bag and his sister's small kindergarten bag. Sari, now dressed, slides books, a pencil case and a water bottle into his own and a pair of spare socks into hers; the sister holds out her own bottle. Two coats and two woolly hats wait on chairs. Feeling: careful, grown-up, a checklist without words. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "In the corridor, the sister stands at the closed bedroom door, one small hand lifted towards the handle, tears shining in her eyes. Sari, a step behind with both bags (his school bag, her kindergarten bag), has stopped mid-stride, alarmed. Feeling: the tense middle; love on both sides. Calm area: the plain corridor wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Sari holds his sister's hand very gently and bends down to whisper to her; she is listening, her hand already dropping away from the door handle. Feeling: comfort, an idea arriving. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "At the kitchen table: Sari bends over a sheet of paper, tongue out in concentration, writing (the writing shown only as neat wavy lines, no letters). Beside him his sister draws three hearts under the lines with a red crayon: one big and two small. Feeling: love, care, effort. Calm area: the table top across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Close on the table: a big yellow mug with a small chip in its handle, and the folded note leaning against it, the three red hearts showing. In the background, Sari lowers two bowls into the sink without a sound. Feeling: a quiet gift waiting. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "The open front door: Teta Widad (small and round, silver bun, glasses, her dotted apron under a long coat) holds a big folded umbrella and smiles. Sari and his sister, in coats and woolly hats, step out quietly. Sari is pulling the door closed behind him, very slowly. Feeling: safe hands, a quiet goodbye. Calm area: the stairwell wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "The empty kitchen later: the rain has stopped, a pale wedge of winter sunlight lies across the floor. Mama Hala (in a dressing gown and slippers, hair loose) stands in the doorway mid-yawn, one hand raised to her mouth, and has just seen the note against her yellow mug. Feeling: stillness, then a gentle surprise. Calm area: the floor across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Mama sits at the kitchen table holding the yellow mug in both hands, the open note in front of her with its three hearts, smiling a long, warm smile with her eyes half closed. Through the window the sky has cleared. Last picture of the book: warm light, a full heart. Calm area: the clear sky in the window across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 366,
    "shots": [
      { "n": 1, "page": 1, "action": "16 s. Scene 1, the quiet flat. Rain on a window, grey rooftops; the camera slides inside past the wet coat on its hook and the tired shoes. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["soft rain", "a far-off bus", "a slow, quiet piano note now and then"], "lines": [] },
      { "n": 2, "page": 1, "action": "10 s. The closed bedroom door at the end of the corridor.", "sound": ["rain", "silence inside"], "lines": ["f01"] },
      { "n": 3, "page": 1, "action": "9 s. Close on the shoes and the coat: still wet, still tired.", "sound": ["a drip from the coat onto the mat"], "lines": ["f02"] },
      { "n": 4, "page": 2, "action": "6 s. A bedside clock with twelve marks and no numbers, its hand ticking. No words.", "sound": ["tick, tick"], "lines": [] },
      { "n": 5, "page": 2, "action": "8 s. Scene 2, waking. Sari opens his eyes and listens: no radio, no kettle. No words.", "sound": ["rain", "the clock"], "lines": [] },
      { "n": 6, "page": 2, "action": "9 s. He tiptoes to his sister's bed and lays a finger on his lips.", "sound": ["tiny footsteps on a wooden floor"], "lines": ["f03"] },
      { "n": 7, "page": 2, "action": "6 s. His sister nods, eyes huge over her blanket. No words.", "sound": ["a blanket rustle"], "lines": [] },
      { "n": 8, "page": 3, "action": "10 s. Scene 3, the loud kitchen. Every sound swells comically: the fridge hum, the drip of the tap like a drum.", "sound": ["the fridge hum, too loud", "drip, drip, drip, too loud"], "lines": ["f04"] },
      { "n": 9, "page": 3, "action": "8 s. Sari looks round the kitchen, thinking; the voice is close and soft, his own thought.", "sound": ["the drip"], "lines": ["f05"] },
      { "n": 10, "page": 3, "action": "6 s. His face brightens: he knows.", "sound": ["a small bright note"], "lines": ["f06"] },
      { "n": 11, "page": 4, "action": "10 s. Scene 4, breakfast. He tips the cereal box very slowly; the flakes rattle like a drum roll anyway.", "sound": ["a cereal rattle like a drum roll"], "lines": ["f07"] },
      { "n": 12, "page": 4, "action": "8 s. Both freeze and stare at Mama's door. The music stops. Hold. No words.", "sound": ["silence", "the clock"], "lines": [] },
      { "n": 13, "page": 4, "action": "7 s. The door stays shut. They breathe out together. No words.", "sound": ["two small sighs of relief"], "lines": [] },
      { "n": 14, "page": 4, "action": "9 s. A spoon rolls towards the table edge; Sari catches it just in time and pours the cold milk, without a clink. No words.", "sound": ["a spoon sliding", "a soft catch", "milk pouring"], "lines": [] },
      { "n": 15, "page": 5, "action": "8 s. Scene 5, the sock. The sister holds up one bare foot and whispers.", "sound": ["the piano, playful"], "lines": ["f08"] },
      { "n": 16, "page": 5, "action": "12 s. A quick search: under the bed, inside a shoe, behind the curtain. No words.", "sound": ["tiptoe pizzicato music"], "lines": [] },
      { "n": 17, "page": 5, "action": "6 s. Sari even checks inside the fridge. A sound joke: the fridge hum gets louder while the door is open. No words.", "sound": ["the fridge hum swells", "the door closes softly"], "lines": [] },
      { "n": 18, "page": 6, "action": "9 s. Sari opens the bread basket to pack their bread: the sock, curled up among the rolls.", "sound": ["a single surprised note"], "lines": ["f09"] },
      { "n": 19, "page": 6, "action": "8 s. Silent laughter, hands over mouths, shoulders shaking, tears in their eyes. No words.", "sound": ["tiny squeaks of held-in laughter"], "lines": [] },
      { "n": 20, "page": 7, "action": "10 s. Scene 6, getting ready. Two bags open, his school bag and her small kindergarten bag; Sari looks round again.", "sound": ["the piano, steady"], "lines": ["f10"] },
      { "n": 21, "page": 7, "action": "10 s. Packing on four soft beats: bag, bottle, coat, hat, each with a small plucked note.", "sound": ["four plucked notes"], "lines": ["f11"] },
      { "n": 22, "page": 8, "action": "8 s. Scene 7, goodbye. The sister stops at Mama's door.", "sound": ["the music thins out"], "lines": ["f12"] },
      { "n": 23, "page": 8, "action": "8 s. Her hand rises towards the handle; Sari's heartbeat thumps. No words.", "sound": ["a soft heartbeat", "silence"], "lines": [] },
      { "n": 24, "page": 9, "action": "9 s. Sari takes her hand gently, thinks, and whispers his idea.", "sound": ["a warm chord"], "lines": ["f13"] },
      { "n": 25, "page": 10, "action": "14 s. Scene 8, the note. Close on Sari writing in his best letters (lines only, no readable letters); he says the words softly as he writes.", "sound": ["a pencil scratching"], "lines": ["f14"] },
      { "n": 26, "page": 10, "action": "10 s. The sister draws three red hearts, one big and two small, and points.", "sound": ["a crayon squeak"], "lines": ["f15"] },
      { "n": 27, "page": 11, "action": "9 s. The note propped against the big yellow mug.", "sound": ["paper against china"], "lines": ["f16"] },
      { "n": 28, "page": 11, "action": "6 s. Bowls into the sink without a clink; one last look round. No words.", "sound": ["the drip"], "lines": [] },
      { "n": 29, "page": 12, "action": "8 s. Scene 9, Teta. A soft knock; Teta Widad at the door with her umbrella, whispering.", "sound": ["a soft knock"], "lines": ["f17"] },
      { "n": 30, "page": 12, "action": "8 s. Coats, hats, out; Sari pulls the door to.", "sound": ["the smallest click"], "lines": ["f18"] },
      { "n": 31, "page": 12, "action": "10 s. From the window: three figures below under one big umbrella walk away along the wet street. No words.", "sound": ["rain on an umbrella", "footsteps fading"], "lines": [] },
      { "n": 32, "page": 13, "action": "12 s. Scene 10, the long quiet. The empty kitchen; the rain stops; a patch of pale sun slides slowly across the floor.", "sound": ["the rain stopping", "a single bird"], "lines": ["f19"] },
      { "n": 33, "page": 13, "action": "8 s. A pigeon settles on the windowsill and fluffs its feathers. Breathing room, no words.", "sound": ["a pigeon coo"], "lines": [] },
      { "n": 34, "page": 13, "action": "8 s. In the bedroom Mama stretches and opens her eyes.", "sound": ["a long yawn"], "lines": ["f20"] },
      { "n": 35, "page": 13, "action": "9 s. She pads into the kitchen in slippers and sees the note.", "sound": ["slippers on the floor"], "lines": ["f21"] },
      { "n": 36, "page": 14, "action": "12 s. Mama reads the note; we hear the children's words in her voice.", "sound": ["the piano melody returns, warm"], "lines": ["f22"] },
      { "n": 37, "page": 14, "action": "9 s. She holds the yellow mug in both hands and smiles.", "sound": ["the melody"], "lines": ["f23"] },
      { "n": 38, "page": 14, "action": "8 s. Hold on her face, eyes half closed. No words.", "sound": ["the melody, softer"], "lines": [] },
      { "n": 39, "page": 14, "action": "10 s. Evening: Sari's bedroom in lamplight; on his pillow, a new note with three hearts.", "sound": ["evening quiet"], "lines": ["f24"] },
      { "n": 40, "page": 14, "action": "14 s. Closing image: the yellow mug on the kitchen table in lamplight, the first note beside it. Nothing moves. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the piano"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 25,
    "materials": ["tray", "bread", "nut-free-sesame-free-spread", "cucumber", "chopping-board-and-sharp-knife-adult-only", "butter-knife", "plate-plastic-cup-napkin", "water"],
    "steps": [
      { "n": 1, "picture": "A child washes hands at a sink; beside the sink, a tray with a plate, a cup and a folded napkin waits.", "loop": false },
      { "n": 2, "picture": "The child spreads soft cheese on a slice of bread with a rounded butter knife, holding the bread flat on a plate.", "loop": true },
      { "n": 3, "picture": "A grown-up slices a cucumber on a chopping board; the child lays the slices on the plate in a row.", "loop": false },
      { "n": 4, "picture": "The child sets the tray: the plate in the middle, a cup half full of water, a folded napkin at the side.", "loop": false },
      { "n": 5, "picture": "The child carries the tray slowly with both hands towards a grown-up sitting in a chair, who smiles.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list: no heat, butter knife on soft food only, adult cuts, allergy check, no nuts or sesame) and section 4, 25 Nov 2026"
  }
}
`,Ne=`{
  "id": "c04",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Be patient with an older person who hears less: come close, face them, speak clearly and say it another way.",
  "cast": ["c04-sari", "c04-nabil", "c04-maya", "c04-amir"],
  "pages": [
    {
      "n": 1,
      "art": "A stone village house on a summer evening, the sky turning apricot behind soft round hills. On the porch, Jiddo Nabil (white moustache, flat cap, lavender cardigan) sits in a wooden chair beside pots of herbs and a small lemon tree. Through the open kitchen window across the yard, Sari (seven, curly mop, mustard-yellow hoodie) leans out, calling. The distance between them is wide and clear. Feeling: summer, slow, a small mix-up. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Sari in the kitchen doorway with a jug of lemonade, rolling his eyes, mouth open in a shout. Far off on the porch, Jiddo has turned his chair towards the hills; we see only his back and the side of his quiet face. Feeling: a small unkindness, a cold little gap. Calm area: the plain kitchen wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "The porch at dusk, crowded and cheerful: Maya (ponytail, round red glasses) waving her hands as she talks, Amir (straight black fringe) bouncing on his chair, Sari laughing. Jiddo sits at the far end, a little apart. Lines of chatter and cicada sound shown as small flicks in the air, no letters. Feeling: noise and fun, someone at the edge. Calm area: the darkening sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "His friends laugh with their heads thrown back. Jiddo smiles politely, a beat behind, his eyes not quite laughing, his hand cupped near one ear. Sari, in the middle of the picture, has stopped laughing and is watching Jiddo's face. Feeling: a quiet noticing. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Close on Sari: his cheeks pink, his eyes on the open kitchen window across the yard, where the lemonade jug still stands on the sill. Behind him, out of focus, Jiddo looks at the hills. Feeling: understanding, a little shame turning into care. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Sari carries his wooden chair across the porch, held in front of him with both arms, and sets it down right in front of Jiddo, so their knees almost touch. Jiddo's eyebrows are raised in surprise. The porch lamp lights both their faces. Feeling: a turn, a small brave move. Calm area: the floorboards across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Face to face in the lamplight: Sari speaks with a calm, open face; Jiddo leans in, watching Sari's mouth closely, one hand on his knee. Behind them his friends have gone quiet, mouths closed, curious. Feeling: attention, respect. Calm area: the dark sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Sari touches his own neck with two fingers, eyebrows up, as if saying 'this one'. Jiddo frowns in puzzlement, head tilted. Feeling: a puzzle, patient and playful. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Sari draws a bottle shape in the air with both hands, round at the bottom and narrow at the top, then tips an invisible bottle to his lips. Jiddo's eyes are lighting up. Feeling: almost there. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Jiddo laughing a huge laugh, head back, hand slapping his knee, his cap tipping; the laugh drawn as soft warm ripples of light rolling off the porch down towards the dark hills. His friends laugh with him; Amir has fallen against Sari's shoulder. Feeling: joy, release. Calm area: the hills and sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Amir drags his chair across the porch; Maya carries hers. Now four chairs stand in a tight half circle around Jiddo, everyone facing him. Maya is making a hand shape to help a word along. Feeling: everyone joining in. Calm area: the floorboards across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Jiddo leans forward with his elbows on his knees, one finger raised, about to begin a story; the three children lean in so far their chairs tip forward a little. A moth circles the porch lamp. Feeling: anticipation. Calm area: the night sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Jiddo's story as a picture inside a soft rounded frame, in earthy colours: a young shepherd boy on a hillside singing with his mouth wide open, and a herd of goats (one goat silhouette repeated) running away downhill towards a little stone pen. Below the frame, real Jiddo sings a note with his eyes shut, and the children cover their ears, laughing. Feeling: comedy. Calm area: the sky above the frame across the top.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 14,
      "art": "Night: stars over the dark hills. On the lit porch, Jiddo is telling another story with his hands; his friends are curled up laughing in their chairs; Sari sits in his chair exactly face to face with Jiddo, chin in his hands. Last picture of the book: warm, close, starry. Calm area: the starry sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 364,
    "shots": [
      { "n": 1, "page": 1, "action": "16 s. Scene 1, the village. A stone house among soft hills on a summer evening; the camera drifts in over the yard to the porch. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["cicadas", "a warm oud-like plucked tune, slow", "a distant goat bell"], "lines": [] },
      { "n": 2, "page": 1, "action": "8 s. The porch, the herbs, the small lemon tree.", "sound": ["cicadas", "the tune"], "lines": ["f01"] },
      { "n": 3, "page": 1, "action": "8 s. Jiddo waters his herbs, humming to himself. No words.", "sound": ["water from a small can", "Jiddo humming"], "lines": [] },
      { "n": 4, "page": 1, "action": "8 s. In the kitchen, with the tap running, Sari calls out of the window.", "sound": ["a running tap"], "lines": ["f02"] },
      { "n": 5, "page": 1, "action": "9 s. Jiddo's side: we hear Sari's call again as Jiddo hears it, muffled and blurred, under the cicadas. Jiddo answers cheerfully, about the wrong thing.", "sound": ["Sari's call, muffled", "cicadas, loud"], "lines": ["f03"] },
      { "n": 6, "page": 2, "action": "6 s. Sari rolls his eyes and shouts.", "sound": ["the tap shuts off with a squeak"], "lines": ["f04"] },
      { "n": 7, "page": 2, "action": "10 s. Jiddo's smile fades. He turns his chair towards the hills and looks at them.", "sound": ["the chair scraping", "the tune stops"], "lines": ["f05"] },
      { "n": 8, "page": 2, "action": "7 s. Sari pours the lemonade alone; the ice clinks too loudly in the quiet. No words.", "sound": ["ice clinking", "silence"], "lines": [] },
      { "n": 9, "page": 3, "action": "8 s. Scene 2, the noisy porch. Maya and Amir run up the path.", "sound": ["running feet", "happy shouts"], "lines": ["f06"] },
      { "n": 10, "page": 3, "action": "6 s. Amir hugs Jiddo round the neck; Jiddo pats his back. No words.", "sound": ["a laugh"], "lines": [] },
      { "n": 11, "page": 3, "action": "14 s. Dusk on the porch: everyone talks at once; voices pile up with the cicadas into one jumble. Jiddo sits a little apart. No words to caption: the voices are only a sound.", "sound": ["overlapping chatter", "cicadas", "a dog far away"], "lines": [] },
      { "n": 12, "page": 4, "action": "9 s. Maya leans forward and tells her riddle.", "sound": ["the chatter dips"], "lines": ["f07"] },
      { "n": 13, "page": 4, "action": "14 s. Jiddo's side: the sound goes muffled, as if heard through a wall; the laughter is a blur. Jiddo laughs a beat late, small and careful.", "sound": ["muffled laughter", "Jiddo's small late laugh, clear"], "lines": ["f08"] },
      { "n": 14, "page": 4, "action": "8 s. Close on Sari, watching Jiddo's face; his own voice, thinking.", "sound": ["the jumble fades under him"], "lines": ["f09"] },
      { "n": 15, "page": 5, "action": "8 s. Scene 3, Sari understands. A quick echo of the kitchen: the window far across the yard, the running tap.", "sound": ["an echo of 'Never mind!'", "the tap"], "lines": ["f10"] },
      { "n": 16, "page": 5, "action": "6 s. Sari looks from the kitchen window to Jiddo and back. No words.", "sound": ["one low note"], "lines": [] },
      { "n": 17, "page": 6, "action": "12 s. Scene 4, face to face. Sari stands, lifts his chair and carries it across the porch, then sets it down right in front of Jiddo. No words.", "sound": ["chair legs bumping on boards", "the tune returns, gently"], "lines": [] },
      { "n": 18, "page": 6, "action": "6 s. Two faces in the lamplight, very close.", "sound": ["the tune"], "lines": ["f11"] },
      { "n": 19, "page": 7, "action": "9 s. Sari speaks slowly and clearly, not loudly. From Jiddo's side the sound is now clear and close.", "sound": ["Sari's voice, clear"], "lines": ["f12"] },
      { "n": 20, "page": 7, "action": "6 s. Jiddo watches Sari's mouth and nods.", "sound": ["the tune"], "lines": ["f13"] },
      { "n": 21, "page": 7, "action": "10 s. His friends stop talking one by one; even the cicadas seem to quieten. Breathing room, no words.", "sound": ["the chatter stopping", "softer cicadas"], "lines": [] },
      { "n": 22, "page": 8, "action": "8 s. Sari asks the riddle, slowly.", "sound": ["quiet"], "lines": ["f14"] },
      { "n": 23, "page": 8, "action": "6 s. Jiddo frowns, puzzled.", "sound": ["a questioning plucked note"], "lines": ["f15"] },
      { "n": 24, "page": 8, "action": "8 s. Sari does not shout. He touches his own neck with two fingers.", "sound": ["a soft tap"], "lines": ["f16"] },
      { "n": 25, "page": 9, "action": "9 s. Jiddo thinks aloud while Sari draws a bottle shape in the air and pretends to drink.", "sound": ["a gulping sound joke"], "lines": ["f17"] },
      { "n": 26, "page": 9, "action": "6 s. Hold on Jiddo's face, just about to get it. No words.", "sound": ["a rising note"], "lines": [] },
      { "n": 27, "page": 10, "action": "6 s. Scene 5, the big laugh. Jiddo cries out the answer.", "sound": ["a bright chord"], "lines": ["f18"] },
      { "n": 28, "page": 10, "action": "14 s. His big laugh rolls off the porch as warm ripples of light over the dark hills; his friends laugh with him. No words.", "sound": ["Jiddo's big laugh", "the children's laughter", "the tune, full"], "lines": [] },
      { "n": 29, "page": 11, "action": "10 s. Maya and Amir drag their chairs over; everyone sits close, facing Jiddo.", "sound": ["chairs scraping", "giggles"], "lines": ["f19"] },
      { "n": 30, "page": 11, "action": "8 s. Jiddo misses a word; Maya says it another way, with her hands; Jiddo nods. No words.", "sound": ["soft voices, clear"], "lines": [] },
      { "n": 31, "page": 11, "action": "6 s. The porch lamp glows brighter as the sky darkens; a moth circles it. No words.", "sound": ["a soft hum of the night"], "lines": [] },
      { "n": 32, "page": 12, "action": "10 s. Scene 6, Jiddo's story. He leans in, finger raised; everyone leans in.", "sound": ["the tune, playful"], "lines": ["f20"] },
      { "n": 33, "page": 12, "action": "8 s. Close on Jiddo's face, remembering. No words.", "sound": ["a far-off goat bell"], "lines": [] },
      { "n": 34, "page": 13, "action": "18 s. The memory in earthy paper-cut colours: a young shepherd boy on a hillside sings loudly and badly; the goats (one repeated silhouette) flee downhill into their pen. No words.", "sound": ["an off-key boy's song", "goat bells running", "a gate banging shut"], "lines": [] },
      { "n": 35, "page": 13, "action": "8 s. Back on the porch, Jiddo delivers the punchline.", "sound": ["the children laughing"], "lines": ["f21"] },
      { "n": 36, "page": 14, "action": "8 s. Amir nearly falls off his chair laughing.", "sound": ["laughter"], "lines": ["f22"] },
      { "n": 37, "page": 14, "action": "16 s. Time passes: stars appear one by one over the hills while Jiddo's hands tell another story and another. No words.", "sound": ["cicadas, softer", "the tune, slow"], "lines": [] },
      { "n": 38, "page": 14, "action": "10 s. Sari, chin in his hands, still face to face with Jiddo.", "sound": ["the tune"], "lines": ["f23"] },
      { "n": 39, "page": 14, "action": "16 s. Closing image: two wooden chairs face to face on the empty porch under the stars, the lamp still glowing. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the tune", "a cricket"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 20,
    "materials": ["paper", "pencil"],
    "steps": [
      { "n": 1, "picture": "Two children sit on chairs face to face, close together, in good light, both smiling.", "loop": false },
      { "n": 2, "picture": "One child makes the word 'sleep' with no sound: eyes closed, head resting on two hands pressed together, lips moving.", "loop": true },
      { "n": 3, "picture": "The other child points and guesses with a big smile; both children are about to swap places.", "loop": false },
      { "n": 4, "picture": "A sheet of paper with a few small drawings (a cat, a cup of water, a bed) and ticks beside some of them; a pencil.", "loop": false },
      { "n": 5, "picture": "A child 'says' a short sentence with hands and face: one hand rubs the tummy, the other points to the mouth; the partner laughs, guessing.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list: no materials of concern) and section 4, 25 Nov 2026"
  }
}
`,Pe=`{
  "id": "c05",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Share fairly, also with children who are not in my group.",
  "cast": ["c05-maya", "c05-alex", "c05-teacher", "c05-amir"],
  "pages": [
    {
      "n": 1,
      "art": "A big city sports ground on a bright spring morning: a green field with white lines, a running track, a low fence, a few blocks of flats and a palm tree beyond. On one side, four or five children in green T-shirts (Maya among them, ponytail, round red glasses); on the other side, four or five in blue (Alex among them, short hair, a cap). Mid-race, mid-jump, a beanbag in the air. Feeling: energy, two separate teams. Calm area: the clear sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "On the green side, a wooden crate opened on the grass: eleven big bright oranges with a few green leaves, every orange easy to count. Maya and the green class kneel round it, proud. A small inset in a rounded frame shows yesterday: the same children on tiptoe under an orange tree in a school garden. Feeling: pride, sunshine. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "On the blue side, children search: one looks under a bench, one behind a pile of bags. Alex stands with his hand on his forehead, remembering. Through the fence, an empty road where a bus has just gone (only its shape far away at a corner). Feeling: oh no. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "The blue class sits on the grass, very still: Alex with his arms round his knees and a brave face; a small girl in blue with her chin on her knees. Nobody cries. A long stretch of empty grass separates them from the green side in the background. Feeling: quiet hunger, polite. Calm area: the grass across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "On the green side, Amir (straight black fringe, a green cap) holds the crate close against his chest, frowning, mouth to one side as he mutters. Maya beside him looks across at the blue class, torn. Feeling: 'mine', and a first doubt. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Maya stands in the middle, pointing with one finger as she counts. Above the two classes, two rows of small soft dots float like a thought: one row of green dots and one row of blue dots (no digits), and above them a row of orange circles. Feeling: thinking hard. Calm area: the sky across the top, above the dots.",
      "zone": { "side": "full", "v": "top", "size": "s" },
      "image": null
    },
    {
      "n": 7,
      "art": "Amir shrugs with both palms up, as if to say 'see?'. Maya counts on her fingers, forehead wrinkled. The row of orange circles is clearly shorter than the row of dots. Feeling: a problem that seems to have no answer. Calm area: the grass across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Close on Maya holding one orange up to the sun; a dotted line runs across its middle, and above her head the row of orange circles has become a row of half-circles, one half above every dot. Her face is lit with the idea. Feeling: the 'aha' moment. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Amir looks down into the crate, then over at the blue class, then nods slowly. Maya is already running towards her teacher (a tall man with a beard, a whistle round his neck and a green cap), who is opening a small cutting board on the bench. Feeling: a change of heart. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "The teacher, at the bench, cuts oranges in half on the board. Maya walks between the two classes carrying an orange half in each hand, juice running down her wrists; children in green and children in blue hold out their hands. Feeling: generosity, rhythm. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The empty crate except for one last orange half. Maya stands beside it, looking round, puzzled; everyone else is already holding a half. Amir, laughing, holds the last half out towards Maya. Feeling: a funny surprise, kindness coming back. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Green T-shirts and blue T-shirts sitting mixed together on the grass, eating orange halves; Alex wipes his chin with the back of his hand and grins at Maya; peel in a neat pile. Feeling: warmth, sticky, happy. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "The afternoon relay: one long line of runners in alternating green and blue T-shirts (five or six figures and a row of repeated shapes); a baton passes from Maya's hand to Alex's. Feeling: speed and togetherness. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "At the finish line, green and blue tumble together in a laughing heap on the grass; Maya and Alex in the middle. In the front, the empty wooden crate with a small pile of bright orange peel inside, glowing in the sun. Last picture of the book: joy, colour, everyone together. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 368,
    "shots": [
      { "n": 1, "page": 1, "action": "16 s. Scene 1, the sports ground. Two buses pull up by a city sports ground on a spring morning; children pour out, green T-shirts from one, blue from the other. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["bus doors hissing", "excited voices", "a bright brass-and-drum tune"], "lines": [] },
      { "n": 2, "page": 1, "action": "9 s. Wide on the green field and the track under a clear sky.", "sound": ["the tune", "birds"], "lines": ["f01"] },
      { "n": 3, "page": 1, "action": "9 s. The two classes settle on opposite sides of the field.", "sound": ["a whistle"], "lines": ["f02"] },
      { "n": 4, "page": 1, "action": "16 s. A quick morning montage: a sprint, a long jump, a beanbag throw; each class cheers only for its own colour. No words.", "sound": ["running feet", "a thump in the sand pit", "cheers from two sides"], "lines": [] },
      { "n": 5, "page": 2, "action": "6 s. Maya's teacher blows his whistle and calls out.", "sound": ["a whistle"], "lines": ["f03"] },
      { "n": 6, "page": 2, "action": "9 s. The green class opens its crate: eleven big oranges glow in the sun.", "sound": ["a wooden lid", "a warm chord"], "lines": ["f04"] },
      { "n": 7, "page": 2, "action": "12 s. A short memory in paper-cut colours: yesterday, the same children on tiptoe under an orange tree in their school garden, picking oranges into the crate. No words.", "sound": ["leaves rustling", "children laughing", "a soft thud of fruit in a crate"], "lines": [] },
      { "n": 8, "page": 3, "action": "10 s. Scene 2, the missing box. On the blue side, children search under benches and behind bags. No words.", "sound": ["rummaging", "the tune falters"], "lines": [] },
      { "n": 9, "page": 3, "action": "7 s. Alex claps a hand to his forehead.", "sound": ["a comic plucked 'oops' note"], "lines": ["f05"] },
      { "n": 10, "page": 3, "action": "9 s. Through the fence: the empty road, and far away a bus turning the corner and disappearing.", "sound": ["a distant engine fading"], "lines": ["f06"] },
      { "n": 11, "page": 4, "action": "12 s. The blue class sits down on the grass, very quiet. Alex's tummy rumbles; he pretends it didn't. No words.", "sound": ["a small tummy rumble", "wind in the grass"], "lines": [] },
      { "n": 12, "page": 4, "action": "7 s. A small girl in blue rests her chin on her knees. Breathing room, no words.", "sound": ["one soft note"], "lines": [] },
      { "n": 13, "page": 5, "action": "8 s. Scene 3, ours. Amir hugs the crate to his chest and mutters.", "sound": ["the music thins out"], "lines": ["f07"] },
      { "n": 14, "page": 5, "action": "8 s. Close on Maya; her own thought, quiet.", "sound": ["a heartbeat-slow drum"], "lines": ["f08"] },
      { "n": 15, "page": 6, "action": "14 s. Maya looks across the grass and starts to count. A row of small green dots appears above her class and a row of blue dots above Alex's class, one dot per child, appearing on a soft beat (dots only, never digits).", "sound": ["a soft tick for each dot"], "lines": ["f09"] },
      { "n": 16, "page": 6, "action": "8 s. The two rows slide together into one long row; above it, a row of eleven orange circles.", "sound": ["a sliding whoosh", "a questioning note"], "lines": ["f10"] },
      { "n": 17, "page": 7, "action": "7 s. Amir shrugs, palms up.", "sound": ["a flat note"], "lines": ["f11"] },
      { "n": 18, "page": 7, "action": "8 s. Maya counts again on her fingers, worried; the row of oranges is clearly shorter than the row of dots. No words.", "sound": ["soft ticks"], "lines": [] },
      { "n": 19, "page": 8, "action": "14 s. Scene 4, the idea. Close on one orange held up to the sun; a dotted line runs across it and it parts into two halves. Then every orange in the row splits, and now there is one half above every dot.", "sound": ["a bright pop for each split, faster and faster", "a rising run of notes"], "lines": ["f12"] },
      { "n": 20, "page": 8, "action": "8 s. Maya says it slowly, sure now.", "sound": ["a warm chord"], "lines": ["f13"] },
      { "n": 21, "page": 9, "action": "8 s. Amir looks into the crate for a long moment, then nods.", "sound": ["a gentle note"], "lines": ["f14"] },
      { "n": 22, "page": 9, "action": "8 s. Maya runs to her teacher; he smiles and opens a cutting board on the bench.", "sound": ["running feet", "the tune returns"], "lines": ["f15"] },
      { "n": 23, "page": 10, "action": "10 s. Scene 5, halves. Close on the teacher's hands cutting oranges in half on the board (an adult with the knife). No words.", "sound": ["a knife on a board", "juicy cuts"], "lines": [] },
      { "n": 24, "page": 10, "action": "16 s. Maya carries the halves round on a steady beat, one at a time: green, blue, green, blue; hands reach out from both sides.", "sound": ["a hand drum on each half", "the tune, steady"], "lines": ["f16"] },
      { "n": 25, "page": 10, "action": "8 s. Juice runs down her wrists; she laughs. No words.", "sound": ["a laugh"], "lines": [] },
      { "n": 26, "page": 11, "action": "8 s. One half is left in the crate. Maya looks round: everyone has one already.", "sound": ["a puzzled plucked note"], "lines": ["f17"] },
      { "n": 27, "page": 11, "action": "6 s. Amir laughs and holds the last half out to her.", "sound": ["laughter"], "lines": ["f18"] },
      { "n": 28, "page": 12, "action": "14 s. Scene 6, together. Green and blue eat side by side in the sun; peel piles up; sticky smiles. No words.", "sound": ["happy chatter", "birds", "the tune, warm"], "lines": [] },
      { "n": 29, "page": 12, "action": "9 s. Alex wipes his chin and grins at Maya.", "sound": ["laughter with mouths full"], "lines": ["f19"] },
      { "n": 30, "page": 13, "action": "9 s. Scene 7, the relay. The teams line up; Alex has an idea.", "sound": ["a whistle"], "lines": ["f20"] },
      { "n": 31, "page": 13, "action": "10 s. The children swap places: green, blue, green, blue, all the way down the line.", "sound": ["shuffling feet", "giggles"], "lines": ["f21"] },
      { "n": 32, "page": 13, "action": "16 s. The relay: the baton passes from hand to hand on the same steady beat as the orange halves.", "sound": ["the hand drum beat", "running feet", "cheers from everyone"], "lines": ["f22"] },
      { "n": 33, "page": 14, "action": "8 s. The finish line: everybody cheers.", "sound": ["a big cheer"], "lines": ["f23"] },
      { "n": 34, "page": 14, "action": "7 s. Alex answers; Maya laughs.", "sound": ["laughter"], "lines": ["f24"] },
      { "n": 35, "page": 14, "action": "6 s. The two teachers shake hands, laughing. No words.", "sound": ["the tune"], "lines": [] },
      { "n": 36, "page": 14, "action": "12 s. Everyone collapses in a happy heap on the grass, green and blue all mixed up. No words.", "sound": ["laughter", "the tune at full warmth"], "lines": [] },
      { "n": 37, "page": 14, "action": "16 s. Closing image: the empty crate in the sun with a little pile of bright orange peel inside; behind it, out of focus, the mixed colours. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the tune", "birds"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 20,
    "materials": ["twelve-pebbles-or-dry-pasta", "five-small-plastic-bowls", "paper-and-pencil"],
    "steps": [
      { "n": 1, "picture": "Twelve pebbles in a row on a table, each easy to count; a child touches them one by one.", "loop": false },
      { "n": 2, "picture": "Two small bowls; the child drops one pebble into each bowl in turn.", "loop": true },
      { "n": 3, "picture": "Three bowls with the same number of pebbles in each; next to them, four bowls with the same number in each.", "loop": false },
      { "n": 4, "picture": "Five bowls with two pebbles in each and two pebbles left over on the table; the child looks at the leftovers, thinking.", "loop": false },
      { "n": 5, "picture": "The child draws circles for bowls on paper and dots inside them; a grown-up sits beside, interested.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list: no glass, small items kept from younger children, wash hands after outdoor pebbles) and section 4, 25 Nov 2026"
  }
}
`,Fe=`{
  "id": "c06",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Reach a goal by practising a little every day.",
  "cast": ["c06-sari", "c06-widad", "c06-lulu", "c06-music-teacher"],
  "pages": [
    {
      "n": 1,
      "art": "A school hall on a rainy winter morning: tall windows streaked with rain, a small stage with a piano at one side, a row of children sitting on the floor. The music teacher (a woman with short grey hair and round glasses, a mustard cardigan) stands in front. Sari (seven, curly mop, mustard-yellow hoodie) has his hand shooting up, the first and highest. Feeling: excitement, a decision. Calm area: the plain upper wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "A warm living room in lamplight. Teta Widad (silver bun, glasses, her dotted apron) sits in an armchair, unfolding an embroidered cloth: inside lies a slim, old wooden flute, worn smooth. Sari kneels beside her, eyes shining. Teta hums, eyes half closed; a few soft curving lines in the air stand for the tune (no musical notation). Feeling: treasure, love. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Comedy: Sari blows the flute with puffed cheeks; a jagged zigzag line bursts from its end to show the squeak. His little sister Lulu (about four, curly bunches, coral dress) clamps both hands over her ears with her eyes squeezed shut. Feeling: funny, a little hopeless. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Sari at a small desk drawing a grid of empty boxes on a big sheet of paper (five rows of six squares, no numbers), tongue out in concentration. Next to his bed a pin board waits. The flute lies on its cloth. Feeling: making a plan. Calm area: the floor across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "One picture showing days passing, as three small scenes side by side: Sari playing by a rainy window; Sari yawning but playing in the evening; Sari ticking a box on the chart. On the chart above his bed, the first few boxes now hold ticks. Feeling: steady, patient. Calm area: the plain wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Sari sits slumped on his bed, the flute tossed onto the blanket, arms crossed, cross and close to tears. Teta sits down beside him, one arm round his shoulders, and blows gently over an imaginary spoon to show how. Feeling: frustration met by warmth. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Sari blows softly, eyes wide with surprise; from the flute floats one smooth, round curving line, and on the windowsill outside a sparrow tilts its head as if answering. Feeling: the first real note, wonder. Calm area: the sky in the window across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Sari playing in his room; his little sister in the doorway has taken one hand off one ear and is listening with her head on one side. The chart on the wall is now about half full of ticks, a few drawn crooked. Feeling: progress, a small audience. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The school hall again: Sari on the small stage, flute raised, a jagged squeak line bursting out; a few children in the front row sit very still, watching. Sari's cheeks are red, his shoulders hunched. Nobody is laughing. Feeling: embarrassment, the low point. Calm area: the plain upper wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Evening, Sari's room in lamplight. He stands in front of the chart: most boxes ticked, the last row and a half still empty. He holds the flute again, about to play, his face calm and determined. Feeling: picking himself up. Calm area: the floor across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The living room: Sari plays standing in the middle of the rug; his little sister claps, bouncing on the sofa; Teta in her armchair hums along with her eyes closed. On the wall behind, the chart has only a few empty boxes left. Feeling: joy, nearly there. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Concert night in the school hall, warm stage light, rows of chairs with families seen from behind as a few figures and repeated shapes. In the front row, Teta in her best blue dress (no apron tonight), Lulu beside her. On the side of the stage, Sari waits, holding the flute, his hands trembling (small motion lines). Feeling: nerves and expectation. Calm area: the dark upper hall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Sari alone in the stage light, eyes closed for a moment, the flute at his lips; one round, smooth line floats from it out over the dark hall. His fingers rest calmly on the holes. Feeling: courage, focus. Calm area: the dark hall above him, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Two moments in one last picture: in front, Teta in the front row with her eyes closed and a deep smile, hands folded; behind, through a soft frame, that night at home Sari ticks the very last box while his little sister tugs his sleeve and reaches for the flute. Feeling: pride, love, a beginning for someone else. Calm area: the dark hall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 370,
    "shots": [
      { "n": 1, "page": 1, "action": "14 s. Scene 1, the announcement. Rain on the tall windows of a school hall; children file in and sit on the floor. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["rain on windows", "children shuffling", "a few piano notes"], "lines": [] },
      { "n": 2, "page": 1, "action": "9 s. The music teacher stands in front of the children.", "sound": ["the room going quiet"], "lines": ["f01"] },
      { "n": 3, "page": 1, "action": "6 s. Sari's hand shoots up, first and highest.", "sound": ["a bright plink"], "lines": ["f02"] },
      { "n": 4, "page": 2, "action": "12 s. Scene 2, the flute. At home in lamplight, Teta slowly unfolds an embroidered cloth: a worn wooden flute. No words.", "sound": ["cloth unfolding", "a clock ticking", "rain outside"], "lines": [] },
      { "n": 5, "page": 2, "action": "8 s. Teta holds the flute out to Sari.", "sound": ["a warm low note"], "lines": ["f03"] },
      { "n": 6, "page": 2, "action": "12 s. Teta hums her old song, eyes half closed: this is the film's melody, heard here for the first time, hummed. No words.", "sound": ["Teta humming the melody"], "lines": [] },
      { "n": 7, "page": 2, "action": "6 s. Sari, eyes shining.", "sound": ["the melody fades"], "lines": ["f04"] },
      { "n": 8, "page": 3, "action": "8 s. Sari blows hard: a shrill squeak; his little sister clamps her hands over her ears. A sound joke, no words.", "sound": ["a shrill flute squeak", "a comic thud"], "lines": [] },
      { "n": 9, "page": 3, "action": "7 s. He tries again: the same squeak.", "sound": ["a smaller squeak"], "lines": ["f05"] },
      { "n": 10, "page": 4, "action": "10 s. Scene 3, the plan. Sari draws a grid of thirty empty boxes (no numbers) and pins it next to his bed. No words.", "sound": ["a pencil on paper", "a pin pressed in"], "lines": [] },
      { "n": 11, "page": 4, "action": "7 s. He makes his promise to himself.", "sound": ["a determined little drum roll"], "lines": ["f06"] },
      { "n": 12, "page": 5, "action": "16 s. Scene 4, the days. A montage on a steady beat: rain on the window, a squeak, a tick in a box; a grey evening, a yawn, a squeak, a tick; Lulu's ears covered, a tick.", "sound": ["squeaks", "a pencil tick on each beat"], "lines": ["f07"] },
      { "n": 13, "page": 6, "action": "8 s. Scene 5, the tenth day. Sari throws the flute onto his bed.", "sound": ["a soft thump on the blanket"], "lines": ["f08"] },
      { "n": 14, "page": 6, "action": "8 s. Teta sits down beside him and puts an arm round him. Breathing room, no words.", "sound": ["the bed creaks", "rain"], "lines": [] },
      { "n": 15, "page": 6, "action": "9 s. Teta blows gently over an imaginary spoon to show how.", "sound": ["a soft breath"], "lines": ["f09"] },
      { "n": 16, "page": 7, "action": "10 s. Sari blows softly: a round, clear note at last. On the windowsill a sparrow tilts its head and chirps back.", "sound": ["one clear flute note", "a sparrow chirp"], "lines": ["f10"] },
      { "n": 17, "page": 7, "action": "10 s. He finds the next note, and the one after: three notes climbing. No words.", "sound": ["three clear notes, slowly"], "lines": [] },
      { "n": 18, "page": 8, "action": "9 s. Day twelve: the first line of the melody, slow and careful; Lulu takes one hand off one ear.", "sound": ["the first line of the melody on the flute"], "lines": ["f11"] },
      { "n": 19, "page": 8, "action": "12 s. Montage: good notes and bad notes; ticks fill the boxes row by row (shown on the chart, never with digits).", "sound": ["a mix of clean notes and small squeaks", "pencil ticks"], "lines": ["f12"] },
      { "n": 20, "page": 9, "action": "8 s. Scene 6, the rehearsal. The school hall; children watching; Sari on the little stage.", "sound": ["the hall's echo", "a cough"], "lines": ["f13"] },
      { "n": 21, "page": 9, "action": "6 s. Close on his stiff fingers on the flute. No words.", "sound": ["a heartbeat"], "lines": [] },
      { "n": 22, "page": 9, "action": "6 s. The squeak comes back, loud and shrill. Nobody laughs; the hall is just very quiet.", "sound": ["a shrill squeak", "silence"], "lines": ["f14"] },
      { "n": 23, "page": 9, "action": "10 s. Sari walks home slowly through light rain, the flute case hugged to his chest. No words.", "sound": ["rain", "slow footsteps", "a sad two-note phrase"], "lines": [] },
      { "n": 24, "page": 10, "action": "10 s. Scene 7, again. Evening; Sari looks at the chart: most boxes ticked, some still empty. He picks up the flute. No words.", "sound": ["a clock ticking"], "lines": [] },
      { "n": 25, "page": 10, "action": "8 s. He whispers to himself, then plays one soft, clear note.", "sound": ["one clear note"], "lines": ["f15"] },
      { "n": 26, "page": 10, "action": "5 s. He ticks the box. No words.", "sound": ["a pencil tick"], "lines": [] },
      { "n": 27, "page": 11, "action": "14 s. Scene 8, the whole song. The living room: Sari plays the whole melody, slowly, from start to end.", "sound": ["the melody on the flute, slow and whole"], "lines": ["f16"] },
      { "n": 28, "page": 11, "action": "7 s. His little sister bounces on the sofa, clapping.", "sound": ["clapping"], "lines": ["f17"] },
      { "n": 29, "page": 11, "action": "8 s. Teta hums along with her eyes closed. No words.", "sound": ["the melody, flute and humming together"], "lines": [] },
      { "n": 30, "page": 12, "action": "12 s. Scene 9, concert night. The school hall full of chairs and families in warm light; Teta in the front row in her best blue dress. No words.", "sound": ["a buzz of whispering", "chairs scraping"], "lines": [] },
      { "n": 31, "page": 12, "action": "7 s. The lights dim over the hall.", "sound": ["the whispering stops"], "lines": ["f18"] },
      { "n": 32, "page": 12, "action": "7 s. The music teacher steps forward and calls Sari.", "sound": ["a few claps"], "lines": ["f19"] },
      { "n": 33, "page": 12, "action": "6 s. Close on Sari's hands, shaking a little on the flute. No words.", "sound": ["a heartbeat"], "lines": [] },
      { "n": 34, "page": 13, "action": "8 s. He closes his eyes and whispers to himself.", "sound": ["silence"], "lines": ["f20"] },
      { "n": 35, "page": 13, "action": "18 s. He plays: the first note round and clear, then the whole melody floats over the dark hall; between his fingers we glimpse the chart filling with ticks.", "sound": ["the melody on the flute, sure and warm"], "lines": ["f21"] },
      { "n": 36, "page": 14, "action": "10 s. In the front row, Teta closes her eyes and smiles. No words.", "sound": ["the melody's last phrase"], "lines": [] },
      { "n": 37, "page": 14, "action": "8 s. The hall bursts into applause; Sari bows, beaming. No words.", "sound": ["warm applause"], "lines": [] },
      { "n": 38, "page": 14, "action": "9 s. Home that night: Sari ticks the very last box. No words.", "sound": ["a pencil tick", "a soft chime"], "lines": [] },
      { "n": 39, "page": 14, "action": "9 s. His little sister tugs his sleeve and reaches for the flute; Sari answers with a smile.", "sound": ["the melody, hummed softly"], "lines": ["f22", "f23"] },
      { "n": 40, "page": 14, "action": "14 s. Closing image: the chart full of ticks pinned by the bed, the wooden flute resting on its cloth below. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the melody, hummed"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 25,
    "materials": ["four-same-size-plastic-bottles-caps-off", "water-and-jug", "towel"],
    "steps": [
      { "n": 1, "picture": "Four identical plastic bottles in a row on a towel; a grown-up kneels beside them while a child pours water from a jug, a different amount into each bottle.", "loop": false },
      { "n": 2, "picture": "The child points at one bottle with a questioning face; a small thought cloud shows a high, thin curving line.", "loop": false },
      { "n": 3, "picture": "The child holds a bottle upright and blows gently across its open top, lips just touching the rim at one side.", "loop": true },
      { "n": 4, "picture": "The four bottles rearranged in order from the least water to the most, like steps.", "loop": false },
      { "n": 5, "picture": "Four children, each with their own bottle, playing in turn; one breathes in, resting, between notes.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list: water only with an adult watching, plastic not glass, no shared mouthpieces) and section 4, 25 Nov 2026"
  }
}
`,Ie=`{
  "id": "c07",
  "ageGroups": [
    "6-8"
  ],
  "owner": "storytime",
  "lesson": "Cross the street safely: stop at the kerb, look both ways every time, even when you hear nothing, wait for the green light, walk.",
  "cast": [
    "c07-amir",
    "c07-cousin",
    "c07-rider",
    "c07-aunt"
  ],
  "pages": [
    {
      "n": 1,
      "art": "A city street on a warm early-autumn morning: low blocks of flats with balconies, a few street trees, shop awnings. Amir (six, straight black fringe, olive-green jumper, a school bag almost as big as his back) walks beside his big cousin (ten, long ponytail, denim jacket). Amir's aunt (Auntie from B01, the cousin's mother: her bun, green coat and a bag on one arm; a silent background figure) walks with them and holds Amir's hand at every crossing. She bows to him playfully, one hand on her chest, like a knight. Feeling: a new school year, a game beginning. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 2,
      "art": "A crossing with a pedestrian light (shown as a small glowing walking figure, no words or numbers) and white stripes. Amir stands at the kerb, his toes right at the edge, his head turned to look along the road; he holds his aunt's hand; his cousin stands one step behind him. A car waits at the stop line. Traffic drives on the right, as in Israel. Feeling: careful, proud. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 3,
      "art": "A wider street: a simple bus passing, one car behind it. Amir waits at the kerb, holding his aunt's hand, with his chest puffed out and his chin up, feeling very tall; his cousin hides a smile behind her hand. Feeling: confidence, almost too much. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 4,
      "art": "Amir walks along the pavement with one hand cupped to his ear, eyes half closed, listening; small curved lines from a bus round the corner and a motorbike show the sounds reaching him before the vehicles appear. His cousin and his aunt, a step behind, watch him, eyebrows raised. Feeling: clever-feeling, a little too sure. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 5,
      "art": "A small, quiet side street: a little bakery with bread in the window and a curl of warm steam from a vent. White stripes cross the narrow road; there is no traffic light. Amir stands at the kerb with his eyes closed, listening, his hand in his aunt's. The street looks empty. Feeling: quiet, peaceful, a held breath. Calm area: the plain wall above the bakery across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 6,
      "art": "Amir has one foot lifted to step off the kerb, arms out, face happy and sure. His aunt's hand holds his firmly, keeping him on the kerb, and his cousin's hand has just landed on his shoulder. Far down the street, very small and easy to miss, there is a bicycle coming. Feeling: the moment before. Calm area: the wall above across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 7,
      "art": "The bicycle with a small electric motor box glides past right in front of the kerb, quick and smooth, its rider (a woman in a helmet and a yellow jacket) leaning forward; only two soft lines behind the tyres, no sound lines at all. Amir, back on the kerb, his aunt holding his hand and his cousin's hand on his shoulder, has his mouth open in surprise. Nobody is hurt; the bicycle is past. Feeling: a fright, safely over. Calm area: the wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 8,
      "art": "The rider, already further down the road, turns her head and lifts one hand in an apology. On the kerb, Amir stands very still, small, his aunt holding his hand, his cousin's hand still on his shoulder; all three look after the bicycle. Feeling: shaken, quiet. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 9,
      "art": "Amir looks up at his cousin, eyes wide; she crouches beside him so their faces are level, serious and kind. His aunt stands beside them, nodding, still holding Amir's hand. Behind them the empty, quiet street and the bakery. Feeling: understanding, comfort. Calm area: the plain wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 10,
      "art": "Amir at the kerb, turning his head very carefully, his whole body following the look; his aunt holding his hand and his cousin beside him. Then, in the same picture, the three of them walking across the white stripes together, Amir holding his aunt's hand, past the bakery window. Feeling: careful, calm, trust. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 11,
      "art": "The school gate with a few children going in; Amir's aunt stands a little behind, smiling. Amir's cousin grins down at him with her hands on her knees; Amir stands very straight, his chin up, a serious little smile. Feeling: pride, a promise. Calm area: the sky above the gate across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 12,
      "art": "The next morning: Amir walks in front, his cousin one step behind, humming with her eyes on him. At a quiet corner with no cars in sight, Amir has stopped at the kerb anyway, holding his aunt's hand, and is looking carefully along the road. Feeling: a leader, calm and sure. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 13,
      "art": "The bakery crossing again. Amir stands at the kerb holding his aunt's hand, looking, and this time he sees the electric bicycle in good time, still far up the street. The rider (the same woman in the yellow jacket) has stopped before the white stripes, one foot on the ground, and waves the three of them across with a smile. Feeling: everything working as it should, friendly. Calm area: the wall across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    },
    {
      "n": 14,
      "art": "At the school gate: the cousin makes a deep, comic knight's bow to Amir, one hand sweeping out; Amir laughs with his head back; his aunt smiles beside them. Behind them, far off, the little bakery crossing with its white stripes in the morning light. Last picture of the book: joy, safety, a promise kept. Calm area: the sky across the top.",
      "zone": {
        "side": "full",
        "v": "top",
        "size": "m"
      },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 365,
    "shots": [
      {
        "n": 1,
        "page": 1,
        "action": "16 s. Scene 1, the way to school. A city street on an early-autumn morning: balconies, trees, shop awnings opening; two or three simple vehicles go by. No words. Keep the lower fifth calm for captions in every shot.",
        "sound": [
          "city morning: birds, a shutter rolling up",
          "a light, walking-pace guitar tune"
        ],
        "lines": []
      },
      {
        "n": 2,
        "page": 1,
        "action": "6 s. Close on Amir's new shoes and his big school bag bouncing as he walks. No words.",
        "sound": [
          "small quick footsteps"
        ],
        "lines": []
      },
      {
        "n": 3,
        "page": 1,
        "action": "9 s. Amir, his cousin and his aunt walk along the pavement (the aunt is a silent adult figure with no cast sheet; she holds Amir's hand at every crossing in every shot).",
        "sound": [
          "the tune"
        ],
        "lines": [
          "f01"
        ]
      },
      {
        "n": 4,
        "page": 1,
        "action": "8 s. The cousin makes a playful knight's bow to Amir.",
        "sound": [
          "a little fanfare on the guitar"
        ],
        "lines": [
          "f02"
        ]
      },
      {
        "n": 5,
        "page": 2,
        "action": "12 s. Scene 2, the first crossing. Amir stops at the kerb, toes at the edge, takes his aunt's hand and turns his head one way, the other way, the first way again, on three soft beats. No words.",
        "sound": [
          "three soft woodblock beats"
        ],
        "lines": []
      },
      {
        "n": 6,
        "page": 2,
        "action": "8 s. The pedestrian light shows the red figure; Amir waits. Then the green walking figure lights up and the crossing beeps. No words.",
        "sound": [
          "a car idling",
          "the crossing's beeping signal"
        ],
        "lines": []
      },
      {
        "n": 7,
        "page": 2,
        "action": "8 s. He walks across the stripes with his aunt, hand in hand, not running, proud.",
        "sound": [
          "the beeping",
          "footsteps"
        ],
        "lines": [
          "f03"
        ]
      },
      {
        "n": 8,
        "page": 3,
        "action": "10 s. The second crossing: a bus rumbles past and a car hoots. Amir takes his aunt's hand and does it all again, quicker.",
        "sound": [
          "a bus rumbling",
          "a short car hoot"
        ],
        "lines": [
          "f04"
        ]
      },
      {
        "n": 9,
        "page": 3,
        "action": "6 s. His aunt smiles; his cousin walks one step behind. No words.",
        "sound": [
          "the tune"
        ],
        "lines": []
      },
      {
        "n": 10,
        "page": 4,
        "action": "14 s. Scene 3, listening. Amir walks with his eyes half closed and one hand cupped to his ear; each vehicle's sound arrives before the vehicle itself appears round the corner: a bus, a motorbike, a car.",
        "sound": [
          "a bus approaching",
          "a motorbike buzzing",
          "a car humming"
        ],
        "lines": []
      },
      {
        "n": 11,
        "page": 4,
        "action": "8 s. He plays a guessing game with his eyes shut, pointing at sounds, and gets each one right. No words.",
        "sound": [
          "a motorbike",
          "a delighted giggle"
        ],
        "lines": []
      },
      {
        "n": 12,
        "page": 4,
        "action": "8 s. Amir boasts to his cousin.",
        "sound": [
          "the tune, a bit cocky"
        ],
        "lines": [
          "f05"
        ]
      },
      {
        "n": 13,
        "page": 5,
        "action": "12 s. Scene 4, the quiet crossing. A small side street, a little bakery with steam curling from a vent, white stripes, no traffic light.",
        "sound": [
          "birds",
          "a radio far off inside the bakery"
        ],
        "lines": [
          "f06"
        ]
      },
      {
        "n": 14,
        "page": 5,
        "action": "6 s. Through the bakery window, a baker (background figure) slides a tray of bread onto a shelf. No words.",
        "sound": [
          "a tray sliding"
        ],
        "lines": []
      },
      {
        "n": 15,
        "page": 5,
        "action": "12 s. Amir stops at the kerb, takes his aunt's hand and closes his eyes to listen: the sound track drops to almost nothing.",
        "sound": [
          "near silence",
          "one bird"
        ],
        "lines": [
          "f07"
        ]
      },
      {
        "n": 16,
        "page": 6,
        "action": "7 s. He opens his eyes, smiles and lifts his foot; his aunt's hand holds him back on the kerb.",
        "sound": [
          "the tune starts up brightly"
        ],
        "lines": [
          "f08"
        ]
      },
      {
        "n": 17,
        "page": 6,
        "action": "6 s. His cousin's hand lands on his shoulder.",
        "sound": [
          "the tune stops"
        ],
        "lines": [
          "f09"
        ]
      },
      {
        "n": 18,
        "page": 6,
        "action": "6 s. Amir sighs and turns his head to look. No words.",
        "sound": [
          "a small sigh"
        ],
        "lines": []
      },
      {
        "n": 19,
        "page": 7,
        "action": "14 s. In real time, not slowed down: the electric bicycle glides past right in front of the kerb, quick and silent; the picture shows it clearly, the sound track has only a soft hiss of tyres. Amir is safe on the kerb, his hand in his aunt's. No words.",
        "sound": [
          "a soft tyre hiss, nothing else"
        ],
        "lines": []
      },
      {
        "n": 20,
        "page": 8,
        "action": "7 s. The rider calls over her shoulder and disappears round the corner.",
        "sound": [
          "the tyre hiss fading"
        ],
        "lines": [
          "f10"
        ]
      },
      {
        "n": 21,
        "page": 8,
        "action": "14 s. Amir stands very still on the kerb, his aunt holding his hand, his cousin's hand on his shoulder. Breathing room. No words.",
        "sound": [
          "a heartbeat, slowing",
          "one bird"
        ],
        "lines": []
      },
      {
        "n": 22,
        "page": 9,
        "action": "8 s. Amir looks up at his cousin.",
        "sound": [
          "quiet"
        ],
        "lines": [
          "f11"
        ]
      },
      {
        "n": 23,
        "page": 9,
        "action": "9 s. She crouches down to his level; his aunt nods.",
        "sound": [
          "a soft chord"
        ],
        "lines": [
          "f12"
        ]
      },
      {
        "n": 24,
        "page": 9,
        "action": "8 s. Amir looks at the empty, quiet road. A pigeon walks across the stripes, silent too. No words.",
        "sound": [
          "a pigeon's soft steps"
        ],
        "lines": []
      },
      {
        "n": 25,
        "page": 10,
        "action": "16 s. Scene 5, again. Amir takes a deep breath and does it slowly: stop; look one way; the other way; the first way again.",
        "sound": [
          "a breath",
          "three soft woodblock beats"
        ],
        "lines": [
          "f13"
        ]
      },
      {
        "n": 26,
        "page": 10,
        "action": "8 s. Nothing is coming. The three of them walk across together, Amir holding his aunt's hand, past the smell of bread.",
        "sound": [
          "footsteps",
          "the tune, gentle"
        ],
        "lines": [
          "f14"
        ]
      },
      {
        "n": 27,
        "page": 11,
        "action": "10 s. Scene 6, the school gate. The cousin grins.",
        "sound": [
          "children's voices at the gate",
          "a school bell far off"
        ],
        "lines": [
          "f15"
        ]
      },
      {
        "n": 28,
        "page": 11,
        "action": "8 s. Amir stands up very straight.",
        "sound": [
          "the tune"
        ],
        "lines": [
          "f16"
        ]
      },
      {
        "n": 29,
        "page": 11,
        "action": "6 s. She ruffles his hair; he runs in, turning once to wave. No words.",
        "sound": [
          "running feet"
        ],
        "lines": []
      },
      {
        "n": 30,
        "page": 12,
        "action": "18 s. Scene 7, the next morning. A montage of crossings with Amir in front: stop, take his aunt's hand, look, look, look, wait, walk; his cousin humming one step behind.",
        "sound": [
          "the tune, confident",
          "the cousin humming",
          "woodblock beats at each look"
        ],
        "lines": [
          "f17"
        ]
      },
      {
        "n": 31,
        "page": 12,
        "action": "8 s. A silent side street: Amir stops, takes his aunt's hand and looks anyway; his cousin nods. No words.",
        "sound": [
          "quiet",
          "one bird"
        ],
        "lines": []
      },
      {
        "n": 32,
        "page": 13,
        "action": "12 s. The bakery crossing. Amir stops and looks, and this time sees the electric bicycle in good time, coming slowly up the street. No words.",
        "sound": [
          "a soft tyre hiss, far away"
        ],
        "lines": []
      },
      {
        "n": 33,
        "page": 13,
        "action": "8 s. The rider stops before the stripes, puts a foot down and waves the three of them across with a smile.",
        "sound": [
          "a gentle brake squeak"
        ],
        "lines": [
          "f18"
        ]
      },
      {
        "n": 34,
        "page": 14,
        "action": "8 s. Amir looks the other way too, then walks across hand in hand with his aunt, waving to the rider with his free hand.",
        "sound": [
          "footsteps",
          "the tune"
        ],
        "lines": [
          "f19"
        ]
      },
      {
        "n": 35,
        "page": 14,
        "action": "6 s. From the far kerb, Amir looks back at the white stripes for a moment. No words.",
        "sound": [
          "the bakery radio, faint"
        ],
        "lines": []
      },
      {
        "n": 36,
        "page": 14,
        "action": "10 s. The school gate: the cousin bows deeply, like a knight.",
        "sound": [
          "a little fanfare"
        ],
        "lines": [
          "f20"
        ]
      },
      {
        "n": 37,
        "page": 14,
        "action": "8 s. Amir laughs, head back, and runs into school. No words.",
        "sound": [
          "laughter",
          "the school bell"
        ],
        "lines": []
      },
      {
        "n": 38,
        "page": 14,
        "action": "17 s. Closing image: the little bakery crossing in the morning light, white stripes, nobody on it. The narrator says the rule softly once; then hold the still picture 6 s while the music ends, and stop. No autoplay.",
        "sound": [
          "the last notes of the tune",
          "birds"
        ],
        "lines": [
          "f21"
        ]
      }
    ]
  },
  "activity": {
    "minutes": 30,
    "materials": [
      "paper",
      "crayons"
    ],
    "steps": [
      {
        "n": 1,
        "picture": "A grown-up and a child walk along a pavement holding hands, stopping together at a kerb with white stripes.",
        "loop": false
      },
      {
        "n": 2,
        "picture": "At a table, the child draws a simple map: a house at one end, a shop or park at the other, the streets as two lines between them.",
        "loop": false
      },
      {
        "n": 3,
        "picture": "Close on the map: the child draws stripes across the street lines wherever there is a crossing.",
        "loop": true
      },
      {
        "n": 4,
        "picture": "Next to some of the stripes the child draws a small traffic light; next to one, a pair of eyes instead.",
        "loop": false
      },
      {
        "n": 5,
        "picture": "Outside again: the child holds the map and points the way; the grown-up holds the child's other hand at the kerb.",
        "loop": false
      }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list: no crossing alone; adult holds the child's hand at every crossing; daylight, short route) and section 4, 25 Nov 2026"
  }
}
`,Le=`{
  "id": "c08",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Never chase anything into the water; swim only when a lifeguard is on duty and an adult is watching.",
  "cast": ["c08-sari", "c08-karim", "c08-lifeguard"],
  "pages": [
    {
      "n": 1,
      "art": "Early summer morning at the sea: pale sky, low sun, the sea drawn as flat layered bands of grey-green with small white crests. A wide, nearly empty beach of cool sand. Sari (seven, curly mop, sunflower-yellow swim shorts with a T-shirt over them) and Baba Karim (tall, short beard, his striped shirt open over blue shorts) throw a striped ball near the water's edge. Feeling: fresh, early, happy. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "The ball mid-air between Sari and Baba, tugged sideways by the wind (a few curved wind lines). Up on the sand stands a simple wooden lifeguard tower with a big chair at the top; the chair is clearly empty, and a gull sits on its rail. No flags anywhere. Feeling: play, with something missing. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "A gust lifts the striped ball just over Sari's reaching fingertips; Baba's arm is still up from the throw. Below, the ball's path is shown by a dotted line: one bounce on the wet sand, then into the foam at the edge of the first water band. Feeling: a sudden 'oh no'. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "The sea as flat bands; the striped ball sits on the second band, then (shown faintly, as earlier positions) a little farther on each band beyond, so the eye feels it drifting out. Small on the shore, Sari stands watching, hands at his mouth. Feeling: the sea's pull, distance growing. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Close and low at the water's edge: Sari's feet with his toes in the white foam, the water drawn pulling back from his ankles in soft curved lines. Above, his face: leaning forward, wanting, but standing still. Far out, the bright ball. Feeling: temptation, a held breath. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Sari turns her head to look at the lifeguard tower: the big chair is still empty. He stands very straight and still at the edge, one hand cupped to call. Feeling: a wise, hard choice. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Baba stands beside Sari at the water's edge, holding his hand, both looking out at the waves rolling in one after another. His face is calm and serious; Sari's is sad. Feeling: safety, love, a decision. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Baba crouches to Sari's height, still holding his hand, speaking gently; his lip trembles, his eyes are wet. Behind them the sea, and far out a tiny bright dot. Feeling: comfort. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "From behind: Sari leans against Baba's side, his arm around him, both looking at the empty sea where the ball was. A single tear on his cheek. The sun a little higher. Feeling: quiet sadness, held. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Midmorning: Sari and Baba kneel by a sandcastle with a moat and shells pressed into its walls. Behind them the beach has filled: striped umbrellas and towels drawn as a few repeated shapes, a few families. Sari glances towards the sea. Feeling: life going on, a little thought still there. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The lifeguard (a strong woman with a sun hat, a red top and a whistle on a cord tucked into her top), just arriving for her day, walks down the beach towards them, laughing, the striped ball under one arm. Behind her, her tower; the chair is still empty, with the gull on its rail, because her watch has not started yet. Feeling: surprise and relief coming. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Sari hugs the striped ball with both arms, eyes shut, beaming; the lifeguard bends towards him with a warm smile; Baba stands behind with a hand on his heart. Feeling: joy, being seen doing the right thing. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "The lifeguard sits high in her chair, watching the water. In the sea close to the tower, Sari and Baba float together on a gentle band of wave, Sari holding Baba's hands, both laughing. The tower and the two swimmers are clearly near each other. Feeling: safe, free, happy. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Wide and bright: Sari in the shallows waves up at the tower and the lifeguard waves back; Baba splashes Sari and he splashes back. On their towel on the sand, the striped ball rests with Baba's sandal on top of it. Last picture of the book: sunny, busy, safe. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 366,
    "shots": [
      { "n": 1, "page": 1, "action": "16 s. Scene 1, the early sea. Dawn light over the sea drawn as flat bands; an empty beach; the lifeguard tower as a silhouette; gulls. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["soft waves", "gulls", "a light, airy guitar-and-flute tune"], "lines": [] },
      { "n": 2, "page": 1, "action": "9 s. The beach in the early sun.", "sound": ["waves", "the tune"], "lines": ["f01"] },
      { "n": 3, "page": 1, "action": "8 s. Sari and Baba arrive barefoot with the striped ball, leaving footprints in the cool sand. No words.", "sound": ["footsteps on sand"], "lines": [] },
      { "n": 4, "page": 2, "action": "14 s. Throw and catch on a light beat; the wind tugs the ball sideways each time.", "sound": ["a thump on each catch", "wind gusts"], "lines": ["f02"] },
      { "n": 5, "page": 2, "action": "9 s. The tower: the big chair at the top is empty.", "sound": ["wind", "waves"], "lines": ["f03"] },
      { "n": 6, "page": 2, "action": "6 s. A gull lands on the empty chair and looks round as if it were on duty. A small joke, no words.", "sound": ["a gull's cry"], "lines": [] },
      { "n": 7, "page": 3, "action": "7 s. Baba throws high; a gust lifts the ball over Sari's fingertips. No words.", "sound": ["a strong gust"], "lines": [] },
      { "n": 8, "page": 3, "action": "6 s. The ball bounces once on the wet sand, rolls into the foam and floats.", "sound": ["a bounce", "a soft splash"], "lines": ["f04"] },
      { "n": 9, "page": 4, "action": "14 s. The sea's pull: with each wave band the ball rides a little farther out, measured against Sari standing small and still on the shore.", "sound": ["waves in a slow rhythm", "the tune thins to one low note"], "lines": ["f05"] },
      { "n": 10, "page": 5, "action": "8 s. Sari runs to the edge of the water and stops, toes in the foam. No words.", "sound": ["running on wet sand", "foam fizzing"], "lines": [] },
      { "n": 11, "page": 5, "action": "12 s. Close on his ankles: the water pulls back, lets go, pulls again. His own thought, whispered.", "sound": ["the hiss of the backwash"], "lines": ["f06"] },
      { "n": 12, "page": 6, "action": "8 s. He turns to look at the tower: still empty.", "sound": ["wind"], "lines": ["f07"] },
      { "n": 13, "page": 6, "action": "8 s. He stands very still while the ball drifts farther. No words.", "sound": ["waves"], "lines": [] },
      { "n": 14, "page": 6, "action": "6 s. Far out, the ball is now just a bright dot between the bands. No words.", "sound": ["a far gull"], "lines": [] },
      { "n": 15, "page": 6, "action": "5 s. Sari calls out.", "sound": ["his call carried by the wind"], "lines": ["f08"] },
      { "n": 16, "page": 7, "action": "10 s. Baba comes, looks at the ball and at the waves, and takes his hand.", "sound": ["a warm, low chord"], "lines": ["f09"] },
      { "n": 17, "page": 8, "action": "8 s. Sari's voice wobbles.", "sound": ["waves"], "lines": ["f10"] },
      { "n": 18, "page": 8, "action": "10 s. Baba crouches to his height and squeezes his hand.", "sound": ["the tune returns, gentle"], "lines": ["f11"] },
      { "n": 19, "page": 9, "action": "16 s. They watch together as the bright dot shrinks and is gone; a tear on his cheek, dried by the wind.", "sound": ["waves", "wind", "one soft sustained note"], "lines": ["f12"] },
      { "n": 20, "page": 9, "action": "6 s. Close on Sari's hand inside Baba's. Breathing room, no words.", "sound": ["waves"], "lines": [] },
      { "n": 21, "page": 9, "action": "8 s. Sari leans against Baba's side. No words.", "sound": ["the tune, quiet"], "lines": [] },
      { "n": 22, "page": 10, "action": "16 s. Scene 2, the morning goes on. A montage: digging a moat, pressing shells into the castle walls, the sun climbing, umbrellas popping up across the beach as repeated shapes.", "sound": ["digging", "umbrellas opening with a pop", "children's voices far off"], "lines": ["f13"] },
      { "n": 23, "page": 10, "action": "8 s. Sari buries Baba's feet in sand; he wiggles his toes and Sari laughs. No words.", "sound": ["laughter"], "lines": [] },
      { "n": 24, "page": 10, "action": "8 s. Sari looks out to sea for a moment. No words.", "sound": ["waves"], "lines": [] },
      { "n": 25, "page": 11, "action": "9 s. Scene 3, the lifeguard. She arrives along the beach with the striped ball under her arm; her chair is still empty, because her day is only starting.", "sound": ["a gull squawk", "steps on a wooden ladder"], "lines": ["f14"] },
      { "n": 26, "page": 11, "action": "8 s. The chair is not empty any more: she settles in and scans the water. No words.", "sound": ["a short whistle blast, friendly"], "lines": [] },
      { "n": 27, "page": 11, "action": "12 s. A little later she walks down the beach towards them, laughing, a striped ball under her arm. No words.", "sound": ["the tune brightens"], "lines": [] },
      { "n": 28, "page": 12, "action": "9 s. She holds out the ball.", "sound": ["waves"], "lines": ["f15"] },
      { "n": 29, "page": 12, "action": "6 s. Sari hugs the ball tight.", "sound": ["a happy squeal"], "lines": ["f16"] },
      { "n": 30, "page": 12, "action": "5 s. Sari smiles up at the lifeguard; the lifeguard winks. No words.", "sound": ["a bright note"], "lines": [] },
      { "n": 31, "page": 12, "action": "10 s. The lifeguard bends to Sari's height.", "sound": ["the tune"], "lines": ["f17"] },
      { "n": 32, "page": 13, "action": "7 s. Scene 4, together in the sea. Only now does her watch begin: the lifeguard shoos the gull off her chair and climbs up into it.", "sound": ["ladder steps"], "lines": ["f18"] },
      { "n": 33, "page": 13, "action": "9 s. Baba and Sari wade in, close to the tower.", "sound": ["splashing steps"], "lines": ["f19"] },
      { "n": 34, "page": 13, "action": "6 s. Sari grins up at Baba.", "sound": ["the tune swells"], "lines": ["f20"] },
      { "n": 35, "page": 13, "action": "16 s. Floating together near the tower: each wave band lifts them up and sets them gently down; the lifeguard watches from her chair.", "sound": ["gentle waves", "laughter", "the tune, flowing"], "lines": ["f21"] },
      { "n": 36, "page": 14, "action": "8 s. Sari waves up at the tower and the lifeguard waves back. No words.", "sound": ["a gull"], "lines": [] },
      { "n": 37, "page": 14, "action": "8 s. On their towel, the striped ball rests under Baba's sandal. A small joke at the wind, which tugs and fails. No words.", "sound": ["a gust", "a soft flap of the towel"], "lines": [] },
      { "n": 38, "page": 14, "action": "10 s. Sari and Baba splash each other in the shallows. No words.", "sound": ["splashes", "laughter"], "lines": [] },
      { "n": 39, "page": 14, "action": "16 s. Closing image: the tower with the lifeguard in her chair, the busy, sunny sea in flat bands, the striped ball on the towel. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the tune", "waves", "gulls"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 25,
    "materials": ["aluminium-foil-squares", "wide-basin-few-cm-water", "small-pebbles", "towel-paper-and-pencil"],
    "steps": [
      { "n": 1, "picture": "A child folds a square of kitchen foil into a small boat with turned-up sides; a grown-up kneels beside a wide, shallow basin of water on a towel.", "loop": false },
      { "n": 2, "picture": "The child holds up a few fingers to guess, next to a paper with a small boat drawn on it and a space beside it.", "loop": false },
      { "n": 3, "picture": "The foil boat floats in the basin; the child places one pebble in it, a small pile of pebbles waiting beside; the grown-up watches the water.", "loop": true },
      { "n": 4, "picture": "A second boat, wider and flatter with higher sides, floating with more pebbles in it than the first.", "loop": false },
      { "n": 5, "picture": "The two boats side by side on the towel; the child points at the wide one, explaining; the grown-up listens. The basin is already empty.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list: water only with an adult watching the whole time, a few centimetres only, basin emptied straight after; foil edges folded; pebbles kept from toddlers) and section 4, 25 Nov 2026"
  }
}
`,Re=`{
  "id": "c09",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Decide yourself when a screen show ends, instead of letting \\"next\\" decide.",
  "cast": ["c09-amir", "c09-mother"],
  "pages": [
    {
      "n": 1,
      "art": "A cool, dim living room on a hot summer afternoon: curtains half closed, a bright stripe of sun on the floor. Amir lies on a low sofa, cushion behind his head, laughing. The television stands on a low cabinet; on its screen (a screen inside the picture) a simple cartoon cat in a round space helmet bounces between big yellow stars, drawn in flat shapes, no words or numbers anywhere. A glass of water with ice and a small bowl of grapes on the floor beside him. Through the gap in the curtains: the small shared courtyard of the old-city alley, with a patch of grass, a fig tree, pots of tomatoes, white glare. Feeling: lazy, cosy, summer. Calm area: the shadowed wall above the sofa, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Close on the television: the cartoon has just ended, and in the corner of the screen a ring of five small white dots sits on a dark circle; two of the dots have already gone out (no digits, no words). Amir, in the foreground, blinks at it, mouth a little open. Feeling: the machine moving faster than the boy. Calm area: the dark wall above the television, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "The same room, a little later: Amir has slid lower on the sofa, one sock half off. The ice in his glass has melted; the grape bowl is empty. On the screen the space cat bounces on. The stripe of sun on the floor has moved and turned a deeper yellow. Feeling: time slipping by unnoticed. Calm area: the floor in front of the sofa, across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Split view through the window: outside, Mum in a sun hat and a loose shirt, holding a watering can by the tomato plants, calling towards the house, one hand cupped by her mouth; the fig tree behind her is full of small birds (one bird silhouette repeated). Inside, Amir on the sofa waves a hand without looking away from the screen, where the ring of dots is shrinking again. Feeling: two worlds side by side. Calm area: the sky above the courtyard, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "The room in orange light: the sun outside is low, and the long shadow of the fig tree stretches across the carpet right up to Amir's bare feet. Amir has not moved, his face lit blue-white by the screen. The birds in the window are gone. Feeling: quiet, a little sad, the day passing. Calm area: the orange-lit upper wall, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Amir hopping and wobbling on one leg towards the window, arms out for balance, face scrunched (pins and needles: drawn as a few small zigzag lines around his legs). Through the window, an orange evening sky. Feeling: comic, then a jolt of surprise. Calm area: the plain wall beside the window, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Amir flopped back on the sofa, arms folded, bottom lip out, cross and a little sad. Beside him on the cushion lies the remote. On the screen, the ring of five dots has appeared again; one has gone out. Feeling: stuck, grumpy. Calm area: the shadowed upper wall, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Close: Amir's hand holding the remote, thumb pressed down on the big round stop button (a plain square symbol, no letters). Behind it, the television screen has just gone dark; in the black glass, Amir's own reflection looks back at him. Feeling: a small, brave choice. Calm area: the dark screen area, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Amir standing in the middle of the quiet room, stretching up tall, arms high, fingers spread, toes wiggling on the carpet. Small quiet things around him: the kitchen doorway with a dripping tap, a bird on the windowsill, the dark television. Evening light. Feeling: waking up, relief. Calm area: the ceiling and upper wall, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Amir's bedroom: Amir on his knees, pulling a cardboard rocket out from under the bed. The rocket is made of a long tube and a cone, unpainted, with three card fins, one of them bent; a puff of dust. A roll of sticky tape on the floor. Feeling: remembering something you love. Calm area: the plain wall above the bed, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The courtyard in the last warm light: newspaper spread on the grass, a small pot of silver paint, two brushes. Amir paints the body of the rocket in long strokes; Mum kneels beside him painting the nose cone, smiling. The tomato plants and the fig tree behind them. Feeling: busy, together, proud. Calm area: the pale evening sky, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Dusk: the sky pink at the bottom and purple at the top. The silver rocket stands upright on the grass on its three fins. Amir stands beside it, one hand raised with all five fingers spread, ready to count down; Mum sits on the grass watching. Feeling: excitement, a ceremony. Calm area: the purple sky, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "The same courtyard a moment later: exactly above the tip of the silver rocket, the first star has appeared, small and bright. Amir points at it with his whole arm, mouth wide open; Mum has both hands over her mouth. Feeling: wonder. Calm area: the darkening sky on either side of the star, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Night, last picture of the book: Amir and Mum lie on their backs on the grass beside the silver rocket, looking up. The sky is deep blue and full of stars, more and more of them. Behind them the house, one warm window, and the dark living room window. Feeling: calm, happy, the day well spent. Calm area: the grass across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 383,
    "shots": [
      { "n": 1, "page": 1, "action": "10 s. Scene 1, the hot afternoon. Wide on the house in the summer glare, cicadas buzzing; the camera drifts slowly towards the half-closed curtains and slips through the gap into the cool room. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["cicadas", "a soft summer tune on a ukulele"], "lines": [] },
      { "n": 2, "page": 1, "action": "10 s. Amir on the sofa, laughing at the screen inside the screen: the cartoon cat in its space helmet bounces from star to star.", "sound": ["cartoon boings", "Amir's laugh"], "lines": ["f01"] },
      { "n": 3, "page": 1, "action": "8 s. The cartoon fills the frame for a moment: three big bounces, star to star, in flat bright shapes. Amir's feet bounce along on the cushion. No words.", "sound": ["boing, boing, boing", "a cartoon jingle"], "lines": [] },
      { "n": 4, "page": 1, "action": "8 s. Amir pops a grape into his mouth without looking; the ice clinks in his glass. No words.", "sound": ["ice clinking", "the jingle"], "lines": [] },
      { "n": 5, "page": 1, "action": "9 s. Cut to the bedroom: the camera slides under the bed and finds the unpainted cardboard rocket in the shadows.", "sound": ["the summer tune, very soft"], "lines": ["f02"] },
      { "n": 6, "page": 2, "action": "10 s. Back on the screen: the episode ends and a ring of five dots appears in the corner; the dots go out one by one with a soft blip each. The narrator speaks as the screen's voice.", "sound": ["blip", "blip", "blip"], "lines": ["f03"] },
      { "n": 7, "page": 2, "action": "6 s. Before the last two dots are gone, the next episode starts with its jingle. Close on Amir: he blinks once. No words.", "sound": ["the cartoon jingle starts again"], "lines": [] },
      { "n": 8, "page": 2, "action": "6 s. Amir shrugs and settles back into the cushion.", "sound": ["the jingle"], "lines": ["f04"] },
      { "n": 9, "page": 3, "action": "12 s. Montage of three quick dissolves: dots shrinking, a new episode, dots shrinking again; each time Amir has slid a little lower on the sofa.", "sound": ["blip, blip, blip", "the jingle, again and again"], "lines": ["f05"] },
      { "n": 10, "page": 3, "action": "8 s. Close details: the ice in his glass melts into water; the grape bowl is empty; one sock slides off. No words.", "sound": ["a tiny clink of melting ice"], "lines": [] },
      { "n": 11, "page": 4, "action": "10 s. Scene 2, outside. Mum in the alley's shared courtyard in her sun hat, watering the tomato pots; the fig tree above her twitters with small birds.", "sound": ["water from a watering can", "lots of small birds"], "lines": ["f06"] },
      { "n": 12, "page": 4, "action": "6 s. Inside, Amir waves a hand towards the window without turning his head.", "sound": ["the jingle"], "lines": ["f07"] },
      { "n": 13, "page": 4, "action": "6 s. On the screen the dots are already shrinking; the next episode begins. Outside, Mum shakes her head with a small smile and goes back to her tomatoes. No words.", "sound": ["blip, blip", "the jingle"], "lines": [] },
      { "n": 14, "page": 5, "action": "12 s. The key shot, in fast motion: Amir does not move at all while the light through the window turns from white to gold to orange, and the shadow of the fig tree crawls across the carpet to his feet. The cartoon jingle loops, a little slower each time. The line comes in the last seconds.", "sound": ["the jingle, slowing", "a clock-like tick under the music"], "lines": ["f08"] },
      { "n": 15, "page": 5, "action": "8 s. Outside the window: the birds leave the fig tree one by one and fly off into the orange sky. A breath. No words.", "sound": ["wings", "the music fades to almost nothing"], "lines": [] },
      { "n": 16, "page": 5, "action": "9 s. Close on Amir's face, lit blue-white by the screen, eyes wide and unblinking, while the orange glow creeps up one side of his face. No words.", "sound": ["the jingle, far away"], "lines": [] },
      { "n": 17, "page": 6, "action": "9 s. Scene 3, waking up. Amir tries to stand: his legs wobble like jelly and he hops in a comic circle, zigzag lines around his legs.", "sound": ["a wobbly slide whistle", "hop, hop, hop"], "lines": ["f09"] },
      { "n": 18, "page": 6, "action": "9 s. He reaches the window and stares at the orange sky.", "sound": ["a soft low chord"], "lines": ["f10"] },
      { "n": 19, "page": 6, "action": "8 s. A memory flash in warm sketchy lines: the rocket under the bed. Amir slaps his forehead.", "sound": ["a bright two-note sting"], "lines": ["f11"] },
      { "n": 20, "page": 7, "action": "9 s. Amir flops back on the sofa, arms folded, lip out.", "sound": ["a cushion whump", "a small sad tune on the ukulele"], "lines": ["f12"] },
      { "n": 21, "page": 7, "action": "8 s. The episode ends. Close on the ring of dots appearing on the screen again. The narrator speaks as the screen's voice.", "sound": ["blip", "blip"], "lines": ["f13"] },
      { "n": 22, "page": 8, "action": "6 s. Close on Amir's hand finding the remote; his thumb hovers over the stop button. The music thins to one ticking note. Real but gentle suspense. No words.", "sound": ["one ticking note"], "lines": [] },
      { "n": 23, "page": 8, "action": "5 s. Click. The dots vanish before they reach three.", "sound": ["a clear click"], "lines": ["f14"] },
      { "n": 24, "page": 8, "action": "10 s. The dark screen. In the black glass, Amir's reflection looks back at him. Total silence for three seconds, then a slow breath. No words.", "sound": ["silence", "a slow breath"], "lines": [] },
      { "n": 25, "page": 9, "action": "12 s. Small sounds return one by one, each with its own picture: the fridge humming, a bird on the windowsill, the kitchen tap going drip, drip.", "sound": ["fridge hum", "a bird", "drip, drip"], "lines": ["f15"] },
      { "n": 26, "page": 9, "action": "8 s. Amir stretches up tall, arms high, and wiggles his toes on the carpet.", "sound": ["a long happy stretch sound"], "lines": ["f16"] },
      { "n": 27, "page": 9, "action": "7 s. Amir pulls the curtains wide open: evening air and birdsong pour into the room. No words.", "sound": ["curtain rings sliding", "birdsong"], "lines": [] },
      { "n": 28, "page": 10, "action": "7 s. Scene 4, the rocket. Amir runs down the hallway, still a little wobbly, laughing at his own feet. No words.", "sound": ["running feet", "the summer tune returns, quicker"], "lines": [] },
      { "n": 29, "page": 10, "action": "10 s. In his room he pulls the rocket from under the bed and blows off the dust in a little cloud.", "sound": ["a scrape", "a puff of dust"], "lines": ["f17"] },
      { "n": 30, "page": 10, "action": "8 s. He straightens the bent fin and tapes it, then carries the rocket out in both arms, very carefully. No words.", "sound": ["tape pulled from a roll", "careful footsteps"], "lines": [] },
      { "n": 31, "page": 11, "action": "7 s. Scene 5, the courtyard. Mum looks up from the tomato pots, delighted.", "sound": ["evening birds"], "lines": ["f18"] },
      { "n": 32, "page": 11, "action": "12 s. Newspaper on the grass, the pot of silver paint. Amir paints the body in long strokes, then holds the second brush out to Mum.", "sound": ["brush strokes", "the tune"], "lines": ["f19", "f20"] },
      { "n": 33, "page": 11, "action": "9 s. Mum and Amir blow on the wet paint together; a drop of silver lands on Amir's nose and Mum laughs. No words.", "sound": ["blowing", "Mum's laugh"], "lines": [] },
      { "n": 34, "page": 11, "action": "8 s. The rocket shines silver in the last of the sun. Hold on it. No words.", "sound": ["a soft shimmer"], "lines": [] },
      { "n": 35, "page": 12, "action": "12 s. Scene 6, the launch. The sky turns pink, then purple. Amir stands the rocket up on its three fins and steps back.", "sound": ["crickets begin"], "lines": ["f21"] },
      { "n": 36, "page": 12, "action": "7 s. Mum gives two thumbs up from the grass; the crickets grow louder. No words.", "sound": ["crickets", "the tune, hopeful"], "lines": [] },
      { "n": 37, "page": 12, "action": "12 s. Amir's own countdown: he holds up five fingers and folds one down on each number, slowly, on a soft drum beat.", "sound": ["five soft drum beats"], "lines": ["f22"] },
      { "n": 38, "page": 13, "action": "8 s. On 'one', the first star appears exactly above the rocket's tip, with a single bright chime. Hold on it. No words.", "sound": ["one bright chime"], "lines": [] },
      { "n": 39, "page": 13, "action": "8 s. Amir points with his whole arm; Mum's hands fly to her mouth.", "sound": ["two gasps", "a warm rising chord"], "lines": ["f23"] },
      { "n": 40, "page": 14, "action": "12 s. Scene 7, under the stars. Amir and Mum lie on the grass beside the rocket, looking up.", "sound": ["crickets", "the tune, slow"], "lines": ["f24"] },
      { "n": 41, "page": 14, "action": "8 s. Mum laughs softly. Amir tries to count the new stars on his fingers and gives up, laughing too. No words.", "sound": ["soft laughter"], "lines": [] },
      { "n": 42, "page": 14, "action": "12 s. More stars come out, one after another, with no sound but the crickets.", "sound": ["crickets"], "lines": ["f25"] },
      { "n": 43, "page": 14, "action": "14 s. Closing image: the silver rocket on the dark grass under a sky full of stars, the house behind with one warm window. Nothing moves but a slow twinkle. Hold the still picture 6 s while the music ends, then stop. No countdown, no next episode, no autoplay.", "sound": ["the last notes of the tune", "crickets"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 25,
    "materials": ["small-box", "paper", "crayons", "sticky-tape"],
    "steps": [
      { "n": 1, "picture": "A child wraps a small square box (a tea box or a toy box, staples already removed) in plain paper and tapes the edges; a grown-up holds the box steady.", "loop": false },
      { "n": 2, "picture": "The child draws on the paper-covered box: one side shows a ball, and around it, as small pictures, the other sides: a kite, a book, building blocks, a skipping rope and a paintbrush.", "loop": false },
      { "n": 3, "picture": "A television showing the ring of dots at the end of a show; the child, not the grown-up, holds the remote and presses the stop button.", "loop": false },
      { "n": 4, "picture": "The child rolls the cube across the floor; it tumbles, and the child points, guessing which picture will land on top.", "loop": true },
      { "n": 5, "picture": "The cube shows the building-blocks side on top; the child builds a tall tower of blocks while the grown-up watches.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,ze=`{
  "id": "c10",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Many birds fly far between their summer and winter homes, and why: white storks ride rising warm air over land, by day, to where there is food in winter.",
  "cast": ["c10-sari", "c10-nabil"],
  "pages": [
    {
      "n": 1,
      "art": "Late summer in a cool northern country: green fields, a marsh with reeds, a village rooftop with a big round stork nest of sticks. On the nest stands Long-Legs, a young white stork (white body, black wing feathers, long red legs and a long red beak, a little scruffy, the beak still slightly darker than an adult's). In the pale sky above the fields, a great loose circle of storks, drawn as one stork silhouette repeated in a turning ring. Feeling: the end of summer, something about to begin. Calm area: the pale sky across the top, above the circling ring.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "On the edge of a field, Long-Legs stands beside a big stork (taller, neater feathers, a bright red beak, calm eyes), looking up at her. The big stork has her beak pointed up as she clatters it. Behind them, the marsh is still and grey; a few dry reeds. Feeling: a question, a gentle answer. Calm area: the grey sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Long-Legs just above the field, flapping hard, feathers ruffled, a few little motion lines; he is barely off the ground and his legs dangle. The big stork stands below on the grass, watching, head tilted. Feeling: effort, comic frustration. Calm area: the empty sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Early morning: a line of storks standing still on a field and on a fence, waiting. The low sun has just cleared the hills and lights the ground gold. Above the brightest patch of field, the rising warm air is shown as a few faint, wavy, transparent stripes curling upward in a tall column, like heat shimmer made visible. Feeling: patience, a secret about to be shown. Calm area: the sky across the top, beside the shimmer.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Inside the invisible tower: the big stork and Long-Legs circling upward with wings spread wide and still, the faint wavy stripes of warm air turning around them; below, the fields grow smaller. Long-Legs' eyes are wide with delight. Feeling: lift, joy, wonder. Calm area: the open sky at the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "A wide view across the sky: on the left, a tall spiral of storks (one silhouette repeated, turning); from its top, a long line of storks gliding down and away to the right, necks stretched forward, towards a second spiral far away. The land below in flat bands of green and brown. Feeling: the rhythm of the journey: up, glide, up. Calm area: the plain sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "The flock at the edge of the land: below them a curving shore, and beyond it a wide, flat, blue sea in layered bands reaching to the horizon, with no birds over it. Long-Legs leans towards the sea; the big stork turns along the shore, and the flock bends after her. Feeling: a wise choice. Calm area: the sky above the sea, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Evening: storks resting in a field and on a tall bare tree, many standing on one leg with their beaks tucked down on their chests. Long-Legs on a low branch, eyes half closed. The sky deep blue with the first stars. Feeling: rest, safety, a long day done. Calm area: the night sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "A tall picture of the land below changing, seen from above in horizontal bands from top to bottom: dark green forest with a river, then brown rolling hills, then pale dry fields and a few small white houses. A short line of storks gliding across the middle. Feeling: distance, days passing. Calm area: a plain band of pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "A green valley between brown hills, its floor a patchwork of rectangular fishponds shining silver and blue, with green fields between them. A great white spiral of storks (one silhouette repeated) is coming down into the valley; many already stand at the edges of the ponds. Feeling: arrival, plenty. Calm area: the sky above the hills, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "On a dry grassy hill above the valley, in the shade of a small tree, a boy (Sari, unnamed) kneels with binoculars to his eyes; his grandfather (Jiddo Nabil, unnamed) sits beside him on a folding stool with a notebook open on his knee, drawing tally marks (four upright lines and one across, no digits). Below them, the valley of ponds and storks. Afternoon light. Feeling: excitement, sharing. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Split picture: on the left, close on the notebook page filling up with rows of tally gates (four lines and one across), the boy's pencil moving. On the right, down by a pond, Long-Legs standing on one leg, looking up towards the hill; the boy, small on the hilltop, lowers his binoculars and waves. Feeling: a meeting without words. Calm area: the sky above the hill, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Morning in the valley: the ponds pale and misty, then sun on the field. Long-Legs, first, wings spread, rising in a turn; behind and below him the other storks lift into the same spiral. The faint wavy stripes of warm air turn around them. Feeling: confidence, he knows the way now. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Last picture of the book: the boy and his grandfather on the hill, seen from behind, looking up at a slow white spiral of storks drifting away to the south in the morning sky. The boy holds his open notebook against his chest; on the open page is his own small drawing of a stork. Feeling: goodbye and hope. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 377,
    "shots": [
      { "n": 1, "page": 1, "action": "12 s. Scene 1, the north. Wide on green fields and a marsh in cool late-summer light; a village roof with a big stick nest. The camera drifts slowly towards the nest. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["wind in reeds", "a slow, airy tune on a wooden flute"], "lines": [] },
      { "n": 2, "page": 1, "action": "10 s. Long-Legs on the nest, stretching his long legs, wobbling, then standing proud.", "sound": ["a soft beak clatter"], "lines": ["f01", "f02"] },
      { "n": 3, "page": 1, "action": "10 s. He looks up: a great ring of storks circles over the fields (one silhouette repeated in a turning ring), clattering their beaks.", "sound": ["many beaks clattering, like soft wooden rattles"], "lines": [] },
      { "n": 4, "page": 1, "action": "8 s. The ring of storks passes over the nest; its shadow slides over the roof. Long-Legs ducks, then looks up again, curious. No words.", "sound": ["wings passing overhead"], "lines": [] },
      { "n": 5, "page": 2, "action": "9 s. On the edge of the field, Long-Legs stands beside the big stork and looks up at her.", "sound": ["cool wind"], "lines": ["f03"] },
      { "n": 6, "page": 2, "action": "11 s. The big stork lifts her beak and clatters, then answers. The camera looks past her at the still marsh and the dry reeds.", "sound": ["a beak clatter", "the tune, low"], "lines": ["f04"] },
      { "n": 7, "page": 3, "action": "8 s. Long-Legs flaps as hard as he can: up a little, down again, up a little. Comic, no words.", "sound": ["frantic flapping", "a wobbly bassoon note"], "lines": [] },
      { "n": 8, "page": 3, "action": "7 s. He lands in a heap, puffing.", "sound": ["a soft thump", "puffing"], "lines": ["f05"] },
      { "n": 9, "page": 3, "action": "7 s. The big stork tilts her head and looks at the sky.", "sound": ["a gentle chord"], "lines": ["f06"] },
      { "n": 10, "page": 4, "action": "10 s. Scene 2, the warm air. Dawn: storks stand still on the cold field and on a fence, waiting. Nobody moves. A breath, no words.", "sound": ["morning birds", "silence between notes"], "lines": [] },
      { "n": 11, "page": 4, "action": "12 s. The sun clears the hills and lights the ground gold. Above the brightest patch, faint wavy stripes appear and begin to turn and rise in a tall, slow column: the warm air made visible.", "sound": ["a soft rising shimmer", "the flute climbing"], "lines": ["f07"] },
      { "n": 12, "page": 5, "action": "6 s. The big stork opens her wings.", "sound": ["a whoosh of wings"], "lines": ["f08"] },
      { "n": 13, "page": 5, "action": "12 s. The big stork steps into the column and is carried up in slow circles without one flap; Long-Legs follows, wings wide and still, and rises too. The camera turns with them as the fields shrink below.", "sound": ["wind rushing softly", "the tune swells, turning like a waltz"], "lines": ["f09"] },
      { "n": 14, "page": 5, "action": "8 s. Close on Long-Legs' face in the turning air: eyes wide, delighted. No words.", "sound": ["a happy trill in the flute"], "lines": [] },
      { "n": 15, "page": 6, "action": "12 s. At the top of the tower, the storks are tiny specks. They stretch out their necks and glide south in a long, slanting line, down and down, towards the next turning tower far away.", "sound": ["a long gliding note"], "lines": ["f10"] },
      { "n": 16, "page": 6, "action": "10 s. Rhythm of the journey in one smooth move: circle up, glide down, circle up again, the flock drawn as one repeated silhouette. No words.", "sound": ["the waltz tune, up and down"], "lines": [] },
      { "n": 17, "page": 7, "action": "9 s. Scene 3, the sea. The land ends in a curving shore; beyond it, a flat blue sea in layered bands, all the way to the sky. No birds over it.", "sound": ["far-off waves", "gulls"], "lines": [] },
      { "n": 18, "page": 7, "action": "6 s. Long-Legs tilts towards the sea, eager.", "sound": ["a bright little note"], "lines": ["f11"] },
      { "n": 19, "page": 7, "action": "9 s. Over the water the warm-air stripes are missing: the air lies flat and still. The big stork turns along the shore and answers.", "sound": ["the tune, calm and sure"], "lines": ["f12"] },
      { "n": 20, "page": 7, "action": "8 s. The whole flock bends after her and follows the coastline, a long white curve. No words.", "sound": ["wings", "waves"], "lines": [] },
      { "n": 21, "page": 8, "action": "10 s. Scene 4, evening. The air cools, the warm towers fade, and the storks come down to a field and a tall bare tree.", "sound": ["wings settling", "crickets"], "lines": ["f13"] },
      { "n": 22, "page": 8, "action": "10 s. Storks on one leg, beaks tucked down; Long-Legs on a low branch, eyes closing. The first stars come out. A breath, no words.", "sound": ["crickets", "a soft lullaby phrase on the flute"], "lines": [] },
      { "n": 23, "page": 9, "action": "12 s. Scene 5, the journey. Seen from above, the land slides by beneath the flying flock in flat bands: dark forest and a river, then brown hills, then dry fields and small white houses. Day, night, day again in quick soft fades.", "sound": ["the journey tune, steady"], "lines": ["f14"] },
      { "n": 24, "page": 9, "action": "8 s. Long-Legs glides easily now, no puffing, steady among the others. No words.", "sound": ["wind"], "lines": [] },
      { "n": 25, "page": 10, "action": "10 s. Scene 6, the valley. A green valley full of shining ponds opens below. The big stork calls.", "sound": ["a beak clatter", "a bright chord"], "lines": ["f15"] },
      { "n": 26, "page": 10, "action": "12 s. A great white spiral of storks pours down into the valley, turning, landing at the edges of the ponds; the camera follows Long-Legs down to the water.", "sound": ["hundreds of wings", "splashes", "beaks clattering"], "lines": ["f16"] },
      { "n": 27, "page": 10, "action": "8 s. Storks walk in the shallow edges and eat. Long-Legs looks around at so many storks. No words.", "sound": ["water", "frogs"], "lines": [] },
      { "n": 28, "page": 10, "action": "8 s. Evening in the valley: the ponds turn pink, and storks stand in long rows along the banks. A breath. No words.", "sound": ["frogs", "crickets"], "lines": [] },
      { "n": 29, "page": 11, "action": "9 s. Scene 7, the hill. Up on a dry hill, a boy lies on his tummy with binoculars; his grandfather sits on a folding stool with a notebook.", "sound": ["grasshoppers", "a new, warm theme on guitar"], "lines": ["f17"] },
      { "n": 30, "page": 11, "action": "10 s. The grandfather draws four upright lines and one across them in the notebook, slowly, then hands him the pencil.", "sound": ["pencil scratches"], "lines": ["f18"] },
      { "n": 31, "page": 12, "action": "11 s. The boy counts and draws, counts and draws; rows of little gates fill the page. She counts on the beat.", "sound": ["pencil strokes in a rhythm", "five beats and a chime, again"], "lines": ["f19"] },
      { "n": 32, "page": 12, "action": "9 s. Through the binoculars (a circle view): one young stork by a pond, standing on one leg, looking straight up at the hill.", "sound": ["a single soft note"], "lines": ["f20"] },
      { "n": 33, "page": 12, "action": "8 s. She lowers the binoculars and waves. Far below, Long-Legs tilts his head. No words.", "sound": ["the warm theme, tender"], "lines": [] },
      { "n": 34, "page": 13, "action": "9 s. Scene 8, morning. Mist on the ponds; the storks wait. The sun warms the field and the faint stripes start to turn.", "sound": ["morning birds", "the shimmer"], "lines": ["f21"] },
      { "n": 35, "page": 13, "action": "8 s. Long-Legs opens his wings first and steps into the warm air.", "sound": ["one whoosh"], "lines": ["f22"] },
      { "n": 36, "page": 13, "action": "12 s. He circles up, and the others rise behind him into the same turning tower, round and round, up and up. The camera turns with them.", "sound": ["the waltz tune returns, full"], "lines": ["f23"] },
      { "n": 37, "page": 13, "action": "8 s. The turning tower of storks leans and drifts south; below, the ponds and the hill grow small. No words.", "sound": ["the waltz, drifting away"], "lines": [] },
      { "n": 38, "page": 14, "action": "9 s. On the hill, the boy and his grandfather watch the slow white tower drift south.", "sound": ["the warm theme and the waltz together"], "lines": ["f24", "f25"] },
      { "n": 39, "page": 14, "action": "8 s. The boy draws one more stork in his notebook, smiling.", "sound": ["pencil"], "lines": ["f26"] },
      { "n": 40, "page": 14, "action": "14 s. Closing image: an empty, bright morning sky with one last faint spiral far to the south, and the valley of shining ponds below. Nothing moves but the light. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the flute", "wind"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 20,
    "materials": ["paper", "pencil"],
    "steps": [
      { "n": 1, "picture": "A child and a grown-up sit on a blanket in the shade of a tree in the early evening, both in sun hats, a water bottle beside them. The child draws three columns on a sheet of paper, with a small, a medium and a big bird drawn at the top of each.", "loop": false },
      { "n": 2, "picture": "The child looks up and points at a bird flying across the sky; the grown-up looks where the child points.", "loop": true },
      { "n": 3, "picture": "Close on the paper: the child draws one more tally line in the 'big bird' column; earlier marks are grouped as four upright lines with a fifth line across.", "loop": true },
      { "n": 4, "picture": "The child counts the tally gates in one column, a finger on each gate, lips moving.", "loop": false },
      { "n": 5, "picture": "The child circles the column with the most gates and grins; the grown-up holds up a thumb.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list, outdoors) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,Be=`{
  "id": "c11",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Read a clock to the hour and the half hour.",
  "cast": ["c11-amir", "c11-nabil", "c11-maya"],
  "pages": [
    {
      "n": 1,
      "art": "A sunny city square in spring: pale stone paving, a round fountain in the middle, a bakery with a striped awning, flower boxes with red geraniums, and on one side a tall stone clock tower with a big round white clock face carrying twelve black marks and two black hands (no numerals, no words; the hands show twenty to five, a time the text does not name). Amir, in the foreground, runs in with his shoelace undone, too late: the football game is over and two children are walking away with the ball. Amir looks up at the clock, puzzled. Feeling: comic frustration. Calm area: the blue sky across the top, beside the tower.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "The arched wooden door at the foot of the clock tower stands open. Jiddo, the clock keeper, in a waistcoat and flat cap, with a ring of big keys on his belt, holds out his hand to Amir. Amir looks up at the tower, eyes wide. Feeling: an invitation, a secret place opening. Calm area: the stone wall of the tower above the door, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "A narrow spiral stone staircase seen from below, winding up; small slit windows let in stripes of sky. Jiddo climbs steadily ahead with one hand on the rope rail; Amir follows, a step behind, counting on his fingers. Feeling: adventure, a long climb. Calm area: the plain curved wall at the top of the picture.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "The clock room at the top: a small room with a wooden floor. In the middle, three or four big brass gear wheels on a simple frame, their teeth meshing, one turning the next (simple shapes, no fine detail). One whole wall is the back of the giant clock face: round, pale, lit from outside by the sun, the twelve marks glowing through it as dark shadows. Amir stands still, mouth open; Jiddo smiles beside him. Feeling: wonder, like standing inside a heart. Calm area: the dim upper part of the room, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Jiddo winding the clock with a big iron crank handle fitted into the frame, leaning into it, cheeks pink. On a small workbench nearby lies an old wooden practice clock face with twelve marks and two movable hands, one short and one long. Amir is already reaching for it. Feeling: work, then a lesson about to start. Calm area: the upper wall, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Close: Jiddo and Amir bent over the wooden practice clock on the workbench. The long hand points straight up; the short hand points at the third mark after the top (three o'clock). Jiddo's finger rests on the short hand; Amir's finger traces the marks. Feeling: careful learning. Calm area: the plain workbench wood across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "The same practice clock, now with the long hand pointing straight down and the short hand halfway between the third and fourth marks (half past three). A curved dotted arrow shows the long hand's half-turn from top to bottom. Amir, eyes closed, sways a little as if singing to himself; Jiddo nods. Feeling: it clicks. Calm area: the plain upper wall of the clock room, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Three small scenes of Amir practising, in one picture like a strip: at the breakfast table pointing at a round kitchen clock; at his bedroom window looking at the tower clock far away; at Jiddo's kitchen table, pointing at a clock showing ten o'clock (long hand up, short hand at the tenth mark), mouth open in a shout, while Jiddo raises one eyebrow. Feeling: effort, a funny mistake, practice. Calm area: a plain band of wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The square in the late morning: Maya (ponytail, round red glasses, plum pinafore) runs up to Amir with one hand hiding something behind her back, the other hand pointing at the fountain. Amir stands by the fountain's stone edge, swallowing. The tower clock in the background shows a little after eleven. Feeling: a promise, a little nerves. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "In front of the bakery, Amir kneels on the paving with a few glass marbles in a chalk circle. He has just looked up: the tower clock in the background clearly shows half past three (long hand straight down, short hand halfway between the third and fourth marks). His hand is frozen mid-flick. Feeling: remembering just in time. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Amir walking across the square towards the fountain, hands in his pockets, marbles bulging in one pocket. Pigeons strut out of his way. The fountain splashes in flat layered arcs of water. The clock shows a little after half past three. Feeling: calm, purposeful. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Amir sitting on the stone edge of the fountain, chin in his hands, staring up at the tower clock: the long hand is nearly straight up, just before four. Two pigeons sit beside him. Feeling: waiting, a little suspense. Calm area: the sky beside the tower, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Four o'clock exactly on the tower clock (long hand straight up, short hand at the fourth mark). Sound shown only as a few big curved lines rippling out from the tower, no letters. A burst of pigeons flies up from the square. Round the corner of the bakery, Maya comes running, cheeks red, waving. Amir stands up on the fountain edge, grinning. Feeling: triumph, joy. Calm area: the sky across the top, above the pigeons.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Last picture of the book: Maya holds up a red and yellow paper windmill on a stick that spins in the breeze; Amir laughs. High up, in the small window under the tower clock (still showing just after four), Jiddo leans out and waves; Amir waves back. Warm afternoon light over the whole square. Feeling: pride, friendship, time on his side. Calm area: the stone paving across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 372,
    "shots": [
      { "n": 1, "page": 1, "action": "12 s. Scene 1, the square. Wide on the spring square: fountain, bakery, the tall clock tower with its twelve-mark face (no numerals anywhere, in any shot). The hands sweep in fast motion while people cross the square; then they slow to normal. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["a ticking beat", "a light, bouncy tune on pizzicato strings", "the fountain"], "lines": [] },
      { "n": 2, "page": 1, "action": "9 s. Amir runs into the square, shoelace flapping; the football game has just ended, the last two children walk off with the ball.", "sound": ["running feet", "a ball bouncing away"], "lines": ["f01"] },
      { "n": 3, "page": 1, "action": "11 s. Quick comic montage: Amir arriving at Jiddo's table as the plates are cleared; Amir arriving at a party just as the last crumb of cake is eaten.", "sound": ["a plate clink", "a deflating trombone"], "lines": ["f02"] },
      { "n": 4, "page": 1, "action": "8 s. Amir stands in the square and squints up at the clock face. Push in slowly on the face.", "sound": ["tick, tock"], "lines": ["f03"] },
      { "n": 5, "page": 1, "action": "8 s. Amir tilts his head one way, then the other, as if the clock might make more sense sideways. No words.", "sound": ["a puzzled plucked note, twice"], "lines": [] },
      { "n": 6, "page": 2, "action": "9 s. Scene 2, the tower. The old wooden door creaks open; Jiddo, keys jingling, holds out his hand.", "sound": ["a creaking door", "keys jingling"], "lines": ["f04"] },
      { "n": 7, "page": 3, "action": "12 s. The spiral stairs: the camera climbs with them, round and round; stripes of light flick past from the slit windows. Amir counts on his fingers, loses count, starts again.", "sound": ["footsteps echoing on stone", "the tune climbing note by note"], "lines": ["f05"] },
      { "n": 8, "page": 4, "action": "8 s. They step into the clock room. The ticking is suddenly loud and close. Hold on Amir's face. No words.", "sound": ["a big, slow tick... tock"], "lines": [] },
      { "n": 9, "page": 4, "action": "12 s. The few big wheels turn slowly, each one pushing the next; then the camera turns to the back of the giant face, glowing with sun, the twelve marks dark against it.", "sound": ["deep ticking", "a soft hum of the gears"], "lines": ["f06"] },
      { "n": 10, "page": 4, "action": "8 s. Amir steps up to the glowing face and lays his palm flat on it; the ticking runs through his hand. No words.", "sound": ["a deep tick, felt more than heard"], "lines": [] },
      { "n": 11, "page": 5, "action": "10 s. Jiddo fits the big iron handle and winds, and winds; the wheels speed up a little, then settle. Comic puffing. No words.", "sound": ["a ratchet clicking", "Jiddo puffing"], "lines": [] },
      { "n": 12, "page": 5, "action": "7 s. Jiddo wipes his hands and brings the wooden practice clock to the workbench.", "sound": ["wood set down on wood"], "lines": [] },
      { "n": 13, "page": 6, "action": "10 s. Scene 3, the lesson. Close on the practice clock: Jiddo's finger moves the short hand from mark to mark.", "sound": ["one soft click per mark"], "lines": ["f07"] },
      { "n": 14, "page": 6, "action": "10 s. He sets the long hand straight up and the short hand on the third mark. A small chime.", "sound": ["a bright chime"], "lines": ["f08"] },
      { "n": 15, "page": 7, "action": "12 s. Jiddo turns the long hand half a turn, from top to bottom; the short hand creeps halfway towards the fourth mark. A dotted arc traces the path.", "sound": ["a slow whirr", "a lower chime"], "lines": ["f09"] },
      { "n": 16, "page": 7, "action": "9 s. Amir closes his eyes and sings the rule to himself, swaying; Jiddo taps the beat on the bench.", "sound": ["two taps per line"], "lines": ["f10"] },
      { "n": 17, "page": 7, "action": "9 s. Amir moves the hands himself: straight up, straight down, straight up again; Jiddo claps once. No words.", "sound": ["click", "click", "a single clap"], "lines": [] },
      { "n": 18, "page": 8, "action": "10 s. Scene 4, practice. A morning at the breakfast table: Amir points at the kitchen clock, mouth full of bread. Then at his window, he squints at the tower clock far away. No words.", "sound": ["the bouncy tune", "a spoon in a bowl"], "lines": [] },
      { "n": 19, "page": 8, "action": "7 s. At Jiddo's kitchen table, Amir points at the clock (long hand up, short hand on the tenth mark) and shouts.", "sound": ["a proud trumpet note"], "lines": ["f11"] },
      { "n": 20, "page": 8, "action": "7 s. Jiddo raises one eyebrow, very slowly.", "sound": ["a questioning plucked note"], "lines": ["f12"] },
      { "n": 21, "page": 8, "action": "8 s. Amir looks again, then slaps his forehead and laughs; Jiddo laughs too.", "sound": ["laughter"], "lines": ["f13"] },
      { "n": 22, "page": 8, "action": "9 s. Evening at Amir's window: the tower clock glows across the rooftops; Amir points and whispers the rule to himself. No words.", "sound": ["evening birds", "a soft tick"], "lines": [] },
      { "n": 23, "page": 9, "action": "11 s. Scene 5, the promise. In the square, Maya runs up, one hand hidden behind her back.", "sound": ["running feet", "the fountain"], "lines": ["f14"] },
      { "n": 24, "page": 9, "action": "8 s. Amir gulps, looks up at the tower, and squares his shoulders.", "sound": ["one deep tick"], "lines": ["f15"] },
      { "n": 25, "page": 10, "action": "11 s. Scene 6, the afternoon. In front of the bakery, Amir plays marbles in a chalk circle.", "sound": ["glass marbles clicking", "a rolling sound"], "lines": ["f16"] },
      { "n": 26, "page": 10, "action": "6 s. Mid-flick, he stops. Slowly he looks up at the tower. No words.", "sound": ["the music stops"], "lines": [] },
      { "n": 27, "page": 10, "action": "9 s. The clock face, close: long hand straight down, short hand halfway between the third and fourth marks. Amir works it out.", "sound": ["tick, tock"], "lines": ["f17", "f18"] },
      { "n": 28, "page": 11, "action": "10 s. Amir scoops up his marbles, puts them in his pocket and walks across the square; pigeons strut out of his way. No words.", "sound": ["marbles clinking in a pocket", "pigeons cooing"], "lines": [] },
      { "n": 29, "page": 11, "action": "9 s. He sits on the edge of the fountain. The water arcs in flat layered bands.", "sound": ["the fountain", "a calm version of the tune"], "lines": ["f19"] },
      { "n": 30, "page": 11, "action": "8 s. Life of the square while he waits: a breeze ruffles the water, the bakery door jingles, a child chases a pigeon. No words.", "sound": ["a shop bell", "the fountain", "children's voices far off"], "lines": [] },
      { "n": 31, "page": 12, "action": "12 s. Waiting, in a few gentle dissolves: the long hand climbs; Amir's chin rests on his hands; a pigeon sits down beside him; the hand climbs higher. Real but gentle suspense.", "sound": ["ticking, slowly getting louder"], "lines": ["f20"] },
      { "n": 32, "page": 12, "action": "6 s. Close on the long hand, one breath from the top. Silence for a moment. No words.", "sound": ["silence", "one tick"], "lines": [] },
      { "n": 33, "page": 13, "action": "12 s. The long hand reaches the top. The clock strikes four: four deep bongs, each with sound rings rippling out from the tower, and a burst of pigeons flying up.", "sound": ["bong", "bong", "bong", "bong", "pigeons' wings"], "lines": [] },
      { "n": 34, "page": 13, "action": "8 s. On the last bong, Maya comes running round the corner of the bakery, puffing and waving.", "sound": ["running feet", "the tune bursts back in"], "lines": ["f21"] },
      { "n": 35, "page": 14, "action": "9 s. She pulls the red and yellow paper windmill from behind her back; it spins in the breeze.", "sound": ["a whirring paper windmill", "a delighted chord"], "lines": ["f22"] },
      { "n": 36, "page": 14, "action": "8 s. Maya hands Amir the windmill; he holds it up and they both blow on it, laughing, and it whirls. No words.", "sound": ["blowing", "the paper windmill whirring"], "lines": [] },
      { "n": 37, "page": 14, "action": "9 s. Amir looks up at the clock and says it, proud and quiet.", "sound": ["a warm tick"], "lines": ["f23"] },
      { "n": 38, "page": 14, "action": "8 s. High in the little window under the clock, Jiddo leans out and waves; Amir and Maya wave back. No words.", "sound": ["the tune, warm"], "lines": [] },
      { "n": 39, "page": 14, "action": "10 s. The two friends run off across the square with the windmill spinning.", "sound": ["laughing", "running feet"], "lines": ["f24"] },
      { "n": 40, "page": 14, "action": "13 s. Closing image: the clock tower against the spring sky, the face showing just after four, the square quiet, the fountain glittering. Nothing moves but the long hand, very slowly. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the tune", "one soft tick"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 20,
    "materials": ["timer-or-phone", "paper", "pencil"],
    "steps": [
      { "n": 1, "picture": "A child sits cross-legged with eyes closed; a grown-up beside them holds a kitchen timer showing only a ring (no digits) and has just pressed start.", "loop": false },
      { "n": 2, "picture": "The child opens their eyes and says 'now'; the grown-up shows the timer ring. On paper, a line with a small rabbit at one end (too early) and a small tortoise at the other end (too late); the child draws a dot on it.", "loop": false },
      { "n": 3, "picture": "The child tries again with eyes closed, lips moving, tapping one finger slowly on their knee as they count.", "loop": false },
      { "n": 4, "picture": "The child hops on one foot in a clear space while the grown-up holds the timer; on the floor, a paper with tally marks for the hops.", "loop": true },
      { "n": 5, "picture": "The child counts on their fingers, naming fruit (a little thought bubble shows an orange, a banana, grapes, a fig); the grown-up holds the timer and smiles.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,Ve=`{
  "id": "c12",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Enjoy reading aloud to someone, taking turns with the words and the pictures.",
  "cast": ["c12-sari", "c12-lulu", "c12-hala", "c12-nurse", "c12-boy"],
  "pages": [
    {
      "n": 1,
      "art": "A bright children's ward in a city hospital on an autumn afternoon: two beds with pale green covers, a big window with a few raindrops on the glass and a grey sky with soft light. In the near bed sits Sari's little sister Lulu, about four, curly bunches, one leg in a big white cast resting on a pillow, arms folded, bottom lip out. Sari, seven, stands by the bed with something hidden behind his back. In the far bed, a boy of about seven with a bandaged arm lies with his eyes shut. Feeling: grumpy, a little dull, a surprise coming. Calm area: the pale wall above the beds, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Sari sits on the edge of the bed and holds up a picture book with a plain cover: a small green tortoise on a round hill (no title, no letters). His sister rolls her eyes up at the ceiling but her eyes slide towards the cover. Feeling: hopeful brother, pretend-bored sister. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Close: the open book on Sari's knees. The text on the inner page is drawn as neat grey lines (no real letters). Sari's finger rests under the first line; his lips are moving, his face serious. His sister wriggles against her pillow, impatient. Feeling: effort and impatience. Calm area: the plain bedcover across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Sari stuck: his finger has stopped under one very long grey line-word, his forehead wrinkled, the tip of his tongue showing in concentration. The facing page of the inner book shows a picture of the tortoise at the top of a hill, tipping forward. Feeling: stuck, a tense pause. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "The sister sitting bolt upright, both arms flung up, mouth wide (shouting the word). Sari has snapped the book shut on his lap, cheeks red, frowning at her. Now two cross faces. Feeling: a quarrel, comic but real. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "A quiet moment: Sari and his sister each look away, he at the closed book on his knees, she at the cast on her leg. Through the open door behind them, a nurse pushes a trolley past along the corridor. The light from the window is softer. Feeling: sulky silence, then a small softening. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "The book open again between them. The inner picture (big, clear, simple shapes): the tortoise rolling head over heels down a green hill, a rabbit laughing, a small bird flapping away in surprise. Sari points at the picture and looks at his sister; she is considering, one eyebrow up. Feeling: an idea. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Taking turns: Sari's finger under a grey line of text on the left page; his sister's finger on the laughing rabbit on the right page, her face lit up as she talks. The rabbit in the picture has fallen on its back laughing; a bird has dropped a worm. Feeling: teamwork, delight. Calm area: the bedcover across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The boy in the next bed, bandaged arm in a sling, has one eye open and is sitting halfway up, peeking over at the book. Sari, noticing, turns the book a little so he can see. Feeling: curiosity, the circle opening. Calm area: the wall between the beds, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "The inner picture fills half the spread: the tortoise climbing out of a round pond with a surprised frog sitting on his head. On the other half, the boy in the next bed laughing with his head thrown back; in the doorway, Mama has come back carrying a jug of water, smiling, about to sit down. Feeling: laughter spreading. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "The nurse, in a light blue uniform with a clipboard, stands at the foot of the bed checking the cast; her head is turned towards the book, listening, a smile starting. Sari keeps reading, finger under the words; Mama sits in the chair by the bed. Feeling: the room slowing down to listen. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Sari, very concentrated, finger under another long grey word; his sister has both hands clapped over her own mouth so as not to shout, eyes sparkling. The boy in the next bed and Mama lean in. Feeling: suspense, then triumph. Calm area: the wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "The inner book's last picture, large: all the animals having a party on top of the hill under paper lanterns, the little tortoise in the middle, a snail at the very edge. Behind the real bed, the window has turned deep blue, and small yellow city lights dot the dark. Feeling: celebration, evening coming. Calm area: the dark sky in the window across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Last picture of the book: evening on the ward, a warm lamp over the bed. Sari sits on the bed with the closed book; his sister beams beside him; around the bed sit three listeners: the boy from the next bed (holding out his own book), Mama, and the nurse on a stool with her clipboard on her knee. Everybody is smiling. Feeling: warmth, togetherness. Calm area: the darker wall above the lamp, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 365,
    "shots": [
      { "n": 1, "page": 1, "action": "12 s. Scene 1, the ward. Outside, a city hospital on a grey autumn afternoon, a little rain on the windows; the camera drifts in through a window to the children's ward. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["soft rain", "a gentle tune on a celesta", "a distant hospital hum"], "lines": [] },
      { "n": 2, "page": 1, "action": "9 s. The little sister in bed, cast on a pillow, arms folded, glaring at the ceiling.", "sound": ["a big sigh"], "lines": ["f01"] },
      { "n": 3, "page": 1, "action": "7 s. He kicks his good foot under the blanket.", "sound": ["a grumpy grunt"], "lines": ["f02"] },
      { "n": 4, "page": 2, "action": "9 s. Sari steps in from behind the bed and swings the tortoise book out from behind his back.", "sound": ["a bright little chime"], "lines": ["f03"] },
      { "n": 5, "page": 2, "action": "7 s. He groans and turns his head away, but his eyes slide back to the cover. Comic, no words.", "sound": ["a groan", "one plucked note"], "lines": [] },
      { "n": 6, "page": 2, "action": "8 s. Sari sits on the edge of the bed, smooths the cover and opens the book on his knees like something precious. No words.", "sound": ["the bed creaks", "a soft page sound"], "lines": [] },
      { "n": 7, "page": 3, "action": "7 s. Scene 2, reading. Sari takes a deep breath before the first word; his sister rolls her eyes. No words.", "sound": ["a deep breath"], "lines": [] },
      { "n": 8, "page": 3, "action": "11 s. Close on the open book: Sari's finger moves under the grey lines of text, one word at a time, very slowly.", "sound": ["the page turning", "a slow, careful tune"], "lines": ["f04"] },
      { "n": 9, "page": 3, "action": "6 s. The sister wriggles and drums her fingers on the blanket.", "sound": ["finger drumming"], "lines": ["f05"] },
      { "n": 10, "page": 4, "action": "9 s. Sari reads on; his finger stops under one very long word. He frowns, tongue between his teeth.", "sound": ["the tune stops on a held note"], "lines": ["f06"] },
      { "n": 11, "page": 4, "action": "6 s. Silence. The long word sits on the page. Hold on Sari's stuck face. No words.", "sound": ["a clock ticking in the corridor"], "lines": [] },
      { "n": 12, "page": 5, "action": "7 s. The sister bursts out with the word, arms flung up.", "sound": ["a cymbal crash, comic"], "lines": ["f07"] },
      { "n": 13, "page": 5, "action": "8 s. Sari slams the book shut, cheeks red.", "sound": ["a book snapping shut"], "lines": ["f08"] },
      { "n": 14, "page": 5, "action": "8 s. Two cross faces, turned away from each other, side by side on the bed.", "sound": ["two low grumbling notes"], "lines": ["f09"] },
      { "n": 15, "page": 6, "action": "12 s. A long quiet moment: a trolley rattles past in the corridor; rain on the window; Sari looks at the book, his sister at her cast. A breathing moment, no words.", "sound": ["a trolley rattling past", "rain"], "lines": [] },
      { "n": 16, "page": 6, "action": "8 s. The sister speaks to her cast, very quietly.", "sound": ["the celesta, soft"], "lines": ["f10"] },
      { "n": 17, "page": 7, "action": "8 s. Sari opens the book again, slowly; the picture of the tortoise rolling down the hill.", "sound": ["a page turning"], "lines": ["f11"] },
      { "n": 18, "page": 7, "action": "6 s. The sister raises one eyebrow, thinks, and nods once.", "sound": ["a hopeful note"], "lines": ["f12"] },
      { "n": 19, "page": 7, "action": "7 s. They shake on it, very seriously, a small hand and an even smaller hand. No words.", "sound": ["a tiny drum roll"], "lines": [] },
      { "n": 20, "page": 8, "action": "10 s. Scene 3, taking turns. Sari reads a line, his finger under the words; then the camera dives into the picture.", "sound": ["the tune returns, lighter"], "lines": [] },
      { "n": 21, "page": 8, "action": "12 s. Story inside the story: the book's picture comes alive in flat paper shapes as the sister tells it. The tortoise tumbles head over heels down the hill; the rabbit laughs so hard he falls on his back; a bird drops its worm.", "sound": ["a tumbling xylophone run", "a rabbit's squeaky giggle", "a bird's flap"], "lines": ["f13"] },
      { "n": 22, "page": 8, "action": "8 s. Back on the bed: brother and sister grinning at each other over the book. No words.", "sound": ["a warm chord"], "lines": [] },
      { "n": 23, "page": 9, "action": "9 s. In the next bed, the boy with the bandaged arm opens one eye, then both, and sits up.", "sound": ["a creaky bed spring"], "lines": ["f14"] },
      { "n": 24, "page": 9, "action": "6 s. Sari turns the book so he can see. No words.", "sound": ["a page turning"], "lines": [] },
      { "n": 25, "page": 10, "action": "11 s. Story inside the story: the tortoise rolls into a pond with a splash and climbs out with a frog sitting on his head, both looking astonished.", "sound": ["a big splash", "a frog's croak"], "lines": ["f15", "f16"] },
      { "n": 26, "page": 10, "action": "8 s. The boy in the next bed laughs and laughs; Mama appears in the doorway with a jug of water.", "sound": ["laughter", "footsteps"], "lines": ["f17"] },
      { "n": 27, "page": 10, "action": "6 s. Mama pulls up a chair and sits down to listen. No words.", "sound": ["a chair scraping"], "lines": [] },
      { "n": 28, "page": 10, "action": "8 s. Mama quietly pours water into three cups and hands them round without stopping the story. No words.", "sound": ["water pouring", "the tune"], "lines": [] },
      { "n": 29, "page": 11, "action": "9 s. Scene 4, the listeners. The nurse comes in with her clipboard to check the cast, sees the book, and smiles.", "sound": ["soft shoes on the floor"], "lines": ["f18"] },
      { "n": 30, "page": 11, "action": "9 s. The nurse checks the cast and writes on her clipboard, listening with one ear, then turns to listen with both. No words.", "sound": ["a pen scratching", "the tune"], "lines": [] },
      { "n": 31, "page": 11, "action": "8 s. The nurse pulls up a stool, sits down and rests her arms on her clipboard to listen. No words.", "sound": ["a stool scraping", "the tune"], "lines": [] },
      { "n": 32, "page": 12, "action": "9 s. Sari reaches another long word. The sister clamps both hands over her mouth, eyes sparkling, to stop himself shouting.", "sound": ["a held, suspenseful note"], "lines": [] },
      { "n": 33, "page": 12, "action": "11 s. Sari breaks the word into pieces, one at a time, his finger hopping along under it; then he says the whole word.", "sound": ["one plucked note per piece", "a bright chord at the end"], "lines": ["f19"] },
      { "n": 34, "page": 12, "action": "7 s. Everybody claps; the boy in the next bed claps his one good hand against his knee. No words.", "sound": ["clapping", "laughter"], "lines": [] },
      { "n": 35, "page": 13, "action": "12 s. Story inside the story: the last picture comes alive, all the animals dancing at a party on the hill under paper lanterns, the tortoise in the middle, and a snail arriving very late at the edge.", "sound": ["a little party dance on the celesta", "a snail's tiny trumpet"], "lines": [] },
      { "n": 36, "page": 13, "action": "10 s. Back in the ward: the window behind the bed has turned deep blue; the city lights come on one by one.", "sound": ["the rain has stopped", "a calm evening tune"], "lines": ["f20"] },
      { "n": 37, "page": 13, "action": "8 s. Close on the sister's face, lit by the lamp, telling the snail's part with her hands; the others laugh. No words.", "sound": ["soft laughter"], "lines": [] },
      { "n": 38, "page": 14, "action": "8 s. Scene 5, evening. Sari closes the book. Wide on the three listeners around the bed.", "sound": ["the book closing softly"], "lines": [] },
      { "n": 39, "page": 14, "action": "8 s. The sister bounces against her pillow.", "sound": ["a happy squeak of the bed"], "lines": ["f21"] },
      { "n": 40, "page": 14, "action": "8 s. The boy from the next bed holds out a book of his own, hopefully.", "sound": ["a hopeful little rising note"], "lines": ["f22"] },
      { "n": 41, "page": 14, "action": "11 s. Sari looks round at all the smiling faces, then opens the first book again.", "sound": ["the tune, warm and full"], "lines": ["f23"] },
      { "n": 42, "page": 14, "action": "14 s. Closing image: the ward at night from the doorway, a warm lamp over one bed and a small circle of people around a book, the city lights in the window. Nothing moves but the page turning, slowly. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the celesta"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 30,
    "materials": ["two-sheets-paper", "sticky-tape", "pencils", "crayons"],
    "steps": [
      { "n": 1, "picture": "Two sheets of paper folded in half, one slipped inside the other, like a little book; the child's hands press the fold flat.", "loop": false },
      { "n": 2, "picture": "The child runs a strip of sticky tape along the outside of the fold, so the pages hold together; a grown-up holds the book closed.", "loop": false },
      { "n": 3, "picture": "The open book: on each page a simple drawing in crayon (a cat, a tree, a cat up the tree, a ladder); the child is drawing the next one.", "loop": true },
      { "n": 4, "picture": "Under each drawing, the child writes a few words as grey lines (no real letters shown), pencil in hand, tongue out in concentration.", "loop": true },
      { "n": 5, "picture": "The child sits beside a grown-up on a sofa and reads the little book aloud, finger under the words; the grown-up points at the picture and tells what is happening in it.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,He=`{
  "id": "c13",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Notice people in need and help them as a team.",
  "cast": ["c13-maya", "c13-corner-girl", "c13-twins", "c13-amir", "c13-mother", "c13-layla", "c13-lulu"],
  "pages": [
    {
      "n": 1,
      "art": "Night in the neighbourhood in winter: the sloping street of small stone houses below Maya's block of flats, seen from inside her bedroom. Through her window, the dark trees bend hard in the wind (shown by curved sweeping lines), a shutter across the street swings. Maya lies in bed with the blanket pulled up to her nose, eyes wide, listening. A small night light glows. Feeling: wild weather outside, safe inside. Calm area: the dark wall above the bed, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Morning, clean pale sky. View from Maya's window down the street: branches and twigs of all sizes scattered over the road, puddles shining. At the far end, a small kindergarten with a low fence and a green gate; right across the gate lies one huge pine branch, long and thick, with dark green needles. An old pine tree stands beside it with a pale torn place where the branch broke off. Feeling: the morning after, quiet and a little sad. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "At the kindergarten gate: four or five little children in bright raincoats and boots (repeated simple shapes; Lulu among them in a coral raincoat) stand in a line behind Teacher Layla. Teacher Layla, in a long coat and scarf, grips the pine branch with both hands and leans back, pulling; it does not move. One little one at the front has a crumpled, crying face. Feeling: stuck, a small trouble getting bigger. Calm area: the sky above the fence, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Maya, seven, in a red coat and green boots, has run down the street and is pushing the branch with her shoulder, cheeks red, feet slipping on the wet road. Teacher Layla stands beside her shaking her head kindly. Feeling: brave effort that is not enough. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "A house with a blue door: the door is open and the twins stand in it, two boys of about seven who look exactly alike, in matching yellow boots and matching sleepy faces, hair sticking up. Maya, on the step, points back down the street. Feeling: comic, the team beginning. Calm area: the wall above the door, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Two moments in one picture: at the back door of the bakery, Amir comes out still holding his broom; and from the corner house, a girl of eight rolls down the ramp in her wheelchair, zipping up her coat, eyes bright and determined. Maya and the twins wait in the street. Feeling: gathering, purpose. Calm area: the sky over the rooftops, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Maya's mum, the builder, in her yellow work hat and gloves, stands in the middle of the street with one hand shading her eyes, looking up at the wires that run between two wooden poles: every wire is in place, none hanging down, and the branch lies well away from the poles. The five children wait behind her, watching her face. Feeling: careful, then permission and a plan: she will take the heavy end. Calm area: the sky around the wires, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "The muddle: Maya's mum holds the thick end, waiting; the twins tug one way, Amir pushes the other way, Maya tugs a twig; the branch rocks but stays. The girl in the wheelchair watches from the side with her chin in her hand. The little ones peer over the fence. Feeling: comic chaos, frustration. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "The girl in the wheelchair has rolled forward and raised one hand like a conductor; with the other she points to places along the branch. Everyone has stopped and turned to her. Feeling: a leader appears, calm and clear. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "The lift: Maya's mum at the heavy thick end, the twins in the middle, Maya and Amir at the thin, light end, all with bent knees and hands under the branch; the girl in the wheelchair calls out with her hand coming down like a signal. The great branch rises a hand's width off the ground. Behind the fence, the little ones hold their breath with their hands on their cheeks. Feeling: the turn, strength together. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Maya's mum, at the thick end, and the four children carry the branch, step by step, to the grass at the side of the road; the girl in the wheelchair rolls alongside, still calling. Behind the fence the little ones cheer with arms in the air; a startled cat leaps off a wall. Feeling: triumph, laughter. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "Everyone at work: the twins stack small branches in a neat pile; Amir sweeps the path to the gate with his broom; the girl in the wheelchair has a lapful of pine cones; Maya puts both hands on the green gate, ready to push it open. Maya's mum watches from the pavement, smiling. Feeling: busy, proud teamwork. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "The gate stands wide open. The little ones march in through it in a line, waving as they go; Teacher Layla shakes Amir's hand while the muddy-handed twins wait their turn, grinning. The girl in the wheelchair hands pine cones to the last little one. Feeling: joy and gratitude. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Last picture of the book: the next morning, bright and still. Maya, with her school bag, stops at the kindergarten gate. Five crayon drawings hang on the gate (no words in them): a boy with a broom; a girl in a wheelchair calling with her mouth wide open; two drawings of a boy in yellow boots that look exactly the same; and a girl in a red coat pushing a giant branch. Maya is smiling at the last one. Feeling: warm pride. Calm area: the pale sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 363,
    "shots": [
      { "n": 1, "page": 1, "action": "12 s. Scene 1, the storm night. The neighbourhood at night: trees bending in the wind as sweeping shapes, shadows of branches swaying across the house fronts, a shutter banging. The power of the storm is carried by sound and moving shadows; nothing breaks on screen. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["a howling wind, deep and long", "a shutter banging", "rain gusts"], "lines": [] },
      { "n": 2, "page": 1, "action": "11 s. Inside: Maya in bed, blanket up to her nose, the night light glowing; branch shadows sway over her wall.", "sound": ["the wind, muffled", "a soft low drone"], "lines": ["f01"] },
      { "n": 3, "page": 1, "action": "8 s. The wind slowly dies down. The shadows stop moving. Maya's eyes close. A breath, no words.", "sound": ["the wind fading to nothing"], "lines": [] },
      { "n": 4, "page": 2, "action": "10 s. Scene 2, the morning. Still and clean: drops falling from the gutter, puddles shining, branches scattered over the street.", "sound": ["drips", "a single bird", "a calm piano tune"], "lines": ["f02"] },
      { "n": 5, "page": 2, "action": "8 s. Maya opens her window and leans out into the cold, clean air, looking down the street. No words.", "sound": ["a window opening", "a cold breeze"], "lines": [] },
      { "n": 6, "page": 2, "action": "10 s. The camera travels slowly down the street to the kindergarten and stops on the huge pine branch lying across its green gate.", "sound": ["the piano tune, a low note"], "lines": ["f03"] },
      { "n": 7, "page": 3, "action": "11 s. The little ones in raincoats wait in a line. Teacher Layla grips the branch and pulls with all her might; it does not move.", "sound": ["a strained grunt", "a creak of wood"], "lines": ["f04"] },
      { "n": 8, "page": 3, "action": "7 s. Close on one little one's face crumpling into tears. Gentle, never frightening. No words.", "sound": ["a small sniffle"], "lines": [] },
      { "n": 9, "page": 4, "action": "10 s. Maya at her window sees it all; she pulls on her boots on the stairs and runs out down the street.", "sound": ["boots on stairs", "a door opening", "splashy running steps"], "lines": ["f05"] },
      { "n": 10, "page": 4, "action": "10 s. Maya pushes the branch with her hands, then her shoulder, feet slipping on the wet road. Nothing moves.", "sound": ["puffing", "boots skidding"], "lines": ["f06"] },
      { "n": 11, "page": 4, "action": "7 s. Maya stops, panting, and looks at her red hands; the little ones look at her hopefully. No words.", "sound": ["panting", "a small hopeful note"], "lines": [] },
      { "n": 12, "page": 4, "action": "9 s. Teacher Layla shakes her head kindly.", "sound": ["the piano, a soft chord"], "lines": ["f07"] },
      { "n": 13, "page": 5, "action": "10 s. Maya stands still, thinking; then her face lights up.", "sound": ["a rising two-note idea"], "lines": ["f08"] },
      { "n": 14, "page": 5, "action": "11 s. Scene 3, the team. Maya knocks at the blue door. It opens: the twins, identical, sleepy, in matching yellow boots.", "sound": ["three knocks", "a door creak", "two identical yawns"], "lines": ["f09", "f10"] },
      { "n": 15, "page": 6, "action": "10 s. At the back of the bakery, Amir steps out still holding his broom.", "sound": ["a door bell", "a cheerful whistle"], "lines": ["f11"] },
      { "n": 16, "page": 6, "action": "11 s. From the corner house, the girl in the wheelchair rolls down her ramp, zipping up her coat.", "sound": ["wheels on a ramp", "a zip"], "lines": ["f12"] },
      { "n": 17, "page": 6, "action": "8 s. The five children walk and roll down the street together, a little procession. No words.", "sound": ["footsteps and wheels", "the tune, picking up a beat"], "lines": [] },
      { "n": 18, "page": 7, "action": "10 s. Maya's mum stands in the street and looks up at the wires between the poles, one by one, then at the branch, well away from them.", "sound": ["a careful, quiet tune"], "lines": ["f13"] },
      { "n": 19, "page": 7, "action": "8 s. Maya's mum checks that the branch lies well away from the poles, then rolls up her sleeves and steps to the thick end of the branch. No words.", "sound": ["a reassuring chord"], "lines": [] },
      { "n": 20, "page": 8, "action": "10 s. Scene 4, the muddle. Maya's mum and the five children take hold of the branch.", "sound": ["hands on wood"], "lines": ["f14"] },
      { "n": 21, "page": 8, "action": "10 s. Everyone pulls a different way: Maya's mum waits at the thick end, the twins pull one way, Amir the other, Maya tugging a twig. The branch rocks and creaks and stays. Comic.", "sound": ["tug-of-war grunts", "a creaking rock", "a comic trombone slide"], "lines": ["f15"] },
      { "n": 22, "page": 9, "action": "9 s. The girl in the wheelchair rolls forward and raises her hand.", "sound": ["the music stops"], "lines": ["f16"] },
      { "n": 23, "page": 9, "action": "10 s. She points to places along the branch like a conductor; everyone takes their place and bends their knees.", "sound": ["one note per place, rising"], "lines": ["f17"] },
      { "n": 24, "page": 10, "action": "6 s. Silence. Behind the fence the little ones hold their breath, hands on their cheeks. No words.", "sound": ["silence", "a single drip"], "lines": [] },
      { "n": 25, "page": 10, "action": "11 s. The call, and the lift in one rhythm: Maya's mum and four children rise together and the branch comes up off the ground.", "sound": ["three drum beats and a big chord on 'lift'"], "lines": ["f18"] },
      { "n": 26, "page": 10, "action": "9 s. Close on the branch moving sideways, needles trembling.", "sound": ["the scrape of a branch lifting"], "lines": ["f19"] },
      { "n": 27, "page": 11, "action": "11 s. Again, in rhythm: step, step, step, they carry the branch to the grass at the side of the road and lay it down.", "sound": ["three drum beats and a chord", "heavy steps in rhythm"], "lines": ["f20"] },
      { "n": 28, "page": 11, "action": "8 s. The little ones cheer so loudly that a cat jumps off a wall. No words.", "sound": ["cheering", "a startled cat's mew"], "lines": [] },
      { "n": 29, "page": 12, "action": "11 s. Scene 5, the jobs. Quick cheerful cuts: the twins stack small branches, Amir sweeps the path, the girl in the wheelchair gathers pine cones on her lap.", "sound": ["sweeping", "twigs clicking", "the tune, bright"], "lines": ["f21"] },
      { "n": 30, "page": 12, "action": "7 s. Maya puts both hands on the green gate. Hold. No words.", "sound": ["a held note"], "lines": [] },
      { "n": 31, "page": 13, "action": "9 s. The gate swings wide open. The little ones march in, one by one, waving.", "sound": ["the gate creaking open", "little marching feet", "the tune full and happy"], "lines": [] },
      { "n": 32, "page": 13, "action": "11 s. Teacher Layla shakes every helper's hand, even the twins' muddy ones.", "sound": ["handshakes", "laughter"], "lines": ["f22"] },
      { "n": 33, "page": 13, "action": "8 s. The girl in the wheelchair gives a pine cone to the last little one, who holds it up like treasure. No words.", "sound": ["a tiny delighted squeal"], "lines": [] },
      { "n": 34, "page": 14, "action": "11 s. Scene 6, the next morning. Bright and still. Maya walks to the kindergarten with her school bag.", "sound": ["morning birds", "a calm version of the tune"], "lines": ["f23"] },
      { "n": 35, "page": 14, "action": "8 s. Close on the drawing of the twins: two identical boys in two identical drawings, side by side. A small visual joke. No words.", "sound": ["a playful two-note echo"], "lines": [] },
      { "n": 36, "page": 14, "action": "11 s. The camera moves slowly along the gate, past each crayon drawing in turn: the broom, the wheelchair, the two identical yellow-boot boys, the red coat.", "sound": ["one soft chime per drawing"], "lines": ["f24"] },
      { "n": 37, "page": 14, "action": "8 s. Maya stops at the red coat drawing and smiles. No words.", "sound": ["a warm chord"], "lines": [] },
      { "n": 38, "page": 14, "action": "14 s. Closing image: the kindergarten gate with five drawings, the cleared street behind, the old pine tree standing. Nothing moves but the drawings stirring a little in the breeze. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the piano", "a gentle breeze"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 25,
    "materials": ["paper", "pencils", "crayons"],
    "steps": [
      { "n": 1, "picture": "A child and a grown-up look out of a window at the street, where a street cleaner is sweeping; a small thought bubble beside the child shows a bus driver, a school crossing guard and a nurse.", "loop": false },
      { "n": 2, "picture": "The child folds a sheet of paper in half to make a card, pressing the fold with the side of a hand.", "loop": false },
      { "n": 3, "picture": "On the front of the card, the child draws the street cleaner at work with a broom and a cart, in crayon.", "loop": false },
      { "n": 4, "picture": "Inside the card, the child writes a short message, shown as grey lines (no real letters), and signs it with a small heart.", "loop": false },
      { "n": 5, "picture": "The child and the grown-up together hand the card to the street cleaner, who has stopped and is smiling; the broom leans on the cart.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,Ue=`{
  "id": "c14",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Settle a disagreement with a friend by listening and making a plan you both accept.",
  "cast": ["c14-maya", "c14-sari", "c14-karim"],
  "pages": [
    {
      "n": 1,
      "art": "Summer woods in the afternoon: tall trees with dappled light, a shallow stream drawn as flat layered bands of blue and green, widening into a still, quiet pool with stones at its edge and a small wooden footbridge further along. Sari's father sits on a folding stool on the bank with a book, glancing up at the water. Maya and Sari kneel on the bank beside a small heap of toy animals: a rabbit, a bear, a hedgehog. Two dragonflies hover over the pool. Feeling: cool shade, a lazy summer day full of plans. Calm area: the leafy canopy across the top, kept simple.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "Maya and Sari face each other across a pile of sticks: Maya stretches one arm high above her head (tall sail); Sari holds both arms out wide and flat (wide floor). Both have their chins stuck out. Feeling: a friendly plan turning into an argument. Calm area: the trees and sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "A big mossy rock on the bank: Maya builds on one side, Sari on the other, their backs to the rock, both frowning. Exactly in the middle, above the rock, a dragonfly hovers as if it cannot choose. Feeling: cross and comic. Calm area: the trees across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Maya's raft: two sticks tied with long grass, a tall twig mast and a white paper napkin as a big sail. Maya, kneeling at the edge of the pool, lowers it onto the water with the toy rabbit on board, proud. Feeling: hope. Calm area: the still water across the bottom.",
      "zone": { "side": "full", "v": "bottom", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "The tall raft has tipped onto its side; the sail lies flat on the water and the rabbit floats beside it. Maya, still on the bank, reaches out with a long stick to fish the rabbit back. A splash ring spreads. Feeling: a small disappointment. Calm area: the trees across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Sari's raft: six sticks side by side, tied with grass, wide and flat, the toy bear sitting in the middle. It floats perfectly level on the still pool but has turned sideways, with a curved dotted line showing a slow circle. Sari, on the bank, leans forward with both hands out as if to push it with wishing. Feeling: stuck, comic. Calm area: the trees across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Maya and Sari sit on the bank, an arm's length apart, knees up, not looking at each other. The wet rabbit lies drying on a stone; the bear sits on Sari's flat raft at the water's edge. Two dragonflies zip over the pool. Behind them, Sari's father turns a page and glances up from his book. Feeling: a quiet, sulky pause. Calm area: the canopy across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Sari has turned towards Maya. Maya holds up the damp paper napkin by two corners and the breeze fills it into a round little sail that tugs at her fingers. Sari watches it, interested. Feeling: listening, the ice breaking. Calm area: the trees across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Sari presses his flat raft with one finger at the water's edge; it stays perfectly level. Maya leans in to watch, chin on her fists. Feeling: curiosity, respect. Calm area: the trees across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "Maya and Sari shake hands very seriously, like two ship captains, standing on the bank; both are trying not to laugh. Between them on the ground lie the wide flat raft and the torn napkin. A dragonfly lands on Sari's shoulder. Feeling: agreement, delight. Calm area: the trees across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "Building together: Sari holds the wide flat floor steady on a flat stone; Maya pushes a short twig into its middle and fixes half of the napkin on it as a small sail; a blade of grass is tied round the mast. Both concentrate, heads close together. Feeling: teamwork. Calm area: the trees across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "At the edge of the pool, Maya and Sari lower the new raft together, each holding one side; the toy hedgehog sits on board facing forward. Light ripples run over the water as a breeze arrives through the trees, and the small sail is just beginning to fill. Feeling: suspense, hope. Calm area: the trees across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "Wide view: the little raft with its small full sail glides across the middle of the still pool, perfectly level, leaving a thin V of ripples; two dragonflies fly beside it. On the near bank, Maya and Sari hold their breath, hands clasped; on the far bank, stones where the raft will land. Feeling: wonder, success. Calm area: the canopy across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Last picture of the book: Maya and Sari on the little wooden footbridge, laughing, Sari holding the raft with the hedgehog on board and Maya holding the dried rabbit. Sari's father stands on the bank with his book closed under his arm, clapping. Late golden light through the trees. Feeling: joy, friendship. Calm area: the canopy across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 367,
    "shots": [
      { "n": 1, "page": 1, "action": "12 s. Scene 1, the woods. Dappled summer light; the camera follows the shallow stream (flat moving bands) to the wide still pool. Dragonflies dart. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["a trickling stream", "birdsong", "a light, playful tune on guitar and flute"], "lines": [] },
      { "n": 2, "page": 1, "action": "10 s. A water strider skates across the pool; tiny rings spread out. A breath before the story starts. No words.", "sound": ["a tiny ripple sound"], "lines": [] },
      { "n": 3, "page": 1, "action": "11 s. Sari's father settles on his stool with a book; Maya and Sari tip their toy animals out on the bank.", "sound": ["a book opening", "toys tumbling onto grass"], "lines": ["f01"] },
      { "n": 4, "page": 2, "action": "10 s. Sari jumps up with the idea.", "sound": ["a bright rising note"], "lines": ["f02"] },
      { "n": 5, "page": 2, "action": "11 s. Maya stretches one arm up high; then Sari spreads both arms wide and flat.", "sound": ["a high note", "a low note"], "lines": ["f03", "f04"] },
      { "n": 6, "page": 2, "action": "10 s. Ping-pong close-ups, each one a little closer: Maya, Sari, Maya, Sari.", "sound": ["a high note", "a low note", "faster"], "lines": ["f05", "f06"] },
      { "n": 7, "page": 3, "action": "11 s. They turn their backs on each other.", "sound": ["two huffs"], "lines": ["f07", "f08"] },
      { "n": 8, "page": 3, "action": "10 s. Split screen across the mossy rock: two children building crossly on two sides; a dragonfly hovers in the middle, turning its head from one to the other. Comic, no words.", "sound": ["sticks snapping", "a buzzing dragonfly"], "lines": [] },
      { "n": 9, "page": 4, "action": "10 s. Scene 2, two rafts. Maya ties two sticks, pushes in a tall twig and fixes her napkin as a big sail; she places the rabbit on board.", "sound": ["grass being tied", "a hopeful little tune"], "lines": ["f09"] },
      { "n": 10, "page": 4, "action": "9 s. She lowers it onto the pool. It wobbles. Hold. No words.", "sound": ["a gentle splash", "a wobbly note"], "lines": [] },
      { "n": 11, "page": 5, "action": "9 s. The sail leans, leans, and the raft tips over: plop. The rabbit floats beside it.", "sound": ["a plop", "a falling trombone"], "lines": ["f10"] },
      { "n": 12, "page": 5, "action": "10 s. Maya fishes the dripping rabbit out with a long stick, from the bank. No words.", "sound": ["drips"], "lines": [] },
      { "n": 13, "page": 6, "action": "10 s. On the other side of the rock, Sari lays six sticks side by side, ties them, seats the bear and pushes the wide raft out. It floats perfectly level.", "sound": ["a satisfied chord"], "lines": ["f11"] },
      { "n": 14, "page": 6, "action": "9 s. Sari flaps his hands at it, willing it to go.", "sound": ["a hurry-up drum roll"], "lines": ["f12"] },
      { "n": 15, "page": 6, "action": "10 s. The raft does not go anywhere. It turns, slowly, in a full circle on the still water, the bear going round and round.", "sound": ["a slow music-box turn"], "lines": ["f13"] },
      { "n": 16, "page": 7, "action": "12 s. Scene 3, the quiet. A long breathing moment: the two children sit apart on the bank; dragonflies zip; water trickles; Sari's father turns a page and glances up at them from his book, then goes on reading.", "sound": ["the stream", "a dragonfly", "a page turning"], "lines": ["f14"] },
      { "n": 17, "page": 7, "action": "10 s. Close on the wet rabbit drying on a warm stone next to the bear's flat raft. A small visual joke: the rabbit looks offended. No words.", "sound": ["drip", "a sulky bassoon note"], "lines": [] },
      { "n": 18, "page": 7, "action": "8 s. Sari sneaks a look at Maya. Maya sneaks a look at Sari. They both look away. No words.", "sound": ["two plucked notes"], "lines": [] },
      { "n": 19, "page": 8, "action": "10 s. Sari turns to Maya and speaks.", "sound": ["the music softens"], "lines": ["f15"] },
      { "n": 20, "page": 8, "action": "10 s. Maya holds up the napkin by two corners; the breeze fills it and tugs at her fingers. Sari watches, fascinated.", "sound": ["a puff of wind", "the napkin fluttering"], "lines": ["f16"] },
      { "n": 21, "page": 9, "action": "9 s. Maya turns to Sari.", "sound": ["a warm note"], "lines": ["f17"] },
      { "n": 22, "page": 9, "action": "10 s. Sari presses his flat raft with one finger; it stays level. Maya leans in, impressed.", "sound": ["a gentle bob in the water"], "lines": ["f18"] },
      { "n": 23, "page": 9, "action": "9 s. Maya looks at the floor. Sari looks at the sail. Their eyes meet. No words.", "sound": ["silence", "a rising two-note idea, together"], "lines": [] },
      { "n": 24, "page": 10, "action": "10 s. They both burst out at once, one finishing the other's sentence.", "sound": ["a bright chord"], "lines": ["f19", "f20"] },
      { "n": 25, "page": 10, "action": "11 s. Setting the size, with their hands: Sari lowers Maya's raised hand; Maya pushes Sari's hands up a little.", "sound": ["two little notes meeting in the middle"], "lines": ["f21", "f22"] },
      { "n": 26, "page": 10, "action": "9 s. A very serious handshake, like two captains; a dragonfly lands on Sari's shoulder. No words.", "sound": ["a tiny fanfare"], "lines": [] },
      { "n": 27, "page": 11, "action": "12 s. Scene 4, building together. Quick cuts: Sari holds the floor steady; Maya tears the napkin in half and fixes the small sail; Sari ties it tight; Maya checks it.", "sound": ["paper tearing", "grass being tied", "the tune, busy and together"], "lines": [] },
      { "n": 28, "page": 12, "action": "9 s. Choosing a passenger: the wet rabbit shakes its head (in their imagination), the bear yawns; the hedgehog is set on board.", "sound": ["a comic plucked note", "a yawn", "a brave little trumpet"], "lines": [] },
      { "n": 29, "page": 12, "action": "10 s. They lower the raft together. The trees sway; a breeze ripples across the pool. Hold. No words.", "sound": ["leaves rustling", "the music holds its breath"], "lines": [] },
      { "n": 30, "page": 13, "action": "12 s. The small sail fills, and the raft glides across the pool, steady and level, a thin V of ripples behind it; two dragonflies fly alongside.", "sound": ["the full tune, gliding", "a soft wind"], "lines": ["f23"] },
      { "n": 31, "page": 13, "action": "10 s. Close on Maya and Sari on the bank, holding their breath, hands clasped. No words.", "sound": ["the tune, rising"], "lines": [] },
      { "n": 32, "page": 13, "action": "10 s. The raft bumps gently against a stone on the far bank. The hedgehog has crossed. No words.", "sound": ["a soft bump", "a happy chord"], "lines": [] },
      { "n": 33, "page": 13, "action": "10 s. The dragonflies circle the raft once as if to inspect it, then settle on the far stones. No words.", "sound": ["a buzzing circle", "a light chime"], "lines": [] },
      { "n": 34, "page": 14, "action": "10 s. Scene 5, the end. The children cheer and run round over the little wooden footbridge to fetch the raft; Sari's father puts his book down and claps.", "sound": ["cheers", "running over wooden planks", "clapping"], "lines": ["f24"] },
      { "n": 35, "page": 14, "action": "10 s. On the bridge, they look at each other and name the raft, one half each.", "sound": ["two notes that make one chord"], "lines": ["f25", "f26"] },
      { "n": 36, "page": 14, "action": "14 s. Closing image: the pool in late golden light, the little raft with its small sail resting by the far stones, a dragonfly perched on its mast. Nothing moves but the light on the water. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the tune", "the stream"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 25,
    "materials": ["paper", "two-books", "pebbles-or-coins"],
    "steps": [
      { "n": 1, "picture": "Two books of the same height lie a hand's width apart on a table; a flat sheet of paper rests across them like a bridge. Two children kneel at the table.", "loop": false },
      { "n": 2, "picture": "One child places pebbles one by one in the middle of the flat paper; it sags and the pebbles slide off; the other child keeps count with fingers.", "loop": true },
      { "n": 3, "picture": "The two children fold a new sheet of paper back and forth into a zigzag, like a fan, pressing each fold flat together.", "loop": false },
      { "n": 4, "picture": "The zigzag paper lies across the two books; the children add pebbles one by one and it holds many; both lean in, amazed.", "loop": true },
      { "n": 5, "picture": "The children count the pebbles back into a cup together and compare two small heaps: one for the flat bridge, a much bigger one for the zigzag bridge.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list, coins only when counted back) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,We=`{
  "id": "c15",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "Never taste or open an unknown bottle or pill; leave it and ask an adult.",
  "cast": ["c15-maya", "c15-lulu", "c15-widad"],
  "pages": [
    {
      "n": 1,
      "art": "A village house in spring: a whitewashed wall, a blossoming almond tree, a few red anemones in a pot by the door. A small wooden storeroom door stands open beside the house, dark inside. Teta Widad, rolling up her sleeves, stands in the doorway with a broom; Maya, seven, and little Lulu, about four, wait beside her in old clothes, ready to help. Feeling: a cheerful job, sunshine and dust. Calm area: the blue sky above the roof, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 2,
      "art": "The yard filling up with old things: stacked baskets, cracked clay flowerpots, a rusty watering can, a chair with three legs. Maya carries a basket out of the storeroom; Lulu sneezes in a little cloud of dust, holding her tummy and pulling a thirsty face. Feeling: hot, busy, a bit comic. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 3,
      "art": "Inside the dim storeroom, behind a big cardboard box in the corner: a plain plastic bottle full of bright orange liquid stands on the floor next to a bucket and two scrubbing brushes. Its label is pale, faded and blank-looking (no words or symbols drawn). A stripe of sunlight from a gap in the wall makes the liquid glow like a lamp. Lulu, squeezed behind the box, reaches towards the cap, eyes shining. Feeling: temptation, a held breath. Calm area: the dark upper wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 4,
      "art": "Close: Maya's hand has caught Lulu's small hand in mid-air, a hand's width from the bottle; the bottle stands untouched. Maya's face is calm and firm; Lulu's lip wobbles. Feeling: a safe stop, gentle but sure. Calm area: the plain dark wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 5,
      "art": "Maya crouches at a safe distance from the bottle, hands on her knees, looking hard at it, thinking; around it, clearly not a kitchen: brushes, a bucket, a coil of old hose, a dusty shelf of tins. A small thought picture above her head shows a fridge far away with a jug of juice inside it. Feeling: careful thinking. Calm area: the upper wall across the top, beside the thought picture.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 6,
      "art": "Maya at the storeroom door, calling out into the sunny yard with one hand cupped by her mouth; with her other hand she holds Lulu's hand. She is pouting but standing still. Outside, a small bird sings on the almond tree. Feeling: patience, waiting for the right person. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 7,
      "art": "Teta bends over the bottle with her reading glasses on, reading the faded label closely without picking it up; then, in the same picture, she kneels and hugs both children tightly, eyes closed. Feeling: quiet relief and love; nothing frightening. Calm area: the upper wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 8,
      "art": "Teta stands looking at a low wooden shelf in the storeroom with several bottles of different colours and shapes on it (no labels with words), one hand on her chin; Maya and Lulu stand beside her, Lulu with her chest puffed out proudly. Feeling: thinking ahead. Calm area: the upper wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 9,
      "art": "Teta, standing on a sturdy low step, lifts a bottle up to the top shelf of a tall cupboard; several bottles already stand up there in a row. Maya stands back on the floor, counting on her fingers; Lulu watches from beside Maya. The children do not touch the bottles. Feeling: careful, orderly. Calm area: the plain wall above the cupboard, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 10,
      "art": "The tall cupboard now closed; Teta turns a small key in its lock and is about to hang the key on a hook high up beside the door, far out of a child's reach. Lulu watches the key go up, head tilted back. Feeling: done properly. Calm area: the wall above the hook, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 11,
      "art": "At the kitchen table: Maya draws a big red hand with all five fingers spread on a sheet of paper, with a red crayon, concentrating. No words on the paper. Feeling: an idea, making something useful. Calm area: the plain kitchen wall across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 12,
      "art": "The closed storeroom cupboard with two red-hand drawings taped side by side on its door: Maya's big five-fingered hand, and Lulu's smaller hand with four fingers and a smiley face in the palm. Lulu is pressing the last piece of tape on; Teta laughs behind them. Feeling: pride, a family joke. Calm area: the wall above the cupboard, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 13,
      "art": "The front step of the house in spring sunshine: Teta, Maya and Lulu sit in a row, each holding a cup of orange juice poured from a clear glass jug of freshly squeezed juice on the step beside them, with a few orange halves on a plate. The almond blossom behind them. Feeling: rest, warmth, together. Calm area: the sky above the roof, across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    },
    {
      "n": 14,
      "art": "Last picture of the book: close on the three of them on the step; Lulu holds her cup in both hands and looks up at Teta, very serious; Teta is laughing; Maya grins. Through the open storeroom door in the background, the two red hands are just visible on the cupboard. Feeling: warm, funny, safe. Calm area: the sky across the top.",
      "zone": { "side": "full", "v": "top", "size": "m" },
      "image": null
    }
  ],
  "film": {
    "targetSeconds": 367,
    "shots": [
      { "n": 1, "page": 1, "action": "12 s. Scene 1, clearing-out day. A spring morning in the village: almond blossom, a whitewashed house, the little storeroom door creaking open on darkness and dust. No words. Keep the lower fifth calm for captions in every shot.", "sound": ["birdsong", "a creaking door", "a cheerful tune on accordion and plucked strings"], "lines": [] },
      { "n": 2, "page": 1, "action": "11 s. Teta rolls up her sleeves with a flourish; Maya and little Lulu salute like helpers reporting for duty.", "sound": ["the tune, bouncy"], "lines": ["f01", "f02"] },
      { "n": 3, "page": 2, "action": "12 s. Busy montage: baskets, cracked flowerpots, a rusty watering can and a three-legged chair are carried out one by one into the sunny yard; puffs of dust.", "sound": ["clattering", "thumps", "sneezes"], "lines": [] },
      { "n": 4, "page": 2, "action": "12 s. Lulu flops onto the three-legged chair (which tips, comically, and she hops off) and fans herself.", "sound": ["a wobbly chair", "a sigh"], "lines": ["f03"] },
      { "n": 5, "page": 3, "action": "11 s. In the storeroom, she squeezes behind a big box in the corner. Dim light. No words.", "sound": ["cardboard scraping", "the music thins"], "lines": [] },
      { "n": 6, "page": 3, "action": "11 s. A shaft of sunlight through a gap in the wall falls on a bottle of bright orange liquid; it glows like juice in a shop window. Slow push in. The music turns sweet and tempting.", "sound": ["a soft shimmer", "a sweet, slow melody"], "lines": [] },
      { "n": 7, "page": 3, "action": "11 s. Close: Lulu's face lights up; her small hand reaches out towards the cap.", "sound": ["the melody rising"], "lines": ["f04"] },
      { "n": 8, "page": 4, "action": "9 s. Maya's hand catches hers, a hand's width from the bottle. The music stops dead the moment she speaks. The bottle is never touched or opened on screen.", "sound": ["the music stops"], "lines": ["f05"] },
      { "n": 9, "page": 4, "action": "12 s. Her lip wobbles.", "sound": ["a small sniff"], "lines": ["f06"] },
      { "n": 10, "page": 4, "action": "10 s. Maya kneels to her height and speaks gently, still holding her hand.", "sound": ["a soft, low note"], "lines": ["f07"] },
      { "n": 11, "page": 5, "action": "10 s. Scene 2, thinking. Maya crouches at a safe distance and looks at the bottle. It glows. It looks exactly like juice.", "sound": ["silence", "a single held note"], "lines": ["f08"] },
      { "n": 12, "page": 5, "action": "10 s. The camera follows Maya's eyes: the brushes, the bucket, the old hose, the dusty tins. A small sketch-bubble shows the fridge, far away, with a jug of juice in it. Then the strange hard cap, and the faded label.", "sound": ["a thoughtful pizzicato, one note per thing"], "lines": ["f09"] },
      { "n": 13, "page": 6, "action": "11 s. Maya goes to the door, holding Lulu's hand, and calls into the yard.", "sound": ["a bird", "her call echoing a little"], "lines": ["f10"] },
      { "n": 14, "page": 6, "action": "10 s. Lulu pouts and scuffs her foot, but she stays. A breathing moment: the bird sings on the almond tree.", "sound": ["birdsong", "a scuffing shoe"], "lines": ["f11"] },
      { "n": 15, "page": 6, "action": "9 s. Teta's footsteps cross the yard towards them; Lulu squeezes Maya's hand. No words.", "sound": ["footsteps on gravel"], "lines": [] },
      { "n": 16, "page": 7, "action": "10 s. Scene 3, Teta. Teta comes in wiping her hands, puts on her reading glasses and bends to read the faded label without picking up the bottle. Hold on her face as she reads.", "sound": ["footsteps", "glasses case snapping shut"], "lines": [] },
      { "n": 17, "page": 7, "action": "10 s. Teta straightens up and tells them, calmly.", "sound": ["a low, steady chord"], "lines": ["f12"] },
      { "n": 18, "page": 7, "action": "11 s. She kneels and hugs both children very tight, eyes closed, rocking a little. No words. Warm, never frightening.", "sound": ["a warm swell of strings"], "lines": [] },
      { "n": 19, "page": 8, "action": "10 s. Still kneeling, she looks at each child in turn.", "sound": ["the tune returns, softly"], "lines": ["f13", "f14"] },
      { "n": 20, "page": 8, "action": "9 s. Lulu gives a small proud nod and puffs out her chest. No words.", "sound": ["a tiny proud trumpet"], "lines": [] },
      { "n": 21, "page": 8, "action": "10 s. Teta turns and looks at the low shelf: more bottles in all colours, some shaped like drinks. She narrows her eyes.", "sound": ["a thoughtful hum"], "lines": [] },
      { "n": 22, "page": 9, "action": "12 s. Scene 4, up high. Teta steps onto a sturdy low step and moves the bottles up to the top shelf of the tall cupboard, one by one; Maya counts each one aloud, standing back. The children never touch the bottles.", "sound": ["seven soft clinks of bottles set down", "one plucked note per bottle"], "lines": ["f15"] },
      { "n": 23, "page": 9, "action": "9 s. Wide on the row of seven bottles, high up.", "sound": ["a completed chord"], "lines": ["f16"] },
      { "n": 24, "page": 10, "action": "11 s. Teta closes the cupboard, turns the key and hangs it on a hook high by the door; Lulu's head tilts back to watch it go up and up. No words.", "sound": ["a cupboard door closing", "a key turning", "a key on a hook"], "lines": [] },
      { "n": 25, "page": 11, "action": "11 s. Scene 5, the sign. At the kitchen table, Maya draws a big red hand with all five fingers spread, and holds it up.", "sound": ["crayon on paper", "the tune, cheerful"], "lines": ["f17"] },
      { "n": 26, "page": 12, "action": "10 s. Lulu draws her own: four fingers and a smiley face in the palm. She holds it up proudly.", "sound": ["crayon squeaks"], "lines": ["f18"] },
      { "n": 27, "page": 12, "action": "10 s. They tape both hands side by side on the cupboard door; Teta laughs behind them.", "sound": ["tape ripping", "Teta's laugh"], "lines": ["f19"] },
      { "n": 28, "page": 12, "action": "9 s. Teta straightens Lulu's crooked drawing, then puts it back crooked again because she frowns. No words.", "sound": ["a playful plucked note"], "lines": [] },
      { "n": 29, "page": 13, "action": "10 s. Scene 6, real juice. Teta washes her hands at the tap, then takes a glass jug of freshly squeezed orange juice from the fridge.", "sound": ["a running tap", "the fridge door"], "lines": ["f20"] },
      { "n": 30, "page": 13, "action": "10 s. On the front step in the sunshine she pours three cups; they sit in a row. A breathing moment with the blossom moving. No words.", "sound": ["juice pouring", "bees", "the tune, slow and warm"], "lines": [] },
      { "n": 31, "page": 14, "action": "10 s. Lulu holds her cup in both hands, looks at it, then up at Teta, very serious.", "sound": ["a questioning note"], "lines": ["f21"] },
      { "n": 32, "page": 14, "action": "10 s. Teta laughs so much she nearly spills her juice; Maya laughs too.", "sound": ["laughter", "a bright chord"], "lines": ["f22"] },
      { "n": 33, "page": 14, "action": "10 s. They all drink together; Lulu gets an orange moustache.", "sound": ["happy slurps"], "lines": ["f23"] },
      { "n": 34, "page": 14, "action": "10 s. Close on the two red hands on the cupboard door, side by side, the smiley one a little crooked. A small visual joke. No words.", "sound": ["a soft chuckle in the music"], "lines": [] },
      { "n": 35, "page": 14, "action": "14 s. Closing image: the three on the step in the spring sun, and through the open storeroom door behind them the closed cupboard with two red hands on it. Nothing moves but the almond blossom. Hold the still picture 6 s while the music ends, then stop. No autoplay.", "sound": ["the last notes of the tune", "birdsong"], "lines": [] }
    ]
  },
  "activity": {
    "minutes": 20,
    "materials": ["household-products-closed-adult-only", "paper", "red-crayon", "sticky-tape"],
    "steps": [
      { "n": 1, "picture": "A grown-up takes two closed cleaning bottles down from a high cupboard and holds them, one in each hand, at the child's eye level; the child stands with hands behind their back.", "loop": false },
      { "n": 2, "picture": "The child points (without touching) at a warning picture on a label: a red-edged diamond with a simple black symbol inside, no words or numbers.", "loop": true },
      { "n": 3, "picture": "The child counts the warning pictures on a finger; the grown-up turns the bottle so the child can see the other side.", "loop": false },
      { "n": 4, "picture": "The grown-up puts the bottles back on the top shelf and closes the cupboard; the child watches from a step away.", "loop": false },
      { "n": 5, "picture": "The child draws a big red hand on paper and tapes it to the cupboard door.", "loop": false }
    ],
    "checkedAgainst": "docs/story-room/age-6-8.md section 7 (red list: household products only in the adult's hands, a label held by the adult) and section 4 (activity limits), 25 Nov 2026"
  }
}
`,Ge=`{
  "id": "sample-a",
  "ageGroups": ["2-3"],
  "owner": "storytime",
  "lesson": "SAMPLE for building and testing the site, not a real story: objects still exist when hidden.",
  "cast": [],
  "pages": [
    { "n": 1, "art": "Sample art: a red ball on green grass under a big sky.", "zone": { "side": "full", "v": "top", "size": "m" }, "image": null },
    { "n": 2, "art": "Sample art: the ball rolling across the grass, motion lines.", "zone": { "side": "start", "v": "bottom", "size": "m" }, "image": null },
    { "n": 3, "art": "Sample art: a round bush with a hint of red under it.", "zone": { "side": "full", "v": "bottom", "size": "s" }, "image": null },
    { "n": 4, "art": "Sample art: the ball peeking out beside the bush.", "zone": { "side": "end", "v": "top", "size": "m" }, "image": null },
    { "n": 5, "art": "Sample art: the ball high in the air against the sky.", "zone": { "side": "full", "v": "bottom", "size": "m" }, "image": null }
  ],
  "film": {
    "targetSeconds": 20,
    "shots": [
      { "n": 1, "page": 1, "action": "Sample film: the ball rolls in from the side.", "sound": ["soft bounce"], "lines": ["f01"] },
      { "n": 2, "page": 3, "action": "Sample film: the ball rolls under the bush.", "sound": ["leaves"], "lines": ["f02"] },
      { "n": 3, "page": 5, "action": "Sample film: the ball bounces up high.", "sound": ["bounce"], "lines": ["f03"] }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": ["soft-ball", "cushions"],
    "steps": [
      { "n": 1, "picture": "Sample: adult and child sit facing each other on the floor.", "loop": false },
      { "n": 2, "picture": "Sample: the ball rolls from the adult to the child.", "loop": true },
      { "n": 3, "picture": "Sample: the child catches the ball and rolls it back.", "loop": true }
    ],
    "checkedAgainst": "SAMPLE: not checked, test content only"
  }
}
`,Ke=`{
  "id": "sample-b",
  "ageGroups": ["4-5"],
  "owner": "storytime",
  "lesson": "SAMPLE for building and testing the site, not a real story: growing takes care and patience.",
  "cast": ["maya"],
  "pages": [
    { "n": 1, "art": "Sample art: a path with a tiny seed shining on it.", "zone": { "side": "full", "v": "top", "size": "m" }, "image": null },
    { "n": 2, "art": "Sample art: a clay pot of soil on a window sill.", "zone": { "side": "start", "v": "top", "size": "m" }, "image": null },
    { "n": 3, "art": "Sample art: water drops falling on the pot in morning light.", "zone": { "side": "end", "v": "bottom", "size": "m" }, "image": null },
    { "n": 4, "art": "Sample art: a small green shoot peeking out of the soil.", "zone": { "side": "full", "v": "bottom", "size": "s" }, "image": null },
    { "n": 5, "art": "Sample art: the shoot taller, with two leaves.", "zone": { "side": "start", "v": "middle", "size": "m" }, "image": null },
    { "n": 6, "art": "Sample art: the plant in sunshine, a warm sky.", "zone": { "side": "full", "v": "top", "size": "l" }, "image": null }
  ],
  "film": {
    "targetSeconds": 24,
    "shots": [
      { "n": 1, "page": 1, "action": "Sample film: a seed drops onto the soil.", "sound": ["soft tap"], "lines": ["f01"] },
      { "n": 2, "page": 3, "action": "Sample film: water drops fall.", "sound": ["drops"], "lines": ["f02"] },
      { "n": 3, "page": 5, "action": "Sample film: a shoot rises and opens two leaves.", "sound": ["chime"], "lines": ["f03", "f04"] }
    ]
  },
  "activity": {
    "minutes": 15,
    "materials": ["cup", "cotton", "bean", "water"],
    "steps": [
      { "n": 1, "picture": "Sample: wet cotton pressed into a clear cup.", "loop": false },
      { "n": 2, "picture": "Sample: a bean placed on the cotton by the window.", "loop": false },
      { "n": 3, "picture": "Sample: a few drops of water added each day.", "loop": true }
    ],
    "checkedAgainst": "SAMPLE: not checked, test content only"
  }
}
`,qe=`{
  "id": "sample-c",
  "ageGroups": ["6-8"],
  "owner": "storytime",
  "lesson": "SAMPLE for building and testing the site, not a real story: when something fails, find out why and try again.",
  "cast": ["omar", "lina"],
  "pages": [
    { "n": 1, "art": "Sample art: a blue rug, a pile of wooden blocks and a toy car.", "zone": { "side": "full", "v": "top", "size": "l" }, "image": null },
    { "n": 2, "art": "Sample art: two block towers far apart, a plank falling between them.", "zone": { "side": "start", "v": "top", "size": "l" }, "image": null },
    { "n": 3, "art": "Sample art: the towers moved closer together.", "zone": { "side": "full", "v": "bottom", "size": "m" }, "image": null },
    { "n": 4, "art": "Sample art: the bridge standing, the car tipping on it.", "zone": { "side": "end", "v": "top", "size": "l" }, "image": null },
    { "n": 5, "art": "Sample art: two planks stacked, a thicker bridge.", "zone": { "side": "full", "v": "bottom", "size": "l" }, "image": null },
    { "n": 6, "art": "Sample art: the car crossing the bridge.", "zone": { "side": "start", "v": "bottom", "size": "l" }, "image": null }
  ],
  "film": {
    "targetSeconds": 24,
    "shots": [
      { "n": 1, "page": 2, "action": "Sample film: a plank falls between two towers.", "sound": ["wooden clack"], "lines": ["f01"] },
      { "n": 2, "page": 5, "action": "Sample film: a second plank slides under the first.", "sound": ["slide"], "lines": ["f02"] },
      { "n": 3, "page": 6, "action": "Sample film: the car rolls across.", "sound": ["little wheels"], "lines": ["f03", "f04"] }
    ]
  },
  "activity": {
    "minutes": 20,
    "materials": ["paper", "books", "coins"],
    "steps": [
      { "n": 1, "picture": "Sample: two piles of books a hand apart.", "loop": false },
      { "n": 2, "picture": "Sample: a flat sheet of paper laid across, a coin on it, the paper sagging.", "loop": false },
      { "n": 3, "picture": "Sample: the paper folded like a fan, holding several coins.", "loop": true }
    ],
    "checkedAgainst": "SAMPLE: not checked, test content only"
  }
}
`,D=`/content/stories/`,Je=Object.assign({"/content/stories/a01/story.json":ce,"/content/stories/a02/story.json":le,"/content/stories/a03/story.json":ue,"/content/stories/a04/story.json":de,"/content/stories/a05/story.json":fe,"/content/stories/a06/story.json":pe,"/content/stories/a07/story.json":me,"/content/stories/a08/story.json":he,"/content/stories/a09/story.json":ge,"/content/stories/a10/story.json":_e,"/content/stories/a11/story.json":ve,"/content/stories/a12/story.json":ye,"/content/stories/a13/story.json":be,"/content/stories/a14/story.json":xe,"/content/stories/a15/story.json":Se,"/content/stories/b01/story.json":Ce,"/content/stories/b02/story.json":we,"/content/stories/b03/story.json":Te,"/content/stories/b04/story.json":Ee,"/content/stories/b05/story.json":De,"/content/stories/b06/story.json":y,"/content/stories/b07/story.json":b,"/content/stories/b08/story.json":x,"/content/stories/b09/story.json":S,"/content/stories/b10/story.json":C,"/content/stories/b11/story.json":w,"/content/stories/b12/story.json":T,"/content/stories/b13/story.json":E,"/content/stories/b14/story.json":Oe,"/content/stories/b15/story.json":ke,"/content/stories/c01/story.json":Ae,"/content/stories/c02/story.json":je,"/content/stories/c03/story.json":Me,"/content/stories/c04/story.json":Ne,"/content/stories/c05/story.json":Pe,"/content/stories/c06/story.json":Fe,"/content/stories/c07/story.json":Ie,"/content/stories/c08/story.json":Le,"/content/stories/c09/story.json":Re,"/content/stories/c10/story.json":ze,"/content/stories/c11/story.json":Be,"/content/stories/c12/story.json":Ve,"/content/stories/c13/story.json":He,"/content/stories/c14/story.json":Ue,"/content/stories/c15/story.json":We,"/content/stories/sample-a/story.json":Ge,"/content/stories/sample-b/story.json":Ke,"/content/stories/sample-c/story.json":qe}),Ye=Object.assign({"/content/stories/a01/ar.json":()=>g(()=>import(`./ar-_Fp9-z59.js`).then(e=>e.default),[]),"/content/stories/a01/da.json":()=>g(()=>import(`./da-Bx9Hp30p.js`).then(e=>e.default),[]),"/content/stories/a01/en.json":()=>g(()=>import(`./en-_9dFwNIw.js`).then(e=>e.default),[]),"/content/stories/a01/he.json":()=>g(()=>import(`./he-DqZYGWup.js`).then(e=>e.default),[]),"/content/stories/a02/ar.json":()=>g(()=>import(`./ar-r9DjK6UM.js`).then(e=>e.default),[]),"/content/stories/a02/da.json":()=>g(()=>import(`./da-D7jLflHd.js`).then(e=>e.default),[]),"/content/stories/a02/en.json":()=>g(()=>import(`./en-Be0ALAav.js`).then(e=>e.default),[]),"/content/stories/a02/he.json":()=>g(()=>import(`./he-Cf-m0ZHh.js`).then(e=>e.default),[]),"/content/stories/a03/ar.json":()=>g(()=>import(`./ar-DEyGLDNy.js`).then(e=>e.default),[]),"/content/stories/a03/da.json":()=>g(()=>import(`./da-Buh-kVch.js`).then(e=>e.default),[]),"/content/stories/a03/en.json":()=>g(()=>import(`./en-DFTG1gab.js`).then(e=>e.default),[]),"/content/stories/a03/he.json":()=>g(()=>import(`./he-BA4KVali.js`).then(e=>e.default),[]),"/content/stories/a04/ar.json":()=>g(()=>import(`./ar-B_JRThlO.js`).then(e=>e.default),[]),"/content/stories/a04/da.json":()=>g(()=>import(`./da-CSRwA0nf.js`).then(e=>e.default),[]),"/content/stories/a04/en.json":()=>g(()=>import(`./en-Cjfc5Rcz.js`).then(e=>e.default),[]),"/content/stories/a04/he.json":()=>g(()=>import(`./he-B1SjnUBn.js`).then(e=>e.default),[]),"/content/stories/a05/ar.json":()=>g(()=>import(`./ar-Bb-DQuqB.js`).then(e=>e.default),[]),"/content/stories/a05/da.json":()=>g(()=>import(`./da-DirkPJfO.js`).then(e=>e.default),[]),"/content/stories/a05/en.json":()=>g(()=>import(`./en-DqNrwHfb.js`).then(e=>e.default),[]),"/content/stories/a05/he.json":()=>g(()=>import(`./he-DSexi2h4.js`).then(e=>e.default),[]),"/content/stories/a06/ar.json":()=>g(()=>import(`./ar-BzcAwH2R.js`).then(e=>e.default),[]),"/content/stories/a06/da.json":()=>g(()=>import(`./da-VV3Zmyy2.js`).then(e=>e.default),[]),"/content/stories/a06/en.json":()=>g(()=>import(`./en-DEszX8gX.js`).then(e=>e.default),[]),"/content/stories/a06/he.json":()=>g(()=>import(`./he-Dw_B1i5e.js`).then(e=>e.default),[]),"/content/stories/a07/ar.json":()=>g(()=>import(`./ar-Ckcf9NW8.js`).then(e=>e.default),[]),"/content/stories/a07/da.json":()=>g(()=>import(`./da-B2Z5wP1m.js`).then(e=>e.default),[]),"/content/stories/a07/en.json":()=>g(()=>import(`./en-D0wSVqkO.js`).then(e=>e.default),[]),"/content/stories/a07/he.json":()=>g(()=>import(`./he-DEYcmrxE.js`).then(e=>e.default),[]),"/content/stories/a08/ar.json":()=>g(()=>import(`./ar-Bm16YewO.js`).then(e=>e.default),[]),"/content/stories/a08/da.json":()=>g(()=>import(`./da-DeNTChd_.js`).then(e=>e.default),[]),"/content/stories/a08/en.json":()=>g(()=>import(`./en-BZxr111O.js`).then(e=>e.default),[]),"/content/stories/a08/he.json":()=>g(()=>import(`./he-BuDkhTIv.js`).then(e=>e.default),[]),"/content/stories/a09/ar.json":()=>g(()=>import(`./ar-DwEWLteD.js`).then(e=>e.default),[]),"/content/stories/a09/da.json":()=>g(()=>import(`./da-jTC0VM5f.js`).then(e=>e.default),[]),"/content/stories/a09/en.json":()=>g(()=>import(`./en-TYOL4S-P.js`).then(e=>e.default),[]),"/content/stories/a09/he.json":()=>g(()=>import(`./he-DTqQJWjo.js`).then(e=>e.default),[]),"/content/stories/a10/ar.json":()=>g(()=>import(`./ar-Tu4FlcMW.js`).then(e=>e.default),[]),"/content/stories/a10/da.json":()=>g(()=>import(`./da-Dj5RLtqG.js`).then(e=>e.default),[]),"/content/stories/a10/en.json":()=>g(()=>import(`./en-DPXEoQ8N.js`).then(e=>e.default),[]),"/content/stories/a10/he.json":()=>g(()=>import(`./he-BeHajODK.js`).then(e=>e.default),[]),"/content/stories/a11/ar.json":()=>g(()=>import(`./ar-2-xiMv-t.js`).then(e=>e.default),[]),"/content/stories/a11/da.json":()=>g(()=>import(`./da-BcxlhLyj.js`).then(e=>e.default),[]),"/content/stories/a11/en.json":()=>g(()=>import(`./en-D161pMyO.js`).then(e=>e.default),[]),"/content/stories/a11/he.json":()=>g(()=>import(`./he-BEMXL2Kt.js`).then(e=>e.default),[]),"/content/stories/a12/ar.json":()=>g(()=>import(`./ar-CK4v_knQ.js`).then(e=>e.default),[]),"/content/stories/a12/da.json":()=>g(()=>import(`./da-B3GE9tTk.js`).then(e=>e.default),[]),"/content/stories/a12/en.json":()=>g(()=>import(`./en-Bls9F7ct.js`).then(e=>e.default),[]),"/content/stories/a12/he.json":()=>g(()=>import(`./he-CXvP90bZ.js`).then(e=>e.default),[]),"/content/stories/a13/ar.json":()=>g(()=>import(`./ar-CD8b5dlc.js`).then(e=>e.default),[]),"/content/stories/a13/da.json":()=>g(()=>import(`./da-B4ooZ63J.js`).then(e=>e.default),[]),"/content/stories/a13/en.json":()=>g(()=>import(`./en-79u8jRly.js`).then(e=>e.default),[]),"/content/stories/a13/he.json":()=>g(()=>import(`./he-CRckx5UI.js`).then(e=>e.default),[]),"/content/stories/a14/ar.json":()=>g(()=>import(`./ar-BavPQ66e.js`).then(e=>e.default),[]),"/content/stories/a14/da.json":()=>g(()=>import(`./da-Cv-HDeak.js`).then(e=>e.default),[]),"/content/stories/a14/en.json":()=>g(()=>import(`./en-BvVUDPKN.js`).then(e=>e.default),[]),"/content/stories/a14/he.json":()=>g(()=>import(`./he-BjclG5rJ.js`).then(e=>e.default),[]),"/content/stories/a15/ar.json":()=>g(()=>import(`./ar-C4T9pcvm.js`).then(e=>e.default),[]),"/content/stories/a15/da.json":()=>g(()=>import(`./da-Cudy3UUz.js`).then(e=>e.default),[]),"/content/stories/a15/en.json":()=>g(()=>import(`./en-B2R4Yd2P.js`).then(e=>e.default),[]),"/content/stories/a15/he.json":()=>g(()=>import(`./he-DtHN6uHg.js`).then(e=>e.default),[]),"/content/stories/b01/ar.json":()=>g(()=>import(`./ar-DePrfqFC.js`).then(e=>e.default),[]),"/content/stories/b01/da.json":()=>g(()=>import(`./da-BelLXCwj.js`).then(e=>e.default),[]),"/content/stories/b01/en.json":()=>g(()=>import(`./en-BW2T8hEe.js`).then(e=>e.default),[]),"/content/stories/b01/he.json":()=>g(()=>import(`./he-CIiCKaPF.js`).then(e=>e.default),[]),"/content/stories/b02/ar.json":()=>g(()=>import(`./ar-D0NS_mLF.js`).then(e=>e.default),[]),"/content/stories/b02/da.json":()=>g(()=>import(`./da-DJa-eOHW.js`).then(e=>e.default),[]),"/content/stories/b02/en.json":()=>g(()=>import(`./en-Cu-_-9dB.js`).then(e=>e.default),[]),"/content/stories/b02/he.json":()=>g(()=>import(`./he-kxCHLFHf.js`).then(e=>e.default),[]),"/content/stories/b03/ar.json":()=>g(()=>import(`./ar-CYo-Vt02.js`).then(e=>e.default),[]),"/content/stories/b03/da.json":()=>g(()=>import(`./da-C8Zc_JJr.js`).then(e=>e.default),[]),"/content/stories/b03/en.json":()=>g(()=>import(`./en-BaSKZR22.js`).then(e=>e.default),[]),"/content/stories/b03/he.json":()=>g(()=>import(`./he-Ug1cNa4w.js`).then(e=>e.default),[]),"/content/stories/b04/ar.json":()=>g(()=>import(`./ar-B85ux_qU.js`).then(e=>e.default),[]),"/content/stories/b04/da.json":()=>g(()=>import(`./da-EJF1_GRA.js`).then(e=>e.default),[]),"/content/stories/b04/en.json":()=>g(()=>import(`./en-Dxfx8alD.js`).then(e=>e.default),[]),"/content/stories/b04/he.json":()=>g(()=>import(`./he-f118ADQb.js`).then(e=>e.default),[]),"/content/stories/b05/ar.json":()=>g(()=>import(`./ar-B-2gsXf-.js`).then(e=>e.default),[]),"/content/stories/b05/da.json":()=>g(()=>import(`./da-DS_UhJi_.js`).then(e=>e.default),[]),"/content/stories/b05/en.json":()=>g(()=>import(`./en-De0UuDPZ.js`).then(e=>e.default),[]),"/content/stories/b05/he.json":()=>g(()=>import(`./he-Bp4AA2oA.js`).then(e=>e.default),[]),"/content/stories/b06/ar.json":()=>g(()=>import(`./ar-ChcMDqcW.js`).then(e=>e.default),[]),"/content/stories/b06/da.json":()=>g(()=>import(`./da-BdWxYUEx.js`).then(e=>e.default),[]),"/content/stories/b06/en.json":()=>g(()=>import(`./en-BI24k3E6.js`).then(e=>e.default),[]),"/content/stories/b06/he.json":()=>g(()=>import(`./he-CQWP3UKn.js`).then(e=>e.default),[]),"/content/stories/b07/ar.json":()=>g(()=>import(`./ar-CCHHLuJn.js`).then(e=>e.default),[]),"/content/stories/b07/da.json":()=>g(()=>import(`./da-DUC-S31G.js`).then(e=>e.default),[]),"/content/stories/b07/en.json":()=>g(()=>import(`./en-mEDZdm4k.js`).then(e=>e.default),[]),"/content/stories/b07/he.json":()=>g(()=>import(`./he-CCNf12dw.js`).then(e=>e.default),[]),"/content/stories/b08/ar.json":()=>g(()=>import(`./ar-CaNXOhT8.js`).then(e=>e.default),[]),"/content/stories/b08/da.json":()=>g(()=>import(`./da-ClqvIueU.js`).then(e=>e.default),[]),"/content/stories/b08/en.json":()=>g(()=>import(`./en-BaIv-1xL.js`).then(e=>e.default),[]),"/content/stories/b08/he.json":()=>g(()=>import(`./he-Br9a-gfW.js`).then(e=>e.default),[]),"/content/stories/b09/ar.json":()=>g(()=>import(`./ar-SZOAU6X3.js`).then(e=>e.default),[]),"/content/stories/b09/da.json":()=>g(()=>import(`./da-BcWfmUxY.js`).then(e=>e.default),[]),"/content/stories/b09/en.json":()=>g(()=>import(`./en-JbCZ06pp.js`).then(e=>e.default),[]),"/content/stories/b09/he.json":()=>g(()=>import(`./he-BoIUa2ak.js`).then(e=>e.default),[]),"/content/stories/b10/ar.json":()=>g(()=>import(`./ar-C3ak2btG.js`).then(e=>e.default),[]),"/content/stories/b10/da.json":()=>g(()=>import(`./da-CGIaxJSe.js`).then(e=>e.default),[]),"/content/stories/b10/en.json":()=>g(()=>import(`./en-D0ld4y8u.js`).then(e=>e.default),[]),"/content/stories/b10/he.json":()=>g(()=>import(`./he-BYZCCO0p.js`).then(e=>e.default),[]),"/content/stories/b11/ar.json":()=>g(()=>import(`./ar-DOPmoZDZ.js`).then(e=>e.default),[]),"/content/stories/b11/da.json":()=>g(()=>import(`./da-CgFcgPOU.js`).then(e=>e.default),[]),"/content/stories/b11/en.json":()=>g(()=>import(`./en-BVdQYQJm.js`).then(e=>e.default),[]),"/content/stories/b11/he.json":()=>g(()=>import(`./he-CaV36Co7.js`).then(e=>e.default),[]),"/content/stories/b12/ar.json":()=>g(()=>import(`./ar-BtEtzqA9.js`).then(e=>e.default),[]),"/content/stories/b12/da.json":()=>g(()=>import(`./da-D8uyfiVR.js`).then(e=>e.default),[]),"/content/stories/b12/en.json":()=>g(()=>import(`./en-BzjNfZKa.js`).then(e=>e.default),[]),"/content/stories/b12/he.json":()=>g(()=>import(`./he-jB7eTKoj.js`).then(e=>e.default),[]),"/content/stories/b13/ar.json":()=>g(()=>import(`./ar-CxgoIug-.js`).then(e=>e.default),[]),"/content/stories/b13/da.json":()=>g(()=>import(`./da-DQR-IRPn.js`).then(e=>e.default),[]),"/content/stories/b13/en.json":()=>g(()=>import(`./en-Dgw45uu_.js`).then(e=>e.default),[]),"/content/stories/b13/he.json":()=>g(()=>import(`./he-CVCvmsv9.js`).then(e=>e.default),[]),"/content/stories/b14/ar.json":()=>g(()=>import(`./ar-DJsBDtCf.js`).then(e=>e.default),[]),"/content/stories/b14/da.json":()=>g(()=>import(`./da-DLmEPTHU.js`).then(e=>e.default),[]),"/content/stories/b14/en.json":()=>g(()=>import(`./en-DNyPdwlY.js`).then(e=>e.default),[]),"/content/stories/b14/he.json":()=>g(()=>import(`./he-DGNAKR8W.js`).then(e=>e.default),[]),"/content/stories/b15/ar.json":()=>g(()=>import(`./ar-NzBAwgWt.js`).then(e=>e.default),[]),"/content/stories/b15/da.json":()=>g(()=>import(`./da-BlT5HQSg.js`).then(e=>e.default),[]),"/content/stories/b15/en.json":()=>g(()=>import(`./en-CvnjZSkn.js`).then(e=>e.default),[]),"/content/stories/b15/he.json":()=>g(()=>import(`./he-ByvAfGus.js`).then(e=>e.default),[]),"/content/stories/c01/ar.json":()=>g(()=>import(`./ar-Cknlbu0H.js`).then(e=>e.default),[]),"/content/stories/c01/da.json":()=>g(()=>import(`./da-CWaK9jIr.js`).then(e=>e.default),[]),"/content/stories/c01/en.json":()=>g(()=>import(`./en-DSnOycSA.js`).then(e=>e.default),[]),"/content/stories/c01/he.json":()=>g(()=>import(`./he-DTg3yjE-.js`).then(e=>e.default),[]),"/content/stories/c02/ar.json":()=>g(()=>import(`./ar-K-t_DS6Y.js`).then(e=>e.default),[]),"/content/stories/c02/da.json":()=>g(()=>import(`./da-h3qUgNlc.js`).then(e=>e.default),[]),"/content/stories/c02/en.json":()=>g(()=>import(`./en-CC4nmVt-.js`).then(e=>e.default),[]),"/content/stories/c02/he.json":()=>g(()=>import(`./he-ClG4gbLY.js`).then(e=>e.default),[]),"/content/stories/c03/ar.json":()=>g(()=>import(`./ar-D3JS-iFE.js`).then(e=>e.default),[]),"/content/stories/c03/da.json":()=>g(()=>import(`./da-Czr8weiZ.js`).then(e=>e.default),[]),"/content/stories/c03/en.json":()=>g(()=>import(`./en-BTouoC6k.js`).then(e=>e.default),[]),"/content/stories/c03/he.json":()=>g(()=>import(`./he-Bt_nRnqC.js`).then(e=>e.default),[]),"/content/stories/c04/ar.json":()=>g(()=>import(`./ar-CB3QSL2w.js`).then(e=>e.default),[]),"/content/stories/c04/da.json":()=>g(()=>import(`./da-B-nivaDf.js`).then(e=>e.default),[]),"/content/stories/c04/en.json":()=>g(()=>import(`./en-BWICWlYL.js`).then(e=>e.default),[]),"/content/stories/c04/he.json":()=>g(()=>import(`./he-BvtF8d-E.js`).then(e=>e.default),[]),"/content/stories/c05/ar.json":()=>g(()=>import(`./ar-BtRZZSA9.js`).then(e=>e.default),[]),"/content/stories/c05/da.json":()=>g(()=>import(`./da-Vn2z1BYK.js`).then(e=>e.default),[]),"/content/stories/c05/en.json":()=>g(()=>import(`./en-Ci76N4Bl.js`).then(e=>e.default),[]),"/content/stories/c05/he.json":()=>g(()=>import(`./he-B_92lI7K.js`).then(e=>e.default),[]),"/content/stories/c06/ar.json":()=>g(()=>import(`./ar-Cv3N51MZ.js`).then(e=>e.default),[]),"/content/stories/c06/da.json":()=>g(()=>import(`./da-BoxE57nP.js`).then(e=>e.default),[]),"/content/stories/c06/en.json":()=>g(()=>import(`./en-YnxiQhL_.js`).then(e=>e.default),[]),"/content/stories/c06/he.json":()=>g(()=>import(`./he-CNBILV6d.js`).then(e=>e.default),[]),"/content/stories/c07/ar.json":()=>g(()=>import(`./ar-DBzzsejY.js`).then(e=>e.default),[]),"/content/stories/c07/da.json":()=>g(()=>import(`./da-CehDhsTe.js`).then(e=>e.default),[]),"/content/stories/c07/en.json":()=>g(()=>import(`./en-jp6YrOZ8.js`).then(e=>e.default),[]),"/content/stories/c07/he.json":()=>g(()=>import(`./he-CHMe4G9l.js`).then(e=>e.default),[]),"/content/stories/c08/ar.json":()=>g(()=>import(`./ar-BUkk9er5.js`).then(e=>e.default),[]),"/content/stories/c08/da.json":()=>g(()=>import(`./da-B47Tw5cC.js`).then(e=>e.default),[]),"/content/stories/c08/en.json":()=>g(()=>import(`./en-BHVF9p1K.js`).then(e=>e.default),[]),"/content/stories/c08/he.json":()=>g(()=>import(`./he-D0WnO9zI.js`).then(e=>e.default),[]),"/content/stories/c09/ar.json":()=>g(()=>import(`./ar-PR94UJu3.js`).then(e=>e.default),[]),"/content/stories/c09/da.json":()=>g(()=>import(`./da-D365pUGw.js`).then(e=>e.default),[]),"/content/stories/c09/en.json":()=>g(()=>import(`./en-Cwj4gphw.js`).then(e=>e.default),[]),"/content/stories/c09/he.json":()=>g(()=>import(`./he-Bt5ICprS.js`).then(e=>e.default),[]),"/content/stories/c10/ar.json":()=>g(()=>import(`./ar-DoehfHxG.js`).then(e=>e.default),[]),"/content/stories/c10/da.json":()=>g(()=>import(`./da-Dw8CpjWn.js`).then(e=>e.default),[]),"/content/stories/c10/en.json":()=>g(()=>import(`./en-B8_AuWVj.js`).then(e=>e.default),[]),"/content/stories/c10/he.json":()=>g(()=>import(`./he-C5ibn6G3.js`).then(e=>e.default),[]),"/content/stories/c11/ar.json":()=>g(()=>import(`./ar-hB0adTA7.js`).then(e=>e.default),[]),"/content/stories/c11/da.json":()=>g(()=>import(`./da-BpY7k6WH.js`).then(e=>e.default),[]),"/content/stories/c11/en.json":()=>g(()=>import(`./en-Rh1Xjf9n.js`).then(e=>e.default),[]),"/content/stories/c11/he.json":()=>g(()=>import(`./he-CoGgkG3Y.js`).then(e=>e.default),[]),"/content/stories/c12/ar.json":()=>g(()=>import(`./ar-B8rPBCyD.js`).then(e=>e.default),[]),"/content/stories/c12/da.json":()=>g(()=>import(`./da-BX0QJBAv.js`).then(e=>e.default),[]),"/content/stories/c12/en.json":()=>g(()=>import(`./en-y5Qyjjm8.js`).then(e=>e.default),[]),"/content/stories/c12/he.json":()=>g(()=>import(`./he-C6ZODgu6.js`).then(e=>e.default),[]),"/content/stories/c13/ar.json":()=>g(()=>import(`./ar-Ch0dE5q4.js`).then(e=>e.default),[]),"/content/stories/c13/da.json":()=>g(()=>import(`./da-BUKEAoFp.js`).then(e=>e.default),[]),"/content/stories/c13/en.json":()=>g(()=>import(`./en-CVWvwK8N.js`).then(e=>e.default),[]),"/content/stories/c13/he.json":()=>g(()=>import(`./he-B5RZpziO.js`).then(e=>e.default),[]),"/content/stories/c14/ar.json":()=>g(()=>import(`./ar-BTmJYI-9.js`).then(e=>e.default),[]),"/content/stories/c14/da.json":()=>g(()=>import(`./da-BSAGG6uS.js`).then(e=>e.default),[]),"/content/stories/c14/en.json":()=>g(()=>import(`./en-BSgz6WxM.js`).then(e=>e.default),[]),"/content/stories/c14/he.json":()=>g(()=>import(`./he-BztEkpJU.js`).then(e=>e.default),[]),"/content/stories/c15/ar.json":()=>g(()=>import(`./ar-DgDoNOAU.js`).then(e=>e.default),[]),"/content/stories/c15/da.json":()=>g(()=>import(`./da-CbU3byzr.js`).then(e=>e.default),[]),"/content/stories/c15/en.json":()=>g(()=>import(`./en-CoRhJOM-.js`).then(e=>e.default),[]),"/content/stories/c15/he.json":()=>g(()=>import(`./he-Drhln2eo.js`).then(e=>e.default),[]),"/content/stories/sample-a/ar.json":()=>g(()=>import(`./ar-CksTbQM6.js`).then(e=>e.default),[]),"/content/stories/sample-a/da.json":()=>g(()=>import(`./da-CrLEuF9I.js`).then(e=>e.default),[]),"/content/stories/sample-a/en.json":()=>g(()=>import(`./en-BV4IscHi.js`).then(e=>e.default),[]),"/content/stories/sample-a/he.json":()=>g(()=>import(`./he-BXv6Dget.js`).then(e=>e.default),[]),"/content/stories/sample-b/ar.json":()=>g(()=>import(`./ar-BqMkqH0l.js`).then(e=>e.default),[]),"/content/stories/sample-b/da.json":()=>g(()=>import(`./da-DMcvf7bF.js`).then(e=>e.default),[]),"/content/stories/sample-b/en.json":()=>g(()=>import(`./en-N69qSR8i.js`).then(e=>e.default),[]),"/content/stories/sample-b/he.json":()=>g(()=>import(`./he-SPU3ERiz.js`).then(e=>e.default),[]),"/content/stories/sample-c/ar.json":()=>g(()=>import(`./ar-BGiE-y_U.js`).then(e=>e.default),[]),"/content/stories/sample-c/da.json":()=>g(()=>import(`./da-DP9RSpBj.js`).then(e=>e.default),[]),"/content/stories/sample-c/en.json":()=>g(()=>import(`./en-DUPsgeWj.js`).then(e=>e.default),[]),"/content/stories/sample-c/he.json":()=>g(()=>import(`./he-DY1u4Ieq.js`).then(e=>e.default),[])}),O=Object.assign({"/content/stories/sample-a/audio/ar/01.json":()=>g(()=>import(`./01-OasAM8Zb.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/ar/02.json":()=>g(()=>import(`./02-P44G2Sap.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/ar/03.json":()=>g(()=>import(`./03-BP6eaWAc.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/ar/04.json":()=>g(()=>import(`./04-Bx1RNmKg.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/ar/05.json":()=>g(()=>import(`./05-CrpXEELa.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/da/01.json":()=>g(()=>import(`./01-VjwmxcLL.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/da/02.json":()=>g(()=>import(`./02-Cpi4HXjJ.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/da/03.json":()=>g(()=>import(`./03-Ctd6dm_6.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/da/04.json":()=>g(()=>import(`./04-jH_lM0yA.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/da/05.json":()=>g(()=>import(`./05-C5l9PTWM.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/en/01.json":()=>g(()=>import(`./01-DlSQ8lMF.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/en/02.json":()=>g(()=>import(`./02-C-wlDPPv.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/en/03.json":()=>g(()=>import(`./03-DX-W7DGN.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/en/04.json":()=>g(()=>import(`./04-OW_QdtCR.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/en/05.json":()=>g(()=>import(`./05-Dx-GYAhc.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/he/01.json":()=>g(()=>import(`./01-DN6oT9Aa.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/he/02.json":()=>g(()=>import(`./02-DXiHfGqY.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/he/03.json":()=>g(()=>import(`./03-GJrCFrR_.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/he/04.json":()=>g(()=>import(`./04-Dcngo0D6.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/he/05.json":()=>g(()=>import(`./05-CFgp8BKu.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/01.json":()=>g(()=>import(`./01-BciiQwts.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/02.json":()=>g(()=>import(`./02-DWqSYs92.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/03.json":()=>g(()=>import(`./03-B31qrD0m.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/04.json":()=>g(()=>import(`./04-BXbgKUx3.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/05.json":()=>g(()=>import(`./05-DW_6yAuJ.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/06.json":()=>g(()=>import(`./06-Bv8OLflt.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/01.json":()=>g(()=>import(`./01-D9wwutQu.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/02.json":()=>g(()=>import(`./02-DJdSfo3G.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/03.json":()=>g(()=>import(`./03-BYNriBut.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/04.json":()=>g(()=>import(`./04-DLKS6fUw.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/05.json":()=>g(()=>import(`./05-D2YssXBZ.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/06.json":()=>g(()=>import(`./06-DsnL0iCM.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/01.json":()=>g(()=>import(`./01-ChPyU_qd.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/02.json":()=>g(()=>import(`./02-B50XyNVg.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/03.json":()=>g(()=>import(`./03-k25B2VZm.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/04.json":()=>g(()=>import(`./04-D9WJjr2w.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/05.json":()=>g(()=>import(`./05-BPtEwuRR.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/06.json":()=>g(()=>import(`./06-CfN17QJi.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/01.json":()=>g(()=>import(`./01-DbwMdNV-.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/02.json":()=>g(()=>import(`./02-BQ9H37HN.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/03.json":()=>g(()=>import(`./03-C6ONsCE_.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/04.json":()=>g(()=>import(`./04-BLLm_BzX.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/05.json":()=>g(()=>import(`./05-DnzVqrbs.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/06.json":()=>g(()=>import(`./06-XpxHu1ta.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/01.json":()=>g(()=>import(`./01-BAY5yvIu.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/02.json":()=>g(()=>import(`./02-BTSZw6gn.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/03.json":()=>g(()=>import(`./03-D4I011Y1.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/04.json":()=>g(()=>import(`./04-D20sjejP.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/05.json":()=>g(()=>import(`./05-C7--4ko4.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/06.json":()=>g(()=>import(`./06-DnwIQEmG.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/01.json":()=>g(()=>import(`./01-qsabY4ax.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/02.json":()=>g(()=>import(`./02-WoniROIJ.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/03.json":()=>g(()=>import(`./03-D8t_uonc.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/04.json":()=>g(()=>import(`./04-zo599j11.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/05.json":()=>g(()=>import(`./05-B3DzcnwX.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/06.json":()=>g(()=>import(`./06-D0TxSUkO.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/01.json":()=>g(()=>import(`./01-DmfyGNOP.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/02.json":()=>g(()=>import(`./02-Dzc5GIvI.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/03.json":()=>g(()=>import(`./03-CklIh1BQ.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/04.json":()=>g(()=>import(`./04-BDspVSib.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/05.json":()=>g(()=>import(`./05-BMvxHnAi.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/06.json":()=>g(()=>import(`./06-CWfxaDVS.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/01.json":()=>g(()=>import(`./01-BnJmiTMw.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/02.json":()=>g(()=>import(`./02-DmxUGan9.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/03.json":()=>g(()=>import(`./03-BahCleYv.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/04.json":()=>g(()=>import(`./04-hNVsSj_7.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/05.json":()=>g(()=>import(`./05-CRFDRYKS.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/06.json":()=>g(()=>import(`./06-Cg4qIRAw.js`).then(e=>e.default),[])}),k=Object.assign({"/content/stories/b03/pages/01.webp":()=>g(()=>import(`./01-CGweLHXc.js`).then(e=>e.default),[]),"/content/stories/b03/pages/02.webp":()=>g(()=>import(`./02-CJFsc_V6.js`).then(e=>e.default),[]),"/content/stories/b03/pages/03.webp":()=>g(()=>import(`./03-xDsOgV2h.js`).then(e=>e.default),[]),"/content/stories/b03/pages/04.webp":()=>g(()=>import(`./04-DFQwmwiq.js`).then(e=>e.default),[]),"/content/stories/b03/pages/05.webp":()=>g(()=>import(`./05-C51tgQBq.js`).then(e=>e.default),[]),"/content/stories/b03/pages/06.webp":()=>g(()=>import(`./06-DhAnmxzR.js`).then(e=>e.default),[]),"/content/stories/b03/pages/07.webp":()=>g(()=>import(`./07-CNg9H1tp.js`).then(e=>e.default),[]),"/content/stories/b03/pages/08.webp":()=>g(()=>import(`./08-CwpSlr0Y.js`).then(e=>e.default),[]),"/content/stories/b03/pages/09.webp":()=>g(()=>import(`./09-CB_c6iEo.js`).then(e=>e.default),[]),"/content/stories/b03/pages/10.webp":()=>g(()=>import(`./10-C4daYaze.js`).then(e=>e.default),[]),"/content/stories/b03/pages/11.webp":()=>g(()=>import(`./11-B1rPg9XO.js`).then(e=>e.default),[]),"/content/stories/b03/pages/12.webp":()=>g(()=>import(`./12-BGYHqeQz.js`).then(e=>e.default),[]),"/content/stories/b03/pages/13.webp":()=>g(()=>import(`./13-BX_Kx2ab.js`).then(e=>e.default),[]),"/content/stories/sample-a/activity/material-cushions.svg":()=>g(()=>import(`./material-cushions-B0xYYfsl.js`).then(e=>e.default),[]),"/content/stories/sample-a/activity/material-soft-ball.svg":()=>g(()=>import(`./material-soft-ball-R6Y3Ub-_.js`).then(e=>e.default),[]),"/content/stories/sample-a/activity/step-1.svg":()=>g(()=>import(`./step-1-CVl4jdxY.js`).then(e=>e.default),[]),"/content/stories/sample-a/activity/step-2.mp4":()=>g(()=>import(`./step-2-B13go4rU.js`).then(e=>e.default),[]),"/content/stories/sample-a/activity/step-2.svg":()=>g(()=>import(`./step-2-Ck9hHoP_.js`).then(e=>e.default),[]),"/content/stories/sample-a/activity/step-3.mp4":()=>g(()=>import(`./step-3-D1yCIE5y.js`).then(e=>e.default),[]),"/content/stories/sample-a/activity/step-3.svg":()=>g(()=>import(`./step-3-SvGpuKJU.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/ar/01.mp3":()=>g(()=>import(`./01-D09pHmis.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/ar/02.mp3":()=>g(()=>import(`./02-ucSNWfHr.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/ar/03.mp3":()=>g(()=>import(`./03-BZYPthzn.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/ar/04.mp3":()=>g(()=>import(`./04-DLmUTL-y.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/ar/05.mp3":()=>g(()=>import(`./05-ivLIhy2E.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/da/01.mp3":()=>g(()=>import(`./01-BwTlC2Ls.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/da/02.mp3":()=>g(()=>import(`./02-OPjEyjdo.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/da/03.mp3":()=>g(()=>import(`./03-bK-9ZVJW.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/da/04.mp3":()=>g(()=>import(`./04-CQA7H0qS.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/da/05.mp3":()=>g(()=>import(`./05-BxNO6pG4.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/en/01.mp3":()=>g(()=>import(`./01-yh7F9xYA.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/en/02.mp3":()=>g(()=>import(`./02-BPSUmJjz.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/en/03.mp3":()=>g(()=>import(`./03-CjGDrwb3.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/en/04.mp3":()=>g(()=>import(`./04-CEK34pvM.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/en/05.mp3":()=>g(()=>import(`./05-kwrexoLg.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/he/01.mp3":()=>g(()=>import(`./01-BIFgYG5G.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/he/02.mp3":()=>g(()=>import(`./02-qoyeC5hB.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/he/03.mp3":()=>g(()=>import(`./03-BrffK6E8.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/he/04.mp3":()=>g(()=>import(`./04-CyLUAZHR.js`).then(e=>e.default),[]),"/content/stories/sample-a/audio/he/05.mp3":()=>g(()=>import(`./05-CD3fEbMc.js`).then(e=>e.default),[]),"/content/stories/sample-a/film/ar.vtt":()=>g(()=>import(`./ar-6epipVLi.js`).then(e=>e.default),[]),"/content/stories/sample-a/film/da.vtt":()=>g(()=>import(`./da-BdkMrd9i.js`).then(e=>e.default),[]),"/content/stories/sample-a/film/en.vtt":()=>g(()=>import(`./en-CFflDjTU.js`).then(e=>e.default),[]),"/content/stories/sample-a/film/film.mp4":()=>g(()=>import(`./film-DNBfPkVU.js`).then(e=>e.default),[]),"/content/stories/sample-a/film/he.vtt":()=>g(()=>import(`./he-fvb_Noe7.js`).then(e=>e.default),[]),"/content/stories/sample-a/film/poster.webp":()=>g(()=>import(`./poster-DQXlcV3l.js`).then(e=>e.default),[]),"/content/stories/sample-a/pages/01.svg":()=>g(()=>import(`./01-CVjGTC0i.js`).then(e=>e.default),[]),"/content/stories/sample-a/pages/02.svg":()=>g(()=>import(`./02-hEN8ocLG.js`).then(e=>e.default),[]),"/content/stories/sample-a/pages/03.svg":()=>g(()=>import(`./03-Bb9incqC.js`).then(e=>e.default),[]),"/content/stories/sample-a/pages/04.svg":()=>g(()=>import(`./04-DTqgDu5T.js`).then(e=>e.default),[]),"/content/stories/sample-a/pages/05.svg":()=>g(()=>import(`./05-DhFOO-Ww.js`).then(e=>e.default),[]),"/content/stories/sample-b/activity/material-bean.svg":()=>g(()=>import(`./material-bean-DL-0TYjS.js`).then(e=>e.default),[]),"/content/stories/sample-b/activity/material-cotton.svg":()=>g(()=>import(`./material-cotton-rno9FSLW.js`).then(e=>e.default),[]),"/content/stories/sample-b/activity/material-cup.svg":()=>g(()=>import(`./material-cup-AflDzOoq.js`).then(e=>e.default),[]),"/content/stories/sample-b/activity/material-water.svg":()=>g(()=>import(`./material-water-qajbpmZt.js`).then(e=>e.default),[]),"/content/stories/sample-b/activity/step-1.svg":()=>g(()=>import(`./step-1-BY7w7LDv.js`).then(e=>e.default),[]),"/content/stories/sample-b/activity/step-2.svg":()=>g(()=>import(`./step-2-Bb03myJg.js`).then(e=>e.default),[]),"/content/stories/sample-b/activity/step-3.mp4":()=>g(()=>import(`./step-3-CTVNpXt5.js`).then(e=>e.default),[]),"/content/stories/sample-b/activity/step-3.svg":()=>g(()=>import(`./step-3-DflN7tR-.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/01.mp3":()=>g(()=>import(`./01-_UjyzXa1.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/02.mp3":()=>g(()=>import(`./02-B5eU93ja.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/03.mp3":()=>g(()=>import(`./03-Cy1NZ_QZ.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/04.mp3":()=>g(()=>import(`./04-DPSDZ7hB.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/05.mp3":()=>g(()=>import(`./05-BIodcdSW.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/ar/06.mp3":()=>g(()=>import(`./06-CsAr1kje.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/01.mp3":()=>g(()=>import(`./01-BU8Blbgu.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/02.mp3":()=>g(()=>import(`./02-CjzKWMfg.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/03.mp3":()=>g(()=>import(`./03-DBuqKfNt.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/04.mp3":()=>g(()=>import(`./04-CE1zLYP3.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/05.mp3":()=>g(()=>import(`./05-Bc_YkxKn.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/da/06.mp3":()=>g(()=>import(`./06-De5B0Lh2.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/01.mp3":()=>g(()=>import(`./01-8vl7xMoK.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/02.mp3":()=>g(()=>import(`./02-hFhJ2RDw.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/03.mp3":()=>g(()=>import(`./03-CTHN_8Gv.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/04.mp3":()=>g(()=>import(`./04-DrQnl7r3.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/05.mp3":()=>g(()=>import(`./05-BK0tuGe7.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/en/06.mp3":()=>g(()=>import(`./06-BY2B5pyc.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/01.mp3":()=>g(()=>import(`./01-YSTykD5S.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/02.mp3":()=>g(()=>import(`./02-BsMHPNXJ.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/03.mp3":()=>g(()=>import(`./03-ChX8oiJK.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/04.mp3":()=>g(()=>import(`./04-BRAYenw3.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/05.mp3":()=>g(()=>import(`./05-BHnKIqJF.js`).then(e=>e.default),[]),"/content/stories/sample-b/audio/he/06.mp3":()=>g(()=>import(`./06-B0xAnytI.js`).then(e=>e.default),[]),"/content/stories/sample-b/film/ar.vtt":()=>g(()=>import(`./ar-BQpESAiX.js`).then(e=>e.default),[]),"/content/stories/sample-b/film/da.vtt":()=>g(()=>import(`./da-CJHVuRVR.js`).then(e=>e.default),[]),"/content/stories/sample-b/film/en.vtt":()=>g(()=>import(`./en-Akh-u1P-.js`).then(e=>e.default),[]),"/content/stories/sample-b/film/film.mp4":()=>g(()=>import(`./film-CWL_1T6S.js`).then(e=>e.default),[]),"/content/stories/sample-b/film/he.vtt":()=>g(()=>import(`./he-rknEpkTq.js`).then(e=>e.default),[]),"/content/stories/sample-b/film/poster.webp":()=>g(()=>import(`./poster-BaabwPMN.js`).then(e=>e.default),[]),"/content/stories/sample-b/pages/01.svg":()=>g(()=>import(`./01-htepEOOO.js`).then(e=>e.default),[]),"/content/stories/sample-b/pages/02.svg":()=>g(()=>import(`./02-CxFsA6cI.js`).then(e=>e.default),[]),"/content/stories/sample-b/pages/03.svg":()=>g(()=>import(`./03-BAbGEGPh.js`).then(e=>e.default),[]),"/content/stories/sample-b/pages/04.svg":()=>g(()=>import(`./04-EQ7juLQr.js`).then(e=>e.default),[]),"/content/stories/sample-b/pages/05.svg":()=>g(()=>import(`./05-DSDwwwR5.js`).then(e=>e.default),[]),"/content/stories/sample-b/pages/06.svg":()=>g(()=>import(`./06-BU1mdCWy.js`).then(e=>e.default),[]),"/content/stories/sample-c/activity/material-books.svg":()=>g(()=>import(`./material-books-BwooBSfv.js`).then(e=>e.default),[]),"/content/stories/sample-c/activity/material-coins.svg":()=>g(()=>import(`./material-coins-C_LoygYd.js`).then(e=>e.default),[]),"/content/stories/sample-c/activity/material-paper.svg":()=>g(()=>import(`./material-paper-DulPmpHw.js`).then(e=>e.default),[]),"/content/stories/sample-c/activity/step-1.svg":()=>g(()=>import(`./step-1-CPdvzr-A.js`).then(e=>e.default),[]),"/content/stories/sample-c/activity/step-2.svg":()=>g(()=>import(`./step-2-PEJNXH7q.js`).then(e=>e.default),[]),"/content/stories/sample-c/activity/step-3.mp4":()=>g(()=>import(`./step-3-CcNEyzMc.js`).then(e=>e.default),[]),"/content/stories/sample-c/activity/step-3.svg":()=>g(()=>import(`./step-3-Bqa-cgJU.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/01.mp3":()=>g(()=>import(`./01-B7gS61mA.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/02.mp3":()=>g(()=>import(`./02-BEWC7cFD.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/03.mp3":()=>g(()=>import(`./03-h_HQdbnp.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/04.mp3":()=>g(()=>import(`./04-kUeL93l_.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/05.mp3":()=>g(()=>import(`./05-tUuyfapA.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/ar/06.mp3":()=>g(()=>import(`./06-BZtPNNGg.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/01.mp3":()=>g(()=>import(`./01-D3MlFF-R.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/02.mp3":()=>g(()=>import(`./02-DzWU5JTc.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/03.mp3":()=>g(()=>import(`./03-B2veQTcJ.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/04.mp3":()=>g(()=>import(`./04-D2L1cA12.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/05.mp3":()=>g(()=>import(`./05-iU-MtAal.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/da/06.mp3":()=>g(()=>import(`./06-NXbjTDH9.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/01.mp3":()=>g(()=>import(`./01-C3QxoF_Q.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/02.mp3":()=>g(()=>import(`./02-D1z2csFH.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/03.mp3":()=>g(()=>import(`./03-BxUy8k_0.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/04.mp3":()=>g(()=>import(`./04-DF5-rMhc.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/05.mp3":()=>g(()=>import(`./05-DeQAM5J4.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/en/06.mp3":()=>g(()=>import(`./06-C4vwm434.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/01.mp3":()=>g(()=>import(`./01-B8_FBg7R.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/02.mp3":()=>g(()=>import(`./02-D9KdUZut.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/03.mp3":()=>g(()=>import(`./03-fvmjMSJb.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/04.mp3":()=>g(()=>import(`./04-C2vyJLd_.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/05.mp3":()=>g(()=>import(`./05-DnBklmIG.js`).then(e=>e.default),[]),"/content/stories/sample-c/audio/he/06.mp3":()=>g(()=>import(`./06-CbcXj5v2.js`).then(e=>e.default),[]),"/content/stories/sample-c/film/ar.vtt":()=>g(()=>import(`./ar-DQplyka2.js`).then(e=>e.default),[]),"/content/stories/sample-c/film/da.vtt":()=>g(()=>import(`./da-CWz4IoWy.js`).then(e=>e.default),[]),"/content/stories/sample-c/film/en.vtt":()=>g(()=>import(`./en-cAq8fsst.js`).then(e=>e.default),[]),"/content/stories/sample-c/film/film.mp4":()=>g(()=>import(`./film-DPp3hNCK.js`).then(e=>e.default),[]),"/content/stories/sample-c/film/he.vtt":()=>g(()=>import(`./he-TlmCKsuT.js`).then(e=>e.default),[]),"/content/stories/sample-c/film/poster.webp":()=>g(()=>import(`./poster-B5kzk0Cz.js`).then(e=>e.default),[]),"/content/stories/sample-c/pages/01.svg":()=>g(()=>import(`./01-C4mA-3nG.js`).then(e=>e.default),[]),"/content/stories/sample-c/pages/02.svg":()=>g(()=>import(`./02-Dz8XbmlP.js`).then(e=>e.default),[]),"/content/stories/sample-c/pages/03.svg":()=>g(()=>import(`./03-DMdrVWuH.js`).then(e=>e.default),[]),"/content/stories/sample-c/pages/04.svg":()=>g(()=>import(`./04-7vBWsta0.js`).then(e=>e.default),[]),"/content/stories/sample-c/pages/05.svg":()=>g(()=>import(`./05-DjtBN31g.js`).then(e=>e.default),[]),"/content/stories/sample-c/pages/06.svg":()=>g(()=>import(`./06-BBi3umK9.js`).then(e=>e.default),[])}),A=[`webp`,`png`,`jpg`,`jpeg`,`svg`],Xe=[`mp3`,`m4a`],Ze=[`mp4`,`webm`],j=e=>String(e).padStart(2,`0`);function M(e,t){try{return JSON.parse(e)}catch{return typeof console<`u`&&console.warn(`[content] ${t}: not valid JSON, skipped`),null}}var N=e=>e in k,P=(e,t)=>t.map(t=>`${e}.${t}`).find(N)??null,F=async e=>e&&k[e]?await k[e]():null;function Qe(){let e=[];for(let[t,n]of Object.entries(Je)){let r=t.slice(17).split(`/`)[0],i=M(n,t);if(!i)continue;let a=[];if(i.id!==r&&a.push(`id "${i.id}" differs from its folder`),Array.isArray(i.ageGroups)&&i.ageGroups.length&&i.ageGroups.every(u)||a.push(`bad ageGroups`),Array.isArray(i.pages)&&i.pages.length||a.push(`no pages`),a.length){console.warn(`[content] ${r}: ${a.join(`; `)}; skipped`);continue}let o=`${D}${r}/`,s=Object.keys(k);e.push({id:i.id,folder:r,story:i,isSample:r.startsWith(`sample-`),features:{listen:s.some(e=>e.startsWith(`${o}audio/`)),film:s.some(e=>e.startsWith(`${o}film/`)&&e.endsWith(`.mp4`)),activity:!!i.activity,filmSoon:!!i.film&&!s.some(e=>e.startsWith(`${o}film/`)&&e.endsWith(`.mp4`))}})}return e.sort((e,t)=>Number(e.isSample)-Number(t.isSample)||e.id.localeCompare(t.id))}var I=Qe(),L=new Map;function $e(e,t){let n=`${D}${e}/${t}.json`,r=L.get(n);if(!r){let e=Ye[n];r=e?e().then(e=>M(e,n)):Promise.resolve(null),L.set(n,r)}return r}async function R(e,n){for(let r of[n,...t.filter(e=>e!==n)]){let t=await $e(e,r);if(t)return{lang:r,json:t}}return null}async function et(e,t){let n=await R(e.folder,t),r=`${D}${e.folder}/`,i=e.story.pages[0],a=P(`${r}cover`,A)??(i?z(r,i.n,i.image):null);return{title:n?.json.title??e.id,teaser:n?.json.teaser??``,coverUrl:await F(a)}}function z(e,t,n){if(n){let t=`${e}${n.replace(/^\.?\//,``)}`;if(N(t))return t}return P(`${e}pages/${j(t)}`,A)}async function tt(e,t,n){let r=P(`${e}audio/${t}/${j(n)}`,Xe),i=`${e}audio/${t}/${j(n)}.json`;if(!r||!O[i])return null;let a=M(await O[i](),i);return!a||!Array.isArray(a.words)||!(a.duration>0)?null:{audioUrl:await F(r),timing:a}}async function nt(e,t){let r=await R(e.folder,t);if(!r)throw new n(`not_found`,`${e.id}: no language file`);let{lang:i,json:a}=r,o=ne(e.story,{[i]:a});o.length&&console.warn(`[content] ${e.id}: ${o.join(`; `)}`);let s=o.filter(e=>!e.includes(`activity`)&&!e.includes(`film line`));if(s.length)throw new n(`not_found`,`${e.id}: ${s[0]}`);let c=`${D}${e.folder}/`,l=await Promise.all(e.story.pages.map(async e=>{let t=a.pages.find(t=>t.n===e.n);return{pageNo:e.n,display:t.text,speech:t.speech||t.text,pictureUrl:await F(z(c,e.n,e.image)),zone:te(e.zone)?e.zone:null,design:ee(e),readAlong:await tt(c,i,e.n)}})),u=null,d=`${c}film/${i}.mp4`,f=N(d)?d:N(`${c}film/film.mp4`)?`${c}film/film.mp4`:null;if(f||e.story.film){let e=`${c}film/${i}.vtt`;u={videoUrl:await F(f),posterUrl:await F(P(`${c}film/poster`,A)),captionsUrl:await F(N(e)?e:null),captionsLang:i}}let p=null,m=e.story.activity;if(m&&a.activity){let e=a.activity;p={title:e.title,goal:e.goal,minutes:m.minutes??null,materials:await Promise.all(e.materials.map(async(e,t)=>{let n=m.materials[t]??`m${t+1}`;return{id:n,label:e,pictureUrl:await F(P(`${c}activity/material-${n}`,A))}})),steps:await Promise.all(m.steps.map(async t=>({n:t.n,caption:e.steps.find(e=>e.n===t.n)?.caption??``,pictureUrl:await F(P(`${c}activity/step-${t.n}`,A)),loopUrl:t.loop?await F(P(`${c}activity/step-${t.n}`,Ze)):null}))),safety:e.safety,forAdult:e.forAdult,inClass:e.inClass}}return{id:e.id,lang:i,title:a.title,credit:e.story.owner===`author`?`author`:`storytime`,isSample:e.isSample,pages:l,film:u,activity:p}}var rt={"2-3":[`a04`,`a01`,`a07`],"4-5":[`b02`,`b01`,`b09`],"6-8":[`c01`,`c03`,`c10`]},B={en:{title:(e,t)=>`Sample story ${e} (ages ${t})`,teaser:`A placeholder for testing access. Not a real story.`,page:e=>`Sample page ${e}. This placeholder text is shown only to accounts with access to this story.`},ar:{title:(e,t)=>`قصة تجريبية ${e} (عمر ${t})`,teaser:`نصّ مؤقت لتجربة الوصول. ليست قصة حقيقية.`,page:e=>`صفحة تجريبية ${e}. هذا النص المؤقت يظهر فقط للحسابات التي لها وصول إلى هذه القصة.`},he:{title:(e,t)=>`סיפור לדוגמה ${e} (גילאי ${t})`,teaser:`טקסט זמני לבדיקת הגישה. זה לא סיפור אמיתי.`,page:e=>`עמוד לדוגמה ${e}. הטקסט הזמני הזה מוצג רק לחשבונות עם גישה לסיפור.`},da:{title:(e,t)=>`Eksempelhistorie ${e} (${t} år)`,teaser:`En pladsholder til at teste adgang. Ikke en rigtig historie.`,page:e=>`Eksempelside ${e}. Denne pladsholdertekst vises kun for konti med adgang til historien.`}};function V(e,t,n,r=`published`){let i=`sample-${e.replace(`-`,``)}-${t}`;return{id:`story-${i}`,slug:i,status:r,number:t,home:e,groups:[{group:e,trial:r===`published`,position:t},...n?[{group:n,trial:!1,position:9}]:[]]}}var H=[V(`2-3`,1),V(`2-3`,2),V(`2-3`,3),V(`4-5`,1,`2-3`),V(`4-5`,2),V(`4-5`,3,`6-8`),V(`6-8`,1,`4-5`),V(`6-8`,2),V(`6-8`,3),V(`4-5`,4,void 0,`draft`)],U=(e,t)=>B[t].title(e.number,e.home.replace(`-`,`–`)),it=e=>B[e].teaser,at=e=>[1,2].map(t=>({pageNo:t,display:B[e].page(t),speech:B[e].page(t),pictureUrl:null,zone:null,readAlong:null}));function W(){let e=new Map;return{get:t=>e.get(t)??null,set:(t,n)=>void e.set(t,n),remove:t=>void e.delete(t)}}function ot(){let e=W(),t=()=>{try{return typeof localStorage>`u`?null:localStorage}catch{return null}};return{get:n=>{try{return t()?.getItem(n)??e.get(n)}catch{return e.get(n)}},set:(n,r)=>{try{let i=t();i?i.setItem(n,r):e.set(n,r)}catch{e.set(n,r)}},remove:n=>{try{t()?.removeItem(n)}catch{}e.remove(n)}}}var G=`storytime.local.v1`,st=`storytime.dev.clockOffsetMs`,ct=24,K=1,lt=60,ut=10;function q(e,t,r,i){if(t.status!==`active`)throw new n(`pass_not_active`);let a=e.orders.find(e=>e.id===t.orderId),s={...t,paidAt:a?.paidAt??null,amountAgorot:a?.amountAgorot??0};if(!o(s,r))throw new n(`cancel_window_closed`);t.status=`cancelled`,t.cancelledAt=r;let c=new Date(t.endsAt).getTime()-Math.max(new Date(r).getTime(),new Date(t.startsAt).getTime());if(c>0)for(let n of e.passes)n.id===t.id||n.accountId!==t.accountId||n.ageGroup!==t.ageGroup||n.status!==`active`||n.startsAt<t.endsAt||(n.startsAt=new Date(new Date(n.startsAt).getTime()-c).toISOString(),n.endsAt=new Date(new Date(n.endsAt).getTime()-c).toISOString());let l=Z();e.refunds.push({id:l,orderId:t.orderId,passId:t.id,amountAgorot:s.amountAgorot,feeAgorot:null,status:`requested`,requestedAt:r});let u=e.users.find(e=>e.id===t.accountId);return u&&e.outbox.push({id:Z(),to:u.email,template:`cancellation`,lang:i,link:null,createdAt:r}),l}function J(e=I,t=rt){let n=[];e.forEach((e,t)=>{let r=(e.isSample?-50:-100)+t;n.push({id:e.id,slug:e.id,status:`published`,source:`content`,groups:e.story.ageGroups.map(e=>({group:e,trial:!1,position:r})),eligible:new Set(e.story.ageGroups)})});for(let e of H)n.push({id:e.id,slug:e.slug,status:e.status,source:`seed`,groups:e.groups.map(e=>({...e,trial:!1})),eligible:new Set(e.groups.filter(e=>e.trial).map(e=>e.group))});for(let e of[`2-3`,`4-5`,`6-8`]){let r=n.filter(t=>t.status===`published`&&t.groups.some(t=>t.group===e)),i=t[e].map(e=>r.find(t=>t.id===e)).filter(e=>!!e);i.length===3?i.forEach((t,n)=>{let r=t.groups.find(t=>t.group===e);r.trial=!0,r.position=-200+n}):r.filter(t=>t.eligible.has(e)).map(t=>({r:t,g:t.groups.find(t=>t.group===e)})).sort((e,t)=>e.g.position-t.g.position).slice(0,3).forEach(({g:e})=>e.trial=!0)}return n.map(({eligible:e,...t})=>t)}var Y=J(),X=()=>({version:1,users:[],profiles:{},learners:[],consents:[],trials:[],orders:[],payments:[],passes:[],refunds:[],providerEvents:[],cancellationRequests:[],outbox:[],tokens:[],deletionRequests:[],failedSignIns:{},progress:[]}),Z=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`,Q=e=>e.trim().toLowerCase();async function $(e,t){let n=new TextEncoder().encode(`${t}:${e}`),r=await globalThis.crypto.subtle.digest(`SHA-256`,n);return Array.from(new Uint8Array(r),e=>e.toString(16).padStart(2,`0`)).join(``)}var dt=class{kv;demoAccount;constructor(e,t=!0){this.kv=e,this.demoAccount=t}now(){let e=Number(this.kv.get(`storytime.dev.clockOffsetMs`)??0)||0;return new Date(Date.now()+e).toISOString()}read(){let e=this.readStored();return this.demoAccount&&se(e,this.now()),e}readStored(){let e=this.kv.get(G);if(!e)return X();try{let t=JSON.parse(e);return t?.version===1?{...X(),...t}:X()}catch{return X()}}write(e){this.kv.set(G,JSON.stringify(e))}tx(e){let t=this.read(),n=e(t);return this.write(t),n}outbox(){return this.read().outbox}async signUp(e,t){let r=Q(e.email);if(!h(r))throw new n(`invalid_email`);if(e.password.length<8)throw new n(`weak_password`);if(e.termsVersion!==`draft-2026-11-25`||!e.adult)throw new n(`terms_required`);let i=Z(),a=await $(e.password,i);return this.tx(o=>{if(o.users.find(e=>e.email===r))throw new n(`email_taken`);let s=this.now(),c=Z();o.users.push({id:c,email:r,salt:i,hash:a,confirmedAt:null,createdAt:s}),o.profiles[c]={role:e.role,language:e.language,storyLanguage:null,onboardedAt:null,createdAt:s},o.consents.push({id:Z(),accountId:c,kind:`terms`,granted:!0,termsVersion:e.termsVersion,source:`sign-up`,createdAt:s},{id:Z(),accountId:c,kind:`adult`,granted:!0,termsVersion:null,source:`sign-up`,createdAt:s},{id:Z(),accountId:c,kind:`marketing`,granted:e.marketing,termsVersion:null,source:`sign-up`,createdAt:s}),this.sendLink(o,c,r,`signup`,e.language,t)})}sendLink(e,t,r,i,a,o){let s=this.now(),c=e.tokens.filter(e=>e.userId===t&&e.kind===i).at(-1);if(c&&new Date(s).getTime()-new Date(c.createdAt).getTime()<6e4)throw new n(`rate_limited`);let l=Z().replace(/-/g,``),u=i===`signup`?24:1;e.tokens.push({token:l,userId:t,kind:i,createdAt:s,expiresAt:new Date(new Date(s).getTime()+u*36e5).toISOString(),usedAt:null});let d=i===`signup`?`auth/confirm`:`auth/reset`;e.outbox.push({id:Z(),to:r,template:i===`signup`?`confirm`:`reset`,lang:a,link:`${o}${a}/${d}/?token=${l}`,createdAt:s})}resendConfirmation(e,t,n){this.tx(r=>{let i=r.users.find(t=>t.email===Q(e));i&&!i.confirmedAt&&this.sendLink(r,i.id,i.email,`signup`,t,n)})}requestPasswordReset(e,t,r){if(!h(e))throw new n(`invalid_email`);this.tx(n=>{let i=n.users.find(t=>t.email===Q(e));i&&this.sendLink(n,i.id,i.email,`recovery`,t,r)})}completeLink(e,t){return this.tx(r=>{let i=r.tokens.find(n=>n.token===t&&n.kind===e),a=i&&r.users.find(e=>e.id===i.userId);if(!i||!a||i.usedAt||new Date(this.now())>=new Date(i.expiresAt))throw new n(`link_expired`);if(i.usedAt=this.now(),e===`email_change`){let e=Q(i.newEmail??``);if(!h(e))throw new n(`link_expired`);if(r.users.some(t=>t.id!==a.id&&t.email===e))throw new n(`email_taken`);let t=a.email;a.email=e;for(let e of r.tokens)e.userId===a.id&&e.kind===`email_change`&&!e.usedAt&&(e.usedAt=this.now());return r.outbox.push({id:Z(),to:t,template:`email_changed`,lang:r.profiles[a.id]?.language??`en`,link:null,createdAt:this.now()}),{userId:a.id,email:a.email}}return e!==`signup`&&a.confirmedAt||(a.confirmedAt=a.confirmedAt??this.now()),{userId:a.id,email:a.email}})}async signIn(e,t){let r=Q(e),i=this.read(),a=new Date(this.now()).getTime()-9e5,o=(i.failedSignIns[r]??[]).filter(e=>new Date(e).getTime()>a);if(o.length>=ut)throw new n(`rate_limited`);let s=i.users.find(e=>e.email===r);if(!(s&&await $(t,s.salt)===s.hash)||!s)throw this.tx(e=>void(e.failedSignIns[r]=[...o,this.now()])),new n(`wrong_credentials`);if(!s.confirmedAt)throw new n(`email_unconfirmed`);return this.tx(e=>void delete e.failedSignIns[r]),{userId:s.id,email:s.email}}async setPassword(e,t){let r=this.requireUser(e);if(t.length<8)throw new n(`weak_password`);let i=Z(),a=await $(t,i);this.tx(e=>{let t=e.users.find(e=>e.id===r);if(!t)throw new n(`not_signed_in`);t.salt=i,t.hash=a})}requestEmailChange(e,t,r,i){let a=this.requireUser(e),o=Q(t);if(!h(o))throw new n(`invalid_email`);this.tx(e=>{let t=e.users.find(e=>e.id===a);if(o===t.email)throw new n(`unknown`,`same_email`);if(e.users.some(e=>e.email===o))throw new n(`email_taken`);let s=this.now(),c=e.tokens.filter(e=>e.userId===a&&e.kind===`email_change`).at(-1);if(c&&new Date(s).getTime()-new Date(c.createdAt).getTime()<6e4)throw new n(`rate_limited`);let l=Z().replace(/-/g,``);e.tokens.push({token:l,userId:a,kind:`email_change`,newEmail:o,createdAt:s,expiresAt:new Date(new Date(s).getTime()+864e5).toISOString(),usedAt:null}),e.outbox.push({id:Z(),to:o,template:`email_change`,lang:r,link:`${i}${r}/auth/confirm-email/?token=${l}`,createdAt:s})})}userExists(e){return this.read().users.some(t=>t.id===e)}requireUser(e){if(!e||!this.userExists(e))throw new n(`not_signed_in`);return e}getAccount(e){let t=this.requireUser(e),n=this.read(),r=n.users.find(e=>e.id===t),i=n.profiles[t],a=n.consents.filter(e=>e.accountId===t&&e.kind===`marketing`).at(-1);return{id:t,email:r.email,role:i.role,language:i.language,storyLanguage:i.storyLanguage,onboardedAt:i.onboardedAt,marketingOptIn:!!a?.granted,createdAt:i.createdAt,prefs:d(i.prefs)}}updateAccount(t,n){let r=this.requireUser(t);return this.tx(t=>{let i=t.profiles[r];n.prefs&&(i.prefs=d({...d(i.prefs),...d(n.prefs)})),n.language&&e(n.language)&&(i.language=n.language),n.storyLanguage&&e(n.storyLanguage)&&(i.storyLanguage=n.storyLanguage),n.onboarded&&(i.onboardedAt=i.onboardedAt??this.now())}),this.getAccount(r)}setRole(e,t){let r=this.requireUser(e);this.tx(e=>{let i=e.profiles[r];if(i.role===`owner`)throw new n(`unknown`,`role_not_allowed`);if(e.learners.some(e=>e.accountId===r))throw new n(`role_locked`);i.role=t})}setMarketing(e,t){let n=this.requireUser(e);this.tx(e=>void e.consents.push({id:Z(),accountId:n,kind:`marketing`,granted:t,termsVersion:null,source:`settings`,createdAt:this.now()}))}listLearners(e){let t=this.requireUser(e);return this.read().learners.filter(e=>e.accountId===t).map(({id:e,kind:t,name:n,ageGroup:r})=>({id:e,kind:t,name:n,ageGroup:r}))}addLearner(e,t){let r=this.requireUser(e),i=t.name.trim();if(!i||i.length>40||!u(t.ageGroup))throw new n(`unknown`,`bad_learner`);return this.tx(e=>{if(e.learners.filter(e=>e.accountId===r).length>=5)throw new n(`profile_limit`);let a=p(e.profiles[r].role),o={id:Z(),accountId:r,kind:a,name:i,ageGroup:t.ageGroup,createdAt:this.now()};return e.learners.push(o),{id:o.id,kind:a,name:i,ageGroup:o.ageGroup}})}updateLearner(e,t,r){let i=this.requireUser(e);return this.tx(e=>{let a=e.learners.find(e=>e.id===t&&e.accountId===i);if(!a)throw new n(`not_found`);if(r.name!==void 0){let e=r.name.trim();if(!e||e.length>40)throw new n(`unknown`,`bad_learner`);a.name=e}return r.ageGroup&&u(r.ageGroup)&&(a.ageGroup=r.ageGroup),{id:a.id,kind:a.kind,name:a.name,ageGroup:a.ageGroup}})}removeLearner(e,t){let n=this.requireUser(e);this.tx(e=>{e.learners.some(e=>e.id===t&&e.accountId===n)&&(e.learners=e.learners.filter(e=>e.id!==t),e.progress=e.progress.filter(e=>e.learnerId!==t),e.favourites=(e.favourites??[]).filter(e=>e.learnerId!==t))})}exportMyData(e){let t=this.requireUser(e),n=this.read(),r=n.orders.filter(e=>e.accountId===t),i=new Set(r.map(e=>e.id));return{exported_at:this.now(),email:n.users.find(e=>e.id===t).email,profile:(({email:e,...t})=>t)(this.getAccount(t)),children:this.listLearners(t),consents:n.consents.filter(e=>e.accountId===t),trial:n.trials.find(e=>e.accountId===t)??null,orders:r,payments:n.payments.filter(e=>i.has(e.orderId)),passes:n.passes.filter(e=>e.accountId===t),refunds:n.refunds.filter(e=>i.has(e.orderId)),progress:n.progress.filter(e=>e.accountId===t).map(({accountId:e,...t})=>t),favourites:(n.favourites??[]).filter(e=>e.accountId===t).map(({accountId:e,...t})=>t),note:`Test mode: this data lives only in this browser.`}}async emailHash(e){let t=this.tx(e=>e.ledgerSalt??=Z());return $(Q(e),t)}async deleteAccount(e,t){let n=this.requireUser(e),r=await this.emailHash(this.read().users.find(e=>e.id===n).email);this.tx(e=>{let i=e.users.find(e=>e.id===n);e.deletionRequests.push({id:Z(),requestedAt:this.now(),completedAt:this.now()});for(let t of e.outbox)t.to!==null&&Q(t.to)===Q(i.email)&&(t.to=null,t.toHash=r,t.link=null);e.outbox.push({id:Z(),to:null,toHash:r,template:`deleted`,lang:t,link:null,createdAt:this.now()}),e.users=e.users.filter(e=>e.id!==n),delete e.profiles[n],e.learners=e.learners.filter(e=>e.accountId!==n),e.consents=e.consents.filter(e=>e.accountId!==n),e.trials=e.trials.filter(e=>e.accountId!==n),e.passes=e.passes.filter(e=>e.accountId!==n),e.progress=e.progress.filter(e=>e.accountId!==n),e.favourites=(e.favourites??[]).filter(e=>e.accountId!==n),e.tokens=e.tokens.filter(e=>e.userId!==n);for(let t of e.orders)t.accountId===n&&(t.accountId=null)})}access(e){let t=this.requireUser(e),n=this.read(),r=n.trials.find(e=>e.accountId===t),i=new Set(n.progress.filter(e=>e.accountId===t&&(e.lastPage!==null||e.filmWatched||e.activityDone)).map(e=>e.storyId));return{now:this.now(),role:n.profiles[t].role,trial:r?{id:r.id,ageGroup:r.ageGroup,startedAt:r.startedAt,endsAt:r.endsAt,storyIds:r.storyIds}:null,passes:n.passes.filter(e=>e.accountId===t).map(e=>this.passOut(n,e)),trialOpened:r?r.storyIds.filter(e=>i.has(e)):[]}}passOut(e,t){let n=e.orders.find(e=>e.id===t.orderId);return{id:t.id,orderId:t.orderId,ageGroup:t.ageGroup,months:t.months,startsAt:t.startsAt,endsAt:t.endsAt,status:t.status,paidAt:n?.paidAt??null,amountAgorot:n?.amountAgorot??0}}async listStories(e,t,n){let r=this.requireUser(e),i=this.read().profiles[r].role===`owner`,a=Y.filter(e=>(e.status===`published`||i)&&(!n||e.groups.some(e=>e.group===n))).sort((e,t)=>(e.groups.find(e=>e.group===n)?.position??Math.min(...e.groups.map(e=>e.position)))-(t.groups.find(e=>e.group===n)?.position??Math.min(...t.groups.map(e=>e.position))));return Promise.all(a.map(async e=>{let n={id:e.id,slug:e.slug,ageGroups:e.groups.map(e=>e.group),trialIn:e.groups.filter(e=>e.trial).map(e=>e.group)},r=e.source===`content`?I.find(t=>t.id===e.id):void 0;if(r)return{...n,...await et(r,t),isSample:r.isSample,credit:r.story.owner===`author`?`author`:`storytime`,features:r.features};let i=H.find(t=>t.id===e.id);return{...n,title:U(i,t),teaser:it(t),isSample:!0,credit:`storytime`,coverUrl:null,features:{listen:!1,film:!1,activity:!1}}}))}async getStoryContent(e,t,r){let a=this.requireUser(e),o=Y.find(e=>e.id===t);if(!o)throw new n(`not_found`);let s={id:o.id,published:o.status===`published`,ageGroups:o.groups.map(e=>e.group)};if(!i(this.access(a),s))throw new n(`locked`);let c=o.source===`content`?I.find(e=>e.id===o.id):void 0;if(c)return nt(c,r);let l=H.find(e=>e.id===o.id);return{id:o.id,lang:r,title:U(l,r),credit:`storytime`,isSample:!0,pages:at(r),film:null,activity:null}}ownLearner(e,t,r){if(!e.learners.some(e=>e.id===r&&e.accountId===t))throw new n(`not_found`)}listProgress(e,t){let n=this.requireUser(e),r=this.read();return this.ownLearner(r,n,t),r.progress.filter(e=>e.learnerId===t).map(({learnerId:e,accountId:t,...n})=>({...n,filmPositionS:n.filmPositionS??null}))}saveProgress(e,t,r,i){let a=this.requireUser(e);if(!Y.some(e=>e.id===r))throw new n(`not_found`);return this.tx(e=>{this.ownLearner(e,a,t);let o=e.progress.find(e=>e.learnerId===t&&e.storyId===r);if(o||(o={learnerId:t,accountId:a,storyId:r,lastPage:null,filmWatched:!1,activityDone:!1,filmPositionS:null,updatedAt:this.now()},e.progress.push(o)),i.lastPage!==void 0&&(o.lastPage=i.lastPage===null?null:Math.max(1,Math.round(i.lastPage))),i.filmWatched!==void 0&&(o.filmWatched=o.filmWatched||i.filmWatched),i.activityDone!==void 0&&(o.activityDone=i.activityDone),i.filmPositionS!==void 0){let e=i.filmPositionS===null?null:Math.round(i.filmPositionS);if(e!==null&&!(e>=0&&e<=36e3))throw new n(`unknown`,`bad_film_position`);o.filmPositionS=e}o.updatedAt=this.now();let{learnerId:s,accountId:c,...l}=o;return{...l,filmPositionS:l.filmPositionS??null}})}listFavourites(e,t){let n=this.requireUser(e),r=this.read();return this.ownLearner(r,n,t),(r.favourites??[]).filter(e=>e.learnerId===t).sort((e,t)=>t.createdAt.localeCompare(e.createdAt)).map(e=>e.storyId)}setFavourite(e,t,r,i){let a=this.requireUser(e);if(!Y.some(e=>e.id===r))throw new n(`not_found`);this.tx(e=>{this.ownLearner(e,a,t);let n=e.favourites??=[],o=n.findIndex(e=>e.learnerId===t&&e.storyId===r);i&&o<0&&n.push({learnerId:t,accountId:a,storyId:r,createdAt:this.now()}),!i&&o>=0&&n.splice(o,1)})}async startTrial(e,t){let r=this.requireUser(e);if(!u(t))throw new n(`unknown`,`bad_age_group`);let i=this.tx(e=>e.ledgerSalt??=Z()),a=await $(Q(this.read().users.find(e=>e.id===r).email),i);return this.tx(e=>{if(e.trials.some(e=>e.accountId===r)||e.trialLedger?.some(e=>e.emailHash===a))throw new n(`trial_used`);let i=Y.filter(e=>e.status===`published`).flatMap(e=>e.groups.filter(e=>e.group===t&&e.trial).map(t=>({id:e.id,pos:t.position}))).sort((e,t)=>e.pos-t.pos).slice(0,3).map(e=>e.id);if(!i.length)throw new n(`no_trial_stories`);let o=this.now(),s={id:Z(),accountId:r,ageGroup:t,startedAt:o,endsAt:c(o,3),storyIds:i};return e.trials.push(s),(e.trialLedger??=[]).push({emailHash:a,usedOn:o.slice(0,10)}),{id:s.id,ageGroup:t,startedAt:s.startedAt,endsAt:s.endsAt,storyIds:i}})}listPrices(){let e=this.read().prices??[];return m.map(t=>({...t,priceAgorot:e.find(e=>e.ageGroup===t.ageGroup&&e.months===t.months)?.priceAgorot??null}))}createOrder(e,t){let r=this.requireUser(e);if(!u(t.ageGroup)||!f(t.months))throw new n(`unknown`,`bad_plan`);if(t.termsVersion!==`draft-2026-11-25`)throw new n(`terms_required`);if(t.provider!==`test`)throw new n(`unknown`,`provider_not_connected`);let i=this.listPrices().find(e=>e.ageGroup===t.ageGroup&&e.months===t.months).priceAgorot;if((t.expectedAgorot??null)!==i)throw new n(`price_changed`);return this.tx(e=>{let a=this.now(),o=new Date(a).getTime()-36e5;if(e.orders.filter(e=>e.accountId===r&&e.status===`pending`&&new Date(e.createdAt).getTime()>o).length>=5)throw new n(`rate_limited`);let s={id:Z(),accountId:r,ageGroup:t.ageGroup,months:t.months,amountAgorot:i??0,priceWasPlaceholder:i===null,provider:t.provider,status:`pending`,createdAt:a,paidAt:null,termsVersion:t.termsVersion};return e.orders.push(s),e.consents.push({id:Z(),accountId:r,kind:`terms`,granted:!0,termsVersion:t.termsVersion,source:`checkout`,createdAt:a}),this.orderOut(s)})}orderOut(e){let{accountId:t,termsVersion:n,...r}=e;return r}getOrder(e,t){let r=this.requireUser(e),i=this.read().orders.find(e=>e.id===t&&e.accountId===r);if(!i)throw new n(`not_found`);return this.orderOut(i)}listOrders(e){let t=this.requireUser(e),n=this.read();return n.orders.filter(e=>e.accountId===t).map(e=>{let t=n.refunds.filter(t=>t.orderId===e.id).sort((e,t)=>t.requestedAt.localeCompare(e.requestedAt))[0],r=t?{status:t.status,amountAgorot:t.amountAgorot,feeAgorot:t.feeAgorot,requestedAt:t.requestedAt,issuedAt:t.issuedAt??null,note:t.note??null}:null;return{...this.orderOut(e),refund:r}}).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}handleProviderEvent(e,t=`en`){this.tx(r=>{let i=r.providerEvents.find(t=>t.provider===e.provider&&t.eventId===e.eventId);if(i&&i.orderId!==e.orderId)throw new n(`unknown`,`event_order_mismatch`);if(i)return;r.providerEvents.push({provider:e.provider,eventId:e.eventId,orderId:e.orderId,kind:e.kind,receivedAt:this.now()});let o=r.orders.find(t=>t.id===e.orderId);if(!o)throw new n(`not_found`,`order`);if(o.provider!==e.provider)throw new n(`unknown`,`provider_mismatch`);if(e.kind!==`payment_succeeded`){o.status===`pending`&&(o.status=e.kind===`payment_failed`?`failed`:`cancelled`);return}if(o.status===`paid`)return;if(o.status!==`pending`&&o.status!==`failed`&&o.status!==`cancelled`)throw new n(`unknown`,`order_not_pending`);if(e.amountAgorot!==o.amountAgorot)throw new n(`unknown`,`amount_mismatch`);if(!o.accountId)throw new n(`unknown`,`account_gone`);let s=this.now();r.payments.push({id:Z(),orderId:o.id,provider:e.provider,providerPaymentId:e.providerPaymentId,amountAgorot:e.amountAgorot,createdAt:s}),o.status=`paid`,o.paidAt=s;let c=r.passes.filter(e=>e.accountId===o.accountId).map(e=>this.passOut(r,e)),{startsAt:l,endsAt:u}=a(c,o.ageGroup,o.months,s);r.passes.push({id:Z(),accountId:o.accountId,orderId:o.id,ageGroup:o.ageGroup,months:o.months,startsAt:l,endsAt:u,status:`active`,cancelledAt:null});let d=r.users.find(e=>e.id===o.accountId);d&&r.outbox.push({id:Z(),to:d.email,template:`purchase`,lang:t,link:null,createdAt:s})})}cancelPurchase(e,t,r){let i=this.requireUser(e);this.tx(e=>{let a=e.passes.find(e=>e.id===t&&e.accountId===i);if(!a)throw new n(`not_found`);q(e,a,this.now(),r)})}requestCancellation(e){if(!h(e.email))throw new n(`invalid_email`);if(!e.orderRef.trim())throw new n(`unknown`,`order_ref_required`);this.tx(t=>{let r=new Date(this.now()).getTime()-36e5;if(t.cancellationRequests.filter(t=>Q(t.email)===Q(e.email)&&new Date(t.createdAt).getTime()>r).length>=3)throw new n(`rate_limited`);t.cancellationRequests.push({id:Z(),email:e.email.trim(),orderRef:e.orderRef.trim(),message:e.message?.trim()||null,createdAt:this.now()})})}sendContactMessage(e){if(!h(e.email))throw new n(`invalid_email`);let t=e.message.trim();if(!t||t.length>2e3)throw new n(`unknown`,`message_length`);this.tx(r=>{let i=r.contactMessages??=[],a=new Date(this.now()).getTime()-36e5;if(i.filter(t=>Q(t.email)===Q(e.email)&&new Date(t.createdAt).getTime()>a).length>=3)throw new n(`rate_limited`);i.push({id:Z(),name:e.name?.trim().slice(0,100)||null,email:e.email.trim(),lang:e.lang,message:t,createdAt:this.now()})})}hasCurrentPass(e){return this.access(e).passes.some(e=>s(e,this.now()))}};export{Y as CATALOGUE,st as CLOCK_KEY,ct as CONFIRM_LINK_HOURS,G as DB_KEY,dt as LocalServer,lt as RESEND_COOLDOWN_S,K as RESET_LINK_HOURS,l as TERMS_VERSION,ot as browserKv,J as buildCatalogue,q as cancelPass,W as memoryKv,_ as n,v as t};