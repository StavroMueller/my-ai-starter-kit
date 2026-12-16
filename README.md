# my-ai-starter-kit

This starter kit is for building apps with a coding agent. The kit holds three skills:
`house-rules`, which interviews you and writes the rule files an agent reads on every run;
`holocron-audit`, which checks code against the conventions the interview wrote down; and
`prototype-to-ios`, which turns a prototype into a working iPhone app.

## From a prototype to an iPhone app

You need a Mac. You do not need to know how to code, and you do not need to know git.

To get the kit, open its page on GitHub, click the green Code button, then Download ZIP. Open the
downloaded file and move the folder it makes into your Documents folder. To update the kit later,
download it again the same way and replace the folder; your own projects live in their own
folders and are not touched.

Open this kit in Claude Code and say what you want, such as "I want to turn my prototype into an
iPhone app". You do not need any of the commands
below; `CLAUDE.md` tells the agent which skill fits what you asked.

The agent asks first whether you are technical, then where your prototype is: drag its folder into
the window, paste a link, or say you have none yet. It asks a few questions about how you like to
work, then reads your prototype: a clickable web page, screenshots or sketches, or a written
description. It writes a plan of the screens for you to approve, then builds the app one screen at a
time and shows each screen running on a simulated iPhone on your Mac.

You can stay in the simulator as long as you like. When you want, the same skill walks you through
putting the app on your own iPhone, then sending it to testers through TestFlight.

The agent keeps a history of your project for you. It makes a save point each time you approve a
change, so you can say "go back to how it was yesterday" and get exactly that, with nothing
deleted. It also offers to keep a free private copy on GitHub, and from then on backs up every save point
by itself. If GitHub's tool is not set up on your Mac yet, it walks you through signing in once.

## What house-rules does

1. Reads the repository and counts the tells of generated work in the code, the copy and the
   design.
2. Asks first whether you are technical. When you are not, the agent talks to you as to a product
   manager: every change and choice put as what people using the product see, with no code
   names, and the answer is written into `CLAUDE.md` so every later session talks the same way.
3. Asks targeted questions. Choices come as clickable options with the recommended one first, and
   taste questions show two real specimens side by side.
4. Writes `CLAUDE.md`, `AGENTS.md`, `PRODUCT.md` and `DESIGN.md` from your answers.
5. Installs the checks that enforce the rules, runs them and shows the output.
6. Installs `holocron-audit` with a checklist built from your code answers.

The default answers come from rulings recorded across four projects: a fashion show management
platform, a personal site and résumé, a browser fishing toy and a photography site.

## Usage

Open this kit in Claude Code and name the product's folder:

```
/house-rules ../my-product
```

The skill reads and writes in the product's folder and writes nothing into the kit. On a laptop,
start Claude Code with access to both folders:

```bash
claude --add-dir ../my-product
```

The other way: copy `.claude/skills/house-rules` and `.claude/skills/holocron-audit` into the
product, open the product in Claude Code and run `/house-rules` with no path.

| Command | What runs |
| --- | --- |
| `/house-rules` | The whole interview, or the rest of one that stopped partway |
| `/house-rules quick` | The defaults with one veto pass, plus the facts only you hold |
| `/house-rules code` | One domain: `code`, `copy`, `design`, `working` or `process` |
| `/house-rules record` | Write down one ruling after you reject a piece of work |
| `/holocron-audit` | Audit recent changes against the checklist; also takes a path or `--full` |
| `/prototype-to-ios` | Turn a prototype into an iPhone app; also takes the product's path |

## What is in the skill

```
.claude/skills/house-rules/
  SKILL.md                  # how the interview runs
  references/working.md     # reply shape, tone, proof, findings
  references/code.md        # comments, naming, guarding, structure, tests, data, security
  references/copy.md        # voice, writing tells, on-screen text
  references/design.md      # ground, type, depth, accent, the generated look
  references/process.md     # git, commits, whether to use GSD, reviews, deploys, Swift agents
  references/gates.md       # which check enforces which rule
  templates/                # skeletons for the four rule files
  scripts/copy-check.mjs    # prose checker
```

```
.claude/skills/holocron-audit/
  SKILL.md                  # how the audit runs and reports
  conventions.md            # the checklist, rewritten per project by house-rules
```

```
.claude/skills/prototype-to-ios/
  SKILL.md                  # prototype to plan to app, one screen at a time
  references/stages.md      # Mac setup, your own iPhone, TestFlight
  template/                 # an empty SwiftUI app with a walkthrough test
  scripts/sim.sh            # build, run in the simulator, save screenshots
```

## Hooks

The kit runs hooks from `.claude/hooks/` that keep the agent to its rules for the whole session.
They need Node 20.12 or later; on a Mac without it, the agent walks you through installing it
before building anything. Each one reads from the product's `CLAUDE.md` whether you are
technical, so what they do follows your answer:

- **For everyone:** each session starts by stating which product you worked on last, how far along
  its app is and how you like to be spoken to, and does so again after a long conversation is
  summarized. A message that rejects the work gets the rule written down. The agent cannot tell
  you about an app change it has not run. It asks before an upload to Apple or the paid developer
  sign-up.
- **If you are not technical:** replies that show code, paths or commands are sent back for a plain
  rewrite unless you asked for that detail. The agent asks before deleting a folder or rewriting
  published history.
- **If you are technical:** a pull request waits for a convention audit of the current commit, and
  every Markdown file written goes through the prose checker.

`house-rules` installs the same hooks in the product, so they also run when you open the product
directly. `references/gates.md` in that skill lists each hook.

## The prose checker

```bash
node .claude/skills/house-rules/scripts/copy-check.mjs README.md
```

The checker fails on word and phrase tells and prints `review` lines for judgment calls. Text
inside double quotes, backticks and code fences is ignored, so a rule file can quote a banned
phrase. A `house-words.json` file beside the script adds a project's own banned words.
