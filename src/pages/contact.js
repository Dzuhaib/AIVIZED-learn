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
  { title: 'Tell us your goal', text: 'Tell us the skill you want, the work you want to do, or the income you are working toward.' },
  { title: 'Get a straight answer', text: 'We reply with the right course, the price and what you will build — usually the same day.' },
  { title: 'Start building', text: 'Enrol on WhatsApp and begin with a real project, not a long theory module.' }
];

function render() {
  const body = `
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container">
      ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Contact' }])}
      <div class="page-hero__copy">
        ${sectionHeading({
          eyebrow: 'Contact',
          title: 'Talk to a real practitioner',
          text: 'Questions about a course, a project or which skill pays best? WhatsApp us — a real person answers, usually the same day.',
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
          <p class="contact-card__text">The fastest way to ask about courses, pricing and what you can build. Works on desktop and mobile.</p>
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
        title: 'From question to first project',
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
      <p class="contact-note">${icon('check')}<span>No bots, no ticket numbers — you talk to the people who build the courses.</span></p>
    </div>
  </section>

  <section class="section section--cta-plain" aria-label="Explore courses">
    <div class="container">
      ${ctaBand({
        title: 'Not sure which skill fits?',
        text: 'Tell us what you want to build or earn, and we will point you to the course that gets you there fastest.',
        ctaLabel: 'Consult Now'
      })}
    </div>
  </section>`;

  return {
    path: '/contact/index.html',
    title: `Contact | ${site.brand}`,
    description:
      'Talk to a real practitioner about courses, projects, pricing and which automation or faceless content skill pays best. WhatsApp or email — usually a same-day reply.',
    body
  };
}

module.exports = { render };
