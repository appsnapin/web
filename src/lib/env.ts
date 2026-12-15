export const SITE_URL = import.meta.env.PUBLIC_SITE_URL || 'https://snapin.fun';
export const APP_URL = import.meta.env.PUBLIC_APP_URL || 'https://try.snapin.fun';

export function appLink(path = '/?ref=web'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${APP_URL}${clean}`;
}
