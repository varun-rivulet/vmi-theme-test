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
