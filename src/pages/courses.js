'use strict';

const { courses, categories } = require('../../data/courses');
const site = require('../../config/site');
const { escapeHtml } = require('../lib/helpers');
const { sectionHeading, courseCard, icon, breadcrumb, bundleToggle, bundlePanel } = require('../lib/ui');
const { bundle } = require('../../data/bundle');
const { formatPrice } = require('../lib/helpers');

function render() {
  const cats = categories();

  const filters = cats
    .map(
      (c) =>
        `<button class="filter-chip" type="button" data-filter="${escapeHtml(
          c
        )}" aria-pressed="false">${escapeHtml(c)}</button>`
    )
    .join('');

  const body = `
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container">
      ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'All Courses' }])}
      <div class="page-hero__copy">
        ${sectionHeading({
          eyebrow: 'All courses',
          title: 'Pick the skill you want to be paid for',
          text: 'Every course is project-led, built by practitioners and paced around your schedule. Filter or search, then enrol on WhatsApp when you are ready.',
          id: 'page-title',
          level: 1
        })}
      </div>
    </div>
  </section>

  <section class="section section--tight" aria-label="Course catalogue">
    <div class="container">
      <h2 class="visually-hidden">Course catalogue</h2>
      ${bundleToggle()}
      <div class="catalog-toolbar" data-bundle-single>
        <div class="search-field">
          <span class="search-field__icon" aria-hidden="true">${icon('search')}</span>
          <label class="visually-hidden" for="course-search">Search courses</label>
          <input class="search-field__input" id="course-search" type="search"
            placeholder="Search courses…" autocomplete="off" data-course-search>
        </div>
        <div class="filter-chips" role="group" aria-label="Filter by category">
          <button class="filter-chip is-active" type="button" data-filter="all" aria-pressed="true">All</button>
          ${filters}
        </div>
      </div>

      <p class="catalog-count" aria-live="polite" data-course-count data-bundle-single>Showing ${courses.length} of ${courses.length} courses</p>

      <div class="course-grid" data-course-grid data-bundle-single>
        ${courses.map(courseCard).join('')}
      </div>

      <div class="catalog-empty" data-course-empty data-bundle-single hidden>
        <p class="catalog-empty__title">No courses match your search</p>
        <p class="catalog-empty__text">Try another keyword, clear the filters, or message us on WhatsApp and we will point you to the right course.</p>
        <button class="btn btn-secondary" type="button" data-filter-reset>Show all courses</button>
      </div>

      ${bundlePanel()}
    </div>
  </section>`;

  const bundleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: bundle.title,
    description: `All 3 faceless automation courses — TikTok, YouTube and Instagram — bundled for ${formatPrice(
      bundle.price
      )}. Project-led lessons, practitioner-built systems and skills people pay for. Live classes on Zoom and Google Meet, enrol on WhatsApp.`,
    url: `${site.siteUrl}/courses/`,
    image: [`${site.siteUrl}/images/covers/tiktok-faceless-automation.svg`],
    offers: {
      '@type': 'Offer',
      url: `${site.siteUrl}/courses/`,
      price: String(bundle.price),
      priceCurrency: site.currency,
      availability: 'https://schema.org/OnlineOnly',
      seller: { '@id': `${site.siteUrl}/#organization` }
    }
  };

  return {
    path: '/courses/index.html',
    title: `All Courses — Skills People Pay For | ${site.brand}`,
    description:
      'Project-led courses in AI automation, faceless content, n8n, ChatGPT, Python and AI agents. Built by practitioners, paced around you, with live classes and direct WhatsApp help.',
    body,
    ogType: 'website',
    jsonLd: [bundleSchema]
  };
}

module.exports = { render };
