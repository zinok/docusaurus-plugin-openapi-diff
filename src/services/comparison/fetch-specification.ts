import * as yaml from 'js-yaml';
import type { OpenAPIV3_1 } from 'openapi-types';

export const fetchSpecification = async (
  version: string,
  specUrl: (version: string) => string,
): Promise<OpenAPIV3_1.Document | null> => {
  try {
    const response = await fetch(specUrl(version));
    if (!response.ok) {
      throw new Error(`Failed to fetch spec for version ${version}`);
    }
    const yamlText = await response.text();
    const spec = yaml.load(yamlText) as OpenAPIV3_1.Document;
    return spec;
  } catch (err) {
    console.error(`Error fetching spec for version ${version}:`, err);
    return null;
  }
};
