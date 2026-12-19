import React from 'react';
import clsx from 'clsx';
import { ChevronLeft } from 'lucide-react';
import styles from './styles.module.css';
import { stringify } from '../../../../../lib/stringify';
import { MarkdownRenderer } from '../../../MarkdownRenderer';
import { diffArraysDeep } from '../../../../../lib/array-tools/diff-arrays-deep';

export type AttributeRowProps = {
  // Attribute title (optional).
  readonly title?: string;

  // Attribute value.
  readonly value: unknown;

  // Previous attribute value (optional).
  readonly valueOld?: unknown;

  // Show old value even if it's undefined.
  readonly showOldIfUndefined?: boolean;

  // Use equal width for both values (new and old).
  readonly equalWidth?: boolean;

  // Prefer markdown if value is a string.
  readonly preferMarkdown?: boolean;

  // Show array diff if both values are arrays.
  readonly preferArrayDiff?: boolean;
};

/**
 * Attribute row component.
 *
 * Possible scenarios:
 * 1. No comparison (just a value) - renders full width.
 * 2. Comparison - value takes up to 50% of the space (even if content is bigger).
 * 3. Comparison + equal width - renders blocks same width (despite content size).
 */
export const AttributeRow: React.FC<AttributeRowProps> = ({
  title,
  value,
  valueOld,
  showOldIfUndefined = false,
  equalWidth = false,
  preferMarkdown = false,
  preferArrayDiff = false,
}) => {
  // Check if we are in comparison mode.
  const isComparisonMode = valueOld !== undefined || showOldIfUndefined;

  // Apply equal width if we are in comparison mode.
  const contentClasses = clsx(
    styles.content,

    // Flag comparison mode.
    isComparisonMode && styles.contentComparisonMode,

    // Flag equal width.
    equalWidth && styles.equalWidth,
  );

  // Init finalized attributes.
  let finalValue = value;
  let finalValueOld = valueOld;
  let titleValue = undefined;
  let titleValueOld = undefined;

  // Array diff mode.
  const isArrayDiffMode =
    preferArrayDiff && Array.isArray(value) && Array.isArray(valueOld);
  if (isArrayDiffMode) {
    // Calculate diff.
    const { added, removed } = diffArraysDeep(valueOld, value);

    // Set titles.
    titleValue = 'Added items';
    titleValueOld = 'Removed items';

    // Set finalized values.
    finalValue = added;
    finalValueOld = removed;
  }

  return (
    <div className={styles.container}>
      {title && <div className={styles.title}>{title}:</div>}
      <div className={contentClasses}>
        <ValueWrapper
          value={finalValue}
          title={titleValue}
          preferMarkdown={preferMarkdown}
          state={isComparisonMode ? 'new' : undefined}
        />

        {isComparisonMode && (
          <>
            <ArrowIcon />
            <ValueWrapper
              value={finalValueOld}
              title={titleValueOld}
              preferMarkdown={preferMarkdown}
              state="old"
            />
          </>
        )}
      </div>
    </div>
  );
};

const ArrowIcon = () => {
  return (
    <div className={styles.arrowIcon}>
      <ChevronLeft aria-hidden="true" />
    </div>
  );
};

type ValueWrapperProps = {
  readonly value: unknown;
  readonly title?: string;
  readonly preferMarkdown?: boolean;
  readonly state?: 'new' | 'old';
};

const ValueWrapper = ({
  value,
  title,
  preferMarkdown = false,
  state,
}: ValueWrapperProps) => {
  const { text, type } = stringify(value);

  const wrapperClasses = clsx(
    styles.valueWrapper,
    state === 'old' && styles.valueWrapperOld,
    state === 'new' && styles.valueWrapperNew,
  );

  const titleComponent = title ? (
    <div className={styles.valueWrapperTitle}>{title}</div>
  ) : null;

  // Special handling for markdown strings.
  if (type === 'string' && preferMarkdown) {
    return (
      <div className={wrapperClasses}>
        {titleComponent}
        <MarkdownRenderer content={text} />
      </div>
    );
  }

  // Special handling for arrays.
  if (type === 'array' && Array.isArray(value)) {
    return (
      <div className={wrapperClasses}>
        {titleComponent}
        <ValueArrayWrapper value={value} />
      </div>
    );
  }

  return (
    <div className={wrapperClasses}>
      {titleComponent}
      <ValueStringified value={text} type={type} />
    </div>
  );
};

const ValueArrayWrapper = ({ value }: { value: Array<unknown> }) => {
  if (value.length === 0) {
    return <div className={styles.valueArrayWrapper}>Empty array</div>;
  }

  return (
    <div className={styles.valueArrayWrapper}>
      {value.map((item, index) => {
        const { text, type } = stringify(item);
        return <ValueStringified key={index} type={type} value={text} />;
      })}
    </div>
  );
};

const ValueStringified = ({ value, type }: { value: string; type: string }) => {
  return (
    <div
      className={clsx(
        styles.valueStringified,
        styles[`valueStringified-${type}`],
      )}
    >
      {value}
    </div>
  );
};
