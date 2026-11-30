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
