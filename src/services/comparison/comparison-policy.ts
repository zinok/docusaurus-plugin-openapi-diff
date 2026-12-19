import type { OpenAPIV3_1 } from 'openapi-types';

export type ComparisonPolicy = {
  normalizeDescription?: (description: string) => string;
  responseStatusCodes?: readonly string[];
  operationFields?: readonly (keyof OpenAPIV3_1.OperationObject)[];
  parameterArraySortKeys?: readonly string[];
  requestBodyArraySortKeys?: readonly string[];
  sortDiff?: boolean;
};
