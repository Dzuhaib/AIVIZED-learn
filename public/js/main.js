(function () {
  'use strict';

  /* ------------------------------------------- hero: GhostFibers effect */

  var fiberHost = document.querySelector('[data-ghost-fibers]');
  if (fiberHost && window.GhostFibers) {
    window.GhostFibers.init(fiberHost, {
      glowColor: '#8b5cf6',
      secondaryColor: '#a78bfa',
      speed: 0.4,
      threads: 72,
      particles: 0.4,
      sparkle: 0.45,
      glow: 0.7,
      brightness: 0.95,
      vignette: 0.4,
      grain: 0.05,
      depthOfField: 0.9,
      hoverEffect: 'focus',
      mouseStrength: 0.7,
      pulseOnClick: true
    });
  }

  /* ------------------------------------------------ mobile navigation */

  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('site-nav');

  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* -------------------------------------------- bundle offer toggle */

  var bundleActive = false;
  var bundleBar = document.querySelector('[data-bundle-toggle]');

  if (bundleBar) {
    var bundleThumb = bundleBar.querySelector('.bundle-switch__thumb');
    var bundleButtons = Array.prototype.slice.call(
      bundleBar.querySelectorAll('[data-bundle-mode]')
    );
    var bundleSingle = Array.prototype.slice.call(
      document.querySelectorAll('[data-bundle-single]')
    );
    var bundlePanels = Array.prototype.slice.call(
      document.querySelectorAll('[data-bundle-panel]')
    );

    var positionBundleThumb = function () {
      if (!bundleThumb || !bundleButtons.length) return;
      var active =
        bundleBar.querySelector('[data-bundle-mode].is-active') ||
        bundleButtons[0];
      bundleThumb.style.width = active.offsetWidth + 'px';
      bundleThumb.style.transform =
        'translateX(' + (active.offsetLeft - 4) + 'px)';
    };

    var setBundleMode = function (mode) {
      bundleActive = mode === 'bundle';
      bundleBar.classList.toggle('is-bundle', bundleActive);
      bundleButtons.forEach(function (btn) {
        var isActive = btn.getAttribute('data-bundle-mode') === mode;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
      bundleSingle.forEach(function (el) {
        el.hidden = bundleActive;
      });
      bundlePanels.forEach(function (el) {
        el.hidden = !bundleActive;
      });
      positionBundleThumb();
      if (!bundleActive && typeof applyFilters === 'function' && grid) {
        applyFilters();
      }
    };

    bundleButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setBundleMode(btn.getAttribute('data-bundle-mode'));
      });
    });

    positionBundleThumb();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(positionBundleThumb);
    }
    window.addEventListener('resize', positionBundleThumb);

    if (window.URLSearchParams) {
      var bundleParams = new URLSearchParams(window.location.search);
      if (bundleParams.has('bundle')) setBundleMode('bundle');
    }
  }

  /* -------------------------------------------- bundle promo popup */

  var promoPopup = document.querySelector('[data-promo-popup]');
  if (promoPopup) {
    var PROMO_KEY = 'aivized:bundle-popup';
    var PROMO_INTERVAL = 24 * 60 * 60 * 1000;
    var promoLast = null;

    try {
      promoLast = window.localStorage.getItem(PROMO_KEY);
    } catch (err) {
      promoLast = null;
    }

    var promoDue =
      !promoLast || Date.now() - Number(promoLast) >= PROMO_INTERVAL;

    var promoHide = function () {
      promoPopup.classList.remove('is-visible');
      document.body.classList.remove('popup-open');
      promoPopup.hidden = true;
    };

    var promoShow = function () {
      promoPopup.hidden = false;
      promoPopup.classList.add('is-visible');
      document.body.classList.add('popup-open');
      try {
        window.localStorage.setItem(PROMO_KEY, String(Date.now()));
      } catch (err) {
        /* storage unavailable — never block the offer */
      }
      var closeBtn = promoPopup.querySelector('.promo-popup__close');
      if (closeBtn) closeBtn.focus();
    };

    if (promoDue) {
      window.setTimeout(promoShow, 6000);
    }

    promoPopup.addEventListener('click', function (event) {
      if (event.target.closest('[data-popup-close]')) promoHide();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !promoPopup.hidden) promoHide();
    });
  }

  /* -------------------------------------------- offer countdown */

  var countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    var cdTarget = new Date(countdown.getAttribute('data-countdown')).getTime();
    var cdNodes = {};
    Array.prototype.slice
      .call(countdown.querySelectorAll('[data-cd]'))
      .forEach(function (node) {
        cdNodes[node.getAttribute('data-cd')] = node;
      });

    var cdPad = function (value, size) {
      return String(value).padStart(size, '0');
    };

    var cdSet = function (key, value) {
      var node = cdNodes[key];
      if (!node || node.textContent === value) return;
      node.textContent = value;
      node.classList.remove('is-tick');
      void node.offsetWidth;
      node.classList.add('is-tick');
    };

    var cdTick = function () {
      var diff = Math.max(0, cdTarget - Date.now());
      cdSet('d', cdPad(Math.floor(diff / 86400000), 2));
      cdSet('h', cdPad(Math.floor((diff % 86400000) / 3600000), 2));
      cdSet('m', cdPad(Math.floor((diff % 3600000) / 60000), 2));
      cdSet('s', cdPad(Math.floor((diff % 60000) / 1000), 2));
    };

    cdTick();
    window.setInterval(cdTick, 1000);
  }

  /* -------------------------------------------- animated content */

  var animateTargets = Array.prototype.slice.call(
    document.querySelectorAll('[data-animate]')
  );

  if (animateTargets.length) {
    document.documentElement.classList.add('animate-ready');

    var prefersReduced = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      animateTargets.forEach(function (el) {
        el.classList.add('is-in');
      });
    } else {
      var siblingCounts = new Map();

      animateTargets.forEach(function (el) {
        var parent = el.parentNode;
        var index = siblingCounts.get(parent) || 0;

        if (index > 0) {
          el.style.setProperty(
            '--animate-delay',
            Math.min(index * 70, 350) + 'ms'
          );
        }

        siblingCounts.set(parent, index + 1);
      });

      var animateObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              animateObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
      );

      animateTargets.forEach(function (el) {
        animateObserver.observe(el);
      });
    }
  }

  /* -------------------------------------------- course catalogue filter */

  var grid = document.querySelector('[data-course-grid]');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-course-card]'));
  var searchInput = document.querySelector('[data-course-search]');
  var filterButtons = Array.prototype.slice.call(
    document.querySelectorAll('.catalog-toolbar [data-filter], [data-filter-reset]')
  );
  var countEl = document.querySelector('[data-course-count]');
  var emptyEl = document.querySelector('[data-course-empty]');

  var activeFilter = 'all';
  var query = '';

  function applyFilters() {
    var visible = 0;

    cards.forEach(function (card) {
      var category = card.getAttribute('data-category') || '';
      var haystack = (
        (card.getAttribute('data-title') || '') +
        ' ' +
        category.toLowerCase() +
        ' ' +
        ((card.querySelector('.course-card__desc') || {}).textContent || '').toLowerCase()
      );

      var matchesFilter = activeFilter === 'all' || category === activeFilter;
      var matchesQuery = !query || haystack.indexOf(query) !== -1;
      var show = matchesFilter && matchesQuery;

      card.hidden = !show;
      if (show) visible += 1;
    });

    if (countEl) {
      countEl.textContent =
        'Showing ' + visible + ' of ' + cards.length + ' course' + (cards.length === 1 ? '' : 's');
    }

    if (emptyEl) emptyEl.hidden = bundleActive || visible !== 0;
    if (grid) grid.hidden = bundleActive || visible === 0;
  }

  function setActiveFilter(value) {
    activeFilter = value;
    document.querySelectorAll('.filter-chip').forEach(function (chip) {
      var isActive = (chip.getAttribute('data-filter') || '') === value;
      chip.classList.toggle('is-active', isActive);
      chip.setAttribute('aria-pressed', String(isActive));
    });
    applyFilters();
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      query = searchInput.value.trim().toLowerCase();
      applyFilters();
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var value = button.hasAttribute('data-filter-reset')
        ? 'all'
        : button.getAttribute('data-filter');

      if (value === 'all' && searchInput) {
        searchInput.value = '';
        query = '';
      }
      setActiveFilter(value);
    });
  });

  applyFilters();
})();
