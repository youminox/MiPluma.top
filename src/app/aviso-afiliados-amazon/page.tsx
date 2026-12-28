import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description: `Divulgación oficial del Programa de Afiliados de Amazon en ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosAmazonPage() {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8]">
          <h1 className="text-3xl font-black text-white sm:text-5xl">
            Aviso de Afiliados de Amazon
          </h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Transparencia comercial · {SITE_DOMAIN} · {LEGAL_OWNER.name}
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[15.5px] leading-relaxed text-[#100d0c]/85 sm:p-10">
          <div className="rounded-2xl border-l-4 border-[#c8101a] bg-[#f6eee9] p-5 font-bold text-[#100d0c]">
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} (propiedad de {LEGAL_OWNER.name}) obtiene
            ingresos por las compras adscritas que cumplen los requisitos aplicables.
          </div>

          <h2 className="text-2xl font-black text-[#100d0c]">¿Qué significa esto para ti?</h2>
          <p>
            Cuando haces clic en un enlace comercial hacia Amazon España (<code>amazon.es</code>) o
            Amazon Estados Unidos/Latinoamérica (<code>amazon.com</code>) desde nuestras reseñas,
            rankings o el Buscador de Compatibilidad y realizas una compra elegible, Amazon nos
            asigna una pequeña comisión publicitaria. Esto <strong>nunca incrementa el precio</strong>{" "}
            que pagas ni altera las condiciones de envío, devolución o garantía de Amazon.
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">Independencia Editorial</h2>
          <p>
            Los ingresos por afiliación y publicidad financian el mantenimiento técnico del sitio y
            las pruebas comparativas de instrumentos de escritura, tintas y papel. Jamás aceptamos
            pagos de fabricantes para alterar veredictos ni ocultamos inconvenientes reales como
            formatos propietarios restrictivos, holguras de convertidores o problemas de sangrado en
            papel.
          </p>

          <p className="text-sm text-[#100d0c]/70">
            Responsable: {LEGAL_OWNER.name} · {LEGAL_OWNER.address} ·{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
