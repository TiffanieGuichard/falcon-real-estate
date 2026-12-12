// ============================================================
//  PROPERTY LISTINGS
//  To add a property: copy one { ... } block, paste it after the
//  last one (with a comma between), and change the details.
//  - id:        short unique name, no spaces (used in links)
//  - country:   'Greece' or 'Turkey'
//  - type:      'villa' or 'apartment'
//  - currency:  'EUR' or 'USD'
//  - image:     put the photo in the img/ folder, then 'img/name.jpg'
//  - visaEligible: true only if it meets the current Golden Visa /
//                  citizenship minimum for its area (see visa.html)
//  - featured:  true to show it on the home page
// ============================================================
const properties = [
  {
    id: 'mykonos-sea-view-villa',
    title: {
      en: 'Modern Villa with Sea View',
      tr: 'Deniz Manzaralı Modern Villa',
      el: 'Μοντέρνα βίλα με θέα στη θάλασσα',
    },
    country: 'Greece',
    location: { en: 'Mykonos', tr: 'Mikonos', el: 'Μύκονος' },
    price: 850000,
    currency: 'EUR',
    type: 'villa',
    image: 'img/villa-mykonos.jpg',
    bedrooms: 4,
    bathrooms: 3,
    visaEligible: true,
    featured: true,
    description: {
      en: 'A luxurious villa with panoramic views of the Aegean Sea, a private pool and spacious terraces.',
      tr: 'Ege Denizi\'nin panoramik manzarasına sahip, özel havuzlu ve geniş teraslı lüks bir villa.',
      el: 'Πολυτελής βίλα με πανοραμική θέα στο Αιγαίο, ιδιωτική πισίνα και ευρύχωρες βεράντες.',
    },
  },
  {
    id: 'istanbul-luxury-apartment',
    title: {
      en: 'Luxury Apartment in Istanbul',
      tr: 'İstanbul\'da Lüks Daire',
      el: 'Πολυτελές διαμέρισμα στην Κωνσταντινούπολη',
    },
    country: 'Turkey',
    location: { en: 'Istanbul', tr: 'İstanbul', el: 'Κωνσταντινούπολη' },
    price: 310000,
    currency: 'EUR',
    type: 'apartment',
    image: 'img/apartment-istanbul.jpg',
    bedrooms: 2,
    bathrooms: 1,
    visaEligible: false, // below the $400,000 citizenship minimum
    featured: true,
    description: {
      en: 'Modern apartment in the heart of Istanbul, close to all amenities. Ideal as a rental investment.',
      tr: 'İstanbul\'un kalbinde, tüm olanaklara yakın modern bir daire. Kira yatırımı için ideal.',
      el: 'Σύγχρονο διαμέρισμα στην καρδιά της Κωνσταντινούπολης, κοντά σε όλες τις παροχές. Ιδανικό για επένδυση με ενοικίαση.',
    },
  },
  {
    id: 'athens-city-apartment',
    title: {
      en: 'City Apartment in Central Athens',
      tr: 'Atina Merkezinde Şehir Dairesi',
      el: 'Διαμέρισμα στο κέντρο της Αθήνας',
    },
    country: 'Greece',
    location: { en: 'Athens', tr: 'Atina', el: 'Αθήνα' },
    price: 190000,
    currency: 'EUR',
    type: 'apartment',
    image: 'img/apartment-athens.jpg',
    bedrooms: 2,
    bathrooms: 1,
    visaEligible: false, // Athens (Attica) minimum is now €800,000
    featured: true,
    description: {
      en: 'Affordable apartment in central Athens. A great location for students or young professionals.',
      tr: 'Atina merkezinde uygun fiyatlı bir daire. Öğrenciler veya genç profesyoneller için harika bir konum.',
      el: 'Οικονομικό διαμέρισμα στο κέντρο της Αθήνας. Ιδανική τοποθεσία για φοιτητές ή νέους επαγγελματίες.',
    },
  },
];
