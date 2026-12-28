import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pb-24 pt-36">
      <div className="wrap max-w-2xl text-center">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Error 404
        </p>
        <h1 className="ravel-h mt-4 text-5xl sm:text-7xl">Página no encontrada.</h1>
        <p className="mt-5 text-base leading-relaxed text-[#100d0c]/80">
          La guía o modelo que buscas no existe o todavía no se ha publicado. Explora nuestro
          buscador de compatibilidad o regresa al inicio de MiPluma.top.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn">
            Ir al inicio
          </Link>
          <Link href="/compatibilidad/" className="more">
            Buscador de compatibilidad
          </Link>
        </div>
      </div>
    </section>
  );
}
