#!/usr/bin/env bash
# Downloads the generated React project of the designer sample and icons (codegen),
# installs it, builds it with Vite and runs its page in the served build. Runs in the
# Playwright image with npm access; DESIGNER_URL points to the designer.
set -euo pipefail

dir=$(mktemp -d)
port=${CODEGEN_APP_PORT:-4173}

CODEGEN_ZIP="$dir/app.zip" npx playwright test codegen.spec.ts \
  --project=react --reporter=line
python3 -m zipfile -e "$dir/app.zip" "$dir/app"

cd "$dir/app"
npm install --no-audit --no-fund
npx vite build
npx vite preview --port "$port" --strictPort &
server=$!
trap 'kill "$server"' EXIT
cd - >/dev/null

for _ in $(seq 1 30); do
  node -e "fetch('http://localhost:$port').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))" && break
  sleep 1
done

CODEGEN_APP_URL="http://localhost:$port" npx playwright test \
  codegen-app.spec.ts --project=react --reporter=line
