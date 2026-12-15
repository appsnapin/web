export const SITE_URL = import.meta.env.PUBLIC_SITE_URL || 'https://snapin-web-teal.vercel.app';
export const APP_URL = import.meta.env.PUBLIC_APP_URL || 'https://snapin-app-six.vercel.app';

export function appLink(path = '/?ref=web'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${APP_URL}${clean}`;
}
