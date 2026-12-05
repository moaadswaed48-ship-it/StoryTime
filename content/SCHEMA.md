# Story content format (the contract between the Story Room, the Studio and the site)

One folder per story: `content/stories/<id>/` (`<id>` is the outline id in lowercase, e.g. `a04`).
Text is never baked into pictures. Pictures carry no words, so one picture serves all four languages.

## `story.json` (language-neutral; written by the Story Room, pictures added by the Studio)
```jsonc
{
  "id": "a04",
  "ageGroups": ["2-3"],                // one or more of "2-3", "4-5", "6-8"
  "owner": "storytime",                // or "author" for the author's own story
  "lesson": "one line, English, internal",
  "cast": ["sami", "sami-grandpa"],    // character sheet ids (sheets live in content/stories/<id>/cast.json)
  "pages": [
    {
      "n": 1,
      "art": "What the picture shows: place, light, who, what they do, the feeling. English, for the Studio.",
      "zone": { "side": "start", "v": "bottom", "size": "m" },
      // where the calm area for words sits: side "start" | "end" | "full" (start = right in Arabic and Hebrew),
      // v "top" | "middle" | "bottom", size "s" | "m" | "l". The layout mirrors by direction; the art does not flip.
      "layout": "corner",              // how words and picture sit together: see "Page layouts" below
      "areas": [{ "side": "left", "v": "top" }],   // optional: where the layout's block(s) of words go
      "keep": [[0.3, 0.4, 0.25, 0.3]], // parts of the picture words never cover: [x, y, w, h] as shares of the picture
      "image": null                    // filled by the Studio export: path of the rendered picture
    }
  ],
  "film": {
    "targetSeconds": 150,
    "shots": [
      {
        "n": 1,
        "page": 1,                     // which book page this shot grows from (or null)
        "action": "What moves and how the camera moves. English, for the Studio.",
        "sound": ["footsteps on gravel", "a bee"],
        "lines": ["f01", "f02"]        // ids of film lines spoken during this shot
      }
    ]
  },
  "activity": {
    "minutes": 10,
    "materials": ["cushion", "plastic cup"],   // internal ids, English
    "steps": [ { "n": 1, "picture": "What the instruction picture shows. English.", "loop": false } ],
    "checkedAgainst": "docs/story-room/age-2-3.md safety list, date"
  }
}
```

## `<lang>.json` for `ar`, `he`, `en`, `da` (written natively per language, same shape in all four)
```jsonc
{
  "title": "…",
  "names": { "sami": "…", "sami-grandpa": "…" },
  "pages": [
    { "n": 1, "text": "What the reader sees.", "speech": "What the future voice reads." }
    // Arabic and Hebrew: "text" carries the light vowel marks, "speech" the full marks. English and Danish: the
    // two are the same unless a word needs a pronunciation hint.
  ],
  "film": [
    { "id": "f01", "speaker": "narrator", "text": "…", "speech": "…", "emotion": "warm, slow" }
    // speaker is "narrator" or a cast id. The film script is its own text, not a copy of the book.
    // Captions on screen are the "text" of the line being spoken.
  ],
  "activity": {
    "title": "…",
    "goal": "One line: what the child learns.",
    "materials": ["…"],
    "steps": [ { "n": 1, "caption": "Very short. FAQ tone." } ],
    "safety": "One or two plain lines.",
    "forAdult": "The whole idea explained to the parent or teacher: why this activity, what to watch for, how to make it easier or harder.",
    "inClass": "How a teacher does it with a group."
  }
}
```

## Page layouts (`layout`, `areas`, `keep`)
A picture book is not "picture above, words below" on every page. Each page names one of five layouts, chosen for its
picture, and the book varies them. The words are always real text over the picture (never painted into it).

| `layout` | What the reader does | The picture must give |
|---|---|---|
| `corner` | The picture fills the page. The words float in one calm corner on a soft, rounded pool of paper that fades into the picture. | One calm corner, about half the page wide and a third of it tall. |
| `split` | The first sentences sit in one calm area and the rest in another (for example top right and bottom), each on its own pool. The cut is at a sentence end, as near the middle as the sentences allow. | Two calm areas, with the subject between them. Every language's text for the page needs at least two sentences. |
| `wrap` | The words flow round the subject: each line is as long as the subject leaves room for, so the edge of the text follows its curve (like "tight" wrapping in a word processor). | A subject (or a prop such as a balcony) that reaches into the calm area from one side, listed in `keep`. |
| `wave` | The picture ends in a soft, hand-drawn wave and the words sit on the paper past it. Every page has its own wave. | A calm strip across the whole top or bottom: `zone.side` is `"full"`, `zone.v` is `"top"` or `"bottom"`. |
| `band` | The classic soft band across the top or bottom. Use it sparingly. | A calm strip across the top or bottom. |

- **`zone`** stays the page's main calm area. It places `corner`, `wave` and `band`, and it is where the words go when a
  layout cannot be used (see "Stepping down").
- **`areas`** (optional) places the blocks of a layout when they differ from the zone: one place for `corner` and
  `wrap`, two for `split` (first sentences, then the rest; default top-start and bottom-end). A place is
  `{ "side", "v" }`. `side` is `"start"` or `"end"` (mirrors with the reading direction: start is right in Arabic and
  Hebrew), `"left"` or `"right"` (stays with the picture in every language), or `"full"`. The picture never flips, so
  use `left`/`right` when only one side of the picture is calm, and `start`/`end` only when both sides are. Inside its
  block the text always starts at the reading side.
- **`keep`** lists the parts of the picture the words must never cover: every face, and the key action or object of
  the page (the thing the text is about). Each is a box `[x, y, w, h]` in shares of the picture's width and height,
  from its top left. Draw the box snug; the reader adds the air. A drawn page with a layout must have at least one.
- **Stepping down.** The reader never shrinks the type below the age group's minimum and never lets words touch a
  `keep` box. If a layout cannot hold the words that way (a small phone, a longer language, a larger chosen text
  size), it uses the simpler one: `wrap` and `split` become `corner`, and every layout becomes the `band` in `zone`.
  Only that last band may grow over the picture, and only when even the whole page is too small does it scroll, with
  the visible "More" button.
- **Variety.** In a designed book every page has a layout, no layout is on more than half the pages, and no three
  pages in a row share one (`storytool.py check` enforces this).
- **For the Studio.** Compose each picture for its page's layout: leave the calm areas truly calm (flat wall, sky,
  pavement, soft focus), keep faces and the key action out of them and inside the middle of the page (the sides are
  cropped on a phone, the top and bottom on a wide screen), and write the calm areas into the page's `art` line.

## Rules
- All four language files have identical `pages[].n`, `film[].id` and `activity.steps[].n`.
- The author's own story has only `ar.json`, with `text` byte-identical to her manuscript and no `speech` marks added.
- Nothing in these files may be shown to a signed-out or lapsed account; they are loaded through the data layer.
