import type { StringifyTypes } from './types';

export type StringifyResult = {
  readonly text: string;
  readonly type: StringifyTypes;
};

export const stringify = (value: unknown): StringifyResult => {
  const type = detectType(value);
  const text = formatValue(value, type);

  return { text, type };
};

export const detectType = (value: unknown): StringifyTypes => {
  // Handle special cases first
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  if (Array.isArray(value)) return 'array';

  // Handle primitive types
  const primitiveType = typeof value;
  if (primitiveType === 'string') return 'string';
  if (primitiveType === 'number') return 'number';
  if (primitiveType === 'boolean') return 'boolean';
  if (primitiveType === 'object') return 'object';

  return 'unknown';
};

export const formatValue = (value: unknown, type: StringifyTypes): string => {
  try {
    switch (type) {
      case 'null':
        return 'null';

      case 'undefined':
        return 'undefined';

      case 'string':
      case 'boolean':
        return String(value);

      case 'number':
        // Use JSON.stringify for numbers to handle special values (Infinity, NaN)
        return JSON.stringify(value);

      case 'array':
        return JSON.stringify(value);

      case 'object':
        return JSON.stringify(value, null, 2);

      default:
        return String(value);
    }
  } catch (error) {
    // Handle circular references and other JSON.stringify errors
    if (error instanceof TypeError && error.message.includes('circular')) {
      return '[Circular Reference]';
    }
    return '[Unstringifiable Value]';
  }
};
