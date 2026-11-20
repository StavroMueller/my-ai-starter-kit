# Copy

This file covers every word a person reads: on-screen text, marketing pages, documents, commit
messages and chat. Universal rules land in `CLAUDE.md` under "Writing rules". Voice and on-screen
bans land in `PRODUCT.md` under "Voice and copy".

A word list finds banned words and phrases. A word list cannot find a sentence that ends on a
rhetorical turn where a fact belongs. In one session, copy that passed the word checker was
rejected three times for faults of that kind. Run the checker first, then read the text against
each rule below.

## Look first

1. Collect every string a person reads, including page titles, meta descriptions, empty states,
   loading text, error messages and the README.
2. Run `node scripts/copy-check.mjs <files>` and keep the output.
3. Count by hand, one example each:

| Tell | Looks like |
| --- | --- |
| Flourish ending | "made deploying a routine act instead of a gamble" |
| Contrast for rhetoric | "Ran the business, not only the code" |
| Three-beat rhythm | "Draw a creature out of dots and springs. Give it muscles. Watch it walk." |
| Stub for punch | A long sentence, then "Coverage went from zero to 85 percent." |
| Fragment as a label | "...guest lists, and check-in. Sole engineer." |
| Tagline under the logo | "Show management" under the product name |
| Audience list | "Media · Models · Producers · Crew" under a sign-in form |
| Slogan as a heading | "The show runs through here." on an onboarding step |
| Themed loading text | "Steaming the looks..." under a spinner |
| Costume names | "The Daily Edition" for a list of today's items |
| Pitch in an empty state | "Your profile is your calling card." |
| A line that repeats a neighbor | "Add the first person you represent." under "Add your first person" |
| Product as a person | "The app puts five rods on a dock and waits for a bite" |
| Totalizing claim | "wrote every layer", "from schema to deploy" |
| Size statistic | "18,000 words of conventions", "815 test files" |
| Borrowed verbs | "sets off", "triggers", "surfaces", "drives", "unlocks" |
| Code on screen | A route, a field name or an id in text a person reads |
| Em dash or double hyphen | Anywhere |

## Standing defaults: every kind of writing

Show these as one table and take one veto pass.

| Rule | Rule text | Rejected, and what to write |
| --- | --- | --- |
| Report, do not perform | State what happened and stop. When a line ends on a flourish, cut the flourish. | "so decisions came from data instead of opinion" becomes "added the metrics the team uses to judge funnel changes" |
| No contrast for rhetoric | No "X, not Y", "not only X", or a contrast pair built for effect. | "Ran the business, not only the code" becomes "Set the pricing and wrote the financial plan" |
| No unfalsifiable self-description | Replace a pose with a fact a reader could check. | "the engineer a small team leans on for the hard calls" becomes "the senior engineer on a team of four" |
| No metaphor where the plain word exists | One metaphor is one too many when a noun does the job. Never reuse one inside a document. | "a chain of rigid links" becomes "made of rigid links" |
| No fragment as a label | A verbless phrase welded to the end of a line reads as signage. Fold the fact into a sentence. | "...and check-in. Sole engineer." becomes "Sole engineer on a platform that runs..." |
| No stub for punch | No trailing sentence under about nine words that exists to land a number. Fix emphasis in layout, never in prose. | "...an automated suite. Coverage went from zero to 85 percent." becomes "...an automated suite that took coverage from zero to 85 percent" |
| No three-beat sentence | Three short clauses or three short sentences in a row is tagline rhythm. | "Draw a creature out of dots and springs. Give it muscles. Watch it walk." |
| Vary sentence length | Roughly 6 to 28 words with a median near 14. Uniform length is a tell. | Five bullets of 17 words each |
| Say each fact once | A fact gets one place. The title, the heading, the intro and the metadata do not repeat one sentence. | "Founded the company" under the title "Founder" |
| No vague grandeur | Name the thing or cut the adjective. | "high-impact features", "business-critical code" |
| No totalizing claim | A sweep word standing in for a list is a tell. State the scope and list the parts. | "I write every part, from schema to apps" becomes "back end, web, iOS, admin tool" |
| No size statistics | A count of commits, words or files says nothing about the work. Results stay. | "about half of 11,000 commits" is out; "three shows" stays |
| Check every claim against the thing | Before a sentence about a product ships, open the product and confirm each fact. Copy lifted from another approved page gets the same check. | "five fishing rods on a dock in Louisiana", for a game that shows no dock and names no place |
| A product does not act like a person | A product name or a component is never the subject of a doing verb. Say what a person sees or does. | "a permission model that lets agencies share a show" becomes "under which agencies share a show" |
| No clause that claims the result is good | Say how the thing is built and stop. | "so the bend under a fish matches a real rod" |
| No cute lines, no teasers | A wink is a flourish, and a teaser withholds a fact. | "That is the whole toy.", "watch what happens to the square" |
| One technical term per clause | No stack of appositives. | "a tapered cantilever beam, a chain of rigid links joined by torsion springs and solved with XPBD" |
| Use the product's own words | Text about a product uses the words the product shows. | A page saying "dots" about a game whose menu says "mass" |
| Write the noun | No "it" or "its" standing in for a thing. | "Three shows have run on it" becomes "a platform that has run three shows" |
| Do not lean on "the" | Drop the article where speech would. Target under about one in eighty words. | "Set the pricing, wrote the financial plan, and designed the brand" |
| No label for a state that will change | The label goes stale. | A "Status: still being built" row on every project |
| Read each line aloud | When a person would not say a line that way, rewrite the line. The spoken version is almost always the more precise one. | "What sets off the charge" becomes "When you pay" |
| Sweep the class | When one line is flagged, name the class of fault and fix every member in the artifact. | Patching the flagged line and leaving five more of the same class |
| The checker is the floor | Run the checker before calling copy clean, then read the text against each rule here. | Eyeballing, which missed every fault above at least once |

