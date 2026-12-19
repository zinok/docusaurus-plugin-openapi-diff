import { useState, useCallback } from 'react';
import type { ApiDiff } from '../lib/openapi-comparison';
import { compareVersions } from '../services/comparison';
import type { ApiComparisonConfig } from '../config';

export const useApiComparison = (config: ApiComparisonConfig) => {
  const [fromVersion, setFromVersion] = useState<string>('');
  const [toVersion, setToVersion] = useState<string>('');
  const [apiDiff, setApiDiff] = useState<ApiDiff | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleCompare = useCallback(async () => {
    setLoading(true);
    setError('');

    const { data, error } = await compareVersions(
      fromVersion,
      toVersion,
      config,
    );

    if (data) {
      setApiDiff(data);
    } else {
      setApiDiff(null);
      setError(error);
    }

    setLoading(false);
  }, [fromVersion, toVersion, config]);

  return {
    fromVersion,
    setFromVersion,
    toVersion,
    setToVersion,
    apiDiff,
    loading,
    error,
    handleCompare,
  };
};
