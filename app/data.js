export const site = {
  name: "Atlas Voyages",
  legalName: "Atlas Voyages SARL (fictive)",
  founded: "2014",
  tagline: "Le Maroc, autrement.",
  phone: "+212 5 24 43 20 10",
  email: "bonjour@atlasvoyages.ma",
  address: "12, avenue Mohammed V, Guéliz, Marrakech",
  hours: "Lundi au samedi, 9h à 19h",
};

export const stats = [
  { value: "12", label: "années d'expérience" },
  { value: "4 800+", label: "voyageurs accompagnés" },
  { value: "35", label: "destinations au Maroc" },
  { value: "98 %", label: "de voyageurs satisfaits" },
];

export const destinations = [
  {
    slug: "marrakech",
    name: "Marrakech",
    region: "La ville ocre",
    image: "/img/hero.jpg",
    duration: "2 à 4 jours",
    price: "1 900 MAD",
    description:
      "Perdez-vous dans la médina millénaire, respirez les épices de la place Jemaa el-Fna et réveillez-vous dans un riad au calme absolu.",
    highlights: ["Médina et souks", "Jardin Majorelle", "Palais Bahia", "Place Jemaa el-Fna"],
  },
  {
    slug: "merzouga",
    name: "Merzouga",
    region: "Le désert du Sahara",
    image: "/img/desert.jpg",
    duration: "3 jours",
    price: "3 500 MAD",
    description:
      "Une nuit sous tente berbère au sommet des dunes de l'Erg Chebbi, entre coucher de soleil à dos de dromadaire et ciel étoilé.",
    highlights: ["Nuit en bivouac de luxe", "Dromadaires au couchant", "Sandboard", "Musique gnaouie"],
  },
  {
    slug: "chefchaouen",
    name: "Chefchaouen",
    region: "La perle bleue",
    image: "/img/chefchaouen.jpg",
    duration: "2 jours",
    price: "2 200 MAD",
    description:
      "Flânez dans les ruelles bleues de la ville la plus photogénique du Rif, entre ateliers de tissage et cafés de montagne.",
    highlights: ["Médina bleue", "Cascade d'Akchour", "Place Outa el-Hammam", "Mosquée espagnole"],
  },
  {
    slug: "essaouira",
    name: "Essaouira",
    region: "La cité des alizés",
    image: "/img/essaouira.jpg",
    duration: "2 à 3 jours",
    price: "2 400 MAD",
    description:
      "Remparts face à l'Atlantique, port de pêche bleu et vents parfaits pour le surf : l'escapade balnéaire préférée des Marocains.",
    highlights: ["Remparts et Sqala", "Port de pêche", "Surf et kitesurf", "Arganeries"],
  },
  {
    slug: "fes",
    name: "Fès",
    region: "La capitale spirituelle",
    image: "/img/fes.jpg",
    duration: "2 à 3 jours",
    price: "2 100 MAD",
    description:
      "La plus ancienne médina du monde, ses tanneurs, ses médersas et ses artisans : un voyage dans le temps au cœur du Maroc.",
    highlights: ["Tanneries de Chouara", "Médersa Bou Inania", "Quartier des potiers", "Volubilis"],
  },
  {
    slug: "atlas",
    name: "Haut Atlas",
    region: "Les sommets berbères",
    image: "/img/atlas.jpg",
    duration: "1 à 3 jours",
    price: "1 600 MAD",
    description:
      "Villages de pisé accrochés aux montagnes, vallées verdoyantes et ascension du Toubkal, le toit de l'Afrique du Nord.",
    highlights: ["Vallée de l'Ourika", "Village d'Imlil", "Mont Toubkal", "Déjeuner chez l'habitant"],
  },
];

export const packages = [
  {
    slug: "echappee-imperiale",
    name: "Échappée Impériale",
    days: "4 jours / 3 nuits",
    price: "4 900",
    unit: "MAD / personne",
    featured: false,
    features: [
      "Marrakech et Fès en riads 4★",
      "Guide privé francophone",
      "Petits-déjeuners et 2 dîners",
      "Transferts en véhicule climatisé",
    ],
  },
  {
    slug: "nuit-sous-les-etoiles",
    name: "Nuit sous les étoiles",
    days: "3 jours / 2 nuits",
    price: "3 500",
    unit: "MAD / personne",
    featured: true,
    features: [
      "Dunes de Merzouga en 4x4",
      "Bivouac de luxe tout confort",
      "Balade à dos de dromadaire",
      "Dîner et soirée berbère",
      "Sandboard et lever de soleil",
    ],
  },
  {
    slug: "grand-tour-du-maroc",
    name: "Grand Tour du Maroc",
    days: "10 jours / 9 nuits",
    price: "12 900",
    unit: "MAD / personne",
    featured: false,
    features: [
      "6 villes et le désert",
      "Riads et hôtels de charme",
      "Guide accompagnateur dédié",
      "Tous les petits-déjeuners",
      "Expériences artisanales incluses",
    ],
  },
];

