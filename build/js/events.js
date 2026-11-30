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
