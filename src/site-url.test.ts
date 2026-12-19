import { describe, expect, it } from 'vitest';
import { resolveSiteUrl } from './site-url';

describe('resolveSiteUrl', () => {
  it.each([
    ['/docs/', '/oas/one.yaml', '/docs/oas/one.yaml'],
    ['/docs/', 'api/one', '/docs/api/one'],
    ['/docs/', '/docs/api/one', '/docs/api/one'],
    ['/docs/', '/docs?mode=demo', '/docs?mode=demo'],
    ['/docs/', '/docs-example/api', '/docs/docs-example/api'],
    ['/docs/', 'https://example.com/oas.yaml', 'https://example.com/oas.yaml'],
    ['/docs/', '//example.com/oas.yaml', '//example.com/oas.yaml'],
    ['/', '/oas/one.yaml', '/oas/one.yaml'],
  ])('resolves %s and %s to %s', (baseUrl, url, expected) => {
    expect(resolveSiteUrl(baseUrl, url)).toBe(expected);
  });
});
