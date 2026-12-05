# Community research, December 2026

Researched 5 Dec 2026 for StoryTime. Sources: Firecrawl web and news search, page reads, and X search through Firecrawl.
**Honest limits:** X pages returned only titles and snippets (no full threads, no reliable dates). Facebook and Instagram hits were ignored except as pointers. Prices differ between sources, so ranges are given. Anything not dated Oct 2026 or later is marked **[older]**; anything I could not confirm from a primary page is marked **[unverified]**. Nothing here has been installed or tested yet.

## In short: what to adopt

1. **3D route: Meshy 7.1 (Pro plan, $20) for image to 3D, then Meshy auto-rig with its own animation library.** It is the only tool in the research that does model, rig and ready-made gestures in one place, and it says very stylised proportions (head three times the body) can still rig if joint points are placed by hand. Estimated total for 9 characters: about $20-60 (details in section 1).
2. **Run a one-character pilot first** (about $1-4 on fal or Meshy) before buying credits for all nine. No source tested Pixar-style sheets, so quality on our look is **[unverified]**.
3. **Feed the 3D tool clean multi-view pictures from Nano Banana Pro:** one character, plain background, A-pose, front, side and back. Reviews agree the input decides most of the result.
4. **Web-ready step is mandatory:** shrink textures to 2K WebP or KTX2, Meshopt-compress, normalise scale and floor position (glTF Transform CLI). Raw AI models are several MB each.
5. **In three.js use React Three Fiber with drei `useGLTF` and `useAnimations`,** clone characters with SkeletonUtils, and keep one shared animation file for all nine (Meshy's own tutorial does this).
6. **Design skills: install `frontend-design` (Anthropic) plus `impeccable` (v4.13.1, 2 Dec 2026) plus Emil Kowalski's skills.** Add `ui-ux-pro-max` only as a lookup source. The community pattern is: frontend-design for direction, impeccable to polish and audit, Emil for motion detail. Read each skill's code first (project rule 10).
7. **Nano Banana Pro consistency: build one character sheet per character, pass the sheet plus place reference as image inputs on every page, and edit instead of regenerating.** It accepts up to 14 reference images.
8. **Cut picture cost:** Pro is $0.134 per 1K/2K image, $0.067 with the batch route. Draft layouts on a cheaper model, finish final pages on Pro **[unverified for our style]**.
9. **Text around art: `float` + `shape-outside: url(art.webp)` + `shape-margin` + `shape-image-threshold`,** using logical floats (`inline-start`/`inline-end`) so Arabic and Hebrew mirror. Needs transparent cut-out art; rotated images must have rotation baked in.
10. **Also useful:** run `npx impeccable detect` on built pages as a "no AI-slop" check; use Fable's official prompting guide to clean our CLAUDE.md and skills; verify what "Fable 5.2 goes paid" means for the owner's plan.

---

## 1. 3D characters from a reference picture

### Tools people use now

| Tool | Notes | Price (all **[unverified]** unless on an official page) | Source and date |
|---|---|---|---|
| **Meshy 7.1** | Best textures for painted looks; quad remesh; A/T-pose option; own auto-rig and animation library (humanoid widest). Meshy 7 retires on the API 31 Dec 2026, so use `meshy-7.1`. | Pro $20/month, 1,000 credits. Image to 3D 20 credits (mesh) or about 30 (textured, 2K). Rig 5 credits, animation 3 per action. Sources disagree (one says $28/month, Meshy 6 at 40 credits). | [Review, 29 Nov 2026](https://threejsresources.com/blog/meshy-ai-image-to-3d-review); [API pricing](https://docs.meshy.ai/en/api/pricing); [pricing page](https://www.meshy.ai/pricing) |
| **Tripo 3.1 / H3.1 / Smart Mesh** | Fast, clean low-poly, own auto-rig (humanoid, quadruped, others). Free models public; its own pages disagree on commercial use. | About $19.90/month for 3,000 credits (sources differ). | [Review, 23 Nov 2026](https://threejsresources.com/blog/tripo-ai-image-to-3d-review) |
| **Hunyuan3D 3.1 Pro** | Dense, faithful silhouettes; plainer textures than Meshy or Rodin. | fal: about $0.375 per run, +$0.15 each for PBR, multi-view, face count. Via Makerful 23-38 credits. | [Comparison](https://www.makerful.ai/articles/ai-3d-model-generators-compared); [cost page, Dec 2026](https://costgoat.com/pricing/hunyuan-3d) |
| **TRELLIS 2** | Open source, 4B; good for stylised, toon, open shapes; cheap. | fal about $0.05 per run. | [Scenario comparison](https://help.scenario.com/articles/1263568892-comparing-generative-3d-models); [fal pricing](https://fal.ai/pricing) |
| **Rodin Gen-2.5** | Best for photoreal and "figure with painted look" first choice in one reviewer's flow; no animation. | Roughly $30/month (low confidence). | [Supavoxel ranking](https://supavoxel.com/best/image-to-3d-ai) |
| **Higgsfield 3D** | Already connected here (`generate_3d`, preset "photo to 3D model"). **No community report found**; quality and rig output unknown. Check its cost estimate before use. | unknown | no source |

Dated pieces of advice: one reviewer picks "Rodin first, Meshy if texture still isn't good" for painted figures; another says "Meshy for animation, Rodin for photoreal" (undated, [Supavoxel](https://supavoxel.com/best/image-to-3d-ai)).

### Quality on stylised (Pixar-like) characters
- No source tested Pixar-style characters head to head. TRELLIS (original) is described as "excellent for toon shading, low-poly, illustrative designs" **[Scenario, undated]**. Meshy is praised for painted textures. All single-image tools guess the back and hands, and thin parts (fingers) are where artefacts appear.
- Fix for guessing: give multi-view input (front, side, back). Meshy supports up to four angles; Ultra 4K is single-image only.

### Auto-rigging
- **Meshy rig:** humanoid, quadruped dog, and "Smart Rig (beta)" for non-standard bodies. T-pose best, A-pose gives smoother shoulders. Extremely stylised proportions "can still rig" if rig points are placed at the real joints. Rig 5 credits, animations 3 credits each, export GLB/FBX. [Meshy rigging guide](https://www.meshy.ai/tutorials/character-auto-rigging-workflow) (vendor page, undated).
- **Tripo Studio rig:** reviewed as strong and supports more body types. [Tripo review, 23 Nov 2026](https://threejsresources.com/blog/tripo-ai-image-to-3d-review).
- **Mixamo:** free, humanoid only, upload FBX/OBJ, huge clip library; still the fallback. [Mixamo](https://www.mixamo.com/). Big-head cartoon bodies may need manual marker placement **[unverified]**.
- **Uthana:** online auto-rig, "slightly stylised or cartoon characters may still rig". [Uthana](https://uthana.com/embodiment/auto-rigging).
- AccuRIG: no current community source found this round **[unverified]**.

### Getting them into three.js / React Three Fiber
- Load with drei `useGLTF`, play with `useAnimations` (crossfades, one-shots), clone with `SkeletonUtils.clone` for copies. Checked against three r186, R3F 9, drei 10. [Guide, Nov 2026](https://threejsresources.com/blog/react-three-fiber-gltf-animations)
- Compress: `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 2048`; KTX2 if GPU memory matters. Fix scale and origin with `<Center top>`. [Tripo review](https://threejsresources.com/blog/tripo-ai-image-to-3d-review), [Meshy review](https://threejsresources.com/blog/meshy-ai-image-to-3d-review)
- Meshy's own tutorial shares **one `anims.glb` (bones and animations only) across every humanoid character** and loads with Meshopt. That fits nine characters with about ten gestures each. [Meshy three.js tutorial](https://www.meshy.ai/tutorials/make-a-3d-browser-game-with-threejs) (undated; shows `three/webgpu` import).
- Nice shading: AI PBR often looks too metallic or flat; lower `metalness`, add an environment map. For a hand-painted Pixar look, the usual route is `MeshStandardMaterial` with soft lighting, or `MeshToonMaterial` plus an outline pass. No dated Nov-Dec source found for this **[unverified, from general practice]**.

### What Claude Code users report
- Several agent skills exist: a Tripo "Three.js 3D Generator" skill (generate, rig, texture, animate) on [mcpmarket](https://mcpmarket.com/tools/skills/three-js-3d-generator) (paid-partnership content seen on Instagram, treat as promotion); `czlonkowski/blender-web-3d-skill` (headless Blender + three.js, GLB export, draw-call tuning) listed in [awesome-3d-skills](https://github.com/zhuyansen/awesome-3d-skills); and [img2threejs](https://github.com/img2threejs/img2threejs) (about 12k stars per [AlphaSignal](https://alphasignal.ai/repo/img2threejs-turns-any-photo-into-editable-3d-code-with-12k-stars), rebuilds an object as procedural code, has an animated-character profile). Date unknown. **Not recommended yet:** all need a read-through for hidden network calls, and img2threejs makes code-built models, not our approved painted look (though it matches the landing page's code-built figures).
- Meshy's tutorial shows Claude Code driving the Meshy CLI to make images, models and animations. Vendor content.
- No independent user report of Pixar-style character families this month **[unverified]**.

### Recommended route and cost for 9 characters
1. Pilot: one character, approved sheet to clean A-pose front/side/back pictures with Nano Banana Pro (3 pictures, about $0.40). Try Meshy 7.1 and Hunyuan3D 3.1 Pro (about $0.4-1 on fal). Look at both in three.js. Pick the winner. **Cost about $2-5.**
2. Production on Meshy Pro: 9 models x about 30 credits x 3 tries = about 810 credits; rigs 9 x 5 x 2 = 90 credits. That nearly fills one month (1,000 credits, $20).
3. Gestures: use one shared humanoid clip file. Meshy animations at 3 credits each, 10 clips, once on a single reference rig = 30 credits; retarget or re-run per character only if the rigs differ (up to 9 x 30 = 270 credits more). Free fallback: Mixamo clips.
4. Web-ready step: free (glTF Transform, drei).
- **Expected total: about $20-25 for one month, $40-60 worst case (second month, or Premium $40).** A cheaper variant is Hunyuan3D or TRELLIS 2 through fal for shapes (about $0.05-1 per try) with Mixamo for rig and gestures, probably under $15, but you do the texture and rig by hand.
- Risks: hands, tails, hair and clothing may not rig cleanly; plan a few re-rigs. Meshy licence: paid plan gives private, commercial rights; free plan is CC BY and cannot download 7.x models. Check commercial terms before launch (project rule 1).

---

## 2. Claude Code skills and plugins for premium frontend, motion, design

- **`impeccable` (pbakaus)**: version **4.13.1 committed 2 Dec 2026**, so it is actively maintained. About 24 commands (shape, critique, audit, polish, harden, adapt, clarify), `npx impeccable install`, `/impeccable init`, and **`npx impeccable detect src/` or a live URL** to scan for AI-slop patterns, with CI output (JSON, SARIF). [SKILL.md](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/SKILL.md), [npm](https://www.npmjs.com/package/impeccable).
- **Anthropic `frontend-design`**: aesthetic direction, anti-template checklist; already available in this environment's skill list. Community says lead with it for new UI. [Stack summary](https://github.com/JaimeJunr/claude-code-frontend-skills) (undated).
- **Emil Kowalski's skills** (`emilkowalski/skills`): about 17 skills (animate, review-animations, gestures, break-ui, find-animation-opportunities, pick-ui-library, mobile polish). Install: `npx skills add emilkowalski/skills@<name>`. [Repo](https://github.com/emilkowalski/skills), [index](https://aiforui.dev/skills). Release dates not confirmed.
- **`ui-ux-pro-max`**: lookup database of styles, palettes, font pairings, per-stack rules; 7 sub-skills. Good as reference, riskier for generic looks. [Stack summary](https://github.com/JaimeJunr/claude-code-frontend-skills)
- Others seen in the same marketplace: `taste`, `hallmark`. Community lists: ["Best design skills for Claude Code", X, noahelhadedy, date not shown](https://x.com/noahelhadedy/status/2125845290477306185); [10 skills tested, Medium](https://medium.com/technology-hits/10-claude-frontend-design-skills-i-tested-on-real-products-worth-installing-8568d335441a) (date not shown).
- Stated community recipe: Frontend Design for direction, UI UX Pro Max for structure, Impeccable to improve after the first build. [Medium](https://medium.com/technology-hits/10-claude-frontend-design-skills-i-tested-on-real-products-worth-installing-8568d335441a)
- Not checked this round: shadcn, 21st.dev, motion.dev skills **[unverified]**. For GSAP the official `gsap-*` skills are already installed here.
- Fable 5.2 usage: [Official prompting guide summary, Nov 2026](https://uxplanet.org/claude-fable-5-2-official-prompting-guide-34cd74abe0a2) (review and clean old CLAUDE.md, skills and agents instructions); [Peter Yang prompts, LinkedIn](https://www.linkedin.com/posts/petergyang_two-very-useful-prompts-to-try-with-fable-activity-7527414998143262720-S0VD) (audit your Claude Code setup); [Charlie Hills, "last-day Fable 5.2 prompts before it goes paid"](https://charliehills.ai/guides/last-day-fable-5-2-prompts) and [X post "5 things to build with Fable 5.2"](https://x.com/charliejhills/status/2121961318718767581). **The "goes paid" point needs checking against the owner's plan [unverified].**
- Safety: per project rule 10, read each skill's files, pin versions, record in `docs/SKILLS.md`. `impeccable` installs hooks by default; use `--no-hooks` first.

---

## 3. Keeping AI picture characters and places consistent (Nano Banana Pro)

- **Character sheet method:** generate a turnaround sheet from the reference (four full-body views: front, left, right, back; three close-up portraits; A-pose; neutral background; same lighting and head height), then reuse the sheet as the reference in every scene. Full prompt text: [LobeHub skill page](https://lobehub.com/skills/michailbul-laniameda-skills-character-consistency-character-sheet) (undated). A close-up face alone gives too little for outfit and body, per a [creator reel](https://www.instagram.com/reel/DflsmwmJWcH/).
- **Reference limits:** Nano Banana Pro takes up to 14 reference images and holds up to 5 people recognisable. [APIFrame guide](https://apiframe.ai/guides/character-consistency-ai-image-api) (undated). Same source: holding the seed and wording only works while prompts stay nearly identical; a genuinely new scene drifts. So seeds alone are not enough **[vendor claim]**.
- **Prompt structure (community pattern, partly from general practice):** (1) "use the attached sheets as exact identity, outfit and proportions", (2) place sheet(s), (3) scene action and camera, (4) lighting and style identical to the approved look, (5) what must not change. Keep a one-line fixed "character description" text per character and a fixed "place description" per location.
- **Edit vs regenerate:** edit-in-place is the usual advice for small changes (expression, prop) because it keeps the rest of the picture; regenerate when composition is wrong. **[unverified, no dated source]**
- **Cost (official figures via aggregators, Oct-Dec 2026):** Nano Banana Pro (`gemini-3-pro-image`) $0.134 per 1K/2K image, $0.24 per 4K, plus about $0.0011 per input picture; batch about $0.067 per 2K image. Nano Banana 2.1 is cheaper ($0.0504 per 2K) for drafts. No free API tier. [Fello AI](https://felloai.com/nano-banana-pricing/), [Camclo3D](https://camclo3d.com/blog/nano-banana-pricing), [AI media pricing table, 13 Oct 2026](https://www.google.com/goto?url=CAESdwHEIkXXiJQC_sJx3NbFr5JHNDlBnYs0nGYdEX9V5NxLyDkJi_IBqvQjVECAVTV_2f2Pkadxt7RV8exyr5MGpfNxYPjZvIfnelg55YljDw5CcKbxOVqcM42hovFJqj9dt0S8-kc0KAVpTqSCVUPqSgXfCGMGq-5k&gsessionid=UtdAfxTCUaMdeaXuBgG0WbgL7QqpxqztiTD9EcqjzLfuor5AGL1FDg). The owner's own Google key means these costs apply directly; confirm on Google's pricing page.
- **Saving tips:** thumbnails at 1K for layout, 2K only for finals; batch API for overnight runs; generate each page once from sheets, then use edits; keep rejected variants out of the reference set.

---

## 4. Text and art layout for digital picture books

- **Core technique:** float a cut-out image (PNG/WebP with transparency) and set `shape-outside: url(image.webp)`, `shape-image-threshold`, `shape-margin`. Text follows the alpha edge. Split one picture into two halves floated in two columns to fake a centred image. For loose scenes, use a non-destructive `polygon()` as `shape-outside` instead of cutting the art. [CSS-Tricks, Andy Clarke, 6 Oct 2025](https://css-tricks.com/getting-creative-with-shape-outside/) **[older than Oct 2026]**. Demos in his [lab](https://stuffandnonsense.co.uk/lab/shape-outside.html).
- **Caveats from that article:** `transform: rotate` does not change the wrap shape (bake rotation into the image); needs floated, width-defined elements; readers asked for guidance on small screens, so plan a phone fallback (art on top, text below).
- **Shape syntax:** MDN lists `circle()`, `ellipse()`, `polygon()`, `path()`, the new `shape()` function with curve commands, and `<position>` keywords including `x-start`/`x-end`, useful for RTL. [MDN shape-outside](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/shape-outside) (current page). Browser support of `shape()` in Safari on iPhone was **not checked [unverified]**; test before relying on it.
- **Wave edges and masks:** no dated Nov-Dec 2026 source found. Standard approach (general practice, **[unverified here]**): `mask-image` or `clip-path: path()` on the art for a wavy edge, and the same path as `shape-outside` so text follows it. [Clippy maker](https://bennettfeely.com/clippy/) is the tool Clarke uses for polygon points.
- RTL: use `float: inline-start`/`inline-end` (supported in modern browsers; confirm in Safari 17+ **[unverified]**), and mirror layout, not art (project rule 5). Never letter-space or split Arabic.
- Other reading: [A List Apart, CSS Shapes 101](https://alistapart.com/article/css-shapes-101/) **[older]**; [FreeFrontend, 20+ examples](https://freefrontend.com/css-shape-outside-examples/) (undated).

---

## 5. Also useful

- **ElevenLabs v3:** about 70 languages, most expressive, about $0.06 per 1K characters; a steadier model suits long narration. Arabic dialect and diacritics care needed: the author's text must not get added vowel marks (project rule 3), so test pronunciation without changing text. [Kazoomix](https://kazoomix.com/models/elevenlabs-v3) (undated). Hebrew and Arabic story quality **[unverified]**; a listening test is needed. The ElevenLabs tools are connected here.
- **Impeccable detect as a QA gate:** `npx impeccable detect https://<preview-url>` and `--json` for CI; useful alongside Lighthouse and the 390/768/1440 screenshots.
- **GLB file weight is the main performance risk for the landing page:** Meshopt, WebP/KTX2 textures, 10-30k triangles per character, lazy-load below the fold. Only one hero character animating at once; others on a rest pose (project rule 8). [Meshy review](https://threejsresources.com/blog/meshy-ai-image-to-3d-review)
- **Meshy auto-animation on non-humanoids is unreliable;** keep the nine characters humanoid-shaped (or plan hand animation). [Meshy topic page](https://www.meshy.ai/topics/ai-3d-in-practice/ai-auto-animation-non-humanoid-models)
- **New this week (3-4 Dec 2026), not tested:** a Google Labs 3D game tool named Pillowfort was announced on X ([@TechWithTimm snippet](https://x.com/TechWithTimm)); Claude on Apple Watch ([@stretchcloud snippet](https://x.com/stretchcloud)). Neither is relevant to the build.
- **Veo / children's apps / Arabic RTL typography:** the search round returned nothing usable and dated; not covered **[unverified]**.
- **Alternatives to avoid:** Tripo skills promoted via paid partnership; any skill whose install runs sign-in or posts feedback (project rule 10).

## Checklist of what was asked
- Image-to-3D tools, quality, price, rig, three.js, Claude Code reports, route and cost: section 1 (quality on Pixar-style: unverified).
- Skills and plugins: section 2 (shadcn, 21st.dev, motion.dev not checked).
- Nano Banana consistency and cost: section 3.
- Text-and-image layout: section 4 (wave edge and mask sources missing).
- Also useful: section 5 (Veo, Lighthouse, children's apps not covered).
