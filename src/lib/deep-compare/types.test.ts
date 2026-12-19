import { describe, expect, test } from 'vitest';
import { Change, getChangeType, type ChangeType } from './types';

describe('getChangeType', () => {
  const testCases: {
    change: Change;
    expected: ChangeType;
  }[] = [
    {
      change: {
        key: 'test',
        after: 'Jane',
      },
      expected: 'added',
    },
    {
      change: {
        key: 'test',
        before: 'Jane',
      },
      expected: 'removed',
    },
    {
      change: {
        key: 'test',
        before: 'John',
        after: 'Jane',
      },
      expected: 'modified',
    },
  ];

  test.each(testCases)('$expected', ({ change, expected }) => {
    const result = getChangeType(change);
    expect(result).toBe(expected);
  });
});
