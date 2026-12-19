import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import { Collapsible } from '@docusaurus/theme-common';
import type { SidebarItemCategory as SidebarItemCategoryType } from '../../../../services/sidebar/types';
import { SidebarItem } from './index';

import styles from './styles.module.css';

type SidebarItemCategoryProps = {
  readonly item: SidebarItemCategoryType;
  readonly onItemClick?: (item: SidebarItemCategoryType) => void;
};

export const SidebarItemCategory: React.FC<SidebarItemCategoryProps> = ({
  item,
  onItemClick,
}) => {
  const {
    label,
    items,
    collapsed: initialCollapsed = false,
    count,
    active,
  } = item;

  const [collapsed, setCollapsed] = useState(initialCollapsed);

  const handleCategoryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setCollapsed(!collapsed);
    onItemClick?.(item);
  };

  return (
    <li
      className={clsx('menu__list-item', item.className, {
        'menu__list-item--collapsed': collapsed,
      })}
    >
      <div
        className={clsx('menu__list-item-collapsible', {
          'menu__list-item-collapsible--active': active,
        })}
      >
        <div
          className={clsx(
            'menu__link',
            'menu__link--sublist',
            'menu__link--sublist-caret',
            {
              'menu__link--active': active,
            },
            styles.menuItem,
          )}
          onClick={handleCategoryClick}
          role="button"
          aria-expanded={!collapsed}
        >
          <span className={styles.label}>{label}</span>
          {count !== undefined && (
            <span className={styles.countBadge}>{count}</span>
          )}
        </div>
      </div>

      <Collapsible lazy as="ul" className="menu__list" collapsed={collapsed}>
        {items.map((subItem, index) => (
          <SidebarItem
            key={`${subItem.label}-${index}`}
            item={subItem}
            onItemClick={onItemClick}
          />
        ))}
      </Collapsible>
    </li>
  );
};
