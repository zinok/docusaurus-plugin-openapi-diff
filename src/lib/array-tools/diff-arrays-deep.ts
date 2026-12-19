import { canonicalKey } from './canonical-key';

/**
 * Diff two arrays deeply, returning the added and removed items.
 *
 * @param prev - The previous array.
 * @param next - The next array.
 * @returns The added and removed items.
 */
export function diffArraysDeep<T>(
  prev: readonly T[],
  next: readonly T[],
): { added: T[]; removed: T[] } {
  const prevMap = new Map<string, T>();
  const nextMap = new Map<string, T>();

  for (const v of prev) prevMap.set(canonicalKey(v), v);
  for (const v of next) nextMap.set(canonicalKey(v), v);

  return {
    added: Array.from(nextMap)
      .filter(([k]) => !prevMap.has(k))
      .map(([, v]) => v),

    removed: Array.from(prevMap)
      .filter(([k]) => !nextMap.has(k))
      .map(([, v]) => v),
  };
}
