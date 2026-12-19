import React from 'react';
import { JSON_SCHEMA_ATTRIBUTES_CONFIG } from '../../../constants';
import { Changes, type Change } from '../../../lib/deep-compare';
import { CollapsibleBlock } from '../../ui/CollapsibleBlock';
import { SchemaDiff } from '../../ui/schema-diff';
import {
  changeLabel,
  expandChange,
  schemaChanges,
  splitContent,
} from './content-diff';

export const ContentDiff: React.FC<Omit<Change, 'key'>> = (change) => {
  const { attributes, mediaTypes, jsonSchema } = splitContent(change);

  if (jsonSchema) {
    return (
      <SchemaDiff
        changes={new Changes([...attributes, ...jsonSchema])}
        attributesConfig={JSON_SCHEMA_ATTRIBUTES_CONFIG}
      />
    );
  }

  return (
    <>
      {attributes.length > 0 && (
        <SchemaDiff
          changes={attributes}
          attributesConfig={JSON_SCHEMA_ATTRIBUTES_CONFIG}
        />
      )}
      {mediaTypes.map((media) => {
        const changes = expandChange(media);
        const schema = changes.find(({ key }) => key === 'schema');
        const metadata = new Changes(
          changes.filter(({ key }) => key !== 'schema'),
        );
        return (
          <CollapsibleBlock
            key={media.key}
            summary={{ title: `${changeLabel(media)}: ${media.key}` }}
          >
            {metadata.length > 0 && <SchemaDiff changes={metadata} />}
            {schema && (
              <SchemaDiff
                changes={schemaChanges(schema)}
                attributesConfig={JSON_SCHEMA_ATTRIBUTES_CONFIG}
              />
            )}
            {!changes.length && <span>No schema or examples specified.</span>}
          </CollapsibleBlock>
        );
      })}
      {!attributes.length && !mediaTypes.length && (
        <span>No content specified.</span>
      )}
    </>
  );
};
