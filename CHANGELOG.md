# Changelog

## [0.2.0] - 2026-12-20

- Add React 19 support alongside React 18. The compatibility tests cover Docusaurus 3.9.2 with React 18 and Docusaurus 3.10.2 with React 19.
- Raise the minimum `js-yaml` version to 4.3.3 and refresh the demo’s YAML dependencies.
- Upgrade Markdown rendering to `react-markdown` 10 and class name handling to `clsx` 2.
- Update the published TypeScript declarations for `Endpoint` and `ComparisonPolicy` to use `openapi-types` 13.

## [0.1.1] - 2026-12-20

- Add an npm version badge and separate npm installation instructions from local builds in the README.

## 0.1.0

- Add a Docusaurus comparison route with version selectors, shareable URLs, and links to version-specific endpoint documentation.
- Show added, removed, and modified HTTP operations, including changes to parameters, request bodies, and responses.
- Resolve supported local OpenAPI references and provide configurable comparison policies, page content, and CSS variables.
- Export the comparison service for programmatic use.
