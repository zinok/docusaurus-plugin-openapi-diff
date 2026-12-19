import React from 'react';
import type { ModifiedEndpoint } from '../../../lib/openapi-comparison';
import { ModifiedEndpointCard } from '../cards/ModifiedEndpointCard';
import { endpointAnchor } from '../../../services/ui/endpoint-presentation';
import { DiffSection } from './shared/DiffSection';

type ModifiedEndpointsSectionProps = {
  readonly endpoints: ModifiedEndpoint[];
  readonly fromVersion: string;
  readonly toVersion: string;
};

export const ModifiedEndpointsSection: React.FC<
  ModifiedEndpointsSectionProps
> = ({ endpoints, fromVersion, toVersion }) => {
  return (
    <DiffSection type="modified">
      {endpoints.map((item) => (
        <ModifiedEndpointCard
          key={endpointAnchor(item.endpoint)}
          modifiedEndpoint={item}
          fromVersion={fromVersion}
          toVersion={toVersion}
        />
      ))}
    </DiffSection>
  );
};
