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
  assets/       siluetas SVG propias
  components/   Boton, Cabecera, Hero, Estadisticas, Catalogo, TarjetaCoche, Pie
  data/         coches.js
  lib/          cn.js
  App.jsx
  index.css     @import, @theme, modo oscuro y @keyframes
```

## Qué demuestra

- **Responsive mobile-first:** estilos base para 360 px, ampliados con breakpoints.
- **Sistema de diseño:** colores, tipografía, breakpoint y espaciado propios en `@theme`.
- **Flexbox y Grid:** flex para barras y filas, grid para estadísticas y catálogo.
- **Modo oscuro:** variante `dark` manual por clase en `<html>`.
- **Bonus:** animación de entrada con `@keyframes` registrada en `@theme` (`animate-entrada`).

## Declaración de uso de IA

Este proyecto se ha generado con **Claude Code** (Anthropic). La IA leyó la teoría de la asignatura y la rúbrica y escribió la configuración, los componentes, las ilustraciones SVG y este README, repartiendo el trabajo entre varios subagentes. Mi aportación fue definir la temática y los requisitos y facilitar la teoría y la rúbrica.
