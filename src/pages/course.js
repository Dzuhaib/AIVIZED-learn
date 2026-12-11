'use strict';

const site = require('../../config/site');
const { courses } = require('../../data/courses');
const { escapeHtml, formatPrice } = require('../lib/helpers');
const {
  sectionHeading,
  whatsappButton,
  categoryChip,
  museChip,
  museCallout,
  accordion,
  outcomeList,
  benefitGrid,
  ctaBand,
  breadcrumb,
  icon
} = require('../lib/ui');

function courseHero(course) {
  const isSoon = Boolean(course.comingSoon);
  const priceValue = isSoon
    ? '<span class="price-soon">Coming soon</span>'
    : course.price !== null && course.price !== undefined
      ? `${
          course.originalPrice
            ? `<s class="price-old">${escapeHtml(formatPrice(course.originalPrice))}</s>`
            : ''
        }<span class="price-now">${escapeHtml(formatPrice(course.price))}</span>`
      : 'Contact for pricing';

  return `
  <section class="course-hero" aria-labelledby="course-title">
    <div class="container">
      ${breadcrumb([
        { label: 'Home', href: '/' },
        { label: 'All Courses', href: '/courses/' },
        { label: course.title }
      ])}
      <div class="course-hero__grid" data-animate>
        <div class="course-hero__copy">
          <div class="course-hero__chips">
            ${categoryChip(course.category)}
            <span class="chip chip--level">${escapeHtml(course.level)}</span>
            ${museChip()}
            ${course.enrolled ? `<span class="chip chip--enrolled">${icon('users')}<span>${course.enrolled} students enrolled</span></span>` : ''}
            ${isSoon ? '<span class="chip chip--soon">Coming soon</span>' : ''}
          </div>
          <h1 class="course-hero__title" id="course-title">${escapeHtml(course.title)}</h1>
          <p class="course-hero__lead">${escapeHtml(course.shortDescription)}</p>

          <dl class="course-hero__meta">
            <div class="course-hero__meta-item">
              <dt>${icon('gauge')}<span>Level</span></dt>
              <dd>${escapeHtml(course.level)}</dd>
            </div>
            <div class="course-hero__meta-item">
              <dt>${icon('clock')}<span>Duration</span></dt>
              <dd>${escapeHtml(course.duration)}</dd>
            </div>
            <div class="course-hero__meta-item">
              <dt>${icon('layers')}<span>Modules</span></dt>
              <dd>${course.curriculum.length}</dd>
            </div>
            <div class="course-hero__meta-item">
              <dt>${icon('tag')}<span>Price</span></dt>
              <dd class="course-hero__price">${priceValue}</dd>
            </div>
          </dl>

          <div class="course-hero__actions">
            ${
              isSoon
                ? whatsappButton(
                    course,
                    'Get Notified on WhatsApp',
                    'btn--lg',
                    `Hi! Please notify me when ${course.title} launches.`
                  )
                : whatsappButton(course, 'Enrol on WhatsApp', 'btn--lg')
            }
            <a class="btn btn-secondary btn--lg" href="#curriculum">View Curriculum</a>
          </div>
          <p class="course-hero__note">${icon('whatsapp')}<span>${
            isSoon
              ? 'Launching soon — message us on WhatsApp and we will tell you the moment enrolment opens.'
              : 'Enrol or ask questions on WhatsApp — a real practitioner replies.'
          }</span></p>
          ${
            isSoon
              ? ''
              : `<p class="course-hero__note">${icon('zoom')}<span>Live classes on Zoom &amp; Google Meet</span></p>`
          }
        </div>
        <figure class="course-hero__media">
          <img src="${course.image}" alt="${escapeHtml(course.title)} course cover" width="640" height="360" fetchpriority="high" decoding="async">
        </figure>
      </div>
    </div>
  </section>`;
}

function overviewSection(course) {
  return `
  <section class="section" aria-labelledby="overview-title">
    <div class="container container--narrow">
      ${sectionHeading({ eyebrow: 'Course overview', title: 'What this course helps you build', id: 'overview-title' })}
      <div class="prose prose--lg">
        ${course.description.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      </div>
      ${museCallout()}
    </div>
  </section>`;
}

function outcomesSection(course) {
  return `
  <section class="section section--bordered" aria-labelledby="outcomes-title">
    <div class="container">
      ${sectionHeading({
        eyebrow: 'Learning outcomes',
        title: "What you'll be able to do",
        text: 'By the end of this course, you will have built and be able to:',
        id: 'outcomes-title'
      })}
      ${outcomeList(course.outcomes)}
    </div>
  </section>`;
}

