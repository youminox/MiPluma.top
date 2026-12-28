"use client";

import { useEffect, useRef } from "react";
import { scrollToCompatibility } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelPenShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="instrumentos" ref={sectionRef}>
      {/* Self-drawing Continuous Crimson Ink Thread */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="instrumentos-inner">
        <h2
          className="ravel-h"
          style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}
        >
          Dos mundos.
          <br />
          Un mismo pulso.
        </h2>

        {/* Row 1: Everyday & Demonstrator Fountain Pen (#companera-diaria) */}
        <article id="companera-diaria" className="row">
          <div ref={visual1Ref} className="row-visual">
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de pluma estilográfica demostradora de uso diario con depósito de tinta azul cobalto visible y cuaderno de puntos"
            >
              {/* Open dot-grid notebook */}
              <rect x="64" y="135" width="472" height="350" rx="22" fill="#f7efe8" stroke="#100d0c" strokeWidth="5" />
              <line x1="300" y1="135" x2="300" y2="485" stroke="#100d0c" strokeWidth="2.5" strokeOpacity="0.2" />
              {/* Dot grid marks */}
              {[190, 240, 290, 340, 390, 440].map((y) =>
                [110, 155, 200, 245, 355, 400, 445, 490].map((x) => (
                  <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="#100d0c" fillOpacity="0.22" />
                ))
              )}

              {/* Demonstrator Fountain Pen angled across page */}
              <g transform="translate(300 305) rotate(-32)">
                {/* Barrel transparent housing */}
                <rect x="-215" y="-26" width="265" height="52" rx="18" fill="#ffffff" fillOpacity="0.88" stroke="#100d0c" strokeWidth="4.5" />
                {/* Visible Cobalt Ink Reservoir */}
                <rect x="-155" y="-17" width="165" height="34" rx="10" fill="#0a2a9c" fillOpacity="0.85" />
                {/* Piston mechanism rod */}
                <rect x="-200" y="-8" width="48" height="16" rx="4" fill="#c8101a" />
                <rect x="-228" y="-22" width="26" height="44" rx="8" fill="#100d0c" />
                {/* Ergonomic grip section */}
                <path d="M50 -24 L132 -18 L132 18 L50 24 Z" fill="#1c1715" stroke="#100d0c" strokeWidth="4" />
                {/* Steel Nib */}
                <path d="M132 -14 Q180 -18 228 0 Q180 18 132 14 Z" fill="#dcd6d0" stroke="#100d0c" strokeWidth="3.5" />
                <circle cx="168" cy="0" r="4" fill="#100d0c" />
                <line x1="172" y1="0" x2="226" y2="0" stroke="#100d0c" strokeWidth="2.5" />
              </g>

              {/* Swatch of cobalt writing */}
              <path
                d="M112 432 C165 395, 215 452, 272 418"
                fill="none"
                stroke="#0a2a9c"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="row-copy">
            <h3>La Compañera Diaria.</h3>
            <p>
              Estilográficas ergonómicas y demostradoras pensadas para escribir horas sin fatiga:
              Lamy Safari, Kaweco Sport, Pilot Metropolitan y TWSBI Eco con su convertidor exacto.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToCompatibility({ brand: "Lamy" })}
                className="btn"
              >
                Ver recambio exacto
              </button>
              <a href="/categoria/estilograficas-iniciacion/" className="more">
                Explorar iniciación
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: 14k Gold Nib & Executive Legacy (#legado-oro) */}
        <article id="legado-oro" className="row">
          <div
            className="row-copy row-gold-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>El Legado de Oro.</h3>
            <p>
              Plumines de oro de 14k y 18k, carga por émbolo o vacío y bolígrafos ejecutivos de
              firma: Pelikan Souverän, Pilot Custom 823, Platinum #3776, Parker Sonnet y Montblanc.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToCompatibility({ brand: "Pelikan" })}
                className="btn"
              >
                Comprobar compatibilidad
              </button>
              <a href="/categoria/estilograficas-lujo-coleccion/" className="more">
                Explorar alta gama
              </a>
            </div>
          </div>

          <div
            ref={visual2Ref}
            className="row-visual row-gold-visual"
            style={{ order: 2 }}
          >
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de pluma estilográfica clásica negra con plumín de oro 14k bicolor junto a un tintero de cristal"
            >
              {/* Crystal Inkwell */}
              <rect x="355" y="255" width="165" height="175" rx="26" fill="#0a2a9c" fillOpacity="0.14" stroke="#100d0c" strokeWidth="5" />
              <rect x="374" y="315" width="127" height="96" rx="14" fill="#c8101a" fillOpacity="0.88" />
              <rect x="394" y="198" width="88" height="58" rx="10" fill="#100d0c" />
              <line x1="406" y1="215" x2="470" y2="215" stroke="#c9953b" strokeWidth="4" />

              {/* Classic Cigar Flagship Pen */}
              <g transform="translate(245 315) rotate(-52)">
                <rect x="-210" y="-28" width="280" height="56" rx="28" fill="#100d0c" />
                {/* Gold Cap Rings */}
                <rect x="26" y="-29" width="10" height="58" fill="#d9a441" />
                <rect x="42" y="-29" width="5" height="58" fill="#d9a441" />
                <rect x="-148" y="-29" width="7" height="58" fill="#d9a441" />
                {/* Grip Section */}
                <path d="M70 -24 L134 -18 L134 18 L70 24 Z" fill="#1a1615" />
                {/* Two-tone 14k Gold Nib */}
                <path d="M134 -15 Q186 -22 242 0 Q186 22 134 15 Z" fill="#d9a441" stroke="#100d0c" strokeWidth="3.5" />
                <path d="M148 -8 Q182 -11 215 0 Q182 11 148 8 Z" fill="#ece4dd" />
                <circle cx="176" cy="0" r="4.5" fill="#100d0c" />
                <line x1="180" y1="0" x2="240" y2="0" stroke="#100d0c" strokeWidth="2.5" />
              </g>

              {/* Golden Seal Stamp */}
              <circle cx="145" cy="445" r="42" fill="#7a4a00" fillOpacity="0.16" stroke="#7a4a00" strokeWidth="3.5" />
              <text x="145" y="453" textAnchor="middle" fill="#7a4a00" fontSize="22" fontWeight="900">
                14K
              </text>
            </svg>
          </div>
        </article>
      </div>
    </section>
  );
}
