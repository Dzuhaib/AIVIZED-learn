'use strict';

const site = require('../../config/site');
const { courses, featuredCourses } = require('../../data/courses');
const { escapeHtml } = require('../lib/helpers');
const {
  sectionHeading,
  courseCard,
  buttonPrimary,
  buttonSecondary,
  ctaBand,
  bundleToggle,
  bundlePanel,
  icon
} = require('../lib/ui');

const WHY = [
  {
    icon: 'book',
    title: 'Learn by doing',
    text: 'Every module ends with something you build. No long theory — you practise from day one.'
  },
  {
    icon: 'expert',
    title: 'Made by practitioners',
    text: 'Courses are designed by people who run automation systems for real work, not just teach them.'
  },
  {
    icon: 'calendar',
    title: 'Learn at your pace',
    text: 'Live classes and short lessons. Join sessions when they run and learn at your own pace.'
  },
  {
    icon: 'career',
    title: 'Skills people pay for',
    text: 'Learn what clients and employers pay for — automation, AI systems and content systems.'
  }
];

function heroSection() {
  return `
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__fibers ghost-fibers-container" data-ghost-fibers aria-hidden="true"></div>
    <div class="container hero__inner">
      <p class="eyebrow">Live, practical courses</p>
      <h1 class="hero__title" id="hero-title">Learn to Make Money Online<br>With Automation &amp; Faceless Social Media.</h1>
      <p class="hero__text">Build a real online income with live, practical courses in AI automation and faceless social media. Simple lessons, real projects and direct help on WhatsApp — no experience needed.</p>
      <div class="hero__actions">
        ${buttonPrimary('/courses/', 'Browse Courses')}
        ${buttonSecondary('/courses/?bundle=1', 'Faceless Bundle — Rs 5,000')}
      </div>
      <div class="hero__live">
        <span class="hero__live-label">Live classes on</span>
        <span class="hero__live-badge">${icon('zoom')}<span>Zoom</span></span>
        <span class="hero__live-badge">${icon('meet')}<span>Google Meet</span></span>
      </div>
      <div class="hero__muse">
        <span class="muse-logo">
          <img class="muse-logo__img" src="/images/muse-logo.png" alt="" width="30" height="30" decoding="async">
          <span class="muse-logo__word">Muse</span>
        </span>
        <span class="hero__muse-sep" aria-hidden="true"></span>
        <span class="hero__muse-text">Free included with all courses</span>
      </div>
    </div>
  </section>`;
}

function featuredSection() {
  const featured = featuredCourses();

  return `
  <section class="section section--bordered" aria-labelledby="featured-title">
    <div class="container">
      <div class="section-head-row">
        ${sectionHeading({
          eyebrow: 'Courses that build real skills',
          title: 'Start with something you can actually use',
          text: 'Every course is built around work you finish, not videos you watch. Pick a skill people pay for, learn at your pace, and get direct help on WhatsApp when you need it.',
          id: 'featured-title'
        })}
        <a class="section-head-row__link" href="/courses/">View all courses ${icon('arrowRight')}</a>
      </div>
      ${bundleToggle()}
      <div class="course-grid course-grid--featured" data-bundle-single>
        ${featured.map(courseCard).join('')}
      </div>
      ${bundlePanel()}
    </div>
  </section>`;
}

function whySection() {
  return `
  <section class="section" aria-labelledby="why-title">
    <div class="container">
      ${sectionHeading({
        eyebrow: 'How we teach',
        title: 'Four things every course gets right',
        text: 'You learn by building, from people who do the work, at a pace that fits your life — and you leave with skills clients and employers already pay for.',
        align: 'center',
        id: 'why-title'
      })}
      <ul class="why-grid">
        ${WHY.map(
          (item, i) => `
          <li class="why-card" data-animate>
            <span class="why-card__index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <span class="why-card__icon">${icon(item.icon)}</span>
            <h3 class="why-card__title">${escapeHtml(item.title)}</h3>
            <p class="why-card__text">${escapeHtml(item.text)}</p>
          </li>`
        ).join('')}
      </ul>
    </div>
  </section>`;
}

function aboutSection() {
  const totalModules = courses.reduce((sum, c) => sum + c.curriculum.length, 0);

  return `
  <section class="section section--bordered" aria-labelledby="about-title">
    <div class="container about-split">
      <div class="about-split__copy" data-animate>
        ${sectionHeading({
          eyebrow: 'The people behind the courses',
          title: 'Built by practitioners, for people who want to earn',
          id: 'about-title'
        })}
        <div class="prose">
          <p>${escapeHtml(site.brand)}, started by Zuhaib Ahmed, teaches automation and faceless content the way it is actually done at work — start with a goal, build the system, then improve it until it earns its place.</p>
          <p>Courses are short, project-led and paced around your schedule. Live classes run on Zoom and Google Meet, and a real person answers on WhatsApp — so you always know what to build next and why it matters.</p>
        </div>
        <a class="text-link" href="/about/">More about how we teach ${icon('arrowRight')}</a>
      </div>
      <dl class="about-stats" data-animate>
        <div class="about-stats__item">
          <dt>Courses</dt>
          <dd>${courses.length}</dd>
        </div>
        <div class="about-stats__item">
          <dt>Modules</dt>
          <dd>${totalModules}</dd>
        </div>
        <div class="about-stats__item">
          <dt>Categories</dt>
          <dd>${new Set(courses.map((c) => c.category)).size}</dd>
        </div>
        <div class="about-stats__item">
          <dt>Classes</dt>
          <dd>Live</dd>
        </div>
      </dl>
    </div>
  </section>`;
}

function render() {
  const body = [
    heroSection(),
    featuredSection(),
    whySection(),
    aboutSection(),
    `<section class="section section--cta-plain" aria-label="Start learning">
      <div class="container">
        ${ctaBand()}
      </div>
    </section>`
  ].join('\n');

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Courses',
    itemListElement: courses.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${site.siteUrl}/courses/${c.slug}/`,
      name: c.title
    }))
  };

  return {
    path: '/index.html',
    title: `${site.brand} — Learn Skills People Pay For`,
    description:
      'Learn by doing. Live, practical courses in AI automation, faceless content, n8n, ChatGPT and Python — built by practitioners, paced around you, and focused on skills clients pay for.',
    body,
    jsonLd: [itemList]
  };
}

module.exports = { render };
