import type { ApiDiff, Endpoint } from './types';

const getEndpointSortKey = (endpoint: Endpoint): string => {
  const tagGroup = endpoint.tagGroup || '';
  const displayName =
    endpoint.tag?.['x-displayName'] || endpoint.tag?.name || '';
  const summary = endpoint.operation.summary || '';

  return `${tagGroup}|${displayName}|${summary}`;
};

const sortEndpoints = (endpoints: Endpoint[]): Endpoint[] => {
  return [...endpoints].sort((a, b) => {
    const keyA = getEndpointSortKey(a);
    const keyB = getEndpointSortKey(b);
    return keyA.localeCompare(keyB);
  });
};

export const sortApiDiff = (diff: ApiDiff): ApiDiff => {
  return {
    added: sortEndpoints(diff.added),
    removed: sortEndpoints(diff.removed),
    modified: [...diff.modified].sort((a, b) => {
      const keyA = getEndpointSortKey(a.endpoint);
      const keyB = getEndpointSortKey(b.endpoint);
      return keyA.localeCompare(keyB);
    }),
  };
};
