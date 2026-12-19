import type { ChangeType } from './types';
import type { AttributesConfig } from './components/ui/schema-diff';

export const METHOD_BADGE_CLASSES: Record<string, string> = {
  get: 'badge--success',
  post: 'badge--warning',
  put: 'badge--info',
  delete: 'badge--danger',
  patch: 'badge--secondary',
  head: 'badge--secondary',
  options: 'badge--secondary',
};

export const PARAMETER_LOCATION_COLORS: Record<string, string> = {
  query: 'badge--info',
  path: 'badge--primary',
  header: 'badge--secondary',
  cookie: 'badge--warning',
};

export const CHANGE_TYPE_COLORS: Record<ChangeType, string> = {
  added: 'badge--success',
  removed: 'badge--danger',
  modified: 'badge--warning',
};

// =============================================================================
// Schema Diff configurations
// =============================================================================

// Order of parameter properties and their rendering config.
export const JSON_SCHEMA_ATTRIBUTES_CONFIG: AttributesConfig = new Map([
  // General
  ['deprecated', { title: 'Deprecated' }],
  ['title', { title: 'Title' }],
  ['description', { title: 'Description', preferMarkdown: true }],

  // Type
  ['type', { title: 'Type' }],
  ['nullable', { title: 'Nullable' }],
  ['default', { title: 'Default value' }],

  // Enum constraints
  ['enum', { title: 'Possible values' }],
  ['const', { title: 'Constant value' }],

  // Numeric constraints
  ['minimum', { title: 'Minimum value' }],
  ['maximum', { title: 'Maximum value' }],
  ['exclusiveMinimum', { title: 'Exclusive min' }],
  ['exclusiveMaximum', { title: 'Exclusive max' }],
  ['multipleOf', { title: 'Multiple of' }],

  // String constraints
  ['minLength', { title: 'Minimum length' }],
  ['maxLength', { title: 'Maximum length' }],
  ['pattern', { title: 'Pattern' }],
  ['format', { title: 'Format' }],
  ['contentMediaType', { title: 'Media type' }],

  // Array constraints
  ['minItems', { title: 'Minimum items' }],
  ['maxItems', { title: 'Maximum items' }],
  ['uniqueItems', { title: 'Unique items' }],

  // Object constraints
  ['minProperties', { title: 'Min properties' }],
  ['maxProperties', { title: 'Max properties' }],
  ['required', { title: 'Required' }],

  // Schema composition
  ['allOf', { title: 'All of' }],
  ['oneOf', { title: 'One of' }],
  ['anyOf', { title: 'Any of' }],
  ['not', { title: 'Not' }],
  ['dependentRequired', { title: 'Dependencies' }],

  // Serialization / docs / examples
  ['readOnly', { title: 'Read only' }],
  ['writeOnly', { title: 'Write only' }],
]);
