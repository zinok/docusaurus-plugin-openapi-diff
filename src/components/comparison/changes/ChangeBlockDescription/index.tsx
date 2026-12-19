import React from 'react';

import { CollapsibleBlock } from '../../../ui/CollapsibleBlock';
import { AttributeRow } from '../../../ui/schema-diff/Attributes/AttributeRow';
import { UnifiedChangeBlockProps } from '../types';

export const ChangeBlockDescription: React.FC<UnifiedChangeBlockProps> = ({
  before,
  after,
}) => {
  return (
    <CollapsibleBlock summary={{ title: 'Change: description' }}>
      <AttributeRow
        value={!!after ? after : 'N/A'}
        valueOld={!!before ? before : 'N/A'}
        equalWidth={true}
        preferMarkdown={true}
      />
    </CollapsibleBlock>
  );
};
