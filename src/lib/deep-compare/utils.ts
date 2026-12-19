import type { ArrayKeyFunction, Changes, PathItem } from './types';

/**
 * Check if the given value is a primitive.
 * @param v - The value to check.
 * @returns True if the value is a primitive, false otherwise.
 */
export function isPrimitive(
  v: unknown,
): v is string | number | boolean | bigint | symbol | undefined | null {
  return (
    v === null ||
    v === undefined ||
    (typeof v !== 'object' && typeof v !== 'function')
  );
}

function isObject(value: any): value is Record<string, any> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Normalize the given value to a map for uniform comparison.
 * @param value
 * @returns The normalized map.
 */
export function anyToMap(opts: {
  value: any;
  currentPath?: PathItem[];
  arrayKeyFn?: ArrayKeyFunction;
}): Map<string | number, any> {
  const { value, currentPath = [], arrayKeyFn } = opts;

  // If value is already a map, return it.
  if (value instanceof Map) {
    return value;
  }

  // If value is an object, convert it to a map.
  if (isObject(value)) {
    return new Map(Object.entries(value));
  }

  // If value is an array, convert it to a map.
  if (Array.isArray(value)) {
    return new Map(
      value.map((item, index) => [
        arrayKeyFn?.(currentPath, item, index) || index,
        item,
      ]),
    );
  }

  throw new Error(
    `Invalid value type for "${currentPath.join('::')}": ${typeof value}`,
  );
}

export function getNestedDiff(
  diff: Changes | undefined,
  keys: string[],
): Changes | undefined {
  let current: Changes | undefined = diff;

  for (const key of keys) {
    const entry = current?.find((item) => item.key === key);
    if (!entry) return undefined;
    current = entry.diff;
  }

  return current;
}
