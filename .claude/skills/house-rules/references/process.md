# Process

This file covers git, commits, project management tooling, reviews, deploys and the Swift agents.
Each rule lands in `CLAUDE.md` under "Git rules", "Planning", "Deploy" and "Swift agents".

## Look first

- `git log --format=%s -30`: the commit style in use. Conventional prefixes
  (`fix(guests): number a paste preview row by the pasted line`) or plain sentences
  (`Switch to American spelling and record the rule`). Either way, good subjects state what
  changed in one sentence a person could say.
- Attribution trailers in recent commits.
- Image files committed beside planning notes or under a docs folder for a pull request.
- A README that is still the scaffold's own text. One of the source repositories for this kit
  still ships the unedited Create React App README. Count a scaffold README as a tell.
- A `.planning/` directory or `gsd-*` skills: GSD is already in use, so G4 is answered.
- Deploy configuration: what a merge to the main branch does.
- A `Package.swift`, an `.xcodeproj` or a `project.yml`: the project builds with Swift, so G7 is
  asked. `enabledPlugins` in `.claude/settings.json` naming `swift-engineering` answers G7.

## Standing defaults

| Rule | Rule text | Failure prevented |
| --- | --- | --- |
| Unfinished work is a todo | Unfinished work goes in a todo file with a date in the file name. Never in a source comment. | Notes in comments that nothing kept in sync with the code |
| Rulings have a home | A decision the code obeys and cannot state goes in `PRODUCT.md` under "Rulings": the ruling, the reason, the date, and the source file the ruling governs. Reversing one is a product decision. | A deliberate asymmetry "cleaned up" by the next agent |
| No screenshots in a diff | A screenshot for a pull request goes in the description. No image is committed to show what a change looks like. | Two screenshots committed under a planning folder so a description could link to them |
| The README says what this is | The README describes this project and gives the commands that run the project. Scaffold text is deleted on day one. | A stranger reading framework boilerplate where the project description belongs |
| An unplanned item is an intent | A roadmap entry with no plan is never given as the reason for a decision. Justify each decision with what is true in the code today. | Work ordered around a future phase that had no plan |

## Save points, for an owner who is not technical

When the audience answer is "not technical", do not ask G1, G2, G3 or G5. Write these rules under
"Git rules" instead. The owner still gets every benefit of git: a history of the work, a way back
to any earlier version, and a copy kept online. The agent does all of it.

- **The agent keeps the history.** The owner never types a git command and never needs the word
  "git". Say "save point" for a commit, "go back" for undoing a change, and "online backup" for
  GitHub.
- **A save point after every change the owner approves**, and one before any change that touches
  more than one screen. The commit message is one plain sentence about what changed on screen:
  "Add the Settings screen with a reminder switch". Tell the owner in a few words: "Saved this
  version."
- **One line of work.** Commit to the main branch. No branches and no pull requests unless the
  owner asks, because nobody is reviewing them.
- **Going back never deletes anything.** When the owner says "undo", "go back" or "how it was
  yesterday", list the last five save points with the question tool, each as its date and its
  sentence. Undo the chosen changes with a new save point (`git revert`), never by rewriting
  history, then show the app as it now runs. Never force push, never reset a pushed branch.
- **Unsaved work is raised, never dropped.** When a session starts with changes that are not in a
  save point, say in one sentence what they change on screen, and ask with the question tool:
  "Save them" or "Throw them away". Throw nothing away without that answer.
- **Offer the online backup once**, after the owner first says "Looks right" to a screen:
  "Keep a private copy online, so the work survives if this Mac is lost or broken? It is free."
  When they say yes, make it as "Online backup" below says. From then on, push every save point
  as soon as it is made, and say "Saved and backed up."

### Online backup

The agent runs the backup with GitHub's command line tool, `gh`, and assumes it is installed and
signed in. It never signs in on the owner's behalf.

1. **Make the private copy.** Run `gh repo create <product-name> --private --source <product
   folder> --push`. Tell the owner the copy exists and that it is private to them.
2. **Push every save point** with `git push` as soon as it is made. When a push fails for lack of
   internet, tell the owner the work is saved on this Mac and will back up with the next save
   point, and push again then.

When `gh` is missing or not signed in, talk the owner through it one step at a time, waiting for
"done" after each. GitHub changes these screens; when a step does not match what the owner sees,
read GitHub's current help page before guessing.

- **`gh` is missing** (`gh --version` fails): open cli.github.com in their browser, click the
  download for macOS, then double-click the downloaded installer and click through it. It asks for
  the Mac's password once.
