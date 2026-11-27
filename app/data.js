export const site = {
  name: "Atlas Voyages",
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
