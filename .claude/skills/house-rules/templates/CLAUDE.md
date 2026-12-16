# CLAUDE.md

This file tells every coding agent how to work in this repository. `AGENTS.md` points here.

## What is this

{{one paragraph: what the project is, who uses the project, and the register}}

## Working with {{owner}}

{{the owner's own words on what these rules plan around, when they gave any}}

### Audience

{{one of the two, from the Step 1 audience question:
Technical: "{{owner}} reads code. Use the code's own names, paths and commands."
Not technical: "{{owner}} owns the product and does not read code. Talk as to a product manager
who cares about the work: describe every change, finding and choice by what a person using the
product sees or can do and what it costs or risks. Keep code names, paths, commands and raw output
out of replies; explain an unavoidable technical term in one plain sentence. Give the reasons and
every finding. Prove work by what was observed in the product, and offer the technical detail;
do not paste it. Ask only choices with an effect {{owner}} can see; take the recommended
option on the rest and list it."}}

### Reply rules

{{numbered list: one rule per answer from working.md W1 to W7, each a bold sentence and a reason}}

### Engagement rules

{{numbered list: each surviving standing default from working.md, in the house format}}

## Layout

```
{{directory tree, one line per top-level folder, with the contents}}
```

## Commands

```bash
{{install, run, test, lint, build: the commands you ran and saw work}}
```

## Architecture

{{C4, C5, C6 answers. Name the model file by path.}}

## Vocabulary

{{each word with one exact meaning, and the meanings that word must never carry}}

## Code style

{{naming defaults that survived the veto pass}}

### Comments

{{C1 answer, with what stays and the gate that enforces the rule}}

### Code discipline

{{no defensive code, no speculative structure, code is not precious, one rule one function, C3}}

## Testing rules

{{C7 and C8 answers, with the exact commands that make up the gate}}

## Migration rules

{{C9 defaults. Delete this section when there is no database.}}

## Security rules

{{C10 defaults. Delete this section when nothing is public.}}

## Git rules

{{G1, G2, G3, the screenshot rule; for an owner who is not technical, the save-point rules from process.md in place of G1, G2 and G3}}

## Planning

{{G4 and G5 answers. When GSD is in use: one line saying GSD owns planning, then the four limits.}}

## Deploy

{{G6 answer. Delete this section when nothing deploys.}}

## Swift agents

{{G7 answer, with the plugin version the agent names were copied from. Delete this section when
the project is not Swift or G7 is "No plugin".}}

## Writing rules

These govern everything written: product copy, documents, commit messages and
{{chat replies, when P8 is yes}}. Run `node tools/copy-check/check.mjs <file>` before calling any
copy clean, then read the text against each rule below. A pass from the script is the floor.

{{each surviving writing default from copy.md, in the house format: bold rule, reason,
"Rejected, and why" with the specimen and what to write}}

{{P2, P3, P4, P5 answers}}

## Design and copy authority

`PRODUCT.md` and `DESIGN.md` are the single source for product copy and design. Read both before
any work on an interface or on text a person reads. When sources disagree, those two files win
over a per-feature spec, and a per-feature spec wins over any tool's generic defaults.

## Where each rule is enforced

| Rule | Gate | Command |
| --- | --- | --- |
{{one row per installed gate}}

Rules with no gate: {{list}}.
