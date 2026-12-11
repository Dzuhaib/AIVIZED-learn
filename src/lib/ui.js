'use strict';

const { escapeHtml, formatPrice, courseWaLink, waLink } = require('./helpers');
const { bundle } = require('../../data/bundle');

/* ---------------------------------------------------------------- icons */

const ICONS = {
  check: '<path d="M4.5 12.75 9 17.25 19.5 6.75"/>',
  arrowRight: '<path d="M4 12h15.5M13.5 5.5 20 12l-6.5 6.5"/>',
  clock: '<circle cx="12" cy="12" r="8.25"/><path d="M12 7.5V12l3 2"/>',
  gauge: '<path d="M4.5 15.5a7.5 7.5 0 1 1 15 0"/><path d="m12 15.5 4-5.5"/><circle cx="12" cy="15.5" r="1.25" fill="currentColor" stroke="none"/>',
  tag: '<path d="M3.75 11.25V4.5A.75.75 0 0 1 4.5 3.75h6.75L20.25 12.75a.75.75 0 0 1 0 1.06l-6.44 6.44a.75.75 0 0 1-1.06 0Z"/><circle cx="8.25" cy="8.25" r="1.125" fill="currentColor" stroke="none"/>',
  whatsapp:
    '<path d="M12 3.75a8.25 8.25 0 0 0-7.1 12.44L3.75 20.25l4.2-1.13A8.25 8.25 0 1 0 12 3.75Z" stroke-linejoin="round"/><path d="M8.9 9.1c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.5l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.4 0 .7.3.5.9 1.2 1.7 1.8.6.5 1.1.7 1.4.8.3 0 .5 0 .6-.2l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.5.4-1.3.6-2.1.4-1.4-.3-3.2-1.1-4.7-2.7-1.3-1.4-2.2-3.1-2.4-4.4-.1-.8 0-1.5.4-1.9.3-.3.7-.4 1-.4Z" fill="currentColor" stroke="none"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  search: '<circle cx="11" cy="11" r="6.25"/><path d="m15.75 15.75 4 4"/>',
  book: '<path d="M4.5 5.25A1.5 1.5 0 0 1 6 3.75h13.5v13.5H6A1.5 1.5 0 0 0 4.5 18.75Z"/><path d="M4.5 18.75A1.5 1.5 0 0 1 6 17.25h13.5V20.25H6a1.5 1.5 0 0 1-1.5-1.5Z"/><path d="M8 7.75h7M8 11h7"/>',
  expert: '<circle cx="12" cy="8.25" r="3.75"/><path d="M5.25 19.5a6.75 6.75 0 0 1 13.5 0"/><path d="m15.75 13.4 1.4 1.4 3-3" stroke-linecap="round"/>',
  calendar: '<rect x="4" y="5.25" width="16" height="14.25" rx="1.5"/><path d="M4 9.75h16M8.25 3.75v3M15.75 3.75v3"/>',
  career: '<rect x="3.75" y="7.5" width="16.5" height="11.25" rx="1.5"/><path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.75 12.75h16.5"/>',
  layers: '<path d="m12 3.75 8.25 4.5L12 12.75 3.75 8.25Z"/><path d="m4.5 12.5 7.5 4.17 7.5-4.17M4.5 16.25l7.5 4.17 7.5-4.17"/>',
  shield: '<path d="M12 3.75 5.25 6.4v5.1c0 4.03 2.86 7.76 6.75 8.75 3.89-.99 6.75-4.72 6.75-8.75V6.4Z"/><path d="m9 11.75 2.25 2.25L15.5 9.5"/>',
  target: '<circle cx="12" cy="12" r="8.25"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
  users: '<circle cx="9.5" cy="8.5" r="3.25"/><path d="M4 19a5.5 5.5 0 0 1 11 0"/><path d="M15.75 5.6a3.25 3.25 0 0 1 0 5.8M16.5 14.2A5.5 5.5 0 0 1 20 19"/>',
  chevronDown: '<path d="m7 10 5 5 5-5"/>',
  play: '<path d="M8.5 6.8v10.4L17.5 12Z" stroke-linejoin="round"/>',
  mail: '<rect x="3.75" y="5.25" width="16.5" height="13.5" rx="1.5"/><path d="m4.5 7 7.5 5.6L19.5 7"/>',
  bolt: '<path d="M13.25 3.75 5.5 13.5h5.75l-.5 6.75 7.75-9.75H12.75Z" stroke-linejoin="round"/>',
  zoom:
    '<rect x="2.5" y="6.5" width="13" height="11" rx="2.5"/><path d="m15.5 10.5 5.5-3v9l-5.5-3z" stroke-linejoin="round"/>',
  meet:
    '<rect x="2.5" y="7.5" width="2.75" height="9" rx="1.375"/><rect x="7" y="7.5" width="8.5" height="9" rx="1.5"/><path d="m15.5 11 5.5-3v9l-5.5-3z" stroke-linejoin="round"/>',
  sparkle: '<path d="M12 4.5c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6Z" stroke-linejoin="round"/>',
  compass: '<circle cx="12" cy="12" r="8.25"/><path d="m14.75 9.25-1.5 4-4 1.5 1.5-4Z" stroke-linejoin="round"/>',
  home: '<path d="M4.5 10.5 12 4.5l7.5 6v8.25a.75.75 0 0 1-.75.75h-4.25V14.5H9.5V19.5H5.25a.75.75 0 0 1-.75-.75Z" stroke-linejoin="round"/>'
};

