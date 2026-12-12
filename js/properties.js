// Property cards, filters and the details pop-up.
// Used on the home page (#featured) and the Properties page (#property-listings).

function formatPrice(p) {
  return new Intl.NumberFormat(LOCALES[currentLang()], {
    style: 'currency',
    currency: p.currency || 'EUR',
    maximumFractionDigits: 0,
  }).format(p.price);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function cardHtml(p) {
  const title = escapeHtml(tr(p.title));
  return `
    <article class="property-card">
      <button class="card-link" data-id="${p.id}" aria-label="${escapeHtml(t('card.details'))}: ${title}">
        <div class="card-media">
          <img src="${p.image}" alt="${title}" loading="lazy" />
          ${p.visaEligible ? `<span class="badge">${escapeHtml(t('card.visa'))}</span>` : ''}
        </div>
        <div class="card-body">
          <p class="card-location">${escapeHtml(tr(p.location))}, ${escapeHtml(t('country.' + p.country))}</p>
          <h3 class="card-title">${title}</h3>
          <p class="card-meta">
            ${escapeHtml(t('type.' + p.type))} · ${p.bedrooms} ${escapeHtml(t('card.bed'))} · ${p.bathrooms} ${escapeHtml(t('card.bath'))}
          </p>
          <div class="card-footer">
            <span class="card-price">${formatPrice(p)}</span>
            <span class="card-more">${escapeHtml(t('card.details'))} →</span>
          </div>
        </div>
      </button>
    </article>`;
}

function renderCards(container, list) {
  container.innerHTML = list.length
    ? list.map(cardHtml).join('')
    : `<p class="empty">${escapeHtml(t('props.empty'))}</p>`;
}

// ---------- Filters (Properties page) ----------
function getFiltered() {
  const keyword = document.getElementById('search').value.trim().toLowerCase();
  const country = document.getElementById('country').value;
  const type = document.getElementById('type').value;
  const visaOnly = document.getElementById('visaFilter').checked;

  return properties.filter(p => {
    // Search in every language, so "Atina" and "Athens" both work.
    const haystack = [...Object.values(p.title), ...Object.values(p.location)].join(' ').toLowerCase();
    return (!keyword || haystack.includes(keyword)) &&
      (!country || p.country === country) &&
      (!type || p.type === type) &&
      (!visaOnly || p.visaEligible);
  });
}

// ---------- Details pop-up ----------
let lastFocused = null;

function openModal(id) {
  const p = properties.find(x => x.id === id);
  if (!p) return;
  const modal = document.getElementById('modal');
  const title = escapeHtml(tr(p.title));
  lastFocused = document.activeElement;

  modal.innerHTML = `
    <div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button class="close-btn" aria-label="${escapeHtml(t('modal.close'))}">×</button>
      <img src="${p.image}" alt="${title}" class="modal-img" />
      <div class="modal-body">
        <p class="card-location">${escapeHtml(tr(p.location))}, ${escapeHtml(t('country.' + p.country))}</p>
        <h2 id="modal-title">${title}</h2>
        <p class="modal-price">${formatPrice(p)}</p>
        <dl class="modal-facts">
          <div><dt>${escapeHtml(t('modal.type'))}</dt><dd>${escapeHtml(t('type.' + p.type))}</dd></div>
          <div><dt>${escapeHtml(t('modal.rooms'))}</dt><dd>${p.bedrooms} ${escapeHtml(t('card.bed'))} · ${p.bathrooms} ${escapeHtml(t('card.bath'))}</dd></div>
          ${p.visaEligible ? `<div><dt>Golden Visa</dt><dd>✓ ${escapeHtml(t('card.visa'))}</dd></div>` : ''}
        </dl>
        <p>${escapeHtml(tr(p.description))}</p>
        <a href="contact.html?property=${encodeURIComponent(p.id)}" class="btn btn-gold">${escapeHtml(t('modal.request'))}</a>
      </div>
    </div>`;

  modal.classList.add('open');
  document.body.classList.add('modal-open');
  modal.querySelector('.close-btn').focus();
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  document.body.classList.remove('modal-open');
  if (lastFocused) lastFocused.focus();
}

document.addEventListener('DOMContentLoaded', () => {
  const featured = document.getElementById('featured');
  const listings = document.getElementById('property-listings');
  const modal = document.getElementById('modal');

  const render = () => {
    if (featured) renderCards(featured, properties.filter(p => p.featured).slice(0, 3));
    if (listings) renderCards(listings, getFiltered());
  };

  // Clicking a card opens its details
  document.addEventListener('click', e => {
    const card = e.target.closest('.card-link');
    if (card) openModal(card.dataset.id);
  });

  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal || e.target.closest('.close-btn')) closeModal();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }

  if (listings) {
    // Filter as you type / choose — no button needed
    ['search', 'country', 'type', 'visaFilter'].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener(el.type === 'text' ? 'input' : 'change', render);
    });
    document.getElementById('reset-filters').addEventListener('click', () => {
      document.getElementById('filter-bar').reset();
      render();
    });
    // Allow links like properties.html?country=Greece
    const country = new URLSearchParams(location.search).get('country');
    if (country) document.getElementById('country').value = country;
  }

  render();
  document.addEventListener('languagechange', render);
});
