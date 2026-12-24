let ctx: AudioContext | null = null
const CHAVE = 'desenrola:som'

export const somLigado = () => localStorage.getItem(CHAVE) !== 'nao'
export const alternarSom = () => localStorage.setItem(CHAVE, somLigado() ? 'nao' : 'sim')

// precisa ser chamado dentro de um clique
export function liberarSom() {
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
}

function nota(freq: number, inicio: number, dur: number, volume = 0.3, tipo: OscillatorType = 'sine') {
  if (!ctx || !somLigado()) return
  const t = ctx.currentTime + inicio
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = tipo
  o.frequency.value = freq
  g.gain.setValueAtTime(volume, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + dur)
  o.connect(g).connect(ctx.destination)
  o.start(t)
  o.stop(t + dur)
}

export const bipe = () => nota(880, 0, 0.12, 0.25, 'square')
export const somFim = () => [784, 587, 392].forEach((f, i) => nota(f, i * 0.28, i === 2 ? 1.1 : 0.3, 0.45, 'triangle'))
export const somDado = () => Array.from({ length: 8 }, (_, i) => nota(200 + Math.random() * 300, i * 0.12, 0.05, 0.15, 'square'))
export const somPasso = () => nota(520, 0, 0.08, 0.15, 'triangle')
export const somVitoria = () => [523, 659, 784, 1046].forEach((f, i) => nota(f, i * 0.18, 0.5, 0.35, 'triangle'))