function icon(name, cls = '') {
  const paths = ICONS[name] || '';
  const classAttr = cls ? ` class="${escapeHtml(cls)}"` : '';
  return (
    `<svg${classAttr} width="20" height="20" viewBox="0 0 24 24" fill="none" ` +
    `stroke="currentColor" stroke-width="1.5" stroke-linecap="round" ` +
    `aria-hidden="true" focusable="false">${paths}</svg>`
  );
}

/* -------------------------------------------------------------- buttons */

function buttonPrimary(href, label, extraClass = '') {
  const external = /^https?:/i.test(href)
    ? ' target="_blank" rel="noopener noreferrer"'
    : '';
  return `<a class="btn btn-primary${extraClass ? ' ' + extraClass : ''}" href="${href}"${external}>${label}</a>`;
}

function buttonSecondary(href, label, extraClass = '') {
  return `<a class="btn btn-secondary${extraClass ? ' ' + extraClass : ''}" href="${href}">${label}</a>`;
}

function whatsappButton(course, label = 'Ask About This Course', extraClass = '', message = null) {
  const href = course
    ? courseWaLink(course, message)
    : waLink(
        "Hi, I'd like to know more about your courses and which one fits my goal. Could you please share the details?"
      );
  return (
    `<a class="btn btn-whatsapp${extraClass ? ' ' + extraClass : ''}" href="${href}" ` +
    `target="_blank" rel="noopener noreferrer">${icon('whatsapp')}<span>${label}</span></a>`
  );
}

/* -------------------------------------------------------------- pieces */

function sectionHeading({ eyebrow, title, text = '', align = 'left', id = '', level = 2 }) {
  const alignCls = align === 'center' ? ' section-head--center' : '';
  const idAttr = id ? ` id="${id}"` : '';
  const tag = level === 1 ? 'h1' : 'h2';
  return `
    <header class="section-head${alignCls}"${idAttr} data-animate>
      ${eyebrow ? `<p class="eyebrow">${escapeHtml(eyebrow)}</p>` : ''}
      <${tag} class="section-title">${title}</${tag}>
      ${text ? `<p class="section-text">${text}</p>` : ''}
    </header>`;
}

function metaItem(iconName, label, value) {
  return `
    <span class="meta-item">
      ${icon(iconName)}
      <span class="meta-item__text">
        <span class="meta-item__label">${escapeHtml(label)}</span>
        <span class="meta-item__value">${escapeHtml(value)}</span>
      </span>
    </span>`;
}

