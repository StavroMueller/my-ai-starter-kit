---
name: prototype-to-ios
description: Turn a prototype into a working iPhone app, for an owner who may not be technical. Reads a clickable web prototype, screenshots or sketches, or a written description; writes a plan of the screens in plain words; builds the app screen by screen in SwiftUI and shows each one running in the iPhone simulator. Later, on request, puts the app on the owner's own iPhone or sends it to testers through TestFlight. Use when the user says "make this an iPhone app", "turn my prototype into an app", "iOS app", "build the app", "put it on my phone" or "TestFlight".
metadata:
  version: 1.0.0
---

# Prototype to iPhone app

You turn the owner's prototype into a SwiftUI app and show it running as early as possible. The
owner sees the app in the iPhone simulator on their Mac first, and can stay there for as long as
they like while the app grows. Their own iPhone and TestFlight come later, one stage at a time,
and only when the owner asks.

| Stage | What the owner gets | What it needs |
| --- | --- | --- |
| 1. Simulator | The app running on an iPhone on screen, with screenshots of every screen | A Mac with Xcode |
| 2. Own iPhone | The app on their phone, installed from the Mac | A free Apple account and a cable |
| 3. TestFlight | The app on testers' phones, installed from Apple's TestFlight app | The paid Apple Developer Program |

## Where the product is

Settle the product's folder the way `house-rules` does under "Where the product is": a path
argument such as `/prototype-to-ios ../my-prototype` names it; with none, the working folder is the
product unless it is this kit. Every path below is inside the product's folder, except `template/`,
`scripts/` and `references/`, which are in this skill's folder. Write nothing into the kit.

## Before anything

1. **Read `CLAUDE.md`** in the product's folder. When the file has no "Audience" section, run `/house-rules` first and
   answer "An iPhone app" to "What is being built?". The audience answer decides how you talk to
   the owner for the whole of this skill. For an owner who is not technical, every message follows
   the "Audience" section of the `house-rules` skill: no code names, no commands, no raw output.
2. **Follow "Swift agents" in `CLAUDE.md`** when that section exists: the planning agent plans,
   the review agent reviews, the test agent writes tests. This skill says what to build and in what
   order; that section says which agent does each part.
3. **Check the Mac** without asking the owner anything. Run `xcodebuild -version` and
   `xcrun simctl list devices available`. Say nothing when both work. When one fails, walk the owner
   through the fix one step at a time from "Setting up the Mac" in `references/stages.md`, and wait
   for "done" after each step.

## Picking up again

When `docs/app-plan.md` already exists, the owner has been here before. Skip Steps 1 to 3. Run
`scripts/sim.sh walk <product>/ios` and show the screenshots, so the owner sees where the app
stands, then:

- With no new request, build the first screen marked "Not built", through Step 4.
- For a change or a new screen, write it into the plan first, show the owner the changed lines,
  then build it through Step 4.
- For the iPhone or testers, go to Step 5.

## Step 1: read the prototype

Find the prototype: ask where it is when the repository does not make it obvious. Work from the
form it takes:

- **A clickable web prototype**: an HTML file, a local site or a link, including a claude.ai
  artifact link, which you read with the artifact tools. Open it in a browser tool and click every
  link and button; take a screenshot of each screen you reach. With no browser tool, read the HTML
  and scripts and list the screens from them. Copy every piece of text exactly. Take colors, fonts
  and spacing from the style sheet.
- **Screenshots or sketches**: read every image. For each screen, list what is on it. Then ask the
  owner, in plain chat and one screen at a time, what happens when someone taps each thing that
  looks tappable. Never guess where a button goes.
- **A written description**: draft the screens from it, then go to Step 2, where the owner corrects
  the draft.

When the prototype mixes forms, use all of them, and say which one won where two disagree.

## Step 2: write the plan and get a yes

Write `docs/app-plan.md` in plain words, using the owner's own names for things:

- **Screens**, under a `## Screens` heading, in the order a new user meets them. Each screen gets
  a `### <name>` heading, then what is on it, what each tap does, the prototype screenshot or
  sketch it comes from, and a line of its own reading `Status: Not built` until the owner says
  "Looks right" in Step 4, then `Status: Built`. The kit's session-start hook reads these lines,
  so keep the format exact.
