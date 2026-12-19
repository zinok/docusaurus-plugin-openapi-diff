import { createContext, useContext, type ReactNode } from 'react';
import type { ComparisonPolicy } from './services/comparison';
import type { VersionInfo } from './services/sidebar/types';

export type ApiComparisonConfig = {
  readonly versions: readonly VersionInfo[];
  readonly route: string;
  readonly specUrl: (version: string) => string;
  readonly docsUrl: (operationId: string, version: string) => string | null;
  readonly policy?: ComparisonPolicy;
  readonly title: string;
  readonly parameterAttributes?: readonly string[];
  readonly operationIdLabel?: string;
  readonly description?: string;
  readonly intro?: ReactNode;
  readonly className?: string;
};

export const ApiComparisonConfigContext =
  createContext<ApiComparisonConfig | null>(null);

export function useApiComparisonConfig(): ApiComparisonConfig {
  const config = useContext(ApiComparisonConfigContext);
  if (!config) {
    throw new Error(
      'ApiComparisonContainer requires an API comparison configuration.',
    );
  }
  return config;
}
