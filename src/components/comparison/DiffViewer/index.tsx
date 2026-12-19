import React, { useEffect } from 'react';
import { useLocation } from '@docusaurus/router';
import clsx from 'clsx';
import type { ApiDiff } from '../../../lib/openapi-comparison';
import { AddedEndpointsSection } from '../sections/AddedEndpointsSection';
import { RemovedEndpointsSection } from '../sections/RemovedEndpointsSection';
import { ModifiedEndpointsSection } from '../sections/ModifiedEndpointsSection';

import styles from './styles.module.css';

export type DiffViewerProps = {
  readonly diff: ApiDiff;
  readonly fromVersion: string;
  readonly toVersion: string;
};

type DiffViewerHeaderProps = {
  readonly fromVersion: string;
  readonly toVersion: string;
};

export const DiffViewer: React.FC<DiffViewerProps> = ({
  diff,
  fromVersion,
  toVersion,
}) => {
  const { hash } = useLocation();

  // A direct link may load before its target card has been rendered.
  useEffect(() => {
    if (!hash) return;
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    document.getElementById(id)?.scrollIntoView();
  }, [diff, hash]);

  return (
    <div className={styles.wrapper}>
      <DiffViewerHeader fromVersion={fromVersion} toVersion={toVersion} />

      <AddedEndpointsSection endpoints={diff.added} version={toVersion} />

      <ModifiedEndpointsSection
        endpoints={diff.modified}
        fromVersion={fromVersion}
        toVersion={toVersion}
      />

      <RemovedEndpointsSection endpoints={diff.removed} version={fromVersion} />
    </div>
  );
};

const DiffViewerHeader: React.FC<DiffViewerHeaderProps> = ({
  fromVersion,
  toVersion,
}) => (
  // `markdown`: the title styles of the docs pages
  <header className={clsx('markdown', styles.header)}>
    <h1>
      API version comparison:{' '}
      <span className={styles.titleVersions}>
        {fromVersion} → {toVersion}
      </span>
    </h1>
  </header>
);
