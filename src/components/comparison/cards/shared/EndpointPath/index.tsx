import React from 'react';
import clsx from 'clsx';
import { useApiComparisonConfig } from '../../../../../config';
import type { Endpoint } from '../../../../../lib/openapi-comparison';

import styles from './styles.module.css';

type EndpointPathProps = {
  readonly endpoint: Endpoint;
};

export const EndpointPath: React.FC<EndpointPathProps> = ({ endpoint }) => {
  const { operationIdLabel = 'Operation ID' } = useApiComparisonConfig();
  return (
    <pre className={styles.wrapper}>
      <div className={styles.pathLine}>
        <span
          className={clsx(
            'badge',
            styles.methodBadge,
            styles[`methodBadge-${endpoint.method}`],
          )}
        >
          {endpoint.method}
        </span>
        <code>{endpoint.path}</code>
      </div>
      {endpoint.operation.operationId && (
        <div className={styles.pathLine}>
          <span
            className={clsx(
              'badge',
              styles.methodBadge,
              styles.operationIdBadge,
            )}
          >
            {operationIdLabel}
          </span>
          <code>{endpoint.operation.operationId}</code>
        </div>
      )}
    </pre>
  );
};
