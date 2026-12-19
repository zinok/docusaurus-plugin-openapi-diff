import React, { type ReactNode } from 'react';
import clsx from 'clsx';

import styles from './styles.module.css';

type MainContentProps = {
  readonly children: ReactNode;
};

export const MainContent: React.FC<MainContentProps> = ({ children }) => {
  return (
    <main className={styles.mainContent}>
      <div
        className={clsx(
          'container padding-top--md padding-bottom--lg',
          styles.docItemWrapper,
        )}
      >
        {children}
      </div>
    </main>
  );
};
