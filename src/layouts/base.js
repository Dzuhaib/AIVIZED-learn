'use strict';

const site = require('../../config/site');
const { escapeHtml, absoluteUrl } = require('../lib/helpers');
const { nav, footer, mobileDock, waFloat } = require('../lib/chrome');
const { bundlePopup } = require('../lib/ui');

const DEFAULT_OG_IMAGE = '/images/og-cover.png';

function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'EducationalOrganization'],
    '@id': `${site.siteUrl}/#organization`,
    name: site.brand,
    alternateName: 'AIVIZED',
    url: site.siteUrl,
    logo: absoluteUrl('/images/aivized-icon.png'),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    email: site.email,
    telephone: `+${site.whatsappNumber}`,
    description: site.tagline,
    sameAs: site.socials.map((s) => s.href),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: site.email,
      telephone: `+${site.whatsappNumber}`,
      availableLanguage: 'English'
    }
  };
}

function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.siteUrl}/#website`,
    name: site.brand,
    url: site.siteUrl,
    publisher: { '@id': `${site.siteUrl}/#organization` }
  };
}

function renderPage({
  path,
  title,
  description,
  body,
  jsonLd = [],
  image = DEFAULT_OG_IMAGE,
  ogType = 'website',
  noIndex = false
}) {
  const canonical = absoluteUrl(path);
  const ogImage = absoluteUrl(image);
  const schemas = [organizationSchema(), websiteSchema(), ...jsonLd];

  return `<!DOCTYPE html>
<html lang="${site.locale.replace('_', '-')}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${canonical}">
  ${noIndex ? '<meta name="robots" content="noindex, follow">' : ''}
  <meta name="theme-color" content="#080808">

  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${escapeHtml(site.brand)}">
  <meta property="og:locale" content="${site.locale}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeHtml(site.brand)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${ogImage}">

  <link rel="icon" href="/images/aivized-icon.png" type="image/png">
  <link rel="preload" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" as="style">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap">
  <link rel="stylesheet" href="/css/styles.css">

  ${schemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n  ')}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  ${nav(path)}
  <main id="main">
${body}
  </main>
  ${footer()}
  ${mobileDock(path)}
  ${waFloat()}
  ${bundlePopup()}
  <script src="/js/ghost-fibers.js" defer></script>
  <script src="/js/main.js" defer></script>
</body>
</html>
`;
}

module.exports = { renderPage, DEFAULT_OG_IMAGE };
