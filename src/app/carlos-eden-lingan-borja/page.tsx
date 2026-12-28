import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${LEGAL_OWNER.name} (Charlie Lingan) — Propietario y Fundador de ${SITE_DOMAIN}`,
  description: `Conoce a ${LEGAL_OWNER.name} (Charlie Lingan), propietario legal, fundador y responsable editorial de ${SITE_DOMAIN}. Contacto directo, propósito editorial y trayectoria empresarial.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    title: `${LEGAL_OWNER.name} — Fundador y Propietario de ${SITE_DOMAIN}`,
    description: `Responsable editorial y propietario legal de ${SITE_DOMAIN}. Contacto: ${LEGAL_OWNER.email}.`,
  },
};

export default function OwnerProfilePage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/carlos-eden-lingan-borja/#profilepage`,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        name: `${LEGAL_OWNER.name} — Propietario de ${SITE_DOMAIN}`,
        inLanguage: "es",
        mainEntity: {
          "@id": `${SITE_URL}/carlos-eden-lingan-borja/#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/carlos-eden-lingan-borja/#person`,
        name: LEGAL_OWNER.name,
        alternateName: LEGAL_OWNER.shortName,
        email: `mailto:${LEGAL_OWNER.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lima",
          addressCountry: "PE",
        },
        jobTitle: `Fundador y Responsable Editorial de ${SITE_NAME}`,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        sameAs: [LEGAL_OWNER.officialUrl],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <section className="pb-24 pt-28 sm:pt-32">
        <div className="wrap max-w-5xl space-y-10">
          {/* Hero Editorial Card */}
          <header className="relative overflow-hidden rounded-[2.5rem] border border-[#100d0c]/15 bg-[#100d0c] p-8 text-[#ece0d8] shadow-2xl sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#c8101a]/25 blur-3xl"
            />
            <div className="relative z-10 max-w-3xl space-y-5">
              <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                Propietario Legal · Fundador y Responsable Editorial
              </span>
              <h1 className="text-4xl font-black leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl">
                {LEGAL_OWNER.name}
              </h1>
              <p className="text-base leading-relaxed text-[#ece0d8]/85 sm:text-lg">
                Soy el propietario legal, fundador y responsable editorial de{" "}
                <strong>{SITE_DOMAIN}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>.
                Esta página acredita de forma transparente quién respalda el proyecto, el propósito
                con el que publicamos cada comparativa y cómo puedes escribirme directamente.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`mailto:${LEGAL_OWNER.email}`}
                  className="btn text-base"
                >
                  Escribir a {LEGAL_OWNER.email}
                </a>
                <Link href="/compatibilidad/" className="more text-white">
                  Probar el buscador de compatibilidad
                </Link>
              </div>
            </div>
          </header>

          {/* Editorial Purpose */}
          <div className="grid gap-6 md:grid-cols-12">
            <article className="space-y-4 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm md:col-span-7 sm:p-9">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                Propósito Editorial de {SITE_DOMAIN}
              </span>
              <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
                Por qué creamos esta guía especializada sobre plumas estilográficas y escritura fina
              </h2>
              <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
                Cuando alguien compra su primera pluma estilográfica, un bolígrafo ejecutivo para
                regalo o su primer set de caligrafía, casi siempre choca con los mismos problemas:
                cartuchos que no encajan en el cuello del alimentador, convertidores con medidas
                propietarias difíciles de identificar, plumines que resultan mucho más gruesos de lo
                esperado o cuadernos que traspasan la tinta desde la primera línea.
              </p>
              <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
                Creamos <strong>{SITE_DOMAIN}</strong> con un objetivo muy claro y honesto: ayudar a
                los lectores de España y Latinoamérica a resolver esas dudas técnicas desde el primer
                minuto y tomar decisiones de compra inteligentes mediante guías claras, tablas de
                compatibilidad contrastadas y comparativas transparentes de modelos reales.
              </p>
            </article>

            {/* Direct Contact & Compliance Card */}
            <aside className="flex flex-col justify-between space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-[#f6eee9] p-7 md:col-span-5 sm:p-9">
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  Transparencia y Contacto Directo
                </span>
                <h3 className="text-2xl font-black tracking-tight text-[#100d0c]">
                  ¿Tienes dudas o consultas?
                </h3>
                <p className="text-sm leading-relaxed text-[#100d0c]/82">
                  Si necesitas confirmar la compatibilidad de un modelo concreto, sugerir una reseña
                  o plantear cualquier consulta editorial o comercial sobre {SITE_DOMAIN}, puedes
                  escribirme directamente a mi correo personal:
                </p>
                <p className="pt-1">
                  <a
                    href={`mailto:${LEGAL_OWNER.email}`}
                    className="inline-flex items-center gap-2 font-mono text-sm font-black text-[#c8101a] underline decoration-2 underline-offset-4 hover:text-[#100d0c]"
                  >
                    {LEGAL_OWNER.email}
                  </a>
                </p>
              </div>

              <div className="rounded-2xl border border-[#100d0c]/10 bg-white p-4 text-xs leading-relaxed text-[#100d0c]/75">
                <strong>Compromiso AdSense y Amazon Afiliados:</strong> Todas las recomendaciones
                comerciales incluyen enlaces debidamente etiquetados y cumplen con el Acuerdo
                Operativo de Amazon Afiliados y las directrices de calidad de Google.
              </div>
            </aside>
          </div>

          {/* Trajectory & Official Website (H2 with Charlie Lingan + Single External Dofollow Link) */}
          <article className="space-y-5 rounded-[2.25rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
              Trayectoria Empresarial y Respaldo
            </span>
            <h2 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
              Trayectoria de Charlie Lingan y proyectos que respaldan esta publicación
            </h2>
            <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
              Detrás de cada guía y herramienta digital que lanzo existe un trabajo serio de gestión
              empresarial, comercio electrónico y desarrollo de marcas propias desde Lima, Peru. Mi
              recorrido como emprendedor abarca proyectos consolidados como{" "}
              <strong>You Minox</strong>, <strong>Venzzio</strong> y <strong>Proflimsa</strong>, que
              respaldan nuestra visión práctica sobre calidad de producto, atención al cliente y
              transparencia comercial.
            </p>
            <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
              Si deseas conocer más sobre mi trabajo como emprendedor, mis proyectos digitales y mis
              publicaciones, puedes visitar mi sitio web oficial en{" "}
              <a
                href="https://charlielingan.com"
                className="font-black text-[#c8101a] underline decoration-2 underline-offset-4 hover:text-[#100d0c]"
              >
                charlielingan.com
              </a>
              .
            </p>

            <div className="grid gap-4 pt-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5">
                <p className="font-mono text-xs font-bold uppercase text-[#c8101a]">Referencia 01</p>
                <p className="mt-1.5 text-lg font-black text-[#100d0c]">You Minox</p>
                <p className="mt-1 text-xs leading-relaxed text-[#100d0c]/75">
                  Marca y operación especializada enfocada en comercio electrónico y experiencia de
                  cliente.
                </p>
              </div>
              <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5">
                <p className="font-mono text-xs font-bold uppercase text-[#0a2a9c]">Referencia 02</p>
                <p className="mt-1.5 text-lg font-black text-[#100d0c]">Venzzio</p>
                <p className="mt-1 text-xs leading-relaxed text-[#100d0c]/75">
                  Proyecto comercial orientado a producto, posicionamiento de marca y distribución
                  digital.
                </p>
              </div>
              <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5">
                <p className="font-mono text-xs font-bold uppercase text-[#7a4a00]">Referencia 03</p>
                <p className="mt-1.5 text-lg font-black text-[#100d0c]">Proflimsa</p>
                <p className="mt-1 text-xs leading-relaxed text-[#100d0c]/75">
                  Empresa con trayectoria operativa y enfoque en soluciones confiables y suministro
                  profesional.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
