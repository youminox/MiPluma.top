"use client";

import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_ASINS_PER_CALL = 10;
const MAX_QUERIES_PER_CALL = 6;
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;

export interface LiveAmazonItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface LiveAmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  partnerTag?: string;
}

export interface AmazonBundleResult {
  ok: boolean;
  live: boolean;
  items: Record<string, LiveAmazonItem>;
  searches: Record<string, LiveAmazonItem[]>;
  dimensions: string[];
  variations: LiveAmazonVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<LiveAmazonItem>>();
const searchCache = new Map<string, CacheEntry<LiveAmazonItem[]>>();
const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: LiveAmazonVariation[] }>
>();
const inflightRequests = new Map<string, Promise<unknown>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
}

function normalizeQuery(q: string): string {
  return q.trim().replace(/\s+/g, " ");
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

async function postAmazonProducts<T>(payload: Record<string, unknown>, dedupeKey: string): Promise<T | null> {
  const existing = inflightRequests.get(dedupeKey);
  if (existing) {
    return (await existing) as T | null;
  }

  const promise = (async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 7500);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      if (!res.ok) return null;
      return (await res.json()) as T;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(dedupeKey);
    }
  })();

  inflightRequests.set(dedupeKey, promise);
  return await promise;
}

export async function fetchAmazonCreatorsBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const partnerTag = req.partnerTag || AMAZON_TAG_ES;
  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set((req.searchQueries || []).map(normalizeQuery).filter(Boolean))
  );
  const cleanVariationAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, LiveAmazonItem> = {};
  const searches: Record<string, LiveAmazonItem[]> = {};
  let dimensions: string[] = [];
  let variations: LiveAmazonVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const hit = getCached(itemCache, `${partnerTag}:${asin}`);
    if (hit) {
      items[asin] = hit;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const hit = getCached(searchCache, `${partnerTag}:${q.toLowerCase()}`);
    if (hit) {
      searches[q] = hit;
    } else {
      missingQueries.push(q);
    }
  }

  let needVariationAsin = "";
  if (cleanVariationAsin) {
    const varHit = getCached(variationsCache, `${partnerTag}:${cleanVariationAsin}`);
    if (varHit) {
      dimensions = varHit.dimensions;
      variations = varHit.variations;
    } else {
      needVariationAsin = cleanVariationAsin;
    }
  }

  if (missingAsins.length === 0 && missingQueries.length === 0 && !needVariationAsin) {
    const hasAny =
      Object.keys(items).length > 0 ||
      Object.values(searches).some((arr) => arr.length > 0) ||
      variations.length > 0;
    return { ok: true, live: hasAny, items, searches, dimensions, variations };
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CALL);
  const queryChunks = chunkArray(missingQueries, MAX_QUERIES_PER_CALL);
  const batchCount = Math.max(asinChunks.length, queryChunks.length, needVariationAsin ? 1 : 0);

  let firstReason: string | undefined;

  const calls: Promise<void>[] = [];
  for (let i = 0; i < batchCount; i++) {
    const batchAsins = asinChunks[i] || [];
    const batchQueries = queryChunks[i] || [];
    const batchVarAsin = i === 0 ? needVariationAsin : "";

    const payload: Record<string, unknown> = {
      action: "bundle",
      country: "ES",
      partner_tag: partnerTag,
      asins: batchAsins,
      search_queries: batchQueries,
    };
    if (batchVarAsin) payload.variation_asin = batchVarAsin;

    const dedupeKey = `bundle:${partnerTag}:${batchAsins.join(",")}|${batchQueries.join("|")}|${batchVarAsin}`;

    calls.push(
      postAmazonProducts<{
        ok?: boolean;
        live?: boolean;
        reason?: string;
        items?: Record<string, LiveAmazonItem>;
        searches?: Record<string, LiveAmazonItem[]>;
        dimensions?: string[];
        variations?: LiveAmazonVariation[];
      }>(payload, dedupeKey).then((res) => {
        if (!res || !res.ok) return;
        if (!firstReason && res.reason) firstReason = res.reason;

        if (res.items && typeof res.items === "object") {
          for (const [asin, item] of Object.entries(res.items)) {
            if (item && item.asin) {
              items[asin] = item;
              setCached(itemCache, `${partnerTag}:${asin}`, item);
            }
          }
        }

        if (res.searches && typeof res.searches === "object") {
          for (const [q, list] of Object.entries(res.searches)) {
            const safeList = Array.isArray(list) ? list : [];
            searches[q] = safeList;
            setCached(searchCache, `${partnerTag}:${q.toLowerCase()}`, safeList);
            for (const it of safeList) {
              if (it?.asin) {
                setCached(itemCache, `${partnerTag}:${it.asin}`, it);
              }
            }
          }
        }

        if (batchVarAsin) {
          const dims = Array.isArray(res.dimensions) ? res.dimensions : [];
          const vars = Array.isArray(res.variations) ? res.variations : [];
          dimensions = dims;
          variations = vars;
          setCached(variationsCache, `${partnerTag}:${batchVarAsin}`, {
            dimensions: dims,
            variations: vars,
          });
        }
      })
    );
  }

  await Promise.all(calls);

  const hasAny =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((arr) => arr.length > 0) ||
    variations.length > 0;

  return {
    ok: true,
    live: hasAny,
    items,
    searches,
    dimensions,
    variations,
    reason: hasAny ? undefined : firstReason,
  };
}

export async function fetchAmazonSearchES(
  query: string,
  limit = 4,
  partnerTag = AMAZON_TAG_ES
): Promise<LiveAmazonItem[]> {
  const clean = normalizeQuery(query);
  if (!clean) return [];

  const cacheKey = `${partnerTag}:${clean.toLowerCase()}`;
  const cached = getCached(searchCache, cacheKey);
  if (cached) return cached.slice(0, limit);

  const res = await postAmazonProducts<{
    ok?: boolean;
    results?: LiveAmazonItem[];
  }>(
    {
      action: "search",
      country: "ES",
      partner_tag: partnerTag,
      keywords: clean,
      limit: Math.min(Math.max(limit, 1), 6),
    },
    `search:${cacheKey}:${limit}`
  );

  const results = Array.isArray(res?.results) ? res.results : [];
  setCached(searchCache, cacheKey, results);
  return results.slice(0, limit);
}

export async function fetchAmazonVariationsES(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: LiveAmazonVariation[] }> {
  const clean = String(asin || "").trim().toUpperCase();
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };

  const cacheKey = `${partnerTag}:${clean}`;
  const cached = getCached(variationsCache, cacheKey);
  if (cached) return cached;

  const res = await postAmazonProducts<{
    ok?: boolean;
    dimensions?: string[];
    variations?: LiveAmazonVariation[];
  }>(
    {
      action: "variations",
      country: "ES",
      partner_tag: partnerTag,
      asin: clean,
    },
    `variations:${cacheKey}`
  );

  const out = {
    dimensions: Array.isArray(res?.dimensions) ? res.dimensions : [],
    variations: Array.isArray(res?.variations) ? res.variations : [],
  };
  setCached(variationsCache, cacheKey, out);
  return out;
}

export function formatFetchedAtES(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Madrid",
    }).format(dt);
  } catch {
    return null;
  }
}

export function ensurePartnerTag(url: string | null | undefined, fallbackUrl: string, tag = AMAZON_TAG_ES): string {
  if (!url) return fallbackUrl;
  try {
    const parsed = new URL(url);
    if (!parsed.searchParams.get("tag")) {
      parsed.searchParams.set("tag", tag);
    }
    return parsed.toString();
  } catch {
    return fallbackUrl;
  }
}
