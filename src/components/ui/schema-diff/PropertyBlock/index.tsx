import { ChangeType } from '../../../../types';
import { CollapsibleBlock } from '../../CollapsibleBlock';
import styles from './styles.module.css';

type PropertyBlockProps = {
  readonly name: string;
  readonly changeType: ChangeType;
  readonly children: React.ReactNode;
};

export const PropertyBlock: React.FC<PropertyBlockProps> = ({
  name,
  changeType,
  children,
}) => {
  return (
    <CollapsibleBlock
      summary={{
        title: name,
        titleStyle: 'monospace',
        separatorStyle: 'visible',
        badgeLabel: changeType,
        badgeStyle: changeType,
      }}
      collapsed={true}
    >
      <div className={styles.content}>{children}</div>
    </CollapsibleBlock>
  );
};
