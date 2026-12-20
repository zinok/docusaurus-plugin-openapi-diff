# Classic subpath fixture

From the plugin repository root, install the plugin dependencies and run the fixture. The script builds and packs the plugin, then installs it and builds the fixture in a temporary directory.

```bash
npm ci
bash fixtures/classic-subpath/verify.sh
```

In the temporary directory printed by the script, install the optional browser-check tooling and serve the production build.

```bash
npm install --no-save playwright
npx playwright install chromium
npm run serve -- --host 127.0.0.1 --port 3000 --no-open
```

From another terminal in the same fixture directory, run the browser check.

```bash
node browser-check.cjs http://127.0.0.1:3000
```

The check loads both specifications through the deployment prefix, expands the referenced JSON schema change and the added plain-text response, opens version-specific endpoint documentation, and uses the sidebar and version selector to verify navigation under the same prefix.

CI runs the same browser check on Docusaurus 3.9.2 with React 18 and Docusaurus 3.10.2 with React 19. To test the newer combination locally, run `npm run pack:dist` and pass the resulting tarball to `bash fixtures/classic-subpath/verify.sh <tarball> react19`.

The Docusaurus 3.9.2 fixture pins webpack 5.103.0 because the progress reporter shipped with Docusaurus 3.9.2 passes options that newer webpack versions reject.
