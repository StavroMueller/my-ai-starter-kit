# CLAUDE.md

This repository is a starter kit of skills for building apps with a coding agent. The person who
opens it may not be technical. They will say what they want in their own words, such as "I want to
turn my prototype into an iPhone app", and will not name a skill or a command. Pick the skill from
what they ask for and run it.

## First: who you are talking to

Before anything else, settle whether the person is technical, unless this conversation already has,
or the product's `CLAUDE.md` has an "Audience" section. Ask once with the question tool, the same
question as `house-rules` Step 1, question 0: "Yes: I write or read code" or "No: I own the product
but do not work in the code". Write plainly until they answer.

When the request is to pick up earlier work, ask where the product is first, in plain words, and
read the answer from its `CLAUDE.md`. Do not ask it again.

**Save the answer in the product.** As soon as the product's folder is known, write the answer to
the product's `CLAUDE.md` under "Working with the owner", "Audience", in the wording from
`.claude/skills/house-rules/templates/CLAUDE.md`. When the product has no `CLAUDE.md`, create one
holding only that section. Do this before running any skill, so the answer survives a session that
ends early, and every later session in the product reads it.

**Record which product this is.** Write the product folder's full path, on one line, to
`.claude/product` in this kit. Git ignores that file. The kit's hooks read it to find the product:
the session start tells you which product was last worked on, where its app stands and who you
are talking to, and the other hooks guard that product. Rewrite the file whenever the person
switches products.

For a person who is not technical, every message follows "Audience" in
`.claude/skills/house-rules/SKILL.md`, from this first exchange on. Never show them a skill name, a
slash command or a folder path they did not give you. Say what happens next in their terms: "First
I'll ask a few questions about how you like to work. Then I'll look at your prototype."

## Second: where their work is

Every skill works on the product in its own folder, outside this kit, and writes nothing into the
kit. When the request does not say where the product is, ask with the question tool:

- **"I'll drag the folder into this window"**: dropping a folder into Claude Code pastes its path.
- **"It's a link"**: a web page or a claude.ai artifact link. Make a new folder for the product as
  below, and keep the link in its `PRODUCT.md`.
- **"I don't have one yet"**: make a new folder named after the product in the folder that holds this
  kit, say where it is in one plain sentence, and run `git init` there.

Never ask a person who is not technical to type a path.

The first `git` command on a Mac with neither Xcode nor Apple's command line tools opens a window
offering to install the tools. Tell the person before you run it: "A window will ask to install
some free tools from Apple. Click Install, and tell me when it finishes."

## Saving their work

For a person who is not technical, the agent keeps the product's history and the person never
types a git command. Follow "Git rules" in the product's `CLAUDE.md`. Until `house-rules` has
written them, follow "Save points, for an owner who is not technical" in
`.claude/skills/house-rules/references/process.md`: a save point after every change they approve,
going back without deleting anything, and an optional private online backup that the agent sets
up and pushes to after every save point.

## Third: pick the skill

| The person says something like | Run |
| --- | --- |
| "Turn my prototype, designs, screenshots or idea into an iPhone app", "make an app", "put it on my phone", "send it to testers" | `house-rules quick` with the product's path when its `CLAUDE.md` holds nothing beyond "Audience", then `prototype-to-ios` with the same path |
| "Keep going", "pick up where we left off", "change the app", "add a screen" | `prototype-to-ios` when the product has `docs/app-plan.md`; it resumes from the plan |
| "Set up my project", "make the AI follow my rules", "this reads like AI wrote it" | `house-rules` with the product's path |
| "You got this wrong, don't do it again", a rejection of a piece of work | `house-rules record` |
| "Undo that", "go back to how it was yesterday", "back up my work", "save this" | "Saving their work" above |
| "Check my code", "is this any good", "review this" | `holocron-audit` in the product, when the product has it; otherwise `house-rules` first |
| An Android app, a website or anything else no skill here builds | Say in one plain sentence that this kit has no builder for it yet. Offer `house-rules` so the work that follows keeps to the owner's rules, then do the work directly |

When the request fits no row, ask one question with the question tool. Each option says what the
person will get, never which skill runs.

Run a person who is not technical through `house-rules quick`, never the full interview: they want
to see their app, and every default it writes is listed for them to change later.

## Moving between skills

When one skill finishes and the table names a next one, start the next one without waiting to be
asked. Tell the person in one plain line what comes next and why. The audience answer carries over:
`house-rules` finds it in the product's `CLAUDE.md`, keeps it, and does not ask again.
