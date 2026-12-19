# Docusaurus OpenAPI diff plugin

The plugin adds a Docusaurus page that compares two OpenAPI specifications. It supports Docusaurus 3.9.2 with the classic theme, React 18, and Node.js 24 or later.

## Installation

Build and pack the plugin from this repository.

```bash
npm ci
npm run pack:dist
```

Install the resulting tarball in a Docusaurus site using the classic preset. The tarball contains compiled JavaScript, CSS modules, and TypeScript declarations.

```bash
npm install /path/to/docusaurus-plugin-openapi-diff-0.0.0.tgz
```

## Configuration

Register the plugin in `docusaurus.config.ts`.

```ts
plugins: [
  [
    'docusaurus-plugin-openapi-diff',
    {
      routeBasePath: 'api-comparison',
      versions: [
        {
          version: '2',
          label: 'Version 2',
          specUrl: '/oas/v2.yaml',
          docsBasePath: '/api/v2',
        },
        {
          version: '1',
          label: 'Version 1',
          specUrl: '/oas/v1.yaml',
          docsBasePath: '/api/v1',
        },
      ],
      clientConfig: '@site/src/comparison.tsx',
    },
  ],
],
```

List at least two versions in selector order. Each needs a unique ID, a label, a browser-accessible specification URL, and a documentation base path. The page uses `?from=1&to=2` to select versions by ID. The plugin writes these settings to a JSON manifest at build time.

The comparison route is relative to the site's Docusaurus `baseUrl`. Specification URLs and documentation base paths are also relative to `baseUrl`, with or without a leading slash. For example, `/oas/v2.yaml` becomes `/preview/docs/oas/v2.yaml` when `baseUrl` is `/preview/docs/`. An existing deployment prefix is kept. HTTP(S) and protocol-relative URLs pass through unchanged. Cross-origin specification servers must allow browser requests from the site.

Default-export an `OpenApiDiffClientConfig` from the client module. It provides the page title and a function that receives the resolved documentation base path and returns the endpoint URL, or `null` when no link is available. The module can also supply a description, operation ID label, introductory React node, theme class name, and comparison policy.

```tsx
import type { OpenApiDiffClientConfig } from 'docusaurus-plugin-openapi-diff';

const config: OpenApiDiffClientConfig = {
  title: 'API version comparison',
  docsUrl: (operationId, _version, docsBasePath) =>
    operationId ? `${docsBasePath}/${encodeURIComponent(operationId)}` : null,
};

export default config;
```

Import `compareVersions` and the `ComparisonPolicy` type from `docusaurus-plugin-openapi-diff/comparison` to use the comparison service directly.

## Verification

Run the following checks from the plugin repository root after installing dependencies.

```bash
npm run typecheck
npm test
npm run lint:css
npm run format:check
bash fixtures/classic-subpath/verify.sh
```

The fixture verifies the packed comparison export and builds a minimal classic-theme site under `/preview/docs/`. See the [fixture README](fixtures/classic-subpath/README.md) for the optional browser check.

## Comparison behavior

The comparator reads OpenAPI 3.x HTTP operations and matches them by method and path, including untagged operations. Parameters are identified by their `in` and `name` values. Path-level parameters are inherited, and an operation-level declaration with the same identity takes precedence.

The comparator resolves document-local JSON pointers into `components.schemas`, `components.responses`, `components.requestBodies`, and `components.parameters`. It keeps remote, unsupported, missing, and circular references as literal references. The browser fetches only the configured specification URLs.

Request and response content is compared by media type, including non-JSON types. Responses are compared by status code, including `default`. The client comparison policy can normalize effective operations before comparison.
