import { useEffect, useState } from 'react'
import { Botao } from '../componentes/Botao'
import { Dados } from '../componentes/Dados'
import { Peao, Peoes } from '../componentes/Peoes'
import { bipe, somFim, somVitoria } from '../componentes/som'
import { Tabuleiro } from '../componentes/Tabuleiro'
import { despachar, useEstado } from '../jogo/loja'
import { ganhador, TOTAL_CARTAS, type Estado } from '../jogo/regras'
import { sortearCarta } from '../jogo/sorteio'
import { NOME_TIPO, TIPOS } from '../jogo/tabuleiro'
import { Menu } from './Menu'
import { Palco } from './Palco'
import { Carta, Escolha, jogarDados, Relogio, Resultado } from './Rodada'

function Inicio({ s, menu }: { s: Estado; menu: () => void }) {
  const [nomes, setNomes] = useState<[string, string]>([s.times[0].nome, s.times[1].nome])
  return (
    <div className="inicio">
      <h1>Desenrola</h1>
      <p>Mímica e desenho numa noite de Natal</p>
      <div className="times-inicio">
        {nomes.map((n, i) => (
          <label key={i}>
            <svg viewBox="-35 -85 70 100" aria-hidden="true"><Peao time={i} /></svg>
            Time {i + 1}
            <input value={n} maxLength={18} onChange={(e) => setNomes(nomes.map((x, k) => (k === i ? e.target.value : x)) as [string, string])} />
          </label>
        ))}
      </div>
      <Botao principal cor="vermelho" onClick={() => despachar({ tipo: 'comecar', nomes })}>Começar partida</Botao>
      <Botao cor="vazado" onClick={menu}>Opções</Botao>
    </div>
  )
}

function Vitoria({ s }: { s: Estado }) {
  const g = ganhador(s) ?? 0
  return (
    <div className="janela vitoria">
      <div className="neve-dourada" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 20) * -0.4}s`, animationDuration: `${5 + (i % 5)}s` }} />
        ))}
      </div>
      <div className="cartao">
        <svg viewBox="-35 -85 70 100" className="peao-vencedor" aria-hidden="true"><Peao time={g} /></svg>
        <h2>{s.times[g].nome} venceu!</h2>
        <p>Feliz Natal!</p>
        <Botao principal cor="vermelho" onClick={() => despachar({ tipo: 'novaPartida' })}>Nova partida</Botao>
        <Botao cor="vazado" onClick={() => despachar({ tipo: 'desfazer', tamanho: s.historico.length })}>Desfazer última jogada</Botao>
      </div>
    </div>
  )
}

function useTelaAcesa() {
  useEffect(() => {
    let trava: { release(): Promise<void> } | undefined
    const pedir = async () => {
      try {
        trava = await navigator.wakeLock?.request('screen')
      } catch {
        // navegador sem suporte ou aba escondida
      }
    }
    void pedir()
    const voltar = () => document.visibilityState === 'visible' && void pedir()
    document.addEventListener('visibilitychange', voltar)
    return () => {
      document.removeEventListener('visibilitychange', voltar)
      void trava?.release()
    }
  }, [])
}

function useTeclado() {
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.target instanceof HTMLInputElement) return
      e.preventDefault()
      if (e.type === 'keydown' && !e.repeat && !document.querySelector('.menu'))
        document.querySelector<HTMLButtonElement>('[data-principal]:not(:disabled)')?.click()
    }
    addEventListener('keydown', f)
    addEventListener('keyup', f)
    return () => {
      removeEventListener('keydown', f)
      removeEventListener('keyup', f)
    }
  }, [])
}

export function Jogo() {
  const s = useEstado()
  const [menu, setMenu] = useState(false)
  // rodada cujos dados estão rolando. Só existe nesta sessão: recarregar não repete
  const [rolando, setRolando] = useState<number | null>(null)
  const r = s.rodada
  useTelaAcesa()
  useTeclado()

  useEffect(() => {
    if (rolando === null) return
    const t = setTimeout(() => setRolando(null), 2000)
    return () => clearTimeout(t)
  }, [rolando])

  const correndo = s.fase === 'correndo'
  useEffect(() => {
    if (!correndo || !r) return
    const t = setInterval(() => despachar({ tipo: 'tique', rodadaId: r.rodadaId, agora: Date.now() }), 200)
    return () => clearInterval(t)
  }, [correndo, r?.rodadaId])

  const seg = r ? Math.ceil(r.restanteMs / 1000) : 0
  useEffect(() => {
    if (correndo && seg <= 10 && seg > 0) bipe()
  }, [correndo, seg])
  const [faseVista, setFaseVista] = useState(s.fase)
  useEffect(() => {
    if (s.fase === faseVista) return
    if (s.fase === 'tempoEsgotado' && faseVista === 'correndo') somFim()
    if (s.fase === 'fim') somVitoria()
    setFaseVista(s.fase)
  }, [s.fase, faseVista])

  const girando = rolando !== null && r?.rodadaId === rolando
  const livres = sortearCarta(s.usadas) !== null
  const restam = TOTAL_CARTAS - s.usadas.length

  return (
    <Palco>
      {s.fase === 'inicio' ? (
        <Inicio s={s} menu={() => setMenu(true)} />
      ) : (
        <>
          <div className="mesa">
            <Tabuleiro />
            <Peoes times={s.times} vez={s.vez} />
          </div>
          <aside className="painel">
            {s.times.map((t, i) => (
              <div key={i} className={`placar time${i} ${s.vez === i ? 'da-vez' : ''}`}>
                <svg viewBox="-35 -85 70 100" aria-hidden="true"><Peao time={i} /></svg>
                <div>
                  <strong>{t.nome}</strong>
                  <span data-posicao={t.posicao}>Casa {t.posicao}{s.vez === i ? ' · na vez' : ''}</span>
                </div>
              </div>
            ))}
            <div className="acao">
              {s.fase === 'pronto' && (
                <div className="pronto" key={`${s.proximoId}-${s.vez}`}>
                  <p className={`selo tipo-${TIPOS[s.times[s.vez].posicao]}`}>{NOME_TIPO[TIPOS[s.times[s.vez].posicao]]}</p>
                  <h2>Vez do {s.times[s.vez].nome}</h2>
                  {livres ? (
                    <Botao principal cor="vermelho" onClick={() => jogarDados(s) && setRolando(s.proximoId)}>Jogar os dados</Botao>
                  ) : (
                    <>
                      <p className="aviso">As cartas acabaram.</p>
                      <Botao cor="neve" onClick={() => setMenu(true)}>Zerar cartas no menu</Botao>
                    </>
                  )}
                </div>
              )}
              {s.fase === 'resultado' && <Resultado key={r!.rodadaId} s={s} />}
            </div>
            {restam <= 10 && <p className="aviso">Restam {restam} cartas</p>}
            <Botao cor="vazado" onClick={() => setMenu(true)}>Menu</Botao>
          </aside>
          {girando ? (
            <div className="janela">
              <div className="cartao">
                <h2>Rolando os dados...</h2>
                <Dados numero={r.dado} letra={r.letra} />
              </div>
            </div>
          ) : (
            <>
              {s.fase === 'escolhendo' && <Escolha s={s} />}
              {s.fase === 'carta' && <Carta key={r!.rodadaId} s={s} />}
              {['correndo', 'pausado', 'tempoEsgotado'].includes(s.fase) && <Relogio key={r!.rodadaId} s={s} />}
              {s.fase === 'fim' && <Vitoria s={s} />}
            </>
          )}
        </>
      )}
      {menu && <Menu s={s} fechar={() => setMenu(false)} />}
    </Palco>
  )
}
