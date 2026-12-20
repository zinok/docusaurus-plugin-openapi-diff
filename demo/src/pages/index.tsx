import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

export default function Home() {
  return (
    <Layout
      title="Explore the Storefront API"
      description="Compare three Storefront API releases side by side."
    >
      <main className="demo-home">
        <div className="demo-hero">
          <div className="demo-intro">
            <h1>See what changed in the Storefront&nbsp;API</h1>
            <p>
              Follow three releases of a fictional commerce API, from the first
              product catalog to returns and richer order tracking.
            </p>
            <Link
              className="button button--primary button--lg"
              to="/api-comparison/?from=2&to=3"
            >
              Compare releases <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="demo-preview">
            <header>
              <span>Release summary</span>
              <strong>v2 → v3</strong>
            </header>
            <ul>
              <li>
                <span className="demo-added" aria-label="Added">
                  +
                </span>
                <b>POST</b> <code>/returns</code>
              </li>
              <li>
                <span className="demo-updated" aria-label="Modified">
                  ~
                </span>
                <b>GET</b> <code>/orders/&#123;orderId&#125;</code>
              </li>
              <li>
                <span className="demo-removed" aria-label="Removed">
                  −
                </span>
                <b>GET</b> <code>/coupons/&#123;code&#125;</code>
              </li>
            </ul>
          </div>
        </div>
        <section className="demo-releases" aria-label="API release references">
          {[
            [
              '1',
              'Catalog & checkout',
              'Browse products, create orders and check coupons.',
            ],
            [
              '2',
              'Customer orders',
              'Retrieve order details and see expanded catalog responses.',
            ],
            [
              '3',
              'Returns & tracking',
              'Request returns and read richer shipment and payment details.',
            ],
          ].map(([version, title, description]) => (
            <Link key={version} to={`/reference/v${version}/`}>
              <span>Version {version}</span>
              <h2>{title}</h2>
              <p>{description}</p>
            </Link>
          ))}
        </section>
      </main>
    </Layout>
  );
}
