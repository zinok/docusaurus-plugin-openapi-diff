import React from 'react';
import { NavbarSecondaryMenuFiller } from '@docusaurus/theme-common';
import { useNavbarMobileSidebar } from '@docusaurus/theme-common/internal';
import type { SidebarContentProps } from '../types';
import SidebarContent from '../SidebarContent';
import { useApiComparisonConfig } from '../../../../config';

function SidebarMobileSecondaryMenu(
  props: SidebarContentProps & { readonly className?: string },
) {
  const mobileSidebar = useNavbarMobileSidebar();

  return (
    <SidebarContent
      {...props}
      onItemClick={(item) => {
        if (item.type === 'link') {
          mobileSidebar.toggle();
        }
      }}
    />
  );
}

export default function SidebarMobile(props: SidebarContentProps) {
  const { className } = useApiComparisonConfig();
  return (
    <NavbarSecondaryMenuFiller
      component={SidebarMobileSecondaryMenu}
      props={{ ...props, className }}
    />
  );
}
