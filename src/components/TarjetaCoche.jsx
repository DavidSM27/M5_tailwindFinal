import Boton from './Boton.jsx'
import { cn } from '../lib/cn.js'

const euros = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export default function TarjetaCoche({
  coche,
  reservado,
  onReservar,
  className,
}) {
  const { marca, modelo, anio, cv, precio, imagen, descripcion } = coche

  return (
    <article
      className={cn(
        'group @container flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-superficie shadow-sm transition hover:shadow-2xl dark:border-gray-800 dark:bg-carbon',
        className,
      )}
    >
      <img
        src={imagen}
        alt={`${marca} ${modelo}`}
        className="aspect-video w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-3 p-4 @sm:p-6">
        <h3 className="font-display text-lg font-bold text-gray-900 transition-colors group-focus-within:text-marca group-hover:text-marca dark:text-gray-100 dark:group-focus-within:text-marca-claro dark:group-hover:text-marca-claro">
          {marca} {modelo}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {descripcion}
        </p>
        <div className="mt-auto flex flex-col gap-1 @sm:flex-row @sm:items-baseline @sm:justify-between">
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {euros.format(precio)}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Año {anio} · {cv} CV
          </p>
        </div>
        <p
          className="text-sm font-semibold text-gray-700 dark:text-gray-200"
          aria-live="polite"
        >
          {reservado ? '✓ Reservado por ti' : 'Disponible'}
        </p>
        <Boton
          variante={reservado ? 'peligro' : 'primario'}
          className="w-full"
          onClick={onReservar}
        >
          {reservado ? 'Quitar reserva' : 'Reservar'}
          <span className="sr-only">
            {' '}
            {marca} {modelo}
          </span>
        </Boton>
      </div>
    </article>
  )
}
