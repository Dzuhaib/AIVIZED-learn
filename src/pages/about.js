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
    title: 'Outcome first',
    text: 'Every course starts from what you will be able to do after it. Nothing is added just to make the syllabus look longer.'
  },
  {
    title: 'Projects over theory',
    text: 'You learn concepts as you need them. You build early and often, and finish with work you can show.'
  },
  {
    title: 'Honest scope',
    text: 'I say clearly what a course covers and what it does not. No fake urgency — just the facts you need to decide.'
  }
];

const VALUE = [
  { icon: 'layers', title: 'Clear structure', text: 'Each module follows the last, so you always know what to learn next.' },
  { icon: 'meet', title: 'Live classes', text: 'Join live sessions on Zoom and Google Meet and get your questions answered as you learn.' },
  { icon: 'users', title: 'Real human support', text: 'Questions go straight to me on WhatsApp — not into a ticket queue.' },
  { icon: 'sparkle', title: 'Always up to date', text: 'Courses are updated as tools and practices change.' }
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
          title: 'Hi, I’m Zuhaib Ahmed',
          text: `I created ${escapeHtml(site.brand)} to teach practical AI automation and content skills in simple steps — no wasted time, no inflated claims, no vague content.`,
          id: 'page-title',
          level: 1
        })}
      </div>
    </div>
  </section>

  <section class="section section--bordered" aria-labelledby="philosophy-title">
    <div class="container container--narrow">
      ${sectionHeading({ eyebrow: 'My philosophy', title: 'How I think about learning', id: 'philosophy-title' })}
      <div class="prose prose--lg">
        <p>Most online courses start with a long list of topics. I start with your goal: what you should be able to do when the course is finished. Then I build the shortest clear path to it.</p>
        <p>That is why my courses are focused. I teach a few things properly instead of many things poorly — so you finish with something real you built yourself.</p>
        <p>I also believe you should be able to talk to a real person. Enrolment and questions happen on WhatsApp, live classes run on Zoom and Google Meet — you always know who you are talking to.</p>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="principles-title">
    <div class="container">
      ${sectionHeading({
        eyebrow: 'Our approach',
        title: 'Three principles behind every course',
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
        title: 'Everything included',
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
        title: 'Find your course',
        text: 'Browse all courses, or message me on WhatsApp if you are not sure where to start.',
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
      'About Zuhaib Ahmed and AIVIZED Learn — practical AI automation and faceless content courses with live classes on Zoom and Google Meet, real projects and WhatsApp support.',
    body
  };
}

module.exports = { render };
