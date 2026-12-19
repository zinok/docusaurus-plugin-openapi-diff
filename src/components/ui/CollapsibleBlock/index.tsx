import React from 'react';
import Details from '@theme/Details';
import { Summary, SummaryProps } from './Summary';

import styles from './styles.module.css';

type CollapsibleBlockProps = {
  readonly summary: SummaryProps;
  readonly children: React.ReactNode;
  readonly collapsed?: boolean;
};

export const CollapsibleBlock: React.FC<CollapsibleBlockProps> = ({
  summary,
  children,
  collapsed = true,
}) => {
  return (
    <Details
      summary={<Summary {...summary} />}
      className={styles.container}
      open={!collapsed}
    >
      {children}
    </Details>
  );
};
