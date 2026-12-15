import { SITE_URL } from './env';

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SNAPIN',
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    sameAs: ['https://instagram.com/appsnapin'],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'surujbrh@outlook.com',
      contactType: 'customer support',
    },
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'SNAPIN',
    url: SITE_URL,
  };
}

export function faqJsonLd(items: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
