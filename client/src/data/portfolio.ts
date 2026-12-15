/** Content model for the bilingual portfolio; project visuals are original pages supplied by Min Gao. */
export type Language = "fr" | "en";
export type Category = "Spatial" | "Critical" | "Digital" | "Graphic" | "Product";

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

export const projectImages = {
  cover: asset("pages/min-gao-page-01.jpg"), olympic: asset("pages/min-gao-page-05.jpg"), silo: asset("pages/min-gao-page-08.jpg"), robinson: asset("pages/min-gao-page-11.jpg"), maison: asset("pages/min-gao-page-14.jpg"), paris: asset("pages/min-gao-page-16.jpg"), commemoration: asset("pages/min-gao-page-17.jpg"), vm: asset("pages/min-gao-page-22.jpg"), jiangnan: asset("pages/min-gao-page-27.jpg"),
};

export const originalPages = Array.from({ length: 27 }, (_, index) => asset(`pages/min-gao-page-${String(index + 1).padStart(2, "0")}.jpg`));

export const portfolioPdf = asset("documents/min-gao-portfolio-french.pdf");

/** Pages taken out of the downloadable PDF (FRAC poster p. 20–21, Growcable p. 25); originalPages keeps the original numbering. */
const removedPdfPages = [20, 21, 25];
export const pdfPageCount = originalPages.length - removedPdfPages.length;
export const pdfPageNumber = (page: number) => page - removedPdfPages.filter((removed) => removed < page).length;

export type Project = {
  slug: string; id: string; category: Category; image: string; pages: number[]; groupWork?: boolean; featured?: boolean; landscape?: boolean; imageContain?: boolean; evidence?: { src: string; label: string }[]; posterProject?: boolean;
  fr: { title: string; subtitle: string; summary: string; role: string; location: string; year: string; context: string; approach: string; outcome: string };
  en: { title: string; subtitle: string; summary: string; role: string; location: string; year: string; context: string; approach: string; outcome: string };
};

