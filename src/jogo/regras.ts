import { FIM, TIPOS, type TipoCasa } from './tabuleiro'

export const DURACAO_MS = 60_000
export const TOTAL_CARTAS = 80

export type Indice = 0 | 1
export type Fase =
  | 'inicio' | 'pronto' | 'escolhendo' | 'carta' | 'correndo'
  | 'pausado' | 'tempoEsgotado' | 'resultado' | 'fim'

export interface Time { nome: string; posicao: number }

export interface Rodada {
  rodadaId: number
  time: Indice
  tipo: TipoCasa
  dado: number
  letra: number | null
  cartaId: number | null
  sal: number
  restanteMs: number
  fimEm: number
  vencedor: Indice | null
}

export interface Jogada { times: [Time, Time]; vez: Indice; rodada: Rodada; fase: Fase }

export interface Estado {
  fase: Fase
  times: [Time, Time]
  vez: Indice
  rodada: Rodada | null
  historico: Jogada[]
  proximoId: number
  usadas: number[]
}

export type Acao =
  | { tipo: 'comecar'; nomes: [string, string] }
  | { tipo: 'jogarDados'; rodadaId: number; dado: number; letra: number | null; cartaId: number | null; sal: number }
  | { tipo: 'escolherLetra'; rodadaId: number; letra: number; cartaId: number; sal: number }
  | { tipo: 'trocarCarta'; rodadaId: number; cartaId: number; nova: number; sal: number }
  | { tipo: 'iniciar'; rodadaId: number; cartaId: number; agora: number }
  | { tipo: 'pausar' | 'retomar' | 'tique'; rodadaId: number; agora: number }
  | { tipo: 'julgar'; rodadaId: number; vencedor: Indice | null }
  | { tipo: 'proxima'; rodadaId: number }
  | { tipo: 'desfazer'; tamanho: number }
  | { tipo: 'corrigir'; posicoes: [number, number]; vez: Indice }
  | { tipo: 'renomear'; nomes: [string, string] }
  | { tipo: 'novaPartida' }
  | { tipo: 'zerarCartas' }

export const estadoInicial = (usadas: number[] = []): Estado => ({
  fase: 'inicio',
  times: [{ nome: 'Time Vermelho', posicao: 0 }, { nome: 'Time Dourado', posicao: 0 }],
  vez: 0,
  rodada: null,
  historico: [],
  proximoId: 1,
  usadas,
})

const outro = (v: Indice): Indice => (v === 0 ? 1 : 0)
const limpar = (nome: string, padrao: string) => nome.trim().slice(0, 18) || padrao
const nomear = (s: Estado, nomes: [string, string]) =>
  s.times.map((t, i) => ({ ...t, nome: limpar(nomes[i], t.nome) })) as [Time, Time]
const casaValida = (p: number) => Number.isInteger(p) && p >= 0 && p < FIM
const cartaLivre = (s: Estado, c: number | null): c is number =>
  c !== null && Number.isInteger(c) && c >= 0 && c < TOTAL_CARTAS && !s.usadas.includes(c)

export const ganhador = (s: Estado): Indice | null =>
  s.times[0].posicao >= FIM ? 0 : s.times[1].posicao >= FIM ? 1 : null

