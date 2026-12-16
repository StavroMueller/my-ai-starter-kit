# Gates

Each rule the interview writes gets one of the gates below, or
is listed in the closing report as ungated. Install each gate in the project's own stack, run each one,
and show the output.

Two principles from the source repositories:

- **A passing gate is the floor.** The prose checker passes copy that still gets rejected. Tests
  pass on code that fails against the live server. Say which faults a gate cannot see.
- **A gate too expensive to run gets skipped.** Scope every gate to run on each change.

## Which gate for which rule

| Rule | Gate | Notes |
| --- | --- | --- |
| Word and phrase tells, em dashes | `tools/copy-check/check.mjs` | Shipped in `scripts/`. Exit code 1 on any failure. |
| Project banned words | `tools/copy-check/house-words.json` | Read by the checker. See below. |
| Stubs, uniform sentence length, paragraphs over three sentences, words of 13 letters or more | The checker's `review` lines | Judgment calls. They never fail the run. |
| Flourishes, product as a person, claims | None | Read the text against `copy.md`. List as ungated. |
| No comments | A test that parses every source file | Use the language's own parser. See below. |
| No single-letter or abbreviated names | A lint rule | ESLint `id-length`; a custom Credo check in Elixir. |
| No catch-all handlers, no logic in the entry layer | Custom lint checks | One check per rule, named for the rule. |
| A pipe never ends in `case` | A custom Credo check in Elixir | Match `{:\|>, _, [_, {:case, _, _}]}` in the AST and fail on it, `Repo.transaction()` included. |
| Lint is clean | The linter in strict mode, in the pull request workflow | Zero issues, and never a baseline file. |
| Tokens only, no literals in components | A search-based design gate | See below. |
| Contrast floors | A unit test over the token file | Recompute each ratio, and assert the floor. |
| Numbers stated in `DESIGN.md` | A unit test that reads the document | Recompute each stated ratio from the tokens. |
| Static pages match the tokens | A sync script plus a drift check in the design gate | |
| Two files must agree on a value | One shared constant, or a test that reads both | |
| A rule the code enforces | A test that fails when the rule breaks | Replaces the comment that would have explained the rule. |
| Conventions that need a reader: a name that lies, a rule written twice, logic in the wrong layer | `/holocron-audit` | An agent reads the code against `conventions.md`. Run on changed files before a pull request. A read, so never a build gate. |
| Live-run proof | A tagged critical lane in the browser tests | Small enough to run on every change. |
| Reply rules in chat | A prompt hook | See below. |
| Sign-off line | A stop hook | See below. |
| Swift agents are installed | `enabledPlugins` and `extraKnownMarketplaces` in the committed `.claude/settings.json` | The settings register the marketplace and never install the plugin; each clone runs `claude plugin install swift-engineering@claude-swift-engineering --scope project` once. Whether a session called the agents stays ungated. |

## The prose checker

Run these in the product's folder. `KIT` is the folder that holds the starter kit, which is `.`
when the skills were copied into the product.

```bash
mkdir -p tools/copy-check
cp "$KIT/.claude/skills/house-rules/scripts/copy-check.mjs" tools/copy-check/check.mjs
node tools/copy-check/check.mjs README.md
```

`house-words.json` sits beside the script and adds the project's own bans:

```json
{
  "words": { "banned here": ["apply", "application"] },
  "phrases": { "house phrase": ["the door"] },
  "allow": ["quite"]
}
```

`allow` removes a word from the shipped lists and from the long-word review line. The checker ignores text inside double quotes and
backticks, so a rule file can quote a banned phrase as a specimen.

## The comment gate

Write a test that walks every source file with the language's parser and fails on any comment
that is not a tool directive. A regular expression will not do: `//` appears inside strings and
addresses.

In TypeScript, use the compiler's `getLeadingCommentRanges` and
`getTrailingCommentRanges` over each node. In Elixir, use a Credo check for `lib`, `test` and
`config`, plus a test that scans migrations and seeds.

Keep one allowlist of directives:
`eslint-disable`, `@ts-expect-error`, `prettier-ignore`, the shebang line. Skip generated
directories by name.

Removing existing comments is a separate task with a separate review. One removal checked 376
comments and found nine that were false, so read each comment before deleting, and move any
ruling to `PRODUCT.md`.

## The design gate

