import type { Endpoint } from '../../lib/openapi-comparison';

export function endpointAnchor({ operation, method, path }: Endpoint): string {
  return operation.operationId || `endpoint/${method}${path}`;
}

export function endpointLabel({ operation, method, path }: Endpoint): string {
  return (
    operation.summary ||
    operation.operationId ||
    `${method.toUpperCase()} ${path}`
  );
}

export function endpointTag({ tag }: Endpoint): string {
  return tag?.['x-displayName'] || tag?.name || 'Untagged';
}

export function endpointGroup({ tagGroup }: Endpoint): string {
  return tagGroup || 'Other endpoints';
}
