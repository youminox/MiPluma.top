"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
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
  formatFetchedAtES,
  type LiveAmazonItem,
} from "@/lib/amazon-creators-client";

interface StarProductConfig {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  specs: string;
  queryES: string;
  queryUS: string;
  reviewSlug: string;
  fallbackImage: string;
}

const STAR_PRODUCTS: StarProductConfig[] = [
  {
    id: "lamy-safari",
    name: "Lamy Safari",
    badge: "Top Iniciación",
    subtitle: "Plástico ABS indestructible y plumines Z50 intercambiables en segundos.",
    specs: "Carga: Lamy T10 / Z28 · Acero Z50",
    queryES: "Lamy Safari pluma estilografica",
    queryUS: "Lamy Safari fountain pen",
    reviewSlug: "lamy-safari",
    fallbackImage: "/images/articles/lamy-safari.webp",
  },
  {
    id: "pilot-metropolitan",
    name: "Pilot Metropolitan (MR)",
    badge: "Calidad-Precio",
    subtitle: "Cuerpo metálico de latón lacado y punto fino japonés de precisión milimétrica.",
    specs: "Carga: Internacional (UE) / Pilot (US)",
    queryES: "Pilot MR Metropolitan pluma estilografica",
    queryUS: "Pilot Metropolitan fountain pen",
    reviewSlug: "pilot-metropolitan-mr",
    fallbackImage: "/images/articles/pilot-metropolitan-mr.webp",
  },
  {
    id: "kaweco-classic-sport",
    name: "Kaweco Classic Sport",
    badge: "Icono de Bolsillo",
    subtitle: "Diseño octogonal compacto de 10,5 cm cerrada que se despliega en mano.",
    specs: "Carga: Internacional corto · Kaweco Mini",
    queryES: "Kaweco Classic Sport pluma estilografica",
    queryUS: "Kaweco Classic Sport fountain pen",
    reviewSlug: "kaweco-classic-sport",
    fallbackImage: "/images/articles/kaweco-classic-sport.webp",
  },
  {
    id: "twsbi-eco",
    name: "TWSBI Eco",
    badge: "Émbolo Demostradora",
    subtitle: "Carga directa de tintero con gran depósito visible y sellado hermético.",
    specs: "Carga: Émbolo integrado · Acero JoWo",
    queryES: "TWSBI Eco pluma estilografica",
    queryUS: "TWSBI Eco fountain pen",
    reviewSlug: "twsbi-eco",
    fallbackImage: "/images/articles/twsbi-eco.webp",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [loading, setLoading] = useState(false);
  const [searches, setSearches] = useState<Record<string, LiveAmazonItem[]>>({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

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

  useEffect(() => {
    if (region !== "ES") return;
    let cancelled = false;
    setLoading(true);
    fetchAmazonCreatorsBundle({
      searchQueries: STAR_PRODUCTS.map((p) => p.queryES),
      partnerTag: AMAZON_TAG_ES,
    })
      .then((res) => {
        if (!cancelled && res.ok) {
          setSearches(res.searches);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [region]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return null;
    for (const p of STAR_PRODUCTS) {
      const first = searches[p.queryES]?.[0];
      if (first?.price_display && first.fetched_at) {
        return formatFetchedAtES(first.fetched_at);
      }
    }
    return null;
  }, [region, searches]);

  return (
    <section
      id="vitrina-amazon"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#f6eee9] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Selección Estrella · Catálogo Verificado en Amazon
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-5xl">
              4 plumas imprescindibles hoy.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#100d0c]/80">
              Las cuatro estilográficas más recomendadas por nuestra comunidad y pruebas de
              escritura: consulta disponibilidad directa en Amazon España o USA/Latam.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/15 bg-white p-1 text-xs font-bold shadow-xs">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "ES"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🇪🇸 Amazon.es
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "US"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🌎 Amazon.com
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STAR_PRODUCTS.map((item) => {
            const isES = region === "ES";
            const hits = isES ? searches[item.queryES] || [] : [];
            const liveItem = hits[0] || null;
            const liveImg = isES
              ? liveItem?.image_large_url || liveItem?.image_medium_url || null
              : null;
            const useLiveImg = Boolean(liveImg && !brokenImages[item.id]);
            const hasLivePrice = Boolean(isES && liveItem?.price_display);
            const fallbackHref = buildAmazonAffiliateUrl(
              { queryES: item.queryES, queryUS: item.queryUS },
              region
            );
            const href = isES
              ? ensurePartnerTag(liveItem?.detail_page_url, fallbackHref, AMAZON_TAG_ES)
              : fallbackHref;
            const inStockAlt =
              isES && liveItem?.is_out_of_stock
                ? hits.find((h) => h.in_stock && !h.is_out_of_stock && h.asin !== liveItem.asin) ||
                  null
                : null;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {item.badge}
                    </span>
                    {hasLivePrice && liveItem?.in_stock && !liveItem.is_out_of_stock && (
                      <span className="text-[11px] font-bold text-emerald-800">✓ En stock</span>
                    )}
                    {isES && liveItem?.is_out_of_stock && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                        Sin stock
                      </span>
                    )}
                  </div>

                  {/* White-frame HD Amazon image with clean fallback */}
                  <a
                    href={href}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className={`mt-3 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 ${
                      useLiveImg ? "bg-white p-3" : "bg-[#f6eee9]"
                    }`}
                  >
                    <img
                      src={useLiveImg ? liveImg! : item.fallbackImage}
                      alt={item.name}
                      loading="lazy"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className={
                        useLiveImg
                          ? "max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                          : "h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      }
                    />
                  </a>

                  <h3 className="mt-4 text-lg font-black tracking-tight text-[#100d0c]">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-semibold text-[#0a2a9c]">
                    {item.specs}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75">
                    {item.subtitle}
                  </p>

                  {/* Strict Hybrid Mode: Live EUR price ONLY when region === ES and live price_display exists */}
                  {hasLivePrice && liveItem ? (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="text-xl font-black text-[#100d0c]">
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
                          <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-black text-white">
                            -{liveItem.savings_percentage}%
                          </span>
                        )}
                    </div>
                  ) : isES && loading ? (
                    <div className="mt-3 h-5 w-24 animate-pulse rounded bg-[#100d0c]/10" />
                  ) : null}

                  {isES && liveItem?.is_out_of_stock && (
                    <div className="mt-3 rounded-xl border border-amber-400/50 bg-amber-50 p-2.5 text-[11px] text-amber-950">
                      <p className="font-bold">Temporalmente sin stock</p>
                      {inStockAlt && (
                        <a
                          href={ensurePartnerTag(
                            inStockAlt.detail_page_url,
                            `https://www.amazon.es/dp/${inStockAlt.asin}?tag=${AMAZON_TAG_ES}`,
                            AMAZON_TAG_ES
                          )}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 inline-block font-black text-[#c8101a] underline"
                        >
                          Ver alternativa en stock →
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2 border-t border-[#100d0c]/10 pt-4">
                  <a
                    href={href}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-2.5 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                  >
                    <span>
                      {hasLivePrice ? "Ver oferta en Amazon" : "Consultar en Amazon"}
                    </span>
                    <span className="rounded-full bg-black/20 px-1.5 py-0.5 text-[10px]">
                      {isES ? "ES" : "US"}
                    </span>
                  </a>
                  <Link
                    href={`/${item.reviewSlug}/`}
                    className="block text-center text-xs font-bold text-[#100d0c]/75 transition-colors hover:text-[#c8101a]"
                  >
                    Leer análisis completo →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {latestFetchedAt && (
          <p className="mt-5 text-[11px] text-[#100d0c]/60">
            * Precios y disponibilidad en Amazon.es actualizados el {latestFetchedAt}. Como
            Afiliado de Amazon, MiPluma.top obtiene ingresos por las compras adscritas.
          </p>
        )}
      </div>
    </section>
  );
}