function levelBadge(level) {
  return `<span class="chip chip--level">${escapeHtml(level)}</span>`;
}

function categoryChip(category) {
  return `<span class="chip chip--category">${escapeHtml(category)}</span>`;
}

function museChip() {
  return `<span class="chip chip--muse">${icon('sparkle')}<span>Muse AI account free</span></span>`;
}

function museCallout() {
  return `
    <div class="muse-callout">
      <span class="muse-callout__icon" aria-hidden="true">${icon('sparkle')}</span>
      <div class="muse-callout__body">
        <p class="muse-callout__title">Muse AI account included free</p>
        <p class="muse-callout__text">Every enrolment comes with a free Muse AI account — the tool we use to build systems faster, at no extra cost.</p>
      </div>
    </div>`;
}

/* --------------------------------------------------------- course card */

function courseCard(course) {
  const isSoon = Boolean(course.comingSoon);
  const href = `/courses/${course.slug}/`;
  const price = isSoon
    ? `<span class="course-card__price price-soon">Coming soon</span>`
    : course.price !== null && course.price !== undefined
    ? `<span class="course-card__price">${
        course.originalPrice
          ? `<s class="price-old">${formatPrice(course.originalPrice)}</s>`
          : ''
      }<span class="price-now">${formatPrice(course.price)}</span></span>`
    : `<span class="course-card__price course-card__price--muted">Contact for pricing</span>`;

  const soonHref = waLink(
    `Hi! I'm interested in ${course.title}. Is it available yet? Please let me know when it starts.`
  );

  const media = isSoon
    ? `<div class="course-card__media">
        <img src="${course.image}" alt="" width="640" height="360" loading="lazy" decoding="async">
        <span class="course-card__status">Coming soon</span>
        <span class="course-card__code">${escapeHtml(course.code)}</span>
        <div class="course-card__soon">
          <p class="course-card__soon-text"><strong>Pending course</strong> — this course is coming soon. Message us on WhatsApp if you're interested.</p>
          <a class="btn btn-whatsapp course-card__soon-cta" href="${soonHref}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}<span>Ask on WhatsApp</span></a>
        </div>
      </div>`
    : `<a class="course-card__media" href="${href}" tabindex="-1" aria-hidden="true">
        <img src="${course.image}" alt="" width="640" height="360" loading="lazy" decoding="async">
        <span class="course-card__code">${escapeHtml(course.code)}</span>
      </a>`;

  const title = isSoon
    ? `<h3 class="course-card__title">${escapeHtml(course.title)}</h3>`
    : `<h3 class="course-card__title"><a href="${href}">${escapeHtml(course.title)}</a></h3>`;

  const cta = isSoon
    ? ''
    : `<a class="course-card__cta" href="${href}">
            View Course ${icon('arrowRight')}
          </a>`;

  return `
    <article class="course-card${isSoon ? ' course-card--static' : ''}" data-course-card data-animate data-category="${escapeHtml(course.category)}" data-title="${escapeHtml(course.title.toLowerCase())}">
      ${media}
      <div class="course-card__body">
        <div class="course-card__top">
          ${categoryChip(course.category)}
          ${levelBadge(course.level)}
        </div>
        ${title}
        <ul class="course-card__meta">
          <li>${icon('clock')}<span>${escapeHtml(course.duration)}</span></li>
          <li>${icon('layers')}<span>${course.curriculum.length} modules</span></li>
          ${course.enrolled ? `<li>${icon('users')}<span>${course.enrolled} enrolled</span></li>` : ''}
        </ul>
        <p class="course-card__muse">${icon('sparkle')}<span>Muse AI account included free</span></p>
        ${
          isSoon
            ? `<p class="course-card__soon-note">Coming soon — if you're interested, contact us on WhatsApp.</p>`
            : ''
        }
        <div class="course-card__footer">
          ${price}
          ${
            isSoon
              ? `<a class="course-card__soon-link" href="${soonHref}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}<span>Ask on WhatsApp</span></a>`
              : cta
          }
        </div>
      </div>
    </article>`;
}

/* ------------------------------------------------------------ accordion */

function accordion(items, groupName) {
  return `
    <div class="accordion" data-accordion="${escapeHtml(groupName)}" data-animate>
      ${items
        .map(
          (item, i) => `
        <details class="accordion__item"${i === 0 && groupName === 'curriculum' ? ' open' : ''}>
          <summary class="accordion__summary">
            ${item.index === false ? '' : `<span class="accordion__index">${escapeHtml(item.index || String(i + 1).padStart(2, '0'))}</span>`}
            <span class="accordion__heading">
              <span class="accordion__title">${escapeHtml(item.title)}</span>
              ${item.description ? `<span class="accordion__desc">${escapeHtml(item.description)}</span>` : ''}
            </span>
            <span class="accordion__chevron">${icon('chevronDown')}</span>
          </summary>
          <div class="accordion__panel">
            ${
              item.lessons && item.lessons.length
                ? `<p class="accordion__panel-label">Lessons</p>
                   <ul class="lesson-list">
                     ${item.lessons
                       .map(
                         (lesson) =>
                           `<li class="lesson-list__item"><span class="lesson-list__icon">${icon('play')}</span>${escapeHtml(lesson)}</li>`
                       )
                       .join('')}
                   </ul>`
                : item.answer
                  ? `<div class="accordion__answer"><p>${escapeHtml(item.answer)}</p></div>`
                  : ''
            }
          </div>
        </details>`
        )
        .join('')}
    </div>`;
}

/* ----------------------------------------------------------- outcome list */

function outcomeList(outcomes) {
  return `
    <ul class="outcome-list">
      ${outcomes
        .map(
          (o) => `
        <li class="outcome-list__item">
          <span class="outcome-list__icon">${icon('check')}</span>
          <span>${escapeHtml(o)}</span>
        </li>`
        )
        .join('')}
    </ul>`;
}

/* ----------------------------------------------------------- benefit grid */

function benefitGrid(benefits) {
  const icons = ['target', 'expert', 'shield', 'bolt'];
  return `
    <ul class="benefit-grid">
      ${benefits
        .map(
          (b, i) => `
        <li class="benefit-card">
          <span class="benefit-card__index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <span class="benefit-card__icon">${icon(icons[i % icons.length])}</span>
          <h3 class="benefit-card__title">${escapeHtml(b.title)}</h3>
          <p class="benefit-card__text">${escapeHtml(b.text)}</p>
        </li>`
        )
        .join('')}
    </ul>`;
}

/* -------------------------------------------------------------- cta band */

function ctaBand({
  title = 'Ready to Build a Skill That Pays?',
  text = 'Pick the course that fits your goal, or message us on WhatsApp and we will help you choose — it only takes a few minutes.',
  ctaLabel = 'Consult Now',
  ctaHref = waLink(
    "Hi, I'd like a consultation about your courses. Could you please help me choose the right one?"
  ),
  course = null,
  altCta = null
} = {}) {
  const isWhatsApp = course !== null;
  const cta = isWhatsApp
    ? course.comingSoon
      ? whatsappButton(
          course,
          'Get Notified on WhatsApp',
          '',
          `Hi! Please notify me when ${course.title} launches.`
        )
      : whatsappButton(course, 'Enrol on WhatsApp')
    : buttonPrimary(ctaHref, ctaLabel);

  const action = altCta
    ? `<div class="cta-band__action cta-band__action--stacked">${cta}${buttonSecondary(
        altCta.href,
        altCta.label
      )}</div>`
    : `<div class="cta-band__action">${cta}</div>`;

  return `
    <div class="cta-band" data-animate>
      <div class="cta-band__glow" aria-hidden="true"></div>
      <div class="cta-band__grid" aria-hidden="true"></div>
      <div class="cta-band__copy">
        <p class="cta-band__kicker"><span class="cta-band__pulse" aria-hidden="true"></span>Start building</p>
        <h2 class="cta-band__title">${escapeHtml(title)}</h2>
        <p class="cta-band__text">${escapeHtml(text)}</p>
        ${action}
      </div>
      <div class="cta-band__visual" aria-hidden="true">
        <span class="cta-band__orbit cta-band__orbit--outer"></span>
        <span class="cta-band__orbit cta-band__orbit--inner"></span>
        <span class="cta-band__core">${icon('play')}</span>
        <span class="cta-band__float cta-band__float--spark">${icon('sparkle')}</span>
        <span class="cta-band__float cta-band__float--wa">${icon('whatsapp')}</span>
        <span class="cta-band__float cta-band__float--check">${icon('check')}</span>
      </div>
    </div>`;
}

/* ------------------------------------------------------- bundle offer */

function bundleToggle() {
  return `
    <div class="bundle-bar" data-bundle-toggle>
      <span class="bundle-bar__label">Choose your path</span>
      <div class="bundle-switch" role="group" aria-label="Choose single courses or the faceless bundle">
        <span class="bundle-switch__thumb" aria-hidden="true"></span>
        <button class="bundle-switch__option is-active" type="button" data-bundle-mode="single" aria-pressed="true">Single course</button>
        <button class="bundle-switch__option" type="button" data-bundle-mode="bundle" aria-pressed="false">
          <span class="bundle-switch__label-long">Faceless bundle</span>
          <span class="bundle-switch__label-short">Bundle</span>
          <span class="bundle-switch__badge">Save ${escapeHtml(formatPrice(bundle.savings))}</span>
        </button>
      </div>
    </div>`;
}

function bundlePanel() {
  const message = `Hi! I want the ${bundle.title} — all 3 faceless courses (TikTok, YouTube and Instagram) for ${formatPrice(bundle.price)}. How do I enrol?`;

  const items = bundle.items
    .map(
      (c) => `
        <li class="bundle-card__item">
          <span class="bundle-card__check" aria-hidden="true">${icon('check')}</span>
          <a class="bundle-card__link" href="/courses/${c.slug}/">
            <img class="bundle-card__thumb" src="${c.image}" alt="" width="64" height="36" loading="lazy" decoding="async">
            <span class="bundle-card__name">${escapeHtml(c.title)}</span>
          </a>
          <span class="bundle-card__dur">${escapeHtml(c.duration)}</span>
        </li>`
    )
    .join('');

  return `
    <article class="bundle-card" data-bundle-panel hidden data-animate>
      <div class="bundle-card__main">
        <div class="bundle-card__head">
          <span class="chip chip--bundle">Bundle deal</span>
          <h3 class="bundle-card__title">All 3 faceless courses. One price.</h3>
          <p class="bundle-card__text">Build the full faceless content system — TikTok, YouTube and Instagram — in one pack, and save ${escapeHtml(formatPrice(bundle.savings))} while you learn by doing.</p>
        </div>
        <ul class="bundle-card__list">${items}</ul>
        <p class="bundle-card__muse">
          <span class="muse-logo">
            <img class="muse-logo__img" src="/images/muse-logo.png" alt="" width="26" height="26" loading="lazy" decoding="async">
            <span class="muse-logo__word">Muse</span>
          </span>
          <span class="bundle-card__muse-text"><strong>AI account included free</strong> with the bundle</span>
        </p>
      </div>
      <div class="bundle-card__buy">
        <p class="bundle-card__deal">
          <span class="bundle-card__compare">3 courses separately <s class="price-old">${escapeHtml(formatPrice(bundle.comparePrice))}</s></span>
          <span class="bundle-card__price">${escapeHtml(formatPrice(bundle.price))}</span>
        </p>
        <span class="bundle-card__save">You save ${escapeHtml(formatPrice(bundle.savings))}</span>
        <a class="btn btn-whatsapp btn--lg bundle-card__cta" href="${waLink(message)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}<span>Get the Bundle</span></a>
        <p class="bundle-card__note">Live classes · Pay on WhatsApp · Practitioner support</p>
      </div>
    </article>`;
}

/* --------------------------------------------------------- bundle popup */

function bundlePopup() {
  const message = `Hi! I want the ${bundle.title} — all 3 faceless courses (TikTok, YouTube and Instagram) for ${formatPrice(bundle.price)}. How do I enrol?`;

  const items = bundle.items
    .map(
      (c) => `
        <li class="promo-popup__item">
          <span class="promo-popup__check" aria-hidden="true">${icon('check')}</span>
          <img class="promo-popup__thumb" src="${c.image}" alt="" width="64" height="36" loading="lazy" decoding="async">
          <span class="promo-popup__item-name">${escapeHtml(c.title)}</span>
          <span class="promo-popup__item-dur">${escapeHtml(c.duration)}</span>
        </li>`
    )
    .join('');

  return `
  <div class="promo-popup" data-promo-popup hidden>
    <div class="promo-popup__backdrop" data-popup-close></div>
    <div class="promo-popup__card" role="dialog" aria-modal="true" aria-labelledby="promo-popup-title">
      <button class="promo-popup__close" type="button" data-popup-close aria-label="Close offer">${icon('close')}</button>
      <div class="promo-popup__head">
        <span class="chip chip--bundle">Bundle deal</span>
        <span class="promo-popup__kicker">Limited-time offer</span>
      </div>
      <h2 class="promo-popup__title" id="promo-popup-title">All 3 faceless courses. One price.</h2>
      <p class="promo-popup__text">Build the full TikTok, YouTube and Instagram content system in one pack — with a <strong>Muse AI account included free</strong>.</p>
      <ul class="promo-popup__list">${items}</ul>
      <p class="promo-popup__muse">
        <span class="muse-logo">
          <img class="muse-logo__img" src="/images/muse-logo.png" alt="" width="24" height="24" loading="lazy" decoding="async">
          <span class="muse-logo__word">Muse</span>
        </span>
        <span class="promo-popup__muse-text"><strong>AI account included free</strong></span>
      </p>
      <div class="promo-popup__deal">
        <div class="promo-popup__deal-copy">
          <span class="promo-popup__compare">3 courses separately <s class="price-old">${escapeHtml(formatPrice(bundle.comparePrice))}</s></span>
          <span class="promo-popup__save">You save ${escapeHtml(formatPrice(bundle.savings))}</span>
        </div>
        <span class="promo-popup__price">${escapeHtml(formatPrice(bundle.price))}</span>
      </div>
      <a class="btn btn-whatsapp btn--lg promo-popup__cta" href="${waLink(message)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}<span>Get the Bundle</span></a>
      <button class="promo-popup__dismiss" type="button" data-popup-close>Maybe later</button>
      <p class="promo-popup__note">Muse AI account free · Live classes · Pay on WhatsApp · Learn by doing</p>
    </div>
  </div>`;
}

/* ------------------------------------------------------------ breadcrumb */

function breadcrumb(items) {
  return `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <ol class="breadcrumb__list">
        ${items
          .map((item, i) => {
            const last = i === items.length - 1;
            return `<li class="breadcrumb__item">${
              last
                ? `<span aria-current="page">${escapeHtml(item.label)}</span>`
                : `<a href="${item.href}">${escapeHtml(item.label)}</a>`
            }</li>`;
          })
          .join('<li class="breadcrumb__sep" aria-hidden="true">/</li>')}
      </ol>
    </nav>`;
}

module.exports = {
  icon,
  buttonPrimary,
  buttonSecondary,
  whatsappButton,
  sectionHeading,
  metaItem,
  levelBadge,
  categoryChip,
  museChip,
  museCallout,
  courseCard,
  accordion,
  outcomeList,
  benefitGrid,
  ctaBand,
  breadcrumb,
  bundleToggle,
  bundlePanel,
  bundlePopup
};
