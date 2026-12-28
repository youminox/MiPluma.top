import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones | ${SITE_DOMAIN}`,
  description: `Condiciones de uso del sitio web ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8]">
          <h1 className="text-3xl font-black text-white sm:text-5xl">Términos y Condiciones</h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            {SITE_DOMAIN} · Propiedad de {LEGAL_OWNER.name} ({LEGAL_OWNER.address})
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[15.5px] leading-relaxed text-[#100d0c]/85 sm:p-10">
          <h2 className="text-2xl font-black text-[#100d0c]">1. Objeto y Propiedad Intelectual</h2>
          <p>
            El acceso y navegación por <strong>{SITE_DOMAIN}</strong> atribuyen la condición de
            usuario e implican la aceptación de estos términos. Todos los textos, tablas de
            compatibilidad, gráficos SVG, código y fotografías propias son titularidad de{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}. Las marcas
            comerciales mencionadas (como Lamy, Parker, Pilot, Kaweco, Pelikan, Waterman, Montblanc,
            TWSBI, Platinum, Sailor, Rhodia o Clairefontaine) pertenecen a sus respectivos
            propietarios y se citan exclusivamente con fines informativos y comparativos.
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">2. Exactitud de Especificaciones y Precios</h2>
          <p>
            Verificamos cuidadosamente las tablas de compatibilidad de cartuchos, convertidores y
            recambios. No obstante, los fabricantes pueden modificar versiones regionales (como ocurre
            en ediciones europeas frente a norteamericanas) y los precios o disponibilidad en Amazon
            cambian en tiempo real. Confirma siempre el precio y el vendedor final en Amazon antes
            de completar tu compra.
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">3. Contacto</h2>
          <p>
            Para cualquier consulta relacionada con estos términos escribe a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
