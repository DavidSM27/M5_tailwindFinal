import { useEffect, useState } from 'react'
import Boton from './Boton.jsx'
import { cn } from '../lib/cn.js'

const enlaces = [
  { href: '#inicio', texto: 'Inicio' },
  { href: '#cifras', texto: 'Cifras' },
  { href: '#catalogo', texto: 'Catálogo' },
  { href: '#contacto', texto: 'Contacto' },
]

const foco =
  'rounded-lg focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-hidden dark:focus-visible:ring-blue-400'

export default function Cabecera() {
  const [abierto, setAbierto] = useState(false)
  // Tema guardado por el usuario o, si no hay, el del sistema
  const [oscuro, setOscuro] = useState(() => {
    const guardado = localStorage.getItem('tema')
    return guardado
      ? guardado === 'oscuro'
      : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', oscuro)
  }, [oscuro])

  const alternarTema = () => {
    localStorage.setItem('tema', oscuro ? 'claro' : 'oscuro')
    setOscuro(!oscuro)
  }

  return (
    <header
      onKeyDown={(evento) => evento.key === 'Escape' && setAbierto(false)}
      className="sticky top-0 z-10 border-b border-gray-200 bg-papel/80 backdrop-blur dark:border-gray-800 dark:bg-asfalto/80"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 md:px-8">
        <a
          href="#inicio"
          className={cn(
            foco,
            'mr-auto inline-flex min-h-11 items-center font-display text-lg font-bold text-marca dark:text-marca-claro',
          )}
        >
          Garaje JDM
        </a>

        <nav
          id="menu"
          aria-label="Principal"
          className={cn(
            'order-last w-full flex-col md:order-none md:flex md:w-auto md:flex-row md:gap-1',
            abierto ? 'flex' : 'hidden',
          )}
        >
          {enlaces.map(({ href, texto }) => (
            <a
              key={href}
              href={href}
              onClick={() => setAbierto(false)}
              className={cn(
                foco,
                'inline-flex min-h-11 items-center px-3 font-semibold text-gray-700 hover:text-marca dark:text-gray-300 dark:hover:text-marca-claro',
              )}
            >
              {texto}
            </a>
          ))}
        </nav>

        <Boton
          variante="secundario"
          className="size-11 p-0"
          onClick={alternarTema}
          aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
        >
          <span aria-hidden="true">{oscuro ? '☀' : '☾'}</span>
        </Boton>

        <Boton
          variante="secundario"
          className="size-11 p-0 md:hidden"
          onClick={() => setAbierto(!abierto)}
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          aria-controls="menu"
        >
          <span aria-hidden="true">{abierto ? '✕' : '☰'}</span>
        </Boton>
      </div>
    </header>
  )
}
