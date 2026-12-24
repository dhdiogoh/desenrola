import { useState } from 'react'
import { Botao } from '../componentes/Botao'
import { alternarSom, somLigado } from '../componentes/som'
import { despachar } from '../jogo/loja'
import { TOTAL_CARTAS, type Estado, type Indice } from '../jogo/regras'
import { FIM } from '../jogo/tabuleiro'

interface Confirmacao { texto: string; fazer: () => void }

export function Menu({ s, fechar }: { s: Estado; fechar: () => void }) {
  const [conf, setConf] = useState<Confirmacao | null>(null)
  const [nomes, setNomes] = useState<[string, string]>([s.times[0].nome, s.times[1].nome])
  const [casas, setCasas] = useState<[number, number]>(
    [0, 1].map((i) => Math.min(s.times[i].posicao, FIM - 1)) as [number, number],
  )
  const [vez, setVez] = useState<Indice>(s.vez)
  const [som, setSom] = useState(somLigado)
  const jogando = s.fase !== 'inicio'
  const emRodada = !['inicio', 'pronto', 'fim', 'resultado'].includes(s.fase)

  const pedir = (texto: string, fazer: () => void) => setConf({ texto, fazer })
  const e = <T,>(par: [T, T], i: number, v: T) => par.map((x, k) => (k === i ? v : x)) as [T, T]

  return (
    <div className="janela menu" role="dialog" aria-label="Menu">
      <div className="cartao">
        {conf ? (
          <div className="confirmar" key="c">
            <h2>{conf.texto}</h2>
            <div className="julgar">
              <Botao cor="vermelho" onClick={() => { conf.fazer(); fechar() }}>Confirmar</Botao>
              <Botao cor="vazado" onClick={() => setConf(null)}>Cancelar</Botao>
            </div>
          </div>
        ) : (
          <>
            <h2>Menu</h2>
            <div className="linha">
              {nomes.map((n, i) => (
                <label key={i}>
                  Nome do time {i + 1}
                  <input value={n} maxLength={18} onChange={(ev) => setNomes(e(nomes, i, ev.target.value))} />
                </label>
              ))}
              <Botao cor="neve" onClick={() => despachar({ tipo: 'renomear', nomes })}>Salvar nomes</Botao>
            </div>
            {jogando && (
              <>
                <div className="linha">
                  {casas.map((c, i) => (
                    <label key={i}>
                      Casa do {s.times[i].nome}
                      <input type="number" min={0} max={FIM - 1} value={c} onChange={(ev) => setCasas(e(casas, i, Number(ev.target.value)))} />
                    </label>
                  ))}
                  <label>
                    Vez
                    <select value={vez} onChange={(ev) => setVez(Number(ev.target.value) as Indice)}>
                      {s.times.map((t, i) => <option key={i} value={i}>{t.nome}</option>)}
                    </select>
                  </label>
                  <Botao
                    cor="neve"
                    onClick={() => {
                      const fazer = () => despachar({ tipo: 'corrigir', posicoes: casas, vez })
                      if (emRodada) pedir('A rodada será cancelada e a carta fica gasta. Corrigir?', fazer)
                      else { fazer(); fechar() }
                    }}
                  >
                    Corrigir
                  </Botao>
                </div>
                <div className="linha">
                  <Botao cor="neve" disabled={!s.historico.length} onClick={() => { despachar({ tipo: 'desfazer', tamanho: s.historico.length }); fechar() }}>
                    Desfazer última jogada
                  </Botao>
                  <Botao cor="neve" onClick={() => pedir('Começar nova partida? As cartas usadas continuam gastas.', () => despachar({ tipo: 'novaPartida' }))}>
                    Nova partida
                  </Botao>
                </div>
              </>
            )}
            <div className="linha">
              <Botao cor="neve" onClick={() => pedir(`Zerar as cartas usadas? As ${TOTAL_CARTAS} voltam para o baralho.`, () => despachar({ tipo: 'zerarCartas' }))}>
                Zerar cartas ({s.usadas.length} de {TOTAL_CARTAS} usadas)
              </Botao>
              <Botao cor="neve" onClick={() => { alternarSom(); setSom(somLigado()) }}>Som: {som ? 'ligado' : 'desligado'}</Botao>
              <Botao
                cor="neve"
                onClick={() => void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())?.catch(() => {})}
              >
                Tela cheia
              </Botao>
            </div>
            <Botao cor="vermelho" onClick={fechar}>Voltar ao jogo</Botao>
          </>
        )}
      </div>
    </div>
  )
}
