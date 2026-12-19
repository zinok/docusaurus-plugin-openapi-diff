import React from 'react';
import clsx from 'clsx';
import { ThemeClassNames } from '@docusaurus/theme-common';
import type { SidebarContentProps } from '../types';
import SidebarContent from '../SidebarContent';

import styles from './styles.module.css';

export default function SidebarDesktop(props: SidebarContentProps) {
  return (
    <aside
      className={clsx(
        ThemeClassNames.docs.docSidebarContainer,
        styles.container,
      )}
    >
      <div className={styles.viewport}>
        {props.loading && (
          <div className={styles.loadingOverlay}>
            <div className={styles.loadingText}>Loading...</div>
          </div>
        )}

        <div className={styles.sidebar}>
          <SidebarContent {...props} />
        </div>
      </div>
    </aside>
  );
}
