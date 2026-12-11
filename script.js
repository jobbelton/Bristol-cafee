// Small progressive enhancements: mobile navigation, menu filters and email hand-off.
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    }));
  }

  const filters = document.querySelectorAll('.filter-button');
  const cards = document.querySelectorAll('.menu-card[data-category]');
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    cards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  }));

  const form = document.querySelector('#contact-form');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Message from ${data.get('name')} – Bristol Harbour Cafe`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    const status = form.querySelector('.form-status');
    status.textContent = 'Your email app should open with your message ready. If it doesn’t, please email us directly using your preferred contact details.';
    // Add the cafe's real email address below when it is available.
    const cafeEmail = '';
    if (!cafeEmail) {
      status.textContent = 'Thanks — your message is ready, but the cafe email address has not been configured yet.';
      return;
    }
    window.location.href = `mailto:${cafeEmail}?subject=${subject}&body=${body}`;
  });
});
