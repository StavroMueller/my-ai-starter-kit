# Code

What generated code looks like, and the rules that stop it. These land in `CLAUDE.md` under "Code
style", "Code discipline", "Testing rules", "Migration rules" and "Security rules".

Generated code has a recognizable shape: every line is explained, every value is guarded, every
future need gets a hook, and old paths are kept alive in case someone still uses them. Each habit
looks careful and each one makes the code harder to change. Names matter most of all, because an
agent infers behavior from names: a misleading name causes the next wrong change.

## Look first

Count each of these and keep one example with its file and line:

| Tell | How to find it |
| --- | --- |
| Comments that restate the next line | Read three large files |
| Comments carrying a ticket, phase or plan id | Search comments for `#`, `TODO`, `FIXME`, `Phase`, `PR` |
| Comments that the code disproves | Check five comments against the code beside them |
| Single-letter and abbreviated names | `(e) =>`, `fn x ->`, `idx`, `cfg`, `orgs`, `tmp`, `res`, `val` |
| `try` around code that cannot throw | Each `catch` and `rescue`: can the body fail? |
| Fallbacks on values present by contract | `?? []`, `\|\| {}`, `?.` chains on values the type says exist |
| Catch-all handlers that log and return a default | `catch (error) { console.error(...); return null }` |
| A helper with one caller, an interface with one implementation | Search each helper's name for its call sites |
| Options and modes nothing sets | Config keys and parameters with one value at every call site |
| Old paths kept alive | Redirects for deleted routes, deprecated aliases, re-exports, "legacy" in a name |
| Sibling functions with mismatched verbs | `publicVenues`, `browseOrganizations`, `searchTalent` behind one screen |
| One rule written twice | The same predicate in a query, a page and an export |
| A name that lies | A function named for one scope that returns another |
| Catch-all modules | `utils`, `helpers`, `common`, `misc` |
| Tests that cannot fail | Assertions on the mock, or on a value the test itself set |
| Lint suppressions | Every disable directive and what it hides |

A comment audit in one of the source repositories found four comments that asserted things the
code disproved, then nine more among the next 376 checked. That count is the argument for C1.

## Standing defaults

| Rule | Rule text | Failure it prevents |
| --- | --- | --- |
| No abbreviations | Spell names out: `showOrganizations`, never `showOrgs`. | Two spellings of one concept that search cannot join |
| No single-character names | `handlers`, `index`, `participant`. Never `h`, `i`, `p`. | A lambda nobody can read without the line above it |
| A name states what the thing does | A function named for one scope returns that scope and nothing else. When behavior changes, rename. A stale name is a bug. | `publicVenues` that also returned the caller's private venues |
| Siblings share one naming scheme | One screen that lists three entities is backed by three functions with one verb: `directoryVenues`, `directoryOrganizations`, `directoryPeople`. | Three verbs for one family, and a fourth invented by the next agent |
| One word per concept | Pick one word for each concept and use it in code and on screen. | "partners" on one page and "organizations" on the next |
| Match what something is | Prefer a pattern that names the type over a guard that excludes the other cases. | Guards that let an unplanned value through |
| No defensive code | No `try` around code that cannot throw. No guard on a value that exists by contract. No fallback for an impossible case. Validate at the system's edges: user input, vendor responses, the network. | Real faults swallowed by a fallback and found weeks later |
| No speculative structure | No abstraction, option, mode or helper for a need the task does not have. Three similar lines beat a clever abstraction. A bug fix needs no surrounding refactor. | A plug-in system with one plug-in |
| Code is not precious | When code in the path of the task is bad, rewrite it plainly. Do not preserve it out of politeness. | New code bent around old cruft |
| One rule, one function | A rule that decides something about an entity lives in one function, and every surface calls it. Each surface may keep its own read. | A page visible on one screen and not found on another, because two copies of the rule drifted |
| Lint passes with zero issues | The linter reports nothing before work is called done. To lint a subset, pass files, and confirm the tool scanned them. | A linter pointed at a directory that scanned nothing and reported no issues |
| No speculative cache work | Select the fields the screen renders and nothing extra. Touch cache behavior only for a reproduced bug. | A field added "so the cache normalizes" that errored the whole query |

## Questions

### C1. Comments

- **Question:** "What may a comment say?"
- **Nothing: no comments** (recommended). A comment is a second copy of the truth that nothing
  keeps in sync. When you reach for one, fix the code: name the fact in a constant, rename the
  vague variable, split the dense expression into named values, write a test for the rule. Tool
  directives stay (`eslint-disable`, `@ts-expect-error`), and so does a one-line module
  description where the language has a slot for it. The build fails on any other comment.
- **Reasons only:** a comment may state a reason the code cannot show, such as a vendor quirk or a
  ruling. It never narrates, never carries a ticket id, and never marks unfinished work.
- **No rule.**
- Specimen, rendered in the project's language:

```ts
// Check if the user is an admin
if (u.role === "admin") {
  // Grant access
  grant(u);
}
```

```ts
if (isOrganizationAdmin(member)) grantAccess(member);
```

### C2. Guarding

