# Falcon Real Estate

Website for Falcon Real Estate: homes and investment property in Greece and Turkey, with Golden Visa and citizenship guidance.

Plain HTML, CSS and JavaScript. No build step. Open `index.html` in a browser to view it.

## Pages

| File | Page |
|------|------|
| `index.html` | Home |
| `properties.html` | Listings with search and filters |
| `visa.html` | Golden Visa (Greece) and citizenship by investment (Turkey) |
| `about.html` | About |
| `contact.html` | Contact form and details |

## Common edits

- **Contact details and contact form:** `js/config.js`. Fill in phone, WhatsApp, email, address and the Formspree form ID. Anything left empty is hidden on the site.
- **Add or change a property:** `js/data.js`. Copy an existing block, put the photo in `img/`, and set `featured: true` to show it on the home page.
- **Text in all languages (English, Turkish, Greek):** `js/i18n.js`. The English text also appears in the HTML files, so update both.
- **Colors and fonts:** the variables at the top of `css/style.css`.

## Languages

Visitors switch between EN, TR and EL in the menu, and the choice is remembered. Add `?lang=tr` or `?lang=el` to a link to open a page in that language.

## Contact form setup

1. Create a free account at https://formspree.io and make a new form.
2. Copy the form ID (the part after `/f/`) into `formspreeId` in `js/config.js`.
3. Send a test message from the live site and confirm it arrives.
