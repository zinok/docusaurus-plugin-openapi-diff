import React from 'react';
import type { Endpoint } from '../../../lib/openapi-comparison';
import { EndpointHeader } from './shared/EndpointHeader';
import { DocLinkProps } from './shared/DocLink';
import { EndpointPath } from './shared/EndpointPath';
import { endpointAnchor } from '../../../services/ui/endpoint-presentation';
import styles from './styles.module.css';

type EndpointCardProps = {
  readonly endpoint: Endpoint;
  readonly version: string;
  readonly extraDocLink?: DocLinkProps;
  readonly children?: React.ReactNode;
};

export const EndpointCard: React.FC<EndpointCardProps> = ({
  endpoint,
  version,
  extraDocLink = null,
  children = null,
}) => {
  const { operationId } = endpoint.operation;
  const docLinks: DocLinkProps[] = operationId
    ? [{ operationId, version }]
    : [];
  if (extraDocLink) {
    docLinks.unshift(extraDocLink);
  }

  return (
    <div className={styles.wrapper} id={endpointAnchor(endpoint)}>
      <EndpointHeader endpoint={endpoint} docLinks={docLinks} />
      <EndpointPath endpoint={endpoint} />
      <div className={styles.content}>{children}</div>
    </div>
  );
};