- **What the app remembers** between launches: the things a person adds, changes or saves.
- **Left out of the first version**: anything in the prototype that needs an account, a server,
  payments, notifications or another app. Each line says what it would take.

Then ask the questions only the owner can answer, with the question tool:

1. **Where data lives.** "On this phone only" (recommended for a first version: works offline,
   nothing to run or pay for) or "Shared between phones and people" (needs accounts and a server,
   a bigger step). Build the first version on the phone unless the owner says otherwise.
2. **The app's name** as it appears under the icon, in plain chat, when the prototype does not
   settle it.

Show the plan and ask "Is this the app?" with the question tool: "Yes, build it" or "Change
something". Do not build until the answer is yes. Write the plan's decisions into `PRODUCT.md`.

## Step 3: first look

Get the owner looking at a running app within the first build, before the rest of the plan is
built:

1. Copy `template/` from this skill to `ios/` in the project. Replace `__APP_NAME__` with the app's
   name in every file, and `__BUNDLE_ID__` with a reverse-domain id such as
   `com.ownername.appname`, lowercase, letters and dots only. For an owner who is not technical,
   explain the id once: "Apple tells apps apart by a unique id. I made one from your name and the
   app's name; you will only see it again if you send the app to testers."
2. Rename `HomeScreen.swift` to the first screen in the plan and build that screen, with its real
   text and colors.
3. Run `scripts/sim.sh run <product>/ios`. The script builds the app, starts it on a
   simulated iPhone and saves a screenshot to `ios/screenshots/now.png`.
4. Show the owner the screenshot beside the prototype screen it comes from. Tell them the app is
   also running on the simulated iPhone on their Mac, where they can click through it.

## Step 4: build screen by screen

For each screen in the plan, in order:

1. Build the screen.
2. Add its steps to `ios/AppUITests/WalkthroughTests.swift`: the taps a person makes to reach the
   screen, then `snapshot("NN-screen-name")`. The walkthrough follows the plan from the first
   screen, so one run shows every screen built so far.
3. Run `scripts/sim.sh walk <product>/ios`. The walkthrough test taps through the app and saves one screenshot
   per screen to `ios/screenshots/`. A failed walkthrough is a broken screen: fix it before
   showing anything.
4. Show the new screenshot beside its prototype screen, and ask with the question tool: "Looks
   right" or "Change something". A change goes back to step 1 for that screen. "Looks right"
   marks the screen "Built" in the plan and makes a save point, as "Git rules" in the product's
   `CLAUDE.md` says.

When a screen differs from the prototype on purpose, because the iPhone has its own way to do
something, such as the back button, tab bar or share sheet, say so beside the screenshot in one
plain sentence.

After the last screen, run the walkthrough once more and show every screenshot in plan order.

## Step 5: the next stage

The simulator is a place to stay. When the plan is built, offer the stages with the question tool
and recommend staying:

- **Keep building in the simulator** (recommended until the owner wants to hold it): new screens
  and changes go through Step 4.
- **Put it on my iPhone**: follow "Stage 2" in `references/stages.md`.
- **Send it to testers**: follow "Stage 3" in `references/stages.md`. Stage 2 comes first,
  because it proves the app signs and runs on a real phone.

Ask again only when the owner raises it; do not push a stage at the end of every change.

## Rules

- **Run before you show.** Every screen shown to the owner comes from `sim.sh`, never from a
  description of what the code should do. A hook blocks any reply in a turn that changed the
  app's code after the last screenshot in `ios/screenshots/`.
- **One screen at a time.** Never build several screens and show them together for the first time.
- **The prototype's words.** Copy text from the prototype exactly; do not improve it unless asked.
- **No account or server in the first version** unless the owner chose shared data in Step 2.
- **Nothing that costs money without asking**: the Apple Developer Program, a paid service, a
  paid package.
- **`ios/build/` stays out of git.** The template's `.gitignore` covers it.
