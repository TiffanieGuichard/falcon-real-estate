// One project's page: project.html?id=<project id>
// Everything on the page comes from that project's block in js/data.js.

function formatNumber(n) {
  return new Intl.NumberFormat(LOCALES[currentLang()]).format(n);
}

function formatPrice(project, unit) {
  if (!project.pricesConfirmed || unit.price == null) return escapeHtml(t('price.request'));
  return new Intl.NumberFormat(LOCALES[currentLang()], {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
  }).format(unit.price);
}

// A list of { en, tr, el } lines as <li> items.
function listHtml(lines) {
  return (lines || []).map(line => `<li>${escapeHtml(tr(line))}</li>`).join('');
}

function hasItems(list) {
  return Array.isArray(list) && list.length > 0;
}

// A section with up to two columns. Empty columns are left out,
// and if both are empty the whole section is left out.
function twoColHtml(left, right) {
  const cols = [left, right].filter(Boolean);
  if (!cols.length) return '';
  return `
    <section class="section-tight">
      <div class="container${cols.length === 2 ? ' two-col' : ''}">
        ${cols.map(c => `<div>${c}</div>`).join('')}
      </div>
    </section>`;
}

function unitsTableHtml(p) {
  const showStatus = p.units.some(u => u.status);
  const area = n => (n == null ? '–' : formatNumber(n));
  const rows = p.units.map(u => `
    <tr>
      <th scope="row">${escapeHtml(u.unit)}</th>
      <td>${escapeHtml(t('floor.' + u.floor))}</td>
      <td>${u.bedrooms} / ${u.bathrooms}</td>
      <td>${area(u.indoor)}</td>
      <td>${area(u.veranda)}</td>
      <td>${area(u.total)}</td>
      <td class="unit-price">${formatPrice(p, u)}</td>
      ${showStatus ? `<td>${u.status ? escapeHtml(t('unitstatus.' + u.status)) : '–'}</td>` : ''}
      <td><a class="unit-ask" href="contact.html?project=${encodeURIComponent(p.id)}&unit=${encodeURIComponent(u.unit)}">${escapeHtml(t('unit.ask'))} →</a></td>
    </tr>`).join('');

  return `
    <div class="table-scroll">
      <table class="units-table">
        <thead>
          <tr>
            <th scope="col">${escapeHtml(t('unit.no'))}</th>
            <th scope="col">${escapeHtml(t('unit.floor'))}</th>
            <th scope="col">${escapeHtml(t('unit.rooms'))}</th>
            <th scope="col">${escapeHtml(t('unit.indoor'))}</th>
            <th scope="col">${escapeHtml(t('unit.veranda'))}</th>
            <th scope="col">${escapeHtml(t('unit.total'))}</th>
            <th scope="col">${escapeHtml(t('unit.price'))}</th>
            ${showStatus ? `<th scope="col">${escapeHtml(t('unit.status'))}</th>` : ''}
            <th scope="col"><span class="visually-hidden">${escapeHtml(t('unit.ask'))}</span></th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    ${p.unitsNote ? `<p class="units-note">${escapeHtml(tr(p.unitsNote))}</p>` : ''}`;
}

