/**
 * Docusaurus OpenAPI Diff
 *
 * Copyright (c) 2026 Andrii Zinchenko <az@zinok.org>
 * SPDX-License-Identifier: MIT
 */
import path from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';
import type { ComparisonManifest, OpenApiDiffOptions } from './options';
import { resolveSiteUrl } from './site-url';

export { validateOptions } from './options';
export type {
  OpenApiDiffClientConfig,
  OpenApiDiffOptions,
  OpenApiDiffVersion,
} from './options';

export default function openApiDiffPlugin(
  context: LoadContext,
  options: OpenApiDiffOptions,
): Plugin {
  const component = path.join(
    __dirname,
    __filename.endsWith('.ts')
      ? 'ComparisonRoute.tsx'
      : 'client/ComparisonRoute.js',
  );
  const route = `${context.baseUrl}${options.routeBasePath}`;
  const manifest: ComparisonManifest = {
    route,
    versions: options.versions.map((version) => ({
      ...version,
      specUrl: resolveSiteUrl(context.baseUrl, version.specUrl),
      docsBasePath: resolveSiteUrl(context.baseUrl, version.docsBasePath),
    })),
  };

  return {
    name: 'docusaurus-plugin-openapi-diff',
    async contentLoaded({ actions }) {
      const manifestPath = await actions.createData(
        'comparison.json',
        JSON.stringify(manifest),
      );
      actions.addRoute({
        path: route,
        component,
        exact: true,
        modules: { manifest: manifestPath, clientConfig: options.clientConfig },
      });
    },
  };
}
