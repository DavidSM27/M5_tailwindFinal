import { cn } from '../lib/cn.js'

const base =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 font-semibold transition focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-asfalto'

const variantes = {
  primario: 'bg-marca text-white hover:bg-marca-fuerte',
  secundario:
    'bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700',
  peligro:
    'border-2 border-marca text-marca hover:bg-rose-50 dark:border-marca-claro dark:text-marca-claro dark:hover:bg-rose-950',
}

export default function Boton({
  children,
  variante = 'primario',
  className,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(base, variantes[variante], className)}
      {...props}
    >
      {children}
    </button>
  )
}
