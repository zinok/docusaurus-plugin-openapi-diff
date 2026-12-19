import type { OpenAPIV3 } from 'openapi-types';
import type { PathItem, Change } from '../deep-compare';

// =============================================================================
// Core Types
// =============================================================================

// Endpoint represents an API endpoint with its operation details.
export type Endpoint = {
  path: string;
  method: OpenAPIV3.HttpMethods; // type-safe HTTP methods
  operation: OpenAPIV3.OperationObject; // full operation details

  // Tag details.
  tag?: OpenAPIV3.TagObject;
  tagGroup?: string;
};

// =============================================================================
// Comparison Result Types
// =============================================================================

export type ModifiedEndpoint = {
  endpoint: Endpoint;
  previousOperationId?: string | null;
  changes: Record<PathItem, Change>;
};

export type ApiDiff = {
  added: Endpoint[];
  removed: Endpoint[];
  modified: ModifiedEndpoint[];
};
