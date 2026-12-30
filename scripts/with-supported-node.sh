#!/bin/zsh
set -euo pipefail

# Astro 7 requires Node.js >= 22.23.4. Prefer a matching binary even when
# /usr/local/bin/node is older.

is_supported() {
  local bin="$1"
  [[ -x "$bin" ]] || return 1
  "$bin" -e '
    const [maj, min, pat] = process.versions.node.split(".").map(Number);
    const even = maj % 2 === 0;
    const ok = even && (maj > 22 || (maj === 22 && (min > 23 || (min === 23 && pat >= 4))));
    process.exit(ok ? 0 : 1);
  ' >/dev/null 2>&1
}

candidates=(
  "$(command -v node 2>/dev/null || true)"
  "$HOME/.local/bin/node"
  "/Volumes/HDD/opt/node-v22.24.0/bin/node"
)

node_bin=""
for candidate in "${candidates[@]}"; do
  if [[ -n "$candidate" ]] && is_supported "$candidate"; then
    node_bin="$candidate"
    break
  fi
done

if [[ -z "$node_bin" ]]; then
  echo "Node.js >= 22.23.4 is required. Current node: $(node -v 2>/dev/null || echo missing)" >&2
  echo "Install Node 22.23.4 or newer, then retry." >&2
  exit 1
fi

node_dir="$(cd "$(dirname "$node_bin")" && pwd)"
export PATH="$node_dir:$PATH"

if [[ $# -eq 0 ]]; then
  echo "Usage: scripts/with-supported-node.sh <command> [args...]" >&2
  exit 1
fi

exec "$node_bin" "$@"
