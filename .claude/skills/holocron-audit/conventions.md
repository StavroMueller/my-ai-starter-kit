# Convention checklist

`house-rules` writes this file during setup. Delete each section whose condition is false, delete
each entry the owner struck, and add the project's own entries under the next free id. Every entry
names the convention, what a violation looks like and a severity.

## Naming (NM)

**NM-01: No abbreviations.** WARN. A name shortens a word: `orgs`, `cfg`, `idx`, `res`.

**NM-02: No single-character names.** WARN. `e`, `i`, `x` as a variable, a parameter or a query
binding.

**NM-03: A name states what the thing does.** ERROR. A function named for one scope returns
another, or a name no longer matches the behavior after a change.

**NM-04: Siblings share one naming scheme.** WARN. Functions behind one screen or one family of
operations use different verbs for the same act.

**NM-05: One word per concept.** WARN. Two words for one thing, in code or on screen.

**NM-06: Name the specific thing.** WARN. A generic noun such as `Line`, `Item` or `Text` names a
thing that has a specific name. Allowed when the thing covers several specific kinds and an owner
qualifies the noun, such as `TeacherText`.

**NM-07: Long and descriptive beats short.** WARN. A name shortened past what the thing holds, so
a reader has to guess.

**NM-08: No near-synonyms in one name.** WARN. A name pairs two words that mean nearly the same,
or a noun name holds a word that reads as a verb, such as `PlaceScene`.

## Comments (CM)

Condition: the owner chose "no comments" or "reasons only".

**CM-01: No comment the rule forbids.** WARN. Under "no comments": any comment that is not a tool
directive or a one-line module description. Under "reasons only": a comment that narrates,
carries a ticket id or marks unfinished work.

**CM-02: No comment the code disproves.** ERROR. A comment that asserts something the code
beside the comment does not do.

## Discipline (CD)

**CD-01: No defensive code.** WARN. A `try` around code that cannot throw, a guard on a value
present by contract, a fallback for a case that cannot happen.

**CD-02: No catch-all handler that hides a fault.** ERROR. A handler that catches everything,
logs and returns a default.

**CD-03: No speculative structure.** WARN. A helper with one caller, an interface with one
implementation, an option nothing sets.

**CD-04: One rule, one function.** ERROR. The same predicate about an entity written in two
places.

**CD-05: No old path kept alive.** WARN. A redirect for a deleted route, a deprecated alias, a
re-export, a field kept for another client. Condition: the owner chose "deleted in the same
change".

**CD-06: Unfinished work is a todo file.** INFO. A `TODO` or `FIXME` in source.

**CD-07: A chain reads top to bottom.** WARN. A chain that starts from something other than the
data, calls a function on an object looked up at runtime along the way, or branches on its own
result without binding the result to a name first. In Elixir that includes
`|> Repo.transaction() |> case do` at the end of an `Ecto.Multi` chain: the only accepted form is
`multi = Multi.new() |> ...`, then `case Repo.transaction(multi) do`.

**CD-08: One function, one name.** WARN. A wrapper, alias or re-export that calls another
function and adds nothing. A function that looks up a configured implementation and calls the
implementation is dispatch, and does not count.

## Structure (ST)

Condition: the project has layers. Fill these from the owner's answer and the model file named in
`CLAUDE.md`.

**ST-01: The entry layer checks permission and maps arguments, and nothing else.** ERROR.
Business logic or a direct database call in a route, a resolver or a handler.

**ST-02: Writes and reads live in separate modules with one public entry each.** WARN.

**ST-03: Data definitions hold no logic except their changesets.** WARN. Logic in a data
definition other than a changeset, or, in Elixir, a command that builds a changeset
with `Ecto.Changeset` itself. Every changeset is a `*_changeset` function on its schema.

**ST-04: A module lives under the namespace of the part that owns the module.** WARN.

**ST-05: No dependency cycle between parts.** ERROR.

## API writes (AP)

Condition: the project has an API.

**AP-01: One operation, one endpoint.** ERROR. Two mutations write the same row under two
permission checks.

**AP-02: A write that acts on items takes a list.** WARN.

**AP-03: A write names the person acted for.** WARN. An empty argument stands for the signed-in
person.

## Permissions (AU)

Condition: the project has accounts.

**AU-01: Every entry point checks permission before calling domain code.** ERROR.

**AU-02: One function is the only gate.** ERROR. A permission decided anywhere else.

**AU-03: A permission is never widened to cover a new capability.** WARN.

## Tests (TS)

**TS-01: A test can fail.** ERROR. An assertion on a mock, or on a value the test set.

**TS-02: A change to the API or to a query has a live run behind the claim.** WARN. Condition:
the owner chose a live gate.

**TS-03: A browser test starts where a person starts.** WARN. A test that opens a deep address
directly, outside the stated exceptions.

**TS-04: Each permission-checked operation has a test for success and a test for refusal.** WARN.

## Data (MG)

Condition: the project has a database with production data.

**MG-01: The generator created the migration.** ERROR. A hand-picked version number.

**MG-02: A new constraint cleans or checks existing rows first.** ERROR.

**MG-03: No irreversible step shares a non-transactional migration with a fallible step.** ERROR.

**MG-04: No environment detection in migration or release code.** ERROR.

## Security (SE)

Condition: the project has public pages or uploads.

**SE-01: No guessable public address.** ERROR. A name, a slug or a sequence number in the path
of a file or an asset.

**SE-02: A public page answers every failure the same way.** ERROR.

**SE-03: The server measures each limited value.** ERROR. A limit that trusts a number the
client sent.

## Borrowed idioms (BI)

Habits from another language written in this one. These are more than style: the borrowed form
often means something different here, and hides a bug.

`house-rules` fills this section for the project's language. Two entries from an Elixir codebase,
where the borrowed habits were JavaScript's, show the shape:

**BI-01: `||` for a default value.** ERROR. `||` treats `false` as missing, so a real `false`
is replaced by the default. Use `Map.get/3`.

**BI-02: A truthy `if` on a value that may be nil.** WARN. Match on the shape.
