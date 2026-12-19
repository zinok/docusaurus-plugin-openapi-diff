import React from 'react';
import { ApiComparisonContainer } from './containers/ApiComparisonContainer';
import type { ApiComparisonConfig } from './config';
import type { ComparisonManifest, OpenApiDiffClientConfig } from './options';

type Props = {
  readonly manifest: ComparisonManifest;
  readonly clientConfig: OpenApiDiffClientConfig;
};

export default function ComparisonRoute({
  manifest,
  clientConfig,
}: Props): React.JSX.Element {
  const config = React.useMemo<ApiComparisonConfig>(() => {
    const versions = new Map(
      manifest.versions.map((entry) => [entry.version, entry]),
    );
    return {
      ...clientConfig,
      versions: manifest.versions,
      route: manifest.route,
      specUrl: (version) => {
        const entry = versions.get(version);
        if (!entry) {
          throw new Error(`Unknown API version "${version}".`);
        }
        return entry.specUrl;
      },
      docsUrl: (operationId, version) => {
        const entry = versions.get(version);
        return entry
          ? clientConfig.docsUrl(operationId, version, entry.docsBasePath)
          : null;
      },
    };
  }, [manifest, clientConfig]);

  return <ApiComparisonContainer config={config} />;
}
