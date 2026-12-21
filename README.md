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
| `visa.html` | Golden Visa (Greece) and citizenship by investment (Turkey) |
| `about.html` | About |
| `contact.html` | Contact form and details |

## Common edits

- **Contact details and contact form:** `js/config.js`. Fill in phone, WhatsApp, email, address and the Formspree form ID. Anything left empty is hidden on the site.
- **Add or change a project:** `js/data.js`. Copy an existing block and put its photos in `img/projects/<id>/`. `status` is `'renovation'`, `'completed'`, `'soldout'`, or `null` to hide the label. The project page is built from the same block; prices only show once `pricesConfirmed` is `true`. Only `id`, `name`, `status` and `image` are required; any part you leave out (area, year, units, lists…) is simply not shown. Add `renders: true` when the pictures are computer renders, not photos. Resize photos to about 1400 px wide before adding them.
- **Text in all languages (English, Turkish, Greek):** `js/i18n.js`. The English text also appears in the HTML files, so update both.
- **Colors and fonts:** the variables at the top of `css/style.css`.

## Languages

Visitors switch between EN, TR and EL in the menu, and the choice is remembered. Add `?lang=tr` or `?lang=el` to a link to open a page in that language.

## Contact form setup

1. Create a free account at https://formspree.io and make a new form.
2. Copy the form ID (the part after `/f/`) into `formspreeId` in `js/config.js`.
3. Send a test message from the live site and confirm it arrives.
