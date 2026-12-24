import { useRef, type ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { principal?: boolean; cor?: string }

// Ignora cliques logo depois de o botão aparecer (clique duplo da tela anterior).
export function Botao({ principal, cor = '', className = '', onClick, ...resto }: Props) {
  const nasceu = useRef(performance.now())
  return (
    <button
      type="button"
      {...resto}
      data-principal={principal ? '' : undefined}
      className={`botao ${cor} ${className}`}
      onClick={(e) => {
        if (performance.now() - nasceu.current >= 350) onClick?.(e)
      }}
    />
  )
}
