import { describe, expect, it } from 'vitest'
import { CARTAS } from './cartas'
import { TOTAL_CARTAS } from './regras'

const normal = (p: string) =>
  p.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/^(o|a|os|as|um|uma)\s+/, '')

describe('cartas', () => {
  it('80 cartas com 6 palavras de até 4 palavras cada', () => {
    expect(CARTAS).toHaveLength(TOTAL_CARTAS)
    for (const [i, c] of CARTAS.entries()) {
      expect(c, `carta ${i}`).toHaveLength(6)
      for (const p of c) expect(p.trim() === p && p.length > 0 && p.split(' ').length <= 4, p).toBe(true)
    }
  })
  it('480 palavras sem repetir', () => {
    const todas = CARTAS.flat().map(normal)
    const rep = todas.filter((p, i) => todas.indexOf(p) !== i)
    expect(rep).toEqual([])
    expect(todas).toHaveLength(480)
  })
})
