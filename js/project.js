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

// Videos show a still picture with a play button. YouTube is only
// contacted when the visitor clicks, so no cookies are set before that.
function videosHtml(p) {
  if (!hasItems(p.videos)) return '';
  const label = t('project.play') + ' – ' + tr(p.name);
  return `
    <section class="section-tight">
      <div class="container">
        <div class="video-list">
          ${p.videos.map(v => `
            <div class="video-box">
              <button type="button" class="video-play" data-youtube="${escapeHtml(v.youtube)}" aria-label="${escapeHtml(label)}">
                <img src="${v.thumb}" alt="" loading="lazy" />
                <span class="video-icon" aria-hidden="true">▶</span>
              </button>
            </div>`).join('')}
        </div>
        <p class="video-note">${escapeHtml(t('project.videonote'))}</p>
      </div>
    </section>`;
}

function unitsTableHtml(p) {
  const showStatus = p.units.some(u => u.status);
  const area = n => (n == null ? '–' : formatNumber(n) + '&nbsp;m²');
  // data-label is shown next to each value when the table turns into cards on phones.
  const cell = (key, html, cls = '') =>
    `<td${cls ? ` class="${cls}"` : ''} data-label="${escapeHtml(t(key))}">${html}</td>`;
  const rows = p.units.map(u => `
    <tr>
      <th scope="row"><span class="unit-label">${escapeHtml(t('unit.no'))}</span> ${escapeHtml(u.unit)}</th>
      ${cell('unit.floor', escapeHtml(t('floor.' + u.floor)))}
      ${cell('unit.rooms', `${u.bedrooms} / ${u.bathrooms}`)}
      ${cell('unit.indoor', area(u.indoor))}
      ${cell('unit.veranda', area(u.veranda))}
      ${cell('unit.total', area(u.total))}
      ${cell('unit.price', formatPrice(p, u), 'unit-price')}
      ${showStatus ? cell('unit.status', u.status ? escapeHtml(t('unitstatus.' + u.status)) : '–') : ''}
      <td class="unit-ask-cell"><a class="unit-ask" href="contact.html?project=${encodeURIComponent(p.id)}&unit=${encodeURIComponent(u.unit)}">${escapeHtml(t('unit.ask'))} →</a></td>
    </tr>`).join('');

  return `
    <div class="table-scroll">
      <table class="units-table">
        <caption class="visually-hidden">${escapeHtml(t('project.units'))} – ${escapeHtml(tr(p.name))}</caption>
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
    ${p.unitsNote ? `<p class="units-note">${escapeHtml(tr(p.unitsNote))}</p>` : ''}
    ${p.pricesConfirmed ? `<p class="units-note">${escapeHtml(t('price.note'))}</p>` : ''}`;
}

// The big gallery photo: phones get the small copy, larger screens the full photo.
function galleryImgAttrs(g) {
  if (!g.small) return `src="${g.src}"`;
  return `src="${g.src}" srcset="${g.small} 800w, ${g.src} 1400w" sizes="(max-width: 1180px) 100vw, 1180px"`;
}

function projectPageHtml(p) {
  const name = escapeHtml(tr(p.name));
  const gallery = p.gallery || [];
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
          ${p.goldenVisa ? `<li><a href="visa.html" class="gv-link">${escapeHtml(t('project.gv'))}</a></li>` : ''}
        </ul>
      </div>
    </section>

    ${hasItems(p.gallery) ? `
    <section class="section-tight">
      <div class="container">
        <figure class="gallery">
          <img id="gallery-main" class="gallery-main" ${galleryImgAttrs(gallery[0])} alt="${escapeHtml(tr(gallery[0].alt))}" />
          <div class="gallery-thumbs">
            ${gallery.map((g, i) => `
              <button type="button" class="gallery-thumb${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="${escapeHtml(tr(g.alt))}">
                <img src="${g.small || g.src}" alt="" loading="lazy" />
              </button>`).join('')}
          </div>
          <figcaption>${escapeHtml(t(p.renders ? 'project.renders' : 'project.photos'))}</figcaption>
        </figure>
      </div>
    </section>` : ''}

    ${videosHtml(p)}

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
    if (!project && !document.querySelector('meta[name="robots"]')) {
      // An unknown project address: tell search engines not to list it.
      const robots = document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex';
      document.head.appendChild(robots);
    }
    document.title = (project ? tr(project.name) : t('project.notfound')) + ' – Falcon Real Estate';
    // The search-engine description of this page: the project's own short text.
    const text = project && (tr(project.intro) || tr(project.summary));
    if (text) document.querySelector('meta[name="description"]').content = text.length > 160 ? text.slice(0, 157) + '…' : text;
  };

  // Clicking a small photo shows it as the big one.
  main.addEventListener('click', e => {
    const play = e.target.closest('.video-play');
    if (play) {
      const videoId = encodeURIComponent(play.dataset.youtube);
      // A page opened straight from the computer (file://) has no web address,
      // and YouTube refuses to play inside it (error 153): open YouTube instead.
      if (location.protocol === 'file:') {
        window.open('https://www.youtube.com/watch?v=' + videoId, '_blank', 'noopener');
        return;
      }
      const frame = document.createElement('iframe');
      // YouTube needs to know which site the player is on, or it shows error 153.
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1&rel=0&playsinline=1';
      frame.title = play.getAttribute('aria-label');
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      play.replaceWith(frame);
      return;
    }
    const thumb = e.target.closest('.gallery-thumb');
    if (!thumb) return;
    const g = project.gallery[Number(thumb.dataset.index)];
    const big = document.getElementById('gallery-main');
    big.outerHTML = `<img id="gallery-main" class="gallery-main" ${galleryImgAttrs(g)} alt="${escapeHtml(tr(g.alt))}" />`;
    main.querySelectorAll('.gallery-thumb').forEach(b => b.classList.toggle('active', b === thumb));
  });

  render();
  document.addEventListener('languagechange', render);
});
