import { describe, it, expect } from 'vitest'
import { cn } from './utils'

describe('cn', () => {
  it('une clases y descarta lo falso', () => {
    expect(cn('a', false && 'b', undefined, 'c')).toBe('a c')
  })

  it('la última clase de Tailwind gana cuando chocan', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4')
  })
})
