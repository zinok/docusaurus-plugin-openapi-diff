import type { PathItem, ArrayKeyFunction } from './types';
import { Changes } from './types';
import { anyToMap, isPrimitive } from './utils';

export type DeepDiffOptions = {
  oldValue: any;
  newValue: any;
  arrayKeyFn?: ArrayKeyFunction;
  currentPath?: PathItem[];
};

export function deepCompare({
  oldValue,
  newValue,
  arrayKeyFn,
  currentPath = [],
}: DeepDiffOptions): Changes {
  // Initialize the diff result.
  const result: Changes = new Changes();

  // Normalize values to maps.
  const oldMap = anyToMap({ value: oldValue, arrayKeyFn, currentPath });
  const newMap = anyToMap({ value: newValue, arrayKeyFn, currentPath });

  // Get the keys of the old and new objects.
  const oldKeys = new Set(oldMap.keys());
  const newKeys = new Set(newMap.keys());
  const allKeys = new Set(oldKeys);
  newKeys.forEach((key) => allKeys.add(key));

  // Find added and removed keys.
  for (const key of Array.from(allKeys)) {
    const oldValue = oldMap.get(key);
    const newValue = newMap.get(key);

    // If key is present in old and new - check for modification.
    if (oldKeys.has(key) && newKeys.has(key)) {
      // If any of the sides is a primitive, compare them directly.
      if (isPrimitive(oldValue) || isPrimitive(newValue)) {
        if (oldValue !== newValue) {
          result.push({
            key: key,
            before: oldValue,
            after: newValue,
          });
        }
        continue;
      }

      // Otherwise use recursive diff.
      const nestedDiff = deepCompare({
        oldValue: oldValue,
        newValue: newValue,
        arrayKeyFn,
        currentPath: [...currentPath, key],
      });
      if (nestedDiff.length > 0) {
        result.push({
          key: key,
          before: oldValue,
          after: newValue,
          diff: nestedDiff,
        });
      }
      continue;
    }

    // If we are here - the key is not defined in either old or new values.
    result.push({
      key: key,
      before: oldValue,
      after: newValue,
    });
  }

  return result;
}
