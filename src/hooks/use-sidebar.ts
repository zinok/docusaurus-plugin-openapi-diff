import { useMemo } from 'react';
import { buildSidebarItems } from '../services/sidebar';
import type { ApiDiff } from '../lib/openapi-comparison';
import { SidebarItem } from '../services/sidebar/types';

export type UseSidebarProps = {
  readonly apiDiff: ApiDiff | null;
  readonly route: string;
  readonly fromVersion: string;
  readonly toVersion: string;
};

export const useSidebar = ({
  apiDiff,
  route,
  fromVersion,
  toVersion,
}: UseSidebarProps): SidebarItem[] | undefined => {
  const sidebarItems = useMemo(() => {
    if (!fromVersion || !toVersion || fromVersion === toVersion) {
      return undefined;
    }

    return buildSidebarItems(apiDiff, {
      route,
      fromVersion,
      toVersion,
    });
  }, [apiDiff, route, fromVersion, toVersion]);

  return sidebarItems;
};
