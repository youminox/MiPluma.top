#!/usr/bin/env node
/**
 * Builds the 300-URL zero-cannibalization SEO plan for MiPluma.top:
 * - 160 transactional (14 top-ranking, 76 single-product, 34 product-type, 16 brand, 20 vs-comparison)
 * - 140 informational (Google Trends & Spanish search intent, 0 overlap, 0 images)
 * - Exactly 20 requiresImage: true (all Day-1 indexed transactional flagship articles)
 * - Exactly 60 Day-1 indexed (20%, 7-8 active articles per cluster)
 * - Exactly 240 vault articles (80%) scheduled Round-Robin at 2/day (1 TX + 1 INFO from distinct clusters)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PLAN = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-28";

const VISUAL_20 = new Map([
  ["mejores-plumas-estilograficas-calidad-precio", "Editorial flat-lay of three distinct fountain pens (matte resin, brushed aluminum, and clear demonstrator) resting beside an open cream notebook and a glass ink bottle on warm oak wood"],
  ["mejores-plumas-estilograficas-principiantes", "Clean daylight close-up of ergonomic beginner fountain pens in crimson, matte charcoal, and sage green alongside a brass ink nib and ruled cream notebook on birch desk"],
  ["lamy-safari", "Macro editorial photograph of a matte charcoal triangular-grip ABS fountain pen with brushed steel wire clip and polished steel nib resting on cream laid writing paper"],
  ["kaweco-classic-sport", "Compact octagonal pocket fountain pen in deep burgundy and gold trim lying uncapped next to a pocket stitched notebook and tiny ink cartridge on warm sandstone surface"],
  ["pilot-metropolitan-mr", "Sleek brushed-brass metallic cigar-shaped fountain pen with fine Japanese steel nib resting beside a dark cobalt glass inkwell on dark walnut tabletop"],
  ["lamy-safari-vs-kaweco-sport", "Side-by-side editorial comparison shot of a full-size angular matte fountain pen next to a compact octagonal pocket fountain pen on warm linen desk blotter"],
  ["mejores-plumas-estilograficas-lujo", "Luxury fountain pen showcase featuring black precious-resin cigar pens with two-tone 14k gold nibs and gold cap bands arranged on velvet-lined walnut tray"],
  ["twsbi-eco", "Translucent clear piston-filler demonstrator fountain pen filled with glowing deep cobalt blue ink lying diagonally on bright white satin paper with soft natural window shadows"],
  ["lamy-2000", "Minimalist Bauhaus brushed matte black fiberglass fountain pen with hooded rhodium-plated gold nib resting on raw concrete and warm oak architectural desk"],
  ["pelikan-souveran-m800", "Classic striped emerald-and-black piston fountain pen with large two-tone 18k gold nib next to a cut-glass crystal inkwell on dark mahogany writing desk"],
  ["montblanc-meisterstuck-146-legrand", "Iconic glossy black resin piston fountain pen with golden triple cap rings and large handcrafted gold nib resting beside a cream envelope and crimson wax seal"],
  ["pilot-custom-823-vs-pelikan-m800", "Two flagship executive fountain pens—an amber translucent vacuum-filler pen and a green-striped piston pen—positioned face-to-face on rich saddle-brown leather desk mat"],
  ["mejores-boligrafos-lujo-regalo", "Curated arrangement of brushed stainless steel, lacquered navy, and hexagonal aluminum executive ballpoint pens inside an open dark leather gift presentation box"],
  ["mejores-rollerballs-ejecutivos", "Executive capped metallic rollerball pens in matte gunmetal and silver lacquer positioned next to a hardcover black business planner on warm walnut office desk"],
  ["mejores-tintas-pluma-estilografica", "Collection of four faceted crystal glass fountain pen ink bottles glowing in cobalt blue, oxblood crimson, forest green, and sepia amber backlit by soft morning sunlight"],
  ["mejores-cartuchos-convertidores-pluma-estilografica", "Precision technical flat-lay of crystal-clear piston ink converters, short and long colored ink cartridges, and a blunt glass syringe arranged neatly on light linen surface"],
  ["mejores-sets-plumas-caligrafia", "Traditional calligraphy workspace featuring wide parallel-plate calligraphy pens, wooden oblique dip pen holder, brass nibs, and glass ink jar over angled guideline sheets"],
  ["mejores-rotuladores-lettering-brush-pen", "Modern hand-lettering studio flat-lay of flexible black and jewel-toned brush pens fanning across textured cream watercolor sketchbook with graceful ink swatches"],
  ["mejores-cuadernos-papel-pluma-estilografica", "Stack of Smyth-sewn cream fountain-pen-friendly notebooks in dot-grid and plain Japanese ivory paper opened flat at 180 degrees beside a gold-nib fountain pen"],
  ["mejores-estuches-cuero-plumas-estilograficas", "Hand-stitched cognac brown full-grain leather pen roll and structured zippered pen case holding four fine fountain pens on warm aged oak tabletop"],
]);

// ============================================================================
// 160 TRANSACTIONAL ARTICLES: 14 top-ranking, 76 single-product, 34 product-type, 16 brand, 20 vs-comparison
// ============================================================================
const TX_RAW = [
  // --- 14 TOP-RANKING ---
  ["top-ranking", "estilograficas-iniciacion", "mejores-plumas-estilograficas-calidad-precio", "mejores plumas estilograficas calidad precio", "Mejores Plumas Estilográficas Calidad-Precio en Amazon", ["Lamy Safari", "Pilot Metropolitan MR", "Kaweco Classic Sport", "TWSBI Eco", "Parker IM", "Platinum Plaisir"]],
  ["top-ranking", "estilograficas-iniciacion", "mejores-plumas-estilograficas-principiantes", "mejores plumas estilograficas para principiantes", "Mejores Plumas Estilográficas para Principiantes: Top Real", ["Lamy Safari", "Pilot Kakuno", "Platinum Preppy", "Kaweco Perkeo", "Waterman Allure"]],
  ["top-ranking", "estilograficas-lujo-coleccion", "mejores-plumas-estilograficas-lujo", "mejores plumas estilograficas de lujo", "Mejores Plumas Estilográficas de Lujo y Alta Gama", ["Montblanc Meisterstück 146", "Pelikan Souverän M800", "Pilot Custom 823", "Lamy 2000", "Sailor Pro Gear"]],
  ["top-ranking", "estilograficas-lujo-coleccion", "mejores-plumas-estilograficas-japonesas", "mejores plumas estilograficas japonesas", "Mejores Plumas Estilográficas Japonesas en Amazon", ["Pilot Custom 74", "Platinum #3776 Century", "Sailor 1911 Standard", "Pilot Vanishing Point", "Pilot E95s"]],
  ["top-ranking", "estilograficas-iniciacion", "mejores-plumas-estilograficas-chinas", "mejores plumas estilograficas chinas calidad precio", "Mejores Plumas Estilográficas Chinas Calidad-Precio", ["Hongdian Black Forest", "Jinhao 82", "Jinhao 9019 Dadao", "Asvine V126", "Majohn A1"]],
  ["top-ranking", "boligrafos-rollerballs-premium", "mejores-boligrafos-lujo-regalo", "mejores boligrafos de lujo para regalar", "Mejores Bolígrafos de Lujo y Ejecutivos para Regalar", ["Parker Sonnet Bolígrafo", "Cross Classic Century", "Caran d'Ache 849", "Waterman Hémisphère", "Montblanc Meisterstück Classique"]],
  ["top-ranking", "boligrafos-rollerballs-premium", "mejores-rollerballs-ejecutivos", "mejores rollerballs ejecutivos", "Mejores Rollerballs Ejecutivos Recargables en Amazon", ["Parker IM Rollerball", "Waterman Expert Rollerball", "Lamy 2000 Rollerball", "Cross Century II Rollerball", "Kaweco Brass Sport Rollerball"]],
  ["top-ranking", "tintas-estilograficas", "mejores-tintas-pluma-estilografica", "mejores tintas para pluma estilografica", "Mejores Tintas para Pluma Estilográfica: Ranking Tinteros", ["Pilot Iroshizuku", "Diamine", "Waterman Serenity Blue", "Pelikan 4001", "J. Herbin", "Platinum Carbon Black"]],
  ["top-ranking", "cartuchos-convertidores-recambios", "mejores-cartuchos-convertidores-pluma-estilografica", "mejores cartuchos y convertidores pluma estilografica", "Mejores Cartuchos y Convertidores para Estilográfica", ["Lamy Z28", "Pilot CON-70N", "Kaweco Mini Converter", "Schmidt K5", "Parker Deluxe", "Pelikan 4001 GTP/5"]],
  ["top-ranking", "cartuchos-convertidores-recambios", "mejores-recambios-boligrafos-premium", "mejores recambios para boligrafos de lujo", "Mejores Recambios para Bolígrafos Premium y Formato G2", ["Schmidt EasyFLOW 9000", "Uni Jetstream SXR-600", "Parker Quinkflow", "Fisher Space Pen PR4", "Caran d'Ache Goliath"]],
  ["top-ranking", "caligrafia-lettering", "mejores-sets-plumas-caligrafia", "mejores plumas y sets de caligrafia", "Mejores Plumas y Sets de Caligrafía Profesional en Amazon", ["Pilot Parallel Pen", "Lamy Joy", "Speedball Calligraphy Set", "Kaweco Calligraphy Set", "Brause Steno 361"]],
  ["top-ranking", "caligrafia-lettering", "mejores-rotuladores-lettering-brush-pen", "mejores rotuladores lettering brush pen", "Mejores Rotuladores Brush Pen para Lettering y Caligrafía", ["Tombow Fudenosuke", "Tombow Dual Brush", "Pentel Sign Pen Brush", "Pentel Pocket Brush", "Sakura Pigma Brush"]],
  ["top-ranking", "cuadernos-papel-estilografica", "mejores-cuadernos-papel-pluma-estilografica", "mejores cuadernos para pluma estilografica", "Mejores Cuadernos y Papel para Pluma Estilográfica", ["Rhodia Webnotebook", "Clairefontaine 90g", "Midori MD A5", "Tomoe River 68g", "Leuchtturm1917 120g"]],
  ["top-ranking", "estuches-mantenimiento-accesorios", "mejores-estuches-cuero-plumas-estilograficas", "mejores estuches para plumas estilograficas", "Mejores Estuches de Cuero y Fundas para Estilográficas", ["Estuche Cuero Lamy", "Kaco 20 Plumas", "Girologio 3 Plumas", "Aston Leather", "Caja Vitrina Madera 24 Plumas"]],

  // --- 76 SINGLE-PRODUCT ---
  // Cluster 1: Iniciación & Diario (23 models)
  ["single-product", "estilograficas-iniciacion", "lamy-safari", "lamy safari opiniones analisis", "Lamy Safari: Análisis, Opiniones, Plumines y Pros/Contras", ["Lamy Safari", "Lamy Al-Star", "Kaweco Classic Sport", "Pilot Metropolitan"]],
  ["single-product", "estilograficas-iniciacion", "lamy-al-star", "lamy al star analisis opiniones", "Lamy Al-Star: Análisis Técnico, Aluminio vs Safari y Opiniones", ["Lamy Al-Star", "Lamy Safari", "Lamy Lx"]],
  ["single-product", "estilograficas-iniciacion", "lamy-vista", "lamy vista pluma estilografica", "Lamy Vista Demostradora: Análisis, Compatibilidad Z28 y Opiniones", ["Lamy Vista", "TWSBI Eco", "Lamy Safari"]],
  ["single-product", "estilograficas-iniciacion", "lamy-nexx", "lamy nexx pluma estilografica", "Lamy Nexx: Análisis de la Estilográfica Ergonómica con Agarre Blando", ["Lamy Nexx", "Lamy Safari", "Pelikan Twist"]],
  ["single-product", "estilograficas-iniciacion", "kaweco-classic-sport", "kaweco classic sport opiniones", "Kaweco Classic Sport: Análisis Completo, Cartuchos y Opiniones", ["Kaweco Classic Sport", "Kaweco AL Sport", "Lamy Safari"]],
  ["single-product", "estilograficas-iniciacion", "kaweco-perkeo", "kaweco perkeo analisis opiniones", "Kaweco Perkeo: Análisis de la Pluma Escolar y de Iniciación", ["Kaweco Perkeo", "Kaweco Classic Sport", "Pilot Kakuno"]],
  ["single-product", "estilograficas-iniciacion", "pilot-metropolitan-mr", "pilot metropolitan mr analisis", "Pilot Metropolitan (MR): Análisis, Versión Europea vs USA y Opiniones", ["Pilot Metropolitan MR", "Lamy Safari", "Pilot Prera"]],
  ["single-product", "estilograficas-iniciacion", "pilot-kakuno", "pilot kakuno opiniones analisis", "Pilot Kakuno: Análisis del Plumín Japonés más Suave para Empezar", ["Pilot Kakuno", "Platinum Preppy", "Lamy Safari"]],
  ["single-product", "estilograficas-iniciacion", "pilot-explorer", "pilot explorer pluma estilografica", "Pilot Explorer (Lightive): Análisis con Convertidor CON-70N", ["Pilot Explorer", "Pilot Metropolitan", "Pilot Kakuno"]],
  ["single-product", "estilograficas-iniciacion", "pilot-prera", "pilot prera analisis opiniones", "Pilot Prera: Análisis del Capuchón con Cierre de Precisión", ["Pilot Prera", "Pilot Metropolitan", "Kaweco Classic Sport"]],
  ["single-product", "estilograficas-iniciacion", "parker-jotter-estilografica", "parker jotter pluma estilografica", "Parker Jotter Estilográfica: Análisis, Cartuchos Quink y Opiniones", ["Parker Jotter Estilográfica", "Parker IM", "Waterman Allure"]],
  ["single-product", "estilograficas-iniciacion", "parker-im", "parker im pluma estilografica opiniones", "Parker IM Estilográfica: Análisis para Oficina, Regalo y Uso Diario", ["Parker IM", "Parker Jotter", "Waterman Hémisphère"]],
  ["single-product", "estilograficas-iniciacion", "parker-vector-xl", "parker vector xl pluma", "Parker Vector XL: Análisis de la Clásica Renovada con Ventana", ["Parker Vector XL", "Parker Jotter", "Lamy Safari"]],
  ["single-product", "estilograficas-iniciacion", "waterman-allure", "waterman allure pluma opiniones", "Waterman Allure: Análisis de la Estilográfica Francesa Económica", ["Waterman Allure", "Parker IM", "Waterman Hémisphère"]],
  ["single-product", "estilograficas-iniciacion", "pelikan-twist", "pelikan twist opiniones", "Pelikan Twist: Análisis de Ergonomía para Estudiantes y Zurdos", ["Pelikan Twist", "Lamy Nexx", "Kaweco Perkeo"]],
  ["single-product", "estilograficas-iniciacion", "pelikan-jazz", "pelikan jazz pluma estilografica", "Pelikan Jazz Elegance: Análisis de la Pluma Metálica Económica", ["Pelikan Jazz", "Waterman Allure", "Parker Jotter"]],
  ["single-product", "estilograficas-iniciacion", "platinum-preppy", "platinum preppy analisis opiniones", "Platinum Preppy: Análisis del Sello Slip & Seal que Nunca se Seca", ["Platinum Preppy", "Pilot Kakuno", "Platinum Plaisir"]],
  ["single-product", "estilograficas-iniciacion", "platinum-plaisir", "platinum plaisir analisis", "Platinum Plaisir: Análisis de Cuerpo de Aluminio y Plumín Japonés", ["Platinum Plaisir", "Platinum Preppy", "Pilot Metropolitan"]],
  ["single-product", "estilograficas-iniciacion", "sailor-compass-1911", "sailor compass 1911 opiniones", "Sailor Compass 1911 (Profit Jr.): Análisis y Feedback Japonés", ["Sailor Compass 1911", "Pilot Kakuno", "Platinum Plaisir"]],
  ["single-product", "estilograficas-iniciacion", "faber-castell-hexo", "faber castell hexo pluma", "Faber-Castell Hexo: Análisis del Aluminio Hexagonal y Plumín Suave", ["Faber-Castell Hexo", "Lamy Al-Star", "Faber-Castell Grip"]],
  ["single-product", "estilograficas-iniciacion", "hongdian-black-forest", "hongdian black forest opiniones", "Hongdian Black Forest (1850): Análisis, Cartuchos 3.4 mm y Opiniones", ["Hongdian Black Forest", "Lamy Safari", "Jinhao X750"]],
  ["single-product", "estilograficas-iniciacion", "jinhao-x750", "jinhao x750 analisis opiniones", "Jinhao X750: Análisis de la Pluma Metálica con Plumín #6", ["Jinhao X750", "Hongdian Black Forest", "Jinhao 9019 Dadao"]],
  ["single-product", "estilograficas-iniciacion", "jinhao-9019-dadao", "jinhao 9019 dadao analisis", "Jinhao 9019 Dadao: Análisis del Plumín #8 Gigante y Gran Convertidor", ["Jinhao 9019 Dadao", "Jinhao X750", "Asvine V126"]],

  // Cluster 2: Lujo, Émbolo & Oro (26 models)
  ["single-product", "estilograficas-lujo-coleccion", "lamy-2000", "lamy 2000 analisis opiniones", "Lamy 2000: Análisis Completo del Icono Bauhaus con Oro 14k", ["Lamy 2000", "Pilot Vanishing Point", "Pelikan M200"]],
  ["single-product", "estilograficas-lujo-coleccion", "lamy-studio", "lamy studio pluma opiniones", "Lamy Studio: Análisis del Clip Hélice, Convertidor Z27 y Opiniones", ["Lamy Studio", "Lamy Al-Star", "Waterman Hémisphère"]],
  ["single-product", "estilograficas-lujo-coleccion", "kaweco-al-sport", "kaweco al sport analisis", "Kaweco AL Sport: Análisis de la Pluma de Bolsillo en Aluminio CNC", ["Kaweco AL Sport", "Kaweco Classic Sport", "Kaweco Brass Sport"]],
  ["single-product", "estilograficas-lujo-coleccion", "kaweco-brass-sport", "kaweco brass sport patina opiniones", "Kaweco Brass Sport: Análisis de Latón Macizo, Peso y Pátina Real", ["Kaweco Brass Sport", "Kaweco AL Sport", "Kaweco Liliput"]],
  ["single-product", "estilograficas-lujo-coleccion", "kaweco-student", "kaweco student opiniones", "Kaweco Student: Análisis Retro de Resina Acrílica y Convertidor K5", ["Kaweco Student", "Lamy Studio", "Pelikan M200"]],
  ["single-product", "estilograficas-lujo-coleccion", "kaweco-liliput", "kaweco liliput analisis", "Kaweco Liliput: Análisis de la Estilográfica Metálica Ultracompacta", ["Kaweco Liliput", "Kaweco Brass Sport", "Pilot E95s"]],
  ["single-product", "estilograficas-lujo-coleccion", "twsbi-eco", "twsbi eco analisis opiniones", "TWSBI Eco: Análisis de la Demostradora de Émbolo Superventas", ["TWSBI Eco", "TWSBI Diamond 580ALR", "Lamy Vista"]],
  ["single-product", "estilograficas-lujo-coleccion", "twsbi-diamond-580alr", "twsbi diamond 580 alr analisis", "TWSBI Diamond 580ALR: Análisis de Cuerpo Facetado y Agarre de Aluminio", ["TWSBI Diamond 580ALR", "TWSBI Eco", "TWSBI Vac700R"]],
  ["single-product", "estilograficas-lujo-coleccion", "twsbi-vac700r", "twsbi vac700r opiniones", "TWSBI Vac700R: Análisis de Carga por Vacío para Viajes en Avión", ["TWSBI Vac700R", "Pilot Custom 823", "Asvine V126"]],
  ["single-product", "estilograficas-lujo-coleccion", "pilot-vanishing-point", "pilot vanishing point capless opiniones", "Pilot Vanishing Point (Capless): Análisis de la Pluma Retráctil 18k", ["Pilot Vanishing Point", "Lamy 2000", "Majohn A1"]],
  ["single-product", "estilograficas-lujo-coleccion", "pilot-custom-74", "pilot custom 74 analisis", "Pilot Custom 74: Análisis del Primer Plumín de Oro 14k Japonés", ["Pilot Custom 74", "Platinum #3776 Century", "Sailor 1911 Standard"]],
  ["single-product", "estilograficas-lujo-coleccion", "pilot-custom-823", "pilot custom 823 opiniones analisis", "Pilot Custom 823: Análisis de la Reina de Carga por Vacío y Oro #15", ["Pilot Custom 823", "Pelikan Souverän M800", "Montblanc 146"]],
  ["single-product", "estilograficas-lujo-coleccion", "pilot-e95s", "pilot e95s elite 95s analisis", "Pilot E95s (Elite 95S): Análisis de la Pluma de Bolsillo con Oro 14k", ["Pilot E95s", "Kaweco Brass Sport", "Pilot Custom 74"]],
  ["single-product", "estilograficas-lujo-coleccion", "platinum-3776-century", "platinum 3776 century analisis", "Platinum #3776 Century: Análisis de Oro 14k y Cierre Slip & Seal", ["Platinum #3776 Century", "Pilot Custom 74", "Sailor 1911 Standard"]],
  ["single-product", "estilograficas-lujo-coleccion", "sailor-1911-standard", "sailor 1911 standard opiniones", "Sailor 1911 Standard: Análisis del Plumín de Oro 14k y su Feedback", ["Sailor 1911 Standard", "Platinum #3776 Century", "Sailor Pro Gear"]],
  ["single-product", "estilograficas-lujo-coleccion", "sailor-pro-gear", "sailor professional gear analisis", "Sailor Professional Gear (Pro Gear): Análisis del Plumín de Oro 21k", ["Sailor Pro Gear", "Pilot Custom 823", "Pelikan Souverän M600"]],
  ["single-product", "estilograficas-lujo-coleccion", "pelikan-classic-m200", "pelikan m200 analisis opiniones", "Pelikan Classic M200: Análisis de la Clásica Alemana de Émbolo", ["Pelikan Classic M200", "Pelikan Souverän M400", "TWSBI Diamond 580ALR"]],
  ["single-product", "estilograficas-lujo-coleccion", "pelikan-souveran-m400", "pelikan souveran m400 analisis", "Pelikan Souverän M400: Análisis de Rayas Stresemann y Oro 14k", ["Pelikan Souverän M400", "Pelikan Classic M200", "Pelikan Souverän M600"]],
  ["single-product", "estilograficas-lujo-coleccion", "pelikan-souveran-m600", "pelikan souveran m600 opiniones", "Pelikan Souverän M600: El Tamaño Intermedio Perfecto de Alta Gama", ["Pelikan Souverän M600", "Pelikan Souverän M800", "Pelikan Souverän M400"]],
  ["single-product", "estilograficas-lujo-coleccion", "pelikan-souveran-m800", "pelikan souveran m800 analisis", "Pelikan Souverän M800: Análisis del Émbolo de Latón y Oro 18k", ["Pelikan Souverän M800", "Montblanc Meisterstück 146", "Pilot Custom 823"]],
  ["single-product", "estilograficas-lujo-coleccion", "parker-sonnet", "parker sonnet pluma estilografica", "Parker Sonnet Estilográfica: Análisis Clásico para Firma y Regalo", ["Parker Sonnet", "Waterman Hémisphère", "Parker 51"]],
  ["single-product", "estilograficas-lujo-coleccion", "parker-51", "parker 51 moderna analisis", "Parker 51 (Reedición Moderna): Análisis del Plumín Carenado", ["Parker 51", "Parker Sonnet", "Lamy 2000"]],
  ["single-product", "estilograficas-lujo-coleccion", "waterman-hemisphere", "waterman hemisphere analisis", "Waterman Hémisphère: Análisis del Perfil Esbelto para Escritura Diaria", ["Waterman Hémisphère", "Parker Sonnet", "Waterman Expert"]],
  ["single-product", "estilograficas-lujo-coleccion", "waterman-expert", "waterman expert opiniones", "Waterman Expert: Análisis de Cuerpo Ancho y Presencia Ejecutiva", ["Waterman Expert", "Waterman Hémisphère", "Parker IM"]],
  ["single-product", "estilograficas-lujo-coleccion", "waterman-carene", "waterman carene pluma analisis", "Waterman Carène: Análisis del Plumín Incrustado de Oro 18k", ["Waterman Carène", "Pilot E95s", "Parker Sonnet"]],
  ["single-product", "estilograficas-lujo-coleccion", "montblanc-meisterstuck-146-legrand", "montblanc meisterstuck 146 legrand analisis", "Montblanc Meisterstück 146 LeGrand: Análisis, Peso y Autenticidad", ["Montblanc Meisterstück 146", "Pelikan Souverän M800", "Montblanc 145"]],

  // Cluster 2 & 3 extra flagship + Ballpoints/Rollerballs (10 models)
  ["single-product", "estilograficas-lujo-coleccion", "montblanc-meisterstuck-145", "montblanc meisterstuck 145 classique", "Montblanc Meisterstück 145 Classique: Cartuchos, Convertidor y Oro 14k", ["Montblanc Meisterstück 145", "Montblanc 146", "Pelikan M400"]],
  ["single-product", "estilograficas-lujo-coleccion", "faber-castell-ambition", "faber castell ambition madera opiniones", "Faber-Castell Ambition (Madera de Peral y Coco): Análisis Completo", ["Faber-Castell Ambition", "Faber-Castell Hexo", "Lamy Studio"]],
  ["single-product", "estilograficas-lujo-coleccion", "diplomat-aero", "diplomat aero analisis opiniones", "Diplomat Aero: Análisis del Aluminio Acanalado y Cierre Magnético", ["Diplomat Aero", "Lamy 2000", "Faber-Castell E-Motion"]],
  ["single-product", "estilograficas-lujo-coleccion", "majohn-a1", "majohn a1 pluma retractil opiniones", "Majohn A1 Retráctil: Análisis de la Alternativa Económica a la Capless", ["Majohn A1", "Pilot Vanishing Point", "Platinum Curidas"]],
  ["single-product", "boligrafos-rollerballs-premium", "parker-jotter-boligrafo", "parker jotter boligrafo acero opiniones", "Parker Jotter Acero y Jotter XL: Análisis del Clic más Icónico", ["Parker Jotter Acero", "Parker Jotter XL", "Caran d'Ache 849"]],
  ["single-product", "boligrafos-rollerballs-premium", "cross-classic-century", "cross classic century boligrafo", "Cross Classic Century: Análisis del Bolígrafo Esbelto de Firma", ["Cross Classic Century", "Cross Century II", "Parker Jotter"]],
  ["single-product", "boligrafos-rollerballs-premium", "cross-century-ii", "cross century ii analisis", "Cross Century II: Análisis en Bolígrafo, Rollerball y Estilográfica", ["Cross Century II", "Cross Classic Century", "Parker Sonnet"]],
  ["single-product", "boligrafos-rollerballs-premium", "caran-dache-849", "caran d ache 849 opiniones", "Caran d'Ache 849: Análisis del Aluminio Hexagonal y Recambio Goliath", ["Caran d'Ache 849", "Rotring 600", "Parker Jotter"]],
  ["single-product", "boligrafos-rollerballs-premium", "fisher-space-pen-bullet-400", "fisher space pen bullet 400 opiniones", "Fisher Space Pen Bullet 400: Análisis del Bolígrafo Presurizado NASA", ["Fisher Space Pen Bullet 400", "Kaweco Brass Sport", "Rotring 600"]],
  ["single-product", "boligrafos-rollerballs-premium", "rotring-600-boligrafo", "rotring 600 boligrafo analisis", "Rotring 600 Bolígrafo: Análisis de Latón Moleteado y Mejores Recambios G2", ["Rotring 600 Bolígrafo", "Caran d'Ache 849", "Parker Jotter XL"]],
  ["single-product", "boligrafos-rollerballs-premium", "montblanc-starwalker", "montblanc starwalker boligrafo fineliner", "Montblanc StarWalker: Análisis de Cúpula Flotante y Recambios Compatibles", ["Montblanc StarWalker", "Montblanc Meisterstück Bolígrafo", "Waterman Expert"]],
  ["single-product", "boligrafos-rollerballs-premium", "lamy-pico", "lamy pico boligrafo bolsillo", "Lamy Pico: Análisis del Bolígrafo Telescópico de Bolsillo y Recambio M22", ["Lamy Pico", "Fisher Space Pen Bullet", "Kaweco Sport"]],

  // Clusters 4, 5, 6, 7, 8 Single Products (15 models) -> 23 + 26 + 12 + 15 = 76 single-product exact!
  ["single-product", "tintas-estilograficas", "pilot-iroshizuku-kon-peki", "pilot iroshizuku kon peki analisis", "Pilot Iroshizuku Kon-peki y Gama 50 ml: Análisis de Flujo y Sheen", ["Pilot Iroshizuku Kon-peki", "Waterman Serenity Blue", "Diamine Majestic Blue"]],
  ["single-product", "tintas-estilograficas", "diamine-oxblood", "diamine oxblood writers blood analisis", "Diamine Oxblood y Writer's Blood: Análisis de Tintas Rojas Oscuras", ["Diamine Oxblood", "Diamine Writer's Blood", "J. Herbin Rouge Grenat"]],
  ["single-product", "tintas-estilograficas", "pelikan-4001-tintero", "pelikan 4001 tintero opiniones", "Pelikan 4001 (62.5 ml): Análisis de la Tinta Clásica de Flujo Controlado", ["Pelikan 4001", "Waterman Serenity Blue", "Parker Quink"]],
  ["single-product", "tintas-estilograficas", "waterman-serenity-blue", "waterman serenity blue analisis", "Waterman Serenity Blue: Por Qué es la Tinta más Segura para Cualquier Pluma", ["Waterman Serenity Blue", "Pelikan 4001 Royal Blue", "Pilot Iroshizuku Kon-peki"]],
  ["single-product", "tintas-estilograficas", "platinum-carbon-black", "platinum carbon black resistente al agua", "Platinum Carbon Black: Análisis de la Tinta Pigmentada Impermeable", ["Platinum Carbon Black", "Sailor Kiwaguro", "De Atramentis Document Black"]],
  ["single-product", "tintas-estilograficas", "j-herbin-emeraude-de-chivor", "j herbin emeraude de chivor 1670", "J. Herbin Émeraude de Chivor 1670: Análisis de Sheen y Shimmer Dorado", ["J. Herbin Émeraude de Chivor", "Diamine Shimmertastic", "Pilot Iroshizuku Ku-jaku"]],
  ["single-product", "cartuchos-convertidores-recambios", "convertidor-lamy-z28", "convertidor lamy z28 z27 diferencia", "Convertidor Lamy Z28 (y Z27): Compatibilidad Exacta y Cómo Montarlo", ["Lamy Z28", "Lamy Z27", "Lamy T10"]],
  ["single-product", "cartuchos-convertidores-recambios", "convertidor-pilot-con-70n", "convertidor pilot con 70n vs con 40", "Convertidor Pilot CON-70N vs CON-40: Capacidad y en Qué Plumas Cabe", ["Pilot CON-70N", "Pilot CON-40", "Pilot IC-50"]],
  ["single-product", "cartuchos-convertidores-recambios", "recambio-schmidt-easyflow-9000", "recambio schmidt easyflow 9000 opiniones", "Schmidt EasyFLOW 9000M: Análisis del Mejor Recambio Híbrido Parker G2", ["Schmidt EasyFLOW 9000", "Parker Quinkflow", "Uni Jetstream SXR-600"]],
  ["single-product", "caligrafia-lettering", "pilot-parallel-pen", "pilot parallel pen opiniones medidas", "Pilot Parallel Pen: Análisis de Medidas (1.5 a 6.0 mm) y Degradados", ["Pilot Parallel Pen", "Lamy Joy", "Speedball C-Series"]],
  ["single-product", "caligrafia-lettering", "lamy-joy-caligrafia", "lamy joy caligrafia opiniones", "Lamy Joy: Análisis del Set de Caligrafía Itálica 1.1, 1.5 y 1.9 mm", ["Lamy Joy", "Pilot Parallel Pen", "Kaweco Calligraphy"]],
  ["single-product", "caligrafia-lettering", "sailor-fude-de-mannen", "sailor fude de mannen 40 55 grados", "Sailor Fude De Mannen (40° vs 55°): Análisis para Dibujo y Caligrafía", ["Sailor Fude De Mannen", "Pilot Parallel Pen", "Hongdian Fude"]],
  ["single-product", "caligrafia-lettering", "tombow-fudenosuke", "tombow fudenosuke punta dura blanda", "Tombow Fudenosuke (Punta Dura vs Blanda): Análisis para Brush Lettering", ["Tombow Fudenosuke", "Pentel Sign Pen Brush", "Tombow Dual Brush"]],
  ["single-product", "cuadernos-papel-estilografica", "rhodia-webnotebook-a5", "rhodia webnotebook 90g opiniones", "Rhodia Webnotebook A5 (Papel Clairefontaine 90g): Análisis sin Traspaso", ["Rhodia Webnotebook", "Leuchtturm1917 120g", "Midori MD A5"]],
  ["single-product", "cuadernos-papel-estilografica", "midori-md-notebook-a5", "midori md notebook a5 analisis", "Midori MD Notebook A5: Análisis del Papel Japonés Minimalista para Pluma", ["Midori MD A5", "Tomoe River", "Rhodia Webnotebook"]],

  // --- 34 PRODUCT-TYPE ---
  ["product-type", "estilograficas-iniciacion", "plumas-estilograficas-para-zurdos", "plumas estilograficas para zurdos", "Mejores Plumas Estilográficas para Zurdos (Secado Rápido y Agarre)", ["Lamy Safari LH", "Pelikan Pelikano Zurdos", "Pilot Kakuno F", "TWSBI Eco EF"]],
  ["product-type", "estilograficas-iniciacion", "plumas-estilograficas-bolsillo-edc", "plumas estilograficas de bolsillo edc", "Mejores Plumas Estilográficas de Bolsillo (Pocket Pens EDC)", ["Kaweco Classic Sport", "Kaweco Brass Sport", "Kaweco Liliput", "Pilot E95s", "Hongdian M2"]],
  ["product-type", "estilograficas-iniciacion", "plumas-estilograficas-escolares-ninos", "plumas estilograficas escolares ninos", "Mejores Plumas Estilográficas Escolares Ergonómicas para Niños", ["Lamy ABC", "Pelikan Twist", "Pelikan Pelikano", "Pilot Kakuno", "Kaweco Perkeo"]],
  ["product-type", "estilograficas-iniciacion", "plumas-estilograficas-baratas-menos-20-euros", "plumas estilograficas buenas por menos de 20 euros", "Mejores Plumas Estilográficas por Menos de 20 €/$ en Amazon", ["Platinum Preppy", "Pilot Kakuno", "Kaweco Perkeo", "Hongdian Black Forest", "Jinhao 82"]],
  ["product-type", "estilograficas-iniciacion", "plumas-estilograficas-dibujo-urban-sketching", "plumas estilograficas para dibujar urban sketching", "Mejores Plumas Estilográficas para Dibujo y Urban Sketching", ["Platinum Carbon Desk Pen", "Sailor Fude De Mannen", "Lamy Safari EF", "TWSBI Eco EF", "Platinum Preppy 02"]],
  ["product-type", "estilograficas-lujo-coleccion", "plumas-estilograficas-demostradoras-transparentes", "plumas estilograficas demostradoras transparentes", "Mejores Plumas Estilográficas Demostradoras Transparentes", ["TWSBI Eco", "TWSBI Diamond 580", "Lamy Vista", "Pilot Custom Heritage 92", "Asvine V126"]],
  ["product-type", "estilograficas-lujo-coleccion", "plumas-estilograficas-embolo", "plumas estilograficas de carga por embolo", "Mejores Plumas Estilográficas de Carga por Émbolo (Piston Filler)", ["TWSBI Eco", "Pelikan Classic M200", "Lamy 2000", "Pelikan Souverän M800", "Asvine P20"]],
  ["product-type", "estilograficas-lujo-coleccion", "plumas-estilograficas-carga-vacio", "plumas estilograficas carga por vacio", "Mejores Plumas Estilográficas de Carga por Vacío (Vacuum Filler)", ["Pilot Custom 823", "TWSBI Vac700R", "Asvine V126", "Asvine V200", "Opus 88"]],
  ["product-type", "estilograficas-lujo-coleccion", "plumas-estilograficas-retractiles", "plumas estilograficas retractiles sin capuchon", "Mejores Plumas Estilográficas Retráctiles Sin Capuchón", ["Pilot Vanishing Point", "Pilot Decimo", "Platinum Curidas", "Majohn A1", "Lamy Dialog CC"]],
  ["product-type", "estilograficas-lujo-coleccion", "plumas-estilograficas-plumin-oro-14k", "plumas estilograficas plumin oro 14k economicas", "Mejores Plumas Estilográficas con Plumín de Oro 14k Calidad-Precio", ["Pilot Custom 74", "Pilot E95s", "Platinum #3776 Century", "Sailor 1911 Standard", "Lamy 2000"]],
  ["product-type", "estilograficas-lujo-coleccion", "plumas-estilograficas-plumin-flexible", "plumas estilograficas plumin flexible flex", "Mejores Plumas Estilográficas con Plumín Flexible (Flex y Semi-Flex)", ["Pilot Falcon Elabo", "Pilot Custom 912 FA", "Fountain Pen Revolution Ultra Flex", "Noodler's Ahab"]],
  ["product-type", "estilograficas-lujo-coleccion", "plumas-estilograficas-plumin-stub-italico", "plumas estilograficas plumin stub 1.1", "Mejores Plumas Estilográficas con Plumín Stub 1.1 mm para Uso Diario", ["TWSBI Eco Stub 1.1", "Lamy Safari 1.1", "Pilot Metropolitan CM", "Kaweco Sport 1.1"]],
  ["product-type", "estilograficas-lujo-coleccion", "plumas-estilograficas-laton-metalicas", "plumas estilograficas de laton y metalicas", "Mejores Plumas Estilográficas de Latón, Cobre y Metal Pesado", ["Kaweco Brass Sport", "Kaweco Supra", "Traveler's Brass Fountain Pen", "Hongdian Black Forest", "Diplomat Aero"]],
  ["product-type", "estilograficas-lujo-coleccion", "plumas-estilograficas-50-a-100-euros", "mejores plumas estilograficas entre 50 y 100 euros", "Mejores Plumas Estilográficas entre 50 y 100 €/$ (Salto de Gama)", ["TWSBI Diamond 580ALR", "Lamy Studio", "Waterman Hémisphère", "Kaweco AL Sport", "Faber-Castell Ambition"]],
  ["product-type", "estilograficas-lujo-coleccion", "plumas-estilograficas-regalo-graduacion-ejecutivo", "plumas estilograficas para regalo graduacion", "Mejores Plumas Estilográficas para Regalo (Graduación y Firma)", ["Parker Sonnet", "Waterman Hémisphère", "Pelikan M200", "Lamy Studio", "Cross Century II"]],
  ["product-type", "boligrafos-rollerballs-premium", "boligrafos-edc-titanio-bolt-action", "boligrafos edc titanio bolt action", "Mejores Bolígrafos EDC de Titanio y Mecanismo Bolt-Action", ["Bastion Bolt Action", "Böker Plus Rocket", "Kaweco Brass Sport Bolígrafo", "Rotring 600"]],
  ["product-type", "boligrafos-rollerballs-premium", "boligrafos-presurizados-todo-terreno", "boligrafos presurizados escriben boca abajo", "Mejores Bolígrafos Presurizados Todo Terreno (Agua, Frío y Gravedad)", ["Fisher Space Pen Bullet 400", "Fisher AG7 Astronaut", "Uni Power Tank", "Rite in the Rain"]],
  ["product-type", "boligrafos-rollerballs-premium", "boligrafos-ejecutivos-firma-hombre-mujer", "boligrafos ejecutivos para firmar contratos", "Mejores Bolígrafos Ejecutivos para Firma de Contratos y Oficina", ["Parker Sonnet", "Cross Classic Century", "Waterman Expert", "Montblanc Pix", "Caran d'Ache Ecridor"]],
  ["product-type", "tintas-estilograficas", "tintas-resistentes-al-agua-estilografica", "tintas resistentes al agua pluma estilografica", "Mejores Tintas Resistentes al Agua (Waterproof) para Estilográfica", ["Platinum Carbon Black", "Sailor Kiwaguro", "Sailor Seiboku", "De Atramentis Document Ink", "Rohrer & Klingner SketchINK"]],
  ["product-type", "tintas-estilograficas", "tintas-shimmer-sheen-estilografica", "tintas shimmer sheen brillo pluma estilografica", "Mejores Tintas con Brillo (Shimmer) y Alto Sheen para Estilográfica", ["J. Herbin Émeraude de Chivor", "Diamine Shimmertastic", "Diamine Polar Glow", "Organic Studio Nitrogen", "Pilot Iroshizuku Yama-budo"]],
  ["product-type", "tintas-estilograficas", "tintas-secado-rapido-zurdos", "tintas secado rapido pluma estilografica", "Mejores Tintas de Secado Rápido para Zurdos y Apuntes", ["Pelikan 4001", "Parker Quink", "Pilot Namiki Black", "Rohrer & Klingner Salix", "Noodler's Bernanke"]],
  ["product-type", "tintas-estilograficas", "tintas-ferrogalicas-modernas", "tintas ferrogalicas pluma estilografica", "Mejores Tintas Ferrogálicas Modernas Seguras para Estilográfica", ["Rohrer & Klingner Salix", "Rohrer & Klingner Scabiosa", "Platinum Classic Citrus/Blue Black", "Pelikan 4001 Blue-Black"]],
  ["product-type", "cartuchos-convertidores-recambios", "cartuchos-estandar-internacional-pluma", "cartuchos estandar internacional pluma estilografica", "Mejores Cartuchos Estándar Internacional (Cortos y Largos)", ["Pelikan 4001 TP/6", "Pelikan 4001 GTP/5", "Kaweco Cartuchos", "Diamine Cartuchos", "J. Herbin Cartuchos"]],
  ["product-type", "cartuchos-convertidores-recambios", "convertidores-universales-estilografica", "convertidor universal pluma estilografica", "Mejores Convertidores Universales Estándar Internacional (Schmidt K5)", ["Schmidt K5", "Faber-Castell Converter", "Pelikan C499", "Kaweco Standard Converter", "Waterman Converter"]],
  ["product-type", "cartuchos-convertidores-recambios", "jeringuillas-kits-recarga-cartuchos", "jeringuillas punta roma recargar pluma", "Mejores Jeringuillas de Punta Roma y Kits para Recargar Cartuchos", ["Jeringuillas Punta Roma 5ml", "Pipetas Pasteur", "Tintero Viajero Visconti/Pineider", "Grasa Silicona Pura"]],
  ["product-type", "caligrafia-lettering", "plumas-estilograficas-plumin-fude", "plumas estilograficas plumin fude curvado", "Mejores Plumas con Plumín Fude (Curvado) para Dibujo y Trazos Variables", ["Sailor Fude De Mannen 55°", "Sailor Fude De Mannen 40°", "Duke 209 Fude", "Hongdian Black Forest Fude"]],
  ["product-type", "caligrafia-lettering", "kits-caligrafia-inglesa-copperplate", "kits caligrafia inglesa copperplate palillero oblicuo", "Mejores Kits de Caligrafía Inglesa Copperplate y Palilleros Oblicuos", ["Speedball Oblique Pen Set", "Brause Steno 361 Blue Pumpkin", "Zebra G / Tachikawa G", "Palillero Tachikawa T-40", "Tinta Sumi Moon Palace"]],
  ["product-type", "caligrafia-lettering", "plumas-de-cristal-tintas-regalo", "plumas de cristal para escribir tintero", "Mejores Plumas de Cristal (Glass Dip Pens) para Probar Tintas y Regalar", ["J. Herbin Pluma de Cristal", "Set Pluma Cristal Borosilicato con Tintas", "Rohrer & Klingner Glass Pen"]],
  ["product-type", "caligrafia-lettering", "kits-sellos-lacre-cartas-caligrafia", "kits sellos lacre cera sobres invitaciones", "Mejores Kits de Sellos de Lacre y Cera para Cartas e Invitaciones", ["Kit Sello Lacre Cuchara y Hornillo", "Perlas de Cera Flexible", "Pistola de Lacre Baja Temperatura"]],
  ["product-type", "cuadernos-papel-estilografica", "cuadernos-bullet-journal-pluma-estilografica", "cuadernos bullet journal para pluma estilografica", "Mejores Cuadernos Bullet Journal (Dot Grid) para Pluma Estilográfica", ["Leuchtturm1917 Edition 120g", "Rhodia Goalbook", "Clairefontaine My Essential", "Dingbats A5"]],
  ["product-type", "cuadernos-papel-estilografica", "cuadernos-papel-tomoe-river", "cuadernos papel tomoe river 52g 68g", "Mejores Cuadernos con Papel Japonés Tomoe River (Sanzen 52g y 68g)", ["Hobonichi Techo", "Sakae TP Tomoe River", "Galen Leather Everyday Book", "Midori MD Light"]],
  ["product-type", "cuadernos-papel-estilografica", "papel-sobres-cartas-estilografica", "papel para escribir cartas con pluma estilografica", "Mejor Papel y Sobres para Escribir Cartas con Pluma Estilográfica", ["Clairefontaine Triomphe A4/A5", "Midori Cotton Letter Pad", "Crown Mill Laid Paper", "G. Lalo Vergé de France"]],
  ["product-type", "estuches-mantenimiento-accesorios", "cajas-vitrina-coleccion-plumas", "caja vitrina expositora plumas estilograficas", "Mejores Cajas Vitrina y Organizadores para Coleccionar Plumas", ["Vitrina Madera 24 Plumas", "Estuche Kaco 20 Plumas", "Carpeta 48 Plumas Piel Sintética", "Bandejas Terciopelo Modular"]],
  ["product-type", "estuches-mantenimiento-accesorios", "kits-limpieza-mantenimiento-estilograficas", "kit limpieza pluma estilografica ultrasonidos", "Mejores Kits de Limpieza, Peras de Goma y Ultrasonidos para Plumas", ["Líquido Limpiador Rohrer & Klingner Reiniger", "Pera de Goma Limpieza", "Láminas Latón Brass Sheets", "Limpiador Ultrasónico Compacto"]],

  // --- 16 BRAND ---
  ["brand", "estilograficas-iniciacion", "plumas-lamy", "mejores plumas lamy modelos", "Mejores Plumas Estilográficas Lamy: Guía Completa de Gamas", ["Lamy Safari", "Lamy Al-Star", "Lamy Vista", "Lamy Studio", "Lamy 2000", "Lamy Joy"]],
  ["brand", "estilograficas-iniciacion", "plumas-parker", "mejores plumas parker modelos", "Mejores Plumas y Bolígrafos Parker: Comparativa de Gamas", ["Parker Jotter", "Parker Vector XL", "Parker IM", "Parker Sonnet", "Parker 51", "Parker Duofold"]],
  ["brand", "estilograficas-iniciacion", "plumas-pilot", "mejores plumas pilot estilograficas", "Mejores Plumas Estilográficas Pilot: De Kakuno a Custom 823", ["Pilot Kakuno", "Pilot Metropolitan", "Pilot Prera", "Pilot Custom 74", "Pilot Vanishing Point", "Pilot Custom 823"]],
  ["brand", "estilograficas-iniciacion", "plumas-kaweco", "mejores plumas kaweco modelos", "Mejores Plumas Kaweco: Comparativa Sport, AL, Brass, Student y Liliput", ["Kaweco Classic Sport", "Kaweco AL Sport", "Kaweco Brass Sport", "Kaweco Student", "Kaweco Perkeo", "Kaweco Liliput"]],
  ["brand", "estilograficas-lujo-coleccion", "plumas-pelikan", "mejores plumas pelikan modelos", "Mejores Plumas Pelikan: De la Twist Escolar a la Souverän M800", ["Pelikan Twist", "Pelikan Jazz", "Pelikan M200", "Pelikan Souverän M400", "Pelikan Souverän M600", "Pelikan Souverän M800"]],
  ["brand", "estilograficas-lujo-coleccion", "plumas-waterman", "mejores plumas waterman modelos", "Mejores Plumas Waterman: Comparativa Allure, Hémisphère, Expert y Carène", ["Waterman Allure", "Waterman Hémisphère", "Waterman Expert", "Waterman Carène"]],
  ["brand", "estilograficas-lujo-coleccion", "plumas-montblanc", "mejores plumas montblanc meisterstuck", "Mejores Plumas y Bolígrafos Montblanc: Guía Meisterstück y StarWalker", ["Montblanc 145 Classique", "Montblanc 146 LeGrand", "Montblanc 149", "Montblanc StarWalker"]],
  ["brand", "estilograficas-lujo-coleccion", "plumas-twsbi", "mejores plumas twsbi eco 580 vac700r", "Mejores Plumas TWSBI: Eco vs Swipe vs Diamond 580ALR vs Vac700R", ["TWSBI Eco", "TWSBI Swipe", "TWSBI Diamond 580ALR", "TWSBI Vac700R"]],
  ["brand", "estilograficas-iniciacion", "plumas-platinum", "mejores plumas platinum preppy 3776", "Mejores Plumas Platinum: De la Preppy Económica a la #3776 Century", ["Platinum Preppy", "Platinum Plaisir", "Platinum Procyon", "Platinum Curidas", "Platinum #3776 Century"]],
  ["brand", "estilograficas-lujo-coleccion", "plumas-sailor", "mejores plumas sailor 1911 pro gear", "Mejores Plumas Sailor: Guía de Plumines 14k/21k y Modelos Clave", ["Sailor Compass 1911", "Sailor Tuzu", "Sailor 1911 Standard", "Sailor Pro Gear", "Sailor Fude De Mannen"]],
  ["brand", "estilograficas-lujo-coleccion", "plumas-faber-castell", "mejores plumas faber castell", "Mejores Plumas Faber-Castell: Grip, Hexo, Ambition y E-Motion", ["Faber-Castell Grip", "Faber-Castell Hexo", "Faber-Castell Ambition", "Faber-Castell E-Motion"]],
  ["brand", "boligrafos-rollerballs-premium", "plumas-cross", "mejores boligrafos y plumas cross", "Mejores Bolígrafos y Plumas Cross: Classic Century, Century II y Bailey", ["Cross Classic Century", "Cross Century II", "Cross Bailey", "Cross Townsend"]],
  ["brand", "boligrafos-rollerballs-premium", "plumas-caran-dache", "mejores boligrafos caran d ache", "Mejores Bolígrafos y Plumas Caran d'Ache: 849, Ecridor y Léman", ["Caran d'Ache 849", "Caran d'Ache Ecridor", "Caran d'Ache 849 Estilográfica"]],
  ["brand", "estilograficas-iniciacion", "plumas-hongdian", "mejores plumas hongdian amazon", "Mejores Plumas Hongdian en Amazon: Black Forest, N7 y M2", ["Hongdian Black Forest", "Hongdian N7", "Hongdian M2", "Hongdian 1861"]],
  ["brand", "estilograficas-iniciacion", "plumas-jinhao", "mejores plumas jinhao amazon", "Mejores Plumas Jinhao en Amazon: 82, X750, 100 Centennial y 9019", ["Jinhao 82", "Jinhao X750", "Jinhao 100 Centennial", "Jinhao 9019 Dadao"]],
  ["brand", "tintas-estilograficas", "tintas-diamine", "mejores tintas diamine colores", "Mejores Tintas Diamine: Top Colores, Oxblood, Writer's Blood y Shimmer", ["Diamine Oxblood", "Diamine Writer's Blood", "Diamine Majestic Blue", "Diamine Earl Grey", "Diamine Ancient Copper"]],

  // --- 20 VS-COMPARISON ---
  ["vs-comparison", "estilograficas-iniciacion", "lamy-safari-vs-kaweco-sport", "lamy safari vs kaweco sport", "Lamy Safari vs Kaweco Sport: Comparativa Real y Cuál Comprar", ["Lamy Safari", "Kaweco Classic Sport"]],
  ["vs-comparison", "estilograficas-iniciacion", "lamy-safari-vs-pilot-metropolitan", "lamy safari vs pilot metropolitan", "Lamy Safari vs Pilot Metropolitan (MR): Duelo de Iniciación", ["Lamy Safari", "Pilot Metropolitan MR"]],
  ["vs-comparison", "estilograficas-iniciacion", "lamy-safari-vs-lamy-al-star", "lamy safari vs lamy al star", "Lamy Safari vs Lamy Al-Star: ¿Vale la Pena Pagar por el Aluminio?", ["Lamy Safari", "Lamy Al-Star"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "lamy-safari-vs-twsbi-eco", "lamy safari vs twsbi eco", "Lamy Safari vs TWSBI Eco: Cartucho Propietario frente a Émbolo", ["Lamy Safari", "TWSBI Eco"]],
  ["vs-comparison", "estilograficas-iniciacion", "pilot-kakuno-vs-platinum-preppy", "pilot kakuno vs platinum preppy", "Pilot Kakuno vs Platinum Preppy: Mejor Estilográfica Japonesa Barata", ["Pilot Kakuno", "Platinum Preppy"]],
  ["vs-comparison", "estilograficas-iniciacion", "parker-jotter-vs-parker-im", "parker jotter vs parker im", "Parker Jotter vs Parker IM: Comparativa en Estilográfica y Bolígrafo", ["Parker Jotter", "Parker IM"]],
  ["vs-comparison", "estilograficas-iniciacion", "parker-im-vs-waterman-allure", "parker im vs waterman allure", "Parker IM vs Waterman Allure: Duelo Clásico de Oficina por Menos de 40 €", ["Parker IM", "Waterman Allure"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "waterman-hemisphere-vs-parker-sonnet", "waterman hemisphere vs parker sonnet", "Waterman Hémisphère vs Parker Sonnet: Cuál Elegir para Regalo Ejecutivo", ["Waterman Hémisphère", "Parker Sonnet"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "kaweco-classic-sport-vs-al-sport", "kaweco classic sport vs kaweco al sport", "Kaweco Classic Sport vs Kaweco AL Sport: Resina vs Aluminio CNC", ["Kaweco Classic Sport", "Kaweco AL Sport"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "twsbi-eco-vs-diamond-580alr", "twsbi eco vs twsbi diamond 580", "TWSBI Eco vs TWSBI Diamond 580ALR: Diferencias Reales de Construcción", ["TWSBI Eco", "TWSBI Diamond 580ALR"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "lamy-2000-vs-pilot-vanishing-point", "lamy 2000 vs pilot vanishing point", "Lamy 2000 vs Pilot Vanishing Point: Duelo de Iconos Modernos de Oro", ["Lamy 2000", "Pilot Vanishing Point"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "pilot-custom-74-vs-platinum-3776", "pilot custom 74 vs platinum 3776 century", "Pilot Custom 74 vs Platinum #3776 Century: Duelo Japonés 14k", ["Pilot Custom 74", "Platinum #3776 Century"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "platinum-3776-vs-sailor-1911", "platinum 3776 vs sailor 1911 standard", "Platinum #3776 Century vs Sailor 1911 Standard: Feedback y Flujo", ["Platinum #3776 Century", "Sailor 1911 Standard"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "pilot-custom-823-vs-pelikan-m800", "pilot custom 823 vs pelikan souveran m800", "Pilot Custom 823 vs Pelikan Souverän M800: Vacío Japonés vs Émbolo Alemán", ["Pilot Custom 823", "Pelikan Souverän M800"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "pelikan-m200-vs-souveran-m400", "pelikan m200 vs pelikan m400", "Pelikan Classic M200 vs Souverän M400: Acero Dorado frente a Oro 14k", ["Pelikan Classic M200", "Pelikan Souverän M400"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "montblanc-146-vs-pelikan-m800", "montblanc 146 vs pelikan m800", "Montblanc Meisterstück 146 vs Pelikan Souverän M800: Alta Gama Europea", ["Montblanc Meisterstück 146", "Pelikan Souverän M800"]],
  ["vs-comparison", "estilograficas-lujo-coleccion", "majohn-a1-vs-pilot-vanishing-point", "majohn a1 vs pilot vanishing point", "Majohn A1 vs Pilot Vanishing Point: ¿Cuánto se Acerca al Original?", ["Majohn A1", "Pilot Vanishing Point"]],
  ["vs-comparison", "boligrafos-rollerballs-premium", "cross-classic-century-vs-parker-jotter", "cross classic century vs parker jotter", "Cross Classic Century vs Parker Jotter: Duelo de Bolígrafos Legendarios", ["Cross Classic Century", "Parker Jotter"]],
  ["vs-comparison", "cuadernos-papel-estilografica", "rhodia-vs-leuchtturm1917", "rhodia vs leuchtturm1917 pluma estilografica", "Rhodia vs Leuchtturm1917: Qué Cuaderno Soporta Mejor la Tinta Líquida", ["Rhodia Webnotebook", "Leuchtturm1917 120g"]],
  ["vs-comparison", "cuadernos-papel-estilografica", "clairefontaine-vs-midori-md", "clairefontaine vs midori md papel", "Clairefontaine vs Midori MD: Papel Satinado Europeo frente a Japonés", ["Clairefontaine 90g", "Midori MD A5"]],
];

// ============================================================================
// 140 INFORMATIONAL ARTICLES (Zero overlap, Google Trends & Spanish SEO, 0 images)
// Distributed across all 8 clusters (17-18 per cluster)
// ============================================================================
const INFO_RAW = [
  // Cluster 1: Iniciación, Ergonomía & Escritura (18)
  ["estilograficas-iniciacion", "como-escribir-con-pluma-estilografica", "como escribir con pluma estilografica", "Cómo Escribir con Pluma Estilográfica: Ángulo, Presión y Postura"],
  ["estilograficas-iniciacion", "partes-de-una-pluma-estilografica", "partes de una pluma estilografica", "Partes de una Pluma Estilográfica: Anatomía Completa del Plumín al Barril"],
  ["estilograficas-iniciacion", "tipos-de-plumines-grosores-ef-f-m-b", "tipos de plumines grosores ef f m b", "Grosores de Plumín (EF, F, M, B y BB): Cuál Elegir Según tu Letra"],
  ["estilograficas-iniciacion", "diferencia-plumines-japoneses-y-europeos", "diferencia plumines japoneses y europeos", "Plumines Japoneses vs Europeos: Tabla Exacta de Equivalencias en mm"],
  ["estilograficas-iniciacion", "como-escribir-con-pluma-siendo-zurdo", "como escribir con pluma estilografica siendo zurdo", "Cómo Escribir con Pluma Estilográfica Siendo Zurdo sin Manchar la Mano"],
  ["estilograficas-iniciacion", "ejercicios-mejorar-letra-a-mano-adultos", "como mejorar la letra a mano adultos", "Cómo Mejorar la Letra a Mano en Adultos con 15 Minutos Diarios"],
  ["estilograficas-iniciacion", "recuperar-escritura-cursiva-ligada", "como aprender escritura cursiva ligada", "Cómo Recuperar la Escritura Cursiva Ligada Rápida y Legible"],
  ["estilograficas-iniciacion", "metodo-palmer-escritura-muscular", "metodo palmer escritura muscular", "Método Palmer: Cómo Escribir con el Brazo para Evitar Fatiga en los Dedos"],
  ["estilograficas-iniciacion", "como-sujetar-pluma-estilografica-agarre", "como sujetar una pluma estilografica", "Cómo Sujetar la Pluma Estilográfica: Agarre Trípode y Secciones Triangulares"],
  ["estilograficas-iniciacion", "postear-capuchon-pluma-estilografica", "postear capuchon pluma estilografica", "Postear o No Postear el Capuchón: Equilibrio, Peso y Riesgo de Rayaduras"],
  ["estilograficas-iniciacion", "beneficios-escribir-a-mano-neurociencia", "beneficios de escribir a mano neurociencia", "Beneficios de Escribir a Mano con Pluma Frente al Teclado Según la Ciencia"],
  ["estilograficas-iniciacion", "tomar-apuntes-universidad-pluma-estilografica", "tomar apuntes universidad pluma estilografica", "Cómo Tomar Apuntes Rápidos en la Universidad con Pluma Estilográfica"],
  ["estilograficas-iniciacion", "morning-pages-journaling-pluma-estilografica", "morning pages journaling pluma estilografica", "Morning Pages y Journaling con Estilográfica: Guía para el Hábito Diario"],
  ["estilograficas-iniciacion", "como-empezar-a-usar-pluma-estilografica-nueva", "como poner tinta pluma estilografica nueva", "Primera Puesta en Marcha: Cómo Preparar y Cargar una Pluma Nueva"],
  ["estilograficas-iniciacion", "que-es-el-feedback-en-un-plumin", "que es el feedback en una pluma estilografica", "Qué es el Feedback de un Plumín (Sensación Lápiz vs Suavidad Mantequilla)"],
  ["estilograficas-iniciacion", "ventajas-escribir-pluma-estilografica-frente-boligrafo", "ventajas pluma estilografica frente a boligrafo", "Por Qué Escribir con Estilográfica Reduce el Dolor de Muñeca frente al Bolígrafo"],
  ["estilograficas-iniciacion", "como-elegir-primera-pluma-estilografica", "como elegir primera pluma estilografica", "Guía Paso a Paso para Elegir tu Primera Pluma Estilográfica sin Fallar"],
  ["estilograficas-iniciacion", "glosario-plumas-estilograficas-espanol-ingles", "glosario plumas estilograficas terminos", "Glosario de Plumas Estilográficas: De Feed y Tines a Sheen y Burping"],

  // Cluster 2: Plumines Avanzados, Lujo & Coleccionismo (18)
  ["estilograficas-lujo-coleccion", "plumin-de-oro-vs-plumin-de-acero", "plumin de oro vs acero diferencias", "Plumín de Oro (14k, 18k y 21k) vs Acero Inoxidable: Mitos y Realidad"],
  ["estilograficas-lujo-coleccion", "que-es-el-iridio-punta-plumin", "que es el iridio en un plumin", "Qué es el Iridio de un Plumín y Cuántos Años Dura Antes de Desgastarse"],
  ["estilograficas-lujo-coleccion", "que-es-plumin-stub-e-italico", "plumin stub vs italico diferencias", "Plumín Stub vs Itálico vs Cursive Italic: Diferencias y Uso Diario"],
  ["estilograficas-lujo-coleccion", "que-es-plumin-flexible-y-railroading", "plumin flexible railroading solucion", "Plumines Flexibles y Semi-Flex: Qué es el Railroading y Cómo Evitarlo"],
  ["estilograficas-lujo-coleccion", "que-es-plumin-music-y-zoom", "plumin music zoom sailor pilot", "Plumines Music y Zoom: Cómo Funcionan y Qué Efectos Logran en el Papel"],
  ["estilograficas-lujo-coleccion", "plumin-oblicuo-y-architect-nib", "plumin oblicuo architect nib", "Plumín Oblicuo (OM/OB) y Architect Nib: Para Qué Rotación de Mano Sirven"],
  ["estilograficas-lujo-coleccion", "plumin-carenado-hooded-vs-incrustado-inlaid", "plumin carenado hooded nib ventajas", "Plumín Carenado (Hooded) vs Incrustado (Inlaid): Ventajas en Secado"],
  ["estilograficas-lujo-coleccion", "alimentador-ebonita-vs-plastico-abs", "alimentador ebonita vs plastico pluma", "Alimentador de Ebonita vs Plástico Inyectado: Capilaridad y Flujo Real"],
  ["estilograficas-lujo-coleccion", "unidades-plumin-bock-vs-jowo-compatibilidad", "plumines bock vs jowo compatibilidad", "Plumines Bock vs JoWo (#5 y #6): Guía de Intercambio y Compatibilidad"],
  ["estilograficas-lujo-coleccion", "como-cambiar-plumin-lamy-paso-a-paso", "como cambiar plumin lamy safari", "Cómo Cambiar el Plumín de una Lamy (Z50/Z52/Z55) Paso a Paso sin Dañarlo"],
  ["estilograficas-lujo-coleccion", "como-identificar-montblanc-original", "como saber si una montblanc es original", "Cómo Identificar una Montblanc Meisterstück Original Frente a Falsificaciones"],
  ["estilograficas-lujo-coleccion", "como-identificar-lamy-safari-falsa", "como saber si lamy safari es falsa", "Cómo Detectar una Lamy Safari o Parker Sonnet Falsa al Comprar Online"],
  ["estilograficas-lujo-coleccion", "historia-pluma-estilografica", "historia de la pluma estilografica", "Historia de la Pluma Estilográfica: De Poenaru y Waterman al Siglo XXI"],
  ["estilograficas-lujo-coleccion", "materiales-estilograficas-resina-celuloide-ebonita-urushi", "materiales plumas estilograficas celuloide urushi", "Materiales en Alta Escritura: Resina PMMA, Celuloide, Ebonita y Laca Urushi"],
  ["estilograficas-lujo-coleccion", "como-empezar-coleccion-plumas-estilograficas", "como coleccionar plumas estilograficas", "Cómo Empezar una Colección de Plumas Estilográficas con Criterio"],
  ["estilograficas-lujo-coleccion", "guia-comprar-pluma-estilografica-vintage", "comprar pluma estilografica vintage guia", "Guía para Comprar tu Primera Estilográfica Vintage (Parker 51, Esterbrook, Pelikan)"],
  ["estilograficas-lujo-coleccion", "escala-tamanos-pelikan-m200-a-m1000", "tamanos pelikan m200 m400 m600 m800 m1000", "Escala de Tamaños Pelikan (M200 a M1000) y Montblanc (145 a 149)"],
  ["estilograficas-lujo-coleccion", "codigos-plumines-pilot-sailor-platinum", "codigos plumines pilot fa wa po su", "Códigos de Plumines Japoneses Explicados: Pilot (#5/#10/#15/FA/PO/WA) y Sailor"],

  // Cluster 3: Bolígrafos, Rollerballs & Escritura Ejecutiva (17)
  ["boligrafos-rollerballs-premium", "diferencia-boligrafo-rollerball-gel-estilografica", "diferencia entre boligrafo rollerball y gel", "Bolígrafo vs Rollerball vs Gel vs Estilográfica: Tinta, Fricción y Uso"],
  ["boligrafos-rollerballs-premium", "tinta-hibrida-baja-viscosidad-boligrafos", "que es tinta hibrida baja viscosidad boligrafo", "Tinta Híbrida de Baja Viscosidad (EasyFLOW y Jetstream): Por Qué Revolucionó el Bolígrafo"],
  ["boligrafos-rollerballs-premium", "como-disenar-firma-personal-elegante", "como crear firma personal elegante", "Cómo Diseñar una Firma Personal Elegante y Consistente con Pluma o Rollerball"],
  ["boligrafos-rollerballs-premium", "etiqueta-regalar-pluma-o-boligrafo-lujo", "significado regalar pluma estilografica etiqueta", "Protocolo y Etiqueta al Regalar una Pluma o Bolígrafo de Lujo"],
  ["boligrafos-rollerballs-premium", "grabado-laser-plumas-boligrafos-consejos", "grabar nombre pluma estilografica consejos", "Grabado en Plumas y Bolígrafos de Regalo: Tipografías, Zonas y Valor de Reventa"],
  ["boligrafos-rollerballs-premium", "como-funciona-boligrafo-presurizado", "como funciona boligrafo presurizado espacio", "Cómo Funciona un Bolígrafo Presurizado y Cuándo Compensa en el Día a Día"],
  ["boligrafos-rollerballs-premium", "mecanismos-boligrafos-clic-giro-bolt-action", "mecanismos boligrafos clic giro bolt action", "Mecanismos de Bolígrafos Premium: Pulsador, Giro, Bolt-Action y Capuchón"],
  ["boligrafos-rollerballs-premium", "rollerball-tinta-liquida-recargable-con-tintero", "rollerball recargable con tinta estilografica", "Rollerballs que Usan Tinta de Pluma Estilográfica: Cómo Funcionan y Cuidados"],
  ["boligrafos-rollerballs-premium", "por-que-se-seca-rollerball-como-revivirlo", "como revivir un rollerball seco", "Por Qué se Seca un Rollerball y Trucos Reales para Revivir la Bola"],
  ["boligrafos-rollerballs-premium", "tinta-documental-boligrafo-contratos-notaria", "que tinta usar para firmar contratos legales", "Qué Tinta y Tipo de Bolígrafo Exigen Notarías, Bancos y Contratos Oficiales"],
  ["boligrafos-rollerballs-premium", "peso-y-centro-gravedad-boligrafo-ergonomia", "peso ideal boligrafo escritura larga", "Peso, Diámetro y Centro de Gravedad: Cómo Elegir un Bolígrafo Sin Fatiga"],
  ["boligrafos-rollerballs-premium", "laton-cobre-titanio-acero-boligrafos-edc", "titanio vs laton vs acero boligrafos edc", "Titanio vs Latón vs Acero en Bolígrafos EDC: Peso, Olor Metálico y Pátina"],
  ["boligrafos-rollerballs-premium", "fineliner-vs-rollerball-diferencias", "diferencia entre fineliner y rollerball", "Fineliner de Fibra vs Rollerball de Bola: Precisión, Desgaste y Recambios"],
  ["boligrafos-rollerballs-premium", "boligrafos-de-escritorio-despacho-conservacion", "como conservar boligrafo de lujo", "Cómo Mantener y Lubricar Mecanismos de Giro en Bolígrafos de Lujo"],
  ["boligrafos-rollerballs-premium", "boligrafo-multifuncion-recambio-d1-ventajas", "boligrafo multifuncion recambio d1", "Bolígrafos Multifunción (2+1 y 4 Colores): Ventajas y Límites del Formato D1"],
  ["boligrafos-rollerballs-premium", "como-quitar-mancha-tinta-boligrafo-ropa-cuero", "como quitar manchas tinta boligrafo ropa cuero", "Cómo Quitar Manchas de Tinta de Bolígrafo en Camisas, Bolsillos y Cuero"],
  ["boligrafos-rollerballs-premium", "que-es-el-tamano-de-bola-05-07-10-mm", "grosor punta boligrafo 0.5 0.7 1.0 mm", "Grosor de Punta en Bolígrafos (0.38, 0.5, 0.7 y 1.0 mm): Cuál Elegir"],

  // Cluster 4: Química y Ciencia de Tintas (17)
  ["tintas-estilograficas", "diferencia-tinta-estilografica-y-tinta-china", "diferencia tinta estilografica y tinta china", "Tinta Estilográfica vs Tinta China o Acrílica: Por Qué Nunca Debes Mezclarlas"],
  ["tintas-estilograficas", "tintas-colorante-dye-vs-pigmentadas", "tintas dye vs pigmentadas estilografica", "Tintas de Colorante (Dye) vs Pigmentadas para Estilográfica: Pros y Cuidados"],
  ["tintas-estilograficas", "que-son-tintas-ferrogalicas-iron-gall", "que es tinta ferrogalica estilografica", "Tintas Ferrogálicas (Iron Gall) Modernas: Oxidación, Permanencia y Seguridad"],
  ["tintas-estilograficas", "que-es-el-shading-en-tintas-estilograficas", "que es shading tinta estilografica", "Qué es el Shading (Sombreado) en Tintas y Cómo Potenciarlo con Plumín y Papel"],
  ["tintas-estilograficas", "que-es-el-sheen-en-tintas-estilograficas", "que es sheen tinta estilografica", "Qué es el Sheen (Brillo Metálico sin Purpurina) y Por Qué Ocurre al Secar"],
  ["tintas-estilograficas", "como-usar-tintas-shimmer-sin-atascar-pluma", "como usar tintas shimmer sin atascar pluma", "Cómo Usar Tintas Shimmer (con Partículas Brillantes) Sin Atascar el Alimentador"],
  ["tintas-estilograficas", "ph-de-las-tintas-estilograficas-alcalinas-acidas", "ph tintas pluma estilografica vintage", "El pH de las Tintas Estilográficas: Tintas Japonesas Alcalinas vs Europeas"],
  ["tintas-estilograficas", "se-pueden-mezclar-tintas-pluma-estilografica", "se pueden mezclar tintas de pluma estilografica", "¿Se Pueden Mezclar Dos Tintas de Estilográfica? Riesgos de Precipitación Química"],
  ["tintas-estilograficas", "combinar-tinta-estilografica-con-acuarela", "tinta estilografica con acuarela impermeable", "Cómo Combinar Pluma Estilográfica y Acuarela sin que se Corra el Dibujo"],
  ["tintas-estilograficas", "cuanto-dura-un-tintero-frente-a-cartuchos", "cuanto dura un tintero pluma estilografica", "Cuánto Dura un Tintero de 50 ml Frente a Cartuchos: Cálculo Real por Mililitro"],
  ["tintas-estilograficas", "como-cargar-pluma-desde-tintero-sin-manchar", "como cargar pluma estilografica con tintero", "Cómo Cargar una Pluma Estilográfica Desde un Tintero Paso a Paso sin Manchar"],
  ["tintas-estilograficas", "como-aprovechar-ultima-gota-tintero", "como cargar pluma cuando queda poca tinta", "Trucos para Cargar tu Pluma Cuando el Tintero Está Casi Vacío (Ink Miser)"],
  ["tintas-estilograficas", "caducidad-tintas-pluma-estilografica-moho", "caducan las tintas de pluma estilografica moho", "¿Caduca la Tinta Estilográfica? Cómo Detectar Moho (SITB) y Evitar Contagio"],
  ["tintas-estilograficas", "tintas-humedas-vs-tintas-secas-equilibrio", "tintas humedas vs secas pluma estilografica", "Tintas Húmedas vs Tintas Secas: Cómo Equilibrar el Flujo de Cualquier Plumín"],
  ["tintas-estilograficas", "como-hacer-muestrario-swatches-tintas", "como hacer swatches muestrario tintas pluma", "Cómo Crear un Cuaderno o Tarjetero de Muestras (Swatches) de tus Tintas"],
  ["tintas-estilograficas", "tintas-cromaticas-multishading-duocromo", "tintas multishading cromaticas estilografica", "Tintas Cromáticas y Multishading: Cómo Logran Dos Colores en un Mismo Trazo"],
  ["tintas-estilograficas", "tintas-azules-borrables-con-borrador-quimico", "tinta azul borrable pluma estilografica", "Tinta Azul Real Borrable Escolar: Cómo Funciona Químicamente el Borratintas"],

  // Cluster 5: Sistemas de Carga y Compatibilidad (18)
  ["cartuchos-convertidores-recambios", "sistemas-de-carga-plumas-estilograficas", "sistemas de carga plumas estilograficas", "Sistemas de Carga en Estilográficas: Cartucho, Convertidor, Émbolo, Vacío y Cuentagotas"],
  ["cartuchos-convertidores-recambios", "marcas-cartucho-estandar-internacional-vs-propietario", "marcas cartucho estandar internacional pluma", "Qué Marcas Usan Cartucho Estándar Internacional y Cuáles Formato Propietario"],
  ["cartuchos-convertidores-recambios", "compatibilidad-cartuchos-convertidores-lamy", "compatibilidad cartuchos convertidores lamy z27 z28", "Guía de Compatibilidad Lamy: T10, Z28 vs Z27 y Modelos de Émbolo"],
  ["cartuchos-convertidores-recambios", "compatibilidad-cartuchos-convertidores-pilot", "compatibilidad cartuchos convertidores pilot con 40 con 70", "Guía de Compatibilidad Pilot: IC-50, CON-40, CON-70N y Alerta MR Europeo"],
  ["cartuchos-convertidores-recambios", "compatibilidad-cartuchos-convertidores-parker", "compatibilidad cartuchos convertidores parker quink", "Guía de Compatibilidad Parker: Cartuchos Quink Largos/Mini y Convertidor Deluxe"],
  ["cartuchos-convertidores-recambios", "compatibilidad-cartuchos-convertidores-kaweco", "compatibilidad cartuchos convertidores kaweco sport", "Guía de Compatibilidad Kaweco: Por Qué la Sport y Liliput No Admiten K5"],
  ["cartuchos-convertidores-recambios", "compatibilidad-cartuchos-convertidores-platinum", "compatibilidad cartuchos convertidores platinum adaptador", "Guía de Compatibilidad Platinum y Uso del Adaptador a Estándar Internacional"],
  ["cartuchos-convertidores-recambios", "compatibilidad-cartuchos-convertidores-sailor", "compatibilidad cartuchos convertidores sailor", "Guía de Compatibilidad Sailor: Convertidor Estándar vs Mini para Pro Gear Slim Mini"],
  ["cartuchos-convertidores-recambios", "compatibilidad-cartuchos-convertidores-waterman-cross", "compatibilidad convertidores waterman y cross 8751 8756", "Compatibilidad Waterman y Cross: Diferencia Exacta Entre Cross #8751 y #8756"],
  ["cartuchos-convertidores-recambios", "recargar-cartuchos-pluma-jeringuilla", "como recargar cartuchos pluma estilografica jeringuilla", "Cómo Recargar Cartuchos Vacíos con Jeringuilla de Punta Roma Paso a Paso"],
  ["cartuchos-convertidores-recambios", "convertir-pluma-estilografica-en-eyedropper", "como convertir pluma en eyedropper cuentagotas", "Cómo Convertir una Pluma Compatible en Cuentagotas (Eyedropper) Sin Fugas"],
  ["cartuchos-convertidores-recambios", "tension-superficial-tinta-atascada-convertidor", "tinta pegada arriba convertidor pluma solucion", "Por Qué se Queda la Tinta Pegada Arriba en el Convertidor y Cómo Solucionarlo"],
  ["cartuchos-convertidores-recambios", "estandar-parker-g2-vs-pilot-g2", "diferencia parker g2 y pilot g2 recambios", "Parker G2 (ISO 12757-2) vs Pilot G2: Por Qué NO Son Compatibles"],
  ["cartuchos-convertidores-recambios", "medidas-recambios-d1-euro-rollerball-g2", "medidas recambios boligrafo d1 euro style g2", "Guía de Medidas de Recambios: D1 Multipen, Euro-Style 888, Parker G2 y Cross"],
  ["cartuchos-convertidores-recambios", "cartuchos-chinos-2-6mm-vs-3-4mm", "diferencia cartuchos 2.6 mm y 3.4 mm plumas chinas", "Estándar Chino 2.6 mm vs 3.4 mm (Jinhao, Hongdian, Majohn): Cómo Medirlo"],
  ["cartuchos-convertidores-recambios", "como-adaptar-recambios-boligrafos-antiguos", "como adaptar recambios boligrafos antiguos", "Cómo Adaptar Recambios Modernos a Bolígrafos Antiguos sin Holgura"],
  ["cartuchos-convertidores-recambios", "cartucho-vs-convertidor-cual-conviene", "cartucho o convertidor pluma estilografica", "Cartucho vs Convertidor: Comparativa Real de Costo, Limpieza y Comodidad"],
  ["cartuchos-convertidores-recambios", "como-sellar-cartuchos-recargados-viaje", "como sellar cartuchos recargados tinta viaje", "Cómo Sellar Cartuchos Recargados para Llevar en Viajes sin Derrames"],

  // Cluster 6: Caligrafía, Lettering & Arte Epistolar (18)
  ["caligrafia-lettering", "diferencia-caligrafia-hand-lettering-tipografia", "diferencia entre caligrafia lettering y tipografia", "Caligrafía vs Hand Lettering vs Tipografía: Diferencias Claras con Ejemplos"],
  ["caligrafia-lettering", "caligrafia-copperplate-inglesa-principiantes", "caligrafia copperplate inglesa principiantes guia", "Caligrafía Inglesa Copperplate desde Cero: Ángulo 55°, Trazos Básicos y Pauta"],
  ["caligrafia-lettering", "caligrafia-spencerian-guia-practica", "caligrafia spencerian tecnica ejercicios", "Caligrafía Spencerian: En Qué se Diferencia de Copperplate y Cómo Practicarla"],
  ["caligrafia-lettering", "caligrafia-italica-cancilleresca-paso-a-paso", "caligrafia italica cancilleresca plumin plano", "Caligrafía Itálica Cancilleresca Paso a Paso con Plumín Plano de 1.5 mm"],
  ["caligrafia-lettering", "caligrafia-gotica-blackletter-guia", "caligrafia gotica blackletter pilot parallel", "Caligrafía Gótica (Textura Quadrata y Fraktur): Guía con Plumín Ancho"],
  ["caligrafia-lettering", "caligrafia-uncial-y-fundacional", "caligrafia uncial fundacional principiantes", "Caligrafía Uncial y Fundacional: Los Alfabetos Históricos más Agradecidos"],
  ["caligrafia-lettering", "como-preparar-plumilla-metalica-nueva", "como preparar plumilla caligrafia nueva", "Cómo Preparar una Plumilla Metálica Nueva (Quitar Aceite sin Quemar el Temple)"],
  ["caligrafia-lettering", "palillero-recto-vs-palillero-oblicuo", "palillero recto vs oblicuo caligrafia", "Palillero Recto vs Oblicuo: Cuándo Necesitas Cada Uno y Cómo Ajustar la Brida"],
  ["caligrafia-lettering", "faux-calligraphy-falsa-caligrafia-guia", "faux calligraphy falsa caligrafia paso a paso", "Faux Calligraphy (Falsa Caligrafía): Logra Efecto Caligráfico con Cualquier Pluma"],
  ["caligrafia-lettering", "como-hacer-degradados-tinta-caligrafia", "como hacer degradados caligrafia pilot parallel", "Cómo Hacer Degradados de Color Espectaculares con Plumas de Caligrafía"],
  ["caligrafia-lettering", "como-usar-hojas-pauta-guias-caligrafia", "hojas pauta guias inclinacion caligrafia", "Cómo Configurar e Imprimir Hojas de Pauta (Altura de X y Líneas de Inclinación)"],
  ["caligrafia-lettering", "como-hacer-sellos-lacre-perfectos", "como hacer sellos de lacre perfectos", "Cómo Hacer Sellos de Lacre Perfectos en Sobres sin Burbujas ni Cera Quemada"],
  ["caligrafia-lettering", "arte-escribir-cartas-manuscritas-penpals", "como escribir cartas a mano penpals protocolo", "El Arte de Escribir Cartas a Mano Hoy: Papel, Plegado, Sobres y Penpals"],
  ["caligrafia-lettering", "trazos-basicos-brush-lettering-moderno", "trazos basicos brush lettering ejercicios", "Los 8 Trazos Básicos del Brush Lettering Moderno (Presión al Bajar y Aliviar al Subir)"],
  ["caligrafia-lettering", "caligrafia-moderna-bounce-lettering", "que es bounce lettering caligrafia moderna", "Bounce Lettering y Caligrafía Moderna: Cómo Romper la Línea Base con Armonía"],
  ["caligrafia-lettering", "como-limpiar-conservar-plumillas-inmersion", "como limpiar plumillas caligrafia oxido", "Cómo Limpiar y Evitar el Óxido en Plumillas de Acero (Zebra G y Brause)"],
  ["caligrafia-lettering", "florituras-flourishing-caligrafia-reglas", "como hacer florituras flourishing caligrafia", "Florituras (Flourishing) en Caligrafía: Reglas de Óvalos y Equilibrio Visual"],
  ["caligrafia-lettering", "elegir-tinta-sumi-nogalina-gouache-caligrafia", "tinta nogalina sumi gouache caligrafia", "Nogalina, Tinta Sumi y Gouache: Qué Tinta Elegir para Plumilla de Inmersión"],

  // Cluster 7: Ciencia del Papel & Cuadernos (17)
  ["cuadernos-papel-estilografica", "encolado-papel-sizing-vs-gramaje", "por que papel 120g traspasa tinta estilografica", "Por Qué un Papel de 120 g/m² Puede Traspasar Tinta y Uno de 52 g/m² No (Encolado)"],
  ["cuadernos-papel-estilografica", "feathering-bleed-through-ghosting-papel", "que es feathering bleed through ghosting papel", "Feathering, Bleed-Through y Ghosting: Cómo Diagnosticar un Papel con Estilográfica"],
  ["cuadernos-papel-estilografica", "papel-satinado-europeo-vs-papel-japones", "papel satinado europeo vs papel japones pluma", "Papel Satinado Europeo vs Papel Japonés: Tiempos de Secado, Textura y Color"],
  ["cuadernos-papel-estilografica", "pauta-puntos-rayado-cuadriculado-liso", "cuaderno puntos rayado cuadriculado liso", "Puntos (Dot Grid) vs Rayado vs Cuadriculado vs Liso: Qué Pauta Elegir"],
  ["cuadernos-papel-estilografica", "encuadernacion-cosida-smyth-apertura-180", "encuadernacion cosida 180 grados cuadernos", "Encuadernación Cosida Smyth a 180° vs Espiral y Encolada para Escribir con Pluma"],
  ["cuadernos-papel-estilografica", "como-usar-papel-secante-blotting-paper", "para que sirve papel secante pluma estilografica", "Papel Secante (Blotting Paper): Cómo Cerrar tu Cuaderno al Instante sin Manchar"],
  ["cuadernos-papel-estilografica", "bullet-journal-con-pluma-estilografica", "bullet journal con pluma estilografica consejos", "Cómo Llevar un Bullet Journal con Pluma Estilográfica y Códigos de Color de Tinta"],
  ["cuadernos-papel-estilografica", "por-que-moleskine-traspasa-tinta-estilografica", "por que moleskine traspasa tinta pluma", "Por Qué el Papel Clásico de Moleskine Suele Traspasar Tinta y Cómo Evitarlo"],
  ["cuadernos-papel-estilografica", "tamano-cuadernos-a5-b5-a6-passport-regular", "tamanos cuadernos a5 b5 a6 traveler", "Guía de Tamaños de Cuadernos (A4, B5, A5, A6 y Traveler's): Cuál Conviene"],
  ["cuadernos-papel-estilografica", "como-evitar-manchas-grasa-mano-papel", "grasa mano papel tinta estilografica guia", "Por Qué la Tinta Rechaza Ciertas Zonas del Papel (Aceites de la Mano y Hoja Guía)"],
  ["cuadernos-papel-estilografica", "papel-algodon-100-vs-celulosa-virgen", "papel algodon 100 vs celulosa estilografica", "Papel 100% Algodón vs Celulosa Virgen: Tacto, Archivo y Cartas Formales"],
  ["cuadernos-papel-estilografica", "papel-verjurado-laid-vs-liso-caligrafia", "papel verjurado pluma estilografica", "Papel Verjurado (Laid Paper) con Estilográfica: Qué Plumines se Deslizan Mejor"],
  ["cuadernos-papel-estilografica", "tiempo-secado-tinta-segun-papel-plumin", "tiempo secado tinta estilografica papel", "Cómo Calcular y Reducir el Tiempo de Secado Según tu Papel y Plumín"],
  ["cuadernos-papel-estilografica", "cuadernos-papel-reciclado-pluma-estilografica", "papel reciclado sirve para pluma estilografica", "¿Sirve el Papel Reciclado para Pluma Estilográfica? Fibras Cortas y Trucos"],
  ["cuadernos-papel-estilografica", "sistema-travelers-notebook-como-funciona", "como funciona travelers notebook cuadernos", "Sistema Traveler's Notebook: Cómo Combinar Insertos de Papel y Fundas de Cuero"],
  ["cuadernos-papel-estilografica", "como-probar-cuaderno-nuevo-tinta-pluma", "como hacer test de tinta en cuaderno nuevo", "Cómo Hacer un Test de Tinta y Traspaso en la Última Página de un Cuaderno Nuevo"],
  ["cuadernos-papel-estilografica", "conservacion-cuadernos-escritos-tinta-archivo", "como conservar cuadernos escritos a mano", "Cómo Conservar tus Diarios y Cuadernos Escritos con Pluma Durante Décadas"],

  // Cluster 8: Limpieza, Ajuste, Viajes & Mantenimiento (17)
  ["estuches-mantenimiento-accesorios", "como-limpiar-pluma-estilografica-paso-a-paso", "como limpiar una pluma estilografica", "Cómo Limpiar una Pluma Estilográfica Paso a Paso (Mantenimiento y Cambio de Color)"],
  ["estuches-mantenimiento-accesorios", "como-desatascar-pluma-tinta-seca-anos", "como desatascar pluma estilografica tinta seca", "Cómo Desatascar una Pluma Estilográfica con Tinta Seca de Años sin Romperla"],
  ["estuches-mantenimiento-accesorios", "por-que-no-usar-alcohol-limpiar-pluma", "se puede limpiar pluma estilografica con alcohol", "Por Qué NUNCA Debes Usar Alcohol, Acetona ni Agua Caliente en una Pluma"],
  ["estuches-mantenimiento-accesorios", "como-hacer-pen-flush-solucion-limpieza-casera", "como hacer solucion limpieza pluma pen flush", "Cómo Preparar Solución Limpiadora Casera (Pen Flush) Segura para Alimentadores"],
  ["estuches-mantenimiento-accesorios", "como-usar-pera-goma-limpiar-estilografica", "pera de goma limpiar pluma estilografica", "Cómo Usar una Pera de Goma para Limpiar Cualquier Estilográfica en 30 Segundos"],
  ["estuches-mantenimiento-accesorios", "engrasar-piston-twsbi-pelikan-silicona", "como engrasar piston twsbi pelikan grasa silicona", "Cómo Engrasar el Pistón de una TWSBI o Pelikan con Grasa de Silicona Pura"],
  ["estuches-mantenimiento-accesorios", "por-que-mi-pluma-corta-el-trazo-soluciones", "por que mi pluma estilografica corta el trazo", "Por Qué mi Pluma Estilográfica Corta el Trazo o Falla al Arrancar (7 Causas)"],
  ["estuches-mantenimiento-accesorios", "por-que-gotea-pluma-estilografica-burping", "por que gotea mi pluma estilografica burping", "Por Qué Gotea o Suda Tinta una Pluma Estilográfica (Efecto Burping y Soluciones)"],
  ["estuches-mantenimiento-accesorios", "viajar-en-avion-con-pluma-estilografica", "viajar en avion con pluma estilografica fugas", "Viajar en Avión con Pluma Estilográfica: Cómo Evitar Fugas por Presión en Cabina"],
  ["estuches-mantenimiento-accesorios", "como-guardar-plumas-estilograficas-largo-plazo", "como guardar plumas estilograficas sin usar", "Cómo Guardar Plumas Estilográficas que No Vas a Usar Durante Meses"],
  ["estuches-mantenimiento-accesorios", "como-quitar-manchas-tinta-estilografica", "como quitar manchas tinta estilografica manos ropa", "Cómo Eliminar Manchas de Tinta Estilográfica de Manos, Ropa y Madera"],
  ["estuches-mantenimiento-accesorios", "como-alinear-gavilanes-plumin-lupa", "como alinear gavilanes plumin rasca papel", "Plumín que Rasca el Papel: Cómo Comprobar y Alinear los Gavilanes con Lupa 10x"],
  ["estuches-mantenimiento-accesorios", "que-es-babys-bottom-en-un-plumin", "que es babys bottom plumin solucion", "Qué es el Baby's Bottom en un Plumín Nuevo y Cómo Diagnosticarlo"],
  ["estuches-mantenimiento-accesorios", "como-ajustar-flujo-plumin-seco-humedo", "como hacer escribir mas humeda una pluma", "Cómo Aumentar o Reducir el Flujo de un Plumín de Forma Segura con Lámina de Latón"],
  ["estuches-mantenimiento-accesorios", "como-usar-limpiador-ultrasonico-plumas", "limpiador ultrasonico para plumas estilograficas", "Limpiador Ultrasónico en Estilográficas: Qué Piezas Pueden Entrar y Cuáles No"],
  ["estuches-mantenimiento-accesorios", "como-cuidar-patina-plumas-laton-cobre", "como cuidar limpiar patina pluma laton cobre", "Cómo Cuidar, Acelerar o Pulir la Pátina Natural en Plumas de Latón y Cobre"],
  ["estuches-mantenimiento-accesorios", "como-pulir-aranazos-resina-estilografica", "como pulir aranazos pluma resina acrilica", "Cómo Pulir Microarañazos en Plumas de Resina Acrílica y Evitar Grietas"],
];

if (TX_RAW.length !== 160) {
  throw new Error(`Expected 160 transactional entries, got ${TX_RAW.length}`);
}
if (INFO_RAW.length !== 140) {
  throw new Error(`Expected 140 informational entries, got ${INFO_RAW.length}`);
}

const CLUSTERS = [
  "estilograficas-iniciacion",
  "estilograficas-lujo-coleccion",
  "boligrafos-rollerballs-premium",
  "tintas-estilograficas",
  "cartuchos-convertidores-recambios",
  "caligrafia-lettering",
  "cuadernos-papel-estilografica",
  "estuches-mantenimiento-accesorios",
];

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function cleanTrim(str, max = 154) {
  if (str.length <= max) return str;
  const cut = str.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 90 ? cut.slice(0, lastSpace) : cut).replace(/[,:;.\-–—]+$/, "") + ".";
}

function makeMetaDescription(type, subtype, title, keyword, brands) {
  const shortTitle = title.split(":")[0].trim();
  if (type === "transactional") {
    const sample = (brands || []).slice(0, 2).join(" y ");
    if (subtype === "single-product") {
      return cleanTrim(
        `Análisis técnico de ${shortTitle}: especificaciones, compatibilidad de cartuchos, pros, contras y alternativas reales en Amazon (${sample}).`
      );
    }
    if (subtype === "vs-comparison") {
      return cleanTrim(
        `Comparativa ${shortTitle}: plumín, sistema de carga, ergonomía, recambios y precio en Amazon España y USA/Latam con veredicto claro.`
      );
    }
    if (subtype === "brand") {
      return cleanTrim(
        `Guía de ${keyword}: comparamos ${sample} y las gamas actuales en Amazon con tabla técnica, compatibilidad y recomendaciones honestas.`
      );
    }
    return cleanTrim(
      `Ranking de ${keyword}: comparamos ${sample} en Amazon España y USA/Latam con tabla técnica, criterios de compra y pros y contras.`
    );
  }
  return cleanTrim(
    `Guía práctica sobre ${keyword}: explicación directa, tabla técnica, errores habituales y consejos de escritura fina en MiPluma.top.`
  );
}

// Build normalized raw items
const txItems = TX_RAW.map(([subtype, cluster, slug, primaryKeyword, title, brands]) => ({
  type: "transactional",
  transactionalSubtype: subtype,
  cluster,
  slug,
  primaryKeyword,
  secondaryKeywords: [
    ...brands.slice(0, 3).map((b) => b.toLowerCase()),
    "amazon espana",
    "comparativa plumas",
  ].slice(0, 5),
  searchIntentSummary:
    subtype === "single-product"
      ? `Reseña comercial profunda del modelo ${brands[0]} en Amazon`
      : subtype === "vs-comparison"
        ? `Comparativa directa de decisión entre ${brands[0]} y ${brands[1]}`
        : subtype === "brand"
          ? `Guía comercial de catálogo y gamas de la marca ${brands[0]}`
          : subtype === "product-type"
            ? `Selección comercial especializada para ${primaryKeyword}`
            : `Ranking pilar de los mejores productos de ${primaryKeyword}`,
  title,
  metaDescription: makeMetaDescription("transactional", subtype, title, primaryKeyword, brands),
  amazonBrandsModels: brands,
  minWords: 1100,
  targetWords: "1200-1800",
  requiresImage: VISUAL_20.has(slug),
  uniqueVisualBrief: VISUAL_20.get(slug) || null,
}));

const infoItems = INFO_RAW.map(([cluster, slug, primaryKeyword, title]) => ({
  type: "informational",
  transactionalSubtype: null,
  cluster,
  slug,
  primaryKeyword,
  secondaryKeywords: [
    primaryKeyword.split(" ").slice(0, 3).join(" "),
    "guia pluma estilografica",
    "consejos escritura",
    "compatibilidad plumas",
  ],
  searchIntentSummary: `Guía educativa y solución práctica sobre ${primaryKeyword}`,
  title,
  metaDescription: makeMetaDescription("informational", null, title, primaryKeyword, []),
  amazonBrandsModels: [],
  minWords: 850,
  targetWords: "900-1300",
  requiresImage: false,
  uniqueVisualBrief: null,
}));

// Verify all 20 visual slugs matched
const matchedVisual = txItems.filter((i) => i.requiresImage).length;
if (matchedVisual !== 20) {
  const present = new Set(txItems.map((i) => i.slug));
  const missing = [...VISUAL_20.keys()].filter((k) => !present.has(k));
  throw new Error(`Expected 20 visual articles matched, got ${matchedVisual}. Missing: ${missing.join(", ")}`);
}

// ============================================================================
// SELECT EXACTLY 60 DAY-1 INDEXED ARTICLES (20%):
// - All 20 transactional with requiresImage === true
// - 16 additional transactional without image (balanced across clusters)
// - 24 informational (3 per cluster)
// Ensuring 7-8 active articles in every one of the 8 clusters on Day 1!
// ============================================================================
const day1Set = new Set();

// 1) All 20 visual TX
for (const item of txItems) {
  if (item.requiresImage) day1Set.add(item.slug);
}

// 2) Add 3 informational per cluster = 24 info
for (const c of CLUSTERS) {
  const cInfos = infoItems.filter((i) => i.cluster === c);
  for (const picked of cInfos.slice(0, 3)) {
    day1Set.add(picked.slug);
  }
}

// 3) Add 16 more non-image TX prioritizing clusters with fewest Day-1 articles (target 7-8/cluster)
const clusterDay1Count = (c) =>
  [...txItems, ...infoItems].filter((i) => i.cluster === c && day1Set.has(i.slug)).length;

const remainingNonImgTx = txItems.filter((i) => !day1Set.has(i.slug));
let extraTxAdded = 0;
while (extraTxAdded < 16) {
  const sortedClusters = [...CLUSTERS].sort((a, b) => clusterDay1Count(a) - clusterDay1Count(b));
  let pickedAny = false;
  for (const c of sortedClusters) {
    if (extraTxAdded >= 16) break;
    const cand = remainingNonImgTx.find(
      (i) => i.cluster === c && !day1Set.has(i.slug)
    );
    if (cand) {
      day1Set.add(cand.slug);
      extraTxAdded++;
      pickedAny = true;
    }
  }
  if (!pickedAny) break;
}

if (day1Set.size !== 60) {
  throw new Error(`Expected 60 Day-1 articles, got ${day1Set.size}`);
}

// ============================================================================
// SCHEDULE 240 VAULT ARTICLES ROUND-ROBIN AT EXACTLY 2/DAY FOR 120 DAYS
// (1 TX + 1 INFO from distinct clusters where possible, alternating clusters)
// ============================================================================
const vaultTx = txItems.filter((i) => !day1Set.has(i.slug));
const vaultInfo = infoItems.filter((i) => !day1Set.has(i.slug));

// Interleave each queue Round-Robin by cluster
function roundRobinByCluster(list) {
  const buckets = new Map(CLUSTERS.map((c) => [c, []]));
  for (const item of list) buckets.get(item.cluster).push(item);
  const out = [];
  let added = true;
  while (added) {
    added = false;
    for (const c of CLUSTERS) {
      const b = buckets.get(c);
      if (b.length > 0) {
        out.push(b.shift());
        added = true;
      }
    }
  }
  return out;
}

const rrTx = roundRobinByCluster(vaultTx);
const rrInfo = roundRobinByCluster(vaultInfo);

// Pair 2 per day across 120 days (total 240 vault items: 124 TX + 116 INFO)
const vaultScheduled = [];
let dayOffset = 1;
while (rrTx.length > 0 || rrInfo.length > 0) {
  const dateStr = addDays(LAUNCH_DATE, dayOffset);
  let first = null;
  let second = null;

  if (rrTx.length > 0 && rrInfo.length > 0) {
    first = rrTx.shift();
    // Pick an info item from a DIFFERENT cluster if available
    const diffIdx = rrInfo.findIndex((i) => i.cluster !== first.cluster);
    second = diffIdx >= 0 ? rrInfo.splice(diffIdx, 1)[0] : rrInfo.shift();
  } else if (rrTx.length >= 2) {
    first = rrTx.shift();
    const diffIdx = rrTx.findIndex((i) => i.cluster !== first.cluster);
    second = diffIdx >= 0 ? rrTx.splice(diffIdx, 1)[0] : rrTx.shift();
  } else if (rrInfo.length >= 2) {
    first = rrInfo.shift();
    const diffIdx = rrInfo.findIndex((i) => i.cluster !== first.cluster);
    second = diffIdx >= 0 ? rrInfo.splice(diffIdx, 1)[0] : rrInfo.shift();
  } else {
    first = rrTx.shift() || rrInfo.shift();
  }

  if (first) vaultScheduled.push({ ...first, seoStatus: "vault", releaseAt: dateStr });
  if (second) vaultScheduled.push({ ...second, seoStatus: "vault", releaseAt: dateStr });
  dayOffset++;
}

const day1List = [...txItems, ...infoItems]
  .filter((i) => day1Set.has(i.slug))
  .sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return a.cluster.localeCompare(b.cluster);
  })
  .map((i) => ({ ...i, seoStatus: "indexed", releaseAt: LAUNCH_DATE }));

const combined = [...day1List, ...vaultScheduled];
if (combined.length !== 300) {
  throw new Error(`Expected 300 total items, got ${combined.length}`);
}

// Assign safe relatedClusterSlugs (ONLY pointing to releaseAt <= own releaseAt)
const finalPlan = combined.map((item, idx) => {
  const eligibleSameCluster = combined.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  const eligibleOtherDay1 = combined.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster !== item.cluster &&
      other.seoStatus === "indexed"
  );
  const picked = [];
  for (const cand of eligibleSameCluster) {
    if (picked.length < 4) picked.push(cand.slug);
  }
  for (const cand of eligibleOtherDay1) {
    if (picked.length < 5) picked.push(cand.slug);
  }

  return {
    id: idx + 1,
    type: item.type,
    transactionalSubtype: item.transactionalSubtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs: picked,
    amazonBrandsModels: item.amazonBrandsModels,
    minWords: item.minWords,
    targetWords: item.targetWords,
    requiresImage: item.requiresImage,
    uniqueVisualBrief: item.uniqueVisualBrief,
    seoStatus: item.seoStatus,
    releaseAt: item.releaseAt,
    status: "pending",
  };
});

// Save compact 1-line-per-object JSON
const lines = finalPlan.map((obj) => JSON.stringify(obj));
fs.mkdirSync(path.dirname(OUT_PLAN), { recursive: true });
fs.writeFileSync(OUT_PLAN, "[\n" + lines.join(",\n") + "\n]\n", "utf8");

console.log(`Generated data/seo-plan.json with ${finalPlan.length} entries.`);
console.log(`Day-1 indexed: ${day1List.length} | Vault: ${vaultScheduled.length} (${dayOffset - 1} days at 2/day).`);
