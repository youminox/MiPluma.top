"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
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
  formatFetchedAtES,
  type LiveAmazonItem,
  type LiveAmazonVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

export interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  regionOverride?: AmazonRegion;
  liveItem?: LiveAmazonItem | null;
  alternatives?: LiveAmazonItem[];
  variations?: LiveAmazonVariation[];
  variationDimensions?: string[];
  loadingLive?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  regionOverride,
  liveItem = null,
  alternatives = [],
  variations = [],
  variationDimensions = [],
  loadingLive = false,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonRegion>("ES");
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (regionOverride) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setDetectedRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionOverride]);

  const region = regionOverride || detectedRegion;
  const isES = region === "ES";

  const activeVariation =
    isES && variations.length > 1 && selectedVariationAsin
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  useEffect(() => {
    setImgFailed(false);
  }, [selectedVariationAsin, liveItem?.image_large_url, liveItem?.image_medium_url, region]);

  const activeImageUrl = isES
    ? activeVariation?.image_url || liveItem?.image_large_url || liveItem?.image_medium_url || null
    : null;

  const activePriceDisplay = isES
    ? activeVariation?.price_display || liveItem?.price_display || null
    : null;
  const activeListPrice = isES
    ? activeVariation?.list_price_display || liveItem?.list_price_display || null
    : null;
  const activeSavingsPct = isES
    ? activeVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isES
    ? activeVariation
      ? activeVariation.in_stock && !activeVariation.is_out_of_stock
      : Boolean(liveItem?.in_stock && !liveItem?.is_out_of_stock)
    : false;
  const activeOutOfStock = isES
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;

  const hasLivePrice = Boolean(isES && activePriceDisplay);
  const fetchedAtLabel = isES ? formatFetchedAtES(liveItem?.fetched_at) : null;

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
    ? ensurePartnerTag(
        activeVariation?.detail_page_url || liveItem?.detail_page_url,
        fallbackUrl,
        AMAZON_TAG_ES
      )
    : null;

  const inStockAlternatives = isES
    ? alternatives
        .filter((alt) => alt.in_stock && !alt.is_out_of_stock && alt.asin !== liveItem?.asin)
        .slice(0, 3)
    : [];

  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/35 hover:shadow-lg sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {typeof index === "number" && (
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#100d0c] font-mono text-xs font-bold text-[#ece0d8]">
                #{index + 1}
              </span>
            )}
            {product.badge && (
              <span className="inline-flex rounded-full bg-[#c8101a]/10 px-3 py-1 text-xs font-bold text-[#c8101a]">
                {product.badge}
              </span>
            )}
            {hasLivePrice && activeInStock && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-900">
                ✓ En stock
              </span>
            )}
            {isES && activeOutOfStock && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                Temporalmente sin stock
              </span>
            )}
          </div>
          <h3 className="text-xl font-black tracking-tight text-[#100d0c] sm:text-2xl">
            {product.name}
          </h3>
          <p className="text-sm font-semibold text-[#0a2a9c]">
            Ideal para: <span className="font-semibold text-[#100d0c]/80">{product.bestFor}</span>
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-[#ece0d8]/70 p-1 text-[11px] font-bold">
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
      </div>

      {/* Live ES Visual Frame + Live Price Strip (Strict Hybrid Mode) */}
      {(activeImageUrl || hasLivePrice || (isES && loadingLive)) && (
        <div className="mt-5 grid items-center gap-4 rounded-2xl border border-[#100d0c]/10 bg-[#faf5f2] p-4 sm:grid-cols-12">
          {activeImageUrl && !imgFailed ? (
            <div className="sm:col-span-4">
              <a
                href={directEsUrl || fallbackUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="flex h-40 w-full items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-3 transition-transform duration-300 hover:scale-[1.02]"
              >
                <img
                  src={activeImageUrl}
                  alt={activeVariation?.title || liveItem?.title || product.name}
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="max-h-full max-w-full object-contain"
                />
              </a>
            </div>
          ) : null}

          <div className={activeImageUrl && !imgFailed ? "sm:col-span-8 space-y-2.5" : "sm:col-span-12 space-y-2.5"}>
            {liveItem?.title && (
              <p className="line-clamp-2 text-xs font-semibold text-[#100d0c]/70">
                Amazon.es: <span className="text-[#100d0c]">{activeVariation?.title || liveItem.title}</span>
              </p>
            )}

            {hasLivePrice ? (
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-2xl font-black tracking-tight text-[#100d0c]">
                  {activePriceDisplay}
                </span>
                {activeListPrice && activeListPrice !== activePriceDisplay && (
                  <span className="text-sm font-semibold text-[#100d0c]/45 line-through">
                    {activeListPrice}
                  </span>
                )}
                {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                  <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-xs font-black text-white">
                    -{activeSavingsPct}%
                  </span>
                )}
                {activeInStock && (
                  <span className="text-xs font-bold text-emerald-800">✓ En stock</span>
                )}
              </div>
            ) : isES && loadingLive ? (
              <div className="h-6 w-36 animate-pulse rounded-lg bg-[#100d0c]/10" />
            ) : null}

            {/* Interactive GetVariations Selector */}
            {isES && variations.length > 1 && (
              <div className="pt-1">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#100d0c]/60">
                  {variationDimensions.length > 0
                    ? `Opciones disponibles (${variationDimensions.join(" / ")}):`
                    : "Variantes en Amazon.es:"}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {variations.slice(0, 6).map((v) => {
                    const isSelected = activeVariation?.asin === v.asin;
                    return (
                      <button
                        key={v.asin}
                        type="button"
                        onClick={() =>
                          setSelectedVariationAsin((prev) => (prev === v.asin ? null : v.asin))
                        }
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                          isSelected
                            ? "border-[#c8101a] bg-[#c8101a] text-white"
                            : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                        }`}
                      >
                        {v.label}
                        {v.price_display ? ` · ${v.price_display}` : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {hasLivePrice && fetchedAtLabel && (
              <p className="text-[11px] text-[#100d0c]/55">
                Precio y disponibilidad en Amazon.es a {fetchedAtLabel} (sujeto a cambios).
              </p>
            )}
          </div>
        </div>
      )}

      {/* Out-of-stock amber alert + Automatic In-Stock Alternatives */}
      {isES && activeOutOfStock && (
        <div className="mt-4 rounded-2xl border border-amber-400/60 bg-amber-50 p-4">
          <p className="text-xs font-black uppercase tracking-wider text-amber-900">
            ⚠️ Temporalmente sin stock en Amazon.es
          </p>
          <p className="mt-1 text-xs leading-relaxed text-amber-950/80">
            Este acabado concreto figura sin disponibilidad temporalmente.{" "}
            {inStockAlternatives.length > 0
              ? "Aquí tienes alternativas equivalentes verificadas en stock ahora mismo:"
              : "Puedes comprobar otros acabados o plumines directamente en Amazon.es."}
          </p>

          {inStockAlternatives.length > 0 && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {inStockAlternatives.map((alt) => {
                const altUrl = ensurePartnerTag(
                  alt.detail_page_url,
                  `https://www.amazon.es/dp/${alt.asin}?tag=${AMAZON_TAG_ES}`,
                  AMAZON_TAG_ES
                );
                return (
                  <a
                    key={alt.asin}
                    href={altUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex flex-col justify-between rounded-xl border border-amber-900/15 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                  >
                    <div className="flex items-center gap-2.5">
                      {(alt.image_medium_url || alt.image_large_url) && (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#100d0c]/10 bg-white p-1">
                          <img
                            src={alt.image_medium_url || alt.image_large_url || ""}
                            alt={alt.title || "Alternativa en stock"}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      )}
                      <p className="line-clamp-2 text-[11px] font-bold leading-snug text-[#100d0c]">
                        {alt.title || alt.asin}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 pt-1">
                      {alt.price_display ? (
                        <span className="font-mono text-xs font-black text-[#100d0c]">
                          {alt.price_display}
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-emerald-800">✓ En stock</span>
                      )}
                      <span className="text-[11px] font-black text-[#c8101a]">Ver →</span>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      )}

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.keySpecs.map((spec, idx) => (
            <span
              key={idx}
              className="rounded-lg border border-[#100d0c]/10 bg-[#faf5f2] px-2.5 py-1 font-mono text-xs text-[#100d0c]/85"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <p className="mt-4 text-[15px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/60 p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-900">
            Puntos fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.pros || []).map((pro, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#c8101a]/15 bg-[#c8101a]/[0.04] p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
            A tener en cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.cons || []).map((con, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-[#c8101a]">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <span className="text-xs font-semibold text-[#100d0c]/60">
          Enlace verificado de afiliado Amazon · Sin coste extra para ti
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          directUrl={directEsUrl}
          regionOverride={region}
          label={hasLivePrice ? "Ver oferta en Amazon" : "Consultar precio en Amazon"}
        />
      </div>
    </article>
  );
}
