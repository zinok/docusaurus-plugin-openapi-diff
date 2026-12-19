import { Changes, deepCompare, type Change } from '../../../lib/deep-compare';

export function expandChange({
  before,
  after,
  diff,
}: Omit<Change, 'key'>): Changes {
  return diff ?? deepCompare({ oldValue: before ?? {}, newValue: after ?? {} });
}

export function schemaChanges(schema: Change): Changes {
  if (typeof schema.before === 'boolean' || typeof schema.after === 'boolean') {
    return new Changes([schema]);
  }
  return expandChange(schema);
}

export function changeLabel({ before, after }: Omit<Change, 'key'>): string {
  if (before === undefined) return 'Added';
  if (after === undefined) return 'Removed';
  return 'Change';
}

export function splitContent(change: Omit<Change, 'key'>) {
  const changes = expandChange(change);
  const content = changes.find(({ key }) => key === 'content');
  const mediaTypes = content ? expandChange(content) : new Changes();
  const attributes = new Changes(
    changes.filter(({ key }) => key !== 'content'),
  );

  const json = mediaTypes[0];
  const schema = json?.diff?.[0];
  const jsonSchema =
    mediaTypes.length === 1 &&
    json.key === 'application/json' &&
    json.diff?.length === 1 &&
    schema?.key === 'schema' &&
    schema.diff &&
    Object.keys(content.before ?? {}).length === 1 &&
    Object.keys(content.after ?? {}).length === 1
      ? schema.diff
      : undefined;

  return { attributes, mediaTypes, jsonSchema };
}
