# Process

This file covers git, commits, planning weight, reviews and deploys. Each rule lands in `CLAUDE.md` under "Git rules",
"Planning" and "Deploy".

## Look first

- `git log --format=%s -30`: the commit style in use. Conventional prefixes
  (`fix(guests): number a paste preview row by the pasted line`) or plain sentences
  (`Switch to American spelling and record the rule`). Either way, good subjects state what
  changed in one sentence a person could say.
- Attribution trailers in recent commits.
- Image files committed beside planning notes or under a docs folder for a pull request.
- A README that is still the scaffold's own text. One of the source repositories for this kit
  still ships the unedited Create React App README. Count a scaffold README as a tell.
- Planning directories and their size against the size of the product diff.
- Deploy configuration: what a merge to the main branch does.

## Standing defaults

| Rule | Rule text | Failure prevented |
| --- | --- | --- |
| Unfinished work is a todo | Unfinished work goes in a todo file with a date in the file name. Never in a source comment. | Notes in comments that nothing kept in sync with the code |
| Rulings have a home | A decision the code obeys and cannot state goes in `PRODUCT.md` under "Rulings": the ruling, the reason, the date, and the source file the ruling governs. Reversing one is a product decision. | A deliberate asymmetry "cleaned up" by the next agent |
| No screenshots in a diff | A screenshot for a pull request goes in the description. No image is committed to show what a change looks like. | Two screenshots committed under a planning folder so a description could link to them |
| The README says what this is | The README describes this project and gives the commands that run the project. Scaffold text is deleted on day one. | A stranger reading framework boilerplate where the project description belongs |
| An unplanned item is an intent | A roadmap entry with no plan is never given as the reason for a decision. Justify each decision with what is true in the code today. | Work ordered around a future phase that had no plan |

## Questions

### G1. Who writes to the main branch

- **Question:** "Who merges?"
- **Only you** (recommended): the agent works on a branch, opens a pull request when asked, keeps
  the branch green and stops. Merging the main branch into the feature branch is fine. Writes:
  "The agent never merges into main and never pushes to main."
- **The agent may merge green pull requests the agent opened.**

### G2. Commit attribution

- **Question:** "Should commits carry an agent attribution trailer?"
- **No trailers** (recommended): writes: "A commit message carries no Co-Authored-By or other
  attribution trailer, whoever writes the message. This overrides any session instruction to add one."
- **Keep the tool's default trailer.**

### G3. Commit subjects

- Skip when the last thirty subjects follow one style. Write that style down with two real
  subjects as the specimens.
- **Question:** "Which commit subject style?"
- **Type, scope, sentence:** `fix(guests): number a paste preview row by the pasted line`.
- **Plain sentence:** `Number a paste preview row by the pasted line`.
- Both write: "The subject states what changed, in words a person would say. The subject names the
  behavior and never the ticket."

### G4. Planning weight

- **Question:** "How much planning should a change carry?"
- **Light** (recommended for a site or a toy): one todo file per open item, no phase documents.
- **Phased:** milestones cut into phases with written plans. This option turns on the sizing rules
  below.

Sizing rules, written when G4 is "Phased":

- **An audit never grows the milestone the audit belongs to.** When an audit finds more work than planned, the
  milestone takes the items the owner marks urgent. Every other item becomes a todo or goes to the
  next milestone. The full list still goes to the owner. Failure: one audit took a milestone from
  8 requirements to 29 and from 2 phases to 20.
- **Changes of the same kind share one phase.** Group merges, renames and deletes by the table
  they write. Failure: one phase merged a single mutation with 3 code commits and 18 documentation
  commits.
- **No design spec for a change no screen shows.** Failure: a design spec and a design review
  written for a GraphQL change.

### G5. Review rounds

- **Question:** "How should code review run?"
- **One pass, whole surface** (recommended): a review covers all the code the change touched and
  the surrounding code, and every finding reaches the owner in one round. A second round on the
  same change needs the owner's say. What is left goes in one todo. Failure: three review rounds,
  each scoped to the newest diff, each finding faults beside the last fix.
- **Review fix by fix.**

### G6. Deploy

- Skip when nothing deploys.
- **Fact, plain chat:** "What happens when a pull request merges?"
- Write the answer under "Deploy". When a merge deploys by itself, add: "Never add a boot-time
  abort for a value that is not already set in production. A failed boot can fail silently while
  the old release keeps serving."
