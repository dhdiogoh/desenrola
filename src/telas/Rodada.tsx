import { Botao } from '../componentes/Botao'
import { Dados } from '../componentes/Dados'
import { Qr } from '../componentes/Qr'
import { liberarSom, somDado } from '../componentes/som'
import { CARTAS } from '../jogo/cartas'
import { CATEGORIAS } from '../jogo/categorias'
import { codificar } from '../jogo/codigo'
import { enderecoPublico } from '../jogo/endereco'
import { despachar } from '../jogo/loja'
import type { Estado, Indice } from '../jogo/regras'
import { dadoNumero, inteiro, novoSal, sortearCarta } from '../jogo/sorteio'
import { NOME_TIPO } from '../jogo/tabuleiro'

const quemJoga = (s: Estado) =>
  s.rodada!.tipo === 'N'
    ? `Só o ${s.times[s.rodada!.time].nome} joga`
    : 'Um de cada time, a mesma palavra, ao mesmo tempo'

export function Escolha({ s }: { s: Estado }) {
  const r = s.rodada!
  return (
    <div className="janela">
      <div className="cartao">
        <h2>{s.times[r.time].nome}, escolha a categoria</h2>
        <Dados numero={r.dado} letra={null} />
        <div className="categorias">
          {CATEGORIAS.map((c, i) => (
            <Botao
              key={c.letra}
              cor="neve"
              onClick={() => {
                const carta = sortearCarta(s.usadas)
                if (carta !== null) despachar({ tipo: 'escolherLetra', rodadaId: r.rodadaId, letra: i, cartaId: carta, sal: novoSal() })
              }}
            >
              <b>{c.letra}</b>
              <span>{c.nome}</span>
            </Botao>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Carta({ s }: { s: Estado }) {
  const r = s.rodada!
  const cat = CATEGORIAS[r.letra!]
  const base = enderecoPublico(import.meta.env.VITE_PUBLIC_URL, __DOMINIO_VERCEL__, location.origin)
  const livres = sortearCarta(s.usadas) !== null
  return (
    <div className="janela">
      <div className="cartao carta">
        {base ? (
          <Qr url={`${base}/#/c/${codificar(r.cartaId!, r.letra!, r.sal)}`} />
        ) : (
          <div className="qr sem-endereco">Sem endereço público. Publique na Vercel ou defina VITE_PUBLIC_URL.</div>
        )}
        <div className="lado">
          <p className="selo">{NOME_TIPO[r.tipo]}</p>
          <h2>Escaneie a carta</h2>
          <p>{quemJoga(s)}</p>
          <div className="sorteio">
            <div><small>Casas</small><strong>{r.dado}</strong></div>
            <div><small>Letra</small><strong>{cat.letra}</strong></div>
          </div>
          <p className="categoria">{cat.nome}</p>
          <Botao
            principal
            cor="vermelho"
            onClick={() => {
              liberarSom()
              despachar({ tipo: 'iniciar', rodadaId: r.rodadaId, cartaId: r.cartaId!, agora: Date.now() })
            }}
          >
            Iniciar 1 minuto
          </Botao>
          <Botao
            key={r.cartaId}
            cor="vazado"
            disabled={!livres}
            onClick={() => {
              const nova = sortearCarta(s.usadas)
              if (nova !== null) despachar({ tipo: 'trocarCarta', rodadaId: r.rodadaId, cartaId: r.cartaId!, nova, sal: novoSal() })
            }}
          >
            {livres ? 'Não sei, trocar carta' : 'Sem cartas para trocar'}
          </Botao>
        </div>
      </div>
    </div>
  )
}

function Julgar({ s }: { s: Estado }) {
  const r = s.rodada!
  const julgar = (vencedor: Indice | null) => () => despachar({ tipo: 'julgar', rodadaId: r.rodadaId, vencedor })
  return r.tipo === 'N' ? (
    <div className="julgar">
      <Botao cor="verde" onClick={julgar(r.time)}>Acertou</Botao>
      <Botao cor="vazado" onClick={julgar(null)}>Não acertou</Botao>
    </div>
  ) : (
    <>
      <p>Quem acertou primeiro?</p>
      <div className="julgar">
        <Botao cor="time0" onClick={julgar(0)}>{s.times[0].nome}</Botao>
        <Botao cor="time1" onClick={julgar(1)}>{s.times[1].nome}</Botao>
        <Botao cor="vazado" onClick={julgar(null)}>Ninguém acertou</Botao>
      </div>
    </>
  )
}

export function Relogio({ s }: { s: Estado }) {
  const r = s.rodada!
  const seg = Math.ceil(r.restanteMs / 1000)
  const esgotado = s.fase === 'tempoEsgotado'
  return (
    <div className="janela">
      <div className="cartao relogio">
        <p className="selo">{quemJoga(s)}</p>
        <div className={`tempo ${seg <= 10 ? 'urgente' : ''}`} role="timer">{esgotado ? 'Tempo!' : seg}</div>
        <div className="barra"><i style={{ width: `${r.restanteMs / 600}%` }} /></div>
        <p>Letra <b>{CATEGORIAS[r.letra!].letra}</b> · {CATEGORIAS[r.letra!].nome} · vale <b>{r.dado}</b></p>
        {!esgotado && (
          <Botao
            key={s.fase}
            principal
            cor="neve"
            onClick={() => {
              liberarSom()
              despachar({ tipo: s.fase === 'correndo' ? 'pausar' : 'retomar', rodadaId: r.rodadaId, agora: Date.now() })
            }}
          >
            {s.fase === 'correndo' ? 'Pausar' : 'Continuar o tempo'}
          </Botao>
        )}
        <Julgar s={s} />
      </div>
    </div>
  )
}

export function Resultado({ s }: { s: Estado }) {
  const r = s.rodada!
  return (
    <div className="resultado">
      <p className="selo">A palavra era</p>
      <p className="palavra">{CARTAS[r.cartaId!][r.letra!]}</p>
      <h2>
        {r.vencedor === null
          ? 'Ninguém acertou'
          : `${s.times[r.vencedor].nome} anda ${r.dado} ${r.dado > 1 ? 'casas' : 'casa'}`}
      </h2>
      <Botao principal cor="vermelho" onClick={() => despachar({ tipo: 'proxima', rodadaId: r.rodadaId })}>Continuar</Botao>
    </div>
  )
}

// o reducer decide se a casa é de escolha e, nesse caso, ignora letra e carta
export function jogarDados(s: Estado): boolean {
  const carta = sortearCarta(s.usadas)
  if (carta === null) return false
  liberarSom()
  somDado()
  despachar({
    tipo: 'jogarDados', rodadaId: s.proximoId, dado: dadoNumero(),
    letra: inteiro(6), cartaId: carta, sal: novoSal(),
  })
  return true
}
