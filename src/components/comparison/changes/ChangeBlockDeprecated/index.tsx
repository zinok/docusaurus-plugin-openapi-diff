import React from 'react';
import clsx from 'clsx';

import { CollapsibleBlock } from '../../../ui/CollapsibleBlock';
import { UnifiedChangeBlockProps } from '../types';

import styles from './styles.module.css';

enum DeprecationStatus {
  Deprecated = 'deprecated',
  Restored = 'restored',
  NoChange = 'noChange',
}

// Map status to text
const STATUS_MAP: Record<DeprecationStatus, string> = {
  [DeprecationStatus.Deprecated]: 'Endpoint has been deprecated',
  [DeprecationStatus.Restored]: 'Endpoint is no longer deprecated',
  [DeprecationStatus.NoChange]: 'No deprecation change detected',
};

export const ChangeBlockDeprecated: React.FC<UnifiedChangeBlockProps> = ({
  before,
  after,
}) => {
  // Determine deprecation status
  let status: DeprecationStatus = DeprecationStatus.NoChange;
  if (!before && after) {
    status = DeprecationStatus.Deprecated;
  } else if (before && !after) {
    status = DeprecationStatus.Restored;
  }

  return (
    <CollapsibleBlock
      summary={{ title: 'Change: deprecation' }}
      collapsed={false}
    >
      <div className={clsx(styles.panel, styles[`status-${status}`])}>
        {STATUS_MAP[status]}
      </div>
    </CollapsibleBlock>
  );
};
