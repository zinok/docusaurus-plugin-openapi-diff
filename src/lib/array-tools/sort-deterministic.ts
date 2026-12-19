import { canonicalKey } from './canonical-key';

/**
 * Sorts an array in place deterministically, also normalizing any nested arrays within it.
 *
 * @param arr - The array to sort.
 */
export function sortDeterministic(arr: unknown[]): void {
  // First normalize nested arrays in elements (so deep levels become stable too)
  for (const item of arr) {
    if (Array.isArray(item)) sortDeterministic(item);
  }

  // Then sort this array by canonical keys
  arr.sort((a, b) => {
    const ka = canonicalKey(a);
    const kb = canonicalKey(b);
    return ka < kb ? -1 : ka > kb ? 1 : 0;
  });
}