const portfolio2026Projects: Project[] = [
  {
    slug: "jardin-de-porcelaine", id: "01", category: "Spatial", image: asset("new-portfolio-2026/jardin-porcelaine-hero.jpg"), pages: [], featured: true, landscape: true,
    evidence: [
      { src: asset("new-portfolio-2026/jardin-porcelaine-01.jpg"), label: "Vue principale · Vitrine Arts de la Table" },
      { src: asset("new-portfolio-2026/jardin-porcelaine-02.jpg"), label: "Étude volumétrique, cotations & élévation Rhino" },
    ],
    fr: {
      title: "Jardin de Porcelaine",
      subtitle: "Vitrine Arts de la Table & mise en scène",
      summary: "Une vitrine théâtralisée en apesanteur où un mur végétal dense devient l’écrin d’un service en porcelaine bleue et blanche animé par un ruban de thé suspendu.",
      role: "Scénographie vitrine · modélisation Rhino 3D · plans CAO",
      location: "Paris, France",
      year: "2026",
      context: "Comment transformer une vitrine d’arts de la table en une scène narrative immédiatement lisible depuis la rue, sans alourdir la délicatesse des pièces en porcelaine ?",
      approach: "Insérée dans une façade en travertin, la vitrine met en lévitation un service bleu et blanc devant un mur végétal dense. Un ruban de thé suspendu, un candélabre en laiton et un éclairage zénithal chaud orchestrent la profondeur, validée par une maquette argile cotée et des élévations filaires Rhino 3D.",
      outcome: "Une scénographie retail de luxe qui associe poésie en apesanteur, précision technique des entraxes d’accrochage et dialogue sensible entre minéral, végétal et porcelaine.",
    },
    en: {
      title: "Porcelain Garden",
      subtitle: "Tableware window display & staging",
      summary: "A weightless theatrical window display where a dense botanical wall frames a blue-and-white porcelain tea service animated by a suspended ribbon of tea.",
      role: "Window scenography · Rhino 3D modelling · CAD drawings",
      location: "Paris, France",
      year: "2026",
      context: "How can a luxury tableware window become an instantly legible narrative stage from the street without crowding the delicacy of the porcelain pieces?",
      approach: "Set within a travertine stone facade, the window suspends a blue-and-white porcelain service against a lush vertical foliage wall. A flowing ribbon of tea, a brass candelabra and warm overhead lighting build depth, verified through a dimensioned clay model and Rhino 3D wireframe elevations.",
      outcome: "A luxury retail window scenography combining poetic levitation, exact suspension engineering and a tactile dialogue among stone, foliage and porcelain.",
    },
  },
  {
    slug: "pavillon-bambou-soie", id: "02", category: "Spatial", image: asset("new-portfolio-2026/pavillon-bambou-hero.jpg"), pages: [], featured: true, landscape: true,
    evidence: [
      { src: asset("new-portfolio-2026/pavillon-bambou-01.jpg"), label: "Perspective galerie · Scénographie « 竹间风雅 »" },
      { src: asset("new-portfolio-2026/pavillon-bambou-02.jpg"), label: "Vue 3D, plan technique & coupe transversale CAO" },
    ],
    fr: {
      title: "Pavillon Bambou & Soie",
      subtitle: "Scénographie d’exposition « 竹间风雅 »",
      summary: "Une architecture éphémère au cœur d’une galerie muséale où panneaux vert céladon et paravents pivotants en soie illuminée guident vers un salon de médiation.",
      role: "Scénographie d’exposition · mobilier · Rhino 3D & AutoCAD",
      location: "Paris, France",
      year: "2026",
      context: "Comment inscrire une architecture éphémère à l’échelle d’une salle muséale pour structurer le regard, filtrer la lumière et inviter le visiteur à la rencontre ?",
      approach: "Des panneaux vert céladon peints de feuillages de bambou encadrent une colonnade de paravents pivotants en soie illuminée. Le seuil s’organise autour d’un écran autonome, d’un miroir circulaire rétro-éclairé et de lanternes en laiton, prolongés par une table de médiation en chêne clair et des plans, coupes et ombres portées CAO.",
      outcome: "Un pavillon muséal modulable qui conjugue écriture culturelle franco-chinoise, maîtrise technique des suspensions et hospitalité de l’espace d’exposition.",
    },
    en: {
      title: "Bamboo & Silk Pavilion",
      subtitle: "Exhibition scenography « 竹间风雅 »",
      summary: "An ephemeral pavilion set within a museum gallery where celadon bamboo panels and pivoting illuminated silk screens open onto a mediation table.",
      role: "Exhibition scenography · furniture · Rhino 3D & AutoCAD",
      location: "Paris, France",
      year: "2026",
      context: "How can an ephemeral architectural structure inhabit a museum gallery to pace the gaze, filter light and invite quiet gathering?",
      approach: "Celadon-green panels painted with bamboo foliage frame a colonnade of pivoting illuminated silk screens. The threshold is anchored by a freestanding screen, a backlit circular mirror and brass lanterns, opening onto a light-oak and brass mediation table developed with full CAD plans, cross-sections and shadow studies.",
      outcome: "A modular museum pavilion uniting Franco-Chinese spatial poetics, technical precision in lighting and suspension, and welcoming exhibition hospitality.",
    },
  },
  {
    slug: "bibliotheque-paravent-ajoure", id: "03", category: "Spatial", image: asset("new-portfolio-2026/bibliotheque-paravent-hero.jpg"), pages: [], landscape: true,
    evidence: [
      { src: asset("new-portfolio-2026/bibliotheque-paravent-01.jpg"), label: "Perspective, élévations techniques & plan CAO" },
    ],
    fr: {
      title: "Bibliothèque & Paravent Ajouré",
      subtitle: "Architecture d’intérieur & menuiserie sur mesure",
      summary: "Une paroi de rangement et d’exposition en chêne blond articulant un double vantail ajouré rétro-éclairé et des niches à lumière intégrée.",
      role: "Architecture d’intérieur · menuiserie sur mesure · CAO & Rhino 3D",
      location: "Paris, France",
      year: "2026",
      context: "Comment concevoir un meuble architectural mural qui associe capacité de rangement, mise en scène d’objets et diffusion lumineuse douce dans un intérieur domestique ?",
      approach: "La composition symétrique en chêne clair s’organise autour d’un double vantail central au motif géométrique ajouré, rétro-éclairé en continu et relayé par les portes basses. L’étude combine élévation technique CAO, coupe horizontale et élévation volumétrique 3D Rhino.",
      outcome: "Une menuiserie sur mesure qui transforme le mur en lanterne architecturale, mêlant précision d’ébénisterie, rythme lumineux et sérénité matérielle.",
    },
    en: {
      title: "Library & Openwork Screen",
      subtitle: "Interior architecture & bespoke joinery",
      summary: "A full-height blond-oak storage and display wall pairing a backlit openwork double screen with recessed illuminated niches.",
      role: "Interior architecture · bespoke joinery · CAD & Rhino 3D",
      location: "Paris, France",
      year: "2026",
      context: "How can a built-in architectural wall unite storage capacity, curated object display and soft ambient illumination within a calm domestic interior?",
      approach: "The balanced blond-oak elevation centres on a backlit geometric lattice double door echoed across the lower cabinetry, flanked by recessed display niches with concealed lighting. Technical documentation pairs CAD elevation, horizontal section plan and Rhino 3D massing.",
      outcome: "A bespoke joinery piece that turns an interior wall into an architectural lantern, combining cabinetmaking precision with warm luminous calm.",
    },
  },
  {
    slug: "suite-interieure-bois-lin", id: "04", category: "Spatial", image: asset("new-portfolio-2026/suite-bois-lin-hero.jpg"), pages: [], landscape: true, imageContain: true,
    evidence: [
      { src: asset("new-portfolio-2026/suite-bois-lin-01.jpg"), label: "Maquette architecturale en coupe · Bois & Lin" },
      { src: asset("new-portfolio-2026/suite-bois-lin-02.jpg"), label: "Perspective 3D, élévation filaire & plan d’aménagement CAO" },
    ],
    fr: {
      title: "Suite Intérieure — Bois & Lin",
      subtitle: "Architecture d’intérieur & écrin domestique",
      summary: "Conçue comme une boîte architecturale en coupe, cette suite associe claustra vertical en bois clair, voilage filtrant et mobilier filant intégré.",
      role: "Architecture d’intérieur · mobilier intégré · Rhino 3D & CAO",
      location: "Paris, France",
      year: "2026",
      context: "Comment composer une chambre d’hôtel ou une suite domestique où l’enveloppe architecturale et le mobilier ne forment qu’un seul geste apaisé ?",
      approach: "Le projet associe un claustra vertical central en bois clair, un voilage en lin filtrant les ombres végétales, des touches de laque anthracite et une banquette basse filante aux lignes asymétriques. Chaque proportion est vérifiée en coupe perspective, élévation filaire Rhino et plan d’aménagement CAO.",
      outcome: "Un écrin hôtelier lumineux et silencieux qui met l’accent sur la lumière rasante, la continuité du mobilier intégré et la justesse des matières naturelles.",
    },
    en: {
      title: "Interior Suite — Wood & Linen",
      subtitle: "Interior architecture & domestic sanctuary",
      summary: "Conceived as a sectional architectural box, this suite pairs a vertical light-wood claustra, sheer foliage-filtering linen and continuous built-in furniture.",
      role: "Interior architecture · integrated furniture · Rhino 3D & CAD",
      location: "Paris, France",
      year: "2026",
      context: "How can a hospitality or domestic suite merge architectural envelope and furniture into a single calm, coherent spatial gesture?",
      approach: "A central vertical light-wood claustra, sheer linen curtain casting leaf shadows, anthracite lacquer accents and a continuous low bench shape a serene asymmetrical composition, documented through sectional model views, Rhino wireframe elevation and a CAD layout plan.",
      outcome: "A quiet hospitality sanctuary shaped by grazing natural light, integrated millwork continuity and restrained natural materials.",
    },
  },
  {
    slug: "maison-gaite", id: "05", category: "Spatial", image: asset("new-portfolio-2026/maison-gaite-01.jpg"), pages: [], landscape: true, imageContain: true,
    evidence: [
      { src: asset("new-portfolio-2026/maison-gaite-01.jpg"), label: "1er étage · Plan masse coloré & relevé technique CAD" },
      { src: asset("new-portfolio-2026/maison-gaite-02.jpg"), label: "Espace signature · La Salle de Repos, mobilier & gamme CMF" },
    ],
    fr: {
      title: "Maison Gaîté",
      subtitle: "Architecture d’intérieur · 1er étage, Paris",
      summary: "Pensé tel un hôtel particulier parisien baigné de clarté, le premier étage relie salons feutrés, galerie vitrée, alcôves végétalisées et sanctuaire de repos.",
      role: "Architecture d’intérieur · plan CAD · CMF & sélection mobilier",
      location: "Paris, France",
      year: "2026",
      context: "Comment transformer un plateau parisien en un environnement de travail et de rencontre chaleureux qui conjugue lisibilité fonctionnelle et poésie domestique ?",
      approach: "Le plan masse et le relevé technique CAD organisent six séquences — salon de direction, bureaux privés, salle du conseil, galerie vitrée, studio collaboratif et alcôves de repos — autour d’une gamme CMF en calcaire minéral, chêne blond et vert sauge. La salle de repos associe chêne blond, panneaux anthracites veloutés, niche minérale sculptée et sphère en rotin tressé.",
      outcome: "Un projet complet d’architecture intérieure reliant implantation spatiale, sélection de pièces de mobilier patrimoniales et contemporaines, et atmosphère lumineuse apaisée.",
    },
    en: {
      title: "Maison Gaîté",
      subtitle: "Interior architecture · 1st floor, Paris",
      summary: "Conceived like a sunlit Parisian hôtel particulier, the first floor weaves together quiet salons, a glazed gallery, planted alcoves and a serene rest sanctuary.",
      role: "Interior architecture · CAD plan · CMF & furniture curation",
      location: "Paris, France",
      year: "2026",
      context: "How can a Parisian floorplate be transformed into a warm workplace and gathering environment balancing spatial legibility with domestic calm?",
      approach: "The rendered layout and CAD technical survey orchestrate six zones — executive salon, private offices, boardroom, glazed gallery, collaborative studio and rest alcoves — unified by a limestone, blond-oak and sage CMF palette. The signature Rest Room pairs blond oak, velvety anthracite panels, a sculpted mineral niche and a woven rattan pendant.",
      outcome: "A cohesive interior architecture proposal integrating floorplate planning, curated vintage and contemporary furniture, and a poetic interplay of light and shadow.",
    },
  },
];

