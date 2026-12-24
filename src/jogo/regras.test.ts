import { describe, expect, it } from 'vitest'
import { codificar, decodificar } from './codigo'
import { ehPublico, enderecoPublico } from './endereco'
import { estadoInicial, ganhador, reduzir, type Acao, type Estado, type Indice } from './regras'
import { CASAS, FIM, TIPOS } from './tabuleiro'

const aplicar = (s: Estado, ...as: Acao[]) => as.reduce(reduzir, s)
const comecar = () => aplicar(estadoInicial(), { tipo: 'comecar', nomes: ['A', 'B'] })
const na = (casa: number) => aplicar(comecar(), { tipo: 'corrigir', posicoes: [casa, 0], vez: 0 })
const jogar = (s: Estado, cartaId = 0, dado = 4) =>
  reduzir(s, { tipo: 'jogarDados', rodadaId: s.proximoId, dado, letra: 1, cartaId, sal: 1 })
const rodar = (s: Estado, vencedor: Indice | null) => {
  const r = s.rodada!
  return aplicar(
    s,
    { tipo: 'iniciar', rodadaId: r.rodadaId, cartaId: r.cartaId!, agora: 0 },
    { tipo: 'julgar', rodadaId: r.rodadaId, vencedor },
  )
}

describe('tabuleiro', () => {
  it('tem 40 casas, início e fim com todos', () => {
    expect(TIPOS).toHaveLength(40)
    expect(CASAS).toHaveLength(40)
    expect([TIPOS[0], TIPOS[FIM]]).toEqual(['T', 'T'])
    expect(new Set(TIPOS)).toEqual(new Set(['T', 'N', 'E']))
  })
})

describe('código do QR', () => {
  it('vai e volta em todas as combinações', () => {
    let erros = 0
    for (let n = 0; n < 480; n++)
      for (let sal = 0; sal < 2048; sal += 7) {
        const d = decodificar(codificar(Math.floor(n / 6), n % 6, sal))
        if (!d || d.carta * 6 + d.letra !== n) erros++
      }
    expect(erros).toBe(0)
    expect(decodificar('x')).toBeNull()
  })
})

describe('endereço do QR', () => {
  it('recusa endereço local', () => {
    for (const u of ['http://localhost:4173', 'http://127.0.0.1', 'http://10.0.0.2', 'http://172.20.1.1',
      'http://192.168.0.5', 'http://tv.local', 'http://[::1]', 'http://pc'])
      expect(ehPublico(u), u).toBe(false)
  })
  it('segue a ordem', () => {
    expect(enderecoPublico('https://a.com/x', 'b.app', 'https://c.com')).toBe('https://a.com')
    expect(enderecoPublico('', 'b.app', 'https://c.com')).toBe('https://b.app')
    expect(enderecoPublico(undefined, '', 'http://localhost:5173')).toBeNull()
  })
})

describe('regras', () => {
  it('casa normal: só o time da vez anda', () => {
    const s = jogar(na(1))
    expect(rodar(s, 1).fase).toBe('correndo')
    expect(rodar(s, 0).times[0].posicao).toBe(5)
    expect(rodar(s, null).times[0].posicao).toBe(1)
  })
  it('todos jogam: anda quem acertou', () => {
    const s = rodar(jogar(comecar()), 1)
    expect(s.times.map((t) => t.posicao)).toEqual([0, 4])
    expect(reduzir(s, { tipo: 'proxima', rodadaId: 1 }).vez).toBe(1)
  })
  it('escolha a categoria: carta só depois da letra', () => {
    let s = jogar(na(5))
    expect([s.fase, s.rodada!.cartaId, s.usadas.length]).toEqual(['escolhendo', null, 0])
    s = reduzir(s, { tipo: 'escolherLetra', rodadaId: s.rodada!.rodadaId, letra: 3, cartaId: 7, sal: 2 })
    expect([s.fase, s.usadas]).toEqual(['carta', [7]])
  })
  it('vence quem passa do fim', () => {
    let s = rodar(jogar(na(38), 0, 6), 0)
    expect(ganhador(s)).toBe(0)
    s = reduzir(s, { tipo: 'proxima', rodadaId: s.rodada!.rodadaId })
    expect(s.fase).toBe('fim')
  })
  it('ignora ação repetida', () => {
    const p = comecar()
    const a: Acao = { tipo: 'jogarDados', rodadaId: p.proximoId, dado: 2, letra: 0, cartaId: 3, sal: 1 }
    const s = aplicar(p, a)
    expect(reduzir(s, a)).toBe(s)
    const t: Acao = { tipo: 'trocarCarta', rodadaId: 1, cartaId: 3, nova: 4, sal: 5 }
    const u = reduzir(s, t)
    expect(reduzir(u, t)).toBe(u)
    const j = rodar(u, 0)
    expect(reduzir(j, { tipo: 'julgar', rodadaId: 1, vencedor: 0 })).toBe(j)
  })
  it('pausa, retoma e esgota o tempo', () => {
    let s = jogar(comecar())
    s = aplicar(s, { tipo: 'iniciar', rodadaId: 1, cartaId: 0, agora: 0 }, { tipo: 'pausar', rodadaId: 1, agora: 20_000 })
    expect(s.rodada!.restanteMs).toBe(40_000)
    s = aplicar(s, { tipo: 'retomar', rodadaId: 1, agora: 100_000 }, { tipo: 'tique', rodadaId: 1, agora: 140_000 })
    expect(s.fase).toBe('tempoEsgotado')
  })
  it('desfazer volta a posição sem devolver a carta, uma vez por clique', () => {
    const s = rodar(jogar(comecar()), 0)
    const a: Acao = { tipo: 'desfazer', tamanho: 1 }
    const d = reduzir(s, a)
    expect([d.fase, d.times[0].posicao, d.usadas]).toEqual(['pausado', 0, [0]])
    expect(reduzir(d, a)).toBe(d)
  })
  it('nova partida mantém cartas; zerar mantém só a da rodada', () => {
    const s = jogar(comecar(), 9)
    expect(reduzir(s, { tipo: 'novaPartida' }).usadas).toEqual([9])
    expect(reduzir({ ...s, usadas: [1, 2, 9] }, { tipo: 'zerarCartas' }).usadas).toEqual([9])
  })
})
