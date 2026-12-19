export type PathItem = string | number;

export type ArrayKeyFunction = (
  path: PathItem[],
  value: any,
  index: number,
) => PathItem;

export type Change = {
  key: PathItem;
  before?: any;
  after?: any;
  diff?: Changes;
};

export type ChangeType = 'added' | 'modified' | 'removed';

export const getChangeType = (change: Change): ChangeType => {
  if (change.before === undefined && change.after !== undefined) {
    return 'added';
  }
  if (change.before !== undefined && change.after !== undefined) {
    return 'modified';
  }
  if (change.before !== undefined && change.after === undefined) {
    return 'removed';
  }
  throw new Error('Invalid change type');
};

export class Changes extends Array<Change> {
  constructor(items: Change[] = []) {
    super(...Array.from(items));
    Object.setPrototypeOf(this, Changes.prototype);
  }

  added(): Changes {
    return this.filter(
      (v) => v.before === undefined && v.after !== undefined,
    ) as Changes;
  }

  modified(): Changes {
    return this.filter(
      (v) => v.before !== undefined && v.after !== undefined,
    ) as Changes;
  }

  removed(): Changes {
    return this.filter(
      (v) => v.before !== undefined && v.after === undefined,
    ) as Changes;
  }
}
