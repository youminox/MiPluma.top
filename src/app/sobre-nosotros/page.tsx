import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description: `Conoce el propósito editorial y la metodología técnica de evaluación de plumas estilográficas, tintas y recambios de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8]">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3 py-1 font-mono text-[11px] font-bold uppercase text-white">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            Sobre Nosotros y Cómo Evaluamos Cada Pluma
          </h1>
          <p className="mt-3 text-sm text-[#ece0d8]/80">
            {SITE_DOMAIN} — Guía especializada en español respaldada por {LEGAL_OWNER.name}.
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[15.5px] leading-relaxed text-[#100d0c]/85 sm:p-10">
          <h2 className="text-2xl font-black text-[#100d0c]">Nuestra Misión</h2>
          <p>
            <strong>{SITE_DOMAIN}</strong> nació para resolver un problema real al comprar
            instrumentos de escritura fina por internet: la confusión entre formatos de cartuchos y
            convertidores (europeos, japoneses y propietarios), las diferencias de ancho de plumín
            entre marcas alemanas y japonesas, y la elección de papeles que soporten tinta líquida sin
            ramificación ni traspaso.
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">Cómo Investigamos y Evaluamos los Productos</h2>
          <ul className="space-y-3">
            <li>
              <strong>1. Compatibilidad real de consumibles:</strong> Comprobamos medidas físicas de
              boca (2.4 mm estándar internacional, 3.4 mm chino, formatos propietarios Lamy/Pilot/Parker/Platinum/Sailor/Cross
              y recambios ISO 12757-2 Parker G2).
            </li>
            <li>
              <strong>2. Ergonomía y desempeño del plumín:</strong> Analizamos peso con y sin
              capuchón posteado, diámetro de la sección de agarre, constancia de flujo y nivel de
              retroalimentación táctil (<em>feedback</em>).
            </li>
            <li>
              <strong>3. Relación valor-durabilidad:</strong> Contrastamos alternativas reales en
              Amazon España y Amazon USA/Latam para recomendar únicamente modelos con disponibilidad
              estable y repuestos accesibles.
            </li>
          </ul>

          <p>
            Este proyecto editorial es propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}). Si tienes sugerencias o detectas un modelo nuevo que debamos
            añadir al buscador de compatibilidad, escríbenos a{" "}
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
