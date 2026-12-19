import React from 'react';
import type { SidebarItem as SidebarItemType } from '../../../../services/sidebar/types';
import { SidebarItemLink } from './SidebarItemLink';
import { SidebarItemCategory } from './SidebarItemCategory';

type SidebarItemProps = {
  readonly item: SidebarItemType;
  readonly onItemClick?: (item: SidebarItemType) => void;
};

export const SidebarItem: React.FC<SidebarItemProps> = ({
  item,
  onItemClick,
}) => {
  switch (item.type) {
    case 'category':
      return <SidebarItemCategory item={item} onItemClick={onItemClick} />;
    case 'link':
      return <SidebarItemLink item={item} onItemClick={onItemClick} />;
  }
};
