import { useSyncExternalStore } from 'react'
import { estadoInicial, reduzir, type Acao, type Estado } from './regras'

export const CHAVE_PARTIDA = 'desenrola:partida:v1'
export const CHAVE_USADAS = 'desenrola:cartas-usadas:v1'

function ler(chave: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(chave) ?? 'null')
  } catch {
    return null
  }
}

function gravar(chave: string, valor: unknown) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor))
  } catch {
    // sem espaço ou modo privado: o jogo segue só em memória
  }
}

export function carregar(): Estado {
  const u = ler(CHAVE_USADAS)
  const usadas = Array.isArray(u) ? u.filter((n): n is number => Number.isInteger(n)) : []
  const base = estadoInicial(usadas)
  const p = ler(CHAVE_PARTIDA) as Estado | null
  const valido =
    p && typeof p.fase === 'string' && Array.isArray(p.times) && p.times.length === 2 &&
    p.times.every((t) => typeof t?.nome === 'string' && Number.isInteger(t?.posicao)) &&
    Array.isArray(p.historico) && Number.isInteger(p.proximoId) &&
    (p.rodada !== null || p.fase === 'inicio' || p.fase === 'pronto')
  if (!valido) return base
  // recarregou com o tempo correndo: volta pausado
  return { ...base, ...p, usadas, fase: p.fase === 'correndo' ? 'pausado' : p.fase }
}

let estado: Estado | null = null
const ouvintes = new Set<() => void>()

export const obter = () => (estado ??= carregar())

export function despachar(a: Acao) {
  const antes = obter()
  const depois = reduzir(antes, a)
  if (depois === antes) return
  estado = depois
  const { usadas, ...partida } = depois
  if (usadas !== antes.usadas) gravar(CHAVE_USADAS, usadas)
  gravar(CHAVE_PARTIDA, partida)
  ouvintes.forEach((f) => f())
}

export const useEstado = () =>
  useSyncExternalStore((f) => (ouvintes.add(f), () => void ouvintes.delete(f)), obter)
