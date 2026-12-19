import type { ReactNode } from 'react';
import type { SidebarItem } from '../../../services/sidebar/types';
import type { VersionSelectorProps } from './VersionSelector';

// Used by the parent Sidebar component
export type SidebarProps = {
  readonly versionSelectorProps: VersionSelectorProps;
  readonly loading?: boolean;
  readonly items?: SidebarItem[];
  readonly onItemClick?: (item: SidebarItem) => void;
};

// Used by child components (SidebarDesktop, SidebarMobile, SidebarContent)
// after Sidebar transforms the props
export type SidebarContentProps = {
  readonly versionSelector: ReactNode;
  readonly loading?: boolean;
  readonly items?: SidebarItem[];
  readonly onItemClick?: (item: SidebarItem) => void;
};
