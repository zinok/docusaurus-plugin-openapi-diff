import React from 'react';
import type { Endpoint } from '../../../lib/openapi-comparison';
import { EndpointCard } from '../cards/EndpointCard';
import { endpointAnchor } from '../../../services/ui/endpoint-presentation';
import { DiffSection } from './shared/DiffSection';

type AddedEndpointsSectionProps = {
  readonly endpoints: Endpoint[];
  readonly version: string;
};

export const AddedEndpointsSection: React.FC<AddedEndpointsSectionProps> = ({
  endpoints,
  version,
}) => {
  return (
    <DiffSection type="added">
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
