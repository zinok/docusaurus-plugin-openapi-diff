import React from 'react';
import type { ModifiedEndpoint } from '../../../lib/openapi-comparison';
import { Changes } from '../../../lib/deep-compare';
import { CollapsibleBlock } from '../../ui/CollapsibleBlock';
import { SchemaDiff } from '../../ui/schema-diff';
import { EndpointCard } from './EndpointCard';
import { ChangeBlockDeprecated } from '../changes/ChangeBlockDeprecated';
import { ChangeBlockDescription } from '../changes/ChangeBlockDescription';
import { ChangeBlockParameters } from '../changes/ChangeBlockParameters';
import { ChangeBlockRequestBody } from '../changes/ChangeBlockRequestBody';
import { ChangeBlockResponses } from '../changes/ChangeBlockResponses';

type ModifiedEndpointCardProps = {
  readonly modifiedEndpoint: ModifiedEndpoint;
  readonly fromVersion: string;
  readonly toVersion: string;
};

const CATEGORY_CONFIG = [
  { category: 'deprecated', component: ChangeBlockDeprecated },
  { category: 'description', component: ChangeBlockDescription },
  { category: 'parameters', component: ChangeBlockParameters },
  { category: 'requestBody', component: ChangeBlockRequestBody },
  { category: 'responses', component: ChangeBlockResponses },
] as const;

export const ModifiedEndpointCard: React.FC<ModifiedEndpointCardProps> = ({
  modifiedEndpoint: { endpoint, previousOperationId, changes },
  fromVersion,
  toVersion,
}) => {
  const oldOperationId =
    previousOperationId === undefined
      ? endpoint.operation.operationId
      : previousOperationId;
  const otherChanges = Object.values(changes).filter(
    ({ key }) => !CATEGORY_CONFIG.some(({ category }) => category === key),
  );
  return (
    <EndpointCard
      endpoint={endpoint}
      version={toVersion}
      extraDocLink={
        oldOperationId
          ? { operationId: oldOperationId, version: fromVersion }
          : undefined
      }
    >
      {CATEGORY_CONFIG.filter(({ category }) => category in changes).map(
        ({ category, component: Block }) => {
          const { key, ...rest } = changes[category]; // remove `key`
          return <Block key={category} {...rest} />;
        },
      )}
      {otherChanges.map((change) => (
        <CollapsibleBlock
          key={change.key}
          summary={{ title: `Change: ${change.key}` }}
        >
          <SchemaDiff changes={new Changes([change])} />
        </CollapsibleBlock>
      ))}
    </EndpointCard>
  );
};