- **Not signed in** (`gh auth status` fails): when they have no GitHub account, they make one at
  github.com/signup first. Then:
  1. Open the Terminal app: press Command and Space, type "Terminal", press Return. In the
     Claude Code CLI, they can instead type `! gh auth login` in the prompt and skip to step 3.
  2. Type `gh auth login` and press Return.
  3. Answer the questions with the arrow keys and Return: GitHub.com, then HTTPS, then Yes to
     authenticate Git, then "Login with a web browser".
  4. Copy the one-time code it shows, press Return, paste the code into the GitHub page that
     opens, and click Authorize.
  5. Say "done". Check with `gh auth status`, then go back to the step that failed.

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

### G4. Project management tooling

- **Question:** "Do you want project management tooling (GSD) on this project?"
- **Yes, use GSD** (recommended for a product with a roadmap): GSD owns milestones, phases, plans
  and verification. Write one line in `CLAUDE.md` saying so, plus the four limits below. Do not
  describe how GSD works in the rule file: GSD documents GSD.
- **No tooling** (recommended for a site, a toy or a library): open work lives in dated todo files
  and nothing else.
- Recommend by the scope answer from Step 1, and show the cost beside the options. One GSD
  milestone in the source repositories ran 12 phases, 124 plans and about 1,000 commits for
  product code that changed by roughly zero net lines.
- This skill decides whether the tooling is used. Setting GSD up and running a phase are GSD's
  job.

Limits on the tooling, written when G4 is "Yes":

- **An audit never grows the milestone the audit belongs to.** The milestone takes the items the
  owner marks urgent. Every other item becomes a todo or goes to the next milestone, and the full
  list still goes to the owner. Failure: one audit took a milestone from 8 requirements to 29 and
  from 2 phases to 20.
- **Changes of the same kind share one phase.** Group merges, renames and deletes by the table
  they write. Failure: one phase merged a single mutation with 3 code commits and 18 documentation
  commits.
- **No design spec for a change no screen shows.** Failure: a design spec and a design review
  written for a GraphQL change.
- **Write to the tool's ledgers through the tool.** Failure: a hand edit wrote a status word the
  tool did not accept, and every later append failed.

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

### G7. Swift agents

- Skip unless the project builds with Swift, or the scope answer is "An iPhone app".
- **Question:** "Should Swift work run through the swift-engineering plugin's agents?"
- **Yes, the plugin** (recommended for any Swift app): the plugin ships four agents and the Swift
  skills they load. Before writing the rule, read the plugin's README at
  `https://github.com/johnrogers/claude-swift-engineering` and copy the agent names from it, because
  the agent set changes between versions. Writes to `.claude/settings.json`:

  ```json
  {
    "extraKnownMarketplaces": {
      "claude-swift-engineering": {
        "source": { "source": "github", "repo": "johnrogers/claude-swift-engineering" }
      }
    },
    "enabledPlugins": { "swift-engineering@claude-swift-engineering": true }
  }
  ```

  Once the workspace is trusted, these settings register the marketplace, but they do not install the
  plugin. Add the install command to "Commands" in `CLAUDE.md` and to the README, to run once per
  clone: `claude plugin install swift-engineering@claude-swift-engineering --scope project`.

  Writes to `CLAUDE.md` under "Swift agents":

  - **Plan before building.** `swift-architect` writes the plan for a feature that touches more
    than one screen or adds a model, to `docs/plans/<feature>.md`, and writes no code. The main
    session implements the plan with the plugin's skills loaded.
  - **Tests come from `swift-test-creator`.** Unit tests use Swift Testing (`@Test`, `#expect`,
    `#require`). UI tests stay on XCTest, because Swift Testing has no UI automation.
  - **Review before done.** `swift-code-reviewer` reviews every change in a fresh context before
    the change is called done, and every finding goes to the owner.
  - **`swift-modernizer` runs only on a migration** of completion handlers, `ObservableObject` or
    UIKit code, and never on new code.
  - **A missing agent is reported.** When an agent is not available in the session, do the work in
    the main session and say in the report which agent did not run.
  - **Plans name the agent or skill each task uses**, when G4 is "Yes".
  - Failure prevented: a project's rule named `swift-engineer` and `swiftui-specialist`, two
    agents the plugin had dropped by version 0.2.1, so the rule sent every session after agents
    that did not exist.
- **No plugin:** the main session writes Swift with no agents. Write nothing under "Swift agents".
