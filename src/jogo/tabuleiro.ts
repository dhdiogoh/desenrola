export type TipoCasa = 'T' | 'N' | 'E'
// T: todos jogam, N: normal, E: escolha a categoria
export const TIPOS = 'TNNTNENNTNNENTNNTNENNTNNENTNNTNENNTNENNT'.split('') as TipoCasa[]
export const FIM = TIPOS.length - 1

export const NOME_TIPO: Record<TipoCasa, string> = {
  N: 'Casa normal',
  T: 'Todos jogam',
  E: 'Escolha a categoria',
}

const linha = (y: number, xs: number[]) => xs.map((x) => ({ x, y: y + Math.round(14 * Math.sin(x / 170)) }))
const ida = Array.from({ length: 9 }, (_, i) => 248 + i * 128)
const volta = [...ida].reverse()

export const CASAS = [
  ...linha(150, [120, ...ida]), { x: 1360, y: 275 },
  ...linha(400, volta), { x: 130, y: 525 },
  ...linha(650, ida), { x: 1360, y: 775 },
  ...linha(900, volta),
]
