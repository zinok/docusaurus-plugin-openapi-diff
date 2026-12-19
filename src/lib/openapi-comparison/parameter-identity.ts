export function isNamedParameter(
  value: unknown,
): value is { name: string; in: string } {
  return (
    !!value &&
    typeof value === 'object' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'in' in value &&
    typeof value.in === 'string'
  );
}

export function parameterIdentity(value: { name: string; in: string }): string {
  return JSON.stringify([value.in, value.name]);
}
