'use strict';

const fs = require('fs');
const path = require('path');
const site = require('./config/site');
const { courses } = require('./data/courses');
const { renderPage } = require('./src/layouts/base');

const homePage = require('./src/pages/home');
const coursesPage = require('./src/pages/courses');
const coursePage = require('./src/pages/course');
const aboutPage = require('./src/pages/about');
const earningPage = require('./src/pages/earning');
const contactPage = require('./src/pages/contact');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');

function writeFile(relPath, content) {
  const target = path.join(DIST, relPath.split('/').join(path.sep));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

function cleanUrl(pagePath) {
  return pagePath.replace(/index\.html$/, '');
}

function buildSitemap(urls) {
  const today = new Date().toISOString().slice(0, 10);
  const entries = urls
    .map(
      (url) => `  <url>
    <loc>${site.siteUrl}${url}</loc>
    <lastmod>${today}</lastmod>
  </url>`
    )
    .join('\n');

  writeFile(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
  );
}

function buildRobots() {
  writeFile(
    'robots.txt',
    `User-agent: *\nAllow: /\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`
  );
}

function buildNotFound() {
  const body = `
  <section class="page-hero" aria-labelledby="nf-title">
    <div class="container">
      <div class="page-hero__copy">
        <p class="eyebrow">404</p>
        <h1 class="section-title" id="nf-title">Page not found</h1>
        <p class="section-text">That page does not exist or has moved. Head back home, or pick a course and start building something real.</p>
        <div class="hero__actions" style="justify-content:flex-start;margin-top:32px">
          <a class="btn btn-primary" href="/">Back to Home</a>
          <a class="btn btn-secondary" href="/courses/">Browse Courses</a>
        </div>
      </div>
    </div>
  </section>`;

  writeFile(
    '404.html',
    renderPage({
      path: '/404.html',
      title: `Page Not Found | ${site.brand}`,
      description:
        'The page you are looking for does not exist or may have been moved. Browse our courses or return to the homepage.',
      body,
      noIndex: true
    })
  );
}

function build() {
  const started = Date.now();

  if (fs.existsSync(DIST)) fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  const pages = [
    homePage.render(),
    coursesPage.render(),
    ...coursePage.renderAll(),
    aboutPage.render(),
    earningPage.render(),
    contactPage.render()
  ];

  const urls = [];
  for (const page of pages) {
    writeFile(page.path, renderPage(page));
    urls.push(cleanUrl(page.path));
  }

  buildNotFound();
  buildSitemap(urls);
  buildRobots();

  copyDir(path.join(ROOT, 'public'), DIST);

  const elapsed = Date.now() - started;
  console.log(`Built ${pages.length} pages → dist/ (${elapsed}ms)`);
  console.log(`  ${urls.join('\n  ')}`);
}

build();
