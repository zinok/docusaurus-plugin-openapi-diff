import React, { useMemo } from 'react';
import { Change, Changes, deepCompare } from '../../../../lib/deep-compare';
import { useApiComparisonConfig } from '../../../../config';
import {
  isNamedParameter,
  parameterIdentity,
} from '../../../../lib/openapi-comparison/parameter-identity';
import * as ObjectTools from '../../../../lib/object-tools';
import { CollapsibleBlock } from '../../../ui/CollapsibleBlock';
import { Properties, type AttributesConfig } from '../../../ui/schema-diff';
import { UnifiedChangeBlockProps } from '../types';

// Order of parameter properties and their rendering config.
const ATTRIBUTES_CONFIG: AttributesConfig = new Map([
  ['deprecated', { title: 'Deprecated' }],
  ['description', { title: 'Description', preferMarkdown: true }],
  ['schema.type', { title: 'Type' }],
  ['schema.default', { title: 'Default' }],
  ['in', { title: 'Location' }],
  ['required', { title: 'Required' }],
]);

export const ChangeBlockParameters: React.FC<UnifiedChangeBlockProps> = ({
  diff,
  before,
  after,
}) => {
  const { parameterAttributes } = useApiComparisonConfig();
  const flattenedDiff = useMemo(
    () =>
      new Changes(
        (
          diff ??
          deepCompare({
            oldValue: before ?? [],
            newValue: after ?? [],
            arrayKeyFn: (_, parameter, index) =>
              isNamedParameter(parameter)
                ? parameterIdentity(parameter)
                : index,
          })
        ).map((item) => flattenProperty(item, parameterAttributes)),
      ),
    [diff, before, after, parameterAttributes],
  );

  return (
    <CollapsibleBlock summary={{ title: 'Change: parameters' }}>
      <Properties
        properties={flattenedDiff}
        attributesConfig={ATTRIBUTES_CONFIG}
      />
    </CollapsibleBlock>
  );
};

// Flatten a property change object (to access `schema.type` by simple keys).
function flattenProperty(
  item: Change,
  parameterAttributes?: readonly string[],
): Change {
  const beforeFlat = ObjectTools.flatten(item.before ?? {});
  const afterFlat = ObjectTools.flatten(item.after ?? {});
  const parameter = item.after ?? item.before;
  const name = parameter?.name ?? parameter?.$ref ?? item.key;
  const isQualified =
    isNamedParameter(parameter) && item.key === parameterIdentity(parameter);
  // Show schema attributes individually, including constraints and examples.
  delete beforeFlat.name;
  delete afterFlat.name;
  delete beforeFlat.schema;
  delete afterFlat.schema;
  const whitelist = parameterAttributes && new Set(parameterAttributes);

  // Generate diff for the flattened objects.
  const diff = deepCompare({
    oldValue: whitelist ? ObjectTools.pick(beforeFlat, whitelist) : beforeFlat,
    newValue: whitelist ? ObjectTools.pick(afterFlat, whitelist) : afterFlat,
  });

  return {
    ...item,
    key: isQualified ? `${name} (${parameter.in})` : name,
    diff,
  };
}
