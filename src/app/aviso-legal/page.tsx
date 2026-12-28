import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description: `Datos legales del titular ${LEGAL_OWNER.name} y vías de contacto oficial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8]">
          <h1 className="text-3xl font-black text-white sm:text-5xl">Aviso Legal y Contacto</h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Información identificativa y canal directo de atención de {SITE_DOMAIN}.
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[15.5px] leading-relaxed text-[#100d0c]/85 sm:p-10">
          <h2 className="text-2xl font-black text-[#100d0c]">Titularidad del Dominio</h2>
          <ul className="space-y-2">
            <li><strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
            <li>
              <strong>Propietario y responsable editorial:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
            <li>
              <strong>Correo electrónico:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>

          <h2 className="text-2xl font-black text-[#100d0c]">Contacto Directo</h2>
          <p>
            Para consultas editoriales, sugerencias de nuevos modelos para el buscador de
            compatibilidad, avisos de corrección técnica o asuntos legales, escribe directamente a{" "}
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
