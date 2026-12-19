import React from 'react';
import clsx from 'clsx';
import { ChevronsUp } from 'lucide-react';
import { ThemeClassNames } from '@docusaurus/theme-common';
import type { SidebarContentProps } from '../types';
import { SidebarItem } from '../SidebarItem';

import styles from './styles.module.css';

export default function SidebarContent({
  versionSelector,
  items,
  onItemClick,
  className,
}: SidebarContentProps & { readonly className?: string }) {
  return (
    <nav className={clsx('menu thin-scrollbar', styles.menu, className)}>
      {versionSelector}

      {!items && (
        <span className={styles.inviteButton}>
          <ChevronsUp aria-hidden="true" />
        </span>
      )}

      {items && items.length > 0 && (
        <ul
          className={clsx(
            ThemeClassNames.docs.docSidebarMenu,
            'menu__list margin-top--sm',
          )}
        >
          {items.map((item, index) => (
            <SidebarItem key={index} item={item} onItemClick={onItemClick} />
          ))}
        </ul>
      )}
    </nav>
  );
}
