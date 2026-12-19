import { useMemo } from 'react';
import type { ApiComparisonConfig } from '../config';
import { useApiComparison } from '../hooks/use-api-comparison';
import { useVersionRouting } from '../hooks/use-versions-routing';
import { useSidebar } from '../hooks/use-sidebar';
import type { ApiComparisonPageProps } from '../components/ApiComparisonPage';

export const useApiComparisonContainer = (
  config: ApiComparisonConfig,
): ApiComparisonPageProps => {
  // Business logic hooks
  const {
    fromVersion,
    setFromVersion,
    toVersion,
    setToVersion,
    apiDiff,
    loading,
    error,
    handleCompare,
  } = useApiComparison(config);

  const { handleFromVersionChange, handleToVersionChange } = useVersionRouting({
    fromVersion,
    toVersion,
    setFromVersion,
    setToVersion,
    handleCompare,
    route: config.route,
  });

  const sidebarItems = useSidebar({
    apiDiff,
    fromVersion,
    toVersion,
    route: config.route,
  });

  // Memoized props object for the pure component
  return useMemo(
    () => ({
      loading,
      error,
      apiDiff,
      sidebarItems,
      versionSelectorProps: {
        fromVersion,
        toVersion,
        availableVersions: config.versions,
        onFromVersionChange: handleFromVersionChange,
        onToVersionChange: handleToVersionChange,
      },
      diffViewerProps: apiDiff
        ? {
            diff: apiDiff,
            fromVersion,
            toVersion,
          }
        : null,
    }),
    [
      loading,
      error,
      apiDiff,
      sidebarItems,
      config.versions,
      fromVersion,
      toVersion,
      handleFromVersionChange,
      handleToVersionChange,
    ],
  );
};
