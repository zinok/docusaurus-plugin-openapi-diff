import React from 'react';
import clsx from 'clsx';
import { getSectionConfig } from '../../../../services/ui';
import type { ChangeType } from '../../../../types';
import { NoChangesMessage } from './NoChangesMessage';

import styles from './styles.module.css';

type DiffSectionProps = {
  readonly type: ChangeType;
  readonly children?: React.ReactNode[];
};

export const DiffSection: React.FC<DiffSectionProps> = ({ type, children }) => {
  const config = getSectionConfig(type);
  const count = React.Children.count(children);

  return (
    <section className={clsx(styles.section, styles[config.styleClass])}>
      <header>
        <h2>{config.title}</h2>
        <span className={styles.count}>{count}</span>
      </header>
      <main>
        {count > 0 ? (
          children
        ) : (
          <NoChangesMessage message={config.noChangesMessage} />
        )}
      </main>
    </section>
  );
};