## Standing defaults: on-screen text

These apply to anything with an interface. Show one table and take one veto pass.

| Rule | Rule text | Rejected, and what to write |
| --- | --- | --- |
| No decorative text | Every line on screen tells the person something they need or asks them to do something. | Every row from "Tagline under the logo" to "A line that repeats a neighbor" in the table above |
| Name the contents | A section label says what the box holds, in the words the person would say. | "The roster" becomes "Your talent"; "The lead" becomes "Up next" |
| Show the role | No brand-voice names for plain things. | "Behind the Lens" becomes "Media" |
| A spinner shows text only when the text is real | | "Places, everyone..." is out; "Taking you to sign up." stays |
| An empty state says what is missing and what to do | When the fix is a setting, name the setting by the word printed on the setting. | "list themselves in the directory" becomes "turn on Discoverable in their settings" |
| No technical notation | No routes, paths, field names, ids or code names on screen. | "the Credits tab on the show page", never the route |
| No borrowed verbs | | "unlocks", "empowers", "triggers", "surfaces", "drives" |
| No internal jargon | A term the team coined is not a term the reader uses. | "producing lens" becomes "the label or brand you produce under" |

## Questions

### P1. Register

- **Question:** "What kind of writing is this project's main copy?"
- **Product copy** (recommended for an app): labels, messages, instructions. Every default holds.
- **Brand and marketing:** every default holds, with P5 deciding two exceptions.
- **A voice with separate rules:** an artist's site, a joke, a poem. Some defaults are broken on
  purpose here. Ask which, in plain chat, and record each break as a rule with a specimen. One
  site in the source repositories is written all in lowercase with line breaks where grammar
  does not expect them; another is a deadpan joke whose first rule is "Don't explain the joke".
  The word tells and the claim check still hold for both.

### P2. Person

- **Question:** "Who speaks, and to whom?"
- **Second person to the reader** (recommended for products): "When you pay", never a neutral
  passive.
- **First person** (recommended for an owner's own pages): "I" and "my". A card with no speaker
  reads as an app-store blurb. Rejected: "A remake of a browser toy released in 2000." Write
  "Jigglewalk is my remake of".
- **"We".**

### P3. Spelling

- **Question:** "American or British spelling?" The answer covers copy, documents, commits, pull
  requests and chat. Write three word pairs as specimens: color and colour, canceled and cancelled,
  license and licence.

### P4. Em dashes

- **Question:** "Em dashes and double hyphens?"
- **Never, anywhere, chat included** (recommended): restructure with a comma, a colon or a period.
- **Never in copy, allowed in chat.**
- **Allowed when rare.**

### P5. Marketing exceptions

- Skip for product copy alone.
- **Question:** "May brand copy use a contrast line such as 'Not a directory. Not a database.' or
  a short closing sentence?"
- **Only after weighing each one against the plain version** (recommended): keep a line that
  reads better aloud. The checker still fails the line, so each kept line is a deliberate choice.
- **Never.**

### P6. The tagline

- Skip when there is none.
- **Question:** "Where may the tagline appear?"
- **Marketing only** (recommended): never in the product interface, the sign-in page, the sidebar
  or the browser tab.
- **On the sign-in page too.**

### P7. Humor

- **Question:** "Is this product ever funny on screen?"
- **Never** (recommended for a tool people use under pressure).
- **Deadpan:** the joke is never explained and never announced.
- **Playful.**

### P8. Chat

- **Question:** "Do the writing rules govern my chat replies to you as well?"
- **Yes** (recommended).
- **Only what gets persisted.**

## Facts

Ask these in plain chat, one at a time, and skip any the repository already answers.

1. "Who reads this, and are they a peer or a beginner?" Write to that person.
2. "Give me three words for the voice."
3. "Paste two lines you wrote, or approved, that sound right." These are the approved specimens.
   For each, write one sentence on why the line works, so the pattern carries to new copy: opens
   with a plain statement, names concrete nouns from the reader's job, claims no feeling.
4. "Which products must this never sound like?" These are the anti-references.
5. "Which words does your trade use that outsiders get wrong?" One fashion product says "casting",
   "lineup", "call sheet" and "looks", and never generic software phrasing.
6. "Is there a word you never want on screen?" One owner banned "apply" and "application": say
   what the person does, such as "Send" or "Ask to join". Each banned word goes in
   `house-words.json`.
7. "What may copy never claim?" A feeling ("effortless", "beautiful"), a number nobody measured,
   a place or feature the product does not show.
