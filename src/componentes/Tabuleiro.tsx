import { memo } from 'react'
import { CASAS, FIM, TIPOS } from '../jogo/tabuleiro'

function Casa({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="38" rx="62" ry="12" fill="#000" opacity=".3" />
      <rect x="-42" y="-14" width="84" height="52" rx="4" fill="#7a3b2a" />
      <rect x="-42" y="-14" width="84" height="10" fill="#000" opacity=".25" />
      <rect x="22" y="-40" width="14" height="26" fill="#5b2c20" />
      <path d="M-54 -10 L0 -46 L54 -10 Z" fill="#4a2a24" />
      <path d="M-54 -10 L0 -46 L54 -10 L40 -12 L0 -37 L-40 -12 Z" fill="#F4F1E6" />
      {[-30, 12].map((w) => (
        <g key={w}>
          <rect x={w - 4} y="0" width="26" height="24" rx="3" fill="#ffd56b" opacity=".25" />
          <rect x={w} y="3" width="18" height="18" fill="#ffd56b" />
          <path d={`M${w + 9} 3v18M${w} 12h18`} stroke="#7a3b2a" strokeWidth="2" />
        </g>
      ))}
      <rect x="-7" y="10" width="14" height="28" rx="6" fill="#1F4D3A" />
    </g>
  )
}

function Pinheiro({ x, y, e = 1 }: { x: number; y: number; e?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <ellipse cx="0" cy="36" rx="34" ry="8" fill="#000" opacity=".3" />
      <rect x="-6" y="22" width="12" height="14" fill="#5b3a1e" />
      <path d="M0 -46 L24 -12 H12 L32 24 H-32 L-12 -12 H-24 Z" fill="#2c6b4c" />
      <path d="M0 -46 L13 -27 L2 -30 L-6 -24 L-13 -27 Z" fill="#F4F1E6" />
      <circle cx="-10" cy="6" r="4" fill="#B3202C" />
      <circle cx="12" cy="14" r="4" fill="#E9B44C" />
    </g>
  )
}

function Luzes({ y }: { y: number }) {
  const n = 12
  const passo = 1340 / n
  return (
    <g>
      <path d={`M45 ${y}${` q${passo / 2} 22 ${passo} 0`.repeat(n)}`} fill="none" stroke="#06110c" strokeWidth="3" />
      {Array.from({ length: n * 2 }, (_, i) => {
        const cx = 45 + (i + 0.5) * (passo / 2)
        const cy = y + (i % 2 ? 9 : 10)
        const cor = ['#ff6b6b', '#ffd56b', '#7fe0a0'][i % 3]
        return (
          <g key={i}>
            <circle cx={cx} cy={cy + 3} r="11" fill={cor} opacity=".22" />
            <circle cx={cx} cy={cy + 3} r="5" fill={cor} />
          </g>
        )
      })}
    </g>
  )
}

const trilha = CASAS.map((c, i) => `${i ? 'L' : 'M'}${c.x} ${c.y}`).join(' ')
const COR = { N: ['#F4F1E6', '#a9a493'], T: ['#B3202C', '#6d0f18'], E: ['#E9B44C', '#8f6516'] }

export const Tabuleiro = memo(function Tabuleiro() {
  return (
    <svg className="camada tabuleiro" viewBox="0 0 1430 1080" role="img" aria-label="Tabuleiro: trilha de neve por uma vila de Natal">
      <defs>
        <radialGradient id="feltro" cx="50%" cy="45%" r="75%">
          <stop offset="0" stopColor="#23583f" />
          <stop offset="1" stopColor="#0E2A20" />
        </radialGradient>
        <filter id="grao">
          <feTurbulence baseFrequency=".8" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .09 0" />
        </filter>
      </defs>
      <rect x="14" y="20" width="1402" height="1052" rx="36" fill="#000" opacity=".45" />
      <rect x="10" y="8" width="1402" height="1052" rx="36" fill="#8a5a2b" />
      <rect x="18" y="16" width="1386" height="1036" rx="30" fill="none" stroke="#E9B44C" strokeWidth="3" />
      <rect x="30" y="28" width="1362" height="1012" rx="20" fill="url(#feltro)" />
      <rect x="30" y="28" width="1362" height="1012" rx="20" filter="url(#grao)" />
      <Luzes y={40} />
      {[[420, 280], [760, 280], [1100, 280], [590, 530], [930, 530], [1270, 530], [420, 780], [760, 780], [1100, 780]].map(([x, y]) => (
        <Casa key={`${x}-${y}`} x={x} y={y} />
      ))}
      {[[240, 272], [590, 280], [930, 276], [330, 530], [760, 535], [1100, 530], [90, 775], [240, 780], [590, 775], [930, 778]].map(([x, y], i) => (
        <Pinheiro key={i} x={x} y={y} e={i % 3 ? 0.9 : 1.1} />
      ))}
      {[[80, 1005], [330, 1012], [1100, 1012], [1345, 1000]].map(([x, y]) => (
        <Pinheiro key={x} x={x} y={y - 5} e={0.7} />
      ))}
      <text x="715" y="1027" textAnchor="middle" className="marca">DESENROLA</text>
      <path d={trilha} fill="none" stroke="#000" strokeOpacity=".3" strokeWidth="92" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 9)" />
      <path d={trilha} fill="none" stroke="#c9d6dc" strokeWidth="88" strokeLinecap="round" strokeLinejoin="round" />
      <path d={trilha} fill="none" stroke="#eef3f2" strokeWidth="70" strokeLinecap="round" strokeLinejoin="round" />
      {CASAS.map((c, i) => {
        const t = TIPOS[i]
        const [cor, lado] = COR[t]
        const ponta = i === 0 || i === FIM
        return (
          <g key={i} transform={`translate(${c.x} ${c.y})`} data-casa={i} data-tipo={t}>
            <rect x="-54" y="-44" width="108" height="100" rx="22" fill="#000" opacity=".3" />
            <rect x="-54" y="-50" width="108" height="104" rx="22" fill={lado} />
            <rect x="-54" y="-54" width="108" height="100" rx="22" fill={cor} />
            <rect x="-46" y="-48" width="92" height="84" rx="17" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="3" />
            {ponta ? (
              i ? (
                <text y="6" textAnchor="middle" className="casa-num" fill="#fff">FIM</text>
              ) : (
                // os peões ficam em cima do início: o nome vai embaixo da casa
                <text y="88" textAnchor="middle" className="casa-num" fill="#fff">INÍCIO</text>
              )
            ) : t === 'N' ? (
              <text y="10" textAnchor="middle" className="casa-num" fill="#0E2A20">{i}</text>
            ) : t === 'T' ? (
              <g fill="#fff">
                <circle cx="-17" cy="-18" r="12" /><path d="M-36 22 q0 -28 19 -28 q19 0 19 28Z" />
                <circle cx="19" cy="-18" r="12" /><path d="M0 22 q0 -28 19 -28 q19 0 19 28Z" />
              </g>
            ) : (
              <path d="M0 -36 L10 -12 L36 -10 L16 7 L22 32 L0 18 L-22 32 L-16 7 L-36 -10 L-10 -12Z" fill="#4a3208" />
            )}
          </g>
        )
      })}
    </svg>
  )
})
