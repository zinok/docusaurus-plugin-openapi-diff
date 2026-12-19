export function pick<T extends Record<string, any>>(
  obj: T,
  whitelist: ReadonlySet<string>,
) {
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (whitelist.has(k)) out[k] = v;
  }
  return out;
}
