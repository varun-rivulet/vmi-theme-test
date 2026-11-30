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
