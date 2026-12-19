import { describe, expect, it } from 'vitest';
import { deepCompare } from '../../../lib/deep-compare';
import { changeLabel, schemaChanges, splitContent } from './content-diff';

describe('OpenAPI content presentation', () => {
  it('keeps the existing single JSON schema layout', () => {
    const before = {
      content: { 'application/json': { schema: { type: 'string' } } },
    };
    const after = {
      content: { 'application/json': { schema: { type: 'integer' } } },
    };
    const diff = deepCompare({ oldValue: before, newValue: after });
    expect(splitContent({ before, after, diff }).jsonSchema).toEqual([
      { key: 'type', before: 'string', after: 'integer' },
    ]);
  });

  it('preserves non-JSON and removed media when content changes', () => {
    const before = { content: { 'text/plain': { example: 'old' } } };
    const after = {
      description: 'new',
      content: { 'application/xml': { schema: { type: 'string' } } },
    };
    const result = splitContent({ before, after });
    expect(result.jsonSchema).toBeUndefined();
    expect(result.attributes.map(({ key }) => key)).toEqual(['description']);
    expect(
      result.mediaTypes.map((media) => [media.key, changeLabel(media)]),
    ).toEqual([
      ['text/plain', 'Removed'],
      ['application/xml', 'Added'],
    ]);
    expect(splitContent({ before }).mediaTypes.map(changeLabel)).toEqual([
      'Removed',
    ]);
  });

  it('preserves boolean schema changes', () => {
    const change = { key: 'schema', before: true, after: false };
    expect(schemaChanges(change)).toEqual([change]);
  });
});