export const testimonials = [
  {
    name: "Claire Dubois",
    from: "Lyon, France",
    text: "Une organisation impeccable du début à la fin. Notre guide Hassan nous a fait découvrir un Maroc que nous n'aurions jamais trouvé seuls. La nuit dans le désert restera le plus beau souvenir de notre vie.",
    trip: "Nuit sous les étoiles",
  },
  {
    name: "Mehdi Bennani",
    from: "Casablanca, Maroc",
    text: "J'ai confié l'organisation du voyage de noces de ma sœur à Atlas Voyages. Tout était parfait, des riads choisis avec goût aux petites attentions à chaque étape. Je recommande les yeux fermés.",
    trip: "Grand Tour du Maroc",
  },
  {
    name: "Sofia Marchetti",
    from: "Milan, Italie",
    text: "Professionnels, réactifs et passionnés. Le circuit dans l'Atlas avec déjeuner chez l'habitant était un moment d'une sincérité rare. Merci pour cette parenthèse hors du temps.",
    trip: "Échappée Impériale",
  },
];

export const steps = [
  {
    title: "Dites-nous votre rêve",
    text: "Un appel ou un message suffit : durée, budget, envies. Nous écoutons d'abord, nous proposons ensuite.",
  },
  {
    title: "Recevez votre itinéraire",
    text: "Sous 48 heures, un programme sur mesure, détaillé jour par jour, avec un prix ferme et transparent.",
  },
  {
    title: "Voyagez l'esprit léger",
    text: "Chauffeur, guide, réservations, assistance 7j/7 : nous gérons tout, vous profitez de tout.",
  },
];

/* Détails SEO : durée, trajet, période, programme */
export const destinationInfo = {
  marrakech: { from: "Départ et arrivée de tous nos circuits.", season: "Mars à mai et septembre à novembre, pour des journées douces.", answer: "Marrakech est la porte d'entrée de nos circuits : une médina classée à l'UNESCO, des riads au calme et un point de départ idéal vers le Haut Atlas, Essaouira et le désert.", circuits: ["echappee-imperiale", "grand-tour-du-maroc"] },
  merzouga: { from: "Environ 560 km depuis Marrakech, soit une journée de route par la vallée du Drâa ou le col du Tizi n'Tichka.", season: "Octobre à avril. En été, la chaleur dépasse souvent 40 °C.", answer: "Merzouga est le village d'accès aux dunes de l'Erg Chebbi, dans le Sahara marocain. On y passe une nuit en bivouac, avec dromadaires au coucher du soleil et ciel étoilé.", circuits: ["nuit-sous-les-etoiles", "grand-tour-du-maroc"] },
  chefchaouen: { from: "Environ 8 h de route depuis Marrakech, ou une étape depuis Fès (4 h).", season: "Avril à juin et septembre à octobre.", answer: "Chefchaouen est une ville du Rif connue pour ses ruelles peintes en bleu. Elle se visite à pied en une journée ou deux, avec la cascade d'Akchour en excursion.", circuits: ["grand-tour-du-maroc"] },
  essaouira: { from: "Environ 175 km depuis Marrakech, soit 2 h 30 à 3 h de route.", season: "Toute l'année. Mai à septembre pour la baignade, vent fort en été pour le kitesurf.", answer: "Essaouira est une cité fortifiée sur l'Atlantique, à moins de trois heures de Marrakech. On y vient pour les remparts, le port de pêche et le vent qui attire surfeurs et kitesurfeurs.", circuits: ["grand-tour-du-maroc"] },
  fes: { from: "Environ 530 km depuis Marrakech, soit 7 h de route ou un train jusqu'à Casablanca puis Fès.", season: "Mars à mai et septembre à novembre.", answer: "Fès abrite la plus ancienne médina du Maroc, avec ses tanneries, ses médersas et ses artisans. Deux jours suffisent pour en comprendre l'essentiel, trois pour s'y perdre avec plaisir.", circuits: ["echappee-imperiale", "grand-tour-du-maroc"] },
  atlas: { from: "Environ 65 km depuis Marrakech jusqu'à Imlil, soit 1 h 30 de route.", season: "Avril à juin et septembre à octobre. Neige sur les sommets de novembre à mars.", answer: "Le Haut Atlas commence à une heure et demie de Marrakech. Villages berbères, vallée de l'Ourika et ascension du Toubkal (4 167 m) en font la sortie nature la plus simple depuis la ville.", circuits: ["grand-tour-du-maroc"] },
};

