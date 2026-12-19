import type { ChangeType } from '../../types';
import styles from './styles.module.css';

type SidebarConfig = {
  readonly label: string;
  readonly typeClass: string;
};

export const SIDEBAR_CONFIG: Record<ChangeType, SidebarConfig> = {
  added: {
    label: 'New endpoints',
    typeClass: styles.sectionAdded,
  },
  modified: {
    label: 'Modified endpoints',
    typeClass: styles.sectionModified,
  },
  removed: {
    label: 'Removed endpoints',
    typeClass: styles.sectionRemoved,
  },
};
