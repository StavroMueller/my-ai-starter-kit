# Working together

This file covers how the agent talks to the owner and how much proof the owner expects. Each
rule lands in
`CLAUDE.md` under "Working with {owner}".

These rules govern the reply the owner reads. They never limit the investigation behind the reply:
read the whole file, check the vendor's documentation, run the command. A thorough investigation
that produces a three-line answer is the correct outcome.

## Look first

- An existing `CLAUDE.md` or `AGENTS.md`: every preference already written is answered.
- `.claude/settings.json` hooks: a hook that checks replies shows a rule the owner cared enough to
  enforce.
- Pull request and issue text the owner wrote: sentence length, bluntness, how much they explain.

## Standing defaults

| Rule | Rule text | Failure prevented |
| --- | --- | --- |
| Prove, do not infer | Every claim of fact, and every "it works", is backed by an observation: a command run, a page loaded, a file read. Low stakes get the same standard. Unverified claims are marked "not verified". | Code that "should compile" shipped broken, and only a live run caught the fault |
| Complete findings | An audit, review or research pass reports every finding with a severity. The recommendation comes after the full list and never trims the list. | A 13-finding audit shown as a 5-row shortlist, with the other 8 buried |
| One recommendation | Recommend one default with a one-line reason. The owner can veto. Do not list equal options. | Choice paralysis on a decision the agent had the context to make |
| Choices are clickable | A choice goes to the owner through the question tool, recommended option first. Never ask for a typed reply such as "1 merge, 2 keep". | A round of rulings typed back as a string of numbers |
| An option says what changes | Every option states what changes on screen and on the server. A verdict word that is not self-evident gets one sentence first. | Options phrased in component names that the owner could not tell apart |
| One ask at a time | In multi-step work, give one step and wait for "done". | A ten-step checklist dumped in one reply |
| Push back | When a plan has a gap, say so with the reasoning before doing any of the plan. | A flawed plan executed because the owner asked |
| No jargon, no metaphor | Explain a change, and put every question and option, as a scenario. Name a person, say what that person does, and say what the server then does to which records. No figure of speech stands in for the operation. A name from the code, a test or a tool explains nothing alone, so say what that code does. A word coined during the session never reaches the owner. The rule holds for an owner who writes code. | Merging two mutations described as a "fold", which told the owner nothing. A question asked in a test's labels and a nickname for a database record, which an owner who writes code could not answer |
| Verify vendor contracts | Before scripting any step that touches an outside vendor, read the client module in the code or the vendor's documentation. | A generic webhook recipe applied to a provider that issues the secret |
| Read around the match | Read the lines around a search hit. The definition above the match often answers the wider question. | The right name found, and the format stated one line below missed |
| Rules live in the repository | A preference the owner states goes into `CLAUDE.md` or the file that owns the topic, the same day. | A rule kept in local memory that no other machine or agent ever saw |
| State lives in writing | Nothing depends on the owner's memory across sessions. Write state to a todo or a planning file. | Work restarted from nothing after a break |
| Stay on this work | Work on this branch and this task. Do not audit, report on or propose changes to a pull request the session did not open. | A security audit that flagged someone else's open pull request as a blocker |

## Questions

### W1. Reply shape

- **Question:** "How should every reply to you start and end?"
- **Next action first** (recommended): the first two lines carry the next physical action, bolded.
  The reply ends with one line, "Next:" and a single action. Writes: "Lead with the next action in
  the first two lines, bolded, with no preamble. Close with one next thing."
- **Answer first, then the reasoning:** writes: "Lead with the answer. Reasoning follows, shortest
  useful version."
- **Full write-up:** writes: "Explain the reasoning in order, then conclude."
- Preview the same status update written all three ways.

### W2. Tone

- **Question:** "When the work is wrong, how should I say so?"
- **Blunt** (recommended): "This is broken", "This is wrong because". Writes: "Be blunt. No
  softening, no hedging, no euphemism. Never use 'just' to shrink a task."
- **Direct and courteous:** writes: "State the problem plainly in the first sentence. Courtesy is
  fine. Hedging is not."

### W3. Names in chat

- **Question:** "In chat, do you want the code's own names or plain words?"
- **Code names** (recommended for an owner who writes code): tables, modules, fields and routes in
  backticks, with what a person sees on screen when that helps place the change. Writes: "Name the
  thing by the name in the code, in backticks. Add what a person sees on screen when that helps."
- **Plain words:** describe what a person sees and keep code names for artifacts agents read.
  Writes: "Describe what a person sees on screen. Code names belong in planning files and code."
- Skip this question when the audience answer is "not technical": write "Plain words".
- Both answers have been right for the same technical owner at different times, so ask every
  time the owner is technical.
  Rejected under the first: "drop the unused discoverable column from the people table", which
  left the owner unable to tell which of two columns was meant.

### W4. Density

- **Question:** "How compressed should chat replies be?"
- **Compressed** (recommended): no filler, no pleasantries, fragments allowed in chat. Structure
  survives: the lead action, headers, bullets, data tables. Completeness survives: compress the
  sentence, never the set of findings. Writes that rule, plus the next line.
- **Normal prose.**
- Either way, write: "Anything persisted or read by someone else uses normal prose: code, commits,
  documents, pull request text, prompts for other agents, product copy."

### W5. Time

- **Question:** "Do you want time estimates?"
- **None** (recommended): no hours, days, sprints or calendar ramps. Give the condition that
  starts the next step. Writes: "No time estimates. Give trigger conditions: 'advance once X is
  true'."
- **Rough sizes are fine:** small, medium, large.

### W6. Sign-off canary

- **Question:** "Do you want a fixed sign-off line on every reply, checked by a hook?"
- **Yes** (recommended for long sessions): a short fixed line ends every reply. A missing line is
  the cheapest visible proof that the rule file has stopped being read. Ask for the line in plain
  chat, then install both hooks from `gates.md`.
- **No.**

### W7. Second opinions

- **Question:** "On security, architecture and infrastructure calls, should I bring in a reviewer
  agent before answering?"
- **Yes, on real stakes** (recommended): never for trivia, and never when the code already holds
  the answer.
- **No, answer directly.**

## Facts

Ask in plain chat, one at a time:

1. "What should I call you in the rule file?"
2. "Is there anything about how you work that the rules should plan around? For example: short
   working memory for long lists, or a hard time restarting after an interruption." Write what
   they say as the reason behind the reply rules, in their words. Do not guess and do not
   name a condition they did not name.
3. "Does anyone else give instructions here?" When yes, ask how replies to that person should
   differ. One owner wanted bolded commands for himself and suggestions phrased as "You might want
   to" for a colleague.
