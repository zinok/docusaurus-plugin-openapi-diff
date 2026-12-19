// =============================================================================
// API Types
// =============================================================================

// Version information shown in the selector.
export type VersionInfo = {
  readonly version: string;
  readonly label: string;
};

// =============================================================================
// UI Types
// =============================================================================

// Base type for sidebar items
type SidebarItemBase = {
  readonly label: string;
  readonly active?: boolean;
};

// Link item in the sidebar
export type SidebarItemLink = SidebarItemBase & {
  readonly type: 'link';
  readonly href: string;
};

// Category item in the sidebar
export type SidebarItemCategory = SidebarItemBase & {
  readonly type: 'category';
  readonly items: SidebarItem[];
  readonly collapsed?: boolean;
  readonly count?: number;
  readonly className?: string;
};

// Union type for all sidebar items
export type SidebarItem = SidebarItemLink | SidebarItemCategory;
