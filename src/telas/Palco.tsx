import { useLayoutEffect, useState, type ReactNode } from 'react'

// 1920x1080 fixo, escalado para caber na janela. Estreito: layout em coluna.
export function Palco({ children }: { children: ReactNode }) {
  const medir = () => ({ estreito: innerWidth < 900, escala: Math.min(innerWidth / 1920, innerHeight / 1080) })
  const [m, setM] = useState(medir)
  useLayoutEffect(() => {
    const f = () => setM(medir())
    addEventListener('resize', f)
    return () => removeEventListener('resize', f)
  }, [])
  return (
    <div className={`fundo ${m.estreito ? 'estreito' : ''}`}>
      <div className="palco" style={m.estreito ? undefined : { transform: `translate(-50%, -50%) scale(${m.escala})` }}>
        {children}
      </div>
    </div>
  )
}
