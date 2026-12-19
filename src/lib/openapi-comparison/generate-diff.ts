import type { OpenAPI } from 'openapi-types';
import type { Endpoint, ModifiedEndpoint, ApiDiff } from './types';
import { extractOperations } from './extract-operations';
import { deepCompare, ArrayKeyFunction } from '../deep-compare';
import { isNamedParameter, parameterIdentity } from './parameter-identity';

export const generateDiff = (
  fromSpec: OpenAPI.Document,
  toSpec: OpenAPI.Document,
  prepareOperation?: (
    operation: Endpoint['operation'],
  ) => Endpoint['operation'],
): ApiDiff => {
  const oldValue = extractEndpointsAsMap(fromSpec, prepareOperation);
  const newValue = extractEndpointsAsMap(toSpec, prepareOperation);
  const ambiguousEndpoints = new Set<string>();
  for (const [key, endpoint] of Array.from(oldValue)) {
    const locations = new Map<string, string>();
    for (const parameter of [
      ...(endpoint.operation.parameters ?? []),
      ...(newValue.get(key)?.operation.parameters ?? []),
    ]) {
      if (!isNamedParameter(parameter)) continue;
      const previous = locations.get(parameter.name);
      if (previous !== undefined && previous !== parameter.in) {
        ambiguousEndpoints.add(key);
        break;
      }
      locations.set(parameter.name, parameter.in);
    }
  }

  const arrayKeyFn: ArrayKeyFunction = (path, value, index) => {
    if (
      path.length === 3 &&
      path[1] === 'operation' &&
      path[2] === 'parameters' &&
      isNamedParameter(value)
    ) {
      return ambiguousEndpoints.has(String(path[0]))
        ? parameterIdentity(value)
        : value.name;
    }
    return index;
  };

  // Generate the diff.
  const diff = deepCompare({
    oldValue,
    newValue,
    arrayKeyFn,
  });

  // Build results.
  const added: Endpoint[] = diff.added().map((x) => x.after);
  const removed: Endpoint[] = diff.removed().map((x) => x.before);
  const modified: ModifiedEndpoint[] = diff
    .modified()
    .map((item) => {
      // Look for change in the `operation` field, others are not relevant:
      // - `method` and `path` are used in the map key
      // - `tag` and `tagGroup` are not important for the diff
      if (!item.diff) {
        return undefined;
      }
      const operation = item.diff.modified().find((e) => e.key === 'operation');
      if (!operation) {
        return undefined;
      }

      const previousOperationId = (item.before as Endpoint).operation
        .operationId;
      const endpoint = item.after as Endpoint;
      return {
        endpoint,
        ...(previousOperationId !== endpoint.operation.operationId && {
          previousOperationId: previousOperationId ?? null,
        }),
        changes: Object.fromEntries(
          operation.diff.map((item) => [item.key, item]),
        ),
      };
    })
    .filter((x) => x !== undefined);

  return { added, removed, modified };
};

/**
 * Extract all endpoints from a specification and return a map of endpoints.
 * @param spec - The specification to extract endpoints from.
 * @returns A map of endpoints.
 */
const extractEndpointsAsMap = (
  spec: OpenAPI.Document,
  prepareOperation?: (
    operation: Endpoint['operation'],
  ) => Endpoint['operation'],
): Map<string, Endpoint> => {
  const endpoints = extractOperations(spec);
  const map = new Map<string, Endpoint>();
  endpoints.forEach((endpoint) => {
    const key = `${endpoint.method}:${endpoint.path}`;
    map.set(
      key,
      prepareOperation
        ? { ...endpoint, operation: prepareOperation(endpoint.operation) }
        : endpoint,
    );
  });
  return map;
};
