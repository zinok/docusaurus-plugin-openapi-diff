import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import type { SidebarItemLink as SidebarItemLinkType } from '../../../../services/sidebar/types';

import styles from './styles.module.css';

type SidebarItemLinkProps = {
  readonly item: SidebarItemLinkType;
  readonly onItemClick?: (item: SidebarItemLinkType) => void;
};

export const SidebarItemLink: React.FC<SidebarItemLinkProps> = ({
  item,
  onItemClick,
}) => {
  const { label, href, active } = item;

  return (
    <li className="menu__list-item">
      <Link
        className={clsx(
          'menu__link',
          {
            'menu__link--active': active,
          },
          styles.menuItem,
        )}
        to={href}
        onClick={() => onItemClick?.(item)}
      >
        <span className={styles.label}>{label}</span>
      </Link>
    </li>
  );
};
