import { TOTAL_CARTAS } from './regras'

export const inteiro = (n: number) => Math.floor(Math.random() * n)
export const dadoNumero = () => 1 + inteiro(6)
export const novoSal = () => inteiro(2048)

export function sortearCarta(usadas: number[]): number | null {
  const livres = Array.from({ length: TOTAL_CARTAS }, (_, i) => i).filter((i) => !usadas.includes(i))
  return livres.length ? livres[inteiro(livres.length)] : null
}