const residualLandscapeProject: Project = {
  slug:"paysage-residuel", id:"13", category:"Critical", image:originalPages[11], pages:[12,13],
  fr:{ title:"Le paysage résiduel", subtitle:"Rendre perceptible la pollution invisible", summary:"Une installation interactive qui transforme un geste festif en expérience critique de la pollution atmosphérique et de ses effets invisibles.", role:"Conception interactive · visualisation de données · médiation scientifique", location:"Paris, France", year:"2025", context:"La pollution atmosphérique, peu visible, entraîne des conséquences profondes pour les écosystèmes et la santé humaine. Comment rendre ses données perceptibles sans réduire leur complexité ?", approach:"Le dispositif traduit des particules fines PM2.5 en paysage volcanique réactif. La vision par ordinateur interprète la tension et le déplacement de la main pour faire évoluer l’état du paysage.", outcome:"Un projet Art & Science qui associe simulation de particules, données environnementales et interface gestuelle afin de faire de la pollution un phénomène sensible, discutable et visible." },
  en:{ title:"Residual Landscape", subtitle:"Making invisible pollution perceptible", summary:"An interactive installation that turns a festive gesture into a critical experience of atmospheric pollution and its invisible effects.", role:"Interactive design · data visualisation · scientific mediation", location:"Paris, France", year:"2025", context:"Atmospheric pollution is difficult to perceive yet deeply affects ecosystems and human health. How can scientific data be made perceptible without flattening its complexity?", approach:"The device translates PM2.5 particles into a reactive volcanic landscape. Computer vision interprets hand tension and movement to evolve the landscape’s state.", outcome:"An Art & Science project combining particle simulation, environmental data and gestural interaction to make pollution a sensitive, visible and discussable phenomenon." }
};

