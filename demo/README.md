# Storefront API demo

The Docusaurus site compares three versions of a fictional commerce API. Each version has a browsable reference and a downloadable OpenAPI specification.

From the repository root, use Node.js 24 or later and run:

```bash
npm ci
npm run pack:dist
npm ci --prefix demo
npm install --prefix demo --no-save ./docusaurus-plugin-openapi-diff-0.1.0.tgz
npm run start --prefix demo
```

Open [the local demo](http://localhost:3000/docusaurus-plugin-openapi-diff/). Use the tarball name printed by `npm run pack:dist` if the version has changed.

To check the production build, run `npm run build --prefix demo`. The output is in `demo/build/` and is configured for the repository's GitHub Pages subpath.
