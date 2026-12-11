'use strict';

const site = require('../../config/site');
const { courses } = require('../../data/courses');
const { escapeHtml, waLink } = require('./helpers');
const { icon, buttonPrimary } = require('./ui');

function logo(href = '/') {
  return `
    <a class="logo" href="${href}" aria-label="${escapeHtml(site.brand)} — home">
      <img class="logo__img" src="/images/aivized-icon.png" alt="" width="32" height="32" aria-hidden="true">
      <span class="logo__text">AIVIZED <span class="logo__accent">Learn</span></span>
    </a>`;
}

function nav(activePath) {
  const links = site.nav
    .map((item) => {
      const isActive =
        item.href === '/'
          ? activePath === '/'
          : activePath.startsWith(item.href.replace(/\/$/, ''));
      return `<a class="nav__link${isActive ? ' nav__link--active' : ''}" href="${
        item.href
      }"${isActive ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</a>`;
    })
    .join('');

  return `
  <header class="site-header">
    <div class="promo-bar">
      <div class="container promo-bar__inner">
        <p class="promo-bar__text">
          <span class="promo-bar__label">Launch offer</span>
          All courses <s>Rs 5,000</s> <strong>Rs 3,000</strong> — until 2027
        </p>
        <span class="promo-bar__countdown" data-countdown="2027-01-01T00:00:00+05:00"
          aria-label="Offer countdown to 1 January 2027">
          <span class="promo-bar__cd-label">Ends in</span>
          <span class="promo-bar__cd-unit"><strong data-cd="d">00</strong><span>d</span></span>
          <span class="promo-bar__cd-unit"><strong data-cd="h">00</strong><span>h</span></span>
          <span class="promo-bar__cd-unit"><strong data-cd="m">00</strong><span>m</span></span>
          <span class="promo-bar__cd-unit"><strong data-cd="s">00</strong><span>s</span></span>
        </span>
        <a class="promo-bar__link" href="/courses/">Claim offer${icon('arrowRight')}</a>
      </div>
    </div>
    <div class="container site-header__inner">
      ${logo()}
      <nav class="nav" id="site-nav" aria-label="Main navigation">
        <div class="nav__links">${links}</div>
        <a class="btn btn-primary nav__cta" href="${waLink(
          "Hi, I'd like a consultation about your courses. Could you please help me choose the right one?"
        )}" target="_blank" rel="noopener noreferrer">Consult Now</a>
      </nav>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"
        aria-label="Open menu" data-nav-toggle>
        <span class="nav-toggle__icon nav-toggle__icon--open" aria-hidden="true">${icon('menu')}</span>
        <span class="nav-toggle__icon nav-toggle__icon--close" aria-hidden="true">${icon('close')}</span>
      </button>
    </div>
  </header>`;
}

function footer() {
  const quickLinks = site.nav
    .map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`)
    .join('');

  const courseLinks = courses
    .map((c) =>
      c.comingSoon
        ? `<li><span class="site-footer__course-soon">${escapeHtml(c.title)}</span></li>`
        : `<li><a href="/courses/${c.slug}/">${escapeHtml(c.title)}</a></li>`
    )
    .join('');

  const socialLinks = site.socials
    .map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a></li>`)
    .join('');

  return `
  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div class="site-footer__brand">
          ${logo()}
          <p class="site-footer__about">${escapeHtml(site.tagline)} Practitioner-built courses, live classes and short lessons at your pace — with direct support on WhatsApp.</p>
        </div>
        <nav class="site-footer__col" aria-label="Quick links">
          <h2 class="site-footer__heading">Quick Links</h2>
          <ul>${quickLinks}</ul>
        </nav>
        <nav class="site-footer__col" aria-label="Courses">
          <h2 class="site-footer__heading">Courses</h2>
          <ul>${courseLinks}</ul>
        </nav>
        <div class="site-footer__col">
          <h2 class="site-footer__heading">Contact</h2>
          <ul class="site-footer__contact">
            <li>${icon('whatsapp')}<a href="${waLink(
              `Hi, I'd like to know more about your courses. Could you please share the details?`
            )}" target="_blank" rel="noopener noreferrer">WhatsApp: ${escapeHtml(site.whatsappDisplay)}</a></li>
            <li>${icon('mail')}<a href="mailto:${site.email}">${escapeHtml(site.email)}</a></li>
          </ul>
          <ul class="site-footer__social">${socialLinks}</ul>
        </div>
      </div>
      <div class="site-footer__bottom">
        <p>&copy; ${new Date().getFullYear()} ${escapeHtml(site.brand)}. All rights reserved.</p>
        <p class="site-footer__note">Project-led courses built by practitioners — enrolment and questions happen directly on WhatsApp.</p>
      </div>
    </div>
  </footer>`;
}

function mobileDock(activePath) {
  const items = [
    { label: 'Home', href: '/', icon: 'home' },
    { label: 'Courses', href: '/courses/', icon: 'book' },
    { label: 'Earning', href: '/earning/', icon: 'career' }
  ];

  const isActive = (href) =>
    href === '/' ? activePath === '/' : activePath.startsWith(href.replace(/\/$/, ''));

  const links = items
    .map((item) => {
      const active = isActive(item.href);
      return `<a class="mobile-dock__item${active ? ' mobile-dock__item--active' : ''}" href="${
        item.href
      }"${active ? ' aria-current="page"' : ''}>${icon(item.icon)}<span>${escapeHtml(
        item.label
      )}</span></a>`;
    })
    .join('');

  return `
  <nav class="mobile-dock" aria-label="Quick navigation">
    ${links}
    <a class="mobile-dock__item mobile-dock__item--wa" href="${waLink(
      'Hi! I want to know more about your courses.'
    )}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}<span>WhatsApp</span></a>
  </nav>`;
}

function waFloat() {
  return `
  <a class="wa-float" href="${waLink(
    'Hi! I have a question about the courses.'
  )}" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
    <span class="wa-float__label" aria-hidden="true">Chat with us</span>
    <span class="wa-float__btn">${icon('whatsapp')}</span>
  </a>`;
}

module.exports = { logo, nav, footer, mobileDock, waFloat };
