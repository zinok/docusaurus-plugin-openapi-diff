import type { ApiDiff } from '../../lib/openapi-comparison';

import type { ComparisonPolicy } from './comparison-policy';
import { fetchSpecification } from './fetch-specification';
import { generateApiDiff } from './generate-api-diff';

type ComparisonResult =
  { data: ApiDiff; error?: never } | { data?: never; error: string };

export const compareVersions = async (
  fromVersion: string,
  toVersion: string,
  {
    specUrl,
    policy,
  }: {
    specUrl: (version: string) => string;
    policy?: ComparisonPolicy;
  },
): Promise<ComparisonResult> => {
  // Input validation
  if (!fromVersion || !toVersion) {
    return { error: 'Please select both "From" and "To" versions.' };
  }
  if (fromVersion === toVersion) {
    return { error: 'Please select different versions to compare.' };
  }

  // Fetch and compare specifications.
  try {
    const [fromSpec, toSpec] = await Promise.all([
      fetchSpecification(fromVersion, specUrl),
      fetchSpecification(toVersion, specUrl),
    ]);
    if (!fromSpec || !toSpec) {
      return { error: 'Failed to load API specifications.' };
    }

    // Generate diff.
    const diff = generateApiDiff(fromSpec, toSpec, policy);

    return { data: diff };
  } catch (error) {
    console.error('Error', error);
    return { error: 'An error occurred while loading the specifications.' };
  }
};
