---
name: house-rules
description: Interview the owner of a project with targeted questions, then write the rules that stop an agent's code, copy and design from reading as generated, plus the checks that enforce them. Writes CLAUDE.md, AGENTS.md, PRODUCT.md and DESIGN.md and installs a prose checker. Use when starting a new app, when adopting this starter kit in an existing repository, or when the user says "interview me", "house rules", "set up this project for AI", "write my CLAUDE.md", "AI smell", "this reads as generated", or "record this rule".
metadata:
  version: 1.0.0
---

# House rules

You interview the owner of a project and turn the answers into rule files an agent reads on every
run. The deliverable is four rule files, a prose checker and a convention audit:

| File | Holds |
| --- | --- |
| `CLAUDE.md` | How to work with the owner, code rules, writing rules, git and testing rules |
| `AGENTS.md` | One paragraph that sends every other agent to `CLAUDE.md` |
| `PRODUCT.md` | Who uses the product, voice, every on-screen copy ban, rulings the code obeys |
| `DESIGN.md` | Tokens, type, named design rules, do and do not |
| `tools/copy-check/` | The prose checker, with the project's own banned words |
| `.claude/skills/holocron-audit/` | The convention audit, with a checklist built from the code answers |

The questions come from rulings recorded in four projects, most of them written after the owner
rejected a piece of work.

## Invocation

- `/house-rules`: the whole interview, or the rest of one that stopped partway.
- `/house-rules quick`: scope round, the standing defaults with one veto pass, and the facts only
  the owner holds. No taste rounds.
- `/house-rules code`, `copy`, `design`, `working`, `process`: one domain.
- `/house-rules record`: write down one ruling after the owner rejects a piece of work. See
  "Record mode" below.

Every form takes the product's path as a last argument: `/house-rules quick ../my-product`.

## Where the product is

The skill runs in one of two places: inside the product's repository, or inside the starter kit
with the product in another folder. Settle which before Step 0.

1. A path argument names the product.
2. With no path, look at the working folder. A folder that holds this kit and no product code is
   the kit: ask in plain chat, "Where is the product?" Any other folder is the product.
3. Confirm the path exists. When the folder is not a git repository, say so and ask whether to
   run `git init` there.

From then on the product's folder is the target:

- Read the repository, count the tells and run the checker in the target.
- Write the four rule files, `tools/copy-check/` and `holocron-audit` into the target.
- Read this skill's own references, templates and scripts from the folder that holds this file.
- Write nothing into the starter kit. The kit holds the skills, and each product holds that
  product's rules.

Say the target's full path in chat before the first write, so a wrong folder is caught early.

## How to ask

These nine rules govern every round.

1. **Read before you ask.** Never ask what the repository answers. Step 0 lists what to read. A
   lint config that bans comments answers the comment question; write the rule and move on.
2. **Ask choices with the question tool.** Use the multiple-choice question tool (`AskUserQuestion`
   in Claude Code), recommended option first, at most four questions a round. Each option says what
   changes in the code, on the screen or in the reply. An option made of a name alone is not an option.
   With no question tool, ask one numbered question at a time in chat.
3. **Ask taste with specimens.** Put two
   to four real pieces side by side in the option previews and ask which one ships. Take the
   specimens from the repository when the repository has them, and from the reference files otherwise.
   Render code specimens in the project's main language.
4. **Ask facts in plain chat, one at a time.** A product name, three voice words, a line the owner
   wrote and likes, a product the work must never resemble: these have no options. Ask one, wait,
   ask the next.
5. **Write after every round.** Put the answers in the file that owns them before the next round
   starts. A section that exists in a rule file is an answered round, so a second run skips that section and
   an interrupted interview loses nothing.
6. **Record every rule in the house format.** The rule in one bold sentence, the reason in one
   more, a rejected specimen with the replacement text, then who ruled and the date. The
   losing specimen from a taste round is the rejected specimen.
7. **Skip a question whose answer changes no file.** Skip a domain that is out of scope. Skip the
   conditional questions when the condition is false: no database, no migration rules.
8. **Give every rule a gate, or list the rule as ungated.** `references/gates.md` maps each rule to a
   script, a lint check, a test or a hook.
9. **Push back.** When an answer contradicts an earlier answer or the code, say so with the
   evidence and ask once which one stands.

## Step 0: read the repository

Read these in the target before the first question, and say in chat what you are reading:

