import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Une clases condicionales y resuelve conflictos entre utilidades
export const cn = (...clases) => twMerge(clsx(clases))
