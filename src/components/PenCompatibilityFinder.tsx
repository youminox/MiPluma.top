"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  COMPATIBILITY_BRANDS,
  PEN_COMPATIBILITY_DB,
  type InstrumentType,
  type PenCompatibilityEntry,
} from "@/lib/pen-compatibility-data";
import { openChat, PREFILL_COMPAT_EVENT } from "@/lib/chat-constants";

const TYPE_LABELS: Record<InstrumentType | "todos", string> = {
  todos: "Todos",
  estilografica: "Estilográficas",
  boligrafo: "Bolígrafos Premium",
  rollerball: "Rollerballs",
  caligrafia: "Caligrafía",
};

export default function PenCompatibilityFinder({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [selectedBrand, setSelectedBrand] = useState<string>("Todas");
  const [selectedType, setSelectedType] = useState<InstrumentType | "todos">("todos");
  const [query, setQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>(PEN_COMPATIBILITY_DB[0].id);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<{ brand?: string; query?: string }>).detail;
      if (detail?.brand) setSelectedBrand(detail.brand);
      if (detail?.query) setQuery(detail.query);
    };
    window.addEventListener(PREFILL_COMPAT_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_COMPAT_EVENT, onPrefill);
  }, []);

  const filtered = useMemo(() => {
    const q = query
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    return PEN_COMPATIBILITY_DB.filter((entry) => {
      if (selectedBrand !== "Todas" && entry.brand !== selectedBrand) return false;
      if (selectedType !== "todos" && entry.type !== selectedType) return false;
      if (!q) return true;
      const hay = `${entry.brand} ${entry.model} ${entry.standardType} ${entry.cartridges} ${entry.converterOrRefill}`
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      return hay.includes(q);
    });
  }, [selectedBrand, selectedType, query]);

  const activeEntry: PenCompatibilityEntry =
    filtered.find((e) => e.id === selectedId) || filtered[0] || PEN_COMPATIBILITY_DB[0];

  const activeRelated = activeEntry.relatedSlugs.filter((s) => publishedSet.has(s));

  return (
    <section
      id="compatibilidad"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Buscador Interactivo · Cartuchos, Convertidores y Recambios
          </span>
          <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
            ¿Qué recambio lleva tu pluma?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
            Elige tu marca y modelo exacto para comprobar al instante si usa formato propietario,
            estándar internacional corto/largo, émbolo integrado o recambio ISO 12757-2 (Parker G2)
            sin equivocarte al comprar en Amazon.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-8 rounded-[1.75rem] border border-[#100d0c]/12 bg-[#f6eee9] p-5 sm:p-6">
          <div className="grid gap-4 md:grid-cols-12">
            <div className="md:col-span-5">
              <label
                htmlFor="pen-search-input"
                className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70"
              >
                Buscar modelo, marca o código (ej. Z28, CON-40, G2)
              </label>
              <input
                id="pen-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ej. Lamy Safari, Kaweco Sport, Pilot MR, Parker Jotter..."
                className="mt-2 w-full rounded-xl border border-[#100d0c]/18 bg-white px-4 py-3 text-sm font-semibold text-[#100d0c] placeholder:text-[#100d0c]/45 focus:border-[#c8101a] focus:outline-none"
              />
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="pen-brand-select"
                className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70"
              >
                Marca ({COMPATIBILITY_BRANDS.length} fabricantes)
              </label>
              <select
                id="pen-brand-select"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#100d0c]/18 bg-white px-4 py-3 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
              >
                <option value="Todas">Todas las marcas</option>
                {COMPATIBILITY_BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                Tipo de instrumento
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(Object.keys(TYPE_LABELS) as Array<InstrumentType | "todos">).map((tp) => (
                  <button
                    key={tp}
                    type="button"
                    onClick={() => setSelectedType(tp)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                      selectedType === tp
                        ? "bg-[#100d0c] text-[#ece0d8]"
                        : "border border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                    }`}
                  >
                    {TYPE_LABELS[tp]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick model pills */}
          <div className="mt-5 flex flex-wrap gap-2 border-t border-[#100d0c]/10 pt-4">
            {filtered.length === 0 ? (
              <p className="text-sm font-semibold text-[#c8101a]">
                No encontramos ese modelo exacto en el listado rápido. Pregúntale a nuestro{" "}
                <button
                  type="button"
                  onClick={() => openChat(`¿Qué cartucho, convertidor o recambio usa ${query}?`)}
                  className="underline"
                >
                  Asesor MiPluma IA
                </button>
                .
              </p>
            ) : (
              filtered.map((item) => {
                const isSelected = item.id === activeEntry.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      isSelected
                        ? "bg-[#c8101a] text-white shadow-sm"
                        : "border border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
                    }`}
                  >
                    {item.brand} · {item.model}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Selected Model Compatibility Dossier */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-[#100d0c]/15 bg-[#100d0c] p-6 text-[#ece0d8] sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#c8101a] px-3 py-1 font-mono text-[11px] font-bold uppercase text-white">
                {activeEntry.brand}
              </span>
              <span className="rounded-full bg-white/12 px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#ece0d8]">
                {activeEntry.standardType}
              </span>
            </div>

            <h3 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
              {activeEntry.brand} {activeEntry.model}
            </h3>

            <dl className="mt-6 space-y-4 text-sm leading-relaxed">
              <div className="rounded-2xl bg-white/[0.06] p-4">
                <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff9da2]">
                  Cartuchos compatibles
                </dt>
                <dd className="mt-1.5 text-[#ece0d8]/92">{activeEntry.cartridges}</dd>
              </div>

              <div className="rounded-2xl bg-white/[0.06] p-4">
                <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff9da2]">
                  Convertidor / Recambio exacto
                </dt>
                <dd className="mt-1.5 text-[#ece0d8]/92">{activeEntry.converterOrRefill}</dd>
              </div>

              <div className="rounded-2xl bg-white/[0.06] p-4">
                <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff9da2]">
                  Plumín / Punta y Repuestos
                </dt>
                <dd className="mt-1.5 text-[#ece0d8]/92">{activeEntry.nibOrTipInfo}</dd>
              </div>

              <div className="rounded-2xl bg-white/[0.06] p-4">
                <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff9da2]">
                  Tintas recomendadas
                </dt>
                <dd className="mt-1.5 text-[#ece0d8]/92">{activeEntry.recommendedInks}</dd>
              </div>
            </dl>

            <div className="mt-5 rounded-2xl border border-[#c8101a]/50 bg-[#c8101a]/15 p-4 text-sm text-white">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ffb4b8]">
                Alerta técnica verificada
              </p>
              <p className="mt-1 leading-relaxed">{activeEntry.criticalAlert}</p>
            </div>
          </div>

          {/* Actionable Amazon Buy Links & Related Guides */}
          <div className="flex flex-col justify-between gap-6 rounded-[2rem] border border-[#100d0c]/12 bg-[#ece0d8] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                Recambios y Consumibles Exactos en Amazon
              </p>
              <h4 className="mt-2 text-2xl font-black tracking-tight text-[#100d0c]">
                Compra sin error de formato
              </h4>
              <p className="mt-2 text-sm text-[#100d0c]/75">
                Enlaces directos geolocalizados a Amazon España y Amazon USA/Latam con la
                referencia exacta de este modelo.
              </p>

              <div className="mt-5 space-y-3">
                {activeEntry.buyItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-3 rounded-2xl border border-[#100d0c]/12 bg-white p-4"
                  >
                    <div>
                      <p className="font-black text-[#100d0c]">{item.label}</p>
                      <p className="font-mono text-xs text-[#100d0c]/65">{item.spec}</p>
                    </div>
                    <AmazonButton
                      queryES={item.queryES}
                      queryUS={item.queryUS}
                      label="Ver en Amazon"
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-[#100d0c]/12 pt-5">
              {activeRelated.length > 0 && (
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                    Guías relacionadas activas
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeRelated.map((slug) => (
                      <Link
                        key={slug}
                        href={`/${slug}/`}
                        className="rounded-full border border-[#100d0c]/18 bg-white px-3 py-1 text-xs font-bold text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
                      >
                        Leer guía →
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  openChat(
                    `Tengo una ${activeEntry.brand} ${activeEntry.model}. ¿Qué tinta y papel me recomiendas para que escriba suave sin traspasar?`
                  )
                }
                className="w-full rounded-full border-2 border-[#100d0c] bg-transparent px-4 py-2.5 text-xs font-black text-[#100d0c] transition-colors hover:bg-[#100d0c] hover:text-[#ece0d8]"
              >
                ¿Otra versión o duda? Preguntar al Asesor IA →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
