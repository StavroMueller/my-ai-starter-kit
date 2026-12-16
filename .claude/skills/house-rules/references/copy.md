# Copy

This file covers every word a person reads: on-screen text, marketing pages, documents, commit
messages and chat. Universal rules land in `CLAUDE.md` under "Writing rules". Voice and on-screen
bans land in `PRODUCT.md` under "Voice and copy".

A word list finds banned words and phrases. A word list cannot find a sentence that ends on a
rhetorical turn where a fact belongs.

In one session, copy that passed the word checker was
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
| Quantity word where a number belongs | "across many shows", "for millions of new players" |
| Message with no next step | "Unable to load your schedule." |
| Message that guesses at a cause | "You may need to claim a profile first." |
| Three phrasings for one event | "Unable to load", "Could not load" and "Couldn't load" in one product |
| Paragraph over three sentences | Six sentences covering three subjects |
| Em dash or double hyphen | Anywhere |

## Standing defaults: every kind of writing

Show these as one table and take one veto pass.

A rule that names a book as the source is a proposal. Each came from reading *Scientific
Advertising* (Claude Hopkins, 1923) or *The Scribe Method* (Scribe Media), and no owner has ruled on
any of them.

Say so during the veto pass. A book-sourced rule with "No specimen yet" gets a real
specimen the first time the owner rejects a line under that rule.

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
| Two or three sentences to a paragraph | Split a longer paragraph where the subject changes. Keep the sentence range in the row above: the 5 to 20 words the same book asks for produces uniform length. Source: The Scribe Method, ch. 14. | A six-sentence paragraph that covered rule files, then a hook, then two checks; split after the third sentence |
| Prefer the short word | Where a short word and a long word mean the same, use the short one. Names and the trade's own terms stay. The checker prints lowercase words of 13 letters or more as review lines. Source: The Scribe Method, ch. 14. | "retrospectives" and "geoprocessing" stay, because both are the trade's words |
| Say each fact once | A fact gets one place. The title, the heading, the intro and the metadata do not repeat one sentence. A closing section adds nothing new and is the shortest section (The Scribe Method, ch. 12). | "Founded the company" under the title "Founder"; "Over 15 years in production software" as a heading, an intro line and two metadata descriptions |
| No vague grandeur | Name the thing or cut the adjective. A superlative or a general claim makes a reader discount the lines beside the claim (Hopkins, ch. 7). | "high-impact features", "business-critical code", "best in the world" |
| No totalizing claim | A sweep word standing in for a list is a tell. State the scope and list the parts. | "I write every part, from schema to apps" becomes "back end, web, iOS, admin tool" |
| No size statistics | A count of commits, words or files says nothing about the work. Results stay. | "about half of 11,000 commits" is out; "three shows" stays |
| Find the fact before writing | Read the product, the code and what users said before the first sentence. One checked fact can carry a page. Source: Hopkins, ch. 11. | No specimen yet |
| Measure the claim, then check the claim | Where a quantity word stands in for a number, get the number or cut the word (Hopkins, ch. 11). Then open the product and confirm each fact in the sentence. Copy lifted from another approved page gets the same check. A specific figure reads as true whether or not the figure is true, so every number needs a source someone can open. | "five fishing rods on a dock in Louisiana", for a game that shows no dock and names no place; "across many shows" becomes "across all their shows"; "for millions of new players" needs the figure |
| A product does not act like a person | A product name or a component is never the subject of a doing verb. Say what a person sees or does. | "a permission model that lets agencies share a show" becomes "under which agencies share a show" |
| No clause that claims the result is good | Say how the thing is built and stop. | "so the bend under a fish matches a real rod" |
| No cute lines, no teasers | A wink is a flourish, and a teaser withholds a fact. | "That is the whole toy.", "watch what happens to the square" |
| One technical term per clause | No stack of appositives. | "a tapered cantilever beam, a chain of rigid links joined by torsion springs and solved with XPBD" |
| Use the product's own words | Text about a product uses the words the product shows. | A page saying "dots" about a game whose menu says "mass" |
| Write the noun | No "it" or "its" standing in for a thing. | "Three shows have run on it" becomes "a platform that has run three shows" |
| Do not lean on "the" | Drop the article where speech would. Target under about one in eighty words. | "Set the pricing, wrote the financial plan, and designed the brand" |
| No label for a state that will change | The label goes stale. | A "Status: still being built" row on every project |
| Each piece stands alone | A page, an email or a message makes sense to a reader who has seen nothing else and has never used the product. Readers rarely see a series in order. Source: Hopkins, ch. 8. | No specimen yet |
| No pressure tactics | No invented deadline, no offer limited to flatter a group, no invented person signing the copy, no curiosity hook, and no exaggeration excused as sales talk. Direct-response books teach all five, Hopkins included (ch. 6, 7, 17, 19). | "good only for one week" |
| Read each line aloud | When a person would not say a line that way, rewrite the line. The spoken version is almost always the more precise one. For a long piece, speak the draft, transcribe the recording, then rewrite the transcript in a new document (The Scribe Method, ch. 16). | "What sets off the charge" becomes "When you pay" |
| Sweep the class | When one line is flagged, name the class of fault and fix every member in the artifact. | Patching the flagged line and leaving five more of the same class |
| The checker is the floor | Run the checker before calling copy clean, then read the text against each rule here. | Eyeballing, which missed every fault above at least once |

