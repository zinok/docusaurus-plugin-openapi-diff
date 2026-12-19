#!/usr/bin/env bash
set -euo pipefail

fixture=$(cd "$(dirname "$0")" && pwd)
plugin=$(cd "$fixture/../.." && pwd)
sandbox=$(mktemp -d)
cp -R "$fixture/." "$sandbox/"

npm --prefix "$plugin" run build
npm pack "$plugin/dist" --pack-destination "$sandbox" --quiet

cd "$sandbox"
npm install --no-audit --no-fund ./*.tgz
node -e 'if (typeof require("docusaurus-plugin-openapi-diff/comparison").compareVersions !== "function") process.exit(1)'
npm run build
printf '\nFixture ready at %s\n' "$sandbox"
