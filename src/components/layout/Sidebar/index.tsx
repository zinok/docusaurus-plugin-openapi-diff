import React, { type ReactNode } from 'react';
import { useWindowSize } from '@docusaurus/theme-common';
import SidebarDesktop from './SidebarDesktop';
import SidebarMobile from './SidebarMobile';
import { VersionSelector } from './VersionSelector';
import type { SidebarProps } from './types';

export default function Sidebar(props: SidebarProps): ReactNode {
  const windowSize = useWindowSize();

  // Desktop sidebar visible on hydration: need SSR rendering
  const shouldRenderSidebarDesktop =
    windowSize === 'desktop' || windowSize === 'ssr';

  // Mobile sidebar not visible on hydration: can avoid SSR rendering
  const shouldRenderSidebarMobile = windowSize === 'mobile';

  // Build version selector.
  const sidebarProps = {
    ...props,
    versionSelector: <VersionSelector {...props.versionSelectorProps} />,
  };

  return (
    <>
      {shouldRenderSidebarDesktop && <SidebarDesktop {...sidebarProps} />}
      {shouldRenderSidebarMobile && <SidebarMobile {...sidebarProps} />}
    </>
  );
}
