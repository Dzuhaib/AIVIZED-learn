'use strict';

const { courses } = require('./courses');

/** All three faceless courses sold together at one price. */
const BUNDLE_PRICE = 5000;

const bundle = (() => {
  const items = courses.filter(
    (c) => c.category === 'Faceless Automation' && !c.comingSoon
  );
  const comparePrice = items.reduce((sum, c) => sum + (c.price || 0), 0);
  const regularPrice = items.reduce(
    (sum, c) => sum + (c.originalPrice || c.price || 0),
    0
  );

  return {
    title: 'Faceless Automation Bundle',
    price: BUNDLE_PRICE,
    comparePrice,
    regularPrice,
    savings: comparePrice - BUNDLE_PRICE,
    items
  };
})();

module.exports = { bundle };
