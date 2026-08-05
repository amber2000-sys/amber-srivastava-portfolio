import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Renders **bold** segments and `code` segments inside plain strings. */
export function richText(input: string) {
  const parts = input.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return { type: 'bold' as const, text: part.slice(2, -2), key: i }
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return { type: 'code' as const, text: part.slice(1, -1), key: i }
    }
    return { type: 'text' as const, text: part, key: i }
  })
}
