import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Plumas Estilográficas | ${SITE_DOMAIN}`,
  description:
    "Explora todas nuestras reseñas, rankings y guías técnicas activas sobre plumas estilográficas, bolígrafos de lujo, tintas, compatibilidad, caligrafía y cuadernos.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas"
      badge="Archivo Editorial Activo · MiPluma.top"
      description="Catálogo completo de análisis comerciales y guías técnicas sobre plumas estilográficas, bolígrafos premium, caligrafía, tintas, papel y mantenimiento."
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}
