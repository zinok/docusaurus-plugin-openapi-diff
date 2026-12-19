import type { OpenAPIV3_1 } from 'openapi-types';
import { describe, expect, it } from 'vitest';
import { generateDiff } from './generate-diff';

const document = (
  path: OpenAPIV3_1.PathItemObject,
  components?: OpenAPIV3_1.ComponentsObject,
): OpenAPIV3_1.Document => ({
  openapi: '3.1.0',
  info: { title: 'Widgets', version: '1' },
  paths: { '/widgets/{id}': path },
  components,
});

describe('OpenAPI operation comparison', () => {
  it('compares shared response, body, and parameter schemas through local references', () => {
    const shared = (type: 'string' | 'integer') =>
      document(
        {
          parameters: [{ $ref: '#/components/parameters/Id' }],
          get: {
            requestBody: { $ref: '#/components/requestBodies/Widget' },
            responses: { '200': { $ref: '#/components/responses/Widget' } },
          },
        },
        {
          schemas: { 'Widget/~': { type } },
          parameters: {
            Id: {
              name: 'id',
              in: 'path',
              required: true,
              schema: { $ref: '#/components/schemas/Widget~1~0' },
            },
          },
          requestBodies: {
            Widget: {
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Widget~1~0' },
                },
              },
            },
          },
          responses: {
            Widget: {
              description: 'Success',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Widget~1~0' },
                },
              },
            },
          },
        },
      );

    const { modified } = generateDiff(shared('string'), shared('integer'));
    expect(modified).toHaveLength(1);
    expect(Object.keys(modified[0].changes)).toEqual([
      'requestBody',
      'responses',
      'parameters',
    ]);
  });

  it('retains unresolved references and terminates recursive schemas', () => {
    const recursive = (description: string) =>
      document(
        {
          get: {
            responses: {
              '200': {
                description: 'Success',
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/Node' },
                  },
                },
              },
              '201': { $ref: './remote.yaml#/Response' },
              '404': { $ref: '#/components/responses/Missing' },
              '500': { $ref: '#/paths/elsewhere' },
            },
          },
        },
        {
          schemas: {
            Label: { type: 'string' },
            Node: {
              type: 'object',
              description,
              properties: {
                example: { $ref: '#/components/schemas/Node' },
                default: { $ref: '#/components/schemas/Label' },
              },
            },
          },
        },
      );

    expect(
      generateDiff(recursive('before'), recursive('before')).modified,
    ).toEqual([]);
    const { modified } = generateDiff(recursive('before'), recursive('after'));
    expect(modified[0].endpoint.operation.responses).toMatchObject({
      '200': {
        content: {
          'application/json': {
            schema: {
              description: 'after',
              properties: {
                example: { $ref: '#/components/schemas/Node' },
                default: { type: 'string' },
              },
            },
          },
        },
      },
      '201': { $ref: './remote.yaml#/Response' },
      '404': { $ref: '#/components/responses/Missing' },
      '500': { $ref: '#/paths/elsewhere' },
    });
  });

  it('matches inherited parameters by location and name and compares nested arrays by index', () => {
    const path = (override: string, values: string[]) =>
      document({
        parameters: [
          { name: 'id', in: 'path', required: true, description: override },
          { name: 'id', in: 'query', schema: { enum: values } },
        ],
        get: {
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'Effective',
            },
          ],
          responses: {},
        },
      });

    expect(
      generateDiff(path('old', ['a']), path('new', ['a'])).modified,
    ).toEqual([]);
    const { modified } = generateDiff(
      path('old', ['a', 'b']),
      path('new', ['c', 'd']),
    );
    expect(modified[0].changes.parameters.diff?.[0]).toMatchObject({
      key: '["query","id"]',
      diff: [
        {
          key: 'schema',
          diff: [
            {
              key: 'enum',
              diff: [
                { key: 0, before: 'a', after: 'c' },
                { key: 1, before: 'b', after: 'd' },
              ],
            },
          ],
        },
      ],
    });
  });

  it('compares untagged TRACE operations and keeps previous endpoint metadata', () => {
    const before = document({ trace: { operationId: 'old', responses: {} } });
    const after = document({ trace: { operationId: 'new', responses: {} } });
    expect(generateDiff(before, after).modified[0]).toMatchObject({
      endpoint: { method: 'trace', operation: { operationId: 'new' } },
      previousOperationId: 'old',
    });
  });
});