const synesthesiePostersProject: Project = {
  slug:"synesthesie-recreation-sensorielle", id:"09", category:"Graphic", image:asset("posters/affiche-01.jpg"), pages:[], posterProject:true,
  evidence:[{src:asset("posters/affiche-01.jpg"),label:"Affiche 01 · vortex monochrome"},{src:asset("posters/affiche-02.jpg"),label:"Affiche 02 · fragmentation chromatique"},{src:asset("posters/affiche-03.jpg"),label:"Affiche 03 · constellation de reflets"}],
  fr:{title:"Synesthésie — Re-création sensorielle",subtitle:"Série d’affiches pour la Fondation Louis Vuitton",summary:"Une série de trois affiches qui compose une expérience visuelle de la synesthésie, entre mouvement, vertige optique et mémoire sensible.",role:"Direction artistique · conception graphique · série d’affiches",location:"Fondation Louis Vuitton, Paris",year:"2025",context:"Comment annoncer une exposition sensorielle sans réduire l’expérience à une image illustrative ou à un code graphique unique ?",approach:"La série construit trois champs perceptifs distincts : un vortex monochrome, une fragmentation en mosaïque et une constellation de reflets. Le nom de l’institution et les informations d’exposition sont traités comme une structure calme qui encadre l’intensité visuelle.",outcome:"Une identité d’affichage conçue comme une séquence : chaque poster est autonome, tandis que l’ensemble traduit la re-création sensorielle par le rythme, la matière et la persistance rétinienne."},
  en:{title:"Synesthesia — Sensory re-creation",subtitle:"Poster series for the Fondation Louis Vuitton",summary:"A series of three posters composing a visual experience of synesthesia through movement, optical vertigo and sensory memory.",role:"Art direction · graphic design · poster series",location:"Fondation Louis Vuitton, Paris",year:"2025",context:"How can a sensory exhibition be announced without reducing the experience to an illustrative image or a single graphic code?",approach:"The series constructs three distinct perceptual fields: a monochrome vortex, a mosaic-like fragmentation and a constellation of reflections. The institution’s name and exhibition information work as a calm structure framing visual intensity.",outcome:"A poster identity conceived as a sequence: each work stands on its own, while the collection translates sensory re-creation through rhythm, materiality and retinal persistence."}
};

