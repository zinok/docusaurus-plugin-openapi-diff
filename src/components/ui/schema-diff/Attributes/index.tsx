import React, { useMemo } from 'react';
import { Change, Changes, ChangeType } from '../../../../lib/deep-compare';
import { AttributeRow, AttributeRowProps } from './AttributeRow';
import styles from './styles.module.css';

type AttributesProps = {
  // List of attribute changes.
  readonly attributes: Changes;

  // Configuration for attributes (order, title, markdown flag, etc.).
  readonly config: AttributesConfig;

  // Change type of the current block. Used for new/removed properties,
  // where all attributes will not have opposite values and have to be
  // rendered in full width.
  readonly changeType?: ChangeType;
};

export type AttributesConfig = Map<string, AttributeConfig>;

export type AttributeConfig = Omit<AttributeRowProps, 'value' | 'valueOld'>;

export const Attributes: React.FC<AttributesProps> = ({
  attributes,
  config,
  changeType,
}) => {
  if (attributes.length === 0) {
    return null;
  }

  // Build attribute change rows for attributes.
  const rows = useMemo(
    () => buildAttributeRows(attributes, config, changeType),
    [attributes, config, changeType],
  );

  return (
    <div className={styles.container}>
      {rows.map(({ key, ...rest }) => (
        <AttributeRow key={key} {...rest} />
      ))}
    </div>
  );
};

type AttributeRowPropsWithKey = AttributeRowProps & { key: string };

function buildAttributeRows(
  attributes: Changes,
  config: AttributesConfig,
  changeType?: ChangeType,
): AttributeRowPropsWithKey[] {
  const result: AttributeRowPropsWithKey[] = [];

  // Index attributes by key for quick lookup, and also keep original array.
  const attributesByKey = new Map<string, Change>();
  for (const change of attributes) {
    attributesByKey.set(String(change.key), change);
  }

  // 1. Iterate over given config first to add known attributes.
  for (const [key, keyConfig] of Array.from(config)) {
    // Check if attribute is present in the attributes.
    const change = attributesByKey.get(key);
    if (!change) {
      continue;
    }

    // Add attribute to result.
    result.push({
      key,
      ...keyConfig,
      ...valuesByChangeType(changeType, change.before, change.after),
    });
  }

  // 2. Add all other (not-matched) attributes at the end.
  for (const [key, change] of Array.from(attributesByKey)) {
    // If key is already in the config, skip it.
    if (config.has(String(key))) {
      continue;
    }

    // Add attribute to result.
    result.push({
      key,
      title: key,
      ...valuesByChangeType(changeType, change.before, change.after),
    });
  }

  return result;
}

type valuesByChangeTypeResult = Pick<
  AttributeRowProps,
  'value' | 'valueOld' | 'showOldIfUndefined' | 'preferArrayDiff'
>;

// Helper function to get values based on change type.
function valuesByChangeType(
  changeType: ChangeType,
  before: unknown,
  after: unknown,
): valuesByChangeTypeResult {
  switch (changeType) {
    case 'removed':
      return { value: before };
    case 'added':
      return { value: after };
    default:
      return {
        value: after,
        valueOld: before,
        showOldIfUndefined: true,
        preferArrayDiff: true,
      };
  }
}