## Standing defaults: on-screen text

These apply to anything with an interface. Show one table and take one veto pass.

| Rule | Rule text | Rejected, and what to write |
| --- | --- | --- |
| No decorative text | Every line on screen tells the person something they need or asks them to do something. Test each line with one question: why does the reader care? (The Scribe Method, ch. 14) | Every row from "Tagline under the logo" to "A line that repeats a neighbor" in the table above |
| Name the contents | A section label says what the box holds, in the words the person would say. A name that describes the thing explains the thing wherever the name appears (Hopkins, ch. 12 and 20). | "The roster" becomes "Your talent"; "The lead" becomes "Up next" |
| Show the role | No brand-voice names for plain things. | "Behind the Lens" becomes "Media" |
| A spinner shows text only when the text is real | | "Places, everyone..." is out; "Taking you to sign up." stays |
| A message says what to do next | An empty state or an error says what is missing and gives the next step. Say what to do, never only what failed (Hopkins, ch. 18). When the fix is a setting, name the setting by the word printed on the setting. | "list themselves in the directory" becomes "turn on Discoverable in their settings"; "Unable to load your schedule." becomes "Your schedule didn't load. Try again." |
| A message states a cause only when the code knows the cause | A guess sends the person to fix the wrong thing. | "Unable to load schedule. You may need to claim a profile first." |
| One phrasing per event | The same event reads the same on every screen. | "Unable to load", "Could not load" and "Couldn't load" for one failure |
| A title picks out the reader | A page title and a meta description say what the page holds, so the right reader stops. No clever title and no blind one. Source: Hopkins, ch. 5. | No specimen yet |
| No technical notation | No routes, paths, field names, ids or code names on screen. | "the Credits tab on the show page", never the route |
| No borrowed verbs | | "unlocks", "empowers", "triggers", "surfaces", "drives" |
| No internal jargon | A term the team coined is not a term the reader uses. | "producing lens" becomes "the label or brand you produce under" |
| Use the exact word for what happens | A vague word leaves the reader guessing what happened to them. "Off" is the usual offender: "off the show", "taken off" and "comes off" could mean removed, hidden, paused or canceled. Name the action the code performs. A setting's own label stays: a switch printed On and Off is turned off. | "Anyone with an account is told they are off the show." becomes "Anyone with an account is told they were removed from the show." |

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

### P9. Testing copy

- Skip when no page has measured traffic.
- **Question:** "When two versions of a headline both pass the rules, how is one chosen?"
- **Test both and keep the one that performs** (recommended where traffic is measured): Hopkins
  reports headline changes that multiplied replies (ch. 5), and asks for a small test before a wide
  release (ch. 15).
- **The owner picks.**

## Facts

Ask these in plain chat, one at a time, and skip any the repository already answers.

1. "Who reads this, and are they a peer or a beginner?" Write to that person.
2. "Give me three words for the voice." Write the three words once, in `PRODUCT.md`, and hold
   every page to them. Hopkins asks for one steady tone once a tone has worked (ch. 17).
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
8. "What does a reader get before being asked for anything?" Hopkins leads with a service: a
   sample, a trial, useful information (ch. 3). One product in the source repositories gives
   away a public record and charges for tools around the record.
