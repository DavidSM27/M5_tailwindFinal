# Garaje JDM · M5 Pixel Perfect

Landing page de un producto inventado: un importador de deportivos japoneses clásicos. Los precios y datos comerciales son ficticios.

**Demo:** https://davidsm27.github.io/M5_tailwindFinal/

## Tecnología

- React + Vite
- Tailwind CSS v4 con `@tailwindcss/vite` (configuración CSS-first, sin `tailwind.config.js`)
- `clsx` y `tailwind-merge`
- Prettier con `prettier-plugin-tailwindcss`

## Puesta en marcha

Requiere Node 20.19+ o 22.12+.

```bash
npm install
npm run dev      # desarrollo
npm run build    # producción
npm run preview  # previsualizar la build
npm run format   # ordenar clases
```

## Estructura

```
src/
  assets/       fotos de Wikimedia Commons (créditos en el pie de la página)
  components/   Boton, Cabecera, Hero, Estadisticas, Catalogo, TarjetaCoche, Pie
  data/         coches.js
  lib/          cn.js
  App.jsx
  index.css     @import, @theme, modo oscuro y @keyframes
```

## Qué demuestra

- **Responsive mobile-first:** estilos base para 360 px, ampliados con breakpoints.
- **Sistema de diseño:** colores, tipografía, un breakpoint y un token de espaciado (`--spacing-seccion`) propios en `@theme`.
- **Flexbox y Grid:** flex para barras y filas, grid para estadísticas y catálogo.
- **Modo oscuro:** variante `dark` manual por clase en `<html>`.
- **Bonus:** animación de entrada con `@keyframes` registrada en `@theme` (`animate-entrada`).

## Declaración de uso de IA

Este proyecto se ha desarrollado con **Claude Code** (Anthropic), con varios subagentes.

**Hecho por la IA:**

- Leer la teoría de la asignatura y la rúbrica.
- Escribir la configuración, los componentes, el README y el workflow de despliegue.
- Revisar el código contra la rúbrica, probar la página en el navegador y corregir los fallos detectados.
- Buscar y seleccionar las fotos con licencia libre (las fotografías son de sus autores, no generadas por IA).
- Crear el repositorio, hacer los commits y publicarlo en GitHub Pages.

**Hecho por mí:**

- Elegir la temática y la tecnología, y pedir que el proyecto fuera muy simple.
- Facilitar la teoría y la rúbrica.
- Indicar cuándo hacer los commits y la publicación.

Los commits se crearon con el proyecto ya terminado, agrupados por partes, por lo que no reflejan el orden real de desarrollo.
