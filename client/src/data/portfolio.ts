/** Content model for the bilingual portfolio; curated for spatial architecture, scenography, VM and object craft. */
export type Language = "fr" | "en";
export type Category = "Spatial" | "Critical" | "Digital" | "Graphic" | "Product";

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

export const projectImages = {
  cover: asset("pages/min-gao-page-01.jpg"),
  olympic: asset("pages/min-gao-page-05.jpg"),
  silo: asset("projects/spatial-luxury/silo-hero.jpg"),
  robinson: asset("pages/min-gao-page-11.jpg"),
  maison: asset("projects/spatial-luxury/maison-yu-hero.jpg"),
  paris: asset("pages/min-gao-page-16.jpg"),
  commemoration: asset("projects/spatial-luxury/comemoration-hero.jpg"),
  frac: asset("pages/min-gao-page-20.jpg"),
  vm: asset("projects/spatial-luxury/lv-hero.jpg"),
  wuhan: asset("projects/spatial-luxury/wuhan-hero.jpg"),
  jardinSoie: asset("projects/spatial-luxury/jardin-soie-hero.jpg"),
  jardinFlux: asset("projects/spatial-luxury/jardin-flux-hero.jpg"),
  chengyi: asset("projects/product-luxury/chengyi-hero.jpg"),
  modular: asset("projects/product-luxury/modular-hero.jpg"),
  jiangnan: asset("projects/product-luxury/jiangnan-hero.jpg"),
};

export const originalPages = Array.from({ length: 27 }, (_, index) =>
  asset(`pages/min-gao-page-${String(index + 1).padStart(2, "0")}.jpg`)
);

export const portfolioPdf = asset("documents/min-gao-portfolio-french.pdf");

export type CuratedDetails = {
  primary: { src: string; code: string; captionFr: string; captionEn: string; contain?: boolean };
  secondary: { src: string; code: string; captionFr: string; captionEn: string; contain?: boolean };
  specsFr: { label: string; value: string }[];
  specsEn: { label: string; value: string }[];
};

export type Project = {
  slug: string;
  id: string;
  category: Category;
  image: string;
  pages: number[];
  groupWork?: boolean;
  featured?: boolean;
  evidence?: { src: string; label: string }[];
  posterProject?: boolean;
  coverPhoto?: boolean;
  curatedDetails?: CuratedDetails;
  fr: {
    title: string;
    subtitle: string;
    summary: string;
    role: string;
    location: string;
    year: string;
    context: string;
    approach: string;
    outcome: string;
  };
  en: {
    title: string;
    subtitle: string;
    summary: string;
    role: string;
    location: string;
    year: string;
    context: string;
    approach: string;
    outcome: string;
  };
};

