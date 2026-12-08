/**
 * Head markup shared by every generated page: title, description, canonical,
 * Open Graph, Twitter card and JSON-LD.
 */
import { SITE } from '../data/tools.js';
import { canonical } from '../data/site-paths.js';

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function jsonLdScript(data) {
  const json = JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">\n${json}\n</script>`;
}

export function buildHead({
  title,
  description,
  canonicalUrl = null,
  ogType = 'website',
  jsonLd = [],
  robots = null,
}) {
  const socialImage = canonical(SITE.url, 'images/everydaytools-og-image-1200x630.png');
  const tags = [
    `<title>${escapeAttr(title)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}">`,
    robots ? `<meta name="robots" content="${escapeAttr(robots)}">` : '',
    canonicalUrl ? `<link rel="canonical" href="${escapeAttr(canonicalUrl)}">` : '',
    `<meta property="og:type" content="${escapeAttr(ogType)}">`,
    `<meta property="og:site_name" content="${escapeAttr(SITE.name)}">`,
    `<meta property="og:title" content="${escapeAttr(title)}">`,
    `<meta property="og:description" content="${escapeAttr(description)}">`,
    canonicalUrl ? `<meta property="og:url" content="${escapeAttr(canonicalUrl)}">` : '',
    `<meta property="og:image" content="${escapeAttr(socialImage)}">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${escapeAttr(`${SITE.name}: ${SITE.tagline}`)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeAttr(title)}">`,
    `<meta name="twitter:description" content="${escapeAttr(description)}">`,
    `<meta name="twitter:image" content="${escapeAttr(socialImage)}">`,
  ].filter(Boolean);

  const scripts = jsonLd.map((entry) => jsonLdScript(entry));
  return [...tags, ...scripts].join('\n    ');
}

const siteRoot = () => `${SITE.url.replace(/\/+$/, '')}/`;

export function websiteSchema(site = SITE) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: siteRoot(),
    description: site.description,
    inLanguage: 'en',
    publisher: { '@type': 'Organization', name: site.name, url: siteRoot() },
  };
}

export function organizationSchema(site = SITE) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: siteRoot(),
    description: site.description,
    logo: canonical(site.url, 'favicon.svg'),
  };
}

export function webApplicationSchema({ site = SITE, tool, pageUrl }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: 'Calculator',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    url: pageUrl,
    description: tool.metaDescription,
    inLanguage: 'en',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: site.name, url: siteRoot() },
    isPartOf: { '@type': 'WebSite', name: site.name, url: siteRoot() },
  };
}

export function faqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function breadcrumbSchema({ site = SITE, items }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
