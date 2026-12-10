'use strict';

const site = require('../../config/site');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatPrice(price, currency = site.currency) {
  if (price === null || price === undefined) return '';
  const n = Number(price);
  const grouped = Number.isFinite(n) ? n.toLocaleString('en-US') : String(price);
  if (currency === 'USD') return `$${grouped}`;
  if (currency === 'PKR') return `Rs ${grouped}`;
  return `${currency} ${grouped}`;
}

/** Direct WhatsApp conversation link with a pre-filled message. */
function waLink(message) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** WhatsApp CTA for a specific course — message includes the course name. */
function courseWaLink(course, customMessage) {
  const message =
    customMessage ||
    `Hi, I'm interested in enrolling in ${course.title}. Could you please share more details?`;
  return waLink(message);
}

function absoluteUrl(path) {
  return `${site.siteUrl}${path}`;
}

module.exports = { escapeHtml, formatPrice, waLink, courseWaLink, absoluteUrl };
