import type { Config } from '@docusaurus/types';

const config: Config = {
  title: 'Storefront API',
  tagline: 'An interactive OpenAPI comparison demo',
  url: 'https://zinok.github.io',
  baseUrl: '/docusaurus-plugin-openapi-diff/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  themes: [['@docusaurus/theme-classic', { customCss: './src/demo.css' }]],
  plugins: [
    '@docusaurus/plugin-content-pages',
    [
      'docusaurus-plugin-openapi-diff',
      {
        routeBasePath: 'api-comparison',
        clientConfig: '@site/src/comparison.tsx',
        versions: ['3', '2', '1'].map((version) => ({
          version,
          label: `Version ${version}`,
          specUrl: `/oas/v${version}.json`,
          docsBasePath: `/reference/v${version}`,
        })),
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'Storefront API',
      items: [
        { to: '/api-comparison/', label: 'Compare versions' },
        { to: '/reference/v3/', label: 'API reference' },
        {
          href: 'https://github.com/zinok/docusaurus-plugin-openapi-diff',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
  },
};

export default config;
