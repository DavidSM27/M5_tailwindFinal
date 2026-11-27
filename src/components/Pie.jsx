export default function Pie() {
  return (
    <footer
      id="contacto"
      className="mt-seccion border-t border-gray-200 bg-superficie dark:border-gray-800 dark:bg-carbon"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 text-center md:flex-row md:justify-between md:px-8 md:text-left">
        <p className="font-display font-bold text-marca dark:text-marca-claro">
          Garaje JDM
        </p>
        <a
          href="mailto:hola@garajejdm.example"
          className="inline-flex min-h-11 items-center rounded-lg px-3 font-semibold text-gray-900 underline hover:text-marca focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-hidden dark:text-gray-100 dark:hover:text-marca-claro dark:focus-visible:ring-blue-400"
        >
          hola@garajejdm.example
        </a>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          Proyecto ficticio con datos inventados.
        </p>
      </div>
    </footer>
  )
}
