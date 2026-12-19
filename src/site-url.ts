export function resolveSiteUrl(baseUrl: string, url: string): string {
  if (/^(?:https?:)?\/\//i.test(url)) {
    return url;
  }

  const sitePath = `/${url.replace(/^\//, '')}`;
  const pathname = sitePath.split(/[?#]/, 1)[0];
  return pathname === baseUrl.slice(0, -1) || pathname.startsWith(baseUrl)
    ? sitePath
    : `${baseUrl}${sitePath.slice(1)}`;
}
