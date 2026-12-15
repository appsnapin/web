import { SITE_URL } from './env';

export interface SeoProps {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
}

export function buildCanonical(path = '/'): string {
  const clean = path === '/' ? '/' : path.replace(/\/+$/, '');
  return `${SITE_URL}${clean}`;
}
