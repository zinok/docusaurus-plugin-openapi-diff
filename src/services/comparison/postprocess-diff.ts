import type { ApiDiff, ModifiedEndpoint } from '../../lib/openapi-comparison';

export const postprocessDiff = (
  apiDiff: ApiDiff,
  operationFields?: readonly string[],
): ApiDiff => {
  if (!operationFields) {
    return apiDiff;
  }

  const allowedFields = new Set(operationFields);
  // Filter out changes that are not in the whitelist.
  const modified = apiDiff.modified
    .map((endpoint: ModifiedEndpoint) => {
      const changes = Object.fromEntries(
        Object.entries(endpoint.changes).filter(([k]) => allowedFields.has(k)),
      );
      return {
        ...endpoint,
        changes,
      };
    })
    .filter((x) => Object.keys(x.changes).length > 0);

  return { ...apiDiff, modified };
};
