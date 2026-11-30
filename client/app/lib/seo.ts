import type { Metadata } from 'next';
import { services } from '../components/utils/servicesConfig';

export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL || 'https://autovaldika.lt').replace(/\/$/, '');
const AUTOREPAIR_ID = `${SITE_URL}/#autorepair`;
export const SITE_NAME = 'Autovaldika';

export function buildMetadata({
  path,
  title,
  description,
  keywords,
  noindex,
  image = '/og-default.jpg',
}: {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  noindex?: boolean;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    keywords,
    robots: noindex ? 'noindex, follow' : 'index, follow',
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'lt_LT',
      type: 'website',
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export const SITE_DESCRIPTION =
  'Greitas ir patikimas automobilių servisas Vaidotuose: remontas, diagnostika, tepalų keitimas ir 3D ratų suvedimas. Skambinkite +370 618 81791';

const TELEPHONE = '+37061881791';

const areaServed = [
  { '@type': 'City', name: 'Vilnius' },
  { '@type': 'Place', name: 'Vaidotai' },
  { '@type': 'Place', name: 'Pagiriai' },
  { '@type': 'Place', name: 'Baltoji Vokė' },
  { '@type': 'Place', name: 'Trakų Vokė' },
  { '@type': 'Place', name: 'Paneriai' },
];

function absoluteUrl(path: string): string {
  return /^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`;
}

export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  '@id': AUTOREPAIR_ID,
  name: 'Autovaldika',
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  logo: `${SITE_URL}/transperent_logo.webp`,
  areaServed,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Autoserviso paslaugos',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        url: absoluteUrl(service.href),
      },
    })),
  },
  telephone: TELEPHONE,
  email: 'autovaldika@gmail.com',
  image: `${SITE_URL}/transperent_logo.webp`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jaunystės g. 11A',
    postalCode: 'LT-02236',
    addressLocality: 'Vilnius',
    addressCountry: 'LT',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  sameAs: ['https://www.facebook.com/profile.php?id=100065069947682'],
};

export function webSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: 'lt',
    publisher: { '@id': AUTOREPAIR_ID },
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
  image,
}: {
  name: string;
  description: string;
  path: string;
  image: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(path),
    image: absoluteUrl(image),
    areaServed,
    provider: { '@id': AUTOREPAIR_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
