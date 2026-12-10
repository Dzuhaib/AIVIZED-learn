'use strict';

const site = require('../../config/site');
const { escapeHtml, waLink } = require('../lib/helpers');
const {
  sectionHeading,
  whatsappButton,
  ctaBand,
  breadcrumb,
  icon
} = require('../lib/ui');

const STEPS = [
  { title: 'Send us a message', text: 'Tap the WhatsApp button. The chat opens with a message ready — just add your question.' },
  { title: 'Tell us your goal', text: 'Tell us which course you like, your experience and what you want to achieve.' },
  { title: 'Get a clear answer', text: 'We reply with fit, price and enrolment steps — usually the same day.' }
];

function render() {
  const body = `
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container">
      ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Contact' }])}
      <div class="page-hero__copy">
        ${sectionHeading({
          eyebrow: 'Contact',
          title: 'Message us on WhatsApp',
          text: 'Have a question about a course, price or enrolment? WhatsApp us — a real person answers, usually the same day.',
          id: 'page-title',
          level: 1
        })}
      </div>
    </div>
  </section>

  <section class="section section--tight" aria-label="Contact options">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-card contact-card--primary" data-animate>
          <p class="contact-card__kicker">Channel 01</p>
          <span class="contact-card__icon">${icon('whatsapp')}</span>
          <h2 class="contact-card__title">WhatsApp</h2>
          <p class="contact-card__text">The fastest way to ask about courses, pricing and enrolment. Works on desktop and mobile.</p>
          <p class="contact-card__detail">${escapeHtml(site.whatsappDisplay)}</p>
          ${whatsappButton(
            null,
            'Start a WhatsApp Chat',
            'btn--lg contact-card__btn'
          )}
        </div>
        <div class="contact-card" data-animate>
          <p class="contact-card__kicker">Channel 02</p>
          <span class="contact-card__icon">${icon('mail')}</span>
          <h2 class="contact-card__title">Email</h2>
          <p class="contact-card__text">Prefer to write? Send us an email with your questions and we reply within one business day.</p>
          <p class="contact-card__detail">${escapeHtml(site.email)}</p>
          <a class="btn btn-secondary btn--lg contact-card__btn" href="mailto:${site.email}">Send an Email</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--bordered" aria-labelledby="expect-title">
    <div class="container">
      ${sectionHeading({
        eyebrow: 'What to expect',
        title: 'How it works',
        align: 'center',
        id: 'expect-title'
      })}
      <ol class="principle-grid">
        ${STEPS.map(
          (s, i) => `
          <li class="principle-card" data-animate>
            <span class="principle-card__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="principle-card__title">${escapeHtml(s.title)}</h3>
            <p class="principle-card__text">${escapeHtml(s.text)}</p>
          </li>`
        ).join('')}
      </ol>
      <p class="contact-note">${icon('check')}<span>No bots, no ticket numbers — you talk to the team that builds the courses.</span></p>
    </div>
  </section>

  <section class="section section--cta-plain" aria-label="Explore courses">
    <div class="container">
      ${ctaBand({
        title: 'Not sure which course fits?',
        text: 'Browse the catalogue first — every course page shows the full syllabus, outcomes and FAQs.',
        ctaLabel: 'Browse Courses'
      })}
    </div>
  </section>`;

  return {
    path: '/contact/index.html',
    title: `Contact | ${site.brand}`,
    description:
      'Message us on WhatsApp or email with questions about courses, pricing and enrolment. A real person replies — usually the same day.',
    body
  };
}

module.exports = { render };
