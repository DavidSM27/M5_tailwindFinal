import { useState } from 'react'
import Boton from './Boton.jsx'
import TarjetaCoche from './TarjetaCoche.jsx'
import { coches } from '../data/coches.js'

const marcas = ['Todas', ...new Set(coches.map((coche) => coche.marca))]

export default function Catalogo() {
  const [busqueda, setBusqueda] = useState('')
  const [marcaActiva, setMarcaActiva] = useState('Todas')
  // El estado vive aquí para que las reservas no se pierdan al filtrar
  const [reservas, setReservas] = useState([])

  const texto = busqueda.trim().toLowerCase()
  const visibles = coches.filter(
    (coche) =>
      (marcaActiva === 'Todas' || coche.marca === marcaActiva) &&
      `${coche.marca} ${coche.modelo}`.toLowerCase().includes(texto),
  )

  const alternarReserva = (id) =>
    setReservas((actuales) =>
      actuales.includes(id)
        ? actuales.filter((otro) => otro !== id)
        : [...actuales, id],
    )

  return (
    <section
      id="catalogo"
      aria-labelledby="catalogo-titulo"
      className="flex scroll-mt-20 flex-col gap-6"
    >
      <h2
        id="catalogo-titulo"
        className="font-display text-3xl font-bold text-gray-900 dark:text-gray-100"
      >
        Catálogo
      </h2>

      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex w-full flex-col gap-2 md:max-w-xs">
          <label
            htmlFor="buscador"
            className="font-semibold text-gray-900 dark:text-gray-100"
          >
            Buscar coche
          </label>
          <div className="rounded-lg border border-gray-500 bg-superficie focus-within:ring-2 focus-within:ring-blue-600 dark:border-gray-500 dark:bg-carbon dark:focus-within:ring-blue-400">
            <input
              id="buscador"
              type="search"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
              placeholder="Ej.: Supra"
              className="min-h-11 w-full rounded-lg bg-transparent px-3 text-gray-900 outline-hidden placeholder:text-gray-500 dark:text-gray-100 dark:placeholder:text-gray-400"
            />
          </div>
        </div>

        <div
          role="group"
          aria-label="Filtrar por marca"
          className="flex flex-wrap gap-2"
        >
          {marcas.map((marca) => {
            const activo = marca === marcaActiva
            return (
              <Boton
                key={marca}
                variante="secundario"
                aria-pressed={activo}
                data-activo={activo}
                onClick={() => setMarcaActiva(marca)}
                className="data-[activo=true]:bg-marca data-[activo=true]:text-white data-[activo=true]:hover:bg-marca-fuerte dark:data-[activo=true]:text-white"
              >
                {activo && <span aria-hidden="true">✓</span>}
                {marca}
              </Boton>
            )
          })}
        </div>
      </div>

      <p role="status" className="text-gray-600 dark:text-gray-300">
        {visibles.length === 0
          ? 'No hay coches que coincidan con tu búsqueda.'
          : `Coches encontrados: ${visibles.length}`}
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {visibles.map((coche) => (
          <TarjetaCoche
            key={coche.id}
            coche={coche}
            reservado={reservas.includes(coche.id)}
            onReservar={() => alternarReserva(coche.id)}
            className="motion-safe:animate-entrada"
          />
        ))}
      </div>
    </section>
  )
}
