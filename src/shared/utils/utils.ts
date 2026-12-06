// Ayudante que usa shadcn (alias `utils` de components.json): une clases de Tailwind y resuelve los choques entre ellas
// (por ejemplo `p-2` y `p-4` dejan solo `p-4`).
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
