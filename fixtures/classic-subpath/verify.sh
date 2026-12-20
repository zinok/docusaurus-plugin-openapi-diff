#!/usr/bin/env bash
set -euo pipefail

fixture=$(cd "$(dirname "$0")" && pwd)
plugin=$(cd "$fixture/../.." && pwd)
sandbox=$(mktemp -d)
cp -R "$fixture/docusaurus.config.js" "$fixture/package.json" \
  "$fixture/browser-check.cjs" "$fixture/src" "$fixture/static" "$sandbox/"

if [[ $# -eq 0 ]]; then
  npm --prefix "$plugin" run build
  npm pack "$plugin/dist" --pack-destination "$sandbox" --quiet
else
  trap 'rm -rf "$sandbox"' EXIT
  cp "$1" "$sandbox/"
fi

cd "$sandbox"
if [[ "${2:-}" == react19 ]]; then
  npm pkg set \
    "dependencies.@docusaurus/core=3.10.2" \
    "dependencies.@docusaurus/preset-classic=3.10.2" \
    "dependencies.@docusaurus/theme-classic=3.10.2" \
    "dependencies.@docusaurus/theme-common=3.10.2" \
    "dependencies.react=^19.0.0" "dependencies.react-dom=^19.0.0"
  npm pkg delete overrides.webpack
fi
npm install --no-audit --no-fund ./*.tgz
node -e 'if (typeof require("docusaurus-plugin-openapi-diff/comparison").compareVersions !== "function") process.exit(1)'
npm run build

if [[ $# -eq 0 ]]; then
  printf '\nFixture ready at %s\n' "$sandbox"
  exit
fi

npm install --no-save --no-audit --no-fund playwright@1.58.2
npx playwright install --with-deps chromium
origin=http://127.0.0.1:3000
./node_modules/.bin/docusaurus serve --host 127.0.0.1 --port 3000 --no-open &
server=$!
trap 'kill "$server" 2>/dev/null || true; rm -rf "$sandbox"' EXIT
curl --fail --silent --show-error --retry 20 --retry-connrefused \
  --retry-delay 1 --max-time 5 "$origin/preview/docs/tools/compare" >/dev/null
node browser-check.cjs "$origin"
