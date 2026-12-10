'use strict';

const fs = require('fs');
const path = require('path');
const site = require('../config/site');

const DIST = path.join(__dirname, '..', 'dist');
const errors = [];
const warnings = [];

function listHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function resolveInternal(urlPath) {
  let p = urlPath.split('?')[0].split('#')[0];
  if (p.endsWith('/')) p += 'index.html';
  const target = path.normalize(path.join(DIST, p));
  return target.startsWith(DIST) && fs.existsSync(target);
}

const files = listHtml(DIST);
let waLinks = 0;
let jsonLdBlocks = 0;

for (const file of files) {
  const rel = path.relative(DIST, file).split(path.sep).join('/');
  const html = fs.readFileSync(file, 'utf8');

  // internal links & assets
  const attrRe = /(?:href|src)="([^"]+)"/g;
  let m;
  while ((m = attrRe.exec(html))) {
    const val = m[1];
    if (val.startsWith('/') && !val.startsWith('//')) {
      if (!resolveInternal(val)) errors.push(`${rel}: broken internal ref ${val}`);
    }
  }

  // WhatsApp links
  const waRe = /https:\/\/wa\.me\/(\d+)\?text=([^"]*)/g;
  while ((m = waRe.exec(html))) {
    waLinks += 1;
    if (m[1] !== site.whatsappNumber) {
      errors.push(`${rel}: WhatsApp number mismatch ${m[1]}`);
    }
    let decoded = '';
    try {
      decoded = decodeURIComponent(m[2].replace(/\+/g, ' '));
    } catch {
      errors.push(`${rel}: WhatsApp message not URL-encoded`);
    }
    if (m[2].includes(' ')) errors.push(`${rel}: WhatsApp message contains raw spaces`);
    if (decoded && !decoded.trim()) errors.push(`${rel}: empty WhatsApp message`);
  }

  // every wa.me link must carry a pre-filled text parameter
  const allWa = html.match(/https:\/\/wa\.me\/[^"']*/g) || [];
  const waWithText = html.match(/https:\/\/wa\.me\/\d+\?text=[^"']*/g) || [];
  if (allWa.length !== waWithText.length) {
    errors.push(`${rel}: ${allWa.length - waWithText.length} wa.me link(s) missing text parameter`);
  }

  // JSON-LD validity
  const ldRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  while ((m = ldRe.exec(html))) {
    jsonLdBlocks += 1;
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD — ${e.message}`);
    }
  }

  // SEO basics
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${rel}: missing <title>`);
  if (!/<meta name="description" content="[^"]{50,}"/.test(html)) {
    errors.push(`${rel}: missing/short meta description`);
  }
  if (!/<link rel="canonical" href="https:\/\//.test(html)) errors.push(`${rel}: missing canonical`);
  if (!/property="og:title"/.test(html)) errors.push(`${rel}: missing og:title`);
  if (!/property="og:image"/.test(html)) errors.push(`${rel}: missing og:image`);

  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) errors.push(`${rel}: expected exactly 1 <h1>, found ${h1s.length}`);

  if (/<h1[^>]*>[\s\S]*?<h1/.test(html)) errors.push(`${rel}: nested h1`);

  // heading order sanity: no h3 before any h2 in main? (soft check → warning)
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  if (mainMatch) {
    const headings = [...mainMatch[1].matchAll(/<h([1-6])[\s>]/g)].map((x) => Number(x[1]));
    let prev = 0;
    for (const lvl of headings) {
      if (prev && lvl > prev + 1) {
        warnings.push(`${rel}: heading jumps h${prev} → h${lvl}`);
        break;
      }
      prev = lvl;
    }
  }

  // images need alt attribute
  const imgRe = /<img [^>]*>/g;
  while ((m = imgRe.exec(html))) {
    if (!/\balt="/.test(m[0])) errors.push(`${rel}: img without alt — ${m[0].slice(0, 80)}`);
  }
}

// sitemap sanity
const sitemap = path.join(DIST, 'sitemap.xml');
if (!fs.existsSync(sitemap)) errors.push('sitemap.xml missing');
else {
  const xml = fs.readFileSync(sitemap, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]);
  if (locs.length !== files.length - 1) {
    warnings.push(`sitemap has ${locs.length} urls, ${files.length} html files (404 excluded expected)`);
  }
  for (const loc of locs) {
    const p = loc.replace(site.siteUrl, '');
    if (!resolveInternal(p.endsWith('/') ? p : p)) errors.push(`sitemap: unresolvable ${loc}`);
  }
}

console.log(`Verified ${files.length} HTML files, ${waLinks} WhatsApp links, ${jsonLdBlocks} JSON-LD blocks.`);
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  warnings.forEach((w) => console.log('  ! ' + w));
}
if (errors.length) {
  console.log(`\nErrors (${errors.length}):`);
  errors.forEach((e) => console.log('  x ' + e));
  process.exit(1);
}
console.log('All checks passed.');
