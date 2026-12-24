import { useEffect, useState } from 'react'
import type { Time } from '../jogo/regras'
import { CASAS } from '../jogo/tabuleiro'
import { somPasso } from './som'

const CORES = [
  { base: '#B3202C', luz: '#f0646d', sombra: '#6d0f18' },
  { base: '#E9B44C', luz: '#ffe3a1', sombra: '#8f6516' },
]

function usePasso(alvo: number) {
  const [pos, setPos] = useState(alvo)
  useEffect(() => {
    if (pos === alvo) return
    const t = setTimeout(() => {
      setPos(pos + Math.sign(alvo - pos))
      somPasso()
    }, 320)
    return () => clearTimeout(t)
  }, [pos, alvo])
  return pos
}

export function Peao({ time }: { time: number }) {
  const c = CORES[time]
  return (
    <g>
      <ellipse cx="0" cy="2" rx="30" ry="10" fill="#000" opacity=".35" />
      <ellipse cx="0" cy="-4" rx="27" ry="11" fill="#fff8e7" stroke="#3b2a14" strokeWidth="2.5" />
      <path d="M-20 -8 Q-6 -30 -10 -48 L10 -48 Q6 -30 20 -8 Q0 2 -20 -8Z" fill={c.base} stroke={c.sombra} strokeWidth="2.5" />
      <ellipse cx="0" cy="-48" rx="15" ry="6" fill={c.luz} stroke={c.sombra} strokeWidth="2" />
      <circle cx="0" cy="-64" r="17" fill={c.base} stroke={c.sombra} strokeWidth="2.5" />
      <ellipse cx="-6" cy="-70" rx="6" ry="4" fill={c.luz} />
      <text x="0" y="-15" textAnchor="middle" fontSize="18" fontWeight="800" fill={time ? '#3b2a14' : '#fff'}>{time + 1}</text>
    </g>
  )
}

export function Peoes({ times, vez }: { times: Time[]; vez: number }) {
  const a = usePasso(times[0].posicao)
  const b = usePasso(times[1].posicao)
  const pos = [a, b]
  // o time da vez é desenhado por último, na frente
  return (
    <svg className="camada peoes" viewBox="0 0 1430 1080" aria-hidden="true">
      {[1 - vez, vez].map((t) => {
        const casa = CASAS[pos[t]]
        const lado = a === b ? (t ? 28 : -28) : 0
        return (
          <g key={t} className="peao" data-time={t} data-casa={pos[t]} style={{ transform: `translate(${casa.x + lado}px, ${casa.y + 34}px)` }}>
            <g key={pos[t]} className="pulo">
              <Peao time={t} />
            </g>
          </g>
        )
      })}
    </svg>
  )
}
