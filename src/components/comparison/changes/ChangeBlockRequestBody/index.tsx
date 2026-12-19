import React from 'react';
import { CollapsibleBlock } from '../../../ui/CollapsibleBlock';
import { ContentDiff } from '../ContentDiff';
import { changeLabel } from '../content-diff';
import type { UnifiedChangeBlockProps } from '../types';

export const ChangeBlockRequestBody: React.FC<UnifiedChangeBlockProps> = (
  change,
) => (
  <CollapsibleBlock summary={{ title: `${changeLabel(change)}: Request body` }}>
    <ContentDiff {...change} />
  </CollapsibleBlock>
);