function projectPageHtml(p) {
  const name = escapeHtml(tr(p.name));
  const gallery = p.gallery && p.gallery.length ? p.gallery : [{ src: p.image, alt: p.name }];
  const sold = p.status === 'soldout';
  const status = p.status ? `<span class="badge-inline badge-${p.status}">${escapeHtml(t('status.' + p.status))}</span>` : '';

  return `
    <section class="project-hero">
      <div class="container">
        <a href="projects.html" class="back-link">← ${escapeHtml(t('project.back'))}</a>
        ${p.area ? `<span class="eyebrow">${escapeHtml(tr(p.area))}</span>` : ''}
        <h1>${name}</h1>
        <ul class="project-facts project-facts-light">
          ${status ? `<li>${status}</li>` : ''}
          ${p.summary ? `<li>${escapeHtml(tr(p.summary))}</li>` : ''}
          ${p.completion ? `<li>${escapeHtml(t('card.completion'))} ${escapeHtml(p.completion)}</li>` : ''}
        </ul>
      </div>
    </section>

    <section class="section-tight">
      <div class="container">
        <figure class="gallery">
          <img id="gallery-main" class="gallery-main" src="${gallery[0].src}" alt="${escapeHtml(tr(gallery[0].alt))}" />
          <div class="gallery-thumbs">
            ${gallery.map((g, i) => `
              <button type="button" class="gallery-thumb${i === 0 ? ' active' : ''}" data-src="${g.src}" data-alt="${escapeHtml(tr(g.alt))}" aria-label="${escapeHtml(tr(g.alt))}">
                <img src="${g.src}" alt="" loading="lazy" />
              </button>`).join('')}
          </div>
          <figcaption>${escapeHtml(t(p.renders ? 'project.renders' : 'project.photos'))}</figcaption>
        </figure>
      </div>
    </section>

    ${twoColHtml(
      p.intro ? `<h2>${escapeHtml(t('project.about'))}</h2><p class="lead">${escapeHtml(tr(p.intro))}</p>` : '',
      hasItems(p.location) ? `<h2>${escapeHtml(t('project.location'))}</h2><ul class="check-list">${listHtml(p.location)}</ul>` : ''
    )}

    ${hasItems(p.units) ? `
    <section class="section-tight section-white" id="units">
      <div class="container">
        <h2>${escapeHtml(t('project.units'))}</h2>
        ${unitsTableHtml(p)}
      </div>
    </section>` : ''}

    ${twoColHtml(
      hasItems(p.commonAreas) ? `<h2>${escapeHtml(t('project.common'))}</h2><ul class="check-list">${listHtml(p.commonAreas)}</ul>` : '',
      hasItems(p.included) ? `<h2>${escapeHtml(t('project.included'))}</h2><ul class="check-list">${listHtml(p.included)}</ul>` : ''
    )}

    ${hasItems(p.specs) ? `
    <section class="section-tight">
      <div class="container">
        <h2>${escapeHtml(t('project.specs'))}</h2>
        <ul class="check-list spec-list">${listHtml(p.specs)}</ul>
      </div>
    </section>` : ''}

    <section class="cta-band">
      <div class="container">
        <h2>${escapeHtml(t(sold ? 'project.sold.title' : 'project.cta.title'))}</h2>
        <p>${escapeHtml(t(sold ? 'project.sold.text' : 'project.cta.text'))}</p>
        <a href="contact.html?project=${encodeURIComponent(p.id)}" class="btn btn-gold">${escapeHtml(t('cta.btn'))}</a>
      </div>
    </section>`;
}

function notFoundHtml() {
  return `
    <section class="page-hero">
      <div class="container">
        <h1>${escapeHtml(t('project.notfound'))}</h1>
        <p><a href="projects.html" class="btn btn-outline-light">${escapeHtml(t('project.back'))}</a></p>
      </div>
    </section>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const main = document.getElementById('project-page');
  if (!main) return;
  const id = new URLSearchParams(location.search).get('id');
  const project = projects.find(p => p.id === id);

  const render = () => {
    main.innerHTML = project ? projectPageHtml(project) : notFoundHtml();
    document.title = (project ? tr(project.name) : t('project.notfound')) + ' – Falcon Real Estate';
  };

  // Clicking a small photo shows it as the big one.
  main.addEventListener('click', e => {
    const thumb = e.target.closest('.gallery-thumb');
    if (!thumb) return;
    const big = document.getElementById('gallery-main');
    big.src = thumb.dataset.src;
    big.alt = thumb.dataset.alt;
    main.querySelectorAll('.gallery-thumb').forEach(b => b.classList.toggle('active', b === thumb));
  });

  render();
  document.addEventListener('languagechange', render);
});
