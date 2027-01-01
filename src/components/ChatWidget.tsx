"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

export interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  title: string;
  badge?: string | null;
  subtitle?: string | null;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean | null;
  live?: boolean;
  country?: string;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor especializado de MiPluma.top. Dime qué pluma estilográfica, bolígrafo o tinta tienes (o quieres comprar) y te confirmo cartuchos, convertidores, recambios compatibles y el mejor modelo en Amazon.";

const INITIAL_SUGGESTIONS = [
  "¿Qué convertidor y cartuchos usa la Lamy Safari o la Kaweco Sport?",
  "¿Lamy Safari o Pilot Metropolitan para empezar a escribir con estilográfica?",
  "¿Qué cuaderno no traspasa tinta con plumines M y tintas húmedas?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("mipluma-visitor");
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonRegion>;
      if (custom?.detail === "ES" || custom?.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);

    try {
      let vid = localStorage.getItem("mipluma_visitor_id");
      if (!vid) {
        vid = `mp-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("mipluma_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(REGION_EVENT, onRegion);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(product: ChatRecommendedProduct) {
    try {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: visitorId,
          article_slug: product.asin || product.id || "chat-product",
          article_title: product.title,
          category: "chat-amazon-product",
          target_url: product.url,
          page_url: window.location.href,
        }),
      }).catch(() => {});
    } catch {
      // never block navigation
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentRegion = detectUserAmazonRegion();
    setRegion(currentRegion);
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: currentRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba de nuevo en unos segundos o consulta nuestro Buscador Interactivo de Compatibilidad en MiPluma.top/compatibilidad/.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, verifica el recambio exacto de tu pluma en MiPluma.top/compatibilidad/.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#100d0c] px-5 text-sm font-black text-[#ece0d8] shadow-2xl ring-2 ring-[#c8101a] transition-transform duration-300 hover:scale-105 hover:bg-[#c8101a] hover:text-white"
          aria-label="Abrir asesor de plumas estilográficas en línea"
        >
          <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[#c8101a]" />
          <span>Asesor MiPluma IA</span>
        </button>
      ) : (
        <div className="flex h-[560px] w-[min(94vw,410px)] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#ece0d8] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-[#ece0d8]">
            <div>
              <p className="text-sm font-black tracking-tight text-white">
                Asesor Experto · MiPluma.top
              </p>
              <p className="text-[11px] text-[#ece0d8]/70">
                Plumas, tintas y compatibilidad real ·{" "}
                {region === "ES" ? "Amazon.es" : "Amazon.com"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white hover:bg-[#c8101a]"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, idx) => {
              const hasLiveEsPriceInMsg =
                m.role === "assistant" &&
                Array.isArray(m.recommended_products) &&
                m.recommended_products.some(
                  (p) => p.country === "ES" && p.live === true && Boolean(p.price_display)
                );

              return (
                <div
                  key={idx}
                  className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-2.5 leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-[#c8101a] text-white"
                        : "border border-[#100d0c]/10 bg-white text-[#100d0c]"
                    }`}
                  >
                    {m.content}
                  </div>

                  {/* Recommended Amazon product cards (Strict Hybrid Mode) */}
                  {m.role === "assistant" &&
                    Array.isArray(m.recommended_products) &&
                    m.recommended_products.length > 0 && (
                      <div className="mt-2 w-full max-w-[94%] space-y-2">
                        {m.recommended_products.map((prod, pIdx) => {
                          const imgKey = `${idx}-${pIdx}-${prod.asin || prod.title}`;
                          const showLivePrice = Boolean(
                            prod.country === "ES" &&
                              prod.live === true &&
                              prod.price_display
                          );
                          const showImage = Boolean(
                            prod.image_url && !brokenImages[imgKey]
                          );
                          return (
                            <div
                              key={imgKey}
                              className="flex items-center gap-3 rounded-2xl border border-[#100d0c]/12 bg-white p-2.5 shadow-xs"
                            >
                              {showImage && (
                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackProductClick(prod)}
                                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1"
                                >
                                  <img
                                    src={prod.image_url!}
                                    alt={prod.title}
                                    loading="lazy"
                                    onError={() =>
                                      setBrokenImages((prev) => ({
                                        ...prev,
                                        [imgKey]: true,
                                      }))
                                    }
                                    className="max-h-full max-w-full object-contain"
                                  />
                                </a>
                              )}

                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {prod.badge && (
                                    <span className="inline-block rounded-full bg-[#c8101a]/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#c8101a]">
                                      {prod.badge}
                                    </span>
                                  )}
                                  {showLivePrice && prod.in_stock && !prod.is_out_of_stock && (
                                    <span className="text-[10px] font-bold text-emerald-800">
                                      ✓ En stock
                                    </span>
                                  )}
                                  {prod.country === "ES" &&
                                    prod.live === true &&
                                    prod.is_out_of_stock && (
                                      <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-900">
                                        Sin stock
                                      </span>
                                    )}
                                </div>

                                <p className="mt-0.5 line-clamp-2 text-xs font-black leading-snug text-[#100d0c]">
                                  {prod.title}
                                </p>

                                {prod.subtitle && (
                                  <p className="line-clamp-1 text-[11px] text-[#100d0c]/65">
                                    {prod.subtitle}
                                  </p>
                                )}

                                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                                  {showLivePrice ? (
                                    <div className="flex items-baseline gap-1.5">
                                      <span className="font-mono text-xs font-black text-[#100d0c]">
                                        {prod.price_display}
                                      </span>
                                      {prod.list_price_display &&
                                        prod.list_price_display !== prod.price_display && (
                                          <span className="text-[10px] text-[#100d0c]/45 line-through">
                                            {prod.list_price_display}
                                          </span>
                                        )}
                                      {typeof prod.savings_percentage === "number" &&
                                        prod.savings_percentage > 0 && (
                                          <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-black text-white">
                                            -{prod.savings_percentage}%
                                          </span>
                                        )}
                                    </div>
                                  ) : (
                                    <span className="text-[10px] font-semibold text-[#100d0c]/55">
                                      {prod.country === "US" ? "Amazon.com" : "Amazon.es"}
                                    </span>
                                  )}

                                  <a
                                    href={prod.url}
                                    target="_blank"
                                    rel="nofollow sponsored noopener noreferrer"
                                    onClick={() => trackProductClick(prod)}
                                    className="inline-flex items-center rounded-full bg-[#c8101a] px-2.5 py-1 text-[10px] font-black text-white transition-colors hover:bg-[#a90c15]"
                                  >
                                    Ver en Amazon →
                                  </a>
                                </div>
                              </div>
                            </div>
                          );
                        })}

                        {hasLiveEsPriceInMsg && (
                          <p className="px-1 text-[10px] text-[#100d0c]/55">
                            Precios y disponibilidad de Amazon.es sujetos a cambios.
                          </p>
                        )}
                      </div>
                    )}
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#100d0c]/10 bg-white px-4 py-2 text-xs font-bold text-[#100d0c]/60">
                  Verificando compatibilidad y modelos en Amazon...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-[#f6eee9] px-3 py-2">
              {suggestions.slice(0, 2).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#100d0c]/15 bg-white px-3 py-1 text-left text-[11px] font-bold text-[#100d0c] transition-colors hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/12 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Consulta pluma, cartucho o tinta..."
              className="flex-1 rounded-full border border-[#100d0c]/15 bg-[#faf5f2] px-4 py-2 text-sm text-[#100d0c] placeholder:text-[#100d0c]/45 focus:border-[#c8101a] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#c8101a] px-4 text-xs font-black text-white transition-colors hover:bg-[#a90c15] disabled:opacity-40"
            >
              Enviar
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
