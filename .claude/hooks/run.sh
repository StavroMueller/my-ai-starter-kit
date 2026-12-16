#!/bin/bash
# Runs one hook with a Node of 20.12 or later, wherever it is installed. With none, a session start
# tells the agent the hooks are off, and every other hook passes in silence.
hook="$1"
hooks_dir="$(cd "$(dirname "$0")" && pwd)"

recent_enough() {
  "$1" -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit(major > 20 || (major === 20 && minor >= 12) ? 0 : 1)' > /dev/null 2>&1
}

find_node() {
  local candidate
  for candidate in \
    "$(command -v node 2> /dev/null)" \
    /opt/homebrew/bin/node \
    /usr/local/bin/node \
    "$HOME"/.volta/bin/node \
    "$HOME"/.asdf/installs/nodejs/*/bin/node \
    "$HOME"/.local/share/mise/installs/node/*/bin/node \
    "$HOME"/.nvm/versions/node/*/bin/node \
    "$HOME"/.local/share/fnm/node-versions/*/installation/bin/node; do
    if [ -n "$candidate" ] && [ -x "$candidate" ] && recent_enough "$candidate"; then
      echo "$candidate"
      return 0
    fi
  done
  return 1
}

if node_path="$(find_node)"; then
  exec "$node_path" "$hooks_dir/$hook.mjs"
fi

cat > /dev/null
if [ "$hook" = "session-start" ]; then
  cat << 'EOF'
{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"The kit's hooks are off: this computer has no Node 20.12 or later. Before building anything, walk the person through \"Installing Node\" in .claude/skills/prototype-to-ios/references/stages.md, one step at a time, then start a new session so the hooks load."}}
EOF
fi
exit 0
