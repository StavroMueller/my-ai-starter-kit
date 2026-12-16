# Setup and stages

This file holds the steps the owner takes with their own hands: clicks in Xcode, on their iPhone
and on Apple's websites. Give them one step at a time and wait for "done". For an owner who is not
technical, say what each step is for in one plain sentence before the step itself.

Apple moves these screens around between Xcode versions. When a step here does not match what the
owner sees, read Apple's current help page for that screen before guessing, and fix this file.

## Setting up the Mac

Only when `xcodebuild -version` or `xcrun simctl list devices available` fails.

1. **Install Xcode.** It is free from the Mac App Store; search "Xcode", click Get. It is a large
   download. Xcode is the Apple tool that turns the app's code into an app.
2. **Open Xcode once.** It asks to install extra parts and to agree to the license; accept both.
   When it asks which platforms to install, pick iOS. This installs the simulated iPhone.
3. **Point the command line at Xcode**, when `xcodebuild` still fails after step 2: Xcode menu,
   Settings, Locations, then under "Command Line Tools" pick the Xcode version in the list.
4. Run `xcodebuild -version` and `xcrun simctl list devices available` again. Both must work before
   going back to the skill.

## Installing Node

Only when the session starts with the note that the kit's hooks are off. Node runs the kit's
safety checks: the ones that keep replies plain, run the app before showing it, and ask before
anything that costs money or cannot be undone.

1. **Download Node.** Open nodejs.org and click the download for the version marked LTS. It
   downloads an installer for the Mac.
2. **Run the installer.** Double-click the downloaded file and click through it. It asks for the
   Mac's password once.
3. **Start a new session.** Close this Claude Code session and open a new one in the same folder,
   so the checks load. The new session no longer shows the note.

## Stage 2: the owner's own iPhone

Needs: a free Apple account, the iPhone, and a cable from the phone to the Mac.

1. **Sign in to Xcode.** Xcode menu, Settings, Accounts, the plus button, Apple Account. Use the
   account the owner already has; it is free.
2. **Pick the team.** Run `open ios/App.xcodeproj`. In the left column click "App" at the top,
   then the "Signing & Capabilities" tab, and under "Team" pick the owner's name ("Personal
   Team"). Apple uses this to know who made the app. Check that `DEVELOPMENT_TEAM` now appears in
   `ios/App.xcodeproj/project.pbxproj`.
3. **Connect the phone.** Plug it in and unlock it. When the phone asks "Trust This Computer?", tap
   Trust and enter the passcode.
4. **Turn on Developer Mode.** On the phone: Settings, Privacy & Security, Developer Mode, on. The
   phone restarts and asks to confirm. This setting appears only after the phone has been
   connected to Xcode.
5. **Run it.** In Xcode, pick the phone from the device menu at the top of the window, then press
   the Run button (the triangle). The first build on a phone is slow.
6. **Trust the developer on the phone.** The first launch shows "Untrusted Developer". On the
   phone: Settings, General, VPN & Device Management, the owner's Apple account, Trust. Then open
   the app from the home screen.

Tell the owner what a free account allows: the app stops opening after seven days, and pressing
Run in Xcode again with the phone connected puts a fresh copy on. Stage 3 removes that limit.

## Stage 3: TestFlight

Needs: the paid Apple Developer Program. Ask before the owner pays. State the price from Apple's
current page at developer.apple.com/programs, and say that approval of a new membership can take a
day or two.

1. **Join the program** at developer.apple.com/programs with the same Apple account as Stage 2.
2. **Switch the team.** In Xcode, "Signing & Capabilities", "Team": pick the paid team, which
   has no "Personal Team" after its name.
3. **Give the app an icon.** Apple refuses an upload with no icon. The icon is one square PNG,
   1024 by 1024 pixels, with no transparency. Ask the owner for one; when they have none, offer to
   make a simple one from the app's name and colors. Save it in
   `ios/App/Assets.xcassets/AppIcon.appiconset/` and add `"filename"` to the image entry in that
   folder's `Contents.json`.
4. **Answer the encryption question once.** When the app uses no encryption beyond the standard
   secure connections the iPhone makes on its own, add
   `INFOPLIST_KEY_ITSAppUsesNonExemptEncryption = NO;` to both build configurations of the App
   target, so Apple stops asking on every upload. Tell the owner what was answered and why.
5. **Create the app record.** At appstoreconnect.apple.com: Apps, the plus button, New App.
   Platform iOS; the app's name; the language; the bundle id from the list, the one made in Step 3
   of the skill; any short code as the SKU. The name must be unique on the App Store; when it is
   taken, ask the owner for another.
6. **Upload a build.** In Xcode, pick "Any iOS Device" from the device menu, then Product menu,
   Archive. When the Organizer window opens, Distribute App, then the TestFlight option. Raise
   `CURRENT_PROJECT_VERSION` by one before every upload after the first; Apple refuses a build
   number it has seen.
7. **Wait for processing.** Apple emails the owner when the build is ready in App Store Connect.
8. **Add testers.** In App Store Connect, the app, TestFlight. People on the owner's App Store
   Connect team can test as soon as the build is ready. Anyone else is added by email or a public
   link, and the first build sent to them goes through a short review by Apple. Testers install
   the TestFlight app from the App Store and accept the invitation.

A TestFlight build stops working after 90 days. Uploading a new build resets the clock.
