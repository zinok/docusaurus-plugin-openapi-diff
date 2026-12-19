import { useEffect, useRef } from 'react';
import { useHistory } from '@docusaurus/router';
import { useRouteParams, buildRoute } from '../services/routing';

type UseVersionRoutingProps = {
  readonly route: string;
  readonly fromVersion: string;
  readonly toVersion: string;
  readonly setFromVersion: (version: string) => void;
  readonly setToVersion: (version: string) => void;
  readonly handleCompare: () => void;
};

export const useVersionRouting = ({
  route,
  fromVersion,
  toVersion,
  setFromVersion,
  setToVersion,
  handleCompare,
}: UseVersionRoutingProps) => {
  const routeParams = useRouteParams();
  const history = useHistory();
  const currentComparison = useRef<string>('');

  // Set versions from URL (both individual and pair parameters)
  useEffect(() => {
    // Handle individual version parameters
    if (routeParams.fromVersion && fromVersion !== routeParams.fromVersion) {
      setFromVersion(routeParams.fromVersion);
    }
    if (routeParams.toVersion && toVersion !== routeParams.toVersion) {
      setToVersion(routeParams.toVersion);
    }
  }, [
    routeParams.fromVersion,
    routeParams.toVersion,
    fromVersion,
    toVersion,
    setFromVersion,
    setToVersion,
  ]);

  // Auto-trigger comparison when both versions are selected
  useEffect(() => {
    if (fromVersion && toVersion) {
      const comparisonKey = `${fromVersion}-${toVersion}`;
      if (currentComparison.current !== comparisonKey) {
        currentComparison.current = comparisonKey;
        handleCompare();
      }
    }
  }, [fromVersion, toVersion, handleCompare]);

  // Handle version changes by navigating to new URL
  const handleFromVersionChange = (newFromVersion: string) => {
    if (newFromVersion !== fromVersion) {
      history.push(buildRoute(route, newFromVersion, toVersion));
    } else {
      setFromVersion(newFromVersion);
    }
  };

  const handleToVersionChange = (newToVersion: string) => {
    if (newToVersion !== toVersion) {
      history.push(buildRoute(route, fromVersion, newToVersion));
    } else {
      setToVersion(newToVersion);
    }
  };

  return {
    routeParams,
    handleFromVersionChange,
    handleToVersionChange,
  };
};
