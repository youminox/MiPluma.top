import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelPenScrollFilm from "@/components/home/RavelPenScrollFilm";
import RavelPenShowcaseSection from "@/components/home/RavelPenShowcaseSection";
import PenCompatibilityFinder from "@/components/PenCompatibilityFinder";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Plumas Estilográficas, Caligrafía y Buscador de Compatibilidad`,
  description:
    "Guía especializada en español sobre plumas estilográficas, bolígrafos premium, caligrafía, tintas y cuadernos. Buscador de compatibilidad de cartuchos, convertidores y recambios para Lamy, Parker, Pilot, Kaweco, Pelikan, Waterman y Montblanc.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Plumas Estilográficas, Tintas y Compatibilidad de Recambios`,
    description:
      "Encuentra el cartucho, convertidor o recambio exacto de tu pluma y descubre análisis reales de modelos en Amazon España y USA/Latam.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Todas las plumas estilográficas usan el mismo cartucho de tinta?",
    a: "No. Aunque marcas europeas como Kaweco, Pelikan, Faber-Castell, Waterman y Diplomat emplean el Estándar Internacional (boca de 2.4 mm), gigantes como Lamy, Pilot, Parker, Platinum, Sailor y Cross utilizan cartuchos y convertidores propietarios exclusivos. Además, modelos de bolsillo como la Kaweco Sport solo admiten formato internacional corto.",
  },
  {
    q: "¿Qué pluma estilográfica conviene más para empezar: Lamy Safari, Pilot Metropolitan o Kaweco Sport?",
    a: "La Lamy Safari destaca por su agarre triangular ergonómico y plumines fácilmente intercambiables; la Pilot Metropolitan (MR) ofrece cuerpo metálico y un punto fino japonés muy preciso ideal para letra pequeña; la Kaweco Classic Sport gana en portabilidad de bolsillo con diseño octogonal icónico.",
  },
  {
    q: "¿Por qué un papel de 120 g/m² a veces traspasa tinta estilográfica mientras el Tomoe River de 52 g/m² aguanta perfectamente?",
    a: "El comportamiento frente a la tinta líquida depende del encolado superficial (sizing) y del prensado de las fibras, no solo del gramaje. Papeles como Rhodia, Clairefontaine, Midori MD y Tomoe River sellan la superficie para evitar ramificación (feathering) y traspaso (bleed-through) incluso con plumines anchos.",
  },
  {
    q: "¿Un recambio Parker G2 sirve para un bolígrafo Pilot G2?",
    a: "No. Pese a compartir el código G2, el estándar Parker G2 (ISO 12757-2) es un recambio metálico universal de 98 mm con corona dentada usado por Parker Jotter, Rotring 600 y Schmidt EasyFLOW 9000, mientras que Pilot G2 es un formato distinto de tinta de gel de 111 mm.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Fountain Pen Film (700svh) + Fixed Ink Seal Rail */}
      <RavelPenScrollFilm />

      {/* 2. Ravel-Style 2-Row Showcase + Self-Drawing Continuous Crimson Ink Thread */}
      <RavelPenShowcaseSection />

      {/* 3. Interactive Cartridge, Converter, Ink & Refill Compatibility Finder */}
      <PenCompatibilityFinder publishedSlugs={publishedSlugs} />

      {/* 3.5. Live Amazon ES Star Products Showcase (Strict Hybrid Mode) */}
      <AmazonHomeShowcase />

      {/* 4. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los análisis comerciales clave de nuestra guía: rankings pilares y pruebas
                  técnicas de los modelos más vendidos de Lamy, Parker, Pilot, Kaweco, Pelikan,
                  TWSBI, Montblanc y cuadernos compatibles en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                      Leer análisis →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 Thematic Writing Silos / Categories */}
      <section
        id="categorias"
        className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24"
      >
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Arquitectura de Silos · 8 Categorías Especializadas
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Explora el universo de la escritura.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Cada categoría agrupa sus rankings pilares, reseñas de modelos concretos, guías de
              marca, comparativas cara a cara y tutoriales técnicos de mantenimiento y caligrafía.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((cluster) => (
              <Link
                key={cluster.id}
                href={`/categoria/${cluster.id}/`}
                data-reveal=""
                className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-[#f6eee9] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a] hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{cluster.icon}</span>
                    <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#ece0d8]">
                      {countByCluster.get(cluster.id) || 0} guías
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black tracking-tight text-[#100d0c] group-hover:text-[#c8101a]">
                    {cluster.shortName}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-[#0a2a9c]">{cluster.badge}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/78">
                    {cluster.description}
                  </p>
                </div>
                <p className="mt-5 text-xs font-black text-[#c8101a]">Explorar categoría →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trending Informational Guides (Google Trends) */}
      {featuredInfos.length > 0 && (
        <section
          id="tendencias"
          className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Caligrafía, Plumines, Mantenimiento y Tendencias
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-5xl">
                  Guías técnicas sin relleno.
                </h2>
              </div>
              <Link href="/guias/" className="more">
                Ver todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#100d0c]/12 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#0a2a9c] hover:shadow-md"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                      Guía Técnica · {art.readTime}
                    </span>
                    <h3 className="mt-2 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#100d0c]/75">
                      {art.metaDescription}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-black text-[#100d0c] group-hover:text-[#c8101a]">
                    Leer guía →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. E-E-A-T Methodology & Home FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex rounded-full bg-[#7a4a00]/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#7a4a00]">
              Cómo Investigamos y Evaluamos
            </span>
            <h2 className="ravel-h text-4xl sm:text-5xl">Rigor técnico real.</h2>
            <p className="text-base leading-relaxed text-[#100d0c]/82">
              Cada reseña y tabla de compatibilidad en {SITE_DOMAIN} contrasta dimensiones reales
              de cartuchos, estándares ISO 12757-2, tolerancias de plumines japoneses frente a
              europeos y pruebas de secado en papel satinado y japonés.
            </p>
            <div className="pt-2">
              <Link href="/sobre-nosotros/" className="more">
                Conoce nuestra metodología editorial
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {HOME_FAQS.map((item, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-2xl border border-[#100d0c]/12 bg-[#f6eee9] p-5 open:border-[#c8101a]/45 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-[#100d0c]">
                  <span>{item.q}</span>
                  <span className="text-[#c8101a] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/82">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
