import clsx from 'clsx';
import type { ApiDiff, Endpoint } from '../../lib/openapi-comparison';
import { buildRoute } from '../routing';
import type { ChangeType } from '../../types';
import type {
  SidebarItem,
  SidebarItemCategory,
  SidebarItemLink,
} from './types';
import {
  endpointAnchor,
  endpointGroup,
  endpointLabel,
  endpointTag,
} from '../ui/endpoint-presentation';
import { SIDEBAR_CONFIG } from './config';
import styles from './styles.module.css';

export type SidebarBuildOptions = {
  readonly route: string;
  readonly fromVersion: string;
  readonly toVersion: string;
  readonly collapsed?: {
    readonly tagGroups?: boolean;
    readonly tags?: boolean;
  };
};

export const buildSidebarItems = (
  apiDiff: ApiDiff | null,
  options: SidebarBuildOptions,
): SidebarItem[] => {
  if (!apiDiff) {
    return [];
  }

  return [
    ...buildSectionIfNotEmpty('added', apiDiff.added, options),
    ...buildSectionIfNotEmpty(
      'modified',
      apiDiff.modified.map((m) => m.endpoint),
      options,
    ),
    ...buildSectionIfNotEmpty('removed', apiDiff.removed, options),
  ];
};

const buildSectionIfNotEmpty = (
  sectionType: ChangeType,
  endpoints: Endpoint[],
  options: SidebarBuildOptions,
): SidebarItem[] => {
  // Fast exit if empty.
  if (endpoints.length === 0) {
    return [];
  }

  // Get section config.
  const config = SIDEBAR_CONFIG[sectionType];

  return [
    {
      type: 'category' as const,
      label: config.label,
      items: buildNestedStructure(endpoints, options),
      count: endpoints.length,
      collapsed: false,
      className: clsx(styles.section, config.typeClass, {
        [styles.sectionEmpty]: endpoints.length === 0,
      }),
    },
  ];
};

const buildNestedStructure = (
  endpoints: Endpoint[],
  options: SidebarBuildOptions,
): SidebarItemCategory[] => {
  // Group endpoints by tag and group.
  const endpointsByGroup = groupEndpointsByTagAndGroup(endpoints);

  // Build nested structure.
  return Array.from(endpointsByGroup.entries()).map(
    ([tagGroupName, endpointsByTags]) =>
      buildTagGroupCategory(tagGroupName, endpointsByTags, options),
  );
};

const groupEndpointsByTagAndGroup = (
  endpoints: Endpoint[],
): Map<string, Map<string, Endpoint[]>> => {
  const endpointsMap = new Map<string, Map<string, Endpoint[]>>();

  endpoints.forEach((endpoint) => {
    const tagGroup = endpointGroup(endpoint);
    const tagName = endpointTag(endpoint);

    // Ensure group exists
    if (!endpointsMap.has(tagGroup)) {
      endpointsMap.set(tagGroup, new Map<string, Endpoint[]>());
    }

    // Ensure tag exists in group
    const groupMap = endpointsMap.get(tagGroup)!;
    if (!groupMap.has(tagName)) {
      groupMap.set(tagName, []);
    }

    groupMap.get(tagName)!.push(endpoint);
  });

  return endpointsMap;
};

const buildTagGroupCategory = (
  tagGroupName: string,
  endpointsByTags: Map<string, Endpoint[]>,
  options: SidebarBuildOptions,
): SidebarItemCategory => {
  const tagCategories = Array.from(endpointsByTags.entries()).map(
    ([tagName, endpoints]) => buildTagCategory(tagName, endpoints, options),
  );

  return {
    type: 'category',
    label: tagGroupName,
    items: tagCategories,
    collapsed: options.collapsed?.tagGroups ?? true,
  };
};

const buildTagCategory = (
  tagName: string,
  endpoints: Endpoint[],
  options: SidebarBuildOptions,
): SidebarItemCategory => {
  const endpointLinks = endpoints.map((endpoint) =>
    buildEndpointLink(endpoint, options),
  );

  return {
    type: 'category',
    label: tagName,
    items: endpointLinks,
    collapsed: options.collapsed?.tags ?? true,
  };
};

const buildEndpointLink = (
  endpoint: Endpoint,
  options: SidebarBuildOptions,
): SidebarItemLink => {
  return {
    type: 'link',
    label: endpointLabel(endpoint),
    href: buildRoute(
      options.route,
      options.fromVersion,
      options.toVersion,
      encodeURIComponent(endpointAnchor(endpoint)),
    ),
  };
};
