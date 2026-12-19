import type { OpenAPI, OpenAPIV3 } from 'openapi-types';
import type { Endpoint } from './types';
import { createReferenceResolver } from './resolve-references';
import { isNamedParameter, parameterIdentity } from './parameter-identity';

const HTTP_METHODS = [
  'get',
  'post',
  'put',
  'delete',
  'patch',
  'head',
  'options',
  'trace',
] as const;

export const extractOperations = (spec: OpenAPI.Document): Endpoint[] => {
  const endpoints: Endpoint[] = [];
  const paths = spec.paths || {};
  const resolve = createReferenceResolver(spec);

  // Prepare tags map.
  const tagsMap = new Map<string, OpenAPIV3.TagObject>();
  spec.tags?.forEach((tag) => {
    tagsMap.set(tag.name, tag);
  });

  // Prepare categories map.
  const tagGroupsMap = new Map<string, string>();
  spec['x-tagGroups']?.forEach((group) => {
    group.tags.forEach((tag) => {
      tagGroupsMap.set(tag, group.name);
    });
  });

  Object.entries(paths).forEach(([path, pathItem]) => {
    // Check for safety if the pathItem is not defined.
    if (!pathItem) {
      return;
    }

    const inherited = resolve(pathItem.parameters ?? []);
    HTTP_METHODS.forEach((method) => {
      // Check for safety if the method is not defined.
      const source = pathItem[method];
      if (!source) {
        return;
      }

      // Get tag object.
      const tagName = source.tags?.[0];
      const tag = tagName
        ? (tagsMap.get(tagName) ?? { name: tagName })
        : undefined;
      const operation = resolve(source) as Endpoint['operation'];
      if (inherited.length) {
        const parameters = new Map<
          string | number,
          NonNullable<typeof operation.parameters>[number]
        >();
        [...inherited, ...(operation.parameters ?? [])].forEach(
          (parameter, index) => {
            parameters.set(
              isNamedParameter(parameter)
                ? parameterIdentity(parameter)
                : index,
              parameter,
            );
          },
        );
        operation.parameters = Array.from(parameters.values());
      }

      // Add endpoint to the list.
      endpoints.push({
        path,
        method: method as OpenAPIV3.HttpMethods, // HTTP_METHODS already contains lowercase methods
        operation,
        tag,
        tagGroup: tagGroupsMap.get(tag?.name),
      });
    });
  });

  return endpoints;
};
