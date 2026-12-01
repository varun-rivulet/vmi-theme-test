const SLIDER_DEFAULTS = {
  testimonial: [1, 1, 1, 1, 1],
  feature: [3, 3, 3, 2, 1],
  logo: [6, 5, 4, 3, 2]
};

const SLIDER_TIERS = ['desktop', 'largeLaptop', 'laptop', 'tablet', 'mobile'];

const getSlideCounts = (el, mode) => {
  const defaults = SLIDER_DEFAULTS[mode] || SLIDER_DEFAULTS.feature;
  return SLIDER_TIERS.map((tier, index) => {
    const key = `slides${tier.charAt(0).toUpperCase()}${tier.slice(1)}`;
    const value = parseFloat(el.dataset[key]);
    return Number.isFinite(value) && value > 0 ? value : defaults[index];
  });
};

const resolveSliderLength = (el, property) => {
  const probe = document.createElement('div');
  probe.style.cssText = `position:absolute;visibility:hidden;width:var(${property})`;
  el.appendChild(probe);
  const width = probe.getBoundingClientRect().width;
  probe.remove();
  return width || 0;
};

const initSliders = (root = document) => {
  if (typeof Swiper === 'undefined') return;
  root.querySelectorAll('[data-slider]').forEach((el) => {
    if (el.dataset.sliderInit === 'true') return;
    const mode = el.dataset.slider || 'feature';
    const scope = el.closest('[data-slider-scope]') || el.parentElement;
    const slideCount = el.querySelectorAll('.swiper-slide').length;
    const [desktop, largeLaptop, laptop, tablet, mobile] = getSlideCounts(el, mode);
    const gapValue = parseFloat(getComputedStyle(el).getPropertyValue('--grid-gap'));
    const gap = Number.isFinite(gapValue) ? gapValue : resolveSliderLength(el, '--grid-gap');
    const peek = el.hasAttribute('data-slider-peek');
    const tierOptions = (perView) => ({ slidesPerView: peek ? 'auto' : perView, loop: slideCount > perView });
    const options = {
      watchOverflow: true,
      spaceBetween: gap,
      a11y: { enabled: true },
      ...tierOptions(mobile),
      breakpoints: {
        768: tierOptions(tablet),
        992: tierOptions(laptop),
        1201: tierOptions(largeLaptop),
        1367: tierOptions(desktop)
      }
    };
    const nextEl = scope.querySelector('[data-slider-next]');
    const prevEl = scope.querySelector('[data-slider-prev]');
    const paginationEl = scope.querySelector('[data-slider-pagination]');
    if (nextEl && prevEl) options.navigation = { nextEl, prevEl };
    if (paginationEl) options.pagination = { el: paginationEl, clickable: true };
    if (peek) {
      const peekOffset = () => resolveSliderLength(el, '--slider-peek-offset');
      options.slidesOffsetBefore = peekOffset;
      options.slidesOffsetAfter = peekOffset;
    }
    new Swiper(el, options);
    el.dataset.sliderInit = 'true';
  });
};

initSliders();

let resizeTimer = null;

