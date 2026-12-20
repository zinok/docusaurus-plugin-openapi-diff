import Link from '@docusaurus/Link';
import type { OpenApiDiffClientConfig } from 'docusaurus-plugin-openapi-diff';

const config: OpenApiDiffClientConfig = {
  title: 'Storefront API comparison',
  operationIdLabel: 'ID',

  intro: (
    <section className="demo-comparison-intro">
      <h2>Explore changes across three releases</h2>
      <p>Choose two versions above, or open a release comparison.</p>
      <ul>
        <li>
          <Link to="/api-comparison/?from=1&to=2">
            Version 1 to 2 · Customer orders
          </Link>
        </li>
        <li>
          <Link to="/api-comparison/?from=2&to=3">
            Version 2 to 3 · Returns and tracking
          </Link>
        </li>
      </ul>
    </section>
  ),
  docsUrl: (operationId, _version, docsBasePath) =>
    operationId ? `${docsBasePath}/#${encodeURIComponent(operationId)}` : null,
};

export default config;
