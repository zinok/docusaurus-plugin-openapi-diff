import type { OpenAPI } from 'openapi-types';

const componentKinds = new Set([
  'schemas',
  'responses',
  'requestBodies',
  'parameters',
]);

const valueFields = new Set([
  'example',
  'examples',
  'default',
  'enum',
  'const',
]);
const mapFields = new Set([
  'properties',
  'patternProperties',
  '$defs',
  'definitions',
  'dependentSchemas',
  'responses',
  'headers',
  'content',
]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

function getPointerTokens(reference: string): string[] | undefined {
  if (!reference.startsWith('#/')) return undefined;
  try {
    const tokens = decodeURIComponent(reference.slice(2)).split('/');
    if (tokens.some((token) => /~(?![01])/.test(token))) return undefined;
    return tokens.map((token) => token.replace(/~1/g, '/').replace(/~0/g, '~'));
  } catch {
    return undefined;
  }
}

export function createReferenceResolver(spec: OpenAPI.Document) {
  // Acyclic targets can be reused regardless of the path used to reach them.
  const resolvedTargets = new Map<string, unknown>();
  let cycleCount = 0;

  function visit(value: unknown, active: ReadonlySet<string>): unknown {
    if (Array.isArray(value)) return value.map((item) => visit(item, active));
    if (!isRecord(value)) return value;

    if (typeof value.$ref === 'string') {
      const tokens = getPointerTokens(value.$ref);
      if (tokens?.[0] === 'components' && componentKinds.has(tokens[1])) {
        const identity = JSON.stringify(tokens);
        if (active.has(identity)) {
          cycleCount++;
        } else {
          let target: unknown = spec;
          for (const token of tokens) {
            target =
              target &&
              typeof target === 'object' &&
              Object.hasOwn(target, token)
                ? (target as Record<string, unknown>)[token]
                : undefined;
          }
          if (isRecord(target) || typeof target === 'boolean') {
            const cyclesBefore = cycleCount;
            const resolved =
              resolvedTargets.get(identity) ??
              visit(target, new Set([...Array.from(active), identity]));
            if (cycleCount === cyclesBefore)
              resolvedTargets.set(identity, resolved);
            const { $ref, ...siblings } = value;
            if (isRecord(resolved) && Object.keys(siblings).length) {
              return { ...resolved, ...(visit(siblings, active) as object) };
            }
            return resolved;
          }
        }
      }
    }

    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [
        key,
        visitField(key, child, active),
      ]),
    );
  }

  function visitField(
    key: string,
    value: unknown,
    active: ReadonlySet<string>,
  ): unknown {
    if (valueFields.has(key) || key.startsWith('x-')) return value;
    if (mapFields.has(key) && isRecord(value)) {
      return Object.fromEntries(
        Object.entries(value).map(([name, child]) => [
          name,
          visit(child, active),
        ]),
      );
    }
    return visit(value, active);
  }

  return <T>(value: T): T => visit(value, new Set()) as T;
}
