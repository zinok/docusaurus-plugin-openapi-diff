module.exports = {
  title: 'OpenAPI diff fixture',
  url: 'https://example.com',
  baseUrl: '/preview/docs/',
  presets: [['classic', { docs: false, blog: false }]],
  plugins: [
    [
      'docusaurus-plugin-openapi-diff',
      {
        routeBasePath: 'tools/compare',
        clientConfig: '@site/src/comparison.js',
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
            specUrl: 'oas/v1.yaml',
            docsBasePath: '/preview/docs/api/v1',
          },
        ],
      },
    ],
  ],
};
