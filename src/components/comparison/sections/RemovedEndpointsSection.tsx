import React from 'react';
import type { Endpoint } from '../../../lib/openapi-comparison';
import { EndpointCard } from '../cards/EndpointCard';
import { endpointAnchor } from '../../../services/ui/endpoint-presentation';
import { DiffSection } from './shared/DiffSection';

type RemovedEndpointsSectionProps = {
  readonly endpoints: Endpoint[];
  readonly version: string;
};

export const RemovedEndpointsSection: React.FC<
  RemovedEndpointsSectionProps
> = ({ endpoints, version }) => {
  return (
    <DiffSection type="removed">
      {endpoints.map((endpoint) => (
        <EndpointCard
          key={endpointAnchor(endpoint)}
          endpoint={endpoint}
          version={version}
        />
      ))}
    </DiffSection>
  );
};