export const projects: Project[] = [
  { slug:"olympic-ring", id:"01", category:"Spatial", image:projectImages.olympic, pages:[4,5], featured:true, fr:{ title:"L’Anneau Olympique", subtitle:"Village Olympique post-2024", summary:"Un dispositif spatial et social continu pour faire d’un lieu événementiel un espace public inclusif et durable.", role:"Analyse · stratégie · scénarios d’usage", location:"Saint-Denis, France", year:"2025", context:"Le village olympique doit trouver une vie quotidienne après l’événement, sans perdre sa capacité à réunir des publics divers.", approach:"Le projet construit un anneau de services, d’usages et de seuils qui relie les programmes existants à de nouvelles pratiques collectives.", outcome:"Une stratégie de transformation progressive où l’espace public agit comme une infrastructure de rencontre." }, en:{ title:"The Olympic Ring", subtitle:"Post-2024 Olympic Village", summary:"A continuous spatial and social device that turns an event site into an inclusive, sustainable public space.", role:"Analysis · strategy · use scenarios", location:"Saint-Denis, France", year:"2025", context:"The Olympic Village needs a daily life after the event without losing its ability to gather diverse publics.", approach:"The project builds a ring of services, uses and thresholds that connects existing programmes with new collective practices.", outcome:"A progressive transformation strategy in which public space becomes an infrastructure for encounter." } },
  { slug:"silo-80000", id:"02", category:"Spatial", image:projectImages.silo, pages:[8,9], featured:true, fr:{ title:"Silo 80 000 Tonnes", subtitle:"Réactiver une icône industrielle", summary:"Un projet de reconversion qui relie mémoire industrielle, usages culturels et expérience contemporaine.", role:"Stratégie de transformation · espace", location:"Yangpu, Shanghai", year:"2025", context:"Un silo industriel surdimensionné devient une question de patrimoine, d’échelle et de nouveaux usages.", approach:"La proposition travaille la mise en scène des traces, la circulation et l’accueil de programmes culturels.", outcome:"Une réactivation qui garde la présence du site tout en ouvrant de nouvelles séquences d’expérience." }, en:{ title:"Silo 80,000 Tonnes", subtitle:"Reactivating an industrial icon", summary:"An adaptive-reuse project connecting industrial memory, cultural use and contemporary experience.", role:"Transformation strategy · space", location:"Yangpu, Shanghai", year:"2025", context:"An oversized industrial silo becomes a question of heritage, scale and new use.", approach:"The proposal stages traces, circulation and cultural programmes.", outcome:"An adaptive reuse approach that preserves the site’s presence while opening new sequences of experience." } },
  { slug:"jardin-du-flux", id:"00", category:"Spatial", image:asset("new-portfolio/page-08.jpg"), pages:[], evidence:[{src:asset("new-portfolio/page-08.jpg"),label:"Plan paysager, matières & atmosphères"}], fr:{ title:"Le Jardin du Flux", subtitle:"Cour japonaise contemporaine · Nature, eau & quiétude", summary:"Une cour japonaise contemporaine où l’eau, la pierre et le vide composent un refuge attentif au paysage et à la lumière.", role:"Conception paysagère · scénographie · analyse solaire", location:"Paris, France", year:"2026", context:"Comment l’eau, la pierre et le vide peuvent-ils composer un refuge japonais qui laisse respirer le regard ?", approach:"Le projet articule une galerie courbe en cèdre Hinoki, un parvis de gravier Karesansui et un ruisseau sombre Yarimizu qui s’enroule autour de reliefs de mousse Koke. La composition s’appuie sur le nombre d’or, la notion japonaise de Ma et une lecture précise des ombres.", outcome:"Un jardin contemplatif qui met en scène la circulation gravitaire de l’eau, la matérialité brute et les variations de lumière du jour au crépuscule." }, en:{ title:"Le Jardin du Flux", subtitle:"Contemporary Japanese courtyard · Nature, water & quietude", summary:"A contemporary Japanese courtyard where water, stone and void compose a refuge attentive to landscape and light.", role:"Landscape design · scenography · solar analysis", location:"Paris, France", year:"2026", context:"How can water, stone and void compose a Japanese refuge that lets the gaze breathe?", approach:"The project brings together a curved Hinoki cedar gallery, a Karesansui gravel forecourt and a dark Yarimizu stream winding around Koke moss reliefs. The composition draws on the golden ratio, the Japanese notion of Ma and a precise reading of shadows.", outcome:"A contemplative garden staging gravitational water flow, raw materiality and changing light from day to dusk." } },
  { slug:"robinson-algorithm", id:"03", category:"Critical", image:projectImages.robinson, pages:[11,12,13], featured:true, fr:{ title:"Robinson / Algorithme", subtitle:"Rendre visibles les systèmes", summary:"Une recherche critique sur les paysages résiduels, les comportements induits et les médiations algorithmiques.", role:"Recherche · dispositif interactif", location:"Paris, France", year:"2025", context:"Les systèmes invisibles organisent des parcours et des comportements tout en restant peu lisibles.", approach:"Le projet assemble observation, récit spatial et dispositifs interactifs pour déplacer le regard.", outcome:"Une proposition critique qui transforme les logiques abstraites en expérience située." }, en:{ title:"Robinson / Algorithm", subtitle:"Making systems visible", summary:"A critical inquiry into residual landscapes, induced behaviour and algorithmic mediation.", role:"Research · interactive device", location:"Paris, France", year:"2025", context:"Invisible systems organise journeys and behaviour while remaining difficult to read.", approach:"The project combines observation, spatial narrative and interactive devices to shift perception.", outcome:"A critical proposition turning abstract logic into a situated experience." } },
  { slug:"maison-yu", id:"04", category:"Critical", image:asset("new-portfolio-2026/maison-yu-sanjingtang.jpg"), pages:[], evidence:[{src:asset("pages/min-gao-page-14.jpg"),label:"Planche conceptuelle · 阈 — Le seuil comme pouvoir · Source image : 三境堂（南京）, 春风祥玉 (https://www.jdcfxy.com/cflm/55.html)"}], fr:{ title:"Maison Yù", subtitle:"Le seuil comme pouvoir · Design critique", summary:"Une étude critique de l’architecture du seuil, de la pénombre et de la mise à distance dans l’espace contemporain. Source image : 三境堂（南京），景德窑 春风祥玉 — https://www.jdcfxy.com/cflm/55.html", role:"Design critique · analyse spatiale · sémiotique", location:"Paris, France", year:"2025", context:"Les seuils, cadrages et jeux d’ombre d’un espace d’exception organisent des formes silencieuses d’appartenance, de distance et de retenue avant même toute interaction humaine.", approach:"Inspiré du caractère chinois 阈 (Yù), le projet analyse comment le seuil physique traditionnel s’est intériorisé dans l’architecture contemporaine à travers cadrage en boiserie sombre, pénombre filtrante et mise en retrait de l’objet. Image de référence : 三境堂（南京），景德窑 春风祥玉 (https://www.jdcfxy.com/cflm/55.html).", outcome:"Une réflexion spatiale critique reliant héritage architectural, théorie de la visibilité (Michel Foucault) et lecture sensible du seuil." }, en:{ title:"Maison Yù", subtitle:"The threshold as power · Critical design", summary:"A critical spatial study of architectural thresholds, shadow, and curated distance. Image source: 三境堂 (Nanjing), Chun Feng Xiang Yu — https://www.jdcfxy.com/cflm/55.html", role:"Critical design · spatial analysis · semiotics", location:"Paris, France", year:"2025", context:"Thresholds, architectural framing and controlled shadow quietly shape belonging, distance and bodily restraint before a single word is spoken.", approach:"Drawing on the Chinese character 阈 (Yù), the study examines how traditional physical thresholds became interiorised in contemporary spatial design through dark timber framing, shadowed foreground depth and distanced object staging. Reference image source: 三境堂 (Nanjing), Chun Feng Xiang Yu (https://www.jdcfxy.com/cflm/55.html).", outcome:"A critical spatial inquiry connecting architectural heritage, theories of visibility (Michel Foucault) and the lived perception of the threshold." } },
  { slug:"paris", id:"05", category:"Digital", image:projectImages.paris, pages:[16], groupWork:true, fr:{ title:"P.A.R.I.S", subtitle:"Culture et expérience numérique", summary:"Une interface qui met en relation parcours, identité urbaine et formes participatives de découverte.", role:"UX/UI · identité · expérience", location:"Paris, France", year:"2025", context:"La médiation culturelle numérique doit rendre une ville lisible sans aplatir ses récits.", approach:"P.A.R.I.S construit une interface éditoriale où les parcours, signaux et contributions organisent la découverte.", outcome:"Une expérience numérique qui renforce la relation entre visiteur, territoire et récit culturel." }, en:{ title:"P.A.R.I.S", subtitle:"Culture and digital experience", summary:"An interface connecting journeys, urban identity and participatory forms of discovery.", role:"UX/UI · identity · experience", location:"Paris, France", year:"2025", context:"Digital cultural mediation must make a city legible without flattening its narratives.", approach:"P.A.R.I.S builds an editorial interface where paths, signals and contributions organise discovery.", outcome:"A digital experience that strengthens the relationship among visitor, territory and cultural narrative." } },
  { slug:"co-memoration", id:"06", category:"Digital", image:projectImages.commemoration, pages:[17,18], featured:true, fr:{ title:"Co-mémoration", subtitle:"Mémoire collective en interaction", summary:"Un dispositif de participation qui relie contribution individuelle, récit collectif et présence dans l’exposition.", role:"Interaction · médiation · installation", location:"Paris, France", year:"2025", context:"La mémoire collective se construit par des voix multiples et des traces qui doivent pouvoir coexister.", approach:"Le projet organise une participation située entre interface, collecte et espace d’exposition.", outcome:"Un dispositif qui transforme la contribution individuelle en une présence collective visible." }, en:{ title:"Co-memoration", subtitle:"Collective memory in interaction", summary:"A participatory device connecting individual contribution, collective narration and exhibition presence.", role:"Interaction · mediation · installation", location:"Paris, France", year:"2025", context:"Collective memory is formed through multiple voices and traces that need to coexist.", approach:"The project organises situated participation between interface, collection and exhibition space.", outcome:"A device that turns individual contribution into visible collective presence." } },
  { slug:"pavillon-france-wuhan", id:"00", category:"Graphic", image:asset("new-portfolio/page-12.jpg"), pages:[], groupWork:true, evidence:[{src:asset("new-portfolio/page-12.jpg"),label:"Implantation, identité & signalétique"},{src:asset("new-portfolio/page-13.jpg"),label:"Parcours visiteurs & activation"}], fr:{ title:"Pavillon du Consulat général de France", subtitle:"Scénographie institutionnelle · identité & VM", summary:"Une scénographie événementielle conçue pour le CCTE Wuhan 2023, entre implantation, identité de marque et parcours visiteurs.", role:"Événementiel · scénographie · suivi de montage", location:"Wuhan, Chine", year:"2023", context:"Comment faire coexister plusieurs identités institutionnelles dans un pavillon lisible, accueillant et cohérent ?", approach:"Le projet traduit les plans CAD en implantation réelle, coordonne les modules partenaires et applique les chartes du Consulat, d’Explore France, de Campus France et de l’Alliance Française à travers bandeaux, signalétique et supports imprimés.", outcome:"Un dispositif spatial clair qui accompagne les flux, rend les partenaires visibles et construit une expérience institutionnelle unifiée." }, en:{ title:"French Consulate Pavilion", subtitle:"Institutional scenography · identity & visual merchandising", summary:"An event scenography designed for CCTE Wuhan 2023, connecting installation, brand identity and visitor journeys.", role:"Event production · scenography · installation supervision", location:"Wuhan, China", year:"2023", context:"How can several institutional identities coexist within a pavilion that is legible, welcoming and coherent?", approach:"The project translates CAD drawings into a built installation, coordinates partner modules and applies the visual guidelines of the Consulate, Explore France, Campus France and Alliance Française across banners, signage and printed material.", outcome:"A clear spatial device guiding flows, making partners visible and constructing a unified institutional experience." } },
  { slug:"spatial-narration", id:"08", category:"Graphic", image:projectImages.vm, pages:[], evidence:[{src:projectImages.vm,label:"Narration spatiale · page 01"},{src:asset("new-portfolio/page-14.jpg"),label:"Nóng Hó, Shanghai · page 02"}], fr:{ title:"Narration Spatiale", subtitle:"Visual merchandising à Shanghai", summary:"Une mise en espace éditoriale qui articule identité de marque, culture urbaine et séquence visuelle.", role:"Merchandising visuel · espace", location:"Shanghai, Chine", year:"2025", context:"Une identité de marque doit pouvoir s’inscrire dans un espace urbain vivant et localisé.", approach:"Le projet utilise la séquence des objets, l’échelle et les couleurs comme outils de narration spatiale.", outcome:"Une expérience de marque construite comme un parcours éditorial." }, en:{ title:"Spatial Narration", subtitle:"Visual merchandising in Shanghai", summary:"An editorial spatial setting bringing together brand identity, urban culture and visual sequence.", role:"Visual merchandising · space", location:"Shanghai, China", year:"2025", context:"A brand identity needs to inhabit a living, localised urban space.", approach:"The project uses object sequence, scale and colour as tools for spatial narration.", outcome:"A brand experience built as an editorial journey." } },
  { slug:"jiangnan", id:"12", category:"Product", image:projectImages.jiangnan, pages:[27], fr:{ title:"Jiangnan", subtitle:"Du patrimoine à l’objet", summary:"Une décoration de table qui traduit les motifs, structures et récits de l’architecture de Jiangnan.", role:"Objet · sémiotique · patrimoine", location:"Paris, France", year:"2026", context:"Comment faire vivre un imaginaire architectural dans un objet de table sans le figer en image ?", approach:"Le projet transcrit formes, seuils et motifs de l’architecture de Jiangnan en fonctions et signes.", outcome:"Un objet culturel contemporain qui active une mémoire par l’usage." }, en:{ title:"Jiangnan", subtitle:"From heritage to object", summary:"A table object translating motifs, structures and stories from Jiangnan architecture.", role:"Object · semiotics · heritage", location:"Paris, France", year:"2026", context:"How can architectural imagination live within a table object without being frozen as an image?", approach:"The project transcribes forms, thresholds and motifs from Jiangnan architecture into functions and signs.", outcome:"A contemporary cultural object activating memory through use." } },
  {
    slug: "cheng-yi", id: "13", category: "Product", image: asset("new-portfolio-2026/cheng-yi-hero.jpg"), pages: [], landscape: true,
    evidence: [
      { src: asset("new-portfolio-2026/cheng-yi-01.jpg"), label: "Collection de luminaires · plans cotés (mm), relevé architectural & gradation" },
    ],
    fr: {
      title: "Cheng·Yi",
      subtitle: "Design objet & lumière architecturale · Série de luminaires",
      summary: "Une série de luminaires inspirée des ponts anciens et des avant-toits, reliant structure métallique noire, bois massif et trois seuils lumineux.",
      role: "Design produit · plans techniques cotés · gradation tactile",
      location: "Paris, France",
      year: "2026",
      context: "Comment traduire la silhouette des ponts anciens et des toitures traditionnelles en luminaires contemporains sans tomber dans le pastiche décoratif ?",
      approach: "L’étude associe un relevé architectural des ponts et avant-toits à quatre élévations techniques cotées (en mm). Chaque lanterne marie une ossature métallique noire et un corps en bois massif diffusant une lumière chaude, modulée par commande tactile sur trois niveaux d’intensité.",
      outcome: "Une collection de quatre modèles à l’échelle domestique et paysagère, mise en situation au seuil d’une galerie en cèdre entre gravier sombre, mousse et lueur apaisée.",
    },
    en: {
      title: "Cheng·Yi",
      subtitle: "Object design & architectural lighting · Luminaire series",
      summary: "A luminaire series inspired by historic bridges and roof eaves, pairing a matte-black metal frame, solid wood and three warm light levels.",
      role: "Product design · dimensioned CAD elevations · touch dimming",
      location: "Paris, France",
      year: "2026",
      context: "How can the structural grace of historic bridges and traditional eaves be translated into contemporary lighting without falling into decorative pastiche?",
      approach: "Grounded in an architectural survey of bridges and tiled roof ridges, the project develops dimensioned technical elevations (mm) for four luminaire models. Each lantern pairs a slim black metal structure with solid wood and a touch-dimming interface offering three warm lighting thresholds.",
      outcome: "A refined collection of four luminaires suited to domestic interiors and threshold galleries, staged along a cedar veranda amidst dark gravel, moss and warm ambient light.",
    },
  },
  {
    slug: "modular-design", id: "14", category: "Product", image: asset("new-portfolio-2026/conception-modulaire-hero.jpg"), pages: [], landscape: true, imageContain: true,
    evidence: [
      { src: asset("new-portfolio-2026/conception-modulaire-01.jpg"), label: "Système évolutif en bois local · chêne massif à congés rayonnés" },
    ],
    fr: {
      title: "Conception Modulaire",
      subtitle: "Design mobilier & modularité · Mobilier architectural évolutif",
      summary: "Un système de mobilier ouvert composé de cadres rayonnés en chêne massif local, reconfigurable en bibliothèque, assise basse ou cloison filtrante.",
      role: "Design mobilier · scénographie modulaire · circularité",
      location: "Paris, France",
      year: "2026",
      context: "Comment concevoir un mobilier architectural capable d’accompagner les changements d’échelle — de l’espace domestique à la scénographie d’exposition — sans devenir obsolète ?",
      approach: "Le système repose sur un module unique en chêne massif local à congés rayonnés. Par empilement libre, basculement ou juxtaposition, les cadres standardisés composent tour à tour banc, console, rayonnage ou cloison ajourée à l’échelle humaine.",
      outcome: "Une proposition minimaliste fondée sur la reconfiguration libre, la lisibilité constructive et la circularité du bois massif.",
    },
    en: {
      title: "Conception Modulaire",
      subtitle: "Furniture design & modularity · Evolving architectural furniture",
      summary: "An open furniture system composed of rounded local solid-oak frames that reconfigure freely into a bookshelf, low bench, console or filtering partition.",
      role: "Furniture design · modular scenography · circularity",
      location: "Paris, France",
      year: "2026",
      context: "How can architectural furniture adapt effortlessly across scales — from domestic interiors to exhibition scenography — without becoming obsolete?",
      approach: "Built around a single standardized frame in local solid oak with rounded inner fillets, the modules stack, tilt and align freely at human scale to form benches, consoles, shelving or light-filtering partitions.",
      outcome: "A restrained, durable furniture architecture rooted in free reconfiguration, tactile oak joinery and circular longevity.",
    },
  },
];