- Ask only in "Every question" mode. Otherwise the standing default holds.
- **Question:** "Which of these ships?"

```ts
try {
  return (order?.items ?? []).reduce((sum, item) => sum + (item?.price ?? 0), 0);
} catch (error) {
  console.error("Failed to calculate total", error);
  return 0;
}
```

```ts
return order.items.reduce((sum, item) => sum + item.price, 0);
```

- The first answers 0 for a broken order and tells nobody. Choosing the second confirms the
  default. Choosing the first writes: "Guard at every layer", and you say once, with this
  specimen, what that costs.

### C3. Old paths

- **Question:** "When a route, field or function is replaced, what happens to the old one?"
- **Deleted in the same change** (recommended): no redirect, no deprecated alias, no re-export, no
  field kept alive for another client. One owner's words: "I don't care about preserving old
  bookmarks at all. Delete all of the old code and endpoints."
- **Kept for one release, then deleted,** with the removal recorded as a dated todo.
- Exception to state either way: links already printed or sent in email keep working.

### C4. Where logic lives

- Skip for a single-file toy.
- **Question:** "Where does business logic live?"
- **Thin entry layer** (recommended): routes, resolvers and handlers check permission and map
  arguments, then call a domain module. Writes and reads sit in separate modules, each with one
  public entry function. Data definitions hold no logic.
- **The framework's own layout.**
- **Describe it:** plain chat.
- Then ask the fact: "Which existing file is the model to copy?" Write its path in the rule. A
  rule that points at a real file is followed more closely than a description.

### C5. Writes through an API

- Skip when there is no API.
- **Question:** "How are write operations shaped?"
- **One operation, one endpoint** (recommended): a role or variant of the same write is an
  argument to the one mutation that writes that row, and its handler picks the permission to
  check from the arguments. A write that acts on items takes a list, and one item is a list of
  one. A write names who it acts for; an empty argument never means "the signed-in person".
  Failure: two mutations writing one row under two checks, and callers finding the weaker one.
- **No rule.**

### C6. Permissions

- Skip when there are no accounts.
- **Question:** "How fine are permissions?"
- **Many narrow ones** (recommended): each permission grants one capability. Never widen one to
  cover a new capability; add a new one. One function is the only gate, and it rejects a
  permission string it does not know.
- **A few roles.**
- Then ask: "Do end users ever manage permissions on screen?" One owner's ruling: never. People
  see "grant access" and "remove access" and no permission picker of any kind.

### C7. What counts as proof

- **Question:** "After a change, what must run before it is called done?"
- **A live run, scoped to the change** (recommended for anything with a server): the real stack
  and a real browser, on the critical lane plus each spec that covers the surface touched. A type
  check plus mocked unit tests proves nothing about a query against the live schema. When the live
  run cannot happen, say so and record which specs went unrun.
- **Type check and unit tests.**
- **Open it and look** (a toy or a static site): load the page and watch the change work.
- A gate too expensive to run gets skipped, which is worse than a scoped one. Scope it.

### C8. Browser tests

- Skip when there are none and none are planned.
- **Question:** "Where does a browser test start?"
- **Where a person starts** (recommended): sign in, then reach the page under test through a
  link, a list or a search result. A test that opens a deep address directly cannot catch a broken
  link by construction. Direct addresses are for pages with no way in, and for callback routes.
- **Anywhere.**

### C9. Data and migrations

Conditional standing defaults. Write them all when the project has a database with production
data, after one veto pass:

- **The generator creates every migration.** Hand-picked version numbers collide across branches.
- **Never rename or renumber a migration that has shipped.**
- **Assume production data violates any constraint you add.** Clean seed data cannot surface the
  duplicate, the null or the orphan. Write and run the query that finds the violating rows first.
- **Never put an irreversible step and a fallible step in one migration that runs outside a
  transaction.**
- **No environment detection in migration or release code.**
- **An authorized destructive migration performs the change,** with no guard for a case the owner
  already accepted.
- **Timestamps:** one stated precision and zone for every new table.
- Ask the fact: "Do migrations run at boot or as a deploy step?" At boot, a broken migration is an
  outage, and the rule file says so in those words.

### C10. Security

Conditional standing defaults for anything with public pages or uploads:

- **No guessable public addresses.** Files and assets use random ids in their paths. Never names,
  slugs or sequence numbers.
- **A public page answers every failure the same way.** Missing, hidden and deleted look
  identical, so a visitor cannot probe for what exists.
- **Entry points enforce permission, and domain code trusts its caller.** Say which layer checks.
- **The server measures what it limits.** A size or count limit reads the stored object and never
  a number the client reported.

## Facts

Plain chat, one at a time:

1. "Which file in this repository is the best-written one?" That file is the model, and its path
   goes in the rule file.
2. "Is there a word in this codebase that has one exact meaning?" One project reserved "public"
   for what a signed-out visitor can see, and banned it for "saved" or "succeeded". Write each
   such word under "Vocabulary" with the meanings it must never carry.
3. "Which other apps follow this one?" When there are clients the owner syncs by hand, write
   whether this repository waits for them. One owner's ruling: this repository is the master and
   never keeps a field alive for another client.
