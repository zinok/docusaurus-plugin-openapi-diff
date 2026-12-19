import { describe, it, expect } from 'vitest';
import { stringify } from './stringify';

describe('stringify service', () => {
  it('is string', () => {
    const result = stringify('hello world');
    expect(result.type).toBe('string');
    expect(result.text).toBe('hello world');
  });

  it('is number', () => {
    const result = stringify(42);
    expect(result.type).toBe('number');
    expect(result.text).toBe('42');
  });

  it('is boolean', () => {
    const result = stringify(true);
    expect(result.type).toBe('boolean');
    expect(result.text).toBe('true');
  });

  it('is null', () => {
    const result = stringify(null);
    expect(result.type).toBe('null');
    expect(result.text).toBe('null');
  });

  it('is undefined', () => {
    const result = stringify(undefined);
    expect(result.type).toBe('undefined');
    expect(result.text).toBe('undefined');
  });

  it('is array', () => {
    const result = stringify([1, true, 'test']);
    expect(result.type).toBe('array');
    expect(result.text).toBe('[1,true,"test"]');
  });

  it('is object', () => {
    const result = stringify({ name: 'John', age: 42 });
    expect(result.type).toBe('object');
    expect(result.text).toBe('{\n  "name": "John",\n  "age": 42\n}');
  });

  it('is unknown', () => {
    const result = stringify(Symbol('test'));
    expect(result.type).toBe('unknown');
    expect(result.text).toBe('Symbol(test)');
  });

  describe('edge cases', () => {
    it('should handle circular references', () => {
      const circular: any = { name: 'test' };
      circular.self = circular;

      const result = stringify(circular);
      expect(result.type).toBe('object');
      expect(result.text).toBe('[Circular Reference]');
    });

    it('should handle circular references in arrays', () => {
      const circular: any = [1, 2];
      circular.push(circular);

      const result = stringify(circular);
      expect(result.type).toBe('array');
      expect(result.text).toBe('[Circular Reference]');
    });
  });
});
