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
//  - renders:     true if the pictures are computer renders (the
//                 page then says so); leave out for real photos
//  - image:       main photo for the project card
//  - summary:     one short line for the card
//  - gallery:     photos for the project page; put the files in
//                 img/projects/<id>/
//  Only id, name, status and image are needed. Anything else can be
//  left out, and that part of the page is simply not shown.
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
//  - goldenVisa:  true shows "Golden Visa eligible (€250,000 route)".
//                 Only set it when Kerim/his lawyer has confirmed it.
//  - videos:      YouTube videos, e.g.
//                 [{ youtube: 'AJryoC7JIyQ', thumb: 'img/projects/<id>/video.jpg' }]
//                 (youtube = the code at the end of the video link).
//                 The video only loads from YouTube when someone
//                 clicks play.
// ============================================================
const projects = [
  {
    id: 'etolikou-77',
    name: { en: 'Etolikou 77', tr: 'Etolikou 77', el: 'Αιτωλικού 77' },
    area: { en: 'Piraeus', tr: 'Pire', el: 'Πειραιάς' },
    status: 'completed',
    completion: '2026',
    renders: true,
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

    // Prices from the sales brochure (page 14), confirmed current
    // on 2026-12-21.
    // Indoor sizes: the floor plans (brochure pages 9–11) differ a
    // little for some units (e.g. C1 45.20 vs 46.5). Check with Kerim.
    pricesConfirmed: true,
    goldenVisa: true,
    units: [
      { unit: 'G1', floor: 0, bedrooms: 1, bathrooms: 1, indoor: 44.2, veranda: null, total: 71.04, price: 290000, status: 'available' },
      { unit: 'G2', floor: 0, bedrooms: 1, bathrooms: 1, indoor: 47.5, veranda: null, total: 74.34, price: 303000, status: 'available' },
      { unit: 'G3', floor: 0, bedrooms: 1, bathrooms: 1, indoor: 42, veranda: null, total: 68.84, price: 282000, status: 'available' },
      { unit: 'A1', floor: 1, bedrooms: 1, bathrooms: 1, indoor: 44, veranda: 4.2, total: 75.91, price: 306000, status: 'available' },
      { unit: 'A2', floor: 1, bedrooms: 1, bathrooms: 1, indoor: 47.5, veranda: null, total: 75.27, price: 303000, status: 'available' },
      { unit: 'B1', floor: 2, bedrooms: 1, bathrooms: 1, indoor: 44, veranda: 4.2, total: 75.91, price: 306000, status: 'available' },
      { unit: 'B2', floor: 2, bedrooms: 1, bathrooms: 1, indoor: 47.5, veranda: null, total: 75.27, price: 303000, status: 'available' },
      { unit: 'C1', floor: 3, bedrooms: 1, bathrooms: 1, indoor: 46.5, veranda: null, total: 72.04, price: 299000, status: 'reserved' },
      { unit: 'C2', floor: 3, bedrooms: 1, bathrooms: 1, indoor: 44.5, veranda: 6.67, total: 81.02, price: 312000, status: 'available' },
    ],
    unitsNote: {
      en: 'Sizes in m². The total area includes a private storage room (3.75 m²) and a share of the common areas (23.09 m²).',
      tr: 'Ölçüler m² cinsindendir. Toplam alana özel depo (3,75 m²) ve ortak alan payı (23,09 m²) dahildir.',
      el: 'Τα εμβαδά σε τ.μ. Το συνολικό εμβαδό περιλαμβάνει ιδιωτική αποθήκη (3,75 τ.μ.) και ποσοστό κοινόχρηστων χώρων (23,09 τ.μ.).',
    },
  },
  {
    // To confirm with Kerim: area (neighbourhood), year, number of
    // apartments. The user wrote 'Askilipiou'; the usual spelling is
    // Asklipiou (Ασκληπιού).
    id: 'asklipiou-46',
    name: { en: 'Asklipiou 46', tr: 'Asklipiou 46', el: 'Ασκληπιού 46' },
    status: 'soldout',
    image: 'img/projects/asklipiou-46/01-living-kitchen.jpg',
    gallery: [
      { src: 'img/projects/asklipiou-46/01-living-kitchen.jpg', alt: { en: 'Living room and kitchen', tr: 'Salon ve mutfak', el: 'Σαλόνι και κουζίνα' } },
      { src: 'img/projects/asklipiou-46/02-living-dining.jpg', alt: { en: 'Living and dining area', tr: 'Salon ve yemek alanı', el: 'Σαλόνι και τραπεζαρία' } },
      { src: 'img/projects/asklipiou-46/03-dining-kitchen.jpg', alt: { en: 'Dining area and kitchen', tr: 'Yemek alanı ve mutfak', el: 'Τραπεζαρία και κουζίνα' } },
      { src: 'img/projects/asklipiou-46/04-living-entrance.jpg', alt: { en: 'Living room', tr: 'Salon', el: 'Σαλόνι' } },
      { src: 'img/projects/asklipiou-46/05-bedroom-1.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/asklipiou-46/06-bedroom-1-ensuite.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/asklipiou-46/07-bedroom-2.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/asklipiou-46/08-bedroom-2-wardrobe.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/asklipiou-46/09-bathroom.jpg', alt: { en: 'Bathroom', tr: 'Banyo', el: 'Μπάνιο' } },
      { src: 'img/projects/asklipiou-46/10-wc.jpg', alt: { en: 'Guest WC', tr: 'Misafir WC', el: 'WC' } },
      { src: 'img/projects/asklipiou-46/11-hallway.jpg', alt: { en: 'Hallway', tr: 'Koridor', el: 'Διάδρομος' } },
      { src: 'img/projects/asklipiou-46/12-balcony.jpg', alt: { en: 'Balcony', tr: 'Balkon', el: 'Μπαλκόνι' } },
      { src: 'img/projects/asklipiou-46/13-balcony-trees.jpg', alt: { en: 'Balcony', tr: 'Balkon', el: 'Μπαλκόνι' } },
    ],
    intro: {
      en: 'An apartment renovated by Falcon and sold fully furnished. The project is complete and sold out.',
      tr: 'Falcon tarafından yenilenen ve tam eşyalı olarak satılan bir daire. Proje tamamlandı ve tümü satıldı.',
      el: 'Διαμέρισμα που ανακαίνισε η Falcon και πουλήθηκε πλήρως επιπλωμένο. Το έργο έχει ολοκληρωθεί και έχει πουληθεί.',
    },
  },
  {
    // To confirm with Kerim: Greek spelling of the name, area, year,
    // number of apartments.
    id: 'gazias-1',
    name: { en: 'Gazias 1', tr: 'Gazias 1', el: 'Gazias 1' },
    status: 'soldout',
    image: 'img/projects/gazias-1/01-living-dining.jpg',
    gallery: [
      { src: 'img/projects/gazias-1/01-living-dining.jpg', alt: { en: 'Living and dining area', tr: 'Salon ve yemek alanı', el: 'Σαλόνι και τραπεζαρία' } },
      { src: 'img/projects/gazias-1/02-living-room.jpg', alt: { en: 'Living room', tr: 'Salon', el: 'Σαλόνι' } },
      { src: 'img/projects/gazias-1/03-living-tv.jpg', alt: { en: 'Living room', tr: 'Salon', el: 'Σαλόνι' } },
      { src: 'img/projects/gazias-1/04-kitchen.jpg', alt: { en: 'Kitchen', tr: 'Mutfak', el: 'Κουζίνα' } },
      { src: 'img/projects/gazias-1/05-kitchen-dining.jpg', alt: { en: 'Dining area and kitchen', tr: 'Yemek alanı ve mutfak', el: 'Τραπεζαρία και κουζίνα' } },
      { src: 'img/projects/gazias-1/06-kitchen-fridge.jpg', alt: { en: 'Kitchen', tr: 'Mutfak', el: 'Κουζίνα' } },
      { src: 'img/projects/gazias-1/07-bedroom-1.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/gazias-1/08-bedroom-1-front.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/gazias-1/09-bedroom-2.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/gazias-1/10-bathroom.jpg', alt: { en: 'Bathroom', tr: 'Banyo', el: 'Μπάνιο' } },
      { src: 'img/projects/gazias-1/11-shower-laundry.jpg', alt: { en: 'Bathroom', tr: 'Banyo', el: 'Μπάνιο' } },
      { src: 'img/projects/gazias-1/12-balcony-lounge.jpg', alt: { en: 'Balcony', tr: 'Balkon', el: 'Μπαλκόνι' } },
      { src: 'img/projects/gazias-1/13-balcony-dining.jpg', alt: { en: 'Balcony', tr: 'Balkon', el: 'Μπαλκόνι' } },
    ],
    intro: {
      en: 'An apartment renovated by Falcon and sold fully furnished. The project is complete and sold out.',
      tr: 'Falcon tarafından yenilenen ve tam eşyalı olarak satılan bir daire. Proje tamamlandı ve tümü satıldı.',
      el: 'Διαμέρισμα που ανακαίνισε η Falcon και πουλήθηκε πλήρως επιπλωμένο. Το έργο έχει ολοκληρωθεί και έχει πουληθεί.',
    },
  },
  {
    // Area from the photo album name ('Athens - Koukaki').
    // To confirm with Kerim: year, number of apartments.
    id: 'aglavrou',
    name: { en: 'Aglavrou', tr: 'Aglavrou', el: 'Αγλαύρου' },
    area: { en: 'Koukaki, Athens', tr: 'Koukaki, Atina', el: 'Κουκάκι, Αθήνα' },
    status: 'soldout',
    image: 'img/projects/aglavrou/living-room.jpg',
    gallery: [
      { src: 'img/projects/aglavrou/living-room.jpg', alt: { en: 'Living room', tr: 'Salon', el: 'Σαλόνι' } },
      { src: 'img/projects/aglavrou/kitchen-dining.jpg', alt: { en: 'Dining area and kitchen', tr: 'Yemek alanı ve mutfak', el: 'Τραπεζαρία και κουζίνα' } },
      { src: 'img/projects/aglavrou/living-tv.jpg', alt: { en: 'Living room', tr: 'Salon', el: 'Σαλόνι' } },
      { src: 'img/projects/aglavrou/bedroom-1.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/aglavrou/bedroom-2.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/aglavrou/balcony.jpg', alt: { en: 'Balcony', tr: 'Balkon', el: 'Μπαλκόνι' } },
      { src: 'img/projects/aglavrou/balcony-street.jpg', alt: { en: 'Balcony', tr: 'Balkon', el: 'Μπαλκόνι' } },
    ],
    intro: {
      en: 'A Falcon renovation in Koukaki, Athens. The project is complete and sold out.',
      tr: "Atina'nın Koukaki semtinde bir Falcon renovasyonu. Proje tamamlandı ve tümü satıldı.",
      el: 'Ανακαίνιση της Falcon στο Κουκάκι, στην Αθήνα. Το έργο έχει ολοκληρωθεί και έχει πουληθεί.',
    },
  },
  {
    // To confirm with Kerim: is 'Victoria' the project name or the area
    // (Victoria / Βικτώρια, Athens)? Street, year, number of apartments.
    id: 'victoria',
    name: { en: 'Apartment in Victoria', tr: "Victoria'da daire", el: 'Διαμέρισμα στη Βικτώρια' },
    area: { en: 'Victoria, Athens', tr: 'Victoria, Atina', el: 'Βικτώρια, Αθήνα' },
    status: 'completed',
    image: 'img/projects/victoria/01-living-room.jpg',
    gallery: [
      { src: 'img/projects/victoria/01-living-room.jpg', alt: { en: 'Living room', tr: 'Salon', el: 'Σαλόνι' } },
      { src: 'img/projects/victoria/02-living-dining.jpg', alt: { en: 'Living and dining area', tr: 'Salon ve yemek alanı', el: 'Σαλόνι και τραπεζαρία' } },
      { src: 'img/projects/victoria/03-living-room.jpg', alt: { en: 'Living room', tr: 'Salon', el: 'Σαλόνι' } },
      { src: 'img/projects/victoria/04-living-balcony-door.jpg', alt: { en: 'Living room', tr: 'Salon', el: 'Σαλόνι' } },
      { src: 'img/projects/victoria/05-kitchen.jpg', alt: { en: 'Kitchen', tr: 'Mutfak', el: 'Κουζίνα' } },
      { src: 'img/projects/victoria/06-bedroom-1.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/victoria/07-bedroom-2.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/victoria/08-bedroom-2-wardrobe.jpg', alt: { en: 'Bedroom', tr: 'Yatak odası', el: 'Υπνοδωμάτιο' } },
      { src: 'img/projects/victoria/09-bathroom.jpg', alt: { en: 'Bathroom', tr: 'Banyo', el: 'Μπάνιο' } },
      { src: 'img/projects/victoria/10-hallway.jpg', alt: { en: 'Hallway', tr: 'Koridor', el: 'Διάδρομος' } },
      { src: 'img/projects/victoria/11-entrance.jpg', alt: { en: 'Entrance hall', tr: 'Giriş holü', el: 'Χολ εισόδου' } },
      { src: 'img/projects/victoria/12-balcony.jpg', alt: { en: 'Balcony', tr: 'Balkon', el: 'Μπαλκόνι' } },
    ],
    intro: {
      en: 'An apartment renovated by Falcon. The renovation is complete.',
      tr: 'Falcon tarafından yenilenen bir daire. Renovasyon tamamlandı.',
      el: 'Διαμέρισμα που ανακαίνισε η Falcon. Η ανακαίνιση έχει ολοκληρωθεί.',
    },
  },
  {
    // From Kerim's YouTube short 9aktMl1escA. Ask Kerim: street, photos, year, size.
    id: 'ano-patisia-1',
    name: { en: 'Apartment in Ano Patisia', tr: "Ano Patisia'da daire", el: 'Διαμέρισμα στα Άνω Πατήσια' },
    area: { en: 'Ano Patisia, Athens', tr: 'Ano Patisia, Atina', el: 'Άνω Πατήσια, Αθήνα' },
    status: 'soldout',
    image: 'img/projects/ano-patisia-1/video-9aktMl1escA.jpg',
    videos: [{ youtube: '9aktMl1escA', thumb: 'img/projects/ano-patisia-1/video-9aktMl1escA.jpg' }],
    intro: {
      en: 'A Golden Visa property delivered by Falcon. The project is complete and sold.',
      tr: 'Falcon tarafından teslim edilen bir Golden Visa mülkü. Proje tamamlandı ve satıldı.',
      el: 'Ακίνητο Golden Visa που παρέδωσε η Falcon. Το έργο έχει ολοκληρωθεί και έχει πουληθεί.',
    },
  },
  {
    // From Kerim's YouTube short AJryoC7JIyQ. Ask Kerim: street, photos, year, size.
    id: 'ano-patisia-2',
    name: { en: 'Garden apartment in Ano Patisia', tr: "Ano Patisia'da bahçeli daire", el: 'Διαμέρισμα με κήπο στα Άνω Πατήσια' },
    area: { en: 'Ano Patisia, Athens', tr: 'Ano Patisia, Atina', el: 'Άνω Πατήσια, Αθήνα' },
    status: 'soldout',
    image: 'img/projects/ano-patisia-2/video-AJryoC7JIyQ.jpg',
    videos: [{ youtube: 'AJryoC7JIyQ', thumb: 'img/projects/ano-patisia-2/video-AJryoC7JIyQ.jpg' }],
    intro: {
      en: 'A Golden Visa property delivered by Falcon. The project is complete and sold.',
      tr: 'Falcon tarafından teslim edilen bir Golden Visa mülkü. Proje tamamlandı ve satıldı.',
      el: 'Ακίνητο Golden Visa που παρέδωσε η Falcon. Το έργο έχει ολοκληρωθεί και έχει πουληθεί.',
    },
  },
  {
    // From Kerim's YouTube short 2dhsR0HNrTo. Ask Kerim: street, photos, year, size.
    id: 'kallithea-1',
    name: { en: 'Apartment in Kallithea', tr: "Kallithea'da daire", el: 'Διαμέρισμα στην Καλλιθέα' },
    area: { en: 'Kallithea, Athens', tr: 'Kallithea, Atina', el: 'Καλλιθέα, Αθήνα' },
    status: 'soldout',
    image: 'img/projects/kallithea-1/video-2dhsR0HNrTo.jpg',
    videos: [{ youtube: '2dhsR0HNrTo', thumb: 'img/projects/kallithea-1/video-2dhsR0HNrTo.jpg' }],
    intro: {
      en: 'A Golden Visa property delivered by Falcon. The project is complete and sold.',
      tr: 'Falcon tarafından teslim edilen bir Golden Visa mülkü. Proje tamamlandı ve satıldı.',
      el: 'Ακίνητο Golden Visa που παρέδωσε η Falcon. Το έργο έχει ολοκληρωθεί και έχει πουληθεί.',
    },
  },
];
