'use strict';

const site = require('../../config/site');
const { courses } = require('../../data/courses');
const { escapeHtml, waLink } = require('../lib/helpers');
const {
  sectionHeading,
  ctaBand,
  breadcrumb,
  icon
} = require('../lib/ui');

const PRINCIPLES = [
  {
    title: 'Learn by doing',
    text: 'Every module ends with something you build. No long theory — you practise from day one.'
  },
  {
    title: 'Made by practitioners',
    text: 'Courses are designed by people who run automation systems for real work, not just teach them.'
  },
  {
    title: 'Learn at your pace',
    text: 'Live classes and short lessons. Join sessions when they run and learn at your own pace.'
  }
];

const VALUE = [
  {
    icon: 'career',
    title: 'Skills people pay for',
    text: 'Automation, AI systems and content systems — the work clients and employers are already hiring for.'
  },
  {
    icon: 'layers',
    title: 'A portfolio, not just notes',
    text: 'You finish with real projects you built, ready to show in a proposal, interview or offer.'
  },
  {
    icon: 'meet',
    title: 'Live classes, your pace',
    text: 'Join live sessions on Zoom and Google Meet, or catch up with short lessons when your week allows.'
  },
  {
    icon: 'users',
    title: 'Direct practitioner support',
    text: 'Questions go to a real person on WhatsApp — not a ticket queue or a chatbot.'
  }
];

function render() {
  const totalModules = courses.reduce((sum, c) => sum + c.curriculum.length, 0);

  const body = `
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container">
      ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'About' }])}
      <div class="page-hero__copy page-hero__copy--wide">
        ${sectionHeading({
          eyebrow: 'About',
          title: 'Practical skills, built by people who use them',
          text: `${escapeHtml(site.brand)} exists to teach automation and faceless content the shortest honest way — you build real systems, learn from practitioners, and leave with skills clients and employers pay for.`,
          id: 'page-title',
          level: 1
        })}
      </div>
    </div>
  </section>

  <section class="section section--bordered" aria-labelledby="philosophy-title">
    <div class="container container--narrow">
      ${sectionHeading({ eyebrow: 'Our philosophy', title: 'You learn by doing, not by watching', id: 'philosophy-title' })}
      <div class="prose prose--lg">
        <p>Most courses start with a long list of topics. We start with the outcome: what you should be able to build, and what someone will pay you to build it. Then we cut everything that does not get you there.</p>
        <p>That is why every module ends with something you make. You learn the concept when you need it, apply it immediately, and keep a portfolio of work you can show a client or employer.</p>
        <p>You are not learning alone either. Live classes run on Zoom and Google Meet, lessons are short enough to fit a busy week, and questions go straight to a real practitioner on WhatsApp.</p>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="principles-title">
    <div class="container">
      ${sectionHeading({
        eyebrow: 'How we build courses',
        title: 'What every course gets right',
        align: 'center',
        id: 'principles-title'
      })}
      <ol class="principle-grid">
        ${PRINCIPLES.map(
          (p, i) => `
          <li class="principle-card" data-animate>
            <span class="principle-card__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="principle-card__title">${escapeHtml(p.title)}</h3>
            <p class="principle-card__text">${escapeHtml(p.text)}</p>
          </li>`
        ).join('')}
      </ol>
    </div>
  </section>

  <section class="section section--bordered" aria-labelledby="value-title">
    <div class="container">
      ${sectionHeading({
        eyebrow: 'What you get',
        title: 'Skills, support and proof of work',
        id: 'value-title'
      })}
      <ul class="why-grid why-grid--four">
        ${VALUE.map(
          (v, i) => `
          <li class="why-card" data-animate>
            <span class="why-card__index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <span class="why-card__icon">${icon(v.icon)}</span>
            <h3 class="why-card__title">${escapeHtml(v.title)}</h3>
            <p class="why-card__text">${escapeHtml(v.text)}</p>
          </li>`
        ).join('')}
      </ul>
      <dl class="about-stats about-stats--inline" data-animate>
        <div class="about-stats__item"><dt>Courses</dt><dd>${courses.length}</dd></div>
        <div class="about-stats__item"><dt>Modules</dt><dd>${totalModules}</dd></div>
        <div class="about-stats__item"><dt>Classes</dt><dd>Live</dd></div>
        <div class="about-stats__item"><dt>Support</dt><dd>WhatsApp</dd></div>
      </dl>
    </div>
  </section>

  <section class="section section--cta-plain" aria-label="Next step">
    <div class="container">
      ${ctaBand({
        title: 'Ready to build a skill that pays?',
        text: 'Browse the courses, pick the one that fits your goal, or message us and we will help you choose.',
        altCta: {
          label: 'Chat on WhatsApp',
          href: waLink(
            "Hi, I'd like to know more about your courses. Could you please share the details?"
          )
        }
      })}
    </div>
  </section>`;

  return {
    path: '/about/index.html',
    title: `About | ${site.brand}`,
    description:
      'AIVIZED Learn teaches automation and faceless content by doing: practitioner-built courses, live classes on Zoom and Google Meet, short lessons at your pace, and projects that build skills clients pay for.',
    body
  };
}

module.exports = { render };
