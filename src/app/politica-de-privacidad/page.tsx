import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description: `Política de privacidad, tratamiento de datos, cookies y publicidad en ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaDePrivacidadPage() {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8]">
          <h1 className="text-3xl font-black text-white sm:text-5xl">Política de Privacidad</h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Titular: {LEGAL_OWNER.name} · {LEGAL_OWNER.address} · {LEGAL_OWNER.email}
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[15.5px] leading-relaxed text-[#100d0c]/85 sm:p-10">
          <h2 className="text-2xl font-black text-[#100d0c]">1. Identidad del Responsable</h2>
          <p>
            El presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad y responsabilidad de{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>,
            con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            . Puedes consultar información ampliada en la página del titular{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>
            .
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">2. Datos que Recopilamos y Finalidad</h2>
          <p>
            {SITE_DOMAIN} no exige registro ni contraseñas para leer sus análisis ni usar el
            Buscador de Compatibilidad. Únicamente almacenamos preferencias locales en el navegador
            (como tu selección de tienda Amazon España o USA/Latam) y las consultas que decides
            enviar voluntariamente a través del chat de asistencia en línea para responder tus dudas
            técnicas sobre plumas, tintas y recambios.
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">3. Publicidad (Google AdSense) y Afiliación de Amazon</h2>
          <p>
            Este sitio utiliza Google AdSense para mostrar anuncios relevantes y participa en el
            Programa de Afiliados de Amazon. Proveedores terceros, incluido Google, utilizan cookies
            para mostrar anuncios basados en visitas anteriores del usuario a este u otros sitios web.
            Los usuarios pueden inhabilitar la publicidad personalizada accediendo a la Configuración
            de Anuncios de Google.
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">4. Derechos del Usuario</h2>
          <p>
            Puedes solicitar el acceso, rectificación o supresión de cualquier consulta enviada por
            correo o chat escribiendo directamente a{" "}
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
