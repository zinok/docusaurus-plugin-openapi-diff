import React from 'react';
import type { Endpoint } from '../../../../../lib/openapi-comparison';
import { DocLink, DocLinkProps } from '../DocLink';

import {
  endpointGroup,
  endpointLabel,
  endpointTag,
} from '../../../../../services/ui/endpoint-presentation';

import styles from './styles.module.css';

type EndpointHeaderProps = {
  readonly endpoint: Endpoint;
  readonly docLinks?: DocLinkProps[];
};

export const EndpointHeader: React.FC<EndpointHeaderProps> = ({
  endpoint,
  docLinks = [],
}) => {
  const tagGroupName = endpointGroup(endpoint);
  const tagName = endpointTag(endpoint);

  return (
    <header className={styles.wrapper}>
      <div className={styles.tagGroup}>{tagGroupName}</div>
      <div className={styles.headerLine}>
        <h3>
          <span className={styles.headerLineTagName}>{tagName}: </span>
          <span className={styles.headerLineEndpointName}>
            {endpointLabel(endpoint)}
          </span>
        </h3>
        {docLinks.map((item, idx) => (
          <DocLink key={idx} {...item} />
        ))}
      </div>
    </header>
  );
};
