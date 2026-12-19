import React from 'react';
import clsx from 'clsx';
import { ChevronRight } from 'lucide-react';
import { ChangeType } from '../../../types';

import styles from './styles.module.css';

export type SummaryProps = {
  readonly title: string;
  readonly titleStyle?: 'uppercase' | 'monospace';
  readonly separatorStyle?: 'none' | 'visible';
  readonly badgeLabel?: string;
  readonly badgeStyle?: ChangeType;
};

export const Summary: React.FC<SummaryProps> = ({
  title,
  titleStyle = 'uppercase',
  separatorStyle = 'none',
  badgeLabel,
  badgeStyle,
}) => {
  return (
    <summary className={styles.summary}>
      <ChevronRight className={styles.chevron} aria-hidden="true" />

      <span
        className={clsx(
          styles.summaryTitle,
          styles[`summaryTitle-${titleStyle}`],
        )}
      >
        {title}
      </span>

      <span
        className={clsx(
          styles.summarySeparator,
          styles[`summarySeparator-${separatorStyle}`],
        )}
      />

      {badgeLabel && (
        <span
          className={clsx(
            styles.summaryBadge,
            styles[`summaryBadge-${badgeStyle}`],
          )}
        >
          {badgeLabel}
        </span>
      )}
    </summary>
  );
};
