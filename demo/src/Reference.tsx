import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';

type Spec = {
  paths: Record<
    string,
    Record<
      string,
      {
        operationId: string;
        summary: string;
        deprecated?: boolean;
        parameters?: {
          name: string;
          in: string;
          description?: string;
          deprecated?: boolean;
        }[];
        responses: Record<
          string,
          { description: string; content?: Record<string, unknown> }
        >;
      }
    >
  >;
};

export default function Reference({
  version,
  spec,
}: {
  version: string;
  spec: Spec;
}) {
  const title = `Storefront API v${version}`;
  const specUrl = useBaseUrl(`/oas/v${version}.json`);
  return (
    <Layout title={title}>
      <main className="container demo-reference">
        <h1>{title}</h1>
        <p>
          <a href={specUrl}>Download OpenAPI JSON</a> ·{' '}
          <Link to="/api-comparison/">Compare releases</Link>
        </p>
        <nav aria-label="API versions" className="margin-bottom--lg">
          {['1', '2', '3'].map((release) => (
            <Link
              key={release}
              className="button button--secondary margin-right--sm"
              to={`/reference/v${release}/`}
              aria-current={release === version ? 'page' : undefined}
            >
              Version {release}
            </Link>
          ))}
        </nav>
        {Object.entries(spec.paths).flatMap(([path, methods]) =>
          Object.entries(methods).map(([method, operation]) => (
            <section id={operation.operationId} key={operation.operationId}>
              <h2>
                {operation.summary}
                {operation.deprecated && ' (deprecated)'}
              </h2>
              <p>
                <code>
                  {method.toUpperCase()} {path}
                </code>
              </p>
              {operation.parameters && (
                <ul>
                  {operation.parameters.map((param) => (
                    <li key={param.name}>
                      <code>{param.name}</code> ({param.in}
                      {param.deprecated && ', deprecated'}) {param.description}
                    </li>
                  ))}
                </ul>
              )}
              <dl>
                {Object.entries(operation.responses).map(
                  ([status, response]) => (
                    <div key={status}>
                      <dt>
                        <code>{status}</code> {response.description}
                      </dt>
                      {response.content && (
                        <dd>{Object.keys(response.content).join(', ')}</dd>
                      )}
                    </div>
                  ),
                )}
              </dl>
            </section>
          )),
        )}
      </main>
    </Layout>
  );
}
