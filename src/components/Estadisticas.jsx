const cifras = [
  { valor: '120', texto: 'coches importados' },
  { valor: '45', texto: 'puntos de revisión' },
  { valor: '8', texto: 'semanas de entrega media' },
  { valor: '12', texto: 'meses de garantía' },
]

export default function Estadisticas() {
  return (
    <section id="cifras" className="flex scroll-mt-20 flex-col gap-6">
      <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-gray-100">
        En cifras
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cifras.map(({ valor, texto }) => (
          <div
            key={texto}
            className="flex flex-col items-center gap-1 rounded-xl border border-gray-200 bg-superficie p-6 text-center shadow-sm dark:border-gray-800 dark:bg-carbon"
          >
            <p className="font-display text-4xl font-bold text-marca dark:text-marca-claro">
              {valor}
            </p>
            <p className="text-gray-700 dark:text-gray-300">{texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
