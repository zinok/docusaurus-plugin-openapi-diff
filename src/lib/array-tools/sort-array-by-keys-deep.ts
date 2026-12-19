import { sortDeterministic } from './sort-deterministic';

/**
 * Sorts an array in place deterministically, also
 * normalizing any nested arrays within it.
 *
 * @param input - The input value to sort.
 * @param keys - The keys to sort by.
 */
export function sortArraysByKeysDeep(
  input: unknown,
  keys: string | readonly string[],
): void {
  const keySet = new Set(typeof keys === 'string' ? [keys] : keys);
  const seen = new WeakSet<object>();

  const visit = (value: any): void => {
    if (value === null || typeof value !== 'object') return;
    if (seen.has(value)) return;
    seen.add(value);

    if (Array.isArray(value)) {
      for (const item of value) visit(item);
      return;
    }

    for (const [k, v] of Object.entries(value)) {
      if (keySet.has(k) && Array.isArray(v)) {
        sortDeterministic(v); // ✅ stable for strings + nested arrays
        for (const item of v) visit(item);
      } else {
        visit(v);
      }
    }
  };

  visit(input);
}