- The manifest, the lockfile, the lint and formatter configs, the CI workflows.
- Any existing `CLAUDE.md`, `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `.impeccable.md`,
  `.github/copilot-instructions.md`, `README.md`.
- The last thirty commit subjects, for the commit style in use.
- Three of the largest source files and one test file.
- Every string a person reads: on-screen text, page titles, meta descriptions, the README.
- The style source: tokens, theme file, the main style sheet.

Then count the tells. Each reference file opens with a "Look first" list for that file's domain.

Run `node scripts/copy-check.mjs` from this skill's folder on the prose you found.

Then ask the audience question from Step 1 on its own, because its answer sets how everything after
it is written, the table included. Report the counts in one table: tell, count, one example with file
and line. Show every row. For an owner who is not technical, name each tell by what it costs the
product and drop the file and line column; offer the locations on request.

A tell that turns up in the code becomes the specimen for the matching question: "This repository has
212 comments, and here are two of them. Which rule do you want?"

An empty repository skips the counting and goes to Step 1.

## Step 1: scope round

Ask the audience question first and alone, then the other three in one round.

0. **Are you technical?** "Yes: I write or read code" or "No: I own the product but do not work in
   the code". Write the answer to `CLAUDE.md` under "Working with {owner}", "Audience", before the
   next question, and follow "Audience" below for the rest of the interview. When this
   conversation or an "Audience" section already in the target's `CLAUDE.md` has settled the
   answer, keep it and do not ask again.
1. **What is being built?** A product people sign in to; a marketing or personal site; a toy or a
   game; an iPhone app; a library, a command-line tool or an API. This picks the register and
   switches the conditional questions on or off. "An iPhone app" switches on G7 in
   `references/process.md` before any Swift code exists, and the close names `/prototype-to-ios`
   as the next action when the owner has a prototype.
2. **Which rule sets?** Multiple choice: working together, code, copy, design, process. Recommend
   all that apply to the answer above.
3. **How deep?** "Defaults with a veto pass" (recommended for a first run) or "Every question".

## Audience

The audience answer decides how the agent talks to the owner, in this interview and in every
session after it. It never decides how much work gets done or how much gets reported.

**Technical.** Run everything as written in this file.

**Not technical.** Talk to the owner as to a product manager who cares about the work and does not
read code:

- Describe every change, finding and choice by what a person using the product sees or can do, and
  by what it costs or risks: users, money, time, trust.
- Keep code names, file paths, commands and stack traces out of the reply. When a technical term
  cannot be avoided, explain it in one plain sentence the first time it appears.
- Give the reasons. An owner who cares wants the why, in product terms, and the full set of
  findings, never a trimmed one.
- Prove work by what was observed in the product: "I signed up as a new user and the welcome email
  arrived". Offer the test output; do not paste it.
- Ask only what the owner can judge: product, user, risk and cost trade-offs. A choice with no
  effect the owner can see takes the recommended option, marked "default, not yet ruled on", and
  goes in the close report.
- Show taste specimens the owner can see: copy, screens, replies. Never show code specimens. In the
  code round, write the standing defaults without a veto table, and ask a code question only when
  it can be put as a product trade-off, such as C7 on proof as "what must I try in the product
  before I call a change done".
- Answer W3 in `references/working.md` with "Plain words" without asking it.
- In the process round, write "Save points, for an owner who is not technical" from
  `references/process.md` in place of G1, G2, G3 and G5, in every mode, quick included.

## Step 2: domain rounds

Load only the reference files in scope, in this order:

| Order | File | Covers |
| --- | --- | --- |
| 1 | `references/working.md` | Reply shape, tone, vocabulary, density, proof, findings |
| 2 | `references/code.md` | Comments, naming, defensive code, structure, tests, data, security |
| 3 | `references/copy.md` | Voice, the writing tells, on-screen copy, vocabulary |
| 4 | `references/design.md` | Register, ground, type, depth, accent, the generated look |
| 5 | `references/process.md` | Git, commits, whether to use GSD, reviews, deploys, Swift agents |

Each file has the same three parts:

- **Standing defaults.** Rules that hold on nearly every project. Show the whole list once as a
  table and ask one question: "Keep all of these" (recommended) or "Let me strike some". Write the
  survivors. Do not ask one question per default.
- **Questions.** Where projects differ. Each one names a condition, the options, the specimen
  and the rule text each option writes.
- **Facts.** What only the owner holds. Plain chat.

In quick mode, write the standing defaults after the veto pass, ask the facts, and write the
recommended option for every question, marked "default, not yet ruled on" so the owner can find
them later.

## Step 3: write the files

Start from `templates/`. Fill each placeholder from the answers, delete every section that is out
of scope, and keep the section order. When a rule file already exists, add to that file and keep what the
owner wrote; where an old line and a new answer disagree, ask which stands.

All four files are prose a person reads, so the writing rules in `references/copy.md` govern them.
Run the checker on each file before calling the file written.

## Step 4: install the gates

Follow `references/gates.md`:

1. Copy `scripts/copy-check.mjs` from this skill's folder to `tools/copy-check/check.mjs` in the
   target, and write the project's banned words to `tools/copy-check/house-words.json` there.
2. Copy the `holocron-audit` skill from this kit into the target's `.claude/skills/`. Rewrite
   `conventions.md` from the code answers: delete each section whose condition is false, delete
   each entry the owner struck, add the project's own entries, and fill "Borrowed idioms" for the
   project's language. Skip this step when the code rule set is out of scope.
3. Add the lint rules, guard tests and hooks that the chosen rules call for, in the project's own
   stack.
4. Install the kit's hooks in the target, as "The kit's hooks" in `references/gates.md` says, so
   they also run when someone opens the product directly, without the kit.
5. Add the checks to the pull request workflow.
6. Run every gate you installed and show the output. Run `/holocron-audit` once on the three
   largest source files and report every finding. A gate that fails on code that already
   exists is a finding for the owner: list each failure, and ask whether to fix them now or record
   them in one todo. Do not weaken the gate to get a pass.

## Step 5: close

Report in the register the audience answer picked, in this order:

1. Every rule written, grouped by file, one line each.
2. Every gate installed, with the command and the result you observed.
3. Every rule with no gate.
4. Every default written without a ruling.
5. One next action.

## Record mode

Use this when the owner rejects a piece of work after the interview.

1. Name the class of fault, wider than the one line that was flagged. "This sentence ends on a
   flourish" is a class. "Change this word" is one instance.
2. Sweep the whole artifact for every member of the class and fix them all in the same pass.
3. Write the rule into the file that owns the topic, in the house format, with the rejected line
   as the specimen and today's date.
4. When a word list can see the fault, add the word or phrase to `house-words.json`.
5. When the code can enforce the rule, add the gate.
6. When the rule is a code rule, add an entry to `conventions.md` in `holocron-audit` under the
   next free id.

Rules the owner states go in the repository. Machine-local memory stays on one machine and reaches
no other agent.
