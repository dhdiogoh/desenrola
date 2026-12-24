import { CATEGORIAS } from '../jogo/categorias'

const PONTOS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]]
const VIRAR = ['rotateY(0deg)', 'rotateY(-90deg)', 'rotateY(-180deg)', 'rotateY(90deg)', 'rotateX(-90deg)', 'rotateX(90deg)']

function Cubo({ valor, tipo }: { valor: number; tipo: 'numero' | 'letra' }) {
  return (
    <div className={`dado dado-${tipo}`} role="img" aria-label={tipo === 'numero' ? `Dado: ${valor + 1}` : `Dado: ${CATEGORIAS[valor].letra}`}>
      <div className="cubo" style={{ transform: `rotateX(-14deg) rotateY(-18deg) ${VIRAR[valor]}` }}>
        {PONTOS.map((pontos, f) => (
          <div key={f} className={`face face-${f}`}>
            {tipo === 'letra' ? (
              <span>{CATEGORIAS[f].letra}</span>
            ) : (
              Array.from({ length: 9 }, (_, i) => <i key={i} className={pontos.includes(i) ? 'ponto' : ''} />)
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Dados({ numero, letra }: { numero: number; letra: number | null }) {
  return (
    <div className="dados">
      <Cubo tipo="numero" valor={numero - 1} />
      {letra !== null && <Cubo tipo="letra" valor={letra} />}
    </div>
  )
}
