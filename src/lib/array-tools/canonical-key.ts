/**
 * Canonical key: deterministic across runs.
 * Works for strings + nested arrays (and other primitives).
 *
 * @param v - The value to get the canonical key for.
 * @returns The canonical key.
 */
export function canonicalKey(v: unknown): string {
  if (v === null) return 'null';
  const t = typeof v;

  if (t === 'string') return `s:${v}`;
  if (t === 'number') return `n:${Number.isNaN(v as number) ? 'NaN' : v}`;
  if (t === 'boolean') return `b:${v ? 1 : 0}`;
  if (t === 'undefined') return 'u:';
  if (t === 'bigint') return `bi:${String(v)}`;

  // Nested arrays: make key independent of their internal order by sorting their elements' keys
  if (Array.isArray(v)) {
    const parts = v.map(canonicalKey).sort(); // sort keys => order-invariant representation
    return `a:[${parts.join('|')}]`;
  }

  // If you ever encounter objects inside arrays and want consistent behavior:
  // represent as sorted entries keys; this is deterministic but may be heavier.
  if (t === 'object') {
    const o = v as Record<string, unknown>;
    const entries = Object.keys(o)
      .sort()
      .map((k) => `${k}:${canonicalKey(o[k])}`);
    return `o:{${entries.join(',')}}`;
  }

  // functions/symbols: deterministic-ish string form
  return `${t}:${String(v)}`;
}
