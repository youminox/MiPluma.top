export const SITE_DOMAIN = "MiPluma.top";
export const SITE_NAME = "Mi Pluma";
export const SITE_URL = "https://mipluma.top";
export const SITE_TAGLINE =
  "Plumas Estilográficas, Bolígrafos Premium, Caligrafía y Buscador de Compatibilidad";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-28";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "estilograficas-iniciacion",
    name: "Plumas Estilográficas de Iniciación y Uso Diario",
    shortName: "Iniciación y Diario",
    icon: "✒️",
    badge: "Lamy Safari · Kaweco Sport · Pilot Metropolitan · Kakuno · Parker IM · Preppy",
    accent: "#c8101a",
    description:
      "Reseñas profundas, rankings y comparativas de plumas estilográficas fiables para empezar, tomar apuntes diarios y escribir sin fatiga, además de técnicas para zurdos y postura.",
    seoTitle: "Plumas Estilográficas para Principiantes y Uso Diario (Lamy, Pilot, Kaweco, Parker)",
    seoDescription:
      "Compara Lamy Safari, Kaweco Classic Sport, Pilot Metropolitan MR, Pilot Kakuno, Parker IM, Waterman Allure, Platinum Preppy y Hongdian Black Forest en Amazon.",
  },
  {
    id: "estilograficas-lujo-coleccion",
    name: "Estilográficas de Lujo, Émbolo y Plumín de Oro",
    shortName: "Lujo y Plumín de Oro",
    icon: "🖋️",
    badge: "Lamy 2000 · Pelikan Souverän · Pilot Custom 823 · Platinum #3776 · Montblanc · TWSBI",
    accent: "#7a4a00",
    description:
      "Análisis técnicos de estilográficas con plumín de oro de 14k, 18k y 21k, carga por émbolo o vacío y piezas de colección, junto a guías de autenticidad, materiales nobles y plumines especiales.",
    seoTitle: "Plumas Estilográficas de Lujo, Émbolo y Plumín de Oro (Montblanc, Pelikan, Pilot, Sailor)",
    seoDescription:
      "Analizamos Lamy 2000, Pelikan Souverän M400/M800, Pilot Custom 74 y 823, Vanishing Point, Platinum #3776 Century, Sailor Pro Gear, TWSBI Eco y Montblanc Meisterstück.",
  },
  {
    id: "boligrafos-rollerballs-premium",
    name: "Bolígrafos Premium, Rollerballs Ejecutivos y EDC",
    shortName: "Bolígrafos y Rollers",
    icon: "🖊️",
    badge: "Parker Jotter & Sonnet · Cross Century · Caran d'Ache 849 · Fisher Space · Rotring 600",
    accent: "#0a2a9c",
    description:
      "Comparativas de bolígrafos metálicos de prestigio, rollerballs líquidos para firma ejecutiva y herramientas EDC de titanio o latón, además de diferencias técnicas de viscosidad y tinta.",
    seoTitle: "Bolígrafos de Lujo, Rollerballs Ejecutivos y EDC Metálicos (Parker, Cross, Caran d'Ache)",
    seoDescription:
      "Compara Parker Jotter Acero y Sonnet, Cross Classic Century y Century II, Caran d'Ache 849, Fisher Space Pen Bullet, Rotring 600, Waterman Hémisphère y Montblanc.",
  },
  {
    id: "tintas-estilograficas",
    name: "Tintas y Tinteros para Pluma Estilográfica",
    shortName: "Tintas y Tinteros",
    icon: "🧪",
    badge: "Pilot Iroshizuku · Diamine · Pelikan 4001 & Edelstein · Waterman · J. Herbin · Carbon Black",
    accent: "#0a2a9c",
    description:
      "Análisis de tinteros clásicos, japoneses, pigmentados resistentes al agua, ferrogálicos y con brillo shimmer/sheen, junto a la química del pH, secado rápido y cuidado del alimentador.",
    seoTitle: "Tintas y Tinteros para Pluma Estilográfica (Iroshizuku, Diamine, Pelikan, Waterman)",
    seoDescription:
      "Guía de tintas Pilot Iroshizuku, Diamine Oxblood, Pelikan 4001, Waterman Serenity Blue, Platinum Carbon Black, J. Herbin y Rohrer & Klingner en Amazon.",
  },
  {
    id: "cartuchos-convertidores-recambios",
    name: "Cartuchos, Convertidores y Recambios Compatibles",
    shortName: "Recambios y Carga",
    icon: "🔄",
    badge: "Lamy Z28/Z27 · Pilot CON-40/CON-70N · Kaweco Mini · Parker G2 · Schmidt EasyFLOW 9000",
    accent: "#c8101a",
    description:
      "Matrices exactas de compatibilidad por marca y modelo, cartuchos estándar internacional frente a formatos propietarios, recambios ISO 12757-2 y recarga limpia con jeringuilla.",
    seoTitle: "Cartuchos, Convertidores y Recambios Compatibles para Plumas y Bolígrafos",
    seoDescription:
      "Encuentra el convertidor o cartucho exacto para Lamy, Pilot, Parker, Kaweco, Platinum, Sailor, Waterman y recambios Schmidt EasyFLOW 9000, Goliath y Fisher PR4.",
  },
  {
    id: "caligrafia-lettering",
    name: "Caligrafía, Plumillas de Inmersión y Lettering",
    shortName: "Caligrafía y Lettering",
    icon: "📜",
    badge: "Pilot Parallel · Lamy Joy · Sailor Fude · Speedball · Tombow Fudenosuke · Sellos de Lacre",
    accent: "#9e3315",
    description:
      "Guías de compra y aprendizaje paso a paso de caligrafía Copperplate, Itálica, Gótica, Spencerian, brush lettering moderno, plumas de cristal y arte epistolar con lacre.",
    seoTitle: "Plumas de Caligrafía, Plumillas, Brush Pens para Lettering y Guías Paso a Paso",
    seoDescription:
      "Compara Pilot Parallel Pen, Lamy Joy, Sailor Fude De Mannen, sets Speedball, Tombow Fudenosuke, Pentel Brush y aprende técnicas de caligrafía clásica y moderna.",
  },
  {
    id: "cuadernos-papel-estilografica",
    name: "Cuadernos y Papel Fountain Pen Friendly",
    shortName: "Cuadernos y Papel",
    icon: "📓",
    badge: "Rhodia 80/90g · Clairefontaine · Leuchtturm1917 120g · Midori MD · Tomoe River · Traveler's",
    accent: "#7a4a00",
    description:
      "Comparativas reales de papel europeo satinado y papel japonés de alto rendimiento sin traspaso ni ramificación, ciencia del encolado superficial y organización de Bullet Journal con pluma.",
    seoTitle: "Cuadernos y Papel Compatible con Pluma Estilográfica (Rhodia, Clairefontaine, Midori, Tomoe River)",
    seoDescription:
      "Descubre qué cuadernos no traspasan tinta: Rhodia Webnotebook y DotPad, Clairefontaine 90g, Leuchtturm1917 120g, Midori MD, Tomoe River y Traveler's Notebook.",
  },
  {
    id: "estuches-mantenimiento-accesorios",
    name: "Estuches, Vitrinas, Limpieza y Mantenimiento",
    shortName: "Estuches y Cuidado",
    icon: "🧰",
    badge: "Estuches Cuero Lamy & Kaco · Vitrinas Colección · Papel Secante · Peras y Ultrasonidos",
    accent: "#100d0c",
    description:
      "Estuches individuales de cuero, carpetas organizadoras para colecciones, cajas expositoras y kits de limpieza junto a guías definitivas de desatasco, ajuste de plumines y viajes en avión.",
    seoTitle: "Estuches para Plumas Estilográficas, Vitrinas y Guías de Limpieza y Mantenimiento",
    seoDescription:
      "Compara estuches de cuero, organizadores Kaco, cajas vitrina, tampones secantes J. Herbin y aprende a limpiar, desatascar y conservar tus estilográficas toda la vida.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
