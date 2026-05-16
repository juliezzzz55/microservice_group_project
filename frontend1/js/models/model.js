export const hotelData = {
  navLinks: [
    { label: 'Chambres', href: 'chambres.html' },
    {
      label: 'Experiences Julemma',
      children: [
        { label: 'Julemma Cleaning', href: 'concierge.html' },
        { label: 'Cave a Vins', href: 'wine-cellar.html' },
        { label: 'Salle de Bal', href: 'ballroom.html' },
        { label: 'Croisiere Privee', href: 'cruise.html' }
      ]
    },
    { label: 'Restaurant', href: 'restaurant.html' },
    { label: 'Spa', href: 'spa.html' },
    { label: 'A propos', href: 'about.html' }
  ],
  auth: {
    navCta: 'Connexion',
    heroCta: 'Espace membre',
    loginHref: 'index.html#login',
    signupHref: 'signup.html',
    sectionTag: 'Acces Prive',
    accent: 'suite digitale',
    subtitle: 'Retrouvez vos reservations, vos preferences et vos avantages exclusifs dans un espace pense comme le reste de votre sejour.',
    badge: 'Membres Julemma',
    visualTitle: 'Un accueil prolonge en ligne',
    visualText: 'Une interface sobre, confidentielle et haut de gamme pour gerer votre experience avant meme votre arrivee.',
    highlights: ['Check-in prioritaire', 'Preferences enregistrees', 'Offres privees'],
    emailLabel: 'Email',
    emailPlaceholder: 'votre@email.com',
    passwordLabel: 'Mot de passe',
    passwordPlaceholder: 'Entrez votre mot de passe',
    rememberLabel: 'Se souvenir de moi',
    forgotLabel: 'Mot de passe oublie',
    submitLabel: 'Se connecter',
    secondaryLabel: 'Creer un compte'
  },
  signup: {
    pageTitle: 'Creation de compte',
    badge: 'Nouvelle Adresse Privee',
    sectionTag: 'Inscription',
    accent: 'compte Julemma',
    visualTitle: 'Ouvrez votre cle numerique',
    visualText: 'Preparez votre prochain sejour en quelques minutes et conservez vos envies dans un espace personnel pense comme une extension de l hotel.',
    highlights: ['Reservations centralisees', 'Preferences personnelles', 'Avantages membres'],
    firstNameLabel: 'Prenom',
    firstNamePlaceholder: 'Emma',
    lastNameLabel: 'Nom',
    lastNamePlaceholder: 'Dupont',
    emailLabel: 'Email',
    emailPlaceholder: 'votre@email.com',
    phoneLabel: 'Telephone',
    phonePlaceholder: '+41 79 000 00 00',
    passwordLabel: 'Mot de passe',
    passwordPlaceholder: 'Creez un mot de passe',
    confirmPasswordLabel: 'Confirmer',
    confirmPasswordPlaceholder: 'Retapez votre mot de passe',
    consentLabel: 'J accepte les conditions et la politique de confidentialite',
    submitLabel: 'Creer mon compte',
    secondaryLabel: 'Deja membre ? Se connecter'
  },
  hero: {
    eyebrow: '★★★★★ - Fribourg, Suisse',
    title: 'Hotel',
    titleAccent: 'Julemma',
    subtitle: "L'art de vivre a la suisse depuis 1667",
    primaryCta: 'Reserver un sejour',
    secondaryCta: 'Decouvrir'
  },
  marqueeItems: [
    'Spa & Bien-etre',
    'Restaurant Etoile',
    'Suite Presidentielle',
    'Conciergerie 24h',
    'Terrasse Panoramique',
    'Cave a Vins',
    'Salle de Bal',
    'Service Prive'
  ],
  about: {
    tag: 'Notre Histoire',
    accent: 'chaque detail',
    body: "Fonde en 1667 par la famille Julemma, l'Hotel Julemma est bien plus qu'un palace. C'est un sanctuaire ou l'architecture classique dialogue avec un design contemporain raffine. Chaque espace est concu pour reveler la beaute du silence et du luxe discret.",
    cta: 'Notre philosophie',
    stats: [
      { value: '132', label: 'Suites & Chambres' },
      { value: '1667', label: 'Depuis' },
      { value: '3', label: 'Etoiles Michelin' }
    ]
  },
  rooms: {
    tag: 'Nos Hebergements',
    accent: 'penses pour vous',
    items: [
      {
        slug: 'suite-presidentielle',
        name: 'Suite Presidentielle',
        price: 'A partir de 1 850 CHF / nuit',
        basePrice: 1850,
        className: 'room-img-suite',
        image: 'images/suitepresidentielle.png',
        bathroomImage: 'images/toilettesuitepresidentielle.png',
        featured: true,
        detail: 'Salon prive, terrasse panoramique et service dedie.',
        capacity: '2 adultes',
        maxAdults: 2,
        maxChildren: 1,
        surface: '120 m2',
        features: ['Terrasse privee', 'Salon separe', 'Service dedie', 'Salle de bain signature']
      },
      {
        slug: 'chambre-deluxe',
        name: 'Chambre Deluxe',
        price: 'A partir de 620 CHF / nuit',
        basePrice: 620,
        className: 'room-img-deluxe',
        image: 'images/chambredeluxe.png',
        bathroomImage: 'images/toilettechambredeluxeetfamiliale.png',
        featured: false,
        detail: 'Lumiere douce, balcon et espace salon pour deux.',
        capacity: '2 adultes',
        maxAdults: 2,
        maxChildren: 1,
        surface: '48 m2',
        features: ['Balcon lumineux', 'Coin salon', 'Lit king size', 'Salle de bain en pierre']
      },
      {
        slug: 'junior-suite',
        name: 'Junior Suite',
        price: 'A partir de 980 CHF / nuit',
        basePrice: 980,
        className: 'room-img-junior',
        image: 'images/suitejunior.png',
        bathroomImage: 'images/toilettesuitejunior.png',
        featured: false,
        detail: 'Volume genereux, coin sejour et vue ouverte.',
        capacity: '2 adultes',
        maxAdults: 2,
        maxChildren: 1,
        surface: '68 m2',
        features: ['Coin sejour', 'Vue ouverte', 'Dressing', 'Salle de bain lumineuse']
      },
      {
        slug: 'chambre-familiale',
        name: 'Chambre Familiale',
        price: 'A partir de 760 CHF / nuit',
        basePrice: 760,
        className: 'room-img-family',
        image: 'images/chambrefamiliale.png',
        bathroomImage: 'images/toilettechambredeluxeetfamiliale.png',
        featured: false,
        detail: 'Espace pense pour les familles, lits enfants et salon confortable.',
        capacity: '2 adultes et 2 enfants',
        maxAdults: 2,
        maxChildren: 2,
        surface: '74 m2',
        features: ['Espace enfants', 'Lit familial', 'Salon confortable', 'Rangements integres']
      },
      {
        slug: 'chambre-standard',
        name: 'Chambre Standard',
        price: 'A partir de 420 CHF / nuit',
        basePrice: 420,
        className: 'room-img-standard',
        image: 'images/chambrestandard.png',
        bathroomImage: 'images/toilettechambrestandard.png',
        featured: false,
        detail: 'Confort essentiel, balcon lumineux et calme absolu.',
        capacity: '2 adultes',
        maxAdults: 2,
        maxChildren: 1,
        surface: '34 m2',
        features: ['Balcon', 'Bureau discret', 'Lit queen size', 'Salle de bain compacte']
      }
    ],
    sharedGallery: [
      { title: 'Piscine', image: 'images/piscine.png' },
      { title: 'Reception', image: 'images/reception.png' },
      { title: 'Bar', image: 'images/bar.png' },
      { title: 'Buffet', image: 'images/buffet.png' },
      { title: 'Couloirs', image: 'images/couloirs.png' },
      { title: 'Hotel Julemma', image: 'images/julemmahotel.png' }
    ],
    page: {
      eyebrow: 'Suites & chambres',
      title: 'Chambres',
      titleAccent: 'Julemma',
      subtitle: 'Choisissez votre espace, de la chambre calme a la suite signature.',
      introTag: 'Collection',
      introTitle: 'Cinq adresses dans une meme maison',
      introText: 'Chaque chambre reprend les codes de Julemma: matieres naturelles, lumiere douce, confort discret et service attentif.'
    }
  },
  experiences: {
    tag: 'Privileges',
    accent: 'Julemma',
    items: [
      { number: '01', title: 'Spa Sensoriel', text: '2 400 m2 dedies au bien-etre. Bains thermaux, hammam de marbre et soins exclusifs.' },
      { number: '02', title: 'Restaurant Julemma', text: 'Une cuisine de haute precision qui reinvente la gastronomie francaise avec audace.' },
      { number: '03', title: 'Conciergerie', text: 'Un service disponible 24h/24, anticipant chacun de vos desirs avec discretion.' },
      { number: '04', title: 'Rooftop Julemma', text: 'Vue panoramique sur la ville et cocktails de coucher de soleil en altitude.' }
    ]
  },
  gallery: {
    tag: 'Galerie',
    accent: 'a part entiere',
    items: [
      { label: "Le Hall d'Honneur", image: 'images/reception.png' },
      { label: 'Salon Prive', image: 'images/julemmahotel.png' },
      { label: 'Couloirs Signature', image: 'images/couloirs.png' },
      { label: 'Spa & Piscine', image: 'images/piscine.png' },
      { label: 'Restaurant Julemma', image: 'images/salleprincipale.png' }
    ]
  },
  restaurant: {
    menuHref: 'menu.html',
    hero: {
      eyebrow: 'Table Signature - Reservation recommande',
      title: 'Restaurant',
      titleAccent: 'Julemma',
      subtitle: 'Une scene gastronomique entre braise, beurre noisette et lumière doree.'
    },
    story: {
      tag: 'L Adresse',
      accent: 'de saison',
      body: 'Le restaurant julemma imagine une cuisine precise et enveloppante, ou les produits du terroir suisse rencontrent des gestes francs, des sauces claires et une presentation presque architecturale.',
      notes: ['12 tables seulement', 'Service du soir en 7 temps', 'Cave de 400 references'],
      image: 'images/salleprincipale.png'
    },
    signature: {
      tag: 'Le Chef',
      title: 'Une partition de textures',
      body: 'Chaque assiette cherche l equilibre parfait entre intensite, silence et longueur en bouche. Les cuissons sont courtes, les jus concentres, les finitions volontairement minimalistes.',
      dishes: [
        { name: 'Langoustine, verveine, beurre blanc', detail: 'Texture nacree, agrumes doux et herbes fraiches' },
        { name: 'Veau de lait, morilles, jus lie', detail: 'Une assiette ample, profonde, precise' },
        { name: 'Poire conference, vanille fumee, amande', detail: 'Final lumineux, sec et elegant' }
      ]
    },
    menu: {
      tag: 'Menu Degustation',
      items: [
        { course: '01', title: 'Mise en bouche', text: 'Truite alpine, creme crue et caviar herbace.' },
        { course: '02', title: 'Entree', text: 'Saint-Jacques, topinambour et sabayon champagne.' },
        { course: '03', title: 'Poisson', text: 'Omble chevalier, fenouil braise et jus safrane.' },
        { course: '04', title: 'Viande', text: 'Pigeon roti, betterave laquee et reduction cacao.' },
        { course: '05', title: 'Dessert', text: 'Miel brun, poire et creme glacée noisette.' }
      ]
    },
    gallery: [
      { title: 'Salle Principale', image: 'images/salleprincipale.png' },
      { title: 'Le Chef', image: 'images/chef.png' },
      { title: 'Cave Privee', image: 'images/cave.png' }
    ],
    reservation: {
      title: 'Reservez votre table',
      text: 'Service du mercredi au dimanche. Tenue elegante recommandee. Nous accueillons egalement les diners prives sur demande.',
      primary: 'Demander une table',
      secondary: 'Voir la carte des vins'
    }
  },
  menuPage: {
    hero: {
      eyebrow: 'Carte de saison - Service du soir',
      title: 'La',
      titleAccent: 'Carte',
      subtitle: 'Un menu pense comme une promenade lente, precise et lumineuse.'
    },
    intro: {
      tag: 'Selection',
      accent: 'du moment',
      body: 'La carte evolue au fil des arrivages, mais conserve une ecriture nette: beaux produits, sauces courtes, assaisonnements francs et dressages aeriens.',
      notes: ['Produits locaux', 'Accords mets-vins', 'Version vegetarienne']
    },
    courses: [
      {
        title: 'Entrees',
        items: [
          { name: 'Saint-Jacques, topinambour, champagne', price: '34 CHF' },
          { name: 'Betterave confite, chevre frais, noisette', price: '22 CHF' },
          { name: 'Foie gras poele, poire acidulee, brioche', price: '32 CHF' }
        ]
      },
      {
        title: 'Plats',
        items: [
          { name: 'Omble chevalier, fenouil braise, jus safrane', price: '48 CHF' },
          { name: 'Veau de lait, morilles, reduction cremee', price: '56 CHF' },
          { name: 'Celeri-roti, truffe noire, jus vegetal', price: '39 CHF' }
        ]
      },
      {
        title: 'Desserts',
        items: [
          { name: 'Poire conference, vanille fumee, amande', price: '18 CHF' },
          { name: 'Chocolat grand cru, sarrasin, creme legere', price: '19 CHF' },
          { name: 'Agrumes confits, meringue, huile d olive douce', price: '17 CHF' }
        ]
      }
    ],
    visuals: [
      { title: 'Plat Etoile', image: 'images/platetoile.png' },
      { title: 'Le Chef', image: 'images/chef.png' },
      { title: 'Salle Principale', image: 'images/salleprincipale.png' },
      { title: 'Accord de Cave', image: 'images/cave.png' }
    ],
    tasting: {
      tag: 'Degustation',
      title: 'Le parcours en sept services',
      text: 'Une experience complete construite autour des textures, des jus et d une progression delicate du vegetal vers l iode, puis vers des notes plus profondes.',
      steps: ['Amuse-bouche', 'Iode', 'Vegetal', 'Poisson', 'Viande', 'Pre-dessert', 'Dessert']
    }
  },
  spaPage: {
    hero: {
      eyebrow: 'Bien-etre holistique - Acces sur reservation',
      title: 'Spa',
      titleAccent: 'Sensoriel',
      subtitle: 'Une parenthese minerale entre eau tiede, vapeur douce et lumiere feutree.'
    },
    intro: {
      tag: 'Le Sanctuaire',
      accent: 'du calme',
      body: 'Le spa Julemma est pense comme une respiration longue. Matières mates, bassins silencieux, soins sur mesure et parcours thermal construisent une experience de recentrage tres epuree.',
      notes: ['Bassins thermaux', 'Hammam de marbre', 'Cabines duo']
    },
    rituals: {
      tag: 'Rituels',
      items: [
        { number: '01', title: 'Parcours Eau & Chaleur', text: 'Sauna sec, vapeur legere, douche sensorielle et bassin tempere.' },
        { number: '02', title: 'Soin Signature', text: 'Massage profond aux huiles chaudes et gestes lents inspires du drainage.' },
        { number: '03', title: 'Repos Mineral', text: 'Tisanerie, lits chauffants et lumiere tamisee pour prolonger la deconnexion.' }
      ]
    },
    treatments: [
      { title: 'Massage Signature', detail: '80 min - huiles chaudes, pressions profondes', price: '220 CHF' },
      { title: 'Soin Visage Lumiere', detail: '60 min - texture soyeuse et eclat immediat', price: '180 CHF' },
      { title: 'Rituel Hammam', detail: '90 min - vapeur, gommage et enveloppement', price: '250 CHF' }
    ],
    hours: {
      tag: 'Horaires',
      items: [
        { label: 'Lundi - Jeudi', value: '09:00 - 21:00' },
        { label: 'Vendredi - Samedi', value: '08:30 - 22:00' },
        { label: 'Dimanche', value: '09:00 - 20:00' },
        { label: 'Derniere arrivee soin', value: '90 min avant fermeture' }
      ]
    },
    gallery: [
      { title: 'Bassin Principal', image: 'images/piscine.png' },
      { title: 'Cabine de Soin', image: 'images/spa.png' },
      { title: 'Lounge Mineral', image: 'images/julemmahotel.png' }
    ],
    booking: {
      title: 'Reservez votre rituel',
      text: 'Acces prive, disponibilites limitees et preparation personnalisee selon vos envies de recuperation ou de detente.',
      primary: 'Planifier un soin',
      secondary: 'Voir les horaires'
    }
  },
  rooftopPage: {
    hero: {
      eyebrow: 'Altitude douce - Sunset sessions',
      title: 'Rooftop',
      titleAccent: 'Bar',
      subtitle: 'Cocktails clairs, vue panoramique et matieres dorees au-dessus de la ville.'
    },
    intro: {
      tag: 'Le Belvedere',
      accent: 'en altitude',
      body: 'Le rooftop Julemma ouvre un salon aerien ou le cuivre, le lin et la lumiere de fin de journee composent une atmosphère calme, precise et ouverte sur les toits de Fribourg.',
      notes: ['Sunset cocktails', 'Petites assiettes', 'DJ set discret le week-end']
    },
    features: [
      { number: '01', title: 'Signature Cocktails', text: 'Des boissons architecturales construites autour des herbes, des agrumes et des infusions maison.' },
      { number: '02', title: 'Terrasse Chauffee', text: 'Un confort discret meme apres la tombee du soir, avec banquettes profondes et lumiere ambrée.' },
      { number: '03', title: 'Vue Panoramique', text: 'Un horizon large, ideal pour un aperitif lent ou une fin de service plus festive.' }
    ],
    highlights: [
      { title: 'Golden Hour', detail: '17:30 - 19:30, lumiere rasante et carte courte', price: 'Signature' },
      { title: 'Bar a Champagne', detail: 'Selection de cuvees, verres et accords iodés', price: 'Prestige' },
      { title: 'Late Lounge', detail: 'Cocktails texturés et ambiance musicale douce', price: 'Nocturne' }
    ],
    gallery: [
      { title: 'Salon Exterieur', className: 'ag-1' },
      { title: 'Comptoir Cuivre', className: 'ag-2' },
      { title: 'Vue au Soleil Couchant', className: 'ag-3' }
    ],
    booking: {
      title: 'Montez prendre un verre',
      text: 'Le rooftop accueille les clients de l hotel et les reservations exterieures selon disponibilite.',
      primary: 'Reserver au rooftop',
      secondary: 'Voir les horaires'
    }
  },
  eventsPage: {
    hero: {
      eyebrow: 'Rencontres privees - Cadre signature',
      title: 'Evenements',
      titleAccent: 'Prives',
      subtitle: 'Des espaces calmes et ciselés pour celebrer, presenter ou recevoir avec precision.'
    },
    intro: {
      tag: 'Reception',
      accent: 'sur mesure',
      body: 'Julemma accueille diners prives, lancements, reunions confidentielles et celebratons dans des salons adaptables, avec une direction artistique et un service volontairement sobres.',
      notes: ['Jusqu a 120 invites', 'Technique integree', 'Accompagnement scenographique']
    },
    features: [
      { number: '01', title: 'Salons Modulables', text: 'Configuration fluide pour diner assis, cocktail, conference ou presentation presse.' },
      { number: '02', title: 'Service Dedie', text: 'Une equipe unique pour coordonner la restauration, le rythme de salle et les details d accueil.' },
      { number: '03', title: 'Signature Visuelle', text: 'Mise en scene sobre, matieres nobles et lumiere adaptee a votre ton.' }
    ],
    highlights: [
      { title: 'Diner de Direction', detail: 'Salon prive, menu en plusieurs temps, accords vins', price: 'Intimiste' },
      { title: 'Lancement de Marque', detail: 'Cocktail, habillage floral et parcours invite', price: 'Editorial' },
      { title: 'Celebration', detail: 'Musique, art de table et coordination complete', price: 'Sur mesure' }
    ],
    gallery: [
      { title: 'Salon de Reception', className: 'ag-4' },
      { title: 'Table de Gala', className: 'ag-5' },
      { title: 'Mise en Scene', className: 'ag-6' }
    ],
    booking: {
      title: 'Imaginer votre reception',
      text: 'Nous construisons chaque evenement avec un cahier d intentions clair, du premier repérage au dernier service.',
      primary: 'Parler a l equipe evenements',
      secondary: 'Demander une brochure'
    }
  },
  conciergePage: {
      hero: {
        eyebrow: 'Interventions techniques - Parc informatique',
        title: 'Julemma',
        titleAccent: 'Cleaning',
        subtitle: 'Un service specialise dans le nettoyage, l entretien et la remise en etat du materiel informatique.'
      },
      intro: {
        tag: 'Nettoyage IT',
        accent: 'du materiel',
        body: 'Julemma Cleaning intervient sur les postes de travail, tours, laptops, écrans, claviers et périphériques avec une approche methodique, propre et adaptée aux contraintes du materiel informatique professionnel.',
        notes: ['PC fixes & portables', 'Claviers & ecrans', 'Ateliers & bureaux']
      },
      features: [
        { number: '01', title: 'Nettoyage interne', text: 'Depoussierage de tours, ventilateurs, filtres, cartes et compartiments avec gestes adaptes.' },
        { number: '02', title: 'Nettoyage externe', text: 'Ecrans, coques, claviers, souris, stations de travail et surfaces sensibles remis au propre.' },
        { number: '03', title: 'Maintenance preventive', text: 'Controle visuel, amélioration du flux d air et recommandations pour prolonger la duree de vie du parc.' }
      ],
      highlights: [
        { title: 'Poste individuel', detail: 'Nettoyage complet d un setup bureautique ou gaming', price: 'A partir de 49 CHF' },
        { title: 'Pack entreprise', detail: 'Intervention sur plusieurs machines avec protocole standardise', price: 'Sur devis' },
        { title: 'Remise en etat atelier', detail: 'Nettoyage profond de materiel tres empoussiere ou stockage long', price: 'Technique' }
      ],
      gallery: [
        { title: 'Bench de Nettoyage', className: 'ag-7' },
        { title: 'Intervention Atelier', className: 'ag-8' },
        { title: 'Setup Reconditionne', className: 'ag-9' }
      ],
      booking: {
        title: 'Confier votre parc a Julemma Cleaning',
        text: 'Nous preparons des interventions propres, rapides et documentees pour les particuliers, bureaux et ateliers equipes en materiel informatique.',
        primary: 'Demander une intervention',
        secondary: 'Envoyer une demande'
      }
    },
  wineCellarPage: {
    hero: {
      eyebrow: 'Selection privee - Degustations guidees',
      title: 'Cave',
      titleAccent: 'a Vins',
      subtitle: 'Un lieu feutre consacre aux bouteilles rares, aux accords subtils et aux degustations lentes.'
    },
    intro: {
      tag: 'Collection',
      accent: 'de precision',
      body: 'La cave Julemma rassemble grands classiques, domaines confidentiels et flacons de garde dans une scenographie sobre, tactile et volontairement silencieuse.',
      notes: ['400 references', 'Degustations privees', 'Accords sur mesure']
    },
    features: [
      { number: '01', title: 'Verticales de Domaine', text: 'Parcours comparatifs autour d une meme maison pour lire le temps dans le verre.' },
      { number: '02', title: 'Accords Gastronomiques', text: 'Selection de bouteilles dialoguees avec les assiettes du restaurant Julemma.' },
      { number: '03', title: 'Salon de Degustation', text: 'Table privee, rythme lent et accompagnement par notre sommelier.' }
    ],
    highlights: [
      { title: 'Degustation decouverte', detail: '4 verres, progression minerale et aromatique', price: '95 CHF' },
      { title: 'Grandes signatures', detail: '6 verres, vieux millesimes et commentaires du sommelier', price: '180 CHF' },
      { title: 'Accord sur mesure', detail: 'Selection composee selon votre diner ou votre cave personnelle', price: 'Prive' }
    ],
    gallery: [
      { title: 'Mur de Cave', className: 'ag-10' },
      { title: 'Salon de Degustation', className: 'ag-11' },
      { title: 'Table Sommelier', className: 'ag-12' }
    ],
    booking: {
      title: 'Reserver une degustation',
      text: 'Chaque session est adaptee a votre niveau, votre temps et votre curiosite pour les bouteilles selectionnees.',
      primary: 'Planifier une degustation',
      secondary: 'Recevoir la selection'
    }
  },
  ballroomPage: {
    hero: {
      eyebrow: 'Celebrations - Receptions - Soirees privees',
      title: 'Salle',
      titleAccent: 'de Bal',
      subtitle: 'Un grand volume elegant pour les soirees qui demandent ampleur, rythme et mise en scene.'
    },
    intro: {
      tag: 'Le Grand Salon',
      accent: 'de reception',
      body: 'La salle de bal Julemma accueille galas, diners et celebrations dans un decor lumineux et ordonne, avec une mise en espace souple et une technique parfaitement integree.',
      notes: ['Jusqu a 180 invites', 'Lumiere scenique', 'Piste centrale']
    },
    features: [
      { number: '01', title: 'Banquets & Galas', text: 'Scenographie fluide pour grands diners, prises de parole et temps dansants.' },
      { number: '02', title: 'Direction Artistique', text: 'Tables, fleurs, lumiere et rythme de salle ajustes selon votre ton.' },
      { number: '03', title: 'Technique Integree', text: 'Son, projection et equipe sur place pour un evenement sans friction.' }
    ],
    highlights: [
      { title: 'Diner de gala', detail: 'Plan de salle, coordination et service en plusieurs temps', price: 'Signature' },
      { title: 'Soiree dansante', detail: 'Piste ouverte, set musical et lumiere modulable', price: 'Festif' },
      { title: 'Reception institutionnelle', detail: 'Accueil, prises de parole et parcours invite', price: 'Officiel' }
    ],
    gallery: [
      { title: 'Volume Central', className: 'ag-13' },
      { title: 'Diner de Gala', className: 'ag-14' },
      { title: 'Soiree Privee', className: 'ag-15' }
    ],
    booking: {
      title: 'Imaginer votre soiree',
      text: 'Nous composons l experience selon votre nombre d invites, votre rythme et l intensite souhaitee.',
      primary: 'Demander une privatisation',
      secondary: 'Recevoir les capacites'
    }
  },
  cruisePage: {
    hero: {
      eyebrow: 'Escapade exclusive - Depart prive',
      title: 'Croisiere',
      titleAccent: 'Privee',
      subtitle: 'Une parenthese sur l eau, entre service discret, horizon calme et itineraire compose pour vous.'
    },
    intro: {
      tag: 'A flot',
      accent: 'tout en douceur',
      body: 'Julemma imagine des sorties privees sur l eau pour prolonger la sensation de retrait: embarcation elegante, service legers, halte gastronomique et rythme libre.',
      notes: ['Depart prive', 'Panier gastronomique', 'Sunset cruise']
    },
    features: [
      { number: '01', title: 'Parcours Personnalise', text: 'Itineraire adapte a la duree souhaitee, a l heure de depart et a l ambiance voulue.' },
      { number: '02', title: 'Service a Bord', text: 'Collations, champagne, musique douce et equipage discret pendant toute la sortie.' },
      { number: '03', title: 'Escapade Signature', text: 'Levers de soleil, aperitifs de fin de journee ou navigation privee pour celebrer un moment special.' }
    ],
    highlights: [
      { title: 'Balade matinale', detail: '2 heures, petit dejeuner leger et lumiere douce', price: 'Prive' },
      { title: 'Sunset cruise', detail: '3 heures, champagne et service aperitif', price: 'Signature' },
      { title: 'Journee complete', detail: 'Navigation libre, haltes et restauration sur mesure', price: 'Exclusif' }
    ],
    gallery: [
      { title: 'Pont Principal', className: 'ag-16' },
      { title: 'Cabine Lounge', className: 'ag-17' },
      { title: 'Depart au Soleil Couchant', className: 'ag-18' }
    ],
    booking: {
      title: 'Composer votre sortie',
      text: 'Nous preparons le parcours, le service et le rythme de bord selon l occasion et la saison.',
      primary: 'Organiser une croisiere',
      secondary: 'Recevoir un itineraire'
    }
  },
  aboutPage: {
    hero: {
      eyebrow: 'Maison Julemma - Fribourg, Suisse',
      title: 'A',
      titleAccent: 'propos',
      subtitle: 'Une adresse pensee comme un refuge precis, silencieux et durable.'
    },
    story: {
      tag: 'Notre Maison',
      accent: 'de caractere',
      body: 'Julemma est ne de l envie de reunir hospitalite, design calme et experiences choisies avec exigence. Chaque espace est dessine pour ralentir le rythme, clarifier les usages et laisser la matiere parler.',
      notes: ['Depuis 1667', 'Architecture sobre', 'Hospitalite attentive']
    },
    pillars: [
      { number: '01', title: 'Design Epure', text: 'Des lignes nettes, des matieres naturelles et une palette douce pour laisser l oeil respirer.' },
      { number: '02', title: 'Service Precis', text: 'Une equipe discrète qui anticipe les besoins sans alourdir l experience.' },
      { number: '03', title: 'Experiences Choisies', text: 'Chaque service de la maison est pense comme une extension naturelle du sejour.' }
    ],
    figures: [
      { value: '132', label: 'Chambres & suites' },
      { value: '4', label: 'Univers signatures' },
      { value: '1667', label: 'Ancrage historique' }
    ],
    closing: {
      title: 'Une hospitalite de rythme',
      text: 'Nous cherchons moins l effet que la justesse: des espaces qui tombent juste, un service qui soutient sans envahir, et un niveau de detail qui rend chaque moment plus fluide.',
      primary: 'Nous contacter',
      secondary: 'Voir les chambres'
    }
  },
  contactPage: {
    hero: {
      eyebrow: 'Acces direct - Equipe sur place',
      title: 'Contact',
      titleAccent: 'Julemma',
      subtitle: 'Une adresse simple pour nous joindre, reserver ou preparer votre venue.'
    },
    details: {
      tag: 'Coordonnees',
      addressTitle: 'Adresse',
      address: '8, Chemin du Musee - 1700 Fribourg',
      phoneTitle: 'Telephone',
      phone: '+41 67 67 67 67 67',
      emailTitle: 'Email',
      email: 'reservation@julemma.ch'
    },
    hours: [
      { label: 'Reception hotel', value: '24h / 24' },
      { label: 'Reservations', value: '08:00 - 21:00' },
      { label: 'Spa & experiences', value: 'Selon disponibilites' }
    ],
    form: {
      tag: 'Demande',
      title: 'Parlez-nous de votre visite',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom',
      emailLabel: 'Email',
      emailPlaceholder: 'votre@email.com',
      subjectLabel: 'Sujet',
      subjectPlaceholder: 'Reservation, evenement, information...',
      messageLabel: 'Message',
      messagePlaceholder: 'Precisez votre demande',
      submitLabel: 'Envoyer la demande'
    }
  },
  quote: {
    text: "Le luxe veritable ne reside pas dans l'ostentation, mais dans l'attention portee a chaque instant de votre sejour.",
    author: 'Julie et Emma, Directrices Generales'
  },
  footer: {
    brand: 'JULEMMA',
    address: '8, Chemin du Musee - 1700 Fribourg',
    phone: '+41 67 67 67 67 67',
    email: 'reservation@julemma.ch',
    copy: '© 2026 Hotel Julemma, Fribourg. Tous droits reserves.',
    social: ['Instagram', 'Facebook', 'Pinterest'],
    columns: [
      { title: "L'Hotel", items: [{ label: 'A propos', href: 'about.html' }, 'Architecture', 'Galerie', 'Presse'] },
      {
        title: 'Experiences',
        items: [
          { label: 'Julemma Cleaning', href: 'concierge.html' },
          { label: 'Cave a Vins', href: 'wine-cellar.html' },
          { label: 'Salle de Bal', href: 'ballroom.html' },
          { label: 'Croisiere Privee', href: 'cruise.html' }
        ]
      },
      { title: 'Services', items: ['Conciergerie', 'Transferts', 'Privatisation', { label: 'Contact', href: 'contact.html' }] }
    ]
  }
};
