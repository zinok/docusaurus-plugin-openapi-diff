import React from 'react';
import {
  ApiComparisonConfigContext,
  type ApiComparisonConfig,
} from '../config';
import { useApiComparisonContainer } from './useApiComparisonContainer';
import { ApiComparisonPage } from '../components/ApiComparisonPage';

export const ApiComparisonContainer: React.FC<{
  readonly config: ApiComparisonConfig;
}> = ({ config }) => {
  const pageProps = useApiComparisonContainer(config);
  return (
    <ApiComparisonConfigContext.Provider value={config}>
      <ApiComparisonPage {...pageProps} />
    </ApiComparisonConfigContext.Provider>
  );
};
