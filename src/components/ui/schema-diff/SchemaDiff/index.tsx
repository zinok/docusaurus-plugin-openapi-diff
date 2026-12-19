import React, { useMemo } from 'react';
import { Changes, ChangeType, deepCompare } from '../../../../lib/deep-compare';
import { Attributes, AttributesConfig } from '../Attributes';
import { Properties } from '../Properties';
import styles from './styles.module.css';

type SchemaDiffProps = {
  readonly changes: Changes;
  readonly attributesConfig?: AttributesConfig;
  readonly changeType?: ChangeType;
};

export const SchemaDiff: React.FC<SchemaDiffProps> = ({
  changes,
  attributesConfig = new Map(),
  changeType,
}) => {
  // Extract attributes and properties from the changes list.
  const { attributes, properties, items, oneOf } = useMemo(
    () => splitChanges(changes),
    [changes],
  );

  return (
    <div className={styles.container}>
      <Attributes
        attributes={attributes}
        config={attributesConfig}
        changeType={changeType}
      />

      {properties.length > 0 && (
        <div>
          <Properties
            properties={properties}
            attributesConfig={attributesConfig}
          />
        </div>
      )}

      {items.length > 0 && (
        <div>
          <SectionHeader title="Array items" />
          <SchemaDiff
            changes={items}
            attributesConfig={attributesConfig}
            changeType={changeType}
          />
        </div>
      )}

      {oneOf.length > 0 && (
        <div>
          <SectionHeader title="One of" />
          <SchemaDiff
            changes={new Changes([{ key: 'properties', diff: oneOf }])}
            attributesConfig={attributesConfig}
            changeType={changeType}
          />
        </div>
      )}
    </div>
  );
};

const splitChanges = (
  changes: Changes,
): {
  attributes: Changes;
  properties: Changes;
  items: Changes;
  oneOf: Changes;
} => {
  const result = {
    attributes: new Changes(),
    properties: new Changes(),
    items: new Changes(),
    oneOf: new Changes(),
  };

  // Iterate over the changes and split them into the appropriate categories.
  for (const change of changes) {
    switch (change.key) {
      case 'oneOf':
        result[change.key] = deepCompare({
          oldValue: change.before ?? [],
          newValue: change.after ?? [],
          arrayKeyFn: (path, value, index) => value.title || index,
        });
        break;
      case 'properties':
      case 'items':
        if (
          typeof change.before === 'boolean' ||
          typeof change.after === 'boolean'
        ) {
          result.attributes.push(change);
          break;
        }
        result[change.key] =
          change.diff ??
          deepCompare({
            oldValue: change.before ?? {},
            newValue: change.after ?? {},
          });
        break;
      default:
        result.attributes.push(change);
        break;
    }
  }

  // Post-process oneOf changes.
  result.oneOf.forEach((change) => {
    change.key = `Selector: ${change.key}`;
    delete change.before?.title;
    delete change.after?.title;
  });

  return result;
};

const SectionHeader: React.FC<{ title: string }> = ({ title }) => {
  return (
    <header className={styles.header}>
      <span>{title}</span>
    </header>
  );
};
