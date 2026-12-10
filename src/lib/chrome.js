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
        <a class="promo-bar__link" href="/courses/">Claim offer${icon('arrowRight')}</a>
      </div>
    </div>
    <div class="container site-header__inner">
      ${logo()}
      <nav class="nav" id="site-nav" aria-label="Main navigation">
        <div class="nav__links">${links}</div>
        <a class="btn btn-primary nav__cta" href="/courses/">Explore Courses</a>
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
          <p class="site-footer__about">${escapeHtml(site.tagline)} Practical, expert-led courses you can study at your own pace — with direct support on WhatsApp.</p>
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
        <p class="site-footer__note">Course showcase &amp; enquiry website — enrolment is completed directly via WhatsApp.</p>
      </div>
    </div>
  </footer>`;
}

module.exports = { logo, nav, footer };
