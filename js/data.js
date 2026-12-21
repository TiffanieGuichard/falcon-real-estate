// ============================================================
//  FALCON PROJECTS
//  To add a project: copy the whole { ... } block, paste it after
//  the last one (with a comma between), and change the details.
//  Text that visitors read has one version per language: en, tr, el.
//
//  - id:          short unique name, no spaces (used in links:
//                 project.html?id=<id>)
//  - name, area:  project name and neighbourhood/city
//  - status:      'renovation' (under renovation), 'completed',
//                 'soldout', or null to hide the label
//  - completion:  year the work finishes or finished, e.g. '2026'
//  - image:       main photo for the project card
//  - summary:     one short line for the card
//  - gallery:     photos for the project page; put the files in
//                 img/projects/<id>/
//  - intro, location, commonAreas, included, specs: text for the
//                 project page (lists can have any number of lines)
//  - pricesConfirmed: false shows "Price on request" for every unit;
//                 set to true once the prices below are confirmed
//  - units:       one line per apartment. floor: 0 = ground floor.
//                 Sizes in m². price in EUR, or null for "Price on
//                 request". status: 'available', 'reserved', 'sold',
//                 or null (the Status column only appears when at
//                 least one unit has a status)
//  - unitsNote:   short note shown under the units table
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

    gallery: [
      { src: 'img/projects/etolikou-77/render-exterior.jpg', alt: { en: 'The building from the street corner', tr: 'Binanın köşeden görünümü', el: 'Το κτίριο από τη γωνία του δρόμου' } },
      { src: 'img/projects/etolikou-77/render-living.jpg', alt: { en: 'Living room and kitchen', tr: 'Salon ve mutfak', el: 'Σαλόνι και κουζίνα' } },
      { src: 'img/projects/etolikou-77/render-kitchen.jpg', alt: { en: 'Kitchen and dining area', tr: 'Mutfak ve yemek alanı', el: 'Κουζίνα και τραπεζαρία' } },
      { src: 'img/projects/etolikou-77/render-bathroom.jpg', alt: { en: 'Bathroom', tr: 'Banyo', el: 'Μπάνιο' } },
      { src: 'img/projects/etolikou-77/render-roof-terrace.jpg', alt: { en: 'Roof terrace with pergola', tr: 'Pergolalı çatı terası', el: 'Ταράτσα με πέργκολα' } },
      { src: 'img/projects/etolikou-77/render-gym.jpg', alt: { en: 'Gym and game room', tr: 'Spor salonu ve oyun odası', el: 'Γυμναστήριο και αίθουσα παιχνιδιών' } },
      { src: 'img/projects/etolikou-77/render-exterior-front.jpg', alt: { en: 'The building from the front', tr: 'Binanın önden görünümü', el: 'Η πρόσοψη του κτιρίου' } },
    ],

    intro: {
      en: 'A boutique building in Piraeus with 9 one-bedroom apartments over four levels (ground floor plus three floors). Every apartment is sold fully furnished and equipped, and residents share a roof terrace, a gym and a game room.',
      tr: "Pire'de, dört katta (zemin + 3 kat) 9 adet 1+1 daireden oluşan butik bir bina. Tüm daireler tam eşyalı ve donanımlı olarak satılır; sakinler çatı terası, spor salonu ve oyun odasını ortak kullanır.",
      el: 'Boutique κτίριο στον Πειραιά με 9 διαμερίσματα ενός υπνοδωματίου σε τέσσερα επίπεδα (ισόγειο και τρεις όροφοι). Όλα τα διαμερίσματα πωλούνται πλήρως επιπλωμένα και εξοπλισμένα, και οι ένοικοι μοιράζονται ταράτσα, γυμναστήριο και αίθουσα παιχνιδιών.',
    },

    location: [
      { en: "780 m from the port of Piraeus, Greece's largest port", tr: "Yunanistan'ın en büyük limanı olan Pire Limanı'na 780 m", el: '780 μ. από το λιμάνι του Πειραιά, το μεγαλύτερο λιμάνι της Ελλάδας' },
      { en: 'Close to two metro stations; Metro Line 3 runs to Athens International Airport', tr: "İki metro istasyonuna yakın; Metro 3. hat Atina Uluslararası Havalimanı'na gider", el: 'Κοντά σε δύο σταθμούς μετρό· η Γραμμή 3 φτάνει στο Διεθνές Αεροδρόμιο της Αθήνας' },
      { en: 'Schools, health centres and shops nearby', tr: 'Yakında okullar, sağlık merkezleri ve mağazalar', el: 'Σχολεία, κέντρα υγείας και καταστήματα σε κοντινή απόσταση' },
      { en: 'A few minutes from the waterfront and the centre of Piraeus', tr: 'Sahile ve Pire merkezine birkaç dakika', el: 'Λίγα λεπτά από την παραλία και το κέντρο του Πειραιά' },
    ],

    commonAreas: [
      { en: 'Roof terrace with a landscaped garden, bar, seating, pergola and BBQ', tr: 'Bahçeli çatı terası: bar, oturma alanları, pergola ve barbekü', el: 'Ταράτσα με κήπο, μπαρ, καθιστικό, πέργκολα και μπάρμπεκιου' },
      { en: 'Fully equipped gym in the basement', tr: 'Bodrum katta tam donanımlı spor salonu', el: 'Πλήρως εξοπλισμένο γυμναστήριο στο υπόγειο' },
      { en: 'Game room with table tennis and a lounge area', tr: 'Masa tenisi ve dinlenme alanı olan oyun odası', el: 'Αίθουσα παιχνιδιών με πινγκ πονγκ και χώρο χαλάρωσης' },
      { en: 'A private, lockable storage room for every apartment', tr: 'Her daireye ait kilitli depo', el: 'Ιδιωτική αποθήκη που κλειδώνει για κάθε διαμέρισμα' },
      { en: 'Solar panels on the roof power the common areas, which lowers shared costs', tr: 'Çatıdaki güneş panelleri ortak alanların elektriğini karşılar, böylece aidat giderleri düşer', el: 'Φωτοβολταϊκά στην ταράτσα καλύπτουν το ρεύμα των κοινόχρηστων χώρων και μειώνουν τα κοινόχρηστα' },
    ],

    included: [
      { en: 'Appliances: fridge, built-in oven, ceramic hob, extractor hood, dishwasher, washing machine and dryer, TV, air conditioning', tr: 'Ev aletleri: buzdolabı, ankastre fırın, seramik ocak, davlumbaz, bulaşık makinesi, çamaşır ve kurutma makinesi, TV, klima', el: 'Συσκευές: ψυγείο, εντοιχιζόμενος φούρνος, κεραμική εστία, απορροφητήρας, πλυντήριο πιάτων, πλυντήριο και στεγνωτήριο ρούχων, τηλεόραση, κλιματισμός' },
      { en: 'Furniture: sofa, dining table and chairs, coffee table, kitchen stools, TV unit, side tables, bed and bedside tables', tr: 'Mobilya: kanepe, yemek masası ve sandalyeleri, sehpa, mutfak tabureleri, TV ünitesi, yan sehpalar, yatak ve komodinler', el: 'Έπιπλα: καναπές, τραπεζαρία με καρέκλες, τραπεζάκι σαλονιού, σκαμπό κουζίνας, έπιπλο τηλεόρασης, βοηθητικά τραπεζάκια, κρεβάτι και κομοδίνα' },
      { en: 'Also: light fittings, frames, bedding, crockery and cutlery', tr: 'Ayrıca: aydınlatma armatürleri, çerçeveler, nevresim takımı, tabak ve çatal bıçak takımı', el: 'Επίσης: φωτιστικά, κάδρα, κλινοσκεπάσματα, σερβίτσιο και μαχαιροπίρουνα' },
    ],

    specs: [
      { en: 'Brick walls between apartments, with sound insulation', tr: 'Daireler arasında ses yalıtımlı tuğla duvarlar', el: 'Τούβλινοι τοίχοι μεταξύ των διαμερισμάτων με ηχομόνωση' },
      { en: 'Waterproofed roof terrace', tr: 'Su yalıtımlı çatı terası', el: 'Στεγανοποιημένη ταράτσα' },
      { en: 'Suspended ceilings in the living room, dining area, kitchen and bathrooms', tr: 'Salon, yemek alanı, mutfak ve banyolarda asma tavan', el: 'Ψευδοροφές σε σαλόνι, τραπεζαρία, κουζίνα και μπάνια' },
      { en: '120 × 20 cm wood-look porcelain floors in the living room, kitchen and bedroom', tr: 'Salon, mutfak ve yatak odasında 120 × 20 cm ahşap görünümlü seramik zemin', el: 'Πλακάκια πορσελάνης 120 × 20 εκ. με όψη ξύλου σε σαλόνι, κουζίνα και υπνοδωμάτιο' },
      { en: '60 × 120 cm non-slip tiles in the bathrooms', tr: 'Banyolarda 60 × 120 cm kaymaz seramik', el: 'Αντιολισθητικά πλακάκια 60 × 120 εκ. στα μπάνια' },
      { en: 'Aluminium windows with insulating double glazing', tr: 'Isı yalıtımlı çift camlı alüminyum pencereler', el: 'Κουφώματα αλουμινίου με θερμομονωτικά διπλά τζάμια' },
      { en: 'Wall-hung WCs with concealed cisterns and glass shower cabins', tr: 'Gömme rezervuarlı asma klozetler ve cam duş kabinleri', el: 'Κρεμαστές λεκάνες με εντοιχισμένο καζανάκι και γυάλινες καμπίνες ντους' },
      { en: 'Steel-reinforced security entrance door', tr: 'Çelik takviyeli giriş güvenlik kapısı', el: 'Θωρακισμένη πόρτα εισόδου' },
      { en: 'Legrand Niloé switches and sockets; spotlights and hidden lighting', tr: 'Legrand Niloé anahtar ve prizler; spot ve gizli aydınlatma', el: 'Διακόπτες και πρίζες Legrand Niloé· σποτ και κρυφός φωτισμός' },
      { en: 'Sound-insulated backup generator (100% backup power)', tr: 'Ses yalıtımlı, %100 jeneratörlü yedek güç kaynağı', el: 'Ηχομονωμένη γεννήτρια για 100% εφεδρική παροχή ρεύματος' },
      { en: 'Wiring for a security camera system (lobby and building perimeter)', tr: 'Güvenlik kamera sistemi için altyapı (lobi ve bina çevresi)', el: 'Προεγκατάσταση για σύστημα καμερών ασφαλείας (είσοδος και περίμετρος)' },
    ],

    // Prices from the sales brochure (page 14). NOT CONFIRMED yet:
    // keep pricesConfirmed false until Kerim says they are current.
    // Indoor sizes: the floor plans (brochure pages 9–11) differ a
    // little for some units (e.g. C1 45.20 vs 46.5). Check with Kerim.
    pricesConfirmed: false,
    units: [
      { unit: 'G1', floor: 0, bedrooms: 1, bathrooms: 1, indoor: 44.2, veranda: null, total: 71.04, price: 290000, status: null },
      { unit: 'G2', floor: 0, bedrooms: 1, bathrooms: 1, indoor: 47.5, veranda: null, total: 74.34, price: 303000, status: null },
      { unit: 'G3', floor: 0, bedrooms: 1, bathrooms: 1, indoor: 42, veranda: null, total: 68.84, price: 282000, status: null },
      { unit: 'A1', floor: 1, bedrooms: 1, bathrooms: 1, indoor: 44, veranda: 4.2, total: 75.91, price: 306000, status: null },
      { unit: 'A2', floor: 1, bedrooms: 1, bathrooms: 1, indoor: 47.5, veranda: null, total: 75.27, price: 303000, status: null },
      { unit: 'B1', floor: 2, bedrooms: 1, bathrooms: 1, indoor: 44, veranda: 4.2, total: 75.91, price: 306000, status: null },
      { unit: 'B2', floor: 2, bedrooms: 1, bathrooms: 1, indoor: 47.5, veranda: null, total: 75.27, price: 303000, status: null },
      { unit: 'C1', floor: 3, bedrooms: 1, bathrooms: 1, indoor: 46.5, veranda: null, total: 72.04, price: 299000, status: null },
      { unit: 'C2', floor: 3, bedrooms: 1, bathrooms: 1, indoor: 44.5, veranda: 6.67, total: 81.02, price: 312000, status: null },
    ],
    unitsNote: {
      en: 'Sizes in m². The total area includes a private storage room (3.75 m²) and a share of the common areas (23.09 m²).',
      tr: 'Ölçüler m² cinsindendir. Toplam alana özel depo (3,75 m²) ve ortak alan payı (23,09 m²) dahildir.',
      el: 'Τα εμβαδά σε τ.μ. Το συνολικό εμβαδό περιλαμβάνει ιδιωτική αποθήκη (3,75 τ.μ.) και ποσοστό κοινόχρηστων χώρων (23,09 τ.μ.).',
    },
  },
];
