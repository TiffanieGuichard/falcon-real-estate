# Falcon Real Estate

Website for Falcon Real Estate, a developer that renovates buildings in Athens and Piraeus and sells the apartments.

Plain HTML, CSS and JavaScript. No build step. Open `index.html` in a browser to view it.

**From VS Code:** press `Cmd+Shift+B` (the "Open website" task in `.vscode/tasks.json`). After changing a file, save it and reload the browser tab.

## Pages

| File | Page |
|------|------|
| `index.html` | Home |
| `projects.html` | All Falcon projects, each with its status |
| `project.html?id=<id>` | One project: photos, location, apartments table, shared spaces, specifications |
| `visa.html` | Greek Golden Visa (€250,000 route) |
| `about.html` | About |
| `contact.html` | Contact form and details |
| `privacy.html` | Privacy policy |
| `404.html` | "Page not found" (GitHub Pages shows it for any missing address) |

## Common edits

- **Contact details and contact form:** `js/config.js`. Fill in phone, WhatsApp, email, address and the Formspree form ID. Anything left empty is hidden on the site.
- **Add or change a project:** see [content/README.md](content/README.md). Each project is a file in `content/projects/`; `js/data.js` is built from them (don't edit it by hand). After changing a project file by hand, run `node scripts/build-data.js`. On GitHub this runs by itself.
- **Text in all languages (English, Turkish, Greek):** `js/i18n.js`. The English text also appears in the HTML files, so update both.
- **Colors and fonts:** the variables at the top of `css/style.css`.

## Search engines and link previews

- `sitemap.xml` lists every page in the three languages. It is made by `node scripts/build-data.js` (on GitHub, automatically), so new projects are added to it without anything else to do.
- `robots.txt` lets search engines read the site and points them to the sitemap.
- Each page's `<head>` has the preview shown when a link is shared on WhatsApp, Facebook and so on (`og:` tags, picture `img/brand/share.jpg`), and the links between the three language versions (`hreflang`).
- All of these use the address **https://falconre.gr/**. The preview picture only appears once falconre.gr points to this site. If the address ever changes, search the project for `falconre.gr` and replace it (in the HTML files, `robots.txt` and `SITE` in `scripts/build-data.js`), then run the build script.
- The home page has a block of company facts for Google (`application/ld+json` in `index.html`). Keep it in step with `js/config.js` and the footer.

## Languages

Visitors switch between EN, TR and EL in the menu, and the choice is remembered. Add `?lang=tr` or `?lang=el` to a link to open a page in that language.

## Contact form setup

Until a Formspree form ID is set, pressing *Send* opens the visitor's email app with the message already written to the email in `js/config.js`, so no enquiry is lost. With Formspree the message is sent straight from the page.

1. Create a free account at https://formspree.io and make a new form.
2. Copy the form ID (the part after `/f/`) into `formspreeId` in `js/config.js`.
3. Send a test message from the live site and confirm it arrives.

## Projects editor (Pages CMS)

Kerim can add and edit projects from his phone at https://app.pagescms.org (free). Each save is a commit to `main`. The GitHub Action in `.github/workflows/build-data.yml` then shrinks new photos, removes their location data, makes small copies for cards and thumbnails (`img/thumbs/`), and rebuilds `js/data.js` and `sitemap.xml`.

One-time setup (by the repo owner):

1. Push the repository to GitHub.
2. Sign in at https://app.pagescms.org with GitHub and install the Pages CMS GitHub App on this repository only.
3. Open the repository in Pages CMS and check that *Projects* lists the projects.
4. Under **Collaborators**, invite Kerim's email address. He signs in with that address and doesn't need a GitHub account.

The form fields are set in `.pages.yml`.
