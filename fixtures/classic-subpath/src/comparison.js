/** @type {import('docusaurus-plugin-openapi-diff').OpenApiDiffClientConfig} */
const config = {
  title: 'Fixture API comparison',
  docsUrl: (operationId, _version, docsBasePath) =>
    operationId ? `${docsBasePath}/${encodeURIComponent(operationId)}` : null,
};

export default config;
