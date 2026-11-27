import Cabecera from './components/Cabecera.jsx'
import Hero from './components/Hero.jsx'
import Estadisticas from './components/Estadisticas.jsx'
import Catalogo from './components/Catalogo.jsx'
import Pie from './components/Pie.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-papel text-gray-900 dark:bg-asfalto dark:text-gray-100">
      <Cabecera />
      <main className="mx-auto max-w-7xl space-y-seccion px-4 py-8 md:px-8">
        <Hero />
        <Estadisticas />
        <Catalogo />
      </main>
      <Pie />
    </div>
  )
}