const initSiteHeader = (root = document) => {
  root.querySelectorAll('[data-site-header]').forEach((header) => {
    if (header.dataset.siteHeaderInit === 'true') return;
    header.dataset.siteHeaderInit = 'true';

    const wrap = header.closest('.site-header-wrap');
    const isSticky = header.hasAttribute('data-sticky');
    if (isSticky && wrap) {
      wrap.classList.add('is-sticky');
      const setHeight = () => {
        if (header.classList.contains('is-nav-open')) return;
        document.documentElement.style.setProperty('--site-header-height', `${header.offsetHeight}px`);
      };
      setHeight();
      if (typeof ResizeObserver !== 'undefined') new ResizeObserver(setHeight).observe(header);
      else window.addEventListener('resize', setHeight);
    }

    const mobileQuery = window.matchMedia('(max-width: 991.98px)');
    const navToggle = header.querySelector('[data-header-toggle]');
    const items = Array.from(header.querySelectorAll('[data-header-item]'));
    const timers = new Map();
    let animTimer = null;
    const SUB_INTENT = 150;

    const clearTimer = (item) => {
      clearTimeout(timers.get(item));
      timers.delete(item);
    };

    const setTimer = (item, fn, ms) => {
      clearTimer(item);
      timers.set(item, setTimeout(() => { timers.delete(item); fn(); }, ms));
    };

    const getSubToggle = (item) => item.querySelector(':scope > :is(.site-header-item-row, .site-header-subitem-row) [data-header-sub-toggle]');
    const isMega = header.hasAttribute('data-mega');
    const isSubItem = (item) => item.classList.contains('site-header-subitem');

    const syncMega = () => {
      header.classList.toggle('is-mega-open', isMega && !mobileQuery.matches && items.some((item) => !isSubItem(item) && item.classList.contains('is-open')));
    };

    const placeFlyout = (item) => {
      const flyout = item.querySelector(':scope > .site-header-flyout');
      const flip = !mobileQuery.matches && !!flyout && item.getBoundingClientRect().right + flyout.offsetWidth > document.documentElement.clientWidth;
      if (!flyout || item.classList.contains('is-flip') === flip) return;
      flyout.style.transition = 'none';
      item.classList.toggle('is-flip', flip);
      void getComputedStyle(flyout).transform;
      flyout.style.transition = '';
    };

    const placeDropdown = (item) => {
      const dropdown = item.querySelector(':scope > .site-header-dropdown');
      if (!dropdown) return;
      dropdown.style.marginLeft = '';
      if (mobileQuery.matches) return;
      const edge = (item.closest('.site-header-bar') || document.documentElement).getBoundingClientRect().right;
      const overflow = dropdown.getBoundingClientRect().right - Math.min(edge, document.documentElement.clientWidth);
      if (overflow > 0) dropdown.style.marginLeft = -Math.ceil(overflow) + 'px';
    };

    const setItemOpen = (item, open) => {
      const toggle = getSubToggle(item);
      if (open && isSubItem(item)) placeFlyout(item);
      if (open && !isSubItem(item)) placeDropdown(item);
      item.classList.toggle('is-open', open);
      if (toggle) toggle.setAttribute('aria-expanded', String(open));
      if (!open) {
        delete item.dataset.hoverOpen;
        items.forEach((child) => {
          if (child === item || !item.contains(child)) return;
          clearTimer(child);
          if (child.classList.contains('is-open')) setItemOpen(child, false);
        });
      }
      syncMega();
    };

    const openSiblings = (item) => (item.parentElement ? Array.from(item.parentElement.children).filter((li) => li !== item && li.classList.contains('is-open')) : []);

    const markSwitch = (item) => {
      const siblings = openSiblings(item);
      if (!siblings.length || mobileQuery.matches) return;
      siblings.forEach((li) => li.classList.add('is-instant'));
      requestAnimationFrame(() => requestAnimationFrame(() => siblings.forEach((li) => li.classList.remove('is-instant'))));
    };

    const openFromHover = (item) => {
      markSwitch(item);
      closeItems(item);
      if (!item.classList.contains('is-open')) {
        setItemOpen(item, true);
        item.dataset.hoverOpen = 'true';
      }
    };

    const closeItems = (except) => {
      items.forEach((item) => {
        if (item !== except && !(except && item.contains(except)) && item.classList.contains('is-open')) setItemOpen(item, false);
      });
    };

    const setPanelTop = () => {
      header.style.setProperty('--site-header-bottom', `${Math.max(0, Math.round(header.getBoundingClientRect().bottom))}px`);
    };

    const setNavOpen = (open, animate = true) => {
      if (!navToggle) return;
      navToggle.setAttribute('aria-expanded', String(open));
      clearTimeout(animTimer);
      header.classList.toggle('is-nav-animating', animate);
      if (animate) animTimer = setTimeout(() => header.classList.remove('is-nav-animating'), 450);
      header.classList.toggle('is-nav-open', open);
      document.documentElement.classList.toggle('is-scroll-locked', open);
      if (open) setPanelTop();
      if (!open) closeItems();
    };

    if (navToggle) {
      navToggle.addEventListener('click', () => setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true'));
    }

    items.forEach((item) => {
      const toggle = getSubToggle(item);
      if (!toggle) return;

      const label = item.querySelector(':scope > :is(.site-header-item-row, .site-header-subitem-row) > .is-label');
      if (label) label.addEventListener('click', () => toggle.click());

      toggle.addEventListener('click', () => {
        if (item.dataset.hoverOpen === 'true') {
          delete item.dataset.hoverOpen;
          return;
        }
        const open = !item.classList.contains('is-open');
        clearTimer(item);
        if (open) markSwitch(item);
        closeItems(item);
        setItemOpen(item, open);
      });

      item.addEventListener('mouseenter', () => {
        if (mobileQuery.matches) return;
        clearTimer(item);
        if (!isSubItem(item)) return;
        if (item.classList.contains('is-open')) return;
        openSiblings(item).forEach(clearTimer);
        setTimer(item, () => openFromHover(item), SUB_INTENT);
      });

      const row = isSubItem(item) ? null : item.querySelector(':scope > .site-header-item-row');
      if (row) row.addEventListener('mouseenter', () => {
        if (mobileQuery.matches) return;
        clearTimer(item);
        openFromHover(item);
      });

      item.addEventListener('mouseleave', () => {
        if (mobileQuery.matches) return;
        clearTimer(item);
        if (!item.classList.contains('is-open')) {
          if (isSubItem(item)) openSiblings(item).forEach((li) => { if (!li.matches(':hover')) setTimer(li, () => setItemOpen(li, false), SUB_INTENT); });
          return;
        }
        setTimer(item, () => setItemOpen(item, false), isSubItem(item) ? SUB_INTENT : 200);
      });

      item.addEventListener('focusout', (event) => {
        if (mobileQuery.matches || item.contains(event.relatedTarget)) return;
        setItemOpen(item, false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      const focusInside = header.contains(document.activeElement);
      const openItems = items.filter((item) => item.classList.contains('is-open'));
      const openItem = openItems.find((item) => !openItems.some((other) => other !== item && item.contains(other)));
      if (openItem) {
        setItemOpen(openItem, false);
        const toggle = getSubToggle(openItem);
        if (focusInside && toggle) toggle.focus();
        return;
      }
      if (header.classList.contains('is-nav-open')) {
        setNavOpen(false);
        if (focusInside) navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (header.contains(event.target)) return;
      closeItems();
      if (header.classList.contains('is-nav-open')) setNavOpen(false);
    });

    mobileQuery.addEventListener('change', () => {
      setNavOpen(false, false);
      syncMega();
    });
    window.addEventListener('resize', () => {
      document.documentElement.classList.add('is-resizing');
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => document.documentElement.classList.remove('is-resizing'), 150);
      if (header.classList.contains('is-nav-open')) setPanelTop();
    });
  });
};

initSiteHeader();

const initHeaderSearch = (root = document) => {
  root.querySelectorAll('.site-header-search').forEach((form) => {
    if (form.dataset.searchInit === 'true') return;
    form.dataset.searchInit = 'true';
    const input = form.querySelector('input');
    const button = form.querySelector('button');
    const mobile = window.matchMedia('(max-width: 767.98px)');
    let closeTimer = null;
    const setOpen = (open) => {
      clearTimeout(closeTimer);
      if (open) {
        form.classList.remove('is-closing');
        form.classList.add('is-open');
        return;
      }
      if (!form.classList.contains('is-open') || form.classList.contains('is-closing')) return;
      form.classList.add('is-closing');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      closeTimer = setTimeout(() => form.classList.remove('is-open', 'is-closing'), reduced ? 0 : 200);
    };
    button.addEventListener('click', (event) => {
      if (!mobile.matches) return;
      if (form.classList.contains('is-open')) {
        if (input.value.trim()) return;
        event.preventDefault();
        setOpen(false);
        return;
      }
      event.preventDefault();
      setOpen(true);
      input.focus();
    });
    document.addEventListener('click', (event) => {
      if (!form.contains(event.target) && !input.value) setOpen(false);
    });
    form.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.focus();
    });
    mobile.addEventListener('change', () => setOpen(false));
  });
};

initHeaderSearch();

const initImageText = (root = document) => {
  root.querySelectorAll('[data-image-text]').forEach((section) => {
    if (section.dataset.imageTextInit === 'true') return;
    section.dataset.imageTextInit = 'true';
    section.querySelectorAll('[data-video]').forEach((frame) => {
      const button = frame.querySelector('[data-video-play]');
      const src = frame.dataset.videoSrc;
      if (!button || !src) return;
      button.addEventListener('click', () => {
        let player;
        if (frame.dataset.videoType === 'file') {
          player = document.createElement('video');
          player.controls = true;
          player.autoplay = true;
          player.playsInline = true;
          player.src = src;
        } else {
          player = document.createElement('iframe');
          player.src = src;
          player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
          player.allowFullscreen = true;
        }
        player.title = frame.dataset.videoTitle || 'Video';
        frame.replaceChildren(player);
        player.focus();
      });
    });
  });
};

initImageText();

const initCaseStudySelector = (root = document) => {
  root.querySelectorAll('[data-case-study-selector]').forEach((section) => {
    if (section.dataset.caseStudySelectorInit === 'true') return;
    section.dataset.caseStudySelectorInit = 'true';
    const select = section.querySelector('[data-case-study-filter]');
    if (!select) return;
    const status = section.querySelector('[data-case-study-status]');
    const cards = Array.from(section.querySelectorAll('[data-topic]'));
    const apply = () => {
      const value = select.value;
      let shown = 0;
      cards.forEach((card) => {
        const match = !value || card.dataset.topic === value;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (status) status.textContent = shown ? '' : status.dataset.noResults || '';
    };
    select.addEventListener('change', apply);
    apply();
  });
};

initCaseStudySelector();

const initEvents = (root = document) => {
  root.querySelectorAll('[data-events]').forEach((section) => {
    if (section.dataset.eventsInit === 'true') return;
    section.dataset.eventsInit = 'true';
    const cards = Array.from(section.querySelectorAll('[data-events-card]'));
    const setOpen = (card, open) => {
      card.classList.toggle('is-open', open);
      const toggle = card.querySelector('[data-events-toggle]');
      if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    cards.forEach((card) => {
      const toggle = card.querySelector('[data-events-toggle]');
      if (!toggle) return;
      toggle.addEventListener('click', () => {
        const open = !card.classList.contains('is-open');
        cards.forEach((other) => setOpen(other, other === card ? open : false));
        toggle.focus();
      });
    });
  });
};

initEvents();

const initTeam = (root = document) => {
  root.querySelectorAll('[data-team]').forEach((section) => {
    if (section.dataset.teamInit === 'true') return;
    section.dataset.teamInit = 'true';
    const closeBio = (panel, returnFocus) => {
      if (!panel || panel.hidden) return;
      const card = panel.previousElementSibling;
      panel.hidden = true;
      panel.classList.remove('is-open');
      if (card) {
        card.hidden = false;
        const opener = card.querySelector('[data-team-open]');
        if (opener) {
          opener.setAttribute('aria-expanded', 'false');
          if (returnFocus) opener.focus();
        }
      }
    };
    section.querySelectorAll('[data-team-open]').forEach((button) => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (!panel) return;
      const card = button.closest('[data-team-card]');
      button.addEventListener('click', () => {
        section.querySelectorAll('[data-team-bio].is-open').forEach((open) => closeBio(open, false));
        button.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        panel.classList.add('is-open');
        card.hidden = true;
        const close = panel.querySelector('[data-team-close]');
        if (close) close.focus();
      });
    });
    section.querySelectorAll('[data-team-close]').forEach((button) => {
      button.addEventListener('click', () => closeBio(button.closest('[data-team-bio]'), true));
    });
    section.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      const panel = event.target.closest('[data-team-bio].is-open');
      if (panel) closeBio(panel, true);
    });
  });
};

initTeam();

const initPartnerFeature = (root = document) => {
  root.querySelectorAll('[data-partner-feature]').forEach((section) => {
    if (section.dataset.partnerFeatureInit === 'true') return;
    const tabs = Array.from(section.querySelectorAll('[data-partner-tab]'));
    if (!tabs.length) return;
    section.dataset.partnerFeatureInit = 'true';
    const panels = tabs.map((tab) => section.querySelector(`#${tab.getAttribute('aria-controls')}`));
    const select = section.querySelector('[data-partner-filter]');
    const status = section.querySelector('[data-partner-status]');
    const nav = section.querySelector('[data-partner-nav]');
    const dots = section.querySelector('[data-partner-dots]');
    const visibleTabs = () => tabs.filter((tab) => !tab.hidden);
    const isSelected = (tab) => tab.getAttribute('aria-selected') === 'true';
    const renderDots = () => {
      const visible = visibleTabs();
      if (nav) nav.hidden = visible.length < 2;
      if (!dots) return;
      dots.replaceChildren(...visible.map((tab) => {
        const dot = document.createElement('span');
        dot.className = `partner-feature-dot${isSelected(tab) ? ' is-active' : ''}`;
        return dot;
      }));
    };
    const activate = (target, focus) => {
      tabs.forEach((tab, index) => {
        const on = tab === target;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        tab.classList.toggle('is-active', on);
        if (panels[index]) panels[index].hidden = !on;
      });
      if (focus) target.focus();
      renderDots();
    };
    const step = (direction) => {
      const visible = visibleTabs();
      if (!visible.length) return;
      const index = visible.findIndex(isSelected);
      activate(visible[(index + direction + visible.length) % visible.length], false);
    };
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (event) => {
        const visible = visibleTabs();
        const index = visible.indexOf(tab);
        const keys = {
          ArrowRight: visible[(index + 1) % visible.length],
          ArrowDown: visible[(index + 1) % visible.length],
          ArrowLeft: visible[(index - 1 + visible.length) % visible.length],
          ArrowUp: visible[(index - 1 + visible.length) % visible.length],
          Home: visible[0],
          End: visible[visible.length - 1]
        };
        const next = keys[event.key];
        if (!next) return;
        event.preventDefault();
        activate(next, true);
      });
    });
    const prev = section.querySelector('[data-partner-prev]');
    const next = section.querySelector('[data-partner-next]');
    if (prev) prev.addEventListener('click', () => step(-1));
    if (next) next.addEventListener('click', () => step(1));
    if (select) {
      select.addEventListener('change', () => {
        const value = select.value;
        tabs.forEach((tab) => {
          tab.hidden = Boolean(value) && tab.dataset.region !== value;
        });
        const visible = visibleTabs();
        if (status) status.textContent = visible.length ? '' : status.dataset.noResults || '';
        if (!visible.length) {
          panels.forEach((panel) => { if (panel) panel.hidden = true; });
          renderDots();
          return;
        }
        activate(visible.find(isSelected) || visible[0], false);
      });
    }
    activate(tabs.find(isSelected) || tabs[0], false);
  });
};

initPartnerFeature();