A shell script that searches component files and prints one `FAIL` line per rule with the
matching lines, or `GATE PASS` when nothing matched. One search per rule:

- typeface names and font family literals outside the theme file
- hex and `rgb(` literals outside the token file
- letter spacing and uppercase set outside their tokens
- radius and shadow values outside the allowed set
- font sizes in pixels, and sizes under the floor
- the accent token used outside the named roles
- any difference between the token file and the static pages

Each rule may carry a short list of files that are exempt for a stated reason, such as print
layouts that need pixel sizes. Split the search paths into groups so one area can be run alone.

## Hooks for chat rules

A rule file loads once at the start of a session and fades as the conversation grows. Two hooks
in `.claude/settings.json` keep the reply rules in force:

- **`UserPromptSubmit`:** a script that prints a short list of the reply rules as additional
  context on every turn. Keep the list to about a dozen lines, because the list prints every turn. Pick
  the rules that get dropped mid-session.
- **`Stop`:** a script that reads the transcript, finds the last assistant message, and exits with
  code 2 when a final text reply lacks the sign-off line. Check `stop_hook_active` first so the
  hook cannot loop. Judge only a message whose last block is text: a turn that rests on a tool
  call has no sign-off yet. On any internal error exit 0, so the hook can never wedge a session.

Commit both scripts beside `settings.json`, so the rules reach every machine.

## The kit's hooks

The kit runs these hooks itself, from `.claude/hooks/` and `.claude/settings.json` at its root,
because a person who is not technical opens the kit and not the product. Each hook finds the
product through `.claude/product` in the kit, or uses its own folder when installed in a product,
and reads the owner's audience from the product's `CLAUDE.md` on every run, so a changed answer
takes effect at once. A fault inside a hook lets the session carry on.

Every hook runs through `run.sh`, which finds a Node of 20.12 or later on the `PATH`, in the
Homebrew and installer folders, or under a version manager. With none, every hook passes in
silence, and the session start tells the agent the hooks are off and to install Node with the
owner.

| Hook | Event | Who | What it does |
| --- | --- | --- | --- |
| `session-start.mjs` | `SessionStart`, also after a summary | Everyone | Tells the agent which product was last worked on, who it is talking to, whether house rules exist, and how many screens of the app plan are built and which is next |
| `correction.mjs` | `UserPromptSubmit` | Everyone | When a message reads as a rejection, has the agent fix the work and record the ruling with record mode |
| `stop.mjs` | `Stop` | Everyone building the iPhone app | Blocks a reply in a turn that changed the app's code after the last screenshot in `ios/screenshots/` |
| `stop.mjs` | `Stop` | Not technical | Blocks a reply that shows code formatting, a path, a file name, a command or an error trace, unless the person asked for that detail; asks for a plain rewrite |
| `notify.mjs` | `Notification` | Not technical, on a Mac | A Mac notification when the agent is waiting on the person |
| `pre-tool.mjs` | `PreToolUse` | Everyone | Asks the person before an upload to Apple, the paid program sign-up, or a write into the kit outside the product |
| `pre-tool.mjs` | `PreToolUse` | Not technical | Also asks before a force push or deleting a folder that is not build output |
| `pre-tool.mjs` | `PreToolUse` | Technical | Refuses `gh pr create` until `.claude/holocron-audit.last` names the current commit |
| `copy-check.mjs` | `PostToolUse` | Technical | Runs the prose checker on each Markdown file written, and hands any failure back to the agent |

Every `Stop` block checks `stop_hook_active` first, so a hook blocks a reply once and never loops.

To install the hooks in a product:

1. Check that `bash .claude/hooks/run.sh session-start` in the kit prints nothing about Node. When
   it says the hooks are off, walk the owner through "Installing Node" in the `prototype-to-ios`
   skill first.
2. Copy `.claude/hooks/` from the kit to the product's `.claude/hooks/`.
3. Merge the `hooks` block from the kit's `.claude/settings.json` into the product's
   `.claude/settings.json`, keeping any hook the product already has.
4. Add `.claude/holocron-audit.last` to the product's `.gitignore`.
5. Feed each hook a sample input, as in the table above, and show the output.

## The pull request workflow

Add one job per stack that runs the formatter check, the type check, the unit tests, the linter
and the design gate, and one step for the prose checker over the files that hold copy.
