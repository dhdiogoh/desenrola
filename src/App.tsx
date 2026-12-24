import { useEffect, useState } from 'react'
import { CartaCelular } from './telas/CartaCelular'
import { Jogo } from './telas/Jogo'

export function App() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const f = () => setHash(location.hash)
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  const carta = hash.match(/^#\/c\/(.*)$/)
  return carta ? <CartaCelular key={carta[1]} codigo={carta[1]} /> : <Jogo />
}
