import { isObject } from './is-object';

type FlattenOptions = {
  readonly delimiter?: string;
};

export function flatten(
  obj: Record<string, any>,
  opts: FlattenOptions = {},
): Record<string, any> {
  const { delimiter = '.' } = opts;

  // Initialize the output object.
  const output: Record<string, any> = {};

  const walk = (value: unknown, path: string = '') => {
    Object.keys(value).forEach((key) => {
      // Calculate full path.
      const fullKey = path ? `${path}${delimiter}${key}` : key;

      // Keep original value.
      output[fullKey] = value[key];

      if (isObject(value[key])) {
        walk(value[key], fullKey);
      }
    });
  };

  // Start the walk.
  walk(obj);

  return output;
}
