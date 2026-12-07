#!/usr/bin/env bash
# Usage: codegen-app.sh <vue2|vue3|react> [npm|pnpm]
# Downloads the generated project of the designer sample and the additions of
# codegen-app.ts (codegen.spec.ts), installs it with the package manager (npm by
# default), builds it and checks the served build (codegen-app.spec.ts). Runs in the
# Playwright image with npm access; DESIGNER_URL points to the designer.
set -euo pipefail

usage() {
  echo "Usage: $0 <vue2|vue3|react> [npm|pnpm]" >&2
  exit 2
}

runtime=${1:-}
pm=${2:-npm}
case "$runtime" in vue2 | vue3 | react) ;; *) usage ;; esac
case "$pm" in npm | pnpm) ;; *) usage ;; esac

dir=$(mktemp -d)
port=${CODEGEN_APP_PORT:-4173}

CODEGEN_ZIP="$dir/app.zip" npx playwright test codegen.spec.ts \
  --project="$runtime" --reporter=line
python3 -m zipfile -e "$dir/app.zip" "$dir/app"

cd "$dir/app"
# No flags: the project must install as its user would install it
"$pm" install
"$pm" run build
node_modules/.bin/vite preview --port "$port" --strictPort &
server=$!
trap 'kill "$server"' EXIT
cd - >/dev/null

for _ in $(seq 1 30); do
  node -e "fetch('http://localhost:$port').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))" && break
  sleep 1
done

CODEGEN_APP_URL="http://localhost:$port" npx playwright test \
  codegen-app.spec.ts --project="$runtime" --reporter=line
