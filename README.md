# Docusaurus OpenAPI Diff

[![CI](https://github.com/zinok/docusaurus-plugin-openapi-diff/actions/workflows/ci.yml/badge.svg)](https://github.com/zinok/docusaurus-plugin-openapi-diff/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/docusaurus-plugin-openapi-diff)](https://www.npmjs.com/package/docusaurus-plugin-openapi-diff)
[![Docusaurus 3](https://img.shields.io/badge/Docusaurus-3-2e8555)](https://docusaurus.io/)
[![MIT license](https://img.shields.io/badge/license-MIT-blue)](https://github.com/zinok/docusaurus-plugin-openapi-diff/blob/main/LICENSE)

Add a page to your Docusaurus site where readers can select two API versions, inspect added, removed, and modified operations, and follow links to version-specific reference docs.

Use Docusaurus 3.9.2 or later in the 3.x series with the classic theme, React 18 or 19, and Node.js 24 or later. It is [MIT licensed](https://github.com/zinok/docusaurus-plugin-openapi-diff/blob/main/LICENSE).

[Demo source](https://github.com/zinok/docusaurus-plugin-openapi-diff/tree/main/demo) · [Live demo](https://zinok.github.io/docusaurus-plugin-openapi-diff/)

![OpenAPI comparison showing version selectors and endpoint changes](images/demo-comparison.png)

## Installation

The compatibility tests pair Docusaurus 3.9.2 with React 18 and Docusaurus 3.10.2 with React 19. Keep your Docusaurus packages on the same version.

Run this command from the root of your Docusaurus site.

```bash
npm install docusaurus-plugin-openapi-diff
```

### Install from source

To test local changes, build and pack the plugin from the root of this repository.

```bash
npm ci
npm run pack:dist
```

Install the resulting tarball in a Docusaurus site using the classic preset. The tarball contains compiled JavaScript, CSS modules, and TypeScript declarations.

```bash
npm install /path/to/docusaurus-plugin-openapi-diff-0.2.0.tgz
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

Place the two specs in `static/oas/v1.yaml` and `static/oas/v2.yaml`. Open the comparison page at `/api-comparison?from=1&to=2` under your site's Docusaurus `baseUrl`.

Create `src/comparison.tsx` and default-export the client configuration. The example assumes each version has reference pages at `<docsBasePath>/<operationId>`.

```tsx
import type { OpenApiDiffClientConfig } from 'docusaurus-plugin-openapi-diff';

const config: OpenApiDiffClientConfig = {
  title: 'API version comparison',
  docsUrl: (operationId, _version, docsBasePath) =>
    operationId ? `${docsBasePath}/${encodeURIComponent(operationId)}` : null,
};

export default config;
```

If you only have OpenAPI specs, replace the entire `docsUrl` function above with `docsUrl: () => null` to hide endpoint links. Each version still requires a nonempty `docsBasePath`. You can use `'/'` for both versions.

## Configuration reference

| Plugin option   | Meaning                                                                                                                                                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`            | Optional Docusaurus plugin instance ID. Defaults to `default`. Give each instance its own ID and route when configuring multiple instances.                                                                                 |
| `routeBasePath` | Required route relative to the site's `baseUrl`, without leading or trailing slashes.                                                                                                                                       |
| `versions`      | Required array of at least two versions in selector order. Each entry has a unique `version` ID, a display `label`, a browser-accessible `specUrl`, and a `docsBasePath`. The `from` and `to` query parameters use the IDs. |
| `clientConfig`  | Required path to the site module that default-exports an `OpenApiDiffClientConfig`. Starts with `@site/`.                                                                                                                   |

With `baseUrl: '/preview/docs/'`, `/oas/v2.yaml` resolves to `/preview/docs/oas/v2.yaml`. The same rule applies to `docsBasePath`. Existing deployment prefixes are preserved, and HTTP(S) and protocol-relative URLs pass through unchanged. Cross-origin spec servers must allow browser requests from your site.

| Client option                                 | Meaning                                                                                                                   |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `title`                                       | Required page title.                                                                                                      |
| `docsUrl(operationId, version, docsBasePath)` | Required endpoint link resolver. Receives the version ID and its resolved docs base path. Return `null` to omit the link. |
| `description`                                 | Optional page description for metadata.                                                                                   |
| `intro`                                       | Optional React content shown on the comparison page.                                                                      |
| `operationIdLabel`                            | Optional display label for an operation ID.                                                                               |
| `parameterAttributes`                         | Optional list of flattened parameter fields to display in parameter change details.                                       |
| `className`                                   | Optional CSS class on the comparison page wrapper.                                                                        |
| `policy`                                      | Optional comparison settings described below.                                                                             |

### Comparison policy

- `normalizeDescription` transforms each operation's description before comparison.
- `responseStatusCodes` limits compared responses to the listed status keys, which can include `default`.
- `operationFields` limits the operation fields reported in modified endpoints.
- `parameterArraySortKeys` and `requestBodyArraySortKeys` select array-valued properties at any depth in parameters and request bodies, respectively. Matching arrays, such as `enum` or `oneOf`, are sorted deterministically before comparison.
- `sortDiff` sorts each added, removed, and modified endpoint list by tag group, tag display name (or tag name), and operation summary.

Import `compareVersions` and the `ComparisonPolicy` type from `docusaurus-plugin-openapi-diff/comparison` to use the comparison service directly. Call `compareVersions(from, to, { specUrl, policy })` with a function that maps a version ID to its specification URL. The result contains either `data` or `error`.

### Styling

The page uses Docusaurus theme variables by default. Set `className: 'api-diff'` in the client config to scope your overrides in your site's custom CSS.

```css
.api-diff {
  --api-comparison-link: var(--ifm-color-primary);
  --api-comparison-radius-md: 0.5rem;
}

[data-theme='dark'] .api-diff {
  --api-comparison-border: var(--ifm-color-emphasis-400);
}
```

Available `--api-comparison-` variables include `background`, `card`, `foreground`, `muted`, `muted-foreground`, `border`, `accent`, `link`, `success`, `warning`, `danger`, and `radius-sm`, `radius-md`, and `radius-lg`.

## Use with generated API reference docs

Use one version registry for both plugins so the comparison fetches the same specs used to generate your reference. In the example below, an existing docs plugin instance named `api` publishes generated pages under `/api/`. Adjust `docsPluginId`, output directories, and reference URLs to match your site's docs configuration.

```ts
import type { OpenApiDiffOptions } from 'docusaurus-plugin-openapi-diff';

const widgets = {
  version: '2',
  label: 'Version 2',
  specPath: 'static/oas/v2.yaml',
  outputDir: 'api/widgets',
  baseUrl: '/api/widgets',
  versions: {
    '1': {
      label: 'Version 1',
      specPath: 'static/oas/v1.yaml',
      outputDir: 'api/widgets/1',
      baseUrl: '/api/widgets/1',
    },
  },
};

const versions = [
  [widgets.version, widgets] as const,
  ...Object.entries(widgets.versions),
].map(([version, { label, specPath, baseUrl }]) => ({
  version,
  label,
  specUrl: specPath.replace(/^static\//, '/'),
  docsBasePath: baseUrl,
}));

const diff = {
  routeBasePath: 'api-comparison',
  versions,
  clientConfig: '@site/src/comparison.tsx',
} satisfies OpenApiDiffOptions;

// Add both entries to the site's plugins array.
const apiPlugins = [
  [
    'docusaurus-plugin-openapi-docs',
    { id: 'openapi', docsPluginId: 'api', config: { widgets } },
  ],
  ['docusaurus-plugin-openapi-diff', diff],
];
```

Set up the OpenAPI docs theme and versioned generation in your site following the [OpenAPI docs plugin guide](https://github.com/PaloAltoNetworks/docusaurus-openapi-docs). In the comparison client, map operation IDs to the generated page slugs. For example, append `/list-widgets` to `docsBasePath` for the `listWidgets` operation if its generated slug is `list-widgets`. Use the version argument if a slug differs between versions.

## Comparison behavior and limits

The comparator matches OpenAPI 3.x HTTP operations by method and path, including untagged operations. It inherits path-level parameters and gives operation-level parameters with the same name and location precedence. Request and response content is compared by media type, including non-JSON types. Responses are compared by status code, including `default`.

The comparator resolves document-local JSON pointers into `components.schemas`, `components.responses`, `components.requestBodies`, and `components.parameters`. Remote, unsupported, missing, and circular references remain literal references. The browser fetches only the configured specification URLs.

The diff focuses on operations under `paths`. Top-level metadata and unused components are outside its scope, and it reports structural changes without assigning breaking-change severity. A method or path change appears as a removal and an addition.

## Repository guides

- [Contributing](https://github.com/zinok/docusaurus-plugin-openapi-diff/blob/main/CONTRIBUTING.md)
- [Changelog](https://github.com/zinok/docusaurus-plugin-openapi-diff/blob/main/CHANGELOG.md)
- [Release process](https://github.com/zinok/docusaurus-plugin-openapi-diff/blob/main/RELEASE.md)
- [Classic-theme subpath fixture](https://github.com/zinok/docusaurus-plugin-openapi-diff/tree/main/fixtures/classic-subpath)

## Author

Andrii Zinchenko ([GitHub](https://github.com/zinok))

## License

Copyright © 2026 Andrii Zinchenko. Released under the [MIT License](LICENSE).