export function reduzir(s: Estado, a: Acao): Estado {
  switch (a.tipo) {
    case 'comecar':
      if (s.fase !== 'inicio') return s
      return {
        ...s,
        fase: 'pronto',
        times: nomear(s, a.nomes).map((t) => ({ ...t, posicao: 0 })) as [Time, Time],
        vez: 0,
        rodada: null,
        historico: [],
      }
    case 'jogarDados': {
      if (s.fase !== 'pronto' || a.rodadaId !== s.proximoId) return s
      const tipo = TIPOS[s.times[s.vez].posicao]
      const escolhe = tipo === 'E'
      if (!escolhe && (!cartaLivre(s, a.cartaId) || a.letra === null)) return s
      const cartaId = escolhe ? null : a.cartaId
      return {
        ...s,
        fase: escolhe ? 'escolhendo' : 'carta',
        proximoId: s.proximoId + 1,
        usadas: cartaId === null ? s.usadas : [...s.usadas, cartaId],
        rodada: {
          rodadaId: a.rodadaId, time: s.vez, tipo, dado: a.dado,
          letra: escolhe ? null : a.letra, cartaId, sal: a.sal,
          restanteMs: DURACAO_MS, fimEm: 0, vencedor: null,
        },
      }
    }
    case 'zerarCartas': {
      const atual = s.rodada && s.fase !== 'pronto' && s.fase !== 'inicio' ? s.rodada.cartaId : null
      return { ...s, usadas: atual === null ? [] : [atual] }
    }
    case 'renomear':
      return { ...s, times: nomear(s, a.nomes) }
    case 'novaPartida':
      if (s.fase === 'inicio') return s
      return { ...s, fase: 'inicio', rodada: null, historico: [] }
    case 'corrigir':
      if (s.fase === 'inicio') return s
      return {
        ...s,
        fase: 'pronto',
        rodada: null,
        vez: a.vez,
        // posição inválida (ex.: casa final, já na tela de vitória) mantém a atual
        times: s.times.map((t, i) => ({
          ...t,
          posicao: casaValida(a.posicoes[i]) ? a.posicoes[i] : Math.min(t.posicao, FIM - 1),
        })) as [Time, Time],
      }
    case 'desfazer': {
      if (s.fase === 'inicio' || a.tamanho !== s.historico.length) return s
      const j = s.historico[s.historico.length - 1]
      if (!j) return s
      const nomes = s.times.map((t) => t.nome)
      return {
        ...s,
        fase: j.fase,
        vez: j.vez,
        times: j.times.map((t, i) => ({ ...t, nome: nomes[i] })) as [Time, Time],
        rodada: j.rodada,
        historico: s.historico.slice(0, -1),
      }
    }
  }

  const r = s.rodada
  if (!r || a.rodadaId !== r.rodadaId) return s

  switch (a.tipo) {
    case 'escolherLetra':
      if (s.fase !== 'escolhendo' || !cartaLivre(s, a.cartaId)) return s
      return {
        ...s, fase: 'carta', usadas: [...s.usadas, a.cartaId],
        rodada: { ...r, letra: a.letra, cartaId: a.cartaId, sal: a.sal },
      }
    case 'trocarCarta':
      if (s.fase !== 'carta' || a.cartaId !== r.cartaId || !cartaLivre(s, a.nova)) return s
      return { ...s, usadas: [...s.usadas, a.nova], rodada: { ...r, cartaId: a.nova, sal: a.sal } }
    case 'iniciar':
      if (s.fase !== 'carta' || a.cartaId !== r.cartaId) return s
      return { ...s, fase: 'correndo', rodada: { ...r, restanteMs: DURACAO_MS, fimEm: a.agora + DURACAO_MS } }
    case 'pausar':
      if (s.fase !== 'correndo') return s
      return { ...s, fase: 'pausado', rodada: { ...r, restanteMs: Math.max(0, r.fimEm - a.agora) } }
    case 'retomar':
      if (s.fase !== 'pausado') return s
      return { ...s, fase: 'correndo', rodada: { ...r, fimEm: a.agora + r.restanteMs } }
    case 'tique': {
      if (s.fase !== 'correndo') return s
      const restanteMs = Math.max(0, r.fimEm - a.agora)
      return { ...s, fase: restanteMs === 0 ? 'tempoEsgotado' : 'correndo', rodada: { ...r, restanteMs } }
    }
    case 'julgar': {
      if (s.fase !== 'correndo' && s.fase !== 'pausado' && s.fase !== 'tempoEsgotado') return s
      if (r.tipo === 'N' && a.vencedor !== null && a.vencedor !== r.time) return s
      const antes: Jogada = {
        times: s.times, vez: s.vez, rodada: r,
        fase: s.fase === 'tempoEsgotado' ? 'tempoEsgotado' : 'pausado',
      }
      const times = s.times.map((t, i) =>
        i === a.vencedor ? { ...t, posicao: Math.min(FIM, t.posicao + r.dado) } : t,
      ) as [Time, Time]
      return {
        ...s, fase: 'resultado', times,
        rodada: { ...r, vencedor: a.vencedor },
        historico: [...s.historico, antes].slice(-10),
      }
    }
    case 'proxima':
      if (s.fase !== 'resultado') return s
      if (ganhador(s) !== null) return { ...s, fase: 'fim' }
      return { ...s, fase: 'pronto', vez: outro(s.vez), rodada: null }
    default:
      return s
  }
}
