# Projects: how to add or change one

Each project is one file in `content/projects/`, for example `etolikou-77.json`.
The website reads `js/data.js`, which is built from these files.

There are three ways to add or change a project:

1. **Pages CMS (easiest, works on a phone).** Go to https://app.pagescms.org, open *Projects*, then click *Add an entry* or open a project. Fill in the form and click **Save**. GitHub rebuilds the website by itself in about a minute.
2. **Send everything to the person who looks after the site** (photos, text, prices). They add it using way 1 or way 3.
3. **By hand.** Copy a project file, rename it, edit it, then run `node scripts/build-data.js` and commit both the file and `js/data.js`.

## Fields

Only **id**, **name**, **status** and **one photo** are required. Anything left empty is not shown on the website.

| Field | What to put |
|---|---|
| `id` | Short name used in the web address: lowercase letters, numbers and dashes (`aglavrou-12`). Don't change it after the site is live, or old links stop working. |
| `published` | Untick to hide the project without deleting it. |
| `order` | Position in the list; smaller numbers come first. Sold-out projects always come after the others. |
| `name`, `area`, `summary` | Text in English (`en`), Greek (`el`) and Turkish (`tr`). If a language is empty, the site shows English. |
| `status` | `renovation` (under renovation), `completed` (finished, for sale), `soldout` (sold; shown as "Sold"). |
| `completion` | Year finished or expected, e.g. `2026`. |
| `image` | Main photo on the project card. If empty, the first gallery photo is used. |
| `renders` | Tick when the pictures are computer renders, not real photos. |
| `gallery` | Photos, each with a short description ("Living room") used for blind visitors and search engines. |
| `videos` | YouTube link. The video loads only when the visitor clicks play. |
| `intro` | A few sentences about the project. |
| `location`, `commonAreas`, `included`, `specs` | Lists, one short line each. |
| `goldenVisa` | Shows "Golden Visa eligible (€250,000 route)". **Tick only after the lawyer has confirmed it for this project.** |
| `pricesConfirmed` | Shows the prices. If unticked, each apartment shows "Price on request". |
| `units` | The apartments table: apartment, floor (0 = ground floor), bedrooms, bathrooms, m², price in €, status (available / reserved / sold). Leave the price empty for "Price on request". |
| `unitsNote` | A note under the table, e.g. what the total area includes. |

## Photos

- JPG photos straight from the phone are fine. After saving, GitHub makes them smaller (1400 px) and removes their hidden data, such as the GPS location.
- GitHub also makes a small copy of each photo in `img/thumbs/` for the project cards and thumbnails, so pages load fast on phones. Don't edit that folder; it is kept up to date by itself. (When adding photos by hand, run the commands in `.github/workflows/build-data.yml`, or just push and let GitHub do it.)
- Don't upload photos that show people, documents or anything private.
- Use real photos only. Mark renders with `renders`.

## If something goes wrong

If a project file has a mistake (for example a photo that doesn't exist, or no name), the website is **not** changed, and GitHub shows a red ✗ under *Actions* with the reason. Fix the project and save again.
