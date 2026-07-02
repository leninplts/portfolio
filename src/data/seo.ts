import { site } from './site';

const mainNavigation = [
  { name: 'Inicio', path: '/' },
  { name: 'Servicios', path: '/servicios/' },
  { name: 'Portafolio', path: '/portafolio/' },
  { name: 'Contacto', path: '/contacto/' },
];

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, site.url).toString(),
    })),
  };
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  alternateName: site.alternateName,
  url: `${site.url}/`,
  logo: `${site.url}${site.favicon}`,
  image: `${site.url}${site.ogImage}`,
  email: `mailto:${site.email}`,
  telephone: site.phoneHref,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.region,
    addressCountry: site.country,
  },
  areaServed: [
    { '@type': 'City', name: 'Puno' },
    { '@type': 'Country', name: 'Perú' },
    { '@type': 'Place', name: 'Latinoamérica' },
  ],
  knowsAbout: site.keywords,
  sameAs: [],
};

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${site.url}/#localbusiness`,
  name: site.name,
  image: `${site.url}${site.ogImage}`,
  url: `${site.url}/`,
  telephone: site.phoneHref,
  email: site.email,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.region,
    addressCountry: site.country,
  },
  areaServed: [
    { '@type': 'City', name: 'Puno' },
    { '@type': 'Country', name: 'Perú' },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '18:00',
  },
  makesOffer: [
    'Diseño web',
    'Desarrollo web',
    'UI/UX Design',
    'SEO & Marketing',
    'Apps móviles',
    'Mantenimiento web',
  ].map((name) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name,
      areaServed: 'Perú',
      provider: { '@id': `${site.url}/#organization` },
    },
  })),
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  alternateName: site.alternateName,
  url: `${site.url}/`,
  inLanguage: 'es-PE',
  publisher: { '@id': `${site.url}/#organization` },
};

export const siteNavigationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${site.url}/#site-navigation`,
  name: 'Navegación principal de LyR SAC',
  itemListElement: mainNavigation.map((item, index) => ({
    '@type': 'SiteNavigationElement',
    position: index + 1,
    name: item.name,
    url: new URL(item.path, site.url).toString(),
  })),
};
