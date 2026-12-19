import type {
  LoadContext,
  PluginContentLoadedActions,
} from '@docusaurus/types';
import { describe, expect, it, vi } from 'vitest';
import openApiDiffPlugin, { validateOptions } from './index';

const versions = [
  {
    version: '2',
    label: 'Version 2',
    specUrl: '/oas/v2.yaml',
    docsBasePath: '/api/v2',
  },
  {
    version: '1',
    label: 'Version 1',
    specUrl: '/oas/v1.yaml',
    docsBasePath: '/api/v1',
  },
];
const options = {
  routeBasePath: 'api-comparison',
  versions,
  clientConfig: '@site/src/comparison.tsx',
};

describe('openApiDiffPlugin', () => {
  it('creates a JSON manifest and registers the comparison route', async () => {
    const validated = validateOptions({ options });
    const createData = vi.fn(async () => '/generated/comparison.json');
    const addRoute = vi.fn();
    const actions: PluginContentLoadedActions = {
      createData,
      addRoute,
      setGlobalData: vi.fn(),
    };
    const plugin = openApiDiffPlugin(
      { baseUrl: '/manual/' } as LoadContext,
      validated,
    );

    expect(validated.id).toBe('default');
    await plugin.contentLoaded?.({ content: undefined, actions });

    const route = '/manual/api-comparison';
    expect(createData).toHaveBeenCalledWith(
      'comparison.json',
      JSON.stringify({
        route,
        versions: [
          {
            ...versions[0],
            specUrl: '/manual/oas/v2.yaml',
            docsBasePath: '/manual/api/v2',
          },
          {
            ...versions[1],
            specUrl: '/manual/oas/v1.yaml',
            docsBasePath: '/manual/api/v1',
          },
        ],
      }),
    );
    expect(addRoute).toHaveBeenCalledWith({
      path: route,
      component: expect.stringMatching(/[/\\]ComparisonRoute\.tsx$/),
      exact: true,
      modules: {
        clientConfig: options.clientConfig,
        manifest: '/generated/comparison.json',
      },
    });
  });

  it.each([
    [{ routeBasePath: '/comparison' }, 'routeBasePath'],
    [{ clientConfig: 'comparison.tsx' }, 'clientConfig'],
    [{ versions: versions.slice(0, 1) }, 'at least two'],
    [{ versions: [versions[0], versions[0]] }, 'duplicate version'],
    [{ versions: [{ ...versions[0], specUrl: '' }, versions[1]] }, 'specUrl'],
  ])('rejects invalid options %j', (invalid, message) => {
    expect(() =>
      validateOptions({ options: { ...options, ...invalid } }),
    ).toThrow(message);
  });
});
