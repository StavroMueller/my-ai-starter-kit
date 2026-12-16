#!/bin/bash
# Build the app in ios/ and show it in the iPhone simulator.
#   sim.sh run [project-dir]   build, install, launch, open Simulator, save screenshots/now.png
#   sim.sh walk [project-dir]  run the walkthrough test, save one named png per screen in screenshots/
set -euo pipefail

action="${1:?usage: sim.sh run|walk [project-dir]}"
project_dir="$(cd "${2:-ios}" && pwd)"
build_dir="$project_dir/build"
shots_dir="$project_dir/screenshots"
mkdir -p "$shots_dir"

device_id="$(xcrun simctl list devices available | grep -E '^ +iPhone' | grep -m1 Booted | grep -oE '[0-9A-F-]{36}' || true)"
if [ -z "$device_id" ]; then
  device_id="$(xcrun simctl list devices available | grep -m1 -E '^ +iPhone' | grep -oE '[0-9A-F-]{36}')"
  xcrun simctl boot "$device_id"
fi
open -b com.apple.iphonesimulator 2> /dev/null || open -b com.apple.dt.Devices 2> /dev/null || true

case "$action" in
  run)
    xcodebuild -project "$project_dir/App.xcodeproj" -scheme App \
      -destination "id=$device_id" -derivedDataPath "$build_dir" -quiet build
    app="$build_dir/Build/Products/Debug-iphonesimulator/App.app"
    bundle_id="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$app/Info.plist")"
    xcrun simctl install "$device_id" "$app"
    xcrun simctl terminate "$device_id" "$bundle_id" 2>/dev/null || true
    xcrun simctl launch "$device_id" "$bundle_id" > /dev/null
    sleep 3
    xcrun simctl io "$device_id" screenshot "$shots_dir/now.png" 2> /dev/null
    echo "$shots_dir/now.png"
    ;;
  walk)
    result="$build_dir/walk.xcresult"
    export_dir="$build_dir/walk-export"
    rm -rf "$result" "$export_dir"
    xcodebuild -project "$project_dir/App.xcodeproj" -scheme App \
      -destination "id=$device_id" -derivedDataPath "$build_dir" \
      -resultBundlePath "$result" -quiet test
    xcrun xcresulttool export attachments --path "$result" --output-path "$export_dir" > /dev/null
    manifest="$export_dir/manifest.json"
    t=0
    while plutil -extract "$t.attachments" raw "$manifest" > /dev/null 2>&1; do
      a=0
      while file="$(plutil -extract "$t.attachments.$a.exportedFileName" raw "$manifest" 2> /dev/null)"; do
        name="$(plutil -extract "$t.attachments.$a.suggestedHumanReadableName" raw "$manifest")"
        cp "$export_dir/$file" "$shots_dir/${name%%_*}.png"
        echo "$shots_dir/${name%%_*}.png"
        a=$((a + 1))
      done
      t=$((t + 1))
    done
    ;;
  *)
    echo "usage: sim.sh run|walk [project-dir]" >&2
    exit 64
    ;;
esac