export const categories: Category[] = ["Spatial", "Critical", "Digital", "Graphic", "Product"];

const robinsonProject = projects.find((project) => project.slug === "robinson-algorithm");
if (robinsonProject) robinsonProject.pages = [11];
const robinsonIndex = projects.findIndex((project) => project.slug === "robinson-algorithm");
projects.splice(robinsonIndex + 1, 0, residualLandscapeProject);
const posterInsertionIndex = projects.findIndex((project) => project.slug === "cheng-yi");
projects.splice(posterInsertionIndex, 0, synesthesiePostersProject);
const elevatedProjectOrder = ["pavillon-france-wuhan", "spatial-narration", "jiangnan"];
const elevatedProjectSet = new Set(elevatedProjectOrder);
const elevatedProjects = projects.filter((project) => elevatedProjectSet.has(project.slug));
for (const project of elevatedProjects) projects.splice(projects.indexOf(project), 1);
const orderedElevatedProjects = elevatedProjectOrder.map((slug) => elevatedProjects.find((project) => project.slug === slug)).filter((project): project is Project => Boolean(project));
projects.splice(3, 0, ...orderedElevatedProjects);
projects.unshift(...portfolio2026Projects);
projects.forEach((project, index) => { project.id = String(index + 1).padStart(2, "0"); });
