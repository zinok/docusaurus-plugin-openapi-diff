import React from 'react';
import clsx from 'clsx';
import { ExternalLink } from 'lucide-react';
import { useApiComparisonConfig } from '../../../../../config';

import styles from './styles.module.css';

export type DocLinkProps = {
  readonly operationId: string;
  readonly version: string;
};

export const DocLink: React.FC<DocLinkProps> = ({ operationId, version }) => {
  const { docsUrl } = useApiComparisonConfig();
  const href = docsUrl(operationId, version);
  if (!href) return null;

  return (
    <a href={href} className={clsx(styles.wrapper)} target="_blank">
      <ExternalLink className={styles.icon} aria-hidden="true" />
      <span className={styles.version}>{version}</span>
    </a>
  );
};
