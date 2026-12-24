import { useEffect, useState } from 'react'
import { CARTAS } from '../jogo/cartas'
import { CATEGORIAS } from '../jogo/categorias'
import { decodificar } from '../jogo/codigo'

// Esta tela não lê nem grava o estado da partida.
export function CartaCelular({ codigo }: { codigo: string }) {
  const [vendo, setVendo] = useState(false)
  const dados = decodificar(codigo)

  useEffect(() => {
    const esconder = () => setVendo(false)
    addEventListener('blur', esconder)
    document.addEventListener('visibilitychange', esconder)
    return () => {
      removeEventListener('blur', esconder)
      document.removeEventListener('visibilitychange', esconder)
    }
  }, [])

  if (!dados)
    return (
      <main className="celular">
        <h1>Desenrola</h1>
        <p>Não achei essa carta. Escaneie o QR da tela de novo.</p>
      </main>
    )

  const cat = CATEGORIAS[dados.letra]
  const esconder = () => setVendo(false)
  return (
    <main className="celular">
      <header>
        <span className="letra-grande">{cat.letra}</span>
        <h1>{cat.nome}</h1>
      </header>
      {vendo ? (
        <ol className="palavras">
          {CARTAS[dados.carta].map((p, i) => (
            <li key={i} className={i === dados.letra ? 'sorteada' : ''}>
              <b>{CATEGORIAS[i].letra}</b>
              <span>{p}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="dica">Deixe só quem vai jogar olhar.</p>
      )}
      <button
        className="ver"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          setVendo(true)
        }}
        onPointerUp={esconder}
        onPointerCancel={esconder}
        onLostPointerCapture={esconder}
        onContextMenu={(e) => e.preventDefault()}
      >
        Segure para ver a carta
      </button>
    </main>
  )
}
