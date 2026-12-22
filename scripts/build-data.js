// Builds js/data.js from the project files in content/projects/,
// and sitemap.xml (the list of pages for search engines).
//
// Run it after changing a project file by hand:
//     node scripts/build-data.js
// On GitHub it runs by itself after every change (see
// .github/workflows/build-data.yml), so edits made in Pages CMS
// appear on the website without anything else to do.
//
// It needs only Node.js, no extra packages.

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const folder = path.join(root, 'content', 'projects');
const output = path.join(root, 'js', 'data.js');
const sitemapFile = path.join(root, 'sitemap.xml');

// The website's address. Used only in sitemap.xml (the list of pages for
// search engines). Change it here if the domain ever changes.
const SITE = 'https://falconre.gr/';

// Remove empty values so the website hides those parts instead of
// showing blanks. A translated text with no language filled in counts
// as empty; a missing tr/el falls back to English on the website.
function clean(value) {
  if (Array.isArray(value)) {
    const list = value.map(clean).filter(v => v !== undefined);
    return list.length ? list : undefined;
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      const c = clean(v);
      if (c !== undefined) out[k] = c;
    }
    return Object.keys(out).length ? out : undefined;
  }
  if (typeof value === 'string') {
    const s = value.trim();
    return s === '' ? undefined : s;
  }
  return value === null ? undefined : value;
}

// Pages CMS may save image paths with a leading "/"; the site uses
// paths relative to the page.
const relative = src => (typeof src === 'string' ? src.replace(/^\/+/, '') : src);

// "https://youtube.com/shorts/9aktMl1escA?si=..." -> "9aktMl1escA"
function youtubeId(text) {
  if (!text) return null;
  const s = String(text).trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})/);
  return m ? m[1] : null;
}

// img/projects/x/photo.jpg -> img/thumbs/x/photo.jpg, if that small copy exists.
function small(src) {
  if (typeof src !== 'string' || !src.startsWith('img/projects/')) return null;
  const s = 'img/thumbs/' + src.slice('img/projects/'.length);
  return fs.existsSync(path.join(root, s)) ? s : null;
}

const errors = [];
const projects = fs.readdirSync(folder)
  .filter(f => f.endsWith('.json'))
  .map(file => {
    let raw;
    try {
      raw = JSON.parse(fs.readFileSync(path.join(folder, file), 'utf8'));
    } catch (e) {
      errors.push(`${file}: not valid JSON (${e.message})`);
      return null;
    }
    const p = clean(raw) || {};
    if (!p.id) p.id = file.replace(/\.json$/, '');
    if (!p.name) errors.push(`${file}: the project needs a name`);
    if (typeof p.name === 'string') p.name = { en: p.name };
    // The website falls back to English, so make sure English is there.
    for (const key of ['name', 'area', 'summary', 'intro', 'unitsNote']) {
      const v = p[key];
      if (v && typeof v === 'object' && !v.en) v.en = v.el || v.tr;
    }
    if (p.published === false) return null;

    if (p.image) p.image = relative(p.image);
    if (p.gallery) {
      p.gallery = p.gallery
        .map(g => (typeof g === 'string' ? { src: g } : g))
        .filter(g => g.src)
        .map(g => ({ src: relative(g.src), alt: g.alt || p.name }));
      if (!p.gallery.length) delete p.gallery;
    }
    if (!p.image && p.gallery) p.image = p.gallery[0].src;
    if (!p.image) errors.push(`${file}: the project needs a main photo (or at least one gallery photo)`);
    if (p.videos) {
      // Accept a full YouTube link as well as the 11-character video id.
      p.videos = p.videos
        .map(v => ({ ...v, youtube: youtubeId(v.youtube) }))
        .filter(v => v.youtube)
        .map(v => ({ ...v, thumb: relative(v.thumb || p.image) }));
      if (!p.videos.length) delete p.videos;
    }
    if (p.units) {
      p.units = p.units.map(u => ({
        veranda: null, price: null, status: null, ...u,
        unit: String(u.unit ?? ''),
      }));
    }
    for (const f of [p.image, ...(p.gallery || []).map(g => g.src), ...(p.videos || []).map(v => v.thumb)]) {
      if (f && !fs.existsSync(path.join(root, f))) errors.push(`${file}: picture not found: ${f}`);
    }
    // Small copies (made by the GitHub Action) for cards and thumbnails.
    const imageSmall = small(p.image);
    if (imageSmall) p.imageSmall = imageSmall;
    (p.gallery || []).forEach(g => { const s = small(g.src); if (s) g.small = s; });
    (p.videos || []).forEach(v => { const s = small(v.thumb); if (s) v.thumb = s; });
    return p;
  })
  .filter(Boolean)
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || String(a.id).localeCompare(b.id));

const ids = projects.map(p => p.id);
ids.filter((id, i) => ids.indexOf(id) !== i).forEach(id => errors.push(`two projects have the id "${id}"`));

if (errors.length) {
  console.error('Problems found, js/data.js was NOT changed:\n- ' + errors.join('\n- '));
  process.exit(1);
}

const header = `// ============================================================
//  THIS FILE IS MADE AUTOMATICALLY. Do not edit it.
//  To add or change a project, edit its file in content/projects/
//  (or use Pages CMS), then run:  node scripts/build-data.js
//  Field guide: content/README.md
// ============================================================
`;
fs.writeFileSync(output, header + 'const projects = ' + JSON.stringify(projects, null, 2) + ';\n');
console.log(`js/data.js written: ${projects.length} projects (${ids.join(', ')})`);

// sitemap.xml: every page in English, Greek and Turkish.
const pages = ['', 'projects.html', ...ids.map(id => 'project.html?id=' + encodeURIComponent(id)),
  'visa.html', 'about.html', 'contact.html', 'privacy.html'];
const xml = text => text.replace(/&/g, '&amp;');
const withLang = (page, lang) => SITE + page + (lang === 'en' ? '' : (page.includes('?') ? '&' : '?') + 'lang=' + lang);
const entries = pages.flatMap(page => ['en', 'el', 'tr'].map(lang => `  <url>
    <loc>${xml(withLang(page, lang))}</loc>
${['en', 'el', 'tr'].map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${xml(withLang(page, l))}"/>`).join('\n')}
  </url>`));
fs.writeFileSync(sitemapFile, `<?xml version="1.0" encoding="UTF-8"?>
<!-- Made automatically by scripts/build-data.js. Do not edit. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`);
console.log(`sitemap.xml written: ${pages.length} pages × 3 languages`);
