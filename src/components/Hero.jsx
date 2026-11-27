import skyline from '../assets/skyline.svg'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="grid scroll-mt-20 grid-cols-1 items-center gap-8 rounded-2xl bg-linear-to-br from-superficie to-rose-50 px-4 py-12 shadow-sm motion-safe:animate-entrada md:px-10 md:py-20 lg:grid-cols-5 dark:from-carbon dark:to-rose-950"
    >
      <div className="flex flex-col items-start gap-6 lg:col-span-3">
        <p
          aria-hidden="true"
          lang="ja"
          className="text-2xl font-bold tracking-widest text-marca dark:text-marca-claro"
        >
          自動車
        </p>
        <h1 className="font-display text-3xl font-bold text-balance text-gray-900 sm:text-5xl lg:text-7xl 3xl:text-8xl dark:text-gray-100">
          Noches de Tokio en tu garaje
        </h1>
        <p className="max-w-xl text-lg text-gray-700 dark:text-gray-300">
          Importamos clásicos japoneses de los noventa, revisados y listos para
          volver a rodar.
        </p>
        <a
          href="#catalogo"
          className="inline-flex min-h-11 items-center rounded-lg bg-marca px-6 py-3 font-semibold text-white transition hover:bg-marca-fuerte focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-95 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-asfalto"
        >
          Ver el catálogo
        </a>
      </div>
      <img
        src={skyline}
        alt=""
        className="w-full rounded-2xl object-cover shadow-xl lg:col-span-2"
      />
    </section>
  )
}
