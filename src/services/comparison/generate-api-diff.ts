import type { OpenAPIV3_1 } from 'openapi-types';
import {
  ApiDiff,
  generateDiff,
  sortApiDiff,
} from '../../lib/openapi-comparison';
import type { ComparisonPolicy } from './comparison-policy';
import { postprocessDiff } from './postprocess-diff';
import { postprocessOperation } from './postprocess-operation';

export const generateApiDiff = (
  fromSpec: OpenAPIV3_1.Document,
  toSpec: OpenAPIV3_1.Document,
  policy: ComparisonPolicy = {},
): ApiDiff => {
  const rawDiff = generateDiff(fromSpec, toSpec, (operation) =>
    postprocessOperation(operation, policy),
  );
  const filteredDiff = postprocessDiff(rawDiff, policy.operationFields);

  return policy.sortDiff ? sortApiDiff(filteredDiff) : filteredDiff;
};