function curriculumSection(course) {
  const items = course.curriculum.map((m, i) => ({
    index: String(i + 1).padStart(2, '0'),
    title: m.title,
    description: m.description,
    lessons: m.lessons
  }));

  return `
  <section class="section" aria-labelledby="curriculum-title">
    <div class="container container--narrow">
      ${sectionHeading({
        eyebrow: 'Course curriculum',
        title: 'Build along, module by module',
        text: `${course.curriculum.length} modules, each ending in something you make — so you finish with a working project, not just notes.`,
        id: 'curriculum-title'
      })}
      <div id="curriculum" class="anchor-target"></div>
      ${accordion(items, 'curriculum')}
    </div>
  </section>`;
}

function audienceSection(course) {
  const list = (items) =>
    `<ul class="tick-list">${items
      .map((i) => `<li class="tick-list__item"><span class="tick-list__icon" aria-hidden="true">${icon('check')}</span><span>${escapeHtml(i)}</span></li>`)
      .join('')}</ul>`;

  return `
  <section class="section section--bordered" aria-labelledby="audience-title">
    <div class="container">
      ${sectionHeading({
        eyebrow: 'Who is this for',
        title: 'Who this course is for',
        id: 'audience-title'
      })}
      <div class="two-panels">
        <div class="panel">
          <p class="panel__kicker">Audience</p>
          <h3 class="panel__title">${icon('users')}<span>This course is designed for</span></h3>
          ${list(course.audience)}
        </div>
        <div class="panel">
          <p class="panel__kicker">Prerequisites</p>
          <h3 class="panel__title">${icon('compass')}<span>What you need before starting</span></h3>
          ${list(course.prerequisites)}
        </div>
      </div>
    </div>
  </section>`;
}

function benefitsSection(course) {
  return `
  <section class="section" aria-labelledby="benefits-title">
    <div class="container">
      ${sectionHeading({
        eyebrow: 'Course benefits',
        title: 'Why these skills pay',
        text: 'Learn by doing, from practitioners, at your pace — and finish with work clients and employers value.',
        align: 'center',
        id: 'benefits-title'
      })}
      ${benefitGrid(course.benefits)}
    </div>
  </section>`;
}

function faqSection(course) {
  const items = course.faqs.map((f) => ({
    index: false,
    title: f.question,
    answer: f.answer
  }));

  return `
  <section class="section section--bordered" aria-labelledby="faq-title">
    <div class="container container--narrow">
      ${sectionHeading({
        eyebrow: 'FAQ',
        title: 'Frequently asked questions',
        id: 'faq-title'
      })}
      ${accordion(items, 'faq')}
    </div>
  </section>`;
}

function courseSchema(course) {
  const url = `${site.siteUrl}/courses/${course.slug}/`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.shortDescription,
    url,
    image: [`${site.siteUrl}${course.image}`],
    inLanguage: 'en',
    courseMode: 'online',
    courseWorkload: course.duration,
    educationalLevel: course.level,
    provider: {
      '@type': 'Organization',
      name: site.brand,
      url: site.siteUrl,
      sameAs: site.socials.map((s) => s.href)
    }
  };

  if (!course.comingSoon && course.price !== null && course.price !== undefined) {
    schema.offers = {
      '@type': 'Offer',
      url,
      price: String(course.price),
      priceCurrency: site.currency,
      availability: 'https://schema.org/OnlineOnly',
      seller: { '@id': `${site.siteUrl}/#organization` }
    };
  }

  return schema;
}

function breadcrumbSchema(course) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'All Courses', item: `${site.siteUrl}/courses/` },
      { '@type': 'ListItem', position: 3, name: course.title, item: `${site.siteUrl}/courses/${course.slug}/` }
    ]
  };
}

function render(course) {
  const body = [
    courseHero(course),
    overviewSection(course),
    outcomesSection(course),
    curriculumSection(course),
    audienceSection(course),
    benefitsSection(course),
    faqSection(course),
    `<section class="section section--cta-plain" aria-label="Contact about this course">
      <div class="container">
        ${ctaBand({
          title: course.comingSoon
            ? 'Want This Skill When It Opens?'
            : 'Start Building This Skill',
          text: course.comingSoon
            ? 'This course launches soon. Message us on WhatsApp and we will tell you the moment enrolment opens.'
            : 'Message us on WhatsApp to enrol or ask questions — we reply personally and help you build from day one.',
          course
        })}
      </div>
    </section>`
  ].join('\n');

  return {
    path: `/courses/${course.slug}/index.html`,
    title: course.meta.title,
    description: course.meta.description,
    body,
    jsonLd: [courseSchema(course), breadcrumbSchema(course)],
    image: '/images/og-cover.png',
    ogType: 'website'
  };
}

function renderAll() {
  return courses.map(render);
}

module.exports = { render, renderAll };
