import React from 'react';
import type { ApiDiff } from '../../lib/openapi-comparison';
import type { SidebarItem } from '../../services/sidebar/types';
import { Layout, type VersionSelectorProps } from '../layout';
import { DiffViewer, type DiffViewerProps } from '../comparison/DiffViewer';
import { ErrorMessage } from '../ui/ErrorMessage';
import { useApiComparisonConfig } from '../../config';

export type ApiComparisonPageProps = {
  readonly loading: boolean;
  readonly error: string;
  readonly apiDiff: ApiDiff | null;
  readonly sidebarItems?: SidebarItem[];
  readonly versionSelectorProps: VersionSelectorProps;
  readonly diffViewerProps: DiffViewerProps | null;
};

export const ApiComparisonPage: React.FC<ApiComparisonPageProps> = ({
  loading,
  error,
  sidebarItems,
  versionSelectorProps,
  diffViewerProps,
}) => {
  const { intro } = useApiComparisonConfig();
  return (
    <Layout
      loading={loading}
      sidebarItems={sidebarItems}
      versionSelectorProps={versionSelectorProps}
    >
      {error && <ErrorMessage message={error} />}
      {diffViewerProps ? <DiffViewer {...diffViewerProps} /> : intro}
    </Layout>
  );
};
