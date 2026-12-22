// Project cards on the Projects page (#project-list).
// The projects themselves are in js/data.js.

function projectCardHtml(p, index) {
  const name = escapeHtml(tr(p.name));
  const status = p.status
    ? `<span class="badge badge-${p.status}">${escapeHtml(t('status.' + p.status))}</span>`
    : '';
  // Summary and year are optional: show only the parts that exist.
  const meta = [
    p.summary ? tr(p.summary) : '',
    p.completion ? t('card.completion') + ' ' + p.completion : '',
  ].filter(Boolean).join(' · ');
  // The first cards are on screen straight away; the rest load when scrolled to.
  return `
    <article class="project-card">
      <a class="card-link" href="project.html?id=${encodeURIComponent(p.id)}">
        <div class="card-media">
          <img src="${p.imageSmall || p.image}" alt="${name}"${index > 1 ? ' loading="lazy"' : ''} />
          ${status}
        </div>
        <div class="card-body">
          ${p.area ? `<p class="card-location">${escapeHtml(tr(p.area))}</p>` : ''}
          <h2 class="card-title">${name}</h2>
          ${meta ? `<p class="card-meta">${escapeHtml(meta)}</p>` : ''}
          <span class="card-more">${escapeHtml(t('card.view'))} →</span>
        </div>
      </a>
    </article>`;
}

// Projects you can still buy come first, sold-out ones last.
// Otherwise the order is the same as in js/data.js.
function sortedProjects() {
  const sold = p => (p.status === 'soldout' ? 1 : 0);
  return projects.slice().sort((a, b) => sold(a) - sold(b));
}

document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('project-list');
  if (!list) return;

  const render = () => {
    list.innerHTML = projects.length
      ? sortedProjects().map((p, i) => projectCardHtml(p, i)).join('')
      : `<p class="empty">${escapeHtml(t('projects.empty'))}</p>`;
  };

  render();
  document.addEventListener('languagechange', render);
});
