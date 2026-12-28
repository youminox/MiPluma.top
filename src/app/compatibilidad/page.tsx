import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import PenCompatibilityFinder from "@/components/PenCompatibilityFinder";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador de Compatibilidad de Cartuchos, Convertidores y Recambios | ${SITE_DOMAIN}`,
  description:
    "Verifica al instante qué cartuchos, convertidores, tintas o recambios usa tu pluma estilográfica o bolígrafo de Lamy, Parker, Pilot, Kaweco, Pelikan, Waterman, Montblanc, Cross y más.",
  alternates: { canonical: `${SITE_URL}/compatibilidad/` },
};

export default function CompatibilidadPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <div className="pt-16">
      <PenCompatibilityFinder publishedSlugs={publishedSlugs} />
    </div>
  );
}
