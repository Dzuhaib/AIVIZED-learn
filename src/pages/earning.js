'use strict';

const site = require('../../config/site');
const { waLink } = require('../lib/helpers');
const { sectionHeading, ctaBand, breadcrumb, icon } = require('../lib/ui');

const ROUTES = [
  {
    icon: 'career',
    title: 'Freelance projects',
    text: 'Build automations, AI workflows or faceless content systems for clients — and charge per project.'
  },
  {
    icon: 'layers',
    title: 'Monthly retainers',
    text: 'Maintain and improve the systems you build, so the work keeps paying without starting over each month.'
  },
  {
    icon: 'bolt',
    title: 'Content systems',
    text: 'Run faceless TikTok, YouTube or Instagram systems and monetise them through ads, affiliates or brand deals.'
  },
  {
    icon: 'target',
    title: 'Better work',
    text: 'Use automation and AI skills in your current role, or apply for remote work that already asks for them.'
  }
];

const BUILDS = [
  {
    kicker: 'Automation & AI',
    title: 'Systems that save time and money',
    icon: 'layers',
    items: [
      'Workflows that connect the tools a business already uses',
      'AI agents and assistants that handle repeatable work',
      'Python and n8n systems that run on a schedule',
      'Prompt systems that turn AI into a reliable daily tool'
    ]
  },
  {
    kicker: 'Faceless content',
    title: 'Content systems that can run without you on camera',
    icon: 'play',
    items: [
      'Niche research and a content plan you can repeat',
      'AI scripts, voiceovers and video production',
      'Scheduled posting and a workflow that stays consistent',
      'A system you can run for your own pages or for clients'
    ]
  }
];

function render() {
  const body = `
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container">
      ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Earning' }])}
      <div class="page-hero__copy page-hero__copy--wide">
        ${sectionHeading({
          eyebrow: 'Earning',
          title: 'Skills people pay for — and how to earn with them',
          text: 'These courses are built around work clients and employers already pay for. Here is what that can look like, and how the courses get you there.',
          id: 'page-title',
          level: 1
        })}
      </div>
    </div>
  </section>

  <section class="section section--bordered" aria-labelledby="routes-title">
    <div class="container">
      ${sectionHeading({
        eyebrow: 'Ways these skills pay',
        title: 'Four realistic ways to earn',
        text: 'You do not need to pick one forever. Most people start with a single project, then turn it into repeat work.',
        align: 'center',
        id: 'routes-title'
      })}
      <ul class="why-grid why-grid--four">
        ${ROUTES.map(
          (r, i) => `
          <li class="why-card" data-animate>
            <span class="why-card__index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <span class="why-card__icon">${icon(r.icon)}</span>
            <h3 class="why-card__title">${r.title}</h3>
            <p class="why-card__text">${r.text}</p>
          </li>`
        ).join('')}
      </ul>
    </div>
  </section>

  <section class="section" aria-labelledby="builds-title">
    <div class="container">
      ${sectionHeading({
        eyebrow: 'What you build',
        title: 'A portfolio, not just a certificate',
        text: 'Every module ends with something you make. By the end, you have work you can show a client, an employer or your own audience.',
        id: 'builds-title'
      })}
      <div class="two-panels">
        ${BUILDS.map(
          (b) => `
          <div class="panel">
            <p class="panel__kicker">${b.kicker}</p>
            <h3 class="panel__title">${icon(b.icon)}<span>${b.title}</span></h3>
            <ul class="tick-list">
              ${b.items
                .map(
                  (item) =>
                    `<li class="tick-list__item"><span class="tick-list__icon" aria-hidden="true">${icon(
                      'check'
                    )}</span><span>${item}</span></li>`
                )
                .join('')}
            </ul>
          </div>`
        ).join('')}
      </div>
      <p class="contact-note">${icon('check')}<span>Income is not automatic. It comes from finishing projects, showing your work and talking to real clients. The courses are built to get you there faster — the effort is still yours.</span></p>
    </div>
  </section>

  <section class="section section--bordered" aria-labelledby="support-title">
    <div class="container container--narrow">
      ${sectionHeading({
        eyebrow: 'How the courses help',
        title: 'Built for the way earning actually starts',
        id: 'support-title'
      })}
      <div class="prose prose--lg">
        <p>You learn by doing. Every module ends with something you build, so you are never stuck in theory when a client asks for a result.</p>
        <p>Courses are made by practitioners who run these systems for real work — not people repeating slides. You see the decisions, the fixes and the workflow that actually ships.</p>
        <p>Live classes run on Zoom and Google Meet, lessons are short enough to fit a busy week, and questions go straight to a real person on WhatsApp. Learn at your pace, then use what you built to start earning.</p>
      </div>
    </div>
  </section>

  <section class="section section--cta-plain" aria-label="Choose your skill">
    <div class="container">
      ${ctaBand({
        title: 'Which skill should you learn first?',
        text: 'Tell us what you want to earn from, and we will point you to the course that fits — or browse the courses and choose for yourself.',
        altCta: {
          label: 'Chat on WhatsApp',
          href: waLink(
            "Hi, I'd like to know which course fits the kind of work I want to do. Could you please help me choose?"
          )
        }
      })}
    </div>
  </section>`;

  return {
    path: '/earning/index.html',
    title: `Earning With Automation & Faceless Content | ${site.brand}`,
    description:
      'See how automation, AI systems and faceless content skills turn into freelance projects, retainers, content income and better work — built by doing, at your pace.',
    body
  };
}

module.exports = { render };
