import type { Endpoint } from '../../lib/openapi-comparison';

import { sortArraysByKeysDeep } from '../../lib/array-tools';
import type { ComparisonPolicy } from './comparison-policy';

export const postprocessOperation = (
  source: Endpoint['operation'],
  {
    normalizeDescription,
    responseStatusCodes,
    parameterArraySortKeys,
    requestBodyArraySortKeys,
  }: ComparisonPolicy,
): Endpoint['operation'] => {
  if (
    !normalizeDescription &&
    !responseStatusCodes &&
    !parameterArraySortKeys?.length &&
    !requestBodyArraySortKeys?.length
  ) {
    return source;
  }

  const operation = structuredClone(source);

  if (
    normalizeDescription &&
    'description' in operation &&
    operation.description
  ) {
    operation.description = normalizeDescription(operation.description);
  }
  if (responseStatusCodes && 'responses' in operation && operation.responses) {
    const responses = operation.responses;
    operation.responses = Object.fromEntries(
      responseStatusCodes.map((code) => [code, responses[code]]),
    );
  }
  if (
    parameterArraySortKeys?.length &&
    'parameters' in operation &&
    operation.parameters
  ) {
    sortArraysByKeysDeep(operation.parameters, parameterArraySortKeys);
  }
  if (
    requestBodyArraySortKeys?.length &&
    'requestBody' in operation &&
    operation.requestBody
  ) {
    sortArraysByKeysDeep(operation.requestBody, requestBodyArraySortKeys);
  }

  return operation;
};
