# Design

What a generated interface looks like, and the rules that stop it. These land in `DESIGN.md`, with
the product's users, personality and anti-references in `PRODUCT.md`.

A visually trained visitor can tell a template on sight. The generated look of the moment is a
narrow band of defaults, and a design reads as made by a person when it has refused them for
stated reasons and committed to something specific in their place.

## Look first

| Tell | How to find it |
| --- | --- |
| Colors scattered through components | Search component files for hex and `rgb(` literals |
| Font names in components | Search for font family strings outside the theme file |
| More than three typefaces, or one typeface doing every job | The theme file and the style sheets |
| Rounded cards with soft shadows everywhere | `border-radius`, `box-shadow`, `rounded-`, `shadow-` |
| Gradients, glow, frosted glass | `gradient`, `backdrop-filter`, `blur(` |
| A warm off-white ground | A background in the cream band: lightness 0.84 to 0.97, chroma under 0.06, hue 40 to 100 in OKLCH |
| The accent color used as a fill, a link color and a hover color at once | Search for the accent token |
| Emoji standing in for icons | Emoji in component text |
| A wall of metric cards | Dashboards made of equal boxes with a number in each |
| A colored stripe down the left edge of each card | Thick single-side borders |
| Numbered section markers | "01 · Work", "02 · About" |
| A full-width hero with a centered headline and two buttons | The home page |
| Sizes in pixels, sizes below the reading floor | Font sizes in `px`, or under about 11px |
| Contrast below the floor | Compute the ratio for body text, secondary text and borders on controls |

## Standing defaults

| Rule | Rule text | Failure it prevents |
| --- | --- | --- |
| Tokens live in one file | Every color, face, size, radius and shadow is a token in one file. Components name tokens and never hold a literal. | A palette that drifts one hex at a time |
| Static pages follow the tokens | A script copies the tokens into any page outside the build, and a check fails when they differ. | A landing page two palettes behind the app |
| Each typeface has a fixed job | Say which face sets headings, which sets reading text and which sets labels and controls. Components reach a face through its token. | A display face used at caption size |
| Contrast is computed | A test recomputes every contrast ratio from the tokens, and every ratio the design document states. | A token change that quietly broke a documented number |
| Rules have names | A design rule the owner cares about gets a name and a sentence, such as "The No-Cream Rule". Named rules get cited in review, and unnamed ones get forgotten. | The same rejection made five times in five reviews |
| Decoration must carry a reading | An element that tells the person nothing goes. One that helps them scan stays. | A colored stripe removed and a tinted fill kept, because only the fill let a producer scan a long list by type |
| Layout faults get layout fixes | Emphasis, scanning and density are fixed in the style sheet. Never by rewriting prose into shorter punchier lines. | Ad-copy rhythm written to put a number where the eye lands |
| One authority | `DESIGN.md` and `PRODUCT.md` win over a per-feature spec, and a per-feature spec wins over any tool's generic defaults. To change a rule, change the file first, with the owner's ruling. | A feature spec that contradicted the design system and shipped |
| Every motion has a reduced alternative | Each animation has a `prefers-reduced-motion` version: a crossfade or nothing. | Motion with no way to turn it off |

## Questions

### D1. Register

- **Question:** "What is the design for?"
- **A tool** (recommended for an app): the design serves the task. One clear action per context,
  density only where the work needs it.
- **A brand:** the design is the product. It should look like nobody else's.
- **A toy:** the roughness may be the point. Ask fact 3 below before touching anything.

### D2. Ground

- **Question:** "What does the page sit on?"
- **Light:** then ask whether warm off-white is banned. One owner banned the whole band under any
  name (cream, beige, sand, ivory, bone, linen) after a document shipped on it and was rejected
  on sight. Another owner's site uses sand accents on near-black on purpose. Ask every time.
- **Dark, always.**
- **Both, switching with the system.**
- Preview three swatches: white, the warm off-white band, a neutral gray.

### D3. Corners and depth

- **Question:** "Which of these cards is yours?" Preview the same card three ways.
- **Square and flat:** zero radius, no resting shadow. Depth comes from hairline rules and one
  step of tone.
- **Small radius, hairline borders.**
- **Soft:** larger radius and resting shadows.
- Write the answer as two named rules with numbers: the radius allowed and the shadows allowed.

### D4. Type

- **Question:** "How many typefaces, and what does each do?"
- **Three with fixed jobs** (recommended for an editorial look): display, reading, labels.
- **Two:** one for headings, one for everything else.
- **One.**
- Then ask the fact: "Which faces, and is any face off limits?"
- Write the floor: the smallest size allowed, and the smallest size the display face may be set at.

### D5. Accent

- **Question:** "How is the accent color used?"
- **Rationed to named roles** (recommended): list at most three. One system allows its gold as a
  focus ring, a live indicator and the page's one primary marker. Never a fill, a hover color or
  a link color.
- **Freely.**

### D6. The generated look

- **Question (multiple choice):** "Which of these are banned here?" Recommend all. Split across
  two questions when the list needs more than four options.
  - Gradients, glow and frosted glass
  - Rounded cards with soft shadows as the default container
  - A wall of metric cards
  - Emoji as icons
  - Numbered section markers
  - A decorative colored edge on cards
  - A full-width hero with a centered headline and two buttons
  - Feeds, likes and engagement counters
- Each banned item becomes a line under "Do not" in `DESIGN.md`.

### D7. Accessibility

- **Question:** "Which accessibility floor?"
- **WCAG 2.2 AA** (recommended): body text at 4.5 to 1 or better, large text and the borders of
  controls at 3 to 1, full keyboard use, visible focus.
- **AAA for text.**
- Then ask the fact: "Where is this used under bad conditions?" A check-in screen on a phone in
  poor light makes contrast and tap size an operating requirement on top of the compliance floor.

### D8. Saving

- Skip when nothing is edited.
- **Question:** "How do edits save?"
- **One Save button** (recommended): collect edits locally and commit them together on an explicit
  save. A dialog with its own Save button is fine.
- **Each field saves as it changes.**

## Facts

Plain chat, one at a time:

1. "Give me three words for how this should feel, and one image that sums it up." Real answers:
   "the front page of a fashion broadsheet", "someone pointed a webcam at a dock", "a darkroom".
   The image becomes the opening line of `DESIGN.md`.
2. "Which products or styles must this never look like?" Write each with what to avoid from it:
   "no metric-card walls, no kanban boards", "no ticket-centric layout".
3. "What here must stay exactly as it is, even if it looks unfinished?" One owner: "The sparse,
   almost crude visual style IS the joke. Don't over-polish it." Another: "Do not change the
   typeface." An agent polishes by reflex, and this answer is the only thing that stops it.
4. "Who uses this, where, on what device, in what state of mind?" Write it under "Users" in
   `PRODUCT.md`. A stressed producer backstage and a booker at a desk need different screens.
