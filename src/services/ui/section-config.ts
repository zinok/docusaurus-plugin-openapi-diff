import type { ChangeType } from '../../types';

export type SectionStyleClass =
  'sectionAdded' | 'sectionModified' | 'sectionRemoved';

export type SectionConfig = {
  readonly type: ChangeType;
  readonly title: string;
  readonly noChangesMessage: string;
  readonly styleClass: SectionStyleClass;
};

export const SECTION_CONFIGS: Record<ChangeType, SectionConfig> = {
  added: {
    type: 'added',
    title: 'New endpoints',
    noChangesMessage: 'No new endpoints detected.',
    styleClass: 'sectionAdded',
  },
  modified: {
    type: 'modified',
    title: 'Modified endpoints',
    noChangesMessage: 'No modified endpoints detected.',
    styleClass: 'sectionModified',
  },
  removed: {
    type: 'removed',
    title: 'Removed endpoints',
    noChangesMessage: 'No removed endpoints detected.',
    styleClass: 'sectionRemoved',
  },
};

export const getSectionConfig = (type: ChangeType): SectionConfig => {
  return SECTION_CONFIGS[type];
};
