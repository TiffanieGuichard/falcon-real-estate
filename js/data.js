// ============================================================
//  FALCON PROJECTS
//  To add a project: copy the whole { ... } block, paste it after
//  the last one (with a comma between), and change the details.
//  - id:         short unique name, no spaces (used in links)
//  - name:       project name in each language
//  - area:       neighbourhood or city in each language
//  - status:     'renovation' (under renovation), 'completed',
//                'soldout', or null to hide the label
//  - completion: year the work finishes or finished, e.g. '2026'
//  - image:      put the photo in img/projects/<id>/, then its path
//  - summary:    one short line about the apartments
//  - featured:   true to show it on the home page later
// ============================================================
const projects = [
  {
    id: 'etolikou-77',
    name: { en: 'Etolikou 77', tr: 'Etolikou 77', el: 'Αιτωλικού 77' },
    area: { en: 'Piraeus', tr: 'Pire', el: 'Πειραιάς' },
    status: 'completed',
    completion: '2026',
    image: 'img/projects/etolikou-77/render-exterior.jpg',
    summary: {
      en: '9 one-bedroom apartments',
      tr: '9 adet 1+1 daire',
      el: '9 διαμερίσματα με ένα υπνοδωμάτιο',
    },
    featured: true,
  },
];
