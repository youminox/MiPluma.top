"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  AMAZON_TAG_ES,
  buildAmazonAffiliateUrl,
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  ensurePartnerTag,
  fetchAmazonCreatorsBundle,
  fetchAmazonSearchES,
  fetchAmazonVariationsES,
  formatFetchedAtES,
  type LiveAmazonItem,
  type LiveAmazonVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [loading, setLoading] = useState(false);
  const [itemsByAsin, setItemsByAsin] = useState<Record<string, LiveAmazonItem>>({});
  const [searchesByQuery, setSearchesByQuery] = useState<Record<string, LiveAmazonItem[]>>({});
  const [variationsByAsin, setVariationsByAsin] = useState<
    Record<string, { dimensions: string[]; variations: LiveAmazonVariation[] }>
  >({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const queryKey = useMemo(
    () =>
      products
        .map((p) => `${p.asinES || ""}|${(p.queryES || p.name || "").trim()}`)
        .join(";;"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) return;

    let cancelled = false;
    setLoading(true);

    const asins = products
      .map((p) => p.asinES?.trim().toUpperCase())
      .filter((a): a is string => Boolean(a && /^[A-Z0-9]{10}$/.test(a)));

    const queries = products
      .filter((p) => !p.asinES)
      .map((p) => (p.queryES || p.name).trim())
      .filter(Boolean);

    const firstAsin = asins[0] || "";

    fetchAmazonCreatorsBundle({
      asins,
      searchQueries: queries,
      variationAsin: firstAsin || undefined,
      partnerTag: AMAZON_TAG_ES,
    })
      .then(async (bundle) => {
        if (cancelled) return;
        setItemsByAsin(bundle.items);
        setSearchesByQuery(bundle.searches);

        const nextVariations: Record<
          string,
          { dimensions: string[]; variations: LiveAmazonVariation[] }
        > = {};

        if (firstAsin && bundle.variations.length > 0) {
          nextVariations[firstAsin] = {
            dimensions: bundle.dimensions,
            variations: bundle.variations,
          };
        }

        // Collect resolved primary ASINs for top products (for GetVariations) & out-of-stock fallback searches
        const resolvedAsinsForVars: string[] = [];
        const oosFallbackQueries: string[] = [];

        for (const prod of products) {
          const q = (prod.queryES || prod.name).trim();
          const primary =
            (prod.asinES && bundle.items[prod.asinES.toUpperCase()]) ||
            (bundle.searches[q] && bundle.searches[q][0]) ||
            null;

          if (
            primary?.asin &&
            !nextVariations[primary.asin] &&
            resolvedAsinsForVars.length < 2
          ) {
            resolvedAsinsForVars.push(primary.asin);
          }

          if (primary?.is_out_of_stock && prod.asinES && !bundle.searches[q]?.length && q) {
            oosFallbackQueries.push(q);
          }
        }

        if (resolvedAsinsForVars.length > 0) {
          const varResults = await Promise.all(
            resolvedAsinsForVars.map(async (asin) => ({
              asin,
              data: await fetchAmazonVariationsES(asin, AMAZON_TAG_ES),
            }))
          );
          if (!cancelled) {
            for (const vr of varResults) {
              if (vr.data.variations.length > 1) {
                nextVariations[vr.asin] = vr.data;
              }
            }
          }
        }

        if (!cancelled && Object.keys(nextVariations).length > 0) {
          setVariationsByAsin((prev) => ({ ...prev, ...nextVariations }));
        }

        if (oosFallbackQueries.length > 0) {
          const altResults = await Promise.all(
            oosFallbackQueries.slice(0, 3).map(async (q) => ({
              q,
              items: await fetchAmazonSearchES(q, 4, AMAZON_TAG_ES),
            }))
          );
          if (!cancelled) {
            setSearchesByQuery((prev) => {
              const updated = { ...prev };
              for (const r of altResults) {
                updated[r.q] = r.items;
              }
              return updated;
            });
          }
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [region, queryKey, products]);

  const resolvedRows = useMemo(() => {
    return products.map((product) => {
      const q = (product.queryES || product.name).trim();
      const searchHits = region === "ES" ? searchesByQuery[q] || [] : [];
      const liveItem =
        region === "ES"
          ? (product.asinES ? itemsByAsin[product.asinES.toUpperCase()] : null) ||
            searchHits[0] ||
            null
          : null;
      const varEntry =
        region === "ES" && liveItem?.asin ? variationsByAsin[liveItem.asin] : undefined;
      return {
        product,
        liveItem,
        alternatives: searchHits,
        variations: varEntry?.variations || [],
        variationDimensions: varEntry?.dimensions || [],
      };
    });
  }, [products, region, itemsByAsin, searchesByQuery, variationsByAsin]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return null;
    for (const row of resolvedRows) {
      if (row.liveItem?.price_display && row.liveItem.fetched_at) {
        return formatFetchedAtES(row.liveItem.fetched_at);
      }
    }
    return null;
  }, [region, resolvedRows]);

  return (
    <section id="modelos-analizados" className="scroll-mt-28 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
            {heading}
          </h2>
          {region === "ES" && (
            <p className="font-mono text-[11px] font-semibold text-[#100d0c]/60">
              {loading
                ? "Consultando catálogo en vivo de Amazon España..."
                : latestFetchedAt
                  ? `Datos verificados con Amazon España · Actualizado: ${latestFetchedAt}`
                  : "Enlaces directos verificados a Amazon España (EUR)"}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Region switcher */}
          <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-white p-1 text-[11px] font-bold shadow-xs">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                region === "ES"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🇪🇸 ES
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                region === "US"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🌎 US·LATAM
            </button>
          </div>

          {/* Cards / Comparison Table toggle */}
          {products.length > 1 && (
            <div
              role="group"
              aria-label="Modo de visualización de modelos"
              className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-white p-1 text-[11px] font-bold shadow-xs"
            >
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  viewMode === "cards"
                    ? "bg-[#c8101a] text-white"
                    : "text-[#100d0c]/75 hover:text-[#100d0c]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  viewMode === "table"
                    ? "bg-[#c8101a] text-white"
                    : "text-[#100d0c]/75 hover:text-[#100d0c]"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          )}
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {resolvedRows.map((row, idx) => (
            <AmazonProductCard
              key={`${row.product.name}-${idx}`}
              product={row.product}
              index={idx}
              regionOverride={region}
              liveItem={row.liveItem}
              alternatives={row.alternatives}
              variations={row.variations}
              variationDimensions={row.variationDimensions}
              loadingLive={loading}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="bg-[#100d0c] text-[#ece0d8]">
              <tr>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Modelo</th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Ideal para</th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                  Especificación clave
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                  {region === "ES" ? "Disponibilidad Amazon.es" : "Amazon USA / Latam"}
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase text-right">
                  Enlace
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#100d0c]/10">
              {resolvedRows.map(({ product, liveItem }, idx) => {
                const isES = region === "ES";
                const imgUrl = isES
                  ? liveItem?.image_medium_url || liveItem?.image_large_url || null
                  : null;
                const hasLivePrice = Boolean(isES && liveItem?.price_display);
                const fallbackUrl = buildAmazonAffiliateUrl(
                  {
                    queryES: product.queryES,
                    queryUS: product.queryUS,
                    asinES: product.asinES,
                    asinUS: product.asinUS,
                  },
                  region
                );
                const directEsUrl = isES
                  ? ensurePartnerTag(liveItem?.detail_page_url, fallbackUrl, AMAZON_TAG_ES)
                  : null;

                return (
                  <tr key={`${product.name}-${idx}`} className="align-middle hover:bg-[#faf5f2]">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {imgUrl && (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
                            <img
                              src={imgUrl}
                              alt={product.name}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          {product.badge && (
                            <span className="inline-block rounded-full bg-[#c8101a]/10 px-2 py-0.5 text-[10px] font-bold text-[#c8101a]">
                              {product.badge}
                            </span>
                          )}
                          <p className="mt-0.5 font-black text-[#100d0c]">{product.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs leading-relaxed text-[#100d0c]/80">
                      {product.bestFor}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-[#100d0c]/75">
                      {product.fillingSystem ||
                        product.nibOrTip ||
                        product.keySpecs?.[0] ||
                        "—"}
                    </td>
                    <td className="px-4 py-4">
                      {hasLivePrice && liveItem ? (
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-baseline gap-1.5">
                            <span className="font-mono text-base font-black text-[#100d0c]">
                              {liveItem.price_display}
                            </span>
                            {liveItem.list_price_display &&
                              liveItem.list_price_display !== liveItem.price_display && (
                                <span className="text-xs text-[#100d0c]/45 line-through">
                                  {liveItem.list_price_display}
                                </span>
                              )}
                            {typeof liveItem.savings_percentage === "number" &&
                              liveItem.savings_percentage > 0 && (
                                <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-black text-white">
                                  -{liveItem.savings_percentage}%
                                </span>
                              )}
                          </div>
                          {liveItem.is_out_of_stock ? (
                            <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                              Temporalmente sin stock
                            </span>
                          ) : liveItem.in_stock ? (
                            <span className="inline-block text-[11px] font-bold text-emerald-800">
                              ✓ En stock
                            </span>
                          ) : null}
                        </div>
                      ) : isES && liveItem?.is_out_of_stock ? (
                        <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                          Temporalmente sin stock
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-[#100d0c]/60">
                          Consultar en tienda
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <AmazonButton
                        queryES={product.queryES}
                        queryUS={product.queryUS}
                        asinES={liveItem?.asin || product.asinES}
                        asinUS={product.asinUS}
                        directUrl={directEsUrl}
                        regionOverride={region}
                        label="Ver en Amazon"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {latestFetchedAt && (
        <p className="text-[11px] leading-relaxed text-[#100d0c]/55">
          * Precios y disponibilidad en Amazon.es consultados el {latestFetchedAt} (hora de
          España). Los precios pueden variar en Amazon en el momento de la compra.
        </p>
      )}
    </section>
  );
}
