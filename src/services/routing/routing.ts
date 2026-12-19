import { useLocation } from '@docusaurus/router';

type RouteParams = {
  readonly fromVersion?: string;
  readonly toVersion?: string;
};

const parseRoute = (search: string): RouteParams => {
  const params = new URLSearchParams(search);
  const fromVersion = params.get('from') || undefined;
  const toVersion = params.get('to') || undefined;

  return {
    fromVersion,
    toVersion,
  };
};

export const buildRoute = (
  route: string,
  fromVersion: string,
  toVersion: string,
  anchor?: string,
): string => {
  const params = new URLSearchParams();
  params.set('from', fromVersion);
  params.set('to', toVersion);
  const baseUrl = `${route}?${params.toString()}`;
  return anchor ? `${baseUrl}#${anchor}` : baseUrl;
};

export const useRouteParams = (): RouteParams => {
  const location = useLocation();
  return parseRoute(location.search);
};
