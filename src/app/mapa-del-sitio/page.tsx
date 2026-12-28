import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio | ${SITE_DOMAIN}`,
  description:
    "Índice HTML completo de páginas clave, categorías, buscador de compatibilidad y artículos publicados actualmente en MiPluma.top.",
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap space-y-10">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3 py-1 font-mono text-[11px] font-bold uppercase text-white">
            Índice HTML Rastreado
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-5xl">
            Mapa del Sitio · {SITE_DOMAIN}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#ece0d8]/80">
            Acceso directo a todas las secciones, categorías y {published.length} publicaciones
            activas e indexables de nuestra guía de escritura fina y compatibilidad.
          </p>
        </header>

        <div className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-black text-[#100d0c]">Secciones Principales</h2>
          <ul className="mt-4 grid gap-2.5 text-sm font-bold text-[#100d0c] sm:grid-cols-2 lg:grid-cols-3">
            <li><Link href="/" className="hover:text-[#c8101a] underline">Inicio · MiPluma.top</Link></li>
            <li><Link href="/compatibilidad/" className="hover:text-[#c8101a] underline">Buscador de Compatibilidad</Link></li>
            <li><Link href="/guias/" className="hover:text-[#c8101a] underline">Todas las Guías y Comparativas</Link></li>
            <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c8101a] underline">Carlos Eden Lingan Borja (Propietario)</Link></li>
            <li><Link href="/sobre-nosotros/" className="hover:text-[#c8101a] underline">Sobre Nosotros y Metodología</Link></li>
            <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c8101a] underline">Aviso de Afiliados de Amazon</Link></li>
            <li><Link href="/politica-de-privacidad/" className="hover:text-[#c8101a] underline">Política de Privacidad</Link></li>
            <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c8101a] underline">Términos y Condiciones</Link></li>
            <li><Link href="/aviso-legal/" className="hover:text-[#c8101a] underline">Aviso Legal y Contacto</Link></li>
          </ul>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {CLUSTERS.map((cluster) => {
            const list = published.filter((a) => a.cluster === cluster.id);
            return (
              <div
                key={cluster.id}
                className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={`/categoria/${cluster.id}/`}
                    className="text-xl font-black text-[#100d0c] hover:text-[#c8101a]"
                  >
                    {cluster.icon} {cluster.name}
                  </Link>
                  <span className="rounded-full bg-[#ece0d8] px-2.5 py-0.5 font-mono text-xs font-bold text-[#100d0c]">
                    {list.length}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[#100d0c]/85">
                  {list.map((art) => (
                    <li key={art.slug}>
                      <Link href={`/${art.slug}/`} className="hover:text-[#c8101a] hover:underline">
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
