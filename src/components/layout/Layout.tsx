import React, { type ReactNode } from 'react';
import clsx from 'clsx';
import { useApiComparisonConfig } from '../../config';
import ThemeLayout from '@theme/Layout';
import BackToTopButton from '@theme/BackToTopButton';
import Sidebar from './Sidebar';
import { MainContent } from './MainContent';
import type { VersionSelectorProps } from './Sidebar/VersionSelector';
import type { SidebarItem } from '../../services/sidebar/types';

import styles from './styles.module.css';

type LayoutProps = {
  readonly versionSelectorProps: VersionSelectorProps;
  readonly loading?: boolean;
  readonly sidebarItems?: SidebarItem[];
  readonly children: ReactNode;
};

export const Layout: React.FC<LayoutProps> = ({
  children,
  versionSelectorProps,
  loading = false,
  sidebarItems,
}) => {
  const { title, description, className } = useApiComparisonConfig();
  return (
    <ThemeLayout title={title} description={description}>
      <div className={clsx(styles.layoutWrapper, className)}>
        <BackToTopButton />
        <div className={styles.layoutRoot}>
          <Sidebar
            versionSelectorProps={versionSelectorProps}
            loading={loading}
            items={sidebarItems}
          />
          <MainContent>{children}</MainContent>
        </div>
      </div>
    </ThemeLayout>
  );
};