export const circuitInfo = {
  "echappee-imperiale": {
    answer: "L'Échappée Impériale relie Marrakech et Fès en 4 jours et 3 nuits, avec guide privé francophone, riads 4 étoiles et transferts inclus. Prix : 4 900 MAD par personne.",
    destinations: ["marrakech", "fes"],
    itinerary: [
      ["Marrakech", "Accueil à l'aéroport, installation dans un riad de la médina, puis découverte de la place Jemaa el-Fna au coucher du soleil."],
      ["Marrakech", "Visite guidée du palais Bahia, des souks et du jardin Majorelle. Dîner dans un restaurant familial."],
      ["Route vers Fès", "Journée de route par le Moyen Atlas avec arrêts à Ifrane et dans la forêt de cèdres. Arrivée à Fès en fin de journée."],
      ["Fès", "Médina, tanneries de Chouara et médersa Bou Inania, puis transfert à l'aéroport ou à la gare."],
    ],
    included: ["3 nuits en riads 4 étoiles", "Guide privé francophone", "Petits-déjeuners et 2 dîners", "Transferts en véhicule climatisé"],
    excluded: ["Vols internationaux", "Déjeuners", "Pourboires et dépenses personnelles"],
  },
  "nuit-sous-les-etoiles": {
    answer: "La Nuit sous les étoiles dure 3 jours et 2 nuits entre Marrakech et le désert de Merzouga, avec une nuit en bivouac de luxe et une balade à dos de dromadaire. Prix : 3 500 MAD par personne.",
    destinations: ["merzouga", "marrakech"],
    itinerary: [
      ["Marrakech vers la vallée du Drâa", "Départ matinal, col du Tizi n'Tichka et kasbah d'Aït Ben Haddou. Nuit en maison d'hôtes."],
      ["Vers Merzouga", "Gorges du Todra, puis 4x4 sur la piste des dunes. Dromadaires au coucher du soleil et soirée berbère au bivouac."],
      ["Lever de soleil et retour", "Lever de soleil sur l'Erg Chebbi, sandboard, puis retour vers Marrakech."],
    ],
    included: ["Bivouac de luxe tout confort", "Dunes de Merzouga en 4x4", "Balade à dos de dromadaire", "Dîner et soirée berbère"],
    excluded: ["Déjeuners", "Boissons", "Pourboires"],
  },
  "grand-tour-du-maroc": {
    answer: "Le Grand Tour du Maroc dure 10 jours et 9 nuits et traverse six villes et le désert, en riads et hôtels de charme avec un guide accompagnateur dédié. Prix : 12 900 MAD par personne.",
    destinations: ["marrakech", "essaouira", "atlas", "merzouga", "fes", "chefchaouen"],
    itinerary: [
      ["Marrakech", "Arrivée, riad et première soirée sur la place Jemaa el-Fna."],
      ["Marrakech", "Médina, palais Bahia et jardin Majorelle."],
      ["Essaouira", "Route vers la côte, remparts et port de pêche."],
      ["Haut Atlas", "Retour par la vallée de l'Ourika, déjeuner chez l'habitant à Imlil."],
      ["Vers le désert", "Aït Ben Haddou et vallée du Drâa."],
      ["Merzouga", "Dromadaires, bivouac et ciel étoilé."],
      ["Vers Fès", "Traversée du Moyen Atlas par Midelt et Ifrane."],
      ["Fès", "Tanneries, médersas et ateliers de potiers."],
      ["Chefchaouen", "Route par Volubilis, puis ruelles bleues."],
      ["Retour", "Cascade d'Akchour le matin, puis transfert à l'aéroport."],
    ],
    included: ["Riads et hôtels de charme", "Guide accompagnateur dédié", "Tous les petits-déjeuners", "Expériences artisanales incluses"],
    excluded: ["Vols internationaux", "Déjeuners et dîners hors programme", "Pourboires"],
  },
};

export const faq = [
  ["Quel est le meilleur moment pour voyager au Maroc ?", "Le printemps (mars à mai) et l'automne (septembre à novembre) offrent des températures douces presque partout. Le désert se visite surtout d'octobre à avril, la côte d'Essaouira toute l'année."],
  ["Les circuits peuvent-ils être modifiés ?", "Oui. Les trois circuits servent de base : dates, rythme, hébergement et étapes se règlent avec vous avant la réservation. Vous recevez un programme détaillé sous 48 heures."],
  ["Les guides parlent-ils français ?", "Tous nos guides sont officiels et francophones. Certains parlent aussi anglais ou arabe."],
  ["Comment réserver et payer ?", "Demandez un devis par le formulaire, par e-mail ou par téléphone. Le prix est ferme et indiqué en dirhams. Cette page décrit un site de démonstration : aucune réservation réelle n'est possible."],
  ["Puis-je annuler mon voyage ?", "L'annulation est flexible. Les conditions exactes figurent sur le devis remis avant tout paiement."],
  ["Faut-il un visa pour le Maroc ?", "Cela dépend de votre nationalité. Vérifiez les règles d'entrée auprès des autorités officielles avant de partir : nous ne les remplaçons pas."],
];
