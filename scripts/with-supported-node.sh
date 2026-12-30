#!/bin/sh
set -eu

# Astro 7 requires Node.js >= 22.23.4.
# Use the current node when it already qualifies (Cloudflare Builds).
# On macOS only, search a newer local Node if the default binary is too old.

node_is_supported() {
  candidate=$1
  [ -n "$candidate" ] || return 1

  if [ ! -x "$candidate" ]; then
    resolved=$(command -v "$candidate" 2>/dev/null || true)
    [ -n "$resolved" ] || return 1
    candidate=$resolved
  fi

  [ -x "$candidate" ] || return 1
  "$candidate" -e '
    const [maj, min, pat] = process.versions.node.split(".").map(Number);
    const even = maj % 2 === 0;
    const ok = even && (maj > 22 || (maj === 22 && (min > 23 || (min === 23 && pat >= 4))));
    process.exit(ok ? 0 : 1);
  ' >/dev/null 2>&1
}

resolve_node() {
  candidate=$1
  if [ -x "$candidate" ]; then
    printf '%s\n' "$candidate"
    return 0
  fi

  resolved=$(command -v "$candidate" 2>/dev/null || true)
  if [ -n "$resolved" ] && [ -x "$resolved" ]; then
    printf '%s\n' "$resolved"
    return 0
  fi

  return 1
}

node_bin=""

if command -v node >/dev/null 2>&1 && node_is_supported node; then
  node_bin=$(resolve_node node)
elif [ "$(uname -s)" = "Darwin" ]; then
  for candidate in "$HOME/.local/bin/node" "/Volumes/HDD/opt/node-v22.24.0/bin/node"; do
    if node_is_supported "$candidate"; then
      node_bin=$(resolve_node "$candidate")
      break
    fi
  done
fi

if [ -z "$node_bin" ]; then
  echo "Node.js >= 22.23.4 is required. Current node: $(node -v 2>/dev/null || echo missing)" >&2
  echo "Install Node 22.23.4 or newer, then retry." >&2
  exit 1
fi

node_dir=$(dirname "$node_bin")
node_dir=$(CDPATH= cd -- "$node_dir" && pwd)
PATH="$node_dir:$PATH"
export PATH

if [ "$#" -eq 0 ]; then
  echo "Usage: scripts/with-supported-node.sh <command> [args...]" >&2
  exit 1
fi

exec "$node_bin" "$@"
