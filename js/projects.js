// Project cards on the Projects page (#project-list).
// The projects themselves are in js/data.js.

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function projectCardHtml(p) {
  const name = escapeHtml(tr(p.name));
  const status = p.status
    ? `<span class="badge badge-${p.status}">${escapeHtml(t('status.' + p.status))}</span>`
    : '';
  return `
    <article class="project-card">
      <a class="card-link" href="project.html?id=${encodeURIComponent(p.id)}">
        <div class="card-media">
          <img src="${p.image}" alt="${name}" loading="lazy" />
          ${status}
        </div>
        <div class="card-body">
          <p class="card-location">${escapeHtml(tr(p.area))}</p>
          <h2 class="card-title">${name}</h2>
          <p class="card-meta">${escapeHtml(tr(p.summary))} · ${escapeHtml(t('card.completion'))} ${p.completion}</p>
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
