import React from 'react';
import { CollapsibleBlock } from '../../../ui/CollapsibleBlock';
import { ContentDiff } from '../ContentDiff';
import { changeLabel, expandChange } from '../content-diff';
import type { UnifiedChangeBlockProps } from '../types';

export const ChangeBlockResponses: React.FC<UnifiedChangeBlockProps> = (
  change,
) => (
  <>
    {expandChange(change).map(({ key, ...response }) => (
      <CollapsibleBlock
        key={key}
        summary={{ title: `${changeLabel(response)}: response code ${key}` }}
      >
        <ContentDiff {...response} />
      </CollapsibleBlock>
    ))}
  </>
);
