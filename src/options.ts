import type { ApiComparisonConfig } from './config';
import type { VersionInfo } from './services/sidebar/types';

export type OpenApiDiffVersion = VersionInfo & {
  readonly specUrl: string;
  readonly docsBasePath: string;
};

export type OpenApiDiffOptions = {
  readonly id?: string;
  readonly routeBasePath: string;
  readonly versions: readonly OpenApiDiffVersion[];
  readonly clientConfig: string;
};

export type OpenApiDiffClientConfig = Omit<
  ApiComparisonConfig,
  'versions' | 'route' | 'specUrl' | 'docsUrl'
> & {
  readonly docsUrl: (
    operationId: string,
    version: string,
    docsBasePath: string,
  ) => string | null;
};

export type ComparisonManifest = {
  readonly route: string;
  readonly versions: readonly OpenApiDiffVersion[];
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function validateOptions({
  options,
}: {
  readonly options: Record<string, unknown>;
}): OpenApiDiffOptions & { readonly id: string } {
  const { id = 'default', routeBasePath, versions, clientConfig } = options;
  const fail = (message: string): never => {
    throw new Error(`docusaurus-plugin-openapi-diff: ${message}`);
  };

  if (!isNonEmptyString(id)) {
    return fail('id must be a non-empty string.');
  }

  if (
    typeof routeBasePath !== 'string' ||
    !/^[\w.-]+(?:\/[\w.-]+)*$/.test(routeBasePath) ||
    routeBasePath.split('/').some((part) => part === '.' || part === '..')
  ) {
    return fail(
      'routeBasePath must be a relative route without leading or trailing slashes.',
    );
  }

  if (!isNonEmptyString(clientConfig) || !clientConfig.startsWith('@site/')) {
    return fail(
      'clientConfig must be a site module path starting with @site/.',
    );
  }

  if (!Array.isArray(versions) || versions.length < 2) {
    return fail('versions must contain at least two entries.');
  }

  const versionIds = new Set<string>();
  const validatedVersions = versions.map(
    (entry: unknown, index: number): OpenApiDiffVersion => {
      if (typeof entry !== 'object' || entry === null) {
        return fail(`versions[${index}] must be an object.`);
      }
      const { version, label, specUrl, docsBasePath } = entry as Record<
        string,
        unknown
      >;
      if (
        !isNonEmptyString(version) ||
        !isNonEmptyString(label) ||
        !isNonEmptyString(specUrl) ||
        !isNonEmptyString(docsBasePath)
      ) {
        return fail(
          `versions[${index}] requires version, label, specUrl, and docsBasePath strings.`,
        );
      }
      if (versionIds.has(version)) {
        return fail(`duplicate version "${version}".`);
      }
      versionIds.add(version);
      return { version, label, specUrl, docsBasePath };
    },
  );

  return { id, routeBasePath, versions: validatedVersions, clientConfig };
}
