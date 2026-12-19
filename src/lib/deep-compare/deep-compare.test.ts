import { describe, it, expect } from 'vitest';
import { deepCompare } from './deep-compare';
import { Changes, type ArrayKeyFunction } from './types';

describe('deepCompare', () => {
  it('should compare simple objects', () => {
    const oldObject = {
      name: 'same',
      description: 'old',
      default: 10,
    };

    const newObject = {
      name: 'same',
      description: 'new',
      deprecated: true,
    };

    const result = deepCompare({
      oldValue: oldObject,
      newValue: newObject,
    });

    const expected = new Changes([
      {
        key: 'description',
        before: 'old',
        after: 'new',
      },
      {
        key: 'default',
        before: 10,
        after: undefined,
      },
      {
        key: 'deprecated',
        before: undefined,
        after: true,
      },
    ]);
    expect(result).toStrictEqual(expected);
  });

  it('should compare nested objects', () => {
    const oldObject = {
      responses: {
        401: {
          message: 'old-message',
        },
        200: {
          message: 'same-message',
          contentType: 'text/plain',
          language: 'en',
        },
      },
    };

    const newObject = {
      responses: {
        403: {
          message: 'new-message',
        },
        200: {
          message: 'same-message',
          contentType: 'text/json',
          gzip: true,
        },
      },
    };

    const result = deepCompare({
      oldValue: oldObject,
      newValue: newObject,
    });

    const expected = new Changes([
      {
        key: 'responses',
        before: oldObject.responses,
        after: newObject.responses,
        diff: new Changes([
          {
            key: '200',
            before: oldObject.responses[200],
            after: newObject.responses[200],
            diff: new Changes([
              {
                key: 'contentType',
                before: 'text/plain',
                after: 'text/json',
              },
              {
                key: 'language',
                before: 'en',
                after: undefined,
              },
              {
                key: 'gzip',
                before: undefined,
                after: true,
              },
            ]),
          },
          {
            key: '401',
            before: oldObject.responses[401],
            after: undefined,
          },
          {
            key: '403',
            before: undefined,
            after: newObject.responses[403],
          },
        ]),
      },
    ]);
    expect(result).toStrictEqual(expected);
  });

  it('should compare arrays', () => {
    const oldObject = {
      parameters: [
        {
          name: 'old-param',
        },
        {
          name: 'same-param',
          deprecated: true,
          type: 'decimal',
        },
      ],
    };

    const newObject = {
      parameters: [
        {
          name: 'new-param',
          default: 'value',
        },
        {
          name: 'same-param',
          default: 42,
          type: 'integer',
        },
      ],
    };

    const arrayKeyFn: ArrayKeyFunction = (path, value, index) => {
      if (
        path.length > 0 &&
        path[0] === 'parameters' &&
        value &&
        typeof value === 'object' &&
        'name' in value
      ) {
        return value.name;
      }
      return index;
    };

    const result = deepCompare({
      oldValue: oldObject,
      newValue: newObject,
      arrayKeyFn: arrayKeyFn,
    });

    const expected = new Changes([
      {
        key: 'parameters',
        before: oldObject.parameters,
        after: newObject.parameters,
        diff: new Changes([
          {
            key: 'old-param',
            before: oldObject.parameters[0],
            after: undefined,
          },
          {
            key: 'same-param',
            before: oldObject.parameters[1],
            after: newObject.parameters[1],
            diff: new Changes([
              {
                key: 'deprecated',
                before: true,
                after: undefined,
              },
              {
                key: 'type',
                before: 'decimal',
                after: 'integer',
              },
              {
                key: 'default',
                before: undefined,
                after: 42,
              },
            ]),
          },
          {
            key: 'new-param',
            before: undefined,
            after: newObject.parameters[0],
          },
        ]),
      },
    ]);
    expect(result).toStrictEqual(expected);
  });
});