export const projects: Project[] = [
  /* 01 · LE JARDIN DE SOIE */
  {
    slug: "jardin-de-soie",
    id: "01",
    category: "Spatial",
    image: projectImages.jardinSoie,
    pages: [],
    featured: true,
    coverPhoto: true,
    evidence: [{ src: asset("new-portfolio/page-10.jpg"), label: "Planche A4 · Architecture, CMF & lumière" }],
    curatedDetails: {
      primary: {
        src: asset("projects/spatial-luxury/jardin-soie-vitrine.jpg"),
        code: "SEUIL · VITRINE & PARAVENT",
        captionFr: "Paravent d’organza de soie brodé encadré de laiton brossé, filtrant la vue vers les vitrines de haute joaillerie.",
        captionEn: "Embroidered silk organza screen framed in brushed brass, filtering sightlines toward high-jewellery vitrines.",
      },
      secondary: {
        src: asset("projects/spatial-luxury/jardin-soie-macro.jpg"),
        code: "SAVOIR-FAIRE · BRODERIE",
        captionFr: "Gros plan sur le plumetis et les fils de soie écrue : la matière textile devient membrane architecturale.",
        captionEn: "Macro view of ecru silk thread embroidery: textile craft transformed into an architectural membrane.",
      },
      specsFr: [
        { label: "Programme", value: "Pavillon & salon privé de Haute Joaillerie" },
        { label: "Enveloppe", value: "Paravents en soie brodée & laiton brossé" },
        { label: "Structure", value: "Soffite en noyer massif & piliers laque noire" },
        { label: "Lumière", value: "Éclairage muséal rasant 2700 K intégré" },
      ],
      specsEn: [
        { label: "Programme", value: "High-Jewellery pavilion & private salon" },
        { label: "Envelope", value: "Embroidered silk screens & brushed brass" },
        { label: "Structure", value: "Solid walnut soffit & black-lacquer columns" },
        { label: "Lighting", value: "Integrated 2700 K museum grazing light" },
      ],
    },
    fr: {
      title: "Le Jardin de Soie",
      subtitle: "Architecture intérieure · Pavillon de joaillerie, matière textile & lumière",
      summary: "Un pavillon intérieur conçu comme un jardin à découvrir, où la soie brodée, le noyer et la laque noire orchestrent le seuil, l’intimité et l’éclat des pièces.",
      role: "Architecture intérieure · concept design · CMF & lumière",
      location: "Paris, France",
      year: "2026",
      context: "Comment faire d’un savoir-faire textile — la broderie sur soie translucide — une véritable charpente spatiale capable de guider le regard et de ménager le mystère avant la découverte des pièces ?",
      approach: "Des paravents articulés en soie brodée et laiton brossé dessinent une séquence de seuils filtrants sous un soffite continu en noyer massif. Le contraste entre la laque noire profonde, la pierre claire et l’organza lumineux installe une hiérarchie calme.",
      outcome: "Une architecture séduisante qui donne envie d’entrer : l’espace ne s’expose pas d’un bloc mais se révèle par strates de lumière et de matière.",
    },
    en: {
      title: "Le Jardin de Soie",
      subtitle: "Interior architecture · Jewellery pavilion, textile craft & light",
      summary: "An interior pavilion conceived as a garden of discovery, where embroidered silk, walnut and black lacquer choreograph threshold, intimacy and radiance.",
      role: "Interior architecture · concept design · CMF & lighting",
      location: "Paris, France",
      year: "2026",
      context: "How can textile savoir-faire—embroidery on translucent silk—become a spatial structure guiding sightlines and preserving mystery before pieces are revealed?",
      approach: "Articulated embroidered-silk and brushed-brass screens trace a sequence of filtering thresholds beneath a continuous walnut soffit, balancing deep black lacquer, pale stone and luminous organza.",
      outcome: "An inviting architectural threshold that unfolds gradually through layers of light, shadow and craft.",
    },
  },

  /* 02 · LE JARDIN DU FLUX */
  {
    slug: "jardin-du-flux",
    id: "02",
    category: "Spatial",
    image: projectImages.jardinFlux,
    pages: [],
    featured: true,
    coverPhoto: true,
    evidence: [{ src: asset("new-portfolio/page-08.jpg"), label: "Planche A4 · Plan paysager, course solaire & atmosphères" }],
    curatedDetails: {
      primary: {
        src: asset("projects/spatial-luxury/jardin-flux-plan.jpg"),
        code: "PLAN DIRECTEUR · PROPORTION & MA",
        captionFr: "Composition en plan réglée sur le nombre d’or : galerie courbe en cèdre Hinoki, parvis de gravier Karesansui et ruisseau Yarimizu.",
        captionEn: "Masterplan governed by the golden ratio: curved Hinoki cedar gallery, Karesansui gravel forecourt and Yarimizu stream.",
        contain: true,
      },
      secondary: {
        src: asset("projects/spatial-luxury/jardin-flux-glow.jpg"),
        code: "ATMOSPHÈRE · CRÉPUSCULE",
        captionFr: "Lueur rasante sous l’avant-toit à claire-voie en cèdre Hinoki et reflets sur le miroir d’eau sombre.",
        captionEn: "Warm grazing light beneath the slatted Hinoki eave mirrored across the dark water basin.",
      },
      specsFr: [
        { label: "Typologie", value: "Cour contemplative & pavillon en bois" },
        { label: "Charpente", value: "Cèdre Hinoki à claire-voie & avant-toit bas" },
        { label: "Sol & Eau", value: "Gravier ratissé Karesansui, mousse Koke & basalte" },
        { label: "Principe", value: "Vide actif (Ma), gravité de l’eau & ombres" },
      ],
      specsEn: [
        { label: "Typology", value: "Contemplative courtyard & timber pavilion" },
        { label: "Timberwork", value: "Slatted Hinoki cedar & low cantilevered eave" },
        { label: "Ground", value: "Raked Karesansui gravel, Koke moss & basalt" },
        { label: "Principle", value: "Active void (Ma), water gravity & shadow play" },
      ],
    },
    fr: {
      title: "Le Jardin du Flux",
      subtitle: "Architecture paysagère & scénographie · Eau, cèdre Hinoki & vide",
      summary: "Une cour japonaise contemporaine où la galerie courbe en cèdre Hinoki, la pierre et le vide composent un refuge attentif à la course du soleil.",
      role: "Conception spatiale & paysagère · étude solaire",
      location: "Paris, France",
      year: "2026",
      context: "Comment l’eau, la pierre et le vide peuvent-ils composer au cœur du bâti une respiration silencieuse qui ralentit le pas ?",
      approach: "Le projet articule une galerie courbe en cèdre Hinoki, un parvis minéral Karesansui et un ruisseau sombre Yarimizu qui s’enroule autour de reliefs de mousse. L’implantation s’appuie sur le nombre d’or, la notion de Ma et l’étude des ombres du matin au crépuscule.",
      outcome: "Un espace de seuil contemplatif où l’architecture s’efface devant le bruissement de l’eau et les variations de lumière.",
    },
    en: {
      title: "Le Jardin du Flux",
      subtitle: "Landscape architecture & scenography · Water, Hinoki cedar & void",
      summary: "A contemporary Japanese courtyard where a curved Hinoki gallery, stone and active void compose a quiet refuge attuned to sunlight.",
      role: "Spatial & landscape design · solar study",
      location: "Paris, France",
      year: "2026",
      context: "How can water, stone and void compose a silent breathing space within architecture that naturally slows the visitor’s pace?",
      approach: "A curved Hinoki cedar gallery frames a Karesansui gravel forecourt and a dark Yarimizu stream winding around moss reliefs, calibrated through the golden ratio, Ma and dusk shadow studies.",
      outcome: "A contemplative threshold where architecture yields to water flow, raw materiality and shifting twilight.",
    },
  },

  /* 03 · LOUIS VUITTON « NÓNG HÓ » — SCÉNOGRAPHIE & VM, SHANGHAI */
  {
    slug: "spatial-narration",
    id: "03",
    category: "Spatial",
    image: projectImages.vm,
    pages: [],
    featured: true,
    coverPhoto: true,
    evidence: [
      { src: asset("new-portfolio/page-13.jpg"), label: "Planche 01 · Scénographie & plan d’implantation" },
      { src: asset("new-portfolio/page-14.jpg"), label: "Planche 02 · L’écrin industriel & parcours en trois temps" },
    ],
    curatedDetails: {
      primary: {
        src: asset("projects/spatial-luxury/lv-plan-cad.jpg"),
        code: "IMPLANTATION · PARCOURS EN 3 TEMPS",
        captionFr: "Plan d’implantation sur la trame de l’entrepôt : 01 Malles & Parfums sous verrière, 02 Halte Café & Salon cuir, 03 Piliers Librairie City Guides.",
        captionEn: "Spatial layout across the warehouse column grid: 01 Trunks & Perfumes under skylight, 02 Café & Leather lounge, 03 City Guide column library.",
        contain: true,
      },
      secondary: {
        src: asset("projects/spatial-luxury/lv-atelier.jpg"),
        code: "SCÉNOGRAPHIE & VM · L’ENTREPÔT",
        captionFr: "Malles lettres Monogram « SHANGHAI », verrerie soufflée et ouvrages mis en scène sur chêne clair devant la brique brute.",
        captionEn: "Monogram letter trunks, hand-blown glassware and editions staged on pale oak shelves against raw warehouse brick.",
      },
      specsFr: [
        { label: "Maison", value: "Louis Vuitton · Collection City Guide" },
        { label: "Écrin", value: "Entrepôt historique en brique & béton bouchardé" },
        { label: "Menuiserie VM", value: "Tablettes ceinturantes en chêne massif rayonné" },
        { label: "Séquence", value: "Exposition Malles → Halte Café → Librairie" },
      ],
      specsEn: [
        { label: "Maison", value: "Louis Vuitton · City Guide Collection" },
        { label: "Setting", value: "Historic brick & bush-hammered concrete warehouse" },
        { label: "VM Joinery", value: "Radiused solid oak wrap-around column shelves" },
        { label: "Sequence", value: "Trunk Exhibition → Café Halt → City Guide Library" },
      ],
    },
    fr: {
      title: "Louis Vuitton « Nóng Hó »",
      subtitle: "Scénographie & Visual Merchandising · Shanghai",
      summary: "Mise en espace éphémère de la collection Louis Vuitton City Guide au sein d’un ancien entrepôt industriel de Shanghai, entre béton brut, chêne clair et parcours en trois temps.",
      role: "Assistance Scénographie & Visual Merchandising",
      location: "Shanghai, Chine",
      year: "2023",
      context: "Pour célébrer l’édition Shanghai de sa collection City Guide, Louis Vuitton investit un entrepôt industriel brut. Comment inscrire l’art de vivre de la Maison sans effacer la mémoire constructive du lieu ?",
      approach: "La scénographie conserve à nu les piliers de béton bouchardé, la brique et les verrières d’atelier, en y greffant des ceintures d’étagères en chêne massif aux congés doux. Chaque présentoir rythme les hauteurs, les vides et les chromatismes entre malles Monogram, verrerie, parfums et éditions.",
      outcome: "Un parcours séquencé en trois temps — exposition d’art de vivre, halte café et librairie City Guides sur fond cartographique bleu — où l’on éprouve l’univers de la Maison comme une promenade urbaine.",
    },
    en: {
      title: "Louis Vuitton « Nóng Hó »",
      subtitle: "Scenography & Visual Merchandising · Shanghai",
      summary: "Pop-up scenography and visual merchandising for the Louis Vuitton City Guide collection inside a rehabilitated Shanghai warehouse, pairing raw concrete with radiused oak displays.",
      role: "Scenography & Visual Merchandising Assistance",
      location: "Shanghai, China",
      year: "2023",
      context: "To celebrate the Shanghai edition of its City Guide collection, Louis Vuitton inhabited a raw industrial warehouse. How can the Maison’s art of living unfold while honouring the building’s rough constructive memory?",
      approach: "Bush-hammered concrete columns, raw brick and workshop skylights are left exposed and wrapped with radiused solid-oak shelving belts, calibrating heights, voids and colour blocks across Monogram trunks, glassware, fragrances and editions.",
      outcome: "A three-act spatial journey—exhibition, café halt and City Guide column library—experienced as an intimate urban promenade.",
    },
  },

  /* 04 · SILO 80 000 TONNES */
  {
    slug: "silo-80000",
    id: "04",
    category: "Spatial",
    image: projectImages.silo,
    pages: [8, 9],
    featured: true,
    coverPhoto: true,
    curatedDetails: {
      primary: {
        src: asset("projects/spatial-luxury/silo-section.jpg"),
        code: "COUPE LONGITUDINALE · 140 M",
        captionFr: "Coupe héroïque sur les 30 fûts de béton (hauteur 48 m) : hall traversant public en rez-de-chaussée, galerie suspendue à R+4 et belvédère sur le Huangpu.",
        captionEn: "140 m longitudinal section across the 30 concrete silos (48 m high): ground public hall, R+4 cantilevered river gallery and rooftop belvedere.",
        contain: true,
      },
      secondary: {
        src: asset("projects/spatial-luxury/silo-colonnade.jpg"),
        code: "MATIÈRE · COLONNADE EXISTANTE",
        captionFr: "Préservation de l’ossature monumentale en béton brut : la lumière rasante révèle la géométrie structurelle d’origine (1966).",
        captionEn: "Preserving the monumental 1966 raw-concrete substructure through grazing daylight and unobstructed sightlines.",
      },
      specsFr: [
        { label: "Patrimoine", value: "30 silos portuaires (1966) · 80 000 m²" },
        { label: "Intervention", value: "Galerie vitrée en porte-à-faux sur le fleuve" },
        { label: "Hauteur", value: "48 m · Coupe séquencée de RDC à R+10" },
        { label: "Programme", value: "Expositions, archives sonores & promenade" },
      ],
      specsEn: [
        { label: "Heritage", value: "30 riverside grain silos (1966) · 80,000 m²" },
        { label: "Intervention", value: "Cantilevered glazed river-view gallery" },
        { label: "Height", value: "48 m · Vertical sequence from ground to R+10" },
        { label: "Programme", value: "Exhibitions, sound archives & riverfront walk" },
      ],
    },
    fr: {
      title: "Silo 80 000 Tonnes",
      subtitle: "Architecture & réhabilitation · Réactiver une icône industrielle",
      summary: "Reconversion architecturale des silos portuaires de Yangpu à Shanghai : une galerie vitrée en porte-à-faux incise le béton massif pour relier mémoire industrielle et horizon fluvial.",
      role: "Architecture de reconversion · coupe & scénographie",
      location: "Yangpu, Shanghai",
      year: "2024",
      context: "Comment transformer une cathédrale industrielle aveugle de 48 mètres de haut en un lieu culturel perméable et habité sans trahir sa radicalité constructive ?",
      approach: "Le projet conserve l’intégralité des fûts et de la colonnade inférieure en béton brut, tout en opérant à R+4 une incision vitrée en porte-à-faux qui offre un cadrage panoramique sur le Huangpu au crépuscule.",
      outcome: "Une réactivation monumentale et sobre où le dialogue entre verre clair et béton patiné orchestre la montée du visiteur.",
    },
    en: {
      title: "Silo 80,000 Tonnes",
      subtitle: "Architecture & adaptive reuse · Reactivating an industrial icon",
      summary: "Architectural adaptive reuse of the Yangpu riverside silos in Shanghai: a cantilevered glass gallery incises massive concrete cylinders to connect industrial memory with the river skyline.",
      role: "Adaptive-reuse architecture · section & spatial sequence",
      location: "Yangpu, Shanghai",
      year: "2024",
      context: "How can a windowless 48-metre-tall industrial monument become a permeable cultural destination without diluting its structural radicalism?",
      approach: "Preserving the raw concrete cylinders and ground colonnade intact, the intervention carves a cantilevered glazed gallery at level R+4 framing dusk views along the Huangpu River.",
      outcome: "A restrained monumental reuse where glass and weathered concrete choreograph the visitor’s vertical ascent.",
    },
  },

  /* 05 · PAVILLON DU CONSULAT GÉNÉRAL DE FRANCE — WUHAN */
  {
    slug: "pavillon-france-wuhan",
    id: "05",
    category: "Spatial",
    image: projectImages.wuhan,
    pages: [],
    groupWork: true,
    coverPhoto: true,
    evidence: [
      { src: asset("new-portfolio/page-12.jpg"), label: "Planche A4 · Plan CAD d’implantation & logique constructive bois" },
    ],
    curatedDetails: {
      primary: {
        src: asset("projects/spatial-luxury/wuhan-plan-cad.jpg"),
        code: "PLANS CAD 1:100 & DÉTAILS BOIS 1:20",
        captionFr: "Plan CAD d’implantation de l’îlot ouvert (9,00 × 6,00 m), coupe horizontale sur les lames verticales claire-voie (entraxe 160 mm) et détail d’encastrement de la paroi en chêne rainuré.",
        captionEn: "1:100 CAD layout of the 9.00 × 6.00 m open-island pavilion, horizontal section through 160 mm-pitch vertical timber fins and 1:20 grooved-oak shelf joinery.",
        contain: true,
      },
      secondary: {
        src: asset("projects/spatial-luxury/wuhan-oak.jpg"),
        code: "MENUISERIE · CHÊNE CLAIR RAINURÉ",
        captionFr: "Détail réalisé sur site : paroi acoustique en chêne clair rainuré vertical (pas 18 mm) et présentoirs des saisons culturelles françaises.",
        captionEn: "Built detail on site: 18 mm-pitch vertical grooved pale-oak acoustic wall and French cultural edition shelves.",
      },
      specsFr: [
        { label: "Commanditaire", value: "Consulat général de France à Wuhan" },
        { label: "Implantation", value: "Îlot ouvert traversant 9,00 × 6,00 m (54 m²)" },
        { label: "Système Bois", value: "Lames verticales claire-voie & chêne rainuré" },
        { label: "Mission", value: "Plans CAD, chartes multi-acteurs & suivi site" },
      ],
      specsEn: [
        { label: "Client", value: "Consulate General of France in Wuhan" },
        { label: "Footprint", value: "Double-sided open island 9.00 × 6.00 m (54 m²)" },
        { label: "Timber System", value: "Vertical louver screen & grooved pale oak" },
        { label: "Scope", value: "CAD implantation, brand guidelines & site follow-up" },
      ],
    },
    fr: {
      title: "Pavillon du Consulat général de France",
      subtitle: "Scénographie institutionnelle & implantation CAD · Wuhan",
      summary: "Conception d’implantation CAD, logique constructive en lames de bois et suivi de chantier du Pavillon de France à Wuhan, fédérant cinq institutions sous une écriture architecturale commune.",
      role: "Scénographie · plans CAD d’implantation · suivi de montage",
      location: "Wuhan, Chine",
      year: "2023",
      context: "Comment faire coexister cinq institutions partenaires (Consulat, Explore France, Campus France, Alliance Française, Institut français) sur un îlot ouvert de 54 m² tout en filtrant l’agitation visuelle d’un hall d’exposition ?",
      approach: "Une épine dorsale en lames verticales claire-voie et panneaux de chêne clair rainuré structure le stand en double face : côté allée principale, quatre alcôves partenaires et comptoirs en quinconce ; côté intérieur, un salon calme de médiation et de lecture.",
      outcome: "Une exécution rigoureuse du plan CAD au terrain, où le rythme du bois rainuré et la clarté signalétique unifient la présence française.",
    },
    en: {
      title: "French Consulate Pavilion",
      subtitle: "Institutional scenography & CAD implantation · Wuhan",
      summary: "CAD spatial planning, vertical timber louver construction detailing and on-site supervision for the French Pavilion in Wuhan, uniting five partner institutions.",
      role: "Scenography · CAD layout drawings · site supervision",
      location: "Wuhan, China",
      year: "2023",
      context: "How can five French institutions share a 54 m² open-island footprint coherently while filtering the visual noise of a convention hall?",
      approach: "An L-shaped spine of vertical timber fins and grooved pale-oak panels divides the island into a rhythmic public partner gallery with staggered plinths on the main aisle and a quiet reading salon within.",
      outcome: "Rigorous translation from 1:100 CAD plans to built reality, using timber joinery rhythm and clear signage to unify institutional presence.",
    },
  },

  /* 06 · MAISON YÙ */
  {
    slug: "maison-yu",
    id: "06",
    category: "Spatial",
    image: projectImages.maison,
    pages: [14],
    coverPhoto: true,
    curatedDetails: {
      primary: {
        src: asset("projects/spatial-luxury/maison-yu-plan.jpg"),
        code: "PLAN ANALYTIQUE · TROIS ZONES DE SEUIL",
        captionFr: "Lecture architecturale de la progression axiale : antichambre de compression, galerie de visibilité calibrée et sanctuaire intérieur.",
        captionEn: "Architectural plan study of axial progression: compression anteroom, calibrated visibility gallery and inner sanctuary.",
        contain: true,
      },
      secondary: {
        src: asset("projects/spatial-luxury/maison-yu-hero.jpg"),
        code: "AXONOMÉTRIE · RESSAUT & LUMIÈRE",
        captionFr: "Chêne clair, enduit minéral chaud et gorges lumineuses verticales : l’espace cadencé par les socles centraux ralentit naturellement le corps.",
        captionEn: "Pale oak, warm mineral plaster and vertical light coves: central plinths cadence movement across the threshold.",
      },
      specsFr: [
        { label: "Typologie", value: "Architecture retail & étude spatiale du seuil" },
        { label: "Séquence", value: "01 Entrée · 02 Sous visibilité · 03 Intérieur" },
        { label: "Matérialité", value: "Chêne naturel, chaux minérale & lumière rasante" },
        { label: "Concept", value: "Le seuil (閾 Yù) comme dramaturgie d’entrée" },
      ],
      specsEn: [
        { label: "Typology", value: "Luxury retail architecture & threshold study" },
        { label: "Sequence", value: "01 Entry · 02 Calibrated gaze · 03 Sanctuary" },
        { label: "Materiality", value: "Natural oak, mineral lime & cove lighting" },
        { label: "Concept", value: "The threshold (閾 Yù) as spatial dramaturgy" },
      ],
    },
    fr: {
      title: "Maison Yù",
      subtitle: "Architecture retail · Le seuil, la distance et l’envie d’entrer",
      summary: "Une étude architecturale sur la dramaturgie du seuil dans l’espace de luxe contemporain, traduisant la notion chinoise de « Yù » (閾) en proportions, lumière et alignement de socles.",
      role: "Architecture intérieure · scénographie retail · recherche spatiale",
      location: "Paris, France",
      year: "2025",
      context: "Avant toute parole, la hauteur sous plafond, le léger ressaut du sol, l’espacement des socles et la qualité du silence conditionnent le corps du visiteur. Comment maîtriser cette dramaturgie du seuil pour la rendre à la fois noble et accueillante ?",
      approach: "À travers le plan axial en trois zones et l’axonométrie coupée de Maison Yù, le projet décortique cinq leviers architecturaux : ressaut d’entrée, distance d’exposition, gorges lumineuses verticales, perspective cadrée et rythme des socles en chêne.",
      outcome: "Une grammaire précise de l’espace boutique où le vide et la proportion construisent la valeur symbolique de l’objet.",
    },
    en: {
      title: "Maison Yù",
      subtitle: "Retail architecture · Threshold, distance and spatial dramaturgy",
      summary: "An architectural study of threshold dramaturgy in contemporary luxury retail, translating the Chinese concept of ‘Yù’ (閾) into proportion, cove light and plinth alignment.",
      role: "Interior architecture · retail scenography · spatial research",
      location: "Paris, France",
      year: "2025",
      context: "Before a single word is spoken, ceiling height, floor step, plinth spacing and acoustic stillness shape the visitor’s posture. How can retail architecture calibrate this threshold with poise?",
      approach: "Through a three-zone axial plan and cutaway perspective, Maison Yù articulates five spatial levers: threshold step, display spacing, vertical light coves, framed focal axis and solid-oak plinth cadence.",
      outcome: "A precise boutique grammar where active void and proportion construct object value.",
    },
  },

  /* 07 · CHENG·YI */
  {
    slug: "cheng-yi",
    id: "07",
    category: "Product",
    image: projectImages.chengyi,
    pages: [24],
    coverPhoto: true,
    evidence: [{ src: originalPages[23], label: "Planche monographique A4 · Architectures de lumière" }],
    curatedDetails: {
      primary: {
        src: asset("projects/product-luxury/chengyi-touch.jpg"),
        code: "ATMOSPHÈRE · GRADATION",
        captionFr: "Allumage et variation tactile à trois seuils (2700 K) sur l’assise en noyer massif sculpté.",
        captionEn: "Three-stage tactile dimming (2700 K) set discreetly into the carved solid walnut base.",
      },
      secondary: {
        src: asset("projects/product-luxury/chengyi-macro.jpg"),
        code: "MATIÈRES · DÉTAIL",
        captionFr: "Rencontre de l’anneau d’acier forgé noir, des gradins de noyer, du diffuseur minéral et du capteur en laiton brossé.",
        captionEn: "Meeting of matte forged steel arc, stepped walnut, mineral parchment diffuser and flush brushed-brass sensor.",
      },
      specsFr: [
        { label: "Portée", value: "Acier forgé noir mat dessiné en arche" },
        { label: "Assise", value: "Noyer massif sculpté en gradins" },
        { label: "Lumière", value: "Diffuseur parchemin minéral · LED 2700 K" },
        { label: "Interaction", value: "Capteur affleurant en laiton brossé (3 seuils)" },
      ],
      specsEn: [
        { label: "Span", value: "Matte black forged steel arch frame" },
        { label: "Plinth", value: "Stepped hand-carved solid walnut" },
        { label: "Light", value: "Mineral parchment diffuser · 2700 K LED" },
        { label: "Control", value: "Flush brushed-brass touch sensor (3 levels)" },
      ],
    },
    fr: {
      title: "Cheng·Yi",
      subtitle: "Architectures de lumière · Clair-obscur",
      summary: "Une collection de quatre luminaires qui traduit la portée des ponts anciens et leur reflet sur l’eau en sculptures lumineuses de clair-obscur.",
      role: "Design de luminaire · matérialité · ambiance",
      location: "Paris, France",
      year: "2026",
      context: "Comment transposer la poésie structurelle des ponts anciens maritimes — l’arche qui franchit et son reflet qui double la forme — dans une lumière domestique intime ?",
      approach: "Des portiques d’acier forgé noir encadrent en apesanteur des cylindres translucides sertis de noyer sculpté à gradins. Un capteur affleurant en laiton module la lueur ambrée selon trois intensités.",
      outcome: "Quatre silhouettes architecturales qui habitent la pénombre et dessinent sur la pierre et la chaux un jeu d’ombres portées apaisé.",
    },
    en: {
      title: "Cheng·Yi",
      subtitle: "Architectures of light · Chiaroscuro",
      summary: "A collection of four luminaires translating the structural span of ancient bridges and their water reflections into chiaroscuro light sculptures.",
      role: "Lighting design · materiality · atmosphere",
      location: "Paris, France",
      year: "2026",
      context: "How can the structural poetry of historic maritime bridges—the spanning arch and its mirrored reflection—become an intimate domestic light?",
      approach: "Slender matte-black forged steel frames suspend translucent mineral cylinders cradled in stepped solid walnut. A flush brass sensor modulates the warm amber glow across three thresholds.",
      outcome: "Four architectural silhouettes inhabiting twilight and casting calm geometric shadows across stone and limewash.",
    },
  },

  /* 08 · JIANGNAN */
  {
    slug: "jiangnan",
    id: "08",
    category: "Product",
    image: projectImages.jiangnan,
    pages: [27],
    coverPhoto: true,
    evidence: [{ src: originalPages[26], label: "Planche monographique A4 · Architecture de table" }],
    curatedDetails: {
      primary: {
        src: asset("projects/product-luxury/jiangnan-macro.jpg"),
        code: "FINITION · ÉBÉNISTERIE",
        captionFr: "Avant-toit sculpté dans le fil du noyer ébénisé, montant à gradins et pampilles en laque cinabre mate.",
        captionEn: "Upturned eave carved along open-pore ebonised walnut grain, stepped upright and matte cinnabar lacquer drops.",
      },
      secondary: {
        src: asset("projects/product-luxury/jiangnan-books.jpg"),
        code: "USAGE · SERRE-LIVRES D’ARCHITECTURE",
        captionFr: "Fonction serre-livres : les montants à gradins et l’assise ajourée en claire-voie maintiennent verticalement les ouvrages d’architecture.",
        captionEn: "Sculptural bookend in use: stepped walnut uprights and openwork lattice base supporting hardcover architectural monographs.",
        contain: true,
      },
      specsFr: [
        { label: "Essence", value: "Noyer massif ébénisé à pores ouverts" },
        { label: "Accents", value: "Perles en laque cinabre mate & fil laiton" },
        { label: "Écriture", value: "Mur à tête de cheval, avant-toit & claire-voie" },
        { label: "Double usage", value: "Serre-livres d’édition & porte-pinceaux" },
      ],
      specsEn: [
        { label: "Timber", value: "Open-pore ebonised solid walnut" },
        { label: "Accents", value: "Matte cinnabar lacquer beads & fine brass" },
        { label: "Grammar", value: "Stepped gable, curved eave & lattice base" },
        { label: "Dual use", value: "Architectural bookend & calligraphy brush rest" },
      ],
    },
    fr: {
      title: "Jiangnan",
      subtitle: "Architecture de table · Serre-livres & porte-pinceaux",
      summary: "Une sculpture de bureau en noyer ébénisé et laque cinabre qui traduit les lignes vernaculaires de Jiangnan en serre-livres d’édition et porte-pinceaux.",
      role: "Design d’objet · ébénisterie · sémiotique spatiale",
      location: "Paris, France",
      year: "2026",
      context: "Comment faire habiter un imaginaire architectural sur une table de lecture sans le réduire à une miniature décorative ?",
      approach: "Trois figures constructives — le mur à tête de cheval étagé, l’élan de l’avant-toit incurvé et l’assise en claire-voie — sont épurées en une charpente fine qui soutient les ouvrages d’architecture et accueille le pinceau.",
      outcome: "Une présence silencieuse où l’ombre portée de la claire-voie et la ponctuation cinabre accompagnent les livres et les rituels du bureau.",
    },
    en: {
      title: "Jiangnan",
      subtitle: "Tabletop architecture · Bookend & brush rest",
      summary: "A desk sculpture in ebonised walnut and cinnabar lacquer translating Jiangnan vernacular lines into an architectural bookend and brush rest.",
      role: "Object design · cabinetmaking · spatial semiotics",
      location: "Paris, France",
      year: "2026",
      context: "How can an architectural imaginary inhabit a reading table without being reduced to a literal miniature?",
      approach: "Three constructive figures—the stepped horse-head gable, the cantilevered curved eave and the open latticework base—are distilled into a slender walnut frame supporting hardcover monographs and brushes.",
      outcome: "A quiet architectural presence whose lattice shadows and cinnabar accents frame books on the study table.",
    },
  },

  /* 09 · CONCEPTION MODULAIRE (100% Pure Solid French Oak — Zero 3D Prints) */
  {
    slug: "modular-design",
    id: "09",
    category: "Product",
    image: projectImages.modular,
    pages: [26],
    coverPhoto: true,
    evidence: [{ src: originalPages[25], label: "Planche monographique A4 · Ébénisterie modulaire en chêne massif" }],
    curatedDetails: {
      primary: {
        src: asset("projects/product-luxury/modular-corner.jpg"),
        code: "ÉBÉNISTERIE · CONGÉS RAYONNÉS",
        captionFr: "Rencontre des cadres en chêne massif français baignés de lumière rasante : la douceur des congés rayonnés révèle la continuité du fil du bois.",
        captionEn: "Interlocking solid French oak frames in grazing sunlight: radiused corners highlight continuous natural wood grain.",
      },
      secondary: {
        src: asset("projects/product-luxury/modular-frame.jpg"),
        code: "MODULE STANDARDISÉ · BOIS À SEC",
        captionFr: "Unité modulaire 100 % chêne massif assemblée bois sur bois par embrèvement et tourillons à sec, sans colle ni pièce plastique.",
        captionEn: "100% solid-oak modular unit dry-joined wood-on-wood via mortise and oak dowels, with zero glue, metal screws or plastic.",
      },
      specsFr: [
        { label: "Matière", value: "100 % chêne massif français issu de forêts gérées" },
        { label: "Assemblage", value: "Bois sur bois à sec (embrèvement & tourillons)" },
        { label: "Finition", value: "Congés rayonnés & huile végétale mate naturelle" },
        { label: "Échelles", value: "Cloison ajourée, bibliothèque, banc & socle VM" },
      ],
      specsEn: [
        { label: "Material", value: "100% sustainably harvested solid French oak" },
        { label: "Joinery", value: "Dry wood-on-wood mortise & oak dowel system" },
        { label: "Finish", value: "Radiused corners & matte natural plant oil" },
        { label: "Scales", value: "Open partition, library, bench & VM display plinth" },
      ],
    },
    fr: {
      title: "Conception Modulaire",
      subtitle: "Architecture domestique évolutive · Chêne massif français",
      summary: "Un système constructif ouvert 100 % chêne massif français assemblé bois sur bois à sec, pensé pour recomposer l’espace de l’habitat à la scénographie d’exposition.",
      role: "Mobilier architectural · ébénisterie modulaire · circularité",
      location: "Paris, France",
      year: "2026",
      context: "Comment concevoir un mobilier mono-matière capable de traverser les lieux et les changements d’échelle — bibliothèque, assise ou vitrine scénographique — sans quincaillerie ni pièce rapportée ?",
      approach: "Des cadres standardisés en chêne massif aux congés rayonnés s’assemblent à sec par embrèvement et tourillons de bois, offrant une stabilité structurelle pure et un démontage intégral sans perte de matière.",
      outcome: "Une écriture d’ébénisterie calme, chaleureuse et réversible où la seule géométrie du chêne massif dessine l’architecture intérieure.",
    },
    en: {
      title: "Modular Design",
      subtitle: "Evolving domestic architecture · Solid French oak",
      summary: "A mono-material architectural furniture system in 100% solid French oak dry-joined wood-on-wood to reconfigure rooms and exhibition spaces effortlessly.",
      role: "Architectural furniture · modular cabinetmaking · circularity",
      location: "Paris, France",
      year: "2026",
      context: "How can mono-material timber furniture adapt across shifting scales—library, low bench or scenographic display plinth—without metal hardware or synthetic connectors?",
      approach: "Standardised radiused solid-oak frames interlock dry via precision wood-on-wood mortises and oak dowels, enabling tool-free reconfiguration and zero material waste.",
      outcome: "A warm, reversible cabinetmaking grammar where solid oak geometry alone structures interior space.",
    },
  },

  /* 10 · SYNESTHÉSIE */
  {
    slug: "synesthesie-recreation-sensorielle",
    id: "10",
    category: "Graphic",
    image: asset("posters/affiche-01.jpg"),
    pages: [],
    posterProject: true,
    evidence: [
      { src: asset("posters/affiche-01.jpg"), label: "Affiche 01 · vortex monochrome" },
      { src: asset("posters/affiche-02.jpg"), label: "Affiche 02 · fragmentation chromatique" },
      { src: asset("posters/affiche-03.jpg"), label: "Affiche 03 · constellation de reflets" },
    ],
    fr: {
      title: "Synesthésie — Re-création sensorielle",
      subtitle: "Série d’affiches pour la Fondation Louis Vuitton",
      summary: "Une série de trois affiches qui compose une expérience visuelle de la synesthésie, entre mouvement, vertige optique et mémoire sensible.",
      role: "Direction artistique · conception graphique · série d’affiches",
      location: "Fondation Louis Vuitton, Paris",
      year: "2025",
      context: "Comment annoncer une exposition sensorielle sans réduire l’expérience à une image illustrative ou à un code graphique unique ?",
      approach: "La série construit trois champs perceptifs distincts : un vortex monochrome, une fragmentation en mosaïque et une constellation de reflets. Le nom de l’institution et les informations d’exposition sont traités comme une structure calme qui encadre l’intensité visuelle.",
      outcome: "Une identité d’affichage conçue comme une séquence : chaque poster est autonome, tandis que l’ensemble traduit la re-création sensorielle par le rythme, la matière et la persistance rétinienne.",
    },
    en: {
      title: "Synesthesia — Sensory re-creation",
      subtitle: "Poster series for the Fondation Louis Vuitton",
      summary: "A series of three posters composing a visual experience of synesthesia through movement, optical vertigo and sensory memory.",
      role: "Art direction · graphic design · poster series",
      location: "Fondation Louis Vuitton, Paris",
      year: "2025",
      context: "How can a sensory exhibition be announced without reducing the experience to an illustrative image or a single graphic code?",
      approach: "The series constructs three distinct perceptual fields: a monochrome vortex, a mosaic-like fragmentation and a constellation of reflections. The institution’s name and exhibition information work as a calm structure framing visual intensity.",
      outcome: "A poster identity conceived as a sequence: each work stands on its own, while the collection translates sensory re-creation through rhythm, materiality and retinal persistence.",
    },
  },

  /* 11 · CO-MÉMORATION */
  {
    slug: "co-memoration",
    id: "11",
    category: "Digital",
    image: projectImages.commemoration,
    pages: [17, 18],
    coverPhoto: true,
    fr: {
      title: "Co-mémoration",
      subtitle: "Scénographie participative & mémoire collective · Les Tanneries",
      summary: "Un dispositif d’exposition et de médiation numérique qui relie atelier in situ, suspentes colorées et livre d’or interactif au Centre d’art Les Tanneries.",
      role: "Scénographie d’exposition · médiation · interface",
      location: "Amilly, France",
      year: "2025",
      context: "La mémoire collective d’un lieu culturel se construit par des voix multiples et des traces sensibles qui doivent pouvoir coexister dans l’espace d’exposition.",
      approach: "Le projet articule une intervention spatiale légère sous charpente bois et un livre d’or numérique temps réel qui archive les contributions des visiteurs.",
      outcome: "Une scénographie participative calme qui transforme la trace individuelle en présence collective partagée.",
    },
    en: {
      title: "Co-memoration",
      subtitle: "Participatory scenography & collective memory · Les Tanneries",
      summary: "An exhibition and digital mediation device linking suspended spatial elements with a live interactive guestbook at Les Tanneries art centre.",
      role: "Exhibition scenography · mediation · interactive web",
      location: "Amilly, France",
      year: "2025",
      context: "Collective memory is formed through multiple voices and fragile traces that need to coexist within an exhibition space.",
      approach: "The project pairs a light suspended spatial installation beneath timber beams with a live digital guestbook archiving visitor contributions.",
      outcome: "A quiet participatory setting turning individual traces into visible collective presence.",
    },
  },

  /* 12 · LE PAYSAGE RÉSIDUEL */
  {
    slug: "paysage-residuel",
    id: "12",
    category: "Critical",
    image: originalPages[11],
    pages: [12, 13],
    fr: {
      title: "Le paysage résiduel",
      subtitle: "Installation interactive · Rendre perceptible l’invisible",
      summary: "Une installation interactive qui transforme le geste de la main en paysage de particules réactif pour rendre sensibles les données atmosphériques PM2.5.",
      role: "Installation interactive · visualisation de données · médiation",
      location: "Paris, France",
      year: "2025",
      context: "La pollution atmosphérique, peu visible, entraîne des conséquences profondes pour les écosystèmes. Comment rendre ses données perceptibles dans l’espace sans réduire leur complexité ?",
      approach: "Le dispositif traduit les particules fines PM2.5 en paysage volcanique projeté à grande échelle. La vision par ordinateur interprète la tension de la main pour faire évoluer la matière lumineuse.",
      outcome: "Un dispositif Art & Science immersif associant simulation de particules par GPU et interaction gestuelle.",
    },
    en: {
      title: "Residual Landscape",
      subtitle: "Interactive installation · Making invisible data perceptible",
      summary: "An interactive projection installation turning hand gestures into a reactive particle landscape to make PM2.5 atmospheric data tangible.",
      role: "Interactive installation · data visualisation · mediation",
      location: "Paris, France",
      year: "2025",
      context: "Atmospheric pollution is difficult to perceive yet deeply affects ecosystems. How can scientific data become spatially perceptible without flattening its complexity?",
      approach: "The installation translates PM2.5 data into a large-scale projected volcanic particle landscape controlled in real time via computer-vision hand tracking.",
      outcome: "An immersive Art & Science work combining GPU particle shaders with gestural mediation.",
    },
  },

  /* 13 · P.A.R.I.S */
  {
    slug: "paris",
    id: "13",
    category: "Digital",
    image: projectImages.paris,
    pages: [16],
    groupWork: true,
    fr: {
      title: "P.A.R.I.S",
      subtitle: "Médiation culturelle & parcours urbains",
      summary: "Une interface éditoriale qui met en relation parcours architecturaux, identité urbaine et formes participatives de découverte.",
      role: "UX/UI · identité · parcours culturels",
      location: "Paris, France",
      year: "2025",
      context: "La médiation culturelle numérique doit rendre une ville lisible sans aplatir ses récits.",
      approach: "P.A.R.I.S construit une interface éditoriale où les parcours, signaux et contributions organisent la découverte.",
      outcome: "Une expérience numérique qui renforce la relation entre visiteur, territoire et récit culturel.",
    },
    en: {
      title: "P.A.R.I.S",
      subtitle: "Cultural mediation & urban journeys",
      summary: "An editorial interface connecting architectural walks, urban identity and participatory discovery.",
      role: "UX/UI · identity · cultural journeys",
      location: "Paris, France",
      year: "2025",
      context: "Digital cultural mediation must make a city legible without flattening its narratives.",
      approach: "P.A.R.I.S builds an editorial interface where paths, signals and contributions organise discovery.",
      outcome: "A digital experience strengthening the relationship among visitor, territory and cultural narrative.",
    },
  },

  /* 14 · ROBINSON / ALGORITHME */
  {
    slug: "robinson-algorithm",
    id: "14",
    category: "Critical",
    image: projectImages.robinson,
    pages: [11],
    fr: {
      title: "Robinson / Algorithme",
      subtitle: "Recherche critique · Rendre visibles les systèmes",
      summary: "Une recherche critique sur les environnements filtrés, les comportements induits et les médiations algorithmiques.",
      role: "Recherche design · essai visuel",
      location: "Paris, France",
      year: "2025",
      context: "Les systèmes algorithmiques organisent nos parcours et notre attention tout en demeurant invisibles.",
      approach: "Le projet assemble observation, cartographie critique et récit visuel pour déplacer le regard sur nos bulles perceptives.",
      outcome: "Une proposition critique qui transforme des logiques abstraites en lecture sensible.",
    },
    en: {
      title: "Robinson / Algorithm",
      subtitle: "Critical research · Making systems visible",
      summary: "A critical inquiry into filtered environments, induced behaviour and algorithmic mediation.",
      role: "Design research · visual essay",
      location: "Paris, France",
      year: "2025",
      context: "Algorithmic systems organise journeys and attention while remaining largely invisible.",
      approach: "The project combines observation, critical mapping and visual narrative to shift perception.",
      outcome: "A critical proposition turning abstract logic into situated reading.",
    },
  },

  /* 15 · L'ANNEAU OLYMPIQUE */
  {
    slug: "olympic-ring",
    id: "15",
    category: "Spatial",
    image: projectImages.olympic,
    pages: [4, 5],
    fr: {
      title: "L’Anneau Olympique",
      subtitle: "Stratégie urbaine · Village Olympique post-2024",
      summary: "Un dispositif spatial et social continu pour accompagner la reconversion d’un site événementiel en espace public habité.",
      role: "Analyse urbaine · stratégie · scénarios d’usage",
      location: "Saint-Denis, France",
      year: "2025",
      context: "Le village olympique doit trouver une vie quotidienne après l’événement, sans perdre sa capacité à réunir des publics divers.",
      approach: "Le projet construit un anneau de services, d’usages et de seuils qui relie les programmes existants à de nouvelles pratiques collectives.",
      outcome: "Une stratégie de transformation progressive où l’espace public agit comme une infrastructure de rencontre.",
    },
    en: {
      title: "The Olympic Ring",
      subtitle: "Urban strategy · Post-2024 Olympic Village",
      summary: "A continuous spatial and social device guiding the transition of an event site into an everyday public neighbourhood.",
      role: "Urban analysis · strategy · use scenarios",
      location: "Saint-Denis, France",
      year: "2025",
      context: "The Olympic Village needs a daily life after the event without losing its ability to gather diverse publics.",
      approach: "The project builds a ring of services, uses and thresholds connecting existing programmes with collective practices.",
      outcome: "A progressive transformation strategy in which public space acts as social infrastructure.",
    },
  },
];

export const categories: Category[] = ["Spatial", "Product", "Graphic", "Digital", "Critical"];

projects.forEach((project, index) => {
  project.id = String(index + 1).padStart(2, "0");
});
