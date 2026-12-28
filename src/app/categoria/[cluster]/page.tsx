import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return { title: "Categoría no encontrada", robots: { index: false, follow: false } };
  const canonicalUrl = `${SITE_URL}/categoria/${cluster.id}/`;
  return {
    title: cluster.seoTitle,
    description: cluster.seoDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: canonicalUrl,
      title: cluster.seoTitle,
      description: cluster.seoDescription,
    },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) notFound();
  const articles = getPublishedArticlesByCluster(cluster.id);

  return (
    <ClusterHubView
      title={cluster.name}
      badge={cluster.badge}
      description={cluster.description}
      articles={articles}
      currentPage={1}
      basePath={`/categoria/${cluster.id}`}
    />
  );
}
