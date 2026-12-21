// Project cards on the Projects page (#project-list).
// The projects themselves are in js/data.js.

function projectCardHtml(p) {
  const name = escapeHtml(tr(p.name));
  const status = p.status
    ? `<span class="badge badge-${p.status}">${escapeHtml(t('status.' + p.status))}</span>`
    : '';
  // Summary and year are optional: show only the parts that exist.
  const meta = [
    p.summary ? tr(p.summary) : '',
    p.completion ? t('card.completion') + ' ' + p.completion : '',
  ].filter(Boolean).join(' · ');
  return `
    <article class="project-card">
      <a class="card-link" href="project.html?id=${encodeURIComponent(p.id)}">
        <div class="card-media">
          <img src="${p.image}" alt="${name}" loading="lazy" />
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

document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('project-list');
  if (!list) return;

  const render = () => {
    list.innerHTML = projects.length
      ? projects.map(projectCardHtml).join('')
      : `<p class="empty">${escapeHtml(t('projects.empty'))}</p>`;
  };

  render();
  document.addEventListener('languagechange', render);
});
